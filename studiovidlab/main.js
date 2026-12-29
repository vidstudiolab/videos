import * as T from 'three';import * as L from './lib.js';import * as K from './city.js';import * as M from './museum.js';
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
const hall=M.makeHall();sc.add(hall);const PX=600,plaza=M.makePlaza();plaza.position.x=PX;sc.add(plaza);
const lus=[2.2,8.5].map(z=>{const g=M.lustre();g.position.set(-1.3,M.H,z);sc.add(g);return g});
const VZ=-3.6,ped=new T.Group();{mk(ped,1.3,.16,1.3,'#7a4530',0,.08,0,.03);mk(ped,1.05,1.0,1.05,'#fff3dc',0,.62,0,.03);mk(ped,1.25,.14,1.25,'#e9b13a',0,1.17,0,.03);const q=sign("THE QUEEN'S VASE",.88,.2,'#e9b13a','#5a2a14',{e:.1});q.position.set(0,.93,.53);ped.add(q)}sc.add(ped);const PT=1.24;
const vase=M.makeVase();sc.add(vase);
const pics=M.WALL.map(([k,x,y,w,h,f])=>{const g=M.painting(k,w,h,f);g.home=[x,y,M.ZB+.12];g.h=h;sc.add(g);return g});
const newPic=M.painting('banana',1.75,2.1,'#d8342e');sc.add(newPic);
const wsign=new T.Group();{mk(wsign,2.15,1.45,.1,'#e8342e',0,0,0,.05);const q=sign('YOU BREAK IT,',1.95,.5,'#fff8ea','#26304a',{e:.2}),q2=sign("YOU'RE FIRED!",1.95,.62,'#fff8ea','#e0322e',{e:.2});mk(wsign,1.98,1.28,.12,'#fff8ea',0,0,0,.02);q.position.set(0,.32,.066);q2.position.set(0,-.27,.066);wsign.add(q,q2)}sc.add(wsign);
const SGN=[3.02,5.9,M.ZB+.1];
const rug=new T.Group();{mk(rug,2.0,.05,1,'#6a3fa8',0,.028,.5,.02);mk(rug,1.72,.056,1,'#f2b63d',0,.03,.5,.02);mk(rug,1.5,.062,1,'#8a5fd0',0,.031,.5,.02)}sc.add(rug);const roll=new T.Group();{const c=new T.Mesh(new T.CylinderGeometry(1,1,2,26),new T.MeshStandardMaterial({color:'#6a3fa8',roughness:.8}));c.rotation.z=Math.PI/2;c.castShadow=true;roll.add(c);for(const e of[-1,1]){const d=new T.Mesh(new T.CylinderGeometry(.7,.7,.02,26),new T.MeshStandardMaterial({color:'#f2b63d'}));d.rotation.z=Math.PI/2;d.position.x=e*1.0;roll.add(d)}}sc.add(roll);
seed(5);const clouds=[];for(let i=0;i<14;i++){const b=new B();for(let k=0;k<5;k++)b.box(rr(-4,4),rr(-.6,.8),rr(-1.5,1.5),rr(3.5,6),rr(1.3,2.2),rr(2.5,4),'#ffffff',{r:.55});const o=b.build(false);o.traverse(m=>{if(m.isMesh){m.material=new T.MeshStandardMaterial({color:0xffffff,roughness:1,emissive:0xffffff,emissiveIntensity:.3,fog:false});m.receiveShadow=false}});o.position.set(rr(-46,46),rr(25,42),i%3?rr(-85,-50):rr(50,75));o.userData.x=o.position.x;sc.add(o);clouds.push(o)}
const birds=[...Array(6)].map((_,i)=>{const g=new T.Group();mk(g,.16,.14,.4,'#ffffff',0,0,0,.05);g.w=[-1,1].map(s=>{const w=Gp(g,s*.07,.03,0);mk(w,.5,.04,.2,'#f1f4f8',s*.25,0,0,.02);return w});sc.add(g);return g});
const duM=[.75,.5].map(o=>new T.MeshStandardMaterial({color:'#f2dfc2',transparent:true,opacity:o,roughness:1,depthWrite:false})),dust=[...Array(44)].map((_,i)=>{const m=new T.Mesh(new T.SphereGeometry(1,12,9),duM[i%2]);m.userData=[rr(-12,12),rr(0,1),rr(.5,1.1),rr(-.8,.8)];sc.add(m);return m});
const swM=new T.MeshStandardMaterial({color:'#6fd0ff',roughness:.2,emissive:'#6fd0ff',emissiveIntensity:.3}),sweat=[...Array(6)].map(()=>{const m=new T.Mesh(new T.SphereGeometry(.055,10,8),swM);m.scale.y=1.4;sc.add(m);return m});
/* cracks */
const F1=.004,cFloor=M.crack(sc,[[.12,1.08,VZ+.54],[.05,0,VZ+.54]],[[0,0,1]],.1,{j:.09,bl:.35,seed:3});
const cF2=M.crack(sc,[[.05,F1,VZ+.66],[.55,F1,-1.9],[1.75,F1,-.9],[2.25,F1,-2.2],[2.45,F1,M.ZB+.2]],[[0,1,0],[0,1,0],[0,1,0],[0,1,0]],.17,{seed:12,bl:.7});
const cWall=M.crack(sc,[[2.45,0,M.ZB+.135],[2.55,1.2,M.ZB+.17],[2.3,3.1,M.ZB+.03],[2.6,5.2,M.ZB+.03],[2.35,7.9,M.ZB+.03],[2.4,M.H-.44,M.ZB+.33]],[[0,0,1],[0,0,1],[0,0,1],[0,0,1],[0,0,1]],.17,{seed:24,bl:.75});
const cCeil=M.crack(sc,[[2.4,M.H-.15,M.ZB+.4],[1.4,M.H-.15,-2.5],[.2,M.H-.15,1],[.7,M.H-.15,6],[0,M.H-.15,14]],[[0,-1,0],[0,-1,0],[0,-1,0],[0,-1,0]],.24,{seed:31,bl:1.5});
const cBoss=M.crack(sc,[[1.75,F1,-.9],[.9,F1,.4],[.55,F1,1.75],[.62,F1,2.5]],[[0,1,0],[0,1,0],[0,1,0]],.17,{seed:45,bl:.6});
const cOutW=M.crack(plaza,[[.4,11,.06],[-.6,9.95,.1]],[[0,0,1]],.3,{seed:5});
const cOutS=M.crack(plaza,[[0,.02,3.9],[.9,.02,8],[-.8,.02,13],[.7,.02,18],[.2,.02,23],[1.2,.02,31]],[[0,1,0],[0,1,0],[0,1,0],[0,1,0],[0,1,0]],.42,{seed:61,st:.6,j:.42,bl:2.4});
const cOutF=M.crack(plaza,[[-2.0,8.9,1.97],[-1.75,10,2.1]],[[0,0,1]],.2,{seed:9});
const cFac=M.crack(plaza,[[2.0,.9,.36],[2.9,5,.32],[2.2,8.9,.32]],[[0,0,1],[0,0,1]],.3,{seed:15,st:.45,j:.25});
const OZ=M.ZB+.04,cOld=[[[-1.0,1.25],[-1.4,3.0],[-.7,4.6],[-1.6,6.4],[-1.2,8.0]],[[-1.4,3.0],[-3.0,3.1],[-4.4,2.4],[-6.4,2.9]],[[-.7,4.6],[-2.6,5.1],[-4.0,4.6],[-6.5,5.2]],[[-1.6,6.4],[-3.4,6.9],[-5.6,7.4]],[[-.7,4.6],[.5,4.9],[1.6,4.6]],[[-1.4,3.0],[.2,2.6],[1.7,3.0]],[[-1.6,6.4],[-.2,6.8],[1.6,7.2]]].map((w,i)=>M.crack(sc,w.map(([x,y])=>[x,y,OZ]),w.slice(1).map(()=>[0,0,1]),i?.3:.42,{seed:70+i*3,j:.24,bl:1.25,br:.6}));
const cLoc=[[[-1.0,1.3],[-1.35,2.3],[-.8,3.1],[-1.05,3.8]],[[-1.2,2.6],[-.6,2.7],[-.15,3.2]],[[-1.1,2.8],[-1.6,2.7],[-1.88,3.2]]].map((w,i)=>M.crack(sc,w.map(([x,y])=>[x,y,OZ]),w.slice(1).map(()=>[0,0,1]),i?.24:.38,{seed:50+i,j:.16,bl:.42,br:.6}));
const setHall=(o={})=>{cFloor.set(o.f??0);cF2.set(o.f2??0);cWall.set(o.w??0);cCeil.set(o.c??0);cBoss.set(o.b??0);cOld.forEach(c=>c.set(o.old??0));cLoc.forEach(c=>c.set(o.loc??0))};
const FULL={f:9,f2:99,w:99,c:99};
/* actors */
const nicO={skin:'#c98a5e',shirt:'#ff7a2a',jacket:1,inner:'#ffffff',trim:'#ffd23c',pants:'#26304a',shoe:'#ffffff',hair:'messy',hc:'#1f1a24',brow:'#1f1a24'};
const bosO={skin:'#f3cba8',shirt:'#8a2f6a',jacket:1,inner:'#fff2d8',trim:'#5f1f4a',pants:'#5f1f4a',shoe:'#26304a',hair:'bun',hc:'#d9d6de',brow:'#8f8a98',glasses:1};
const Ni=makeChar(nicO),Bo=makeChar(bosO);sc.add(Ni.root,Bo.root);
const bdg=(t,bg,fg)=>{const g=new T.Group();mk(g,.44,.3,.03,'#ffffff',0,0,0,.02);const q=sign(t,.4,.25,bg,fg,{e:.25});q.position.z=.017;g.add(q);return g};
const nb=bdg('DAY 1','#ffe14a','#1c2430');nb.scale.setScalar(1.05);nb.position.set(-.22,.42,.285);Ni.tor.add(nb);const bow=new T.Group();for(const s of[-1,1]){const m=mk(bow,.16,.15,.06,'#e0322e',s*.09,0,0,.03);m.rotation.z=s*.2}mk(bow,.07,.08,.08,'#a8201c',0,0,.01,.02);bow.position.set(0,.77,.3);Ni.tor.add(bow);
const oldB=bdg('DAY 1','#e8d6a0','#6a5030');sc.add(oldB);
const XO=[{hair:'long',hc:'#c9542a',shirt:'#4fc0b0',pants:'#5a4a8a',skin:'#f0c39c'},{hair:'cap',hat:'#3f74c9',hc:'#8a8a92',beard:'#e8e8ec',shirt:'#f2b63d',pants:'#4a4038',skin:'#d9a07a'},{hair:'afro',hc:'#241815',shirt:'#e8586a',pants:'#3f74c9',skin:'#6a3f28',glasses:1},{hair:'short',hc:'#d8a03a',shirt:'#7ac86a',stripe:'#ffffff',pants:'#6a4a35',skin:'#f5d3b3',pack:'#e8483e'},{hair:'tails',hc:'#3a2418',tie:'#ff7aa0',shirt:'#ffd43b',pants:'#4f7fc4',skin:'#d9a07a'},{hair:'beanie',hat:'#e8483e',hat2:'#b8342e',hc:'#3a2418',shirt:'#8fb8e0',pants:'#3a3550',skin:'#f0c39c',hood:'#6f9fd8'},{hair:'curly',hc:'#a8502a',shirt:'#b678e0',pants:'#26304a',skin:'#8a5536'},{hair:'bun',hc:'#5a3320',shirt:'#ff8a5a',pants:'#3c7f5a',skin:'#f5d3b3',scarf:'#ffd257'}];
const X=XO.map(o=>makeChar({shoe:'#3a4668',...o}));X.forEach(x=>sc.add(x.root));
/* props */
const mop=new T.Group();{mk(mop,.09,2.1,.09,'#c98048',0,.2,0,.04);mk(mop,.42,.14,.2,'#3f74c9',0,-.85,0,.04);for(let i=0;i<7;i++)mk(mop,.09,.42,.12,i%2?'#ffffff':'#d8e4ee',-.24+i*.08,-1.1,(i%3-1)*.06,.03).rotation.z=(i-3)*.12}sc.add(mop);
const bucket=new T.Group();{const c=new T.Mesh(new T.CylinderGeometry(.4,.3,.6,24),new T.MeshStandardMaterial({color:'#ffd23c',roughness:.45}));c.position.y=.3;c.castShadow=true;bucket.add(c);const w=new T.Mesh(new T.CylinderGeometry(.36,.36,.02,24),new T.MeshStandardMaterial({color:'#7fd0f0',roughness:.1}));w.position.y=.59;bucket.add(w)}sc.add(bucket);
const wet=new T.Group();for(const s of[-1,1]){const p=mk(wet,.62,1.0,.05,'#ffd23c',0,.5,s*.16,.03);p.rotation.x=-s*.3;if(s>0){const q=sign('WET!',.5,.3,'#ffd23c','#1c2430',{e:.2});q.position.set(0,.05,.03);p.add(q)}}sc.add(wet);
const wmat=new T.MeshStandardMaterial({color:'#8fdcff',roughness:.08,transparent:true,opacity:.75}),pud=new T.Mesh(new T.CircleGeometry(1,40),wmat);pud.rotation.x=-Math.PI/2;sc.add(pud);const drops=[...Array(26)].map((_,i)=>{const m=new T.Mesh(new T.SphereGeometry(.07+.05*(i%3),10,8),wmat);m.castShadow=true;sc.add(m);return m});
seed(19);const chM=['#2f9a94','#fff1d2','#f7e6c8','#e9a987'].map(c=>new T.MeshStandardMaterial({color:c,roughness:.8})),chips=[...Array(40)].map((_,i)=>{const m=new T.Mesh(new T.BoxGeometry(rr(.06,.17),rr(.05,.13),rr(.06,.15)),chM[i%4]);m.castShadow=true;m.userData=[rr(-1,1),rr(.3,1),rr(-1,1),rr(3,9)];sc.add(m);return m});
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
const nic=p=>Ni.pose({...p,f:blink(p.t+.6,p.f||{})}),bos=p=>Bo.pose({s:1.14,...p,f:blink(p.t,p.f||{})});
const hv=(c,i)=>hold(c,i);
let DROP=null;
function inside(t,n,tx,ty,tz,o={}){light(n,tx,ty,tz);hemi.intensity*=1.0;hall.visible=true;M.winM.color.set(n==='eve'?'#ffc48a':'#bfe4fb');put(ped,0,0,VZ);put(vase,0,PT,VZ,o.vr??0);vase.crack(o.vc??9);wsign.visible=true;wsign.scale.setScalar(.92);wsign.position.set(...SGN);wsign.rotation.set(0,0,o.sg??0);
 pics.forEach((g,i)=>{g.visible=true;g.position.set(...g.home);g.rotation.set(0,0,Math.sin(i*2.1)*.012)});lus.forEach((g,i)=>{g.visible=o.lus!==false;g.rotation.set(0,t*.05,Math.sin(t*2.2+i)*(o.sway??.01))});setHall(o.cr||{});pt.position.set(tx-1.5,5.5,tz+3);pt.intensity=n==='eve'?16:7;pt.distance=16}
