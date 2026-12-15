/* Combine chapters without duplicating questions from the Poland-only mixed test. */
(() => {
  const modules=window.QUIZ_MODULES;
  const ids=['europe','poland-regions','poland-cities','geography-theory'];
  const all=ids.flatMap(id=>{
    const m=modules.find(x=>x.id===id);
    if(!m) throw Error('Missing quiz chapter: '+id);
    return (m.questions||m.countries).map(q=>({
      ...q,
      ...(id==='europe'?{id:'europe-'+q.id,mapId:q.id,category:'Państwa Europy'}:{}),
      sourceId:id
    }));
  });
  modules.push({id:'all-mixed',subject:'Geografia • wszystkie rozdziały',title:'Wielki test mieszany',description:all.length+' pytań: Europa, Polska i teoria',kind:'mixed',questions:all});
})();
