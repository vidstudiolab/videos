import * as T from 'three';import * as L from './lib.js';import * as S from './village.js';
const {B,G:Gp,mk,cl,lp,ez,eo,bk,sg,tex,sign,makeChar,MAT,rr,R,pick,seed,F}=L;
await document.fonts.load('40px LG');await document.fonts.ready;
const TM=await(await fetch('timing.json')).json();const W=1080,H=1920;
const ren=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});ren.setPixelRatio(new URLSearchParams(location.search).get('hq')?1.5:1);ren.setSize(W,H,false);ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.toneMapping=T.NeutralToneMapping;ren.setClearColor(0,0);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(40,W/H,.3,4500);
const hemi=new T.HemisphereLight(),sun=new T.DirectionalLight(),fill=new T.DirectionalLight(),pt=new T.PointLight(0xffc070,0,14,1.6),pt2=new T.PointLight(0x9fd0ff,0,7,1.6);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-15,right:15,top:17,bottom:-15,near:1,far:90});sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;sun.shadow.radius=5;sc.add(hemi,sun,sun.target,fill,fill.target,pt,pt2);
const grad=(a,b,c)=>tex(8,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(.45,b);g.addColorStop(.75,c);x.fillStyle=g;x.fillRect(0,0,w,h)});
const PR={
 isle:{bg:grad('#1f86e6','#6cc4fa','#e8f7ff'),fog:'#cfeafa',sun:'#fff0d2',si:2.7,sp:[-5,12,12],hs:'#f2f7ff',hg:'#f0d8c0',hi:1.6,a:.15,l:.5,f:.65,ex:.98},
 rue:{bg:grad('#2f8fe6','#84ccf8','#fff0dc'),fog:'#dbe8f4',sun:'#fff0d2',si:2.75,sp:[-5,12,12],hs:'#f6f6ff',hg:'#f0cdb0',hi:1.8,a:.15,l:.55,f:.75,ex:1},
 camp:{bg:grad('#2f8fe6','#7cc8f8','#e6f6ff'),fog:'#c4e4fa',sun:'#fff0d2',si:2.9,sp:[-5,12,12],hs:'#eef6ff',hg:'#d2dca4',hi:1.8,a:.15,l:.5,f:.75,ex:1},
 gym:{bg:grad('#2f8fe6','#8fd0f8','#eaf7ff'),fog:'#cfe8f8',sun:'#fff0d4',si:2.5,sp:[-5,10,12],hs:'#fbfaff',hg:'#f3cfb0',hi:1.85,a:.15,l:.55,f:.6,ex:1},
 ward:{bg:grad('#2f8fe6','#8fd0f8','#fff0d8'),fog:'#d8ecf8',sun:'#fff0dc',si:2.3,sp:[-4,9,12],hs:'#fffaff',hg:'#f6d4c0',hi:1.85,a:.2,l:.6,f:.55,ex:1},
 jaca:{bg:grad('#2f8fe6','#84ccf8','#ffeede'),fog:'#d4e6f8',sun:'#fff0d6',si:2.8,sp:[-3.4,12,12],hs:'#f2f4ff',hg:'#f0cdb4',hi:1.8,a:.15,l:.45,f:.75,ex:1},
 mesa:{bg:grad('#3f93e6','#9fd0f4','#ffdcae'),fog:'#ffdcb4',sun:'#ffeccb',si:2.7,sp:[-5,11,12],hs:'#fff6ee',hg:'#f0bd94',hi:1.8,a:.35,l:.8,f:.75,ex:1},
 desk:{bg:grad('#2f8fe6','#8fd0f8','#eaf7ff'),fog:'#cfe8f8',sun:'#fff0d4',si:2.5,sp:[-5,11,12],hs:'#fbfaff',hg:'#f0cdb0',hi:1.85,a:.15,l:.55,f:.6,ex:1},
 hill:{bg:grad('#2f8fe6','#7cc6f8','#e8f6ff'),fog:'#c4e4f8',sun:'#fff0d4',si:2.8,sp:[-6,13,12],hs:'#eef5ff',hg:'#ecd0ac',hi:1.75,a:.15,l:.4,f:.75,ex:1},
 canal:{bg:grad('#2f8fe6','#7cc6f8','#fff0d8'),fog:'#cfe6f6',sun:'#fff0d0',si:2.9,sp:[-5,12,12],hs:'#eef5ff',hg:'#e6c8a4',hi:1.75,a:.15,l:.4,f:.75,ex:1},
 park:{bg:grad('#2f8fe6','#7cc6f8','#e4f6ff'),fog:'#bfe2f8',sun:'#fff2d8',si:2.9,sp:[-5,12,12],hs:'#eaf4ff',hg:'#c8d8a0',hi:1.75,a:.15,l:.3,f:.7,ex:1},
 cafe:{bg:grad('#2f8fe6','#8fd0f8','#fff0d8'),fog:'#cfe8f8',sun:'#fff0d4',si:2.5,sp:[-5,10,12],hs:'#fbfaff',hg:'#f3cfb0',hi:1.85,a:.2,l:.6,f:.6,ex:1},
 nite:{bg:grad('#1a2470','#4a4ab8','#b070d0'),fog:'#5a5ac0',sun:'#dfe4ff',si:2.1,sp:[-5,9,12],hs:'#d4dcff',hg:'#c89ad0',hi:1.75,a:.7,l:.8,f:.55,ex:1},
 lift:{bg:grad('#2f8fe6','#8fd0f8','#fff0d8'),fog:'#cfe8f8',sun:'#fff0d4',si:2.5,sp:[-5,9,13],hs:'#f4f8ff',hg:'#f0cfb0',hi:1.85,a:.2,l:.55,f:.6,ex:1},
 fall:{bg:grad('#2f8fe6','#8fd0f8','#ffeccf'),fog:'#cfe6ee',sun:'#fff0d0',si:2.8,sp:[-6,13,12],hs:'#eaf4ff',hg:'#e8b98a',hi:1.75,a:.15,l:.3,f:.65,ex:1},
 glow:{bg:grad('#5aa6e8','#ffcf9a','#ffe6b8'),fog:'#ffdcb0',sun:'#ffdca8',si:2.8,sp:[-6,12,12],hs:'#fff2e4',hg:'#e8b08a',hi:1.75,a:.4,l:.8,f:.8,ex:1},
 party:{bg:grad('#141a52','#4a3a9a','#c0609a'),fog:'#5a4a9a',sun:'#fff0d8',si:2.3,sp:[-5,9,12],hs:'#fff4ec',hg:'#f0b8a0',hi:1.85,a:.6,l:.75,f:.55,ex:1},
 bedn:{bg:grad('#141a52','#4a3a9a','#c0609a'),fog:'#5a4a9a',sun:'#e4dcff',si:1.7,sp:[-5,9,12],hs:'#e0dcff',hg:'#c8a0c0',hi:1.7,a:.6,l:.9,f:.5,ex:1},
 snow:{bg:grad('#3f97e8','#8ccaf6','#ffeedd'),fog:'#cfe6f8',sun:'#ffe9c4',si:2.5,sp:[-6,10,12],hs:'#dcecff',hg:'#e6d2cf',hi:1.35,a:.45,l:.9,f:.5,ex:.98},
 morn:{bg:grad('#5fa9e6','#a9d6f2','#ffe6c4'),fog:'#c9ddea',sun:'#ffe2b4',si:2.9,sp:[-6,14,12],hs:'#cfe6ff',hg:'#b99c86',hi:1.7,a:.12,l:.1,f:.45,ex:1},
 noon:{bg:grad('#3f97e8','#8ccaf6','#d8f0fb'),fog:'#a3d3f5',sun:'#fff3dc',si:3.0,sp:[6,15,12],hs:'#d8ecff',hg:'#b8a48e',hi:1.8,a:.08,l:.05,f:.8,ex:1},
 gold:{bg:grad('#5f9fe0','#ffc89a','#ffe3b0'),fog:'#ffd8ac',sun:'#ffd9a6',si:2.8,sp:[-6,17,11],hs:'#fff0e4',hg:'#b99a8e',hi:1.55,a:.5,l:.4,f:.9,ex:1},
 hall:{bg:grad('#3f97e8','#8ccaf6','#d8f0fb'),fog:'#ffe9c8',sun:'#fff0d8',si:2.5,sp:[-5,9,12],hs:'#ffffff',hg:'#f3cdb0',hi:1.9,a:.3,l:.6,f:.5,ex:1},
 eve:{bg:grad('#5f7fd0','#ffb98a','#ffe0a8'),fog:'#ffd2a4',sun:'#ffd4a0',si:2.7,sp:[-5,8,12],hs:'#fff8f0',hg:'#f0bfa0',hi:1.95,a:.5,l:1.6,f:.6,ex:1},
 dusk:{bg:grad('#1c2358','#57438f','#e08a86'),fog:'#6d5694',sun:'#a99cff',si:1.0,sp:[8,13,12],hs:'#8f8ae0',hg:'#5a4668',hi:1.35,a:1.5,l:3,f:.5,ex:1.08},
 room:{bg:grad('#20263f','#20263f','#20263f'),fog:'#20263f',sun:'#ffdcae',si:2.0,sp:[-4,9,8],hs:'#ffe9d0',hg:'#a87d62',hi:1.25,a:1.2,l:2.4,f:.35,ex:1},
 bed:{bg:grad('#20263f','#20263f','#20263f'),fog:'#20263f',sun:'#9fb4ff',si:.7,sp:[5,9,7],hs:'#9a94d8',hg:'#6a5070',hi:1.35,a:1.2,l:2.6,f:.25,ex:1.05},
 day:{bg:grad('#3f97e8','#8ccaf6','#d8f0fb'),fog:'#ffe6bd',sun:'#fff0d2',si:2.4,sp:[-4,8,10],hs:'#fff4e2',hg:'#d0a078',hi:1.7,a:.35,l:.6,f:.5,ex:1},
 evil:{bg:grad('#3a0f28','#a82b35','#ff8a4a'),fog:'#b8413c',sun:'#ff9a5a',si:2.8,sp:[-8,10,9],hs:'#ff9a90',hg:'#9a4a58',hi:2.15,a:1.2,l:1.5,f:.4,ex:1}};
