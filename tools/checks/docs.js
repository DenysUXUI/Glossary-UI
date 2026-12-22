// Документи: згадані файли, команди й назви з коду існують; CLAUDE.md короткий; карта документів повна.
// Чи правдивий сам текст, перевірка не знає: за цим стежить той, хто міняє поведінку.
import { spawnSync } from "node:child_process";
import { existsSync, globSync, readFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { split } from "../read-js.js";

export const title = "Документи";
const ROOT = resolve(import.meta.dirname, "../..");
const CLAUDE_MAX = 200, CLAUDE_GOAL = 120;       // 200 — порада документації Claude Code, 120 — наша мета
const read = f => readFileSync(join(ROOT, f), "utf8");
const list = pattern => globSync(pattern, {cwd: ROOT}).map(f => f.split("\\").join("/")).sort();
const inRepo = (from, link) => relative(ROOT, resolve(ROOT, dirname(from), link)).split("\\").join("/");

/* `код у тексті`, схожий на назву з проєкту: функція(), --змінна, .клас, 01-сцена, ключ сховища */
const NAME = /^(?:([\w$]+)\(\)|--[a-z][\w-]*|\.[a-z][\w-]*|\d\d-[a-z][a-z-]*|katalog-ui-[a-z\d]+)$/;
const FILE = /^(?:\.?[\w-]+\/)*[\w.*-]*(?:\/|\.(?:js|css|html|md|json|yml|svg|pdf|webmanifest))$/;
const FOREIGN = ["--force", "--hard", "--no-verify"];      // справжні назви не з нашого коду; трапиться ще одна — допиши
const FLOW_PARTS = ["Задача", "Флоу", "Як працює", "Свідомо відкинуто", "Стани й як їх відкрити", "Відкриті питання", "Перевірка"];

const decoded = url => { try { return decodeURI(url); } catch { return url; } };       // пробіл в адресі записано як %20
/* [текст](файл "підпис") і [1]: файл */
const linksOf = md => [...md.matchAll(/\]\((?!https?:|mailto:|#)([^)\s#]+)[^)]*\)|^\[[^\]]+\]:\s+(?!https?:|mailto:|#)([^\s#]+)/gm)].map(m => decoded(m[1] || m[2]));
const spansOf = md => [...md.replace(/^[ \t]*```[\s\S]*?^[ \t]*```/gm, "").matchAll(/`([^`\n]+)`/g)].map(m => m[1]);

/* поля між --- на початку файлу; paths — список */
function frontmatter(md){
  const [, body] = md.match(/^---\n([\s\S]*?)\n---\n/) || [];
  if(!body) return {};
  const one = key => (body.match(new RegExp(`^${key}:\\s*(\\S.*)$`, "m")) || [])[1];
  return {name: one("name"), description: one("description"), paths: [...body.matchAll(/^\s+-\s*"?([^"\n]+)"?$/gm)].map(m => m[1])};
}

export function run(){
  const errors = [], warns = [], err = (f, text) => errors.push(`${f}: ${text}`);
  const rules = list(".claude/rules/**/*.md"), skills = list(".claude/skills/*/SKILL.md"), archive = list("docs/archive/*.md");
  const docs = list("docs/**/*.md").filter(f => !archive.includes(f));
  const living = ["README.md", "CLAUDE.md", "DESIGN.md", ...docs, ...rules, ...skills];
  const files = list("{*,{src,docs,tools,tests,design-system,.github,.claude}/**/*}").concat(list(".*"));
  const js = list("{src,tools,tests,design-system}/**/*.js").map(f => split(read(f))), functions = js.map(x => x.code).join("\n");
  const code = functions + js.map(x => x.text).join("\n") + list("{index.html,{src,design-system}/**/*.{css,html}}").map(read).join("\n").replace(/\/\*[\s\S]*?\*\//g, "");
  const scripts = JSON.parse(read("package.json")).scripts, checks = list("tools/checks/*.js").map(f => f.match(/(\w+)\.js$/)[1]).concat("tests");

  for(const f of living){
    const md = read(f);
    for(const link of linksOf(md)) if(!existsSync(join(ROOT, inRepo(f, link)))) err(f, `посилання ${link} нікуди не веде`);
    for(const [, name] of md.matchAll(/npm run ([\w:-]+)/g)) if(!scripts[name]) err(f, `команди npm run ${name} немає в package.json`);
    for(const [, names] of md.matchAll(/npm run check -- ((?:[a-z]+ ?)+)/g))
      names.trim().split(" ").filter(n => !checks.includes(n)).forEach(n => err(f, `перевірки «${n}» немає`));
    if(/^docs\/(research\/|plan\.md|decisions\.md)/.test(f)) continue;        // там назви з чужих систем, з майбутнього й з минулого
    for(const span of spansOf(md)){
      if(FOREIGN.includes(span) || files.includes(span)) continue;
      if(FILE.test(span)){
        const here = span.includes("/") ? [span, inRepo(f, span)] : files.filter(x => x.endsWith("/" + span)).concat(span);
        if(!here.some(p => globSync(p, {cwd: ROOT}).length) && !/^(_site|screens|node_modules)\//.test(span)) err(f, `файлу \`${span}\` немає`);
      } else if(NAME.test(span)){
        const fn = span.match(NAME)[1], word = (fn || span.replace(/^\./, "")).replace(/[$.]/g, "\\$&");
        if(!new RegExp(`(?<![\\w-])${word}(?![\\w-])`).test(fn ? functions : code)) err(f, `назви \`${span}\` немає в коді`);
      }
    }
  }

  const size = read("CLAUDE.md").split("\n").length - 1;
  if(size > CLAUDE_MAX) err("CLAUDE.md", `${size} рядків, межа ${CLAUDE_MAX}. Винеси зайве в docs/ або .claude/rules/`);
  else if(size > CLAUDE_GOAL) warns.push(`CLAUDE.md: ${size} рядків, мета ${CLAUDE_GOAL}`);

  /* кожен чинний документ можна знайти, починаючи з карти */
  const seen = new Set(), walk = f => { if(seen.has(f) || !living.includes(f)) return; seen.add(f); linksOf(read(f)).forEach(l => walk(inRepo(f, l))); };
  walk("docs/README.md");
  const {stdout} = spawnSync("git", ["ls-files", "-z", "--others", "--exclude-standard", "docs"], {cwd: ROOT, encoding: "utf8"}), drafts = (stdout || "").split("\0");
  docs.filter(f => !seen.has(f)).forEach(f => drafts.includes(f) ? warns.push(`${f}: чернетка, на яку ніхто не посилається. Залишиться в проєкті — додай її в docs/README.md`)
    : err(f, "на документ ніхто не посилається. Додай його в docs/README.md"));
  for(const f of archive) if(!/^> \*\*Архів.*Замінено:/.test(read(f))) err(f, "перший рядок має бути «> **Архів, місяць рік.** Замінено: …»");
  for(const f of archive) linksOf(read(f).split("\n")[0]).filter(l => !existsSync(join(ROOT, inRepo(f, l)))).forEach(l => err(f, `заміна ${l} не існує`));

  /* флоу має всі розділи, а кожен стан зі сценою десь описано */
  const flows = docs.filter(f => /^docs\/flows\/(?!README)/.test(f));
  for(const f of flows) FLOW_PARTS.filter(p => !read(f).includes(`\n## ${p}\n`)).forEach(p => err(f, `немає розділу «${p}»`));
  const text = flows.map(read).join("\n"), scenes = [...read("tools/screens.js").matchAll(/^ {2}"(\d\d-[a-z-]+)":/gm)].map(m => m[1]);
  if(!scenes.length) err("tools/screens.js", "не видно жодної сцени: перевірка документів шукає рядки виду «\"01-start\": …»");
  scenes.filter(s => !s.endsWith("-design-system") && !text.includes(`\`${s}\``)).forEach(s => err("docs/flows/", `стан ${s} не описано в жодному флоу`));

  /* налаштування Claude: правило без файлів ніколи не спрацює, скіл без опису ніхто не покличе */
  for(const f of rules){
    const {paths = []} = frontmatter(read(f));
    if(!paths.length) err(f, "немає paths: правило завантажуватиметься завжди. Таке місце в CLAUDE.md");
    paths.filter(p => !globSync(p, {cwd: ROOT}).length).forEach(p => err(f, `шлях ${p} не збігається з жодним файлом`));
  }
  for(const f of skills){
    const {name, description = ""} = frontmatter(read(f));
    if(name !== f.split("/")[2]) err(f, `name має збігатися з папкою (${f.split("/")[2]})`);
    if(description.length < 40) err(f, "description має пояснювати, коли скіл потрібен");
  }
  return {errors, warns, summary: `${living.length} чинних, ${archive.length} в архіві, CLAUDE.md ${size} рядків`};
}
