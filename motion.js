// Separate foreground pieces over an empty meadow. Nothing has to be erased after moving.
const bodyShape=new Path2D('M526 658 Q487 649 458 671 Q465 698 517 697 Q491 717 481 754 Q503 757 548 724 L516 782 Q492 770 481 804 C401 854 446 987 563 971 Q604 968 618 942 L789 946 C904 1042 1057 868 983 805 Q947 774 894 796 L873 713 Q942 675 1004 611 C1056 521 957 475 914 536 L867 572 L807 550 L562 587Z');
const headShape=new Path2D('M465 550 C318 497 417 322 529 381 Q625 298 742 319 C785 211 972 294 888 420 C946 516 896 602 833 623 Q711 671 552 662 C505 655 469 602 465 550Z');
const hedge=new Path2D('M1040 680 L1054 615 Q1058 525 1161 543 Q1185 449 1301 506 Q1347 382 1448 441 V680Z');
const chickShape=new Path2D('M0 532 H185 L191 632 Q200 666 212 666 L239 646 Q250 667 227 700 L198 726 L226 767 L222 796 Q285 811 361 836 L383 992 L299 1086 H0Z');
const raisedBear=new Path2D('M1034 787 L1025 681 Q1052 619 1036 571 Q1014 519 1068 481 Q1120 449 1168 505 Q1229 490 1286 507 Q1341 450 1401 501 Q1444 558 1406 614 L1448 689 V1086 H989 V850Z');
function layer(index,path){c.save();c.clip(path);c.drawImage(art[index],0,0);c.restore()}
function pivot(x,y,angle,sx=1,sy=1){c.translate(x,y);c.rotate(angle);c.scale(sx,sy);c.translate(-x,-y)}
function shade(x,y,w,h,a){c.save();c.translate(x,y);c.scale(w,h);const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba(53,31,6,'+a+')');g.addColorStop(1,'rgba(53,31,6,0)');c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()}
const wave=(t,d)=>Math.sin(2*Math.PI*t/d);
function blink(t){
 let phase=t%13100;
 for(const start of [1830,5170,5530,9480,12440]){
 let p=(phase-start)/218;if(p>0&&p<1)return Math.min(1,1.23*Math.sin(Math.PI*p))}
 return 0
}
const plush=new Map();
function lid(im,x,y,r,b,angle=0){
 if(!b)return;
 c.save();c.translate(x,y);c.rotate(angle);
 const scale=im===7?art[7].width/1086:1;
 // Borrow a patch of the toy's own plush just above its eye.
 c.beginPath();c.ellipse(0,0,1.5*r,1.5*r,0,0,7);c.clip();
 let tile=plush.get(im+':'+x);
 if(!tile){
 tile=document.createElement('canvas');tile.width=tile.height=128;
 const paint=tile.getContext('2d'),mask=paint.createRadialGradient(64,64,43,64,64,64);
 paint.drawImage(art[im],(x-r*1.31)*scale,(y-r*3.95)*scale,r*2.62*scale,r*2.56*scale,0,0,128,128);
 mask.addColorStop(0,'#fff');mask.addColorStop(.29,'#fffffff0');mask.addColorStop(1,'#ffffff00');
 paint.globalCompositeOperation='destination-in';paint.fillStyle=mask;paint.fillRect(0,0,128,128);plush.set(im+':'+x,tile)}
 c.drawImage(tile,-1.48*r,-1.48*r,2.96*r,2.96*r);
 if(b<.9){let h=1.27*r*(1-b);c.drawImage(art[im],(x-r*1.24)*scale,(y-r*1.24)*scale,r*2.48*scale,r*2.48*scale,-r*1.24,-h,r*2.48,h*2)}
 if(b>.47){c.lineCap='round';c.lineWidth=r*.27;c.strokeStyle='#352218';c.beginPath();c.moveTo(-.94*r,0);c.quadraticCurveTo(0,-r*.78*b,.94*r,0);c.stroke()}
 c.restore()
}
function forest(t){
 c.drawImage(art[8],0,0,W,H);
 const breath=wave(t,3360),lean=Math.pow(.5+.5*wave(t-1700,9140),4),angle=.125*lean+.013*wave(t,4730);
 shade(706,946,340,59,.64);
 c.save();pivot(709,946,0,1+breath*.004,1+breath*.014);layer(0,bodyShape);
 c.save();pivot(689,555,angle);layer(0,headShape);
 let b=blink(t);lid(0,602,516,24,b,-.23);lid(0,790,466,23,b,-.23);c.restore();c.restore();
 function progress(i,ms){if(!moves.has(i))return 0;let p=Math.max(0,(t-moves.get(i))/ms);if(p>=1){moves.delete(i);return 0}return p}
 let p=progress(5,1380),jump=p?Math.sin(Math.PI*Math.min(1,p*1.18)):0;
 c.save();c.translate(1248-49*jump,190-168*jump+4*wave(t,2970));
 pivot(0,276,.103+.064*wave(t,5870)-.22*jump,1,1+.015*wave(t,2740));c.translate(-174,0);c.scale(.32,.32);
 c.drawImage(art[7],0,0,1086,1448);let rb=blink(t+2610);lid(7,381,682,42,rb);lid(7,689,682,41,rb);c.restore();layer(8,hedge);
 for(let i=0;i<5;i++){
 let [x,y]=toys[i],p=progress(i,i<3?1750:1120),s=Math.sin(Math.PI*p);
 if(i<3){
 let k=Math.min(1,p/.425),bounce=Math.max(0,p-.425),drop=(694-y)*k*k-88*Math.abs(Math.sin(bounce*16))*Math.exp(-bounce*5);
 let size=p>.77?Math.min(1,(p-.77)/.21):Math.min(1,(.77-p)/.13);
 if(p>.77)sprite(0,toys[i],x,y,size);
 else sprite(0,toys[i],x+43*k,y+drop,size,k*.48);
 }else if(i===3){
 let drift=wave(t,2930);sprite(0,toys[i],x-121*s,y-211*s+drift*7,1,.07*drift+.42*wave(p,1))
 }else{
 let loft=Math.sin(Math.PI*Math.min(1,p*1.29)),settle=p>.775?Math.sin((p-.775)*Math.PI/.225):0;
 shade(174,1042,157-42*loft,36,.55-.31*loft);
 c.save();pivot(174,1051,0,1+.09*settle,1-.12*settle);sprite(0,toys[i],x,y-154*loft,1,.11*wave(p,1));c.restore()
 }
 }
}
let ground;function peek(t){
 c.drawImage(art[door?2:5],0,0);
 if(chick){if(!door){
  if(!ground){
   ground=document.createElement('canvas');ground.width=280;ground.height=180;
   const dc=ground.getContext('2d');
   dc.drawImage(art[6],225,790,174,70,0,0,280,180);
   dc.globalCompositeOperation='destination-in';
   dc.translate(140,90);dc.scale(1.48,1);
   const grad=dc.createRadialGradient(0,0,51,0,0,90);
   grad.addColorStop(0,'#fff');grad.addColorStop(1,'#fff0');dc.fillStyle=grad;dc.fillRect(-100,-100,200,200)
  }
  c.drawImage(ground,157,729)
 }layer(6,door?new Path2D("M0 530 H390 V1086 H0Z"):chickShape);let b=blink(t+920);lid(6,113,654,11,b);lid(6,170,648,11,b)}
 if(bear)layer(6,raisedBear);
}
