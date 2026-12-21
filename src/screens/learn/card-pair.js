/* «Co jest co?»: одна назва, 2–3 схожі демо. Прогрес не пише */
import { BY_ID } from "../../data/index.js";
import { shuffle } from "../../engine/queues.js";
import { session } from "../../engine/session.js";
import { esc } from "../../lib/text.js";
import { nextHTML, optionCaptionHTML } from "../../ui/components.js";
import { uniq } from "../../ui/demo.js";
import { langHTML } from "../../ui/language.js";
import { go } from "../nav.js";
import { focusTo, mountCard, view } from "./view.js";

export function renderPairCard(){
  const set = session.sets[session.i].map(id => BY_ID[id]);
  const e = set[Math.random()*set.length|0];
  const opts = shuffle(set.slice());
  mountCard({label:"Co jest co?", meta:"bez wpływu na postęp", done:session.i, body:`
    <div class="l-prompt"><div class="l-big" lang="en">${esc(e.en)}</div>
      <div class="l-alt" lang="pl">${esc(e.pl)}</div></div>
    <div class="l-pairbar"><p class="l-hint" id="fbk" role="status">Który to? Te pojęcia najłatwiej pomylić.</p></div>
    <div class="l-opts">${opts.map((o,i)=>`<div class="l-optdemo" data-id="${o.id}"><div class="l-optview"><div class="l-optinner" inert>${uniq(o.d, "-o" + i)}</div></div><button type="button" class="l-optpick" aria-label="Wariant ${i+1}"></button></div>`).join("")}</div>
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
        right ? `<span class="l-tag l-tag--accent">✓ Poprawny</span>`
        : x === n ? `<span class="l-tag l-tag--danger">✗ Twój wybór</span>` : ""));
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
