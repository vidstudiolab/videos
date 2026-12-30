// Décor : mariage dans un jardin. Allée le long de z ; autel et arche vers z=-2.6, lac et collines vers -z, invités et manoir vers +z.
import * as T from 'three';import {B,R,rr,pick,sign,seed,mk,G as Gp,tex} from './lib.js';import * as K from './city.js';import {rtree} from './school.js';
const FL=['#ff6f91','#ffd257','#ffffff','#ff8a4c','#b678e0','#ff9fc4'],GR=['#4fa84a','#5fb856','#3f9a4c'],WH='#fffaf0';
const smat=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.5,...o});
export const bloom=(b,x,y,z,r,n,s=.17)=>{for(let i=0;i<n;i++){const a=rr(0,6.3),q=r*Math.sqrt(R());b.sph(x+Math.cos(a)*q,y+Math.sin(a)*q*.8,z+rr(-.12,.2),s*rr(.7,1.2),R()<.38?pick(GR):pick(FL))}};
const bush=(b,x,z,s,c)=>{b.at(0,0,0);for(let i=0;i<5;i++)b.sph(x+rr(-.6,.6)*s,.4*s,z+rr(-.4,.4)*s,rr(.45,.7)*s,c||pick(GR));for(let i=0;i<7;i++)b.sph(x+rr(-.8,.8)*s,rr(.4,.95)*s,z+rr(-.6,.6)*s,.12*s,pick(FL))};
export const SEAT=[];for(let r=0;r<4;r++)for(const s of[-1,1])for(let i=0;i<3;i++)SEAT.push([s*(2.15+i*1.3),4.1+r*1.9]);
export function makeGarden(){seed(29);const g=new T.Group(),b=new B(),s=new B();b.at(0,0,0);s.at(0,0,0);
 // pelouse tondue en bandes, allée, dalle de l'autel
 for(let i=0;i<34;i++)s.box(-51+i*3,-.3,14,3,.26,52,i%2?'#86cf5c':'#79c451');
 s.box(0,-.1,8.5,2.5,.12,18,'#f58aa6');for(const e of[-1,1])s.box(e*1.3,-.1,8.5,.12,.135,18,'#ffffff');
 for(let i=0;i<9;i++)for(let k=0;k<5;k++)s.box(-4.6+i*1.15,-.1,-3.6+k*1.05,1.12,.11,1.02,(i+k)%2?'#e6a878':'#efb98c');
 for(let i=0;i<190;i++)b.box(rr(-1.2,1.2),.022,rr(-.6,17),rr(.07,.14),.014,rr(.07,.14),pick(['#ffd0dc','#ffe6ec','#e8486b','#ffffff']),{ry:rr(0,3)});
 for(let i=0;i<150;i++){const x=rr(-26,26);if(Math.abs(x)<7.4)continue;const z=rr(-6,24);b.sph(x,.02,z,.09,pick(FL))}
 // chaises blanches
 for(const[x,z]of SEAT){b.box(x,.5,z,.96,.1,.86,'#ffffff',{r:.03});b.box(x,.6,z+.42,.96,.95,.09,'#ffffff',{r:.03});for(const a of[-1,1])for(const c of[-1,1])b.box(x+a*.42,0,z+c*.37,.08,.5,.08,'#f0e6d6');b.box(x,1.25,z+.48,.98,.14,.06,'#ff9fb8')}
 // bouquets au bout des rangs et ruban
 for(let r=0;r<5;r++)for(const e of[-1,1]){const z=2.6+r*1.9;b.cyl(e*1.45,0,z,.13,.17,.75,'#ffffff');bloom(b,e*1.45,.95,z,.24,16,.13)}
 // haies, buissons fleuris
 for(const e of[-1,1]){for(let i=0;i<9;i++)bush(b,e*8.6,-3.4+i*2.6,1.05);for(let i=0;i<4;i++)bush(b,e*(5.4+i*1.5),-4.4,.9)}
 for(const[x,z,h]of[[-11.5,-3,1.2],[11.5,-2,1.3],[-13,5,1.35],[13,7,1.2],[-12,14,1.3],[12.4,16,1.35],[-19,-1,1.5],[19,1,1.5],[-21,11,1.4],[21,13,1.5],[-15,22,1.5],[16,23,1.5]])rtree(b,x,z,pick(['#5fae4e','#74bd4f','#8cc63f','#ff9fc0','#ffb3cf']),h);
 // guirlandes lumineuses
 for(const e of[-1,1]){for(const z of[-3.8,3,9.8,16.6]){b.at(0,0,0);b.cyl(e*7.2,0,z,.08,.11,4.8,'#ffffff');b.sph(e*7.2,4.9,z,.16,'#ffd257')}for(let k=0;k<3;k++)for(let i=0;i<15;i++){const u=i/14,z=-3.8+k*6.8+u*6.8,y=4.75-Math.sin(u*Math.PI)*.8;b.box(e*7.2,y,z,.03,.03,.52,'#6a5a4a');b.sph(e*7.2,y-.14,z,.11,'#ffe9a8',{k:'l'})}}
 // tables rondes de réception
 for(const[x,z]of[[-10.6,9],[10.4,3.2],[10.6,11.6],[-10.4,1.8]]){b.at(0,0,0);b.cyl(x,0,z,1.0,1.15,1.0,'#ffffff',{n:22});b.cyl(x,1.0,z,1.05,1.05,.06,'#ffc9d8',{n:22});bloom(b,x,1.35,z,.26,14,.13);for(let i=0;i<4;i++)b.cyl(x+Math.cos(i*1.57)*.72,1.06,z+Math.sin(i*1.57)*.72,.07,.05,.26,'#ffe59a')}
 // gâteau de mariage
 b.at(0,0,0);b.cyl(-4.6,0,-2.2,1.0,1.1,.95,'#ffffff',{n:24});b.cyl(-4.6,.95,-2.2,1.03,1.03,.07,'#ff9fb8',{n:24});for(const[y,r,h]of[[1.02,.72,.5],[1.52,.54,.45],[1.97,.37,.4],[2.37,.22,.34]]){b.cyl(-4.6,y,-2.2,r,r,h,'#fff3f6',{n:26});b.cyl(-4.6,y,-2.2,r+.03,r+.03,.09,'#ff8fb0',{n:26});for(let i=0;i<9;i++)b.sph(-4.6+Math.cos(i*.7)*r,y+h,-2.2+Math.sin(i*.7)*r,.075,pick(FL))}
 // lac, ponton, cygnes
 s.box(0,-.42,-30,150,.2,46,'#48b4e6');for(let i=0;i<70;i++)s.box(rr(-34,34),-.215,rr(-50,-9),rr(.8,3),.02,.13,pick(['#8fdcf7','#c9f1fd','#6fcdf0']));
 s.box(0,-.3,-7.6,150,.24,2.4,'#f3dfae');for(let i=0;i<30;i++)b.box(rr(-24,24),-.05,rr(-8.6,-7),rr(.3,.8),.24,rr(.3,.6),pick(['#c9c3bb','#b3aca6']),{ry:rr(0,3)});
 for(let i=0;i<8;i++)b.box(5.6,-.05,-9-i*.8,1.8,.1,.74,i%2?'#c98048':'#d9925a');
 for(const[x,z,e]of[[-3.6,-14,1],[-2.2,-15,1],[3.8,-19,-1]]){b.sph(x,.12,z,.55,'#ffffff',{sy:.7});b.box(x+e*.45,.2,z,.14,1.0,.14,'#ffffff',{r:.05});b.box(x+e*.55,1.08,z,.36,.24,.22,'#ffffff',{r:.07});b.box(x+e*.8,1.13,z,.2,.09,.12,'#ff9a2a')}
 {const x=-9,z=-23;b.box(x,-.1,z,3.4,.55,1.2,'#e8483e',{r:.1});b.cyl(x,.4,z,.06,.06,4.6,WH);b.box(x+.75,1.0,z,1.3,3.2,.06,'#ffffff',{rz:.12});b.box(x-.6,1.0,z,.8,2.4,.06,'#ffd257',{rz:-.12})}
 // rive d'en face : village coloré, collines
 s.box(0,-.4,-58,170,.5,14,'#8ccf62');const HC=['#f6cf7a','#f29a8a','#8fc7e0','#fff0d2','#c7a2dc','#9fd8b4'];
 for(let i=0;i<19;i++){const x=-40+i*4.5+rr(-.6,.6),h=rr(3.6,6.5),z=-54+rr(-2,2),c=pick(HC);b.box(x,0,z,3.4,h,3.2,c);for(let k=0;k<4;k++)b.box(x,h+k*.5,z,3.8-k*.95,.52,3.5,pick(['#d8574a','#c94f3c']));for(let y=1;y<h-1;y+=1.7)for(const e of[-1,1])b.box(x+e*.8,y,z+1.62,.7,.95,.08,R()<.5?'#fff2cf':'#5f88a8',{k:R()<.5?'a':'b'})}
 b.box(9,0,-57,3,12,3,'#fff0d2');b.cyl(9,12,-57,.1,2.2,5,'#4f7fc4',{n:4});b.cyl(9,8.4,-55.4,.9,.9,.2,'#ffffff',{rx:Math.PI/2,n:20});
 for(let i=0;i<26;i++)rtree(b,-44+i*3.5+rr(-1,1),rr(-51.5,-49.5),pick(['#5fae4e','#74bd4f','#8cc63f','#4f9e58']),rr(.8,1.2));
 b.at(0,0,0);for(const[x,z,r,c]of[[-48,-88,30,'#79b86a'],[-8,-98,34,'#93cc84'],[40,-92,32,'#74b46c'],[78,-70,26,'#8cc47c'],[-84,-64,26,'#8cc47c'],[-70,60,28,'#79b86a'],[66,64,30,'#8cc47c']]){const q=new T.SphereGeometry(r,30,14);q.scale(1.5,.62,1);b.geo(q,x,-3,z,c)}
 // manoir, façade tournée vers l'autel
 b.at(0,0,24,Math.PI);const TR='#ffffff',W='#ffd9a0',RF='#4f7fc4';b.box(0,0,-4,25,8.4,8,W);b.box(0,8.4,-4,26,.45,9,TR);for(let i=0;i<5;i++)b.box(0,8.85+i*.6,-4,25.4-i*1.6,.62,8.4-i*1.5,i%2?'#4674b6':RF);for(const y of[0,4.1])b.box(0,y,.02,25.2,.3,.25,TR);
 for(const x of[-12.3,-7.4,-3,3,7.4,12.3])b.box(x,0,.02,.5,8.4,.36,TR);
 for(let f=0;f<2;f++)for(const x of[-10.9,-8.8,-6,-4.3,4.3,6,8.8,10.9]){const y=1.2+f*4;b.box(x,y-.1,.06,1.5,2.5,.12,TR);b.box(x,y,.1,1.2,2.25,.1,R()<.6?'#c6e8f6':'#8fc4e0',{k:R()<.5?'a':'b'});b.box(x,y,.15,.07,2.25,.06,TR);b.box(x,y+1.1,.15,1.2,.07,.06,TR);for(const e of[-1,1])b.box(x+e*.9,y,.08,.34,2.3,.1,'#5fa88f');for(let i=0;i<5;i++)b.sph(x-.55+i*.28,y-.1,.32,.17,i%2?pick(FL):pick(GR))}
 b.box(0,0,-.8,5.4,10.6,3,'#ffe6bd');for(let i=0;i<6;i++)b.box(0,10.6+i*.5,-.8,5.8-i*.95,.52,3.4-i*.5,i%2?'#4674b6':RF);for(const e of[-1,1]){b.box(e*.8,.5,.76,1.5,3.2,.12,'#c8603c');b.box(e*.8,2,.84,1,1.4,.05,'#ffe9a8',{k:'a'});b.cyl(e*2.2,.3,1.6,.22,.27,4,TR)}b.box(0,4.3,1.2,5.6,.35,1.6,TR);for(let i=0;i<3;i++)b.box(0,0,2.4-i*.4,5.2-i*.4,.18*(i+1),.8,'#f3e6d2');b.box(0,5.6,.76,1.8,2.6,.1,TR);b.box(0,5.7,.82,1.5,2.3,.08,'#c6e8f6',{k:'a'});
 for(let i=0;i<26;i++)b.sph(-2.7+i*.215,4.35+Math.sin(i*.75)*.12,2.05,.2,i%3?pick(FL):pick(GR));b.at(0,0,0);
 g.add(s.build(false),b.build());return g}
