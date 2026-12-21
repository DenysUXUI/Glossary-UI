/* F · Оверлеї. Формат запису — docs/content.md */
export default [

{c:"F",n:"01",en:"Modal",alt:"dialog, modal window",pl:"okno modalne",
 ua:"Блокує інтерфейс до відповіді. Потребує фокус-трапа, закриття по Esc і повернення фокуса на кнопку-джерело. Використовуй рідко — це перебивання задачі.",
 o:{pl:"Blokuje interfejs do czasu odpowiedzi. Wymaga pułapki fokusa, zamykania Escape i powrotu fokusa na przycisk źródłowy. Stosuj rzadko — to przerwanie zadania.",
    en:"Blocks the interface until it's answered. It needs a focus trap, Escape to close and focus returned to the triggering button. Use it sparingly — it interrupts the task."},
 ex:{ua:"Тут модалка зайва — це не переривання, винеси в drawer.",
     pl:"Tu okno modalne jest zbędne — to nie przerwanie, wynieś do panelu wysuwanego.",
     en:"A modal is overkill here — this isn't an interruption, put it in a drawer."},
 note:"Польською також <b>okno dialogowe</b>. Модальність = «modalność» — те, що блокує тло.",
 nt:{pl:"Po polsku także <b>okno dialogowe</b>. Modalność to właśnie to, co blokuje tło.",
     en:"Polish also says <b>okno dialogowe</b>. Modality is precisely the part that blocks the background."},
 d:`<div class="scene"><div class="pg"><div class="bar m"></div><div class="bar"></div><div class="bar s"></div></div>
  <div class="scrim"></div>
  <div class="dlg"><h5>Zmień ilość</h5><p>Opakowanie zbiorcze to 100 szt. Ilość zostanie zaokrąglona.</p>
   <div class="act"><button class="b b-s">Anuluj</button><button class="b b-p">OK</button></div></div>
 </div>`},

{c:"F",n:"02",en:"Alert dialog",alt:"confirmation dialog",pl:"okno potwierdzenia",
 ua:"Підтвердження незворотної дії. Кнопка має називати саму дію («Usuń zamówienie»), а не «Tak» — тоді рішення читається без заголовка.",
 o:{pl:"Potwierdzenie nieodwracalnej akcji. Przycisk ma nazywać samą akcję («Usuń zamówienie»), a nie «Tak» — wtedy decyzja czyta się bez nagłówka.",
    en:"Confirmation of an irreversible action. The button should name the action ('Delete order') rather than say 'Yes' — then the decision reads without the heading."},
 ex:{ua:"Замість «Tak» напиши на кнопці саму дію — «Usuń zamówienie».",
     pl:"Zamiast «Tak» napisz na przycisku samą akcję — «Usuń zamówienie».",
     en:"Instead of 'Yes', put the action on the button — 'Delete order'."},
 d:`<div class="scene"><div class="pg"><div class="bar m"></div><div class="bar"></div></div>
  <div class="scrim"></div>
  <div class="dlg"><h5>Usunąć listę BOM?</h5><p>Tej operacji nie można cofnąć.</p>
   <div class="act"><button class="b b-s">Zachowaj</button><button class="b b-d">Usuń listę</button></div></div>
 </div>`},

{c:"F",n:"03",en:"Drawer",alt:"side sheet, off-canvas",pl:"panel wysuwany",
 ua:"Виїжджає збоку, не розриваючи контекст сторінки. Ідеально для кошика, фільтрів і деталей рядка таблиці.",
 o:{pl:"Wysuwa się z boku, nie rwąc kontekstu strony. Idealny do koszyka, filtrów i szczegółów wiersza tabeli.",
    en:"Slides in from the side without breaking the page context. Ideal for a cart, filters and table row details."},
 ex:{ua:"Фільтри в drawer, а не в модалку — контекст списку має лишатись.",
     pl:"Filtry do panelu wysuwanego, a nie do modala — kontekst listy ma zostać.",
     en:"Put the filters in a drawer, not a modal — the list context has to stay."},
 note:"У Apple HIG — <b>sheet</b>, у Material — <b>side sheet</b>. Польською часто просто <b>szuflada</b> або <b>drawer</b>.",
 nt:{pl:"W Apple HIG to <b>sheet</b>, w Material — <b>side sheet</b>. Po polsku często po prostu <b>szuflada</b> albo <b>drawer</b>.",
     en:"Apple HIG calls it a <b>sheet</b>, Material a <b>side sheet</b>. Polish teams often just say <b>szuflada</b> or <b>drawer</b>."},
 d:`<div class="scene"><div class="pg"><div class="bar m"></div><div class="bar"></div></div>
  <div class="scrim"></div>
  <div class="drw"><h5>Koszyk <span>✕︎</span></h5>
   <div style="font-size:9.5px;color:var(--muted);line-height:1.9">LM358N × 100<br>NE555P × 50<br><br><b style="color:var(--ink)">Razem 173,00 zł</b></div>
  </div>
 </div>`},

{c:"F",n:"04",en:"Bottom sheet",alt:"mobile sheet",pl:"dolny panel wysuwany",
 ua:"Мобільний аналог drawer, знизу. Grabber (риска зверху) підказує, що панель тягнеться. Має мати кілька позицій висоти.",
 o:{pl:"Mobilny odpowiednik panelu wysuwanego, od dołu. Uchwyt u góry podpowiada, że panel się ciągnie. Powinien mieć kilka pozycji wysokości.",
    en:"The mobile equivalent of a drawer, coming from the bottom. The grabber at the top signals it can be dragged. It should have several height positions."},
 ex:{ua:"Додай grabber зверху — інакше не видно, що панель тягнеться.",
     pl:"Dodaj uchwyt u góry — inaczej nie widać, że panel się ciągnie.",
     en:"Add a grabber at the top — otherwise you can't tell the sheet is draggable."},
 d:`<div class="scene"><div class="pg"><div class="bar m"></div><div class="bar"></div></div>
  <div class="scrim"></div>
  <div class="sheet"><div class="grab"></div>
   <div style="font:600 11px var(--sans);margin-bottom:5px">Sortuj według</div>
   <div style="font-size:10px;color:var(--muted);line-height:2">Cena rosnąco<br>Dostępność<br>Trafność</div>
  </div>
 </div>`},

{c:"F",n:"05",en:"Popover",alt:"popup panel",pl:"wyskakujący panel",
 ua:"Невеликий контейнер, прив'язаний до елемента, з інтерактивним вмістом усередині. На відміну від tooltip — можна клікати і фокусувати.",
 o:{pl:"Niewielki kontener przypięty do elementu, z interaktywną treścią w środku. W odróżnieniu od podpowiedzi można w niego klikać i ustawiać fokus.",
    en:"A small container anchored to an element with interactive content inside. Unlike a tooltip it can be clicked and focused."},
 ex:{ua:"Тут потрібен popover, а не tooltip — усередині є кнопка.",
     pl:"Tu trzeba wyskakującego panelu, a nie podpowiedzi — w środku jest przycisk.",
     en:"This needs a popover, not a tooltip — there's a button inside."},
 d:`<div class="scene"><div class="pg"><div class="bar s"></div><div class="bar m"></div></div>
  <div style="position:absolute;left:14px;top:30px;font-size:10px;border-bottom:1.5px dotted var(--muted)">Cena progowa ⓘ︎</div>
  <div class="pop">od 500 szt. &nbsp;0,06 zł<br>od 5 000 szt. &nbsp;0,04 zł</div>
 </div>`},

{c:"F",n:"06",en:"Tooltip",alt:"hint bubble",pl:"podpowiedź",
 ua:"Короткий пояснювальний текст при наведенні або фокусі. Тільки текст, без кнопок і посилань. Ніколи не носій критичної інформації — на тачі його немає.",
 o:{pl:"Krótki tekst objaśniający przy najechaniu albo fokusie. Tylko tekst, bez przycisków i linków. Nigdy nie nośnik krytycznej informacji — na dotyku go nie ma.",
    en:"A short explanatory text on hover or focus. Text only, no buttons or links. Never the carrier of critical information — it doesn't exist on touch."},
 ex:{ua:"У tooltip не клади важливе — на телефоні його просто нема.",
     pl:"Nie wkładaj do tooltipa rzeczy ważnych — na telefonie go po prostu nie ma.",
     en:"Don't put anything important in a tooltip — it simply doesn't exist on a phone."},
 note:"Наведи курсор на приклад. Польською також <b>dymek</b>; у мовленні — <b>tooltip</b>.",
 nt:{pl:"Najedź kursorem na przykład. Po polsku także <b>dymek</b>; w mowie — <b>tooltip</b>.",
     en:"Hover over the example. Polish also says <b>dymek</b>; in speech it's <b>tooltip</b>."},
 d:`<div class="row" style="padding:14px 0">
  <span class="tipw"><span class="trg" tabindex="0">MOQ</span><span class="tip">Minimalna wielkość zamówienia</span></span>
  <span class="cap">← najedź kursorem</span>
 </div>`},

{c:"F",n:"07",en:"Hover card",alt:"preview card",pl:"karta podglądu",
 ua:"Багатший за tooltip прев'ю при наведенні: зображення, метадані, дії. Затримка перед появою обов'язкова (~300 мс).",
 o:{pl:"Bogatszy od podpowiedzi podgląd przy najechaniu: obrazek, metadane, akcje. Opóźnienie przed pojawieniem się jest obowiązkowe (~300 ms).",
    en:"A richer hover preview than a tooltip: image, metadata, actions. A delay before it appears is mandatory (~300 ms)."},
 ex:{ua:"Hover card вискакує миттєво і заважає — постав затримку 300 мс.",
     pl:"Karta podglądu wyskakuje natychmiast i przeszkadza — daj opóźnienie 300 ms.",
     en:"The hover card fires instantly and gets in the way — add a 300 ms delay."},
 d:`<div class="hcard">
  <div class="hd"><div class="av br">TI</div><div><div style="font-size:12px;font-weight:600">Texas Instruments</div><div class="cap">Producent · 1 240 poz.</div></div></div>
  <p>Dostawa 24 h z magazynu w Rzgowie. Autoryzowany dystrybutor.</p>
 </div>`},

{c:"F",n:"08",en:"Backdrop",alt:"scrim, overlay",pl:"przyciemnienie tła",
 ua:"Напівпрозорий шар під модалкою: фокусує увагу і робить тло неактивним. Клік по ньому має закривати немодальні панелі.",
 o:{pl:"Półprzezroczysta warstwa pod oknem modalnym: skupia uwagę i wyłącza tło. Kliknięcie w nią powinno zamykać panele niemodalne.",
    en:"A translucent layer under a modal: it focuses attention and deactivates the background. Clicking it should close non-modal panels."},
 ex:{ua:"Клік по підкладці має закривати панель — зараз нічого не відбувається.",
     pl:"Kliknięcie w przyciemnienie ma zamykać panel — teraz nic się nie dzieje.",
     en:"Clicking the backdrop should close the panel — right now nothing happens."},
 note:"Material називає це <b>scrim</b>. Польською — <b>przyciemnienie</b> / <b>nakładka</b>.",
 nt:{pl:"Material nazywa to <b>scrim</b>. Po polsku — <b>przyciemnienie</b> / <b>nakładka</b>.",
     en:"Material calls this a <b>scrim</b>. Polish uses <b>przyciemnienie</b> or <b>nakładka</b>."},
 d:`<div class="scene"><div class="pg"><div class="bar m"></div><div class="bar"></div><div class="bar s"></div></div>
  <div class="scrim"></div>
  <div style="position:absolute;bottom:9px;left:0;right:0;text-align:center;color:#fff;font:500 9px var(--mono);letter-spacing:.08em">rgba(20,24,26,.42)</div>
 </div>`},

{c:"F",n:"09",en:"Lightbox",alt:"image viewer",pl:"powiększenie zdjęcia",
 ua:"Повноекранний перегляд зображення. Для каталогу — з зумом і перемиканням між фото товару.",
 o:{pl:"Pełnoekranny podgląd zdjęcia. W katalogu — z powiększeniem i przełączaniem między zdjęciami produktu.",
    en:"A full-screen image viewer. In a catalogue it needs zoom and switching between the product photos."},
 ex:{ua:"У лайтбоксі додай зум і перемикання між фото товару.",
     pl:"W powiększeniu dodaj zoom i przełączanie między zdjęciami produktu.",
     en:"Add zoom and switching between product photos in the lightbox."},
 d:`<div class="scene"><div class="pg"><div class="bar s"></div></div>
  <div class="lb"><div class="im"></div><span class="x">✕︎</span></div>
 </div>`},

{c:"F",n:"10",en:"Banner",alt:"system banner, notification bar",pl:"baner informacyjny",
 ua:"Смуга на всю ширину з важливим повідомленням: технічні роботи, зміна умов доставки. Постійна, поки користувач не закриє.",
 o:{pl:"Pas na całą szerokość z ważnym komunikatem: prace techniczne, zmiana warunków dostawy. Zostaje, dopóki użytkownik go nie zamknie.",
    en:"A full-width strip carrying an important message: maintenance, a change in delivery terms. It stays until the user dismisses it."},
 ex:{ua:"Про технічні роботи — банер, а не тост: тост зникне за 4 секунди.",
     pl:"O pracach technicznych daj baner, a nie toast: toast zniknie po 4 sekundach.",
     en:"Use a banner for the maintenance notice, not a toast — a toast is gone in four seconds."},
 d:`<div class="bnr">⚑︎ Dostawy 15.08 nieczynne — święto.<span class="x">✕︎</span></div>`},

];
