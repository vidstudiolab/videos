// Décor : restaurant du soir (salle, cuisine ouverte, scène et affiche, porte vitrée) et sa façade vue de la rue.
import * as T from 'three';import {B,R,rr,pick,sign,seed,tex,F,mk,G as Gp} from './lib.js';import * as K from './city.js';
export const H=7.2,ZB=-6;
const smat=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.5,...o});
export const check=(a='#e8443c',b='#fff6e6')=>tex(256,256,(x,w)=>{for(let i=0;i<8;i++)for(let k=0;k<8;k++){x.fillStyle=(i+k)%2?a:b;x.fillRect(i*32,k*32,32,32)}});
export function makeTable(col='#e8443c',o={}){const g=new T.Group(),m=new T.MeshStandardMaterial({map:check(col),roughness:.8});const top=new T.Mesh(new T.BoxGeometry(1.6,.07,1.4),m);top.position.y=1.2;const sk=new T.Mesh(new T.BoxGeometry(1.62,.34,1.42),m);sk.position.y=1.03;for(const q of[top,sk]){q.castShadow=q.receiveShadow=true;g.add(q)}mk(g,.2,.9,.2,'#5a3320',0,.45,0,.04);mk(g,.9,.1,.9,'#5a3320',0,.05,0,.04);
 const c=g.cand=Gp(g,0,1.24,-.35);mk(c,.16,.22,.16,'#fff6e0',0,.11,0,.05);const f=new T.Mesh(new T.SphereGeometry(.055,10,10),new T.MeshBasicMaterial({color:'#ffc23c',toneMapped:false}));f.scale.y=1.8;f.position.y=.32;c.add(f);g.flame=f;
 if(o.plates!==false)for(const s of[-1,1])g.add(plate(s*.45,1.25,.1,s>0?'pasta':'pizza'));return g}
export function plate(x,y,z,k){const g=new T.Group();g.position.set(x,y,z);const p=new T.Mesh(new T.CylinderGeometry(.3,.2,.05,24),smat('#ffffff',{roughness:.25}));p.castShadow=true;g.add(p);
 if(k==='pasta')g.add(pasta(1));if(k==='pizza'){const q=new T.Mesh(new T.CylinderGeometry(.24,.24,.05,20),smat('#f2b14a'));q.position.y=.05;g.add(q);for(let i=0;i<5;i++){const s=new T.Mesh(new T.CylinderGeometry(.045,.045,.03,10),smat('#c8342e'));s.position.set(Math.cos(i*1.26)*.13,.085,Math.sin(i*1.26)*.13);g.add(s)}}
 if(k==='cake'){mk(g,.26,.2,.26,'#ff9ab8',0,.12,0,.04);mk(g,.28,.06,.28,'#fff6ee',0,.24,0,.03);const s=new T.Mesh(new T.SphereGeometry(.06,10,8),smat('#e0322e'));s.position.y=.32;g.add(s)}return g}
