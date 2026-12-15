import assert from 'node:assert/strict';
globalThis.window={};
await import('../docs/modules/europe.js');
await import('../docs/modules/poland.js');
await import('../docs/modules/theory.js');
await import('../docs/modules/mixed.js');
await import('../docs/quiz-core.js');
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
    for(let i=0;i<30;i++){
      const options=pickChoices(m,q);
      assert.equal(options.length,6,q.name);
      assert.equal(new Set(options.map(c=>c.name)).size,6,q.name);
      assert.equal(new Set(options.map(c=>c.id)).size,6,q.name);
      assert.equal(options.filter(c=>c.id===q.id&&c.name===q.name).length,1,q.name);
    }
  }
  console.log(m.id+': '+all.length+' questions, question types, geometry when needed and six unique choices verified.');
}

const buttons=new Map();
let html='';
const root={set innerHTML(value){html=value;buttons.clear();},get innerHTML(){return html;},querySelectorAll(selector){
  if(selector==='[data-mode]') return [...html.matchAll(/data-m="([^"]+)" data-mode="([^"]+)"/g)].map(m=>{const b={dataset:{m:m[1],mode:m[2]}};buttons.set(m[1]+':'+m[2],b);return b;});
  if(selector==='[data-answer]') return [...html.matchAll(/data-answer="(\d+)"/g)].map(m=>{const b={dataset:{answer:m[1]}};buttons.set('answer:'+m[1],b);return b;});
  return [];
}};
globalThis.document={getElementById(id){if(id==='app')return root;if(!html.includes('id="'+id+'"'))return null;if(!buttons.has(id))buttons.set(id,{});return buttons.get(id);}};
globalThis.confirm=()=>true;
globalThis.localStorage={getItem:()=>null,setItem:()=>{}};
await import('../docs/app.js');
for (const [module,count] of [[theory,50],[allMixed,147]]) {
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
  assert.equal(texts,50);assert.equal(maps,module===theory?0:97);
  buttons.get('home').onclick();
}
console.log('Real UI smoke test: all 50 theory and 147 mixed questions, answers and completion.');
