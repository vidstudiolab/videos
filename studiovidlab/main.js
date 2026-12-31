import * as T from 'three';import * as L from './lib.js';import * as S from './harbor.js';
const {B,G:Gp,mk,cl,lp,ez,eo,bk,sg,tex,sign,makeChar,MAT,rr,R,pick,seed,F}=L;
await document.fonts.load('40px LG');await document.fonts.ready;
const TM=await(await fetch('timing.json')).json();const W=1080,H=1920;
const ren=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});ren.setPixelRatio(new URLSearchParams(location.search).get('hq')?1.5:1);ren.setSize(W,H,false);ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.toneMapping=T.NeutralToneMapping;ren.setClearColor(0,0);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(40,W/H,.3,4500);
const hemi=new T.HemisphereLight(),sun=new T.DirectionalLight(),fill=new T.DirectionalLight(),pt=new T.PointLight(0xffc070,0,14,1.6),pt2=new T.PointLight(0x9fd0ff,0,7,1.6);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-15,right:15,top:17,bottom:-15,near:1,far:90});sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;sun.shadow.radius=5;sc.add(hemi,sun,sun.target,fill,fill.target,pt,pt2);
const grad=(a,b,c)=>tex(8,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(.45,b);g.addColorStop(.75,c);x.fillStyle=g;x.fillRect(0,0,w,h)});
const PR={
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
function light(n,tx,ty,tz){const p=PR[n];sc.background=p.bg;sc.fog.color.set(p.fog);sun.color.set(p.sun);sun.intensity=p.si;sun.target.position.set(tx,ty,tz);{const day=['morn','noon','gold','day','hall','eve','snow'].includes(n),sx=day?(tx>1?-1:tx<-1?1:-1)*Math.abs(p.sp[0]):p.sp[0],back=cam.position.z<tz?-1:1;sun.position.set(tx+sx*1.8,ty+p.sp[1]*1.8,tz+p.sp[2]*1.8*(day?back:1))};hemi.color.set(p.hs);hemi.groundColor.set(p.hg);hemi.intensity=p.hi;MAT.a.emissiveIntensity=p.a;MAT.l.emissiveIntensity=p.l;fill.intensity=p.f;fill.position.copy(cam.position);fill.target.position.set(tx,ty,tz);ren.toneMappingExposure=p.ex*1.1;night=p.a>1;pt.intensity=0;pt2.intensity=0}
let night=false;sc.fog=new T.Fog(0xffffff,70,330);

/* sets */
const add=o=>{sc.add(o);return o};
const port=add(S.makeHarbor()),van=add(S.makeVan()),gift=add(S.makeGift()),ball=add(S.makeBalloon()),pig=[...Array(5)].map(()=>add(S.makePigeon())),nest=add(S.makeNest()),pics=add(S.makePhotos()),cake=add(S.makeHalfCake()),cane=[0,1].map(()=>add(S.makeCane()));
/* actors */
const fingers=(c,i)=>{const e=c.arms[i].e;for(let k=0;k<4;k++)mk(e,.062,.14,.13,c.o.skin,-.105+k*.07,-.5,0,.028);mk(e,.08,.17,.12,c.o.skin,(i?-1:1)*.19,-.4,0,.03).rotation.z=(i?1:-1)*-.6};
const per=o=>{const c=makeChar(o);for(const l of c.legs)mk(l,.475,.05,.605,'#ffffff',0,-.7,.05,.02);for(const i of[0,1])fingers(c,i);c.ptr=mk(c.arms[1].e,.075,.26,.11,c.o.skin,-.03,-.6,.02,.03);c.pr=mk(c.arms[0].e,.08,.27,.12,c.o.skin,.105,-.6,.02,.03);c.ptr.visible=c.pr.visible=false;return c};
const old=(c,hat,dot)=>{c.beard=S.makeBeard(c);c.age=S.ager(c);S.hatOn(c.head,hat,dot);const g=c.gl=Gp(c.head,0,.43,.45);for(const s of[-1,1]){const r=new T.Mesh(new T.TorusGeometry(.15,.026,8,24),new T.MeshStandardMaterial({color:'#e0a53a',roughness:.3}));r.position.x=s*.185;g.add(r)}mk(g,.1,.035,.03,'#e0a53a',0,.02,0,.01);const h=c.hair1=mk(c.head,.05,.4,.05,'#2a1610',0,-.1,.44,.02);h.visible=false;return c};
const Bo=old(per({skin:'#c07f50',hair:'curly',hc:'#2a1611',brow:'#2a1611',shirt:'#ff8a2c',stripe:'#fff0cf',pants:'#2f6fd0',shoe:'#e8334a'}),'#ff4f8a','#ffe04a');
const To=old(per({skin:'#f8cda8',hair:'messy',hc:'#e2612a',brow:'#a8481c',fr:1,shirt:'#36b8b0',stripe:'#ffffff',pants:'#5a4a8a',shoe:'#ffb02f'}),'#ffd23c','#ff4f8a');
const Ma=per({skin:'#c0804f',hair:'long',hc:'#3a1f18',brow:'#2f1812',shirt:'#e23f6a',jacket:1,inner:'#ffffff',trim:'#ffd23c',pants:'#3a4f9a',shoe:'#ffffff'});
const Li=per({skin:'#f6caa2',hair:'bun',hc:'#ffd45f',brow:'#b8842c',shirt:'#2fae7a',jacket:1,inner:'#fff0cf',trim:'#c4f0a0',pants:'#f3e3c8',shoe:'#7a4ab0'});
for(const s of[-1,1]){mk(Li.head,.3,.2,.08,'#4a2a6a',s*.2,.86,.45,.05);mk(Ma.head,.1,.14,.1,'#ffd23c',s*.49,.2,.05,.04)}mk(Li.head,.2,.05,.06,'#4a2a6a',0,.88,.45,.02);
{const g=Gp(Li.tor,.62,.0,-.05);mk(g,.34,.6,.8,'#ff9f3a',.05,-.05,0,.08);mk(g,.36,.12,.82,'#ffffff',.05,.1,0,.03);mk(g,.05,.95,.07,'#c9702a',-.1,.6,.0,.02);const h=Gp(Ma.tor,-.62,0,-.05);mk(h,.3,.5,.62,'#7a4ab0',0,-.05,0,.07);mk(h,.05,.95,.07,'#5a3490',.1,.6,0,.02)}
const ALL=[Bo,To,Ma,Li];ALL.forEach(c=>sc.add(c.root));
const ringM=[.7,.45,.25].map(o=>new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:o,depthWrite:false})),rings=[...Array(9)].map((_,i)=>{const m=new T.Mesh(new T.TorusGeometry(1,.035,6,40),ringM[i%3]);m.rotation.x=-Math.PI/2;m.renderOrder=3;sc.add(m);return m});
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
const CK=S.CK;const SH=[];const shot=(id,a,b,f)=>SH.push({id,a,b,f});let LAB=null;

