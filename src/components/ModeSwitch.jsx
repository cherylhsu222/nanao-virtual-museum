import React from 'react';
import { isClickMode, otherModeUrl } from '../lib/modeSwitch.js';

// 右上角漢堡選單左邊的小膠囊：切換捲動版／點擊版，並接續目前看到的段落。
export default function ModeSwitch({ visible, getPosition }) {
  const label = isClickMode ? '捲動模式' : '點擊模式';
  const hint = isClickMode ? '改用捲動方式瀏覽，接續目前段落' : '改用按鈕一步一步瀏覽，接續目前段落';
  return <a
    className={`mode-switch${visible ? ' is-visible' : ''}`}
    href={otherModeUrl(null)}
    title={hint}
    aria-label={`${label}：${hint}`}
    tabIndex={visible ? 0 : -1}
    onClick={event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
      event.preventDefault();
      window.location.href = otherModeUrl(getPosition?.() ?? null);
    }}
  >
    {isClickMode
      ? <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="3" width="10" height="18" rx="5" /><path d="M12 7v3" /></svg>
      : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11" /><path d="M12 10.5a1.5 1.5 0 0 1 3 0V12" /><path d="M15 11.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-.6a5 5 0 0 1-4-2l-2.6-3.6a1.5 1.5 0 0 1 2.3-1.9L9 15" /></svg>}
    <span>{label}</span>
  </a>;
}
