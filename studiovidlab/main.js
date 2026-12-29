import * as T from 'three';import * as L from './lib.js';import * as K from './city.js';import * as S from './school.js';
const {B,G:Gp,mk,cl,lp,ez,eo,bk,sg,tex,sign,makeChar,MAT,rr,R,pick,seed,F}=L;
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
 gold:{bg:grad('#5f9fe0','#ffc89a','#ffe3b0'),fog:'#ffd8ac',sun:'#ffd9a6',si:2.8,sp:[-6,12,13],hs:'#fff0e4',hg:'#b99a8e',hi:1.55,a:.5,l:.4,f:.9,ex:1},
 dusk:{bg:grad('#1c2358','#57438f','#e08a86'),fog:'#6d5694',sun:'#a99cff',si:1.0,sp:[8,13,12],hs:'#8f8ae0',hg:'#5a4668',hi:1.35,a:1.5,l:3,f:.5,ex:1.08},
 room:{bg:grad('#20263f','#20263f','#20263f'),fog:'#20263f',sun:'#ffdcae',si:2.0,sp:[-4,9,8],hs:'#ffe9d0',hg:'#a87d62',hi:1.25,a:1.2,l:2.4,f:.35,ex:1},
 bed:{bg:grad('#20263f','#20263f','#20263f'),fog:'#20263f',sun:'#9fb4ff',si:.7,sp:[5,9,7],hs:'#9a94d8',hg:'#6a5070',hi:1.35,a:1.2,l:2.6,f:.25,ex:1.05},
 day:{bg:grad('#3f97e8','#8ccaf6','#d8f0fb'),fog:'#ffe6bd',sun:'#fff0d2',si:2.4,sp:[-4,8,10],hs:'#fff4e2',hg:'#d0a078',hi:1.7,a:.35,l:.6,f:.5,ex:1},
 evil:{bg:grad('#3a0f28','#a82b35','#ff8a4a'),fog:'#b8413c',sun:'#ff9a5a',si:2.8,sp:[-8,10,9],hs:'#ff9a90',hg:'#7a3048',hi:1.7,a:1.2,l:1.5,f:.4,ex:1}};
function light(n,tx,ty,tz){const p=PR[n];sc.background=p.bg;sc.fog.color.set(p.fog);sun.color.set(p.sun);sun.intensity=p.si;sun.target.position.set(tx,ty,tz);{const day=['morn','noon','gold','day'].includes(n),sx=day?(tx>1?-1:tx<-1?1:-1)*Math.abs(p.sp[0]):p.sp[0],back=cam.position.z<tz?-1:1;sun.position.set(tx+sx*1.8,ty+p.sp[1]*1.8,tz+p.sp[2]*1.8*(day?back:1))};hemi.color.set(p.hs);hemi.groundColor.set(p.hg);hemi.intensity=p.hi;MAT.a.emissiveIntensity=p.a;MAT.l.emissiveIntensity=p.l;fill.intensity=p.f;fill.position.copy(cam.position);fill.target.position.set(tx,ty,tz);ren.toneMappingExposure=p.ex*1.1;night=p.a>1;pt.intensity=0;pt2.intensity=0}
let night=false;sc.fog=new T.Fog(0xffffff,40,230);

/* sets */
const yard=S.makeYard();sc.add(yard);const school=S.makeSchool();sc.add(school);const room=S.makeClass();room.position.x=300;sc.add(room);const bus=S.makeBus();sc.add(bus);
const LINE=S.LINE,eraser=S.makeEraser(),chair=S.makeChair();sc.add(eraser,chair);
const cars=['#e8584f','#3f86c9','#f5b921','#9b6fd0'].map((c,i)=>{const o=K.carB(c,i===2);sc.add(o);return o}),liftCar=K.carB('#45b8ac',0);sc.add(liftCar);
seed(5);const clouds=[];for(let i=0;i<14;i++){const b=new B();for(let k=0;k<5;k++)b.box(rr(-4,4),rr(-.6,.8),rr(-1.5,1.5),rr(3.5,6),rr(1.3,2.2),rr(2.5,4),'#ffffff',{r:.55});const o=b.build(false);o.traverse(m=>{if(m.isMesh){m.material=new T.MeshStandardMaterial({color:0xffffff,roughness:1,emissive:0xffffff,emissiveIntensity:.3,fog:false});m.receiveShadow=false}});o.position.set(rr(-46,46),rr(25,42),i%3?rr(-85,-50):rr(50,75));o.userData.x=o.position.x;sc.add(o);clouds.push(o)}
const birds=[...Array(6)].map((_,i)=>{const g=new T.Group();mk(g,.16,.14,.4,'#ffffff',0,0,0,.05);g.w=[-1,1].map(s=>{const w=Gp(g,s*.07,.03,0);mk(w,.5,.04,.2,'#f1f4f8',s*.25,0,0,.02);return w});sc.add(g);return g});
const dog=new T.Group();{const c='#e0a05a';mk(dog,.36,.36,.78,c,0,.48,0,.1);mk(dog,.42,.4,.42,c,0,.82,.44,.09);mk(dog,.24,.18,.18,'#fff0d8',0,.76,.7,.05);mk(dog,.1,.08,.06,'#1b1518',0,.82,.8,.02);for(const s of[-1,1]){mk(dog,.1,.24,.16,'#8a5a30',s*.24,.86,.4,.04);mk(dog,.06,.09,.03,'#1b1518',s*.11,.92,.655,.01)}dog.legs=[[-.12,.26],[.12,.26],[-.12,-.28],[.12,-.28]].map(([x,z])=>{const g=Gp(dog,x,.34,z);mk(g,.12,.34,.13,c,0,-.17,0,.04);return g});dog.tail=Gp(dog,0,.62,-.42);mk(dog.tail,.95,.06,.13,'#8a5a30',0,0,-.1,.03);mk(dog.tail,.13,.06,.95,'#8a5a30',0,0,-.1,.03);dog.tail.rotation.x=Math.PI/2;mk(dog,.4,.1,.12,'#e8483e',0,.66,.28,.03)}sc.add(dog);

