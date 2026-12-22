/* Іконки інтерфейсу — компонент .l-i (обвідка, колір від тексту) */
const svg = (d, cls) => `<svg class="l-i${cls ? " " + cls : ""}" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;

export const ICON = {
  filter: svg('<path d="M4 6h16M7 12h10M10 18h4"/>'),
  chev:   svg('<path d="M9 6l6 6-6 6"/>', "l-chev"),
  plus:   svg('<path d="M12 5v14M5 12h14"/>'),
  repeat: svg('<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 5v6h-6"/>'),
  pair:   svg('<circle cx="9" cy="12" r="6"/><circle cx="15" cy="12" r="6"/>'),
  x:      svg('<path d="M6 6l12 12M18 6L6 18"/>'),
  check:  svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
  eye:    svg('<path d="M2 12s3.6-6.4 10-6.4S22 12 22 12s-3.6 6.4-10 6.4S2 12 2 12Z"/><circle cx="12" cy="12" r="2.8"/>'),
  kbd:    svg('<rect x="2.2" y="6" width="19.6" height="12" rx="2"/><path d="M6 9.6h.01M9.4 9.6h.01M12.8 9.6h.01M16.2 9.6h.01M18.6 9.6h.01M6 12.8h.01M9.4 12.8h.01M12.8 12.8h.01M16.2 12.8h.01M18.6 12.8h.01M8.4 15.6h7.2"/>')
};
