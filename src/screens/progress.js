/* Екран «Postęp»: рівні, категорії, слабкі місця, експорт та імпорт */
import { CATS, DATA, ORDER } from "../data/index.js";
import { boxOf, progress, replaceProgress, sanitizeProgress, STATE_NAMES, stateOf } from "../engine/progress.js";
import { endSession } from "../engine/session.js";
import { esc, plural } from "../lib/text.js";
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
  const cats = ORDER.map(k => {
    const items = DATA.filter(e => e.c===k), n = items.length, c = countStates(items);
    /* дріб «3/14» замість «21 %»: відсоток рахував лише «Znam», а смужка
       показує й «Uczę się» — поруч стояли «0 %» і заповнена смужка (D13) */
    return {k, n, c, known: c[2]+c[3], w: n ? 100/n : 0};
  });
  const weak = DATA.filter(e => lapsesOf(e) >= 2).sort((a,b) => lapsesOf(b)-lapsesOf(a)).slice(0,12);
  const known = counts[2] + counts[3];
  document.getElementById("v-prog").innerHTML = `<div class="l-prog">
    <header class="l-pagehead">
      <h1 class="l-title">Postęp</h1>
      <p class="l-sub">Znasz ${known} z ${DATA.length} pojęć</p>
    </header>
    <div class="l-stats">
      ${counts.map((v,i)=>`<div class="l-card l-stat l-lv${i}"><b>${v}</b><span>${STATE_NAMES[i]}</span></div>`).join("")}
    </div>
    <h2 class="l-label">Według kategorii</h2>
    <div class="l-card l-list">
    ${cats.map(c=>`<div class="l-cprow">
        <span class="l-cpname">${CATS[c.k][1]}</span>
        <span class="l-bar" role="img" aria-label="${STATE_NAMES[3]} ${c.c[3]} · ${STATE_NAMES[2]} ${c.c[2]} · ${STATE_NAMES[1]} ${c.c[1]} · z ${c.n}">
          <span class="l-bar-f3" style="width:${c.c[3]*c.w}%"></span>
          <span class="l-bar-f2" style="width:${c.c[2]*c.w}%"></span>
          <span class="l-bar-f1" style="width:${c.c[1]*c.w}%"></span>
        </span>
        <span class="l-cpval">${c.known}/${c.n}</span>
      </div>`).join("")}
    </div>
    <h2 class="l-label">Słabe punkty</h2>
    ${weak.length ? `<div class="l-card l-list">${weak.map(e=>`<div class="l-weakitem"><span class="l-wn"><span lang="en">${esc(e.en)}</span> · <span lang="pl">${esc(e.pl)}</span></span><span class="l-wc">${lapsesOf(e)} ${plural(lapsesOf(e),"błąd","błędy","błędów")}</span></div>`).join("")}</div>`
      : '<p class="l-help">Na razie pusto. Tu trafią pojęcia, przy których pomylisz się w powtórce co najmniej 2 razy.</p>'}
    <h2 class="l-label">Kopia zapasowa</h2>
    <div class="l-tools">
      <button class="l-btn l-btn--secondary l-btn--sm" id="exp">Eksportuj postęp (JSON)</button>
      <button class="l-btn l-btn--secondary l-btn--sm" id="imp">Importuj</button>
      <button class="l-btn l-btn--danger l-btn--sm" id="rst">Zresetuj</button>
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
