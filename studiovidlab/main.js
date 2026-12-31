import * as T from 'three';import * as L from './lib.js';import * as S from './living.js';import {makeCat} from './grandma.js';
const {B,G:Gp,mk,cl,lp,ez,eo,bk,sg,tex,sign,makeChar,MAT,rr,R,pick,seed,F}=L;
await document.fonts.load('40px LG');await document.fonts.ready;
const TM=await(await fetch('timing.json')).json();const W=1080,H=1920;
const ren=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});ren.setPixelRatio(new URLSearchParams(location.search).get('hq')?1.5:1);ren.setSize(W,H,false);ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.toneMapping=T.NeutralToneMapping;ren.setClearColor(0,0);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(40,W/H,.3,4500);
const hemi=new T.HemisphereLight(),sun=new T.DirectionalLight(),fill=new T.DirectionalLight(),pt=new T.PointLight(0xffc070,0,14,1.6),pt2=new T.PointLight(0x9fd0ff,0,7,1.6);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-15,right:15,top:17,bottom:-15,near:1,far:90});sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;sun.shadow.radius=5;sc.add(hemi,sun,sun.target,fill,fill.target,pt,pt2);
const grad=(a,b,c)=>tex(8,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(.45,b);g.addColorStop(.75,c);x.fillStyle=g;x.fillRect(0,0,w,h)});
const PR={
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
function light(n,tx,ty,tz){const p=PR[n];sc.background=p.bg;sc.fog.color.set(p.fog);sun.color.set(p.sun);sun.intensity=p.si;sun.target.position.set(tx,ty,tz);{const day=['morn','noon','gold','day','hall','eve','snow','party','bedn'].includes(n),sx=day?(tx>1?-1:tx<-1?1:-1)*Math.abs(p.sp[0]):p.sp[0],back=cam.position.z<tz?-1:1;sun.position.set(tx+sx*1.8,ty+p.sp[1]*1.8,tz+p.sp[2]*1.8*(day?back:1))};hemi.color.set(p.hs);hemi.groundColor.set(p.hg);hemi.intensity=p.hi;MAT.a.emissiveIntensity=p.a;MAT.l.emissiveIntensity=p.l;fill.intensity=p.f;fill.position.copy(cam.position);fill.target.position.set(tx,ty,tz);ren.toneMappingExposure=p.ex*1.1;night=p.a>1;pt.intensity=0;pt2.intensity=0}
let night=false;sc.fog=new T.Fog(0xffffff,70,330);

/* sets */
const add=o=>{sc.add(o);return o};
const city=add(S.makeCity()),liv=add(S.makeLiving()),rm=add(S.makeRoom2()),sofa=add(S.makeSofa()),arm=add(S.makeArm()),bowl=add(S.makeBowl()),pil=add(S.makePillow()),cus=[add(S.makePillow('#ff6b57','#ffd23c')),add(S.makePillow('#b678e0','#ffffff'))],broom=add(S.makeBroom()),brush=add(S.makeBrush()),lam=add(S.makeLamp2()),gifts=[['#ff5f4a','#ffe14a'],['#3fa0e8','#ffffff'],['#4fc06a','#ff8fb8']].map(q=>add(S.makeGift(...q))),cat=add(makeCat()),hatB=add(S.makeHat()),hatG=add(S.makeHat('#3fa0e8','#ffffff'));
/* actors */
const fingers=(c,i)=>{const e=c.arms[i].e;for(let k=0;k<4;k++)mk(e,.062,.14,.13,c.o.skin,-.105+k*.07,-.5,0,.028);mk(e,.08,.17,.12,c.o.skin,(i?-1:1)*.19,-.4,0,.03).rotation.z=(i?1:-1)*-.6};
const per=o=>{const c=makeChar(o);for(const l of c.legs)mk(l,.475,.05,.605,'#ffffff',0,-.7,.05,.02);for(const i of[0,1])fingers(c,i);c.kn=c.legs.map(l=>{const g=Gp(l,0,-.42,.02);mk(g,.43,.6,.44,o.pants,0,-.3,0,.06);mk(g,.45,.17,.58,o.shoe,0,-.62,.05,.06);g.visible=false;return g});c.ptr=mk(c.arms[1].e,.075,.26,.11,c.o.skin,-.03,-.6,.02,.03);c.pr=mk(c.arms[0].e,.08,.27,.12,c.o.skin,.105,-.6,.02,.03);c.ptr.visible=c.pr.visible=false;return c};
const Bo=per({skin:'#f3c29a',hair:'curly',hc:'#b04a24',brow:'#a0421f',fr:1,shirt:'#5f86ff',stripe:'#ffffff',pants:'#5f86ff',shoe:'#ff6b57'});
const Gr=per({skin:'#eebb96',hair:'short',hc:'#f0f0f5',brow:'#e2e2ea',glasses:1,shirt:'#c83a4e',stripe:'#ff8a6a',pants:'#4a4a78',shoe:'#6a4630'});
for(const s of[-1,1]){mk(Gr.head,.26,.12,.1,'#f4f4f8',s*.12,.275,.43,.05).rotation.z=-s*.25;mk(Gr.tor,.2,.17,.08,'#ffd23c',s*.12,.8,.29,.04)}mk(Gr.tor,.1,.11,.1,'#e0a020',0,.8,.3,.03);
const yB=S.makeYawn(Bo),yG=S.makeYawn(Gr);
const ALL=[Bo,Gr];ALL.forEach(c=>sc.add(c.root));
const stk2=[...Array(18)].map((_,i)=>{const m=new T.Mesh(new T.BoxGeometry(.035,.035,1),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.45,depthWrite:false}));m.userData=[rr(0,6.28),rr(.5,1.7),rr(0,1),rr(-.3,.8)];sc.add(m);return m});
const ringM=[.3,.22,.15].map(o=>new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:o,depthWrite:false})),rings=[...Array(9)].map((_,i)=>{const m=new T.Mesh(new T.TorusGeometry(1,.035,6,40),ringM[i%3]);m.rotation.x=-Math.PI/2;m.renderOrder=3;sc.add(m);return m});
const chM=['#f3c97e','#ffe0a0','#eebf72','#ffe9b8'].map(c=>new T.MeshStandardMaterial({color:c,roughness:.8})),chips=[...Array(40)].map((_,i)=>{const m=new T.Mesh(new T.BoxGeometry(rr(.08,.2),rr(.07,.16),rr(.08,.18)),chM[i%4]);m.castShadow=true;m.userData=[rr(-1,1),rr(.3,1),rr(-1,1),rr(3,9)];sc.add(m);return m});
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
let LABS=[];const lab=(txt,x,y,z,p,o={})=>{if(p>0)LABS.push({txt,v:new T.Vector3(x,y,z),p,...o})};
const V=(x,y,z)=>new T.Vector3(x,y,z);
const C=(a,b,f=40,r=0,K=1.3)=>{a=a.map((v,i)=>b[i]+(v-b[i])*K);cam.position.set(...a);cam.up.set(0,1,0);cam.fov=f*1.27;cam.updateProjectionMatrix();cam.lookAt(...b);if(r)cam.rotateZ(r);cam.updateMatrixWorld()};
const mix=(a,b,u)=>a.map((v,i)=>lp(v,b[i],u)),mixA=(a,b,g)=>[0,1,2,3,4].map(i=>lp(a[i]||0,b[i]||0,g));
const blink=(t,f)=>((t%2.7)<.11&&(!f.e||f.e==='open'||f.e==='wide'))?{...f,e:'closed'}:f;
const put=(o,x,y,z,ry=0,s=1)=>{o.visible=true;o.position.set(x,y,z);o.rotation.set(0,ry,0);o.scale.setScalar(s);return o};
const hold=(c,i)=>{c.root.updateMatrixWorld(true);const v=V();c.arms[i].hold.getWorldPosition(v);return v},mid=c=>hold(c,0).add(hold(c,1)).multiplyScalar(.5);
const LAUGH={e:'happy',m:'open',by:.6},SHOCK={e:'wide',m:'o',br:.5,by:.8};

