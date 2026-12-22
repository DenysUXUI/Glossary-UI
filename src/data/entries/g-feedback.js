/* G · Статус і фідбек. Формат запису — docs/content.md */
export default [

{c:"G",n:"01",en:"Toast",alt:"snackbar",pl:"powiadomienie tymczasowe",
 ua:"Коротке підтвердження дії, зникає само за 4–6 с. Не для помилок, які треба прочитати. Дія «Cofnij» усередині — найкорисніший патерн.",
 o:{pl:"Krótkie potwierdzenie akcji, znika samo po 4–6 s. Nie do błędów, które trzeba przeczytać. Akcja «Cofnij» w środku to najbardziej użyteczny wzorzec.",
    en:"A short confirmation of an action that disappears by itself after 4–6 s. Not for errors that must be read. An 'Undo' action inside it is the most useful pattern."},
 ex:{ua:"Помилку в тост не клади — вона зникне раніше, ніж її прочитають.",
     pl:"Nie wrzucaj błędu do toasta — zniknie, zanim ktoś go przeczyta.",
     en:"Don't put the error in a toast — it'll be gone before anyone reads it."},
 note:"Material називає це <b>snackbar</b>. У польських командах — <b>toast</b>.",
 nt:{pl:"Material nazywa to <b>snackbar</b>. W polskich zespołach mówi się <b>toast</b>.",
     en:"Material calls this a <b>snackbar</b>. Polish teams say <b>toast</b>."},
 d:`<div class="toast">✓︎ Dodano do koszyka<span class="un">COFNIJ</span></div>`},

{c:"G",n:"02",en:"Alert",alt:"inline message, callout",pl:"komunikat",
 ua:"Вбудоване повідомлення на місці проблеми або контексту. Залишається на екрані. Чотири тони: інфо, успіх, попередження, помилка.",
 o:{pl:"Komunikat osadzony w miejscu problemu albo kontekstu. Zostaje na ekranie. Cztery tony: informacja, sukces, ostrzeżenie, błąd.",
    en:"A message embedded where the problem or context is. It stays on screen. Four tones: info, success, warning, error."},
 ex:{ua:"Постав алерт біля поля, а не зверху сторінки — там де проблема.",
     pl:"Daj komunikat przy polu, a nie na górze strony — tam, gdzie jest problem.",
     en:"Put the alert next to the field, not at the top of the page — where the problem is."},
 d:`<div class="col">
  <div class="al al-i">ⓘ︎ <div><b>Cena progowa</b>Od 500 szt. cena spada do 0,06 zł.</div></div>
  <div class="al al-w">⚑︎ <div><b>Niski stan</b>Zostało 42 szt. w magazynie.</div></div>
  <div class="al al-e">⚠︎ <div><b>Płatność odrzucona</b>Sprawdź dane karty.</div></div>
 </div>`},

{c:"G",n:"03",en:"Badge",alt:"counter, notification dot",pl:"znacznik liczbowy",
 ua:"Лічильник або крапка на іконці. Понад 99 — «99+». Крапка без числа, коли важливий сам факт новизни, а не кількість.",
 o:{pl:"Licznik albo kropka na ikonie. Powyżej 99 — «99+». Kropka bez liczby, gdy liczy się sam fakt nowości, a nie ilość.",
    en:"A counter or a dot on an icon. Over 99 it becomes '99+'. Use a dot with no number when the fact that something is new matters more than how much."},
 ex:{ua:"Тут вистачить крапки — точна кількість непрочитаних нікому не потрібна.",
     pl:"Tu wystarczy kropka — dokładna liczba nieprzeczytanych nikomu nie jest potrzebna.",
     en:"A dot is enough here — nobody needs the exact unread count."},
 d:`<div class="row" style="gap:18px">
  <span class="bwrap"><button class="b b-s b-i"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="9.5" cy="20" r="1.3"/><circle cx="18" cy="20" r="1.3"/><path d="M2 3h2.6l2.7 12.3a1.4 1.4 0 0 0 1.4 1.1h8.6a1.4 1.4 0 0 0 1.4-1.1L21 7.2H6"/></svg></button><span class="badge">7</span></span>
  <span class="bwrap"><button class="b b-s b-i"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M3.2 6.7 12 13l8.8-6.3"/></svg></button><span class="badge">99+</span></span>
  <span class="bwrap"><button class="b b-s b-i"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8.6a6 6 0 1 0-12 0c0 5.6-2 6.9-2 6.9h16s-2-1.3-2-6.9"/><path d="M10.2 19.4a2.2 2.2 0 0 0 3.6 0"/></svg></button><span class="badge dot"></span></span>
 </div>`},

{c:"G",n:"04",en:"Status indicator",alt:"status pill, state chip",pl:"wskaźnik statusu",
 ua:"Показує стан об'єкта. Колір + текст + іконка — колір сам по собі не читається дальтоніками (8% чоловіків).",
 o:{pl:"Pokazuje stan obiektu. Kolor plus tekst plus ikona — sam kolor nie czyta się dla daltonistów (8% mężczyzn).",
    en:"Shows an object's state. Colour plus text plus icon — colour alone doesn't read for colour-blind users (8% of men)."},
 ex:{ua:"Статус тільки кольором не читається — додай текст і іконку.",
     pl:"Sam kolor statusu się nie czyta — dodaj tekst i ikonę.",
     en:"Colour alone doesn't convey the status — add text and an icon."},
 d:`<div class="row">
  <span class="pill ok"><i></i>Na magazynie</span>
  <span class="pill wr"><i></i>Na zamówienie</span>
  <span class="pill no"><i></i>Wycofany</span>
 </div>`},

{c:"G",n:"05",en:"Progress bar",alt:"determinate progress",pl:"pasek postępu",
 ua:"Прогрес із відомим завершенням. Показуй відсоток або «3 z 5» — сама смуга без числа не знімає невизначеності.",
 o:{pl:"Postęp o znanym końcu. Pokazuj procent albo «3 z 5» — sam pasek bez liczby nie zdejmuje niepewności.",
    en:"Progress with a known end. Show a percentage or '3 of 5' — a bar without a number doesn't remove the uncertainty."},
 ex:{ua:"Додай до смуги число — «3 z 5» знімає питання, скільки лишилось.",
     pl:"Dodaj do paska liczbę — «3 z 5» zdejmuje pytanie, ile jeszcze zostało.",
     en:"Put a number on the bar — '3 of 5' answers how much is left."},
 d:`<div class="prog"><div class="tr"><div class="fl"></div></div>
  <div class="mt"><span>Import BOM</span><span>64% · 320/500</span></div>
 </div>`},

{c:"G",n:"06",en:"Indeterminate progress",alt:"loading bar",pl:"pasek nieokreślony",
 ua:"Тривалість невідома. Використовуй, коли не можеш порахувати прогрес — але додай текст, що саме відбувається.",
 o:{pl:"Czas trwania nieznany. Stosuj, gdy nie da się policzyć postępu — ale dopisz, co się właściwie dzieje.",
    en:"The duration is unknown. Use it when progress can't be measured — but add text saying what's actually happening."},
 ex:{ua:"Якщо не можемо порахувати прогрес — хоч напиши, що зараз відбувається.",
     pl:"Jeśli nie umiemy policzyć postępu — napisz chociaż, co się teraz dzieje.",
     en:"If we can't measure progress, at least say what's happening."},
 d:`<div class="prog ind"><div class="tr"><div class="fl"></div></div>
  <div class="mt"><span>Sprawdzanie dostępności…</span><span></span></div>
 </div>`},

{c:"G",n:"07",en:"Spinner",alt:"loader, activity indicator",pl:"wskaźnik ładowania",
 ua:"Кругове очікування. До ~1 с краще нічого не показувати, після ~10 с — потрібен текст або скасування.",
 o:{pl:"Okrągłe oczekiwanie. Do ~1 s lepiej nie pokazywać nic, po ~10 s potrzebny jest tekst albo możliwość anulowania.",
    en:"A circular wait. Under ~1 s show nothing at all; after ~10 s you need text or a way to cancel."},
 ex:{ua:"Спінер висить 15 секунд без пояснень — додай текст і скасування.",
     pl:"Wskaźnik ładowania wisi 15 sekund bez wyjaśnień — dodaj tekst i anulowanie.",
     en:"The spinner hangs for 15 seconds with no explanation — add text and a cancel."},
 d:`<div class="row" style="gap:20px">
  <div class="spin"></div>
  <div class="dots"><span></span><span></span><span></span></div>
 </div>`},

{c:"G",n:"08",en:"Skeleton",alt:"placeholder loader",pl:"szkielet ładowania",
 ua:"Сірий каркас майбутнього контенту. Знижує відчуття очікування краще за спінер, бо показує структуру наперед.",
 o:{pl:"Szary szkielet przyszłej treści. Zmniejsza odczucie czekania lepiej niż spinner, bo z góry pokazuje strukturę.",
    en:"A grey skeleton of the content to come. It reduces the feeling of waiting better than a spinner because it shows the structure in advance."},
 ex:{ua:"Постав skeleton замість спінера — видно структуру ще до завантаження.",
     pl:"Daj szkielet ładowania zamiast spinnera — widać strukturę jeszcze przed załadowaniem.",
     en:"Use a skeleton instead of a spinner — you see the structure before it loads."},
 d:`<div class="skel"><div class="t"></div><div></div><div class="w8"></div><div class="w6"></div></div>`},

{c:"G",n:"09",en:"Empty state",alt:"blank state, zero state",pl:"stan pusty",
 ua:"Екран без даних. Три обов'язкові частини: що тут буде, чому зараз пусто, кнопка першої дії. Найчастіше проєктується в останню чергу — і дарма.",
 o:{pl:"Ekran bez danych. Trzy obowiązkowe części: co tu będzie, dlaczego teraz jest pusto, przycisk pierwszej akcji. Najczęściej projektowany na końcu — i niesłusznie.",
    en:"A screen with no data. Three mandatory parts: what will be here, why it's empty now, and a button for the first action. Usually designed last — and it shouldn't be."},
 ex:{ua:"Порожній стан не може бути просто «Brak danych» — дай першу дію.",
     pl:"Stan pusty nie może być samym «Brak danych» — daj pierwszą akcję.",
     en:"An empty state can't just say 'No data' — give people a first action."},
 d:`<div class="mty"><div class="ic">▤︎</div>
  <b>Brak zapisanych list BOM</b>
  <p>Wgraj plik CSV lub dodaj pozycje ręcznie z katalogu.</p>
  <button class="b b-p" style="font-size:11.5px;padding:7px 11px">Wgraj BOM</button>
 </div>`},

{c:"G",n:"10",en:"Error state",alt:"404, error page",pl:"strona błędu",
 ua:"Що зламалось + що робити далі. Ніколи не залишай тупик: посилання на пошук, каталог або підтримку.",
 o:{pl:"Co się zepsuło plus co robić dalej. Nigdy nie zostawiaj ślepego zaułka: link do wyszukiwarki, katalogu albo wsparcia.",
    en:"What broke plus what to do next. Never leave a dead end: link to search, the catalogue or support."},
 ex:{ua:"З 404 нема куди йти — додай пошук і посилання на каталог.",
     pl:"Z 404 nie ma dokąd pójść — dodaj wyszukiwarkę i link do katalogu.",
     en:"There's nowhere to go from that 404 — add search and a link to the catalogue."},
 d:`<div class="err404"><b>404</b><p>Nie znaleźliśmy tej strony.<br>Spróbuj wyszukać symbol produktu.</p></div>`},

{c:"G",n:"11",en:"Meter",alt:"gauge",pl:"miernik",
 ua:"Значення в межах шкали з якісними зонами (добре / погано). На відміну від progress не рухається до завершення — це вимірювання.",
 o:{pl:"Wartość w granicach skali ze strefami jakościowymi (dobrze / źle). W odróżnieniu od paska postępu nie zmierza do końca — to pomiar.",
    en:"A value within a scale that has qualitative zones (good / bad). Unlike a progress bar it isn't heading towards completion — it's a measurement."},
 ex:{ua:"Це не прогрес, а вимірювання — тут потрібен miernik, не pasek postępu.",
     pl:"To nie postęp, tylko pomiar — tu trzeba miernika, a nie paska postępu.",
     en:"That's a measurement, not progress — you need a meter, not a progress bar."},
 d:`<div class="gauge"><div class="tr"><div class="nd"></div></div><small>Wykorzystanie limitu kupieckiego · 56%</small></div>`},

];