export function makeArch(){seed(6);const g=new T.Group(),b=new B();b.at(0,0,0);for(const e of[-1,1]){b.box(e*2.0,0,0,.2,3.9,.2,'#ffffff');b.box(e*2.0,0,.0,.5,.2,.6,'#f0e6d6');for(let y=0;y<17;y++)bloom(b,e*2.0,.35+y*.23,.1,.26,7,.15)}b.box(0,3.85,0,4.3,.2,.2,'#ffffff');for(let i=0;i<18;i++)bloom(b,-2+i*.235,3.98+Math.sin(i/17*Math.PI)*.35,.1,.3,8,.17);
 g.add(b.build());const s=sign('BEN + ZOE',2.6,.62,'#fff6ea','#e8486b',{e:.25});s.position.set(0,3.35,.16);g.add(s);mk(g,2.75,.78,.1,'#e8486b',0,3.35,.08,.04);const s2=s.clone();s2.rotation.y=Math.PI;s2.position.z=0;g.add(s2);return g}
// épinard : touffe de feuilles. set(n, s) : n feuilles sorties, s taille
const LM=['#2fa83c','#3cc04a','#279236'].map(c=>smat(c,{roughness:.55,side:T.DoubleSide})),RM=smat('#b9ec7a');
const lg=(()=>{const q=new T.SphereGeometry(.5,20,16);q.scale(.6,1,.08);const p=q.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i)+.5,z=p.getZ(i);x*=.55+.62*Math.sin(Math.min(1,(1.02-y)*1.15)*2.5);z+=.035*Math.sin(y*17)*Math.abs(x)*3+.22*x*x-.16*y*y;p.setXYZ(i,x,y+.14,z)}q.computeVertexNormals();return q})();
const vg=new T.CylinderGeometry(.006,.011,.24,5),stg=new T.CylinderGeometry(.01,.03,1.05,7),flg=new T.SphereGeometry(.08,12,10);
export function makeSpin(n=20){const g=new T.Group();seed(14);const A=[[-1.15,.35],[1.15,.4],[-2.2,.6],[2.15,.55],[-1.6,.5],[1.65,.6],[-.98,.2],[1.0,.2],[-2.7,.7],[2.7,.75],[-1.35,.85],[1.4,.9],[-1.9,.95],[1.95,.95],[3.1,.7],[-2.45,1.0],[2.4,1.05],[-1.12,.65],[1.15,.7],[3.0,1.1]];
 const L=A.slice(0,n).map(([rz,rx],i)=>{const q=Gp(g);q.rotation.order='ZXY';const m=new T.Mesh(lg,LM[i%3]);m.castShadow=true;q.add(m);const r=new T.Mesh(stg,RM);r.position.set(0,.5,.02);r.rotation.x=-.12;q.add(r);for(let k=0;k<3;k++)for(const e of[-1,1]){const w=new T.Mesh(vg,RM);w.position.set(e*.1,.45+k*.19,.035);w.rotation.z=e*-.95;q.add(w)}if(i>8&&i%2){const f=new T.Mesh(flg,smat(FL[i%6]));f.position.set(0,1.12,.02);q.add(f);q.f=f}q.a=[rz,rx,i<3?1:rr(.85,1.2)];return q});
 g.set=(k,s=1,t=0,w=.05)=>L.forEach((q,i)=>{const u=k-i;q.visible=u>0;if(u<=0)return;const v=Math.min(1,u),e=1+2.7*Math.pow(v-1,3)+1.7*Math.pow(v-1,2);q.scale.setScalar(Math.max(.01,e*s*q.a[2]));q.rotation.set(q.a[1]+Math.sin(t*5+i)*w,0,q.a[0]+Math.sin(t*4+i*2)*w)});return g}
