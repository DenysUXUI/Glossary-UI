import assert from "node:assert/strict";
import { test } from "node:test";
import { BY_ID, DATA } from "../src/data/index.js";
import { checkTyped, hintedTooMuch } from "../src/engine/answers.js";
import { esc, norm, plural, strip } from "../src/lib/text.js";

test("відповідь без діакритики й з іншим регістром зараховується", () => {
  const e = BY_ID["L-04"];
  for(const v of ["światło międzyliterowe", "swiatlo miedzyliterowe", " SWIATLO  Miedzyliterowe. "]) assert.equal(checkTyped(e, v), true, v);
  assert.equal(checkTyped(e, "swiatlo"), false);
  assert.equal(checkTyped(e, ""), false);
  assert.equal(checkTyped(e, "   "), false);
});

test("у переліку через «/» або «vs» зараховується будь-який фрагмент і повний термін", () => {
  const lists = DATA.filter(e => /\/|\svs\s/.test(e.pl));
  assert.ok(lists.length >= 5);
  lists.forEach(e => {
    e.pl.split(/\s*\/\s*|\s+vs\s+/).forEach(p => assert.equal(checkTyped(e, p), true, `${e.id}: ${p}`));
    assert.equal(checkTyped(e, e.pl), true, e.id);
  });
});

test("кожен запис приймає власний польський термін", () => {
  DATA.forEach(e => assert.equal(checkTyped(e, norm(e.pl)), true, e.id));
});

test("англійська назва й синонім відповіддю не є", () => {
  const e = BY_ID["A-01"];
  assert.equal(checkTyped(e, "Button"), false);
  assert.equal(checkTyped(e, "btn"), false);
});

test("підказана половина відповіді або більше — картка не зараховується", () => {
  assert.equal(hintedTooMuch(0, "przycisk"), false);
  assert.equal(hintedTooMuch(3, "przycisk"), false);
  assert.equal(hintedTooMuch(4, "przycisk"), true);
  assert.equal(hintedTooMuch(3, "karta"), true);      // 5 літер → межа 3
  assert.equal(hintedTooMuch(2, "karta"), false);
});

test("нормалізація тексту", () => {
  assert.equal(norm("Święta  /Noc."), "swieta / noc");
  assert.equal(norm("s\u0301wiat"), "swiat");                    // «ś» двома символами, як вставляє macOS
  assert.equal(norm("з’являється"), norm("з'являється"));
  assert.equal(norm(null), "");
});

test("екранування, теги, польська множина", () => {
  assert.equal(esc("<b>&"), "&lt;b>&amp;");
  assert.equal(strip("a <b>b</b>"), "a b");
  assert.deepEqual([1, 2, 5, 12, 22, 25, 112].map(n => plural(n, "1", "2-4", "5+")), ["1", "2-4", "5+", "5+", "2-4", "5+", "5+"]);
});

test("пошук знаходить за всіма трьома мовами, без діакритики й за кодом", () => {
  const find = q => DATA.filter(e => e.hay.includes(norm(q))).map(e => e.id);
  assert.ok(find("swiatlo").includes("L-04"));
  assert.ok(find("przycisk").includes("A-01"));
  assert.deepEqual(find("A-01"), ["A-01"]);
  assert.ok(find("<fieldset>").includes("B-14"));                // у записі це &lt;fieldset&gt;
  assert.deepEqual(find("&lt;"), []);
  assert.deepEqual(find("zzzz"), []);
});
