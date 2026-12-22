// Перевірка в браузері: проходить застосунок як користувач, знімає екрани й шукає поломки.
//   npm run screens                        усі сцени, екран за екраном до кінця сторінки → screens/
//   npm run screens -- --entry F-06        один запис: каталог трьома мовами, питання, відповідь, «Co jest co?»
//   npm run screens -- --against main      що змінилось на вигляд проти main: сцени, кожен запис, кожен компонент → screens/diff/
//   npm run screens -- --desktop           будь-яка з цих команд на 1280 px
//   npm run screens -- --site              перевірити зібраний сайт _site/ (спершу npm run build)
// Коли щось зламано, команда називає сцену й завершується з помилкою.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { BY_ID, PAIRS } from "../src/data/index.js";
import { DESKTOP, inspect, NOW, openApp, openBrowser, PHONE, pixelDiff, shootPieces, shootScreens } from "./camera.js";
import { serve } from "./serve.js";

const ROOT = resolve(import.meta.dirname, ".."), OUT = join(ROOT, "screens"), DAY = 864e5;
const args = process.argv.slice(2);
const after = flag => args.includes(flag) ? args[args.indexOf(flag) + 1] : null;
const view = args.includes("--desktop") ? DESKTOP : PHONE;
const stop = text => { console.error(text); process.exit(2); };

/* прогрес для екранів, яким потрібні дані: 12 карток до повторення, чотири засвоєні, слабкі місця */
const PROGRESS = JSON.stringify(Object.fromEntries([
  ...["A-01","A-05","B-03","B-07","C-01","D-02","E-06","F-01","G-01","H-03","K-03","L-04"].map((id, i) => [id, {b:1 + i % 3, due:NOW - (i + 1)*DAY, l:i % 4, s:3}]),
  ...["A-02","A-03","B-01","E-01"].map(id => [id, {b:5, due:NOW + 40*DAY, l:0, s:6}])
]));
/* одне поняття, яке чекає повторення: «Powtórka» покаже саме його */
const only = id => ({"katalog-ui-v1": JSON.stringify({[id]: {b:1, due:NOW - DAY, l:1, s:3}})});

/* Кожна сцена — шлях користувача від чистого старту до екрана.
   Команди: t.click(селектор) · t.fill(селектор, текст) · t.wait(мс, коли на екрані щось рухається) · t.open(адреса, чого чекати) ·
   t.reopen(що вже лежить у localStorage, true — якщо сховище відмовляє) */
const SCENES = {
  "01-start": async t => {},
  "02-start-powtorka": async t => { await t.reopen({"katalog-ui-v1": PROGRESS}); },
  "03-kategorie": async t => { await t.reopen({"katalog-ui-cats": '["A","C","L"]'}); await t.click("#pick"); },
  "04-wybor": async t => { await t.click("#m-new"); },
  "05-pytanie": async t => { await t.click("#m-new"); for(let i = 0; i < 5; i++){ await t.click("#actR"); await t.wait(700); } },
  "06-odpowiedz": async t => { await SCENES["05-pytanie"](t); await t.click("#w-eye"); },
  "07-pisanie": async t => { await SCENES["05-pytanie"](t); await t.click("#w-kbd"); },
  "08-pisanie-blad": async t => { await SCENES["07-pisanie"](t); for(const v of ["a", "b", "c"]){ await t.fill("#ans", v); await t.click("#chk"); } },
  "09-co-jest-co": async t => { await t.click("#m-pair"); },
  "10-co-jest-co-odpowiedz": async t => { await t.click("#m-pair"); await t.click(".l-optpick"); },
  "11-gotowe": async t => { await t.reopen(only("A-01")); await t.click("#m-rev"); await t.click("#w-eye"); await t.click("#actL"); await t.wait(700); },
  "12-katalog": async t => { await t.click('[data-v="cat"]'); },
  "13-katalog-pusty": async t => { await t.click('[data-v="cat"]'); await t.fill("#q", "zzzz"); await t.wait(200); },
  "14-postep-pusty": async t => { await t.click('[data-v="prog"]'); },
  "15-postep": async t => { await t.reopen({"katalog-ui-v1": PROGRESS}); await t.click('[data-v="prog"]'); },
  "16-brak-zapisu": async t => { await t.reopen({}, true); await t.click("#m-new"); await t.click("#actR"); await t.wait(700); },
  "17-design-system": async t => { await t.open("/design-system/", "body[data-ready]"); }
};