// papier toilette : ruban le long d'une liste de points
const pt=tex(64,128,(x,w,h)=>{x.fillStyle='#ffffff';x.fillRect(0,0,w,h);x.fillStyle='#e9e4f2';for(let i=0;i<3;i++)for(let k=0;k<3;k++){x.beginPath();x.arc(12+i*20,24+k*36,4,0,7);x.fill()}x.fillStyle='#b9b2c8';for(let i=0;i<8;i++)x.fillRect(i*8+1,0,5,5)});pt.wrapT=T.RepeatWrapping;
export function makePaper(N=360){const q=new T.BufferGeometry(),P=new Float32Array((N+1)*6),U=new Float32Array((N+1)*4),I=[];for(let i=0;i<N;i++){const a=i*2;I.push(a,a+1,a+2,a+1,a+3,a+2)}q.setAttribute('position',new T.BufferAttribute(P,3));q.setAttribute('uv',new T.BufferAttribute(U,2));q.setIndex(I);const m=new T.Mesh(q,new T.MeshStandardMaterial({map:pt,side:T.DoubleSide,roughness:.9,emissive:0xffffff,emissiveMap:pt,emissiveIntensity:.18}));m.castShadow=m.receiveShadow=true;m.frustumCulled=false;
 m.path=(pts,o={})=>{m.visible=true;const c=new T.CatmullRomCurve3(pts,false,'catmullrom',.4),D=c.getLength(),w=o.w||.17,p=new T.Vector3(),d=new T.Vector3();for(let i=0;i<=N;i++){const u=i/N;c.getPointAt(u,p);c.getTangentAt(u,d);const h=Math.hypot(d.x,d.z)||1,sx=-d.z/h,sz=d.x/h,y=Math.max(.045,p.y+.03*Math.sin(u*D*5+(o.t||0)*6)*(p.y>.12?1.5:.6));P.set([p.x+sx*w,y,p.z+sz*w,p.x-sx*w,y+.006,p.z-sz*w],i*6);U.set([0,u*D/.42,1,u*D/.42],i*4)}q.attributes.position.needsUpdate=q.attributes.uv.needsUpdate=true;q.computeVertexNormals()};return m}
