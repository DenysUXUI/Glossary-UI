/* 12 категорій: літера → [назва UA, назва PL]. Порядок ключів = порядок на екрані. */
export const CATS = {
  A:["Дії","Akcje"], B:["Поля вводу","Pola i formularze"], C:["Вибір і перемикання","Wybór"],
  D:["Навігація","Nawigacja"], E:["Контейнери","Kontenery"], F:["Оверлеї","Warstwy nakładane"],
  G:["Статус і фідбек","Komunikaty"], H:["Контент і дані","Treść i dane"],
  I:["E-commerce","Handel elektroniczny"], J:["Стани й анатомія","Stany i anatomia"],
  K:["Відступи й сітка","Odstępy i układ"], L:["Типографіка","Typografia"]
};
export const ORDER = Object.keys(CATS);
