import * as T from 'three';import * as L from './lib.js';import * as S from './suburb.js';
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
const st0=add(S.makeStreet2()),steps=add(S.makeSteps()),car=add(S.makeCar()),dog=add(S.makeDog()),cones=[0,1,2].map(()=>add(S.makeCone())),CR=[...Array(9)].map((_,i)=>add(S.makeCrater(i)));
seed(5);const clouds=[];for(let i=0;i<14;i++){const b=new B();for(let k=0;k<5;k++)b.box(rr(-4,4),rr(-.6,.8),rr(-1.5,1.5),rr(3.5,6),rr(1.3,2.2),rr(2.5,4),'#ffffff',{r:.55});const o=b.build(false);o.traverse(m=>{if(m.isMesh){m.material=new T.MeshStandardMaterial({color:0xffffff,roughness:1,emissive:0xffffff,emissiveIntensity:.3,fog:false});m.receiveShadow=false}});o.position.set(rr(-46,46),rr(25,42),i%3?rr(-85,-50):rr(50,75));o.userData.x=o.position.x;sc.add(o);clouds.push(o)}
/* actors */
const SK='#d79a6a';
const Dd=makeChar({skin:SK,shirt:'#3f74d8',sleeve:'#3f74d8',pants:'#4a4058',shoe:'#7a4a2c',hair:'short',hc:'#3a2216',brow:'#3a2216'});mk(Dd.head,.92,.13,.22,'#3a2216',0,.03,.33,.05);for(const s of[-1,1])mk(Dd.head,.08,.42,.3,'#3a2216',s*.445,.22,.28,.035);mk(Dd.head,.3,.055,.05,'#3a2216',0,.315,.415,.02);
for(const s of[-1,1])mk(Dd.tor,.16,.84,.54,'#2f5ab8',s*.2,.43,.005,.02);for(const y of[.2,.55])mk(Dd.tor,.935,.12,.535,'#2f5ab8',0,y,0,.03);mk(Dd.tor,.4,.2,.08,'#ffffff',0,.82,.25,.03);
const By=makeChar({skin:SK,shirt:'#ffd02e',sleeve:'#ffd02e',hood:'#f0b010',pants:'#e8483c',shoe:'#ffffff',hair:'curly',hc:'#5a3018',brow:'#4a2612',fr:1});
const ALL=[Dd,By];ALL.forEach(c=>sc.add(c.root));
const fingers=(c,i)=>{const e=c.arms[i].e;for(let k=0;k<4;k++)mk(e,.062,.14,.13,c.o.skin,-.105+k*.07,-.5,0,.028);mk(e,.08,.17,.12,c.o.skin,(i?-1:1)*.19,-.4,0,.03).rotation.z=(i?1:-1)*-.6};
for(const c of ALL){fingers(c,0);fingers(c,1)}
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
const C=(a,b,f=40,r=0,K=1.3)=>{a=a.map((v,i)=>b[i]+(v-b[i])*K);cam.position.set(...a);cam.up.set(0,1,0);cam.fov=f*1.27;cam.updateProjectionMatrix();cam.lookAt(...b);if(r)cam.rotateZ(r);cam.updateMatrixWorld()};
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
let FLS=0;const ry0=Math.PI,PC=['#f1dcc0','#e2c7a5','#b98a62','#f8e6cd'],LC=['#5fae4e','#f0a03a','#ef7f3a','#8cc63f'];
const dd=p=>Dd.pose({s:1.18,L:[-1.12,.02,-.5],R:[-.25,-.1,-.9],...p,f:p.nb?p.f:blink(p.t+.6,p.f||{})});
// le garçon dans les bras : parent = torse du père. a : inclinaison (tête à gauche de l'image), rx : visage tourné vers le haut
const lay=(p={})=>{legx(.23);Dd.tor.add(By.root);const s=.66,e=new T.Euler(p.rx??-.32,p.ry||0,p.a??1.2,'YXZ'),v=V(0,1.25*s,0).applyEuler(e);By.pose({s,x:(p.x??.1)-v.x,y:(p.y??.36)-v.y,z:(p.z??.66)-v.z,rx:e.x,ry:e.y,rz:e.z,t:p.t,hx:p.hx,hy:p.hy,hz:p.hz??-.35,L:p.L||[-.2,.12,-.3],R:p.R||[-.5,.25,-.9],f:p.f||{e:'closed',m:'smile'}});const k=p.k||0;By.legs[0].rotation.x=(p.lg??-.55)+k;By.legs[1].rotation.x=(p.lg??-.55)-.15-k};
const legx=q=>By.legs.forEach((l,i)=>l.position.x=(i?1:-1)*q);
const free=p=>{legx(.23);sc.add(By.root);By.pose({s:.8,...p,f:p.nb?p.f:blink(p.t+.3,p.f||{})})};
const SN=(l,a,d=.9)=>cl((l-a)/d); // avancée d'un ronflement
const snf=q=>q<=0||q>=1?{e:'closed',m:'smile'}:q<.45?{e:'closed',m:'o',by:.5}:{e:'closed',m:q%.16<.08?'open':'o',by:.2};
const Se=(t,x,y,z,o={})=>{light(o.l||'gold',x,y,z);st0.visible=true;st0.home.visible=cam.position.z>z;steps.visible=true;car.visible=true;car.position.set(-.3,-.05,S.CARZ);car.door(o.door??1);const b=o.bump||0;car.q.position.y=b*.28;car.q.rotation.x=b*.07;car.q.rotation.z=b*.05;for(let i=0;i<3;i++)steps.brk(i,(o.brk||0)>i?1:0);sky(t);(o.cr||[]).forEach((c,i)=>CR[i].set(c[0],c[1],c[2]??1,c[3]??1))};
const sky=t=>clouds.forEach(c=>{c.visible=true;c.position.x=c.userData.x+t*.8});
const talk=(t,a='open',b='o')=>t%.24<.14?a:b;
const dec=(x,w=50,d=8)=>x>0?Math.sin(x*w)*Math.exp(-x*d):0,bmp=x=>x>0?Math.abs(Math.sin(x*11))*Math.exp(-x*4.5):0;
const leaves=(l,p,o)=>{chc(LC);burst(p,l,o)};
const zz=(q,x,y,z)=>{if(q>0&&q<1)lab('ZZZ',x+q*.25,y+q*.5,z,cl(q*5)*1,{col:'#ffffff',sz:70+60*q})};
const C1=[0,12.2,1,1.0],C2=[0,10.4,1,1.1],C3=[.05,8.9,1,1.25],C4=[0,7.2,1,1.9];
/* 1 : papa le sort de la voiture, le sol cède sous eux */
shot(1,0,T0(2),(l,u,t)=>{chc(PC);const I=.27,q=cl(l/I),im=l-I,sh=dec(im,62,7)*.09;C([.15+sh,2.35+sh,lp(7.7,8.35,eo(l/.5))],[.0,1.35,12.4],40);Se(t,0,1,12,{cr:[[0,12.2,cl(im/.08),1.25]],bump:im>0?bmp(im):.6*(1-q)});
 const y=im<0?lp(.55,.0,q*q):-.42*eo(im/.07);dd({x:0,z:lp(12.75,12.2,q),y,ry:ry0,rx:im<0?-.16*(1-q):.0,lean:im>0?.2*Math.exp(-im*3):-.12,t,nb:1,L:im<0?[lp(-2.2,-1.1,q),.25,-.4]:[-1.12,.02,-.5],R:im<0?[lp(-2.2,-.25,q),.1,-.6]:[-.25,-.1,-.9],hx:im>0?.25*Math.exp(-im*4):0,hz:.04*Math.sin(l*8),f:im<0?{e:'wide',m:'o',by:.6}:im<.6?{e:'closed',m:'teeth',br:-.7}:{e:'open',m:'teeth',br:.6,gy:.3}});
 const w=1-q,o=bk((im-.18)/.16);lay({t,y:lp(1.15,.36,q*q)-(im>0?.12*Math.exp(-im*8):0),a:lp(.45,1.2,q),rx:-.3,z:.68,k:.8*Math.sin(l*24)*w+.35*dec(im,20,5),L:[lp(-2.6,-.2,q)+.5*dec(im,18,5),lp(-.75,.15,q),-.2],R:[lp(-2.5,-.5,q),lp(-.6,.25,q),-.2-.5*q],hy:im>.18?.12:0,hz:-.35+.3*dec(im,22,6),f:im<.18?{e:'closed',m:im<0?'o':'teeth',by:.3}:{e:'one',m:o>.5?'grin':'flat',by:.5}});
 if(im>0){burst(V(0,.2,11.6),im,{n:34,w:2.0,up:3.6,s:1.25,z:-.9});puff(V(0,0,11.7),im,{r:1.7,n:16,s:.24,d:.75})}});
