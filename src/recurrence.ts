import type { Item } from "./core";
import { weekDays, weekEnd } from "./dates";

/** Is this habit expected on this day? One-offs are never "expected" on a day. */
export function isExpectedOn(item: Item, date: string): boolean {
  if (item.kind !== "daily") return false;
  return date >= item.createdOn;
}

/**
 * How many completions a habit expects in the Mon–Sun week containing `weekOf`.
 * Habits only count from the day they were created:
 *  - daily: one per day on/after createdOn
 *  - weekly: one per week, for weeks that end on/after createdOn
 *  - one-off: 0 (one-offs are reported separately)
 */
export function expectedInWeek(item: Item, weekOf: string): number {
  switch (item.kind) {
    case "daily":
      return weekDays(weekOf).filter((d) => d >= item.createdOn).length;
    case "weekly":
      return weekEnd(weekOf) >= item.createdOn ? 1 : 0;
    case "oneoff":
      return 0;
  }
}