/*SHOTS*/
const chc=q=>chM.forEach((m,i)=>m.color.set(q[i%q.length]));duM.forEach(m=>m.color.set('#ffffff'));
let FLS=0,SPL=null;const CY={};
const talk=(t,a='open',b='o')=>t%.24<.14?a:b;
const dec=(x,w=50,d=8)=>x>0?Math.sin(x*w)*Math.exp(-x*d):0;
const KS=.74,MS=1.1,dang=(c,a=-.8)=>{c.legs.forEach((l,i)=>l.rotation.x=a+(i?.08:-.05));return c};
const P=(c,p)=>{c.pose(p);c.ptr.visible=!!p.pt;c.pr.visible=!!p.nz;return c};
/* enfants : bd = longueur de barbe, col = blancheur (0 à 1), gl = lunettes, B = réglages de barbe */
const kid=(c,p)=>{P(c,{s:KS,...p});c.age(p.col||0);c.gl.visible=!!p.gl;c.hair1.visible=false;c.beard.set({L:p.bd||0,col:p.col||0,t:p.t||0,sway:1,...(p.B||{})});return c};
const bo=p=>kid(Bo,p),to=p=>kid(To,p),ma=p=>P(Ma,{s:MS,...p}),li=p=>P(Li,{s:MS,...p});
const Se=(t,o={})=>{light(o.l||'noon',o.x||0,o.y??1,o.z||0);port.visible=true;port.anim(t);port.clock(o.c??135);sun.shadow.camera.far=90};
const DOWN={L:[.0,.08,-.15],R:[.0,.08,-.15]},HI={L:[-2.75,-.55,-.1],R:[-2.75,-.55,-.1]},CHIN={L:[-1.15,.1,-1.75],R:[-1.15,.1,-1.75]};
const inH=(o,c,i,s=1,dy=0,ry=0)=>{const h=hold(c,i);put(o,h.x,h.y+dy,h.z,ry,s);return h};
/* les deux mamans qui papotent */
const moms=(t,o={})=>{const a=Math.sin(t*5.2),b=Math.sin(t*4.4+1),q=(t*.55%1)<.5,x=o.x??.55,X=o.X??2.35,z=o.z||0;
 ma({t,x,z,ry:o.ry??.85,hy:.1,hz:.06*a,hop:.03*Math.abs(a),lean:.06*b,L:[-.95+.35*a,.35,-1.15+.3*b],R:o.R||[-.1,.1,-.5],f:{e:q?'open':'happy',m:q?talk(t):'open',by:.5},...o.m});
 li({t,x:X,z,ry:o.rY??-.85,hy:-.1,hz:.07*b,hop:.03*Math.abs(b),lean:.05*a,R:[-1.05+.35*b,.4,-1.1+.3*a],L:[-.2,.12,-.6],f:{e:q?'happy':'open',m:q?'open':talk(t),by:.5},...o.l})};
const balloon=(t,x=3.25,y=1.55,z=-.75)=>{put(ball,x+.05*Math.sin(t*1.7),y+.06*Math.sin(t*2.1),z);ball.rotation.z=.08*Math.sin(t*1.7)};
const pop1=(v,l,k=0,s=1)=>{burst(v,l,{n:13,k0:k*13,w:2*s,up:3.2*s,s:1.1*s,z:.4,y0:-9});puff(V(v.x,v.y-.2,v.z),l,{r:1.0*s,s:.2*s,n:12,k0:k*12,d:.42})};
const pg=(i,t,x,z,ry=0)=>pig[i].pose({x,y:0,z,ry,nod:Math.sin(t*9+i*2),hx:.5*Math.max(0,Math.sin(t*2.3+i*2)),s:1.05});
const birdsG=t=>{pg(1,t,-2.6,-1.6,.8);pg(2,t,-3.4,-.6,2);pg(3,t,4.2,1.6,-1)};
const grow=(a,b,l,d=.32)=>lp(a,b,l<=0?0:bk(l/d));

