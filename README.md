# One List

A local-first tracker: one list of recurring habits and one-off to-dos, a big done button per item, and a plain weekly summary. Data stays in your browser; no account.

## Run it

```sh
npm install
npm start      # Vite dev server, opens the app
npm test       # run the test suite
```

`npm run build` makes a production build in `dist/`. `npm run icons` regenerates the placeholder PNG icons.

## What works

- Seeded sample data on first run (3 daily habits, 1 weekly habit, 2 one-offs, created at varied dates).
- List screen (`#/`): add, rename (edit the name in place), delete, big Done button, undo (tap again), and a date picker to mark done for a past day.
- Summary screen (`#/summary`): done/expected per habit for a Mon–Sun week (e.g. 4/7), one-offs completed that week, prev/next week navigation. Habits count only from their creation day.
- Data persists in `localStorage` across reloads.
- Installable PWA: manifest, service worker (network-first with offline fallback), placeholder icons. The service worker registers in dev too; check install in Chrome via the address bar or `npm run build` plus a static server.
- 11 unit tests over the pure core, recurrence, summary and storage seam.

## What's faked

- Seed data is generated relative to today on first run; to see it again, clear the site's localStorage.
- PWA icons are placeholder generated squares.
- The UI has no automated tests, and I did not exercise it in a real browser in this build (only type-check, build and unit tests).
- Weekly habits expect 1 completion per Mon–Sun week; extra completions in a week are capped.

## Next steps

1. Browser-level test of the UI (Playwright) and a manual PWA install check.
2. Let weekly habits choose a target count per week, and allow changing an item's recurrence.
3. Handle the date picker and "today" rolling over at midnight while the app is open.
4. Cache hashed build assets precisely in the service worker for reliable offline use.
5. Better rename/delete UX (undo delete instead of a confirm dialog).
