(() => {
'use strict';
window.RCC = window.RCC || {};

/**
 * Project-wide configuration.
 * 大規模拡張時にまず触る場所です。
 */
window.RCC.CONFIG = {
  VERSION: '0.5.0',

  // v0.2系のセーブを読み継ぐため、セーブキーは変更しません。
  SAVE_KEY: 'rune-card-clash-save-v02',
  SAVE_SCHEMA_VERSION: 2,

  STARTER_MONSTER_IDS: ['rune_pulu', 'wolfun', 'coro_golem'],
  TEAM_SIZE: 3,
  MAX_LEVEL: 40,
  REEL_SLOT_COUNT: 6,

  // v0.5.0: レア度ごとのカード化率をここで一元管理します。
  // boss は通常より低く、育成進化の価値を残すため最終進化は低確率にしています。
  RARITY_LABELS: {
    1: 'N',
    2: 'R',
    3: 'SR',
    4: 'SSR',
    5: 'UR'
  },
  CAPTURE_RATES: {
    normal: {1: 0.58, 2: 0.36, 3: 0.18, 4: 0.07, 5: 0.03},
    boss:   {1: 0.20, 2: 0.15, 3: 0.10, 4: 0.06, 5: 0.03}
  },
  EARLY_COLLECTION_BONUS: 0.08,

  // [id, ラベル, 下部ナビ用アイコン]
  TABS: [
    ['home','カード','🎴'],
    ['battle','バトル','⚔️'],
    ['evolution','進化','✨'],
    ['shop','ショップ','🛒'],
    ['codex','図鑑','📖'],
    ['help','ヘルプ','❓']
  ],

  // v0.5.1: ゴールドの使い道。バトルで貯めたゴールドで購入できます。
  SHOP_ITEMS: [
    {id:'exp_small',     name:'経験の薬',     icon:'🧪', price:60,  desc:'チーム全員に経験値 +40。'},
    {id:'exp_large',     name:'経験の宝薬',   icon:'⚗️', price:160, desc:'チーム全員に経験値 +140。'},
    {id:'capture_boost', name:'捕獲のお香',   icon:'🪔', price:120, desc:'次のバトルのカード化成功率 +15%。'},
    {id:'reel_ticket',   name:'リール強化券', icon:'🎰', price:150, desc:'チームのカード1枠を強化する。'}
  ],
  CAPTURE_BOOST_AMOUNT: 0.15,

  DEV: {
    VALIDATE_DATA_ON_BOOT: true,
    SHOW_DEBUG_LOGS: false
  }
};
})();
