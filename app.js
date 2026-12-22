const $ = (id) => document.getElementById(id);

function cleanDetails(raw) {
  const text = raw.trim();
  if (!text) return "";
  // Turn common shorthand such as "200 @0.25" into readable commercial wording.
  const match = text.match(/^(\d[\d,]*)\s*@\s*\$?\s*(\d+(?:\.\d{1,4})?)(.*)$/i);
  if (match) {
    const qty = Number(match[1].replace(/,/g, ""));
    const price = Number(match[2]);
    const remainder = match[3].trim();
    const formattedPrice = `$${price.toFixed(2)} per unit`;
    return `We can offer ${qty.toLocaleString("en-US")} units at ${formattedPrice}.${remainder ? " " + remainder : ""}`;
  }
  return text.charAt(0).toUpperCase() + text.slice(1).replace(/[.!?]*$/, ".");
}

function generateDraft() {
  const name = $('customer').value.trim() || 'there';
  const part = $('part').value.trim();
  const details = cleanDetails($('details').value);
  const item = part ? ` for ${part}` : "";
  const detailBlock = details ? `\n\n${details}` : "";
  const templates = {
    followup: `Hi ${name},\n\nI wanted to follow up on our quotation${item}.${detailBlock}\n\nPlease let me know if you have any questions or would like us to review anything. We look forward to your feedback.\n\nBest regards,`,
    price: `Hi ${name},\n\nOur supplier has advised us of a price increase${item}.${detailBlock}\n\nPlease find the revised quotation attached, if applicable. Let us know how you would like to proceed.\n\nBest regards,`,
    tariff: `Hi ${name},\n\nOur supplier has informed us of an additional tariff or charge${item}.${detailBlock}\n\nPlease review the details and confirm how you would like to proceed. We will wait for your confirmation before moving forward.\n\nBest regards,`,
    availability: `Hi ${name},\n\nWe have an update regarding availability${item}.${detailBlock}\n\nPlease let us know if you would like us to proceed or check alternative options.\n\nBest regards,`,
    shipping: `Hi ${name},\n\nWe are writing to share an update on your shipment${item}.${detailBlock}\n\nPlease let us know if you need any additional information.\n\nBest regards,`,
    cancel: `Hi ${name},\n\nWe acknowledge your request to cancel the order${item}.${detailBlock}\n\nWe will review the status and confirm once the cancellation has been processed.\n\nBest regards,`,
    negotiate: `Hi ${name},\n\nThank you for sharing your target pricing${item}.${detailBlock}\n\nWe will review this with our supplier and get back to you with the best available option.\n\nBest regards,`,
    marketing: `Hi ${name},\n\nAre you currently sourcing electronic components or facing any shortages? We can assist with active, hard-to-find, and obsolete components across a wide range of manufacturers.${detailBlock}\n\nFeel free to send us your BOM or requirements for review.\n\nBest regards,`
  };
  $('output').value = templates[$('scenario').value];
  $('status').textContent = 'Draft created. Review all commercial details before sending.';
}

$('generate').addEventListener('click', generateDraft);
$('clear').addEventListener('click', () => {
  ['customer', 'part', 'details', 'output'].forEach(id => $(id).value = '');
  $('status').textContent = '';
});
$('copy').addEventListener('click', async () => {
  if (!$('output').value.trim()) { $('status').textContent = 'Generate a draft first.'; return; }
  try {
    await navigator.clipboard.writeText($('output').value);
    $('status').textContent = 'Draft copied to clipboard.';
  } catch {
    $('output').select();
    $('status').textContent = 'Select and copy the draft manually.';
  }
});

// Cloudflare backend connection
const BACKEND_URL =
  "https://sales-rfq-ai-backend.iadityavardhan.workers.dev";

async function checkBackendConnection() {
  const status = document.getElementById("status");

  try {
    const response = await fetch(`${BACKEND_URL}/api/health`);

    if (!response.ok) {
      throw new Error("Backend unavailable");
    }

    const result = await response.json();

    if (result.success && result.status === "healthy") {
      status.textContent =
        "Backend connected. AI integration is ready for setup.";
      console.log("Sales & RFQ backend connected:", result);
    } else {
      throw new Error("Unexpected backend response");
    }
  } catch (error) {
    status.textContent =
      "Backend connection unavailable. Existing email generator is still available.";
    console.error("Backend connection error:", error);
  }
}

checkBackendConnection();

