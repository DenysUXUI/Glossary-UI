/* Мова текстового блоку: перемикач EN · PL · UA.
   Перемикається лише пояснення, note і приклад фрази.
   EN назва, PL термін і демо — це не переклади одне одного, а різні ролі,
   тому вони лишаються на місці завжди. Стан глобальний і зберігається. */
import { BY_ID } from "../data/index.js";
import { strip } from "../lib/text.js";

const KEY = "katalog-ui-lang";
const LANGS = [["en","EN"],["pl","PL"],["ua","UA"]];
const EXAMPLE_LABEL = {ua:"Як це звучить у команді", pl:"Jak to brzmi w zespole", en:"How it sounds on the team"};
const SOON = {pl:"PL wkrótce", en:"EN soon", ua:""};

let lang = "ua";
const isLang = v => Object.prototype.hasOwnProperty.call(EXAMPLE_LABEL, v);

/* запис без перекладу показує український текст і мітку «PL wkrótce» */
function txtOf(e){
  if(lang === "ua") return {t:e.ua, note:e.note||"", ex:(e.ex&&e.ex.ua)||"", soon:false};
  const t = e.o && e.o[lang], nt = e.nt && e.nt[lang];
  return {t: t || e.ua, note: nt || e.note || "", ex:(e.ex&&e.ex[lang])||"", soon: !t};
}
export const soonHTML = (l = lang) => `<span class="l-soon" lang="${l}">${SOON[l]}</span>`;

/* lang — тут, щоб setLang оновлював його разом з текстом: VoiceOver
   читає кожен блок своєю мовою (без перекладу — український текст) */
export function txtHTML(e){
  const x = txtOf(e);
  const lg = (lang === "ua" || x.soon) ? "uk" : lang;
  return `<p class="l-desc" lang="${lg}">${x.t}${x.soon?soonHTML():""}</p>
    ${x.note?`<p class="l-note" lang="${lg}">${x.note}</p>`:""}
    ${x.ex?`<div class="l-ex" lang="${lg}"><span class="l-exlab">${EXAMPLE_LABEL[lang]}</span><p>${x.ex}</p></div>`:""}`;
}
/* перше речення пояснення — підпис варіанта в «Co jest co?». Атрибут
   data-lang-short — щоб setLang оновлював його разом з рештою текстів */
export function shortHTML(e){
  const x = txtOf(e);
  const lg = (lang === "ua" || x.soon) ? "uk" : lang;
  return `<p class="l-optdesc" data-lang-short="${e.id}" lang="${lg}">${strip(x.t).split(/\.(?:\s|$)/)[0]}.${x.soon?soonHTML():""}</p>`;
}
export function langHTML(){
  return `<span class="l-lang" role="group" aria-label="Język opisu">${
    LANGS.map(([k,lab])=>`<button type="button" data-l="${k}" class="${k===lang?"on":""}" aria-pressed="${k===lang}">${lab}</button>`).join("")
  }</span>`;
}

/* Оновлює КОЖЕН текстовий блок на сторінці — і картки каталогу, і розкриття
   в навчальному режимі. Ознака блока — атрибут data-lang-id з id запису. */
export function setLang(l, keep){
  if(l === lang || !isLang(l)) return;
  lang = l;
  try { localStorage.setItem(KEY, l); } catch(err){}
  const before = keep ? keep.getBoundingClientRect().top : 0;
  document.body.classList.remove("l-swap"); void document.body.offsetWidth;
  document.body.classList.add("l-swap");
  document.querySelectorAll("[data-lang-id]").forEach(host => {
    const e = BY_ID[host.dataset.langId], box = host.querySelector(".l-txt");
    if(e && box) box.innerHTML = txtHTML(e);
  });
  document.querySelectorAll("[data-lang-short]").forEach(x => {
    const e = BY_ID[x.dataset.langShort];
    if(e) x.outerHTML = shortHTML(e);
  });
  document.querySelectorAll(".l-lang button").forEach(x => {
    const on = x.dataset.l === lang;
    x.classList.toggle("on", on); x.setAttribute("aria-pressed", on);
  });
  /* тексти різної довжини зсувають сторінку — тримаємо картку на місці */
  if(keep) window.scrollBy(0, keep.getBoundingClientRect().top - before);
}

export function initLanguage(){
  try { const v = localStorage.getItem(KEY); if(v && isLang(v)) lang = v; } catch(err){}
  document.addEventListener("click", ev => {
    const b = ev.target.closest && ev.target.closest(".l-lang button"); if(!b) return;
    setLang(b.dataset.l, b.closest(".l-entry"));
  });
}
