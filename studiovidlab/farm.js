// route de campagne : la route suit x, la voiture roule vers +x, la caméra est du côté +z (portière du passager). Campus de l'université à part (makeCampus).
import * as T from 'three';import {B,R,rr,pick,sign,seed,mk,G as Gp} from './lib.js';import {house} from './suburb.js';import {rtree} from './school.js';
const WH='#fffaf0',PC=['#ff6b57','#ffd23c','#3fa0e8','#4fc06a','#ff8fb8','#b678e0'];
const sm=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.5,...o});
const hill=(b,x,z,r,h,c)=>{const g=new T.SphereGeometry(r,28,14,0,Math.PI*2,0,Math.PI/2);g.scale(1,h/r,.6);b.geo(g,x,-.4,z,c)};
const flower=(b,x,z,h=rr(1.0,1.5))=>{b.at(x,0,z,rr(-.5,.5));b.cyl(0,0,0,.035,.045,h,'#4fa040',{n:5});b.box(.16,h*.45,0,.3,.04,.15,'#5fb84a',{rz:.4});b.box(-.16,h*.6,0,.3,.04,.15,'#5fb84a',{rz:-.4});b.geo(new T.CylinderGeometry(.34,.26,.06,9),0,h+.1,.02,pick(['#ffcf1f','#ffc21a','#ffd93a']),'m',1.35);b.geo(new T.CylinderGeometry(.15,.15,.1,9),0,h+.1,.05,'#7a4420','m',1.35)};
const cow=(b,x,z,ry)=>{b.at(x,0,z,ry);b.box(0,.7,0,.95,.9,1.7,'#ffffff',{r:.14});b.box(.3,1.1,.3,.4,.4,.6,'#3a3038',{r:.1});b.box(-.32,.95,-.35,.35,.45,.6,'#3a3038',{r:.1});for(const p of[-.3,.3])for(const q of[-.6,.6])b.box(p,0,q,.24,.75,.24,'#ffffff',{r:.04});b.box(0,1.25,1.05,.62,.62,.6,'#ffffff',{r:.1});b.box(0,1.22,1.35,.5,.3,.2,'#ffb3b8',{r:.06});for(const p of[-1,1]){b.box(p*.42,1.65,1.0,.28,.14,.12,'#3a3038',{r:.04});b.box(p*.18,1.62,1.36,.09,.13,.03,'#1b1518');b.box(p*.2,1.85,1.0,.09,.16,.09,'#f3dcae')}};
const barn=(b,x,z)=>{b.at(x,0,z);const c='#e23f35',d='#c93228';b.box(0,0,-4,9,5,8,c);for(let i=0;i<11;i++)b.box(-4.4+i*.88,0,.02,.07,5,.05,d);for(let i=0;i<8;i++)b.box(0,5+i*.38,-4,9*(1-Math.pow((i+.3)/8.4,1.7)),.4,8,i%2?c:d);for(const s of[-1,1]){b.geo(new T.BoxGeometry(3.2,.28,9),s*3.95,6.1,-4,'#5a5f78','m',0,0,-s*1.05);b.geo(new T.BoxGeometry(3.6,.28,9),s*1.65,8.0,-4,'#5a5f78','m',0,0,-s*.42);b.box(s*4.5,0,.05,.3,5,.2,WH)}
 b.box(0,0,.1,3.8,3.6,.12,WH);b.box(0,0,.16,3.4,3.4,.1,d);b.box(0,.1,.22,.2,3.3,.06,WH);for(const s of[-1,1])for(const r of[-1,1])b.box(s*.85,-.15,.22,.18,3.7,.05,WH,{rz:r*.46});b.box(0,5.0,.1,1.8,1.7,.1,WH);b.box(0,5.15,.16,1.45,1.4,.08,'#4a2a2a');b.box(0,5.15,.25,1.1,.55,.3,'#ffd23c',{r:.06})};
