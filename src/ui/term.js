/* PL термін — компонент .l-pl: показує переклад, тап копіює його в буфер */
import { esc } from "../lib/text.js";

export function termHTML(e){
  const t = esc(e.pl).replace(/"/g,"&quot;");
  return `<button class="l-pl" lang="pl" data-copy="${t}" aria-label="PL ${t}, skopiuj"><span class="l-pl-tag">PL</span><b>${esc(e.pl)}</b></button>`;
}

export function initTermCopy(){
  const toast = document.getElementById("copied"); let hide;
  document.addEventListener("click", ev => {
    const btn = ev.target.closest && ev.target.closest(".l-pl"); if(!btn) return;
    const txt = btn.dataset.copy;
    const show = msg => { toast.textContent = msg; toast.classList.add("on");
      clearTimeout(hide); hide = setTimeout(() => toast.classList.remove("on"), 1400); };
    const done = () => show("skopiowano: " + txt), fail = () => show("nie skopiowano");
    if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, fail);
    else {
      /* fixed — інакше iOS стрибає до textarea внизу сторінки */
      const a = document.createElement("textarea"); a.value = txt; a.setAttribute("readonly", "");
      a.style.cssText = "position:fixed;top:0;left:0;opacity:0";
      document.body.appendChild(a); a.select(); a.setSelectionRange(0, txt.length);
      let ok = false; try{ ok = document.execCommand("copy"); }catch(e){}
      document.body.removeChild(a); ok ? done() : fail();
    }
  });
}
