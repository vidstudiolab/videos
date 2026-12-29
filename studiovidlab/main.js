import * as T from 'three';import * as L from './lib.js';import * as K from './city.js';import * as M from './resto.js';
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
 hall:{bg:grad('#3f97e8','#8ccaf6','#d8f0fb'),fog:'#ffe9c8',sun:'#fff0d8',si:2.5,sp:[-5,9,12],hs:'#ffffff',hg:'#f3cdb0',hi:1.9,a:.3,l:.6,f:.5,ex:1},
 eve:{bg:grad('#5f7fd0','#ffb98a','#ffe0a8'),fog:'#ffd2a4',sun:'#ffd4a0',si:2.7,sp:[-5,8,12],hs:'#fff8f0',hg:'#f0bfa0',hi:1.95,a:.5,l:1.6,f:.6,ex:1},
 dusk:{bg:grad('#1c2358','#57438f','#e08a86'),fog:'#6d5694',sun:'#a99cff',si:1.0,sp:[8,13,12],hs:'#8f8ae0',hg:'#5a4668',hi:1.35,a:1.5,l:3,f:.5,ex:1.08},
 room:{bg:grad('#20263f','#20263f','#20263f'),fog:'#20263f',sun:'#ffdcae',si:2.0,sp:[-4,9,8],hs:'#ffe9d0',hg:'#a87d62',hi:1.25,a:1.2,l:2.4,f:.35,ex:1},
 bed:{bg:grad('#20263f','#20263f','#20263f'),fog:'#20263f',sun:'#9fb4ff',si:.7,sp:[5,9,7],hs:'#9a94d8',hg:'#6a5070',hi:1.35,a:1.2,l:2.6,f:.25,ex:1.05},
 day:{bg:grad('#3f97e8','#8ccaf6','#d8f0fb'),fog:'#ffe6bd',sun:'#fff0d2',si:2.4,sp:[-4,8,10],hs:'#fff4e2',hg:'#d0a078',hi:1.7,a:.35,l:.6,f:.5,ex:1},
 evil:{bg:grad('#3a0f28','#a82b35','#ff8a4a'),fog:'#b8413c',sun:'#ff9a5a',si:2.8,sp:[-8,10,9],hs:'#ff9a90',hg:'#7a3048',hi:1.7,a:1.2,l:1.5,f:.4,ex:1}};
function light(n,tx,ty,tz){const p=PR[n];sc.background=p.bg;sc.fog.color.set(p.fog);sun.color.set(p.sun);sun.intensity=p.si;sun.target.position.set(tx,ty,tz);{const day=['morn','noon','gold','day','hall','eve'].includes(n),sx=day?(tx>1?-1:tx<-1?1:-1)*Math.abs(p.sp[0]):p.sp[0],back=cam.position.z<tz?-1:1;sun.position.set(tx+sx*1.8,ty+p.sp[1]*1.8,tz+p.sp[2]*1.8*(day?back:1))};hemi.color.set(p.hs);hemi.groundColor.set(p.hg);hemi.intensity=p.hi;MAT.a.emissiveIntensity=p.a;MAT.l.emissiveIntensity=p.l;fill.intensity=p.f;fill.position.copy(cam.position);fill.target.position.set(tx,ty,tz);ren.toneMappingExposure=p.ex*1.1;night=p.a>1;pt.intensity=0;pt2.intensity=0}
let night=false;sc.fog=new T.Fog(0xffffff,40,230);

