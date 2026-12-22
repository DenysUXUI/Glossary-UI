// Перевірка в браузері: проходить застосунок як користувач, знімає екрани 390 px і шукає поломки.
//   npm run screens                        усі екрани → screens/
//   npm run screens -- --desktop           те саме на 1280 px
//   npm run screens -- --against main      що змінилось на вигляд порівняно з main → screens/diff/
//   npm run screens -- --site              перевірити зібраний сайт _site/ (спершу npm run build)
// Час і випадковість зафіксовані, тому два запуски дають однакові картинки.
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { serve } from "./serve.js";

const ROOT = resolve(import.meta.dirname, "..");
const args = process.argv.slice(2);
const ref = args.includes("--against") ? args[args.indexOf("--against") + 1] || "main" : null;
const desktop = args.includes("--desktop");
const source = args.includes("--site") ? join(ROOT, "_site") : ROOT;

/* Playwright керує браузером. У хмарній сесії Claude Code він стоїть разом зі своїм Chromium,
   деінде беремо playwright-core з npm ci і звичайний Chrome */
async function openBrowser(){
  const require = createRequire(import.meta.url);
  const at = path => { try { return require(path).chromium; } catch { return null; } };
  const ready = at("/opt/node22/lib/node_modules/playwright"), own = at("playwright-core");
  if(ready) return ready.launch();
  if(own) return own.launch({channel:"chrome"});
  console.error("Немає Playwright (керує браузером). Спершу: npm ci. Ще потрібен встановлений Google Chrome.");
  process.exit(2);
}

const NOW = new Date("2026-11-05T09:00:00").getTime(), DAY = 864e5;
/* Годинник сторінки стартує з NOW і йде сам, поки вона вантажиться; далі ставимо його на паузу в точці START.
   Запас у дві хвилини більший за всі ліміти очікування, тому повільна машина не «проскочить» цю точку */
const START = NOW + 12e4;
/* прогрес для екранів, яким потрібні дані: 12 карток до повторення, два слабкі місця */
const PROGRESS = Object.fromEntries([
  ...["A-01","A-05","B-03","B-07","C-01","D-02","E-06","F-01","G-01","H-03","K-03","L-04"].map((id, i) => [id, {b:1 + i % 3, due:NOW - (i + 1)*DAY, l:i % 4, s:3}]),
  ...["A-02","A-03","B-01","E-01"].map(id => [id, {b:5, due:NOW + 40*DAY, l:0, s:6}])
]);

/* Кожна сцена — шлях користувача від чистого старту до екрана. t — команди нижче */
const SCENES = {
  "01-start": async t => {},
  "02-start-powtorka": async t => { await t.reopen({"katalog-ui-v1": JSON.stringify(PROGRESS)}); },
  "03-kategorie": async t => { await t.reopen({"katalog-ui-cats": '["A","C","L"]'}); await t.click("#pick"); },
  "04-wybor": async t => { await t.click("#m-new"); },
  "05-pytanie": async t => { await t.click("#m-new"); for(let i = 0; i < 5; i++){ await t.click("#actR"); await t.wait(700); } },
  "06-odpowiedz": async t => { await SCENES["05-pytanie"](t); await t.click("#w-eye"); },
  "07-pisanie": async t => { await SCENES["05-pytanie"](t); await t.click("#w-kbd"); },
  "08-pisanie-blad": async t => { await SCENES["07-pisanie"](t); for(const v of ["a", "b", "c"]){ await t.fill("#ans", v); await t.click("#chk"); } },
  "09-co-jest-co": async t => { await t.click("#m-pair"); },
  "10-co-jest-co-odpowiedz": async t => { await t.click("#m-pair"); await t.click(".l-optpick"); },
  "11-gotowe": async t => { await t.reopen({"katalog-ui-v1": JSON.stringify({"A-01": PROGRESS["A-01"]})}); await t.click("#m-rev"); await t.click("#w-eye"); await t.click("#actL"); await t.wait(700); },
  "12-katalog": async t => { await t.click('[data-v="cat"]'); },
  "13-katalog-pusty": async t => { await t.click('[data-v="cat"]'); await t.fill("#q", "zzzz"); await t.wait(200); },
  "14-postep-pusty": async t => { await t.click('[data-v="prog"]'); },
  "15-postep": async t => { await t.reopen({"katalog-ui-v1": JSON.stringify(PROGRESS)}); await t.click('[data-v="prog"]'); },
  "16-brak-zapisu": async t => { await t.reopen({}, true); await t.click("#m-new"); await t.click("#actR"); await t.wait(700); },
  "17-design-system": async t => { await t.open("/design-system/", "body[data-ready]"); }
};

