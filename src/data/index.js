/* Уміст глосарія: збирає записи категорій і готує пошук. Правила для записів — docs/content.md */
import { norm, plain } from "../lib/text.js";
import actions from "./entries/a-actions.js";
import inputs from "./entries/b-inputs.js";
import selection from "./entries/c-selection.js";
import navigation from "./entries/d-navigation.js";
import containers from "./entries/e-containers.js";
import overlays from "./entries/f-overlays.js";
import feedback from "./entries/g-feedback.js";
import content from "./entries/h-content.js";
import ecommerce from "./entries/i-ecommerce.js";
import states from "./entries/j-states.js";
import spacing from "./entries/k-spacing.js";
import typography from "./entries/l-typography.js";

export { CATS, ORDER } from "./categories.js";
export { PAIRS } from "./pairs.js";

export const DATA = [].concat(
  actions, inputs, selection, navigation, containers, overlays,
  feedback, content, ecommerce, states, spacing, typography);

DATA.forEach(e => {
  e.id = e.c+"-"+e.n;
  const texts = [].concat(e.ua, e.note, Object.values(e.o||{}), Object.values(e.nt||{}), Object.values(e.ex||{}));
  e.hay = norm([e.en, e.alt, e.pl].concat(texts.map(plain), e.id).join(" "));   // «swiatlo» знаходить «światło»
});

export const BY_ID = {};
DATA.forEach(e => BY_ID[e.id] = e);
