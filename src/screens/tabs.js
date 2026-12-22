/* Таб-бар: Ćwicz · Katalog · Postęp */
import { session } from "../engine/session.js";
import { renderCatalog } from "./catalog/catalog.js";
import { measureHead } from "./catalog/category-nav.js";
import { go } from "./nav.js";
import { renderProgress } from "./progress.js";

const VIEWS = {learn:"v-learn", cat:"v-cat", prog:"v-prog"};
const tabs = [].slice.call(document.querySelectorAll(".l-tabbar button"));

function openTab(b){
  tabs.forEach(x => {
    const on = x === b;
    x.classList.toggle("on", on);
    if(on) x.setAttribute("aria-current", "page"); else x.removeAttribute("aria-current");
  });
  Object.values(VIEWS).forEach(id => document.getElementById(id).classList.remove("on"));
  document.getElementById(VIEWS[b.dataset.v]).classList.add("on");
  document.body.dataset.view = b.dataset.v;     // шапку каталогу показує CSS: body[data-view="cat"]
  if(b.dataset.v==="cat") renderCatalog();
  if(b.dataset.v==="prog") renderProgress();
  if(b.dataset.v==="learn" && !session) go.start();
  window.scrollTo(0,0);
  measureHead();   // висота шапки міняється: пошук і пігулки є лише в «Каталозі»
}

export function initTabs(){ tabs.forEach(b => b.onclick = () => openTab(b)); }
