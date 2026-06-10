(() => {
'use strict';
window.RCC = window.RCC || {};
window.RCC.DATA_RAW = window.RCC.DATA_RAW || {};
window.RCC.DATA_RAW.MONSTERS = window.RCC.DATA_RAW.MONSTERS || {};

/**
 * Core evolution lines.
 * 初期からゲームの中心になる基本5系統です。
 * 原則: base(form1) → middle(form2) → final(form3)
 */
Object.assign(window.RCC.DATA_RAW.MONSTERS, {
  // ぷる系：耐久寄りの水ライン
  rune_pulu:{name:'ルーンぷる', icon:'💧', element:'water', rarity:1, family:'pulu', familyName:'ぷる系', form:1, role:'耐久', lineType:'core', appearsFrom:1, evolvesTo:'pulu_knight', evolveLevel:10, hp:56, atk:14, def:10, spd:11, reel:['miss','attack','attack','water','guard','miss']},
  pulu_knight:{name:'ぷるナイト', icon:'🛡️', element:'water', rarity:2, family:'pulu', familyName:'ぷる系', form:2, role:'耐久', lineType:'core', appearsFrom:3, evolvesFrom:'rune_pulu', evolvesTo:'king_pulu', evolveLevel:24, hp:76, atk:18, def:17, spd:10, reel:['miss','attack','water','guard','heavy','heal']},
  king_pulu:{name:'キングぷる', icon:'👑', element:'water', rarity:4, family:'pulu', familyName:'ぷる系', form:3, role:'耐久', lineType:'core', appearsFrom:9, evolvesFrom:'pulu_knight', hp:112, atk:25, def:25, spd:9, reel:['attack','water','aqua','guard','heal','heavy']},

  // 火竜系：攻撃寄りの火ライン
  hinoko_drake:{name:'ヒノコドラ', icon:'🐲', element:'fire', rarity:1, family:'drake', familyName:'火竜系', form:1, role:'攻撃', lineType:'core', appearsFrom:2, evolvesTo:'flare_lizard', evolveLevel:12, hp:60, atk:19, def:8, spd:13, reel:['miss','attack','fire','attack','focus','miss']},
  flare_lizard:{name:'フレアリザード', icon:'🦎', element:'fire', rarity:2, family:'drake', familyName:'火竜系', form:2, role:'攻撃', lineType:'core', appearsFrom:2, evolvesFrom:'hinoko_drake', evolvesTo:'valga_dragon', evolveLevel:28, hp:78, atk:25, def:11, spd:14, reel:['miss','attack','fire','heavy','focus','flare']},
  valga_dragon:{name:'ヴァルガドラゴン', icon:'🐉', element:'fire', rarity:4, family:'drake', familyName:'火竜系', form:3, role:'攻撃', lineType:'core', appearsFrom:10, evolvesFrom:'flare_lizard', hp:126, atk:34, def:16, spd:15, reel:['attack','fire','flare','focus','heavy','critical']},

  // 獣系：素早さ・連撃寄りの風ライン
  wolfun:{name:'ウルフン', icon:'🐺', element:'wind', rarity:1, family:'wolf', familyName:'獣系', form:1, role:'速度', lineType:'core', appearsFrom:1, evolvesTo:'silver_wolf', evolveLevel:12, hp:52, atk:17, def:8, spd:18, reel:['miss','attack','wind','attack','focus','miss']},
  silver_wolf:{name:'シルバーウルフ', icon:'🐺', element:'wind', rarity:2, family:'wolf', familyName:'獣系', form:2, role:'速度', lineType:'core', appearsFrom:2, evolvesFrom:'wolfun', evolvesTo:'storm_fang', evolveLevel:26, hp:70, atk:23, def:10, spd:23, reel:['miss','attack','wind','heavy','gale','focus']},
  storm_fang:{name:'ストームファング', icon:'🌪️', element:'wind', rarity:4, family:'wolf', familyName:'獣系', form:3, role:'速度', lineType:'core', appearsFrom:8, evolvesFrom:'silver_wolf', hp:100, atk:31, def:14, spd:29, reel:['attack','wind','gale','heavy','critical','focus']},

  // 魔法使い系：光属性の魔法ライン
  rune_kid:{name:'ルーンキッド', icon:'🧙', element:'light', rarity:1, family:'sage', familyName:'魔法使い系', form:1, role:'魔法', lineType:'core', appearsFrom:3, evolvesTo:'rune_mage', evolveLevel:14, hp:48, atk:16, def:7, spd:15, reel:['miss','attack','light','heal','focus','miss']},
  rune_mage:{name:'ルーンメイジ', icon:'🧙‍♂️', element:'light', rarity:2, family:'sage', familyName:'魔法使い系', form:2, role:'魔法', lineType:'core', appearsFrom:6, evolvesFrom:'rune_kid', evolvesTo:'ark_sage', evolveLevel:30, hp:66, atk:23, def:10, spd:17, reel:['miss','light','heal','focus','nova','attack']},
  ark_sage:{name:'アークセージ', icon:'🔮', element:'light', rarity:4, family:'sage', familyName:'魔法使い系', form:3, role:'魔法', lineType:'core', appearsFrom:10, evolvesFrom:'rune_mage', hp:92, atk:32, def:14, spd:20, reel:['light','nova','heal','focus','critical','nova']},

  // ゴーレム系：高HP・高防御の土ライン
  coro_golem:{name:'コロゴーレム', icon:'🪨', element:'earth', rarity:1, family:'golem', familyName:'ゴーレム系', form:1, role:'防御', lineType:'core', appearsFrom:1, evolvesTo:'stone_guard', evolveLevel:15, hp:68, atk:16, def:13, spd:6, reel:['miss','attack','earth','guard','attack','miss']},
  stone_guard:{name:'ストーンガード', icon:'🗿', element:'earth', rarity:2, family:'golem', familyName:'ゴーレム系', form:2, role:'防御', lineType:'core', appearsFrom:5, evolvesFrom:'coro_golem', evolvesTo:'titan_golem', evolveLevel:32, hp:92, atk:21, def:20, spd:6, reel:['miss','earth','guard','heavy','quake','guard']},
  titan_golem:{name:'タイタンゴーレム', icon:'🧱', element:'earth', rarity:4, family:'golem', familyName:'ゴーレム系', form:3, role:'防御', lineType:'core', appearsFrom:11, evolvesFrom:'stone_guard', hp:148, atk:29, def:29, spd:5, reel:['earth','quake','guard','heavy','critical','guard']}
});
})();
