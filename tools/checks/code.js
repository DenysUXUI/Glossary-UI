// Модулі: синтаксис, імпорти існують і не забуті, шари не порушено, кілець немає, файли не розростаються
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, globSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { exportsOf, KNOWN, namesIn, split } from "../read-js.js";

export const title = "Код";
const ROOT = resolve(import.meta.dirname, "../..");
const MAX_LINES = 300;                     // довший файл — знак, що в ньому дві відповідальності
const LAYERS = ["lib", "data", "engine", "ui", "screens"];   // кожен шар бачить лише себе й тих, хто ліворуч
const rel = p => relative(ROOT, p).split("\\").join("/");
const layerOf = f => LAYERS.indexOf(f.split("/")[1]);        // src/engine/… → 2; src/main.js → -1
const screenOf = f => (f.match(/^src\/screens\/(\w+)/) || [])[1];     // learn · catalog · progress · nav · tabs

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

/* Розбирає файли, нічого не запускаючи. Без цього помилку в модулі, якого не торкаються тести, видно лише в браузері */
function syntaxErrors(files){
  const script = `const vm = require("node:vm"), fs = require("node:fs");
    for(const f of process.argv.slice(1)) try { new vm.SourceTextModule(fs.readFileSync(f, "utf8")); } catch { console.log(f); }`;
  const node = args => spawnSync(process.execPath, args, {cwd: ROOT, encoding: "utf8"});
  const broken = node(["--experimental-vm-modules", "--no-warnings", "--input-type=commonjs", "-e", script, ...files]).stdout.split("\n").filter(Boolean);
  return new Map(broken.map(f => {             // рядок і причину скаже сам Node
    const {stderr} = node(["--check", f]);
    return [f, `${f}:${(stderr.match(/:(\d+)\n/) || [])[1]}: ${(stderr.match(/SyntaxError: .*/) || ["не читається"])[0]}`];
  }));
}

export function run({fix} = {}){
  const js = pattern => globSync(pattern, {cwd: ROOT}).map(f => f.split("\\").join("/")).sort();
  const files = js("{src,design-system}/**/*.js"), helpers = js("{tools,tests,.claude}/**/*.js"), broken = syntaxErrors([...files, ...helpers]);
  const errors = [...broken.values()], warns = [];
  const sources = new Map(files.map(f => [f, readFileSync(join(ROOT, f), "utf8")]));
  const exported = new Map([...sources].map(([f, src]) => [f, exportsOf(src)])), graph = new Map();

  /* Ім'я використано, але ніхто його не оголосив і не імпортував. Браузер покаже це лише тоді, коли відкриєш саме той екран */
  for(const f of [...files, ...helpers].filter(f => !broken.has(f))){
    const {missing, idle} = namesIn(sources.get(f) ?? readFileSync(join(ROOT, f), "utf8"), files.includes(f) ? KNOWN.browser : KNOWN.node);
    for(const n of missing){
      const from = files.find(x => exported.get(x).has(n));
      errors.push(`${f}: імені ${n} немає в цьому файлі. ${from ? `Його віддає ${from}: додай імпорт` : "Одруківка або забутий імпорт"}`);
    }
    idle.forEach(n => errors.push(`${f}: імпорт ${n} ніхто не використовує, прибери його`));
  }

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
      names.filter(n => !exported.get(target).has(n)).forEach(n => errors.push(`${f}: ${target} не експортує ${n}`));
      if(f.startsWith("src/") && layerOf(f) >= 0 && layerOf(target) > layerOf(f))
        errors.push(`${f}: шар ${LAYERS[layerOf(f)]} не може імпортувати ${LAYERS[layerOf(target)]} (${target}). Напрямок: ${LAYERS.join(" ← ")}`);
      if(f.startsWith("src/ui/") && target.startsWith("src/engine/")) errors.push(`${f}: компонент не читає engine (${target}). Дані він отримує аргументом: тоді його видно в галереї в будь-якому стані`);
      if(screenOf(f) && screenOf(target) && screenOf(f) !== screenOf(target) && screenOf(f) !== "tabs" && screenOf(target) !== "nav")
        errors.push(`${f}: один екран не імпортує інший (${target}). Перехід — через go із src/screens/nav.js`);
      if(f.startsWith("src/") && target.startsWith("design-system/")) errors.push(`${f}: застосунок не залежить від галереї (${target})`);
    }
    if(!f.startsWith("src/")) continue;
    const {code, text} = split(src);
    const hole = code.match(/[[,](?=\s*,)/);
    if(hole) errors.push(`${f}:${code.slice(0, hole.index).split("\n").length}: дві коми підряд. У списку з'явиться порожнє місце, і застосунок на ньому впаде`);
    if(/^(?:(?:export )?(?:const|let)\b[^\n]*=\s*)?await\b/m.test(code)) errors.push(`${f}: await поза функцією. Старт застосунку чекав би на нього`);
    if(/\bimport\(/.test(code)) errors.push(`${f}: import() посеред роботи. Збірка складає все в один файл, імпортуй угорі`);
    if(/\bdebugger\b|\bconsole\./.test(code)) errors.push(`${f}: console або debugger. Це для пошуку помилок, у застосунку їх не лишаємо`);
    if(/<[^>]*\son[a-z]+=/.test(text)) errors.push(`${f}: обробник усередині HTML. Такий запис не бачить функцій, які живуть у модулях. Додай обробник у JavaScript`);
    if(/^src\/(lib|data|engine)\//.test(f) && /\b(document|window)\b/.test(code))
      errors.push(`${f}: шар ${f.split("/")[1]} не торкається сторінки (document, window) — інакше його не перевірити без браузера`);
  }

  /* файл є на диску, але git його ігнорує: у репозиторій і на сайт він не потрапить */
  try {
    const seen = new Set(execFileSync("git", ["ls-files", "-z", "--cached", "--others", "--exclude-standard", "src", "design-system"], {cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"]}).split("\0"));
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
