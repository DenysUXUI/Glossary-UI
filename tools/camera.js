// Камера для tools/screens.js: відкриває застосунок у браузері, знімає екрани й порівнює картинки.
// Час і випадковість зафіксовані, тому два запуски дають однакові знімки.
import { createRequire } from "node:module";

/* Playwright керує браузером. У хмарній сесії Claude Code він стоїть разом зі своїм Chromium,
   деінде беремо playwright-core з npm ci і звичайний Chrome */
export async function openBrowser(){
  const require = createRequire(import.meta.url);
  const at = path => { try { return require(path).chromium; } catch { return null; } };
  const ready = at("/opt/node22/lib/node_modules/playwright"), own = at("playwright-core");
  if(ready) return ready.launch();
  if(own) return own.launch({channel:"chrome"});
  console.error("Немає Playwright (керує браузером). Спершу: npm ci. Ще потрібен встановлений Google Chrome.");
  process.exit(2);
}

export const NOW = new Date("2026-11-05T09:00:00").getTime();
/* Годинник сторінки стартує з NOW і йде сам, поки вона вантажиться; далі ставимо його на паузу в точці START.
   Запас у дві хвилини більший за всі ліміти очікування, тому повільна машина не «проскочить» цю точку */
const START = NOW + 12e4;

export const PHONE = {viewport:{width:390, height:844}, hasTouch:true, isMobile:true, deviceScaleFactor:2};
export const DESKTOP = {viewport:{width:1280, height:900}};

/* Застосунок від чистого старту. stored — що вже лежить у localStorage, broken — сховище відмовляє,
   report — куди скласти помилки сторінки */
export async function openApp(browser, base, view, {stored = {}, broken = false, report = () => {}, setup = () => {}} = {}){
  const ctx = await browser.newContext({...view, locale:"pl-PL"}), page = await ctx.newPage();
  page.on("pageerror", e => report(`помилка JS — ${e.message}`));
  page.on("response", r => { if(r.url().startsWith(base) && r.status() >= 400) report(`не знайдено ${r.url().slice(base.length)}`); });
  await page.addInitScript(({stored, broken}) => {
    let seed = 7; Math.random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    for(const k in stored) localStorage.setItem(k, stored[k]);
    if(broken) Storage.prototype.setItem = () => { throw new Error("quota"); };
  }, {stored, broken});
  await setup(page);
  await page.clock.install({time:NOW});
  await page.goto(base + "/index.html"); await page.waitForSelector(".l-start"); await page.clock.pauseAt(START);
  return page;
}

const STILL = {animations:"disabled", caret:"hide"};

/* Знімає сторінку так, як її гортає людина: екран за екраном до кінця.
   Каталог і галерея — десятки екранів, тому в них лише перший, решту бачить shootPieces */
export async function shootScreens(page){
  await page.evaluate(() => document.fonts.ready);
  const shots = [await page.screenshot(STILL)];
  const [height, full] = await page.evaluate(() => [innerHeight, document.documentElement.scrollHeight]);
  const end = full - height;
  if(end > 6 * height) return shots;
  for(let top = 0; end - top > 24;){
    top = Math.min(end, top + height - 160);                       // нахльост: низ попереднього екрана закриває таб-бар
    await page.evaluate(y => scrollTo({top:y, behavior:"instant"}), top);
    shots.push(await page.screenshot(STILL));
  }
  return shots;
}

/* Кожен запис каталогу й кожен компонент галереї окремою картинкою: «A-01» → PNG.
   Картку знімаємо саму, сусідів ховаємо: інакше одна вища картка зсунула б решту, і «змінились» би всі під нею.
   Високий екран — щоб липка шапка й таб-бар нічого не перекривали */
