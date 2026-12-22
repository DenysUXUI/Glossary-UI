// Читає JavaScript, не запускаючи його: де код, а де текст, які імена оголошено і які використано.
// Потрібен перевірці tools/checks/code.js. Повний розбір мови робить esbuild під час збірки;
// тут досить імен, зате нічого не треба встановлювати. Полів класу (class A { x = 1 }) не знає: класів у проєкті немає.
import { runInNewContext } from "node:vm";

const KEYWORDS = new Set(("arguments as async await break case catch class const continue debugger default delete do else export extends false finally for from " +
  "function get if import in instanceof let new null of return set static super switch this throw true try typeof var void while with yield").split(" "));
/* що є в будь-якому JavaScript, що додає браузер і що додає Node */
const LANGUAGE = runInNewContext("Object.getOwnPropertyNames(globalThis)");
const BROWSER = ("window document location history navigator localStorage performance fetch URL Blob Image FileReader Event CSS Element Node " +
  "alert confirm matchMedia getComputedStyle requestAnimationFrame cancelAnimationFrame setTimeout clearTimeout setInterval clearInterval queueMicrotask " +
  "addEventListener removeEventListener innerWidth innerHeight scrollX scrollY scrollTo scrollBy ResizeObserver IntersectionObserver MutationObserver " +
  "createImageBitmap OffscreenCanvas Storage devicePixelRatio").split(" ");
export const KNOWN = {browser: new Set([...LANGUAGE, ...BROWSER]), node: new Set([...LANGUAGE, ...BROWSER, ...Object.getOwnPropertyNames(globalThis)])};

/* після цих слів «/» починає регулярний вираз, після імені чи дужки — ділить */
const BEFORE_REGEX = /^(return|typeof|case|in|of|delete|void|throw|new|else|do|await|yield)$/;

/* Ділить файл на код і текст (рядки, шаблони); чуже місце в кожному — пробіли, коментарів немає в жодному.
   Довжина та сама, тому номери рядків не зсуваються. Від рядка в коді лишаються лапки, від шаблона — дужки, вирази всередині ${…} — це код */
export function split(src){
  const out = src.split(""), text = src.replace(/[^\n]/g, " ").split(""), inside = [];      // inside — скільки { відкрито в кожному ${
  let i = 0, last = "";
  const skip = (re, isText) => {                             // забрати з коду все до кінця збігу
    re.lastIndex = i;
    const end = re.exec(src) ? re.lastIndex : src.length;
    for(let k = i; k < end; k++) if(src[k] !== "\n"){ out[k] = " "; if(isText) text[k] = src[k]; }
    i = end;
  };
  const value = (re, isText) => { const from = i; skip(re, isText); out[from] = src[from]; out[i - 1] = src[from]; last = ")"; };
  while(i < src.length){
    const ch = src[i], two = ch + src[i + 1];
    if(/\s/.test(ch)) i++;
    else if(two === "//") skip(/.*/y);
    else if(two === "/*") skip(/\/\*[\s\S]*?\*\//y);
    else if(ch === '"') value(/"(?:\\[\s\S]|[^"\\])*"/y, true);
    else if(ch === "'") value(/'(?:\\[\s\S]|[^'\\])*'/y, true);
    else if(ch === "`" || (ch === "}" && inside.at(-1) === 0)){
      const from = i;
      if(ch === "}") inside.pop();
      skip(/[`}](?:\\[\s\S]|\$(?!\{)|[^\\`$])*(?:`|\$\{)/y, true);
      const more = src[i - 1] === "{";                       // спинились на ${ — далі знову код
      if(more) inside.push(0);
      if(ch === "`") out[from] = "(";
      if(!more) out[i - 1] = ")";
      last = more ? "(" : ")";
    }
    else if(ch === "/" && (/^[^\w$)\]}]?$/.test(last) || BEFORE_REGEX.test(last))) value(/\/(?:\\.|\[(?:\\.|[^\]\\\n])*\]|[^/\\[\n])+\/\w*/y);
    else if(/[\w$]/.test(ch)){ const word = /[\w$]+/y; word.lastIndex = i; last = word.exec(src)[0]; i = word.lastIndex; }
    else {
      if(inside.length && ch === "{") inside[inside.length - 1]++;
      if(inside.length && ch === "}") inside[inside.length - 1]--;
      last = ch; i++;
    }
  }
  return {code: out.join(""), text: text.join("")};
}

