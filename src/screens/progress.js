/* Екран «Postęp»: рівні, категорії, слабкі місця, експорт та імпорт */
import { CATS, DATA, ORDER } from "../data/index.js";
import { boxOf, progress, replaceProgress, sanitizeProgress, STATE_NAMES, stateOf } from "../engine/progress.js";
import { endSession } from "../engine/session.js";
import { plural } from "../lib/text.js";
import { buttonHTML, levelRowHTML, pageHeadHTML, statHTML, weakItemHTML } from "../ui/components.js";
import { go } from "./nav.js";

const lapsesOf = e => (progress[e.id]||{}).l || 0;
/* скільки понять у кожному з чотирьох станів */
function countStates(items){
  const c = [0,0,0,0];
  items.forEach(e => c[stateOf(boxOf(e.id))]++);
  return c;
}

export function renderProgress(){
  const counts = countStates(DATA);
  const weak = DATA.filter(e => lapsesOf(e) >= 2).sort((a,b) => lapsesOf(b)-lapsesOf(a)).slice(0,12);
  const known = counts[2] + counts[3];
  document.getElementById("v-prog").innerHTML = `<div class="l-prog">
    ${pageHeadHTML({title:"Postęp", sub:`Znasz ${known} z ${DATA.length} pojęć`})}
    <div class="l-stats">
      ${counts.map((value, level) => statHTML({level, value, name:STATE_NAMES[level]})).join("")}
    </div>
    <h2 class="l-label">Według kategorii</h2>
    <div class="l-card l-list">
    ${ORDER.map(k => levelRowHTML({title:CATS[k][1], names:STATE_NAMES, counts:countStates(DATA.filter(e => e.c === k))})).join("")}
    </div>
    <h2 class="l-label">Słabe punkty</h2>
    ${weak.length ? `<div class="l-card l-list">${weak.map(e => weakItemHTML(e, lapsesOf(e) + " " + plural(lapsesOf(e),"błąd","błędy","błędów"))).join("")}</div>`
      : '<p class="l-help">Na razie pusto. Tu trafią pojęcia, przy których pomylisz się w powtórce co najmniej 2 razy.</p>'}
    <h2 class="l-label">Kopia zapasowa</h2>
    <div class="l-tools">
      ${buttonHTML({id:"exp", size:"sm", label:"Eksportuj postęp (JSON)"})}
      ${buttonHTML({id:"imp", size:"sm", label:"Importuj"})}
      ${buttonHTML({id:"rst", size:"sm", kind:"danger", label:"Zresetuj"})}
      <input type="file" id="impf" accept="application/json" hidden>
    </div>
    <p class="l-help">Postęp jest zapisany tylko w tej przeglądarce. Wyeksportuj plik przed zmianą urządzenia lub czyszczeniem danych przeglądarki.</p>
  </div>`;
  const file = document.getElementById("impf");
  document.getElementById("exp").onclick = exportFile;
  document.getElementById("imp").onclick = () => file.click();
  document.getElementById("rst").onclick = () => {
    if(confirm("Usunąć cały postęp? Tej operacji nie można cofnąć.")) apply({});
  };
  file.onchange = ev => {
    const f = ev.target.files[0];
    ev.target.value = "";              // той самий файл можна вибрати ще раз
    if(f) importFile(f);
  };
}

/* новий прогрес цілком: відкрита сесія спиралась на старий, тому закриваємо її */
function apply(next){
  replaceProgress(next); endSession(); go.start(); renderProgress();
}

function exportFile(){
  const blob = new Blob([JSON.stringify(progress)], {type:"application/json"});
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "katalog-ui-postep-" + new Date().toISOString().slice(0,10) + ".json";
  a.click();
}

function importFile(f){
  const r = new FileReader();
  r.onload = () => {
    let res;
    try{ res = sanitizeProgress(JSON.parse(r.result)); }
    catch(e){ alert("Nie udało się wczytać pliku. Postęp bez zmian."); return; }
    const n = res.kept;
    if(!n){ alert("W tym pliku nie ma postępu z Katalogu UI. Postęp bez zmian."); return; }
    if(!confirm("Zastąpić obecny postęp? W pliku: " + n + " " + plural(n,"pojęcie","pojęcia","pojęć") + ".")) return;
    apply(res.st);
  };
  r.readAsText(f);
}
