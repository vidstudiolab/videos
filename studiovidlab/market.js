// Décor : supermarché. Le tapis roulant au sol va de z=9.5 à la caisse (z=-3). Vitrine et rue vers -z, rayons vers +z.
import * as T from 'three';import {B,R,rr,pick,sign,seed,mk,G as Gp,tex} from './lib.js';import * as K from './city.js';
const WH='#fffaf0',PC=['#ff5f5f','#ffd23c','#3fa0e8','#4fc06a','#ff8f3a','#b678e0','#ff8fb8','#38c0b0','#ffffff'];
const smat=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.5,...o});
export const RX=[-9.2,-5.4,5.4,9.2]; // axes des rayons ; l'allée centrale est libre
export function makeMarket(){seed(44);const g=new T.Group(),s=new B(),b=new B();
 for(let i=0;i<20;i++)for(let k=0;k<30;k++)s.box(-12.35+i*1.3,-.2,-8.6+k*1.3,1.285,.2,1.285,(i+k)%2?'#fff6e4':'#bfe8dc');
 s.box(0,-.27,10,28,.1,42,'#dfd2bc');
 // murs
 for(const e of[-1,1]){s.box(e*13,0,10,.4,8,40,'#ffd772');s.box(e*12.75,0,10,.15,1.1,38,'#2fae8f');s.box(e*12.75,5.4,10,.12,.7,38,'#ff6b57')}
 s.box(0,0,29.6,26.4,8,.4,'#ffd772');s.box(0,5.4,29.35,26,.7,.1,'#ff6b57');
 // plafond et rampes de lumière
 s.box(0,8,10,26.4,.3,40,'#fff3dc');for(let k=0;k<10;k++){s.box(0,7.6,-7+k*3.7,26,.24,.3,'#f3d9ae');for(const x of[-9,-3.6,3.6,9])s.box(x,7.35,-5.2+k*3.7,2.6,.14,.5,'#ffffff',{k:'l'})}
 // rayons
 for(const x of RX){b.box(x,0,19,1.9,.3,16,'#2fae8f');b.box(x,.3,19,.16,3.5,16,'#e8f4f0');b.box(x,3.75,19,1.7,.16,16.2,'#2fae8f');
  for(let y=0;y<4;y++){b.box(x,.3+y*.88,19,1.8,.08,16,WH);for(const e of[-1,1]){b.box(x+e*.91,.27+y*.88,19,.04,.13,16,y%2?'#ffd23c':'#ff6b57');let z=11.3,c=pick(PC),n=0;while(z<26.8){if(n--<=0){c=pick(PC);n=3+Math.floor(R()*3);}const h=rr(.42,.66),q=pick([0,0,1]);if(q)b.cyl(x+e*.55,.38+y*.88,z,.15,.15,h,c,{n:9});else b.box(x+e*.55,.38+y*.88,z,.5,h,.34,c);b.box(x+e*.81,.5+y*.88,z,.015,h*.4,.2,'#ffffff');z+=.42}}}
  // tête de gondole
  for(let y=0;y<4;y++)for(let i=0;i<4;i++)b.box(x-.6+i*.4,.38+y*.88,10.75,.36,.56,.4,PC[(y+Math.round(x+9))%8]);for(let y=0;y<4;y++)b.box(x,.3+y*.88,10.75,1.8,.08,.6,WH)}
 // mur du fond : frigos à lait
 for(let i=0;i<7;i++){const x=-6+i*2;b.box(x,0,29,1.9,4.4,.8,'#e8f6ff');b.box(x,.5,28.58,1.6,3.4,.05,'#a8ddf5',{k:'b'});for(let y=0;y<4;y++)for(let k=0;k<4;k++)b.box(x-.55+k*.37,.6+y*.82,28.5,.26,.5,.1,y%2?'#ffffff':'#7cc4ff')}
 // caisse du héros : comptoir, écran
 b.box(0,0,-3.65,4.6,1.1,1.1,'#2fae8f');b.box(0,1.1,-3.65,4.8,.12,1.25,WH);b.box(0,.3,-3.08,4.4,.5,.05,'#ffd23c');for(let i=0;i<11;i++)b.box(-2.05+i*.41,.3,-3.05,.2,.5,.05,'#ff6b57');
 b.box(1.6,1.22,-3.75,.9,.22,.8,'#39425c',{r:.05});b.box(1.6,1.44,-3.95,.14,.4,.14,'#39425c');
 // rails du tapis
 for(const e of[-1,1]){b.box(e*1.6,0,3.3,.2,.5,12.6,'#dfe6ee',{r:.05});b.box(e*1.6,.5,3.3,.26,.1,12.6,'#ff6b57',{r:.04})}
 // présentoirs à bonbons, bas
 for(const e of[-1,1]){b.box(e*2.45,0,3.2,1.1,.25,7,'#ff8f3a');for(let y=0;y<2;y++){b.box(e*2.45,.25+y*.5,3.2,1.1-y*.35,.4,7,WH);for(let i=0;i<20;i++){b.box(e*(2.0+y*.18),.42+y*.5,-.05+i*.345,.3,.26,.24,PC[(i*3+y)%8],{rz:e*.2})}}for(let i=0;i<12;i++){const z=.1+i*.56;b.cyl(e*2.6,1.1,z,.02,.02,.4,WH);b.sph(e*2.6,1.6,z,.17,PC[i%8])}}
 // caisses voisines
 for(const x of[-7.6,7.6]){b.box(x,0,-1,1.4,1.1,6.4,x<0?'#3fa0e8':'#ff8f3a');b.box(x,1.1,-1,1.5,.1,6.5,WH);b.box(x,1.2,-.2,.9,.04,4.6,'#3a3f4c');for(let i=0;i<6;i++)b.box(x+rr(-.2,.2),1.24,-2+i*.75,.36,rr(.3,.6),.32,pick(PC));b.box(x,1.2,-3.6,.7,.55,.5,'#39425c');b.cyl(x-.55,1.2,-3.9,.05,.05,2.8,'#dfe6ee');b.sph(x-.55,4.15,-3.9,.33,'#fff1b0',{k:'l'})}
 // étals de fruits
 for(const[x,z,c]of[[-4.7,7.2,'#ff8f3a'],[4.7,7.2,'#e8443c'],[-8.2,6.4,'#8fd04a'],[8.2,6.4,'#ffd23c']]){b.box(x,0,z,2,.85,1.6,'#b5743c');b.box(x,.85,z,2.15,.12,1.75,'#d9985a');for(let i=0;i<6;i++)for(let k=0;k<5;k++)b.sph(x-.8+i*.32,1.1+((i+k)%2)*.06,z-.6+k*.3,.18,c);for(let i=0;i<5;i++)for(let k=0;k<4;k++)b.sph(x-.64+i*.32,1.35,z-.45+k*.3,.18,c)}
 // vitrine et porte
 const ZB=-9;s.box(0,5,ZB,26.4,3,.4,'#ffd772');s.box(0,0,ZB,26.4,.6,.4,'#2fae8f');for(let i=0;i<9;i++)b.box(-13+i*3.25,.6,ZB,.22,4.4,.34,WH);b.box(0,2.9,ZB,26,.12,.3,WH);b.box(0,4.9,ZB+.05,26,.22,.5,'#ff6b57');
 // rue
 s.box(0,-.3,-17,80,.28,16,'#8a8fa4');s.box(0,-.2,-10.8,80,.24,3,'#e8dccb');const CB=['#e8705a','#5fa8c8','#f0b84a','#8f7ad0','#5fb58a','#e88aa0'];for(let i=0;i<13;i++){const x=-30+i*5,c=CB[i%6],h=rr(9,15);s.box(x,0,-26,4.9,h,3,c);for(let y=3.4;y<h-1;y+=2.1)for(const k of[-1,0,1]){s.box(x+k*1.45,y-.1,-24.47,1.0,1.5,.08,'#fff1d8');s.box(x+k*1.45,y,-24.42,.8,1.3,.08,'#8fc4e0',{k:'b'})}s.box(x,.3,-24.4,3.9,2.1,.1,'#ffe2a0',{k:'a'});for(let k=0;k<8;k++)s.box(x-1.9+k*.54,2.5,-24,.54,.16,1,k%2?'#ffffff':c,{rx:.4})}
 for(const x of[-10.5,-3.2,4,11])K.tree(b,x,-11.4,'#6fbf55',1);b.at(0,0,0);
 g.add(s.build(false),b.build());
 const sg=(t,w,h,bg,fg,x,y,z,two=1)=>{const o=Gp(g,x,y,z);mk(o,w+.16,h+.16,.1,fg,0,0,0,.05);for(const r of two?[0,1]:[0]){const m=sign(t,w,h,bg,fg,{e:.3});m.position.z=r?-.06:.06;m.rotation.y=r?Math.PI:0;o.add(m)}for(const e of[-1,1])mk(o,.05,3,.05,'#dfe6ee',e*w*.4,h/2+1.5,0,.01);return o};
 sg('PAY HERE',3.6,1.0,'#e8352f','#ffffff',0,5.0,-4.3);sg('MILK',2.6,.9,'#2f7fd8','#ffffff',0,5.3,24);sg('FRUITS',2.6,.8,'#4fae4a','#ffffff',-7,5.4,7);sg('SNACKS',2.6,.8,'#ff8f3a','#ffffff',7,5.4,11);sg('TOYS',2.4,.8,'#b05fe0','#ffffff',-7,5.4,14);sg('EXIT',1.6,.65,'#2f9a4e','#ffffff',5.2,4.2,ZB+.5,0);
 // prix de la caisse
 const p=Gp(g,1.6,2.05,-3.95);mk(p,1.35,.62,.16,'#39425c',0,0,0,.05);const q=sign('$40.00',1.2,.46,'#12281c','#6dff7a',{e:.8});q.position.z=.09;p.add(q);
 // tapis roulant
 const tx=tex(256,256,(x,w)=>{x.fillStyle='#3d4456';x.fillRect(0,0,w,w);x.fillStyle='#4a5267';for(let i=0;i<8;i++)x.fillRect(0,i*32,w,14);x.strokeStyle='#ffd23c';x.lineWidth=26;x.lineJoin='miter';x.beginPath();x.moveTo(50,150);x.lineTo(128,72);x.lineTo(206,150);x.stroke()});tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(1,4.6);
 const bl=new T.Mesh(new T.PlaneGeometry(3.0,12.6),new T.MeshStandardMaterial({map:tx,roughness:.7}));bl.rotation.x=-Math.PI/2;bl.position.set(0,.03,3.3);bl.receiveShadow=true;g.add(bl);
 g.belt=d=>{tx.offset.y=-((d/12.6*4.6)%1)}; // d : distance parcourue vers la caisse
 return g}
