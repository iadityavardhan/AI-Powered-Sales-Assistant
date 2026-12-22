
const API_URL =
  "https://sales-rfq-ai-backend.iadityavardhan.workers.dev/api/draft";

const $ = (id) => document.getElementById(id);

const scenarios = {
  followup: "Quotation follow-up",
  price: "Supplier price increase",
  tariff: "Additional tariff or charge",
  availability: "Part availability update",
  shipping: "Shipment update",
  cancel: "Order cancellation",
  negotiate: "Price negotiation",
  marketing: "Semiconductor marketing email"
};

async function generateDraft() {
  const button = $("generate");
  const status = $("status");

  const customer = $("customer").value.trim() || "there";
  const part = $("part").value.trim();
  const details = $("details").value.trim();
  const scenario = $("scenario").value;

  if (!details && scenario !== "marketing") {
    status.textContent = "Please enter the commercial details.";
    return;
  }

  const message = `
Create a professional B2B customer email for electronic component sales.

Situation: ${scenarios[scenario] || scenario}
Customer: ${customer}
Part number: ${part || "Not provided"}
Commercial details: ${details || "Not provided"}

Instructions:
- Write concise, natural and professional business English.
- Use a suitable greeting and closing.
- Maintain a friendly but commercially professional tone.
- Preserve all provided quantities, prices, dates and part numbers.
- Never invent pricing, availability, lead times or commitments.
- Clearly communicate the requested next step.
- For price increases and additional tariffs, ask how the customer would like to proceed.
- For cancellations, do not claim cancellation is completed.
- Return only the email draft.
`;

  button.disabled = true;
  button.textContent = "Generating...";
  status.textContent = "Connecting to AI. Please wait...";

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message })
    });

    let data;

    try {
      data = await response.json();
    } catch {
      throw new Error("Invalid response received from the AI server.");
    }

    if (!response.ok || !data.success) {
      throw new Error(
        data.error ||
        data.message ||
        `Server error (${response.status}).`
      );
    }

    if (!data.draft || typeof data.draft !== "string") {
      throw new Error("AI returned an empty draft. Please try again.");
    }

    $("output").value = data.draft;

    status.textContent =
      "AI draft generated successfully. Please review before sending.";

  } catch (error) {
    console.error("Draft generation error:", error);

    status.textContent =
      "Generation failed: " + error.message;

  } finally {
    button.disabled = false;
    button.textContent = "Generate draft";
  }
}

// Generate button
$("generate").addEventListener("click", generateDraft);

// Clear button
$("clear").addEventListener("click", () => {
  ["customer", "part", "details", "output"].forEach((id) => {
    $(id).value = "";
  });

  $("status").textContent = "";
});

// Copy button
$("copy").addEventListener("click", async () => {
  const output = $("output").value.trim();

  if (!output) {
    $("status").textContent = "Nothing to copy.";
    return;
  }

  try {
    await navigator.clipboard.writeText(output);
    $("status").textContent = "Draft copied successfully.";
  } catch (error) {
    $("output").select();
    $("status").textContent =
      "Please copy the selected draft manually.";
  }
});