export function makeGlass(c='#ffd86a'){const g=new T.Group();const m=smat('#eaf8ff',{transparent:true,opacity:.5,roughness:.1});const a=new T.Mesh(new T.CylinderGeometry(.13,.1,.42,18,1,true),m);a.position.y=.42;g.add(a);const w=new T.Mesh(new T.CylinderGeometry(.115,.095,.3,18),smat(c,{roughness:.15,emissive:c,emissiveIntensity:.25}));w.position.y=.37;g.add(w);g.w=w;const s=new T.Mesh(new T.CylinderGeometry(.02,.02,.22,8),smat('#eaf8ff'));s.position.y=.11;g.add(s);const f=new T.Mesh(new T.CylinderGeometry(.12,.12,.025,18),smat('#eaf8ff'));g.add(f);return g}
export function makeCam(){const g=new T.Group();mk(g,.62,.42,.26,'#2b2f3c',0,.0,0,.06);mk(g,.26,.14,.2,'#2b2f3c',0,.26,0,.03);mk(g,.3,.12,.08,'#ffffff',0,.38,.06,.02);const l=new T.Mesh(new T.CylinderGeometry(.15,.17,.26,20),smat('#15171f'));l.rotation.x=Math.PI/2;l.position.z=.24;g.add(l);mk(g,.1,.06,.1,'#e8483e',.2,.24,0,.02);return g}
export function makeBouquet(){const g=new T.Group(),b=new B();seed(3);b.at(0,0,0);b.cyl(0,-.3,0,.11,.05,.4,'#fff6ea');for(let i=0;i<22;i++){const a=i*2.4,r=.05*Math.sqrt(i)*1.25;b.sph(Math.cos(a)*r,.2-r*.35,Math.sin(a)*r,.11,i%4===3?'#5fb856':['#ff6f91','#ffffff','#ff9fc4','#ffd257'][i%4])}g.add(b.build());return g}
