(() => {
'use strict';
const catalog=window.QUIZ_MODULES||[],root=document.getElementById('app'),profiles=window.SchoolQuizProfiles;
const registry=window.SchoolQuizSubjects;
const {subjectOf,chapters,primaryCount,topicOf,topicsFor,topicModules,sourceOf}=registry;
const {questions,pickChoices,sourceModule,hasMap,round}=window.QuizCore;
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const el=id=>document.getElementById(id);
let storage;
try { storage=localStorage; } catch (_) { /* Play without persistence if storage is disabled. */ }
const data=profiles.load(storage);
const player=()=>profiles.active(data);
const younger=()=>player().grade===3;
const population='geography-population-change';
const heart='biology-heart';
const blood='biology-blood';
const circulation='biology-circulation';
const health='biology-health';
const biologyLessons={
  ...Object.fromEntries(['lymph','immunity','disorders'].map(id=>['biology-'+id,{
    lesson:window.DefenceLesson.create(id),setting:id+'Recall',input:id+'-recall'
  }])),
  [health]:{lesson:window.HealthLesson,setting:'healthRecall',input:'health-recall'},
  [circulation]:{lesson:window.CirculationLesson,setting:'circulationRecall',input:'circulation-recall'},
  [heart]:{lesson:window.HeartLesson,setting:'heartRecall',input:'heart-recall'},
  [blood]:{lesson:window.BloodLesson,setting:'bloodRecall',input:'blood-recall'}
};
const picture=q=>q?.defenceFigure?window.DefenceLesson.figure(q.defenceFigure):q?.healthFigure?window.HealthLesson.figure(q.healthFigure):q?.circulationFigure?window.CirculationLesson.figure(q.circulationFigure):q?.bloodFigure?window.BloodLesson.figure(q.bloodFigure):q?.heartFigure?window.HeartLesson.figure(q.heartFigure):q?.popFigure?window.PopulationFigure(q.popFigure):q?.draw?window.MathPicture(q.draw):'';
let s=null,storageOK=profiles.save(storage,data),activeSubject=null,activeTopic=null;
let modules=[],subjects=[];
function progress(m,create=true){return profiles.progress(data,m.id,create)}
function store(){storageOK=profiles.save(storage,data);return storageOK;}
function frame(html,back=false){
  root.className='grade-'+player().grade;
  const badge=younger()?'<span class="math-badge" aria-hidden="true">3</span>':'<img class="brand-icon" src="brand.webp" alt="">';
  const warning=storageOK?'':'<p role="alert" class="storage-warning">Nie udało się zapisać postępów na urządzeniu.</p>';
  root.innerHTML=`<header><div class="brand">${badge}<div><span>SchoolQuiz</span>
      <small class="header-player">Klasa ${player().grade} · Tyczyn · ${esc(player().name)}</small></div></div>
      ${back?'<button id="back">Menu</button>':''}</header>${warning}${html}`;
  if(back)el('back').onclick=()=>{
    if(s&&!s.done&&!confirm('Przerwać rundę?'))return;
    returnToSubject();
  };
  if(!s||s.selected===null||s.done)window.scrollTo?.(0,0);
}
function stats(a,b,c){return '<div class="stats">'+[a,b,c].map(x=>'<div class="stat"><strong>'+esc(x[0])+'</strong><small>'+esc(x[1])+'</small></div>').join('')+'</div>'}
function sourceText(m,q){
  if(q?.reference)return 'Uzupełnienie · '+q.reference;
  const src=sourceOf(m,q);
  const label=m.grade===3?'Zeszyt ćwiczeń':'Podręcznik';
  return src.pages?label+', str. '+src.pages+(src.book?' · '+src.book:''):src.book;
}
function modes(m,p){
  const mix=m.id==='math3-mix', mock=m.balancedQuiz||m.id==='pop-mix'||m.id==='heart-mix'||m.id==='blood-mix'||m.id==='circulation-mix'||m.id==='health-mix';
  const mode=(id,title,sub,disabled=false)=>`<button class="mode" data-m="${esc(m.id)}" data-mode="${id}" ${disabled?'disabled':''}>
    <strong>${title}</strong><span>${sub}</span></button>`;
  if(m.id==='bio4-review')return mode('short','7 pytań','Po jednym z każdego tematu')+
    mode('quick','21 pytań','Po trzy z każdego tematu')+mode('all','35 pytań','Po pięć z każdego tematu')+
    mode('missed','Powtórka błędów',p.missed.length?'Do utrwalenia · '+p.missed.length:'Brak błędów do powtórki',!p.missed.length);
  return mode('quick',mock?'Próbny sprawdzian':mix?'12 pytań':younger()?'Rozgrzewka':'Szybka gra',mock?'20 pytań · po 4 z każdej części':mix?'Po jednym z każdego tematu':(younger()?5:15)+' losowych pytań')+
    mode('all',mock?'Wszystkie pytania':mix?'24 pytania':'Pełny test',mix?'Po dwa z każdego tematu':questions(m).length+' pytań w losowej kolejności')+
    mode('missed','Powtórka błędów',p.missed.length?'Do utrwalenia · '+p.missed.length:'Brak błędów do powtórki',!p.missed.length);
}
function chapterCard(m){
  const p=progress(m,false),known=questions(m).filter(q=>p.attempts[q.id]?.right>0).length;
  return `<section class="card module">
    <span class="tag">${esc(m.subject)}${younger()?' · Klasa 3':''}</span>
    <h2>${esc(m.title)}</h2><p>${esc(m.description)}</p>
    ${sourceText(m)?'<p class="chapter-source">'+esc(sourceText(m))+'</p>':''}
    ${stats([known+'/'+questions(m).length,'Zaliczone'],[p.rounds?p.best+'%':'—','Rekord'],[p.missed.length,'Do powtórki'])}
    ${modes(m,p)}</section>`;
}
function gradePicker(){
  return `<div class="grade-picker" role="group" aria-label="Wybierz klasę">
    ${profiles.grades.map(n=>{
      const current=n===player().grade, p=profiles.forGrade(data,n);
      return `<button type="button" class="grade-card level-${n}" id="grade-${n}" aria-pressed="${current}">
        <span class="grade-number" aria-hidden="true">${n}</span>
        <span class="grade-copy"><strong>Klasa ${n}</strong><small>${esc(p.name)}</small></span>
        ${current?'<span class="grade-check" aria-hidden="true">✓</span>':''}
      </button>`;
    }).join('')}</div>`;
}
function home(){
  s=null;activeSubject=null;activeTopic=null;
  modules=registry.forGrade(catalog,player().grade);
  subjects=registry.subjectsFor(player().grade);
  const cards=subjects.map(sub=>{
    const list=chapters(modules,sub.id),n=primaryCount(list);
    const count=n?(younger()?list.filter(m=>!m.isAggregate).length+' tematów · ':'')+n+' pytań':'W przygotowaniu';
    return `<button class="subject-card subject-${esc(sub.color)}${n?' ready':''}" data-subject="${esc(sub.id)}">
        <span class="subject-icon" aria-hidden="true">${esc(sub.icon)}</span>
        <span class="subject-copy"><strong>${esc(sub.name)}</strong><small>${esc(sub.description)}</small>
        <span class="subject-count">${count}</span></span><span class="subject-arrow" aria-hidden="true">›</span></button>`;
  }).join('');
  frame(`<main class="home">${gradePicker()}
    <div class="school-hero"><h1>Wybierz przedmiot</h1><button id="profile-stats" class="secondary">Statystyki</button></div>
    <div class="subjects-grid">${cards}</div>${profilePanel()}
    <p class="note">Wyniki zapisują się na tym urządzeniu. · SchoolQuiz Edu 1.7.6</p></main>`);
  for(const grade of profiles.grades){
    el('grade-'+grade).onclick=()=>switchPlayer(profiles.forGrade(data,grade).id);
  }
  bindProfilePanel();
  root.querySelectorAll('[data-subject]').forEach(b=>b.onclick=()=>openSubject(b.dataset.subject));
}
function mathTopicCard(t){
  const m=modules.find(m=>m.topicId===t.id),p=player().progress[m.id];
  const symbols=['cm','△','□','123','÷','zł','?','°C','IX','◷','kg','+'];
  const count=questions(m).length;
  const known=questions(m).filter(q=>p?.attempts?.[q.id]?.right>0).length;
  const mistakes=p?.missed?.length||0;
  const detail=mistakes?'Do powtórki · '+mistakes:known?'Zaliczone · '+known+'/'+count:count+' pytań';
  return `<button class="math-topic ${t.isAggregate?'mix':''}" data-topic="${t.id}">
    <span class="topic-symbol" aria-hidden="true">${t.isAggregate?'★':symbols[t.number-1]}</span>
    <span class="topic-name"><small>${t.number?'Temat '+t.number:'Test mieszany'} · str. ${t.pages}</small>
    <strong>${esc(t.title)}</strong><small class="${mistakes?'retry-count':''}">${t.isAggregate&&!mistakes?'12 lub 24 pytania':detail}</small></span>
    <span class="topic-arrow" aria-hidden="true">›</span></button>`;
}
function openMath(sub,list){
  const ordered=[...list].sort((a,b)=>Number(!!b.isAggregate)-Number(!!a.isAggregate));
  frame(`<main><button id="all-subjects" class="secondary subject-back">‹ Przedmioty</button>
    <div class="hero subject-hero"><span class="subject-icon subject-math" aria-hidden="true">×</span>
      <div><h1>${esc(sub.name)}</h1><p>Zeszyt ćwiczeń · str. 53–93</p></div></div>
    <div class="math-topics">${ordered.map(mathTopicCard).join('')}</div></main>`,true);
}
function switchPlayer(id){
  if(profiles.select(data,id)){store();home();}
}
function profilePanel(){
  const local=data.players.filter(p=>p.grade===player().grade);
  return `<section class="card player-card"><div class="player-select">
    <label for="profile-select">Gracz · klasa ${player().grade}</label>
    <select id="profile-select" aria-label="Wybierz gracza">
      ${local.map(p=>`<option value="${esc(p.id)}" ${p.id===player().id?'selected':''}>${esc(p.name)}</option>`).join('')}
    </select></div>
    <div class="profile-actions"><button id="rename-player" class="secondary rename-player">Zmień imię</button>
      <button id="manage-profiles" class="secondary">+ Dodaj gracza</button></div></section>`;
}
function bindProfilePanel(){
  el('profile-select').onchange=e=>switchPlayer(e.target.value);
  el('rename-player').onclick=renamePlayer;
  el('manage-profiles').onclick=manageProfiles;
  el('profile-stats').onclick=profileStats;
}
function manageProfiles(){
  s=null;activeSubject=null;activeTopic=null;
  frame(`<main><section class="card profile-page"><span class="tag">Profile lokalne</span>
    <h1>Dodaj nowego gracza</h1><p>Każdy gracz ma własne wyniki i pytania do powtórki.</p>
    <div class="profile-edit"><label for="profile-name">Imię lub pseudonim</label>
      <input id="profile-name" type="text" maxlength="32" autocomplete="off" placeholder="Wpisz imię">
      <label for="profile-grade">Klasa</label><select id="profile-grade">
        ${profiles.grades.map(n=>`<option value="${n}" ${n===player().grade?'selected':''}>Klasa ${n}</option>`).join('')}
      </select>
      <div class="profile-actions"><button id="profile-add" class="primary">Dodaj gracza</button></div>
      <p id="profile-message" role="status"></p></div><button id="home" class="secondary">Wróć do menu</button>
    </section></main>`,true);
  el('profile-add').onclick=()=>{
    try{
      profiles.add(data,el('profile-name').value,Number(el('profile-grade').value||player().grade));
      store();home();
    }catch(error){el('profile-message').textContent=error.message;}
  };
  el('home').onclick=home;
}
function topicReference(t){
  if(!t.book)return '';
  return '<div class="topic-reference"><strong>'+esc(t.book)+'</strong><span>'+esc([t.bookDescription,t.publisher].filter(Boolean).join(' · '))+'</span>'+(t.pages?'<span class="topic-pages">Strony '+esc(t.pages)+'</span>':'')+'</div>';
}
function openSubject(id){
  const sub=subjects.find(x=>x.id===id);if(!sub){home();return;}
  s=null;activeSubject=id;activeTopic=null;
  const list=topicsFor(modules,id).sort((a,b)=>Number(!!b.isReview)-Number(!!a.isReview));
  if(younger()&&id==='math')openMath(sub,list);
  else frame('<main><button id="all-subjects" class="secondary subject-back">‹ Wszystkie przedmioty</button><div class="hero subject-hero"><span class="subject-icon subject-'+esc(sub.color)+'">'+esc(sub.icon)+'</span><div><span class="tag">Klasa '+player().grade+' · Tyczyn</span><h1>'+esc(sub.name)+'</h1><p>Wybierz temat.</p></div></div>'+(list.length?'<div class="topic-list">'+list.map(t=>{const quizzes=topicModules(modules,t.id);return '<button class="topic-card" data-topic="'+esc(t.id)+'"><div class="topic-content"><span class="tag">'+(t.number?'Temat '+esc(t.number):t.isReview?'Dział IV':'Materiały')+(t.unit?' · '+esc(t.unit):'')+'</span><h2>'+esc(t.title)+'</h2>'+topicReference(t)+'<span class="topic-count">'+(t.isReview?'2 arkusze na ocenę · quizy po 7, 21 lub 35 pytań · bez obliczeń':primaryCount(quizzes)+' pytań · '+quizzes.length+' zestawów quizów')+'</span></div><span class="subject-arrow" aria-hidden="true">›</span></button>';}).join('')+'</div>':'<section class="card empty-subject"><h2>W przygotowaniu</h2><p>W tym przedmiocie nie ma jeszcze pytań. Nowe rozdziały pojawią się po dodaniu materiałów.</p></section>')+'</main>',true);
  el('back').onclick=home;el('all-subjects').onclick=home;
  root.querySelectorAll('[data-topic]').forEach(b=>b.onclick=()=>openTopic(id,b.dataset.topic));
}
function populationIntro(){
  return `<section class="pop-study">
    <details>
      <summary>Przypomnij sobie wzory i przykład</summary>
      <p><strong>PN = U − Z</strong> &nbsp; Od liczby urodzeń odejmij liczbę zgonów. Wynik podaj w osobach.</p>
      <p><strong>W<sub>PN</sub> = (PN : L) · 1000</strong> &nbsp; L to liczba mieszkańców. Wynik w promilach (‰) opisuje różnicę na każdy tysiąc osób.</p>
      <p>Wśród 10 000 mieszkańców urodziło się 80 dzieci, a zmarło 110 osób. PN wyniósł 80 − 110 = −30 osób. Współczynnik to (−30 : 10 000) · 1000 = −3‰.</p>
      <p>Na 1000 mieszkańców zgonów było o 3 więcej niż urodzeń. Do pełnej zmiany liczby ludności dolicz jeszcze przyjazdy i odejmij wyjazdy.</p>
    </details>
    <label class="pop-recall"><input type="checkbox" id="pop-recall" ${player().populationRecall?'checked':''}>
      <span><strong>Najpierw odpowiedz z pamięci</strong><small>Warianty A–F zobaczysz dopiero po naciśnięciu przycisku.</small></span>
    </label>
  </section>`;
}
function openTopic(subjectId,topicId){
  const sub=subjects.find(x=>x.id===subjectId);
  const t=topicsFor(modules,subjectId).find(x=>x.id===topicId);
  if(!sub||!t){openSubject(subjectId);return;}
  s=null;activeSubject=subjectId;activeTopic=topicId;
  const list=topicModules(modules,topicId);
  if(younger()&&subjectId==='math'){
    frame('<main class="math-start"><nav class="topic-breadcrumb"><button id="all-subjects" class="secondary subject-back">‹ Przedmioty</button><button id="all-topics" class="secondary subject-back">‹ Matematyka</button></nav>'+list.map(chapterCard).join('')+'</main>',true);
  }else if(t.isReview){
    frame('<main class="pop-learn heart-learn"><nav class="topic-breadcrumb"><button id="all-subjects" class="secondary subject-back">‹ Przedmioty</button><button id="all-topics" class="secondary subject-back">‹ Biologia</button></nav><section class="pop-head"><span>DZIAŁ IV · TEMATY 1–7</span><h1>Układ krążenia</h1><p>Krew, serce, naczynia, limfa i odporność</p></section>'+window.ChapterExam.intro(player())+'<div class="modules">'+list.map(chapterCard).join('')+'</div></main>',true);
    window.ChapterExam.bind({player:player(),frame,el,save:store,leave:()=>openTopic(subjectId,topicId)});
  }else if(biologyLessons[topicId]){
    const {lesson,setting,input}=biologyLessons[topicId];
    frame(`<main class="pop-learn heart-learn">
      <nav class="topic-breadcrumb" aria-label="Nawigacja"><button id="all-subjects" class="secondary subject-back">‹ Przedmioty</button><button id="all-topics" class="secondary subject-back">‹ Biologia</button></nav>
      <section class="pop-head"><span>BIOLOGIA &nbsp; / &nbsp; KLASA 7</span>
      <h1>${esc(t.title)}</h1><p>Układ krążenia · str. ${esc(t.pages)} &nbsp; / &nbsp; ${primaryCount(list)} pytań</p></section>
      <section class="pop-study">
        ${lesson.intro()}
        <label class="pop-recall"><input type="checkbox" id="${input}" ${player()[setting]?'checked':''}>
          <span><strong>Najpierw odpowiedz z pamięci</strong><small>Spróbuj sam, a potem odsłoń odpowiedzi A–F.</small></span>
        </label>
      </section>
      <div id="hb-quizzes" class="modules">${list.map(chapterCard).join('')}</div>
    </main>`,true);
    el(input).onchange=e=>{player()[setting]=e.target.checked;store();};
    lesson.bind(el);
  }else if(topicId===population){
    frame(`<main class="pop-learn">
      <nav class="topic-breadcrumb" aria-label="Nawigacja"><button id="all-subjects" class="secondary subject-back">‹ Przedmioty</button><button id="all-topics" class="secondary subject-back">‹ Geografia</button></nav>
      <section class="pop-head"><span>GEOGRAFIA &nbsp; / &nbsp; TEMAT 2</span>
      <h1>${esc(t.title)}</h1><p>${esc(t.book)} · ${esc(t.publisher)} · str. ${esc(t.pages)} &nbsp; / &nbsp; ${primaryCount(list)} pytań</p></section>
      ${populationIntro()}
      <div class="modules">${list.map(chapterCard).join('')}</div>
    </main>`,true);
    el('pop-recall').onchange=e=>{player().populationRecall=e.target.checked;store();};
  }else frame('<main><nav class="topic-breadcrumb" aria-label="Nawigacja"><button id="all-subjects" class="secondary subject-back">‹ Przedmioty</button><button id="all-topics" class="secondary subject-back">‹ '+esc(sub.name)+'</button></nav><section class="card topic-heading"><span class="tag">'+esc(sub.name)+(t.number?' · Temat '+esc(t.number):'')+'</span><h1>'+esc(t.title)+'</h1>'+(t.unit?'<p>'+esc(t.unit)+'</p>':'')+topicReference(t)+'<p class="topic-count">'+primaryCount(list)+' pytań · wybierz zestaw ćwiczeń</p></section><div class="modules">'+list.map(chapterCard).join('')+'</div></main>',true);
  el('back').onclick=()=>openSubject(subjectId);
  el('all-subjects').onclick=home;
  el('all-topics').onclick=()=>openSubject(subjectId);
  root.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>start(list.find(m=>m.id===b.dataset.m),b.dataset.mode));
}
function returnToSubject(){const id=activeSubject,topic=activeTopic;if(id&&topic)openTopic(id,topic);else if(id)openSubject(id);else home();}
function renamePlayer(){
  s=null;activeSubject=null;activeTopic=null;
  const current=player();
  frame('<main><section class="card profile-page"><span class="tag">Edycja profilu</span><h1>Zmień imię gracza</h1><p>Aktualny gracz: <strong>'+esc(current.name)+'</strong>. Wszystkie dotychczasowe wyniki zostaną zachowane.</p><form id="rename-form" class="profile-edit"><label for="rename-name">Nowe imię lub pseudonim</label><input id="rename-name" type="text" maxlength="32" autocomplete="off" value="'+esc(current.name)+'" required><p id="rename-message" role="status"></p><button id="rename-save" type="submit" class="primary">Zapisz imię</button></form><button id="rename-cancel" class="secondary">Anuluj</button></section></main>',true);
  el('rename-form').onsubmit=e=>{
    e.preventDefault();
    const before=current.name;
    try{
      profiles.rename(data,el('rename-name').value);
      if(!store()){current.name=before;throw Error('Nie udało się zapisać imienia. Spróbuj ponownie.');}
      home();
    }catch(error){el('rename-message').textContent=error.message;}
  };
  el('rename-cancel').onclick=home;
  const input=el('rename-name');if(input.focus)input.focus();if(input.select)input.select();
}
function profileStats(){
  s=null;activeSubject=null;activeTopic=null;const records=modules.map(m=>({m,p:progress(m,false)})),sum=records.reduce((a,{p})=>{const t=profiles.totals(p);a.right+=t.right;a.wrong+=t.wrong;a.rounds+=p.rounds;return a;},{right:0,wrong:0,rounds:0});
  const answered=sum.right+sum.wrong,accuracy=answered?Math.round(sum.right*100/answered)+'%':'—';
  const history=records.flatMap(({m,p})=>p.history.map(r=>({...r,title:m.title,moduleId:m.id}))).sort((a,b)=>String(b.date).localeCompare(String(a.date))).slice(0,20);
  const recent=history.length?history.map((r,i)=>'<div class="history-row"><div><strong>'+esc(r.title)+'</strong><small>'+esc(new Date(r.date).toLocaleString('pl-PL'))+' · '+esc(r.moduleId==='bio4-review'&&r.mode!=='missed'?'Sprawdzian działowy':({all:'Pełny test',quick:'Szybka gra',short:'5 pytań na start',missed:'Powtórka'})[r.mode]||'Test')+'</small></div><div class="history-score"><strong>'+esc(r.correct)+'/'+esc(r.total)+' · '+esc(r.percent)+'%</strong>'+(Array.isArray(r.mistakes)?'<button id="history-review-'+i+'" class="history-review">Błędne odpowiedzi ('+r.mistakes.length+')</button>':'')+'</div></div>').join(''):'<p>Brak zapisanych rund. Rozpocznij test!</p>';
  frame('<main><section class="card profile-page"><span class="tag">Postępy gracza</span><h1>'+esc(player().name)+'</h1>'+stats([sum.rounds,'Ukończone rundy'],[answered,'Odpowiedzi'],[accuracy,'Skuteczność'])+'<p>Poprawne: '+sum.right+' · Błędne: '+sum.wrong+'. Ćwiczenia w testach mieszanych są liczone jako osobne próby.</p><h2 class="stats-heading">Wyniki według rozdziałów</h2>'+records.map(({m,p})=>{const t=profiles.totals(p),known=questions(m).filter(q=>p.attempts[q.id]?.right>0).length;return '<div class="chapter-stat"><strong>'+esc(m.title)+'</strong><small>'+known+'/'+questions(m).length+' zaliczonych · '+p.rounds+' rund · '+p.missed.length+' do powtórki</small><small>Rekord: '+p.best+'% · Skuteczność: '+(t.accuracy===null?'—':t.accuracy+'%')+' · Najlepsza seria: '+p.bestStreak+'</small></div>'}).join('')+'<h2 class="stats-heading">Ostatnie rundy</h2>'+recent+'<button id="home" class="secondary">Wróć do menu</button></section></main>',true);
  el('home').onclick=home;
  history.forEach((r,i)=>{const b=el('history-review-'+i);if(b)b.onclick=()=>reviewHistory(modules.find(m=>m.id===r.moduleId),r);});
}
function start(m,mode,only){
  if(!modules.includes(m))return home();
  activeSubject=subjectOf(m);activeTopic=topicOf(m);
  const deck=round(m,mode,only||(mode==='missed'?progress(m).missed:null));
  if(!deck.length){returnToSubject();return;}
  s={m,mode,deck,pos:0,correct:0,streak:0,bestStreak:0,wrong:[],mistakes:[],done:false};
  prepare();
}
function prepare(){const q=s.deck[s.pos];s.selected=null;s.revealed=false;s.zoom=hasMap(s.m,q)&&(q.zoomDefault??!!(q.point||q.small));s.choices=pickChoices(s.m,q);question()}
function map(module=s.m,q=s.deck[s.pos],zoom=s.zoom){const m=sourceModule(module,q),w=m.width,h=m.height,mapId=q.mapId??q.id;let view=[0,0,w,h];if(zoom){const a=q.point?120:190,b=a*.8;view=[Math.max(0,Math.min(w-a,q.x-a/2)),Math.max(0,Math.min(h-b,q.y-b/2)),a,b]}let paths=[...m.paths.filter(p=>p.id!==mapId),...m.paths.filter(p=>p.id===mapId)];return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+view.join(' ')+'" role="img" aria-label="Mapa z zaznaczonym miejscem"><rect width="'+w+'" height="'+h+'" fill="#dceef5"/>'+paths.map(p=>'<path d="'+p.d+'" fill="'+(p.id===mapId?'#ffb13b':p.id?'#eef1d9':'#d7dcde')+'" stroke="'+(p.id===mapId?'#8f5615':'#82939a')+'" stroke-width="'+(p.id===mapId?1.7:.7)+'" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>').join('')+(q.point?'<circle cx="'+q.x+'" cy="'+q.y+'" r="'+(zoom?2.8:5.5)+'" fill="#ffb13b" stroke="#7c450e" stroke-width="2" vector-effect="non-scaling-stroke"/><circle cx="'+q.x+'" cy="'+q.y+'" r="'+(zoom?6:10)+'" fill="none" stroke="#a95705" stroke-dasharray="3 3" stroke-width="1.5" vector-effect="non-scaling-stroke"/>':'')+'</svg>'}
function question(){
  const q=s.deck[s.pos],done=s.selected!==null,ok=s.selected===q.id;
  const origin=sourceModule(s.m,q),showMap=hasMap(s.m,q);
  const mapPanel=showMap?'<section class="card"><div class="maphead"><strong><i class="dot"></i>'+esc(q.mapLabel||"Zaznaczone państwo")+'</strong><button class="zoom" id="zoom">'+(s.zoom?'Cała mapa':'Przybliż')+'</button></div><div class="map" id="map">'+map()+'</div><p class="note">'+esc(origin.note||"Natural Earth • granice uproszczone • mikropaństwa oznaczone punktem.")+'</p></section>':'';
  const feedback=done?(ok?'Świetnie! Poprawna odpowiedź.':'Poprawna odpowiedź: '+esc(q.name)):'Wybierz jedną z sześciu odpowiedzi.';
  const reference=sourceText(origin,q);
  const source=done&&reference?'<div class="source-note">'+esc(reference)+'</div>':'';
  const recall=((activeTopic===population&&player().populationRecall)||(biologyLessons[activeTopic]&&player()[biologyLessons[activeTopic].setting]))&&!s.revealed&&!done;
  const long=younger()&&s.choices.some(c=>c.name.length>10);
  const panel=recall?`<div class="pop-pause">
      <p>${(biologyLessons[activeTopic]&&activeTopic!==heart)?'Odpowiedz własnymi słowami. Potem porównaj swoją odpowiedź z podanymi.':'Spróbuj odpowiedzieć własnymi słowami lub zapisz obliczenia.'}</p>
      <button id="show-options" class="primary">Pokaż odpowiedzi A–F</button>
    </div>`:`<div class="choices${long?' longer':''}">${s.choices.map((c,i)=>{
      const state=done?(c.id===q.id?' correct':c.id===s.selected?' wrong':' dim'):'';
      return `<button data-answer="${i}" class="choice${state}" ${done?'disabled':''}><span class="letter">${'ABCDEF'[i]}</span><span>${esc(c.name)}</span></button>`;
    }).join('')}</div>
    <div aria-live="polite" class="feedback ${done?(ok?'good':'bad'):''}">${feedback}${done&&q.explanation?'<div class="explanation">'+esc(q.explanation)+'</div>':''}${source}</div>
    <button id="next" class="primary" ${done?'':'disabled'}>${s.pos+1===s.deck.length?'Zobacz wynik':'Następne pytanie'} ›</button>`;
  frame(`<main${activeTopic===population?' class="pop-play"':activeSubject==='biology'?' class="pop-play heart-play"':''}>
    <div class="status"><span>Pytanie ${s.pos+1} z ${s.deck.length}</span><span>✓ ${s.correct} pkt · Seria: ${s.streak}</span></div>
    <div class="track"><div style="width:${100*(s.pos+(done?1:0))/s.deck.length}%"></div></div>
    <div class="play${showMap?'':' text-play'}">${mapPanel}<section class="card answers">
      ${q.category?'<span class="tag">'+esc(q.category)+'</span>':''}
      <h1>${esc(q.prompt||'Jak nazywa się to państwo?')}</h1>
      ${q.context?'<p class="question-context">'+esc(q.context)+'</p>':''}${picture(q)}${panel}
    </section></div></main>`,true);
  if(recall){
    el('show-options').onclick=()=>{s.revealed=true;question();};
    return;
  }
  if(showMap)el('zoom').onclick=()=>{s.zoom=!s.zoom;el('map').innerHTML=map();el('zoom').textContent=s.zoom?'Cała mapa':'Przybliż'};
  root.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>answer(s.choices[Number(b.dataset.answer)].id));
  el('next').onclick=()=>{if(s.selected===null)return;if(s.pos+1===s.deck.length)finish();else{s.pos++;prepare()}};
}
function answer(id){if(s.selected!==null||!s.choices.some(c=>c.id===id))return;const q=s.deck[s.pos],p=progress(s.m),a=p.attempts[q.id]||{right:0,wrong:0};s.selected=id;if(id===q.id){s.correct++;s.streak++;s.bestStreak=Math.max(s.streak,s.bestStreak);a.right++;p.missed=p.missed.filter(x=>x!==q.id)}else{s.streak=0;s.wrong.push(q.id);s.mistakes.push({qId:q.id,number:s.pos+1,chosen:s.choices.find(c=>c.id===id).name,correct:q.name,chosenLetter:'ABCDEF'[s.choices.findIndex(c=>c.id===id)],correctLetter:'ABCDEF'[s.choices.findIndex(c=>c.id===q.id)],zoom:s.zoom});a.wrong++;if(!p.missed.includes(q.id))p.missed.push(q.id)}p.attempts[q.id]=a;store();question();
  if(younger()||activeTopic===population||activeSubject==='biology')el('next').scrollIntoView?.({block:'nearest'});
}
function mistakeCards(module,mistakes){
  if(!mistakes.length)return '<p class="review-empty">Brawo! Wszystkie odpowiedzi były poprawne.</p>';
  const all=questions(module);
  return '<div class="mistakes-list">'+mistakes.map(entry=>{
    const q=all.find(x=>x.id===entry.qId);
    const prompt=q?.prompt||(q?'Jak nazywa się to państwo?':'Pytanie z wcześniejszej wersji gry');
    const mapHTML=q&&hasMap(module,q)?'<div class="map review-map">'+map(module,q,entry.zoom)+'</div>':'';
    return '<article class="mistake-card"><span class="tag">Pytanie '+esc(entry.number)+(q?.category?' · '+esc(q.category):'')+'</span><h3>'+esc(prompt)+'</h3>'+(q?.context?'<p>'+esc(q.context)+'</p>':'')+mapHTML+picture(q)+'<div class="review-answer review-wrong"><span>✗ Twoja odpowiedź</span><strong>'+esc(entry.chosenLetter)+'. '+esc(entry.chosen)+'</strong></div><div class="review-answer review-right"><span>✓ Poprawna odpowiedź</span><strong>'+esc(entry.correctLetter)+'. '+esc(entry.correct)+'</strong></div>'+(q?.explanation?'<p class="explanation">'+esc(q.explanation)+'</p>':'')+(q&&sourceText(sourceModule(module,q),q)?'<p class="source-note">'+esc(sourceText(sourceModule(module,q),q))+'</p>':'')+'</article>';
  }).join('')+'</div>';
}
function finish(){
  if(s.done)return;
  s.done=true;const p=progress(s.m),pct=Math.round(s.correct*100/s.deck.length);
  profiles.recordRound(p,{date:new Date().toISOString(),mode:s.mode,correct:s.correct,total:s.deck.length,percent:pct,streak:s.bestStreak,mistakes:s.mistakes.map(x=>({...x}))});
  store();showResult('summary');
}
function showResult(tab='summary'){
  const errors=tab==='errors',pct=Math.round(s.correct*100/s.deck.length),num=s.mistakes.length;
  frame('<main><section class="card result result-review"><span class="tag">Runda zakończona</span><div class="result-tabs" role="group" aria-label="Wynik testu"><button id="tab-summary" aria-pressed="'+(!errors)+'">Wynik</button><button id="tab-errors" aria-pressed="'+errors+'">Błędne odpowiedzi ('+num+')</button></div>'+(errors?'<h2>Sprawdź swoje błędy</h2>'+mistakeCards(s.m,s.mistakes):'<div class="score">'+pct+'%</div><h2>'+s.correct+' z '+s.deck.length+' poprawnych</h2>'+stats([s.correct,'Poprawne'],[num,'Błędy'],[s.bestStreak,'Najlepsza seria'])+(num?'<button id="review-errors" class="secondary">Zobacz, co zaznaczyłeś i jaka była poprawna odpowiedź ›</button>':'<h2>Brawo! Wszystko dobrze!</h2>'))+(num?'<button id="repeat" class="primary review-repeat">Powtórz tylko błędy</button>':'')+'<button id="again" class="secondary">Zagraj ponownie</button><button id="home" class="secondary">Wróć do zestawu</button></section></main>',true);
  el('tab-summary').onclick=()=>showResult('summary');el('tab-errors').onclick=()=>showResult('errors');
  if(el('review-errors'))el('review-errors').onclick=()=>showResult('errors');
  if(el('repeat'))el('repeat').onclick=()=>start(s.m,'missed',s.wrong);
  el('again').onclick=()=>start(s.m,s.mode,s.mode==='missed'?s.deck.map(c=>c.id):null);
  el('home').onclick=returnToSubject;
}
function reviewHistory(module,round){
  if(!module||!Array.isArray(round?.mistakes)){profileStats();return;}
  s=null;activeSubject=null;activeTopic=null;
  frame('<main><section class="card result result-review"><span class="tag">Historia gracza · '+esc(player().name)+'</span><h1>'+esc(module.title)+'</h1><p>'+esc(new Date(round.date).toLocaleString('pl-PL'))+' · '+esc(round.correct)+'/'+esc(round.total)+' poprawnych</p><h2>Błędne odpowiedzi ('+round.mistakes.length+')</h2>'+mistakeCards(module,round.mistakes)+'<button id="history-back" class="secondary">Wróć do statystyk</button></section></main>',true);
  el('back').onclick=profileStats;el('history-back').onclick=profileStats;
}
home();
})();