// skatepark : rampe courbe avec plateforme et canapé rouge au fond (z négatif), piste au centre, bancs et ville autour
import * as T from 'three';import {B,R,rr,pick,sign,seed,mk,G as Gp,tex,F} from './lib.js';import {rtree} from './school.js';
export const PY=1.7,PZ=-5,CZ=-6.7,SX=[-1.95,-.65,.65,1.95]; // hauteur de la plateforme, bord, canapé, places
const WH='#fffaf0',PC=['#ff5f57','#ffd23c','#2fa0f0','#3fc070','#ff8fb8','#a070e8','#ff9a3c','#36c9c0'];
const bld=(b,x,z,w,h,d,c,ry=0,i=0)=>{b.at(x,0,z,ry);const dk=new T.Color(c).multiplyScalar(.8).getStyle();b.box(0,0,0,w,h,d,c);b.box(0,h,0,w+.4,.35,d+.4,WH);b.box(0,0,d/2+.06,w+.1,.9,.2,dk);const n=Math.max(2,Math.floor(w/1.9)),m=Math.floor((h-3)/2.3);
 for(let f=0;f<m;f++)for(let k=0;k<n;k++){const wx=(k-(n-1)/2)*(w/n),y=3.4+f*2.3;b.box(wx,y-.1,d/2+.02,1.15,1.6,.14,WH);b.box(wx,y,d/2+.06,.95,1.4,.14,(k+f+i)%4?'#7fc4ee':'#ffe6a0',{k:(k+f+i)%4?'b':'a'});b.box(wx,y+.65,d/2+.1,.95,.07,.12,WH);if((k*3+f+i)%4===1){b.box(wx,y-.3,d/2+.24,1.2,.24,.36,'#a8603a');for(let q=0;q<4;q++)b.sph(wx-.42+q*.28,y,d/2+.26,.17,pick(['#ff6f91','#ffd23c','#4fb85e','#4fb85e']))}if((k+f*2+i)%5===2)for(let q=0;q<4;q++)b.box(wx-.45+q*.3,y+1.35,d/2+.42,.3,.07,.8,q%2?'#ffffff':PC[(i+1)%8],{rx:.4})}
 const s=PC[(i+3)%8];b.box(-w*.18,0,d/2+.1,w*.5,2.2,.2,'#bfe8ff',{k:'a'});b.box(w*.3,0,d/2+.1,1.2,2.4,.22,s);b.sph(w*.3+.4,1.2,d/2+.26,.08,'#ffd23c');for(let q=0;q<Math.floor(w/.5);q++)b.box(-w/2+.3+q*.5,2.45,d/2+.65,.5,.09,1.3,q%2?'#ffffff':s,{rx:.35});
 if(i%3===0){b.cyl(w*.2,h+1.3,0,1.1,1.1,1.8,'#c9713f');b.cyl(w*.2,h+3.1,0,.08,1.3,.9,'#8a4a34');for(const a of[-.7,.7])for(const e of[-.7,.7])b.box(w*.2+a,h+.3,e,.14,1.1,.14,'#6a4a3a')}else if(i%3===1){b.box(-w*.2,h+.3,0,1.6,1.3,1.6,dk);b.box(-w*.2,h+1.6,0,1.8,.2,1.8,WH)}else for(let q=0;q<5;q++)b.sph(-w*.35+q*w*.17,h+.6,d*.2,.5,pick(['#4fb85e','#3fa85a','#6fcf6a']))};
