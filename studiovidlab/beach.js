// plage : mer vers -z, promenade et cabines vers +z, filet de volley en z=-9
import * as T from 'three';import {B,R,rr,pick,sign,seed,mk,G as Gp,tex} from './lib.js';
const SA='#ffe0a0',SA2='#f7d08a',WH='#fffaf0';
export function parasol(b,x,z,c1,c2,h=3.3,tilt=.12){b.at(x,0,z);b.cyl(0,0,0,.07,.07,h,WH,{rz:0});const n=8;for(let i=0;i<n;i++){const g=new T.CylinderGeometry(.08,1.9,.75,2,1,false,i*Math.PI*2/n,Math.PI*2/n+.01);b.geo(g,0,h,0,i%2?c1:c2,'m',tilt,0,tilt)}b.sph(0,h+.42,0,.12,WH)}
export function towel(b,x,z,ry,c1,c2){b.at(x,0,z,ry);for(let i=0;i<7;i++)b.box(0,.02,-1.35+i*.45,1.7,.07,.451,i%2?c1:c2)}
function palm(b,x,z,h=6,s=1){b.at(x,0,z);let px=0;for(let i=0;i<8;i++){b.cyl(px,i*h/8,0,.2*s,.27*s,h/8+.06,i%2?'#a8713f':'#8f5c32',{n:8});px+=.03*i*s}for(let i=0;i<8;i++){const a=i*Math.PI/4+.2;let r=0,y=h+.1;for(let k=0;k<5;k++){const L=.72*s,an=.35-k*.32,nr=r+L*Math.cos(an),ny=y+L*Math.sin(an),g=new T.BoxGeometry(L*1.12,.12*s,(.75-Math.abs(k-1)*.14)*s);g.rotateZ(an);b.geo(g,px+Math.cos(a)*(r+nr)/2,(y+ny)/2,Math.sin(a)*(r+nr)/2,i%2?'#3fae5a':'#2f9450','m',0,-a,0);r=nr;y=ny}}for(let i=0;i<3;i++)b.sph(px+Math.cos(i*2.1)*.32,h-.15,Math.sin(i*2.1)*.32,.2*s,'#7a4a2c')}
function hut(b,x,z,c,rc){b.at(x,0,z,Math.PI);b.box(0,0,-1.6,3.2,.35,3.6,'#c98a50');for(let i=0;i<8;i++)b.box(-1.31+i*.375,.35,-1.6,.375,3.1,3,i%2?c:WH);const L=2.15;for(const s of[-1,1])b.geo(new T.BoxGeometry(L,.2,3.7),s*.86,4.05,-1.5,rc,'m',0,0,-s*.72);for(let i=0;i<5;i++)b.box(0,3.45+i*.26,-1.6,2.8*(1-i/5.2),.27,2.95,i%2?c:WH);b.box(0,.35,-.08,1.2,2.4,.12,rc);b.sph(.4,1.5,.02,.08,'#ffd257');b.cyl(0,3.55,-.08,.32,.32,.1,'#bff0ff',{rx:Math.PI/2,k:'b'})}
const HC=[['#ff7f8a','#c23a4c'],['#5fc3f0','#2f6fae'],['#ffc94a','#d9782f'],['#7fd8a0','#2f8f6a'],['#c49af0','#6f4fb0'],['#ff9f5a','#b5533c']];
export function makeBeach(){seed(21);const g=new T.Group(),b=new B();b.at(0,0,0);
 b.box(0,-.4,4,160,.4,40,SA);b.box(0,-.44,-17.2,160,.4,2.6,'#e2b878');
 for(let i=0;i<150;i++){const x=rr(-26,26),z=rr(-14,18);{const q=new T.CylinderGeometry(1,1,.012,14);q.scale(rr(.3,1.1),1,rr(.12,.3));b.geo(q,x,.004,z,pick([SA2,'#ffe9b8','#f9d694']))}}
 for(let i=0;i<26;i++)b.sph(rr(-14,14),.02,rr(-15,14),rr(.05,.1),pick(['#ffffff','#ffb8a0','#ffd9e0']));
 // groupes de baigneurs : parasols et serviettes sur les côtés, rien derrière le héros
 const P=[['#ff5f6a',WH],['#3fa0e8','#ffe37a'],['#ff9f3a',WH],['#4fc0a0','#ffffff'],['#b06ae8','#ffd0e8']];
 [[-6.2,3.4],[6.4,3.2],[-7.6,-2.6],[8.2,-2.4],[-9.5,8],[9.6,8.6],[-13,1],[13.4,1.5],[-14,-7],[14.5,-8],[-18,5],[18,5.5],[-19,-3],[20,-4]].forEach(([x,z],i)=>{const p=P[i%5];parasol(b,x,z-.6,...p,3.1+(i%3)*.25);towel(b,x+(x>0?-.9:.9),z+.5,rr(-.2,.2),P[(i+2)%5][0],'#ffffff');if(i%2){b.at(x+(x>0?1.2:-1.2),0,z+1);b.box(0,0,0,1,.6,.65,'#3f8fd8',{r:.06});b.box(0,.6,0,1.05,.16,.7,WH,{r:.05})}});
 towel(b,0,3,0,'#ff6f5e','#ffffff');
 // château de sable
 b.at(-3.4,0,-1.2);b.box(0,0,0,1.6,.5,1.6,'#eebf72',{r:.06});for(const s of[-1,1])for(const q of[-1,1]){b.cyl(s*.65,0,q*.65,.25,.3,.95,'#eebf72',{n:10});b.cyl(s*.65,.95,q*.65,.02,.3,.35,'#e0a858',{n:10})}b.cyl(0,.5,0,.03,.03,.9,WH);b.box(.2,1.15,0,.4,.25,.04,'#ff4f5e');
 // chaise du maître nageur
 b.at(-10.5,0,-10);for(const s of[-1,1])for(const q of[-1,1])b.box(s*.75,0,q*.6,.16,3.4,.16,'#ff5f4a');for(let y=.5;y<3.2;y+=.6)b.box(0,y,.68,1.5,.1,.12,WH);b.box(0,3.3,0,1.9,.16,1.6,'#ff5f4a');b.box(0,3.4,-.7,1.9,1.4,.14,WH);b.box(0,5.6,0,2.4,.16,2.2,WH);for(const s of[-1,1])b.box(s*1,3.4,0,.12,2.2,.12,'#ff5f4a');
 // filet
 b.at(0,0,-9);for(const s of[-1,1]){b.cyl(s*5,0,0,.11,.13,3.9,'#ff9f3a');b.sph(s*5,3.95,0,.17,WH)}b.box(0,3.6,0,10,.16,.07,WH);b.box(0,2.35,0,10,.12,.06,WH);for(let x=-4.8;x<5;x+=.4)b.box(x,2.4,0,.035,1.2,.035,'#f4f4f4');for(let y=2.65;y<3.6;y+=.3)b.box(0,y,0,10,.035,.035,'#f4f4f4');for(const s of[-1,1])b.box(s*4.6,.01,0,.12,.03,9,'#3f8fe8');for(const z of[-4.5,4.5])b.box(0,.01,z,9.3,.03,.12,'#3f8fe8');
 // promenade
 b.at(0,0,0);b.box(0,-.2,27,160,.7,8,'#d9a878');for(let x=-40;x<40;x+=1.2)b.box(x,.5,25.5,.06,.02,5,'#b98858');for(let x=-40;x<40;x+=2)if(Math.abs(x)>1.6){b.box(x,.5,23.2,.16,1.1,.16,WH)}for(const s of[-1,1])b.box(s*21,1.5,23.2,39,.14,.2,WH);
 for(let i=0;i<13;i++){const x=-27+i*4.5;hut(b,x,26.6,...HC[i%6])}
 for(let i=0;i<12;i++)palm(b,-33+i*6+(i%2),30.5,rr(7,9.5),1.25);for(const[x,z]of[[-12,14],[12,15],[-20,12],[21,13]])palm(b,x,z,rr(6,7),1.1);
 for(let i=0;i<9;i++)b.sph(-60+i*15,-3,58,rr(11,15),pick(['#7fc88a','#6fba80','#93d49a']),{sy:.75});
 // îles et voiliers
 for(const[x,z,r]of[[-34,-95,14],[30,-110,18],[62,-90,11]])b.sph(x,-2,z,r,'#6fbf94',{sy:.5});
 b.at(24,0,-84);b.cyl(0,0,0,1.2,1.7,9,WH);b.cyl(0,3,0,1.42,1.55,2,'#e8443c');b.cyl(0,9,0,1.5,1.5,.4,'#e8443c');b.cyl(0,9.4,0,.8,.8,1.5,'#ffe6a0',{k:'a'});b.cyl(0,10.9,0,.05,1.2,1.2,'#e8443c');b.at(24,0,-84);b.sph(0,-1,0,5,'#a89a90',{sy:.4});
 for(const[x,z,c]of[[-13,-46,'#ff6f5e'],[9,-56,'#ffd23c'],[-26,-62,'#ffffff'],[34,-50,'#ff9fc0']]){b.at(x,0,z);b.box(0,-.1,0,4,.8,1.3,WH,{r:.2});b.box(0,.5,0,4.1,.14,1.4,'#3f74c9');b.cyl(0,.6,0,.07,.07,6,'#8a5535');for(let i=0;i<8;i++)b.box(.15+(1-i/8)*1.15,1.2+i*.6,0,(1-i/8)*2.3,.61,.06,c)}
 g.add(b.build());
 // mer
 const wt=tex(64,1024,(x,W,H)=>{const q=x.createLinearGradient(0,0,0,H);q.addColorStop(0,'#2f8fd0');q.addColorStop(.6,'#2fb4dc');q.addColorStop(.88,'#58d8dc');q.addColorStop(1,'#b4f2e6');x.fillStyle=q;x.fillRect(0,0,W,H)});
 const sea=new T.Mesh(new T.PlaneGeometry(300,105),new T.MeshStandardMaterial({map:wt,roughness:.35}));sea.rotation.x=-Math.PI/2;sea.position.set(0,-.02,-69.2);sea.receiveShadow=true;g.add(sea);
 const waves=[];for(let k=0;k<6;k++){const q=new B();q.at(0,0,0);for(let i=0;i<34;i++){const x=-50+i*3+rr(-.6,.6);q.box(x,0,rr(-.3,.3),rr(1.6,k<2?3.4:2.6),.1,k<2?.5:.24,'#ffffff',{r:.04})}const m=q.build(false);g.add(m);waves.push(m)}
 g.anim=t=>waves.forEach((m,k)=>{const base=[-16.8,-19,-23,-28,-35,-44][k];m.position.set(Math.sin(t*.5+k)*1.2,-.03+Math.sin(t*1.6+k)*.03,base+Math.sin(t*1.3+k*1.4)*(k<2?.6:.9))});return g}
