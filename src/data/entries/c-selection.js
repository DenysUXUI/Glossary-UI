/* C · Вибір. Формат запису — docs/content.md */
export default [

{c:"C",n:"01",en:"Checkbox",alt:"tick box",pl:"pole wyboru",
 ua:"Множинний вибір або згода. Кожен чекбокс незалежний. Клік по підпису має перемикати стан — це найчастіший недогляд у верстці.",
 o:{pl:"Wybór wielokrotny albo zgoda. Każde pole wyboru jest niezależne. Kliknięcie w etykietę musi przełączać stan — to najczęstsze niedopatrzenie we wdrożeniu.",
    en:"Multiple choice or consent. Each checkbox is independent. Clicking the label must toggle it — the most commonly missed detail in implementation."},
 ex:{ua:"Клік по підпису не перемикає чекбокс — це треба полагодити.",
     pl:"Kliknięcie w etykietę nie przełącza checkboxa — to trzeba naprawić.",
     en:"Clicking the label doesn't toggle the checkbox — that needs fixing."},
 note:"У розмові поляки кажуть <b>checkbox</b>; «pole wyboru» — мова документації й локалізації.",
 nt:{pl:"W rozmowie mówi się <b>checkbox</b>; «pole wyboru» to język dokumentacji i lokalizacji.",
     en:"In speech Poles say <b>checkbox</b>; «pole wyboru» belongs to documentation and localisation."},
 d:`<div class="col">
  <label class="chk"><input type="checkbox" checked> Produkty dostępne od ręki</label>
  <label class="chk"><input type="checkbox"> Tylko RoHS</label>
  <label class="chk"><input type="checkbox"> Pokaż zamienniki</label>
 </div>`},

{c:"C",n:"02",en:"Indeterminate checkbox",alt:"partial, mixed state",pl:"stan nieokreślony",
 ua:"Третій стан для батьківського чекбокса, коли частина дочірніх вибрана. Візуально — риска, не галочка.",
 o:{pl:"Trzeci stan rodzicielskiego pola wyboru, gdy zaznaczona jest część dzieci. Wizualnie kreska, nie ptaszek.",
    en:"The third state of a parent checkbox when only some children are selected. Shown as a dash, not a tick."},
 ex:{ua:"Батьківський чекбокс має бути в неозначеному стані — вибрано не всі рядки.",
     pl:"Rodzicielski checkbox ma być w stanie nieokreślonym — zaznaczone są nie wszystkie wiersze.",
     en:"The parent checkbox should be indeterminate — not every row is selected."},
 d:`<div class="col">
  <label class="chk"><input type="checkbox" data-ind> <b>Wszystkie kategorie</b></label>
  <label class="chk" style="margin-left:20px"><input type="checkbox" checked> Rezystory</label>
  <label class="chk" style="margin-left:20px"><input type="checkbox"> Kondensatory</label>
 </div>`},

{c:"C",n:"03",en:"Radio group",alt:"radio button, option button",pl:"przyciski opcji",
 ua:"Рівно один варіант із кількох. Показуй усі опції одразу (2–6). Не можна зняти вибір — тому має бути безпечне значення за замовчуванням.",
 o:{pl:"Dokładnie jedna opcja z kilku. Pokazuj wszystkie naraz (2–6). Wyboru nie da się cofnąć, więc musi być bezpieczna wartość domyślna.",
    en:"Exactly one option out of several. Show them all at once (2–6). The choice can't be undone, so there has to be a safe default."},
 ex:{ua:"Тут потрібні radio, а не чекбокси — варіанти взаємовиключні.",
     pl:"Tu trzeba przycisków opcji, nie checkboxów — warianty się wykluczają.",
     en:"These should be radios, not checkboxes — the options are mutually exclusive."},
 note:"Формально <b>przycisk opcji</b>, у мовленні — <b>radio button</b> / <b>radio</b>.",
 nt:{pl:"Formalnie <b>przycisk opcji</b>, w mowie — <b>radio button</b> / <b>radio</b>.",
     en:"Formally <b>przycisk opcji</b> in Polish; in speech it's <b>radio button</b> or just <b>radio</b>."},
 d:`<div class="col">
  <div class="cap" style="margin-bottom:3px">Sposób dostawy</div>
  <label class="chk"><input type="radio" name="dv" checked> Kurier DPD — 18,00 zł</label>
  <label class="chk"><input type="radio" name="dv"> Paczkomat — 12,99 zł</label>
  <label class="chk"><input type="radio" name="dv"> Odbiór osobisty — 0 zł</label>
 </div>`},

{c:"C",n:"04",en:"Switch",alt:"toggle",pl:"przełącznik",
 ua:"Вмикає/вимикає налаштування з негайним ефектом — без кнопки «зберегти». Якщо потрібне підтвердження, це чекбокс, а не switch.",
 o:{pl:"Włącza i wyłącza ustawienie ze skutkiem natychmiastowym — bez przycisku «zapisz». Jeśli potrzebne jest potwierdzenie, to jest checkbox, a nie przełącznik.",
    en:"Turns a setting on and off with immediate effect — no save button. If it needs confirmation, it's a checkbox, not a switch."},
 ex:{ua:"Switch працює одразу — якщо тут треба «zapisz», став чекбокс.",
     pl:"Przełącznik działa natychmiast — jeśli tu trzeba «zapisz», daj checkbox.",
     en:"A switch applies immediately — if this needs a save button, use a checkbox."},
 d:`<div class="col">
  <label class="sw"><input type="checkbox" checked><i></i> Ceny netto</label>
  <label class="sw"><input type="checkbox"><i></i> Pokaż tylko magazyn PL</label>
 </div>`},

{c:"C",n:"05",en:"Select",alt:"dropdown, select box",pl:"lista rozwijana",
 ua:"Вибір одного зі списку, коли варіантів багато (7+). Приховує опції — для 2–4 варіантів radio або segmented читаються швидше.",
 o:{pl:"Wybór jednej pozycji z listy, gdy opcji jest dużo (7+). Ukrywa opcje — przy 2–4 wariantach przyciski opcji albo kontrolka segmentowa czytają się szybciej.",
    en:"Picking one item from a list when there are many options (7+). It hides the options — with 2–4 choices, radios or a segmented control read faster."},
 ex:{ua:"Тут лише три опції — постав radio, а не list rozwijaną.",
     pl:"Tu są tylko trzy opcje — daj przyciski opcji, a nie listę rozwijaną.",
     en:"There are only three options here — use radios, not a dropdown."},
 d:`<div class="col">
  <label class="lab">Obudowa</label>
  <select class="sel"><option>SMD 0805</option><option>SMD 0603</option><option>THT axial</option></select>
 </div>`},

{c:"C",n:"06",en:"Combobox",alt:"select with search",pl:"pole kombi",
 ua:"Поле вводу + випадний список: можна друкувати або вибрати. Стандартне рішення для довгих довідників — країни, виробники, категорії.",
 o:{pl:"Pole wpisu plus lista rozwijana: można pisać albo wybrać. Standardowe rozwiązanie dla długich słowników — kraje, producenci, kategorie.",
    en:"A text field plus a dropdown: type or pick. The standard answer for long reference lists — countries, manufacturers, categories."},
 ex:{ua:"Виробників 400 — тут потрібен combobox з пошуком, а не select.",
     pl:"Producentów jest 400 — tu trzeba pola kombi z wyszukiwaniem, a nie zwykłej listy.",
     en:"There are 400 manufacturers — this needs a searchable combobox, not a plain select."},
 d:`<div class="col">
  <label class="lab">Producent</label>
  <input class="in" value="Tex" style="border-color:var(--pcb)">
  <div class="menu" style="width:100%;margin-top:3px">
    <a><span>Texas Instruments</span></a><a><span>Texim Europe</span></a><a><span>Textool</span></a>
  </div>
 </div>`},

{c:"C",n:"07",en:"Multiselect",alt:"multi-select, tag select",pl:"lista wielokrotnego wyboru",
 ua:"Кілька значень в одному полі, вибране показується чипами. Слідкуй за висотою поля — при 10 вибраних воно не має ламати форму.",
 o:{pl:"Kilka wartości w jednym polu, wybrane pokazują się jako chipy. Pilnuj wysokości pola — przy 10 zaznaczonych nie może rozwalić formularza.",
    en:"Several values in one field, shown as chips. Watch the field height — ten selections must not blow up the form."},
 ex:{ua:"Перевір, що буде при 10 вибраних — поле не має рвати форму.",
     pl:"Sprawdź, co będzie przy 10 zaznaczonych — pole nie może rozwalić formularza.",
     en:"Check what happens with ten selected — the field mustn't break the form."},
 d:`<div class="col">
  <label class="lab">Certyfikaty</label>
  <div class="in" style="display:flex;gap:5px;flex-wrap:wrap;padding:6px">
    <span class="chip on" style="font-size:11px;padding:2px 7px">RoHS <i class="x">✕︎</i></span>
    <span class="chip on" style="font-size:11px;padding:2px 7px">REACH <i class="x">✕︎</i></span>
    <span style="color:var(--muted);font-size:12px;padding:2px">dodaj…</span>
  </div>
 </div>`},

{c:"C",n:"08",en:"Autocomplete",alt:"typeahead, suggestions",pl:"autouzupełnianie",
 ua:"Підказки під час вводу. Виділяй збіг, показуй категорію результату і не змінюй перший результат при кожному натисканні клавіші.",
 o:{pl:"Podpowiedzi w trakcie pisania. Wyróżniaj dopasowanie, pokazuj kategorię wyniku i nie zmieniaj pierwszego wyniku przy każdym naciśnięciu klawisza.",
    en:"Suggestions as you type. Highlight the match, show the result's category, and don't reshuffle the first result on every keystroke."},
 ex:{ua:"Перший результат стрибає на кожному символі — зафіксуй його.",
     pl:"Pierwszy wynik skacze przy każdym znaku — ustabilizuj go.",
     en:"The top result jumps on every keystroke — stabilise it."},
 d:`<div class="col">
  <div class="affix"><span><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="6.4"/><path d="m20 20-4.4-4.4"/></svg></span><input class="in" value="rezys"></div>
  <div class="menu" style="width:100%;margin-top:3px">
    <a><span><b>rezys</b>tor SMD</span><kbd>1 240</kbd></a>
    <a><span><b>rezys</b>tor drutowy</span><kbd>318</kbd></a>
    <a><span><b>rezys</b>tor precyzyjny</span><kbd>96</kbd></a>
  </div>
 </div>`},

{c:"C",n:"09",en:"Slider",alt:"range input",pl:"suwak",
 ua:"Приблизне значення в діапазоні. Погано працює для точних чисел — завжди дублюй числовим полем.",
 o:{pl:"Przybliżona wartość z zakresu. Źle działa przy dokładnych liczbach — zawsze dubluj polem liczbowym.",
    en:"An approximate value within a range. Poor for exact numbers — always pair it with a numeric field."},
 ex:{ua:"Продублюй слайдер числовим полем — точне значення ним не спіймати.",
     pl:"Zdubluj suwak polem liczbowym — dokładnej wartości nim nie trafisz.",
     en:"Back the slider with a numeric field — you can't hit an exact value with it."},
 d:`<div class="col">
  <div style="display:flex;justify-content:space-between"><span class="cap">Jasność</span><span class="cap">68%</span></div>
  <input type="range" value="68">
 </div>`},

{c:"C",n:"10",en:"Range slider",alt:"multi-thumb slider",pl:"suwak zakresu",
 ua:"Два маркери — «від» і «до». Класика фільтрів ціни. Обов'язково додай поля вводу: ручками важко влучити в точне значення.",
 o:{pl:"Dwa znaczniki — «od» i «do». Klasyka filtrów ceny. Koniecznie dodaj pola wpisu: uchwytami trudno trafić w dokładną wartość.",
    en:"Two handles — 'from' and 'to'. The classic price filter. Always add input fields: handles can't hit an exact value."},
 ex:{ua:"До range slider додай поля «від» і «до» — інакше ціну не виставиш.",
     pl:"Do suwaka zakresu dodaj pola «od» i «do» — inaczej ceny nie ustawisz.",
     en:"Add 'from' and 'to' inputs to the range slider — otherwise you can't set the price."},
 d:`<div class="col" style="align-items:center">
  <div class="dual"><div class="trk"></div><div class="fil"></div><b style="left:26%"></b><b style="right:22%"></b></div>
  <div style="display:flex;gap:7px;width:100%"><input class="in" value="2,50"><input class="in" value="18,00"></div>
 </div>`},

{c:"C",n:"11",en:"Stepper",alt:"number input, spinbutton",pl:"pole liczbowe z krokiem",
 ua:"Число + кнопки «−/+». Для e-commerce критично: поле має лишатись редагованим з клавіатури — інакше 250 шт. набирати неможливо.",
 o:{pl:"Liczba plus przyciski «−/+». W e-commerce krytyczne: pole musi zostać edytowalne z klawiatury — inaczej nie da się wpisać 250 szt.",
    en:"A number plus minus and plus buttons. Critical in e-commerce: the field must stay keyboard-editable — otherwise you can't enter 250 pcs."},
 ex:{ua:"Хай кількість можна вписати з клавіатури — 250 шт. плюсиком не наклацаєш.",
     pl:"Niech ilość da się wpisać z klawiatury — 250 szt. plusem się nie naklika.",
     en:"Let people type the quantity — nobody clicks plus 250 times."},
 note:"У специфікації ARIA це <b>spinbutton</b>. У Material — <b>stepper</b>. Не плутати з «stepper» як індикатором кроків (D·11).",
 nt:{pl:"W specyfikacji ARIA to <b>spinbutton</b>. W Material — <b>stepper</b>. Nie mylić ze stepperem jako wskaźnikiem kroków (D·11).",
     en:"In the ARIA spec this is a <b>spinbutton</b>. Material calls it a <b>stepper</b>. Not the same as the step indicator in D·11."},
 d:`<div class="row">
  <div class="stp"><button>−</button><input value="250"><button>+</button></div>
  <span class="cap">szt. / opak. 100</span>
 </div>`},

{c:"C",n:"12",en:"Date picker",alt:"calendar picker",pl:"selektor daty",
 ua:"Календар для вибору дати. Завжди залишай ручний ввід: набрати «12.09.2026» швидше, ніж клікати 14 місяців назад.",
 o:{pl:"Kalendarz do wyboru daty. Zawsze zostawiaj ręczny wpis: wpisać «12.09.2026» jest szybciej niż klikać 14 miesięcy wstecz.",
    en:"A calendar for picking a date. Always keep manual entry: typing '12.09.2026' is faster than clicking back 14 months."},
 ex:{ua:"Лиши ручний ввід дати — клацати 14 місяців назад ніхто не буде.",
     pl:"Zostaw ręczny wpis daty — nikt nie będzie klikał 14 miesięcy wstecz.",
     en:"Keep manual date entry — nobody's clicking back 14 months."},
 d:`<div class="cal">
  <div class="cal-h"><span>‹</span> wrzesień 2026 <span>›</span></div>
  <div class="cal-g">
   <div class="dow">Pn</div><div class="dow">Wt</div><div class="dow">Śr</div><div class="dow">Cz</div><div class="dow">Pt</div><div class="dow">So</div><div class="dow">Nd</div>
   <div class="mut">31</div><div>1</div><div>2</div><div>3</div><div>4</div><div>5</div><div>6</div>
   <div>7</div><div>8</div><div>9</div><div>10</div><div>11</div><div class="sel">12</div><div>13</div>
   <div>14</div><div>15</div><div>16</div><div>17</div><div>18</div><div>19</div><div>20</div>
  </div>
 </div>`},

{c:"C",n:"13",en:"Date range picker",alt:"period selector",pl:"selektor zakresu dat",
 ua:"Вибір періоду «від–до». Додавай пресети (ostatnie 7 dni, ten miesiąc) — 80% користувачів беруть саме їх.",
 o:{pl:"Wybór okresu «od–do». Dodawaj gotowe zakresy (ostatnie 7 dni, ten miesiąc) — 80% użytkowników bierze właśnie je.",
    en:"Picking an 'from–to' period. Add presets (last 7 days, this month) — 80% of users take those."},
 ex:{ua:"Додай пресети «ostatnie 7 dni» і «ten miesiąc» — їх беруть найчастіше.",
     pl:"Dodaj gotowce «ostatnie 7 dni» i «ten miesiąc» — z nich korzysta się najczęściej.",
     en:"Add 'last 7 days' and 'this month' presets — that's what people pick."},
 d:`<div class="cal">
  <div class="cal-h"><span>‹</span> wrzesień 2026 <span>›</span></div>
  <div class="cal-g">
   <div class="dow">Pn</div><div class="dow">Wt</div><div class="dow">Śr</div><div class="dow">Cz</div><div class="dow">Pt</div><div class="dow">So</div><div class="dow">Nd</div>
   <div>7</div><div class="sel">8</div><div class="rng">9</div><div class="rng">10</div><div class="rng">11</div><div class="sel">12</div><div>13</div>
  </div>
  <div class="hint" style="text-align:center">8–12 września · 5 dni</div>
 </div>`},

{c:"C",n:"14",en:"Color picker",alt:"color well",pl:"próbnik koloru",
 ua:"Вибір кольору. У продуктових інтерфейсах майже завжди достатньо готової палітри, а не повного спектра.",
 o:{pl:"Wybór koloru. W interfejsach produktowych prawie zawsze wystarcza gotowa paleta zamiast pełnego spektrum.",
    en:"A colour chooser. In product interfaces a fixed palette is almost always enough — you rarely need the full spectrum."},
 ex:{ua:"Дай палітру з токенів, а не повний спектр — інакше буде 40 відтінків зеленого.",
     pl:"Daj paletę z tokenów, a nie pełne spektrum — inaczej będzie 40 odcieni zieleni.",
     en:"Offer the token palette rather than the full spectrum — otherwise you get 40 shades of green."},
 d:`<div class="swatch">
  <b style="background:#0B5C43"></b><b style="background:#8A6516"></b><b style="background:#A32B1C"></b><b style="background:#14181A"></b>
  <input class="in" value="#0B5C43" style="width:88px;font-family:var(--mono);font-size:11px">
 </div>`},

{c:"C",n:"15",en:"Rating",alt:"star rating",pl:"ocena",
 ua:"Оцінка або відображення середньої. Для вводу — інтерактивна, для показу — статична з числом і кількістю відгуків поруч.",
 o:{pl:"Ocena albo prezentacja średniej. Do wystawiania — interaktywna, do pokazania — statyczna z liczbą i liczbą opinii obok.",
    en:"Rating input or an average display. Interactive when the user rates, static with the score and review count when you're just showing it."},
 ex:{ua:"Поряд із зірками покажи число і кількість відгуків — самі зірки нічого не кажуть.",
     pl:"Obok gwiazdek pokaż liczbę i liczbę opinii — same gwiazdki nic nie mówią.",
     en:"Show the score and the review count next to the stars — stars alone say nothing."},
 d:`<div class="row">
  <div class="stars">★︎★︎★︎★︎<span class="off">★︎</span></div>
  <span class="cap">4,2 · 118 opinii</span>
 </div>`},

];
