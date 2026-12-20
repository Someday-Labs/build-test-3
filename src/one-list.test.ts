import { describe, expect, it } from "vitest";
import { addItem, deleteItem, emptyState, isDone, markDone, renameItem, undo } from "./core";
import { weekStart } from "./dates";
import { expectedInWeek } from "./recurrence";
import { MemoryStorage } from "./storage";
import { seedState } from "./seed";
import { summarizeWeek } from "./summary";

// 2026-12-14 is a Monday; 2026-12-20 a Sunday.
const MON = "2026-12-14";

const withItem = (kind: "daily" | "weekly" | "oneoff", createdOn: string) =>
  addItem(emptyState(), { id: "a", name: "A", kind, createdOn });

describe("core", () => {
  it("adds, renames, deletes", () => {
    let s = withItem("daily", MON);
    s = renameItem(s, "a", "  B ");
    expect(s.items[0].name).toBe("B");
    expect(renameItem(s, "a", "  ").items[0].name).toBe("B");
    s = markDone(s, "a", MON);
    s = deleteItem(s, "a");
    expect(s.items).toHaveLength(0);
    expect(s.completions).toHaveLength(0);
  });

  it("marks done (idempotent), undoes, and supports past days", () => {
    let s = withItem("daily", "2026-12-01");
    s = markDone(markDone(s, "a", "2026-12-05"), "a", "2026-12-05");
    expect(s.completions).toHaveLength(1);
    expect(isDone(s, "a", "2026-12-05")).toBe(true);
    expect(isDone(s, "a", "2026-12-06")).toBe(false);
    s = undo(s, "a", "2026-12-05");
    expect(isDone(s, "a", "2026-12-05")).toBe(false);
  });
});

describe("recurrence and week math", () => {
  it("weeks run Monday to Sunday", () => {
    expect(weekStart("2026-12-20")).toBe(MON);
    expect(weekStart(MON)).toBe(MON);
    expect(weekStart("2026-12-21")).toBe("2026-12-21");
  });

  it("daily expects 7 for a full week, and only from creation day", () => {
    expect(expectedInWeek(withItem("daily", "2026-01-01").items[0], MON)).toBe(7);
    expect(expectedInWeek(withItem("daily", "2026-12-17").items[0], MON)).toBe(4); // Thu-Sun
    expect(expectedInWeek(withItem("daily", "2026-12-21").items[0], MON)).toBe(0);
  });

  it("weekly expects 1 per week from the creation week; one-off expects 0", () => {
    const w = withItem("weekly", "2026-12-18").items[0];
    expect(expectedInWeek(w, MON)).toBe(1);
    expect(expectedInWeek(w, "2026-12-07")).toBe(0);
    expect(expectedInWeek(withItem("oneoff", MON).items[0], MON)).toBe(0);
  });
});

describe("weekly summary", () => {
  it("reports done/expected and ignores days before creation", () => {
    let s = withItem("daily", "2026-12-17");
    s = markDone(s, "a", "2026-12-15"); // before creation: not counted
    s = markDone(s, "a", "2026-12-17");
    s = markDone(s, "a", "2026-12-18");
    const row = summarizeWeek(s, MON).habits[0];
    expect([row.done, row.expected]).toEqual([2, 4]);
  });

  it("omits habits not yet created in that week", () => {
    expect(summarizeWeek(withItem("daily", "2026-12-21"), MON).habits).toHaveLength(0);
  });

  it("undo is reflected in the summary", () => {
    let s = markDone(withItem("daily", MON), "a", MON);
    expect(summarizeWeek(s, MON).habits[0].done).toBe(1);
    s = undo(s, "a", MON);
    expect(summarizeWeek(s, MON).habits[0].done).toBe(0);
  });

  it("shows a one-off only in the week it was completed", () => {
    const s = markDone(withItem("oneoff", "2026-12-01"), "a", "2026-12-16");
    expect(summarizeWeek(s, MON).oneOffs).toHaveLength(1);
    expect(summarizeWeek(s, "2026-12-07").oneOffs).toHaveLength(0);
    expect(summarizeWeek(s, "2026-12-21").oneOffs).toHaveLength(0);
    expect(summarizeWeek(s, MON).habits).toHaveLength(0);
  });

  it("seed data yields varied, non-trivial numbers", () => {
    const rows = summarizeWeek(seedState("2026-12-20"), MON).habits;
    expect(new Set(rows.map((r) => r.expected)).size).toBeGreaterThan(1);
    expect(rows.some((r) => r.done > 0)).toBe(true);
  });
});

describe("storage seam", () => {
  it("memory storage round-trips and starts empty", () => {
    const m = new MemoryStorage();
    expect(m.load()).toBeNull();
    const s = markDone(withItem("daily", MON), "a", MON);
    m.save(s);
    expect(m.load()).toEqual(s);
  });
});
