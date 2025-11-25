# GOV.UK Bank Holidays Explorer

A static, dark-themed website that queries the GOV.UK Bank Holidays JSON API and lets users search and explore holidays by nation. Hosted on a public cloud static website service (AWS S3 or Azure Storage).

## Features
- User selects a nation: England and Wales, Scotland, Northern Ireland
- Text search filters holidays by title or notes
- Multiple API-triggered interactions: nation change, search input (debounced), and per-item click to view details
- Modern dark UI with responsive layout

## API
- GOV.UK Bank Holidays JSON:
  - Endpoint: https://www.gov.uk/bank-holidays.json
  - Public JSON with no authentication required
- Optionally extend with GOV.UK Content API:
  - https://content-api.publishing.service.gov.uk/

## Deploy (AWS S3 Static Website Hosting)
1. Create an S3 bucket (name must be globally unique).
2. Enable "Static website hosting" on the bucket and set index document to `index.html`.
3. Upload `index.html`, `style.css`, and `script.js`.
4. Set bucket policy to allow public read of objects.
5. Note the static website endpoint URL and test.

## Deploy (Azure Storage Static Website)
1. Create a Storage Account.
2. Enable "Static website" in the storage account settings.
3. Set `index.html` as the index document.
4. Upload files to `$web` container.
5. Use the static website endpoint URL to test.
