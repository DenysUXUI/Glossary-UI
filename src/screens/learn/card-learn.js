/* Нові поняття, фаза 2, і Powtórka: питання → «Pokaż» (око) або «Napisz» (клавіатура) → оцінка */
import { checkTyped, hintedTooMuch, TRIES } from "../../engine/answers.js";
import { recordOf } from "../../engine/progress.js";
import { finishCard, session } from "../../engine/session.js";
import { norm } from "../../lib/text.js";
import { actionsHTML, nextHTML, promptHTML, revealHTML } from "../../ui/components.js";
import { uniq } from "../../ui/demo.js";
import { ICON } from "../../ui/icons.js";
import { go } from "../nav.js";
import { armSwipe } from "./swipe.js";
import { focusTo, mountCard } from "./view.js";

const byId = id => document.getElementById(id);
const answer = (e, ok) => { finishCard(e, ok); go.card(); };

export function renderLearnCard(e){
  const box = recordOf(e.id).b;
  const isRev = session.mode === "rev";
  mountCard({label: isRev ? "Powtórka" : "Nowe pojęcie", meta: isRev ? (box + ". powtórka") : ("poziom " + box + "/5"), done:session.done, body:`
    <div class="l-stage" inert>${uniq(e.d, "-q")}</div>
    ${promptHTML(e)}
    <div class="l-hint">Powiedz po polsku — potem sprawdź się.</div>
    <div class="l-ways" id="ways">
      <button class="l-btn l-btn--secondary l-way" id="w-eye">${ICON.eye}<span>Pokaż</span></button>
      <button class="l-btn l-btn--secondary l-way" id="w-kbd">${ICON.kbd}<span>Napisz</span></button>
    </div>`});
  byId("w-eye").onclick = () => reveal(e, null);
  byId("w-kbd").onclick = () => typeMode(e);
}

/* Розкрити картку. forced = null — користувач оцінює себе сам; true / false — оцінила клавіатура */
function reveal(e, forced){
  const isRev = session.mode === "rev";
  const ways = byId("ways");
  const html = revealHTML(e) + (forced === null
    ? actionsHTML(isRev ? "Pamiętam" : "Zapamiętałem, odłóż", isRev ? "Nie pamiętam" : "Pokazuj dalej")
    : `<div class="l-next">${nextHTML()}</div>`);
  if(ways) ways.outerHTML = html; else byId("card").insertAdjacentHTML("beforeend", html);
  if(forced === null){
    armSwipe(() => answer(e, true), () => answer(e, false));
    /* фокус на розкриття, не на «Pamiętam»: з фокусом на кнопці Space,
       яким гортають сторінку, мовчки оцінював картку */
    const box = document.querySelector("#card .l-reveal");
    if(box){ box.tabIndex = -1; focusTo(box); }
  } else {
    byId("nx").onclick = () => answer(e, forced);
    focusTo(byId("nx"));
  }
}

/* Написати відповідь: три спроби, підказка по літері */
function typeMode(e){
  let left = TRIES, hinted = 0, shake = 0;
  byId("ways").outerHTML = `
    <div class="l-type">
      <input id="ans" class="l-field" type="text" inputmode="text" autocomplete="off" autocapitalize="off"
             autocorrect="off" spellcheck="false" placeholder="Wpisz polski termin…" aria-label="Polski termin">
      <button class="l-btn l-btn--primary l-check" id="chk" aria-label="Sprawdź">${ICON.check}</button>
    </div>
    <div class="l-typemeta">
      <button class="l-hintbtn" id="hint">Podpowiedz literę</button>
      <span id="tries" role="status">Pozostało prób: ${left}</span>
    </div>
    <div class="l-hint l-hint--end">Ogonki nieobowiązkowe — <b>swiatlo</b> zaliczy się tak samo.</div>`;
  const inp = byId("ans"), check = byId("chk"), hint = byId("hint"), tries = byId("tries");
  inp.focus();

  /* look — як показати поле (ok / no), counts — чи зараховувати картку */
  const close = (look, counts) => {
    clearTimeout(shake);
    inp.classList.toggle("no", look === "no"); inp.classList.toggle("ok", look === "ok");
    inp.disabled = check.disabled = hint.disabled = true;
    reveal(e, counts);
  };
  const tryIt = () => {
    if(inp.disabled || !norm(inp.value)) return;   // порожня відповідь спробу не забирає
    if(checkTyped(e, inp.value)){
      if(!hintedTooMuch(hinted, inp.value)) return close("ok", true);
      tries.textContent = "Z podpowiedzią — wrócimy do tego";
      return close("ok", false);
    }
    left--;
    tries.textContent = "Pozostało prób: " + left;
    if(left <= 0){ inp.value = e.pl; return close("no", false); }   // червоний стан на останній спробі лишається
    inp.classList.add("no");
    clearTimeout(shake); shake = setTimeout(() => inp.classList.remove("no"), 450);
  };
  check.onclick = tryIt;
  inp.addEventListener("keydown", ev => {
    if(ev.key !== "Enter" || ev.isComposing || ev.keyCode === 229) return;   // Enter у середині набору IME
    ev.preventDefault(); tryIt();
  });
  hint.onclick = () => {
    hinted++;
    inp.value = e.pl.slice(0, hinted);
    inp.focus();
    if(hinted >= e.pl.length) hint.disabled = true;
  };
}
