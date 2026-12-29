/* Temat 4. Schematy szkolne, bez danych pacjentów i bez diagnozowania. */
(() => {
  'use strict';
  const blue='#205d8b',red='#a93452',ink='#153449',teal='#116961',gold='#efa943';
  const svg=(h,alt,g)=>`<svg xmlns="http://www.w3.org/2000/svg" width="360" height="${h}" viewBox="0 0 360 ${h}" role="img" aria-label="${alt}" font-family="DejaVu Sans, sans-serif">${g}</svg>`;
  const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const tag=(x,y,t,size=14,c=ink)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-weight="bold" font-size="${size}">${t}</text>`;
  const badge=(x,y,t)=>dot(x,y,12,ink)+tag(x,y+5,t,14,'white');
  const path=(d,c,stroke='none',w=1)=>`<path d="${d}" fill="${c}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  function vessel(x,i){
    const wall=dot(0,0,50,red)+dot(0,0,45,'#dc7a77')+dot(0,0,38,'#f9d5bf')+dot(0,0,35,'#fff');
    const plaque=path('M-29 19 C-10 5 1 11 6 -10 Q10 -29 25 -24 A35 35 0 1 1 -29 19Z',gold,'#9b551b',1.6)+
      [[15,14],[26,1],[9,23],[16,-6],[-4,19],[22,-14]].map(([x,y])=>dot(x,y,2.4,'#a55b1d')).join('');
    const clot=path('M-29 19 A35 35 0 0 1 25 -24 Q10 -29 6 -10 C1 11 -10 5 -29 19Z','#783c64','#572342',1.4)+
      path('M-29 -6 l14 -18 M-29 7 l25 -35 M-17 6 L3 -21','none','#f8cce4',2.4);
    return `<g transform="translate(${x} 55)">${wall}${i===1?'':plaque}${i===2?clot:''}</g>${badge(x,123,'ABC'[i])}`;
  }
  const arteries=svg(140,'Trzy tętnice w przekroju. A ma złóg przy ścianie i część wolnego wnętrza. B ma całe wnętrze wolne. W C złóg i zakrzep zajmują całe wnętrze.',[60,180,300].map(vessel).join(''));
  const rbc=(x,y)=>dot(x,y,7.3,'#b82f51')+dot(x,y,5.9,'#eb7281')+dot(x,y,3.8,'#ffded9');
  const wbc=(x,y)=>dot(x,y,10.5,'#7861a9')+dot(x,y,9.3,'#e1d8f6')+dot(x-2,y-2,4.2,'#483871')+dot(x+2,y+2,4.4,'#564381');
  function sample(x,i){
    const p=[[-19,-29],[1,-35],[22,-28],[-34,-10],[-15,-10],[18,-9],[35,-4],[-33,12],[-14,12],[12,14],[32,16],[-16,32],[4,35],[0,-17]];
    const reds=[p,p.filter((_,k)=>[1,3,5,8,10,12].includes(k)),p.filter((_,k)=>[1,3,6,8,9,11,12].includes(k))][i];
    const whites=i===2?[[0,0],[-20,-27],[20,-23],[-34,11],[30,20]]:[[1,0]];
    return `<g transform="translate(${x} 55)">${dot(0,0,50,'#83a3b2')+dot(0,0,48,'#fff')+reds.map(v=>rbc(...v)).join('')+whites.map(v=>wbc(...v)).join('')}</g>${badge(x,123,'KLM'[i])}`;
  }
  const cells=svg(169,'K to punkt odniesienia. L ma mniej drobnych krążków niż K. M ma najwięcej komórek z ciemnym jądrem.',
    [60,180,300].map(sample).join('')+rbc(53,153)+tag(118,158,'erytrocyt',13)+wbc(217,153)+tag(281,158,'leukocyt',13));
  const bypass=svg(170,'P – prosta tętnica ze zwężeniem, w środku balonik. R – dodatkowe naczynie łączy miejsca przed i za zwężeniem.',
    [0,1].map((v)=>`<g transform="translate(${v*180} 0)">
    ${path('M13 68 H167 V104 H13Z','#ffe8df')+path('M13 68 H167 M13 104 H167','none',red,6)}
    ${path('M65 72 Q90 90 115 72Z M65 100 Q90 82 115 100Z',gold,'#95551c',1)}
    ${v?path('M38 68 V48 Q38 21 66 21 H114 Q142 21 142 48 V68','none',red,21)+path('M38 72 V48 Q38 21 66 21 H114 Q142 21 142 48 V72','none','#ffe8df',10)+path('M85 17 L94 21 L85 25Z',ink):
      path('M11 86 H132','none',ink,2.5)+'<ellipse cx="90" cy="86" rx="29" ry="5.6" fill="#6fb6d3" stroke="#154965" stroke-width="1.5"/>'+tag(90,35,'balonik',13)+path('M90 41 V79','none',blue,1.3)}
    ${badge(90,135,v?'R':'P')}</g>`).join(''));
  const table=(headers,rows)=>`<table><thead><tr>${headers.map(t=>'<th>'+t+'</th>').join('')}</tr></thead><tbody>${rows.map(r=>'<tr>'+r.map(t=>'<td>'+t+'</td>').join('')+'</tr>').join('')}</tbody></table>`;
  const panel=(name,body,note='')=>`<figure class="pop-figure"><figcaption>${name}</figcaption>${body}${note?'<small>'+note+'</small>':''}</figure>`;
  // Wartości i przedziały z przykładu na s. 100 dotyczą dorosłych.
  const tests=[
    ['WBC','leukocyty','tys./µl','7,3',['4','10'],['4','10']],
    ['RBC','erytrocyty','mln/µl','4,47',['4,0','5,5'],['4,5','6,5']],
    ['HGB','hemoglobina','g/dl','13,3',['12','16'],['13','18']],
    ['HCT','hematokryt','%','38,7',['38','45'],['40','54']],
    ['PLT','płytki krwi','tys./µl','120',['150','400'],['150','400']],
    ['OB','odczyn Biernackiego','mm/h','20',['6','16'],['2','8']]
  ];
  const labTable=table(['Badanie','Wynik','Kobiety','Mężczyźni'],tests.map(([sym,,unit,v,k,m])=>[sym+'<br><small>'+unit+'</small>',v,k.join('–'),m.join('–')]));
  const pictures={
    arteries:panel('Przekroje tętnic',arteries,'Białe pole to wolne światło tętnicy. Kropki oznaczają blaszkę, kreski – zakrzep.'),
    cells:panel('Trzy obrazy krwi',cells,'K jest punktem odniesienia. Porównaj L i M z K. Schematy służą wyłącznie do nauki.'),
    bypass:panel('Dwa sposoby poprawy przepływu',bypass,'Oba schematy dotyczą zwężonej tętnicy wieńcowej.'),
    habits:panel('Codzienne wybory',table(['Osoba','Ruch','Posiłki'],[
      ['A','Codzienny spacer','Często frytki i chipsy'],['B','Mało ruchu','Kasze i warzywa'],['C','Rower i spacery','Ryby i warzywa']])),
    risk:panel('Cztery czynniki ryzyka',table(['Symbol','Opis'],[['I','Starszy wiek'],['II','Palenie papierosów'],['III','Predyspozycje genetyczne'],['IV','Siedzący tryb życia']])),
    loss:panel('Co zaobserwowano?',table(['Przykład','Opis'],[
      ['I','Z otarcia sączą się krople krwi.'],['II','Krew szybko wypływa przez ranę.'],['III','Po urazie krew gromadzi się w jamie brzusznej.']])),
    issues:panel('Co zmieniło się w organizmie?',table(['Opis','Najważniejsza zmiana'],[
      ['A','Blaszka zwęża tętnicę.'],['B','We krwi jest za mało hemoglobiny.'],['C','W szpiku namnażają się nieprawidłowe białe krwinki.'],['D','Ciśnienie w tętnicach utrzymuje się na zbyt wysokim poziomie.']])),
    lab:panel('Porównaj z odpowiednią kolumną',labTable,'Przykład dla dorosłych ze s. 100. Korzystaj tylko z podanych przedziałów.'),
    pressure:panel('Pomiary w spoczynku',table(['Osoba','Wtorek','Czwartek','Sobota'],[['K','typowe','typowe','typowe'],['L','wyższe','typowe','typowe'],['M','wyższe','wyższe','wyższe']]),'„Wyższe” oznacza ciśnienie powyżej oczekiwanego zakresu. To uproszczone obserwacje, bez rozpoznania choroby.')
  };
  const figure=key=>pictures[key];

  function intro(){
    return `<details class="heart-guide" id="health-study" open>
      <summary>Co musisz umieć na sprawdzian</summary>
      <div class="hb-intro-actions">
        <button type="button" class="secondary" data-m="health-mix" data-mode="short">5 pytań na start</button>
        <button type="button" class="secondary" id="hl-jump">Odczytaj wyniki ↓</button>
        <button type="button" class="secondary" id="hl-quiz">Wybierz quiz ↓</button>
      </div>
      <div class="hb-notes">
        <section>
          <h3>1. Jak chronić serce? <small>s. 96–97</small></h3>
          <p>Choroby serca i naczyń należą do częstych przyczyn zgonów. <strong>Profilaktyka</strong> pomaga zmniejszyć ryzyko chorób i wykryć je wcześnie.</p>
          <p><strong>Na co masz wpływ?</strong> Spaceruj, jeździj na rowerze i rób przerwy w siedzeniu. Umiarkowany wysiłek wzmacnia serce. Unikaj dymu tytoniowego i alkoholu. Znajdź czas na odpoczynek.</p>
          <p>Jedz warzywa, produkty z błonnikiem, ryby i orzechy. Wybieraj płynne oleje roślinne. Ogranicz nadmiar tłuszczów zwierzęcych, potrawy smażone, sól i słodycze.</p>
          <p class="hb-blue"><strong>Ryzyko to prawdopodobieństwo.</strong> Zwiększają je m.in. starszy wiek, predyspozycje genetyczne, cukrzyca, nadciśnienie i otyłość. Wieku i odziedziczonych genów nie wybieramy.</p>
        </section>
        <section>
          <h3>2. Od cholesterolu do zawału <small>s. 97–98</small></h3>
          <p><strong>Cholesterol</strong> wchodzi w skład błon komórek zwierzęcych. Organizm wykorzystuje go też do wytwarzania części hormonów.</p>
          ${arteries}
          <p><strong>B → A → C.</strong> W drożnej tętnicy (B) może zacząć się odkładanie złogów zawierających m.in. cholesterol. Blaszka miażdżycowa (A) zwęża światło tętnicy i zmniejsza jej sprężystość. Zakrzep może zamknąć drogę krwi (C).</p>
          <p class="hb-red"><strong>Choroba wieńcowa</strong> często wynika ze zwężenia tętnic, które odżywiają mięsień sercowy. Długie, ciężkie niedokrwienie może spowodować <strong>zawał</strong>, czyli obumarcie części tego mięśnia.</p>
        </section>
        <section>
          <h3>3. Co można zrobić przy zwężeniu? <small>s. 98–99</small></h3>
          ${bypass}
          <p><strong>Angioplastyka (P)</strong> poszerza tętnicę za pomocą balonika. <strong>Pomost, czyli bajpas (R)</strong>, zapewnia krwi drogę omijającą zwężenie. Są to przykłady zabiegów stosowanych przez lekarzy.</p>
          <p><strong>Nadciśnienie tętnicze</strong> oznacza utrzymujące się zbyt wysokie ciśnienie krwi. Naczynia mogą być zwężone lub mało sprężyste. Często brakuje wyraźnych objawów, dlatego ważne są regularne pomiary.</p>
          <p class="hb-blue">Nadmiar soli w diecie sprzyja nadciśnieniu. Możliwe powikłania to udar mózgu, zawał serca oraz uszkodzenia oczu, naczyń i nerek.</p>
        </section>
        <section>
          <h3>4. Anemia a białaczka <small>s. 98–99</small></h3>
          ${cells}
          <p><strong>K</strong> to rysunek do porównania. <strong>L</strong> pokazuje mniej erytrocytów, a <strong>M</strong> więcej leukocytów. To przykłady do nauki.</p>
          <p><strong>Anemia</strong> to niedokrwistość. Obniżone stężenie hemoglobiny utrudnia przenoszenie tlenu. Możliwe są zmęczenie, osłabienie i zawroty głowy. Przyczyną bywa niedobór żelaza lub witamin z grupy B. W urozmaiconej diecie jest miejsce m.in. na warzywa liściaste, jaja i mięso.</p>
          <p><strong>Białaczka.</strong> Zmiany genetyczne w komórkach szpiku prowadzą do namnażania nieprawidłowych komórek. Białe krwinki mogą być liczne, lecz źle działać. Mogą pojawić się anemia i krwawienia. Leczenie zależy od rodzaju białaczki.</p>
        </section>
        <section>
          <h3>5. Krwawienie i krwotok <small>s. 97</small></h3>
          <p>Z drobnego otarcia krew zwykle sączy się powoli z naczyń włosowatych. Gdy krwawienie ustanie, drobne otarcie można opłukać czystą wodą i przykryć plastrem.</p>\n          <p><strong>Krwotok</strong> to silna utrata krwi, np. z uszkodzonej tętnicy lub żyły.</p>
          <p><strong>Zewnętrzny</strong> widać, gdy krew wypływa przez ranę. <strong>Wewnętrzny</strong> łatwo przeoczyć, bo krew pozostaje w ciele. W razie silnego krwotoku lub podejrzenia krwotoku wewnętrznego dzwoń pod <strong>112</strong> i zawołaj dorosłego.</p>
          <p><strong>Hemofilia</strong> wiąże się z niedoborem lub słabszym działaniem białek potrzebnych do krzepnięcia. Krwawienie może trwać dłużej.</p>
          <p class="hb-red"><strong>Gdy krwawi nos</strong>, usiądź, pochyl się do przodu i oddychaj ustami. Uciskaj miękką część nosa tuż nad nozdrzami przez 10–15 minut bez przerwy. Poproś dorosłego o pomoc. Gdy krwawienie nie ustępuje, potrzebna jest pilna pomoc medyczna.</p>
        </section>
        <section>
          <h3>6. Co pokazują badania? <small>s. 100</small></h3>
          <p><strong>Morfologia</strong> pozwala ocenić komórki krwi i płytki. Próbkę bada się aparatem, a wygląd komórek można sprawdzić pod mikroskopem.</p>
          <table class="bl-table"><thead><tr><th>Skrót</th><th>Co opisuje?</th></tr></thead><tbody>
            <tr><th>WBC</th><td>Liczbę leukocytów</td></tr>
            <tr><th>RBC</th><td>Liczbę erytrocytów</td></tr>
            <tr><th>HGB</th><td>Stężenie hemoglobiny</td></tr>
            <tr><th>HCT</th><td>Hematokryt, czyli jaki procent objętości krwi zajmują erytrocyty</td></tr>
            <tr><th>PLT</th><td>Liczbę płytek krwi</td></tr>
          </tbody></table>
          <p><strong>OB</strong> to osobne badanie. Odczyn Biernackiego mówi, jak szybko opadają erytrocyty. Podwyższone OB może towarzyszyć zapaleniu. Samo nie wyjaśnia jego przyczyny.</p>
          <p class="hb-blue">Porównuj wynik z zakresem w odpowiednim wierszu i kolumnie. Badania pomagają wcześnie dostrzec nieprawidłowości. Ich przyczynę ustala lekarz.</p>
        </section>
      </div>
      <p class="hl-sources">Uzupełnienia do podręcznika · NHS „Nosebleed” i „Cuts and grazes” · MedlinePlus „Hematocrit Test” i „Erythrocyte Sedimentation Rate”</p>
    </details>
    <details class="heart-guide" id="hl-lab">
      <summary>Odczytaj wyniki badań</summary>
      <div class="hl-interact">
        <p>Znajdź wynik i porównaj go z podaną kolumną. To przykład dla dorosłych z podręcznika, s. 100. Nie służy do oceniania własnego zdrowia.</p>
        <div class="hl-layout"><div id="hl-table"></div>
        <div class="hl-panel">
          <div aria-live="polite"><small id="hl-step"></small><h3 id="hl-prompt"></h3></div>
          <div class="hl-choices">${['Poniżej','W zakresie','Powyżej'].map((value,i)=>`<button class="secondary" type="button" id="hl-${i}">${value}</button>`).join('')}</div>
          <p aria-live="polite" id="hl-feedback"></p>
          <button type="button" id="hl-next" class="primary" disabled>Kolejny wynik ›</button>
        </div></div>
      </div>
    </details>`;
  }
  function bind(el){
    const sheet=el('health-study'),lab=el('hl-lab');
    el('hl-jump').onclick=()=>{
      sheet.open=false;
      lab.open=true;
      lab.scrollIntoView?.({block:'start'});
    };
    el('hl-quiz').onclick=()=>{
      sheet.open=lab.open=false;
      el('health-recall').scrollIntoView?.({block:'center'});
    };
    const number=s=>Number(s.replace(',','.'));
    const next=el('hl-next'),tip=el('hl-feedback');
    const choices=[0,1,2].map(i=>el('hl-'+i));
    const deck=tests.flatMap((_,i)=>[0,1].map(j=>[i,j]));
    let plan=[[1,0],[1,1],...window.QuizCore.shuffle(deck.filter(([i])=>i!==1))];
    let pos=0,tries=0,firstTry=0;
    function show(){
      const [row,col]=plan[pos], [sym,label,unit,value,...limits]=tests[row];
      const [lo,hi]=limits[col];
      const answer=number(value)<number(lo)?0:number(value)>number(hi)?2:1;
      tries=0;
      el('hl-table').innerHTML=labTable;
      el('hl-step').textContent='Próba '+(pos+1)+' z '+plan.length+' · '+label;
      el('hl-prompt').textContent=sym+' · '+value+' '+unit+' · '+(col?'mężczyźni':'kobiety');
      tip.textContent='Gdzie wypada ten wynik?';
      next.disabled=true;
      next.textContent=pos===plan.length-1?'Poćwicz ponownie':'Kolejny wynik ›';
      choices.forEach((b,i)=>{
        b.disabled=false;
        b.onclick=()=>{
          if(b.disabled)return;
          if(i!==answer){
            tries++;
            tip.textContent='Sprawdź jeszcze raz. Porównaj '+value+' z granicami '+lo+' i '+hi+'.';
            return;
          }
          choices.forEach(k=>{k.disabled=true;});
          next.disabled=false;
          if(!tries)firstTry++;
          const reason=answer===0?' jest poniżej '+lo:answer===2?' jest powyżej '+hi:' mieści się w przedziale '+lo+'–'+hi;
          tip.textContent='Dobrze! '+value+reason+'.'+(pos===plan.length-1?' Poprawnie za pierwszym razem • '+firstTry+' z '+plan.length+'.':'');
        };
      });
    }
    next.onclick=()=>{
      if(next.disabled)return;
      if(++pos===plan.length){
        plan=window.QuizCore.shuffle(deck);
        pos=0;
        firstTry=0;
      }
      show();
    };
    show();
  }
  window.HealthLesson={intro,figure,bind};
})();