/* visitors */
const vis=(t,L)=>L.forEach(([i,x,z,ry,p])=>X[i].pose({x,y:0,z,ry,t,L:[-.1,.06,-.3],R:[-.1,.06,-.3],tz:Math.sin(t*1.4+i)*.03,f:{e:'open',m:i%2?'smile':'flat'},...(p||{})}));
const look=(t,k)=>({R:[-1.3,-.1,-.9+Math.sin(t*2+k)*.1],hx:-.18});
const vaseIn=(c,o={})=>{const a=hv(c,0),b=hv(c,1),m=a.add(b).multiplyScalar(.5);vase.visible=true;vase.position.set(m.x+(o.x||0),m.y-(o.dy??.62),m.z+(o.z||0));vase.rotation.set(o.rx||0,o.ry||0,o.rz||0);vase.scale.setScalar(o.s||1)};

/* 1 : glissade, choc, vol plané */
const HIT=.3,LAND=.98,E1=T0(2);
const c1=1.32;
shot(1,0,c1,(l,u,t)=>{const im=l-LAND,sh=l>HIT?Math.sin((l-HIT)*60)*.06*Math.exp(-(l-HIT)*8)+(im>0?Math.sin(im*70)*.1*Math.exp(-im*9):0):0;C([.12+sh,2.3+sh,5.9-u*.25],[.12,1.75,-3.2],43);inside(t,'hall',0,1,-3,{vc:0});
 vis(t,[[4,-2.6,-4.6,2.6,l>.35?{ry:.5,f:SHOCK,L:[-.5,.2,-1.9],R:[-.5,.2,-1.9]}:look(t,1)],[1,3.4,-5.1,3.0,l>.4?{ry:-.4,f:SHOCK,L:[-.5,.2,-1.9],R:[-.5,.2,-1.9]}:look(t,2)]]);
 // piédestal qui bascule
 const k=l-HIT;ped.rotation.z=k>0?-.34*Math.sin(Math.min(1,k/.5)*Math.PI)*Math.exp(-k*1.2):0;ped.position.x=k>0?.12*Math.min(1,k/.15):0;
 const fl=Math.sin(l*36)*.5;let p,rz,rx=0,ry=Math.PI/2-.38;
 if(k<=0){const g=l/HIT;p=V(lp(-1.5,-.72,g),lp(1.12,1.05,g),VZ+.75);rx=lp(-.42,-.72,g)}
 else if(im<0){const g=cl(k/(LAND-HIT));p=V(lp(-.72,-.38,g),lp(1.05,.42,g*g)+Math.sin(g*Math.PI)*1.0,lp(VZ+.75,VZ+1.35,g));rx=lp(-.72,Math.PI/2,ez(g*1.25))}
 else{p=V(-.38+eo(im/.3)*.12,.42+Math.abs(Math.sin(cl(im/.2)*Math.PI))*.14,VZ+1.35);rx=Math.PI/2}
 const air=k>0&&im<0;
 poseC(Ni,p,rx,ry,0,{t,hx:im>0?-1.3:k>0?-.5-.6*cl(k/.6):.3,L:k<=0?[-2.3+fl,.9,-.2]:[lp(-2.2,-2.95,cl(k*3)),.1,-.08],R:k<=0?[-2.0-fl,1.1,-.2]:[lp(-2.0,-2.95,cl(k*3)),.1,-.08],f:k<=0?{e:'wide',m:'shout',br:.8}:im<0?{e:'wide',m:'shout',br:1}:{e:im<.1?'closed':'wide',m:'teeth',br:1}});
 Ni.legs[0].rotation.x=k<=0?-.9+fl*.4:air?fl*.9:.05;Ni.legs[1].rotation.x=k<=0?-.35-fl*.4:air?-fl*.9:-.08;
 // vase
 if(k<=0)vase.position.set(0,PT,VZ);else{const g=cl(k/(LAND-HIT)),e=im>0?eo(im/.3)*.12:0;vase.position.set(lp(0,1.36,g)+e,PT+.5*0+lp(0,-1.0,g)+Math.sin(g*Math.PI)*1.75,lp(VZ,VZ+2.05,g));const a=im>0?0:g*Math.PI*2;const v=V(0,.62,0).applyAxisAngle(V(0,0,1),-a);vase.position.add(V(-v.x,.62-v.y,0));vase.rotation.set(0,0,-a)}
 // serpillière et seau
 const m=cl(l/.9);mop.visible=true;mop.position.set(lp(-1.0,-1.5,m),1.9+Math.sin(m*Math.PI)*1.6-m*1.2,VZ+1.2);mop.rotation.set(0,0,.8+l*7);
 put(bucket,lp(-1.35,-1.55,eo(l/.5)),.3*Math.sin(Math.PI/2),VZ+1.9);bucket.rotation.z=lp(.3,Math.PI/2,eo(l/.22));
 pud.visible=true;pud.position.set(-1.0,.012,VZ+1.6);pud.scale.set(lp(.7,1.35,eo(l/.5)),lp(.3,.55,eo(l/.5)),1);
 drops.forEach((d,i)=>{const a=i*2.39,q=l+.1;d.visible=q<.8;d.position.set(-1.3+Math.cos(a)*q*(1.2+i%4*.5),Math.max(.05,.3+q*(2.2+i%5*.7)-5.2*q*q),VZ+1.7+Math.sin(a)*q*1.3)});put(wet,1.75,0,VZ+3.1,-.3,.85);wet.visible=false;
 if(im>0)puff(V(.6,0,VZ+1.6),im,{r:1.4,n:14,s:.16,d:.4})});
