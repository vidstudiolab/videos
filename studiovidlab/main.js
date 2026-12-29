import * as T from 'three';import * as L from './lib.js';import * as K from './city.js';
const {B,G:Gp,mk,cl,lp,ez,eo,bk,sg,tex,sign,makeChar,textBubble,dotsBubble,billboard,MAT,rr,R,pick,seed,F}=L;
await document.fonts.load('40px LG');await document.fonts.ready;
const TM=await(await fetch('timing.json')).json();const W=1080,H=1920;
const ren=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});ren.setPixelRatio(new URLSearchParams(location.search).get('hq')?1.5:1);ren.setSize(W,H,false);ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.toneMapping=T.NeutralToneMapping;ren.setClearColor(0,0);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(40,W/H,.1,260);
const hemi=new T.HemisphereLight(),sun=new T.DirectionalLight(),fill=new T.DirectionalLight(),pt=new T.PointLight(0xffc070,0,14,1.6),pt2=new T.PointLight(0x9fd0ff,0,7,1.6);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-15,right:15,top:17,bottom:-15,near:1,far:90});sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;sun.shadow.radius=5;sc.add(hemi,sun,sun.target,fill,fill.target,pt,pt2);
const grad=(a,b,c)=>tex(8,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(.45,b);g.addColorStop(.75,c);x.fillStyle=g;x.fillRect(0,0,w,h)});
const PR={
 morn:{bg:grad('#5fa9e6','#a9d6f2','#ffe6c4'),fog:'#c9ddea',sun:'#ffe2b4',si:2.9,sp:[-6,14,12],hs:'#cfe6ff',hg:'#b99c86',hi:1.7,a:.12,l:.1,f:.45,ex:1},
 noon:{bg:grad('#3f97e8','#8ccaf6','#d8f0fb'),fog:'#b9dcf3',sun:'#fff3dc',si:3.0,sp:[6,15,12],hs:'#d8ecff',hg:'#b8a48e',hi:1.75,a:.08,l:.05,f:.45,ex:1},
 gold:{bg:grad('#6d86c8','#f3b98a','#ffd9a0'),fog:'#f3c79c',sun:'#ffbd72',si:3.0,sp:[-6,12,13],hs:'#ffdcc6',hg:'#b48c86',hi:1.55,a:.5,l:.4,f:.9,ex:1},
 dusk:{bg:grad('#1c2358','#57438f','#e08a86'),fog:'#6d5694',sun:'#a99cff',si:1.0,sp:[8,13,12],hs:'#8f8ae0',hg:'#5a4668',hi:1.35,a:1.5,l:3,f:.5,ex:1.08},
 room:{bg:grad('#20263f','#20263f','#20263f'),fog:'#20263f',sun:'#ffdcae',si:2.0,sp:[-4,9,8],hs:'#ffe9d0',hg:'#a87d62',hi:1.25,a:1.2,l:2.4,f:.35,ex:1},
 bed:{bg:grad('#20263f','#20263f','#20263f'),fog:'#20263f',sun:'#9fb4ff',si:.7,sp:[5,9,7],hs:'#9a94d8',hg:'#6a5070',hi:1.35,a:1.2,l:2.6,f:.25,ex:1.05},
 evil:{bg:grad('#3a0f28','#a82b35','#ff8a4a'),fog:'#b8413c',sun:'#ff9a5a',si:2.8,sp:[-8,10,9],hs:'#ff9a90',hg:'#7a3048',hi:1.7,a:1.2,l:1.5,f:.4,ex:1}};
function light(n,tx,ty,tz){const p=PR[n];sc.background=p.bg;sc.fog.color.set(p.fog);sun.color.set(p.sun);sun.intensity=p.si;sun.target.position.set(tx,ty,tz);{const day=['morn','noon','gold'].includes(n),sx=day?(tx>1?-1:tx<-1?1:-1)*Math.abs(p.sp[0]):p.sp[0],back=cam.position.z<tz?-1:1;sun.position.set(tx+sx*1.8,ty+p.sp[1]*1.8,tz+p.sp[2]*1.8*(day?back:1))};hemi.color.set(p.hs);hemi.groundColor.set(p.hg);hemi.intensity=p.hi;MAT.a.emissiveIntensity=p.a;MAT.l.emissiveIntensity=p.l;fill.intensity=p.f;fill.position.copy(cam.position);fill.target.position.set(tx,ty,tz);ren.toneMappingExposure=p.ex*1.1;night=p.a>1;pt.intensity=0;pt2.intensity=0}
let night=false;sc.fog=new T.Fog(0xffffff,40,230);

/* sets */
const street=K.makeStreet();sc.add(street);
const train=K.makeTrain();sc.add(train);
const cars=[['#f5b921',1],['#d8483e',0],['#3f86c9',0],['#f5b921',1],['#f1efe8',0],['#5a9e6b',0]].map(([c,t])=>{const o=K.carB(c,t);sc.add(o);return o});
seed(5);const clouds=[];for(let i=0;i<9;i++){const b=new B();for(let k=0;k<5;k++)b.box(rr(-4,4),rr(-.6,.8),rr(-1.5,1.5),rr(3.5,6),rr(1.3,2.2),rr(2.5,4),'#ffffff',{r:.55});const o=b.build(false);o.traverse(m=>{if(m.isMesh){m.material=new T.MeshStandardMaterial({color:0xffffff,roughness:1,emissive:0xffffff,emissiveIntensity:.18,fog:false});m.receiveShadow=false}});o.position.set(rr(-34,34),rr(26,40),rr(-95,-55));o.userData.x=o.position.x;sc.add(o);clouds.push(o)}
const leafM=['#e8892f','#d9502c','#f0b03a'].map(c=>new T.MeshStandardMaterial({color:c,roughness:.8,side:T.DoubleSide}));const leaves=[...Array(46)].map((_,i)=>{const m=new T.Mesh(new T.PlaneGeometry(.17,.13),leafM[i%3]);m.userData=[rr(-7,7),rr(0,9),rr(-26,2),rr(.5,1),rr(0,6)];sc.add(m);return m});
const pg=(()=>{const b=new B();b.box(0,.12,0,.2,.2,.36,'#8791a3',{r:.07});b.box(0,.28,.16,.13,.16,.14,'#5d6a86',{r:.05});b.box(0,.33,.25,.05,.04,.08,'#f2b63d');b.box(0,.2,-.24,.14,.05,.2,'#5d6a86');for(const s of[-1,1])b.box(s*.05,0,.02,.03,.12,.03,'#e8785a');return b.build()})();const pigeons=[...Array(6)].map((_,i)=>{const o=pg.clone();sc.add(o);o.userData=[rr(5.4,7.4)*(i%2?1:-1),rr(-9,-4.4),rr(0,6)];return o});
// dog
const dog=new T.Group();{mk(dog,.36,.36,.78,'#c98a4b',0,.48,0,.1);const h=mk(dog,.42,.4,.42,'#c98a4b',0,.82,.44,.09);mk(dog,.24,.18,.18,'#f3e3c8',0,.76,.7,.05);mk(dog,.1,.08,.06,'#1b1518',0,.82,.8,.02);for(const s of[-1,1]){mk(dog,.1,.24,.16,'#7a4a2a',s*.24,.86,.4,.04);mk(dog,.06,.08,.03,'#1b1518',s*.11,.9,.655,.01)}dog.legs=[[-.12,.26],[.12,.26],[-.12,-.28],[.12,-.28]].map(([x,z])=>{const g=Gp(dog,x,.34,z);mk(g,.12,.34,.13,'#c98a4b',0,-.17,0,.04);return g});dog.tail=Gp(dog,0,.6,-.38);mk(dog.tail,.09,.32,.09,'#c98a4b',0,.14,0,.04);mk(dog,.4,.1,.12,'#3f86c9',0,.66,.28,.03)}sc.add(dog);

