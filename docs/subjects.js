/* Grade 7 subject registry. New modules declare subjectId. */
(() => {
  const subjects=[
    {id:'geography',name:'Geografia',icon:'🌍',color:'geo',description:'Mapy, państwa, województwa i teoria'},
    {id:'math',name:'Matematyka',icon:'➗',color:'math',description:'Obliczenia, algebra i geometria'},
    {id:'physics',name:'Fizyka',icon:'⚛',color:'physics',description:'Zjawiska, jednostki i zadania'},
    {id:'chemistry',name:'Chemia',icon:'⚗',color:'chemistry',description:'Pierwiastki, związki i reakcje'},
    {id:'biology',name:'Biologia',icon:'🌿',color:'biology',description:'Organizmy i człowiek'},
    {id:'history',name:'Historia',icon:'🏛',color:'history',description:'Wydarzenia, daty i postacie'},
    {id:'polish',name:'Język polski',icon:'📖',color:'polish',description:'Lektury, gramatyka i słownictwo'},
    {id:'english',name:'Język angielski',icon:'ABC',color:'english',description:'Słownictwo i gramatyka'},
    {id:'other',name:'Pozostałe przedmioty',icon:'＋',color:'other',description:'Kolejne materiały szkolne'}
  ];
  const existing=['europe','poland-regions','poland-cities','poland-mixed','geography-theory','all-mixed'];
  const subjectOf=m=>m.subjectId||(existing.includes(m.id)?'geography':'other');
  const chapters=(modules,id)=>modules.filter(m=>subjectOf(m)===id);
  const primaryCount=modules=>modules.filter(m=>!['poland-mixed','all-mixed'].includes(m.id)&&!m.isAggregate).reduce((sum,m)=>sum+(m.questions||m.countries||[]).length,0);
  window.SchoolQuizSubjects={subjects,subjectOf,chapters,primaryCount};
})();
