// Décor : cantine d'école (tables rondes aux bouts, comptoir, grandes fenêtres sur la cour, panneau NO LUNCH = NO GAME), sandwich à pattes qui se coupe en deux, boîtes à goûter à pattes, laisse, maillot, plateau.
import * as T from 'three';import {B,R,rr,pick,sign,seed,tex,F,mk,G as Gp,lp,cl,ez,MAT} from './lib.js';
const sm=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.6,...o}),glow=(c,e=.8)=>sm(c,{emissive:new T.Color(c),emissiveIntensity:e});
export const TY=1.06,TABS=[[0,.5],[-5.2,-4.8],[.1,-5.2],[5.3,-4.8],[-5.6,6.4],[5.4,6.4]]; // dessus des tables ; centres (0 = héros, 3 = Sam)
const X=9.5,Z0=-9,Z1=10,HR=7.2;
/* cantine : .front .left .right .back = murs à cacher, .tabs[i] = tables, .anim(t) */
export function makeCafe(){seed(21);const g=new T.Group();g.tabs=[];
 {const b=new B();const cs=['#fff3dc','#8fdccb'];for(let i=0;i<14;i++)for(let k=0;k<14;k++)b.box(-X+.68+i*1.357,-.2,Z0+.68+k*1.357,1.345,.2,1.345,(i+k)%2?cs[0]:cs[1]);g.add(b.build(false))}
 // fond : trois grandes fenêtres, cour dehors
 {const b=new B(),W='#ffb35c',W2='#ff8f5a';b.box(0,0,Z0-.15,X*2,1.5,.3,W2);b.box(0,5.6,Z0-.15,X*2,HR-5.6,.3,W);for(const x of[-9.0,-3.1,3.1,9.0])b.box(x,1.5,Z0-.15,1.1,4.1,.3,W);b.box(0,1.45,Z0+.08,X*2,.14,.5,'#fff6e2');b.box(0,0,Z0+.05,X*2,.35,.12,'#fff6e2');
  for(const x of[-6.05,0,6.05]){for(const d of[-2.4,-.8,.8,2.4])b.box(x+d,1.5,Z0,.11,4.1,.14,'#ffffff');for(const y of[1.5,3.5,5.5])b.box(x,y,Z0,4.9,.11,.14,'#ffffff')}
  // plantes au bord des fenêtres
  for(const[x,c]of[[-7.6,'#ff5a6a'],[-4.6,'#4f8cff'],[-1.4,'#ffd257'],[1.6,'#ff5a8a'],[7.9,'#58c4d8']]){b.cyl(x,1.59,Z0+.15,.2,.15,.32,c);for(let i=0;i<5;i++)b.sph(x+Math.cos(i*1.3)*.16,2.05+.1*(i%3),Z0+.15+Math.sin(i*1.3)*.12,.17,['#3fae5a','#57c46a','#2f9a52'][i%3])}
  // dehors
  b.box(0,-.1,Z0-16,60,.1,31,'#8fdc6a');b.box(0,0,Z0-5,40,.06,3,'#f2d9a8');for(let i=0;i<16;i++){const x=-22+i*3+rr(-.6,.6),z=Z0-rr(12,22),s=rr(.9,1.5);b.cyl(x,0,z,.25,.3,2.2*s,'#a8713f');b.sph(x,3.2*s,z,1.5*s,pick(['#4fc062','#6ad06a','#3fae5a']));b.sph(x+.9,2.7*s,z+.3,1.0*s,'#7ddc78')}
  for(let i=0;i<7;i++){const x=-21+i*7,z=Z0-28;b.box(x,0,z,5.4,3.2+i%3,3,['#ff9a8a','#ffd98a','#9ad4ff','#f7b0d0'][i%4]);for(let k=0;k<3;k++)b.box(x-1.6+k*1.6,1.3,z+1.52,.9,1,.06,'#fffbe8')}
  // toboggan et balançoire
  b.box(-6.5,0,Z0-7,.2,3,.2,'#ff4f5a');b.box(-5.3,0,Z0-7,.2,3,.2,'#ff4f5a');b.box(-5.9,2.3,Z0-7,1.6,.2,1.4,'#ffd21e');b.box(-3.7,.3,Z0-7,3.6,.18,1.0,'#2f8cff',{rz:-.62});
  for(const x of[3.6,7.4])b.box(x,0,Z0-7.4,.2,3.6,.2,'#2f8cff');b.box(5.5,3.5,Z0-7.4,4.1,.2,.2,'#2f8cff');for(const x of[4.6,6.2]){for(const d of[-.3,.3])b.box(x+d,1.1,Z0-7.4,.05,2.5,.05,'#ffffff');b.box(x,1,Z0-7.4,.8,.1,.4,'#ff4f5a')}
  g.back=b.build();g.add(g.back)}
 // gauche : comptoir et cuisine
 {const q=g.left=Gp(g),b=new B();b.box(-X-.15,0,(Z0+Z1)/2,.3,HR,Z1-Z0,'#5cc8d6');for(let i=0;i<20;i++)for(let k=0;k<3;k++)b.box(-X+.02,2.0+k*.5,Z0+.5+i*.97,.05,.45,.92,(i+k)%2?'#ffffff':'#d8f4f6');
  b.box(-8.3,0,0,1.5,1.3,9,'#ff6f61');b.box(-8.3,1.3,0,1.75,.12,9.2,'#fff6e2');for(let i=0;i<9;i++)b.box(-7.53,.2,-4+i,.04,.9,.8,i%2?'#ff8f7a':'#ffe2b0');
  const fd=['#ff5a4a','#ffd21e','#57c46a','#ffb35c','#f7f0dc','#a86a3c'];for(let i=0;i<6;i++){b.box(-8.3,1.42,-3.6+i*1.45,1.1,.16,1.2,'#c9d6e0');for(let k=0;k<10;k++)b.sph(-8.3+rr(-.4,.4),1.6,-3.6+i*1.45+rr(-.45,.45),.17,fd[i])}
  b.box(-8.1,2.55,0,.9,.06,9,'#cfefff',{k:'b'});for(const z of[-4.4,0,4.4])b.cyl(-8.1,1.4,z,.04,.04,1.2,'#ffffff');
  for(let i=0;i<4;i++)b.cyl(-8.2,5.0,-3.3+i*2.2,.5,.16,.35,['#ffd21e','#ff5a8a','#57c46a','#4f8cff'][i]),b.cyl(-8.2,5.35,-3.3+i*2.2,.03,.03,1.9,'#ffffff');
  q.add(b.build());const m=sign('HOT LUNCH',4.6,1,'#2b3a55','#ffe14a',{e:.3});m.position.set(-X+.1,4.3,0);m.rotation.y=Math.PI/2;q.add(m)}
 // droite : panneau du coach, casier à trophées, portes, distributeur
 {const q=g.right=Gp(g),b=new B();b.box(X+.15,0,(Z0+Z1)/2,.3,HR,Z1-Z0,'#8a7cf0');b.box(X,0,(Z0+Z1)/2,.1,1.5,Z1-Z0,'#ffd257');b.box(X-.03,1.5,(Z0+Z1)/2,.14,.12,Z1-Z0,'#ffffff');
  // distributeur
  b.box(X-.6,0,4.6,1.1,3.4,1.9,'#ff4f5a',{r:.08});b.box(X-1.17,.9,4.45,.05,2.1,1.35,'#bfeaff',{k:'b'});for(let i=0;i<4;i++)for(let k=0;k<4;k++)b.box(X-1.22,1.05+i*.5,3.95+k*.33,.05,.3,.22,['#ffd21e','#57c46a','#ff8f5a','#4f8cff','#ff5a8a'][(i*3+k)%5]);
  // portes battantes
  for(const z of[-4.1,-2.6]){b.box(X-.06,0,z,.14,3.7,1.42,'#2f9fb0');b.cyl(X-.16,2.45,z,.36,.36,.06,'#e6fbff',{rz:0,n:20});b.box(X-.16,1.3,z,.06,.5,.18,'#ffe14a')}b.box(X-.05,3.7,-3.35,.2,.2,3.3,'#ffffff');
  // trophées
  b.box(X-.35,0,7.4,.7,3.1,2.2,'#c98a4b');for(let i=0;i<2;i++)for(let k=0;k<3;k++){const z=6.75+k*.65,y=1.0+i*1.05;b.cyl(X-.75,y,z,.13,.17,.12,'#7a4a2a');b.cyl(X-.75,y+.12,z,.2,.06,.36,'#ffd21e')}
  q.add(b.build());const s=sign('NO LUNCH',3.5,.95,'#ffffff','#e0303a',{e:.3}),s2=sign('NO GAME!',3.5,.95,'#e0303a','#ffffff',{e:.3});for(const[a,y]of[[s,4.3],[s2,3.35]]){a.position.set(X-.02,y+.8,.9);a.rotation.y=-Math.PI/2;q.add(a)}
  const s3=sign('BIG GAME TODAY',5.4,.85,'#ffd21e','#2b3a55',{e:.3});s3.position.set(X-.02,6.45,.9);s3.rotation.y=-Math.PI/2;q.add(s3)}
 // avant : fresque
 {const q=g.front=Gp(g),b=new B();b.box(0,0,Z1+.15,X*2,HR,.3,'#58c4a0');for(let i=0;i<9;i++)b.cyl(-8+i*2,2.5+(i%3)*.6,Z1-.05,.8,.8,.08,['#ffd21e','#ff5a8a','#4f8cff','#ff8f5a'][i%4],{rx:Math.PI/2,n:24});q.add(b.build())}
 // fanions
 {const b=new B(),cs=['#ff4f5a','#ffd21e','#4f8cff','#57c46a','#ff8fd0'];for(const z of[-6.5,-1.5])for(let i=0;i<26;i++){const x=-9+i*.72,y=6.5-.7*Math.sin(((i%13)/12)*Math.PI);b.box(x,y-.42,z,.4,.42,.03,cs[i%5],{rz:.0});b.box(x,y,z,.74,.03,.03,'#ffffff')}g.add(b.build(false))}
 // tables et bancs
 TABS.forEach(([x,z],i)=>{const b=new B(),c=['#ff6f61','#4f9cff','#ffc83d','#57c48a','#ff8fc0','#9a8cf0'][i];const w=i===0?5:i===3?3.4:4.4;b.at(x,0,z);b.box(0,TY-.13,0,w,.13,1.5,'#fffaf0',{r:.05});b.box(0,TY-.15,0,w+.06,.08,1.56,c,{r:.03});for(const d of[-1,1]){b.box(d*w*.32,.05,0,.14,TY-.18,.9,'#8d9aaa');b.box(d*w*.32,0,0,.3,.08,1.3,'#8d9aaa');b.box(0,.22,d*1.2,w,.12,.5,c,{r:.04});b.box(-w*.32,0,d*1.2,.1,.24,.3,'#8d9aaa');b.box(w*.32,0,d*1.2,.1,.24,.3,'#8d9aaa')}
  // plateaux posés (sauf sur la table du héros et celle de Sam)
  if(i&&i!==3)for(const d of[-1,1])for(const q of[-1.2,.2,1.4]){b.box(q,TY,d*.4,.8,.05,.5,pick(['#ff8f5a','#58c4d8','#ffd257']),{r:.02});b.sph(q-.2,TY+.13,d*.4,.11,'#ff4a4a');b.box(q+.1,TY+.05,d*.4,.26,.12,.26,'#f0c27a');b.box(q+.3,TY+.05,d*.45,.13,.28,.13,'#ffffff')}
  const m=b.build();g.tabs.push(m);g.add(m)});
 return g}

