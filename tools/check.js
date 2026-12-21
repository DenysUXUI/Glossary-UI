// Усі швидкі перевірки одним запуском: npm run check
// Окрема: npm run check -- data   (code · data · design · docs · tests)
// Полагодити те, що лагодиться саме: npm run check -- --fix
// Коли все гаразд — по рядку на перевірку. Попередження видно з прапорцем --warn або коли є помилки.
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const tests = {title: "Тести", run(){
  const r = spawnSync(process.execPath, ["--test", "--test-reporter=spec", "tests/*.test.js"], {cwd: ROOT, encoding: "utf8"});
  const pass = (r.stdout.match(/ℹ pass (\d+)/) || [])[1] || "0";
  const tail = r.stdout.slice(r.stdout.indexOf("✖ failing tests:")).trim();
  return {errors: r.status ? [tail || r.stdout + r.stderr] : [], warns: [], summary: `${pass} пройшло`};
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

let failed = 0, warned = 0;
for(const name of names.length ? names : Object.keys(ALL)){
  let title = name, res;
  try { const check = await ALL[name](); title = check.title; res = await check.run({fix}); }
  catch(e) { res = {errors: ["обірвалась: " + e.stack.split("\n").filter(l => !/node:internal|^\s*$/.test(l)).slice(0, 4).join("\n      ").replaceAll("file://" + ROOT + "/", "")], warns: [], summary: "не дійшла до кінця"}; }
  const {errors, warns, summary} = res;
  failed += errors.length; warned += warns.length;
  console.log(`${errors.length ? "❌" : "✅"} ${title}: ${summary}${warns.length ? ` · попереджень ${warns.length}` : ""}`);
  errors.forEach(e => console.log("   ❌ " + e));
  if(errors.length || all || names.length) warns.forEach(w => console.log("   ⚠️  " + w));
}
if(failed) console.log(`\nПомилок: ${failed}. Правила: DESIGN.md (дизайн), docs/content.md (дані), docs/architecture.md (код), docs/README.md (документи).`);
else if(warned && !names.length && !all) console.log("Попередження: npm run check -- --warn");
process.exit(failed ? 1 : 0);