/* sets */
const room=M.makeRoom();sc.add(room);const PX=600,front=M.makeFront();front.position.x=PX;sc.add(front);
const add=o=>{sc.add(o);return o};
const door=add(M.makeDoor()),tab=add(M.makeTable('#e8443c',{plates:false})),tabs=['#3f86c9','#e8443c','#56a04e','#ff9a3c'].map(c=>add(M.makeTable(c)));
const chH=add(M.makeChair('#ff8a3c')),chA=add(M.makeChair('#ff8a3c')),chs=[...Array(8)].map((_,i)=>add(M.makeChair(i%2?'#2f8f83':'#3f86c9')));
const lamps=[...Array(3)].map(()=>add(M.lampG()));
const past=add(M.plate(0,0,0,'pasta')),past2=add(M.plate(0,0,0,'pasta')),cake=add(M.plate(0,0,0,'cake')),glob=add(M.pasta(1.6)),noodle=add(M.pasta(2.4));
const glass=[0,1].map(i=>{const g=new T.Group();const m=new T.Mesh(new T.CylinderGeometry(.11,.085,.3,16),new T.MeshStandardMaterial({color:i?'#ff8a4c':'#ff6f91',transparent:true,opacity:.85,roughness:.1}));m.position.y=.15;m.castShadow=true;g.add(m);return add(g)});
const toast=add(new T.Group());{mk(toast,.62,.62,.14,'#2a1a16',0,0,0,.08);mk(toast,.5,.5,.16,'#120c0c',0,0,0,.05)}
const spk=add(new T.Group());{mk(spk,1.0,1.5,.6,'#3a2f5a',0,0,0,.08);for(const[y,r]of[[-.3,.34],[.4,.2]]){const c=new T.Mesh(new T.CylinderGeometry(r,r,.08,26),new T.MeshStandardMaterial({color:'#ffd257',roughness:.4}));c.rotation.x=Math.PI/2;c.position.set(0,y,.31);spk.add(c);const q=new T.Mesh(new T.SphereGeometry(r*.5,16,12),new T.MeshStandardMaterial({color:'#e8443c'}));q.position.set(0,y,.33);spk.add(q)}}
const notes=[...Array(9)].map((_,i)=>{const g=new T.Group(),c=['#ff4f8a','#ffd23c','#4fc0ff','#7dff5a'][i%4],m=new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.45});const s=new T.Mesh(new T.SphereGeometry(.13,14,10),m);s.scale.set(1.25,.9,.8);g.add(s);const l=new T.Mesh(new T.BoxGeometry(.05,.5,.05),m);l.position.set(.13,.25,0);g.add(l);const f=new T.Mesh(new T.BoxGeometry(.24,.12,.05),m);f.position.set(.22,.44,0);g.add(f);return add(g)});
const coat=add(new T.Group());{mk(coat,.62,.46,.26,'#e8486b',0,0,0,.09);mk(coat,.64,.16,.28,'#c22f52',0,.18,0,.05);mk(coat,.12,.1,.05,'#ffd257',0,.08,.15,.02);for(const x of[-.2,.2])mk(coat,.05,.4,.05,'#c22f52',x,.42,0,.02);mk(coat,.44,.05,.05,'#c22f52',0,.62,0,.02)}
const rose=add(new T.Group());{mk(rose,.05,.6,.05,'#3f9a4e',0,.1,0,.02);mk(rose,.2,.05,.1,'#56b04e',.09,.15,0,.02);for(let i=0;i<5;i++)mk(rose,.17,.17,.17,'#ff3f5f',Math.cos(i*1.26)*.08,.45,Math.sin(i*1.26)*.08,.06);mk(rose,.15,.2,.15,'#d82545',0,.5,0,.06)}
const bub=o=>add(L.textBubble(...o)),bDate=bub(['2ND DATE?','#ff5f8f','#ffffff',1.05]),bCook=bub(['DO YOU COOK?']),bWork=bub(['DO YOU\nWORK OUT?']),bSong=bub(["I LOVE THIS\nSONG!",'#ffe14a']),bWrote=bub(['I WROTE IT!','#7dff5a','#12341a',1.1]),bKnow=bub(['I KNOW.','#ffffff','#1c2430',1.2]);
const show=(o,x,y,z,p=1,t=0)=>{if(p<=0)return;o.visible=true;o.position.set(x,y+Math.sin(t*2.5)*.03,z);o.scale.setScalar(Math.max(.001,bk(p)));L.billboard(o,cam)};
/* actors */
const heO={skin:'#f7d0ae',shirt:'#4f9cf0',pants:'#2b2f4a',shoe:'#7a4a2c',hair:'messy',hc:'#e8642a',brow:'#a8421a',fr:1};
const avO={skin:'#8a5536',shirt:'#ffc83c',sleeve:'#ffc83c',pants:'#8a5536',shoe:'#e8486b',hair:'curly',hc:'#3a1f18',brow:'#2a1510'};
const Hr=makeChar(heO),Av=makeChar(avO);sc.add(Hr.root,Av.root);
mk(Hr.tor,.2,.14,.06,'#e8344c',0,.78,.28,.03);mk(Hr.tor,.17,.5,.05,'#e8344c',0,.48,.28,.03);for(const s of[-1,1])mk(Hr.tor,.2,.1,.08,'#ffffff',s*.15,.84,.26,.02).rotation.z=-s*.35;
mk(Av.tor,1.04,.3,.66,'#ffb01f',0,-.02,0,.07);mk(Av.tor,.96,.1,.56,'#e8486b',0,.17,0,.03);for(const s of[-1,1])mk(Av.head,.1,.14,.1,'#ff4f8a',s*.47,.2,.08,.04);
const XO=[{hair:'long',hc:'#c9542a',shirt:'#4fc0b0',pants:'#5a4a8a',skin:'#f0c39c'},{hair:'short',hc:'#8a8a92',beard:'#e8e8ec',shirt:'#c8506a',pants:'#4a4038',skin:'#d9a07a',glasses:1},{hair:'afro',hc:'#241815',shirt:'#b678e0',pants:'#3f74c9',skin:'#6a3f28'},{hair:'bun',hc:'#d8a03a',shirt:'#7ac86a',pants:'#6a4a35',skin:'#f5d3b3'},{hair:'tails',hc:'#3a2418',tie:'#ff7aa0',shirt:'#ff8a5a',pants:'#4f7fc4',skin:'#d9a07a'},{hair:'cap',hat:'#3f74c9',hc:'#3a2418',shirt:'#8fb8e0',pants:'#3a3550',skin:'#f0c39c'},{hair:'short',hc:'#1f1a24',shirt:'#ffffff',apron:'#2a2a34',pants:'#2a2a34',skin:'#c98a5e'},{hair:'short',hc:'#5a3320',shirt:'#ffffff',pants:'#4a5568',skin:'#f0c39c',beard:'#5a3320'}];
const X=XO.map(o=>makeChar({shoe:'#3a4668',...o}));X.forEach(x=>sc.add(x.root));const WT=6,CK=7;
{const h=X[CK].head;mk(h,.96,.25,.92,'#ffffff',0,.95,0,.06);mk(h,1.15,.5,1.1,'#ffffff',0,1.25,0,.2)}mk(X[WT].tor,.26,.13,.08,'#e8344c',0,.76,.28,.03);
seed(5);const clouds=[];for(let i=0;i<14;i++){const b=new B();for(let k=0;k<5;k++)b.box(rr(-4,4),rr(-.6,.8),rr(-1.5,1.5),rr(3.5,6),rr(1.3,2.2),rr(2.5,4),'#ffffff',{r:.55});const o=b.build(false);o.traverse(m=>{if(m.isMesh){m.material=new T.MeshStandardMaterial({color:0xffffff,roughness:1,emissive:0xffffff,emissiveIntensity:.3,fog:false});m.receiveShadow=false}});o.position.set(rr(-46,46),rr(25,42),i%3?rr(-85,-50):rr(50,75));o.userData.x=o.position.x;sc.add(o);clouds.push(o)}
const birds=[...Array(6)].map((_,i)=>{const g=new T.Group();mk(g,.16,.14,.4,'#ffffff',0,0,0,.05);g.w=[-1,1].map(s=>{const w=Gp(g,s*.07,.03,0);mk(w,.5,.04,.2,'#f1f4f8',s*.25,0,0,.02);return w});sc.add(g);return g});
const duM=[.75,.5].map(o=>new T.MeshStandardMaterial({color:'#f2dfc2',transparent:true,opacity:o,roughness:1,depthWrite:false})),dust=[...Array(44)].map((_,i)=>{const m=new T.Mesh(new T.SphereGeometry(1,12,9),duM[i%2]);m.userData=[rr(-12,12),rr(0,1),rr(.5,1.1),rr(-.8,.8)];sc.add(m);return m});
const swM=new T.MeshStandardMaterial({color:'#6fd0ff',roughness:.2,emissive:'#6fd0ff',emissiveIntensity:.3}),sweat=[...Array(6)].map(()=>{const m=new T.Mesh(new T.SphereGeometry(.055,10,8),swM);m.scale.y=1.4;sc.add(m);return m});
seed(19);const chM=['#ffffff','#d8382a','#ffd36a','#7a3a22'].map(c=>new T.MeshStandardMaterial({color:c,roughness:.8})),chips=[...Array(40)].map((_,i)=>{const m=new T.Mesh(new T.BoxGeometry(rr(.06,.17),rr(.05,.13),rr(.06,.15)),chM[i%4]);m.castShadow=true;m.userData=[rr(-1,1),rr(.3,1),rr(-1,1),rr(3,9)];sc.add(m);return m});
const burst=(p,l,o={})=>{const n=o.n||16,k0=o.k0||0;for(let i=k0;i<Math.min(40,k0+n);i++){const m=chips[i],[a,b,c,r]=m.userData,q=l*(o.sp||1);if(q<0||q>1.4)continue;m.visible=true;m.position.set(p.x+a*q*(o.w||1.3),Math.max(o.y0??.05,p.y+b*q*(o.up??2.6)-4.9*q*q),p.z+(c*.5+.6*(o.z??1))*q*(o.w||1.3));m.rotation.set(r*q,r*q*1.3,0);m.scale.setScalar(o.s||1)}};
const puff=(p,l,o={})=>{const d=o.d||.7,q=l/d;if(q<0||q>1)return;for(let i=(o.k0||0);i<(o.k0||0)+(o.n||12);i++){const m=dust[i%44],a=i*2.4;m.visible=true;m.position.set(p.x+Math.cos(a)*eo(q)*(o.r||.8),p.y+.1+q*.5*(i%3)*.5,p.z+Math.sin(a)*eo(q)*(o.r||.8)*.6);m.scale.setScalar(Math.max(.01,(o.s||.2)*(1+(i%3)*.4)*(1-q)))}};
const fall=(l,o={})=>{for(let i=0;i<(o.n||14);i++){const m=chips[39-i],[a,b,c,r]=m.userData,q=((l*(o.v||.8)+i/ (o.n||14))%1);m.visible=true;m.position.set((o.x||0)+a*(o.w||1.6),lp(o.y1||7,o.y0||0,q*q),(o.z||0)+c*(o.d||1));m.rotation.set(r*q*2,r*q,0);m.scale.setScalar(.8)}};
/* timing */
const WD=[],ST={};TM.lines.forEach((l,i)=>{ST[l.shot]=i?l.start-.12:0;l.words.forEach(([w,a,e],j)=>WD.push({s:l.shot,w,a,b:j+1<l.words.length?l.words[j+1][1]:l.end+.22}))});
const wt=(s,k,n=0)=>{const q=WD.filter(w=>w.s===s&&w.w.toLowerCase().replace(/[^a-z]/g,'')===k)[n];if(!q)throw Error('word '+s+k);return q.a},T0=s=>ST[s];
let LABS=[];const lab=(txt,x,y,z,p,o={})=>{if(p>0)LABS.push({txt,v:new T.Vector3(x,y,z),p,...o})};
const V=(x,y,z)=>new T.Vector3(x,y,z);
const C=(a,b,f=40,r=0)=>{cam.position.set(...a);cam.up.set(0,1,0);cam.fov=f*1.15;cam.updateProjectionMatrix();cam.lookAt(...b);if(r)cam.rotateZ(r);cam.updateMatrixWorld()};
const mix=(a,b,u)=>a.map((v,i)=>lp(v,b[i],u)),mixA=(a,b,g)=>[0,1,2,3,4].map(i=>lp(a[i]||0,b[i]||0,g));
const blink=(t,f)=>((t%2.7)<.11&&(!f.e||f.e==='open'||f.e==='wide'))?{...f,e:'closed'}:f;
const put=(o,x,y,z,ry=0,s=1)=>{o.visible=true;o.position.set(x,y,z);o.rotation.set(0,ry,0);o.scale.setScalar(s);return o};
const hold=(c,i)=>{c.root.updateMatrixWorld(true);const v=V();c.arms[i].hold.getWorldPosition(v);return v},mid=c=>hold(c,0).add(hold(c,1)).multiplyScalar(.5);
const LAUGH={e:'happy',m:'open',by:.6},SHOCK={e:'wide',m:'o',br:.5,by:.8};

