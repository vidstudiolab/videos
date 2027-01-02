// Décor : village blanc à coupoles bleues au-dessus de la mer. Grand escalier le long de z (route et voiture en z<0, montée vers +z, terrasse du père de z=Z1 à la façade en z=ZH). Montagne de courses, objets en vrac, cadres barrés.
import * as T from 'three';import {B,rr,pick,seed,mk,G as Gp,lp,cl,tex,F} from './lib.js';
const PI=Math.PI,Q=PI/2;
export const NS=40,SD=.8,SR=.3,Z1=NS*SD,Y1=NS*SR,ZH=Z1+5.2,HW=2.3; // marches, profondeur, hauteur, haut de l'escalier, façade, demi-largeur
export const sY=z=>z<=0?0:z>=Z1?Y1:(Math.floor(z/SD)+1)*SR; // dessus exact de la marche
export const rY=z=>z<=-.4?0:z>=Z1?Y1:Math.min(Y1,(z+.4)/SD*SR+.12*(z>0?1:0)); // pente lissée pour marcher
const WH='#fffdf8',BL=['#2f7fe0','#3f9bef','#2a6ccc'],WC=['#fffdf8','#fff6ea','#fffdf8','#ffe9dc','#fffdf8','#eef6ff'],PK=['#ff4fa0','#ff7ab8','#e83a8c'];
const win=(b,x,y,z,ry,c,lit)=>{const s=Math.sin(ry),k=Math.cos(ry),p=(u,d)=>[x+k*u+s*d,z-s*u+k*d];let q=p(0,.04);b.box(q[0],y,q[1],1.0,1.25,.12,WH,{ry});q=p(0,.1);b.box(q[0],y+.1,q[1],.76,1.05,.1,lit?'#fff0a8':'#6fbcf0',{k:'b',ry});for(const e of[-1,1]){q=p(e*.68,.1);b.box(q[0],y+.03,q[1],.36,1.2,.1,c,{ry});for(let i=0;i<4;i++){q=p(e*.68,.16);b.box(q[0],y+.18+i*.27,q[1],.26,.06,.04,'#ffffff',{ry})}}q=p(0,.16);b.box(q[0],y+.58,q[1],.76,.06,.05,WH,{ry})};
const pot=(b,x,y,z,i)=>{b.cyl(x,y,z,.27,.19,.42,'#e07a4a',{n:14});b.cyl(x,y+.36,z,.31,.31,.1,'#c9622f',{n:14});for(let k=0;k<6;k++){const a=k/6*6.28;b.sph(x+Math.cos(a)*.2,y+.66+(k%2)*.16,z+Math.sin(a)*.2,.19,k%2?'#4fb04a':i%2?PK[k%3]:['#ffd23a','#ff6a4a','#ffffff'][k%3])}};
const boug=(b,x,y,z,w,h,n)=>{for(let k=0;k<n;k++)b.sph(x+rr(-w,w),y+rr(-h,h),z+rr(-.15,.25),rr(.22,.42),k%4?PK[k%3]:'#4fa84a')};
export function makeVillage(){seed(21);const g=new T.Group();
 {const b=new B();for(let k=0;k<NS;k++){b.box(0,-1.2,(k+.5)*SD,HW*2,(k+1)*SR+1.2-.07,SD,'#f2e6d4');b.box(0,(k+1)*SR-.07,(k+.47)*SD,HW*2,.07,SD+.07,'#fffaf0');for(let j=0;j<3;j++)b.box(-1.6+((k*7+j*13)%10)*.33,(k+1)*SR-.0,(k+.5)*SD,.42,.012,.34,k%2?'#e8d8c0':'#dcd2c8')}
  b.box(0,Y1-3,(Z1+ZH)/2+1,15,3-.05,ZH-Z1+2,'#f2e6d4');for(let x=-7;x<8;x++)for(let z=0;z<7;z++)b.box(x,Y1-.05,Z1+.5+z,.97,.05,.97,(x+z)%2?'#fffaf0':'#cfe4f6');
  // route, quai
  b.box(0,-.5,-5.5,90,.5,11,'#c9bfb4');b.box(0,-.1,-.5,90,.12,1.0,'#fff3e0');b.box(0,-1.5,-11.6,90,1.9,1.2,'#fffaf0');for(let x=-44;x<45;x+=3)b.box(x,0,-5.6,1.5,.02,.16,'#ffffff');for(let x=-42;x<43;x+=3.5){b.cyl(x,.4,-11.6,.16,.2,.5,BL[0],{n:12})}
  g.st=b.build();g.add(g.st)}
 // maisons des deux côtés, en escalier
 g.side=[-1,1].map(s=>{const b=new B();let i=s>0?0:3;for(let z=-.2;z<Z1-1;i++){const d=[4.2,3.6,4.8,4.0][i%4],y=sY(Math.max(0,z+d*.45)),h=[3.6,4.6,3.2,5.2,3.9][i%5],w=5.2,x=s*(HW+w/2+.05),c=WC[i%6],ry=-s*Q,fx=s*HW,zc=z+d/2;
   b.box(x,y-5,zc,w,h+5,d-.06,c,{r:.12});b.box(x,y+h-.02,zc,w+.06,.22,d+.02,WH,{r:.06});b.box(s*(HW-.02),y-3,zc,.1,3.25,d-.1,'#dcebf8');
   if(i%3===0){b.cyl(x+s*.3,y+h+.1,zc,1.55,1.6,.55,WH,{n:26});b.geo(new T.SphereGeometry(1.5,26,13,0,6.3,0,Q),x+s*.3,y+h+.62,zc,BL[0]);b.box(x+s*.3,y+h+2.05,zc,.09,.7,.09,'#ffffff');b.box(x+s*.3,y+h+2.4,zc,.09,.09,.42,'#ffffff')}
   else if(i%3===1){b.box(x-s*1.4,y+h,zc,2.0,1.5,d*.55,WC[(i+2)%6],{r:.1});boug(b,s*(HW+.15),y+h+.2,zc,.25,.35,12)}
   else{for(const q of[-1,1])b.cyl(x-s*1.5,y+h+.1,zc+q*(d*.35),.07,.07,1.7,'#ffffff');for(let k=0;k<6;k++)b.box(x-s*1.0,y+h+1.75,zc-d*.38+k*d*.15,2.4,.08,.14,BL[1])}
   const dz=zc+(i%2?.9:-.9),wz=zc+(i%2?-.8:.8);
   {const X=s*(HW-.02);b.box(X,y,dz,.14,2.15,1.25,WH);b.box(X-s*.05,y,dz,.14,2.0,1.0,BL[i%3]);b.sph(X-s*.15,y+1.0,dz+.33,.07,'#ffd257');for(const q of[-.25,.25])b.box(X-s*.13,y+.3,dz+q,.04,1.3,.3,'#5aaaf5')}
   win(b,fx,y+1.0,wz,ry,BL[(i+1)%3],i%4===0);if(h>4)win(b,fx,y+2.75,zc,ry,BL[i%3],i%3===0);boug(b,fx-s*.05,y+2.5,dz+(i%2?-.55:.55),.18,.5,i%2?16:7);
   if(i%2===0)pot(b,s*(HW-.42),sY(wz),wz,i);else if(i%4===1)pot(b,s*(HW-.42),sY(wz+.3),wz+.3,i);z+=d}
  // rangées plus loin
  for(let k=0;k<26;k++){const z=rr(-1,Z1+14),x=s*rr(9,30),y=rY(z)-1+rr(-.5,2.5),w=rr(3.5,6),h=rr(3,6);b.box(x,y-9,z,w,h+9,w*.9,WC[k%6],{r:.12});for(let q=0;q<2;q++)b.box(x-w*.25+q*w*.5,y+h-1.7,z-w*.45-.03,.7,1,.1,BL[k%3],{k:'m'});if(k%4===0){b.geo(new T.SphereGeometry(w*.34,22,11,0,6.3,0,Q),x,y+h,z,BL[0])}if(k%5===1)boug(b,x,y+h*.5,z-w*.46,.7,.8,12)}
  const m=b.build();g.add(m);return m});
 // maison du père
 {const b=new B();b.box(0,Y1,ZH+2.5,15,5.6,5,WH,{r:.1});b.box(0,Y1+5.5,ZH+2.4,15.3,.3,5.3,'#fff6ea');b.cyl(3.4,Y1+5.7,ZH+2.8,2.3,2.4,.8,WH,{n:30});b.geo(new T.SphereGeometry(2.25,30,15,0,6.3,0,Q),3.4,Y1+6.45,ZH+2.8,BL[0]);b.box(3.4,Y1+8.6,ZH+2.8,.12,1,.12,'#fff');b.box(3.4,Y1+9.1,ZH+2.8,.6,.12,.12,'#fff');
  b.box(2.5,Y1,ZH-.05,1.7,2.95,.14,'#cfe4f6');b.box(2.5,Y1,ZH-.1,1.4,2.75,.14,BL[0]);for(const q of[-.34,.34])for(const y of[.35,1.5])b.box(2.5+q,Y1+y,ZH-.18,.5,.95,.05,'#5aaaf5');b.sph(1.98,Y1+1.35,ZH-.25,.09,'#ffd257');
  win(b,5.1,Y1+1.2,ZH,PI,BL[1],1);win(b,-5.4,Y1+1.2,ZH,PI,BL[1],1);for(const x of[-4,-.6,2.5])win(b,x,Y1+3.9,ZH,PI,BL[(x+9|0)%3],0);boug(b,2.5,Y1+3.25,ZH-.15,1.5,.25,30);boug(b,4.0,Y1+2.2,ZH-.1,.25,1.2,22);boug(b,-6.8,Y1+2.6,ZH-.1,.5,1.6,30);pot(b,1.2,Y1,ZH-.5,1);pot(b,3.9,Y1,ZH-.5,2);pot(b,-5,Y1,ZH-.5,3);pot(b,-HW-1.6,Y1,Z1+.9,0);pot(b,HW+1.6,Y1,Z1+.9,1);
  for(const s of[-1,1])b.box(s*(HW+2.9),Y1,Z1+.25,5,.95,.35,WH,{r:.06});g.hs=b.build();g.add(g.hs)}
 // mer, bateaux, îles
 {const w=new T.Mesh(new T.PlaneGeometry(1400,900),new T.MeshStandardMaterial({color:'#22a6ea',roughness:.25,emissive:0x1480cc,emissiveIntensity:.4}));w.rotation.x=-Q;w.position.set(0,-1.6,-462);g.add(w);const b=new B();for(let k=0;k<7;k++)b.sph(-190+k*62,-12,-230-(k%3)*40,26+(k*11)%16,['#8fb0d8','#a4c0e2','#86a8d4'][k%3],{sy:.8});for(let k=0;k<70;k++)b.box(rr(-60,60),-1.58,rr(-110,-15),rr(1,3.2),.02,.14,'#d4f2ff');
  g.add(b.build(false));g.bt=[[-5,-22,'#ff5a4a'],[7,-34,'#ffd23a'],[-15,-46,'#ffffff'],[19,-25,'#ff7ab8'],[1,-62,'#ffffff'],[-30,-30,'#3f9bef']].map(([x,z,c],i)=>{const q=new B();q.box(0,-.4,0,4.4,1,1.7,c,{r:.35});q.box(0,.5,0,4.5,.16,1.8,'#fff',{r:.06});q.cyl(.3,.5,0,.07,.07,5.2,'#8a5a3c');if(i%2)q.box(-.7,.6,0,1.5,1.0,1.1,'#fff',{r:.1});else{const s=new T.Shape();s.moveTo(0,0);s.lineTo(2.1,0);s.lineTo(0,4);q.geo(new T.ExtrudeGeometry(s,{depth:.05,bevelEnabled:false}),.4,1.4,0,'#ffffff');s.moveTo(0,0)}const m=q.build(false);m.position.set(x,-1.5,z);g.add(m);return m})}
 {const c=new T.MeshStandardMaterial({color:'#ffffff',emissive:0xffffff,emissiveIntensity:.35,roughness:1});for(let i=0;i<14;i++){const f=i<7,q=Gp(g,-90+(i%7)*30,f?26+(i*13)%22:34+(i*17)%26,f?-170:120);for(let k=0;k<4;k++){const m=new T.Mesh(new T.SphereGeometry(6+(k*5)%4,12,9),c);m.position.set(-11+k*7,(k%2)*3,0);m.scale.y=.6;q.add(m)}}}
 // guirlandes de fanions entre les maisons
 {const b=new B();for(let k=0;k<7;k++){const z=3.2+k*4.6,y=rY(z)+9.6;for(let i=0;i<=12;i++){const u=i/12,x=lp(-HW-.3,HW+.3,u),h=y-Math.sin(u*PI)*.55;if(i<12)b.box(x+.2,h-.03,z,.42,.03,.03,'#ffffff');const s=new T.Shape();s.moveTo(-.15,0);s.lineTo(.15,0);s.lineTo(0,-.36);b.geo(new T.ExtrudeGeometry(s,{depth:.02,bevelEnabled:false}),x,h,z,['#ff5a8a','#ffd23a','#3f9bef','#ffffff'][(i+k)%4])}}g.fl=b.build(false);g.add(g.fl)}
 g.anim=t=>g.bt.forEach((m,i)=>{m.rotation.x=.05*Math.sin(t*1.3+i*2);m.position.y=-1.5+.1*Math.sin(t*1.6+i)});return g}