/* ім'я: .name — це властивість, а ...name — ім'я */
const NAME = /(?<![\w$])(?<!(?<!\.\.)\.)[A-Za-z_$][\w$]*/g;
/* сусідній знак, якщо не рахувати пробілів: місце одразу після попереднього і місце наступного */
const left = (code, i) => { while(/\s/.test(code[i - 1] || "")) i--; return i; };
const right = (code, i) => { while(/\s/.test(code[i] || "")) i++; return i; };

/* де закривається дужка, яка стоїть на місці i */
function closing(code, i){
  let depth = 0;
  for(; i < code.length; i++){
    if("([{".includes(code[i])) depth++;
    else if(")]}".includes(code[i]) && --depth === 0) return i;
  }
  return i;
}
/* Перелік оголошених імен від місця from до кінця списку: a = 5, {b, c: d = 1, ...rest} = e → a, b, d, rest.
   Так записано і const, і параметри функції. Значення після «=» пропускаємо, ключ перед двокрапкою — чужа назва */
function declared(code, from){
  const out = [];
  for(let i = from;;){
    i = right(code, i);
    if(code.startsWith("...", i)) i = right(code, i + 3);
    if("{[".includes(code[i])) out.push(...declared(code, i + 1));
    else {
      const word = /[\w$]*/y; word.lastIndex = i;
      const name = word.exec(code)[0], next = right(code, i + name.length);
      if(name && code[next] === ":"){ i = next + 1; continue; }
      if(name) out.push(name);
    }
    for(; i < code.length && !",;)]}".includes(code[i]); i++) if("([{".includes(code[i])) i = closing(code, i);
    if(code[i++] !== ",") return out;
  }
}

/* що модуль віддає назовні */
export function exportsOf(src){
  const {code} = split(src), out = new Set();
  for(const [, name] of code.matchAll(/^export\s+(?:async\s+)?(?:function\*?|class)\s+([\w$]+)/gm)) out.add(name);
  for(const m of code.matchAll(/^export\s+(?:const|let)\b/gm)) declared(code, m.index + m[0].length).forEach(n => out.add(n));
  for(const [, list] of code.matchAll(/^export\s*\{([^}]+)\}/gm)) list.split(",").forEach(x => out.add(x.trim().split(/\s+as\s+/).pop()));
  if(/^export\s+default\b/m.test(code)) out.add("default");
  return out;
}

/* missing — імена, які файл використовує, але ніде не оголошує й не імпортує; idle — імпортував і не використав.
   Де саме видно ім'я, не розбираємо: досить, що воно оголошене хоч десь у файлі */
export function namesIn(src, known){
  let {code} = split(src);
  const blank = all => all.replace(/[^\n]/g, " "), imported = new Set(), own = new Set(), add = names => names.forEach(n => own.add(n));
  code = code.replace(/^import\s+([^;]*?)\s+from\b/gm, (all, list) => { (list.replace(/[\w$*]+\s+as\s+/g, "").match(/[\w$]+/g) || []).forEach(n => imported.add(n)); return blank(all); })
    .replace(/^export\s*\{[^}]*\}\s*from\b/gm, blank);
  for(const m of code.matchAll(/(?<![\w$.])(?:const|let|var)\b/g)) add(declared(code, m.index + m[0].length));
  for(const [, name] of code.matchAll(/(?<![\w$.])(?:function\*?|class)\s+([\w$]+)/g)) own.add(name);
  for(const [, name] of code.matchAll(/([\w$]+)\s*=>/g)) own.add(name);
  for(let i = code.indexOf("("); i >= 0; i = code.indexOf("(", i + 1)){          // (параметри) => … · назва(параметри) { … }
    const end = closing(code, i), next = right(code, end + 1), stop = left(code, i), owner = code.slice(Math.max(0, stop - 80), stop).match(/[\w$]*$/)[0];
    const body = code[next] === "{" && !/^(if|for|while|switch|with)$/.test(owner);
    if(!body && !code.startsWith("=>", next)) continue;
    add(declared(code, i + 1));
    if(body) own.add(owner);
  }
  const used = new Set();
  for(const m of code.matchAll(NAME))                        // name: у дужках об'єкта — ключ, його не використано
    if(code[right(code, m.index + m[0].length)] !== ":" || !/[{,]/.test(code[left(code, m.index) - 1])) used.add(m[0]);
  return {missing: [...used].filter(n => !own.has(n) && !imported.has(n) && !KEYWORDS.has(n) && !known.has(n)), idle: [...imported].filter(n => !used.has(n))};
}