export function makeFarm(){seed(71);const g=new T.Group(),b=new B();b.at(0,0,0);
 b.box(30,-.3,0,260,.2,190,'#8fd05a');b.box(30,-.12,-1.6,240,.125,10.6,'#6a7088');b.box(30,-.11,3.45,240,.125,.18,'#ffffff');b.box(30,-.11,-6.6,240,.125,.18,'#ffffff');for(let i=0;i<60;i++)b.box(-88+i*4,-.11,-1.9,2.2,.125,.2,'#ffd23c');b.box(30,-.14,4.6,240,.12,1.9,'#e0b87a');b.box(30,-.14,-7.6,240,.12,1.4,'#e0b87a');
 for(let i=0;i<120;i++)b.box(rr(-60,110),-.02,rr(3.9,5.3),rr(.1,.3),.05,rr(.1,.2),pick(['#c99c60','#f0cf98']));
 // clôture blanche
 for(let i=0;i<80;i++)b.box(-70+i*2.4,0,-8.7,.2,1.25,.2,WH);for(const y of[.4,.85])b.box(26,y,-8.62,194,.17,.08,WH);
 // tournesols
 const F=(x0,x1,z0,z1,n)=>{for(let i=0;i<n;i++)flower(b,rr(x0,x1),rr(z0,z1))};F(5,19,-16,-9.6,190);F(38,56,-16,-9.6,210);F(68,90,-15,-9.6,170);F(-34,-14,-15,-9.6,140);F(-60,100,15.5,19,230);b.at(0,0,0);
 // pré, vaches, foin
 for(const[x,z,r]of[[24,-11.4,.6],[28,-13.5,-.5],[33,-11.2,.2],[60,-11.5,.3],[64,-13.4,-.4],[-8,-12,.5],[94,-12,0]])cow(b,x,z,r);
 for(const[x,z]of[[21,-16],[35,-15.5],[36.6,-15.8],[62,-17],[-11.5,-14.5]]){b.at(x,0,z);b.geo(new T.CylinderGeometry(1.0,1.0,1.5,22),0,1,0,'#f3c04a','m',Math.PI/2);b.geo(new T.CylinderGeometry(.6,.6,1.54,18),0,1,0,'#e0a836','m',Math.PI/2)}
 house(b,-2.5,-15,.12,'#8fdcf0','#e8566c','#ffb02f',{porch:1});barn(b,27,-21);b.at(35,0,-24);b.cyl(0,0,0,1.7,1.7,9,'#dfe6ee',{n:24});b.sph(0,9,0,1.72,'#e8483e');for(let y=0;y<5;y++)b.cyl(0,1+y*1.8,0,1.75,1.75,.12,'#b9c4d2',{n:24});barn(b,63,-23);house(b,80,-22,0,'#ffd98a','#4f7fc4','#e8483e',{porch:1});house(b,-28,-22,0,'#ffb3a0','#4f9a6a','#ffd23c');
 for(const[x,z,h]of[[4,-18,1.1],[13,-20,1.3],[19,-22,1.1],[41,-20,1.2],[49,-19,1.0],[56,-22,1.3],[72,-20,1.1],[-14,-19,1.2],[-20,-21,1],[88,-19,1.2],[-9.5,-20,1]])rtree(b,x,z,pick(['#5fae4e','#8cc63f','#6fbf55','#ffb52f']),h);
 b.at(0,0,0);for(let i=0;i<13;i++)hill(b,-90+i*20+rr(-5,5),-58-rr(0,14),rr(17,25),rr(9,17),pick(['#7cc65a','#9ad65f','#6ab86a','#b8de62']));for(let i=0;i<9;i++)hill(b,-100+i*32,-95,34,rr(24,34),pick(['#7ab8d8','#8cc6e0']));
 // côté caméra : arbres et collines au loin
 for(const x of[-38,-24,-10,12,27,44,62,80])rtree(b,x,22+rr(0,5),pick(['#5fae4e','#8cc63f','#6fbf55']),1.2);for(let i=0;i<10;i++)hill(b,-90+i*26,62,22,rr(9,14),pick(['#7cc65a','#9ad65f']));
 g.add(b.build());
 // moulin
 const m=Gp(g,14,0,-25),w=new B();w.at(0,0,0);for(let i=0;i<9;i++)w.cyl(0,i*1.1,0,1.9-i*.12,2.02-i*.12,1.12,i%2?'#ffffff':'#ff8f6a',{n:20});w.sph(0,9.9,0,1.05,'#4f7fc4');m.add(w.build());const k=Gp(m,0,9,1.6);mk(k,.6,.6,.5,'#ffd23c',0,0,0,.1);for(let i=0;i<4;i++){const a=Gp(k);a.rotation.z=i*Math.PI/2;mk(a,.2,4.6,.12,'#8a5a3a',0,2.4,0,.03);mk(a,1.1,3.2,.07,'#fff6e6',.55,2.9,.02,.03)}
 // nuages
 const cM=sm('#ffffff',{emissive:0xffffff,emissiveIntensity:.35,roughness:1});const cs=[...Array(16)].map((_,i)=>{const c=Gp(g,-80+i*14,rr(20,34),-70);for(let j=0;j<4;j++){const s=new T.Mesh(new T.SphereGeometry(rr(2.2,4),14,10),cM);s.position.set(j*3-4.5,rr(-.5,1),0);s.scale.y=.7;c.add(s)}return c});
 g.anim=t=>{k.rotation.z=-t*1.1;cs.forEach((c,i)=>c.position.x=-80+i*14+t*.35)};return g}
