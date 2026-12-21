/* Читає джерела дизайн-системи: tokens.css, DESIGN.md, index.html. Тому галерея не має власних копій.
   Без DOM — той самий код працює в браузері й у npm run check. */

const clean = s => s.replace(/\s+/g, " ").trim();

/* tokens.css → [{group, name, value, note}]. Групу називає коментар на окремому рядку,
   роль — коментар поруч зі значенням */
export function readTokens(css){
  const out = []; let group = "", last = null, end = 0;
  for(const m of css.matchAll(/\/\*([\s\S]*?)\*\/|(--[\w-]+)\s*:\s*([^;]+);/g)){
    if(m[2]){ last = {group, name:m[2], value:clean(m[3]), note:""}; out.push(last); }
    else if(last && !css.slice(end, m.index).includes("\n")) last.note = clean(m[1]);
    else { group = clean(m[1]); last = null; }
    end = m.index + m[0].length;
  }
  return out;
}

/* DESIGN.md → {rules: [{title, text}], components: {"l-btn": {title, text}}}.
   Компонент — це заголовок «### Назва · `.l-клас`» */
export function readDesign(md){
  const rules = [], components = {};
  for(const part of md.replace(/^---[\s\S]*?\n---\n/, "").split(/^## /m).slice(1)){
    const [title, ...rest] = part.split("\n"), [intro, ...subs] = rest.join("\n").split(/^### /m);
    rules.push({title:title.trim(), text:intro.trim()});
    for(const sub of subs){
      const [, name, cls] = sub.match(/^(.*?)(?: · `\.([\w-]+)`)?\n/);
      components[cls || name] = {title:name, text:sub.slice(sub.indexOf("\n")).trim()};
    }
  }
  return {rules, components};
}

/* шматок index.html за ".клас" або "#id" разом із вмістом: таб-бар, банер, тост стоять у сторінці одразу */
export function pick(page, sel){
  const attr = sel[0] === "#" ? `id="${sel.slice(1)}"` : `class="(?:[^"]* )?${sel.slice(1)}(?: [^"]*)?"`;
  const open = page.match(new RegExp(`<(\\w+)\\b[^>]*\\b${attr}[^>]*>`));
  if(!open) throw new Error(`index.html: немає ${sel}`);
  const tags = new RegExp(`<(/?)${open[1]}\\b[^>]*>`, "g"); tags.lastIndex = open.index;
  for(let depth = 0, m; (m = tags.exec(page));){
    depth += m[1] ? -1 : 1;
    if(!depth) return page.slice(open.index, tags.lastIndex).replace(/ hidden(?=[ >])/, "");
  }
  throw new Error(`index.html: ${sel} не закрито`);
}
