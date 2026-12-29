// Décor : école, cour, quartier, salle de classe, bus. Repère : la corde suit l'axe z, l'école est au fond (z négatif).
import * as T from 'three';import {B,R,rr,pick,sign,seed,tex,F,mk,G as Gp} from './lib.js';import * as K from './city.js';
const LV=['#5fae4e','#74bd4f','#8cc63f','#4f9e58','#f0a03a'];
const flowerbox=(b,x,y,z,w)=>{b.box(x,y,z,w,.42,.6,'#b5653c',{r:.05});for(let i=0;i<w*2.6;i++){const px=x-w/2+.2+i*.38;b.sph(px,y+.55+rr(-.04,.06),z+rr(-.12,.12),.17,'#4d8a45');b.sph(px,y+.72+rr(-.05,.08),z+rr(-.1,.14),.13,pick(['#ff6f91','#ffd257','#ff8a4c','#ffffff','#b678e0']))}};
export function makeSchool(){ // façade en z=0, tournée vers +z
 seed(31);const G=new T.Group(),b=new B(),W='#d9704a',W2='#c25d3b',TR='#fbf0d9',RF='#2f6f8f';
 b.box(0,0,-4.6,27,10,9,W);b.box(0,0,.02,27.2,.8,.3,'#8f8398');b.box(0,10,-4.6,27.6,.45,9.6,TR);
 // brick relief
 for(let i=0;i<330;i++){const x=rr(-13.3,13.3);if(Math.abs(x)>2.9)b.box(x,rr(1,9.6),-.1,.5,.17,.06+.1,R()<.5?W2:'#e58560')}
 for(const y of[3.55,6.75])b.box(0,y,0,27.2,.26,.4,TR);for(const x of[-13.4,-8.3,-3.2,3.2,8.3,13.4])b.box(x,0,-.05,.5,10,.42,TR);
 // pitched roof with dormers
 for(let i=0;i<5;i++)b.box(0,10.4+i*.55,-4.6,27.4-i*1.1,.6,9.2-i*1.7,i%2?'#2a6685':RF);
 for(const x of[-9.5,-5.8,5.8,9.5]){b.box(x,10.4,-.9,1.7,1.7,1.8,TR);b.box(x,10.75,.02,1.05,1,.06,'#a9c6d6',{k:'a'});b.box(x-.48,12.05,-.9,1.35,.16,2.1,RF,{rz:.55});b.box(x+.48,12.05,-.9,1.35,.16,2.1,RF,{rz:-.55})}
 // windows
 const sh=['#3c9a8f','#f2b63d','#4f7fc4'];
 for(let f=0;f<3;f++)for(const x of[-11.9,-9.8,-6.8,-4.7,4.7,6.8,9.8,11.9]){const y=1.15+f*3.2;b.box(x,y-.1,.08,1.65,2.1,.12,TR);b.box(x,y,.12,1.4,1.9,.1,R()<.6?'#bfe0ee':'#8fc0d8',{k:R()<.6?'a':'b'});b.box(x,y,.17,.07,1.9,.06,TR);b.box(x,y+1.1,.17,1.4,.07,.06,TR);b.box(x,y-.22,.2,1.85,.13,.36,TR);
  const c=sh[(f+Math.round(x+12))%3];b.box(x-.55,y+.05,.16,.24,1.8,.06,c);b.box(x+.55,y+.05,.16,.24,1.8,.06,c);
  if(f===0||R()<.35)flowerbox(b,x,y-.55,.42,1.5);else if(R()<.6)b.box(x+rr(-.3,.3),y+.4,.185,.34,.34,.03,pick(['#ffd257','#ff7a8a','#7ad0a0']),{rz:.4})}
 // central tower
 b.box(0,0,-1.6,5.6,13.6,4.4,'#f0c987');b.box(0,13.6,-1.6,6.1,.4,4.9,TR);for(let i=0;i<7;i++)b.box(0,14+i*.55,-1.6,5.6-i*.8,.58,4.4-i*.62,i%2?'#2a6685':RF);b.cyl(0,17.6,-1.6,.06,.08,2.6,'#d9dbe0');
 for(const s of[-1,1])b.box(s*2.7,0,.5,.45,13.6,.4,TR);for(const y of[4.6,9.2])b.box(0,y,.62,5.7,.24,.3,TR);
 for(const x of[-1.3,1.3]){b.box(x,6.1,.6,1.5,2.2,.12,TR);b.box(x,6.2,.66,1.25,2,.1,'#bfe0ee',{k:'a'});b.box(x,6.2,.72,.07,2,.05,TR)}
 b.geo(new T.CylinderGeometry(1.45,1.45,.24,36),0,11.4,.62,TR,'m',Math.PI/2);b.geo(new T.CylinderGeometry(1.25,1.25,.26,36),0,11.4,.65,'#ffffff','m',Math.PI/2);for(let i=0;i<12;i++){const a=i*Math.PI/6;b.box(Math.sin(a)*1.02,11.33+Math.cos(a)*1.02,.8,.12,.12,.05,'#26304a')}b.box(-.22,11.4,.82,.13,.75,.05,'#26304a',{rz:.75});b.box(.28,11.32,.84,.1,1,.05,'#d8322e',{rz:-1.2});
 // doors, porch, steps
 for(let i=0;i<4;i++)b.box(0,0,1.9-i*.36,5.4-i*.3,.2*(i+1),.9,'#e6dccb');b.box(0,.8,.62,3.7,3.1,.16,TR);for(const s of[-1,1]){b.box(s*.86,.8,.7,1.6,2.75,.12,'#1f8a80');b.box(s*.86,2.1,.78,1.05,1.05,.06,'#ffe2b0',{k:'a'});b.box(s*.86,1.05,.78,1.1,.7,.05,'#197168');b.cyl(s*.22,1.5,.84,.05,.05,.7,'#f2c14e');b.cyl(s*2.35,.4,1.25,.2,.24,3.5,TR);b.box(s*2.35,3.85,1.25,.62,.2,.62,TR);flowerbox(b,s*4.1,0,1.0,1.7)}
 b.box(0,4.0,1.0,5.7,.32,1.6,'#1f8a80');for(let i=0;i<11;i++)b.box(-2.55+i*.51,3.74,1.78,.51,.3,.06,i%2?'#ffffff':'#e8483e');
 // side awnings, drainpipes, wall bushes
 for(const s of[-1,1]){for(let i=0;i<9;i++)b.sph(s*(5.2+i*1.0),.45,.95,.55,pick(LV.slice(0,4)));b.cyl(s*8.3,0,.3,.09,.09,10,'#8c9299');b.box(s*13.0,3.7,.4,.12,.12,.9,'#24303a')}
 for(const x of[-9,9]){b.cyl(x,10.8,-5,.5,.55,3,'#a8543a');b.box(x,13.8,-5,1.3,.25,1.3,TR)}
 G.add(b.build());const s=sign('OAKWOOD SCHOOL',5.2,.95,'#26304a','#ffd257',{e:.3});s.position.set(0,5.05,.86);G.add(s);const bk=mk(G,5.4,1.12,.1,'#fbf0d9',0,5.05,.79,.04);
 const flag=mk(G,1.6,.9,.05,'#e8483e',.85,19.7,-1.6,.02);G.flag=flag;return G}
