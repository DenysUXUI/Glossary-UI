/* L · Типографіка. Формат запису — docs/content.md */
export default [

{c:"L",n:"01",en:"Typeface vs Font",alt:"family vs file",pl:"krój pisma vs font",
 ua:"Krój pisma — це дизайн гарнітури (IBM Plex Sans). Font — конкретний файл із накресленням і кеглем (IBM Plex Sans Bold 16). Аналогія: пісня і mp3-файл.",
 o:{pl:"Krój pisma to projekt garnitury (IBM Plex Sans). Font to konkretny plik z odmianą i stopniem (IBM Plex Sans Bold 16). Analogia: piosenka i plik mp3.",
    en:"A typeface is the design of a family (IBM Plex Sans). A font is the specific file with a weight and size (IBM Plex Sans Bold 16). Like a song and an mp3 file."},
 ex:{ua:"Це не інший font, це те саме накреслення — просто інший кегль.",
     pl:"To nie jest inny font, to ta sama odmiana — po prostu inny stopień pisma.",
     en:"That's not a different font, it's the same weight — just a different size."},
 note:"Польське <b>czcionka</b> історично означає металеву літеру, а не файл. У побуті кажуть «czcionka», у фаховій розмові — <b>krój</b> або <b>font</b>.",
 nt:{pl:"<b>Czcionka</b> historycznie oznacza metalową literę, a nie plik. W mowie potocznej mówi się «czcionka», w rozmowie fachowej — <b>krój</b> albo <b>font</b>.",
     en:"Polish <b>czcionka</b> historically means a metal sort, not a file. Casual speech says czcionka; professionals say <b>krój</b> or <b>font</b>."},
 d:`<div class="col" style="max-width:250px">
  <div class="tf-row"><span class="cap">krój</span><b>IBM Plex Sans</b></div>
  <div class="tf-row"><span class="cap">fonty</span><div><i>Regular</i><i style="font-weight:500">Medium</i><i style="font-weight:600">SemiBold</i><i style="font-style:italic">Italic</i></div></div>
 </div>`},

{c:"L",n:"02",en:"Type scale",alt:"modular scale",pl:"skala typograficzna",
 ua:"Набір дозволених розмірів тексту з єдиним коефіцієнтом (1.125, 1.25, 1.333). Замість «зроблю тут 19 px» — обираєш зі шкали. Основа типографічної ієрархії.",
 o:{pl:"Zestaw dozwolonych rozmiarów tekstu z jednym współczynnikiem (1.125, 1.25, 1.333). Zamiast «dam tu 19 px» wybierasz ze skali. Podstawa hierarchii typograficznej.",
    en:"A set of allowed text sizes built on one ratio (1.125, 1.25, 1.333). Instead of 'I'll put 19 px here' you pick from the scale. The basis of type hierarchy."},
 ex:{ua:"19 px не зі шкали — бери 18 або 20, інакше розробник питатиме, чому саме так.",
     pl:"19 px nie jest ze skali — weź 18 albo 20, inaczej deweloper zapyta, dlaczego akurat tyle.",
     en:"19 px isn't on the scale — take 18 or 20, otherwise the developer will ask why."},
 d:`<div class="tscale">
  <div style="font-size:26px">32 · H1</div>
  <div style="font-size:20px">24 · H2</div>
  <div style="font-size:16px">18 · H3</div>
  <div style="font-size:13.5px">16 · Body</div>
  <div style="font-size:11.5px">14 · Small</div>
  <div style="font-size:10px">12 · Caption</div>
 </div>`},

{c:"L",n:"03",en:"Line height",alt:"leading",pl:"interlinia",
 ua:"Відстань між базовими лініями рядків. Для основного тексту 1.4–1.6, для заголовків 1.1–1.25. Чим довший рядок — тим більша потрібна інтерлінія.",
 o:{pl:"Odległość między liniami bazowymi wierszy. Dla tekstu podstawowego 1.4–1.6, dla nagłówków 1.1–1.25. Im dłuższy wiersz, tym większa interlinia jest potrzebna.",
    en:"The distance between the baselines of consecutive lines. 1.4–1.6 for body text, 1.1–1.25 for headings. The longer the line, the more leading it needs."},
 ex:{ua:"Збільш інтерлінію в описі — рядки злипаються, читати важко.",
     pl:"Zwiększ interlinię w opisie — wiersze się zlewają, ciężko to czytać.",
     en:"Increase the line height in the description — the lines are running together."},
 note:"Термін <b>leading</b> (вимовляється «ледінг») — від свинцевих смужок, які вставляли між рядками металевого набору.",
 nt:{pl:"Termin <b>leading</b> (czyt. «leding») pochodzi od ołowianych pasków wkładanych między wiersze w składzie metalowym.",
     en:"The term <b>leading</b> comes from the strips of lead inserted between lines in metal typesetting."},
 d:`<div class="col" style="max-width:250px;gap:9px">
  <div class="lh-box"><span class="cap">1.1 — ciasno</span><p style="line-height:1.1">Rezystor grubowarstwowy SMD o tolerancji jednego procenta.</p></div>
  <div class="lh-box"><span class="cap">1.55 — dobrze</span><p style="line-height:1.55">Rezystor grubowarstwowy SMD o tolerancji jednego procenta.</p></div>
 </div>`},

{c:"L",n:"04",en:"Letter spacing",alt:"tracking",pl:"światło międzyliterowe",
 ua:"Рівномірний проміжок між УСІМА літерами. Великий кегль — трохи від'ємний, дрібний і капслок — трохи додатний. Основний текст майже завжди чіпати не треба.",
 o:{pl:"Równomierny odstęp między WSZYSTKIMI literami. Duży stopień — lekko ujemny, mały i wersaliki — lekko dodatni. Tekstu podstawowego prawie nigdy nie trzeba ruszać.",
    en:"An even space between ALL letters. Slightly negative at large sizes, slightly positive for small text and all caps. Body text almost never needs touching."},
 ex:{ua:"Додай трохи трекінгу до цього капслоку, літери злипаються.",
     pl:"Dodaj trochę światła międzyliterowego do tych wersalików, litery się zlewają.",
     en:"Add a bit of tracking to those caps, the letters are too tight."},
 note:"Англійською <b>tracking</b>. Не плутати з кернінгом — той працює з окремими парами.",
 nt:{pl:"Po angielsku <b>tracking</b>. Nie mylić z kerningiem — ten działa na pojedynczych parach.",
     en:"Called <b>tracking</b> in English. Not to be confused with kerning, which works on individual pairs."},
 d:`<div class="col" style="max-width:240px;gap:7px">
  <div class="ls-row" style="letter-spacing:-.04em">−0.04em ciasno</div>
  <div class="ls-row">0 domyślnie</div>
  <div class="ls-row" style="letter-spacing:.16em">+0.16em luźno</div>
 </div>`},

{c:"L",n:"05",en:"Kerning",alt:"pair spacing",pl:"kerning",
 ua:"Підганяння відстані між КОНКРЕТНОЮ парою літер: AV, To, Wa. Без нього в заголовках з'являються дірки. Гарний шрифт має тисячі кернінг-пар усередині файлу.",
 o:{pl:"Dopasowanie odstępu między KONKRETNĄ parą liter: AV, To, Wa. Bez tego w nagłówkach pojawiają się dziury. Dobry font ma w pliku tysiące par kerningowych.",
    en:"Adjusting the space between a SPECIFIC pair of letters: AV, To, Wa. Without it, headings develop holes. A good font ships thousands of kerning pairs inside the file."},
 ex:{ua:"У логотипі дірка між A і V — це кернінг, а не трекінг, правимо пару.",
     pl:"W logotypie jest dziura między A i V — to kerning, nie tracking, poprawiamy parę.",
     en:"There's a hole between the A and the V in the logo — that's kerning, not tracking, fix the pair."},
 d:`<div class="col" style="align-items:center;gap:9px">
  <div class="kern bad"><span>A</span><span>V</span><span>A</span><span>T</span><span>A</span><span>R</span><i class="cap">bez kerningu</i></div>
  <div class="kern"><span>AVATAR</span><i class="cap">z kerningiem</i></div>
 </div>`},

{c:"L",n:"06",en:"Measure",alt:"line length",pl:"długość wiersza",
 ua:"Кількість символів у рядку. Оптимум 45–75 знаків із пробілами. Коротше — око стрибає, довше — губиться початок наступного рядка.",
 o:{pl:"Liczba znaków w wierszu. Optimum to 45–75 znaków ze spacjami. Krócej — oko skacze, dłużej — gubi się początek następnego wiersza.",
    en:"The number of characters per line. The optimum is 45–75 including spaces. Shorter and the eye jumps; longer and you lose the start of the next line."},
 ex:{ua:"Рядок задовгий — 110 знаків, звузь колонку до 65.",
     pl:"Wiersz jest za długi — 110 znaków, zwęź kolumnę do 65.",
     en:"That line is too long — 110 characters, narrow the column to 65."},
 d:`<div class="col" style="max-width:255px;gap:9px">
  <div class="ms-box"><span class="cap">≈ 40 znaków · za krótko</span><p style="max-width:150px">Rezystor grubowarstwowy SMD o tolerancji jednego procenta i mocy.</p></div>
  <div class="ms-box"><span class="cap">≈ 65 znaków · optimum</span><p>Rezystor grubowarstwowy SMD o tolerancji jednego procenta i mocy.</p></div>
 </div>`},

{c:"L",n:"07",en:"Font weight",alt:"boldness",pl:"grubość kroju",
 ua:"Товщина штриха: 100–900. У продукті достатньо 2–3 накреслення. Не імітуй жирність програмно (fake bold) — бери справжнє накреслення шрифту.",
 o:{pl:"Grubość kreski: 100–900. W produkcie wystarczą 2–3 odmiany. Nie udawaj pogrubienia programowo (fake bold) — bierz prawdziwą odmianę fontu.",
    en:"Stroke thickness: 100–900. Two or three weights are enough in a product. Never fake bold in software — use the font's real weight."},
 ex:{ua:"Це fake bold, браузер сам домалював — постав справжній Semibold.",
     pl:"To jest fake bold, przeglądarka sama pogrubiła — daj prawdziwy Semibold.",
     en:"That's fake bold, the browser synthesised it — use the real Semibold."},
 d:`<div class="col" style="max-width:230px;gap:2px;font-size:15px">
  <div style="font-weight:400">400 Regular · Zamówienie</div>
  <div style="font-weight:500">500 Medium · Zamówienie</div>
  <div style="font-weight:600">600 SemiBold · Zamówienie</div>
  <div style="font-weight:700">700 Bold · Zamówienie</div>
 </div>`},

{c:"L",n:"08",en:"x-height",alt:"lowercase height",pl:"wysokość x",
 ua:"Висота малої літери «x» без виносних елементів. Головний фактор читабельності: шрифт з великим x-height здається більшим за той самий кегль і краще читається дрібним.",
 o:{pl:"Wysokość małej litery «x» bez wydłużeń. Główny czynnik czytelności: font o dużej wysokości x wydaje się większy przy tym samym stopniu i lepiej czyta się w małych rozmiarach.",
    en:"The height of a lowercase x without ascenders or descenders. The main readability factor: a font with a large x-height looks bigger at the same size and reads better when small."},
 ex:{ua:"Цей шрифт має малий x-height — на 12 px підписи будуть нечитабельні.",
     pl:"Ten font ma niską wysokość x — przy 12 px etykiety będą nieczytelne.",
     en:"This font has a small x-height — the labels will be unreadable at 12 px."},
 d:`<div class="anatomy">
  <div class="an-lines"><i class="an-asc">ascender</i><i class="an-cap">cap height</i><i class="an-x">x-height</i><i class="an-base">baseline</i><i class="an-desc">descender</i></div>
  <div class="an-word">Hxpb</div>
 </div>`},

{c:"L",n:"09",en:"Baseline",alt:"cap height, ascender, descender",pl:"linia bazowa",
 ua:"Лінія, на якій «стоять» літери. Ascender — виносний угору (h, b), descender — униз (p, g). Вирівнювання іконки з текстом робиться по базовій лінії, а не по центру блоку.",
 o:{pl:"Linia, na której «stoją» litery. Wydłużenie górne (h, b) i dolne (p, g). Ikonę wyrównuje się z tekstem do linii bazowej, a nie do środka bloku.",
    en:"The line letters sit on. Ascenders go up (h, b), descenders go down (p, g). Align an icon to the text baseline, not to the centre of the block."},
 ex:{ua:"Іконка з'їхала — вирівняй по базовій лінії, а не по центру рядка.",
     pl:"Ikona się rozjechała — wyrównaj do linii bazowej, a nie do środka wiersza.",
     en:"The icon looks off — align it to the baseline, not the centre of the line."},
 d:`<div class="baseline-al">
  <div class="ba-row bad"><span class="ic-sq"></span>Wyrównanie do środka<i class="cap">źle</i></div>
  <div class="ba-row"><span class="ic-sq"></span>Wyrównanie do linii bazowej<i class="cap">dobrze</i></div>
 </div>`},

{c:"L",n:"10",en:"Type hierarchy",alt:"visual hierarchy",pl:"hierarchia typograficzna",
 ua:"Порядок читання, заданий розміром, вагою і кольором. Правило: розрізняй рівні мінімум двома параметрами одразу — лише розмір читається слабо.",
 o:{pl:"Kolejność czytania nadana rozmiarem, grubością i kolorem. Zasada: odróżniaj poziomy co najmniej dwoma parametrami naraz — sam rozmiar czyta się słabo.",
    en:"The reading order set by size, weight and colour. Rule: separate levels with at least two parameters at once — size alone reads weakly."},
 ex:{ua:"Два рівні заголовків відрізняються тільки розміром — додай ще вагу.",
     pl:"Dwa poziomy nagłówków różnią się tylko rozmiarem — dodaj jeszcze grubość.",
     en:"Your two heading levels differ only in size — add weight as well."},
 d:`<div class="hier">
  <b>Rezystor SMD 4,7 kΩ</b>
  <i>RS-4K7-0805 · Texas Instruments</i>
  <p>Rezystor grubowarstwowy o tolerancji ±1% i mocy znamionowej 125 mW.</p>
  <u>0,08 zł / szt.</u>
 </div>`},

{c:"L",n:"11",en:"Widow / Orphan",alt:"runt line",pl:"wdowa / bękart",
 ua:"Обрубок тексту, що псує композицію: одне слово в останньому рядку абзацу або самотній рядок на початку колонки. У вебі лікується через text-wrap: pretty / balance.",
 o:{pl:"Resztka tekstu psująca kompozycję: jedno słowo w ostatnim wierszu akapitu albo samotny wiersz na początku łamu. W webie leczy się przez text-wrap: pretty / balance.",
    en:"A stray bit of text that ruins the block: one word on the last line of a paragraph, or a lone line at the top of a column. On the web, text-wrap: pretty / balance fixes it."},
 ex:{ua:"В останньому рядку висить одне слово — прибери вдову, вона псує блок.",
     pl:"W ostatnim wierszu wisi jedno słowo — usuń tę wdowę, psuje blok.",
     en:"One word is hanging on the last line — kill that widow, it breaks the block."},
 note:"Увага: польська термінологія тут <b>жаргонна й суперечлива</b> — «bękart», «szewc», «wdowa» різні джерела визначають по-різному. Не сперечайся про назву, показуй проблему.",
 nt:{pl:"Uwaga: polska terminologia jest tu <b>żargonowa i sprzeczna</b> — «bękart», «szewc», «wdowa» bywają definiowane różnie. Nie kłóć się o nazwę, pokaż problem.",
     en:"Careful: the Polish terms here are <b>slang and contradictory</b> — bękart, szewc and wdowa are defined differently by different sources. Don't argue about the name, point at the problem."},
 d:`<div class="col" style="max-width:250px;gap:9px">
  <div class="wid bad"><p>Zamówienie zostanie zrealizowane w ciągu dwóch dni roboczych od momentu<br><span>potwierdzenia.</span></p><i class="cap">wdowa — jedno słowo</i></div>
  <div class="wid"><p>Zamówienie zostanie zrealizowane w ciągu dwóch dni od chwili potwierdzenia zamówienia.</p><i class="cap">poprawnie</i></div>
 </div>`},

{c:"L",n:"12",en:"Hanging conjunction",alt:"orphan word (PL rule)",pl:"sierota / wiszący spójnik",
 ua:"Специфічно польське правило: односимвольні слова (i, a, o, w, z, u) НЕ можна лишати в кінці рядка — переносяться разом з наступним словом через нерозривний пробіл.",
 o:{pl:"Reguła typowo polska: jednoliterowych słów (i, a, o, w, z, u) NIE zostawia się na końcu wiersza — przenosi się je razem z następnym słowem twardą spacją.",
    en:"A rule specific to Polish: single-letter words (i, a, o, w, z, u) must not be left at the end of a line — they move to the next line with the following word via a non-breaking space."},
 ex:{ua:"Тут «w» лишилось у кінці рядка — постав nbsp, поляк це одразу помітить.",
     pl:"Tu «w» zostało na końcu wiersza — daj nbsp, Polak od razu to zauważy.",
     en:"The 'w' is stranded at the end of the line — add an nbsp, a Polish reader will notice straight away."},
 note:"Критично для tme.eu. Технічно — <b>&amp;nbsp;</b> після спілки. Польський користувач це помічає одразу, як українець помітив би «в кінці рядка».",
 nt:{pl:"Krytyczne dla tme.eu. Technicznie — <b>&amp;nbsp;</b> po spójniku. Polski użytkownik zauważa to od razu.",
     en:"Critical for tme.eu. Technically an <b>&amp;nbsp;</b> after the conjunction. A Polish reader spots it immediately."},
 d:`<div class="col" style="max-width:245px;gap:9px">
  <div class="wid bad"><p>Rezystory i<br>kondensatory dostępne od ręki</p><i class="cap">źle — „i" wisi</i></div>
  <div class="wid"><p>Rezystory<br>i&nbsp;kondensatory dostępne od ręki</p><i class="cap">dobrze — i&amp;nbsp;kondensatory</i></div>
 </div>`},

{c:"L",n:"13",en:"Text alignment",alt:"ragged right, justified",pl:"wyrównanie tekstu",
 ua:"Ліворуч (ragged right) — стандарт для екрана. Виключка (justowanie) в вебі створює «річки» з пробілів, бо браузер не вміє переносити так, як InDesign. По центру — тільки короткі блоки.",
 o:{pl:"Do lewej (ragged right) to standard na ekranie. Justowanie w webie tworzy «rzeki» ze spacji, bo przeglądarka nie dzieli wyrazów tak jak InDesign. Do środka — tylko krótkie bloki.",
    en:"Left-aligned (ragged right) is the screen standard. Justified text on the web creates rivers of white space because browsers don't hyphenate like InDesign. Centred — short blocks only."},
 ex:{ua:"Не роби виключку в вебі — підуть річки, браузер не переносить як InDesign.",
     pl:"Nie justuj tego w webie — zrobią się rzeki, przeglądarka nie dzieli wyrazów jak InDesign.",
     en:"Don't justify this on the web — you'll get rivers, the browser doesn't hyphenate like InDesign."},
 d:`<div class="col" style="max-width:250px;gap:9px">
  <div class="ta-box"><span class="cap">do lewej — standard</span><p>Rezystor grubowarstwowy SMD o tolerancji jednego procenta.</p></div>
  <div class="ta-box"><span class="cap">justowanie — rzeki</span><p style="text-align:justify">Rezystor grubowarstwowy SMD o tolerancji jednego procenta.</p></div>
 </div>`},

{c:"L",n:"14",en:"Tabular figures",alt:"lining vs proportional",pl:"cyfry tabelaryczne",
 ua:"Цифри однакової ширини — вирівнюються в колонку. Обов'язкові для таблиць, цін і будь-яких числових даних. Пропорційні красивіші в тексті, але в таблиці «пливуть».",
 o:{pl:"Cyfry o jednakowej szerokości — równają się w kolumnie. Obowiązkowe w tabelach, cenach i wszelkich danych liczbowych. Proporcjonalne są ładniejsze w tekście, ale w tabeli się rozjeżdżają.",
    en:"Digits of identical width that line up in a column. Mandatory for tables, prices and any numeric data. Proportional figures look better in running text but drift in a table."},
 ex:{ua:"Увімкни табличні цифри в колонці з цінами, вони розповзаються.",
     pl:"Włącz cyfry tabelaryczne w kolumnie z cenami, bo się rozjeżdżają.",
     en:"Turn on tabular figures in the price column, the numbers don't line up."},
 note:"CSS: <b>font-variant-numeric: tabular-nums</b>. Одне з найдешевших покращень B2B-таблиці.",
 nt:{pl:"CSS: <b>font-variant-numeric: tabular-nums</b>. Jedno z najtańszych ulepszeń tabeli B2B.",
     en:"CSS: <b>font-variant-numeric: tabular-nums</b>. One of the cheapest wins for a B2B table."},
 d:`<div class="row" style="gap:14px;align-items:flex-start">
  <div class="fig prop"><span class="cap">proporcjonalne</span><i>1 240,00</i><i>987,50</i><i>11 118,00</i></div>
  <div class="fig tab"><span class="cap">tabelaryczne</span><i>1 240,00</i><i>987,50</i><i>11 118,00</i></div>
 </div>`},

{c:"L",n:"15",en:"Uppercase / Small caps",alt:"all caps, versals",pl:"wersaliki / kapitaliki",
 ua:"Капслок читається на 10–20% повільніше — тільки для коротких міток. Капітеліки (малі великі літери) — елегантніша альтернатива для підзаголовків і абревіатур.",
 o:{pl:"Wersaliki czyta się o 10–20% wolniej — tylko do krótkich etykiet. Kapitaliki (małe wersaliki) to elegantsza alternatywa dla podtytułów i skrótów.",
    en:"All caps reads 10–20% slower — use it only for short labels. Small caps are a more elegant option for subheads and acronyms."},
 ex:{ua:"Ціле речення капслоком не читається — лиши капс тільки на мітці.",
     pl:"Całe zdanie wersalikami się nie czyta — zostaw wersaliki tylko na etykiecie.",
     en:"A whole sentence in caps doesn't read — keep the caps for the label only."},
 d:`<div class="col" style="max-width:240px;gap:7px">
  <div class="uc-row">Zwykły tekst</div>
  <div class="uc-row" style="text-transform:uppercase;letter-spacing:.09em">wersaliki + światło</div>
  <div class="uc-row" style="font-variant:small-caps;letter-spacing:.04em">Kapitaliki NIP i REGON</div>
 </div>`},

{c:"L",n:"16",en:"Optical size",alt:"opsz, size-specific design",pl:"rozmiar optyczny",
 ua:"Варіативні шрифти вміють міняти малюнок літери залежно від кегля: у дрібному — товщі штрихи й більше світла, у великому — тонші й щільніше. Раніше це були окремі накреслення Display і Text.",
 o:{pl:"Fonty zmienne potrafią zmieniać rysunek litery zależnie od stopnia: w małym — grubsze kreski i więcej światła, w dużym — cieńsze i ciaśniej. Kiedyś były to osobne odmiany Display i Text.",
    en:"Variable fonts can reshape the letterforms by size: heavier strokes and more spacing when small, finer and tighter when large. This used to require separate Display and Text cuts."},
 ex:{ua:"Візьми Display-накреслення на великий заголовок, Text там задрібний.",
     pl:"Weź odmianę Display na duży nagłówek, Text jest tam za drobny.",
     en:"Use the Display cut for the big heading, Text is too fine at that size."},
 d:`<div class="col" style="align-items:center;gap:4px">
  <div style="font-size:30px;letter-spacing:-.03em;font-weight:600">Display 32</div>
  <div style="font-size:13px;letter-spacing:.01em">Text 16 — ten sam krój, inny rysunek</div>
  <div style="font-size:10px;letter-spacing:.03em">Caption 12 — więcej światła</div>
 </div>`},

];