/* 1 : maman court en le tirant comme un drapeau, freine, et la barbe jaillit. La caméra les poursuit au ras du sol, les double et se retourne sur lui */
const BP=.52;
shot(1,0,T0(2),(l,u,t)=>{chc(['#5f3a24','#8a5535','#ffd23c','#ff5f9a']);const r=eo(l/.62),mx=lp(-4.4,.75,r),v=ez(l/.95),st=ez((l-.36)/.2),d=l-BP;
 const bx=lp(mx-2.15,-.62,st),sw=st<1?0:dec(l-.56,16,5);
 const tx=lp(mx-1.25,-.2,st);C([tx+lp(-4.6,.75,v),lp(.45,1.75,v),lp(5.6,5.6,v)],[tx+lp(.1,0,v),lp(1.75,1.3,v),.4],lp(42,37,v),lp(.17,-.03,v)+.02*dec(d,40,6),1.1);Se(t);birdsG(t);
 ma({t,x:mx,z:0,ry:lp(1.35,.95,st),walk:l<.5?l*24:null,wa:1.4,lean:lp(.35,-.16*Math.exp(-(l-.4)*4),st),R:l<.6?[.9,.75,-.1]:[-.1,.1,-.4],L:mixA([-1.2,.1,-1.2],[-2.7,-.3+.25*Math.sin(l*22),-.2],st),f:{e:'happy',m:l>.3?'shout':'open',by:.6}});
 bo({t,x:bx,y:lp(1.75,0,st),z:.7,ry:.05,rz:lp(-1.38,0,st)+.3*sw,hop:0,L:l<.5?[-2.9,-.2,-.05]:mixA([-2.9,-.2,-.05],[-1.05,.6,-.7],ez((l-.5)/.15)),R:st<.7?[-1.9,.6,-.2]:mixA([-1.9,.6,-.2],[-1.0,.6,-.9],ez((l-.5)/.15)),hx:d>0?-.16*Math.exp(-d*4):0,bd:d>0?grow(0,.95,d,.26):0,B:{sway:1.6,a:d>0?-.5*Math.exp(-d*5):0,bend:-.05*Math.exp(-Math.max(0,d)*4)},f:{e:'wide',m:d>0?'o':'shout',br:.6,by:.6,gy:d>.18?.7:0}});
 if(st<.7){Bo.legs[0].rotation.x=.35*Math.sin(l*40);Bo.legs[1].rotation.x=-.35*Math.sin(l*40)}
 const h=hold(Bo,0);if(l<.42)put(gift,h.x,h.y,h.z+.1,l*3,.75);else{const q=cl((l-.42)/.55);put(gift,lp(bx-.4,-1.55,q),1.7*(1-q)*(1+q*1.2),lp(.9,1.1,q),q*5,.75)}
 if(l>.3&&l<1)puff(V(mx+.2,.05,.3),l-.32,{r:1.2,s:.17,n:14,d:.55});if(d>0)pop1(V(bx,1.15,1.2),d,1)});
/* 2 : Linda */
shot(2,T0(2),T0(3),(l,u,t)=>{const v=ez(u),j=l<.9?.22*Math.abs(Math.sin(l*11)):0;C([lp(.2,.5,v),lp(1.9,2.05,v),lp(8.6,7.7,v)],[lp(.5,.6,v),1.75,0],39,.02,1.25);Se(t);birdsG(t);balloon(t);
 moms(t,{m:{hop:j,L:[-1.9,.5+.2*Math.sin(l*20),-.4],R:l<.9?[-1.9,.5+.2*Math.sin(l*20),-.4]:[-.2,.1,-.6],f:{e:'happy',m:'open',by:.7}},l:{hop:j,R:[-1.9,.5+.2*Math.sin(l*19),-.4],L:l<.9?[-1.9,.5,-.4]:[-.2,.1,-.6],f:{e:'happy',m:'open',by:.7}}});
 bo({t,x:-.85,z:1.3,ry:.35,hy:.35,bd:.95,L:[-.75,.25,-.95],R:[-.75,.25,-.95],f:{e:'half',m:'flat',br:.3,gx:.8,gy:-.5}});const m=mid(Bo);put(gift,m.x,m.y-.1,m.z+.18,.35,.72)});
/* 3 : la fête commence à trois heures */
shot(3,T0(3),T0(4),(l,u,t)=>{const v=ez(u),a=ez((l-1.05)/.25);C([lp(-.3,-.2,v),lp(1.15,.75,v),lp(6.4,5.2,v)],[lp(-.95,-1.1,v),lp(1.5,2.0,v),0],38,-.02,1.25);Se(t,{c:lp(135,139,u)});birdsG(t);moms(t,{x:1.5,X:3.2});
 bo({t,x:-1.0,z:1.2,ry:.05,hop:.06*Math.abs(Math.sin(l*7)),bd:.95,L:[-1.25,.1,-.75],R:mixA([-1.0,.2,-1.0],[-2.85,.25,-.05],a),hy:-.25*a,hx:-.1*a,f:{e:'open',m:talk(l,'open','smile'),by:.4,br:.3,gx:-.5*a}});inH(gift,Bo,1,.78,-.05,.2)});
/* 4 : il tire sa manche */
const pull=l=>Math.sin(l*15);
shot(4,T0(4),T0(4.5),(l,u,t)=>{const v=ez(u),q=pull(l);C([lp(-1.9,-1.5,v),1.8,lp(6.0,5.5,v)],[-.1,1.55,.3],37,.02,1.25);Se(t,{c:142});balloon(t);moms(t,{m:{tz:.07*q,R:[-.25,.55+.1*q,-.3],hz:.05*q}});
 bo({t,x:-.95,z:.55,ry:.75,lean:-.25-.12*q,bd:1.0,col:.05,L:[-1.5,.05,-.25+.2*q],R:[-1.4,-.2,-.35+.2*q],f:{e:'closed',m:'teeth',br:-.6}})});
shot(4.5,T0(4.5),T0(5),(l,u,t)=>{const D=T0(5)-T0(4.5),v=ez(u),G=wt(4.5,'done')-T0(4.5)+.1,d=l-G,p=l<G?Math.max(0,Math.sin(l*13)):.2;C([lp(-.9,-.6,v),lp(1.7,1.55,v),lp(5.4,4.9,v)],[-.15,1.5,.4],37,-.03,1.2);Se(t,{c:145});moms(t,{m:{hy:.35,R:[-.55,.62,-.12-.12*p],f:{e:'happy',m:talk(l),by:.4}}});chc(['#8a7a70','#b8b0b0','#ffffff','#5f4a3f']);
 bo({t,x:-1.0,z:.6,ry:.2,bd:grow(1.0,1.55,d),col:lp(.05,.4,ez(d/.3)),hx:.12*p,hop:-.05*p,...DOWN,f:{e:d>0?'wide':'half',m:d>0?'o':'flat',br:.5,by:d>0?.7:0,gy:d>0?.6:-.4}});if(d>0)pop1(V(-1.0,.95,1.25),d,0,.8)});
