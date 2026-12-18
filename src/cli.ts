import { isDone, weeklySummary, type Day, type State } from "./core.ts";
import { seedState } from "./seed.ts";
import { InMemoryStorage, type Storage } from "./storage.ts";

export function localToday(now = new Date()): Day {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${p(now.getMonth() + 1)}-${p(now.getDate())}`;
}

export function render(state: State, today: Day, week: Day = today): string {
  const out: string[] = [`One List — ${today}`, ""];
  for (const i of state.items) {
    const mark = isDone(state, i.id, today) ? "[x]" : "[ ]";
    out.push(`${mark} ${i.title}  (${i.recurrence}, since ${i.created})`);
  }
  const sum = weeklySummary(state, week);
  out.push("", `Week ${sum.weekStart} – ${sum.weekEnd}`, "Habits:");
  for (const h of sum.habits) out.push(`  ${h.done}/${h.expected}  ${h.item.title}`);
  out.push(`One-offs completed: ${sum.oneOffsDone.length}`);
  for (const i of sum.oneOffsDone) out.push(`  ✓ ${i.title}`);
  if (sum.oneOffsOpen.length) out.push(`One-offs open: ${sum.oneOffsOpen.map((i) => i.title).join(", ")}`);
  return out.join("\n");
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const today = process.argv[2] ?? localToday(); // optional: YYYY-MM-DD
  const storage: Storage = new InMemoryStorage(seedState(today));
  console.log(render(storage.load(), today));
}
