// Décor : piscine municipale. Plongeoir en z<1,6 qui pointe vers +z, bassin x -10..10, z -8..20, eau en y=0, dalle en y=.3, ville autour.
import * as T from 'three';import {B,R,rr,pick,sign,seed,mk,G as Gp,tex} from './lib.js';import {parasol,towel} from './beach.js';import {rtree} from './school.js';
const WH='#fffaf0';
const HC=['#f6cf7a','#f29a8a','#8fc7e0','#fff0d2','#c7a2dc','#9fd8b4','#ffb27a'],RC=['#d8574a','#c94f3c','#4a78b8','#8a5fb0','#d98a3a'];
const palm=(b,x,z,h,s=1.2)=>{b.at(x,0,z);let px=0;for(let i=0;i<8;i++){b.cyl(px,i*h/8,0,.2*s,.27*s,h/8+.06,i%2?'#a8713f':'#8f5c32',{n:8});px+=.03*i*s}for(let i=0;i<8;i++){const a=i*Math.PI/4+.2;let r=0,y=h+.1;for(let k=0;k<5;k++){const L=.72*s,an=.35-k*.32,nr=r+L*Math.cos(an),ny=y+L*Math.sin(an),g=new T.BoxGeometry(L*1.12,.12*s,(.75-Math.abs(k-1)*.14)*s);g.rotateZ(an);b.geo(g,px+Math.cos(a)*(r+nr)/2,(y+ny)/2,Math.sin(a)*(r+nr)/2,i%2?'#3fae5a':'#2f9450','m',0,-a,0);r=nr;y=ny}}};
export function makePool(){seed(31);const g=new T.Group(),b=new B();b.at(0,0,0);
 // dalles autour du bassin et presqu'île du plongeoir
 const D=(x0,x1,z0,z1,c)=>b.box((x0+x1)/2,-1.6,(z0+z1)/2,x1-x0,1.9,z1-z0,c);
 D(-17,-10,-15,27,'#f7dfc0');D(10,17,-15,27,'#f7dfc0');D(-10,10,-15,-8,'#f7dfc0');D(-10,10,20,27,'#f7dfc0');D(-1.9,1.9,-8.1,-1.9,'#fbe8cf');
 for(let x=-16;x<17;x+=1.5)for(const z of[-11.5,23.5])b.box(x,.3,z,.05,.012,7,'#e6c49c');for(let z=-14;z<27;z+=1.5)for(const x of[-13.5,13.5])b.box(x,.3,z,7,.012,.05,'#e6c49c');
 // margelle bicolore
 const M=(x,z,w,d,i)=>b.box(x,.28,z,w,.1,d,i%2?'#2f8fe0':'#ffffff');let k=0;for(let z=-7.5;z<20;z+=1){M(-10.2,z,.5,1,k);M(10.2,z,.5,1,k++)}for(let x=-9.5;x<10;x+=1){M(x,20.2,1,.5,k++);if(Math.abs(x)>2)M(x,-8.2,1,.5,k)}for(let z=-7.5;z<-2;z+=1){M(-1.95,z,.3,1,k);M(1.95,z,.3,1,k++)}for(let x=-1.6;x<2;x+=.8)M(x,-1.95,.8,.3,k++);
 // transats, parasols, serviettes
 const P=[['#ff5f6a',WH],['#ffb01f',WH],['#3fc08a','#ffffff'],['#b06ae8','#ffd0e8'],['#ff7fb0',WH]];
 for(const s of[-1,1])for(let i=0;i<6;i++){const x=s*14.6,z=-9+i*6.4;parasol(b,x,z,...P[(i+(s>0?2:0))%5],3.4);b.at(x-s*.2,.3,z+2,s*-Math.PI/2);b.box(0,.42,0,1.2,.12,2.4,WH,{r:.04});b.box(0,.5,.1,1.05,.1,2.2,P[(i+1)%5][0],{r:.04});b.box(0,.62,-1.35,1.2,.12,1.1,WH,{rx:-.7});for(const a of[-.5,.5])for(const c of[-.9,.9])b.box(a,0,c,.1,.45,.1,WH)}
 // cabines colorées, buvette, toboggan
 for(let i=0;i<13;i++){const x=-15.6+i*2.6,c=['#ff7f8a','#5fc3f0','#ffc94a','#7fd8a0','#c49af0'][i%5];b.at(x,.3,-16.2);b.box(0,0,0,2.5,3.6,2,c);b.box(0,0,1.03,1.5,2.8,.1,WH);for(let q=0;q<6;q++)b.box(0,.45+q*.38,1.1,1.2,.12,.06,c);b.box(0,3.6,.1,2.7,.3,2.5,WH);b.sph(.5,1.5,1.12,.08,'#ffd257')}
 b.at(0,.3,29);b.box(0,0,0,9,3.6,3,'#ffe08a');b.box(0,1.4,-1.55,7.6,1.5,.12,'#5a3a2a');b.box(0,1.2,-1.9,8.2,.18,.9,WH);for(let i=0;i<12;i++)b.box(-4.6+i*.84,3.3,-2.1,.84,.2,1.6,i%2?'#ff5f57':WH,{rx:-.3});b.box(0,3.6,0,9.4,.3,3.4,'#ff5f57');for(let i=0;i<5;i++)b.cyl(-3+i*1.5,1.4,-1.7,.16,.12,.5,pick(['#ff5fa0','#7fd8ff','#ffd23c']));
 b.at(0,0,0);{const N=26;let q=null;for(let i=0;i<=N;i++){const u=i/N,a=u*7.2,x=13+Math.cos(a)*2.6-u*2,z=17+Math.sin(a)*2.6,y=7.6*(1-u)+.7;if(q){const dx=x-q[0],dz=z-q[2],dy=y-q[1],L=Math.hypot(dx,dz);b.geo(new T.BoxGeometry(1.5,.16,L*1.25),(x+q[0])/2,(y+q[1])/2,(z+q[2])/2,i%2?'#ff5fa0':'#ff86b8','m',0,Math.atan2(dx,dz),0)}q=[x,y,z]}for(const[x,z,h]of[[15.6,17,8.2],[13,19.6,6],[10.8,17,4]])b.cyl(x,.3,z,.14,.16,h-.6,WH)}
 // chaise du surveillant
 b.at(-11.4,.3,1.5);for(const s of[-1,1])for(const q of[-1,1])b.box(s*.7,0,q*.6,.15,3,.15,'#ff5f4a');b.box(0,3,0,1.7,.16,1.5,'#ff5f4a');b.box(-.75,3.1,0,.14,1.4,1.5,WH);for(let y=.5;y<2.9;y+=.6)b.box(.72,y,0,.1,.12,1.3,WH);
 // pelouse, arbres, palmiers
 b.at(0,0,0);for(const[x0,x1,z0,z1]of[[-30,-16.9,-29,41],[16.9,30,-29,41],[-17,17,-29,-14.9],[-17,17,26.9,41]])b.box((x0+x1)/2,-1.7,(z0+z1)/2,x1-x0,1.9,z1-z0,'#8fd460');for(const[x,z]of[[-21,-12],[-20,-4],[-22,5],[-20,14],[-21,23],[21,-12],[20,-3],[22,6],[20,15],[21,24],[-12,34],[12,34],[-24,34],[24,34]])rtree(b,x,z,pick(['#5fae4e','#74bd4f','#8cc63f','#4fa86a']),rr(1,1.4));for(const[x,z]of[[-18.3,-15],[18.3,-15],[-9,-19.5],[-3,-20],[4,-19.5],[10,-20],[-18.5,9],[18.6,10],[-18.4,27],[18.4,27],[-6,32],[7,32]])palm(b,x,z,rr(7,9.5));
 g.add(b.build());
 // ville : rues et maisons à toit pointu
 const c=new B();c.at(0,0,0);for(const[x0,x1,z0,z1]of[[-3000,-28,-3000,3000],[28,3000,-3000,3000],[-28,28,-3000,-28],[-28,28,40,3000]])c.box((x0+x1)/2,-1.9,(z0+z1)/2,x1-x0,1.6,z1-z0,'#7fc75a');for(let i=-7;i<=6;i++){const X=i*22+11;if(Math.abs(X)<28){c.box(X,-.3,-174,5,.06,292,'#8f97a8');c.box(X,-.3,180,5,.06,280,'#8f97a8')}else c.box(X,-.3,0,5,.06,640,'#8f97a8');if(X>-28&&X<40){c.box(-174,-.3,X,292,.07,5,'#8f97a8');c.box(174,-.3,X,292,.07,5,'#8f97a8')}else c.box(0,-.3,X,640,.07,5,'#8f97a8')}
 for(let i=-9;i<=9;i++)for(let j=-9;j<=9;j++){const X=i*22,Z=j*22;if(Math.abs(X)<34&&Z>-34&&Z<44)continue;const far=Math.hypot(X,Z)>95;for(const[a,d]of far?[[-3.6,-3.6],[3.8,3.8]]:[[-4.4,-4.4],[4.4,-4.4],[-4.4,4.4],[4.4,4.4]]){const h=rr(4,9),w=rr(5,6.6),x=X+a,z=Z+d,col=pick(HC);c.box(x,0,z,w,h,w,col);if(R()<.7){const rc=pick(RC);for(let q=0;q<4;q++)c.box(x,h+q*.8,z,w+.5-q*1.6,.82,w+.5-q*.3,rc)}else{c.box(x,h,z,w+.3,.4,w+.3,WH);c.box(x+1,h+.4,z,1.4,1.1,1.4,'#b9c4d0')}if(!far)for(let y=1.4;y<h-1;y+=2.2)for(const e of[-1,1]){c.box(x+e*1.4,y,z+w/2+.03,1,1.2,.08,'#5f88b8',{k:'b'});c.box(x+e*1.4,y,z-w/2-.03,1,1.2,.08,'#5f88b8',{k:'b'})}}for(let q=0;q<2;q++)c.sph(X+rr(-7,7),1.6,Z+rr(-1,1),rr(1.2,1.9),pick(['#5fae4e','#4f9e58','#8cc63f']))}
 g.city=c.build(false);g.add(g.city);
 // bassin
 const ft=tex(1024,1434,(x,W,H)=>{x.fillStyle='#8fe6f2';x.fillRect(0,0,W,H);x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=2;for(let i=0;i<=40;i++){x.beginPath();x.moveTo(i*W/40,0);x.lineTo(i*W/40,H);x.stroke()}for(let i=0;i<=56;i++){x.beginPath();x.moveTo(0,i*H/56);x.lineTo(W,i*H/56);x.stroke()}x.fillStyle='#2466c8';for(const q of[.14,.32,.68,.86])x.fillRect(q*W-9,H*.05,18,H*.9)});
 const f=new T.Mesh(new T.PlaneGeometry(20,28),new T.MeshStandardMaterial({map:ft,roughness:.8}));f.rotation.x=-Math.PI/2;f.position.set(0,-1.38,6);f.receiveShadow=true;g.add(f);
 const ct=tex(512,512,(x,W)=>{x.clearRect(0,0,W,W);x.lineCap='round';seed(5);const pts=[...Array(26)].map(()=>[R()*W,R()*W]);x.globalCompositeOperation='source-over';const im=x.createImageData(W,W);for(let j=0;j<W;j++)for(let i=0;i<W;i++){let a=1e9,bb=1e9;for(const[p,q]of pts){let dx=Math.abs(p-i),dy=Math.abs(q-j);dx=Math.min(dx,W-dx);dy=Math.min(dy,W-dy);const d=dx*dx+dy*dy;if(d<a){bb=a;a=d}else if(d<bb)bb=d}const e=Math.sqrt(bb)-Math.sqrt(a),v=Math.max(0,1-e/9),o=(j*W+i)*4;im.data[o]=im.data[o+1]=im.data[o+2]=255;im.data[o+3]=v*v*255}x.putImageData(im,0,0)});ct.wrapS=ct.wrapT=T.RepeatWrapping;ct.repeat.set(5,7);
 const w=new T.Mesh(new T.PlaneGeometry(20,28),new T.MeshStandardMaterial({color:'#25b7e8',transparent:true,opacity:.6,roughness:.12,emissive:'#1590cc',emissiveIntensity:.18}));w.rotation.x=-Math.PI/2;w.position.set(0,0,6);w.receiveShadow=true;w.renderOrder=1;g.add(w);
 const cm=new T.MeshBasicMaterial({map:ct,transparent:true,opacity:.5,depthWrite:false}),q=new T.Mesh(new T.PlaneGeometry(20,28),cm);q.rotation.x=-Math.PI/2;q.position.set(0,.012,6);q.renderOrder=2;g.add(q);
 // lignes de flotteurs
 const lb=new B();lb.at(0,0,0);for(const x of[-6.8,6.8])for(let i=0;i<56;i++)lb.sph(x,.02,-7.6+i*.5,.17,(i>>2)%2?'#ff4f5e':'#ffffff');const lm=lb.build(false);g.add(lm);
 g.anim=t=>{ct.offset.set(t*.035,Math.sin(t*.6)*.05);lm.position.y=.03*Math.sin(t*2)};return g}