function light(n,tx,ty,tz){const p=PR[n];sc.background=p.bg;sc.fog.color.set(p.fog);sun.color.set(p.sun);sun.intensity=p.si;sun.target.position.set(tx,ty,tz);{const day=['morn','noon','gold','day','hall','eve','snow','party','bedn','fall','glow','lift','nite','cafe','park','canal','hill','desk','mesa','jaca','camp','gym','ward','rue','isle'].includes(n),sx=SGN?SGN*Math.abs(p.sp[0]):day?(tx>1?-1:tx<-1?1:-1)*Math.abs(p.sp[0]):p.sp[0],back=cam.position.z<tz?-1:1;sun.position.set(tx+sx*1.8,ty+p.sp[1]*1.8,tz+p.sp[2]*1.8*(day?back:1))};hemi.color.set(p.hs);hemi.groundColor.set(p.hg);hemi.intensity=p.hi;MAT.a.emissiveIntensity=p.a;MAT.l.emissiveIntensity=p.l;fill.intensity=p.f;fill.position.copy(cam.position);fill.target.position.set(tx,ty,tz);ren.toneMappingExposure=p.ex*1.1;night=p.a>1;pt.intensity=0;pt2.intensity=0}
let night=false,SGN=0;sc.fog=new T.Fog(0xffffff,70,420);

/* sets */
const add=o=>{sc.add(o);return o};
const vil=add(S.makeVillage()),car=add(S.makeCar()),TB=add(S.makeTower()),fmel=add(S.makeMelon()),eggs=add(S.makeEggs()),pen=add(S.makePen()),heap=add(S.makeHeap()),LO=S.makeLoose(46).map(add),YH={sh:'#ffcf3a',sk:'#dba070',hc:'#2a1a16'},frs=add(S.makeFrames(YH)),sled=add((()=>{const b=new B();b.box(0,0,0,2.3,.12,1.5,'#b5793f');for(const s of[-1,1]){b.box(0,.02,s*.74,2.34,.34,.08,'#c98a4a');b.box(s*1.14,.02,0,.08,.34,1.5,'#c98a4a')}return b.build()})());
/* actors */
const fingers=(c,i,m)=>{const e=c.arms[i].e,q=[];for(let k=0;k<4;k++)q.push(mk(e,.062,.14,.13,c.o.skin,-.105+k*.07,-.5,0,.028));const th=mk(e,.08,.17,.12,c.o.skin,(i?-1:1)*.19,-.4,0,.03);th.rotation.z=(i?1:-1)*-.6;q.push(th);return q};
const per=o=>{const c=makeChar(o);for(const l of c.legs)mk(l,.475,.05,.605,'#ffffff',0,-.7,.05,.02);c.fg=[0,1].map(i=>fingers(c,i));c.kn=c.legs.map(l=>{const g=Gp(l,0,-.42,.02);mk(g,.43,.6,.44,o.pants,0,-.3,0,.06);mk(g,.45,.17,.58,o.shoe,0,-.62,.05,.06);g.visible=false;return g});c.ptr=mk(c.arms[1].e,.075,.26,.11,c.o.skin,-.03,-.6,.02,.03);c.pr=mk(c.arms[0].e,.08,.27,.12,c.o.skin,.105,-.6,.02,.03);c.ptr.visible=c.pr.visible=false;return c};
/* He : héros ; Da : père ; Gi : copine */
const He=per({skin:'#dba070',hair:'short',hc:'#2a1a16',brow:'#2a1a16',shirt:'#ffcf3a',stripe:'#ffffff',sleeve:'#ffcf3a',pants:'#3f6fd8',shoe:'#ff5a3c'});
const Da=per({skin:'#e8ab80',hair:'short',hc:'#8d8f9c',brow:'#5d5f6c',shirt:'#ffffff',stripe:'#2f6fd0',sleeve:'#ffffff',pants:'#2b3a66',shoe:'#4a3226',apron:0});
for(const s of[-1,1]){mk(Da.head,.33,.17,.13,'#6d6f7c',s*.155,.265,.44,.06).rotation.z=-s*.24;mk(Da.head,.15,.13,.11,'#6d6f7c',s*.33,.2,.43,.05).rotation.z=-s*.6}mk(Da.head,.2,.17,.17,'#e09a70',0,.37,.45,.07);mk(Da.tor,1.02,.34,.66,'#ffffff',0,.16,.02,.14);mk(Da.tor,1.03,.12,.67,'#2f6fd0',0,.14,.02,.05);
const Gi=per({skin:'#e8ab80',hair:'long',hc:'#3a2018',brow:'#3a2018',shirt:'#ff5a9a',sleeve:'#ff5a9a',pants:'#ffffff',shoe:'#ffffff'});
/* doigts du héros : matière à part, pour virer au violet */
const hm=new T.MeshStandardMaterial({color:'#dba070',roughness:.6}),hm0=new T.Color('#dba070'),hm1=new T.Color('#8a3ae0');He.fg.flat().forEach(m=>m.material=hm);He.arms.forEach(a=>{a.e.children[1].material=hm});
const TA=S.makeTower();He.root.add(TA);const HG=[['#ff6fae',-1.0,.16],['#35b5e8',-.95,-.3],['#5fcf7a',1.0,.16],['#ff8a3a',.95,-.3]].map(([c,x,z],i)=>{const g=S.makeHang(c,i);g.position.set(x,.92,z);He.tor.add(g);return g});
const yolk=Gp(He.head,0,.98,.05);{mk(yolk,.8,.1,.7,'#fffaf0',0,0,0,.05);mk(yolk,.18,.3,.1,'#fffaf0',-.25,-.14,.38,.04);const m=new T.Mesh(new T.SphereGeometry(.2,18,12),new T.MeshStandardMaterial({color:'#ffc21a',roughness:.25}));m.position.y=.08;m.scale.y=.7;yolk.add(m)}
const phone=Gp(He.legs[1],.1,.02,.25);{mk(phone,.26,.34,.06,'#20242e',0,.0,0,.03);const s=new T.Mesh(new T.PlaneGeometry(.2,.26),new T.MeshBasicMaterial({color:'#6fe0ff'}));s.position.z=.034;phone.add(s)}
const Ac=[He,Da,Gi];Ac.forEach(c=>sc.add(c.root));
const tearM=new T.MeshStandardMaterial({color:'#6fc8ff',roughness:.15}),tears=[...Array(10)].map(()=>{const m=new T.Mesh(new T.SphereGeometry(.075,12,9),tearM);m.scale.y=1.5;sc.add(m);return m});
const stk2=[...Array(18)].map((_,i)=>{const m=new T.Mesh(new T.BoxGeometry(.035,.035,1),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.45,depthWrite:false}));m.userData=[rr(0,6.28),rr(.5,1.7),rr(0,1),rr(-.3,.8)];sc.add(m);return m});
const ringM=[.3,.22,.15].map(o=>new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:o,depthWrite:false})),rings=[...Array(9)].map((_,i)=>{const m=new T.Mesh(new T.TorusGeometry(1,.035,6,40),ringM[i%3]);m.rotation.x=-Math.PI/2;m.renderOrder=3;sc.add(m);return m});
const chM=['#ff4f7a','#ffd23a','#ffffff','#5fbf6a'].map(c=>new T.MeshStandardMaterial({color:c,roughness:.8})),chips=[...Array(40)].map((_,i)=>{const m=new T.Mesh(new T.SphereGeometry(rr(.045,.1),12,9),chM[i%4]);m.castShadow=true;m.userData=[rr(-1,1),rr(.3,1),rr(-1,1),rr(3,9)];sc.add(m);return m});
const swM=new T.MeshStandardMaterial({color:'#6fd0ff',roughness:.2}),sweat=[...Array(6)].map(()=>{const m=new T.Mesh(new T.SphereGeometry(.055,10,8),swM);m.scale.y=1.4;sc.add(m);return m});
const duM=[.75,.5].map(o=>new T.MeshStandardMaterial({color:'#ffeec4',transparent:true,opacity:o,roughness:1,depthWrite:false})),dust=[...Array(44)].map((_,i)=>{const m=new T.Mesh(new T.SphereGeometry(1,12,9),duM[i%2]);m.userData=[rr(-12,12),rr(0,1),rr(.5,1.1),rr(-.8,.8)];sc.add(m);return m});
const burst=(p,l,o={})=>{const n=o.n||16,k0=o.k0||0;for(let i=k0;i<Math.min(40,k0+n);i++){const m=chips[i],[a,b,c,r]=m.userData,q=l*(o.sp||1);if(q<0||q>1.4)continue;m.visible=true;m.position.set(p.x+a*q*(o.w||1.3),Math.max(o.y0??.05,p.y+b*q*(o.up??2.6)-4.9*q*q),p.z+(c*.5+.6*(o.z??1))*q*(o.w||1.3));m.rotation.set(r*q,r*q*1.3,0);m.scale.setScalar(o.s||1)}};
const puff=(p,l,o={})=>{const d=o.d||.7,q=l/d;if(q<0||q>1)return;for(let i=(o.k0||0);i<(o.k0||0)+(o.n||12);i++){const m=dust[i%44],a=i*2.4;m.visible=true;m.position.set(p.x+Math.cos(a)*eo(q)*(o.r||.8),p.y+.1+q*.5*(i%3)*.5,p.z+Math.sin(a)*eo(q)*(o.r||.8)*.6);m.scale.setScalar(Math.max(.01,(o.s||.2)*(1+(i%3)*.4)*(1-q)))}};
/* timing */

