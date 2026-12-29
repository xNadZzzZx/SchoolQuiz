/* Reusable quiz logic for all SchoolQuiz chapters. */
(() => {
  'use strict';
  function questions(module) { return module.questions || module.countries || []; }
  function sourceModule(module,q) {
    return q.sourceId ? (window.QUIZ_MODULES || []).find(m => m.id === q.sourceId) || module : module;
  }
  function hasMap(module,q) { return q.kind !== 'text' && sourceModule(module,q).kind !== 'text'; }
  function shuffle(items) {
    const a = [...items];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function pickChoices(module, q) {
    let wrong;
    if (q.wrongOptions) {
      const names = [...new Set(q.wrongOptions)].filter(n => n !== q.name);
      wrong = shuffle(names).slice(0, 5).map((name, i) => ({id: 'distractor-' + i, name}));
    } else {
      const near = questions(sourceModule(module,q)).filter(c => c.name !== q.name)
        .sort((a,b) => Math.hypot(a.x-q.x,a.y-q.y) - Math.hypot(b.x-q.x,b.y-q.y));
      wrong = shuffle(near.slice(0, 9)).slice(0,5);
    }
    if (wrong.length !== 5) throw Error('A question needs five distinct distractors: ' + q.id);
    return shuffle([{id:q.id,name:q.name}, ...wrong]);
  }
  function round(module,mode,only){
    const all=questions(module);
    if(only){
      const ids=new Set(only);
      return shuffle(all.filter(q=>ids.has(q.id)));
    }
    if(module.id==='bio4-review'){
      // Losuj bez powtórzeń, po jednej pozycji z wybranych części każdego tematu.
      const byTopic=new Map();
      for(const q of all){
        if(!byTopic.has(q.section))byTopic.set(q.section,new Map());
        const units=byTopic.get(q.section);
        if(!units.has(q.sourceId))units.set(q.sourceId,[]);
        units.get(q.sourceId).push(q);
      }
      const n=mode==='short'?1:mode==='quick'?3:5;
      return shuffle([...byTopic.values()].flatMap(units=>shuffle([...units.values()]).slice(0,n).map(pool=>shuffle(pool)[0])));
    }
    const mock=module.balancedQuiz||module.id==='pop-mix'||module.id==='heart-mix'||module.id==='blood-mix'||module.id==='circulation-mix'||module.id==='health-mix';
    const short=(module.balancedQuiz||module.id==='blood-mix'||module.id==='circulation-mix'||module.id==='health-mix')&&mode==='short';
    if(short||module.id==='math3-mix'||(mock&&mode==='quick')){
      const perGroup=short?1:mock?4:(mode==='quick'?1:2);
      const groups=new Map();
      for(const q of all){
        if(!groups.has(q.sourceId))groups.set(q.sourceId,[]);
        groups.get(q.sourceId).push(q);
      }
      return shuffle([...groups.values()].flatMap(group=>shuffle(group).slice(0,perGroup)));
    }
    const deck=shuffle(all);
    return mode==='quick'?deck.slice(0,module.grade===3?5:15):deck;
  }
  window.QuizCore = { questions, shuffle, pickChoices, sourceModule, hasMap, round };
})();