const sweatOn=(c,t)=>{sweat.forEach((m,i)=>{const q=(t*1.6+i/6)%1,s=i%2?1:-1,v=V(s*(.4+q*.5),.75+q*.5-q*q*1.1,.2);c.head.localToWorld(v);m.visible=true;m.position.copy(v)})};
const poseC=(c,p,rx,ry,rz,o)=>{const e=new T.Euler(rx,ry,rz,'YXZ'),v=V(0,1.3,0).applyEuler(e);c.pose({...o,x:p.x-v.x,y:p.y-v.y,z:p.z-v.z,rx,ry,rz})};
const SH=[];const shot=(id,a,b,f)=>SH.push({id,a,b,f});let LAB=null;
/* héros à grosse tête */
let HS=1;const he=(s,p)=>{HS=s;Hr.pose({...p,f:p.nb?p.f:blink(p.t+.6,p.f||{})});Hr.head.scale.setScalar(s);Hr.head.position.set(0,.86-(s-1)*.03,(s-1)*.12+(p.hzp||0))};
const hv=(c,i)=>hold(c,i);const av=p=>Av.pose({s:.98,...p,f:blink(p.t,p.f||{})});
const HX=-1.38,AX=1.38,SZ=-.15,RYH=.88,RYA=-.88;
const REST=[-.55,.12,-.95],LAP=[[-.7,.08,-.8],[-.7,.08,-.8]];
const heSit=(s,t,p={})=>{he(s,{x:HX,y:.25,z:SZ,ry:RYH,sit:1,t,L:LAP[0],R:LAP[1],...p});put(chH,HX,0,SZ,RYH)};
const avSit=(t,p={})=>{av({x:AX,y:.25,z:SZ,ry:RYA,sit:1,t,L:LAP[0],R:LAP[1],...p});put(chA,AX,0,SZ,RYA)};
const grow=(l,a,d=.35)=>{const q=(l-a)/d;return q<=0?0:q>=1?1+.09*Math.sin((l-a-d)*22)*Math.exp(-(l-a-d)*7):bk(q)};
// clients : [table, dx, dz, ry]
const rsv=add(new T.Group());{mk(rsv,1.75,.5,.06,'#fff6e0',0,0,0,.03);const q=sign('RESERVED',1.6,.42,'#fff6e0','#c8283c',{e:.25});q.position.z=.035;rsv.add(q)}
const TP=[[-2.55,-3.7],[2.35,-3.6],[4.9,1.6],[-4.2,3.6]],GU=[[0,0,-1,1],[1,0,1,-1],[2,1,-1,1],[3,1,1,-1],[4,2,-1,1],[5,2,1,-1]];
function R_(t,x,y,z,o={}){light(o.n||'eve',x,y,z);room.visible=true;room.str.visible=!o.big;room.poster.scale.setScalar(.92);tabs[0].cand.visible=true;tabs[0].children.slice(-2).forEach(q=>q.visible=true);pt.position.set(x,5.4,z+2.5);pt.intensity=14;pt.distance=16;pt2.position.set(.6,3.6,-7.4);pt2.intensity=10;pt2.color.set('#fff0d0');
 put(door,3.52,0,M.ZB+.05,0);door.rotation.y=-(o.door||0);
 TP.forEach(([a,b],i)=>{if(o.hide?.includes(i))return;const P=o.push?.[i]||[0,0];put(tabs[i],a+P[0],0,b+P[1]);tabs[i].flame.scale.set(1,1.7+Math.sin(t*13+i)*.3,1)});
 GU.forEach(([c,ti,sd,k],i)=>{if(o.hide?.includes(ti)||o.noG)return;const P=o.push?.[ti]||[0,0],gx=TP[ti][0]+P[0]+sd*1.2,gz=TP[ti][1]+P[1]-.12,ry=k*.95;put(chs[i],gx,0,gz,ry);const g=(o.g&&o.g(c,i))||{};X[c].pose({x:gx,y:.25,z:gz,ry,sit:1,t,L:LAP[0],R:[-1.1+Math.sin(t*3+i)*.12,.05,-.9],tz:Math.sin(t*1.6+i)*.03,f:blink(t+i*.7,{e:'open',m:i%2?'smile':'open'}),...g})});
 if(o.ck!==false){const k=o.ck||{};X[CK].pose({x:.3,y:.35,z:-7.0,t,R:[-1.2,.1,-.7+Math.sin(t*9)*.3],L:[-1.0,.1,-.7],f:{e:'open',m:'smile'},...k})}
 if(o.tab!==false){put(tab,0,0,.4);tab.flame.scale.set(1,1.7+Math.sin(t*13)*.3,1)}
 lamps.forEach((g,i)=>{const p=[[0,-.4],[-2.8,-3.2],[2.6,-3.2]][i];if(o.lamp===false&&!i)return;g.visible=true;g.position.set(p[0],M.H-.3,p[1]);g.rotation.set(0,0,(i?0:(o.sw||0))+Math.sin(t*1.3+i)*.015);g.scale.setScalar(1);g.scale.y=i?1:.78})}
