(() => {
'use strict';
window.RCC = window.RCC || {};
window.RCC.DATA_RAW = window.RCC.DATA_RAW || {};
window.RCC.DATA_RAW.MONSTERS = window.RCC.DATA_RAW.MONSTERS || {};

/**
 * Legacy monsters.
 * 旧バージョンのセーブ互換・ボス互換のために残す枠です。
 * 新規ステージで再利用する場合は、通常ラインとは別扱いにします。
 */
Object.assign(window.RCC.DATA_RAW.MONSTERS, {
  forest_guardian:{name:'森の番人ゴレム', icon:'🌳', element:'earth', rarity:3, family:'legacy_boss', familyName:'旧ボス互換枠', form:1, role:'防御', lineType:'legacy', appearsFrom:null, hp:110, atk:22, def:17, spd:7, boss:true, reel:['earth','guard','heavy','quake','attack','miss']},
  volcano_dragon:{name:'火竜ヴァルガ', icon:'🐉', element:'fire', rarity:4, family:'legacy_boss', familyName:'旧ボス互換枠', form:1, role:'攻撃', lineType:'legacy', appearsFrom:null, hp:138, atk:30, def:15, spd:13, boss:true, reel:['fire','attack','flare','focus','heavy','miss']},
  ancient_ark:{name:'古代機兵アーク', icon:'🤖', element:'light', rarity:4, family:'legacy_boss', familyName:'旧ボス互換枠', form:1, role:'魔法', lineType:'legacy', appearsFrom:null, hp:156, atk:28, def:20, spd:9, boss:true, reel:['light','guard','nova','heavy','focus','miss']}
});
})();
