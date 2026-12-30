// quartier de maisons au soleil couchant : allée du garage, perron, voiture familiale, chien, cratères
import * as T from 'three';import {B,R,rr,pick,sign,seed,mk,G as Gp} from './lib.js';import {lamp} from './city.js';import {rtree} from './school.js';
const WH='#fff8ec',LV=['#5fae4e','#74bd4f','#8cc63f','#f0a03a','#ef7f3a'],FL=['#ff6f91','#ffd257','#ff8a4c','#ffffff','#b678e0'];
export const PATH='#f1dcc0';
const wn=(b,X,Y,W,H,dc,fl=1)=>{b.box(X,Y-.12,.06,W+.34,H+.24,.12,WH);b.box(X,Y,.1,W,H,.12,'#ffe0a0',{k:'a'});b.box(X,Y,.14,.08,H,.1,WH);b.box(X,Y+H/2-.04,.14,W,.08,.1,WH);for(const s of[-1,1])b.box(X+s*(W/2+.4),Y-.06,.08,.42,H+.12,.1,dc);if(fl){b.box(X,Y-.5,.28,W+.3,.36,.44,'#8a5535');for(let i=0;i<W*3.4;i++){const p=X-W/2+.1+i*.3;b.sph(p,Y-.08,.3+rr(-.08,.12),.15,'#4d8a45');b.sph(p+rr(-.05,.05),Y+.04,.36+rr(-.08,.12),.12,pick(FL))}}};
// maison à pignon, façade vers +z
export function house(b,x,z,ry,col,rc,dc,o={}){b.at(x,0,z,ry);const w=o.w||9,h=o.h||6,d=7,y0=o.y0||0,dk=new T.Color(col).multiplyScalar(.87).getStyle();
 b.box(0,0,-d/2,w,h,d,col);for(let y=.5;y<h;y+=.4)b.box(0,y,.01,w,.05,.06,dk);for(const s of[-1,1])b.box(s*w/2,0,.03,.3,h,.24,WH);b.box(0,0,.05,w+.1,.45,.2,'#b9a8a8');
 const H=3,n=10;for(let i=0;i<n;i++)b.box(0,h+i*H/n,-d/2,w*(1-(i+.2)/n),H/n+.02,d-.1,i%2?col:dk);
 const L=Math.hypot(w/2+.6,H+.4),a=Math.atan2(H+.4,w/2+.6);for(const s of[-1,1]){b.geo(new T.BoxGeometry(L,.3,d+1.2),s*(w/4+.1),h+H/2+.05,-d/2,rc,'m',0,0,-s*a);b.geo(new T.BoxGeometry(L,.3,.16),s*(w/4+.1),h+H/2,.56,WH,'m',0,0,-s*a);for(let i=1;i<7;i++){const u=i/7;b.geo(new T.BoxGeometry(.1,.06,d+1.22),s*(w/2+.6)*u,h+H+.42-(H+.4)*u,-d/2,new T.Color(rc).multiplyScalar(.82).getStyle(),'m',0,0,-s*a)}}
 b.box(w*.28,h+1.4,-3.8,1,2.8,1,'#b5533c');b.box(w*.28,h+4.2,-3.8,1.25,.25,1.25,WH);
 b.cyl(0,h+1.0,.0,.62,.62,.16,WH,{rx:Math.PI/2,n:24});b.cyl(0,h+1.0,.06,.48,.48,.16,'#ffe0a0',{rx:Math.PI/2,n:24,k:'a'});
 const dx=o.porch?0:-w*.2;b.box(dx,y0,.06,1.95,3.0,.12,WH);b.box(dx,y0,.1,1.5,2.8,.14,dc);for(const q of[.35,1.55])for(const s of[-1,1])b.box(dx+s*.34,y0+q,.18,.48,.9,.05,new T.Color(dc).multiplyScalar(1.2).getStyle());b.sph(dx+.58,y0+1.4,.24,.09,'#ffd257');
 if(o.porch){wn(b,-w*.33,y0+1.2,1.7,1.7,dc);wn(b,w*.33,y0+1.2,1.7,1.7,dc);for(const q of[-1,0,1])wn(b,q*w*.32,h-1.75,1.25,1.2,dc,0);
  for(const q of[-w/2+.2,-1.75,1.75,w/2-.2]){b.box(q,y0,2.4,.28,2.95,.28,WH);b.box(q,y0+2.75,2.4,.44,.2,.44,WH)}b.box(0,y0+2.95,1.35,w+.6,.28,3.0,WH);b.box(0,y0+3.2,1.35,w+.9,.24,3.3,rc);
  for(const s of[-1,1]){const c=s*(1.75+(w/2-.2-1.75)/2),W2=w/2-1.95;b.box(c,y0+.95,2.4,W2,.12,.14,WH);b.box(c,y0+.18,2.4,W2,.1,.12,WH);for(let i=0;i<W2/.32;i++)b.box(c-W2/2+.16+i*.32,y0+.2,2.4,.09,.8,.09,WH)}
  for(const s of[-1,1]){b.box(s*1.35,y0+2.0,.22,.26,.44,.26,'#fff1cc',{k:'l',r:.06});b.cyl(s*1.45,y0,.75,.26,.2,.45,'#c9683c');b.sph(s*1.45,y0+.72,.75,.38,'#4d9a52');for(let i=0;i<6;i++)b.sph(s*1.45+rr(-.28,.28),y0+.8+rr(-.1,.25),.95+rr(-.1,.12),.1,pick(FL))}
  b.box(0,y0,.75,1.6,.06,.8,'#e8584f');
  b.box(3.3,y0+.5,1.3,1.6,.12,.7,'#3f8fa8',{r:.04});b.box(3.3,y0+.6,.95,1.6,.8,.12,'#3f8fa8',{r:.04});for(const s of[-1,1])b.box(3.3+s*.7,y0,1.3,.12,.5,.6,'#2f6f88')}
 else{b.box(dx,0,.8,2.4,.24,1.5,'#d9c6b4');b.box(dx,3.05,.55,2.5,.2,1.2,rc);wn(b,w*.24,1.3,1.9,1.6,dc);for(const s of[-1,1])wn(b,s*w*.24,3.95,1.3,1.35,dc,0)}
}
const bush=(b,x,z,s=1)=>{b.at(x,0,z);for(let i=0;i<5;i++)b.sph(rr(-.6,.6)*s,.36*s,rr(-.3,.3)*s,rr(.4,.65)*s,pick(LV.slice(0,3)));for(let i=0;i<7;i++)b.sph(rr(-.8,.8)*s,rr(.4,.9)*s,.45*s+rr(0,.2),.1,pick(FL))};
const pal=[['#ffd27a','#c9604a','#2f8f9a'],['#ff9f9a','#7a5a9a','#3f74c9'],['#a8dcb0','#c2703f','#e0584f'],['#ffb27a','#3f7f8f','#7a4ab0'],['#c9b4f4','#4f6fa8','#ffb02f'],['#8fd4e8','#b5503f','#ff8f3a']];
export const Y0=.84,CARZ=15.4;
export function makeStreet2(){seed(15);const g=new T.Group(),b=new B();b.at(0,0,0);
 b.box(0,-.3,-4,150,.3,33,'#7cc458');b.box(0,-.3,42,150,.3,36,'#7cc458');b.box(0,-.35,19,150,.3,10.6,'#7a7f92');
 for(const z of[13.0,24.9]){b.box(0,-.2,z,150,.26,1.9,'#e9dccb');for(let x=-60;x<60;x+=1.9)b.box(x,.06,z,.05,.012,1.9,'#c9b8a6')}for(const z of[14.05,23.85])b.box(0,-.2,z,150,.27,.24,'#f8f1e6');for(let i=-18;i<18;i++)b.box(i*3.6,-.05,19.4,1.8,.02,.17,'#ffe07a');
 for(let i=0;i<46;i++)b.box(rr(-30,30),-.05,rr(15,23.6),rr(.3,1.2),.012,rr(.2,.8),pick(['#70758a','#848a9c']));
 // allée
 b.box(0,-.2,7.9,2.9,.25,9.4,'#d9bf9f');for(let r=0;r<8;r++)for(let c=0;c<2;c++)b.box(-.71+c*1.42,-.1,3.95+r*1.16,1.34,.16,1.08,(r+c)%2?PATH:'#f8e6cd',{r:.03});
 for(const s of[-1,1])for(let i=0;i<13;i++){b.sph(s*1.85,.1,4.4+i*.64,.2,'#4d9a45');if(i%2)b.sph(s*1.85+rr(-.08,.08),.3,4.4+i*.64,.13,pick(FL))}
 const hb=new B();house(hb,0,0,0,'#6fc0dc','#b5483f','#ffb02f',{w:11,h:6.8,porch:1,y0:Y0});b.at(0,0,0);{const w=11,y0=Y0;b.box(0,0,1.35,w+.2,y0,2.6,'#c98a55');for(let i=0;i<Math.floor(w/.5);i++)b.box(-w/2+.3+i*.5,y0,1.35,.46,.04,2.6,i%2?'#d9985f':'#cf8f58');b.box(0,y0-.2,2.62,w+.24,.2,.1,WH);}b.box(0,Y0,.75,1.6,.06,.8,'#e8584f');g.home=hb.build();g.add(g.home);
 house(b,-13.4,-.6,0,...pal[0]);house(b,13.4,-.6,0,...pal[1]);house(b,-25,-1,0,...pal[2]);house(b,25,-1,0,...pal[4]);
 [-32,-21,-10.4,.2,10.8,21.4,32].forEach((x,i)=>house(b,x,31.5+(i%2),Math.PI,...pal[(i*5+3)%6],{w:8.6,h:rr(5.4,6.6)}));
 for(const[x,z,s,c]of[[-7.4,5.4,1.15,0],[7.6,6.6,1.2,3],[-19,3.5,1.3,1],[19,4,1.25,4],[-12.6,9.5,1,2],[13,10,1.05,0],[-5.4,28,1.1,4],[5.6,28,1.15,1],[-15.6,28,1.2,0],[16.2,28,1.1,3],[27,28,1.2,2],[-27,28,1.2,3],[-8,-10,1.9,1],[8,-10,2,0],[-18,-10,2,4],[18,-10,1.9,2],[0,-13,2.1,3]])rtree(b,x,z,LV[c],s);
 for(const[x,z,s]of[[-3.4,3.5,.9],[3.4,3.5,.9],[-5.1,3.4,.8],[5.1,3.4,.8],[-9.3,1,1],[9.3,1,1],[-3,27.2,1],[3.2,27.4,1],[8.2,27.6,.9],[-8,27.4,.9]])bush(b,x,z,s);
 // barrières blanches
 const fen=(x0,x1,z)=>{b.at(0,0,0);for(let x=x0;x<=x1;x+=.52){b.box(x,0,z,.26,.95,.1,WH);b.cyl(x,.95,z,.02,.17,.16,WH,{n:4,ry:Math.PI/4})}for(const y of[.28,.64])b.box((x0+x1)/2,y,z,x1-x0,.12,.07,WH)};fen(-24,-2.4,11.7);fen(2.5,24,11.7);fen(-30,-1.6,26.2);fen(1.6,30,26.2);
 for(const x of[-11,9.5,24,-25])lamp(b,x,13.2);for(const x of[-5,14])lamp(b,x,24.6);
 // boîte aux lettres, ballon, vélo, tuyau d'arrosage
 b.at(2.35,0,11.0);b.box(0,0,0,.16,1.2,.16,'#8a5535');b.box(0,1.2,0,.5,.44,.8,'#e8443c',{r:.1});b.box(.28,1.45,-.1,.05,.34,.08,'#ffd23c');
 b.at(-3.5,0,8.4);b.sph(0,.38,0,.38,'#ffffff');for(let i=0;i<9;i++){const a=i*2.4,y=Math.cos(i*.9);b.sph(Math.cos(a)*.3*Math.sqrt(1-y*y),.38+y*.3,Math.sin(a)*.3*Math.sqrt(1-y*y),.1,'#2a2e3c')}
 b.at(3.8,0,8.2,.7);for(const s of[-1,1])b.geo(new T.TorusGeometry(.38,.06,8,22),s*.55,.42,0,'#2a2e3c','m');b.box(0,.62,0,1.0,.09,.09,'#ff4f8a');b.box(-.3,.6,0,.09,.45,.09,'#ff4f8a');b.box(-.3,1.02,0,.36,.09,.2,'#2a2e3c',{r:.03});b.box(.42,.5,0,.09,.62,.09,'#ff4f8a');b.box(.42,1.1,0,.09,.07,.6,'#2a2e3c');
 b.at(0,0,0);for(let i=0;i<150;i++){const x=rr(-22,22),z=rr(3.6,11);if(Math.abs(x)>2.4)b.box(x,-.02,z,rr(.05,.09),rr(.12,.24),.05,pick(['#69b04a','#94d468']))}for(let i=0;i<60;i++){const x=rr(-16,16),z=rr(4,11);if(Math.abs(x)>2.4)b.sph(x,.12,z,.07,pick(FL))}
 for(const[x,z,r,c]of[[-46,-60,24,'#8cc97a'],[0,-74,30,'#79b86a'],[46,-62,26,'#8cc47c'],[-52,82,26,'#8cc97a'],[0,96,32,'#79b86a'],[54,86,28,'#8cc47c']]){const q=new T.SphereGeometry(r,28,14);q.scale(1.6,.5,1);b.geo(q,x,-2,z,c)}
 g.add(b.build());return g}
