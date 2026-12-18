// Термін дня — глосарій «Katalog UI»: EN назва (питання) → польський термін → пояснення українською. 5 термінів на день.
// [id, EN, PL, UA — перше речення пояснення, фраза з робочої розмови польською]
const T = [
["A-01","Button","przycisk","Запускає дію: відправити форму, відкрити модалку, видалити.","Zróbmy ten przycisk jako secondary — primary zostaje na «Dodaj do koszyka»."],
["A-02","Icon button","przycisk ikonowy","Кнопка тільки з іконкою.","Ten przycisk ikonowy musi mieć tooltip, bo sama ikona jest nieczytelna."],
["A-03","Floating action button","pływający przycisk akcji","Одна головна дія екрана, зафіксована поверх контенту.","FAB tu nie pasuje — to widok desktopowy, dajmy zwykły przycisk primary w nagłówku."],
["A-04","Button group","grupa przycisków","Кілька рівнозначних дій, склеєних в один блок.","To jest grupa przycisków, nie segmented control — one nic nie przełączają, tylko wykonują akcje."],
["A-05","Segmented control","kontrolka segmentowa","Перемикає режим перегляду — 2–5 взаємовиключних опцій.","Daj tu segmented control, są tylko trzy widoki — dropdown to przerost formy."],
["A-06","Split button","przycisk dzielony","Основна дія + стрілка з альтернативами.","Zróbmy z tego przycisk dzielony: «Zapisz» zostaje na wierzchu, reszta pod strzałką."],
["A-07","Link","link","Переміщує користувача (нова адреса).","To powinien być link, nie przycisk — użytkownik idzie na inną stronę, a nie wykonuje akcję."],
["A-08","Call to action","wezwanie do działania","Не компонент, а роль: головний заклик на екрані.","Na tym ekranie mamy dwa CTA i konkurują ze sobą — zostawmy jedno."],
["A-09","Disabled state","przycisk nieaktywny","Дія недоступна.","Nie wyłączaj tego przycisku — dodaj tooltip, dlaczego nie da się złożyć zamówienia."],
["B-01","Text field","pole tekstowe","Однорядкове поле для короткого вводу.","Zwęź to pole tekstowe — kod pocztowy nie potrzebuje całej szerokości formularza."],
["B-02","Textarea","pole wielowierszowe","Багаторядковий ввід.","Niech pole wielowierszowe rośnie samo — scroll w środku pola jest niewygodny."],
["B-03","Label","etykieta","Постійний підпис поля.","Przywróć etykiety nad polami — tekst zastępczy znika i formularz robi się rebusem."],
["B-05","Helper text","tekst pomocniczy","Постійна підказка під полем: формат, обмеження, навіщо це потрібно.","Dodaj tekst pomocniczy o formacie NIP-u, bo wszyscy wpisują z myślnikami."],
["B-06","Error message","komunikat o błędzie","Що саме не так і як виправити.","«Błąd» nic nie mówi — napisz, jakiego formatu daty oczekujemy."],
["B-07","Prefix / suffix","przedrostek / przyrostek","Статична частина поля: одиниця, валюта, домен.","Wynieś «zł» do przyrostka pola, niech użytkownik wpisuje samą liczbę."],
["B-08","Character counter","licznik znaków","Показує ліміт.","Licznik ma odliczać w dół — «zostało 40» czyta się szybciej niż 60/100."],
["B-09","Search field","pole wyszukiwania","Вхідна точка пошуку.","Zapytanie ginie na stronie wyników — trzeba je zostawiać w polu."],
["B-10","Password field","pole hasła","Замаскований ввід з перемикачем «показати».","Dodaj przełącznik «pokaż» — bez niego ludzie mylą się przy logowaniu."],
["B-11","OTP input","pole kodu jednorazowego","Розбитий на клітинки код з SMS/пошти.","Pole kodu nie przyjmuje wklejenia całości — ludzie wklejają 6 cyfr do pierwszej kratki."],
["B-12","File upload","przesyłanie plików","Кнопка + зона перетягування.","Napisz formaty i limit przed wysyłką, a nie w błędzie po niej."],
["B-13","Form","formularz","Набір полів з однією метою.","Formularz w jednej kolumnie — dwie kolumny psują kolejność czytania."],
["B-14","Fieldset","grupa pól","Смислова група полів зі спільним заголовком.","Zawiń adres dostawy w fieldset — inaczej czytnik ekranu nie widzi grupy."],
["C-01","Checkbox","pole wyboru","Множинний вибір або згода.","Kliknięcie w etykietę nie przełącza checkboxa — to trzeba naprawić."],
["C-02","Indeterminate checkbox","stan nieokreślony","Третій стан для батьківського чекбокса, коли частина дочірніх вибрана.","Rodzicielski checkbox ma być w stanie nieokreślonym — zaznaczone są nie wszystkie wiersze."],
["C-03","Radio group","przyciski opcji","Рівно один варіант із кількох.","Tu trzeba przycisków opcji, nie checkboxów — warianty się wykluczają."],
["C-04","Switch","przełącznik","Вмикає/вимикає налаштування з негайним ефектом — без кнопки «зберегти».","Przełącznik działa natychmiast — jeśli tu trzeba «zapisz», daj checkbox."],
["C-05","Select","lista rozwijana","Вибір одного зі списку, коли варіантів багато (7+).","Tu są tylko trzy opcje — daj przyciski opcji, a nie listę rozwijaną."],
["C-06","Combobox","pole kombi","Поле вводу + випадний список: можна друкувати або вибрати.","Producentów jest 400 — tu trzeba pola kombi z wyszukiwaniem, a nie zwykłej listy."],
["C-07","Multiselect","lista wielokrotnego wyboru","Кілька значень в одному полі, вибране показується чипами.","Sprawdź, co będzie przy 10 zaznaczonych — pole nie może rozwalić formularza."],
["C-08","Autocomplete","autouzupełnianie","Підказки під час вводу.","Pierwszy wynik skacze przy każdym znaku — ustabilizuj go."],
["C-09","Slider","suwak","Приблизне значення в діапазоні.","Zdubluj suwak polem liczbowym — dokładnej wartości nim nie trafisz."],
["C-10","Range slider","suwak zakresu","Два маркери — «від» і «до».","Do suwaka zakresu dodaj pola «od» i «do» — inaczej ceny nie ustawisz."],
["C-11","Stepper","pole liczbowe z krokiem","Число + кнопки «−/+».","Niech ilość da się wpisać z klawiatury — 250 szt. plusem się nie naklika."],
["C-12","Date picker","selektor daty","Календар для вибору дати.","Zostaw ręczny wpis daty — nikt nie będzie klikał 14 miesięcy wstecz."],
["C-13","Date range picker","selektor zakresu dat","Вибір періоду «від–до».","Dodaj gotowce «ostatnie 7 dni» i «ten miesiąc» — z nich korzysta się najczęściej."],
["C-14","Color picker","próbnik koloru","Вибір кольору.","Daj paletę z tokenów, a nie pełne spektrum — inaczej będzie 40 odcieni zieleni."],
["C-15","Rating","ocena","Оцінка або відображення середньої.","Obok gwiazdek pokaż liczbę i liczbę opinii — same gwiazdki nic nie mówią."],
["D-01","Header","nagłówek","Верхня смуга: логотип, пошук, акаунт, кошик.","W nagłówku jest za dużo — zostaw to, co potrzebne na każdej stronie."],
["D-02","Footer","stopka","Низ сторінки: правова інформація, контакти, карта сайту.","Wynieś NIP i warunki płatności do stopki — w B2B szuka się tego właśnie tam."],
["D-03","Sidebar","panel boczny","Вертикальна навігація зліва.","Przy trzech poziomach katalogu weź panel boczny, poziome menu tego nie udźwignie."],
["D-04","Navigation rail","wąski pasek nawigacji","Вузька смуга з іконками + підписами.","Na tablecie daj wąski pasek nawigacji — panel boczny zjada pół ekranu."],
["D-05","Tabs","zakładki","Перемикання між рівнозначними панелями в межах одного контексту.","Zakładka nie zmienia adresu — nie da się jej wysłać linkiem."],
["D-06","Breadcrumb","okruszki","Шлях по ієрархії.","Dodaj okruszki — z czwartego poziomu katalogu nie da się wyjść wyżej."],
["D-07","Pagination","paginacja","Розбиття довгого списку на сторінки.","Tu lepsza będzie paginacja, a nie nieskończone przewijanie — ludzie wracają na stronę 7."],
["D-08","Dropdown menu","menu rozwijane","Список дій, що відкривається з кнопки.","«Usuń» przenieś na dół menu i oddziel separatorem."],
["D-09","Context menu","menu kontekstowe","Меню по правому кліку, прив'язане до конкретного об'єкта.","Akcja jest tylko pod prawym kliknięciem — na dotyku nie da się do niej dojść."],
["D-10","Mega menu","mega menu","Широка панель з усіма категоріями одразу.","Mega menu odpala się od przypadkowego ruchu — daj opóźnienie 150 ms."],
["D-11","Stepper (progress steps)","wskaźnik kroków","Показує, де користувач у багатокроковому процесі.","Dodaj wskaźnik kroków w koszyku — ludzie nie wiedzą, ile jeszcze zostało."],
["D-12","Command palette","paleta poleceń","Пошук по всіх діях застосунку з клавіатури.","Paleta poleceń to przyspieszacz, a nie jedyna droga — zostaw funkcję też w menu."],
["D-13","Toolbar","pasek narzędzi","Група інструментів над контентом.","Poprzestawiaj narzędzia według częstotliwości użycia, a nie alfabetycznie."],
["D-14","Bottom navigation","dolna nawigacja","3–5 головних розділів у зоні великого пальця.","W dolnej nawigacji ma być maksymalnie 5 działów i żadnych akcji."],
["D-15","Hamburger menu","menu hamburgerowe","Іконка з трьох ліній, що ховає навігацію.","Na desktopie nie chowaj działów do hamburgera — przestaną je otwierać."],
["D-16","Skip link","link pomijający","Прихована ланка, що з'являється на першому Tab і веде одразу до контенту.","Brakuje linku pomijającego — z klawiatury trzeba przetabować całe menu."],
["E-01","Card","karta","Контейнер для пов'язаного набору даних, який працює як одна одиниця.","Klikalny jest tylko tytuł — zrób klikalną całą kartę."],
["E-02","Accordion","akordeon","Стос секцій, які розгортаються.","Nie wkładaj specyfikacji w akordeon — porównuje się je między sobą."],
["E-03","Disclosure","rozwijana sekcja","Одна секція «показати/сховати».","Schowaj szczegóły techniczne pod «pokaż więcej» — większości nie są potrzebne."],
["E-04","Divider","separator","Лінія, що розділяє смислові групи.","Tu wystarczy odstęp zamiast kreski — separator to zbędny szum."],
["E-05","List","lista","Вертикальний перелік однотипних елементів.","Cztery akcje w wierszu — schowaj je do menu, zostaw jedną główną."],
["E-06","Table","tabela","Дані в рядках і колонках для порівняння.","Wyrównaj liczby do prawej i daj cyfry tabelaryczne — inaczej nie widać rzędów wielkości."],
["E-07","Data table","tabela danych","Інтерактивна таблиця: сортування, фільтри, вибір рядків, масові дії, закріплені колонки.","Przypnij pierwszą kolumnę — przy 20 kolumnach nie wiadomo, czyj to wiersz."],
["E-08","Tree view","widok drzewa","Ієрархія з розгортанням гілок.","Strukturę BOM pokaż drzewem, a nie płaską listą."],
["E-09","Scroll area","obszar przewijania","Обмежена зона з власним скролом.","Scroll w scrollu — treści w środku nikt nie doprzewija."],
["E-10","Split view","widok dzielony","Дві панелі з рухомим роздільником.","Zrób widok dzielony — lista po lewej, szczegóły po prawej, bez przeładowań."],
["E-11","Grid","siatka","Модульна сітка з колонок і жолобів.","Przypnij bloki do siatki — teraz każdy żyje własnym życiem."],
["E-12","Sticky element","element przyklejony","Залипає при скролі: шапка таблиці, панель фільтрів, кнопка «do koszyka» на мобільному.","Trzy przyklejone elementy zjadły pół ekranu — zostaw jeden."],
["F-01","Modal","okno modalne","Блокує інтерфейс до відповіді.","Tu okno modalne jest zbędne — to nie przerwanie, wynieś do panelu wysuwanego."],
["F-02","Alert dialog","okno potwierdzenia","Підтвердження незворотної дії.","Zamiast «Tak» napisz na przycisku samą akcję — «Usuń zamówienie»."],
["F-03","Drawer","panel wysuwany","Виїжджає збоку, не розриваючи контекст сторінки.","Filtry do panelu wysuwanego, a nie do modala — kontekst listy ma zostać."],
["F-04","Bottom sheet","dolny panel wysuwany","Мобільний аналог drawer, знизу.","Dodaj uchwyt u góry — inaczej nie widać, że panel się ciągnie."],
["F-05","Popover","wyskakujący panel","Невеликий контейнер, прив'язаний до елемента, з інтерактивним вмістом усередині.","Tu trzeba wyskakującego panelu, a nie podpowiedzi — w środku jest przycisk."],
["F-06","Tooltip","podpowiedź","Короткий пояснювальний текст при наведенні або фокусі.","Nie wkładaj do tooltipa rzeczy ważnych — na telefonie go po prostu nie ma."],
["F-07","Hover card","karta podglądu","Багатший за tooltip прев'ю при наведенні: зображення, метадані, дії.","Karta podglądu wyskakuje natychmiast i przeszkadza — daj opóźnienie 300 ms."],
["F-08","Backdrop","przyciemnienie tła","Напівпрозорий шар під модалкою: фокусує увагу і робить тло неактивним.","Kliknięcie w przyciemnienie ma zamykać panel — teraz nic się nie dzieje."],
["F-09","Lightbox","powiększenie zdjęcia","Повноекранний перегляд зображення.","W powiększeniu dodaj zoom i przełączanie między zdjęciami produktu."],
["F-10","Banner","baner informacyjny","Смуга на всю ширину з важливим повідомленням: технічні роботи, зміна умов доставки.","O pracach technicznych daj baner, a nie toast: toast zniknie po 4 sekundach."],
["G-01","Toast","powiadomienie tymczasowe","Коротке підтвердження дії, зникає само за 4–6 с.","Nie wrzucaj błędu do toasta — zniknie, zanim ktoś go przeczyta."],
["G-02","Alert","komunikat","Вбудоване повідомлення на місці проблеми або контексту.","Daj komunikat przy polu, a nie na górze strony — tam, gdzie jest problem."],
["G-03","Badge","znacznik liczbowy","Лічильник або крапка на іконці.","Tu wystarczy kropka — dokładna liczba nieprzeczytanych nikomu nie jest potrzebna."],
["G-04","Status indicator","wskaźnik statusu","Показує стан об'єкта.","Sam kolor statusu się nie czyta — dodaj tekst i ikonę."],
["G-05","Progress bar","pasek postępu","Прогрес із відомим завершенням.","Dodaj do paska liczbę — «3 z 5» zdejmuje pytanie, ile jeszcze zostało."],
["G-06","Indeterminate progress","pasek nieokreślony","Тривалість невідома.","Jeśli nie umiemy policzyć postępu — napisz chociaż, co się teraz dzieje."],
["G-07","Spinner","wskaźnik ładowania","Кругове очікування.","Wskaźnik ładowania wisi 15 sekund bez wyjaśnień — dodaj tekst i anulowanie."],
["G-08","Skeleton","szkielet ładowania","Сірий каркас майбутнього контенту.","Daj szkielet ładowania zamiast spinnera — widać strukturę jeszcze przed załadowaniem."],
["G-09","Empty state","stan pusty","Екран без даних.","Stan pusty nie może być samym «Brak danych» — daj pierwszą akcję."],
["G-10","Error state","strona błędu","Що зламалось + що робити далі.","Z 404 nie ma dokąd pójść — dodaj wyszukiwarkę i link do katalogu."],
["G-11","Meter","miernik","Значення в межах шкали з якісними зонами (добре / погано).","To nie postęp, tylko pomiar — tu trzeba miernika, a nie paska postępu."],
["H-01","Avatar","awatar","Візуальне представлення людини або компанії.","Niech kolor inicjałów liczy się z imienia — inaczej skacze przy każdym renderze."],
["H-02","Avatar group","grupa awatarów","Кілька учасників у стосі з лічильником залишку.","Pokazuj 4 awatary i «+N» — dalej po prostu się zlewają."],
["H-03","Chip","chip / etykieta","Компактний елемент: активний фільтр, тег, вибране значення.","Z chipa nie wiadomo, co usunie krzyżyk — filtr czy całą grupę."],
["H-04","Icon","ikona","Графічний символ.","Te ikony są z różnych zestawów — grubość kreski się nie zgadza."],
["H-05","Thumbnail","miniatura","Зменшене зображення товару або файлу.","Miniatury mają różne proporcje — przez to siatka skacze."],
["H-06","Carousel","karuzela","Горизонтальна стрічка контенту.","Wyłącz autoprzewijanie — ostatni slajd i tak widzi 1%."],
["H-07","Chart","wykres","Візуалізація даних.","Kołowy się tu nie czyta — daj słupki, one porównują się wzrokiem."],
["H-08","Stat","kafelek ze wskaźnikiem","Одне число з підписом і зміною.","Sama liczba nic nie mówi — dodaj porównanie z poprzednim miesiącem."],
["H-09","Timeline","oś czasu","Хронологія подій.","Status zamówienia pokaż osią czasu — widać, co już było i co dalej."],
["H-10","Kbd","klawisz skrótu","Позначення клавіші в тексті.","Daj skrót obok akcji w menu — tak się je zapamiętuje."],
["H-11","Code block","blok kodu","Моноширинний блок з підсвіткою і кнопкою копіювання.","Dodaj przycisk kopiowania do bloku kodu — bez niego zaznaczanie jest niewygodne."],
["H-12","Truncation","skracanie tekstu","Обрізка довгого тексту з «…».","Nie widać pełnego symbolu po skróceniu — dodaj podpowiedź z pełną nazwą."],
["I-01","Product card","karta produktu","Товар у списку.","Na karcie najpierw symbol i dostępność, a dopiero potem zdjęcie — to jest B2B."],
["I-02","Product listing","listing produktów","Сторінка результатів.","Na listingu decyduje gęstość wiersza — inżynier chce widzieć 30 pozycji, nie 8."],
["I-03","Facets","filtry parametryczne","Фільтри за параметрами з лічильниками.","Nie pokazuj filtrów z zerem wyników — to ślepy zaułek."],
["I-04","Sort control","sortowanie","Порядок результатів.","Podpisz domyślne sortowanie — puste pole nic nie tłumaczy."],
["I-05","Quantity selector","wybór ilości","Кількість товару.","Krok ilości ma odpowiadać wielokrotności opakowania, a minimum — MOQ."],
["I-06","Tiered pricing","ceny progowe","Таблиця цін за обсягом.","Podświetlaj aktywny próg cenowy — klient ma widzieć korzyść z następnego."],
["I-07","Stock indicator","wskaźnik dostępności","Наявність і термін.","Podawaj dokładny stan magazynowy, a nie «dostępny» — to czynnik decydujący."],
["I-08","Mini cart","mini koszyk","Швидкий перегляд кошика без переходу.","W mini koszyku daj zmienić ilość — inaczej jest bezużyteczny."],
["I-09","Compare","porównywarka","Порівняння товарів по параметрах.","Podświetl tylko różnice — inaczej porównywarka nie pomaga wybrać."],
["I-10","Wishlist","schowek","Збережені позиції.","To nie są «ulubione», tylko lista robocza — potrzebny jest eksport i przeniesienie do koszyka."],
["I-11","BOM upload","zamówienie zbiorcze","Завантаження списку позицій файлом.","Po wgraniu BOM-u koniecznie pokaż ekran dopasowania pozycji."],
["J-01","Interaction states","stany komponentu","Мінімальний набір для будь-якого інтерактивного елемента: default, hover, focus, active, disabled.","W makiecie jest tylko stan domyślny — dorysuj hover, fokus i nieaktywny."],
["J-02","Focus ring","obramowanie fokusa","Видима рамка при навігації з клавіатури.","Nie usuwaj obramowania fokusa — to nie kosmetyka, to wymóg dostępności."],
["J-03","Loading state","stan ładowania","Стан кнопки під час запиту.","Przycisk skacze w stanie ładowania — ustal szerokość i zablokuj ponowne kliknięcie."],
["J-04","Leading / trailing icon","ikona wiodąca / końcowa","Іконка до або після тексту.","Daj strzałkę jako ikonę końcową, nie wiodącą — ona mówi o kierunku, a nie o typie."],
["J-05","Chevron","strzałka chevron","Кутова стрілка без «хвоста».","Niech chevron obraca się o 90° przy rozwinięciu — inaczej nie widać, co jest otwarte."],
["J-06","Thumb / track","uchwyt / tor","Анатомія слайдера: track (тор) — доріжка, thumb (uchwyt) — рухома ручка, fill — заповнена частина.","Powiększ uchwyt — 12 px to za mało, palcem się nie trafi."],
["J-07","Elevation","wyniesienie","Рівень «висоти» над поверхнею через тінь.","Ten cień nie jest z naszej skali — weź wyniesienie 2, a nie własne wartości."],
["J-08","Density","gęstość interfejsu","Скільки даних вміщується на екрані.","Dodaj kompaktowy tryb tabeli — klient ma 400 pozycji w zamówieniu."],
["J-09","Touch target","obszar dotyku","Зона реакції на дотик.","Ikona ma 20 px, ale obszar dotyku musi mieć 44 — rozciągnij hitbox."],
["J-10","Design token","token projektowy","Названа змінна замість «сирого» значення.","Nie wstawiaj tu heksa — weź token surface, inaczej tryb ciemny się wysypie."],
["J-11","Slot","slot","Місце в компоненті, куди вставляється довільний контент.","Zrób tu slot — w stopce karty trzeba wstawiać różne akcje."],
["J-12","Variant","wariant","Керована властивість компонента: size, tone, state.","To nie jest nowy komponent, tylko wariant — zmienia się sam rozmiar."],
["J-13","Affordance","afordancja","Візуальна підказка, що з елементом можна зробити.","Po tej karcie nie widać, że jest klikalna — brakuje afordancji."],
["J-14","Safe area","obszar bezpieczny","Зона екрана, вільна від системних елементів — вирізу, індикатора Home, закруглень.","Przycisk siedzi pod wskaźnikiem Home — podnieś go do obszaru bezpiecznego."],
["K-01","Padding","wypełnienie wewnętrzne","Відступ ВСЕРЕДИНІ елемента — між його межею і вмістом.","Tu brakuje paddingu w środku karty — margines między kartami jest OK."],
["K-02","Margin","margines","Відступ ЗЗОВНІ елемента — між ним і сусідами.","Zwiększ margines między sekcjami, bo się zlewają."],
["K-03","Gap","odstęp","Проміжок МІЖ елементами в контейнері.","Daj gap 16 zamiast marginesu na każdej karcie — wtedy ostatniej nie trzeba czyścić."],
["K-04","Gutter","rynna","Проміжок між колонками модульної сітки.","Weźmy 12 kolumn z rynną 24 — standardowa siatka, deweloperowi nie trzeba nic tłumaczyć."],
["K-05","Spacing scale","skala odstępów","Обмежений набір дозволених значень відступу: 4, 8, 12, 16, 24, 32, 48.","Trzymaj się skali — 20 px nie jest z naszej skali, daj 24."],
["K-06","Column grid","siatka kolumnowa","Вертикальні колонки, до яких прив'язується контент.","Karta zajmuje 4 kolumny z 12 — czyli trzy w rzędzie na desktopie."],
["K-07","Baseline grid","siatka bazowa","Горизонтальні лінії з кроком 4 або 8 px, на яких «сидить» текст.","Nagłówek wypada z siatki bazowej — popraw line-height."],
["K-08","Container","kontener","Обмежувач ширини контенту з центруванням.","Ogranicz kontener do 1280 — na szerokim monitorze tekst się rozjeżdża."],
["K-09","Breakpoint","punkt załamania","Ширина екрана, на якій макет перебудовується.","Na punkcie załamania 768 tabela się nie mieści — zamieniamy ją na karty."],
["K-10","Hug / Fill / Fixed","dopasuj / wypełnij / stała","Три режими розміру у Figma Auto Layout.","Daj tu Fill zamiast Fixed — przy długiej nazwie komponent się rozjeżdża."],
["K-11","Constraints","ograniczenia","Як елемент поводиться при зміні розміру батька: прилипає до краю, тягнеться чи лишається по центру.","Przypnij ikonę do prawej krawędzi przez constraints, inaczej ucieknie."],
["K-12","Alignment","wyrównanie","Прив'язка елементів до спільної осі: ліворуч, по центру, праворуч, по верху, по базовій лінії.","Wyrównaj etykiety do lewej — teraz każda jest po swojemu."],
["K-13","Distribution","rozmieszczenie","Як вільний простір розподіляється між елементами: рівні проміжки, притиснуто до країв, по центру.","Rozłóż przyciski przez space-between — nazwa po lewej, akcje po prawej."],
["K-14","Whitespace","biała przestrzeń","Порожній простір як повноцінний елемент композиції.","Nie bój się tu światła — dzieli bloki lepiej niż kreska."],
["K-15","Optical alignment","wyrównanie optyczne","Вирівнювання на око, а не за числами.","Ikona jest matematycznie na środku, ale wygląda na przesuniętą — przesuń ją optycznie o 1 px."],
["K-16","Aspect ratio","proporcje","Співвідношення ширини до висоти: 16:9, 4:3, 1:1.","Ustal proporcję 4:3 dla zdjęć produktu, bo karty skaczą."],
["K-17","Overflow","przepełnienie","Що робити, коли вміст не влазить: обрізати (hidden), дати скрол (scroll) чи випустити (visible).","Co robimy z długą nazwą — przycinamy wielokropkiem czy łamiemy na dwie linie?"],
["K-18","Z-index","kolejność nakładania","Порядок шарів по глибині.","Modal chowa się pod sticky headerem — z-index jest spoza naszej skali."],
["K-19","Full-bleed","na spad","Блок, що виходить за межі контейнера на всю ширину екрана.","Zrób ten baner na spad, nie powinien siedzieć w kontenerze."],
["K-20","Responsive vs adaptive","responsywny vs adaptacyjny","Responsive — макет тече плавно за будь-якої ширини.","Robimy responsywnie, a nie trzy sztywne układy — inaczej na tablecie będzie dziura."],
["L-01","Typeface vs Font","krój pisma vs font","Krój pisma — це дизайн гарнітури (IBM Plex Sans).","To nie jest inny font, to ta sama odmiana — po prostu inny stopień pisma."],
["L-02","Type scale","skala typograficzna","Набір дозволених розмірів тексту з єдиним коефіцієнтом (1.125, 1.25, 1.333).","19 px nie jest ze skali — weź 18 albo 20, inaczej deweloper zapyta, dlaczego akurat tyle."],
["L-03","Line height","interlinia","Відстань між базовими лініями рядків.","Zwiększ interlinię w opisie — wiersze się zlewają, ciężko to czytać."],
["L-04","Letter spacing","światło międzyliterowe","Рівномірний проміжок між УСІМА літерами.","Dodaj trochę światła międzyliterowego do tych wersalików, litery się zlewają."],
["L-05","Kerning","kerning","Підганяння відстані між КОНКРЕТНОЮ парою літер: AV, To, Wa.","W logotypie jest dziura między A i V — to kerning, nie tracking, poprawiamy parę."],
["L-06","Measure","długość wiersza","Кількість символів у рядку.","Wiersz jest za długi — 110 znaków, zwęź kolumnę do 65."],
["L-07","Font weight","grubość kroju","Товщина штриха: 100–900.","To jest fake bold, przeglądarka sama pogrubiła — daj prawdziwy Semibold."],
["L-08","x-height","wysokość x","Висота малої літери «x» без виносних елементів.","Ten font ma niską wysokość x — przy 12 px etykiety będą nieczytelne."],
["L-09","Baseline","linia bazowa","Лінія, на якій «стоять» літери.","Ikona się rozjechała — wyrównaj do linii bazowej, a nie do środka wiersza."],
["L-10","Type hierarchy","hierarchia typograficzna","Порядок читання, заданий розміром, вагою і кольором.","Dwa poziomy nagłówków różnią się tylko rozmiarem — dodaj jeszcze grubość."],
["L-11","Widow / Orphan","wdowa / bękart","Обрубок тексту: одне слово в останньому рядку абзацу або самотній рядок на початку колонки.","W ostatnim wierszu wisi jedno słowo — usuń tę wdowę, psuje blok."],
["L-12","Hanging conjunction","sierota / wiszący spójnik","Польське правило: слова з однієї літери (i, a, o, w, z, u) не лишають у кінці рядка.","Tu «w» zostało na końcu wiersza — daj nbsp, Polak od razu to zauważy."],
["L-13","Text alignment","wyrównanie tekstu","Ліворуч (ragged right) — стандарт для екрана.","Nie justuj tego w webie — zrobią się rzeki, przeglądarka nie dzieli wyrazów jak InDesign."],
["L-14","Tabular figures","cyfry tabelaryczne","Цифри однакової ширини — вирівнюються в колонку.","Włącz cyfry tabelaryczne w kolumnie z cenami, bo się rozjeżdżają."],
["L-15","Uppercase / Small caps","wersaliki / kapitaliki","Капслок читається на 10–20% повільніше — тільки для коротких міток.","Całe zdanie wersalikami się nie czyta — zostaw wersaliki tylko na etykiecie."],
["L-16","Optical size","rozmiar optyczny","Шрифт міняє малюнок літер під кегль: у дрібному — товщі штрихи, у великому — тонші й щільніше.","Weź odmianę Display na duży nagłówek, Text jest tam za drobny."],
];
const CATS = { A: "Дії", B: "Поля вводу", C: "Вибір і перемикання", D: "Навігація", E: "Контейнери", F: "Оверлеї", G: "Статус і фідбек", H: "Контент і дані", I: "E-commerce", J: "Стани й анатомія", K: "Відступи й сітка", L: "Типографіка" };
const GOAL = 5;   // нових термінів на день, як «Nowe pojęcia» у застосунку

