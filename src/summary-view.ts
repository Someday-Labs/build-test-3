import type { State } from "./core";
import { addDays, toDateString, weekStart } from "./dates";
import { esc } from "./list";
import { summarizeWeek } from "./summary";

export function mountSummary(root: HTMLElement, getState: () => State) {
  let week = weekStart(toDateString(new Date()));

  function render() {
    const s = summarizeWeek(getState(), week);
    const current = week === weekStart(toDateString(new Date()));
    root.innerHTML = `
      <div class="weeknav">
        <button type="button" id="prev">‹ Prev</button>
        <strong>${s.start} – ${s.end}${current ? " (this week)" : ""}</strong>
        <button type="button" id="next" ${current ? "disabled" : ""}>Next ›</button>
      </div>
      <h2>Habits</h2>
      ${
        s.habits.length
          ? `<table>${s.habits
              .map((h) => `<tr><td>${esc(h.item.name)}</td><td class="num">${h.done}/${h.expected}</td></tr>`)
              .join("")}</table>`
          : `<p class="note">No habits expected this week.</p>`
      }
      <h2>One-offs completed: ${s.oneOffs.length}</h2>
      ${s.oneOffs.length ? `<ul>${s.oneOffs.map((i) => `<li>${esc(i.name)}</li>`).join("")}</ul>` : ""}`;
  }

  root.addEventListener("click", (e) => {
    const id = (e.target as HTMLElement).id;
    if (id === "prev") week = addDays(week, -7);
    else if (id === "next" && week < weekStart(toDateString(new Date()))) week = addDays(week, 7);
    else return;
    render();
  });

  return render;
}
