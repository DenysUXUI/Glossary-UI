// Збирає сайт у _site/: застосунок і галерея стають двома файлами, поруч іконки й PDF.
//   npm ci && npm run build
// Навіщо: браузер тримає файли з GitHub Pages у кеші 10 хвилин. Після випуску частина модулів була б нова,
// частина стара, і застосунок не запустився б. Один файл змішатися зі старим не може, ще й відкривається швидше.
// Це робить GitHub перед випуском: .github/workflows/site.yml. Руками _site/ не правимо.
import { cpSync, mkdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(import.meta.dirname, "..");
const PAGES = ["index.html", "design-system/index.html"];
const COPY = ["manifest.webmanifest", "apple-touch-icon.png", "icon-512.png", "docs/katalog-ui-glosariusz.pdf",
  "DESIGN.md", "src/styles/tokens.css"];           // останні два галерея читає сама

/* один файл з усім, що він імпортує. Попередження теж зупиняють: одруківка у властивості CSS чи присвоєння константі — це поломка */
async function bundle(esbuild, path){
  const out = await esbuild.build({entryPoints: [path], bundle: true, format: "esm", charset: "utf8", write: false, logLevel: "silent"});
  if(out.warnings.length) throw new Error((await esbuild.formatMessages(out.warnings, {kind: "warning"})).join(""));
  return out.outputFiles[0].text;
}

async function fold(esbuild, page){
  const source = readFileSync(join(ROOT, page), "utf8").replace(/<!-- модулі:[\s\S]*?<!-- \/модулі -->\r?\n/, "");      // файл один, просити наперед нічого
  const parts = new Map();
  for(const [whole, css, js] of source.matchAll(/<link rel="stylesheet" href="([^":]+\.css)">|<script type="module" src="([^"]+)"><\/script>/g)){
    const text = await bundle(esbuild, resolve(ROOT, dirname(page), css || js));
    parts.set(whole, css ? `<style>\n${text}</style>` : `<script type="module">\n${text.replace(/<!--/g, "\\x3C!--")}</script>`);      // «<!--» усередині <script> ламає сторінку, а \x3C для програми — той самий знак «<»
  }
  const rest = [...parts.keys()].reduce((html, tag) => html.replace(tag, ""), source);
  const left = rest.match(/<(?:link|script)[^>]*(?:href|src)="(?!https:|data:|manifest|apple-touch)[^"]*"/);
  if(left) throw new Error(`${page}: лишилось посилання на окремий файл: ${left[0]}`);
  return [...parts].reduce((html, [tag, text]) => html.replace(tag, () => text), source);      // функція: «$&» у коді має лишитись як є
}

export async function build(out = join(ROOT, "_site")){
  let esbuild;
  try { esbuild = await import("esbuild"); } catch { throw new Error("Немає esbuild. Спершу: npm ci"); }
  rmSync(out, {recursive: true, force: true});
  const put = (file, write) => { const to = join(out, file); mkdirSync(dirname(to), {recursive: true}); write(to); };
  for(const page of PAGES){ const html = await fold(esbuild, page); put(page, to => writeFileSync(to, html)); }
  for(const file of COPY) put(file, to => cpSync(join(ROOT, file), to));
  return out;
}

if(process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)){
  try { await build(); console.log(`Зібрано: _site/ (${PAGES.length} сторінки, ${COPY.length} файлів поруч)`); }
  catch(e) { console.error(e.message); process.exit(1); }
}