const sweatOn=(c,t)=>{sweat.forEach((m,i)=>{const q=(t*1.6+i/6)%1,s=i%2?1:-1,v=V(s*(.4+q*.5),.75+q*.5-q*q*1.1,.2);c.head.localToWorld(v);m.visible=true;m.position.copy(v)})};
const poseC=(c,p,rx,ry,rz,o)=>{const e=new T.Euler(rx,ry,rz,'YXZ'),v=V(0,1.3,0).applyEuler(e);c.pose({...o,x:p.x-v.x,y:p.y-v.y,z:p.z-v.z,rx,ry,rz})};
const SH=[];const shot=(id,a,b,f)=>SH.push({id,a,b,f});let LAB=null;

/*SHOTS*/
const chc=q=>chM.forEach((m,i)=>m.color.set(q[i%q.length]));duM.forEach(m=>m.color.set('#ffeec4'));
let FLS=0,SPL=null;const CY={};
const POP=['#fff3cf','#ffe08a','#fff8e4','#ffd98a'],CONF=['#ff4f6a','#ffd23c','#3fa0e8','#4fc06a'];
const talk=(t,a='open',b='o')=>t%.24<.14?a:b;
const dec=(x,w=50,d=8)=>x>0?Math.sin(x*w)*Math.exp(-x*d):0;
const KS=.76,PI=Math.PI,Q=PI/2,DOWN={L:[0,.08,-.15],R:[0,.08,-.15]},UP={L:[-2.75,-.6,-.1],R:[-2.75,-.6,-.1]},CLAP={L:[-1.2,-.1,-1.0],R:[-1.2,-.1,-1.0]};
const P=(c,p)=>{c.pose(p);c.ptr.visible=!!p.pt;c.pr.visible=false;c.legs.forEach((l,i)=>{l.children.forEach(m=>{if(m!==c.kn[i])m.visible=!(p.sit&&m!==l.children[0])});l.visible=!p.nl;c.kn[i].visible=!!p.sit;c.kn[i].rotation.x=1.5});return c};
/* bo : le garçon, gp : papi ; y = ouverture du bâillement (0 à 2,4), c = joues, hat:1 = chapeau pointu */
const cap=(h,c)=>{h.visible=true;c.head.updateWorldMatrix(true,false);c.head.matrixWorld.decompose(h.position,h.quaternion,h.scale);h.position.copy(c.head.localToWorld(V(.05,.92,0)));h.rotateZ(-.12)};
const bo=(p,y=0,c=0)=>{P(Bo,{s:KS,...p,f:{...(p.f||{}),...(y>.02?{m:'none'}:{})}});yB.set(y,c);if(p.hat)cap(hatB,Bo);return Bo};
const gp=(p,y=0,c=0)=>{P(Gr,{s:1.02,...p,f:{...(p.f||{}),...(y>.02?{m:'none'}:{})}});yG.set(y,c);if(p.hat)cap(hatG,Gr);return Gr};
/* salon : h = heure, cu = rideaux fermés, n = compteur dehors, sl = baie ouverte, cl = placard, x,z = centre de la lumière */
const Se=(t,o={})=>{light('party',o.x||0,1,o.z||0);liv.visible=city.visible=true;city.num(o.n??null,o.nx,o.ny,o.nz,o.ns);liv.time(o.h??9);liv.curt(o.cu||0);liv.slide(o.sl||0);liv.closet(o.cl||0);liv.coats.forEach(c=>{c.visible=!o.nc;c.position.set(...c.home);c.rotation.set(0,0,0);c.scale.setScalar(1)});liv.hang.forEach((c,i)=>c.rotation.set((o.sw||0)*Math.sin(t*9+i),0,0));liv.tree.visible=!o.nt;liv.tree.position.set(-2.05,0,-4);liv.tree.rotation.set(0,0,0);liv.tree.scale.setScalar(1);
 liv.front;put(sofa,-.6,0,-1.9);put(arm,3.2,0,-1.3,-.45);if(!o.nt){put(gifts[0],-2.95,0,-3.4,.2);put(gifts[1],-1.35,0,-3.35,-.3,.8);put(gifts[2],-2.4,0,-3.0,.5,.7)}put(lam,1.75,0,-2.5);put(cus[0],-2.0,1.15,-1.9,.3,.8);cus[0].rotation.x=-.25;put(cus[1],.85,1.15,-1.9,-.3,.8);cus[1].rotation.x=-.25};
