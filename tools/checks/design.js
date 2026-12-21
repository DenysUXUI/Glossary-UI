// Дизайн-система: значення лише з токенів; стилі, розмітка, DESIGN.md і галерея збігаються; контраст достатній.
// Свідомий виняток — коментар на тому ж рядку стилів: /* виняток: причина */
import { globSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { CONTRAST, ratio } from "../../design-system/contrast.js";
import { readDesign, readTokens } from "../../design-system/read.js";
import { stories } from "../../design-system/stories.js";
import { DATA } from "../../src/data/index.js";

export const title = "Дизайн";
const ROOT = resolve(import.meta.dirname, "../..");
const S = "src/styles/";
const read = f => readFileSync(join(ROOT, f), "utf8");
const list = pattern => globSync(pattern, {cwd: ROOT}).map(f => f.split("\\").join("/")).sort();
const found = (text, re) => new Set([...text.matchAll(re)].map(m => m[1]));

const STATES = ["on", "ok", "no", "arm"];                        // стани компонентів, які вмикає JS
const TEXT_STYLES = ["l-h2", "l-label", "l-help", "l-hint", "l-card", "l-list"];   // клас без функції: DESIGN.md, Typography
const NOT_SHOWN = {"l-swap": "анімація зміни мови на body"};       // нема чого показати в галереї
const SHARED = /^--(surface|danger|danger-soft|danger-text|warn|warn-soft|warn-border|warn-strong|sans|mono)$/;   // спільне в застосунку й демо
const HOVER_MEDIA = /\(hover:\s*hover\) and \(pointer:\s*fine\)/;

/* CSS → [{at, selector, media, prop, value, excused}]; prop порожній — сам селектор */
function parse(file){
  const raw = read(file), out = [], stack = [];
  const excused = new Set(raw.split("\n").flatMap((l, i) => l.includes("виняток:") ? [i + 1] : []));
  const css = raw.replace(/\/\*[\s\S]*?\*\//g, m => m.replace(/[^\n]/g, " "));
  let start = 0, line = 1, from = 1;
  for(let i = 0; i < css.length; i++){
    const ch = css[i];
    if(ch === '"' || ch === "'"){ i = css.indexOf(ch, i + 1); continue; }
    if(ch === "\n"){ line++; if(!css.slice(start, i).trim()) from = line; continue; }
    if(!"{};".includes(ch)) continue;
    const text = css.slice(start, i).trim(), colon = text.indexOf(":");
    const media = stack.filter(x => x.startsWith("@")).join(" "), selector = stack.filter(x => !x.startsWith("@")).join(" ");
    const add = (prop, value) => out.push({at: `${file}:${from}`, selector: prop ? selector : text, media, prop, value, excused: excused.has(line)});
    if(ch === "{"){ if(!text.startsWith("@") && !/@keyframes/.test(media)) add("", ""); stack.push(text); }
    else { if(stack.length && colon > 0) add(text.slice(0, colon).trim(), text.slice(colon + 1).trim()); if(ch === "}") stack.pop(); }
    start = i + 1; from = line;
  }
  return out;
}

/* роль токена — щоб радіус не ставили відступом, а тінь кольором */
const kindOf = t => /^--sp-/.test(t.name) ? "відступ" : /^--fs-/.test(t.name) ? "розмір тексту" : /^--lh-/.test(t.name) ? "висота рядка"
  : /^--r-/.test(t.name) ? "радіус" : /^--sh-/.test(t.name) ? "тінь" : /^--dur/.test(t.name) ? "тривалість" : /^--ease/.test(t.name) ? "крива"
  : /^--z-/.test(t.name) ? "шар" : /^--(sans|mono)$/.test(t.name) ? "шрифт" : t.value[0] === "#" ? "колір" : "каркас";
const COLOR = /^(color|fill|stroke|background(-color|-image)?|border(-(top|right|bottom|left))?(-color)?|outline(-color)?|caret-color|accent-color)$/;
/* [властивість, які ролі їй пасують, яке сире значення заборонене, що писати натомість] */
const RULES = [
  [/^(padding|margin|gap|row-gap|column-gap|scroll-margin|scroll-padding)/, ["відступ", "каркас"], v => (v.replace(/var\([^)]*\)/g, "").match(/[\d.]+(?=px)/g) || []).some(n => n > 6), "--sp-*"],
  [/^font-size$/, ["розмір тексту"], v => /[\d.]+(px|r?em|%|pt)/.test(v), "--fs-*"],
  [/^font$/, ["розмір тексту", "висота рядка", "шрифт"], v => /[\d.]+(px|r?em|pt)/.test(v), "--fs-* і --lh-*"],
  [/^line-height$/, ["висота рядка"], v => /\d/.test(v) && v !== "1", "--lh-*"],
  [/^font-family$/, ["шрифт"], v => !/^(var\(|inherit)/.test(v), "--sans чи --mono"],
  [/radius$/, ["радіус"], v => /[1-9][\d.]*(px|r?em)/.test(v.replace(/calc\([^)]*var\(--r-[^)]*\)[^)]*\)/g, "")), "--r-*"],
  [/^box-shadow$/, ["тінь", "колір", "відступ"], () => false, "--sh-*"],
  [/^(transition|animation)/, ["тривалість", "крива"], v => /(^|[\s,])[\d.]+m?s\b/.test(v), "--dur*"],
  [/^z-index$/, ["шар"], v => /\d/.test(v), "--z-*"],
  [COLOR, ["колір"], v => (v.replace(/var\([^)]*\)|[\d.]+\w*|url\([^)]*\)/g, " ").match(/[a-z][\w-]*/gi) || [])
    .some(w => !/^(transparent|currentcolor|inherit|none|solid|dashed|dotted|(linear|radial)-gradient|circle|at|to|top|right|bottom|left|center|calc|no-repeat)$/i.test(w)), "токен кольору"]
];

