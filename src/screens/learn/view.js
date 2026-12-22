/* Місце, де малюються всі екрани «Ćwicz»: каркас картки й фокус усередині нього */
import { endSession, session } from "../../engine/session.js";
import { cardHTML } from "../../ui/components.js";
import { fixDemos } from "../../ui/demo.js";
import { go } from "../nav.js";

export const view = document.getElementById("v-learn");

/* картка з рядком сесії: малює, оживляє демо, вішає ✕ */
export function mountCard({label, meta, done, body}){
  view.innerHTML = cardHTML({label, meta, done, target:session.target, body});
  fixDemos(view);
  document.getElementById("quit").onclick = () => { endSession(); go.start(); };
}

/* Екран перемальовується через innerHTML — без цього фокус падав би на body.
   refocus = «фокус був усередині навчання»: після перемальовки повертаємо його */
let refocus = false;
export const noteFocus = () => { refocus = refocus || view.contains(document.activeElement); };
export const focusTo = el => { if(el) el.focus({preventScroll:true}); };

/* на заголовок нового екрана, а на «Gotowe» — на «Jeszcze…» */
export function restoreFocus(){
  if(!refocus) return;
  refocus = false;
  const h = view.querySelector("h1");
  if(h) h.tabIndex = -1;
  focusTo(document.getElementById("again") || h);
}