function hoop(b,x,z,ry){b.at(x,0,z,ry);b.cyl(0,0,0,.12,.15,4,'#3a4668');b.box(0,3.5,.35,2.2,1.5,.1,'#ffffff',{r:.03});b.box(0,3.75,.42,.8,.6,.04,'#e8483e');b.box(0,3.83,.45,.62,.44,.03,'#ffffff');b.geo(new T.TorusGeometry(.36,.05,8,22),0,3.65,.85,'#f07a2a','m',Math.PI/2);for(let i=0;i<8;i++){const a=i*Math.PI/4;b.box(Math.cos(a)*.3,3.15,.85+Math.sin(a)*.3,.03,.5,.03,'#ffffff')}}
function bush(b,x,z,s=1){b.at(x,0,z);for(let i=0;i<4;i++)b.sph(rr(-.6,.6)*s,.4*s,rr(-.3,.3)*s,rr(.45,.7)*s,pick(LV.slice(0,4)))}
export function rtree(b,x,z,c,h=1){b.at(x,0,z);b.cyl(0,0,0,.17,.25,2.5*h,'#7a5238');b.box(.35,1.9*h,0,.13,1,.13,'#7a5238',{rz:-.6});for(const[a,y,d,r]of[[0,3.5,0,1.35],[.85,3.0,.35,.95],[-.85,3.1,-.2,1.0],[.1,4.4,-.2,1.0],[-.25,2.9,.8,.85]])b.geo(new T.IcosahedronGeometry(r,2),a,y*h,d,new T.Color(c).multiplyScalar(rr(.9,1.12)).getStyle())}
export function makeYard(){
 seed(52);const G=new T.Group(),b=new B();b.at(0,0,0);
 b.box(0,-.3,0,150,.2,170,'#7fbf5a');b.box(0,-.2,2,22,.19,34,'#4fa3a8');b.box(0,-.012,2,21.4,.02,33.4,'#ffffff');b.box(0,-.01,2,21.1,.022,33.1,'#55adb0');
 // tug lane
 b.box(0,-.006,0,5.2,.024,17,'#ffffff');b.box(0,-.004,0,4.9,.026,16.7,'#ef9a5a');for(let i=0;i<70;i++)b.box(rr(-2.3,2.3),-.002,rr(-8,8),rr(.15,.5),.027,rr(.1,.3),pick(['#e58f50','#f5a868']));
 // painted games
 for(let i=0;i<7;i++){const w=i%3===2?2:1;for(let k=0;k<w;k++)b.box(-6.2+(w===2?(k-.5)*1.05:0),0,4.4-i*1.05,.98,.016,.98,['#ffd257','#ff7a8a','#9be08a','#ffffff'][(i+k)%4])}
 b.geo(new T.TorusGeometry(2.1,.07,4,44),6.6,.01,1.5,'#ffffff','m',Math.PI/2);b.geo(new T.TorusGeometry(1.0,.07,4,32),6.6,.01,1.5,'#ffd257','m',Math.PI/2);
 hoop(b,-9.6,-3,Math.PI/2);hoop(b,9.6,2,-Math.PI/2);
 // playground right
 b.at(8.4,0,-7.5);for(const x of[-1,1])for(const z of[-1,1])b.box(x,0,z,.2,3.4,.2,'#4f7fc4');b.box(0,1.7,0,2.3,.16,2.3,'#f2b63d');for(let i=0;i<4;i++)b.box(0,3.3+i*.3,0,2.7-i*.62,.32,2.7-i*.62,i%2?'#ff7a5a':'#e8483e');b.box(0,.85,2.2,1.0,.12,2.9,'#ff7a8a',{rx:.62});for(const s of[-1,1])b.box(s*.5,.95,2.2,.1,.3,2.9,'#e8483e',{rx:.62});for(let i=0;i<5;i++)b.box(-1.15,.3+i*.35,0,.1,.09,1,'#4f7fc4');
 // climbing frame left
 b.at(-8.2,0,-9.5);for(let i=0;i<3;i++)for(let k=0;k<2;k++)b.cyl(-1.3+i*1.3,0,k*1.3,.06,.06,2.6,'#8e5ea8');for(let y=0;y<3;y++){for(let k=0;k<2;k++)b.box(0,.8+y*.88,k*1.3,2.7,.1,.1,'#ffd257');for(let i=0;i<3;i++)b.box(-1.3+i*1.3,.8+y*.88,.65,.1,.1,1.4,'#ff8a4c')}
 // fences : street side and sides
 const fen=(x,z,n,ry)=>{b.at(x,0,z,ry);b.box(n*.35,.45,0,n*.7,.1,.08,'#ffffff');b.box(n*.35,.95,0,n*.7,.1,.08,'#ffffff');for(let i=0;i<n;i++)b.box(i*.7,0,.05,.34,1.3+(i%2)*.1,.08,'#ffffff')};
 fen(-22,19.5,27,0);fen(3.4,19.5,27,0);fen(-15,18,52,Math.PI/2);fen(15,18,52,Math.PI/2);
 b.at(0,0,0);for(const s of[-1,1]){b.box(s*3.1,0,19.5,.8,2.7,.8,'#d9704a');b.box(s*3.1,2.7,19.5,1,.2,1,'#fbf0d9');b.sph(s*3.1,3.2,19.5,.34,'#fff1cc',{k:'l'})}b.box(0,3.6,19.5,6.4,.2,.25,'#26304a');
 // benches, bins, picnic table, bikes
 for(const[x,z,r]of[[-7.6,8,1.2],[7.8,9.5,-1.3],[-7.8,13.5,1.7]])K.bench(b,x,z,r);
 for(const[x,z,c]of[[-9.4,6.2,'#3c9a8f'],[9.4,7.4,'#f2b63d']]){b.at(x,0,z);b.cyl(0,0,0,.42,.35,1.15,c);b.cyl(0,1.15,0,.46,.46,.1,'#26304a')}
 for(const[x,z]of[[9.6,13.5],[-9.8,.8]]){b.at(x,0,z,.2);b.box(0,1,0,2.8,.12,1.1,'#c98048');for(const s of[-1,1]){b.box(0,.55,s*1,2.8,.1,.4,'#c98048');b.box(s*1.1,0,0,.12,1,1.7,'#8a5a3a')}b.sph(.5,1.22,0,.14,'#e8483e');b.box(-.5,1.12,.1,.5,.26,.32,'#4f7fc4',{r:.05})}
 for(let i=0;i<5;i++){b.at(5.4+i*.8,0,18.2);for(const s of[-1,1])b.geo(new T.TorusGeometry(.36,.05,6,18),0,.4,s*.5,'#26304a','m',0,Math.PI/2);b.box(0,.62,0,.07,.08,1,pick(['#e8483e','#4f7fc4','#f2b63d','#3c9a8f']));b.box(0,.6,-.32,.07,.42,.07,'#26304a');b.box(0,1.02,-.32,.2,.07,.32,'#26304a');b.box(0,.6,.42,.07,.6,.07,'#26304a');b.box(0,1.16,.42,.55,.06,.06,'#26304a')}
 // trees & bushes
 [[-12.6,3],[-12.4,10],[12.6,5.5],[12.5,12.5],[-12.7,-4],[12.8,-3],[-12.5,15.5],[-18,0],[18.5,-2],[-19,12],[19,10],[-18.5,-12],[18.5,-13],[-24,-20],[24,-20]].forEach(([x,z],i)=>rtree(b,x,z,LV[i%5],rr(.95,1.25)));
 for(const[x,z]of[[-13.4,6.6],[-13.4,-1],[13.4,2],[13.4,9],[-6,18.6],[-9,18.6],[-11.5,18.6],[11,18.6],[13,17.5]])bush(b,x,z,1);
 for(const[x,z]of[[-10.7,17],[10.7,16.6],[-10.8,-8],[10.8,-11]])K.lamp(b,x,z);
 // street
 b.at(0,0,0);b.box(0,-.2,21.6,150,.24,2.6,'#e2d6c4');b.box(0,-.2,27,150,.22,8,'#767c8f');for(let i=-18;i<18;i++)b.box(i*3.4,.02,27,1.7,.02,.16,'#ffe07a');for(let i=0;i<7;i++)b.box(-2.7+i*.9,.02,27,.55,.02,6.6,'#ffffff');b.box(0,-.2,32.4,150,.3,3,'#e2d6c4');
 for(const x of[-15,-6,6,15]){b.at(x,0,22.2,Math.PI/2*0);b.cyl(0,0,0,.08,.1,4.4,'#26304a');b.sph(0,4.6,0,.3,'#fff1cc',{k:'l'})}
 K.mailbox(b,8.6,21.8,Math.PI);
 // far : hills and skyline all around
 b.at(0,0,0);for(const[x,z,r,c]of[[-46,-70,24,'#79b86a'],[-10,-84,30,'#8cc47c'],[38,-74,26,'#74b46c'],[70,-50,22,'#8cc47c'],[-78,-40,24,'#74b46c'],[-60,86,26,'#79b86a'],[50,90,30,'#8cc47c']]){const g=new T.SphereGeometry(r,28,14);g.scale(1.5,.55,1);b.geo(g,x,-2,z,c)}
 const PC=['#f2a07a','#8fc7e0','#f6cf7a','#c7a2dc','#8fd0b0','#f29aa8'];
 for(let i=0;i<46;i++){const back=i<30,x=back?-58+(i%30)*4.1+rr(-.6,.6):(-46+(i-30)*6.2),z=back?rr(-52,-38):rr(56,66),h=back?rr(9,24):rr(14,26),w=rr(3.6,5.4),c=pick(PC),lt=new T.Color(c).lerp(new T.Color('#ffffff'),.5).getStyle(),f=back?1:-1;b.box(x,0,z,w,h,w,c);b.box(x,h,z,w+.5,.5,w+.5,lt);if(R()<.55){b.box(x,h+.5,z,w*.8,1,w*.8,pick(['#d8574a','#2f6f8f','#8a5a7a']));b.box(x,h+1.5,z,w*.4,.8,w*.4,'#d8574a')}
  for(let y=1.6;y<h-1.2;y+=2)for(let k=-1;k<=1;k++)b.box(x+k*w*.29,y,z+f*w/2,w*.17,1.1,.1,R()<.5?'#fff2cf':'#5f88a8',{k:R()<.5?'a':'b'})}
 G.add(b.build());
 // detailed houses and shops across the street, facing the school
 const row=(list,rot,px,pz)=>{const g=new T.Group(),q=new B();let z=-list.reduce((s,a)=>s+a[1],0)/2;for(const[shop,w,fl,col,c1,ty]of list){K.building(q,g,1,z+w/2,w-.15,fl,col,ty||'balc',shop?{shop,c1}:{});z+=w}g.add(q.build());g.rotation.y=rot;g.position.set(px,0,pz);G.add(g)};
 row([[null,6.4,3,'#8fc7c0'],['BAKERY',7,2,'#f4c27a','#d8574a'],[null,6.4,3,'#ef8f7a',0,'plain'],['BOOKS',7,2,'#8fb8e0','#3c7f5a'],[null,6.4,3,'#f6d98a'],['ICE CREAM',7,2,'#f2a6b8','#4fa3a8'],[null,6.4,2,'#b89ad8',0,'plain'],['TOYS',7,3,'#9ccf8a','#e8782e']],-Math.PI/2,0,26.5);
 row([[null,6.6,2,'#f6cf7a',0,'plain'],[null,6.6,3,'#8fc7e0'],[null,6.6,2,'#f29a8a'],[null,6.6,3,'#b7d98a']],0,16.5,-2);
 row([[null,6.6,3,'#f2a07a'],[null,6.6,2,'#9fd0c0',0,'plain'],[null,6.6,3,'#c7a2dc'],[null,6.6,2,'#f6d98a']],Math.PI,-16.5,-2);
 // lane text and win line
 const w=tex(512,200,(x,a,c)=>{x.fillStyle='#ef9a5a';x.fillRect(0,0,a,c);x.fillStyle='#ffffff';x.font=`180px ${F}`;x.textAlign='center';x.textBaseline='middle';x.fillText('WIN',a/2,c*.55)});
 const m=new T.Mesh(new T.PlaneGeometry(2.6,1),new T.MeshStandardMaterial({map:w,roughness:.8}));m.rotation.x=-Math.PI/2;m.position.set(0,.03,LINE+.85);m.receiveShadow=true;G.add(m);
 {const p=mk(G,.1,3.1,.1,'#ffffff',-2.62,1.55,LINE,.03);const t=tex(256,170,x=>{for(let i=0;i<6;i++)for(let k=0;k<4;k++){x.fillStyle=(i+k)%2?'#1c2430':'#ffffff';x.fillRect(i*43,k*43,43,43)}});for(const s of[0,1]){const f=new T.Mesh(new T.PlaneGeometry(1.0,.66),new T.MeshStandardMaterial({map:t,side:T.DoubleSide}));f.position.set(-2.62,2.72,LINE+.55);f.rotation.y=Math.PI/2;if(!s)G.add(f)}}
 const l=mk(G,4.9,.03,.2,'#ffffff',0,.025,LINE,.01);return G}
