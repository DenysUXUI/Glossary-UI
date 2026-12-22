# 43 нові записи: що саме пишемо в поле `pl`

Рішення прийнято в жовтні 2026 за таблицями з [terms-sources/](terms-sources/README.md). Робимо у фазі 3 [плану](../plan.md), формат запису — [content.md](../content.md).
Коли всі записи з'являться в `src/data/entries/`, цей файл іде в архів.

- Колонка `pe`: 1 означає, що офіційного польського терміна немає і в командах кажуть англійською. На картці буде тег «EN».
- ⚠️ означає, що джерело одне або джерела розходяться. Таке застереження пишемо в `note`.
- Значення й приклади токенів беремо з `terms-sources/*-en.md`, польську з `terms-sources/*-pl.md`. Короткий переказ і посилання для кожного терміна — [terms.md](terms.md).

| ID | EN | `pl` | `pe` | У `note` |
|---|---|---|---|---|
| L-17 | Text style | styl tekstu | | ⚠️ лише LibreOffice |
| L-18 | Heading (H1–H6) | nagłówek | | |
| L-19 | Headline | headline | 1 | три значення: Apple / M3 / M2 |
| L-20 | Title | tytuł | | роль Title ніхто не локалізує |
| L-21 | Body | treść tekstu / treść | | |
| L-22 | Label (type role) | etykieta | | ⚠️ лише VS Code; збіг з B-03 |
| L-23 | Caption | podpis | | роль Caption ніхто не локалізує |
| L-24 | Overline | overline | 1 | «nadkreślenie» — лише лінія над текстом |
| L-25 | Sentence case | jak w zdaniu | | ⚠️ лише LibreOffice |
| L-26 | Title case | jak w nazwach własnych | | ⚠️ польську орфографію заголовків не перевірено |
| L-27 | Italic | kursywa | | oblique — «pochylona» ⚠️ |
| L-28 | Underline | podkreślenie | | |
| L-29 | Strikethrough | przekreślenie | | |
| L-30 | Superscript / subscript | indeks górny / indeks dolny | | |
| L-31 | Monospace | o stałej szerokości | | |
| L-32 | System font | system font | 1 | у локалізаціях лише ярлик «systemowa» |
| L-33 | Font stack / fallback | font stack | 1 | |
| L-34 | Hyphen / en dash / em dash | łącznik / półpauza / pauza | | «myślnik» — варіант; польські правила пробілів ⚠️ |
| L-35 | Quotation marks | cudzysłów | | |
| L-36 | Non-breaking space | spacja nierozdzielająca | | ⚠️ лише LibreOffice |
| M-01 | Primitive token | primitive token | 1 | |
| M-02 | Semantic token | semantic token | 1 | |
| M-03 | Alias / reference | alias | 1 | «odwołanie» — інший сенс ⚠️ |
| M-04 | Token naming anatomy | token naming anatomy | 1 | |
| M-05 | Variable | zmienna | | |
| M-06 | Collection | collection | 1 | «kolekcja» — інший сенс |
| M-07 | Mode vs Theme | tryb vs motyw | | |
| M-08 | Style (Figma) | styl | | |
| M-09 | T-shirt scale | t-shirt scale | 1 | слова mały / średni / duży — назвою шкали не є |
| M-10 | md (Material namespace) | md | 1 | |
| M-11 | bg / fg | tło / pierwszy plan | | «pierwszy plan» ⚠️ лише VS Code |
| M-12 | On-color | on-color | 1 | |
| M-13 | Spacing shorthands | spacing utility shorthands | 1 | odstępy, marginesy — лише слова |
| M-14 | Radius | promień narożnika | | ⚠️ |
| M-15 | Primary / secondary / tertiary | primary / secondary / tertiary | 1 | główny / pomocniczy у джерелах — про осі графіка й бічні панелі |
| M-16 | Accent / brand | akcent / kolor wyróżnienia | | ⚠️ вендори розходяться |
| M-17 | Neutral | neutralny | | ⚠️ лише LibreOffice |
| M-18 | Surface / surface container | surface | 1 | «powierzchnia» — інший сенс |
| M-19 | Muted / subtle / emphasis | muted / subtle | 1 | |
| M-20 | Intent / status colors | sukces / ostrzeżenie / błąd / informacje | | |
| M-21 | Color ramp | color ramp | 1 | «paleta kolorów» — це палітра |
| M-22 | px / pt / dp | piksel / punkt | | dp польською не перекладається |
| M-23 | rem vs em | rem vs em | 1 | em у типографіці — «firet» ⚠️ (CLDR) |

## Порядок

Робимо групами по 2–8 записів. Після кожної групи `npm run check`, перегляд демо й окремий коміт.

| Група | Записи |
|---|---|
| L · ролі тексту | L-17 … L-24 |
| L · регістр | L-25, L-26 і правка L-15 |
| L · накреслення | L-27 … L-30 |
| L · шрифти | L-31 … L-33 |
| L · пунктуація | L-34 … L-36 |
| M · рівні токенів | категорія M, M-01 … M-04 і правка J-10 |
| M · Figma | M-05 … M-08 |
| M · скорочення | M-09 … M-14 |
| M · ролі кольору | M-15 … M-21 |
| M · одиниці | M-22, M-23 |

## Правки наявних записів

- **L-15:** `pl` лишається. В `o` і `nt` додати, що `text-transform` міняє лише відображення і що Microsoft радить не виділяти текст великими літерами.
- **J-10:** зараз там калька «token projektowy», якої немає в джерелах. Стає `pl: "design token"`, `pe: 1`, `alt: "token, name/value pair"`. В `o` і `nt` додати статус формату DTCG 2025.10. Прогрес не постраждає: він прив'язаний до id.
- **A-07, D-10, J-11:** назва польською збігається з англійською, тому `pe: 1`.
- **L-05:** не чіпати. «Kerning» — польське запозичення, підтверджене локалізаціями.

## Нові набори для «Co jest co?»

```js
["M-01","M-02"], ["M-03","M-02"], ["M-05","M-08"], ["M-10","M-09"],
["M-22","M-23"], ["M-11","M-12"], ["L-23","L-22","L-24"], ["L-19","L-20","L-18"],
["L-25","L-26","L-15"], ["L-22","B-03"], ["L-31","L-14"], ["L-32","L-33"]
```
