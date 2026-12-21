/* Карта екранів «Ćwicz»:
   start → picker → start
   start → card (відбір → вивчення · повторення · розрізнення) → done → card або start
   ✕ у картці → start. Опис кроків — docs/flows/learn.md */
import { go } from "../nav.js";
import { renderCard } from "./card.js";
import { renderDone } from "./done.js";
import { renderPicker } from "./picker.js";
import { renderStart } from "./start.js";

Object.assign(go, {start:renderStart, picker:renderPicker, card:renderCard, done:renderDone});