/* 2 : papa baisse les yeux, il referme l'œil juste à temps */
shot(2,T0(2),T0(3),(l,u,t)=>{const v=ez(u);C([-.35+v*.2,2.15,lp(7.9,7.5,v)],[.0,1.55,11.2],37,0,1.45);const k=l*6.5;Se(t,0,1,11,{cr:[C1]});const lk=l>.95;dd({x:0,z:11.5-l*.3,y:.03,ry:ry0,t,walk:k,wa:.5,hx:lk?.34:.02,hy:lk?-.2:.1*Math.sin(l*3),hz:lk?.12:0,f:lk?{e:'open',m:'smile',gx:-.5,gy:.8,br:.4}:{e:'open',m:'smile',gx:.4}});lay({t,k:.12*Math.sin(k),hy:.08,f:l<.85?{e:'one',m:'grin',gx:.6*Math.sin(l*5),gy:-.6}:{e:'closed',m:l<1.15?'flat':'smile',by:l<1.15?.6:0}})});
/* 3 : plan large, le faux ronflement, puis BOUM */
const S1=wt(3,'snore')-T0(3)+.38,B1=S1+.72;
shot(3,T0(3),T0(3)+S1-.1,(l,u,t)=>{const v=ez(u);C([lp(-4.4,-3.7,v),lp(4.0,3.6,v),lp(3.2,4.0,v)],[.2,1.1,12],41,0,1.05);Se(t,0,1,11,{cr:[C1]});const k=l*7;dd({x:0,z:11.2-l*.45,y:.03,ry:ry0-.25,t,walk:k,wa:.6,f:{e:'open',m:'smile'}});lay({t,k:.12*Math.sin(k),f:{e:'one',m:'grin',gy:-.4}})});
shot(3.2,T0(3)+S1-.1,T0(3.5),(l0,u,t)=>{chc(PC);const l=l0+S1-.1,q=SN(l,S1,.72),im=l-B1,sh=dec(im,60,6)*.08;C([-.25+sh,2.0+sh-(im>0?.1:0),im>0?lp(6.6,5.9,eo(im/.2)):6.6],[-.1,1.5,10],im>0?40:36,0,1.42);Se(t,0,1,10,{cr:[C1,[0,10.4,cl(im/.07),1.15]],bump:bmp(im)});dd({x:0,z:10.4,y:im<0?.03:-.5*eo(im/.07),ry:ry0,t,nb:1,lean:im>0?.25*Math.exp(-im*2):0,hx:im>0?.1:.25,hy:im>0?0:-.15,f:im<0?{e:'open',m:'smile',gx:-.4,gy:.6}:{e:'wide',m:'o',br:.6,by:.8}});lay({t,y:.36-(im>0?.16*Math.exp(-im*7):0)+.03*Math.sin(q*3.14),hx:-.18*Math.sin(q*3.14),k:.4*dec(im,20,5),f:im<0?snf(q):{e:'closed',m:'smile'}});zz(q,.85,1.90,10);if(im>0){burst(V(0,.2,9.8),im,{n:34,w:2,up:3.4,s:1.2,z:-.8});puff(V(0,0,9.8),im,{r:1.6,n:14,s:.24})}});
/* 3.5 : lourd comme un frigo */
shot(3.5,T0(3.5),T0(4),(l,u,t)=>{const v=ez(u);C([2.6-v*.3,2.1,5.9],[-.15,1.15,10.3],38);Se(t,0,1,10,{cr:[C1,C2]});const q=Math.sin(l*34)*.012,up=ez((l-.55)/.9);dd({x:q,z:10.4,y:lp(-.5,-.28,up),ry:ry0-.35,t,nb:1,lean:.12+.1*Math.sin(l*7),hx:-.05,f:{e:l%1<.75?'closed':'wide',m:'teeth',br:-.8,bl:.7}});lay({t,y:.3+q*2,k:q*5,f:l>.7?{e:'one',m:'flat',by:.7}:{e:'closed',m:'smile'}});sweatDad(t)});
const sweatDad=t=>{sweat.forEach((m,i)=>{const q=(t*1.6+i/6)%1,s=i%2?1:-1,v=V(s*(.45+q*.5),.75+q*.5-q*q*1.1,.2);Dd.head.localToWorld(v);m.visible=true;m.position.copy(v);m.scale.set(1.3,1.8,1.3)})};
/* 4 : vu de la rue, la maison est loin */
shot(4,T0(4),T0(4.3),(l,u,t)=>{const v=ez(u);C([1.7-v*.2,4.6,18.2-v*.3],[-.1,1.7,5],42,0,1.03);Se(t,0,1,8,{cr:[C1,C2]});const k=l*5;dd({x:0,z:9.9-l*.7,y:.03,ry:ry0,rz:.07*Math.sin(k),t,walk:k,wa:1,lean:.1});lay({t,k:.12*Math.sin(k)})});
/* 4.3 : encore un ronflement */
const S2=wt(4.3,'snored')-T0(4.3),B2=wt(4.3,'again')-T0(4.3)+.75;
shot(4.3,T0(4.3),T0(4.6),(l,u,t)=>{chc(PC);const q=SN(l,S2+.1,B2-S2-.1),im=l-B2,sh=dec(im,60,6)*.1;C([-.55+sh,1.95+sh,im>0?4.3:lp(5.35,5.0,cl(l/B2))],[-.12,im>0?1.2:1.5,8.8],im>0?41:35,0,1.42);Se(t,0,1,9,{cr:[C1,C2,[.05,8.9,cl(im/.07),1.35]],bump:bmp(im)*1.6});dd({x:.05,z:8.9,y:im<0?.03:-.85*eo(im/.08),ry:ry0,t,nb:1,hx:im<0?.3:-.1,hy:-.1,lean:im>0?.15:0,f:im<0?{e:'wide',m:'wavy',br:.9,gx:-.4,gy:.7}:{e:'wide',m:'shout',br:.7,by:.8}});lay({t,y:.36+.05*Math.sin(q*3.14)-(im>0?.15*Math.exp(-im*7):0),hx:-.25*Math.sin(q*3.14),k:.5*dec(im,20,5),f:im<0?snf(q):{e:'closed',m:'smile'}});zz(q,.85,1.95,8.4);if(im>0){burst(V(0,.2,8.2),im,{n:38,w:2.3,up:3.8,s:1.35,z:-.8});puff(V(0,0,8.2),im,{r:1.9,n:18,s:.28})}});
/* 4.6 : plus lourd que la voiture, elle rebondit derrière */
shot(4.6,T0(4.6),T0(5),(l,u,t)=>{const v=ez(u);C([-3.1+v*.3,2.6,4.2],[.1,1.0,10.6],41);const p=l*2.2%1,h=l<1.4?Math.floor(l*2.2):3;Se(t,0,1,10,{cr:[C1,C2,C3],bump:Math.sin(p*3.14)*.7*(l<1.5?1:0)});dd({x:.05,z:8.9,y:-.85+.05*Math.sin(l*9),ry:ry0+.15,t,nb:1,lean:.12,hy:.1*Math.sin(l*12),f:{e:'closed',m:'teeth',br:-1,bl:.9}});lay({t,y:.34,f:{e:'one',m:'grin',by:.6,gx:.4}});sweatDad(t)});
/* 5 : le chien lui lèche le pied */
const LK=wt(5,'licking')-T0(5)-.1;
const foot=()=>{Dd.root.updateMatrixWorld(true);const v=V(0,-.62,.3);By.legs[1].localToWorld(v);return v};
shot(5,T0(5),T0(5.5),(l,u,t)=>{const v=ez(u);C([-1.5,1.75,lp(3.7,4.2,v)],[-.32,1.1,8],39,0,1.55);Se(t,0,1,8,{cr:[C1,C2,C3]});const r=cl(l/LK),lick=l>LK;dd({x:.05,z:7.9,y:-.0,ry:ry0+.1,t,lean:.1,hx:.1,hy:.35,f:{e:'open',m:'teeth',br:.7,gx:.6,gy:.6}});lay({t,lg:-.4,k:lick?.16*Math.sin(l*26):0,f:lick?{e:l%.5<.25?'one':'closed',m:'wavy',br:.7,by:.7,bl:.9}:{e:'closed',m:'smile'}});const f=foot();dog.pose({t,s:1.05,x:lp(-6,f.x-.85,eo(r)),z:lp(5.6,f.z-.1,eo(r)),y:lick?.02:Math.abs(Math.sin(l*16))*.22,ry:lick?1.05:1.35,run:lick?null:l*26,up:lick?.55:0,hx:lick?.25+.3*Math.sin(l*20):0,tg:lick?1.2:.6,tr:lick?.1-.5*Math.sin(l*20):.3})});
/* 5.5 : ne pas rire */
shot(5.5,T0(5.5),T0(5.7),(l,u,t)=>{C([.75,2.3,lp(4.9,4.7,u)],[.38,1.42,7.7],25,0,1.5);Se(t,0,1,8,{cr:[C1,C2,C3]});const s=Math.sin(l*70)*.012;dd({x:.05,z:7.9,ry:ry0,t,f:{e:'open',m:'flat',gy:.6}});lay({t,x:-.02+s,hz:-.35+s*3,lg:-.4,k:.2*Math.sin(l*26),L:[-2.1,-.15,-1.6],f:{e:'closed',m:l%.2<.1?'teeth':'wavy',br:-.8,by:.8,bl:1}})});
/* 5.7 : le ronflement de l'ours */
const S3=wt(5.7,'snored')-T0(5.7),B3=wt(5.7,'bear')-T0(5.7)+.62;
shot(5.7,T0(5.7),T0(6),(l,u,t)=>{chc(PC);const q=SN(l,S3,B3-S3),im=l-B3,ro=q>.35&&q<1?1:0,sh=ro*Math.sin(l*75)*.035+dec(im,55,4)*.16;C([-1.0+sh,2.7+sh,im>0?1.6:lp(3.0,2.3,q)],[0,1.05,7.4],41);Se(t,0,1,8,{cr:[C1,C2,C3,[0,7.2,cl(im/.08),2.0]],bump:bmp(im)*2.4+ro*.15*Math.abs(Math.sin(l*40))});st0.position.y=im>0?.05*Math.sin(im*40)*Math.exp(-im*5):0;dd({x:ro*Math.sin(l*60)*.03,z:7.2,y:im<0?.03:-1.35*eo(im/.1),ry:ry0,rx:ro*.1,t,nb:1,hx:im<0?-.2:-.12,f:im<0?{e:'wide',m:'teeth',br:1,gx:-.3,gy:.5}:{e:'wide',m:'shout',br:.9,by:.9}});lay({t,y:.36+.1*Math.sin(q*3.14),hx:-.4*Math.sin(q*3.14),k:.6*dec(im,18,4)+ro*.1*Math.sin(l*50),f:im<0?(q<.35?{e:'closed',m:'o'}:{e:'closed',m:'shout',by:.5}):{e:'closed',m:'smile'}});zz(q,.85,2.25,6.6);
 dog.pose({t,x:-1.75-Math.max(0,im)*1.2,z:6.3,y:im>0?Math.max(0,4.6*im-5.5*im*im):0,ry:1.0+ (im>0?im*5:0),hz:.2*ro,tg:0});if(im>0){burst(V(0,.2,6.2),im,{n:40,w:3.1,up:4.6,s:1.8,z:-.6});puff(V(0,0,6.2),im,{r:2.8,n:30,s:.4,d:.95})}else if(ro){chc(LC);burst(V(0,3.6,6.6),(l*1.4)%1,{n:26,w:3.4,up:.6,s:.9})}});
