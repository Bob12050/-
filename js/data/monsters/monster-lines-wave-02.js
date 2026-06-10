(() => {
'use strict';
window.RCC = window.RCC || {};
window.RCC.DATA_RAW = window.RCC.DATA_RAW || {};
window.RCC.DATA_RAW.MONSTERS = window.RCC.DATA_RAW.MONSTERS || {};

/**
 * Wave 02 evolution lines.
 * v0.4.3で、v0.4.2時点の単独枠4体を3段進化ライン化しました。
 * 既存ID（moss_golem / flame_imp / frost_turtle / ruin_knight）は進化前として残し、セーブ互換を維持します。
 */
Object.assign(window.RCC.DATA_RAW.MONSTERS, {
  // 火悪魔系：フレイムインプを攻撃寄りの火ライン化
  flame_imp:{name:'フレイムインプ', icon:'😈', element:'fire', rarity:2, family:'flame_imp', familyName:'火悪魔系', form:1, role:'攻撃', lineType:'wave_02', appearsFrom:2, evolvesTo:'blaze_imp', evolveLevel:15, hp:54, atk:21, def:7, spd:15, reel:['miss','fire','attack','focus','fire','miss']},
  blaze_imp:{name:'ブレイズインプ', icon:'👺', element:'fire', rarity:3, family:'flame_imp', familyName:'火悪魔系', form:2, role:'攻撃', lineType:'wave_02', appearsFrom:6, evolvesFrom:'flame_imp', evolvesTo:'inferno_demon', evolveLevel:31, hp:76, atk:29, def:11, spd:18, reel:['miss','fire','flare','focus','blaze','attack']},
  inferno_demon:{name:'インフェルノデーモン', icon:'🔥', element:'fire', rarity:4, family:'flame_imp', familyName:'火悪魔系', form:3, role:'攻撃', lineType:'wave_02', appearsFrom:13, evolvesFrom:'blaze_imp', hp:118, atk:38, def:16, spd:21, reel:['fire','flare','blaze','inferno','critical','focus']},

  // 氷亀系：フロストタートルを水・防御ライン化
  frost_turtle:{name:'フロストタートル', icon:'🐢', element:'water', rarity:3, family:'frost_turtle', familyName:'氷亀系', form:1, role:'防御', lineType:'wave_02', appearsFrom:9, evolvesTo:'ice_guard', evolveLevel:17, hp:92, atk:19, def:17, spd:5, reel:['miss','water','guard','heavy','aqua','miss']},
  ice_guard:{name:'アイスガード', icon:'🧊', element:'water', rarity:3, family:'frost_turtle', familyName:'氷亀系', form:2, role:'防御', lineType:'wave_02', appearsFrom:10, evolvesFrom:'frost_turtle', evolvesTo:'glacial_shell', evolveLevel:32, hp:112, atk:23, def:24, spd:5, reel:['miss','water','frost','guard','shell_guard','aqua']},
  glacial_shell:{name:'グレイシャルシェル', icon:'❄️', element:'water', rarity:4, family:'frost_turtle', familyName:'氷亀系', form:3, role:'防御', lineType:'wave_02', appearsFrom:14, evolvesFrom:'ice_guard', hp:162, atk:30, def:34, spd:4, reel:['water','aqua','frost','shell_guard','critical','guard']},

  // 遺跡騎士系：ルインナイトを闇・攻防ライン化
  ruin_knight:{name:'ルインナイト', icon:'♞', element:'dark', rarity:3, family:'ruin_knight', familyName:'遺跡騎士系', form:1, role:'攻防', lineType:'wave_02', appearsFrom:6, evolvesTo:'dark_knight', evolveLevel:18, hp:86, atk:24, def:14, spd:10, reel:['miss','attack','dark','heavy','guard','miss']},
  dark_knight:{name:'ダークナイト', icon:'🗡️', element:'dark', rarity:3, family:'ruin_knight', familyName:'遺跡騎士系', form:2, role:'攻防', lineType:'wave_02', appearsFrom:10, evolvesFrom:'ruin_knight', evolvesTo:'abyss_paladin', evolveLevel:33, hp:104, atk:31, def:20, spd:12, reel:['miss','dark','night','heavy','guard','attack']},
  abyss_paladin:{name:'アビスパラディン', icon:'🛡️', element:'dark', rarity:4, family:'ruin_knight', familyName:'遺跡騎士系', form:3, role:'攻防', lineType:'wave_02', appearsFrom:14, evolvesFrom:'dark_knight', hp:146, atk:37, def:27, spd:13, reel:['dark','eclipse','night','heavy','critical','guard']},

  // 森巨人系：モスゴーレムを土・防御ライン化
  moss_golem:{name:'モスゴーレム', icon:'🌳', element:'earth', rarity:3, family:'moss_golem', familyName:'森巨人系', form:1, role:'防御', lineType:'wave_02', appearsFrom:4, evolvesTo:'forest_guard', evolveLevel:17, hp:92, atk:19, def:18, spd:6, reel:['miss','earth','guard','quake','heavy','guard']},
  forest_guard:{name:'フォレストガード', icon:'🌲', element:'earth', rarity:3, family:'moss_golem', familyName:'森巨人系', form:2, role:'防御', lineType:'wave_02', appearsFrom:5, evolvesFrom:'moss_golem', evolvesTo:'elder_grove', evolveLevel:32, hp:116, atk:24, def:25, spd:6, reel:['miss','earth','thorn','guard','quake','shell_guard']},
  elder_grove:{name:'エルダーグローブ', icon:'🌿', element:'earth', rarity:4, family:'moss_golem', familyName:'森巨人系', form:3, role:'防御', lineType:'wave_02', appearsFrom:13, evolvesFrom:'forest_guard', hp:170, atk:31, def:33, spd:5, reel:['earth','quake','thorn','guard','critical','shell_guard']}
});
})();
