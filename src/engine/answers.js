/* Перевірка набраної відповіді.
   62 зі 160 термінів мають польську діакритику, 10 — це перелік через / або vs.
   Тому звіряємо нормалізовано (norm), а перелік зараховуємо за будь-яким фрагментом. */
import { norm } from "../lib/text.js";

export const TRIES = 3;

export function accepted(e){
  return e.pl.split(/\s*\/\s*|\s+vs\s+/i).map(norm).filter(Boolean).concat(norm(e.pl));
}
export const checkTyped = (e, v) => { const t = norm(v); return !!t && accepted(e).indexOf(t) > -1; };

/* Підказав половину відповіді чи більше — не зараховуємо (рішення D5):
   у нових картка йде в кінець сесії, у Powtórce — знову з рівня 1 */
export const hintedTooMuch = (hinted, typed) => hinted > 0 && hinted >= Math.ceil(norm(typed).length / 2);
