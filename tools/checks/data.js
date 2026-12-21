// Записи глосарія: поля, мови, унікальність id, демо не підказує відповідь
import { CATS, DATA, PAIRS } from "../../src/data/index.js";
import { strip } from "../../src/lib/text.js";

export const title = "Дані";

export function run(){
  const errors = [], warns = [], ids = new Set(), perCat = {};

  DATA.forEach((e, i) => {
    const id = e.c + "-" + e.n;
    const where = `${id} (${e.en || "#" + i})`;
    ["c", "n", "en", "pl", "ua", "d"].forEach(k => { if (!e[k]) errors.push(`${where}: немає поля ${k}`); });
    if (!CATS[e.c]) errors.push(`${where}: категорії ${e.c} немає в categories.js`);
    if (!/^\d\d$/.test(e.n || "")) errors.push(`${where}: n має бути двоцифровим рядком`);
    if (ids.has(id)) errors.push(`${where}: id повторюється`);
    ids.add(id);
    perCat[e.c] = (perCat[e.c] || 0) + 1;

    // переклади: механізм .l-soon дозволяє їх не мати, тому це попередження
    if (!e.o || !e.o.pl || !e.o.en) warns.push(`${where}: немає o.pl / o.en (покажеться «wkrótce»)`);
    if (!e.ex || !e.ex.ua || !e.ex.pl || !e.ex.en) warns.push(`${where}: немає ex.ua / ex.pl / ex.en`);
    if (!!e.note !== !!e.nt) warns.push(`${where}: note і nt мають бути разом`);
    // pe:1 — «польського терміна немає, у командах кажуть англійською» (docs/plan.md, фаза 3)
    if (e.pe !== undefined && e.pe !== 1) errors.push(`${where}: pe може бути лише 1 або відсутнім`);

    // кирилиця в польському чи англійському полі — майже завжди помилка копіювання
    const cyr = /[Ѐ-ӿ]/;
    [["en", e.en], ["alt", e.alt], ["pl", e.pl], ["o.pl", e.o?.pl], ["o.en", e.o?.en],
     ["nt.pl", e.nt?.pl], ["nt.en", e.nt?.en], ["ex.pl", e.ex?.pl], ["ex.en", e.ex?.en]]
      .forEach(([k, v]) => { if (v && cyr.test(strip(v))) errors.push(`${where}: кирилиця в полі ${k}`); });

    // поле pl проходить через esc(): сутності й позначки статусу там показались би буквально
    if (/&\w+;|[✅⚠️❌]/u.test(e.pl || "")) errors.push(`${where}: у pl сутність або позначка статусу`);
    if (/[·,()]/.test(e.pl || "")) warns.push(`${where}: у pl є «·», кома чи дужки — звірка ділить відповідь лише по « / » і « vs »`);

    // демо не повинно підказувати польську відповідь.
    // Пропускаємо pe:1 і частини відповіді, що збігаються з EN-назвою: їх і так видно в питанні
    const parts = s => s.split(/\s*\/\s*|\s+vs\s+/i).map(x => x.trim().toLowerCase()).filter(Boolean);
    const enParts = parts((e.en || "").replace(/\s*\([^)]*\)/g, "")).concat((e.en || "").toLowerCase());
    const demo = strip(e.d).toLowerCase();
    if (e.pe !== 1) parts(e.pl || "").filter(s => s.length > 3 && !enParts.includes(s))
      .forEach(a => { if (demo.includes(a)) warns.push(`${where}: демо містить відповідь «${a}»`); });

    // класи демо не повинні збігатися з класами застосунку: через .done колись обривалась сесія
    for (const [, list] of (e.d || "").matchAll(/class="([^"]+)"/g))
      list.split(/\s+/).filter(c => /^l-/.test(c)).forEach(c => errors.push(`${where}: демо використовує клас застосунку .${c}`));

    // id / for / name у демо дублюються, коли каталог і картка навчання змонтовані разом (див. ui/demo.js, uniq)
    const hooks = ((e.d || "").match(/\s(?:id|for|name)="[^"]+"/g) || []).map(s => s.trim());
    if (hooks.length) warns.push(`${where}: демо має ${[...new Set(hooks)].join(" ")} — можливе дублювання id, див. src/ui/demo.js`);
  });

  PAIRS.forEach((p, i) => p.forEach(x => { if (!ids.has(x)) errors.push(`pairs.js, набір ${i}: немає запису ${x}`); }));
  Object.keys(CATS).forEach(k => { if (!perCat[k]) warns.push(`категорія ${k} порожня`); });

  return {errors, warns, summary: `${DATA.length} записів · ${Object.keys(CATS).length} категорій · ${PAIRS.length} наборів «Co jest co?»`};
}