export function makeBall(){const g=new T.Group(),t=tex(512,256,(x,W,H)=>{const c=['#ffd23c','#ffffff','#3f8fe8','#ffffff','#ff5f6a','#ffffff'];c.forEach((q,i)=>{x.fillStyle=q;x.fillRect(i*W/6,0,W/6+1,H)});x.fillStyle='#ffffff';x.fillRect(0,0,W,18);x.fillRect(0,H-18,W,18)});const m=new T.Mesh(new T.SphereGeometry(.42,28,20),new T.MeshStandardMaterial({map:t,roughness:.45}));m.castShadow=true;g.add(m);return g}
export function makeCone(){const g=new T.Group(),b=new B();b.at(0,0,0);b.cyl(0,-.42,0,.2,.04,.55,'#d99a50',{n:10});b.sph(0,.2,0,.25,'#ff9fc4');b.sph(0,.48,0,.2,'#fff3dc');b.sph(0,.68,0,.07,'#e8344c');g.add(b.build());return g}
export function makeCrab(){const g=new T.Group(),c='#ff5a3c';mk(g,.62,.34,.42,c,0,0,0,.12);for(const s of[-1,1]){mk(g,.05,.2,.05,c,s*.14,.26,.1,.02);const e=new T.Mesh(new T.SphereGeometry(.09,12,10),new T.MeshStandardMaterial({color:'#fff'}));e.position.set(s*.14,.38,.1);g.add(e);const p=new T.Mesh(new T.SphereGeometry(.045,10,8),new T.MeshStandardMaterial({color:'#1b1518'}));p.position.set(s*.14,.38,.18);g.add(p);for(let i=0;i<3;i++)mk(g,.26,.07,.07,'#e8482c',s*.4,-.1,-.12+i*.13,.02).rotation.z=-s*.5}
 mk(g,.2,.04,.02,'#7a1a10',0,-.04,.215,.01);g.cl=[-1,1].map(s=>{const a=Gp(g,s*.36,.12,.12);mk(a,.1,.3,.1,c,s*.06,.12,0,.03);mk(a,.26,.2,.16,c,s*.1,.34,0,.06);mk(a,.08,.16,.12,c,s*.18,.48,0,.03);mk(a,.08,.16,.12,c,s*.02,.48,0,.03);return a});return g}