/* actors */
const leoO={skin:'#e6ae80',shirt:'#ffd43b',stripe:'#ffffff',overall:'#3f74c9',sleeve:'#ffd43b',pants:'#3f74c9',shoe:'#e8483e',hair:'curly',hc:'#4a2c1c',brow:'#3a2014',fr:1,bib:1};
const rocO={skin:'#f2c49c',shirt:'#d8322e',num:'1',pants:'#26304a',shoe:'#ffffff',hair:'spike',hc:'#e2a93a',brow:'#8a5a1c',band:'#ffffff'};
const Le=makeChar(leoO),Ro=makeChar(rocO);sc.add(Le.root,Ro.root);
const TO=[{hair:'tails',hc:'#241815',tie:'#ffd257',skin:'#8a5536',num:'2'},{hair:'afro',hc:'#5a2f1c',skin:'#d9a07a',num:'3'},{hair:'short',hc:'#1c1516',skin:'#f5d3b3',num:'4',glasses:1}],Tm=TO.map(o=>makeChar({shirt:'#d8322e',pants:'#26304a',shoe:'#ffffff',...o}));Tm.forEach(x=>sc.add(x.root));
const XO=[
 {hair:'bun',hc:'#5a3320',shirt:'#3c9a8f',pants:'#3a3550',scarf:'#ffd257',skin:'#f5d3b3',glasses:1}, //0 teacher, laser
 {hair:'cap',hat:'#3f74c9',hc:'#8a8a92',beard:'#d8d8dc',shirt:'#6f9fd8',overall:'#35557f',pants:'#35557f',skin:'#d9a07a'}, //1 janitor, strong
 {hair:'long',hc:'#c9542a',shirt:'#ff8fb0',pants:'#5a4a8a',skin:'#f0c39c'}, //2 flying with shopping
 {hair:'messy',hc:'#1c1516',shirt:'#ff8a3c',pants:'#3a4668',skin:'#8a5536',pack:'#4fa3e8'}, //3 flying kid
 {hair:'messy',hc:'#e8b84a',shirt:'#7ad06a',pants:'#6a4a35',skin:'#f5d3b3',stripe:'#ffffff'}, //4 giant
 {hair:'tails',hc:'#c9542a',tie:'#4fc0b0',shirt:'#b678e0',pants:'#ffffff',skin:'#f0c39c'}, //5
 {hair:'short',hc:'#3a2418',shirt:'#4fc0e8',pants:'#3a4668',skin:'#d9a07a',stripe:'#ffffff'}, //6
 {hair:'afro',hc:'#241815',shirt:'#ffd257',pants:'#8e5ea8',skin:'#6a3f28'}, //7
 {hair:'long',hc:'#e8c25a',shirt:'#ff7a5a',pants:'#3f74c9',skin:'#f5d3b3'}, //8
 {hair:'beanie',hat:'#4fae6e',hat2:'#3c8a58',hc:'#3a2418',shirt:'#f1e9da',pants:'#4a4038',skin:'#e6ae80',hood:'#d9c8a8'}, //9
 {hair:'curly',hc:'#a8502a',shirt:'#58b8a0',pants:'#26304a',skin:'#f0c39c',glasses:1,fr:1}, //10
 {hair:'bun',hc:'#1c1516',shirt:'#f2a0c0',pants:'#4f7fc4',skin:'#8a5536'}, //11
 {hair:'short',hc:'#d8803a',shirt:'#8a6fd8',pants:'#3a3550',skin:'#f5d3b3',num:'9'}]; //12
const X=XO.map(o=>makeChar({shoe:'#3a4668',...o}));X.forEach(x=>sc.add(x.root));

/* props */
const ropeT=tex(64,64,(x)=>{x.fillStyle='#ecd2a0';x.fillRect(0,0,64,64);x.strokeStyle='#b98d52';x.lineWidth=9;for(const o of[-64,0,64]){x.beginPath();x.moveTo(o,64);x.lineTo(o+64,0);x.stroke()}});
const segR=[0,1,2].map(()=>{const m=ropeT.clone();m.wrapS=m.wrapT=T.RepeatWrapping;m.needsUpdate=true;const o=new T.Mesh(new T.CylinderGeometry(.085,.085,1,14),new T.MeshStandardMaterial({map:m,roughness:.85}));o.castShadow=true;sc.add(o);return o});
const seg=(o,a,b)=>{const d=b.clone().sub(a),n=d.length();o.visible=true;o.position.copy(a).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());o.scale.set(1,n,1);if(o.material.map)o.material.map.repeat.set(3,n*3)};
const ribbon=new T.Group();{const r='#ff1f3d';mk(ribbon,.24,.26,.2,r,0,0,0,.07);ribbon.a=Gp(ribbon);mk(ribbon.a,.07,.62,.16,r,.03,-.38,0,.02);mk(ribbon.a,.07,.46,.13,'#ff5a6e',-.06,-.3,.05,.02);mk(ribbon,.1,.2,.3,r,0,.12,.13,.05);mk(ribbon,.1,.2,.3,r,0,.12,-.13,.05);ribbon.traverse(m=>{if(m.isMesh){m.material=m.material.clone();m.material.emissive=new T.Color('#ff1f3d');m.material.emissiveIntensity=.25}})}sc.add(ribbon);
const beamM=new T.MeshBasicMaterial({color:0xff3b30,toneMapped:false}),beams=[0,1].map(()=>{const m=new T.Mesh(new T.CylinderGeometry(.028,.028,1,8),beamM);sc.add(m);return m});
const mug=new T.Group();{const c=new T.Mesh(new T.CylinderGeometry(.17,.15,.3,20),new T.MeshStandardMaterial({color:'#ffffff',roughness:.4}));c.castShadow=true;mug.add(c);const q=new T.Mesh(new T.CylinderGeometry(.145,.145,.02,20),new T.MeshStandardMaterial({color:'#6a3a20'}));q.position.y=.145;mug.add(q);const h=new T.Mesh(new T.TorusGeometry(.09,.03,8,16),c.material);h.position.x=.19;mug.add(h)}sc.add(mug);
const stM=new T.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.6,roughness:1}),steam=[...Array(7)].map(()=>{const m=new T.Mesh(new T.SphereGeometry(.1,10,8),stM);sc.add(m);return m});
const bag=()=>{const g=new T.Group();mk(g,.5,.62,.3,'#d9a86a',0,-.4,0,.02);mk(g,.12,.3,.12,'#5fae4e',-.12,0,0,.05);mk(g,.13,.42,.13,'#e8b46a',.1,.02,0,.05);sc.add(g);return g},bags=[bag(),bag()];
const benchG=()=>{const b=new B();K.bench(b,0,0,0);const g=b.build();sc.add(g);return g},bench=benchG(),bench2=benchG();
const broom=new T.Group();{mk(broom,.1,2.3,.1,'#c98048',0,1.45,0,.04);mk(broom,.7,.42,.26,'#f2c14e',0,.32,0,.05);for(let i=0;i<6;i++)mk(broom,.1,.34,.24,i%2?'#e0a93a':'#f7d27a',-.28+i*.112,.17,0,.02);mk(broom,.86,.72,.36,'#d8322e',0,1.5,0,.08);for(const s of[-1,1])mk(broom,.3,.32,.34,'#d8322e',s*.52,1.68,0,.08);const q=sign('5',.5,.46,'#d8322e','#ffffff',{e:.1});q.position.set(0,1.5,.185);broom.add(q)}sc.add(broom);
const lunch=new T.Group();mk(lunch,.62,.42,.3,'#4fa3e8',0,.21,0,.07);mk(lunch,.24,.08,.08,'#26304a',0,.48,0,.03);{const q=sign('LEO',.44,.22,'#4fa3e8','#ffffff',{e:.1});q.position.set(0,.21,.153);lunch.add(q)}sc.add(lunch);
const vest=new T.Group();{const g='#9be23c';mk(vest,.9,.74,.1,g,0,-.62,0,.05);for(const s of[-1,1])mk(vest,.2,.36,.1,g,s*.29,-.14,0,.04);const q=sign('SUB',.74,.42,g,'#1c2430',{e:.12});q.position.set(0,-.6,.054);vest.add(q)}sc.add(vest);
const binB=new B();binB.cyl(0,0,0,.72,.58,1.5,'#5f7a94',{n:22});binB.cyl(0,1.42,0,.78,.78,.14,'#3d5266',{n:22});binB.cyl(0,1.5,0,.66,.66,.08,'#1b2430',{n:22});for(let i=0;i<10;i++){const a=i*Math.PI/5;binB.box(Math.cos(a)*.67,.12,Math.sin(a)*.67,.07,1.25,.07,'#4d667d')}const bin=binB.build();sc.add(bin);
const ban=new T.Group();{for(const s of[-1,1])mk(ban,.16,8.6,.16,'#fbf0d9',s*2.6,4.3,0,.03);const q=sign('TUG-OF-WAR TEAM',5,1.05,'#d8322e','#ffffff',{e:.2});q.position.set(0,7.9,.06);ban.add(q);mk(ban,5.2,1.2,.08,'#ffd257',0,7.9,0,.03)}sc.add(ban);
const ball=new T.Mesh(new T.SphereGeometry(.3,20,16),new T.MeshStandardMaterial({color:'#ff8a3c',roughness:.6}));ball.castShadow=true;sc.add(ball);
seed(17);const mound=(()=>{const b=new B();for(let i=0;i<150;i++){const x=rr(1.7,13.5)*(i%2?1:-1);b.box(x,rr(-.2,.25),rr(1.9,3.1)-(Math.abs(x)>3.2?1:0),rr(.3,1.0),rr(.2,.7),rr(.3,.8),pick(['#55adb0','#4a989b','#8a5a3a','#a06a44','#7a4c30','#ffffff']),{rx:rr(-.6,.6),rz:rr(-.6,.6)})}return b.build()})();sc.add(mound);
const duM=[.75,.5].map(o=>new T.MeshStandardMaterial({color:'#f2dfc2',transparent:true,opacity:o,roughness:1,depthWrite:false})),dust=[...Array(44)].map((_,i)=>{const m=new T.Mesh(new T.SphereGeometry(1,12,9),duM[i%2]);m.userData=[rr(-12,12),rr(0,1),rr(.5,1.1),rr(-.8,.8)];sc.add(m);return m});
const swM=new T.MeshStandardMaterial({color:'#6fd0ff',roughness:.2,emissive:'#6fd0ff',emissiveIntensity:.3}),sweat=[...Array(6)].map(()=>{const m=new T.Mesh(new T.SphereGeometry(.055,10,8),swM);m.scale.y=1.4;sc.add(m);return m});