const dish=()=>{put(past2,.42,1.26,.5);put(glass[0],-.12,1.24,.75);put(glass[1],.72,1.24,.15)};
const note=(t,x,y,z,o={})=>notes.forEach((n,i)=>{const q=(t*.32+i/9)%1;n.visible=true;n.position.set(x+Math.sin(q*7+i*2)*.35+q*(o.dx??-1.2)*(1+i%3*.4),y+q*(o.dy??1.6),z+.4+q*(o.dz??2.4));n.rotation.set(0,0,Math.sin(t*4+i)*.3);n.scale.setScalar((o.s||1)*Math.sin(q*Math.PI)**.5+.001)});
/* 1 : il se vante, sa tête gonfle et l'emporte en arrière */
const FL=.72,RYO=.5;const E1=T0(2);
const tilt=(rx,ry,px,pz)=>{const e=new T.Euler(rx,ry,0,'YXZ'),a=V(0,0,.42).applyEuler(e),c=V(px+a.x,a.y,pz+a.z),h=c.clone().add(V(0,.25,0).applyEuler(e));chH.visible=true;chH.position.copy(c);chH.rotation.copy(e);return h};
shot(1,0,E1,(l,u,t)=>{const im=l-FL,sh=im>0?Math.sin(im*68)*.13*Math.exp(-im*8):0;const pan=ez(sg(l,.12,.85));C([lp(.1,-.55,pan)+sh,2.35+sh,8.6-u*.35],[lp(-.3,-1.0,pan),lp(1.8,1.6,pan),-.6],42);
 R_(t,0,1,0,{tab:false,sw:im>0?Math.sin(im*9)*.12:0,g:(c,i)=>l>.4&&i<4?{f:SHOCK,L:[-.5,.2,-1.9],R:[-.5,.2,-1.9]}:null});
 const g=eo(l/.42),s=lp(1.25,2.15,g)+(l>.42?Math.sin((l-.42)*24)*.12*Math.exp(-(l-.42)*6):0);
 const q=cl(l/FL),rx=im<0?lp(-.32,-1.18,q*q):-1.18-Math.abs(Math.sin(im*9))*-.13*Math.exp(-im*5);
 const px=HX-.1-.1*eo(l),pz=SZ-.4;const p=tilt(rx,RYO,px,pz);const fl=Math.sin(l*34);
 he(s,{x:p.x,y:p.y,z:p.z,rx,ry:RYO,sit:1,t,nb:1,hzp:.1,hx:im>0?.25:.1,L:im<0?[-2.0+fl*.7,.9,-.3]:[-1.4+Math.sin(l*9)*.2,.8,-.4],R:im<0?[-2.0-fl*.7,.9,-.3]:[-1.4-Math.sin(l*9)*.2,.8,-.4],f:im<0?{e:'wide',m:l<.12?'grin':'shout',br:.8}:{e:im<.12?'closed':'wide',m:im<.35?'teeth':'wavy',br:1}});
 Hr.legs[0].rotation.x=-1.5-.5*q+fl*.25*(im<0?1:.3);Hr.legs[1].rotation.x=-1.5-.5*q-fl*.25*(im<0?1:.3);
 // la table part avec ses pieds
 const k=cl((l-.1)/.5),th=Math.sin(k*Math.PI)*.42;put(tab,.05+.2*eo(k),Math.sin(k*Math.PI)*.35,.4);tab.rotation.z=-th;
 // assiette, verres
 const f=(o,x0,y0,z0,vx,vy,vz,t0,rs,yl=.05)=>{const w=l-t0;if(w<0){put(o,x0,y0,z0);return}let y=y0+vy*w-6.2*w*w,ww=w;if(y<yl){y=yl;ww=(vy+Math.sqrt(vy*vy+24.8*(y0-yl)))/12.4}o.visible=true;o.scale.setScalar(1);o.position.set(x0+vx*ww,y,z0+vz*ww);o.rotation.set(rs*ww*.7,0,rs*ww)};
 f(past,-.35,1.4,.7,-1.5,4.7,.5,-.06,9,.05);f(glass[0],.1,1.35,.85,.9,4.3,.9,.02,8);f(glass[1],.6,1.3,.3,1.3,4.0,.4,.08,-9);
 // les pâtes retombent sur sa tête
 const w=l+.06;const hp=V(0,.62,.44);Hr.head.localToWorld(hp);glob.visible=true;const gt=cl(w/1.12);glob.position.set(lp(-.35,hp.x,gt),lp(1.5,hp.y+.05,gt)+Math.sin(gt*Math.PI)*1.75,lp(.7,hp.z,gt));glob.rotation.set(gt>=1?.35:w*5,w*3*(gt<1),0);
 burst(V(.1,1.5,.7),l+.05,{n:20,w:2.6,up:4.2,s:1.1,y0:.04});if(im>0)puff(V(px-.6,0,pz-.8),im,{r:2,n:18,s:.26,d:.6});if(gt>=1)burst(hp,w-1.12,{n:12,k0:20,w:1.1,up:1.8});
 avSit(t,{hop:l>.1?Math.abs(Math.sin(Math.min(1,(l-.1)/.4)*Math.PI))*.3:0,lean:-.15,f:{e:'wide',m:'o',br:.6,by:.8,gx:-.7},L:[-2.1,.95,-.4],R:[-2.1,.95,-.4]})});
/* 2 : ce qu'il veut, ce qu'il risque */
const c2=wt(2,'never')-.1,p2=wt(2,'date')-.02;
shot(2,E1,c2,(l,u,t)=>{C([.2,2.45,6.6-u*.3],[-.75,2.35,-.4],42);R_(t,0,1,0);dish();const up=bk(sg(l,0,.35));heSit(2.15,t,{y:lp(-.9,.25,up),hx:.05,R:[-.9,-.1,-1.9],L:LAP[0],f:{e:'open',m:'grin',gx:.6,br:.3}});noodle.visible=true;const h=V(0,.98,.05);Hr.head.localToWorld(h);noodle.position.copy(h);noodle.rotation.set(0,.4,.05);
 avSit(t,{lean:-.12,f:{e:'wide',m:'flat',gx:-.6}})});
shot(2.5,c2,T0(3),(l,u,t)=>{C([-.1,2.75,8.6-u*.4],[-.3,2.5,-.3],42);const q=p2-c2,pp=l>q+.25;R_(t,0,1,0);dish();const s=2.15+.35*grow(l,q,.3);heSit(s,t,{hx:0,f:pp?{e:'wide',m:'teeth',br:1,gx:.6,nb:1}:{e:'open',m:'smile',gx:.6,gy:-.5,br:.4}});
 noodle.visible=true;const h=V(0,.98,.05);Hr.head.localToWorld(h);noodle.position.copy(h);
 if(!pp)show(bDate,.35,3.3,1.0,sg(l,.02,.3),t);else{burst(V(.35,3.9,1.0),l-q-.25,{n:22,w:1.9,up:1.6});puff(V(.35,3.8,1.0),l-q-.25,{r:1,n:12,s:.2,d:.5})}
 avSit(t,{tw:pp?-.35:0,hy:pp?.1:0,f:pp?{e:'half',m:'flat',gx:.8,br:-.4}:{e:'open',m:'smile',gx:-.5,gy:-.3},L:pp?[-.9,-.1,-1.2]:LAP[0]});coat.visible=pp;if(pp){coat.position.set(1.55,1.45,.45);coat.rotation.set(0,-.5,.1);coat.scale.setScalar(1)}});
