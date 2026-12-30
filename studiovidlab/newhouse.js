// maison neuve le jour du déménagement : salon plein de cartons, belle chambre (porte de gauche), cave (porte de droite), et la cave de nuit
import * as T from 'three';import {B,R,rr,pick,sign,seed,mk,G as Gp,tex,F} from './lib.js';import {house} from './suburb.js';import {rtree} from './school.js';
const WH='#fff8ec',KR=['#d9a066','#cf9358','#e2ad74'],PC=['#ff6b57','#ffd23c','#3fa0e8','#4fc06a','#ff8fb8','#b678e0'];
export const ZB=-5,XB=-2.15,XC=2.05,DW=1.9,DH=3.4,H=5.6;
const carton=(b,x,y,z,w,h,d,ry=0,o={})=>{b.at(x,y,z,ry);const c=o.c||pick(KR);b.box(0,0,0,w,h,d,c,{r:.03});b.box(0,h-.005,0,w*.16,.02,d+.01,'#f3dcae');b.box(0,h*.62,d/2,w*.16,h*.38,.015,'#f3dcae');b.box(0,h*.62,-d/2,w*.16,h*.38,.015,'#f3dcae');b.box(-w*.25,h*.18,d/2+.004,w*.2,h*.2,.01,'#8a5a34');for(const s of[-1,1])b.box(s*w/2,h*.55,0,.012,h*.12,d*.3,'#8a5a34');b.at(0,0,0)};
const plant=(b,x,z,s=1)=>{b.at(x,0,z);b.cyl(0,0,0,.36*s,.27*s,.6*s,'#ff7a57');b.cyl(0,.56*s,0,.33*s,.33*s,.06,'#5a3a28');for(let i=0;i<9;i++){const a=i*.7;b.box(Math.cos(a)*.3*s,(.6+.12*i%3*.2)*s,Math.sin(a)*.3*s,.24*s,1.25*s,.06*s,i%2?'#3f9a55':'#58b860',{r:.03,ry:-a,rz:-Math.cos(a)*.4,rx:Math.sin(a)*.4})}b.at(0,0,0)};
export function makeHouse(){seed(51);const g=new T.Group(),s=new B(),b=new B(),r=new B(),z7=new B(),W='#58bfc0',W2='#4bb0b4';for(const q of[s,b,r,z7])q.at(0,0,0);
 // parquet
 for(let i=0;i<22;i++)for(let k=0;k<6;k++)s.box(-5.6+i*.54,-.2,-5.4+k*2.5+(i%2)*1.1,.525,.2,2.48,pick(['#e0a060','#d8965a','#e8ac6c','#dc9b5c']));s.box(0,-.3,1,14,.12,16,'#a8683c');
 // mur du fond, deux portes
 const seg=(x0,x1,y0,y1)=>s.box((x0+x1)/2,y0,ZB-.15,x1-x0,y1-y0,.3,W);const e=DW/2;
 seg(-6,XB-e,0,H);seg(XB+e,XC-e,0,H);seg(XC+e,6,0,H);seg(XB-e,XB+e,DH,H);seg(XC-e,XC+e,DH,H);
 for(let x=-5.7;x<6;x+=.6)if(Math.abs(x-XB)>e+.25&&Math.abs(x-XC)>e+.25)b.box(x,.4,ZB+.005,.26,H-.4,.012,W2);else b.box(x,DH+.3,ZB+.005,.26,H-DH-.3,.012,W2);
 for(const X of[XB,XC]){for(const q of[-1,1])b.box(X+q*(e+.09),0,ZB+.04,.2,DH+.1,.4,WH);b.box(X,DH,ZB+.04,DW+.6,.24,.44,WH)}
 for(const[a,c]of[[-6,XB-e-.2],[XB+e+.2,XC-e-.2],[XC+e+.2,6]])b.box((a+c)/2,0,ZB+.05,c-a,.36,.12,WH);
 s.box(0,H,1,12.4,.2,12.6,'#ffe9cf',{k:'l'});b.box(0,H-.25,ZB+.08,12,.25,.2,WH);
 // tableaux entre les portes
 const fr=(x,y,w,h,c,k)=>{b.box(x,y,ZB+.06,w,h,.1,WH);b.box(x,y+.09,ZB+.12,w-.2,h-.18,.03,c);if(k){b.box(x,y+.09,ZB+.14,w-.2,(h-.18)*.4,.02,'#4fae5a');b.sph(x+w*.15,y+h*.68,ZB+.12,.13,'#ffe14a')}else{b.sph(x,y+h*.52,ZB+.1,w*.2,'#ff6b57');b.box(x,y+.14,ZB+.14,.06,h*.4,.02,'#3f8f4a')}};
 fr(-.05,2.55,1.15,.95,'#8fd6ff',1);fr(-.42,1.5,.62,.8,'#ffe9a8');fr(.36,1.6,.56,.62,'#ffc4d4');
 // murs de côté
 const S0=s,B0=b;for(const q of[-1,1]){const s=q<0?S0:r,b=q<0?B0:r;s.box(q*6.1,0,1,.2,H,12.4,q<0?'#ffc46b':'#ff9f7a');b.box(q*5.96,0,1,.1,.36,12.2,WH);for(let z=-4.6;z<7;z+=.7)b.box(q*5.985,.36,z,.02,H-.6,.3,q<0?'#f8b858':'#f8926c')}
 // côté gauche : cheminée, étagère
 b.box(-5.6,0,.0,.8,2.0,2.6,'#fff3e0');b.box(-5.55,0,.0,1.0,.22,2.9,'#d8c4ae');b.box(-5.5,2.0,0,1.1,.18,3.0,'#a8603a');b.box(-5.19,.2,0,.06,1.35,1.5,'#3a2630');b.box(-5.7,2.18,0,.55,H-2.2,1.7,'#fff3e0');for(let i=0;i<3;i++)b.cyl(-5.05,.3+i*.16,-.45+i*.1,.11,.11,.95,'#8a5535',{rx:Math.PI/2,n:9});
 b.box(-5.4,2.18,-1.0,.3,.6,.3,'#4f7fd0',{r:.08});b.sph(-5.4,2.95,-1.0,.26,'#ff8fb8');b.box(-5.35,2.18,1.0,.12,.7,.55,'#ffd23c');b.box(-5.28,2.25,1.0,.02,.56,.42,'#8fd6ff');b.cyl(-5.4,2.18,.1,.2,.2,.5,'#ff6b57');b.sph(-5.4,2.85,.1,.3,'#4fae5a');
 b.box(-5.55,0,-3.2,.8,4.1,2.3,'#c98a55');for(let y=0;y<4;y++){b.box(-5.15,.15+y,-3.2,.06,.82,2.1,'#7a4a30');let z=-4.15;while(z<-2.3){const w=rr(.12,.22),h=rr(.45,.72);if(R()<.75)b.box(-5.08,.17+y,z,.3,h,w,pick(PC));z+=w+.02}}
 b.box(-5.55,0,3.6,.7,2.9,2.0,'#ffffff');for(let y=0;y<3;y++)for(let k=0;k<2;k++){b.box(-5.19,.12+y*.94,3.12+k*.96,.06,.82,.86,PC[(y*2+k)%6]);b.sph(-5.14,.5+y*.94,3.12+k*.96,.06,'#ffe9b0')}
 // côté droit : fenêtre
 r.box(5.96,1.2,.5,.12,2.9,3.2,WH);r.box(5.9,1.35,.5,.1,2.6,2.9,'#c8ecff',{k:'l'});r.box(5.85,1.35,.5,.1,2.6,.1,WH);r.box(5.85,2.6,.5,.1,.1,2.9,WH);for(const q of[-1,1])for(let i=0;i<4;i++)r.box(5.75,.6,.5+q*(1.55+i*.17),.14,3.9,.16,i%2?'#ff6b57':'#ff8470',{r:.05});r.cyl(5.75,4.5,.5,.05,.05,4.8,'#8a5535',{rx:Math.PI/2});
 // côté z+ : grande baie, canapé, dehors
 for(const q of[-1,1])z7.box(q*4.75,0,7.3,2.7,H,.3,W);z7.box(0,0,7.3,7,.9,.3,W);z7.box(0,4.4,7.3,7,H-4.4,.3,W);z7.box(0,.85,7.12,7.1,.16,.5,WH);z7.box(0,4.35,7.15,7.1,.16,.3,WH);for(let i=0;i<4;i++)z7.box(-3.45+i*2.3,.9,7.2,.13,3.5,.16,WH);z7.box(0,3.3,7.2,6.9,.1,.12,WH);
 for(const q of[-1,1])for(let i=0;i<5;i++)z7.box(q*(3.35+i*.22),.3,6.95,.2,4.5,.16,i%2?'#ffd23c':'#ffdf70',{r:.06});
 z7.box(0,.15,5.9,4.4,.7,1.4,'#ff6b57',{r:.12});z7.box(0,.6,6.45,4.4,1.2,.45,'#ff6b57',{r:.14});for(const q of[-1,1]){z7.box(q*2.2,.15,5.9,.5,1.15,1.5,'#f25a48',{r:.14});z7.box(q*.95,.82,5.8,1.8,.24,1.2,'#ff8470',{r:.09});z7.box(q*1.35,1.05,6.1,.7,.65,.3,q<0?'#ffd23c':'#3fa0e8',{r:.1,rz:q*.2,rx:-.2})}
 // cartons
 carton(b,-4.0,0,-3.6,1.3,1.0,1.1,.2);carton(b,-3.95,1.0,-3.6,1.0,.8,.9,-.15);carton(b,4.3,0,-3.7,1.4,1.2,1.2,-.2);carton(b,4.35,1.2,-3.7,1.0,.75,.9,.3);carton(b,4.3,1.95,-3.7,.7,.5,.6,-.1);carton(b,-3.9,0,2.6,1.3,1.1,1.2,.4);carton(b,4.4,0,3.4,1.5,1.2,1.3,.2);carton(b,4.3,1.2,3.4,1.1,.8,1,-.3);carton(b,3.3,0,4.7,1.0,.8,.9,.7);carton(b,-4.2,0,5.3,1.4,1.4,1.2,-.2);carton(b,-3.2,0,5.9,.9,.8,.9,.3);carton(b,-3.4,0,-1.9,.9,.7,.8,.6);
 plant(r,4.9,-1.7,1.1);plant(b,-4.95,1.95,.95);
 r.cyl(4.95,0,-.6+2.7,.3,.34,.08,'#39425c');r.cyl(4.95,0,2.1,.04,.04,2.9,'#39425c');r.cyl(4.95,2.7,2.1,.28,.48,.62,'#ffe7a8',{k:'l'});
 // tapis
 b.cyl(0,.0,0,2.7,2.7,.03,'#ff8fb8',{n:48});b.cyl(0,.03,0,2.3,2.3,.012,'#fff0d8',{n:48});b.cyl(0,.042,0,1.9,1.9,.012,'#ffb0cc',{n:48});
 // marche de la petite sœur
 carton(b,0,.05,1.3,1.35,.42,1.1,0,{c:'#cf9358'});
 // belle chambre
 s.box(XB,-.2,-7.6,5.2,.2,5,'#ffd9e6');s.box(XB,0,-10,5.4,H,.2,'#ff9fc4');for(const q of[-1,1])s.box(XB+q*2.6,0,-7.6,.2,H,5,'#ffb3cf');s.box(XB,H-.6,-7.6,5.2,.2,5,'#fff0f5');
 b.box(XB+.1,1.7,-9.85,1.9,1.9,.1,WH);b.box(XB+.1,1.82,-9.8,1.66,1.66,.1,'#fff3b0',{k:'l'});b.box(XB+.1,1.82,-9.74,.09,1.66,.06,WH);b.box(XB+.1,2.6,-9.74,1.66,.09,.06,WH);
 b.box(XB,.0,-8.6,1.7,.5,2.2,'#ffffff',{r:.06});b.box(XB,.45,-8.5,1.6,.3,2.1,'#ffffff',{r:.1});for(let i=0;i<5;i++)b.box(XB,.5,-7.65-i*.27,1.66,.3,.275,['#ff6b57','#ffb02f','#ffe14a','#5fcf78','#4fb0f0'][i],{r:.05});b.box(XB,.72,-9.2,1.1,.25,.5,'#ffffff',{r:.1});b.box(XB,.2,-9.65,1.8,1.3,.14,'#ffd23c',{r:.06});
 for(let i=0;i<9;i++)b.box(XB-1.7+i*.42,4.05-.35*Math.sin(i/8*3.14),-9.6,.26,.3,.04,PC[i%6],{rz:.78});b.sph(XB+.75,.3,-6.7,.3,'#ff6b57');b.sph(XB-.85,.32,-6.9,.32,'#c98a55');b.sph(XB-.85,.78,-6.9,.24,'#c98a55');for(const q of[-1,1])b.sph(XB-.85+q*.17,.98,-6.9,.09,'#c98a55');
 // cave : trou noir et escalier qui descend
 const D='#120d1c';s.box(XC,-2.6,-8.4,DW+.1,.2,6,D);s.box(XC,-3,-9.5,DW+1,H+3,.2,D);for(const q of[-1,1])s.box(XC+q*(e+.12),-2.6,-7.4,.2,DH+3.2,4.5,'#1f1730');s.box(XC,DH-.1,-7.4,DW+.2,.2,4.5,D);
 for(let i=0;i<5;i++)b.box(XC,-.12-i*.42,-5.45-i*.55,DW,.12,.56,new T.Color('#6a4a5c').multiplyScalar(1-i*.19).getStyle());
 g.right=r.build(true);g.front=z7.build(false);g.add(s.build(false),b.build(),g.right,g.front);
 const webM=new T.LineBasicMaterial({color:'#cfc8e0',transparent:true,opacity:.75}),web=(x,y,z,sx,n=1)=>{const P=[];for(let i=0;i<6;i++){const a=i/5*Math.PI/2;P.push(x,y,z,x+sx*Math.cos(a)*n,y-Math.sin(a)*n,z);if(i)for(const r of[.3,.55,.8]){const a0=(i-1)/5*Math.PI/2;P.push(x+sx*Math.cos(a0)*n*r,y-Math.sin(a0)*n*r,z,x+sx*Math.cos(a)*n*r,y-Math.sin(a)*n*r,z)}}const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(P,3));return new T.LineSegments(q,webM)};
 g.add(web(XC-e+.01,DH,ZB-.05,1,.85),web(XC+e-.01,DH,ZB-.02,-1,.6));
 const gl=g.glow=[-1,1].map(q=>{const m=new T.Mesh(new T.SphereGeometry(.09,16,12),new T.MeshBasicMaterial({color:'#ffd23c',toneMapped:false}));m.position.set(XC+q*.2,1.0,-7.6);g.add(m);return m});
 const bk=new B();bk.at(0,0,0);bk.box(0,-.1,14,60,.1,14,'#7cc458');bk.box(0,-.08,19.5,60,.1,6,'#7a7f92');bk.box(0,-.1,28,60,.1,12,'#7cc458');house(bk,-7,27,Math.PI,'#ffb27a','#7a5a9a','#3f74c9');house(bk,5,27.5,Math.PI,'#ff9f9a','#4f6fa8','#ffb02f');house(bk,16,27,Math.PI,'#c9b4f4','#b5503f','#2f8f9a');rtree(bk,-3.2,12.5,'#5fae4e',1);rtree(bk,5.2,13,'#8cc63f',.9);g.add(bk.build(false));
 // portes battantes (charnière à gauche)
 const leaf=(X,c,c2)=>{const p=Gp(g,X-e,0,ZB-.02);mk(p,DW,DH,.12,c,e,DH/2,0,.03);for(const y of[.95,2.4])for(const q of[-1,1])mk(p,.62,1.05,.16,c2,e+q*.42,y,0,.03);mk(p,.16,.16,.34,'#ffd257',DW-.2,1.6,0,.06);return p};
 const dB=leaf(XB,'#ff8fb8','#ffb0cc'),dC=leaf(XC,'#6a5078','#54406a');dB.rotation.y=1.9;g.door=k=>{dC.rotation.y=k*1.75};return g}
