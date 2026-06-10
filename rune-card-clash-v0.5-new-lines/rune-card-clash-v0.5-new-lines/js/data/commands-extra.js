(() => {
'use strict';
window.RCC = window.RCC || {};
window.RCC.DATA_RAW = window.RCC.DATA_RAW || {};
window.RCC.DATA_RAW.COMMANDS = window.RCC.DATA_RAW.COMMANDS || {};
window.RCC.DATA_RAW.ELEMENT_SKILL = window.RCC.DATA_RAW.ELEMENT_SKILL || {};

/**
 * v0.4追加コマンド。
 * 既存COMMANDSを壊さず、追加技だけをこのファイルに分離します。
 */
Object.assign(window.RCC.DATA_RAW.COMMANDS, {
  thorn:{name:'ソーンウィップ', type:'damage', power:1.35, element:'wind', desc:'植物のツルで切り裂く風属性寄りの攻撃'},
  rush:{name:'とっしん', type:'damage', power:1.35, element:'none', desc:'重い体当たり攻撃'},
  frost:{name:'フロストバイト', type:'damage', power:1.42, element:'water', desc:'冷気をまとった水属性攻撃'},
  night:{name:'ナイトクロウ', type:'damage', power:1.42, element:'dark', desc:'闇の爪で攻撃'},
  holy:{name:'ホーリーライト', type:'damage', power:1.42, element:'light', desc:'聖なる光を放つ攻撃'},
  blaze:{name:'ブレイズクロー', type:'damage', power:1.48, element:'fire', desc:'燃える爪で切り裂く火属性攻撃'},
  inferno:{name:'インフェルノ', type:'damage', power:1.78, element:'fire', desc:'終盤向けの強力な火属性攻撃'},
  shell_guard:{name:'シェルガード', type:'guard', power:0.62, element:'none', desc:'硬い甲羅や樹皮で身を守る強化ガード'},
  spark:{name:'スパーク', type:'damage', power:1.30, element:'wind', desc:'電撃のように素早く切り込む風属性攻撃'},
  volt_gale:{name:'ボルトゲイル', type:'damage', power:1.58, element:'wind', desc:'雷をまとった突風で攻撃'},
  tidal_claw:{name:'タイダルクロー', type:'damage', power:1.45, element:'water', desc:'潮の力をまとった爪攻撃'},
  venom:{name:'ベノムバイト', type:'damage', power:1.38, element:'dark', desc:'毒気を含んだ闇属性攻撃'},
  toxic_spore:{name:'トキシックスポア', type:'damage', power:1.62, element:'dark', desc:'毒胞子を広げて攻撃する闇属性技'},
  gear_punch:{name:'ギアパンチ', type:'damage', power:1.38, element:'none', desc:'歯車の勢いで殴る無属性攻撃'},
  mega_cannon:{name:'メガキャノン', type:'damage', power:1.74, element:'light', desc:'光エネルギーを撃ち出す高威力攻撃'},
  sand_spike:{name:'サンドスパイク', type:'damage', power:1.42, element:'earth', desc:'砂の槍で突き上げる土属性攻撃'},
  sandstorm:{name:'サンドストーム', type:'damage', power:1.70, element:'earth', desc:'砂嵐で巻き込む高威力の土属性攻撃'}
});

// 自動リール強化が新技にも一部つながるように、属性技候補を拡張します。
window.RCC.DATA_RAW.ELEMENT_SKILL.fire = ['fire','flare','blaze'];
window.RCC.DATA_RAW.ELEMENT_SKILL.wind = ['wind','gale','thorn','spark','volt_gale'];
window.RCC.DATA_RAW.ELEMENT_SKILL.earth = ['earth','quake','thorn','sand_spike','sandstorm'];
window.RCC.DATA_RAW.ELEMENT_SKILL.water = ['water','aqua','frost','tidal_claw'];
window.RCC.DATA_RAW.ELEMENT_SKILL.dark = ['dark','eclipse','night','venom','toxic_spore'];
window.RCC.DATA_RAW.ELEMENT_SKILL.light = ['light','nova','holy','mega_cannon'];
})();
