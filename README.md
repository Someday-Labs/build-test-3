# One List

Local-first tracker core: one short list of habits and one-off to-dos, a done button per item, and a plain weekly summary.

## Run it

```sh
npm install
npm start              # prints seeded list + this week's summary
npm start -- 2026-12-18  # optional: pretend today is this date
npm test               # test suite
npm run typecheck
```

Env vars: none (see `.env.example`).

## What works

- Pure core (`src/core.ts`): add, rename, delete, mark done (today or any past day), undo.
- Recurrence: daily, weekly, one-off; habits only count from the day they were created.
- Weekly summary (Mon–Sun): `done/expected` per habit, one-offs completed.
- CLI (`src/cli.ts`) prints the seeded list and the summary. Seed: 2 daily, 1 weekly, 2 one-offs with different created dates.
- Tests in `test/core.test.ts` cover recurrence, created-date counting, undo, summary.

## What's faked

- Storage is in-memory only behind the `Storage` interface (`src/storage.ts`); nothing persists.
- Data is seeded each run; the CLI is read-only (no add/done commands yet).
- **Not verified:** the shell sandbox was unavailable in the build session, so I could not run `npm install`, the tests, or the CLI. The code was written but never executed — run `npm test` first.
- `SCRUB.txt` was **not** created: it requires checking `ANTHROPIC_API_KEY` in the shell, which I could not do (Bash was unavailable), and I won't guess.

## Next steps

1. Run the tests and fix whatever the first execution turns up.
2. Interactive CLI commands (add / done / undo / rename / delete).
3. A file-backed `Storage` implementation.
4. Decide weekly-habit rules (e.g. target counts per week, partial first week).
5. Previous/next week selection in the summary.
