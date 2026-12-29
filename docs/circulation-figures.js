/* Schematy do tematu 2. Strzałki i oznaczenia da się odczytać bez koloru. */
(() => {
  'use strict';
  const blue='#205d8b',red='#aa3250',ink='#153449',teal='#126b68';
  const svg=(h,alt,g)=>`<svg xmlns="http://www.w3.org/2000/svg" width="360" height="${h}" viewBox="0 0 360 ${h}" role="img" aria-label="${alt}" font-family="DejaVu Sans, sans-serif">${g}</svg>`;
  const box=(x,y,w,h,fill,r=6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
  const line=(d,stroke,w=2)=>`<path d="${d}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  const tag=(x,y,t,size=14,c=ink)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-weight="bold" font-size="${size}">${t}</text>`;
  const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const badge=(x,y,label,c=ink)=>dot(x,y,14,'#fff')+dot(x,y,12,c)+tag(x,y+5,label,14,'white');
  const tip=(x,y,angle,c=ink)=>`<path d="M0 0 L-11 -7 L-11 7 Z" fill="${c}" transform="translate(${x} ${y}) rotate(${angle})"/>`;
  const row=(x,y,width,label,bg,fg)=>box(x,y,width,34,bg)+tag(x+width/2,y+22,label,13,fg);
  const loop=svg(246,'1. Z prawej komory do płuc. 2. Z płuc do lewego przedsionka. 3. Z lewej komory do narządów ciała. 4. Powrót z narządów do prawego przedsionka.',
    row(110,6,140,'PŁUCA',ink,'#fff')+
    row(6,66,163,'Prawa komora','#dfedf9',blue)+row(191,66,163,'Lewy przedsionek','#fde2e2',red)+
    row(6,146,163,'Prawy przedsionek','#dfedf9',blue)+row(191,146,163,'Lewa komora','#fde2e2',red)+
    row(93,206,174,'NARZĄDY CIAŁA',ink,'#fff')+
    line('M41 64 V35 Q41 23 53 23 H102',blue,4)+tip(109,23,0,blue)+badge(41,40,'1',blue)+
    line('M252 23 H307 Q319 23 319 34 V58',red,4)+tip(319,65,90,red)+badge(319,32,'2',red)+
    line('M319 182 V212 Q319 223 307 223 H274',red,4)+tip(268,223,180,red)+badge(319,203,'3',red)+
    line('M91 223 H52 Q41 223 41 211 V188',blue,4)+tip(41,181,-90,blue)+badge(41,214,'4',blue)+
    line('M87 142 V111',blue,3)+tip(87,102,-90,blue)+line('M273 104 V135',red,3)+tip(273,144,90,red)+tag(180,128,'SERCE',13));
  const mesh=svg(128,'Krew przepływa z naczynia A przez sieć bardzo drobnych naczyń B, a następnie do naczynia C.',
    line('M9 59 H77',red,11)+line('M283 59 H351',blue,11)+
    [-1,0,1].map(n=>line(`M72 59 C115 59 100 ${59+43*n} 154 ${59+43*n} L180 ${59+43*n}`,red,4)+
      line(`M180 ${59+43*n} L206 ${59+43*n} C260 ${59+43*n} 245 59 288 59`,blue,4)).join('')+
    line('M106 42 Q150 24 182 38 M106 76 Q150 94 182 80 M134 19 Q140 80 165 102 M134 99 Q171 81 165 16',red,3)+
    line('M182 38 Q204 19 254 42 M182 80 Q204 99 254 76 M231 24 Q205 53 228 97 M194 16 Q182 76 213 101',blue,3)+
    tip(58,59,0,'#fff')+tip(334,59,0,'#fff')+badge(39,94,'A')+badge(180,113,'B')+badge(321,94,'C'));
  const vessels=svg(143,'Przekroje podłużne. X – cieńsza ściana z fałdami. Y – gruba ściana z grubą częścią środkową. Z – jedna cienka warstwa.',
    [10,130,250].map((x,i)=>{
      const h=[87,95,24][i],top=59-h/2, bottom=59+h/2;
      const body=box(x,top,100,h,'#e1f1f3',0);
      const wall=(dy,width,c)=>box(x,top+dy,100,width,c,0)+box(x,bottom-dy-width,100,width,c,0);
      const layers=i===2?wall(0,4,teal):wall(0,7,'#c59865')+wall(7,i===0?5:21,'#ad4761')+wall(i===0?12:28,4,teal);
      const valve=i===0?line('M44 31 Q66 33 76 47 M44 87 Q66 85 76 71',teal,4):'';
      return body+layers+valve+line('M'+(x+26)+' 59 h45',ink,2.4)+tip(x+79,59,0)+badge(x+50,127,'XYZ'[i]);
    }).join(''));
  const layers=svg(160,'Przekrój tętnicy. 1 oznacza warstwę najbardziej oddaloną od krwi, 2 warstwę pośrodku, 3 wyściółkę sąsiadującą z krwią.',
    dot(100,80,74,'#c89b68')+dot(100,80,61,'#b63c58')+dot(100,80,36,teal)+dot(100,80,28,'#fff5ee')+tag(100,85,'krew',13)+
    [[145,29,25],[150,78,78],[118,107,135]].map(([x,y,d],i)=>{
      const path=`M${x} ${y} L205 ${d} H268`;
      return line(path,'#fff',5)+line(path,ink,2)+dot(x,y,4,'#fff')+dot(x,y,2.5,ink)+badge(282,d,String(i+1));
    }).join(''));
  function valve(x,open){
    const c=blue,inside='#d9ecf7';
    const flap=open?'M-42 96 Q-21 92 -28 50 Q-39 64 -42 96 Z':'M-42 96 Q-25 87 0 62 Q-30 52 -42 96 Z';
    const leaf=`<path d="${flap}" stroke="#1b5674" stroke-width="2.5" fill="#6ba6c5"/>`;
    return `<g transform="translate(${x} 0)">${box(-50,8,100,124,c,3)}${box(-42,8,84,124,inside,0)}${leaf}<g transform="scale(-1 1)">${leaf}</g>${open?line('M0 117 V36',ink,4)+tip(0,25,-90):line('M0 17 V41',red,4)+tip(0,52,90,red)}${badge(0,154,open?'K':'L')}</g>`;
  }
  const valves=svg(172,'Serce znajduje się u góry. K – strzałka do góry, fałdy po bokach. L – strzałka skierowana w dół, fałdy stykają się w środku.',valve(81,true)+valve(279,false));
  const panel=(name,body,note='')=>`<figure class="pop-figure"><figcaption>${name}</figcaption>${body}${note?'<small>'+note+'</small>':''}</figure>`;
  const pictures={
    loop:panel('Którędy płynie krew?',loop,'Strzałki pokazują kierunek. Niebieski oznacza krew odtlenowaną, czerwony – utlenowaną.'),
    mesh:panel('Przepływ krwi w mięśniu',mesh,'Krew płynie od A do C.'),
    vessels:panel('Trzy naczynia w przekroju',vessels,'Schematy są w różnym powiększeniu. Porównaj warstwy ścian i obecność fałdów.'),
    layers:panel('Przekrój poprzeczny tętnicy',layers),
    valves:panel('Żyła nogi',valves,'Serce znajduje się u góry. Strzałka pokazuje, w którą stronę krew naciska na zastawkę.'),
    oxygen:panel('Co dzieje się z krwią po drodze?','<table><thead><tr><th>Droga</th><th>Tlen na początku</th><th>Tlen na końcu</th></tr></thead><tbody><tr><td>P</td><td>mniej</td><td>więcej</td></tr><tr><td>R</td><td>więcej</td><td>mniej</td></tr></tbody></table>','Każda droga biegnie od komory do przedsionka. Porównaj zawartość tlenu w tej samej porcji krwi.'),
    cases:panel('Opisy naczyń','<table><thead><tr><th>Naczynie</th><th>Obserwacja</th></tr></thead><tbody><tr><td>I</td><td>Krew płynie z płuc do serca.</td></tr><tr><td>II</td><td>Krew płynie z serca do płuc.</td></tr><tr><td>III</td><td>Krew płynie z nóg do serca.</td></tr><tr><td>IV</td><td>Krew płynie z serca do nóg.</td></tr></tbody></table>')
  };
  const figure=key=>pictures[key];


  const paths=[
    ['Prawa komora','Pień płucny','Tętnice płucne','Naczynia włosowate płuc','Żyły płucne','Lewy przedsionek'],
    ['Lewa komora','Aorta','Tętnice narządów','Naczynia włosowate narządów','Żyły główne','Prawy przedsionek']
  ];
  const hints=[
    ['Zacznij od komory, która pompuje krew odtlenowaną.','Najpierw jest jedno naczynie. Dopiero potem rozdziela się na dwa.','Naczynia te odchodzą od pnia i prowadzą do płuc.','Wybierz sieć, która oplata pęcherzyki płucne.','Czas wrócić z tlenem do serca. Jak nazywają się naczynia, które prowadzą do serca?','Krew wpływa do górnej jamy po lewej stronie serca.'],
    ['Zacznij od komory, która tłoczy krew utlenowaną do ciała.','Wybierz największą tętnicę człowieka.','Z głównej tętnicy krew płynie mniejszymi odgałęzieniami.','Tu tlen przechodzi z krwi do komórek.','Mniejsze żyły łączą się w większe. Wybierz te, które uchodzą do serca.','Krew wpływa do górnej jamy po prawej stronie serca.']
  ];
  function intro(){
    return `<details class="heart-guide" id="circulation-study" open>
      <summary>Co musisz umieć na sprawdzian</summary>
      <div class="hb-intro-actions">
        <button type="button" class="secondary" data-m="circulation-mix" data-mode="short">5 pytań na start</button>
        <button type="button" class="secondary" id="cr-jump">Ułóż obieg krwi ↓</button>
        <button type="button" class="secondary" id="cr-quiz">Wybierz quiz ↓</button>
      </div>
      <div class="hb-notes">
        <section>
          <h3>1. Jak czytać strzałki? <small>s. 88–89</small></h3>
          <p>Serce działa jak pompa. Ma dwa przedsionki i dwie komory. Układ jest <strong>zamknięty</strong>, bo krew krąży wewnątrz serca i naczyń.</p>
          ${loop}
          <p><strong>Od serca</strong> krew płynie tętnicami (1, 3). <strong>Do serca</strong> wraca żyłami (2, 4). W sercu przepływa z przedsionka do komory po tej samej stronie.</p>
        </section>
        <section>
          <h3>2. Dokąd płynie krew? <small>s. 88</small></h3>
          <p><strong>Obieg mały, czyli płucny (1–2)</strong></p>
          <p class="hb-blue">${paths[0].join(' → ')}.</p>
          <p>W płucach krew pobiera tlen i oddaje dwutlenek węgla. <strong>Tętnice płucne</strong> prowadzą krew odtlenowaną, a <strong>żyły płucne</strong> utlenowaną.</p>
          <p><strong>Obieg duży, czyli ustrojowy (3–4)</strong></p>
          <p class="hb-red">${paths[1].slice(0,4).join(' → ')} → żyły → żyły główne → prawy przedsionek.</p>
          <p>Do komórek docierają tlen i składniki odżywcze. Krew odbiera m.in. CO₂. Z głowy wraca żyłą główną górną, a z nóg żyłą główną dolną.</p>
        </section>
        <section>
          <h3>3. Jak rozpoznać naczynia? <small>s. 90</small></h3>
          ${vessels}
          <p><strong>X · Żyła.</strong> Cieńsza ściana, cienka warstwa mięśni, niższe ciśnienie i wolniejszy przepływ niż w tętnicy. W wielu żyłach są zastawki.</p>
          <p><strong>Y · Tętnica.</strong> Gruba, sprężysta ściana wytrzymuje wysokie ciśnienie. Krew płynie szybko. Aorta jest największą tętnicą.</p>
          <p><strong>Z · Naczynie włosowate.</strong> Jedna warstwa śródbłonka i bardzo wolny przepływ ułatwiają wymianę substancji.</p><p><strong>W mięśniu</strong> krew pokonuje drogę od tętniczki przez sieć włosowatą do żyłki.</p>
        </section>
        <section>
          <h3>4. Co robi każda warstwa? <small>s. 90</small></h3>
          ${layers}
          <p>Tętnice i żyły mają po trzy warstwy.</p>
          <ol><li><strong>Zewnętrzna</strong> z tkanki łącznej chroni naczynie i mocuje je do sąsiednich tkanek.</li>
          <li><strong>Środkowa</strong> zawiera mięśnie gładkie. Zmieniając średnicę naczynia, regulują one przepływ krwi.</li>
          <li><strong>Wewnętrzna</strong> styka się z krwią. Tworzy ją głównie śródbłonek. Fałdy tej warstwy tworzą zastawki w żyłach.</li></ol>
        </section>
        <section>
          <h3>5. Po co żyłom zastawki? <small>s. 91</small></h3>
          <div class="cr-split">${valves}<div>
            <p>Gdy stoisz, krew z nóg płynie w górę do serca. W żyłach panuje niskie ciśnienie.</p>
            <p><strong>K · Do serca.</strong> Krew rozchyla płatki zastawki i płynie dalej.</p>
            <p><strong>L · Próba cofnięcia.</strong> Krew wypełnia zagłębienia płatków. Płatki się stykają i zamykają drogę wstecz.</p>
            <p>Przy nieszczelnych zastawkach krew może się cofać i zalegać. Żyły się rozciągają i mogą powstać żylaki.</p>
          </div></div>
        </section>
      </div>
    </details>
    <details class="heart-guide" id="cr-game">
      <summary>Ułóż obieg krwi</summary>
      <div class="cr-game-body">
        <div class="bl-keys"><button type="button" id="cr-small" aria-pressed="true">Mały · płuca</button><button type="button" id="cr-large" aria-pressed="false">Duży · ciało</button></div>
        <p>Wybieraj kolejne etapy od komory do przedsionka. Na trasie zaznaczamy tylko najważniejsze przystanki.</p>
        <div aria-live="polite"><p id="cr-route"></p><p id="cr-feedback"></p></div>
        <div class="cr-grid">${paths[0].map((_,i)=>`<button type="button" class="secondary" id="cr-${i}"></button>`).join('')}</div>
        <div class="bl-keys"><button type="button" id="cr-reset" class="secondary">Ułóż ponownie</button><button type="button" id="cr-switch" class="primary">Zmień obieg</button></div>
      </div>
    </details>`;
  }
  function bind(el){
    const game=el('cr-game'),guide=el('circulation-study');
    el('cr-jump').onclick=()=>{
      guide.open=false;
      game.open=true;
      game.scrollIntoView?.({block:'start'});
    };
    el('cr-quiz').onclick=()=>{
      guide.open=game.open=false;
      el('circulation-recall').scrollIntoView?.({block:'center'});
    };
    const route=el('cr-route'),feedback=el('cr-feedback');
    let which=0;
    function start(n){
      which=n;
      const path=paths[n];
      let stage=0;
      el('cr-small').setAttribute?.('aria-pressed',String(n===0));
      el('cr-large').setAttribute?.('aria-pressed',String(n===1));
      route.textContent=n?'Obieg duży · etap 1 z 6':'Obieg mały · etap 1 z 6';
      feedback.textContent=n?'Która komora pompuje krew do aorty?':'Która komora wysyła krew w stronę płuc?';
      window.QuizCore.shuffle(path).forEach((value,i)=>{
        const btn=el('cr-'+i);
        btn.textContent=value;
        btn.disabled=false;
        btn.onclick=()=>{
          if(btn.disabled||stage===path.length)return;
          if(value!==path[stage]){
            feedback.textContent='Spróbuj jeszcze raz. '+hints[n][stage];
            return;
          }
          btn.disabled=true;
          stage++;
          route.textContent=path.slice(0,stage).join(' → ');
          if(stage===path.length){
            feedback.textContent=n?'Brawo! Krew oddała tlen w narządach i wróciła do prawego przedsionka.':'Brawo! Krew pobrała tlen w płucach i wróciła do lewego przedsionka.';
          }else if(stage===4){
            feedback.textContent=n?'Krew oddała tlen komórkom. Którędy wróci do serca?':'Krew pobrała tlen. Którędy wróci do serca?';
          }else{
            feedback.textContent='Dobrze! Wybierz kolejny etap ('+(stage+1)+' z 6).';
          }
        };
      });
    }
    el('cr-reset').onclick=()=>start(which);
    el('cr-switch').onclick=()=>start(1-which);
    el('cr-small').onclick=()=>start(0);
    el('cr-large').onclick=()=>start(1);
    start(0);
  }
  window.CirculationLesson={intro,figure,bind};
})();