shot(1.5,c1,E1,(l,u,t)=>{C([.35,2.05,2.5-u*.3],[.08,1.25,-2.6],42);inside(t,'hall',0,1,-2.4);const g=ez(sg(l,.08,.55));vis(t,[[4,-2.4,-5.0,.4,{f:SHOCK}]]);
 nic({x:0,y:-.42,z:-2.5,t,lean:.1,hx:.28,L:[-1.25,-.02,-.35],R:[-1.25,-.02,-.35],f:l<.12?{e:'happy',m:'smile'}:{e:'wide',m:'wavy',gy:.75,br:1}});Ni.legs.forEach((q,i)=>q.rotation.x=1.35);vaseIn(Ni,{dy:.86,z:.08,s:.85});vase.position.y=Math.max(.01,vase.position.y);vase.crack(g*1.15)});
/* 2 : l'enjeu */
const cF=wt(2,"im")-.05;
shot(2,E1,T0(3),(l,u,t)=>{C([2.2,2.2,5.2-u*.4],[2.2,2.5,-3],46);inside(t,'hall',2,1,-1.5);vis(t,[[2,4.75,-3.7,.3]]);
 const w=cl(l/(T0(3)-E1)),x=lp(4.4,2.95,ez(w*1.25));bos({x,y:0,z:-4.35,ry:l<1.15?-1.35:-.25,t,walk:l<1.15?t*8:null,L:[-.9,-.1,-1.2],R:l<1.15?[.1,.06,-.2]:[-.35,.35,-1.75],f:{e:'half',m:'flat',br:-.7}});
 nic({x:1.6,y:-.1,z:.1,t,hx:.05,hy:.0,lean:.12,L:[-1.15,-.12,-.75],R:[-1.15,-.12,-.75],f:{e:'wide',gx:l>.35?.9:0,m:'teeth',br:1}});vaseIn(Ni,{dy:.72,z:.02,s:.95});wsign.position.y=5.1});
