(() => {
'use strict';
window.RCC = window.RCC || {};
window.RCC.DATA_RAW = window.RCC.DATA_RAW || {};
window.RCC.DATA_RAW.MONSTERS = window.RCC.DATA_RAW.MONSTERS || {};

/**
 * Wave 01 evolution lines.
 * v0.4で追加した野生由来の5系統です。
 * 既存IDを進化元として残すことで、古いセーブ互換を維持します。
 */
Object.assign(window.RCC.DATA_RAW.MONSTERS, {
  // 葉翼系：序盤の野生枠リーフバットを進化ライン化
  leaf_bat:{name:'リーフバット', icon:'🦇', element:'wind', rarity:1, family:'leaf_bat', familyName:'葉翼系', form:1, role:'速度', lineType:'wave_01', appearsFrom:1, evolvesTo:'forest_bat', evolveLevel:11, hp:48, atk:15, def:7, spd:17, reel:['miss','attack','wind','attack','focus','miss']},
  forest_bat:{name:'フォレストバット', icon:'🦇', element:'wind', rarity:2, family:'leaf_bat', familyName:'葉翼系', form:2, role:'速度', lineType:'wave_01', appearsFrom:4, evolvesFrom:'leaf_bat', evolvesTo:'emerald_nocturne', evolveLevel:25, hp:66, atk:22, def:9, spd:23, reel:['miss','wind','thorn','gale','focus','attack']},
  emerald_nocturne:{name:'エメラルドノクターン', icon:'🦉', element:'wind', rarity:4, family:'leaf_bat', familyName:'葉翼系', form:3, role:'速度', lineType:'wave_01', appearsFrom:8, evolvesFrom:'forest_bat', hp:96, atk:30, def:14, spd:30, reel:['wind','gale','thorn','critical','focus','gale']},

  // 岩猪系：ストーンボアを物理・土ライン化
  stone_boar:{name:'ストーンボア', icon:'🐗', element:'earth', rarity:1, family:'boar', familyName:'岩猪系', form:1, role:'攻防', lineType:'wave_01', appearsFrom:1, evolvesTo:'iron_boar', evolveLevel:13, hp:68, atk:16, def:11, spd:8, reel:['miss','attack','earth','guard','attack','miss']},
  iron_boar:{name:'アイアンボア', icon:'🐗', element:'earth', rarity:2, family:'boar', familyName:'岩猪系', form:2, role:'攻防', lineType:'wave_01', appearsFrom:5, evolvesFrom:'stone_boar', evolvesTo:'grand_tusk', evolveLevel:29, hp:86, atk:23, def:17, spd:9, reel:['miss','attack','earth','guard','heavy','rush']},
  grand_tusk:{name:'グランドタスク', icon:'🐘', element:'earth', rarity:4, family:'boar', familyName:'岩猪系', form:3, role:'攻防', lineType:'wave_01', appearsFrom:11, evolvesFrom:'iron_boar', hp:132, atk:32, def:25, spd:8, reel:['earth','quake','heavy','guard','critical','rush']},

  // 水鰭系：アクアフィンを水辺の育成ライン化
  aqua_fin:{name:'アクアフィン', icon:'🐟', element:'water', rarity:1, family:'aqua_fin', familyName:'水鰭系', form:1, role:'回復', lineType:'wave_01', appearsFrom:3, evolvesTo:'coral_fin', evolveLevel:13, hp:58, atk:17, def:10, spd:15, reel:['miss','water','attack','heal','attack','miss']},
  coral_fin:{name:'コーラルフィン', icon:'🐠', element:'water', rarity:2, family:'aqua_fin', familyName:'水鰭系', form:2, role:'回復', lineType:'wave_01', appearsFrom:3, evolvesFrom:'aqua_fin', evolvesTo:'abyss_lancer', evolveLevel:29, hp:75, atk:22, def:12, spd:18, reel:['miss','water','aqua','heal','focus','frost']},
  abyss_lancer:{name:'アビスランサー', icon:'🦈', element:'water', rarity:4, family:'aqua_fin', familyName:'水鰭系', form:3, role:'攻撃', lineType:'wave_01', appearsFrom:9, evolvesFrom:'coral_fin', hp:112, atk:31, def:17, spd:22, reel:['water','aqua','frost','heavy','critical','heal']},

  // 夜魔系：シャドウインプを闇ライン化
  shadow_imp:{name:'シャドウインプ', icon:'👿', element:'dark', rarity:1, family:'night_imp', familyName:'夜魔系', form:1, role:'攻撃', lineType:'wave_01', appearsFrom:6, evolvesTo:'night_imp', evolveLevel:14, hp:55, atk:20, def:8, spd:15, reel:['miss','dark','attack','focus','attack','miss']},
  night_imp:{name:'ナイトインプ', icon:'👹', element:'dark', rarity:2, family:'night_imp', familyName:'夜魔系', form:2, role:'攻撃', lineType:'wave_01', appearsFrom:6, evolvesFrom:'shadow_imp', evolvesTo:'eclipse_devil', evolveLevel:30, hp:72, atk:27, def:12, spd:18, reel:['miss','dark','night','heavy','focus','attack']},
  eclipse_devil:{name:'エクリプスデビル', icon:'🦹', element:'dark', rarity:4, family:'night_imp', familyName:'夜魔系', form:3, role:'攻撃', lineType:'wave_01', appearsFrom:10, evolvesFrom:'night_imp', hp:108, atk:36, def:17, spd:20, reel:['dark','eclipse','night','critical','focus','heavy']},

  // 光羽系：ルミナフェアを回復・光ライン化
  lumin_fairy:{name:'ルミナフェア', icon:'🧚', element:'light', rarity:1, family:'lumin_fairy', familyName:'光羽系', form:1, role:'回復', lineType:'wave_01', appearsFrom:3, evolvesTo:'pearl_fairy', evolveLevel:14, hp:50, atk:16, def:8, spd:18, reel:['miss','light','heal','attack','focus','miss']},
  pearl_fairy:{name:'パールフェア', icon:'🧚‍♀️', element:'light', rarity:2, family:'lumin_fairy', familyName:'光羽系', form:2, role:'回復', lineType:'wave_01', appearsFrom:7, evolvesFrom:'lumin_fairy', evolvesTo:'celestia_fairy', evolveLevel:30, hp:70, atk:21, def:13, spd:21, reel:['miss','light','heal','holy','focus','attack']},
  celestia_fairy:{name:'セレスティアフェア', icon:'👼', element:'light', rarity:4, family:'lumin_fairy', familyName:'光羽系', form:3, role:'回復', lineType:'wave_01', appearsFrom:12, evolvesFrom:'pearl_fairy', hp:104, atk:31, def:18, spd:25, reel:['light','nova','holy','heal','critical','focus']}
});
})();
