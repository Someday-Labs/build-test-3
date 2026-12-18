import { test } from "node:test";
import assert from "node:assert/strict";
import {
  addItem, deleteItem, emptyState, expectedInRange, isDone, markDone, renameItem, undo,
  weekStart, weeklySummary,
} from "../src/core.ts";
import { seedState } from "../src/seed.ts";
import { InMemoryStorage } from "../src/storage.ts";

// 2026-12-14 is a Monday.
const MON = "2026-12-14";

test("weeks run Monday to Sunday", () => {
  assert.equal(weekStart("2026-12-20"), MON); // Sunday
  assert.equal(weekStart(MON), MON);
  assert.equal(weekStart("2026-12-21"), "2026-12-21");
});

test("add, rename, delete", () => {
  let { state, item } = addItem(emptyState(), " Stretch ", "daily", MON);
  assert.equal(item.title, "Stretch");
  state = renameItem(state, item.id, "Yoga");
  assert.equal(state.items[0].title, "Yoga");
  state = markDone(state, item.id, MON);
  state = deleteItem(state, item.id);
  assert.equal(state.items.length, 0);
  assert.equal(state.completions.length, 0);
});

test("daily habit counts only from created day", () => {
  const { item } = addItem(emptyState(), "x", "daily", "2026-12-17"); // Thursday
  assert.equal(expectedInRange(item, MON, "2026-12-16"), 0); // earlier days
  assert.equal(expectedInRange(item, MON, "2026-12-20"), 4); // Thu-Sun
});

test("habit created today has no expected counts for earlier days", () => {
  const { state, item } = addItem(emptyState(), "x", "daily", "2026-12-18");
  assert.equal(expectedInRange(item, MON, "2026-12-17"), 0);
  assert.throws(() => markDone(state, item.id, "2026-12-17"));
});

test("weekly habit expects one per week, from creation week", () => {
  const { item } = addItem(emptyState(), "w", "weekly", "2026-12-17");
  assert.equal(expectedInRange(item, "2026-12-07", "2026-12-13"), 0);
  assert.equal(expectedInRange(item, MON, "2026-12-20"), 1);
});

test("one-offs have no expected count", () => {
  const { item } = addItem(emptyState(), "o", "once", MON);
  assert.equal(expectedInRange(item, MON, "2026-12-20"), 0);
});

test("mark done is idempotent; undo removes; past-day done works", () => {
  let { state, item } = addItem(emptyState(), "x", "daily", MON);
  state = markDone(state, item.id, "2026-12-15");
  state = markDone(state, item.id, "2026-12-15");
  assert.equal(state.completions.length, 1);
  assert.ok(isDone(state, item.id, "2026-12-15"));
  state = undo(state, item.id, "2026-12-15");
  assert.ok(!isDone(state, item.id, "2026-12-15"));
});

test("weekly summary: done/expected and one-offs", () => {
  let s = emptyState();
  const a = addItem(s, "daily", "daily", MON); s = a.state;
  const b = addItem(s, "once", "once", MON); s = b.state;
  for (const d of ["2026-12-14", "2026-12-15", "2026-12-17", "2026-12-18"]) s = markDone(s, a.item.id, d);
  s = markDone(s, b.item.id, "2026-12-16");
  const sum = weeklySummary(s, "2026-12-18");
  assert.equal(sum.habits[0].done, 4);
  assert.equal(sum.habits[0].expected, 7);
  assert.deepEqual(sum.oneOffsDone.map((i) => i.title), ["once"]);
  s = undo(s, a.item.id, "2026-12-18");
  assert.equal(weeklySummary(s, MON).habits[0].done, 3);
});

test("seeded data and in-memory storage", () => {
  const st = new InMemoryStorage(seedState("2026-12-18"));
  const s = st.load();
  assert.equal(s.items.filter((i) => i.recurrence === "daily").length, 2);
  assert.equal(s.items.filter((i) => i.recurrence === "weekly").length, 1);
  assert.equal(s.items.filter((i) => i.recurrence === "once").length, 2);
  const read = weeklySummary(s, "2026-12-18").habits.find((h) => h.item.title.startsWith("Read"))!;
  assert.equal(read.expected, 5); // created Wed, through Sun
  assert.equal(read.done, 3); // Wed, Thu, Fri (today)
});