const stM=new T.MeshStandardMaterial({color:'#9fd64a',transparent:true,opacity:.7,roughness:1,depthWrite:false}),stk=[...Array(12)].map(()=>{const m=new T.Mesh(new T.SphereGeometry(1,12,9),stM);sc.add(m);return m});
const stink=(x,y,z,t,o={})=>stk.forEach((m,i)=>{const q=(t*.55+i/12)%1,s=(i%3)-1;m.visible=true;m.position.set(x+s*(o.w||.3)+.1*Math.sin(q*9+i),y+q*(o.h||.9),z);m.scale.setScalar((o.s||.075)*Math.sin(q*3.14)*(1+(i%2)*.4))});
/* timing */
const WD=[],ST={};TM.lines.forEach((l,i)=>{ST[l.shot]=i?l.start-.12:0;l.words.forEach(([w,a,e],j)=>WD.push({s:l.shot,w,a,b:j+1<l.words.length?l.words[j+1][1]:l.end+.22}))});
const wt=(s,k,n=0)=>{const q=WD.filter(w=>w.s===s&&w.w.toLowerCase().replace(/[^a-z]/g,'')===k)[n];if(!q)throw Error('word '+s+k);return q.a},T0=s=>ST[s];
let CNT=null,STP=null;let LABS=[];const lab=(txt,x,y,z,p,o={})=>{if(p>0)LABS.push({txt,v:new T.Vector3(x,y,z),p,...o})};
const V=(x,y,z)=>new T.Vector3(x,y,z);
const C=(a,b,f=40,r=0,K=1.3)=>{a=a.map((v,i)=>b[i]+(v-b[i])*K);cam.position.set(...a);cam.up.set(0,1,0);cam.fov=f*1.27;cam.updateProjectionMatrix();cam.lookAt(...b);if(r)cam.rotateZ(r);cam.updateMatrixWorld()};
const mix=(a,b,u)=>a.map((v,i)=>lp(v,b[i],u)),mixA=(a,b,g)=>[0,1,2,3,4].map(i=>lp(a[i]||0,b[i]||0,g));
const blink=(t,f)=>((t%2.7)<.11&&(!f.e||f.e==='open'||f.e==='wide'))?{...f,e:'closed'}:f;
const put=(o,x,y,z,ry=0,s=1)=>{o.visible=true;o.position.set(x,y,z);o.rotation.set(0,ry,0);o.scale.setScalar(s);return o};
const hold=(c,i)=>{c.root.updateMatrixWorld(true);const v=V();c.arms[i].hold.getWorldPosition(v);return v},mid=c=>hold(c,0).add(hold(c,1)).multiplyScalar(.5);
const LAUGH={e:'happy',m:'open',by:.6},SHOCK={e:'wide',m:'o',br:.5,by:.8};

const sweatOn=(c,t)=>{sweat.forEach((m,i)=>{const q=(t*1.6+i/6)%1,s=i%2?1:-1,v=V(s*(.4+q*.5),.75+q*.5-q*q*1.1,.2);c.head.localToWorld(v);m.visible=true;m.position.copy(v)})};
const poseC=(c,p,rx,ry,rz,o)=>{const e=new T.Euler(rx,ry,rz,'YXZ'),v=V(0,1.3,0).applyEuler(e);c.pose({...o,x:p.x-v.x,y:p.y-v.y,z:p.z-v.z,rx,ry,rz})};
const st3M=new T.MeshBasicMaterial({color:'#fff6b0',toneMapped:false}),star9=[...Array(9)].map(()=>{const m=new T.Mesh(new T.ConeGeometry(.05,.5,4),st3M);sc.add(m);return m});
function star3(l,x,y,z){const q=l/.35;if(q<0||q>1)return;star9.forEach((m,i)=>{const a=i/9*6.28;m.visible=true;m.position.set(x+Math.cos(a)*(.2+q*.6),y+Math.sin(a)*(.2+q*.6),z);m.rotation.z=a-Math.PI/2;m.scale.setScalar(1.1*(1-q)+.01)})}
const SH=[];const shot=(id,a,b,f)=>SH.push({id,a,b,f});let LAB=null;