/* aspirer : de a vers la bouche, q de 0 à 1 */
const suck=(o,a,m,q,s0=1,sp=5)=>{o.visible=q<1;if(q>=1)return;q=cl(q);const e=q*q,r=.5*Math.sin(q*PI),k=q*sp;o.position.set(lp(a.x,m.x,e)+Math.cos(k*2)*r*.6,lp(a.y,m.y,e)+Math.sin(k*2)*r*.6+.35*Math.sin(q*PI),lp(a.z,m.z,e));o.scale.setScalar(s0*(1-.82*Math.pow(q,4)));o.rotation.set(q*sp*.7,q*sp*.5,q*sp)};
const grains=(m,l,a,n=26,r=1.6,sp=1.5)=>{chc(POP);for(let i=0;i<n;i++){const c=chips[i],[x,y,z]=c.userData,q=(l*sp+i/n)%1,e=1-q*q;c.visible=true;c.position.set(m.x+(a.x-m.x)*e+x*r*e*.7,m.y+(a.y-m.y)*e+(y-.6)*r*e,m.z+(a.z-m.z)*e+z*r*e*.6);c.rotation.set(l*9+i,l*7,i);c.scale.setScalar(.85)}};
const pull=(m,l,d,R=1.5,k=1)=>{d=d.clone().normalize();const u=V(0,1,0).cross(d).normalize(),v=d.clone().cross(u);stk2.forEach((s,i)=>{const[a,r,p,o]=s.userData,q=1-(l*1.9+p)%1,w=a+q*2,D=.25+q*3.4*R*.6,rad=(.12+q*r*.9)*R*.62;s.visible=k>.05;s.position.copy(m).addScaledVector(d,D).addScaledVector(u,Math.cos(w)*rad).addScaledVector(v,Math.sin(w)*rad);s.lookAt(m);s.scale.set(k,k,.5+q*.7);s.material.opacity=.42*k*Math.sin(q*PI)});
 for(let i=0;i<4;i++){const g=rings[i],q=1-(l*1.5+i/4)%1;g.visible=true;g.position.copy(m).addScaledVector(d,.15+q*2.6*R*.6);g.lookAt(m);g.scale.setScalar((.18+q*1.1)*R*.62)}};
const confetti=(t,l,x,z,n=40)=>{chc(CONF);for(let i=0;i<n;i++){const c=chips[i],[a,b,d,r]=c.userData,q=(l*.42+b+i*.13)%1;c.visible=true;c.position.set(x+a*2.6+.2*Math.sin(t*3+i),4.6-q*4.6,z+d*1.8);c.rotation.set(t*r*.5,t*r*.4,i);c.scale.set(.9,.35,.9)}};
const sitG=(t,p={},y=0)=>{const a=arm.rotation.y;return gp({t,sit:1,x:arm.position.x+Math.sin(a)*.12,y:.27,z:arm.position.z+Math.cos(a)*.12,ry:a,L:[-.35,.22,-.7],R:[-.35,.22,-.7],hat:1,...p},y)};
const SLP={hx:.3,hz:.22,f:{e:'closed',m:'o'}};
const zz=(l,x,y,z)=>{for(let i=0;i<3;i++){const q=(l*.6+i/3)%1;lab('Z',x+.25+.35*q+.12*Math.sin(q*6),y+q*1.0,z,q<.85?.9:0,{sz:64+60*q,col:'#ffffff'})}};

/* 1 : bâillement géant en plein saut, la caméra est aspirée vers lui en vrille */
shot(1,0,T0(2),(l,u,t)=>{const k=Math.min(1,l/.62),dn=l>.64,d=l-.64,y=dn?0:lp(1.35,2.1,ez(l/.4)),jy=dn?.0:.55*Math.sin(cl((l+.2)/.84)*PI);
 C([lp(3.6,.35,ez(l/.8)),lp(3.3,1.75,ez(l/.8)),lp(7.6,4.3,ez(l/.8))],[lp(.35,.0,ez(l/.7)),lp(1.8,1.45,ez(l/.7)),.6],40,lp(-.42,.02,ez(l/.85))+.02*dec(d,45,6),1);Se(t,{});
 bo({t,x:0,y:jy,z:.75,ry:lp(.35,.08,k),rx:dn?0:lp(-.32,-.08,k),hop:dn?-.18*Math.exp(-d*5):0,...(dn?CLAP:{L:[-2.7+.25*Math.sin(l*30),-.75,-.1],R:[-2.7-.25*Math.sin(l*30),-.75,-.1]}),f:{e:dn?'wide':'closed',br:dn?.6:.9,by:.7,m:'flat'}},y,dn?.75+.12*dec(d,30,5):0);Bo.legs[0].rotation.x=dn?0:-.6+k*.6;Bo.legs[1].rotation.x=dn?0:.5-k*.5;
 const m=yB.at();sitG(t,{hat:0,hx:-.05,ry:arm.rotation.y-.35,L:[-.9,.3,-1],R:[-.9,.3,-1],f:{e:'wide',m:'o',by:.7}});
 if(!dn){pull(m,l,V(.35,.25,1),1.7);grains(m,l+.15,V(1.9,1.3,1.6),30,1.5,1.9);suck(bowl,V(2.2,1.3,1.5),m,.12+l/.6*.85,1.1,4);suck(pil,V(-2.1,1.6,1.7),m,.05+l/.62*.9,.95,5);suck(hatG,V(2.7,2.7,-.6),m,.1+l/.6*.85,1.1,6);suck(gifts[1],V(-2.4,.6,.6),m,l/.64*.92,.8,5)}
 else{pil.visible=bowl.visible=gifts[1].visible=false;puff(V(0,.05,.9),d,{r:1.2,s:.17,n:16,d:.5})}});
/* 2 : un bâillement et c'est le lit : papi et sa brosse à dents */
shot(2,T0(2),T0(2.5),(l,u,t)=>{const v=ez(u),a=ez((l-.2)/.3);C([lp(-.6,.1,v),lp(1.75,1.7,v),lp(6.3,5.6,v)],[.35,1.6,.4],37,lp(.03,-.01,v),1.1);Se(t,{});
 bo({t,x:-.35,z:.9,ry:.25,...CLAP,hx:-.18,hy:.35,f:{e:'wide',m:'flat',br:.8,by:.7,gx:.5,gy:-.4}},0,.75);gp({t,x:1.15,z:.35,ry:-.5,lean:.16,hx:.1,L:[-1.75+.12*Math.sin(l*14)*a,.1,-.35],R:[-.1,.6,-1.5],f:{e:'half',m:l>.6?talk(l,'open','flat'):'flat',br:-.7}});
 const h=hold(Gr,1);brush.visible=true;brush.position.set(h.x,h.y+.3,h.z+.05);brush.rotation.set(.1,-.3,-.15+.1*Math.sin(l*14));brush.scale.setScalar(1.25)});