/* 3 : retourner le vase, plan large */
const c3=wt(3,'so')-.06;
shot(3,T0(3),c3,(l,u,t)=>{const v=ez(u);C(mix([.9,6.6,15.5],[.5,4.6,12.2],v),mix([-.1,2.9,-4],[0,2.7,-4],v),52);inside(t,'hall',0,1,0);
 vis(t,[[0,-3.0,-4.9,3.1,look(t,0)],[1,3.9,-1.6,-2.7,look(t,1)],[2,-3.4,1.4,-1.2,{walk:t*6,x:-3.4+l*.4,ry:1.4}],[3,3.5,3.6,-1.2,look(t,3)],[4,-5.3,-4.8,3.1,look(t,4)],[5,3.2,5.0,-2.2,{walk:t*6,x:3.5-l*.4,ry:-1.5}],[7,-2.6,4.8,2.7]]);
 const g=l;nic({x:lp(-.9,-.05,ez(g/1.1)),y:0,z:-2.2,ry:g<1.0?1.5:Math.PI,t,walk:g<1.0?t*9:null,L:[-1.3,-.05,-.5],R:[-1.3,-.05,-.5],f:{e:'wide',m:'teeth'}});vaseIn(Ni,{dy:.66});put(wet,-1.9,0,-1.7,.3)});
shot(3.5,c3,T0(4),(l,u,t)=>{C([.6,2.3,3.9-u*.3],[.5,1.95,-3],42);const q=wt(3,'turned')-c3,g=ez(sg(l,q-.05,q+.4)),ok=l>q+.65;inside(t,'hall',0,1,-2.5,{vr:g*Math.PI});vis(t,[[4,-2.7,-5.0,3.1,look(t,4)],[0,3.3,-5.0,3.0,look(t,1)]]);
 nic({x:lp(1.02,1.12,g),y:0,z:-2.95,ry:ok?-.1:-1.2,t,hop:ok?Math.abs(Math.sin((l-q)*7))*.05:0,R:ok?[-2.5,.35,-.7]:[-1.55,-.05+g*.25,-.1],L:ok?[-.35,.35,-1.75]:[-1.4,.0,-.3],f:ok?{e:'happy',m:'grin'}:{e:'open',gx:-.6,m:'teeth',br:-.4}});if(g>.1&&g<.95)vase.position.x=Math.sin(l*40)*.012});