/* 5 : le gros soupir */
shot(5,T0(5),T0(5.5),(l,u,t)=>{const v=ez(u),A=wt(5,'big')-T0(5)-.15,q=ez(l/A),o=ez((l-A)/.15)*(1-ez((l-1.2)/.4));C([lp(-1.7,-1.25,v),lp(1.35,1.3,v),lp(5.0,4.5,v)],[-.75,1.25,.5],37,.03,1.2);Se(t,{c:149});moms(t);
 bo({t,x:-1.0,z:.8,ry:.1,bd:1.55,col:.4,br:.12*q*(1-ez((l-A)/.3)),hx:-.4*q+.55*ez((l-A)/.4),lean:-.1*q+.3*ez((l-A)/.6),...DOWN,B:{a:-1.15*o,bend:-.035*o,sway:1+5*o},f:{e:'closed',m:l>A&&l<1.3?'o':'flat',br:.9}});if(l>A)for(const k of[0,1])puff(V(-.95+k*.1,1.05,1.7+k*.5),l-A-k*.12,{r:.6,s:.13,n:10,k0:k*12,d:.6})});
/* 5.5 : les photos de vacances */
shot(5.5,T0(5.5),T0(6),(l,u,t)=>{const v=ez(u),V5=wt(5.5,'vacation')-T0(5.5)-.1,k=cl((l-V5)/.75),d=l-V5-.55;C([lp(1.0,.5,v),lp(1.8,2.3,v),lp(5.6,8.2,v)],[lp(1.3,.3,v),lp(1.85,1.35,v),lp(0,.6,v)],38,lp(-.03,.02,v),1.15);Se(t,{c:153});balloon(t);
 moms(t,{l:{R:[-1.75,.15,-.25],ry:-.35,f:{e:'happy',m:'shout',by:.7}},m:{hy:.3,f:{e:'wide',m:'open',by:.6}}});chc(['#d9dce6','#ffffff','#b8b0b0']);
 const h=hold(Li,0);if(l>.25)pics.set(h.x,h.y+.1,h.z+.1,Math.max(.09,k),-.12);bo({t,x:-1.0,z:.9,ry:.15,lean:.12,bd:grow(1.55,2.3,d),col:lp(.4,.75,ez(d/.3)),gl:d>.05,...DOWN,hx:.05,hy:.35,f:{e:d>0?'wide':'half',m:d>0?'wavy':'flat',br:.8,gx:.7}});if(d>0)pop1(V(-1.0,.8,1.4),d,0,.7)});
/* 6 : il se couche par terre */
const layB=(t,o={})=>{Bo.pose({s:KS,t,x:-.4,y:.26,z:1.4,rx:-1.5,...DOWN,...o});const c=Bo;c.age(.8);c.gl.visible=true;c.hair1.visible=false;c.ptr.visible=c.pr.visible=false;c.beard.set({L:2.0,col:.8,t,free:1,fl:9,a:-.12,bend:.012,sway:.2})};
shot(6,T0(6),T0(6.5),(l,u,t)=>{const v=ez(u),q=cl((l-.18)/.42),f=q*q,d=l-.6;C([lp(-1.6,-1.0,v),lp(2.2,3.1,v),lp(6.8,6.0,v)],[.15,lp(1.3,.9,v)+.05*dec(d,45,7),.6],38,.02,1.2);Se(t,{c:160});moms(t,{x:.9,X:2.6,z:-.8});balloon(t,3.4,1.55,-1.4);
 bo({t,x:lp(-.3,1.0,f),y:.26*f,z:1.5,rx:-1.5*f,ry:lp(.9,1.35,f),L:mixA(DOWN.L,[-.1,1.2,-.1],f),R:mixA(DOWN.R,[-.1,1.2,-.1],f),bd:2.1,col:.8,gl:1,B:f>.15?{free:1,fl:9,a:-.1,bend:.012+.03*dec(d,30,5),sway:.2}:{},f:{e:d>0?'half':'closed',m:'flat',br:.8,gx:0}});if(d>0)puff(V(-.3,.05,1.2),d,{r:1.9,s:.24,n:18,d:.6})});
/* 6.5 : un pigeon emménage */
shot(6.5,T0(6.5),T0(7),(l,u,t)=>{const D=T0(7)-T0(6.5),v=ez(u),q=cl((l-.1)/.5),E=wt(6.5,'in')-T0(6.5)+.1;C([lp(-.9,-.5,v),lp(3.9,3.5,v),lp(5.4,5.0,v)],[-.05,.75,1.3],36,-.03,1.05);Se(t,{c:166});moms(t,{x:.9,X:2.6,z:-1.2});
 bo({t,x:1.0,y:.27,z:1.5,rx:-1.5,ry:1.35,hy:.35,L:[-.1,.9,-.1],R:[-.1,.9,-.1],bd:1.5,col:.85,gl:1,hx:.35,B:{free:1,fl:9,a:-.3,bend:.0,sway:.15},f:{e:l>E?'wide':'half',m:l>E?'wavy':'flat',br:.7,gy:l>.5?1:0,gx:0}});
 Bo.root.updateMatrixWorld(true);const h=Bo.tor.localToWorld(V(0,.42,.62));put(nest,h.x,h.y,h.z,.6,.95);nest.egg.visible=l>E;if(l>E)nest.egg.scale.set(...[1,1.25,1].map(k=>k*bk((l-E)/.25)));pig[0].pose({x:lp(h.x+2.4,h.x-.02,eo(q)),y:lp(h.y+2.6,h.y+.1,eo(q)),z:h.z-.04,ry:lp(-1.2,.25,ez(q)),fly:q<1?l:null,sit:q>=1,nod:Math.sin(l*8),hy:.4*Math.sin(l*3),s:1.25})});