const DAY = 86400000;
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const dayOf = (when, zone) => {
  if (typeof when === "string" && /^\d{4}-\d{2}-\d{2}([T ][\d:.]+)?$/.test(when)) return dayAt(+when.slice(0, 4), +when.slice(5, 7), +when.slice(8, 10));
  if (typeof when === "number" && Math.abs(when) < 1e7) return when;
  const date = new Date(typeof when === "number" && when >= 1e9 && when < 4e9 ? when * 1000 : when ?? NaN), p = {};
  if (isNaN(date)) return NaN;
  for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(date)) p[type] = +value;
  return dayAt(p.year, p.month, p.day);
};
const midnights = (now, n = 3) => Array.from({ length: n }, (_, i) => { const d = new Date(now); return { at: new Date(d.getFullYear(), d.getMonth(), d.getDate() + i + 1).getTime() + 1000, state: {} }; });
const dice = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const system = ({ ground = { light: "#FFFFFF", dark: "#1F1F1F" }, well = { light: "#F4F4F4", dark: "#2C2C2C" }, ink = { light: "#1A1A1A", dark: "#EFEFEF" }, gray = { light: "#1A1A1AB3", dark: "#EFEFEFB3" }, accent = ink, muted = { light: "#1A1A1A9E", dark: "#EFEFEF8C" } } = {}) => {
  const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: ink, lineLimit: 1, ...o }), pill = (label, color, { icon, font = 15, ...o }) => HStack({ spacing: 6, clip: "capsule", ...o }, icon ? Icon(icon, { font: 17, weight: "semibold", color }) : null, t(label, font, "semibold", { color, padding: { trailing: icon ? 4 : 0 } }));
  return { ground, well, ink, gray, accent, muted, t, second: (s, font = 15, o = {}) => t(s, font, "regular", { color: gray, ...o }),
    main: (label, action, args, o = {}) => Button({ action, args }, pill(label, ground, { height: 40, padding: { horizontal: 16 }, background: ink, ...o })),
    root: { containerBackground: { linear: [ground, ground] }, tint: accent, color: ink, lineGap: 3, padding: 4, ...FULL } }; };