export function makePark(){seed(57);const g=new T.Group(),b=new B(),f=new B();
 f.box(0,-.6,0,220,.4,220,'#7fd268');f.box(0,-.25,1,25,.25,29,'#c9b8d8');f.box(0,-.2,1,24.4,.2,28.4,'#efe2f2');
 for(let i=0;i<=8;i++)f.box(-12.2+i*3.05,-.004,1,.05,.012,28.4,'#d5c4e0');for(let i=0;i<=9;i++)f.box(0,-.004,-13+i*3.1,24.4,.012,.05,'#d5c4e0');
 // peinture au sol : grandes formes de couleur
 const disc=(x,z,r,c,y)=>f.cyl(x,-.01,z,r,r,.02+y,c,{n:48});disc(0,1.6,4.6,'#ffd23c',0);disc(0,1.6,3.9,'#fff3cf',.004);disc(0,1.6,3.2,'#ff8f6b',.008);disc(0,1.6,2.4,'#ffe9c2',.012);disc(-8.5,6,2.4,'#36c9c0',0);disc(-8.5,6,1.7,'#efe2f2',.004);disc(8.6,-1,2.2,'#a070e8',0);disc(8.6,-1,1.5,'#efe2f2',.004);
 for(let i=0;i<6;i++)f.box(-7+i*2.8,-.004,11.2,1.5,.014,.45,i%2?'#ff5f57':'#2fa0f0',{ry:.4});
 for(const s of[-1,1]){f.box(s*12.6,-.2,1,.5,.6,29,WH);f.box(s*16,-.35,0,5,.2,60,'#e8d3b0')}f.box(0,-.35,17.5,60,.2,4,'#e8d3b0');f.box(0,-.35,-19,80,.2,5,'#8f95b0');for(let i=0;i<20;i++)f.box(-38+i*4,-.15,-19,2,.02,.2,'#ffe04a');
 // rampe courbe
 const N=14,W=13,cv=[...Array(N+1)].map((_,i)=>{const a=i/N*1.25;return[PZ+2.5-2.5*Math.sin(a)/Math.sin(1.25),PY*(1-Math.cos(a))/(1-Math.cos(1.25))]});
 for(let i=0;i<N;i++){const[z0,y0]=cv[i],[z1,y1]=cv[i+1],l=Math.hypot(z1-z0,y1-y0),a=Math.atan2(y1-y0,z0-z1);for(let k=0;k<5;k++)b.geo(new T.BoxGeometry(W/5-.03,.1,l+.02),-W/2+W/10+k*W/5,(y0+y1)/2-.03,(z0+z1)/2,['#2fb9cf','#38c8dc'][k%2],'m',a);b.box(0,0,(z0+z1)/2-.02,W-.02,Math.max(.01,(y0+y1)/2-.08),l+.01,'#7a52c8')}
 b.geo(new T.CylinderGeometry(.09,.09,W+.1,16),0,PY+.03,PZ+.02,'#ffffff','b',0,0,Math.PI/2);
 b.box(0,0,PZ-2.6,W,PY-.12,5.2,'#8f63e0');for(let i=0;i<13;i++)b.box(-W/2+.5+i,PY-.13,PZ-2.6,.97,.14,5.2,['#f3b765','#eaa752','#f7c47c'][i%3]);for(const s of[-1,1]){b.box(s*(W/2-.05),PY,PZ-2.6,.12,.9,5.1,'#ffd23c');b.box(s*(W/2+.02),.3,PZ-2.6,.06,.8,4.4,'#ff8fb8')}
 // mur peint derrière le canapé
 b.box(0,0,PZ-5.5,17,6.3,.5,'#ff8f6b');b.box(0,6.3,PZ-5.5,17.4,.3,.8,WH);const wz=PZ-5.22;b.box(-5.6,0,wz,5.6,6.2,.06,'#36c9c0');b.box(5.8,0,wz,5.2,6.2,.06,'#ffd23c');b.box(-2.6,0,wz+.02,1.2,6.2,.06,'#ff5f9a',{rz:.0});b.box(3.0,0,wz+.02,.9,6.2,.06,'#7a52e0');
 for(const[x,y,r,c]of[[-6.4,4.9,.9,'#ffffff'],[-6.4,4.9,.6,'#ff5f57'],[6.6,4.9,.95,'#ff5f9a'],[6.6,4.9,.6,'#ffffff'],[-4.2,3.3,.45,'#ffd23c'],[4.6,3.4,.5,'#2fa0f0']])b.geo(new T.CylinderGeometry(r,r,.05+(c==='#ffffff'?.0:.03),32),x,y,wz+.07,c,'m',Math.PI/2);
 for(let i=0;i<9;i++)b.box(-7.9+i*1.95+rr(-.3,.3),rr(1.9,2.6),wz+.06,.14,rr(.5,1.3),.04,pick(PC));
 const s=sign('SKATE',5.4,1.75,'#ff8f6b','#ffffff',{e:.2});s.position.set(0,5.15,wz+.1);g.add(s);
 // rampe de lancement à gauche, rail, bac, banc, distributeur
 for(let i=0;i<8;i++){const u=i/8;b.box(-4.9+i*.24,0,1.2,.245,.06+.85*u*u*1.15+.05,2.6,i%2?'#ff5f9a':'#ff78ab')}b.box(-3.08,0,1.2,.1,1.0,2.6,'#7a52e0');
 b.box(5.6,0,2.6,2.6,.62,1.5,'#36c9c0',{r:.04});b.box(5.6,.62,2.6,2.7,.1,1.6,'#ffd23c',{r:.03});for(let i=0;i<4;i++)b.box(4.6+i*.67,.12,3.37,.4,.36,.03,PC[i]);
 b.geo(new T.CylinderGeometry(.07,.07,5,14),-8,.75,-1,'#ff5f57','b',Math.PI/2);for(const z of[-3,-1,1])b.box(-8,0,z,.1,.75,.1,'#ffffff');
 const vend=(x,z,ry,c,t)=>{b.at(x,0,z,ry);b.box(0,0,0,1.5,2.9,1.1,c,{r:.06});b.box(-.2,.9,.55,.95,1.7,.06,'#dff4ff',{k:'a'});for(let i=0;i<3;i++)for(let k=0;k<4;k++)b.cyl(-.53+k*.22,1.0+i*.55,.6,.07,.07,.3,PC[(i+k)%8]);b.box(.52,1.4,.56,.22,.5,.05,'#2a2f4a');b.box(0,.35,.56,.9,.3,.05,'#2a2f4a');b.at(0,0,0);const q=Gp(g,x,0,z);q.rotation.y=ry;const n=sign(t,1.3,.42,c,'#ffffff',{e:.3});n.position.set(0,2.68,.57);q.add(n)};vend(10.8,-5,-.7,'#ff4f5f','SODA');vend(-10.9,-5.2,.7,'#2f86f0','SNACKS');
 for(const[x,z]of[[-11.3,1],[11.3,4],[-11.3,9],[11.3,10]]){b.box(x,.55,z,.8,.12,2.6,'#f0a850',{r:.03});b.box(x+Math.sign(x)*.38,.7,z,.1,.75,2.6,'#f0a850',{r:.03});for(const q of[-1,1])b.box(x,0,z+q,.7,.55,.12,'#5a78c8')}
 for(const[x,z]of[[-11.6,-2.6],[11.6,-1.4],[11.5,7.2],[-11.5,5.2]]){b.cyl(x,0,z,.42,.36,1.1,'#3fc070');b.cyl(x,1.1,z,.47,.47,.12,WH)}
 for(const[x,z]of[[-12.2,-9],[12.2,-9],[-12.2,13],[12.2,13]]){b.cyl(x,0,z,.12,.16,6.4,'#5a78c8');b.box(x-Math.sign(x)*.7,6.3,z,1.8,.16,.3,'#5a78c8');b.box(x-Math.sign(x)*1.3,6.1,z,.8,.2,.42,'#fff4cc',{k:'l'})}
 // arbres et ville tout autour
 [[-14.5,-10,1],[-15.5,-3,1.15],[-14.6,4,.95],[-15.4,11,1.1],[14.6,-10,1.05],[15.4,-4,.95],[14.8,3,1.15],[15.5,10,1],[-6,18.5,1],[1,19.5,1.15],[7.5,18.5,.95],[-12,-14.5,1.2],[12,-14.5,1.1],[-13,19,1.1],[14,19,1.2]].forEach(([x,z,h],i)=>rtree(b,x,z,['#4fb85e','#6fcf6a','#ff9fc4','#3fa85a','#ffc23c'][i%5],h));
 b.at(0,0,0);for(let i=0;i<40;i++){const s=i%2?1:-1;b.sph(s*rr(13.4,14.2),.1,-12+i*.72,rr(.3,.55),pick(['#58c06a','#3fa85a','#6fd070']))}
 const BC=['#ff9a6b','#7fb8f5','#ffd36b','#f58fb0','#8fd6b0','#b79af0','#ff7f6f','#6fd0d8'];let k=0;for(const[x,h]of[[-30,13],[-21.5,17],[-13,12],[-4.5,16.5],[4,13.5],[12.5,18],[21,12.5],[29.5,16]])bld(b,x,-26,8,h,7,BC[k%8],0,k++);for(const[x,h]of[[-26,26],[-9,30],[8,27],[24,31]])bld(b,x,-42,11,h,8,BC[(k+2)%8],0,k++);
 for(const s of[-1,1])for(const[z,h]of[[-14,12],[-5,15.5],[4,11.5],[13,14.5]])bld(b,s*24,z,8.4,h,7,BC[(k+1)%8],-s*Math.PI/2,k++);for(const[x,h]of[[-27,13],[-18,11],[-9,14.5],[0,12],[9,15.5],[18,11.5],[27,14]])bld(b,x,27,8.4,h,7,BC[(k+3)%8],Math.PI,k++);
 b.at(0,0,0);for(const[x,y,z,s]of[[-14,34,-60,3],[14,40,-62,3.6],[34,30,-58,2.8],[-36,38,-56,3.2],[-20,32,60,3],[16,36,62,3.4]])for(let q=0;q<5;q++)b.sph(x+(q-2)*1.35*s,y+(q%2)*.8*s,z,1.2*s,'#ffffff',{sy:.7});
 g.add(f.build(false),b.build());return g}
