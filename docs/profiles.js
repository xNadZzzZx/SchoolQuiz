/* Local player profiles. No network or accounts. */
(() => {
  'use strict';
  const KEY='schoolquiz.profiles.v2', LEGACY='schoolquiz.progress.v1';
  const grades=[3,7];
  const isObject=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
  // Keep the old storage key and all player/module IDs. Missing grades
  // belong to the previous, grade-7-only edition.
  function ensureGrades(data){
    if(!isObject(data.lastByGrade))data.lastByGrade={};
    for(const p of data.players)if(!grades.includes(p.grade))p.grade=7;
    for(const grade of grades){
      let first=data.players.find(p=>p.grade===grade);
      if(!first){
        const n=data.nextId++;
        let num=n;
        while(data.players.some(p=>p.name.toLocaleLowerCase('pl')==='gracz '+num))num++;
        first={id:'p'+n,name:'Gracz '+num,grade,progress:{}};
        data.players.push(first);
      }
      if(!data.players.some(p=>p.grade===grade&&p.id===data.lastByGrade[grade])){
        data.lastByGrade[grade]=first.id;
      }
    }
    select(data,data.activeId);
    return data;
  }
  function load(storage){
    try{
      const data=JSON.parse(storage.getItem(KEY)||'null');
      if(isObject(data)&&Array.isArray(data.players)&&data.players.length&&data.players.every(p=>isObject(p)&&typeof p.id==='string'&&typeof p.name==='string'&&isObject(p.progress))){
        if(!data.players.some(p=>p.id===data.activeId))data.activeId=data.players[0].id;
        data.nextId=Math.max(Number(data.nextId)||2,...data.players.map(p=>(Number(p.id.slice(1))||0)+1));
        return ensureGrades(data);
      }
    }catch(_){}
    let legacy={};try{const p=JSON.parse(storage.getItem(LEGACY)||'{}');if(isObject(p))legacy=p;}catch(_){}
    return ensureGrades({activeId:'p1',nextId:2,players:[{id:'p1',name:'Gracz 1',grade:7,progress:legacy}]});
  }
  function save(storage,data){try{storage.setItem(KEY,JSON.stringify(data));return true;}catch(_){return false;}}
  function active(data){return data.players.find(p=>p.id===data.activeId)||data.players[0];}
  function validName(data,value,except){
    const name=String(value||'').trim();
    if(!name||name.length>32)throw Error('Podaj nazwę gracza (od 1 do 32 znaków).');
    if(data.players.some(p=>p.id!==except&&p.name.toLocaleLowerCase('pl')===name.toLocaleLowerCase('pl')))throw Error('Gracz o tej nazwie już istnieje.');
    return name;
  }
  function add(data,value,grade=active(data).grade){
    if(!grades.includes(grade))throw Error('Wybierz klasę.');
    const name=validName(data,value),id='p'+data.nextId++;
    data.players.push({id,name,grade,progress:{}});select(data,id);return active(data);
  }
  function rename(data,value){const p=active(data);p.name=validName(data,value,p.id);return p;}
  function select(data,id){
    const p=data.players.find(p=>p.id===id);
    if(!p)return false;
    data.activeId=id;
    data.lastByGrade[p.grade]=id;
    return true;
  }
  function forGrade(data,grade){
    return data.players.find(p=>p.id===data.lastByGrade[grade]&&p.grade===grade);
  }
  function progress(data,moduleId,create=true){
    const p=active(data).progress;
    // A read-only view must not add unplayed topics to a saved profile.
    const entry=isObject(p[moduleId])?p[moduleId]:{};
    if(create)p[moduleId]=entry;
    const m=create?entry:{...entry};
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
  window.SchoolQuizProfiles={KEY,LEGACY,grades,forGrade,load,save,active,add,rename,select,progress,totals,recordRound};
})();