/* 7 : okay, bye ! */
const K7=wt(7,'okay')-T0(7)-.05;
shot(7,T0(7),T0(7.5),(l,u,t)=>{const v=ez(u),a=ez((l-K7)/.2),b=bk((l-K7-.25)/.25);C([lp(.4,.2,v),lp(1.9,1.8,v),lp(7.0,6.0,v)],[lp(.8,.45,v),1.6,.3],39,.02,1.3);Se(t,{c:171});balloon(t);const w=.35*Math.sin(l*20);
 moms(t,{m:a>0?{ry:lp(.85,.3,a),R:[-.1,.1,-.4],L:mixA([-.9,.3,-1],[-2.8,-.15+w,-.1],a),f:{e:'happy',m:talk(l,'shout','open'),by:.6}}:{},l:a>0?{ry:-.4,L:[-.1,.1,-.4],R:mixA([-.9,.3,-1],[-2.8,-.15-w,-.1],a),f:{e:'happy',m:'open',by:.6}}:{}});
 const y=l<K7+.25?-3:lp(-1.6,0,cl(b,0,1.15));if(l>K7+.25)bo({t,x:-.45,y,z:2.1,ry:.1,bd:2.1,col:.85,gl:1,hop:.1*Math.abs(Math.sin(l*14)),...HI,f:{e:'wide',m:'shout',by:.9}})});
/* 7.5 : il court à la voiture */
const VX=3.4,VZ=6.4;
shot(7.5,T0(7.5),T0(7.8),(l,u,t)=>{const x=lp(-1.6,2.6,u),v=ez(u);C([lp(1.2,3.4,v),lp(1.0,1.3,v),lp(8.6,8.2,v)],[x+.1,1.25,2],41,lp(.08,-.02,v),1.05);Se(t,{c:172,x,z:2});moms(t,{x:-1.6,X:.2,z:-3,m:{L:[-2.7,-.15+.3*Math.sin(l*18),-.1]},l:{R:[-2.7,-.15+.3*Math.sin(l*18),-.1]}});
 bo({t,x,z:2.3,ry:.95,walk:l*26,wa:1.6,lean:.28,hop:.08*Math.abs(Math.sin(l*26)),bd:2.1,col:.85,gl:1,L:[-2.6,-.95+.2*Math.sin(l*26),-.1],R:[-2.6,-.95-.2*Math.sin(l*26),-.1],B:{free:1,a:.0,az:-.85,bend:.0,fl:9,sway:4},f:{e:'happy',m:'open',by:.7}});for(let k=0;k<4;k++)puff(V(-1.6+k*1.0,.05,2.2),l-k*.24,{r:.5,s:.13,n:8,k0:k*9,d:.4});put(van,6.6,0,1.6,-.4)});
/* 7.8 : dans la voiture, ceinture mise... maman est toujours là-bas */
const vanK=(c,x,p)=>{kid(c,{sit:1,x:VX+x,y:.78,z:VZ-1.35,...p});dang(c,-1.2)};
const inVan=(t,o={})=>{put(van,VX,0,VZ);van.position.y=o.hop||0};
const O7=wt(7.8,'oh')-T0(7.8);
shot(7.8,T0(7.8),T0(8),(l,u,t)=>{const v=ez(u),d=l-O7-.35,g=cl(d/.6);C([VX+lp(-.6,-1.6,v),lp(2.9,3.5,v),VZ+lp(6.0,8.6,v)],[VX+lp(-.75,-.45,v),lp(1.95,1.7,v),VZ-.6],38,.02,1);Se(t,{c:174,x:VX,z:VZ-2});inVan(t);
 moms(t,{x:VX-2.6,X:VX-.3,z:-.6,m:{L:[-1.6,.2,-.6+.3*Math.sin(l*9)],f:{e:'happy',m:'open',by:.6}}});const s=bk(cl(d/.35));chc(['#ffffff','#e4e6ee','#d0d4e0']);
 vanK(Bo,-.75,{t,hop:l<O7?.04*Math.sin(l*22):0,bd:d>0?lp(1.2,7.4,ez(g)):1.2,col:lp(.85,1,g),gl:1,L:d>0?[-2.5,-.2,-.6]:[-.6,.1,-.9],R:d>0?[-2.5,-.2,-.6]:[-.6,.1,-.9],hy:d>0?0:-.1,B:{free:1,a:d>0?lp(-.2,-1.72,ez(g*2)):-.2,bend:.045*cl(g),fl:9,sway:.6},f:{e:l<O7?'happy':'wide',m:l<O7?'grin':d>0?'shout':'flat',br:l<O7?0:.9,by:.6}});if(d>0)pop1(V(VX-.7,1.9,VZ+.6),d,0,.9)});