export function makeCouch(){const g=new T.Group(),c='#f0384a',d='#cf2a3c';mk(g,5.5,.42,1.5,d,0,.27,0,.08);for(const x of SX)mk(g,1.27,.26,1.3,c,x,.5,.12,.1);mk(g,5.5,1.35,.42,c,0,.95,-.68,.14);for(const x of SX)mk(g,1.24,.78,.2,'#ff5564',x,1.12,-.44,.09);for(const s of[-1,1]){mk(g,.4,.98,1.6,c,s*2.86,.52,.02,.14);for(const z of[-.55,.55])mk(g,.16,.14,.16,'#6a3a28',s*2.6,.06,z,.03)}
 const p=mk(g,.42,.34,.03,'#ffd23c',-2.0,.42,.76,.02);p.rotation.z=.15;const q=mk(g,.34,.4,.03,'#36c9c0',1.5,.4,.76,.02);q.rotation.z=-.2;return g}
export function makeBoard(c='#ff5f57'){const g=new T.Group();mk(g,.42,.07,1.25,c,0,.2,0,.03);for(const s of[-1,1]){const n=mk(g,.42,.07,.3,c,0,.25,s*.72,.03);n.rotation.x=-s*.42;mk(g,.38,.07,.1,'#d8dce6',0,.13,s*.42,.02);for(const x of[-1,1]){const w=new T.Mesh(new T.CylinderGeometry(.085,.085,.09,16),new T.MeshStandardMaterial({color:'#fff3c0'}));w.rotation.z=Math.PI/2;w.position.set(x*.2,.085,s*.42);w.castShadow=true;g.add(w)}}mk(g,.36,.02,1.15,'#2a2f4a',0,.24,0,.008);return g}
export function capOn(h,c='#ffd21f',o={}){const g=h?Gp(h):new T.Group(),y=h?0:-.88;mk(g,1.04,.33,1.0,c,0,.9+y,-.02,.1);mk(g,.8,.08,.46,'#ff5f57',0,.8+y,.58,.03);mk(g,.12,.08,.12,'#ff5f57',0,1.08+y,-.02,.03);mk(g,.3,.2,.03,'#ffffff',0,.94+y,.485,.03);mk(g,.14,.1,.03,'#ff5f57',0,.94+y,.502,.02);return g}
