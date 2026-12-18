import { emptyState, type State } from "./core.ts";

/** The seam: swap for a file/SQLite implementation later. */
export interface Storage {
  load(): State;
  save(state: State): void;
}

export class InMemoryStorage implements Storage {
  private state: State;
  constructor(initial: State = emptyState()) {
    this.state = initial;
  }
  load(): State {
    return this.state;
  }
  save(state: State): void {
    this.state = state;
  }
}