const P = (light, dark) => ({ light, dark }), LEFT = { maxWidth: "infinity", frameAlign: "leading" }, WIDE = { maxWidth: "infinity" };
const ACCENT = P("#0B5C43", "#5CCB9F");
const S = system({ ground: P("#FFFFFF", "#15191B"), well: P("#F3F4F1", "#252B2E"), ink: P("#15191B", "#F3F4F1"), gray: P("#15191BB3", "#F3F4F1B3"), muted: P("#15191B9E", "#F3F4F18C"), accent: ACCENT });
const { t, second, main, root } = S;

// Порядок термінів перемішаний один раз і однаковий щодня: за 32 дні проходиш усі 160
const ORD = (() => { const r = dice(160), a = T.map((_, i) => i); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; })();
const today = ctx => dayOf(ctx.now, ctx.timeZone);
const cur = ctx => (ctx.state.day === today(ctx) ? ctx.state : { day: today(ctx), k: 0, open: false });
const term = (day, j) => { const e = T[ORD[(day * GOAL + j) % T.length]]; return { en: e[1], pl: e[2], ua: e[3], ex: e[4], cat: CATS[e[0][0]] }; };
const view = ctx => { const s = cur(ctx); return { s, e: term(s.day, s.k), done: Math.min(s.k + (s.open ? 1 : 0), GOAL) }; };

