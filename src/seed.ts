import { addDays, addItem, compareDays, emptyState, markDone, weekStart, type Day, type State } from "./core.ts";

const earlier = (a: Day, b: Day) => (compareDays(a, b) <= 0 ? a : b);

/** Sample data relative to `today`, with items created on different dates. */
export function seedState(today: Day): State {
  const mon = weekStart(today);
  let s = emptyState();
  const add = (title: string, r: "daily" | "weekly" | "once", created: Day) => {
    const res = addItem(s, title, r, earlier(created, today));
    s = res.state;
    return res.item;
  };
  const water = add("Drink water", "daily", addDays(mon, -14));
  const read = add("Read 20 pages", "daily", addDays(mon, 2)); // created mid-week (or today)
  const run = add("Long run", "weekly", addDays(mon, -7));
  const tax = add("File tax form", "once", addDays(mon, -3));
  add("Book dentist", "once", addDays(mon, 1));

  // Daily habits: done every day since creation (this week), skipping Tuesday for water.
  for (let d = mon; compareDays(d, today) <= 0; d = addDays(d, 1)) {
    if (d !== addDays(mon, 1)) s = markDone(s, water.id, d);
    if (compareDays(d, read.created) >= 0) s = markDone(s, read.id, d);
  }
  s = markDone(s, run.id, mon);
  s = markDone(s, tax.id, mon);
  return s;
}
