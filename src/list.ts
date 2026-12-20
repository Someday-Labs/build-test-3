import { addItem, deleteItem, isDone, markDone, renameItem, undo, type Kind, type State } from "./core";
import { toDateString } from "./dates";
import type { Storage } from "./storage";

export const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const KIND_LABEL: Record<Kind, string> = { daily: "daily", weekly: "weekly", oneoff: "one-off" };

export function mountList(root: HTMLElement, store: Storage, getState: () => State, setState: (s: State) => void) {
  let day = toDateString(new Date());

  const update = (s: State) => {
    setState(s);
    store.save(s);
    render();
  };

  function visible(state: State) {
    return state.items.filter((i) => {
      if (i.createdOn > day && !isDone(state, i.id, day)) return false;
      if (i.kind === "oneoff") {
        const doneAnywhere = state.completions.some((c) => c.itemId === i.id);
        return !doneAnywhere || isDone(state, i.id, day);
      }
      return true;
    });
  }

  function render() {
    const state = getState();
    const today = toDateString(new Date());
    const items = visible(state);
    root.innerHTML = `
      <label class="daybar">Day
        <input type="date" id="day" value="${day}" max="${today}" />
        ${day !== today ? `<button type="button" id="today" class="link">Today</button>` : ""}
      </label>
      ${day !== today ? `<p class="note">Marking done for a past day.</p>` : ""}
      <ul class="items">
        ${items
          .map((i) => {
            const done = isDone(state, i.id, day);
            return `<li class="item ${done ? "is-done" : ""}">
              <div class="meta">
                <input class="name" data-id="${i.id}" value="${esc(i.name)}" aria-label="Item name" />
                <span class="kind">${KIND_LABEL[i.kind]}</span>
                <button type="button" class="link del" data-id="${i.id}" aria-label="Delete ${esc(i.name)}">Delete</button>
              </div>
              <button type="button" class="done" data-id="${i.id}" data-done="${done}">${done ? "Done ✓ — undo" : "Done"}</button>
            </li>`;
          })
          .join("")}
      </ul>
      ${items.length === 0 ? `<p class="note">Nothing here. Add something below.</p>` : ""}
      <form id="add" class="add">
        <input name="name" placeholder="New habit or to-do" required aria-label="New item name" />
        <select name="kind" aria-label="Kind">
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
          <option value="oneoff">One-off</option>
        </select>
        <button type="submit">Add</button>
      </form>`;
  }

  root.addEventListener("click", (e) => {
    const t = e.target as HTMLElement;
    const id = t.dataset.id;
    if (t.id === "today") {
      day = toDateString(new Date());
      render();
    } else if (t.classList.contains("done") && id) {
      const s = getState();
      update(t.dataset.done === "true" ? undo(s, id, day) : markDone(s, id, day));
    } else if (t.classList.contains("del") && id) {
      const item = getState().items.find((i) => i.id === id);
      if (item && confirm(`Delete "${item.name}"?`)) update(deleteItem(getState(), id));
    }
  });

  root.addEventListener("change", (e) => {
    const t = e.target as HTMLInputElement;
    if (t.id === "day") {
      day = t.value && t.value <= toDateString(new Date()) ? t.value : toDateString(new Date());
      render();
    } else if (t.classList.contains("name") && t.dataset.id) {
      update(renameItem(getState(), t.dataset.id, t.value));
    }
  });

  root.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target as HTMLFormElement;
    const data = new FormData(f);
    update(
      addItem(getState(), {
        name: String(data.get("name")),
        kind: data.get("kind") as Kind,
        createdOn: toDateString(new Date()),
      }),
    );
  });

  render();
  return render;
}
