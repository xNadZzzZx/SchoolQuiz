/* Oryginalne schematy i przykładowe dane do rozdziału IV. */
(() => {
 'use strict';
 const ink='#15394b',blue='#26649c',teal='#08766a',red='#aa3b52',grey='#c2d3dc',pale='#eaf4f5',gold='#e89c38';
 const drawings={},captions={};
 const text=(x,y,s,size=15,color=ink)=>`<text x="${x}" y="${y}" fill="${color}" text-anchor="middle" font-family="Arial,sans-serif" font-size="${size}" font-weight="bold">${s}</text>`;
 const dot=(x,y,r,fill)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
 const label=(x,y,s)=>dot(x,y,12,ink)+text(x,y+5,s,15,'#fff');
 const path=(d,c=ink,w=2,f='none')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="${f}"/>`;
 const box=(x,y,w,h,fill=pale)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${fill}"/>`;
 const group=(x,y,inside)=>`<g transform="translate(${x} ${y})">${inside}</g>`;
 const arrow=(x,y,angle=0,col=teal)=>`<g transform="translate(${x} ${y}) rotate(${angle})">${path('M-16 0 H10 M4 -6 L11 0 4 6',col,3)}</g>`;
 function svg(k,h,alt,content,caption=''){
   drawings[k]=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 ${h}" role="img" aria-label="${alt}">${content}</svg>`;
   captions[k]=caption;
 }
 function table(k,caption,rows){
   const row=(items,tag)=>'<tr>'+items.map(x=>'<'+tag+'>'+x+'</'+tag+'>').join('')+'</tr>';
   drawings[k]='<div class="def-table"><table><thead>'+row(rows[0],'th')+'</thead><tbody>'+rows.slice(1).map(r=>row(r,'td')).join('')+'</tbody></table></div>';
   captions[k]=caption;
 }
 const orb=(x,y,col=blue)=>dot(x,y,14,col)+dot(x-3,y-2,7,'#fff9');
 const vessel=(d,col=teal)=>path(d,col,22)+path(d,'#d7f0e9',14);
 svg('road',192,'Od krwi w A przez przestrzeń B, początek naczynia C, filtr D i przewód E do żyły F.',
  box(2,2,356,187,'#f3f8fa')+path('M12 37H98',red,24)+path('M12 37H98','#ffd9df',15)+[20,45,75].map(x=>dot(x,37,5,red)).join('')+
  [[145,20],[183,25],[160,65],[195,65]].map(p=>orb(...p,'#d79540')).join('')+arrow(121,39)+arrow(221,39)+
  vessel('M250 38 Q302 38 302 81 L302 108')+arrow(302,77,90)+vessel('M302 131 Q296 151 254 151 H87')+dot(302,123,24,teal)+dot(302,123,15,'#8bd2ab')+
  arrow(240,151,180)+arrow(132,151,180)+path('M25 98 Q26 151 85 151 L85 177',blue,25)+path('M25 98 Q26 151 85 151 L85 177','#b6ddfb',14)+
  label(55,69,'A')+label(172,98,'B')+label(257,69,'C')+label(337,125,'D')+label(186,122,'E')+label(54,173,'F'),
  'Jeden z możliwych szlaków płynu. Czytaj od A do F.');
 const branch=path('M176 64 L176 189 M175 85 L139 84 121 164 M176 91 L220 84 240 164 M174 173 L153 205 149 290 M174 173 L201 206 205 290',teal,2);
 const nodes=(x,y)=>dot(x,y,5,teal)+dot(x+6,y-7,4,teal)+dot(x+8,y+4,4,teal);
 const pointer=(a,b,x,y,l)=>path('M'+a+' '+b+' L'+x+' '+y,ink,1.3)+label(x,y,l);
 svg('body',319,'Sylwetka z oznaczeniami A przy gardle, B za mostkiem, C pod lewymi żebrami, D pod pachą, E przy pachwinie i F na wysokości kolana.',
 path('M167 47 Q170 65 144 68 Q125 70 122 90 L98 185 Q96 199 110 196 L142 109 Q148 131 141 167 L133 295 H160 L177 199 L196 295 H223 L214 169 Q205 138 213 109 L244 196 Q258 199 256 185 L232 90 Q229 71 209 68 Q185 65 188 47Z','#98b3c0',1.4,'#e5eff3')+
 dot(177,29,25,'#d7e7ed')+branch+dot(171,43,4,red)+dot(183,43,4,red)+path('M177 85 Q155 76 166 105 L177 100 Q193 112 187 90Z',gold,2,'#fec678')+path('M194 124 Q213 109 208 135 Q194 152 194 124Z',red,2,'#d15a72')+
 [[138,94],[210,94],[153,172],[195,172],[145,244],[201,244]].map(p=>nodes(...p)).join('')+
 pointer(171,43,72,30,'A')+pointer(173,94,71,128,'B')+pointer(202,132,291,148,'C')+pointer(215,92,291,73,'D')+pointer(197,171,292,211,'E')+pointer(147,243,71,262,'F'),
 'Widok z przodu. Lewa strona ciała osoby jest po prawej stronie rysunku.');
 svg('valve',141,'A otwarty przepływ, B nacisk wstecz przy stykających się płatkach, C szczelina przy nacisku wstecz, D ucisk z zewnątrz.',
 [0,1,2,3].map(i=>group(45+90*i,0,box(-42,2,84,137,'#eff6f8')+label(0,18,'ABCD'[i])+
 path(i===3?'M-23 38Q-4 82 -23 124H23Q4 82 23 38Z':'M-20 38V124H20V38Z',teal,2,'#caece4')+
 (i===3?arrow(-27,82)+arrow(27,82,180):path('M-20 91 Q-20 78 '+[-14,0,-6][i]+' 76 M20 91 Q20 78 '+[14,0,6][i]+' 76',ink,4)+arrow(0,i?50:98,i?90:-90,i?red:blue)))).join(''),
 'Na schemacie droga ku żyłom prowadzi w górę. Strzałki pokazują kierunek nacisku.');
 const bug=(x,y)=>dot(x,y,6,red)+dot(x-2,y-2,2,'#fff');
 const eater=path('M17 7Q-5 -2 -5 19Q-6 33 11 34Q30 34 27 18Q34 42 13 53Q-20 66 -32 38Q-40 -1 -11 -9Q8 -15 17 7Z',teal,2,'#a9ded6')+dot(-17,25,11,teal)+bug(10,19);
 const fork=(x,y)=>group(x,y,path('M0 9 V-1 L-7 -9 M0 -1 L7 -9',red,3));
 const tiles=(a,h=134)=>a.map((v,i)=>group(60+i*120,0,box(-57,2,114,h-4)+label(0,19,'ABC'[i])+v)).join('');
 svg('cells',132,'A komórka otacza drobinę, B komórka wydziela białka w kształcie Y, C mała komórka atakuje zakażoną.',
 tiles([group(-1,57,eater),dot(0,80,20,blue)+dot(0,80,11,ink)+fork(0,46)+fork(33,75)+fork(-33,75)+fork(0,112),
 dot(10,90,25,'#edc0c6')+bug(6,84)+bug(19,98)+orb(-19,57,teal)+path('M-5 67L2 75 M-15 76L-8 84',red,2)]),'Porównaj, co dzieje się z drobiną lub z komórką docelową.');
 svg('shield',136,'A ciągła warstwa komórek, B rzęski przesuwające śluz, C pochłanianie cząstki.',
 tiles([[-44,-22,0,22,44].map(x=>box(x-10,74,20,27,'#edb75d')+dot(x,87,4,'#9b6829')).join('')+bug(-23,52)+bug(21,62),
 path('M-44 70 H44',blue,12)+Array.from({length:11},(_,i)=>path('M'+(i*8-42)+' 97l8 -19',teal,3)).join('')+arrow(1,46)+bug(-15,69)+box(-48,96,96,17,'#76beb3'),
 group(-2,55,eater)]),'Trzy mechanizmy obronne. Strzałka oznacza przesuwanie śluzu.');
 svg('match',129,'Trzy miejsca wiązania. A półokrągłe, B prostokątne, C trójkątne.',
 tiles(['A13 13 0 0 0 13 54','V76H13V54','L0 77 13 54'].map(shape=>path('M-35 54H-13'+shape+'H35V85L10 93V113H-10V93L-35 85Z',blue,2,'#a5d6ef')),129),
 'Uproszczone modele miejsc wiązania. Porównaj zagłębienia na górze.');
 svg('curve',185,'Dwa kontakty z tym samym antygenem. Po drugim wzrost następuje szybciej i osiąga wyższy szczyt.',
 text(107,16,'Poziom przeciwciał',14)+path('M16 28 V135 H346',ink)+
 path('M23 132 H68 C88 132 89 83 117 83 S139 127 192 127 Q210 127 215 83 Q225 28 256 28 Q296 28 304 56 T344 91',teal,4)+
 [33,196].map((x,i)=>path('M'+x+' 135v8',red,3)+text(x+34,159,(i+1)+'. kontakt',14,red)).join('')+text(320,158,'czas',13),
 'Ten sam antygen przy obu kontaktach. Oś czasu bez dokładnej skali.');
 svg('air',150,'Przekroje oskrzela. A ma większy prześwit, B grubszą ścianę i mały prześwit.',
 [88,272].map((x,i)=>dot(x,59,54,red)+dot(x,59,46,'#ebb696')+dot(x,59,i?16:36,'#fff')+label(x,134,'AB'[i])).join(''),
 'Białe pole to światło oskrzela, przez które płynie powietrze.');
table('tubes','Miejsce pobrania trzech umownych próbek.',[
 ['Próbka','Opis'],['A','Płynna część krwi przed jej krzepnięciem'],['B','Płyn otaczający komórki mięśnia'],['C','Płyn z naczynia chłonnego jelita po posiłku']]);
 table('legs','Trzy odcinki jednej drogi.',[['Karta','Odcinek'],['I','Przewód piersiowy'],['II','Duża żyła'],['III','Włosowate naczynie limfatyczne']]);
 table('duct','Porównaj nazwy naczyń.',[['Karta','Naczynie'],['I','Przewód piersiowy'],['II','Aorta'],['III','Przewód limfatyczny prawy'],['IV','Żyła główna górna']]);
 table('twin','Dwie cechy dla każdego układu.',[['Karta','Cecha'],['I','Zbiera płyn między komórkami'],['II','Główną pompą jest serce'],['III','Ma przewód piersiowy'],['IV','Tworzy zamknięte obiegi']]);
 table('compare','Dwa układy transportu.',[['Cecha','K','L'],['Sieć naczyń','Tak','Tak'],['Przepływ','Zamknięte obiegi','Od tkanek ku żyłom'],['Centralna pompa','Tak','Nie'],['Płyn','Krew','?']]);
 table('grid','Skąd pochodzi ochrona?', [['Mechanizm','Bez zabiegu','Po podaniu preparatu'],['Własna reakcja','A · infekcja','B · szczepienie'],['Gotowe przeciwciała','C · od matki','D · surowica']]);
 table('xy','Dwa sposoby ochrony.', [['Cecha','X','Y'],['Co podano?','Bodziec dla odporności','Gotowe przeciwciała'],['Początek','Wymaga czasu','Szybki'],['Własna pamięć','Może powstać','Nie powstaje od samego podania']]);
 const stories=[['Osoba','Przykład kontaktu i objawu'],['A','Świąd pod metalową częścią paska zegarka'],['B','Kichanie po wdychaniu pyłków na łące'],['C','Wysypka po zjedzeniu jajka']];
 table('cases','Przykłady znanych alergii.',stories);
 table('scene','Nagłe trudności z oddychaniem po użądleniu wymagają natychmiastowej pomocy. Dzwoń pod 112.',[...stories,['D','Po użądleniu nagła duszność i spadek ciśnienia']]);
 table('pollen','Przykładowy kalendarz. III–VIII to miesiące. W oznacza wysokie, Ś średnie, N niskie stężenie, a kreska brak wpisu.',[
 ['Pyłek','III','IV','V','VI','VII','VIII'],['Brzoza','N','W','N','–','–','–'],['Trawy','–','–','N','W','Ś','N'],['Bylica','–','–','–','–','Ś','W']]);
 table('donor','Uproszczony model zgodności. Każdy symbol oznacza jedną cechę. Porównuj te same kolumny.',[
 ['Osoba','Cecha 1','Cecha 2','Cecha 3'],['Biorca','K','R','S'],['A','K','R','T'],['B','K','R','S'],['C','L','P','T'],['D','L','R','S']]);
 table('school','Rozróżnij codzienne kontakty i możliwe drogi zakażenia HIV.',[
 ['Karta','Sytuacja'],['A','Wspólny posiłek w szkole'],['B','Użycie wspólnej igły z krwią zawierającą HIV'],['C','Nauka przy jednej ławce'],['D','Możliwe przeniesienie wirusa z matki na dziecko przy porodzie']]);
 function figure(k){
   if(!drawings[k])throw Error('Nieznany schemat '+k);
   return '<figure class="pop-figure">'+drawings[k]+'<figcaption>'+captions[k]+'</figcaption></figure>';
 }

 const notes={
  "lymph": {
    "no": 5,
    "title": "Układ limfatyczny",
    "short": "Układ limfatyczny",
    "p": "101–102",
    "task": "Droga chłonki",
    "a": "road",
    "ref": "MedlinePlus · Adenoids (migdałek gardłowy)",
    "sections": [
      [
        "Od osocza do chłonki",
        "Część osocza przesącza się przez ściany krwionośnych naczyń włosowatych. Między komórkami nazywamy ją płynem tkankowym. Po wpłynięciu do naczynia limfatycznego staje się limfą, czyli chłonką."
      ],
      [
        "Dokąd trafia płyn?",
        "Droga na schemacie prowadzi od naczynia krwionośnego (A) przez przestrzeń między komórkami (B), naczynie limfatyczne (C) i węzeł (D). Przewód (E) doprowadza limfę do dużej żyły (F) blisko serca.",
        "Dwa główne ujścia to przewód piersiowy i przewód limfatyczny prawy. Płyn płynie jednym z tych przewodów."
      ],
      [
        "Mięśnie, zastawki i węzły",
        "W obu układach są rozgałęzione naczynia. Krew krąży w zamkniętym obiegu dzięki sercu. Układ limfatyczny jest otwarty. Jego naczynia rozpoczynają się w tkankach. Nie ma centralnej pompy.",
        "Skurcze mięśni pomagają przesuwać chłonkę. Zastawki zapobiegają jej cofaniu. Węzły chłonne filtrują limfę i zatrzymują drobnoustroje."
      ],
      [
        "Po co nam układ limfatyczny?",
        "Odprowadza nadmiar płynu i zbędne substancje z tkanek. Uczestniczy w wymianie substancji i obronie organizmu. W limfie jest dużo limfocytów. Z jelita chłonka przenosi m.in. wchłonięte tłuszcze."
      ],
      [
        "Wskaż narządy na swoim ciele",
        "Migdałki podniebienne leżą po bokach gardła, grasica za mostkiem, a śledziona pod lewymi żebrami. Grupy węzłów znajdziesz m.in. za uszami, pod pachami, w pachwinach i pod kolanami.",
        "Dodatkowo do ćwiczenia 3. Trzeci migdał to migdałek gardłowy, wysoko za jamą nosową."
      ]
    ]
  },
  "immunity": {
    "no": 6,
    "title": "Budowa i funkcjonowanie układu odpornościowego",
    "short": "Jak działa odporność?",
    "p": "103–107",
    "task": "Cztery rodzaje odporności",
    "a": "curve",
    "ref": "CDC · Immunity Types   /   GIS · Szczepionki i odporność populacyjna",
    "sections": [
      [
        "Gdzie pracują komórki obronne?",
        "Odporność to zdolność organizmu do obrony przed czynnikami chorobotwórczymi. Śledziona filtruje krew i usuwa m.in. stare krwinki. Węzły filtrują chłonkę. W obu narządach mogą namnażać się limfocyty. W grasicy dojrzewają limfocyty T."
      ],
      [
        "Trzy linie obrony",
        "Pierwsza linia to skóra, błony śluzowe, łzy, kwas w żołądku i odruchy, np. kaszel. Druga obejmuje m.in. makrofagi, które pochłaniają i trawią drobnoustroje. Obie linie działają szybko i nieswoiście. To odporność wrodzona.",
        "Trzecią linię tworzą limfocyty B i T. Jest to odporność nabyta, czyli swoista."
      ],
      [
        "Antygen a przeciwciało",
        "Antygen to cząsteczka rozpoznawana przez układ odpornościowy. Komórki powstające z limfocytów B wydzielają przeciwciała pasujące do określonych antygenów. Różne limfocyty T koordynują obronę lub niszczą zakażone komórki.",
        "Komórki pamięci ułatwiają szybszą reakcję przy kolejnym spotkaniu z tym samym antygenem."
      ],
      [
        "Kto wytworzył przeciwciała?",
        "Czynna oznacza własną odpowiedź, bierna oznacza otrzymanie gotowych przeciwciał. Naturalna powstaje bez zabiegu, sztuczna po podaniu preparatu."
      ],
      [
        "Szczepionka i surowica",
        "Szczepienie pobudza własną reakcję i pamięć. Efekt wymaga czasu. Surowica odpornościowa dostarcza gotowe przeciwciała. Mogą zadziałać od razu, lecz ochrona jest czasowa.",
        "Szczepienia przeciw chorobom takim jak odra ograniczają ich szerzenie i pomagają chronić również osoby, które nie mogą się zaszczepić."
      ]
    ]
  },
  "disorders": {
    "no": 7,
    "title": "Zaburzenia funkcjonowania układu odpornościowego",
    "short": "Zaburzenia odporności",
    "p": "108–111",
    "task": "Rozpoznaj mechanizm",
    "a": "air",
    "ref": "WHO · HIV and AIDS   /   NHS · Anaphylaxis   /   Pacjent.gov.pl · Numery alarmowe",
    "sections": [
      [
        "Alergia i alergen",
        "Alergia to nadmierna reakcja na zwykle nieszkodliwą substancję. Ta substancja to alergen. Przy pierwszym kontakcie może dojść do uczulenia bez objawów. Objawy mogą wystąpić przy kolejnym kontakcie.",
        "Alergia kontaktowa może powodować wyprysk po kosmetyku, wziewna katar sienny po wdychaniu pyłków, a pokarmowa nudności lub wysypkę po zjedzeniu alergenu."
      ],
      [
        "Pylenie i astma",
        "Kalendarz pylenia ułatwia powiązanie pory roku z objawami. Sam nie rozpoznaje alergii. Lekarz zestawia objawy z wynikami badań, np. testów skórnych.",
        "W astmie stan zapalny i skurcz mięśni oskrzeli mogą zwężać drogi oddechowe (B). Trudniej wtedy oddychać. Astma może mieć podłoże alergiczne."
      ],
      [
        "Kiedy liczy się natychmiastowa pomoc?",
        "Anafilaksja to ciężka reakcja, która może zagrozić życiu. Alarmują nagła duszność, obrzęk gardła lub omdlenie po kontakcie z alergenem. We wstrząsie groźnie spada ciśnienie.",
        "Przy podejrzeniu anafilaksji natychmiast wezwij pomoc pod 112. Jeśli osoba ma przepisany autowstrzykiwacz z adrenaliną, trzeba go niezwłocznie użyć zgodnie z instrukcją."
      ],
      [
        "Dlaczego przeszczep może zostać odrzucony?",
        "Dawca przekazuje narząd, a biorca go otrzymuje. Komórki odpornościowe biorcy mogą rozpoznać antygeny dawcy jako obce i zaatakować narząd. Dobór pod względem zgodności tkankowej i leki ograniczające tę reakcję zmniejszają ryzyko odrzucenia."
      ],
      [
        "HIV i AIDS  •  s. 111",
        "HIV atakuje m.in. limfocyty T CD4, które pomagają kierować obroną organizmu. Zakażenie może długo nie dawać objawów. Nieleczone może prowadzić do AIDS, czyli zespołu nabytego niedoboru odporności. Wtedy groźne stają się nawet niektóre zwykle łagodne zakażenia.",
        "Wirus może przenieść się przez krew, podczas kontaktów seksualnych oraz z matki na dziecko w czasie ciąży, porodu lub karmienia piersią. Używanie sterylnego sprzętu do zastrzyków i stosowanie prezerwatyw ograniczają ryzyko.",
        "HIV nie przenosi się przez podanie ręki, wspólne sztućce, korzystanie z tej samej łazienki, kaszel, kichanie ani ukąszenia owadów.",
        "O zakażeniu informuje odpowiedni test. Leki przeciwwirusowe hamują namnażanie HIV i mogą zapobiec rozwojowi AIDS. Przy osłabieniu odporności leczy się też towarzyszące zakażenia."
      ]
    ]
  }
};
 const practice={
   lymph:{art:'road',choices:['Naczynie krwionośne włosowate','Przestrzeń między komórkami','Naczynie chłonne włosowate','Węzeł chłonny','Przewód limfatyczny','Duża żyła'],steps:[
    [0,'Wskaż nazwę miejsca A.','Stąd przesącza się część osocza.'],
    [1,'Co znajduje się w miejscu B?','Płyn tkankowy bezpośrednio otacza tu komórki.'],
    [2,'Jak nazywa się pierwszy odcinek C?','Od tego odcinka używamy nazwy „chłonka”.'],
    [3,'Czym jest punkt D?','Tu chłonka jest filtrowana.'],
    [4,'Jakie naczynie reprezentuje E?','To ostatni odcinek przed ujściem do układu krwionośnego.'],
    [5,'Które naczynie otrzymuje chłonkę w F?','Tu odprowadzona woda i inne substancje znów łączą się z krwią.'],
    [3,'Gdzie na tej trasie zostaną zatrzymane liczne drobnoustroje?','Szukaj filtra D.'],
    [1,'Gdzie płyn już opuścił A, ale jeszcze nie stał się limfą?','To etap B, między krwią a początkiem naczynia chłonnego.']
   ]},
   immunity:{choices:['Czynna naturalna','Czynna sztuczna','Bierna naturalna','Bierna sztuczna'],steps:[
    [0,'Po zakażeniu organizm wytworzył własne przeciwciała.','Własna reakcja na zakażenie powstaje bez zabiegu.'],
    [2,'Dziecko korzysta z przeciwciał obecnych w mleku matki.','Organizm dziecka otrzymuje gotowe przeciwciała podczas karmienia.'],
    [3,'W preparacie podano gotowe przeciwciała wiążące toksynę.','Przeciwciała powstały poza organizmem biorcy i podano je w preparacie.'],
    [1,'Szczepienie pobudziło limfocyty do reakcji.','Własną reakcję wywołał podany preparat.'],
    [2,'Przeciwciała matki przeniknęły przez łożysko.','Przeciwciała wytworzyła matka, a dziecko otrzymało je bez zabiegu.'],
    [1,'Po dawce przypominającej szczepionki organizm rozpoznał antygen.','Pamięć uruchomiła się po podaniu preparatu.'],
    [0,'Po bezobjawowym zakażeniu powstały komórki pamięci.','Znaczenie ma własna reakcja po kontakcie z drobnoustrojem.'],
    [3,'Pacjent dostał surowicę odpornościową.','Surowica dostarcza gotowe białka obronne.']
   ]},
   disorders:{choices:['Alergia kontaktowa','Alergia wziewna','Alergia pokarmowa','Odrzucenie przeszczepu','Niedobór odporności'],steps:[
    [1,'Uczeń ma potwierdzone uczulenie na wdychane pyłki traw.','Zwróć uwagę na drogę oddechową.'],
    [3,'Układ odpornościowy biorcy atakuje przeszczepioną nerkę.','Komórki biorcy rozpoznają antygeny narządu dawcy jako obce.'],
    [0,'Znany alergen w nowym kremie wywołał wyprysk na dłoniach.','Kosmetyk zetknął się ze skórą.'],
    [2,'Dziecko z uczuleniem na jajko dostało wysypki po jego zjedzeniu.','Liczy się droga kontaktu z jajkiem, nawet jeśli zmiany widać na skórze.'],
    [4,'Nieleczone zakażenie HIV poważnie osłabiło mechanizmy obronne.','Jest to za mała zdolność obrony przed zakażeniami.'],
    [1,'Uczulona osoba reaguje na drobiny wdychane razem z kurzem.','Alergen dostaje się do organizmu razem z powietrzem.'],
    [0,'Uczulenie na metal wywołuje zmianę pod bransoletką.','Miejsce zmiany odpowiada miejscu zetknięcia skóry z metalem.'],
    [3,'Odporność biorcy rozpoznała obce antygeny i uszkodziła wszczepiony narząd.','Sprawdź, co w tej sytuacji zostało zaatakowane.']
   ]}
 };
 const menus={lymph:['road','body','valve','compare',''],immunity:['cells','shield','curve','grid','xy'],disorders:['','air','','donor','']};
 function create(key){
   const info=notes[key],game=practice[key];
   function intro(){
    return `<details class="heart-guide def-study" id="${key}-study" open>
      <summary>Co musisz umieć na sprawdzian</summary>
      <div class="hb-intro-actions">
        <button type="button" class="secondary" data-m="${key}-mix" data-mode="short">5 pytań na start</button>
        <button type="button" class="secondary" id="df-jump">${info.task} ↓</button>
        <button type="button" class="secondary" id="df-quiz">Wybierz quiz ↓</button>
      </div>
      <div class="hb-notes">${info.sections.map(([head,...lines],i)=>{
        const id=menus[key][i];
        let more='';
        if(id==='body')more='A – migdałki, B – grasica, C – śledziona, D – węzły pachowe, E – pachwinowe, F – podkolanowe.';
        if(id==='valve')more='A – zastawka otwarta, B – zamknięta, C – nieszczelna, D – ucisk mięśni.';
        if(id==='cells')more='A – makrofag. B – komórka pochodząca z limfocytu B wydziela przeciwciała. C – limfocyt T atakuje zakażoną komórkę.';
        if(id==='shield')more='A – bariera skóry, B – śluz przesuwany przez rzęski, C – makrofag pochłania drobinę.';
        if(id==='xy')more='X – szczepionka. Y – surowica odpornościowa.';
        if(id==='donor')more='Porównuj kolumny. W modelu wszystkie trzy symbole biorcy są takie jak w wierszu B. W praktyce potrzebnych jest wiele badań.';
        if(id==='grid')more='A – czynna naturalna. B – czynna sztuczna. C – bierna naturalna. D – bierna sztuczna.';
        if(id==='compare')more='K – krwionośny. L – limfatyczny. Brakujący płyn to chłonka.';
        return '<section><h3>'+(i+1)+'. '+head+'</h3>'+lines.map((s,j)=>'<p'+(j===1&&key==='disorders'&&i===2?' class="hb-red"':'')+'>'+s+'</p>').join('')+(id?figure(id):'')+(more?'<p class="hb-blue">'+more+'</p>':'')+'</section>';
      }).join('')}</div>
      <p class="df-ref">Uzupełnienia · ${info.ref}</p>
    </details>
    <details id="df-game" class="heart-guide">
      <summary>${info.task} · 8 przykładów</summary>
      <div class="df-panel">
       ${game.art?figure(game.art):''}
       <div><small id="df-progress"></small><h3 aria-live="polite" id="df-prompt"></h3>
       <div class="df-choices">${game.choices.map((_,i)=>'<button class="secondary" id="df-'+i+'"></button>').join('')}</div>
       <p id="df-feedback" role="status"></p><button class="primary" id="df-next">Dalej</button></div>
      </div>
    </details>`;
   }
   function bind(el){
     const study=el(key+'-study'),panel=el('df-game'),next=el('df-next'),tip=el('df-feedback');
     const buttons=game.choices.map((_,i)=>el('df-'+i));
     el('df-jump').onclick=()=>{study.open=false;panel.open=true;panel.scrollIntoView?.({block:'start'});};
     el('df-quiz').onclick=()=>{study.open=panel.open=false;el(key+'-recall').scrollIntoView?.({block:'center'});};
     let steps=game.steps,pos=0,score=0,failed=false;
     function draw(){
       const [target,prompt,hint]=steps[pos];
       failed=false;
       el('df-progress').textContent='Próba '+(pos+1)+' z '+steps.length;
       el('df-prompt').textContent=prompt;
       next.disabled=true;next.textContent=pos+1===steps.length?'Jeszcze raz':'Dalej';tip.textContent='';
       window.QuizCore.shuffle(game.choices).forEach((value,i)=>{
         const b=buttons[i];b.disabled=false;b.className='secondary';b.textContent=value;
         b.onclick=()=>{
           if(b.disabled||!next.disabled)return;
           if(value!==game.choices[target]){
             failed=true;b.disabled=true;b.className='secondary df-no';tip.textContent='Spróbuj ponownie. '+hint;
           }else{
             if(!failed)score++;
             buttons.forEach(btn=>btn.disabled=true);b.className='secondary df-yes';next.disabled=false;
             tip.textContent='Dobrze! '+hint+(pos+1===steps.length?' Za pierwszym razem • '+score+' z '+steps.length:'');
           }
         };
       });
     }
     next.onclick=()=>{
       if(next.disabled)return;
       if(++pos===steps.length){steps=window.QuizCore.shuffle(game.steps);pos=score=0;}
       draw();panel.scrollIntoView?.({block:'start'});
     };
     draw();
   }
   return {intro,bind};
 }
 window.DefenceLesson={figure,drawings,captions,create};
})();