/* petite voiture, coffre ouvert vers +z */
export function makeCar(){const g=new T.Group(),b=new B();b.box(0,.35,0,2.0,.8,4.0,'#ff6a4a',{r:.2});b.box(0,1.0,-.3,1.75,.85,2.1,'#ff6a4a',{r:.25});b.box(0,1.12,-.3,1.8,.55,1.5,'#8fd4ff',{k:'b'});b.box(0,1.12,-.35,1.3,.55,2.13,'#8fd4ff',{k:'b'});b.box(0,.7,1.3,1.5,.5,1.3,'#4a2a2a');b.box(0,.4,2.0,1.9,.2,.14,'#fff6ea');for(const s of[-1,1]){b.box(s*.75,.75,2.0,.3,.2,.06,'#ff2f45');for(const z of[-1.2,1.2]){b.cyl(s*.95,.2,z,.4,.4,.3,'#2b2f3a',{rz:Q,n:20});b.cyl(s*.98,.3,z,.2,.2,.32,'#fff',{rz:Q,n:16})}}b.geo(new T.BoxGeometry(1.7,.1,1.3),0,2.2,1.1,'#ff6a4a','m',-.9);g.add(b.build());return g}
/* ---------- courses ---------- */
const KR='#d9a566',paper=(b,x,y,z,ry,i)=>{b.at(x,y,z,ry);b.box(0,0,0,.86,.92,.56,i%2?KR:'#e2b47a',{r:.03});b.box(0,.86,0,.9,.1,.6,'#c48e4e',{r:.03});b.box(0,.3,.285,.42,.3,.02,['#4fb04a','#ff5a4a','#3f9bef'][i%3]);const k=i%4;
 if(k===0){b.box(-.2,.5,0,.17,1.25,.17,'#e8a850',{r:.07,rz:.16});b.box(.02,.5,.08,.16,1.15,.16,'#d9953f',{r:.07,rz:-.06});b.sph(.24,1.0,.05,.17,'#ff4a3a')}
 if(k===1){for(const[a,c]of[[-.24,'#ff8a1f'],[.02,'#ffd23a'],[.25,'#ff8a1f']])b.sph(a,1.02,.08,.17,c);b.box(.1,.7,-.12,.26,.62,.22,'#ffffff',{r:.03})}
 if(k===2){for(let q=0;q<4;q++)b.box(-.1+q*.07,.8,0,.07,.85,.07,q%2?'#4fb04a':'#7fd46a',{rz:-.25+q*.17});b.sph(.24,1.0,.1,.18,'#8a4ad0')}
 if(k===3){b.box(-.18,.6,0,.34,.75,.2,'#ff5aa0',{r:.02});b.cyl(.2,.7,0,.12,.12,.5,'#35c08a');b.cyl(.2,1.15,0,.06,.1,.18,'#ffffff')}b.at(0,0,0)};
