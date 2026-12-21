/* Черги: що показувати і в якому порядку. Усі зважають на вибір категорій. */
import { DATA, BY_ID, PAIRS } from "../data/index.js";
import { DAY, progress } from "./progress.js";
import { inSel } from "./selection.js";

export function dueList(){
  const now = Date.now();
  return DATA.filter(e => { const s = progress[e.id]; return inSel(e) && s && s.b>0 && s.due<=now; })
             .sort((a,b) => progress[a.id].due - progress[b.id].due);
}

export function newList(){ return DATA.filter(e => inSel(e) && (!progress[e.id] || progress[e.id].b===0)); }

/* коли наступна Powtórka: найближчий due серед вибраних і скільки понять
   стане до повторення до кінця того дня. null — нічого не заплановано */
export function nextDue(){
  const now = Date.now();
  const later = DATA.filter(e => { const s = progress[e.id]; return inSel(e) && s && s.b>0 && s.due>now; });
  if(!later.length) return null;
  const first = Math.min.apply(null, later.map(e => progress[e.id].due));
  const days = Math.max(1, Math.ceil((first - now) / DAY));
  return {days, count: later.filter(e => progress[e.id].due <= now + days*DAY).length};
}

/* набір для розрізнення беремо, лише коли ВСІ його терміни у вибраних категоріях —
   інакше картка питала б про те, що користувач свідомо виключив.
   22 з 27 наборів лежать усередині однієї категорії, 5 — на межі двох. */
export function pairSets(){ return PAIRS.filter(p => p.every(x => BY_ID[x] && inSel(BY_ID[x]))); }

export const shuffle = a => { for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];} return a; };

/* сусідні картки не з однієї категорії */
export function interleave(items){
  for(let i=1;i<items.length;i++){
    if(items[i].c === items[i-1].c){
      const j = items.findIndex((x,k) => k>i && x.c!==items[i-1].c);
      if(j>-1){ const t=items[i]; items[i]=items[j]; items[j]=t; }
    }
  }
  return items;
}
