// Pure core: items and completions. No DOM, no storage, no clock.
// Dates are local calendar days as "YYYY-MM-DD" strings.

export type Kind = "daily" | "weekly" | "oneoff";

export interface Item {
  id: string;
  name: string;
  kind: Kind;
  createdOn: string;
}

export interface Completion {
  itemId: string;
  date: string;
}

export interface State {
  items: Item[];
  completions: Completion[];
}

export const emptyState = (): State => ({ items: [], completions: [] });

export function addItem(
  state: State,
  input: { name: string; kind: Kind; createdOn: string; id?: string },
): State {
  const name = input.name.trim();
  if (!name) return state;
  const id = input.id ?? `i${state.items.length}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  return { ...state, items: [...state.items, { id, name, kind: input.kind, createdOn: input.createdOn }] };
}

export function renameItem(state: State, id: string, name: string): State {
  const n = name.trim();
  if (!n) return state;
  return { ...state, items: state.items.map((i) => (i.id === id ? { ...i, name: n } : i)) };
}

export function deleteItem(state: State, id: string): State {
  return {
    items: state.items.filter((i) => i.id !== id),
    completions: state.completions.filter((c) => c.itemId !== id),
  };
}

export function isDone(state: State, id: string, date: string): boolean {
  return state.completions.some((c) => c.itemId === id && c.date === date);
}

/** Mark done on a given day (today or a past day). Idempotent. */
export function markDone(state: State, id: string, date: string): State {
  if (!state.items.some((i) => i.id === id) || isDone(state, id, date)) return state;
  return { ...state, completions: [...state.completions, { itemId: id, date }] };
}

export function undo(state: State, id: string, date: string): State {
  return {
    ...state,
    completions: state.completions.filter((c) => !(c.itemId === id && c.date === date)),
  };
}