/* décapotable de papi. set(M) : longueur ajoutée au milieu. L'arrière est en x=0, l'avant en x=M. .door(k), .H : hauteur et z de la poignée */
export const HX=.72,HY=1.13,HZ=1.42;
export function makeCar(){const g=new T.Group(),q=Gp(g),rear=Gp(q),mid=Gp(q),front=Gp(q),c='#ff4d5a',d='#d8354a',cr='#fff3dc',se='#ffe6c0',W=1.3;
 let b=new B();b.at(0,0,0);// arrière
 b.box(-1.5,.35,0,3.0,.2,2.5,'#4a4458');b.box(-2.45,.42,0,1.6,.95,2.6,c,{r:.16});b.box(-3.25,.45,0,.22,.3,2.7,'#e6e8ec',{r:.06});for(const s of[-1,1]){b.box(-3.24,.9,s*1.0,.12,.24,.34,'#ff2f3f',{k:'l'});b.box(-.9,.45,s*(W-.07),1.8,.88,.14,c,{r:.05});b.box(-1.5,.92,s*(W+.005),3.2,.15,.05,cr);b.box(-.9,1.31,s*(W-.07),1.85,.07,.22,'#e6e8ec',{r:.02})}
 b.box(-1.05,.5,0,1.1,.42,2.25,se,{r:.1});b.box(-1.62,.6,0,.34,1.15,2.25,se,{r:.1});for(let i=0;i<5;i++)b.box(-1.43,.95,-.9+i*.45,.04,.7,.05,'#e8c48c');rear.add(b.build());
 b=new B();b.at(0,0,0);// avant
 b.box(1.9,.35,0,3.9,.2,2.5,'#4a4458');b.box(3.0,.45,0,2.1,.92,2.6,c,{r:.2});b.box(3.0,1.34,0,1.9,.06,.5,cr,{r:.02});b.box(4.08,.42,0,.24,.34,2.75,'#e6e8ec',{r:.07});b.box(4.02,.8,0,.1,.34,1.3,'#c9ced8',{r:.03});for(let i=0;i<6;i++)b.box(4.07,.83,-.5+i*.2,.06,.28,.05,'#6a7088');for(const s of[-1,1])b.geo(new T.CylinderGeometry(.24,.24,.16,20),4.04,.98,s*.98,'#fff6d0','l',0,0,Math.PI/2);
 b.box(.95,.45,-(W-.07),1.9,.88,.14,c,{r:.05});b.box(.95,.92,-(W+.005),1.9,.15,.05,cr);b.box(.12,.45,W-.07,.28,.88,.14,c,{r:.03});b.box(3.0,.92,W+.005,2.1,.15,.05,cr);b.box(.12,.92,W+.005,.28,.15,.05,cr);
 b.box(1.95,1.0,0,.4,.42,2.4,'#8a4a3a',{r:.08});for(const s of[-1,1]){b.box(.62,.5,s*.6,1.0,.42,1.0,se,{r:.1});b.box(.12,.6,s*.6,.3,1.2,1.0,se,{r:.1});b.box(2.12,1.3,s*1.2,.1,1.05,.09,'#e6e8ec',{rz:.22})}b.box(2.0,2.32,0,.1,.09,2.48,'#e6e8ec',{r:.02});front.add(b.build());
 const gl=new T.Mesh(new T.PlaneGeometry(2.4,1.0),new T.MeshStandardMaterial({color:'#cfeeff',transparent:true,opacity:.06,roughness:.05,side:T.DoubleSide,depthWrite:false}));gl.rotation.set(0,Math.PI/2,0);gl.position.set(2.12,1.82,0);front.add(gl);
 const st=new T.Mesh(new T.TorusGeometry(.32,.05,10,26),sm('#2b2632'));st.position.set(1.6,1.45,-.6);st.rotation.set(0,Math.PI/2-.0,0);front.add(st);
 // portière du passager, charnière à l'avant
 const D=Gp(front,1.92,0,W-.07);mk(D,1.62,.88,.14,c,-.82,.89,0,.05);mk(D,1.62,.15,.05,cr,-.82,.995,.075,.01);mk(D,1.64,.07,.2,'#e6e8ec',-.82,1.34,0,.02);const hd=mk(D,.42,.1,.1,'#f4f6fa',HX-1.92,HY,.19,.04);for(const x of[-.15,.15])mk(D,.07,.09,.14,'#c9ced8',HX-1.92+x,HY,.12,.02);g.handle=hd;
 g.door=k=>{D.rotation.y=k*1.15};
 // milieu
 const fl=[mk(mid,1,.2,2.5,'#4a4458',.5,.45,0,.001),...[-1,1].flatMap(s=>[mk(mid,1,.88,.14,c,.5,.89,s*(W-.07),.001),mk(mid,1,.15,.05,cr,.5,.995,s*(W+.005),.001),mk(mid,1,.07,.2,'#e6e8ec',.5,1.345,s*(W-.07),.001)])];
 const wh=(p,x)=>[-1,1].map(s=>{const w=Gp(p,x,.5,s*1.12);w.rotation.x=Math.PI/2;const y=(r,h,k)=>{const m=new T.Mesh(new T.CylinderGeometry(r,r,h,24),sm(k));m.castShadow=true;w.add(m)};y(.5,.36,'#24242c');y(.3,.4,'#ffffff');const u=Gp(w);const m=new T.Mesh(new T.BoxGeometry(.5,.42,.1),sm('#ff4d5a'));u.add(m);const n=m.clone();n.rotation.y=Math.PI/2;u.add(n);return u});
 const WS=[...wh(rear,-2.3),...wh(front,3.05)],row=[...Array(26)].map((_,i)=>{const r=Gp(q,1.2+i*2.5,0,0);for(const s of[-1,1])mk(r,.07,.9,.03,d,-.6,.89,s*(W+.012),.01);mk(r,1.0,.42,2.25,se,.2,.71,0,.1);mk(r,.3,1.15,2.25,se,-.32,1.17,0,.1);if(i%3===2)WS.push(...wh(r,.6));return r});
 g.set=(M,o={})=>{fl.forEach(m=>{m.scale.x=Math.max(.001,M+.04);m.position.x=M/2});mid.visible=M>.02;front.position.x=M;row.forEach((r,i)=>r.visible=1.2+i*2.5+.9<M);WS.forEach(w=>w.rotation.y=-(o.roll||0));q.position.y=o.hop||0;q.rotation.z=o.rz||0;return g};g.q=q;g.rear=rear;g.set(0);return g}