export function run(){
  const errors = [], warns = [], page = read("index.html"), md = read("DESIGN.md");
  const err = (at, text) => errors.push(`${at}: ${text}`);
  const app = readTokens(read(S + "tokens.css")), demo = readTokens(read(S + "demos/tokens.css"));
  const token = new Map(app.map(t => [t.name, t])), demoNames = new Set(demo.map(t => t.name)), used = new Set();

  /* ---------- стилі застосунку й галереї ---------- */
  const appCss = [...list(S + "*.css"), ...list(S + "screens/*.css"), "design-system/gallery.css"].filter(f => !/(tokens|main)\.css$/.test(f));
  const rules = appCss.flatMap(parse), local = new Map();
  rules.filter(r => r.prop.startsWith("--")).forEach(r => {
    const source = token.get((r.value.match(/^var\((--[\w-]+)\)$/) || [])[1]);
    if(source) local.set(r.prop, source); else err(r.at, `${r.prop} оголошено поза tokens.css`);
  });
  const js = list("{src,design-system}/**/*.js").map(f => [f, read(f).replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm, "")]);
  const fromJs = found(js.map(x => x[1]).join("\n"), /setProperty\("(--[\w-]+)"/g);

  for(const {at, selector, media, prop, value, excused} of rules){
    if(!prop){
      if(/:hover/.test(selector) && !HOVER_MEDIA.test(media)) err(at, `:hover лише в @media (hover:hover) and (pointer:fine), інакше на iOS кнопка натискається з другого разу`);
      const prefix = at.startsWith("design-system/") ? /^[gl]-/ : /^l-/;
      for(const c of found(selector, /\.([a-z][\w-]*)/gi)) if(!prefix.test(c) && !STATES.includes(c)) err(at, `клас .${c} без префікса l-`);
      continue;
    }
    for(const name of found(value, /var\((--[\w-]+)/g)){
      used.add(name);
      const t = token.get(name) || local.get(name);
      if(!t){ if(!fromJs.has(name)) err(at, demoNames.has(name) ? `${name} — палітра демо, у застосунку її не використовуємо` : `токена ${name} немає`); continue; }
      const rule = RULES.find(([re]) => re.test(prop));
      if(rule && !rule[1].includes(kindOf(t))) err(at, `${prop}: ${name} — це ${kindOf(t)}, тут потрібен ${rule[3]}`);
    }
    if(excused) continue;
    if(/#[0-9a-f]{3,8}\b|\b(rgb|hsl|oklch|lab|color)a?\(/i.test(value)) err(at, `${prop}: ${value} — колір поза токенами`);
    else { const rule = RULES.find(([re]) => re.test(prop)); if(rule && rule[2](value)) err(at, `${prop}: ${value} — сире значення, візьми ${rule[3]}`); }
  }

  /* ---------- стилі демо ---------- */
  const demoCss = list(S + "demos/*.css").filter(f => !f.endsWith("tokens.css")).flatMap(parse);
  const demoLocal = new Set(demoCss.filter(r => r.prop.startsWith("--")).map(r => r.prop));
  const demoHtml = DATA.map(e => e.d).join("\n");
  const demoVars = [...demoCss.map(r => [r.at, r.value]), ...DATA.map(e => [e.id, e.d])];
  for(const [at, text] of demoVars) for(const name of found(text, /var\((--[\w-]+)/g)){
    used.add(name);
    if(!demoNames.has(name) && !SHARED.test(name) && !demoLocal.has(name))
      err(at, token.has(name) ? `${name} — токен застосунку, у демо бери demos/tokens.css` : `токена ${name} немає`);
  }
  const demoStyled = new Set(demoCss.flatMap(r => r.prop ? [] : [...found(r.selector, /\.([a-z][\w-]*)/gi)]));
  const demoUsed = new Set([...demoHtml.matchAll(/class="([^"]+)"/g)].flatMap(m => m[1].split(/\s+/)));
  demoUsed.forEach(c => { if(!demoStyled.has(c)) warns.push(`демо використовує .${c}, стилю немає`); });
  demoStyled.forEach(c => { if(!demoUsed.has(c) && !c.startsWith("l-")) warns.push(`стиль демо .${c} ніхто не використовує`); });

  [...app, ...demo].forEach(t => { if(!used.has(t.name) && !fromJs.has(t.name)) err(S + "tokens.css", `${t.name} ніхто не використовує`); });

  /* ---------- класи: стилі ↔ розмітка ---------- */
  const styled = new Set(rules.flatMap(r => r.prop ? [] : [...found(r.selector, /\.(l-[\w-]*\w)/g)]));
  const exact = new Set(), prefixes = new Set();
  for(const [f, text] of [...js.filter(x => x[0].startsWith("src/")), ["index.html", page]])
    for(const m of text.matchAll(/(?<![\w/-])(l-[a-z][\w-]*)(\$\{|"\s*\+)?/g)){
      if(m[2]) prefixes.add(m[1]);                          // "l-btn--" + kind, l-lv${level}
      else if(!exact.has(m[1])){ exact.add(m[1]); if(!styled.has(m[1])) err(f, `клас .${m[1]} не має стилю`); }
    }
  styled.forEach(c => { if(!exact.has(c) && ![...prefixes].some(p => c.startsWith(p))) err(S, `стиль .${c} ніхто не використовує`); });

  /* розмітку компонента пише лише його функція */
  const ui = js.filter(x => x[0].startsWith("src/ui/")).map(x => x[1]).join("\n");
  const owned = new Set([...ui.matchAll(/(?<![\w-])l-[a-z][\w-]*\w/g)].map(m => m[0]).filter(c => !TEXT_STYLES.includes(c)));
  for(const [f, text] of js.filter(x => x[0].startsWith("src/screens/"))){
    for(const [, classes] of text.matchAll(/class="([^"]*)"/g))
      classes.split(/[\s${}]+/).filter(c => owned.has(c)).forEach(c => err(f, `.${c} — розмітка компонента. Виклич функцію з src/ui/`));
    if(/style="[^"]*#[0-9a-f]{3}/i.test(text)) err(f, "колір у style=\"…\": стиль має жити в src/styles/ і брати токен");
  }

  /* ---------- галерея ---------- */
  const groups = stories(page), items = groups.flatMap(g => g.items);
  const shown = new Set(items.flatMap(i => i.states).flatMap(s => [s.add, ...[...s.html.matchAll(/class="([^"]+)"/g)].flatMap(m => m[1].split(/\s+/))]));
  const base = new Set(parse(S + "components.css").flatMap(r => r.prop ? [] : [...found(r.selector, /\.(l-[\w-]*\w)/g)]));
  [...styled].filter(c => (base.has(c) || owned.has(c)) && !shown.has(c) && !NOT_SHOWN[c])
    .forEach(c => err("design-system/stories.js", `немає прикладу зі стилем .${c}`));
  const storySource = read("design-system/stories.js");
  for(const fn of found(read("src/ui/components.js"), /^export (?:const|function) (\w+HTML)/gm))
    if(!storySource.includes("c." + fn)) err("design-system/stories.js", `немає прикладу для функції ${fn}`);

  /* ---------- DESIGN.md ---------- */
  const {components} = readDesign(md), names = items.map(i => i.cls);
  names.filter(c => !components[c]).forEach(c => err("DESIGN.md", `немає розділу «### Назва · \`.${c}\`», а в галереї компонент є`));
  Object.keys(components).filter(c => !names.includes(c)).forEach(c => err("DESIGN.md", c.startsWith("l-") ? `розділ .${c} є, а в галереї такого компонента немає` : `розділ «${c}» без класу, треба «### ${c} · \`.l-клас\`»`));
  for(const t of found(md, /`(--[\w-]+)`/g)) if(!token.has(t) && !demoNames.has(t)) err("DESIGN.md", `згадано ${t}, такого токена немає`);
  for(const p of found(md, /`(--[\w-]+-)\*`/g)) if(!app.some(t => t.name.startsWith(p))) err("DESIGN.md", `згадано ${p}*, таких токенів немає`);
  for(const c of found(md, /`\.(l-[\w-]+)`/g)) if(!styled.has(c)) err("DESIGN.md", `згадано .${c}, такого класу немає`);
  for(const v of found(md, /(#[0-9a-f]{6})\b/gi)) err("DESIGN.md", `значення ${v}: тут лише правила, значення живуть у tokens.css`);

  /* ---------- колір ---------- */
  const hex = n => token.get(n)?.value;
  for(const [fg, bg, min, where] of CONTRAST){
    if(!/^#[0-9a-f]{6}$/i.test(hex(fg)) || !/^#[0-9a-f]{6}$/i.test(hex(bg))){ err("design-system/contrast.js", `${fg} на ${bg}: потрібні два кольори #RRGGBB`); continue; }
    const r = ratio(hex(fg), hex(bg));
    if(r < min) err(S + "tokens.css", `${fg} на ${bg}: контраст ${r.toFixed(2)}:1, треба ${min}:1 (${where})`);
  }
  const bar = page.match(/name="theme-color" content="([^"]+)"/)?.[1], manifest = JSON.parse(read("manifest.webmanifest"));
  if(bar !== hex("--bg")) err("index.html", `theme-color ${bar}, а --bg ${hex("--bg")}`);
  ["theme_color", "background_color"].forEach(k => { if(manifest[k] && manifest[k].toUpperCase() !== hex("--bg")) err("manifest.webmanifest", `${k} ${manifest[k]}, а --bg ${hex("--bg")}`); });

  return {errors, warns, summary: `${app.length} токенів · ${items.length} компонентів · ${items.reduce((n, i) => n + i.states.length, 0)} станів у галереї · ${CONTRAST.length} пар контрасту`};
}
