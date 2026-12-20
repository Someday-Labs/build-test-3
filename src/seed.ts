import { addDays } from "./dates";
import { markDone, type State, emptyState, type Kind } from "./core";

/** Sample data relative to `today`, with items created at varied dates. */
export function seedState(today: string): State {
  const items: { id: string; name: string; kind: Kind; ago: number }[] = [
    { id: "seed-water", name: "Drink water", kind: "daily", ago: 20 },
    { id: "seed-walk", name: "Walk 20 minutes", kind: "daily", ago: 10 },
    { id: "seed-read", name: "Read a few pages", kind: "daily", ago: 3 },
    { id: "seed-plants", name: "Water the plants", kind: "weekly", ago: 15 },
    { id: "seed-dentist", name: "Book dentist", kind: "oneoff", ago: 5 },
    { id: "seed-bills", name: "Pay electricity bill", kind: "oneoff", ago: 2 },
  ];
  let s: State = {
    ...emptyState(),
    items: items.map((i) => ({ id: i.id, name: i.name, kind: i.kind, createdOn: addDays(today, -i.ago) })),
  };
  // Deterministic, patchy history so the summary shows varied numbers.
  for (let ago = 1; ago <= 20; ago++) {
    const d = addDays(today, -ago);
    if (ago % 4 !== 0) s = markDone(s, "seed-water", d);
    if (ago <= 10 && ago % 3 !== 0) s = markDone(s, "seed-walk", d);
    if (ago <= 3 && ago !== 2) s = markDone(s, "seed-read", d);
  }
  s = markDone(s, "seed-plants", addDays(today, -9));
  s = markDone(s, "seed-dentist", addDays(today, -4));
  return s;
}
