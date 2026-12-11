# archive.aryanbatras.com

Live at <https://archive.aryanbatras.com>. Source:
<https://github.com/aryanbatras/archive>.

Static directory for retired projects. Each project loads in a single iframe,
only when chosen, so a heavy old build never touches the main site or any other
archive entry.

- `index.html` — directory, stage, and no-deployment list
- `styles.css` — the whole stylesheet
- `app.js` — click-to-load iframe, hash link, year
- `vercel.json` — static hosting and headers

Deploy with `vercel deploy --prod` from this directory.
