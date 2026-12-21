/* Поточна картка сесії: вирішує, що показати далі */
import { pickingOver, session, startLearning } from "../../engine/session.js";
import { go } from "../nav.js";
import { renderLearnCard } from "./card-learn.js";
import { renderPairCard } from "./card-pair.js";
import { renderPickCard } from "./card-pick.js";
import { noteFocus, restoreFocus } from "./view.js";

function renderCurrent(){
  if(session.mode === "pair") return session.i < session.sets.length ? renderPairCard() : go.done();
  if(session.phase === "pick"){
    if(!pickingOver()) return renderPickCard();
    if(!session.items.length) return go.done();     // усе «вже знаю» — вчити нічого
    startLearning();
  }
  return session.i < session.items.length ? renderLearnCard(session.items[session.i]) : go.done();
}

export function renderCard(){
  noteFocus();
  window.scrollTo(0, 0);            // довге розкриття могло бути прокручене
  renderCurrent();
  restoreFocus();
}
