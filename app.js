const $ = (id) => document.getElementById(id);

function generateDraft() {
  const name = $('customer').value.trim() || 'there';
  const part = $('part').value.trim();
  const details = $('details').value.trim();
  const item = part ? ` for ${part}` : '';
  const extra = details ? `\n\n${details}` : '';
  const templates = {
    followup: `Hi ${name},\n\nI wanted to follow up on our quotation${item}. Please let me know if you have any questions or would like us to review anything.\n\nWe look forward to your feedback.${extra}\n\nBest regards,`,
    price: `Hi ${name},\n\nOur supplier has advised us of a price increase${item}. Please find the revised pricing details below or in the attached quotation.\n\nPlease review and let us know how you would like to proceed.${extra}\n\nBest regards,`,
    tariff: `Hi ${name},\n\nOur supplier has informed us of an additional tariff or charge${item}. We wanted to confirm this with you before proceeding.\n\nPlease review the details below and let us know how you would like to proceed.${extra}\n\nBest regards,`,
    availability: `Hi ${name},\n\nWe have an update regarding availability${item}. Please see the latest information below.${extra}\n\nLet us know if you would like us to proceed or explore alternatives.\n\nBest regards,`,
    marketing: `Hi ${name},\n\nAre you currently sourcing electronic components or facing any shortages? We can assist with hard-to-find, obsolete, and active components across a wide range of manufacturers.\n\nSend us your BOM or requirements, and we will be happy to review them.\n\nBest regards,`
  };
  $('output').value = templates[$('scenario').value];
  $('status').textContent = 'Draft created. Please review all details before sending.';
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