/* 3 : cuisinier */
const pushA=[[-.1,-.2],[.2,-.2],[0,0],[0,0]];
shot(3,T0(3),T0(3.5),(l,u,t)=>{const v=ez(u);C(mix([.5,3.9,13.4],[.3,3.5,11.8],v),mix([0,2.15,-2],[0,2.2,-2],v),42);R_(t,0,1,0);dish();heSit(2.3,t,{f:{e:'open',m:'smile',gx:.6}});avSit(t,{hz:.12,R:[-1.3,-.1,-1.0],f:{e:'happy',m:'open'}});show(bCook,.95,3.1,.6,sg(l,.05,.3),t);X[WT].pose({x:-3.6+l*.8,y:0,z:1.6,ry:1.4,t,walk:t*8,R:[-1.6,.2,-.9]});put(cake,-3.2+l*.8,1.95,1.9)});
const q3=wt(3.5,'basically')-.05;
shot(3.5,T0(3.5),T0(4),(l,u,t)=>{const q=q3-T0(3.5),hit=l-q-.28;C([.1,2.7,8.8-u*.3+cl(l-q)*.5],[-.7,2.95,-.3],42);R_(t,0,1,0,{sw:hit>0?.85*Math.sin(hit*6.5+.5)*Math.exp(-hit*.9):0,ck:hit>0?{f:{e:'wide',m:'shout',br:-.8},R:[-2.6,.2,-.4]}:{}});dish();const s=2.3+.85*grow(l,q);heSit(s,t,{hx:-.06,hz:.05,R:[-1.0,.95,-1.8],L:[-.5,.8,-1.7],f:{e:l<q?'happy':'half',m:'smile',br:.1,by:.9}});
 if(hit>0)puff(V(-.2,4.6,-.2),hit,{r:.9,n:10,s:.13,d:.4});lab('XL!',-.9,5.2,0,sg(l,q+.2,q+.45),{sz:170});avSit(t,{lean:-.1,f:{e:l>q?'wide':'open',m:l>q?'o':'smile',gx:-.5,gy:-.5}})});
/* 4 : musclé */
shot(4,T0(4),T0(4.5),(l,u,t)=>{C([-.7,2.3,5.0-u*.2],[1.05,2.1,-.3],42);R_(t,1,1,0,{lamp:false});dish();heSit(3.15,t,{x:HX-.5,f:{e:'open',m:'smile'}});avSit(t,{lean:.1,hz:-.08,L:[-.7,.3,-1.9],R:[-.7,.3,-1.9],f:{e:'half',m:'smile',gx:-.6,gy:-.4,br:-.2,by:.5}});show(bWork,1.2,2.85,.1,sg(l,.05,.3),t);bWork.scale.multiplyScalar(.6)});
const q4=wt(4.5,'single')-.05;
shot(4.5,T0(4.5),T0(5),(l,u,t)=>{const q=q4-T0(4.5),h=l-q-.25;const sh=h>0?Math.sin(h*60)*.08*Math.exp(-h*8):0;C([.1+sh,2.6+sh,9.9-u*.2],[-.6,3.15,-.4],43);const s=3.15+.85*grow(l,q);R_(t,0,1,0,{lamp:false,g:(c,i)=>h>0?{f:SHOCK,hx:-.1}:null});dish();const fl=Math.sin(l*13)*.12;heSit(s,t,{R:[.1,1.5,0,0,1.9+fl],L:[.1,1.5,0,0,1.9+fl],f:{e:'closed',m:'grin',br:-1}});lab('XXL!',-.9,5.6,0,sg(l,q+.2,q+.45),{sz:190});avSit(t,{lean:-.22,L:h>0?[-2.2,.3,-.6]:LAP[0],R:h>0?[-2.2,.3,-.6]:LAP[1],f:{e:h>0?'wide':'half',m:h>0?'wavy':'flat',gx:-.4,gy:-.5,br:.5}});if(h>0)fall(h,{x:-1,w:1.6,z:0,y1:6.4,n:7,v:1})});
/* 5 : la tête a sa propre table */
shot(5,T0(5),T0(6),(l,u,t)=>{const v=ez(u);C(mix([-.8,3.3,10.4],[-.8,3.7,12],v),mix([-1.2,2.15,-.2],[-1.0,2.2,-.2],v),44);R_(t,0,1,0,{hide:[0,3],lamp:false});put(tab,.75,0,.4);
 he(2.75,{x:-.42,y:.25,z:.05,ry:.12,sit:1,t,tz:.62,L:LAP[0],R:[-.2,.5,-.4],f:{e:l<.9?'half':'open',m:l<.9?'flat':'wavy',gx:.5,gy:0,br:.6}});Hr.root.updateMatrixWorld(true);const b=V(-1.0,2.49+Math.sin(t*2)*.008,.1);Hr.tor.worldToLocal(b);Hr.head.position.copy(b);const Q=Hr.tor.getWorldQuaternion(new T.Quaternion()).invert();Hr.head.quaternion.copy(Q).multiply(new T.Quaternion().setFromEuler(new T.Euler(0,.12,Math.PI/2)));put(chH,-.42,0,.05,.12);
 put(tabs[0],-2.25,0,.1);tabs[0].scale.set(1.75,1,1.45);tabs[0].cand.visible=false;tabs[0].children.slice(-2).forEach(q=>q.visible=false);put(rsv,-2.25,1.0,1.17);rsv.rotation.z=Math.sin(t*3)*.03;put(cake,.62,1.26,.55);
 av({x:1.95,y:.25,z:SZ,ry:-.75,sit:1,t,R:[-.8,.2,-1.9],L:LAP[0],f:{e:'half',m:'flat',gx:-.6,br:.1}});put(chA,1.95,0,SZ,-.75);
 [[0,.35,-2.3],[1,1.35,-2.6]].forEach(([i,x,z],k)=>{X[i].pose({x,y:0,z,ry:-.45,t,f:{e:'wide',m:'o',gx:-.8,br:-.3},L:[-1.1,-.05,-.5],R:[-1.1,-.05,-.5]});const m=mid(X[i]);put(k?past:past2,m.x,m.y+.05,m.z+.1)})});
