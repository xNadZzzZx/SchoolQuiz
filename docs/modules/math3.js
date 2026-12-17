/* Autorskie ćwiczenia i rysunki. Numer strony odnosi się do zeszytu ćwiczeń.
   Identyfikatory służą do powtórek. Nowe pytania dopisujemy na końcu zestawu. */
(() => {
  'use strict';
  const topics = [], sets = [];
  let set;
  function topic(key, title, pages, description) {
    const id = 'math3-' + key;
    topics.push({id, grade:3, subjectId:'math', number:topics.length+1, title, pages,
      book:'Matematyka · klasa 3', bookDescription:'Zeszyt ćwiczeń', description});
    set = {id, grade:3, subjectId:'math', topicId:id, subject:'Matematyka', title, description,
      sourcePages:pages, kind:'text', questions:[]};
    sets.push(set);
  }
  function ask(sourcePage, prompt, answer, wrong, explanation, draw) {
    const name=String(answer);
    const wrongOptions=wrong.map(String);
    if(wrong.length!==5 || new Set([name,...wrongOptions]).size!==6) throw Error(prompt);
    set.questions.push({id:set.id+'-q'+(set.questions.length+1), kind:'text', category:set.title,
      sourcePage, prompt, name, wrongOptions, explanation, draw});
  }
  function num(page, text, n, unit, others, why, draw) {
    const label=x=>String(x).replace('-','−')+(unit?' '+unit:'');
    ask(page,text,label(n),others.map(label),why,draw);
  }

  topic('length','Jednostki długości','53, 55','Milimetry, centymetry, metry i kilometry');
  num(53,'Ile milimetrów ma 1 centymetr?',10,'mm',[1,5,20,100,1000],'Między kolejnymi centymetrami na linijce jest 10 małych odstępów.',['ruler',0,10]);
  num(53,'Ile milimetrów to 2 cm i 7 mm?',27,'mm',[9,17,20,72,207],'2 cm to 20 mm. Dodaj 7 mm, a otrzymasz 27 mm.');
  num(53,'Zamień 1 m i 15 cm na centymetry.',115,'cm',[16,105,150,151,110],'1 m to 100 cm. 100 + 15 = 115.');
  num(53,'Ile metrów to pół kilometra?',500,'m',[50,100,250,750,1000],'Kilometr ma 1000 m. Połowa z 1000 to 500.');
  num(53,'Ile centymetrów to pół metra?',50,'cm',[5,10,20,25,100],'1 m to 100 cm. 100 : 2 = 50.');
  ask(53,'Jak inaczej zapisać długość 39 mm?','3 cm 9 mm',['9 cm 3 mm','3 cm 6 mm','2 cm 9 mm','3 cm 1 mm','39 cm'],'30 mm to 3 cm. Pozostaje jeszcze 9 mm.');
  ask(53,'Który zapis oznacza 245 cm?','2 m 45 cm',['2 m 5 cm','24 m 5 cm','2 m 54 cm','4 m 25 cm','2 m 40 cm'],'200 cm to 2 m. Zostaje 45 cm.');
  num(53,'Taśma ma 100 cm i jeszcze 1 mm. Ile to razem milimetrów?',1001,'mm',[101,110,1000,1010,1100],'100 cm to 1000 mm. Jeszcze 1 mm daje 1001 mm.');
  num(53,'Z 12 m materiału uszyto 4 jednakowe zasłony. Ile materiału zużyto na każdą?',3,'m',[2,4,6,8,16],'Dzielimy 12 m na 4 równe części. 12 : 4 = 3.');
  num(53,'Trasa ma 32 km. Po przejechaniu 12 km resztę podzielono po równo na 2 dni. Ile kilometrów przypada na każdy z nich?',10,'km',[6,12,16,20,22],'Zostało 32 − 12 = 20 km. Na każdy dzień przypada 20 : 2 = 10 km.');
  num(55,'Dwie ławki dzieli 1 m i 120 cm. Ile to centymetrów?',220,'cm',[121,120,210,200,112],'1 m to 100 cm. 100 + 120 = 220.');
  ask(55,'Która długość jest równa 2 m i 20 cm?','1 m 120 cm',['1 m 20 cm','2 m 2 cm','120 cm','200 cm','1 m 102 cm'],'Obie długości to 220 cm, bo 100 + 120 = 200 + 20.');
  num(53,'Zmierz długość zielonego odcinka w milimetrach. Licz małe odstępy.',25,'mm',[2,5,15,20,30],'Od 0 do 2 cm jest 20 mm, dalej jeszcze 5 mm.',['ruler',0,25]);
  num(53,'Odcinek zaczyna się przy 1 cm. Jaką ma długość w milimetrach?',20,'mm',[10,15,25,30,40],'Koniec jest przy 3 cm. 3 cm − 1 cm = 2 cm, czyli 20 mm.',['ruler',10,30]);
  num(53,'Ile centymetrów brakuje do metra, jeśli masz 64 cm sznurka?',36,'cm',[26,34,44,46,54],'Od 100 cm odejmij 64 cm. Zostaje 36 cm.');
  num(53,'Połączono wstążki o długościach 6 cm i 40 mm. Ile mają razem centymetrów?',10,'cm',[4,6,9,14,46],'40 mm to 4 cm. Teraz dodaj 6 cm i 4 cm.');
  num(53,'Droga ma 1 km. Za tobą jest 700 m. Ile metrów zostało?',300,'m',[30,100,200,400,700],'1 km to 1000 m. 1000 − 700 = 300.');
  num(53,'Ile odcinków po 25 cm zmieści się w 1 m?',4,'',[2,3,5,10,25],'Cztery odcinki po 25 cm dają razem 100 cm, czyli metr.');
  num(55,'O ile centymetrów 2 m są dłuższe od 175 cm?',25,'cm',[15,20,35,75,125],'2 m to 200 cm. 200 − 175 = 25.');
  num(53,'Ile pełnych centymetrów mieści się w 86 mm?',8,'cm',[6,7,9,16,80],'W 86 mm jest 8 pełnych dziesiątek milimetrów. Zostaje 6 mm.');

  topic('shapes','Łamane i wielokąty','54–56','Odcinki, boki i wierzchołki');
  const corners=[3,4,5,6,7,8], names=['trójkąt','czworokąt','pięciokąt','sześciokąt','siedmiokąt','ośmiokąt'];
  const others=(arr,x)=>arr.filter(a=>a!==x);
  num(54,'Z ilu odcinków składa się ta łamana?',5,'',[1,2,3,4,6],'Przejdź od A do F. Kolejne odcinki to AB, BC, CD, DE i EF.',['line','open']);
  num(54,'Ile punktów potrzeba do narysowania otwartej łamanej z 4 odcinków, jeśli wszystkie punkty są różne?',5,'',[2,3,4,6,8],'Zaczynasz w jednym punkcie i dodajesz po jednym punkcie na każdy odcinek.');
  ask(54,'Który odcinek łączy punkty B i C?','BC',['AB','CD','DE','EF','AC'],'Nazwę odcinka tworzą wielkie litery przy jego końcach.',['line','open']);
  ask(54,'W którym zestawie wszystkie litery są zbudowane wyłącznie z prostych odcinków?','M, L, Z, W',['M, O, Z, W','S, L, Z, W','M, L, P, W','M, L, Z, S','O, P, S, L'],'W literach O, P i S są łuki. M, L, Z i W można narysować samymi odcinkami.');
  num(54,'Łamana ma odcinki o długościach 2, 1, 5, 3 i 4 cm. Jaką ma łączną długość?',15,'cm',[5,10,11,14,16],'Dodaj długości wszystkich odcinków. 2 + 1 + 5 + 3 + 4 = 15.');
  num(54,'Łamana ma 18 cm. Pierwsze dwa odcinki mają 7 cm i 5 cm. Ile ma trzeci, ostatni odcinek?',6,'cm',[3,5,7,11,12],'Dwa odcinki mają 7 + 5 = 12 cm. Brakuje 18 − 12 = 6 cm.');
  num(54,'Jak długa jest zamknięta łamana KLMNK?',20,'cm',[10,13,14,17,21],'Wróć do punktu K. 7 + 3 + 7 + 3 = 20 cm.',['box',7,3,'cm','letters']);
  const labels=[1,2,3,4,5,6].map(n=>'Rysunek '+n);
  ask(55,'Który rysunek przedstawia łamaną zamkniętą?',labels[3],others(labels,labels[3]),'Na rysunku 4 są tylko odcinki, a początek i koniec się łączą.',['gallery']);
  ask(55,'Który rysunek przedstawia łamaną otwartą z 3 odcinków?',labels[0],others(labels,labels[0]),'Na rysunku 1 widać trzy połączone odcinki. Końce łamanej są oddzielnie.',['gallery']);
  ask(55,'Który rysunek to łamana otwarta z 2 odcinków?',labels[4],others(labels,labels[4]),'Dwa odcinki na rysunku 5 mają jeden wspólny koniec.',['gallery']);
  for(const n of [3,4,5,6,7,8]){
    const name=names[n-3];
    ask(56,'Jak nazywa się wielokąt na rysunku?',name,others(names,name),
      `Policz boki po kolei od czerwonego punktu. Jest ich ${n}, więc to ${name}.`,['polygon',n]);
  }
  num(56,'Ile wierzchołków ma ten wielokąt z wcięciem?',5,'',others(corners,5),'Policz także wierzchołek we wcięciu. Razem jest ich pięć.',['polygon','notch']);
  num(56,'Ile boków i zarazem ile wierzchołków ma każdy sześciokąt?',6,'',others(corners,6),'Każdemu bokowi odpowiada jeden kolejny wierzchołek. Sześciokąt ma ich sześć.');
  num(56,'Ile boków ma figura narysowana tym kodem? Strzałki w tym samym kierunku tworzą jeden bok.',5,'',others(corners,5),'Są 3 kroki w dół, 2 w prawo w górę, 2 w prawo w dół, 3 w górę i 4 w lewo. To 5 boków.',['code']);
  num(56,'Ile boków mają razem trójkąt i pięciokąt, jeśli leżą osobno?',8,'',others(corners,8),'Trójkąt ma 3 boki, a pięciokąt 5. Razem 3 + 5 = 8.');

  topic('perimeter','Obwody figur','57–61, 66','Trójkąty, kwadraty, prostokąty i ogrodzenia');
  ask(57,'Co mierzymy, gdy obliczamy obwód wielokąta?','Długość całego brzegu',['Długość jednego boku','Liczbę boków','Odległość od środka','Liczbę kratek w środku','Liczbę wierzchołków'],'Obejdź figurę dookoła i dodaj długości wszystkich boków.');
  ask(57,'Czego najłatwiej użyć do zmierzenia obwodu głowy?','Miarki krawieckiej',['Sztywnej linijki','Wagi','Termometru','Stopera','Cyrkla'],'Giętką miarkę można owinąć wokół głowy i odczytać długość w centymetrach.');
  num(57,'Sznurek otoczył owal dokładnie raz. Po wyprostowaniu miał 28 cm. Jaki obwód ma owal?',28,'cm',[7,14,24,30,56],'Długość sznurka po jednym pełnym okrążeniu to obwód figury.');
  for(const [w,h] of [[6,2],[6,4]]){
    const n=w+h;
    num(58,'Bok kratki ma 5 mm. Jaki jest obwód prostokąta w centymetrach?',n,'cm',
      [n/2,n-1,n+1,n*2,n*10],`Dookoła jest ${w} + ${h} + ${w} + ${h} = ${2*n} boków kratek. Każde 2 dają 1 cm, więc obwód ma ${n} cm.`,['grid',w,h]);
  }
  num(58,'Ile metrów siatki potrzeba na ogrodzenie całego boiska?',72,'m',[12,24,36,48,60],'Są dwa długie i dwa krótkie boki. 24 + 12 + 24 + 12 = 72 m.',['box',24,12,'m']);
  num(58,'W pokoju o bokach 5 m i 6 m trzeba ułożyć listwę. Omiń 1 m na drzwi. Ile metrów listwy potrzeba?',21,'m',[10,11,20,22,23],'Obwód pokoju to 5 + 6 + 5 + 6 = 22 m. Odejmij 1 m na drzwi.',['box',5,6,'m',1]);
  num(59,'Kwadratowy ogród ma bok długości 5 m. Ile metrów płotka potrzeba, aby go otoczyć?',20,'m',[5,10,15,24,25],'Kwadrat ma 4 równe boki. 4 · 5 m = 20 m.',['box',5,5,'m']);
  num(59,'Krótszy bok prostokąta ma 5 m. Dłuższy jest 2 razy tak długi. Jaki jest obwód?',30,'m',[10,15,20,25,40],'Dłuższy bok ma 2 · 5 = 10 m. Obwód to 5 + 10 + 5 + 10 = 30 m.');
  num(59,'Jaką długość ma dolny zielony bok po wydzieleniu parkingu?',14,'m',[5,6,9,10,15],'Od 20 m odejmij szerokość parkingu. 20 − 6 = 14 m.',['parking']);
  num(59,'Jaki jest obwód zielonej części działki po wycięciu narożnika?',70,'m',[35,48,59,64,81],'Dolny bok ma 14 m, a prawy 10 m. Dodaj 20 + 10 + 6 + 5 + 14 + 15 = 70 m.',['parking']);
  num(60,'Oblicz obwód kwadratu o boku 6 cm.',24,'cm',[6,12,18,30,36],'Każdy z czterech boków ma 6 cm. 4 · 6 = 24.',['box',6,6,'cm']);
  num(60,'Jaki obwód ma niebieski prostokąt?',18,'cm',[9,11,14,16,20],'7 + 2 + 7 + 2 = 18 cm.',['box',7,2,'cm']);
  num(60,'Jaki jest obwód trójkąta o trzech równych bokach?',24,'cm',[8,16,20,26,32],'Dodaj trzy boki. 8 + 8 + 8 = 24 cm.',['triangle',8,8]);
  num(61,'Obwód kwadratu to 20 cm. Jak długi jest jeden bok?',5,'cm',[4,6,10,16,80],'Podziel obwód na 4 równe części. 20 : 4 = 5.');
  num(61,'Dwa boki trójkąta mają po 10 cm. Trzeci jest o 5 cm dłuższy od każdego z nich. Ile wynosi obwód?',35,'cm',[15,20,25,30,40],'Trzeci bok ma 10 + 5 = 15 cm. Obwód to 10 + 10 + 15 = 35 cm.',['triangle',10,15,true]);
  num(61,'Ile metrów płotu trzeba kupić, jeśli zostawiamy wolne miejsce na bramę o szerokości 5 m?',95,'m',[45,50,90,100,105],'Obwód ma 30 + 20 + 30 + 20 = 100 m. Płot ma być krótszy o 5 m.',['box',30,20,'m',5]);
  num(61,'Kwadrat ma bok długości 9 cm. Ile ma centymetrów w obwodzie?',36,'cm',[18,27,32,40,81],'9 + 9 + 9 + 9 = 36 cm.');
  num(61,'Jak długi jest bok kwadratu o obwodzie 32 cm?',8,'cm',[4,6,9,12,16],'Każdy bok to jedna czwarta obwodu. 32 : 4 = 8.');
  num(66,'Prostokątna działka miała 200 m szerokości i 300 m długości. Szerokość zmniejszono o 100 m, a długość zwiększono o 100 m. Jaki jest nowy obwód?',1000,'m',[400,500,600,800,900],'Teraz boki mają 100 m i 400 m. Obwód pozostał taki sam. 100 + 400 + 100 + 400 = 1000 m.');

  topic('numbers','Liczby do 1000','62–65, 76','Setki, dziesiątki, jedności i oś liczbowa');
  num(62,'Jak zapisać cyframi liczbę osiemset?',800,'',[8,18,80,108,810],'Osiem setek to 8 · 100 = 800.');
  num(62,'Ile setek mieści się w tysiącu?',10,'',[1,5,9,100,1000],'10 · 100 = 1000. Tysiąc to 10 setek.');
  num(62,'Użyj każdej z cyfr 1, 4, 8 raz. Jaka jest największa możliwa liczba?',841,'',[148,184,418,481,814],'Na początek wybierz największą cyfrę, potem kolejną. Otrzymasz 841.');
  num(62,'Ile różnych liczb trzycyfrowych ułożysz z 1, 4 i 8, używając każdej cyfry raz?',6,'',[2,3,4,5,9],'Możliwości to 148, 184, 418, 481, 814 oraz 841.');
  for(const [page,n] of [[63,312],[63,240],[63,401],[76,670]]){
    const a=Math.floor(n/100),b=Math.floor(n/10)%10,c=n%10;
    const pool=[a*100+c*10+b,b*100+a*10+c,c*100+b*10+a,n+10,n-10,n+1,n-1].filter(x=>x>=100&&x!==n);
    num(page,'Jaką liczbę przedstawia tabela?',n,'',[...new Set(pool)].slice(0,5),`${a} · 100 + ${b} · 10 + ${c} = ${n}.`,['places',a,b,c]);
  }
  num(64,'Która liczba powinna się znaleźć pod znakiem zapytania?',400,'',[200,300,350,450,500],'Każdy krok to 100. Po 300 jest 400.',['axis',200,100,2]);
  num(64,'Uzupełnij ciąg. 478, 479, □, 481, 482.',480,'',[470,477,479,481,489],'Liczby rosną o 1. Po 479 jest 480.');
  num(64,'Jaka liczba jest następna? 553, 552, 551, 550, □.',549,'',[540,548,550,551,559],'Za każdym razem odejmujemy 1. 550 − 1 = 549.');
  num(64,'Jaka liczba kryje się między 699 i 701?',700,'',[690,698,699,701,710],'Po 699 zaczyna się nowa setka. 699 + 1 = 700.');
  num(64,'Na osi liczby rosną co 10. Uzupełnij brakującą liczbę.',903,'',[893,899,900,904,913],'893 + 10 = 903. Przy dodawaniu 10 cyfra jedności zostaje taka sama.',['axis',873,10,3]);
  num(64,'Ile pełnych dziesiątek jest w liczbie 320?',32,'',[2,3,12,23,320],'32 · 10 = 320, więc 320 to dokładnie 32 dziesiątki.');
  num(64,'Jaką liczbę tworzy 78 dziesiątek?',780,'',[78,87,708,807,870],'Pomnóż 78 przez 10. Otrzymasz 780.');
  num(65,'Która z tych liczb jest największa?',969,'',[696,699,906,960,966],'Najpierw szukaj największej cyfry setek, potem dziesiątek, na końcu jedności. Liczba 969 jest o 3 większa od 966.');
  num(65,'Ile liczb naturalnych jest większych od 298 i mniejszych od 303?',4,'',[2,3,5,6,7],'Policz 299, 300, 301 i 302. Nie wliczamy 298 ani 303.');
  num(65,'Ile stron przeczytasz od strony 397 do strony 401 włącznie?',5,'',[3,4,6,7,8],'To strony 397, 398, 399, 400 i 401. Policz również pierwszą stronę.');
  num(65,'Jak zapisać cyframi liczbę pięćset siedem?',507,'',[57,75,570,705,750],'Jest 5 setek, 0 dziesiątek i 7 jedności. W środku musi być zero.');
  num(76,'Która cyfra w liczbie 249 oznacza dziesiątki?',4,'',[0,2,9,24,40],'W środku liczby 249 jest 4. Oznacza 4 dziesiątki, czyli 40.');

  topic('arithmetic','Działania do 1000','60, 66–68, 76','Kolejność działań, dziesiątki i setki');
  const sums=[
    [60,'7 + 3 · 9',34,[10,21,27,37,90],'Najpierw 3 · 9 = 27. Teraz 7 + 27 = 34.'],
    [60,'75 − 8 · 4',43,[32,35,47,63,67],'Najpierw 8 · 4 = 32. Potem 75 − 32 = 43.'],
    [60,'5 · 6 + 7 · 3',51,[30,33,40,48,111],'Oblicz oba iloczyny. 30 + 21 = 51.'],
    [60,'20 + 56 : 8',27,[7,17,26,28,76],'Najpierw podziel 56 przez 8. 20 + 7 = 27.'],
    [60,'90 − 21 : 7',87,[3,69,83,86,93],'21 : 7 = 3. Od 90 odejmij 3.'],
    [60,'45 : 9 − 24 : 8',2,[1,3,5,8,21],'Najpierw wykonaj oba dzielenia. 5 − 3 = 2.'],
    [66,'600 + 300',900,[9,90,300,800,1000],'6 + 3 = 9, a 9 setek to 900.'],
    [66,'200 + 800',1000,[10,100,600,900,980],'2 setki i 8 setek to 10 setek, czyli 1000.'],
    [66,'700 − 500',200,[2,20,100,250,300],'7 setek mniej 5 setek to 2 setki.'],
    [67,'2 · 500',1000,[10,100,250,500,700],'Dwie piątki to 10, więc dwa razy po 5 setek to 10 setek.'],
    [67,'800 : 4',200,[2,20,100,400,600],'8 setek dzielimy po równo na 4 części. Każda ma 2 setki.'],
    [67,'100 : 5',20,[2,5,10,50,200],'Sprawdź mnożeniem. 5 · 20 = 100.'],
    [67,'1000 : 5',200,[2,20,100,250,500],'5 · 200 = 1000.'],
    [67,'720 : 8',90,[9,70,80,100,900],'72 dziesiątki podziel przez 8. Dostaniesz 9 dziesiątek.'],
    [67,'280 : 7',40,[4,30,50,70,400],'28 : 7 = 4, więc 28 dziesiątek podzielone na 7 daje 4 dziesiątki.'],
    [68,'45 · 10',450,[45,55,405,455,540],'45 dziesiątek to 450.'],
    [68,'8 · 100',800,[8,80,108,700,810],'8 razy po 100 to osiemset.'],
    [68,'30 · 5 − 5 · 30',0,[5,25,30,150,300],'Zamiana kolejności czynników nie zmienia wyniku. 150 − 150 = 0.'],
    [76,'3 · 300',900,[9,90,303,600,1000],'3 · 3 = 9, więc 3 razy po 3 setki daje 9 setek.'],
    [76,'400 : 2',200,[2,20,100,202,800],'Połowa z 4 setek to 2 setki.']
  ];
  for(const [p,expr,n,wrong,why] of sums) num(p,`Ile to jest ${expr}?`,n,'',wrong,why);

  topic('money','Pieniądze i zakupy','63, 68–71, 77, 81','Banknoty, monety, ceny i reszta');
  for(const [p,a,b,c] of [[63,3,1,2],[63,1,5,0],[63,3,0,9],[77,4,2,3],[77,3,4,2]]){
    const n=100*a+10*b+c;
    num(p,'Ile pieniędzy jest na rysunku?',n,'zł',[n-100,n-10,n-1,n+10,n+100],
      `${a} · 100 zł + ${b} · 10 zł + ${c} · 1 zł = ${n} zł.`,['cash',a,b,c]);
  }
  num(68,'Bankomat wydał 5 banknotów po 100 zł. Jaka to kwota?',500,'zł',[50,105,400,600,1000],'5 · 100 zł = 500 zł.');
  num(68,'Każdy z 42 kubków kosztuje 10 zł. Ile kosztuje cały zestaw?',420,'zł',[42,52,402,410,440],'42 · 10 = 420. To 42 dziesiątki złotych.');
  for(const [value,count,wrong] of [[100,4,[2,5,8,10,40]],[50,8,[4,5,10,20,80]],[20,20,[2,4,8,10,40]],[10,40,[4,8,10,20,50]]]){
    num(69,`Ile banknotów po ${value} zł daje razem 400 zł?`,count,'',wrong,`400 : ${value} = ${count}. Sprawdź, mnożąc ${count} przez ${value}.`);
  }
  num(69,'Toster kosztuje 400 zł. Czajnik kosztuje połowę tej kwoty. Ile kosztuje czajnik?',200,'zł',[20,100,300,400,800],'Połowa z 400 zł to 400 zł : 2 = 200 zł.');
  num(69,'Toster za 400 zł i czajnik za 200 zł opłacono bez reszty banknotami po 100 zł. Ile ich użyto?',6,'',[2,3,4,5,8],'Razem to 600 zł. 600 : 100 = 6.');
  num(70,'Opłata wynosiła 80 zł. Po doliczeniu kary zapłacono 89 zł. Ile wyniosła kara?',9,'zł',[1,8,10,19,80],'Różnica między kwotami wynosi 89 zł − 80 zł = 9 zł.');
  ask(70,'Jagodzianka kosztuje 5 zł 50 gr. W cenie jest 28 gr podatku. Ile zostałoby po odjęciu podatku?','5 zł 22 gr',['5 zł 12 gr','5 zł 28 gr','5 zł 32 gr','5 zł 78 gr','4 zł 22 gr'],'Od 50 gr odejmij 28 gr. Zostają 22 gr oraz pełne 5 zł.');
  num(71,'Masz 500 zł. Kupujesz 2 komplety lampek po 50 zł i 2 zestawy ozdób po 100 zł. Ile zostanie?',200,'zł',[50,100,150,250,300],'Wydasz 2 · 50 + 2 · 100 = 300 zł. Z 500 zł zostanie 200 zł.');
  num(77,'Do kina idzie 2 dorosłych i 4 dzieci. Dorośli płacą po 25 zł, a dzieci po 20 zł. Ile kosztują bilety?',130,'zł',[80,95,120,125,150],'Bilety dla dorosłych kosztują 50 zł, a dla dzieci 80 zł. Razem 130 zł.');
  num(77,'Za bilety kosztujące 130 zł płacisz dwoma banknotami po 100 zł. Ile reszty dostaniesz?',70,'zł',[30,50,60,80,100],'Dwa banknoty to 200 zł. 200 − 130 = 70.');
  ask(81,'W tabeli przy pralce zapisano datę zakupu 24 marca 2025 r. Jaka data przypada dokładnie 2 lata później?','24 marca 2027',['24 marca 2023','24 marca 2026','24 maja 2025','23 marca 2027','24 marca 2028'],'Dodaj 2 do numeru roku. Dzień i miesiąc pozostają te same.');
  num(81,'Laptop kupiono 1 kwietnia 2024 r. Ile pełnych lat upłynęło do 1 kwietnia 2026 r.?',2,'',[1,3,4,5,6],'Dzień i miesiąc są takie same. Odejmij lata. 2026 − 2024 = 2.');

  topic('stories','Zadania tekstowe i zagadki','60, 66–67, 71–75, 77','Czytanie ze zrozumieniem i szukanie danych');
  num(60,'Do ozdobienia obrusu potrzeba 80 cm koronki. W szufladzie jest ćwierć tej długości. Ile trzeba dokupić?',60,'cm',[20,40,64,76,80],'W szufladzie jest 80 : 4 = 20 cm. Potrzeba jeszcze 80 − 20 = 60 cm.');
  ask(66,'Kod ma cyfry 0, 2 i 8, każdą raz. Zaczyna się od 2. Ósemka nie jest w środku. Wybierz kod.','208',['028','082','280','802','820'],'Na początku jest 2. Ósemka musi być na końcu, więc w środku wpisz 0.');
  num(67,'W biurze są 3 paczki po 100 kopert, 2 po 200 i 4 po 50. Ile kopert jest razem?',900,'',[350,550,700,750,800],'Paczki zawierają 300, 400 i 200 kopert. Razem 900.');
  num(71,'W ciągu dwóch dni posadzono 250 drzew. Pierwszego dnia posadzono 100. Ile drugiego?',150,'',[50,100,200,250,350],'250 to liczba drzew z obu dni. Odejmij drzewa z pierwszego dnia. 250 − 100 = 150.');
  num(71,'Z 250 sadzonek posadzono 60 sosen i 40 dębów. Ile sadzonek czeka na posadzenie?',150,'',[100,110,160,190,210],'Posadzono 60 + 40 = 100 drzew. Pozostało 250 − 100 = 150.');
  for (const [flags,dist] of [[10,90],[11,100],[6,50]]){
    num(72,`Ustawiono ${flags} chorągiewek co 10 m. Jak daleko jest od pierwszej do ostatniej?`,dist,'m',
      [dist-20,dist-10,dist+10,dist+20,dist+30],`Odstępów jest o jeden mniej niż chorągiewek. ${flags-1} · 10 m = ${dist} m.`,['flags',flags]);
  }
  num(72,'Oznacz trasę od 0 do 100 m chorągiewkami co 10 m. Ile ich potrzeba razem ze startem i metą?',11,'',[8,9,10,12,20],'Jest 10 odstępów. Dodaj chorągiewkę na starcie, czyli 10 + 1 = 11.');
  num(73,'W skarbonce jest 10 monet po 5 zł, 2 banknoty po 100 zł i 5 po 20 zł. Ile jest razem?',350,'zł',[170,250,300,320,400],'Monety to 50 zł. Banknoty to 200 zł i 100 zł. Razem 350 zł.');
  num(73,'Tymek miał 350 zł i kupił plecak za 150 zł. Ile mu zostało?',200,'zł',[50,100,150,250,500],'350 − 150 = 200. Tymek ma jeszcze 200 zł.');
  ask(73,'W sklepie są 3 czerwone plecaki po 50 zł. O czym nic nie wiemy?','O wadze plecaków',['O liczbie plecaków','O kolorze plecaków','O cenie jednego','O cenie dwóch','O cenie wszystkich'],'Znamy kolor, liczbę i cenę. Nie ma informacji, ile ważą plecaki.');
  num(73,'Kupiono soki w 3 smakach, po 100 kartoników każdego smaku. Po zabawie zostało 60. Ile wypito?',240,'',[40,60,140,200,300],'Kupiono 3 · 100 = 300 soków. Wypito 300 − 60 = 240.');
  num(73,'Zostało 60 soków. Wśród nich było 50 wieloowocowych, 1 pomarańczowy i reszta jabłkowych. Ile jabłkowych zostało?',9,'',[1,8,10,11,51],'Odejmij oba znane rodzaje. 60 − 50 − 1 = 9.');
  ask(73,'W koszyku leży 8 jabłek sprzedawanych na sztuki. Chcesz obliczyć, ile za nie zapłacisz. Jakiej informacji brakuje?','Ceny jednego jabłka',['Koloru jabłek','Imienia sprzedawcy','Liczby koszyków','Godziny zakupów','Nazwy sklepu'],'Gdy znasz cenę za sztukę, mnożysz ją przez 8.');
  num(74,'Na 24 babeczki zużywasz 30 dag mąki. Ile mąki potrzeba na 48 takich babeczek?',60,'dag',[15,24,30,45,54],'48 to dwa razy tyle co 24. Mąki też potrzeba dwa razy więcej. 2 · 30 = 60.');
  num(74,'Na 24 babeczki potrzeba 10 dag cukru. Ile cukru potrzeba na 12 takich babeczek?',5,'dag',[2,6,10,12,20],'12 babeczek to połowa porcji. Połowa z 10 dag to 5 dag.');
  num(75,'Na choince jest 10 czerwonych bombek, 20 złotych i o 10 więcej srebrnych niż złotych. Ile bombek jest razem?',60,'',[30,40,50,70,80],'Srebrnych jest 20 + 10 = 30. Razem 10 + 20 + 30 = 60.');
  num(75,'Jedna grupa powiesiła 60 bombek, a druga 20 czerwonych, 10 złotych i 5 srebrnych. Ile wisi na choince?',95,'',[35,65,75,85,90],'Druga grupa powiesiła 20 + 10 + 5 = 35 bombek. Obie grupy razem powiesiły 95.');
  ask(77,'W pudełku było 120 kredek. Dołożono 40. Które działanie daje nową liczbę kredek?','120 + 40',['120 − 40','120 : 40','120 · 40','120 + 4','120 − 4'],'Dołożenie kredek zwiększa ich liczbę. 120 + 40 = 160.');

  topic('calendar','Temperatura i kalendarz','78–80, 91','Stopnie, miesiące i liczenie dni');
  for(const temp of [-2,0,20,5,-10]){
    const values=[-10,-5,-2,0,2,5,10,15,20];
    const near=others(values,temp).sort((a,b)=>Math.abs(a-temp)-Math.abs(b-temp)).slice(0,5);
    num(78,'Jaką temperaturę wskazuje termometr?',temp,'°C',near,
      temp===0?'Słupek kończy się dokładnie na kresce zera.':`Każda mała kreska to 1°C. Słupek sięga ${Math.abs(temp)}°C ${temp<0?'poniżej':'powyżej'} zera.`,['thermo',temp]);
  }
  num(78,'Która z tych temperatur jest najwyższa?',3,'°C',[-10,-5,-2,0,1],'Najcieplej jest przy 3°C. To najwyższa z podanych wartości na termometrze.');
  num(78,'Rano było −10°C, a po południu −5°C. O ile stopni zrobiło się cieplej?',5,'°C',[1,2,10,15,20],'Od −10 do −5 przesuwasz się o pięć kresek w górę.',['thermo',-10,-5]);
  num(91,'Rano było −2°C. Do południa temperatura wzrosła o 10°C. Ile było w południe?',8,'°C',[-12,-8,0,10,12],'Najpierw dodaj 2 stopnie do zera, później jeszcze 8 stopni.');
  num(91,'W południe było 8°C. Wieczorem temperatura spadła o 6°C. Ile było wieczorem?',2,'°C',[-6,-2,0,6,14],'Spadek oznacza odejmowanie. 8 − 6 = 2.');
  num(78,'Jaka jest różnica między −3°C i 4°C?',7,'°C',[1,3,4,6,8],'Od −3°C do zera są 3 stopnie, a od zera do 4°C jeszcze 4. Razem 7.',['thermo',-3,4]);
  const months=['styczeń','luty','marzec','kwiecień','maj','czerwiec','lipiec','sierpień','wrzesień','październik','listopad','grudzień'];
  ask(79,'Który miesiąc ma czasem 28, a czasem 29 dni?','luty',['styczeń','marzec','kwiecień','czerwiec','listopad'],'Luty ma 29 dni w roku przestępnym i 28 dni w roku zwykłym.');
  ask(79,'Który z tych miesięcy ma 30 dni?','wrzesień',['luty','marzec','maj','sierpień','grudzień'],'Po 30 dni mają kwiecień, czerwiec, wrzesień i listopad.');
  ask(79,'Który z tych miesięcy ma 31 dni?','sierpień',['kwiecień','czerwiec','wrzesień','listopad','luty'],'Lipiec i sierpień to dwa kolejne miesiące po 31 dni.');
  num(79,'Ile dni liczy rok przestępny?',366,'',[354,360,364,365,367],'Rok zwykły ma 365 dni. W przestępnym dochodzi 29 lutego, czyli jeden dzień.');
  ask(79,'Która data to 60. dzień roku przestępnego?','29 lutego',['28 lutego','27 lutego','1 marca','2 marca','31 stycznia'],'Styczeń ma 31 dni, luty w tym roku ma 29 dni. 31 + 29 = 60.');
  ask(79,'Dziś jest 31 grudnia. Jaka data była dokładnie 5 dni temu?','26 grudnia',['24 grudnia','25 grudnia','27 grudnia','28 grudnia','5 stycznia'],'Cofnij się o 5 dni. 31 − 5 = 26.');
  ask(80,'Pobyt u babci zaczyna się 6 stycznia rano i trwa 4 dni. Który dzień jest ostatni?','9 stycznia',['7 stycznia','8 stycznia','10 stycznia','11 stycznia','12 stycznia'],'6 stycznia to dzień pierwszy. Potem przychodzą 7, 8 i 9 stycznia.',['calendar',1,5,31,6]);
  num(80,'Policz dni od 31 stycznia do 10 lutego włącznie.',11,'',[8,9,10,12,13],'Policz 31 stycznia jako jeden dzień i dodaj 10 dni lutego. 1 + 10 = 11.');
  ask(80,'Wyjazd trwa 3 tygodnie. Pierwszym dniem jest 25 stycznia. Kiedy wypada 21. dzień?','14 lutego',['12 lutego','13 lutego','15 lutego','16 lutego','21 lutego'],'Od 25 do 31 stycznia włącznie jest 7 dni. Z 21 dni pozostaje 14 dni lutego.',['calendar',1,5,31,25]);
  num(91,'Obóz trwał od 30 stycznia rano do 9 lutego wieczorem. Ile dni obejmował?',11,'',[7,8,9,10,12],'Policz dwa dni stycznia, czyli 30 i 31, oraz dziewięć dni lutego. Razem 11 dni.');

  topic('roman','Liczby rzymskie i daty','82, 91','Od I do XII oraz dziesiątki do C');
  const roman=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];
  for(const [i,m] of months.entries()){
    const wrong=Array.from({length:5},(_,k)=>(i+[1,11,2,10,6][k])%12);
    const reason=`${m[0].toUpperCase()+m.slice(1)} ma numer ${i+1}. W zapisie rzymskim to ${roman[i]}.`;
    if(i%2===0)ask(82,`Który miesiąc oznacza liczba ${roman[i]} w dacie?`,m,wrong.map(j=>months[j]),reason);
    else ask(82,`Jak zapisać numer miesiąca „${m}” znakami rzymskimi?`,roman[i],wrong.map(j=>roman[j]),reason);
  }
  ask(82,'Jak zapiszesz datę Dnia Kobiet, czyli 8 marca?','8 III',['3 VIII','8 II','8 IV','8 XI','3 III'],'Najpierw zapisz dzień 8, a później numer marca, czyli III.');
  ask(91,'Co oznacza data 19 IX?','19 września',['19 czerwca','19 lipca','19 sierpnia','19 października','19 listopada'],'IX to 10 − 1, czyli 9. Dziewiątym miesiącem jest wrzesień.');
  ask(91,'Jak zapiszesz 21 czerwca z rzymskim numerem miesiąca?','21 VI',['21 IV','21 V','21 VII','21 VIII','21 IX'],'Czerwiec to miesiąc numer 6. Liczbę 6 zapisujemy jako VI.');
  ask(82,'Które rzędy w kinie sąsiadują z rzędem V?','IV i VI',['III i IV','IV i V','VI i VII','III i VI','IV i VII'],'V to 5. Tuż przed nim jest IV, a zaraz po nim VI.');
  for(const [symbol,n,why] of [['L',50,'Znak L oznacza 50. Litera V oznacza 5.'],['LXX',70,'L to 50. Dwa znaki X dają 20. 50 + 20 = 70.'],['LXXX',80,'Do 50 dodaj trzy dziesiątki. 50 + 30 = 80.'],['XC',90,'X przed C oznacza odejmowanie. 100 − 10 = 90.']]){
    num(82,`Jaką liczbę oznacza zapis ${symbol}?`,n,'',others([50,60,70,80,90,100],n),why);
  }

  topic('time','Zegary i upływ czasu','83–86, 90–91, 93','Minuty, kwadranse, godziny i doby');
  for(const [p,h,m,wrong] of [
    [83,18,10,['06:10','18:02','18:50','20:30','19:10']],
    [83,21,15,['09:15','21:03','21:45','22:15','15:45']],
    [83,13,45,['01:45','13:09','14:45','13:15','21:05']],
    [83,14,25,['02:25','14:05','14:35','15:25','17:10']],
    [90,7,45,['07:15','08:45','08:15','07:09','09:35']],
    [90,11,55,['11:05','12:55','11:50','12:05','10:55']]
  ]){
    const time=String(h).padStart(2,'0')+':'+m;
    ask(p,`Którą godzinę pokazuje zegar? Jest ${h<12?'przed południem':h<19?'po południu':'wieczór'}.`,time,wrong,
      `Długa wskazówka pokazuje ${m/5} · 5 = ${m} minut. Krótka jest między ${h%12} a ${h%12+1}. Jest ${time}.`,['clock',h,m]);
  }
  ask(83,'Ile czasu to 130 minut?','2 godz. 10 min',['1 godz. 30 min','1 godz. 50 min','2 godz.','2 godz. 30 min','3 godz. 10 min'],'2 godziny to 120 minut. Zostaje 130 − 120 = 10 minut.');
  num(83,'Ile minut mają 3 godziny i kwadrans?',195,'min',[105,135,165,180,215],'3 · 60 = 180 minut. Kwadrans to 15 minut. Razem 195 minut.');
  num(83,'Ile kwadransów mieści się w dwóch godzinach?',8,'',[2,4,6,10,12],'W godzinie są 4 kwadranse. W dwóch godzinach jest ich 2 · 4 = 8.');
  num(83,'Ile godzin mają dwie pełne doby?',48,'godz.',[12,24,36,46,60],'Doba to 24 godziny. 24 + 24 = 48.');
  ask(83,'Pobyt w hotelu rozpoczyna się 25 stycznia. Kiedy miną trzy doby?','28 stycznia',['24 stycznia','26 stycznia','27 stycznia','29 stycznia','30 stycznia'],'Po pierwszej dobie jest 26 stycznia, po drugiej 27, a po trzeciej 28.');
  ask(84,'Wyjazd był w sobotę o 05:00, a powrót w niedzielę o 22:30. Ile trwała wycieczka?','41 godz. 30 min',['17 godz. 30 min','24 godz.','29 godz. 30 min','40 godz. 30 min','42 godz. 30 min'],'W niedzielę o 05:00 mijają 24 godziny. Potem jeszcze 17 godz. 30 min. Razem 41 godz. 30 min.');
  num(84,'O 17:30 dzieci przyszły do kina. Film ruszył po kwadransie i skończył się o 19:15. Ile minut trwał?',90,'min',[45,60,75,105,120],'Film zaczął się o 17:45. Do 18:45 mija godzina, a do 19:15 jeszcze 30 minut.');
  ask(85,'Jest 09:45. Za dwa kwadranse zaczną się zawody. O której godzinie?','10:15',['09:15','09:55','10:00','10:30','10:45'],'Dwa kwadranse to 30 minut. Po 15 minutach jest 10:00, po następnych 15 jest 10:15.');
  ask(85,'Tata obudził się o 06:00 po 7 godzinach snu. O której zasnął?','23:00',['01:00','05:00','13:00','21:00','22:00'],'Cofnij się o 6 godzin do północy i jeszcze o 1 godzinę do 23:00.');
  ask(86,'Pociąg wyruszył o 11:40 i dojechał o 14:30. Ile trwała podróż?','2 godz. 50 min',['2 godz. 10 min','2 godz. 30 min','2 godz. 40 min','3 godz.','3 godz. 10 min'],'Od 11:40 do 13:40 mijają 2 godziny, a od 13:40 do 14:30 jeszcze 50 minut.');
  ask(86,'Pociąg ruszył o 07:20. Podróż trwała 2 godziny i 20 minut. O której dotarł na miejsce?','09:40',['08:40','09:00','09:20','10:20','10:40'],'Po dwóch godzinach jest 09:20. Dodaj jeszcze 20 minut.');
  num(86,'Droga na trening trwała 10 min, trening 45 min, odpoczynek 15 min i powrót 10 min. Ile minut minęło łącznie?',80,'min',[55,60,65,70,90],'10 + 45 + 15 + 10 = 80 minut. To godzina i 20 minut.');
  ask(91,'Ciastka trafiły do piekarnika o 15:20. Po pół godzinie są gotowe. O której je wyjąć?','15:50',['15:25','15:35','15:45','16:00','16:20'],'Pół godziny to 30 minut. 20 + 30 = 50, więc jest 15:50.');
  ask(93,'Ile czasu mija od 23:45 do 06:30 następnego dnia?','6 godz. 45 min',['5 godz. 45 min','6 godz. 15 min','6 godz. 30 min','7 godz.','7 godz. 15 min'],'Do północy mija 15 minut. Dodaj 6 godzin i 30 minut, a otrzymasz 6 godzin i 45 minut.');

  topic('mass','Masa i ważenie','74, 87–90','Kilogramy, dekagramy, gramy i przepisy');
  num(74,'Miska zawiera 30 dag mąki, 25 dag maślanki, 10 dag cukru, 5 dag skórki i 25 dag jagód. Ile ważą same składniki?',95,'dag',[65,70,80,90,100],'30 + 25 + 10 + 5 + 25 = 95 dag. To o 5 dag mniej niż kilogram.');
  num(87,'Waga jest w równowadze. Ile dekagramów ważą jabłka?',85,'dag',[50,70,75,80,95],'Dodaj odważniki. 50 + 20 + 10 + 5 = 85 dag.',['balance',false]);
  num(87,'Jabłka i mały odważnik równoważą 1 kg. Ile ważą same jabłka?',95,'dag',[5,50,90,100,105],'1 kg to 100 dag. Odejmij odważnik leżący z jabłkami. 100 − 5 = 95 dag.',['balance',true]);
  num(87,'Ile dekagramów to 1 kg i 70 dag?',170,'dag',[17,71,107,700,770],'1 kg to 100 dag. 100 + 70 = 170.');
  num(87,'Ile dekagramów to 2 kg i 3 dag?',203,'dag',[5,23,200,230,320],'2 kg to 200 dag. Dodaj tylko 3 dag. 200 + 3 = 203.');
  ask(87,'Jak zapisać 154 dag w kilogramach i dekagramach?','1 kg 54 dag',['1 kg 4 dag','1 kg 45 dag','1 kg 5 dag','15 kg 4 dag','5 kg 14 dag'],'W 154 dag jest 100 dag i jeszcze 54 dag. 100 dag to 1 kg.');
  num(87,'W każdym z 4 woreczków jest 25 dag orzechów. Ile kilogramów ważą orzechy razem?',1,'kg',[2,4,10,25,100],'4 · 25 dag = 100 dag, czyli 1 kg.');
  num(88,'Ile gramów to pół kilograma?',500,'g',[5,50,100,250,1000],'1 kg to 1000 g. Połowa z 1000 g to 500 g.');
  num(88,'Ile gramów to ćwierć kilograma?',250,'g',[25,100,200,400,500],'Ćwierć to jedna z czterech równych części. 1000 : 4 = 250.');
  num(88,'Ile gramów to 52 dag?',520,'g',[52,502,512,525,550],'W 1 dag jest 10 g. 52 · 10 = 520.');
  ask(88,'Który zapis oznacza 75 g?','7 dag 5 g',['5 dag 7 g','7 dag 0 g','75 dag','7 dag 50 g','70 dag 5 g'],'70 g to 7 dag. Zostaje 5 g.');
  ask(88,'Jak inaczej zapisać 125 g?','12 dag 5 g',['1 dag 25 g','12 dag 0 g','125 dag','15 dag 2 g','12 dag 50 g'],'12 dag to 120 g. Jeszcze 5 g daje 125 g.');
  num(88,'Dwa takie same jogurty ważą razem 500 g. Ile waży jeden?',250,'g',[100,125,200,300,500],'Podziel 500 g na dwie równe części. 500 : 2 = 250.');
  num(88,'Cztery jednakowe kostki masła ważą razem 800 g. Ile waży jedna?',200,'g',[80,100,160,250,400],'800 g : 4 = 200 g. Sprawdź, dodając 4 razy po 200 g.');
  num(89,'Na jedną porcję ciasta potrzeba 250 g masła. Ile najmniej kostek po 200 g wystarczy na dwie porcje?',3,'',[1,2,4,5,6],'Potrzeba 500 g. Dwie kostki to tylko 400 g, a trzy dają 600 g.');
  num(89,'Z 3 kostek po 200 g zużyto 500 g masła. Ile dekagramów zostało?',10,'dag',[1,5,20,50,100],'600 g − 500 g = 100 g. Jeden dekagram ma 10 g, więc zostało 10 dag.');
  num(89,'Ile gramów brakuje do 19 g, jeśli masz 1 dag i 7 g?',2,'g',[1,3,7,9,12],'1 dag i 7 g to 17 g. Różnica wynosi 19 − 17 = 2 g.');
  num(90,'Puszka z pomidorami waży 400 g. Same pomidory ważą 360 g. Ile waży pusta puszka?',40,'g',[4,20,30,60,760],'Od łącznej masy odejmij masę pomidorów. 400 − 360 = 40 g.');
  num(90,'Słoik z ogórkami waży 1000 g, a pusty słoik 400 g. Ile waży zawartość?',600,'g',[60,200,400,500,700],'1000 − 400 = 600 g. To masa ogórków z zalewą.');
  num(90,'Ile gramów to 50 dag i 8 g?',508,'g',[58,408,500,518,580],'50 dag to 500 g. Dodaj 8 g, a otrzymasz 508 g.');

  topic('extra','Zadania dodatkowe','92–93','Koraliki, brakujące liczby i porównania');
  num(92,'Która cyfra stoi na miejscu jedności w liczbie 112?',2,'',[0,1,10,11,12],'Cyfrę jedności znajdziesz na końcu po prawej stronie. To 2.');
  num(92,'Wybierz zapis liczby dziewięćdziesiąt osiem.',98,'',[18,89,90,908,980],'9 dziesiątek i 8 jedności to 90 + 8 = 98.');
  num(92,'Użyj każdej z cyfr 0, 1 i 7 raz. Jaka jest najmniejsza liczba trzycyfrowa, którą ułożysz?',107,'',[17,71,170,701,710],'Pierwszą cyfrą nie może być 0. Zacznij od 1, potem wstaw 0 i na końcu 7.');
  num(92,'O ile rosną liczby na kolejnych koralikach?',6,'',[2,4,5,7,8],'14 − 8 = 6 i 20 − 14 = 6. Za każdym razem dodajesz 6.',['beads',[8,14,20,26,32]]);
  num(92,'Jakiej liczby brakuje na koraliku ze znakiem zapytania?',38,'',[26,34,36,39,40],'Każdy krok to 6. Po 32 wpisz 38, a potem 44.',['beads',[20,26,32,'?',44]]);
  num(92,'Dokończ ciąg na koralikach. Jaka liczba będzie następna?',80,'',[75,76,78,82,84],'Między kolejnymi liczbami jest różnica 6. 74 + 6 = 80.',['beads',[56,62,68,74,'?']]);
  num(92,'Dodaj 30 i 70. Jaki otrzymasz wynik?',100,'',[10,40,70,90,110],'3 dziesiątki i 7 dziesiątek to 10 dziesiątek, czyli 100.');
  num(92,'Od 91 odejmij 91. Ile zostanie?',0,'',[1,9,10,90,91],'Gdy odejmujesz całą liczbę od niej samej, zostaje zero.');
  num(93,'W jednym pudełku jest 30 kredek, w drugim 40. Ile kredek jest razem?',70,'',[7,10,34,60,80],'3 dziesiątki i 4 dziesiątki dają 7 dziesiątek. 30 + 40 = 70.');
  ask(93,'Które działanie daje wynik większy niż 71 − 62?','71 − 52',['71 − 62','71 − 63','71 − 64','71 − 65','71 − 70'],'Od tej samej liczby odejmujesz mniej, więc więcej zostaje. 52 jest mniejsze od 62.');
  ask(93,'Które działanie daje wynik mniejszy niż 23 + 45?','23 + 43',['23 + 45','24 + 45','23 + 46','33 + 45','23 + 54'],'Gdy do 23 dodasz 43 zamiast 45, suma będzie o 2 mniejsza.');
  for(const [expr,result,wrong,why] of [
    ['□ + 12 = 30',18,[12,16,20,22,42],'30 − 12 = 18. Sprawdź sumę. 18 + 12 = 30.'],
    ['□ + 19 = 54',35,[25,33,34,45,73],'54 − 19 = 35. Dla ułatwienia odejmij 20 i dodaj 1.'],
    ['□ − 12 = 30',42,[18,22,32,40,52],'Dodaj odjętą liczbę do wyniku. 30 + 12 = 42.'],
    ['□ − 35 = 30',65,[5,35,55,60,75],'30 + 35 = 65. Sprawdź. 65 − 35 = 30.'],
    ['62 − □ = 50',12,[10,18,22,50,52],'Różnica między 62 a 50 to 12.'],
    ['93 − □ = 70',23,[13,20,22,27,33],'Od 93 odejmij 70. Wynik 23 wpisz do okienka.']
  ]) num(93,`Co wpiszesz w okienko?  ${expr}`,result,'',wrong,why);
  ask(93,'Ile czasu mija od 04:15 do 13:00 tego samego dnia?','8 godz. 45 min',['7 godz. 45 min','8 godz. 15 min','8 godz. 30 min','9 godz.','9 godz. 15 min'],'Do 05:00 jest 45 minut. Od 05:00 do 13:00 mija 8 godzin.');
  ask(93,'Ile czasu mija od południa do 17:30?','5 godz. 30 min',['4 godz. 30 min','5 godz.','5 godz. 15 min','6 godz.','6 godz. 30 min'],'Południe to 12:00. Do 17:00 mija 5 godzin. Dodaj pół godziny.');
  num(93,'Każdy samochód potrzebuje 4 opon. Ile opon trzeba przygotować dla 7 samochodów?',28,'',[11,16,21,24,32],'Policz 7 kompletów po 4 opony. 7 · 4 = 28.');

  const mix='math3-mix';
  topics.push({id:mix,grade:3,subjectId:'math',title:'Powtórka ze wszystkich tematów',pages:'53–93',
    book:'Matematyka · klasa 3',bookDescription:'Zeszyt ćwiczeń',isAggregate:true});
  const all=sets.flatMap(m=>m.questions.map(q=>({...q,sourceId:m.id})));
  window.Math3Topics=topics;
  window.QUIZ_MODULES.push(...sets,{id:mix,grade:3,kind:'text',isAggregate:true,subjectId:'math',topicId:mix,
    title:'Powtórka ze wszystkich tematów',subject:'Matematyka',description:'Każdy temat pojawi się w tej rundzie',questions:all});
})();