/*SHOTS*/
duM.forEach((m,i)=>{m.color.set(i?'#fff6ea':'#ffffff');m.emissive.set('#ffffff');m.emissiveIntensity=.15});
let FLS=0,SPL=null;const CY={};
const talk=(t,a='open',b='o')=>t%.24<.14?a:b;
const dec=(x,w=50,d=8)=>x>0?Math.sin(x*w)*Math.exp(-x*d):0;
const PI=Math.PI,Q=PI/2,DOWN={L:[0,.08,-.15],R:[0,.08,-.15]};
const LP=(a,b,u)=>[0,1,2,3,4].map(i=>lp(a[i]||0,b[i]||0,u));
const P=(c,p)=>{c.pose({...DOWN,...p,f:(p.t||0)<1||p.nbk?p.f||{}:blink(p.t||0,p.f||{})});c.ptr.visible=c.pr.visible=false;c.kn.forEach(k=>{k.visible=!!p.kn;k.rotation.x=1.5+(p.kx||0)});c.legs.forEach((l,i)=>{l.visible=!p.nl;l.children[1].visible=l.children[2].visible=!p.kn;if(p.lg)l.rotation.x=p.lg[i];l.rotation.z=(p.sp||0)*(i?1:-1)});return c};
const YELL={e:'wide',m:'yell',br:.6,by:.7},JOY={e:'happy',m:'open',by:.5};
const k01=(t,a,b)=>ez((t-a)/(b-a)),{Z1,Y1,ZH,sY,rY,HW,SD,SR}=S;
const cm=(a,b,f=50,r=0)=>C(a,b,f/1.27,r,1);
const Se=(t,x,y,z,o={})=>{light('isle',x,y,z);vil.visible=true;vil.anim(t);if(o.car!==0){car.visible=true;car.position.set(o.cx||3.1,0,-3.6);car.rotation.set(0,-.5,0)}frs.visible=true;frs.position.set(-1.9,Y1+2.35,ZH-.14);frs.scale.setScalar(.86)};
/* héros : tw = réglages de la tour portée (0 = sans), hg = sacs aux bras, eg = boîte d'œufs entre les dents */
const ARM=[-2.98,-.13,-.06];
const he=(t,p0)=>{const{tw:TW,...p}=p0,c=!!TW;P(He,{...(c?{L:ARM,R:ARM}:{}),...p,t});He.arms.forEach(a=>a.a.scale.y=c?(p.as||1.3):1);TA.visible=c;if(c){TA.position.set(0,2.56+(p.hop||0),.06);TA.rotation.set(-(p.rx||0)*.6,0,0);TA.set({t,...TW})}
 HG.forEach((g,i)=>{g.visible=!!p.hg;g.rotation.z=-(p.rz||0)+.14*Math.sin(t*9+i*1.4)*(p.hs||1);g.rotation.x=.16*Math.sin(t*8+i);g.rip.visible=false});yolk.visible=!!p.yo;phone.visible=!!p.ph;hm.color.copy(hm0).lerp(hm1,p.pu||0);
 if(p.eg){He.root.updateMatrixWorld(true);const v=V(0,.16,.6);He.head.localToWorld(v);eggs.visible=true;eggs.position.copy(v);eggs.quaternion.copy(He.head.getWorldQuaternion(new T.Quaternion()))}};
/* père */
const DS=1.28,CROSS={R:[-.95,.1,-.45,0,-1.3],L:[-1.1,.1,-.45,0,-1.3]},GRUMP={e:'half',m:'flat',br:-.9,by:-.2};
const da=(t,p)=>{P(Da,{s:DS,...CROSS,...p,t});if(p.pen!=null){const A=p.pen;Da.root.updateMatrixWorld(true);const v=V(0,-.5,.14);Da.arms[A].e.localToWorld(v);pen.visible=true;pen.position.copy(v);pen.quaternion.copy(Da.arms[A].e.getWorldQuaternion(new T.Quaternion()));pen.rotateX(1.35);pen.scale.setScalar(1.3)}};
const gi=(t,p)=>P(Gi,{s:.95,...p,t});
const OFFER=[-1.3,.02,-.1];
/* marche dans l'escalier */
const climb=(z,x=0)=>({x,y:rY(z),z,walk:z*5.2,wa:.8});
const cry=(c,t,n=10)=>tears.slice(0,n).forEach((m,i)=>{const q=(t*1.5+i/n)%1,s=i%2?1:-1,v=V(s*(.22+q*.75),.42+q*.45-q*q*1.3,.5+q*.25);c.head.localToWorld(v);m.visible=true;m.position.copy(v)});
/* objets qui dévalent derrière z0 */
const flood=(t,z0,v,o={})=>LO.forEach((m,i)=>{const[a,b,c,d,e,f]=m.userData.r,z=z0+(o.b||1)+b*(o.len||6)+Math.sin(t*3+e)*.3,x=a*2.0,ph=(t*(2.2+f)+b*3)%1;if(z>Z1+.5)return;m.visible=true;m.position.set(x,rY(z)+.2+Math.sin(ph*PI)*(.5+f*.9),z);m.rotation.set(-t*9*f+e,e,t*5*d);m.scale.setScalar(1.25)});
const e_=(s)=>TM.lines.find(l=>l.shot===s).end;
/* ===== 1 : la pastèque tombe, il se jette dessous, la tour penche ===== */
const KT=.72,UPT=1.02;
shot(1,0,T0(2),(l,u,t)=>{Se(t,.3,1,0);const run=cl(t/.5),lun=k01(t,.34,.62),back=k01(t,UPT,UPT+.3),x=lp(-1.3,.35,ez(cl(t/.66)))-.15*back,z=lp(-2.9,-.9,eo(t/.7));
 const rz=.36*lun*(1-back)-.16*(1-lun)*Math.sin(t*16+.8),kick=k01(t,UPT-.14,UPT)*(1-back);
 he(t,{x,y:0,z,ry:.12,rz,walk:lun>.3?undefined:t*21+1,wa:1.35,lean:.12*(1-lun),sp:.62*lun*(1-back)+.5*kick,lg:lun>.3?[.1,-.25-.5*kick]:undefined,hx:lp(-.35,.25,lun)*(1-back)-.3*back,hy:.45*lun*(1-back),tw:{bx:lp(.55,-1.1,lun)*(1-back)+.25*dec(t-UPT-.3,14,3),w:.05,nm:t<1.42},hg:1,hs:2.5,f:lun>.5&&t<UPT?{e:'wide',m:'teeth',gx:.9,gy:.6,br:.7,by:.5}:{...YELL,gy:-.8,mh:1.1}});
 He.root.updateMatrixWorld(true);const foot=V(.1,-.62,.2);He.legs[1].localToWorld(foot);const s0=V(-1.15,7.2,-.75),q=cl(t/KT);let p;if(t<KT)p=V(lp(s0.x,foot.x,q),lp(s0.y,foot.y+.62,q*q*.8+.2*q),lp(s0.z,foot.z,q));else if(t<UPT)p=V(foot.x,foot.y+.55+.07*dec(t-KT,30,9),foot.z);else{const w=(t-UPT)/.42;p=V(lp(foot.x,x,w),.9+15*w*(1-w*.45),lp(foot.z,z,w))}
 if(t<1.42){fmel.visible=true;fmel.position.copy(p);fmel.rotation.set(t*7,0,t<KT?t*9:KT*9+(t>UPT?(t-UPT)*12:0))}
 if(t>KT-.02)puff(V(foot.x,.1,foot.z),t-KT,{r:1.1,s:.22,d:.5});LO.slice(0,18).forEach((m,i)=>{if([4,6,7,8].includes(m.userData.k))return;const[a,b,c,d,e,f]=m.userData.r,w=t+.12;m.visible=true;m.position.set(-.9+a*1.4+Math.sign(a)*(.5+w*1.8),Math.max(.18,6.2+b*2-9*w*w*(.7+f*.4)),-1.6+c*.8);m.rotation.set(w*7*d,e,w*8*a)});
 const a=eo(t/.95);cm([lp(-.9,.75,a),lp(8.3,4.1,a),lp(4.3,6.6,a)],[lp(-1.0,.35,a),lp(3.3,lp(2.3,3.5,k01(t,1,1.5)),a),lp(-2.2,-1,a)],lp(62,58,a),lp(.22,-.05,a))});
/* ===== 2 : la caméra grimpe tout l'escalier jusqu'au père ===== */
shot(2,T0(2),T0(3),(l,u,t)=>{const a=ez(cl(l/.78)),b=eo(cl((l-.7)/1));Se(t,0,lp(4,Y1+1,a),lp(8,Z1,a));if(a<.35)he(t,{x:.9,y:0,z:-.9,ry:0,hg:1,tw:{w:.02}});
 da(t,{x:.75,y:Y1,z:Z1+1.3,ry:PI,hx:.12,hy:.0,f:{...GRUMP,gy:.3}});gi(t,{x:-1.35,y:Y1,z:Z1+3.2,ry:PI-.1,hop:.1*Math.abs(Math.sin(t*9)),L:[-2.7,-.45,-.1+.25*Math.sin(t*16)],R:[-2.7,-.45,-.1-.25*Math.sin(t*16)],f:JOY});
 cm([lp(-.7,-.25,a),lp(3.6,Y1+2.0,a)+1.6*Math.sin(a*PI),lp(-6,Z1-4.9+.5*b,a)],[lp(0,-.0,a),lp(7,Y1+2.2,a),lp(12,Z1+2.2,a)],lp(60,56,a))});