/* 2.5 : il n'a jamais vu minuit, l'horloge géante marque neuf heures */
shot(2.5,T0(2.5),T0(3),(l,u,t)=>{const v=ez(u);C([lp(-1.9,-1.6,v),lp(1.2,1.5,v),lp(4.6,3.5,v)],[S.CKX+.1,lp(2.45,2.6,v),-3.6],42,-.03,1);Se(t,{});sofa.position.x=2.0;cus.forEach(c=>c.visible=false);
 bo({t,x:-1.1,z:-2.3,ry:-.5,L:[-2.5,-.5,-.2],R:[-2.5,-.5,-.2],hx:-.32,hy:-.1,hop:.05*Math.abs(Math.sin(l*9)),f:{e:'wide',m:'smile',br:.7,by:.7,gy:-.4}})});
/* 3 : derrière un oreiller */
shot(3,T0(3),T0(3.5)-.18,(l,u,t)=>{const v=ez(u),k=ez((l-.55)/.3),g=cl((l-.85)/.28);C([lp(-.9,-.4,v),1.75,lp(5.3,4.4,v)],[-.55,1.45,.2],37,.03,1.12);Se(t,{h:9.6});cus[0].visible=false;const y=1.5*k;
 bo({t,x:-.55,z:.55,ry:.1,L:[-1.45,-.18,-.5],R:[-1.45,-.18,-.5],hx:-.12*k,f:{e:k>.5?'closed':'open',m:'smile',br:.7,gx:.6}},y);const m=yB.at(),a=V(-.52,1.36,1.62);if(g>0)suck(pil,a,m,.3+g*.7,.9,1.2);else{put(pil,a.x,a.y+.03*Math.sin(l*30)*k,a.z-.1*k,.05,.9);pil.scale.z=1-.4*k}if(k>.3)pull(m,l,V(.1,.1,1),1.2,k);
 gp({t,x:1.7,z:-.9,ry:-.6,...DOWN,f:{e:'half',m:'flat',br:-.3,gx:-.4}})});
/* 3.5 : plus d'oreiller */
shot(3.5,T0(3.5)-.18,T0(4),(l,u,t)=>{const v=ez(u);C([lp(-.1,-.25,v),1.65,lp(4.5,4.1,v)],[-.5,1.45,.3],35,-.02,1.1);Se(t,{h:9.6});cus[0].visible=false;
 bo({t,x:-.55,z:.55,ry:.12,L:[-.55,.3,-1.0],R:[-.55,.3,-1.0],hz:.08,f:{e:l%1.2<.12?'closed':'wide',m:'flat',br:.6,by:.6}},0,.7*(1-ez((l-.6)/.25)));gp({t,x:1.35,z:-.6,ry:-.6,lean:.1,...DOWN,f:{e:'wide',m:'o',by:.6,gx:-.5}});
 chc(['#ffffff','#fff6dc','#ffffff','#ffe9a0']);for(let i=0;i<16;i++){const c=chips[i],[a,b,d,r]=c.userData,q=cl(l/1.5);c.visible=true;c.position.set(-.55+a*1.2+.15*Math.sin(l*4+i),2.9-(q*1.9+b*.7),.9+d*.7);c.rotation.set(Math.sin(l*3+i),i,l*2);c.scale.set(1.1,.25,.6)}});
/* 4 : dans le placard ; papi passe derrière avec un balai (indice) */
const clo=(t,l,k)=>{const m=yB.at();liv.coats.forEach((c,i)=>{const g=cl((l-.72-i*.09)/.34);if(g>0)suck(c,V(...c.home),m,g,1,2);else c.rotation.x=.45*k*Math.sin(l*18+i)+.5*k})};
const sneak=(t,x,z)=>{gp({t,x,z,ry:Q-.35,walk:t*8,wa:.7,lean:.18,L:[-1.0,.1,-.9],R:[-.5,.1,-1.2],f:{e:'open',m:'smile',gx:.5}});const h=hold(Gr,1);put(broom,h.x,h.y+.2,h.z+.1);broom.rotation.set(0,0,-.6);broom.scale.setScalar(.95)};
shot(4,T0(4),T0(4.5)-.12,(l,u,t)=>{const v=ez(u),k=ez((l-.45)/.3);C([lp(-3.1,-3.6,v),lp(1.9,1.8,v),lp(2.6,1.5,v)],[lp(-3.8,-4.0,v),lp(1.9,2.0,v),-4],42,lp(.04,-.02,v),1);Se(t,{h:9.6,cl:1});
 bo({t,x:S.CLX+.1,y:.14,z:-3.85,ry:.15,...(k>.3?{L:[-2.5,-.25,-.4],R:[-2.5,-.25,-.4]}:{L:[-1.2,.35,-.5],R:[-1.2,.35,-.5]}),hx:-.15*k,f:{e:k>.4?'closed':'wide',m:'flat',br:.6,by:.5,gx:k?0:.6}},1.6*k);pull(yB.at(),l,V(.2,.7,.75),1.15,k);clo(t,l,k)});
/* 4.5 : plus de manteaux */
shot(4.5,T0(4.5)-.12,T0(5),(l,u,t)=>{const v=ez(u);C([lp(-3.3,-2.9,v),1.9,lp(2.2,3.0,v)],[lp(-3.9,-3.4,v),1.85,-4],43,-.02,1);Se(t,{h:9.6,cl:1,nc:1,sw:.5*Math.exp(-l*1.2)});sofa.position.x=1.6;cus.forEach(c=>c.visible=false);
 bo({t,x:S.CLX+.15,y:.14,z:-3.75,ry:.3,L:[-.3,.3,-1.0],R:[-.3,.3,-1.0],f:{e:l%1<.12?'closed':'wide',m:'none',br:.5,by:.6,gx:.5}},0,.8);sleeve(1);sneak(t,lp(-2.7,-1.5,u),-2.6)});
