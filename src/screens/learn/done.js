/* Екран «Gotowe»: підсумок сесії */
import { endSession, session, startNew, startPair, startRev } from "../../engine/session.js";
import { plural } from "../../lib/text.js";
import { ICON } from "../../ui/icons.js";
import { go } from "../nav.js";
import { view } from "./view.js";

const AGAIN = {
  new:  ["Jeszcze pięć pojęć", startNew],
  rev:  ["Jeszcze jedna powtórka", startRev],
  pair: ["Jeszcze raz", startPair]
};

export function renderDone(){
  const seen = session.right + session.wrong;
  const acc = seen ? Math.round(session.right/seen*100) : 100;
  const [label, start] = AGAIN[session.mode];
  endSession();          // сесію закінчено: повернення на вкладку Ćwicz покаже старт, не «Gotowe»
  view.innerHTML = `<div class="l-done">
     <div class="l-done-ico">${ICON.check}</div>
     <div class="l-big">Gotowe</div>
     <p>${seen ? seen + " " + plural(seen,"karta","karty","kart") + " · " + acc + "% trafnych" : "Nic do zrobienia"}</p>
     <button class="l-btn l-btn--primary l-btn--block" id="again">${label}</button>
     <button class="l-btn l-btn--secondary l-btn--block" id="back">Wróć</button>
   </div>`;
  document.getElementById("again").onclick = () => { start(); go.card(); };
  document.getElementById("back").onclick = go.start;
}