/* ===== 3 : les cadres barrés, le dernier est le sien ===== */
shot(3,T0(3),T0(4),(l,u,t)=>{Se(t,-2,Y1+1,ZH-2);const k=wt(3,'liked')-T0(3),a=ez(cl(l/(k+.55))),x=lp(-.1,-4.35,a),tp=Math.max(0,l-k-.75);da(t,{x:-5.6,y:Y1,z:ZH-.95,ry:PI-.45,hy:-.2-.35*k01(l,1.35,1.6),hx:.05,L:CROSS.L,R:[-1.45+.07*Math.sin(tp*17)*(tp>0),.12,-.75],pen:0,f:{...GRUMP,gx:-.4}});cm([x+.15,Y1+2.35,ZH-3.7-.7*a],[x-.25*a,Y1+2.3,ZH],56,.03-.03*a)});
/* ===== 4 : besoin d'aide ? ===== */
const ask=(id,a,b,o)=>shot(id,a,b,(l,u,t)=>{Se(t,0,Y1+1,Z1);const g=k01(t,a+.05,a+.4),dr=o.drop?k01(t,o.drop,o.drop+.35):0,g2=g*(1-dr);da(t,{x:0,y:Y1,z:Z1+.9,ry:PI,lean:.12*g2,hx:.14+.16*dr,R:CROSS.R,L:LP(LP(CROSS.L,OFFER,g),[-.2,.1,-.15],dr),f:dr>.4?{e:'open',m:'sad',br:.8,gy:.6}:{...GRUMP,m:t<e_(id)&&t>a+.12?talk(t,'open','flat'):'flat',gy:.4}});gi(t,{x:-1.55,y:Y1,z:Z1+2.8,ry:PI,L:[-2.3,.35,-1.2],R:[-2.3,.35,-1.2],f:{e:'wide',m:'wavy',br:.8}});const q=o.k||0;cm([lp(1.15,1.0,u)-q*1.9,Y1+.9+q*.3,Z1-4.1+.35*u+q*.5],[lp(-.05,.0,u),Y1+2.15,Z1+.8],56,q?-.05:.04)});
ask(4,T0(4),T0(4.5),{});
/* ===== 4.5 et 5 : je gère / je ne gère pas ===== */
shot(4.5,T0(4.5),T0(5),(l,u,t)=>{Se(t,0,3,1);const z=1.4+.25*u;he(t,{...climb(z,0),walk:undefined,hg:1,hx:-.16,hy:.16*Math.sin(l*13)*(l<.5),tw:{bx:.22*Math.sin(l*5),w:.02},f:{e:l>.75?'wide':'happy',m:l<1?talk(t,'grin','open'):'grin',by:.7,br:.4}});if(l>.7)sweatOn(He,t);cm([1.5,4.9,10.4-.7*u],[0,4.35,1.2],57,-.02)});
shot(5,T0(5),T0(5.5),(l,u,t)=>{Se(t,0,3,1);const w=Math.sin(l*5.4),x=1.25*w,z=lp(1.6,-1.2,ez(l/1.0))+lp(0,3.0,k01(l,1.15,1.9));he(t,{x,y:rY(z),z,walk:t*19,wa:1.2,rz:-.1*w,ry:.25*Math.cos(l*5.4),hg:1,hs:2.6,hx:-.25,hy:-.3*w,tw:{bx:-1.0*Math.sin(l*5.4-.7),bz:.25*Math.sin(l*7),w:.03},f:{...YELL,mh:.8}});sweatOn(He,t);puff(V(x,rY(z),z),(l%.34),{r:.7,s:.16,d:.34});cm([.9,5.6,9.6],[x*.35,3.9,z*.5],60,.05*w)});
/* ===== 5.5 : par-dessus l'épaule du père, tout l'escalier ===== */
shot(5.5,T0(5.5),T0(6),(l,u,t)=>{Se(t,0,Y1-4,Z1-10);const z=10+2.0*l;he(t,{...climb(z,.1*Math.sin(t*4)),hg:1,tw:{bx:.5*Math.sin(t*3.6),w:.02},f:YELL});da(t,{x:-1.05,y:Y1,z:Z1-.3,ry:PI,hx:.16});cm([.75-.3*u,Y1+4.3,Z1+4.3-.3*u],[-.1,Y1-2.2+.3*u,Z1-13],56)});
/* ===== 6 : doigts violets ===== */
shot(6,T0(6),T0(6.5),(l,u,t)=>{const z=10+.5*l,y=rY(z);Se(t,0,y+2,z);const p=k01(t,wt(6,'fingers'),wt(6,'purple')+.35),s=.018*Math.sin(t*50)*p;he(t,{...climb(z),hg:1,as:1.17,x:s,pu:p,hx:-.14,hy:.22*Math.sin(l*3.2),hz:s*2,tw:{w:.012*p,bx:.15*Math.sin(t*2)},f:{e:p>.6?'one':'wide',m:'teeth',br:.9,bl:.28+.5*p,gy:-.9}});sweatOn(He,t);const a=ez(l/1.9);cm([lp(-.6,.2,a),y+lp(1.75,1.9,a),z+lp(3.9,5.0,a)],[lp(-.25,0,a),y+lp(2.3,2.2,a),z],46,lp(-.08,0,a))});
/* ===== 6.5 : le téléphone ===== */
shot(6.5,T0(6.5),T0(6.8),(l,u,t)=>{const z=15,y=rY(z);Se(t,0,y+2,z);const r=t>wt(6.5,'phone')-.05?1:0,b=r*((t*3.2%1)<.62?1:.25),s=.05*Math.sin(t*95)*b;he(t,{x:s,y,z,hg:1,hs:1+2*r,pu:1,ph:1,hx:.18*r,tz:s*.8,rz:s*.6,lg:[.0,-.12],tw:{w:.085*b,ws:60,bx:.3*Math.sin(t*6)*r},f:r?{e:'wide',m:'wavy',gy:1,gx:.4,br:.9,by:.5}:{e:'wide',m:'teeth',br:.6}});if(r)lab('BZZZ!',1.0,y+.95,z+.6,cl((t-wt(6.5,'phone'))/.18),{sz:96,col:'#6fe8ff'});sweatOn(He,t);const a=ez(l/.9);cm([lp(.75,.5,a),y+lp(2.1,3.9,a),z+lp(4.3,9.3,a)],[lp(.3,0,a),y+lp(1.3,3.8,a),z],58,.04*(1-a))});
/* ===== 6.8 et 6.9 : les œufs ===== */
const CT=wt(6.9,'catch')+.08;
shot(6.8,T0(6.8),T0(7),(l,u,t)=>{const z=19,y=rY(z);Se(t,0,y+2,z);const sl=k01(t,wt(6.8,'eggs')-.1,wt(6.8,'escape')+.3),fa=cl((t-CT+.42)/.42),got=t>=CT;he(t,{x:0,y,z,hg:1,pu:1,lean:got?.0:-.05,hop:-.1*Math.abs(dec(t-CT,16,6)),hx:got?-.08+.2*dec(t-CT,18,5):-.45,hz:-.1*sl,tw:{bx:.42*sl*(1-k01(t,CT,CT+.4)),w:.015},eg:got,f:got?{e:t<CT+.25?'closed':'wide',m:'teeth',by:.7,br:.3}:{e:'wide',m:fa>0?'yell':'o',mh:1.1,gy:-1,br:.7,by:.8}});
 if(!got){const x0=lp(.55,-.62,sl);eggs.visible=true;eggs.position.set(lp(x0,0,fa),lp(y+4.72-.1*sl,y+1.82,fa*fa),z+lp(.72,.72,fa)+.25*Math.sin(fa*PI));eggs.rotation.set(fa*6.28,0,lp(.05,.3,sl)*(1-fa)+.05*Math.sin(t*26)*sl)}else star3(t-CT,0,y+1.95,z+1.1);const a=k01(t,CT-.45,CT+.15);cm([lp(-.9,.5,a),y+lp(3.0,2.5,a),z+lp(6.9,4.6,a)],[lp(-.15,0,a),y+lp(3.7,2.35,a),z],56,lp(.06,0,a))});
