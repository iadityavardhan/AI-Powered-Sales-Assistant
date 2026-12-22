
const $ = (id) => document.getElementById(id);

function cleanDetails(value) {
  return value.trim().replace(/\s+/g, " ");
}
const $ = (id) => document.getElementById(id);

function cleanDetails(value) {
  return value.trim().replace(/\s+/g, " ");
}
async function generateDraft() {
  const button = $("generate");
  const status = $("status");

  const name = $("customer").value.trim() || "there";
  const part = $("part").value.trim();
  const details = cleanDetails($("details").value);
  const scenario = $("scenario").value;

  const message = `
Create a professional B2B customer email.

Situation: ${scenario}
Customer: ${name}
Part number: ${part || "Not provided"}
Commercial details: ${details || "Not provided"}

Requirements:
- Write concise, natural business English.
- Use an appropriate greeting and closing.
- Preserve all quantities, prices and part numbers.
- Do not invent commercial information.
- Return only the email draft.
`;

  button.disabled = true;
  status.textContent = "Generating AI draft...";

  try {
    const response = await fetch(
      "https://sales-rfq-ai-backend.iadityavardhan.workers.dev/api/draft",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ message })
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.error || data.message || "Draft generation failed.");
    }

    $("output").value = data.draft;
    status.textContent = "AI draft generated successfully. Review before sending.";

  } catch (error) {
    console.error("Draft generation error:", error);
    status.textContent = error.message || "Something went wrong.";
  } finally {
    button.disabled = false;
  }
}

$("generate").addEventListener("click", generateDraft);

$("clear").addEventListener("click", () => {
  $("customer").value = "";
  $("part").value = "";
  $("details").value = "";
  $("output").value = "";
  $("status").textContent = "";
});

$("copy").addEventListener("click", async () => {
  const output = $("output").value;

  if (!output.trim()) {
    $("status").textContent = "Nothing to copy.";
    return;
  }

  try {
    await navigator.clipboard.writeText(output);
    $("status").textContent = "Draft copied successfully.";
  } catch {
    $("status").textContent = "Unable to copy. Please copy manually.";
  }
});
