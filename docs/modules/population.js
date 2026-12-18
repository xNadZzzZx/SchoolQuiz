/* Planeta Nowa 7, rozdział 2, temat 2 (s. 91–94).
   Własne pytania. Dane historyczne mają daty, przykłady do obliczeń są umowne.
   Nie zmieniaj kluczy pytań używanych w historii gracza. */
(() => {
  'use strict';
  const topicId='geography-population-change';
  const sets=[];
  let section;
  function unit(id,title,description,sourcePages) {
    section={id:'pop-'+id, grade:7, subjectId:'geography', topicId, subject:'Geografia · demografia',
      kind:'text',title,description,sourcePages,questions:[]};
    sets.push(section);
  }
  function q(key,sourcePage,prompt,name,wrong,explanation,popFigure,context) {
    const wrongOptions=wrong.split('|');
    const id=section.id+'-'+key;
    if(wrongOptions.length!==5||new Set([name,...wrongOptions]).size!==6)throw Error(id);
    section.questions.push({id,sourcePage,kind:'text',category:section.title,prompt,name,wrongOptions,explanation,popFigure,context});
  }

  unit('history','Ludność Polski po wojnie','Ułóż wydarzenia w czasie i wyjaśnij, skąd brały się wyże i niże.','91–92');
  q('world',91,'Czym według podręcznika różni się tempo zmian liczby ludności świata i większości państw Europy?',
    'Na świecie wzrost jest szybki, w większości państw Europy zmiany są niewielkie.',
    'W obu przypadkach liczba ludności szybko maleje.|W Europie wzrost jest szybszy niż na świecie.|Na świecie liczba ludności stoi w miejscu, w Europie szybko rośnie.|W każdym kraju Europy i na świecie tempo zmian jest takie samo.|Na świecie liczba ludności spada, w całej Europie rośnie.',
    'Średnia dla całego świata nie opisuje sytuacji każdego kontynentu. W wielu państwach europejskich liczba ludności zmienia się powoli.');
  q('after-war',91,'Jaki kierunek zmian dominował w Polsce od końca II wojny światowej do połowy lat 90. XX wieku?',
    'Długotrwały wzrost liczby ludności',
    'Długotrwały spadek liczby ludności|Stała liczba mieszkańców przez cały okres|Wzrost tylko do 1950 r., potem spadek|Spadek aż do 1980 r., potem wzrost|Wzrost dopiero po 1990 r.',
    'Po wojnie przybywało mieszkańców. Przez znaczną część tego okresu liczba ludności Polski rosła nawet szybciej niż ludność Europy.');
  q('graph',91,'Na początku wykresu linia stromo się wznosi, a pod koniec jest niemal pozioma. Co z tego wynika?',
    'Początkowo mieszkańców szybko przybywało, później zmiany były małe.',
    'Na początku mieszkańców ubywało, a później szybko przybywało.|Pod koniec liczba ludności spadła niemal do zera.|Tempo wzrostu było największe pod koniec okresu.|Liczba ludności rosła przez cały okres w takim samym tempie.|Początkowo liczba ludności była największa, a pod koniec najmniejsza.',
    'Wysokość linii wskazuje liczbę ludności, a jej nachylenie pokazuje tempo zmian. Prawie pozioma linia może leżeć bardzo wysoko.','trend');
  q('estimate',91,'Około ilu osób mieszkało w Polsce w 1946 r.? Odczytaj przybliżony poziom z wykresu.',
    '24 mln','14 mln|18 mln|30 mln|36 mln|40 mln',
    'Początek krzywej leży nieco poniżej 25 mln. Przybliżony odczyt to 24 mln.','trend');
  q('period',91,'W którym z podanych okresów po raz pierwszy odnotowano kilkuletni spadek liczby ludności powojennej Polski?',
    '1999–2007','1946–1950|1950–1955|1960–1965|1972–1982|2008–2011',
    'Po długim wzroście nastąpił spadek w latach 1999–2007. Krótkie odbicie nastąpiło później.');
  q('order',91,'Wybierz prawidłową kolejność zmian liczby mieszkańców Polski w trzech podanych okresach.',
    'Spadek, niewielki wzrost, spadek',
    'Wzrost, spadek, wzrost|Spadek, spadek, wzrost|Wzrost, niewielki wzrost, spadek|Wzrost, spadek, spadek|Spadek, niewielki wzrost, wzrost',
    'Między dwoma okresami spadku nastąpił krótki wzrost w latach 2008–2011.',null,
    'Kolejno rozpatrz lata 1999–2007, 2008–2011 oraz okres od 2012 do 2024 r.');
  q('number',91,'Ile ludności liczyła Polska w 2024 r. według podręcznika?',
    '37,5 mln','27,5 mln|35,7 mln|36,5 mln|38,5 mln|40,9 mln',
    'Wartość dla 2024 r. wynosi około 37 500 000 osób. Nie pomyl jej z dokładną liczbą wykorzystaną w obliczeniach dla 2023 r.');
  q('arrival',91,'Wiosną 2022 r. w Polsce w krótkim czasie przybyło wiele osób. Które zdarzenie wyjaśnia ten skok?',
    'Napływ osób uciekających przed wojną w Ukrainie',
    'Wejście w dorosłość pokolenia z lat 50.|Nagły wzrost liczby urodzeń w Polsce|Wyjazdy mieszkańców Polski do Niemiec|Przeprowadzki z polskich wsi do miast|Zmiana liczby województw w Polsce',
    'Przekroczenie granicy przez osoby szukające schronienia zwiększyło liczbę osób przebywających w kraju. To przykład migracji.');
  q('stock',91,'Dlaczego liczba osób, które wiosną 2022 r. przekroczyły granicę z Ukrainy, nie mówi, ile z nich przebywało w Polsce na początku 2025 r.?',
    'Część osób pojechała dalej do innych państw.',
    'Wszystkie osoby pozostały na stałe w Polsce.|Każdy przyjazd liczy się jako urodzenie.|Wszystkie osoby wyjechały tego samego dnia.|Do tej liczby można wliczyć tylko dzieci.|Liczba przekroczeń granicy jest zawsze równa liczbie stałych mieszkańców.',
    'Przyjazd w jednym okresie i pobyt w późniejszym dniu to różne informacje. Część uchodźców pojechała np. do Niemiec.');
  q('refugees',91,'Ile osób, które uciekły przed wojną w Ukrainie, według podręcznika przebywało w Polsce na początku 2025 r.?',
    'Około 1,5 mln','Około 150 tys.|Około 0,5 mln|Około 3,5 mln|Około 15 mln|Około 37,5 mln',
    'Podręcznik podaje w przybliżeniu półtora miliona osób. Ta liczba dotyczy konkretnego momentu, początku 2025 r.');
  q('boom',92,'Kiedy przypadł największy powojenny wyż demograficzny w Polsce?',
    '1950–1955','1940–1945|1960–1965|1972–1982|1985–1990|2008–2011',
    'Na początku lat 50. współczynnik przyrostu naturalnego sięgał prawie 20‰. Późniejszy wyż był słabszy.');
  q('peak',92,'W Polsce na początku lat 50. współczynnik przyrostu naturalnego wynosił prawie 20‰. Jak to zinterpretować?',
    'Na 1000 mieszkańców urodzeń było o około 20 więcej niż zgonów.',
    'Na 100 osób przypadało o 20 urodzeń więcej niż zgonów.|W całym kraju urodziło się tylko 20 dzieci.|Na 1000 osób zgonów było o 20 więcej niż urodzeń.|Liczba wszystkich urodzeń była równa 20 na 1000 mieszkańców.|Do kraju przyjechało 20 osób na 1000 mieszkańców.',
    'Współczynnik dotyczy nadwyżki urodzeń nad zgonami. Promil oznacza jedną tysięczną.');
  q('occupation',92,'Dlaczego w latach 60. XX w. w Polsce rodziło się mniej dzieci niż podczas powojennego wyżu?',
    'Rodzicami zostawały mniej liczne roczniki urodzone w czasie okupacji.',
    'Rodzicami zostały już liczne roczniki z lat 80.|Do wieku zakładania rodzin weszły roczniki z lat 90.|Współczynnik zgonów spadł do zera.|Był to skutek pandemii COVID-19.|W tym czasie wyjechało całe pokolenie powojenne.',
    'W czasie wojny rodziło się mniej dzieci. Około dwudziestu lat później mniej osób wchodziło więc w wiek zakładania rodzin.');
  q('echo',92,'Co najlepiej tłumaczy kolejny wyż w Polsce w latach 1972–1982?',
    'Dorosło liczne pokolenie urodzone w latach 50.',
    'Pokolenie z lat 50. dopiero zaczęło naukę w szkole.|Dorosły już roczniki urodzone na początku lat 70.|Liczba potencjalnych rodziców gwałtownie zmalała.|Wskaźnik zgonów wzrósł ponad wskaźnik urodzeń.|Wiek rodziców osiągnęły najmniej liczne roczniki wojenne.',
    'Dużo dzieci z pierwszego wyżu dorosło i zaczęło zakładać rodziny. To przykład echa wyżu demograficznego.');
  q('forecast',92,'W pewnym kraju przez kilka lat rodziło się wyjątkowo mało dzieci. Co może się zdarzyć po 25–30 latach przy podobnych warunkach życia i małej migracji?',
    'Może być mniej potencjalnych rodziców i mniej urodzeń.',
    'Liczba rodziców na pewno się podwoi.|Liczba zgonów musi spaść do zera.|Każda rodzina musi mieć więcej dzieci.|Dawny niż gwarantuje wzrost urodzeń.|Wszystkie roczniki będą wtedy równie liczne.',
    'Mniej liczne roczniki mogą po latach tworzyć mniej liczną grupę rodziców. To możliwy skutek, a nie pewna prognoza.');
  q('eighties',92,'Jak od połowy lat 80. XX w. zmieniały się w Polsce liczby urodzeń i zgonów według opisu w podręczniku?',
    'Urodzeń ubywało, liczba zgonów zmieniała się niewiele.',
    'Urodzeń przybywało, liczba zgonów gwałtownie spadała.|Obie liczby szybko wzrastały w tym samym tempie.|Urodzeń przybywało, a zgonów nie było.|Obie liczby pozostały przez cały czas identyczne.|Urodzenia były stabilne, zgony spadły o połowę.',
    'Jeśli urodzeń ubywa, a liczba zgonów pozostaje podobna, nadwyżka urodzeń stopniowo maleje.');
  q('first-negative',92,'W którym roku po raz pierwszy po II wojnie światowej współczynnik przyrostu naturalnego w Polsce spadł poniżej zera?',
    'W 2002 r.','W 1950 r.|W 1972 r.|W 1985 r.|W 1999 r.|W 2012 r.',
    'W 2002 r. było to −0,1‰. Spadek liczby mieszkańców od 1999 r. jest innym zjawiskiem, bo na liczbę ludności wpływają także migracje.');
  q('covid',92,'Do jakiego poziomu według tekstu obniżył się w Polsce współczynnik przyrostu naturalnego podczas pandemii COVID-19?',
    'Niemal do −5‰','Niemal do +20‰|Niemal do +5‰|Niemal do +1‰|Niemal do −0,1‰|Niemal do −15‰',
    'Podczas pandemii liczba zgonów wzrosła, a przyrost naturalny stał się silniej ujemny. Wartość zbliżyła się do −5‰.');
  q('nearest-zero',92,'W którym z pokazanych lat liczby urodzeń i zgonów w przeliczeniu na 1000 mieszkańców były do siebie najbardziej zbliżone?',
    'W 2002 r.','W 1950 r.|W 2023 r.|W 1950 i 2023 r. w równym stopniu|We wszystkich trzech latach jednakowo|Bez liczby ludności nie da się tego porównać',
    'Im bliższy zera jest współczynnik, tym mniejsza jest różnica między wskaźnikami urodzeń i zgonów. Tu najbliżej zera leży −0,1‰.','polandRates');
  q('chronology',92,'Który ciąg wydarzeń jest ułożony od najwcześniejszego do najpóźniejszego?',
    'Wyż powojenny → niż lat 60. → kolejny wyż → ujemny wynik w 2002 r.',
    'Niż lat 60. → wyż powojenny → kolejny wyż → ujemny wynik w 2002 r.|Wyż powojenny → kolejny wyż → niż lat 60. → ujemny wynik w 2002 r.|Wyż powojenny → niż lat 60. → ujemny wynik w 2002 r. → kolejny wyż|Kolejny wyż → niż lat 60. → wyż powojenny → ujemny wynik w 2002 r.|Ujemny wynik w 2002 r. → niż lat 60. → kolejny wyż → wyż powojenny',
    'Zapamiętaj kolejność pokoleń. Najpierw były liczne roczniki z lat 50., potem niż lat 60., kolejny wyż w latach 1972–1982 i ujemna wartość w 2002 r.');

  unit('ideas','Urodzenia, zgony i migracje','Rozróżnij liczbę osób, wskaźnik na 1000 mieszkańców i zmianę liczby ludności.','91–92');
  q('pn',91,'Która wielkość opisuje przyrost naturalny w ciągu roku?',
    'Liczba urodzeń minus liczba zgonów',
    'Liczba urodzeń plus liczba zgonów|Liczba zgonów minus liczba urodzeń|Liczba przyjazdów minus liczba wyjazdów|Liczba mieszkańców na koniec roku|Liczba urodzeń podzielona przez liczbę zgonów',
    'Od liczby urodzeń żywych odejmij liczbę zgonów z tego samego obszaru i okresu. Wynik może być ujemny.');
  q('positive',91,'Jak rozpoznasz dodatni przyrost naturalny w mieście?',
    'Rodzi się więcej osób, niż umiera.',
    'Więcej osób przyjeżdża, niż wyjeżdża.|Zgonów jest więcej niż urodzeń.|Liczby urodzeń i zgonów są równe.|Miasto ma więcej mieszkańców niż sąsiednia gmina.|Rośnie liczba osób w wieku emerytalnym.',
    'Gdy urodzeń jest więcej niż zgonów, odejmowanie U − Z daje liczbę dodatnią. Same przyjazdy nie rozstrzygają o znaku tego wyniku.');
  q('zero',91,'W pewnej gminie odnotowano 74 urodzenia i 74 zgony. Do gminy przeprowadziło się też 18 osób. Co wiadomo o przyroście naturalnym?',
    'Wyniósł 0 osób.','Wyniósł +18 osób.|Wyniósł −18 osób.|Wyniósł +74 osoby.|Wyniósł +148 osób.|Zależy od liczby wyjazdów.',
    'Urodzenia i zgony się równoważą. Przeprowadzki wpływają na liczbę mieszkańców, ale nie są częścią przyrostu naturalnego.');
  q('sign',91,'W raporcie zapisano, że przyrost naturalny wyniósł −350 osób. Co na pewno wynika z tej informacji?',
    'Zgonów było o 350 więcej niż urodzeń.',
    'Urodziło się dokładnie 350 dzieci.|Zmarło dokładnie 350 osób.|Wyjechało o 350 osób więcej, niż przyjechało.|Liczba wszystkich mieszkańców zmalała dokładnie o 350.|Urodzeń było o 350 więcej niż zgonów.',
    'Minus oznacza przewagę zgonów. Bez danych o migracji nie znamy pełnej zmiany liczby mieszkańców.');
  q('change',91,'Które zdarzenie bezpośrednio zwiększa przyrost naturalny danego kraju o jedną osobę, gdy pozostałe dane się nie zmieniają?',
    'Narodziny dziecka wśród mieszkańców kraju',
    'Powrót rodziny z zagranicy|Przeprowadzka ze wsi do miasta|Wyjazd jednej osoby za granicę|Zgon jednego mieszkańca|Przyjazd jednego cudzoziemca',
    'We wzorze PN = U − Z dodatkowe urodzenie zwiększa wynik o 1. Przeprowadzki nie są ani urodzeniami, ani zgonami.');
  q('unit',91,'W jakiej jednostce podaje się współczynnik przyrostu naturalnego w podręczniku?',
    'W promilach (‰)','W procentach (%)|W osobach na km²|W osobach|W latach|W kilometrach kwadratowych',
    'Wskaźnik obliczamy na 1000 mieszkańców. Dlatego właściwym symbolem jest ‰.');
  q('denominator',92,'Co oznacza litera L we wzorze WPN = (PN : L) · 1000?',
    'Liczbę ludności badanego obszaru','Liczbę urodzeń|Liczbę zgonów|Liczbę lat od początku badań|Liczbę osób, które wyjechały|Liczbę rodzin z dziećmi',
    'PN i L muszą odnosić się do tego samego obszaru. W tym ćwiczeniu dzielimy przez liczbę jego mieszkańców.');
  q('formula',92,'Który wzór da współczynnik przyrostu naturalnego w promilach?',
    '((U − Z) : L) · 1000','((Z − U) : L) · 1000|((U + Z) : L) · 1000|((U − Z) : L) · 100|(U − Z) · L : 1000|U − Z',
    'Najpierw oblicz różnicę U − Z. Podziel ją przez L, a wynik pomnóż przez 1000.',null,
    'U oznacza liczbę urodzeń, Z liczbę zgonów, a L liczbę mieszkańców.');
  q('compare',91,'Który wskaźnik pozwoli porównać przyrost naturalny w małej gminie i wielkim mieście z uwzględnieniem różnej liczby mieszkańców?',
    'Przyrost naturalny na 1000 mieszkańców',
    'Sama liczba urodzeń|Sama liczba zgonów|Suma urodzeń i zgonów|Różnica urodzeń i zgonów w osobach|Liczba mieszkańców na 1 km²',
    'Przeliczenie wyniku na taką samą liczbę osób pozwala uczciwie porównać obszary o różnej wielkości.');
  q('permille',91,'W pewnym państwie współczynnik przyrostu naturalnego wynosi −4‰. Co to znaczy?',
    'Na 1000 osób przypadają 4 zgony więcej niż urodzenia.',
    'W kraju zmarły dokładnie 4 osoby.|Na 100 osób są 4 zgony więcej niż urodzenia.|Na 1000 osób przypadają 4 urodzenia więcej niż zgony.|Na 1000 osób zmarły łącznie 4 osoby.|Z kraju wyjechały 4 osoby na każde 1000 mieszkańców.',
    'Wartość −4‰ opisuje różnicę na każdy tysiąc mieszkańców. Samych zgonów mogło być znacznie więcej niż 4 na 1000.');
  q('conversion',92,'Kolega zapisał 5‰ jako 5%. Jaki zapis procentowy jest poprawny?',
    '0,5%','0,05%|0,005%|5%|50%|500%',
    '5 na 1000 to tyle samo co 0,5 na 100. Jeden procent to 10 promili.');
  q('rates',92,'Na wykresie porównujesz współczynnik urodzeń ze współczynnikiem zgonów w tym samym roku. Co przedstawia ich różnica w tej kolejności?',
    'Współczynnik przyrostu naturalnego',
    'Łączną liczbę urodzeń i zgonów|Saldo migracji w osobach|Liczbę wszystkich mieszkańców|Średnią długość życia|Przyrost naturalny w osobach',
    'Oba wskaźniki opisują ten sam tysiąc mieszkańców. Po odjęciu nadal otrzymujesz wynik w promilach.');
  q('lines',92,'W którym roku na wykresie przyrost naturalny był równy zero?',
    'W drugim','W pierwszym|W trzecim|W czwartym|W pierwszym i czwartym|W żadnym z nich',
    'W drugim roku obie linie spotykają się na poziomie 10‰. Różnica wynosi 10‰ − 10‰ = 0‰.','cross');
  q('lines-negative',92,'W którym roku na wykresie przewaga zgonów nad urodzeniami była największa?',
    'W trzecim','W pierwszym|W drugim|W czwartym|W drugim i czwartym|We wszystkich jednakowa',
    'W trzecim roku wskaźnik zgonów wynosi 12‰, a urodzeń 8‰. Przewaga zgonów to 4 na 1000 osób.','cross');
  q('parallel',92,'W porównaniu z zeszłym rokiem urodziło się o 40 dzieci więcej i zmarło o 40 osób więcej. Jak zmienił się przyrost naturalny w osobach?',
    'Nie zmienił się.','Wzrósł o 40.|Zmalał o 40.|Wzrósł o 80.|Zmalał o 80.|Na pewno spadł do zera.',
    'Do obu liczb dodano po 40, więc ich różnica się nie zmieniła. Na przykład 130 − 100 i 170 − 140 dają po 30.');
  q('less-negative',92,'Współczynnik zmienił się z −6‰ na −2‰. Które zdanie właściwie opisuje tę zmianę?',
    'Wzrósł, ale zgony nadal przeważają.',
    'Zmalał i zgony nadal przeważają.|Wzrósł i urodzenia już przeważają.|Zmalał i urodzenia już przeważają.|Osiągnął zero.|Nie zmienił się, bo obie liczby są ujemne.',
    'Liczba −2 jest większa niż −6. Wskaźnik zbliżył się do zera, ale jeszcze go nie przekroczył.');
  q('mass',92,'Co w opisie ze strony 92 oznacza wyż demograficzny?',
    'Okres wysokich wartości współczynnika przyrostu naturalnego',
    'Okres niskich wartości współczynnika przyrostu naturalnego|Każdy okres zwiększonego napływu ludności|Rok, w którym liczba ludności osiąga maksimum|Obszar o największej gęstości zaludnienia|Rok z największą liczbą zgonów',
    'Wyż oznacza okres wysokiego przyrostu naturalnego. Duża liczba mieszkańców sama w sobie nie świadczy o wyżu.');
  q('low',92,'Wartości współczynnika przyrostu naturalnego są niskie na tle sąsiednich lat, choć nadal nieco dodatnie. Jak nazywa się taki okres?',
    'Niż demograficzny','Wyż demograficzny|Napływ ludności|Odpływ ludności|Wyludnienie całego kraju|Zerowy przyrost naturalny',
    'Niż to okres relatywnie niskich wartości. Mogą być dodatnie, jeżeli są niższe od wartości z sąsiednich okresów.');
  q('offset',91,'W mieście zmarło więcej osób, niż się urodziło, a mimo to wzrosła liczba mieszkańców. Jak to możliwe przy niezmienionych granicach miasta?',
    'Nadwyżka przyjazdów nad wyjazdami pokryła ubytek z nawiązką.',
    'Więcej osób wyjechało, niż przyjechało.|Nikt nie przyjechał i nikt nie wyjechał.|Przyjazdów było dokładnie tyle co wyjazdów.|Nadwyżka przyjazdów była mniejsza niż przewaga zgonów.|Nadwyżka przyjazdów dokładnie wyrównała przewagę zgonów.',
    'Gdy ubytek naturalny wynosi 10 osób, a z migracji przybywa 15, ludność rośnie o 5. Dokładne wyrównanie dałoby zmianę równą zero.');
  q('missing',92,'Wiadomo, że przyrost naturalny gminy wyniósł +120 osób. Której dodatkowej informacji potrzeba do obliczenia współczynnika w promilach?',
    'Liczby mieszkańców tej gminy','Powierzchni gminy|Liczby wyjazdów z gminy|Liczby szkół w gminie|Liczby miejsc w żłobkach|Średniego wieku mieszkańców',
    'Licznik już znasz. Do działania (120 : L) · 1000 potrzebujesz jeszcze liczby mieszkańców L.');


  unit('calc','Obliczenia krok po kroku','Zacznij od danych o Polsce. Potem rozwiąż zadania o przykładowych miastach i gminach.','92');
  function calc(key,prompt,answer,wrong,why,fig,context){q(key,92,prompt,answer,wrong,why,fig,context);}
  calc('poland-pn','Jaki był przyrost naturalny Polski w 2023 r.? Podaj liczbę osób.',
    '−136 585','+136 585|−136 500|+681 487|−409 036|+272 451',
    'Od urodzeń odejmij zgony. 272 451 − 409 036 = −136 585 osób. Wynik ujemny oznacza, że zgonów było więcej.','polandData');
  calc('poland-rate','Oblicz współczynnik przyrostu naturalnego Polski w 2023 r. Wynik zaokrąglij do jednego miejsca po przecinku.',
    '−3,6‰','+3,6‰|−0,4‰|−36,3‰|+7,2‰|−10,9‰',
    'PN = 272 451 − 409 036 = −136 585. Następnie (−136 585 : 37 636 510) · 1000 ≈ −3,629‰. Po zaokrągleniu do jednego miejsca otrzymujesz −3,6‰.','polandData');
  calc('select-formula','Które działanie oblicza współczynnik przyrostu naturalnego Polski w 2023 r. w promilach?',
    '(−136 585 : 37 636 510) · 1000',
    '(136 585 : 37 636 510) · 1000|(−136 585 : 37 636 510) · 100|(272 451 : 37 636 510) · 1000|(409 036 : 37 636 510) · 1000|(37 636 510 : 136 585) · 1000',
    'W liczniku ma być różnica urodzeń i zgonów ze znakiem minus. W mianowniku umieszczasz ludność, a mnożnik 1000 zamienia wynik na promile.','polandData');
  calc('birthrate','W przybliżeniu ile dzieci urodziło się w Polsce w 2023 r. na 1000 mieszkańców? Zaokrąglij do jednego miejsca po przecinku.',
    '7,2','3,6|7,8|10,9|18,1|72,4',
    'Tu wystarczą urodzenia i liczba ludności. (272 451 : 37 636 510) · 1000 ≈ 7,24, czyli 7,2 na 1000 mieszkańców.','polandData');
  calc('people','W ciągu roku w gminie odnotowano 386 urodzeń i 429 zgonów. Ile osób wyniósł przyrost naturalny?',
    '−43','+43|−53|+53|+815|−815',
    '386 − 429 = −43. Zgonów było o 43 więcej niż urodzeń.');
  calc('rate','W mieście liczącym 50 000 mieszkańców urodziło się 620 dzieci i zmarło 470 osób. Oblicz współczynnik przyrostu naturalnego.',
    '+3‰','−3‰|+0,3‰|+30‰|+150‰|+12,4‰',
    'PN = 620 − 470 = 150 osób. W mieście jest 50 grup po 1000 osób. Na każdą przypada 150 : 50 = 3, czyli +3‰.');
  calc('town','W gminie liczącej 20 000 osób odnotowano 160 urodzeń i 260 zgonów. Jaki był współczynnik przyrostu naturalnego?',
    '−5‰','+5‰|−0,5‰|−50‰|−100‰|+8‰',
    'PN = 160 − 260 = −100 osób. Podziel wynik przez liczbę tysięcy mieszkańców. −100 : 20 = −5, zatem −5‰.');
  calc('two-rates','Na 1000 osób przypada 9,5 urodzenia i 11,2 zgonu. Ile wynosi współczynnik przyrostu naturalnego?',
    '−1,7‰','+1,7‰|−2,3‰|+20,7‰|−17‰|−0,17‰',
    'Obie wartości są już przeliczone na 1000 osób. Wystarczy odjąć 9,5‰ − 11,2‰ = −1,7‰.');
  calc('births','Przyrost naturalny wyniósł −35 osób. Zmarło 215 osób. Ile dzieci się urodziło?',
    '180','250|215|35|170|190',
    'Urodzeń było o 35 mniej niż zgonów. 215 − 35 = 180. Sprawdzenie daje 180 − 215 = −35.');
  calc('deaths','W mieście urodziło się 740 dzieci. Przyrost naturalny wyniósł +65 osób. Ile osób zmarło?',
    '675','805|685|705|740|65',
    'Dodatni przyrost oznacza mniej zgonów niż urodzeń. 740 − 65 = 675 zgonów.');
  calc('reverse','Miasteczko liczy 8000 mieszkańców. Współczynnik przyrostu naturalnego wynosi +4‰. Ile osób wyniósł przyrost naturalny?',
    '+32','+4|−32|+2|+320|+2000',
    'W 8000 mieszkańców jest osiem grup po tysiąc. Na każdą przypadają 4 urodzenia więcej niż zgonów. 8 · 4 = 32.');
  calc('negative-reverse','Region liczy 400 000 osób, a współczynnik wynosi −2,5‰. O ile więcej było zgonów niż urodzeń?',
    'O 1000','O 10|O 100|O 160|O 250|O 10 000',
    '400 000 : 1000 = 400. Następnie 400 · 2,5 = 1000. Przyrost wyniósł −1000 osób, więc przewaga zgonów to 1000.');
  calc('population','W pewnym mieście przyrost naturalny wyniósł +90 osób, a jego współczynnik +3‰. Ilu mieszkańców liczyło miasto?',
    '30 000','3000|9000|27 000|90 000|270 000',
    'Skoro na każdy tysiąc przypada nadwyżka 3 osób, to 90 : 3 = 30 takich grup. 30 · 1000 = 30 000 mieszkańców.');
  calc('absolute','W której gminie przyrost naturalny w osobach był największy?',
    'W Lipowej','W Leśnej|W Polnej|W Lipowej i Leśnej był równy|W Leśnej i Polnej był równy|We wszystkich gminach był taki sam',
    'Lipowa ma 510 − 410 = 100, Leśna 180 − 120 = 60, a Polna 290 − 320 = −30. Największa liczba to 100.','towns');
  calc('relative','Która z trzech gmin miała najwyższy współczynnik przyrostu naturalnego?',
    'Leśna','Lipowa|Polna|Lipowa i Leśna po równo|Leśna i Polna po równo|Wszystkie miały ten sam wynik',
    'Podziel różnice przez liczby tysięcy mieszkańców. Lipowa ma 100 : 50 = 2‰, Leśna 60 : 15 = 4‰, a Polna −30 : 30 = −1‰.','towns');
  calc('read-row','Jaki współczynnik przyrostu naturalnego otrzymasz dla gminy Polna?',
    '−1‰','+1‰|−30‰|−10‰|+2‰|+4‰',
    'Z wiersza Polnej odczytaj 290 urodzeń i 320 zgonów. Różnicę −30 podziel przez 30 tysięcy mieszkańców i pomnóż przez 1000. Otrzymasz −1‰.','towns');
  calc('scaled','Dwie gminy mają taki sam dodatni przyrost naturalny, po 50 osób. Pierwsza liczy 10 tys. mieszkańców, a druga 20 tys. Jakie są ich współczynniki w tej kolejności?',
    '+5‰ i +2,5‰','+2,5‰ i +5‰|+5‰ i +10‰|+0,5‰ i +0,25‰|+50‰ i +50‰|+2,5‰ i +2,5‰',
    '50 : 10 = 5, a 50 : 20 = 2,5. Przy tej samej dodatniej różnicy dwukrotnie większa liczba ludności daje dwukrotnie mniejszy współczynnik.');
  calc('migration','W ciągu roku w mieście urodziło się 360 dzieci i zmarło 400 osób. Zamieszkało w nim 90 nowych osób, a 30 się wyprowadziło. O ile zmieniła się liczba mieszkańców ogółem?',
    'Wzrosła o 20.','Zmalała o 20.|Zmalała o 40.|Wzrosła o 60.|Wzrosła o 100.|Zmalała o 100.',
    'Urodzenia i zgony dają −40 osób. Z przeprowadzek dochodzi 90 − 30 = 60 osób. Razem −40 + 60 = +20 osób.');
  calc('error','Uczennica obliczyła (−60 : 20 000) · 100 i zapisała −0,3‰. Jak poprawić jej rozwiązanie, aby uzyskać wynik w promilach?',
    'Pomnożyć iloraz przez 1000. Wynik to −3‰.',
    'Zamienić znak na plus. Wynik to +0,3‰.|Pomnożyć iloraz przez 10. Wynik to −0,03‰.|Odwrócić dzielenie. Wynik to −333,3‰.|Zostawić wynik −0,3‰ bez zmian.|Pominąć dzielenie. Wynik to −60‰.',
    'Mnożenie przez 100 daje wynik procentowy. −0,3% to −3‰. Przyrost ujemny pozostaje ujemny.');
  calc('target','W gminie liczącej 12 000 osób zmarło 108 mieszkańców. Ile urodzeń potrzeba, aby współczynnik przyrostu naturalnego wyniósł +2‰?',
    '132','84|106|110|120|216',
    'Potrzebna jest nadwyżka 12 · 2 = 24 urodzeń. Dodaj do 108 zgonów te 24 urodzenia. 108 + 24 = 132.');


  unit('regions','Rodziny i regiony Polski','Połącz decyzje rodzin z warunkami życia. Przeczytaj mapę i porównaj województwa.','93–94');
  q('pair',93,'Jakie dwie główne grupy przyczyn małej liczby urodzeń w Polsce wymienia podręcznik?',
    'Ekonomiczne i społeczne','Klimatyczne i gospodarcze|Polityczne i geologiczne|Społeczne i hydrologiczne|Historyczne i językowe|Przyrodnicze i transportowe',
    'Sytuacja materialna może utrudniać decyzję o dziecku. Znaczenie mają też plany życiowe i sposób planowania rodziny.');
  q('economic',93,'Który przykład najlepiej pokazuje ekonomiczną przyczynę odkładania decyzji o dziecku?',
    'Obawa przed utratą pracy i trudność w opłaceniu mieszkania',
    'Chęć ukończenia kolejnych studiów przed założeniem rodziny|Dążenie do szybkiego awansu zawodowego|Planowanie dłuższych podróży przed rodzicielstwem|Preferowanie mniejszego modelu rodziny|Świadome planowanie odstępów między narodzinami dzieci',
    'Obawa o pensję i koszty mieszkania dotyczy bezpieczeństwa finansowego. To przykład przyczyny ekonomicznej.');
  q('social',93,'Który czynnik zaliczono w podręczniku do społecznych przyczyn mniejszej liczby urodzeń?',
    'Skupienie się na karierze zawodowej','Brak pieniędzy na wynajem|Obawa o utratę dochodów|Rosnące koszty utrzymania|Brak własnego mieszkania|Trudności ze spłatą kredytu',
    'Priorytety związane z karierą wpływają na moment założenia rodziny. Podręcznik omawia je w grupie względów społecznych.');
  q('case',93,'Jedna para odkłada decyzję o dziecku z powodu niepewnych zarobków. Druga chce najpierw rozwijać kariery. Jak według podziału z lekcji nazwać te przyczyny po kolei?',
    'Ekonomiczna, potem społeczna','Społeczna, potem ekonomiczna|Obie wyłącznie ekonomiczne|Obie wyłącznie społeczne|Kulturowa, potem klimatyczna|Przyrodnicza, potem ekonomiczna',
    'Niepewne zarobki dotyczą finansów. W drugim przypadku liczą się plany zawodowe i życiowe.');
  q('planning',93,'Jak lepsza znajomość metod planowania rodziny może wpływać na decyzje o rodzicielstwie?',
    'Pozwala świadomiej wybrać czas i liczbę urodzeń.',
    'Sprawia, że każda rodzina ma tyle samo dzieci.|Zawsze zwiększa liczbę urodzeń w tym samym roku.|Bezpośrednio obniża liczbę zgonów w regionie.|Powoduje obowiązkową zmianę miejsca zamieszkania.|Usuwa wszystkie ekonomiczne bariery rodzicielstwa.',
    'Planowanie rodziny ułatwia świadome decyzje. Nie pozwala jednak przewidzieć liczby dzieci w konkretnej rodzinie.');
  q('childcare',93,'Rodzice małego dziecka chcą wrócić do pracy, lecz nie mają zapewnionej opieki w ciągu dnia. Co najlepiej odpowiada na tę konkretną potrzebę?',
    'Zwiększenie liczby miejsc w żłobkach','Wydłużenie godzin pracy rodziców|Skrócenie godzin otwarcia przedszkoli|Otwarcie kolejnych szkół średnich|Zmiana granic powiatów|Zwiększenie liczby miejsc na studiach',
    'Dostęp do żłobka może ułatwić łączenie pracy z opieką nad małym dzieckiem.');
  q('benefit',93,'Który przykład ze strony 93 jest bezpośrednim wsparciem finansowym rodzin?',
    'Świadczenie „Rodzina 800 plus”','Dłuższy urlop rodzicielski|Otwarcie żłobka|Utworzenie grupy przedszkolnej|Wydłużenie godzin pracy przedszkola|Dodatkowe miejsca w żłobku',
    'Świadczenie polega na wypłacie pieniędzy. Miejsca w placówkach zapewniają opiekę, a urlopy dają rodzicom czas.');
  q('leave',93,'Które rozwiązanie opisane w podręczniku daje także ojcom więcej czasu na osobistą opiekę nad dzieckiem?',
    'Dłuższy urlop rodzicielski','Budowa kolejnego żłobka|Dodatkowa wypłata świadczenia|Więcej grup w przedszkolu|Dłuższa praca placówek|Nowe miejsca w świetlicy',
    'Z urlopu rodzicielskiego mogą korzystać również ojcowie. Zmiana jego długości dotyczy czasu, jaki rodzice mogą przeznaczyć na opiekę.');
  q('proof',93,'Gmina otworzyła żłobek, a rok później urodziło się więcej dzieci. Który wniosek jest najlepiej uzasadniony?',
    'Żłobek mógł pomóc, ale trzeba też sprawdzić inne czynniki.',
    'Nowy żłobek był jedyną możliwą przyczyną wzrostu.|Otwarcie żłobka zawsze podwaja liczbę urodzeń.|Wzrost urodzeń dowodzi, że spadła liczba zgonów.|Skoro urodzeń przybyło, współczynnik na pewno jest dodatni.|Liczba osób w wieku zakładania rodzin nie mogła się zmienić.',
    'Dwa zdarzenia następujące po sobie nie dowodzą, że pierwsze wywołało drugie. Do gminy mogły też wprowadzić się młode rodziny.');
  q('structure',93,'Dlaczego w gminach o tej samej liczbie ludności przyrost naturalny może być inny?',
    'Różny może być udział ludzi młodych i starszych.',
    'Liczba mieszkańców zawsze narzuca liczbę urodzeń.|Każda gmina używa innej wielkości promila.|Gęstość zaludnienia wyznacza dokładną liczbę zgonów.|W gminach o tej samej liczbie ludności różnica jest niemożliwa.|W jednej gminie od urodzeń odejmuje się zgony, w drugiej odwrotnie.',
    'Struktura wieku ma znaczenie. W gminie z większą liczbą młodych dorosłych może rodzić się więcej dzieci, a w starszej może być więcej zgonów.');
  q('moves',93,'Z małego miasta wyjeżdża wiele młodych dorosłych. Jak może to po kilku latach wpłynąć na przyrost naturalny?',
    'Może urodzić się mniej dzieci, bo zostało mniej potencjalnych rodziców.',
    'Każdy wyjazd od razu liczy się jako zgon.|Każdy wyjazd zwiększa liczbę urodzeń o jeden.|Liczba zgonów zawsze spada do zera.|Od wyjazdu młodych dorosłych urodzeń zawsze przybywa.|Wyjazdy nie mogą w żaden sposób zmienić struktury wieku.',
    'Migracja zmienia skład ludności. Choć sam wyjazd nie wchodzi do PN, może wpłynąć na przyszłą liczbę urodzeń.');
  q('factors',93,'Który zestaw najlepiej wyjaśnia zróżnicowanie przyrostu naturalnego między regionami Polski?',
    'Wiek mieszkańców, migracje, kultura i sytuacja ekonomiczna',
    'Wyłącznie powierzchnia i wysokość nad poziomem morza|Liczba dróg, długość rzek i powierzchnia jezior|Liczba miast i kolejność ich nazw w atlasie|Tylko liczba sąsiednich województw i długość granic|Wyłącznie liczba mieszkańców bez uwzględnienia wieku',
    'Do porównania regionów przydają się dane o wieku, przemieszczaniu się ludzi, warunkach życia i zwyczajach.');
  q('legend',93,'Odczytaj legendę mapy z 2023 r. Co oznacza najciemniejszy niebieski kolor?',
    'Współczynnik poniżej −8‰','Współczynnik powyżej +1‰|Dokładnie 0‰|Od −5,9‰ do −4‰|Od −3,9‰ do −2‰|Od 0‰ do +1‰',
    'Najciemniejszy odcień zarezerwowano dla największej przewagi zgonów. Przykładowe −9‰ należy do tej klasy.','legend');
  q('legend-apply',93,'Przykładowy powiat miał współczynnik −4,7‰. W którym przedziale legendy mieści się ten wynik?',
    'Od −5,9‰ do −4‰','Poniżej −8‰|Od −8‰ do −6‰|Od −3,9‰ do −2‰|Od −1,9‰ do 0‰|Powyżej +1‰',
    'Na osi liczb −4,7 leży między −5,9 i −4. Zwróć uwagę na minusy przy obu końcach przedziału.','legend');
  q('legend-warm',93,'Który z podanych wyników powiatu odpowiada pomarańczowemu polu „powyżej 1‰” w legendzie?',
    '+1,7‰','+1,0‰|+0,7‰|0‰|−1,7‰|−8,5‰',
    'Powyżej 1‰ oznacza wartość większą niż 1‰. Wynik dokładnie +1,0‰ należy do sąsiedniego przedziału.','legend');
  q('lowest',94,'W którym województwie współczynnik przyrostu naturalnego był w 2023 r. najniższy według ramki „Polska w pigułce”?',
    'W świętokrzyskim','W małopolskim|W podkarpackim|W pomorskim|W wielkopolskim|W mazowieckim',
    'Województwo świętokrzyskie miało −6,1‰. To niższy wynik niż średnio w Polsce, gdzie było −3,6‰.');
  q('highest',94,'Które województwo miało w 2023 r. najwyższą wartość współczynnika, choć nadal ujemną?',
    'Małopolskie','Świętokrzyskie|Podkarpackie|Pomorskie|Dolnośląskie|Łódzkie',
    'Najwyższą wartość miało małopolskie, −1,3‰. Spośród liczb ujemnych większa jest ta bliższa zeru.');
  q('locate',94,'Jakie województwa zaznaczono na mapie kolejno numerami 1 i 2?',
    'Świętokrzyskie i małopolskie','Małopolskie i świętokrzyskie|Śląskie i małopolskie|Świętokrzyskie i podkarpackie|Łódzkie i śląskie|Lubelskie i podkarpackie',
    'Numer 1 leży w regionie Kielc. Numer 2 wskazuje województwo z Krakowem, przy południowej granicy kraju.','regions');
  q('distance',94,'O ile promili różniły się współczynniki dwóch wyróżnionych województw w 2023 r.?',
    'O 4,8‰','O 7,4‰|O 1,3‰|O 2,5‰|O 3,6‰|O 6,1‰',
    'Oba wyniki są ujemne. Odległość między −6,1‰ i −1,3‰ wynosi 6,1 − 1,3 = 4,8‰.','regions');
  q('levels',94,'W pewnym powiecie przyrost był dodatni. W tym samym roku najwyższy wynik wśród województw wynosił −1,3‰. Jak pogodzić te informacje?',
    'Dodatni wynik powiatu może wystąpić w województwie z ujemnym wynikiem.',
    'Każdy powiat ma dokładnie taki wynik jak województwo.|Wynik województwa to najwyższy wynik jego powiatu.|Dodatni wynik jednego powiatu gwarantuje dodatni wynik województwa.|Powiaty i województwa zawsze mają przeciwne znaki.|Do wyniku województwa wlicza się tylko powiaty z dodatnim wynikiem.',
    'Dla całego województwa sumuje się urodzenia i zgony ze wszystkich powiatów. W innych powiatach przewaga zgonów mogła być większa.');


  unit('europe','Polska na tle Europy','Czytaj wykresy, porządkuj państwa i sprawdzaj, które wnioski wynikają z danych.','94');
  function eu(key,prompt,answer,wrong,why,fig,context){q(key,94,prompt,answer,wrong,why,fig,context);}
  eu('fifties','Jaki przyrost naturalny przeważał w państwach europejskich w latach 50. i 60. XX w.?',
    'Dodatni w niemal wszystkich państwach',
    'Ujemny w niemal wszystkich państwach|Równy zeru w każdym państwie|Dodatni tylko w Polsce i Bułgarii|Ujemny wyłącznie w całej Europie Zachodniej|Dodatni wyłącznie na południu kontynentu',
    'W większości państw Europy rodziło się wtedy więcej osób, niż umierało. Tempo zmian było jednak różne.');
  eu('difference','Jak w latach 50. i 60. XX w. wypadała Europa Środkowa i Wschodnia na tle Zachodniej pod względem współczynnika przyrostu naturalnego?',
    'Wartości bywały nawet dwa razy wyższe niż na zachodzie.',
    'Wartości były zawsze o połowę niższe niż na zachodzie.|We wszystkich krajach były takie same.|Wartości były tam zawsze ujemne, a na zachodzie dodatnie.|Wartości wynosiły we wszystkich krajach dokładnie 0‰.|Współczynnik był wszędzie dokładnie o 2‰ większy.',
    'W 1950 r. Polska osiągała 19,1‰, a Włochy 9,8‰. Widać, że różnica mogła być niemal dwukrotna.');
  eu('rank','Ułóż państwa od najwyższego do najniższego współczynnika w 1950 r.',
    'Polska, Bułgaria, Włochy, Irlandia',
    'Polska, Bułgaria, Irlandia, Włochy|Bułgaria, Polska, Włochy, Irlandia|Irlandia, Włochy, Bułgaria, Polska|Polska, Włochy, Bułgaria, Irlandia|Bułgaria, Włochy, Polska, Irlandia',
    'Odczytaj słupki od najdłuższego. Kolejność wartości to 19,1‰, 15‰, 9,8‰, 8,6‰.','europe1950');
  eu('double','W 1950 r. jeden kraj miał współczynnik 9,8‰. Który wynik z wykresu był najbliższy jego dwukrotności?',
    'Polska, 19,1‰','Bułgaria, 15‰|Włochy, 9,8‰|Irlandia, 8,6‰|Polska i Bułgaria były równie blisko.|Bułgaria i Irlandia były równie blisko.',
    'Dwa razy 9,8‰ daje 19,6‰. Polska miała 19,1‰, czyli zaledwie o 0,5‰ mniej.','europe1950');
  eu('gap','O ile promili wyższy był w 1950 r. współczynnik w Polsce niż w Bułgarii?',
    'O 4,1‰','O 1,2‰|O 3,1‰|O 5,2‰|O 9,3‰|O 34,1‰',
    'Odejmij niższą wartość od wyższej. 19,1 − 15 = 4,1.','europe1950');
  eu('closest','Która para państw miała w 1950 r. najbardziej zbliżone wartości współczynnika?',
    'Włochy i Irlandia','Polska i Bułgaria|Polska i Irlandia|Polska i Włochy|Bułgaria i Irlandia|Bułgaria i Włochy',
    'Wartości 9,8‰ i 8,6‰ różnią się tylko o 1,2‰. Każda inna para różni się bardziej.','europe1950');
  eu('limitations','Co można rozstrzygnąć wyłącznie na podstawie tego wykresu z 1950 r.?',
    'Gdzie nadwyżka urodzeń na 1000 mieszkańców była największa?',
    'W którym kraju urodziło się najwięcej dzieci w liczbach bezwzględnych?|Ilu mieszkańców miały Włochy?|Ile osób zmarło w Irlandii?|Ilu ludzi wyjechało z Polski?|Który kraj miał najwyższą gęstość zaludnienia?',
    'Wykres podaje wynik na 1000 osób. Do ustalenia liczby urodzeń lub zgonów potrzeba dodatkowych danych.','europe1950');
  eu('narrow','Jak do lat 80. XX w. zmieniła się różnica między współczynnikami w środkowej i wschodniej części Europy a wartościami na zachodzie?',
    'Zmalała w porównaniu z latami 50. i 60.',
    'W każdym kraju wzrosła dokładnie dwukrotnie.|Nie zmieniła się od lat 50.|Wszystkie państwa uzyskały dokładnie taki sam wynik.|Wszędzie osiągnęła 20‰.|Zniknęła, bo wszystkie państwa miały zerowy przyrost.',
    'W Europie przyrost naturalny stopniowo spadał. W latach 80. różnice między tymi częściami kontynentu były już mniejsze.');
  eu('later','Jaką sytuację podręcznik opisuje dla większości państw Europy Środkowej i Wschodniej w ostatnich latach omawianego okresu?',
    'Liczba zgonów była większa od liczby urodzeń.',
    'Liczba urodzeń wszędzie dwukrotnie przewyższała zgony.|W każdym kraju urodzeń było tyle samo co zgonów.|Każdy kraj notował wyż podobny do powojennego.|Przyrost naturalny stale przekraczał +15‰.|Wszystkie kraje miały więcej urodzeń niż zgonów.',
    'W większości krajów tej części Europy wystąpił ujemny przyrost naturalny. Oznacza to przewagę zgonów.');
  eu('western','Które trzy państwa podręcznik wymienia jako przykłady ujemnego przyrostu naturalnego poza Europą Środkową i Wschodnią?',
    'Niemcy, Portugalia i Włochy','Niemcy, Irlandia i Włochy|Portugalia, Irlandia i Szwajcaria|Francja, Belgia i Holandia|Włochy, Islandia i Irlandia|Dania, Szwecja i Norwegia',
    'Na końcu tekstu wymieniono Niemcy, Portugalię i Włochy. Ujemny przyrost dotyczy różnych części kontynentu.');
  eu('burden','Dlaczego przy tej samej liczbie urodzeń dodatkowe zgony w czasie pandemii obniżały współczynnik przyrostu naturalnego? Załóż stałą liczbę ludności we wzorze.',
    'Większa liczba zgonów zmniejsza różnicę U − Z.',
    'Zgony dodaje się do liczby urodzeń.|Zgony zwiększają różnicę U − Z.|Większa liczba zgonów zmienia promile na procenty.|Przy niezmienionych urodzeniach wynik musi być stały.|Przyrost naturalny uwzględnia wyłącznie wyjazdy.',
    'Gdy od tej samej liczby urodzeń odejmujemy więcej zgonów, otrzymujemy mniejszy wynik. Przy tej samej ludności maleje też współczynnik.');
  eu('bg-low','W którym z trzech lat pokazanych na wykresie Bułgaria miała najniższy współczynnik przyrostu naturalnego?',
    'Tylko w 2021 r.','Tylko w 2019 r.|Tylko w 2023 r.|W 2019 i 2021 r. jednakowo|W 2021 i 2023 r. jednakowo|We wszystkich trzech latach jednakowo',
    'Najniżej leży punkt −9,5‰. Spośród liczb ujemnych mniejsza jest ta bardziej oddalona od zera.','bulgaria');
  eu('bg-fall','O ile obniżył się współczynnik w Bułgarii między 2019 a 2021 r. według wartości z tekstu?',
    'O 2,8‰','O 0,1‰|O 1,8‰|O 2,7‰|O 3,2‰|O 16,2‰',
    'Od −6,7‰ do −9,5‰ jest 2,8‰ w dół. Zmiana ma znak minus, a wielkość spadku to 2,8‰.','bulgaria');
  eu('bg-rise','Jak zmienił się współczynnik Bułgarii od 2021 do 2023 r. według liczb przytoczonych w tekście?',
    'Wzrósł o 2,7‰.','Spadł o 2,7‰.|Wzrósł o 2,8‰.|Spadł o 0,1‰.|Wzrósł o 16,3‰.|Nie zmienił się.',
    '−6,8 − (−9,5) = +2,7. Jest to wzrost, choć końcowy wynik nadal pozostaje ujemny.','bulgaria');
  eu('bg-return','Sprawdź zdanie „W 2023 r. Bułgaria dokładnie wróciła do wyniku z 2019 r.”. Która ocena jest poprawna?',
    'Nie. Wynik był o 0,1‰ niższy.',
    'Tak. Oba wyniki to −6,7‰.|Nie. Wynik był o 0,1‰ wyższy.|Tak. Oba wyniki to −6,8‰.|Nie. Wynik był o 2,7‰ niższy.|Nie. Wynik był o 2,8‰ wyższy.',
    'W 2019 r. zanotowano −6,7‰, a w 2023 r. −6,8‰. Wynik był bardzo podobny, ale odrobinę niższy.','bulgaria');
  eu('bg-country','Polska miała w 2023 r. −3,6‰, a Bułgaria −6,8‰. Gdzie przewaga zgonów na 1000 osób była większa i o ile?',
    'W Bułgarii o 3,2‰','W Polsce o 3,2‰|W Polsce o 10,4‰|W Bułgarii o 10,4‰|W Bułgarii o 0,2‰|Była jednakowa.',
    'W Bułgarii zgony przeważały o 6,8 na tysiąc, a w Polsce o 3,6. Różnica to 6,8 − 3,6 = 3,2.');
  eu('poland-change','W 1950 r. Polska miała +19,1‰, a w 2023 r. −3,6‰. O ile promili zmalał współczynnik?',
    'O 22,7‰','O 15,5‰|O 19,1‰|O 3,6‰|O 16,5‰|O 21,7‰',
    'Od +19,1‰ do zera jest 19,1‰. Potem schodzimy o kolejne 3,6‰. Łącznie 22,7‰.');
  eu('chart-lines','Znajdź zdanie sprzeczne z układem linii na końcu wykresu z 2023 r.',
    'Bułgaria miała wynik wyższy od Szwajcarii.','Irlandia wyprzedzała Szwajcarię.|Litwa miała wynik niższy niż Irlandia.|Szwajcaria miała wynik wyższy od Litwy.|Irlandia wyprzedzała Bułgarię.|Litwa i Bułgaria miały wyniki niższe od Szwajcarii.',
    'Na prawym końcu wykresu z podręcznika najwyżej leży linia Irlandii. Poniżej jest Szwajcaria, a jeszcze niżej Litwa i Bułgaria.','ranking');
  eu('factor-two','W pewnym europejskim kraju na początku lat 80. rodziło się 200 tys. dzieci rocznie. Jaką liczbę oznaczałoby zmniejszenie liczby urodzeń dokładnie o połowę?',
    '100 tys.','50 tys.|150 tys.|180 tys.|198 tys.|400 tys.',
    'Połowa z 200 tys. to 100 tys. To przykład pokazujący skalę zmian opisywaną w podpisie fotografii na s. 94.');
  eu('conclusion','Oceniasz zdanie „Skoro w Europie rodzi się mniej dzieci, to w każdym jej państwie liczba ludności musi spadać”. Która odpowiedź jest najlepsza?',
    'Trzeba jeszcze znać liczbę zgonów oraz przyjazdów i wyjazdów.',
    'Spadek liczby urodzeń zawsze oznacza ujemny przyrost naturalny.|Liczba ludności zależy tylko od urodzeń.|Wszystkie państwa mają taki sam współczynnik.|Migracje nie mają wpływu na liczbę mieszkańców kraju.|Jeśli rodzi się mniej dzieci, liczba ludności zawsze rośnie.',
    'Mniej urodzeń niż rok wcześniej nie musi oznaczać mniej urodzeń niż zgonów. Ponadto mieszkańców może przybywać dzięki migracjom.');

  const all=sets.flatMap(m=>m.questions.map(question=>({...question,sourceId:m.id})));
  window.QUIZ_MODULES.push(...sets,{
    id:'pop-mix',grade:7,subjectId:'geography',topicId,subject:'Geografia · demografia',
    title:'Sprawdzian z całego tematu',description:'Wylosuj po 4 pytania z każdej części albo rozwiąż wszystkie 100.',
    sourcePages:'91–94',kind:'text',isAggregate:true,questions:all
  });
})();
