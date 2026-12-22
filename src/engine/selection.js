/* Вибір категорій для навчання. Каталогу не стосується.
   selection = null означає «усі». Якщо відмічено кожну — теж зводимо до null,
   щоб підпис і збережений стан не розходились. Ключ окремий від прогресу. */
import { ORDER } from "../data/index.js";

const KEY = "katalog-ui-cats";

export let selection = null;

export function loadSelection(){
  selection = null;
  try {
    const v = JSON.parse(localStorage.getItem(KEY));
    if(Array.isArray(v)){
      const k = v.filter(x => ORDER.includes(x));     // не CATS[x]: "constructor" теж «є»
      if(k.length && k.length < ORDER.length) selection = new Set(k);
    }
  } catch(err){}
}
function saveSelection(){
  try {
    if(selection) localStorage.setItem(KEY, JSON.stringify(ORDER.filter(k => selection.has(k))));
    else localStorage.removeItem(KEY);
  } catch(err){}
}

/* тап по категорії; "*" — «Wszystkie». Повертає false, якщо нічого не змінилось */
export function toggleCategory(k){
  if(k === "*") selection = null;
  else {
    const cur = new Set(selection || ORDER);
    if(cur.has(k)){
      if(cur.size === 1) return false;      // остання категорія — не даємо зняти
      cur.delete(k);
    } else cur.add(k);
    selection = cur.size === ORDER.length ? null : cur;
  }
  saveSelection();
  return true;
}

export const inSel = e => !selection || selection.has(e.c);
export const selKeys = () => selection ? ORDER.filter(k => selection.has(k)) : ORDER.slice();