/* actors */
const hero={skin:'#f0c39c',shirt:'#1f9e96',hood:'#17827c',sleeve:'#1f9e96',pants:'#3a4668',shoe:'#f4efe4',hair:'messy',hc:'#c9542a',brow:'#9c3d1c',brace:1,fr:1,pack:'#e0a03a'};
const samO={skin:'#8a5536',shirt:'#6a3fa8',inner:'#f1e9da',jacket:1,trim:'#f2c14e',sleeve:'#f1e9da',pants:'#26304a',shoe:'#e8483e',hair:'beanie',hat:'#f2b22e',hat2:'#d9931c',hc:'#1c1516',brow:'#1c1516',brace:1};
const Hh=makeChar(hero),H2=makeChar(hero),Sm=makeChar(samO);sc.add(Hh.root,H2.root,Sm.root);
seed(21);const sk=['#f0c39c','#8a5536','#d9a07a','#5f3a28','#f5d3b3'],XO=[
 {hair:'bun',hc:'#3a2418',shirt:'#e8584f',pants:'#2f3a55',scarf:'#f2c14e',skin:sk[4]},{hair:'short',hc:'#1c1516',shirt:'#3f7fb5',pants:'#4a4038',skin:sk[3],glasses:1},{hair:'long',hc:'#e0b050',shirt:'#56976a',pants:'#3a3550',skin:sk[0]},{hair:'cap',hat:'#d1495b',hc:'#4a2c1c',shirt:'#f1e9da',pants:'#3a4668',skin:sk[2],apron:'#c8372d'},
 {hair:'afro',hc:'#241815',shirt:'#f2a63d',pants:'#2f4a4a',skin:sk[1]},{hair:'short',hc:'#d8d8dc',beard:'#d8d8dc',shirt:'#5b4a78',pants:'#3a3a40',skin:sk[0],glasses:1},{hair:'long',hc:'#241815',shirt:'#d96a9a',pants:'#e9dcc4',skin:sk[2]},{hair:'bun',hc:'#c9c9d0',shirt:'#8e5ea8',pants:'#4a4058',skin:sk[4],glasses:1,scarf:'#7cc3b5'},{hair:'cap',hat:'#2f6b4f',hc:'#8a4a2a',shirt:'#c9875a',pants:'#3a4668',skin:sk[0]}];
const X=XO.map(o=>makeChar({shoe:'#3a2c2a',...o}));X.forEach(x=>sc.add(x.root));

/* bubbles */
const TB={};const tb=(k,...a)=>{TB[k]=textBubble(...a);sc.add(TB[k])};
tb('way','ON MY WAY!','#ffffff');tb('lol','LOL','#58c26a','#fff');tb('hot','HOT DOGS!','#ffd95a');tb('woof','WOOF','#ffffff');tb('done',"WE'RE DONE!",'#ff4a4a','#fff',1.25);tb('sorry',"I'M SORRY.",'#3b8bff','#fff',1.1);
const D4=[0,1,2,3,4].map(()=>{const d=dotsBubble();sc.add(d);return d});
// final message : never readable
const fin=new T.Group();{const m=new T.Mesh(new T.PlaneGeometry(1,1));fin.b=L.mk(fin,2.5,1.3,.26,'#ffffff',0,.86,0,.13);fin.b.material=new T.MeshStandardMaterial({color:0xffffff,roughness:.35,emissive:0xffffff,emissiveIntensity:.35});for(const[x,y,r]of[[-.16,.12,.1],[-.05,-.05,.055]]){const s=new T.Mesh(new T.SphereGeometry(r,14,10),fin.b.material);s.position.set(x,y,0);fin.add(s)}const t=tex(500,260,(x)=>{x.filter='blur(13px)';x.fillStyle='#33415c';[[60,60,130],[215,60,90],[330,60,110],[60,130,90],[175,130,190],[60,200,150],[235,200,70]].forEach(([a,b,c])=>x.fillRect(a,b-18,c,34))});fin.p=new T.Mesh(new T.PlaneGeometry(2.5,1.3),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}));fin.p.position.set(0,.86,.135);fin.add(fin.p)}sc.add(fin);

/* rooms */
const faces=(x,W,H)=>{x.fillStyle='#8fd0ea';x.fillRect(0,0,W,H);x.fillStyle='#7cb86a';x.fillRect(0,H*.7,W,H);const f=(cx,sk,ha,sh)=>{x.fillStyle=sh;x.fillRect(cx-60,H*.6,120,H*.4);x.fillStyle=sk;x.beginPath();x.roundRect(cx-52,H*.26,104,100,12);x.fill();x.fillStyle=ha;x.beginPath();x.roundRect(cx-56,H*.17,112,42,14);x.fill();x.fillStyle='#1b1518';x.beginPath();x.arc(cx-22,H*.42,7,0,7);x.arc(cx+22,H*.42,7,0,7);x.fill();x.lineWidth=6;x.strokeStyle='#1b1518';x.beginPath();x.arc(cx,H*.48,22,.3,Math.PI-.3);x.stroke()};f(W*.33,'#f0c39c','#c9542a','#1f9e96');f(W*.67,'#8a5536','#f2b22e','#6a3fa8');x.fillStyle='#fff6dc';x.fillRect(0,H-58,W,58);x.fillStyle='#d1345b';x.font=`44px ${F}`;x.textAlign='center';x.fillText('BEST FRIENDS',W/2,H-14)};
const photoT=tex(420,340,faces);
const room=new T.Group();sc.add(room);let photo,slice,sliceB;{const b=new B();b.at(0,0,0);for(let i=0;i<14;i++)b.box(-4.6+i*.7,-.2,1,.68,.2,9,i%2?'#a8683c':'#b5743f');for(let i=0;i<16;i++)b.box(-4.5+i*.6,0,-3,.6,6,.2,i%2?'#d98e5f':'#e09a6a');b.box(0,0,-2.85,9.4,.35,.1,'#f4e7d0');b.box(0,5.4,-2.85,9.4,.25,.14,'#f4e7d0');b.box(-4.7,0,0,.2,6,7,'#c97d50');b.box(4.7,0,0,.2,6,7,'#c97d50');
 b.box(0,0,.4,4.8,.03,3.2,'#3e6e8e',{r:.012});b.box(0,.02,.4,4.3,.03,2.7,'#f0d9a8',{r:.012});
 // sofa
 b.box(0,.12,-2,4.4,.6,1.3,'#3f7a6b',{r:.12});b.box(0,.6,-2.5,4.4,1.0,.4,'#3f7a6b',{r:.14});for(const s of[-1,1]){b.box(s*2.2,.12,-1.95,.45,.95,1.35,'#35685b',{r:.12});b.box(s*1.35,.72,-2.1,.7,.6,.26,s<0?'#f2b63d':'#d9502c',{r:.1,rx:-.25})}
 // window
 b.box(-2.75,2.3,-2.86,1.9,2.2,.1,'#f4e7d0');b.box(-2.75,2.42,-2.82,1.66,1.96,.1,'#1b2450');b.box(-2.75,2.42,-2.79,.08,1.96,.1,'#f4e7d0');b.box(-2.75,3.36,-2.79,1.66,.08,.1,'#f4e7d0');b.sph(-2.35,3.8,-2.78,.16,'#fff3c8',{k:'l'});for(const s of[-1,1])b.box(-2.75+s*1.05,2.1,-2.74,.38,2.5,.12,'#d1495b',{r:.04});b.box(-2.75,4.6,-2.72,2.8,.09,.09,'#5a3a28');for(let i=0;i<4;i++)b.box(-3.4+i*.4,2.42,-2.78,.3,rr(.3,.9),.08,'#2c3668');
 // shelf
 b.box(2.9,.0,-2.6,1.7,3.6,.5,'#7a4a30');for(let k=0;k<4;k++){b.box(2.9,.2+k*.85,-2.5,1.5,.75,.4,'#4a2c1c');for(let i=0;i<6;i++)b.box(2.3+i*.22,.22+k*.85,-2.3,.17,rr(.4,.66),.22,pick(['#e8584f','#3f7fb5','#f2b63d','#56976a','#f1e9da']))}b.cyl(2.6,3.6,-2.55,.2,.15,.3,'#a85f3c');b.sph(2.6,4.1,-2.55,.34,'#4d8a45');
 b.cyl(-4,0,-2.1,.25,.28,.06,'#3a2c2a');b.cyl(-4,0,-2.1,.04,.04,2.4,'#3a2c2a');b.cyl(-4,2.3,-2.1,.28,.5,.55,'#ffdf9e',{k:'l'});
 for(let i=0;i<11;i++){b.box(-4+i*.8,5.05-Math.sin((i%5)/4*Math.PI)*.18,-2.7,.12,.16,.12,['#ff7a59','#ffd257','#58c2a6','#5aa0e8'][i%4],{k:'m'})}
 // coffee table + pizza box
 b.box(0,.62,.9,2.3,.12,1.1,'#7a4a30',{r:.04});for(const s of[-1,1])for(const c of[-1,1])b.box(s*1,0,.9+c*.4,.12,.62,.12,'#5a3420');b.box(0,.74,.9,1.15,.1,.95,'#e9dcc4');b.box(0,.6,.12,1.15,.95,.06,'#e9dcc4',{rx:-1.05});b.cyl(-.85,.74,.8,.11,.09,.34,'#d8322e');b.cyl(.85,.74,1.05,.11,.09,.34,'#3f86c9');
 room.add(b.build());const s=sign('PIZZA',.8,.32,'#e9dcc4','#c8372d');s.position.set(0,1.1,.16);s.rotation.x=-1.05;room.add(s);
 photo=Gp(room,0,3.55,-2.8);mk(photo,1.75,1.45,.1,'#7a3b22',0,-.72,0,.04);const p=new T.Mesh(new T.PlaneGeometry(1.55,1.25),new T.MeshStandardMaterial({map:photoT,emissive:0xffffff,emissiveMap:photoT,emissiveIntensity:.2}));p.position.set(0,-.72,.056);photo.add(p);
 slice=new T.Group();const sh=new T.Shape();sh.moveTo(-.34,.4);sh.quadraticCurveTo(0,.52,.34,.4);sh.lineTo(0,-.5);const sl=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.07,bevelEnabled:false}),new T.MeshStandardMaterial({color:'#f7c548',roughness:.5}));sl.castShadow=true;slice.add(sl);mk(slice,.78,.17,.16,'#c9803c',0,.45,.04,.07);for(const[x,y]of[[-.1,.2],[.13,.12],[0,-.12]]){const q=new T.Mesh(new T.CylinderGeometry(.1,.1,.05,14),new T.MeshStandardMaterial({color:'#c8372d',roughness:.5}));q.rotation.x=Math.PI/2;q.position.set(x,y,.085);slice.add(q)}room.add(slice);room.position.x=300}