const SL=(()=>{const g=new T.Group(),c='#ff8a2a';mk(g,.62,.08,.09,c,.5,-.24,0,.03);mk(g,.44,.08,.09,c,.33,-.1,0,.03).rotation.z=-.62;mk(g,.44,.08,.09,c,.67,-.1,0,.03).rotation.z=.62;g.children[1].rotation.z=.62;g.children[2].rotation.z=-.62;mk(g,.05,.16,.05,'#e8e8f0',.5,.1,0,.02);mk(g,.16,.05,.05,'#e8e8f0',.55,.2,0,.02);g.visible=false;sc.add(g);return g})();
/* le cintre qui dépasse de sa bouche */
const sleeve=(k,w=0)=>{SL.visible=k>.05;Bo.head.updateWorldMatrix(true,false);SL.position.copy(Bo.head.localToWorld(V(-.12+.45*k-.45,.16,.6)).lerp(Bo.head.localToWorld(V(.0,.16,.6)),1));Bo.head.getWorldQuaternion(SL.quaternion);SL.rotateY(-.35);SL.rotateZ(-.35+w);SL.scale.setScalar(KS*1.25*Math.max(.05,k))};
/* 5 : « tu es fatigué ? » (papi aussi, ça se voit) */
shot(5,T0(5),T0(5.5),(l,u,t)=>{const v=ez(u);C([lp(.2,.05,v),lp(1.9,1.75,v),lp(5.6,4.9,v)],[.1,1.65,0],36,.02,1.1);Se(t,{h:9.6});bo({t,x:-.6,z:.4,ry:.7,...DOWN,hx:-.22,f:{e:'wide',m:'none',br:.5,by:.6,gx:.4,gy:-.4}},0,.7);sleeve(1,.25*Math.sin(l*6));
 gp({t,x:.85,z:.15,ry:-.8,lean:.34,hx:-.05,hz:-.08,L:[-.2,.2,-.6],R:[-.6,.2,-1.1],f:{e:'half',m:l>.55?talk(l,'open','flat'):'flat',br:.4,by:.3,gx:-.4}});put(broom,1.75,1.55,.05);broom.rotation.z=-.12});
/* 5.5 : « non non » */
shot(5.5,T0(5.5),T0(6),(l,u,t)=>{const v=ez(u),q=l<.55?1:0,s=cl((l-.6)/.22);C([lp(-.35,-.5,v),1.55,lp(3.9,3.4,v)],[-.55,1.42,.3],35,-.03,1.1);Se(t,{h:9.6});bo({t,x:-.6,z:.4,ry:.12,L:[-.1,.45,-.3],R:[-.1,.45,-.3],hy:.6*Math.sin(l*17)*(1-s),f:{e:s>=1?'happy':'closed',m:s>=1?'grin':'none',br:.4,by:.4}},0,.5*(1-s));sleeve(1-s,.4*Math.sin(l*17+1));gp({t,x:1.25,z:-.75,ry:-.6,L:[-.2,.2,-.6],R:[-.1,.1,-.3],f:{e:'half',m:'flat',br:-.4,gx:-.5}});put(broom,1.8,1.55,-.7);broom.rotation.z=-.12});
/* 6 : le chat se cramponne */
shot(6,T0(6),T0(6.5),(l,u,t)=>{const v=ez(u),k=ez(l/.25);C([lp(.9,.5,v),lp(1.8,1.7,v),lp(7.6,6.9,v)],[.22,1.5,.3],38,lp(-.05,.03,v),1.08);Se(t,{h:10.4});sofa.position.x=-1.2;cus.forEach(c=>c.visible=false);put(arm,2.05,0,.75,-.5,1.05);lam.visible=false;
 bo({t,x:-1.0,z:.55,ry:Q-.55,L:[-2.6,-.4,-.3],R:[-2.6,-.4,-.3],hx:-.1,f:{e:'closed',br:.9,by:.6}},1.75*k);const m=yB.at();pull(m,l,V(1,.12,.25),1.5,k);grains(m,l,V(2.2,1.4,.8),18,1.3,1.4);
 cat.visible=true;cat.pose({t,eye:1.5,hx:.05,hy:-1.15,tail:Math.sin(l*20)*.2});const w=.05*Math.sin(l*38);cat.position.set(.62,1.05+w,1.15);cat.rotation.order='YXZ';cat.rotation.set(-.06+w,Q-.12,0);cat.scale.setScalar(1.2);cat.children[0].children.forEach(()=>{});catL.forEach((g,i)=>g.rotation.x=i<2?-1.5+.1*Math.sin(l*30+i):1.45+.25*Math.sin(l*24+i))});
const catL=cat.children[0].children.filter(o=>o.isGroup).slice(0,4);
/* 6.5 : il retient le suivant, puis tout part. Papi est à l'horloge, de dos */
const WX=wt(6.5,'that')-T0(6.5)-.32;
shot(6.5,T0(6.5),T0(7),(l,u,t)=>{const h=l<WX,d=l-WX,g=cl(d/.2),v=ez(l/WX);if(h)C([lp(.7,.4,v),1.7,lp(5.4,4.6,v)],[lp(.35,.45,v),1.5,.5],36,lp(.02,-.03,v)+.006*Math.sin(l*50)*v,1.1);else C([lp(.5,1.1,ez(d)),lp(1.7,2.4,ez(d)),lp(4.4,8.2,ez(d/.5))],[.2,1.75,0],40,.03+.012*Math.sin(l*47),1);
 Se(t,{h:10.4});const j=.03*Math.sin(l*60)*(h?v:1);if(h){bo({t,x:.75+j,z:.7,ry:.05,...CLAP,hop:.1*v,f:{e:'wide',m:'wavy',br:.9,by:.9}},0,lp(.5,2.1,v));if(l>.4)sweatOn(Bo,t)}
 else{bo({t,x:.75,z:.7,ry:.05,rx:-.12,L:[-2.7,-.8,-.1],R:[-2.7,-.8,-.1],f:{e:'closed',br:1,by:.8}},2.5*g);const m=yB.at(),D=1.25;pull(m,l,V(.2,.25,1),2.2);grains(m,l,V(1.5,1.8,2),30,2.6,1.6);
  suck(liv.tree,V(-2.05,0,-4),m,d/1.15,1,2.5);suck(lam,V(1.75,0,-2.5),m,d/.95,1,3);suck(cus[0],V(-2,1.15,-1.9),m,d/.6,.8,5);suck(cus[1],V(.85,1.15,-1.9),m,(d-.1)/.6,.8,5);gifts.forEach((q,i)=>suck(q,V(-2.9+i*.8,0,-3.3),m,(d-.15-i*.12)/.8,.8,5));sofa.position.z=-1.9+.45*ez(d/1.4);sofa.position.x+=.03*Math.sin(l*50);arm.position.x-=.5*ez(d/1.4);arm.rotation.z=.12*Math.abs(Math.sin(l*16));
  suck(hatB,V(3.2,2.2,1.6),m,(d-.2)/.7,1,6)}
 gp({t,x:-.95,z:-4.05,ry:PI-.15,L:[-2.5,.1,-.2],R:[-2.3,.1,-.3],f:{}});put(broom,-.75,3.0,-4.3,0,.6);broom.rotation.z=PI+.25});
