(() => {
'use strict';
window.RCC = window.RCC || {};
const config = window.RCC.CONFIG;
const raw = window.RCC.DATA_RAW;

/**
 * Backward-compatible combined data object.
 * 既存の game.js は RCC_DATA を読むため、この集約ファイルで互換性を保ちます。
 */
window.RCC_DATA = {
  VERSION: config.VERSION,
  SAVE_KEY: config.SAVE_KEY,
  TABS: config.TABS,
  ELEMENTS: raw.ELEMENTS,
  ADV: raw.ADV,
  COMMANDS: raw.COMMANDS,
  ELEMENT_SKILL: raw.ELEMENT_SKILL,
  MONSTERS: raw.MONSTERS,
  STAGES: raw.STAGES,
  MONSTER_LINES: raw.MONSTER_LINES || [],
  MONSTER_GROUPS: raw.MONSTER_GROUPS || {},
  MONSTER_SORT_ORDER: raw.MONSTER_SORT_ORDER || []
};
})();