/* 6 : ses bras tremblent */
shot(6,T0(6),T0(6.5),(l,u,t)=>{const v=ez(u);C([.45-v*.1,1.35,lp(3.6,3.9,v)],[-.05,.72,7.2],36);Se(t,0,.5,7,{cr:[C1,C2,C3,C4]});const s=Math.sin(l*55)*.03;dd({x:s*.4,z:7.2,y:-1.35,ry:ry0,t,nb:1,L:[-1.12+s,.02,-.5+s],R:[-.25-s,-.1,-.9-s],hz:s,hx:.02,f:{e:l%1.1<.8?'closed':'open',m:'teeth',br:-.5+.9*(l>.8),bl:1}});lay({t,y:.34+s,hz:-.35+s,k:s*2,f:l>.5?{e:'one',m:'flat',br:.8,gy:-.8}:{e:'closed',m:'smile'}});sweatDad(t)});
/* 6.5 : il ne me lâche pas. Il me porte au-dessus de sa tête et laboure l'allée */
shot(6.5,T0(6.5),T0(7),(l,u,t)=>{const v=ez(u),z=6.9-l*.85;C([-2.7+v*.4,2.5,.9],[0,1.25,7],41);Se(t,0,1,7,{cr:[C1,C2,C3,C4,[0,z,1,1.7],[0,6.5,l>.6?1:0,1.5]]});const s=Math.sin(l*50)*.015,k=l*6;dd({x:.05*Math.sin(k),z,y:-1.3+.08*Math.abs(Math.sin(k)),ry:ry0+.12,rz:.07*Math.sin(k),t,nb:1,L:[-3.0,-.05,-.05],R:[-3.0,-.05,-.05],hx:.05,f:{e:'open',m:'teeth',br:-.7,bl:.9}});lay({t,y:2.12+s,z:.12,x:0,a:1.5,rx:-.15,hz:-.2,lg:-.12,L:[-.2,.15,-.2],R:[-2.6,.4,-.2],f:{e:'one',m:'flat',br:1,gy:.8}});chc(PC);burst(V(0,.1,z-1),(l*1.5)%1,{n:16,w:1.7,up:1.8,s:1.1,z:-.6});sweatDad(t);dog.pose({t,x:1.9,z:z+.2,ry:ry0,run:l*14,tg:.8})});
/* 7 : continuer à faire semblant */
const TR=[C1,C2,C3,C4,[0,5.6,1,1.6],[0,4.7,1,1.3]];
shot(7,T0(7),T0(7.5),(l,u,t)=>{const v=ez(u);C([lp(-.9,-.5,v),3.35,-.0+.75],[.05,1.05,5.4],43);const n=l<.55?1:l<1.25?2:3,q=[0,.55,1.25][n-1],im=l-q,z=[3.95,3.6,3.25][n-1];Se(t,0,1,6,{cr:TR,brk:n});dd({x:0,z,y:[.0,.1,.2][n-1]+.12*Math.exp(-im*7),ry:ry0,rz:.05*Math.sin(l*8),t,nb:1,lean:.1,f:{e:im<.25?'closed':'open',m:'teeth',br:im<.25?-.9:.5,bl:.9}});lay({t,y:.36-.1*Math.exp(-im*8),k:.3*dec(im,20,6),f:{e:'one',m:'grin',gx:.7*Math.sin(l*3),by:.4}});chc(['#e9b27a','#b8743f','#ffffff','#d9985f']);burst(V(0,.3,z-.7),im,{n:18,w:1.6,up:2.6,s:1,z:-.5});sweatDad(t)});
/* 7.5 : ou lui dire */
shot(7.5,T0(7.5),T0(8),(l,u,t)=>{const v=ez(u);C([-.35,2.35,lp(-.05,.15,v)],[-.1,1.68,3.4],lp(38,35,v),0,1.45);Se(t,0,1,4,{cr:TR,brk:3});const s=Math.sin(l*50)*.008,lk=l>1.0;dd({x:s,z:3.3,y:.2,ry:ry0,t,hx:lk?.3:.05,hy:lk?-.15:.15,f:{e:'open',m:lk?'smile':'teeth',br:.7,bl:.9,gx:lk?-.4:.3,gy:lk?.7:0}});lay({t,y:.36+s,f:{e:'closed',m:l>.9?'sad':'wavy',br:1,tear:l>1.1?cl((l-1.1)/1)*.8:0}});sweatDad(t)});
/* 8 : il ouvre les yeux */
const OP=wt(8,'opened')-T0(8);
shot(8,T0(8),T0(8.5),(l,u,t)=>{const v=ez(u);C([.55,2.35,lp(.75,1.05,v)],[.4,1.68,3.0],27,0,1.65);Se(t,0,1,4,{cr:TR,brk:3});dd({x:0,z:3.3,y:.2,ry:ry0,t,f:{e:'open',m:'smile'}});lay({t,hy:.05,f:l<OP+.1?{e:'closed',m:'sad',br:1}:l<OP+.25?{e:'half',m:'flat',br:1,wet:1}:{e:'open',m:l>1.35?talk(l,'o','flat'):'sad',br:1,wet:1,gy:-.6,gx:.4}})});
/* 8.5 : « papa, je dors pas ». Il redevient léger */
const AW=wt(8.5,'awake')-T0(8.5)+.55;
shot(8.5,T0(8.5),T0(9),(l,u,t)=>{const im=l-AW,j=im>0?Math.sin(cl(im/.5)*Math.PI):0;C([-.6,2.55,im>0?lp(-.0,-.25,eo(im/.3)):0],[-.0,1.75+.35*j,3.4],40,0,1.5);Se(t,0,1,4,{cr:TR,brk:3});dd({x:0,z:3.3,y:.2+(im>0?.18*eo(im/.2)+.55*j:0),ry:ry0,t,nb:1,L:im>0?[-1.12-1.3*j,.02,-.5]:undefined,R:im>0?[-.25-1.9*j,-.1,-.9+.4*j]:undefined,...(im>0?{}:{L:[-1.12,.02,-.5],R:[-.25,-.1,-.9]}),hx:im>0?-.1:.28,hy:-.12,f:im>0?{e:'wide',m:'o',by:.9}:{e:'open',m:'flat',gx:-.4,gy:.7,br:.4}});lay({t,y:.36+1.1*j,k:.6*j*Math.sin(l*30),L:[-.2-2*j,.12+.6*j,-.3],R:[-.5-1.6*j,.25+.6*j,-.6],f:im>0?{e:'wide',m:'open',by:.9}:{e:'open',m:talk(l,'open','sad'),br:1,wet:1,gy:-.6,gx:.4}});if(im>0){chc(['#ffd23c','#ffffff','#ffe27a','#ffb93a']);burst(V(0,1.6,2.6),im,{n:30,w:1.9,up:3,s:.8,z:-.4})}});
/* 9 : « je sais » */
const KN=wt(9,'know')-T0(9);
shot(9,T0(9),T0(9.5),(l,u,t)=>{const v=ez(u);C([-.3,2.7,lp(.2,.5,v)],[.08,1.95,3.3],34,0,1.7);Se(t,0,1.5,4,{cr:TR,brk:3});dd({x:0,z:3.3,y:.38,ry:ry0,t,hx:.18,hy:-.16,hz:.08,f:{e:l>KN+.25?'happy':'half',m:l>KN-.3&&l<KN+.2?talk(l,'o','smile'):'smile',gx:-.6,gy:.5,bl:.5}});lay({t,a:1.1,f:{e:'wide',m:l>KN?'o':'flat',by:.8*(l>KN),br:.5,gx:.6,gy:-.8}})});
/* 9.5 : depuis tes quatre ans */
const FO=wt(9.5,'four')-T0(9.5);
shot(9.5,T0(9.5),T0(10),(l,u,t)=>{const v=ez(u);C([lp(.9,.3,v),2.6,lp(-.75,-.35,v)],[0,1.75,3.4],41);Se(t,0,1,4,{cr:TR,brk:3});const h=ez((l-FO-.3)/.4);dd({x:0,z:3.3,y:.38,ry:ry0,rz:.05*Math.sin(l*3),t,L:mixA([-1.12,.02,-.5],[-1.2,-.1,-.95],h),R:mixA([-.25,-.1,-.9],[-.35,-.1,-1.0],h),hx:.15+.12*h,hy:-.15,hz:.18*h,f:h>.3?{e:'happy',m:'smile',bl:.6}:{e:'wink',m:talk(l,'open','grin'),gx:-.4,gy:.3}});lay({t,a:lp(1.2,1.12,h),y:lp(.36,.38,h),z:lp(.66,.58,h),L:mixA([-.2,.12,-.3],[-.8,-.2,-1.5],h),hz:-.35,f:h>.3?{e:'happy',m:'grin',bl:1,br:.3}:{e:'wide',m:'teeth',bl:1,br:.8,gx:.5,gy:-.6}});dog.pose({t,x:-1.6,z:4.6,ry:ry0-.3,tg:.8,hz:.15*Math.sin(l*6)})});
/* 10 : à envoyer */
shot(10,T0(10),T0(11),(l,u,t)=>{const v=ez(u);C([-.9+v*.7,2.9,16.6-v*.4],[0,2.0,9.4],40,0,1);Se(t,0,1,9,{brk:3,cr:[C4,[0,5.6,1,1.6],[0,4.7,1,1.3]]});car.visible=false;const s=Math.sin(l*7);dd({x:0,z:9.4,y:.05,ry:0,rz:.04*s,hop:Math.abs(s)*.06,t,L:[-.35,.15,-.7],R:[-2.7,-.35-.2*s,-.15],f:{e:'happy',m:'open'}});
 sc.add(By.root);By.pose({s:.8,x:-.1*s,z:9.05,y:1.9+Math.abs(s)*.07,rz:.05*s,sit:1,t,L:[-2.7,-.45-.2*s,-.1],R:[-2.7,-.45+.2*s,-.1],f:{e:'happy',m:'open',by:.4}});legx(.74);By.legs.forEach(l=>l.rotation.x=-1.15);dog.pose({t,x:1.6,z:9.6,s:1.1,y:.05+Math.abs(Math.sin(l*8))*.25,ry:-.2,tg:.9})});
