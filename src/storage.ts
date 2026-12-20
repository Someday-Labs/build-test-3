import { emptyState, type State } from "./core";

/** The storage seam. The app only talks to this interface. */
export interface Storage {
  /** Returns saved state, or null if nothing has been saved yet (first run). */
  load(): State | null;
  save(state: State): void;
}

export class MemoryStorage implements Storage {
  private data: string | null = null;
  constructor(initial?: State) {
    if (initial) this.save(initial);
  }
  load(): State | null {
    return this.data ? (JSON.parse(this.data) as State) : null;
  }
  save(state: State): void {
    this.data = JSON.stringify(state);
  }
}

export class LocalStorageStorage implements Storage {
  constructor(
    private key = "one-list:v1",
    private backend: Pick<globalThis.Storage, "getItem" | "setItem"> = localStorage,
  ) {}
  load(): State | null {
    const raw = this.backend.getItem(this.key);
    if (!raw) return null;
    try {
      const s = JSON.parse(raw) as State;
      return Array.isArray(s.items) && Array.isArray(s.completions) ? s : emptyState();
    } catch {
      return emptyState();
    }
  }
  save(state: State): void {
    this.backend.setItem(this.key, JSON.stringify(state));
  }
}
