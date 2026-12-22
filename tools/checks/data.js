// Записи глосарія: поля, мови, номери, розмітка, демо не підказує відповідь
import { globSync, readFileSync, writeFileSync } from "node:fs";
import { CATS, DATA, PAIRS } from "../../src/data/index.js";
import { norm, plain, strip } from "../../src/lib/text.js";

export const title = "Дані";

/* Номери, які вже видано. До них прив'язано прогрес людей, тому рядок лишається тут назавжди */
const IDS = new URL("ids.txt", import.meta.url);

/* Розглянуті попередження: що саме і чому лишається. Нове попередження перевірка друкує завжди,
   а рядок, який більше нічого не описує, просить прибрати */
const KNOWN = {
  "C-03 id": "перемикачі мають працювати, суфікс у навчанні додає uniq()",
  "D-05 id": "вкладки мають перемикатись, суфікс у навчанні додає uniq()",
  "B-10 відповідь": "підпис «Hasło» над полем пароля неминучий",
  "B-12 відповідь": "«plik» — звичайний напис біля завантаження",
  "G-10 відповідь": "«strony» — звичайний текст помилки 404",
  "I-10 відповідь": "чистка демо, план 3.2",
  "K-04 відповідь": "чистка демо, план 3.2",
  "K-07 відповідь": "чистка демо, план 3.2",
  "K-15 відповідь": "чистка демо, план 3.2",
  "L-01 відповідь": "чистка демо, план 3.2",
  "L-09 відповідь": "чистка демо, план 3.2",
  "L-11 відповідь": "чистка демо, план 3.2",
  "L-14 відповідь": "чистка демо, план 3.2",
  "L-15 відповідь": "чистка демо, план 3.2",
  "A-07 однакові": "«Napisz» для таких прибере план 3.0",
  "D-10 однакові": "«Napisz» для таких прибере план 3.0",
  "J-11 однакові": "«Napisz» для таких прибере план 3.0",
  "L-05 однакові": "«Napisz» для таких прибере план 3.0"
};

/* id і hay дописує src/data/index.js */
const FIELDS = {"":["c","n","en","alt","pl","pe","ua","o","ex","note","nt","d","id","hay"], o:["pl","en"], nt:["pl","en"], ex:["ua","pl","en"]};
const VOID = /^(br|hr|img|input|wbr|source|path|circle|rect|line|polyline|polygon|ellipse|col)$/;

