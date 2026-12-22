/* Нові поняття, фаза 1 — відбір: «Już to znam» ліворуч, «Chcę się tego nauczyć» праворуч */
import { pickKnown, pickLearn, session } from "../../engine/session.js";
import { actionsHTML, promptHTML, stageHTML } from "../../ui/components.js";
import { go } from "../nav.js";
import { armSwipe } from "./swipe.js";
import { mountCard } from "./view.js";

export function renderPickCard(){
  const e = session.pool[session.p];
  mountCard({label:"Wybór pojęć", meta:"wybrano " + session.items.length + "/" + session.target, done:session.items.length, body:`
    ${stageHTML(e)}
    ${promptHTML(e.en, e.alt)}
    <div class="l-hint">Znasz już to pojęcie?</div>
    ${actionsHTML("Już to znam", "Chcę się tego nauczyć")}`});
  armSwipe(
    () => { pickKnown(e); session.p++; go.card(); },
    () => { pickLearn(e); session.items.push(e); session.p++; go.card(); }
  );
}
