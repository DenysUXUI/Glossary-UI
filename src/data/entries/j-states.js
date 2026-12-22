/* J · Стани й анатомія. Формат запису — docs/content.md */
export default [

{c:"J",n:"01",en:"Interaction states",alt:"component states",pl:"stany komponentu",
 ua:"Мінімальний набір для будь-якого інтерактивного елемента: default, hover, focus, active, disabled. Для полів додаються filled, error, read-only.",
 o:{pl:"Minimalny zestaw dla każdego elementu interaktywnego: default, hover, focus, active, disabled. Dla pól dochodzą filled, error i read-only.",
    en:"The minimum set for any interactive element: default, hover, focus, active, disabled. Fields add filled, error and read-only."},
 ex:{ua:"У макеті є тільки default — домалюй hover, focus і disabled.",
     pl:"W makiecie jest tylko stan domyślny — dorysuj hover, fokus i nieaktywny.",
     en:"The mockup only has the default state — add hover, focus and disabled."},
 note:"Стани польською: <b>domyślny · najechanie · fokus · wciśnięty · nieaktywny</b>.",
 nt:{pl:"Stany po polsku: <b>domyślny · najechanie · fokus · wciśnięty · nieaktywny</b>.",
     en:"The Polish names: <b>domyślny · najechanie · fokus · wciśnięty · nieaktywny</b>."},
 d:`<div class="states">
  <button class="b b-p">domyślny</button>
  <button class="b b-p st-h">hover</button>
  <button class="b b-p st-f">focus</button>
  <button class="b b-p st-a">active</button>
  <button class="b b-p" disabled>disabled</button>
 </div>`},

{c:"J",n:"02",en:"Focus ring",alt:"focus indicator, focus-visible",pl:"obramowanie fokusa",
 ua:"Видима рамка при навігації з клавіатури. Прибирати outline без заміни — пряме порушення WCAG 2.4.7. Контраст рамки — мінімум 3:1.",
 o:{pl:"Widoczna ramka przy nawigacji z klawiatury. Usunięcie outline bez zamiennika to wprost złamanie WCAG 2.4.7. Kontrast ramki — minimum 3:1.",
    en:"The visible ring shown when navigating by keyboard. Removing the outline without a replacement breaks WCAG 2.4.7 outright. The ring needs at least 3:1 contrast."},
 ex:{ua:"Не прибирай focus ring — це не косметика, це вимога доступності.",
     pl:"Nie usuwaj obramowania fokusa — to nie kosmetyka, to wymóg dostępności.",
     en:"Don't remove the focus ring — that's not cosmetics, it's an accessibility requirement."},
 d:`<div class="row"><button class="b b-s st-f">Tab tutaj</button><span class="cap">outline 2px · offset 2px</span></div>`},

{c:"J",n:"03",en:"Loading state",alt:"pending, busy state",pl:"stan ładowania",
 ua:"Стан кнопки під час запиту. Блокуй повторний клік, зберігай ширину кнопки — інакше макет стрибає.",
 o:{pl:"Stan przycisku w trakcie żądania. Zablokuj ponowne kliknięcie i zachowaj szerokość przycisku — inaczej layout skacze.",
    en:"The button's state while a request is in flight. Block the second click and keep the button's width — otherwise the layout jumps."},
 ex:{ua:"Кнопка стрибає в лоадингу — зафіксуй ширину і заблокуй повторний клік.",
     pl:"Przycisk skacze w stanie ładowania — ustal szerokość i zablokuj ponowne kliknięcie.",
     en:"The button jumps while loading — lock its width and block the second click."},
 d:`<div class="row">
  <button class="b b-p" disabled style="opacity:1"><span class="spin" style="width:13px;height:13px;border-width:2px;border-top-color:#fff;border-color:rgba(255,255,255,.35);border-top-color:#fff"></span> Przetwarzanie…</button>
 </div>`},

{c:"J",n:"04",en:"Leading / trailing icon",alt:"start / end icon",pl:"ikona wiodąca / końcowa",
 ua:"Іконка до або після тексту. Leading — категорія чи тип, trailing — напрямок дії (стрілка, шеврон, зовнішнє посилання).",
 o:{pl:"Ikona przed tekstem albo po nim. Wiodąca oznacza kategorię lub typ, końcowa — kierunek akcji (strzałka, chevron, link zewnętrzny).",
    en:"An icon before or after the label. A leading icon marks a category or type; a trailing icon shows the direction of the action (arrow, chevron, external link)."},
 ex:{ua:"Постав стрілку як trailing icon, а не leading — вона про напрямок, а не про тип.",
     pl:"Daj strzałkę jako ikonę końcową, nie wiodącą — ona mówi o kierunku, a nie o typie.",
     en:"Put the arrow as a trailing icon, not leading — it's about direction, not type."},
 d:`<div class="row">
  <button class="b b-s"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5v12M7.2 11.2 12 16l4.8-4.8M4 20.5h16"/></svg> Pobierz PDF</button>
  <button class="b b-s">Dalej →</button>
 </div>`},

{c:"J",n:"05",en:"Chevron",alt:"caret, arrow",pl:"strzałka chevron",
 ua:"Кутова стрілка без «хвоста». Вниз — розкриття, вправо — перехід глибше. Обертання на 90° — стандартна анімація розгортання.",
 o:{pl:"Kątowa strzałka bez «ogona». W dół — rozwinięcie, w prawo — przejście głębiej. Obrót o 90° to standardowa animacja rozwijania.",
    en:"An angle bracket arrow with no tail. Pointing down means expand, pointing right means go deeper. A 90° rotation is the standard expand animation."},
 ex:{ua:"Хай chevron обертається на 90° при розкритті — інакше незрозуміло, що відкрито.",
     pl:"Niech chevron obraca się o 90° przy rozwinięciu — inaczej nie widać, co jest otwarte.",
     en:"Have the chevron rotate 90° on expand — otherwise you can't tell what's open."},
 d:`<div class="row" style="font-size:15px;color:var(--pcb);gap:16px"><span>▾</span><span>▸</span><span>▴</span><span>◂</span></div>`},

{c:"J",n:"06",en:"Thumb / track",alt:"handle / rail",pl:"uchwyt / tor",
 ua:"Анатомія слайдера: track (тор) — доріжка, thumb (uchwyt) — рухома ручка, fill — заповнена частина. Ті самі терміни в скролбарах.",
 o:{pl:"Anatomia suwaka: tor to szyna, uchwyt to ruchoma gałka, fill to wypełniona część. Te same terminy stosuje się do pasków przewijania.",
    en:"Slider anatomy: the track is the rail, the thumb is the draggable handle, the fill is the covered part. The same terms apply to scrollbars."},
 ex:{ua:"Збільш thumb — 12 px замало, пальцем не влучиш.",
     pl:"Powiększ uchwyt — 12 px to za mało, palcem się nie trafi.",
     en:"Make the thumb bigger — 12 px is too small to hit with a finger."},
 d:`<div class="col" style="align-items:center;max-width:230px">
  <div class="dual"><div class="trk"></div><div class="fil" style="left:0;right:38%"></div><b style="right:38%"></b></div>
  <div class="row" style="font-size:9px;font-family:var(--mono);color:var(--brass);gap:16px"><span>track</span><span>fill</span><span>thumb</span></div>
 </div>`},

{c:"J",n:"07",en:"Elevation",alt:"shadow, z-index layer",pl:"wyniesienie",
 ua:"Рівень «висоти» над поверхнею через тінь. Має бути дискретною шкалою (0/1/2/3), а не довільними значеннями — інакше ієрархія шарів розсипається.",
 o:{pl:"Poziom «wysokości» nad powierzchnią wyrażony cieniem. Powinien być skalą dyskretną (0/1/2/3), a nie dowolnymi wartościami — inaczej hierarchia warstw się rozsypuje.",
    en:"How high an element sits above the surface, expressed as a shadow. It should be a discrete scale (0/1/2/3) rather than arbitrary values — otherwise the layer hierarchy falls apart."},
 ex:{ua:"Тінь не з нашої шкали — візьми elevation 2, а не власні значення.",
     pl:"Ten cień nie jest z naszej skali — weź wyniesienie 2, a nie własne wartości.",
     en:"That shadow isn't from our scale — use elevation 2 instead of custom values."},
 d:`<div class="elev"><div>0</div><div class="e1">1</div><div class="e2">2</div><div class="e3">3</div></div>`},

{c:"J",n:"08",en:"Density",alt:"compact mode, spacing scale",pl:"gęstość interfejsu",
 ua:"Скільки даних вміщується на екрані. Для B2B-таблиць компактний режим — не опція, а базова потреба: користувач працює з сотнями рядків.",
 o:{pl:"Ile danych mieści się na ekranie. W tabelach B2B tryb kompaktowy to nie opcja, tylko podstawowa potrzeba: użytkownik pracuje na setkach wierszy.",
    en:"How much data fits on screen. In B2B tables a compact mode isn't optional, it's a baseline need: the user works with hundreds of rows."},
 ex:{ua:"Додай компактний режим таблиці — у клієнта 400 позицій у замовленні.",
     pl:"Dodaj kompaktowy tryb tabeli — klient ma 400 pozycji w zamówieniu.",
     en:"Add a compact table mode — the customer has 400 line items in an order."},
 d:`<div class="dens">
  <div><div class="cap" style="margin-bottom:4px">domyślna</div><div class="lst"><div>LM358N</div><div>NE555P</div><div>TL072</div></div></div>
  <div><div class="cap" style="margin-bottom:4px">kompakt</div><div class="lst cz"><div>LM358N</div><div>NE555P</div><div>TL072</div><div>LM317</div><div>UA741</div></div></div>
 </div>`},

{c:"J",n:"09",en:"Touch target",alt:"hit area, tap target",pl:"obszar dotyku",
 ua:"Зона реакції на дотик. Мінімум 44×44 px (Apple) / 48×48 dp (Material). Може бути більшою за видиму іконку — і зазвичай має бути.",
 o:{pl:"Strefa reagująca na dotyk. Minimum 44×44 px (Apple) / 48×48 dp (Material). Może być większa niż widoczna ikona — i zwykle powinna.",
    en:"The area that responds to touch. At least 44×44 px (Apple) / 48×48 dp (Material). It can be larger than the visible icon — and usually should be."},
 ex:{ua:"Іконка 20 px, але зона дотику має бути 44 — розтягни хітбокс.",
     pl:"Ikona ma 20 px, ale obszar dotyku musi mieć 44 — rozciągnij hitbox.",
     en:"The icon is 20 px but the touch target has to be 44 — stretch the hit area."},
 d:`<div class="target"><div class="hit"></div><div class="ico"></div></div>
  <div class="cap" style="margin-top:6px">ikona 20 px · hit area 44 px</div>`},

{c:"J",n:"10",en:"Design token",alt:"semantic token, variable",pl:"token projektowy",
 ua:"Названа змінна замість «сирого» значення. Семантичний рівень (surface, border, text-muted) переживає ребрендинг і темну тему; сирий hex — ні.",
 o:{pl:"Nazwana zmienna zamiast «surowej» wartości. Poziom semantyczny (surface, border, text-muted) przetrwa rebranding i tryb ciemny; surowy hex — nie.",
    en:"A named variable instead of a raw value. The semantic layer (surface, border, text-muted) survives a rebrand and dark mode; a raw hex doesn't."},
 ex:{ua:"Не став сюди hex — бери токен surface, інакше темна тема поламається.",
     pl:"Nie wstawiaj tu heksa — weź token surface, inaczej tryb ciemny się wysypie.",
     en:"Don't hard-code the hex — use the surface token, or dark mode will break."},
 note:"У Figma це <b>zmienne</b> (variables). Рівні: primitive → semantic → component.",
 nt:{pl:"W Figmie to <b>zmienne</b> (variables). Poziomy: primitive → semantic → component.",
     en:"In Figma these are <b>variables</b>. The levels: primitive → semantic → component."},
 d:`<div class="tok">
  <div><b style="background:#0B5C43"></b>color.action.primary<span>#0B5C43</span></div>
  <div><b style="background:#A32B1C"></b>color.feedback.danger<span>#A32B1C</span></div>
  <div><b style="background:#D2D7D1"></b>color.border.default<span>#D2D7D1</span></div>
  <div><b style="background:#F5F7F3"></b>color.surface.subtle<span>#F5F7F3</span></div>
 </div>`},

{c:"J",n:"11",en:"Slot",alt:"content slot, children",pl:"slot",
 ua:"Місце в компоненті, куди вставляється довільний контент. У специфікації описуй слоти явно: що можна вкласти, а що ні.",
 o:{pl:"Miejsce w komponencie, w które wstawia się dowolną treść. W specyfikacji opisuj sloty wprost: co wolno w nie włożyć, a czego nie.",
    en:"A place inside a component where arbitrary content goes. Spell the slots out in the spec: what may go in and what may not."},
 ex:{ua:"Зроби тут slot — у footer картки треба вставляти різні дії.",
     pl:"Zrób tu slot — w stopce karty trzeba wstawiać różne akcje.",
     en:"Make this a slot — the card footer needs to take different actions."},
 d:`<div style="width:100%;max-width:240px;border:1.5px dashed var(--brass);border-radius:var(--r);padding:9px;background:var(--surface)">
  <div class="cap" style="color:var(--brass);margin-bottom:6px">slot: header</div>
  <div style="font:600 12.5px var(--sans);margin-bottom:7px">Parametry</div>
  <div class="cap" style="color:var(--brass);margin-bottom:6px">slot: content</div>
  <div style="font-size:11.5px;color:var(--muted)">4,7 kΩ · 0805 · ±1%</div>
 </div>`},

{c:"J",n:"12",en:"Variant",alt:"property, component prop",pl:"wariant",
 ua:"Керована властивість компонента: size, tone, state. Правило: якщо різниця тільки візуальна — це варіант; якщо змінюється поведінка — окремий компонент.",
 o:{pl:"Sterowana właściwość komponentu: size, tone, state. Zasada: jeśli różnica jest tylko wizualna — to wariant; jeśli zmienia się zachowanie — osobny komponent.",
    en:"A controlled property of a component: size, tone, state. Rule: if the difference is only visual it's a variant; if the behaviour changes it's a separate component."},
 ex:{ua:"Це не новий компонент, це варіант — міняється тільки розмір.",
     pl:"To nie jest nowy komponent, tylko wariant — zmienia się sam rozmiar.",
     en:"That's not a new component, it's a variant — only the size changes."},
 d:`<div class="col" style="max-width:250px">
  <div class="row"><span class="cap" style="width:44px;text-align:right">size</span><button class="b b-p" style="font-size:11px;padding:5px 9px">sm</button><button class="b b-p" style="font-size:12.5px;padding:8px 12px">md</button><button class="b b-p" style="font-size:14px;padding:10px 15px">lg</button></div>
  <div class="row"><span class="cap" style="width:44px;text-align:right">tone</span><button class="b b-p">primary</button><button class="b b-s">neutral</button><button class="b b-d">danger</button></div>
 </div>`},

{c:"J",n:"13",en:"Affordance",alt:"perceived affordance",pl:"afordancja",
 ua:"Візуальна підказка, що з елементом можна зробити. Підкреслення = клікабельне, тінь = натискається, курсор-рука = інтерактивне. Плоский дизайн часто ламає це першим.",
 o:{pl:"Wizualna podpowiedź, co można z elementem zrobić. Podkreślenie = klikalne, cień = da się wcisnąć, kursor-łapka = interaktywne. Płaski design łamie to jako pierwsze.",
    en:"The visual hint about what you can do with an element. An underline means clickable, a shadow means pressable, a hand cursor means interactive. Flat design breaks this first."},
 ex:{ua:"По цій картці не видно, що вона клікабельна — бракує афордансу.",
     pl:"Po tej karcie nie widać, że jest klikalna — brakuje afordancji.",
     en:"Nothing about that card says it's clickable — it has no affordance."},
 d:`<div class="col" style="max-width:230px">
  <button class="b b-p" style="justify-content:center;box-shadow:0 2px 0 #073C2C">wygląda na klikalny</button>
  <div style="text-align:center;padding:9px;border-radius:var(--r);background:var(--well);color:var(--muted);font-size:12px">nie wygląda</div>
 </div>`},

{c:"J",n:"14",en:"Safe area",alt:"safe area insets",pl:"obszar bezpieczny",
 ua:"Зона екрана, вільна від системних елементів — вирізу, індикатора Home, закруглень. Кнопки в цій зоні недосяжні або перекриті.",
 o:{pl:"Strefa ekranu wolna od elementów systemowych — wcięcia, wskaźnika Home, zaokrągleń. Przyciski w tej strefie są nieosiągalne albo zasłonięte.",
    en:"The part of the screen clear of system elements — the notch, the home indicator, the rounded corners. Buttons placed there are unreachable or covered."},
 ex:{ua:"Кнопка сидить під індикатором Home — підніми її в безпечну зону.",
     pl:"Przycisk siedzi pod wskaźnikiem Home — podnieś go do obszaru bezpiecznego.",
     en:"That button sits under the home indicator — lift it into the safe area."},
 d:`<div class="scene" style="max-width:130px;height:150px;border-radius:14px;border-width:2px">
  <div style="position:absolute;top:0;left:50%;transform:translateX(-50%);width:44px;height:14px;background:var(--ink);border-radius:0 0 8px 8px"></div>
  <div style="position:absolute;inset:20px 8px 22px;border:1.5px dashed var(--brass);border-radius:5px"></div>
  <div style="position:absolute;bottom:5px;left:50%;transform:translateX(-50%);width:44px;height:3px;background:var(--ink);border-radius:9px"></div>
 </div>`},

];
