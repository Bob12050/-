(() => {
'use strict';
window.RCC = window.RCC || {};

/**
 * 汎用ヘルパー。
 * 今後は game.js 内の小物関数を少しずつここへ移動していきます。
 */
window.RCC.helpers = {
  uid(){ return Math.random().toString(36).slice(2, 9); },
  clone(value){ return JSON.parse(JSON.stringify(value)); },
  clamp(n, min, max){ return Math.max(min, Math.min(max, n)); },
  rand(arr){ return arr[Math.floor(Math.random() * arr.length)]; },
  unique(arr){ return Array.from(new Set(arr)); }
};
})();
