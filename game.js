'use strict';
const canvas=document.querySelector('canvas'),c=canvas.getContext('2d',{alpha:false}),W=1448,H=1086;
const names='01-forest 02-snack 03-peekaboo happy clear shut friends bunny meadow lands'.split(' ');
let scene=0,audio,muted=false,ready=false,chew=0,door=false,bear=false,chick=false,stamp=0,lastSound=0;
const pointers=new Map(),effects=[],moves=new Map(),foods=new Map(),now=()=>performance.now();
const art=names.map(n=>{let im=new Image();im.src=n+(n==='bunny'?'.png':'.jpg');return im});
try{muted=localStorage.moriMute==='1'}catch{}
function unlock(){if(muted)return;try{audio??=new (window.AudioContext||window.webkitAudioContext)();if(audio.state==='suspended')audio.resume();startMusic()}catch{}}
function play(notes,d=.11,vol=.055){
 if(!audio||muted||now()-lastSound<45)return;lastSound=now();
 notes.forEach((f,i)=>{const t=audio.currentTime+i*d,o=audio.createOscillator(),g=audio.createGain();
 o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*1.035,t+.095);
 g.gain.setValueAtTime(.00001,t);g.gain.exponentialRampToValueAtTime(vol,t+.016);g.gain.exponentialRampToValueAtTime(.00001,t+.32);
 o.connect(g).connect(audio.destination);o.start(t);o.stop(t+.33)})
}
function go(n,help=true){
 begin(n,help);
 scene=n;chew=0;door=bear=chick=false;foods.clear();moves.clear();pointers.clear();effects.length=0;stamp=now();
 canvas.setAttribute('aria-label',titles[n]);
 document.querySelector('#veil').style.backgroundImage='url('+names[n<3?n:0]+'.jpg)';
 document.querySelector("h1").textContent=n?titles[n]:"くまちゃんの ふしぎな森";canvas.animate([{opacity:.65},{opacity:1}],{duration:210});play([[659,523,392],[392,523,659],[330,392,587]][n%3]);wake()
}
document.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{unlock();if(ready&&!R.reset)go(i)});
const fruit=[
 [241,811,'M194 649 Q220 634 242 674 Q278 609 364 622 Q357 705 254 724 L254 739 C410 631 447 967 253 961 Q139 987 97 850 Q70 684 217 719 Z'],
 [724,821,'M558 910 Q580 866 672 811 Q677 759 594 821 Q537 851 596 765 Q652 710 706 778 Q771 637 831 675 Q861 702 826 797 Q908 801 897 895 L867 908 Q843 984 809 950 L788 878 Q750 956 630 966 Q558 968 558 910'],
 [1210,810,'M1224 740 L1250 683 L1228 663 L1246 643 L1284 671 L1268 696 Q1351 668 1383 748 L1347 739 Q1358 796 1321 838 Q1333 894 1267 902 Q1207 971 1153 943 Q1075 963 1073 856 Q1038 784 1111 763 Q1126 644 1224 740']
];
const toys=[
 [150,250,'M146 211 C147 189 138 169 134 151 Q143 149 155 150 C159 165 164 182 164 205 C183 171 209 169 239 184 Q231 203 216 215 C244 237 245 273 222 307 C208 328 181 355 145 337 C112 348 94 335 75 298 C55 262 63 221 89 207 Q115 190 146 211 Z'],
 [330,135,'M324 99 L310 45 L334 42 L340 81 Q362 26 416 40 Q403 100 346 95 C468 37 418 249 330 214 C222 250 199 17 324 99'],
 [465,275,'M460 242 L447 189 L467 183 L473 228 Q503 175 543 191 Q533 244 477 242 C595 186 543 391 460 348 C378 372 346 175 460 242'],
 [1266,762,'M1172 712 Q1173 710 1177 710 Q1211 676 1254 686 C1275 672 1306 676 1308 702 Q1323 708 1320 725 Q1329 738 1321 753 L1321 778 Q1344 768 1361 781 Q1376 796 1335 812 C1337 829 1314 858 1301 842 Q1290 829 1296 803 L1271 798 Q1267 822 1254 801 Q1241 817 1239 795 Q1228 810 1224 790 C1191 776 1166 743 1173 725 Q1174 722 1177 721 Q1169 719 1172 712 Z'],
 [174,901,'M22 917 C10 839 86 733 176 746 C302 747 391 886 275 922 L236 923 Q287 1063 221 1054 L135 1055 Q92 1041 132 944 Q31 966 22 917'],
 [1251,364,'M1113 466 Q1111 443 1129 435 Q1115 381 1190 326 C1147 123 1342 147 1259 321 C1416 88 1476 312 1354 350 Q1371 373 1331 388 Q1356 440 1307 493 Q1283 466 1193 478 Q1174 465 1154 481 Q1122 487 1113 466']
];
for(const row of [...fruit,...toys])row[2]=new Path2D(row[2]);
function sprite(im,[x,y,path],X,Y,s=1,angle=0){
 c.save();c.translate(X,Y);c.rotate(angle);c.scale(s,s);c.translate(-x,-y);c.clip(path);c.drawImage(art[im],0,0);c.restore()
}
function patch(i,x,y,w,h){c.drawImage(art[i],x,y,w,h,x,y,w,h)}
function burst(x,y,type='star',count=9){
 for(let j=0;j<count;j++){let a=6.283*j/count;effects.push({t:now(),x,y,type,dx:Math.cos(a)*(75+Math.random()*105),dy:Math.sin(a)*100-135,r:12+Math.random()*22,color:['#ffdc49','#fffbea','#ffa77b','#fff4a3'][j%4]})}
 if(effects.length>110)effects.splice(0,effects.length-110);wake()
}
function particles(t){
 for(let i=effects.length-1;i>=0;i--){
 let e=effects[i],p=(t-e.t)/940;if(p>=1){effects.splice(i,1);continue}p=Math.max(p,0);
 c.save();c.globalAlpha=Math.min(1,(1-p)*2);c.translate(e.x+e.dx*p,e.y+e.dy*p+90*p*p*(e.type==='heart'?0:1));let r=e.r*(.4+.6*Math.sin(p*Math.PI));c.scale(r,r);c.beginPath();c.fillStyle=e.color;
 if(e.type==='heart'){c.fillStyle='#ff686f';c.moveTo(0,1);c.bezierCurveTo(-2,-.25,-.75,-1.6,0,-.6);c.bezierCurveTo(.75,-1.6,2,-.25,0,1)}
 else if(e.type==='water'){c.fillStyle='#aff8ffe0';c.arc(0,0,1,0,7)}
 else{c.rotate(p*2);for(let k=0;k<10;k++){c.rotate(Math.PI/5);c.lineTo(0,k%2?1:.52)}c.closePath()}
 c.strokeStyle='#fff9d7';c.lineWidth=.09;c.fill();c.stroke();c.restore()}
}
function snack(t){
 c.drawImage(art[1],0,0);
 if(t<chew)patch(3,0,0,W,578);else{let b=blink(t);lid(1,610,297,32,b);lid(1,866,286,32,b)}
 for(let [i,f] of foods){
 let [x,y]=fruit[i],left=i===0?24:i===1?493:986;
 patch(3,left,606,441,429);
 if(f.end===undefined){sprite(1,fruit[i],f.x,f.y,.89);continue}
 let p=Math.max(0,(t-f.end)/440);
 if(p<1){let k=1-(1-p)**2;sprite(1,fruit[i],f.x+(745-f.x)*k,f.y+(402-f.y)*k-115*Math.sin(Math.PI*p),.9-.84*p,p*.28)}
 else if(!f.ate){f.ate=true;earn(736,300);chew=t+1120;play([[247,196,330,523],[294,220,370,587],[330,247,392,659]][i],.145);burst(736,300,'heart',6)}
 if(p>3.1){sprite(1,fruit[i],x,y,Math.min(1,(p-3.1)*2.5));if(p>=3.5)foods.delete(i)}
 }
}
let pending=false,idleTimer;
function wake(){clearTimeout(idleTimer);if(!pending){pending=true;requestAnimationFrame(draw)}}
function draw(t){
 pending=false;if(!ready)return;
 if(R.finish&&t>=R.finish)go(scene,false);
 if(R.travel&&t>=R.travel.time)go(R.travel.n);
 c.lineJoin=c.lineCap='round';
 [forest,snack,peek,orchard,band,pond,night,album][scene](t);
 hud(t);
 if(muted){c.beginPath();c.moveTo(1339,106);c.lineTo(1409,36);c.strokeStyle='#fff6dc';c.lineWidth=19;c.lineCap='round';c.stroke();c.strokeStyle='#ac3923';c.lineWidth=11;c.stroke()}
 particles(t);
 if(!document.hidden){if(moves.size||effects.length||foods.size||t<chew)wake();else idleTimer=setTimeout(wake,26)}
}
function point(e){const r=canvas.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]}
canvas.onpointerdown=e=>{
 e.preventDefault();if(!ready)return;
 let [x,y]=point(e),t=now(),id=e.pointerId;canvas.setPointerCapture(id);
 if(R.reset){albumTap(x,y);wake();return}
 if(near(x,y,1370,78,61)){muted=!muted;unlock();try{localStorage.moriMute=muted?'1':'0'}catch{}if(muted)audio?.suspend();else play([523,784]);wake();return}
 if(scene&&near(x,y,80,78,61)){unlock();go(0);return}
 if(R.finish)return;
 if(!scene){
 if(R.travel)return;
 const n=destination(x,y);if(!n)return;unlock();
 if(n>=4&&n<=6){
 const i=[4,3,5][n-4];
 moves.set(i,t);burst(x,y,n===5?'water':'star');play([notes[n],notes[n+1]]);
 R.travel={n,time:t+505};wake()
 }else go(n);
 return
}
 if(scene===7){albumTap(x,y);wake();return}
 if(near(x,y,228,77,54)){R.guide=t+5200;wake();return}
 const i=findHit(x,y,t);if(i<0)return;
 unlock();pointers.set(id,{x,y,last:i});action(i,x,y,t,id);wake()
};
canvas.onpointermove=e=>{
 const p=pointers.get(e.pointerId);if(!p||R.finish)return;const [x,y]=point(e);
 if(p.i!==undefined){let f=foods.get(p.i);if(f){f.x=x;f.y=y-45;wake()}}
 if(scene===4||scene===6){
 let steps=scene===6?Math.ceil(hypot(x-p.x,y-p.y)/28):1;
 for(let j=1;j<=steps&&!R.finish;j++){let u=p.x+(x-p.x)*j/steps,v=p.y+(y-p.y)*j/steps,i=findHit(u,v,now());if(i>=0&&i!==p.last)action(i,u,v,now(),e.pointerId);p.last=i}
 p.x=x;p.y=y;wake()
 }
};
function end(e){let p=pointers.get(e.pointerId);pointers.delete(e.pointerId);if(p?.i!==undefined){let f=foods.get(p.i);if(f)f.end=now();wake()}}
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=end;
window.onblur=()=>{for(let pointerId of pointers.keys())end({pointerId})};
document.addEventListener('visibilitychange',()=>{if(document.hidden)audio?.suspend();else{if(!muted)audio?.resume();wake()}});
document.oncontextmenu=e=>e.preventDefault();
async function load(){
 try{await Promise.all(art.map(im=>im.decode()));ready=true;begin(0);canvas.style.visibility="visible";wake();
 if('serviceWorker'in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(()=>{});
 }catch{for(let im of art)if(!im.naturalWidth)im.src=im.src;setTimeout(load,1800)}
}
load();
