// Збирає сайт у _site/: застосунок і галерея стають двома файлами, поруч іконки й PDF.
//   npm ci && npm run build
// Навіщо: браузер тримає файли з GitHub Pages у кеші 10 хвилин. Після випуску частина модулів була б нова,
// частина стара, і застосунок не запустився б. Один файл змішатися зі старим не може, ще й відкривається швидше.
// Це робить GitHub перед випуском: .github/workflows/site.yml. Руками _site/ не правимо.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(import.meta.dirname, "..");
const PAGES = ["index.html", "design-system/index.html"];
const COPY = ["manifest.webmanifest", "apple-touch-icon.png", "icon-512.png", "docs/katalog-ui-glosariusz.pdf",
  "DESIGN.md", "src/styles/tokens.css"];           // останні два галерея читає сама

async function fold(esbuild, page){
  let html = readFileSync(join(ROOT, page), "utf8");
  const swap = async (tag, wrap) => {
    for(const [whole, path] of [...html.matchAll(tag)]){
      const out = await esbuild.build({entryPoints: [resolve(ROOT, dirname(page), path)], bundle: true, format: "esm", charset: "utf8", write: false, logLevel: "error"});
      html = html.replace(whole, () => wrap(out.outputFiles[0].text));      // функція: «$&» у коді має лишитись як є
    }
  };
  html = html.replace(/<!-- модулі:[\s\S]*?<!-- \/модулі -->\n/, "");          // один файл, просити наперед нічого
  await swap(/<link rel="stylesheet" href="([^":]+\.css)">/g, css => `<style>\n${css}</style>`);
  await swap(/<script type="module" src="([^"]+)"><\/script>/g, js => `<script type="module">\n${js}</script>`);
  const left = html.match(/<(?:link|script)[^>]*(?:href|src)="(?!https:|data:|manifest|apple-touch)[^"]*"/);
  if(left) throw new Error(`${page}: лишилось посилання на окремий файл: ${left[0]}`);
  return html;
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

if(process.argv[1] === fileURLToPath(import.meta.url)){
  try { await build(); console.log(`Зібрано: _site/ (${PAGES.length} сторінки, ${COPY.length} файлів поруч)`); }
  catch(e) { console.error(e.message); process.exit(1); }
}