export function pasta(s=1){seed(41);const g=new T.Group(),m=smat('#ffd36a');for(let i=0;i<12;i++){const t=new T.Mesh(new T.TorusGeometry(rr(.09,.2),.026,8,18),m);t.position.set(rr(-.05,.05),.05+i*.011,rr(-.05,.05));t.rotation.set(Math.PI/2+rr(-.35,.35),rr(-.35,.35),0);t.castShadow=true;g.add(t)}const r=new T.Mesh(new T.SphereGeometry(.13,14,10),smat('#d8382a'));r.scale.y=.5;r.position.y=.19;g.add(r);for(const[x,z]of[[-.09,.03],[.08,.06],[0,-.08]]){const b=new T.Mesh(new T.SphereGeometry(.066,12,10),smat('#7a3a22'));b.position.set(x,.25,z);b.castShadow=true;g.add(b)}g.scale.setScalar(s);return g}
export function makeChair(c='#2f8f83'){const g=new T.Group();mk(g,.92,.12,.86,c,0,.54,0,.05);for(const x of[-.38,.38]){for(const z of[-.36,.36])mk(g,.1,.5,.1,'#7a4a2c',x,.25,z,.03);mk(g,.1,1.0,.1,'#7a4a2c',x,1.05,-.38,.03)}mk(g,.86,.46,.1,c,0,1.32,-.38,.05);return g}
export const poster=()=>{const t=tex(640,860,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#5a2fc0');g.addColorStop(1,'#ff4f8a');x.fillStyle=g;x.fillRect(0,0,w,h);x.save();x.translate(w/2,h*.5);for(let i=0;i<16;i++){x.rotate(Math.PI/8);x.fillStyle='rgba(255,220,90,.28)';x.beginPath();x.moveTo(0,0);x.lineTo(-60,-700);x.lineTo(60,-700);x.fill()}x.restore();
 const X=w/2,Y=h*.5;x.fillStyle='#ffc83c';x.beginPath();x.roundRect(X-125,Y+95,250,150,30);x.fill();x.fillStyle='#3a1f18';for(const[a,b,r]of[[-100,-70,58],[-50,-118,62],[20,-128,64],[85,-90,60],[-122,-10,46],[122,-20,46],[-118,45,40],[118,45,40]]){x.beginPath();x.arc(X+a,Y+b,r,0,7);x.fill()}x.fillStyle='#8a5536';x.beginPath();x.roundRect(X-100,Y-80,200,185,24);x.fill();
 x.strokeStyle='#1b1518';x.lineWidth=9;x.lineCap='round';for(const s of[-1,1]){x.beginPath();x.arc(X+s*42,Y+10,17,Math.PI+.3,-.3);x.stroke()}x.fillStyle='#1b1518';x.beginPath();x.moveTo(X-36,Y+45);x.quadraticCurveTo(X,Y+100,X+36,Y+45);x.fill();
 x.fillStyle='#22222c';x.beginPath();x.roundRect(X+70,Y+92,34,120,12);x.fill();x.fillStyle='#d8dce4';x.beginPath();x.arc(X+87,Y+82,30,0,7);x.fill();
 x.textAlign='center';x.lineJoin='round';const tx=(s,y,z,f)=>{x.font=`${z}px ${F}`;x.lineWidth=z*.2;x.strokeStyle='#1c1030';x.strokeText(s,X,y);x.fillStyle=f;x.fillText(s,X,y)};tx('LIVE TONIGHT',92,74,'#ffffff');tx('AVA',h-120,190,'#ffe14a');tx('SONGS BY AVA',h-38,62,'#ffffff')});
 const g=new T.Group();mk(g,3.5,4.6,.12,'#ffd257',0,0,0,.05);const m=new T.Mesh(new T.PlaneGeometry(3.24,4.35),new T.MeshStandardMaterial({map:t,roughness:.6,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.3}));m.position.z=.07;g.add(m);return g};
