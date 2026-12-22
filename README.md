# Sales & RFQ Assistant

An open-source, browser-based toolkit for drafting common B2B sales and electronic-component procurement emails.

## Current features
- Eight editable email templates
- Customer and part-number fields
- Plain-language details field
- Converts common shorthand such as `200 @0.25` into readable quantity and unit-price wording
- Copy-to-clipboard support
- Responsive layout
- Runs locally in the browser; no API key or server required

## Run locally
Download or clone the repository and open `index.html` in a modern browser. Keep `index.html`, `style.css`, and `app.js` in the same folder.

## Privacy and limitations
Drafts are generated using local templates and simple text-formatting rules. This version does not use an AI model and does not upload form content to a server. Review all quantities, prices, lead times, and other commercial details before sending.

## Roadmap
- Optional AI-assisted drafting through a securely configured backend
- CSV-based RFQ/BOM input
- Saved draft history (with clear privacy controls)
- Automated tests and accessibility improvements

## License
MIT
