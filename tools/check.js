// Усі швидкі перевірки одним запуском: npm run check
// Окрема: npm run check -- data   (data · code · tests)
// Полагодити те, що лагодиться саме: npm run check -- --fix
// Коли все гаразд — по рядку на перевірку. Попередження видно з прапорцем --warn або коли є помилки.
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";
import * as code from "./checks/code.js";
import * as data from "./checks/data.js";

const ROOT = resolve(import.meta.dirname, "..");
const tests = {title: "Тести", run(){
  const r = spawnSync(process.execPath, ["--test", "--test-reporter=spec", "tests/*.test.js"], {cwd: ROOT, encoding: "utf8"});
  const pass = (r.stdout.match(/ℹ pass (\d+)/) || [])[1] || "0";
  const tail = r.stdout.slice(r.stdout.indexOf("✖ failing tests:")).trim();
  return {errors: r.status ? [tail || r.stdout + r.stderr] : [], warns: [], summary: `${pass} пройшло`};
}};
const ALL = {data, code, tests};

const args = process.argv.slice(2);
const names = args.filter(a => !a.startsWith("--"));
const unknown = names.filter(n => !ALL[n]);
if(unknown.length){ console.error(`Немає перевірки «${unknown.join(", ")}». Є: ${Object.keys(ALL).join(", ")}`); process.exit(2); }

let failed = 0, warned = 0;
for(const name of names.length ? names : Object.keys(ALL)){
  const {errors, warns, summary} = await ALL[name].run({fix: args.includes("--fix")});
  failed += errors.length; warned += warns.length;
  console.log(`${errors.length ? "❌" : "✅"} ${ALL[name].title}: ${summary}${warns.length ? ` · попереджень ${warns.length}` : ""}`);
  errors.forEach(e => console.log("   ❌ " + e));
  if(errors.length || args.includes("--warn") || names.length) warns.forEach(w => console.log("   ⚠️  " + w));
}
if(failed) console.log(`\n${failed} помилок. Правила: DESIGN.md (дизайн), docs/content.md (дані), docs/architecture.md (код).`);
else if(warned && !names.length && !args.includes("--warn")) console.log("Попередження: npm run check -- --warn");
process.exit(failed ? 1 : 0);