/* Проходить сцени на одній версії застосунку. Повертає знімки «сцена» або «сцена-2», «сцена-3» нижче по сторінці */
async function walk(browser, base){
  const shots = {}, problems = new Set(), queue = Object.entries(SCENES);
  const worker = async () => {
    for(let job; job = queue.shift();){
      const [name, scene] = job, report = text => problems.add(`${name}: ${text}`);
      let page;
      const t = {
        reopen: async (stored, broken) => { await page?.context().close(); page = await openApp(browser, base, view, {stored, broken, report}); },
        open: async (path, ready) => { await page.goto(base + path); await page.waitForSelector(ready, {timeout:10000}); },
        click: s => page.locator(s).first().click({timeout:10000}),
        fill: (s, text) => page.fill(s, text),
        wait: ms => page.clock.runFor(ms)
      };
      try {
        await t.reopen(); await scene(t);
        (await page.evaluate(inspect)).forEach(report);
        (await shootScreens(page)).forEach((png, i) => shots[name + (i ? "-" + (i + 1) : "")] = png);
      } catch(e) { report(`сценарій обірвався — ${e.message.split("\n")[0]}`); }
      await page?.context().close();
    }
  };
  await Promise.all([worker(), worker(), worker(), worker()]);
  return {shots, problems:[...problems].sort()};
}

/* Один запис усюди, де його побачить людина */
async function walkEntry(browser, base, id){
  const shots = {}, problems = new Set(), report = text => problems.add(`${id}: ${text}`);
  const still = {animations:"disabled", caret:"hide"};
  const inCatalog = async () => {
    const page = await openApp(browser, base, {...view, viewport:{...view.viewport, height:2000}}, {report});
    await page.click('[data-v="cat"]'); await page.fill("#q", id); await page.clock.runFor(200);
    const card = page.locator(`.l-entry[data-id="${id}"]`);
    for(const lang of ["ua", "pl", "en"]){ await card.locator(`[data-l="${lang}"]`).click(); shots[`${id}-katalog-${lang}`] = await card.screenshot(still); }
    (await page.evaluate(inspect)).forEach(report); await page.context().close();
  };
  const inLearning = async () => {
    const page = await openApp(browser, base, view, {stored:only(id), report});
    await page.click("#m-rev"); await page.evaluate(() => document.fonts.ready); shots[`${id}-pytanie`] = await page.screenshot(still);
    await page.click("#w-eye"); (await shootScreens(page)).forEach((png, i) => shots[`${id}-odpowiedz${i ? "-" + (i + 1) : ""}`] = png);
    await page.context().close();
  };
  const inPairs = async () => {
    const sets = PAIRS.filter(p => p.includes(id)); if(!sets.length) return;
    const setup = page => page.route("**/src/data/pairs.js", r => r.fulfill({contentType:"text/javascript", body:`export const PAIRS = ${JSON.stringify(sets)};`}));
    const page = await openApp(browser, base, view, {report, setup});
    await page.click("#m-pair"); (await shootScreens(page)).forEach((png, i) => shots[`${id}-co-jest-co${i ? "-" + (i + 1) : ""}`] = png);
    await page.context().close();
  };
  await Promise.all([inCatalog(), inLearning(), inPairs()]);
  return {shots, problems:[...problems].sort()};
}

/* Гілка чи коміт. У свіжій хмарній сесії місцевої main може не бути, тоді беремо ту, що на GitHub */
function commitOf(ref){
  for(const name of [ref, "origin/" + ref]) try { return execFileSync("git", ["rev-parse", "--verify", "--quiet", name + "^{commit}"], {cwd:ROOT, encoding:"utf8"}).trim(); } catch {}
  stop(`Немає гілки чи коміту «${ref}». Спершу: git fetch origin ${ref}`);
}