/* pattes : deux jambes avec baskets ; .set({ext:0 à 1, run:phase, amp}) */
function legs(p,pts,col='#ff3b4a'){const M=sm('#2a2230'),S=sm(col),W=sm('#ffffff');const A=pts.map(([x,z])=>{const g=Gp(p,x,0,z),a=new T.Mesh(new T.CylinderGeometry(.045,.045,1,10),M);a.position.y=-.5;g.add(a);const f=Gp(g);const s=mk(f,.17,.13,.28,'#ffffff',0,.05,.05,.05);s.material=S;const w=mk(f,.18,.05,.3,'#ffffff',0,-.01,.05,.02);w.material=W;a.castShadow=true;return{g,a,f}});
 return{set(o){const L=(o.len||.42)*(o.ext??1);A.forEach((q,i)=>{const on=(o.ext??1)>.03;q.g.visible=on;if(!on)return;const ph=(o.run||0)+(i%2?Math.PI:0),am=o.amp??.9;q.g.rotation.x=Math.sin(ph)*am;q.g.rotation.z=o.sp?(i%2?1:-1)*o.sp:0;const l=L*(1-.25*Math.max(0,Math.cos(ph))*Math.min(1,am));q.a.scale.y=l;q.a.position.y=-l/2;q.f.position.y=-l+.02;q.f.rotation.x=-Math.sin(ph)*am*.5})}}}