export function makeCake(){const g=new T.Group();mk(g,1.0,.07,.86,'#ffffff',0,.03,0,.03);mk(g,.86,.36,.72,'#ff8fb8',0,.24,0,.07);mk(g,.89,.14,.75,'#fff6ee',0,.42,0,.06);for(let i=0;i<6;i++)mk(g,.12,.16+(i%3)*.05,.06,'#fff6ee',-.36+i*.145,.32,.35,.03);
 const s=sign('DAD',.56,.24,'#ff8fb8','#ffffff',{e:.3});s.position.set(0,.19,.385);g.add(s);const s2=s.clone();s2.rotation.y=Math.PI;s2.position.z=-.385;g.add(s2);
 for(let i=0;i<4;i++){const x=-.27+i*.18;mk(g,.06,.24,.06,['#3fa0e8','#ffd23c','#4fc06a','#b678e0'][i],x,.6,i%2*.2-.1,.02);const f=new T.Mesh(new T.SphereGeometry(.045,10,8),new T.MeshBasicMaterial({color:'#ff9a2a',toneMapped:false}));f.scale.y=1.6;f.position.set(x,.78,i%2*.2-.1);g.add(f)}
 return g}
export function makeMilk(){const g=new T.Group();mk(g,.34,.5,.34,'#ffffff',0,.25,0,.03);mk(g,.35,.2,.35,'#3f8fe8',0,.2,0,.03);const t=new T.Mesh(new T.CylinderGeometry(.03,.25,.2,4),smat('#ffffff'));t.rotation.y=Math.PI/4;t.position.y=.59;g.add(t);mk(g,.32,.1,.05,'#3f8fe8',0,.7,0,.02);const s=sign('MILK',.3,.13,'#3f8fe8','#ffffff',{e:.25});s.position.set(0,.2,.18);g.add(s);return g}
export function makePurse(){const g=new T.Group();mk(g,.8,.5,.36,'#ff5f8f',0,.25,0,.09);mk(g,.12,.12,.05,'#ffd23c',0,.36,.19,.03);const f=g.flap=Gp(g,0,.5,-.17);mk(f,.8,.07,.38,'#d93f70',0,0,.17,.03);const h=new T.Mesh(new T.TorusGeometry(.26,.035,8,20,Math.PI),smat('#d93f70'));h.position.y=.5;g.add(h);return g}
export function makeButton(){const g=new T.Group(),c=new T.Mesh(new T.CylinderGeometry(.24,.24,.07,24),smat('#2f9ff0',{roughness:.25}));const r=new T.Mesh(new T.TorusGeometry(.21,.045,8,26),smat('#1f78c8',{roughness:.25}));c.rotation.x=Math.PI/2;g.add(c,r);for(const x of[-1,1])for(const y of[-1,1]){const h=new T.Mesh(new T.CylinderGeometry(.032,.032,.09,10),smat('#0f3c68'));h.rotation.x=Math.PI/2;h.position.set(x*.07,y*.07,0);g.add(h)}return g}
export function makeItem(i){const g=new T.Group(),c=PC[i%8];if(i%4===0){mk(g,.5,.72,.24,c,0,.36,0,.03);mk(g,.36,.3,.02,'#ffffff',0,.42,.13,.02)}else if(i%4===1){const m=new T.Mesh(new T.CylinderGeometry(.17,.17,.44,18),smat(c));m.position.y=.22;m.castShadow=true;g.add(m);const w=new T.Mesh(new T.CylinderGeometry(.175,.175,.2,18),smat('#ffffff'));w.position.y=.22;g.add(w)}else if(i%4===2){const m=new T.Mesh(new T.SphereGeometry(.2,18,14),smat('#ff8f1f'));m.position.y=.2;m.castShadow=true;g.add(m);g.ball=1}else{mk(g,.62,.3,.34,'#e8b26a',0,.17,0,.14);mk(g,.64,.1,.36,'#fff1d8',0,.17,0,.05)}return g}
