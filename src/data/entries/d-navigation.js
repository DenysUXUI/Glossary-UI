/* D · Навігація. Формат запису — docs/content.md */
export default [

{c:"D",n:"01",en:"Header",alt:"top bar, app bar, navbar",pl:"nagłówek",
 ua:"Верхня смуга: логотип, пошук, акаунт, кошик. Найдорожча нерухомість екрана — сюди йде лише те, що потрібне на будь-якій сторінці.",
 o:{pl:"Górny pasek: logo, wyszukiwarka, konto, koszyk. Najdroższa nieruchomość na ekranie — trafia tu tylko to, co jest potrzebne na każdej stronie.",
    en:"The top bar: logo, search, account, cart. The most expensive real estate on the screen — only what's needed on every page belongs here."},
 ex:{ua:"У шапці забагато всього — лиши те, що треба на кожній сторінці.",
     pl:"W nagłówku jest za dużo — zostaw to, co potrzebne na każdej stronie.",
     en:"There's too much in the header — keep only what's needed on every page."},
 d:`<div class="scene"><div style="display:flex;align-items:center;gap:7px;padding:8px 9px;border-bottom:1px solid var(--line)">
   <b style="font:600 11px var(--mono);color:var(--pcb)">LOGO</b>
   <div style="flex:1;height:19px;border:1px solid var(--line);border-radius:2px;background:var(--well)"></div>
   <span style="font-size:12px">☰</span><span style="font-size:12px"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="9.5" cy="20" r="1.3"/><circle cx="18" cy="20" r="1.3"/><path d="M2 3h2.6l2.7 12.3a1.4 1.4 0 0 0 1.4 1.1h8.6a1.4 1.4 0 0 0 1.4-1.1L21 7.2H6"/></svg></span>
  </div>
  <div class="pg"><div class="bar m"></div><div class="bar"></div><div class="bar s"></div></div>
 </div>`},

{c:"D",n:"02",en:"Footer",alt:"page footer",pl:"stopka",
 ua:"Низ сторінки: правова інформація, контакти, карта сайту. Для B2B — місце для NIP, умов оплати й сертифікатів.",
 o:{pl:"Dół strony: informacje prawne, kontakt, mapa serwisu. W B2B to miejsce na NIP, warunki płatności i certyfikaty.",
    en:"The bottom of the page: legal information, contacts, sitemap. In B2B it's where the tax ID, payment terms and certificates go."},
 ex:{ua:"Винеси NIP і умови оплати в стопку — у B2B це шукають саме там.",
     pl:"Wynieś NIP i warunki płatności do stopki — w B2B szuka się tego właśnie tam.",
     en:"Move the tax ID and payment terms to the footer — in B2B that's where people look."},
 d:`<div class="scene"><div class="pg"><div class="bar m"></div><div class="bar s"></div></div>
  <div style="position:absolute;left:0;right:0;bottom:0;background:var(--ink);color:#fff;padding:9px;font-size:9px;font-family:var(--mono);line-height:1.7">
   O firmie · Kontakt · Regulamin<br>Polityka prywatności · NIP 727-012-46-05
  </div>
 </div>`},

{c:"D",n:"03",en:"Sidebar",alt:"side navigation, drawer nav",pl:"panel boczny",
 ua:"Вертикальна навігація зліва. Для глибоких каталогів краще за горизонтальне меню: витримує 3 рівні вкладеності без мега-меню.",
 o:{pl:"Nawigacja pionowa po lewej. Do głębokich katalogów lepsza niż menu poziome: wytrzymuje 3 poziomy zagnieżdżenia bez mega menu.",
    en:"Vertical navigation on the left. Better than a horizontal menu for deep catalogues: it handles three levels of nesting without a mega menu."},
 ex:{ua:"Для трьох рівнів каталогу бери сайдбар, горизонтальне меню не витягне.",
     pl:"Przy trzech poziomach katalogu weź panel boczny, poziome menu tego nie udźwignie.",
     en:"With three catalogue levels use a sidebar, a horizontal menu won't cope."},
 d:`<div class="scene"><div style="display:flex;height:100%">
  <div style="width:40%;background:var(--well);border-right:1px solid var(--line);padding:8px;font-size:9.5px;line-height:2">
   <div style="color:var(--pcb);font-weight:600">Rezystory</div>
   <div style="color:var(--muted)">Kondensatory</div>
   <div style="color:var(--muted)">Złącza</div>
   <div style="color:var(--muted)">Narzędzia</div>
  </div>
  <div class="pg" style="flex:1"><div class="bar m"></div><div class="bar"></div><div class="bar s"></div></div>
 </div></div>`},

{c:"D",n:"04",en:"Navigation rail",alt:"icon rail",pl:"wąski pasek nawigacji",
 ua:"Вузька смуга з іконками + підписами. Компроміс між сайдбаром і бургером на планшетах та широких десктопах.",
 o:{pl:"Wąski pasek z ikonami i podpisami. Kompromis między panelem bocznym a hamburgerem na tabletach i szerokich desktopach.",
    en:"A narrow strip of icons with labels. The compromise between a sidebar and a hamburger on tablets and wide desktops."},
 ex:{ua:"На планшеті постав nav rail — сайдбар з'їдає пів екрана.",
     pl:"Na tablecie daj wąski pasek nawigacji — panel boczny zjada pół ekranu.",
     en:"Use a navigation rail on tablet — the sidebar eats half the screen."},
 d:`<div class="rail">
  <div class="on"><b>▤︎</b>Katalog</div><div><b><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.2S3.9 15 3.9 9.4A4.6 4.6 0 0 1 12 6.6a4.6 4.6 0 0 1 8.1 2.8c0 5.6-8.1 10.8-8.1 10.8Z"/></svg></b>Schowek</div><div><b><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="9.5" cy="20" r="1.3"/><circle cx="18" cy="20" r="1.3"/><path d="M2 3h2.6l2.7 12.3a1.4 1.4 0 0 0 1.4 1.1h8.6a1.4 1.4 0 0 0 1.4-1.1L21 7.2H6"/></svg></b>Koszyk</div><div><b>☰</b>Konto</div>
 </div>`},

{c:"D",n:"05",en:"Tabs",alt:"tab bar, tabbed panels",pl:"zakładki",
 ua:"Перемикання між рівнозначними панелями в межах одного контексту. URL має змінюватись — інакше вкладку не поділишся посиланням.",
 o:{pl:"Przełączanie między równorzędnymi panelami w jednym kontekście. URL musi się zmieniać — inaczej nie da się wysłać linku do zakładki.",
    en:"Switching between equally ranked panels within one context. The URL has to change — otherwise you can't share a link to a tab."},
 ex:{ua:"Вкладка не міняє URL — посиланням на неї не поділишся.",
     pl:"Zakładka nie zmienia adresu — nie da się jej wysłać linkiem.",
     en:"The tab doesn't change the URL — you can't share a link to it."},
 note:"Польською <b>zakładki</b>. Слово <b>karty</b> теж трапляється, але воно ж означає «cards» — уточнюй контекст.",
 nt:{pl:"Po polsku <b>zakładki</b>. Słowo <b>karty</b> też się pojawia, ale oznacza również «cards» — doprecyzuj kontekst.",
     en:"Polish uses <b>zakładki</b>. You'll also hear <b>karty</b>, but that also means cards — check the context."},
 d:`<div class="tabs">
  <input type="radio" name="tb" id="t1" checked><input type="radio" name="tb" id="t2"><input type="radio" name="tb" id="t3">
  <div class="tl"><label for="t1">Opis</label><label for="t2">Parametry</label><label for="t3">Do pobrania</label></div>
  <div class="tp p1">Rezystor grubowarstwowy SMD, tolerancja ±1%.</div>
  <div class="tp p2">4,7 kΩ · 0805 · 125 mW · ±100 ppm/K</div>
  <div class="tp p3">Karta katalogowa (PDF) · Model 3D STEP</div>
 </div>`},

{c:"D",n:"06",en:"Breadcrumb",alt:"breadcrumb trail",pl:"okruszki",
 ua:"Шлях по ієрархії. Критично для каталогів з глибокою вкладеністю — показує, де ти, і дає вихід на рівень вище одним кліком.",
 o:{pl:"Ścieżka po hierarchii. Krytyczna w katalogach o głębokim zagnieżdżeniu — pokazuje, gdzie jesteś, i daje wyjście poziom wyżej jednym kliknięciem.",
    en:"The trail through the hierarchy. Critical in deeply nested catalogues — it shows where you are and gets you one level up in a single click."},
 ex:{ua:"Додай okruszki — з четвертого рівня каталогу нема як вийти вгору.",
     pl:"Dodaj okruszki — z czwartego poziomu katalogu nie da się wyjść wyżej.",
     en:"Add breadcrumbs — there's no way up from the fourth catalogue level."},
 note:"Повна форма — <b>nawigacja okruszkowa</b>. У командах кажуть <b>okruszki</b> або просто <b>breadcrumbs</b>.",
 nt:{pl:"Pełna forma to <b>nawigacja okruszkowa</b>. W zespołach mówi się <b>okruszki</b> albo po prostu <b>breadcrumbs</b>.",
     en:"The full Polish term is <b>nawigacja okruszkowa</b>. Teams say <b>okruszki</b> or just <b>breadcrumbs</b>."},
 d:`<div class="crumb"><a>Katalog</a> › <a>Rezystory</a> › <a>SMD</a> › <b>0805</b></div>`},

{c:"D",n:"07",en:"Pagination",alt:"pager",pl:"paginacja",
 ua:"Розбиття довгого списку на сторінки. Для B2B-каталогів краще за нескінченний скрол: можна повернутись на сторінку 7 і зберегти позицію.",
 o:{pl:"Podział długiej listy na strony. W katalogach B2B lepsza niż nieskończone przewijanie: można wrócić na stronę 7 i zachować pozycję.",
    en:"Splitting a long list into pages. Better than infinite scroll for B2B catalogues: you can go back to page 7 and keep your place."},
 ex:{ua:"Тут краще пагінація, а не нескінченний скрол — люди вертаються на сторінку 7.",
     pl:"Tu lepsza będzie paginacja, a nie nieskończone przewijanie — ludzie wracają na stronę 7.",
     en:"Pagination beats infinite scroll here — people come back to page 7."},
 note:"Синонім — <b>stronicowanie</b>. Обидва вживані.",
 nt:{pl:"Synonim — <b>stronicowanie</b>. Oba są w użyciu.",
     en:"A synonym in Polish is <b>stronicowanie</b>. Both are in use."},
 d:`<div class="pag"><a>‹</a><a>1</a><a class="on">2</a><a>3</a><a>4</a><span>…</span><a>28</a><a>›</a></div>`},

{c:"D",n:"08",en:"Dropdown menu",alt:"menu, action menu",pl:"menu rozwijane",
 ua:"Список дій, що відкривається з кнопки. Групуй за смислом, розділяй сепаратором, деструктивну дію — вниз і червоним.",
 o:{pl:"Lista akcji otwierana z przycisku. Grupuj według sensu, rozdzielaj separatorem, akcję niszczącą daj na dół i na czerwono.",
    en:"A list of actions opened from a button. Group by meaning, separate with a divider, put the destructive action last and in red."},
 ex:{ua:"«Usuń» перенеси вниз меню і відділи сепаратором.",
     pl:"«Usuń» przenieś na dół menu i oddziel separatorem.",
     en:"Move 'Delete' to the bottom of the menu and separate it with a divider."},
 d:`<div class="menu">
  <a><span>Edytuj</span><kbd>⌘︎E</kbd></a>
  <a><span>Duplikuj</span><kbd>⌘︎D</kbd></a>
  <a><span>Eksportuj CSV</span></a>
  <hr><a class="dg"><span>Usuń</span><kbd>⌫︎</kbd></a>
 </div>`},

{c:"D",n:"09",en:"Context menu",alt:"right-click menu",pl:"menu kontekstowe",
 ua:"Меню по правому кліку, прив'язане до конкретного об'єкта. Ніколи не єдиний спосіб дістатись дії — на тач-пристроях його немає.",
 o:{pl:"Menu spod prawego przycisku myszy, przypięte do konkretnego obiektu. Nigdy nie może być jedyną drogą do akcji — na urządzeniach dotykowych go nie ma.",
    en:"A right-click menu tied to a specific object. It must never be the only route to an action — touch devices don't have it."},
 ex:{ua:"Дія доступна тільки з правого кліку — на тачі до неї не дістатись.",
     pl:"Akcja jest tylko pod prawym kliknięciem — na dotyku nie da się do niej dojść.",
     en:"That action is right-click only — there's no way to reach it on touch."},
 d:`<div class="scene"><div class="pg"><div class="bar m"></div><div class="bar"></div></div>
  <div class="menu" style="position:absolute;left:38px;top:38px;width:120px">
   <a style="font-size:11px"><span>Kopiuj symbol</span></a>
   <a style="font-size:11px"><span>Dodaj do BOM</span></a>
   <hr><a class="dg" style="font-size:11px"><span>Usuń</span></a>
  </div>
 </div>`},

{c:"D",n:"10",en:"Mega menu",alt:"wide dropdown nav",pl:"mega menu",
 ua:"Широка панель з усіма категоріями одразу. Виправдана в каталогах на сотні розділів; вимагає затримки перед відкриттям (~150 мс), щоб не спрацьовувати випадково.",
 o:{pl:"Szeroki panel ze wszystkimi kategoriami naraz. Uzasadniony w katalogach o setkach działów; wymaga opóźnienia przed otwarciem (~150 ms), żeby nie odpalał się przypadkiem.",
    en:"A wide panel showing every category at once. Justified in catalogues with hundreds of sections; needs a delay before opening (~150 ms) so it doesn't fire by accident."},
 ex:{ua:"Мега-меню вискакує від випадкового руху — постав затримку 150 мс.",
     pl:"Mega menu odpala się od przypadkowego ruchu — daj opóźnienie 150 ms.",
     en:"The mega menu fires on an accidental sweep — add a 150 ms delay."},
 d:`<div class="scene"><div style="padding:7px 9px;border-bottom:1px solid var(--line);font-size:9.5px;font-family:var(--mono);color:var(--pcb)">Katalog ▾</div>
  <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:7px;padding:9px;font-size:8.5px;line-height:1.9;color:var(--muted)">
   <div><b style="color:var(--ink)">Bierne</b><br>Rezystory<br>Kondensatory</div>
   <div><b style="color:var(--ink)">Aktywne</b><br>Diody<br>Tranzystory</div>
   <div><b style="color:var(--ink)">Mech.</b><br>Złącza<br>Obudowy</div>
  </div>
 </div>`},

{c:"D",n:"11",en:"Stepper (progress steps)",alt:"wizard, progress indicator",pl:"wskaźnik kroków",
 ua:"Показує, де користувач у багатокроковому процесі. Обов'язковий у чекауті: знімає тривогу «скільки ще залишилось».",
 o:{pl:"Pokazuje, gdzie użytkownik jest w wielokrokowym procesie. Obowiązkowy w koszyku: zdejmuje niepokój «ile jeszcze zostało».",
    en:"Shows where the user is in a multi-step process. Mandatory at checkout: it removes the 'how much is left' anxiety."},
 ex:{ua:"Додай індикатор кроків у чекаут — люди не знають, скільки ще лишилось.",
     pl:"Dodaj wskaźnik kroków w koszyku — ludzie nie wiedzą, ile jeszcze zostało.",
     en:"Add a step indicator to checkout — people don't know how much is left."},
 d:`<div class="steps">
  <div class="s done"><b>✓︎</b><span>Koszyk</span></div><div class="ln done"></div>
  <div class="s now"><b>2</b><span>Dostawa</span></div><div class="ln"></div>
  <div class="s"><b>3</b><span>Płatność</span></div>
 </div>`},

{c:"D",n:"12",en:"Command palette",alt:"quick actions, ⌘︎K",pl:"paleta poleceń",
 ua:"Пошук по всіх діях застосунку з клавіатури. Прискорювач для досвідчених — ніколи не єдиний шлях до функції.",
 o:{pl:"Wyszukiwanie wszystkich akcji aplikacji z klawiatury. Przyspieszacz dla zaawansowanych — nigdy jedyna droga do funkcji.",
    en:"Keyboard search across every action in the app. An accelerator for power users — never the only way to a feature."},
 ex:{ua:"Палітра команд це прискорювач, а не єдиний шлях — лиши функцію і в меню.",
     pl:"Paleta poleceń to przyspieszacz, a nie jedyna droga — zostaw funkcję też w menu.",
     en:"The command palette is an accelerator, not the only route — keep the feature in the menu too."},
 d:`<div class="cmdk">
  <div class="q"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="6.4"/><path d="m20 20-4.4-4.4"/></svg> zam…</div>
  <div class="g">ZAMÓWIENIA</div>
  <div class="it on"><span>Nowe zamówienie</span><span style="font-family:var(--mono);font-size:10px;color:var(--muted)">⌘︎N</span></div>
  <div class="it"><span>Historia zamówień</span></div>
  <div class="g">USTAWIENIA</div>
  <div class="it"><span>Zamknij konto</span></div>
 </div>`},

{c:"D",n:"13",en:"Toolbar",alt:"action bar",pl:"pasek narzędzi",
 ua:"Група інструментів над контентом. Порядок = частота використання, не алфавіт.",
 o:{pl:"Grupa narzędzi nad treścią. Kolejność wynika z częstotliwości użycia, nie z alfabetu.",
    en:"A group of tools above the content. Order by how often things are used, not alphabetically."},
 ex:{ua:"Переставь інструменти за частотою використання, а не за абеткою.",
     pl:"Poprzestawiaj narzędzia według częstotliwości użycia, a nie alfabetycznie.",
     en:"Reorder the toolbar by frequency of use, not alphabetically."},
 d:`<div class="tbar">
  <button class="on"><b>B</b></button><button><i>I</i></button><button><u>U</u></button>
  <div class="sp"></div><button>≡</button><button>⌸︎</button><button><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13.8a4 4 0 0 0 5.7 0l2.6-2.6a4 4 0 0 0-5.7-5.7l-1.3 1.3"/><path d="M14 10.2a4 4 0 0 0-5.7 0l-2.6 2.6a4 4 0 0 0 5.7 5.7l1.3-1.3"/></svg></button>
 </div>`},

{c:"D",n:"14",en:"Bottom navigation",alt:"tab bar (mobile)",pl:"dolna nawigacja",
 ua:"3–5 головних розділів у зоні великого пальця. Не для дій — тільки для навігації верхнього рівня.",
 o:{pl:"3–5 głównych działów w zasięgu kciuka. Nie do akcji — wyłącznie do nawigacji najwyższego poziomu.",
    en:"Three to five main sections within thumb reach. Not for actions — top-level navigation only."},
 ex:{ua:"У нижній навігації має бути максимум 5 розділів, і жодних дій.",
     pl:"W dolnej nawigacji ma być maksymalnie 5 działów i żadnych akcji.",
     en:"Bottom navigation takes five sections maximum, and no actions."},
 d:`<div class="bnav">
  <div class="on"><b>⌂︎</b>Start</div><div><b>▤︎</b>Katalog</div><div><b><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="9.5" cy="20" r="1.3"/><circle cx="18" cy="20" r="1.3"/><path d="M2 3h2.6l2.7 12.3a1.4 1.4 0 0 0 1.4 1.1h8.6a1.4 1.4 0 0 0 1.4-1.1L21 7.2H6"/></svg></b>Koszyk</div><div><b>☰</b>Konto</div>
 </div>`},

{c:"D",n:"15",en:"Hamburger menu",alt:"nav toggle",pl:"menu hamburgerowe",
 ua:"Іконка з трьох ліній, що ховає навігацію. На мобільному — норма, на десктопі — свідомо приховує розділи й падає їхнє використання.",
 o:{pl:"Ikona z trzech kresek chowająca nawigację. Na mobile to norma, na desktopie świadomie ukrywa działy i ich użycie spada.",
    en:"The three-line icon that hides the navigation. Normal on mobile; on desktop it deliberately hides sections and their usage drops."},
 ex:{ua:"На десктопі не ховай розділи в бургер — їх перестануть відкривати.",
     pl:"Na desktopie nie chowaj działów do hamburgera — przestaną je otwierać.",
     en:"Don't hide the sections behind a hamburger on desktop — people stop opening them."},
 d:`<div class="row"><button class="b b-s b-i" aria-label="Menu">☰</button><span class="cap">≡ ukryta nawigacja</span></div>`},

{c:"D",n:"16",en:"Skip link",alt:"skip to content",pl:"link pomijający",
 ua:"Прихована ланка, що з'являється на першому Tab і веде одразу до контенту. Обов'язкова за WCAG 2.4.1 — часто забувають.",
 o:{pl:"Ukryty odnośnik, który pojawia się przy pierwszym Tabie i prowadzi wprost do treści. Wymagany przez WCAG 2.4.1 — często się o nim zapomina.",
    en:"A hidden link that appears on the first Tab press and jumps straight to the content. Required by WCAG 2.4.1 — and routinely forgotten."},
 ex:{ua:"Бракує skip link — з клавіатури доводиться протабати все меню.",
     pl:"Brakuje linku pomijającego — z klawiatury trzeba przetabować całe menu.",
     en:"There's no skip link — from the keyboard you have to tab through the whole menu."},
 d:`<div class="row"><span class="skip">Przejdź do treści</span></div>`},

];
