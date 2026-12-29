/* Klasa 7, rozdział IV, temat 2, s. 88–91. Identyfikatory są częścią historii graczy. */
(() => {
  'use strict';
  const parts=[];
  let part;
  function unit(id,title,description,sourcePages) {
    part={id:'circulation-'+id,grade:7,subjectId:'biology',topicId:'biology-circulation',
      subject:'Biologia · układ krążenia',title,description,sourcePages,kind:'text',questions:[]};
    parts.push(part);
  }
  function ask(key,sourcePage,prompt,name,wrong,explanation,circulationFigure,context) {
    const id=part.id+'-'+key;
    const wrongOptions=typeof wrong==='string'?wrong.split('|'):wrong.filter(x=>x!==name);
    if(wrongOptions.length<5||new Set([name,...wrongOptions]).size!==wrongOptions.length+1)throw Error(id);
    part.questions.push({id,sourcePage,kind:'text',category:part.title,prompt,name,wrongOptions,explanation,circulationFigure,context});
  }

  const chambers=['Prawa komora','Prawy przedsionek','Lewa komora','Lewy przedsionek'];
  const [rk,rp,lk,lp]=chambers;
  const arteries=['Pień płucny','Tętnice płucne','Aorta','Tętnice narządów ciała'];
  const [trunk,pa,aorta]=arteries;
  const pv='Żyły płucne',vc='Żyły główne',lungs='Naczynia włosowate płuc',body='Naczynia włosowate mięśni nóg';
  const sites=[...chambers,'Obie komory','Oba przedsionki'];
  const vessels=[...arteries,pv,vc,lungs,body];
  const arrowPairs=['1 i 2','1 i 3','1 i 4','2 i 3','2 i 4','3 i 4'];
  const observationPairs=['I i II','I i III','I i IV','II i III','II i IV','III i IV'];
  const routes=['Prawa komora → lewy przedsionek','Lewa komora → prawy przedsionek',
    'Prawa komora → prawy przedsionek','Lewa komora → lewy przedsionek',
    'Lewy przedsionek → prawa komora','Prawy przedsionek → lewa komora'];
  const sections=['A','B','C','A i B','B i C','A i C'];
  function order(key,page,prompt,items,explanation,figure){
    const [a,b,c]=items;
    const seq=[[a,b,c],[a,c,b],[b,a,c],[b,c,a],[c,a,b],[c,b,a]].map(o=>o.join(' → '));
    ask(key,page,prompt,seq[0],seq,explanation,figure);
  }

  unit('map','Serce i sieć naczyń','Rozpoznaj kierunek przepływu, odczytaj strzałki i nazwij naczynia.','88–89');
  ask('parts',88,'Które narządy tworzą układ krwionośny człowieka?','Serce i naczynia krwionośne',
    'Serce i płuca|Płuca i naczynia limfatyczne|Tylko tętnice i żyły|Serce i węzły chłonne|Płuca i oskrzela',
    'Serce wprawia krew w ruch. Tętnice, naczynia włosowate i żyły tworzą dla niej drogę.');
  ask('closed',88,'Dlaczego układ krwionośny człowieka nazywamy zamkniętym?','Krew krąży wewnątrz serca i naczyń.',
    'Substancje nie przenikają przez ściany naczyń.|Wszystkie zastawki są stale zamknięte.|Krew płynie wyłącznie w sercu.|Krew nigdy nie trafia do płuc.|Tętnice i żyły tworzą odrębne układy bez połączeń.',
    'Krew pozostaje w układzie naczyń i sercu. Przez cienkie ściany naczyń włosowatych mogą przenikać np. tlen i składniki odżywcze.');
  ask('pump',89,'Co przede wszystkim wprawia krew w ruch w obu obiegach?','Rytmiczne skurcze serca',
    'Otwieranie zastawek żylnych|Ruch samych krwinek|Rozciąganie płuc przy wdechu|Skurcze ścian naczyń włosowatych|Działanie grawitacji',
    'Kurczące się serce tłoczy krew do tętnic. Dzięki temu krew krąży w obu obiegach.');
  ask('structure',88,'Który opis prawidłowo przedstawia jamy ludzkiego serca?','Dwa przedsionki i dwie komory',
    'Dwie komory i jeden przedsionek|Dwa przedsionki i jedna komora|Cztery komory|Jeden przedsionek i jedna komora|Trzy przedsionki i jedna komora',
    'Po obu stronach serca znajdują się przedsionek i komora. Przedsionek przyjmuje krew, a komora tłoczy ją do tętnicy.');
  ask('criterion',88,'Widzisz strzałkę na naczyniu połączonym z sercem. Co rozstrzyga, czy to tętnica, czy żyła?','Kierunek przepływu względem serca',
    'Ilość tlenu we krwi|Barwa naczynia na każdej ilustracji|Położenie nad przeponą|Odległość od płuc|Liczba krwinek w naczyniu',
    'Tętnica odprowadza krew od serca, a żyła prowadzi ją do serca. Ta reguła działa też w płucach.');
  ask('types',88,'Jaki zestaw obejmuje trzy podstawowe rodzaje naczyń krwionośnych?','Tętnice, żyły i naczynia włosowate',
    'Aorta, pień płucny i tętniczki|Żyły, przedsionki i komory|Żyły, tętnice i zastawki|Żyły główne, żyły płucne i żyłki|Tętnice, śródbłonek i osocze',
    'Tętnice dostarczają krew do sieci naczyń włosowatych. Z tych sieci krew trafia do żył.');
  ask('loops',88,'Które dwie nazwy oznaczają ten sam krwiobieg?','Mały i płucny',
    'Duży i płucny|Mały i ustrojowy|Płucny i ustrojowy|Duży i mały|Ustrojowy i żylny',
    'Mały obieg biegnie przez płuca. Duży, zwany ustrojowym, dostarcza krew do pozostałych narządów.');
  ask('exits',88,'Na których dwóch odcinkach krew wypływa z serca?','1 i 3',arrowPairs,
    'Z prawej komory krew zmierza do płuc (1), a z lewej do narządów (3). Obie drogi zaczynają się po stronie tętniczej.','loop');
  ask('return',88,'Które dwie strzałki prowadzą do przedsionków?','2 i 4',arrowPairs,
    'Z płuc krew wraca do lewego przedsionka (2), a z narządów do prawego (4).','loop');
  ask('oxygen',88,'Które odcinki prowadzą krew bogatą w tlen z płuc przez serce do ciała?','2 i 3',arrowPairs,
    'Po pobraniu tlenu krew wraca do lewej części serca (2), a stamtąd płynie do tkanek (3).','loop');
  ask('veins',89,'Dla których wierszy tabeli pasuje wspólny nagłówek „Żyły”?','I i III',observationPairs,
    'Zarówno z płuc, jak i z nóg krew płynie do serca żyłami. Zawartość tlenu może się w nich różnić.','cases');
  ask('arteries',89,'Które dwa opisy dotyczą naczyń tętniczych?','II i IV',observationPairs,
    'Spójrz na początek trasy. W obu przypadkach krew wyrusza z serca.','cases');
  ask('poor',89,'Które dwa opisy dotyczą krwi odtlenowanej?','II i III',observationPairs,
    'Krew wracająca z nóg oddała już tlen. Z prawej części serca płynie do płuc, gdzie go pobierze.','cases');
  const micro=['Tętniczka','Sieć naczyń włosowatych','Żyłka','Aorta','Żyła główna','Pień płucny'];
  ask('a',89,'Jak nazywa się małe naczynie A doprowadzające krew do sieci w mięśniu?',micro[0],micro,
    'Tętnice rozgałęziają się na coraz mniejsze naczynia. Tętniczka prowadzi do sieci włosowatej.','mesh');
  ask('c',89,'Jak nazywa się małe naczynie C, które zbiera krew z sieci w mięśniu?',micro[2],micro,
    'Krew z naczyń włosowatych wpływa do żyłek. Żyłki łączą się w większe żyły.','mesh');
  ask('b',89,'Który odcinek jest bezpośrednim miejscem wymiany gazów między krwią a tkanką mięśniową?','B',sections,
    'Odcinek B to naczynia włosowate. Przez ich cienkie ściany gazy łatwo przenikają między krwią a tkanką.','mesh');
  order('sequence',89,'Wybierz prawidłową kolejność naczyń na drodze krwi przez mięsień.',
    ['tętniczka','naczynia włosowate','żyłka'],'Od strony tętniczej krew dociera do sieci wymiany, a potem odpływa po stronie żylnej.');
  ask('bridge',89,'Co bezpośrednio łączy końcowe rozgałęzienia tętnic z początkiem żył w mięśniu?',micro[1],micro,
    'Drobne naczynia włosowate tworzą sieć między tętniczkami i żyłkami.');
  ask('common',88,'Co łączy obieg płucny i ustrojowy?','Każdy zaczyna się w komorze i kończy w przedsionku.',
    'Oba rozpoczynają się w lewej komorze.|Oba kończą się w prawym przedsionku.|W obu krew pobiera tlen z płuc.|W obu płynie tylko krew odtlenowana.|W obu krew najpierw trafia do żył.',
    'Każda komora wypycha krew do tętnicy, a żyły doprowadzają ją do przedsionka po przeciwnej stronie.');
  ask('join',88,'Krew wróciła z jednego obiegu do przedsionka. Jak przechodzi do następnego obiegu?','Przepływa do komory po tej samej stronie serca.',
    'Przechodzi do drugiego przedsionka.|Przepływa przez przegrodę do przeciwnej komory.|Wraca tą samą żyłą.|Wypływa z przedsionka prosto do tętnicy.|Omija obie komory.',
    'Lewy przedsionek łączy się z lewą komorą, a prawy z prawą. Stamtąd krew rusza do kolejnego obiegu.','loop');


  unit('lung','Obieg mały · płuca','Prześledź drogę krwinki z prawej komory do lewego przedsionka i wyjaśnij wymianę gazów.','88–89');
  const gas=['Pobiera tlen i oddaje CO₂','Oddaje tlen i pobiera CO₂','Pobiera oba gazy','Oddaje oba gazy','Pobiera tlen, a ilość CO₂ się nie zmienia','Oddaje CO₂, a ilość tlenu się nie zmienia'];
  const composition=['Więcej tlenu, mniej CO₂','Mniej tlenu, więcej CO₂','Więcej obu gazów','Mniej obu gazów','Ilość obu gazów się nie zmienia','Zmienia się wyłącznie ilość CO₂'];
  const dirs=['Z serca do płuc','Z płuc do serca','Z serca do mięśni nóg','Z mięśni nóg do serca','Z przedsionka do komory','Z narządów ciała wprost do płuc'];
  ask('goal',88,'Co jest głównym zadaniem krwiobiegu małego?','Umożliwia pobranie tlenu przez krew w płucach.',
    'Zaopatruje mięśnie nóg w tlen.|Prowadzi tlen z lewej komory do mózgu.|Odbiera składniki odżywcze z jelita.|Transportuje powietrze z nosa do płuc.|Doprowadza krew z nóg do prawego przedsionka.',
    'W naczyniach otaczających pęcherzyki płucne krew pobiera tlen i pozbywa się dwutlenku węgla.');
  ask('start',88,'Która jama serca rozpoczyna obieg mały?',rk,sites,
    'Krew, która wróciła z ciała do prawego przedsionka, trafia do prawej komory. To ona pompuje ją do płuc.');
  ask('first',88,'Do jakiego naczynia trafia krew bezpośrednio po opuszczeniu prawej komory?',trunk,vessels,
    'Najpierw jest wspólny pień płucny. Dopiero on rozdziela się na tętnice biegnące do obu płuc.');
  ask('fork',88,'Jak nazywają się dwie gałęzie pnia płucnego?',pa,vessels,
    'Od pnia odchodzą prawa i lewa tętnica płucna. Każda kieruje krew do jednego płuca.');
  ask('around',88,'Jakie naczynia tworzą gęstą sieć bezpośrednio wokół pęcherzyków płucnych?',lungs,vessels,
    'Cienkie ściany tej sieci umożliwiają przechodzenie gazów między powietrzem w pęcherzykach a krwią.');
  ask('exchange',88,'Co robi krew podczas przepływu przez sieć oplatającą pęcherzyki płucne?',gas[0],gas,
    'Tlen przechodzi z powietrza w pęcherzykach do krwi, a dwutlenek węgla w kierunku przeciwnym.');
  ask('after',88,'Jakimi naczyniami utlenowana krew wpływa z płuc do serca?',pv,vessels,
    'Żyły płucne kierują krew do lewego przedsionka. To przykład żył przenoszących krew bogatą w tlen.');
  ask('end',88,'Która jama serca przyjmuje krew bezpośrednio z żył płucnych?',lp,sites,
    'W lewym przedsionku kończy się krwiobieg mały. Dopiero potem krew przechodzi do lewej komory.');
  ask('limits',88,'Wskaż początek i koniec obiegu płucnego we właściwej kolejności.',routes[0],routes,
    'Krew opuszcza prawą komorę, przepływa przez płuca i wraca do lewego przedsionka.');
  ask('oxygen',88,'Droga P w tabeli jest jednym pełnym obiegiem. Jakie ma granice?',routes[0],routes,
    'Po drodze przybyło tlenu, więc krew przepłynęła przez płuca. Startuje z prawej komory i wraca do lewego przedsionka.','oxygen');
  ask('changes',88,'Jak zmienia się zawartość obu gazów we krwi na drodze P?',composition[0],composition,
    'Krew na drodze P ulega utlenowaniu. W tym samym czasie dwutlenek węgla przechodzi z krwi do pęcherzyków.','oxygen');
  ask('arrows',88,'Które strzałki pokazują drogę do płuc i powrót z płuc?','1 i 2',arrowPairs,
    'Najpierw krew odtlenowana płynie w stronę płuc (1), a potem utlenowana zmierza do lewego przedsionka (2).','loop');
  ask('from',89,'Jakie naczynia płucne biegną w kierunku wskazanym przez strzałkę 1?',pa,[pa,pv,vc,'Żyły główne i płucne','Tętnice narządów ciała','Aorta i jej gałęzie'],
    'Strzałka 1 prowadzi od prawej komory przez pień płucny i tętnice płucne do płuc.','loop');
  ask('to',89,'Podpis „żyły płucne” ma znaleźć się przy jednej ze strzałek. Gdzie go umieścisz?','Przy 2',
    'Przy 1|Przy 3|Przy 4|Przy 1 i 3|Przy 2 i 4',
    'Odcinek 2 prowadzi z płuc do serca i przenosi krew utlenowaną. Odcinek 4 to powrót z innych narządów.','loop');
  ask('vein-proof',89,'Ktoś twierdzi, że każda żyła prowadzi krew ubogą w tlen. Który przykład obala to zdanie?',pv,vessels,
    'Żyły płucne wracają do serca po wymianie gazów w płucach. Niosą dużo tlenu.');
  ask('artery-proof',89,'Które parzyste naczynia są tętnicami, chociaż płynie w nich krew odtlenowana?',pa,vessels,
    'Prawa i lewa tętnica płucna prowadzą krew od serca w stronę płuc, zanim krew pobierze tlen.');
  order('before',88,'Krwinka opuściła prawą komorę. W jakiej kolejności pokona kolejne odcinki?',
    ['pień płucny','tętnice płucne','sieć włosowata płuc'],'Pień rozdziela się na dwie tętnice. Ich odgałęzienia prowadzą do najcieńszych naczyń przy pęcherzykach.');
  order('following',88,'Cząsteczka tlenu właśnie przeniknęła do krwi w płucu. Którędy dotrze do lewej komory?',
    ['żyły płucne','lewy przedsionek','lewa komora'],'Do serca tlen dociera z krwią w żyłach płucnych. Krew najpierw trafia do przedsionka, potem do komory.');
  ask('route',89,'Na makiecie tętnica płucna dostała odwróconą strzałkę. Jaki kierunek będzie poprawny?',dirs[0],dirs,
    'Słowo „tętnica” mówi, że krew płynie od serca. W tym przypadku płynie do płuc.');
  ask('new',88,'Do jakiej jamy trafia krew zaraz po zakończeniu krwiobiegu małego w lewym przedsionku?',lk,sites,
    'Krew przechodzi z lewego przedsionka do lewej komory. Jej skurcz rozpocznie drogę krwi przez obieg duży.');

  unit('body','Obieg duży · narządy','Sprawdź, skąd komórki dostają tlen i którędy krew wraca z głowy i nóg.','88–89');
  ask('meaning',88,'Co jest najważniejszym zadaniem obiegu ustrojowego?','Dostarcza tkankom tlen i składniki odżywcze oraz odbiera zbędne produkty.',
    'Doprowadza krew wyłącznie do pęcherzyków płucnych.|Doprowadza powietrze do mięśni.|Transportuje krew tylko do serca i płuc.|Zastępuje wymianę gazową w płucach.|Prowadzi krew z prawej komory do lewego przedsionka.',
    'Tlen zabrany w płucach dociera w obiegu dużym do tkanek, np. mięśni. Krew odbiera tam między innymi CO₂.');
  ask('start',88,'Z której jamy serca krew jest tłoczona bezpośrednio do aorty?',lk,sites,
    'Lewa komora otrzymuje utlenowaną krew z lewego przedsionka i pompuje ją do aorty.');
  ask('aorta',88,'Jak nazywa się pierwsze naczynie dużego obiegu?',aorta,vessels,
    'Aorta wychodzi z lewej komory, po czym rozgałęzia się na tętnice prowadzące do narządów.');
  ask('branch',88,'Dlaczego w miarę oddalania się od aorty powstaje wiele mniejszych tętnic?','Rozprowadzają krew do różnych narządów.',
    'Zbierają krew z narządów w jeden strumień.|Przyjmują krew z żył płucnych bez udziału serca.|Zastępują pracę przedsionków.|Odbierają tlen z pęcherzyków płucnych.|Zamykają przepływ z żył głównych.',
    'Aorta jest wspólną drogą początkową. Jej odgałęzienia umożliwiają zaopatrzenie wielu miejsc w ciele.');
  ask('muscle',89,'Gdzie tlen opuszcza krew i przechodzi do pracujących komórek łydki?',body,vessels,
    'Wymiana zachodzi w sieci włosowatej mięśnia, bardzo blisko komórek, które zużywają tlen.');
  ask('gases',88,'Co robi krew, gdy przepływa przez sieć naczyń w pracującym mięśniu?',gas[1],gas,
    'Komórki pobierają tlen i wytwarzają CO₂. W mięśniu krew oddaje więc tlen i odbiera CO₂.');
  ask('mesh',89,'W którym z oznaczonych naczyń, A czy C, krew jest bogatsza w tlen i dlaczego?','W A, bo dopiero dopływa do mięśnia.',
    'W C, bo mięsień oddaje tlen krwi.|W A, bo tu krew wraca z mięśnia.|W C, bo krew właśnie opuściła płuca.|W obu po równo, bo to ta sama krew.|W obu nie ma tlenu, bo to obieg duży.',
    'Krew płynie z A do B, gdzie oddaje część tlenu komórkom mięśnia. Do C wpływa już uboższa w tlen.','mesh');
  ask('carbon',89,'Porównaj krew w C z krwią w A. Która zmiana zaszła podczas przepływu przez B?',composition[1],composition,
    'Mięsień zużywa tlen, a powstający dwutlenek węgla oddaje do krwi. To odwrotność wymiany w płucach.','mesh');
  ask('head',89,'Jaką drogą krew z głowy dociera bezpośrednio do prawego przedsionka?','Żyłą główną górną',
    'Żyłą główną dolną|Żyłą płucną|Tętnicą płucną|Aortą|Pniem płucnym',
    'Żyła główna górna doprowadza krew m.in. z głowy i kończyn górnych do prawego przedsionka.');
  ask('foot',89,'Które naczynie na końcu drogi z żył stopy uchodzi do serca?','Żyła główna dolna',
    'Żyła główna górna|Żyła płucna|Tętnica płucna|Aorta|Pień płucny',
    'Krew z nóg wraca z dolnej części ciała. Do prawego przedsionka trafia żyłą główną dolną.');
  ask('end',88,'Do której jamy serca uchodzą obie żyły główne?',rp,sites,
    'Prawy przedsionek zbiera krew odtlenowaną powracającą z dużego obiegu.');
  ask('limits',88,'Wybierz prawidłowe granice obiegu dużego, od początku do końca.',routes[1],routes,
    'Start to lewa komora. Po oddaniu tlenu w narządach krew wraca żyłami głównymi do prawego przedsionka.');
  ask('oxygen',88,'Które naczynie jest pierwszym na drodze R z tabeli?',aorta,vessels,
    'Ubyło tlenu, więc jest to droga przez narządy ciała. Obieg duży zaczyna się w lewej komorze, skąd krew trafia do aorty.','oxygen');
  ask('arrows',88,'Które strzałki pokazują obieg ustrojowy?','3 i 4',arrowPairs,
    'Odcinek 3 prowadzi od lewej komory do ciała. Odcinkiem 4 krew wraca z narządów do prawego przedsionka.','loop');
  ask('return',89,'Który odcinek kończy się w sercu ujściami obu żył głównych?','Odcinek 4',
    'Odcinek 1|Odcinek 2|Odcinek 3|Odcinki 1 i 2|Odcinki 2 i 3',
    'Żyły główne zbierają krew z ciała. Poszukaj strzałki skierowanej do prawego przedsionka.','loop');
  ask('legs',89,'Które wiersze z tabeli opisują drogę krwi w obiegu dużym?','III i IV',observationPairs,
    'Nogi są zaopatrywane przez krwiobieg ustrojowy. Obieg ten obejmuje drogę do tkanek i z powrotem.','cases');
  order('arm',89,'Krwinka zmierza do palca dłoni. Ułóż podane etapy po opuszczeniu serca.',
    ['aorta','tętnice ręki','sieć włosowata palca'],'Krew wypływa aortą, później płynie coraz mniejszymi tętnicami i dociera do naczyń włosowatych.');
  order('from-leg',89,'Krwinka płynie z nogi w kierunku płuc. Która kolejność jest właściwa?',
    ['żyła główna dolna','prawy przedsionek','prawa komora'],'Z żyły głównej krew trafia do prawego przedsionka, potem do prawej komory. Dopiero stamtąd ruszy do płuc.');
  ask('next',88,'Komórka łydki oddała CO₂ do krwi. Przez którą stronę serca krew popłynie najpierw i dokąd potem?','Przez prawą stronę do płuc',
    'Przez lewą stronę do płuc|Przez prawą stronę do aorty|Przez lewą stronę do aorty|Przez prawą stronę do żył głównych|Przez lewą stronę do żył płucnych',
    'Żyłami krew wróci do prawego przedsionka. Prawa komora skieruje ją dalej do płuc, gdzie odda CO₂.');
  ask('mistake',88,'W zapisie „lewa komora → aorta → naczynia narządów → żyły główne → lewy przedsionek” jest błąd. Co trzeba poprawić?','Zamienić lewy przedsionek na prawy.',
    'Zamienić lewą komorę na prawą.|Zastąpić aortę pniem płucnym.|Zamienić żyły główne na żyły płucne.|Zamienić miejscami aortę i żyły główne.|Dopisać płuca przed żyłami głównymi.',
    'Śledź drogę do końca. Żyły główne uchodzą do prawego przedsionka, a żyły płucne do lewego.');


  unit('walls','Budowa naczyń','Porównaj przekroje, połącz warstwy ścian z ich funkcjami i wyjaśnij różnice w przepływie.','90');
  const xyz=['X','Y','Z','X i Y','X i Z','Y i Z'];
  const layerIds=['1','2','3','1 i 2','2 i 3','1 i 3'];
  const tissues=['Tkanka łączna','Tkanka mięśniowa gładka','Śródbłonek','Tkanka mięśniowa serca','Tkanka mięśniowa szkieletowa','Tkanka nerwowa'];
  const job=['Ochrona i mocowanie naczynia','Zmiana średnicy naczynia','Wyścielanie wnętrza naczynia','Tłoczenie krwi z komory','Wiązanie tlenu przez hemoglobinę','Zamknięcie drogi między przedsionkami'];
  const compare=['Tętnica','Żyła','Naczynie włosowate','Tętnica i żyła','Żyła i naczynie włosowate','Tętnica i naczynie włosowate'];
  ask('thick',90,'Który przekrój ma najgrubszą warstwę mięśniową i odpowiada tętnicy?','Y',xyz,
    'W Y widać grubą warstwę środkową. Tętnica musi wytrzymać duże ciśnienie krwi.','vessels');
  ask('folds',90,'Który przekrój zdradza obecność zastawki żylnej?','X',xyz,
    'W X fałdy warstwy wewnętrznej są skierowane do środka. To płatki zastawki.','vessels');
  ask('thin',90,'W którym naczyniu droga tlenu przez ścianę jest najkrótsza?','Z',xyz,
    'W Z widać tylko jedną warstwę ściany. Taka budowa ułatwia przenikanie gazów.','vessels');
  ask('three',90,'Które naczynia mają po trzy warstwy ściany, choć warstwy te różnią się grubością?','X i Y',xyz,
    'Żyła X i tętnica Y mają warstwę zewnętrzną, środkową i wewnętrzną. Z ma tylko śródbłonek.','vessels');
  order('match',90,'Nazwij naczynia kolejno od X przez Y do Z.',
    ['żyła','tętnica','naczynie włosowate'],'Wskazówki to zastawka w X, gruba warstwa mięśni w Y i jedna cienka warstwa w Z.','vessels');
  ask('outer',90,'Który numer oznacza warstwę łączącą tętnicę z otaczającymi tkankami?','1',layerIds,
    'Warstwa 1 leży na zewnątrz. Jej tkanka łączna chroni naczynie i przytwierdza je do otoczenia.','layers');
  ask('middle',90,'Zaznacz warstwę, której mięśnie zmieniają średnicę naczynia.','2',layerIds,
    'Środkowa warstwa 2 zawiera mięśnie gładkie. Ich skurcz zwęża wnętrze naczynia.','layers');
  ask('inner',90,'Która warstwa jest w bezpośrednim kontakcie z płynącą krwią?','3',layerIds,
    'Najbliżej krwi leży śródbłonek wyściełający wewnętrzną powierzchnię tętnicy.','layers');
  ask('connective',90,'Jaki rodzaj tkanki tworzy warstwę zewnętrzną ścian tętnic i żył?',tissues[0],tissues,
    'Tkanka łączna wiąże naczynie z otaczającymi tkankami i pełni funkcję ochronną.');
  ask('muscle',90,'Jaka tkanka przeważa w środkowej warstwie tętnicy?',tissues[1],tissues,
    'To mięśnie gładkie. Dzięki ich pracy naczynie może się zwężać i rozszerzać.');
  ask('lining',90,'Jak nazywa się nabłonek wyściełający wnętrze naczyń krwionośnych?',tissues[2],tissues,
    'Śródbłonek styka się z krwią. W naczyniach włosowatych jego komórki tworzą pojedynczą warstwę.');
  ask('action',90,'Jaką czynność umożliwia skurcz i rozkurcz mięśni gładkich w ścianie naczynia?',job[1],job,
    'Zmiana średnicy pozwala regulować, ile krwi przepływa przez naczynie.');
  order('out',90,'Wyobraź sobie drogę od krwi w tętnicy na zewnątrz jej ściany. W jakiej kolejności miniesz te składniki?',
    ['śródbłonek','mięśnie gładkie','tkanka łączna'],'Od środka widzisz najpierw wyściółkę, następnie mięśnie i na końcu ochronną warstwę zewnętrzną.');
  ask('reason',90,'Dlaczego tętnice mają grubsze i bardziej sprężyste ściany niż żyły?','Krew w tętnicach płynie pod wyższym ciśnieniem.',
    'W tętnicach płynie wyłącznie krew z tlenem.|Krew w tętnicach prawie się nie porusza.|Wymiana gazów wymaga grubej bariery.|Każda tętnica ma wiele zastawek wzdłuż swojej ściany.|Tylko tętnice zawierają krew.',
    'Serce wtłacza krew do tętnic pod dużym ciśnieniem. Mocne i sprężyste ściany wytrzymują ten nacisk.');
  ask('pressure',90,'Porównaj tętnicę i żyłę obiegu dużego. Co jest typowe dla tętnicy?', 'Wyższe ciśnienie i szybszy przepływ',
    'Wyższe ciśnienie i wolniejszy przepływ|Niższe ciśnienie i szybszy przepływ|Niższe ciśnienie i wolniejszy przepływ|Takie samo ciśnienie i szybszy przepływ|Identyczne ciśnienie i szybkość przepływu',
    'Krew wpływa do tętnic prosto z komór. W żyłach wraca pod niższym ciśnieniem i zwykle płynie wolniej.');
  ask('vein',90,'Rozpoznaj naczynie po trzech cechach. Ma trzy warstwy, cienką warstwę mięśni i wiotką ścianę.',compare[1],compare,
    'W żyle mięśnie tworzą cieńszą warstwę niż w tętnicy. Naczynie włosowate nie ma takiej warstwy.');
  ask('muscular',90,'W których typach naczyń wyróżnisz osobną warstwę mięśni gładkich? Zaznacz pełny zestaw.',compare[3],compare,
    'Oba typy naczyń mają tę warstwę. W tętnicy jest ona wyraźnie grubsza niż w żyle.');
  ask('absent',90,'Który typ naczynia ma ścianę z jednej warstwy komórek i nie ma w niej ani mięśni, ani zastawek?',compare[2],compare,
    'Jedna warstwa śródbłonka wystarcza do utworzenia bardzo cienkiej ściany naczynia włosowatego.');
  ask('slow',90,'W którym rodzaju naczyń krew płynie najwolniej, co sprzyja wymianie substancji?',compare[2],compare,
    'Bardzo wolny przepływ w gęstej sieci włosowatej daje czas na wymianę substancji z tkankami.');
  ask('layers',90,'Dlaczego gruba ściana podobna do ściany tętnicy gorzej sprawdziłaby się w naczyniu włosowatym?','Wydłużyłaby drogę przenikania substancji.',
    'Przyspieszałaby przenikanie tlenu do komórek.|Zmieniłaby kierunek bicia serca.|Skróciłaby drogę tlenu do komórki.|Zwiększyłaby ilość miejsca na krew wewnątrz naczynia.|Ułatwiłaby składnikom odżywczym przenikanie do tkanek.',
    'Tlen i składniki odżywcze pokonują bardzo krótką drogę przez pojedynczą warstwę komórek. Dodatkowe warstwy utrudniłyby wymianę.');

  unit('valves','Zastawki i wymiana substancji','Przewiduj skutki nieszczelności zastawek i rozwiązuj zagadki o budowie i funkcjach naczyń.','88–91');
  const actions=['Otwiera się i przepuszcza krew do serca.','Zamyka się i zatrzymuje cofającą się krew.','Otwiera się, przepuszczając krew w dół nogi.','Zamyka się, zatrzymując krew płynącą do serca.','Kurczy się jak komora i pompuje krew.','Przepuszcza krew swobodnie w obu kierunkach.'];
  const valveReason='Kierunek nacisku krwi decyduje o położeniu płatków. Otwierają drogę do serca, a zamykają drogę wstecz.';
  ask('use',91,'Jakie jest najważniejsze zadanie zastawek w żyłach?','Powstrzymują cofanie się krwi.',
    'Natleniają krew w drodze do serca.|Pompują krew jak komory.|Wymieniają tlen z mięśniami.|Dzielą krew na osocze i krwinki.|Kierują krew z żyły do tętnicy obok.',
    'Krew może przesuwać się w stronę serca. Kiedy próbuje się cofnąć, zastawka się zamyka.');
  ask('source',90,'Z czego powstają płatki zastawek w żyłach?','Z fałdów wewnętrznej warstwy żyły',
    'Z warstwy zewnętrznej tętnicy|Z mięśni środkowej warstwy tętnicy|Z krwinek przy ścianie żyły|Z rozgałęzień tętniczek|Z warstwy zewnętrznej żyły',
    'Płatki są fałdami wewnętrznej warstwy ściany żyły. Dlatego mogą oddzielać od siebie odcinki jej wnętrza.');
  ask('location',90,'Gdzie wzdłuż naczynia krwionośnego nogi można spotkać zastawki?', 'W wielu żyłach',
    'W każdej tętnicy|We wszystkich naczyniach włosowatych|Tylko w tętniczkach|W ścianach tętnic i naczyń włosowatych|Wyłącznie w naczyniach włosowatych mięśni',
    'W wielu żyłach, szczególnie w kończynach, zastawki wspierają jednokierunkowy przepływ przy niskim ciśnieniu.');
  ask('leg',91,'Co utrudnia krwi powrót żyłami z nóg do serca, gdy człowiek stoi?','Niskie ciśnienie i droga w górę wbrew grawitacji',
    'Wysokie ciśnienie i droga w dół|Niskie ciśnienie i ruch zgodny z grawitacją|Wysokie ciśnienie i ruch w stronę stóp|Wysoka zawartość tlenu w żyłach nóg|Grubsza niż w tętnicach warstwa mięśni',
    'Serce jest wyżej niż stopy. Przy niskim ciśnieniu krew mogłaby się cofać, więc przydają się zastawki.');
  ask('forward',91,'Krew w żyle naciska na zastawkę w kierunku serca. Jak zachowa się sprawna zastawka?',actions[0],actions,valveReason);
  ask('reverse',91,'Płatki wypełniają się krwią, która zaczyna płynąć z powrotem w dół nogi. Co robi zastawka?',actions[1],actions,
    'Cofająca się krew wypełnia zagłębienia w płatkach. Ich brzegi stykają się i blokują dalsze cofanie.');
  ask('draw',91,'Na którym rysunku krwinka może właśnie przepłynąć przez zastawkę i w jakim kierunku?','K, w stronę serca',
    'K, w stronę stopy|L, w stronę serca|L, w stronę stopy|Na obu, w stronę stopy|Na obu, w stronę serca',
    'Na K płatki są rozchylone, a strzałka prowadzi do góry. Na L stykają się pośrodku.','valves');
  ask('switch',91,'Co spowodowało zmianę położenia płatków z K na L?','Krew zaczęła się cofać i wypełniła zagłębienia płatków.',
    'Krew ruszyła szybciej do serca.|Krew pobrała tlen w żyle.|Mięśnie ściany zamieniły się w płatki.|Zastawka wypompowała krew do stopy.|Spadła zawartość tlenu w płynącej krwi.',
    'Strzałka przy L pokazuje nacisk w dół. Zastawka zamyka się pod wpływem tego nacisku.','valves');
  ask('gap',91,'Wyobraź sobie, że na rysunku L brzegi płatków nie stykają się. Co może się wtedy stać?','Część krwi może cofnąć się przez szczelinę.',
    'Cała krew popłynie szybciej ku sercu.|Płatki będą szczelniej blokowały cofanie krwi.|Przepływ w górę stanie się zupełnie niemożliwy.|Płatki nie przepuszczą żadnej krwinki w dół.|Zniknie różnica między ciśnieniem w tętnicach i żyłach.',
    'Nieszczelna zastawka pozostawia otwartą drogę dla części cofającej się krwi. Może ona zalegać w żyle.','valves');
  order('cause',91,'Ułóż możliwe następstwa nieszczelności zastawki od przyczyny do skutku.',
    ['cofanie krwi','zaleganie krwi','rozciąganie żyły'],'Jeśli część krwi się cofa, może gromadzić się w żyle i rozciągać jej ściany. Tak mogą powstać żylaki.');
  ask('varices',91,'Jak nazywają się trwale poszerzone żyły, które mogą się pojawić przy niesprawnych zastawkach?', 'Żylaki',
    'Żyłki|Pęcherzyki płucne|Naczynia włosowate|Tętniczki|Przedsionki',
    'Gdy krew zalega, żyła może się nadmiernie rozciągnąć. Takie poszerzenia żył nazywamy żylakami.');
  ask('gate',91,'Uczeń porównał zastawkę do furtki otwieranej tylko w jedną stronę. W czym to porównanie jest trafne?','Nacisk w jedną stronę otwiera przejście, a w przeciwną je zamyka.',
    'Zastawka zawsze pozostaje otwarta.|Zastawka odmierza ilość tlenu przed przepuszczeniem krwi.|Płatki utrzymują ten sam przepływ przy każdym ciśnieniu.|Zastawka sama wytwarza ciśnienie jak serce.|Płatki otwierają się tylko w kierunku stopy.',
    'Płatki poruszają się pod wpływem krwi. Decyduje kierunek jej przepływu.');
  ask('selection',90,'Która cecha pozwala odróżnić X od Y, nawet jeśli nie znasz zawartości tlenu we krwi?','X ma fałdy w świetle naczynia i cieńszą warstwę mięśni.',
    'Tylko X ma śródbłonek.|Y ma cieńszą warstwę mięśni niż X.|Tylko Y ma trzy warstwy.|X ma jedną warstwę komórek.|W Y widać zamknięte płatki zastawki.',
    'Światło naczynia to jego wnętrze. W X widać płatki zastawki żylnej. W Y wyróżnia się gruba warstwa mięśniowa.','vessels');
  ask('model',90,'Projektujesz model sieci, w której krew oddaje tlen tkankom. Jakie połączenie cech najlepiej odda jej działanie?', 'Cienka ściana i powolny przepływ',
    'Gruba ściana i powolny przepływ|Gruba ściana i szybki przepływ|Cienka ściana i najszybszy przepływ|Liczne zastawki i gruba warstwa mięśni|Trzy warstwy i wysokie ciśnienie',
    'Krótka droga przez ścianę i dłuższy czas kontaktu krwi z tkanką ułatwiają wymianę substancji.');
  ask('contrast',88,'Sieć B otacza mięsień. Co zmieniłoby się w wymianie tlenu, gdyby zamiast mięśnia sieć oplatała pęcherzyki płucne?','Tlen przenikałby do krwi z pęcherzyków.',
    'Krew nadal oddawałaby tlen, tym razem do powietrza.|Wymiana gazów ustałaby.|Tlen przenikałby do krwi w pniu płucnym.|Tlen przechodziłby do krwi dopiero w żyle płucnej.|Tlen mógłby przechodzić tylko przez zastawki.',
    'W mięśniu tlen przechodzi z krwi do komórek. W płucach krew pobiera go z powietrza przez cienkie ściany pęcherzyków i naczyń.','mesh');
  ask('pair',89,'Które dwa wiersze pokazują krew utlenowaną, choć jeden opisuje żyłę, a drugi tętnicę?','I i IV',observationPairs,
    'Z płuc utlenowana krew wpływa do serca żyłami. Później tętnice rozprowadzają ją m.in. do nóg.','cases');
  ask('trace',88,'Wybierz dwa odcinki, między którymi krwinka przepływa przez prawą stronę serca.','1 i 4',arrowPairs,
    'Krwinka wraca z ciała odcinkiem 4. Przepływa przez prawy przedsionek i prawą komorę, po czym rusza do płuc odcinkiem 1.','loop');
  ask('oxygen-route',88,'Po drodze P krwinka trafia do lewego przedsionka. Od której jamy zacznie drogę R?',lk,sites,
    'Droga P oznacza pobranie tlenu w płucach. Po przejściu z lewego przedsionka do lewej komory krwinka zacznie obieg duży.','oxygen');
  ask('myth',89,'Ktoś podpisał naczynie „żyła płucna, krew odtlenowana, z serca do płuc”. Jak poprawić oba błędy, zachowując nazwę naczynia?','Krew utlenowana, z płuc do serca',
    'Krew utlenowana, z serca do płuc|Krew odtlenowana, z płuc do serca|Krew odtlenowana, z nóg do serca|Krew utlenowana, z serca do nóg|Krew odtlenowana, z serca do płuc',
    'Żyła prowadzi do serca. Żyła płucna zbiera krew już po pobraniu tlenu w płucach.');
  order('whole',88,'Krwinka pobrała tlen w płucu i płynie do palca. W jakiej kolejności minie trzy wskazane miejsca?',
    ['żyła płucna','lewa komora','aorta'],'Z żyły płucnej krwinka wpłynie do lewego przedsionka, a potem do lewej komory. Z niej przez aortę i mniejsze tętnice dotrze do palca.');
  window.QUIZ_MODULES.push(...parts,{
    id:'circulation-mix',grade:7,subjectId:'biology',topicId:'biology-circulation',
    subject:'Biologia · układ krążenia',title:'Sprawdzian z krążenia krwi',
    description:'Próbny sprawdzian obejmuje po cztery pytania z każdej części. Możesz też przejść wszystkie 100 pytań bez obliczeń.',
    sourcePages:'88–91',kind:'text',isAggregate:true,
    questions:parts.flatMap(m=>m.questions.map(q=>({...q,sourceId:m.id})))
  });
})();
