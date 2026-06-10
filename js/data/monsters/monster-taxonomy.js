(() => {
'use strict';
window.RCC = window.RCC || {};
window.RCC.DATA_RAW = window.RCC.DATA_RAW || {};

/**
 * Monster taxonomy / catalog index.
 * 表示順・管理単位・今後の追加単位をここで一元管理します。
 * ゲーム本体はMONSTERSを参照しますが、図鑑表示や管理資料はこの分類を基準にします。
 */
window.RCC.DATA_RAW.MONSTER_LINES = [
  {id:'pulu', name:'ぷる系', wave:'core', element:'water', role:'耐久', theme:'序盤の相棒・耐久型', chain:['rune_pulu','pulu_knight','king_pulu']},
  {id:'drake', name:'火竜系', wave:'core', element:'fire', role:'攻撃', theme:'王道ドラゴン・高火力', chain:['hinoko_drake','flare_lizard','valga_dragon']},
  {id:'wolf', name:'獣系', wave:'core', element:'wind', role:'速度', theme:'高速アタッカー', chain:['wolfun','silver_wolf','storm_fang']},
  {id:'sage', name:'魔法使い系', wave:'core', element:'light', role:'魔法', theme:'光魔法・回復補助', chain:['rune_kid','rune_mage','ark_sage']},
  {id:'golem', name:'ゴーレム系', wave:'core', element:'earth', role:'防御', theme:'高HP・高防御', chain:['coro_golem','stone_guard','titan_golem']},

  {id:'leaf_bat', name:'葉翼系', wave:'wave_01', element:'wind', role:'速度', theme:'森の飛行モンスター', chain:['leaf_bat','forest_bat','emerald_nocturne']},
  {id:'boar', name:'岩猪系', wave:'wave_01', element:'earth', role:'攻防', theme:'土属性の物理突進型', chain:['stone_boar','iron_boar','grand_tusk']},
  {id:'aqua_fin', name:'水鰭系', wave:'wave_01', element:'water', role:'回復', theme:'水辺の回復・攻撃混合型', chain:['aqua_fin','coral_fin','abyss_lancer']},
  {id:'night_imp', name:'夜魔系', wave:'wave_01', element:'dark', role:'攻撃', theme:'闇属性の高火力ライン', chain:['shadow_imp','night_imp','eclipse_devil']},
  {id:'lumin_fairy', name:'光羽系', wave:'wave_01', element:'light', role:'回復', theme:'光属性の回復・支援型', chain:['lumin_fairy','pearl_fairy','celestia_fairy']},

  {id:'flame_imp', name:'火悪魔系', wave:'wave_02', element:'fire', role:'攻撃', theme:'火属性の悪魔アタッカー', chain:['flame_imp','blaze_imp','inferno_demon']},
  {id:'frost_turtle', name:'氷亀系', wave:'wave_02', element:'water', role:'防御', theme:'水属性の高耐久タンク', chain:['frost_turtle','ice_guard','glacial_shell']},
  {id:'ruin_knight', name:'遺跡騎士系', wave:'wave_02', element:'dark', role:'攻防', theme:'闇属性の騎士型バランスライン', chain:['ruin_knight','dark_knight','abyss_paladin']},
  {id:'moss_golem', name:'森巨人系', wave:'wave_02', element:'earth', role:'防御', theme:'森と土の防御型巨人ライン', chain:['moss_golem','forest_guard','elder_grove']},

  {id:'crablin', name:'甲殻系', wave:'wave_03', element:'water', role:'防御', theme:'水属性の甲殻タンクライン', chain:['crablin','shell_crab','king_crab']},
  {id:'spark_rat', name:'雷獣系', wave:'wave_03', element:'wind', role:'速度', theme:'風属性扱いの高速雷獣ライン', chain:['spark_rat','bolt_ferret','tempest_beast']},
  {id:'poison_shroom', name:'毒茸系', wave:'wave_03', element:'dark', role:'魔法', theme:'毒胞子イメージの闇魔法ライン', chain:['poison_shroom','myco_mage','venom_lord']},
  {id:'bronze_gear', name:'機兵系', wave:'wave_03', element:'light', role:'攻防', theme:'光属性の機械兵ライン', chain:['bronze_gear','gear_walker','arc_machine']},
  {id:'sand_lizard', name:'砂竜系', wave:'wave_03', element:'earth', role:'攻防', theme:'砂漠の土属性ドラゴンライン', chain:['sand_lizard','dune_saur','grand_sandora']}
];

window.RCC.DATA_RAW.MONSTER_GROUPS = {
  coreLines: ['pulu','drake','wolf','sage','golem'],
  wave01Lines: ['leaf_bat','boar','aqua_fin','night_imp','lumin_fairy'],
  wave02Lines: ['flame_imp','frost_turtle','ruin_knight','moss_golem'],
  wave03Lines: ['crablin','spark_rat','poison_shroom','bronze_gear','sand_lizard'],
  standalone: [],
  legacy: ['forest_guardian','volcano_dragon','ancient_ark']
};

window.RCC.DATA_RAW.MONSTER_SORT_ORDER = [
  ...window.RCC.DATA_RAW.MONSTER_LINES.flatMap(line => line.chain),
  ...window.RCC.DATA_RAW.MONSTER_GROUPS.standalone,
  ...window.RCC.DATA_RAW.MONSTER_GROUPS.legacy
];
})();
