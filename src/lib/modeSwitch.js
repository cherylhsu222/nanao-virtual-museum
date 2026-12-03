// 捲動版（網站根目錄）與點擊版（/click/）互相切換。
// 切換時把目前看到的位置放在網址 ?at= 帶過去，另一版讀到就略過首頁與問答，直接接續。
// 位置是 screen 數字（對應 NanaoScrollyMap 的時間軸），或故事後面的段落 id。
// 這個檔案兩個版本共用、內容要保持一樣。

export const TRAILING_SECTION_IDS = ['memory-contribution', 'feedback-survey'];

const base = import.meta.env.BASE_URL;
export const isClickMode = /\/click\/$/.test(base);

// 讀一次就把 ?at= 從網址拿掉，重新整理或返回首頁時才不會又跳過去。
export function readSwitchTarget() {
  const params = new URLSearchParams(window.location.search);
  if (!params.has('at')) return null;
  const at = params.get('at');
  params.delete('at');
  const query = params.toString();
  window.history.replaceState(null, '', window.location.pathname + (query ? `?${query}` : '') + window.location.hash);
  if (TRAILING_SECTION_IDS.includes(at)) return at;
  const screen = Number(at);
  return Number.isFinite(screen) && screen >= 0 ? screen : null;
}

export function otherModeUrl(position) {
  const target = isClickMode ? base.replace(/click\/$/, '') : `${base}click/`;
  const at = typeof position === 'number' ? String(Math.round(position * 100) / 100) : position;
  return at == null ? target : `${target}?at=${encodeURIComponent(at)}`;
}

// 捲動版用：目前捲到故事後面的哪個段落（投稿、問卷），沒有就回傳 null。
export function currentTrailingSection() {
  let current = null;
  TRAILING_SECTION_IDS.forEach(id => {
    const element = document.getElementById(id);
    if (element && element.getBoundingClientRect().top <= window.innerHeight * 0.4) current = id;
  });
  return current;
}