/* 11 : le lendemain soir, les yeux grands ouverts */
const NX=[[0,10.6,1,1.0],[0,8.9,1,1.2],[0,7.0,1,1.6]],nx=(t)=>{Se(t,0,1,12,{l:'eve',cr:NX,brk:3});[[-.95,10.9],[1.0,9.0],[-1.05,7.4]].forEach(([x,z],i)=>put(cones[i],x,.05,z,i))};
shot(11,T0(11),T0(11.5),(l,u,t)=>{const v=ez(u);C([lp(-2.6,-2.1,v),2.6,lp(5.6,6.3,v)],[.0,1.1,12.4],40,0,1.2);nx(t);const q=ez(l/.45);dd({x:-1.15,z:12.2,y:.06,ry:ry0-.75,t,L:[-.3,.12,-.4],R:[-.3,.12,-.4],hx:.2,f:{e:'open',m:'flat',gy:.4,gx:-.4}});free({x:lp(.35,.75,q),z:lp(13.6,12.0,q),y:.06+Math.sin(cl(l/.45)*3.14)*.45,ry:ry0+.35,t,L:l<.45?[-2.3,-.5,0]:[-.3,.15,-.4],R:l<.45?[-2.3,-.5,0]:[-.3,.15,-.4],f:{e:'wide',m:'flat',by:.4,gx:.3}})});
/* 11.5 : je lève les bras */
const UP=wt(11.5,'put')-T0(11.5);
shot(11.5,T0(11.5),T0(12),(l,u,t)=>{const v=ez(u);C([.45,1.75,lp(8.0,8.4,v)],[.45,1.2,12],lp(33,36,v));nx(t);const q=bk((l-UP)/.45);dd({x:-1.15,z:12.2,y:.06,ry:ry0-.75,t,L:[-.3,.12,-.4],R:[-.3,.12,-.4],f:{e:'open',m:'flat'}});free({x:.75,z:12.0,y:.06+.05*Math.max(0,q),ry:ry0+.25,t,L:mixA([-.3,.15,-.4],[-2.95,-.3,-.05],q),R:mixA([-.3,.15,-.4],[-2.95,-.3,-.05],q),hx:-.2*q,hz:.06*Math.sin(l*4),f:{e:'open',m:q>.5?'smile':'flat',br:.9,gx:.6,gy:-.5,wet:l>1.1?1:0}})});
/* 12 : papa le regarde, se penche... coupe */
const LO=wt(12,'looked')-T0(12),SA=wt(12,'said')-T0(12)+.35;
shot(12,T0(12),TM.dur+1,(l,u,t)=>{const D=TM.dur-T0(12),v=ez(l/D);C([lp(-.25,-.2,v),2.0,lp(6.9,7.9,v)],[-.1,1.55,12.1],38,0,1.45);nx(t);const k=ez((l-LO)/.4),b=ez((l-SA)/.75);dd({x:-.95,z:12.2,y:.06,ry:ry0-.85,t,nb:1,lean:.28*b,L:mixA([-.3,.12,-.4],[-1.0,.1,-.5],b),R:mixA(l<SA?[.35,.35,-1.5]:[-.3,.12,-.4],[-1.0,.1,-.5],b),hx:.1+.2*k,hy:.3*k*(1-b),f:{e:'open',m:l>D-.16?'open':'flat',br:.6*k,gx:-.4,gy:.5*k}});free({x:.75,z:12.0,y:.06+.07*Math.abs(Math.sin(l*7))*b,ry:ry0+.5,t,L:[-2.95+.08*Math.sin(l*9),-.3,-.05],R:[-2.95-.08*Math.sin(l*9),-.3,-.05],hx:-.32,f:{e:'open',m:'flat',br:1,gx:.5,gy:-.7,wet:1}});dog.pose({t,x:2.0,z:12.6,ry:ry0+.4,tg:.7,hy:.3})});
/* frame */
const o=document.getElementById('o'),O=o.getContext('2d'),sm=document.createElement('canvas');sm.width=135;sm.height=240;const sx=sm.getContext('2d');
const vig=O.createRadialGradient(W/2,H*.47,H*.3,W/2,H*.5,H*.66);vig.addColorStop(0,'rgba(20,8,35,0)');vig.addColorStop(1,'rgba(20,8,35,.2)');
const keep=new Set([hemi,sun,sun.target,fill,fill.target,pt,pt2]);
const dtx=(s,x,y,z,f,lw=34)=>{O.save();O.translate(x,y);O.font=`${z}px LG`;O.textAlign='center';O.lineJoin='round';O.lineWidth=lw;O.strokeStyle='#15110d';O.strokeText(s,0,0);O.fillStyle=f;O.fillText(s,0,0);O.restore()};
const CY={};
window.frame=t=>{const s=SH.find(s=>t>=s.a&&t<s.b)||SH[SH.length-1];const l=t-s.a,u=cl(l/(s.b-s.a));sc.children.forEach(c=>{if(!keep.has(c))c.visible=false});LAB=null;LABS=[];FLS=0;s.f(l,u,t);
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