/* demi-sandwich : triangle, couches visibles ; d = 1 ou -1 (moitié) */
function half(d){const g=new T.Group(),S=.5,tri=(s,o=0,w=0)=>{const q=new T.Shape(),a=S*s;const P=[[-a+o,-a+o*.4],[a-o*2.2,-a+o*.4],[-a+o,a-o*2.2]];if(!w){q.moveTo(...P[0]);q.lineTo(...P[1]);q.lineTo(...P[2])}else{q.moveTo(...P[0]);for(let e=0;e<3;e++){const A=P[e],B=P[(e+1)%3],n=e===1?10:7;for(let i=1;i<=n;i++){const u=i/n,nx=B[1]-A[1],ny=A[0]-B[0],l=Math.hypot(nx,ny),k=i<n?w*(i%2?1:-.3):0;q.lineTo(A[0]+(B[0]-A[0])*u+nx/l*k,A[1]+(B[1]-A[1])*u+ny/l*k)}}}q.closePath();return q};
 const lay=(sh,y,h,c,bv=.025,o={})=>{const e=new T.ExtrudeGeometry(sh,{depth:Math.max(.005,h-bv*2),bevelEnabled:true,bevelThickness:bv,bevelSize:bv,bevelSegments:3});e.rotateX(-Math.PI/2);const m=new T.Mesh(e,sm(c,o));m.position.y=y+bv;m.castShadow=m.receiveShadow=true;g.add(m);return m};
 lay(tri(.97),0,.17,'#d98f45',.04);lay(tri(.9,.0),.02,.155,'#ffe9bd',.02);
 lay(tri(1.02,0,.05),.17,.055,'#5fd04a',.02);lay(tri(.95),.225,.07,'#ff4a3d',.025);lay(tri(1.0),.295,.05,'#ffcf2e',.018);lay(tri(.97),.345,.06,'#ff9aa8',.022);
 lay(tri(.97),.405,.2,'#d98f45',.055);lay(tri(.9),.43,.185,'#fff0cb',.03);
 // fromage qui pend
 for(const x of[-.28,.1]){const m=mk(g,.16,.15,.03,'#ffcf2e',x,.25,.5,.012)}
 g.rotation.y=d>0?0:Math.PI;return g}
