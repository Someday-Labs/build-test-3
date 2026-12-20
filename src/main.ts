import { mountList } from "./list";
import { mountSummary } from "./summary-view";
import { toDateString } from "./dates";
import { LocalStorageStorage } from "./storage";
import { seedState } from "./seed";
import type { State } from "./core";

const store = new LocalStorageStorage();
let state: State = store.load() ?? seedState(toDateString(new Date()));
store.save(state);

const app = document.getElementById("app")!;
app.innerHTML = `
  <header><h1>One List</h1>
    <nav><a href="#/" id="nav-list">List</a><a href="#/summary" id="nav-summary">Summary</a></nav>
  </header>
  <main><div id="list"></div><div id="summary" hidden></div></main>`;

const listEl = document.getElementById("list")!;
const summaryEl = document.getElementById("summary")!;
const renderList = mountList(listEl, store, () => state, (s) => (state = s));
const renderSummary = mountSummary(summaryEl, () => state);

function route() {
  const onSummary = location.hash === "#/summary";
  listEl.hidden = onSummary;
  summaryEl.hidden = !onSummary;
  (onSummary ? renderSummary : renderList)();
}
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
}
window.addEventListener("hashchange", route);
route();