export const LINE=.9;
export function makeBus(){const G=new T.Group(),b=new B(),Y='#ffc21f';// nez vers -x
 b.box(.5,.55,0,7.6,2.7,2.5,Y,{r:.18});b.box(-3.7,.55,0,1.5,1.35,2.4,Y,{r:.16});b.box(.5,3.2,0,7.2,.16,2.2,'#fff3c8',{r:.06});for(const y of[1.15,1.5])b.box(.5,y,0,7.62,.09,2.56,'#26304a');
 for(let i=0;i<5;i++)for(const s of[-1,1])b.box(-2.0+i*1.3,1.85,s*1.24,1.08,.95,.06,'#7fb6d0',{k:'b'});b.box(-3.3,1.95,0,.06,.95,2.0,'#a9d6ea',{k:'b'});
 for(const x of[-3.3,2.7])for(const s of[-1,1]){b.geo(new T.CylinderGeometry(.55,.55,.34,20),x,.55,s*1.15,'#23232a','m',Math.PI/2);b.geo(new T.CylinderGeometry(.27,.27,.38,14),x,.55,s*1.15,'#d9dbe0','m',Math.PI/2)}
 b.box(-4.5,.55,0,.16,.3,2.5,'#26304a');for(const s of[-1,1])b.sph(-4.42,1.25,s*.8,.2,'#fff3c8',{k:'l'});for(const s of[-1,1]){b.sph(-3.1,3.35,s*.8,.15,'#e8382e',{k:'m'})}
 b.box(-4.46,.95,0,.06,.6,1.0,'#8c9299');G.add(b.build());for(const s of[1]){for(const z of[-1,1]){const q=sign('SCHOOL BUS',3.4,.36,'#ffc21f','#26304a',{e:.15});q.position.set(.5,2.98,z*1.262);if(z<0)q.rotation.y=Math.PI;G.add(q)}}return G}
