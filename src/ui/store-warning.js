/* Банер «Postęp nie zapisuje się»: видно на будь-якій вкладці, доки сторінка відкрита */
export function showStoreWarning(){
  const w = document.getElementById("storewarn");
  if(w) w.hidden = false;
}