// plongeoir : .set(hauteur, flexion) ; colonne et échelle descendent sous le plateau
export function makeTower(){const g=new T.Group(),b=new B();b.at(0,0,0);const RE='#ff4f4a',LN=150;
 b.box(0,-.3,-4.4,2.7,.3,4.4,'#ffffff',{r:.05});b.box(0,-.02,-4.4,2.4,.06,4.1,'#5fc3f0');
 for(const s of[-1,1]){b.cyl(s*1.25,0,-2.5,.06,.06,1.35,RE);b.cyl(s*1.25,0,-6.3,.06,.06,1.35,RE);b.box(s*1.25,1.3,-4.4,.13,.13,4.0,RE,{r:.03});b.box(s*1.25,.68,-4.4,.09,.09,3.9,WH)}
 b.box(0,-.62,-1.8,1.1,.32,.7,RE,{r:.05});
 for(let i=0;i<LN/5;i++){for(const s of[-1,1])b.box(s*.75,-.3-(i+1)*5,-4.4,.5,5,.7,i%2?'#ffffff':RE);b.box(0,-2.6-i*5,-4.4,1.4,.28,.4,WH)}
 for(const s of[-1,1])b.box(s*.55,-LN,-6.75,.12,LN+1.5,.12,'#ffd23c');for(let i=0;i<LN*1.6;i++)b.box(0,-.5-i*.62,-6.75,1.1,.1,.12,'#ffd23c');
 g.add(b.build());const S=[];for(let i=0;i<16;i++){const m=mk(g,1.16,.1,.3,i%2?'#ffd23c':'#ffc21a',0,0,-2.6+i*.28,.02);mk(m,.1,.102,.3,'#ffffff',-.5,.002,0,.01);mk(m,.1,.102,.3,'#ffffff',.5,.002,0,.01);S.push(m)}
 g.at=(z,bd)=>{const u=Math.max(0,(z+1.8)/3.4);return -bd*u*u+.05};
 g.set=(h,bd=0)=>{g.visible=true;g.position.set(0,h,0);S.forEach(m=>{const z=m.position.z,u=Math.max(0,(z+1.8)/3.4);m.position.y=-bd*u*u;m.rotation.x=Math.atan(2*bd*u/3.4)})};return g}