/* 6 : sa chanson préférée */
const sp=(t,k=1)=>{const b=1+.06*Math.max(0,Math.sin(t*13))*k;spk.visible=true;spk.position.set(2.75,3.0,M.ZB+.4);spk.rotation.set(0,-.1,0);spk.scale.setScalar(b)};
shot(6,T0(6),T0(7),(l,u,t)=>{const v=ez(u);C(mix([.7,2.9,6.6],[.8,2.6,5.6],v),mix([1.35,2.55,-2],[1.35,2.4,-1],v),43);R_(t,1,1,0,{lamp:false,hide:[1]});sp(t);note(t,2.7,2.6,-5,{dx:-1.6,dz:5,dy:1.2});dish();heSit(3.6,t,{x:HX-1.0});avSit(t,{hz:Math.sin(t*5)*.14,tz:Math.sin(t*5)*.07,L:[-1.0,.1,-1.9],R:[-1.0,.1,-1.9],f:{e:'happy',m:'open',by:.5}});show(bSong,1.25,2.85,0,sg(l,.75,1.0),t);bSong.scale.multiplyScalar(.68)});
/* 7 : « c'est moi qui l'ai écrite » */
const q7=wt(7,'wrote')-.05,c7=wt(7,'it')+.62,X7=T0(8);
const PUSH=g=>[[-1.4*g,-.9*g],[1.6*g,-.6*g],[1.0*g,.8*g],[-1.2*g,1*g]];
shot(7,T0(7),c7,(l,u,t)=>{const q=q7-T0(7),g=grow(l,q+.18,.75),k=cl(g);const sh=l>q+.2?Math.sin(l*62)*.07:0;C([.5+sh,lp(2.5,3.2,k)+sh,lp(8.6,11.2,k)],[lp(-.4,-.15,k),lp(2.9,3.35,k),-.5],45);R_(t,0,1,0,{big:l>q+.2,lamp:false,push:PUSH(k),g:(c,i)=>l>q+.3?{f:SHOCK,L:[-2.4,.3,-.4],R:[-2.4,.3,-.4]}:null,tab:false});put(tab,.6*k,0,.4+1.0*k);tab.rotation.z=-.15*Math.sin(k*3.1);
 he(lp(3.6,5.6,g),{x:HX+.35*k,y:.25,z:SZ-1.4*k,ry:lp(RYH,.12,k),sit:1,t,R:[-.9,.9,-1.6],L:[-.9,.9,-1.6],f:l<q+.25?{e:'half',m:'smile',br:.1,by:.9}:{e:'wide',m:'shout',br:.9}});put(chH,HX+.35*k,0,SZ-1.4*k,.5);
 if(l<q+.4)show(bWrote,.55,3.6,1.6,sg(l,q-.1,q+.1),t);avSit(t,{x:AX+.5*k,z:SZ+.6*k,lean:-.2*k,f:l>q+.2?SHOCK:{e:'open',m:'o',gx:-.5,gy:-.5,by:.6},L:l>q+.2?[-2.4,.3,-.4]:LAP[0],R:l>q+.2?[-2.4,.3,-.4]:LAP[1]});if(l>q+.4){fall(l,{x:-.5,w:2.4,z:.5,d:1.5,y1:7,n:12});puff(V(-.5,0,-.6),l-q-.4,{r:3.4,n:20,s:.3,d:.8})}});
seed(5);const cars=['#e8584f','#3f86c9','#f5b921','#9b6fd0'].map((c,i)=>{const o=K.carB(c,i===2);sc.add(o);return o}),birds2=birds;
shot(7.5,c7,X7,(l,u,t)=>{const v=ez(u),sh=l<.5?Math.sin(l*70)*.16*Math.exp(-l*6):0;C(mix([PX+.6+sh,3.6+sh,19],[PX+1.3,4.6,22],v),mix([PX,4.9,0],[PX,5.0,0],v),47);light('gold',PX,1,2);front.visible=true;clouds.forEach(c=>{c.visible=true;c.position.x=PX+c.userData.x+t*.8});
 const g=l<.25?bk(l/.25):1+.03*Math.sin((l-.25)*9)*Math.exp(-l*2);he(lp(6.2,7.4,g),{x:PX,y:-1.0,z:-3.6,t,nb:1,f:{e:'wide',m:l<.9?'teeth':'wavy',br:1,gx:l<.7?-.8:l<1.2?.8:0}});
 front.roof.position.y=7.2+2.1*g+Math.sin(l*7)*.03;front.roof.rotation.set(-.06*g,0,-.13*g+Math.sin(l*5)*.012);
 [[0,-3.5,3.2,.5],[2,-2.5,5.2,.2],[4,3.3,3.4,-.4],[3,2.5,5.4,-.5],[1,-4.3,5.2,.7],[5,4.2,5.2,.1]].forEach(([i,x,z,r],k)=>X[i].pose({x:PX+x,y:0,z,ry:k%2?Math.PI+r:r,t,walk:null,f:SHOCK,hop:Math.abs(Math.sin(t*8+k))*.16,L:k%2?[-2.7,.3,-.2]:[-.5,.2,-1.9],R:k%2?[-2.7,.3,-.2]:[-.5,.2,-1.9]}));
 put(cars[0],PX-6.5+eo(l/.8)*2.2,-.05,8.4,Math.PI/2);put(cars[2],PX+8.5-eo(l/.9)*3,-.05,11.4,-Math.PI/2);
 birds.forEach((b,i)=>{b.visible=true;b.position.set(PX+(i-2.5)*(1+l*2.2),9.5+l*2.5+i%3*.6,1);b.rotation.y=(i-2.5)*.4;b.w.forEach((w,k)=>w.rotation.z=(k?1:-1)*Math.sin(t*26+i)*.8)});burst(V(PX-2,8,0),l,{n:20,w:4,up:3.5,s:3});burst(V(PX+2.5,8,0),l-.05,{n:20,k0:20,w:4,up:3.5,s:3});puff(V(PX,7.6,.4),l,{r:5,n:24,s:.6,d:.9})});
/* 8-9 : il ne la voit plus */
const BIG=(t,o={})=>{R_(t,0,1,0,{big:1,lamp:false,tab:false,push:PUSH(1),noG:true,hide:[0,1],ck:false,...o})};
const bigH=(s,t,f,o={})=>he(s,{x:-.35,y:.25,z:-2.2,ry:.06,sit:1,t,L:[-.5,.9,-.4],R:[-.5,.9,-.4],f,...o});
const c8=wt(8,'i',1)-.08;
shot(8,T0(8),c8,(l,u,t)=>{C([.3,1.5,9.6-u*.3],[-.1,3.35,-1],50);BIG(t);bigH(5.6,t,{e:'wide',m:'wavy',br:1,gx:Math.sin(l*5)*.9,gy:-.3});av({x:1.7,y:0,z:1.2,ry:Math.PI+.25,t,hx:-.3,f:{}});fall(l,{x:-.5,w:2.6,z:1,y1:7,n:6,v:.5})});
shot(8.5,c8,T0(9),(l,u,t)=>{C([.45,1.75,6.0-u*.35],[.45,2.05,-.5],44);BIG(t);bigH(5.6,t,{e:'open',m:'sad',br:1,gx:-.6,gy:-1},{nb:1});av({x:.95,y:0,z:1.7,ry:-.12,t,L:[-.45,-.12,-1.15],R:[-.45,-.12,-1.15],hx:.12,f:{e:l>1.0?'half':'open',m:'sad',gx:l<1.0?-.3:.6,br:.9}});coat.visible=true;const m=mid(Av);coat.position.set(m.x,m.y-.3,m.z+.12);coat.rotation.set(0,-.1,0);coat.scale.setScalar(.95)});
shot(9,T0(9),T0(9.5),(l,u,t)=>{C([-.3,3.7,6.3-u*.4],[-.2,4.1,-1],46);BIG(t);bigH(5.6,t,{e:'open',m:'flat',br:.6,gx:lp(-.9,.9,ez(u)),gy:.3})});
shot(9.5,T0(9.5),T0(10),(l,u,t)=>{const v=ez(u);C([-.2+lp(-.3,.3,v),2.5,4.4],[-.2+lp(-.5,.5,v),1.95,-3.6],52);R_(t,0,1,-3,{lamp:false,tab:false,hide:[0,1,2,3],noG:true,ck:{x:.6,f:{e:'half',m:'flat',br:-.5},R:[-.7,.2,-1.9],L:[-.7,.2,-1.9]}});
 [[2,-1.55,-1.6],[0,-.65,-2.3],[WT,.35,-1.7],[4,1.2,-2.4],[1,-1.15,-3.4],[3,.0,-3.5],[5,1.0,-3.6]].forEach(([i,x,z],k)=>X[i].pose({x,y:0,z,ry:-x*.12,t,tz:Math.sin(t*2+k)*.03,L:k%3===1?[-.8,-.1,-1.6]:[0,.1,-.2],R:k%3===0?[-1.45,.0,-.05]:[-.8,.1,-1.7],phone:k%3===0?0:null,f:blink(t+k*.5,{e:k%2?'half':'wide',m:k%2?'flat':'o',br:k%2?-.5:.3})}))});
