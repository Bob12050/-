(() => {
'use strict';
const { VERSION, SAVE_KEY, TABS, ELEMENTS, ADV, COMMANDS, ELEMENT_SKILL, MONSTERS, STAGES, MONSTER_LINES, MONSTER_SORT_ORDER } = window.RCC_DATA;
const CONFIG = window.RCC?.CONFIG || {};
const TEAM_SIZE = CONFIG.TEAM_SIZE || 3;

let state;
let battle = null;
let spinTimer = null;
let reelIndex = 0;
let autoMode = false;

// v0.5.1: 60体規模に対応したフィルター/ソート状態。再描画をまたいで保持します。
const filterState = {
  home:  {element:'all', rarity:'all', role:'all', evolvable:false, sort:'order'},
  codex: {element:'all', rarity:'all', wave:'all', status:'all', sort:'order'}
};
// mid → 追加シリーズ(wave) の対応表。図鑑のシリーズ絞り込みに使います。
const MID_TO_WAVE = {};
(MONSTER_LINES || []).forEach(line => (line.chain||[]).forEach(mid => { MID_TO_WAVE[mid] = line.wave; }));
const WAVE_LABELS = {core:'基本', wave_01:'追加1', wave_02:'追加2', wave_03:'追加3', other:'その他'};
const SHOP_ITEMS = (CONFIG.SHOP_ITEMS || []);

function uid(){return Math.random().toString(36).slice(2,9)}
function clone(x){return JSON.parse(JSON.stringify(x))}
function stars(n){return '★'.repeat(n)+'☆'.repeat(Math.max(0,5-n))}
function rarityLabel(n){return (CONFIG.RARITY_LABELS && CONFIG.RARITY_LABELS[n]) || ('★'+n)}
function rarityTag(n){return `<span class="tag rarityTag rarity${n}">${rarityLabel(n)}</span>`}
function captureRate(m, boss=false){const table=(CONFIG.CAPTURE_RATES || {}); const rates=(boss ? table.boss : table.normal) || {}; const base=Number(rates[m.rarity] ?? 0.1); const bonus=state?.owned?.length<8 ? Number(CONFIG.EARLY_COLLECTION_BONUS || 0) : 0; return clamp(base+bonus, 0.02, boss?0.25:0.68)}
function captureText(m, boss=false){return Math.round(captureRate(m,boss)*100)+'%'}
function el(id){return document.getElementById(id)}
function toast(msg){const t=el('toast'); t.textContent=msg; t.classList.remove('hidden'); setTimeout(()=>t.classList.add('hidden'),1700)}
function rand(arr){return arr[Math.floor(Math.random()*arr.length)]}
function clamp(n,min,max){return Math.max(min,Math.min(max,n))}
function levelForExp(exp){let lv=1, need=28; while(exp>=need && lv<(CONFIG.MAX_LEVEL || 35)){exp-=need; lv++; need=Math.floor(28+lv*lv*5)} return lv}
function nextExpInfo(exp){let lv=1, need=28, left=exp; while(left>=need && lv<(CONFIG.MAX_LEVEL || 35)){left-=need; lv++; need=Math.floor(28+lv*lv*5)} return {level:lv, current:left, need:need, pct:lv>=(CONFIG.MAX_LEVEL || 35)?100:Math.floor(left/need*100)}}
function statFor(card, key){const m=MONSTERS[card.mid]; return statForLevel(m, levelForExp(card.exp), key)}
function statForLevel(m, lv, key){const growth={hp:8, atk:2.4, def:1.6, spd:.9}[key]||0; return Math.floor(m[key]+(lv-1)*growth+(m.rarity-1)*lv*.55)}
function elementTag(e){const x=ELEMENTS[e]||ELEMENTS.none; return `<span class="tag" style="background:${x.color}33;color:${x.color}">${x.icon} ${x.name}</span>`}
function aura(e){const x=ELEMENTS[e]||ELEMENTS.none; return x.color+'22'}
function commandName(cid){return COMMANDS[cid]?.name || cid}
function statPackForMonster(m, lv){return {hp:statForLevel(m,lv,'hp'), atk:statForLevel(m,lv,'atk'), def:statForLevel(m,lv,'def')}}
function pct(n,d){return d>0?Math.round(n/d*100):0}
function initialState(){
  const starters = (CONFIG.STARTER_MONSTER_IDS || ['rune_pulu','wolfun','coro_golem']).filter(mid => MONSTERS[mid]);
  const cards = starters.map(makeCard);
  return {version:VERSION, schemaVersion: CONFIG.SAVE_SCHEMA_VERSION || 2, gold:0, wins:0, evolutions:0, unlockedStage:1, owned:cards, team:cards.slice(0, TEAM_SIZE).map(c=>c.id), seen:starters, defeatedBosses:[]};
}
function makeCard(mid){const m=MONSTERS[mid]; return {id:uid(), mid, exp:0, reel:clone(m.reel), obtainedAt:Date.now(), evolvedCount:0}}
function load(){try{const raw=localStorage.getItem(SAVE_KEY); state=raw?JSON.parse(raw):initialState()}catch(e){state=initialState()} normalize();}
function save(){state.version=VERSION; state.schemaVersion=CONFIG.SAVE_SCHEMA_VERSION || 2; localStorage.setItem(SAVE_KEY, JSON.stringify(state));}
function normalize(){
  if(!state.owned?.length) state=initialState();
  state.owned = state.owned.filter(c => MONSTERS[c.mid]);
  if(!state.owned.length) state = initialState();
  state.team = (state.team||[]).filter(id=>state.owned.some(c=>c.id===id)).slice(0, TEAM_SIZE);
  for(const c of state.owned){ if(!c.reel || !Array.isArray(c.reel)) c.reel=clone(MONSTERS[c.mid].reel); if(typeof c.exp!=='number') c.exp=0; if(typeof c.evolvedCount!=='number') c.evolvedCount=0; }
  while(state.team.length<TEAM_SIZE && state.owned[state.team.length]) state.team.push(state.owned[state.team.length].id);
  state.seen = Array.from(new Set([...(state.seen||[]), ...state.owned.map(c=>c.mid)]));
  state.unlockedStage = state.unlockedStage || 1;
  state.defeatedBosses = state.defeatedBosses || [];
  state.gold = state.gold || 0;
  state.shop = state.shop || {captureCharges:0};
  if(typeof state.shop.captureCharges!=='number') state.shop.captureCharges=0;
  state.wins = state.wins || 0;
  state.evolutions = state.evolutions || 0;
  state.schemaVersion = CONFIG.SAVE_SCHEMA_VERSION || 2;
}

function cardById(id){return state.owned.find(c=>c.id===id)}
function ownedByMid(mid){return state.owned.some(c=>c.mid===mid)}
function teamCards(){return state.team.map(cardById).filter(Boolean)}
function canEvolve(card){const m=MONSTERS[card.mid]; return !!(m?.evolvesTo && MONSTERS[m.evolvesTo] && levelForExp(card.exp)>=m.evolveLevel)}
function evolutionTarget(card){const m=MONSTERS[card.mid]; return m?.evolvesTo ? MONSTERS[m.evolvesTo] : null}
function rootOf(mid){let current=mid, guard=0; while(MONSTERS[current]?.evolvesFrom && guard++<10){current=MONSTERS[current].evolvesFrom} return current}
function chainFromRoot(root){const chain=[]; let current=root, guard=0; while(current && MONSTERS[current] && guard++<10){chain.push(current); current=MONSTERS[current].evolvesTo} return chain}
function allEvolutionChains(){
  const listed = Array.isArray(MONSTER_LINES) ? MONSTER_LINES.map(line => (line.chain||[]).filter(mid=>MONSTERS[mid])).filter(chain=>chain.length>1) : [];
  const used = new Set(listed.flat());
  const roots = Object.keys(MONSTERS).filter(mid=>!used.has(mid) && MONSTERS[mid].evolvesTo && !MONSTERS[mid].evolvesFrom);
  return [...listed, ...roots.map(chainFromRoot).filter(c=>c.length>1)];
}
function nextEvolutionText(mid){const m=MONSTERS[mid]; if(m.evolvesTo){const to=MONSTERS[m.evolvesTo]; return `Lv${m.evolveLevel} → ${to.name}`;} if(m.evolvesFrom){return '最終進化';} return '進化なし';}

function renderTabs(active='home'){
  el('tabs').innerHTML = TABS.map(([id,label,icon])=>`<button class="tab ${id===active?'active':''}" data-tab="${id}"><span class="tabIcon">${icon||'•'}</span><span class="tabLabel">${label}</span></button>`).join('');
  document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>showTab(b.dataset.tab));
}
function showTab(id){
  document.querySelectorAll('.section').forEach(s=>s.classList.remove('active'));
  el('screen-'+id).classList.add('active');
  renderTabs(id);
  renderAll(false);
}
function renderAll(saveIt=true){ if(saveIt) save(); if(el('goldChip')) el('goldChip').textContent=(state.gold||0)+' G'; renderHome(); renderStages(); renderEvolution(); renderShop(); renderCodex(); if(battle) renderBattle(); }

// ---- v0.5.1 フィルター/ソート ----
function selectHTML(id, value, options){
  return `<select id="${id}">${options.map(([v,l])=>`<option value="${v}" ${String(v)===String(value)?'selected':''}>${l}</option>`).join('')}</select>`;
}
function elementOptions(){ return [['all','全属性'], ...Object.entries(ELEMENTS).filter(([k])=>k!=='none').map(([k,v])=>[k, `${v.icon} ${v.name}`])]; }
function rarityOptions(){ return [['all','全レア'], ...[1,2,3,4,5].map(n=>[n, rarityLabel(n)])]; }
function roleOptions(){ const roles=Array.from(new Set(Object.values(MONSTERS).map(m=>m.role).filter(Boolean))); return [['all','全役割'], ...roles.map(r=>[r,r])]; }
function waveOptions(){ return [['all','全シリーズ'], ...Object.entries(WAVE_LABELS).map(([k,v])=>[k,v])]; }
function renderOwnedFilter(shown, total){
  const f=filterState.home;
  el('ownedFilter').innerHTML =
    selectHTML('f-home-element', f.element, elementOptions()) +
    selectHTML('f-home-rarity', f.rarity, rarityOptions()) +
    selectHTML('f-home-role', f.role, roleOptions()) +
    selectHTML('f-home-sort', f.sort, [['order','図鑑順'],['level','Lv高い順'],['rarity','レア順']]) +
    `<button class="secondary filterToggle ${f.evolvable?'on':''}" id="f-home-evolvable">進化可能のみ</button>` +
    `<span class="filterCount">${shown} / ${total} 体</span>`;
  el('f-home-element').onchange=e=>{f.element=e.target.value; renderHome();};
  el('f-home-rarity').onchange=e=>{f.rarity=e.target.value; renderHome();};
  el('f-home-role').onchange=e=>{f.role=e.target.value; renderHome();};
  el('f-home-sort').onchange=e=>{f.sort=e.target.value; renderHome();};
  el('f-home-evolvable').onclick=()=>{f.evolvable=!f.evolvable; renderHome();};
}
function applyOwnedFilter(cards){
  const f=filterState.home;
  const order = Array.isArray(MONSTER_SORT_ORDER) ? MONSTER_SORT_ORDER : [];
  const orderIndex = mid => { const i=order.indexOf(mid); return i>=0?i:9999; };
  const xs = cards.filter(c=>{ const m=MONSTERS[c.mid];
    if(f.element!=='all' && m.element!==f.element) return false;
    if(f.rarity!=='all' && String(m.rarity)!==String(f.rarity)) return false;
    if(f.role!=='all' && m.role!==f.role) return false;
    if(f.evolvable && !canEvolve(c)) return false;
    return true;
  });
  xs.sort((a,b)=>{ const ma=MONSTERS[a.mid], mb=MONSTERS[b.mid];
    if(f.sort==='level') return levelForExp(b.exp)-levelForExp(a.exp) || mb.rarity-ma.rarity;
    if(f.sort==='rarity') return mb.rarity-ma.rarity || orderIndex(a.mid)-orderIndex(b.mid);
    return orderIndex(a.mid)-orderIndex(b.mid) || mb.rarity-ma.rarity;
  });
  return xs;
}
function renderCodexFilter(shown, total){
  const f=filterState.codex;
  el('codexFilter').innerHTML =
    selectHTML('f-codex-element', f.element, elementOptions()) +
    selectHTML('f-codex-rarity', f.rarity, rarityOptions()) +
    selectHTML('f-codex-wave', f.wave, waveOptions()) +
    selectHTML('f-codex-status', f.status, [['all','すべて'],['owned','所持のみ'],['seen','発見済み'],['unseen','未発見']]) +
    selectHTML('f-codex-sort', f.sort, [['order','図鑑順'],['rarity','レア順'],['element','属性順']]) +
    `<span class="filterCount">${shown} / ${total} 体</span>`;
  el('f-codex-element').onchange=e=>{f.element=e.target.value; renderCodex();};
  el('f-codex-rarity').onchange=e=>{f.rarity=e.target.value; renderCodex();};
  el('f-codex-wave').onchange=e=>{f.wave=e.target.value; renderCodex();};
  el('f-codex-status').onchange=e=>{f.status=e.target.value; renderCodex();};
  el('f-codex-sort').onchange=e=>{f.sort=e.target.value; renderCodex();};
}
function applyCodexFilter(entries){
  const f=filterState.codex; const seen=new Set(state.seen||[]);
  const xs = entries.filter(([mid,m])=>{
    if(f.element!=='all' && m.element!==f.element) return false;
    if(f.rarity!=='all' && String(m.rarity)!==String(f.rarity)) return false;
    if(f.wave!=='all' && (MID_TO_WAVE[mid]||'other')!==f.wave) return false;
    const got=ownedByMid(mid); const know=seen.has(mid)||got;
    if(f.status==='owned' && !got) return false;
    if(f.status==='seen' && !know) return false;
    if(f.status==='unseen' && know) return false;
    return true;
  });
  if(f.sort==='rarity') xs.sort((a,b)=>b[1].rarity-a[1].rarity || a[1].name.localeCompare(b[1].name,'ja'));
  else if(f.sort==='element') xs.sort((a,b)=>a[1].element.localeCompare(b[1].element) || b[1].rarity-a[1].rarity);
  return xs;
}
function renderHome(){
  const lvSum = state.owned.reduce((a,c)=>a+levelForExp(c.exp),0);
  const bosses = state.defeatedBosses?.length||0;
  const ready = state.owned.filter(canEvolve).length;
  el('homeStats').innerHTML = [
    ['所持カード',state.owned.length+'枚'],['ゴールド',(state.gold||0)+' G'],['勝利数',state.wins+'勝'],['進化回数',state.evolutions+'回'],['進化可能',ready+'体'],['合計Lv',lvSum],['撃破ボス',bosses+'体']
  ].map(([k,v])=>`<div class="pill"><b>${v}</b><span>${k}</span></div>`).join('');
  el('teamStrip').innerHTML = Array.from({length:TEAM_SIZE}, (_,i)=>renderTeamSlot(i)).join('');
  el('ownedHint').textContent = 'タップでチームへ編成できます。条件到達後は進化ボタンも表示されます。';
  const shownCards = applyOwnedFilter(state.owned);
  renderOwnedFilter(shownCards.length, state.owned.length);
  el('ownedCards').innerHTML = shownCards.length ? shownCards.map(c=>renderOwnedCard(c)).join('') : `<div class="filterEmpty">条件に合うカードがありません。フィルターを変更してください。</div>`;
  document.querySelectorAll('[data-add-team]').forEach(btn=>btn.onclick=()=>addToTeam(btn.dataset.addTeam));
  document.querySelectorAll('[data-remove-team]').forEach(btn=>btn.onclick=()=>removeFromTeam(btn.dataset.removeTeam));
  document.querySelectorAll('[data-evolve-card]').forEach(btn=>btn.onclick=()=>evolveCard(btn.dataset.evolveCard));
}
function renderTeamSlot(i){const c=cardById(state.team[i]); if(!c) return `<div class="slot empty">スロット${i+1}<br>未編成</div>`; return `<div class="slot">${smallCard(c,true)}<div class="cardActions"><button class="secondary" data-remove-team="${c.id}">外す</button></div></div>`}
function renderOwnedCard(c){const inTeam=state.team.includes(c.id); const evo=canEvolve(c); return `<div class="card ${inTeam?'selected':''} ${evo?'evoReady':''}" style="--aura:${aura(MONSTERS[c.mid].element)}">${smallCard(c,false)}<div class="cardActions"><button data-add-team="${c.id}" ${inTeam?'disabled':''}>${inTeam?'編成中':'チームへ'}</button>${evo?`<button class="good" data-evolve-card="${c.id}">進化</button>`:''}</div></div>`}
function smallCard(c, compact){const m=MONSTERS[c.mid]; const x=nextExpInfo(c.exp); const evoText=nextEvolutionText(c.mid); return `<div class="monsterIcon">${m.icon}</div><div class="cardName">${m.name}</div><div class="stars">${stars(m.rarity)} <b>${rarityLabel(m.rarity)}</b></div><div class="tags">${elementTag(m.element)}${rarityTag(m.rarity)}<span class="tag">Lv ${x.level}</span><span class="tag">${m.role||'標準'}</span></div><div class="hpbar xpbar"><i style="width:${x.pct}%"></i></div>${compact?'':`<div class="stats"><div>HP<br><b>${statFor(c,'hp')}</b></div><div>ATK<br><b>${statFor(c,'atk')}</b></div><div>DEF<br><b>${statFor(c,'def')}</b></div></div><div class="muted tiny">進化: ${evoText}</div><div class="muted tiny">Reel: ${c.reel.map(id=>COMMANDS[id]?.name||id).join(' / ')}</div>`}`}
function addToTeam(id){ if(state.team.includes(id)) return; if(state.team.length>=TEAM_SIZE) state.team.shift(); state.team.push(id); renderAll(); toast('チームに編成しました'); }
function removeFromTeam(id){state.team=state.team.filter(x=>x!==id); renderAll();}
function autoTeam(){state.team=state.owned.slice().sort((a,b)=>levelForExp(b.exp)-levelForExp(a.exp)||MONSTERS[b.mid].rarity-MONSTERS[a.mid].rarity).slice(0, TEAM_SIZE).map(c=>c.id); renderAll(); toast('おすすめ編成にしました');}

function renderEvolution(){
  if(!el('evoReadyList')) return;
  const ready = state.owned.filter(canEvolve);
  const ownedEvolvable = state.owned.filter(c => MONSTERS[c.mid]?.evolvesTo);
  el('evoSummary').innerHTML = [
    ['進化可能', ready.length+'体'], ['進化対象カード', ownedEvolvable.length+'体'], ['進化回数', state.evolutions+'回']
  ].map(([k,v])=>`<div class="pill"><b>${v}</b><span>${k}</span></div>`).join('');
  el('evoReadyList').innerHTML = ready.length ? ready.map(renderEvolutionReady).join('') : `<div class="reward muted">いま進化できるカードはありません。バトルでLvを上げましょう。</div>`;
  el('evoTree').innerHTML = allEvolutionChains().map(renderEvolutionChain).join('');
  document.querySelectorAll('[data-evolve-ready]').forEach(btn=>btn.onclick=()=>evolveCard(btn.dataset.evolveReady));
}
function renderEvolutionReady(c){
  const from=MONSTERS[c.mid]; const to=MONSTERS[from.evolvesTo]; const lv=levelForExp(c.exp);
  return `<div class="evoRow"><div class="evoPair"><span>${from.icon}</span><b>${from.name}</b><em>Lv${lv}</em><span class="arrow">→</span><span>${to.icon}</span><b>${to.name}</b></div><button class="good" data-evolve-ready="${c.id}">進化する</button></div>`;
}
function renderEvolutionChain(chain){
  const line = chain.map((mid,idx)=>{const m=MONSTERS[mid]; const got=ownedByMid(mid); const seen=(state.seen||[]).includes(mid)||got; const nextGoal=!got && chain.slice(0,idx).some(ownedByMid); const need=idx>0?`進化元: ${MONSTERS[m.evolvesFrom]?.name||'-'}`:(m.evolveLevel?`Lv${m.evolveLevel}で次へ`:'育成開始'); return `<div class="evoNode ${got?'owned':seen?'seen':'locked'} ${nextGoal?'nextGoal':''} ${!m.evolvesTo?'finalForm':''}"><div class="monsterIcon">${seen?m.icon:'？'}</div><b>${seen?m.name:'未発見'}</b><small>${seen?elementTag(m.element):'<span class="tag">???</span>'}</small>${got?'<span class="tag">所持</span>':''}<div class="needTag">${seen?need:'条件未公開'}</div></div>`}).join('<div class="evoArrow">→</div>');
  const root=MONSTERS[chain[0]];
  const owned=chain.filter(ownedByMid).length;
  const seen=chain.filter(mid=>(state.seen||[]).includes(mid)||ownedByMid(mid)).length;
  return `<div class="evoChain"><div class="codexFamilyHead"><h4>${root.familyName || root.family + ' 系統'}</h4><span class="tag">所持 ${owned}/${chain.length}</span><span class="tag">発見 ${seen}/${chain.length}</span></div><div class="progressRail"><i style="width:${pct(owned,chain.length)}%"></i></div><div class="evoNodes" style="margin-top:8px">${line}</div></div>`;
}
function evolveCard(cardId){
  const card=cardById(cardId); if(!card) return;
  const from=MONSTERS[card.mid]; if(!from?.evolvesTo) {toast('このカードは進化先がありません'); return;}
  const lv=levelForExp(card.exp);
  if(lv<from.evolveLevel){toast(`Lv${from.evolveLevel}で進化できます`); return;}
  const toId=from.evolvesTo; const to=MONSTERS[toId];
  const before={monster:from, stats:statPackForMonster(from, lv), reel:clone(card.reel)};
  card.mid=toId;
  card.reel=clone(to.reel);
  card.evolvedCount=(card.evolvedCount||0)+1;
  state.evolutions=(state.evolutions||0)+1;
  state.seen=Array.from(new Set([...(state.seen||[]), toId]));
  save();
  showEvolutionResult(before, to, card);
  renderAll(false);
}
function reelMini(reel, cls=''){
  return `<div class="miniReel ${cls}">${reel.map(cid=>`<span>${commandName(cid)}</span>`).join('')}</div>`;
}
function statDelta(label, before, after){
  const diff=after-before;
  return `<div class="evoDelta"><span class="muted tiny">${label}</span><b>${before} → ${after}</b><span class="plus">+${diff}</span></div>`;
}
function showEvolutionResult(before, to, card){
  const body=el('rewardBody');
  const lv=levelForExp(card.exp);
  const afterStats=statPackForMonster(to, lv);
  body.classList.add('evolutionModal');
  body.innerHTML=`<h2>進化成功！</h2><div class="evoResultHero"><div class="evoCompare"><div class="evoBigCard"><div class="evoBigIcon">${before.monster.icon}</div><h3>${before.monster.name}</h3><div class="tags">${elementTag(before.monster.element)}<span class="tag">Lv ${lv}</span></div></div><div class="evoBeam">→</div><div class="evoBigCard after"><div class="evoBigIcon">${to.icon}</div><h3>${to.name}</h3><div class="tags">${elementTag(to.element)}<span class="tag">Lv ${lv}</span><span class="tag">${to.role||'標準'}</span></div></div></div><p class="muted">レベルは維持。基礎ステータスとコマンドリールが進化後のものに変化しました。</p></div><div class="evoDeltaGrid">${statDelta('HP', before.stats.hp, afterStats.hp)}${statDelta('ATK', before.stats.atk, afterStats.atk)}${statDelta('DEF', before.stats.def, afterStats.def)}</div><div class="evoReelCompare"><div class="evoReelBox"><b>進化前リール</b>${reelMini(before.reel)}</div><div class="evoReelBox"><b>進化後リール</b>${reelMini(card.reel,'after')}</div></div><div class="flex" style="margin-top:14px"><button class="secondary" id="closeEvolutionBtn">閉じる</button><button id="goCodexBtn">図鑑で進化ラインを見る</button></div>`;
  el('rewardModal').classList.remove('hidden');
  launchEvolutionBurst(to.element);
  el('closeEvolutionBtn').onclick=()=>{el('rewardModal').classList.add('hidden'); body.classList.remove('evolutionModal'); renderAll(false);};
  el('goCodexBtn').onclick=()=>{el('rewardModal').classList.add('hidden'); body.classList.remove('evolutionModal'); showTab('codex');};
}
function launchEvolutionBurst(element){
  const wrap=document.createElement('div'); wrap.className='evoBurst';
  const icons={fire:'🔥',water:'💧',wind:'✨',earth:'◇',light:'✦',dark:'◆',none:'★'};
  for(let i=0;i<28;i++){const p=document.createElement('span'); p.className='evoParticle'; p.textContent=icons[element]||'★'; const angle=Math.random()*Math.PI*2; const dist=90+Math.random()*210; p.style.setProperty('--x', Math.cos(angle)*dist+'px'); p.style.setProperty('--y', Math.sin(angle)*dist+'px'); p.style.animationDelay=(Math.random()*0.18)+'s'; wrap.appendChild(p);}
  document.body.appendChild(wrap); setTimeout(()=>wrap.remove(),1250);
}

function renderStages(){
  el('stageGrid').innerHTML = STAGES.map((s,i)=>{
    const locked = i>=state.unlockedStage;
    const boss=MONSTERS[s.boss];
    const pool=(s.pool||[]).map(mid=>MONSTERS[mid]).filter(Boolean);
    const rarities=Array.from(new Set(pool.map(m=>rarityLabel(m.rarity)))).join(' / ');
    const preview=pool.slice(0,4).map(m=>m.icon).join(' ');
    const tierLabel={early:'序盤',middle:'中盤',late:'終盤',endgame:'高難度'}[s.tier] || '通常';
    return `<div class="stage ${locked?'locked':''}"><div class="stageBoss">${boss.icon}</div><h3>${s.name}</h3><p class="muted small">${s.desc}</p><div class="stageMeta"><span>${tierLabel}</span><span>EXP ${s.exp}</span><span>Boss ${boss.name}</span><span>${locked?'未解放':'解放中'}</span></div><div class="stageMeta"><span>候補 ${preview}</span><span>レア ${rarities||'-'}</span><span>Boss率 ${captureText(boss,true)}</span></div><button data-stage="${s.id}" ${locked?'disabled':''}>挑戦する</button></div>`
  }).join('');
  document.querySelectorAll('[data-stage]').forEach(b=>b.onclick=()=>startBattle(b.dataset.stage));
}
function renderCodex(){
  const seen = new Set(state.seen||[]);
  const order = Array.isArray(MONSTER_SORT_ORDER) ? MONSTER_SORT_ORDER : [];
  const orderIndex = id => { const i = order.indexOf(id); return i >= 0 ? i : 9999; };
  const entries=Object.entries(MONSTERS).sort((a,b)=>orderIndex(a[0])-orderIndex(b[0]) || (a[1].rarity-b[1].rarity) || a[1].name.localeCompare(b[1].name,'ja'));
  const knownCount=entries.filter(([mid])=>seen.has(mid)||ownedByMid(mid)).length;
  const ownedCount=entries.filter(([mid])=>ownedByMid(mid)).length;
  const chains=allEvolutionChains();
  const chainOwned=chains.reduce((a,c)=>a+c.filter(ownedByMid).length,0);
  const chainTotal=chains.reduce((a,c)=>a+c.length,0);
  if(el('codexProgress')) el('codexProgress').innerHTML=[['発見',`${knownCount}/${entries.length}`],['所持',`${ownedCount}/${entries.length}`],['進化ライン所持',`${chainOwned}/${chainTotal}`],['進化回数',`${state.evolutions||0}回`]].map(([k,v])=>`<div class="pill"><b>${v}</b><span>${k}</span></div>`).join('');
  if(el('codexEvolutionTree')) el('codexEvolutionTree').innerHTML=chains.map(renderCodexFamily).join('');
  const shownEntries = applyCodexFilter(entries);
  renderCodexFilter(shownEntries.length, entries.length);
  el('codexGrid').innerHTML = shownEntries.length ? shownEntries.map(([mid,m])=>renderCodexCard(mid,m,seen)).join('') : `<div class="filterEmpty">条件に合うカードがありません。フィルターを変更してください。</div>`;
}
function renderCodexFamily(chain){
  const root=MONSTERS[chain[0]];
  const owned=chain.filter(ownedByMid).length;
  const seenCount=chain.filter(mid=>(state.seen||[]).includes(mid)||ownedByMid(mid)).length;
  return `<div class="codexFamilyCard"><div class="codexFamilyHead"><h4>${root.familyName || root.family + ' 系統'}</h4><span class="tag">所持 ${owned}/${chain.length}</span><span class="tag">発見 ${seenCount}/${chain.length}</span></div><div class="progressRail"><i style="width:${pct(owned,chain.length)}%"></i></div><div class="evoNodes" style="margin-top:8px">${chain.map((mid,idx)=>renderCodexNode(mid,idx,chain)).join('<div class="evoArrow">→</div>')}</div></div>`;
}
function renderCodexNode(mid,idx,chain){
  const m=MONSTERS[mid]; const got=ownedByMid(mid); const know=(state.seen||[]).includes(mid)||got; const nextGoal=!got && chain.slice(0,idx).some(ownedByMid); const condition=idx===0?'野生・初期カード':m.evolvesFrom?`${MONSTERS[m.evolvesFrom]?.name||'進化元'}から進化`:'進化なし';
  return `<div class="evoNode ${got?'owned':know?'seen':'locked'} ${nextGoal?'nextGoal':''} ${!m.evolvesTo?'finalForm':''}"><div class="monsterIcon">${know?m.icon:'？'}</div><b>${know?m.name:'未発見'}</b><small>${know?elementTag(m.element):'<span class="tag">???</span>'}</small>${got?'<span class="tag">所持</span>':''}<div class="needTag">${know?condition:'条件未公開'}</div></div>`;
}
function renderCodexCard(mid,m,seen){
  const got=ownedByMid(mid), know=seen.has(mid)||got;
  const evo=know?`<div class="muted tiny">進化: ${nextEvolutionText(mid)}</div><div class="muted tiny">系統: ${m.familyName||m.family||'-'}</div><div class="muted tiny">通常カード化率: ${captureText(m,false)} / ボス時: ${captureText(m,true)}</div>`:'';
  return `<div class="card codexCard ${know?'':'locked'}" style="--aura:${aura(m.element)}"><div class="monsterIcon">${know?m.icon:'？'}</div><div class="cardName">${know?m.name:'未発見'}</div><div class="stars">${stars(know?m.rarity:0)} ${know?`<b>${rarityLabel(m.rarity)}</b>`:''}</div><div class="tags">${know?elementTag(m.element):'<span class="tag">???</span>'}${know?rarityTag(m.rarity):''}${got?'<span class="tag">所持</span>':''}${m.boss?'<span class="tag">BOSS</span>':''}${!m.evolvesTo && m.evolvesFrom?'<span class="tag">最終</span>':''}</div>${evo}</div>`;
}
// ---- v0.5.1 ショップ ----
function renderShop(){
  if(!el('shopGrid')) return;
  const charges=state.shop?.captureCharges||0;
  el('shopWallet').innerHTML=[['所持ゴールド',(state.gold||0)+' G'],['捕獲ブースト',charges+'回分'],['チーム人数',teamCards().length+'体']]
    .map(([k,v])=>`<div class="pill"><b>${v}</b><span>${k}</span></div>`).join('');
  el('shopGrid').innerHTML=SHOP_ITEMS.map(it=>{ const can=(state.gold||0)>=it.price; return `<div class="shopItem"><div class="shopIcon">${it.icon}</div><b>${it.name}</b><p class="muted small">${it.desc}</p><div class="shopBuy"><span class="priceTag">${it.price} G</span><button data-buy="${it.id}" ${can?'':'disabled'}>${can?'購入':'G不足'}</button></div></div>`; }).join('');
  document.querySelectorAll('[data-buy]').forEach(b=>b.onclick=()=>buyItem(b.dataset.buy));
}
function buyItem(id){
  const it=SHOP_ITEMS.find(x=>x.id===id); if(!it) return;
  if((state.gold||0)<it.price){ toast('ゴールドが足りません'); return; }
  if(it.id==='reel_ticket'){ openReelTicket(it.price); return; }
  if(it.id==='exp_small' || it.id==='exp_large'){
    const cards=teamCards(); if(!cards.length){ toast('チームを編成してください'); return; }
    const amt=it.id==='exp_small'?40:140; cards.forEach(c=>c.exp+=amt); state.gold-=it.price; toast(`チーム全員に経験値 +${amt}！`);
  } else if(it.id==='capture_boost'){
    state.shop.captureCharges=(state.shop.captureCharges||0)+1; state.gold-=it.price; toast('次のバトルでカード化率アップ！');
  }
  save(); renderAll(false);
}
function collectUpgradeOptions(){
  const opts=[];
  for(const c of teamCards()){
    c.reel.forEach((from,idx)=>{ const to=upgradeFor(c,from); if(to && to!==from){ const key=c.id+'-'+idx+'-'+to; if(!opts.some(o=>o.key===key)) opts.push({key, cardId:c.id, slot:idx, from, to}); } });
  }
  return opts;
}
function openReelTicket(price){
  const opts=collectUpgradeOptions();
  if(!opts.length){ toast('強化できるリールがありません。Lvを上げましょう。'); return; }
  const body=el('rewardBody'); body.classList.remove('evolutionModal');
  body.innerHTML=`<h2>リール強化券</h2><p class="muted small">強化する枠を1つ選んでください。（${price} G）</p><div class="upgradeOptions">${opts.map((o,i)=>renderUpgrade(o,i)).join('')}</div><div class="flex" style="margin-top:12px"><button class="secondary" id="closeTicketBtn">やめる</button></div>`;
  el('rewardModal').classList.remove('hidden');
  document.querySelectorAll('[data-upgrade]').forEach(b=>b.onclick=()=>applyTicketUpgrade(opts[Number(b.dataset.upgrade)], price));
  el('closeTicketBtn').onclick=()=>{ el('rewardModal').classList.add('hidden'); };
}
function applyTicketUpgrade(o, price){
  if(!o) return; const c=cardById(o.cardId); if(!c) return;
  if((state.gold||0)<price){ toast('ゴールドが足りません'); el('rewardModal').classList.add('hidden'); return; }
  c.reel[o.slot]=o.to; state.gold-=price; save();
  el('rewardModal').classList.add('hidden'); toast(`${MONSTERS[c.mid].name}のリールを強化！`); renderAll(false);
}
function startBattle(stageId){
  if(teamCards().length<1){toast('チームを編成してください'); return;}
  const stage=STAGES.find(s=>s.id===stageId);
  const enemyMids = [...stage.enemies];
  // 未撃破ボスは必ず出現、撃破済みは46%で再出現。enemies側に既にボスがいる章では差し替えない(重複出現防止)。
  const bossNeeded = !state.defeatedBosses.includes(stage.boss) || Math.random()<0.46;
  if(bossNeeded && !enemyMids.includes(stage.boss)) enemyMids[2]=stage.boss;
  const enemies=enemyMids.slice(0, TEAM_SIZE).map((mid,idx)=>makeBattleUnit({mid, enemy:true, level:Math.max(1,STAGES.indexOf(stage)+2+idx), boss:mid===stage.boss}));
  const players=teamCards().map(c=>makeBattleUnit({card:c, enemy:false}));
  battle={stage, players, enemies, turn:1, phase:'player', actorIndex:0, targetId:null, log:[], resolved:false};
  autoMode=false;
  el('stagePanel').classList.add('hidden'); el('battlePanel').classList.remove('hidden');
  log(`「${stage.name}」に挑戦！`, 'goldText');
  nextActor(); renderBattle(); showTab('battle');
}
function makeBattleUnit({card, mid, enemy, level, boss}){
  const monsterId = card ? card.mid : mid;
  const m=MONSTERS[monsterId]; const lv=card?levelForExp(card.exp):level;
  const fake = card || {mid:monsterId, exp:0, reel:clone(m.reel)};
  const unit={uid:uid(), cardId:card?.id||null, mid:monsterId, name:m.name, icon:m.icon, element:m.element, rarity:m.rarity, level:lv, maxHp:statForLevel(m,lv,'hp') + (boss?26:0), atk:statForLevel(m,lv,'atk') + (boss?5:0), def:statForLevel(m,lv,'def') + (boss?4:0), spd:statForLevel(m,lv,'spd'), reel:clone(fake.reel), hp:0, enemy, boss:!!boss, buff:1, guard:0, acted:false};
  unit.hp=unit.maxHp; return unit;
}
function log(msg, cls=''){battle.log.unshift(`<p class="${cls}">${msg}</p>`); battle.log=battle.log.slice(0,80);}
function renderBattle(){ if(!battle) return; el('battleTitle').textContent=`${battle.stage.name} / Turn ${battle.turn}`; el('turnLabel').textContent=battle.phase==='player'?'味方ターン':'敵ターン';
  el('enemyRow').innerHTML = battle.enemies.map(u=>renderBattleCard(u)).join('');
  el('playerRow').innerHTML = battle.players.map(u=>renderBattleCard(u)).join('');
  document.querySelectorAll('[data-target]').forEach(card=>card.onclick=()=>{ if(battle.phase==='player'){battle.targetId=card.dataset.target; renderBattle();} });
  const actor=getActor();
  el('activeName').textContent = actor?`${actor.name} Lv${actor.level}`:'待機中';
  el('activeElement').innerHTML = actor?`${ELEMENTS[actor.element].icon} ${ELEMENTS[actor.element].name}`:'-';
  el('targetLabel').textContent = battle.targetId ? '狙い指定中' : '自動ターゲット';
  renderReel(actor);
  el('battleLog').innerHTML=battle.log.join('');
  el('spinBtn').disabled = !actor || battle.phase!=='player' || !!spinTimer || battle.resolved;
  el('stopBtn').disabled = !spinTimer;
}
function renderBattleCard(u){ const hpPct=Math.max(0,Math.floor(u.hp/u.maxHp*100)); const targetable=u.enemy && u.hp>0; const active=getActor()?.uid===u.uid; return `<div class="card battleCard ${u.enemy?'enemy':''} ${u.hp<=0?'dead':''} ${active?'activeUnit':''} ${battle?.targetId===u.uid?'targeted':''} ${targetable?'targetable':''}" ${targetable?`data-target="${u.uid}"`:''} style="--aura:${aura(u.element)}"><div class="monsterIcon">${u.icon}</div><div class="cardName">${u.name}</div><div class="tags">${elementTag(u.element)}${rarityTag(u.rarity)}<span class="tag">Lv ${u.level}</span>${u.boss?'<span class="tag">BOSS</span>':''}</div><div class="hpbar"><i style="width:${hpPct}%"></i></div><div class="muted tiny">HP ${Math.max(0,u.hp)} / ${u.maxHp}</div><div class="stats"><div>ATK<br><b>${u.atk}</b></div><div>DEF<br><b>${u.def}</b></div><div>SPD<br><b>${u.spd}</b></div></div></div>`}
function renderReel(actor){ const box=el('reel'); if(!actor){box.innerHTML='<div class="reelSlot">-</div>'.repeat(6); return;} box.innerHTML=actor.reel.map((cid,i)=>`<div class="reelSlot ${i===reelIndex?'hot':''}">${COMMANDS[cid].name}</div>`).join('');}
function getActor(){ if(!battle || battle.phase!=='player') return null; return battle.players[battle.actorIndex] || null;}
function nextActor(){
  if(!battle) return;
  while(battle.actorIndex<battle.players.length && battle.players[battle.actorIndex].hp<=0) battle.actorIndex++;
  if(battle.actorIndex>=battle.players.length){ enemyTurn(); return; }
  reelIndex=0; battle.targetId = firstAlive(battle.enemies)?.uid || null;
}
function firstAlive(arr){return arr.find(u=>u.hp>0)}
function randomAlive(arr){const xs=arr.filter(u=>u.hp>0); return xs.length?rand(xs):null}
function startSpin(){const actor=getActor(); if(!actor||spinTimer) return; log(`${actor.name}のリールが回り始めた！`,'blueText'); spinTimer=setInterval(()=>{reelIndex=(reelIndex+1)%actor.reel.length; renderBattle();},90); renderBattle(); if(autoMode) setTimeout(stopSpin, 650+Math.random()*450);}
function stopSpin(){const actor=getActor(); if(!actor||!spinTimer) return; clearInterval(spinTimer); spinTimer=null; const cid=actor.reel[reelIndex]; const cmd=COMMANDS[cid]; log(`▶ ${actor.name}：${cmd.name}`,'goldText'); executeCommand(actor, cid, false); actor.acted=true; battle.actorIndex++; if(checkEnd()) return; setTimeout(()=>{nextActor(); renderBattle(); if(autoMode && battle?.phase==='player') setTimeout(startSpin,450);},450); renderBattle();}
function enemyTurn(){ if(!battle) return; battle.phase='enemy'; battle.actorIndex=0; renderBattle(); let enemies=battle.enemies.filter(u=>u.hp>0); let i=0; const step=()=>{ if(!battle) return; if(i>=enemies.length){ battle.turn++; battle.phase='player'; battle.actorIndex=0; battle.players.forEach(u=>{u.acted=false; u.guard=Math.max(0,u.guard-.2)}); battle.enemies.forEach(u=>u.guard=Math.max(0,u.guard-.2)); log(`Turn ${battle.turn} 開始`,'blueText'); nextActor(); renderBattle(); if(autoMode) setTimeout(startSpin,550); return; } const actor=enemies[i++]; const cid=rand(actor.reel); log(`敵 ${actor.name}：${COMMANDS[cid].name}`,'badText'); executeCommand(actor,cid,true); renderBattle(); if(checkEnd()) return; setTimeout(step,680);}; setTimeout(step,500);}
function executeCommand(actor,cid,isEnemy){ const cmd=COMMANDS[cid]; if(actor.hp<=0) return; if(cmd.type==='miss'){log(`${actor.name}は空振りした…`); return;} if(cmd.type==='buff'){actor.buff = Math.max(actor.buff, cmd.power); log(`${actor.name}は力をためた！ 次の攻撃アップ。`,'blueText'); return;} if(cmd.type==='guard'){actor.guard = Math.max(actor.guard, cmd.power); log(`${actor.name}は身を固めた！`,'blueText'); return;} if(cmd.type==='heal'){ const heal=Math.floor(actor.maxHp*cmd.power); actor.hp=clamp(actor.hp+heal,0,actor.maxHp); log(`${actor.name}は${heal}回復した。`,'goodText'); return;} const targets = isEnemy ? battle.players : battle.enemies; let target = isEnemy ? randomAlive(targets) : (battle.enemies.find(u=>u.uid===battle.targetId && u.hp>0) || randomAlive(targets)); if(!target) return; const mult=elementMult(cmd.element==='none'?actor.element:cmd.element, target.element); const base=Math.max(2, Math.floor((actor.atk*cmd.power*actor.buff) - target.def*0.55)); const dmg=Math.max(1, Math.floor(base * mult * (1-target.guard) * (0.9+Math.random()*0.22))); actor.buff=1; target.guard=0; target.hp=clamp(target.hp-dmg,0,target.maxHp); const eff=mult>1.1?' 効果抜群！':mult<.9?' いまひとつ…':''; log(`${actor.name}の${cmd.name}！ ${target.name}に${dmg}ダメージ。${eff}`, isEnemy?'badText':'goodText'); if(target.hp<=0) log(`${target.name}を倒した！`,'goldText'); }
function elementMult(a,d){ if(!a||a==='none') return 1; if(ADV[a]===d) return 1.35; if(ADV[d]===a) return .75; return 1;}
function checkEnd(){ if(!battle) return true; const win=battle.enemies.every(u=>u.hp<=0); const lose=battle.players.every(u=>u.hp<=0); if(win){resolveWin(); return true;} if(lose){resolveLose(); return true;} return false;}
function resolveWin(){ if(battle.resolved) return; battle.resolved=true; clearSpin(); log('勝利！カード化チャンスへ。','goldText'); state.wins++; state.gold += 20 + STAGES.indexOf(battle.stage)*8; const exp=battle.stage.exp; const before=teamCards().map(c=>({id:c.id, lv:levelForExp(c.exp)})); teamCards().forEach(c=>c.exp+=exp); const levelUps=teamCards().filter(c=>levelForExp(c.exp)>before.find(b=>b.id===c.id).lv); const evolveReady=teamCards().filter(canEvolve); const bossKilled=battle.enemies.find(u=>u.boss && u.hp<=0); if(bossKilled && !state.defeatedBosses.includes(bossKilled.mid)){ state.defeatedBosses.push(bossKilled.mid); const idx=STAGES.findIndex(s=>s.boss===bossKilled.mid); if(idx+1>=state.unlockedStage) state.unlockedStage=Math.min(STAGES.length, idx+2); }
  const cardReward=rollCardReward(); const upgrades=makeUpgradeOptions(); save(); renderAll(false); setTimeout(()=>showRewards({exp,levelUps,evolveReady,cardReward,upgrades,bossKilled}),650); }
function resolveLose(){ if(battle.resolved) return; battle.resolved=true; clearSpin(); log('敗北…拠点に戻ろう。','badText'); save(); setTimeout(()=>{toast('敗北しました'); endBattle();},900);}
function weightedRand(items){const total=items.reduce((a,x)=>a+x.weight,0); let r=Math.random()*total; for(const x of items){r-=x.weight; if(r<=0) return x;} return items[items.length-1];}
function rewardWeight(mid, defeatedSet){const m=MONSTERS[mid]; if(!m) return 0; let w={1:9,2:5,3:2.4,4:0.9,5:0.35}[m.rarity] || 1; if(defeatedSet.has(mid)) w*=2.2; if(mid===battle.stage.boss) w*=0.65; if(ownedByMid(mid)) w*=0.72; return w;}
function rollCardReward(){ const defeated=battle.enemies.map(u=>u.mid); const defeatedSet=new Set(defeated); const pool=Array.from(new Set([...(battle.stage.pool||[]), ...defeated])).filter(mid=>MONSTERS[mid]); const weighted=pool.map(mid=>({mid, weight:rewardWeight(mid, defeatedSet)})).filter(x=>x.weight>0); const picked=weightedRand(weighted); const mid=picked.mid; const m=MONSTERS[mid]; const bossCandidate=mid===battle.stage.boss; const baseChance=captureRate(m,bossCandidate); const boosted=(state.shop?.captureCharges||0)>0; const boost=boosted?Number(CONFIG.CAPTURE_BOOST_AMOUNT||0.15):0; const chance=clamp(baseChance+boost,0,0.95); if(boosted) state.shop.captureCharges=Math.max(0,state.shop.captureCharges-1); const success=Math.random()<chance; let card=null; state.seen=Array.from(new Set([...(state.seen||[]), ...defeated, mid])); if(success){ card=makeCard(mid); state.owned.push(card); if(state.team.length<TEAM_SIZE) state.team.push(card.id); } return {mid, success, chance:Math.round(chance*100), rarity:rarityLabel(m.rarity), bossCandidate, boosted};}
function upgradeFor(card, cid){ const m=MONSTERS[card.mid]; const lv=levelForExp(card.exp); const elem=ELEMENT_SKILL[m.element] || ['heavy','critical']; const elemBasic=elem[0] || 'heavy'; const elemStrong=elem[1] || elemBasic; const elemSpecial=elem[2] || elemStrong; if(cid==='miss') return 'attack'; if(cid==='attack') return lv>=4? (Math.random()<.5?'heavy':elemBasic) : 'heavy'; if(cid==='heavy') return lv>=7? elemStrong : elemBasic; if(cid===elemBasic && lv>=8) return elemStrong; if(cid===elemStrong && lv>=15) return elemSpecial; if(cid==='focus' && lv>=5) return Math.random()<.5?'heavy':elemBasic; if(cid==='guard' && lv>=6) return Math.random()<.5?'heal':'heavy'; return null;}
function makeUpgradeOptions(){ const opts=[]; const cards=teamCards(); for(let tries=0; tries<30 && opts.length<3; tries++){ const c=rand(cards); const idx=Math.floor(Math.random()*c.reel.length); const from=c.reel[idx]; const to=upgradeFor(c,from); if(!to || from===to) continue; const key=c.id+'-'+idx+'-'+to; if(opts.some(o=>o.key===key)) continue; opts.push({key, cardId:c.id, slot:idx, from, to}); } return opts;}
function showRewards({exp,levelUps,evolveReady,cardReward,upgrades,bossKilled}){ const m=MONSTERS[cardReward.mid]; const body=el('rewardBody'); body.classList.remove('evolutionModal'); body.innerHTML=`<h2>勝利報酬</h2><div class="rewardList"><div class="reward"><b>経験値 +${exp}</b><br><span class="muted">チーム全員が経験値を獲得しました。</span></div>${levelUps.length?`<div class="reward"><b>レベルアップ！</b><br>${levelUps.map(c=>`${MONSTERS[c.mid].name} Lv${levelForExp(c.exp)}`).join('<br>')}</div>`:''}${evolveReady.length?`<div class="reward"><b>進化可能！</b><br>${evolveReady.map(c=>`${MONSTERS[c.mid].name} → ${MONSTERS[MONSTERS[c.mid].evolvesTo].name}`).join('<br>')}<br><span class="muted">進化タブから進化できます。</span></div>`:''}${bossKilled?`<div class="reward"><b>ボス撃破！</b><br><span class="muted">${bossKilled.name}を倒しました。次のステージが解放された可能性があります。</span></div>`:''}<div class="reward"><b>カード化チャンス！</b><br><div style="font-size:34px;margin:6px 0">${m.icon}</div><span>${m.name}</span><br><span class="stars">${stars(m.rarity)} <b>${rarityLabel(m.rarity)}</b></span><br><span class="muted">${cardReward.bossCandidate?'ボス候補 / ':''}${cardReward.boosted?'捕獲ブースト+ / ':''}成功率 ${cardReward.chance}% → ${cardReward.success?'成功！カードを獲得しました。':'失敗…カードは逃げてしまった。'}</span></div></div><h3 style="margin-top:14px">コマンドリール強化</h3><p class="muted small">1つ選んで、チームのリールを強化できます。</p><div class="upgradeOptions">${upgrades.length?upgrades.map((o,i)=>renderUpgrade(o,i)).join(''):'<div class="reward muted">今回は強化候補が出ませんでした。</div>'}</div><div class="flex" style="margin-top:14px"><button class="secondary" id="skipRewardBtn">閉じる</button><button id="againBtn">同じステージへ</button></div>`; el('rewardModal').classList.remove('hidden'); document.querySelectorAll('[data-upgrade]').forEach(b=>b.onclick=()=>applyUpgrade(upgrades[Number(b.dataset.upgrade)])); el('skipRewardBtn').onclick=()=>{el('rewardModal').classList.add('hidden'); endBattle();}; el('againBtn').onclick=()=>{const sid=battle.stage.id; el('rewardModal').classList.add('hidden'); endBattle(false); startBattle(sid);};}
function renderUpgrade(o,i){ const c=cardById(o.cardId); return `<div class="upgrade"><div><b>${MONSTERS[c.mid].name}</b><small>${o.slot+1}枠目：${COMMANDS[o.from].name} → ${COMMANDS[o.to].name}</small></div><button data-upgrade="${i}">強化</button></div>`}
function applyUpgrade(o){ if(!o) return; const c=cardById(o.cardId); if(!c) return; c.reel[o.slot]=o.to; save(); toast(`${MONSTERS[c.mid].name}のリールを強化！`); el('rewardModal').classList.add('hidden'); endBattle(); renderAll(false);}
function endBattle(showStages=true){ clearSpin(); battle=null; el('battlePanel').classList.add('hidden'); if(showStages) el('stagePanel').classList.remove('hidden'); renderAll(false);}
function clearSpin(){ if(spinTimer){clearInterval(spinTimer); spinTimer=null;} }
function giveUp(){ if(!battle) return; endBattle(); toast('撤退しました');}
function toggleAuto(){ autoMode=!autoMode; el('autoBattleBtn').textContent=autoMode?'オート中':'オート'; if(autoMode && battle?.phase==='player' && !spinTimer) startSpin();}

el('saveBtn').onclick=()=>{save();toast('保存しました')};
el('resetBtn').onclick=()=>{if(confirm('セーブデータを削除して最初から始めますか？')){localStorage.removeItem(SAVE_KEY);load();endBattle();renderAll(false);toast('リセットしました')}};
el('autoTeamBtn').onclick=autoTeam;
el('spinBtn').onclick=startSpin; el('stopBtn').onclick=stopSpin; el('giveUpBtn').onclick=giveUp; el('autoBattleBtn').onclick=toggleAuto;
load(); renderTabs('home'); renderAll(false);
})();