/* 4 : plus on la cache, plus elle grandit */
const c4=wt(4,'the',1)-.05;
shot(4,T0(4),c4,(l,u,t)=>{C([.85,1.6,2.2-u*.3],[.65,1.15,-3.4],42);inside(t,'hall',0,1,-2.5,{vr:Math.PI,cr:{f:lp(0,1.25,ez(sg(l,.15,1.35)))}});vis(t,[[4,-2.7,-5.0,3.1,look(t,4)]]);nic({x:1.2,y:0,z:-3.0,ry:-.05,t,hx:-.12,tz:Math.sin(t*5)*.05,R:[-.4,.35,-1.7],L:[0,.1,-.2],f:{e:'happy',m:'o'}});burst(V(.1,.9,VZ+.6),l-.2,{n:6,w:.5,up:1})});
shot(4.5,c4,T0(5),(l,u,t)=>{const D=T0(5)-c4,s=lp(.1,5.6,ez(sg(l,.05,D-.3)));C([-.1,3.4,5.7-u*.5],[.95,1.0,-2.3],43);inside(t,'hall',0,1,-2.0,{vr:Math.PI,cr:{f:9,f2:s}});vis(t,[[4,-2.9,-5.0,3.1,look(t,4)]]);const k=l>.45;nic({x:lp(1.2,.95,sg(l,.4,.7)),y:0,z:-3.0+(k?.1:0),ry:.1,t,hop:k?Math.abs(Math.sin(sg(l,.45,.75)*Math.PI))*.35:0,hx:.3,L:k?[-.5,.2,-1.9]:[0,.1,-.2],R:k?[-.5,.2,-1.9]:[-.4,.35,-1.7],f:k?{e:'wide',m:'shout',gy:.8,br:1}:{e:'open',gy:.6,m:'flat'}});const tip=cF2.set(s);burst(tip,(l*1.6)%1,{n:10,w:.55,up:1.7});puff(tip,(l*2)%.7,{r:.4,n:6,s:.1});cF2.set(s)});
/* 5 : le tapis */
const RUG=[1.95,.012,-.2],RL=4.6;
const rugAt=g=>{const L=Math.max(.05,RL*g);put(rug,RUG[0],0,RUG[2]-0,Math.PI);rug.scale.set(1.15,1,L);const r=.09+.36*Math.sqrt(1-g*.97);roll.visible=g<.995;roll.position.set(RUG[0],r,RUG[2]-L);roll.scale.set(1.15,r,r);roll.rotation.set(-L/r,0,0)};
shot(5,T0(5),T0(5.5),(l,u,t)=>{C([.7,3.0,7.0-u*.3],[1.35,1.45,-2.4],43);const g=ez(sg(l,.18,.95));inside(t,'hall',1,1,-1.5,{vr:Math.PI,cr:{f:9,f2:99}});vis(t,[[4,-2.4,-4.9,3.1,look(t,4)]]);rugAt(g);const ok=l>1.15;nic({x:1.95,y:.03,z:ok?.25:lp(.6,.25,g),ry:ok?-.2:Math.PI,t,lean:ok?0:.35*(1-g*.5),L:ok?[-.35,.35,-1.75]:[-1.5+g*.3,-.05,-.1],R:ok?[-2.6,.3,-.5]:[-1.5+g*.3,-.05,-.1],f:ok?{e:'happy',m:'grin'}:{e:'open',m:'teeth',br:-.6}});if(!ok)Ni.legs[0].rotation.x=-.5*Math.sin(g*Math.PI)});
shot(5.5,T0(5.5),T0(6),(l,u,t)=>{const D=T0(6)-T0(5.5);C(mix([1.35,2.2,2.6],[1.2,2.7,3.0],ez(u)),mix([1.95,1.7,-6],[2.1,3.0,-6],ez(u)),47);const s=lp(.1,4.4,ez(sg(l,.1,D-.25)));inside(t,'hall',2,1.5,-4,{vr:Math.PI,cr:{f:9,f2:99,w:s}});rugAt(1);nic({x:.95,y:0,z:-2.6,ry:Math.PI-.5,t,hx:-lp(.0,.45,u),L:[-.6,.35,-2.0],R:[-.6,.35,-2.0],f:SHOCK});const tip=cWall.set(s);burst(tip,(l*1.5)%1,{n:12,w:.7,up:1.2})});
/* 6 : le tableau */
const NP=[2.5,3.05,M.ZB+.16];
shot(6,T0(6),T0(6.5),(l,u,t)=>{C([1.5,2.7,3.1-u*.2],[1.75,2.6,-6],45);const q=wt(6,'with')-T0(6),g=ez(sg(l,.1,q+.15)),ok=l>q+.4;inside(t,'hall',2,1.5,-4,{vr:Math.PI,cr:{f:9,f2:99,w:4.4}});rugAt(1);
 newPic.visible=true;const y=lp(1.35,NP[1],g),x=lp(1.3,NP[0],g),z=lp(-4.3,NP[2],g);newPic.position.set(x,y,z);newPic.rotation.set(0,0,ok?Math.sin((l-q-.4)*16)*.09*Math.exp(-(l-q-.4)*3):lp(.3,0,g));
 nic({x:ok?.75:lp(.6,1.35,g),y:0,z:ok?-4.1:-4.55,ry:ok?.25:Math.PI-.75,t,lean:ok?0:.05,L:ok?[-.35,.35,-1.75]:[lp(-1.2,-2.4,g),.0,-.1],R:ok?[-1.5,.9,-.2]:[lp(-1.2,-2.4,g),-.0,-.1],hy:0,f:ok?{e:'half',m:'grin',br:-.3}:{e:'open',m:'teeth',br:-.5}});if(g>.95&&!ok)puff(V(NP[0],NP[1]-1,-5.6),l-q-.15,{r:1.1,n:10,s:.12,d:.4})});
shot(6.5,T0(6.5),T0(7),(l,u,t)=>{const D=T0(7)-T0(6.5);const sh=Math.sin(t*50)*.035*sg(l,.2,.5);C([1.0+sh,1.25+sh,3.9],[1.3,lp(4.9,5.4,ez(u)),-2.6],62);const s=lp(.2,15,ez(sg(l,.1,D-.1)));inside(t,'hall',1,2,-2,{vr:Math.PI,sg:.42*bk(sg(l,.15,.45)),sway:.16,cr:{f:9,f2:99,w:99,c:s}});rugAt(1);newPic.visible=true;newPic.position.set(...NP);newPic.rotation.set(0,0,.05);nic({x:.75,y:0,z:-.9,ry:.35,t,hx:-.55,hy:.2,L:[-2.4,.35,-.9],R:[-2.4,.35,-.9],f:SHOCK});fall(l,{x:1.0,w:2.2,z:-1.5,d:1.6,y1:8.3,v:.9});const tip=cCeil.set(s);});
/* 7 : jusque dans la ville */
seed(5);const c7=wt(7,'halfway')-.1;
const cars=['#e8584f','#3f86c9','#f5b921','#9b6fd0','#45b8ac'].map((c,i)=>{const o=K.carB(c,i===2);sc.add(o);return o}),bal=['#e8483e','#ffd257','#4fc0b0'].map(c=>{const g=new T.Group(),m=new T.Mesh(new T.SphereGeometry(.42,18,14),new T.MeshStandardMaterial({color:c,roughness:.35}));m.scale.y=1.18;m.castShadow=true;g.add(m);mk(g,.02,1.6,.02,'#ffffff',0,-1.25,0,.005);sc.add(g);return g});
function town(t,s,n='gold'){light(n,PX,0,8);sun.shadow.normalBias=.04;plaza.visible=true;clouds.forEach(c=>{c.visible=true;c.position.x=PX+c.userData.x+t*.8});birds.forEach((g,i)=>{const a=t*.5+i*.7;g.visible=true;g.position.set(PX+Math.cos(a)*(8+i),15+i*.5,-2+Math.sin(a)*6);g.rotation.y=-a;g.w.forEach((w,k)=>w.rotation.z=(k?1:-1)*Math.sin(t*10+i)*.6)});cOutW.set(0);cOutF.set(99);cFac.set(99);return cOutS.set(s)}
const S7=t=>lp(2.5,29,Math.pow(sg(t,T0(7)+.1,T0(8)-.05),.85));
const hopper=(t,i,x,z,ry,s,at,side)=>{const g=sg(s,at-2.5,at+1),h=Math.sin(g*Math.PI)*.8;X[i].pose({x:PX+x+side*1.0*ez(g),y:h,z,ry,t,L:g>.02?[-2.7+Math.sin(t*20)*.3,.4,-.2]:[-.1,.06,-.3],R:g>.02?[-2.7-Math.sin(t*20)*.3,.4,-.2]:[-.1,.06,-.3],f:g>.02?SHOCK:{m:'smile'}})};
shot(7,T0(7),c7,(l,u,t)=>{C([PX-1.2,3.0,22.5],[PX+.2,5.0,0],55);const s=S7(t);const tip=town(t,s);
 hopper(t,0,-.7,7.6,.4,s,5,-1);hopper(t,2,1.5,10.5,-.4,s,8,1);hopper(t,4,-2.2,13.2,.4,s,11,-1);hopper(t,1,2.6,15.5,-.5,s,13,1);X[7].pose({x:PX-3.9,y:0,z:9.5,ry:1,t,f:SHOCK,L:[-.5,.2,-1.9],R:[-.5,.2,-1.9]});tip.x+=0;const w=V(PX+tip.x,0,tip.z);burst(w,(l*1.7)%1,{n:16,w:1.6,up:2.6,s:1.9});puff(w,(l*2.2)%.7,{r:.9,n:10,s:.3});cars.slice(3).forEach((c,i)=>put(c,PX+(i?11:-9)+l*(i?-3:3),.02,23.6+(i?-1.8:1.8),i?-Math.PI/2:Math.PI/2))});