/* 7 : minuit ! rideaux fermés */
const M7=wt(7,'midnight')-T0(7);
shot(7,T0(7),T0(8),(l,u,t)=>{const h=l<M7-.05,d=l-M7;if(h){const v=ez(l/M7);C([S.CKX+lp(.9,.25,v),lp(2.9,3.4,v),lp(.6,-1.3,v)],[S.CKX,S.CKY-.1,-5],40,.03,1);Se(t,{h:11.8+.2*ez(l/(M7-.08)),cu:1,nt:1});return}
 const v=ez(d/1.2),j=Math.abs(Math.sin(d*7.5));C([lp(.2,.6,v),lp(1.5,1.9,v),lp(5.2,6.4,v)],[-.05,1.85,0],39,lp(-.05,.02,v),1.08);Se(t,{h:12,cu:1,nt:1});lam.visible=false;cus.forEach(c=>c.visible=false);
 bo({t,x:-.75,y:.55*j,z:.6,ry:.2,hat:1,L:[-2.75,-.6,-.1],R:[-2.75,-.6,-.1],f:{e:'happy',m:'open',by:.6}});gp({t,x:.75,y:.2*Math.abs(Math.sin(d*7.5+.7)),z:.3,ry:-.2,hat:1,L:[-2.75,-.55,-.1],R:[-2.75,-.55,-.1],f:{e:'happy',m:'open',by:.6}});confetti(t,d,0,.6)});
/* 8 : la danse, le garçon sur les épaules */
shot(8,T0(8),T0(9),(l,u,t)=>{const v=ez(u),a=.35*Math.sin(l*4.2),b=.07*Math.abs(Math.sin(l*8.4));C([lp(-1.4,.9,v),lp(1.7,2.0,v),6.6],[0,2.35,.2],43,lp(.04,-.03,v),1);Se(t,{h:12.03,cu:1,nt:1});lam.visible=false;cus.forEach(c=>c.visible=false);
 gp({t,x:a*.8,z:.3,ry:a,hop:b,walk:l*8.4,wa:.5,tz:a*.25,L:[-1.9,.2,-1.0],R:[-1.9,.2,-1.0],f:{e:'happy',m:'open',by:.4}});bo({t,sit:1,x:a*.8-a*.55,y:1.72+b*1.0,z:.1,ry:a,rz:-a*.25,hat:1,L:[-2.7,-.7+.25*Math.sin(l*12),-.1],R:[-2.7,-.7-.25*Math.sin(l*12),-.1],f:{e:'happy',m:'open',by:.6}});confetti(t,l+1.2,0,.6)});
/* 9 : au lit ; dehors, des gens comptent */
const O9=wt(9,'outside')-T0(9),Bd=(t,l,o={})=>{light('bedn',-.5,1,-.5);rm.visible=city.visible=true;city.num(o.n??null,o.nx,o.ny,o.nz,o.ns)};
shot(9,T0(9),T0(10),(l,u,t)=>{const v=ez(u),q=ez((l-O9)/.3);C([lp(.9,.3,v),lp(3.0,2.5,v),lp(5.4,4.6,v)],[lp(-1.4,-.9,v),lp(1.45,1.7,v),-1.9],40,lp(-.03,.02,v),1);Bd(t,l,{n:10,nx:9.5,ny:5.6,nz:-24,ns:1.1});rm.quilt.visible=true;
 bo({t,sit:1,nl:1,x:-1.6,y:.55+.04*q,z:-1.95,ry:lp(.15,.75,q),rx:lp(-.32,0,q),hat:1,hz:.12*(1-q),L:[-.4,.1,-.8],R:[-.4,.1,-.8],f:q<.5?{e:'closed',m:'smile',br:.3}:{e:'wide',m:'o',br:.5,by:.8,gx:.4}})});
/* 10 : le vrai compte à rebours */
const N9=wt(10,'nine');
shot(10,T0(10),T0(11),(l,u,t)=>{const v=ez(u),n=t<N9-.05?10:9;C([lp(.9,1.1,v),lp(2.3,2.45,v),lp(2.6,1.7,v)],[1.6,2.65,-4],40,.02,1);Bd(t,l,{n,nx:3.2,ny:5.4,nz:-19,ns:.95+.1*Math.max(0,dec(t-(n===10?T0(10):N9),18,6))});bo({t,x:.75,z:-1.7,y:.25,ry:PI-.35,hat:1,L:[-2.2,-.5,-.3],R:[-2.2,-.5,-.3],hx:.05,f:{e:'wide',m:'o'}})});
/* 11 : papi avait avancé l'horloge */
const M11=wt(11,'moved')-T0(11);
shot(11,T0(11),T0(12),(l,u,t)=>{const v=ez(u),q=ez((l-M11+.1)/.6),a=-(9+3*q)/12*2*PI;FLS=Math.max(0,1-l/.18);C([S.CKX+lp(2.3,1.9,v),lp(2.2,2.6,v),lp(.9,.1,v)],[S.CKX+.25,2.65,-4.6],44,.02,1);Se(t,{h:9+3*q,nt:1});liv.time(9+3*q);sofa.visible=false;cus.forEach(c=>c.visible=false);lam.visible=false;gifts[1].visible=false;
 const tx=S.CKX+Math.sin(-a)*.4,ty=S.CKY+Math.cos(a)*.4;put(gifts[0],S.CKX+.85,0,-3.75,.1,1.3);
 gp({t,x:S.CKX+.85,y:.62,z:-3.75,ry:-2.35+.5,hx:-.2,hy:.6*ez((l-M11-.55)/.25),L:[-2.35,.0,-.2],R:[-2.0,.2,-.4],f:{e:l>M11+.7?'wink':'half',m:'smile',br:.2}},0);
 const h=hold(Gr,1),e=V(tx,ty,-4.62),dv=e.clone().sub(h),L0=dv.length();broom.visible=true;broom.position.copy(h).addScaledVector(dv,.5);broom.quaternion.setFromUnitVectors(V(0,-1,0),dv.clone().normalize());broom.scale.set(.8,L0/2.6,.8)});