export async function shootPieces(browser, base, view){
  const tall = {...view, viewport:{...view.viewport, height:2000}, deviceScaleFactor:1};
  const pieces = {};
  const take = async (open, selector, part, parts) => {
    const ctx = await browser.newContext({...tall, locale:"pl-PL"}), page = await ctx.newPage();
    if(await open(page)){
      await page.addStyleTag({content:`*{content-visibility:visible !important} ${selector}:not([data-shot]){display:none !important}`});
      const all = page.locator(selector), names = await all.evaluateAll(all => all.map(el => el.dataset.id || el.id));
      for(let i = part; i < names.length; i += parts){
        const clip = await all.evaluateAll((all, i) => {
          all.forEach((el, n) => el.toggleAttribute("data-shot", n === i));
          const el = all[i]; el.scrollIntoView({block:"center", behavior:"instant"});
          const {top} = el.getBoundingClientRect(); el.style.cssText = `position:relative;top:${Math.round(top) - top}px`;   // з цілого пікселя
          const {x, y, width, height} = el.getBoundingClientRect(); return {x, y, width, height};
        }, i);
        /* вирізати картку зі сторінки втричі швидше, ніж знімати елемент; елемент знімаємо, лише коли він вищий за екран */
        pieces[names[i]] = clip.height < 1800 ? await page.screenshot({...STILL, clip}) : await all.nth(i).screenshot(STILL);
      }
    }
    await ctx.close();
  };
  const catalog = async page => { await page.goto(base + "/index.html"); await page.click('[data-v="cat"]'); await page.evaluate(() => document.fonts.ready); return true; };
  const gallery = async page => {
    const answer = await page.goto(base + "/design-system/");
    if(!answer.ok()) return false;                                 // у давній версії галереї могло не бути
    await page.waitForSelector("body[data-ready]"); await page.evaluate(() => document.fonts.ready); return true;
  };
  await Promise.all([0, 1, 2].map(i => take(catalog, ".l-entry", i, 3)).concat(take(gallery, ".g-item", 0, 1)));
  return pieces;
}

/* Виконується в сторінці й шукає поломки, які видно з розмітки. Демо не рахуємо: вони імітують чужі інтерфейси */
export function inspect(){
  const out = [], demo = ".l-well, .l-stage, .l-optview";
  const seen = el => { const r = el.getBoundingClientRect(); return r.width && r.height ? r : null; };
  if(document.documentElement.scrollWidth > innerWidth + 1) out.push(`сторінка ширша за екран: ${document.documentElement.scrollWidth} px`);
  document.querySelectorAll("button, a, input").forEach(el => {
    const r = !el.closest(demo) && seen(el);
    if(r && (r.width < 24 || r.height < 24)) out.push(`зона дотику ${Math.round(r.width)}×${Math.round(r.height)} (мінімум 24×24): ${el.className || el.tagName} «${(el.textContent || el.placeholder || "").trim().slice(0, 20)}»`);
  });
  const main = [...document.querySelectorAll(".l-btn--primary:not(:disabled)")].filter(el => !el.closest(demo + ", .g-state") && seen(el));
  if(main.length > 1) out.push(`головних кнопок ${main.length}, а має бути одна: ${main.map(el => `«${el.textContent.trim()}»`).join(", ")}`);
  return out;
}

/* Скільки пікселів помітно відрізняється; рахує сам браузер на canvas. −1 — картинки різного розміру */
export async function pixelDiff(page, a, b){
  if(a.equals(b)) return 0;
  return page.evaluate(async ([a, b]) => {
    const px = async s => { const i = await createImageBitmap(await (await fetch("data:image/png;base64," + s)).blob());
      const c = new OffscreenCanvas(i.width, i.height).getContext("2d"); c.drawImage(i, 0, 0); return c.getImageData(0, 0, i.width, i.height); };
    const [x, y] = [await px(a), await px(b)];
    if(x.width !== y.width || x.height !== y.height) return -1;
    let n = 0; for(let i = 0; i < x.data.length; i += 4) if(Math.max(Math.abs(x.data[i]-y.data[i]), Math.abs(x.data[i+1]-y.data[i+1]), Math.abs(x.data[i+2]-y.data[i+2])) > 12) n++;
    return n;
  }, [a.toString("base64"), b.toString("base64")]);
}
