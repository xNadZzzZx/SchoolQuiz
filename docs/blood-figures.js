/* Autorskie schematy do tematu 1. Znaki opisane kształtem także w druku czarno-białym. */
(() => {
  'use strict';
  const ink='#183649';
  const panel=(name,body,note='')=>`<figure class="pop-figure"><figcaption>${name}</figcaption>${body}${note?'<small>'+note+'</small>':''}</figure>`;
  const svg=(h,alt,body)=>`<svg xmlns="http://www.w3.org/2000/svg" width="360" height="${h}" viewBox="0 0 360 ${h}" role="img" aria-label="${alt}" font-family="DejaVu Sans, sans-serif">${body}</svg>`;
  const at=(x,y,content,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${content}</g>`;
  const text=(x,y,t,size=15,color=ink)=>`<text x="${x}" y="${y}" fill="${color}" text-anchor="middle" font-weight="bold" font-size="${size}">${t}</text>`;
  const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const red=`<g transform="rotate(-18)"><ellipse rx="36" ry="25" fill="#ad2849"/><ellipse cy="-3" rx="35" ry="23" fill="#e5535a"/><ellipse cy="-4" rx="21" ry="12" fill="#ff9b86"/><ellipse cy="-6" rx="18" ry="10" fill="#c4374c"/></g>`;
  const white=`<circle r="39" fill="#e6def7" stroke="#70639a" stroke-width="2.5"/><path d="M-19 2 Q-15 -28 6 -13 T16 13 T-12 20" fill="none" stroke="#624188" stroke-width="17" stroke-linecap="round"/>${dot(-17,-9,10,'#624188')}${dot(17,9,11,'#624188')}${dot(-1,20,11,'#624188')}${dot(-4,-28,3,'#ae96cd')}${dot(26,-15,3,'#ae96cd')}${dot(-28,12,3,'#ae96cd')}`;
  const platelet='<path d="M-9 -3 L-7 -8 L-2 -7 L2 -10 L6 -5 L10 -3 L7 3 L8 8 L1 7 L-5 10 L-8 5 Z" fill="#f3aa36" stroke="#8a510d" stroke-width="1.5"/>';
  const badge=(x,y,v)=>dot(x,y,13,ink)+text(x,y+5,v,15,'#fff');
  const cells=svg(136,'1. Spłaszczony krążek. 2. Duża kulista komórka z jądrem. 3. Małe nieregularne fragmenty.',
    at(60,52,red,1.14)+at(180,50,white)+at(285,43,platelet)+at(312,37,platelet,.8)+at(303,65,platelet,.94)+
    [60,180,300].map((x,i)=>badge(x,116,i+1)).join(''));
  const volume=svg(82,'X stanowi 54% objętości krwi, a Y stanowi 46%.',
    '<rect x="5" y="12" width="350" height="58" rx="10" fill="#972f4c"/><path d="M194 12 H15 Q5 12 5 22 V60 Q5 70 15 70 H194Z" fill="#ffdf92"/>'+
    text(100,47,'X   54%',19)+text(275,47,'Y   46%',19,'#fff'));
  function stage(x,label,level){
    const wall='<path d="M-51 63 H-18 L-22 82 H-51 M51 63 H18 L22 82 H51" fill="#e98778" stroke="#ab454c" stroke-width="1.6"/>';
    const strings='<path d="M-31 50 L16 72 L29 40 L-19 75 L-25 43 L19 65 L-11 38 L-14 66 L26 51 M-26 58 L30 58" stroke="#4e537b" stroke-width="2" fill="none" stroke-linejoin="round"/>';
    return at(x,0,'<rect x="-51" y="5" width="102" height="78" rx="6" fill="#ffecd2"/>'+wall+
      at(-26,22,red,.41)+at(21,27,red,.37)+at(-20,59,platelet,.78)+at(21,62,platelet,.66)+at(-9,69,platelet,.71)+
      (level>1?at(-5,47,red,.4)+at(6,64,platelet,.64)+strings:'')+
      (level===3?'<path d="M-24 75 Q-41 56 -26 45 Q-3 20 24 45 Q40 66 20 80 H-20Z" fill="#8b2945" opacity=".92"/>'+at(10,55,red,.35)+at(-10,65,red,.3)+at(-8,50,platelet,.62):'')+
      badge(0,104,label));
  }
  const clot=svg(122,'A. Sieć z włókien wyłapuje krwinki. B. Zwarty skrzep zamyka ranę. C. Płytki przy brzegach uszkodzenia.',
    stage(58,'A',2)+stage(180,'B',3)+stage(302,'C',1));
  const symbol={
    A:'<path d="M0 -10 L10 8 H-10 Z" fill="#1e6cab" stroke="#11446e" stroke-width="1.5"/>',
    B:'<circle r="8" fill="#ffd367" stroke="#6b440d" stroke-width="2"/>',
    D:'<rect x="-8" y="-8" width="16" height="16" fill="#138275" stroke="#084b44" stroke-width="1.6"/>'
  };
  function sample(group,pos){
    const markers=(group==='0'?'':group)+(pos?'D':'');
    const where={A:[[0,-43],[0,43]],B:[[43,0],[-43,0]],D:[[31,-31],[-31,31]]};
    const labels=markers?markers.split('').join(', '):'brak A, B i D';
    return svg(127,'Znaczniki na krwince – '+labels+'. Trójkąt oznacza A, koło B, kwadrat D.',
      dot(85,64,45,'#ad2849')+dot(85,64,42,'#eb6164')+dot(85,64,23,'#c43c50')+dot(85,66,21,'#dc4655')+
      [...markers].map(m=>where[m].map(([x,y])=>at(85+x,64+y,symbol[m])).join('')).join('')+
      ['A','B','D'].map((m,i)=>at(181,29+i*35,symbol[m])+text(265,34+i*35,'antygen '+m,16)).join(''));
  }
  const sheets={
    cells:panel('Elementy morfotyczne krwi',cells,'Schemat w powiększeniu. Wielkości są umowne.'),
    volume:panel('Dwie główne części krwi',volume,'Przybliżony udział w objętości całej krwi.'),
    clot:panel('Uszkodzenie naczynia',clot,'Trzy etapy pokazano w przypadkowej kolejności.'),
    lab:panel('Obserwacje pod mikroskopem','<table><thead><tr><th>Obiekt</th><th>Jądro</th><th>Opis</th></tr></thead><tbody><tr><td>K</td><td>brak</td><td>liczne krążki</td></tr><tr><td>L</td><td>jest</td><td>zmienia kształt</td></tr><tr><td>M</td><td>brak</td><td>drobne fragmenty</td></tr></tbody></table>'),
    families:panel('Czynnik Rh w trzech rodzinach','<table><thead><tr><th>Rodzina</th><th>Matka</th><th>Ojciec</th><th>Płód</th></tr></thead><tbody><tr><td>I</td><td>Rh+</td><td>Rh−</td><td>Rh+</td></tr><tr><td>II</td><td>Rh−</td><td>Rh+</td><td>Rh−</td></tr><tr><td>III</td><td>Rh−</td><td>Rh+</td><td>Rh+</td></tr></tbody></table>','Rozważ tylko konflikt związany z antygenem D.')
  };
  function figure(key){
    if(sheets[key])return sheets[key];
    const [,group,sign]=key.split('-');
    return panel('Znaczniki na powierzchni erytrocytu',sample(group,sign==='plus'),'Każdy kształt oznacza inny antygen. D to czynnik Rh.');
  }

  // A, B and D use independent switches. The antibodies below refer only to AB0.
  function intro(){
    return `<details class="heart-guide" id="blood-study" open>
      <summary>Co musisz umieć na sprawdzian</summary>
      <div class="hb-intro-actions">
        <button type="button" class="secondary" data-m="blood-mix" data-mode="short">5 pytań na start</button>
        <button type="button" class="secondary" id="bl-jump">Poćwicz grupy krwi ↓</button>
        <button type="button" class="secondary" id="bl-quiz">Wybierz quiz ↓</button>
      </div>
      <div class="hb-notes">
        <section>
          <h3>1. Jakie zadania ma krew? <small>s. 85</small></h3>
          <p>Krew jest <strong>płynną tkanką łączną</strong>. Dorosły ma jej około 5 litrów. Składa się z osocza i zawieszonych w nim elementów morfotycznych.</p>
          <p><strong>Do komórek</strong> dostarcza tlen i składniki odżywcze. <strong>Z komórek</strong> odbiera CO₂ i inne zbędne produkty przemiany materii.</p>
          <p>Przenosi hormony, pomaga regulować temperaturę oraz ilość wody i soli. Zwalcza też drobnoustroje.</p>
          <p class="hb-blue"><strong>Osocze</strong> zajmuje ok. 54% objętości krwi. To głównie woda z rozpuszczonymi białkami, hormonami, solami i składnikami odżywczymi. Przenosi też CO₂.</p>
        </section>
        <section>
          <h3>2. Poznaj trzy elementy <small>s. 85–86</small></h3>
          ${cells}
          <p><strong>1. Erytrocyty</strong> to najliczniejsze krwinki. Są czerwonymi krążkami bez jądra. Ich hemoglobina wiąże tlen. Powstają w czerwonym szpiku kostnym. Po ok. 4 miesiącach są rozkładane w śledzionie i wątrobie.</p>
          <p><strong>2. Leukocyty</strong> mają jądro i mogą się poruszać. Niektóre pochłaniają i trawią bakterie, inne wytwarzają przeciwciała.</p>
          <p><strong>3. Płytki krwi</strong> to najmniejsze elementy. Nie mają jądra i biorą udział w krzepnięciu.</p>
        </section>
        <section>
          <h3>3. Co tamuje krwawienie? <small>s. 86</small></h3>
          <ol><li><strong>Płytki</strong> przywierają do uszkodzonej ściany naczynia i do siebie.</li>
          <li>Z rozpuszczonego w osoczu <strong>fibrynogenu</strong> powstaje <strong>fibryna</strong>. Jej włókna tworzą sieć, która zatrzymuje krwinki.</li>
          <li>Powstaje <strong>skrzep</strong>. Uszczelnia uszkodzenie, ogranicza utratę krwi i wspomaga gojenie.</li></ol>
          <p class="hb-red"><strong>Jak to zapamiętać?</strong> Fibrynogen jest w płynie. Fibryna tworzy włókna.</p>
        </section>
        <section>
          <h3>4. Grupy AB0 i Rh <small>s. 86–87</small></h3>
          <p><strong>Antygeny</strong> to znaczniki na powierzchni erytrocytów. W <strong>osoczu</strong> są przeciwciała, które mogą rozpoznać obce antygeny.</p>
          <table class="bl-table"><thead><tr><th>Grupa</th><th>Antygeny<br>A i B</th><th>Przeciwciała<br>anty-A i anty-B</th></tr></thead>
          <tbody><tr><th>A</th><td>A</td><td>anty-B</td></tr><tr><th>B</th><td>B</td><td>anty-A</td></tr><tr><th>AB</th><td>A i B</td><td>brak obu</td></tr><tr><th>0</th><td>brak obu</td><td>anty-A i anty-B</td></tr></tbody></table>
          <p>Czynnik Rh sprawdź osobno. Jeśli na krwince jest antygen D, zapisz <strong>Rh+</strong>. Jeśli go brakuje, zapisz <strong>Rh−</strong>.</p>
        </section>
        <section>
          <h3>5. Po co sprawdza się grupę krwi? <small>s. 87</small></h3>
          <p><strong>Transfuzja</strong> to przetoczenie krwi lub jej składników od dawcy do biorcy. Sprawdza się zgodność m.in. AB0 i Rh. Przeciwciała biorcy mogą spowodować zlepianie niezgodnych erytrocytów dawcy.</p>
          <p><strong>Honorowy dawca</strong> dobrowolnie i bezpłatnie oddaje krew. W przykładzie z lekcji oddaje 450 ml. Dzięki zapasom w banku krwi można szybko pomóc np. po wypadku.</p>
          <p class="hb-red"><strong>Konflikt serologiczny w układzie Rh.</strong> Gdy matka ma Rh−, a dziecko Rh+, kontakt z krwinkami dziecka np. podczas porodu może wywołać u matki produkcję przeciwciał anty-D. W kolejnej ciąży mogą one niszczyć erytrocyty płodu Rh+. Istnieje profilaktyka, która zmniejsza to ryzyko.</p>
        </section>
      </div>
    </details>
    <details class="heart-guide" id="bl-lab">
      <summary>Ćwiczenie. Zbuduj grupę krwi</summary>
      <div class="bl-layout">
        <div id="bl-picture"></div>
        <div class="bl-interact">
          <p>Włącz lub wyłącz antygeny tak, aby otrzymać podaną grupę krwi.</p>
          <strong id="bl-target"></strong>
          <div class="bl-keys">${['A','B','D'].map(k=>`<button type="button" id="bl-${k}" aria-pressed="false">${k} −</button>`).join('')}</div>
          <div aria-live="polite"><p id="bl-reading"></p><p id="bl-hint"></p></div>
          <div class="bl-keys"><button type="button" class="primary" id="bl-check">Sprawdź</button><button type="button" class="secondary" id="bl-next">Dalej ›</button></div>
        </div>
      </div>
    </details>`;
  }
  function bind(el){
    const lab=el('bl-lab');
    el('bl-jump').onclick=()=>{
      el('blood-study').open=false;
      lab.open=true;
      lab.scrollIntoView?.({block:'start'});
    };
    el('bl-quiz').onclick=()=>{
      el('blood-study').open=false;
      lab.open=false;
      el('blood-recall').scrollIntoView?.({block:'start'});
    };
    const plan=['A Rh+','B Rh−','AB Rh+','0 Rh−','B Rh+','A Rh−','0 Rh+','AB Rh−'];
    const antibodies={'A':'tylko anty-B','B':'tylko anty-A','AB':'brak obu','0':'anty-A i anty-B'};
    const keys=['A','B','D'];
    let step=0;
    const on=new Set();
    const group=()=>((on.has('A')?'A':'')+(on.has('B')?'B':'')||'0');
    function show(){
      el('bl-target').textContent=`Zadanie ${step+1} z 8 · Ułóż ${plan[step]}`;
      el('bl-picture').innerHTML=sample(group(),on.has('D'));
      keys.forEach(k=>{
        const b=el('bl-'+k);
        b.textContent=k+(on.has(k)?' +':' −');
        b.setAttribute?.('aria-pressed',String(on.has(k)));
      });
      el('bl-reading').textContent='Na krwince '+(keys.filter(k=>on.has(k)).join(', ')||'brak A, B i D')+'.';
      el('bl-hint').textContent='';
      el('bl-next').disabled=true;
      el('bl-next').textContent=step===plan.length-1?'Od nowa':'Dalej ›';
    }
    for(const k of keys)el('bl-'+k).onclick=()=>{if(on.has(k))on.delete(k);else on.add(k);show();};
    el('bl-check').onclick=()=>{
      const [goal,sign]=plan[step].split(' ');
      const right=group()===goal&&on.has('D')===(sign==='Rh+');
      const current=group()+(on.has('D')?' Rh+':' Rh−');
      el('bl-reading').textContent='Twój wynik to '+current+'.';
      el('bl-hint').textContent=right?
        'Brawo! Przeciwciała układu AB0 w osoczu – '+antibodies[group()]+'.':
        (group()!==goal?'Spróbuj ponownie. Sprawdź, które znaczniki A i B powinny być na krwince.':'Grupa AB0 się zgadza. Sprawdź D. Plus oznacza jego obecność.');
      el('bl-next').disabled=!right;
    };
    el('bl-next').onclick=()=>{if(el('bl-next').disabled)return;step=(step+1)%plan.length;on.clear();show();};
    show();
  }
  window.BloodLesson={figure,intro,bind};
})();