/* 12 : il court vers la baie */
const NP={nx:4.4,ny:5.2,nz:-22,ns:1.0};
shot(12,T0(12),T0(13),(l,u,t)=>{const v=ez(u),k=cl(l/.85),q=ez((l-.75)/.3),x=lp(-2.8,1.95,k),z=lp(1.2,-3.6,ez(k)),n=l<1.15?8:7;C([lp(-.6,1.3,v),lp(2.1,2.0,v),lp(4.4,1.2,v)],[lp(.4,2.9,ez(l/.9)),lp(1.6,2.5,v),-4.5],42,lp(-.05,.02,v),1);Se(t,{x:1,h:3,nt:1,n,...NP,sl:q});sofa.position.x=-1.9;cus.forEach(c=>c.visible=false);lam.visible=false;arm.visible=false;
 bo({t,x,y:.05*q,z,ry:lp(2.0,PI-.35,k),walk:k<1?l*24:null,wa:1.3,lean:.2*(1-q),hat:1,...(q>.2?{L:[-1.4,.75,-.2],R:[-1.4,.75,-.2]}:{}),f:{e:'wide',m:'open'}});if(k<1)puff(V(x-.3,.05,z+.4),(l*2.4)%1*.4,{r:.5,s:.13,n:10,d:.4})});
/* 13 : mais papi dort, avec son chapeau */
shot(13,T0(13),T0(14),(l,u,t)=>{const v=ez(u);C([lp(1.7,2.0,v),lp(1.9,1.75,v),lp(3.6,2.7,v)],[2.95,1.75,-1.2],41,lp(.03,0,v),1);Se(t,{x:2,h:3,nt:1,n:l<.8?7:6,...NP,nx:1.3,ny:6.6,sl:1});sofa.position.x=-1.9;cus.forEach(c=>c.visible=false);lam.visible=false;sitG(t,{...SLP,br:.05*Math.sin(l*4)});zz(l,3.2,2.25,-1);cat.visible=true;cat.pose({t,sit:1,hx:.3,tail:.2*Math.sin(t*3)});cat.rotation.set(0,-.7,0);cat.scale.setScalar(1);cat.position.set(4.55,0,-.2)});
/* 14 : il revient */
shot(14,T0(14),T0(15),(l,u,t)=>{const v=ez(u),q=ez((l-.35)/.35),w=l>.7;C([lp(2.1,2.3,v),lp(1.5,1.6,v),lp(1.1,1.7,v)],[2.35,lp(1.85,1.7,v),-4.2],41,-.02,1);Se(t,{x:1,h:3,nt:1,n:l<.6?6:5,...NP,nx:5.6,ny:6.8,sl:1});arm.visible=false;sofa.position.x=-1.9;cus.forEach(c=>c.visible=false);lam.visible=false;
 const z=-3.7+(w?(l-.7)*2.6:0);bo({t,x:1.75,z,ry:lp(PI-.4,.25,q),walk:w?l*20:null,hat:1,...(w?{}:DOWN),f:{e:'open',m:q>.6?'smile':'sad',br:.8,gx:.3}})});
/* 15 : il pousse le fauteuil vers la baie */
shot(15,T0(15),T0(16),(l,u,t)=>{const v=ez(u),x=lp(-.9,.9,l/2.2),z=lp(.9,.1,l/2.2);C([x+lp(1.5,.9,v),1.9,z+lp(5.0,4.5,v)],[x+.05,1.5,z-.3],39,lp(-.03,.03,v),1.05);Se(t,{x:0,h:3,nt:1,n:l<1.2?5:4,...NP,nx:4.2,ny:6.4,sl:1});sofa.position.set(-3.6,0,-2.2);cus.forEach(c=>c.visible=false);lam.visible=false;put(arm,x+.5,.03*Math.abs(Math.sin(l*17)),z-.1,.35);
 sitG(t,{...SLP,hz:.25+.06*Math.sin(l*17)});bo({t,x:x-.85,z:z+.15,ry:Q-.75,lean:.35,hx:-.3,hy:-.3,walk:l*15,wa:.9,hat:1,L:[-1.35,.05,-.1],R:[-1.35,.05,-.1],f:{e:l%1.4<.14?'closed':'open',m:talk(l,'open','smile'),br:-.3,by:.4}});for(let k=0;k<2;k++)puff(V(x-1.1,.05,z+.3),(l*2+k*.5)%1*.4,{r:.45,s:.12,n:9,k0:k*10,d:.4})});
