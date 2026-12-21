/* Що показує галерея: компонент і всі його стани. Розмітку дають ті самі функції, що й на екранах.
   Назви й правила компонентів — у DESIGN.md, сюди їх не повторюємо.
   Без DOM: цей список читає і npm run check, щоб жоден стиль не лишився непоказаним.

   Стан: s(назва, розмітка, клас, кому). Клас додаємо там, де в застосунку його вмикає користувач:
   is-hover · is-active · is-focus (див. gallery.js), on, l-off, arm, ok, no. «кому» — селектор, інакше перший елемент.
   shell — шматок сторінки index.html за селектором: його розмітка живе там. */
import { BY_ID, CATS, DATA } from "../src/data/index.js";
import { STATE_NAMES } from "../src/engine/progress.js";
import * as c from "../src/ui/components.js";
import { ICON } from "../src/ui/icons.js";
import { langHTML, shortHTML, txtHTML } from "../src/ui/language.js";
import { termHTML } from "../src/ui/term.js";
import { pick } from "./read.js";

const s = (name, html, add = "", to = "") => ({name, html, add, to});

/* справжні записи: звичайний і найдовші, бо саме на них ламається верстка */
const e = BY_ID["A-01"], similar = BY_ID["F-02"];
const longest = key => DATA.toSorted((a, b) => b[key].length - a[key].length)[0];
const longEn = longest("en"), longPl = longest("pl"), longUa = longest("ua");
const noted = DATA.find(x => x.note), noAlt = {...e, alt:""};

const btn = opts => c.buttonHTML({label:"Pamiętam", ...opts});
const row = opts => c.rowHTML({id:"m", icon:ICON.plus, title:"Nowe pojęcia", note:"Najpierw wybierasz, czego chcesz się uczyć", end:c.rowNumHTML(5), ...opts});
const cat = opts => `<div class="l-card l-catlist">${c.catItemHTML({key:"A", mark:"01", title:CATS.A[1], note:CATS.A[0] + " · 9", pct:"3/9", on:true, ...opts})}</div>`;
const card = (label, meta, done, body) => c.cardHTML({label, meta, done, target:5, body});
const hint = text => `<div class="l-hint">${text}</div>`;
const ways = `<div class="l-ways">${btn({icon:ICON.eye, label:"Pokaż"})}${btn({icon:ICON.kbd, label:"Napisz"})}</div>`;

