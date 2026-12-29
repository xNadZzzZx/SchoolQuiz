// Original teaching diagrams. The chart uses the proportions reported on page 114.
(() => {
  'use strict';
  const {sets,cards}=window.BiologyReview;
  const gradeNames=['','niedostateczny','dopuszczający','dostateczny','dobry','bardzo dobry','celujący'];
  const ink='#15374c',teal='#087565',blue='#215a8d',red='#a8314e',faint='#e6eef4';
  const text=(x,y,t,size=14,color=ink,anchor='middle')=>`<text x="${x}" y="${y}" font-family="DejaVu Sans, sans-serif" font-size="${size}" text-anchor="${anchor}" fill="${color}" font-weight="bold">${t}</text>`;
  const rect=(x,y,w,h,fill,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
  const svg=(h,alt,drawing)=>`<svg viewBox="0 0 360 ${h}" role="img" aria-label="${alt}" xmlns="http://www.w3.org/2000/svg">${drawing}</svg>`;
  const group=(x,y,s)=>`<g transform="translate(${x} ${y})">${s}</g>`;
  const bar=(y,name,values)=>{
    let x=38, s=text(15,y+20,name,15);
    values.forEach((v,i)=>{
      const w=v*3.15;
      s+=rect(x,y,w,30,[red,teal,'#d7e3ed'][i])+text(x+w/2,y+20,v+'%',v<10?11:14,i<2?'#fff':ink);
      x+=w;
    });
    return s;
  };
  const path=(d,fill='none',stroke=ink,width=2)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const arrow=(x,y)=>group(x,y,path('M0 0v15m-5 -5l5 5 5-5','none',ink,2.4));
  const drawings={
    risk:svg(130,'Odsetki w grupie I oraz II. Choroby krążenia 24% i 63%, zdrowi 68% i 21%, inne choroby 8% i 16%.',
      rect(6,5,12,12,red,2)+text(24,16,'Choroby układu krążenia',12,ink,'start')+
      rect(215,5,12,12,teal,2)+text(234,16,'Osoby zdrowe',12,ink,'start')+
      rect(6,25,12,12,'#d7e3ed',2)+text(24,36,'Inne choroby',12,ink,'start')+
      bar(47,'I',[24,68,8])+bar(88,'II',[63,21,16])),
    abo:svg(109,'Antygeny A i B na erytrocytach. K ma A, L ma oba, M nie ma żadnego z tych antygenów, N ma B.',
      text(4,45,'Antygen A',13,ink,'start')+text(4,84,'Antygen B',13,ink,'start')+
      ['K','L','M','N'].map((name,i)=>group(90+68*i,0,rect(0,0,63,104,i%2?faint:'#f4f8fa',6)+text(31,18,name,15)+
        [i<=1,i===1||i===3].map((yes,j)=>yes?`<circle cx="31" cy="${42+38*j}" r="10" fill="${j?blue:red}"/>`:
          text(31,47+38*j,'–',18,'#627587')).join(''))).join('')),
    heart:svg(164,'Schemat serca. Nad jamą 3 leży 1, a nad jamą 4 leży 2. Strzałki biegną w dół od żył przez obie pary jam.',
      [0,1].map(i=>group(85+i*102,0,
        text(44,14,i?'Lewa':'Prawa',13)+arrow(44,21)+
        rect(0,40,88,32,i?'#fae1e6':'#d7ecfb',10)+text(44,62,i+1,17)+
        arrow(44,75)+rect(0,94,88,44,i?red:blue,12)+text(44,122,i+3,18,'#fff')+arrow(44,142))).join('')+
        text(67,34,'z żył',12,ink,'end')+text(67,154,'dalej',12,ink,'end')),
    vessels:svg(118,'X ma grube ściany, Y ma dwa płatki wewnątrz naczynia, a Z ma bardzo cienką ścianę.',
      [0,1,2].map(i=>group(5+119*i,0,rect(0,2,111,113,'#f3f7fa',10)+text(55,23,'XYZ'[i],16)+
        rect(13,33,85,66,'#f7e2e2')+rect(13,33,85,[19,7,2][i],ink)+rect(13,[80,92,97][i],85,[19,7,2][i],ink)+
        (i===1?path('M30 40 Q48 41 65 61 Q38 58 30 40 Z M30 92 Q48 91 65 71 Q38 74 30 92 Z','#69c4bb',teal,2):''))).join(''))
  };
  const letters='ABCDEFG';
  const ranges=[[0,2],[3,4],[5,6],[7,8],[9,10],[11,12]];
  const grade=points=>ranges.findIndex(([lo,hi])=>points>=lo&&points<=hi)+1;
  const gradeLabel=n=>n+' · '+gradeNames[n];
  const empty=q=>q.kind==='tf'?'_'.repeat(q.choices.length):'';
  const complete=(q,a)=>q.kind==='tf'?!a.includes('_')&&a.length===q.key.length:a.length===q.key.length;
  function change(q,a,value){
    if(q.kind==='tf'){
      const i=+value[0];
      return a.slice(0,i)+value[1]+a.slice(i+1);
    }
    if(q.kind==='one')return value;
    if(a.includes(value))return a.replace(value,'');
    if(a.length>=q.key.length)return a;
    return q.kind==='order'?a+value:[...a,value].sort().join('');
  }
  function mark(q,a){
    if(a===q.key)return q.max;
    if(q.kind==='tf')return [...q.key].filter((x,i)=>a[i]===x).length===4?1:0;
    if(q.kind==='multi'&&q.max===2&&a.length===2&&a[0]!==a[1])
      return [...a].filter(x=>q.key.includes(x)).length;
    return 0;
  }
  const format=(q,a)=>[...a].join(q.kind==='order'?' → ':q.kind==='tf'?'  ·  ':', ');
  const valid=r=>r&&['A','B'].includes(r.set)&&Number.isFinite(r.time)&&Array.isArray(r.answers)&&
    r.answers.length===10&&r.answers.every((v,i)=>{
      const q=sets[r.set][i];
      return typeof v==='string'&&complete(q,v)&&(q.kind==='tf'?/^[PF]+$/.test(v):
        [...v].every(c=>letters.slice(0,q.choices.length).includes(c))&&new Set(v).size===v.length);
    });
  const history=p=>Array.isArray(p.chapterIV)?p.chapterIV.filter(valid):[];
  const score=r=>sets[r.set].reduce((n,q,i)=>n+mark(q,r.answers[i]),0);
  const date=r=>new Date(r.time).toLocaleDateString('pl-PL');
  const scale=()=>'<div class="ex-scale">'+ranges.map(([lo,hi],i)=>`<span>${lo}–${hi} pkt<b>${i+1}</b></span>`).join('')+'</div>';
  const picture=q=>q.pic?`<div class="ex-art">${drawings[q.pic]}</div>`:'';
  function intro(p){
    const past=history(p);
    const launch=k=>{
      const list=past.filter(r=>r.set===k);
      return `<button type="button" class="ex-go" id="ex-start-${k}">Arkusz ${k}<small>${list.length?'Ostatni wynik '+score(list[0])+'/12 ·  ocena '+grade(score(list[0])):'10 zadań · 12 pkt'}</small></button>`;
    };
    return `<div class="exam">
      <section class="ex-box">
        <h2>Próbny sprawdzian</h2>
        <p>Wybierz arkusz. Możesz wracać do zadań. Punkty, ocenę i wyjaśnienia zobaczysz na końcu.</p>
        <div class="ex-pair">${launch('A')}${launch('B')}</div>
        <details><summary>Punktacja i oceny</summary>
          <p>Za każde trafienie w zadaniu 1 otrzymujesz punkt. W zadaniu 5 za pięć trafień masz 2 pkt, za cztery 1 pkt. W pozostałych zadaniach liczy się cała odpowiedź.</p>
          ${scale()}<small>Skala z podręcznika, s. 116. Punkty częściowe według zasad tej próby.</small>
        </details>
        ${past.length?`<details><summary>Moje arkusze (${past.length})</summary>
          ${past.map((r,i)=>`<button class="ex-hist" id="ex-log-${i}">${date(r)} · ${r.set} · ${score(r)}/12 pkt · ocena ${grade(score(r))} ›</button>`).join('')}</details>`:''}
      </section>
      <details class="ex-box"><summary>Powtórka 1–7 · 14 pytań z pamięci</summary>
      <p>Spróbuj odpowiedzieć na głos. Dotknij pytania, żeby zobaczyć wyjaśnienie.</p>
      ${cards.map(([name,page,q1,a1,q2,a2],i)=>`<section class="ex-study">
        <small>Temat ${i+1} · s. ${page}</small><h3>${name}</h3>
        <details><summary>${q1}</summary><p>${a1}</p></details>
        <details><summary>${q2}</summary><p>${a2}</p></details></section>`).join('')}
      </details><h2>Quizy losowe</h2>
    </div>`;
  }
  function bind({player,frame,el,save,leave}){
    for(const k of ['A','B'])el('ex-start-'+k).onclick=()=>run(k);
    history(player).forEach((r,i)=>el('ex-log-'+i).onclick=()=>result(r,false));
    function run(k,only=null){
      const tasks=sets[k], indices=only||tasks.map((_,i)=>i),answers=tasks.map(empty);
      const quit=()=>{if(confirm('Przerwać próbę? Nieukończone odpowiedzi nie zostaną zapisane.'))leave();};
      let pos=0;
      function draw(){
        const n=indices[pos],q=tasks[n],last=pos===indices.length-1;
        const isTF=q.kind==='tf',isOrder=q.kind==='order',isMulti=q.kind==='multi';
        const hint=isTF?'Oceń każde zdanie. P oznacza prawdę, F oznacza fałsz.':
          isOrder?'Dotykaj odpowiedzi po kolei. Ponowne dotknięcie usuwa wybrany element.':
          isMulti?'Wybierz '+q.key.length+' odpowiedzi. Dotknij zaznaczonej, aby ją odznaczyć.':'Wybierz jedną odpowiedź.';
        const options=q.choices.map((label,i)=>{
          const c=letters[i];
          if(isTF)return `<div class="ex-tf"><span id="ex-stmt-${i}"><strong>${c}.</strong> ${label}</span>
            <div role="group" aria-labelledby="ex-stmt-${i}"><button type="button" id="ex-pick-${i}P" aria-label="Prawda">P</button>
            <button type="button" id="ex-pick-${i}F" aria-label="Fałsz">F</button></div></div>`;
          return `<button type="button" class="ex-choice" id="ex-pick-${c}"><b>${c}</b><span>${label}</span><strong id="ex-num-${c}"></strong></button>`;
        }).join('');
        frame(`<main class="exam ex-focus"><section class="ex-box">
          <div class="ex-meta"><span>${only?'Poprawa':'Arkusz'} ${k} · ${pos+1} z ${indices.length}</span><span>${q.max} pkt</span></div>
          <progress value="${pos+1}" max="${indices.length}"></progress>
          <h2 tabindex="-1" id="ex-title">${n+1}. ${q.prompt}</h2>${picture(q)}
          <p class="ex-note">${hint}</p><div class="ex-list">${options}</div>
          <div class="ex-status" role="status" id="ex-state"></div>
          <div class="ex-nav"><button id="ex-prev" class="ex-muted">‹ Wstecz</button><button class="ex-go" id="ex-next">${last?'Sprawdź wynik':'Dalej ›'}</button></div>
          <button type="button" id="ex-abort" class="ex-link">Przerwij próbę</button>
        </section></main>`,true);
        el('back').onclick=el('ex-abort').onclick=quit;
        el('ex-prev').disabled=!pos;
        el('ex-prev').onclick=()=>{if(pos>0){pos--;draw();}};
        const values=q.choices.flatMap((_,i)=>isTF?[i+'P',i+'F']:[letters[i]]);
        function refresh(){
          const a=answers[n],ready=complete(q,a);
          for(const value of values){
            const b=el('ex-pick-'+value),picked=isTF?a[Number(value[0])]===value[1]:a.includes(value);
            b.setAttribute?.('aria-pressed',String(picked));
            b.disabled=isMulti&&ready&&!picked;
            if(!isTF)el('ex-num-'+value).textContent=!picked?'':isOrder?String(a.indexOf(value)+1):'✓';
          }
          el('ex-next').disabled=!ready;
          el('ex-state').textContent=isOrder?'Kolejność • '+(format(q,a)||'…'):isTF?
            'Oceniono '+a.replaceAll('_','').length+' z '+q.choices.length:
            isMulti?'Wybrano '+a.length+' z '+q.key.length:ready?'Wybrano '+a:'';
        }
        for(const v of values)el('ex-pick-'+v).onclick=()=>{
          answers[n]=change(q,answers[n],v);refresh();
        };
        el('ex-next').onclick=()=>{
          if(!complete(q,answers[n]))return;
          if(!last){pos++;draw();return;}
          const attempt={set:k,answers,time:Date.now()};
          if(!only){
            player.chapterIV=[attempt,...history(player)].slice(0,10);save();
          }
          result(attempt,!!only,indices);
        };
        refresh();
        el('ex-title').focus?.({preventScroll:true});
      }
      draw();
    }
    function result(r,retry,indices=sets[r.set].map((_,i)=>i)){
      const tasks=sets[r.set],errors=indices.filter(i=>mark(tasks[i],r.answers[i])<tasks[i].max);
      const points=indices.reduce((v,i)=>v+mark(tasks[i],r.answers[i]),0);
      const total=indices.reduce((v,i)=>v+tasks[i].max,0);
      const ordered=[...errors,...indices.filter(i=>!errors.includes(i))];
      frame(`<main class="exam ex-focus"><section class="ex-box">
        <span class="ex-meta">${retry?'Poprawa':'Arkusz'} ${r.set} · ${date(r)}</span>
        <h1>${points} / ${total} pkt</h1>
        <h2>${retry?'Poprawa bez zmiany oceny':'Ocena '+gradeLabel(grade(points))}</h2>
        ${!retry?scale():''}
        <p>${errors.length?'Do powtórki • '+errors.map(i=>i+1).join(', '):'Wszystkie odpowiedzi poprawne!'}</p>
        ${errors.length?'<button class="ex-go ex-wide" id="ex-fix">Popraw błędy</button>':''}
        <button class="ex-muted ex-wide" id="ex-home">Wróć do działu</button>
        <h2>Odpowiedzi z wyjaśnieniami</h2>
        ${ordered.map(i=>{
          const q=tasks[i],a=r.answers[i],points=mark(q,a),wrong=points<q.max;
          const all=q.choices.map((label,j)=>`<li>${label}${q.kind==='tf'?'<b> · '+q.key[j]+'</b>':''}</li>`).join('');
          return `<details ${wrong?'open':''} class="ex-explain ${wrong?'ex-wrong':''}">
            <summary>Zadanie ${i+1} · ${points}/${q.max} pkt · s. ${q.page}</summary><p><strong>${q.prompt}</strong></p>
            ${picture(q)}<ol type="A">${all}</ol>
            ${wrong?`<p>Twój wybór • ${format(q,a)}</p>`:''}
            <p class="ex-right">Poprawnie • ${format(q,q.key)}</p><p>${q.why}</p></details>`;
        }).join('')}
        <button class="ex-link" id="ex-end">Wróć do działu</button>
      </section></main>`,true);
      el('back').onclick=el('ex-home').onclick=el('ex-end').onclick=leave;
      if(errors.length)el('ex-fix').onclick=()=>run(r.set,errors);
    }
  }
  window.ChapterExam={drawings,intro,bind,grade,mark,valid,change,score};
})();
