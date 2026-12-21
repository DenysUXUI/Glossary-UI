// Модулі src/: імпорти існують, шари не порушено, кілець немає, файли не розростаються
import { execFileSync } from "node:child_process";
import { existsSync, globSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";

export const title = "Код";
const ROOT = resolve(import.meta.dirname, "../..");
const MAX_LINES = 300;                     // довший файл — знак, що в ньому дві відповідальності
const LAYERS = ["lib", "data", "engine", "ui", "screens"];   // кожен шар бачить лише себе й тих, хто ліворуч
const rel = p => relative(ROOT, p).split("\\").join("/");
const layerOf = f => LAYERS.indexOf(f.split("/")[1]);        // src/engine/… → 2; src/main.js → -1

/* що модуль віддає назовні */
function exportsOf(src){
  const names = new Set();
  for(const [, n] of src.matchAll(/^export\s+(?:async\s+)?(?:function\*?|class|let|const)\s+([\w$]+)/gm)) names.add(n);
  for(const m of src.matchAll(/^export\s+const\s+([^;]+);/gm))            // export const A = 5, B = 10;
    for(const [, n] of m[1].matchAll(/(?:^|,)\s*([\w$]+)\s*=/g)) names.add(n);
  for(const [, list] of src.matchAll(/^export\s*\{([^}]+)\}/gm)) list.split(",").forEach(x => names.add(x.trim().split(/\s+as\s+/).pop()));
  if(/^export\s+default\b/m.test(src)) names.add("default");
  return names;
}
function importsOf(src){
  const out = [];
  for(const m of src.matchAll(/^(?:import|export)\s+(?:([^;"']*?)\s+from\s+)?["']([^"']+)["']/gm)){
    const what = (m[1] || "").trim(), names = [];
    const braces = what.match(/\{([^}]*)\}/);
    if(braces) braces[1].split(",").map(x => x.trim().split(/\s+as\s+/)[0]).filter(Boolean).forEach(n => names.push(n));
    if(/^[\w$]+/.test(what.replace(/\{[^}]*\}/, "").trim())) names.push("default");
    out.push({from: m[2], names});
  }
  return out;
}

export function run({fix} = {}){
  const errors = [], warns = [];
  const files = globSync("{src,design-system}/**/*.js", {cwd: ROOT}).map(f => f.split("\\").join("/")).sort();
  const sources = new Map(files.map(f => [f, readFileSync(join(ROOT, f), "utf8")]));
  const graph = new Map();

  for(const [f, src] of sources){
    const lines = src.split("\n").length;
    if(!f.startsWith("src/data/entries/") && lines > MAX_LINES) errors.push(`${f}: ${lines} рядків, межа ${MAX_LINES}. Розділи файл за відповідальністю`);
    graph.set(f, []);
    for(const {from, names} of importsOf(src)){
      if(!from.startsWith(".")){ errors.push(`${f}: імпорт "${from}" — у проєкті немає залежностей, шлях має починатися з ./ або ../`); continue; }
      const target = rel(resolve(ROOT, dirname(f), from));
      if(!existsSync(join(ROOT, target))){ errors.push(`${f}: файлу ${from} немає`); continue; }
      if(!sources.has(target)) continue;
      graph.get(f).push(target);
      const has = exportsOf(sources.get(target));
      names.filter(n => !has.has(n)).forEach(n => errors.push(`${f}: ${target} не експортує ${n}`));
      if(f.startsWith("src/") && layerOf(f) >= 0 && layerOf(target) > layerOf(f))
        errors.push(`${f}: шар ${LAYERS[layerOf(f)]} не може імпортувати ${LAYERS[layerOf(target)]} (${target}). Напрямок: ${LAYERS.join(" ← ")}`);
      if(f.startsWith("src/") && target.startsWith("design-system/")) errors.push(`${f}: застосунок не залежить від галереї (${target})`);
    }
    if(/^src\/(lib|data|engine)\//.test(f) && /\b(document|window)\b/.test(src.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, "").replace(/`[\s\S]*?`|"[^"\n]*"/g, "")))
      errors.push(`${f}: шар ${f.split("/")[1]} не торкається сторінки (document, window) — інакше його не перевірити без браузера`);
  }

  /* файл є на диску, але git його ігнорує: у репозиторій і на сайт він не потрапить */
  try {
    const seen = new Set(execFileSync("git", ["ls-files", "--cached", "--others", "--exclude-standard", "src", "design-system"], {cwd: ROOT, encoding: "utf8"}).split("\n"));
    globSync("{src,design-system}/**/*.*", {cwd: ROOT}).map(f => f.split("\\").join("/")).filter(f => !seen.has(f))
      .forEach(f => errors.push(`${f}: git ігнорує цей файл, перевір .gitignore`));
  } catch { warns.push("не вдалось запитати git, чи всі файли потраплять у репозиторій"); }

  /* кільця: a → b → a */
  const state = new Map();
  const walk = (f, path) => {
    if(state.get(f) === 2) return;
    if(state.get(f) === 1){ errors.push("кільце імпортів: " + path.slice(path.indexOf(f)).concat(f).join(" → ")); return; }
    state.set(f, 1); graph.get(f).forEach(t => walk(t, path.concat(f))); state.set(f, 2);
  };
  files.forEach(f => walk(f, []));

  /* index.html просить усі модулі одразу: без списку браузер відкриває їх сходинками, на 4G це +0,5 с до старту */
  const order = []; const visit = f => { if(order.includes(f)) return; graph.get(f).forEach(visit); if(!order.includes(f)) order.push(f); };
  visit("src/main.js");
  const page = readFileSync(join(ROOT, "index.html"), "utf8");
  const block = order.map(f => `<link rel="modulepreload" href="${f}">\n`).join("");
  const want = page.replace(/(<!-- модулі:[^\n]*-->\n)[\s\S]*?(<!-- \/модулі -->)/, (_, a, b) => a + block + b);
  if(!page.includes("<!-- /модулі -->")) errors.push("index.html: зникли мітки списку модулів");
  else if(want !== page){
    if(fix) writeFileSync(join(ROOT, "index.html"), want);
    else errors.push("index.html: список модулів застарів. Виправить: npm run check -- code --fix");
  }

  /* модуль, до якого не дійти з точок входу, — мертвий код */
  const live = new Set(); const mark = f => { if(live.has(f) || !graph.has(f)) return; live.add(f); graph.get(f).forEach(mark); };
  ["src/main.js", "design-system/gallery.js"].forEach(mark);
  files.filter(f => !live.has(f)).forEach(f => warns.push(`${f}: ніхто не імпортує`));

  return {errors, warns, summary: `${files.length} модулів, шари ${LAYERS.join(" ← ")}`};
}