shot(7.5,c7,T0(8),(l,u,t)=>{const v=ez(u);C(mix([PX+2.6,10.5,33],[PX+3.2,14.5,38],v),mix([PX,2.2,12],[PX,2.6,10],v),52);const s=S7(t),tip=town(t,s);cars.forEach((c,i)=>{const d=i%2?1:-1;const stop=[-5.2,4.6,-9.5,9.6,15][i];put(c,PX+stop-d*(1-eo(sg(l,0,.9)))*5,.02+Math.abs(Math.sin(sg(l,.9,1.25)*Math.PI))*.35,23.6+(d>0?1.8:-1.8),d>0?Math.PI/2:-Math.PI/2)});
 hopper(t,3,-1.3,17.6,.2,s,16,-1);hopper(t,5,1.9,19.0,-.3,s,17,1);[[0,-3.0,13,.6],[2,3.2,12,-.5],[4,-4.4,16,.7],[1,4.4,17.6,-.6],[7,-3.2,8,.5],[6,2.9,7.2,-.4]].forEach(([i,x,z,ry],k)=>X[i].pose({x:PX+x,y:0,z,ry,t,f:SHOCK,hop:Math.abs(Math.sin(t*8+k))*.12,L:k%2?[-2.7,.3,-.2]:[-.5,.2,-1.9],R:k%2?[-2.7,.3,-.2]:[-.5,.2,-1.9]}));bal.forEach((b,i)=>put(b,PX-4.2+i*.5+l*.6,4.5+l*1.6+i*.6,15.8));const w=V(PX+tip.x,0,tip.z);burst(w,(l*1.6)%1,{n:18,w:2,up:3,s:2.2});puff(w,(l*2)%.7,{r:1.1,n:12,s:.35})});
