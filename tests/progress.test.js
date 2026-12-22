import assert from "node:assert/strict";
import { globSync, readFileSync } from "node:fs";
import { beforeEach, test } from "node:test";
import * as P from "../src/engine/progress.js";
import { fakeStorage, freezeTime, NOW } from "./helpers.js";

beforeEach(() => { freezeTime(); fakeStorage(); P.replaceProgress({}); });

test("чужий або зіпсований файл: лишаються тільки осмислені записи", () => {
  const good = {b:2, due:5, l:0, s:1};
  const {st, kept, unknown} = P.sanitizeProgress({
    "A-01": good, "Z-99": good, "A-1": good, "B-02": {b:9, due:1}, "B-03": {b:1.5, due:1}, "B-04": {b:1}, "B-05": null, "B-06": {b:1, due:7, l:"3", s:-4}
  });
  assert.deepEqual(st, {"A-01": good, "Z-99": good, "B-06": {b:1, due:7, l:3, s:0}});
  assert.equal(kept, 2);
  assert.equal(unknown, 1);                          // запис з новішої версії не губиться
  for(const bad of [null, [], "x", 5]) assert.deepEqual(P.sanitizeProgress(bad), {st:{}, kept:0, unknown:0});
});

test("збереження й читання — той самий ключ і та сама форма", () => {
  const box = fakeStorage();
  P.replaceProgress({"A-01": {b:3, due:NOW, l:1, s:4}});
  assert.equal(box.get("katalog-ui-v1"), JSON.stringify({"A-01": {b:3, due:NOW, l:1, s:4}}));
  P.loadProgress();
  assert.deepEqual(P.progress, {"A-01": {b:3, due:NOW, l:1, s:4}});
});

test("ключі сховища ті самі, що в docs/flows/progress.md: за ними лежить прогрес людей", () => {
  const stores = globSync(import.meta.dirname + "/../src/**/*.js").map(f => readFileSync(f, "utf8")).filter(src => src.includes("localStorage."));
  const keys = stores.flatMap(src => src.match(/katalog-ui-[\w-]+/g) || []);
  assert.deepEqual([...new Set(keys)].sort(), ["katalog-ui-cats", "katalog-ui-lang", "katalog-ui-v1"]);
});

test("зіпсоване сховище дає порожній прогрес", () => {
  fakeStorage({"katalog-ui-v1": "{{{"});
  P.loadProgress();
  assert.deepEqual(P.progress, {});
});

test("переповнене сховище: застосунок працює далі й попереджає", () => {
  let warned = 0;
  P.whenStoreFails(() => warned++);
  fakeStorage({}, {broken: "write"});
  P.recordOf("A-01").b = 1;
  P.saveProgress();
  assert.equal(warned, 1);
  assert.equal(P.storeBad, true);
  P.whenStoreFails(() => {});
});

test("recordOf створює запис, boxOf — ні", () => {
  assert.equal(P.boxOf("A-01"), 0);
  assert.deepEqual(P.progress, {});
  assert.deepEqual(P.recordOf("A-01"), {b:0, due:0, l:0, s:0});
  assert.deepEqual(Object.keys(P.progress), ["A-01"]);
});

test("бокси 0–5 → чотири стани", () => {
  assert.deepEqual([0,1,2,3,4,5].map(b => P.STATE_NAMES[P.stateOf(b)]), ["Nowe","Uczę się","Uczę się","Znam","Znam","Opanowane"]);
});

test("інтервали Leitner: 0 · 0 · 2 · 7 · 21 · 60 днів", () => {
  assert.deepEqual(P.INTERVAL.map(x => x / P.DAY), [0, 0, 2, 7, 21, 60]);
});
