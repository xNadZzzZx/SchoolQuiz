(() => {
'use strict';
const modules=window.QUIZ_MODULES||[],root=document.getElementById('app'),profiles=window.SchoolQuizProfiles;
let data=profiles.load(localStorage),s=null,storageOK=profiles.save(localStorage,data);
const player=()=>profiles.active(data);
const {subjects,subjectOf,chapters,primaryCount,topicOf,topicsFor,topicModules,sourceOf}=window.SchoolQuizSubjects;
let activeSubject=null,activeTopic=null;
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const {questions,shuffle,pickChoices,sourceModule,hasMap}=window.QuizCore;
function progress(m){return profiles.progress(data,m.id)}
function store(){storageOK=profiles.save(localStorage,data);return storageOK;}
const el=id=>document.getElementById(id);
function frame(html,back=false){root.innerHTML='<header><div class="brand"><img class="brand-icon" src="brand.webp" alt=""><div><span>SchoolQuiz</span><small class="header-player">Klasa 7 · Tyczyn · '+esc(player().name)+'</small></div></div>'+(back?'<button id="back">Menu</button>':'')+'</header>'+html;if(back)el('back').onclick=()=>{if(s&&!s.done&&!confirm('Przerwać rundę?'))return;returnToSubject()}}
function stats(a,b,c){return '<div class="stats">'+[a,b,c].map(x=>'<div class="stat"><strong>'+esc(x[0])+'</strong><small>'+esc(x[1])+'</small></div>').join('')+'</div>'}
function sourceText(m,q){const src=sourceOf(m,q);return src.pages?'Podręcznik, str. '+src.pages+(src.book?' · '+src.book:''):src.book;}
function chapterCard(m){const p=progress(m),known=questions(m).filter(q=>p.attempts[q.id]?.right>0).length;return '<section class="card module"><span class="tag">'+esc(m.subject)+'</span><h2>'+esc(m.title)+'</h2><p>'+esc(m.description)+' • 6 odpowiedzi</p>'+(sourceText(m)?'<p class="chapter-source">'+esc(sourceText(m))+'</p>':'')+stats([known+'/'+questions(m).length,'Zaliczone'],[p.best+'%','Rekord'],[p.missed.length,'Do powtórki'])+'<button class="mode" data-m="'+m.id+'" data-mode="all"><strong>Pełny test</strong><span>Wszystkie pytania w losowej kolejności</span></button><button class="mode" data-m="'+m.id+'" data-mode="quick"><strong>Szybka gra</strong><span>15 losowych pytań</span></button><button class="mode" data-m="'+m.id+'" data-mode="missed" '+(p.missed.length?'':'disabled')+'><strong>Powtórka błędów</strong><span>'+p.missed.length+' pytań do utrwalenia</span></button></section>'}
function home(){
  s=null;activeSubject=null;activeTopic=null;
  frame('<main><div class="hero school-hero"><img class="hero-logo" src="brand.webp" alt="Logo SchoolQuiz"><div><span class="tag">Klasa 7 · Tyczyn</span><h1>Wybierz przedmiot</h1><p>Odkrywaj. Zgaduj. Zapamiętuj.</p></div></div>'+profilePanel()+'<div class="subjects-grid">'+subjects.map(sub=>{
    const list=chapters(modules,sub.id),n=primaryCount(list);
    return '<button class="subject-card subject-'+esc(sub.color)+'" data-subject="'+esc(sub.id)+'"><span class="subject-icon" aria-hidden="true">'+esc(sub.icon)+'</span><span class="subject-copy"><strong>'+esc(sub.name)+'</strong><small>'+esc(sub.description)+'</small><span class="subject-count">'+(n?n+' pytań':'W przygotowaniu')+'</span></span><span class="subject-arrow" aria-hidden="true">›</span></button>';
  }).join('')+'</div><p class="note">Postępy przechowywane lokalnie na urządzeniu.</p></main>');
  bindProfilePanel();
  root.querySelectorAll('[data-subject]').forEach(b=>b.onclick=()=>openSubject(b.dataset.subject));
}
function topicReference(t){
  if(!t.book)return '';
  return '<div class="topic-reference"><strong>'+esc(t.book)+'</strong><span>'+esc([t.bookDescription,t.publisher].filter(Boolean).join(' · '))+'</span>'+(t.pages?'<span class="topic-pages">Strony '+esc(t.pages)+'</span>':'')+'</div>';
}
function openSubject(id){
  const sub=subjects.find(x=>x.id===id);if(!sub){home();return;}
  s=null;activeSubject=id;activeTopic=null;
  const list=topicsFor(modules,id);
  frame('<main><button id="all-subjects" class="secondary subject-back">‹ Wszystkie przedmioty</button><div class="hero subject-hero"><span class="subject-icon subject-'+esc(sub.color)+'">'+esc(sub.icon)+'</span><div><span class="tag">Klasa 7 · Tyczyn</span><h1>'+esc(sub.name)+'</h1><p>Wybierz temat z podręcznika.</p></div></div>'+(list.length?'<div class="topic-list">'+list.map(t=>{const quizzes=topicModules(modules,t.id);return '<button class="topic-card" data-topic="'+esc(t.id)+'"><div class="topic-content"><span class="tag">'+(t.number?'Temat '+esc(t.number):'Materiały')+(t.unit?' · '+esc(t.unit):'')+'</span><h2>'+esc(t.title)+'</h2>'+topicReference(t)+'<span class="topic-count">'+primaryCount(quizzes)+' pytań · '+quizzes.length+' zestawów quizów</span></div><span class="subject-arrow" aria-hidden="true">›</span></button>';}).join('')+'</div>':'<section class="card empty-subject"><h2>W przygotowaniu</h2><p>W tym przedmiocie nie ma jeszcze pytań. Nowe rozdziały pojawią się po dodaniu materiałów.</p></section>')+'</main>',true);
  el('back').onclick=home;el('all-subjects').onclick=home;
  root.querySelectorAll('[data-topic]').forEach(b=>b.onclick=()=>openTopic(id,b.dataset.topic));
}
function openTopic(subjectId,topicId){
  const sub=subjects.find(x=>x.id===subjectId);
  const t=topicsFor(modules,subjectId).find(x=>x.id===topicId);
  if(!sub||!t){openSubject(subjectId);return;}
  s=null;activeSubject=subjectId;activeTopic=topicId;
  const list=topicModules(modules,topicId);
  frame('<main><nav class="topic-breadcrumb" aria-label="Nawigacja"><button id="all-subjects" class="secondary subject-back">‹ Przedmioty</button><button id="all-topics" class="secondary subject-back">‹ '+esc(sub.name)+'</button></nav><section class="card topic-heading"><span class="tag">'+esc(sub.name)+(t.number?' · Temat '+esc(t.number):'')+'</span><h1>'+esc(t.title)+'</h1>'+(t.unit?'<p>'+esc(t.unit)+'</p>':'')+topicReference(t)+'<p class="topic-count">'+primaryCount(list)+' pytań · wybierz zestaw ćwiczeń</p></section><div class="modules">'+list.map(chapterCard).join('')+'</div></main>',true);
  el('back').onclick=()=>openSubject(subjectId);
  el('all-subjects').onclick=home;
  el('all-topics').onclick=()=>openSubject(subjectId);
  root.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>start(list.find(m=>m.id===b.dataset.m),b.dataset.mode));
}
function returnToSubject(){const id=activeSubject,topic=activeTopic;if(id&&topic)openTopic(id,topic);else if(id)openSubject(id);else home();}
function profilePanel(){
  return '<section class="card player-card"><div class="player-select"><label for="profile-select"><strong>Aktualny gracz</strong></label><select id="profile-select" aria-label="Wybierz gracza">'+data.players.map(p=>'<option value="'+esc(p.id)+'" '+(p.id===player().id?'selected':'')+'>'+esc(p.name)+'</option>').join('')+'</select></div><div class="profile-actions"><button id="rename-player" class="secondary rename-player">✎ Zmień imię</button><button id="manage-profiles" class="secondary">+ Dodaj gracza</button><button id="profile-stats" class="secondary">Statystyki</button></div>'+(storageOK?'':'<p class="storage-warning">Nie udało się zapisać danych na urządzeniu.</p>')+'</section>';
}
function bindProfilePanel(){
  el('profile-select').onchange=e=>{if(profiles.select(data,e.target.value)){store();home();}};
  el('rename-player').onclick=renamePlayer;
  el('manage-profiles').onclick=manageProfiles;
  el('profile-stats').onclick=profileStats;
}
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
function manageProfiles(){
  s=null;activeSubject=null;activeTopic=null;frame('<main><section class="card profile-page"><span class="tag">Profile lokalne</span><h1>Dodaj nowego gracza</h1><p>Każdy gracz ma oddzielne wyniki i pytania do powtórki.</p>'+profilePanel()+'<div class="profile-edit"><label for="profile-name">Imię lub pseudonim nowego gracza</label><input id="profile-name" type="text" maxlength="32" autocomplete="off" placeholder="np. Gracz 2"><div class="profile-actions"><button id="profile-add" class="primary">Dodaj gracza</button></div><p id="profile-message" role="status"></p></div><button id="home" class="secondary">Wróć do menu</button></section></main>',true);
  bindProfilePanel();
  const change=fn=>{try{fn(data,el('profile-name').value);store();manageProfiles();}catch(e){el('profile-message').textContent=e.message;}};
  el('profile-add').onclick=()=>change(profiles.add);
  el('home').onclick=home;
}
function profileStats(){
  s=null;activeSubject=null;activeTopic=null;const records=modules.map(m=>({m,p:progress(m)})),sum=records.reduce((a,{p})=>{const t=profiles.totals(p);a.right+=t.right;a.wrong+=t.wrong;a.rounds+=p.rounds;return a;},{right:0,wrong:0,rounds:0});
  const answered=sum.right+sum.wrong,accuracy=answered?Math.round(sum.right*100/answered)+'%':'—';
  const history=records.flatMap(({m,p})=>p.history.map(r=>({...r,title:m.title,moduleId:m.id}))).sort((a,b)=>String(b.date).localeCompare(String(a.date))).slice(0,20);
  const recent=history.length?history.map((r,i)=>'<div class="history-row"><div><strong>'+esc(r.title)+'</strong><small>'+esc(new Date(r.date).toLocaleString('pl-PL'))+' · '+esc(({all:'Pełny test',quick:'Szybka gra',missed:'Powtórka'})[r.mode]||'Test')+'</small></div><div class="history-score"><strong>'+esc(r.correct)+'/'+esc(r.total)+' · '+esc(r.percent)+'%</strong>'+(Array.isArray(r.mistakes)?'<button id="history-review-'+i+'" class="history-review">Błędne odpowiedzi ('+r.mistakes.length+')</button>':'')+'</div></div>').join(''):'<p>Brak zapisanych rund. Rozpocznij test!</p>';
  frame('<main><section class="card profile-page"><span class="tag">Postępy gracza</span><h1>'+esc(player().name)+'</h1>'+stats([sum.rounds,'Ukończone rundy'],[answered,'Odpowiedzi'],[accuracy,'Skuteczność'])+'<p>Poprawne: '+sum.right+' · Błędne: '+sum.wrong+'. Ćwiczenia w testach mieszanych są liczone jako osobne próby.</p><h2 class="stats-heading">Wyniki według rozdziałów</h2>'+records.map(({m,p})=>{const t=profiles.totals(p),known=questions(m).filter(q=>p.attempts[q.id]?.right>0).length;return '<div class="chapter-stat"><strong>'+esc(m.title)+'</strong><small>'+known+'/'+questions(m).length+' zaliczonych · '+p.rounds+' rund · '+p.missed.length+' do powtórki</small><small>Rekord: '+p.best+'% · Skuteczność: '+(t.accuracy===null?'—':t.accuracy+'%')+' · Najlepsza seria: '+p.bestStreak+'</small></div>'}).join('')+'<h2 class="stats-heading">Ostatnie rundy</h2>'+recent+'<button id="home" class="secondary">Wróć do menu</button></section></main>',true);
  el('home').onclick=home;
  history.forEach((r,i)=>{const b=el('history-review-'+i);if(b)b.onclick=()=>reviewHistory(modules.find(m=>m.id===r.moduleId),r);});
}
function start(m,mode,only){activeSubject=subjectOf(m);activeTopic=topicOf(m);let ids=only||(mode==='missed'?progress(m).missed:questions(m).map(c=>c.id)),deck=shuffle(questions(m).filter(c=>ids.includes(c.id)));if(mode==='quick'&&!only)deck=deck.slice(0,15);if(!deck.length){returnToSubject();return}s={m,mode,deck,pos:0,correct:0,streak:0,bestStreak:0,wrong:[],mistakes:[],done:false};prepare()}
function prepare(){const q=s.deck[s.pos];s.selected=null;s.zoom=hasMap(s.m,q)&&(q.zoomDefault??!!(q.point||q.small));s.choices=pickChoices(s.m,q);question()}
function map(module=s.m,q=s.deck[s.pos],zoom=s.zoom){const m=sourceModule(module,q),w=m.width,h=m.height,mapId=q.mapId??q.id;let view=[0,0,w,h];if(zoom){const a=q.point?120:190,b=a*.8;view=[Math.max(0,Math.min(w-a,q.x-a/2)),Math.max(0,Math.min(h-b,q.y-b/2)),a,b]}let paths=[...m.paths.filter(p=>p.id!==mapId),...m.paths.filter(p=>p.id===mapId)];return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+view.join(' ')+'" role="img" aria-label="Mapa z zaznaczonym miejscem"><rect width="'+w+'" height="'+h+'" fill="#dceef5"/>'+paths.map(p=>'<path d="'+p.d+'" fill="'+(p.id===mapId?'#ffb13b':p.id?'#eef1d9':'#d7dcde')+'" stroke="'+(p.id===mapId?'#8f5615':'#82939a')+'" stroke-width="'+(p.id===mapId?1.7:.7)+'" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>').join('')+(q.point?'<circle cx="'+q.x+'" cy="'+q.y+'" r="'+(zoom?2.8:5.5)+'" fill="#ffb13b" stroke="#7c450e" stroke-width="2" vector-effect="non-scaling-stroke"/><circle cx="'+q.x+'" cy="'+q.y+'" r="'+(zoom?6:10)+'" fill="none" stroke="#a95705" stroke-dasharray="3 3" stroke-width="1.5" vector-effect="non-scaling-stroke"/>':'')+'</svg>'}
function question(){
  const q=s.deck[s.pos],done=s.selected!==null,ok=s.selected===q.id;
  const origin=sourceModule(s.m,q),showMap=hasMap(s.m,q);
  const mapPanel=showMap?'<section class="card"><div class="maphead"><strong><i class="dot"></i>'+esc(q.mapLabel||"Zaznaczone państwo")+'</strong><button class="zoom" id="zoom">'+(s.zoom?'Cała mapa':'Przybliż')+'</button></div><div class="map" id="map">'+map()+'</div><p class="note">'+esc(origin.note||"Natural Earth • granice uproszczone • mikropaństwa oznaczone punktem.")+'</p></section>':'';
  const feedback=done?(ok?'Świetnie! Poprawna odpowiedź.':'Poprawna odpowiedź: '+esc(q.name)+'.'):'Wybierz jedną z sześciu odpowiedzi.';
  const reference=sourceText(origin,q);
  const source=done&&reference?'<div class="source-note">'+esc(reference)+'</div>':'';
  frame('<main><div class="status"><span>Pytanie '+(s.pos+1)+' z '+s.deck.length+'</span><span>✓ '+s.correct+' pkt · Seria: '+s.streak+'</span></div><div class="track"><div style="width:'+(100*(s.pos+(done?1:0))/s.deck.length)+'%"></div></div><div class="play'+(showMap?'':' text-play')+'">'+mapPanel+'<section class="card answers">'+(q.category?'<span class="tag">'+esc(q.category)+'</span>':'')+'<h1>'+esc(q.prompt||"Jak nazywa się to państwo?")+'</h1>'+(q.context?'<p class="question-context">'+esc(q.context)+'</p>':'')+'<div class="choices">'+s.choices.map((c,i)=>'<button data-answer="'+i+'" class="choice'+(done?(c.id===q.id?' correct':c.id===s.selected?' wrong':' dim'):'')+'" '+(done?'disabled':'')+'><span class="letter">'+'ABCDEF'[i]+'</span><span>'+esc(c.name)+'</span></button>').join('')+'</div><div aria-live="polite" class="feedback '+(done?(ok?'good':'bad'):'')+'">'+feedback+(done&&q.explanation?'<div class="explanation">'+esc(q.explanation)+'</div>':'')+source+'</div><button id="next" class="primary" '+(done?'':'disabled')+'>'+(s.pos+1===s.deck.length?'Zobacz wynik':'Następne pytanie')+' ›</button></section></div></main>',true);
  if(showMap)el('zoom').onclick=()=>{s.zoom=!s.zoom;el('map').innerHTML=map();el('zoom').textContent=s.zoom?'Cała mapa':'Przybliż'};
  root.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>answer(s.choices[Number(b.dataset.answer)].id));
  el('next').onclick=()=>{if(s.selected===null)return;if(s.pos+1===s.deck.length)finish();else{s.pos++;prepare()}};
}
function answer(id){if(s.selected!==null||!s.choices.some(c=>c.id===id))return;const q=s.deck[s.pos],p=progress(s.m),a=p.attempts[q.id]||{right:0,wrong:0};s.selected=id;if(id===q.id){s.correct++;s.streak++;s.bestStreak=Math.max(s.streak,s.bestStreak);a.right++;p.missed=p.missed.filter(x=>x!==q.id)}else{s.streak=0;s.wrong.push(q.id);s.mistakes.push({qId:q.id,number:s.pos+1,chosen:s.choices.find(c=>c.id===id).name,correct:q.name,chosenLetter:'ABCDEF'[s.choices.findIndex(c=>c.id===id)],correctLetter:'ABCDEF'[s.choices.findIndex(c=>c.id===q.id)],zoom:s.zoom});a.wrong++;if(!p.missed.includes(q.id))p.missed.push(q.id)}p.attempts[q.id]=a;store();question()}
function mistakeCards(module,mistakes){
  if(!mistakes.length)return '<p class="review-empty">Brawo! Wszystkie odpowiedzi były poprawne.</p>';
  const all=questions(module);
  return '<div class="mistakes-list">'+mistakes.map(entry=>{
    const q=all.find(x=>x.id===entry.qId);
    const prompt=q?.prompt||(q?'Jak nazywa się to państwo?':'Pytanie z wcześniejszej wersji gry');
    const mapHTML=q&&hasMap(module,q)?'<div class="map review-map">'+map(module,q,entry.zoom)+'</div>':'';
    return '<article class="mistake-card"><span class="tag">Pytanie '+esc(entry.number)+(q?.category?' · '+esc(q.category):'')+'</span><h3>'+esc(prompt)+'</h3>'+(q?.context?'<p>'+esc(q.context)+'</p>':'')+mapHTML+'<div class="review-answer review-wrong"><span>✗ Twoja odpowiedź</span><strong>'+esc(entry.chosenLetter)+'. '+esc(entry.chosen)+'</strong></div><div class="review-answer review-right"><span>✓ Poprawna odpowiedź</span><strong>'+esc(entry.correctLetter)+'. '+esc(entry.correct)+'</strong></div>'+(q?.explanation?'<p class="explanation">'+esc(q.explanation)+'</p>':'')+(q&&sourceText(sourceModule(module,q),q)?'<p class="source-note">'+esc(sourceText(sourceModule(module,q),q))+'</p>':'')+'</article>';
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
  frame('<main><section class="card result result-review"><span class="tag">Runda zakończona</span><div class="result-tabs" role="group" aria-label="Wynik testu"><button id="tab-summary" aria-pressed="'+(!errors)+'">Wynik</button><button id="tab-errors" aria-pressed="'+errors+'">Błędne odpowiedzi ('+num+')</button></div>'+(errors?'<h2>Sprawdź swoje błędy</h2>'+mistakeCards(s.m,s.mistakes):'<div class="score">'+pct+'%</div><h2>'+s.correct+' z '+s.deck.length+' poprawnych</h2>'+stats([s.correct,'Poprawne'],[num,'Błędy'],[s.bestStreak,'Najlepsza seria'])+(num?'<button id="review-errors" class="secondary">Zobacz, co zaznaczyłeś i jaka była poprawna odpowiedź ›</button>':'<h2>Brawo! Wszystko dobrze!</h2>'))+(num?'<button id="repeat" class="primary review-repeat">Powtórz tylko błędy</button>':'')+'<button id="again" class="secondary">Zagraj ponownie</button><button id="home" class="secondary">Wróć do rozdziałów</button></section></main>',true);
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