export function makeSky(){seed(77);const g=new T.Group(),b=new B();b.at(0,0,0);const cloud=(x,y,z,s)=>{for(let i=0;i<9;i++)b.box(x+rr(-2.6,2.6)*s,y+rr(-.5,.7)*s,z+rr(-1,1)*s,rr(1.6,3)*s,rr(.9,1.6)*s,rr(1.4,2.2)*s,'#ffffff',{r:.3*s})};
 for(let i=0;i<64;i++){const y=26+i*1.75,a=i*2.4,d=rr(17,46);cloud(Math.cos(a)*d*.8,y,Math.sin(a)*d,rr(.9,1.9))}
 const m=b.build(false);m.traverse(o=>{if(o.isMesh)o.material=new T.MeshStandardMaterial({vertexColors:true,roughness:1,emissive:'#cfe4ff',emissiveIntensity:.35})});g.add(m);return g}
export function makePlane(){const g=new T.Group(),b=new B();b.at(0,0,0);const tube=(x,l,r1,r2,c)=>b.geo(new T.CylinderGeometry(r1,r2,l,26),x,0,0,c,'m',0,0,-Math.PI/2);
 tube(-1,11,1.75,1.75,'#ffffff');tube(5.4,1.8,1.05,1.75,'#ffffff');b.sph(6.2,0,0,1.06,'#ff5f57');tube(-8.2,3.4,1.75,.5,'#ff5f57');b.box(-1,-.75,1.58,11,.35,.35,'#ff5f57');
 for(let i=0;i<6;i++){b.box(-5.6+i*1.25,.05,1.6,.72,.82,.24,'#26304a',{r:.06});b.box(-5.6+i*1.25,.12,1.68,.56,.66,.14,'#bfe8ff',{r:.05,k:'b'})}
 b.box(3.4,-1.3,1.62,2.5,2.75,.3,'#ff5f57',{r:.1});b.box(3.4,-1.15,1.7,2.15,2.45,.2,'#2a3a58',{r:.08});
 b.geo(new T.BoxGeometry(2.8,.22,8),-1.6,-.9,4.6,'#e6edf5','m',0,-.18,0);b.geo(new T.BoxGeometry(2.8,.22,8),-1.6,-.5,-4.6,'#e6edf5','m',0,.18,0);b.geo(new T.BoxGeometry(2,3,.24),-9.2,1.5,0,'#ff5f57','m',0,0,.35);b.box(-9,.3,0,1.4,.18,5,'#ffffff');
 b.geo(new T.CylinderGeometry(.62,.5,2,18),-.9,-1.4,5,'#ff5f57','m',0,0,-Math.PI/2);g.add(b.build());return g}
