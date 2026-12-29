/* Klasa 7, rozdział IV, temat 4, s. 96–100. Identyfikatory są częścią historii graczy. */
(() => {
  'use strict';
  const parts=[];
  let part;
  function unit(id,title,description,sourcePages) {
    part={id:'health-'+id,grade:7,subjectId:'biology',topicId:'biology-health',
      subject:'Biologia · układ krążenia',title,description,sourcePages,kind:'text',questions:[]};
    parts.push(part);
  }
  function ask(key,sourcePage,prompt,name,wrong,explanation,healthFigure,context) {
    const id=part.id+'-'+key;
    const wrongOptions=typeof wrong==='string'?wrong.split('|'):wrong.filter(x=>x!==name);
    if(wrongOptions.length<5||new Set([name,...wrongOptions]).size!==wrongOptions.length+1)throw Error(id);
    part.questions.push({id,sourcePage,kind:'text',category:part.title,prompt,name,wrongOptions,explanation,healthFigure,context});
  }

  const abc=['Tylko A','Tylko B','Tylko C','A i B','A i C','B i C'];
  const roman=['Tylko I','Tylko II','Tylko III','I i II','I i III','II i III'];
  const pairs=['I i II','I i III','I i IV','II i III','II i IV','III i IV'];
  const problems=['Miażdżyca','Nadciśnienie tętnicze','Niedokrwistość','Białaczka','Hemofilia','Zawał serca'];
  const [plaque,pressure,anemia,leukemia,hemophilia,infarct]=problems;
  const terms=['Cholesterol','Hemoglobina','Fibrynogen','Żelazo','Błonnik pokarmowy','Witamina B12'];
  const actions=['Angioplastyka','Pomostowanie tętnic wieńcowych','Przeszczepienie szpiku','Morfologia krwi','Chemioterapia','Pomiar ciśnienia'];
  const [expand,bridge]=actions;
  const tests=['WBC','RBC','HGB','HCT','PLT','OB'];
  const names=['Liczba leukocytów','Liczba erytrocytów','Stężenie hemoglobiny','Hematokryt','Liczba płytek krwi','Odczyn Biernackiego'];
  const processes=['Transport tlenu','Krzepnięcie krwi','Obrona przed drobnoustrojami','Tłoczenie krwi do aorty','Zmiana średnicy tętnicy','Wytwarzanie niektórych hormonów'];
  function order(key,page,prompt,items,explanation,figure){
    const [a,b,c]=items;
    const seq=[[a,b,c],[a,c,b],[b,a,c],[b,c,a],[c,a,b],[c,b,a]].map(o=>o.join(' → '));
    ask(key,page,prompt,seq[0],seq,explanation,figure);
  }
  unit('habits','Zdrowe nawyki i czynniki ryzyka','Oceń codzienne wybory. Odróżnij nawyki od cech dziedzicznych i poznaj rolę cholesterolu.','96–97');
  ask('goal',96,'Na czym polega profilaktyka chorób układu krwionośnego?','Na zmniejszaniu ryzyka chorób i ich wczesnym wykrywaniu',
    'Na leczeniu wyłącznie powikłań|Na ustalaniu grupy krwi po każdym wysiłku|Na badaniu tylko osób z silnym bólem|Na rozpoznawaniu chorób wyłącznie po wyglądzie|Na zastępowaniu wszystkich badań aktywnością',
    'Profilaktyka obejmuje codzienne nawyki oraz badania kontrolne, które pomagają zauważyć zmiany odpowiednio wcześnie.');
  ask('risk',96,'Co oznacza określenie „czynnik ryzyka”?','Okoliczność zwiększającą prawdopodobieństwo choroby',
    'Pierwszy objaw choroby|Wynik potwierdzający chorobę|Pewność wystąpienia choroby|Wyłącznie dziedziczną przyczynę choroby|Skutek już przebytej choroby',
    'Ryzyko opisuje szansę wystąpienia choroby. Predyspozycje czy złe nawyki mogą ją zwiększać, ale nie przesądzają o wyniku.');
  ask('fixed',96,'Których dwóch czynników z tabeli człowiek nie może zmienić swoimi codziennymi wyborami?','I i III',pairs,
    'Starszy wiek i odziedziczone predyspozycje należą do czynników niezależnych od naszych decyzji.','risk');
  ask('change',96,'Które dwa punkty dotyczą zachowań, na które możemy wpływać?','II i IV',pairs,
    'Można unikać palenia i zamienić część czasu spędzanego na siedząco na aktywność.','risk');
  ask('family',96,'Dlaczego ruch i dieta nadal mają znaczenie, gdy w rodzinie występowały choroby serca?','Oprócz genów na ryzyko wpływają także nawyki.',
    'Dieta całkowicie zmienia odziedziczone geny.|Predyspozycje rodzinne nigdy nie mają znaczenia.|Ruch usuwa każde ryzyko chorób.|Wszystkie choroby serca mają tę samą przyczynę.|Nawyki wpływają jedynie na grupę krwi.',
    'Na wiek i geny nie mamy wpływu. Nadal możemy dbać o ruch, sposób odżywiania i unikanie używek.');
  ask('conditions',96,'Która para obejmuje dwa problemy zdrowotne wymienione wśród czynników ryzyka chorób serca i naczyń?','Cukrzyca i nadciśnienie tętnicze',
    'Nadciśnienie i krótkowzroczność|Otyłość i dalekowzroczność|Hemofilia i cukrzyca|Cukrzyca i katar sienny|Hemofilia i krótkowzroczność',
    'Cukrzyca i nadciśnienie mogą niekorzystnie wpływać na naczynia krwionośne. Podręcznik wymienia też otyłość.');
  ask('balanced',96,'Kto w opisanej sytuacji łączy regularny ruch z wybieraniem ryb i warzyw?','Tylko C',abc,
    'Osoba C dba o oba elementy. Osoba A dużo spaceruje, a B uwzględnia w jadłospisie kasze i warzywa.','habits');
  ask('move',96,'Kto ma już w jadłospisie kasze i warzywa, ale szczególnie skorzystałby na częstszym ruchu?','Tylko B',abc,
    'W wierszu B widać małą aktywność. Przykładową zmianą może być regularny spacer.','habits');
  ask('food',96,'Która osoba mogłaby zachować codzienne spacery, a zmienić wybór słonych i smażonych przekąsek?','Tylko A',abc,
    'W wierszu A uwagę zwracają frytki i chipsy. Alternatywą mogą być np. warzywa i niesolone orzechy.','habits');
  ask('snack',96,'Który zestaw dostarcza jednocześnie błonnika i korzystnych tłuszczów roślinnych?','Jabłko i niesolone orzechy',
    'Woda i jajko|Jogurt naturalny i woda|Sok przecedzony i mleko|Jajko i plaster sera|Chudy twaróg i woda',
    'W jabłku i orzechach jest błonnik, a orzechy dostarczają także tłuszczów nienasyconych.');
  ask('fats',96,'Jakie źródła tłuszczu poleca podręcznik w diecie sprzyjającej naczyniom?','Płynne oleje roślinne, ryby i orzechy',
    'Smalec, masło i boczek|Masło, śmietana i słonina|Tłuste wędliny, smalec i masło|Boczek, śmietana i tłuste mięso|Słonina, masło i tłuste wędliny',
    'Znaczenie ma rodzaj tłuszczu. Ryby, orzechy i oleje roślinne są źródłami korzystnych tłuszczów nienasyconych.');
  ask('moderate',96,'Który skutek regularnego, umiarkowanego wysiłku opisano w podręczniku?','Serce może kurczyć się silniej i sprawniej zaopatrywać tkanki w tlen.',
    'Tkanki przestają zużywać tlen.|Serce przestaje odpoczywać między skurczami.|Krew zaczyna omijać płuca.|Płytki krwi przejmują transport tlenu.|Tętnice zaczynają prowadzić krew do serca.',
    'Regularny ruch trenuje serce. Sprawna pompa pomaga dostarczać tlen pracującym mięśniom.');
  ask('school',96,'Która zmiana bezpośrednio ogranicza siedzący tryb życia w dniu szkolnym?','Spacer do szkoły i korzystanie ze schodów',
    'Sprawdzanie pulsu w czasie oglądania filmu|Zamiana krzesła na fotel|Zamiana gry komputerowej na film|Jazda windą zamiast wejścia po schodach|Czytanie w autobusie zamiast spaceru',
    'Spacer i schody wprowadzają umiarkowany ruch do stałego planu dnia.');
  ask('stimulants',96,'Które dwa skutki dla krążenia wiążą się z paleniem papierosów i piciem alkoholu?','Wzrost ciśnienia i zaburzenia rytmu serca',
    'Zmiana grupy krwi i czynnika Rh|Zanik hemoglobiny i zmiana grupy krwi|Zwiększenie ilości błonnika i spadek ryzyka miażdżycy|Wzmocnienie mięśnia sercowego i zastawek|Trwałe obniżenie ciśnienia i ochrona tętnic',
    'Używki mogą zaburzać pracę serca i wpływać na ciśnienie krwi. Ich unikanie stanowi element profilaktyki.');
  ask('stress',97,'Która para zachowań może sprzyjać podwyższonemu stężeniu cholesterolu we krwi?','Palenie papierosów i brak aktywności',
    'Codzienne spacery i odpoczynek|Jedzenie warzyw i jazda na rowerze|Regularny ruch i unikanie dymu|Pływanie i spożywanie błonnika|Ograniczenie fast foodów i spacery',
    'Do czynników ryzyka należą też długotrwały stres i niewłaściwa dieta.');
  ask('name',97,'Jaki związek współtworzy błony komórek zwierzęcych i jest potrzebny do syntezy części hormonów?',terms[0],terms,
    'Cholesterol to lipid pełniący potrzebne funkcje. Zbyt wysokie stężenie we krwi może szkodzić tętnicom.');
  ask('role',97,'Które zadanie, oprócz udziału w budowie błon, spełnia cholesterol w organizmie?',processes[5],processes,
    'Z cholesterolu organizm może wytwarzać niektóre hormony. Tlen przenosi hemoglobina.');
  ask('fiber',97,'Który składnik warzyw, owoców i produktów pełnoziarnistych pomaga dbać o właściwe stężenie cholesterolu?',terms[4],terms,
    'Pokarmy bogate w błonnik są częścią diety korzystnej dla naczyń krwionośnych.');
  ask('meaning',97,'Które zdanie trafnie podsumowuje rolę cholesterolu?','Jest potrzebny, a jego nadmiar może sprzyjać powstawaniu blaszek w tętnicach.',
    'Występuje tylko u osób chorych.|Służy jedynie do transportu tlenu.|Każda jego ilość prowadzi do zawału.|Jest komórką układu odpornościowego.|Im go więcej, tym szersze stają się tętnice.',
    'Cholesterol ma swoje zadania w komórkach. Problemem może być nadmierne gromadzenie się go w ścianach tętnic.');
  ask('control',97,'Które badanie bezpośrednio odpowie na pytanie o stężenie cholesterolu we krwi?','Oznaczenie cholesterolu w próbce krwi',
    'Pomiar tętna|Samo oznaczenie hemoglobiny|Pomiar ciśnienia krwi|Oznaczenie liczby płytek|Pomiar szybkości opadania erytrocytów',
    'Cholesterol oznacza się w badaniu krwi. Z samej liczby krwinek lub pomiaru tętna nie można odczytać tego stężenia.');

  unit('arteries','Miażdżyca i nadciśnienie','Zobacz, co dzieje się w tętnicy. Powiąż niedokrwienie z zawałem i rozpoznaj skutki nadciśnienia.','97–99');
  ask('plaque',98,'Jak nazywa się choroba, w której złogi w ścianach tętnic tworzą blaszki?',plaque,problems,
    'Blaszki miażdżycowe zwężają światło tętnicy i zmniejszają sprężystość jej ściany.');
  ask('contents',98,'Co może gromadzić się w uszkodzonej ścianie tętnicy i wchodzić w skład blaszki miażdżycowej?','Związki tłuszczowe, w tym cholesterol',
    'Wyłącznie cząsteczki tlenu|Wyłącznie woda z osocza|Błonnik z przewodu pokarmowego|Tylko zdrowe erytrocyty|Pęcherzyki powietrza z płuc',
    'Blaszka zawiera między innymi cholesterol. W miarę jej wzrostu pozostaje mniej miejsca dla krwi.');
  ask('lumen',98,'Co w opisie naczynia oznacza wyrażenie „światło tętnicy”?','Przestrzeń wewnątrz tętnicy, przez którą płynie krew',
    'Zewnętrzną część ściany|Grubość warstwy mięśniowej|Barwę przepływającej krwi|Złóg w ścianie|Miejsce powstawania erytrocytów',
    'Zwężenie światła oznacza zmniejszenie przestrzeni dostępnej dla przepływającej krwi.');
  ask('open',98,'W której tętnicy jest najwięcej wolnego miejsca dla przepływającej krwi?','Tylko B',abc,
    'W B całe wnętrze pozostaje otwarte. W A część miejsca zajmuje blaszka, a w C przepływ jest zablokowany.','arteries');
  ask('part',98,'W którym przekroju blaszka już zwęża tętnicę, ale krew wciąż może przepływać?','Tylko A',abc,
    'W A obok złogu wciąż jest białe pole. Prześwit naczynia jest mniejszy niż w B.','arteries');
  ask('blocked',98,'Gdzie zakrzep zamknął pozostałą część światła naczynia?','Tylko C',abc,
    'W C zaznaczony kreskami zakrzep wypełnia przestrzeń obok blaszki. Brakuje wolnego przejścia dla krwi.','arteries');
  order('sequence',98,'Jak ułożyć te trzy obrazy, zaczynając od tętnicy bez złogów, a kończąc na zamkniętej?',
    ['B','A','C'],'W B tętnica jest drożna, w A zwężona przez blaszkę, w C zamknięta przez zakrzep. To jeden z możliwych przebiegów.','arteries');
  ask('diff',98,'Na czym polega różnica między blaszką miażdżycową a zakrzepem?','Blaszka to złóg w ścianie, a zakrzep powstaje wskutek krzepnięcia krwi w naczyniu.',
    'To dwie nazwy tej samej zmiany.|Blaszka jest krwinką, a zakrzep hormonem.|Blaszka powstaje wyłącznie w żyłach, a zakrzep tylko w sercu.|Zakrzep zawsze poszerza tętnicę.|Blaszka to skupisko płytek krwi na skórze.',
    'Zakrzep może się utworzyć przy uszkodzonej blaszce i dodatkowo utrudnić albo zatrzymać przepływ.','arteries');
  ask('supply',98,'Jak nazywają się tętnice odżywiające sam mięsień sercowy?','Tętnice wieńcowe',
    'Tętnice płucne|Żyły główne|Tętnice nerkowe|Żyły płucne|Tętnice szyjne',
    'Naczynia wieńcowe oplatają serce. Tętnice wieńcowe doprowadzają tlen i składniki odżywcze do jego mięśnia.');
  ask('coronary',98,'Jak nazywa się choroba związana z niedostatecznym ukrwieniem serca, często wskutek miażdżycy jego tętnic?','Choroba wieńcowa',
    'Niedokrwistość|Białaczka|Hemofilia|Żylaki nóg|Niewydolność nerek',
    'W chorobie wieńcowej mięsień sercowy otrzymuje za mało krwi w stosunku do potrzeb. Może to wynikać ze zwężenia tętnic wieńcowych.');
  ask('infarct',98,'Jak nazywa się obumarcie części mięśnia sercowego wskutek zbyt małego dopływu krwi?',infarct,problems,
    'Przy długim i ciężkim niedokrwieniu komórki mięśnia sercowego mogą obumrzeć. Jest to zawał serca.');
  order('flow',98,'Ułóż możliwy ciąg wydarzeń prowadzący do zawału serca.',
    ['zamknięcie tętnicy wieńcowej','niedobór tlenu w mięśniu','obumarcie komórek serca'],
    'Zablokowany dopływ krwi odcina dostawy tlenu do fragmentu mięśnia sercowego. Długie niedokrwienie może skończyć się martwicą.');
  ask('balloon',98,'Jak nazywa się zabieg P, który poszerza zwężone miejsce za pomocą balonika?',expand,actions,
    'Podczas angioplastyki lekarz poszerza światło tętnicy. W tym modelu balonik znajduje się wewnątrz naczynia.','bypass');
  ask('graft',98,'Jak nazywa się zabieg R, w którym krew może ominąć zwężony fragment?',bridge,actions,
    'Pomost, zwany bajpasem, łączy odcinki przed zwężeniem i za nim, tworząc dodatkową drogę.','bypass');
  ask('risk',99,'Który opis w tabeli odpowiada nadciśnieniu tętniczemu?','D',
    'A|B|C|A i B|B i C',
    'O nadciśnieniu świadczy utrzymujące się podwyższone ciśnienie. Miażdżyca z opisu A jest inną chorobą.','issues');
  ask('persistent',99,'U kogo odnotowano wyższe ciśnienie podczas każdego z pokazanych pomiarów?','Tylko M',
    'Tylko K|Tylko L|K i M|L i M|K i L',
    'U M wszystkie pokazane pomiary są podwyższone. Wymaga to oceny lekarskiej, a sama tabela służy ćwiczeniu obserwacji.','pressure');
  ask('one',99,'Która osoba miała podwyższony tylko pierwszy z pokazanych pomiarów?','Tylko L',
    'Tylko K|Tylko M|K i L|K i M|L i M',
    'W wierszu L dwa następne pomiary są typowe. Pojedynczy wyższy wynik nie przesądza o nadciśnieniu.','pressure');
  ask('salt',99,'Nadmiar którego dodatku do potraw sprzyja nadciśnieniu ze względu na zawartość sodu?','Soli kuchennej',
    'Świeżej natki pietruszki|Koperku|Soku z cytryny|Świeżej bazylii|Cynamonu',
    'W soli jest sód. W profilaktyce nadciśnienia warto ograniczać dosalanie i produkty o dużej zawartości soli.');
  ask('damage',99,'Który zestaw zawiera wyłącznie powikłania nadciśnienia pokazane na ilustracji ze strony 99?','Udar mózgu, zawał serca i niewydolność nerek',
    'Udar mózgu, zawał serca i hemofilia|Zaburzenia widzenia, anemia z braku żelaza i białaczka|Zawał serca, białaczka i udar mózgu|Niewydolność nerek, hemofilia i uszkodzenie oka|Uszkodzenie naczyń, udar mózgu i białaczka',
    'Nadciśnienie może uszkadzać naczynia w różnych narządach. Poza wymienionymi powikłaniami może też prowadzić do zaburzeń widzenia.');
  ask('quiet',99,'Co łączy wczesną miażdżycę i nadciśnienie tętnicze?','Mogą rozwijać się bez wyraźnych objawów.',
    'Zawsze zaczynają się od silnego bólu.|Obie choroby wynikają z niedoboru żelaza.|Można je rozpoznać po samym OB.|Obie polegają na braku białek krzepnięcia.|Zawsze towarzyszy im duża liczba leukocytów.',
    'Samopoczucie nie wystarcza do wykluczenia zmian. Dlatego w profilaktyce mają znaczenie pomiary ciśnienia oraz badania, np. cholesterolu.');


  unit('cells','Anemia i białaczka','Porównaj obrazy krwi. Wyjaśnij, dlaczego mniejsza ilość hemoglobiny wpływa na wydolność, a liczba krwinek nie mówi wszystkiego.','98–100');
  const klm=['Tylko K','Tylko L','Tylko M','K i L','K i M','L i M'];
  const elements=['Erytrocyty','Leukocyty','Płytki krwi','Przeciwciała','Białka krzepnięcia','Hormony'];
  ask('name',98,'Jak brzmi druga nazwa anemii?',anemia,problems,
    'Niedokrwistość i anemia oznaczają to samo. Charakterystyczne jest zbyt niskie stężenie hemoglobiny.');
  ask('cargo',98,'Którego białka jest za mało we krwi w niedokrwistości?', 'Hemoglobiny',
    'Fibryny|Fibrynogenu|Kolagenu|Jednego z przeciwciał|Jednego z czynników krzepnięcia',
    'Hemoglobina jest czerwonym barwnikiem w erytrocytach. Jej zadanie to wiązanie tlenu.');
  ask('location',98,'Które elementy krwi zawierają hemoglobinę odpowiedzialną za przenoszenie tlenu?',elements[0],elements,
    'Erytrocyty to czerwone krwinki. Hemoglobina w ich wnętrzu wiąże tlen w płucach i oddaje go w tkankach.');
  ask('effect',98,'Które zadanie krwi jest bezpośrednio utrudnione, gdy spada stężenie hemoglobiny?',processes[0],processes,
    'Mniej hemoglobiny oznacza mniejszą zdolność krwi do przenoszenia tlenu.');
  ask('iron',98,'Niedobór którego pierwiastka może utrudnić wytwarzanie hemoglobiny i wywołać anemię?','Żelazo',
    'Wapń|Sód|Jod|Chlor|Fluor',
    'Hemoglobina zawiera żelazo. Jego niedobór może ograniczyć wytwarzanie hemoglobiny.');
  ask('vitamin',98,'Która witamina należy do grupy wskazanej w podręczniku jako ważna w zapobieganiu niektórym postaciom niedokrwistości?','Witamina B12',
    'Witamina A|Witamina D|Witamina K|Witamina E|Witamina C',
    'Jedną z przyczyn anemii może być niedobór niektórych witamin z grupy B, np. B12.');
  ask('tired',98,'Jak wytłumaczyć szybkie męczenie się przy niedoborze hemoglobiny?','Do pracujących mięśni może docierać mniej tlenu.',
    'Płytki krwi przestają natleniać mięśnie.|Żyły płucne przenoszą wtedy powietrze.|Krwi zawsze przybywa tlenu.|Każdy erytrocyt zaczyna wytwarzać przeciwciała.|Powstaje więcej tlenu niż potrzebują mięśnie.',
    'Hemoglobina transportuje tlen. Jego mniejsza dostawa może ograniczać pracę mięśni i sprzyjać zmęczeniu.');
  order('chain',98,'Ułóż możliwe następstwa niedoboru żelaza w logicznej kolejności.',
    ['mniej hemoglobiny','słabszy transport tlenu','szybsze zmęczenie'],
    'Niedobór żelaza może utrudnić powstawanie hemoglobiny. Wtedy krew przenosi mniej tlenu, a wysiłek staje się trudniejszy.');
  ask('sample',98,'W którym modelu jest mniej erytrocytów niż w K, a liczba leukocytów jest taka sama jak w K?','Tylko L',klm,
    'Porównaj małe krążki. Jest ich mniej w L, a liczba komórek z ciemnym jądrem jest taka sama jak w K.','cells');
  ask('prevention',98,'Który zestaw produktów wymieniono na stronie 98 przy zapobieganiu niedokrwistości?','Mięso, jaja i warzywa liściaste',
    'Masło, smalec i olej|Chipsy, frytki i sól|Ryż, woda i miód|Mleko, masło i śmietana|Dżem, cukier i biały ryż',
    'Podręcznik podaje m.in. mięso, jaja i warzywa liściaste. Znaczenie ma urozmaicona dieta i ustalenie przyczyny niedoboru.');
  ask('compare',98,'Który opis w tabeli wskazuje zmianę typową dla niedokrwistości?','B','A|C|D|A i D|C i D',
    'Opis B dotyczy hemoglobiny. Opis C dotyczy powstawania nieprawidłowych białych krwinek.','issues');
  ask('leukemia',99,'W której chorobie zmiany genetyczne komórek szpiku prowadzą do namnażania nieprawidłowych białych krwinek?',leukemia,problems,
    'W białaczce nieprawidłowe komórki mogą wypierać prawidłowe komórki krwiotwórcze.');
  ask('tissue',99,'W jakim miejscu powstają nieprawidłowe krwinki w opisanym w podręczniku przykładzie białaczki?','W szpiku kostnym',
    'W świetle aorty|W ścianie tętnicy|W zastawkach żylnych|W pęcherzykach płucnych|W lewej komorze serca',
    'Szpik kostny odpowiada za powstawanie komórek krwi. Zmiany w komórkach szpiku mogą zakłócać ten proces.');
  ask('white',99,'Których elementów krwi może być szczególnie dużo w niektórych odmianach białaczki?',elements[1],elements,
    'Leukocyty to białe krwinki. W niektórych rodzajach białaczki ich liczba we krwi rośnie, ale nie jest to reguła dla każdej postaci.');
  ask('sample-white',99,'W którym modelu widać najwięcej komórek z ciemnym jądrem, oznaczających leukocyty?','Tylko M',klm,
    'Na rysunku M jest najwięcej leukocytów. Model pokazuje jedną z możliwych zmian i sam nie wystarczy do rozpoznania choroby.','cells');
  ask('counts',99,'Na których dwóch rysunkach liczba leukocytów jest taka sama mimo różnej liczby erytrocytów?','K i L',klm,
    'K i L zawierają po jednej komórce z ciemnym jądrem, ale w L jest mniej krążków oznaczających erytrocyty.','cells');
  ask('defence',99,'Dlaczego w białaczce duża liczba leukocytów nie musi oznaczać skutecznej odporności?','Nieprawidłowe komórki mogą źle pełnić funkcje obronne.',
    'Każdy leukocyt przenosi wyłącznie tlen.|Więcej leukocytów zawsze gwarantuje lepszą odporność.|Przeciwciała powstają wyłącznie w erytrocytach.|Leukocyty służą tylko do krzepnięcia.|Obrona organizmu zależy wyłącznie od płytek krwi.',
    'Liczy się też dojrzałość i sprawność komórek. Część komórek białaczkowych nie dojrzewa prawidłowo.');
  ask('signs',99,'Jakie objawy poza anemią wymienia podręcznik w opisie białaczki?','Krwawienia z dziąseł lub nosa i chudnięcie',
    'Wyłącznie ból nóg po spacerze|Tylko podwyższone ciśnienie|Jedynie zwężenie światła tętnicy|Tylko przyspieszenie tętna po biegu|Wyłącznie zmiany ilości cholesterolu',
    'Mogą wystąpić krwawienia lub utrata masy ciała. Takie objawy mają też inne możliwe przyczyny i nie pozwalają samodzielnie stwierdzić białaczki.');
  ask('therapy',99,'Który zestaw obejmuje dwie metody leczenia wymienione w podręczniku przy białaczce?','Chemioterapia i przeszczepienie szpiku',
    'Angioplastyka i pomostowanie|Pomiar ciśnienia i morfologia|Oznaczenie OB i pomiar tętna|Oznaczenie cholesterolu i pomostowanie|Angioplastyka i pomiar hematokrytu',
    'O wyborze leczenia decydują lekarze, uwzględniając rodzaj choroby. Badania diagnostyczne służą innemu celowi niż leczenie.');
  ask('lab',99,'Dlaczego okresowe badanie krwi może być przydatne we wczesnym wykrywaniu zaburzeń powstawania krwinek?','Może ujawnić nieprawidłową liczbę lub wygląd komórek.',
    'Zapobiega każdej zmianie genetycznej.|Automatycznie uzupełnia niedobory żelaza.|Zawsze wskazuje jedną chorobę.|Zastępuje wszystkie dalsze badania.|Przywraca komórkom prawidłowe dojrzewanie.',
    'Nieprawidłowy wynik może skłonić lekarza do zlecenia dalszych badań. Samo pobranie krwi nie zapobiega białaczce.');

  unit('bleeding','Krwawienia i krwotoki','Rozróżnij rodzaje utraty krwi. Połącz krzepnięcie z hemofilią i przećwicz zasady postępowania przy krwawieniu z nosa.','97');
  const categories=['Drobne krwawienie z naczyń włosowatych','Krwotok zewnętrzny','Krwotok wewnętrzny','Zakrzep w tętnicy','Blaszka miażdżycowa','Nadciśnienie tętnicze'];
  ask('reason',97,'Co bezpośrednio powoduje wypływ krwi z naczynia po skaleczeniu?','Przerwanie ciągłości ściany naczynia',
    'Zmiana grupy krwi|Zwiększenie ilości cholesterolu w posiłku|Zamknięcie zastawki żylnej|Powstanie blaszki w odległym naczyniu|Prawidłowe pobieranie tlenu w płucach',
    'Przez uszkodzoną ścianę krew wydostaje się z naczynia. Przy drobnym otarciu może tylko powoli się sączyć.');
  ask('surface',97,'Jakie naczynia najczęściej uszkadza się przy powierzchownym otarciu, z którego krew powoli się sączy?','Naczynia włosowate skóry',
    'Tętnice wieńcowe|Żyły główne|Tętnice płucne|Aortę|Żyły płucne',
    'Drobne naczynia włosowate leżą w skórze. Uszkodzenie ich przy otarciu zwykle daje niewielkie krwawienie.');
  ask('speed',97,'Po czym w szkolnym opisie odróżnisz drobne krwawienie od silnego krwotoku?','Po szybkości i obfitości utraty krwi',
    'Wyłącznie po wieku poszkodowanego|Po grupie krwi|Po samej barwie skóry|Po tym, czy rana znajduje się na ręce|Po tym, czy ktoś widzi ranę',
    'W podręczniku zestawiono powolne sączenie z szybkim, obfitym wypływem krwi. Krwotok może też przebiegać wewnątrz ciała.');
  ask('major',97,'Uszkodzenie których naczyń może prowadzić do szybkiej, dużej utraty krwi?','Zarówno tętnicy, jak i żyły',
    'Wyłącznie tętnicy|Wyłącznie żyły|Tylko drobnych naczyń włosowatych|Wyłącznie naczyń limfatycznych|Tylko tętnic w pobliżu serca',
    'Silny krwotok może nastąpić po przerwaniu tętnicy lub żyły. Nie trzeba określać rodzaju naczynia, żeby wezwać pomoc.');
  ask('external',97,'Krew szybko wypływa przez głęboką ranę na zewnątrz ciała. Które określenie najlepiej pasuje?',categories[1],categories,
    'Słowo „zewnętrzny” oznacza, że krew opuszcza ciało. Silny krwotok wymaga pilnej pomocy.');
  ask('internal',97,'Po urazie krew wydostała się z naczynia i gromadzi się w jamie brzusznej. Jak się to nazywa?',categories[2],categories,
    'To krwotok wewnętrzny. Krew wydostaje się z naczynia, lecz nie wypływa przez skórę.');
  ask('invisible',97,'Dlaczego krwotok wewnętrzny może być szczególnie trudny do zauważenia?','Krew może gromadzić się w ciele mimo braku widocznej rany.',
    'Występuje tylko w naczyniach włosowatych.|Ma zawsze bardzo małą objętość.|Krew pozostaje w nieuszkodzonym naczyniu.|Może wystąpić tylko podczas snu.|Zawsze widać go na ubraniu.',
    'Brak krwi na zewnątrz nie wyklucza groźnej utraty krwi. Podejrzenie krwotoku wewnętrznego wymaga pilnej pomocy.');
  ask('criterion',97,'Co decyduje o podziale krwotoków na wewnętrzne i zewnętrzne?','Miejsce, do którego wydostaje się krew',
    'Wyłącznie rodzaj uszkodzonego naczynia|Zawartość tlenu we krwi|Liczba krwinek białych|Wyłącznie czas trwania|Wartość tętna przed urazem',
    'Przy krwotoku zewnętrznym krew wypływa poza ciało, a przy wewnętrznym gromadzi się w jego wnętrzu.');
  ask('spot',97,'Która sytuacja najlepiej odpowiada niewielkiemu krwawieniu z naczyń włosowatych?','Tylko I',roman,
    'Powolne sączenie z otarcia w I odpowiada opisanemu w książce drobnemu krwawieniu.','loss');
  ask('outside',97,'Które opisy dotyczą sytuacji, w których krew widać na zewnątrz ciała?','I i II',roman,
    'W I widać krople, a w II szybki wypływ krwi przez ranę. W III krew gromadzi się wewnątrz ciała.','loss');
  ask('danger',97,'Które opisy wskazują na krwotok zewnętrzny lub wewnętrzny wymagający pilnej pomocy?','II i III',roman,
    'II oznacza gwałtowny wypływ, a III nagromadzenie krwi wewnątrz ciała. W obu sytuacjach trzeba pilnie wezwać pomoc pod numerem 112.','loss');
  ask('concealed',97,'Którą sytuację można przeoczyć, oceniając wyłącznie to, czy krew widać na skórze?','Tylko III',roman,
    'W III krew gromadzi się w jamie brzusznej. Ocenianie tylko wyglądu skóry byłoby niewystarczające.','loss');
  ask('cover',97,'Po ustaniu krwawienia drobne otarcie oczyszczono wodą i przykryto czystym plastrem. Jakie zadanie ma taki opatrunek?','Chroni uszkodzoną skórę przed zabrudzeniem.',
    'Zastępuje uszkodzoną ścianę tętnicy.|Przyspiesza obieg krwi w całym ciele.|Uzupełnia czynniki krzepnięcia we krwi.|Usuwa niedobór żelaza.|Wytwarza nowe płytki krwi.',
    'Po zatamowaniu krwawienia z małego otarcia można delikatnie opłukać ranę czystą wodą i zabezpieczyć ją plastrem. Silny krwotok wymaga pilnej pomocy.');
  ask('hemophilia',97,'W której chorobie występuje niedobór lub osłabione działanie określonych białek krzepnięcia?',hemophilia,problems,
    'Hemofilia jest zaburzeniem krzepnięcia. Krwawienie może być przedłużone nawet przy niewielkim urazie.');
  ask('clot',97,'Który proces jest bezpośrednio zaburzony w hemofilii?',processes[1],processes,
    'Białka nazywane czynnikami krzepnięcia pomagają wytworzyć trwały skrzep. Gdy działają zbyt słabo, trudniej zatrzymać krwawienie.');
  ask('proteins',97,'Dlaczego w hemofilii nawet niewielki uraz może spowodować znaczny ubytek krwi?','Krew może wypływać długo, bo trudniej utworzyć trwały skrzep.',
    'Wszystkie drobne naczynia zmieniają się w tętnice.|Nadmiar hemoglobiny zapobiega krzepnięciu.|Uszkodzenie skóry zatrzymuje produkcję leukocytów.|Uraz zawsze prowadzi do pęknięcia dużej tętnicy.|Wszystkie płytki krwi zamieniają się w erytrocyty.',
    'W hemofilii problemem jest przedłużone krwawienie. Czas wypływu krwi ma znaczenie nawet przy małej ranie.');
  ask('compare',97,'Która para poprawnie rozróżnia anemię i hemofilię?','Anemia – transport tlenu, hemofilia – krzepnięcie',
    'Anemia – krzepnięcie, hemofilia – transport tlenu|Anemia – blaszki, hemofilia – ciśnienie|Anemia – odporność, hemofilia – transport tlenu|Anemia – ciśnienie, hemofilia – blaszki|Anemia – krzepnięcie, hemofilia – nadmiar leukocytów',
    'W anemii za mało hemoglobiny utrudnia transport tlenu. W hemofilii problem dotyczy tworzenia skrzepu.');
  ask('nose',97,'Przy krwawieniu z nosa osoba siedzi pochylona do przodu. Co ogranicza to ułożenie?','Spływanie krwi do gardła',
    'Wytwarzanie czerwonych krwinek|Rozpad cholesterolu|Pracę mięśnia sercowego|Produkcję płytek krwi|Przepływ krwi przez tętnice wieńcowe',
    'Przy pochyleniu do przodu krew może wypływać na zewnątrz. Należy uciskać miękką część nosa i poprosić dorosłego o pomoc.');
  ask('pinch',97,'Które miejsce uciska się przy typowym krwawieniu z nosa?','Miękką część nosa tuż nad nozdrzami',
    'Kostną nasadę nosa|Samą skórę na czole|Środek brody|Koniuszek ucha|Wyłącznie górną wargę',
    'Usiądź, pochyl się do przodu, oddychaj ustami i uciskaj miękką część nosa przez 10–15 minut bez przerwy. Jeśli krwawienie nie ustępuje, potrzebna jest pilna pomoc.');
  ask('why',97,'Jakie zadanie ma stały ucisk miękkiej części nosa przy krwawieniu?','Ogranicza miejscowy wypływ krwi i ułatwia jego zatrzymanie.',
    'Zwiększa ilość żelaza we krwi.|Usuwa złogi z tętnic.|Obniża liczbę leukocytów.|Zmienia skład hemoglobiny.|Pobudza wytwarzanie przeciwciał.',
    'Ucisk pomaga ograniczyć krwawienie z drobnych naczyń. W razie silnego krwotoku wezwij pomoc pod numerem 112.');


  unit('lab','Morfologia i OB','Rozszyfruj skróty. Odczytaj przykładową tabelę dla dorosłych i wskaż, które wnioski uzasadniają wyniki.','100');
  const meanings=['W obu zakresach','Poniżej obu zakresów','Powyżej obu zakresów','W zakresie dla kobiet, poniżej zakresu dla mężczyzn','Powyżej zakresu dla kobiet, w zakresie dla mężczyzn','Poniżej zakresu dla kobiet, w zakresie dla mężczyzn'];
  const numbers=['7,3','4,47','13,3','38,7','120','20'];
  const labels=['WBC i HGB','PLT i OB','WBC i PLT','HCT i OB','RBC i HCT','RBC i HGB'];
  ask('definition',100,'Które badanie obejmuje ocenę liczby krwinek czerwonych, białych i płytek krwi?',actions[3],actions,
    'Morfologia to podstawowe badanie krwi. Dostarcza też informacji m.in. o hemoglobinie oraz rozmiarze krwinek.');
  ask('microscope',100,'Które narzędzie umożliwia obejrzenie kształtu krwinek w przygotowanej próbce?','Mikroskop',
    'Stetoskop|Ciśnieniomierz|Elektrokardiograf|Termometr|Stoper',
    'Mikroskop powiększa obraz komórek. W laboratoriach wiele parametrów krwi ocenia również automatyczny analizator.');
  ask('wbc',100,'Który skrót odszukasz, jeśli chcesz poznać liczbę białych krwinek?',tests[0],tests,
    'WBC odnosi się do leukocytów. Białe krwinki biorą udział w obronie organizmu.');
  ask('rbc',100,'Jaką informację podaje wiersz oznaczony RBC?',names[1],names,
    'RBC opisuje liczbę czerwonych krwinek. HGB to odrębny parametr związany z białkiem obecnym w tych krwinkach.');
  ask('hgb',100,'Który symbol oznacza stężenie białka przenoszącego tlen w erytrocytach?',tests[2],tests,
    'HGB oznacza hemoglobinę. Ten wskaźnik pomaga w ocenie niedokrwistości.');
  ask('plt',100,'Gdzie w wynikach szukać liczby elementów krwi, które pomagają zatamować wypływ krwi z uszkodzonego naczynia?',tests[4],tests,
    'PLT oznacza liczbę płytek krwi. Płytki uczestniczą w tworzeniu czopu w uszkodzonym naczyniu.');
  ask('hct',100,'Który skrót oznacza hematokryt, wyrażony jako procent objętości krwi zajęty przez erytrocyty?',tests[3],tests,
    'HCT opisuje udział objętościowy czerwonych krwinek. RBC dotyczy ich liczby w określonej objętości krwi.');
  ask('sediment',100,'Co mierzy się w odczynie Biernackiego?','Szybkość opadania erytrocytów',
    'Szybkość krążenia krwi przez płuca|Czas powstawania skrzepu|Liczbę leukocytów w próbce|Stężenie hemoglobiny|Odsetek objętości krwi zajęty przez erytrocyty',
    'W badaniu OB ocenia się, jak szybko czerwone krwinki opadają w pionowo ustawionej rurce.');
  ask('meaning',100,'Który wniosek o podwyższonym OB jest uzasadniony?','Może towarzyszyć stanowi zapalnemu, ale nie określa jego przyczyny.',
    'Zawsze świadczy o białaczce.|Potwierdza niedobór żelaza bez innych badań.|Podaje dokładne miejsce zapalenia.|Wyklucza każdą chorobę.|Określa, która tętnica jest zwężona.',
    'OB to nieswoisty wskaźnik. Lekarz ocenia go razem z innymi wynikami i objawami.');
  ask('both',100,'Które dwa wyniki z tabeli mieszczą się zarówno w zakresie dla kobiet, jak i dla mężczyzn?',labels[0],labels,
    'WBC 7,3 mieści się w zakresie 4–10 dla obu kolumn. HGB 13,3 mieści się zarówno w przedziale 12–16, jak i 13–18.','lab');
  ask('split',100,'Które dwa wyniki mieszczą się w zakresie dla kobiet, a są poniżej zakresu dla mężczyzn?',labels[4],labels,
    'RBC 4,47 jest mniejsze niż 4,5. HCT 38,7 jest mniejsze niż 40. Oba wyniki mieszczą się w kolumnie dla kobiet.','lab');
  ask('low',100,'Który z podanych wyników jest poniżej dolnej granicy w obu kolumnach?',tests[4],tests,
    'PLT wynosi 120 tys./µl. Dolna granica w obu kolumnach to 150 tys./µl.','lab');
  ask('high',100,'Który wynik przekracza górne granice z obu kolumn?',tests[5],tests,
    'OB wynosi 20 mm/h. To więcej niż 16 i więcej niż 8. Sam wynik nie mówi, jaka jest przyczyna.','lab');
  ask('hgb-read',100,'Jak wypada HGB 13,3 g/dl w porównaniu z podanymi przedziałami?',meanings[0],meanings,
    'Wartość 13,3 znajduje się w zakresie 12–16 oraz w zakresie 13–18.','lab');
  ask('rbc-read',100,'Jak odczytasz wynik RBC 4,47 mln/µl z przykładowej tabeli?',meanings[3],meanings,
    'Dla kobiet przedział w książce zaczyna się od 4,0. Dla mężczyzn dolna granica to 4,5, a wynik 4,47 leży poniżej niej.','lab');
  ask('hct-read',100,'Którą liczbę wpiszesz, przepisując z tabeli wynik hematokrytu w procentach?',numbers[3],numbers,
    'Znajdź wiersz HCT. W kolumnie wyniku znajduje się 38,7%. Pozostałe wartości z tego wiersza to granice przedziałów.','lab');
  ask('ob-read',100,'Jaki zakres OB podano dla mężczyzn w tej tabeli?','2–8 mm/h',
    '6–16 mm/h|4–10 mm/h|12–16 mm/h|13–18 mm/h|38–45 mm/h',
    'Wybierz wiersz OB oraz ostatnią kolumnę. Zakres 6–16 mm/h pochodzi z sąsiedniej kolumny.','lab');
  ask('same',100,'Dla których dwóch wskaźników w obu kolumnach tabeli podano identyczne przedziały?',labels[2],labels,
    'WBC ma zakres 4–10, a PLT 150–400 dla obu płci. Zestawiaj przedziały w obrębie tego samego wiersza.','lab');
  ask('method',100,'Kto właściwie sprawdza wynik w tej tabeli?','Ola porównuje wynik z zakresem w tym samym wierszu i właściwej kolumnie.',
    'Jan czyta tylko najwyższą liczbę w tabeli.|Ewa porównuje liczbę płytek z zakresem OB.|Filip zawsze wybiera szerszy przedział.|Iga porównuje HCT z zakresem dla HGB.|Adam uznaje większą liczbę w dowolnym wierszu za gorszy wynik.',
    'Najpierw odczytaj skrót i jednostkę, następnie wybierz właściwy zakres. W książce podano przykład dla dorosłych.','lab');
  ask('limits',100,'Dlaczego przykładowa tabela dla dorosłych nie wystarcza do samodzielnego rozpoznania choroby u ucznia?','Zakresy zależą m.in. od wieku, a lekarz uwzględnia też objawy i inne badania.',
    'Wszystkie osoby mają identyczne zakresy.|Wystarczy sam wynik OB.|Wynik ucznia zawsze porównuje się z oboma zakresami dla dorosłych.|Wszystkie wyniki poza zakresem oznaczają tę samą chorobę.|W badaniu liczy się tylko najwyższa liczba.',
    'Tabela ćwiczy odczytywanie danych. Rzeczywiste wyniki interpretuje lekarz, korzystając z właściwych zakresów i informacji o pacjencie.');
  window.QUIZ_MODULES.push(...parts,{
    id:'health-mix',grade:7,subjectId:'biology',topicId:'biology-health',
    subject:'Biologia · układ krążenia',title:'Sprawdzian z higieny i chorób układu krwionośnego',
    description:'Sprawdź, czy umiesz rozróżnić choroby, wyjaśnić ich skutki i odczytać wyniki. W próbnym sprawdzianie dostaniesz po cztery pytania z każdej części.',
    sourcePages:'96–100',kind:'text',isAggregate:true,
    questions:parts.flatMap(m=>m.questions.map(q=>({...q,sourceId:m.id})))
  });
})();