const dots = (v, w) => Dots({ data: Array.from({ length: GOAL }, (_, j) => (j < v.done ? 1 : 0)), columns: GOAL, gap: 0.4, color: ACCENT, ...(v.s.k < GOAL ? { today: v.s.k } : {}), width: w, height: w / GOAL, label: v.done + " з " + GOAL + " термінів сьогодні" });
const act = (v, long, o = {}) => (v.s.open ? main(long ? "Наступний термін" : "Далі", "next", undefined, { icon: "arrow-right", ...o }) : main(long ? "Показати переклад" : "Показати", "flip", undefined, { icon: "eye", ...o }));
const roundAct = v => Button({ action: v.s.open ? "next" : "flip" }, Icon(v.s.open ? "arrow-right" : "eye", { font: 17, weight: "semibold", color: S.ground, width: 40, height: 40, background: S.ink, clip: "circle", label: v.s.open ? "Наступний термін" : "Показати переклад" }));
const cover = (h, big) => VStack({ spacing: 6, height: h, ...WIDE, background: S.well, cornerRadius: 16 }, Icon("eye-slash", { font: big ? 28 : 17, color: S.muted, label: "Відповідь схована" }), t("Польською — ?", big ? 20 : 17, "semibold", { color: S.muted }));
const exBox = (e, h, lines) => VStack({ ...LEFT, height: h, padding: { horizontal: 12 }, background: S.well, cornerRadius: 16, margin: { horizontal: -4 } }, t(e.ex, 13, "regular", { lineLimit: lines, ...LEFT }));
const answer = (v, h, withEx) => (v.s.open
  ? VStack({ align: "leading", spacing: 0, height: h, ...LEFT, frameAlign: "topLeading" },
      t(v.e.pl, 20, "bold", { color: ACCENT, minScale: 0.65, ...LEFT, accentable: true }),
      second(v.e.ua, 15, { lineLimit: 4, ...LEFT, padding: { top: 6 } }),
      Spacer({ minLength: 10 }), withEx ? exBox(v.e, 76, 3) : null)
  : VStack({ margin: { horizontal: -4 } }, cover(h, true)));