/* page — текст index.html */
export function stories(page){
  const shell = (name, sel, add, to) => s(name, pick(page, sel), add, to);
  return [
  {title:"Основа", items:[
    {cls:"l-btn", states:[
      s("primary", btn({kind:"primary"})), s("primary · наведення", btn({kind:"primary"}), "is-hover"),
      s("primary · натиск", btn({kind:"primary"}), "is-active"), s("primary · фокус", btn({kind:"primary"}), "is-focus"),
      s("secondary", btn({label:"Nie pamiętam"})), s("secondary · наведення", btn({label:"Nie pamiętam"}), "is-hover"),
      s("secondary · натиск", btn({label:"Nie pamiętam"}), "is-active"), s("secondary · іконка", btn({icon:ICON.eye, label:"Pokaż"})),
      s("ghost", btn({kind:"ghost", label:"Gotowe"})), s("ghost · наведення", btn({kind:"ghost", label:"Gotowe"}), "is-hover"),
      s("danger · sm", btn({kind:"danger", size:"sm", label:"Zresetuj"})), s("danger · наведення", btn({kind:"danger", size:"sm", label:"Zresetuj"}), "is-hover"),
      s("secondary · sm", btn({size:"sm", label:"Importuj"})), s("лише іконка", btn({kind:"primary", cls:"l-check", icon:ICON.check, label:"", aria:"Sprawdź"})),
      s("вимкнена", btn({kind:"primary", disabled:true})), s("block", c.nextHTML())
    ]},
    {cls:"l-row", wide:true, states:[
      s("головний режим", row({iconCls:"l-ico--solid"})), s("звичайний", row({icon:ICON.repeat, title:"Powtórka", note:"Termin minął — czas sprawdzić", end:c.rowNumHTML(10)})),
      s("наведення", row({iconCls:"l-ico--solid"}), "is-hover"), s("натиск", row({iconCls:"l-ico--solid"}), "is-active"), s("фокус", row({iconCls:"l-ico--solid"}), "is-focus"),
      s("вимкнений", row({icon:ICON.repeat, title:"Powtórka", note:"Najbliższa: za 2 dni · 5 pojęć", end:c.rowNumHTML(0), disabled:true})),
      s("вхід далі, довгий підпис", row({cls:"l-filter", icon:ICON.filter, iconCls:"l-ico--sm", title:"Wybrane kategorie: 5", note:["A","B","C","D","E"].map(k => CATS[k][1]).join(" · "), end:ICON.chev}))
    ]},
    {cls:"l-catitem", wide:true, states:[
      s("вибрано", cat()), s("знято", cat({on:false})), s("«Wszystkie»", cat({cls:"l-all", mark:"∗", title:"Wszystkie", note:"160 pojęć", pct:"", on:true})),
      s("наведення", cat({on:false}), "is-hover", ".l-catitem"), s("фокус", cat(), "is-focus", ".l-catitem")
    ]},
    {cls:"l-card", wide:true, states:[
      s("площина", c.statHTML({level:3, value:4, name:STATE_NAMES[3]})),
      s("список", `<div class="l-card l-list">${c.weakItemHTML(e, "2 błędy")}${c.weakItemHTML(similar, "3 błędy")}</div>`)
    ]},
    {cls:"l-tag", states:[
      s("нейтральний", c.tagHTML("wybrano 2/5")), s("accent", c.tagHTML("Nowe pojęcie", "accent")), s("danger", c.tagHTML("✗ Twój wybór", "danger")),
      ...STATE_NAMES.map((name, level) => s("рівень " + level, c.stateTagHTML(level, name)))
    ]},
    {cls:"l-chip", states:[
      s("звичайна", c.chipHTML({key:"A", title:CATS.A[1], count:9})), s("поточна секція", c.chipHTML({key:"A", title:CATS.A[1], count:9}), "on"),
      s("наведення", c.chipHTML({key:"A", title:CATS.A[1], count:9}), "is-hover"), s("секції немає після пошуку", c.chipHTML({key:"A", title:CATS.A[1], count:9}), "l-off"),
      s("фокус", c.chipHTML({key:"A", title:CATS.A[1], count:9}), "is-focus")
    ]},
    {cls:"l-field", wide:true, states:[
      shell("пошук", ".l-search"), shell("пошук · фокус", ".l-search", "is-focus", ".l-field"),
      s("відповідь", c.typeFormHTML(3), "", ".l-field"), s("правильно", c.typeFormHTML(3), "ok", ".l-field"), s("хибно", c.typeFormHTML(2), "no", ".l-field")
    ]},
    {cls:"l-lang", states:[ s("звичайний", langHTML()), s("наведення", langHTML(), "is-hover", "button:not(.on)"), s("фокус", langHTML(), "is-focus", "button") ]},
    {cls:"l-pl", states:[
      s("звичайний", termHTML(e)), s("наведення", termHTML(e), "is-hover"), s("фокус", termHTML(e), "is-focus"), s("найдовший термін", termHTML(longPl))
    ]},
    {cls:"l-txt", wide:true, states:[
      s("опис і приклад фрази", `<div class="l-txt">${txtHTML(e)}</div>`), s("з приміткою", `<div class="l-txt">${txtHTML(noted)}</div>`),
      s("найдовший опис", `<div class="l-txt">${txtHTML(longUa)}</div>`), s("без перекладу (PL чи EN вибрано)", `<p class="l-desc">${e.ua}<span class="l-soon">PL wkrótce</span></p>`),
      s("перше речення", shortHTML(e))
    ]},
    {cls:"l-pagehead", wide:true, states:[
      s("повний", c.pageHeadHTML({eyebrow:"Katalog UI", title:"Co dziś ćwiczymy?", sub:"160 pojęć · 8 już znasz"})), s("без надзаголовка", c.pageHeadHTML({title:"Postęp", sub:"Znasz 8 z 160 pojęć"})),
      s("підекран, група, пояснення", `<h1 class="l-h2">Wybór kategorii</h1><h2 class="l-label">Tryb nauki</h2><p class="l-help">Wybór dotyczy wszystkich trzech trybów.</p>`)
    ]},
    {cls:"l-progress", wide:true, states:[0, 2, 5].map(done => s(done + " з 5", c.progressHTML({done, target:5})))},
    {cls:"l-i", states:Object.entries(ICON).map(([name, svg]) => s(name, svg))},
    {cls:"l-tabbar", wide:true, states:[shell("вибрано «Ćwicz»", ".l-tabbar"), shell("наведення", ".l-tabbar", "is-hover", "button:not(.on)"), shell("фокус", ".l-tabbar", "is-focus", "button")]},
    {cls:"l-toast", states:[shell("після копіювання", ".l-toast", "on")]},
    {cls:"l-banner", wide:true, states:[shell("прогрес не зберігається", "#storewarn"), shell("застосунок не завантажився", "#loadfail")]}
  ]},

  {title:"Навчання", items:[
    {cls:"l-qcard", wide:true, states:[
      s("відбір", card("Wybór pojęć", "wybrano 1/5", 1, c.stageHTML(e) + c.promptHTML(e.en, e.alt) + hint("Znasz już to pojęcie?") + c.actionsHTML("Już to znam", "Chcę się tego nauczyć"))),
      s("найдовша назва", card("Powtórka", "3. powtórka", 3, c.stageHTML(longEn) + c.promptHTML(longEn.en, longEn.alt) + hint("Powiedz po polsku — potem sprawdź się.") + ways)),
      s("без синоніма", card("Nowe pojęcie", "poziom 1/5", 0, c.promptHTML(noAlt.en, noAlt.alt) + c.typeFormHTML(3))),
      s("✕ · наведення", card("Powtórka", "1. powtórka", 0, c.promptHTML(e.en, e.alt) + ways), "is-hover", ".l-quit"), s("✕ · фокус", card("Powtórka", "1. powtórka", 0, c.promptHTML(e.en, e.alt) + ways), "is-focus", ".l-quit")
    ]},
    {cls:"l-act", wide:true, states:[
      s("звичайний", c.actionsHTML("Pamiętam", "Nie pamiętam")), s("свайп ліворуч", c.actionsHTML("Pamiętam", "Nie pamiętam"), "arm", ".l-act-l"),
      s("свайп праворуч", c.actionsHTML("Pamiętam", "Nie pamiętam"), "arm", ".l-act-r"), s("довгі підписи", c.actionsHTML("Zapamiętałem, odłóż", "Chcę się tego nauczyć"))
    ]},
    {cls:"l-type", wide:true, states:[
      s("порожнє", c.typeFormHTML(3)), s("помилка", c.typeFormHTML(2), "no", ".l-field"), s("підказка · фокус", c.typeFormHTML(3), "is-focus", ".l-hintbtn")
    ]},
    {cls:"l-reveal", wide:true, states:[s("звичайне", c.revealHTML(e)), s("довгий термін", c.revealHTML(longPl))]},
    {cls:"l-optdemo", wide:true, states:[
      s("до відповіді", c.optionHTML(e, 0)), s("наведення", `<div class="l-opts">${c.optionHTML(e, 0)}</div>`, "is-hover", ".l-optdemo"), s("фокус", c.optionHTML(e, 0), "is-focus", ".l-optpick"),
      s("правильний", c.optionHTML(e, 0, {state:"ok", tag:c.tagHTML("✓ Poprawny", "accent")})), s("хибний вибір", c.optionHTML(similar, 0, {state:"no", tag:c.tagHTML("✗ Twój wybór", "danger")})),
      s("інший варіант", c.optionHTML(similar, 0, {state:"", tag:""})),
      s("рядок над варіантами", `<div class="l-pairbar"><p class="l-verdict ok">✓ Tak, dobrze</p>${langHTML()}</div><div class="l-pairbar"><p class="l-verdict no">✗ Nie tym razem</p>${langHTML()}</div>`)
    ]},
    {cls:"l-done", wide:true, states:[s("після сесії", c.doneHTML({text:"5 kart · 80% trafnych", again:"Jeszcze pięć pojęć"})), s("усе вже знайоме", c.doneHTML({text:"Nic do zrobienia", again:"Jeszcze pięć pojęć"}))]}
  ]},

  {title:"Каталог", items:[
    {cls:"l-entry", wide:true, states:[s("звичайний", c.entryHTML(e, c.stateTagHTML(0, STATE_NAMES[0]))), s("найдовший термін", c.entryHTML(longPl, c.stateTagHTML(2, STATE_NAMES[2]))), s("без синоніма", c.entryHTML(noAlt, c.stateTagHTML(1, STATE_NAMES[1])))]},
    {cls:"l-sec", wide:true, states:[s("заголовок секції", c.sectionHTML({key:"A", num:"01", title:CATS.A[1], titleUa:CATS.A[0], body:""})), s("порожній пошук", `<div class="l-empty">Nic nie znaleziono. Spróbuj krótszego słowa albo nazwy po angielsku.</div>`)]}
  ]},

  {title:"Прогрес", items:[
    {cls:"l-stat", states:STATE_NAMES.map((name, level) => s(name, c.statHTML({level, value:[144, 8, 4, 4][level], name})))},
    {cls:"l-cprow", wide:true, states:[
      s("різні рівні", c.levelRowHTML({title:CATS.A[1], counts:[4, 2, 1, 2], names:STATE_NAMES})), s("порожньо", c.levelRowHTML({title:CATS.F[1], counts:[10, 0, 0, 0], names:STATE_NAMES})),
      s("усе опановано", c.levelRowHTML({title:CATS.I[1], counts:[0, 0, 0, 11], names:STATE_NAMES}))
    ]},
    {cls:"l-weakitem", wide:true, states:[s("звичайний", c.weakItemHTML(similar, "3 błędy")), s("найдовша назва", c.weakItemHTML(longPl, "12 błędów"))]}
  ]}
  ];
}
