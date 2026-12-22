/* Екран вибору категорій — зміни застосовуються одразу, «Gotowe» просто вертає */
import { CATS, DATA, ORDER } from "../../data/index.js";
import { boxOf } from "../../engine/progress.js";
import { selection, toggleCategory } from "../../engine/selection.js";
import { plural } from "../../lib/text.js";
import { buttonHTML, catItemHTML, catListHTML } from "../../ui/components.js";
import { go } from "../nav.js";
import { noteFocus, restoreFocus, view } from "./view.js";

const isOn = k => !selection || selection.has(k);      // для "*" — лише коли вибрано всі: такої категорії в наборі немає

function categoryRow(k, i){
  const items = DATA.filter(e => e.c === k);
  const know = items.filter(e => boxOf(e.id) >= 3).length;   // «Znam» + «Opanowane»
  return catItemHTML({key:k, mark:String(i+1).padStart(2,"0"), title:CATS[k][1],
    note:`<span lang="uk">${CATS[k][0]}</span> · ${items.length}`, pct:`${know}/${items.length}`,
    on:isOn(k)});
}

export function renderPicker(){
  noteFocus();
  view.innerHTML = `
    <div class="l-picker">
      <div class="l-pickhead"><h1 class="l-h2">Wybór kategorii</h1>${buttonHTML({id:"pk-done", kind:"ghost", label:"Gotowe"})}</div>
      ${catListHTML(catItemHTML({key:"*", cls:"l-all", mark:"∗", title:"Wszystkie",
        note:`${DATA.length} ${plural(DATA.length,"pojęcie","pojęcia","pojęć")}`, on:isOn("*")}) + ORDER.map(categoryRow).join(""))}
      <p class="l-help">Wybór dotyczy wszystkich trzech trybów. Katalog pokazuje wszystko niezależnie od tego ustawienia.</p>
    </div>`;
  restoreFocus();
  document.getElementById("pk-done").onclick = go.start;
  /* рядки оновлюємо на місці: після повної перемальовки фокус і VoiceOver стрибали б на початок сторінки */
  const rows = view.querySelectorAll(".l-catitem");
  rows.forEach(b => b.onclick = () => {
    if(!toggleCategory(b.dataset.k)) return;
    rows.forEach(r => { r.classList.toggle("on", isOn(r.dataset.k)); r.setAttribute("aria-pressed", isOn(r.dataset.k)); });
  });
}
