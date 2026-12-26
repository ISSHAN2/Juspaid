# Juspaid

A React walkthrough of a personal-finance concept by Ishan Dwivedi. Explore a portfolio story, compare payment options, review a solar IPO and see how a Japan savings goal connects to the same accounts.

## Run locally

Use Node 22 or newer. Run `npm ci` and `npm run dev`, then open http://127.0.0.1:4173. Run `npm run build` to generate the static site in dist.

The app opens directly to Home so the submitted link is immediately usable. Replay the opening with the desktop replay control, the R key or the Home wordmark.

## Design and interaction

- The opening animation and responsive phone presentation live in src/Presentation.jsx and src/style.css.
- Screen routing, history, story controls, active tab colour and scroll restoration live in src/main.jsx.
- src/flow.js maps design-space regions to destinations and holds the desktop notes.
- Artwork lives in public/screens as numbered WebP exports at 2×. Home combines two frames with a sticky header and fixed navigation. The second image starts below its duplicate header.
- All 26 frames come from the final Figma export. React handles chart scrubbing, forecast calculations, offer selection, trip planning and fund allocation. Changes are local to this prototype.

This is a design prototype. Only the demonstrated paths are connected. No payments, mandates, alerts, trading or account access take place. Quotes, accounts and recommendations are illustrative.
