/* Curriculum by grade. Older modules without a grade belong to grade 7. */
(() => {
  const subjects=[
    {id:'geography',name:'Geografia',icon:'🌍',color:'geo',description:'Mapy, podział Polski i zmiany liczby ludności'},
    {id:'math',name:'Matematyka',icon:'➗',color:'math',description:'Obliczenia, algebra i geometria'},
    {id:'physics',name:'Fizyka',icon:'⚛',color:'physics',description:'Zjawiska, jednostki i zadania'},
    {id:'chemistry',name:'Chemia',icon:'⚗',color:'chemistry',description:'Pierwiastki, związki i reakcje'},
    {id:'biology',name:'Biologia',icon:'🌿',color:'biology',description:'Układ krążenia i odporność · 7 tematów'},
    {id:'history',name:'Historia',icon:'🏛',color:'history',description:'Wydarzenia, daty i postacie'},
    {id:'polish',name:'Język polski',icon:'📖',color:'polish',description:'Lektury, gramatyka i słownictwo'},
    {id:'english',name:'Język angielski',icon:'ABC',color:'english',description:'Słownictwo i gramatyka'},
    {id:'other',name:'Pozostałe przedmioty',icon:'＋',color:'other',description:'Kolejne materiały szkolne'}
  ];
  const younger=[
    {...subjects[1],icon:'×',description:'Liczby, figury, czas i miary'},
    {...subjects[6],description:'Czytanie i ortografia'},
    {...subjects[7],description:'Słówka i zwroty'},
    {id:'nature',name:'Przyroda',icon:'🌿',color:'biology',description:'Zwierzęta i rośliny'},
    subjects[8]
  ];
  const subjectsFor=grade=>grade===3?younger:subjects;
  const forGrade=(modules,grade)=>modules.filter(m=>(m.grade??7)===grade);
  const existing=['europe','poland-regions','poland-cities','poland-mixed','geography-theory','all-mixed'];
  const subjectOf=m=>m.subjectId||(existing.includes(m.id)?'geography':'other');
  const chapters=(modules,id)=>modules.filter(m=>subjectOf(m)===id);
  const primaryCount=modules=>modules.filter(m=>!['poland-mixed','all-mixed'].includes(m.id)&&!m.isAggregate).reduce((sum,m)=>sum+(m.questions||m.countries||[]).length,0);
  // Bibliography and lesson metadata are deliberately separate from quiz IDs,
  // so moving quizzes between subjects/topics preserves existing player statistics.
  const topics=[
    {id:'geography-europe-poland-administration',subjectId:'geography',number:1,title:'Mapa polityczna Europy i podział administracyjny Polski',unit:'Rozdział 2. Ludność i urbanizacja w Polsce',book:'Planeta Nowa 7',bookDescription:'Podręcznik do geografii dla klasy 7 szkoły podstawowej',publisher:'Nowa Era',pages:'88–90'},
    {id:'geography-population-change',grade:7,subjectId:'geography',number:2,title:'Zmiany liczby ludności',unit:'Rozdział 2. Ludność i urbanizacja w Polsce',book:'Planeta Nowa 7',bookDescription:'Podręcznik do geografii dla klasy 7 szkoły podstawowej',publisher:'Nowa Era',pages:'91–94'},
    {id:'biology-blood',grade:7,subjectId:'biology',number:1,title:'Budowa i funkcje krwi',unit:'Rozdział IV. Układ krążenia',book:'Biologia · klasa 7',bookDescription:'Podręcznik do biologii dla klasy 7',publisher:'',pages:'85–87'},
    {id:'biology-circulation',grade:7,subjectId:'biology',number:2,title:'Krążenie krwi',unit:'Rozdział IV. Układ krążenia',book:'Biologia · klasa 7',bookDescription:'Podręcznik do biologii dla klasy 7',publisher:'',pages:'88–91'},
    {id:'biology-heart',grade:7,subjectId:'biology',number:3,title:'Budowa i działanie serca',unit:'Rozdział IV. Układ krążenia',book:'Biologia · klasa 7',bookDescription:'Podręcznik do biologii dla klasy 7',publisher:'',pages:'92–95'},
    {id:'biology-health',grade:7,subjectId:'biology',number:4,title:'Higiena i choroby układu krwionośnego',unit:'Rozdział IV. Układ krążenia',book:'Biologia · klasa 7',bookDescription:'Podręcznik do biologii dla klasy 7',publisher:'',pages:'96–100'},
    {id:'biology-lymph',grade:7,subjectId:'biology',number:5,title:'Układ limfatyczny',unit:'Rozdział IV. Układ krążenia',book:'Biologia · klasa 7',bookDescription:'Podręcznik do biologii dla klasy 7',publisher:'',pages:'101–102'},
    {id:'biology-immunity',grade:7,subjectId:'biology',number:6,title:'Budowa i funkcjonowanie układu odpornościowego',unit:'Rozdział IV. Układ krążenia',book:'Biologia · klasa 7',bookDescription:'Podręcznik do biologii dla klasy 7',publisher:'',pages:'103–107'},
    {id:'biology-disorders',grade:7,subjectId:'biology',number:7,title:'Zaburzenia funkcjonowania układu odpornościowego',unit:'Rozdział IV. Układ krążenia',book:'Biologia · klasa 7',bookDescription:'Podręcznik do biologii dla klasy 7',publisher:'',pages:'108–110'},
    {id:'biology-review',grade:7,subjectId:'biology',isReview:true,title:'Sprawdzian z całego działu',unit:'Tematy 1–7'}
  ];
  topics.push(...(window.Math3Topics||[]));
  const legacyTopic=topics[0].id;
  const legacyPages={'europe':'89','poland-regions':'90','poland-cities':'90','poland-mixed':'90','geography-theory':'88–90','all-mixed':'88–90'};
  function topicOf(m){
    const id=m.topicId||(existing.includes(m.id)?legacyTopic:null);
    return topics.find(t=>t.id===id&&t.subjectId===subjectOf(m)&&(t.grade??7)===(m.grade??7))?.id||subjectOf(m)+'-unassigned';
  }
  function topicsFor(modules,subjectId){
    const list=chapters(modules,subjectId);
    const registered=topics.filter(t=>t.subjectId===subjectId&&list.some(m=>topicOf(m)===t.id));
    if(list.some(m=>topicOf(m)===subjectId+'-unassigned'))registered.push({id:subjectId+'-unassigned',subjectId,title:'Pozostałe tematy'});
    return registered;
  }
  const topicModules=(modules,id)=>modules.filter(m=>topicOf(m)===id);
  function sourceOf(m,q){
    const t=topics.find(x=>x.id===topicOf(m));
    return {book:m.book||t?.book||'',pages:q?.sourcePage||m.sourcePages||legacyPages[m.id]||t?.pages||''};
  }
  window.SchoolQuizSubjects={subjects,subjectsFor,forGrade,subjectOf,chapters,primaryCount,topics,topicOf,topicsFor,topicModules,sourceOf};
})();