/* 8 : la patronne */
const ev=(t,x,y,z,o={})=>{inside(t,'eve',x,y,z,{vr:Math.PI,sg:.42,sway:.05,...o,cr:{...FULL,...(o.cr||{})}});rugAt(1);newPic.visible=o.np!==false;newPic.position.set(...NP);newPic.rotation.set(0,0,.05)};
const c8=wt(8,'and')-.06;
shot(8,T0(8),c8,(l,u,t)=>{C([-.45,2.15,-3.6],[-.35,2.0,6],47);ev(t,0,1,3);const w=ez(sg(l,0,1.3));bos({x:.55,y:0,z:lp(6.6,3.4,w),ry:Math.PI,t,walk:l<1.25?t*8:null,wa:.7,L:[-.9,-.1,-1.2],R:[.05,.06,-.2],f:{e:'half',m:'smile',br:-.2}});nic({x:-1.35,y:0,z:.5,ry:Math.PI-2.3,t,hx:0,L:[.5,.35,-.5],R:[.5,.35,-.5],f:{e:'wide',gx:.9,m:'teeth',br:1}});fall(l,{x:.6,w:1.2,z:3,d:1,y1:7.5,v:.6,n:8})});
shot(8.5,c8,T0(9),(l,u,t)=>{C([-.05,2.35,9.4-u*.35],[.05,2.15,0],43);ev(t,0,1,1.5,{cr:{b:1.3}});bos({x:1.0,y:0,z:1.3,ry:-.95,t,hz:.1,L:[-.9,-.1,-1.2],R:[-1.0,.2,-.9+Math.sin(t*6)*.15],f:{e:'open',m:(t*7%2)<1&&l<1.5?'open':'smile',gx:-.4,by:.4}});nic({x:-1.05,y:0,z:1.3,ry:.75,t,L:[.5,.35,-.5],R:[.5,.35,-.5],hx:-.1,tz:Math.sin(t*16)*.015,f:{e:l%1.2<.6?'open':'wide',gx:l%1.2<.6?-.8:.5,m:'teeth',br:1,bl:.7}});sweatOn(Ni,t);fall(l,{x:1.0,w:.5,z:1.3,d:.4,y1:6.5,y0:3.1,v:.8,n:5})});
/* 9 : mentir ? */
const c9=wt(9,'and')-.05;
shot(9,T0(9),c9,(l,u,t)=>{C([-.75,2.15,5.1-u*.25],[-.9,1.95,1.3],40);ev(t,-1,1,1.5);nic({x:-1.0,y:0,z:1.3,ry:.12,t,L:[.5,.35,-.5],R:[.5,.35,-.5],f:{e:'open',gx:.8,m:'wavy',br:1,bl:.7}});sweatOn(Ni,t)});
shot(9.5,c9,T0(10),(l,u,t)=>{const D=T0(10)-c9;C([.1,1.7,7.9-u*.4],[.05,1.15,1.0],44);const s=lp(1.3,4.1,ez(sg(l,.1,D-.2)));ev(t,0,1,1.5,{cr:{b:s}});bos({x:1.0,y:0,z:1.3,ry:-.9,t,L:[-.9,-.1,-1.2],R:[0,.1,-.2],f:{e:'open',m:'smile',gx:-.4}});nic({x:-1.0,y:0,z:1.3,ry:.5,t,hx:.45,L:[.4,.3,-.5],R:[.4,.3,-.5],f:{e:'wide',gx:.6,gy:1,m:'o',br:1}});const tip=cBoss.set(s);burst(tip,(l*1.6)%1,{n:10,w:.5,up:1.5});puff(tip,(l*2)%.7,{r:.35,n:6,s:.09})});
/* 10 : la vérité */
const c10=wt(10,'it')-.06;
shot(10,T0(10),c10,(l,u,t)=>{C([-.1,2.25,8.0-u*.3],[0,1.95,1],42);ev(t,0,1,1.5,{cr:{b:4.1}});const g=ez(sg(l,.15,.75));nic({x:-1.05,y:0,z:1.3,ry:.8,t,hx:lp(.3,.05,g),L:[-1.25*g-.1,-.05,-.55],R:[-1.25*g-.1,-.05,-.55],f:{e:'open',gx:.3,m:g>.6?'flat':'wavy',br:1}});vaseIn(Ni,{dy:.66,ry:.55+(1-g)*2.4,s:.95});bos({x:1.05,y:0,z:1.3,ry:-.8,t,hx:.18,L:[-.9,-.1,-1.2],R:[0,.1,-.2],f:{e:'open',m:'flat',gx:-.5,gy:.5}})});
shot(10.2,c10,T0(10.5),(l,u,t)=>{C([.75,2.3,5.6-u*.25],[.65,1.8,.9],41);ev(t,0,1,1.5,{cr:{b:4.1}});nic({x:.15,y:0,z:1.2,ry:.25,t,hx:.12,L:[-1.3,-.05,-.5],R:[-1.3,-.05,-.5],f:{e:'open',gx:.6,gy:-.2,m:l>.15&&l<.7?'open':'sad',br:1,wet:1}});vaseIn(Ni,{dy:.88,ry:.05,s:.82});bos({x:1.6,y:0,z:-.8,ry:-.6,t,f:{e:'wide',m:'o',gx:-.4,by:.5},L:[-.9,-.1,-1.2],R:[0,.1,-.2]})});
shot(10.5,T0(10.5),T0(11),(l,u,t)=>{C([.15,1.9,7.1-u*.35],[.2,.95,1.4],42);const q=wt(10.5,'stopped')-T0(10.5),j=l<q?Math.sin(t*60)*.05:0;ev(t,0,1,1.5,{sway:.02,cr:{b:4.1+j}});bos({x:.95,y:0,z:1.1,ry:-.3,t,L:[-.9,-.1,-1.2],R:[0,.1,-.2],hx:.4,f:{e:'open',m:'flat',gy:.9}});nic({x:-.75,y:0,z:1.0,ry:.3,t,hx:.4,L:[-1.0,-.1,-.6],R:[-1.0,-.1,-.6],f:{e:'wide',gy:.9,m:'o',br:.5}});vaseIn(Ni,{dy:.7});puff(V(.6,0,2.5),l-q,{r:.7,n:14,s:.13,d:.8})});
/* 11 : elle décroche un tableau */
const c11=wt(11,'she',1)-.06,PK=2;
shot(11,T0(11),c11,(l,u,t)=>{C([.85,2.5,4.9-u*.2],[.85,2.25,1],40);ev(t,0,1,1.5,{cr:{b:4.1}});bos({x:.95,y:0,z:1.1,ry:-.25,t,L:[-.9,-.1,-1.2],R:[0,.1,-.2],hx:.05,f:{e:'half',m:'flat',gx:-.6,gy:.2,br:.5}});nic({x:-.95,y:0,z:1.0,ry:.6,t,f:{e:'closed',m:'teeth',br:1},hx:.2})});
const pk=(g)=>{const q=pics[PK];q.position.set(lp(-1.0,-1.0,g),lp(2.75,1.35,g),lp(M.ZB+.14,-4.35,ez(g*2)));q.rotation.set(-.05*g,0,Math.sin(g*8)*.05)};
shot(11.5,c11,T0(12),(l,u,t)=>{C([-.75,2.6,2.6-u*.2],[-.95,2.35,-6],45);const q=wt(11,'took')-c11,g=ez(sg(l,q+.1,q+.85));ev(t,-1,1.5,-4,{cr:{b:4.1,loc:99}});ped.visible=vase.visible=false;pk(g);bos({x:-1.0,y:0,z:lp(-4.75,-3.75,ez(g*1.6)),ry:Math.PI,t,L:[lp(-2.5,-1.0,g),.35,-.15],R:[lp(-2.5,-1.0,g),.35,-.15],f:{m:'flat'}});if(g>.3){puff(V(-1,2.2,-5.6),l-q-.35,{r:1.2,n:16,s:.16,d:.7})}
 nic({x:.5,y:0,z:-3.9,ry:Math.PI+.75,t,hx:-.1,f:{m:'o'}})});
/* 12 : l'autre fissure */
shot(12,T0(12),T0(13),(l,u,t)=>{const v=ez(u),c=wt(12,'a')-T0(12);C(mix([-.85,2.6,3.6],[-.95,2.7,2.3],v),mix([-.95,2.3,-6],[-1.0,2.45,-6],v),44);ev(t,-1,1.5,-4,{cr:{b:4.1,loc:99}});ped.visible=vase.visible=false;const q=pics[PK];q.position.set(-2.55,1.15,-5.2);q.rotation.set(-.12,.3,.04);
 bos({x:-2.3,y:0,z:-4.35,ry:lp(1.0,.7,v),t,hx:.05,L:[-.15,.1,-.3],R:[-.15,.1,-.3],f:{e:'half',gx:.7,m:'sad',br:.8}});nic({x:.45,y:0,z:-4.35,ry:Math.PI+lp(.45,1.0,ez(sg(l,c,c+.4))),t,hx:-.12,L:[-.5,.2,-1.9],R:[-.5,.2,-1.9],f:SHOCK})});