/* timing */
const WD=[],ST={};TM.lines.forEach((l,i)=>{ST[l.shot]=i?l.start-.12:0;l.words.forEach(([w,a,e],j)=>WD.push({s:l.shot,w,a,b:j+1<l.words.length?l.words[j+1][1]:l.end+.22}))});
const wt=(s,k,n=0)=>{const q=WD.filter(w=>w.s===s&&w.w.toLowerCase().replace(/[^a-z]/g,'')===k)[n];if(!q)throw Error('word '+s+k);return q.a},T0=s=>ST[s];
let LABS=[];const lab=(txt,x,y,z,p,o={})=>{if(p>0)LABS.push({txt,v:new T.Vector3(x,y,z),p,...o})};
const V=(x,y,z)=>new T.Vector3(x,y,z);
const C=(a,b,f=40,r=0)=>{cam.position.set(...a);cam.up.set(0,1,0);cam.fov=f*1.15;cam.updateProjectionMatrix();cam.lookAt(...b);if(r)cam.rotateZ(r);cam.updateMatrixWorld()};
const mix=(a,b,u)=>a.map((v,i)=>lp(v,b[i],u)),mixA=(a,b,g)=>[0,1,2,3,4].map(i=>lp(a[i]||0,b[i]||0,g));
const blink=(t,f)=>((t%2.7)<.11&&(!f.e||f.e==='open'||f.e==='wide'))?{...f,e:'closed'}:f;
const leo=p=>Le.pose({...p,f:blink(p.t+.9,p.f||{})}),roc=p=>Ro.pose({s:1.3,...p,f:blink(p.t,p.f||{})});
const put=(o,x,y,z,ry=0,s=1)=>{o.visible=true;o.position.set(x,y,z);o.rotation.set(0,ry,0);o.scale.setScalar(s);return o};
const hold=(c,i)=>{c.root.updateMatrixWorld(true);const v=V();c.arms[i].hold.getWorldPosition(v);return v},mid=c=>hold(c,0).add(hold(c,1)).multiplyScalar(.5);
const LAUGH={e:'happy',m:'open',by:.6},SHOCK={e:'wide',m:'o',br:.5,by:.8};

/* outdoor life */
let DZ=0;
function out(t,o={}){DZ=o.dz||0;yard.visible=school.visible=true;const jit=DZ>.02&&DZ<10?Math.sin(t*47)*.03:0;school.position.set(jit,Math.abs(jit),-16+DZ);school.flag.rotation.y=Math.sin(t*3)*.25;
 cars.forEach((c,i)=>{const d=i%2?1:-1,q=((t*(6+i*.6)+i*27)%90)-45;c.visible=o.cars!==false;c.position.set(d*q,.02,27+(d>0?1.9:-1.9));c.rotation.set(0,d>0?Math.PI/2:-Math.PI/2,0)});
 clouds.forEach(c=>{c.visible=true;c.position.x=c.userData.x+t*.6});
 birds.forEach((g,i)=>{const a=t*.35+i*.5;g.visible=true;g.position.set(Math.cos(a)*(16+i),13+i*.7+Math.sin(t+i),-14+Math.sin(a)*12);g.rotation.y=-a;g.w.forEach((w,k)=>w.rotation.z=(k?1:-1)*Math.sin(t*9+i)*.6)});
 if(DZ>.02){mound.visible=true;mound.position.set(0,0,school.position.z);const k=Math.min(1,DZ*2)*(DZ>=10.05?Math.max(0,1-(t-BUMP)*1.2):1);dust.forEach(m=>{const[x,p,s,z]=m.userData,q=(t*.9+p)%1;m.visible=k>.02;m.position.set(x*(1+q*.12),.2+q*1.5,school.position.z+2.6-(Math.abs(x)>3.2?1:0)+z*.5+q*1.2);m.scale.setScalar(Math.max(.01,s*(.35+q*.9)*(1-q*q)*k))})}}
