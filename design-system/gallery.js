/* Жива галерея: токени з tokens.css, правила з DESIGN.md, компоненти з src/ui/components.js.
   Нічого не дублює: змінилось джерело — змінилась сторінка. */
import { esc } from "../src/lib/text.js";
import { fixDemos, uniq } from "../src/ui/demo.js";
import { initLanguage } from "../src/ui/language.js";
import { initTermCopy } from "../src/ui/term.js";
import { CONTRAST, ratio } from "./contrast.js";
import { pick, readDesign, readTokens } from "./read.js";
import { stories } from "./stories.js";

const load = async path => {
  const r = await fetch(path, {cache:"no-cache"});      // щоразу перепитує сервер: правила й токени мають бути свіжі
  if(!r.ok) throw new Error(`${path}: ${r.status}`);
  return r.text();
};
const [css, md, page] = await Promise.all(["../src/styles/tokens.css", "../DESIGN.md", "../index.html"].map(load));
const tokens = readTokens(css), design = readDesign(md), groups = stories(page);
const main = document.getElementById("main");

/* Markdown, яким написано DESIGN.md: абзаци, списки, **жирний**, `код` */
const inline = t => esc(t).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
const markdown = text => text.split(/\n\n+/).filter(p => p && p[0] !== "|").map(p => /^- /.test(p)
  ? `<ul class="g-text">${p.split(/\n(?=- )/).map(li => `<li>${inline(li.slice(2))}</li>`).join("")}</ul>`
  : `<p class="g-text">${inline(p)}</p>`).join("");

/* ---------- токени ---------- */
const LOOK = [   // [назва токена, як показати]
  [/^--(sans|mono)/, t => `<span class="g-look" style="font-family:var(${t.name});font-size:var(--fs-title)">Aą</span>`],
  [/^--fs-/, t => `<span class="g-look" style="font-size:var(${t.name});font-weight:600">Aą</span>`],
  [/^--sp-/, t => `<span class="g-look"><span class="g-box" style="width:var(${t.name});height:var(${t.name})"></span></span>`],
  [/^--r-/, t => `<span class="g-look g-box" style="border-radius:var(${t.name})"></span>`],
  [/^--sh-/, t => `<span class="g-look g-plate" style="box-shadow:var(${t.name})"></span>`],
  [/^/, t => t.value[0] === "#" ? `<span class="g-look g-swatch" style="background:var(${t.name})"></span>` : ""]
];
const tokenHTML = t => `<div class="g-token">${LOOK.find(([re]) => re.test(t.name))[1](t)}
  <span><code>${t.name}</code> ${/^--(sh-|sans|mono)/.test(t.name) ? "" : esc(t.value)}<small>${esc(t.note)}</small></span></div>`;
const tokenGroups = [...new Set(tokens.map(t => t.group))].map((title, i) => ({id:"t" + i, title:title[0].toUpperCase() + title.slice(1),
  html:`<div class="g-tokens">${tokens.filter(t => t.group === title).map(tokenHTML).join("")}</div>`}));

const hex = Object.fromEntries(tokens.map(t => [t.name, t.value]));
tokenGroups.push({id:"contrast", title:"Контраст", html:`<table class="g-pairs"><tr><th>Зразок</th><th>Текст і фон</th><th>Де</th><th>Норма</th></tr>${CONTRAST.map(([fg, bg, min, where]) => {
  const r = ratio(hex[fg], hex[bg]);
  return `<tr><td><span class="g-aa" style="color:var(${fg});background:var(${bg})">Aą ${r.toFixed(1)}</span></td>
    <td><code>${fg}</code> на <code>${bg}</code></td><td>${esc(where)}</td><td>${r >= min ? "✓" : "✗"} мінімум ${min}</td></tr>`;
}).join("")}</table>`});

/* ---------- компоненти ---------- */
let n = 0;      // демо й форми мають id: у кожному прикладі він свій
const example = html => uniq(html, "-g" + n++).replace(' role="alert"', "");      // показаний банер — зразок, читач екрана не має оголошувати його як тривогу
const stateHTML = st => `<div class="g-state"><span class="g-name">${esc(st.name)}</span><div lang="pl" data-add="${esc(st.add)}" data-to="${esc(st.to).replace(/"/g, "&quot;")}">${example(st.html)}</div></div>`;
const itemHTML = ({cls, wide, states}) => {
  const doc = design.components[cls];
  return `<section class="g-item" id="${cls}"><h3>${esc(doc.title)} <code>.${cls}</code></h3>${markdown(doc.text)}
    <div class="g-states${wide ? " g-states--wide" : ""}">${states.map(stateHTML).join("")}</div></section>`;
};

main.innerHTML = `${design.rules.map((r, i) => r.title === "Components" ? "" : `<section class="g-item" id="r${i}"><h2>${esc(r.title)}</h2>${markdown(r.text)}</section>`).join("")}
  <h2>Токени</h2>${tokenGroups.map(g => `<section class="g-item" id="${g.id}"><h3>${esc(g.title)}</h3>${g.html}</section>`).join("")}
  ${groups.map(g => `<h2>${g.title}</h2>${g.items.map(itemHTML).join("")}`).join("")}`;

const link = (id, title) => `<a href="#${id}">${esc(title)}</a>`;
document.getElementById("nav").innerHTML = `<b>Правила</b>${design.rules.map((r, i) => r.title === "Components" ? "" : link("r" + i, r.title)).join("")}
  <b>Токени</b>${tokenGroups.map(g => link(g.id, g.title)).join("")}
  ${groups.map(g => `<b>${g.title}</b>${g.items.map(i => link(i.cls, design.components[i.cls].title)).join("")}`).join("")}`;

/* стан, який у застосунку вмикає користувач, додаємо класом */
main.querySelectorAll("[data-add]:not([data-add=''])").forEach(box =>
  (box.dataset.to ? box.querySelector(box.dataset.to) : box.firstElementChild).classList.add(box.dataset.add));

/* Наведення, натиск і фокус на сторінці не зупиниш, тому кожне правило стану повторюємо для класу:
   .l-btn:hover → .l-btn.is-hover */
const exposed = [];
const walk = rules => [...rules].forEach(r => {
  if(r.styleSheet) walk(r.styleSheet.cssRules);
  else if(r.media) { if(/hover:\s*hover/.test(r.conditionText)) walk(r.cssRules); }
  else if(/:(hover|active|focus)/.test(r.selectorText || ""))
    exposed.push(r.cssText.replace(/:focus-visible|:focus/g, ".is-focus").replace(/:(hover|active)/g, ".is-$1"));
});
[...document.styleSheets].filter(x => !x.href || x.href.startsWith(location.origin)).forEach(x => walk(x.cssRules));
document.head.append(Object.assign(document.createElement("style"), {textContent:exposed.join("\n")}));

/* перемикач мови й копіювання терміна працюють як у застосунку */
document.body.insertAdjacentHTML("beforeend", pick(page, ".l-toast"));
initLanguage(); initTermCopy(); fixDemos(main);
if(location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
document.body.dataset.ready = "1";
