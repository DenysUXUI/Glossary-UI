/* Екран вибору категорій — зміни застосовуються одразу, «Gotowe» просто вертає */
import { CATS, DATA, ORDER } from "../../data/index.js";
import { boxOf } from "../../engine/progress.js";
import { selection, toggleCategory } from "../../engine/selection.js";
import { plural } from "../../lib/text.js";
import { buttonHTML, catItemHTML } from "../../ui/components.js";
import { go } from "../nav.js";
import { view } from "./view.js";

function categoryRow(k, i){
  const items = DATA.filter(e => e.c === k);
  const know = items.filter(e => boxOf(e.id) >= 3).length;   // «Znam» + «Opanowane»
  return catItemHTML({key:k, mark:String(i+1).padStart(2,"0"), title:CATS[k][1],
    note:`<span lang="uk">${CATS[k][0]}</span> · ${items.length}`, pct:`${know}/${items.length}`,
    on:!selection || selection.has(k)});
}

export function renderPicker(){
  view.innerHTML = `
    <div class="l-picker">
      <div class="l-pickhead"><h1 class="l-h2">Wybór kategorii</h1>${buttonHTML({id:"pk-done", kind:"ghost", label:"Gotowe"})}</div>
      <div class="l-card l-catlist">
        ${catItemHTML({key:"*", cls:"l-all", mark:"∗", title:"Wszystkie",
          note:`${DATA.length} ${plural(DATA.length,"pojęcie","pojęcia","pojęć")}`, on:!selection})}
        ${ORDER.map(categoryRow).join("")}
      </div>
      <p class="l-help">Wybór dotyczy wszystkich trzech trybów. Katalog pokazuje wszystko niezależnie od tego ustawienia.</p>
    </div>`;
  document.getElementById("pk-done").onclick = go.start;
  view.querySelectorAll(".l-catitem").forEach(b => b.onclick = () => {
    if(toggleCategory(b.dataset.k)) renderPicker();
  });
}
