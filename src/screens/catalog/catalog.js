/* Екран «Katalog»: список записів і пошук */
import { CATS, DATA, ORDER } from "../../data/index.js";
import { boxOf, STATE_NAMES, stateOf } from "../../engine/progress.js";
import { norm, plural } from "../../lib/text.js";
import { entryHTML, stateTagHTML } from "../../ui/components.js";
import { fixDemos } from "../../ui/demo.js";
import { syncCats } from "./category-nav.js";

const out = document.getElementById("out");
const input = document.getElementById("q");

function entry(e){
  const s = stateOf(boxOf(e.id));
  return entryHTML(e, stateTagHTML(s, STATE_NAMES[s]));
}
function render(list){
  let html = "";
  ORDER.forEach((k,i)=>{
    const items = list.filter(e=>e.c===k); if(!items.length) return;
    html += `<section class="l-sec" id="s-${k}"><div class="l-sechead">
      <span class="l-secnum">${String(i+1).padStart(2,"0")}</span>
      <h2 class="l-sectitle">${CATS[k][1]}</h2><span class="l-secua" lang="uk">${CATS[k][0]}</span></div>
      ${items.map(entry).join("")}</section>`;
  });
  out.innerHTML = html || `<div class="l-empty">Nic nie znaleziono. Spróbuj krótszego słowa albo nazwy po angielsku.</div>`;
  document.getElementById("count").textContent = list.length === DATA.length
    ? DATA.length + " " + plural(DATA.length,"pojęcie","pojęcia","pojęć")
    : list.length + " z " + DATA.length;
  fixDemos(out);
  syncCats();
}

/* один фільтр для поля і для повернення на вкладку Katalog
   (раніше в полі лишалось «margin», а показувались усі записи) */
export function renderCatalog(){
  const v = norm(input.value);
  render(v ? DATA.filter(e => e.hay.includes(v)) : DATA);
}

export function initSearch(){
  let wait = 0;
  input.addEventListener("input", () => { clearTimeout(wait); wait = setTimeout(renderCatalog, 120); });
}