ask(7,T0(7),T0(7.5),{k:1});
shot(7.5,T0(7.5),e_(7.5)+.18,(l,u,t)=>{const z=22,y=rY(z);Se(t,0,y+2,z);he(t,{x:0,y,z,hg:1,hs:2,pu:1,eg:1,hx:-.12,hy:.5*Math.sin(l*17)*(1-.4*u),tw:{w:.03,bx:.2*Math.sin(l*9)},f:{e:'wide',m:'teeth',by:.9,br:.5}});sweatOn(He,t);cm([.7,y+2.7,z+4.5-.3*u],[0,y+2.35,z],54,-.03)});
shot(7.6,e_(7.5)+.18,T0(8),(l,u,t)=>{Se(t,0,Y1+1,Z1);const d=k01(l,.12,.5);da(t,{x:0,y:Y1,z:Z1+.9,ry:PI,lean:.1*(1-d),hx:.1+.22*d,R:[-.1,.1,-.15],L:LP(OFFER,[-.2,.1,-.15],d),f:{e:'open',m:'sad',br:1,gy:.7*d}});cm([.35,Y1+2.0,Z1-3.1+.2*u],[-.05,Y1+2.25,Z1+.9],52)});
/* ===== 8 : trois marches, le sac craque ===== */
const ZF=Z1-3*SD-.35,RP=wt(8.5,'rips'),YF=rY(ZF);
shot(8,T0(8),T0(8.5)+.1,(l,u,t)=>{Se(t,0,YF+2,ZF);he(t,{...climb(ZF-.5+.5*ez(u)),hg:1,pu:1,eg:1,hx:-.12,hop:.05*Math.abs(Math.sin(t*9)),tw:{w:.015,bx:.16*Math.sin(t*4)},f:{e:'happy',m:'teeth',by:.7}});sweatOn(He,t);da(t,{x:-1.5,y:Y1,z:Z1+.8,ry:PI,hx:.1});cm([.95,YF+4.2,ZF+7.2-.4*u],[-.1,YF+3.3,ZF],66)});
shot(8.5,T0(8.5)+.1,RP+.5,(l,u,t)=>{Se(t,0,YF+2,ZF);const r=t>RP;he(t,{x:0,y:YF,z:ZF,hg:1,pu:1,eg:1,hx:r?.42:0,hy:r?.35:0,tw:{w:r?.03:.01},f:{e:'wide',m:'teeth',gx:r?.9:.5,gy:1,br:.9,by:.6}});HG[2].rip.visible=r;const g=HG[2];g.rotation.z+=r?.2*dec(t-RP,30,5):.03*Math.sin(t*60);if(r)[0,1,2].forEach(i=>{const m=LO[i*11+(i?i-1:0)],w=Math.max(0,t-RP-i*.07),b=Math.abs(Math.cos(w*9))*Math.exp(-w*2)*1.0;m.visible=true;m.position.set(1.0-i*.35*w*3,YF+.2+(w<.17?1.0*(1-(w/.17)**2):b*.5),ZF+.3+w*.9-i*.1);m.rotation.set(w*9,0,w*5);m.scale.setScalar(1.2)});cm([1.75,YF+2.0,ZF+3.9-.4*u],[.45,YF+1.35,ZF],52,-.06)});
/* glissade, chute, descente en luge */
const SP=RP+.5,SU=RP+1.15,CR=RP+2.72;
shot(8.6,SP,SU,(l,u,t)=>{Se(t,0,YF+2,ZF);const a=ez(u);he(t,{x:.1,y:YF+.9*Math.sin(u*PI*.8),z:ZF-.3*a,rx:-1.15*a,lg:[-.9*a+.5*Math.sin(l*30),-.6*a-.5*Math.sin(l*30)],L:LP(ARM,[-2.3,-.9,-.1],a),R:LP(ARM,[-2.3,-.9,-.1],a),hg:1,hs:3,f:{...YELL,mh:1.2}});
 const k=TB;k.visible=true;k.position.set(0,YF+2.6-1.2*a,ZF-.4*a);k.rotation.set(-.75*a,0,.1*a);k.scale.setScalar(1);k.set({bx:1.3*a,bz:-1.5*a,w:.06,t,nm:1});fmel.visible=true;fmel.position.set(.3+1.2*u,YF+7.4+1.2*u-2*u*u,ZF-.5-1.2*u);fmel.rotation.set(l*8,0,l*5);LO.slice(0,30).forEach((m,i)=>{const[x,b,c,d,e,f]=m.userData.r,w=l*1.5;m.visible=true;m.position.set(x*(.9+w*2.4),YF+3.2+b*3.5+(1+d)*3*w-7*w*w,ZF+c*(.6+w*1.6));m.rotation.set(w*6*d,e,w*7)});cm([.9,YF+3.1,ZF+7.6],[0,YF+3.2-.5*a,ZF],62,.1*a)});
shot(8.7,SU,CR,(l,u,t)=>{const z=lp(Z1-5,-.6,Math.pow(u,1.15)),y=rY(z),j=.22*Math.abs(Math.sin(l*23)),sw=Math.sin(l*7)*.55*(1-u);Se(t,0,y,z);sled.visible=true;sled.position.set(sw,y+.16+j,z);sled.rotation.set(-.36+.08*Math.sin(l*31),PI,.12*Math.sin(l*17));
 he(t,{x:sw,y:y-.05+j,z:z+.1,ry:PI,rx:.26,rz:.1*Math.sin(l*15),sit:1,kn:1,L:[-2.75+.3*Math.sin(l*24),-.75,-.1],R:[-2.75-.3*Math.sin(l*24),-.75,-.1],f:{...YELL,mh:1.2}});flood(t,z,0,{b:1.3,len:7});fmel.visible=true;const mz=z+2.3;fmel.position.set(-sw-.3,rY(mz)+1.6+.9*Math.abs(Math.sin(l*8)),mz);fmel.rotation.set(-l*14,0,0);puff(V(sw,y,z+.8),l%.3,{r:1.3,s:.3,d:.3});cm([sw*.4+.5,y+1.5-.4*u,z-6.2],[sw*.5,y+2.3,z+1.4],64,.07*Math.sin(l*9))});
