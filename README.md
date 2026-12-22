# Sara & Dario

The React invitation is served at the site root. Edit src/content.js for the programme and venue, src/main.jsx for page content, and src/styles.css for layout.

Use Node 24 and npm ci for a clean checkout. npm run dev opens local development with no RSVP delivery. npm run build produces dist. The production build and npm run preview send real responses to Google Sheets.

The public Apps Script endpoint is configured in .env.production. Local overrides in .env.local do not reach GitHub Actions. Deploy rsvp/Code.gs separately from the spreadsheet owner account. Keep the spreadsheet private.

Pushes to main publish the root site via GitHub Pages. Before release, check the guest counters at 1 and 9 adults and 0 and 9 children. Check that the dietary field is required only when applicable and that declining hides the group fields.