const bed=new T.Group();sc.add(bed);{const b=new B();b.at(0,0,0);for(let i=0;i<16;i++)b.box(-4.5+i*.6,0,-1.6,.6,6,.2,i%2?'#4f6390':'#566b9a');b.box(0,-.2,1,9,.2,8,'#8a5a3a');b.box(0,0,.2,3.4,.65,3.6,'#7a4a30',{r:.06});b.box(0,.5,.3,3.2,.4,3.4,'#f1e9da',{r:.14});b.box(0,.62,1.2,3.3,.36,1.9,'#d9502c',{r:.14});b.box(0,.0,-1.35,3.5,2.0,.2,'#6a3f28',{r:.06});b.box(-.6,.9,-1.05,1.1,.7,.3,'#ffffff',{r:.13,rx:-.3});b.box(.6,.9,-1.05,1.1,.7,.3,'#ffffff',{r:.13,rx:-.3});
 b.box(2.35,0,-1,1,.95,.8,'#7a4a30',{r:.04});b.cyl(2.35,.95,-1,.12,.16,.4,'#f2b63d');b.cyl(2.35,1.3,-1,.22,.4,.45,'#ffdf9e',{k:'l'});b.box(-2.6,1.7,-1.45,1.4,.1,.4,'#7a4a30');for(let i=0;i<5;i++)b.box(-3.1+i*.24,1.8,-1.45,.18,rr(.4,.65),.25,pick(['#e8584f','#f2b63d','#56976a','#f1e9da']));b.sph(-2.05,2.0,-1.4,.2,'#e8783e');
 for(let i=0;i<13;i++)b.box(-3.6+i*.6,4.3-Math.sin((i%6)/6*Math.PI)*.3,-1.42,.12,.14,.1,'#ffe0a0',{k:'l'});bed.add(b.build());
 const p=new T.Mesh(new T.PlaneGeometry(1.2,.97),new T.MeshStandardMaterial({map:photoT}));p.position.set(1.9,3.1,-1.48);p.rotation.z=-.06;bed.add(p);const p2=sign('ROCK ON',1.1,1.4,'#e0a03a','#2a1c3a');p2.position.set(-2.2,3.2,-1.48);bed.add(p2);bed.position.x=340}
// window set (reflection)
const win=new T.Group();sc.add(win);let glass;{const b=new B();b.at(0,0,0);seed(9);const wb='#7a4438';b.box(-4.6,0,-.2,4,9,.4,wb);b.box(4.6,0,-.2,4,9,.4,wb);b.box(0,4.35,-.2,5.3,5,.4,wb);b.box(0,0,-.2,5.3,.62,.4,'#24424a');for(let i=0;i<150;i++){const x=rr(2.75,6.4)*(R()<.5?-1:1);b.box(x,rr(.3,6),.0,.4,.15,.05,R()<.5?'#6a382e':'#8a5044')}
 for(const s of[-1,1])b.box(s*2.62,.15,.03,.2,4.3,.3,'#2c5c60');b.box(0,.6,.08,5.3,.14,.4,'#2c5c60');b.box(0,4.25,.03,5.4,.2,.3,'#2c5c60');
 b.box(0,-.15,3,14,.15,6.4,'#c9c0b2');for(let i=0;i<9;i++)b.box(-7+i*1.8,.0,3,.04,.012,6.4,'#a59c8f');b.box(0,-.15,-4,14,.15,7.6,'#8f8a92');
 // things on display, low
 for(let i=0;i<7;i++){const x=-2.2+i*.73;if(Math.abs(x)>.95)b.box(x,.74,-.6,.5,.5,.06,pick(['#e8584f','#3f7fb5','#f2b63d','#56976a','#8e5ea8']),{rx:-.2})}
 // mirrored street behind the glass
 b.box(0,-.15,-14,40,.1,14,'#3f4152');for(let i=0;i<5;i++){const x=-12+i*6;b.box(x,0,-22,5.8,rr(9,13),3,pick(['#6d4a55','#75606a','#5d6078','#7a5a50']));for(let f=0;f<3;f++)for(let k=-1;k<=1;k++)b.box(x+k*1.7,1.4+f*3,-20.5,1,1.6,.1,'#ffe2b0',{k:R()<.6?'a':'b'})}
 for(const x of[-4.4,4.6]){b.cyl(x,0,-9,.07,.09,4,'#24303a');b.box(x,3.9,-9,.4,.5,.4,'#fff1cc',{k:'l'})}
 for(const x of[-3.6,3.5]){b.cyl(x,.0,.7,.34,.26,.55,'#a85f3c');b.sph(x,.95,.7,.46,'#4d8a45')}
 for(const x of[-3.2,3.2]){b.box(x,3.3,.25,.12,.12,.5,'#24303a');b.box(x,2.95,.45,.3,.42,.3,'#fff1cc',{k:'l',r:.06})}
 win.add(b.build());glass=new T.Mesh(new T.PlaneGeometry(5.2,3.6),new T.MeshStandardMaterial({color:'#2a3f78',transparent:true,opacity:.34,roughness:.1}));glass.position.set(0,2.5,.02);win.add(glass);for(const x of[-1.7,-.9]){const g=new T.Mesh(new T.PlaneGeometry(.35,4.4),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.07}));g.position.set(x,2.5,.03);g.rotation.z=-.4;win.add(g)}
 const s=sign('RECORDS',3.4,.75,'#2c5c60','#ffe9b8',{e:.5});s.position.set(0,4.95,.08);win.add(s);const cs=sign('CLOSED',.95,.42,'#c8372d','#fff',{e:.3});cs.position.set(1.95,1.65,.06);cs.rotation.z=.05;win.add(cs);win.position.x=380}