/* cartons de l'université, posés sur le coffre */
export function makeBoxes(){const g=new T.Group();const bx=(x,y,z,w,h,d,t,ry=0)=>{const q=Gp(g,x,y,z);q.rotation.y=ry;mk(q,w,h,d,'#d9a566',0,h/2,0,.03);mk(q,w+.02,.03,.16,'#f3dcae',0,h,0,.01);mk(q,w+.015,h*.35,.15,'#f3dcae',0,h*.84,0,.01);if(t)for(const s of[1,-1]){const p=sign(t,w*.86,h*.46,'#ffffff','#e8344c',{e:.2});p.position.set(0,h*.42,s*(d/2+.006));if(s<0)p.rotation.y=Math.PI;q.add(p)}return q};
 bx(0,0,.42,1.35,.75,1.0,'COLLEGE',0);bx(-.02,0,-.66,1.2,.62,.95,'BOOKS',.05);bx(.0,.75,.3,.95,.55,.8,'MY STUFF',-.08);mk(g,.9,.26,.75,'#b79cff',0,.75,-.66,.12);
 const l=Gp(g,-.35,.62,-.3);mk(l,.3,.06,.3,'#39425c',0,.03,0,.02);mk(l,.06,.9,.06,'#39425c',0,.45,0,.02);const s=new T.Mesh(new T.CylinderGeometry(.16,.3,.36,18),sm('#ffd23c'));s.position.y=1.0;s.castShadow=true;l.add(s);
 // ours en peluche
 const t=Gp(g,.05,1.3,.3);mk(t,.34,.36,.28,'#c98a4a',0,.18,0,.1);mk(t,.36,.32,.3,'#c98a4a',0,.5,0,.1);mk(t,.18,.13,.08,'#f3dcae',0,.45,.16,.04);for(const s of[-1,1]){mk(t,.13,.13,.1,'#c98a4a',s*.15,.68,0,.05);mk(t,.045,.05,.02,'#1b1518',s*.08,.55,.155,.01);mk(t,.12,.14,.28,'#c98a4a',s*.12,.06,.16,.05)}g.bear=t;return g}