/* 8 : 14 h 59 */
shot(8,T0(8),T0(9),(l,u,t)=>{const k=cl((l-.35)/.09),mn=lp(178,179,bk(k)),v=ez(u);C([CK[0]+lp(1.4,.5,v),CK[1]-lp(3.2,1.8,v),CK[2]+lp(9.6,7.6,v)],[CK[0],CK[1]-.05,CK[2]],37,lp(-.07,.03,v)+.02*dec(l-.4,40,7),1);Se(t,{c:mn,x:CK[0],y:9,z:CK[2]+2});pig[1].pose({x:CK[0]-1.1,y:CK[1]+1.85,z:CK[2]+.1,ry:.6,nod:Math.sin(t*9),s:1.6})});
/* 9 : on ne coupe jamais la parole à un adulte */
shot(9,T0(9),T0(9.5),(l,u,t)=>{const v=ez(u);C([lp(-.6,-.2,v),lp(.6,.5,v),lp(5.3,4.8,v)],[.12,lp(1.7,1.8,v),0],44,-.05,1.15);Se(t,{c:179,l:'gold'});balloon(t,3.3,1.7,-1.6);moms(t,{x:.75,X:2.15,z:-.5});
 bo({t,x:-.75,z:.9,ry:.5,hy:.15,hx:-.3,lean:.22,tz:.02*Math.sin(t*30),bd:2.7,col:1,gl:1,R:[-.75,.15,-.5],L:DOWN.L,f:{e:'wide',m:'wavy',br:.9,gx:.6,gy:-.7}});const h=hold(Bo,0);put(cane[0],h.x,h.y,h.z)});
shot(9.5,T0(9.5),T0(10),(l,u,t)=>{const D=T0(10)-T0(9.5),v=ez(u),q=ez((l-.35)/(D-.5));C([lp(.5,.1,v),lp(1.3,1.25,v),lp(5.4,3.9,v)],[0,1.2,.6],37,lp(.03,-.02,v),1.12);Se(t,{c:179,l:'gold'});moms(t,{x:-1.7,X:1.8,z:-1.6});
 bo({t,x:0,z:.9,lean:-.2*q,hx:-.18*q,br:.16*q,hop:.05*q,tz:.012*q*Math.sin(t*40),bd:2.7,col:1,gl:1,L:[.35*q,.35+.35*q,-.3],R:[.35*q,.35+.35*q,-.3],B:{sway:1+q},f:{e:q>.2?'closed':'open',m:'o',br:-.8*q,by:.2}})});
/* 10 : MOM ! */
shot(10,T0(10),T0(11),(l,u,t)=>{const E=.62,q=l<E,a=eo((l-.06)/.12),sh=.03*Math.sin(l*80)*(q?1:0);Se(t,{c:179,l:'gold'});
 if(q){C([-.5+sh,2.35,lp(4.9,4.3,l/E)],[0+sh,1.3,.6],42,.05+sh,1.05);moms(t,{x:-1.75,X:1.85,z:-1.3,m:{ry:.4,f:SHOCK,...HI},l:{ry:-.4,f:SHOCK,...HI}});bo({t,x:0,z:.8,lean:.2,hx:-.3,bd:2.7,col:1,gl:1,L:[.7,.6,-.1],R:[.7,.6,-.1],B:{free:1,a:-1.0*a,bend:-.0+.05*Math.sin(l*50)*.4,fl:9,sway:7},f:{e:'closed',m:'shout',br:-1}});for(let k=1;k<5;k++)pig[k].pose({x:(k%2?-1:1)*(1+l*3+k*.3),y:.5+l*5+k*.3,z:-1+k*.4,ry:k%2?-1:1,fly:l+k*.1,s:1.2})}
 else{const k=l-E,v=ez(k/.9);C([lp(-.4,-.2,v),lp(2.0,1.95,v),lp(8.4,7.8,v)],[.15,1.55,0],39,0,1.25);const S={f:{e:'wide',m:'flat',by:.6,gx:0}};moms(0,{m:{ry:-.45,hy:-.2,hz:0,hop:0,lean:0,L:[-.9,.3,-1],f:{e:'wide',m:'o',by:.6,gx:-.5,gy:.5}},l:{ry:-.7,hy:-.1,hz:0,hop:0,lean:0,R:[-.9,.3,-1],f:{e:'wide',m:'o',by:.6,gx:-.5,gy:.5}}});balloon(0);bo({t,x:-1.15,z:.9,ry:.2,lean:.1,bd:2.7,col:1,gl:1,...CHIN,hy:.2,f:{e:'wide',m:'teeth',br:.9,by:.6,gx:.4}});const y=1.2+.0*k;for(let i=0;i<3;i++){const m=dust[i];m.visible=true;m.position.set(1.0+.5*Math.sin(k*2+i),4.4-k*1.1-i*.35,.8);m.scale.set(.07,.02,.14)}}});
/* 11 : pas de gâteau pour toi */
shot(11,T0(11),T0(12),(l,u,t)=>{const v=ez(u),w=.18*Math.sin(l*16)*(l<1.35?1:0),b=ez((l-1.1)/.35);C([lp(-1.5,-1.25,v),lp(1.0,1.05,v),lp(5.0,4.5,v)],[-.35,1.62,.2],41,-.04,1.15);Se(t,{c:179,l:'gold'});
 ma({t,x:.55,z:-.1,ry:-.75,lean:.26,hx:.05,hy:-.1,L:[-1.2,.35+w,-1.5],R:[.25,.62,-.85,0,-1.35],f:{e:'open',m:l<1.4?talk(l,'open','flat'):'flat',br:-.9,gx:-.4,gy:.7}});
 bo({t,x:-.95,z:.85,ry:.45,hy:.1,hx:lp(-.3,.25,b),lean:.15,bd:2.7,col:1,gl:1,...DOWN,f:{e:b>.5?'open':'wide',m:'sad',br:1,wet:l>.6?1:0,tear:cl((l-.9)/.7),gy:lp(-.6,.5,b),gx:.4}})});