/* Тег без пари ламає всю картку: браузер закриває його там, де йому заманеться */
function unclosed(html){
  const open = [];
  for(const [, end, name, rest] of html.matchAll(/<(\/?)([a-z][\w-]*)((?:"[^"]*"|'[^']*'|[^>"'])*)>/gi)){
    if(!end){ if(!VOID.test(name) && !rest.endsWith("/")) open.push(name); }
    else if(open.pop() !== name) return `зайвий </${name}>`;
  }
  return open.length ? `не закрито <${open.at(-1)}>` : "";
}

export async function run({fix} = {}){
  const errors = [], warns = [], known = [], used = new Set(), ids = new Set(), perCat = {};

  DATA.forEach((e, i) => {
    const id = e.c + "-" + e.n;
    const where = `${id} (${e.en || "#" + i})`;
    const warn = (kind, text) => KNOWN[`${id} ${kind}`] ? (used.add(`${id} ${kind}`), known.push(`${where}: ${text} — ${KNOWN[`${id} ${kind}`]}`)) : warns.push(`${where}: ${text}`);
    ["c", "n", "en", "pl", "ua", "d"].forEach(k => { if (!e[k]) errors.push(`${where}: немає поля ${k}`); });
    for (const box in FIELDS) Object.keys((box ? e[box] : e) || {}).filter(k => !FIELDS[box].includes(k))
      .forEach(k => errors.push(`${where}: поля ${box ? box + "." : ""}${k} не існує, застосунок його не покаже. Поля описано в docs/content.md`));
    if (!CATS[e.c]) errors.push(`${where}: категорії ${e.c} немає в categories.js`);
    if (!/^\d\d$/.test(e.n || "")) errors.push(`${where}: n має бути двоцифровим рядком`);
    if (ids.has(id)) errors.push(`${where}: id повторюється`);
    ids.add(id);
    perCat[e.c] = (perCat[e.c] || 0) + 1;

    // переклади: механізм .l-soon дозволяє їх не мати, тому це попередження
    if (!e.o || !e.o.pl || !e.o.en) warn("переклад", "немає o.pl / o.en (покажеться «wkrótce»)");
    if (!e.ex || !e.ex.ua || !e.ex.pl || !e.ex.en) warn("приклад", "немає ex.ua / ex.pl / ex.en");
    if (!!e.note !== !!e.nt) warn("note", "note і nt мають бути разом");
    // pe:1 — «польського терміна немає, у командах кажуть англійською» (docs/plan.md, фаза 3)
    if (e.pe !== undefined && e.pe !== 1) errors.push(`${where}: pe може бути лише 1 або відсутнім`);

    const texts = [["ua", e.ua], ["note", e.note], ["o.pl", e.o?.pl], ["o.en", e.o?.en], ["nt.pl", e.nt?.pl], ["nt.en", e.nt?.en],
      ["ex.ua", e.ex?.ua], ["ex.pl", e.ex?.pl], ["ex.en", e.ex?.en]].filter(([, v]) => v);

    // кирилиця в польському чи англійському полі — майже завжди помилка копіювання
    [["en", e.en], ["alt", e.alt], ["pl", e.pl], ...texts.filter(([k]) => /\.(pl|en)$/.test(k))]
      .forEach(([k, v]) => { if (v && /[Ѐ-ӿ]/.test(strip(v))) errors.push(`${where}: кирилиця в полі ${k}`); });

    // «iнструмент» з латинською i на вигляд правильний, а пошук його не знайде
    [["note", e.note], ["ua", e.ua], ["ex.ua", e.ex?.ua], ["alt", e.alt], ["демо", (e.d || "").replace(/<[^>]*>/g, " ")]].forEach(([k, v]) => {
      const word = strip(v).match(/[\p{L}'’]*(?:[Ѐ-ӿ][a-z]|[a-z][Ѐ-ӿ])[\p{L}'’]*/iu);
      if (word) errors.push(`${where}, поле ${k}: у слові «${word[0]}» змішано латинські й українські літери`);
    });

    // текст пояснення — це HTML: слово <fieldset> браузер прийме за справжній елемент і розірве картку
    texts.forEach(([k, v]) => {
      const tag = v.match(/<(?!\/?b>)[^>\s]*>?/), bad = tag ? `у тексті «${tag[0]}» браузер побачить елемент, і картка розірветься. Знак «<» пиши як &lt; (з розмітки дозволено лише <b>)` : unclosed(v);
      if (bad) errors.push(`${where}, поле ${k}: ${bad}`);
    });
    if (unclosed(e.d || "")) errors.push(`${where}, демо: ${unclosed(e.d)}`);
    // на сайті поруч зі сторінкою лежать лише іконки й PDF (tools/build.js), чужу адресу не відкриє застосунок без мережі
    if (/\ssrc=["']?(?!["']?data:)/.test(e.d || "")) errors.push(`${where}: демо просить окремий файл (src). Намалюй його на CSS або встав як data:`);

    // назви — звичайний текст: розмітка, сутності й позначки статусу показались би буквально, а лапка обірвала б кнопку копіювання
    [["en", e.en], ["pl", e.pl], ["alt", e.alt]].forEach(([k, v]) => { if (/&\w+;|[<>"]|[✅⚠️❌]/u.test(v || "")) errors.push(`${where}: у ${k} розмітка, пряма лапка або позначка статусу`); });
    if (/[·,()]/.test(e.pl || "")) warn("pl", "у pl є «·», кома чи дужки — звірка ділить відповідь лише по « / » і « vs »");

    // відповідь, надрукована в питанні, нічого не вчить
    const bare = s => (s || "").replace(/\s*\([^)]*\)/g, "").trim().toLowerCase();
    if (e.pe !== 1 && bare(e.pl) === bare(e.en)) warn("однакові", "pl збігається з en, тому в навчанні відповідь видно в питанні. Немає польського слова — постав pe: 1 і поясни в note");

    // демо не повинно підказувати польську відповідь, навіть в іншій формі: порівнюємо початки слів, «schowek» і «Do schowka».
    // Пропускаємо pe:1 і слова, які є в EN-назві: їх і так видно в питанні
    const words = s => plain((s || "").replace(/<[^>]*>/g, " ")).match(/[\p{L}\d]+/gu) || [];
    const asked = new Set(words(e.en).map(norm)), inDemo = words(e.d).filter(w => !asked.has(norm(w)));
    const hints = words(e.pl).map(norm).filter(w => w.length > 3 && !asked.has(w))
      .flatMap(w => inDemo.filter(x => norm(x).startsWith(w.slice(0, Math.max(4, w.length - 2)))));
    if (e.pe !== 1 && hints.length) warn("відповідь", `демо підказує відповідь: «${[...new Set(hints)].join("», «")}»`);

    // класи демо не повинні збігатися з класами застосунку: через .done колись обривалась сесія
    for (const [, list] of (e.d || "").matchAll(/class="([^"]+)"/g))
      list.split(/\s+/).filter(c => /^l-/.test(c)).forEach(c => errors.push(`${where}: демо використовує клас застосунку .${c}`));

    // id / for / name у демо дублюються, коли каталог і картка навчання змонтовані разом (див. ui/demo.js, uniq)
    const hooks = ((e.d || "").match(/\s(?:id|for|name)="[^"]+"/g) || []).map(s => s.trim());
    if (hooks.length) warn("id", `демо має ${[...new Set(hooks)].join(" ")} — можливе дублювання id, див. src/ui/demo.js`);
  });

  // номер — ключ, за яким у людей збережено прогрес: він не зникає, не змінюється і не дістається іншому поняттю
  const issued = new Map(readFileSync(IDS, "utf8").trim().split("\n").map(line => [line.slice(0, 4), line.slice(5)]));
  issued.forEach((en, id) => {
    const e = DATA.find(x => x.id === id);
    if (!e) errors.push(`${id} («${en}»): запис зник або змінив номер. За цим номером у людей збережено прогрес, поверни його`);
    else if (e.en !== en) errors.push(`${id}: номер видано поняттю «${en}», а тепер під ним «${e.en}». Це інше поняття — дай йому новий номер. Те саме, лише назву уточнено — виправ рядок у tools/checks/ids.txt`);
  });
  Object.keys(CATS).forEach(c => {
    const nums = DATA.filter(e => e.c === c).map(e => +e.n).sort((a, b) => a - b), gap = nums.findIndex((n, i) => n !== i + 1);
    if (!nums.length) warns.push(`категорія ${c} порожня`);
    else if (gap >= 0) errors.push(`категорія ${c}: номери йдуть підряд, а після ${c}-${String(gap).padStart(2, "0")} стоїть ${c}-${String(nums[gap]).padStart(2, "0")}`);
  });
  const fresh = DATA.filter(e => !issued.has(e.id));
  if (fresh.length && fix) writeFileSync(IDS, [...issued, ...fresh.map(e => [e.id, e.en])].sort().map(line => line.join(" ") + "\n").join(""));
  else if (fresh.length) errors.push(`нові номери ще не в tools/checks/ids.txt: ${fresh.map(e => e.id).join(", ")}. Допише сама: npm run check -- data --fix`);

  // файл записів є, а в списку DATA його немає: у застосунку поняття не з'являться
  for (const f of globSync("entries/*.js", {cwd: new URL("../../src/data/", import.meta.url)})) {
    const lost = (await import(`../../src/data/${f}`)).default.filter(e => !DATA.includes(e));
    if (lost.length) errors.push(`src/data/${f}: записи не потрапили в застосунок (${lost.length}). У src/data/index.js назва стоїть двічі: в імпорті й у списку DATA`);
  }

  PAIRS.forEach((p, i) => {
    p.forEach(x => { if (!ids.has(x)) errors.push(`pairs.js, набір ${i + 1}: немає запису ${x}`); });
    if (new Set(p).size !== p.length || p.length < 2 || p.length > 3) errors.push(`pairs.js, набір ${i + 1} (${p.join(", ")}): потрібні 2–3 різні записи`);
  });
  Object.keys(KNOWN).filter(k => !used.has(k)).forEach(k => warns.push(`${k}: причина зникла, прибери рядок із KNOWN у tools/checks/data.js`));

  return {errors, warns, known, summary: `${DATA.length} записів · ${Object.keys(CATS).length} категорій · ${PAIRS.length} наборів «Co jest co?»`};
}
