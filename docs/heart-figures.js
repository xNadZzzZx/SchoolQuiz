/* Illustrations for the grade 7 lesson. Arrows always follow the blood flow. */
(() => {
  'use strict';
  const blue='#1665a2', red='#b03248', ink='#18364d', mint='#096c61';
  const svg=(h,label,body)=>`<svg xmlns="http://www.w3.org/2000/svg" width="360" height="${h}" viewBox="0 0 360 ${h}" role="img" aria-label="${label}" font-family="DejaVu Sans,sans-serif">${body}</svg>`;
  const text=(x,y,s,size=14,c=ink,weight=700,anchor='middle')=>`<text x="${x}" y="${y}" fill="${c}" font-weight="${weight}" font-size="${size}" text-anchor="${anchor}">${s}</text>`;
  const rect=(x,y,w,h,r,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  const path=(d,c,w=5)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const solid=(d,c)=>`<path d="${d}" fill="${c}"/>`;
  const card=(title,body,note='')=>`<figure class="pop-figure"><figcaption>${title}</figcaption>${body}${note?'<small>'+note+'</small>':''}</figure>`;
  function circulation(kind,active=0) {
    const vessels=kind==='flow';
    const mark=(n,x,y,c)=>`<circle cx="${x}" cy="${y}" r="15" fill="${c}" stroke="${n===active?'#ffbf35':'#fff'}" stroke-width="${n===active?6:2}"/>`+text(x,y+5,n,15,'#fff');
    const station=(y,label,id)=>rect(115,y-1,130,38,16,id===active?'#ffbf35':ink)+text(180,y+23,label,14,id===active?ink:'#fff');
    const wire=(n,d,head,c)=>(active===n?path(d,'#fdb731',14):path(d,'#f4f9fc',11))+path(d,c,5)+solid(head,c);
    const body=station(5,'PŁUCA',9)+station(221,'CIAŁO',10)
     +wire(5,'M115 239 H35 Q21 239 21 225 V114 Q21 101 34 101 H83','M80 93 L96 101 L80 109Z',blue)
     +wire(6,'M99 164 H78 Q63 164 63 148 V37 Q63 23 77 23 H103','M100 15 L115 23 L100 31Z',blue)
     +wire(7,'M245 23 H325 Q339 23 339 37 V88 Q339 101 325 101 H277','M280 93 L264 101 L280 109Z',red)
     +wire(8,'M261 164 H282 Q297 164 297 178 V225 Q297 239 283 239 H257','M260 231 L245 239 L260 247Z',red)
     +solid('M13 144 L21 130 L29 144Z M55 80 L63 66 L71 80Z',blue)
     +solid('M331 74 L339 88 L347 74Z M289 203 L297 217 L305 203Z',red)
     +solid('M176 122 H96 V101 C96 59 147 51 176 77Z','#bddff4')
     +solid('M184 122 H264 V101 C264 59 213 51 184 77Z','#ffd1d5')
     +solid('M96 137 H176 V211 Q96 192 96 137Z','#91c9ef')
     +solid('M264 137 H184 V211 Q264 192 264 137Z','#f3acb7')
     +solid('M130 116 H136 V131 H141 L133 140 L125 131 H130Z',blue)
     +solid('M224 116 H230 V131 H235 L227 140 L219 131 H224Z',red)
     +path('M180 79 V210',kind==='septum'?'#9c5600':'#57778b',kind==='septum'?7:3)
     +mark(1,133,98,blue)+mark(2,141,163,blue)+mark(3,227,98,red)+mark(4,219,163,red)
     +(vessels?mark(5,21,182,blue)+mark(6,63,46,blue)+mark(7,339,52,red)+mark(8,297,181,red):'')
     +(kind==='septum'?'<circle cx="180" cy="164" r="13" fill="#fff8d8" stroke="#975200" stroke-width="2"/>'+text(180,170,'?',17,'#794300'):'');
    const alt=vessels?'Schemat. Ciało, 5, 1, 2, 6, płuca, 7, 3, 4, 8, ciało.':'Schemat od przodu. Na rysunku 1 jest nad 2 po lewej, a 3 nad 4 po prawej. Z 2 krew płynie do płuc, z 4 do ciała.';
    return svg(263,alt,body);
  }
  function phases(missing){
    const stages=[[0,67.5,blue,'Skurcz przedsionków','0,15 s'],[67.5,135,red,'Skurcz komór',missing?'?':'0,30 s'],[202.5,157.5,mint,'Rozkurcz serca','0,35 s']];
    return svg(177,'Cykl 0,80 s. Skurcz przedsionków 0,15 s, skurcz komór '+(missing?'do obliczenia':'0,30 s')+', rozkurcz 0,35 s.',
      stages.map(([x,w,c,title,t],i)=>rect(x,6,w-2,33,5,c)+text(x+w/2,28,'I'.repeat(i+1),15,'white')
       +rect(6,49+32*i,32,25,5,c)+text(22,67+32*i,'I'.repeat(i+1),13,'#fff')
       +text(47,67+32*i,title,15,ink,600,'start')+text(350,67+32*i,t,16,c,700,'end')).join('')
       +path('M6 144 H352','#bfd2df',1)+text(8,167,'Łączny czas cyklu',15,ink,700,'start')+text(350,167,'0,80 s',16,ink,700,'end'));
  }
  function monitor(second){
    const values=second?[114,74,68]:[120,80,72];
    const fields=['Skurczowe','Rozkurczowe','Puls'];
    return svg(162,fields.map((title,i)=>title+' '+values[i]+(i<2?' mm Hg':' na minutę')).join(', '),
      rect(13,2,334,157,18,'#174057')+rect(20,9,320,143,12,'#e1f4eb')+
      fields.map((s,i)=>text(34,40+i*46,s,15,ink,600,'start')+text(253,44+i*46,values[i],30,i===2?red:ink,700,'end')+text(264,40+i*46,i<2?'mm Hg':'/min',14,ink,500,'start')).join('')+
      path('M34 57 H325 M34 104 H325','#afcec0',1));
  }
  function beats(){
    return svg(135,'Chwile pobudzeń. I w punktach 60, 110, 160, 210, 260, 310. II w punktach 60, 89, 160, 225, 251, 310.',Array.from({length:15},(_,i)=>path(`M${40+20*i} 6 v100`,'#c7dce6',1)).join('')+
      [[60,110,160,210,260,310],[60,89,160,225,251,310]].map((a,i)=>{
        const y=30+52*i;
        return text(14,y+5,i?'II':'I',16)+path(`M40 ${y} H326`,ink,2)+a.map(x=>path(`M${x} ${y-18} v36`,i?red:blue,4)).join('');
      }).join('')+text(180,127,'czas →',14));
  }
  function figure(kind){
    if(['flow','rooms','septum'].includes(kind))return card(kind==='flow'?'Kierunek przepływu krwi':kind==='septum'?'Przegroda między komorami':'Cztery jamy serca',circulation(kind),'Schemat od przodu. Niebieski oznacza krew uboższą w tlen, czerwony – bogatszą w tlen.');
    if(kind==='timeline'||kind==='missing')return card('Przykładowy cykl pracy serca',phases(kind==='missing'));
    if(kind==='bp'||kind==='bp2')return card('Przykładowy odczyt',monitor(kind==='bp2'));
    if(kind==='beats')return card('Chwile pobudzeń na wspólnej skali czasu',beats(),'Każda pionowa kolorowa kreska oznacza jedno pobudzenie.');
    if(kind==='lab')return card('Średnia liczba uderzeń w 30 sekund',
      '<table><thead><tr><th scope="col">Grupa</th><th scope="col">Przed</th><th scope="col">Po 5 min</th></tr></thead><tbody><tr><th scope="row">A · bieg</th><td>36</td><td>61</td></tr><tr><th scope="row">B · odpoczynek</th><td>37</td><td>36</td></tr></tbody></table>',
      'Przykładowe dane dla dwóch grup po 5 osób. Każdy pomiar trwał pół minuty.');
    throw Error('Unknown diagram '+kind);
  }

  const course=[
    [5,'Żyły główne','Krew wraca z ciała do serca. Po oddaniu tlenu tkankom ma go teraz mniej.'],
    [1,'Prawy przedsionek','Tu uchodzą żyły główne. Przez zastawkę krew przepływa niżej.'],
    [2,'Prawa komora','Skurcz tej komory wysyła krew w stronę płuc.'],
    [6,'Tętnice płucne','Prowadzą krew od serca. Mimo że są tętnicami, niosą krew ubogą w tlen.'],
    [9,'Płuca','Krew pobiera tlen i oddaje dwutlenek węgla.'],
    [7,'Żyły płucne','Wraca nimi krew bogata w tlen. Żyły prowadzą krew w stronę serca.'],
    [3,'Lewy przedsionek','Krew z płuc wpływa tutaj i przez zastawkę trafia do komory.'],
    [4,'Lewa komora','Jej silny skurcz tłoczy krew do największej tętnicy.'],
    [8,'Aorta','Przez jej odgałęzienia krew dociera do narządów całego ciała.'],
    [10,'Narządy ciała','W tkankach krew oddaje tlen. Znów może wracać żyłami do serca.']
  ];
  function intro(){
    return `<details class="heart-guide heart-study" id="hb-study" open>
      <summary>Co musisz umieć na sprawdzian</summary>
      <div class="hb-intro-actions">
        <button id="hb-jump" type="button" class="secondary">Przejdź do ćwiczenia ↓</button>
        <button id="hb-quiz" type="button" class="secondary">Wybierz quiz ↓</button>
      </div>
      <div class="hb-notes">
        <section><h3>1. Opisz budowę serca <small>s. 92</small></h3>
          <p>Serce jest mięśniową pompą wielkości zaciśniętej pięści. Buduje je tkanka mięśniowa poprzecznie prążkowana serca. Otacza je ochronna błona zwana <b>osierdziem</b>.</p>
          <p>U góry są dwa <b>przedsionki</b>, u dołu dwie <b>komory</b>. Komory tłoczą krew do tętnic, więc mają grubsze ściany. Tętnice wieńcowe odchodzą od aorty i dostarczają mięśniowi serca krew bogatą w tlen i substancje odżywcze.</p>
          <p><b>Przegroda</b> oddziela prawą część serca od lewej i zapobiega mieszaniu się krwi. <b>Zastawki</b> między przedsionkami a komorami oraz u wyjść z komór do tętnic zapobiegają cofaniu się krwi.</p>
        </section>
        <section><h3>2. Odtwórz drogę krwi <small>s. 93</small></h3>
          <p class="hb-blue"><b>Prawa strona · krew odtlenowana</b><br>Żyły główne → prawy przedsionek → prawa komora → tętnice płucne → płuca.</p>
          <p class="hb-red"><b>Lewa strona · krew utlenowana</b><br>Żyły płucne → lewy przedsionek → lewa komora → aorta → narządy ciała.</p>
          <p><b>Zapamiętaj kierunek.</b> Tętnice prowadzą krew <b>od</b> serca, żyły <b>do</b> serca. Dlatego tętnice płucne mogą nieść krew ubogą w tlen.</p>
        </section>
        <section><h3>3. Wymień fazy cyklu <small>s. 94–95</small></h3>
          <p>Naturalny rozrusznik serca wytwarza impulsy elektryczne. Serce kurczy się niezależnie od naszej woli.</p>
          <ol><li><b>Skurcz przedsionków</b> (0,15 s). Krew płynie do komór.</li><li><b>Skurcz komór</b> (0,30 s). Krew płynie do tętnic.</li><li><b>Rozkurcz serca</b> (0,35 s). Jamy rozluźniają się i znów napełniają krwią.</li></ol>
          <p>W tym przykładzie cały cykl trwa 0,80 s. W minutę mieści się 60 : 0,80 = <b>75 cykli</b>.</p>
        </section>
        <section><h3>4. Rozróżnij pomiary <small>s. 94–95</small></h3>
          <p><b>Tętno</b> to wyczuwalne, rytmiczne rozciąganie się ścian tętnic. W podręczniku podano dla dorosłych w spoczynku 60–80 uderzeń/min. U dzieci tętno zwykle jest wyższe.</p>
          <p>Policzyłeś 36 uderzeń w 30 sekund? Pomnóż przez dwa. 36 · 2 = <b>72 uderzenia na minutę</b>.</p>
          <p><b>Ciśnienie krwi</b> mówi, jak mocno krew naciska na ściany tętnic. W przykładzie 120/80 mm Hg pierwsza liczba oznacza ciśnienie skurczowe, druga rozkurczowe.</p>
          <p><b>EKG</b> rejestruje aktywność elektryczną serca. Pozwala ocenić regularność jego pracy.</p>
        </section>
        <section><h3>5. Wyjaśnij wynik doświadczenia <small>s. 95</small></h3>
          <p>W opisie z podręcznika 5 osób biegło (<b>próba badawcza</b>), a 5 odpoczywało (<b>próba kontrolna</b>). Porównaj zmianę tętna w obu grupach po 5 minutach. Podczas biegu tętno zwykle rośnie, bo mięśnie potrzebują więcej tlenu i substancji odżywczych. Rośnie też ciśnienie skurczowe.</p>
          <p>Przy nadgarstku tętno można wyczuć nad tętnicą promieniową za pomocą palca wskazującego i środkowego. Stres może przyspieszyć tętno, a sen je spowalnia. W przykładzie przepływ krwi przez serce rośnie czterokrotnie, z 6 do 24 l/min.</p>
        </section>
      </div>
    </details>
    <details class="heart-guide" id="hb-tour">
      <summary>Podążaj za krwinką <span>10 kroków</span></summary>
      <div class="heart-route">
        <div><div id="hb-diagram"></div><small>Niebieski oznacza mniej tlenu, czerwony więcej. Schemat pokazuje serce od przodu.</small></div>
        <div class="hb-guide-panel">
          <div aria-live="polite" aria-atomic="true">
            <span id="hb-progress"></span><h2 id="hb-place"></h2>
            <p id="hb-info"></p><p id="hb-tip"></p>
          </div>
          <div class="hb-options" id="hb-options" hidden>
            <button type="button" class="secondary" id="hb-a"></button><button type="button" class="secondary" id="hb-b"></button>
          </div>
          <div class="hb-actions">
            <button type="button" class="primary" id="hb-next">Następny krok ›</button>
            <button type="button" class="secondary" id="hb-mode">Ułóż sam</button>
          </div>
        </div>
      </div>
    </details>
    `;
  }
  function bind(el){
    el('hb-jump').onclick=()=>{
      el('hb-study').open=false;
      el('hb-tour').open=true;
      el('hb-tour').scrollIntoView?.({block:'start'});
    };
    el('hb-quiz').onclick=()=>{
      el('hb-study').open=false;
      el('hb-tour').open=false;
      el('heart-recall').scrollIntoView?.({block:'start'});
    };
    let i=0, practice=false, wrong=0;
    const set=(id,v)=>{el('hb-'+id).textContent=v;};
    function draw(){
      const completed=i===course.length-1, choosing=practice&&!completed;
      const [n,title,info]=course[i];
      el('hb-diagram').innerHTML=circulation('flow',n);
      set('progress',(practice?'Ćwiczenie':'Trasa')+' · '+(i+1)+' z '+course.length);
      set('place',(n<=8?n+'. ':'')+title);
      set('info',choosing?'Dokąd teraz popłynie krew? Wybierz następny etap.':info);
      set('tip',completed&&practice?'Cała trasa ułożona! Bez podpowiedzi udało Ci się pokonać '+(9-wrong)+' z 9 odcinków.':'');
      el('hb-options').hidden=!choosing;
      el('hb-next').hidden=choosing;
      set('next',completed?'Od początku':'Następny krok ›');
      set('mode',practice?'Pokaż trasę':'Ułóż sam');
      if(choosing){
        const index=i+1;
        const alternate=[6,7,5,9,3,1,2,4,0][i];
        let hinted=false;
        const choices=window.QuizCore.shuffle([index,alternate]);
        choices.forEach((v,j)=>{
          const id=j?'b':'a';
          set(id,course[v][1]);
          el('hb-'+id).onclick=()=>{
            if(v===index){i++;draw();}
            else{if(!hinted)wrong++;hinted=true;set('tip','Spróbuj jeszcze raz. '+info);}
          };
        });
      }
    }
    el('hb-next').onclick=()=>{i=(i+1)%course.length;wrong=0;draw();};
    el('hb-mode').onclick=()=>{i=0;practice=!practice;wrong=0;draw();};
    draw();
  }
  window.HeartLesson={figure,intro,bind};
})();