export function makeBird(){const g=new T.Group();mk(g,.36,.34,.62,'#ffffff',0,0,0,.13);mk(g,.28,.28,.28,'#ffffff',0,.2,.36,.1);mk(g,.12,.08,.2,'#ffb02f',0,.17,.58,.03);for(const s of[-1,1])mk(g,.05,.06,.02,'#1b1518',s*.09,.25,.51,.01);g.w=[-1,1].map(s=>{const a=Gp(g,s*.15,.08,0);mk(a,.8,.06,.36,'#dfe8f0',s*.42,0,0,.03);return a});g.fly=t=>g.w.forEach((a,i)=>a.rotation.z=(i?1:-1)*.7*Math.sin(t*13));return g}
export function makeGoggles(){const g=new T.Group();for(const s of[-1,1]){mk(g,.32,.24,.1,'#1f6fe0',s*.19,0,.02,.06);mk(g,.24,.16,.1,'#8ff0ff',s*.19,0,.04,.04)}mk(g,.12,.06,.06,'#1f6fe0',0,0,.02,.02);return g}
export function makePhone(){const g=new T.Group();mk(g,.36,.66,.07,'#ff4f8a',0,0,0,.03);mk(g,.12,.12,.04,'#20242e',-.08,.2,-.045,.02);mk(g,.31,.58,.02,'#bfe8ff',0,0,.035,.01);return g}
export function makeBanner(txt){const g=new T.Group(),s=sign(txt,4.4,1.1,'#ffffff','#ff3f5a',{e:.25});g.add(s);const k=sign(txt,4.4,1.1,'#ffffff','#ff3f5a');k.rotation.y=Math.PI;k.position.z=-.02;g.add(k);for(const q of[-1,1])mk(g,.09,2.1,.09,'#ffd23c',q*2.2,-.45,0,.02);return g}
