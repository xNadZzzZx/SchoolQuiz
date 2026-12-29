/* Klasa 7, rozdział IV, temat 3, s. 92–95. Identyfikatory są częścią historii graczy. */
(() => {
  'use strict';
  const parts=[];
  let part;
  function unit(id,title,description,sourcePages) {
    part={id:'heart-'+id,grade:7,subjectId:'biology',topicId:'biology-heart',
      subject:'Biologia · układ krążenia',title,description,sourcePages,kind:'text',questions:[]};
    parts.push(part);
  }
  function ask(key,sourcePage,prompt,name,wrong,explanation,heartFigure,context) {
    const id=part.id+'-'+key;
    const wrongOptions=typeof wrong==='string'?wrong.split('|'):wrong.filter(x=>x!==name);
    if(wrongOptions.length<5||new Set([name,...wrongOptions]).size!==wrongOptions.length+1)throw Error(id);
    part.questions.push({id,sourcePage,kind:'text',category:part.title,prompt,name,wrongOptions,explanation,heartFigure,context});
  }
  const walls=['Osierdzie','Przegroda serca','Zastawki','Naczynia wieńcowe','Naturalny rozrusznik serca','Mięsień sercowy'];
  const chambers=['Prawy przedsionek','Prawa komora','Lewy przedsionek','Lewa komora','Aorta','Tętnice płucne','Żyły główne','Żyły płucne'];
  const organs=['Żyły główne','Tętnice płucne','Żyły płucne','Aorta','Tętnice wieńcowe','Żyły wieńcowe'];
  const nums=(a,unit='')=>a.map(x=>String(x).replace('.',',')+unit);
  const number=(id,page,prompt,answer,options,unit,why,pic,context)=>
    ask(id,page,prompt,nums([answer],unit)[0],nums(options,unit),why,pic,context);

  unit('structure','Budowa serca','Rozpoznaj cztery jamy serca. Odróżnij funkcje przegród i zastawek.','92–93');
  ask('pump',92,'Dlaczego pracę serca porównuje się do pracy pompy?',
    'Rytmiczne skurcze wprawiają krew w ruch.',
    'Serce samo wytwarza tlen.|Serce filtruje krew i wytwarza mocz.|Serce produkuje krwinki czerwone.|Serce rozkłada pokarm.|Serce zamienia krew w limfę.',
    'Kurczące się komory wypychają krew do tętnic. Dzięki kolejnym skurczom krew stale krąży.');
  ask('shape',92,'Który opis najlepiej oddaje wielkość i kształt serca człowieka?',
    'Wielkość zaciśniętej pięści, zwężenie u dołu',
    'Wielkość kciuka, kształt walca|Wielkość dłoni z rozstawionymi palcami, płaski krążek|Wielkość pięści, kształt sześcianu|Wielkość ziarenka grochu, kształt kuli|Wielkość głowy, kształt stożka',
    'Własna pięść daje przybliżone wyobrażenie o wielkości serca. U dołu serce zwęża się ku koniuszkowi.');
  ask('tissue',92,'Która tkanka wykonuje skurcze serca?',
    'Tkanka mięśniowa poprzecznie prążkowana serca',
    'Tkanka mięśniowa gładka|Tkanka mięśniowa poprzecznie prążkowana szkieletowa|Tkanka chrzęstna|Tkanka tłuszczowa|Tkanka nabłonkowa',
    'Komórki mięśnia sercowego są poprzecznie prążkowane i kurczą się niezależnie od naszej woli.');
  ask('protect',92,'Jak nazywa się osłona, która otacza serce i chroni je przed urazami?',
    'Osierdzie',walls,'Osierdzie otacza narząd od zewnątrz. Przegroda leży w jego wnętrzu.');
  ask('cavities',92,'Jakie cztery jamy wyróżniamy w sercu człowieka?',
    'Dwa przedsionki i dwie komory',
    'Jeden przedsionek i trzy komory|Trzy przedsionki i jedną komorę|Cztery komory|Dwa przedsionki i dwie tętnice|Dwie komory i dwie żyły',
    'Po obu stronach serca występuje taki sam układ. U góry jest przedsionek, pod nim komora.');
  ask('side',92,'Które jamy tworzą razem prawą część serca?',
    'Prawy przedsionek i prawa komora',
    'Prawy przedsionek i lewa komora|Prawa komora i lewy przedsionek|Obie komory|Oba przedsionki|Lewy przedsionek i lewa komora',
    'W każdej połowie serca przedsionek łączy się z komorą leżącą po tej samej stronie.');
  const anatomy=[
    ['ra','1','Prawy przedsionek','Do tej jamy żyły główne doprowadzają krew z ciała.'],
    ['rv','2','Prawa komora','Przyjmuje krew z prawego przedsionka i tłoczy ją w stronę płuc.'],
    ['la','3','Lewy przedsionek','Do tej jamy uchodzą żyły płucne. Niżej leży lewa komora.'],
    ['lv','4','Lewa komora','Z tej jamy krew trafia do aorty, a następnie do narządów ciała.']
  ];
  for(const [id,number,name,why] of anatomy)
    ask('map-'+id,93,'Którą jamę serca oznaczono na schemacie numerem '+number+'?',name,chambers,why,'rooms');
  ask('divide',92,'Co oddziela prawą część serca od lewej?', 'Przegroda serca',walls,
    'Przegroda tworzy ścianę pomiędzy obiema stronami serca. W prawidłowo zbudowanym sercu krew z tych stron się nie miesza.');
  ask('hole',93,'Wyobraź sobie otwór w przegrodzie międzykomorowej. Jaką drogą mogłaby wówczas popłynąć krew?',
    'Bezpośrednio z jednej komory do drugiej',
    'Z aorty prosto do prawego przedsionka|Z komory do wnętrza osierdzia|Między przedsionkami przez ten otwór|Z żył głównych bezpośrednio do aorty|Z tętnic płucnych prosto do żył głównych',
    'Otwór łączyłby dwie sąsiednie komory. Prawidłowa przegroda nie pozwala na taki przepływ.','septum');
  ask('gates',92,'Co w sercu działa podobnie jak jednokierunkowe drzwi?', 'Zastawki',walls,
    'Zastawki otwierają się, gdy krew ma popłynąć dalej, i zamykają się, aby zapobiec jej cofaniu.');
  ask('location',92,'Gdzie znajdują się zastawki serca?',
    'Między przedsionkami a komorami oraz u wyjść z komór do tętnic',
    'Między prawym a lewym przedsionkiem|Wyłącznie między dwiema komorami|Tylko w ścianie osierdzia|Między aortą a żyłami głównymi|Wyłącznie w przegrodzie międzykomorowej',
    'Na drodze przedsionek → komora → tętnica krew przechodzi przez dwa kolejne zestawy zastawek.');
  ask('back',92,'Gdyby zastawka między lewym przedsionkiem a lewą komorą nie zamknęła się podczas skurczu komory, dokąd mogłaby się cofnąć krew?',
    'Do lewego przedsionka','Do prawego przedsionka|Do prawej komory|Do żyły głównej dolnej|Do tętnicy płucnej|Do osierdzia',
    'W tym miejscu po drugiej stronie zastawki jest lewy przedsionek. Zamknięcie zastawki zapobiega powrotowi krwi.','rooms');
  ask('muscle',92,'Dlaczego ściany komór są grubsze od ścian przedsionków?',
    'Komory muszą z większą siłą tłoczyć krew do tętnic.',
    'Komory wytwarzają krwinki.|Komory oddzielają serce od płuc.|Komory działają tylko w czasie biegu.|Wyłącznie komory zawierają tlen.|Przedsionki wcale się nie kurczą.',
    'Przedsionki przesuwają krew do sąsiednich komór. Komory tłoczą ją dalej, do płuc i do pozostałych narządów.');
  ask('food',92,'Co bezpośrednio dostarcza mięśniowi serca tlen i substancje odżywcze?',
    'Naczynia wieńcowe',walls,'Naczynia wieńcowe rozgałęziają się w ścianie serca i zaopatrują pracujące komórki mięśniowe.');
  ask('start',92,'Od którego naczynia odchodzą tętnice wieńcowe?',
    'Od aorty','Od żyły głównej górnej|Od żyły głównej dolnej|Od żył płucnych|Od tętnicy ramiennej|Od tętnicy promieniowej',
    'Część utlenowanej krwi wypchniętej do aorty trafia do tętnic wieńcowych, które zasilają sam mięsień sercowy.');
  ask('energy',92,'Dlaczego serce potrzebuje stałego dopływu tlenu i składników odżywczych?',
    'Jego mięsień pracuje przez całe życie i stale zużywa energię.',
    'Magazynuje w sobie cały tlen z płuc.|Wytwarza składniki pokarmowe.|Musi ogrzewać wdychane powietrze.|Gromadzi energię tylko podczas snu.|Zastępuje mięśnie szkieletowe podczas ruchu.',
    'Każdy skurcz wymaga energii. Jej uzyskiwanie w komórkach serca wymaga dostaw tlenu i substancji odżywczych.');
  ask('diagnose',92,'Dwie osoby pomyliły zastawki z przegrodą. Które przyporządkowanie jest poprawne?',
    'Przegroda oddziela strony serca, zastawki zapobiegają cofaniu krwi.',
    'Zastawki oddzielają strony serca, przegroda otacza serce.|Przegroda odżywia serce, zastawki tworzą impulsy.|Zastawki przenoszą tlen, przegroda wywołuje tętno.|Zastawki zastępują osierdzie, przegroda pompuje krew.|Przegroda otwiera się przy każdym skurczu, a zastawki są nieruchome.',
    'Przegroda jest ścianą, a zastawki mogą się otwierać i zamykać. Obie struktury mają inne zadania.');


  unit('flow','Droga krwi','Prześledź obiegi krwi i rozpoznaj naczynia prowadzące do płuc oraz do ciała.','93');
  const vessels=[
    ['body-in',5,'Żyły główne','Żyły główne zbierają odtlenowaną krew z ciała i prowadzą ją do prawego przedsionka.'],
    ['lungs-out',6,'Tętnice płucne','Z prawej komory krew płynie tętnicami płucnymi do płuc.'],
    ['lungs-in',7,'Żyły płucne','Żyły płucne przynoszą utlenowaną krew z płuc do lewego przedsionka.'],
    ['body-out',8,'Aorta','Aorta odbiera krew z lewej komory. Jej odgałęzienia prowadzą do narządów ciała.']
  ];
  for (const [id,n,name,why] of vessels)
    ask('vessel-'+id,93,'Które naczynie lub naczynia oznacza numer '+n+' na schemacie przepływu?',name,organs,why,'flow');
  ask('side',93,'Jaką krew pompują obie strony serca po urodzeniu?',
    'Prawa odtlenowaną, lewa utlenowaną',
    'Prawa utlenowaną, lewa odtlenowaną|Obie części tylko utlenowaną|Obie części tylko odtlenowaną|Obie części mieszaninę obu rodzajów krwi|Zależy to wyłącznie od fazy skurczu',
    'Prawa część kieruje krew do płuc po tlen. Lewa wysyła bogatą w tlen krew do pozostałych narządów.');
  ask('upper',93,'Którędy krew z głowy i kończyn górnych dociera do prawego przedsionka?',
    'Żyłą główną górną','Żyłą główną dolną|Żyłami płucnymi|Aortą|Tętnicami płucnymi|Tętnicami wieńcowymi',
    'Żyła główna górna doprowadza do serca krew z górnej części ciała.');
  ask('lower',93,'Z mięśni nóg krew wraca do serca. Jakim dużym naczyniem dostaje się do prawego przedsionka?',
    'Żyłą główną dolną','Żyłą główną górną|Aortą|Żyłami płucnymi|Tętnicą ramienną|Tętnicą płucną',
    'Z dolnej części ciała krew wraca żyłą główną dolną. Obie żyły główne uchodzą do tego samego przedsionka.');
  const route=[
    ['after-veins','Krew dopłynęła żyłami głównymi do serca. Którą jamę wypełni jako pierwszą?',0,'Najpierw wypełnia prawy przedsionek, dopiero potem płynie do prawej komory.'],
    ['after-ra','Jaki jest następny przystanek krwi po opuszczeniu prawego przedsionka?',1,'Krew przepływa przez zastawkę do prawej komory po tej samej stronie serca.'],
    ['before-lungs','Która jama serca podczas skurczu wypycha krew w stronę płuc?',1,'Prawa komora tłoczy odtlenowaną krew do naczyń prowadzących do płuc.'],
    ['oxygenated','Która jama serca jako pierwsza otrzymuje krew powracającą z płuc?',2,'Żyły płucne prowadzą do lewego przedsionka. Krew jest już bogata w tlen.'],
    ['before-aorta','Która jama serca tłoczy krew bezpośrednio do aorty?',3,'Lewa komora wyrzuca krew do aorty. Z niej krew płynie do narządów.']
  ];
  route.forEach(([key,prompt,i,why])=>ask(key,93,prompt,chambers[i],chambers,why));
  ask('oxygen',93,'Gdzie na drodze od prawej komory do lewego przedsionka krew pobiera tlen?',
    'W płucach','W prawej komorze|W lewym przedsionku|W aorcie|W zastawce|W żyle głównej',
    'Krew wracająca z płuc ma więcej tlenu niż ta, która do nich dopłynęła.');
  ask('exception',93,'Która para ukazuje, dlaczego same nazwy „tętnica” i „żyła” nie mówią, ile tlenu zawiera krew?',
    'Tętnice płucne niosą krew odtlenowaną, a żyły płucne utlenowaną.',
    'Aorta prowadzi krew do lewej komory.|Żyły główne biegną od serca do płuc.|Tętnice płucne i żyły płucne prowadzą tylko krew utlenowaną.|Żyły płucne doprowadzają odtlenowaną krew do płuc.|Tętnice płucne łączą obie komory.',
    'Tętnice prowadzą krew od serca, a żyły do serca. To kierunek przepływu pozwala je odróżnić.');
  ask('pair',93,'Którą parą naczyń płynie w prawidłowym krążeniu krew bogata w tlen?',
    'Żyłami płucnymi i aortą',
    'Żyłami głównymi i aortą|Żyłami głównymi i tętnicami płucnymi|Tętnicami płucnymi i aortą|Tętnicami płucnymi i żyłami płucnymi|Żyłami głównymi i żyłami płucnymi',
    'Oba naczynia należą do drogi od płuc przez lewą część serca do ciała.');
  ask('sequence',93,'Która droga prowadzi prawidłowo od żył głównych do płuc?',
    'Prawy przedsionek → prawa komora → tętnice płucne',
    'Prawa komora → prawy przedsionek → tętnice płucne|Prawy przedsionek → lewa komora → aorta|Lewy przedsionek → lewa komora → żyły płucne|Prawy przedsionek → prawa komora → żyły płucne|Lewy przedsionek → prawa komora → aorta',
    'W prawej połowie serca krew mija najpierw przedsionek, później komorę. Do płuc prowadzą tętnice płucne.');
  ask('repair',93,'W zapisie „żyły płucne → lewy przedsionek → prawa komora → aorta” zmień jeden element, aby droga była poprawna.',
    'Zamień prawą komorę na lewą komorę.',
    'Zamień aortę na żyłę główną.|Zamień lewy przedsionek na prawy.|Zamień żyły płucne na tętnice płucne.|Zamień prawą komorę na prawy przedsionek.|Zamień żyły płucne na żyły główne.',
    'Z lewego przedsionka krew płynie do lewej komory. Przegroda zapobiega przepływowi na przeciwną stronę.');
  ask('connect',93,'Która kolejność numerów pokazuje drogę od ciała przez prawą część serca do płuc?',
    '5 → 1 → 2 → 6','5 → 2 → 1 → 6|6 → 2 → 1 → 5|5 → 1 → 4 → 8|7 → 3 → 4 → 8|5 → 1 → 2 → 7',
    'Od żył głównych (5) przejdź przez prawy przedsionek (1) i prawą komorę (2) do tętnic płucnych (6).','flow');
  ask('connect2',93,'Którą drogę na schemacie pokona krew z płuc w kierunku narządów ciała?',
    '7 → 3 → 4 → 8','7 → 4 → 3 → 8|6 → 2 → 1 → 5|8 → 4 → 3 → 7|7 → 3 → 2 → 6|5 → 1 → 2 → 6',
    'Z żył płucnych (7) krew przepływa przez lewy przedsionek (3) i lewą komorę (4) do aorty (8).','flow');
  ask('round',93,'Krwinka opuściła prawą komorę. Co musi odwiedzić, zanim trafi do lewej komory?',
    'Płuca i lewy przedsionek','Aortę i prawy przedsionek|Żyłę główną dolną i aortę|Oba przedsionki po kolei|Narządy ciała i żyłę główną|Osierdzie i przegrodę',
    'Krwinka nie przeskakuje przez przegrodę. Najpierw trafia do płuc, a z nich do lewego przedsionka.');


  unit('cycle','Cykl pracy serca','Połącz fazy cyklu z ruchem krwi i oblicz czas pracy serca.','94–95');
  const phases=['Skurcz przedsionków','Skurcz komór','Rozkurcz całego serca','Skurcz tylko lewej komory','Skurcz tylko prawego przedsionka','Jednoczesny skurcz wszystkich jam'];
  const seq=['Przedsionki → komory → rozkurcz','Przedsionki → rozkurcz → komory','Komory → przedsionki → rozkurcz','Komory → rozkurcz → przedsionki','Rozkurcz → komory → przedsionki','Rozkurcz → przedsionki → komory'];
  ask('order',94,'Od skurczu przedsionków zacznij opisywać cykl. W jakiej kolejności wystąpią trzy fazy?',seq[0],seq,
    'Najpierw kurczą się przedsionki, potem komory, a następnie całe serce jest w rozkurczu.');
  ask('atria',94,'Oba przedsionki kurczą się i wtłaczają krew do komór. Która to faza w modelu podręcznikowym?',phases[0],phases,
    'Skurcz przedsionków dopełnia krwią obie komory. To pierwsza faza opisu na s. 94.');
  ask('ventricles',94,'Podczas której fazy krew jest wyrzucana z serca do tętnic?',phases[1],phases,
    'W czasie skurczu komór krew wypływa z prawej komory w stronę płuc, a z lewej do aorty.');
  ask('rest',94,'Co następuje bezpośrednio po skurczu komór w modelu z podręcznika?',phases[2],phases,
    'Po skurczu komór następuje rozkurcz. Rozluźnione są wtedy zarówno przedsionki, jak i komory.');
  ask('fill',94,'Co dzieje się z sercem w fazie rozkurczu całego serca?',
    'Przedsionki i komory są rozluźnione, a krew napływa do serca.',
    'Kurczą się wszystkie cztery jamy.|Krew płynie z aorty do lewej komory.|Obie komory wyrzucają krew do tętnic.|Przedsionki kurczą się z największą siłą.|Serce na stałe przestaje pracować.',
    'Rozkurcz jest częścią każdego cyklu. Umożliwia ponowne napełnianie się jam serca.');
  ask('sync',94,'Prawa komora właśnie wyrzuca krew do naczyń płucnych. Co w tym czasie robi lewa komora?',
    'Tłoczy krew do aorty.','Tłoczy krew do żył głównych.|Czeka na zakończenie pracy prawej komory.|Przesyła krew do prawej komory.|Kurczy się dopiero po rozkurczu przedsionków i komór.|Tłoczy krew do lewego przedsionka.',
    'Obie komory kurczą się w tej samej fazie, lecz tłoczą krew do różnych naczyń.');
  ask('automatic',94,'Co nadaje rytm skurczom serca, także podczas snu?',
    'Naturalny rozrusznik serca',walls,'Wyspecjalizowane komórki serca wytwarzają impulsy elektryczne bez świadomego polecenia.');
  ask('signal',94,'Jakie sygnały wytwarzają komórki naturalnego rozrusznika serca?',
    'Impulsy elektryczne','Fale świetlne|Dźwięki odbierane przez zastawki|Pęcherzyki powietrza|Fale promieniowania cieplnego|Strumienie substancji odżywczych',
    'Impulsy elektryczne pobudzają komórki mięśnia sercowego do skoordynowanych skurczów.');
  ask('control',94,'Uczeń mówi „Gdy śpię, nie steruję mięśniami. Dlaczego serce nadal bije?”. Wybierz wyjaśnienie.',
    'Serce pracuje automatycznie, niezależnie od świadomej decyzji.',
    'We śnie krew przepływa tylko dzięki grawitacji.|Zastawki samodzielnie pompują krew zamiast serca.|Serce w czasie snu przestaje się kurczyć.|Mięśnie nóg zastępują wtedy komory.|Podczas snu czynny pozostaje tylko jeden przedsionek.',
    'Naturalny rozrusznik działa również podczas snu. Rytm serca może się przy tym zmieniać.');
  ask('valve',94,'Komory się kurczą. Co zapobiega powrotowi krwi z komór do przedsionków?',
    'Zamknięcie zastawek między przedsionkami i komorami',
    'Otwarcie zastawek między przedsionkami i komorami|Przesunięcie przegrody ku górze|Skurcz osierdzia|Zmiana kierunku tętna|Zamknięcie żył głównych',
    'Gdy ciśnienie w komorach wzrasta, zastawki prowadzące do przedsionków zamykają się. Krew może zostać wypchnięta do tętnic.');
  const times=[0.15,0.3,0.35,0.45,0.65,0.8];
  number('total',95,'Ile trwa cały cykl w przykładzie z ramki „W liczbach”?',0.8,times,' s',
    'W podanym modelu 0,15 s + 0,30 s + 0,35 s = 0,80 s. Przy innym tętnie długość cyklu może być inna.');
  ask('longest',95,'Która faza zajmuje najwięcej czasu w przykładowym cyklu?',phases[2],phases,
    'Rozkurcz trwa 0,35 s. To więcej niż 0,30 s skurczu komór i 0,15 s skurczu przedsionków.','timeline');
  number('missing',95,'W całym cyklu trwającym 0,80 s brakuje czasu jednej fazy. Oblicz czas skurczu komór.',0.3,times,' s',
    'Odejmij czasy pozostałych faz. 0,80 − 0,15 − 0,35 = 0,30 s.','missing');
  number('both',95,'Ile czasu w jednym cyklu zajmują łącznie obie fazy skurczu?',0.45,times,' s',
    'Dodaj czas skurczu przedsionków i skurczu komór. 0,15 + 0,30 = 0,45 s.','timeline');
  number('diff',95,'O ile dłużej trwa rozkurcz całego serca niż skurcz przedsionków?',0.2,[0.05,0.15,0.20,0.25,0.3,0.5],' s',
    'Porównaj pierwszą i ostatnią fazę. 0,35 − 0,15 = 0,20 s.','timeline');
  ask('moment',95,'Od początku skurczu przedsionków minęło 0,25 s. Która faza trwa w tym momencie?',phases[1],phases,
    'Pierwsza faza kończy się po 0,15 s, a druga po 0,45 s od początku cyklu. Chwila 0,25 s wypada w drugiej fazie.','timeline');
  number('ten',95,'Przyjmij, że jeden cykl trwa 0,8 s. Ile czasu zajmie 10 takich cykli?',8,[0.8,1.25,6,8,10,80],' s',
    'Pomnóż długość jednego cyklu przez ich liczbę. 10 · 0,8 s = 8 s.');
  number('minute',95,'Serce wykonuje jeden pełny cykl co 0,8 s. Ile cykli wykona w ciągu minuty?',75,[48,60,72,75,80,100],'',
    'Minuta to 60 sekund. W 60 sekundach mieści się 60 : 0,8 = 75 cykli.');
  ask('speed',95,'Czas jednego cyklu skrócił się z 0,8 s do 0,6 s. Jak zmieniła się liczba cykli w ciągu minuty?',
    'Wzrosła z 75 do 100.','Zmalała z 80 do 60.|Wzrosła z 60 do 80.|Zmalała ze 100 do 75.|Pozostała równa 75.|Wzrosła z 75 do 150.',
    '60 : 0,8 = 75, a 60 : 0,6 = 100. Im krótszy pojedynczy cykl, tym więcej cykli mieści się w minucie.');
  number('vent-time',95,'Ile łącznie trwa skurcz komór w 20 cyklach o takich czasach jak na osi?',6,[3,5,6,7,9,16],' s',
    'W jednym cyklu komory kurczą się przez 0,30 s. W 20 cyklach jest to 20 · 0,30 s = 6 s.','timeline');


  unit('pulse','Tętno, ciśnienie i EKG','Czytaj wskazania urządzeń i rozróżniaj sposoby badania pracy serca.','94–95');
  const metrics=['Tętno','Ciśnienie skurczowe','Ciśnienie rozkurczowe','Elektrokardiogram','Czas cyklu serca','Objętość krwi pompowanej w ciągu minuty'];
  ask('wave',94,'Jak nazywa się wyczuwalne na nadgarstku rytmiczne rozciąganie ściany tętnicy?',
    'Tętno',metrics,'Każdy wyrzut krwi powoduje falę zmian ciśnienia w tętnicach. Możemy ją wyczuć jako tętno, czyli puls.');
  ask('pressure',94,'Które zdanie opisuje ciśnienie krwi w tętnicach?',
    'Określa, jak mocno krew naciska na ściany tętnic.',
    'Określa, ile uderzeń serca przypada na minutę.|Wskazuje objętość krwi w całym ciele.|Podaje czas skurczu przedsionków.|Oznacza zawartość tlenu w płucach.|Mierzy aktywność elektryczną serca.',
    'Ciśnienie zmienia się w czasie cyklu. Podczas skurczu lewej komory ciśnienie w dużych tętnicach ciała rośnie.');
  ask('units',94,'Które jednostki pasują kolejno do tętna i ciśnienia krwi?',
    'Uderzenia na minutę i mm Hg','mm Hg i uderzenia na minutę|Litry i sekundy|Uderzenia na minutę i litry|Sekundy i milimetry|mm Hg i litry na minutę',
    'Tętno podajemy jako liczbę uderzeń na minutę, a ciśnienie krwi zwykle w milimetrach słupa rtęci.');
  ask('adult',94,'Jaki zakres tętna spoczynkowego dorosłego podaje podręcznik jako typowy przykład?',
    '60–80 uderzeń/min','10–20 uderzeń/min|25–40 uderzeń/min|90–110 uderzeń/min|120–150 uderzeń/min|180–200 uderzeń/min',
    'Na s. 94 podano 60–80 uderzeń na minutę. Wartości przykładowe z lekcji nie służą do oceny własnego stanu zdrowia.');
  ask('children',94,'Jak według podręcznika tętno spoczynkowe dzieci wypada zwykle w porównaniu z tętnem dorosłych?',
    'Zwykle jest wyższe.','Zawsze jest identyczne.|Zwykle jest niższe.|Zawsze jest dwa razy niższe.|Nie można go wyrazić w uderzeniach na minutę.|Można je wyczuć tylko po biegu.',
    'Na tętno wpływają m.in. wiek i aktywność. Opis dotyczy ogólnej tendencji, a nie każdej pary osób.');
  ask('site',94,'O której tętnicy mówi podręcznik przy przykładzie pomiaru ciśnienia 120/80 mm Hg na ramieniu?',
    'O tętnicy ramiennej','O tętnicy płucnej|O tętnicy wieńcowej|O tętnicy promieniowej przy nadgarstku|O aorcie|O tętnicy udowej',
    'Przykład dotyczy tętnicy ramiennej. Do liczenia tętna w doświadczeniu na s. 95 wybrano z kolei tętnicę promieniową.');
  ask('sys',94,'Co oznacza pierwsza liczba w podręcznikowym zapisie 120/80 mm Hg?',
    'Ciśnienie skurczowe',metrics,'120 mm Hg to w tym przykładzie najwyższe ciśnienie w tętnicy w trakcie skurczu lewej komory.');
  ask('dia',94,'Co w przykładzie na ekranie oznacza liczba 80?',
    'Ciśnienie rozkurczowe',metrics,'Dolna wartość odczytu ciśnienia przypada na rozkurcz komór. Tętno ma osobny odczyt.','bp');
  number('read',94,'Odczytaj z urządzenia tętno w uderzeniach na minutę.',72,[40,60,72,80,120,200],'',
    'W wierszu PULS widnieje 72/min. Dwa wyższe wiersze pokazują ciśnienie.','bp');
  number('subtract',94,'O ile ciśnienie skurczowe na ekranie przewyższa rozkurczowe?',40,[8,40,48,72,80,200],' mm Hg',
    'Odejmij wartości opisane tą samą jednostką. 120 mm Hg − 80 mm Hg = 40 mm Hg.','bp');
  ask('read-two',94,'Który zapis poprawnie oddziela odczyt ciśnienia od tętna?',
    'Ciśnienie 114/74 mm Hg, tętno 68/min','Ciśnienie 114/68 mm Hg, tętno 74/min|Ciśnienie 74/114 mm Hg, tętno 68/min|Ciśnienie 68/74 mm Hg, tętno 114/min|Ciśnienie 114/74 uderzeń/min, tętno 68 mm Hg|Ciśnienie 74/68 mm Hg, tętno 114/min',
    'Odczytaj po kolei ciśnienie skurczowe i rozkurczowe, a potem oddzielnie puls.','bp2');
  ask('higher',94,'Kiedy ciśnienie w tętnicy ramiennej osiąga w cyklu najwyższą wartość?',
    'Podczas skurczu lewej komory','Podczas rozkurczu całego serca|Podczas samego skurczu przedsionków|Przy napływie krwi do prawego przedsionka, niezależnie od pracy lewej komory|Tylko w czasie snu|Ciśnienie w cyklu nie zmienia się.',
    'Kiedy lewa komora tłoczy krew do aorty, wzrasta ciśnienie w tętnicach prowadzących krew do ciała.');
  ask('ekg',94,'Jak nazywa się zapis aktywności elektrycznej serca?',
    'Elektrokardiogram',metrics,'Skrót EKG oznacza elektrokardiogram. Zapis pomaga śledzić rytm pracy serca.');
  ask('ekg-task',94,'Na które pytanie najlepiej odpowie zapis EKG?',
    'Czy pobudzenia elektryczne serca pojawiają się regularnie?',
    'Ile litrów krwi zawiera organizm?|Jaka jest masa serca?|Ile tlenu mieści się w płucach?|Jaki jest kolor krwi w tętnicach?|Ile milimetrów grubości ma osierdzie?',
    'EKG pokazuje zmiany aktywności elektrycznej w czasie. Można porównać odstępy między powtarzającymi się fragmentami zapisu.');
  ask('regular',94,'Który z dwóch uproszczonych zapisów ma jednakowe odstępy między zaznaczonymi pobudzeniami?',
    'Tylko zapis I','Tylko zapis II|Oba zapisy|Żaden z nich|Tylko końcówka zapisu II|Nie da się porównać odstępów na wspólnej skali czasu.',
    'W zapisie I wszystkie odstępy są równe. W II zmieniają się, chociaż liczba znaczników jest taka sama.','beats');
  ask('need',94,'Dlaczego tętno zwykle przyspiesza, kiedy zaczynamy biec?',
    'Pracujące mięśnie potrzebują więcej tlenu i składników odżywczych.',
    'Mięśnie podczas ruchu zużywają mniej energii.|Serce na czas biegu przestaje pompować krew.|Tlen zaczyna powstawać w komorach.|Zastawki przestają się otwierać.|Mięśnie przestają korzystać z tlenu.',
    'Szybsza praca serca pomaga dostarczyć w ciągu minuty więcej krwi do aktywnych mięśni.');
  ask('stress',94,'Uczeń siedzi, ale przed występem publicznym jego serce przyspiesza. Co według lekcji może to wyjaśnić?',
    'Stres związany z występem','Przejście w głęboki sen|Trwała zamiana ról obu komór|Zanik naturalnego rozrusznika|Zmiana liczby przedsionków|Zamiana tętnic w żyły',
    'Tętno może wzrosnąć również pod wpływem emocji. Sam pomiar nie dowodzi, że osoba przed chwilą ćwiczyła.');
  ask('sleep',94,'W której sytuacji wartości tętna i ciśnienia są zwykle niższe niż podczas intensywnego biegu?',
    'Podczas snu i spokojnego odpoczynku','Podczas sprintu|Podczas finiszu wyścigu|Przy szybkim wbieganiu po schodach|Podczas intensywnej gry w koszykówkę|Podczas szybkiego biegu pod górę',
    'W czasie odpoczynku mięśnie na ogół potrzebują mniejszego dopływu tlenu niż podczas dużego wysiłku.');
  ask('wrong-unit',94,'W zeszycie jest zdanie „Puls po biegu wyniósł 132 mm Hg”. Jak poprawić samą jednostkę tętna?',
    '132 uderzenia na minutę','132 milimetry słupa rtęci|132 litry na minutę|132 sekundy|132 gramy|132 paskale',
    'Puls jest częstością. Jednostki mm Hg i paskale dotyczą ciśnienia.');
  ask('distinguish',94,'Dwaj uczniowie mają w modelowym przykładzie takie samo tętno. Czy na tej podstawie znamy ich ciśnienie krwi?',
    'Nie. Liczba uderzeń nie określa bezpośrednio wartości ciśnienia.',
    'Tak. Tętno jest zawsze równe ciśnieniu skurczowemu.|Tak. Ciśnienie rozkurczowe to podwojone tętno.|Tak. Ciśnienie to liczba uderzeń podzielona przez dwa.|Tak. Obaj mają dokładnie 120/80 mm Hg.|Tak. Wystarczy zmienić jednostkę z uderzeń/min na mm Hg.',
    'Tętno mówi, jak często odczuwamy fale pulsu. Do ustalenia wartości ciśnienia potrzebny jest odrębny pomiar.');


  unit('lab','Wysiłek i tętno','Rozpoznaj próbę kontrolną, odczytaj pomiary i wyciągnij wnioski.','94–95');
  const plan='Dziesięć osób podzielono po równo na dwie grupy. Przez 5 minut grupa A biegła, a grupa B odpoczywała. Zmierzono tętno przed tym czasem i zaraz po nim.';
  ask('problem',95,'Na które pytanie można odpowiedzieć dzięki temu badaniu?',
    'Czy bieg wpływa na tętno?',
    'Czy bieganie zmienia budowę serca?|Czy od wzrostu zależy liczba zastawek?|Jakie jest ciśnienie krwi po biegu?|Ile tlenu zużywa serce?|Jak sen wpływa na tętno?',
    'Porównujemy dwa rodzaje aktywności, a wynikiem pomiaru jest tętno.',null,plan);
  ask('hypothesis',95,'Które zdanie jest hipotezą przewidującą wpływ biegu na tętno?',
    'Po biegu tętno wzrośnie bardziej niż po odpoczynku.',
    'Czy bieg zmienia tętno?|Do pomiaru przygotowano stoper.|W badaniu uczestniczyło 10 osób.|Zapisz wyniki w tabeli.|Każda grupa liczyła 5 osób.',
    'Hipoteza to przewidywana odpowiedź na pytanie. Można ją sprawdzić, porównując wyniki grup.',null,plan);
  const groups=['Grupa A','Grupa B','Obie grupy łącznie','Osoba obsługująca stoper','Tylko pierwsza osoba z każdej grupy','Żadna z grup'];
  ask('test',95,'Która grupa jest próbą badawczą?',groups[0],groups,'Grupa A wykonała wysiłek, którego wpływ badamy.',null,plan);
  ask('control',95,'Która grupa pełni funkcję próby kontrolnej?',groups[1],groups,
    'U osób z grupy B można sprawdzić, jak w tym samym czasie zmieni się tętno bez biegu.',null,plan);
  const variables=['Rodzaj aktywności','Tętno w uderzeniach na minutę','Czas obserwacji w obu grupach','Liczebność grupy','Miejsce pomiaru na ręce','Liczba pomiarów u jednej osoby'];
  ask('independent',95,'Co celowo zmieniono między grupami, aby zbadać wpływ wysiłku?',variables[0],variables,
    'Uczestnicy albo biegli, albo odpoczywali. To badany czynnik.',null,plan);
  ask('dependent',95,'Która wielkość jest wynikiem badanego wpływu wysiłku?',variables[1],variables,
    'Tętno jest mierzoną odpowiedzią organizmu na aktywność.',null,plan);
  ask('before',95,'Dlaczego tętno sprawdza się również przed biegiem?',
    'Żeby ustalić, o ile zmieniło się względem wartości początkowej.',
    'Żeby wybrać najwyższy wynik i usunąć resztę.|Żeby ustalić liczbę komór serca.|Żeby zastąpić pomiar po biegu.|Żeby obliczyć objętość krwi bez innych danych.|Żeby na tej podstawie wyliczyć ciśnienie.',
    'Dwie osoby mogą zacząć z różnym tętnem. Zestawienie wyników przed i po pokazuje zmianę.');
  ask('fair',95,'W grupie A drugi pomiar wykonano tuż po biegu, a w B dopiero po kolejnych 15 minutach. Co poprawić?',
    'Drugi pomiar w obu grupach wykonać od razu po upływie 5 minut.',
    'Zrezygnować z grupy B.|W obu grupach mierzyć tylko przed badaniem.|Porównać wyniki różnych osób z różnych dni.|Kazać obu grupom biec.|U każdego zastosować inną jednostkę tętna.',
    'Wyrównujemy czas obserwacji, aby badać wpływ samej aktywności.',null,plan);
  ask('radial',95,'Nad którą tętnicą w okolicy nadgarstka badano puls w opisie z podręcznika?',
    'Nad tętnicą promieniową','Nad aortą|Nad tętnicą płucną|Nad tętnicą wieńcową|Nad tętnicą szyjną|Nad tętnicą udową',
    'Przy nadgarstku po stronie kciuka można wyczuć falę tętna na tętnicy promieniowej.');
  ask('fingers',95,'Którą parę palców wskazano w opisie pomiaru tętna na nadgarstku?',
    'Wskazujący i środkowy','Kciuk i mały|Kciuk i wskazujący|Mały i serdeczny|Środkowy i kciuk|Wskazujący i mały',
    'W doświadczeniu wykorzystano palec wskazujący i środkowy drugiej ręki.');
  number('twice',95,'W 30 sekund naliczono 39 uderzeń. Jakiemu tętnu na minutę odpowiada ten pomiar?',78,[19.5,30,39,69,78,117],' ud./min',
    'Minuta ma dwie połówki po 30 sekund. 39 · 2 = 78.');
  number('reverse',95,'Uczeń pomnożył liczbę uderzeń z 30 sekund przez dwa i otrzymał 96 ud./min. Ile uderzeń naliczył?',48,[24,32,46,48,96,192],'',
    'Odwróć działanie. 96 : 2 = 48 uderzeń w pół minuty.');
  number('table',95,'Jakie średnie tętno na minutę miała grupa A po biegu?',122,[36,50,61,72,97,122],' ud./min',
    'W tabeli podano 61 uderzeń w 30 s. 61 · 2 = 122 uderzenia na minutę.','lab');
  number('increase',95,'O ile wzrosło średnie tętno na minutę w grupie A?',50,[2,25,36,50,61,122],' ud./min',
    'Różnica w 30 s to 61 − 36 = 25. Po przeliczeniu na minutę otrzymujemy 25 · 2 = 50.','lab');
  ask('rest',95,'Jak zmieniło się średnie tętno na minutę w grupie odpoczywającej?',
    'Spadło o 2 ud./min','Wzrosło o 2 ud./min|Spadło o 1 ud./min|Nie zmieniło się.|Wzrosło o 50 ud./min|Spadło o 36 ud./min',
    'Przed odpoczynkiem było to 37 · 2 = 74, a po nim 36 · 2 = 72 ud./min.','lab');
  ask('evidence',95,'Który wniosek jest uzasadniony na podstawie tych średnich?',
    'Po biegu średnie tętno wyraźnie wzrosło, a po odpoczynku zmieniło się niewiele.',
    'Tętno każdego uczestnika wzrosło o 50 ud./min.|Wszyscy mieli na początku taki sam puls.|Bieg obniżył średnie tętno.|Po biegu na pewno wzrosło też ciśnienie każdej osoby.|Wyniki dowodzą, że tętno nigdy się nie zmienia.',
    'W grupie A średnie tętno wzrosło o 50 ud./min, w B spadło o 2. Średnie nie pokazują wyniku każdego uczestnika.','lab');
  ask('reason',94,'Po co podczas biegu serce szybciej tłoczy krew?',
    'Pracujące mięśnie potrzebują więcej tlenu i substancji odżywczych.',
    'Mięśnie przestają wtedy potrzebować tlenu.|Żeby zatrzymać przepływ przez płuca.|Żeby krew mogła omijać wszystkie naczynia.|Żeby zamknąć na stałe wszystkie zastawki.|Żeby zablokować dopływ krwi do mięśnia sercowego.',
    'Podczas wysiłku mięśnie zużywają więcej energii. Sprawniejszy transport krwi pomaga zaspokoić ich większe potrzeby.');
  number('litres',95,'W modelu serce pompuje 6 l krwi na minutę. Podczas wysiłku przepływ zwiększa się czterokrotnie. Ile wynosi teraz?',24,[1.5,6,10,18,24,30],' l/min',
    'Czterokrotnie oznacza cztery razy tyle. 4 · 6 l/min = 24 l/min.');
  number('total',95,'Ile litrów krwi przepompuje serce w 3 minuty przy stałym przepływie 6 l/min?',18,[2,3,6,9,12,18],' l',
    '3 · 6 l = 18 l. Ta sama krew wielokrotnie krąży w organizmie.');
  ask('new-plan',95,'Jak zmienić projekt, żeby zbadać wpływ wysiłku na ciśnienie krwi?',
    'Porównać zmiany ciśnienia przed i po biegu oraz przed i po odpoczynku.',
    'Zmierzyć tylko tętno po biegu.|Porównać liczbę osób w dwóch grupach.|Zmierzyć ciśnienie tylko przed biegiem.|Po biegu sprawdzić puls, po odpoczynku wzrost.|Porównać czas biegu z liczbą zastawek.',
    'Nowe pytanie dotyczy ciśnienia. Potrzebne są pomiary ciśnieniomierzem w obu grupach, w porównywalnych warunkach.');

  window.QUIZ_MODULES.push(...parts,{
    id:'heart-mix',grade:7,subjectId:'biology',topicId:'biology-heart',
    subject:'Biologia · układ krążenia',title:'Sprawdzian z budowy i pracy serca',
    description:'Sprawdź się w pięciu częściach tematu. W krótkiej rundzie dostaniesz po 4 pytania z każdej części.',
    sourcePages:'92–95',kind:'text',isAggregate:true,
    questions:parts.flatMap(m=>m.questions.map(q=>({...q,sourceId:m.id})))
  });
})();
