import { mountList } from "./list";
import { toDateString } from "./dates";
import { LocalStorageStorage } from "./storage";
import { seedState } from "./seed";
import type { State } from "./core";

const store = new LocalStorageStorage();
let state: State = store.load() ?? seedState(toDateString(new Date()));
store.save(state);

const app = document.getElementById("app")!;
app.innerHTML = `<header><h1>One List</h1></header><main id="view"></main>`;
mountList(document.getElementById("view")!, store, () => state, (s) => (state = s));
