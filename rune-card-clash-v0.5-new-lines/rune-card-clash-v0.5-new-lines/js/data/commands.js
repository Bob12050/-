(() => {
'use strict';
window.RCC = window.RCC || {};
window.RCC.DATA_RAW = window.RCC.DATA_RAW || {};

window.RCC.DATA_RAW.COMMANDS = {
  miss:{name:'ミス', type:'miss', power:0, element:'none', desc:'何も起きない'},
  attack:{name:'こうげき', type:'damage', power:1.0, element:'none', desc:'通常攻撃'},
  heavy:{name:'強撃', type:'damage', power:1.25, element:'none', desc:'強めの攻撃'},
  critical:{name:'会心撃', type:'damage', power:1.65, element:'none', desc:'高威力攻撃'},
  focus:{name:'ためる', type:'buff', power:1.35, element:'none', desc:'次の攻撃アップ'},
  heal:{name:'いやし', type:'heal', power:0.28, element:'light', desc:'自分を回復'},
  guard:{name:'ガード', type:'guard', power:0.45, element:'none', desc:'次の被ダメージ軽減'},
  fire:{name:'ファイア', type:'damage', power:1.18, element:'fire', desc:'火属性攻撃'},
  flare:{name:'フレアバースト', type:'damage', power:1.55, element:'fire', desc:'強い火属性攻撃'},
  water:{name:'ウォーター', type:'damage', power:1.18, element:'water', desc:'水属性攻撃'},
  aqua:{name:'アクアスパイク', type:'damage', power:1.55, element:'water', desc:'強い水属性攻撃'},
  wind:{name:'ウィンド', type:'damage', power:1.18, element:'wind', desc:'風属性攻撃'},
  gale:{name:'ゲイルカッター', type:'damage', power:1.55, element:'wind', desc:'強い風属性攻撃'},
  earth:{name:'ロック', type:'damage', power:1.18, element:'earth', desc:'土属性攻撃'},
  quake:{name:'クエイクハンマー', type:'damage', power:1.55, element:'earth', desc:'強い土属性攻撃'},
  light:{name:'ライトレイ', type:'damage', power:1.22, element:'light', desc:'光属性攻撃'},
  nova:{name:'ノヴァレイ', type:'damage', power:1.62, element:'light', desc:'強い光属性攻撃'},
  dark:{name:'シャドウ', type:'damage', power:1.22, element:'dark', desc:'闇属性攻撃'},
  eclipse:{name:'エクリプス', type:'damage', power:1.62, element:'dark', desc:'強い闇属性攻撃'}
};
window.RCC.DATA_RAW.ELEMENT_SKILL = {fire:['fire','flare'], water:['water','aqua'], wind:['wind','gale'], earth:['earth','quake'], light:['light','nova'], dark:['dark','eclipse']};
})();
