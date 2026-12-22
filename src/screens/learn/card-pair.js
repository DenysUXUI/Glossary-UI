/* «Co jest co?»: одна назва, 2–3 схожі демо. Прогрес не пише */
import { BY_ID } from "../../data/index.js";
import { shuffle } from "../../engine/queues.js";
import { session } from "../../engine/session.js";
import { nextHTML, optionHTML, pairBarHTML, promptHTML, tagHTML, verdict } from "../../ui/components.js";
import { langHTML } from "../../ui/language.js";
import { go } from "../nav.js";
import { focusTo, mountCard, view } from "./view.js";

export function renderPairCard(){
  const set = session.sets[session.i].map(id => BY_ID[id]);
  const e = set[Math.random()*set.length|0];
  const opts = shuffle(set.slice());
  mountCard({label:"Co jest co?", meta:"bez wpływu na postęp", done:session.i, body:`
    ${promptHTML(e.en, e.pl, "pl")}
    ${pairBarHTML()}
    <div class="l-opts">${opts.map((o, i) => optionHTML(o, i)).join("")}</div>
    <div class="l-next" id="nxbox"></div>`});
  const nodes = [].slice.call(view.querySelectorAll(".l-optdemo"));
  nodes.forEach(n => n.querySelector(".l-optpick").onclick = () => {
    const ok = n.dataset.id === e.id;
    ok ? session.right++ : session.wrong++;
    view.querySelector(".l-opts").classList.add("l-answered");
    /* Кнопку вибору змінює підпис: без неї читач екрана дійде до нього. Демо не чіпаємо, інакше його анімація почалась би спочатку */
    nodes.forEach((x, i) => {
      const box = document.createElement("div");
      box.innerHTML = optionHTML(opts[i], i,
        x.dataset.id === e.id ? {state:"ok", tag:tagHTML("✓ Poprawny", "accent")}
        : x === n ? {state:"no", tag:tagHTML("✗ Twój wybór", "danger")} : {state:"", tag:""});
      x.className = box.firstElementChild.className;
      x.querySelector(".l-optpick").replaceWith(box.querySelector(".l-optcap"));
    });
    const fbk = document.getElementById("fbk"), {cls, text} = verdict(ok);
    fbk.className = cls;
    fbk.textContent = text;
    fbk.insertAdjacentHTML("afterend", langHTML());
    document.getElementById("nxbox").innerHTML = nextHTML();
    const next = document.getElementById("nx");
    next.onclick = () => { session.i++; go.card(); };
    focusTo(next);
  });
}
