/* E · Контейнери. Формат запису — docs/content.md */
export default [

{c:"E",n:"01",en:"Card",alt:"tile",pl:"karta",
 ua:"Контейнер для пов'язаного набору даних, який працює як одна одиниця. Якщо картка не клікабельна цілком — це просто блок, не картка.",
 o:{pl:"Kontener na powiązany zestaw danych, który działa jako jedna całość. Jeśli karta nie jest klikalna w całości — to zwykły blok, a nie karta.",
    en:"A container for a related set of data that behaves as one unit. If the whole thing isn't clickable, it's just a block, not a card."},
 ex:{ua:"Клікає тільки заголовок — зроби клікабельною всю картку.",
     pl:"Klikalny jest tylko tytuł — zrób klikalną całą kartę.",
     en:"Only the title is clickable — make the whole card clickable."},
 d:`<div class="card"><div class="ph"></div><div class="bd">
  <h4>Rezystor SMD 4,7 kΩ</h4><p>0805 · ±1% · 125 mW</p>
  <button class="b b-s" style="font-size:11.5px;padding:6px 10px">Zobacz</button>
 </div></div>`},

{c:"E",n:"02",en:"Accordion",alt:"expandable sections",pl:"akordeon",
 ua:"Стос секцій, які розгортаються. Добре для FAQ і специфікацій; погано для контенту, який треба порівнювати між собою.",
 o:{pl:"Stos rozwijanych sekcji. Dobry do FAQ i specyfikacji; zły do treści, które trzeba ze sobą porównywać.",
    en:"A stack of expandable sections. Good for FAQs and specifications; bad for content you need to compare side by side."},
 ex:{ua:"Специфікації в акордеон не клади — їх порівнюють між собою.",
     pl:"Nie wkładaj specyfikacji w akordeon — porównuje się je między sobą.",
     en:"Don't put the specs in an accordion — people compare them against each other."},
 d:`<div style="width:100%;max-width:260px">
  <details class="acc" open><summary>Parametry elektryczne</summary><p>Rezystancja 4,7 kΩ · Tolerancja ±1% · Moc 0,125 W</p></details>
  <details class="acc"><summary>Wymiary</summary><p>2,0 × 1,25 × 0,45 mm</p></details>
  <details class="acc"><summary>Dokumenty</summary><p>Karta katalogowa, deklaracja RoHS</p></details>
 </div>`},

{c:"E",n:"03",en:"Disclosure",alt:"collapsible, show more",pl:"rozwijana sekcja",
 ua:"Одна секція «показати/сховати». На відміну від акордеона тут немає групи — це просто прогресивне розкриття деталей.",
 o:{pl:"Jedna sekcja «pokaż/ukryj». W odróżnieniu od akordeonu nie ma tu grupy — to po prostu stopniowe odsłanianie szczegółów.",
    en:"A single show/hide section. Unlike an accordion there's no group — it's simply revealing detail step by step."},
 ex:{ua:"Сховай технічні деталі під «pokaż więcej» — більшості вони не потрібні.",
     pl:"Schowaj szczegóły techniczne pod «pokaż więcej» — większości nie są potrzebne.",
     en:"Tuck the technical detail behind a 'show more' — most people don't need it."},
 note:"Патерн називається <b>progressive disclosure</b> — стопенєве ujawnianie informacji.",
 nt:{pl:"Wzorzec nazywa się <b>progressive disclosure</b> — stopniowe ujawnianie informacji.",
     en:"The pattern is called <b>progressive disclosure</b> — revealing information gradually."},
 d:`<details class="acc" style="max-width:250px"><summary>Pokaż 12 zamienników</summary><p>LM358P · LM358AN · TL072CP · NE5532P …</p></details>`},

{c:"E",n:"04",en:"Divider",alt:"separator, rule",pl:"separator",
 ua:"Лінія, що розділяє смислові групи. Часто зайва — відступ робить те саме тихіше. Використовуй, коли простору бракує.",
 o:{pl:"Linia rozdzielająca grupy znaczeniowe. Często zbędna — odstęp robi to samo ciszej. Stosuj, gdy brakuje miejsca.",
    en:"A line separating meaningful groups. Often unnecessary — spacing does the same job more quietly. Use it when space is tight."},
 ex:{ua:"Тут вистачить відступу замість лінії — сепаратор зайвий шум.",
     pl:"Tu wystarczy odstęp zamiast kreski — separator to zbędny szum.",
     en:"Spacing is enough here instead of a rule — the divider is just noise."},
 d:`<div class="divi">
  <div class="d" style="font-size:12px">Dane firmy</div><hr>
  <div class="d" style="font-size:12px">Adres dostawy</div>
  <div class="lbl" style="margin:9px 0">lub</div>
  <div class="d" style="font-size:12px">Odbiór osobisty</div>
 </div>`},

{c:"E",n:"05",en:"List",alt:"list item, row",pl:"lista",
 ua:"Вертикальний перелік однотипних елементів. Рядок = один об'єкт + одна головна дія. Більше двох дій у рядку — вже меню.",
 o:{pl:"Pionowe zestawienie jednorodnych elementów. Wiersz = jeden obiekt plus jedna główna akcja. Więcej niż dwie akcje w wierszu to już menu.",
    en:"A vertical run of similar items. One row = one object plus one main action. More than two actions in a row means it's a menu."},
 ex:{ua:"Чотири дії в рядку — сховай їх у меню, лиши одну головну.",
     pl:"Cztery akcje w wierszu — schowaj je do menu, zostaw jedną główną.",
     en:"Four actions in a row — move them into a menu and keep one primary."},
 d:`<div class="lst">
  <div>Zamówienie #48120 <small>12.09</small></div>
  <div>Zamówienie #48095 <small>09.09</small></div>
  <div>Zamówienie #47988 <small>02.09</small></div>
 </div>`},

{c:"E",n:"06",en:"Table",alt:"static table",pl:"tabela",
 ua:"Дані в рядках і колонках для порівняння. Числа — вирівнювання по правому краю й моноширинний шрифт, інакше порядок величин не зчитується.",
 o:{pl:"Dane w wierszach i kolumnach do porównywania. Liczby wyrównuj do prawej i składaj pismem o stałej szerokości, inaczej nie widać rzędów wielkości.",
    en:"Data in rows and columns for comparison. Right-align numbers and set them in a monospaced face, otherwise the orders of magnitude don't read."},
 ex:{ua:"Вирівняй числа праворуч і постав табличні цифри — інакше порядки не видно.",
     pl:"Wyrównaj liczby do prawej i daj cyfry tabelaryczne — inaczej nie widać rzędów wielkości.",
     en:"Right-align the numbers and use tabular figures — otherwise you can't see the magnitudes."},
 d:`<table class="t">
  <tr><th>Symbol</th><th>Obudowa</th><th>Cena</th></tr>
  <tr><td>RS-4K7-0805</td><td>0805</td><td class="n">0,08 zł</td></tr>
  <tr><td>RS-10K-0805</td><td>0805</td><td class="n">0,08 zł</td></tr>
  <tr><td>RS-4K7-0603</td><td>0603</td><td class="n">0,11 zł</td></tr>
 </table>`},

{c:"E",n:"07",en:"Data table",alt:"data grid",pl:"tabela danych",
 ua:"Інтерактивна таблиця: сортування, фільтри, вибір рядків, масові дії, закріплені колонки. Ядро будь-якого B2B-інтерфейсу.",
 o:{pl:"Interaktywna tabela: sortowanie, filtry, zaznaczanie wierszy, akcje masowe, przypięte kolumny. Rdzeń każdego interfejsu B2B.",
    en:"An interactive table: sorting, filters, row selection, bulk actions, pinned columns. The core of any B2B interface."},
 ex:{ua:"Закріпи першу колонку — при 20 колонках незрозуміло, чий це рядок.",
     pl:"Przypnij pierwszą kolumnę — przy 20 kolumnach nie wiadomo, czyj to wiersz.",
     en:"Pin the first column — with 20 columns you lose track of which row you're on."},
 note:"У ARIA інтерактивна версія називається <b>grid</b>, статична — <b>table</b>. Різниця в клавіатурній навігації стрілками.",
 nt:{pl:"W ARIA wersja interaktywna nazywa się <b>grid</b>, statyczna — <b>table</b>. Różnica jest w nawigacji strzałkami z klawiatury.",
     en:"In ARIA the interactive version is a <b>grid</b> and the static one a <b>table</b>. The difference is keyboard arrow navigation."},
 d:`<table class="t">
  <tr><th><input type="checkbox" style="accent-color:var(--pcb)"></th><th>Symbol ↓</th><th>Stan</th><th>Cena</th></tr>
  <tr><td><input type="checkbox" checked style="accent-color:var(--pcb)"></td><td>LM358N</td><td class="n">2 400</td><td class="n">1,24 zł</td></tr>
  <tr><td><input type="checkbox" style="accent-color:var(--pcb)"></td><td>NE555P</td><td class="n">860</td><td class="n">0,98 zł</td></tr>
 </table>`},

{c:"E",n:"08",en:"Tree view",alt:"tree, hierarchy",pl:"widok drzewa",
 ua:"Ієрархія з розгортанням гілок. Природна форма для категорій каталогу й структури BOM.",
 o:{pl:"Hierarchia z rozwijaniem gałęzi. Naturalna forma dla kategorii katalogu i struktury BOM.",
    en:"A hierarchy with expandable branches. The natural shape for catalogue categories and a BOM structure."},
 ex:{ua:"Структуру BOM показуй деревом, а не пласким списком.",
     pl:"Strukturę BOM pokaż drzewem, a nie płaską listą.",
     en:"Show the BOM structure as a tree, not a flat list."},
 d:`<div class="tree">
  <details open><summary>Elementy bierne</summary>
    <details open><summary>Rezystory</summary><i>SMD</i><i>THT</i></details>
    <details><summary>Kondensatory</summary></details>
  </details>
 </div>`},

{c:"E",n:"09",en:"Scroll area",alt:"scroll container",pl:"obszar przewijania",
 ua:"Обмежена зона з власним скролом. Внутрішній скрол усередині сторінкового — часта причина «загубленого» контенту.",
 o:{pl:"Ograniczona strefa z własnym przewijaniem. Scroll wewnętrzny w scrollu strony to częsta przyczyna «zgubionej» treści.",
    en:"A bounded area with its own scrollbar. A scroll inside the page scroll is a common cause of content people never find."},
 ex:{ua:"Скрол у скролі — контент усередині ніхто не догортає.",
     pl:"Scroll w scrollu — treści w środku nikt nie doprzewija.",
     en:"A scroll inside a scroll — nobody ever reaches the content inside."},
 d:`<div class="scr">Regulamin sprzedaży<br><br>§1. Postanowienia ogólne. Sprzedawcą jest spółka wpisana do rejestru przedsiębiorców.<br><br>§2. Zamówienia przyjmowane są przez sklep internetowy.<br><br>§3. Ceny podane są w złotych polskich.<br><br>§4. Dostawa realizowana jest na terenie RP.</div>`},

{c:"E",n:"10",en:"Split view",alt:"resizable panes",pl:"widok dzielony",
 ua:"Дві панелі з рухомим роздільником. Патерн master–detail: список зліва, деталі справа. У ARIA роздільник — window splitter.",
 o:{pl:"Dwa panele z ruchomym rozdzielaczem. Wzorzec master–detail: lista po lewej, szczegóły po prawej. W ARIA rozdzielacz to window splitter.",
    en:"Two panes with a draggable divider. The master–detail pattern: list on the left, detail on the right. In ARIA the divider is a window splitter."},
 ex:{ua:"Зроби split view — список ліворуч, деталі праворуч, без переходів.",
     pl:"Zrób widok dzielony — lista po lewej, szczegóły po prawej, bez przeładowań.",
     en:"Make it a split view — list on the left, detail on the right, no page changes."},
 d:`<div class="split2">
  <div class="p1">Lista<br>pozycji</div><div class="hnd"></div><div class="p2">Szczegóły wybranej pozycji</div>
 </div>`},

{c:"E",n:"11",en:"Grid",alt:"layout grid, columns",pl:"siatka",
 ua:"Модульна сітка з колонок і жолобів. Не компонент, а каркас усього макета — 12 колонок для десктопа, 4 для мобільного.",
 o:{pl:"Siatka modułowa z kolumn i rynien. Nie komponent, tylko szkielet całej makiety — 12 kolumn na desktop, 4 na mobile.",
    en:"A modular grid of columns and gutters. Not a component but the skeleton of the whole layout — 12 columns on desktop, 4 on mobile."},
 ex:{ua:"Прив'яжи блоки до сітки — зараз кожен живе своїм життям.",
     pl:"Przypnij bloki do siatki — teraz każdy żyje własnym życiem.",
     en:"Snap the blocks to the grid — right now each one does its own thing."},
 note:"Не плутати з <b>data grid</b> (E·07). Тут — siatka layoutowa.",
 nt:{pl:"Nie mylić z <b>data grid</b> (E·07). Tutaj chodzi o siatkę layoutową.",
     en:"Not to be confused with a <b>data grid</b> (E·07). This is the layout grid."},
 d:`<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;width:100%;max-width:230px">
  <div style="height:34px;background:var(--pcb-soft);border:1px solid #C6DED4;border-radius:2px"></div>
  <div style="height:34px;background:var(--pcb-soft);border:1px solid #C6DED4;border-radius:2px"></div>
  <div style="height:34px;background:var(--pcb-soft);border:1px solid #C6DED4;border-radius:2px"></div>
  <div style="height:34px;background:var(--pcb-soft);border:1px solid #C6DED4;border-radius:2px"></div>
  <div style="grid-column:span 2;height:34px;background:var(--brass-soft);border:1px solid #E5D9BD;border-radius:2px"></div>
  <div style="grid-column:span 2;height:34px;background:var(--brass-soft);border:1px solid #E5D9BD;border-radius:2px"></div>
 </div>`},

{c:"E",n:"12",en:"Sticky element",alt:"pinned, affix",pl:"element przyklejony",
 ua:"Залипає при скролі: шапка таблиці, панель фільтрів, кнопка «do koszyka» на мобільному. Кожен sticky відбирає висоту екрана — рахуй сумарно.",
 o:{pl:"Przykleja się przy przewijaniu: nagłówek tabeli, panel filtrów, przycisk «do koszyka» na mobile. Każdy sticky zabiera wysokość ekranu — licz je łącznie.",
    en:"Sticks while scrolling: a table header, a filter bar, the add-to-cart button on mobile. Every sticky element eats screen height — count them together."},
 ex:{ua:"Три липкі елементи з'їли пів екрана — лиши один.",
     pl:"Trzy przyklejone elementy zjadły pół ekranu — zostaw jeden.",
     en:"Three sticky elements ate half the screen — keep one."},
 d:`<div class="scene"><div style="position:absolute;top:0;left:0;right:0;background:var(--ink);color:#fff;font-size:9px;font-family:var(--mono);padding:6px 9px;z-index:2">SYMBOL · STAN · CENA</div>
  <div class="pg" style="padding-top:26px"><div class="bar"></div><div class="bar m"></div><div class="bar s"></div><div class="bar"></div></div>
  <div style="position:absolute;left:0;right:0;bottom:0;background:var(--pcb);color:#fff;font-size:10px;text-align:center;padding:7px">Dodaj do koszyka · 310,00 zł</div>
 </div>`},

];
