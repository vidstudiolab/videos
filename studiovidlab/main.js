import * as T from 'three';import * as L from './lib.js';import * as S from './yard.js';
const {B,G:Gp,mk,cl,lp,ez,eo,bk,sg,tex,sign,makeChar,MAT,rr,R,pick,seed,F}=L;
await document.fonts.load('40px LG');await document.fonts.ready;
const TM=await(await fetch('timing.json')).json();const W=1080,H=1920;
const ren=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});ren.setPixelRatio(new URLSearchParams(location.search).get('hq')?1.5:1);ren.setSize(W,H,false);ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.toneMapping=T.NeutralToneMapping;ren.setClearColor(0,0);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(40,W/H,.3,4500);
const hemi=new T.HemisphereLight(),sun=new T.DirectionalLight(),fill=new T.DirectionalLight(),pt=new T.PointLight(0xffc070,0,14,1.6),pt2=new T.PointLight(0x9fd0ff,0,7,1.6);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-15,right:15,top:17,bottom:-15,near:1,far:90});sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;sun.shadow.radius=5;sc.add(hemi,sun,sun.target,fill,fill.target,pt,pt2);
const grad=(a,b,c)=>tex(8,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(.45,b);g.addColorStop(.75,c);x.fillStyle=g;x.fillRect(0,0,w,h)});
const PR={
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
function light(n,tx,ty,tz){const p=PR[n];sc.background=p.bg;sc.fog.color.set(p.fog);sun.color.set(p.sun);sun.intensity=p.si;sun.target.position.set(tx,ty,tz);{const day=['morn','noon','gold','day','hall','eve','snow','party','bedn','fall','glow'].includes(n),sx=day?(tx>1?-1:tx<-1?1:-1)*Math.abs(p.sp[0]):p.sp[0],back=cam.position.z<tz?-1:1;sun.position.set(tx+sx*1.8,ty+p.sp[1]*1.8,tz+p.sp[2]*1.8*(day?back:1))};hemi.color.set(p.hs);hemi.groundColor.set(p.hg);hemi.intensity=p.hi;MAT.a.emissiveIntensity=p.a;MAT.l.emissiveIntensity=p.l;fill.intensity=p.f;fill.position.copy(cam.position);fill.target.position.set(tx,ty,tz);ren.toneMappingExposure=p.ex*1.1;night=p.a>1;pt.intensity=0;pt2.intensity=0}
let night=false;sc.fog=new T.Fog(0xffffff,70,330);

/* sets */
const add=o=>{sc.add(o);return o};
const yard=add(S.makeYard2()),town=add(S.makeTown2()),clouds=add(S.makeClouds()),maple=add(S.makeMaple()),hole=add(S.makeHole()),shed=add(S.makeShed()),flat=add(S.makeFlat()),sgn=add(S.makeSign()),bean=add(S.makeBean()),lawn=add(S.makeLawn()),con=add(S.makeConsole()),ball=add(S.makeBall2()),stick=add(S.makeStick()),lets=[...Array(9)].map(()=>add(S.makeLetter())),rope=add(S.makeRope()),dg=add(S.makeDog2());
/* actors */
const fingers=(c,i)=>{const e=c.arms[i].e;for(let k=0;k<4;k++)mk(e,.062,.14,.13,c.o.skin,-.105+k*.07,-.5,0,.028);mk(e,.08,.17,.12,c.o.skin,(i?-1:1)*.19,-.4,0,.03).rotation.z=(i?1:-1)*-.6};
const per=o=>{const c=makeChar(o);for(const l of c.legs)mk(l,.475,.05,.605,'#ffffff',0,-.7,.05,.02);for(const i of[0,1])fingers(c,i);c.kn=c.legs.map(l=>{const g=Gp(l,0,-.42,.02);mk(g,.43,.6,.44,o.pants,0,-.3,0,.06);mk(g,.45,.17,.58,o.shoe,0,-.62,.05,.06);g.visible=false;return g});c.ptr=mk(c.arms[1].e,.075,.26,.11,c.o.skin,-.03,-.6,.02,.03);c.pr=mk(c.arms[0].e,.08,.27,.12,c.o.skin,.105,-.6,.02,.03);c.ptr.visible=c.pr.visible=false;return c};
const Bo=per({skin:'#a86c46',hair:'afro',hc:'#2c1b18',brow:'#1f1210',shirt:'#14b8a8',stripe:'#ffffff',pants:'#4a55b8',shoe:'#ffd23c'});
const Da=per({skin:'#98603e',hair:'short',hc:'#2c1b18',brow:'#1f1210',glasses:1,shirt:'#e8513f',stripe:'#ffd9a0',pants:'#51487a',shoe:'#6a4630'});
const Ma=per({skin:'#f0bd94',hair:'cap',hat:'#2f63c8',hc:'#c98a3a',brow:'#a86f2a',shirt:'#6fa8f0',stripe:'#2f63c8',pants:'#2f4f98',shoe:'#3a2a2a'});mk(Ma.tor,.5,.5,.24,'#b8743f',.3,.2,-.34,.05);
const ALL=[Bo,Da,Ma];ALL.forEach(c=>sc.add(c.root));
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
const LF=['#ff9a2e','#f2602e','#ffc531','#e8483a'];
const talk=(t,a='open',b='o')=>t%.24<.14?a:b;
const dec=(x,w=50,d=8)=>x>0?Math.sin(x*w)*Math.exp(-x*d):0;
const KS=.76,PI=Math.PI,Q=PI/2,DOWN={L:[0,.08,-.15],R:[0,.08,-.15]},UP={L:[-2.75,-.6,-.1],R:[-2.75,-.6,-.1]},PLAY={L:[-.95,-.12,-.85],R:[-.95,-.12,-.85]};
const P=(c,p)=>{c.pose(p);c.ptr.visible=!!p.pt;c.pr.visible=false;c.legs.forEach((l,i)=>{l.children.forEach(m=>{if(m!==c.kn[i])m.visible=!(p.sit&&m!==l.children[0])});l.visible=!p.nl;c.kn[i].visible=!!p.sit;c.kn[i].rotation.x=1.5});return c};
/* bo : le garçon, da : papa, ma : le facteur, dog : le chien (s = taille) */
const bo=p=>{Bo.head.visible=true;return P(Bo,{s:KS,...p,f:{...(p.f||{})}})},da=p=>P(Da,{s:1.04,...p}),ma=p=>P(Ma,{s:1,...p}),dog=p=>dg.pose(p);
const grow=(l,a,s0,s1,d=.34)=>l<a?s0:lp(s0,s1,bk((l-a)/d)),gsq=(l,a)=>l<a?0:-.22*Math.exp(-(l-a)*7)*Math.cos((l-a)*24);
/* jardin. o : sh = cabane (1 debout, 0 écrasée), tr = érable en place, si = pancarte, pa = papa sur sa chaise, be = pouf [x,z,ry] */
const Se=(t,o={})=>{light(o.li||'fall',o.x||0,o.y||1,o.z||0);yard.visible=clouds.visible=true;clouds.position.x=t*.35;
 if(o.sh!==0)put(shed,S.SHX,0,S.SHZ,-.25);else put(flat,S.SHX,0,S.SHZ,-.25);if(o.tr!==0)put(maple,S.TRX,0,S.TRZ).roots.visible=false;else put(hole,S.TRX,0,S.TRZ);
 if(o.si)put(sgn,...o.si);if(o.be!==0){const b=o.be||[0,0,0];put(bean,b[0],0,b[1],b[2],1)}
 if(o.pa!==0){const[x,z,r]=o.pa||[-3.1,-1.6,.45];put(lawn,x,0,z,r);sitD(t,x,z,r,o.dp)}};
const sitD=(t,x,z,r,p={})=>da({t,sit:1,x:x+Math.sin(r)*.05,y:.2,z:z+Math.cos(r)*.05,ry:r,phone:1,L:[-.75,.0,-1.15],R:[-.5,.25,-.7],hx:.22,f:{e:'half',m:'flat',gy:.8},...p});
const sitB=(t,p={},b=[0,0,0])=>{const r=b[2];bo({t,sit:1,x:b[0]+Math.sin(r)*.12,y:.26,z:b[1]+Math.cos(r)*.12,ry:r,...PLAY,hx:.16,f:{e:'open',m:'smile',gy:.7},...p});};
const cons=(n=0,f=0,o={})=>{con.scr(n,f);const v=mid(Bo),r=Bo.root.rotation.y+(o.ry||0);con.visible=true;con.position.copy(v).add(V(Math.sin(r)*.1,.1,Math.cos(r)*.1));con.rotation.order='YXZ';con.rotation.set(o.rx??-.75,r+PI,0);con.scale.setScalar(o.s||.92)};
const con1=(i,o={})=>{con.scr(0,0);const v=hold(Bo,i);con.visible=true;con.position.copy(v);con.rotation.set(o.rx||.4,o.ry||.3,o.rz||.3);con.scale.setScalar(.85)};
const fall=(t,x,z,w=4,h=6,n=34,y0=0)=>{chc(LF);for(let i=0;i<n;i++){const c=chips[i],[a,b,d,r]=c.userData,q=(t*.13+b*3.7+i*.137)%1;c.visible=true;c.position.set(x+a*w+.35*Math.sin(t*1.6+i),y0+h-q*h,z+d*w*.55);c.rotation.set(t*r*.3+i,t*r*.22,i);c.scale.set(1.25,.25,1)}};
const kick=(p,l,o={})=>{chc(LF);burst(p,l,{n:40,sp:1,w:2.2,up:3.4,s:1.35,...o})};
const inMouth=(o,rz=0,off=[0,0,0],s=1)=>{const m=dg.mouth();o.visible=true;o.position.copy(m).add(V(...off));o.rotation.set(0,dg.rotation.y,rz);o.scale.setScalar(s)};
const chain=(p,s=1)=>{rope.visible=true;const m=dg.mouth();rope.set(m.clone().add(V(-.28*s,.0,0)),m.clone().add(V(.28*s,0,0)),.5*s,1)};

/* 1 : le chien enfle en pleine course et l'arrache du sol ; la caméra part au ras des feuilles et monte d'un coup */
shot(1,0,T0(2),(l,u,t)=>{const A=.2,k=ez((l-.03)/.62),s=grow(l,A,.95,2.3,.3),e=cl(l/1.4),f=ez((l-A-.02)/.28),ry=.62,dx=Math.sin(ry),dz=Math.cos(ry),x=lp(.35,.95,e),z=lp(.3,1.1,e);
 C([lp(-.5,-1.0,k),lp(.42,3.2,k),lp(4.7,10.8,k)],[lp(-.08,.42,k),lp(1.05,2.7,k),.2],39,lp(.24,-.04,k),1);Se(t,{be:[-4.6,-2.4,.5],pa:[3.2,-3.0,-.4]});
 dog({t,x,z,s,sq:gsq(l,A),run:l*22+1,ry,hx:-.08,hy:-.55*k,m:1,tg:1,e:l>A?'happy':'open',ear:.45,flap:.35,wag:.7});
 const D=lp(1.75,2.5,f),bx=x-dx*D-.1*f,bz=z-dz*D,y=f*(2.65+.3*Math.sin(l*7));if(f<.05)bo({t,x:bx,z:bz,ry:.5,rx:-.45,L:[-1.45,-.2,-.05],R:[-1.45,-.2,-.05],hx:.1,f:{e:'wide',m:'shout',br:-.5,by:.5}});
 else bo({t,x:bx+.15*Math.sin(l*5)*f,y,z:bz,ry:lp(.5,.35,f),rx:lp(-.45,.6,f),hx:-.6*f,rz:.2*Math.sin(l*9)*f,L:[-1.9,-.2,-.05],R:[-1.9,-.2,-.05],f:{e:'wide',m:'shout',br:.5,by:.8}});
 if(f>.05){Bo.legs[0].rotation.x=.6*Math.sin(l*24)+.2;Bo.legs[1].rotation.x=-.6*Math.sin(l*24)+.2}
 rope.set(dg.neck(),mid(Bo),f<.05?.02:.12*(1-f));kick(V(x,.05,z+.3),l-A+.05,{w:2.6,up:4});if(l<A+.1)puff(V(bx+.2,.05,bz+.3),l+.12,{r:.7,s:.12,n:10,k0:20,d:.45})});
/* 2 : la promesse ; papa arrive avec la pancarte, puis la plante */
const O2=wt(2,'or')-T0(2)-.12;
shot(2,T0(2),T0(3),(l,u,t)=>{if(l<O2){const v=ez(l/O2);C([lp(-.9,-.3,v),lp(2.5,2.3,v),lp(7.6,6.7,v)],[.0,1.85,0],39,.02,1.12);Se(t,{be:0,pa:0});
  dog({t,x:.75,z:-1.5,ry:-.18,s:2.35,m:.5,e:'happy',hz:.1*Math.sin(l*5),wag:.8,ear:.15});chain(dg,2.35);
  bo({t,x:.35,z:.75,ry:-.1,L:[-2.3,-.55,-.7],R:[-.1,.1,-.2],hx:-.04,f:{e:'open',m:talk(l,'open','smile'),br:.4,by:.3}});const x=lp(-3.4,-1.3,ez(l/1.0));da({t,x,z:.1,ry:Q-.75,walk:l<1.1?t*9:null,wa:.7,phone:0,R:[-.8,.0,-1.2],L:[-1.4,.0,-.5],hx:.2,f:{e:'half',m:'flat',gy:.8}});const h=hold(Da,1);put(sgn,h.x-.42,h.y-.12,h.z+.1,.1,.92);return}
 const d=l-O2,v=ez(d/1.3),k=Math.floor(d/.34),q=(d%.34)/.34,dn=Math.min(k+(q>.6?1:0),3);C([lp(.9,.5,v),lp(1.8,1.95,v),lp(7.6,6.7,v)],[.2,1.9,.2],38,-.03,1.12);Se(t,{be:0,pa:0});
 dog({t,x:.75,z:-1.9,ry:-.08,s:2.45,e:'sad',hx:.06,hz:.06*Math.sin(l*3),wag:.15,wf:8});bo({t,x:1.45,z:-.55,ry:-.35,L:[-1.3,-.5,-1.2],R:[-1.3,-.5,-1.2],f:{e:'wide',m:'wavy',br:.8,by:.7,gx:-.5}});
 da({t,x:-1.05,z:.35,ry:.6,phone:0,R:[-.8,.0,-1.2],L:[-1.5+(q<.6?-.35*q:0),-.25,-.2],hx:.18,f:{e:'half',m:d>.4?talk(l,'open','flat'):'flat',br:-.4,gy:.6}});put(sgn,.12,.5-.18*dn,1.0,-.05,.95);sgn.position.y+=.03*dec(q-.6,60,9)});
/* 3 : le dernier niveau, sur son pouf */
shot(3,T0(3),T0(4),(l,u,t)=>{const v=ez(u);C([lp(1.1,.6,v),lp(2.1,1.9,v),lp(5.6,4.9,v)],[.12,1.55,-.2],37,lp(.04,-.01,v),1.1);Se(t,{si:[-1.75,0,-1.0,.25]});
 dog({t,x:1.15,z:-2.0,ry:-.35,s:2.35,mode:'sit',m:.5,e:'open',gx:-.6,gy:-.5,hz:.18*Math.sin(l*3.4),hx:.15,wag:.8});chain(dg,2.35);
 sitB(t,{hop:.03*Math.abs(Math.sin(l*12)),hz:.05*Math.sin(l*9),f:{e:'wide',m:'teeth',gy:.8,br:-.3}});cons(' ',Math.floor(t*6)%6);fall(t,0,-1,4,6,16)});
/* 4 : un bâton ; « later » et il enfle encore */
const L4=wt(4,'later')-T0(4)+.12;
shot(4,T0(4),T0(5),(l,u,t)=>{const v=ez(u),g=ez((l-L4)/.4),s=grow(l,L4,2.35,3.7,.36),i=1-bk(l/.3);C([lp(-1.0,-.5,v),lp(1.9,2.1,v)+.7*g,lp(5.4,5.8,v)+2.4*g],[.35,lp(1.6,2.5,g),-.4],38,lp(-.03,.02,v),1.1);Se(t,{si:[-1.75,0,-1.0,.25]});
 dog({t,x:1.6+1.2*i,z:lp(-1.9,-2.6,g),ry:-.5,s,sq:gsq(l,L4),mode:'stand',m:.25,tg:0,e:l>L4?'sad':'happy',hx:.28*(1-g),wag:l>L4?.1:.9,gx:-.4,gy:-.3});inMouth(stick,.06,[0,0,.05],1.5);
 sitB(t,{hy:l>L4-.35?-.1:.0,L:PLAY.L,R:l>L4-.45&&l<L4+.3?[-1.5,.55,-.3]:PLAY.R,f:{e:'open',m:l>1?talk(l,'open','flat'):'flat',gy:.8,br:-.4}});cons(' ',Math.floor(t*6)%6);if(l>L4)kick(V(1.4,.05,-1.2),l-L4,{w:2,up:2.6})});
/* 5 : l'arbre entier */
shot(5,T0(5),T0(6),(l,u,t)=>{const v=ez(u),b=ez((l-.05)/.45);C([lp(-1.2,-.5,v),lp(2.6,2.9,v),lp(11.6,10.4,v)],[.1,3.1,-1.2],42,lp(.04,-.01,v),1.12);Se(t,{tr:0,si:[-1.75,0,-.6,.25]});
 dog({t,x:lp(3.8,1.55,b),z:-2.8,ry:lp(-.9,-.12,b),s:3.7,m:.35,tg:0,e:'happy',hz:.07*Math.sin(l*5),wag:.9,run:l<.45?l*16:null,hx:-.02});
 const m=dg.mouth();const an=1.32+.06*Math.sin(l*5);put(maple,m.x+Math.sin(an)*.55,m.y-Math.cos(an)*.55,m.z+.1,0,1.0).roots.visible=true;maple.rotation.set(0,0,an);
 sitB(t,{hx:l>1?-.35:.1,hy:l>1?.35:0,f:{e:'wide',m:l>1?'o':'flat',by:.7,br:.3,gx:l>1?.5:0,gy:l>1?-.7:.7}});cons(' ',Math.floor(t*6)%6);fall(t*2.2,.4,-.6,3,6,38);if(l>.4)puff(V(-1,.05,-1),l-.4,{r:1.4,s:.2,n:14})});
/* 6 : la balle, puis il bondit par-dessus la caméra */
shot(6,T0(6),T0(7),(l,u,t)=>{const A=wt(6,'threw')-T0(6)+.18,B0=wt(6,'peace')-T0(6)+.05,v=ez(u),j=cl((l-B0-.18)/.5);C([lp(.7,.2,v),lp(1.6,1.3,v),lp(8.4,9.0,v)],[.2,lp(2.2,2.8,v),-.4],41,lp(-.05,.03,v),1.08);Se(t,{tr:0,si:[-1.75,0,-.6,.25]});const w=cl((l-A+.25)/.25),s=grow(l,B0,3.7,4.7,.25);
 dog({t,x:lp(1.4,.6,j),y:3.4*Math.sin(j*PI*.62),z:lp(-3.0,4.8,j*j),ry:-.12,rx:-.35*Math.sin(j*PI),s,sq:gsq(l,B0),mode:'stand',sit:l<A+.2?1:0,m:l>A?.9:.3,e:l>A?'wide':'happy',ear:l>A?.8:.1,gx:0,gy:l>A?-.5:.3,hx:l>A?-.1:.1,wag:.9,run:j>0?1.4:null});
 bo({t,x:-.75,z:1.15,ry:.15,lean:lp(-.18,.28,ez((l-A+.08)/.16)),L:[lp(-3.0,-1.2,ez((l-A+.1)/.16)),.12,-.2],R:[-.6,.1,-1.0],f:{e:l>A+.35?'half':'open',m:l>A+.35?'smile':'teeth',br:-.3}});con1(0);
 if(l<A){const h=hold(Bo,1);put(ball,h.x,h.y+.02,h.z+.12,0,1.5)}else{const q=l-A;put(ball,lp(-.45,1.6,q),1.9+3.6*q-1.2*q*q,1.4+5.2*q,0,1.6);ball.rotation.x=q*20;ball.visible=q<1.1}if(l>B0)kick(V(1.2,.05,-1.6),l-B0-.1,{w:2.4,up:3.4})});
/* 7 : le facteur */
shot(7,T0(7),T0(8),(l,u,t)=>{const v=ez(u),b=bk(l/.4),M=wt(7,'mailman')-T0(7),gv=ez((l-M-.55)/.3);C([lp(-1.6,-.7,v),lp(1.5,1.9,v),lp(8.4,7.4,v)],[.05,lp(3.0,2.75,v),-.3],41,lp(.05,-.02,v),1.12);Se(t,{tr:0,si:[-1.9,0,-1.2,.25]});
 dog({t,x:.7,y:.35*(1-cl(b)),z:-3.7,ry:-.1,s:4.7,m:.42,tg:0,e:'happy',hz:.05*Math.sin(l*4),wag:.9});const m=dg.mouth(),sw=.12*Math.sin(l*5);
 ma({t,x:m.x-.25+sw,y:m.y-2.4,z:m.z+.2,ry:-.15,rx:.42,rz:sw*.6,hx:-.45,L:gv>0?[lp(-.3,-1.35,gv),.05,-.1]:[-.3+.5*Math.sin(l*8),.5,-.2],R:[-.3-.5*Math.sin(l*8),.5,-.2],f:{e:'wide',m:gv>0?'smile':'wavy',br:.6,by:.7,gy:.6}});Ma.legs[0].rotation.x=.4*Math.sin(l*9);Ma.legs[1].rotation.x=-.4*Math.sin(l*9);
 if(gv>.2){const h=hold(Ma,1);put(lets[8],h.x,h.y-.05,h.z+.15,-.1,1.3)}for(let i=0;i<8;i++){const q=(l*.5+i/8)%1;put(lets[i],m.x-1.3+((i*37)%10)/10*2.8+.3*Math.sin(t*3+i),m.y-1-q*4.2,m.z+.3+(i%3)*.35,Math.sin(t*2+i),1.1);lets[i].rotation.x=Math.sin(t*4+i)*.9;lets[i].visible=lets[i].position.y>.05}
 sitB(t,{hx:-.42,hy:.15,f:{e:'wide',m:'o',by:.8,br:.3,gy:-.8}},[-.75,.9,.2]);bean.position.set(-.75,0,.9);cons(' ',2)});
/* 8 : il s'assoit */
const H8=wt(8,'down')-T0(8)+.05;
shot(8,T0(8),T0(8.5),(l,u,t)=>{const v=ez(u),q=cl((l-H8+.28)/.28),im=l-H8;C([lp(-.6,.2,v),lp(2.6,3.0,v),lp(13.2,12.4,v)],[lp(2.2,2.35,v),3.7,-2],43,lp(-.03,.02,v)+.03*dec(im,60,7),1.12);const cr=im>-.04;Se(t,{tr:0,sh:cr?0:1,si:[-.6,0,-1.4,.25],be:[.2,1.6,.2]});
 dog({t,x:S.SHX-1.1,y:cr?0:2.2*(1-q*q),z:S.SHZ-1.5,ry:-.32,s:6,sq:cr?.2*Math.exp(-im*6)*Math.cos(im*22):0,sit:q,m:.6,tg:1,e:'happy',wag:.7,ear:cr?0:.35});sitB(t,{hx:.1,y:.26+(cr?.5*Math.abs(dec(im,9,3)):0),f:{e:cr?'wide':'open',m:cr?'o':'flat',gy:.6,by:.5}},[.2,1.6,.2]);cons(' ',Math.floor(t*6)%6);if(cr){puff(V(S.SHX-.6,.1,S.SHZ+1.6),im,{r:4.2,s:.75,n:34,d:1.1});chc(['#e8584f','#ffffff','#4a5a8a','#e8584f']);burst(V(S.SHX-.6,.6,S.SHZ+1.2),im,{n:40,w:4.4,up:5,s:2.6})}});
/* 8.5 : la cabane en crêpe */
shot(8.5,T0(8.5),T0(9),(l,u,t)=>{const v=ez(u);C([lp(1.2,1.6,v),lp(2.0,2.3,v),lp(9.6,8.8,v)],[2.3,3.7,-2],44,lp(.03,-.02,v),1.12);Se(t,{tr:0,sh:0,si:0,be:0,pa:0});put(flat,2.7,0,-.9,-.1,.8);
 dog({t,x:3.4,z:-5.4,ry:-.25,s:6,sit:1,m:.6,tg:1,e:'happy',wag:.7,hz:.05*Math.sin(l*3),gx:-.5,gy:.7});bo({t,x:1.15,z:.35,ry:.75,L:[-.2,.1,-.2],R:[-.6,.1,-1.0],hy:l>.9?-.75:0,hx:.1,f:{e:l%1.3<.12?'closed':'wide',m:'flat',by:.5,gx:l>.9?0:.5}});con1(0);puff(V(2.4,.05,-.4),l+.12,{r:2,s:.25,n:16,d:.9})});
/* 9 : il ne demande plus rien */
shot(9,T0(9),T0(10),(l,u,t)=>{const v=ez(u);C([lp(-.6,.25,v),lp(2.5,2.6,v),lp(11.4,8.8,v)],[lp(.4,.75,v),lp(2.45,2.75,v),-2],40,lp(-.02,.01,v),1.1);Se(t,{li:'glow',tr:0,sh:0,si:[2.55,0,.7,-.25],pa:0,be:[-.9,1.0,.15]});
 dog({t,x:1.3,z:-6.6,ry:-.12,s:6,mode:'lie',low:.7,hx:.14,hz:.1,e:l>1.5&&l<1.75?'closed':'sad',gx:-.7,gy:-.1-.8*ez((l-1)/.4),wag:.05,wf:3});sitB(t,{f:{e:'open',m:'smile',gy:.8}},[-.9,1.0,.15]);cons(' ',Math.floor(t*6)%6);
 rope.set(V(.55,.06,1.0),V(1.9,.06,.1),0,1);fall(t*.7,.5,-1,3.5,6,12)});
/* 10 : dix secondes pour gagner */
shot(10,T0(10),T0(10.5),(l,u,t)=>{const v=ez(u),n=l<.62?'10':'9',q=1+.07*Math.max(0,dec(l<.62?l:l-.62,20,7));C([lp(.25,.1,v),lp(2.75,2.6,v),lp(-1.1,-.75,v)],[0,1.62,1.3],40,lp(.06,-.02,v),1);Se(t,{li:'glow',z:1,tr:0,sh:0,pa:0,be:0});bo({t,sit:1,y:.55,z:-.05,L:[-1.38,-.02,-.25],R:[-1.38,-.02,-.25],f:{}});Bo.head.visible=false;con.scr(n,Math.floor(t*7)%6);const m=mid(Bo);con.visible=true;con.position.set(0,m.y+.18,m.z+.12);con.rotation.order='YXZ';con.rotation.set(-.62,PI+.02*Math.sin(l*20),0);con.scale.setScalar(1.12*q)});
/* 10.5 : il éteint */
shot(10.5,T0(10.5),T0(11),(l,u,t)=>{const v=ez(u),O=wt(10.5,'off')-T0(10.5)+.05,q=ez((l-O-.05)/.3);C([lp(-.6,-.3,v),lp(2.0,2.1,v),lp(8.4,7.4,v)],[.35,2.75,-.5],41,-.02,1.1);Se(t,{li:'glow',tr:0,sh:0,pa:0});
 dog({t,x:1.3,z:-6.8,ry:-.15,s:5.4,mode:'lie',low:.7,hx:.12,hz:.08,e:'sad',gx:-.5,gy:-.8*(1-q),wag:0});sitB(t,{hx:lp(.16,-.02,q),hy:.7*q,L:[lp(-.95,-.45,q),-.12,lp(-.85,-.5,q)],R:[lp(-.95,-.45,q),-.12,lp(-.85,-.5,q)],f:{e:'open',m:'flat',gy:.8*(1-q),gx:.6*q,br:.5}});cons(l>O?null:'8',0);pt.intensity=l>O?0:1;pt.color.set('#ff9ad8');pt.position.set(0,1.9,.9)});
/* 11 : « walk ? » : les oreilles */
const W11=wt(11,'walk')-T0(11)+.12;
shot(11,T0(11),T0(12),(l,u,t)=>{const v=ez(l/W11),d=l-W11,k=ez(d/.28);C([lp(-1.5,-1.0,v),lp(1.7,1.9,v)+.9*k,lp(7.2,6.4,v)+2.8*k],[.25,lp(2.2,3.7,k),-.6],40,.02+.014*Math.sin(l*50)*(d>0?Math.exp(-d*1.2):0),1.1);Se(t,{li:'glow',tr:0,sh:0,pa:0,be:0});
 dog({t,x:1.1,z:-4.9,y:d>.1?.55*Math.abs(Math.sin((d-.1)*11)):0,ry:-.28,s:4.6,mode:d>.05?'stand':'lie',sit:d>.05?.5*(1-k):0,low:.6,ear:d>0?bk(d/.2):0,e:d>0?'wide':l>.3?'open':'sad',m:d>.12?1:0,tg:1,gx:-.5,gy:.5,wag:d>0?1:0,wf:26,hz:d>0?.14*Math.sin(d*9):.08,sq:d>0?gsq(l,W11):0});
 bo({t,x:-1.15,z:.9,ry:2.35,hx:-.25,L:[-1.9,.05,-.5],R:[-1.9,.05,-.5],hop:d>0?.12*Math.abs(Math.sin(d*11)):0,f:{e:'open',m:d>0?'open':'smile',br:.4,by:.4}});const h=mid(Bo);rope.set(hold(Bo,0),hold(Bo,1),.75,1);if(d>0)kick(V(.8,.05,-2),d,{w:3,up:4})});
/* 12 : traîné comme un cerf-volant dans toute la ville */
const Tw=(t,z)=>{light('fall',0,2,z);town.visible=clouds.visible=true;clouds.position.set(0,0,z)};
shot(12,T0(12),T0(12.5),(l,u,t)=>{const v=ez(u),z=-26+l*11;Tw(t,z);const y=5.5+.45*Math.sin(l*6),x=-.2+1.1*Math.sin(l*4.2);C([lp(-1.9,1.5,v),lp(4.0,3.6,v),z+lp(10.5,12.0,v)],[lp(-.1,.1,v),3.75,z-.5],43,lp(-.08,.06,v),1);
 dog({t,z,s:3.1,run:l*17,m:1,tg:1,e:'happy',ear:.5,flap:.4,wag:.8,hx:-.1,ry:.06*Math.sin(l*5)});bo({t,x,y,z:z-2.0,ry:.1,rx:.7,rz:.25*Math.sin(l*4.2+.6),hx:-.6,L:[-2.35,-.2,-.05],R:[-2.35,-.2,-.05],f:{e:l<.7?'wide':'happy',m:l<.7?'shout':'open',by:.7}});Bo.legs[0].rotation.x=.45*Math.sin(l*20)+.2;Bo.legs[1].rotation.x=-.45*Math.sin(l*20)+.2;rope.set(dg.neck(),mid(Bo),.1,1);
 chc(LF);for(let i=0;i<40;i++){const c=chips[i],[a,b,d,r]=c.userData,q=(l*1.2+b*2+i*.11)%1;c.visible=true;c.position.set(a*3.4*(.5+q),.1+Math.sin(q*PI)*2.6*b,z-1-q*7+d);c.rotation.set(t*r,t*r*.7,i);c.scale.set(1.4,.3,1.1)}});
/* 12.5 : à chaque rue il rapetisse */
const E1=wt(12.5,'every')-T0(12.5),E2=wt(12.5,'block')-T0(12.5)+.1,E3=wt(12.5,'smaller')-T0(12.5)+.05;
shot(12.5,T0(12.5),T0(13),(l,u,t)=>{const z=-30+l*8;Tw(t,z);const s=l<E2?grow(l,E1,3.1,2.3,.25):l<E3?grow(l,E2,2.3,1.6,.25):grow(l,E3,1.6,.95,.25),q=cl((3.1-s)/2.15),g=ez((l-E2+.1)/.4),A=l<E2?E1:l<E3?E2:E3,sq=l>A?.2*Math.exp(-(l-A)*7)*Math.cos((l-A)*24):0;C([lp(2.6,1.7,q),lp(3.0,1.7,q),z+lp(11.6,5.9,q)],[lp(-.1,.0,q),lp(3.0,1.2,q),z-.5],42,lp(.05,-.02,u),1);
 dog({t,x:lp(1.0,.55,q),z:z+.2,s,sq,run:l*19,m:1,tg:1,e:'happy',ear:.4,flap:.4,wag:.9});bo({t,x:lp(-1.0,-.55,g),y:lp(3.7+.2*Math.sin(l*8),0,g),z:z-lp(1.6,.2,g),ry:.12,rx:lp(.6,.12,g),hx:-.5*(1-g),walk:g>.8?l*18:null,wa:1.2,L:g>.8?[-1.1,.1,-.4]:[-2.3,-.2,-.05],...(g>.8?{}:{R:[-2.3,-.2,-.05]}),f:{e:'happy',m:'open',by:.6}});rope.set(dg.neck(),g>.8?hold(Bo,1):mid(Bo),.12,1);if(l>A)puff(V(.55,.3*s,z+.3),l-A,{r:1.1*s*.6,s:.12*s,n:12,d:.35});for(let i=0;i<3;i++){}});
/* 13 : le bâton, puis lui */
const M13=wt(13,'he',1)-T0(13);
shot(13,T0(13),T0(14),(l,u,t)=>{const v=ez(u),q=ez((l-M13+.1)/.35);C([lp(-.9,-.3,v),lp(1.6,1.45,v),lp(4.9,3.9,v)],[.12,1.05,.2],38,lp(.03,-.01,v),1.1);Se(t,{li:'glow',tr:0,sh:0,be:[-1.9,-1.4,.5],pa:[2.9,-2.4,-.4],si:[-1.5,0,-2.6,.2]});
 bo({t,sit:1,x:-.15,y:-.22,z:.0,ry:.1,rx:-.12*q,L:q>.4?[-1.15,-.15,-.9]:[-.7,.1,-.6],R:q>.4?[-1.15,-.1,-.9]:[-.7,.1,-.6],hz:.16*q,hx:-.05,f:{e:q>.4?'happy':'open',m:q>.4?'open':'smile',gx:.5*(1-q),gy:.4,by:.4}});
 dog({t,x:lp(1.05,.62,q),y:lp(0,.2,q)+.03*Math.abs(Math.sin(l*12))*q,z:lp(.55,.52,q),ry:lp(-.75,-.95,q),s:.95,sit:lp(1,.75,q),m:q>.3?.7:.2,tg:q>.3?1:0,e:q>.3?'happy':'open',gx:-.5,wag:1,wf:24,hz:.12*Math.sin(l*(q>.3?14:4)),hx:q>.3?-.2:.1});
 if(l<M13-.35)inMouth(stick,.05,[0,0,.02],.8);else{const d=cl((l-M13+.35)/.25);put(stick,.95,lp(.75,.06,d*d),1.25,.5,.8)}fall(t*.6,0,-.6,3,5,14)});
/* 14 : la pancarte devient un bâton */
shot(14,T0(14),T0(15),(l,u,t)=>{const v=ez(u),x=lp(2.1,.62,ez(l/1.5));C([lp(.5,-.2,v),1.55,lp(6.2,5.6,v)],[-.05,1.3,.2],38,lp(-.03,.02,v),1.1);Se(t,{li:'glow',tr:0,sh:0,be:[-1.9,-1.9,.5],pa:0});
 dog({t,x,z:1.15,y:.06*Math.abs(Math.sin(l*13)),ry:lp(-1.0,-.25,ez((l-.8)/.6)),s:.95,run:l<1.6?l*18:null,m:.3,tg:0,e:'happy',wag:1,wf:24,ear:.3,flap:.3,hx:-.05});const m=dg.mouth();sgn.visible=true;sgn.rotation.order='YXZ';sgn.rotation.set(0,dg.rotation.y*.35,Q+.3+.08*Math.sin(l*13));sgn.scale.setScalar(.72);sgn.position.set(m.x+.55,m.y,m.z+.08);
 bo({t,x:-.72,z:.1,ry:.12,L:l>.35?[-1.35,.02,-.15]:[-.2,.1,-.2],R:[-.2,.15,-.3],pt:l>.35?1:0,f:{e:l%1.7<.11?'closed':'open',m:talk(l,'open','smile'),by:.5}})});
/* 15 : « tu viens avec nous ? » */
const dadAt=[-.95,-.3,.75];
const pupIn=(t,o={})=>{Bo.root.updateMatrixWorld(true);const v=V(0,1.16,.5);Bo.root.localToWorld(v);const s=o.s||.62;dog({t,x:v.x,y:v.y-.42*s,z:v.z,ry:Bo.root.rotation.y+(o.r||0),s,sit:.5,m:.5,tg:.8,e:'happy',wag:1,wf:22,...o})};
const HUG={L:[-.85,.16,-1.0,-.35],R:[-.85,.16,-1.0,.35]};
shot(15,T0(15),T0(16),(l,u,t)=>{const v=ez(u);C([lp(.6,.25,v),lp(1.9,1.75,v),lp(6.4,5.4,v)],[.02,1.45,-.1],38,lp(.02,-.01,v),1.12);Se(t,{li:'glow',tr:0,sh:0,be:0,pa:dadAt});
 const w=l<.7,x=lp(2.3,.95,ez(l/.7));bo({t,x,z:.35,ry:-.95,walk:w?l*16:null,...HUG,hy:-.1,f:{e:'happy',m:l>.9?talk(l,'open','smile'):'smile',by:.6,...(l>.9?{e:'open',gx:-.5}:{})}});pupIn(t,{r:.35})});
/* 16 : il ne lève pas les yeux */
shot(16,T0(16),T0(17),(l,u,t)=>{const v=ez(u);C([lp(.35,.15,v),lp(1.8,1.75,v),lp(3.4,2.7,v)],[-.75,1.72,-.2],37,.02,1.1);Se(t,{li:'glow',tr:0,sh:0,be:0,pa:dadAt,dp:{L:[-1.0,-.12,-1.15],f:{e:l%1.1<.1?'closed':'half',m:'flat',gy:.9}}});bo({t,x:1.05,z:.3,ry:-.95,...HUG,f:{e:'open',m:'flat',br:.6,gx:-.5}});pupIn(t,{r:.35})});
/* 17 : « pas maintenant, bonhomme ». Le garçon grandit à son tour, coupé quand le téléphone commence à baisser */
const B17=wt(17,'buddy')-T0(17)+.42;
shot(17,T0(17),TM.dur+1,(l,u,t)=>{const G1=B17,G2=B17+.55,cut=B17+1.15,D=TM.dur-T0(17);
 if(l<cut){const s=l<G2?grow(l,G1,KS,1.5,.35):grow(l,G2,1.5,3.1,.35),k=ez((l-G1)/1.0),v=ez(l/G1);C([lp(.35,-.6,k),lp(1.75,1.0,k),lp(5.4,9.2,k)+(1-v)*.4],[lp(.02,.35,k),lp(1.45,3.4,k),-.3],lp(38,43,k),lp(0,.05,k)+.02*dec(l-G2,55,6),1.12);Se(t,{li:'glow',tr:0,sh:0,be:0,pa:dadAt,dp:{f:{e:'half',m:l>.3&&l<G1-.3?talk(l,'open','flat'):'flat',gy:.9}}});
  const n=l>G1;bo({t,s,x:.95+.55*k,z:.35-1.2*k,ry:-.95+.25*k,...HUG,br:n?-.1*dec(l-(l<G2?G1:G2),24,7):0,f:{e:n?'wide':'open',m:n?'o':'sad',br:.8,by:n?.8:0,gx:-.5,gy:n?.6:0}});pupIn(t,{r:.35,e:n?'wide':'open',s:.62*lp(1,1.45,k),m:n?0:.4});if(n){kick(V(1.2,.05,.4),l-(l<G2?G1:G2),{w:2.4,up:3});}}
 else{const d=l-cut,E=D-cut,v=d/E,lo=ez((d-.62)/(E-.55)),x0=1.75,z0=1.5;C([lp(2.0,1.45,v),lp(6.4,5.3,v),lp(4.8,4.0,v)],[lp(-.6,-.75,v),lp(1.3,1.5,v),-.25],40,lp(.05,.0,v),1);Se(t,{li:'glow',tr:0,sh:0,be:0,pa:dadAt,dp:{hx:lp(.22,-.2,lo),L:[lp(-.85,-.5,lo),-.05,lp(-1.15,-.85,lo)],f:{e:d<.62?'half':'wide',m:d<.62?'flat':'o',gy:lp(.9,.0,lo),by:.5*lo,br:.4*lo}}});
  // ombre du garçon géant sur papa
  SHD.visible=true;const g=ez(d/.35);SHD.position.set(-.75,.06,.4);SHD.position.set(-.35,.06,lp(5,1.1,g));SHD.rotation.z=.12;SHD.scale.set(4.6,6.4,1);hemi.intensity*=lp(1,.8,g);sun.intensity*=lp(1,.5,g);bo({t,s:3.1,x:3.6,z:3.9,ry:-2.3,...HUG,f:{}});Bo.root.visible=false}});
const SHD=(()=>{const m=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:tex(460,640,(x)=>{x.filter='blur(5px)';x.fillStyle='#2a1a40';x.beginPath();x.roundRect(120,20,220,210,40);x.fill();x.beginPath();x.roundRect(90,215,280,240,30);x.fill();x.beginPath();x.roundRect(30,230,400,90,30);x.fill();x.fillRect(110,440,110,200);x.fillRect(240,440,110,200)}),transparent:true,opacity:.55,depthWrite:false}));m.rotation.x=-PI/2;m.visible=false;sc.add(m);return m})();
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
