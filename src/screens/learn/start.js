/* Екран «Co dziś ćwiczymy?»: вибір категорій і три режими */
import { CATS, DATA, ORDER } from "../../data/index.js";
import { boxOf } from "../../engine/progress.js";
import { dueList, newList, nextDue, pairSets } from "../../engine/queues.js";
import { inSel, selection, selKeys } from "../../engine/selection.js";
import { NEW_LEN, PAIR_LEN, REV_LEN, startNew, startPair, startRev } from "../../engine/session.js";
import { plural } from "../../lib/text.js";
import { rowHTML, rowNumHTML } from "../../ui/components.js";
import { ICON } from "../../ui/icons.js";
import { go } from "../nav.js";
import { view } from "./view.js";

export function renderStart(){
  const d = dueList().length, n = newList().length;
  const pool = DATA.filter(inSel);
  const learned = pool.filter(e => boxOf(e.id) >= 3).length;
  const pairs = pairSets().length;
  const names = selKeys().map(k => CATS[k][1]);
  const nd = d ? null : nextDue();
  const revNote = d ? "Termin minął — czas sprawdzić"
    : nd ? `Najbliższa: za ${nd.days} ${nd.days === 1 ? "dzień" : "dni"} · ${nd.count} ${plural(nd.count,"pojęcie","pojęcia","pojęć")}`
    : "Nic nie czeka na powtórkę";
  view.innerHTML = `
   <div class="l-start">
     <header class="l-pagehead">
       <p class="l-eyebrow">Katalog UI</p>
       <h1 class="l-title">Co dziś ćwiczymy?</h1>
       <p class="l-sub">${pool.length} ${plural(pool.length,"pojęcie","pojęcia","pojęć")} · ${learned} już znasz</p>
     </header>
     ${rowHTML({id:"pick", cls:"l-filter", icon:ICON.filter, iconCls:"l-ico--sm",
       title: selection ? "Wybrane kategorie: " + selection.size : "Wszystkie kategorie",
       note: selection ? names.join(" · ") : DATA.length + " " + plural(DATA.length,"pojęcie","pojęcia","pojęć") + " z " + ORDER.length + " kategorii",
       end: ICON.chev})}
     <h2 class="l-label">Tryb nauki</h2>
     <div class="l-modes">
       ${rowHTML({id:"m-new", cls:"l-mode", icon:ICON.plus, iconCls:"l-ico--solid", disabled:!n,
         title:"Nowe pojęcia", note:"Najpierw wybierasz, czego chcesz się uczyć", end:rowNumHTML(Math.min(NEW_LEN,n))})}
       ${rowHTML({id:"m-rev", cls:"l-mode", icon:ICON.repeat, disabled:!d,
         title:"Powtórka", note:revNote, end:rowNumHTML(Math.min(REV_LEN,d))})}
       ${rowHTML({id:"m-pair", cls:"l-mode", icon:ICON.pair, disabled:!pairs,
         title:"Co jest co?", note: pairs
           ? "Pojęcia, które najłatwiej pomylić · bez wpływu na postęp"
           : "Wybrane kategorie nie mają takich zestawów", end:rowNumHTML(Math.min(PAIR_LEN,pairs))})}
     </div>
   </div>`;
  const on = (id, fn) => { const b = document.getElementById(id); if(b && !b.disabled) b.onclick = fn; };
  on("m-new",  () => { startNew();  go.card(); });
  on("m-rev",  () => { startRev();  go.card(); });
  on("m-pair", () => { startPair(); go.card(); });
  on("pick", go.picker);
}
