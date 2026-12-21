/* H · Контент і дані. Формат запису — docs/content.md */
export default [

{c:"H",n:"01",en:"Avatar",alt:"user picture",pl:"awatar",
 ua:"Візуальне представлення людини або компанії. Fallback-ланцюжок: фото → ініціали → іконка. Ініціали мають бути детерміновані за кольором.",
 o:{pl:"Wizualna reprezentacja osoby albo firmy. Łańcuch zastępczy: zdjęcie → inicjały → ikona. Kolor inicjałów musi być deterministyczny.",
    en:"A visual stand-in for a person or company. The fallback chain: photo → initials → icon. The initials' colour has to be deterministic."},
 ex:{ua:"Хай колір ініціалів рахується з імені — інакше він стрибає при кожному рендері.",
     pl:"Niech kolor inicjałów liczy się z imienia — inaczej skacze przy każdym renderze.",
     en:"Derive the initials colour from the name — otherwise it changes on every render."},
 d:`<div class="row"><div class="av">DK</div><div class="av br">MW</div><div class="av gr sq">TI</div></div>`},

{c:"H",n:"02",en:"Avatar group",alt:"stacked avatars",pl:"grupa awatarów",
 ua:"Кілька учасників у стосі з лічильником залишку. Показуй максимум 3–5, решту — «+N».",
 o:{pl:"Kilku uczestników w stosie z licznikiem reszty. Pokazuj maksymalnie 3–5, resztę jako «+N».",
    en:"Several participants stacked with a counter for the rest. Show three to five at most and put the remainder in a '+N'."},
 ex:{ua:"Показуй 4 аватари і «+N» — далі вони просто злипаються.",
     pl:"Pokazuj 4 awatary i «+N» — dalej po prostu się zlewają.",
     en:"Show four avatars and a '+N' — beyond that they just merge together."},
 d:`<div class="avg"><div class="av">DK</div><div class="av br">MW</div><div class="av gr">AN</div><div class="av more">+6</div></div>`},

{c:"H",n:"03",en:"Chip",alt:"tag, pill, token",pl:"chip / etykieta",
 ua:"Компактний елемент: активний фільтр, тег, вибране значення. Якщо є «✕︎» — його має бути видно, що він видаляє саме чип, а не весь блок.",
 o:{pl:"Kompaktowy element: aktywny filtr, tag, wybrana wartość. Jeśli ma «✕», musi być widać, że usuwa właśnie ten chip, a nie cały blok.",
    en:"A compact element: an active filter, a tag, a selected value. If it has an ✕, it must be obvious that it removes that chip and not the whole block."},
 ex:{ua:"З чипа незрозуміло, що видалить хрестик — фільтр чи всю групу.",
     pl:"Z chipa nie wiadomo, co usunie krzyżyk — filtr czy całą grupę.",
     en:"It's not clear what that chip's ✕ removes — the filter or the whole group."},
 note:"Material розрізняє чотири типи: <b>assist, filter, input, suggestion</b>. Польською часто просто <b>tag</b> або <b>etykieta</b>.",
 nt:{pl:"Material rozróżnia cztery typy: <b>assist, filter, input, suggestion</b>. Po polsku często po prostu <b>tag</b> albo <b>etykieta</b>.",
     en:"Material distinguishes four kinds: <b>assist, filter, input, suggestion</b>. Polish often just says <b>tag</b> or <b>etykieta</b>."},
 d:`<div class="row">
  <span class="chip on">RoHS <i class="x">✕︎</i></span>
  <span class="chip">SMD 0805</span>
  <span class="chip">± 1%</span>
  <span class="chip">4,7 kΩ <i class="x">✕︎</i></span>
 </div>`},

{c:"H",n:"04",en:"Icon",alt:"glyph, symbol",pl:"ikona",
 ua:"Графічний символ. Однозначні (кошик, друк, пошук) працюють самі; решта потребує підпису. Одна сітка, одна товщина штриха на весь продукт.",
 o:{pl:"Symbol graficzny. Jednoznaczne (koszyk, drukowanie, wyszukiwanie) działają same; reszta wymaga podpisu. Jedna siatka i jedna grubość kreski w całym produkcie.",
    en:"A graphic symbol. The unambiguous ones (cart, print, search) work alone; the rest need a label. One grid and one stroke weight across the whole product."},
 ex:{ua:"Ці іконки з різних наборів — товщина штриха не збігається.",
     pl:"Te ikony są z różnych zestawów — grubość kreski się nie zgadza.",
     en:"Those icons come from different sets — the stroke weights don't match."},
 d:`<div class="row" style="font-size:18px;gap:14px;color:var(--pcb)"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="6.4"/><path d="m20 20-4.4-4.4"/></svg> <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="9.5" cy="20" r="1.3"/><circle cx="18" cy="20" r="1.3"/><path d="M2 3h2.6l2.7 12.3a1.4 1.4 0 0 0 1.4 1.1h8.6a1.4 1.4 0 0 0 1.4-1.1L21 7.2H6"/></svg> <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5v12M7.2 11.2 12 16l4.8-4.8M4 20.5h16"/></svg> <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.1"/><path d="M12 2.4v3M12 18.6v3M2.4 12h3M18.6 12h3M5.2 5.2l2.1 2.1M16.7 16.7l2.1 2.1M18.8 5.2l-2.1 2.1M7.3 16.7l-2.1 2.1"/></svg> <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.2S3.9 15 3.9 9.4A4.6 4.6 0 0 1 12 6.6a4.6 4.6 0 0 1 8.1 2.8c0 5.6-8.1 10.8-8.1 10.8Z"/></svg> ⚑︎</div>`},

{c:"H",n:"05",en:"Thumbnail",alt:"preview image",pl:"miniatura",
 ua:"Зменшене зображення товару або файлу. Однакове співвідношення сторін для всієї сітки — інакше картки «стрибають».",
 o:{pl:"Pomniejszony obraz produktu albo pliku. Jednakowe proporcje w całej siatce — inaczej karty «skaczą».",
    en:"A shrunken image of a product or file. Keep the aspect ratio identical across the grid — otherwise the cards jump."},
 ex:{ua:"Мініатюри різних пропорцій — сітка через це стрибає.",
     pl:"Miniatury mają różne proporcje — przez to siatka skacze.",
     en:"The thumbnails have different ratios — that's what's making the grid jump."},
 d:`<div class="row"><div class="thumb"></div><div class="thumb"></div><div class="thumb"></div></div>`},

{c:"H",n:"06",en:"Carousel",alt:"slider, image rotator",pl:"karuzela",
 ua:"Горизонтальна стрічка контенту. Автопрокрутка шкодить: користувач не встигає прочитати, а перший слайд бачать ~90%, останній — 1%.",
 o:{pl:"Pozioma wstęga treści. Autoprzewijanie szkodzi: użytkownik nie zdąży przeczytać, a pierwszy slajd widzi ~90%, ostatni — 1%.",
    en:"A horizontal ribbon of content. Auto-rotation hurts: people can't finish reading, and while ~90% see the first slide, only 1% see the last."},
 ex:{ua:"Вимкни автопрокрутку — останній слайд однаково бачить 1%.",
     pl:"Wyłącz autoprzewijanie — ostatni slajd i tak widzi 1%.",
     en:"Turn off the auto-rotation — only 1% ever see the last slide anyway."},
 d:`<div class="carou"><div class="fr"><div></div><div></div><div style="opacity:.5"></div></div>
  <div class="dt"><i class="on"></i><i></i><i></i><i></i></div>
 </div>`},

{c:"H",n:"07",en:"Chart",alt:"graph, data visualization",pl:"wykres",
 ua:"Візуалізація даних. Тип обирається за задачею: динаміка — лінія, порівняння — стовпці, частка — не пиріг, а стовпчик.",
 o:{pl:"Wizualizacja danych. Typ dobiera się do zadania: dynamika — linia, porównanie — słupki, udział — nie kołowy, tylko słupek.",
    en:"Data visualisation. Pick the type to fit the job: a line for change over time, bars for comparison, and for shares a bar rather than a pie."},
 ex:{ua:"Пиріг тут не читається — постав стовпчики, їх порівнюють очима.",
     pl:"Kołowy się tu nie czyta — daj słupki, one porównują się wzrokiem.",
     en:"The pie doesn't read here — use bars, the eye can compare them."},
 d:`<div class="chart"><b style="height:32%"></b><b style="height:52%"></b><b style="height:44%"></b><b style="height:78%"></b><b style="height:64%"></b><b style="height:96%"></b></div>`},

{c:"H",n:"08",en:"Stat",alt:"KPI card, metric",pl:"kafelek ze wskaźnikiem",
 ua:"Одне число з підписом і зміною. Без порівняння (з минулим періодом чи планом) число нічого не означає.",
 o:{pl:"Jedna liczba z podpisem i zmianą. Bez porównania (z poprzednim okresem albo planem) liczba nic nie znaczy.",
    en:"One number with a label and a delta. Without a comparison — to the previous period or to plan — the number means nothing."},
 ex:{ua:"Саме число нічого не каже — додай порівняння з минулим місяцем.",
     pl:"Sama liczba nic nie mówi — dodaj porównanie z poprzednim miesiącem.",
     en:"The number alone says nothing — add a comparison with last month."},
 d:`<div class="stat"><div class="k">Zamówienia / 30 dni</div><div class="v">1 284</div><div class="d">▲ 12,4% wobec sierpnia</div></div>`},

{c:"H",n:"09",en:"Timeline",alt:"activity feed, history",pl:"oś czasu",
 ua:"Хронологія подій. Для замовлень — стандарт відображення статусу: що вже сталось, що зараз, що далі.",
 o:{pl:"Chronologia zdarzeń. Dla zamówień to standardowy sposób pokazania statusu: co już się stało, co dzieje się teraz, co dalej.",
    en:"A chronology of events. For orders it's the standard way to show status: what has happened, what's happening now, what comes next."},
 ex:{ua:"Статус замовлення покажи віссю часу — видно, що вже було і що далі.",
     pl:"Status zamówienia pokaż osią czasu — widać, co już było i co dalej.",
     en:"Show the order status as a timeline — you can see what's done and what's next."},
 d:`<div class="tml">
  <div class="on"><b>Zamówienie przyjęte</b><small>12.09 · 09:42</small></div>
  <div class="on"><b>Skompletowane</b><small>12.09 · 14:10</small></div>
  <div><b>Wysłane</b><small>oczekuje</small></div>
 </div>`},

{c:"H",n:"10",en:"Kbd",alt:"keyboard key",pl:"klawisz skrótu",
 ua:"Позначення клавіші в тексті. Показуй скорочення поруч із дією в меню — так вони вивчаються без окремої довідки.",
 o:{pl:"Oznaczenie klawisza w tekście. Pokazuj skrót obok akcji w menu — wtedy uczą się go bez osobnej pomocy.",
    en:"A keyboard key rendered in text. Show the shortcut next to the action in the menu — that's how people learn it without a help page."},
 ex:{ua:"Постав скорочення поруч із дією в меню — так їх запам'ятовують.",
     pl:"Daj skrót obok akcji w menu — tak się je zapamiętuje.",
     en:"Put the shortcut next to the action in the menu — that's how they stick."},
 d:`<div class="row"><kbd class="k">⌘︎</kbd><span class="cap">+</span><kbd class="k">K</kbd><span class="cap" style="margin-left:8px">otwórz wyszukiwarkę</span></div>`},

{c:"H",n:"11",en:"Code block",alt:"snippet, pre",pl:"blok kodu",
 ua:"Моноширинний блок з підсвіткою і кнопкою копіювання. У документації дизайн-системи — головний носій прикладів.",
 o:{pl:"Blok o stałej szerokości znaku z podświetleniem składni i przyciskiem kopiowania. W dokumentacji systemu projektowego to główny nośnik przykładów.",
    en:"A monospaced block with syntax highlighting and a copy button. In design-system documentation it's the main vehicle for examples."},
 ex:{ua:"Додай кнопку копіювання до блоку коду — без неї виділяти незручно.",
     pl:"Dodaj przycisk kopiowania do bloku kodu — bez niego zaznaczanie jest niewygodne.",
     en:"Add a copy button to the code block — selecting it by hand is a pain."},
 d:`<pre class="code2"><span class="c">// wariant przycisku</span>
&lt;Button variant=<span class="s">"primary"</span>
        size=<span class="s">"md"</span> /&gt;</pre>`},

{c:"H",n:"12",en:"Truncation",alt:"ellipsis, line clamp",pl:"skracanie tekstu",
 ua:"Обрізка довгого тексту з «…». Обрізаний текст має бути доступний повністю — через tooltip або розкриття. У таблицях обрізай з кінця, не з середини.",
 o:{pl:"Skracanie długiego tekstu wielokropkiem. Skrócony tekst musi być gdzieś dostępny w całości — przez podpowiedź albo rozwinięcie. W tabelach skracaj od końca, nie ze środka.",
    en:"Cutting long text with an ellipsis. The full text has to be available somewhere — a tooltip or an expand. In tables truncate at the end, not in the middle."},
 ex:{ua:"Обрізаний символ не видно повністю — додай tooltip з повною назвою.",
     pl:"Nie widać pełnego symbolu po skróceniu — dodaj podpowiedź z pełną nazwą.",
     en:"The truncated part number isn't recoverable — add a tooltip with the full name."},
 d:`<div class="trunc">
  <div class="one">Rezystor grubowarstwowy SMD 4,7 kΩ 0805 ±1% 125 mW</div>
  <div class="two">Rezystor grubowarstwowy SMD 4,7 kΩ 0805 ±1% 125 mW, temperatura pracy −55…+155°C, zgodny z RoHS i REACH, opakowanie 5 000 szt.</div>
 </div>`},

];
