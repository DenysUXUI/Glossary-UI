/* Пігулки категорій у липкій шапці: перехід до секції й підсвітка поточної (scroll-spy).
   Чому не якір: він стрибав миттєво зі статичним відступом, заголовок секції ховався
   ПІД пігулками, а миттєвий стрибок давав мерехтіння перемальовки на iOS Safari.
   Тому висота шапки міряється в CSS-змінну --mh, а перехід — це плавний scrollTo. */
import { CATS, DATA, ORDER } from "../../data/index.js";
import { noMotion } from "../../ui/motion.js";

const nav = document.getElementById("cats");
const masthead = document.getElementById("masthead");
const smooth = () => noMotion.matches ? "auto" : "smooth";

export function measureHead(){
  document.documentElement.style.setProperty("--mh", masthead.offsetHeight + "px");
}
const headOffset = () => masthead.offsetHeight + 12;

/* пігулки без секції (після пошуку) гасимо, щоб клік не вів у нікуди */
export function syncCats(){
  nav.querySelectorAll(".l-chip").forEach(a => {
    a.classList.toggle("l-off", !document.getElementById(a.dataset.sec));
  });
}

function goToCat(key){
  const sec = document.getElementById("s-" + key); if(!sec) return;
  const top = sec.getBoundingClientRect().top + window.pageYOffset - headOffset();
  try { window.scrollTo({top: Math.max(0, top), behavior: smooth()}); }
  catch(err){ window.scrollTo(0, Math.max(0, top)); }
  sec.classList.remove("l-jump");
  void sec.offsetWidth;              // рестарт анімації підсвітки
  sec.classList.add("l-jump");
  history.replaceState(null, "", "#s-" + key);
  markCat(key);
}

let current = null;
function markCat(key){
  if(key === current) return;        // scroll-spy кличе це щокадру — без зміни секції нічого не робимо
  current = key;
  const pill = nav.querySelector('.l-chip[data-sec="s-' + key + '"]');
  nav.querySelectorAll(".l-chip").forEach(a => a.classList.toggle("on", a === pill));
  if(!pill) return;
  const left = pill.offsetLeft - (nav.clientWidth - pill.offsetWidth) / 2;
  try { nav.scrollTo({left: Math.max(0, left), behavior: smooth()}); }
  catch(err){ nav.scrollLeft = Math.max(0, left); }
}

/* підсвічуємо пігулку тієї секції, яку зараз видно */
let tick = 0;
function spy(){
  if(tick) return;
  tick = requestAnimationFrame(() => {
    tick = 0;
    if(!document.getElementById("v-cat").classList.contains("on")) return;
    const line = headOffset() + 20;
    let cur = null;
    document.querySelectorAll("#out .l-sec").forEach(s => {
      if(s.getBoundingClientRect().top <= line) cur = s.id.slice(2);
    });
    if(cur) markCat(cur);
  });
}

export function initCategoryNav(){
  nav.innerHTML = ORDER.map(k=>`<a class="l-chip" href="#s-${k}" data-k="${k}" data-sec="s-${k}">${CATS[k][1]} <span>${DATA.filter(e => e.c === k).length}</span></a>`).join("");
  nav.addEventListener("click", ev => {
    const a = ev.target.closest(".l-chip"); if(!a) return;
    ev.preventDefault();
    goToCat(a.dataset.k);
  });
  measureHead();
  window.addEventListener("resize", measureHead);
  if(window.ResizeObserver) new ResizeObserver(measureHead).observe(masthead);
  window.addEventListener("scroll", spy, {passive: true});
}