export function makeCrate(){const g=new T.Group(),b=new B();b.at(0,0,0);seed(2);carton(b,0,.05,0,1.9,1.12,1.25,0,{c:'#dba468'});g.add(b.build());return g}
export const makeOnion=()=>{const g=new T.Group(),b=new B();b.at(0,0,0);b.sph(0,0,0,.27,'#c9569a',{sy:.92});for(let i=0;i<8;i++){const a=i*.785;b.geo(new T.TorusGeometry(.272,.009,5,18,Math.PI),0,0,0,'#8f3270','m',0,a,Math.PI/2)}b.cyl(0,.2,0,.03,.1,.2,'#e8c98a');for(let i=0;i<5;i++)b.box(Math.cos(i*1.3)*.05,.34,Math.sin(i*1.3)*.05,.035,.24,.035,'#6fb84f',{rz:Math.cos(i*1.3)*.4});for(let i=0;i<6;i++)b.box(Math.cos(i)*.04,-.31,Math.sin(i)*.04,.015,.1,.015,'#f0dcb0');g.add(b.build());return g};
export const makeChip=()=>{const g=new T.Group(),m=new T.Mesh(new T.CylinderGeometry(.17,.17,.03,20),new T.MeshStandardMaterial({color:'#ffc83c',roughness:.6}));m.rotation.x=Math.PI/2;m.scale.x=1.25;m.castShadow=true;g.add(m);return g};
export const makeBag=()=>{const g=new T.Group();mk(g,.52,.7,.24,'#ff4f5f',0,.36,0,.07);mk(g,.54,.1,.2,'#ffd23c',0,.72,0,.02);mk(g,.54,.08,.2,'#ffd23c',0,.05,0,.02);const s=sign('CHIPS',.44,.2,'#ff4f5f','#fff6c8',{e:.2});s.position.set(0,.45,.125);g.add(s);const q=s.clone();q.rotation.y=Math.PI;q.position.z=-.125;g.add(q);return g};
export const makeLamp=()=>{const g=new T.Group(),b=new B();b.at(0,0,0);b.cyl(0,0,0,.2,.24,.08,'#3fa0e8');b.sph(0,.24,0,.2,'#3fa0e8');b.cyl(0,.4,0,.03,.03,.3,'#ffd257');b.cyl(0,.62,0,.2,.36,.42,'#ffe7a8',{k:'l'});g.add(b.build());return g};
// cave, la nuit. Lit au centre, escalier à droite
export function makeCellar(){seed(77);const g=new T.Group(),s=new B(),b=new B();s.at(0,0,0);b.at(0,0,0);
 for(let i=0;i<9;i++)for(let k=0;k<8;k++)s.box(-5.6+i*1.4,-.2,-3.6+k*1.4,1.38,.2,1.38,pick(['#75709a','#6b6690','#7f7aa6']));s.box(0,-.3,1,14,.12,12,'#4a4568');
 s.box(0,0,-4.2,13,6,.3,'#5b4a86');for(let y=0;y<15;y++)for(let i=0;i<13;i++)if(R()<.72)b.box(-6+i*1.0+(y%2)*.5,.06+y*.39,-4.03,.94,.33,.06,pick(['#7a5f9f','#6d5694','#8468a8','#66508c']));
 for(const q of[-1,1]){s.box(q*6.2,0,1,.3,6,11,'#66528f');for(let y=0;y<14;y++)for(let i=0;i<9;i++)if(R()<.5)b.box(q*6.03,.06+y*.39,-3.6+i*1.0+(y%2)*.5,.06,.33,.94,pick(['#7a5f9f','#6d5694','#8468a8']))}
 for(let i=0;i<7;i++)b.box(-5.4+i*1.8,5.3,.5,.3,.4,10,'#7a5a4a');s.box(0,5.7,.5,13,.2,11,'#4a3a58');
 // escalier, porte allumée en haut
 for(let i=0;i<9;i++){b.box(4.4,0,1.9-i*.62,2.0,.33*(i+1),.62,i%2?'#a8703f':'#b87c48');b.box(4.4,.33*(i+1)-.04,2.0-i*.62,2.1,.07,.66,'#d09458')}
 b.box(4.4,3.0,-3.98,1.7,2.4,.1,'#ffe9a8',{k:'l'});for(const q of[-1,1])b.box(4.4+q*.95,3.0,-3.95,.2,2.5,.2,WH);b.box(3.36,1.1,1.9,.1,1.2,.1,'#ffe0b0');b.box(3.36,3.9,-3.0,.1,1.2,.1,'#ffe0b0');b.box(3.36,3.2,-.55,.1,.12,5.9,'#ffe0b0',{rx:.52});
 // chaudière : les deux « yeux » jaunes du trou noir
 b.cyl(-4.3,.2,-2.7,.95,.95,2.7,'#3f8f9a',{n:22});b.sph(-4.3,2.9,-2.7,.95,'#3f8f9a',{sy:.45});for(const y of[.5,2.4])b.cyl(-4.3,y,-2.7,1.0,1.0,.14,'#2c6a78',{n:22});for(const q of[-1,1]){b.geo(new T.CylinderGeometry(.25,.25,.1,20),-4.3+q*.36,2.0,-1.78,'#2c3a48','m',Math.PI/2);b.geo(new T.CylinderGeometry(.19,.19,.12,20),-4.3+q*.36,2.0,-1.75,'#ffd23c','l',Math.PI/2)}for(let i=0;i<5;i++)b.box(-4.6+i*.15,1.15,-1.74,.07,.35,.06,'#1c2838');b.cyl(-4.3,3.2,-2.7,.14,.14,2.4,'#c9683c');b.cyl(-1.6,4.7,-3.6,.1,.1,9,'#c9683c',{rz:Math.PI/2});
 // étagère à bocaux
 for(let y=0;y<3;y++){b.box(-.2,1.9+y*1.0,-3.7,3.6,.1,.6,'#a8703f');for(let i=0;i<7;i++)if(R()<.85){const c=pick(['#ff7a57','#ffd23c','#8fd05a','#ff8fb8','#6fc8ff']);b.cyl(-1.7+i*.5,2.0+y,-3.65,.17,.17,.42,c);b.cyl(-1.7+i*.5,2.42+y,-3.65,.15,.15,.08,'#f3dcae')}}
 carton(b,-4.9,0,1.2,1.3,1,1.2,.3);carton(b,-4.8,1,1.2,.9,.7,.8,-.2);carton(b,2.5,0,-3.2,1.1,.9,1,.1);carton(b,-2.7,0,-3.3,1,.8,.9,.2);
 b.cyl(0,.0,1.2,2.5,2.5,.03,'#4f7fd0',{n:40});b.cyl(0,.03,1.2,2.1,2.1,.012,'#6f9fe8',{n:40});
 // lampe de chevet sur carton
 carton(b,-2.0,0,-.5,.9,.8,.8,.1);b.cyl(-2.0,.8,-.5,.16,.2,.07,'#ff6b57');b.sph(-2,1.0,-.5,.17,'#ff6b57');b.cyl(-2.0,1.25,-.5,.16,.33,.42,'#ffe7a8',{k:'l'});
 // lit
 b.box(0,.0,.1,2.7,.45,3.3,'#a8603a',{r:.05});b.box(0,.42,.1,2.55,.32,3.2,'#fff6ea',{r:.1});b.box(0,.1,-1.6,2.8,1.75,.16,'#c07040',{r:.08});for(const q of[-1,1])b.box(q*.62,.72,-1.15,1.05,.55,.34,'#ffffff',{r:.13,rx:-.3});
 const w=new B();w.at(0,0,0);for(let i=0;i<5;i++)w.box(0,.68,-.18+i*.4,2.66,.36,.41,['#ff8f3a','#fff0d2'][i%2],{r:.09});for(const q of[-1,1])for(let i=0;i<5;i++)w.box(q*1.36,.3,-.18+i*.4,.12,.6,.41,['#ff8f3a','#fff0d2'][i%2],{r:.04});g.bl=w.build();g.add(g.bl);
 g.add(s.build(false),b.build());return g}