/* banal superpowers */
function flyer(c,t,x,y,z,ry,o={}){c.pose({x,y:y+Math.sin(t*2.2)*.12,z,ry,rx:1.2,hx:-.95,t,L:[-1.3,.1,-.1],R:[-1.3,.1,-.1],f:{e:'open',m:'smile'},...o});c.legs.forEach((l,i)=>l.rotation.x=.12+Math.sin(t*5+i*3)*.12)}
function shopper(t,x,y,z,ry){flyer(X[2],t,x,y,z,ry);[0,1].forEach(i=>{const h=hold(X[2],i);put(bags[i],h.x,h.y+.05,h.z,ry)})}
function laser(t,x,z,ry,o={}){const c=X[0];c.pose({x,y:0,z,ry,t,hx:.3,L:[-1.0,-.25,-.75],R:[0,.08,-.2],f:{e:'open',gy:.5,m:'smile'},...o});const h=hold(c,1);put(mug,h.x+Math.sin(ry)*.16,h.y+.06,h.z+Math.cos(ry)*.16,ry+.6,1.25);const on=(t%1.7)<1.35;if(on)[-1,1].forEach((s,i)=>{const e=V(s*.196,.42,.41);c.head.localToWorld(e);seg(beams[i],e,mug.position.clone().add(V(s*.05,.18,0)))});steam.forEach((m,i)=>{const q=(t*.7+i/7)%1;m.visible=true;m.position.copy(mug.position).add(V(Math.sin(q*6+i)*.1,.25+q*1.0,0));m.scale.setScalar(.4+q*1.3*(1-q*.6))})}
function janitor(t,x,z,ry){X[1].pose({x,y:0,z,ry,t,R:[-3.05,.05,0],L:[-1.2+Math.sin(t*6)*.3,.1,-.4],hx:-.1,f:{e:'happy',m:'smile'}});put(liftCar,x-Math.cos(ry)*.55,2.9+Math.sin(t*3)*.05,z+Math.sin(ry)*.55,ry+1.2+Math.sin(t)*.1)}
function giant(t,x,z,ry,o={}){X[4].pose({x,y:0,z,ry,t,s:3.6,R:[-2.7+Math.sin(t*4)*.25,.25,-.2],f:{e:'happy',m:'open'},...o})}
function flydog(t,x,y,z,ry){dog.visible=true;dog.scale.setScalar(1.15);dog.position.set(x,y+Math.sin(t*3)*.15,z);dog.rotation.set(0,ry,0);dog.legs.forEach((l,i)=>l.rotation.x=Math.sin(t*9+i*1.6)*.4);dog.tail.rotation.set(0,t*31,0)}
/* crowd around the lane */
const CR=[[5,-3.5,2.2],[6,3.55,.9],[7,-3.7,-.75],[8,3.7,-1.2],[9,-3.6,-2.2],[10,3.6,3.1],[11,-3.9,4.3],[12,3.8,-3.3],[0,4.9,-.1],[1,-5.0,3.4]],MV=[[2,-4.9,-9.4],[3,4.9,-8.6]];
function crowd(t,mood,o={}){const skip=o.skip||[];[...CR,...MV].forEach(([i,x,z],k)=>{if(skip.includes(i))return;const mv=k>=CR.length,zz=z+(mv?DZ:0),a=t*(8+k%3)+k*1.7,md=typeof mood==='function'?mood(k,x,z):mood;let p={x,y:0,z:zz,ry:Math.atan2(-x,(o.look??0)-zz),t};
  if(md==='laugh')Object.assign(p,{f:LAUGH,hop:Math.abs(Math.sin(a))*.09,lean:.12+Math.sin(a)*.06,hx:-.12,L:k%2?[-1.45,-.1,-.05]:[-.5,-.25,-1.5],R:k%3?[-.5,-.25,-1.5]:[-.2,.1,-.3]});
  else if(md==='shock')Object.assign(p,{f:SHOCK,L:[-.5,.2,-1.9],R:[-.5,.2,-1.9],hx:-.1,rz:DZ>0&&DZ<10?Math.sin(t*13+k)*.05:0});
  else if(md==='cheer')Object.assign(p,{f:{e:'open',m:'open'},hop:Math.abs(Math.sin(a*.8))*.14,L:[-2.7+Math.sin(a)*.2,.2,-.2],R:[-.3,.1,-.4]});
  else Object.assign(p,{f:{e:'open',m:k%2?'smile':'flat'},L:[-.1,.06,-.3],R:[-.1,.06,-.3],tz:Math.sin(t*1.5+k)*.03});X[i].pose(p)})}
/* tug of war */
const LZ=3.0,RZ=-2.9,RB=-.9;
function pull(c,p,lean,one){c.pose({...p,rx:-lean,L:one?[.1,.35,-1.9]:[-1.3+lean*.55,0,-.28,0,-.95],R:[-1.3+lean*.55,0,-.28,0,-.95]});c.legs[0].rotation.x=-.42;c.legs[1].rotation.x=.4;c.body.position.y=.66}
function rope(rib,o={}){const a=mid(Le),b=o.one?hold(Ro,0):mid(Ro);const y=lp(a.y,b.y,.5);seg(segR[0],a,b);const u=cl((rib-a.z)/(b.z-a.z)),p=a.clone().lerp(b,u);ribbon.visible=true;ribbon.position.copy(p);ribbon.rotation.set(0,0,0);ribbon.a.rotation.x=(o.sw??.06)*Math.sin((o.t||0)*11);seg(segR[1],a,V(a.x+.8,.07,a.z+.45));seg(segR[2],b,V(b.x+.95,.07,b.z-.5));return p}
function tug(t,o={}){const rib=o.rib??RB,m=rib-RB,st=o.str??1;const w=Math.sin(t*23)*.012*st;pull(Le,{x:0,y:0,z:LZ+(o.lz||0)+w,ry:Math.PI,t,f:blink(t,o.lf||{e:'closed',m:'teeth',br:-1,bl:.7}),hz:Math.sin(t*19)*.03*st,...o.lp},(o.ll??.34)+Math.sin(t*7)*.02*st);
 pull(Ro,{x:0,y:0,z:RZ+m+(o.rw||0),ry:0,t,s:1.3,f:blink(t,o.rf||{e:'half',m:'grin',br:-.5}),...o.rp},o.rl??.08,o.one);return rope(rib,{one:o.one,t,sw:o.sw})}
const sweatOn=(c,t)=>{sweat.forEach((m,i)=>{const q=(t*1.6+i/6)%1,s=i%2?1:-1,v=V(s*(.4+q*.5),.75+q*.5-q*q*1.1,.2);c.head.localToWorld(v);m.visible=true;m.position.copy(v)})};
const BUMP=T0(13)-.05,GO=wt(12,'i',1)-.05;
const dzAt=t=>{const u=sg(t,GO+.1,BUMP);return 10.1*(u<1?.62*u+.38*u*u:1)};
const SH=[];const shot=(id,a,b,f)=>SH.push({id,a,b,f});
let LAB=null;

