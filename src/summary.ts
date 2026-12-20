import type { Item, State } from "./core";
import { inWeek, weekStart, weekEnd } from "./dates";
import { expectedInWeek } from "./recurrence";

export interface HabitRow {
  item: Item;
  done: number;
  expected: number;
}

export interface WeekSummary {
  start: string;
  end: string;
  habits: HabitRow[];
  /** One-offs completed during this week (shown only in the week they were completed). */
  oneOffs: Item[];
}

export function summarizeWeek(state: State, weekOf: string): WeekSummary {
  const habits: HabitRow[] = [];
  const oneOffs: Item[] = [];

  for (const item of state.items) {
    const dates = state.completions
      .filter((c) => c.itemId === item.id && inWeek(c.date, weekOf))
      .map((c) => c.date);

    if (item.kind === "oneoff") {
      if (dates.length > 0) oneOffs.push(item);
      continue;
    }

    const expected = expectedInWeek(item, weekOf);
    if (expected === 0) continue; // not created yet in this week
    // Only completions on/after creation count; cap at expected.
    const valid = new Set(dates.filter((d) => d >= item.createdOn));
    habits.push({ item, done: Math.min(valid.size, expected), expected });
  }

  return { start: weekStart(weekOf), end: weekEnd(weekOf), habits, oneOffs };
}
