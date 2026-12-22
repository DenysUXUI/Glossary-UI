// Усі швидкі перевірки одним запуском: npm run check
// Окрема: npm run check -- data   (code · data · design · docs · tests)
// Полагодити те, що лагодиться саме: npm run check -- --fix
// Коли все гаразд — по рядку на перевірку. Нове попередження видно завжди, уже розглянуті — з прапорцем --warn.
import { spawnSync } from "node:child_process";
import { globSync } from "node:fs";
import { resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const tests = {title: "Тести", run(){
  /* усі файли в одному процесі: якщо тест зациклиться, зупинка за часом не лишить по собі другого */
  const files = globSync("tests/*.test.js", {cwd: ROOT}).sort().map(f => `import ${JSON.stringify("./" + f.replaceAll("\\", "/"))};`);
  const r = spawnSync(process.execPath, ["--test-reporter=spec", "--input-type=module", "-e", files.join("")],
    {cwd: ROOT, encoding: "utf8", timeout: 20_000, killSignal: "SIGKILL", maxBuffer: 64 * 1024 * 1024});
  const count = word => Number((r.stdout.match(new RegExp(`^ℹ ${word} (\\d+)`, "m")) || [])[1] || 0), pass = count("pass"), errors = [];
  if(r.status !== 0){
    const why = r.error?.code === "ETIMEDOUT" ? "тести не завершились за 20 секунд: якийсь із них зациклився" : r.signal && `тести обірвались (${r.signal})`;
    const from = r.stdout.indexOf("✖ failing tests:");
    errors.push([why, (from < 0 ? r.stdout + r.stderr : r.stdout.slice(from)).trim().slice(0, 6000)].filter(Boolean).join("\n"));
  } else if(!pass) errors.push("жоден тест не запустився. Файли мають називатись tests/назва.test.js");
  const skipped = count("skipped") + count("todo");
  if(skipped) errors.push(`пропущено тестів: ${skipped}. Пропущений тест нічого не стереже: полагодь його або прибери разом із поведінкою`);
  return {errors, warns: [], summary: `${pass} пройшло`};
}};
/* code перша: вона нічого не запускає, лише читає, тому пояснить поломку, на якій решта падає */
const ALL = {
  code: () => import("./checks/code.js"),
  data: () => import("./checks/data.js"),
  design: () => import("./checks/design.js"),
  docs: () => import("./checks/docs.js"),
  tests: () => tests
};

const args = process.argv.slice(2), fix = args.includes("--fix"), all = args.includes("--warn");
const names = args.filter(a => !a.startsWith("--"));
const unknown = names.filter(n => !ALL[n]);
if(unknown.length){ console.error(`Немає перевірки «${unknown.join(", ")}». Є: ${Object.keys(ALL).join(", ")}`); process.exit(2); }

let failed = 0;
for(const name of names.length ? names : Object.keys(ALL)){
  let title = name, res;
  try { const check = await ALL[name](); title = check.title; res = await check.run({fix}); }
  catch(e) { res = {errors: ["обірвалась: " + e.stack.split("\n").filter(l => !/node:internal|^\s*$/.test(l)).slice(0, 4).join("\n      ").replaceAll("file://" + ROOT + "/", "")], warns: [], summary: "не дійшла до кінця"}; }
  const {errors, warns, known = [], summary} = res;
  failed += errors.length;
  console.log(`${errors.length ? "❌" : "✅"} ${title}: ${summary}${warns.length ? ` · попереджень ${warns.length}` : ""}${known.length ? ` · розглянутих винятків ${known.length}` : ""}`);
  errors.forEach(e => console.log("   ❌ " + e));
  warns.forEach(w => console.log("   ⚠️  " + w));
  if(all) known.forEach(w => console.log("   · " + w));
}
if(failed) console.log(`\nПомилок: ${failed}. Правила: DESIGN.md (дизайн), docs/content.md (дані), docs/architecture.md (код), docs/README.md (документи).`);
process.exit(failed ? 1 : 0);
