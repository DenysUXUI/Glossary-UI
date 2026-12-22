/* Пари кольорів, які справді зустрічаються на екрані: [що, на чому, мінімум, де].
   Мінімуми WCAG 2.2: 4.5 — текст, 3 — межі контролів та іконки.
   Новий колір тексту або новий фон під текстом = новий рядок тут. */
export const CONTRAST = [
  ["--text", "--bg", 4.5, "заголовки екранів"],
  ["--text", "--surface", 4.5, "текст на картці"],
  ["--text", "--surface-sunken", 4.5, "приклад фрази"],
  ["--text", "--accent-soft", 4.5, "назва секції під час підсвітки"],
  ["--text-2", "--bg", 4.5, "підзаголовок, підпис групи"],
  ["--text-2", "--surface", 4.5, "підпис рядка, таб-бар"],
  ["--text-2", "--surface-sunken", 4.5, "«Wszystkie», підпис прикладу"],
  ["--text-2", "--surface-muted", 4.5, "тег, перемикач мови, вимкнена кнопка"],
  ["--text-2", "--accent-soft", 4.5, "українська назва секції під час підсвітки"],
  ["--text-3", "--surface", 4.5, "підказка в полі"],
  ["--accent", "--bg", 4.5, "надзаголовок екрана"],
  ["--accent", "--surface", 4.5, "число в рядку, «Podpowiedz literę»"],
  ["--accent", "--surface-sunken", 4.5, "число в рядку під натиском"],
  ["--accent", "--accent-soft", 4.5, "PL термін, тег accent"],
  ["--accent", "--accent-soft-hover", 4.5, "PL термін під натиском"],
  ["--on-accent", "--accent", 4.5, "головна кнопка"],
  ["--on-accent", "--accent-hover", 4.5, "головна кнопка під натиском"],
  ["--on-accent", "--danger", 4.5, "права дія під час свайпу"],
  ["--code", "--bg", 4.5, "номер секції"],
  ["--code", "--surface", 4.5, "код запису"],
  ["--code", "--surface-sunken", 4.5, "номер у рядку під натиском"],
  ["--code", "--accent-soft", 4.5, "номер секції під час підсвітки"],
  ["--danger", "--surface", 4.5, "«Zresetuj», лічильник помилок"],
  ["--danger-text", "--surface", 4.5, "«Nie tym razem»"],
  ["--danger-text", "--danger-soft", 4.5, "хибна відповідь у полі"],
  ["--success-text", "--surface", 4.5, "«Tak, dobrze»"],
  ["--success-text", "--accent-soft", 4.5, "правильна відповідь у полі"],
  ["--warn", "--warn-soft", 4.5, "текст банера"],
  ["--warn-strong", "--warn-soft", 4.5, "заголовок банера"],
  ["--lv-1", "--surface", 4.5, "число «Uczę się»"],
  ["--lv-2", "--surface", 4.5, "число «Znam»"],
  ["--lv-3", "--surface", 4.5, "число «Opanowane»"],
  ["--surface", "--text", 4.5, "тост"],
  ["--border-strong", "--surface", 3, "межа поля й чекбокса"]
];

/* контраст двох hex: 1 — однакові, 21 — чорне на білому */
const luminance = hex => hex.slice(1).match(/../g).map(x => parseInt(x, 16) / 255)
  .map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4)
  .reduce((sum, v, i) => sum + v * [.2126, .7152, .0722][i], 0);
export function ratio(a, b){
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + .05) / (y + .05);
}
