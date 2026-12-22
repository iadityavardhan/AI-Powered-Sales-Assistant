
async function generateDraft() {
  const name = $('customer').value.trim() || 'there';
  const part = $('part').value.trim();
  const details = cleanDetails($('details').value);
  const scenario = $('scenario').value;

  const message = `
Create a professional B2B customer email.

Situation: ${scenario}
Customer: ${name}
Part number: ${part || 'Not provided'}
Commercial details: ${details || 'Not provided'}

Requirements:
- Write concise, natural business English.
- Use an appropriate greeting and closing.
- Preserve all quantities, prices and part numbers.
- Do not invent commercial information.
- Return only the email draft.
`;

  const button = $('generate');
  button.disabled = true;
  $('status').textContent = 'Generating AI draft...';

  try {
    const response = await fetch(
      'https://sales-rfq-ai-backend.iadityavardhan.workers.dev/api/draft',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ message })
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.error || 'Draft generation failed.');
    }

    $('output').value = data.draft;
    $('status').textContent = 'AI draft generated successfully. Review before sending.';

  } catch (error) {
    console.error(error);
    $('status').textContent = error.message;

  } finally {
    button.disabled = false;
  }
}
$('generate').addEventListener('click', generateDraft);