const others = (v, pitch, font, table) => { const base = v.s.k < GOAL ? 0 : v.s.k - GOAL + 1; return Array.from({ length: GOAL }, (_, j) => base + j).filter(j => j !== v.s.k).map(j => { const x = term(v.s.day, j), seen = j < v.s.k;
  const en = t(x.en, font, "semibold", { color: seen ? S.ink : S.gray, lineLimit: table ? 2 : 1, ...(table ? { width: 150, frameAlign: "leading" } : LEFT) });
  const pl = seen ? t(x.pl, font, "regular", { color: ACCENT, lineLimit: table ? 2 : 1, ...(table ? { maxWidth: "infinity", frameAlign: "trailing", textAlign: "trailing" } : LEFT) }) : t("—", font, "regular", { color: S.muted, ...(table ? { maxWidth: "infinity", frameAlign: "trailing" } : {}) });
  return table ? HStack({ spacing: 8, height: pitch, ...WIDE }, en, pl) : VStack({ align: "leading", spacing: 2, height: pitch, ...LEFT }, en, pl); }); };
const head = v => HStack({ spacing: 8, ...WIDE, height: 18 }, second("Термін дня", 15, LEFT), dots(v, 60));
const big = s => (s.length > 14 ? 20 : 28);   // слово-герой: 28, довге — 20
const hero = v => t(v.e.en, 28, "bold", { minScale: 0.72, ...LEFT, accentable: true, padding: { top: 8 } });
const out = (b, margin = { horizontal: -4, bottom: -4 }) => VStack({ margin }, b);