/* 12 : Linda se décale */
const T2=[2.05,-.25],A12=wt(12,'stepped')-T0(12);
const toOld=(t,p={})=>to({t,bd:2.7,col:1,gl:1,lean:.12,ry:-.25,x:T2[0],z:T2[1],R:[-.75,.15,-.5],L:[-1.3,.35,-.9],...p});
const tball=t=>{const h=hold(To,1);put(ball,h.x+.04*Math.sin(t*2)+.1,h.y-.1,h.z-.1,0,.78);ball.rotation.z=-.1+.05*Math.sin(t*1.7)};
shot(12,T0(12),T0(12.5),(l,u,t)=>{const v=ez(u),q=ez((l-A12+.05)/.55);C([lp(.9,1.2,v),lp(1.9,1.65,v),lp(7.4,6.2,v)],[lp(1.4,1.9,v),lp(1.7,1.5,v),0],38,.02,1.15);Se(t,{c:180,l:'gold'});toOld(t);tball(t);put(cane[1],...hold(To,0).toArray());li({t,x:lp(2.05,3.95,q),z:.75,ry:lp(-.1,.5,q),walk:q>0&&q<1?q*7:null,R:[-.1,.1,-.4],L:[-.1,.1,-.4],hy:-.2,f:{e:'open',m:'o',by:.5,gx:-.6}});bo({t,x:-.35,z:1.0,ry:.7,bd:2.7,col:1,gl:1,...DOWN,f:{e:'open',m:'sad',br:1,gx:.6}})});
shot(12.5,T0(12.5),T0(13),(l,u,t)=>{const v=ez(u),b=ez((l-.35)/.25),w=.3*Math.sin(l*15);C([T2[0]-.3,lp(1.6,1.6,v),lp(5.4,4.4,v)],[T2[0]+.15,lp(1.65,1.55,v),-.2],36,-.03,1.2);Se(t,{c:180,l:'gold',x:2});toOld(t,{ry:-.1,hz:.05*Math.sin(l*5),R:mixA([-.75,.15,-.5],[-2.6,.1+w,-.2],b),f:{e:l>.3?'wide':'half',m:l>.35?'open':'flat',br:.4,by:.6}});tball(t)});
/* 13 : même barbe */
const FA=1.0,two=(t,a={},b={})=>{bo({t,x:-.55,z:1,ry:.55,lean:.08,bd:2.7,col:1,gl:1,...DOWN,...a});to({t,x:FA-.25,z:1,ry:-.55,lean:.08,bd:2.7,col:1,gl:1,...DOWN,...b})};
shot(13,T0(13),T0(14),(l,u,t)=>{const v=ez(u),q=ez((l-.35)/.25),s=.12*Math.sin(l*8);C([.1,lp(1.3,1.35,v),lp(5.4,4.7,v)],[.1,1.12,1],37,.02,1.2);Se(t,{c:181,l:'gold'});moms(t,{x:-.9,X:1.6,z:-3.2});const R1=mixA(DOWN.R,[-.95+s,-.05,-1.2],q);two(t,{L:R1,hy:.2,hx:.1*q,f:{e:'wide',m:'o',by:.6,gx:.6}},{R:R1,hy:-.2,hx:.1*q,f:{e:'wide',m:'o',by:.6,gx:-.6}});put(ball,1.5,.75,-.2,0,.78)});
/* 14 : le roi de la fête aussi était coincé */
shot(14,T0(14),T0(15),(l,u,t)=>{const v=ez(u),B1=wt(14,'birthday')-T0(14),a=ez((l-B1+.1)/.2),h=ez((l-1.25)/.25),q=.09*Math.sin(l*18)*h;C([lp(.5,.3,v),lp(1.5,1.4,v),lp(6.2,5.6,v)],[.2,1.35,.9],37,-.02,1.2);Se(t,{c:182,l:'gold'});moms(t,{x:1.9,X:3.4,z:-2.4});
 two(t,{ry:.4,hy:.3,lean:.05+q,hx:-.15*h+q,f:h>.5?LAUGH:{e:'wide',m:'o',by:.7,gx:.6}},{ry:-.2,x:.85,R:mixA(DOWN.R,[-.9,.0,-1.55],a),L:[-1.25,.5,-.9],lean:.03-q,hx:-.15*h-q,f:h>.5?LAUGH:{e:'open',m:talk(l,'open','smile'),br:.4,by:.4}});tball(t)});
/* 15 : la moitié du gâteau, et les barbes tombent */
const H15=wt(15,'half')-T0(15)+.05,C15=wt(15,'cake')-T0(15)+.2;
shot(15,T0(15),T0(16),(l,u,t)=>{const v=ez(u),k=ez((l-H15)/.2),d=l-C15,g=d<0;C([lp(-.3,.1,v),lp(1.9,1.65,v),lp(5.9,5.0,v)],[.12,1.18,1],36,.02+.02*dec(d,40,7),1.2);Se(t,{c:183,l:'gold'});moms(t,{x:-2.3,X:3.0,z:-2.6});chc(['#ffffff','#ffd23c','#ff5f9a','#5fd8ff']);
 const o=d<0?0:Math.min(1,d/.3),bb={bd:g?2.7:0,col:g?1:0,gl:g,lean:.05};two(t,{...bb,ry:.45,hop:g?0:.12*Math.abs(Math.sin(d*11)),L:[-1.25,-.1,-.35],R:[-1.1,-.05,-.5],f:g?{e:'wide',m:'o',br:.8,by:.6,gx:.5,gy:.3}:{e:'happy',m:'open',by:.6}},{...bb,ry:-.45,hop:g?0:.12*Math.abs(Math.sin(d*11+.5)),R:[-1.25,-.1,-.35],L:[-1.1,-.05,-.5],f:g?{e:'open',m:talk(l,'open','smile'),br:.3,gx:-.5,gy:.2}:{e:'happy',m:'open',by:.6}});
 put(cake,.1,.6+.06*(g?0:Math.abs(Math.sin(d*11))),1.75);cake.set(.03+.2*k);put(ball,1.8,.9,-.4,0,.78);if(d>0){pop1(V(-.45,1.0,1.7),d,0,.9);pop1(V(.7,1.0,1.7),d,1,.9)}});