const WN=(b,x,y,z,w,h,lit)=>{b.box(x,y-.1,z,w+.25,h+.2,.1,'#fff1d8');b.box(x,y,z+.05,w,h,.1,lit?'#ffe2a0':'#6f93b8',{k:lit?'a':'b'})};
export function makeRoom(){seed(33);const G=new T.Group(),s=new B(),b=new B(),W='#f4b545',W2='#eaa335',WD='#8f3f2c',CR='#fff0d2',GR='#1f7a6c';
 for(let i=0;i<14;i++)for(let k=0;k<26;k++)s.box(-6.5+i,-.2,-5.5+k,.985,.2,.985,(i+k)%2?'#fdf0d8':'#3c9c92');s.box(0,-.27,4,14.4,.1,21,'#d8c8a8');
 const seg=(x0,x1,y0,y1)=>s.box((x0+x1)/2,y0,ZB-.2,x1-x0,y1-y0,.4,W);
 for(const[a,c]of[[-7,-5.8],[-2,-.9],[2.1,3.45],[5.35,7]])seg(a,c,0,H);seg(-5.8,-2,0,1.2);seg(-5.8,-2,4.7,H);seg(-.9,2.1,0,1.5);seg(-.9,2.1,3.7,H);seg(3.45,5.35,3.95,H);
 for(const e of[-1,1])s.box(e*7.2,0,6,.4,H,24.4,W);
 // lambris et corniche
 for(const[a,c]of[[-7,3.4],[5.4,7]]){s.box((a+c)/2,0,ZB+.04,c-a,1.15,.12,WD);s.box((a+c)/2,1.13,ZB+.08,c-a,.12,.22,CR)}for(const e of[-1,1]){s.box(e*6.96,0,3,.12,1.15,18,WD);s.box(e*6.9,1.13,3,.22,.12,18,CR)}for(let x=-6.7;x<3.3;x+=.62)s.box(x,.12,ZB+.12,.42,.86,.05,'#a9503a');
 s.box(0,H-.4,ZB+.12,14,.4,.36,CR);for(let i=0;i<13;i++)s.box(-6.6+i*1.1,4.95,ZB+.01,.1,1.8,.04,W2);
 s.box(0,H,6,14.4,.3,24.4,'#ffe7bd');for(let k=0;k<9;k++)s.box(0,H-.34,ZB+1.4+k*2.6,14,.34,.36,'#9a5a34');
 // briques apparentes
 for(const[x0,x1]of[[-1.95,-.95],[2.15,3.2]])for(let y=1.3;y<4.9;y+=.24)for(let x=x0+.2;x<x1;x+=.46)if(R()<.75)s.box(x+(Math.round(y/.24)%2)*.14,y,ZB+.02,.4,.18,.05,pick(['#d9694a','#c8553d','#e07f58']));
 // fenêtre
 for(const x of[-5.8,-3.9,-2])b.box(x,1.2,ZB,.14,3.5,.3,GR);for(const y of[1.12,3.4,4.62])b.box(-3.9,y,ZB,3.94,.14,.34,GR);b.box(-3.9,1.05,ZB+.3,4.1,.12,.5,CR);for(let i=0;i<8;i++){b.box(-5.55+i*.47,1.17,ZB+.36,.34,.26,.28,'#c8693d',{r:.04});b.sph(-5.55+i*.47,1.56,ZB+.36,.2,pick(['#ff6f91','#ffd257','#56b04e','#ff8a4c','#56b04e']))}
 for(let i=0;i<9;i++)b.box(-5.75+i*.46,4.35,ZB+.42,.46,.5,.06,i%2?'#ffffff':'#e8443c');
 // passe-plat et cuisine
 b.box(.6,1.38,ZB+.2,3.3,.14,.9,'#d8dce4');for(const x of[-.95,2.15])b.box(x,1.5,ZB+.03,.16,2.3,.46,CR);b.box(.6,3.65,ZB+.03,3.3,.2,.5,CR);
 s.box(.6,0,-9.4,4.2,5,.2,'#d6f0ec');for(const e of[-1.3,2.5])s.box(e,0,-7.9,.2,5,3,'#c4e6e0');s.box(.6,4.6,-7.9,4,.1,3,'#ffffff',{k:'l'});for(let x=-1.1;x<2.5;x+=.5)for(let y=1.6;y<4.5;y+=.5)s.box(x+.12,y,-9.28,.46,.46,.03,'#ffffff');b.box(.6,2.9,-9.1,3,.08,.5,'#a8683c');['#e8443c','#ffd257','#3f86c9','#56b04e','#ff8a4c','#b678e0'].forEach((c,i)=>b.cyl(-.6+i*.48,2.98,-9.1,.14,.14,.4,c));b.box(1.6,0,-8.7,1.2,1.75,.8,'#5a6470');for(const x of[1.3,1.85])b.cyl(x,1.78,-8.6,.22,.2,.3,'#e8443c');
 // porte
 b.box(3.4,0,ZB+.02,.18,4.05,.5,CR);b.box(5.4,0,ZB+.02,.18,4.05,.5,CR);b.box(4.4,3.9,ZB+.02,2.2,.2,.5,CR);
 // extérieur
 s.box(0,-.3,-12,60,.28,11,'#8a8fa4');s.box(0,-.2,-7.6,60,.22,2.6,'#e4d6c4');const CB=['#e8705a','#5fa8c8','#f0b84a','#8f7ad0','#5fb58a','#e88aa0','#f2935a'];for(let i=0;i<9;i++){const x=-15+i*3.9,c=CB[i%7],h=rr(7,12);s.box(x,0,-19,3.8,h,3,c);for(let y=3.2;y<h-1;y+=1.9)for(const k of[-1,0,1])WN(s,x+k*1.15,y,-17.45,.68,1.1,R()<.7);s.box(x,.3,-17.4,3.0,1.9,.1,'#ffe2a0',{k:'a'});for(let k=0;k<7;k++)s.box(x-1.5+k*.5,2.2,-17,.5,.14,.9,k%2?'#ffffff':c,{rx:.4})}
 for(const x of[-5.4,-1.6,6.6])K.tree(b,x,-8.4,'#6fbf55',.95);for(const x of[-3.4,3.0])K.lamp(b,x,-8.7);b.at(0,0,0);
 // scène et rideaux
 b.box(-6.15,0,0,1.75,.4,6,'#a8623a');b.box(-5.28,0,0,.08,.4,6,'#ffd257');for(let z=-3.6;z<=3.7;z+=.36)if(Math.abs(z)>1.95)b.cyl(-6.75,.4,z,.2,.2,5.6,Math.round(z/.36)%2?'#c8283c':'#a81f34');b.box(-6.75,5.8,0,.5,.6,7.8,'#c8283c');for(let i=0;i<10;i++)b.sph(-6.45,5.75,-3.6+i*.8,.2,'#ffd257');
 for(let i=0;i<7;i++)b.sph(-5.2,.33,-2.7+i*.9,.09,'#fff1c0',{k:'l'});b.cyl(-6.0,.4,2.3,.04,.04,1.7,'#2a2a34');b.cyl(-6.0,.4,2.3,.3,.3,.06,'#2a2a34');b.sph(-6.0,2.2,2.3,.14,'#d8dce4');b.at(-6.2,.45,-2.35,1.3);b.box(0,0,0,.7,.6,.18,'#e8893c',{r:.14});b.box(0,.5,0,.52,.45,.17,'#e8893c',{r:.12});b.cyl(0,.35,.09,.13,.13,.03,'#3a2018',{rx:Math.PI/2});b.box(0,.9,0,.12,1.0,.09,'#5a3320');b.box(0,1.85,0,.2,.26,.09,'#3a2018');b.at(0,0,0);
 // mur droit : étagères, bouteilles, plantes
 for(let k=0;k<3;k++){b.box(6.7,2.1+k*1.15,-1.2,.55,.1,5,'#8a4a2c');for(let i=0;i<13;i++)b.cyl(6.7,2.2+k*1.15,-3.5+i*.38,.1,.12,rr(.4,.68),pick(['#3f8a5a','#c8342e','#ffd257','#5f8fd0','#ff8a4c']))}
 for(const[x,z]of[[6.2,-5.2],[-6.2,-5.1],[6.2,4.4],[-2.0,-5.4]]){b.cyl(x,0,z,.36,.28,.7,'#e8693d');for(let i=0;i<9;i++)b.box(x+Math.cos(i*.7)*.28,.7,z+Math.sin(i*.7)*.28,.2,rr(.8,1.5),.08,pick(['#3f9a4e','#56b04e','#2f8048']),{rz:-Math.cos(i*.7)*.35,rx:Math.sin(i*.7)*.35,r:.03})}
 // cadres
 for(const[x,y,c]of[[-1.45,5.4,'#5fa8c8'],[2.75,5.3,'#e88aa0']]){b.box(x,y,ZB+.06,.85,1.0,.08,'#fff6e0');b.box(x,y+.1,ZB+.1,.65,.8,.06,c);b.sph(x,y+.45,ZB+.12,.2,'#ffd257')}
 G.add(s.build(false),b.build());
 // guirlande
 const l=new B();for(const[z,a]of[[-4.3,.0],[-1.4,.6],[2.2,.3]])for(let i=0;i<=22;i++){const x=-6.8+i*.62,y=6.35-Math.abs(Math.sin(i*Math.PI/7.4+a))*.55;l.sph(x,y,z,.085,'#fff0b8',{k:'l'});}G.add(G.str=l.build(false));
 const m=sign('KITCHEN',1.7,.42,'#1f7a6c','#fff6dc',{e:.25});m.position.set(.6,4.15,ZB+.05);G.add(m);const n=sign("LUCA'S",2.6,.85,'#c8283c','#fff6dc',{e:.3});n.position.set(.6,5.35,ZB+.05);G.add(n);
 const ps=poster();ps.position.set(-6.5,3.75,0);ps.rotation.y=Math.PI/2;G.add(ps);G.poster=ps;return G}