widget = {
  layout: 2,
  initialState: { day: null, k: 0, open: false, log: {} },
  refreshMinutes: 720,
  timeline(ctx) { return midnights(ctx.now); },   // о півночі — новий набір із 5 термінів
  actions: {
    flip(ctx) { const s = cur(ctx); Object.assign(ctx.state, { day: s.day, k: s.k, open: true }); },
    next(ctx) {
      const s = cur(ctx), log = { ...(ctx.state.log || {}) };
      log[s.day] = s.k + 1;
      for (const d of Object.keys(log)) if (+d < s.day - 60) delete log[d];
      Object.assign(ctx.state, { day: s.day, k: s.k + 1, open: false, log });
    },
  },
  render(ctx) {
    const f = ctx.family, v = view(ctx), e = v.e, col = { ...root, align: "leading", spacing: 0 };
    if (f === "small") return VStack(col,
      second("Термін дня", 15, { ...LEFT, height: 18 }),
      VStack({ align: "leading", spacing: 2, height: 62, ...LEFT, frameAlign: "topLeading", padding: { top: 2 } },
        v.s.open ? t(e.pl, 20, "bold", { color: ACCENT, lineLimit: 2, minScale: 0.65, ...LEFT, accentable: true })
          : t(e.en, 17, "bold", { lineLimit: 2, minScale: 0.77, ...LEFT, accentable: true })),
      Spacer({ minLength: 8 }), out(act(v, false, { height: 36, padding: { horizontal: 8 }, ...WIDE })));
    if (f === "medium") return ZStack({ ...root, align: "topTrailing" },
      VStack({ align: "leading", spacing: 0, ...FULL, frameAlign: "topLeading" },
        v.s.open ? VStack({ align: "leading", spacing: 0, ...LEFT },
            second(e.en, 15, { ...LEFT, padding: { trailing: 52 } }),
            t(e.pl, big(e.pl), "bold", { color: ACCENT, minScale: 0.65, ...LEFT, height: 34, accentable: true, padding: { top: 2, trailing: 52 } }),
            second(e.ua, 15, { lineLimit: 3, ...LEFT, padding: { top: 4 } }))
          : VStack({ align: "leading", spacing: 0, ...LEFT },
            t(e.en, big(e.en), "bold", { minScale: 0.65, ...LEFT, height: 34, accentable: true, padding: { trailing: 52 } }),
            VStack({ ...LEFT, padding: { top: 8 }, margin: { horizontal: -4, bottom: -4 } }, cover(82, false)))),
      out(roundAct(v), { top: -4, trailing: -4 }));
    if (f === "extraWide") return HStack({ ...root, spacing: 32, align: "top" },
      VStack({ align: "leading", spacing: 0, ...FULL }, head(v), hero(v), Spacer({ minLength: 10, maxHeight: 10 }), answer(v, 196, false), Spacer({ minLength: 12 }), out(act(v, true, WIDE))),
      VStack({ align: "leading", spacing: 0, ...FULL },
        v.s.open ? exBox(e, 96, 4) : VStack({ margin: { horizontal: -4 } }, VStack({ height: 96, ...WIDE, background: S.well, cornerRadius: 16 }, t("Приклад — після відповіді", 15, "regular", { color: S.muted }))),
        t("Сьогодні", 15, "semibold", { padding: { top: 16, bottom: 4 } }), others(v, Math.floor((ctx.height - 40 - 96 - 42) / 4), 15, true)));
    const xl = f === "extraLarge";
    return VStack(col, head(v), hero(v), Spacer({ minLength: 10, maxHeight: 10 }), answer(v, 196, true),
      xl ? [t("Сьогодні", 15, "semibold", { padding: { top: 16, bottom: 4 } }), others(v, 40, 13, true)] : null,
      Spacer({ minLength: 12 }), out(act(v, true, WIDE)));
  },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => { const v = view(ctx); return Gauge({ value: v.done, max: GOAL, valueLabel: String(v.done), label: "PL", style: "circularCapacity" }); },
    rectangular: ctx => { const v = view(ctx); return VStack({ align: "leading", spacing: 0, ...LEFT },
      Text("Термін дня", { font: 15, weight: "semibold", lineLimit: 1 }),
      Text(v.e.en, { font: 15, lineLimit: 1, minScale: 0.6 }),
      Text(v.s.open ? v.e.pl : "Польською — ?", { font: 15, lineLimit: 1, minScale: 0.6, color: "secondary" })); },
    inline: ctx => { const v = view(ctx), both = v.e.en + " = " + v.e.pl; return Text(v.s.open ? (both.length <= 24 ? both : v.e.pl) : "PL? " + v.e.en, { lineLimit: 1, minScale: 0.6 }); },
  },
};
