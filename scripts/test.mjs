import assert from 'node:assert/strict';
globalThis.window={};
await import('../docs/modules/europe.js');
await import('../docs/modules/poland.js');
await import('../docs/modules/theory.js');
await import('../docs/modules/mixed.js');
await import('../docs/modules/math3.js');
await import('../docs/math-pictures.js');
await import('../docs/modules/population.js');
await import('../docs/population-figures.js');
await import('../docs/modules/heart.js');
await import('../docs/heart-figures.js');
await import('../docs/modules/blood.js');
await import('../docs/blood-figures.js');
await import('../docs/modules/circulation.js');
await import('../docs/circulation-figures.js');
await import('../docs/modules/health.js');
await import('../docs/health-figures.js');
await import('../docs/modules/defence.js');
await import('../docs/defence-figures.js');
await import('../docs/quiz-core.js');
await import('../docs/profiles.js');
await import('../docs/subjects.js');
const {questions,pickChoices,sourceModule,hasMap}=window.QuizCore;
const grade7=window.SchoolQuizSubjects.forGrade(window.QUIZ_MODULES,7);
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
  if(selector==='[data-topic]') return [...html.matchAll(/data-topic="([^"]+)"/g)].map(m=>{const b={dataset:{topic:m[1]}};buttons.set('topic:'+m[1],b);return b;});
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
await import('../docs/modules/review.js');
await import('../docs/review.js');
await import('../docs/app.js');
assert.ok(html.includes('Wybierz przedmiot'));
assert.ok(html.includes('Matematyka')&&html.includes('Fizyka')&&html.includes('Chemia'));
assert.equal(window.SchoolQuizSubjects.primaryCount(grade7),947);
buttons.get('subject:math').onclick();
assert.ok(html.includes('W przygotowaniu'));
assert.ok(!html.includes('data-mode='));
buttons.get('all-subjects').onclick();
buttons.get('subject:geography').onclick();
const registry=window.SchoolQuizSubjects;
const topicId='geography-europe-poland-administration';
assert.equal(registry.topicsFor(window.QUIZ_MODULES,'geography').length,2);
const geography1=registry.topicModules(grade7,topicId);
assert.deepEqual(geography1,[europe,regions,cities,mixed,theory,allMixed]);
assert.equal(registry.topicModules(window.QUIZ_MODULES,topicId).length,6);
assert.equal(registry.primaryCount(registry.topicModules(window.QUIZ_MODULES,topicId)),147);
assert.equal(registry.sourceOf(europe).pages,'89');
assert.equal(registry.sourceOf(regions).pages,'90');
assert.equal(registry.sourceOf(theory,{sourcePage:88}).pages,88);
assert.equal(registry.sourceOf(theory).book,'Planeta Nowa 7');
assert.equal(registry.topicsFor([{id:'future-math',subjectId:'math'}],'math')[0].id,'math-unassigned');
assert.ok(html.includes('Mapa polityczna Europy i podział administracyjny Polski'));
assert.ok(html.includes('Planeta Nowa 7')&&html.includes('88–90')&&html.includes('Nowa Era'));
assert.ok(!html.includes('data-mode='));
buttons.get('topic:'+topicId).onclick();
assert.ok(html.includes('Państwa Europy')&&html.includes('Wielki test mieszany'));
assert.ok(html.includes('Podręcznik, str. 89 · Planeta Nowa 7'));
buttons.get('all-topics').onclick();
assert.ok(buttons.get('topic:'+topicId));
buttons.get('topic:'+topicId).onclick();
for (const module of geography1) {
  const count=questions(module).length;
  buttons.get(module.id+':all').onclick();
  let texts=0,maps=0,firstWrong=null;
  for(let i=0;i<count;i++){
    assert.ok(html.includes('Pytanie '+(i+1)+' z '+count));
    const isMap=html.includes('id="map"');if(isMap){maps++;assert.ok(html.includes('<svg '));}else{texts++;assert.ok(html.includes('text-play'));}
    assert.equal([...buttons.keys()].filter(k=>k.startsWith('answer:')).length,6);
    const options=[...html.matchAll(/data-answer="(\d+)" class="choice"[^>]*><span class="letter">([A-F])<\/span><span>(.*?)<\/span><\/button>/g)];
    assert.equal(options.length,6);
    buttons.get('answer:0').onclick();
    assert.ok(html.includes('class="choice correct"'));
    const wrong=html.match(/data-answer="(\d+)" class="choice wrong"[^>]*><span class="letter">([A-F])<\/span><span>(.*?)<\/span>/);
    const right=html.match(/data-answer="(\d+)" class="choice correct"[^>]*><span class="letter">([A-F])<\/span><span>(.*?)<\/span>/);
    if(wrong&&!firstWrong)firstWrong={number:i+1,chosenLetter:wrong[2],chosen:wrong[3],correctLetter:right[2],correct:right[3],isMap};
    if(!isMap)assert.ok(html.includes('Podręcznik, str.'));
    buttons.get('next').onclick();
  }
  assert.ok(html.includes('Runda zakończona'));
  assert.equal(texts,questions(module).filter(q=>!hasMap(module,q)).length);
  assert.equal(maps,questions(module).filter(q=>hasMap(module,q)).length);
  assert.ok(firstWrong);
  const stored=P.progress(P.load(localStorage),module.id).history[0];
  const errors=stored.mistakes;
  assert.equal(errors.length,count-stored.correct);
  assert.equal(errors[0].number,firstWrong.number);
  assert.equal(errors[0].chosenLetter,firstWrong.chosenLetter);
  assert.equal(errors[0].correctLetter,firstWrong.correctLetter);
  assert.ok(errors.every(x=>x.chosen!==x.correct));
  buttons.get('tab-errors').onclick();
  assert.ok(html.includes('Twoja odpowiedź')&&html.includes('Poprawna odpowiedź'));
  assert.ok(html.includes(firstWrong.chosenLetter+'. '+firstWrong.chosen));
  assert.ok(html.includes(firstWrong.correctLetter+'. '+firstWrong.correct));
  if(firstWrong.isMap)assert.ok(html.includes('review-map'));
  buttons.get('tab-summary').onclick();
  assert.equal(P.progress(P.load(localStorage),module.id).rounds,1);
  buttons.get('home').onclick();
  assert.ok(html.includes('Mapa polityczna Europy i podział administracyjny Polski')&&html.includes('data-mode='));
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
document.getElementById('rename-name').value='Profil testowy';
buttons.get('rename-form').onsubmit({preventDefault(){}});
assert.equal(P.active(P.load(localStorage)).name,'Profil testowy');
assert.equal(P.active(P.load(localStorage)).id,'p1');
assert.deepEqual(P.progress(P.load(localStorage),'all-mixed'),P.progress(first,'all-mixed'));
assert.ok(html.includes('Profil testowy'));
buttons.get('rename-player').onclick();
document.getElementById('rename-name').value='Nie zapisuj';
buttons.get('rename-cancel').onclick();
assert.equal(P.active(P.load(localStorage)).name,'Profil testowy');
buttons.get('manage-profiles').onclick();
document.getElementById('profile-name').value='Testowy gracz';
buttons.get('profile-add').onclick();
assert.ok(html.includes('Testowy gracz'));
assert.equal(P.totals(P.progress(P.load(localStorage),'all-mixed')).answered,0);
buttons.get('profile-select').onchange({target:{value:'p1'}});
assert.equal(P.progress(P.load(localStorage),'all-mixed').rounds,1);
buttons.get('profile-stats').onclick();
assert.ok(html.includes('Wyniki według rozdziałów'));
assert.ok(html.includes('Ostatnie rundy'));
assert.ok(buttons.get('history-review-0')||document.getElementById('history-review-0'));
document.getElementById('history-review-0').onclick();
assert.ok(html.includes('Historia gracza')&&html.includes('Twoja odpowiedź'));
buttons.get('history-back').onclick();
assert.ok(html.includes('Ostatnie rundy'));

console.log('Passed: textbook topic hierarchy, references and navigation; all previous rounds, profiles, reviews and statistics preserved.');

// Preserve complete v2 profiles when grading is introduced.
const oldPlayers=[{id:'p1',name:'A',progress:{europe:{best:76,missed:[5]}}},
  {id:'p8',name:'B',progress:{'poland-regions':{history:[{correct:12}]}}}];
const migratedV2=P.load({getItem:key=>key===P.KEY?JSON.stringify({activeId:'p8',players:oldPlayers}):null});
assert.equal(P.active(migratedV2).id,'p8');
assert.deepEqual(migratedV2.players.filter(p=>p.grade===7),oldPlayers.map(p=>({...p,grade:7})));
assert.deepEqual(P.forGrade(migratedV2,3).progress,{});
assert.equal(P.forGrade(migratedV2,7).id,'p8');
assert.equal(P.add(migratedV2,'C',3).grade,3);
P.select(migratedV2,'p1');
assert.equal(P.forGrade(migratedV2,3).name,'C');
assert.throws(()=>P.add(migratedV2,'D',4));
assert.equal(P.save(undefined,P.load(undefined)),false);

const math=registry.forGrade(window.QUIZ_MODULES,3);
const units=math.filter(m=>!m.isAggregate),review=math.find(m=>m.id==='math3-mix');
const bank=units.flatMap(m=>m.questions);
assert.equal(units.length,12);
assert.equal(grade7.length,55);
assert.equal(registry.primaryCount(math),240);
assert.equal(registry.primaryCount(window.QUIZ_MODULES),1187);
assert.deepEqual(registry.chapters(math,'math'),math);
assert.equal(registry.topicsFor(grade7,'math').length,0);
assert.equal(new Set(bank.map(q=>JSON.stringify([q.prompt,q.draw]))).size,240);
assert.deepEqual(new Set(bank.map(q=>q.id)),new Set(review.questions.map(q=>q.id)));
assert.deepEqual([...new Set(bank.map(q=>q.sourcePage))].sort((a,b)=>a-b),Array.from({length:41},(_,i)=>53+i));
assert.equal(bank.filter(q=>q.draw).length,63);
for (const m of units) {
  assert.equal(questions(m).length,20);
  assert.equal(window.QuizCore.round(m,'quick').length,5);
  for (const q of m.questions) {
    assert.equal(registry.sourceOf(m,q).pages,q.sourcePage);
    assert.ok(!hasMap(m,q)&&q.prompt&&q.explanation);
    if(!q.draw)continue;
    const svg=window.MathPicture(q.draw);
    assert.ok(svg.includes('<svg ')&&svg.includes('aria-label=')&&svg.includes('</svg>'));
    assert.doesNotMatch(svg,/undefined|NaN|Infinity|<script/);
    const [kind,a,b,c]=q.draw;
    if(kind==='cash'||kind==='places')assert.equal(parseInt(q.name),a*100+b*10+c);
    if(kind==='axis')assert.equal(parseInt(q.name),a+b*c);
    if(kind==='flags')assert.equal(parseInt(q.name),10*(a-1));
    if(kind==='ruler')assert.equal(parseInt(q.name),b-a);
    if(kind==='clock')assert.equal(q.name,String(a).padStart(2,'0')+':'+String(b).padStart(2,'0'));
    if(kind==='thermo')assert.equal(parseInt(q.name.replace('−','-')),b==null?a:Math.abs(a-b));
    if(kind==='grid')assert.equal(parseInt(q.name),(2*a+2*b)*5/10);
    if(kind==='balance')assert.equal(parseInt(q.name),a?100-5:50+20+10+5);
  }
}
assert.deepEqual(questions(units.find(m=>m.id==='math3-arithmetic')).map(q=>Number(q.name)),
  [7+3*9,75-8*4,5*6+7*3,20+56/8,90-21/7,45/9-24/8,600+300,200+800,700-500,
    2*500,800/4,100/5,1000/5,720/8,280/7,45*10,8*100,30*5-5*30,3*300,400/2]);
for (const [mode,n] of [['quick',1],['all',2]]) {
  for(let i=0;i<30;i++){
    const deck=window.QuizCore.round(review,mode);
    assert.equal(deck.length,12*n);
    assert.equal(new Set(deck.map(q=>q.id)).size,deck.length);
    for(const unit of units)assert.equal(deck.filter(q=>sourceModule(review,q)===unit).length,n);
  }
}
assert.equal(window.QuizCore.round(europe,'quick').length,15);

// Exercise the actual grade switch, topics, diagrams, persisted reviews and retries.
const click=key=>{assert.ok(buttons.get(key)?.onclick,key);buttons.get(key).onclick();};
click('home');
const grade7Before=P.active(P.load(localStorage));
click('grade-3');
const grade3Id=P.active(P.load(localStorage)).id;
assert.equal(root.className,'grade-3');
assert.ok(html.includes('12 tematów · 240 pytań')&&!html.includes('Geografia'));
assert.ok(!html.includes('value="p1"'));
click('subject:math');
assert.equal([...buttons.keys()].filter(k=>k.startsWith('topic:')).length,13);
let drawings=0;
for(const m of math){
  click('topic:'+m.topicId);
  click(m.id+':quick');
  assert.ok(html.includes('Pytanie 1 z '+(m.isAggregate?12:5)));
  click('back');
  click(m.id+':all');
  const count=m.isAggregate?24:20;
  for(let k=1;k<=count;k++){
    assert.ok(html.includes('Pytanie '+k+' z '+count));
    assert.ok(!html.includes('source-note')&&!html.includes('id="map"'));
    if(!m.isAggregate&&html.includes('class="diagram"'))drawings++;
    click('answer:0');
    assert.match(html,/Zeszyt ćwiczeń, str\. \d+ · Matematyka · klasa 3/);
    assert.ok(html.includes('class="explanation"')&&html.includes('class="choice correct"'));
    click('next');
  }
  assert.ok(html.includes('Runda zakończona'));
  const r=P.progress(P.load(localStorage),m.id);
  const errors=r.history[0].mistakes;
  assert.equal(errors.length,count-r.history[0].correct);
  assert.ok(errors.length>0&&errors.every(x=>x.chosenLetter==='A'&&x.correctLetter!=='A'&&x.correct!==x.chosen));
  assert.deepEqual(new Set(r.missed),new Set(errors.map(x=>x.qId)));
  click('tab-errors');
  assert.ok(html.includes('Twoja odpowiedź')&&html.includes('Poprawna odpowiedź'));
  const expectedPictures=errors.filter(x=>questions(m).find(q=>q.id===x.qId).draw).length;
  assert.equal((html.match(/class="diagram"/g)||[]).length,expectedPictures);
  click('repeat');
  assert.ok(html.includes('Pytanie 1 z '+errors.length));
  click('back');
  click(m.id+':missed');
  assert.ok(html.includes('Pytanie 1 z '+errors.length));
  click('back');
  click('all-topics');
}
assert.equal(drawings,63);
click('all-subjects');
click('profile-stats');
assert.ok(!html.includes('Państwa Europy')&&html.includes('Zegary i upływ czasu'));
click('history-review-0');
assert.ok(html.includes('Zeszyt ćwiczeń, str.')&&html.includes('Twoja odpowiedź'));
click('history-back');
click('home');
const mathBefore=P.active(P.load(localStorage));
assert.equal(mathBefore.grade,3);
assert.equal(mathBefore.id,grade3Id);
assert.ok(!('europe' in mathBefore.progress));
click('grade-7');
assert.equal(root.className,'grade-7');
assert.deepEqual(P.active(P.load(localStorage)),grade7Before);
click('profile-stats');
assert.ok(html.includes('Państwa Europy')&&!html.includes('Zegary i upływ czasu'));
click('home');
click('grade-3');
assert.deepEqual(P.active(P.load(localStorage)),mathBefore);

console.log('Passed: 240 maths questions, 63 diagrams, pages 53–93, balanced reviews, grade selection, history isolation and legacy migration.');

// Geography, textbook topic 2. Verify membership, the lesson data and the two
// ways to answer. Neither recalling nor revealing counts as an attempt.
const popTopic='geography-population-change';
const popModules=registry.topicModules(grade7,popTopic);
const popParts=popModules.filter(m=>!m.isAggregate);
const popTest=popModules.find(m=>m.id==='pop-mix');
const popBank=popParts.flatMap(m=>questions(m));
assert.equal(popParts.length,5);
assert.ok(popParts.every(m=>m.questions.length===20&&registry.subjectOf(m)==='geography'));
assert.equal(registry.primaryCount(popModules),100);
assert.equal(new Set(popBank.map(q=>q.prompt)).size,100);
assert.deepEqual(new Set(popBank.map(q=>q.id)),new Set(popTest.questions.map(q=>q.id)));
assert.equal(window.QuizCore.round(popTest,'all').length,100);
assert.equal(popBank.filter(q=>q.popFigure).length,27);
assert.deepEqual([...new Set(popBank.map(q=>q.sourcePage))].sort(),[91,92,93,94]);
for(const q of popTest.questions){
  const origin=sourceModule(popTest,q);
  assert.ok(popParts.includes(origin)&&questions(origin).some(x=>x.id===q.id&&x.name===q.name));
  assert.equal(registry.sourceOf(origin,q).book,'Planeta Nowa 7');
  assert.equal(registry.sourceOf(origin,q).pages,q.sourcePage);
  assert.ok(q.explanation&&q.prompt&&q.name&&q.wrongOptions.every(x=>x.trim()));
  if(q.popFigure){
    const pic=window.PopulationFigure(q.popFigure);
    assert.ok(pic.includes('<figure')&&pic.includes('</figure>'));
    assert.ok(pic.includes('<table>')||pic.includes('role="img"'));
    assert.doesNotMatch(pic,/NaN|undefined|<script|Infinity/);
  }
}
for(let trial=0;trial<100;trial++){
  const sample=window.QuizCore.round(popTest,'quick');
  assert.equal(new Set(sample.map(q=>q.id)).size,20);
  for(const m of popParts)assert.equal(sample.filter(q=>q.sourceId===m.id).length,4);
}
const polishNumber=q=>Number(q.name.replace('−','-').replace(',','.').replaceAll(' ','').replace('‰',''));
const calcAnswer=id=>polishNumber(popBank.find(q=>q.id==='pop-calc-'+id));
const rawPN=272451-409036,rawRate=rawPN*1000/37636510;
assert.equal(calcAnswer('poland-pn'),rawPN);
assert.equal(calcAnswer('poland-rate'),Number(rawRate.toFixed(1)));
assert.equal(calcAnswer('birthrate'),Number((272451*1000/37636510).toFixed(1)));
assert.equal(calcAnswer('people'),386-429);
assert.equal(calcAnswer('rate'),(620-470)/50);
assert.equal(calcAnswer('town'),(160-260)/20);
assert.equal(calcAnswer('two-rates'),Number((9.5-11.2).toFixed(1)));
assert.equal(calcAnswer('births'),215-35);
assert.equal(calcAnswer('deaths'),740-65);
assert.equal(calcAnswer('reverse'),8*4);
assert.equal(calcAnswer('population'),90*1000/3);
assert.equal(calcAnswer('read-row'),(290-320)/30);
assert.equal(calcAnswer('target'),108+12*2);

click('grade-7');
assert.ok(html.includes('247 pytań'));
click('subject:geography');
assert.ok(html.includes('Zmiany liczby ludności')&&html.includes('Strony 91–94')&&html.includes('Strony 88–90'));
click('topic:'+popTopic);
assert.ok(html.includes('Próbny sprawdzian')&&html.includes('100 pytań')&&buttons.has('pop-recall'));
assert.equal(Object.keys(P.active(P.load(localStorage)).progress).filter(id=>id.startsWith('pop-')).length,0);
const eHTML=v=>v.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const playPopulation=(...args)=>playLesson(popBank,'popFigure',...args);
function playLesson(lesson,picture,count,recall,miss){
  const visited=new Set();
  for(let i=0;i<count;i++){
    assert.ok(html.includes('Pytanie '+(i+1)+' z '+count));
    const q=lesson.find(q=>html.includes('<h1>'+eHTML(q.prompt)+'</h1>'));
    assert.ok(q&&!visited.has(q.id));
    visited.add(q.id);
    assert.equal(html.includes('class="pop-figure"'),(picture==='any'?Object.keys(q).some(k=>k.endsWith('Figure')&&q[k]):!!q[picture]));
    if(recall){
      assert.ok(!buttons.has('answer:0')&&!buttons.has('next'));
      assert.ok(!html.includes('class="explanation"'));
      click('show-options');
    }
    const choices=[...html.matchAll(/class="letter">[A-F]<\/span><span>(.*?)<\/span><\/button>/g)].map(x=>x[1]);
    assert.equal(choices.length,6,q.id);
    const correct=choices.indexOf(eHTML(q.name));
    assert.notEqual(correct,-1,q.id);
    click('answer:'+(miss?(correct+1)%6:correct));
    assert.ok(html.includes(eHTML(q.explanation))&&html.includes(q.reference?'Uzupełnienie · '+q.reference:'Podręcznik, str. '+q.sourcePage));
    assert.equal(html.includes('class="choice wrong"'),miss);
    click('next');
  }
  assert.ok(html.includes('Runda zakończona'));
  return visited;
}
for(const m of popParts){
  click(m.id+':all');
  const played=playPopulation(20,false,true);
  assert.deepEqual(played,new Set(questions(m).map(q=>q.id)));
  click('tab-errors');
  assert.equal((html.match(/class="pop-figure"/g)||[]).length,questions(m).filter(q=>q.popFigure).length);
  assert.equal(P.progress(P.load(localStorage),m.id).missed.length,20);
  click('repeat');
  assert.deepEqual(playPopulation(20,false,false),played);
  assert.equal(P.progress(P.load(localStorage),m.id).missed.length,0);
  click('home');
}
buttons.get('pop-recall').onchange({target:{checked:true}});
click('pop-mix:quick');
assert.equal(P.active(P.load(localStorage)).populationRecall,true);
assert.equal(P.totals(P.progress(P.load(localStorage),'pop-mix')).answered,0);
const mock=playPopulation(20,true,true);
click('home');
assert.ok(html.includes('id="pop-recall" checked'));
click('pop-mix:missed');
assert.deepEqual(playPopulation(20,true,false),mock);
click('home');
buttons.get('pop-recall').onchange({target:{checked:false}});
click('pop-mix:all');
assert.equal(playPopulation(100,false,false).size,100);
const completed=P.active(P.load(localStorage));
assert.equal(completed.progress['pop-mix'].history[0].correct,100);
assert.deepEqual(completed.progress['all-mixed'],grade7Before.progress['all-mixed']);
click('home');
click('all-subjects');
click('grade-3');
assert.deepEqual(P.active(P.load(localStorage)),mathBefore);
assert.ok(!html.includes('Zmiany liczby ludności'));
Math.random=originalRandom;
console.log('Passed: 100 population questions, 27 visual exercises, recalculated examples, recall mode, retries, 20/100-question tests and profile isolation.');

// Biology. Check the five sets and the diagram-based walkthrough independently.
{
const heartTopic='biology-heart';
const heartModules=registry.topicModules(grade7,heartTopic);
const heartParts=heartModules.filter(m=>!m.isAggregate);
const heartTest=heartModules.find(m=>m.id==='heart-mix');
const heartBank=heartParts.flatMap(m=>questions(m));
assert.equal(heartParts.length,5);
assert.ok(heartParts.every(m=>m.questions.length===20&&registry.subjectOf(m)==='biology'));
assert.equal(registry.primaryCount(heartModules),100);
assert.equal(new Set(heartBank.map(q=>q.prompt)).size,100);
assert.deepEqual(new Set(heartBank.map(q=>q.id)),new Set(heartTest.questions.map(q=>q.id)));
assert.equal(window.QuizCore.round(heartTest,'all').length,100);
assert.equal(heartBank.filter(q=>q.heartFigure).length,27);
assert.deepEqual([...new Set(heartBank.map(q=>q.sourcePage))].sort(),[92,93,94,95]);
for(const q of heartTest.questions){
  const origin=sourceModule(heartTest,q);
  assert.ok(heartParts.includes(origin)&&questions(origin).some(x=>x.id===q.id&&x.name===q.name));
  assert.equal(registry.sourceOf(origin,q).book,'Biologia · klasa 7');
  assert.equal(registry.sourceOf(origin,q).pages,q.sourcePage);
  assert.ok(q.explanation&&q.prompt&&q.name&&q.wrongOptions.every(x=>x.trim()));
  if(q.heartFigure){
    const pic=window.HeartLesson.figure(q.heartFigure);
    assert.ok(pic.includes('<figure')&&pic.includes('</figure>'));
    assert.ok(pic.includes('<table>')||pic.includes('role="img"'));
    assert.doesNotMatch(pic,/NaN|undefined|<script|Infinity/);
  }
}
for(let trial=0;trial<100;trial++){
  const sample=window.QuizCore.round(heartTest,'quick');
  assert.equal(new Set(sample.map(q=>q.id)).size,20);
  for(const m of heartParts)assert.equal(sample.filter(q=>q.sourceId===m.id).length,4);
}

const resultFor=id=>heartBank.find(q=>q.id==='heart-'+id).name;
assert.equal(resultFor('lab-table'),61*2+' ud./min');
assert.equal(resultFor('lab-increase'),(61-36)*2+' ud./min');
assert.equal(resultFor('lab-litres'),6*4+' l/min');
assert.equal(resultFor('cycle-vent-time'),20*0.3+' s');
assert.equal(resultFor('pulse-read'),'72');
assert.equal(resultFor('flow-connect'),'5 → 1 → 2 → 6');
assert.equal(resultFor('flow-connect2'),'7 → 3 → 4 → 8');
click('grade-7');
assert.ok(html.includes('700 pytań')&&html.includes('247 pytań'));
click('subject:biology');
assert.ok(html.includes('Budowa i działanie serca')&&html.includes('Strony 92–95'));
click('topic:'+heartTopic);
assert.ok(html.includes('Co musisz umieć na sprawdzian')&&html.includes('id="hb-study" open'));
click('hb-jump');
assert.equal(buttons.get('hb-tour').open,true);
const stages=['Żyły główne','Prawy przedsionek','Prawa komora','Tętnice płucne','Płuca','Żyły płucne','Lewy przedsionek','Lewa komora','Aorta','Narządy ciała'];
for(const name of stages){
  assert.ok(buttons.get('hb-place').textContent.endsWith(name));
  click('hb-next');
}
click('hb-mode');
for(const [i,name] of stages.slice(1).entries()){
  const options=['hb-a','hb-b'];
  const right=options.filter(key=>buttons.get(key).textContent===name);
  assert.equal(right.length,1);
  if(i===2){
    click(options.find(key=>key!==right[0]));
    assert.ok(buttons.get('hb-tip').textContent.includes('Spróbuj'));
  }
  click(right[0]);
  assert.ok(buttons.get('hb-place').textContent.endsWith(name));
}
assert.ok(buttons.get('hb-tip').textContent.includes('8 z 9'));
click('hb-quiz');
assert.equal(buttons.get('hb-tour').open,false);
assert.ok(!Object.keys(P.active(P.load(localStorage)).progress).some(id=>id.startsWith('heart-')));
const playHeart=(...args)=>playLesson(heartBank,'heartFigure',...args);
for(const m of heartParts){
  click(m.id+':all');
  const played=playHeart(20,false,true);
  assert.deepEqual(played,new Set(questions(m).map(q=>q.id)));
  click('tab-errors');
  assert.equal((html.match(/class="pop-figure"/g)||[]).length,questions(m).filter(q=>q.heartFigure).length);
  assert.equal(P.progress(P.load(localStorage),m.id).missed.length,20);
  click('repeat');
  assert.deepEqual(playHeart(20,false,false),played);
  assert.equal(P.progress(P.load(localStorage),m.id).missed.length,0);
  click('home');
}
buttons.get('heart-recall').onchange({target:{checked:true}});
click('heart-mix:quick');
assert.equal(P.active(P.load(localStorage)).heartRecall,true);
assert.equal(P.totals(P.progress(P.load(localStorage),'heart-mix')).answered,0);
const mockHeart=playHeart(20,true,true);
click('home');
assert.ok(html.includes('id="heart-recall" checked'));
click('heart-mix:missed');
assert.deepEqual(playHeart(20,true,false),mockHeart);
click('home');
buttons.get('heart-recall').onchange({target:{checked:false}});
click('heart-mix:all');
assert.equal(playHeart(100,false,false).size,100);
const completedHeart=P.active(P.load(localStorage));
assert.equal(completedHeart.progress['heart-mix'].history[0].correct,100);
assert.deepEqual(completedHeart.progress['all-mixed'],grade7Before.progress['all-mixed']);
click('home');
click('all-subjects');
click('grade-3');
assert.deepEqual(P.active(P.load(localStorage)),mathBefore);
assert.ok(!html.includes('Budowa i działanie serca'));

console.log('Passed: 100 biology questions, 27 visual exercises, interactive circulation, numerical answers, 20/100-question tests and separate profiles.');
}

// Chapter IV, topic 1. Exercise both the practice tool and the quiz.
{
const bloodTopic='biology-blood';
const bloodModules=registry.topicModules(grade7,bloodTopic);
const bloodParts=bloodModules.filter(m=>!m.isAggregate);
const bloodTest=bloodModules.find(m=>m.id==='blood-mix');
const bloodBank=bloodParts.flatMap(m=>questions(m));
assert.equal(bloodParts.length,5);
assert.ok(bloodParts.every(m=>m.questions.length===20&&registry.subjectOf(m)==='biology'));
assert.equal(registry.primaryCount(bloodModules),100);
assert.equal(new Set(bloodBank.map(q=>q.prompt)).size,100);
assert.deepEqual(new Set(bloodBank.map(q=>q.id)),new Set(bloodTest.questions.map(q=>q.id)));
assert.equal(window.QuizCore.round(bloodTest,'all').length,100);
assert.equal(bloodBank.filter(q=>q.bloodFigure).length,27);
assert.deepEqual([...new Set(bloodBank.map(q=>q.sourcePage))].sort(),[85,86,87]);
for(const q of bloodTest.questions){
  const origin=sourceModule(bloodTest,q);
  assert.ok(bloodParts.includes(origin)&&questions(origin).some(x=>x.id===q.id&&x.name===q.name));
  assert.equal(registry.sourceOf(origin,q).book,'Biologia · klasa 7');
  assert.equal(registry.sourceOf(origin,q).pages,q.sourcePage);
  assert.ok(q.explanation&&q.prompt&&q.name&&q.wrongOptions.every(x=>x.trim()));
  if(q.bloodFigure){
    const pic=window.BloodLesson.figure(q.bloodFigure);
    assert.ok(pic.includes('<figure')&&pic.includes('</figure>'));
    assert.ok(pic.includes('<table>')||pic.includes('role="img"'));
    assert.doesNotMatch(pic,/NaN|undefined|<script|Infinity/);
  }
}
for(let trial=0;trial<100;trial++){
  const sample=window.QuizCore.round(bloodTest,'quick');
  assert.equal(new Set(sample.map(q=>q.id)).size,20);
  for(const m of bloodParts)assert.equal(sample.filter(q=>q.sourceId===m.id).length,4);
}

assert.deepEqual(registry.topicsFor(grade7,'biology').filter(t=>!t.isReview).map(t=>t.number),[1,2,3,4,5,6,7]);
assert.equal(registry.primaryCount(registry.chapters(grade7,'biology')),700);
assert.ok(!bloodBank.some(q=>/oblicz|wylicz/i.test(q.prompt)));
const answerFor=id=>bloodBank.find(q=>q.id==='blood-'+id).name;
assert.equal(answerFor('clot-order'),'C → A → B');
assert.equal(answerFor('donation-risk'),'Tylko w III');
for(const [g,v] of [['A','Tylko anty-B'],['B','Tylko anty-A'],['AB','Brak obu'],['0','Anty-A i anty-B']]){
  assert.equal(answerFor('groups-anti-'+g),v);
  for(const [suffix,sign] of [['plus','+'],['minus','−']]){
    const id='groups-type-'+g+'-'+suffix;
    assert.equal(answerFor(id),g+' Rh'+sign);
    const key=bloodBank.find(q=>q.id==='blood-'+id).bloodFigure;
    const marks=(g==='0'?'':g)+(sign==='+'?'D':'');
    const text=marks?marks.split('').join(', '):'brak A, B i D';
    assert.ok(window.BloodLesson.figure(key).includes('Znaczniki na krwince – '+text+'.'));
  }
}
const short=window.QuizCore.round(bloodTest,'short');
assert.equal(short.length,5);
assert.equal(new Set(short.map(q=>q.sourceId)).size,5);
click('grade-7');
const savedHeart=structuredClone(P.active(P.load(localStorage)).progress['heart-mix']);
click('subject:biology');
assert.ok(html.includes('Budowa i funkcje krwi')&&html.includes('Strony 85–87'));
click('topic:'+bloodTopic);
assert.ok(html.includes('Co musisz umieć na sprawdzian')&&html.includes('id="blood-study" open'));
click('bl-jump');
assert.equal(buttons.get('bl-lab').open,true);
click('bl-check');
assert.equal(buttons.get('bl-next').disabled,true);
assert.ok(buttons.get('bl-hint').textContent.includes('Spróbuj'));
const combinations=new Set();
for(let i=0;i<8;i++){
  const group=buttons.get('bl-target').textContent.split('Ułóż ')[1];
  combinations.add(group);
  for(const letter of ['A','B'])if(group.includes(letter))click('bl-'+letter);
  if(group.endsWith('+'))click('bl-D');
  click('bl-check');
  assert.equal(buttons.get('bl-reading').textContent,'Twój wynik to '+group+'.');
  assert.equal(buttons.get('bl-next').disabled,false);
  click('bl-next');
}
assert.equal(combinations.size,8);
click('bl-quiz');
assert.equal(buttons.get('bl-lab').open,false);
assert.ok(!Object.keys(P.active(P.load(localStorage)).progress).some(id=>id.startsWith('blood-')));
const playBlood=(...args)=>playLesson(bloodBank,'bloodFigure',...args);
for(const m of bloodParts){
  click(m.id+':all');
  const played=playBlood(20,false,true);
  assert.deepEqual(played,new Set(questions(m).map(q=>q.id)));
  click('tab-errors');
  assert.equal((html.match(/class="pop-figure"/g)||[]).length,questions(m).filter(q=>q.bloodFigure).length);
  assert.equal(P.progress(P.load(localStorage),m.id).missed.length,20);
  click('repeat');
  assert.deepEqual(playBlood(20,false,false),played);
  assert.equal(P.progress(P.load(localStorage),m.id).missed.length,0);
  click('home');
}
buttons.get('blood-recall').onchange({target:{checked:true}});
click('blood-mix:quick');
assert.equal(P.active(P.load(localStorage)).bloodRecall,true);
assert.equal(P.totals(P.progress(P.load(localStorage),'blood-mix')).answered,0);
const mockBlood=playBlood(20,true,true);
click('home');
assert.ok(html.includes('id="blood-recall" checked'));
click('blood-mix:missed');
assert.deepEqual(playBlood(20,true,false),mockBlood);
click('home');
buttons.get('blood-recall').onchange({target:{checked:false}});
click('blood-mix:all');
assert.equal(playBlood(100,false,false).size,100);
const completedBlood=P.active(P.load(localStorage));
assert.equal(completedBlood.progress['blood-mix'].history[0].correct,100);
assert.deepEqual(completedBlood.progress['all-mixed'],grade7Before.progress['all-mixed']);
click('home');
click('blood-mix:short');
assert.equal(playBlood(5,false,false).size,5);
assert.deepEqual(P.active(P.load(localStorage)).progress['heart-mix'],savedHeart);
click('home');
click('all-subjects');
click('grade-3');
assert.deepEqual(P.active(P.load(localStorage)),mathBefore);
assert.ok(!html.includes('Budowa i funkcje krwi'));


console.log('Passed: 100 blood questions, 27 visual exercises, eight AB0/Rh combinations, 5/20/100 questions and preserved heart history.');
}

// Chapter IV, topic 2. Check both routes and keep the two older topics intact.
{
const circulationTopic='biology-circulation';
const circulationModules=registry.topicModules(grade7,circulationTopic);
const circulationParts=circulationModules.filter(m=>!m.isAggregate);
const circulationTest=circulationModules.find(m=>m.id==='circulation-mix');
const circulationBank=circulationParts.flatMap(m=>questions(m));
assert.equal(circulationParts.length,5);
assert.ok(circulationParts.every(m=>m.questions.length===20&&registry.subjectOf(m)==='biology'));
assert.equal(registry.primaryCount(circulationModules),100);
assert.equal(new Set(circulationBank.map(q=>q.prompt)).size,100);
assert.deepEqual(new Set(circulationBank.map(q=>q.id)),new Set(circulationTest.questions.map(q=>q.id)));
assert.equal(window.QuizCore.round(circulationTest,'all').length,100);
assert.equal(circulationBank.filter(q=>q.circulationFigure).length,37);
assert.deepEqual([...new Set(circulationBank.map(q=>q.sourcePage))].sort(),[88,89,90,91]);
for(const q of circulationTest.questions){
  const origin=sourceModule(circulationTest,q);
  assert.ok(circulationParts.includes(origin)&&questions(origin).some(x=>x.id===q.id&&x.name===q.name));
  assert.equal(registry.sourceOf(origin,q).book,'Biologia · klasa 7');
  assert.equal(registry.sourceOf(origin,q).pages,q.sourcePage);
  assert.ok(q.explanation&&q.prompt&&q.name&&q.wrongOptions.every(x=>x.trim()));
  if(q.circulationFigure){
    const pic=window.CirculationLesson.figure(q.circulationFigure);
    assert.ok(pic.includes('<figure')&&pic.includes('</figure>'));
    assert.ok(pic.includes('<table>')||pic.includes('role="img"'));
    assert.doesNotMatch(pic,/NaN|undefined|<script|Infinity/);
  }
}
for(let trial=0;trial<100;trial++){
  const sample=window.QuizCore.round(circulationTest,'quick');
  assert.equal(new Set(sample.map(q=>q.id)).size,20);
  for(const m of circulationParts)assert.equal(sample.filter(q=>q.sourceId===m.id).length,4);
}

assert.ok(!circulationBank.some(q=>/oblicz|wylicz/i.test(q.prompt)));
const answerFor=id=>circulationBank.find(q=>q.id==='circulation-'+id).name;
assert.equal(answerFor('map-exits'),'1 i 3');
assert.equal(answerFor('map-return'),'2 i 4');
assert.equal(answerFor('map-veins'),'I i III');
assert.equal(answerFor('map-poor'),'II i III');
assert.equal(answerFor('lung-limits'),'Prawa komora → lewy przedsionek');
assert.equal(answerFor('body-limits'),'Lewa komora → prawy przedsionek');
assert.equal(answerFor('walls-match'),'żyła → tętnica → naczynie włosowate');
assert.equal(answerFor('valves-draw'),'K, w stronę serca');
assert.equal(answerFor('valves-pair'),'I i IV');
const short=window.QuizCore.round(circulationTest,'short');
assert.equal(short.length,5);
assert.equal(new Set(short.map(q=>q.sourceId)).size,5);
click('grade-7');
const savedHeart=structuredClone(P.active(P.load(localStorage)).progress['heart-mix']);
click('subject:biology');
assert.ok(html.includes('Krążenie krwi')&&html.includes('Strony 88–91'));
click('topic:'+circulationTopic);
assert.ok(html.includes('Co musisz umieć na sprawdzian')&&html.includes('id="circulation-study" open'));
const savedBlood=structuredClone(P.active(P.load(localStorage)).progress['blood-mix']);
click('cr-jump');
assert.equal(buttons.get('cr-game').open,true);
assert.equal(buttons.get('circulation-study').open,false);
function trace(path){
  const tiles=Array.from({length:6},(_,i)=>'cr-'+i);
  const tileFor=label=>tiles.find(key=>buttons.get(key).textContent===label);
  const route=buttons.get('cr-route');
  assert.ok(tiles.every(k=>!buttons.get(k).disabled));
  const initial=route.textContent;
  click(tileFor(path[1]));
  assert.match(buttons.get('cr-feedback').textContent,/Spróbuj/);
  assert.equal(route.textContent,initial);
  path.forEach((value,i)=>{
    const key=tileFor(value);
    click(key);
    assert.ok(buttons.get(key).disabled);
    assert.equal(route.textContent,path.slice(0,i+1).join(' → '));
  });
  assert.match(buttons.get('cr-feedback').textContent,/Brawo/);
}
const pulmonary=['Prawa komora','Pień płucny','Tętnice płucne','Naczynia włosowate płuc','Żyły płucne','Lewy przedsionek'];
const systemic=['Lewa komora','Aorta','Tętnice narządów','Naczynia włosowate narządów','Żyły główne','Prawy przedsionek'];
trace(pulmonary);
click('cr-switch');
trace(systemic);
click('cr-reset');
trace(systemic);
click('cr-small');
trace(pulmonary);
click('cr-large');
trace(systemic);
click('cr-quiz');
assert.equal(buttons.get('cr-game').open,false);
assert.ok(!Object.keys(P.active(P.load(localStorage)).progress).some(id=>id.startsWith('circulation-')));
const playCirculation=(...args)=>playLesson(circulationBank,'circulationFigure',...args);
for(const m of circulationParts){
  click(m.id+':all');
  const played=playCirculation(20,false,true);
  assert.deepEqual(played,new Set(questions(m).map(q=>q.id)));
  click('tab-errors');
  assert.equal((html.match(/class="pop-figure"/g)||[]).length,questions(m).filter(q=>q.circulationFigure).length);
  assert.equal(P.progress(P.load(localStorage),m.id).missed.length,20);
  click('repeat');
  assert.deepEqual(playCirculation(20,false,false),played);
  assert.equal(P.progress(P.load(localStorage),m.id).missed.length,0);
  click('home');
}
buttons.get('circulation-recall').onchange({target:{checked:true}});
click('circulation-mix:quick');
assert.equal(P.active(P.load(localStorage)).circulationRecall,true);
assert.equal(P.totals(P.progress(P.load(localStorage),'circulation-mix')).answered,0);
const mockCirculation=playCirculation(20,true,true);
click('home');
assert.ok(html.includes('id="circulation-recall" checked'));
click('circulation-mix:missed');
assert.deepEqual(playCirculation(20,true,false),mockCirculation);
click('home');
buttons.get('circulation-recall').onchange({target:{checked:false}});
click('circulation-mix:all');
assert.equal(playCirculation(100,false,false).size,100);
const completedCirculation=P.active(P.load(localStorage));
assert.equal(completedCirculation.progress['circulation-mix'].history[0].correct,100);
assert.deepEqual(completedCirculation.progress['all-mixed'],grade7Before.progress['all-mixed']);
click('home');
click('circulation-mix:short');
assert.equal(playCirculation(5,false,false).size,5);
assert.deepEqual(P.active(P.load(localStorage)).progress['heart-mix'],savedHeart);
assert.deepEqual(P.active(P.load(localStorage)).progress['blood-mix'],savedBlood);
click('home');
click('all-subjects');
click('grade-3');
assert.deepEqual(P.active(P.load(localStorage)),mathBefore);
assert.ok(!html.includes('Krążenie krwi'));
console.log('Passed: 100 circulation questions, 37 visual exercises, both routes, hints, 5/20/100 questions and preserved blood and heart results.');
}

// Chapter IV, topic 4. Verify table comparisons, corrections and history.
{
const healthTopic='biology-health';
const healthModules=registry.topicModules(grade7,healthTopic);
const healthParts=healthModules.filter(m=>!m.isAggregate);
const healthTest=healthModules.find(m=>m.id==='health-mix');
const healthBank=healthParts.flatMap(m=>questions(m));
assert.equal(healthParts.length,5);
assert.ok(healthParts.every(m=>m.questions.length===20&&registry.subjectOf(m)==='biology'));
assert.equal(registry.primaryCount(healthModules),100);
assert.equal(new Set(healthBank.map(q=>q.prompt)).size,100);
assert.deepEqual(new Set(healthBank.map(q=>q.id)),new Set(healthTest.questions.map(q=>q.id)));
assert.equal(window.QuizCore.round(healthTest,'all').length,100);
assert.equal(healthBank.filter(q=>q.healthFigure).length,33);
assert.deepEqual([...new Set(healthBank.map(q=>q.sourcePage))].sort((a,b)=>a-b),[96,97,98,99,100]);
for(const q of healthTest.questions){
  const origin=sourceModule(healthTest,q);
  assert.ok(healthParts.includes(origin)&&questions(origin).some(x=>x.id===q.id&&x.name===q.name));
  assert.equal(registry.sourceOf(origin,q).book,'Biologia · klasa 7');
  assert.equal(registry.sourceOf(origin,q).pages,q.sourcePage);
  assert.ok(q.explanation&&q.prompt&&q.name&&q.wrongOptions.every(x=>x.trim()));
  if(q.healthFigure){
    const pic=window.HealthLesson.figure(q.healthFigure);
    assert.ok(pic.includes('<figure')&&pic.includes('</figure>'));
    assert.ok(pic.includes('<table>')||pic.includes('role="img"'));
    assert.doesNotMatch(pic,/NaN|undefined|<script|Infinity/);
  }
}
for(let trial=0;trial<100;trial++){
  const sample=window.QuizCore.round(healthTest,'quick');
  assert.equal(new Set(sample.map(q=>q.id)).size,20);
  for(const m of healthParts)assert.equal(sample.filter(q=>q.sourceId===m.id).length,4);
}

assert.ok(!healthBank.some(q=>/oblicz|wylicz/i.test(q.prompt)));
const answerFor=id=>healthBank.find(q=>q.id==='health-'+id).name;
assert.equal(answerFor('habits-fixed'),'I i III');
assert.equal(answerFor('arteries-sequence'),'B → A → C');
assert.equal(answerFor('arteries-balloon'),'Angioplastyka');
assert.equal(answerFor('cells-sample'),'Tylko L');
assert.equal(answerFor('cells-sample-white'),'Tylko M');
assert.equal(answerFor('bleeding-danger'),'II i III');
assert.equal(answerFor('lab-split'),'RBC i HCT');
assert.equal(answerFor('lab-low'),'PLT');
assert.equal(answerFor('lab-high'),'OB');
assert.equal(answerFor('lab-same'),'WBC i PLT');
const short=window.QuizCore.round(healthTest,'short');
assert.equal(short.length,5);
assert.equal(new Set(short.map(q=>q.sourceId)).size,5);
click('grade-7');
const savedHeart=structuredClone(P.active(P.load(localStorage)).progress['heart-mix']);
click('subject:biology');
assert.ok(html.includes('Higiena i choroby układu krwionośnego')&&html.includes('Strony 96–100'));
click('topic:'+healthTopic);
assert.ok(html.includes('Co musisz umieć na sprawdzian')&&html.includes('id="health-study" open'));
const savedBlood=structuredClone(P.active(P.load(localStorage)).progress['blood-mix']);
const savedCirculation=structuredClone(P.active(P.load(localStorage)).progress['circulation-mix']);
click('hl-jump');
assert.equal(buttons.get('hl-lab').open,true);
assert.equal(buttons.get('health-study').open,false);
const labExpected={WBC:[1,1],RBC:[1,0],HGB:[1,1],HCT:[1,0],PLT:[0,0],OB:[2,2]};
const hl=k=>buttons.get('hl-'+k);
for(let round=0;round<2;round++){
  const seen=new Set();
  for(let n=0;n<12;n++){
    const [sym,value,col]=hl('prompt').textContent.split(' · ');
    const key=sym+'-'+col;
    if(!round&&n<2)assert.equal(key,n?'RBC-mężczyźni':'RBC-kobiety');
    assert.ok(!seen.has(key));
    seen.add(key);
    assert.ok(['kobiety','mężczyźni'].includes(col));
    assert.ok(hl('table').innerHTML.includes('<td>'+value.split(' ')[0]+'</td>'));
    const ans=labExpected[sym][col==='kobiety'?0:1];
    assert.ok(hl('next').disabled);
    if(!round){
      click('hl-'+((ans+1)%3));
      assert.ok(hl('next').disabled);
      assert.match(hl('feedback').textContent,/Sprawdź jeszcze raz/);
    }
    click('hl-'+ans);
    assert.ok(!hl('next').disabled&&[0,1,2].every(k=>hl(k).disabled));
    assert.match(hl('feedback').textContent,/Dobrze/);
    if(n===11)assert.ok(hl('feedback').textContent.includes('• '+(round?12:0)+' z 12'));
    click('hl-next');
  }
  assert.equal(seen.size,12);
}
click('hl-quiz');
assert.equal(hl('lab').open,false);
assert.ok(!Object.keys(P.active(P.load(localStorage)).progress).some(id=>id.startsWith('health-')));
const playHealth=(...args)=>playLesson(healthBank,'healthFigure',...args);
for(const m of healthParts){
  click(m.id+':all');
  const played=playHealth(20,false,true);
  assert.deepEqual(played,new Set(questions(m).map(q=>q.id)));
  click('tab-errors');
  assert.equal((html.match(/class="pop-figure"/g)||[]).length,questions(m).filter(q=>q.healthFigure).length);
  assert.equal(P.progress(P.load(localStorage),m.id).missed.length,20);
  click('repeat');
  assert.deepEqual(playHealth(20,false,false),played);
  assert.equal(P.progress(P.load(localStorage),m.id).missed.length,0);
  click('home');
}
buttons.get('health-recall').onchange({target:{checked:true}});
click('health-mix:quick');
assert.equal(P.active(P.load(localStorage)).healthRecall,true);
assert.equal(P.totals(P.progress(P.load(localStorage),'health-mix')).answered,0);
const mockHealth=playHealth(20,true,true);
click('home');
assert.ok(html.includes('id="health-recall" checked'));
click('health-mix:missed');
assert.deepEqual(playHealth(20,true,false),mockHealth);
click('home');
buttons.get('health-recall').onchange({target:{checked:false}});
click('health-mix:all');
assert.equal(playHealth(100,false,false).size,100);
const completedHealth=P.active(P.load(localStorage));
assert.equal(completedHealth.progress['health-mix'].history[0].correct,100);
assert.deepEqual(completedHealth.progress['all-mixed'],grade7Before.progress['all-mixed']);
click('home');
click('health-mix:short');
assert.equal(playHealth(5,false,false).size,5);
assert.deepEqual(P.active(P.load(localStorage)).progress['heart-mix'],savedHeart);
assert.deepEqual(P.active(P.load(localStorage)).progress['blood-mix'],savedBlood);
assert.deepEqual(P.active(P.load(localStorage)).progress['circulation-mix'],savedCirculation);
click('home');
click('all-subjects');
click('grade-3');
assert.deepEqual(P.active(P.load(localStorage)),mathBefore);
assert.ok(!html.includes('Higiena i choroby układu krwionośnego'));
console.log('Passed: 100 health questions, 33 visual exercises, 12 lab examples with retry and restart, 5/20/100 questions and preserved history.');
}

// Chapter IV, topics 5–7. Exercise each question, retry and interactive drill.
const biologyChapters=registry.chapters(grade7,'biology');
const biologyBank=biologyChapters.filter(m=>!m.isAggregate).flatMap(questions);
assert.equal(new Set(biologyBank.map(q=>q.id)).size,700);
assert.equal(new Set(biologyBank.map(q=>q.prompt)).size,700);
for (const [prefix,count,answers] of [
  ['lymph',35,['Naczynie krwionośne włosowate','Przestrzeń między komórkami','Naczynie chłonne włosowate','Węzeł chłonny','Przewód limfatyczny','Duża żyła','Węzeł chłonny','Przestrzeń między komórkami']],
  ['immunity',28,['Czynna naturalna','Bierna naturalna','Bierna sztuczna','Czynna sztuczna','Bierna naturalna','Czynna sztuczna','Czynna naturalna','Bierna sztuczna']],
  ['disorders',31,['Alergia wziewna','Odrzucenie przeszczepu','Alergia kontaktowa','Alergia pokarmowa','Niedobór odporności','Alergia wziewna','Alergia kontaktowa','Odrzucenie przeszczepu']]
]){
  const topic='biology-'+prefix, chapters=registry.topicModules(grade7,topic);
  const parts=chapters.filter(m=>!m.isAggregate),mock=chapters.find(m=>m.id===prefix+'-mix');
  const bank=parts.flatMap(questions);
  assert.equal(bank.length,100);
  assert.equal(parts.length,5);
  assert.equal(bank.filter(q=>q.defenceFigure).length,count);
  assert.deepEqual(new Set(bank.map(q=>q.id)),new Set(mock.questions.map(q=>q.id)));
  for(const q of mock.questions){
    assert.ok(q.sourcePage||q.reference);
    assert.ok(parts.includes(sourceModule(mock,q)));
    assert.doesNotMatch(q.prompt,/oblicz|wylicz/i);
    assert.equal(q.wrongOptions.length,5);
    if(q.defenceFigure){
      const f=window.DefenceLesson.figure(q.defenceFigure);
      assert.match(f,/<table>|role="img"/);
      assert.doesNotMatch(f,/NaN|undefined|<script/);
    }
  }
  for(const [mode,n] of [['short',1],['quick',4],['all',20]]){
    const deck=window.QuizCore.round(mock,mode);
    for(const m of parts)assert.equal(deck.filter(q=>q.sourceId===m.id).length,n);
  }
  click('grade-7');
  const original=structuredClone(P.active(P.load(localStorage)).progress);
  click('subject:biology'); click('topic:'+topic);
  assert.ok(html.includes('id="'+prefix+'-study" open'));
  click('df-jump');
  assert.equal(buttons.get('df-game').open,true);
  const df=k=>buttons.get('df-'+k);
  for(const name of answers){
    const keys=[...new Set(answers)].map((_,i)=>i);
    const target=keys.find(k=>df(k).textContent===name);
    assert.notEqual(target,undefined);
    assert.ok(df('next').disabled);
    click('df-'+keys.find(k=>k!==target));
    assert.match(df('feedback').textContent,/Spróbuj ponownie/);
    click('df-'+target);
    assert.ok(!df('next').disabled&&keys.every(k=>df(k).disabled));
    assert.match(df('feedback').textContent,/Dobrze/);
    click('df-next');
  }
  assert.equal(df('progress').textContent,'Próba 1 z 8');
  click('df-quiz');
  assert.equal(df('game').open,false);
  const play=(...args)=>playLesson(bank,'defenceFigure',...args);
  for(const m of parts){
    click(m.id+':all');
    const visited=play(20,false,true);
    click('tab-errors');
    assert.equal((html.match(/class="pop-figure"/g)||[]).length,questions(m).filter(q=>q.defenceFigure).length);
    click('repeat');
    assert.deepEqual(play(20,false,false),visited);
    assert.equal(P.progress(P.load(localStorage),m.id).missed.length,0);
    click('home');
  }
  buttons.get(prefix+'-recall').onchange({target:{checked:true}});
  click(mock.id+':quick'); const errors=play(20,true,true);click('home');
  assert.ok(html.includes('id="'+prefix+'-recall" checked'));
  click(mock.id+':missed');assert.deepEqual(play(20,true,false),errors);click('home');
  buttons.get(prefix+'-recall').onchange({target:{checked:false}});
  click(mock.id+':short');play(5,false,false);click('home');
  click(mock.id+':all');play(100,false,false);click('home');
  for(const [k,v] of Object.entries(original))assert.deepEqual(P.active(P.load(localStorage)).progress[k],v);
  click('all-subjects');click('grade-3');
  assert.deepEqual(P.active(P.load(localStorage)),mathBefore);
  console.log('Passed: '+prefix+' 100 questions, '+count+' diagrams/table prompts, 8 interactive tasks, 5/20/100 and history.');
}
{
  const review=biologyChapters.find(m=>m.id==='bio4-review');
  for(let n=0;n<40;n++)for(const [mode,k] of [['short',1],['quick',3],['all',5]]){
    const round=window.QuizCore.round(review,mode);
    assert.equal(new Set(round.map(q=>q.sourceId)).size,7*k);
    assert.equal(new Set(round.map(q=>q.section)).size,7);
    for(const item of round)assert.equal(round.filter(q=>q.section===item.section).length,k);
  }
  const lookup=(id)=>biologyBank.find(q=>q.id===id).name;
  assert.equal(lookup('lymph-fluid-03'),'Płyn tkankowy');
  assert.equal(lookup('lymph-motion-02'),'Zamykanie się zastawek');
  assert.equal(lookup('immunity-types-04'),'Bierna sztuczna');
  assert.equal(lookup('immunity-types-05'),'Bierna naturalna');
  assert.equal(lookup('disorders-calendar-09'),'Kwiecień');
  assert.equal(lookup('disorders-transplant-12'),'Tylko B');
  click('grade-7');click('subject:biology');click('topic:biology-review');
  for(const [mode,n] of [['short',7],['quick',21],['all',35]]){
    click('bio4-review:'+mode);
    const deck=playLesson(biologyBank,'any',n,false,true);
    click('repeat');
    assert.deepEqual(playLesson(biologyBank,'any',n,false,false),deck);
    click('home');
  }
  click('all-subjects');
  console.log('Passed: 700 unique questions and balanced 7/21/35-question reviews of all seven lessons.');
}

// Chapter IV. The two fixed exam papers use the textbook grade bands, with explicit partial credit.
{
  const {sets,cards}=window.BiologyReview;
  const E=window.ChapterExam;
  const correct={
    A:['AC','BDEAC','D','B','PFFPP','BCE','ACE','C','BD','C'],
    B:['BD','CEDBA','C','A','FPPFP','ADE','BC','D','AC','B']
  };
  assert.deepEqual(Array.from({length:13},(_,i)=>E.grade(i)),[1,1,1,2,2,3,3,4,4,5,5,6,6]);
  assert.equal(cards.length,7);
  assert.ok(cards.every(c=>c.length===6));
  const hiv=biologyChapters.find(m=>m.id==='disorders-hiv');
  assert.equal(hiv.questions.filter(q=>q.sourcePage===111).length,19);
  assert.equal(hiv.questions.filter(q=>q.reference?.startsWith('WHO')).length,1);
  assert.equal(new Set([...sets.A,...sets.B].map(q=>q.prompt)).size,20);
  for(const k of ['A','B']){
    const items=sets[k];
    assert.deepEqual(items.map(q=>q.key),correct[k]);
    assert.equal(items.reduce((n,q)=>n+q.max,0),12);
    for(const q of items){
      assert.ok(q.why&&q.page&&(!q.pic||E.drawings[q.pic].includes('role="img"')));
      assert.equal(E.mark(q,q.key),q.max);
      assert.ok(new Set(q.choices).size===q.choices.length);
    }
    assert.ok(E.valid({time:1,set:k,answers:correct[k]}));
  }
  assert.equal(E.mark(sets.A[0],'AD'),1);
  assert.equal(E.mark(sets.A[0],'BD'),0);
  assert.equal(E.mark(sets.B[4],'PPPFP'),1);
  assert.equal(E.mark(sets.A[4],'FFFFF'),0);
  assert.equal(E.mark(sets.A[5],'BC'),0);
  assert.ok(!E.valid({time:1,set:'A',answers:Array(10).fill('X')}));
  const current=()=>P.active(P.load(localStorage));
  const prev=current();
  const pick=a=>click('ex-pick-'+a);
  const fill=(value,tf=false)=>{
    [...value].forEach((v,i)=>pick((tf?i:'')+v));
    assert.equal(buttons.get('ex-next').disabled,false);
    click('ex-next');
  };
  click('subject:biology');click('topic:biology-review');
  assert.match(html,/14 pytań/);
  click('ex-start-A');
  pick('A');assert.equal(buttons.get('ex-next').disabled,true);
  pick('B');assert.equal(buttons.get('ex-pick-C').disabled,true);
  pick('B');pick('C');click('ex-next');
  pick('B');pick('C');pick('C');
  click('ex-prev');assert.equal(buttons.get('ex-next').disabled,false);
  click('ex-next');assert.match(buttons.get('ex-state').textContent,/B$/);
  click('ex-abort');assert.deepEqual(current(),prev);
  for(const k of ['A','B']){
    click('ex-start-'+k);
    correct[k].forEach((v,i)=>{
      assert.equal(buttons.get('ex-next').disabled,true);
      assert.ok(!html.includes(sets[k][i].why));
      fill((sets[k][i].kind==='multi'?[...v].reverse().join(''):v),i===4);
    });
    assert.match(html,/12 \/ 12 pkt/);assert.match(html,/Ocena 6 · celujący/);
    assert.ok(current().chapterIV[0].set===k);
    click('ex-home');
  }
  click('ex-start-A');
  ['AB','BDEAC','D','B','PFFPF','ABC','ACE','C','BD','C'].forEach((a,i)=>fill(a,i===4));
  assert.match(html,/9 \/ 12 pkt/);assert.match(html,/Ocena 5 · bardzo dobry/);
  const after=current();
  assert.equal(after.chapterIV.length,3);
  assert.deepEqual(after.progress,prev.progress);
  click('ex-fix');fill('AC');fill('PFFPP',true);fill('BCE');
  assert.match(html,/5 \/ 5 pkt/);assert.ok(!buttons.has('ex-fix'));
  assert.deepEqual(current(),after);
  click('ex-end');click('ex-log-0');assert.match(html,/9 \/ 12 pkt/);
  click('ex-home');click('all-subjects');click('grade-3');
  assert.deepEqual(current(),mathBefore);
  assert.ok(!html.includes('Arkusz A'));
  console.log('Passed: updated p. 111, 14 prompts, two 12-point papers, grades, partial credit, back, history, retries and profile isolation.');
}