// extra props
const menu=new T.Group();{mk(menu,1.15,1.35,.06,'#8c2f3b',0,0,0,.03);const s=sign('MENU',.95,.36,'#8c2f3b','#ffe9b8',{e:.2});s.position.set(0,.3,.034);menu.add(s);const q=tex(200,140,x=>{x.fillStyle='#8c2f3b';x.fillRect(0,0,200,140);x.fillStyle='#ffe9b8';for(let i=0;i<5;i++)x.fillRect(30,14+i*26,140-(i%2)*40,8)});const m=new T.Mesh(new T.PlaneGeometry(.95,.66),new T.MeshStandardMaterial({map:q}));m.position.set(0,-.28,.034);menu.add(m)}sc.add(menu);
const chairG=()=>{const g=new T.Group();mk(g,.8,.09,.75,'#2c6e63',0,.98,0,.03);mk(g,.8,.8,.08,'#2c6e63',0,1.4,-.38,.03);for(const s of[-1,1])for(const c of[-1,1])mk(g,.08,.96,.08,'#24303a',s*.33,.48,c*.3,.02);sc.add(g);return g};const chair=[chairG(),chairG()];
const plate=new T.Group();{const c=new T.Mesh(new T.CylinderGeometry(.34,.26,.06,24),new T.MeshStandardMaterial({color:'#fff'}));plate.add(c);mk(plate,.46,.1,.3,'#d99a4e',0,.08,0,.04);mk(plate,.5,.05,.33,'#5fae4e',0,.14,0,.02);mk(plate,.46,.12,.3,'#e8b46a',0,.21,0,.05)}sc.add(plate);
const plate2=plate.clone();sc.add(plate2);
const brc=new T.Group();{const t=new T.Mesh(new T.TorusGeometry(.2,.055,12,30),new T.MeshStandardMaterial({color:'#ff2f6d',roughness:.4,emissive:'#ff2f6d',emissiveIntensity:.2}));t.castShadow=true;brc.add(t);mk(brc,.15,.13,.13,'#ffe14a',0,-.2,.02,.04)}sc.add(brc);
// scroll
const scroll=new T.Group();{const LS=['THINGS I HATE','ABOUT MAX','1. PIZZA THIEF','2. CHEWS TOO LOUD','3. HIS SHOES','4. PIZZA THIEF (AGAIN)','5. HIS JOKES','6. BREATHES WEIRD','7. HIS FACE','8. PIZZA. THIEF.','9. EVERYTHING ELSE','10. SEE NEXT PAGE'];const t=tex(700,1800,(x,w,h)=>{x.fillStyle='#fbf1d9';x.fillRect(0,0,w,h);x.textAlign='center';x.textBaseline='middle';LS.forEach((l,i)=>{let s=i<2?96:74;x.font=`${s}px ${F}`;const m=x.measureText(l).width;if(m>620)s*=620/m;x.font=`${s}px ${F}`;x.fillStyle=i<2?'#c8232c':'#2a1c20';x.fillText(l,w/2,90+i*146)});x.fillStyle='#d9c49a';x.fillRect(0,0,16,h);x.fillRect(w-16,0,16,h)});t.wrapT=T.ClampToEdgeWrapping;scroll.t=t;scroll.m=new T.Mesh(new T.PlaneGeometry(3.1,1),new T.MeshStandardMaterial({map:t,roughness:.8,side:T.DoubleSide}));scroll.m.receiveShadow=true;scroll.add(scroll.m);scroll.r=new T.Mesh(new T.CylinderGeometry(.42,.42,3.15,24),new T.MeshStandardMaterial({color:'#efdcb0',roughness:.8}));scroll.r.rotation.z=Math.PI/2;scroll.r.castShadow=true;scroll.add(scroll.r)}sc.add(scroll);

