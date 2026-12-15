import assert from 'node:assert/strict';
globalThis.window={};
await import('../docs/modules/europe.js');
await import('../docs/modules/poland.js');
await import('../docs/quiz-core.js');
const {questions,pickChoices}=window.QuizCore;
const [europe,regions,cities,mixed]=window.QUIZ_MODULES;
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
for (const m of window.QUIZ_MODULES) {
  const all=questions(m);
  assert.equal(new Set(all.map(q=>q.id)).size,all.length);
  for (const q of all) {
    assert.ok(q.point||m.paths.some(p=>p.id===(q.mapId??q.id)),q.name);
    assert.ok(q.x>=0&&q.x<=m.width&&q.y>=0&&q.y<=m.height,q.name);
    for(let i=0;i<30;i++){
      const options=pickChoices(m,q);
      assert.equal(options.length,6,q.name);
      assert.equal(new Set(options.map(c=>c.name)).size,6,q.name);
      assert.equal(new Set(options.map(c=>c.id)).size,6,q.name);
      assert.equal(options.filter(c=>c.id===q.id&&c.name===q.name).length,1,q.name);
    }
  }
  console.log(m.id+': '+all.length+' questions, geometry and six unique choices verified.');
}
