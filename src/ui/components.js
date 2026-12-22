/* Компоненти дизайн-системи: розмітка в одному місці, без стану й без подій.
   Екрани й жива галерея (design-system/) викликають ті самі функції, тому розійтись не можуть.
   Стилі — src/styles/components.css та src/styles/screens/, опис і правила — DESIGN.md.
   Текст параметрів вставляється як HTML: дані записів спершу проходять через esc(). */
import { esc } from "../lib/text.js";
import { uniq } from "./demo.js";
import { ICON } from "./icons.js";
import { langHTML, shortHTML, txtHTML } from "./language.js";
import { termHTML } from "./term.js";

const cx = (...names) => names.filter(Boolean).join(" ");

/* ---------- основа ---------- */

/* Кнопка · .l-btn. kind: primary · secondary · ghost · danger; size: "" (48 px) · "sm" (36 px).
   Лише іконка без тексту — обов'язково aria */
export const buttonHTML = ({id, label = "", kind = "secondary", size, block, icon = "", cls, aria, disabled}) =>
  `<button class="${cx("l-btn", "l-btn--" + kind, size && "l-btn--" + size, block && "l-btn--block", cls)}"${
    id ? ` id="${id}"` : ""}${aria ? ` aria-label="${aria}"` : ""}${disabled ? " disabled" : ""}>${
    icon}${icon && label ? `<span>${label}</span>` : label}</button>`;

/* Рядок · .l-row — кнопка-картка: іконка · назва й підпис · end (число або шеврон) */
export const rowHTML = ({id, cls = "", icon, iconCls = "", title, note, end, disabled = false}) =>
  `<button class="${cx("l-row", cls)}" id="${id}" ${disabled ? "disabled" : ""}>
    <span class="${cx("l-ico", iconCls)}">${icon}</span>
    <span class="l-row-txt"><b>${title}</b><small>${note}</small></span>
    ${end}</button>`;
export const rowNumHTML = n => `<span class="l-num">${n}</span>`;

/* Рядок-чекбокс · .l-catitem — вибір категорій. mark — номер або «∗», pct — «3/14» */
export const catItemHTML = ({key, mark, title, note, pct, on, cls = ""}) =>
  `<button class="l-catitem ${cls ? cls + " " : ""}${on ? "on" : ""}" data-k="${key}" aria-pressed="${on}">
    <span class="l-cnum">${mark}</span>
    <span class="l-row-txt"><b>${title}</b><small>${note}</small></span>
    ${pct ? `<span class="l-pct">${pct}</span>` : ""}
    <span class="l-catbox">${ICON.check}</span></button>`;

/* Список рядків-чекбоксів · .l-catlist */
export const catListHTML = items => `<div class="l-card l-catlist">${items}</div>`;

/* Тег · .l-tag. kind: "" нейтральний · accent · danger */
export const tagHTML = (text, kind) => `<span class="${cx("l-tag", kind && "l-tag--" + kind)}">${text}</span>`;
/* Тег стану запису: крапка кольору рівня 0–3 і назва стану */
export const stateTagHTML = (level, name) => `<span class="l-tag l-tag--dot l-lv${level}">${name}</span>`;

/* Пігулка категорії · .l-chip — перехід до секції каталогу */
export const chipHTML = ({key, title, count}) =>
  `<a class="l-chip" href="#s-${key}" data-k="${key}" data-sec="s-${key}">${title} <span>${count}</span></a>`;

/* Заголовок екрана · .l-pagehead */
export const pageHeadHTML = ({eyebrow, title, sub}) =>
  `<header class="l-pagehead">
    ${eyebrow ? `<p class="l-eyebrow">${eyebrow}</p>` : ""}
    <h1 class="l-title">${title}</h1>
    <p class="l-sub">${sub}</p>
  </header>`;

/* Прогрес-бар сесії · .l-progress */
export function progressHTML({done, target}){
  const pct = Math.round(done / Math.max(1, target) * 100);
  return `<div class="l-progress" role="progressbar" aria-label="Postęp sesji" aria-valuemin="0" aria-valuemax="${target}" aria-valuenow="${done}"><div class="l-progress-fill" style="width:${pct}%"></div></div>`;
}

