(() => {
'use strict';
window.RCC = window.RCC || {};
window.RCC.DATA_RAW = window.RCC.DATA_RAW || {};

/**
 * v0.5: 新規5進化ライン追加後のステージ構成。
 *
 * 基本ルール:
 * - 第1〜3章: 進化前中心。カード化候補も進化前のみ。
 * - 第4〜7章: 中間進化が出始める。最終進化はまだカード化候補に入れない。
 * - 第8〜11章: 最終進化が段階的に登場。
 * - 第12章以降: 高レア・最終進化・終盤ボス中心。
 */
window.RCC.DATA_RAW.STAGES = [
  {id:'grass_chapter', name:'第1章 はじまりの草原', unlock:0, exp:22, tier:'early', boss:'coro_golem', enemies:['rune_pulu','leaf_bat','wolfun'], pool:['rune_pulu','leaf_bat','wolfun','coro_golem','stone_boar'], desc:'序盤用ステージ。出現・カード化は進化前モンスターのみ。'},
  {id:'ember_chapter', name:'第2章 赤熱の林道', unlock:1, exp:30, tier:'early', boss:'hinoko_drake', enemies:['hinoko_drake','flame_imp','spark_rat'], pool:['hinoko_drake','flame_imp','spark_rat','crablin','stone_boar','wolfun'], desc:'火属性と雷獣系の入口。第2章もカード化候補は進化前のみ。'},
  {id:'rune_river', name:'第3章 ルーン川辺', unlock:2, exp:36, tier:'early', boss:'aqua_fin', enemies:['aqua_fin','rune_kid','lumin_fairy'], pool:['aqua_fin','rune_kid','lumin_fairy','crablin','poison_shroom','sand_lizard'], desc:'水・光・毒茸・砂竜の進化前を集めやすい。'},

  {id:'leaf_moon_forest', name:'第4章 月葉の森', unlock:3, exp:44, tier:'middle', boss:'forest_bat', enemies:['leaf_bat','forest_bat','moss_golem'], pool:['leaf_bat','forest_bat','stone_boar','moss_golem','silver_wolf','bronze_gear'], desc:'ここから中間進化が出始める。素早い風属性が多い。'},
  {id:'stone_canyon', name:'第5章 石守の峡谷', unlock:4, exp:52, tier:'middle', boss:'iron_boar', enemies:['coro_golem','stone_guard','stone_boar'], pool:['coro_golem','stone_guard','stone_boar','iron_boar','shell_crab','bolt_ferret'], desc:'ゴーレム系・岩猪系・甲殻系・雷獣系の育成場所。'},
  {id:'shadow_lane', name:'第6章 影灯りの小路', unlock:5, exp:62, tier:'middle', boss:'night_imp', enemies:['shadow_imp','night_imp','ruin_knight'], pool:['shadow_imp','night_imp','ruin_knight','dark_knight','myco_mage','dune_saur'], desc:'夜魔系と毒茸系、遺跡騎士系が本格的に登場。光属性が有利。'},
  {id:'pearl_garden', name:'第7章 真珠の庭園', unlock:6, exp:70, tier:'middle', boss:'pearl_fairy', enemies:['lumin_fairy','pearl_fairy','rune_mage'], pool:['lumin_fairy','pearl_fairy','rune_mage','pulu_knight','gear_walker','dune_saur'], desc:'光羽系・魔法使い系・機兵系の育成場所。'},

  {id:'storm_peak', name:'第8章 嵐牙の高峰', unlock:7, exp:80, tier:'late', boss:'storm_fang', enemies:['silver_wolf','forest_bat','bolt_ferret'], pool:['wolfun','silver_wolf','storm_fang','forest_bat','emerald_nocturne','bolt_ferret'], desc:'第8章から最終進化が低確率カード化候補に入る。素早い敵が多い。'},
  {id:'abyss_cave', name:'第9章 深蒼の洞窟', unlock:8, exp:90, tier:'late', boss:'abyss_lancer', enemies:['coral_fin','frost_turtle','shell_crab'], pool:['aqua_fin','coral_fin','abyss_lancer','frost_turtle','ice_guard','king_pulu','shell_crab'], desc:'水属性の高難度ステージ。甲殻系・氷亀系の育成もここから強くなる。'},
  {id:'ancient_altar', name:'第10章 古代進化祭壇', unlock:9, exp:102, tier:'late', boss:'ark_sage', enemies:['rune_mage','gear_walker','dark_knight'], pool:['rune_kid','rune_mage','ark_sage','gear_walker','eclipse_devil','valga_dragon'], desc:'機兵系と最終進化クラスが多く出る高難度ステージ。カード化率は低め。'},
  {id:'titan_gate', name:'第11章 タイタンの門', unlock:10, exp:116, tier:'late', boss:'titan_golem', enemies:['stone_guard','grand_tusk','dune_saur'], pool:['titan_golem','grand_tusk','valga_dragon','storm_fang','dune_saur','forest_guard'], desc:'物理・防御型が多い終盤ステージ。土属性ラインの育成に向く。'},

  {id:'celestial_eclipse', name:'第12章 星蝕の神殿', unlock:11, exp:130, tier:'endgame', boss:'celestia_fairy', enemies:['eclipse_devil','celestia_fairy','tempest_beast'], pool:['celestia_fairy','eclipse_devil','abyss_lancer','tempest_beast','king_crab','ark_sage'], desc:'光と闇、雷獣・甲殻の最終進化を狙える終盤ステージ。SSRのカード化率は低め。'},
  {id:'inferno_grove', name:'第13章 業火の古樹海', unlock:12, exp:146, tier:'endgame', boss:'inferno_demon', enemies:['blaze_imp','forest_guard','elder_grove'], pool:['flame_imp','blaze_imp','inferno_demon','moss_golem','forest_guard','elder_grove','venom_lord'], desc:'火悪魔系・森巨人系・毒茸系の最終進化が登場。'},
  {id:'frozen_ruins', name:'第14章 凍れる遺跡回廊', unlock:13, exp:162, tier:'endgame', boss:'abyss_paladin', enemies:['ice_guard','dark_knight','glacial_shell'], pool:['frost_turtle','ice_guard','glacial_shell','ruin_knight','dark_knight','abyss_paladin'], desc:'氷亀系と遺跡騎士系の最終進化が登場する高難度ステージ。'},

  {id:'gear_foundry', name:'第15章 星鋼の機兵工房', unlock:14, exp:180, tier:'endgame', boss:'arc_machine', enemies:['gear_walker','bronze_gear','dark_knight'], pool:['bronze_gear','gear_walker','arc_machine','ark_sage','ancient_ark','abyss_paladin'], desc:'機兵系の最終進化アークマシンが登場。光属性の高火力に注意。'},
  {id:'sandstorm_wastes', name:'第16章 砂嵐の大荒野', unlock:15, exp:198, tier:'endgame', boss:'grand_sandora', enemies:['dune_saur','grand_tusk','grand_sandora'], pool:['sand_lizard','dune_saur','grand_sandora','titan_golem','elder_grove','grand_tusk'], desc:'砂竜系の最終進化グランサンドラが登場。土属性の大型が多い。'},
  {id:'toxic_moon_marsh', name:'第17章 毒月の湿地', unlock:16, exp:216, tier:'endgame', boss:'venom_lord', enemies:['myco_mage','venom_lord','night_imp'], pool:['poison_shroom','myco_mage','venom_lord','eclipse_devil','glacial_shell','king_crab'], desc:'毒茸系の最終進化ベノムロードが登場。闇属性の魔法火力が高い。'},
  {id:'tempest_reef', name:'第18章 雷鳴の珊瑚礁', unlock:17, exp:236, tier:'endgame', boss:'tempest_beast', enemies:['tempest_beast','king_crab','shell_crab'], pool:['spark_rat','bolt_ferret','tempest_beast','crablin','shell_crab','king_crab','arc_machine'], desc:'雷獣系と甲殻系の終盤ステージ。高速アタッカーと高防御タンクが同時に出る。'}
];
})();