export function makeDoor(){const g=new T.Group();const c='#1f7a6c';mk(g,.22,3.85,.14,c,.11,1.93,0,.03);mk(g,.22,3.85,.14,c,1.66,1.93,0,.03);mk(g,1.76,.95,.14,c,.88,.5,0,.03);mk(g,1.76,.25,.14,c,.88,3.72,0,.03);const gl=new T.Mesh(new T.PlaneGeometry(1.4,2.7),new T.MeshStandardMaterial({color:'#cfeaff',transparent:true,opacity:.16,roughness:.1}));gl.position.set(.88,2.3,0);g.add(gl);mk(g,.1,.5,.2,'#ffd257',1.62,1.45,.1,.04);const s=sign('OPEN',.8,.36,'#fff6e0','#1f7a6c',{e:.2});s.position.set(.88,2.95,.05);g.add(s);return g}
export const lampG=()=>{const g=new T.Group();mk(g,.04,2.6,.04,'#3a2a24',0,-1.3,0,.01);const s=new T.Mesh(new T.CylinderGeometry(.14,.55,.42,24,1,true),smat('#e8443c',{side:T.DoubleSide}));s.position.y=-2.7;s.castShadow=true;g.add(s);const b=new T.Mesh(new T.SphereGeometry(.17,16,12),new T.MeshBasicMaterial({color:'#fff0b0',toneMapped:false}));b.position.y=-2.82;g.add(b);return g};
export function makeFront(){seed(8);const G=new T.Group(),b=new B(),BR='#c8553d',CR='#fff0d2',GR='#1f7a6c';
 b.box(0,-.25,6,70,.2,40,'#6f7488');b.box(0,-.1,2.6,70,.22,5.4,'#e4d6c4');for(let x=-20;x<20;x+=1.6)b.box(x,.12,2.6,.04,.014,5.3,'#c4b29c');for(let x=-20;x<20;x+=2.6)b.box(x,-.14,9.6,1.3,.02,.16,'#f3d34f');
 // façade : grande vitrine
 for(const[a,c]of[[-4.6,-3.5],[3.5,4.6]])b.box((a+c)/2,0,-.2,c-a,7.2,.5,BR);b.box(0,0,-.2,7,.75,.5,BR);b.box(0,5.75,-.2,7,1.45,.5,BR);for(let i=0;i<90;i++){const x=rr(-4.5,4.5),y=rr(.1,7);if(Math.abs(x)<3.7&&y>.6&&y<5.8)continue;b.box(x,y,.05,.42,.17,.05,pick(['#d9694a','#b8482f','#e07f58']))}
 for(const e of[-1,1]){b.box(e*3.5,.75,.05,.2,5,.3,GR);b.box(e*4.62,0,-3.5,.2,7.2,7,BR)}b.box(0,.68,.15,7.3,.16,.7,CR);b.box(0,5.62,.05,7.2,.18,.4,GR);b.box(0,0,-7,9.2,7.2,.2,BR);
 for(let i=0;i<9;i++){b.box(-3.2+i*.8,.84,.3,.6,.3,.34,'#c8693d',{r:.04});b.sph(-3.2+i*.8,1.28,.3,.24,pick(['#ff6f91','#ffd257','#56b04e','#ff8a4c','#56b04e']))}
 for(const x of[-10.5,10.8])K.tree(b,x,3.6,'#6fbf55',1);for(const x of[-5.6,5.8])K.lamp(b,x,4.6);b.at(0,0,0);
 const CB=['#5fa8c8','#f0b84a','#8f7ad0','#5fb58a','#e88aa0','#e8705a'];for(let i=0;i<12;i++){const x=-27+i*5,h=rr(15,30);b.box(x,0,-26-(i%3)*4,4.6,h,4,CB[i%6]);for(let y=6;y<h-1;y+=2)for(const k of[-1,0,1])WN(b,x+k*1.35,y,-23.9-(i%3)*4,.8,1.2,R()<.6)}
 G.add(b.build());const g=sign("LUCA'S RESTAURANT",6.4,1.0,'#1f7a6c','#fff6dc',{e:.3});g.position.set(0,6.5,.12);G.add(g);
 const n=new T.Group(),nb=new B();K.building(nb,n,-1,8.6,7.6,3,'#5f9fc0','balc',{shop:'BAKERY',c1:'#c96a3a'});K.building(nb,n,-1,-8.6,7.6,3,'#e0a848','fire',{shop:'BOOKS',c1:'#7a4fb0'});n.add(nb.build());n.rotation.y=-Math.PI/2;n.position.z=8;G.add(n);
 const rf=G.roof=new T.Group();mk(rf,9.7,.5,7.6,CR,0,.25,-3.5,.08);mk(rf,9.0,.5,7,'#e07f58',0,.7,-3.5,.08);for(let i=0;i<12;i++)mk(rf,.3,.3,.3,CR,-4.4+i*.8,-.1,.2,.05);mk(rf,.9,1.5,.9,BR,3,1.5,-3,.05);rf.position.set(0,7.2,0);G.add(rf);return G}