/* 16 : envoie ça */
shot(16,T0(16),T0(17),(l,u,t)=>{const v=ez(u),q=bk(l/.25),w=.06*Math.sin(l*8);C([lp(.6,.15,v),lp(1.55,1.4,v),lp(5.6,4.7,v)],[.1,1.2,1],36,-.02,1.2);Se(t,{c:184,l:'gold'});moms(t,{x:-2.6,X:3.6,z:-3.4});
 bo({t,x:-.38,z:1,ry:.1,hz:-.08+w,L:[-1.45,.75,-.2],R:DOWN.R,f:{e:'happy',m:'open',by:.5,bl:.6}});to({t,x:.55,z:1,ry:-.1,hz:.08+w,R:[-.3,.5,-.3],L:mixA([-.4,.15,-.7],[-1.35,.0,-.15],q),pt:q>.5,f:{e:l%1.3<.2?'wink':'open',m:talk(l,'open','smile'),by:.5,bl:.6}});put(ball,1.55,.6,-.3,0,.78);put(nest,-1.5,.0,1.5,.3,1.1);nest.egg.visible=true;nest.egg.scale.set(1,1.25,1);pig[0].pose({x:-1.5,y:.1,z:1.45,ry:.4,sit:1,nod:Math.sin(l*8),s:1.25})});
/* 17 : enfin partis */
const drv=(t,p={})=>{P(Ma,{s:.98,t,sit:1,x:VX+.85,y:.62,z:VZ-.05,L:[-1.15,.05,-.35],R:[-1.15,.05,-.35],f:{e:'open',m:'smile',by:.3},...p});dang(Ma,-1.35)};
shot(17,T0(17),T0(18),(l,u,t)=>{const v=ez(u),j=.07*Math.abs(Math.sin(l*13));C([VX+lp(-1.2,-1.3,v),lp(3.2,3.0,v),VZ+lp(7.6,6.6,v)],[VX+lp(-.1,-.3,v),1.95,VZ-.8],37,.02,1);Se(t,{c:185,l:'gold',x:VX,z:VZ-1});inVan(t,{hop:.02*Math.sin(l*45)});drv(t,{hy:-.1,f:{e:'happy',m:'smile',by:.4}});
 vanK(Bo,-1.2,{t,hop:j*1.5,...HI,hz:.08*Math.sin(l*9),f:LAUGH});vanK(To,-.28,{t,hop:.1-j*1.2,...HI,L:[-.5,.1,-.9],hz:-.08*Math.sin(l*9),f:LAUGH})});
/* 18 : quelqu'un toque à la vitre */
const KN=wt(18,'knocked')-T0(18),E18=TM.lines.find(q=>q.shot===18).end-T0(18);
const linW=(t,p={})=>li({t,s:1.05,x:VX+3.05,z:VZ+.45,ry:-1.0,hy:.1,R:[-.6,.1,-1.2],f:{e:'happy',m:'grin',by:.6},...p});
shot(18,T0(18),T0(18)+E18+.02,(l,u,t)=>{const v=ez(u),n=l-KN,kn=n>-.1&&n<.75?Math.abs(Math.sin((n+.1)*11)):0,s=ez((n-.08)/.15);C([VX+lp(-1.0,1.9,ez((l-.1)/.6)),lp(3.0,2.8,ez((l-.1)/.6)),VZ+lp(6.8,7.4,ez((l-.1)/.6))],[VX+lp(-.2,1.45,ez((l-.1)/.6)),2.05,VZ-.2],38,-.015,1);Se(t,{c:186,l:'gold',x:VX,z:VZ-1});inVan(t,{hop:.012*Math.sin(l*45)});drv(t,{hy:.75*s,f:{e:s>.5?'wide':'open',m:s>.5?'o':'smile',by:.3+.3*s,gx:.6*s}});
 const e=ez((l-KN+.35)/.25);linW(t,{x:VX+lp(4.6,3.05,e),L:[-1.5,.12,-.5+.45*kn]});const S={...(s>.5?CHIN:HI),hy:.4*s,f:s>.5?{e:'wide',m:'teeth',br:.9,by:.7,gx:.7}:LAUGH};vanK(Bo,-1.2,{t,...S});vanK(To,-.28,{t,...S})});
/* 19 : son doigt descend vers le bouton de la vitre ; un premier poil sort. Coupé */
const G0=T0(18)+E18+.02;
shot(19,G0,TM.dur+1,(l,u,t)=>{const D=TM.dur-G0,k=cl(l/D),q=k<.42;Se(t,{c:187,l:'gold',x:VX,z:VZ-1});inVan(t,{hop:.012*Math.sin(l*45)});const a=ez(k/.95);
 drv(t,{hy:.55,L:mixA([-1.5,.1,-.95],[-1.22,.36,-.02],ez(k/.36)),pt:1,f:{e:'open',m:'smile',by:.5,gx:.6}});linW(t,{L:[-2.6,-.75+.25*Math.sin(l*18),-.1],f:{e:'happy',m:'open',by:.7}});const w=.02*Math.sin(l*60),h=cl((k-.6)/.25);
 for(const[c,x]of[[Bo,-1.2],[To,-.28]]){vanK(c,x,{t,...(q?CHIN:{L:[-1.0,.75,-1.5],R:[-1.0,.75,-1.5]}),hy:q?.3:.05,hz:w,f:{e:'wide',m:'teeth',br:1,by:.8,gx:q?.8:0,gy:q?0:.9}});if(h>0){c.hair1.visible=true;c.hair1.scale.set(1.7,bk(h),1.6);c.hair1.position.y=.1-.2*bk(h);c.hair1.rotation.z=.25*Math.sin(l*40)}}
 if(q)C([VX+lp(.5,.7,k),2.7,VZ+lp(6.6,6.0,k/.42)],[VX+1.85,2.05,VZ+.4],36,.02,1);else C([VX+lp(-.85,-.8,k),2.05,VZ+lp(3.4,2.5,ez((k-.42)/.58))],[VX-.75,1.92,VZ-1.2],38,-.03,1)});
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
