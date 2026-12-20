# Task: One List

Build One List, a local-first web app for a person who wants a minimal tracker: a single list of recurring habits and one-off to-dos, a big done button per item, and a plain weekly summary page. Data lives in the browser with no account.

## Build
1. Set up a small TypeScript web app (Vite, no framework or a minimal one) runnable with one command
2. Implement a pure core module for items and completions: add, rename, delete, mark done, undo, and mark done for a past day
3. Implement recurrence rules: daily, weekly and one-off, counting a habit only from the day it was created
4. Implement weekly summary logic: done vs expected per item for a chosen week, plus one-offs completed
5. Add a storage seam (interface) with a localStorage implementation and an in-memory implementation for tests
6. Build the main list screen: add, rename and delete inline, a big done button per item, undo, and a date picker for past days
7. Build the weekly summary page with previous and next week navigation
8. Add a web manifest and simple service worker so the app is installable as a PWA
9. Write tests for recurrence, created-date counting, undo and weekly summary logic, then update the README

## Include
- Seed sample data on first run: a few daily habits, a weekly habit and two one-offs, with items created at varied dates so the summary shows meaningful numbers
- Storage behind a named seam, e.g. a Storage interface, with localStorage as the real implementation
- Weeks run Monday to Sunday and the summary shows done/expected like 4/7 per habit
- A one-off appears in the summary only in the week it was completed
- Placeholder PWA icons generated locally and committed as static files
- Single documented command to start the app and another to run tests, both in README.md
- Plain minimal styling that works on a phone-sized screen

## Out of scope
- Streaks, scores and calendar views
- Reminders and push notifications
- Numeric habits
- Sync across devices or accounts
- Email delivery of the summary
- Categories, notes, priorities or tags
- Native app packaging
- Data export/import and backup

## Acceptance checks
- The test suite passes with one documented command
- Running the documented start command opens the app with seeded items; adding, renaming and deleting an item works from the main screen
- Tapping done marks an item done, undo reverses it, and a past day can be marked done
- A habit created today shows no expected counts for days before its creation in the weekly summary
- The weekly summary shows done vs expected per habit and the count of one-offs completed, and reloading the page keeps all data
- The app serves a valid manifest and service worker so a browser offers to install it

_Written by the Build Planner (plan.task/1) from the proposal for 2026-12-14-habit-tracker-one-list._
