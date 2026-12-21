/* Компоненти дизайн-системи: розмітка в одному місці, без стану й без подій.
   Екрани й жива галерея (design-system/) викликають ті самі функції, тому розійтись не можуть.
   Стилі — src/styles/components.css та src/styles/screens/, опис і правила — DESIGN.md. */
import { esc } from "../lib/text.js";
import { ICON } from "./icons.js";
import { langHTML, shortHTML, txtHTML } from "./language.js";
import { termHTML } from "./term.js";

/* Рядок · .l-row — кнопка-картка: іконка · назва й підпис · end (число або шеврон) */
export const rowHTML = ({id, cls = "", icon, iconCls = "", title, note, end, disabled = false}) =>
  `<button class="l-row${cls ? " " + cls : ""}" id="${id}" ${disabled ? "disabled" : ""}>
    <span class="l-ico${iconCls ? " " + iconCls : ""}">${icon}</span>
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

/* Прогрес-бар сесії · .l-progress */
export function progressHTML({done, target}){
  const pct = Math.round(done / Math.max(1, target) * 100);
  return `<div class="l-progress" role="progressbar" aria-label="Postęp sesji" aria-valuemin="0" aria-valuemax="${target}" aria-valuenow="${done}"><div class="l-progress-fill" style="width:${pct}%"></div></div>`;
}

/* Навчальна картка · .l-qcard з рядком сесії: ✕ · прогрес · лічильник */
export const cardHTML = ({label, meta, done, target, body}) =>
  `<div class="l-sess">
    <div class="l-sessbar">
      <button class="l-quit" id="quit" aria-label="Zakończ">${ICON.x}</button>
      ${progressHTML({done, target})}
      <span class="l-sesscount">${done}/${target}</span>
    </div>
    <div class="l-qcard l-swipe" id="card">
      <div class="l-qhead"><span class="l-tag l-tag--accent">${label}</span><span class="l-qmeta">${meta}</span></div>
      ${body}
    </div></div>`;

/* Питання картки: EN назва й синонім */
export const promptHTML = e =>
  `<div class="l-prompt"><div class="l-big" lang="en">${esc(e.en)}</div>${e.alt?`<div class="l-alt" lang="en">${esc(e.alt)}</div>`:""}</div>`;

/* Дві дії внизу картки · .l-act — вони ж показують напрямок свайпу */
export const actionsHTML = (left, right) =>
  `<div class="l-act">
    <button class="l-btn l-btn--primary l-act-l" id="actL">${left}</button>
    <button class="l-btn l-btn--secondary l-act-r" id="actR">${right}</button>
  </div>`;

/* «Dalej →» після відповіді */
export const nextHTML = () => `<button class="l-btn l-btn--primary l-btn--block" id="nx">Dalej →</button>`;

/* Розкриття · .l-reveal — те саме, що в каталозі: PL термін, опис, примітка, приклад фрази */
export const revealHTML = e =>
  `<div class="l-reveal" data-lang-id="${e.id}">
    <div class="l-revhead">${termHTML(e)}${langHTML()}</div>
    <div class="l-txt">${txtHTML(e)}</div>
  </div>`;

/* Підпис варіанта в «Co jest co?» · .l-optcap — назва, PL і стан під своїм демо */
export const optionCaptionHTML = (e, tag) =>
  `<div class="l-optcap">
    <div class="l-opthead"><span class="l-optname"><b lang="en">${esc(e.en)}</b><span class="l-plin" lang="pl">${esc(e.pl)}</span></span>${tag}</div>
    ${shortHTML(e)}</div>`;

/* Тег стану запису · .l-tag--dot: крапка кольору рівня 0–3 і назва стану */
export const stateTagHTML = (level, name) => `<span class="l-tag l-tag--dot l-lv${level}">${name}</span>`;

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
