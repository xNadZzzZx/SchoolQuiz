/* Klasa 7, rozdział IV, temat 1, s. 85–87. Identyfikatory są częścią historii graczy. */
(() => {
  'use strict';
  const parts=[];
  let part;
  function unit(id,title,description,sourcePages) {
    part={id:'blood-'+id,grade:7,subjectId:'biology',topicId:'biology-blood',
      subject:'Biologia · układ krążenia',title,description,sourcePages,kind:'text',questions:[]};
    parts.push(part);
  }
  function ask(key,sourcePage,prompt,name,wrong,explanation,bloodFigure,context) {
    const id=part.id+'-'+key;
    const wrongOptions=typeof wrong==='string'?wrong.split('|'):wrong.filter(x=>x!==name);
    if(wrongOptions.length<5||new Set([name,...wrongOptions]).size!==wrongOptions.length+1)throw Error(id);
    part.questions.push({id,sourcePage,kind:'text',category:part.title,prompt,name,wrongOptions,explanation,bloodFigure,context});
  }

  const plasma='Osocze',red='Erytrocyty',white='Leukocyty',plates='Płytki krwi';
  const partsOfBlood=[red,white,plates,plasma,'Fibryna','Hemoglobina','Fibrynogen'];
  const proteins=['Hemoglobina','Fibrynogen','Fibryna','Przeciwciała','Kolagen','Keratyna'];
  const functions=['Wiązanie tlenu w erytrocytach','Zwalczanie drobnoustrojów','Rozpoczynanie krzepnięcia','Wytwarzanie hormonów tarczycy','Trawienie pokarmu w jelicie','Wytwarzanie impulsów nerwowych'];
  const organ=['Czerwony szpik kostny','Śledziona','Serce','Płuco','Trzustka','Żołądek'];
  const order=['A → B → C','A → C → B','B → A → C','B → C → A','C → A → B','C → B → A'];

  unit('plasma','Krew i osocze','Co krew dostarcza komórkom, co odbiera i jak pomaga utrzymać stałą temperaturę?','85');
  ask('kind',85,'Do jakiego rodzaju tkanek zaliczamy krew?','Do tkanki łącznej','Do tkanki nabłonkowej|Do tkanki nerwowej|Do tkanki mięśniowej gładkiej|Do tkanki mięśniowej szkieletowej|Do tkanki mięśniowej serca','Krew to tkanka łączna o płynnej substancji międzykomórkowej. Tą substancją jest osocze.');
  ask('pieces',85,'Która para obejmuje cały skład krwi?','Osocze i elementy morfotyczne','Woda i erytrocyty|Osocze i leukocyty|Erytrocyty i płytki|Krwinki białe i czerwone|Woda i rozpuszczone sole','Elementy morfotyczne to krwinki czerwone, krwinki białe i płytki. Wszystkie są zawieszone w osoczu.');
  ask('solution',85,'Jak nazywa się płynna substancja międzykomórkowa krwi?',plasma,partsOfBlood,'Osocze stanowi płynne środowisko krwinek i płytek krwi.');
  ask('water',85,'Czego w osoczu jest najwięcej?','Wody','Białek|Soli mineralnych|Glukozy|Hormonów|Dwutlenku węgla','Głównym składnikiem osocza jest woda. W niej rozpuszczają się liczne związki.');
  ask('formed',85,'Który zestaw zawiera wszystkie trzy rodzaje elementów morfotycznych?','Erytrocyty, leukocyty i płytki','Erytrocyty, woda i płytki|Leukocyty, osocze i płytki|Erytrocyty, leukocyty i osocze|Białka, sole i hormony|Leukocyty, hemoglobina i woda','Do elementów morfotycznych należą dwa rodzaje krwinek oraz płytki krwi. Osocze jest osobną częścią.');
  ask('delivery',85,'Jaką parę substancji krew dostarcza pracującym mięśniom, aby mogły uzyskiwać energię?','Tlen i glukozę','Tlen i mocznik|Dwutlenek węgla i mocznik|Glukozę i mocznik|Dwutlenek węgla i tlen|Fibrynę i mocznik','W oddychaniu tlenowym komórki wykorzystują m.in. glukozę i tlen. Obie substancje docierają do nich z krwią.');
  ask('gas',85,'Który gaz krew odbiera z pracujących komórek i przenosi w kierunku płuc?','Dwutlenek węgla','Tlen|Azot|Wodór|Hel|Ozon','W komórkach w czasie oddychania powstaje dwutlenek węgla. Krew przenosi go do płuc.');
  ask('regulators',85,'Jak nazywamy substancje wydzielane przez gruczoły dokrewne, które z krwią docierają do innych narządów?','Hormony','Erytrocyty|Płytki krwi|Przeciwciała|Włókna fibryny|Antygeny grup krwi','Hormony to chemiczne sygnały, które regulują pracę narządów. W ich transporcie uczestniczy osocze.');
  ask('cargo',85,'Którą parę substancji osocze przenosi w postaci rozpuszczonej?','Glukozę i sole mineralne','Płytki i erytrocyty|Krwinki i hemoglobinę z ich wnętrza|Leukocyty i płytki|Erytrocyty i leukocyty|Płytki i włókna fibryny','Glukoza i sole mineralne są rozpuszczone. Krwinki i płytki są w osoczu zawieszone.');
  ask('balance',85,'Ilość których dwóch składników pomaga regulować krew według podręcznika?','Wody i soli mineralnych','Śliny i włókien fibryny|Szkliwa i zębiny|Wody i szkliwa|Soli i zębiny|Hemoglobiny i włókien fibryny','Krew pomaga utrzymać odpowiednią ilość wody i soli mineralnych w organizmie.');
  ask('warmth',85,'Krew przenosi ciepło z pracujących mięśni do skóry. Czemu to służy?','Regulacji temperatury ciała','Wytwarzaniu krwinek|Tworzeniu skrzepu|Ustalaniu grupy krwi|Niszczeniu starych erytrocytów|Wiązaniu tlenu przez hemoglobinę','Rozprowadzanie i oddawanie ciepła pomaga utrzymać właściwą temperaturę ciała.');
  ask('defence',85,'Która sytuacja pokazuje funkcję obronną krwi?','Krwinka biała niszczy bakterię','Krew dostarcza glukozę|Osocze transportuje hormon|Krew rozprowadza ciepło|Erytrocyt przenosi tlen|Krew odbiera dwutlenek węgla','Przykładem obrony organizmu jest zwalczanie drobnoustrojów chorobotwórczych przez leukocyty.');
  ask('volume',85,'Co oznacza większa część X na schemacie z podręcznika?',plasma,partsOfBlood,'Osocze zajmuje na schemacie ok. 54% objętości. Pozostałe ok. 46% to elementy morfotyczne.','volume');
  ask('portion',85,'Który podpis najlepiej pasuje do całego pola Y?','Wszystkie elementy morfotyczne','Tylko krwinki czerwone|Tylko płytki|Tylko krwinki białe|Woda w osoczu|Samo osocze','W polu Y mieszczą się wspólnie krwinki czerwone, krwinki białe i płytki krwi.','volume');
  ask('bulk',85,'Które elementy zajmują największą część pola Y?',red,partsOfBlood,'Zdecydowaną większość objętości wszystkich elementów morfotycznych zajmują krwinki czerwone.','volume');
  ask('quantity',85,'Ile krwi krąży w naczyniach dorosłego człowieka według przykładu z podręcznika?','Około 5 litrów','Około 50 mililitrów|Około pół litra|Około 1 litra|Około 15 litrów|Około 50 litrów','Zapamiętaj orientacyjną objętość około 5 litrów. Rzeczywista ilość zależy m.in. od wielkości ciała.');
  ask('error',85,'Które zdanie trzeba poprawić?','Osocze jest rodzajem krwinki','Krew przenosi tlen|Krew pomaga rozprowadzać ciepło|Osocze zawiera wodę|Krew odbiera zbędne produkty przemiany materii|Krew przenosi hormony','Osocze to płynna część krwi. Są w nim zawieszone m.in. krwinki.');
  ask('liquid',85,'Z próbki krwi usunięto krwinki i płytki, nie dopuszczając do krzepnięcia. Co pozostało?',plasma,partsOfBlood,'Po oddzieleniu wszystkich elementów morfotycznych od krwi, która nie skrzepła, pozostaje osocze.');
  ask('routes',85,'Które kierunki transportu są prawidłowe dla komórek mięśni?','Tlen do komórek, CO₂ z komórek','Tlen z komórek, CO₂ do komórek|Tlen i CO₂ tylko do komórek|Tlen i glukoza z komórek|CO₂ i mocznik tylko do komórek|Glukoza z komórek, CO₂ do komórek','Mięśnie zużywają tlen i wytwarzają CO₂. Krew uzupełnia zapas tlenu i odbiera CO₂.');
  ask('compare',85,'Jak najlepiej poprawić zdanie „Osocze to czysta woda”?','W wodzie osocza są rozpuszczone różne substancje','Osocze składa się wyłącznie z soli|Osocze zawiera tylko krwinki białe|Osocze to stała część krwi|Osocze jest barwnikiem czerwonych krwinek|Osocze tworzą tylko białka','Osocze zawiera głównie wodę, ale też np. białka, sole mineralne i składniki odżywcze.');


  unit('cells','Krwinki i płytki','Rozpoznaj je na rysunku. Połącz budowę z funkcją i prześledź losy erytrocytu.','85–86');
  ask('red',85,'Jaką nazwę noszą czerwone krwinki oznaczone cyfrą 1?',red,partsOfBlood,'Erytrocyty mają postać spłaszczonych krążków. Ich czerwony kolor pochodzi od hemoglobiny.','cells');
  ask('white',86,'Jak nazywa się grupa krwinek, do której należy komórka z jądrem pod numerem 2?',white,partsOfBlood,'Leukocyty to krwinki białe. W ich wnętrzu widać jądro komórkowe.','cells');
  ask('small',86,'Które elementy krwi przedstawiono pod numerem 3?',plates,partsOfBlood,'Najmniejsze z przedstawionych elementów to płytki krwi. Uczestniczą w krzepnięciu.','cells');
  ask('many',85,'Które komórki są najliczniejsze we krwi człowieka?',red,partsOfBlood,'Erytrocyty liczy się w milionach w jednym milimetrze sześciennym krwi, a leukocyty w tysiącach.');
  ask('origin',85,'Które miejsce jest odpowiedzialne za powstawanie nowych erytrocytów?','Czerwony szpik kostny',organ,'Nowe czerwone krwinki powstają w czerwonym szpiku kostnym i zastępują zużyte.');
  ask('life',85,'Jak długo żyje przeciętnie erytrocyt człowieka?','Około 4 miesięcy','Około 4 minut|Około 4 godzin|Około 4 dni|Około 4 tygodni|Około 4 lat','Erytrocyt krąży we krwi około czterech miesięcy. Potem ulega rozkładowi.');
  ask('breakdown',85,'Które dwa narządy rozkładają zużyte krwinki czerwone?','Śledziona i wątroba','Serce i płuca|Płuca i żołądek|Trzustka i tarczyca|Serce i nerki|Żołądek i jelito cienkie','W śledzionie i wątrobie usuwane są stare erytrocyty. Nowe powstają w szpiku.');
  ask('pigment',85,'Które białko nadaje krwinkom czerwonym barwę i wiąże tlen?','Hemoglobina',proteins,'Hemoglobina to czerwony barwnik białkowy wewnątrz erytrocytów.');
  ask('red-role',85,'Która czynność jest możliwa dzięki hemoglobinie?',functions[0],functions,'Hemoglobina wiąże tlen w płucach i może oddać go w tkankach.');
  ask('appearance',85,'Który opis pasuje do dojrzałego erytrocytu człowieka?','Spłaszczony krążek bez jądra','Duża komórka z jądrem|Nieregularny fragment tworzący czop płytkowy|Rozpuszczone białko osocza|Długie włókno tworzące sieć|Spłaszczony krążek z dużym jądrem','Dojrzałe ludzkie erytrocyty mają kształt krążków i nie zawierają jądra.');
  ask('compare',86,'Który opis trafnie porównuje zdrowe, dojrzałe krwinki człowieka?','Leukocyt ma jądro, erytrocyt go nie ma','Oba rodzaje mają jądro|Tylko erytrocyt ma jądro|Oba rodzaje są bezjądrowe|Tylko leukocyt zawiera hemoglobinę|Erytrocyt pochłania bakterie, a leukocyt wiąże tlen','Obecność jądra odróżnia krwinki białe od dojrzałych krwinek czerwonych.');
  ask('shared',86,'Co łączy płytki krwi i dojrzałe erytrocyty człowieka?','Brak jądra komórkowego','Obecność hemoglobiny|Pochłanianie bakterii|Wytwarzanie przeciwciał|Obecność dużego jądra|Tworzenie włókien fibryny z hemoglobiny','Oba te elementy nie mają jądra. Pełnią jednak inne funkcje.');
  ask('move',86,'Które elementy morfotyczne mogą aktywnie przemieszczać się w kierunku drobnoustrojów?',white,partsOfBlood,'Leukocyty potrafią poruszać się samodzielnie. Pomaga im to docierać do miejsc zakażenia.');
  ask('lab-k',85,'Który składnik kryje się pod literą K?',red,partsOfBlood,'Liczne krążki bez jądra to erytrocyty. W ich wnętrzu znajduje się hemoglobina.','lab');
  ask('lab-l',86,'Z jakim zadaniem najsilniej wiąże się budowa obiektu L?',functions[1],functions,'L to leukocyt. Potrafi zmieniać kształt i może uczestniczyć w obronie organizmu.','lab');
  ask('lab-m',86,'Które zadanie jest typowe dla elementów opisanych literą M?',functions[2],functions,'M to drobne płytki krwi. Przylegają do uszkodzonej ściany naczynia.','lab');
  ask('nucleus',86,'W których obiektach z tabeli nie ma jądra?','K i M','K i L|L i M|Tylko L|Tylko M|K, L i M','K to erytrocyty, M to płytki. Spośród trzech obiektów tylko L ma jądro.','lab');
  ask('missing',85,'Co byłoby bezpośrednio utrudnione, gdyby w erytrocytach zabrakło hemoglobiny?','Transport tlenu do komórek','Wytwarzanie przeciwciał|Przyleganie płytek do rany|Przenoszenie soli przez osocze|Powstawanie włókien z fibrynogenu|Rozpuszczanie glukozy w wodzie','Mniejsza ilość hemoglobiny oznacza mniejszą zdolność krwi do przenoszenia tlenu.');
  ask('pair',86,'Które dwie nazwy oznaczają to samo?','Leukocyty i krwinki białe','Erytrocyty i krwinki białe|Leukocyty i płytki krwi|Erytrocyty i hemoglobina|Osocze i płytki krwi|Krwinki czerwone i leukocyty','Leukocyty to inaczej białe krwinki. Erytrocyty są krwinkami czerwonymi.');
  ask('compare-pic',86,'Które numery na schemacie oznaczają kolejno transport tlenu, krzepnięcie i obronę przed bakteriami?','1 → 3 → 2',order.map(s=>s.replace(/A/g,'1').replace(/B/g,'2').replace(/C/g,'3')),'Tlen przenosi 1 (erytrocyt). W krzepnięciu uczestniczą 3 (płytki). Obronie służy 2 (leukocyt).','cells');

  unit('clot','Obrona i krzepnięcie','Co dzieje się po skaleczeniu? Uporządkuj etapy i wyjaśnij działanie białek osocza.','86');
  ask('infection',86,'Które komórki mogą pochłonąć bakterię i ją strawić?',white,partsOfBlood,'Niektóre leukocyty otaczają drobnoustrój, pochłaniają go, a następnie trawią.');
  ask('defence',86,'Które białka wytwarzane przez część leukocytów pomagają rozpoznawać czynniki chorobotwórcze?','Przeciwciała',proteins,'Przeciwciała rozpoznają określone antygeny. Dzięki temu uczestniczą w obronie organizmu.');
  ask('makers',86,'Uczeń przypisał wszystkim leukocytom dokładnie to samo zadanie. Jak poprawić jego notatkę?','Różne leukocyty pomagają w obronie na różne sposoby','Każdy leukocyt wyłącznie trawi bakterie|Wszystkie produkują tylko przeciwciała|Każdy leukocyt rozprowadza tlen|Każdy zmienia się w płytkę przy zranieniu|Wszystkie leukocyty tworzą włókna fibryny','Pochłanianie bakterii i wytwarzanie przeciwciał to przykłady zadań różnych komórek układu odpornościowego.');
  ask('different',86,'Która para procesów służy bezpośrednio zwalczaniu drobnoustrojów?','Pochłanianie bakterii i produkcja przeciwciał','Transport tlenu i produkcja fibryny|Zlepianie płytek i transport hormonów|Wiązanie tlenu i produkcja hemoglobiny|Transport soli i tworzenie skrzepu|Budowa ściany naczynia i transport glukozy','Jedne leukocyty mogą trawić bakterie, a inne wytwarzać przeciwciała. Oba działania służą obronie.');
  ask('first',86,'Które elementy morfotyczne jako pierwsze przywierają do uszkodzonego miejsca i rozpoczynają krzepnięcie?',plates,partsOfBlood,'Płytki przylegają do brzegów uszkodzenia i do siebie. To początek tworzenia czopu.');
  ask('stick',86,'Co w pierwszym etapie robią płytki krwi po uszkodzeniu naczynia?','Przyklejają się do uszkodzonego miejsca','Transportują tlen do płuc|Zmieniają się w leukocyty|Wytwarzają hemoglobinę|Rozpuszczają powstający skrzep|Pochłaniają wszystkie erytrocyty','Przyleganie płytek pomaga zmniejszyć otwór, którym wypływa krew.');
  ask('precursor',86,'Jak nazywa się rozpuszczone w osoczu białko, z którego powstaje fibryna?','Fibrynogen',proteins,'Przed krzepnięciem w osoczu znajduje się rozpuszczalny fibrynogen.');
  ask('result',86,'Jakie białko tworzy włókna sieci widocznej w części A?','Fibryna',proteins,'Włókna fibryny tworzą sieć. Zatrzymuje ona elementy krwi w miejscu uszkodzenia.','clot');
  ask('change',86,'Która przemiana zachodzi podczas krzepnięcia krwi?','Fibrynogen → fibryna','Fibryna → fibrynogen|Hemoglobina → fibryna|Fibrynogen → przeciwciała|Leukocyt → płytka krwi|Erytrocyt → hemoglobina','Rozpuszczalny fibrynogen zmienia się w fibrynę budującą sieć włókien.');
  ask('order',86,'W jakiej kolejności zachodzą przedstawione etapy krzepnięcia?','C → A → B',order,'Najpierw płytki przylegają do uszkodzenia (C). Tworzy się sieć (A), która wzmacnia skrzep (B).','clot');
  ask('middle',86,'Co dzieje się z krwinkami na rysunku A?','Zatrzymują się w sieci włókien','Zamieniają się w fibrynę|Wszystkie rozpadają się w osoczu|Zaczynają produkować przeciwciała|Przekształcają się w płytki|Przenoszą włókna do wątroby','Sieć z fibryny zatrzymuje krwinki, dzięki czemu powstaje zwarty skrzep.','clot');
  ask('end',86,'Co powstało w miejscu uszkodzenia na rysunku B?','Skrzep','Osocze|Antygen|Nowy leukocyt|Przeciwciało|Pojedynczy erytrocyt','Skrzep wypełnia ubytek w ścianie naczynia i ogranicza krwawienie.','clot');
  ask('purpose',86,'W jaki sposób skrzep ułatwia gojenie rany?','Uszczelnia uszkodzenie i ogranicza utratę krwi','Zmienia grupę krwi|Zwiększa ubytek w ścianie naczynia|Zatrzymuje wytwarzanie wszystkich płytek|Ułatwia dalszy wypływ osocza z rany|Zastępuje szpik przy tworzeniu krwinek','Skrzep działa jak tymczasowe zamknięcie rany. Umożliwia naprawę uszkodzonego miejsca.');
  ask('loss',86,'Co stałoby się trudniejsze, gdyby w osoczu zabrakło fibrynogenu?','Utworzenie sieci zatrzymującej krwinki','Wytworzenie antygenów A|Transport tlenu wewnątrz erytrocytów|Pochłonięcie bakterii przez leukocyt|Zachowanie jądra krwinki białej|Transport hormonów z krwią','Bez fibrynogenu brakuje materiału do utworzenia włókien fibryny.');
  ask('plug',86,'Czego można się spodziewać, gdy płytki źle przylegają do uszkodzonego naczynia?','Krwawienie może trwać dłużej','Hemoglobina zmieni się w przeciwciało|Erytrocyty zyskają jądra|Zniknie czynnik Rh|Osocze przestanie zawierać sole|Leukocyty zmienią grupę krwi','Płytkom trudniej wtedy zamknąć uszkodzenie i zapoczątkować skuteczne krzepnięcie.');
  ask('before',86,'Uczeń napisał „Płytki zamieniają się w fibrynę”. Która poprawka jest trafna?','Płytki uruchamiają reakcje, a fibryna powstaje z fibrynogenu','Płytki zamieniają się w fibrynogen|Fibryna powstaje bezpośrednio z erytrocytów|W fibrynę zmieniają się leukocyty|Płytki zastępują fibrynę i żadne włókna nie powstają|Płytki zmieniają się w przeciwciała','Płytki i fibryna współpracują w krzepnięciu. Materiałem do budowy włókien jest białko osocza.');
  ask('jobs',86,'Które przyporządkowanie jest poprawne?','Płytki – przyleganie do brzegów rany','Krwinki czerwone – produkcja przeciwciał|Przeciwciała – budowa włókien skrzepu|Fibryna – pochłanianie drobnoustrojów|Osocze – trawienie bakterii wewnątrz komórki|Hemoglobina – tworzenie czopu płytkowego','Płytki tworzą wstępne zamknięcie uszkodzonego miejsca. Włókna fibryny je wzmacniają.');
  ask('stages',86,'Która para pokazuje kolejno początek i koniec procesu na schemacie?','C i B','C i A|A i B|B i C|B i A|A i C','Na początku widać płytki przy brzegach rany. Na końcu zwarty skrzep wypełnia ubytek.','clot');
  ask('both',86,'Które składniki współdziałają w tworzeniu skrzepu?','Płytki i fibrynogen z osocza','Hemoglobina i antygen A|Leukocyty i przeciwciała anty-B|Hemoglobina i tlen|Woda i hormon wzrostu|Antygen D i przeciwciała anty-A','Płytki zamykają uszkodzenie, a fibrynogen dostarcza materiału do budowy sieci fibryny.');
  ask('separate',86,'Które zdarzenie po skaleczeniu jest przykładem obrony przed zakażeniem?','Leukocyt pochłania bakterię','Płytki przylegają do rany|Fibrynogen przechodzi w fibrynę|Włókna tworzą sieć|Krwinki zostają w sieci|Płytki łączą się ze sobą','Pochłanianie bakterii bezpośrednio usuwa drobnoustroje. Pozostałe zdarzenia opisują krzepnięcie.');


  unit('groups','Grupy krwi AB0 i Rh','Rozpoznaj antygeny na krwince, określ grupę krwi i przewiduj, jakie przeciwciała są w osoczu.','86–87');
  ask('system',86,'Który zestaw zawiera dokładnie cztery grupy układu AB0?','A, B, AB, 0','A, B, C, 0|A, B, Rh+, Rh−|A, B, D, 0|AB, 0, Rh+, Rh−|A, B, AB, D','Grupy A, B, AB oraz 0 wyróżnia się na podstawie obecności lub braku antygenów A i B.');
  ask('where',86,'Gdzie szukamy antygenów A i B, kiedy określamy grupę krwi?','Na powierzchni erytrocytów','W jądrze erytrocytu|Wewnątrz hemoglobiny|Na włóknach fibryny|W jądrze płytki|W osoczu jako wolnych przeciwciał','O grupie AB0 decydują znaczniki na błonie czerwonych krwinek.');
  ask('anti',87,'Gdzie w próbce krwi szukamy przeciwciał anty-A i anty-B?','W osoczu','W jądrze krwinki czerwonej|W hemoglobinie|Na włóknach fibryny|W jądrze płytki|Wewnątrz krwinki czerwonej','Antygenów grupowych szukamy na erytrocytach. Przeciwciała, które mogą je rozpoznawać, są w osoczu.');
  ask('rh',86,'Co oznacza plus w zapisie „A Rh+”?','Na erytrocytach jest antygen D','W osoczu jest dodatkowy antygen A|We krwi brakuje antygenu D|W osoczu zawsze są przeciwciała anty-D|Erytrocyty mają jądro|Na erytrocytach są antygeny A i B','Rh+ oznacza obecność antygenu D na powierzchni erytrocytów. Litera A dotyczy osobno układu AB0.');
  const groups=[
    ['A','tylko A','tylko anty-B'],
    ['B','tylko B','tylko anty-A'],
    ['AB','A i B','brak obu'],
    ['0','brak obu','anty-A i anty-B']
  ];
  const types=groups.flatMap(([g])=>[g+' Rh+',g+' Rh−']);
  const antibodyOptions=['Tylko anty-A','Tylko anty-B','Anty-A i anty-B','Brak obu','Nie można tego określić bez Rh','Nie można tego ustalić bez liczby płytek'];
  const up=s=>s[0].toUpperCase()+s.slice(1);
  const prompts=[
    'Odczytaj grupę krwi i znak Rh z rysunku.',
    'Która etykieta pasuje do próbki przedstawionej na schemacie?',
    'Przyjrzyj się kształtom. Jaki zapis odpowiada tym antygenom?',
    'Jak wpiszesz wynik AB0 i Rh na karcie tej próbki?',
    'Rozpoznaj grupę na podstawie zestawu znaczników na krwince.',
    'Którą grupę ma osoba, której erytrocyt przedstawiono?',
    'Jaki pełny symbol grupy krwi odpowiada temu rysunkowi?',
    'Uwzględnij obecność i brak znaczników. Jaką grupę ma ta krwinka?'
  ];
  for(const [i,[g,markers,anti]] of groups.entries()){
    const reason=`Grupa ${g}. Antygeny układu AB0 na krwince – ${markers}. Przeciwciała układu AB0 w osoczu – ${anti}.`;
    ask('anti-'+g,87,`Jakie przeciwciała z pary anty-A i anty-B występują w osoczu osoby z grupą ${g}?`,up(anti),antibodyOptions,reason);
    for(const [j,sign] of ['plus','minus'].entries()){
      const idx=2*i+j;
      ask('type-'+g+'-'+sign,86,prompts[idx],types[idx],types,
        reason+(j===0?' Kwadrat oznacza obecność D, więc Rh+.':' Nie ma kwadratu, więc brakuje antygenu D i zapisujemy Rh−.'),`group-${g}-${sign}`);
    }
  }
  ask('error',87,'Co jest błędne w zdaniu „Osoba z grupą AB nie ma żadnych przeciwciał”?','Brak anty-A i anty-B nie wyklucza innych przeciwciał','W grupie AB są oba przeciwciała AB0|W grupie AB jest tylko anty-A|W grupie AB jest tylko anty-B|Każda osoba z grupą AB ma anty-D|W grupie AB nie ma osocza','Tabela dotyczy wyłącznie przeciwciał anty-A i anty-B. Organizm wytwarza też inne przeciwciała.');
  ask('zero',86,'Co można wywnioskować z samego zapisu „grupa 0”?','Brakuje A i B, a Rh trzeba ustalić osobno','Na pewno występuje D|Na pewno brakuje D|Na pewno występuje A|Na pewno występują A i B|Nie ma żadnych antygenów ani przeciwciał','Możliwe są 0 Rh+ i 0 Rh−. Cyfra 0 informuje o braku antygenów A i B.');
  ask('flip',87,'W osoczu wykryto anty-A, ale nie anty-B. Na krwinkach nie ma antygenu D. Jaką grupę krwi opisano?','B Rh−',types,'Anty-A bez anty-B wskazuje na grupę B. Brak antygenu D oznacza Rh−.');
  ask('match',87,'Który opis jest wewnętrznie zgodny w szkolnym modelu AB0?','Grupa A – antygen A i przeciwciała anty-B','Grupa B – antygen B i przeciwciała anty-B|Grupa AB – tylko antygen A|Grupa 0 – brak anty-A i anty-B|Grupa A – antygen B i przeciwciała anty-A|Grupa B – antygeny A i B','Przeciwciała anty-B rozpoznają antygen B. Przy grupie A na krwince jest tylko antygen A spośród tych dwóch.');

  unit('donation','Transfuzja i konflikt Rh','Wyjaśnij znaczenie krwiodawstwa. Rozróżnij niezgodność Rh i działanie przeciwciał matki.','87');
  const processes=['Transfuzja','Krzepnięcie','Rozkład erytrocytów','Wytwarzanie krwinek','Zlepianie erytrocytów','Konflikt serologiczny'];
  ask('name',87,'Jak nazywa się przetoczenie krwi lub jej składników od dawcy do biorcy?','Transfuzja',processes,'Transfuzja pomaga zastąpić potrzebne składniki krwi. Można przetoczyć np. same krwinki czerwone.');
  ask('roles',87,'Po badaniach krew oddaną przez Jana przetoczono Ewie. Jakie są ich role?','Jan to dawca, Ewa to biorca','Jan to biorca, Ewa to dawca|Oboje są dawcami|Oboje są biorcami|Tylko Jan jest biorcą|Ewa to dawca, Jan to pracownik banku krwi','Dawca oddaje krew, a biorca otrzymuje jej potrzebne składniki.');
  ask('honor',87,'Kogo nazywamy honorowym dawcą krwi?','Osobę dobrowolnie i bezpłatnie oddającą krew','Każdą osobę z grupą 0|Każdego biorcę krwi|Wyłącznie osobę z grupą Rh+|Każdego pracownika banku krwi|Osobę, która tylko oznaczyła swoją grupę','O tym określeniu decyduje oddawanie krwi dla innych. Dawcy mogą mieć różne grupy krwi.');
  ask('bank',87,'Dlaczego banki krwi tworzą zapasy różnych grup krwi?','Aby szybko udostępnić potrzebne, zgodne składniki','Aby zmieniać grupę krwi dawców|Aby gromadzić wyłącznie krew Rh+|Aby zbędne było sprawdzanie zgodności|Aby połączyć wszystkie grupy w jednym pojemniku|Aby usunąć wszystkie antygeny z krwinek','W nagłej sytuacji, np. po wypadku, liczy się możliwość szybkiego uzyskania odpowiednich składników.');
  ask('amount',87,'Jaką objętość krwi pełnej podano w podręczniku jako przykład jednej donacji?','450 ml','45 ml|90 ml|150 ml|900 ml|5 l','W podręcznikowym przykładzie jednorazowa donacja krwi pełnej wynosi 450 ml.');
  ask('compat',87,'Które dwa oznaczenia grupowe omawiane w tym temacie sprawdza się przed przetoczeniem erytrocytów?','AB0 i Rh','AB0 i czas życia krwinki|Rh i temperatura ciała|Stężenie soli i grupa AB0|Tętno i Rh|Tętno i ciśnienie krwi','Przed przetoczeniem sprawdza się m.in. zgodność AB0 i Rh. Samo poznanie jednej litery grupy nie wystarcza.');
  ask('clump',87,'Co może się stać, gdy przeciwciała biorcy rozpoznają niezgodne antygeny na erytrocytach dawcy?','Zlepianie erytrocytów',processes,'Przeciwciała mogą wiązać się z obcymi antygenami i powodować zlepianie krwinek. Taka reakcja jest niebezpieczna.');
  ask('protein',87,'Co w osoczu biorcy może rozpoznać obcy antygen na krwince dawcy?','Przeciwciała',proteins,'Przeciwciała mogą wiązać konkretne antygeny. Przykładowo anty-A rozpoznaje antygen A.');
  ask('anti-a',87,'Który antygen na krwince dawcy rozpoznają przeciwciała anty-A biorcy?','Antygen A','Wyłącznie antygen B|Wyłącznie antygen D|Tylko jednoczesną obecność A i B|Brak obu antygenów A i B|Fibrynogen','Nazwa anty-A wskazuje cel. Przeciwciało rozpoznaje antygen A występujący m.in. na krwinkach grupy AB.');
  ask('case',87,'Biorca ma grupę A, a krwinki dawcy mają grupę B. Która para może spowodować zlepianie krwinek dawcy?','Anty-B biorcy i antygen B dawcy','Anty-A biorcy i antygen B dawcy|Anty-B biorcy i antygen A dawcy|Anty-A biorcy i antygen A dawcy|Hemoglobina biorcy i fibryna dawcy|Płytki biorcy i tlen dawcy','W osoczu biorcy z grupą A występują anty-B. Rozpoznają one antygen B na krwinkach dawcy.');
  ask('clot',87,'Przy niezgodnej transfuzji krwinki się zlepiają. Co odróżnia to zjawisko od krzepnięcia w ranie?','Krwinki mogą zlepiać się wskutek działania przeciwciał','Oba zjawiska wymagają przecięcia skóry|Zlepianie jest zawsze pożyteczne|W ranie działają tylko przeciwciała anty-A|W obu zjawiskach znika osocze|Zlepianie jest ostatnim etapem gojenia','Podczas krzepnięcia w ranie powstaje sieć fibryny. Przy niezgodności grup krwi przyczyną zlepiania mogą być przeciwciała.');
  ask('conflict',87,'Jak nazywa się sytuacja, w której przeciwciała matki atakują czerwone krwinki płodu?','Konflikt serologiczny',processes,'W omawianym przykładzie przeciwciała matki rozpoznają antygen D obecny na erytrocytach płodu.');
  ask('risk',87,'W której rodzinie układ Rh matki i płodu stwarza ryzyko konfliktu związanego z antygenem D?','Tylko w III','Tylko w I|Tylko w II|W I i II|W II i III|We wszystkich trzech','W III matka ma Rh−, a płód Rh+. Tylko w tej rodzinie płód ma antygen D, którego brakuje matce.','families');
  ask('compare',87,'Co w tabeli wyjaśnia różnicę ryzyka między rodzinami II i III?','Płody różnią się obecnością antygenu D','Matki mają różne Rh|Ojcowie mają różne Rh|Matka II ma Rh+|Ojciec III ma Rh−|Oba płody mają Rh+','W II płód jest Rh−, a w III jest Rh+. Przy takim samym Rh rodziców dziecko może mieć różne oznaczenia Rh.','families');
  ask('father',87,'Który przykład z tabeli pokazuje, że ojciec Rh+ może mieć dziecko Rh−?','Rodzina II','Rodzina I|Rodzina III|Rodziny I i III|Wszystkie rodziny|Żadna z tych rodzin','W wierszu II ojciec ma Rh+, ale dziecko jest Rh−. Rh+ ojca nie wystarcza do przewidzenia Rh dziecka.','families');
  ask('contact',87,'Co może rozpocząć wytwarzanie przeciwciał anty-D u matki Rh− w przykładzie z lekcji?','Kontakt z erytrocytami dziecka Rh+ podczas porodu','Sam fakt, że ojciec ma Rh+|Wytwarzanie erytrocytów Rh− przez matkę|Rozkład własnych krwinek matki|Transport tlenu przez hemoglobinę|Przemiana fibrynogenu w fibrynę','Po przedostaniu się krwinek Rh+ dziecka do krwi matki jej układ odpornościowy może rozpoznać obcy antygen D.');
  ask('target',87,'Co jest bezpośrednim celem przeciwciał matki anty-D w konflikcie Rh?','Erytrocyty płodu z antygenem D','Płytki krwi matki|Hormony w osoczu matki|Włókna fibryny w skrzepie|Sole w osoczu płodu|Krwinki czerwone płodu bez antygenu D','Przeciwciała anty-D mogą uszkadzać krwinki płodu, jeśli na ich powierzchni występuje D.');
  ask('later',87,'Dlaczego wcześniejszy kontakt matki Rh− z krwinkami Rh+ może mieć znaczenie dla kolejnej ciąży?','Matka może mieć już przeciwciała przeciw krwinkom Rh+','Matka zawsze zmienia grupę na Rh+|Każde kolejne dziecko ma Rh−|Z osocza znikają wszystkie przeciwciała|Ojciec traci antygen D|Erytrocyty następnego płodu nie zawierają hemoglobiny','Przeciwciała matki mogą przenikać przez łożysko i niszczyć erytrocyty kolejnego płodu Rh+.');
  ask('certain',87,'Matka ma Rh−, a płód Rh+. Który wniosek jest prawidłowy?','Istnieje ryzyko, ale znaczenie ma wytworzenie przeciwciał','Każda taka ciąża prowadzi do choroby|Matka i płód mają zawsze różne grupy AB0|We krwi każdej osoby Rh− są już anty-D|Płód nie ma antygenu D|Niezgodność Rh zawsze zmienia grupę krwi matki','Niezgodność Rh może prowadzić do konfliktu. Znaczenie ma to, czy przeciwciała matki zaatakują krwinki płodu.');
  ask('prevention',87,'Jaki jest cel profilaktyki konfliktu Rh opisywanej w podręczniku?','Zmniejszenie ryzyka powstania przeciwciał matki przeciw D','Zmiana grupy AB0 dziecka|Usunięcie hemoglobiny z krwinek matki|Nadanie matce grupy Rh+|Usunięcie płytek krwi z osocza|Przyspieszenie powstawania skrzepu','Profilaktyka pomaga zapobiec wytworzeniu przez matkę przeciwciał, które mogłyby zagrozić krwinkom płodu Rh+.');

  window.QUIZ_MODULES.push(...parts,{
    id:'blood-mix',grade:7,subjectId:'biology',topicId:'biology-blood',
    subject:'Biologia · układ krążenia',title:'Sprawdzian z budowy i funkcji krwi',
    description:'Na próbny sprawdzian wylosujesz po cztery pytania z każdej części. Możesz też wybrać pełną powtórkę. Wszystkie zadania są bez obliczeń.',
    sourcePages:'85–87',kind:'text',isAggregate:true,
    questions:parts.flatMap(m=>m.questions.map(q=>({...q,sourceId:m.id})))
  });
})();