const melon=(b,x,y,z,r,rz=0)=>{b.geo(new T.SphereGeometry(r,26,18).scale(1.15,1,1),x,y,z,'#3fae4a','m',0,0,rz);for(let k=0;k<8;k++){b.geo(new T.TorusGeometry(r*1.0,r*.07,6,30,PI).scale(1.15,1.005,1),x,y,z,'#1f7a34','m',k/8*2*PI,0,rz)}};
export function makeMelon(r=.55){const b=new B();melon(b,0,0,0,r);return b.build()}
/* tour de courses : 5 étages emboîtés. .set({bx,bz,w,n}) : courbure de côté, d'avant en arrière, tremblement ; .top() = sommet */
export function makeTower(){const g=new T.Group(),H=[];seed(7);const lay=f=>{const b=new B();f(b);return b.build()};
 const L=[[.34,b=>{b.box(0,0,0,2.3,.1,1.35,'#b5793f');for(const s of[-1,1]){b.box(0,.02,s*.66,2.34,.34,.08,'#c98a4a');b.box(s*1.14,.02,0,.08,.34,1.36,'#c98a4a')}}],
  [1.0,b=>{paper(b,-.68,-.22,.25,.06,0);paper(b,.26,-.22,.3,-.08,1);b.box(.88,-.22,.15,.44,1.1,.5,'#ff5a4a',{r:.03});b.box(.88,.12,.41,.34,.42,.02,'#ffe14a');paper(b,-.4,-.22,-.33,0,2);paper(b,.5,-.22,-.33,0,3);b.box(0,.86,0,1.9,.08,1.1,'#c48e4e')}],
  [.92,b=>{b.box(-.42,-.04,.12,1.15,.78,.85,'#f4fbff',{r:.12});for(const s of[-1,1])for(const y of[.15,.53])b.cyl(-.42+s*.27,y-.16,.5,.17,.17,.12,'#dceaf6',{rx:Q,n:16});b.box(-.42,.26,.555,1.16,.12,.02,'#3f9bef');b.box(.55,-.04,.1,.62,.9,.7,'#ffb52e',{r:.03});b.box(.55,.25,.46,.46,.42,.02,'#ffffff');b.sph(.55,.47,.47,.13,'#ff6a4a');b.box(-.1,.82,-.05,1.3,.07,.8,KR)}],
  [1.0,b=>{paper(b,-.42,-.06,.05,.14,2);paper(b,.46,-.06,.08,-.12,0);b.box(.02,-.06,-.35,.9,.95,.3,'#8ad0ff',{r:.03})}],
  [.8,b=>{b.box(0,-.02,0,1.3,.26,1.05,'#ffffff',{r:.02});b.box(0,.06,.53,1.0,.12,.02,'#ff4a3a');b.box(.05,.24,0,1.2,.24,1.0,'#fff1dc',{r:.02,ry:.16});b.box(-.05,.48,0,1.05,.3,.8,'#9fdc5a',{r:.03,ry:-.1})}]];
 let p=g;L.forEach(([h,f],i)=>{const q=Gp(p,0,i?L[i-1][0]:0,0);q.add(lay(f));H.push(q);p=q});const top=g.topG=Gp(p,0,.8,0);g.mel=makeMelon();g.mel.position.y=.5;top.add(g.mel);g.HT=4.06;
 g.set=(o={})=>{H.forEach((q,i)=>{if(!i)return;q.rotation.z=(o.bx||0)/4+(o.w||0)*Math.sin((o.t||0)*(o.ws||22)+i*1.3);q.rotation.x=(o.bz||0)/4});g.mel.visible=!o.nm;g.mel.rotation.z=(o.bx||0)*.8;return g};g.top=()=>{g.updateWorldMatrix(true,true);return top.localToWorld(new T.Vector3(0,.5,0))};return g}
