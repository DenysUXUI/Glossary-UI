/* Робота з текстом: звірка, пошук, екранування, множина. Без DOM і без стану. */

const DIACRITICS = {"ą":"a","ć":"c","ę":"e","ł":"l","ń":"n","ó":"o","ś":"s","ź":"z","ż":"z"};

/* Одна функція для звірки відповіді й для пошуку: регістр, польська діакритика, пробіли.
   NFC — бо macOS і вставлений текст дають «s + ´» замість «ś»;
   пробіли навколо «/» необов'язкові; кінцеву крапку знімаємо після trim,
   бо iOS ставить пробіл після крапки. */
export const norm = s => String(s||"").toLowerCase().normalize("NFC")
  .replace(/[ąćęłńóśźż]/g, c => DIACRITICS[c])
  .replace(/[’ʼ`]/g, "'")                  // iOS ставить ’ замість ' — «з’являється» = «з'являється»
  .replace(/\s*\/\s*/g, " / ")
  .replace(/\s+/g, " ").trim()
  .replace(/[.,;:!?]+$/, "").trim();

/* текст без HTML-тегів */
export const strip = s => (s||"").replace(/<[^>]*>/g,"");

/* HTML запису → те, що бачить людина: без тегів, звичайні символи замість &nbsp; &lt; &gt; &amp; */
export const plain = s => strip(s).replace(/&nbsp;|&#160;/g," ").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&");

/* звичайний рядок → безпечний для вставки в HTML */
export const esc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");

/* польська множина: 1 pojęcie · 2–4, 22–24 pojęcia · 5–21, 25 pojęć */
export function plural(n, one, few, many){
  if(n === 1) return one;
  const d = n % 10, h = n % 100;
  return d >= 2 && d <= 4 && (h < 12 || h > 14) ? few : many;
}
