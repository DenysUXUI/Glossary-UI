/* K · Відступи й сітка. Формат запису — docs/content.md */
export default [

{c:"K",n:"01",en:"Padding",alt:"inner spacing",pl:"wypełnienie wewnętrzne",
 ua:"Відступ ВСЕРЕДИНІ елемента — між його межею і вмістом. Належить самому елементу: збільшив padding — кнопка стала більшою.",
 o:{pl:"Odstęp WEWNĄTRZ elementu — między jego krawędzią a treścią. Należy do samego elementu: zwiększyłeś padding — przycisk zrobił się większy.",
    en:"Spacing INSIDE an element — between its edge and its content. It belongs to the element itself: increase the padding and the button gets bigger."},
 ex:{ua:"Тут не вистачає padding всередині картки — margin між картками нормальний.",
     pl:"Tu brakuje paddingu w środku karty — margines między kartami jest OK.",
     en:"The card needs more padding inside — the margin between cards is fine."},
 note:"Формально <b>wypełnienie</b>, але 99% розмов у польських командах — просто <b>padding</b>.",
 nt:{pl:"Formalnie <b>wypełnienie</b>, ale 99% rozmów w polskich zespołach to po prostu <b>padding</b>.",
     en:"Formally <b>wypełnienie</b> in Polish, but 99% of team talk is just <b>padding</b>."},
 d:`<div class="box-demo">
  <div class="pad-out"><span class="mk-lbl">padding 16</span><div class="pad-in">Treść</div></div>
 </div>`},

{c:"K",n:"02",en:"Margin",alt:"outer spacing",pl:"margines",
 ua:"Відступ ЗЗОВНІ елемента — між ним і сусідами. Не належить елементу: це його особистий простір. Розмір самої кнопки не змінюється.",
 o:{pl:"Odstęp NA ZEWNĄTRZ elementu — między nim a sąsiadami. Nie należy do elementu: to jego prywatna przestrzeń. Rozmiar samego przycisku się nie zmienia.",
    en:"Spacing OUTSIDE an element — between it and its neighbours. It doesn't belong to the element: it is its personal space. The button's own size doesn't change."},
 ex:{ua:"Збільш margin між секціями, вони злипаються.",
     pl:"Zwiększ margines między sekcjami, bo się zlewają.",
     en:"Increase the margin between the sections, they're running together."},
 note:"Головна пастка новачків: у Figma Auto Layout margin як такого немає — його роль виконують <b>gap</b> і <b>padding</b> контейнера.",
 nt:{pl:"Główna pułapka początkujących: w Figmie Auto Layout marginesu jako takiego nie ma — jego rolę pełnią <b>gap</b> i <b>padding</b> kontenera.",
     en:"The classic beginner trap: Figma Auto Layout has no margin as such — <b>gap</b> and the container's <b>padding</b> do that job."},
 d:`<div class="box-demo">
  <div class="mar-out"><span class="mk-lbl">margin 24</span><div class="mar-in">Element</div></div>
 </div>`},

{c:"K",n:"03",en:"Gap",alt:"gutter (flex/grid)",pl:"odstęp",
 ua:"Проміжок МІЖ елементами в контейнері. Замінює margin у сучасній верстці: не треба прибирати відступ в останнього елемента — gap ставиться тільки між.",
 o:{pl:"Przerwa MIĘDZY elementami w kontenerze. Zastępuje margines we współczesnym layoucie: nie trzeba zdejmować odstępu z ostatniego elementu — gap wchodzi tylko pomiędzy.",
    en:"The space BETWEEN items in a container. It replaces margin in modern layout: no need to strip the spacing off the last item — gap only goes in between."},
 ex:{ua:"Постав gap 16, а не margin на кожній картці — останню потім не треба чистити.",
     pl:"Daj gap 16 zamiast marginesu na każdej karcie — wtedy ostatniej nie trzeba czyścić.",
     en:"Use a 16 gap instead of a margin on every card — then you don't have to clean up the last one."},
 d:`<div class="gap-demo">
  <div class="gd"><i></i><span class="gap-m">gap 8</span><i></i><span class="gap-m">gap 8</span><i></i></div>
  <div class="cap" style="margin-top:9px;text-transform:none">tylko między, nie na brzegach</div>
 </div>`},

{c:"K",n:"04",en:"Gutter",alt:"column gutter",pl:"rynna",
 ua:"Проміжок між колонками модульної сітки. На відміну від gap це параметр СІТКИ, а не окремого контейнера. У 12-колонковій сітці зазвичай 16–32 px.",
 o:{pl:"Przerwa między kolumnami siatki modułowej. W odróżnieniu od gapa to parametr SIATKI, a nie pojedynczego kontenera. W siatce 12-kolumnowej zwykle 16–32 px.",
    en:"The space between the columns of a layout grid. Unlike gap, it is a property of the GRID, not of a single container. Usually 16–32 px in a 12-column grid."},
 ex:{ua:"Візьмемо 12 колонок з gutter 24 — стандартна сітка, розробнику нічого пояснювати.",
     pl:"Weźmy 12 kolumn z rynną 24 — standardowa siatka, deweloperowi nie trzeba nic tłumaczyć.",
     en:"Let's go with 12 columns and a 24 gutter — a standard grid, nothing to explain to the developer."},
 note:"У польській типографіці <b>rynna</b> має ще одне значення — «річки» з пробілів у виключеному тексті. Контекст вирішує.",
 nt:{pl:"W polskiej typografii <b>rynna</b> ma jeszcze jedno znaczenie — «rzeki» ze spacji w tekście justowanym. Decyduje kontekst.",
     en:"In Polish typography <b>rynna</b> also means the rivers of white space in justified text. Context decides."},
 d:`<div class="grid-demo">
  <div class="gcol"></div><div class="ggut"><span>rynna</span></div>
  <div class="gcol"></div><div class="ggut"><span>rynna</span></div>
  <div class="gcol"></div><div class="ggut"><span>rynna</span></div><div class="gcol"></div>
 </div>`},

{c:"K",n:"05",en:"Spacing scale",alt:"4pt / 8pt grid",pl:"skala odstępów",
 ua:"Обмежений набір дозволених значень відступу: 4, 8, 12, 16, 24, 32, 48. Прибирає суперечку «17 чи 18 px» і робить макет передбачуваним для розробника.",
 o:{pl:"Ograniczony zestaw dozwolonych wartości odstępu: 4, 8, 12, 16, 24, 32, 48. Kończy spór «17 czy 18 px» i robi makietę przewidywalną dla dewelopera.",
    en:"A limited set of allowed spacing values: 4, 8, 12, 16, 24, 32, 48. It ends the 17-or-18-px argument and makes the layout predictable for the developer."},
 ex:{ua:"Тримайся скейлу — 20 px не з нашої шкали, став 24.",
     pl:"Trzymaj się skali — 20 px nie jest z naszej skali, daj 24.",
     en:"Stick to the scale — 20 px isn't on it, make it 24."},
 note:"Правило: якщо в макеті з'явився відступ 13 px — це помилка, а не рішення.",
 nt:{pl:"Zasada: jeśli w makiecie pojawił się odstęp 13 px — to błąd, a nie decyzja.",
     en:"Rule of thumb: a 13 px gap in the layout is a mistake, not a decision."},
 d:`<div class="scale-demo">
  <div><i style="width:4px"></i><b>4</b></div>
  <div><i style="width:8px"></i><b>8</b></div>
  <div><i style="width:12px"></i><b>12</b></div>
  <div><i style="width:16px"></i><b>16</b></div>
  <div><i style="width:24px"></i><b>24</b></div>
  <div><i style="width:32px"></i><b>32</b></div>
  <div><i style="width:48px"></i><b>48</b></div>
 </div>`},

{c:"K",n:"06",en:"Column grid",alt:"layout grid, 12-col",pl:"siatka kolumnowa",
 ua:"Вертикальні колонки, до яких прив'язується контент. Стандарт вебу — 12 колонок (ділиться на 2, 3, 4, 6). Мобільний — 4 колонки.",
 o:{pl:"Pionowe kolumny, do których przypina się treść. Standard w webie to 12 kolumn (dzieli się przez 2, 3, 4, 6). Na mobile — 4 kolumny.",
    en:"Vertical columns that content snaps to. The web standard is 12 columns (divisible by 2, 3, 4, 6). On mobile — 4 columns."},
 ex:{ua:"Картка займає 4 колонки з 12 — тобто три в ряд на десктопі.",
     pl:"Karta zajmuje 4 kolumny z 12 — czyli trzy w rzędzie na desktopie.",
     en:"The card spans 4 of 12 columns — so three per row on desktop."},
 d:`<div class="colgrid">
  <div class="cg-row"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
  <div class="cg-blocks"><b style="flex:8">8 kolumn</b><b style="flex:4">4</b></div>
 </div>`},

{c:"K",n:"07",en:"Baseline grid",alt:"vertical rhythm",pl:"siatka bazowa",
 ua:"Горизонтальні лінії з кроком 4 або 8 px, на яких «сидить» текст. Дає вертикальний ритм: різні блоки вирівнюються між собою навіть у сусідніх колонках.",
 o:{pl:"Poziome linie co 4 lub 8 px, na których «siedzi» tekst. Daje rytm pionowy: różne bloki wyrównują się do siebie nawet w sąsiednich kolumnach.",
    en:"Horizontal lines every 4 or 8 px that text sits on. It creates vertical rhythm: separate blocks line up with each other even across neighbouring columns."},
 ex:{ua:"Заголовок вибивається з базової сітки — підправ line-height.",
     pl:"Nagłówek wypada z siatki bazowej — popraw line-height.",
     en:"The heading falls off the baseline grid — fix the line-height."},
 d:`<div class="baseline">
  <div class="bl-lines"></div>
  <div class="bl-txt"><b>Nagłówek sekcji</b><p>Tekst siada na liniach bazowych co 8 px.</p></div>
 </div>`},

{c:"K",n:"08",en:"Container",alt:"max-width, wrapper",pl:"kontener",
 ua:"Обмежувач ширини контенту з центруванням. Без нього на моніторі 27″ рядок тексту стає нечитабельним. Типово 1200–1440 px.",
 o:{pl:"Ogranicznik szerokości treści ze środkowaniem. Bez niego na monitorze 27″ wiersz tekstu staje się nieczytelny. Typowo 1200–1440 px.",
    en:"A max-width wrapper that centres the content. Without it a line of text becomes unreadable on a 27″ monitor. Typically 1200–1440 px."},
 ex:{ua:"Обмеж контейнер на 1280 — на широкому моніторі текст розповзається.",
     pl:"Ogranicz kontener do 1280 — na szerokim monitorze tekst się rozjeżdża.",
     en:"Cap the container at 1280 — the text sprawls on a wide monitor."},
 d:`<div class="cont-demo">
  <div class="cd-vp"><span class="cap">viewport</span>
   <div class="cd-inner">max-width 1200</div>
  </div>
 </div>`},

{c:"K",n:"09",en:"Breakpoint",alt:"media query",pl:"punkt załamania",
 ua:"Ширина екрана, на якій макет перебудовується. Не вигадуй їх з голови — став там, де ламається контент. Типово: 640 / 768 / 1024 / 1280.",
 o:{pl:"Szerokość ekranu, przy której layout się przebudowuje. Nie wymyślaj ich z głowy — stawiaj tam, gdzie treść się łamie. Typowo: 640 / 768 / 1024 / 1280.",
    en:"The screen width at which the layout rearranges. Don't invent them — put them where the content actually breaks. Typically 640 / 768 / 1024 / 1280."},
 ex:{ua:"На брейкпойнті 768 таблиця не влазить — переводимо її в картки.",
     pl:"Na punkcie załamania 768 tabela się nie mieści — zamieniamy ją na karty.",
     en:"The table doesn't fit at the 768 breakpoint — we switch it to cards."},
 d:`<div class="bp-demo">
  <div class="bp"><b>360</b><span>mobile · 4 kol.</span></div>
  <div class="bp"><b>768</b><span>tablet · 8 kol.</span></div>
  <div class="bp on"><b>1280</b><span>desktop · 12 kol.</span></div>
 </div>`},

{c:"K",n:"10",en:"Hug / Fill / Fixed",alt:"auto layout sizing",pl:"dopasuj / wypełnij / stała",
 ua:"Три режими розміру у Figma Auto Layout. Hug — обгортає вміст, Fill — розтягується на весь доступний простір, Fixed — жорстке значення. Найчастіша причина «поламаного» макета при зміні тексту.",
 o:{pl:"Trzy tryby rozmiaru w Figma Auto Layout. Hug — opina treść, Fill — rozciąga się na całą dostępną przestrzeń, Fixed — sztywna wartość. Najczęstsza przyczyna «rozjechanej» makiety przy zmianie tekstu.",
    en:"The three sizing modes in Figma Auto Layout. Hug wraps the content, Fill stretches to all available space, Fixed is a hard value. The most common reason a layout breaks when the text changes."},
 ex:{ua:"Постав тут Fill замість Fixed — на довгій назві компонент розлазиться.",
     pl:"Daj tu Fill zamiast Fixed — przy długiej nazwie komponent się rozjeżdża.",
     en:"Set this to Fill instead of Fixed — the component breaks with a long name."},
 note:"У CSS відповідники: <b>fit-content</b> · <b>flex:1</b> · фіксований <b>width</b>.",
 nt:{pl:"Odpowiedniki w CSS: <b>fit-content</b> · <b>flex:1</b> · sztywny <b>width</b>.",
     en:"CSS equivalents: <b>fit-content</b> · <b>flex:1</b> · a fixed <b>width</b>."},
 d:`<div class="col" style="max-width:250px;gap:9px">
  <div class="hff"><span class="hff-t">HUG</span><b style="width:auto">Tekst</b></div>
  <div class="hff"><span class="hff-t">FILL</span><b style="flex:1">Tekst</b></div>
  <div class="hff"><span class="hff-t">FIXED</span><b style="width:80px">Tekst</b></div>
 </div>`},

{c:"K",n:"11",en:"Constraints",alt:"anchoring, pinning",pl:"ograniczenia",
 ua:"Правило, як елемент поводиться при зміні розміру батька: приліпитись до лівого краю, до правого, розтягнутись, лишитись по центру. Основа адаптивних компонентів у Figma.",
 o:{pl:"Reguła, jak element zachowuje się przy zmianie rozmiaru rodzica: przykleić się do lewej, do prawej, rozciągnąć, zostać na środku. Podstawa responsywnych komponentów w Figmie.",
    en:"The rule for how an element behaves when its parent resizes: pin left, pin right, stretch, stay centred. The basis of responsive components in Figma."},
 ex:{ua:"Приліпи іконку до правого краю через constraints, інакше вона поїде.",
     pl:"Przypnij ikonę do prawej krawędzi przez constraints, inaczej ucieknie.",
     en:"Pin the icon to the right edge with constraints, otherwise it drifts."},
 d:`<div class="constr">
  <div class="cr-box"><i class="tl"></i><i class="tr"></i><span class="cap">pin: top · right</span></div>
  <div class="cr-arrows">→</div>
  <div class="cr-box wide"><i class="tl"></i><i class="tr"></i></div>
 </div>`},

{c:"K",n:"12",en:"Alignment",alt:"align",pl:"wyrównanie",
 ua:"Прив'язка елементів до спільної осі: ліворуч, по центру, праворуч, по верху, по базовій лінії. Найдешевший спосіб зробити макет охайним.",
 o:{pl:"Przypięcie elementów do wspólnej osi: do lewej, do środka, do prawej, do góry, do linii bazowej. Najtańszy sposób, żeby makieta wyglądała schludnie.",
    en:"Snapping elements to a shared axis: left, centre, right, top, baseline. The cheapest way to make a layout look tidy."},
 ex:{ua:"Вирівняй підписи по лівому краю — зараз кожен по-своєму.",
     pl:"Wyrównaj etykiety do lewej — teraz każda jest po swojemu.",
     en:"Align the labels to the left — right now each one does its own thing."},
 d:`<div class="align-demo">
  <div class="ad"><i style="width:70%"></i><i style="width:45%"></i><i style="width:88%"></i><span class="cap">left</span></div>
  <div class="ad ctr"><i style="width:70%"></i><i style="width:45%"></i><i style="width:88%"></i><span class="cap">center</span></div>
 </div>`},

{c:"K",n:"13",en:"Distribution",alt:"space-between, justify",pl:"rozmieszczenie",
 ua:"Як вільний простір розподіляється між елементами: рівні проміжки, притиснуто до країв, по центру. У CSS — justify-content.",
 o:{pl:"Jak wolna przestrzeń rozkłada się między elementami: równe przerwy, dociśnięte do krawędzi, na środku. W CSS — justify-content.",
    en:"How free space is distributed between items: equal gaps, pushed to the edges, centred. In CSS — justify-content."},
 ex:{ua:"Розкидай кнопки space-between — назва ліворуч, дії праворуч.",
     pl:"Rozłóż przyciski przez space-between — nazwa po lewej, akcje po prawej.",
     en:"Lay the buttons out with space-between — name on the left, actions on the right."},
 d:`<div class="col" style="max-width:240px;gap:10px">
  <div class="dist"><i></i><i></i><i></i><span class="dist-l">space-between</span></div>
  <div class="dist ctr"><i></i><i></i><i></i><span class="dist-l">center</span></div>
  <div class="dist arnd"><i></i><i></i><i></i><span class="dist-l">space-around</span></div>
 </div>`},

{c:"K",n:"14",en:"Whitespace",alt:"negative space",pl:"biała przestrzeń",
 ua:"Порожній простір як повноцінний елемент композиції. Не «незаповнене місце», а інструмент групування: те, що поруч — пов'язане, те, що далеко — ні.",
 o:{pl:"Pusta przestrzeń jako pełnoprawny element kompozycji. Nie «niezapełnione miejsce», tylko narzędzie grupowania: co blisko — jest powiązane, co daleko — nie.",
    en:"Empty space as a full member of the composition. Not unfilled area but a grouping tool: what's close is related, what's far apart isn't."},
 ex:{ua:"Не бійся порожнечі тут — вона розділяє блоки краще за лінію.",
     pl:"Nie bój się tu światła — dzieli bloki lepiej niż kreska.",
     en:"Don't be afraid of the whitespace here — it separates the blocks better than a rule."},
 note:"Польською також <b>światło</b> — типографічний термін, який дизайнери переносять на макет загалом.",
 nt:{pl:"Po polsku także <b>światło</b> — termin typograficzny, który projektanci przenoszą na cały layout.",
     en:"Polish also says <b>światło</b> — a typographic term designers apply to the whole layout."},
 d:`<div class="ws-demo">
  <div class="ws-bad"><span class="ws-t">bez światła</span><i></i><i></i><i></i><i></i><i></i><i></i></div>
  <div class="ws-good"><span class="ws-t">z grupowaniem</span><div><i></i><i></i><i></i></div><div><i></i><i></i><i></i></div></div>
 </div>`},

{c:"K",n:"15",en:"Optical alignment",alt:"visual centering",pl:"wyrównanie optyczne",
 ua:"Вирівнювання на око, а не за числами. Математично центрована іконка «Play» виглядає зміщеною ліворуч — її треба посунути вправо на 1–2 px. Око головніше за лінійку.",
 o:{pl:"Wyrównanie na oko, a nie według liczb. Matematycznie wyśrodkowana ikona «Play» wygląda na przesuniętą w lewo — trzeba ją przesunąć w prawo o 1–2 px. Oko jest ważniejsze od linijki.",
    en:"Aligning by eye rather than by numbers. A mathematically centred Play icon looks shifted left — nudge it 1–2 px right. The eye beats the ruler."},
 ex:{ua:"Іконка математично по центру, але виглядає зміщеною — посунь на 1 px оптично.",
     pl:"Ikona jest matematycznie na środku, ale wygląda na przesuniętą — przesuń ją optycznie o 1 px.",
     en:"The icon is mathematically centred but looks off — nudge it 1 px optically."},
 d:`<div class="opt-demo">
  <div><span class="opt-c math">▶</span><span class="cap">matematycznie</span></div>
  <div><span class="opt-c opt">▶</span><span class="cap">optycznie</span></div>
 </div>`},

{c:"K",n:"16",en:"Aspect ratio",alt:"proportions",pl:"proporcje",
 ua:"Співвідношення ширини до висоти: 16:9, 4:3, 1:1. Фіксуй його для зображень у сітці — інакше картки різної висоти й макет «стрибає» під час завантаження.",
 o:{pl:"Stosunek szerokości do wysokości: 16:9, 4:3, 1:1. Ustal go dla zdjęć w siatce — inaczej karty mają różną wysokość i layout «skacze» podczas ładowania.",
    en:"Width-to-height ratio: 16:9, 4:3, 1:1. Fix it for images in a grid — otherwise the cards end up different heights and the layout jumps while loading."},
 ex:{ua:"Зафіксуй пропорцію 4:3 для фото товару, бо картки стрибають.",
     pl:"Ustal proporcję 4:3 dla zdjęć produktu, bo karty skaczą.",
     en:"Lock the product photos to 4:3, the cards are jumping."},
 d:`<div class="row" style="gap:9px;align-items:flex-end">
  <div class="ar" style="width:76px;height:43px"><span>16:9</span></div>
  <div class="ar" style="width:60px;height:45px"><span>4:3</span></div>
  <div class="ar" style="width:48px;height:48px"><span>1:1</span></div>
 </div>`},

{c:"K",n:"17",en:"Overflow",alt:"clipping, scroll",pl:"przepełnienie",
 ua:"Що робити, коли вміст не влазить: обрізати (hidden), показати скрол (scroll), випустити назовні (visible). Проєктуй це свідомо — інакше вирішить браузер.",
 o:{pl:"Co zrobić, gdy treść się nie mieści: przyciąć (hidden), pokazać scroll (scroll), wypuścić na zewnątrz (visible). Zaprojektuj to świadomie — inaczej zdecyduje przeglądarka.",
    en:"What to do when content doesn't fit: clip it (hidden), show a scrollbar (scroll), let it spill out (visible). Decide deliberately — otherwise the browser decides for you."},
 ex:{ua:"Що робимо з довгою назвою — обрізаємо трьома крапками чи переносимо в два рядки?",
     pl:"Co robimy z długą nazwą — przycinamy wielokropkiem czy łamiemy na dwie linie?",
     en:"What do we do with a long name — truncate with an ellipsis or wrap to two lines?"},
 d:`<div class="row" style="gap:9px">
  <div class="ovf hid"><span>hidden</span>Bardzo długi tekst produktu</div>
  <div class="ovf scr2"><span>scroll</span>Bardzo długi tekst produktu ciąg dalszy</div>
 </div>`},

{c:"K",n:"18",en:"Z-index",alt:"stacking order",pl:"kolejność nakładania",
 ua:"Порядок шарів по глибині. У дизайн-системі має бути шкала (dropdown 100, sticky 200, modal 300, toast 400) — інакше з'являються z-index: 99999.",
 o:{pl:"Kolejność warstw w głąb. W systemie projektowym powinna być skala (dropdown 100, sticky 200, modal 300, toast 400) — inaczej pojawiają się z-index: 99999.",
    en:"The depth order of layers. A design system needs a scale (dropdown 100, sticky 200, modal 300, toast 400) — otherwise you end up with z-index: 99999."},
 ex:{ua:"Модалка ховається під липкою шапкою — z-index не з нашої шкали.",
     pl:"Modal chowa się pod sticky headerem — z-index jest spoza naszej skali.",
     en:"The modal hides under the sticky header — that z-index isn't from our scale."},
 d:`<div class="zdemo">
  <b class="z1">z 100 · dropdown</b><b class="z2">z 300 · modal</b><b class="z3">z 400 · toast</b>
 </div>`},

{c:"K",n:"19",en:"Full-bleed",alt:"edge to edge",pl:"na spad",
 ua:"Блок, що виходить за межі контейнера на всю ширину екрана. Типово для банерів і секцій з фоном. Термін прийшов із поліграфії.",
 o:{pl:"Blok wychodzący poza kontener na całą szerokość ekranu. Typowe dla banerów i sekcji z tłem. Termin przyszedł z poligrafii.",
    en:"A block that breaks out of the container to the full screen width. Typical for banners and sections with a background. The term comes from print."},
 ex:{ua:"Зроби банер на всю ширину, він не має сидіти в контейнері.",
     pl:"Zrób ten baner na spad, nie powinien siedzieć w kontenerze.",
     en:"Make that banner full-bleed, it shouldn't sit inside the container."},
 d:`<div class="cont-demo">
  <div class="cd-vp"><span class="cap">viewport</span>
   <div class="cd-bleed">full-bleed</div>
   <div class="cd-inner">kontener</div>
  </div>
 </div>`},

{c:"K",n:"20",en:"Responsive vs adaptive",alt:"fluid vs breakpoint-based",pl:"responsywny vs adaptacyjny",
 ua:"Responsive — макет тече плавно за будь-якої ширини. Adaptive — кілька фіксованих розкладок, що перемикаються на брейкпойнтах. Сучасний веб змішує обидва.",
 o:{pl:"Responsywny — layout płynie przy dowolnej szerokości. Adaptacyjny — kilka sztywnych układów przełączanych na punktach załamania. Współczesny web miesza oba.",
    en:"Responsive — the layout flows at any width. Adaptive — a few fixed layouts that switch at breakpoints. The modern web mixes both."},
 ex:{ua:"Робимо responsive, а не три фіксовані макети — інакше на планшеті буде дірка.",
     pl:"Robimy responsywnie, a nie trzy sztywne układy — inaczej na tablecie będzie dziura.",
     en:"Let's go responsive rather than three fixed layouts — otherwise there's a hole on tablet."},
 d:`<div class="col" style="max-width:250px;gap:11px">
  <div><span class="cap">responsive · płynnie</span><div class="resp"><i style="width:100%"></i><i style="width:78%"></i><i style="width:56%"></i></div></div>
  <div><span class="cap">adaptive · skokowo</span><div class="adap"><i></i><i></i><i></i></div></div>
 </div>`},

];
