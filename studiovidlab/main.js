import * as T from 'three';import * as L from './lib.js';import * as S from './garden.js';
const {B,G:Gp,mk,cl,lp,ez,eo,bk,sg,tex,sign,makeChar,MAT,rr,R,pick,seed,F}=L;
await document.fonts.load('40px LG');await document.fonts.ready;
const TM=await(await fetch('timing.json')).json();const W=1080,H=1920;
const ren=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});ren.setPixelRatio(new URLSearchParams(location.search).get('hq')?1.5:1);ren.setSize(W,H,false);ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.toneMapping=T.NeutralToneMapping;ren.setClearColor(0,0);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(40,W/H,.1,260);
const hemi=new T.HemisphereLight(),sun=new T.DirectionalLight(),fill=new T.DirectionalLight(),pt=new T.PointLight(0xffc070,0,14,1.6),pt2=new T.PointLight(0x9fd0ff,0,7,1.6);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-15,right:15,top:17,bottom:-15,near:1,far:90});sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;sun.shadow.radius=5;sc.add(hemi,sun,sun.target,fill,fill.target,pt,pt2);
const grad=(a,b,c)=>tex(8,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(.45,b);g.addColorStop(.75,c);x.fillStyle=g;x.fillRect(0,0,w,h)});
const PR={
 snow:{bg:grad('#3f97e8','#8ccaf6','#ffeedd'),fog:'#cfe6f8',sun:'#ffe9c4',si:2.5,sp:[-6,10,12],hs:'#dcecff',hg:'#e6d2cf',hi:1.35,a:.45,l:.9,f:.5,ex:.98},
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
function light(n,tx,ty,tz){const p=PR[n];sc.background=p.bg;sc.fog.color.set(p.fog);sun.color.set(p.sun);sun.intensity=p.si;sun.target.position.set(tx,ty,tz);{const day=['morn','noon','gold','day','hall','eve','snow'].includes(n),sx=day?(tx>1?-1:tx<-1?1:-1)*Math.abs(p.sp[0]):p.sp[0],back=cam.position.z<tz?-1:1;sun.position.set(tx+sx*1.8,ty+p.sp[1]*1.8,tz+p.sp[2]*1.8*(day?back:1))};hemi.color.set(p.hs);hemi.groundColor.set(p.hg);hemi.intensity=p.hi;MAT.a.emissiveIntensity=p.a;MAT.l.emissiveIntensity=p.l;fill.intensity=p.f;fill.position.copy(cam.position);fill.target.position.set(tx,ty,tz);ren.toneMappingExposure=p.ex*1.1;night=p.a>1;pt.intensity=0;pt2.intensity=0}
let night=false;sc.fog=new T.Fog(0xffffff,40,230);


/* sets */
const add=o=>{sc.add(o);return o};
const gar=add(S.makeGarden()),arch=add(S.makeArch()),paper=add(S.makePaper()),gl=add(S.makeGlass('#ffcf4a')),wat=add(S.makeGlass('#7fd4ff')),pcam=add(S.makeCam()),bqt=add(S.makeBouquet()),loose=add(S.makeSpin(20));
seed(5);const clouds=[];for(let i=0;i<14;i++){const b=new B();for(let k=0;k<5;k++)b.box(rr(-4,4),rr(-.6,.8),rr(-1.5,1.5),rr(3.5,6),rr(1.3,2.2),rr(2.5,4),'#ffffff',{r:.55});const o=b.build(false);o.traverse(m=>{if(m.isMesh){m.material=new T.MeshStandardMaterial({color:0xffffff,roughness:1,emissive:0xffffff,emissiveIntensity:.3,fog:false});m.receiveShadow=false}});o.position.set(rr(-46,46),rr(25,42),i%3?rr(-85,-50):rr(50,75));o.userData.x=o.position.x;sc.add(o);clouds.push(o)}
/* actors */
const suit=(c,o)=>{const t=c.tor;mk(t,.36,.62,.03,o.sh||'#ffffff',0,.53,.262,.01);for(const s of[-1,1]){const l=mk(t,.17,.6,.05,o.lap,s*.2,.52,.27,.02);l.rotation.z=s*-.2;const b=mk(t,.19,.17,.08,o.tie,s*.12,.78,.31,.04);b.rotation.z=s*.25}mk(t,.1,.12,.1,o.tie,0,.78,.32,.03);for(const y of[.32,.5])mk(t,.05,.05,.03,o.lap,0,y,.28,.012);if(o.fl){const f=new T.Mesh(new T.SphereGeometry(.09,12,10),new T.MeshStandardMaterial({color:o.fl,roughness:.6}));f.position.set(.33,.62,.31);t.add(f);mk(t,.08,.12,.03,'#4fa84a',.33,.52,.29,.01)}};
const Hr=makeChar({skin:'#f6cba6',shirt:'#12a79c',pants:'#0f8f86',shoe:'#7a3f24',hair:'messy',hc:'#e0622a',brow:'#a8431a',fr:1});suit(Hr,{lap:'#0c7f78',tie:'#ffd23c',fl:'#ffd23c'});
const Gm=makeChar({skin:'#a8693f',shirt:'#3b50c8',pants:'#3346b0',shoe:'#1f2438',hair:'short',hc:'#1d1210',brow:'#1d1210'});suit(Gm,{lap:'#24328a',tie:'#ff4358',fl:'#ff4358'});
const Br=makeChar({skin:'#e0a878',shirt:'#ffffff',sleeve:'#e0a878',pants:'#ffffff',shoe:'#ffffff',hair:'long',hc:'#5a2c18',brow:'#4a2412'});
{const w=c=>new T.MeshStandardMaterial({color:c,roughness:.75}),a=new T.Mesh(new T.CylinderGeometry(.47,.98,.84,26),w('#ffffff'));a.position.y=-.24;a.castShadow=a.receiveShadow=true;Br.body.add(a);for(const[y,r,c]of[[.12,.52,'#ff9fb8'],[-.6,.99,'#ffe3ec'],[-.3,.79,'#ffe3ec']]){const m=new T.Mesh(new T.CylinderGeometry(r,r+.03,.09,26),w(c));m.position.y=y;Br.body.add(m)}for(let i=0;i<7;i++){const f=new T.Mesh(new T.SphereGeometry(.1,12,10),w(['#ff6f91','#ffffff','#ffd257'][i%3]));f.position.set(-.42+i*.14,.98+Math.sin(i/6*Math.PI)*.05,.36-Math.abs(i-3)*.03);Br.head.add(f)}}
const vm=new T.MeshStandardMaterial({color:'#ffffff',transparent:true,opacity:.62,roughness:.9,side:T.DoubleSide,depthWrite:false}),veil=Gp(Br.head,0,.98,.34);{const f=new T.Mesh(new T.BoxGeometry(1.04,1.16,.02),vm);f.position.set(0,-.56,.16);f.rotation.x=-.08;veil.add(f);const bk0=new T.Mesh(new T.BoxGeometry(1.1,1.7,.04),new T.MeshStandardMaterial({color:'#ffffff',roughness:.9,transparent:true,opacity:.93}));bk0.position.set(0,.12,-.56);Br.head.add(bk0)}
const Ph=makeChar({skin:'#d9a07a',shirt:'#ff8a3c',pants:'#4a4a62',shoe:'#26304a',hair:'cap',hat:'#e8304a',hc:'#2a1a14',pack:'#5a4a8a'});
const HN=['long','bun','curly','short','afro','tails','spike','messy'],SN=['#f3c9a4','#c98a5c','#8f5a3a','#e8b090','#6a3f28','#f6d0b0'],HCN=['#241815','#c8602a','#e8b84a','#8a4a26','#5a2a18','#dcdce4','#1f1512'],CN=['#ff6fa0','#ffd23c','#3fa0e8','#4fc06a','#b678e0','#ff8f3a','#38c0b0','#ff5a4a','#8fd0ff'];
const GU=S.SEAT.map(([x,z],i)=>{const c=makeChar({hair:HN[(i*3+(i>>2))%8],hc:HCN[(i*2)%7],skin:SN[(i*5+1)%6],shirt:CN[(i*4+1)%9],pants:['#3a4a80','#ffffff','#5a3a7a','#7a5a3a'][i%4],shoe:'#39425c',tie:'#ff5f7a',band:'#ffffff',scarf:i%6===0?'#ffffff':0,glasses:i%7===3});c.at=[x,z];return c});
const ALL=[Hr,Gm,Br,Ph,...GU];ALL.forEach(c=>sc.add(c.root));
const fingers=(c,i)=>{const e=c.arms[i].e;for(let k=0;k<4;k++)mk(e,.062,.14,.13,c.o.skin,-.105+k*.07,-.5,0,.028);mk(e,.08,.17,.12,c.o.skin,(i?-1:1)*.19,-.4,0,.03).rotation.z=(i?1:-1)*-.6};
for(const c of[Hr,Gm,Br]){fingers(c,0);fingers(c,1)}const idx=mk(Hr.arms[1].e,.13,.42,.14,'#f6cba6',.0,-.66,.02,.05);
// épinard dans les dents
const mouth=(c,n)=>{const p=S.makeSpin(n);p.position.set(.05,.225,.415);c.head.add(p);return p};const PG=mouth(Gm,20),PB=mouth(Br,3);
const chM=['#f3c97e','#ffe0a0','#eebf72','#ffe9b8'].map(c=>new T.MeshStandardMaterial({color:c,roughness:.8})),chips=[...Array(40)].map((_,i)=>{const m=new T.Mesh(new T.BoxGeometry(rr(.08,.2),rr(.07,.16),rr(.08,.18)),chM[i%4]);m.castShadow=true;m.userData=[rr(-1,1),rr(.3,1),rr(-1,1),rr(3,9)];sc.add(m);return m});
const swM=new T.MeshStandardMaterial({color:'#6fd0ff',roughness:.2}),sweat=[...Array(6)].map(()=>{const m=new T.Mesh(new T.SphereGeometry(.055,10,8),swM);m.scale.y=1.4;sc.add(m);return m});
const duM=[.75,.5].map(o=>new T.MeshStandardMaterial({color:'#ffeec4',transparent:true,opacity:o,roughness:1,depthWrite:false})),dust=[...Array(44)].map((_,i)=>{const m=new T.Mesh(new T.SphereGeometry(1,12,9),duM[i%2]);m.userData=[rr(-12,12),rr(0,1),rr(.5,1.1),rr(-.8,.8)];sc.add(m);return m});
const burst=(p,l,o={})=>{const n=o.n||16,k0=o.k0||0;for(let i=k0;i<Math.min(40,k0+n);i++){const m=chips[i],[a,b,c,r]=m.userData,q=l*(o.sp||1);if(q<0||q>1.4)continue;m.visible=true;m.position.set(p.x+a*q*(o.w||1.3),Math.max(o.y0??.05,p.y+b*q*(o.up??2.6)-4.9*q*q),p.z+(c*.5+.6*(o.z??1))*q*(o.w||1.3));m.rotation.set(r*q,r*q*1.3,0);m.scale.setScalar(o.s||1)}};
const puff=(p,l,o={})=>{const d=o.d||.7,q=l/d;if(q<0||q>1)return;for(let i=(o.k0||0);i<(o.k0||0)+(o.n||12);i++){const m=dust[i%44],a=i*2.4;m.visible=true;m.position.set(p.x+Math.cos(a)*eo(q)*(o.r||.8),p.y+.1+q*.5*(i%3)*.5,p.z+Math.sin(a)*eo(q)*(o.r||.8)*.6);m.scale.setScalar(Math.max(.01,(o.s||.2)*(1+(i%3)*.4)*(1-q)))}};
/* timing */
const WD=[],ST={};TM.lines.forEach((l,i)=>{ST[l.shot]=i?l.start-.12:0;l.words.forEach(([w,a,e],j)=>WD.push({s:l.shot,w,a,b:j+1<l.words.length?l.words[j+1][1]:l.end+.22}))});
const wt=(s,k,n=0)=>{const q=WD.filter(w=>w.s===s&&w.w.toLowerCase().replace(/[^a-z]/g,'')===k)[n];if(!q)throw Error('word '+s+k);return q.a},T0=s=>ST[s];
let LABS=[];const lab=(txt,x,y,z,p,o={})=>{if(p>0)LABS.push({txt,v:new T.Vector3(x,y,z),p,...o})};
const V=(x,y,z)=>new T.Vector3(x,y,z);
const C=(a,b,f=40,r=0)=>{cam.position.set(...a);cam.up.set(0,1,0);cam.fov=f*1.27;cam.updateProjectionMatrix();cam.lookAt(...b);if(r)cam.rotateZ(r);cam.updateMatrixWorld()};
const mix=(a,b,u)=>a.map((v,i)=>lp(v,b[i],u)),mixA=(a,b,g)=>[0,1,2,3,4].map(i=>lp(a[i]||0,b[i]||0,g));
const blink=(t,f)=>((t%2.7)<.11&&(!f.e||f.e==='open'||f.e==='wide'))?{...f,e:'closed'}:f;
const put=(o,x,y,z,ry=0,s=1)=>{o.visible=true;o.position.set(x,y,z);o.rotation.set(0,ry,0);o.scale.setScalar(s);return o};
const hold=(c,i)=>{c.root.updateMatrixWorld(true);const v=V();c.arms[i].hold.getWorldPosition(v);return v},mid=c=>hold(c,0).add(hold(c,1)).multiplyScalar(.5);
const LAUGH={e:'happy',m:'open',by:.6},SHOCK={e:'wide',m:'o',br:.5,by:.8};

const sweatOn=(c,t)=>{sweat.forEach((m,i)=>{const q=(t*1.6+i/6)%1,s=i%2?1:-1,v=V(s*(.4+q*.5),.75+q*.5-q*q*1.1,.2);c.head.localToWorld(v);m.visible=true;m.position.copy(v)})};
const poseC=(c,p,rx,ry,rz,o)=>{const e=new T.Euler(rx,ry,rz,'YXZ'),v=V(0,1.3,0).applyEuler(e);c.pose({...o,x:p.x-v.x,y:p.y-v.y,z:p.z-v.z,rx,ry,rz})};
const SH=[];const shot=(id,a,b,f)=>SH.push({id,a,b,f});let LAB=null;
chM.forEach((m,i)=>m.color.set(['#ffcf4a','#ffe27a','#ffb93a','#fff0b0'][i]));
const bx=chips.map(m=>m.geometry),bl=new T.SphereGeometry(.09,12,10),drops=b=>chips.forEach((m,i)=>m.geometry=b?bl:bx[i]);
const LF=['#2fa83c','#4fd05a','#ff6f91','#ffd257'],CG=['#ffcf4a','#ffe27a','#ffb93a','#fff0b0'],chc=q=>chM.forEach((m,i)=>m.color.set(q[i]));
let FLS=0;const HS=1,ry0=Math.PI;
const he=p=>{idx.visible=!!p.pt;Hr.pose({...p,f:p.nb?p.f:blink(p.t+.6,p.f||{})})},gr=p=>{Gm.pose({s:1.03,...p,f:p.nb?p.f:blink(p.t+1.7,p.f||{})});PG.set(p.k??0,p.ks??1,p.t,p.w)};
const vl=(o,p)=>{veil.rotation.x=-2.95*o;veil.scale.y=lp(1,.28,o);PB.set(p?.k||0,p?.ks||1,p?.t||0,p?.w)};
const talk=(t,a='open',b='o')=>t%.24<.14?a:b;
const sky=t=>clouds.forEach(c=>{c.visible=true;c.position.x=c.userData.x+t*.8});
const Be=(t,x,y,z,o={})=>{light('noon',x,y,z);gar.visible=true;arch.visible=o.arch!==0;arch.position.set(0,0,-2.6);sky(t)};
// invités : k=0 assis face à l'autel, k=1 debout tournés vers l'allée
const gu=(t,k=0,o={})=>GU.forEach((c,i)=>{const[x,z]=c.at;if(z<(o.z0??0)||z>(o.z1??99)||(o.no||[]).includes(i))return;const q=ez((k-(i%5)*.06)/.7),st=o.st??q,h=Math.sin(t*(2+i%3*.4)+i);c.pose({x,z:z-.02-st*.45,sit:st<.4,y:st<.4?0:Math.sin(q*Math.PI)*.18,ry:ry0-(x>0?1:-1)*q*ry0,hy:.12*h,t:t+i*.7,L:[-.7,.05,-.8],R:i%4===1?[-.9,-.1,-1.5]:[-.7,.05,-.8],f:blink(t+i*.37,{e:i%3?'open':'happy',m:i%2?'smile':'grin'}),...(o.p?o.p(i,x,z):{})})});
const foot=(c,i=0)=>{c.root.updateMatrixWorld(true);const v=V(0,-.7,-.22);c.legs[i].localToWorld(v);return v};
const trail=(pts,t,air,w)=>{const f=foot(Hr,0);paper.path([...pts.map(p=>V(...p)),...(air?[]:[V(f.x-.25,.05,f.z-.55)]),f],{t,w})};
const at=(o,c,i,dx=0,dy=0,dz=0,rx=0,rz=0,s=1)=>{const h=hold(c,i);o.visible=true;o.position.set(h.x+dx,h.y+dy,h.z+dz);o.rotation.set(rx,0,rz);o.scale.setScalar(s)};
const fill1=()=>{};
/* 1 : la feuille jaillit, fait sauter son verre, il se jette vers le spectateur */
shot(1,0,T0(1.5),(l,u,t)=>{chc(CG);const HT=.16,sh=l>HT?Math.sin((l-HT)*60)*.05*Math.exp(-(l-HT)*9):0;C([.05+sh,1.95+sh,4.5],[.1,1.72,0],41);Be(t,0,1,0);
 const k=.45+.55*cl(l/.13),sz=l<.13?.6+1.5*(l/.13):1.0+.85*Math.exp(-(l-.13)*4)*Math.cos((l-.13)*16);gr({x:.58,z:-.75,ry:-.22,t,nb:1,k,ks:sz,w:.1,rz:.03*Math.sin(l*14),hx:-.16+.05*Math.sin(l*22),hz:.05,L:[-.3,.3,-1.2],R:[-.3,.45,-1.3],f:{e:'happy',m:'grin',by:.5}});
 const a=cl(l/.3),b=bk((l-.3)/.34),rec=Math.sin(Math.min(1,l/.34)*Math.PI*.5);
 if(l<.3)he({x:-.42-.12*rec,z:.05,y:.04+Math.sin(a*Math.PI)*.22,rx:-.1-.38*rec,rz:.1+.2*rec,ry:.1,t,nb:1,L:[-1.0-1.5*rec,.3+.8*rec,-.5],R:[-.9-1.4*rec,.2+1.0*rec,-.3],hx:.2*rec,f:{e:'wide',m:'o',br:.9,by:.7}});
 else he({x:lp(-.54,-.42,b),z:lp(.05,1.15,b),y:.0,rx:lp(-.48,.12,b),rz:lp(.3,-.05,b),ry:lp(.1,.12,b),t,nb:1,pt:1,lean:.12*b,L:mixA([-2.5,1.1,-.5],[-1.3-.12*Math.sin(l*16),-.02,-.16],b),R:mixA([-2.3,1.2,-.3],[-.3,.2,-.6],b),hx:-.08*b,hy:-.05,hz:.08*Math.sin(l*7),f:{e:'wide',m:talk(l),br:.7,by:.7,gx:l>.9?.5:0}});
 const g=l-HT;if(g<0)at(gl,Hr,1,0,-.1,.05);else{gl.visible=true;gl.position.set(-.1-g*1.1,1.75+g*2.9-g*g*5.2,.5+g*2.6);gl.rotation.set(g*13,g*4,g*10);gl.scale.setScalar(1.15);burst(V(-.05,1.7,.6),g,{n:26,w:1.5,up:3,s:.8,z:.8})}});
/* 1.5 : plan large, le mariage */
shot(1.5,T0(1.5),T0(1.7),(l,u,t)=>{const v=ez(u);C([-1.5+v*.3,2.5,6.3-v*.3],[.0,1.6,-1],43);Be(t,0,1,0);const w=Math.sin(l*11);gr({x:.62,z:-.7,ry:-.05,t,k:1,ks:.72,L:[-.2,.1,-.4],R:[-.2,.1,-.4],...{L:[-2.6,.35+.25*w,-.2]},hz:.05*w,f:{e:'happy',m:'grin'}});he({x:-.75,z:.1,ry:.12,t,L:[-1.45,.55,-.15],R:[-.4,.4,-1.3],pt:0,hy:l%1<.5?.4:-.05,lean:.08,f:{e:'wide',m:'wavy',br:.8,gx:l%1<.5?.6:0}});trail([[-1.6,.05,.9],[-1.4,.05,.2]],t)});
/* 1.7 : dix minutes */
shot(1.7,T0(1.7),T0(2),(l,u,t)=>{const v=ez(u);C([.9-v*.3,3.5,-6.9],[0,1.3,3],43);Be(t,0,1,2,{arch:0});gu(t,0,{});const q=l*9;gr({x:.75,z:-.6,ry:ry0+.5,t,k:1,ks:.72,L:[-1.2,.1,-1.6+.2*Math.sin(q)],R:[-1.2,.1,-1.6+.2*Math.sin(q)],hop:Math.abs(Math.sin(q))*.12,f:{e:'happy',m:'grin'}});he({x:-.75,z:-1.1,ry:ry0-.1,t,L:[-2.4,-.25,-1.5],R:[-2.4,-.25,-1.5],tz:.05*Math.sin(l*12),f:{e:'wide',m:'teeth',br:1}});trail([[-2.6,.05,1.4],[-1.9,.05,.6],[-1.2,.05,.7]],t)});
/* 2 : de quoi j'ai l'air ? */
shot(2,T0(2),T0(2.3),(l,u,t)=>{C([-.5,2.05,4.7-u*.2],[.1,1.6,-.4],40);Be(t,0,1,0);const q=ez(l/.35);gr({x:.55,z:-.5,ry:-.55,t,k:1,ks:.72,L:[-.5-.2*Math.sin(l*9),.5*q+.2,-1.5],R:[-.5+.2*Math.sin(l*9),.5*q+.2,-1.5],hy:-.1,hz:.06*Math.sin(l*8),f:{e:'open',m:l%.26<.13?'grin':'open',by:.5,gx:-.3}});he({x:-.72,z:-.25,ry:.55,t,L:[-.2,.1,-.5],R:[-.2,.1,-.5],hy:.05,f:{e:'wide',m:'flat',br:.6,gx:.5,gy:.1}});trail([[-2.2,.05,1.6],[-1.7,.05,.6]],t)});
/* 2.3 : il est si heureux */
shot(2.3,T0(2.3),T0(2.6),(l,u,t)=>{const v=ez(u);C([lp(.25,-.05,v),1.95,lp(4.1,3.7,v)],[lp(.25,-.1,v),1.78,-.3],40);Be(t,0,1,0);gr({x:.62,z:-.6,ry:-.35,t,k:1,ks:.72,hop:Math.abs(Math.sin(l*9))*.1,L:[-1.0,.1,-1.6],R:[-.3,.2,-.6],f:{e:'happy',m:'grin',by:.6,bl:.6}});he({x:-.55,z:.1,ry:.12,t,L:[-.3,.2,-.6],R:[-1.2,.1,-2.0],hy:l<.8?.35:0,hx:.08,f:{e:'open',m:l>.8?'sad':'wavy',br:1,gx:l<.8?.6:0,gy:.2}})});
/* 2.6 : parfait. Et ça pousse */
const PF=wt(2.6,'perfect')-T0(2.6);
shot(2.6,T0(2.6),T0(3),(l,u,t)=>{const G=l-PF-.42,sh=G>0?Math.sin(G*50)*.04*Math.exp(-G*6):0;C([-.25+sh,2.0+sh,4.6-u*.35],[.05,1.68,-.4],40);Be(t,0,1,0);const p=bk((l-PF+.1)/.2),k=G<0?1:1+3*cl(G/.28);gr({x:.55,z:-.5,ry:-.35,t,nb:1,k,ks:G<0?.72:.95+.3*Math.exp(-G*5)*Math.cos(G*18),w:.07,L:G>0?[-2.7,.5,-.1]:[-.3,.2,-1.2],R:G>0?[-2.7,.5,-.1]:[-.3,.2,-1.2],hop:G>0?Math.abs(Math.sin(G*9))*.12:0,f:{e:'happy',m:'grin',by:.6}});he({x:-.72,z:-.2-(G>0?.1:0),ry:.3,rx:G>0?-.12*eo(G/.15):0,t,L:mixA([-.3,.1,-.5],G>0?[-1.6,.6,-1.2]:[-1.5,.12,-.55],p),R:[-.3,.1,-.5],hy:G>0?.45:.0,f:G>0?{e:'wide',m:'o',br:.8,by:.8,gx:.6}:{e:'wide',m:p>.5?'grin':'wavy',br:1}});trail([[-2.6,.05,1.8],[-2.2,.05,.8],[-1.5,.05,.9]],t)});
/* 3 : grand sourire ! */
const ph=(t,o={})=>{Ph.pose({x:-.62,z:2.0,ry:ry0-.25,t,L:[-1.5,-.35,-.75],R:[-1.5,-.35,-.75],...o});const h=mid(Ph);pcam.visible=true;pcam.position.set(h.x+.02,h.y+.12,h.z-.12);pcam.rotation.set(0,ry0-.25,0);pcam.scale.setScalar(1.1)};
shot(3,T0(3),T0(3.5),(l,u,t)=>{const v=ez(u);C([lp(.5,.35,v),2.45,lp(7.2,6.8,v)],[.25,1.5,-.3],41);Be(t,0,1,0);const b=l>wt(3,'big')-T0(3)-.1;ph(t,b?{R:[-2.6,.5+.2*Math.sin(l*18),-.1],hop:Math.abs(Math.sin(l*12))*.08}:{});gr({x:.62,z:-.6,ry:-.05,t,k:4,ks:.95,L:[-.4,.75,-1.6],R:[-.4,.75,-1.6],hx:-.05,f:{e:'happy',m:'grin',by:.5}});he({x:1.8,z:-1.2,ry:-.5,t,L:[-1.3,-.2,-1.9],R:[-1.3,-.2,-1.9],hy:-.2,f:b?{e:'wide',m:'shout',br:1,gx:-.5}:{e:'wide',m:'flat',br:.6,gx:-.5}});trail([[3.4,.05,2.0],[2.9,.05,.6],[2.3,.05,-.2]],t)});
/* 3.5 : il plonge devant l'appareil */
const JP=.62;
shot(3.5,T0(3.5),T0(4),(l,u,t)=>{chc(LF);C([.25,2.0,6.0],[0,1.55,0],41);Be(t,0,1,0);const s=l<JP?l*.92/JP*.62:l<JP+.5?.57+(l-JP)*.12:.63+(l-JP-.5)*1.0,q=cl(s),x=lp(3.0,-2.6,q),y=1.0+Math.sin(q*Math.PI)*.75;gr({x:.3,z:-.7,t,k:4,ks:.95,L:[-.4,.75,-1.6],R:[-.4,.75,-1.6],f:{e:'happy',m:'grin',by:.5}});
 poseC(Hr,V(x,y,.75),0,0,1.35+.1*Math.sin(q*5),{t,L:[-2.6,.5,-.1],R:[-2.7,.4,-.2],hz:-.5,hx:-.1,f:{e:'wide',m:'shout',br:.7,by:.7}});idx.visible=false;run(t);const f=foot(Hr,0);paper.path([V(4.2,.05,1.6),V(lp(4,2.2,q),.1,.9),V((f.x+3)/2,y*.75,.7),f],{t});FLS=l>JP?Math.max(0,1-(l-JP)/.22):0;if(s>.9)puff(V(-2,0,.7),l-1.2,{r:.8})});
function run(t,w=22,a=.7){const s=Math.sin(t*w);Hr.legs[0].rotation.x=s*a;Hr.legs[1].rotation.x=-s*a}
/* 4 : un peu d'eau */
const WR=wt(4,'water')-T0(4),RI=wt(4,'rinse')-T0(4);
shot(4,T0(4),T0(4.5),(l,u,t)=>{C([-.35+u*.2,2.05,4.9-u*.3],[.05,1.6,-.4],40);Be(t,0,1,0);const g=ez((l-WR+.1)/.3),d=ez((l-RI+.1)/.3);gr({x:.55,z:-.5,ry:-.45,t,k:4,ks:.95,L:[-.3,.15,-.6],R:mixA(mixA([-.3,.15,-.6],[-1.2,-.2,-.5],g),[-1.55,-.05,-1.55],d),hx:-.28*d,f:{e:d>.5?'closed':'happy',m:'grin',by:.4}});he({x:-.75,z:-.25,ry:.5,t,L:g<.9?[-1.35,-.05,-.25]:[-1.2,-.1,-1.6],R:g<.9?[-.3,.1,-.6]:[-1.2,-.1,-1.6],lean:.08,hy:.1,f:g<.9?{e:'open',m:'grin',br:.8,gx:.5}:{e:'wide',m:'grin',br:.5,by:.5,gx:.5}});if(g<.9)at(wat,Hr,1,.05,-.1,.05,0,0,1.2);else at(wat,Gm,0,.03,-.05+d*.05,.1,-.5*d,.9*d,1.2);wat.w.visible=d<.95;trail([[-3.4,.05,2.0],[-2.8,.05,.8],[-2.2,.05,1.1],[-1.5,.05,.7]],t)});
/* 4.5 : on n'arrose pas une plante */
const GP=wt(4.5,'water')-T0(4.5),BIG={k:20,ks:1.3};
shot(4.5,T0(4.5),T0(5),(l,u,t)=>{chc(LF);const G=l-GP,q=cl(G/.95),sh=G>0&&G<1?Math.sin(G*62)*.045:0;C([-.2+sh,2.1+sh,lp(4.4,5.9,ez(G/.9))],[.0,1.72,-.4],41);Be(t,0,1,0);const k=G<0?4:4+16*ez(q),s=G<0?.95+.05*Math.sin(l*40):lp(.95,1.3,ez(q))+.12*Math.sin(G*20)*(1-q);gr({x:.5,z:-.5,ry:-.2,t,nb:1,k,ks:s,w:.06,rz:.03*Math.sin(G*30)*(G>0&&q<1?1:0),L:q>.8?[-1.5,.15,-.55]:[-.3,.4,-.9],R:[-.3,.4,-.9],f:{e:'happy',m:'grin',by:.6}});const p=eo((G-.15)/.5);he({x:-.75-.35*Math.max(0,p),z:-.15+.5*Math.max(0,p),y:Math.sin(cl((G-.15)/.45)*Math.PI)*.3,rz:.35*Math.sin(cl((G-.15)/.6)*Math.PI),ry:.3,t,L:G>.1?[-2.8,.45,0]:[-1.2,-.1,-1.6],R:G>.1?[-2.8,.45,0]:[-1.2,-.1,-1.6],hy:.35,f:G>.05?{e:'wide',m:G<.9?'shout':'wavy',br:.9,by:.7,gx:.6}:{e:'wide',m:'flat',br:.6,gx:.5}});if(G>.1){burst(V(.4,1.7,.2),G-.1,{n:22,w:2,up:3,s:1.1});if(q<1)burst(V(.4,1.7,.2),G-.5,{n:16,k0:22,w:2,up:3,s:1.1})}trail([[-3.4,.05,2.0],[-2.8,.05,.9],[-2.2,.05,1.2]],t)});
/* 5 : la musique, la mariée au bout de l'allée */
const TU=wt(5,'everyone')-T0(5)-.05;const bri=(t,z,o={})=>{Br.pose({x:0,z,ry:ry0,t,walk:t*6,wa:.35,L:[-.65,-.25,-.75],R:[-.65,-.25,-.75],f:{e:'happy',m:'smile'},...o});if(!o.nb0){const h=mid(Br);bqt.visible=true;bqt.position.set(h.x,h.y+.0,h.z-.12);bqt.rotation.set(0,0,0);bqt.scale.setScalar(1.25)}};
const TP=[[-5.6,.05,3.0],[-4.0,.05,1.8],[-3.2,.05,.7],[-2.0,.05,1.2]];
shot(5,T0(5),T0(6),(l,u,t)=>{const v=ez(u);C([lp(-.55,-.3,v),lp(3.5,3.3,v),lp(-6.8,-6.0,v)],[0,1.4,4.5],43);Be(t,0,1,3,{arch:0});const k=cl((l-TU)/.9);gu(t,k*1.3);bri(t,17-l*1.2,{s:1.05});vl(0);gr({x:1.2,z:-.4,ry:lp(ry0+.6,0,ez((l-TU)/.4)),t,...BIG,L:[-.3,.2,-.6],R:l>TU+.4?[-2.7,.4+.2*Math.sin(l*12),-.1]:[-.3,.2,-.6],f:{e:'happy',m:'grin'}});he({x:-.95,z:-.8,ry:ry0+.05,t,hy:l<TU?0:.1*Math.sin(l*9),L:l>TU?[-2.4,-.3,-1.4]:[-.3,.2,-.5],R:l>TU?[-2.4,-.3,-1.4]:[-.3,.2,-.5],f:l<TU?{e:'wide',m:'flat',br:.5,gx:.6}:{e:'wide',m:'teeth',br:1}});trail(TP.map(([x,y,z])=>[x,y,z+.4]),t)});
/* 6 : se taire ? */
shot(6,T0(6),T0(6.5),(l,u,t)=>{const v=ez(u);C([-.55+v*.1,2.1,lp(5.0,4.5,v)],[-.02,1.68,-.3],40);Be(t,0,1,0);const w=Math.sin(l*10);gr({x:.8,z:-.7,ry:-.05,t,...BIG,L:[-2.7,.3+.25*w,-.1],R:[-.3,.2,-.6],hz:.04*w,f:{e:'happy',m:'grin',by:.5}});he({x:-.68,z:.35,ry:.15,t,L:[-.4,.1,-.7],R:[-1.35,-.05,-2.05],hy:.3*Math.sin(l*2.6),hx:.06,f:{e:'open',m:'wavy',br:1,gx:Math.sin(l*2.6),gy:.1}});sweatOn(Hr,t);trail([[-3.2,.05,1.6],[-1.9,.05,1.2]],t)});
/* 6.5 : ou le dire devant tout le monde ? */
shot(6.5,T0(6.5),T0(7),(l,u,t)=>{const v=ez(u);C([lp(.5,.3,v),2.5,lp(-5.6,-5.1,v)],[.12,1.65,2],41);Be(t,0,1,2,{arch:0});gu(t,0,{st:1,p:(i)=>({hy:.1*Math.sin(t+i),f:blink(t+i*.4,{e:'open',m:i%3?'smile':'grin'})})});bri(t,12.5-l*.9);vl(0);he({x:-.28,z:-1.0,ry:ry0-.0,t,br:.05*Math.sin(l*7),L:[-.3,.15,-.6],R:[-.3,.15,-.6],hy:l<.7?-.55:.05,hx:l>1.5?.15:0,f:l<.7?{e:'wide',m:'wavy',br:1,gx:-.7}:l>1.55?{e:'closed',m:'flat',br:-.6}:{e:'wide',m:'wavy',br:1}});sweatOn(Hr,t);trail(TP,t)});
/* 7 : il arrête le mariage */
const ST1=wt(7,'stopped')-T0(7)-.1;
shot(7,T0(7),T0(7.5),(l,u,t)=>{const q=cl((l-.12)/(ST1-.12+.12)),j=Math.sin(q*Math.PI),im=l-ST1-.12,sh=im>0?Math.sin(im*60)*.07*Math.exp(-im*7):0;C([-.35+sh,2.3+sh,8.3],[.05,1.45,.5],42);Be(t,0,1,1);gu(t,0,{st:1,z0:4,z1:5,p:im>0?(i)=>({L:[-2.3,.6,-.5],R:[-2.3,.6,-.5],hop:.15*Math.exp(-im*4)}):0});gr({x:.95,z:-.7,ry:-.1,t,...BIG,L:[-.3,.2,-.6],R:[-.3,.2,-.6],hy:-.3*cl(im*4),f:{e:im>0?'wide':'happy',m:'grin'}});he({x:lp(-.8,-.2,q),z:lp(-.3,2.6,q),y:j*.9,t,walk:q>0&&q<1?t*20:null,L:mixA([-.3,.2,-.6],[-1.55,.95,-.05],bk(q)),R:mixA([-.3,.2,-.6],[-1.55,.95,-.05],bk(q)),lean:im>0?.12:0,f:{e:'wide',m:'shout',br:im>0?-.2:.6,by:.5}});if(im>0)puff(V(-.2,0,2.6),im,{r:1.4,n:22,s:.24,d:.7});trail([[-3.4,.05,.9],[-2.4,.05,1.5],[-1.4,.05,.6]],t)});
/* 7.5 : DUDE, YOUR TEETH */
const DU=wt(7.5,'dude')-T0(7.5)-.05,TE=wt(7.5,'teeth')-T0(7.5)+.42;
shot(7.5,T0(7.5),T0(7.5)+TE,(l,u,t)=>{const im=l-DU,k=im>0?eo(im/.12):0,sh=im>0?Math.sin(im*70)*.05*Math.exp(-im*2.2):0;C([-.35+sh,2.05+sh,lp(5.9,5.0,k)],[0+sh,1.66,0],lp(38,41,k));Be(t,0,1,0);gr({x:.9,z:-.6,ry:-.35,rx:-.1*k,t,nb:1,...BIG,w:im>0?.16:.05,L:im>0?[-1.2,1.0,-.6]:[-.3,.2,-.6],R:[-.3,.3,-.6],f:{e:'wide',m:'grin',br:.6,by:.6,gx:-.4}});he({x:-.85,z:.75,ry:.35,t,nb:1,pt:im>0,lean:.16*k,R:[-.4,.5,-1.2],L:im>0?[-1.5,.45,-.05]:[-.7,.5,-1.4],hx:-.15*k,hy:.1,f:im>0?{e:'closed',m:'shout',br:.5,bl:.8}:{e:'closed',m:'flat',br:-.4}});trail([[-3.4,.05,1.4],[-2.2,.05,1.2]],t)});
/* 7.8 : silence, tout le monde est figé */
shot(7.8,T0(7.5)+TE,T0(8),(l,u,t)=>{C([2.2,2.9,-.7-u*.15],[2.75,1.5,6],42);Be(t,0,1,3,{arch:0});gu(7,0,{st:1,p:(i)=>({t:7,hy:0,hz:(i%3-1)*.12,L:i%2?[-2.2,-.25,-1.5]:[-.3,.2,-.4],R:i%3?[-2.2,-.25,-1.5]:[-1.6,.5,-.8],f:{e:'wide',m:i%4?'o':'teeth',br:.5,by:.8}})});});
/* 8 : il arrache tout */
const OU=wt(8,'out')-T0(8)+.05;chc(LF);
shot(8,T0(8),T0(8.5),(l,u,t)=>{chc(LF);const im=l-OU,q=cl(l/OU),sh=im>0?Math.sin(im*55)*.07*Math.exp(-im*7):q*Math.sin(l*50)*.015;C([-.2+sh,2.15+sh,5.6],[0,1.7,-.2],41);Be(t,0,1,0);if(im<0){gr({x:.45,z:-.4,ry:-.15,rx:-.12*q,t,nb:1,...BIG,w:.05+.1*q,L:[-1.75,-.3,-.5+.12*Math.sin(l*40)],R:[-1.75,-.3,-.5+.12*Math.sin(l*40)],hx:.1+.12*Math.sin(l*25),f:{e:'closed',m:'teeth',br:-.8}})}else{const r=eo(im/.3);gr({x:.45+.1*r,z:-.4-.3*r,y:Math.sin(cl(im/.3)*Math.PI)*.25,rx:-.25*Math.sin(cl(im/.4)*Math.PI),t,nb:1,k:0,L:[-2.7,.35,-.1],R:[-2.7,.35,-.1],f:{e:'wide',m:'grin',by:.7,br:.4}});const h=mid(Gm);loose.visible=true;loose.set(20,1.45,t,.12);loose.position.set(h.x,h.y+.1,h.z+.1);loose.rotation.set(-1.1,0,.2);loose.scale.setScalar(1);burst(V(.45,2.9,-.2),im,{n:30,w:2.4,up:3.4,s:1.15})}
 he({x:-.88,z:.1,ry:.4,t,L:im>0?[-2.8,.4,0]:[-1.2,-.1,-1.7],R:im>0?[-2.8,.4,0]:[-1.2,-.1,-1.7],hop:im>0?Math.sin(cl(im/.35)*Math.PI)*.2:0,f:im>0?{e:'wide',m:'open',by:.8,br:.3}:{e:'wide',m:'teeth',br:.9,gx:.5}});trail([[-3.4,.05,1.8],[-2.4,.05,1.2]],t)});
/* 8.5 : il me serre dans ses bras */
const looseDown=()=>{loose.visible=true;loose.set(20,1.3,0,0);loose.position.set(1.9,.35,-.6);loose.rotation.set(-.5,0,-.6);loose.scale.setScalar(1)};
shot(8.5,T0(8.5),T0(8.7),(l,u,t)=>{C([.1,2.1,4.6-u*.2],[0,1.55,-.2],39);Be(t,0,1,0);const q=eo(l/.28),b=Math.exp(-Math.max(0,l-.25)*5)*Math.sin(l*26)*.05;looseDown();gr({x:lp(1.5,.34,q),z:-.15,ry:-1.05,rz:b,t,k:0,L:[-1.45,-.35,-.75],R:[-1.5,-.1,-.7],hz:.12,lean:.1,f:{e:'closed',m:'smile',br:.4}});he({x:-.36-.1*Math.exp(-l*6),z:.05,ry:.55,rz:-b*1.5,y:.08*q,t,L:q>.9?[-1.2,.1,-.9]:[-.9,.8,-.5],R:q>.9?[-.5,.35,-.6]:[-.9,.8,-.5],hz:-.1,f:l<.35?{e:'wide',m:'o',by:.8}:{e:'happy',m:'open',br:.4}});trail([[-3.0,.05,1.4],[-1.8,.05,.8]],t)});
/* 8.7 : personne d'autre ne me l'a dit */
shot(8.7,T0(8.7),T0(9),(l,u,t)=>{const v=ez(u);C([-.35+v*.15,2.05,lp(4.4,4.0,v)],[.05,1.68,-.2],39);Be(t,0,1,0);looseDown();gr({x:.52,z:-.2,ry:-.6,t,k:0,L:[-.6,.35,-1.2],R:[-1.35,-.05,-.35],hz:.05*Math.sin(l*5),f:{e:'open',m:l<1.4?(t%.26<.14?'open':'smile'):'smile',br:.7,wet:1,gx:-.3}});he({x:-.55,z:.0,ry:.4,t,L:[-.4,.1,-.8],R:[-2.4,.35,-1.9],hx:.1,hy:.15,f:{e:'happy',m:'grin',bl:.75,br:.4}})});
/* 9 : maintenant, regarde ta chaussure */
const SHO=wt(9,'shoe')-T0(9);
shot(9,T0(9),T0(9.4),(l,u,t)=>{C([-.1,2.0,3.9-u*.35],[-.02,1.72,-.1],38);Be(t,0,1,0);const q=ez(l/.4),d=ez((l-SHO-.1)/.25);gr({x:lp(.6,.42,q),z:.0,ry:-.75,lean:.1*q,t,k:0,L:[-.3,.15,-.6],R:mixA([-.4,.1,-.6],[-1.75,-.15,-1.25],q),hz:.16*q,f:{e:'half',m:t%.22<.12?'o':'flat',br:.4,gx:-.6}});he({x:-.45,z:.1,ry:.12,t,L:[-.3,.1,-.5],R:[-.3,.1,-.5],hz:-.06,hx:.42*d,f:d>.3?{e:'wide',m:'flat',br:.5,gy:.9}:{e:'open',m:'smile',gx:.6}})});
/* 9.4 : la chaussure, puis tout le jardin */
const RV=.62,BIGT=[[3.2,.05,14.5],[1.6,.05,12.6],[-.4,.05,12],[-2.2,2.75,10.4],[-4.4,2.8,9.2],[-6.2,.05,7.6],[-4.6,2.8,6.2],[-2.4,2.75,5.6],[-.6,.05,5.2],[.8,.05,6.8],[2.4,2.75,7.6],[4.6,2.8,6.6],[6.3,.05,4.6],[5.0,.05,2.2],[2.6,.05,2.6],[.9,.05,1.7],[-1.2,.05,2.3],[-3.2,.05,1.6],[-2.6,.05,.1],[-1.2,.05,.4]];
shot(9.4,T0(9.4),T0(9.7),(l,u,t)=>{Be(t,0,1,2,{arch:0});if(l<RV){C([-1.7+l*.3,1.25,-3.5],[-.25,.4,-.7],38);he({x:-.1,z:-.7,ry:.35,t,f:SHOCK});trail(BIGT,t);gu(t,0,{st:1});return}
 const v=ez((l-RV)/1.1);C([lp(-.6,-1.1,v),lp(5.0,7.4,v),lp(-7.0,-9.0,v)],[0,.9,lp(1.8,3.2,v)],43);gu(t,0,{st:1,p:(i,x)=>({hx:.25,R:i%3?[-1.5,.2,-.1]:[-1.6,-.2,-1.3],f:i%2?LAUGH:SHOCK})});bri(t,9,{walk:null,f:SHOCK});vl(0);gr({x:.95,z:-.7,ry:ry0+.25,t,k:0,R:[-1.0,-.1,-1.6],L:[-.2,.1,-.3],f:{e:'half',m:'grin',br:.6}});he({x:-.3,z:-.9,ry:ry0+.35,t,L:[-2.5,-.3,-1.4],R:[-2.5,-.3,-1.4],hx:.2,f:{e:'wide',m:'shout',br:.9,gy:.6}});Hr.legs[0].rotation.x=.55;trail(BIGT,t,0,.3)});
/* 9.7 : et toi, tu l'as vu ? */
const YO=wt(9.7,'you')-T0(9.7)-.08;
shot(9.7,T0(9.7),T0(10),(l,u,t)=>{const k=bk((l-YO)/.25);C([.12,2.0,4.6],[.02,1.72,0],40);Be(t,0,1,0);gr({x:.75,z:-.7,ry:-.15,t,k:0,L:[-.7,.5,-1.7],R:[-.7,.5,-1.7],hz:.1,f:{e:'half',m:'grin',br:.5,by:.5}});he({x:lp(-.5,-.3,k),z:lp(-.1,1.15,k),ry:.05,t,nb:1,pt:l>YO,lean:.1*k,R:[-.2,.25,-.7],L:mixA([-.3,.1,-.5],[-1.25-.12*Math.sin(l*14),-.05,-.14],k),hx:l<YO?.35:-.04,hz:.06*Math.sin(l*6),f:l<YO?{e:'wide',m:'flat',br:.3,gy:.8}:{e:'wide',m:l<1.2?talk(l):'flat',br:-.7,by:.3}});trail([[-3,.05,.4],[-1.8,.05,-.2],[-1.0,.05,.3]],t)});
/* 10 : à envoyer */
shot(10,T0(10),T0(11),(l,u,t)=>{const v=ez(u);C([.35-v*.4,2.1,5.3-v*.3],[0,1.55,-.2],40);Be(t,0,1,0);const s=Math.sin(l*6);gr({x:.5,z:-.2,ry:-.12,rz:.03*s,t,k:0,R:[.4,1.2,-.1],L:[-.75,.35,-1.1],hz:.08,f:{e:'happy',m:'grin'}});const h=hold(Gm,1);loose.visible=true;loose.set(20,.62,t,.06);loose.position.set(h.x,h.y+.05,h.z+.1);loose.rotation.set(-.5,0,-.2);loose.scale.setScalar(1);he({x:-.55,z:-.1,ry:.12,rz:.03*s,t,L:[.4,1.2,-.1],R:[-1.2,.1,-1.3],hz:-.08,f:{e:'happy',m:'open',by:.4}});const g=hold(Hr,0),f=foot(Hr,0);paper.path([V(g.x+.12,g.y-.75,g.z+.25),V(g.x+.05,g.y+.1,g.z+.12),V(g.x-.15,g.y-.1,g.z+.02),V(g.x-.45,.5,g.z-.1),V(-1.3,.06,.3),V(-1.1,.05,-.3),f],{t,w:.15})});
/* 11 : la mariée lève son voile et sourit */
const LI=wt(11,'lifted')-T0(11),SM=wt(11,'smiled')-T0(11)+.05;
shot(11,T0(11),T0(12),(l,u,t)=>{const G=l-SM-.12,v=ez(u);C([.1,2.05,lp(-2.6,-1.75,v)],[0,lp(1.62,1.75,v),2.2],38);Be(t,0,1,2.5,{arch:0});gu(t,0,{st:1,z0:4});const q=ez((l-LI)/.5),r=l<LI-.3?0:ez((l-LI+.3)/.25),dn=ez((l-LI-.75)/.3);vl(q,{k:G>0?cl(G/.18):0,ks:1.05+(G>0?.45*Math.exp(-G*5)*Math.cos(G*18):0),t,w:.05});bri(t,2.3,{walk:null,nb0:r>0&&dn<1,L:mixA(mixA([-.65,-.25,-.75],[-1.7-.95*q,.15,-1.0+.6*q],r),[-.65,-.25,-.75],dn),R:mixA(mixA([-.65,-.25,-.75],[-1.7-.95*q,.15,-1.0+.6*q],r),[-.65,-.25,-.75],dn),hz:.05*Math.sin(l*3),f:l<SM?{e:'open',m:'smile',bl:.6}:{e:'happy',m:'grin',bl:.7,by:.5}});if(G>0&&G<.6)burst(V(.05,1.85,1.8),G,{n:8,w:.8,up:1.4,s:.5,z:-1})});
/* 12 : tu lui dirais, à elle ? Coupe */
const EN=TM.dur,HE=wt(12,'her')-T0(12)-.05;
shot(12,T0(12),EN+1,(l,u,t)=>{const D=EN-T0(12),v=ez(l/D),q1=ez((l-.05)/.35),q2=ez((l-.2)/.35),G=l-HE,g=Math.max(0,G);C([0,2.45,lp(-6.4,-5.9,v)],[0,1.6,1],40);Be(t,0,1,1,{arch:0});gu(t,0,{st:1,z0:4});vl(1,{k:G>0?1+2*cl(g/.5):1,ks:1.05+g*.75,t,w:.05+g*.1});bri(t,1.3,{walk:null,y:.2,s:1.1,f:{e:'happy',m:'grin',bl:.7,by:.5},hz:.06*Math.sin(l*5)});
 he({x:1.12,z:-.5,ry:ry0*q1+.1*q1,t,nb:1,L:[-.3,.1,-.4],R:mixA([-.3,.1,-.4],[-2.35,-.3,-1.45],q1),f:{e:'wide',m:G>0?'teeth':talk(l),br:1,by:.5}});gr({x:-1.12,z:-.5,ry:-ry0*q2-.1*q2,t,nb:1,k:0,L:mixA([-.3,.1,-.4],[-2.35,-.3,-1.45],q2),R:[-.3,.1,-.4],f:{e:'wide',m:G>0?'wavy':'flat',br:.9,by:.6}});trail([[3.6,.05,1.4],[2.6,.05,.6],[1.8,.05,-.6]],t)});
/* frame */
const o=document.getElementById('o'),O=o.getContext('2d'),sm=document.createElement('canvas');sm.width=135;sm.height=240;const sx=sm.getContext('2d');
const vig=O.createRadialGradient(W/2,H*.47,H*.3,W/2,H*.5,H*.66);vig.addColorStop(0,'rgba(20,8,35,0)');vig.addColorStop(1,'rgba(20,8,35,.2)');
const keep=new Set([hemi,sun,sun.target,fill,fill.target,pt,pt2]);
const dtx=(s,x,y,z,f,lw=34)=>{O.save();O.translate(x,y);O.font=`${z}px LG`;O.textAlign='center';O.lineJoin='round';O.lineWidth=lw;O.strokeStyle='#15110d';O.strokeText(s,0,0);O.fillStyle=f;O.fillText(s,0,0);O.restore()};
const CY={};
window.frame=t=>{drops(t<ST[1.5]);const s=SH.find(s=>t>=s.a&&t<s.b)||SH[SH.length-1];const l=t-s.a,u=cl(l/(s.b-s.a));sc.children.forEach(c=>{if(!keep.has(c))c.visible=false});LAB=null;LABS=[];FLS=0;s.f(l,u,t);
 O.globalCompositeOperation='source-over';O.globalAlpha=1;
 ren.render(sc,cam);O.drawImage(ren.domElement,0,0,W,H);
 sx.filter=night?'brightness(.75) contrast(2) blur(3px)':'brightness(.62) contrast(2) blur(3px)';sx.drawImage(o,0,0,135,240);O.globalCompositeOperation='screen';O.globalAlpha=night?.22:.1;O.imageSmoothingQuality='high';O.drawImage(sm,0,0,W,H);O.globalAlpha=1;O.globalCompositeOperation='source-over';
 O.fillStyle=vig;O.fillRect(0,0,W,H);
 if(FLS>0){O.globalAlpha=FLS*.92;O.fillStyle='#ffffff';O.fillRect(0,0,W,H);O.globalAlpha=1}
 if(LAB&&LAB[1]>0){O.save();const q=bk(LAB[1]);O.translate(W/2,360);O.scale(q,q);dtx(LAB[0],0,0,104,'#fff',30);O.restore()}
 LABS.forEach(q=>{const v=q.v.clone().project(cam),z=q.sz||120;O.font=`${z}px LG`;const hw=O.measureText(q.txt).width/2+30,x=cl((v.x+1)/2*W,hw,W-hw),y=cl((1-v.y)/2*H,z+110,H-500);O.save();O.translate(x,y);const s=bk(q.p);O.scale(s,s);O.rotate(-.05);dtx(q.txt,0,0,z,q.col||'#7dff5a',z*.28);O.restore()});
 const w=WD.find(w=>t>=w.a&&t<w.b);if(w){const q=.8+.2*bk(sg(t,w.a,w.a+.1));O.save();O.translate(W/2,(CY[s.id]||1600));O.scale(q,q);dtx(w.w.replace(/[.,!?]+$/,''),0,0,104,'#ffff2e',40);O.restore()}
};
window.SH=SH.map(({id,a,b})=>({id,a,b}));window.DUR=TM.dur;frame(.1);window.ready=true;
