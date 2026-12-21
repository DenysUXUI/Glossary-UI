/* Нові поняття, фаза 1 — відбір: «Już to znam» ліворуч, «Chcę się tego nauczyć» праворуч */
import { pickKnown, pickLearn, session } from "../../engine/session.js";
import { actionsHTML, promptHTML } from "../../ui/components.js";
import { uniq } from "../../ui/demo.js";
import { go } from "../nav.js";
import { armSwipe } from "./swipe.js";
import { mountCard } from "./view.js";

export function renderPickCard(){
  const e = session.pool[session.p];
  mountCard({label:"Wybór pojęć", meta:"wybrano " + session.items.length + "/" + session.target, done:session.items.length, body:`
    <div class="l-stage" inert>${uniq(e.d, "-q")}</div>
    ${promptHTML(e)}
    <div class="l-hint">Znasz już to pojęcie?</div>
    ${actionsHTML("Już to znam", "Chcę się tego nauczyć")}`});
  armSwipe(
    () => { pickKnown(e); session.p++; go.card(); },
    () => { pickLearn(e); session.items.push(e); session.p++; go.card(); }
  );
}