/* 10 : les aveux */
shot(10,T0(10),T0(10.2),(l,u,t)=>{C([.5,2.4,8.6-u*.5],[.1,3.3,-1],47);BIG(t);bigH(5.6,t,{e:'closed',m:'flat',br:1},{hx:.05});if(l>.55)Hr.pose&&bigH(5.6,t,{e:'open',m:'open',br:1,gx:.5,gy:.9},{hx:.08});av({x:1.75,y:0,z:1.4,ry:Math.PI+.35,t,hx:-.25});});
const shr=(l,a,s0,s1,d=.55)=>lp(s0,s1,eo((l-a)/d))+(l>a&&l<a+d?Math.sin(l*70)*.07*s1:0);
const wind=(s,l,a,p)=>{if(l>a)puff(p,(l-a),{r:2.4*s,n:18,s:.24*s,d:.65})};
shot(10.2,T0(10.2),T0(10.4),(l,u,t)=>{const q=wt(10.2,'burn')-T0(10.2)+.1,s=shr(l,q,5.6,3.9);C([.45,2.6,8.2-u*.3],[-.0,2.9,-1],45);BIG(t);he(s,{x:-.45,y:.25,z:-1.9,ry:.15,sit:1,t,R:[-1.1,.7,-.4],L:[-.5,.9,-.4],f:{e:'open',m:l%.5<.28?'open':'wavy',br:1,gx:.4,gy:.4}});put(chH,-.45,0,-1.9,.15);wind(1.2,l,q,V(-.4,4.2,.4));const g=eo(l/.35);put(toast,-1.15,lp(.3,1.55,g)+Math.sin(t*3)*.04,1.0,.2+Math.sin(t*2)*.2,1.25);toast.rotation.z=.15;puff(V(-1.15,2.0,1.0),(l*1.1)%.7,{r:.2,n:5,s:.12});av({x:1.9,y:0,z:.2,ry:-.9,t,f:{e:'open',m:'o',gx:-.6,gy:-.3,by:.6}})});
shot(10.4,T0(10.4),T0(10.6),(l,u,t)=>{const q=wt(10.4,'one')-T0(10.4),s=shr(l,q+.45,2.3,1.7);C([.2,3.5,8.6-u*.3],[.05,1.55,-.6],41);R_(t,0,1,0,{lamp:false,tab:false,hide:[0,1],push:PUSH(.3),noG:true});
 // pompe ratée : la tête cloue au sol
 const up=Math.max(0,Math.sin(cl(l/.62)*Math.PI))*.22,dn=l>.62;he(s,{x:-.95,y:.5+up*.8,z:.3,rx:0,ry:.0,t,nb:1,f:{}});Hr.root.rotation.set(0,Math.PI/2-.25,0);const P=V(-1.35,.62+up,.2);{const rx=1.42-up*.6,ry=Math.PI/2-.35,e=new T.Euler(rx,ry,0,'YXZ'),v=V(0,1.0,0).applyEuler(e);he(s,{x:P.x-v.x,y:P.y-v.y-(dn?.18:0),z:P.z-v.z,rx,ry,t,nb:1,hx:-1.25,hy:-.55,L:[-1.55,.35,dn?-1.2:-.3],R:[-1.55,.35,dn?-1.2:-.3],f:dn?{e:'closed',m:'teeth',br:1}:{e:'wide',m:'teeth',br:-.8,bl:.8}})}
 if(dn)puff(V(-.4,0,.5),l-.62,{r:1.5,n:14,s:.18,d:.5});wind(.7,l,q+.45,V(0,1.6,.6));
 [[2,-1.75,-2.2],[0,-.75,-2.5],[WT,.3,-2.4],[4,1.25,-2.6],[3,-1.2,-3.7],[1,.8,-3.8]].forEach(([i,x,z],k)=>X[i].pose({x,y:0,z,ry:-x*.1,t,hx:.1,tz:Math.sin(t*17+k)*.05,hop:Math.abs(Math.sin(t*10+k))*.05,L:[-.5,.2,-1.9],R:k%2?[-1.45,.05,-.05]:[-.5,.2,-1.9],f:LAUGH}));av({x:1.6,y:0,z:-.5,ry:-.8,t,R:[-.9,-.25,-2.0],f:{e:'open',m:'smile',gx:-.5,gy:.7}})});
shot(10.6,T0(10.6),T0(11),(l,u,t)=>{const q=wt(10.6,'never')-T0(10.6),s=shr(l,q,1.9,1,.8);C([-.05,2.15,6.6-u*.45],[-.02,1.65,0],41);R_(t,0,1,0,{lamp:false,tab:false,push:PUSH(.3)});he(s,{x:-.8,y:0,z:.3,ry:.62,t,hx:.14,L:[.05,.05,-.12],R:[.05,.05,-.12],f:{e:'open',m:l>q-.3&&l<q+1?'open':'sad',br:1,gx:.4,gy:l>q+1?.8:.1,wet:1}});wind(.5,l,q,V(-.8,2.4,.6));av({x:.85,y:0,z:.2,ry:-.62,t,L:[-.45,-.12,-1.15],R:[-.45,-.12,-1.15],f:{e:'open',m:'flat',gx:-.5,br:.2}});coat.visible=true;const m=mid(Av);coat.position.set(m.x,m.y-.3,m.z+.1);coat.rotation.set(0,-.6,0);coat.scale.setScalar(.8)});
/* 11 : « je sais » */
shot(11,T0(11),T0(12),(l,u,t)=>{C([.05,2.2,4.3-u*.25],[.55,1.98,0],41);R_(t,.8,1,0,{lamp:false,tab:false,hide:[1],push:PUSH(.3)});const q=wt(11,'i')-T0(11);he(1,{x:-.75,y:0,z:1.1,ry:2.4,t,f:{}});av({x:.75,y:0,z:.1,ry:-.32,t,hz:.1,L:[-.75,-.25,-1.75],R:[-.75,-.25,-1.75],f:{e:l>q?'half':'open',m:l>q?'smile':'flat',gx:-.5,br:l>q?-.3:0,by:l>q?.7:0}});show(bKnow,.62,2.78,.1,sg(l,q-.02,q+.22),t);bKnow.scale.multiplyScalar(.6)});
/* 12 : l'affiche */
const q12=wt(12,'she')-T0(12);
shot(12,T0(12),T0(13),(l,u,t)=>{const v=ez(sg(l,q12-.32,q12+.5));C(mix([-.6,2.35,2.6],[.75,3.35,.0],v),mix([-4.3,2.0,1.5],[-6.4,3.0,0],v),lp(38,45,v));R_(t,-4,1,0,{lamp:false,tab:false,hide:[0,1,2,3],noG:true});sun.position.set(6,11,7);sun.target.position.set(-5,1,0);fill.position.set(4,4,2);fill.target.position.set(-6,2,0);const k=ez(sg(l,q12-.3,q12+.1));pt2.position.set(-3.4,5,0);pt2.intensity=30*k;pt2.color.set('#fff0c0');room.poster.scale.setScalar(.92+.06*Math.sin(cl((l-q12)/.35)*Math.PI));
 he(1,{x:-4.3,y:0,z:1.32,ry:lp(1.45,-1.15,k),t,hx:-.25*k,L:k>.5?[-2.4,.3,-.5]:[0,.1,-.2],R:k>.5?[-2.4,.3,-.5]:[0,.1,-.2],hop:Math.abs(Math.sin(sg(l,q12,q12+.35)*Math.PI))*.3,f:{e:'wide',m:'o',br:.6}});
 av({x:-5.0,y:0,z:-1.5,ry:1.15,t,R:[-.2,.4,-.3],L:[-.35,.35,-1.75],hz:.08,f:{e:'happy',m:'smile'}});burst(V(-5.6,2,1.2),l-q12,{n:14,w:1.2,up:3.4,y0:.4});burst(V(-5.6,2,-1.2),l-q12,{n:14,k0:14,w:1.2,up:3.4,y0:.4})});