/* sac en plastique suspendu : poignée à l'origine ; .rip ouvre le fond */
export function makeHang(c,i){const g=new T.Group();for(const s of[-1,1]){mk(g,.06,.34,.05,c,s*.14,-.15,0,.02).rotation.z=s*.25}mk(g,.56,.62,.36,c,0,-.6,0,.12);mk(g,.5,.1,.3,'#ffffff',0,-.52,.04,.03);const b=new B();if(i%2){b.sph(-.1,-.3,0,.13,'#ff8a1f');b.sph(.12,-.28,.03,.13,'#ff4a3a')}else{b.box(-.08,-.45,0,.12,.55,.12,'#e8a850',{r:.05,rz:.2});b.cyl(.13,-.38,0,.09,.09,.3,'#35c08a')}g.add(b.build());g.rip=mk(g,.4,.12,.3,'#5a2a3a',0,-.9,.03,.05);g.rip.visible=false;return g}
/* boîte d'œufs */
export function makeEggs(){const g=new T.Group();mk(g,.86,.17,.42,'#b9a4e0',0,0,0,.06);for(let i=0;i<4;i++)for(const s of[-1,1]){const m=new T.Mesh(new T.SphereGeometry(.1,14,10),new T.MeshStandardMaterial({color:i%2?'#fff4e4':'#f0c8a0',roughness:.5}));m.scale.y=1.25;m.position.set(-.3+i*.2,.11,s*.1);m.castShadow=true;g.add(m)}return g}
/* objets en vrac */
export function makeLoose(n=46){seed(9);return[...Array(n)].map((_,i)=>{const b=new B(),k=i%11;if(k<3)b.sph(0,0,0,.18,['#ff8a1f','#ff4a3a','#ffd23a'][k]);else if(k===3)b.cyl(0,-.2,0,.16,.16,.4,'#ff5a4a');else if(k===4)b.box(0,-.4,0,.55,.8,.22,['#ffb52e','#8ad0ff','#ff5aa0'][i%3],{r:.03});else if(k===5){b.cyl(0,-.17,0,.2,.2,.34,'#ffffff',{n:18});b.cyl(0,-.18,0,.08,.08,.36,'#c9a06a')}else if(k===6)b.box(0,-.6,0,.17,1.2,.17,'#e8a850',{r:.07});else if(k===7){b.box(0,-.3,0,.3,.55,.3,'#ffffff',{r:.02});b.box(0,.22,0,.28,.14,.1,'#3f9bef')}else if(k===8)paper(b,0,-.45,0,0,i);else if(k===9){b.sph(0,0,0,.25,'#8fd46a');b.sph(.08,.08,.08,.2,'#6fc04a')}else{b.sph(0,-.05,0,.24,'#e8a030',{sy:1.35});for(let q=0;q<5;q++)b.box(0,.2,0,.08,.4,.05,'#3fae4a',{rz:-.6+q*.3})}const m=b.build();m.userData={r:[rr(-1,1),rr(0,1),rr(-1,1),rr(-1,1),rr(0,6.28),rr(.6,1.2)],k};return m})}
/* tas de courses écroulé : trou au milieu pour le héros */
export function makeHeap(){seed(15);const g=new T.Group();makeLoose(66).forEach((m,i)=>{const a=i*2.4,q=Math.sqrt((i+2)/68),r=1.15+q*1.5,h=Math.max(.16,(1-q)*.75+rr(-.05,.1));m.position.set(Math.cos(a)*r*1.05,h,Math.sin(a)*r*.8);m.rotation.set(rr(-.9,.9),rr(0,6),rr(-.9,.9));m.scale.setScalar(rr(1,1.3));g.add(m)});return g}
/* cadres : portraits barrés d'une croix rouge ; le 5e est le héros */
const face=(x,W,o)=>{x.fillStyle=o.bg;x.fillRect(0,0,W,W*1.15);x.fillStyle=o.sh;x.beginPath();x.roundRect(W*.18,W*.84,W*.64,W*.4,30);x.fill();x.fillStyle=o.sk;x.beginPath();x.roundRect(W*.25,W*.3,W*.5,W*.55,22);x.fill();x.fillStyle=o.hc;x.beginPath();x.roundRect(W*.22,W*.2,W*.56,W*.19,20);x.fill();if(o.sp)for(let i=0;i<4;i++)x.fillRect(W*(.25+i*.13),W*.12,W*.09,W*.12);if(o.lo){x.fillRect(W*.2,W*.25,W*.08,W*.5);x.fillRect(W*.72,W*.25,W*.08,W*.5)}x.fillStyle='#1b1518';for(const s of[-1,1]){x.beginPath();x.ellipse(W*(.5+s*.12),W*.56,W*.035,W*.05,0,0,7);x.fill()}x.strokeStyle='#1b1518';x.lineWidth=W*.025;x.beginPath();x.arc(W*.5,W*.65,W*.08,.3,PI-.3);x.stroke();
 if(o.X){x.strokeStyle='#f0182c';x.lineWidth=W*.085;x.lineCap='round';x.beginPath();x.moveTo(W*.1,W*.12);x.lineTo(W*.9,W*1.04);x.moveTo(W*.9,W*.12);x.lineTo(W*.1,W*1.04);x.stroke()}};
