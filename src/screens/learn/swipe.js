/* Свайп картки й дві кнопки внизу — одне ціле: кнопки показують напрямок жесту */
import { session } from "../../engine/session.js";
import { noMotion } from "../../ui/motion.js";
import { noteFocus } from "./view.js";

const THRESHOLD = 78;      // px: коротший рух повертає картку на місце
const FLY_MS = 165;        // виліт картки
const DOUBLE_TAP_MS = 350; // вікно подвійного тапу після появи нової картки

export function armSwipe(onLeft, onRight){
  const card = document.getElementById("card");
  const aL = document.getElementById("actL"), aR = document.getElementById("actR");
  if(!card || !aL || !aR) return;
  aL.onclick = () => flyOut(card, -1, onLeft);
  aR.onclick = () => flyOut(card,  1, onRight);
  let x0 = 0, dx = 0, live = false;
  card.style.touchAction = "pan-y";
  card.addEventListener("pointerdown", ev => {
    if(card.dataset.fly || Date.now() < flyUntil) return;
    if(ev.target.closest("input, button, a")) return;
    x0 = ev.clientX; dx = 0; live = true;
    card.style.transition = "none";
    try { card.setPointerCapture(ev.pointerId); } catch(err){}
  });
  card.addEventListener("pointermove", ev => {
    if(!live) return;
    dx = ev.clientX - x0;
    card.style.transform = "translateX("+dx+"px) rotate("+(dx/45)+"deg)";
    aL.classList.toggle("arm", dx < -18);
    aR.classList.toggle("arm", dx >  18);
  });
  const end = () => {
    if(!live) return; live = false;
    card.style.transition = "transform .2s ease";
    if(dx <= -THRESHOLD) flyOut(card, -1, onLeft);
    else if(dx >= THRESHOLD) flyOut(card, 1, onRight);
    else { card.style.transform = ""; aL.classList.remove("arm"); aR.classList.remove("arm"); }
  };
  card.addEventListener("pointerup", end);
  card.addEventListener("pointercancel", end);
}

/* картка летить один раз: повторний тап під час вильоту ігноруємо, інакше
   бокс стрибав на +2, а наступна картка зараховувалась без показу.
   Прапорець живе на самій картці — нова картка = новий елемент.
   flyUntil накриває ще й наступну картку: на відборі вона має кнопки в тому
   самому місці, і другий тап подвійного тапу (з Reduce Motion — одразу,
   без анімації — через 165+ мс) влучав би в неї */
let flyUntil = 0;
function flyOut(card, dir, cb){
  noteFocus();                       // до вимкнення кнопок: після нього фокус уже на body
  if(card.dataset.fly || Date.now() < flyUntil) return;
  flyUntil = Date.now() + (noMotion.matches ? 0 : FLY_MS) + DOUBLE_TAP_MS;
  card.dataset.fly = "1";
  card.querySelectorAll("#actL, #actR").forEach(b => b.disabled = true);
  if(noMotion.matches){ cb(); return; }
  card.style.transition = "transform .19s ease, opacity .19s ease";
  card.style.transform = "translateX("+(dir*420)+"px) rotate("+(dir*11)+"deg)";
  card.style.opacity = "0";
  const started = session;           // ✕ під час вильоту закриває сесію — колбек уже не потрібен
  setTimeout(() => { if(session !== started) return; cb(); }, FLY_MS);
}