export function makeBuoy(){const g=new T.Group();for(let i=0;i<8;i++){const m=new T.Mesh(new T.TorusGeometry(.86,.24,12,8,Math.PI/4+.01),new T.MeshStandardMaterial({color:i%2?'#ffffff':'#ff4a3c',roughness:.5}));m.rotation.set(-Math.PI/2,0,i*Math.PI/4);m.castShadow=true;g.add(m)}return g}
export function makeGull(){const g=new T.Group();mk(g,.36,.36,.7,'#ffffff',0,.5,0,.14);mk(g,.3,.32,.3,'#ffffff',0,.86,.28,.12);mk(g,.12,.09,.26,'#ffb02f',0,.82,.52,.03);for(const s of[-1,1]){mk(g,.08,.26,.6,'#b9c4d0',s*.2,.52,-.06,.04);mk(g,.05,.3,.05,'#ffb02f',s*.1,.16,0,.02);mk(g,.05,.05,.02,'#1b1518',s*.09,.92,.44,.01)}return g}
export function makeMound(){const g=new T.Group(),b=new B();b.at(0,0,0);b.sph(0,-.05,0,.72,'#f3c97e',{sy:.75});b.sph(.35,-.05,.25,.4,'#eebf72',{sy:.6});b.sph(-.4,-.05,.1,.38,'#f7d08a',{sy:.6});g.add(b.build());return g}
