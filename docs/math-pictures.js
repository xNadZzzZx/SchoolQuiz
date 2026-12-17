/* Compact, scalable diagrams. Only exercise data from the bundled modules
   reaches the SVG builder. Measurements always come from a scale or a label. */
(() => {
  'use strict';
  const ink='#183c52', teal='#007961', blue='#2366a5', coral='#d84432', mint='#b8ead4';
  const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const text=(x,y,t,size=15,color=ink,weight=700)=>`<text x="${x}" y="${y}" fill="${color}" font-size="${size}" font-weight="${weight}" text-anchor="middle">${t}</text>`;
  const line=(x,y,a,b,color=ink,w=2)=>`<line x1="${x}" y1="${y}" x2="${a}" y2="${b}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`;
  const rect=(x,y,w,h,fill,stroke='none',r=0,sw=1.6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
  const dot=(x,y,r,fill,stroke='none',sw=1.5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
  const path=(d,fill='none',stroke=teal,w=3)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const wrap=(h,body,label,w=320)=>`<div class="diagram"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg></div>`;
  const drawings={
    ruler(a,b){
      const x=i=>23+9*i;
      return wrap(91,rect(10,36,300,49,'#ffecb6','#dcaa35',5)+
        many(31,i=>line(x(i),36,x(i),i%10===0?60:i%5===0?54:46,ink,i%5?1:2))+
        many(4,i=>text(x(i*10),78,i+(i===3?' cm':''),14))+
        line(x(a),21,x(b),21,teal,5)+[a,b].map(i=>line(x(i),14,x(i),35,teal,2.4)).join(''),
        `Linijka. Początek przy ${a} mm, koniec przy ${b} mm.`);
    },
    line(){
      const pts=[[28,99],[73,26],[99,72],[190,27],[208,94],[290,54]];
      return wrap(126,path('M'+pts.map(p=>p.join(' ')).join(' L'))+
        pts.map(([x,y],i)=>dot(x,y,4.2,coral)+text(x,y+(i%2?-10:20),'ABCDEF'[i])).join(''),'Łamana od A przez B, C, D i E do F');
    },
    box(w,h,unit,detail){
      const scale=Math.min(186/w,100/h), a=w*scale,b=h*scale,x=170-a/2,y=30;
      let body=rect(x,y,a,b,'#c7e6fb',blue,0,2.6)+text(170,20,w+' '+unit)+text(x-31,y+b/2+5,h+' '+unit);
      if(detail==='letters'){
        body+=text(x-9,y-6,'K')+text(x+a+9,y-6,'L')+text(x+a+9,y+b+15,'M')+text(x-9,y+b+15,'N');
      }else if(detail){
        const half=detail*scale/2, mid=y+b/2;
        body+=line(x+a,mid-half,x+a,mid+half,'#f5f9fc',5)+line(x+a,mid-half,x+a,mid+half,coral,3)+
          text(x+a+26,mid+5,detail+' '+unit,14,coral);
      }
      return wrap(Math.ceil(y+b+23),body,`Prostokąt o bokach ${w} i ${h} ${unit}`+(typeof detail==='number'?`, przerwa ${detail} ${unit}`:''));
    },
    grid(w,h){
      const a=26,x=160-w*a/2;
      return wrap(50+h*a,rect(x,25,a*w,a*h,mint)+
        many(w+3,i=>line(x+(i-1)*a,4,x+(i-1)*a,46+h*a,'#96b7bf',1))+
        many(h+1,i=>line(x-28,25+i*a,x+(w+1)*a+2,25+i*a,'#96b7bf',1))+
        rect(x,25,a*w,a*h,'none',teal,0,3.8),`Prostokąt ma ${w} kratek szerokości i ${h} wysokości.`);
    },
    parking(){
      return wrap(188,rect(185,112,60,50,'#e1e9ed','#79919f')+path('M45 32 H245 V112 H185 V162 H45 Z',mint)+
        text(145,22,'20 m')+text(22,102,'15 m',14)+text(215,179,'6 m',14)+text(265,143,'5 m',14)+
        text(215,140,'parking',12)+text(113,153,'?',18,teal)+text(231,77,'?',18,teal),
        'Działka 20 m na 15 m, w prawym dolnym rogu parking 6 m na 5 m.');
    },
    triangle(side,base,unknown){
      const scale=12,half=scale*base/2, height=Math.sqrt((scale*side)**2-half**2),y=18+height;
      return wrap(Math.ceil(y+30),path(`M160 18 L${160-half} ${y} H${160+half} Z`,'#ffdeb3','#ae5613')+
        text(160-half/2-31,20+height/2,side+' cm')+text(160+half/2+31,20+height/2,side+' cm')+
        text(160,y+21,unknown?'? cm':base+' cm'),`Dwa boki po ${side} cm, podstawa ${unknown?'nieznana':base+' cm'}`);
    },
    polygon(n){
      const pts=n==='notch'?[[70,17],[250,17],[250,138],[160,72],[70,138]]:
        Array.from({length:n},(_,i)=>[160+80*Math.sin(i*2*Math.PI/n),78-64*Math.cos(i*2*Math.PI/n)]);
      return wrap(156,path('M'+pts.map(p=>p.join(' ')).join(' L')+' Z',mint)+pts.map(([x,y],i)=>dot(x,y,5,i?teal:coral,'white',1)).join(''),
        'Wielokąt o '+pts.length+' bokach');
    },
    gallery(){
      const shapes=['M13 44 L35 10 L58 42 L79 10','M20 24 A24 18 0 1 1 68 24 A24 18 0 1 1 20 24 Z',
        'M18 45 Q14 0 68 14','M15 42 L25 8 L76 16 L67 44 Z','M18 10 L45 44 L75 15','M18 43 H74 Q80 8 18 18 Z'];
      return wrap(156,shapes.map((d,i)=>`<g transform="translate(${10+i%3*104} ${5+Math.floor(i/3)*75})">${path(d,'none',blue)}${text(45,65,i+1)}</g>`).join(''),
        'Rysunki od 1 do 6. Pierwszy ma trzy połączone odcinki, drugi jest owalem, trzeci łukiem, czwarty czworokątem, piąty ma kształt litery V, szósty zawiera łuk.');
    },
    code(){
      const parts=['↓↓↓','↗↗','↘↘','↑↑↑','←←←←'];
      return wrap(60,parts.map((p,i)=>text([32,94,144,195,268][i],37,p,19,[teal,blue,coral,teal,blue][i])).join(''),parts.join(' '));
    },
    places(a,b,c){
      return wrap(98,[a,b,c].map((v,i)=>rect(6+i*105,8,98,82,['#d9f3ea','#e4efff','#ffeabe'][i],'none',10)+
        text(55+i*105,31,['Setki','Dziesiątki','Jedności'][i],14)+text(55+i*105,72,v,31)).join(''),
        `Setki ${a}, dziesiątki ${b}, jedności ${c}`);
    },
    axis(start,step,gap){
      return wrap(82,line(12,28,305,28)+path('M296 21 L307 28 L296 35','none',ink,2)+many(5,i=>{
        const x=33+61*i;
        return line(x,19,x,37)+text(x,62,i===gap?'?':start+step*i,17,i===gap?coral:ink);
      }),many(5,i=>i===gap?'? ':start+step*i+' '));
    },
    cash(a,b,c){
      // Each row contains only one denomination.
      let y=9,body='';
      [a,b].forEach((n,j)=>{
        if(!n)return;
        body+=many(n,i=>{
          const x=160-30*n+60*i, color=j?'#9c5030':teal;
          return rect(x,y,55,35,j?'#ffdeca':mint,color,4)+rect(x+4,y+4,47,27,'none',color,3,0.8)+text(x+27.5,y+22,j?'10 zł':'100 zł',13,color);
        });
        y+=45;
      });
      if(c){body+=many(c,i=>dot(160-(c-1)*17+34*i,y+15,15,'#fcdf88','#b58827')+text(160-(c-1)*17+34*i,y+19,'1 zł',11));y+=39;}
      return wrap(y,body,`${a} razy 100 zł, ${b} razy 10 zł i ${c} razy 1 zł`);
    },
    flags(n){
      return wrap(100,line(15,62,291,62,'#78a9c1',3)+many(n,i=>{
        const x=15+i*276/(n-1);
        return line(x,16,x,62)+path(`M${x+1} 16 l19 8 -19 8 Z`,coral,coral,1)+dot(x,62,3,ink);
      })+text(160,88,'Między sąsiednimi flagami jest 10 m',14),`${n} chorągiewek co 10 metrów`);
    },
    thermo(t,u){
      const pair=u!==undefined;
      const body=(pair?[t,u]:[t]).map((v,i)=>{
        const x=pair?86+i*150:115;
        const y=k=>119-k*5;
        return rect(x-7,9,14,177,'white',ink,7,2)+dot(x,185,13,'white',ink,2)+dot(x,185,9,coral)+
          rect(x-4,y(v),8,185-y(v),coral)+many(31,j=>{
            const k=20-j;
            return line(x-11,y(k),x-(k%5?16:23),y(k),ink,k%5?1:1.9)+(k%5?'':text(x-42,y(k)+5,String(k).replace('-','−'),14));
          })+text(x+22,27,'°C',14)+line(x-7,y(v),x+7,y(v),coral,1.5);
      }).join('');
      return wrap(206,body,`Termometr. ${t}°C`+(pair?` i ${u}°C`:''),pair?300:205);
    },
    calendar(m,offset,days,marked){
      return wrap(198,rect(18,4,284,190,'white','#bfdbd3',10)+text(160,26,['','Styczeń','Luty'][m],17,teal)+
        ['Pn','Wt','Śr','Cz','Pt','So','Nd'].map((day,i)=>text(40+i*40,49,day,14,i===6?coral:ink)).join('')+
        many(days,i=>{
          const k=offset+i,x=40+k%7*40,y=69+23*Math.floor(k/7);
          return (i+1===marked?rect(x-15,y-16,30,21,teal,'none',6):'')+text(x,y,i+1,14,i+1===marked?'white':k%7===6?coral:ink);
        }),'Kartka kalendarza. Wyróżniono '+marked+' stycznia.');
    },
    clock(h,m){
      const point=(k,r)=>[100+r*Math.sin(k*Math.PI/30),100-r*Math.cos(k*Math.PI/30)];
      const hand=(value,r,color,width)=>line(100,100,...point(value,r),color,width);
      return wrap(200,dot(100,100,95,'white',teal,6)+many(60,i=>line(...point(i,i%5?87:82),...point(i,90),i%5?'#9ab6be':ink,i%5?1.2:2.4))+
        many(12,i=>{const [x,y]=point(i*5,69);return text(x,y+5.7,i||12,17);})+
        hand(h%12*5+m/12,39,ink,7)+hand(m,56,coral,4.4)+dot(100,100,6,ink,'white',1.5),
        `Krótka wskazówka jest za ${h%12}, długa na ${m/5}.`,200);
    },
    balance(extra){
      const weights=extra?['1 kg']:['50','20','10','5'];
      return wrap(145,path('M142 122 L160 60 L178 122 Z','#94baca',ink,2)+rect(114,122,92,9,ink,'none',4)+
        line(72,79,248,79,ink,6)+dot(160,79,7,'#f5bc57',ink)+
        [72,248].map(x=>path(`M${x-65} 66 h130 l-9 12 h-112 Z`,'#ffd57f','#946022',1.7)).join('')+
        [0,1,2].map(i=>{const x=(extra?31:50)+i*25,y=i===1?32:50;
          return dot(x,y,14,coral)+line(x,y-13,x+3,y-20,teal,3)+dot(x-5,y-5,3,'#ffb298');}).join('')+
        (extra?rect(99,34,32,31,'#dce9ef',ink,5)+text(115,48,'5',13)+text(115,60,'dag',11):'')+
        weights.map((v,i)=>{const x=extra?248:200+i*32;
          return rect(x-(extra?26:14),26,extra?52:28,39,'#dce9ef',ink,5)+text(x,extra?51:45,v,14)+(extra?'':text(x,59,'dag',11));}).join(''),
        extra?'Po lewej jabłka i 5 dag, po prawej 1 kg.':'Po lewej jabłka, po prawej 50, 20, 10 i 5 dag.');
    },
    beads(values){
      return wrap(78,line(6,39,314,39,'#a8754b',3)+values.map((v,i)=>dot(40+i*60,39,24,v==='?'?'#ffdf95':mint)+text(40+i*60,46,v,20)).join(''),
        'Koraliki z liczbami '+values.join(', '));
    }
  };
  window.MathPicture=spec=>spec?drawings[spec[0]](...spec.slice(1)):'';
})();
