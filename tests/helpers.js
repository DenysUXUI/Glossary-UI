// Фальшиве сховище й фіксований час: рушій перевіряємо без браузера
export const NOW = new Date("2026-11-05T09:00:00Z").getTime();

export function fakeStorage(seed = {}, {broken} = {}){
  const box = new Map(Object.entries(seed));
  globalThis.localStorage = {
    getItem: k => { if(broken === "read") throw new Error("denied"); return box.has(k) ? box.get(k) : null; },
    setItem: (k, v) => { if(broken) throw new Error("quota"); box.set(k, String(v)); },
    removeItem: k => box.delete(k)
  };
  return box;
}
export function freezeTime(){ Date.now = () => NOW; }
