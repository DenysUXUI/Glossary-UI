/* «Co jest co?»: одна назва, 2–3 схожі демо. Прогрес не пише */
import { BY_ID } from "../../data/index.js";
import { shuffle } from "../../engine/queues.js";
import { session } from "../../engine/session.js";
import { nextHTML, optionCaptionHTML, optionHTML, promptHTML, tagHTML } from "../../ui/components.js";
import { langHTML } from "../../ui/language.js";
import { go } from "../nav.js";
import { focusTo, mountCard, view } from "./view.js";

export function renderPairCard(){
  const set = session.sets[session.i].map(id => BY_ID[id]);
  const e = set[Math.random()*set.length|0];
  const opts = shuffle(set.slice());
  mountCard({label:"Co jest co?", meta:"bez wpływu na postęp", done:session.i, body:`
    ${promptHTML(e.en, e.pl, "pl")}
    <div class="l-pairbar"><p class="l-hint" id="fbk" role="status">Który to? Te pojęcia najłatwiej pomylić.</p></div>
    <div class="l-opts">${opts.map(optionHTML).join("")}</div>
    <div class="l-next" id="nxbox"></div>`});
  const nodes = [].slice.call(view.querySelectorAll(".l-optdemo"));
  nodes.forEach(n => n.querySelector(".l-optpick").onclick = () => {
    const ok = n.dataset.id === e.id;
    ok ? session.right++ : session.wrong++;
    view.querySelector(".l-opts").classList.add("l-answered");
    nodes.forEach((x, i) => {
      const right = x.dataset.id === e.id;
      if(right) x.classList.add("ok"); else if(x === n) x.classList.add("no");
      /* кнопка вибору більше не потрібна: без неї читач екрана дійде до підпису */
      x.querySelector(".l-optpick").remove();
      x.insertAdjacentHTML("beforeend", optionCaptionHTML(opts[i],
        right ? tagHTML("✓ Poprawny", "accent")
        : x === n ? tagHTML("✗ Twój wybór", "danger") : ""));
    });
    const fbk = document.getElementById("fbk");
    fbk.className = "l-verdict " + (ok ? "ok" : "no");
    fbk.textContent = ok ? "✓ Tak, dobrze" : "✗ Nie tym razem";
    fbk.insertAdjacentHTML("afterend", langHTML());
    document.getElementById("nxbox").innerHTML = nextHTML();
    const next = document.getElementById("nx");
    next.onclick = () => { session.i++; go.card(); };
    focusTo(next);
  });
}