/* ===== 9 : écroulé, il me déteste ===== */
const HZ=-2.6,HX=-1.15;
const buried=(t,o)=>{heap.visible=true;heap.position.set(HX,0,HZ);heap.rotation.y=0;he(t,{x:HX,y:-.72,z:HZ,yo:1,...o})};
shot(8.8,CR,T0(9),(l,u,t)=>{Se(t,HX,1,HZ,{cx:9});const p=bk(cl(l/.28));buried(t,{y:-.72-1.2*(1-p),ry:0,hz:.18*dec(l,20,4),hy:.12*Math.sin(l*9),L:[-2.5,-.7,-.3],R:[-2.5,-.7,-.3],f:{e:l<.3?'wide':'half',m:'flat',gy:-.3}});puff(V(HX,.2,HZ),l,{r:3.2,s:.6,d:.7,n:20});LO.slice(0,24).forEach((m,i)=>{if([4,8].includes(m.userData.k))return;const[x,b,c,d,e,f]=m.userData.r,w=l*1.2,y=.3+(3+4*b)*w-9*w*w;if(y<.15)return;m.visible=true;m.position.set(HX+x*(1+w*4),y,HZ+c*(.8+w*3));m.rotation.set(w*9*d,e,w*7)});cm([HX+1.1,2.5-.06*dec(l,40,6),HZ+6.3],[HX,1.15+.1*dec(l,40,6),HZ],52)});
shot(9,T0(9),wt(9,'hates')-.05,(l,u,t)=>{Se(t,HX,1,HZ,{cx:9});buried(t,{ry:.1,L:[-.5,.6,-.6],R:[-.5,.6,-.6],hx:-.18*ez(u),f:{e:'open',m:'sad',br:1,gy:-.9*ez(u)}});cm([HX+.8,2.2,HZ+4.6-.2*u],[HX,1.25,HZ],50)});
shot(9.5,wt(9,'hates')-.05,T0(10),(l,u,t)=>{const z=lp(7.4,4.2,u),y=rY(z);Se(t,0,y+1,z);da(t,{...climb(z),walk:t*7.2,wa:.7,ry:PI,hx:.28,R:[-.1,.12,-.2],L:[-1.25,.1,-1.0],pen:1,f:{...GRUMP,gy:.6}});cm([.9,.7,-3.0],[0,y+1.75+.2*u,z],56,.07)});
/* ===== 10 : dernière demande ===== */
const DX=1.25,DZ=-1.9;
const duo=(l,u,z=0)=>cm([.15,2.5,-11.4+z],[.05,2.0,-2],50);
shot(10,T0(10),T0(11),(l,u,t)=>{Se(t,0,1,-2,{cx:9});const g=k01(t,T0(10),T0(10)+.45);buried(t,{ry:PI-.35+.3*0-.55,hx:-.28,hy:-.1,L:[-.5,.6,-.6],R:[-.5,.6,-.6],f:{e:'wide',m:'sad',br:1,gx:-.6,gy:-.7}});da(t,{x:DX,y:0,z:DZ,ry:PI+.62,lean:.14*g,hx:.2,hy:.15,L:LP([-.1,.1,-.15],[-1.42,.12,-.05],g),R:[-.35,.05,-.35],pen:0,f:{e:'half',m:t<e_(10)&&l>.1?talk(t,'open','flat'):'flat',br:-.3,gx:.6,gy:.5}});duo(l,u,.9*ez(u))});
/* ===== 11 : oui, s'il vous plaît ===== */
shot(11,T0(11),e_(11)+.3,(l,u,t)=>{Se(t,HX,1,HZ,{cx:9});const g=k01(t,wt(11,'please')-.1,wt(11,'please')+.35);buried(t,{ry:PI-.45,hx:-.2+.18*g*Math.abs(Math.sin(l*7)),L:LP([-.5,.5,-.5],[-1.5,.1,-.1],g),R:[-.5,.5,-.5],f:{e:'open',m:t<e_(11)&&l>.1?talk(t,'o','sad'):'sad',br:1,gx:-.4,gy:-.6,wet:1}});cm([HX+.55,1.95,HZ-4.5+.3*u],[HX+.05,1.3,HZ],50)});
shot(11.5,e_(11)+.3,T0(12),(l,u,t)=>{Se(t,DX,2,DZ,{cx:9});const q=k01(l,.25,.6),s=.02*Math.sin(t*46)*q;da(t,{x:DX+s,y:0,z:DZ,ry:PI+.25,hx:.08,L:[-.9,.2,-.1],R:[-.35,.05,-.35],pen:l<.5?0:null,f:{e:'wide',m:q>.5?'wavy':'flat',br:lp(-.6,1,q),by:lp(0,.5,q),wet:q>.5}});if(l>=.5){const w=l-.5;pen.visible=true;pen.scale.setScalar(1.3);pen.position.set(DX-.9,Math.max(.15,1.6-8*w*w),DZ-.5);pen.rotation.set(w*9,0,w*6)}cm([DX-.5,2.9,DZ-4.1+.5*u],[DX,2.75,DZ],50)});
/* ===== 12 : quarante ans ===== */
const NB=wt(12,'nobody')-.12;
shot(12,T0(12),NB,(l,u,t)=>{Se(t,DX,2,DZ,{cx:9});da(t,{x:DX,y:0,z:DZ,ry:PI+.25,hx:-.1+.06*Math.sin(t*16),hz:.08*Math.sin(t*9),L:[-2.5,-.55,-.5],R:[-2.5,-.55,-.5],f:{e:'closed',m:talk(t,'yell','open'),mh:.7,br:1,by:.4}});cry(Da,t);cm([DX-.7,2.6,DZ-5.9+.3*u],[DX,2.45,DZ],52,.03)});
shot(12.5,NB,T0(13),(l,u,t)=>{Se(t,0,1,-2.2,{cx:9});const a=ez(l/.3),sw=Math.sin(l*6.5);heap.visible=true;heap.position.set(HX-1.3,0,HZ+2.0);const rz=.14*sw,hp=.16*Math.abs(Math.sin(l*6.5));da(t,{x:.35,y:hp,z:-2.2,ry:PI+.18*sw,rz,hz:-.1,R:[-1.2,-.35,-.25,0,.9],L:[-1.15,.05,-.3,0,-.9],f:{e:'closed',m:t<e_(12)?talk(t,'open','yell'):'open',mh:.6,br:1,by:.5}});
 const c=Math.cos(.18*sw),n=Math.sin(.18*sw);he(t,{x:.35-.86*c,y:lp(-.4,.82,a)+hp,z:-2.95+.3*n,ry:PI+.18*sw-.12,rz:rz-.14,yo:1,hz:.2,s:.98,L:[-.15,.25,-.1],R:[-.3,.7,-.2],lg:[.5*Math.sin(l*13),-.5*Math.sin(l*13)],f:{e:l<.9?'wide':'happy',m:l<.9?'o':'smile',bl:.7,by:.6}});cry(Da,t);cm([.1,2.5,-9.6+.3*u],[0,2.15,-2.2],50,.02*sw)});