/* 1 : what he wants / what he risks */
const c1=wt(1,'i',1)-.06;
// ouverture en pleine action : Leo s'agrippe à la corde de l'équipe, Rocco le projette, il s'écrase
const poseC=(c,p,rx,ry,rz,o)=>{const e=new T.Euler(rx,ry,rz,'YXZ'),v=V(0,1.3,0).applyEuler(e);c.pose({...o,x:p.x-v.x,y:p.y-v.y,z:p.z-v.z,rx,ry,rz})};
shot(1,0,c1,(l,u,t)=>{const R0=.36,L0=.8,g=sg(l,0,R0),f=sg(l,R0,L0),im=l-L0,sh=im>0?Math.sin(im*70)*.13*Math.exp(-im*9):0;C([.15+sh,2.1+sh,12.2-u*.3],[.1,2.3,1],43);light('noon',0,1,2.5);out(t);put(ban,0,-.9,-1.0);
 const sw=lp(-1.5,-3.0,eo(g))+f*1.5;roc({x:-1.15,y:0,z:.9,ry:.3,t,lean:lp(-.1,.18,g)-.1*f,tw:lp(-.35,.3,g),R:[-.2,.35,-1.2],L:[sw,.25,-.1],f:l<.5?{e:'open',m:'shout',br:-1}:LAUGH,hop:im>0?Math.abs(Math.sin(t*9))*.07:0});
 Tm.forEach((c,i)=>c.pose({x:[.2,1.35,2.5][i],y:0,z:-1.6-(i%2)*.4,ry:-.1,t,f:l<.45?SHOCK:LAUGH,L:l<.45?[-.5,.2,-1.9]:[-2.8+Math.sin(t*9+i)*.2,.2,-.2],R:l<.45?[-.5,.2,-1.9]:[-.5,-.2,-1.5],hop:l>.45?Math.abs(Math.sin(t*8+i))*.14:0}));
 let p,rx,rz;const fl=Math.sin(l*34)*.5;if(f<=0){p=V(lp(1.15,1.0,g),lp(1.35,3.35,g*g*.6+g*.4),lp(1.5,2.0,g));rx=0;rz=Math.PI/2+lp(.35,-.45,g)}else{p=V(lp(1.0,.42,f),lp(3.35,.44,f*f)+Math.sin(f*Math.PI)*.55,lp(2.0,3.7,f));rx=lp(0,Math.PI*2+1.5,f);rz=lp(Math.PI/2-.45,.0,ez(f*1.4))}
 if(im>0)p.y+=Math.abs(Math.sin(cl(im/.2)*Math.PI))*.28;
 poseC(Le,p,rx,0,rz,{t,hx:im>0?-1.0:0,L:f<=0?[-3.05,.02,-.05]:im>0?[-2.7,.5,0]:[-2.2+fl,.9,-.3],R:f<=0?[-3.05,.02,-.05]:im>0?[-2.7,.5,0]:[-2.2-fl,.9,-.3],f:f<=0?{e:'closed',m:'teeth',br:-1,bl:.6}:im>0?{e:im<.12?'closed':'open',m:'wavy',br:1,bl:.7}:{e:'wide',m:'shout',br:.8}});
 Le.legs[0].rotation.x=(im>0?.1:fl*1.3);Le.legs[1].rotation.x=(im>0?-.05:-fl*1.3);
 const h=hold(Ro,1);if(f<=0){const a=mid(Le);seg(segR[0],h,a);seg(segR[1],a,a.clone().add(V(.5,-.35,.1)))}else{const e=h.clone().add(V(1.5+f*.5,1.3-f*1.6,.6));seg(segR[0],h,e);seg(segR[1],e,e.clone().add(V(.8,.6-f*1.5,.1)))}
 const q=cl(im/.45);put(lunch,1.35+q*.55,im>0?Math.sin(q*Math.PI*.8)*2.0:0,3.5+q*.4,-.2+q*4);lunch.rotation.z=q*5;
 if(im>0)dust.forEach((m,i)=>{if(i>22)return;const a=i*2.4,d=.5+eo(im/.35)*(1+(i%4)*.3);m.visible=im<.6;m.position.set(p.x+Math.cos(a)*d,.12+im*.8*(i%3),3.7+Math.sin(a)*d*.6);m.scale.setScalar(Math.max(.01,(.16+(i%3)*.09)*(1-im/.6)))})});
shot(1.5,c1,T0(2),(l,u,t)=>{C([.35,2.0,9.3-u*.5],[.05,1.75,2.6],41);light('noon',0,1,2.6);out(t);put(bench,0,-.15,2.9,0,1.15);leo({x:-.62,y:.02,z:2.95,sit:1,t,hx:.28,hy:.12,L:[-.55,-.12,-.75],R:[-.55,-.12,-.75],f:{e:'open',gy:.7,m:'sad',br:1}});put(lunch,.62,.52,2.95,-.15);
 [[5,-2.1,-2.6,.9],[6,-.9,-3.6,.2],[7,.4,-3.4,-.3],[8,1.8,-2.8,-.9]].forEach(([i,x,z,ry],k)=>X[i].pose({x,y:0,z,ry,t,f:LAUGH,hop:Math.abs(Math.sin(t*7+k))*.16,L:[-2.7,.2,-.2],R:[-2.7,.2,-.2]}));ball.visible=true;ball.position.set(Math.sin(t*3.2)*1.2,3.7+Math.abs(Math.sin(t*6.4))*.8,-3);giant(t,-9.5,-9.5,.5);shopper(t,3.2-l*.7,6.2,-7,-1.2)});
/* 2 : everyone has one */
shot(2,T0(2),EN2(),(l,u,t)=>{const v=ez(u);C(mix([1.6,10,18.5],[.3,6.4,14.6],v),mix([-.4,2.6,-5],[0,3.6,-7],v),50);light('noon',0,0,-1);out(t);
 janitor(t,-2.9,-2.5,.35);const a=t*.55+2.6;shopper(t,Math.cos(a)*3.6,6.1,-5.5+Math.sin(a)*3,-a);const b=-t*.6+1.2;flyer(X[3],t,Math.cos(b)*4.6,8.0,-9+Math.sin(b)*2.5,-b+Math.PI);laser(t,1.75,1.4,-.3);giant(t,-9.2,-12.2,.45);flydog(t,lp(-2.6,1.6,u),3.0,2.2,1.3);
 [5,6].forEach((i,k)=>X[i].pose({x:k?5.2:2.6,y:0,z:-1.5,ry:k?-1.57:1.57,t,L:[-1.4,.0,-.1],R:[-1.4,.0,-.1],f:{e:'happy',m:'open'}}));ball.visible=true;const q=(Math.sin(t*3)+1)/2;ball.position.set(lp(3.4,4.5,q),2.2+Math.sin(q*Math.PI)*.9,-1.5);
 {const r=(t*1.1)%1,x=lp(-7,7,r);X[9].pose({x,y:0,z:-9.2,ry:1.57,t,walk:t*32,lean:.35,f:{m:'grin'}})}
 X[7].pose({x:-.6,y:1.5+Math.sin(t*2)*.12,z:-3.6,ry:.1,sit:1,t,L:[-1.0,-.1,-1.0],R:[-1.0,-.1,-1.0],hx:.2,f:{e:'half',m:'smile'}});roc({x:3.2,y:0,z:-7.4,ry:-.3,t,R:[-3.0,.1,0],L:[-.2,.3,-1.6],f:LAUGH});put(bench,2.6,3.4,-7.4,.1);Tm.slice(0,2).forEach((c,i)=>c.pose({x:2.0+i*1.2,y:3.6,z:-7.45,sit:1,t,f:LAUGH}))});
