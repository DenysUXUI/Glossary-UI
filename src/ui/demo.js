/* Живі демо всередині карток навчання й каталогу */

/* Каталог і картка навчання змонтовані одночасно, тому однакові id / name
   у демо конфліктували: радіо каталогу скидалось, label вмикав чужий input.
   uniq() додає суфікс лише в навчанні; оболонку картки не чіпає. */
export const uniq = (h, s) => h.replace(/(\s)(id|for|name)="([^"]+)"/g, '$1$2="$3' + s + '"');

/* indeterminate — лише властивість, в HTML його не записати */
export function fixDemos(root){
  root.querySelectorAll("[data-ind]").forEach(x => x.indeterminate = true);
}