export function makeClass(){ // bureau de Léo en (0,0,0), tableau derrière lui (z négatif)
 seed(8);const G=new T.Group(),b=new B();for(let i=0;i<18;i++)b.box(-6+i*.7,-.2,0,.68,.2,12,i%2?'#d99a5e':'#e0a66a');b.box(0,0,-4.2,12.4,6.4,.2,'#ffe0a6');b.box(0,0,-4.08,12.4,1.3,.08,'#4fb0a5');b.box(0,1.3,-4.05,12.4,.12,.14,'#fbf0d9');for(const s of[-1,1]){b.box(s*6.1,0,0,.2,6.4,9,'#ffd48f');b.box(s*6,0,0,.1,1.3,9,'#4fb0a5')}
 b.box(0,1.55,-4.05,5.6,2.75,.12,'#a8683c',{r:.03});b.box(0,1.68,-4.0,5.3,2.48,.12,'#2f6f55');b.box(0,1.5,-3.9,5.4,.1,.26,'#a8683c');for(const[x,c]of[[-1,'#ffffff'],[-.6,'#ffd257'],[1.2,'#ff7a8a']])b.box(x,1.6,-3.9,.25,.07,.07,c);
 // window with sunrise
 for(const x of[-4.45,4.45]){b.box(x,1.75,-4.06,2.3,2.6,.12,'#fbf0d9');b.box(x,1.87,-4.0,2.06,1.15,.1,'#ffb070',{k:'a'});b.box(x,3.0,-4.0,2.06,1.22,.1,'#ffe0a0',{k:'a'});b.box(x,1.87,-3.95,2.06,.4,.1,'#5f9e78');b.box(x,1.87,-3.92,.08,2.35,.1,'#fbf0d9');b.box(x,2.95,-3.92,2.06,.08,.1,'#fbf0d9');for(const s of[-1,1])b.box(x+s*1.15,1.6,-3.88,.36,2.95,.14,'#e8604e',{r:.05});b.box(x,4.5,-3.88,2.9,.1,.1,'#8a5a3a');b.box(x,1.62,-3.8,2.4,.1,.5,'#fbf0d9');b.cyl(x-.6,1.72,-3.75,.17,.13,.3,'#c9683c');b.sph(x-.6,2.18,-3.75,.26,'#4d9a52')}
 // bunting, posters, clock
 for(let i=0;i<21;i++)b.box(-5+i*.5,5.1-Math.sin((i%7)/6*Math.PI)*.3,-3.95,.26,.3,.05,['#e8483e','#ffd257','#4f7fc4','#5fae6e'][i%4],{rz:.78});b.geo(new T.CylinderGeometry(.42,.42,.1,28),0,5.0,-4.0,'#26304a','m',Math.PI/2);b.geo(new T.CylinderGeometry(.35,.35,.12,28),0,5.0,-3.99,'#ffffff','m',Math.PI/2);b.box(0,4.72,-3.9,.05,.28,.03,'#26304a');b.box(0,5.0,-3.9,.04,.3,.03,'#e8483e');
 // other desks and chairs, shelf, globe
 for(const[x,z]of[[-3.3,-1.4],[3.3,-1.4],[-3.5,1.4],[3.5,1.4]]){b.at(x,0,z);b.box(0,1.12,0,1.8,.12,1,'#e8b06a',{r:.03});for(const s of[-1,1])for(const c of[-1,1])b.box(s*.78,0,c*.38,.09,1.12,.09,'#5f7a94');b.box(rr(-.3,.3),1.24,0,.6,.14,.42,pick(['#e8483e','#4f7fc4','#5fae6e']));b.box(.1,1.38,.02,.5,.1,.36,'#ffd257');b.box(0,.7,-.9,.85,.1,.7,'#4f7fc4');b.box(0,.8,-1.22,.85,.85,.1,'#4f7fc4');for(const s of[-1,1])b.box(s*.34,0,-.9,.08,.7,.6,'#5f7a94')}
 b.at(0,0,0);b.box(2.95,0,-3.5,1.0,1.5,.7,'#c98048',{r:.03});for(let i=0;i<5;i++)b.box(2.6+i*.17,.2,-3.14,.13,rr(.6,.95),.1,pick(['#e8483e','#4f7fc4','#ffd257','#5fae6e']));b.cyl(2.95,1.5,-3.5,.2,.26,.1,'#8a5a3a');b.sph(2.95,1.98,-3.5,.38,'#4f9fd8');b.box(2.82,1.95,-3.2,.3,.24,.1,'#6fbf5a',{r:.04});b.cyl(-2.95,0,-3.5,.36,.3,1.0,'#f2b63d');
 G.add(b.build());const t=tex(900,420,(x,w,h)=>{x.fillStyle='#2f6f55';x.fillRect(0,0,w,h);x.fillStyle='#ffffff';x.strokeStyle='#ffffff';x.textAlign='center';x.font=`78px ${F}`;x.fillText('TUG-OF-WAR',w/2,100);x.fillStyle='#ffd257';x.font=`54px ${F}`;x.fillText('GO TEAM!',w/2,175);x.lineWidth=7;x.beginPath();x.moveTo(150,300);x.lineTo(750,300);x.stroke();for(const p of[190,260,640,710]){x.beginPath();x.arc(p,262,17,0,7);x.moveTo(p,280);x.lineTo(p+(p<450?-14:14),340);x.stroke()}x.fillStyle='#ff6a5a';x.fillRect(438,284,24,60)});
 const p=new T.Mesh(new T.PlaneGeometry(5.1,2.38),new T.MeshStandardMaterial({map:t,roughness:.9}));p.position.set(0,2.92,-3.935);G.add(p);
 // hero desk with ruler
 const d=G.desk=Gp(G);mk(d,2.9,.14,1.25,'#e8b06a',0,1.15,.95,.03);for(const s of[-1,1])for(const c of[-1,1])mk(d,.11,1.1,.11,'#5f7a94',s*1.3,.55,.95+c*.5,.02);
 const rt=tex(1200,150,(x,w,h)=>{x.fillStyle='#ffe36a';x.fillRect(0,0,w,h);x.fillStyle='#26304a';x.font=`54px ${F}`;x.textAlign='center';for(let i=0;i<=12;i++){const q=40+i*93.3;x.fillRect(q-4,0,8,60);x.fillText(i,q,122);if(i<12)for(let k=1;k<5;k++)x.fillRect(q+k*18.6-2,0,4,30)}});
 const r=new T.Mesh(new T.PlaneGeometry(2.5,.31),new T.MeshStandardMaterial({map:rt,roughness:.6}));r.rotation.x=-Math.PI/2+.0;r.position.set(0,1.228,1.36);d.add(r);G.CM=2.5*93.3/1200;return G}
export function makeEraser(){const g=new T.Group();mk(g,.46,.26,.3,'#ff8fa8',0,.13,0,.06);mk(g,.25,.275,.315,'#4f7fc4',.115,.13,0,.03);return g}
export function makeChair(c='#4f7fc4'){const g=new T.Group();mk(g,1.1,.12,1.0,c,0,.95,0,.04);mk(g,1.1,1.0,.12,c,0,1.55,-.46,.05);for(const s of[-1,1])for(const z of[-1,1])mk(g,.1,.92,.1,'#5f7a94',s*.44,.46,z*.4,.02);return g}