function EN2(){return TM.lines[1].end+.12}
shot(2.5,EN2(),T0(3),(l,u,t)=>{C([.25,2.2,10.0-u*.35],[0,2.55,4],42);light('noon',0,0,4);out(t);laser(t*.98,.75,4.1,-.45,{f:{e:'open',gy:.6,m:'smile'}});flydog(t,lp(-2.4,.2,u),3.35,2.8,1.35);janitor(t,-1.7,-1.6,.4);giant(t,5.4,-12,-.3);shopper(t,lp(3.2,-1.0,u),6.3,-6,-1.4)});
/* 3 : his power */
const RX=300,CM=room.CM,RUL=n=>RX-1.25+2.5*(40+n*93.3)/1200;
const desk=(t,p,cm,from,o={})=>{room.visible=true;put(eraser,RUL(lp(from,from-cm,p))+.23,1.22,1.02);leo({x:RX-.62,y:0,z:-.12,t,ry:.12,L:[-1.15,-.3,-.12],R:[-.3,.12,-.9],hx:.2,hy:.18,...o})};
const roomL=(n)=>{light(n,RX,1,0);hemi.intensity*=1.05;pt.position.set(RX+2,4.4,2.5);pt.intensity=10};
const c3=wt(3,'one')-.1;
shot(3,T0(3),c3,(l,u,t)=>{C([RX+.35,2.5,5.7-u*.3],[RX,2.0,0],40);roomL('day');desk(t,0,1,7,{lean:.12,tz:Math.sin(t*31)*.015,f:{e:'closed',m:'teeth',br:-1,bl:.6}});eraser.position.x+=Math.sin(t*40)*.006});
shot(3.5,c3,T0(4),(l,u,t)=>{C([RX+.15,2.45,4.6-u*.12],[RX-.1,1.72,.75],40);roomL('day');const p=ez(sg(l,.1,.5));desk(t,p,1,7,{lean:.06,hx:.24,f:l>1.0?{e:'open',m:'flat',gy:.9,gx:.4,br:.9}:{e:'wide',m:'o',gy:.9,gx:.5}});lab('+1 CM',RX+.72,2.45,.9,sg(l,.2,.42),{sz:128})});
/* 4 : tryout */
const c4=wt(4,'everything')-.05;
shot(4,T0(4),c4,(l,u,t)=>{C([.75,2.0,-.55+u*.25],[-.02,1.6,3.2],50);light('noon',0,1,2.5);out(t);tug(t,{rl:.05,one:1});Ro.root.visible=false;sweatOn(Le,t);crowd(t,'idle',{look:0})});
shot(4.5,c4,T0(5),(l,u,t)=>{C([2.75,2.9,7.4-u*.3],[-.1,1.9,-1.6],39);light('noon',0,1,0);out(t);tug(t,{one:1,rl:.03,rf:{e:'half',m:l>.35&&l<1.2?'open':'flat',br:-.2,gx:.4},rp:{hz:.1,hy:.25}});crowd(t,'idle',{skip:[10]})});
/* 5 : one centimeter */
const side=(t,k,o={})=>{C(mix(o.w?[7.6,1.7,.1]:[5.6,1.5,.1],o.w?[5.2,1.35,-.1]:[4.6,1.35,-.1],k),mix([0,1.35,.1],[0,1.3,-.1],k),o.f||46);light('noon',0,1,0)};
const c5=wt(5,'and')-.05;
shot(5,T0(5),c5,(l,u,t)=>{side(t,u);out(t);const q=wt(5,'one')-T0(5),p=ez(sg(l,q,q+.35));const r=tug(t,{one:1,rl:.03,rib:RB+.12*p,sw:.12});crowd(t,'idle',{skip:[6,8,10,12,0]});lab('+1 CM',0,2.45,r.z+.2,sg(l,q+.1,q+.32),{sz:128})});
shot(5.5,c5,TM.lines[4].end+.15,(l,u,t)=>{C([-2.7,2.8,7.6-u*.4],[.2,2.0,-1.8],42);light('noon',0,1,0);out(t);tug(t,{rib:RB+.12,one:1,str:0,ll:.1,rl:-.04,rf:LAUGH,rp:{hop:Math.abs(Math.sin(t*9))*.07}});crowd(t,'laugh',{skip:[5,11,1]});giant(t,8.6,-10,-.35,{f:LAUGH,R:[-.5,-.2,-1.5]})});
shot(5.8,TM.lines[4].end+.15,T0(6),(l,u,t)=>{C([.35,2.25,-1.3-u*.0],[0,1.95,3],42);light('noon',0,1,3);out(t);leo({x:0,y:0,z:3.0,ry:Math.PI,t,L:[-.75,0,-.5,0,-.95],R:[-.75,0,-.5,0,-.95],hx:.12,f:{e:'open',gx:Math.sin(t*3)*.9,gy:.3,m:'wavy',br:1,bl:.95}});const h=mid(Le);seg(segR[0],h,V(.1,.9,-1));seg(segR[1],h,V(.35,.05,4.6));[[5,-1.75,4.3],[6,1.7,4.5],[7,-.75,5.7],[8,.85,5.9],[9,-2.4,5.6],[10,2.5,5.8]].forEach(([i,x,z],k)=>X[i].pose({x,y:0,z,ry:Math.PI-x*.18*-1,t,f:LAUGH,hop:Math.abs(Math.sin(t*9+k))*.1,lean:.1,L:k%2?[-1.4,-.05,-.05]:[-.5,-.25,-1.5],R:[-.4,-.25,-1.5]}))});
/* 6 : after the broom */
shot(6,T0(6),T0(7),(l,u,t)=>{const v=ez(sg(l,.1,1.75));C([lp(-2.6,1.05,v)+.25,2.0,lp(-3.2,-3.2,v)],[lp(-2.6,1.05,v),1.85,-9],lp(42,40,v));light('noon',lp(-2.6,1,v),1,-9);out(t);Tm.forEach((c,i)=>c.pose({x:-4.4+i*1.5,y:0,z:-9,t:t+i,ry:.05,L:[-.45,-.32,-1.95],R:[-.45,-.32,-1.95],f:{e:'open',m:i===1?'grin':'smile',br:-.3}}));put(broom,.25,0,-9,Math.sin(t*1.5)*.05,1.05);leo({x:1.7,y:0,z:-9,t,bib:1,L:[0,.1,-.15],R:[0,.1,-.15],hy:-.55*ez(sg(l,1.6,2.0)),hx:.05,f:l>1.6?{e:'half',gx:-1,m:'flat',br:.4}:{e:'open',m:'smile',br:.9}});X[1].pose({x:4.4,y:0,z:-10,t,ry:-.5,f:{m:'smile'}})});
/* 7 : training */
shot(7,T0(7),T0(7.2),(l,u,t)=>{C([lp(1.6,1.2,u),1.7,2.2],[-.2,2.7,-8],50);light('gold',0,1,-3);out(t,{cars:false});leo({x:.05,y:0,z:-2.4,ry:.25,t,bib:1,lean:.1,tz:Math.sin(t*29)*.02,L:[-1.45,-.1,-.05],R:[-1.45,-.1,-.05],f:{e:'closed',m:'teeth',br:-1,bl:.6}});sweatOn(Le,t);ball.visible=true;ball.position.set(1.35,.3,-.6-l*.05);ball.rotation.x=-l*.2;LAB=['6:00 AM',sg(l,.05,.3)]});
shot(7.2,T0(7.2),T0(7.4),(l,u,t)=>{C([RX+.15,2.45,4.7-u*.2],[RX-.1,1.75,.6],40);roomL('gold');const p=ez(sg(l,.15,.6));desk(t,p,2,7,{bib:1,lean:.05,hx:.2,f:l>.75?{e:'happy',m:'open'}:{e:'wide',m:'teeth',gy:.8,gx:.4,br:-.4}});lab('+2 CM',RX+.75,2.5,.9,sg(l,.3,.5),{sz:140})});
shot(7.4,T0(7.4),T0(7.6),(l,u,t)=>{C([RX+.4,2.3,8.6-u*.3],[RX+.05,1.85,1.4],41);roomL('gold');room.visible=true;room.desk.visible=false;const p=eo(sg(l,.15,.55));put(chair,RX+1.45-.55*p,0,1.9,-.5);chair.rotation.z=Math.sin(l*30)*.05*(1-p);leo({x:RX-.95,y:0,z:1.8,ry:1.05,t,bib:1,lean:-.06*p,L:[-1.4,-.05,-.1],R:[-1.4,-.05,-.1],hy:-.35,f:l>.6?{e:'happy',m:'open'}:{e:'open',m:'teeth',br:-1}});lab('+10 CM',RX+.95,3.0,1.9,sg(l,.25,.47),{sz:155})});
shot(7.6,T0(7.6),T0(8),(l,u,t)=>{C([-.9,2.6,19.75],[-.35,2.1,26],56);light('noon',0,1,25);out(t,{cars:false});const p=eo(sg(l,.12,.9));put(bus,4.75-2.35*p,.02,27.4,-.42);bus.rotation.z=-.05*Math.sin(p*Math.PI);leo({x:-1.5,y:.02,z:24.5,ry:2.15,t,lean:-.08*p,L:[-1.45,-.05,-.05],R:[-1.45,-.05,-.05],hy:.55*ez(sg(l,1.1,1.45)),bib:1,f:l>1.1?{e:'happy',m:'open'}:{e:'open',m:'teeth',br:-1}});
 X[10].pose({x:-2.3,y:.02,z:30.6,ry:Math.PI-.5,t,f:SHOCK,L:[-.5,.2,-1.9],R:[-.5,.2,-1.9]});dust.forEach((m,i)=>{if(i>16||p>=1&&l>1.4)return;const q=(l*1.3+i/16)%1;m.visible=l>.1;m.position.set(bus.position.x+2.6+q,.2+q*.6,26.4+(i%4)*.7);m.scale.setScalar(.1+.35*q*(1-q)*3)});lab('+1 M',.55,5.5,26,sg(l,.3,.52),{sz:190})});