/* sandwich : .set({ext, run, amp, split:écart des moitiés, sq:écrasement, one:1 ou -1 (une seule moitié)}) ; l'origine est au niveau des pieds quand feet=1, sinon sous le pain */
export function makeSand(){const g=new T.Group(),H=[1,-1].map(d=>{const o=Gp(g),t=Gp(o),b=half(d);t.add(b);const l=legs(t,d>0?[[-.2,.16],[-.3,-.1]]:[[.2,-.16],[.3,.1]]),hl=legs(t,d>0?[[-.24,.05]]:[[.24,-.05]]);return{o,t,b,l,hl,d}});
 g.set=(p={})=>{g.visible=true;const ext=p.ext??1,len=p.len||.42,lift=p.feet===0?0:len*ext;H.forEach((h,i)=>{h.o.visible=!p.one||p.one===h.d;const s=p.split||0;h.o.position.set(-h.d*s,0,h.d*s*.0);h.t.position.y=lift+(p.hop||0)+.05*Math.abs(Math.sin(p.run||0))*ext*(p.amp??1);h.t.rotation.set(p.tx||0,0,(p.tz||0)+.07*Math.sin(p.run||0)*ext*(p.amp??1));h.b.scale.set(1+(p.sq||0)*.25,1-(p.sq||0)*.5,1+(p.sq||0)*.25);const q={ext,len,run:(p.run||0)+(i?Math.PI:0),amp:p.amp,sp:p.sp},two=!!p.two;h.l.set(two?q:{ext:0});h.hl.set(two?{ext:0}:q)})};
 // centre une moitié seule sur l'origine
 g.half=H;return g}