// marches du perron, qui cassent
export function makeSteps(){const g=new T.Group(),S=[];for(let i=0;i<3;i++)S.push([-1,1].map(s=>{const p=Gp(g,s*1.55,0,2.9+(2-i)*.42);mk(p,1.54,.2,.44,'#e9b27a',-s*.775,(i+1)*.21-.02,0,.03);mk(p,1.5,.2*(i)+.01,.36,'#b8743f',-s*.775,(i)*.1,0,.01);return p}));
 g.brk=(i,k)=>S[i].forEach((p,j)=>{p.rotation.z=(j?1:-1)*-.34*k*-1;p.position.y=0});for(const s of[-1,1])mk(g,.14,.75,1.5,'#ffffff',s*1.62,.36,3.3,.03);return g}
// voiture familiale, longueur selon x, portière ouverte côté -z
export function makeCar(){const g=new T.Group(),q=Gp(g),b=new B(),c='#ff7a3c';b.at(0,0,0);
 b.box(0,.42,0,5.6,.95,2.3,c,{r:.2});b.box(.35,1.25,0,3.9,.95,2.05,c,{r:.2});b.box(.35,1.4,0,3.5,.62,2.1,'#3d5a70');b.box(.35,1.4,0,3.94,.6,1.75,'#3d5a70');for(const x of[-.5,.95])b.box(x,1.3,0,.16,.85,2.12,c);b.box(.35,2.18,0,3.3,.12,1.8,'#fff3dc',{r:.05});for(const s of[-1,1])b.box(.35,2.3,s*.7,3.0,.08,.09,'#d9dbe0');
 for(const x of[-2.85,2.85])b.box(x,.5,0,.12,.24,2.2,'#e6e8ec');for(const s of[-1,1]){b.sph(-2.75,.98,s*.8,.2,'#fff3c8',{k:'l'});b.box(2.78,.85,s*.85,.08,.3,.36,'#e8302e',{k:'m'});b.box(0,.78,s*1.16,5.3,.1,.04,'#fff3dc')}
 b.box(.22,.62,-1.13,1.25,1.5,.12,'#2b2430');b.box(.22,.85,-1.17,1.1,.35,.06,'#7a5a4a');
 b.box(1.6,2.38,0,1.0,.5,1.1,'#3f8fd8',{r:.08});b.box(.4,2.38,.1,1.1,.4,1.2,'#ffd23c',{r:.08});
 q.add(b.build());const d=Gp(q,-.45,.6,-1.15);mk(d,1.25,.8,.12,c,.62,.32,0,.05);mk(d,1.1,.62,.1,'#9fd0e6',.62,1.05,0,.05);mk(d,.26,.08,.06,'#e6e8ec',1.0,.5,-.08,.02);g.door=k=>{d.rotation.y=k*1.9};
 for(const x of[-1.75,1.75])for(const s of[-1,1]){const w=new T.Mesh(new T.CylinderGeometry(.5,.5,.32,22),new T.MeshStandardMaterial({color:'#24242c',roughness:.8}));w.rotation.x=Math.PI/2;w.position.set(x,.45,s*1.0);w.castShadow=true;g.add(w);const h=new T.Mesh(new T.CylinderGeometry(.27,.27,.36,16),new T.MeshStandardMaterial({color:'#e6e8ec',roughness:.4}));h.rotation.x=Math.PI/2;h.position.copy(w.position);g.add(h)}
 g.q=q;return g}
