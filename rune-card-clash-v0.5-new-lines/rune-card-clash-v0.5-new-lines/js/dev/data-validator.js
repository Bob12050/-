(() => {
'use strict';
window.RCC = window.RCC || {};

function assert(condition, message, warnings){
  if(!condition) warnings.push(message);
}

window.RCC.validateData = function validateData(){
  const data = window.RCC_DATA;
  const warnings = [];
  if(!data) return ['RCC_DATA が存在しません。'];

  const commandIds = Object.keys(data.COMMANDS || {});
  const monsterEntries = Object.entries(data.MONSTERS || {});
  const monsterIds = monsterEntries.map(([id]) => id);

  for(const [id, m] of monsterEntries){
    assert(/^[a-z0-9_]+$/.test(id), `monster id '${id}' は lower_snake_case にしてください。`, warnings);
    
    assert(typeof m.name === 'string' && m.name.length > 0, `${id}: name が必要です。`, warnings);
    assert(typeof m.family === 'string' && m.family.length > 0, `${id}: family が必要です。`, warnings);
    assert(typeof m.form === 'number', `${id}: form は数値で指定してください。`, warnings);
    assert(data.ELEMENTS[m.element], `${id}: element '${m.element}' が ELEMENTS に存在しません。`, warnings);
    for(const key of ['hp','atk','def','spd']){
      assert(typeof m[key] === 'number' && m[key] > 0, `${id}: ${key} は正の数値で指定してください。`, warnings);
    }
    assert(Number.isInteger(m.rarity) && m.rarity >= 1 && m.rarity <= 5, `${id}: rarity は1〜5の整数にしてください。`, warnings);
    assert(Array.isArray(m.reel), `${id}: reel が配列ではありません。`, warnings);
    assert((m.reel || []).length === window.RCC.CONFIG.REEL_SLOT_COUNT, `${id}: reel は ${window.RCC.CONFIG.REEL_SLOT_COUNT}枠にしてください。`, warnings);
    for(const cmd of (m.reel || [])){
      assert(commandIds.includes(cmd), `${id}: reel command '${cmd}' が COMMANDS に存在しません。`, warnings);
    }
    if(m.evolvesTo){
      assert(monsterIds.includes(m.evolvesTo), `${id}: evolvesTo '${m.evolvesTo}' が MONSTERS に存在しません。`, warnings);
      assert(typeof m.evolveLevel === 'number' && m.evolveLevel > 0, `${id}: evolvesTo がある場合 evolveLevel が必要です。`, warnings);
      if(data.MONSTERS[m.evolvesTo]){
        assert(data.MONSTERS[m.evolvesTo].evolvesFrom === id, `${id}: evolvesTo先 '${m.evolvesTo}' の evolvesFrom が '${id}' ではありません。`, warnings);
        assert(data.MONSTERS[m.evolvesTo].family === m.family, `${id}: evolvesTo先 '${m.evolvesTo}' と family が一致していません。`, warnings);
      }
    }
    if(m.evolvesFrom){
      assert(monsterIds.includes(m.evolvesFrom), `${id}: evolvesFrom '${m.evolvesFrom}' が MONSTERS に存在しません。`, warnings);
      if(data.MONSTERS[m.evolvesFrom]){
        assert(data.MONSTERS[m.evolvesFrom].evolvesTo === id, `${id}: evolvesFrom元 '${m.evolvesFrom}' の evolvesTo が '${id}' ではありません。`, warnings);
      }
    }
  }



  const lineEntries = data.MONSTER_LINES || [];
  const lineIds = new Set();
  for(const line of lineEntries){
    assert(/^[a-z0-9_]+$/.test(line.id), `monster line id '${line.id}' は lower_snake_case にしてください。`, warnings);
    assert(!lineIds.has(line.id), `monster line '${line.id}' が重複しています。`, warnings);
    lineIds.add(line.id);
    assert(Array.isArray(line.chain) && line.chain.length === 3, `${line.id}: chain は3体構成にしてください。`, warnings);
    for(const mid of (line.chain || [])){
      assert(monsterIds.includes(mid), `${line.id}: chain monster '${mid}' が MONSTERS に存在しません。`, warnings);
      if(data.MONSTERS[mid]){
        assert(data.MONSTERS[mid].family === line.id, `${line.id}: '${mid}' の family が line id と一致していません。`, warnings);
      }
    }
  }

  for(const mid of (data.MONSTER_GROUPS?.standalone || [])){
    assert(monsterIds.includes(mid), `standalone group: '${mid}' が MONSTERS に存在しません。`, warnings);
  }
  for(const mid of (data.MONSTER_GROUPS?.legacy || [])){
    assert(monsterIds.includes(mid), `legacy group: '${mid}' が MONSTERS に存在しません。`, warnings);
  }

  for(const [stageIndex, st] of (data.STAGES || []).entries()){
    assert(/^[a-z0-9_]+$/.test(st.id), `stage id '${st.id}' は lower_snake_case にしてください。`, warnings);
    assert(monsterIds.includes(st.boss), `${st.id}: boss '${st.boss}' が MONSTERS に存在しません。`, warnings);
    for(const mid of [...(st.enemies || []), ...(st.pool || [])]){
      assert(monsterIds.includes(mid), `${st.id}: monster '${mid}' が MONSTERS に存在しません。`, warnings);
    }
    const stageMons = [...new Set([st.boss, ...(st.enemies || []), ...(st.pool || [])])];
    for(const mid of stageMons){
      const m = data.MONSTERS[mid];
      if(!m) continue;
      if(stageIndex < 3 && m.form > 1){
        assert(false, `${st.id}: 第1〜3章には進化前以外 '${mid}' を置かないでください。`, warnings);
      }
      if(stageIndex < 7 && m.form >= 3){
        assert(false, `${st.id}: 第8章未満に最終進化 '${mid}' が入っています。`, warnings);
      }
    }
  }

  if(warnings.length && window.RCC.CONFIG.DEV.SHOW_DEBUG_LOGS){
    console.warn('[Rune Card Clash data warnings]', warnings);
  }
  return warnings;
};

if(window.RCC.CONFIG?.DEV?.VALIDATE_DATA_ON_BOOT){
  const warnings = window.RCC.validateData();
  if(warnings.length) console.warn('[Rune Card Clash] data validation warnings:', warnings);
}
})();