/* big phone */
const PH=new T.Group();const pc=document.createElement('canvas');pc.width=600;pc.height=1260;const px=pc.getContext('2d'),ptx=new T.CanvasTexture(pc);ptx.colorSpace=T.SRGBColorSpace;let thumb;{mk(PH,1.12,2.3,.12,'#1c202a',0,0,0,.1);const s=new T.Mesh(new T.PlaneGeometry(1.03,2.163),new T.MeshBasicMaterial({map:ptx,toneMapped:false}));s.position.z=.066;PH.add(s);thumb=new T.Group();mk(thumb,.3,.72,.26,hero.skin,0,-.3,0,.11);mk(thumb,.2,.22,.04,'#ffe3cf',0,-.09,.125,.02);mk(thumb,.42,.7,.36,hero.sleeve,.02,-.95,0,.08);PH.add(thumb);for(let i=0;i<4;i++){mk(PH,.2,.24,.24,hero.skin,-.6,-.15-i*.27,-.02,.09)}}sc.add(PH);
const wrap=(x,s,mw)=>{const o=[];let l='';for(const w of s.split(' ')){const q=l?l+' '+w:w;if(x.measureText(q).width>mw&&l){o.push(l);l=w}else l=q}if(l)o.push(l);return o};
let pk='';function phoneUI(o){const k=JSON.stringify(o);if(k===pk)return;pk=k;const x=px;x.textBaseline='alphabetic';x.fillStyle='#f3f6fb';x.fillRect(0,0,600,1260);x.fillStyle='#fff';x.fillRect(0,0,600,190);x.fillStyle='#d5dbe6';x.fillRect(0,188,600,3);x.fillStyle='#1c2430';x.font=`34px ${F}`;x.textAlign='left';x.fillText(o.clock,34,54);x.fillRect(520,28,46,24);
 x.save();x.beginPath();x.arc(92,122,48,0,7);x.clip();x.fillStyle='#b9a2e0';x.fillRect(40,60,110,130);x.fillStyle='#8a5536';x.fillRect(58,96,68,60);x.fillStyle='#f2b22e';x.fillRect(54,78,76,28);x.fillStyle='#1b1518';x.beginPath();x.arc(79,122,6,0,7);x.arc(106,122,6,0,7);x.fill();x.restore();
 x.fillStyle='#1c2430';x.font=`54px ${F}`;x.fillText('SAM',160,128);x.font=`30px ${F}`;x.fillStyle='#d1345b';x.fillText('BEST FRIEND',160,166);
 const msg=(txt,y,me,col)=>{x.font=`46px ${F}`;const l=wrap(x,txt,370),w=Math.max(...l.map(s=>x.measureText(s).width))+56,h=l.length*56+36;x.fillStyle=col||(me?'#3b8bff':'#dfe5ef');x.beginPath();x.roundRect(me?570-w:30,y,w,h,30);x.fill();x.fillStyle=me?'#fff':'#1c2430';x.textAlign='left';l.forEach((s,i)=>x.fillText(s,(me?570-w:30)+28,y+64+i*56));return y+h+24};
 let y=230;y=msg('THAT WAS MY SLICE!',y,0);y=msg('YOU ATE FIVE!',y,1);y=msg("WE'RE DONE.",y,0,'#ffb3b3');
 if(o.sent){x.save();const a=o.sent;x.translate(570,y+110);x.scale(a,a);x.translate(-570,-y-110);msg("I'm sorry. Are we still friends?",y,1);x.restore();if(o.deliv){x.fillStyle='#7a869c';x.font=`32px ${F}`;x.textAlign='right';x.fillText('DELIVERED',566,y+240)}}
 // input
 x.fillStyle='#fff';x.fillRect(0,985,600,275);x.fillStyle='#d5dbe6';x.fillRect(0,985,600,3);x.fillStyle=o.warn?'#fff0c9':'#eef2f8';x.beginPath();x.roundRect(24,1010,430,190,34);x.fill();x.lineWidth=o.warn?9:3;x.strokeStyle=o.warn?'#ff3b3b':'#c4cddb';x.stroke();
 x.textAlign='left';x.font=`46px ${F}`;if(o.txt){x.fillStyle='#1c2430';wrap(x,o.txt,390).forEach((s,i)=>x.fillText(s,48,1070+i*54));}else{x.fillStyle='#9aa6ba';x.fillText('Message...',48,1070)}
 x.save();x.translate(525,1105);const b=o.btn||1;x.scale(b,b);x.fillStyle=o.txt?'#3b8bff':'#b9c4d6';x.beginPath();x.arc(0,0,56,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.moveTo(-22,-28);x.lineTo(34,0);x.lineTo(-22,28);x.lineTo(-10,0);x.fill();x.restore();x.textAlign='center';x.fillStyle='#3b8bff';x.font=`30px ${F}`;x.fillText('SEND',525,1200);ptx.needsUpdate=true}

/* timing */
const WD=[],ST={},EN={};TM.lines.forEach((l,i)=>{ST[l.shot]=i?l.start-.12:0;l.words.forEach(([w,a,e],j)=>WD.push({s:l.shot,w,a,b:j+1<l.words.length?l.words[j+1][1]:l.end+.22}))});
const wt=(s,k,n=0)=>{const q=WD.filter(w=>w.s===s&&w.w.toLowerCase().replace(/[^a-z]/g,'')===k)[n];if(!q)throw Error('word '+s+k);return q.a};
const T0=(s)=>ST[s];
/* ambient life */
function life(t,o={}){street.visible=true;const zn=o.zn??-9;train.visible=true;train.position.set(lp(-52,40,((t*.13+(o.tr||0))%1)),8,-62);
 cars.forEach((c,i)=>{const dir=i%2?1:-1,sp=[5.5,6.2,4.8,5.8,6.5,5.2][i],L=95;let q=((t*sp+i*L/6*1.7+(o.co||0))%L);c.position.set(dir*2.1,0,dir>0?14-q:-78+q);c.rotation.y=dir>0?Math.PI:0;c.visible=o.cars!==false&&(c.position.z<(o.cz??3))});
 clouds.forEach((c,i)=>{c.visible=true;c.position.x=c.userData.x+t*.5});
 leaves.forEach((m,i)=>{const[x,y,z,s,p]=m.userData;const q=((y-t*s*1.2)%9+9)%9;m.position.set(x+Math.sin(t*1.3+p)*.7,q+.17,z);m.visible=m.position.distanceTo(cam.position)>7;m.rotation.set(t*2+p,t*1.4+p,p)});
 pigeons.forEach((m,i)=>{const[x,z,p]=m.userData;m.visible=z<(o.pz??-2);m.position.set(x+Math.sin(t*.6+p)*.3,.15,z);m.rotation.set(Math.max(0,Math.sin(t*5+p))*.35,p,0)});
 const no=o.no||[];X.forEach((x,i)=>{if(no.includes(i))return;const s=i%2?1:-1,dir=i%3?1:-1,L=46,q=(t*(1.1+i*.07)+i*13.7)%L,z=dir>0?zn-L+q:zn-q;x.pose({x:s*(5.75+(i%3)*.62),y:.15,z,ry:dir>0?0:Math.PI,walk:t*7+i,t,f:{m:i%2?'smile':'flat'},phone:i%4===1?0:null,R:i%4===1?[-.5,.05,-1.5]:null})});
 if(o.dog!==false){dog.visible=true;dog.position.set(-5.6,.15,-11-((t*1.2)%20));dog.rotation.y=Math.PI;dogA(t)}}
const dogA=t=>{dog.legs.forEach((l,i)=>l.rotation.x=Math.sin(t*11+(i%3?Math.PI:0))*.5);dog.tail.rotation.set(-.6,0,Math.sin(t*16)*.5)};
const C=(a,b,f=40,r=0)=>{cam.position.set(...a);cam.up.set(0,1,0);cam.fov=f;cam.near=.1;cam.updateProjectionMatrix();cam.lookAt(...b);if(r)cam.rotateZ(r);cam.updateMatrixWorld()};
const mix=(a,b,u)=>a.map((v,i)=>lp(v,b[i],u));
const blink=(t,f)=>((t%2.7)<.11&&(!f.e||f.e==='open'||f.e==='wide'))?{...f,e:'closed'}:f;
const hs=(p)=>Hh.pose({...p,f:blink(p.t+.9,p.f||{})}),ss=(p)=>Sm.pose({...p,f:blink(p.t,p.f||{})});
const put=(o,x,y,z,s=1)=>{o.visible=s>.001;o.position.set(x,y,z);o.scale.setScalar(Math.max(.001,s));return o};
const PHO=[-.62,.02,-1.35,0,.25];// arm holding the phone
function phone(o,p={}){PH.visible=true;phoneUI(o);PH.quaternion.copy(cam.quaternion);const f=new T.Vector3(p.x||0,p.y||0,-(p.d||3.6)).applyQuaternion(cam.quaternion);PH.position.copy(cam.position).add(f);PH.rotateZ(p.rz||0);PH.rotateX(p.rx||0);PH.rotateY(p.ry||0);thumb.position.set(...(p.th||[.5,-1.2,.3]));thumb.rotation.z=.32;OVP=true}
let OVP=false,LAB=null;
const TOP=.15;
const SH=[];const shot=(id,a,b,f)=>SH.push({id,a,b,f});
/* 1 : hook */
shot(1,0,T0(2),(l,u,t)=>{C([5.6,1.25,5.6-u*.3],[5.6,1.3,-3],40);light('noon',5.5,0,-1);life(t,{zn:-9,co:20});
 ss({x:6.4,y:TOP,z:-2.5,ry:-.15,t,d:1.12,phone:0,R:PHO,hx:.2,hy:-.05,f:{gy:.8,m:'sad',br:.7},L:[0,.06,-.15]});
 hs({x:5.12,y:TOP,z:.9,ry:.4,t,phone:0,R:PHO,hy:l<.9?lp(.9,-.15,ez(sg(l,.55,.9))):-.15,f:{m:'wavy',br:1,e:'wide',gx:l<.7?1:0},L:[-.1,.1,-.3]})});
/* 2 : the fight */
shot(2,T0(2),T0(3),(l,u,t)=>{room.visible=true;const h=wt(2,'pizza')-T0(2)-.15,fl=sg(l,h-.35,h),hit=l>=h;C(mix([300,2.3,9.6],[300,2.45,8.8],ez(u)),[300,2.15,-1],40,hit?Math.sin(l*60)*.02*(1-sg(l,h,h+.35)):0);light('room',300,0,0);pt.position.set(296,2.6,-1.6);pt.intensity=14;
 const tug=Math.sin(l*13)*.09*(hit?0:1),fa=hit?{m:'o',e:'wide',gy:-.8,br:.5}:{m:'shout',br:-1};
 const jab=Math.sin(l*17)*.12;
 hs({x:298.85+tug,y:0,z:-.35,ry:hit?.75:1.05,lean:hit?0:.12,t,f:{...fa,gx:hit?.8:.4},L:hit?[-.3,.3,-.6]:[-1.45+jab,.0,-.1],R:[-.2,.25,-1],hop:Math.abs(jab)*.5});
 ss({x:301.15+tug,y:0,z:-.35,ry:hit?-.75:-1.05,lean:hit?0:.12,t,f:{...fa,gx:hit?-.8:-.4},R:hit?[-.3,.3,-.6]:[-1.45-jab,.0,-.1],L:[-.2,.25,-1],hop:Math.abs(jab)*.4});
 slice.visible=true;if(!hit){const q=fl;slice.position.set(tug*1.4,lp(2.02,3.1,eo(q)),lp(.0,-2.6,q));slice.rotation.set(0,0,q*9);slice.scale.setScalar(lp(1,.95,q))}else{const d=sg(l,h+.15,h+1.1);slice.position.set(.15,3.1-ez(d)*.75,-2.68);slice.rotation.set(0,0,9.2+d*.3);slice.scale.set(.98,.98,.7)}
 photo.rotation.z=hit?-.3*Math.exp(-(l-h)*2.6)*Math.cos((l-h)*13)-.2*sg(l,h,h+.2):0;
 if(l>.5&&l<h){put(TB.done,300.15,3.2,.2,bk(sg(l,.5,.72))*.84);billboard(TB.done,cam)}});
/* 3 : the rule, wide shot of the street */
shot(3,T0(3),T0(4),(l,u,t)=>{const d=wt(3,'float')-T0(3),m=wt(3,'see')-T0(3)-.25,v=ez(sg(l,0,2.4));C(mix([.6,9.5,10],[.2,2.7,3.4],v),mix([.3,3.8,-24],[.1,2.55,-8],v),lp(52,46,v));light('morn',0,0,-7);life(t,{zn:-14,no:[0,1,3,4],co:52,cz:-14,dog:false,pz:-9});
 const w=(a,b)=>lp(a,b,sg(l,0,3.9)),z=-6.6;const A=[[0,w(-2.4,-1.05),z+.5,1,'way'],[1,w(2.6,1.3),z-.3,-1,'lol'],[4,-.1+w(-1.5,.3),z-3.2,1,'woof']];
 X[0].pose({x:A[0][1],y:0,z:A[0][2],ry:.75,walk:t*8,t,phone:0,R:PHO,hx:.1,f:l>m?{e:'happy',m:'open'}:{gy:.6}});X[1].pose({x:A[1][1],y:0,z:A[1][2],ry:-.75,walk:t*8+1,t,phone:0,R:PHO,hx:.1,f:l>m?{e:'happy',m:'open'}:{gy:.6}});
 dog.visible=true;dog.position.set(w(1.6,.05),0,z+1.7);dog.rotation.y=-.35;dogA(t);X[3].pose({x:5.6,y:TOP,z:-9.4,ry:-.9,t,f:{e:'happy',m:'open'},R:[-2.6+Math.sin(t*8)*.3,.2,-.2]});X[4].pose({x:-5.9,y:TOP,z:-9.5,ry:.7,t,phone:0,R:PHO,f:{gy:.5}});
 [[A[0][1],2.95,A[0][2],'way',0],[A[1][1],2.62,A[1][2],'lol',.12],[dog.position.x,1.18,dog.position.z+.3,'woof',.35],[5.6,2.75,-9.4,'hot',.2],[-5.9,2.9,-9.5,null,0]].forEach(([x,y,zz,k,dl],i)=>{const big=i===2?.8:1.05,p=sg(l,m+dl,m+dl+.22),b=D4[i];if(p<=0||!k){put(b,x,y,zz,bk(sg(l,.12+i*.07,.4+i*.07))*big);b.anim(t+i*.3,{});billboard(b,cam)}else{const q=TB[k];put(q,x,y,zz,bk(p)*big*(k==='way'?.8:.98));billboard(q,cam)}})});
/* 4 : typing sorry */
const c4=wt(4,'typed')-.1;
const bedS=(t,f,p={})=>{bed.visible=true;light('bed',340,0,0);pt.position.set(342.2,2.3,-.2);pt.intensity=11;pt2.position.set(340,1.6,2.2);pt2.intensity=1.6;hs({x:340,y:.42,z:-.1,sit:1,t,phone:0,R:[-.75,-.02,-1.25,0,.35],L:[-.6,.1,-.9],hx:.12,f,...p})};
shot(4,T0(4),c4,(l,u,t)=>{C([340.2,2.15,5.6-u*.3],[340,1.72,0],33);bedS(t,{gy:.5,br:1,m:'sad'})});
const SORRY="I'm sorry. Are we still friends?";
shot(4.5,c4,T0(5),(l,u,t)=>{C([340.6,2.4,4.6],[339.4,2.3,-1],38);bedS(t,{});Hh.root.visible=false;const a=wt(4,'im')-c4,b=wt(4,'friends')+.4-c4,n=Math.round(SORRY.length*sg(l,a,b)),done=sg(l,b,b+.45);phone({clock:'11:42 PM',txt:SORRY.slice(0,n)},{d:lp(4.2,3.95,ez(u)),rz:.03,y:.02,th:done>0?[lp(.05,.5,ez(done)),lp(-1.0,-.98,done)+Math.sin(l*9)*.015,.3]:[.05+Math.sin(l*21)*.22,-1.05+Math.abs(Math.sin(l*27))*.07,.3]})});
/* 5 : next morning */
const S5=(t,pop=1)=>{ss({x:6.4,y:TOP,z:-2.5,ry:-.3,t,d:pop,phone:0,R:PHO,hx:.2,f:{gy:.8,m:'flat',br:.5}})};
shot(5,T0(5),T0(6),(l,u,t)=>{const p=wt(5,'typing')-T0(5)-.1;C([5.6,1.25,5.8-u*.3],[5.6,1.3,-3],40);light('morn',5.5,0,-1);life(t,{zn:-8,co:5,tr:.4});S5(t,Math.max(.001,bk(sg(l,p,p+.28))));
 K5(t,l>p?{e:l>p+.7?'happy':'wide',m:'open',by:1}:{e:'open',m:'flat',gx:.8,br:.5},l>p?.0:.75,l>p?Math.abs(Math.sin((l-p)*9))*.045*(1-sg(l,p,p+1.4)):0);LAB=['8:00 AM',sg(l,.05,.3)]});
const K5=(t,f,hy,hop,d)=>hs({x:5.1,y:TOP,z:1.1,ry:.3,t,hop,hy,f,d,phone:0,R:PHO,L:[-.2,.1,-.4]});
/* 6 : noon at the cafe */
const cafe=(t,o={})=>{put(chair[0],-5.2,TOP,-4.05);put(chair[1],-6.35,TOP,.25);put(plate,-5.45,1.16,-2.95);
 ss({x:-5.2,y:.55,z:-4.0,sit:1,t,d:1,phone:0,R:[-.75,.0,-1.25,0,.35],L:[-.95,.05,-.7],hx:.16,f:{gy:.7,m:Math.sin(t*14)>0?'flat':'smile',br:.3},...o})};
const cafeH=(t,f,o={})=>{hs({x:-6.35,y:.55,z:.3,ry:o.ry??.1,sit:1,t,L:[-1.05,-.12,-.95],R:[-1.05,-.12,-.95],f,hy:o.hy||0,d:o.d});menu.visible=true;const r=o.ry??.1;menu.position.set(-6.35+Math.sin(r)*.92,1.5+(o.my||0),.3+Math.cos(r)*.92);menu.rotation.set(-.12,r,0);menu.scale.setScalar(.84)};
shot(6,T0(6),T0(7),(l,u,t)=>{C([-5.8,1.5,5.4-u*.3],[-5.8,1.6,-4],40);light('noon',-6,0,-2);life(t,{zn:-12,co:38,tr:.1,dog:true});cafe(t);const s=wt(6,'still')-T0(6);cafeH(t,{e:l<s?'open':'half',gx:l<s?-1:.9,gy:0,br:l<s?0:-.4,m:'flat',by:.4},{hy:l<s?0:.45,my:-Math.abs(Math.sin(l*1.6))*.1});LAB=['12:00 PM',sg(l,.05,.3)]});
/* 7 : four hours ? */
const c7=wt(7,'say')-.05;
shot(7,T0(7),c7,(l,u,t)=>{C([-5.05,2.5,2.3-u*.2],[-5.2,2.45,-4],38);menu.visible=false;light('noon',-6,0,-2);life(t,{zn:-12,co:38,tr:.1});const st=(l%.9)<.5;cafe(t,{hx:.12,hz:Math.sin(t*3)*.05,f:st?{gy:.7,m:'flat',br:.6}:{gy:-.2,gx:.6,m:'wavy',br:1}});D4;});
shot(7.5,c7,T0(8),(l,u,t)=>{C([-6.15,2.2,4.8-u*.2],[-6.35,2.05,.3],38);light('noon',-6,0,-2);life(t,{zn:-12,co:44,tr:.1});cafe(t);Sm.root.visible=false;cafeH(t,{e:'wide',br:-.7,m:'teeth',gx:-.4},{ry:.12,my:-.25,hy:Math.sin(l*18)*.04})});
/* 8 : the list */
shot(8,T0(8),T0(9),(l,u,t)=>{const k=ez(sg(l,.25,3.0));C(mix([0,5.4,5.5],[0,4.9,5.2],u),[0,.75,-3.4],46);light('evil',0,0,-3);life(t,{zn:-16,cars:false,dog:false,no:[0,1,2,3,4,5,6,7,8]});
 ss({x:0,y:.55,z:-6.3,ry:0,t,s:1.25,R:[-1.0,-.05,-.5],L:[-1.0,-.05,-.5],tz:Math.sin(l*7)*.05,hz:Math.sin(l*7)*.07,f:{e:'half',br:-1,m:l>1.9?'shout':'grin'}});
 const len=lp(.6,10.3,k),z0=-5.0;scroll.visible=true;scroll.m.rotation.set(-Math.PI/2+.05,0,0);scroll.m.scale.set(1,len,1);scroll.m.position.set(0,.34+.0*len,z0+len/2);scroll.t.repeat.set(1,Math.min(1,len/8));scroll.t.offset.set(0,1-Math.min(1,len/8));scroll.r.position.set(0,.45,z0+len);scroll.r.rotation.set(len*2,0,Math.PI/2)});
/* 9 : giving the bracelet back */
const c9=wt(9,'gave')-.1;
const nineCam=()=>{};
shot(9,T0(9),c9+1.05,(l,u,t)=>{light('gold',5.6,0,-12);C([5.4,1.0,-6.6-u*.25],[5.42,1.4,-13],44);life(t,{zn:-19,co:60,cz:-16,tr:.55,pz:-15});const s=T0(9)+l,g=ez(sg(s,c9,c9+.6));
 ss({x:5.95,y:TOP,z:-13.0,ry:.1,t,d:1,phone:g<.4?0:null,R:mixA(PHO,[-1.05,-.1,-.45],g),f:g>.3?{e:'wide',m:'o',gy:.7,br:.6}:{gy:g>0?.2:.6,m:'smile',br:.6,e:'open'},hx:.05+g*.12});
 hs({x:lp(4.75,4.95,ez(sg(l,0,.8))),y:TOP,z:lp(-10.35,-10.7,ez(sg(l,0,.8))),ry:Math.PI-.25,t,walk:l<.8?l*9:null,nobr:g>0,L:[0,.06,-.15],R:mixA([0,.06,-.15],[-1.02,-.02,-.12],g),f:{}});
 if(g>.02){brc.visible=true;{Hh.root.updateMatrixWorld(true);const v=new T.Vector3();Hh.arms[0].hold.getWorldPosition(v);brc.position.set(v.x,v.y-.12,v.z-.08);brc.rotation.set(0,Math.sin(l*3)*.4,0);brc.scale.setScalar(1.15)}}});
const mixA=(a,b,g)=>[0,1,2,3,4].map(i=>lp(a[i]||0,b[i]||0,g));
shot(9.5,c9+1.05,T0(10),(l,u,t)=>{light('gold',5.6,0,-12);C([5.7,3.0,-9.5],[5.85,1.8,-12.7],36);life(t,{zn:-19,co:62,cz:-16,tr:.6});const dr=sg(l,.0,.28);ss({x:5.95,y:TOP,z:-13.0,ry:-.05,t,R:[-1.0,-.32,-.62],L:[-1.0,-.32,-.62],hx:.4,f:{e:'open',gy:.9,m:'sad',br:1}});brc.visible=true;brc.scale.setScalar(1);brc.position.set(5.93,lp(2.3,1.62,dr*dr),-12.2);brc.rotation.set(-.95,0,.3)});
/* 10 : he stares above my head */
const c10=wt(10,'stared')+.32;
shot(10,T0(10),c10,(l,u,t)=>{light('gold',5.6,0,-12);C([5.7,2.4,-7.0-u*.4],[5.85,2.4,-13],37);life(t,{zn:-19,co:66,cz:-16,tr:.62});const g=ez(sg(l,wt(10,'he',1)-T0(10)-.1,wt(10,'just')-T0(10)+.25));ss({x:5.95,y:TOP,z:-13.0,ry:-.05,t,d:1,da:{amp:.6},R:[-.95,-.12,-1.0],L:[-.95,-.12,-1.0],hx:lp(.1,-.13,g),f:{e:g>.6?'wide':'open',gy:lp(.2,-1,g),m:'sad',br:1,wet:g>.5}})});
shot(10.5,c10,T0(11),(l,u,t)=>{light('gold',5.0,0,-10.7);C([5.45,1.98,-14.0+u*.12],[4.95,1.93,-10.7],37);fill.intensity=4.6;life(t,{zn:-30,co:20,cars:false,dog:false});hs({x:4.95,y:TOP,z:-10.7,ry:Math.PI-.1,t,L:[0,.08,-.2],R:[0,.08,-.2],hy:l>1.0?-.5*ez(sg(l,1.0,1.5)):0,hx:-.04,nobr:1,f:{e:'open',gy:l<.85?-1:.4,gx:l>1?-.8:0,br:.7,m:l<.85?'flat':'wavy'}})});
/* 11 : reflection */
const WX=380;
const refl=(t,p,d,p2={})=>{win.visible=true;const q={y:0,t,phone:null,nobr:1,...p};Hh.pose({...q,x:WX+q.xx,z:1.25,d,f:blink(t,q.f)});H2.pose({...q,x:WX+q.xx,z:-1.25,ry:Math.PI-q.ry,hy:-(q.hy||0),L:q.R,R:q.L,phone:null,d:1.0,f:blink(t,q.f),...p2});MAT.a.emissiveIntensity=1};
shot(11,T0(11),T0(12),(l,u,t)=>{const r=wt(11,'reflection')-T0(11),st=r+.05,w=ez(sg(l,0,st)),k=ez(sg(l,r-.05,r+.75));light('dusk',WX,0,0);pt.position.set(WX+1.5,3.4,3.5);pt.intensity=16;
 const zc=6.3,yc=1.55,tp=lp(.232,.27,k),f=36,ht=Math.tan(f*Math.PI/360),pit=Math.atan(tp)-Math.atan(ht);const hx0=lp(-4.3,-.5,sg(l,0,st)),cx=WX+lp(hx0+.25,.32,ez(sg(l,st-.7,st+.45)));C([cx,yc,zc],[cx-.12,yc+Math.tan(pit)*6,zc-6],f);
 const turn=ez(sg(l,st,st+.5));refl(t,{xx:hx0,ry:lp(1.45,2.55,turn),walk:l<st?l*6.5:null,wa:.8,hx:lp(.28,-.1,turn),L:l<st?null:[0,.06,-.15],R:l<st?null:[0,.06,-.15],f:l>st+.35?{e:'wide',m:'o',gy:-.9,br:.6}:l>st+.1?{e:'open',m:'flat',br:.8}:{e:'half',m:'sad',br:1,gy:.5}},0,l>st?{x:WX+lp(-.5,.72,turn),ry:lp(1.4,-.05,turn),hx:lp(.28,-.08,turn)}:{d:0});H2.root.visible=hx0>-2.2;});
/* 12 : never sent */
const c12=wt(12,'i')-.08;
shot(12,T0(12),c12,(l,u,t)=>{light('dusk',WX,0,0);pt.position.set(WX+1.5,3.4,3.5);pt.intensity=16;C([WX+.15,2.4,6.5-u*.35],[WX,2.2,1.25],38);refl(t,{xx:0,ry:0,L:[-.3,.2,-.9],R:[-.3,.2,-.9],hx:-.16,f:{e:'wide',m:'o',gy:-1,br:.8}},1.05);H2.root.visible=false});
shot(12.5,c12,T0(13),(l,u,t)=>{light('dusk',WX,0,0);C([WX+.5,2.2,6],[WX,2.4,0],38);refl(t,{xx:0,ry:0,f:{}},0);Hh.root.visible=H2.root.visible=false;const w=Math.floor(l*3.2)%2===0;phone({clock:'7:16 PM',txt:SORRY,warn:w||l>1.6,btn:1+.13*Math.abs(Math.sin(l*6))},{d:lp(4.1,3.1,ez(sg(l,.1,1.3))),y:lp(0,.42,ez(sg(l,.1,1.3))),x:lp(0,-.02,u),rz:.02,th:[.72,-1.75,.3]})});
/* 13 : same moments, seen by Sam */
const c13=wt(13,'waiting')+.25;
shot(13,T0(13),c13,(l,u,t)=>{light('morn',5.5,0,0);const tt=t;C([6.0,2.6,-5.2+u*.3],[5.35,2.35,1.1],40);life(tt,{zn:-30,cars:false,dog:false,pz:-20});fill.intensity=2.0;ss({x:6.6,y:TOP,z:-2.5,ry:-.3,t,phone:0,R:PHO,hx:.05,f:{}});hs({x:5.1,y:TOP,z:1.1,ry:Math.PI-.15,t,d:1.08,phone:0,R:PHO,f:{e:'happy',m:'open',by:1},L:[-.2,.1,-.4]})});
shot(13.5,c13,T0(14),(l,u,t)=>{light('noon',-6.5,0,0);C([-5.5,2.9,-5.9+u*.3],[-6.1,2.55,.3],42);fill.intensity=2.0;life(t,{zn:-30,cars:false,dog:false});cafe(t,{ry:-.25,x:-4.55,hx:-.02,d:0});chair[0].position.x=-4.55;plate.visible=false;cafeH(t,{e:'half',m:'flat',br:-.4,gx:0},{ry:Math.PI-.25,d:1.08})});
/* 14 : send */
const c14=wt(14,'send')+.62,c14b=c14+1.05;
shot(14,T0(14),c14,(l,u,t)=>{light('dusk',WX,0,0);C([WX+.5,2.2,6],[WX,2.4,0],38);refl(t,{xx:0,ry:0,f:{}},0);Hh.root.visible=H2.root.visible=false;const h=wt(14,'send')-T0(14)+.05,p=l>h,q=sg(l,h-.4,h),b=sg(l,h,h+.12);phone({clock:'7:17 PM',txt:p?'':SORRY,btn:p?lp(.72,1,b):1,sent:p?bk(sg(l,h+.04,h+.3)):0,deliv:l>h+.38},{d:3.75,y:.0,rz:.02,th:[lp(.72,.53,q),lp(-1.35,-.83,eo(q))-sg(l,h+.1,h+.4)*.5,p&&l<h+.1?.2:.32]})});
const ns=()=>{light('dusk',5.4,0,-9)};
shot(14.4,c14,c14b,(l,u,t)=>{light('dusk',WX,0,0);pt.position.set(WX+1.5,3.4,3.5);pt.intensity=16;C([WX+.15,2.4,6.4-u*.2],[WX,2.2,1.25],38);refl(t,{xx:0,ry:0,phone:0,R:PHO,L:[-.3,.1,-.6],hx:-.05,f:{e:'open',m:'wavy',br:1,gy:-.3}},0);H2.root.visible=false;Hh.arms[0].ph.visible=true;const p=sg(l,.1,.35);if(p<=0){put(D4[0],WX,2.75,1.25,1.05);D4[0].anim(t);billboard(D4[0],cam)}else{put(TB.sorry,WX,2.8+ez(sg(l,.75,1.05))*1.8,1.25,bk(p)*.66);billboard(TB.sorry,cam)}});
const samN=(t,o,z=-9.6)=>{Sm.pose({x:5.6,y:TOP,z,t,d:1,phone:0,R:PHO,nobr:0,...o,f:o.nb?o.f:blink(t,o.f)})};
const nightCity=(t,l)=>{life(t,{zn:-15,co:30,cz:-13,tr:.3,pz:-30,no:[1,5,7]});pt.position.set(4.6,3.6,-6.4);pt.intensity=9};
shot(14.8,c14b,T0(15),(l,u,t)=>{C([5.5,2.3,-3.1-u*.25],[5.5,2.3,-9.6],37);light('dusk',5.6,0,-9);nightCity(t,l);const b=l<.55?Math.sin(l*95)*.018:0,on=l>.0;pt2.position.set(5.6,2.0,-8.6);pt2.intensity=on?2.6:0;samN(t,{x:5.6+b,ry:-.1,R:mixA([-.1,.06,-.2],PHO,ez(sg(l,.35,.8))),hx:lp(.3,.2,u),f:l<.5?{gy:.7,m:'sad',br:1,e:'half'}:{gy:.8,m:'o',e:'wide',br:.6}})});
/* 15 : cliffhanger */
shot(15,T0(15),TM.dur,(l,u,t)=>{const a=wt(15,'dots')-T0(15),m=wt(15,'message')-T0(15)-.05,D=TM.dur-T0(15),lk=ez(sg(l,.1,.6)),z=ez(sg(l,m+.1,D));C(mix([5.5,2.4,-3.4],[5.6,2.75,-4.7],z),mix([5.6,2.6,-9.6],[5.6,2.85,-9.6],z),39);light('dusk',5.6,0,-9);nightCity(t,l);pt2.position.set(5.5,2.0,-8.6);pt2.intensity=1.7;
 const mg=ez(sg(l,a,m)),pop=sg(l,m,m+.3);samN(t,{ry:-.06,nb:l>m,d:pop>0?0:1+mg*.14,da:{merge:mg,ds:1+mg*.5},hx:lp(.2,-.04,lk),f:{e:'open',wet:lk>.5,gy:lp(.8,-.1,lk),gx:0,m:l>m?'flat':'wavy',br:1}});
 if(pop>0){put(fin,5.6,2.9,-9.6,lp(.45,.7,bk(pop))*(1+Math.sin(l*24)*.012));billboard(fin,cam);fin.p.material.opacity=sg(l,m+.35,D)*.75}});

/* frame */
const o=document.getElementById('o'),O=o.getContext('2d'),sm=document.createElement('canvas');sm.width=135;sm.height=240;const sx=sm.getContext('2d');
const vig=O.createRadialGradient(W/2,H*.47,H*.3,W/2,H*.5,H*.66);vig.addColorStop(0,'rgba(20,8,35,0)');vig.addColorStop(1,'rgba(20,8,35,.2)');
const keep=new Set([hemi,sun,sun.target,fill,fill.target,pt,pt2]);
const dtx=(s,x,y,z,f,lw=34)=>{O.save();O.translate(x,y);O.font=`${z}px LG`;O.textAlign='center';O.lineJoin='round';O.lineWidth=lw;O.strokeStyle='#15110d';O.strokeText(s,0,0);O.fillStyle=f;O.fillText(s,0,0);O.restore()};
const CY={2:1560,3:1620,4.5:1330,7:1500,7.5:1330,8:800,9:1500,9.5:1640,10:1600,10.5:1420,11:1480,12:1600,12.5:1130,13:1560,13.5:1500,14:1330,15:1600};
window.frame=t=>{const s=SH.find(s=>t>=s.a&&t<s.b)||SH[SH.length-1];const l=t-s.a,u=cl(l/(s.b-s.a));sc.children.forEach(c=>{if(!keep.has(c))c.visible=false});OVP=false;LAB=null;s.f(l,u,t);[Hh,Sm,...X].forEach(c=>{if(c.root.visible&&c.dots.visible)billboard(c.dots,cam)});if(H2.root.visible){H2.dots.rotation.y=-H2.root.rotation.y}
 O.globalCompositeOperation='source-over';O.globalAlpha=1;
 if(OVP){PH.visible=false;ren.render(sc,cam);O.filter='blur(14px)';O.drawImage(ren.domElement,-30,-50,W+60,H+100);O.filter='none';const vis=sc.children.filter(c=>c.visible&&!keep.has(c));vis.forEach(c=>c.visible=false);PH.visible=true;const bg=sc.background;sc.background=null;ren.render(sc,cam);O.drawImage(ren.domElement,0,0);sc.background=bg}
 else{ren.render(sc,cam);O.drawImage(ren.domElement,0,0)}
 sx.filter=night?'brightness(.75) contrast(2) blur(3px)':'brightness(.62) contrast(2) blur(3px)';sx.drawImage(o,0,0,135,240);O.globalCompositeOperation='screen';O.globalAlpha=OVP?.08:night?.22:.1;O.imageSmoothingQuality='high';O.drawImage(sm,0,0,W,H);O.globalAlpha=1;O.globalCompositeOperation='source-over';
 O.fillStyle=vig;O.fillRect(0,0,W,H);
 if(LAB&&LAB[1]>0){O.save();const q=bk(LAB[1]);O.translate(W/2,1640);O.scale(q,q);dtx(LAB[0],0,0,104,'#fff',30);O.restore()}
 const w=WD.find(w=>t>=w.a&&t<w.b);if(w){const q=.8+.2*bk(sg(t,w.a,w.a+.1));O.save();O.translate(W/2,(CY[s.id]||1400));O.scale(q,q);dtx(w.w.replace(/[.,!?]+$/,''),0,0,104,'#ffff2e',40);O.restore()}
};
window.SH=SH.map(({id,a,b})=>({id,a,b}));window.DUR=TM.dur;frame(.1);window.ready=true;
