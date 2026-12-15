import assert from 'node:assert/strict';
globalThis.window={};
await import('../docs/modules/europe.js');
await import('../docs/modules/poland.js');
await import('../docs/modules/theory.js');
await import('../docs/modules/mixed.js');
await import('../docs/quiz-core.js');
await import('../docs/profiles.js');
await import('../docs/subjects.js');
const {questions,pickChoices,sourceModule,hasMap}=window.QuizCore;
const [europe,regions,cities,mixed,theory,allMixed]=window.QUIZ_MODULES;
assert.equal(europe.id,'europe');
assert.equal(questions(europe).length,47);
assert.ok(!questions(europe).some(c=>c.name==='Cypr'));
assert.equal(regions.id,'poland-regions');
assert.equal(questions(regions).length,16);
assert.equal(regions.paths.length,16);
assert.equal(cities.id,'poland-cities');
assert.equal(questions(cities).length,34);
assert.equal(questions(cities).filter(q=>q.category==='Miasta na mapie').length,18);
assert.equal(questions(cities).filter(q=>q.category==='Siedziby władz').length,16);
assert.ok(questions(cities).some(q=>q.name==='Bydgoszcz i Toruń'));
assert.ok(questions(cities).some(q=>q.name==='Gorzów Wielkopolski i Zielona Góra'));
assert.equal(mixed.id,'poland-mixed');
assert.equal(questions(mixed).length,50);
assert.deepEqual(new Set(questions(mixed).map(q=>q.id)),new Set([...questions(regions),...questions(cities)].map(q=>q.id)));
assert.equal(theory.id,'geography-theory');
assert.equal(questions(theory).length,50);
assert.equal(new Set(questions(theory).map(q=>q.prompt)).size,50);
assert.ok(questions(theory).every(q=>q.prompt&&q.explanation&&[88,89,90].includes(q.sourcePage)&&q.wrongOptions.length===5&&!hasMap(theory,q)));
assert.equal(allMixed.id,'all-mixed');
assert.equal(questions(allMixed).length,147);
assert.equal(questions(allMixed).filter(q=>hasMap(allMixed,q)).length,97);
assert.equal(questions(allMixed).filter(q=>!hasMap(allMixed,q)).length,50);
let seed=123456789;
const originalRandom=Math.random;
Math.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
for (const m of window.QUIZ_MODULES) {
  const all=questions(m);
  assert.equal(new Set(all.map(q=>q.id)).size,all.length);
  for (const q of all) {
    if(hasMap(m,q)){
      const origin=sourceModule(m,q);
      assert.ok(q.point||origin.paths.some(p=>p.id===(q.mapId??q.id)),q.name);
      assert.ok(q.x>=0&&q.x<=origin.width&&q.y>=0&&q.y<=origin.height,q.name);
    }else{
      assert.ok(q.prompt&&q.explanation,q.id);
    }
    const positions=new Set();
    for(let i=0;i<120;i++){
      const options=pickChoices(m,q);
      assert.equal(options.length,6,q.name);
      assert.equal(new Set(options.map(c=>c.name)).size,6,q.name);
      assert.equal(new Set(options.map(c=>c.id)).size,6,q.name);
      assert.equal(options.filter(c=>c.id===q.id&&c.name===q.name).length,1,q.name);
      positions.add(options.findIndex(c=>c.id===q.id));
    }
    assert.equal(positions.size,6,'Correct answer can occur in A–F: '+q.name);
  }
  console.log(m.id+': '+all.length+' questions, question types, geometry when needed and six unique choices verified.');
}

