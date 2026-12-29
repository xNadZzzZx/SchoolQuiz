/* Dział IV, tematy 5–7. Zachowuj klucze pytań przy zmianach kolejności. */
(() => {
  'use strict';
  const pools={
    org:["Węzeł chłonny","Śledziona","Grasica","Migdałki podniebienne","Serce","Wątroba"],
    li:["Osocze","Płyn tkankowy","Limfa","Mocz","Żółć","Ślina"],
    sub:["Limfocyty","Erytrocyty","Płytki krwi","Komórki mięśniowe","Komórki nabłonka","Komórki nerwowe"],
    cause:["Skurcze sąsiednich mięśni","Zamykanie się zastawek","Bezpośrednie tłoczenie limfy przez serce","Przesączanie osocza","Filtrowanie limfy w węźle","Wchłanianie tłuszczów"],
    what:["Obrona przed drobnoustrojami","Transport tłuszczów z jelita","Odprowadzanie nadmiaru płynu z tkanek","Przenoszenie tlenu przez hemoglobinę","Wytwarzanie żółci","Trawienie białek w żołądku"],
    n:["Węzły zauszne","Węzły pachowe","Węzły pachwinowe","Węzły podkolanowe","Migdałki podniebienne","Grasica"],
    path:["Naczynie włosowate krwionośne","Przestrzeń między komórkami","Naczynie włosowate limfatyczne","Węzeł chłonny","Duży przewód limfatyczny","Duża żyła"],
    net:["Przewód piersiowy","Przewód limfatyczny prawy","Aorta","Żyła główna górna","Tętnica płucna","Żyła płucna"],
    abc:["Punkt A","Punkt B","Punkt C","Punkt D","Punkt E","Punkt F"],
    pair:["I i II","I i III","I i IV","II i III","II i IV","III i IV"],
    two:["A i B","A i C","A i D","B i C","B i D","C i D"],
    three:["Tylko I","Tylko II","Tylko III","I i II","I i III","II i III"],
    steps:["I → II → III","I → III → II","II → I → III","II → III → I","III → I → II","III → II → I"],
    systems:["Układ limfatyczny","Układ krwionośny","Układ pokarmowy","Układ oddechowy","Układ nerwowy","Układ moczowy"],
    loc:["Za mostkiem","W górnej części brzucha po lewej stronie ciała","Po bokach gardła","Pod pachą","Za kolanem","Za uchem"],
    type:["Naczynie limfatyczne","Żyła","Tętnica","Naczynie włosowate krwionośne","Węzeł chłonny","Komora serca"],
    names:["Chłonka","Surowica","Hemoglobina","Śródbłonek","Fibryna","Krew"],
    food:["Tłuszcze","Hemoglobina","Tlen związany z hemoglobiną","Skrobia w dużych ziarnach","Włókna mięśniowe","Niestrawiony błonnik"],
    immune:["Makrofag","Limfocyt B","Limfocyt T cytotoksyczny","Erytrocyt","Płytka krwi","Komórka mięśniowa"],
    job:["Pochłanianie i trawienie drobnoustrojów","Produkcja swoistych przeciwciał","Niszczenie zakażonych komórek przez limfocyty T","Transport tlenu przez hemoglobinę","Krzepnięcie z udziałem płytek","Przesuwanie śluzu przez rzęski"],
    bar:["Skóra","Rzęski nabłonka dróg oddechowych","Kwas solny w żołądku","Łzy","Śluz w drogach oddechowych","Makrofagi"],
    whatab:["Antygen","Przeciwciało","Limfocyt","Hemoglobina","Osocze","Płytka krwi"],
    line:["Pierwsza linia obrony","Druga linia obrony","Trzecia linia obrony","Pierwsza i druga linia","Pierwsza i trzecia linia","Druga i trzecia linia"],
    how:["Czynna naturalna","Czynna sztuczna","Bierna naturalna","Bierna sztuczna","Wrodzona bariera mechaniczna","Wrodzona reakcja komórkowa"],
    example:["Przebycie zakażenia","Szczepienie ochronne","Przeciwciała w mleku matki","Podanie surowicy odpornościowej","Działanie nieuszkodzonej skóry","Pochłanianie bakterii przez makrofag"],
    immu:["Odporność wrodzona","Odporność nabyta","Krzepnięcie krwi","Transport gazów","Trawienie pokarmów","Wydalanie moczu"],
    ev:["Odruch kaszlu","Reakcja zapalna","Wytworzenie pamięci odpornościowej","Przekazanie przeciwciał przez łożysko","Podanie gotowych przeciwciał","Usuwanie starych erytrocytów"],
    all:["Alergia kontaktowa","Alergia wziewna","Alergia pokarmowa","Odrzucenie przeszczepu","Niedokrwistość","Nadciśnienie tętnicze"],
    way:["Przez drogi oddechowe","Przez przewód pokarmowy","Przez kontakt ze skórą","Przez użądlenie","Przez przeszczepienie nerki","Przez przetoczenie krwi"],
    ill:["Alergia","Alergen","Antygen","Przeciwciało","Odporność bierna","Odrzucenie przeszczepu"],
    person:["Dawca","Biorca","Alergen","Przeciwciało","Przeszczep","Antygen"],
    tx:["Transplantacja","Transfuzja","Szczepienie","Odrzucenie przeszczepu","Test alergiczny","Pomiar tętna"],
    patho:["Katar sienny","Astma","Wstrząs anafilaktyczny","Anemia","Miażdżyca","Nadciśnienie tętnicze"],
    hiv:["HIV","AIDS","Alergia","Astma","Hemofilia","Białaczka"],
    hcell:["Limfocyty T CD4","Erytrocyty","Płytki krwi","Komórki mięśniowe","Komórki naskórka","Komórki tłuszczowe"],
    prep:["Szczepionka","Surowica odpornościowa","Mleko matki","Ślina","Osocze bez przeciwciał","Roztwór soli fizjologicznej"],
    effect:["Pobudzenie własnej odpowiedzi i pamięci","Szybkie dostarczenie gotowych przeciwciał","Oczyszczanie przez ruch rzęsek","Ochrona przez naskórek","Pompowanie chłonki przez serce","Transport tlenu przez krwinki"],
    sens:["Alergen w kosmetyku na skórze","Wdychane pyłki traw","Białka zjedzonego jajka","Jad po użądleniu","Antygeny przeszczepionego narządu","Gotowe przeciwciała matki"],
    test:["Test skórny","Kalendarz pylenia","Morfologia krwi","Pomiar ciśnienia","Elektrokardiogram","Badanie zgodności tkankowej"],
    sym:["Swędząca zmiana w miejscu kontaktu","Sezonowe kichanie i wodnisty katar","Nudności po zjedzeniu alergenu","Nagły obrzęk gardła i spadek ciśnienia","Atak odporności na obcą nerkę","Za mało hemoglobiny we krwi"],
    months:["Marzec","Kwiecień","Maj","Czerwiec","Lipiec","Sierpień"],
    plant:["Brzoza","Trawy","Bylica","Brzoza i trawy","Trawy i bylica","Brzoza i bylica"],
    trio:["Tylko A","Tylko B","Tylko C","A i B","A i C","B i C"],
    quad:["Tylko A","Tylko B","Tylko C","Tylko D","A i B","C i D"],
  };
  const notes={W:'WHO · HIV i AIDS',G:'GIS · Szczepienia i odporność populacyjna',N:'NHS · Anafilaksja i Pacjent.gov.pl · 112',M:'MedlinePlus · Migdałek gardłowy'};
  function course(key, heading, pages) {
    const shared={grade:7,subjectId:'biology',topicId:'biology-'+key,subject:'Biologia · układ krążenia',kind:'text'};
    const parts=[];
    function unit(id,title,description,sourcePages) {
      parts.push({...shared,id:key+'-'+id,title,description,sourcePages,questions:[]});
    }
    function q(id,source,options,index,prompt,explanation,defenceFigure) {
      const part=parts[parts.length-1];
      const choices=typeof options==='string'?pools[options]:options;
      const name=choices[index], wrongOptions=choices.filter(x=>x!==name);
      const sourceInfo=notes[source]?{reference:notes[source]}:{sourcePage:source};
      part.questions.push({id:part.id+'-'+id,...sourceInfo,kind:'text',category:part.title,prompt,name,wrongOptions,explanation,defenceFigure});
    }
    function finish(){
      window.QUIZ_MODULES.push(...parts,{...shared,id:key+'-mix',title:heading,sourcePages:pages,
        description:'W próbnym sprawdzianie dostaniesz po cztery pytania z każdej części. Błędne odpowiedzi możesz przećwiczyć ponownie.',
        isAggregate:true,balancedQuiz:true,questions:parts.flatMap(m=>m.questions.map(q=>({...q,sourceId:m.id})))});
    }
    return {unit,q,finish};
  }
  {
    const {unit,q,finish}=course("lymph","Sprawdzian z układu limfatycznego","101–102");

    unit("fluid","Skąd się bierze limfa?","Rozróżnij osocze, płyn tkankowy i chłonkę. Prześledź zmianę nazwy płynu.","101");
    q("01",101,"names",0,"Jak inaczej nazywa się limfa?","Chłonka i limfa to dwie nazwy tego samego płynu w naczyniach limfatycznych.");
    q("02",101,"li",0,"Z jakiej płynnej części krwi powstaje przesącz, który otacza komórki?","Woda i drobne substancje z osocza przechodzą przez ściany krwionośnych naczyń włosowatych.");
    q("03",101,"li",1,"Płyn opuścił naczynie krwionośne. Otacza komórki i jeszcze nie wpłynął do naczynia chłonnego. Jak go nazwiesz?","Między komórkami znajduje się płyn tkankowy.");
    q("04",101,"li",2,"Co pobierzemy z wnętrza przewodu piersiowego, gdybyśmy chcieli zbadać zawarty w nim płyn?","Przewód piersiowy przenosi limfę z naczyń chłonnych do układu żylnego.");
    q("05",101,"path",2,"W którym miejscu zaczynamy nazywać część płynu tkankowego limfą?","Zmiana nazwy następuje przy wejściu płynu do najdrobniejszych naczyń limfatycznych.");
    q("06",101,"cause",3,"Jaki proces daje początek płynowi tkankowemu?","Część osocza przesącza się przez cienką ścianę naczyń włosowatych do przestrzeni między komórkami.");
    q("07",101,"steps",3,"Uporządkuj etapy drogi wody od krwi do chłonki. I. Limfa. II. Osocze. III. Płyn tkankowy.","Cząsteczka wody najpierw znajduje się w osoczu, potem między komórkami, a wreszcie w limfie.");
    q("08",101,"abc",0,"Z którego miejsca na schemacie przesącza się część osocza?","A oznacza naczynie krwionośne, z którego płyn przechodzi do tkanek.","road");
    q("09",101,"abc",1,"Gdzie na tej drodze płyn bezpośrednio otacza komórki tkanki?","W punkcie B płyn znajduje się już poza naczyniem krwionośnym, jeszcze przed naczyniem chłonnym.","road");
    q("10",101,"li",1,"Jak nazywa się ciecz w miejscu oznaczonym literą B?","B to przestrzeń między komórkami. Wypełnia ją płyn tkankowy.","road");
    q("11",101,"abc",2,"Która litera oznacza pierwsze naczynie, w którym płynie już chłonka?","C zbiera część płynu z okolicy B. Tak powstaje limfa.","road");
    q("12",101,"sub",0,"Których komórek odpornościowych jest dużo w limfie?","Limfa zawiera limfocyty, czyli jeden z rodzajów krwinek białych.");
    q("13",101,"food",0,"W jakie substancje jest szczególnie bogata limfa odpływająca z jelita po posiłku z oliwą?","W jelicie do naczyń limfatycznych trafia znaczna część wchłoniętych tłuszczów.");
    q("14",101,["Skład zależy od narządu","Każdy narząd ma własne serce","Limfa powstaje tylko w jelicie","Zastawki produkują różne tłuszcze","Limfa powstaje z powietrza","Każda próbka to czyste osocze"],0,"Dlaczego próbki chłonki z różnych narządów mogą różnić się składem?","Do chłonki trafiają różne substancje zależnie od pracy narządu.");
    q("15",101,"trio",2,"W którym wierszu opisano chłonkę odpływającą z jelita po posiłku bogatym w tłuszcze?","Próbka C pochodzi z naczynia chłonnego jelita. Wyróżnia ją duża zawartość tłuszczów.","tubes");
    q("16",101,"trio",0,"Która próbka zawiera osocze krwi?","A to osocze, czyli płynna część krwi przed jej krzepnięciem.","tubes");
    q("17",101,"trio",1,"Którą próbkę pobrano z miejsca, z którego płyn może bezpośrednio wpłynąć do naczynia chłonnego?","B pochodzi z przestrzeni między komórkami. Stąd płyn może wejść do naczyń limfatycznych.","tubes");
    q("18",101,"three",4,"Które zdania są prawdziwe? I. Limfa zawiera wodę. II. Zawsze ma identyczny skład. III. Może zawierać tłuszcze.","Skład limfy zależy od miejsca pochodzenia. Z jelita odpływa limfa bogata w tłuszcze.");
    q("19",101,["Chłonką nazywa się część, która wpłynęła do naczyń chłonnych","Chłonką jest wyłącznie woda w tętnicy","Płyn tkankowy jest częścią moczu","Limfa powstaje tylko w śledzionie","W przestrzeniach między komórkami jest powietrze","Chłonka powstaje po przepłynięciu przez serce"],0,"Uczeń mówi, że cały płyn między komórkami to chłonka. Co powinien poprawić?","O nazwie decyduje miejsce, w którym płyn się znajduje.");
    q("20",102,["2–4 l","2–4 ml","20–40 ml","20–40 l","200–400 l","2–4 krople"],0,"Jaki zakres objętości limfy podano w ramce „W liczbach” na s. 102?","W podręczniku przyjęto orientacyjnie 2–4 litry. Najważniejsze jest zrozumienie, skąd chłonka się bierze.");

    unit("route","Droga do żył","Połącz najmniejsze naczynia, węzły i dwa główne przewody w jedną trasę.","101–102");
    q("01",101,"systems",0,"Który układ nazywamy otwartym, bo jego naczynia zaczynają się w tkankach i nie tworzą zamkniętego obiegu z sercem?","Naczynia limfatyczne zbierają płyn spomiędzy komórek i doprowadzają go do żył.");
    q("02",101,"path",1,"Gdzie znajdują się początki włosowatych naczyń limfatycznych?","Drobne naczynia zaczynają się ślepo w tkankach, między komórkami.");
    q("03",101,"path",5,"Do jakiego rodzaju naczynia krwionośnego trafia chłonka z obu głównych przewodów?","Oba przewody uchodzą do dużych żył w pobliżu serca.");
    q("04",101,"net",0,"Który główny przewód chłonny zawdzięcza nazwę części tułowia, przez którą biegnie?","Przewód piersiowy biegnie m.in. przez klatkę piersiową.");
    q("05",101,"net",1,"Wymieniono przewód piersiowy. Jak nazywa się drugi główny przewód chłonny?","Drugim jest przewód limfatyczny prawy. Oba prowadzą limfę do krwi żylnej.");
    q("06",101,["Piersiowy i limfatyczny prawy","Piersiowy i aorta","Limfatyczny prawy i żyła główna","Żyła główna i aorta","Limfatyczny lewy i tchawica","Aorta i pień płucny"],0,"Które dwie nazwy dotyczą wyłącznie głównych przewodów limfatycznych?","Są to przewód piersiowy oraz przewód limfatyczny prawy.");
    q("07",101,"steps",4,"Uporządkuj zapisane elementy drogi chłonki od tkanki do krwi.","Początek to drobne naczynia (III), później przewód (I), a na końcu żyła (II).","legs");
    q("08",101,"abc",3,"W którym punkcie limfa trafia na filtr zatrzymujący drobnoustroje?","D oznacza węzeł chłonny na drodze chłonki.","road");
    q("09",101,"abc",4,"Który punkt przedstawia ostatni odcinek układu limfatycznego przed ujściem do krwi?","Punkt E to jeden z dużych przewodów, a F należy już do układu krwionośnego.","road");
    q("10",101,"abc",5,"Który punkt oznacza powrót płynu do krwi po przejściu przez układ limfatyczny?","F to duża żyła. W tym miejscu chłonka miesza się z krwią.","road");
    q("11",101,"path",3,"Co znajduje się pomiędzy punktami C i E na drodze zaznaczonej na schemacie?","Węzeł D filtruje przepływającą przez niego limfę.","road");
    q("12",101,"path",4,"W jaki rodzaj naczynia przechodzą ostatecznie coraz większe naczynia chłonne przed połączeniem z żyłą?","Chłonka z wielu mniejszych naczyń zbiera się w jednym z dwóch głównych przewodów.");
    q("13",101,"three",3,"Wskaż trafne opisy drogi chłonki. I. Zaczyna się w tkankach. II. Prowadzi przez węzły. III. Kończy się w aorcie.","Chłonka płynie od tkanek przez węzły do żył. Aorta wyprowadza krew z serca.");
    q("14",101,["Odwrócić kierunek strzałki","Zastąpić żyłę tętnicą","Dorysować prawą komorę zamiast przewodu","Skierować strzałkę do jelita","Usunąć oba przewody","Zostawić taki kierunek"],0,"Na schemacie ktoś poprowadził strzałkę z dużej żyły do przewodu piersiowego. Co trzeba zmienić?","W prawidłowym kierunku limfa opuszcza przewód i wpada do żyły.");
    q("15",101,["Płyn z tkanek wchodzi do naczyń i wraca do żył","Naczynia otwierają się na skórze","Przewód piersiowy uchodzi na zewnątrz","Chłonka wyparowuje z płuc","Naczynia chłonne transportują powietrze","Limfa wylewa się z tętnic na skórę"],0,"Dlaczego w nazwie „układ otwarty” nie chodzi o kontakt z otoczeniem człowieka?","Początki naczyń zbierają płyn z tkanek wewnątrz ciała.");
    q("16",101,"type",0,"Rozgałęziona sieć zbiera płyn między komórkami. Jak nazwiesz pojedyncze naczynie tej sieci?","Naczynia limfatyczne zbierają nadmiar płynu tkankowego.");
    q("17",102,"type",1,"Jak sklasyfikujesz duże naczynie krwionośne, które prowadzi krew z górnej części ciała do serca?","To naczynie krwionośne, którym krew wraca do serca.");
    q("18",101,"type",3,"W której części układu krwionośnego płyn może przesączyć się do tkanek?","To cienka ściana włosowatych naczyń krwionośnych umożliwia przechodzenie wody i niewielkich cząsteczek.");
    q("19",101,"pair",1,"Które dwie karty przedstawiają ujścia prowadzące chłonkę bezpośrednio do żył?","Karty I i III opisują przewód piersiowy i przewód limfatyczny prawy.","duct");
    q("20",101,"pair",4,"Które dwie karty dotyczą naczyń, w których płynie krew?","Aorta oraz żyła główna górna należą do układu krwionośnego.","duct");

    unit("map","Narządy i węzły","Rozpoznaj położenie grasicy, śledziony i skupisk węzłów chłonnych.","101–103");
    q("01",102,"abc",0,"Gdzie zaznaczono migdałki podniebienne?","Są po obu stronach gardła, w okolicy oznaczonej A.","body");
    q("02",102,"abc",1,"Która litera wskazuje grasicę?","Grasica leży za mostkiem w górnej części klatki piersiowej.","body");
    q("03",102,"abc",2,"Pod którą literą znajdziesz śledzionę?","Leży w górnej części brzucha, po lewej stronie osoby na rysunku.","body");
    q("04",102,"abc",3,"Które oznaczenie odpowiada węzłom pachowym?","Znajdziesz je w miejscu połączenia ramienia z tułowiem.","body");
    q("05",102,"abc",4,"Wskaż literę przy węzłach pachwinowych.","Pachwina leży na granicy uda i tułowia.","body");
    q("06",102,"abc",5,"Przy której literze zaznaczono okolice węzłów podkolanowych?","Węzły podkolanowe leżą po tylnej stronie kolana. Sylwetka przedstawia ich poziom.","body");
    q("07",102,"n",0,"Jak nazywa się grupa węzłów znajdujących się tuż za małżowiną uszną?","Nazwa „zauszne” podpowiada ich lokalizację.");
    q("08",102,"n",1,"Która grupa węzłów leży najbliżej wewnętrznej strony ramienia i klatki piersiowej?","Węzły pachowe leżą w zagłębieniu pod ramieniem.");
    q("09",102,"n",2,"Które węzły na ilustracji znajdują się tuż przy górnym końcu uda?","Pachwiny znajdują się u nasady ud.");
    q("10",102,"n",3,"Uczeń szuka grupy węzłów po tylnej stronie stawu łączącego udo z podudziem. Której?","To okolica podkolanowa.");
    q("11",102,"loc",2,"Gdzie znajdziesz migdałki podniebienne?","Są parzyste i leżą z obu stron gardła.");
    q("12",102,"loc",1,"Gdzie leży śledziona, jeśli strony ciała określasz z perspektywy badanej osoby?","Szukaj jej poniżej lewych żeber.");
    q("13",102,"loc",0,"Którą okolicę wskażesz, szukając grasicy?","Grasica leży w klatce piersiowej, za mostkiem.");
    q("14",101,"org",0,"Który narząd na trasie naczynia chłonnego przypomina mały filtr?","Węzeł zatrzymuje m.in. drobnoustroje niesione z chłonką.");
    q("15",103,"org",1,"Co oczyszcza krew ze starych erytrocytów i jest narządem limfatycznym w lewej części brzucha?","Śledziona filtruje krew. Węzły chłonne filtrują limfę.");
    q("16",103,"org",2,"Który narząd limfatyczny odpowiada za dojrzewanie limfocytów T?","W grasicy dojrzewają limfocyty T. To połączenie z tematem 6.");
    q("17",102,"three",5,"Które części należą do układu limfatycznego? I. Lewa komora. II. Grasica. III. Migdałki podniebienne.","Lewa komora jest częścią serca. Pozostałe dwie struktury to narządy limfatyczne.");
    q("18",102,"steps",2,"Uporządkuj od głowy ku stopom. I. Węzły pachowe. II. Zauszne. III. Podkolanowe.","Zaczynamy za uchem, następnie mijamy pachę i docieramy w okolice kolana.");
    q("19",102,["360–400","2–4","10–15","30–40","60–80","3000–4000"],0,"Ilu węzłów chłonnych dotyczy przybliżony zakres podany w ramce na s. 102?","Do tego pytania przyjmujemy liczby z podręcznika. Liczba węzłów u ludzi może być różna.");
    q("20","M",["Migdałek gardłowy","Grasica","Węzeł pachowy","Lewy migdałek podniebienny","Prawy migdałek podniebienny","Śledziona"],0,"Jak inaczej nazywa się „trzeci migdał”, położony za nosem?","Migdałek gardłowy leży wysoko w gardle, za jamą nosową. To uzupełnienie do ćwiczenia 3.");

    unit("motion","Co porusza chłonkę?","Odróżnij siłę przesuwającą płyn od działania zastawek i filtrów.","101–102");
    q("01",102,"cause",0,"Co podczas spaceru pomaga przesuwać limfę w nogach?","Pracujące mięśnie uciskają naczynia chłonne i pomagają przesunąć ich zawartość.");
    q("02",101,"cause",1,"Co powstrzymuje chłonkę, gdy ta zaczyna się cofać?","Płatki zastawek domykają się i utrudniają przepływ wstecz.");
    q("03",101,"cause",4,"Co chroni krew przed częścią drobnoustrojów niesionych w chłonce?","Przepływ przez węzły pozwala zatrzymać wiele drobnoustrojów.");
    q("04",102,"org",4,"Który narząd jest centralną pompą tylko w układzie krwionośnym?","Serce tłoczy krew. Układ limfatyczny nie ma własnej centralnej pompy.");
    q("05",101,["Cienkie, z licznymi zastawkami","Grube, pozbawione zastawek","Zbudowane z chrząstki","Sztywne, z tkanki kostnej","Tak grube jak ściana aorty","Otoczone pierścieniami jak tchawica"],0,"Jakie ściany mają większe naczynia limfatyczne?","Cienką ścianę uzupełniają zastawki zapewniające jednokierunkowy przepływ.");
    q("06",101,"type",1,"W którym naczyniu krwionośnym kończyny też spotkasz zastawki, podobnie jak w naczyniu limfatycznym?","Zastawki żylne i limfatyczne przeciwdziałają cofaniu się płynu.");
    q("07",101,"quad",0,"Który rysunek przedstawia drogę otwartą dla chłonki płynącej ku żyłom?","Na rysunku A między płatkami pozostaje przejście dla płynu.","valve");
    q("08",101,"quad",1,"W którym wariancie płatki stykają się i hamują cofanie chłonki?","Wariant B pokazuje zamknięte płatki zastawki.","valve");
    q("09",101,"quad",2,"W którym wariancie próba cofnięcia płynu napotyka szczelinę w niedomkniętej zastawce?","Na rysunku C widać przerwę między płatkami mimo nacisku wstecz.","valve");
    q("10",102,"quad",3,"Gdzie przedstawiono zewnętrzny ucisk mięśni na naczynie?","Strzałki w D wskazują siły skierowane z obu stron do środka naczynia.","valve");
    q("11",101,"cause",1,"Jaka zmiana wyjaśnia przejście od obrazu A do B, gdy płyn naciska wstecz?","Przy próbie cofania płynu zastawka domyka się.","valve");
    q("12",102,"cause",0,"Jaki mechanizm ilustrują dwie strzałki skierowane ku sobie w polu D?","Skurcze mięśni mogą nacisnąć na naczynie z zewnątrz.","valve");
    q("13",101,["Część chłonki może się cofnąć","Przestanie powstawać osocze","Limfa stanie się krwią tętniczą","Powstanie nowa komora serca","Znikną wszystkie limfocyty","Żyła zamieni się w tętnicę"],0,"Co może się stać przy nieszczelności zastawki w naczyniu chłonnym?","Luka między płatkami pozwala na przepływ wsteczny.");
    q("14",102,["Delikatne ściskanie przewodu z zewnątrz","Zabarwienie cieczy","Podpisanie jednego końca","Skrócenie etykiety","Zmiana tła pod przewodem","Dołożenie nieruchomej podpory"],0,"W modelu naczynia umieszczono jednokierunkowe klapki. Co najlepiej zastąpi pracujące mięśnie?","Rytmiczne ściskanie elastycznego przewodu naśladuje ucisk przez mięśnie.");
    q("15",101,["Klapka otwierająca się w jedną stronę","Gąbka filtrująca cząstki","Pojemnik z płynem","Ręka ściskająca przewód","Barwnik w wodzie","Skala na naczyniu"],0,"Który element prostego modelu naczynia pełni funkcję zastawki?","Klapka przepuszcza ciecz do przodu, a zamyka się pod naciskiem wstecznym.");
    q("16",101,["Wstawić filtr zatrzymujący drobiny","Dodać kolejną pompkę","Zamknąć przewód korkiem","Wlać wodę bez drobin","Zmienić kolor rurki","Narysować strzałkę na rurce"],0,"Jak modelować pracę węzła chłonnego w rurce, w której płynie woda z drobinami?","Sitko zatrzyma drobiny. W węźle działają dodatkowo żywe komórki obronne.");
    q("17",102,"three",1,"Po spacerze uczeń tłumaczy ruch limfy. I. Tłoczy ją aorta. II. Pomagają skurcze mięśni. III. Pompą jest śledziona. Co się zgadza?","Aorta przenosi krew, a śledziona nie jest pompą. Pomaga praca mięśni.");
    q("18",102,"steps",1,"Ułóż zdarzenia. I. Mięsień naciska na naczynie. II. Zastawka zamyka się przy próbie cofania. III. Chłonka przesuwa się naprzód.","Ucisk przesuwa płyn. Kiedy płyn chce się cofnąć, zamyka zastawkę.");
    q("19",102,["Wpływ ucisku na ruch płynu","Wpływ koloru na pracę filtra","Wpływ liczby węzłów na odporność","Skład osocza","Funkcję śledziony","Miejsce powstawania limfocytów"],0,"Dwa modele mają identyczne zastawki. Jeden przewód uciskamy rytmicznie, drugi pozostaje w spoczynku. Co badamy?","Jedyna celowo zmieniana cecha to ucisk na naczynie.");
    q("20",101,"three",4,"Które funkcje przypisano właściwie? I. Zastawka ogranicza cofanie. II. Węzeł pompuje. III. Mięśnie przesuwają chłonkę.","Węzeł działa jak filtr. Ruch wspierają mięśnie, a kierunek utrzymują zastawki.");

    unit("compare","Dwa układy, różne zadania","Porównaj krążenie krwi i chłonki. Przewiduj skutki zmian przepływu.","101–102");
    q("01",101,"what",0,"W limfie płynącej przez węzeł zatrzymano bakterie. Jaką funkcję układu to pokazuje?","Zatrzymywanie drobnoustrojów to element ochrony przed zakażeniami.");
    q("02",101,"what",1,"Którą funkcję układu chłonnego pokazuje zmiana składu chłonki po zjedzeniu orzechów?","Jelito wchłania tłuszcze, a znaczna część z nich trafia do limfy.");
    q("03",101,"what",2,"Która czynność układu limfatycznego ogranicza gromadzenie się wody między komórkami?","Odbieranie nadmiaru płynu pomaga utrzymać równowagę wodną tkanek.");
    q("04",101,"what",3,"Które zadanie wykonują krwinki czerwone, a nie chłonka?","Erytrocyty przenoszą tlen, korzystając z hemoglobiny.");
    q("05",101,["Nagromadzenie płynu między komórkami","Zanik całego płynu tkankowego","Przemianę chłonki w tlen","Zanik zastawek w sercu","Zamianę węzła w pompę","Zamknięcie wszystkich tętnic"],0,"W modelu do tkanki stale napływa płyn, ale odpływ chłonki jest utrudniony. Co przewidujesz?","Gdy usuwanie płynu jest zbyt wolne, może on gromadzić się w tkance i powodować obrzęk.");
    q("06",101,["Pomaga zachować równowagę płynów","Usuwa całą wodę z krwi","Zatrzymuje pracę serca","Przenosi powietrze do płuc","Zapobiega każdej infekcji","Wytwarza krwinki czerwone w żyłach"],0,"Dlaczego powrót płynu z tkanek do układu krwionośnego ma znaczenie?","Dzięki temu część wody i rozpuszczonych składników wraca do krwi.");
    q("07",101,"pair",2,"Wybierz dwie funkcje układu limfatycznego. I. Obrona. II. Wentylacja płuc. III. Wytwarzanie moczu. IV. Odprowadzanie zbędnych substancji z tkanek.","Układ chłonny pomaga usuwać nadmiar płynu i przenosi substancje. Uczestniczy też w obronie.");
    q("08",102,"systems",1,"Który układ kryje się pod literą K w tabeli porównawczej?","K ma centralną pompę i zamknięty obieg. To cechy układu krwionośnego.","compare");
    q("09",102,"systems",0,"Co oznacza kolumna L w tabeli porównawczej?","Początki w tkankach oraz brak centralnej pompy charakteryzują układ limfatyczny.","compare");
    q("10",101,"li",2,"Jaki płyn wpiszesz w puste pole kolumny L?","W naczyniach układu L płynie limfa, zwana również chłonką.","compare");
    q("11",102,"org",4,"Jaki narząd pełni funkcję pompy w układzie K?","Krew w zamkniętym obiegu tłoczy serce.","compare");
    q("12",102,"cause",0,"Co pomaga płynowi w kolumnie L, chociaż ten układ nie ma centralnej pompy?","Praca okolicznych mięśni ułatwia ruch limfy.","compare");
    q("13",101,"three",3,"Które podobieństwa dotyczą obu układów? I. Sieć naczyń. II. Transport substancji. III. Centralna pompa.","Oba układy transportują płyny przez naczynia. Tylko krwionośny ma serce jako centralną pompę.","compare");
    q("14",101,"three",5,"Które cechy odróżniają układ chłonny od krwionośnego? I. Transport płynu. II. Ślepe początki w tkankach. III. Brak centralnej pompy.","Transport płynu łączy oba układy. Pozostałe cechy dotyczą układu limfatycznego.");
    q("15",101,"path",5,"Które miejsce na trasie, po minięciu przewodu E, znów należy do układu krwionośnego?","Chłonka wpływa do żyły. Od tej chwili zwrócony płyn jest częścią krwi.","road");
    q("16",101,"pair",1,"Które karty zawierają wyłącznie cechy układu chłonnego w tym porównaniu?","Karty I i III opisują pobieranie płynu tkankowego i przewody limfatyczne.","twin");
    q("17",102,"pair",4,"Które karty opisują cechy układu krwionośnego odróżniające go od chłonnego?","Serce tłoczy krew, a połączone naczynia tworzą zamknięte obiegi.","twin");
    q("18",101,"three",0,"Które uzasadnienie jest trafne? I. Węzły oczyszczają chłonkę. II. Węzły zastępują zastawki. III. Węzły tłoczą krew do płuc.","Zadanie filtra należy do węzłów. Cofaniu płynu zapobiegają zastawki, a do płuc krew tłoczy serce.");
    q("19",101,["Zbiera część płynu tkankowego i oddaje go do żył","Pompuje krew z żył do tętnic","Zamyka przepływ wszystkich płynów","Produkuje tlen w węzłach","Przenosi powietrze z oskrzeli","Kieruje osocze z żył do żołądka"],0,"Jak układ limfatyczny łączy wymianę substancji w tkankach z krążeniem krwi?","Płyn wokół komórek pośredniczy w wymianie. Część wraz z rozpuszczonymi składnikami wraca przez naczynia chłonne do żył.");
    q("20",101,"three",4,"Kto poprawnie podsumował temat? I. Ola łączy limfę z odpornością. II. Adam utożsamia ją z krwią. III. Ewa wskazuje na jej rolę w transporcie tłuszczów.","Limfa jest odrębnym płynem. Zawiera komórki obronne i przenosi m.in. tłuszcze.");
    finish();
  }
  {
    const {unit,q,finish}=course("immunity","Sprawdzian z odporności","103–107");

    unit("defence","Kto broni organizmu?","Połącz narządy z ich zadaniami i rozróżnij rodzaje krwinek białych.","103");
    q("01",103,["Zdolność do obrony przed czynnikami chorobotwórczymi","Zdolność do pompowania krwi","Zdolność do przenoszenia tlenu","Szybkość krążenia chłonki","Liczbę czerwonych krwinek","Siłę skurczu serca"],0,"Co biolog rozumie przez odporność organizmu?","Obrona obejmuje bariery, aktywność komórek i działanie różnych substancji.");
    q("02",103,"org",1,"Który narząd usuwa z krwi uszkodzone krwinki i magazynuje część elementów krwi?","Śledziona uczestniczy w obronie oraz usuwaniu starych komórek krwi.");
    q("03",103,"org",2,"W którym narządzie dojrzewają limfocyty T i który stopniowo zmniejsza się z wiekiem?","Dojrzewanie limfocytów T wiąże się z grasicą.");
    q("04",103,"org",0,"Co zatrzymuje drobnoustroje w chłonce płynącej od tkanek?","W węzłach chłonnych limfa jest filtrowana. Mogą tam też namnażać się limfocyty.");
    q("05",103,"pair",0,"Które dwa narządy wymieniono jako miejsca namnażania limfocytów? I. Węzły chłonne. II. Śledziona. III. Żołądek. IV. Serce.","Zarówno w węzłach, jak i w śledzionie mogą namnażać się limfocyty.");
    q("06",103,"abc",1,"Która litera wskazuje narząd związany z dojrzewaniem limfocytów T?","B wskazuje grasicę w klatce piersiowej.","body");
    q("07",103,"abc",2,"Który narząd na ilustracji pomaga usuwać z krwi zużyte krwinki?","C oznacza śledzionę po lewej stronie ciała.","body");
    q("08",103,"three",5,"Które elementy uczestniczą w obronie? I. Hemoglobina jako nośnik tlenu. II. Błony śluzowe. III. Krwinki białe.","Błony chronią wejścia do organizmu, a leukocyty zwalczają zagrożenia.");
    q("09",103,"immune",0,"Która komórka pochłania drobnoustroje, trawi je i przekazuje sygnały innym leukocytom?","Makrofag potrafi pochłonąć drobnoustrój i pomóc uruchomić dalszą odpowiedź.");
    q("10",103,"immune",1,"Która komórka może przekształcić się w komórkę produkującą duże ilości przeciwciał?","Z pobudzonych limfocytów B powstają komórki plazmatyczne wydzielające przeciwciała.");
    q("11",103,"immune",2,"Co może bezpośrednio zniszczyć komórkę organizmu zakażoną wirusem?","Niektóre limfocyty T rozpoznają zmienione komórki i je niszczą.");
    q("12",103,"job",0,"Jaką czynność wykonuje makrofag otaczający bakterię wypustkami?","Pochłanianie cząstki przez komórkę nazywamy fagocytozą.");
    q("13",103,"job",1,"Którą funkcję powiążesz z pobudzonymi limfocytami B?","Limfocyty B mogą dawać początek komórkom wydzielającym przeciwciała.");
    q("14",103,"job",2,"Który proces ogranicza rozsiewanie wirusa przez usunięcie komórki, w której się namnaża?","Limfocyty T cytotoksyczne mogą zniszczyć zakażoną komórkę.");
    q("15",103,"trio",0,"Wskaż kartę makrofaga.","A przedstawia pochłanianie drobnoustroju. To charakterystyczne działanie makrofaga.","cells");
    q("16",103,"trio",1,"Na której karcie komórka wywodząca się z limfocytu B wydziela przeciwciała?","Na karcie B od komórki odchodzą cząsteczki w kształcie Y.","cells");
    q("17",103,"trio",2,"Która karta pokazuje niszczenie komórki zaatakowanej przez wirusa?","Na karcie C limfocyt T działa na zmienioną komórkę własnego ciała.","cells");
    q("18",103,"immune",2,"Którą komórkę przedstawia małe kółko atakujące cel na karcie C?","Atak na zakażoną komórkę to zadanie limfocytu T cytotoksycznego.","cells");
    q("19",103,"three",4,"Które funkcje może pełnić makrofag? I. Pochłanianie drobnoustrojów. II. Produkcja hemoglobiny. III. Alarmowanie innych krwinek białych.","Makrofagi trawią drobnoustroje i przekazują sygnały innym komórkom obronnym.");
    q("20",103,"three",3,"Które komórki mogą uczestniczyć w pamięci odpornościowej? I. Limfocyty B. II. Limfocyty T. III. Dojrzałe erytrocyty.","Po odpowiedzi swoistej mogą pozostać komórki pamięci B i T.");

    unit("innate","Pierwsze dwie linie","Rozpoznaj bariery, odruchy i szybką odpowiedź w tkankach.","104–105");
    q("01",104,"immu",0,"Jak nazywa się ochrona dostępna od urodzenia, działająca podobnie wobec wielu zagrożeń?","To odporność wrodzona, czyli nieswoista.");
    q("02",104,"bar",0,"Jaka zewnętrzna bariera mechaniczna utrudnia bakteriom wnikanie przez powierzchnię dłoni?","Ciągły naskórek stanowi fizyczną przeszkodę.");
    q("03",104,"bar",1,"Co przesuwa śluz z zatrzymanymi drobinami w kierunku gardła?","Rzęski poruszają się i pomagają oczyszczać drogi oddechowe.");
    q("04",104,"bar",2,"Co tworzy w żołądku kwaśne środowisko niekorzystne dla wielu drobnoustrojów?","Kwas solny to przykład bariery chemicznej.");
    q("05",104,"bar",3,"Która wydzielina spłukuje zanieczyszczenia z oka i zawiera substancje przeciwbakteryjne?","Łzy chronią powierzchnię oka mechanicznie i chemicznie.");
    q("06",104,"bar",4,"Co w drogach oddechowych działa jak lepka warstwa wyłapująca drobiny?","Śluz zatrzymuje drobiny, a rzęski przesuwają go dalej.");
    q("07",104,"bar",5,"Bakterie minęły barierę skóry. Które z wymienionych komórek mogą je teraz pochłonąć w tkance?","Makrofagi są komórkami obrony wrodzonej.");
    q("08",104,"ev",0,"Co może wyrzucić drobiny z dróg oddechowych wraz z gwałtownym wydechem przez usta?","Kaszel to odruch oczyszczający drogi oddechowe.");
    q("09",104,"ev",1,"Co oznacza miejscową reakcję obronną z napływem leukocytów w okolice uszkodzenia?","Stan zapalny pomaga ograniczyć rozprzestrzenianie zagrożenia.");
    q("10",105,"line",0,"Która linia obrony obejmuje skórę i substancje obecne we łzach?","Pierwsza linia utrudnia przeniknięcie czynników chorobotwórczych.");
    q("11",105,"line",1,"Do której linii obrony zaliczamy pochłanianie drobnoustrojów przez makrofagi?","Druga linia działa m.in. po pokonaniu barier powierzchni ciała.");
    q("12",105,"line",3,"Które linie stanowią razem odporność wrodzoną w szkolnym podziale?","Pierwsza to bariery i odruchy, druga obejmuje m.in. makrofagi.");
    q("13",104,"three",4,"Jakie odruchy oczyszczają drogi oddechowe? I. Kichanie. II. Wymioty. III. Kaszel.","Kichanie i kaszel usuwają cząstki z dróg oddechowych. Wymioty dotyczą przewodu pokarmowego.");
    q("14",104,"pair",4,"Które reakcje pomagają usuwać treść z przewodu pokarmowego? I. Kaszel. II. Wymioty. III. Kichanie. IV. Biegunka.","Wymioty i biegunka mogą usuwać szkodliwe substancje z przewodu pokarmowego.");
    q("15",104,"pair",2,"Które wydzieliny zawierają substancje działające przeciw bakteriom? I. Łzy. II. Czysta woda. III. Roztwór cukru. IV. Ślina.","Łzy i ślina zawierają m.in. enzymy uszkadzające część bakterii.");
    q("16",104,"trio",0,"W którym polu nienaruszona powierzchnia ciała zatrzymała drobiny przed tkanką?","A przedstawia ciągłą barierę skóry.","shield");
    q("17",104,"trio",1,"Na którym rysunku drobiny są usuwane wraz ze śluzem?","B przedstawia rzęski przesuwające warstwę śluzu.","shield");
    q("18",105,"trio",2,"Wskaż rysunek przedstawiający mechanizm drugiej linii obrony.","Pochłanianie cząstki na rysunku C pokazuje działanie komórki obronnej w tkance.","shield");
    q("19",105,"two",0,"Które dwa pola przedstawiają pierwszą linię obrony?","A to nienaruszona skóra, B pokazuje śluz i ruch rzęsek.","shield");
    q("20",104,"three",1,"Co pozostaje możliwe przed pierwszym spotkaniem z konkretnym drobnoustrojem? I. Pamięć po jego przebyciu. II. Ochrona przez skórę. III. Własne przeciwciała powstałe po przebyciu tej infekcji.","Bariery wrodzone działają od początku, bez wcześniejszego kontaktu z danym czynnikiem.");

    unit("memory","Antygen i przeciwciało","Odczytaj schemat dopasowania i odróżnij pierwszy kontakt od kolejnego.","103–106");
    q("01",105,"immu",1,"Jak nazywa się ochrona swoista, która kształtuje się w ciągu życia?","Odporność nabyta rozpoznaje konkretne antygeny.");
    q("02",105,"whatab",0,"Jak nazywamy rozpoznawaną przez układ odpornościowy cząsteczkę, np. na powierzchni bakterii?","Antygen może wywołać swoistą odpowiedź odpornościową.");
    q("03",105,"whatab",1,"Jaką nazwę nosi białko wiążące się z określonym antygenem?","Przeciwciało ma miejsca wiązania dopasowane do danego antygenu.");
    q("04",105,"whatab",2,"Która z wymienionych nazw dotyczy całej komórki obronnej, a nie jej produktu?","Limfocyt jest krwinką białą. Przeciwciało jest białkiem.");
    q("05",105,"line",2,"W której linii obrony działają limfocyty B i T, swoiście rozpoznające zagrożenie?","Trzecia linia to odporność nabyta z udziałem limfocytów.");
    q("06",105,["Liczy się dopasowanie miejsc wiązania","Decyduje kolor krwi","Decyduje liczba erytrocytów","Wszystkie antygeny są jednakowe","Przeciwciało jest większe od całego organizmu","Każde przeciwciało działa tylko w sercu"],0,"Dlaczego przeciwciało rozpoznające jeden antygen nie musi wiązać innego?","Przeciwciało pasuje do określonej części antygenu podobnie jak klucz do zamka.");
    q("07",105,"trio",2,"Które przeciwciało z rysunku pasuje do trójkątnego fragmentu antygenu?","Wariant C ma trójkątne zagłębienie. Na schemacie porównujemy wyłącznie kształty.","match");
    q("08",105,"trio",0,"Wskaż wariant z miejscem wiązania dopasowanym do okrągłej wypustki.","Wariant A ma półokrągłe zagłębienie.","match");
    q("09",105,"trio",1,"Który wariant wybrać dla antygenu z kwadratową wypustką?","Kwadratowa wypustka pasuje do kanciastego zagłębienia w wariancie B.","match");
    q("10",105,"three",4,"Jak odczytać schemat? I. Kształt ma znaczenie. II. Każde przeciwciało pasuje do wszystkiego. III. Inny antygen może wymagać innego przeciwciała.","Model pokazuje swoistość wiązania, a nie uniwersalność jednego przeciwciała.","match");
    q("11",106,"ev",2,"Co pomaga organizmowi szybciej odpowiedzieć na ponowny kontakt z tym samym antygenem po zakażeniu?","Komórki pamięci pozostają po własnej reakcji obronnej.");
    q("12",105,"steps",5,"Ułóż zdarzenia. I. Przeciwciała wiążą antygen. II. Powstają odpowiednie przeciwciała. III. Rozpoznanie nowego antygenu.","Najpierw następuje rozpoznanie, potem produkcja, w końcu połączenie z antygenem.");
    q("13",105,["Rozwija się wolniej i jest swoista","Zawsze działa przed skórą","Zależy wyłącznie od rzęsek","Nie rozróżnia antygenów","Nie biorą w niej udziału komórki","Opiera się na pracy zastawek"],0,"Co zwykle odróżnia pierwszą odpowiedź nabytą od wrodzonej?","Rozpoznawanie i namnażanie odpowiednich limfocytów wymaga czasu.");
    q("14",106,"three",3,"Które zdania potwierdza wykres? I. Druga odpowiedź zaczyna się wcześniej po kontakcie. II. Ma wyższy szczyt. III. Oba szczyty są jednakowe.","Po drugim kontakcie z tym samym antygenem poziom przeciwciał na schemacie rośnie szybciej i osiąga wyższe maksimum.","curve");
    q("15",106,"ev",2,"Co wyjaśnia różnicę między dwiema odpowiedziami z wykresu?","Przy ponownym spotkaniu z tym samym antygenem działają już komórki pamięci.","curve");
    q("16",106,["Dokładnej liczby dni ochrony","Który szczyt jest wyższy","Czy przedstawiono dwa kontakty","Czy poziom się zmienia","Czy po pierwszym kontakcie wystąpiła odpowiedź","Czy druga reakcja narasta szybciej"],0,"Czego nie można ustalić na podstawie tego schematycznego wykresu?","Wykres dotyczy jednego antygenu i pokazuje przebieg odpowiedzi bez dokładnej skali czasu.","curve");
    q("17",103,"three",4,"Które zadania mogą pełnić różne limfocyty T? I. Przekazywanie sygnałów. II. Produkcja hemoglobiny. III. Niszczenie komórek zakażonych wirusem.","Niektóre limfocyty T koordynują odpowiedź, inne niszczą zakażone komórki.");
    q("18",105,"three",5,"Które pojęcia dotyczą swoistego wiązania? I. Rzęska. II. Przeciwciało. III. Antygen.","Przeciwciało wiąże określony antygen. Rzęski przesuwają śluz.");
    q("19",105,"pair",1,"Które elementy reprezentują odpowiedź swoistą? I. Limfocyt B. II. Skóra. III. Limfocyt T. IV. Kwas solny.","B i T odpowiadają na określone antygeny. Pozostałe elementy to bariery wrodzone.");
    q("20",106,["Pamięć wobec A może nie pasować do Z","Każdy antygen Z wyłącza skórę","Krew traci wtedy wszystkie płytki","Przeciwciała A rozpoznają każdy antygen","Zawsze przestają pracować węzły","Organizm przestaje tworzyć limfę"],0,"Po kontakcie z antygenem A pojawia się zupełnie inny antygen Z. Dlaczego odpowiedź może potrwać dłużej?","Pamięć dotyczy poznanego antygenu. Nowe rozpoznanie wymaga czasu.");

    unit("types","Czynna czy bierna?","Sprawdź, kto wytworzył przeciwciała i w jaki sposób organizm uzyskał ochronę.","106");
    q("01",106,"how",0,"Po przechorowaniu ospy wietrznej w organizmie pozostały komórki pamięci. Jaka to odporność nabyta?","Własna reakcja na zakażenie daje odporność czynną naturalną.");
    q("02",106,"how",1,"Po szczepieniu organizm ucznia sam wytworzył przeciwciała. Jaki to typ ochrony?","Organizm działa czynnie, a bodźcem jest szczepienie, więc to ochrona sztuczna.");
    q("03",106,"how",2,"Płód otrzymał przez łożysko przeciwciała matki. Jak sklasyfikujesz tę ochronę?","Dziecko otrzymało gotowe przeciwciała w naturalny sposób.");
    q("04",106,"how",3,"Pacjent otrzymał gotowe przeciwciała w surowicy odpornościowej. Jak nazywamy taki sposób uodpornienia?","Gotowe białka dają ochronę bierną. Pochodzą z podanego preparatu, więc jest to ochrona sztuczna.");
    q("05",106,"how",2,"Niemowlę korzysta z przeciwciał zawartych w mleku matki. Co to za odporność?","Przeciwciała powstały w organizmie matki. Dziecko otrzymuje je podczas karmienia.");
    q("06",106,"how",0,"Organizm sam odpowiedział na zakażenie przebiegające bez widocznych objawów. Jaki to rodzaj odporności?","Liczy się własna odpowiedź na naturalny kontakt z czynnikiem zakaźnym.");
    q("07",106,"example",0,"Wybierz przykład odporności czynnej naturalnej.","Własna odpowiedź na zakażenie powstaje bez podania preparatu.");
    q("08",106,"example",1,"Która sytuacja daje odporność czynną sztuczną?","Szczepionka pobudza własną odpowiedź swoistą.");
    q("09",106,"example",2,"Jaki przykład ilustruje bierną ochronę naturalną po urodzeniu?","Matczyne przeciwciała w mleku chronią m.in. błony śluzowe dziecka.");
    q("10",106,"example",3,"Który przykład daje odporność bierną sztuczną?","Surowica odpornościowa dostarcza przygotowane wcześniej przeciwciała.");
    q("11",106,"two",0,"W których dwóch polach organizm sam rozwija odpowiedź na antygen?","Górny rząd obejmuje oba rodzaje odporności czynnej.","grid");
    q("12",106,"two",5,"Które pola przedstawiają otrzymanie gotowych przeciwciał?","W dolnym rzędzie znajdują się dwa warianty ochrony biernej.","grid");
    q("13",106,"two",1,"Które pola pokazują naturalne sposoby uzyskania ochrony?","Lewa kolumna obejmuje zakażenie i przeciwciała od matki.","grid");
    q("14",106,"two",4,"Gdzie zaznaczono dwa rodzaje ochrony uzyskane przez podanie preparatu?","W polach B i D chodzi o szczepionkę i surowicę.","grid");
    q("15",106,"how",1,"Jaki rodzaj odporności przyporządkujesz polu B?","Własna odpowiedź po szczepieniu to czynna sztuczna.","grid");
    q("16",106,"how",2,"Jaką nazwę wpiszesz przy polu C?","Dziecko otrzymuje gotowe przeciwciała od matki, czyli naturalnie i biernie.","grid");
    q("17",106,"three",4,"Co cechuje odporność czynną? I. Własna reakcja. II. Wyłącznie gotowe przeciwciała. III. Możliwość powstania komórek pamięci.","Pamięć może powstać po zakażeniu lub po szczepieniu.");
    q("18",106,"three",5,"Co cechuje samą ochronę bierną? I. Trwała własna pamięć po otrzymaniu białek. II. Szybki efekt. III. Stopniowe wygasanie.","Gotowe przeciwciała mogą działać szybko, lecz z czasem ulegają rozpadowi.");
    q("19",106,["Kto wytworzył przeciwciała?","Czy naczynie ma zastawkę?","Czy w grę wchodziła skóra?","Ile krwi przepompowało serce?","Czy badano ciśnienie?","Jaki jest kolor osocza?"],0,"Jakie pytanie najlepiej pozwala rozróżnić odporność czynną i bierną?","Rozstrzyga to, czy organizm sam rozwija odpowiedź, czy otrzymuje przeciwciała.");
    q("20",106,["Nie, istnieją również naturalne drogi jej uzyskania","Tak, bo wszystkie antygeny występują w szczepionkach","Tak, bo każde dziecko jest zaszczepione przed urodzeniem","Tak, bo zakażenie daje tylko odporność wrodzoną","Tak, bo nie ma odporności biernej","Nie, bo nabyta powstaje wyłącznie od matki"],0,"Czy każda odporność nabyta powstaje dzięki szczepieniu?","Może też powstać po infekcji albo wynikać z otrzymania gotowych przeciwciał.");

    unit("vaccine","Szczepionka a surowica","Rozpoznaj, co zawiera preparat, jak działa i czemu służy.","106–107");
    q("01",107,"prep",0,"Który preparat uczy organizm rozpoznawać określony antygen i reagować w przyszłości?","Szczepionka pobudza własną odpowiedź i pomaga zbudować pamięć odpornościową.");
    q("02",107,"prep",1,"W którym z porównywanych preparatów są gotowe przeciwciała neutralizujące określoną toksynę?","Surowica odpornościowa może zawierać przeciwciała, które wiążą toksynę.");
    q("03",107,"effect",0,"Jaki jest cel szczepienia ochronnego w omawianym przykładzie?","Organizm uczy się rozpoznawać antygen, aby móc sprawniej odpowiedzieć na zagrożenie.");
    q("04",107,"effect",1,"Jak działa surowica przeciwtężcowa w szkolnym przykładzie?","Przeciwciała zawarte w preparacie mogą szybko wiązać toksynę tężcową.");
    q("05",107,"how",3,"Jeśli pacjent otrzymuje gotowe przeciwciała przeciw toksynie, jaki rodzaj ochrony one dają?","Podane przeciwciała działają bez oczekiwania na wytworzenie własnych.");
    q("06",107,"how",1,"Jak określisz pamięć odpornościową, która powstała po szczepieniu przeciw tężcowi?","Własna odpowiedź na szczepienie to odporność czynna sztuczna.");
    q("07",107,"prep",0,"Który preparat wpiszesz w miejscu X?","Dostarczony bodziec pobudza własne limfocyty. To zasada działania szczepienia.","xy");
    q("08",107,"prep",1,"Co wpiszesz w miejscu Y w zestawieniu dwóch preparatów ochronnych?","Gotowe białka obronne zawiera surowica odpornościowa.","xy");
    q("09",107,"three",4,"Które zdania odnoszą się do X? I. Wymaga czasu. II. Dostarcza gotowe przeciwciała. III. Sprzyja powstaniu pamięci.","Działanie szczepionki polega na uruchomieniu własnej odpowiedzi.","xy");
    q("10",107,"three",3,"Które cechy ma Y? I. Działa szybko. II. Daje czasową ochronę. III. Tworzy trwałą pamięć samym podaniem przeciwciał.","Gotowe przeciwciała działają szybko i stopniowo zanikają.","xy");
    q("11",107,["Organizm musi rozwinąć własną odpowiedź","Szczepionka musi przepompować krew","Ciało musi utracić wszystkie leukocyty","Surowica musi zmienić się w szczepionkę","Trzeba zatrzymać działanie skóry","Przeciwciała muszą zamienić się w płytki"],0,"Dlaczego efekt szczepienia zwykle wymaga czasu?","Rozpoznawanie antygenu i namnażanie odpowiednich komórek nie zachodzą natychmiast.");
    q("12",107,["Dostarcza się gotowe białka obronne","Surowica usuwa wszystkie limfocyty","Nie ma w niej żadnych białek","Przeciwciała działają tylko na skórze","Surowica zamienia się w rzęski","Przeciwciała są erytrocytami"],0,"Dlaczego samo podanie surowicy odpornościowej nie daje trwałej pamięci przeciw danemu antygenowi?","Otrzymane białka stopniowo się rozpadają. Sam ich transfer nie uczy limfocytów rozpoznawania antygenu.");
    q("13",106,["Ospę prawdziwą","Ospę wietrzną","Grypę","Odrę","Świnkę","Różyczkę"],0,"Jaką ludzką chorobę wirusową udało się wyeliminować na świecie dzięki szczepieniom?","Podręcznik podaje ospę prawdziwą. Ospa wietrzna jest inną chorobą.");
    q("14","G",["Aby utrudnić rozprzestrzenianie choroby","Aby zastąpić wszystkie bariery wrodzone","Aby wszyscy mieli tę samą grupę krwi","Aby zwiększyć ilość limfy","Aby usunąć alergeny z powietrza","Aby zlikwidować potrzebę każdej innej szczepionki"],0,"Po co utrzymuje się wysoką liczbę zaszczepionych przeciw chorobom takim jak odra?","Gdy niewiele osób jest podatnych na zakażenie, drobnoustrojowi trudniej przenosić się między ludźmi.");
    q("15","G",["Osoba, która nie może się zaszczepić","Wyłącznie osoba, która dostała surowicę","Tylko dawca narządu","Wyłącznie lekarz","Tylko osoby z grupą krwi AB","Nikt poza osobą zaszczepioną"],0,"Kto może pośrednio skorzystać z odporności zbiorowiskowej przeciw odrze?","Przerwanie części dróg szerzenia zakażenia pomaga też chronić osoby, które nie mogą przyjąć danej szczepionki.");
    q("16",106,"three",4,"Co może być składnikiem niektórych szczepionek? I. Osłabiony drobnoustrój. II. Gotowe przeciwciała jako źródło ochrony biernej. III. Unieszkodliwiony drobnoustrój.","To dwa przykłady z podręcznika. Inne szczepionki mogą zawierać fragment antygenu lub instrukcję jego wytworzenia.");
    q("17",107,"steps",2,"Ułóż schemat szczepienia. I. Własna reakcja limfocytów. II. Podanie szczepionki. III. Pozostanie komórek pamięci.","Najpierw pojawia się bodziec, potem odpowiedź, a w jej wyniku pamięć.");
    q("18",107,"two",4,"Które pola tabeli odpowiadają szczepionce i surowicy odpornościowej?","Obie formy sztuczne są w prawej kolumnie, czyli w polach B i D.","grid");
    q("19",107,"three",0,"Które stwierdzenie jest trafne? I. Oba preparaty dotyczą ochrony nabytej. II. Oba są bierne. III. Oba zawierają gotowe przeciwciała jako podstawę działania.","Szczepionka wywołuje odpowiedź czynną, a surowica daje ochronę bierną.");
    q("20",107,["Liczy się zawartość i działanie preparatu","Każdy zastrzyk to szczepienie","Każdy zastrzyk zawiera surowicę","Zastrzyk zawsze daje odporność naturalną","Wszystkie zastrzyki działają biernie","Żaden zastrzyk nie wpływa na odporność"],0,"Dlaczego o rodzaju odporności nie można wnioskować tylko po widoku strzykawki?","Za pomocą zastrzyku można podać różne preparaty. Znaczenie ma to, co wniesiono do organizmu.");
    finish();
  }
  {
    const {unit,q,finish}=course("disorders","Sprawdzian z zaburzeń odporności","108–111");

    unit("allergy","Alergia i alergeny","Odróżnij czynnik wywołujący reakcję od samej reakcji. Rozpoznaj drogi kontaktu.","108–109");
    q("01",108,"ill",0,"Jak nazywa się nadmierna reakcja układu odpornościowego na zwykle nieszkodliwą substancję?","Alergia, czyli uczulenie, występuje u osób nadwrażliwych na dany czynnik.");
    q("02",108,"ill",1,"Które pojęcie najdokładniej opisuje pyłek wywołujący uczulenie?","Czynnik wyzwalający reakcję alergiczną nazywamy alergenem.");
    q("03",108,"ill",3,"W modelu z podręcznika po pierwszym kontakcie z alergenem powstaje swoiste białko obronne. Co to za białko?","W części reakcji alergicznych ważne są przeciwciała rozpoznające dany alergen.");
    q("04",108,"steps",2,"Ułóż etapy uproszczonego przykładu uczulenia. I. Powstają swoiste przeciwciała. II. Pierwszy kontakt. III. Kolejny kontakt z objawami.","W modelu opisanym w podręczniku uczulenie może rozwijać się bez widocznych objawów przy pierwszym kontakcie.");
    q("05",108,"all",0,"Jak nazywa się alergia, gdy składnik kremu wywołuje zmiany tam, gdzie dotknął skóry?","Alergen działał przez kontakt ze skórą. To przykład alergii kontaktowej.");
    q("06",108,"all",1,"Który rodzaj alergii obejmuje uczulenie na wdychane pyłki traw?","Alergen dostał się do dróg oddechowych razem z powietrzem.");
    q("07",109,"all",2,"Zjedzone orzechy wywołały reakcję alergiczną. Jak określisz ten typ alergii według drogi kontaktu?","Gdy alergen został spożyty, mówimy o alergii pokarmowej.");
    q("08",108,"sym",0,"Który opis najlepiej pasuje do miejscowej alergii kontaktowej na pasek zegarka?","W miejscu zetknięcia skóry z alergenem może wystąpić świąd, rumień albo wyprysk.");
    q("09",108,"sym",1,"Jak może objawiać się katar sienny w okresie pylenia?","Wdychanie pyłków przez uczuloną osobę może wywołać kichanie i wodnisty katar.");
    q("10",109,"sym",2,"Który opis dotyczy układu pokarmowego w przebiegu alergii po posiłku?","Po spożyciu alergenu mogą pojawić się nudności, wymioty lub biegunka.");
    q("11",109,"three",4,"Które objawy mogą wystąpić po spożyciu alergenu? I. Wymioty. II. Odrzucenie przeszczepu. III. Wysypka.","Reakcja po pokarmie może obejmować przewód pokarmowy i skórę.");
    q("12",108,"trio",0,"Którą historię przypiszesz do alergii kontaktowej?","W A opisano skórę pod paskiem. Decyduje miejsce kontaktu.","cases");
    q("13",108,"trio",1,"Która historia zawiera przykład kontaktu z alergenem podczas wdechu?","B opisuje wdychanie pyłków podczas spaceru.","cases");
    q("14",109,"trio",2,"W której historii alergia pokarmowa powoduje też objaw skórny?","W C pojawia się wysypka po zjedzeniu jajka. Droga kontaktu pozostaje pokarmowa.","cases");
    q("15",108,"way",2,"Którędy działa alergen z historii A?","Pasek styka się bezpośrednio ze skórą nadgarstka.","cases");
    q("16",108,"way",0,"Jaką drogą pyłek trafia do organizmu w historii B?","Pyłek jest wdychany z powietrzem.","cases");
    q("17",109,"way",1,"Jak dostał się do organizmu alergen z historii C?","Jajko zostało zjedzone. Miejsce widocznej wysypki nie zmienia drogi kontaktu.","cases");
    q("18",108,"sens",0,"Który przykład dotyczy kontaktu skóry z produktem pielęgnacyjnym?","Substancje w kosmetykach mogą działać bezpośrednio na skórę.");
    q("19",108,["Nie, znaczenie ma uczulenie na ten pyłek","Tak, pyłek jest zawsze wirusem","Tak, każdy pyłek to trucizna","Tak, każdy ma takie same przeciwciała","Nie, rośliny nie mogą uczulać","Nie, alergie wywołują tylko pokarmy"],0,"Czy każdy człowiek reaguje alergią na pyłek brzozy?","Ta sama substancja może być obojętna dla jednej osoby, a uczulać inną.");
    q("20",109,"three",5,"Co jest możliwe w przypadku alergii na mleko? I. Jest to zawsze reakcja na pyłki. II. Alergenem może być białko mleka. III. Objawy mogą dotyczyć skóry.","Białka pokarmu mogą wywoływać objawy także poza przewodem pokarmowym.");

    unit("calendar","Pylenie, testy i astma","Odczytaj przykładowy kalendarz i oceń, co naprawdę wynika z obserwacji.","108–109");
    q("01",108,"patho",0,"Co nazywamy sezonowym alergicznym nieżytem nosa związanym z pyleniem roślin?","Katar sienny może nasilać się w okresie pylenia roślin, na które ktoś jest uczulony.");
    q("02",108,"patho",1,"W jakiej przewlekłej chorobie zwężenie oskrzeli może powodować nawracającą duszność i kaszel?","W astmie stan zapalny i skurcz mięśni oskrzeli mogą ograniczać przepływ powietrza.");
    q("03",108,["Zwężenie dróg oddechowych","Zmniejszenie śledziony","Przyspieszenie przepływu limfy","Przesączanie osocza w nodze","Praca zastawek żylnych","Trawienie pokarmów"],0,"Co utrudnia przepływ powietrza w oskrzelach podczas napadu astmy?","Obrzęk błony śluzowej i skurcz mięśni oskrzeli zwężają światło dróg oddechowych.");
    q("04",108,["Lek trafia do dróg oddechowych","Lek usuwa wszystkie pyłki z okolicy","Lek zastępuje limfocyty","Lek ma trafić wyłącznie do żołądka","Lek zwiększa produkcję hemoglobiny","Lek zmienia grupę krwi"],0,"Dlaczego część leków na astmę podaje się wziewnie?","Droga wziewna pozwala dotrzeć lekowi bezpośrednio do dróg oddechowych.");
    q("05",109,"test",1,"Co pozwala zestawić powtarzające się miesiące objawów z występowaniem pyłków?","Kalendarz pylenia wskazuje okresy możliwej ekspozycji na pyłki różnych roślin.");
    q("06",109,"test",0,"Jak nazywa się opisana w podręczniku próba, w której specjalista ocenia miejscową reakcję skóry na wybrane alergeny?","W teście skórnym specjalista ocenia reakcję skóry w kontekście objawów i prób kontrolnych.");
    q("07",109,["Na bąbel i zaczerwienienie","Na liczbę erytrocytów","Na ciśnienie w tętnicy","Na objętość limfy","Na liczbę oddechów podczas snu","Na stężenie hemoglobiny"],0,"Na co specjalista zwraca uwagę przy odczycie punktowego testu skórnego?","Ocenia m.in. wielkość bąbla i reakcje kontrolne, a wynik zestawia z objawami.");
    q("08",109,["Trzeba zestawić wynik z objawami i kontaktem z alergenem","Każdy wynik oznacza astmę","Test wskazuje jedynie grupę krwi","Wynik wyklucza alergię","Test wykrywa wyłącznie wirusy","Jest to badanie krzepnięcia"],0,"Dlaczego sam dodatni test skórny nie wystarcza do rozpoznania przyczyny dolegliwości?","Uczulenie wykryte w teście nie zawsze oznacza objawy przy zwykłym kontakcie.");
    q("09",109,"months",1,"Kiedy w przykładowym kalendarzu brzoza osiąga najwyższe zaznaczone stężenie?","W wierszu brzozy wysoki poziom oznaczono w kwietniu.","pollen");
    q("10",109,"months",3,"W którym miesiącu tylko trawy mają wysokie stężenie, a pozostałe dwie rośliny nie mają zaznaczonego pylenia?","W czerwcu widać wysoki poziom traw i kreski przy brzozie oraz bylicy.","pollen");
    q("11",109,"months",5,"Który miesiąc wybrać, szukając najwyższego stężenia pyłku bylicy?","W sierpniu bylica ma oznaczenie wysokiego stężenia.","pollen");
    q("12",109,"plant",0,"W marcu zaznaczono tylko jedną roślinę. Którą?","W kolumnie marca jedyny wpis o pyłkach dotyczy brzozy.","pollen");
    q("13",109,"plant",3,"Które rośliny mają zaznaczone pylenie w maju?","Maj pokazuje końcówkę pylenia brzozy i początek pylenia traw w tym przykładzie.","pollen");
    q("14",109,"plant",4,"W lipcu są dwa wpisy o pyleniu. Których roślin dotyczą?","W lipcu pylenie zaznaczono przy trawach i bylicy.","pollen");
    q("15",109,"plant",2,"Która roślina z tabeli zaczyna pylić najpóźniej?","Pierwszy wpis dla bylicy wypada w lipcu. Pozostałe rośliny mają wcześniejsze wpisy.","pollen");
    q("16",109,"plant",1,"Która roślina pyli w przykładzie w każdym miesiącu od maja do sierpnia?","Tylko wiersz traw ma oznaczenia we wszystkich tych czterech kolumnach.","pollen");
    q("17",109,["Warto sprawdzić związek z pyłkiem brzozy","Na pewno przyczyną jest brzoza","Wyklucza to każdą alergię","Kwiecień jest szczytem pylenia bylicy","Kalendarz potwierdza astmę","Przyczyną musi być pokarm"],0,"Co można wnioskować, gdy w kilku kolejnych latach objawy powtarzają się w kwietniu?","Zbieżność terminu z pyleniem brzozy może być wskazówką. Nie rozstrzyga o rozpoznaniu.","pollen");
    q("18",108,["A, bo jego światło jest szersze","B, bo jego światło jest szersze","A, bo jego światło jest węższe","B, bo jego ściana jest cieńsza","Oba, bo mają takie samo światło","B, bo obrzęk zwiększa drożność"],0,"Który przekrój przedstawia oskrzele, przez które powietrze może płynąć swobodniej? Wybierz poprawne uzasadnienie.","Na przekroju A pozostaje większa przestrzeń dla powietrza.","air");
    q("19",108,["Obrzęk błony śluzowej i skurcz mięśni oskrzela","Rozkurcz mięśni i ustąpienie obrzęku","Zmniejszenie grubości ściany oskrzela","Poszerzenie światła oskrzela","Rozkurcz mięśni ściany oskrzela","Ustąpienie stanu zapalnego w oskrzelu"],0,"Która zmiana może powodować przejście od obrazu A do obrazu B w astmie?","W B otwór jest węższy. Skurcz mięśni oskrzela i obrzęk błony śluzowej utrudniają przepływ powietrza.","air");
    q("20",108,"three",3,"Wybierz poprawne zdania. I. Astma może mieć tło alergiczne. II. Katar sienny może przypominać przeziębienie. III. Wszystkie osoby z alergią mają astmę.","Alergia może współwystępować z astmą, ale te nazwy nie oznaczają tego samego.");

    unit("risk","Reakcja miejscowa i ogólna","Odróżnij miejsce kontaktu z alergenem od zasięgu reakcji. Rozpoznaj zagrożenie.","108–109");
    q("01",109,"patho",2,"Jak nazywa się najcięższy stan z groźnym spadkiem ciśnienia w przebiegu anafilaksji?","Wstrząs anafilaktyczny zagraża życiu. Przy podejrzeniu anafilaksji trzeba natychmiast wezwać pomoc pod 112.");
    q("02",109,"sym",3,"Który zestaw objawów po kontakcie z alergenem wskazuje na możliwe zagrożenie życia?","Obrzęk gardła i spadek ciśnienia mogą towarzyszyć anafilaksji. Dzwoń pod 112.");
    q("03",109,"sens",3,"Który alergen może dostać się do organizmu przy spotkaniu z pszczołą na łące, jeśli dojdzie do użądlenia?","U osoby uczulonej jad owada może wywołać ciężką reakcję ogólną.");
    q("04",109,["Może zamknąć drogę dla powietrza","Zmienia kolor tęczówki","Spowalnia wzrost paznokci","Zwiększa wielkość erytrocytów","Zmienia grupę krwi","Zatrzymuje przesączanie w jelicie"],0,"Dlaczego obrzęk w okolicy krtani może być szczególnie groźny?","Przez krtań musi przepływać powietrze. Szybki obrzęk może utrudnić oddychanie i wymaga pilnej pomocy.");
    q("05",109,"three",4,"Które objawy opisuje podręcznik przy wstrząsie anafilaktycznym? I. Obrzęk dróg oddechowych. II. Zwiększenie liczby kości. III. Spadek ciśnienia.","Obrzęk zaburza oddychanie, a duży spadek ciśnienia zagraża krążeniu.");
    q("06",109,["Może zaburzyć ukrwienie narządów","Zawsze poprawia wymianę gazów","Pobudza porost włosów","Zmienia budowę przeciwciał w rzęski","Przyspiesza powstawanie kości","Zwiększa pojemność płuc"],0,"Dlaczego przy wstrząsie znaczenie ma duży spadek ciśnienia?","Bez odpowiedniego przepływu krwi narządy otrzymują zbyt mało tlenu.");
    q("07",109,["Może objąć wiele części ciała","Zawsze ogranicza się do miejsca dotknięcia","Występuje tylko u dorosłych","Dotyczy wyłącznie powiek","Zawsze pozostaje w przewodzie pokarmowym","Pojawia się tylko zimą"],0,"Czym reakcja ogólna różni się od miejscowej?","Reakcja ogólna może jednocześnie zaburzyć pracę kilku układów, np. krążenia i oddechowego.");
    q("08",109,"way",3,"Którą drogą nastąpił kontakt z alergenem w sytuacji D?","W D użądlenie wprowadziło jad. Nagła duszność po nim to sygnał alarmowy.","scene");
    q("09",109,"two",3,"W których historiach kontakt z alergenem nastąpił przy jedzeniu lub wdychaniu pyłku?","B dotyczy wdychania pyłków, C spożycia pokarmu.","scene");
    q("10",109,"two",2,"Które dwie osoby miały kontakt odpowiednio z metalem i z jadem owada?","W A jest metalowy pasek, w D użądlenie przez owada.","scene");
    q("11",108,"all",0,"Jaką drogę uczulenia ilustruje zaczerwienienie dokładnie pod metalową częścią paska w A?","Miejscowy wyprysk pojawił się po styczności skóry z metalem.","scene");
    q("12",109,"three",3,"Jakie układy są bezpośrednio zagrożone w D? I. Oddechowy. II. Krwionośny. III. Szkielet kostny.","Duszność i spadek ciśnienia oznaczają zagrożenie dla oddychania oraz krążenia. Potrzebna jest natychmiastowa pomoc.","scene");
    q("13","N",["Z odpowiednimi służbami, w tym z ratownictwem medycznym","Wyłącznie ze strażą pożarną","Wyłącznie z policją","Tylko z ratownikami górskimi","Tylko z ratownikami wodnymi","Wyłącznie z pomocą drogową"],0,"Po użądleniu kolega nagle ma duszność. Z jakimi służbami pozwala się połączyć europejski numer alarmowy 112?","Operator 112 może skierować zgłoszenie do odpowiednich służb, w tym ratownictwa medycznego. Przy takiej reakcji potrzebna jest natychmiastowa pomoc.");
    q("14","N",["Po użądleniu kolega nagle ma duszność i słabnie","Kolega miał wcześniej katar sienny","W okolicy było sporo owadów","Kolega kiedyś przeszedł testy skórne","W pobliżu są osoby z alergią","Jeden z uczniów został kiedyś użądlony"],0,"Które zdanie najdokładniej opisuje dyspozytorowi, co zaszło po użądleniu w D?","Po podaniu lokalizacji powiedz, co się stało i jakie są objawy. Słuchaj poleceń dyspozytora.","scene");
    q("15","N",["Adrenalinę","Antybiotyk","Insulinę","Lek przeciwbólowy","Lek przeciwgorączkowy","Szczepionkę"],0,"Który lek zawiera autowstrzykiwacz ratunkowy przepisany na wypadek anafilaksji?","To adrenalina. Przy podejrzeniu anafilaksji trzeba niezwłocznie użyć przepisanego autowstrzykiwacza zgodnie z instrukcją i wezwać pomoc pod 112.");
    q("16","N",["Adres szkoły i konkretne wejście na boisko","Tylko nazwa dzielnicy","Jedynie kolor budynku","Wyłącznie numer sali","Sam opis pobliskiego parku","Tylko nazwisko dyrektora szkoły"],0,"Która informacja o miejscu wypadku najlepiej pomoże karetce dotrzeć do ucznia?","Podaj dokładny adres, miejsce na terenie obiektu i wskazówki dojazdu, jeśli są potrzebne.");
    q("17",108,"three",4,"Jak ograniczać kontakt ze znanym alergenem? I. Sprawdzać skład kosmetyku. II. Kierować się kolorem pudełka. III. Czytać skład jedzenia.","Skład produktu może pomóc rozpoznać znaną substancję uczulającą. Kolor opakowania o niej nie świadczy.");
    q("18",109,"pair",4,"Wskaż opis czynnika i reakcji w dobrym zestawieniu. I. Pyłek jest objawem. II. Jad może uczulać. III. Duszność to alergen. IV. Duszność może być objawem.","Alergen wyzwala reakcję, a objaw jest jej skutkiem.");
    q("19",108,"three",1,"Które zdanie poprawnie wyjaśnia różnice między osobami? I. Każde kichnięcie oznacza alergię. II. Nie każdy reaguje na ten sam alergen. III. Każda wysypka to alergia pokarmowa.","Objawy mogą mieć też inne przyczyny. Nie da się samodzielnie ustalić rozpoznania po jednym objawie.");
    q("20",109,"three",5,"Co wynika z porównania reakcji na alergeny? I. Każde uczulenie wywołuje wstrząs. II. Reakcja może być miejscowa. III. Nagła duszność po użądleniu wymaga pilnej pomocy.","Objawy różnią się nasileniem. Przy podejrzeniu anafilaksji natychmiast wezwij pomoc pod 112.");

    unit("transplant","Przeszczep i zgodność tkanek","Rozpoznaj dawcę i biorcę. Wyjaśnij, dlaczego organizm może odrzucić przeszczep.","110");
    q("01",110,"tx",0,"Jak nazywamy przeszczepienie narządu lub jego części w celu zastąpienia utraconej funkcji?","Transplantacja może przywrócić funkcję niewydolnego narządu.");
    q("02",110,"person",0,"Jak nazywamy osobę, od której pochodzi narząd?","Dawca przekazuje narząd lub tkankę.");
    q("03",110,"person",1,"Komu wszczepia się narząd w trakcie transplantacji?","Biorca otrzymuje narząd od dawcy.");
    q("04",110,"person",4,"Jaką nazwę nosi sama tkanka lub narząd przeniesiony do biorcy?","Przeszczep jest tym, co przeniesiono. Transplantacja to zabieg.");
    q("05",110,"tx",1,"Jak nazywa się przetoczenie pacjentowi krwi, w odróżnieniu od wszczepienia nerki?","Krew lub jej składniki można przetaczać podczas transfuzji.");
    q("06",110,"test",5,"Które badanie pomaga dobrać dawcę narządu do biorcy pod względem podobieństwa tkanek?","Porównuje się wybrane cechy komórek, aby zmniejszyć ryzyko odrzucenia.");
    q("07",110,"person",5,"Co na powierzchni komórek dawcy może być rozpoznane przez odporność biorcy jako obce?","Układ odpornościowy może zareagować na różniące się antygeny.");
    q("08",110,"tx",3,"Jak nazywa się sytuacja, w której układ odpornościowy biorcy atakuje przeszczepiony narząd?","Odrzucenie może uszkodzić przeszczep i zaburzyć jego działanie.");
    q("09",110,["Duże podobieństwo określonych antygenów","Ten sam wzrost","Taki sam kolor oczu","Ta sama data urodzenia","Identyczna dieta","Ta sama liczba przebytych przeziębień"],0,"Co oznacza dobra zgodność tkankowa w szkolnym modelu?","Podobieństwo odpowiednich antygenów zmniejsza ryzyko, że odporność biorcy zaatakuje narząd.");
    q("10",110,["Może dojść do reakcji przeciw przeszczepowi","Każdy przeszczep zawsze jest odrzucany","Nerka zaczyna pompować limfę","Kontrola zmienia antygeny dawcy","Przeszczep nie zawiera komórek","Nerka zamienia się w węzeł"],0,"Dlaczego nawet po dobrym doborze dawcy lekarze kontrolują pracę przeszczepionej nerki?","Zgodność zmniejsza ryzyko odrzucenia, ale nie zawsze je całkowicie usuwa.");
    q("11",110,["Zmniejszenie ryzyka odrzucenia","Wywołanie alergii","Pobudzenie ataku na narząd","Zmiana grupy krwi dawcy","Zastąpienie limfy krwią","Przeniesienie antygenów do osocza"],0,"Jaki jest cel stosowania leków ograniczających aktywność odporności po przeszczepieniu narządu?","Leki zlecone przez lekarza pomagają ograniczyć atak na komórki przeszczepu.");
    q("12",110,"quad",1,"W którym wierszu zestaw znaków jest identyczny jak u biorcy w uproszczonym modelu?","W B zgadzają się wszystkie trzy znaki. Jest to tylko model podobieństwa, nie metoda kwalifikacji.","donor");
    q("13",110,"quad",2,"W którym wierszu żaden znak w odpowiadającej mu kolumnie nie zgadza się z wzorem biorcy?","W C w każdej kolumnie widnieje inny znak niż we wzorze.","donor");
    q("14",110,"quad",0,"Gdzie zmienił się wyłącznie znak w ostatniej kolumnie w porównaniu ze wzorem?","A zachowuje dwa pierwsze znaki biorcy, ostatni jest inny.","donor");
    q("15",110,"quad",3,"W którym wierszu w porównaniu z biorcą różni się wyłącznie pierwszy znak?","W D drugi i trzeci znak są takie jak we wzorze.","donor");
    q("16",110,["Wybrane antygeny komórek","Wiek osoby","Miesiąc pylenia","Liczbę litrów krwi","Godzinę pomiaru","Rodzaje alergenów pokarmowych"],0,"Co symbolizują znaki w tej tabeli?","Każdy jest uproszczonym oznaczeniem wybranej cechy antygenowej. W rzeczywistości potrzebne są liczne badania.","donor");
    q("17",110,"three",3,"Co można przeszczepić? I. Nerkę. II. Serce. III. Pamięć z dzieciństwa.","Nerka i serce to przykłady przeszczepianych narządów.");
    q("18",110,["Jedna nerka","Całe serce","Obie nerki naraz","Oba płuca naraz","Cały mózg","Cała wątroba"],0,"Który przykład z książki pokazuje oddanie narządu przez odpowiednio zakwalifikowanego żywego dawcę?","W wybranych przypadkach można oddać jedną z dwóch nerek. Lekarze oceniają bezpieczeństwo dawcy.");
    q("19",110,["Poszukiwanie odpowiedniego dawcy","Zmianę genów biorcy","Zastąpienie badań zgodności","Całkowite usunięcie ryzyka odrzucenia","Pomiar stężenia pyłków","Zmianę krwi w szpik"],0,"Co ułatwia rejestr potencjalnych dawców szpiku?","Rejestr zwiększa szanse znalezienia osoby z odpowiednimi cechami zgodności tkankowej.");
    q("20",110,"steps",3,"Uporządkuj możliwy mechanizm odrzucenia. I. Pogorszenie pracy przeszczepu. II. Rozpoznanie obcych antygenów. III. Atak komórek odpornościowych.","Rozpoznanie obcości może uruchomić atak, który uszkadza przeszczep.");

    unit("hiv","HIV i AIDS","Rozpoznaj rolę limfocytów T, możliwe drogi zakażenia i bezpieczne kontakty.","111");
    q("01",111,"hiv",0,"Który skrót oznacza ludzki wirus niedoboru odporności?","HIV jest wirusem atakującym komórki układu odpornościowego.");
    q("02",111,"hiv",1,"Jak nazywa się zespół nabytego niedoboru odporności związany z zaawansowanym zakażeniem HIV?","AIDS może wystąpić w zaawansowanym stadium zakażenia HIV.");
    q("03",111,"hcell",0,"Które limfocyty pomagające kierować odpowiedzią odpornościową są głównym celem HIV?","HIV atakuje m.in. limfocyty T z cząsteczką CD4. Pomagają one kierować odpowiedzią odpornościową.");
    q("04",111,["Większa podatność na niektóre zakażenia","Pełna ochrona przed infekcjami","Uodpornienie na wszystkie wirusy","Całkowity brak potrzeby szczepień","Wzrost ilości tlenu transportowanego przez limfocyty","Wzmocnienie każdej reakcji obronnej"],0,"Jaki skutek może mieć osłabienie odporności przy nieleczonym zakażeniu HIV?","Gdy ubywa sprawnych limfocytów T, nawet zwykle łagodne infekcje mogą być trudne do zwalczenia. Mogą też częściej występować niektóre nowotwory.");
    q("05",111,"three",4,"Wybierz poprawne zdania. I. HIV to wirus. II. Każde zakażenie HIV oznacza już AIDS. III. Odpowiednie leczenie może zapobiec rozwojowi AIDS.","Zakażenie HIV i AIDS nie są synonimami. Skuteczne leczenie pomaga chronić odporność.");
    q("06","W",["Odpowiednie badanie w kierunku HIV","Obserwacja koloru skóry","Pomiar wzrostu","Kalendarz pylenia","Badanie grupy krwi","Pomiar tętna"],0,"Co pozwala ustalić, czy doszło do zakażenia HIV?","Służy do tego odpowiedni test wykonany we właściwym czasie. Nie da się tego rozpoznać po wyglądzie.");
    q("07",111,["Zakażenie może przebiegać bezobjawowo","Każde zakażenie zawsze daje wysypkę","Wystarczy ocenić sprawność sportową","Zakażenie widać po kolorze oczu","HIV jest alergenem sezonowym","O zakażeniu świadczy wyłącznie gorączka"],0,"Dlaczego brak objawów nie rozstrzyga o braku HIV?","Zakażenie może przez lata nie powodować zauważalnych objawów. Samopoczucie nie rozstrzyga o zakażeniu.");
    q("08",111,["Hamuje namnażanie się HIV","Niszczy każdy drobnoustrój w organizmie","Dostarcza gotowe przeciwciała matki","Pobudza reakcję alergiczną","Blokuje produkcję wszystkich limfocytów","Zawsze natychmiast usuwa wirusa z organizmu"],0,"Jak działa leczenie antyretrowirusowe?","Leki hamują namnażanie wirusa i pomagają chronić układ odpornościowy. Leczy się również zakażenia towarzyszące AIDS.");
    q("09",111,"pair",0,"Które dwa kontakty nie przenoszą HIV? I. Uścisk dłoni. II. Korzystanie ze wspólnej toalety. III. Wspólna igła z krwią zawierającą HIV. IV. Kontakt seksualny bez zabezpieczenia z możliwością przeniesienia wirusa.","Ani uścisk dłoni, ani korzystanie ze wspólnej toalety nie przenoszą HIV.");
    q("10",111,"three",4,"Które płyny mogą przenosić HIV? I. Krew. II. Pot. III. Mleko osoby z HIV.","Do przeniesienia potrzebne są odpowiednie warunki kontaktu. Pot nie jest drogą transmisji HIV.");
    q("11",111,"three",5,"Wskaż możliwe drogi zakażenia HIV. I. Ukąszenie przez komara. II. Kontakt z zakażoną krwią przez wspólną igłę. III. Przeniesienie wirusa z matki na dziecko.","HIV może przenieść się z matki na dziecko podczas ciąży, porodu lub karmienia piersią. Może też przenieść się przez krew. Komary nie przenoszą HIV.");
    q("12",111,"two",1,"Które sytuacje szkolne z tabeli są bezpieczne pod względem HIV?","A i C to posiłek i wspólna nauka. Nie przenoszą HIV.","school");
    q("13",111,"two",4,"Które sytuacje w tabeli opisują możliwą drogę przeniesienia HIV?","W B chodzi o kontakt z zakażoną krwią przez igłę. D dotyczy przekazania wirusa z matki na dziecko. Leczenie może temu zapobiegać.","school");
    q("14",111,["Nie ma powodu wykluczać kolegi ze wspólnej nauki","HIV rozprzestrzenia się przez powietrze","Wspólna ławka przenosi wirusa","Trzeba oddzielać książki uczniów","Wspólna nauka zastępuje test","HIV to reakcja na pokarm"],0,"Jaki wniosek najlepiej uzasadniają sytuacje A i C?","Wspólna nauka i posiłki są bezpieczne. Osoba żyjąca z HIV może uczestniczyć w zwykłych zajęciach.","school");
    q("15",111,"three",3,"Co pomaga zapobiegać zakażeniom HIV? I. Używanie sterylnego sprzętu do zastrzyków. II. Stosowanie prezerwatyw. III. Unikanie wspólnych lekcji.","Zapobieganie dotyczy rzeczywistych dróg transmisji. Zwykła obecność w tej samej klasie jest bezpieczna.");
    q("16",111,"three",4,"Które zdania są prawdziwe? I. HIV nie przenosi się przez wspólne sztućce. II. Można się nim zakazić przez kaszel lub kichanie. III. Pocałunek w policzek nie przenosi HIV.","HIV nie rozprzestrzenia się drogą kropelkową ani przez codzienne kontakty społeczne.");
    q("17",111,"steps",4,"Uporządkuj możliwy przebieg bez leczenia. I. Stopniowe osłabianie obrony. II. Rozwój AIDS. III. Zakażenie HIV.","Nieleczone zakażenie może stopniowo uszkadzać odporność i doprowadzić do AIDS. Skuteczna terapia może temu zapobiec.");
    q("18",111,"three",1,"Które zdanie wyjaśnia, dlaczego organizm z zaawansowanym zakażeniem HIV może coraz gorzej bronić się przed infekcjami? I. HIV niszczy głównie płytki krwi. II. HIV uszkadza część limfocytów T. III. HIV zatrzymuje przepływ chłonki.","Uszkodzenie limfocytów T CD4 zakłóca współpracę komórek odpornościowych. To osłabia reakcję na różne czynniki chorobotwórcze.");
    q("19",111,["Wyjaśnię, że można uczyć się razem i należy uszanować prywatność","Zaproponuję osobną salę","Poproszę o pokazanie wyników całej klasie","Odmówię wspólnego projektu","Oznaczę przybory tej osoby","Rozpowszechnię jej dane medyczne"],0,"Jak zareagujesz na pomysł odsunięcia ucznia z HIV od zajęć z powodu obawy przed wspólną nauką?","Bezpieczne codzienne kontakty nie uzasadniają wykluczenia. Informacje zdrowotne są prywatne.");
    q("20",111,"three",5,"Jak poprawić zdanie „HIV i AIDS są nazwami tego samego wirusa”? I. Obie nazwy to wirusy. II. HIV jest wirusem. III. AIDS to zespół chorobowy.","HIV jest przyczyną zakażenia. AIDS oznacza jego najbardziej zaawansowane stadium.");
    finish();
  }
})();

// Każda runda działowa obejmuje wszystkie tematy. Nie kopiujemy wyników między zestawami.
(() => {
  const skip=new Set([
    'heart-cycle-missing','heart-cycle-both','heart-cycle-diff','heart-cycle-ten','heart-cycle-minute',
    'heart-cycle-vent-time','heart-pulse-subtract','heart-lab-twice','heart-lab-reverse',
    'heart-lab-table','heart-lab-increase','heart-lab-litres','heart-lab-total'
  ]);
  const parts=window.QUIZ_MODULES.filter(m=>m.subjectId==='biology'&&!m.isAggregate&&m.grade===7);
  const items=parts.flatMap(m=>m.questions.filter(q=>!skip.has(q.id)).map(q=>({...q,sourceId:m.id,section:m.topicId})));
  window.QUIZ_MODULES.push({
    id:'bio4-review',subjectId:'biology',grade:7,topicId:'biology-review',subject:'Biologia · wszystkie tematy',
    title:'Sprawdzian działowy',kind:'text',isAggregate:true,
    description:'W każdej rundzie wracasz do wszystkich siedmiu tematów. Zacznij od 7 pytań. W długiej rundzie dostaniesz po jednym z każdej części każdego tematu.',
    questions:items
  });
})();