/* 8 : champion */
const c8=wt(8,'substitutes')-.06;
shot(8,T0(8),c8,(l,u,t)=>{C([.55,1.6,5.0-u*.3],[-.1,3.1,-2],47);light('noon',0,1.5,-2);out(t);const b=Math.sin(t*4)*.12;roc({x:-.1,y:0,z:-1.9,ry:.1,t,R:[-3.0,.08,0],L:[-.35,.35,-1.75],hx:.1,f:{e:'half',m:(t*7%2)<1?'grin':'open',br:-.8}});put(bench2,-1.0,3.5+b,-1.95,.1);Tm[0].pose({x:-1.45,y:3.68+b,z:-2,sit:1,t,f:LAUGH});Tm[1].pose({x:-.45,y:3.68+b,z:-2,sit:1,t:t+1,f:LAUGH,L:[-2.8,.2,-.2]});shopper(t,3.2-l*.7,7.5,-8,-1.3)});
shot(8.5,c8,T0(9),(l,u,t)=>{C([.4,2.0,9.0-u*.4],[.05,1.8,2.6],41);light('noon',0,1,2.6);out(t);put(bench,0,-.15,2.9,0,1.15);leo({x:-.62,y:.02,z:2.95,sit:1,t,bib:1,hx:.1,L:[-.55,-.12,-.75],R:[-.55,-.12,-.75],f:l>1.0?{e:'open',m:'flat',br:-.8,gy:-.1}:{e:'open',gy:.5,m:'sad',br:1}});put(broom,.75,.45,3.1,-.1,.86);broom.rotation.x=-.12;
 Tm.forEach((c,i)=>c.pose({x:-1.9+i*1.7,y:0,z:-3.6,ry:.2-i*.2,t,f:LAUGH,hop:Math.abs(Math.sin(t*7+i))*.16,L:[-2.7,.2,-.2],R:[-2.7,.2,-.2]}));giant(t,9,-11,-.4)});
/* 9 : gives up his spot */
shot(9,T0(9),T0(10),(l,u,t)=>{C([-.35,1.8,7.4-u*.35],[.05,1.95,0],43);light('noon',0,1,0);out(t);const g=ez(sg(l,wt(9,'gave')-T0(9)-.1,wt(9,'spot')-T0(9)+.1)),ch=ez(sg(l,wt(9,'challenge')-T0(9)-.1,wt(9,'challenge')-T0(9)+.2));
 leo({x:-1.0,y:0,z:.4,ry:1.0,t,hx:-.22,R:mixA([-.3,.1,-.9],[-1.3,-.1,-.1],g*(1-ch)),L:mixA([0,.08,-.2],[-1.75,.0,0],ch),f:{e:'open',m:ch>.5?'shout':'flat',br:-1,gy:-.4,gx:.4}});roc({x:1.0,y:0,z:-.3,ry:-.75,t,hx:.18,R:mixA([-.1,.1,-.3],[-1.0,-.1,-.5],g),L:[-.1,.2,-.4],f:g>.7?{e:'wide',m:'o',gy:.5,gx:-.4}:{e:'half',m:'flat',br:-.7,gx:-.4}});
 const a=hold(Le,0),b=hold(Ro,0),k=ez(sg(g,.75,1));const v=a.lerp(b,k);vest.visible=true;vest.scale.setScalar(.95);vest.position.set(v.x,v.y+.05,v.z+.25);vest.rotation.set(0,.1,Math.sin(l*8)*.06);
 [[5,-2.4,-4],[6,-1.2,-4.8],[7,.1,-4.6],[8,2.4,-4.4]].forEach(([i,x,z],q)=>X[i].pose({x,y:0,z,ry:-x*.12,t,f:SHOCK,L:q%2?[-.5,.2,-1.9]:[0,.1,-.2],R:[0,.1,-.2]}));Tm[2].pose({x:1.4,y:0,z:-5,t,f:SHOCK})});
/* 10 : the stake */
const c10=wt(10,'good')-.12;
shot(10,T0(10),T0(11),(l,u,t)=>{C([.35,2.4,6.4-u*.35],[.2,1.95,0],42);light('noon',0,1,0);out(t);roc({x:-.65,y:0,z:-.7,ry:.35,t,hx:.12,L:[-1.7,.12,-.05],R:[-.35,.35,-1.75],f:{e:'half',m:l>1.0?'grin':'smile',br:-.9,gx:.4,gy:.2}});put(bin,.95,0,.55,0,.72);const h=hold(Ro,1),d=sg(l,c10-T0(10),c10-T0(10)+.42);vest.visible=d<1;vest.scale.setScalar(.9);vest.position.set(lp(h.x+.1,.95,d),h.y-.02-d*d*2.4,h.z+.1);vest.rotation.set(0,0,Math.sin(l*5)*.09*(1-d)+d*.3);
 leo({x:2.35,y:0,z:-2.8,ry:-.5,t,f:{e:'wide',m:'wavy',br:1,gx:-.5},L:[-.4,.1,-.6],R:[-.4,.1,-.6]});crowd(t,'idle',{skip:[8,6,10,0,5,7,11],look:2})});