const buttons=new Map();
let html='';
const root={set innerHTML(value){html=value;buttons.clear();},get innerHTML(){return html;},querySelectorAll(selector){
  if(selector==='[data-subject]') return [...html.matchAll(/data-subject="([^"]+)"/g)].map(m=>{const b={dataset:{subject:m[1]}};buttons.set('subject:'+m[1],b);return b;});
  if(selector==='[data-mode]') return [...html.matchAll(/data-m="([^"]+)" data-mode="([^"]+)"/g)].map(m=>{const b={dataset:{m:m[1],mode:m[2]}};buttons.set(m[1]+':'+m[2],b);return b;});
  if(selector==='[data-answer]') return [...html.matchAll(/data-answer="(\d+)"/g)].map(m=>{const b={dataset:{answer:m[1]}};buttons.set('answer:'+m[1],b);return b;});
  return [];
}};
globalThis.document={getElementById(id){if(id==='app')return root;if(!html.includes('id="'+id+'"'))return null;if(!buttons.has(id))buttons.set(id,{});return buttons.get(id);}};
globalThis.confirm=()=>true;
const memory=new Map();
globalThis.localStorage={getItem:k=>memory.get(k)||null,setItem:(k,v)=>memory.set(k,v)};
const P=window.SchoolQuizProfiles;
memory.set(P.LEGACY,JSON.stringify({europe:{attempts:{1:{right:2,wrong:1}},missed:[1],best:40,rounds:1}}));
const migrated=P.load(localStorage);
assert.equal(P.progress(migrated,'europe').attempts[1].right,2);
P.rename(migrated,'Pierwszy');
P.add(migrated,'Drugi');
assert.equal(P.totals(P.progress(migrated,'europe')).answered,0);
P.recordRound(P.progress(migrated,'europe'),{date:'2026-01-01T00:00:00Z',mode:'quick',correct:8,total:15,percent:53,streak:3});
assert.equal(P.progress(migrated,'europe').rounds,1);
assert.ok(P.save(localStorage,migrated));
const reloaded=P.load(localStorage);
assert.equal(P.active(reloaded).name,'Drugi');
assert.equal(P.progress(reloaded,'europe').history[0].correct,8);
assert.ok(P.select(reloaded,'p1'));
assert.equal(P.progress(reloaded,'europe').best,40);
assert.throws(()=>P.add(reloaded,'drugi'));
memory.clear();
await import('../docs/app.js');
assert.ok(html.includes('Wybierz przedmiot'));
assert.ok(html.includes('Matematyka')&&html.includes('Fizyka')&&html.includes('Chemia'));
assert.equal(window.SchoolQuizSubjects.primaryCount(window.QUIZ_MODULES),147);
buttons.get('subject:math').onclick();
assert.ok(html.includes('W przygotowaniu'));
assert.ok(!html.includes('data-mode='));
buttons.get('all-subjects').onclick();
buttons.get('subject:geography').onclick();
assert.ok(html.includes('Państwa Europy')&&html.includes('Wielki test mieszany'));
for (const module of window.QUIZ_MODULES) {
  const count=questions(module).length;
  buttons.get(module.id+':all').onclick();
  let texts=0,maps=0;
  for(let i=0;i<count;i++){
    assert.ok(html.includes('Pytanie '+(i+1)+' z '+count));
    const isMap=html.includes('id="map"');if(isMap){maps++;assert.ok(html.includes('<svg '));}else{texts++;assert.ok(html.includes('text-play'));}
    assert.equal([...buttons.keys()].filter(k=>k.startsWith('answer:')).length,6);
    buttons.get('answer:0').onclick();
    assert.ok(html.includes('class="choice correct"'));
    if(!isMap)assert.ok(html.includes('Podręcznik, str.'));
    buttons.get('next').onclick();
  }
  assert.ok(html.includes('Runda zakończona'));
  assert.equal(texts,questions(module).filter(q=>!hasMap(module,q)).length);
  assert.equal(maps,questions(module).filter(q=>hasMap(module,q)).length);
  buttons.get('home').onclick();
}
buttons.get('all-subjects').onclick();
const first=P.load(localStorage);
assert.equal(P.progress(first,'all-mixed').rounds,1);
assert.equal(P.progress(first,'all-mixed').history[0].total,147);
buttons.get('rename-player').onclick();
assert.ok(html.includes('Zmień imię gracza'));
assert.ok(html.includes('value="Gracz 1"'));
document.getElementById('rename-name').value='  ';
buttons.get('rename-form').onsubmit({preventDefault(){}});
assert.equal(P.active(P.load(localStorage)).name,'Gracz 1');
assert.ok(document.getElementById('rename-message').textContent);
document.getElementById('rename-name').value='Czarek test';
buttons.get('rename-form').onsubmit({preventDefault(){}});
assert.equal(P.active(P.load(localStorage)).name,'Czarek test');
assert.equal(P.active(P.load(localStorage)).id,'p1');
assert.deepEqual(P.progress(P.load(localStorage),'all-mixed'),P.progress(first,'all-mixed'));
assert.ok(html.includes('Czarek test'));
buttons.get('rename-player').onclick();
document.getElementById('rename-name').value='Nie zapisuj';
buttons.get('rename-cancel').onclick();
assert.equal(P.active(P.load(localStorage)).name,'Czarek test');
buttons.get('manage-profiles').onclick();
document.getElementById('profile-name').value='Testowy gracz';
buttons.get('profile-add').onclick();
buttons.get('home').onclick();
assert.ok(html.includes('Testowy gracz'));
assert.equal(P.totals(P.progress(P.load(localStorage),'all-mixed')).answered,0);
buttons.get('profile-select').onchange({target:{value:'p1'}});
assert.equal(P.progress(P.load(localStorage),'all-mixed').rounds,1);
buttons.get('profile-stats').onclick();
assert.ok(html.includes('Wyniki według rozdziałów'));
assert.ok(html.includes('Ostatnie rundy'));
Math.random=originalRandom;
console.log('Passed: direct rename, validation, cancel, preservation of statistics, profiles, migration, all rounds and randomization.');
