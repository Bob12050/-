(() => {
'use strict';
window.RCC = window.RCC || {};
window.RCC.DATA_RAW = window.RCC.DATA_RAW || {};
window.RCC.DATA_RAW.MONSTERS = window.RCC.DATA_RAW.MONSTERS || {};

/**
 * Wave 03 evolution lines.
 * v0.5で完全新規の5系統15体を追加。
 * 既存の6属性内で増やし、新属性追加による相性崩れを避けます。
 */
Object.assign(window.RCC.DATA_RAW.MONSTERS, {
  // 甲殻系：水属性の防御・回復補助ライン
  crablin:{name:'カニリン', icon:'🦀', element:'water', rarity:1, family:'crablin', familyName:'甲殻系', form:1, role:'防御', lineType:'wave_03', appearsFrom:2, evolvesTo:'shell_crab', evolveLevel:12, hp:62, atk:15, def:13, spd:8, reel:['miss','attack','water','guard','tidal_claw','miss']},
  shell_crab:{name:'シェルクラブ', icon:'🦀', element:'water', rarity:2, family:'crablin', familyName:'甲殻系', form:2, role:'防御', lineType:'wave_03', appearsFrom:5, evolvesFrom:'crablin', evolvesTo:'king_crab', evolveLevel:28, hp:88, atk:21, def:21, spd:7, reel:['miss','water','tidal_claw','guard','shell_guard','attack']},
  king_crab:{name:'キングクラブ', icon:'👑', element:'water', rarity:4, family:'crablin', familyName:'甲殻系', form:3, role:'防御', lineType:'wave_03', appearsFrom:12, evolvesFrom:'shell_crab', hp:142, atk:30, def:31, spd:6, reel:['water','aqua','tidal_claw','shell_guard','critical','guard']},

  // 雷獣系：風属性扱いの高速ライン。新属性はまだ追加しない。
  spark_rat:{name:'スパークラット', icon:'🐭', element:'wind', rarity:1, family:'spark_rat', familyName:'雷獣系', form:1, role:'速度', lineType:'wave_03', appearsFrom:2, evolvesTo:'bolt_ferret', evolveLevel:12, hp:50, atk:18, def:7, spd:20, reel:['miss','attack','spark','wind','focus','miss']},
  bolt_ferret:{name:'ボルトフェレット', icon:'🦦', element:'wind', rarity:2, family:'spark_rat', familyName:'雷獣系', form:2, role:'速度', lineType:'wave_03', appearsFrom:5, evolvesFrom:'spark_rat', evolvesTo:'tempest_beast', evolveLevel:27, hp:70, atk:25, def:10, spd:27, reel:['miss','spark','wind','volt_gale','focus','attack']},
  tempest_beast:{name:'テンペストビースト', icon:'⚡', element:'wind', rarity:4, family:'spark_rat', familyName:'雷獣系', form:3, role:'速度', lineType:'wave_03', appearsFrom:12, evolvesFrom:'bolt_ferret', hp:104, atk:34, def:14, spd:34, reel:['spark','volt_gale','gale','critical','focus','heavy']},

  // 毒茸系：闇属性の妨害イメージ攻撃ライン
  poison_shroom:{name:'ポイズンマッシュ', icon:'🍄', element:'dark', rarity:1, family:'poison_shroom', familyName:'毒茸系', form:1, role:'魔法', lineType:'wave_03', appearsFrom:3, evolvesTo:'myco_mage', evolveLevel:13, hp:54, atk:17, def:10, spd:12, reel:['miss','dark','venom','attack','focus','miss']},
  myco_mage:{name:'マイコメイジ', icon:'🍄', element:'dark', rarity:2, family:'poison_shroom', familyName:'毒茸系', form:2, role:'魔法', lineType:'wave_03', appearsFrom:6, evolvesFrom:'poison_shroom', evolvesTo:'venom_lord', evolveLevel:29, hp:74, atk:25, def:14, spd:14, reel:['miss','dark','venom','toxic_spore','focus','heal']},
  venom_lord:{name:'ベノムロード', icon:'☠️', element:'dark', rarity:4, family:'poison_shroom', familyName:'毒茸系', form:3, role:'魔法', lineType:'wave_03', appearsFrom:13, evolvesFrom:'myco_mage', hp:112, atk:35, def:19, spd:17, reel:['dark','night','venom','toxic_spore','critical','focus']},

  // 機兵系：光属性の無機質・高火力ライン
  bronze_gear:{name:'ブロンズギア', icon:'⚙️', element:'light', rarity:2, family:'bronze_gear', familyName:'機兵系', form:1, role:'攻防', lineType:'wave_03', appearsFrom:4, evolvesTo:'gear_walker', evolveLevel:16, hp:72, atk:21, def:14, spd:9, reel:['miss','attack','gear_punch','light','guard','miss']},
  gear_walker:{name:'ギアウォーカー', icon:'🤖', element:'light', rarity:3, family:'bronze_gear', familyName:'機兵系', form:2, role:'攻防', lineType:'wave_03', appearsFrom:8, evolvesFrom:'bronze_gear', evolvesTo:'arc_machine', evolveLevel:32, hp:98, atk:29, def:21, spd:10, reel:['miss','gear_punch','light','mega_cannon','guard','heavy']},
  arc_machine:{name:'アークマシン', icon:'🛸', element:'light', rarity:4, family:'bronze_gear', familyName:'機兵系', form:3, role:'攻防', lineType:'wave_03', appearsFrom:15, evolvesFrom:'gear_walker', hp:150, atk:37, def:29, spd:11, reel:['light','nova','mega_cannon','guard','critical','heavy']},

  // 砂竜系：土属性の攻撃・耐久バランスライン
  sand_lizard:{name:'サンドリザード', icon:'🦎', element:'earth', rarity:1, family:'sand_lizard', familyName:'砂竜系', form:1, role:'攻防', lineType:'wave_03', appearsFrom:3, evolvesTo:'dune_saur', evolveLevel:14, hp:64, atk:17, def:12, spd:11, reel:['miss','attack','earth','sand_spike','guard','miss']},
  dune_saur:{name:'デューンサウルス', icon:'🦖', element:'earth', rarity:2, family:'sand_lizard', familyName:'砂竜系', form:2, role:'攻防', lineType:'wave_03', appearsFrom:6, evolvesFrom:'sand_lizard', evolvesTo:'grand_sandora', evolveLevel:30, hp:90, atk:25, def:18, spd:12, reel:['miss','earth','sand_spike','sandstorm','guard','attack']},
  grand_sandora:{name:'グランサンドラ', icon:'🐉', element:'earth', rarity:4, family:'sand_lizard', familyName:'砂竜系', form:3, role:'攻防', lineType:'wave_03', appearsFrom:15, evolvesFrom:'dune_saur', hp:138, atk:35, def:26, spd:13, reel:['earth','quake','sand_spike','sandstorm','critical','guard']}
});
})();