export function makeHen(){const g=new T.Group(),q=Gp(g);mk(q,.42,.36,.55,'#ffffff',0,.28,0,.14);mk(q,.2,.26,.12,'#ffffff',0,.46,-.28,.05).rotation.x=-.5;const h=Gp(q,0,.42,.22);mk(h,.24,.3,.24,'#ffffff',0,.1,0,.08);mk(h,.07,.12,.18,'#e8344c',0,.29,0,.03);mk(h,.1,.07,.14,'#ffb02f',0,.08,.16,.02);mk(h,.06,.1,.05,'#e8344c',0,-.02,.14,.02);for(const s of[-1,1]){mk(h,.03,.05,.05,'#1b1518',s*.12,.14,.06,.01);mk(q,.08,.24,.34,'#eee6da',s*.22,.3,-.02,.04);mk(g,.05,.14,.05,'#ffb02f',s*.1,.06,.02,.01)}g.pose=p=>{g.visible=true;g.position.set(p.x,p.y||0,p.z);g.rotation.y=p.ry||0;g.scale.setScalar(p.s||1);h.rotation.x=(p.nod||0)*.4;h.rotation.y=p.hy||0;return g};return g}
/* campus : entrée en z=-7, allée vers la route */
export function makeCampus(){seed(33);const g=new T.Group(),b=new B();b.at(0,0,0);const BR='#e8795a',BD='#cf6248';
 b.box(0,-.3,0,160,.2,120,'#8fd05a');b.box(0,-.12,0,150,.125,8,'#6a7088');b.box(0,-.11,3.6,150,.125,.18,'#ffffff');b.box(0,-.11,-3.6,150,.125,.18,'#ffffff');b.box(0,-.08,-5.2,150,.13,2.4,'#f3e3c8');b.box(0,-.08,-14,5,.12,16,'#f3e3c8');b.box(0,-.08,5.2,150,.13,2.4,'#f3e3c8');
 b.at(0,0,-22);b.box(0,0,-4,34,9,8,BR);for(let y=1;y<9;y+=1)b.box(0,y,.01,34,.05,.05,BD);for(let i=-3;i<=3;i++)if(i)for(const y of[1.4,5]){b.box(i*4.3,y,.05,2.2,2.7,.14,WH);b.box(i*4.3,y+.18,.12,1.8,2.3,.08,'#8fd6f5',{k:'b'});b.box(i*4.3,y+.2,.17,.1,2.3,.05,WH);b.box(i*4.3,y+1.3,.17,1.8,.1,.05,WH)}b.box(0,9,-4,35,.5,9,WH);
 for(let i=0;i<4;i++)b.cyl(-3.6+i*2.4,.6,2.2,.38,.42,6.6,WH,{n:18});b.box(0,0,2,9.6,.6,3.4,'#f3e3c8');b.box(0,7.2,2,9.6,.7,3.2,WH);for(let i=0;i<7;i++)b.box(0,7.9+i*.36,2,9.6*(1-(i+.2)/7),.38,3,i%2?WH:'#ffeed8');b.box(0,.6,.2,2.4,4,.2,'#8a4a3a');b.box(0,9.5,-4,4,4,4,BR);b.box(0,13.5,-4,4.6,.4,4.6,WH);b.geo(new T.ConeGeometry(3,4.5,4),0,16.1,-4,'#3fa0a8','m',0,Math.PI/4);
 for(const s of[-1,1]){b.at(s*24,0,-20);b.box(0,0,-3,12,6.5,7,'#ffd98a');b.box(0,6.5,-3,12.8,.45,7.8,'#4f7fc4');for(let i=-1;i<=1;i++)for(const y of[1,3.8]){b.box(i*3.6,y,.55,1.8,1.9,.1,WH);b.box(i*3.6,y+.15,.62,1.45,1.6,.06,'#8fd6f5',{k:'b'})}}
 // portail
 b.at(0,0,-7.4);for(const s of[-1,1]){b.box(s*3.3,0,0,1.0,4.6,1.0,BR,{r:.04});b.box(s*3.3,4.6,0,1.25,.3,1.25,WH);b.sph(s*3.3,5.2,0,.36,'#ffe7a8',{k:'l'});for(let i=0;i<12;i++)b.box(s*(4.4+i*.9),0,0,.12,1.7,.12,'#39425c');b.box(s*9.3,1.35,0,10.8,.12,.14,'#39425c');for(let i=0;i<9;i++){b.box(s*(4.6+i*1.2),0,.75,1.0,.55,.7,'#5fae4e',{r:.15});b.sph(s*(4.6+i*1.2),.65,.9,.15,pick(PC))}}b.box(0,4.0,0,6.2,1.3,.3,'#3f6fd0',{r:.08});
 for(const[x,z]of[[-7,-13],[7.5,-14],[-13,-11],[13,-11.5],[-19,-13],[20,-12]])rtree(b,x,z,pick(['#5fae4e','#8cc63f','#ffb52f','#ff8f4a']),1.05);for(let i=0;i<7;i++)rtree(b,-36+i*12,13+rr(0,4),pick(['#5fae4e','#8cc63f','#ffb52f']),1.1);
 b.at(0,0,0);for(let i=0;i<7;i++)hill(b,-70+i*24,-60,24,rr(12,18),pick(['#7cc65a','#9ad65f','#b8de62']));for(let i=0;i<7;i++){b.at(-42+i*14,0,18.5);b.box(0,0,3,11,rr(6,10),6,PC[i%6]);for(let k=0;k<3;k++)b.box(-3.4+k*3.4,2.4,-.05,1.8,2.0,.1,'#cfeeff',{k:'b'})}
 g.add(b.build());const s=sign('COLLEGE',5.6,1.05,'#3f6fd0','#ffffff',{e:.35});s.position.set(0,4.66,-7.22);g.add(s);return g}
