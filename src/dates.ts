// Calendar-day helpers on "YYYY-MM-DD" strings (timezone-free arithmetic via UTC).

const parse = (d: string): number => {
  const [y, m, day] = d.split("-").map(Number);
  return Date.UTC(y, m - 1, day);
};
const fmt = (ms: number): string => new Date(ms).toISOString().slice(0, 10);

export function addDays(date: string, n: number): string {
  return fmt(parse(date) + n * 86400000);
}

/** Local calendar day of a JS Date. */
export function toDateString(d: Date): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

/** Monday of the week containing `date`. */
export function weekStart(date: string): string {
  const dow = new Date(parse(date)).getUTCDay(); // 0 = Sunday
  return addDays(date, -((dow + 6) % 7));
}

export function weekEnd(date: string): string {
  return addDays(weekStart(date), 6);
}

export function weekDays(date: string): string[] {
  const s = weekStart(date);
  return Array.from({ length: 7 }, (_, i) => addDays(s, i));
}

export function inWeek(day: string, weekOf: string): boolean {
  const s = weekStart(weekOf);
  return day >= s && day <= addDays(s, 6); // ISO strings compare lexicographically
}
