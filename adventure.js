'use strict';
const {sin,cos,PI,min,max,abs,hypot,floor}=Math,TAU=PI*2;
const titles=['森の広場','くまの おやつ','いないいないばあ','りんごがり','きのこ がっそうだん','おさかな ぴょん','うさぎの ほしつなぎ','もりの シールちょう'];
const notes=[392,440,494,523,587,659,784,880],paint=['#ff665e','#ffad38','#ffd84f','#9fda58','#47d1c7','#59acff','#b796ff','#ff95c8'];
let R={},book={wins:[0,0,0,0,0,0],full:false};
try{const d=JSON.parse(localStorage.forestBook);if(d?.wins?.length===6)book=d}catch{}
const done=()=>book.wins.every(n=>n>=3);
function keep(){try{localStorage.forestBook=JSON.stringify(book)}catch{}}
const near=(x,y,a,b,r)=>hypot(x-a,y-b)<=r;
function at(x,y,a,k,fn){c.save();c.translate(x,y);c.rotate(a);c.scale(k,k);fn();c.restore()}
function fill(col){c.fillStyle=col;c.fill()}
function stroke(col,w){c.strokeStyle=col;c.lineWidth=w;c.stroke()}
function dot(x,y,r,col){c.beginPath();c.arc(x,y,r,0,TAU);fill(col)}
function txt(s,x,y,n,col='#743c23',w=0){c.textAlign='center';c.textBaseline='middle';c.font='900 '+n+'px "Hiragino Maru Gothic ProN","Hiragino Sans",sans-serif';if(w){c.lineWidth=w;c.strokeStyle='#fffbe3';c.strokeText(s,x,y)}c.fillStyle=col;c.fillText(s,x,y)}
function tag(x,y,w,h,col='#fff3cd'){
 c.beginPath();c.roundRect(x-w/2,y-h/2,w,h,min(h/2,49));stroke('#935132',12);fill(col);c.save();c.setLineDash([9,8]);c.beginPath();c.roundRect(x-w/2+10,y-h/2+10,w-20,h-20,min(h/2-10,39));stroke('#a354324f',3);c.restore()
}
function star(x,y,r,col='#ffd138',a=0){
 at(x,y,a,1,()=>{c.beginPath();for(let i=0;i<10;i++){const z=r*(i%2?.55:1);c.lineTo(sin(i*PI/5)*z,-cos(i*PI/5)*z)}c.closePath();stroke('#915028',r*.24);stroke('#fff7d2',r*.15);fill(col);dot(-r*.14,-r*.28,r*.09,'#ffffffad')})
}
const sites=[[717,1006],[203,693],[326,368],[175,1041],[1243,925],[1245,564]];
function begin(n,help=true){
 const level=(book.wins[n-1]||0)%3;
 R={level,guide:help&&n>0&&n<7?now()+5200:0,num:0,goal:[0,4+level,3*(1+level),5+level,8+level*2,6+level*2,5+level*2][n],hits:[],tunes:[],found:[],last:0};
 if(n===6){
 const shapes=[[[298,651],[441,335],[728,235],[982,418],[1172,710]],[[260,603],[404,336],[616,490],[766,234],[898,505],[1120,364],[1224,630]],[[716,862],[435,694],[273,469],[417,249],[713,407],[951,249],[1121,434],[1001,670],[854,775]]];
 R.points=shapes[level]
 }
}
function earn(x,y){
 if(R.finish||++R.num<R.goal)return;
 R.celebrate=!done();R.prize=R.level;book.wins[scene-1]++;R.celebrate=R.celebrate&&done();keep();R.finish=now()+2600;R.guide=0;pointers.clear();
 burst(x,y,'star',20);burst(724,481,'star',25);const current=R;
 setTimeout(()=>{if(current===R)play([523,659,784,1046],.135)},400)
}
function token(n,k,x,y,r,on=true){
 at(x,y,0,r/100,()=>{
 dot(0,0,101,'#894825');dot(0,0,96,on?['#ffce50','#81dace','#ff98ab'][k]:'#d7bb95');
 dot(0,0,83,on?'#fff8df':'#edd8b5');c.save();c.setLineDash([6,7]);stroke('#8a503b99',2);c.restore();
 if(!on){star(0,0,43,'#d2b089');return}
 if(n===1)sprite(1,fruit[k],0,0,.39);
 if(n===2){const [i,u,v,w]=[[6,1231,627,337],[6,141,681,232],[2,717,480,423]][k];c.beginPath();c.arc(0,0,75,0,TAU);c.clip();c.drawImage(art[i],u-w/2,v-w/2,w,w,-76,-76,152,152)}
 if(n===3)at(0,0,0,.68,()=>c.drawImage(colored(k,[0,2,3][k]),-182,-182));
 if(n===4||n===5){at(0,0,(k-1)*.26,n===4?.43:.69,()=>c.drawImage(colored(n===4?4:3,[0,7,5][k]),-182,-182));if(k)txt(k===1?'♪':'♫',49,-46,54,'#985123',5)}
 if(n===6){star(0,0,64,paint[k+2]);dot(-16,-3,5,'#67301d');dot(16,-3,5,'#67301d');c.beginPath();c.arc(0,5,11,.15,3);stroke('#67301d',4)}
 })
}
function hub(){
 for(let i=0;i<6;i++){let [x,y]=sites[i];tag(x,y,171,56,'#fff1c8');for(let j=0;j<3;j++)star(x+(j-1)*49,y,19,j<book.wins[i]?'#ffbd21':'#cdb58e')}
 tag(766,84,403,108);star(628,84,34);txt('シールちょう',804,87,42)
}
function album(t){
 c.drawImage(art[8],0,0);c.fillStyle='#44261158';c.fillRect(0,0,W,H);tag(724,600,1284,884,'#fff2cb');
 tag(724,83,540,110);txt(titles[7],724,86,47);
 for(let i=0;i<6;i++){
  let x=119+(i%2)*636,y=191+floor(i/2)*253;
  tag(x+285,y+115,571,224,['#ffdec3','#f9d8de','#e3efbb','#ffdfaa','#c0eef2','#d8d9fd'][i]);
  txt(titles[i+1],x+285,y+46,37);
  for(let k=0;k<3;k++)token(i+1,k,x+116+k*169,y+144,66,book.full||k<book.wins[i])
 }
 if(done()){tag(724,976,434,86,'#f9dab9');txt('星をリセット',724,978,42)}
 else txt('えを タッチして あそぼう',724,981,38);
 if(R.reset){c.fillStyle='#422415a6';c.fillRect(0,0,W,H);tag(724,543,900,458);
 txt('星を 0 に戻しますか？',724,437,55);txt('集めたシールは残ります',724,533,42);
 for(let i=0;i<2;i++){tag(517+i*414,658,354,114,i?'#ffbe92':'#baecd9');txt(i?'星を 0 にする':'やめる',517+i*414,661,43)}}
}
function albumTap(x,y){
 if(R.reset){
 if(abs(y-658)>57)return;
 if(abs(x-517)<177)R.reset=false;
 if(abs(x-931)<177&&done()){book.full=true;book.wins.fill(0);keep();R.reset=false;play([392,523,659])}
 return
 }
 if(done()&&abs(x-724)<217&&abs(y-976)<43){R.reset=true;return}
 for(let i=0;i<6;i++)if(abs(x-404-i%2*636)<286&&abs(y-306-floor(i/2)*253)<112)go(i+1)
}
function land(n){
 const im=art[9],w=im.width/2,h=im.height/2;
 c.drawImage(im,n%2*w+5,floor(n/2)*h+5,w-10,h-10,0,0,W,H)
}
function apple(i,t){
 const a=R.goal,l=floor(a/2),row=i>=l,j=row?i-l:i,n=row?a-l:l;
 return [W*(j+.5)/n+16*sin(t/740+i),row?517+32*cos(i*2):271+24*sin(i),1.16]
}
function orchard(t){
 land(0);
 const basket=724+R.level*88*sin(t/1320);
 shade(basket,1019,316,43,.5);
 at(basket,907,0,1,()=>{
 c.beginPath();c.ellipse(0,0,204,166,0,PI,TAU);stroke('#87441f',38);stroke('#efad58',22);
 c.beginPath();c.roundRect(-246,-57,492,166,62);fill('#b9652e');stroke('#72381c',9);
 for(let j=0;j<4;j++)for(let i=0;i<10;i++){c.beginPath();c.roundRect(-224+45*i,-46+j*36,43,33,12);fill((i+j)%2?'#e49147':'#f3b960')}
 });
 for(let i=0;i<R.goal;i++){
  let [x,y,s]=apple(i,t),p=R.hits[i]===undefined?0:min(1,(t-R.hits[i])/690);
  if(p){x+=(basket+(i%4-1.5)*101-x)*p;y+=(830-floor(i/4)*80-y)*p*p;s-=.56*p}
  sprite(0,toys[i%3],x,y,s,.07*sin(t/640+i)+p*.21)
 }
 tag(basket,899,523,61,'#d98942');star(basket,914,44)
}
function cap(i,t){
 const n=5+R.level,step=1300/n;
 return [74+step*(i+.5),735+cos(i*1.6)*81-max(0,sin(PI*min(1,(t-(R.hits[i]??-2000))/580)))*120,step/337]
}
const tones=new Map();
function colored(id,i){
 const key=id*10+i;if(tones.has(key))return tones.get(key);
 const el=document.createElement('canvas');el.width=el.height=364;const d=el.getContext('2d');
 const [x,y,path]=toys[id];d.translate(182-x,182-y);d.clip(path);d.drawImage(art[0],0,0);
 if(id===3&&i){
 // Keep the cream belly, lip and smile. Map the entire orange felt including pale edge fibers.
 const data=d.getImageData(0,0,364,364),v=data.data;
 const tint=[0,1,2].map(k=>parseInt(paint[i].slice(1+2*k,3+2*k),16)/255);
 for(let j=0;j<v.length;j+=4){
  if(!v[j+3])continue;
  const u=j/4%364-56,h=floor(j/1456)-80;
  const belly=39+.30*u+.00185*u*u;
  if(h<129+.18*(u-84)&&((u<108&&h>belly)||(u>=108&&u<157&&h>102+max(0,u-132)*1.44&&v[j+1]>v[j]*.62)))continue;
  const hi=max(v[j],v[j+1],v[j+2]),lo=min(v[j],v[j+1],v[j+2]);
  for(let k=0;k<3;k++)v[j+k]=lo+(hi-lo)*tint[k]
 }
 d.putImageData(data,0,0)
}else if(i){let data=d.getImageData(0,0,364,364),v=data.data;
 for(let j=0;j<v.length;j+=4)if(v[j+3]&&v[j]>v[j+1]*1.45&&v[j]>v[j+2]*1.75){
 const light=v[j]/255;for(let k=0;k<3;k++)v[j+k]=light*parseInt(paint[i].slice(1+2*k,3+2*k),16)
 }d.putImageData(data,0,0)}
 tones.set(key,el);return el
}
function band(t){
 land(1);
 for(let i=0;i<5+R.level;i++){
 const [x,y,s]=cap(i,t);shade(x,y+153*s,134*s,25,.45);
 at(x,y,0,s,()=>c.drawImage(colored(4,i),-182,-182));
 let p=(t-(R.hits[i]??-2000))/950;
 if(p<1){c.save();c.globalAlpha=1-p;txt('♪',x+30*sin(6*p),y-126*s-207*p,104,paint[i],12);c.restore()}
 }
}
function fish(i,t){
 const z=t/(2100-170*R.level)+i*2.1,p=min(1,(t-(R.hits[i]??-2000))/920);
 return [724+470*sin(z),325+i*550/(2+R.level)+38*cos(z*2)-145*sin(p*PI),1.21-.09*R.level+.3*sin(PI*p),cos(z)>0?-1:1]
}
function pond(t){
 land(2);
 for(let i=0;i<3+R.level;i++){
 let [x,y,s,dir]=fish(i,t);shade(x,y+85,117,24,.33);
 for(let j=1;j<=3;j++){dot(x+dir*(98+j*18),y+12*sin(t/222+j),5+j*2,'#dfffff99');stroke('#fff',2)}
 at(x,y,0,s,()=>{c.scale(dir,1);c.drawImage(colored(3,[0,7,5,3,6][i]),-182,-182)})
 }
}
function night(t){
 land(3);
 c.drawImage(art[7],24,711+sin(t/540)*7,297,396);
 for(let i=0;i<58;i++)dot(41+i*193%1370,146+i*137%728,2+sin(t/531+i),'#ffffda');
 if(R.found.length>1){c.beginPath();for(const i of R.found)c.lineTo(...R.points[i]);stroke('#ffb82475',23);stroke('#fff7ac',9)}
 R.points.forEach(([x,y],i)=>{
 const on=R.found.includes(i),r=on?59:67+5*sin(t/374+i);
 if(on){let g=c.createRadialGradient(x,y,0,x,y,135);g.addColorStop(0,'#ffde60dd');g.addColorStop(1,'#ffde6000');dot(x,y,135,g)}
 star(x,y,r,on?'#ffca28':'#b8c9f4',.12*sin(t/840+i));if(on){dot(x-14,y,5,'#724124');dot(x+14,y,5,'#724124')}
 })
}
function hand(x,y,f){
 c.beginPath();c.arc(x,y,42+24*f,0,TAU);stroke('#843a22aa',14);stroke('#fff9a6',8);
 at(x,y+30*(1-f),x>1190?.46:-.34,1.38-.17*f,()=>{
 c.beginPath();c.moveTo(-13,60);c.lineTo(-13,8);c.bezierCurveTo(-13,-10,13,-10,13,8);c.lineTo(13,43);
 for(let j=0;j<3;j++){let l=13+j*22;c.bezierCurveTo(l,29+j*7,l+22,31+j*7,l+22,51+j*7)}
 c.lineTo(78,90);c.quadraticCurveTo(72,131,39,131);c.quadraticCurveTo(8,134,-7,112);c.lineTo(-40,70);c.quadraticCurveTo(-45,46,-13,60);c.closePath();stroke('#894323',10);fill('#fffef4')
 })
}
const peekTargets=[[722,557],[262,882],[1230,708]];
function guide(t){
 if(t>=R.guide||R.finish)return;
 const a=(5200+t-R.guide)/1700,j=floor(a)%3,p=a%1;
 let x,y,cy=205;
 if(scene===1){const k=min(1,max(0,(p-.18)*1.5));x=fruit[j][0]*(1-k)+740*k;y=817-413*k;cy=570;sprite(1,fruit[j],x,y,.81-k*.56)}
 if(scene===2){const left=[0,1,2].filter(i=>!R.found.includes(i));[x,y]=peekTargets[left[j%left.length]??0];cy=185}
 if(scene===3){let q=0;while(q<R.goal&&R.hits[q]!==undefined)q++;if(q>=R.goal)return;[x,y]=apple(q,t);cy=683}
 if(scene===4){[x,y]=cap(j+1,t);y-=47;cy=284}
 if(scene===5){[x,y]=fish(1,t);cy=184}
 if(scene===6){const k=.5-.5*cos(p*PI);x=R.points[j][0]*(1-k)+R.points[j+1][0]*k;y=R.points[j][1]*(1-k)+R.points[j+1][1]*k;cy=966}
 const msg=['','くだものを おくちへ はこぼう','とびらや おともだちを タッチ','りんごを タッチして あつめよう','きのこを なぞって ならそう','おさかなを タッチしよう','ほしを なぞって つなごう'][scene];
 tag(724,cy,msg.length*44+100,91);txt(msg,724,cy+3,43);hand(x,y,sin(PI*p)**4)
}
function hud(t){
 if(!scene){hub();return}
 if(scene>=3){
 tag(80,78,116,113);txt('←',80,78,75);
 tag(1370,78,116,113);txt('♫',1370,77,62)
 }
 if(scene===7)return;
 if(scene===2)for(const i of R.found){const [x,y]=peekTargets[i];star(x,y+(i===0?176:103),38)}
 if(scene===2&&R.hideAt&&t>=R.hideAt&&!R.finish){door=bear=chick=false;R.found=[];R.hideAt=0;play([587,392])}
 tag(228,77,104,104);txt('?',228,79,65);
 const center=scene===1?1104:724;
 tag(center,74,350,103);
 for(let i=0;i<R.goal;i++)dot(center+(i-(R.goal-1)/2)*min(41,288/R.goal),99,min(13,113/R.goal),i<R.num?'#f77747':'#d4b995');
 for(let i=0;i<3;i++)star(center+(i-1)*67,53,24,book.wins[scene-1]>i?'#ffbe21':'#cdb58e');
 guide(t);
 if(R.finish){
 const age=t-R.finish+2600;
 if(age>=320)at(724,518,.08*sin(age/268),max(0,min(1,(age-320)/280,(2600-age)/260)),()=>{
 dot(0,0,291,'#fff8d4cf');token(scene,R.prize,0,0,221);
 for(let i=0;i<9;i++){let a=i*TAU/9+age/2300;star(285*cos(a),285*sin(a),34,paint[i%8],a)}
 tag(0,336,656,108);txt(R.celebrate?'ぜんぶ あつめたよ！':'シール ゲット！',0,338,52)
 })
 }
}
function destination(x,y){
 if(abs(x-766)<202&&abs(y-84)<54)return 7;
 for(let i=0;i<6;i++)if(abs(x-sites[i][0])<86&&abs(y-sites[i][1])<30)return i+1;
 for(let i=0;i<5;i++)if(c.isPointInPath(toys[i][2],x,y))return i<3?3:i===3?5:4;
 if(c.isPointInPath(headShape,x,y)||c.isPointInPath(bodyShape,x,y))return 1;
 if(x>=93&&x<=311&&y>=417&&y<=650&&(y>=525||near(x,y,203,525,110)))return 2;
 if(near(x,y,1243,413,110)||((x-1187)/53)**2+((y-304)/119)**2<1||((x-1330)/65)**2+((y-303)/102)**2<1)return 6;
 return 0
}
function findHit(x,y,t){
 if(scene===1)return fruit.findIndex((q,i)=>!foods.has(i)&&c.isPointInPath(q[2],x,y));
 if(scene===2){
 if(x>455&&x<970&&y>202&&y<762&&(y>441||near(x,y,719,441,260)))return 0;
 if(chick?near(x,y,142,676,99):near(x,y,280,874,91))return 1;
 if(bear?near(x,y,1231,626,167):((x-1230)/190)**2+((y-710)/90)**2<1)return 2
 }
 if(scene>=3&&scene<=5){
 const size=scene===3?R.goal:scene===4?5+R.level:3+R.level;
 for(let i=size-1;i>=0;i--){
 if(scene===3&&R.hits[i]!==undefined)continue;
 const [cx,cy,s,d=1]=[apple,cap,fish][scene-3](i,t);
 const [u,v,path]=toys[scene===3?i%3:scene===4?4:3];
 if(c.isPointInPath(path,u+(x-cx)/s*d,v+(y-cy)/s))return i
 }}
 if(scene===6)return R.points.findIndex(([u,v],i)=>!R.found.includes(i)&&near(x,y,u,v,70));
 return -1
}
function action(i,x,y,t,id){
 R.guide=0;
 if(scene===1){const [a,b]=fruit[i];foods.set(i,{x:a,y:b});pointers.get(id).i=i;play([392+i*98]);return}
 if(scene===2){
 if(R.found.includes(i)||R.hideAt)return;
 if(i===0)door=true;else if(i===1)chick=true;else bear=true;
 play([[392,523,659,784],[988,1175,988],[262,330,392]][i]);burst(x,y,'heart');
 R.found.push(i);if(R.found.length===3)R.hideAt=t+1050
 }
 if(scene===3){R.hits[i]=t;play([659,523,392]);burst(x,y)}
 if(scene===4){
 if(t-(R.hits[i]??-500)<140)return;
 R.hits[i]=t;play([notes[i]],.1,.085);R.tunes.push(notes[i]);burst(x,y);
 if(R.num+1===R.goal){const current=R;setTimeout(()=>{if(R===current)play(R.tunes,.12,.035)},1030)}
 }
 if(scene===5){
 if(t-(R.hits[i]??-1200)<920)return;
 R.hits[i]=t;play([notes[i],notes[i]*1.5]);burst(x,y,'water',17)
 }
 if(scene===6){R.found.push(i);play([notes[R.num%8],notes[R.num%8]*1.5]);burst(x,y)}
 earn(x,y)
}