/* 13 : un deuxième rendez-vous ? */
shot(13,T0(13),T0(14),(l,u,t)=>{C([.05,2.3,7.2-u*.5],[0,1.95,0],41);R_(t,0,1,0,{lamp:false,tab:false,push:PUSH(.2),g:(c,i)=>({f:{e:'wide',m:'o'},hx:0})});const g=ez(sg(l,.1,.5));he(1,{x:-.95,y:0,z:.25,ry:.72,t,hx:.05,R:[-1.45*g,-.15,-.15],L:[.05,.08,-.2],f:{e:'open',m:l%.45<.25&&l<2.1?'open':'wavy',br:1,gx:.4,bl:.8}});const h=hv(Hr,0);rose.visible=true;rose.position.set(h.x+.06,h.y+.05,h.z+.05);rose.rotation.set(0,0,-.2);rose.scale.setScalar(1.15);show(bDate,-.3,2.85,.3,sg(l,wt(13,'second')-T0(13)-.1,wt(13,'second')-T0(13)+.15),t);
 av({x:.95,y:0,z:.15,ry:-.72,t,L:[-.45,-.12,-1.15],R:[-.45,-.12,-1.15],f:{e:'open',m:'flat',gx:-.4,gy:l>1.4?.7:0}});coat.visible=true;const m=mid(Av);coat.position.set(m.x,m.y-.3,m.z+.1);coat.rotation.set(0,-.7,0);coat.scale.setScalar(.8)});
/* 14 : la porte */
const heB=(t,o={})=>{he(1,{x:-.55,y:0,z:1.5,ry:Math.PI-.5,t,R:[-1.0,.0,-.5],L:[.05,.08,-.2],f:{e:'open',m:'sad',br:1},...o});const h=hv(Hr,0);rose.visible=true;rose.position.set(h.x,h.y+.05,h.z);rose.rotation.set(.2,0,.1);rose.scale.setScalar(1.1)};
const avB=(t,p)=>{av(p);coat.visible=true;const h=hv(Av,1);coat.position.set(h.x,h.y-.42,h.z);coat.rotation.set(0,p.ry||0,0);coat.scale.setScalar(.75)};
const DZ_=M.ZB+1.05;
shot(14,T0(14),T0(14.5),(l,u,t)=>{C([-.55,2.75,6.6-u*.5],[2.55,1.7,-4.5],43);R_(t,2,1,-2,{lamp:false,tab:false,hide:[1,2],g:(c,i)=>({f:{e:'open',m:'o',gx:.6}})});heB(t);const g=cl(l/(T0(14.5)-T0(14)));avB(t,{x:lp(1.6,4.2,g),y:0,z:lp(-1.2,DZ_,g),ry:Math.PI-.55,t,walk:t*8.5,L:[-.1,.12,-.15]})});
shot(14.5,T0(14.5),TM.dur,(l,u,t)=>{const D=TM.dur-T0(14.5),v=ez(u);C(mix([2.3,2.35,1.3],[2.9,2.3,-.6],v),mix([4.15,1.85,-5.5],[4.2,1.95,-5.2],v),43);const op=.42*ez(sg(l,.0,.35));R_(t,3,1,-4,{lamp:false,tab:false,hide:[1,2],noG:true,door:op});
 // elle s'arrête, main sur la porte, puis sa tête commence à tourner
 const k=ez(sg(l,D-.75,D+.35));avB(t,{x:4.25,y:0,z:DZ_-.05,ry:Math.PI-.15,t,R:[-1.5,.3,-.1],L:[-.1,.12,-.15],hy:lp(0,1.15,k),tw:.18*k,hx:.12*(1-k),f:{e:'half',m:'flat'}})});

/* frame */
const o=document.getElementById('o'),O=o.getContext('2d'),sm=document.createElement('canvas');sm.width=135;sm.height=240;const sx=sm.getContext('2d');
const vig=O.createRadialGradient(W/2,H*.47,H*.3,W/2,H*.5,H*.66);vig.addColorStop(0,'rgba(20,8,35,0)');vig.addColorStop(1,'rgba(20,8,35,.2)');
const keep=new Set([hemi,sun,sun.target,fill,fill.target,pt,pt2]);
const dtx=(s,x,y,z,f,lw=34)=>{O.save();O.translate(x,y);O.font=`${z}px LG`;O.textAlign='center';O.lineJoin='round';O.lineWidth=lw;O.strokeStyle='#15110d';O.strokeText(s,0,0);O.fillStyle=f;O.fillText(s,0,0);O.restore()};
const CY={};
window.frame=t=>{const s=SH.find(s=>t>=s.a&&t<s.b)||SH[SH.length-1];const l=t-s.a,u=cl(l/(s.b-s.a));sc.children.forEach(c=>{if(!keep.has(c))c.visible=false});LAB=null;LABS=[];s.f(l,u,t);
 O.globalCompositeOperation='source-over';O.globalAlpha=1;
 ren.render(sc,cam);O.drawImage(ren.domElement,0,0,W,H);
 sx.filter=night?'brightness(.75) contrast(2) blur(3px)':'brightness(.62) contrast(2) blur(3px)';sx.drawImage(o,0,0,135,240);O.globalCompositeOperation='screen';O.globalAlpha=night?.22:.1;O.imageSmoothingQuality='high';O.drawImage(sm,0,0,W,H);O.globalAlpha=1;O.globalCompositeOperation='source-over';
 O.fillStyle=vig;O.fillRect(0,0,W,H);
 if(LAB&&LAB[1]>0){O.save();const q=bk(LAB[1]);O.translate(W/2,360);O.scale(q,q);dtx(LAB[0],0,0,104,'#fff',30);O.restore()}
 LABS.forEach(q=>{const v=q.v.clone().project(cam),z=q.sz||120;O.font=`${z}px LG`;const hw=O.measureText(q.txt).width/2+30,x=cl((v.x+1)/2*W,hw,W-hw),y=cl((1-v.y)/2*H,z+110,H-500);O.save();O.translate(x,y);const s=bk(q.p);O.scale(s,s);O.rotate(-.05);dtx(q.txt,0,0,z,q.col||'#7dff5a',z*.28);O.restore()});
 const w=WD.find(w=>t>=w.a&&t<w.b);if(w){const q=.8+.2*bk(sg(t,w.a,w.a+.1));O.save();O.translate(W/2,(CY[s.id]||1600));O.scale(q,q);dtx(w.w.replace(/[.,!?]+$/,''),0,0,104,'#ffff2e',40);O.restore()}
};
window.SH=SH.map(({id,a,b})=>({id,a,b}));window.DUR=TM.dur;frame(.1);window.ready=true;
