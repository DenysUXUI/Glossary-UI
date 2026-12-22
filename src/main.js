/* Старт застосунку: читає збережене, вішає обробники, показує перший екран.
   Напрямок залежностей: lib ← data ← engine ← ui ← screens ← main. Назад не імпортуємо. */
import { loadProgress, storeBad, whenStoreFails } from "./engine/progress.js";
import { loadSelection } from "./engine/selection.js";
import { initSearch, renderCatalog } from "./screens/catalog/catalog.js";
import { initCategoryNav } from "./screens/catalog/category-nav.js";
import "./screens/learn/index.js";
import { go } from "./screens/nav.js";
import { initTabs } from "./screens/tabs.js";
import { initLanguage } from "./ui/language.js";
import { showStoreWarning } from "./ui/store-warning.js";
import { initTermCopy } from "./ui/term.js";

whenStoreFails(showStoreWarning);
loadSelection();
loadProgress();
if(storeBad) showStoreWarning();

initLanguage();
initTermCopy();
initCategoryNav();
initSearch();
initTabs();

go.start();
renderCatalog();

/* дійшли до кінця: index.html більше не чекає й не покаже «Aplikacja się nie wczytała» */
document.body.dataset.started = "1";
document.getElementById("loadfail").hidden = true;
