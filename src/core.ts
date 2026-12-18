// Pure core: items, completions, recurrence, weekly summary.
// Dates are plain "YYYY-MM-DD" strings (local calendar days); no clocks inside.

export type Day = string;
export type Recurrence = "daily" | "weekly" | "once";

export interface Item {
  id: string;
  title: string;
  recurrence: Recurrence;
  created: Day;
}

export interface Completion {
  itemId: string;
  day: Day;
}

export interface State {
  items: Item[];
  completions: Completion[];
  nextId: number;
}

export const emptyState = (): State => ({ items: [], completions: [], nextId: 1 });

// ---- date helpers (UTC arithmetic on calendar days avoids DST issues) ----
const toMs = (d: Day) => {
  const [y, m, dd] = d.split("-").map(Number);
  return Date.UTC(y, m - 1, dd);
};
const fromMs = (ms: number): Day => new Date(ms).toISOString().slice(0, 10);
export const addDays = (d: Day, n: number): Day => fromMs(toMs(d) + n * 86400000);
export const compareDays = (a: Day, b: Day) => toMs(a) - toMs(b);

/** Monday of the week containing `d`. */
export function weekStart(d: Day): Day {
  const dow = new Date(toMs(d)).getUTCDay(); // 0=Sun
  return addDays(d, -((dow + 6) % 7));
}
export const weekDays = (start: Day): Day[] =>
  Array.from({ length: 7 }, (_, i) => addDays(start, i));

// ---- operations (all return a new State) ----
export function addItem(
  s: State,
  title: string,
  recurrence: Recurrence,
  created: Day,
): { state: State; item: Item } {
  const t = title.trim();
  if (!t) throw new Error("Title required");
  const item: Item = { id: String(s.nextId), title: t, recurrence, created };
  return { state: { ...s, items: [...s.items, item], nextId: s.nextId + 1 }, item };
}

function find(s: State, id: string): Item {
  const it = s.items.find((i) => i.id === id);
  if (!it) throw new Error(`No such item: ${id}`);
  return it;
}

export function renameItem(s: State, id: string, title: string): State {
  const t = title.trim();
  if (!t) throw new Error("Title required");
  find(s, id);
  return { ...s, items: s.items.map((i) => (i.id === id ? { ...i, title: t } : i)) };
}

export function deleteItem(s: State, id: string): State {
  find(s, id);
  return {
    ...s,
    items: s.items.filter((i) => i.id !== id),
    completions: s.completions.filter((c) => c.itemId !== id),
  };
}

export const isDone = (s: State, id: string, day: Day) =>
  s.completions.some((c) => c.itemId === id && c.day === day);

/** Mark done on `day` (today or a past day). Idempotent. Not before creation. */
export function markDone(s: State, id: string, day: Day): State {
  const it = find(s, id);
  if (compareDays(day, it.created) < 0) throw new Error("Cannot complete before the item was created");
  if (isDone(s, id, day)) return s;
  return { ...s, completions: [...s.completions, { itemId: id, day }] };
}

export function undo(s: State, id: string, day: Day): State {
  return { ...s, completions: s.completions.filter((c) => !(c.itemId === id && c.day === day)) };
}

// ---- recurrence ----
/**
 * Number of completions expected for an item within [from, to] inclusive.
 * - daily: one per day, only from the created day onward
 * - weekly: one per Mon–Sun week, counted if the week contains or follows creation
 *   (i.e. the item's creation week counts, earlier weeks don't)
 * - once: no expectation (reported separately)
 */
export function expectedInRange(item: Item, from: Day, to: Day): number {
  if (item.recurrence === "once") return 0;
  const start = compareDays(from, item.created) > 0 ? from : item.created;
  if (compareDays(start, to) > 0) return 0;
  if (item.recurrence === "daily") return (toMs(to) - toMs(start)) / 86400000 + 1;
  // weekly: expected once if the range's week is not before the creation week
  return compareDays(weekStart(to), weekStart(item.created)) >= 0 ? 1 : 0;
}

// ---- weekly summary ----
export interface HabitLine {
  item: Item;
  done: number;
  expected: number;
}
export interface Summary {
  weekStart: Day;
  weekEnd: Day;
  habits: HabitLine[];
  oneOffsDone: Item[];
  oneOffsOpen: Item[];
}

export function weeklySummary(s: State, anyDayInWeek: Day): Summary {
  const start = weekStart(anyDayInWeek);
  const end = addDays(start, 6);
  const inWeek = (d: Day) => compareDays(d, start) >= 0 && compareDays(d, end) <= 0;
  const habits: HabitLine[] = [];
  const oneOffsDone: Item[] = [];
  const oneOffsOpen: Item[] = [];
  for (const item of s.items) {
    const days = new Set(
      s.completions.filter((c) => c.itemId === item.id && inWeek(c.day)).map((c) => c.day),
    );
    if (item.recurrence === "once") {
      if (days.size > 0) oneOffsDone.push(item);
      else if (compareDays(item.created, end) <= 0) oneOffsOpen.push(item);
      continue;
    }
    const expected = expectedInRange(item, start, end);
    // weekly habits: more than one completion in a week still counts once
    const done = item.recurrence === "weekly" ? Math.min(days.size, 1) : days.size;
    // only completions on/after creation can exist (markDone enforces it)
    if (expected > 0 || done > 0) habits.push({ item, done, expected });
  }
  return { weekStart: start, weekEnd: end, habits, oneOffsDone, oneOffsOpen };
}
