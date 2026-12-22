/* B · Поля вводу. Формат запису — docs/content.md */
export default [

{c:"B",n:"01",en:"Text field",alt:"input, text input",pl:"pole tekstowe",
 ua:"Однорядкове поле для короткого вводу. Ширина поля має натякати на очікувану довжину — поле для індексу не повинно бути на всю ширину форми.",
 o:{pl:"Jednowierszowe pole na krótki wpis. Szerokość pola powinna sugerować oczekiwaną długość — pole na kod pocztowy nie ma zajmować całej szerokości formularza.",
    en:"A single-line field for short input. The width should hint at the expected length — a postcode field shouldn't span the whole form."},
 ex:{ua:"Звузь це поле — індекс не потребує всієї ширини форми.",
     pl:"Zwęź to pole tekstowe — kod pocztowy nie potrzebuje całej szerokości formularza.",
     en:"Narrow that text field — a postcode doesn't need the full form width."},
 d:`<div class="col">
  <label class="lab">Numer katalogowy</label>
  <input class="in" value="LM358N-DIP8">
 </div>`},

{c:"B",n:"02",en:"Textarea",alt:"multiline input",pl:"pole wielowierszowe",
 ua:"Багаторядковий ввід. Висота = очікуваний обсяг тексту. Автозростання краще за скрол усередині поля.",
 o:{pl:"Wpis wielowierszowy. Wysokość = spodziewana objętość tekstu. Automatyczne rosnięcie jest lepsze niż scroll wewnątrz pola.",
    en:"Multi-line input. The height should match the expected volume of text. Auto-growing beats scrolling inside the field."},
 ex:{ua:"Хай textarea росте сама — скрол усередині поля незручний.",
     pl:"Niech pole wielowierszowe rośnie samo — scroll w środku pola jest niewygodny.",
     en:"Let the textarea auto-grow — scrolling inside the field is awkward."},
 d:`<div class="col">
  <label class="lab">Uwagi do zamówienia</label>
  <textarea class="ta">Proszę o dostawę na palecie EUR.</textarea>
 </div>`},

{c:"B",n:"03",en:"Label",alt:"field label",pl:"etykieta",
 ua:"Постійний підпис поля. Ніколи не замінюється плейсхолдером: щойно користувач почав друкувати, плейсхолдер зникає — і контекст втрачається.",
 o:{pl:"Stały podpis pola. Nigdy nie zastępuje się go tekstem zastępczym: gdy tylko użytkownik zacznie pisać, placeholder znika i kontekst przepada.",
    en:"The field's permanent label. Never replace it with a placeholder: the moment the user starts typing the placeholder disappears and the context is gone."},
 ex:{ua:"Поверни лейбли над полями — плейсхолдер зникає, і форма стає ребусом.",
     pl:"Przywróć etykiety nad polami — tekst zastępczy znika i formularz robi się rebusem.",
     en:"Put the labels back above the fields — the placeholder vanishes and the form becomes a puzzle."},
 note:"Зірочка позначає обов'язкове поле. Якщо обов'язкові майже всі — краще позначати навпаки: <b>(opcjonalne)</b>.",
 nt:{pl:"Gwiazdka oznacza pole wymagane. Jeśli wymagane są prawie wszystkie — lepiej oznaczać odwrotnie: <b>(opcjonalne)</b>.",
     en:"An asterisk marks a required field. If almost everything is required, flip it and mark the rest <b>(optional)</b> instead."},
 d:`<div class="col">
  <label class="lab">Adres e-mail <span class="req">*</span></label>
  <input class="in" placeholder="jan.kowalski@firma.pl">
 </div>`},

{c:"B",n:"04",en:"Placeholder",alt:"hint text inside field",pl:"tekst zastępczy",
 ua:"Приклад формату всередині порожнього поля. Низький контраст + зникає при вводі = не місце для інструкцій.",
 o:{pl:"Przykład formatu w pustym polu. Niski kontrast plus znikanie przy pisaniu = nie miejsce na instrukcje.",
    en:"An example of the format inside an empty field. Low contrast plus disappearing as you type means it's no place for instructions."},
 ex:{ua:"Це не плейсхолдер, це інструкція — перенеси її в helper text.",
     pl:"To nie jest tekst zastępczy, tylko instrukcja — przenieś ją do tekstu pomocniczego.",
     en:"That's not a placeholder, it's an instruction — move it to the helper text."},
 d:`<div class="col">
  <label class="lab">NIP</label>
  <input class="in" placeholder="np. 725 000 12 34">
 </div>`},

{c:"B",n:"05",en:"Helper text",alt:"hint, description",pl:"tekst pomocniczy",
 ua:"Постійна підказка під полем: формат, обмеження, навіщо це потрібно. На відміну від плейсхолдера — не зникає.",
 o:{pl:"Stała podpowiedź pod polem: format, ograniczenia, po co to jest. W odróżnieniu od tekstu zastępczego nie znika.",
    en:"A permanent hint under the field: format, limits, why it's needed. Unlike a placeholder, it doesn't disappear."},
 ex:{ua:"Додай helper text про формат NIP, бо всі вводять з дефісами.",
     pl:"Dodaj tekst pomocniczy o formacie NIP-u, bo wszyscy wpisują z myślnikami.",
     en:"Add helper text about the tax-ID format, everyone types it with dashes."},
 d:`<div class="col">
  <label class="lab">Hasło</label>
  <input class="in" type="password" value="········">
  <div class="hint">Min. 8 znaków, w tym cyfra i wielka litera.</div>
 </div>`},

{c:"B",n:"06",en:"Error message",alt:"validation message",pl:"komunikat o błędzie",
 ua:"Що саме не так і як виправити. Не «Błąd», а «Podaj datę w formacie DD.MM.RRRR». Колір — не єдиний носій сенсу: іконка + текст обов'язкові.",
 o:{pl:"Co dokładnie jest nie tak i jak to naprawić. Nie «Błąd», tylko «Podaj datę w formacie DD.MM.RRRR». Kolor nie może być jedynym nośnikiem sensu: ikona plus tekst są obowiązkowe.",
    en:"What exactly is wrong and how to fix it. Not 'Error' but 'Enter the date as DD.MM.YYYY'. Colour can't be the only carrier of meaning: an icon plus text are mandatory."},
 ex:{ua:"«Błąd» нічого не каже — напиши, який формат дати очікуємо.",
     pl:"«Błąd» nic nie mówi — napisz, jakiego formatu daty oczekujemy.",
     en:"'Error' says nothing — write which date format we expect."},
 note:"Валідація <b>on blur</b>, а не на кожному символі. Виняток — індикатор сили пароля.",
 nt:{pl:"Walidacja <b>on blur</b>, a nie na każdym znaku. Wyjątek — wskaźnik siły hasła.",
     en:"Validate <b>on blur</b>, not on every keystroke. The one exception is the password strength meter."},
 d:`<div class="col">
  <label class="lab">Kod pocztowy</label>
  <input class="in bad" value="90200">
  <div class="err">⚠︎ Wpisz kod w formacie 90-200.</div>
 </div>`},

{c:"B",n:"07",en:"Prefix / suffix",alt:"input affix, addon",pl:"przedrostek / przyrostek",
 ua:"Статична частина поля: одиниця, валюта, домен. Знімає навантаження з користувача — не треба друкувати «zł» чи «https://».",
 o:{pl:"Statyczna część pola: jednostka, waluta, domena. Zdejmuje pracę z użytkownika — nie musi wpisywać «zł» ani «https://».",
    en:"A static part of the field: a unit, a currency, a domain. It saves the user work — no need to type 'zł' or 'https://'."},
 ex:{ua:"Винеси «zł» у суфікс поля, хай користувач вводить саме число.",
     pl:"Wynieś «zł» do przyrostka pola, niech użytkownik wpisuje samą liczbę.",
     en:"Move the currency into a suffix so the user types just the number."},
 d:`<div class="col">
  <label class="lab">Cena netto</label>
  <div class="affix"><input class="in" value="12,40"><span>PLN</span></div>
  <label class="lab" style="margin-top:9px">Rezystancja</label>
  <div class="affix"><input class="in" value="4,7"><span>kΩ</span></div>
 </div>`},

{c:"B",n:"08",en:"Character counter",alt:"input counter",pl:"licznik znaków",
 ua:"Показує ліміт. Має сенс лише коли ліміт справді жорсткий; рахунок вниз («залишилось 40») читається швидше за 60/100.",
 o:{pl:"Pokazuje limit. Ma sens tylko wtedy, gdy limit jest naprawdę twardy; odliczanie w dół («zostało 40») czyta się szybciej niż 60/100.",
    en:"Shows the limit. Only worth it when the limit is genuinely hard; counting down ('40 left') reads faster than 60/100."},
 ex:{ua:"Лічильник має рахувати вниз — «zostało 40» читається швидше за 60/100.",
     pl:"Licznik ma odliczać w dół — «zostało 40» czyta się szybciej niż 60/100.",
     en:"Make the counter count down — '40 left' reads faster than 60/100."},
 d:`<div class="col">
  <label class="lab">Nazwa projektu</label>
  <input class="in" value="Sterownik LED — rewizja B">
  <div class="counter"><span>Widoczne na liście</span><span>27/60</span></div>
 </div>`},

{c:"B",n:"09",en:"Search field",alt:"search bar, search input",pl:"pole wyszukiwania",
 ua:"Вхідна точка пошуку. Обов'язкові дрібниці: іконка лупи, кнопка очистки, збереження запиту після переходу на результати.",
 o:{pl:"Punkt wejścia do wyszukiwania. Obowiązkowe drobiazgi: ikona lupy, przycisk czyszczenia, zachowanie zapytania po przejściu na wyniki.",
    en:"The entry point to search. The mandatory details: a magnifier icon, a clear button, and keeping the query after moving to the results."},
 ex:{ua:"Запит губиться на сторінці результатів — треба лишати його в полі.",
     pl:"Zapytanie ginie na stronie wyników — trzeba je zostawiać w polu.",
     en:"The query is lost on the results page — it has to stay in the field."},
 d:`<div class="col">
  <div class="affix"><span><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="6.4"/><path d="m20 20-4.4-4.4"/></svg></span><input class="in" value="rezystor 4.7k 0805"><span style="cursor:pointer">✕︎</span></div>
 </div>`},

{c:"B",n:"10",en:"Password field",alt:"masked input",pl:"pole hasła",
 ua:"Замаскований ввід з перемикачем «показати». Приховування без можливості перевірити — головна причина помилок при вході.",
 o:{pl:"Zamaskowany wpis z przełącznikiem «pokaż». Ukrywanie bez możliwości sprawdzenia to główna przyczyna błędów przy logowaniu.",
    en:"Masked input with a show/hide toggle. Hiding it with no way to check is the main source of sign-in errors."},
 ex:{ua:"Додай перемикач «показати» — без нього люди помиляються на вході.",
     pl:"Dodaj przełącznik «pokaż» — bez niego ludzie mylą się przy logowaniu.",
     en:"Add a show-password toggle — without it people fail the sign-in."},
 d:`<div class="col">
  <label class="lab">Hasło</label>
  <div class="affix"><input class="in" type="password" value="tajnehaslo"><span style="cursor:pointer"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M1.8 12S5.7 5.8 12 5.8 22.2 12 22.2 12 18.3 18.2 12 18.2 1.8 12 1.8 12Z"/><circle cx="12" cy="12" r="2.9"/></svg></span></div>
 </div>`},

{c:"B",n:"11",en:"OTP input",alt:"PIN input, verification code",pl:"pole kodu jednorazowego",
 ua:"Розбитий на клітинки код з SMS/пошти. Має підтримувати вставку всього коду одразу — інакше користувач вставляє 6 цифр у першу клітинку.",
 o:{pl:"Kod z SMS-a lub maila rozbity na osobne pola. Musi obsługiwać wklejenie całego kodu naraz — inaczej użytkownik wkleja 6 cyfr do pierwszej kratki.",
    en:"A code from SMS or email split into separate boxes. It must accept the whole code pasted at once — otherwise the user drops all six digits into the first box."},
 ex:{ua:"OTP не приймає вставку всього коду — люди клеять 6 цифр у першу клітинку.",
     pl:"Pole kodu nie przyjmuje wklejenia całości — ludzie wklejają 6 cyfr do pierwszej kratki.",
     en:"The OTP field won't take a full paste — people dump all six digits in the first box."},
 d:`<div class="col" style="align-items:center">
  <div class="otp"><i>4</i><i>0</i><i>7</i><i class="act">|</i><i></i><i></i></div>
  <div class="hint" style="text-align:center">Kod wysłany na +48 ••• ••• 421</div>
 </div>`},

{c:"B",n:"12",en:"File upload",alt:"dropzone, file picker",pl:"przesyłanie plików",
 ua:"Кнопка + зона перетягування. Завжди вказуй дозволені формати й максимальний розмір ДО спроби завантаження.",
 o:{pl:"Przycisk plus strefa przeciągania. Zawsze podawaj dozwolone formaty i maksymalny rozmiar PRZED próbą wysłania.",
    en:"A button plus a drop zone. Always state the allowed formats and maximum size BEFORE the upload is attempted."},
 ex:{ua:"Напиши формати й ліміт до завантаження, а не в помилці після нього.",
     pl:"Napisz formaty i limit przed wysyłką, a nie w błędzie po niej.",
     en:"State the formats and the size limit up front, not in an error afterwards."},
 d:`<div class="drop">
  <div style="font-size:19px;margin-bottom:5px"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.5v-12M7.2 12.8 12 8l4.8 4.8M4 3.5h16"/></svg></div>
  <b>Przeciągnij plik BOM</b>
  <small>.csv, .xlsx — do 10 MB</small>
 </div>`},

{c:"B",n:"13",en:"Form",alt:"data entry form",pl:"formularz",
 ua:"Набір полів з однією метою. Одна колонка, логічні групи, дія-підтвердження внизу зліва або справа — консистентно в межах продукту.",
 o:{pl:"Zestaw pól z jednym celem. Jedna kolumna, logiczne grupy, akcja potwierdzająca na dole po lewej albo po prawej — konsekwentnie w całym produkcie.",
    en:"A set of fields with one goal. One column, logical groups, the confirming action at the bottom left or right — consistently across the product."},
 ex:{ua:"Форму в одну колонку — дві колонки збивають порядок читання.",
     pl:"Formularz w jednej kolumnie — dwie kolumny psują kolejność czytania.",
     en:"Make the form single-column — two columns break the reading order."},
 d:`<div class="col">
  <div><label class="lab">Firma</label><input class="in" value="Elektro-Serwis Sp. z o.o."></div>
  <div><label class="lab">NIP</label><input class="in" value="725 000 12 34"></div>
  <button class="b b-p" style="justify-content:center;margin-top:2px">Zapisz dane</button>
 </div>`},

{c:"B",n:"14",en:"Fieldset",alt:"field group",pl:"grupa pól",
 ua:"Смислова група полів зі спільним заголовком. Для screen reader — &lt;fieldset&gt; + &lt;legend&gt;, інакше зв'язок між групою та полями втрачається.",
 o:{pl:"Znaczeniowa grupa pól ze wspólnym nagłówkiem. Dla czytnika ekranu — &lt;fieldset&gt; plus &lt;legend&gt;, inaczej związek między grupą a polami przepada.",
    en:"A meaningful group of fields under a shared heading. For screen readers it's &lt;fieldset&gt; plus &lt;legend&gt;, otherwise the link between the group and the fields is lost."},
 ex:{ua:"Загорни адресу доставки у fieldset — інакше скрінрідер не бачить групи.",
     pl:"Zawiń adres dostawy w fieldset — inaczej czytnik ekranu nie widzi grupy.",
     en:"Wrap the delivery address in a fieldset — otherwise the screen reader can't see the group."},
 d:`<div class="col">
  <div class="cap" style="margin-bottom:2px">Adres dostawy</div>
  <input class="in" value="ul. Ustronna 41" style="margin-bottom:7px">
  <div style="display:flex;gap:7px"><input class="in" value="93-350" style="width:78px"><input class="in" value="Łódź"></div>
 </div>`},

];
