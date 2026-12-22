/* Сесія навчання: три режими — нові поняття (відбір → вивчення), повторення, розрізнення.
   Повна специфікація — docs/flows/learn.md. Тип картки НЕ залежить від рівня:
   спосіб відповіді обирає користувач.

   session = null, коли сесії немає. Поля:
   mode "new" | "rev" | "pair" · phase "pick" | "learn" · pool, p — відбір і позиція в ньому ·
   items, i — картки й позиція · sets — набори розрізнення · done — закрито карток ·
   right, wrong — відповіді · target — скільки карток у сесії */
import { INTERVAL, recordOf, saveProgress } from "./progress.js";
import { dueList, interleave, newList, pairSets, shuffle } from "./queues.js";

export const NEW_LEN = 5, REV_LEN = 10, PAIR_LEN = 8;

export let session = null;
export function endSession(){ session = null; }

export function startNew(){
  const pool = shuffle(newList().slice());
  session = {mode:"new", phase:"pick", pool, p:0, items:[], i:0,
             done:0, right:0, wrong:0, target:Math.min(NEW_LEN, pool.length)};
}
export function startRev(){
  const items = interleave(shuffle(dueList().slice(0, REV_LEN)));
  session = {mode:"rev", phase:"learn", items, i:0, done:0, right:0, wrong:0, target:items.length};
}
export function startPair(){
  const sets = shuffle(pairSets()).slice(0, PAIR_LEN);
  session = {mode:"pair", sets, i:0, right:0, wrong:0, target:sets.length};
}

/* ---------- відбір нових понять ---------- */
export function pickKnown(e){                   // «już to znam» на відборі → одразу в пул повторення
  const s = recordOf(e.id); s.b = 4; s.s++; s.due = Date.now() + INTERVAL[4]; saveProgress();
}
export function pickLearn(e){                   // «chcę się nauczyć» → у фазу вивчення
  const s = recordOf(e.id); s.b = 1; s.due = Date.now(); saveProgress();
}
export const pickingOver = () => session.items.length >= session.target || session.p >= session.pool.length;
/* пул міг скінчитися раніше за 5 — лічильник рахує те, що реально відібрано */
export function startLearning(){
  session.phase = "learn"; session.i = 0; session.target = session.items.length; interleave(session.items);
}

/* ---------- відповідь ---------- */
export function grade(e, ok){                    // ok = «запам'ятав / пам'ятаю»
  const s = recordOf(e.id); s.s++;
  if(ok){ s.b = Math.min(5, s.b+1); s.due = Date.now() + INTERVAL[s.b]; }
  else  {
    s.b = 1; s.due = Date.now();
    /* l — промахи лише в Powtórce: «забув після вивчення». «Pokazuj dalej»
       під час першого вивчення помилкою не є. Читає «Słabe punkty». */
    if(session && session.mode === "rev") s.l = (Number(s.l) || 0) + 1;
  }
  saveProgress();
  ok ? session.right++ : session.wrong++;
}
export function finishCard(e, ok){
  grade(e, ok);
  /* у Powtórce кожна відповідь закриває картку: промах уже в боксі 1
     і прийде в наступній Powtórce. У нових — «Pokazuj dalej» у кінець сесії */
  if(ok || session.mode === "rev") session.done++;
  else session.items.push(e);
  session.i++;
}