// dalles soulevées autour d'un trou
export function makeCrater(n=1){seed(20+n);const g=new T.Group();const d=new T.Mesh(new T.CircleGeometry(.62,24),new T.MeshStandardMaterial({color:'#6b4632',roughness:1}));d.rotation.x=-Math.PI/2;d.position.y=.075;g.add(d);const P=[];for(let i=0;i<11;i++){const a=i/11*Math.PI*2+rr(-.1,.1),p=Gp(g);p.rotation.y=-a;const m=mk(p,rr(.34,.5),.13,rr(.34,.46),i%3?PATH:'#e2c7a5',.72,.1,0,.02);m.rotation.z=rr(.35,.75);P.push(m);if(i%2){const e=mk(p,.2,.13,.2,'#8a5a3c',.98,.1,.1,.04);e.rotation.y=i}}
 g.set=(x,z,k,s=1)=>{g.visible=k>0;g.position.set(x,0,z);g.scale.set(s*(.5+.5*k),s*k,s*(.5+.5*k))};return g}
export function makeDog(){const g=new T.Group(),bo=Gp(g,0,.5,0),c='#f3b45a',w='#fff6ea';mk(bo,.5,.46,.95,c,0,.1,0,.12);mk(bo,.4,.3,.3,w,0,.04,.42,.1);mk(bo,.54,.1,.2,'#e8344c',0,.24,.44,.04);const L=[[-.16,.32],[.16,.32],[-.16,-.32],[.16,-.32]].map(([x,z])=>{const l=Gp(bo,x,-.05,z);mk(l,.17,.42,.19,c,0,-.18,0,.05);mk(l,.19,.12,.24,w,0,-.38,.03,.04);return l});
 const h=Gp(bo,0,.42,.5);mk(h,.56,.5,.48,c,0,.12,0,.12);mk(h,.32,.24,.26,w,0,.02,.3,.08);mk(h,.14,.1,.08,'#2a1c1c',0,.12,.44,.03);for(const s of[-1,1]){mk(h,.16,.36,.2,'#c97a32',s*.32,.14,-.02,.06).rotation.z=s*.18;const e=new T.Mesh(new T.SphereGeometry(.06,12,10),new T.MeshStandardMaterial({color:'#1b1518',roughness:.2}));e.position.set(s*.14,.22,.24);h.add(e)}
 const tg=mk(h,.14,.05,.32,'#ff6f86',0,-.09,.46,.02),ta=Gp(bo,0,.26,-.46);mk(ta,.12,.42,.12,c,0,.18,0,.05);
 g.pose=(o={})=>{g.visible=true;g.position.set(o.x||0,o.y||0,o.z||0);g.rotation.set(0,o.ry||0,0);g.scale.setScalar(o.s||1);bo.rotation.x=-(o.up||0);const s=o.run!=null?Math.sin(o.run)*.8:0;L[0].rotation.x=s-(o.up||0)*.6;L[1].rotation.x=-s-(o.up||0)*.6;L[2].rotation.x=-s+(o.up||0);L[3].rotation.x=s+(o.up||0);h.rotation.set(o.hx||0,o.hy||0,o.hz||0);tg.visible=o.tg!==0;tg.scale.z=.6+.8*(o.tg||.4);tg.rotation.x=o.tr||.3;ta.rotation.set(-.5,0,Math.sin((o.t||0)*18)*.6)};return g}
export function makeCone(){const g=new T.Group(),b=new B();b.at(0,0,0);b.box(0,0,0,.62,.08,.62,'#ff7a2c',{r:.02});b.cyl(0,.08,0,.07,.25,.8,'#ff7a2c');b.cyl(0,.34,0,.155,.2,.2,'#ffffff');g.add(b.build());return g}