/* 13 : tous les tableaux */
const ORD=[1,3,7,6,5,0,4,9,10,8],D13=T0(13.5)-T0(13);const tf=i=>.12+ORD.indexOf(i)*(D13-.95)/9;
shot(13,T0(13),T0(13.5),(l,u,t)=>{const v=ez(u);C(mix([-1.6,3.2,4.4],[-1.9,3.9,7.6],v),mix([-1.6,3.4,-6],[-2.0,3.7,-6],v),52);ev(t,-1.5,2,-3,{cr:{b:4.1,old:99}});ped.visible=vase.visible=false;
 pics.forEach((g,i)=>{if(i===PK){g.position.set(-1.0,1.12,-5.45);g.rotation.set(-.14,0,.03);return}if(!ORD.includes(i))return;const q=l-tf(i);if(q<=0)return;const y0=g.home[1],fl=g.h/2+.05,T=Math.sqrt(2*(y0-fl)/16);const f=Math.min(1,q/T);g.position.set(g.home[0]+Math.sin(i*3)*.15*f,Math.max(fl,y0-8*q*q),M.ZB+.2+.45*f+(i%3)*.16);const b=q>T?Math.min(1,(q-T)/.25):0;g.position.y+=q>T?Math.abs(Math.sin(b*Math.PI))*.18*(1-b*.5):0;g.rotation.set(-.12*f,0,Math.sin(i*2.7)*.2*f);if(q>T)puff(V(g.position.x,.0,-5.0),q-T,{r:.9,n:4,s:.16,d:.6,k0:i*4})});
 bos({x:-2.75,y:0,z:-1.6,ry:Math.PI,t,L:[0,.08,-.15],R:[0,.08,-.15],hx:-.1});nic({x:-1.0,y:0,z:-1.5,ry:Math.PI,t,hx:-.25,L:[-.6,.35,-2.0],R:[-.6,.35,-2.0],hop:Math.abs(Math.sin(t*18))*.02})});
const down=()=>pics.forEach((g,i)=>{if(ORD.includes(i)||i===PK){g.position.set(g.home[0]+Math.sin(i*3)*.15,g.h/2+.05,M.ZB+.65+(i%3)*.16);g.rotation.set(-.12,0,Math.sin(i*2.7)*.2)}});
shot(13.5,T0(13.5),T0(14),(l,u,t)=>{C([-1.95,2.35,2.9-u*.25],[-1.95,2.0,-2.6],41);ev(t,-2,1,-2.4,{cr:{b:4.1,old:99}});ped.visible=vase.visible=false;down();const g=ez(sg(l,.05,.4));bos({x:-2.0,y:0,z:-2.5,ry:.12,t,hx:.2,R:[-1.0*g,-.28,-1.35*g],L:[0,.1,-.2],f:{e:l>1.6?'open':'half',gx:-.3,gy:.7,m:'sad',br:1,wet:1}});const h=hv(Bo,0);oldB.visible=true;oldB.position.set(h.x+.02,h.y+.2,h.z+.2);oldB.rotation.set(-.15,.1,.06);oldB.scale.setScalar(1.75);nic({x:-.75,y:0,z:-4.0,ry:-.5,t,f:{e:'wide',gx:-.6,m:'o',br:.6}})});
/* 14 : le secret */
shot(14,T0(14),T0(15),(l,u,t)=>{C([-1.2,2.25,4.9-u*.4],[-1.25,1.95,-2.6],41);ev(t,-1.5,1,-2,{cr:{b:4.1,old:99}});ped.visible=vase.visible=false;down();const k=ez(sg(l,.85,1.15));nic({x:-2.2,y:0,z:-1.9,ry:.35,t,hy:lp(-.1,.45,k),f:{e:k>.5?'wide':'open',gx:lp(-.2,.9,k),m:k>.5?'wavy':'flat',br:.9}});bos({x:-.45,y:0,z:-2.2,ry:lp(.0,-.55,k),t,hy:-.35*k,L:[-.35,.35,-1.75],R:[-.35,.35,-1.75],f:{e:'half',gx:-.9*k,m:'flat',br:-.9*k}})});
/* 15 : le tampon */
const desk=M.makeDesk();sc.add(desk);const c15=wt(15,'stamp')-.35;
const DX=-1.7,DZ=.6,dk=(t)=>{ev(t,DX,1,0,{cr:{b:4.1,old:99}});ped.visible=vase.visible=false;down();rug.visible=false;put(desk,DX,0,DZ);desk.b.visible=desk.a.visible=true};
const reach=(t,x,h,o={})=>{const tw=.24+x*.42;bos({x:DX+.42+x*.5,y:.1,z:DZ-.92,ry:0,t,tw,hy:-tw*.8,R:[-1.82+h+Math.sin(t*8)*.02,-.02,-.12],L:[-.35,.35,-1.75],hx:.22,f:{e:'half',gy:.7,gx:lp(-.1,x,.8),m:'flat',br:-.7},...o})};
shot(15,T0(15),c15,(l,u,t)=>{C([DX+.05,2.75,6.0-u*.3],[DX,1.75,0],43);dk(t);const g=ez(sg(l,.1,.7));reach(t,lp(0,-.62,g),lp(1.2,0,g));nic({x:DX-1.42,y:0,z:DZ-2.3,ry:.55,t,hx:.2,L:[-.6,.0,-2.0],R:[-.6,.0,-2.0],f:{e:'wide',gx:.7,gy:.6,m:'wavy',br:1}})});
shot(15.5,c15,TM.dur,(l,u,t)=>{const D=TM.dur-c15,v=ez(u);C(mix([DX+.05,2.75,5.7],[DX,2.55,4.75],v),mix([DX,1.75,0],[DX,1.72,.1],v),43);dk(t);
 // la main hésite : HIRED, FIRED, HIRED... puis plonge entre les deux
 const K1=[[0,-.62],[.55,-.62],[1.0,.62],[1.55,.62],[1.95,-.55],[2.25,-.5],[D-.12,.08]];let x=K1[0][1];for(let i=0;i<K1.length-1;i++)if(l>=K1[i][0])x=lp(K1[i][1],K1[i+1][1],ez(sg(l,K1[i][0],K1[i+1][0])));if(l>K1.at(-1)[0])x=.08;reach(t,x,ez(sg(l,D-.2,D))*.3);nic({x:DX-1.42,y:0,z:DZ-2.3,ry:.5,t,f:{e:'wide',gx:.7,gy:.6,m:'teeth',br:1}})});

/* frame */
const o=document.getElementById('o'),O=o.getContext('2d'),sm=document.createElement('canvas');sm.width=135;sm.height=240;const sx=sm.getContext('2d');
const vig=O.createRadialGradient(W/2,H*.47,H*.3,W/2,H*.5,H*.66);vig.addColorStop(0,'rgba(20,8,35,0)');vig.addColorStop(1,'rgba(20,8,35,.2)');
const keep=new Set([hemi,sun,sun.target,fill,fill.target,pt,pt2]);
const dtx=(s,x,y,z,f,lw=34)=>{O.save();O.translate(x,y);O.font=`${z}px LG`;O.textAlign='center';O.lineJoin='round';O.lineWidth=lw;O.strokeStyle='#15110d';O.strokeText(s,0,0);O.fillStyle=f;O.fillText(s,0,0);O.restore()};
const CY={1:1690};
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
