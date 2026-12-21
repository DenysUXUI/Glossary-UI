/* I · E-commerce. Формат запису — docs/content.md */
export default [

{c:"I",n:"01",en:"Product card",alt:"product tile",pl:"karta produktu",
 ua:"Товар у списку. Для B2B пріоритет інший, ніж у B2C: символ, наявність, ціна за штуку й ціна за упаковку важливіші за велике фото.",
 o:{pl:"Produkt na liście. W B2B priorytet jest inny niż w B2C: symbol, dostępność, cena za sztukę i cena za opakowanie ważniejsze niż duże zdjęcie.",
    en:"A product in a list. B2B priorities differ from B2C: the part number, availability, unit price and pack price matter more than a big photo."},
 ex:{ua:"На картці спершу символ і наявність, а вже потім фото — це B2B.",
     pl:"Na karcie najpierw symbol i dostępność, a dopiero potem zdjęcie — to jest B2B.",
     en:"On the card lead with the part number and stock, then the photo — this is B2B."},
 d:`<div class="pcard"><div class="im"></div>
  <div class="sym">RS-4K7-0805</div>
  <h4>Rezystor SMD 4,7 kΩ ±1%</h4>
  <span class="pill ok" style="font-size:10px;padding:2px 7px"><i></i>2 400 szt.</span>
  <div class="pr" style="margin-top:7px">0,08 zł <s>0,11 zł</s></div>
 </div>`},

{c:"I",n:"02",en:"Product listing",alt:"SERP, category page",pl:"listing produktów",
 ua:"Сторінка результатів. Три речі вирішують усе: релевантність сортування за замовчуванням, щільність рядка й швидкість фільтрів.",
 o:{pl:"Strona wyników. Decydują trzy rzeczy: trafność domyślnego sortowania, gęstość wiersza i szybkość filtrów.",
    en:"The results page. Three things decide everything: the relevance of the default sort, the row density and the speed of the filters."},
 ex:{ua:"На лістингу вирішує щільність рядка — інженер хоче бачити 30 позицій, не 8.",
     pl:"Na listingu decyduje gęstość wiersza — inżynier chce widzieć 30 pozycji, nie 8.",
     en:"Row density decides the listing — an engineer wants 30 items visible, not 8."},
 note:"У внутрішній мові — <b>listing</b> або <b>wyniki wyszukiwania</b> (SERP).",
 nt:{pl:"W mowie wewnętrznej — <b>listing</b> albo <b>wyniki wyszukiwania</b> (SERP).",
     en:"Internally people say <b>listing</b> or <b>wyniki wyszukiwania</b> (SERP)."},
 d:`<div class="scene"><div style="padding:7px 9px;border-bottom:1px solid var(--line);font-size:9px;font-family:var(--mono);color:var(--muted)">1 240 wyników · trafność ▾</div>
  <div style="display:flex;height:calc(100% - 26px)">
   <div style="width:34%;background:var(--well);border-right:1px solid var(--line);padding:7px;font-size:8px;color:var(--muted);line-height:2">■ SMD<br>□ THT<br>■ RoHS</div>
   <div style="flex:1;padding:7px;font-size:8px;line-height:1.9;color:var(--muted)">
    <div style="border-bottom:1px solid var(--line-soft);padding-bottom:4px;margin-bottom:4px">RS-4K7 · 0,08 zł</div>
    <div style="border-bottom:1px solid var(--line-soft);padding-bottom:4px;margin-bottom:4px">RS-10K · 0,08 zł</div>
    <div>RS-1K0 · 0,09 zł</div>
   </div>
  </div>
 </div>`},

{c:"I",n:"03",en:"Facets",alt:"filters, parametric search",pl:"filtry parametryczne",
 ua:"Фільтри за параметрами з лічильниками. У B2B-каталогах — головний інструмент пошуку. Ніколи не показуй опцію, що дає 0 результатів.",
 o:{pl:"Filtry po parametrach z licznikami. W katalogach B2B to główne narzędzie wyszukiwania. Nigdy nie pokazuj opcji, która daje 0 wyników.",
    en:"Parametric filters with counts. In B2B catalogues this is the main search tool. Never show an option that returns zero results."},
 ex:{ua:"Не показуй фасети з нулем результатів — це глухий кут.",
     pl:"Nie pokazuj filtrów z zerem wyników — to ślepy zaułek.",
     en:"Don't show facets with zero results — that's a dead end."},
 d:`<div class="facet"><div class="ft">Tolerancja</div>
  <label><input type="checkbox" checked> ±1% <span>842</span></label>
  <label><input type="checkbox"> ±5% <span>318</span></label>
  <label><input type="checkbox"> ±0,1% <span>64</span></label>
  <div class="ft" style="margin-top:9px">Moc</div>
  <label><input type="checkbox"> 0,125 W <span>410</span></label>
 </div>`},

{c:"I",n:"04",en:"Sort control",alt:"sort by",pl:"sortowanie",
 ua:"Порядок результатів. Значення за замовчуванням має бути явно підписане — «trafność», а не порожнє поле.",
 o:{pl:"Kolejność wyników. Wartość domyślna musi być wprost podpisana — «trafność», a nie puste pole.",
    en:"The order of results. The default has to be labelled explicitly — 'relevance', not an empty field."},
 ex:{ua:"Підпиши сортування за замовчуванням — порожнє поле нічого не пояснює.",
     pl:"Podpisz domyślne sortowanie — puste pole nic nie tłumaczy.",
     en:"Label the default sort — an empty field explains nothing."},
 d:`<div class="row"><span class="cap">Sortuj</span>
  <select class="sel" style="width:auto"><option>Trafność</option><option>Cena rosnąco</option><option>Dostępność</option></select>
 </div>`},

{c:"I",n:"05",en:"Quantity selector",alt:"qty stepper",pl:"wybór ilości",
 ua:"Кількість товару. Для дистрибуції обов'язково: крок = кратність упаковки, мінімум = MOQ, і підказка, що саме буде додано.",
 o:{pl:"Ilość towaru. W dystrybucji obowiązkowo: krok = wielokrotność opakowania, minimum = MOQ, plus podpowiedź, co dokładnie zostanie dodane.",
    en:"The product quantity. In distribution this is mandatory: the step equals the pack multiple, the minimum is the MOQ, plus a hint about what exactly will be added."},
 ex:{ua:"Крок кількості має дорівнювати кратності упаковки, а мінімум — MOQ.",
     pl:"Krok ilości ma odpowiadać wielokrotności opakowania, a minimum — MOQ.",
     en:"The quantity step has to match the pack multiple, and the minimum the MOQ."},
 d:`<div class="col" style="align-items:center">
  <div class="stp"><button>−</button><input value="500"><button>+</button></div>
  <div class="hint" style="text-align:center">Wielokrotność 100 szt. · MOQ 100</div>
 </div>`},

{c:"I",n:"06",en:"Tiered pricing",alt:"price breaks, volume pricing",pl:"ceny progowe",
 ua:"Таблиця цін за обсягом. Активний рівень має підсвічуватись відповідно до введеної кількості — це показує вигоду наступного порогу.",
 o:{pl:"Tabela cen zależnych od ilości. Aktywny próg powinien się podświetlać zgodnie z wpisaną ilością — to pokazuje korzyść z następnego progu.",
    en:"A table of quantity-based prices. The active tier should highlight according to the quantity entered — that's what shows the benefit of the next break."},
 ex:{ua:"Підсвічуй активний поріг ціни — клієнт має бачити вигоду наступного.",
     pl:"Podświetlaj aktywny próg cenowy — klient ma widzieć korzyść z następnego.",
     en:"Highlight the active price break — the customer should see what the next one saves."},
 d:`<table class="ptable">
  <tr><td>1+</td><td>0,11 zł</td></tr>
  <tr class="on"><td>500+</td><td>0,08 zł</td></tr>
  <tr><td>5 000+</td><td>0,06 zł</td></tr>
  <tr><td>25 000+</td><td>0,04 zł</td></tr>
 </table>`},

{c:"I",n:"07",en:"Stock indicator",alt:"availability",pl:"wskaźnik dostępności",
 ua:"Наявність і термін. У B2B це часто вирішальний фактор — точна кількість переконує сильніше за «в наявності».",
 o:{pl:"Dostępność i termin. W B2B to często czynnik decydujący — dokładna liczba przekonuje mocniej niż «dostępny».",
    en:"Availability and lead time. In B2B this is often the deciding factor — an exact number convinces more than 'in stock'."},
 ex:{ua:"Пиши точну кількість на складі, а не «dostępny» — це вирішальний фактор.",
     pl:"Podawaj dokładny stan magazynowy, a nie «dostępny» — to czynnik decydujący.",
     en:"Give the exact stock figure rather than 'available' — it's the deciding factor."},
 d:`<div class="col" style="max-width:220px">
  <span class="pill ok"><i></i>2 400 szt. — wysyłka dziś</span>
  <span class="pill wr"><i></i>Na zamówienie — 14 dni</span>
  <span class="pill no"><i></i>Wycofany — zobacz zamiennik</span>
 </div>`},

{c:"I",n:"08",en:"Mini cart",alt:"cart drawer, cart preview",pl:"mini koszyk",
 ua:"Швидкий перегляд кошика без переходу. Має показувати суму й давати змінити кількість — інакше користувач все одно йде на сторінку кошика.",
 o:{pl:"Szybki podgląd koszyka bez przechodzenia dalej. Musi pokazywać sumę i pozwalać zmienić ilość — inaczej użytkownik i tak idzie na stronę koszyka.",
    en:"A quick look at the cart without leaving the page. It has to show the total and let you change quantities — otherwise the user goes to the cart page anyway."},
 ex:{ua:"У міні-кошику дай змінити кількість — інакше він марний.",
     pl:"W mini koszyku daj zmienić ilość — inaczej jest bezużyteczny.",
     en:"Let people change quantities in the mini cart — otherwise it's useless."},
 d:`<div class="mini">
  <div class="li"><div class="th"></div><div>LM358N<br><span class="cap">100 szt.</span></div><span class="pz">124,00</span></div>
  <div class="li"><div class="th"></div><div>NE555P<br><span class="cap">50 szt.</span></div><span class="pz">49,00</span></div>
  <div class="tot"><span>Razem netto</span><span>173,00 zł</span></div>
 </div>`},

{c:"I",n:"09",en:"Compare",alt:"comparison table",pl:"porównywarka",
 ua:"Порівняння товарів по параметрах. Підсвічуй відмінності, а не всі рядки — інакше таблиця не допомагає обрати.",
 o:{pl:"Porównanie produktów po parametrach. Podświetlaj różnice, a nie wszystkie wiersze — inaczej tabela nie pomaga wybrać.",
    en:"Comparing products by parameter. Highlight the differences rather than every row — otherwise the table doesn't help anyone choose."},
 ex:{ua:"Підсвіти тільки відмінності — інакше порівнялка не допомагає обрати.",
     pl:"Podświetl tylko różnice — inaczej porównywarka nie pomaga wybrać.",
     en:"Highlight only the differences — otherwise the comparison doesn't help you choose."},
 d:`<table class="cmp">
  <tr><th></th><th>4K7</th><th>10K</th></tr>
  <tr><td>Obudowa</td><td>0805</td><td>0805</td></tr>
  <tr><td>Tolerancja</td><td class="hl">±1%</td><td>±5%</td></tr>
  <tr><td>Cena</td><td class="hl">0,08</td><td>0,11</td></tr>
 </table>`},

{c:"I",n:"10",en:"Wishlist",alt:"saved items, favourites",pl:"schowek",
 ua:"Збережені позиції. У B2B це не «улюблене», а робочий список для наступного замовлення — тому потрібен експорт і переніс у кошик одним кліком.",
 o:{pl:"Zapisane pozycje. W B2B to nie «ulubione», tylko robocza lista pod następne zamówienie — dlatego potrzebny jest eksport i przeniesienie do koszyka jednym kliknięciem.",
    en:"Saved items. In B2B this isn't 'favourites' but a working list for the next order — so it needs export and a one-click move to the cart."},
 ex:{ua:"Це не «ulubione», а робочий список — потрібен експорт і перенесення в кошик.",
     pl:"To nie są «ulubione», tylko lista robocza — potrzebny jest eksport i przeniesienie do koszyka.",
     en:"This isn't a favourites list, it's a working list — it needs export and a move to cart."},
 note:"Польською <b>schowek</b> або <b>lista życzeń</b>; у B2B частіше <b>schowek</b> / <b>zapisane listy</b>.",
 nt:{pl:"Po polsku <b>schowek</b> albo <b>lista życzeń</b>; w B2B częściej <b>schowek</b> / <b>zapisane listy</b>.",
     en:"Polish says <b>schowek</b> or <b>lista życzeń</b>; in B2B it's usually <b>schowek</b> or <b>zapisane listy</b>."},
 d:`<div class="row"><button class="b b-s"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.2S3.9 15 3.9 9.4A4.6 4.6 0 0 1 12 6.6a4.6 4.6 0 0 1 8.1 2.8c0 5.6-8.1 10.8-8.1 10.8Z"/></svg> Do schowka</button><button class="b b-s" style="color:var(--pcb);border-color:var(--pcb)"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.2S3.9 15 3.9 9.4A4.6 4.6 0 0 1 12 6.6a4.6 4.6 0 0 1 8.1 2.8c0 5.6-8.1 10.8-8.1 10.8Z" fill="currentColor" stroke="none"/></svg> W schowku</button></div>`},

{c:"I",n:"11",en:"BOM upload",alt:"bulk order, quick order",pl:"zamówienie zbiorcze",
 ua:"Завантаження списку позицій файлом. Ключове для інженерів. Обов'язковий крок — екран зіставлення: що розпізналось, що ні, чим замінити.",
 o:{pl:"Wgranie listy pozycji plikiem. Kluczowe dla inżynierów. Obowiązkowy krok to ekran dopasowania: co się rozpoznało, co nie, czym zastąpić.",
    en:"Uploading a list of line items as a file. Critical for engineers. The mandatory step is a matching screen: what was recognised, what wasn't, and what to substitute."},
 ex:{ua:"Після завантаження BOM обов'язково покажи екран зіставлення позицій.",
     pl:"Po wgraniu BOM-u koniecznie pokaż ekran dopasowania pozycji.",
     en:"After the BOM upload you have to show the line-matching screen."},
 d:`<div class="col">
  <div class="drop" style="padding:11px"><b>Wgraj listę BOM</b><small>.csv · .xlsx</small></div>
  <div class="al al-w" style="font-size:11px">⚑︎ <div><b>3 z 48 pozycji</b>nie rozpoznano symbolu</div></div>
 </div>`},

];
