/* Compact, self-contained teaching aids. Captions distinguish illustrations
   and example data from the textbook's historical numbers. */
(() => {
  'use strict';
  const ink='#143451',muted='#465f78',grid='#cfdfeb',blue='#175e9f',teal='#087160',rust='#a44522';
  const txt=(x,y,v,s=13,align='middle',c=ink,weight=650)=>`<text x="${x}" y="${y}" font-size="${s}" text-anchor="${align}" fill="${c}" font-weight="${weight}">${v}</text>`;
  const ln=(x,y,u,v,col=grid,w=1,dash='')=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${col}" stroke-width="${w}" stroke-dasharray="${dash||'none'}"/>`;
  const rect=(x,y,w,h,fill,r=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
  const point=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="white" stroke-width="1.5"/>`;
  const svg=(h,alt,body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 ${h}" role="img" aria-label="${alt}">${body}</svg>`;
  const fig=(caption,chart,foot='')=>`<figure class="pop-figure"><figcaption>${caption}</figcaption>${chart}${foot?'<small>'+foot+'</small>':''}</figure>`;
  const table=(headers,rows)=>'<table><thead><tr>'+headers.map(x=>'<th scope="col">'+x+'</th>').join('')+'</tr></thead><tbody>'+
    rows.map(row=>'<tr><th scope="row">'+row[0]+'</th>'+row.slice(1).map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
  const each=(a,f)=>a.map(f).join('');
  const drawings={
    trend(){
      const y=n=>153-6.5*(n-20);
      let body=each([20,25,30,35,40],n=>ln(31,y(n),332,y(n))+txt(25,y(n)+4,n,12,'end',muted))+
        each([1946,1965,1985,2005,2024],n=>{const x=33+(n-1946)*3.82;return txt(x,173,n,12)+ln(x,153,x,157,muted);});
      const shape='M33 129 C65 105 85 81 108 77 S162 35 196 33 S250 35 268 34 S279 31 287 32 S304 31 314 33 L331 39';
      body+=`<path d="${shape} L331 152 L33 152 Z" fill="#d9efe8"/><path d="${shape}" fill="none" stroke="${teal}" stroke-linecap="round" stroke-width="3.8"/>`+
        point(33,129,4.5,teal)+point(331,39,4.5,teal);
      return fig('Ludność Polski w mln osób',svg(183,'Schemat. W 1946 r. nieco poniżej 25 mln, potem silny wzrost do lat 90. i niewielkie zmiany. W 2024 r. około 37,5 mln.',body),'Schemat na podstawie wykresu ze s. 91. Oś pionowa zaczyna się od 20 mln.');
    },
    polandRates(){
      const data=[[1950,19.1,'+19,1‰'],[2002,-0.1,'−0,1‰'],[2023,-3.6,'−3,6‰']];
      const body=each(data,([year,n,label],i)=>{
        const y=30+35*i,dx=8.5*n;
        return txt(10,y+5,year,14,'start')+rect(118+Math.min(0,dx),y-9,Math.max(1.6,Math.abs(dx)),18,n>0?teal:rust,2)+
          txt(118+Math.max(0,dx)+7,y+5,label,14,'start',n>0?teal:rust);
      })+ln(118,14,118,116,ink,1.15)+txt(118,130,'0',12);
      return fig('Polska • współczynnik przyrostu naturalnego',svg(138,'1950 rok plus 19,1 promila. 2002 rok minus 0,1 promila. 2023 rok minus 3,6 promila.',body),'Wybrane lata. Dane z tekstu na s. 92 i 94.');
    },
    cross(){
      const x=i=>58+90*i, y=n=>166-12*(n-6);
      let b=point(22,16,5,blue)+txt(33,21,'Urodzenia',13,'start',blue)+rect(208,11,10,10,rust,1)+txt(226,21,'Zgony',13,'start',rust);
      b+=each([6,8,10,12,14],n=>txt(36,y(n)+4,n+'‰',12,'end',muted)+ln(45,y(n),341,y(n)));
      b+=each([1,2,3,4],(n,i)=>txt(x(i),185,'Rok '+n,13));
      const series=(data,c,marker,dash)=>each(data,(n,i)=>i?ln(x(i-1),y(data[i-1]),x(i),y(n),c,3,dash):'')+each(data,(n,i)=>marker(x(i),y(n)));
      b+=series([12,10,8,10],blue,(a,b)=>point(a,b,6.1,blue),'');
      b+=series([8,10,12,9],rust,(a,b)=>rect(a-3.5,b-3.5,7,7,rust,0.5),'6 3');
      return fig('Urodzenia i zgony na 1000 mieszkańców',svg(194,'Rok 1: 12 urodzeń i 8 zgonów. Rok 2: po 10. Rok 3: 8 urodzeń i 12 zgonów. Rok 4: 10 urodzeń i 9 zgonów na 1000 mieszkańców.',b),'Przykładowe dane z jednej gminy.');
    },
    polandData(){
      return fig('Polska • 2023 r.',table(['Dane do obliczeń','Liczba osób'],[
        ['Urodzenia','272 451'],['Zgony','409 036'],['Ludność 31 grudnia','37 636 510']
      ]),'Dane z przykładu na s. 92. Możesz użyć kalkulatora.');
    },
    towns(){
      return fig('Trzy gminy • dane do ćwiczenia',table(['Gmina','Ludność','Urodzenia','Zgony'],[
        ['Lipowa','50 000','510','410'],['Leśna','15 000','180','120'],['Polna','30 000','290','320']
      ]),'Dane dotyczą tego samego roku.');
    },
    legend(){
      const rows=[['#ef9b4f','powyżej 1‰'],['#ffe1ac','0‰ do 1‰'],['#d7e5f4','−1,9‰ do poniżej 0‰'],['#abc9e4','−3,9‰ do −2‰'],['#75a6cf','−5,9‰ do −4‰'],['#4077a9','−8‰ do −6‰'],['#143b69','poniżej −8‰']];
      return fig('Współczynnik przyrostu naturalnego w 2023 r.',svg(189,'Od pomarańczowego powyżej 1 promila, przez jasne odcienie przy zerze, do ciemnoniebieskiego poniżej minus 8 promili.',each(rows,([col,label],i)=>{
        const y=7+25.3*i;return rect(61,y,45,19,col,2)+txt(121,y+14,label,14,'start');
      })),'Legenda na podstawie mapy powiatów ze s. 93. Dokładność do 0,1‰.');
    },
    regions(){
      const pl=window.QUIZ_MODULES.find(m=>m.id==='poland-regions');
      const paths=each(pl.paths,p=>`<path d="${p.d}" fill="${p.id===13?'#174b7b':p.id===15?'#087160':'#dfe9f3'}" stroke="#7193ac" stroke-width="1.6" stroke-linejoin="round"/>`);
      const b=`<g transform="translate(2 5) scale(.387)">${paths}</g>`+
        each([[13,1,'−6,1‰','#174b7b'],[15,2,'−1,3‰',teal]],([id,no,label,col],i)=>{
          const region=pl.questions.find(r=>r.id==='region-'+id);
          const x=2+.387*region.x,y=5+.387*region.y,ty=85+49*i;
          return point(x,y,10,'#fff')+txt(x,y+5,no,14,'middle',col,800)+rect(246,ty-17,108,36,'#fff',8)+
            point(262,ty,11,col)+txt(262,ty+5,no,14,'middle','#fff')+txt(312,ty+5,label,16,'middle',col,750);
        })+txt(300,47,'Wynik w ‰',13);
      return fig('Polska • dwa województwa w 2023 r.',svg(225,'Numer 1 leży w regionie Kielc i ma −6,1‰. Numer 2 leży w regionie Krakowa i ma −1,3‰.',b),'Wartości z ramki na s. 94. Kolor szary oznacza pozostałe województwa.');
    },
    europe1950(){
      const data=[['Włochy',9.8,'9,8'],['Polska',19.1,'19,1'],['Irlandia',8.6,'8,6'],['Bułgaria',15,'15,0']];
      const b=each([0,5,10,15,20],n=>ln(85+n*10,8,85+n*10,143)+txt(85+n*10,159,n,12,'middle',muted))+
        each(data,([name,v,label],i)=>{
          const y=24+34*i;
          return txt(76,y+5,name,14,'end')+rect(85,y-9,10*v,18,i===1?teal:blue,3)+txt(91+10*v,y+5,label+'‰',14,'start');
        });
      return fig('Współczynnik przyrostu naturalnego • 1950 r.',svg(169,'Włochy 9,8‰, Polska 19,1‰, Irlandia 8,6‰, Bułgaria 15‰.',b),'Na podstawie danych z tekstu na s. 94.');
    },
    bulgaria(){
      const x=i=>63+128*i,y=n=>28-13*n;
      const data=[[-6.7,'−6,7‰',2019],[-9.5,'−9,5‰',2021],[-6.8,'−6,8‰',2023]];
      const b=each([0,-2,-4,-6,-8,-10],n=>txt(35,y(n)+4,String(n).replace('-','−'),12,'end',muted)+ln(43,y(n),344,y(n),n?grid:ink))+
        each(data,([n,label,year],i)=>txt(x(i),18,year,14)+rect(x(i)-22,29,44,y(n)-29,i===1?rust:blue,2)+txt(x(i),y(n)+18,label,14));
      return fig('Bułgaria • przyrost naturalny na 1000 osób',svg(182,'2019 rok −6,7‰. 2021 rok −9,5‰. 2023 rok −6,8‰.',b),'Wartości dla wybranych lat przytoczone w tekście na s. 94.');
    },
    ranking(){
      return fig('Porównanie końców linii w 2023 r.',table(['Linia na wykresie','Państwo'],[
        ['Najwyższa','Irlandia'],['Druga od góry','Szwajcaria'],['Dwie niższe','Litwa i Bułgaria']
      ]),'Odczyt z prawej strony wykresu na s. 94.');
    }
  };
  window.PopulationFigure=key=>drawings[key]();
})();
