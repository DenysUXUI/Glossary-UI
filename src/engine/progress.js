/* Прогрес користувача: читання, збереження, перевірка чужого файлу.
   Запис: {b: бокс 0–5, due: коли повторити (мс), l: промахи в Powtórce, s: кількість відповідей}.
   Ключ сховища і форма запису — це формат експорту: зміниш їх, і старі файли перестануть читатись. */
import { BY_ID } from "../data/index.js";

export const DAY = 864e5;
export const INTERVAL = [0, 0, 2*DAY, 7*DAY, 21*DAY, 60*DAY]; // за боксом
export const KEY = "katalog-ui-v1";

export let progress = {};
/* сховище недоступне: приватний режим, переповнення, заблоковані дані сайту */
export let storeBad = false;

let onStoreFail = () => {};
export const whenStoreFails = fn => { onStoreFail = fn; };

/* Прогрес з файлу чи сховища: лишаємо тільки осмислені записи.
   Ключі формату A-01, яких немає в цій версії, зберігаємо — файл з новішої
   версії не втратить прогрес. kept — скільки записів знає ця версія. */
export function sanitizeProgress(obj){
  const out = {}; let kept = 0, unknown = 0;
  if(Object.prototype.toString.call(obj) !== "[object Object]") return {st:out, kept, unknown};
  Object.keys(obj).forEach(k => {
    const v = obj[k];
    if(!/^[A-Z]-\d\d$/.test(k) || !v || typeof v !== "object") return;
    if(!(Number.isInteger(v.b) && v.b >= 0 && v.b <= 5 && Number.isFinite(v.due))) return;
    out[k] = {b:v.b, due:v.due, l:Math.max(0, v.l|0), s:Math.max(0, v.s|0)};
    BY_ID[k] ? kept++ : unknown++;
  });
  return {st:out, kept, unknown};
}

export function loadProgress(){
  let raw = null;
  try{ raw = localStorage.getItem(KEY); }catch(e){ storeBad = true; }
  try{ progress = sanitizeProgress(JSON.parse(raw)).st; }catch(e){ progress = {}; }
}
export function saveProgress(){
  try{ localStorage.setItem(KEY, JSON.stringify(progress)); }
  catch(e){ storeBad = true; onStoreFail(); }
}
/* імпорт файлу й «Zresetuj» */
export function replaceProgress(next){ progress = next; saveProgress(); }

/* запис поняття; якщо його ще немає — створює */
export function recordOf(id){ return progress[id] || (progress[id] = {b:0, due:0, l:0, s:0}); }
/* бокс поняття без створення запису */
export const boxOf = id => (progress[id]||{}).b || 0;

/* чотири стани, які бачить користувач */
export const stateOf = b => b===0?0 : b<=2?1 : b<=4?2 : 3;
export const STATE_NAMES = ["Nowe","Uczę się","Znam","Opanowane"];