/* Проходить усі сцени на одній версії. Повертає знімки й список проблем */
async function shoot(browser, base){
  const shots = {}, problems = new Set();
  const view = desktop ? {viewport:{width:1280, height:900}} : {viewport:{width:390, height:844}, hasTouch:true, isMobile:true, deviceScaleFactor:2};
  const queue = Object.entries(SCENES);
  const worker = async () => {
    for(let job; job = queue.shift();){
      const [name, scene] = job;
      let ctx, page;
      const reopen = async (stored = {}, broken = false) => {
        if(ctx) await ctx.close();
        ctx = await browser.newContext({...view, locale:"pl-PL"}); page = await ctx.newPage();
        page.on("pageerror", e => problems.add(`${name}: помилка JS — ${e.message}`));
        page.on("response", r => { if(r.url().startsWith(base) && r.status() >= 400) problems.add(`${name}: не знайдено ${r.url().slice(base.length)}`); });
        await page.addInitScript(({stored, broken}) => {
          let seed = 7; Math.random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
          for(const k in stored) localStorage.setItem(k, stored[k]);
          if(broken) Storage.prototype.setItem = () => { throw new Error("quota"); };
        }, {stored, broken});
        await page.clock.install({time:NOW});
        await page.goto(base + "/index.html"); await page.waitForSelector(".l-start"); await page.clock.pauseAt(START);
      };
      const open = async (path, ready) => { await page.goto(base + path); await page.waitForSelector(ready, {timeout:8000}); };
      const t = {reopen, open, click: s => page.locator(s).first().click({timeout:10000}), fill: (s, v) => page.fill(s, v), wait: ms => page.clock.runFor(ms)};
      try {
        await reopen(); await scene(t); await page.evaluate(() => document.fonts.ready);
        shots[name] = await page.screenshot({animations:"disabled", caret:"hide"});
        (await page.evaluate(inspect)).forEach(p => problems.add(`${name}: ${p}`));
      } catch(e) { problems.add(`${name}: сценарій обірвався — ${e.message.split("\n")[0]}`); }
      await ctx.close();
    }
  };
  await Promise.all([worker(), worker(), worker(), worker()]);
  return {shots, problems:[...problems].sort()};
}

/* виконується в сторінці: дрібні зони дотику й горизонтальний скрол. Демо не рахуємо */
function inspect(){
  const out = [];
  if(document.documentElement.scrollWidth > innerWidth + 1) out.push(`сторінка ширша за екран: ${document.documentElement.scrollWidth} px`);
  document.querySelectorAll("button, a, input").forEach(el => {
    if(el.closest(".l-well, .l-stage, .l-optview")) return;
    const r = el.getBoundingClientRect();
    if(r.width && r.height && (r.width < 24 || r.height < 24)) out.push(`зона дотику ${Math.round(r.width)}×${Math.round(r.height)} (мінімум 24×24): ${el.className || el.tagName} «${(el.textContent || el.placeholder || "").trim().slice(0, 20)}»`);
  });
  return out;
}

/* скільки пікселів помітно відрізняється; рахує сам браузер на canvas */
async function pixelDiff(page, a, b){
  return page.evaluate(async ([a, b]) => {
    const px = async s => { const i = await createImageBitmap(await (await fetch("data:image/png;base64," + s)).blob());
      const c = new OffscreenCanvas(i.width, i.height).getContext("2d"); c.drawImage(i, 0, 0); return c.getImageData(0, 0, i.width, i.height); };
    const [x, y] = [await px(a), await px(b)];
    if(x.width !== y.width || x.height !== y.height) return -1;
    let n = 0; for(let i = 0; i < x.data.length; i += 4) if(Math.max(Math.abs(x.data[i]-y.data[i]), Math.abs(x.data[i+1]-y.data[i+1]), Math.abs(x.data[i+2]-y.data[i+2])) > 12) n++;
    return n;
  }, [a.toString("base64"), b.toString("base64")]);
}

const out = join(ROOT, "screens"); mkdirSync(out, {recursive:true});
readdirSync(out).filter(f => f.endsWith(".png")).forEach(f => rmSync(join(out, f)));   // лише власні знімки
rmSync(join(out, "diff"), {recursive:true, force:true});

const browser = await openBrowser();
const now = await serve(0, source);
const {shots, problems} = await shoot(browser, `http://127.0.0.1:${now.port}`);
for(const n in shots) writeFileSync(join(out, n + ".png"), shots[n]);
console.log(`Знято екранів: ${Object.keys(shots).length} із ${Object.keys(SCENES).length} → screens/`);

if(ref){
  const dir = mkdtempSync(join(tmpdir(), "katalog-"));
  execFileSync("tar", ["-x", "-C", dir], {input: execFileSync("git", ["archive", ref], {cwd:ROOT, maxBuffer:1e8})});
  const old = await serve(0, dir);
  const before = (await shoot(browser, `http://127.0.0.1:${old.port}`)).shots;
  const page = await browser.newPage(); mkdirSync(join(out, "diff"), {recursive:true});
  const changed = [];
  for(const n of Object.keys(SCENES)){
    if(!before[n] || !shots[n]) { if(before[n] || shots[n]) changed.push(`${n} (є лише в одній версії)`); continue; }
    const d = before[n].equals(shots[n]) ? 0 : await pixelDiff(page, before[n], shots[n]);
    if(!d) continue;
    changed.push(n + (d < 0 ? " (інший розмір)" : ` (${d} px)`));
    writeFileSync(join(out, "diff", n + "-do.png"), before[n]); writeFileSync(join(out, "diff", n + "-po.png"), shots[n]);
  }
  console.log(changed.length ? `Змінились на вигляд проти ${ref}: ${changed.join(", ")} → screens/diff/ (-do = до, -po = після)` : `Проти ${ref} вигляд той самий`);
  old.close(); rmSync(dir, {recursive:true, force:true});
}

console.log(problems.length ? "❌ " + problems.join("\n❌ ") : "✅ Помилок JS, загублених файлів, дрібних зон дотику й зайвої ширини немає");
await browser.close(); now.close();
process.exit(problems.length ? 1 : 0);