/* Порівнює дві версії й складає пари «до» і «після» у screens/diff/ */
async function compare(browser, base, ref, shots){
  const commit = commitOf(ref), dir = mkdtempSync(join(tmpdir(), "katalog-"));
  try {
    execFileSync("tar", ["-x", "-C", dir], {input: execFileSync("git", ["archive", commit], {cwd:ROOT, maxBuffer:1e9})});
    const old = await serve(0, dir), was = `http://127.0.0.1:${old.port}`;
    const [before, piecesBefore, pieces] = await Promise.all([walk(browser, was), shootPieces(browser, was, view), shootPieces(browser, base, view)]);
    old.close(); mkdirSync(join(OUT, "diff"), {recursive:true});
    const page = await browser.newPage();
    const changes = async (a, b) => {
      const list = [];
      for(const n of [...new Set([...Object.keys(a), ...Object.keys(b)])].sort()){
        const d = a[n] && b[n] ? await pixelDiff(page, a[n], b[n]) : null;
        if(d === 0) continue;
        list.push(n + (d === null ? (b[n] ? " (нове)" : " (зникло)") : d < 0 ? " (інший розмір)" : ` (${d} px)`));
        if(a[n]) writeFileSync(join(OUT, "diff", n + "-do.png"), a[n]);
        if(b[n]) writeFileSync(join(OUT, "diff", n + "-po.png"), b[n]);
      }
      return list;
    };
    const entry = n => /^[A-Z]-\d\d$/.test(n), some = (all, want) => Object.fromEntries(Object.entries(all).filter(([n]) => entry(n) === want));
    const found = {
      "Екрани": await changes(before.shots, shots),
      "Записи": await changes(some(piecesBefore, true), some(pieces, true)),
      "Дизайн-система": Object.values(some(piecesBefore, false)).length ? await changes(some(piecesBefore, false), some(pieces, false)) : []
    };
    const any = Object.entries(found).filter(([, list]) => list.length);
    console.log(any.length ? `Змінилось на вигляд проти ${ref}, пари -do і -po у screens/diff/:\n${any.map(([k, list]) => `  ${k}: ${list.join(", ")}`).join("\n")}` : `Проти ${ref} вигляд той самий: сцени, ${Object.keys(pieces).filter(entry).length} записів, компоненти галереї`);
    if(found["Записи"].some(x => /нове|зникло/.test(x))) console.log("  Набір понять інший, тому числа й добір карток на екранах теж змінились");
  } finally { rmSync(dir, {recursive:true, force:true}); }
}

const ids = after("--entry")?.toUpperCase().split(","), ref = args.includes("--against") ? after("--against") || "main" : null;
if(args.includes("--entry") && !ids) stop("Який запис зняти? Наприклад: npm run screens -- --entry F-06");
ids?.forEach(id => BY_ID[id] || stop(`Немає запису ${id}. Номери — у src/data/entries/`));
if(ref) commitOf(ref);
const site = args.includes("--site");
if(site && !existsSync(join(ROOT, "_site"))) stop("Немає папки _site/. Спершу: npm run build");

mkdirSync(OUT, {recursive:true});
readdirSync(OUT).filter(f => f.endsWith(".png")).forEach(f => rmSync(join(OUT, f)));   // лише власні знімки
rmSync(join(OUT, "diff"), {recursive:true, force:true});

const browser = await openBrowser(), server = await serve(0, site ? join(ROOT, "_site") : ROOT), base = `http://127.0.0.1:${server.port}`;
const shots = {}, problems = [];
for(const res of ids ? await Promise.all(ids.map(id => walkEntry(browser, base, id))) : [await walk(browser, base)]){ Object.assign(shots, res.shots); problems.push(...res.problems); }
for(const n in shots) writeFileSync(join(OUT, n + ".png"), shots[n]);
console.log(ids ? `Знято: ${Object.keys(shots).sort().map(n => `screens/${n}.png`).join(", ")}` : `Пройдено сцен: ${Object.keys(SCENES).filter(n => shots[n]).length} із ${Object.keys(SCENES).length}, знімків ${Object.keys(shots).length} → screens/`);
if(ref && !ids) await compare(browser, base, ref, shots);

console.log(problems.length ? "❌ " + problems.join("\n❌ ") : "✅ Помилок JS, загублених файлів, дрібних зон дотику, зайвої ширини й двох головних кнопок немає");
await browser.close(); server.close();
process.exit(problems.length ? 1 : 0);