/* boîte à goûter : ouverture vers -z (charnière côté +z si flip) ; .lid(0 à 1), .lock, .legs */
export function makeBox(col,col2,name){const g=new T.Group(),b=Gp(g);mk(b,1.25,.08,.85,col,0,.04,0,.03);for(const s of[-1,1]){mk(b,.07,.5,.85,col,s*.6,.25,0,.03);mk(b,1.25,.5,.07,col,0,.25,s*.4,.03)}const inn=mk(b,1.1,.02,.72,'#fff6e2',0,.09,0,.005);
 const s=sign(name,.8,.3,'#fff6dc',col2,{e:.25});s.position.set(0,.25,.44);b.add(s);const l=Gp(b,0,.5,.42);mk(l,1.29,.14,.9,col2,0,.07,-.43,.05);mk(l,.5,.07,.12,'#ffffff',0,.17,-.8,.03);const s2=sign(name,.95,.45,col2,'#fff6dc',{e:.25});s2.rotation.x=-Math.PI/2;s2.position.set(0,.145,-.43);
 // face arrière du couvercle, visible quand il est levé
 const s3=sign(name,.95,.5,col2,'#fff6dc',{e:.25});s3.rotation.set(-Math.PI/2,0,0);s3.position.set(0,.1455,-.43);l.add(s3);
 g.lid=k=>{l.rotation.x=k*1.75};const lk=g.lock=Gp(b,0,.34,.5);mk(lk,.36,.3,.14,'#ffc21e',0,-.02,0,.04);const sh=new T.Mesh(new T.TorusGeometry(.12,.035,10,20,Math.PI),sm('#c9d3de',{metalness:.3}));sh.position.y=.13;lk.add(sh);mk(lk,.06,.12,.03,'#2a2230',0,-.03,.075,.01);lk.visible=false;
 const L=legs(b,[[-.3,0],[.3,0]],'#ff3b4a');g.set=(p={})=>{g.visible=true;const e=p.ext||0;b.position.y=(p.len||.5)*e+(p.hop||0);b.rotation.set(p.tx||0,0,(p.tz||0)+.08*Math.sin(p.run||0)*e);L.set({ext:e,len:p.len||.5,run:p.run,amp:p.amp})};g.b=b;return g}
/* laisse : tube entre deux points */
export function makeLeash(col='#ff3b6a'){const g=new T.Group(),m=new T.Mesh(new T.BufferGeometry(),sm(col));m.castShadow=true;g.add(m);g.span=(a,b,sag=0)=>{g.visible=true;m.geometry.dispose();const c=a.clone().lerp(b,.5);c.y-=sag;m.geometry=new T.TubeGeometry(new T.QuadraticBezierCurve3(a,c,b),20,.035,8)};return g}
export function makeCollar(){const g=new T.Group();const m=new T.Mesh(new T.TorusGeometry(.72,.045,10,4),sm('#ff3b6a'));m.rotation.x=Math.PI/2;m.rotation.z=Math.PI/4;g.add(m);return g}
export function makeJersey(){const g=new T.Group();mk(g,1.0,1.05,.16,'#2f6cff',0,-.6,0,.06);for(const s of[-1,1]){const a=mk(g,.42,.36,.16,'#2f6cff',s*.62,-.28,0,.05);a.rotation.z=s*.45;const t=mk(g,.44,.08,.17,'#ffd21e',s*.68,-.45,0,.02);t.rotation.z=s*.45}mk(g,1.01,.1,.17,'#ffd21e',0,-1.06,0,.02);mk(g,.36,.1,.17,'#ffd21e',0,-.1,0,.03);for(const r of[0,Math.PI]){const s=sign('7',.6,.72,'#2f6cff','#ffffff',{e:.3});s.position.set(0,-.62,r?-.086:.086);s.rotation.y=r;g.add(s)}return g}
export function makeTray(c='#ff8f5a'){const g=new T.Group();mk(g,1.5,.07,1.0,c,0,.035,0,.03);for(const s of[-1,1]){mk(g,1.5,.13,.07,c,0,.08,s*.49,.03);mk(g,.07,.13,1.0,c,s*.74,.08,0,.03)}return g}
export function makeMilk(){const g=new T.Group();mk(g,.3,.4,.3,'#ffffff',0,.2,0,.02);mk(g,.31,.16,.31,'#4f9cff',0,.16,0,.02);mk(g,.28,.1,.06,'#ffffff',0,.44,0,.02);return g}
export function makeApple(){const g=new T.Group(),m=new T.Mesh(new T.SphereGeometry(.17,16,12),sm('#ff3b3b',{roughness:.3}));m.position.y=.16;m.castShadow=true;g.add(m);mk(g,.03,.12,.03,'#6a4020',0,.36,0,.01);return g}
export function makeCrumbs(){const g=new T.Group();seed(5);for(let i=0;i<7;i++)mk(g,.05,.03,.05,'#d98f45',rr(-.4,.4),.11,rr(-.25,.25),.01);return g}
