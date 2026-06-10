(() => {
'use strict';
window.RCC = window.RCC || {};
window.RCC.DATA_RAW = window.RCC.DATA_RAW || {};

window.RCC.DATA_RAW.ELEMENTS = {
  fire:{name:'火', color:'#ff7468', icon:'🔥'}, water:{name:'水', color:'#66c8ff', icon:'💧'}, wind:{name:'風', color:'#77e6a4', icon:'🍃'}, earth:{name:'土', color:'#d6a86a', icon:'🪨'}, light:{name:'光', color:'#ffe68a', icon:'✨'}, dark:{name:'闇', color:'#c49cff', icon:'🌙'}, none:{name:'無', color:'#ddd', icon:'⚔️'}
};
window.RCC.DATA_RAW.ADV = {fire:'wind', wind:'earth', earth:'water', water:'fire', light:'dark', dark:'light'};
})();