/* ---------- навчання ---------- */

/* Навчальна картка · .l-qcard з рядком сесії: ✕ · прогрес · лічильник */
export const cardHTML = ({label, meta, done, target, body}) =>
  `<div class="l-sess">
    <div class="l-sessbar">
      <button class="l-quit" id="quit" aria-label="Zakończ">${ICON.x}</button>
      ${progressHTML({done, target})}
      <span class="l-sesscount">${done}/${target}</span>
    </div>
    <div class="l-qcard l-swipe" id="card">
      <div class="l-qhead">${tagHTML(label, "accent")}<span class="l-qmeta">${meta}</span></div>
      ${body}
    </div></div>`;

/* Демо поняття на картці · .l-stage. inert — кнопки всередині демо не натискаються */
export const stageHTML = e => `<div class="l-stage" inert>${uniq(e.d, "-q")}</div>`;

/* Питання картки · .l-prompt: EN назва й рядок під нею (синонім або PL термін) */
export const promptHTML = (title, sub, subLang = "en") =>
  `<div class="l-prompt"><h1 class="l-big" lang="en">${esc(title)}</h1>${sub ? `<div class="l-alt" lang="${subLang}">${esc(sub)}</div>` : ""}</div>`;

/* Два способи відповісти · .l-ways: подивитись або написати */
export const waysHTML = () =>
  `<div class="l-ways" id="ways">
    ${buttonHTML({id:"w-eye", icon:ICON.eye, label:"Pokaż"})}
    ${buttonHTML({id:"w-kbd", icon:ICON.kbd, label:"Napisz"})}
  </div>`;

/* Дві дії внизу картки · .l-act — вони ж показують напрямок свайпу */
export const actionsHTML = (left, right) =>
  `<div class="l-act">
    ${buttonHTML({id:"actL", kind:"primary", cls:"l-act-l", label:left})}
    ${buttonHTML({id:"actR", cls:"l-act-r", label:right})}
  </div>`;

/* «Dalej →» після відповіді */
export const nextHTML = () => buttonHTML({id:"nx", kind:"primary", block:true, label:"Dalej →"});

/* Поле відповіді з клавіатури · .l-type: ввід, перевірка, підказка, лічильник спроб */
export const typeFormHTML = tries =>
  `<div class="l-type">
    <input id="ans" class="l-field" type="text" inputmode="text" autocomplete="off" autocapitalize="off"
           autocorrect="off" spellcheck="false" placeholder="Wpisz polski termin…" aria-label="Polski termin">
    ${buttonHTML({id:"chk", kind:"primary", cls:"l-check", icon:ICON.check, aria:"Sprawdź"})}
  </div>
  <div class="l-typemeta">
    <button class="l-hintbtn" id="hint">Podpowiedz literę</button>
    <span id="tries" role="status">Pozostało prób: ${tries}</span>
  </div>
  <div class="l-hint l-hint--end">Ogonki nieobowiązkowe — <b>swiatlo</b> zaliczy się tak samo.</div>`;

/* Розкриття · .l-reveal — те саме, що в каталозі: PL термін, опис, примітка, приклад фрази */
export const revealHTML = e =>
  `<div class="l-reveal" data-lang-id="${e.id}">
    <div class="l-revhead">${termHTML(e)}${langHTML()}</div>
    <div class="l-txt">${txtHTML(e)}</div>
  </div>`;

/* Варіант у «Co jest co?» · .l-optdemo.
   До відповіді — демо й прозора кнопка поверх нього (у демо є власні <button>, вкладати їх у <button> не можна).
   answered {state: ok · no · "", tag} — замість кнопки підпис: назва, PL, стан і перше речення під своїм демо */
export const optionHTML = (e, i, answered) =>
  `<div class="${cx("l-optdemo", answered && answered.state)}" data-id="${e.id}">
    <div class="l-optview"><div class="l-optinner" inert>${uniq(e.d, "-o" + i)}</div></div>
    ${answered ? optionCaptionHTML(e, answered.tag) : `<button type="button" class="l-optpick" aria-label="Wariant ${i + 1}"></button>`}</div>`;
