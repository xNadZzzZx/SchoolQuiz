/* Local player profiles. No network or accounts. */
(() => {
  'use strict';
  const KEY='schoolquiz.profiles.v2', LEGACY='schoolquiz.progress.v1';
  const isObject=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
  function load(storage){
    try{
      const data=JSON.parse(storage.getItem(KEY)||'null');
      if(isObject(data)&&Array.isArray(data.players)&&data.players.length&&data.players.every(p=>isObject(p)&&typeof p.id==='string'&&typeof p.name==='string'&&isObject(p.progress))){
        if(!data.players.some(p=>p.id===data.activeId))data.activeId=data.players[0].id;
        data.nextId=Math.max(Number(data.nextId)||2,...data.players.map(p=>(Number(p.id.slice(1))||0)+1));
        return data;
      }
    }catch(_){}
    let legacy={};try{const p=JSON.parse(storage.getItem(LEGACY)||'{}');if(isObject(p))legacy=p;}catch(_){}
    return {activeId:'p1',nextId:2,players:[{id:'p1',name:'Gracz 1',progress:legacy}]};
  }
  function save(storage,data){try{storage.setItem(KEY,JSON.stringify(data));return true;}catch(_){return false;}}
  function active(data){return data.players.find(p=>p.id===data.activeId)||data.players[0];}
  function validName(data,value,except){
    const name=String(value||'').trim();
    if(!name||name.length>32)throw Error('Podaj nazwę gracza (od 1 do 32 znaków).');
    if(data.players.some(p=>p.id!==except&&p.name.toLocaleLowerCase('pl')===name.toLocaleLowerCase('pl')))throw Error('Gracz o tej nazwie już istnieje.');
    return name;
  }
  function add(data,value){
    const name=validName(data,value),id='p'+data.nextId++;
    data.players.push({id,name,progress:{}});data.activeId=id;return active(data);
  }
  function rename(data,value){const p=active(data);p.name=validName(data,value,p.id);return p;}
  function select(data,id){if(!data.players.some(p=>p.id===id))return false;data.activeId=id;return true;}
  function progress(data,moduleId){
    const p=active(data).progress;
    if(!isObject(p[moduleId]))p[moduleId]={};
    const m=p[moduleId];
    if(!isObject(m.attempts))m.attempts={};
    if(!Array.isArray(m.missed))m.missed=[];
    if(!Array.isArray(m.history))m.history=[];
    m.best=Number(m.best)||0;m.rounds=Number(m.rounds)||0;m.bestStreak=Number(m.bestStreak)||0;
    return m;
  }
  function totals(p){
    let right=0,wrong=0;
    for(const a of Object.values(p.attempts||{})){right+=Number(a.right)||0;wrong+=Number(a.wrong)||0;}
    return {right,wrong,answered:right+wrong,accuracy:right+wrong?Math.round(right*100/(right+wrong)):null};
  }
  function recordRound(p,round){
    p.best=Math.max(p.best,round.percent);p.rounds++;p.bestStreak=Math.max(p.bestStreak,round.streak);
    p.history.unshift(round);p.history=p.history.slice(0,100);
    // Keep details for ten recent rounds per chapter, summaries for one hundred.
    p.history.slice(10).forEach(r=>{delete r.mistakes;});
  }
  window.SchoolQuizProfiles={KEY,LEGACY,load,save,active,add,rename,select,progress,totals,recordRound};
})();
