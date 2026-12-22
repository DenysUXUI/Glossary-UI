/* Переходи між екранами «Ćwicz». Екран не імпортує інший екран — він кличе go.start().
   Так видно всю карту переходів в одному місці й немає кілець з імпортів.
   Наповнюється в learn/index.js. */

/** @type {{start: () => void, picker: () => void, card: () => void, done: () => void}} */
export const go = {start: null, picker: null, card: null, done: null};