const optionCaptionHTML = (e, tag) =>
  `<div class="l-optcap">
    <div class="l-opthead"><span class="l-optname"><b lang="en">${esc(e.en)}</b><span class="l-plin" lang="pl">${esc(e.pl)}</span></span>${tag}</div>
    ${shortHTML(e)}</div>`;

/* Рядок над варіантами · .l-pairbar: спершу питання, після відповіді вердикт і перемикач мови.
   Екран міняє текст у тому самому <p>: якби елемент замінили, role="status" промовчав би */
export const verdict = ok => ok ? {cls:"l-verdict ok", text:"✓ Tak, dobrze"} : {cls:"l-verdict no", text:"✗ Nie tym razem"};
export const pairBarHTML = ok => {
  const {cls, text} = ok === undefined ? {cls:"l-hint", text:"Który to? Te pojęcia najłatwiej pomylić."} : verdict(ok);
  return `<div class="l-pairbar"><p class="${cls}" id="fbk" role="status">${text}</p>${ok === undefined ? "" : langHTML()}</div>`;
};

/* Підсумок сесії · .l-done */
export const doneHTML = ({text, again}) =>
  `<div class="l-done">
    <div class="l-done-ico">${ICON.check}</div>
    <h1 class="l-big">Gotowe</h1>
    <p>${text}</p>
    ${buttonHTML({id:"again", kind:"primary", block:true, label:again})}
    ${buttonHTML({id:"back", block:true, label:"Wróć"})}
  </div>`;

/* ---------- каталог ---------- */

/* Запис каталогу · .l-entry */
export const entryHTML = (e, tag) =>
  `<article class="l-entry" data-id="${e.id}" data-lang-id="${e.id}">
    <div class="l-entry-body">
      <div class="l-entry-head">
        <span class="l-code">${e.c}·${e.n}</span>
        ${tag}
        ${langHTML()}
      </div>
      <h3 class="l-en" lang="en">${esc(e.en)}</h3>
      ${e.alt?`<p class="l-alt" lang="en">${esc(e.alt)}</p>`:""}
      ${termHTML(e)}
      <div class="l-txt">${txtHTML(e)}</div>
    </div>
    <div class="l-well">${e.d}</div>
  </article>`;

/* Секція каталогу · .l-sec: номер, назва PL, назва UA праворуч */
export const sectionHTML = ({key, num, title, titleUa, body}) =>
  `<section class="l-sec" id="s-${key}"><div class="l-sechead">
    <span class="l-secnum">${num}</span>
    <h2 class="l-sectitle">${title}</h2><span class="l-secua" lang="uk">${titleUa}</span></div>
    ${body}</section>`;

/* Порожній результат · .l-empty: що сталось і що зробити */
export const emptyHTML = text => `<div class="l-empty">${text}</div>`;

/* ---------- прогрес ---------- */

/* Плитка рівня · .l-stat: скільки понять на рівні 0–3 */
export const statHTML = ({level, value, name}) =>
  `<div class="l-card l-stat l-lv${level}"><b>${value}</b><span>${name}</span></div>`;

/* Рядок категорії · .l-cprow: смужка за рівнями. counts — [нові, вчу, знаю, опановано], names — їхні назви */
export function levelRowHTML({title, counts, names}){
  const total = counts.reduce((a, b) => a + b, 0), share = n => (total ? n * (100 / total) : 0) + "%";
  return `<div class="l-cprow">
    <span class="l-cpname">${title}</span>
    <span class="l-bar" role="img" aria-label="${names[3]} ${counts[3]} · ${names[2]} ${counts[2]} · ${names[1]} ${counts[1]} · z ${total}">
      <span class="l-bar-f3" style="width:${share(counts[3])}"></span>
      <span class="l-bar-f2" style="width:${share(counts[2])}"></span>
      <span class="l-bar-f1" style="width:${share(counts[1])}"></span>
    </span>
    <span class="l-cpval">${counts[2] + counts[3]}/${total}</span>
  </div>`;
}

/* Слабке місце · .l-weakitem: поняття і скільки разів його забуто */
export const weakItemHTML = (e, count) =>
  `<div class="l-weakitem"><span><span lang="en">${esc(e.en)}</span> · <span lang="pl">${esc(e.pl)}</span></span><span class="l-wc">${count}</span></div>`;