/* ===== 13 : à deux, un seul trajet ===== */
const pair=(t,z,o={})=>{const y=rY(z),b=.12*Math.abs(Math.sin(t*9));da(t,{x:-.95,y:y+b*.6,z,walk:t*9,wa:.8,L:[-2.95,-.1,-.05],R:[-.9,.8,-.6],hy:.25,f:JOY,...o.d});he(t,{x:1.0,y:y+b,z,walk:t*9+1,wa:.8,s:1.06,hg:0,R:[-2.95,-.12,-.05],L:[-2.6,-.5,-.1],hy:-.25,f:JOY,...o.h});TB.visible=true;TB.position.set(0,y+3.42+b*.8,z);TB.rotation.set(0,0,-.03);TB.scale.setScalar(1);TB.set({t,bx:.3*Math.sin(t*4.5),w:.012})};
shot(13,T0(13),T0(14),(l,u,t)=>{const z=lp(11,19,u),y=rY(z);Se(t,0,y+2,z);pair(t,z);cm([lp(1.2,-.6,u),y+5.0,z+lp(10.2,9.4,u)],[0,y+4.3,z],60,.02*Math.sin(t*3))});
/* ===== 14 et 15 : bienvenue dans la famille... la pastèque ===== */
const TY=[-.15,Z1+2.7],MV=wt(15,'dont')-.1,DE=TM.dur;
const last=(t,o)=>{const sl=k01(t,T0(14)+.7,MV+.3);TB.visible=true;TB.position.set(TY[0],Y1,TY[1]);TB.rotation.set(0,0,0);TB.scale.setScalar(1);TB.set({t,bx:-.8*sl+.05*Math.sin(t*5)*sl,bz:-.35*sl,w:.006+.008*sl,nm:1});const top=TB.top(),f=cl((t-MV)/(DE-MV)),p=V(DX2,Y1+4.05,Z1+1.0);const q=f<.45?0:Math.pow((f-.45)/.55,1.6);const r=ez(f/.45);fmel.visible=true;const e=V(lp(top.x,DX2+.05,r),lp(top.y,Y1+5.5,r)+.3*Math.sin(r*PI),lp(top.z,Z1+1.15,r));fmel.position.set(lp(e.x,p.x,q),lp(e.y,p.y+.22,q),lp(e.z,p.z,q));fmel.rotation.set(-r*2.4-q*1.5,0,.3*r)};
const DX2=1.15;
shot(14,T0(14),T0(15),(l,u,t)=>{Se(t,0,Y1+1,Z1);const g=k01(l,.15,.55);da(t,{x:DX2,y:Y1,z:Z1+.9,ry:PI+.62,hx:.06,L:LP([-.1,.1,-.15],[-1.3,.05,-.05],g),R:[-.1,.1,-.15],f:{e:'happy',m:t<e_(14)?talk(t):'smile',by:.5}});he(t,{x:-1.3,y:Y1,z:Z1+.7,ry:PI-.6,hx:-.15,R:LP([-.1,.1,-.15],[-.8,.1,-.2],g),yo:1,f:{e:'wide',m:'open',by:.7,bl:.6}});last(t);cm([-.05,Y1+2.6,Z1-6.3+.3*u],[-.05,Y1+2.95,Z1+1],58)});
shot(15,T0(15),DE+.1,(l,u,t)=>{Se(t,0,Y1+1,Z1);const k=k01(t,T0(15),T0(15)+.25),j=k01(t,DE-.75,DE-.15);da(t,{x:DX2,y:Y1,z:Z1+.9,ry:PI+.62,hx:.06,L:[-1.3,.05,-.05],R:[-.1,.1,-.15],f:{e:t>MV+.9?'open':'happy',m:'smile',by:.5}});he(t,{x:lp(-1.3,-.72,j),y:Y1+.25*j,z:Z1+.7-.2*j,ry:PI-.6,hx:-.32*k,rz:.0,lean:.2*j,R:LP([-.8,.1,-.2],[-1.2,.05,-.05],j),L:LP([-.1,.1,-.15],[-2.5,-.4,-.15],k01(t,MV+.3,DE-.3)),yo:1,lg:[.5*j,-.7*j],f:{e:'wide',m:t<e_(15)?talk(t,'o','wavy'):'yell',mh:lp(.6,1.1,j),gx:-.7,gy:-1,br:1,by:.8}});last(t);sweatOn(He,t);const a=ez(u);cm([lp(-.05,.0,a),Y1+2.6,lp(Z1-6.0,Z1-5.1,a)],[lp(-.05,.15,a),Y1+lp(2.95,3.2,a),Z1+1],58,-.04*a)});
/* frame */
const o=document.getElementById('o'),O=o.getContext('2d'),sm=document.createElement('canvas');sm.width=135;sm.height=240;const sx=sm.getContext('2d');
const vig=O.createRadialGradient(W/2,H*.47,H*.3,W/2,H*.5,H*.66);vig.addColorStop(0,'rgba(20,8,35,0)');vig.addColorStop(1,'rgba(20,8,35,.2)');
let LS=null;const keep=new Set([hemi,sun,sun.target,fill,fill.target,pt,pt2]);
const dtx=(s,x,y,z,f,lw=34)=>{O.save();O.translate(x,y);O.font=`${z}px LG`;O.textAlign='center';O.lineJoin='round';O.lineWidth=lw;O.strokeStyle='#15110d';O.strokeText(s,0,0);O.fillStyle=f;O.fillText(s,0,0);O.restore()};
window.frame=t=>{const s=SH.find(s=>t>=s.a&&t<s.b)||SH[SH.length-1];const l=t-s.a,u=cl(l/(s.b-s.a));sc.children.forEach(c=>{if(!keep.has(c))c.visible=false});LAB=null;CNT=null;LABS=[];STP=null;FLS=0;SPL=null;s.f(l,u,t);if(s!==LS){LS=s;sc.children.forEach(c=>{if(!keep.has(c))c.visible=false});LABS=[];s.f(l,u,t)}
 O.globalCompositeOperation='source-over';O.globalAlpha=1;
 ren.render(sc,cam);O.drawImage(ren.domElement,0,0,W,H);
 // écran partagé : la bande centrale de chaque vue occupe une moitié de l'image
 if(SPL){const e=ren.domElement,q=e.height/4;O.drawImage(e,0,q,e.width,q*2,0,0,W,H/2);SPL();ren.render(sc,cam);O.drawImage(e,0,q,e.width,q*2,0,H/2,W,H/2);O.fillStyle='#ffffff';O.fillRect(0,H/2-9,W,18)}
 sx.filter=night?'brightness(.75) contrast(2) blur(3px)':'brightness(.62) contrast(2) blur(3px)';sx.drawImage(o,0,0,135,240);O.globalCompositeOperation='screen';O.globalAlpha=night?.22:.1;O.imageSmoothingQuality='high';O.drawImage(sm,0,0,W,H);O.globalAlpha=1;O.globalCompositeOperation='source-over';
 O.fillStyle=vig;O.fillRect(0,0,W,H);
 if(FLS>0){O.globalAlpha=FLS*.92;O.fillStyle='#ffffff';O.fillRect(0,0,W,H);O.globalAlpha=1}
 if(LAB&&LAB[1]>0){O.save();const q=bk(LAB[1]);O.translate(W/2,225);O.scale(q,q);O.font='96px LG';const w=O.measureText(LAB[0]).width+110;O.fillStyle='#15110d';O.beginPath();O.roundRect(-w/2-10,-82,w+20,164,44);O.fill();O.fillStyle='#ffffff';O.beginPath();O.roundRect(-w/2,-72,w,144,36);O.fill();O.fillStyle='#f0283c';O.textAlign='center';O.fillText(LAB[0],0,35);O.restore()}
 LABS.forEach(q=>{const v=q.v.clone().project(cam),z=q.sz||120;O.font=`${z}px LG`;const hw=O.measureText(q.txt).width/2+30,x=cl((v.x+1)/2*W,hw,W-hw),y=cl((1-v.y)/2*H,z+110,H-500);O.save();O.translate(x,y);const s=bk(q.p);O.scale(s,s);O.rotate(-.05);dtx(q.txt,0,0,z,q.col||'#7dff5a',z*.28);O.restore()});
 // compte à rebours en temps réel : CNT={n: nombre, f: 0 à 1 dans la seconde, k: part restante}
 if(CNT){const{n,f,k}=CNT,hot=n<=5,q=1+(hot?.3:.1)*Math.exp(-f*9);O.save();O.translate(W/2,250);O.scale(q,q);O.fillStyle='#15110d';O.beginPath();O.arc(0,0,128,0,7);O.fill();O.fillStyle=hot?'#ff3b30':'#ffffff';O.beginPath();O.arc(0,0,116,0,7);O.fill();O.lineWidth=20;O.strokeStyle=hot?'#ffd23a':'#e4e8f2';O.beginPath();O.arc(0,0,101,0,7);O.stroke();O.strokeStyle=hot?'#ffffff':'#ff3f7f';O.beginPath();O.arc(0,0,101,-Math.PI/2,-Math.PI/2+6.283*k);O.stroke();O.font=`${n>9?112:132}px LG`;O.textAlign='center';O.fillStyle=hot?'#ffffff':'#15110d';O.fillText(n,0,n>9?42:49);O.restore()}
 // étape du faux tutoriel : pastille numérotée, puis tampon FAIL
 if(STP){const{n,txt,p,x:X}=STP,q=bk(p);if(q>0){O.save();O.translate(W/2,265);O.scale(q,q);O.font='92px LG';const w=O.measureText(txt).width,h=150,tw=w+230;O.fillStyle='#15110d';O.beginPath();O.roundRect(-tw/2-10,-h/2-10,tw+20,h+20,52);O.fill();O.fillStyle='#ffffff';O.beginPath();O.roundRect(-tw/2,-h/2,tw,h,44);O.fill();O.fillStyle='#ff3f7f';O.beginPath();O.arc(-tw/2+78,0,58,0,7);O.fill();O.fillStyle='#fff';O.textAlign='center';O.fillText(n,-tw/2+78,33);O.fillStyle='#1c2430';O.textAlign='left';O.fillText(txt,-tw/2+165,33);
  if(X>0){const k=1+1.2*(1-eo(X));O.globalAlpha=cl(X*3);O.rotate(-.13);O.scale(k,k);O.font='150px LG';O.textAlign='center';const fw=O.measureText('FAIL').width+70;O.lineWidth=34;O.strokeStyle='#ffffff';O.strokeRect(-fw/2,-95,fw,186);O.lineWidth=15;O.strokeStyle='#e8202f';O.strokeRect(-fw/2,-95,fw,186);O.lineJoin='round';O.lineWidth=30;O.strokeStyle='#fff';O.strokeText('FAIL',0,53);O.fillStyle='#e8202f';O.fillText('FAIL',0,53)}O.restore()}}
 const w=WD.find(w=>t>=w.a&&t<w.b);if(w){const q=.8+.2*bk(sg(t,w.a,w.a+.1));O.save();O.translate(W/2,(CY[s.id]||1600));O.scale(q,q);dtx(w.w.replace(/[.,!?]+$/,''),0,0,104,'#ffff2e',40);O.restore()}
};
window.SH=SH.map(({id,a,b})=>({id,a,b}));window.DUR=TM.dur;frame(.1);window.ready=true;
