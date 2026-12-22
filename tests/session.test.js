import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { BY_ID, DATA, ORDER, PAIRS } from "../src/data/index.js";
import { DAY, INTERVAL, progress, replaceProgress } from "../src/engine/progress.js";
import { dueList, interleave, newList, nextDue, pairSets } from "../src/engine/queues.js";
import { inSel, loadSelection, selection, selKeys, toggleCategory } from "../src/engine/selection.js";
import * as S from "../src/engine/session.js";
import { fakeStorage, freezeTime, NOW } from "./helpers.js";

const rec = (b, days, l = 0, s = 1) => ({b, due: NOW + days*DAY, l, s});
beforeEach(() => { freezeTime(); fakeStorage(); replaceProgress({}); loadSelection(); S.endSession(); });

test("нові поняття: відбір п'яти, «вже знаю» одразу в бокс 4", () => {
  S.startNew();
  assert.equal(S.session.target, 5);
  const [known, ...learn] = S.session.pool;
  S.pickKnown(known); S.session.p++;
  assert.deepEqual(progress[known.id], {b:4, due:NOW + INTERVAL[4], l:0, s:1});
  learn.slice(0, 5).forEach(e => { assert.equal(S.pickingOver(), false); S.pickLearn(e); S.session.items.push(e); S.session.p++; });
  assert.equal(S.pickingOver(), true);
  S.startLearning();
  assert.equal(S.session.phase, "learn");
  assert.equal(S.session.target, 5);
});

test("нові: «Pokazuj dalej» повертає картку в кінець сесії й помилкою не є", () => {
  S.startNew(); const e = S.session.pool[0];
  S.pickLearn(e); S.session.items.push(e); S.startLearning();
  S.finishCard(e, false);
  assert.deepEqual(progress[e.id], {b:1, due:NOW, l:0, s:1});
  assert.equal(S.session.items.length, 2);
  assert.equal(S.session.done, 0);
  S.finishCard(e, true);
  assert.deepEqual(progress[e.id], {b:2, due:NOW + INTERVAL[2], l:0, s:2});
  assert.equal(S.session.done, 1);
});

test("Powtórka: помилка скидає в бокс 1, рахує промах і закриває картку", () => {
  replaceProgress({"A-01": rec(4, -1), "B-01": rec(5, -2), "C-01": rec(3, 5)});
  S.startRev();
  assert.deepEqual(S.session.items.map(e => e.id).sort(), ["A-01", "B-01"]);
  S.finishCard(BY_ID["A-01"], false);
  assert.deepEqual(progress["A-01"], {b:1, due:NOW, l:1, s:2});
  S.finishCard(BY_ID["B-01"], true);
  assert.equal(progress["B-01"].b, 5);                 // вище за 5 не росте
  assert.equal(progress["B-01"].due, NOW + INTERVAL[5]);
  assert.deepEqual([S.session.done, S.session.right, S.session.wrong, S.session.items.length], [2, 1, 1, 2]);
});

test("Powtórka: не більше десяти, найдавніші перші", () => {
  replaceProgress(Object.fromEntries(DATA.slice(0, 14).map((e, i) => [e.id, rec(2, -1 - i)])));
  assert.deepEqual(dueList().map(e => e.id), DATA.slice(0, 14).reverse().map(e => e.id));
  S.startRev();
  assert.equal(S.session.items.length, 10);
  assert.ok(!S.session.items.some(e => DATA.indexOf(e) < 4));
});

test("«Co jest co?» прогрес не пише, набори без повторів", () => {
  S.startPair();
  assert.equal(S.session.sets.length, 8);
  assert.equal(new Set(S.session.sets).size, 8);
  assert.deepEqual(progress, {});
});

test("наступна Powtórka: скільки днів і скільки понять", () => {
  assert.equal(nextDue(), null);
  replaceProgress({"A-01": rec(2, 1.2), "B-01": rec(2, 1.9), "C-01": rec(3, 6)});
  assert.deepEqual(nextDue(), {days: 2, count: 2});
});

test("вибір категорій: фільтр, збереження, останню не зняти, усі = null", () => {
  const box = fakeStorage();
  ORDER.slice(1).forEach(k => assert.equal(toggleCategory(k), true));
  assert.deepEqual(selKeys(), ["A"]);
  assert.equal(toggleCategory("A"), false);
  assert.equal(box.get("katalog-ui-cats"), '["A"]');
  assert.ok(newList().every(e => e.c === "A") && newList().length === 9);
  loadSelection();
  assert.deepEqual([...selection], ["A"]);
  assert.equal(toggleCategory("*"), true);
  assert.equal(selection, null);
  assert.equal(box.has("katalog-ui-cats"), false);
  assert.ok(DATA.every(inSel));
});

test("вибір категорій: зіпсоване збереження ігнорується", () => {
  for(const bad of ["{", "5", "[]", '["constructor"]', JSON.stringify(ORDER)]){
    fakeStorage({"katalog-ui-cats": bad}); loadSelection();
    assert.equal(selection, null, bad);
  }
});

test("набір «Co jest co?» береться, лише коли всі його терміни у вибраних категоріях", () => {
  assert.equal(pairSets().length, PAIRS.length);
  ORDER.filter(k => k !== "H").forEach(toggleCategory);
  assert.deepEqual(pairSets(), []);                    // у H власних наборів немає
});

test("сусідні картки — з різних категорій, поки є з чого вибирати", () => {
  const pick = c => DATA.filter(e => e.c === c).slice(0, 3);
  const items = interleave([...pick("A"), ...pick("B"), ...pick("C")]);
  assert.equal(new Set(items).size, 9);
  items.slice(0, 6).forEach((e, i) => { if(i) assert.notEqual(e.c, items[i-1].c); });
});