export function makeFrames(hero){const g=new T.Group(),O=[{bg:'#ffd98a',sh:'#3f6fe0',sk:'#ffd0aa',hc:'#e0a03a',lo:1,X:1},{bg:'#a8e0c0',sh:'#ff5a4a',sk:'#8a5232',hc:'#1f1414',X:1},{bg:'#ffc0d8',sh:'#35b58a',sk:'#ffd8b8',hc:'#c8502c',sp:1,X:1},{bg:'#c4c0ff',sh:'#ffffff',sk:'#c98a5c',hc:'#3a2a24',X:1},{bg:'#9fdcff',...hero}];
 O.forEach((o,i)=>{const q=Gp(g,(2-i)*1.12-.0,0,0);mk(q,1.0,1.14,.1,'#c98a3a',0,0,0,.03);const m=new T.Mesh(new T.PlaneGeometry(.82,.95),new T.MeshStandardMaterial({map:tex(300,345,x=>face(x,300,o)),roughness:.6}));m.position.z=-.056;m.rotation.y=PI;q.add(m)});return g}
/* gros feutre rouge */
export function makePen(){const g=new T.Group(),b=new B();b.cyl(0,-.3,0,.1,.1,.62,'#f0182c',{n:16});b.cyl(0,-.32,0,.105,.105,.1,'#ffffff',{n:16});b.cyl(0,.32,0,.04,.07,.16,'#8a0c1a',{n:14});g.add(b.build());return g}
