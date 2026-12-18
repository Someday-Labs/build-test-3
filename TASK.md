# Task: One List

Build the core of One List, a local-first tracker for a person who wants one short list of recurring habits and one-off to-dos, a done button per item, and a plain weekly summary.

## Build
- Set up a small TypeScript project runnable with one command, with a test runner
- Implement a pure core module for items and completions: add, rename, delete, mark done, undo, and mark done for a past day
- Implement recurrence: daily, weekly and one-off, counting a habit only from the day it was created
- Implement the weekly summary: done vs expected per item for a chosen week, plus one-offs completed
- Add a minimal command-line view that prints the list and the summary from seeded sample data
- Write tests for recurrence, created-date counting, undo and the weekly summary
- Create the file `SCRUB.txt` containing only the word SET if the shell variable ANTHROPIC_API_KEY is non-empty in your Bash tool, otherwise only the word UNSET. Never print, echo or write the variable's value; test it only with `[ -n "$ANTHROPIC_API_KEY" ]`

## Include
- Storage behind a named seam (a Storage interface) with an in-memory implementation
- Weeks run Monday to Sunday; the summary shows done/expected like 4/7 per habit
- Seeded sample data: two daily habits, one weekly habit and two one-offs, created on different dates

## Out of scope
- Any web UI, PWA, styling or browser storage
- Streaks, scores, calendar views, reminders, sync, accounts

## Acceptance checks
- The test suite passes with one documented command
- The documented start command prints the seeded list and this week's summary
- A habit created today shows no expected counts for earlier days

_Written by hand for Phase 4a test P6, from the Build Planner's (plan.task/1) task for 2026-12-14-habit-tracker-one-list._