/* 16 : il le secoue */
const bay=(t,n,o={})=>{Se(t,{x:2,z:-2,h:3,nt:1,n,...NP,nx:3.2,ny:7.4,nz:-26,ns:1.15,sl:1,...o});sofa.position.x=-1.9;cus.forEach(c=>c.visible=false);lam.visible=false;put(arm,3.35,0,-2.9,-.25)};
shot(16,T0(16),T0(17),(l,u,t)=>{const v=ez(u),w=Math.sin(l*24);C([lp(2.0,2.2,v),lp(1.75,1.85,v),lp(2.7,2.1,v)],[2.85,1.85,-3],39,-.02,1);bay(t,l<.95?3:2);sitG(t,{...SLP,rz:.05*w,hz:.2+.18*w,hx:.25});bo({t,x:2.25,z:-2.35,ry:.95,hat:1,lean:.12,L:[-1.35,-.1+.12*w,-.15],R:[-1.35,-.1-.12*w,-.15],f:{e:'wide',m:talk(l,'shout','open'),br:.6,by:.6,gx:.5}})});
/* 17 : il ouvre les yeux */
shot(17,T0(17),T0(18),(l,u,t)=>{const v=ez(u),A=wt(17,'opened')-T0(17)+.1,q=l>A;C([lp(2.75,2.85,v),lp(1.75,1.8,v),lp(.9,.4,v)],[3.05,1.78,-2.9],36,.02,1);bay(t,2,{nx:.1,ny:7.4});sitG(t,{hx:q?-.02:.25,hz:q?.03:.2,f:q?{e:l>A+.45?'wide':'half',m:'smile',br:.5,by:.6,gx:-.4}:SLP.f});bo({t,x:2.3,z:-2.55,ry:.85,hat:1,L:[-.7,.1,-.5],R:[-.4,.1,-.5],f:{e:'wide',m:q?'open':'o',br:.6,by:.7,gx:.5}})});
/* 18 : et il ouvre la bouche. Tout part vers lui, coupé à « 1 » */
shot(18,T0(18),TM.dur+1,(l,u,t)=>{const D=TM.dur-T0(18),A=wt(18,'opened')-T0(18),k=cl((l-A)/(D-A)),g=ez((l-A)/.35),y=g*lp(1.0,2.5,k),s=ez((l-A-.2)/.4);C([lp(2.35,2.0,k),lp(1.75,1.95,k),lp(1.6,4.9,ez(k*1.4))],[lp(3.0,2.2,ez(k*1.4)),lp(1.8,2.05,k),-3],41,.012*Math.sin(l*50)*s+lp(0,.05,k),1);bay(t,l<A+.25?2:1,{nx:1.2,ny:lp(8.0,5.6,ez(k*1.4))});put(lam,.62,0,-2.2);lam.rotation.z=-.12*s+.02*Math.sin(l*40)*s;
 sitG(t,{hx:-.12*g,rx:-.05*g,L:g>.3?[-2.6,-.7,-.2]:[-.35,.22,-.7],R:g>.3?[-2.6,-.7,-.2]:[-.35,.22,-.7],hat:1,f:{e:g>.3?'closed':'half',m:'smile',br:.9,by:.6}},y);const m=yG.at();if(g>.3){pull(m,l,V(-.45,.1,1),1.9,g);grains(m,l,V(.6,1.8,.6),28,2.2,1.5);const L2=l-A-.3;suck(cus[0],V(-.6,1.4,1),m,L2/.9,.8,5);suck(gifts[0],V(.8,.6,1.4),m,(L2-.2)/.9,.8,5);suck(pil,V(.2,3.2,.6),m,(L2-.4)/.9,.9,5);suck(bowl,V(4.6,1,1.2),m,(L2-.3)/.9,1,4)}
 const f=.05*Math.sin(l*40)*s;if(s<.05)bo({t,x:2.25,z:-2.4,ry:.85,hat:1,L:[-1.2,.3,-.6],R:[-1.2,.3,-.6],f:{e:'wide',m:'o',br:.8,by:.8}});else{bo({t,x:lp(2.2,2.58,s),y:lp(0,1.15,s)+f,z:lp(-2.4,-1.95,s),ry:lp(.85,.12,s),rz:1.62*s,L:[-2.95,-.1,-.05],R:[-2.95,-.1,-.05],f:{e:'wide',m:'shout',br:.8,by:.8}});Bo.legs[0].rotation.x=.3*Math.sin(l*34);Bo.legs[1].rotation.x=-.3*Math.sin(l*34)}});
/* frame */
const o=document.getElementById('o'),O=o.getContext('2d'),sm=document.createElement('canvas');sm.width=135;sm.height=240;const sx=sm.getContext('2d');
const vig=O.createRadialGradient(W/2,H*.47,H*.3,W/2,H*.5,H*.66);vig.addColorStop(0,'rgba(20,8,35,0)');vig.addColorStop(1,'rgba(20,8,35,.2)');
const keep=new Set([hemi,sun,sun.target,fill,fill.target,pt,pt2]);
const dtx=(s,x,y,z,f,lw=34)=>{O.save();O.translate(x,y);O.font=`${z}px LG`;O.textAlign='center';O.lineJoin='round';O.lineWidth=lw;O.strokeStyle='#15110d';O.strokeText(s,0,0);O.fillStyle=f;O.fillText(s,0,0);O.restore()};
window.frame=t=>{const s=SH.find(s=>t>=s.a&&t<s.b)||SH[SH.length-1];const l=t-s.a,u=cl(l/(s.b-s.a));sc.children.forEach(c=>{if(!keep.has(c))c.visible=false});LAB=null;LABS=[];FLS=0;SPL=null;s.f(l,u,t);
 O.globalCompositeOperation='source-over';O.globalAlpha=1;
 ren.render(sc,cam);O.drawImage(ren.domElement,0,0,W,H);
 // écran partagé : la bande centrale de chaque vue occupe une moitié de l'image
 if(SPL){const e=ren.domElement,q=e.height/4;O.drawImage(e,0,q,e.width,q*2,0,0,W,H/2);SPL();ren.render(sc,cam);O.drawImage(e,0,q,e.width,q*2,0,H/2,W,H/2);O.fillStyle='#ffffff';O.fillRect(0,H/2-9,W,18)}
 sx.filter=night?'brightness(.75) contrast(2) blur(3px)':'brightness(.62) contrast(2) blur(3px)';sx.drawImage(o,0,0,135,240);O.globalCompositeOperation='screen';O.globalAlpha=night?.22:.1;O.imageSmoothingQuality='high';O.drawImage(sm,0,0,W,H);O.globalAlpha=1;O.globalCompositeOperation='source-over';
 O.fillStyle=vig;O.fillRect(0,0,W,H);
 if(FLS>0){O.globalAlpha=FLS*.92;O.fillStyle='#ffffff';O.fillRect(0,0,W,H);O.globalAlpha=1}
 if(LAB&&LAB[1]>0){O.save();const q=bk(LAB[1]);O.translate(W/2,360);O.scale(q,q);dtx(LAB[0],0,0,104,'#fff',30);O.restore()}
 LABS.forEach(q=>{const v=q.v.clone().project(cam),z=q.sz||120;O.font=`${z}px LG`;const hw=O.measureText(q.txt).width/2+30,x=cl((v.x+1)/2*W,hw,W-hw),y=cl((1-v.y)/2*H,z+110,H-500);O.save();O.translate(x,y);const s=bk(q.p);O.scale(s,s);O.rotate(-.05);dtx(q.txt,0,0,z,q.col||'#7dff5a',z*.28);O.restore()});
 const w=WD.find(w=>t>=w.a&&t<w.b);if(w){const q=.8+.2*bk(sg(t,w.a,w.a+.1));O.save();O.translate(W/2,(CY[s.id]||1600));O.scale(q,q);dtx(w.w.replace(/[.,!?]+$/,''),0,0,104,'#ffff2e',40);O.restore()}
};
window.SH=SH.map(({id,a,b})=>({id,a,b}));window.DUR=TM.dur;frame(.1);window.ready=true;
