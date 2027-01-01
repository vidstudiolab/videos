import * as T from 'three';import * as L from './lib.js';import * as S from './night.js';
const {B,G:Gp,mk,cl,lp,ez,eo,bk,sg,tex,sign,makeChar,MAT,rr,R,pick,seed,F}=L;
await document.fonts.load('40px LG');await document.fonts.ready;
const TM=await(await fetch('timing.json')).json();const W=1080,H=1920;
const ren=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});ren.setPixelRatio(new URLSearchParams(location.search).get('hq')?1.5:1);ren.setSize(W,H,false);ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.toneMapping=T.NeutralToneMapping;ren.setClearColor(0,0);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(40,W/H,.3,4500);
const hemi=new T.HemisphereLight(),sun=new T.DirectionalLight(),fill=new T.DirectionalLight(),pt=new T.PointLight(0xffc070,0,14,1.6),pt2=new T.PointLight(0x9fd0ff,0,7,1.6);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-15,right:15,top:17,bottom:-15,near:1,far:90});sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;sun.shadow.radius=5;sc.add(hemi,sun,sun.target,fill,fill.target,pt,pt2);
const grad=(a,b,c)=>tex(8,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(.45,b);g.addColorStop(.75,c);x.fillStyle=g;x.fillRect(0,0,w,h)});
const PR={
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
function light(n,tx,ty,tz){const p=PR[n];sc.background=p.bg;sc.fog.color.set(p.fog);sun.color.set(p.sun);sun.intensity=p.si;sun.target.position.set(tx,ty,tz);{const day=['morn','noon','gold','day','hall','eve','snow','party','bedn','fall','glow','lift','nite'].includes(n),sx=day?(tx>1?-1:tx<-1?1:-1)*Math.abs(p.sp[0]):p.sp[0],back=cam.position.z<tz?-1:1;sun.position.set(tx+sx*1.8,ty+p.sp[1]*1.8,tz+p.sp[2]*1.8*(day?back:1))};hemi.color.set(p.hs);hemi.groundColor.set(p.hg);hemi.intensity=p.hi;MAT.a.emissiveIntensity=p.a;MAT.l.emissiveIntensity=p.l;fill.intensity=p.f;fill.position.copy(cam.position);fill.target.position.set(tx,ty,tz);ren.toneMappingExposure=p.ex*1.1;night=p.a>1;pt.intensity=0;pt2.intensity=0}
let night=false;sc.fog=new T.Fog(0xffffff,60,300);

/* sets */
const add=o=>{sc.add(o);return o};
const rm=add(S.makeBedroom()),bed=add(S.makeBed()),qu=add(S.makeQuilt()),mo=add(S.makeMonster()),ft=add(S.makeFoot('#f2b58c','#ff5a48')),sk=add(S.makeSock()),bear=add(S.makeBear()),lego=add(S.makeLego()),bag=add(S.makeBag()),fold=[...Array(15)].map((_,i)=>add(S.makeFold(i)));
/* actors */
const fingers=(c,i)=>{const e=c.arms[i].e;for(let k=0;k<4;k++)mk(e,.062,.14,.13,c.o.skin,-.105+k*.07,-.5,0,.028);mk(e,.08,.17,.12,c.o.skin,(i?-1:1)*.19,-.4,0,.03).rotation.z=(i?1:-1)*-.6};
const per=o=>{const c=makeChar(o);for(const l of c.legs)mk(l,.475,.05,.605,'#ffffff',0,-.7,.05,.02);for(const i of[0,1])fingers(c,i);c.kn=c.legs.map(l=>{const g=Gp(l,0,-.42,.02);mk(g,.43,.6,.44,o.pants,0,-.3,0,.06);mk(g,.45,.17,.58,o.shoe,0,-.62,.05,.06);g.visible=false;return g});c.ptr=mk(c.arms[1].e,.075,.26,.11,c.o.skin,-.03,-.6,.02,.03);c.pr=mk(c.arms[0].e,.08,.27,.12,c.o.skin,.105,-.6,.02,.03);c.ptr.visible=c.pr.visible=false;return c};
const Bo=per({skin:'#f2b58c',hair:'curly',hc:'#4a2c1c',brow:'#3a2014',shirt:'#ff5a48',stripe:'#ffe2b0',pants:'#ff5a48',shoe:'#ffffff'});const sockM=[0,1].map(i=>{const q=[];Bo.legs[i].children.forEach((m,j)=>{if(j===1||j===2){m.material=m.material.clone();q.push(m)}});q.push(mk(Bo.legs[i],.465,.06,.6,'#ff4f7a',0,-.6,.05,.02));const st=Gp(Bo.legs[i]),to=Gp(Bo.legs[i]);for(const z of[-.12,.06,.24])mk(st,.455,.02,.09,'#ff4f7a',0,-.722,z,.005);for(let k=0;k<4;k++)mk(to,k?.095:.13,.14,.12,'#f2b58c',(i?-1:1)*(-.15+k*.105),-.66,.37,.04);q.push(st,to);return q});
const Ma=per({skin:'#eaa67e',hair:'bun',hc:'#5a341f',brow:'#4a2816',shirt:'#ff8fb0',jacket:1,inner:'#fff1f5',trim:'#ff6f98',pants:'#ffb8cc',shoe:'#ffffff'});
const ALL=[Bo,Ma];ALL.forEach(c=>sc.add(c.root));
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
const chc=q=>chM.forEach((m,i)=>m.color.set(q[i%q.length]));const duC=(a,b)=>duM.forEach((m,i)=>{m.color.set(i?b:a);m.emissive.set(a);m.emissiveIntensity=.2});duC('#ffffff','#dfe6ff');
let FLS=0,SPL=null;const CY={};
const talk=(t,a='open',b='o')=>t%.24<.14?a:b;
const dec=(x,w=50,d=8)=>x>0?Math.sin(x*w)*Math.exp(-x*d):0;
const PI=Math.PI,Q=PI/2,MT=S.MT,DOWN={L:[0,.08,-.15],R:[0,.08,-.15]},HUG={L:[-.95,-.1,-1.0],R:[-.95,-.1,-1.0]},LAP={L:[-.55,.12,-.5],R:[-.55,.12,-.5]},MUFF={L:[-1.25,-.38,-1.75],R:[-1.25,-.38,-1.75]},GRIP={L:[-1.35,.05,-1.15],R:[-1.35,.05,-1.15]};
const P=(c,p)=>{c.pose(p);c.ptr.visible=c.pr.visible=false;c.kn.forEach(k=>k.visible=false);c.legs.forEach(l=>l.visible=!p.nl);return c};
/* bo : le héros. sock = nombre de chaussettes ; inB : assis dans le lit, jambes tendues vers la caméra */
const SKN='#f2b58c',bo=(p,o={})=>{P(Bo,{s:.98,...DOWN,...p});sockM.forEach((q,i)=>{const on=o.sock===2||(i===0&&o.sock!==0);q[0].material.color.set(on?'#ffffff':SKN);q[1].material.color.set(on?'#ffffff':SKN);q[2].visible=q[3].visible=on;q[4].visible=!on})};
const inB=(p,o={})=>{bo({x:0,y:MT-.32,z:-3.75,sit:1,...LAP,...p},o)};
/* couverture : cov = hauteur devant lui (0,35 taille, 1,3 nez), f = bosse du pied */
const quilt=(cov,o={})=>{const b=[[o.x||0,-2.95,cov,1.15,.45],[-.25,-1.8,.42,.95,.3],[.3,-1.7,.42,.95,.3],...(o.b||[])];qu.visible=true;qu.set({top:o.top??-3.35,foot:o.foot,bumps:b,t:o.t,sh:o.sh,lift:o.lift})};
const Se=(t,o={})=>{light('nite',o.x||0,o.y||1.8,o.z??-2);rm.visible=bed.visible=true;rm.anim(t);rm.door(o.door||0);rm.closet2(o.cl||0);for(const k of['front','left','right'])rm[k].visible=!(o.hide||[]).includes(k);if(o.lego!==0)put(lego,3.0,0,1.35,.3,1.15);if(o.bag!==0)put(bag,4.5,0,.75+(o.bz||0),-1.25,.95);pt.color.set('#ffb060');pt.position.set(-2.4,2.6,-3.9);pt.intensity=9;pt.distance=9};
const FR={hide:['front']};
const m=p=>{mo.visible=true;mo.set(p)};
const arcP=(a,b,u,h)=>[lp(a[0],b[0],u),lp(a[1],b[1],u)+h*Math.sin(u*PI),lp(a[2],b[2],u)];
const steam=(x,y,z,t,o={})=>{for(let i=0;i<(o.n||10);i++){const d=dust[i*2+1],q=(t*.9+i/(o.n||10))%1;d.visible=true;d.position.set(x+(i%3-1)*.28+.12*Math.sin(q*8+i),y+q*1.1,z);d.scale.setScalar((o.s||.13)*Math.sin(q*PI))}};

/* 1 : en plein vol vers le lit, la main sort de dessous et lui attrape la chaussette ; la caméra part de face, passe à côté de lui et finit derrière la main */
const keys=(K,l)=>{let i=0;while(i<K.length-2&&l>K[i+1][0])i++;const n=K.length,g=j=>K[Math.max(0,Math.min(n-1,j))],u=cl((l-K[i][0])/(K[i+1][0]-K[i][0])),[a,b,c,d]=[g(i-1),g(i),g(i+1),g(i+2)];return[1,2,3].map(k=>{const dt=c[0]-b[0],m1=(c[k]-a[k])/Math.max(.01,c[0]-a[0])*dt,m2=(d[k]-b[k])/Math.max(.01,d[0]-b[0])*dt,u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*b[k]+(u3-2*u2+u)*m1+(3*u2-2*u3)*c[k]+(u3-u2)*m2})};
const KC=[[0,-1.5,1.0,.7],[.24,-3.0,1.5,1.3],[.5,-3.5,2.3,2.6],[.8,-2.4,3.1,4.2],[1.12,-1.1,3.5,5.0],[1.7,-.7,3.3,4.4]];
shot(1,0,T0(2),(l,u,t)=>{const fl=cl(l/.72),fz=lp(fl,ez(fl),.6),g=ez(l/.2),st=l<.95,snap=l-.95,tw=ez((l-.4)/.3);
 const bx=lp(.5,0,fz),by=lp(.95,MT-.32,fz)+1.25*Math.sin(fl*PI),bz=lp(4.3,-3.75,fz),bd=dec(l-.7,24,6);
 const lk=[lp(bx*.7,.6,ez((l-.45)/.4)),lp(by+1.05,2.15,ez((l-.42)/.35)),lp(bz-.2,-2.0,ez((l-.42)/.4))];
 C(keys(KC,l),lk,lp(45,41,cl(l)),lp(.22,-.02,ez(l/.7))+.03*dec(snap,40,6),1);Se(t,{lego:0,hide:l>.45?['front']:[]});quilt(.05,{top:-2.6});fill.intensity=lp(2.3,.55,ez((l-.15)/.35));
 bo({t,x:bx,y:by+.12*bd,z:bz,ry:lp(PI,2*PI,tw),rx:lp(.5,0,tw)-.35*ez(snap/.12)*(1-ez((snap-.3)/.4)),sit:tw>.6,hx:lp(-.4,0,tw),L:mix([-2.8,-.5,-.1],[-1.5,-.45,-.6],tw),R:mix([-2.6,-.6,-.15],[-1.7,-.5,-.5],tw),f:{e:'wide',m:l<1.3?'yell':'wavy',mh:1,br:.6,by:.9,gy:tw>.8?.5:0}},{sock:st?2:1});
 if(tw<=.6){Bo.legs[0].rotation.x=.55*Math.sin(l*34);Bo.legs[1].rotation.x=lp(.5,.95,g)}else if(st)Bo.legs[1].rotation.x=-1.8;
 Bo.root.updateMatrixWorld(true);const a0=V(0,-.62,.08);Bo.legs[1].localToWorld(a0);
 const q=ez((l-.26)/.38),hb=[lp(lp(1.0,a0.x+.1,g),.85,q),lp(lp(.7,a0.y-.1,g),1.95,q),lp(lp(1.7,a0.z+.15,g),.9,q)],hp=st?hb:[hb[0]+.25*ez(snap/.4),1.95+.35*Math.sin(cl(snap/.25)*PI)-1.75*ez((snap-.2)/.35),.9+.35*ez(snap/.15)-1.7*ez((snap-.3)/.35)];
 if(!(snap>.62))m({t,p:hp,ry:PI+.35*(1-q),rx:lp(.55,-.25,q),rz:lp(.35,-.1,q),curl:lp(.05,1.15,ez((l-.11)/.13)),s:.92,via:[[.5,.4,-.2],[.75,.5,.5]]});
 if(l>.1&&snap<.6){const b0=V(hp[0],hp[1]+.42,hp[2]-.2);sk.visible=true;if(st)sk.span(b0,a0);else sk.span(b0,V(hp[0]+.25*Math.sin(snap*20),hp[1]+1.25-.4*cl(snap*4),hp[2]-.1))}
 if(l<.42)for(let i=0;i<10;i++){const s=stk2[i];s.visible=true;const w=s.userData;s.position.set(bx+Math.cos(w[0])*w[1],by+1+Math.sin(w[0])*w[1]*.7,bz+1.2+w[2]*1.8);s.rotation.set(0,.06,0);s.scale.set(1.3,1.3,1.5)}
 if(snap>0)burst(V(.3,2.2,-.6),snap,{n:12,sp:1,w:1.2,up:1.6,s:.55})});
chc(['#ffffff','#ff4f7a','#ffd257','#ffffff']);
/* 2 : mains sur la bouche */
shot(2,T0(2),T0(3),(l,u,t)=>{const v=ez(u);C([lp(.7,.2,v),lp(3.3,3.0,v),lp(1.3,.5,v)],[0,2.35,-3.6],36,lp(.04,-.02,v),1);Se(t,FR);quilt(.0,{top:-1.7});
 inB({t,...MUFF,hz:.03*Math.sin(l*40),lean:.05,f:{e:'wide',m:'none',br:1,by:.6,gx:l>.6?.9:-.5}});Bo.arms.forEach(a=>a.a.rotation.x+=.02*Math.sin(l*44));Bo.legs[1].rotation.z=.12*Math.sin(l*22);sweatOn(Bo,t)});
/* 3 : maman tire le sac */
const K3=wt(3,'cancels')-T0(3);
shot(3,T0(3),T0(4),(l,u,t)=>{const v=ez(u),k=ez((l-K3+.05)/.45),j=ez((l-K3-1.1)/.4);C([lp(-1.6,-1.0,v),lp(2.5,2.2,v),lp(.1,.6,v)],[5.0,1.75,2.5],37,lp(-.03,.02,v),1);Se(t,{x:4.6,z:2.6,door:1,lego:0,bag:0});pt.position.set(6.6,3.4,3.4);pt.intensity=26;pt.distance=8;
 const bz=lp(1.55,2.75,k);put(bag,4.55,.12*Math.sin(k*PI)*2,bz,-1.25,.95);
 P(Ma,{t,s:1.12,x:5.75,z:3.35,ry:-Q-.25,lean:lp(0,.22,k),L:[-.55,-.5,-1.7],R:mix([-.55,-.5,-1.7],[-1.05,.3,-.1],k),hz:.06,hx:.08,f:{e:'half',m:l<K3+.9?talk(l,'open','flat'):'flat',br:-.8}});
 });
/* 4 : sous la couverture */
shot(4,T0(4),T0(4.5),(l,u,t)=>{const v=ez(u),k=ez((l-.25)/.4);C([lp(-2.6,-1.9,v),lp(4.0,3.5,v),lp(3.4,2.6,v)],[0,1.95,-2.6],40,lp(-.04,.0,v),1);Se(t,FR);quilt(lp(.1,1.28,k),{t,top:lp(-2.7,-3.4,k)});
 inB({t,L:mix([-.9,.1,-.4],GRIP.L,k),R:mix([-.9,.1,-.4],GRIP.R,k),lean:.35*(1-k),f:{e:k>.8?'open':'closed',m:'teeth',br:.6}})});
/* 4.5 : à l'épreuve des monstres */
const M4=wt(4.5,'monster')-T0(4.5),B4=wt(4.5,'blankets')-T0(4.5);
shot(4.5,T0(4.5),T0(5),(l,u,t)=>{const v=ez(u),r=ez((l-.25)/.4),x=ez((l-M4-.75)/.4);C([lp(1.6,.7,v),lp(3.3,3.0,v),lp(4.6,4.0,v)],[0,1.95,-1.5],40,lp(.03,-.02,v),1);Se(t,FR);const tp=[B4+.05,B4+.38,M4,M4+.3].reduce((a,q)=>a+Math.exp(-Math.pow((l-q)*11,2)),0);
 quilt(1.28,{t,b:[[-.7,-.75,.3-.12*tp,.7]]});inB({t,...GRIP,hz:.05*Math.sin(l*5),f:{e:l>M4?'happy':'open',m:'smile',br:-.2,gy:.7,gx:-.4}});
 m({t,p:[-.6,lp(.1,1.75,r)-.12*tp-2.0*x,lp(.4,.3,r)-.4*tp],ry:PI-.35,rx:-.2-.45*tp,rz:.25,curl:.3+.3*tp,s:.78,via:[[-.8,.4,-.1],[-.85,.5,.55]],wig:.5})});
/* 5 : le pied brûle sous la couverture */
shot(5,T0(5),T0(5.5),(l,u,t)=>{const v=ez(u),h=ez((l-.2)/.8);C([lp(1.6,1.2,v),lp(3.1,2.9,v),lp(3.2,2.6,v)],[.12,2.0,-1.9],37,lp(-.03,.03,v),1);Se(t,FR);const w=.05*Math.sin(l*22)*h;quilt(.75,{t,b:[[.5+w,-.85,.85+.06*Math.sin(l*18)*h,.62,.3]]});
 inB({t,...LAP,f:{e:h>.5?'half':'open',m:h>.5?'wavy':'flat',br:.8,gy:.7,gx:.3}});steam(.5,2.5,-.7,t,{s:.17*h});sweatOn(Bo,t)});
/* 5.5 : un orteil dehors, puis la main */
const TO=wt(5.5,'stuck')-T0(5.5),TE=wt(5.5,'toe')-T0(5.5);
shot(5.5,T0(5.5),T0(6),(l,u,t)=>{const v=ez(u),k=ez((l-TO)/.4),r=ez((l-TE-.35)/.45),gr=ez((l-TE-1.12)/.12),bk_=ez((l-TE-1.02)/.14);C([lp(1.5,.9,v),lp(3.0,2.9,v),lp(5.2,4.6,v)],[.05,lp(2.0,2.25,r),-1.3],39,lp(.03,-.03,v)+.02*dec(l-TE-1.15,40,6),1);Se(t,FR);
 quilt(lp(.75,.95,bk_),{t,b:[[.5,-.8,.95-.35*bk_,.62,.3]]});const fz=lp(-1.0,.12,k)-1.7*bk_;if(bk_<.95){put(ft,.5,MT+.42,fz,0,.95);ft.wig(t,1-r);ft.hot(.4*(1-k))}
 inB({t,...(bk_>.3?GRIP:LAP),f:{e:r>.45?'wide':k>.6?'closed':'half',m:r>.45?(bk_>.3?'yell':'o'):'smile',br:r>.45?.6:.4,by:r>.45?.9:.2,gy:.5,gx:.4}});
 m({t,p:[lp(-1.0,-.75,r)+.9*gr,lp(.0,2.35,r)-.1*gr,lp(.5,.75,r)-.4*gr],ry:PI-.35,rz:lp(.1,.3,r)+.35*gr,rx:lp(0,-.15,r)-.35*gr,curl:lp(.2,.3,r)+.95*gr,sp:1.2,s:.92,wig:1-gr,via:[[-.5,.4,-.1],[-.5,.6,.9]]});
 if(bk_>.3)puff(V(.5,MT+.4,-.4),l-TE-1.1,{r:.8,s:.16})});
/* 6 : il lance l'ours */
const TH=wt(6,'threw')-T0(6);
shot(6,T0(6),T0(6.5),(l,u,t)=>{const v=ez(u),k=eo((l-TH)/.22),q=cl((l-TH-.08)/.6);C([lp(3.0,2.4,v),lp(3.6,3.1,v),lp(4.2,3.7,v)],[.15,1.75,-1.7],41,lp(.04,-.02,v),1);Se(t,FR);quilt(.5,{t});
 inB({t,lean:lp(-.2,.35,k),L:LAP.L,R:mix([-2.9,-.1,-.6],[-1.2,-.1,-.1],k),f:{e:'open',m:l>TH?'shout':'teeth',br:-.8}},{});
 const h0=l<TH+.08?hold(Bo,0).toArray():[-.7,3.6,-3.3],p=q>0?arcP(h0,[-.15,.35,-.2],q,.7):h0;if(p[2]<-.5||p[1]>.36){put(bear,p[0],p[1]-.3,p[2],0,.95);bear.rotation.x=q*9;bear.wrap.visible=false}
 const o=ez((l-.55)/.3);m({t,p:[-.2,lp(.1,1.0,o)-.75*ez((q-.93)*14),lp(-.2,.75,o)-.9*ez((q-.93)*14)],ry:PI,rx:.9,curl:.2+.9*ez((q-.88)*9),s:1,via:[[-.2,.35,-.2]]})});
/* 6.5 : l'ours revient, bordé */
const TB=wt(6.5,'threw')-T0(6.5),BB=wt(6.5,'back')-T0(6.5);
shot(6.5,T0(6.5),T0(7),(l,u,t)=>{const v=ez(u),q=cl((l-TB)/(BB+.05-TB)),b=l-BB-.05,s=ez((l-BB-.35)/.3);C([lp(-.5,-.2,v),lp(3.1,2.75,v),lp(3.2,1.7,ez((l-BB+.2)/.7))],[0,lp(1.95,2.2,q),lp(-2.4,-3.3,q)],38,lp(-.04,.03,v)+.03*dec(b,40,7),1);Se(t,FR);quilt(.4-.34*s,{t});
 inB({t,rx:-.22*Math.exp(-Math.max(0,b)*5)*(b>0?1:0),...(q<1?{L:[-1.4,-.4,-.6],R:[-1.4,-.4,-.6]}:s>0?{L:[-.85,-.22,-1.0],R:[-.85,-.22,-1.0]}:{L:[-1.5,.4,-.3],R:[-1.5,.4,-.3]}),hx:.18*s,f:{e:b>0?(b<.3?'closed':'wide'):'open',m:b>.35?'flat':'o',br:.4,by:s*.8,gy:.9*s}},{});
 const pe=[0,MT+1.55,-2.95],p=q<1?arcP([-.1,.4,.3],pe,q,.6):[0,lp(pe[1],MT+.2,s),lp(-2.95,-2.92,s)];put(bear,...p,0,lp(.95,.85,s));bear.wrap.visible=true;bear.rotation.x=q<1?(1-q)*-9:0;bear.rotation.z=.12*Math.sin(l*10)*s;
 if(q<.5)m({t,p:[-.75,lp(.4,1.75,eo(l/TB*.6+q)),.1],ry:PI-.35,rx:-.5,rz:.3,curl:.45,s:.85,via:[[-.6,.35,-.1],[-.7,.45,.4]]});if(b>0)burst(V(0,3,-2.8),b,{n:9,w:.9,up:1.3,s:.4})});
/* 7 : il court vers la lumière */
const run=k=>[lp(-.2,2.5,k),lp(.75,1.25,k)];
shot(7,T0(7),T0(7.5),(l,u,t)=>{const w=l*21,k=l/1.4,[x,z]=run(k),h=ez((l-.2)/1.15);C([lp(4.7,5.1,u),lp(1.7,2.0,u),lp(4.6,5.6,u)],[lp(.7,2.35,u),1.55,lp(.2,.75,u)],lp(43,41,u),.05*Math.sin(l*10),1);Se(t,{x,z,hide:['right','front']});quilt(.05,{t,top:-2.2});
 bo({t,x,z,ry:Q-.6,walk:w,wa:1.35,lean:.28,L:[-1.75+.12*Math.sin(w),.05,-.1],f:{e:'wide',m:'yell',br:.4,by:.7}});
 const lag=lp(2.6,.15,h),mx=x+1.0-lag,mz=z-.95;m({t,p:[mx,1.0+.07*Math.abs(Math.sin(t*18)),mz],ry:Q-.5,rx:-.3,rz:PI,curl:.25,step:t*30,s:.95,sp:1.3,st:.2,via:[[0,.4,-.5],[Math.max(.1,mx-1.7),1.1,mz-.35]]});
 for(let i=0;i<8;i++){const d=dust[i],q=(l*2.4+i/8)%1;d.visible=true;d.position.set(x-.4-q*1.1,.15+q*.35,z-.2+d.userData[3]*.4);d.scale.setScalar(.16*(1-q))}});
/* 7.5 : elle court plus vite, et l'emporte juste avant les briques */
const FA=wt(7.5,'faster')-T0(7.5);
shot(7.5,T0(7.5),T0(8),(l,u,t)=>{const g=ez((l-FA+.08)/.16),up=ez((l-FA-.08)/.35),bb=ez((l-FA-.42)/.75);const x0=lp(1.75,2.4,cl(l/FA)),z0=1.35;C([lp(3.2,1.2,bb),lp(1.6,3.5,bb),lp(6.9,6.4,bb)],[lp(2.0,.1,bb),lp(1.4,2.2,bb),lp(1.0,-1.6,bb)],41,lp(.05,-.03,u)+.03*dec(l-FA,36,6),1);Se(t,{x:lp(2.4,0,bb),z:0,...FR});quilt(.05,{t,top:-2.2});
 const bx=lp(x0,0,bb),by=lp(lp(0,.95,up),MT-.1,bb)+1.2*Math.sin(bb*PI),bz=lp(z0,-3.2,bb),rz=lp(0,.3,up)*(1-bb);
 bo({t,x:bx,y:by,z:bz,ry:lp(Q-.65,0,bb),rz,lean:.15,walk:l*26,wa:1.4,L:mix([-1.7,0,-.1],[-2.6,-.5+.3*Math.sin(l*24),-.1],up),R:mix([.6,.1,-.6],[-2.6,-.5+.3*Math.cos(l*24),-.1],up),f:{e:'wide',m:'yell',br:.6,by:.9}});
 const o=eo(l/FA);m({t,p:[bx-lp(1.7,.5,o)-.1*up,lp(lp(.7,1.05,o),by+.88,up),bz-.5],ry:0,rx:0,rz:-Q+.1,curl:lp(.1,1.05,g),sp:.7,s:1.12,to:1,via:[[-.2,.4,-.1],[lp(.1,-1.9,bb),lp(.55,1.4,up*.5+bb*.5),lp(.7,-.6,bb)]]})});
/* 8 : l'envie d'appeler maman */
shot(8,T0(8),T0(9),(l,u,t)=>{const v=ez(u),i=ez((l-1.5)/.7);C([lp(-1.0,-.3,v),lp(2.7,2.6,v),lp(1.0,-.1,v)],[0,2.42,-3.6],35,lp(.03,-.02,v),1);Se(t,FR);quilt(.55,{t});
 inB({t,L:[-.95,-.22,-1.25],R:[-.95,-.22,-1.25],br:.05*i,hx:-.1*i,hz:.02*Math.sin(l*30),f:{e:l%1.3<.1?'closed':'open',m:i>.35?(i>.7?'yell':'o'):'wavy',mh:i>.7?.7:1,br:1,by:.3,wet:1,gx:.8}});put(bear,0,MT+.12,-2.98,0,.82);bear.wrap.visible=true});
/* 9 : il se tait, et donne son pied */
const A9=wt(9,'and')-T0(9),G9=wt(9,'gave')-T0(9),FT=wt(9,'foot')-T0(9);
shot(9,T0(9),T0(10),(l,u,t)=>{if(l<A9-.05){const v=ez(l/A9);C([lp(.5,.2,v),2.65,lp(-.5,-.9,v)],[0,2.45,-3.6],35,lp(-.02,.02,v),1);Se(t,FR);quilt(.55,{t});const c=l>.4;inB({t,L:[-.95,-.22,-1.25],R:[-.95,-.22,-1.25],hx:c?.06:-.1,f:{e:c?'open':'closed',m:c?'flat':'o',br:c?-.5:1,wet:1}});put(bear,0,MT+.12,-2.98,0,.82);bear.wrap.visible=true;return}
 const d=l-A9+.05,v=ez(d/3),k=ez((l-G9)/.75),r=ez((l-FT-.2)/1.1),tr=.03*Math.sin(l*42);C([lp(1.9,1.3,v),lp(3.0,2.8,v),lp(5.4,4.3,v)],[.1,2.15,-1.3],39,lp(.03,-.02,v),1);Se(t,FR);quilt(.6,{t,b:[[.5,-.85,.95,.62,.3]]});put(ft,.5+tr,MT+.42,lp(-1.0,.15,k),0,.95);ft.wig(t,.3);ft.hot(0);
 inB({t,...HUG,hy:-.35*k,hx:.05,hz:tr,f:{e:'closed',m:'wavy',br:1,by:.2}});put(bear,0,MT+.12,-2.98,0,.82);bear.wrap.visible=true;
 m({t,p:[lp(-1.1,-.72,r),lp(.0,2.45,r),lp(.5,.8,r)],ry:PI-.4,rz:lp(.1,.38,r),rx:lp(0,-.15,r),curl:.4-.1*r,sp:1.3,s:.98,wig:.7,via:[[-.6,.4,-.1],[-.7,.6,.95]]})});
/* 10 : elle le borde */
const TK=wt(10,'tucked')-T0(10);
shot(10,T0(10),T0(11),(l,u,t)=>{const v=ez(u),k=ez((l-TK+.2)/.5),p=[TK+.75,TK+1.08].reduce((a,q)=>a+Math.exp(-Math.pow((l-q)*9,2)),0),e=l>TK+.62;C([lp(2.0,1.2,v),lp(3.7,3.5,v),lp(5.4,4.6,v)],[-.05,2.15,-1.4],39,lp(-.02,.02,v),1);Se(t,FR);
 quilt(.6,{t,foot:lp(S.ZF,.28,k),b:[[.5,lp(-.85,-.35,k),1.12-.1*p,lp(.62,1.0,k),.4]]});if(k<.75)put(ft,.5,MT+.42,.15,0,.95);
 inB({t,...HUG,hy:-.3*(1-ez((l-TK-.6)/.2)),f:{e:e?(l>TK+1.1?'wide':'one'):'closed',m:l>TK+1.05?'o':'wavy',br:e?.3:1,by:e?.7:.2,gy:.7,gx:.3}});put(bear,0,MT+.12,-2.98,0,.82);bear.wrap.visible=true;
 const q=ez((l-TK-.3)/.3);m({t,p:[lp(-.95,-.6,k),lp(3.05,2.62,k)+.38*q-.42*p,lp(-.75,.35,k)-.35*q],rx:Q+.15,ry:0,rz:-Q,curl:lp(.6,.18,q),sp:.8,s:.85,via:[[-1.7,.4,-.1],[-2.3,1.5,.5]],from:[-.6,.42,-2]})});
/* 11 : la chaussette, pliée */
const BK=wt(11,'back')-T0(11);
shot(11,T0(11),T0(11.5),(l,u,t)=>{const v=ez(u),k=ez((l-.05)/.45);C([lp(-1.6,-1.0,v),lp(3.3,3.1,v),lp(2.6,1.9,v)],[0,2.15,-2.4],38,lp(.03,-.02,v),1);Se(t,FR);quilt(.5,{t,foot:.0});
 inB({t,...HUG,lean:.12*k,f:{e:l>BK?'wide':'open',m:l>BK+.2?'open':'o',by:.8,gy:.6,gx:.2}});put(bear,-.75,MT+.45,-3.2,.3,.8);bear.wrap.visible=true;
 const p=[lp(2.0,.62,k),lp(1.9,2.4,k),lp(-1.4,-1.9,k)];m({t,p,ry:0,rx:-Q,rz:Q-.1,curl:.22,sp:1.1,s:.95,from:[.6,.42,-2],via:[[2.0,.45,-1.6],[2.5,1.4,-1.5]]});
 const f=fold[0];put(f,p[0]-.15,p[1]+.26,p[2],.1,1.15)});
/* 11.5 : toutes les chaussettes */
const AL=wt(11.5,'all')-T0(11.5);
shot(11.5,T0(11.5),T0(12),(l,u,t)=>{const v=ez(u),k=ez((l-AL+.4)/.4),n=15,c=l-AL;C([lp(1.5,.8,v),lp(3.0,3.5,v),lp(4.0,4.4,v)],[-.1,lp(2.2,2.75,k),-2.3],40,lp(-.03,.03,v)+.025*dec(c,36,6),1);Se(t,FR);quilt(.45,{t,foot:.0});
 const lg=l>AL+.75;inB({t,x:.55,...(lg?{L:[-2.6,-.55,-.2],R:[-2.6,-.55,-.2]}:HUG),hop:lg?.05*Math.abs(Math.sin(l*12)):0,hy:lg?-.1:-.35,hx:-.1,f:{e:lg?'happy':'wide',m:lg?'open':'o',by:.9,gx:-.8,gy:-.4}});
 for(let i=0;i<n;i++){const w=.05*Math.sin(l*6+i*.35)*i*.12+.18*dec(c,18,4)*i*.06;put(fold[i],-.72+w,lp(5.6,MT+.42,ez(c/.12+1))+i*.27+(c<0?3*(1-ez(c/.3+1)):0),-2.25,(i%3-1)*.14,1.12)}
 const tY=MT+.42+n*.27;m({t,p:[-.75+.12*dec(c,18,4),tY+.3+(c<0?3*(1-ez(c/.3+1)):0)+1.2*ez((c-.5)/.5),-2.1],ry:PI,rx:-1.35,curl:.3,s:1,via:[[-2.2,.5,-1.5],[-2.6,3,-1.2]],from:[-.6,.42,-1.8]});if(c>0)puff(V(-.7,MT+.5,-1.9),c,{r:1.1,s:.17})});
/* 12 : tous les deux */
shot(12,T0(12),T0(13),(l,u,t)=>{const v=ez(u),w=Math.sin(l*7);C([lp(-3.4,-1.6,v),lp(4.4,3.4,v),lp(5.2,3.4,v)],[.1,2.2,-2.6],lp(41,39,v),lp(.04,-.02,v),1);Se(t,FR);quilt(.55,{t,foot:.0,b:[[.3,-.9,.5,.9]]});
 inB({t,...HUG,hz:.09*w,hy:.1,f:{e:'happy',m:'smile'}});put(bear,0,MT+.12,-2.98,0,.82);bear.wrap.visible=true;for(let i=0;i<6;i++)put(fold[i],-1.2+.01*w*i,MT+.12+i*.24,-3.7,(i%3-1)*.14,1);
 m({t,p:[.42+.16*w,3.98-.05*Math.abs(w),-3.65],ry:0,rx:Q-.1,rz:Q-.12,curl:.42,s:.95,from:[.6,.42,-2],via:[[2.1,.45,-2.0],[2.6,2.2,-2.9]]})});
/* 13 : l'armoire s'ouvre */
const O13=wt(13,'opened')-T0(13);
shot(13,T0(13),T0(14),(l,u,t)=>{const v=ez(u),k=ez((l-O13+.25)/1.1);C([lp(-1.6,-.9,v),lp(2.7,2.5,v),lp(1.7,1.2,v)],[5.2,1.75,-.95],40,lp(-.03,.03,v),1);Se(t,{x:4.4,z:-1,cl:.5*k,lego:0});pt.intensity=0;quilt(.4,{t});
 const s=ez((l-O13)/.3);m({t,p:[1.75,2.0+.03*Math.sin(l*60)*s,-1.0],ry:Q+.2,rx:-.1,rz:.1,curl:.45-.3*s,sp:1+.4*s,s:.62,from:[0,.42,-2.4],via:[[1.75,.35,-1.6],[1.8,.5,-1.1]]});for(let i=0;i<6;i++){const d=dust[i*2+1],q=(l*.6+i/6)%1;d.visible=k>0;d.position.set(5.1-q*.9,.15+.1*i%.4,-1.6+(i-3)*.2);d.scale.setScalar(.2*Math.sin(q*PI)*k)}});
/* 14 : elle se cache derrière lui ; il va crier... coupé */
const H14=wt(14,'hid')-T0(14),E14=TM.lines[TM.lines.length-1].end-T0(14);
shot(14,T0(14),TM.dur+.1,(l,u,t)=>{const A=E14+.35,B0=A+1.1;
 if(l>A&&l<B0){const d=l-A,v=ez(d/1.1);C([lp(1.7,2.3,v),lp(2.4,2.2,v),lp(1.0,.5,v)],[5.3,1.75,lp(-.6,-.75,v)],45,lp(.03,-.03,v),1);Se(t,{x:4.4,z:-1,cl:lp(.5,1.15,ez(d/1)),lego:0});pt.intensity=0;return}
 const e=l>=B0,d=l-B0,k=ez((l-H14+.1)/.4),i=e?cl((d-.1)/1.75):0,cv=e?ez((d-.3)/1.75):0,sh=.025*Math.sin(l*55)*k,v=e?ez(d/1.7):ez(l/A);
 C(e?[lp(.5,.2,v),2.7,lp(.6,-.35,v)]:[lp(-1.0,-.5,v),2.9,lp(1.6,1.0,v)],[0,lp(2.45,2.5,v),-3.6],e?37:39,e?lp(-.02,.03,v):lp(-.03,.02,v),1);Se(t,FR);quilt(e?.75:.6,{t,sh:e});
 inB({t,...GRIP,x:sh*.5,br:.12*i,hx:-.16*i,f:{e:'wide',mh:e?Math.round(lp(.5,1.15,cl((i-.4)/.6))*20)/20:1,m:e?(i>.45?'yell':i>.15?'o':'wavy'):(l>H14?'wavy':'flat'),br:.9,by:.9,gx:e?.6*(1-i):.9}},{});
 // derrière lui, puis vers sa bouche
 const p0=[-1.3,3.0,-2.4],p1=[-.55,2.55,-4.6],p2=[-1.42,2.22,-2.7],p=e?arcP([-1.5,2.7,-4.2],p2,cv,.1):arcP(p0,p1,k,1.1);m({t,p:[p[0]+sh,p[1]+sh,p[2]],ry:e?PI:lp(PI,0,k),rx:0,rz:e?Q-.1:lp(.1,-.5,k),curl:e?lp(.1,.3,cv):lp(.3,.95,k),sp:e?.7:.9,s:e?.82:.95,from:[-.8,.42,-2.6],via:e?[[-2.05,.45,-3.0],[-2.7,1.5,-3.0]]:[[-2.05,.45,-3.0],[-2.3,1.6,-3.8]]});if(e)sweatOn(Bo,t)});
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