/* 11 : the rope does not move */
const c11=wt(11,'and')-.05,e11=TM.lines.find(q=>q.shot===11).end+.18;
shot(11,T0(11),c11,(l,u,t)=>{C([-.9,1.85,-.7+u*.2],[.02,1.6,3.2],47);light('gold',0,1,2.5);out(t);tug(t,{ll:lp(.12,.44,eo(sg(l,.15,.5))),str:1.5});Ro.root.visible=false;sweatOn(Le,t);crowd(t,'idle')});
shot(11.3,c11,e11,(l,u,t)=>{side(t,ez(u),{w:1,f:52});light('gold',0,1,0);out(t);const r=tug(t,{ll:.44,sw:.03,rl:.12,str:1.3});crowd(t,'idle',{skip:[6,8,10,12,0]});lab('0 CM',0,2.6,r.z+.3,sg(l,.35,.57),{sz:140,col:'#ff5a4a'})});
shot(11.6,e11,T0(12),(l,u,t)=>{C([1.35,1.5,3.0-u*.2],[-.15,2.3,-4],48);light('gold',0,1.5,-3);out(t);tug(t,{ll:.44,rl:-.06,one:1,rf:LAUGH,rp:{hop:Math.abs(Math.sin(t*9))*.08,hx:-.15}});crowd(t,'laugh',{skip:[6,10]});giant(t,8.2,-10.5,-.4,{f:LAUGH,R:[-.5,-.2,-1.5]})});
/* 12 : the whole school */
shot(12,T0(12),GO,(l,u,t)=>{C([.5,1.95,-.6+u*.2],[.02,1.8,3.2],43);light('gold',0,1,2.5);out(t);const k=ez(sg(l,.75,1.1));tug(t,{ll:.44,str:1.2,lf:k<.5?{e:'closed',m:'teeth',br:-1,bl:.7}:{e:'open',m:'grin',br:-1,bl:.6,gy:-.1}});Ro.root.visible=false;sweatOn(Le,t);crowd(t,'laugh')});
const e12=TM.lines.find(q=>q.shot===12).end+.75;
shot(12.4,GO,e12,(l,u,t)=>{const sh=Math.sin(t*51)*.05*sg(l,.1,.5);C([2.3+sh,5.4+sh*.7,12.6-u*.4],[-.1,4.7,-6],54);light('gold',0,0,-1);const dz=dzAt(t);out(t,{dz});tug(t,{ll:.46,str:1.4,rl:.0,rf:l<1.0?LAUGH:SHOCK,rp:{hy:l>1.0?.5:0}});crowd(t,(k,x,z)=>l>.55+k*.05?'shock':'laugh');lab('+'+Math.max(1,Math.round(dz))+' M',0,12.6,-3,sg(l,.15,.4),{sz:200})});
shot(12.8,e12,T0(13),(l,u,t)=>{const sh=Math.sin(t*51)*.03;C([1.35+sh,1.6,2.4+sh],[-.1,2.85,-5],52);light('gold',0,1.5,-3);const dz=dzAt(t);out(t,{dz});const k=ez(sg(l,.15,.5));tug(t,{ll:.46,rl:.04,rf:{e:'wide',m:'o',br:.8,gx:lp(0,-.6,k),gy:-.4},rp:{hy:-.75*k,hx:-.1}});crowd(t,'shock',{skip:[6,10]})});
/* 13 : Rocco holds on */
const ribAt=t=>{const a=T0(13),b=T0(14);if(t<b){let r=RB;for(let i=0;i<4;i++)r+=.31*eo(sg(t,a+.05+i*.62,a+.33+i*.62));return r}return RB+1.24};
shot(13,T0(13),T0(14),(l,u,t)=>{const hit=Math.exp(-l*5)*.12,sh=Math.sin(l*60)*hit;C([1.9+sh,1.85+sh,3.3-u*.2],[-.12,2.05,-2.6],47);light('gold',0,1.5,-2);const rib=ribAt(t);out(t,{dz:10.1+rib-RB});tug(t,{rib,ll:.46,rl:.3,str:1.8,rf:{e:(t%1.1)<.6?'closed':'wide',m:'teeth',br:-.9,bl:.8},rp:{hz:Math.sin(t*27)*.04}});sweatOn(Ro,t);crowd(t,'shock',{skip:[6,10]})});
/* 14 : one more centimeter */
const c14=wt(14,'need')-.1,c14b=wt(14,'one')-.12,E1=LINE-.42,E2=LINE-.2;
shot(14,T0(14),c14b,(l,u,t)=>{C([.55,1.95,-.3],[.02,1.75,3.2],lp(43,36,u));light('gold',0,1,2.5);out(t,{dz:11.4});tug(t,{rib:E1,ll:.5,str:1.8,lf:{e:'open',m:'teeth',br:-1,bl:.8,wet:1,gy:.3}});Ro.root.visible=false;Le.arms.length;sweatOn(Le,t);crowd(t,'cheer',{skip:[12,9]})});
shot(14.6,c14b,TM.dur,(l,u,t)=>{const D=TM.dur-c14b,k=ez(sg(l,0,D));C(mix([7.9,1.7,.75],[2.9,1.12,LINE],k),mix([0,1.45,.75],[0,.98,LINE],k),lp(52,40,k));light('gold',0,1,.5);let r=lp(E1,E2,ez(sg(l,.1,.9)));r-=.2*ez(sg(l,1.15,1.5));r+=.24*ez(sg(l,1.75,D-.1));r+=Math.sin(t*31)*.012;out(t,{dz:11.5});tug(t,{rib:r,ll:.5,rl:.32,str:1.8,sw:.05,rf:{e:'closed',m:'teeth',br:-1,bl:.8}});crowd(t,'shock',{skip:[6,8,10,12,0,3]})});

/* frame */
const o=document.getElementById('o'),O=o.getContext('2d'),sm=document.createElement('canvas');sm.width=135;sm.height=240;const sx=sm.getContext('2d');
const vig=O.createRadialGradient(W/2,H*.47,H*.3,W/2,H*.5,H*.66);vig.addColorStop(0,'rgba(20,8,35,0)');vig.addColorStop(1,'rgba(20,8,35,.2)');
const keep=new Set([hemi,sun,sun.target,fill,fill.target,pt,pt2]);
const dtx=(s,x,y,z,f,lw=34)=>{O.save();O.translate(x,y);O.font=`${z}px LG`;O.textAlign='center';O.lineJoin='round';O.lineWidth=lw;O.strokeStyle='#15110d';O.strokeText(s,0,0);O.fillStyle=f;O.fillText(s,0,0);O.restore()};
const CY={1:1720,1.5:1650,2:1640,2.5:1640,3.5:1560,4:1640,5:1600,5.5:1640,7:1640,9:1640,10:1660,12.4:1690,14.6:1600};
window.frame=t=>{const s=SH.find(s=>t>=s.a&&t<s.b)||SH[SH.length-1];const l=t-s.a,u=cl(l/(s.b-s.a));sc.children.forEach(c=>{if(!keep.has(c))c.visible=false});LAB=null;LABS=[];room.desk.visible=true;s.f(l,u,t);
 O.globalCompositeOperation='source-over';O.globalAlpha=1;
 ren.render(sc,cam);O.drawImage(ren.domElement,0,0,W,H);
 sx.filter=night?'brightness(.75) contrast(2) blur(3px)':'brightness(.62) contrast(2) blur(3px)';sx.drawImage(o,0,0,135,240);O.globalCompositeOperation='screen';O.globalAlpha=night?.22:.1;O.imageSmoothingQuality='high';O.drawImage(sm,0,0,W,H);O.globalAlpha=1;O.globalCompositeOperation='source-over';
 O.fillStyle=vig;O.fillRect(0,0,W,H);
 if(LAB&&LAB[1]>0){O.save();const q=bk(LAB[1]);O.translate(W/2,360);O.scale(q,q);dtx(LAB[0],0,0,104,'#fff',30);O.restore()}
 LABS.forEach(q=>{const v=q.v.clone().project(cam),z=q.sz||120;O.font=`${z}px LG`;const hw=O.measureText(q.txt).width/2+30,x=cl((v.x+1)/2*W,hw,W-hw),y=cl((1-v.y)/2*H,z+110,H-500);O.save();O.translate(x,y);const s=bk(q.p);O.scale(s,s);O.rotate(-.05);dtx(q.txt,0,0,z,q.col||'#7dff5a',z*.28);O.restore()});
 const w=WD.find(w=>t>=w.a&&t<w.b);if(w){const q=.8+.2*bk(sg(t,w.a,w.a+.1));O.save();O.translate(W/2,(CY[s.id]||1600));O.scale(q,q);dtx(w.w.replace(/[.,!?]+$/,''),0,0,104,'#ffff2e',40);O.restore()}
};
window.SH=SH.map(({id,a,b})=>({id,a,b}));window.DUR=TM.dur;frame(.1);window.ready=true;
