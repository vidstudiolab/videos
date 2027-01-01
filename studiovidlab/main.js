import * as T from 'three';import * as L from './lib.js';import * as S from './park.js';
const {B,G:Gp,mk,cl,lp,ez,eo,bk,sg,tex,sign,makeChar,MAT,rr,R,pick,seed,F}=L;
await document.fonts.load('40px LG');await document.fonts.ready;
const TM=await(await fetch('timing.json')).json();const W=1080,H=1920;
const ren=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});ren.setPixelRatio(new URLSearchParams(location.search).get('hq')?1.5:1);ren.setSize(W,H,false);ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.toneMapping=T.NeutralToneMapping;ren.setClearColor(0,0);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(40,W/H,.3,4500);
const hemi=new T.HemisphereLight(),sun=new T.DirectionalLight(),fill=new T.DirectionalLight(),pt=new T.PointLight(0xffc070,0,14,1.6),pt2=new T.PointLight(0x9fd0ff,0,7,1.6);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-15,right:15,top:17,bottom:-15,near:1,far:90});sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;sun.shadow.radius=5;sc.add(hemi,sun,sun.target,fill,fill.target,pt,pt2);
const grad=(a,b,c)=>tex(8,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(.45,b);g.addColorStop(.75,c);x.fillStyle=g;x.fillRect(0,0,w,h)});
const PR={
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
function light(n,tx,ty,tz){const p=PR[n];sc.background=p.bg;sc.fog.color.set(p.fog);sun.color.set(p.sun);sun.intensity=p.si;sun.target.position.set(tx,ty,tz);{const day=['morn','noon','gold','day','hall','eve','snow','party','bedn','fall','glow','lift','nite','cafe','park'].includes(n),sx=day?(tx>1?-1:tx<-1?1:-1)*Math.abs(p.sp[0]):p.sp[0],back=cam.position.z<tz?-1:1;sun.position.set(tx+sx*1.8,ty+p.sp[1]*1.8,tz+p.sp[2]*1.8*(day?back:1))};hemi.color.set(p.hs);hemi.groundColor.set(p.hg);hemi.intensity=p.hi;MAT.a.emissiveIntensity=p.a;MAT.l.emissiveIntensity=p.l;fill.intensity=p.f;fill.position.copy(cam.position);fill.target.position.set(tx,ty,tz);ren.toneMappingExposure=p.ex*1.1;night=p.a>1;pt.intensity=0;pt2.intensity=0}
let night=false;sc.fog=new T.Fog(0xffffff,60,300);

/* sets */
const add=o=>{sc.add(o);return o};
const rm=add(S.makePark()),sky=add(S.makeClouds(16,20,16)),sky2=add(S.makeClouds(10,34,10,{sd:9})),stro=add(S.makeStroller()),duck=add(S.makeDuck()),dks=[0,1,2].map(i=>add(S.makeDuck(['#ffffff','#c9a27a','#ffffff'][i],{wing:['#e6edf4','#a07a54','#e6edf4'][i],head:['#ffffff','#2f8f5a','#ffffff'][i]}))),gse=[...Array(6)].map(()=>add(S.makeGoose())),boot=add(S.makeBootie()),cup=add(S.makeCup()),cup2=add(S.makeCup()),pic=add(S.makePicnic()),cake=add(S.makeCake());
/* actors */
const fingers=(c,i)=>{const e=c.arms[i].e;for(let k=0;k<4;k++)mk(e,.062,.14,.13,c.o.skin,-.105+k*.07,-.5,0,.028);mk(e,.08,.17,.12,c.o.skin,(i?-1:1)*.19,-.4,0,.03).rotation.z=(i?1:-1)*-.6};
const per=o=>{const c=makeChar(o);for(const l of c.legs)mk(l,.475,.05,.605,'#ffffff',0,-.7,.05,.02);for(const i of[0,1])fingers(c,i);c.kn=c.legs.map(l=>{const g=Gp(l,0,-.42,.02);mk(g,.43,.6,.44,o.pants,0,-.3,0,.06);mk(g,.45,.17,.58,o.shoe,0,-.62,.05,.06);g.visible=false;return g});c.ptr=mk(c.arms[1].e,.075,.26,.11,c.o.skin,-.03,-.6,.02,.03);c.pr=mk(c.arms[0].e,.08,.27,.12,c.o.skin,.105,-.6,.02,.03);c.ptr.visible=c.pr.visible=false;return c};
const HC='#5a2f1c';
const Bo=per({skin:'#f2bd94',hair:'curly',hc:HC,brow:'#3a1d12',shirt:'#ff5f4a',stripe:'#ffffff',pants:'#2b4a8c',shoe:'#ffffff'});
const Si=per({skin:'#f2bd94',hair:'long',hc:HC,brow:'#3a1d12',shirt:'#ffcb2e',jacket:1,inner:'#ffffff',trim:'#ffe89a',scarf:'#ff5a8a',pants:'#3f8f9f',shoe:'#ff5a8a'});
const Ba=per({skin:'#f8caa4',hair:'curly',hc:HC,brow:'#5a2f1c',shirt:'#8fd6ff',pants:'#8fd6ff',shoe:'#ffe14a'});Ba.head.scale.setScalar(1.42);mk(Ba.tor,.5,.42,.05,'#ffffff',0,.42,.262,.12);mk(Ba.tor,.2,.2,.04,'#ff5a7a',0,.42,.29,.06);for(const l of Ba.legs){l.scale.set(1.05,.72,1.05);l.bare=mk(l,.36,.18,.46,'#f8caa4',0,-.62,.05,.07)}
const Ca=per({skin:'#a86f4a',hair:'cap',hat:'#2fb5a8',hc:'#1f1512',shirt:'#ffffff',apron:'#2fb5a8',pants:'#3a4a6a',shoe:'#ffffff'});
const Bz='#7fb8a0',St=per({skin:Bz,hair:'short',hc:'#6aa48c',brow:'#3f7a64',shirt:'#74ae96',pants:'#6aa48c',shoe:'#5f9a82'});mk(St.head,.5,.12,.1,'#5f9a82',0,.27,.42,.04);
const ALL=[Bo,Si,Ba,Ca,St];ALL.forEach(c=>sc.add(c.root));
const peM=['#ff9ec4','#ffc4da','#ff7fb0'].map(c=>new T.MeshStandardMaterial({color:c,roughness:.8,side:T.DoubleSide})),pet=[...Array(70)].map((_,i)=>{const m=new T.Mesh(new T.BoxGeometry(.13,.02,.1),peM[i%3]);m.userData=[rr(-1,1),rr(0,1),rr(-1,1),rr(2,6)];sc.add(m);return m});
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
const chc=q=>chM.forEach((m,i)=>m.color.set(q[i%q.length]));const duC=(a,b)=>duM.forEach((m,i)=>{m.color.set(i?b:a);m.emissive.set(a);m.emissiveIntensity=.2});duC('#ffffff','#e4f6ff');chc(['#ff9ecb','#fff6ea','#ffd257','#ff4a4a']);
let FLS=0,SPL=null;const CY={};
const talk=(t,a='open',b='o')=>t%.24<.14?a:b;
const dec=(x,w=50,d=8)=>x>0?Math.sin(x*w)*Math.exp(-x*d):0;
const PI=Math.PI,Q=PI/2,DOWN={L:[0,.08,-.15],R:[0,.08,-.15]},UP={L:[-2.9,-.16,-.05],R:[-2.9,-.16,-.05]},CUPS={L:[-.75,-.05,-.95],R:[-.75,-.05,-.95]};
/* P : pose ; kn:1 = genoux pliés visibles, nl:1 = jambes cachées */
const P=(c,p)=>{c.pose(p);c.ptr.visible=c.pr.visible=false;c.kn.forEach(k=>{k.visible=!!p.kn;k.rotation.x=1.5});c.legs.forEach(l=>{l.visible=!p.nl;l.children[1].visible=l.children[2].visible=!p.kn});return c};
const bo=p=>P(Bo,{s:.98,...DOWN,...p}),si=p=>P(Si,{s:1,...DOWN,...p});
/* bébé : x,y,z = milieu du corps ; sk:1 = il a encore ses deux chaussons */
const HA=t=>t%.3<.17?{e:'happy',m:'open',by:.6,bl:.5}:{e:'happy',m:'shout',by:.8,bl:.5};
const ba=(t,x,y,z,o={})=>{const k=(o.k||1)*.56,e=new T.Euler(o.rx||0,o.ry||0,o.rz||0,'YXZ'),v=V(0,1.35*k,0).applyEuler(e),w=t*11;P(Ba,{t,L:[-2.2+.4*Math.sin(w),-.75,-.1],R:[-2.2-.4*Math.sin(w+1),-.75,-.1],f:HA(t),hop:.06*Math.abs(Math.sin(t*12)),...o,s:k,x:x-v.x,y:y-v.y,z:z-v.z});if(!o.still){Ba.legs[0].rotation.x=-.7+.45*Math.sin(w+2);Ba.legs[1].rotation.x=-.7-.45*Math.sin(w)}
 Ba.legs.forEach((l,i)=>{const b=i===0&&!o.sk;l.children[1].visible=l.children[2].visible=!b;l.bare.visible=b})};
const Se=(t,x=0,y=1.6,z=0,o={})=>{light('park',x,y,z);if(o.f)fill.intensity=o.f;rm.visible=true;rm.cart.visible=o.cart!==0;rm.tree.visible=o.tr!==0;St.root.visible=false;if(o.st!==0)stat(t);if(o.dk!==0)dks.forEach((d,i)=>{const a=t*.35+i*2.1;if(o.far)put(d,S.POND[0]+[-1.9,.2,2.9][i]+.25*Math.sin(t+i),.05,S.POND[1]+[-.6,-2.2,-1.2][i],[.9,.3,-.9][i],1.05);else put(d,S.POND[0]+Math.cos(a)*2.1,.05,S.POND[1]+Math.sin(a)*1.9,-a,1.05);d.pose({bob:.03*Math.sin(t*4+i),hy:.3*Math.sin(t*1.3+i)})})};
const stat=(t,p={})=>P(St,{x:S.STAT[0],y:1.7,z:S.STAT[1],s:1.35,L:[.1,.35,-1.5],R:[-.05,1.5+(p.dr||0),-.05],f:{e:'half',m:'flat',br:-.5,...p.f},...p.o});
const keys=(K,l)=>{let i=0;while(i<K.length-2&&l>K[i+1][0])i++;const n=K.length,g=j=>K[Math.max(0,Math.min(n-1,j))],u=cl((l-K[i][0])/(K[i+1][0]-K[i][0])),[a,b,c,d]=[g(i-1),g(i),g(i+1),g(i+2)];return[1,2,3].map(k=>{const dt=c[0]-b[0],m1=(c[k]-a[k])/Math.max(.01,c[0]-a[0])*dt,m2=(d[k]-b[k])/Math.max(.01,d[0]-b[0])*dt,u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*b[k]+(u3-2*u2+u)*m1+(3*u2-2*u3)*c[k]+(u3-u2)*m2})};
const speed=(x,y,z,n=10,w=1.3)=>{for(let i=0;i<n;i++){const s=stk2[i],q=s.userData;s.visible=true;s.position.set(x+Math.sin(q[0])*q[1]*1.1,y+q[3]*2,z+Math.cos(q[0])*q[1]*.8);s.rotation.set(Q,0,0);s.scale.set(w,w,1.2)}};
const petals=(x,y,z,l,o={})=>{const n=o.n||70;for(let i=0;i<n;i++){const m=pet[i],[a,b,c,r]=m.userData,q=l-b*(o.sp??.9);if(q<0)continue;const Y=y+b*1.2-q*(1.5+b);if(Y<.03&&!o.fl)continue;m.visible=true;m.position.set(x+a*(o.w||2)+.25*Math.sin(q*4+i),Math.max(.04,Y),z+c*(o.d||1.4));m.rotation.set(Y>.04?q*r:0,i,Y>.04?q*r*.7:0)}};
const drips=(c,t,n=6)=>{for(let i=0;i<n;i++){const q=(t*1.3+i/n)%1,m=sweat[i%6],v=V((i%2?1:-1)*(.5+.12*(i%3)),1.5-.2*(i%3),.3);c.root.localToWorld(v);m.visible=true;m.position.set(v.x,Math.max(.03,v.y-q*q*1.6),v.z)}};
const onHead=(c,o={})=>{c.root.updateMatrixWorld(true);const v=c.head.localToWorld(V(0,1.06+(o.dy||0),-.02));put(duck,v.x,v.y-.05,v.z,(c.root.rotation.y||0)+(c.head.rotation.y||0)+(o.ry||0),.95);duck.rotation.z=c.root.rotation.z*.7;duck.pose(o)};
const inH=(ob,c,i,o={})=>{const h=hold(c,i);put(ob,h.x+(o.x||0),h.y-.16+(o.y||0),h.z+.03+(o.z||0),0,o.k||1)};
const splashFx=(x,z,l,n=34)=>{chc(['#bfeeff','#7fd6fa','#ffffff','#9fe4ff']);burst(V(x,.2,z),l,{n,w:2.0,up:5.2,s:1.0,y0:.1});for(let i=0;i<6;i++){const q=(l*.8-i*.16);if(q<0||q>1)continue;const r=rings[i];r.visible=true;r.position.set(x,.13,z);r.scale.setScalar(.3+q*2.6)}};
const FOOD=['#ff9ecb','#fff6ea','#ffd257','#ff4a4a'];

/* 1 : il pend au pied du bébé qui s'envole ; le chausson lâche. La caméra monte d'un coup avec eux */
const SL=.62,by1=l=>3.6+1.5*Math.min(l,SL)+(l>SL?.6*(l-SL)+.5*ez((l-SL)/.6):0);
shot(1,0,T0(2),(l,u,t)=>{const B_=by1(l),d=Math.max(0,l-SL),fall=d>0?Math.min(1,d*d/.145):0,K=[[0,1.9,2.2,4.3],[.35,2.2,4.5,4.9],[.7,1.5,6.6,5.0],[1.2,.2,7.6,5.4],[2.2,-.7,8.1,5.7]];
 C(keys(K,l),[lp(.1,0,l),lp(2.6,3.45,ez(l/1.1)),.2],lp(41,46,ez(l/1.1)),lp(.12,-.05,ez(l/1.2))+.03*dec(l-1.02,40,7),1);Se(t,0,2.4,0,{f:1.2});put(pic,0,0,.2);
 const sw=.22*Math.sin(l*13),fx=B_-.62;ba(t,-.66+.05*Math.sin(l*9)+.3*ez(d),B_,.12,{ry:.25+.4*Math.sin(l*2),rz:.12*Math.sin(l*8),rx:d>0?-.25*Math.sin(cl(d)*PI):0,sk:d>0?0:1});
 chc(FOOD);if(d<=0){const y=fx-2.2;bo({t,x:.12,y,z:.05,rz:sw*.4,L:[-2.5+.5*Math.sin(l*20),-.6,-.1],R:[-3.0,-.02,-.02],hx:-.2,hz:-.12,hy:-.15,f:{e:'wide',m:'yell',br:.6,by:.7}});Bo.legs[0].rotation.x=.9*Math.sin(l*22);Bo.legs[1].rotation.x=-.9*Math.sin(l*22)}
 else{const y0=by1(SL)-.62-2.2,y=lp(y0,.42,fall),la=fall>=1;poseC(Bo,V(0,y+.75+(la?.12*Math.abs(dec(d-.38,14,5)):0),.3),lp(0,-1.25,ez(d/.38)),0,0,{s:.98,...(la?{L:[-1.5+.1*Math.sin(l*16),.5,-.2],R:[-2.2,.3,-.2]}:{L:[-2.9+.5*Math.sin(l*25),-.3,0],R:[-2.9-.5*Math.sin(l*25),-.3,0]}),hx:la?.35:0,f:{e:la&&d<.6?'closed':'wide',m:la?'wavy':'yell',br:.8,by:.6}});Bo.ptr.visible=Bo.pr.visible=false;Bo.kn.forEach(k=>k.visible=false);Bo.legs[0].rotation.x=la?-.5:.5;Bo.legs[1].rotation.x=-.3;
  inH(boot,Bo,0,{k:1.25});if(la){burst(V(0,.3,.3),d-.38,{n:36,w:1.9,up:5,s:1.25});puff(V(0,.1,.4),d-.38,{r:1.7,s:.24})}}
 if(d<=.38)put(cake,.1,.08,.5,0,1.1);if(l<1)speed(0,B_-1,-.6,7)});
/* 2 : sa sœur, de face au premier plan ; derrière elle, il saute après le bébé */
const F2=wt(2,'she')-T0(2);
shot(2,T0(2),T0(3),(l,u,t)=>{const v=ez(u),j=Math.abs(Math.sin(l*5.2)),gg=ez((l-.9)/.3)*(1-ez((l-1.9)/.3));C([lp(-.1,.35,v),lp(2.5,2.6,v),lp(11.6,10.9,v)],[lp(-.1,.12,v),2.45,3],41,lp(-.03,.03,v),1);Se(t,-1,1.6,4,{f:1});
 P(Ca,{t,x:-3.1,y:.32,z:5.5,ry:Q-.3,s:.98,L:[-1.2,.1,-.5],R:[-1.0,.1,-.9+.2*Math.sin(l*8)],f:{e:'happy',m:talk(l,'open','smile')}});
 si({t,x:-.72,z:5.9,y:.13*gg,ry:-.5,tz:.03*Math.sin(l*3),L:[-.5,.1,-1.3],R:[-.3,.2,-1.2],hx:-.12*gg,hz:.1*gg,f:gg>.5?{e:'happy',m:'open',bl:.5}:{e:'open',m:'smile',gx:-.6}});
 ba(t,1.3+.12*Math.sin(l*3),4.35+.25*l,-.6,{ry:-.1+.5*Math.sin(l*2),rz:.4*Math.sin(l*3)});
 bo({t,x:1.2,y:j*.75,z:-.6,ry:.15*Math.sin(l*5),...UP,hx:-.45,f:{e:'wide',m:'yell',br:.7,by:.6}});put(stro,3.3,0,-1.6,-.5)});
/* 3 : le bébé était calme. Plan large */
shot(3,T0(3),T0(4),(l,u,t)=>{const v=ez(u);C([lp(3.4,1.6,v),lp(4.3,5.6,v),lp(9.6,8.4,v)],[lp(.3,-.1,v),lp(3.7,4.3,v),0],44,lp(.06,-.03,v),1);Se(t,0,3,1,{f:1.1});put(stro,-2.6,0,-1.2,.5);put(pic,2.4,0,-1.6,.3);
 ba(t,.3+.5*Math.sin(l*2.2),5.3+.7*l,1.8,{rx:-.2,ry:.3*Math.sin(l*3),rz:l*3.1});const w=Math.sin(l*9);
 bo({t,x:-.1+.35*w,y:.55*Math.abs(Math.sin(l*8)),z:.6,ry:.3*w,L:[-2.7,-.5-.2*w,-.1],R:[-2.7,-.5+.2*w,-.1],hx:-.5,f:{e:'wide',m:'yell',br:.7,by:.7}});Bo.legs[0].rotation.x=.5*w;Bo.legs[1].rotation.x=-.5*w});
/* 4 : j'étais calme. Il court en hurlant droit dans l'arbre */
const H4=1.05;
shot(4,T0(4),T0(5),(l,u,t)=>{const v=ez(u),q=cl(l/H4),d=l-H4,hit=d>0,x=lp(2.4,-3.72,q),f=ez((d-.3)/.35);C([lp(.9,-1.4,ez(l/1.3)),lp(2.3,2.6,v),lp(6.4,6.5,v)],[lp(.9,-3.0,ez(l/1.05)),lp(2.0,2.15,v),0],43,lp(-.04,.02,v)+.05*dec(d,45,6),1);Se(t,-2,2,0,{f:1.1,cart:0});
 ba(t,lp(.6,-2.1,ez(l/1.3)),lp(3.5,3.8,ez(l/1.2))+.35*ez((d-.5)/1.2),.6,{ry:.2,rz:.5*Math.sin(l*3),rx:hit?-.3:.1});
 if(!hit)bo({t,x,z:-.2,ry:-Q+.9,walk:l*21,wa:1.35,lean:.15,L:[-2.5+.4*Math.sin(l*24),-.9,-.1],R:[-1.6-.4*Math.sin(l*24),1.1,-.1],hx:-.3,f:{e:'wide',m:'yell',br:.6,by:.7}});
 else bo({t,x:x+.25*f,y:.18*f,z:-.2,ry:-Q+.9-.1*f,rx:-1.42*f,L:[-1.4*(1-f)-.4,.7,-.1],R:[-1.4*(1-f)-.4,.7,-.1],hx:.25*f,f:{e:d<.3?'closed':'half',m:'wavy',br:.8}});
 if(hit){petals(-3.2,3.6,-.1,d,{w:2.3,d:1.5,fl:1,sp:.7});if(d<.5)chc(['#ffffff','#ffe14a','#ffffff','#ffe14a']),burst(V(-4.0,2.1,.2),d,{n:12,w:1.3,up:1.6,s:.6});if(f>=1)puff(V(-2.4,.1,-.1),d-.65,{r:1.1})}});
/* 5 : un peu d'escalade : debout sur la statue, puis accroché à son doigt */
const J5=1.0,HX5=S.STAT[0]-1.96,HY5=3.7;
shot(5,T0(5),T0(6),(l,u,t)=>{const v=ez(u),[sx,sz]=S.STAT,j=cl((l-J5)/.55),hg=l>J5+.55,d=l-J5-.55,w=.14*Math.sin(l*9);C([lp(2.6,3.4,v),lp(2.6,3.6,v),lp(3.3,3.0,v)],[lp(5.9,5.3,v),lp(4.9,4.3,v),sz],44,lp(.05,-.03,v)+.03*dec(d,40,6),1);Se(t,5,3,-4,{f:1.1,st:0});
 stat(t,{dr:hg?-.12+.14*dec(d+.05,16,3):0,f:{e:hg?'wide':'half',m:hg?'o':'flat',br:hg?.4:-.5}});
 ba(t,sx-1.0,lp(7.0,7.3,v),sz+.6,{ry:-.3,rz:.6*Math.sin(l*2.5)});
 if(!hg)bo({t,x:lp(sx,HX5,j),y:j>0?4.85+1.3*Math.sin(j*PI*.55)*1.0-(4.85+1.3*Math.sin(PI*.55)-HY5+1.72)*j*j:4.85+.06*Math.abs(Math.sin(l*9)),z:sz+.15*j,rz:j>0?.5*Math.sin(j*PI):w,...UP,hx:-.45,f:{e:'wide',m:j>.3?'yell':'o',br:.6,by:.7}});
 else{const a=.35*Math.exp(-d*1.6)*Math.sin(d*8);bo({t,x:HX5-a*1.6,y:HY5-1.72,z:sz+.35,rz:-a,ry:-.25,L:[-.5,1.0,-.1],R:[-.5,1.0,-.1],hx:.25,f:{e:'half',m:'flat',br:.6}});Bo.legs[0].rotation.x=.2*Math.sin(d*8);Bo.legs[1].rotation.x=-.2*Math.sin(d*8)}});
/* 6 : on a nourri les canards */
const X6=.72;
shot(6,T0(6),T0(7),(l,u,t)=>{const v=ez(u),q=cl(l/X6),d=l-X6,px=S.POND[0]+.9,pz=S.POND[1]+.9,x=lp(-2.9,px+.6,q),ups=ez((d-.95)/.35);C([lp(-6.0,-7.7,v),lp(2.6,2.5,v),lp(4.6,3.9,v)],[lp(-5.6,px,ez(l/.9)),lp(2.1,2.0,v),pz],42,lp(-.04,.03,v)+.03*dec(d-.1,40,7),1);Se(t,-7,2,-3,{f:1.1,cart:0,tr:0,far:1});
 ba(t,lp(-5.6,px+.9,ez(l/1.1)),lp(4.2,3.9,v)+.1*ups,pz+.3,{ry:.2,rz:.4*Math.sin(l*3),rx:-.15*ups});
 if(d<.28){const k=cl(d/.28);bo({t,x:x-k*.8,y:k>0?.5*Math.sin(k*PI)-2.4*k*k:0,z:pz,ry:-Q+.45,rx:1.1*k,walk:k>0?undefined:l*21,wa:1.3,...(k>0?UP:{L:[-2.7,-.5,-.1],R:[-2.7,-.5,-.1]}),hx:-.4,f:{e:'wide',m:'yell',br:.5,by:.7}})}
 else if(d>.9){bo({t,x:px-.2,y:lp(-2.9,-.72,ups)+.05*Math.sin(l*5),z:pz,ry:.1,L:[-.2,.5,-.4],R:[-.2,.5,-.4],hx:0,f:{e:'half',m:'flat',br:.7}});onHead(Bo,{flap:ups<1?.9:.15*Math.max(0,Math.sin(l*14)),hy:.5*Math.sin(l*4)});if(ups>.6)drips(Bo,t)}
 if(d>.2)splashFx(px-.1,pz,d-.2,40),puff(V(px-.1,.2,pz),d-.2,{r:1.5,s:.34,n:16});if(d>.92&&d<1.5)for(let i=6;i<9;i++){const q=d-.92-(i-6)*.1;if(q>0){rings[i].visible=true;rings[i].position.set(px-.2,.14,pz);rings[i].scale.setScalar(.7+q*2.5)}}});
/* 7 : un peu d'air frais : il vole en V avec les oies */
const YS=42;
const skyS=(t,y=YS)=>{put(sky,0,y-7.5,-6);put(sky2,0,y+1,-34,0,1.6)};
shot(7,T0(7),T0(8),(l,u,t)=>{const v=ez(u);C([lp(3.8,1.0,v),YS+lp(1.0,2.6,v),lp(7.4,7.0,v)],[lp(-.1,0,v),YS+lp(-.1,.1,v),0],46,lp(.14,-.06,v),1);Se(t,0,YS,0,{f:1.1});skyS(t);sky.position.z=-4-l*2.5;
 gse.forEach((g,i)=>{const s=i%2?1:-1,r=Math.floor(i/2)+1;put(g,s*r*1.25,YS-.15*r+.12*Math.sin(t*3+i),-r*1.35+.4,0,.95);g.fly(t+i*.13)});
 ba(t,0,YS+.15+.1*Math.sin(l*5),.9,{rx:1.05,ry:0,hx:-.9,L:[-1.5+.5*Math.sin(l*13),1.35,-.1],R:[-1.5+.5*Math.sin(l*13),1.35,-.1],still:0})});
/* 8 : bon, je l'ai perdu */
shot(8,T0(8),T0(9),(l,u,t)=>{const v=ez(u),lk=ez((l-.05)/.3);C([lp(.5,.1,v),lp(2.5,3.0,v),lp(4.6,6.6,v)],[0,lp(2.0,1.75,v),.9],42,lp(.03,-.02,v),1);Se(t,0,1.6,1,{f:1.1});put(stro,2.2,0,-.6,-.5);
 bo({t,x:0,z:1,L:[-.05,.1,-.1],R:[-.45,.05,-.9],hx:lp(-.45,.06,lk),f:{e:lk<.5?'wide':'half',m:l>.8&&l<1.45?talk(l,'o','flat'):'flat',br:1,gy:lk<.5?-.8:0}});inH(boot,Bo,0,{k:1.25});onHead(Bo,{hy:.7*Math.sin(l*2.2),flap:l>1.6?.7*Math.abs(Math.sin(l*16)):0});drips(Bo,t)});
/* 9 : elle revient, avec un café pour moi aussi */
const C9=wt(9,'coffee')-T0(9);
shot(9,T0(9),T0(10),(l,u,t)=>{const v=ez(u),k=ez((l-C9)/.25);C([lp(1.2,.7,v),lp(2.1,2.4,v),lp(-.9,-.2,v)],[lp(-1.0,-.45,v),lp(1.75,1.85,v),4.6],41,lp(-.03,.03,v),1);Se(t,-.5,1.6,4,{f:1.2});
 const z=lp(6.0,4.0,v),x=lp(-1.3,-.4,v);si({t,x,z,ry:PI-.35,walk:l*9,wa:.7,L:mix(CUPS.L,[-1.45,-.15,-.35],k),R:CUPS.R,hz:.06*Math.sin(l*5),f:{e:k>.5?'happy':'open',m:k>.5?'open':'smile',bl:.5}});for(const[c,i]of[[cup,0],[cup2,1]])inH(c,Si,i,{k:1.15,y:-.02,z:-.05})});
/* 10 : je pourrais dire qu'il dort : le canard avec le bonnet du bébé */
const S10=wt(10,'sleeping')-T0(10);
shot(10,T0(10),T0(11),(l,u,t)=>{const v=ez(u),qk=ez((l-S10-.75)/.1),tk=.5+.5*Math.sin(l*9);C([lp(-1.2,-.3,v),lp(2.9,2.6,v),lp(7.6,6.9,v)],[.12,lp(1.6,1.65,v),1.2],38,lp(.05,-.02,v),1);Se(t,0,1.6,1.4,{f:1.2});put(stro,-.45,0,1.6,.05,1.0);stro.bl.position.y=1.2+.03*Math.sin(l*9);
 put(duck,-.45,.98,1.66,.05,1.25);duck.pose({hat:1,hx:qk>0?-.25:.35*(1-qk),hy:qk>0?.5*Math.sin(l*18)*Math.exp(-(l-S10-.8)*2):0,flap:qk>0?1.0*Math.abs(Math.sin(l*22)):0,hz:qk>0?0:.15});
 bo({t,x:.85,z:1.35,ry:-.35,lean:.14*(1-qk),tz:.1*(1-qk),L:mix([-.1,.1,-.2],[-1.3,.5,-.9],qk),R:mix([-1.15-.2*tk,.2,-.1],[-1.3,.5,-.9],qk),hy:qk>0?.25:.15+.35*Math.sin(l*3.2),hx:.05,f:{e:qk>.5?'closed':'open',m:qk>.5?'wavy':'grin',br:.8,gx:qk>0?0:Math.sign(Math.sin(l*3.2))*.8}})});
/* 11 : mais je lui ai dit la vérité */
const V11=wt(11,'truth')-T0(11),PX=-.88,SX=.9,PZ=1.3;
const duo=(t,l,b={},s={})=>{bo({t,x:PX,z:PZ,ry:.75,...b});si({t,x:SX,z:PZ,ry:-.75,...s})};
shot(11,T0(11),T0(12),(l,u,t)=>{const v=ez(u),k=ez((l-.5)/.5),sh=ez((l-V11-.25)/.18);C([lp(-.9,.35,v),lp(2.5,2.35,v),lp(8.3,7.5,v)],[0,1.75,PZ],40,lp(-.03,.02,v),1);Se(t,0,1.6,1.4,{f:1.2});put(stro,-2.6,0,-.4,.6);
 duo(t,l,{L:mix(DOWN.L,[-1.35,-.1,-.25],k),R:[0,.06,-.1],hx:.22,f:{e:'open',m:l>.3&&l<1.3?talk(l,'o','sad'):'sad',br:1,wet:1,gy:.5,gx:.4}},{...CUPS,hx:.05,f:{e:sh>.5?'wide':'open',m:sh>.5?'o':'smile',br:sh*.6,by:sh*.7,gy:.3,gx:-.5}});inH(boot,Bo,1,{k:1.35,y:.2,z:.16,x:-.1});for(const[c,i]of[[cup,0],[cup2,1]])inH(c,Si,i,{k:1.1})});
/* 12 : elle lève les yeux, et elle rit */
const U12=wt(12,'up')-T0(12),A12=wt(12,'laughed')-T0(12);
shot(12,T0(12),T0(13),(l,u,t)=>{const v=ez(u),k=ez((l-U12+.25)/.3),a=ez((l-A12+.05)/.15);C([lp(.1,.7,v),lp(1.7,1.9,v),lp(5.2,4.7,v)],[SX,lp(2.05,2.15,v),PZ],38,lp(.04,-.03,v),1);Se(t,1,1.6,1.4,{f:1.2});
 si({t,x:SX,z:PZ,ry:-.35,...(a>.5?{L:[-.9,.25,-1.0],R:[-.9,.25,-1.0]}:CUPS),hx:lp(0,-.5,k)+a*(.28+.06*Math.sin(l*24)),hop:a*.06*Math.abs(Math.sin(l*13)),br:a*.03*Math.sin(l*26),f:a>.5?{e:'happy',m:l%.3<.16?'open':'shout',bl:.6,by:.5}:{e:'wide',m:k>.5?(l>A12-.3?'wavy':'o'):'flat',gy:-k,by:.6,br:.3}});for(const[c,i]of[[cup,0],[cup2,1]])inH(c,Si,i,{k:1.1})});
/* 13 : ses pieds quittent le sol */
const F13=wt(13,'left')-T0(13);
shot(13,T0(13),T0(14),(l,u,t)=>{const d=Math.max(0,l-F13+.35),y=.55*ez(d/.8)+1.0*Math.pow(Math.max(0,d-.45),1.6),v=ez((l-.5)/1.5),k=ez((l-F13)/.3);C([lp(.8,-.2,v),lp(.75,1.6,v),lp(4.9,7.2,v)],[lp(SX,.2,v),lp(.35,2.75,v),PZ],lp(33,46,v),lp(.06,-.03,v),1);Se(t,0,1.6,1.4,{f:1.2});
 duo(t,l,{hx:lp(.05,-.4,ez((l-.9)/.5)),L:[-.3,.3,-.6],R:[-.3,.3,-.6],f:{e:'wide',m:k>.3?'o':'sad',br:.5,by:k,gx:.5,gy:-k}},{y,L:[-1.0,.7,-.5],R:[-1.0,.7,-.5],hx:-.2,rz:.06*Math.sin(l*6),f:{e:'happy',m:l%.3<.16?'open':'shout',bl:.6}});Si.legs[0].rotation.x=k*.35*Math.sin(l*9);Si.legs[1].rotation.x=-k*.35*Math.sin(l*9);for(const[c,i]of[[cup,0],[cup2,1]])inH(c,Si,i,{k:1.1});if(d>.1)puff(V(SX,.05,PZ),d-.1,{r:.8,s:.13})});
/* 14 : c'est de famille : elle le rattrape dans les nuages */
shot(14,T0(14),T0(14.5),(l,u,t)=>{const v=ez(u),c=ez(l/.55);C([lp(2.8,1.0,v),YS+lp(.3,1.6,v),lp(6.0,5.2,v)],[lp(0,.1,v),YS+lp(.5,.35,v),0],42,lp(-.1,.04,v),1);Se(t,0,YS,0,{f:1.1});skyS(t);
 const sp=c*.5*Math.sin(l*3);si({t,x:lp(-1.3,0,c),y:YS-1.3+.1*Math.sin(l*4),z:0,ry:lp(.7,.15,c)+sp,L:[-1.45,-.3,-.5],R:[-1.45,-.3,-.5],hx:-.05,hz:.1,f:{e:'happy',m:l%.3<.16?'open':'smile',bl:.6}});Si.legs[0].rotation.x=.5+.2*Math.sin(l*6);Si.legs[1].rotation.x=.2-.2*Math.sin(l*6);
 const q=mid(Si);ba(t,lp(1.5,q.x+.66,c),lp(YS+.9,q.y-.05,c),lp(.5,q.z+.12,c),{ry:sp*.6+.1,rz:.3*(1-c),k:.9})});
/* 14.5 : moi, je ne ris jamais */
shot(14.5,T0(14.5),T0(15),(l,u,t)=>{const v=ez(u),f=l>1.0;C([lp(.4,.1,v),lp(2.5,2.45,v),lp(4.9,4.0,v)],[0,lp(2.15,2.25,v),1],39,lp(.02,-.02,v),1);Se(t,0,1.6,1,{f:1.2});
 bo({t,x:0,z:1,...CUPS,hx:.02,f:{e:'half',m:l>.1&&l<1?talk(l,'o','flat'):'flat',br:-.2}});for(const[c,i]of[[cup,0],[cup2,1]])inH(c,Bo,i,{k:1.15});onHead(Bo,{flap:f?Math.abs(Math.sin(l*18)):0,hx:f?-.14:.1,hy:f?0:.4*Math.sin(l*2)});drips(Bo,t,4)});
/* 15 : ils redescendent */
shot(15,T0(15),T0(16),(l,u,t)=>{const v=ez(u),y=3.1*(1-ez(l/2.3));C([lp(-2.4,.2,v),lp(3.4,2.4,v),lp(9.0,7.6,v)],[0,lp(2.9,1.95,v),PZ],41,lp(.05,-.02,v),1);Se(t,0,2,1.4,{f:1.2,cart:0});put(stro,-2.7,0,-.3,.6);petals(0,5.5,.9,l+.9,{w:3.4,d:2,sp:2.2});
 duo(t,l,{...(l<2?{L:[-2.6,-.45,-.1],R:[-2.6,-.45,-.1]}:{L:[-1.2,.3,-.5],R:[-1.2,.3,-.5]}),hx:lp(-.5,0,ez(l/2.2)),f:{e:'wide',m:'wavy',br:.8,by:.4,gx:.5,gy:lp(-1,0,ez(l/2)),wet:1}},{y,ry:-.5,L:[-1.3,-.3,-.6],R:[-1.3,-.3,-.6],rz:.05*Math.sin(l*4),f:{e:'happy',m:'smile',bl:.5}});Si.legs[0].rotation.x=.3*(y>.1?1:0);
 const q=mid(Si);ba(t,q.x-.34,q.y+.02,q.z+.15,{ry:-.35,k:.85});onHead(Bo,{flap:.2,hx:-.2})});
/* 16 : « encore dix minutes ? » Elle lui tend le bébé ; il rit enfin, et il décolle. Coupé */
const E16=TM.lines[TM.lines.length-1].end-T0(16);
shot(16,T0(16),TM.dur+.1,(l,u,t)=>{const d=l-E16,D=TM.dur-T0(16)-E16,g=ez((l-.5)/.6),re=ez((d-.05)/.5),tw=ez((d-.9)/.15),la=ez((d-1.45)/.15),up=Math.max(0,d-1.75),y=.28*ez(up/.5)+.36*Math.pow(Math.max(0,up-.3),1.5),v=ez(cl(l/E16)),z=ez((d-.5)/(D-.6));
 const a0=[lp(1.0,.2,v),lp(2.5,2.35,v),lp(8.4,7.7,v)],b0=[0,1.85,PZ];C(mix(a0,[.5,1.5,7.5],z),mix(b0,[-.05,2.3,PZ],z),lp(40,42,z),lp(-.02,.07,z),1);Se(t,0,1.6,1.4,{f:1.25});
 const hp=la*.05*Math.abs(Math.sin(l*14)),arm=mix(mix(DOWN.L,[-1.35,-.05,-.1],re),[-1.0,-.05,-.05],cl(y));
 bo({t,x:PX-.25-.1*y,y:y+hp,z:PZ,ry:1.05,rz:.05*Math.sin(l*7)*la,lean:.12*re+.2*cl(y),L:arm,R:arm,hx:-.05+.12*cl(y),f:la>.5?{e:'happy',m:l%.3<.16?'open':'shout',bl:.6,by:.6}:tw>.5?{e:'wide',m:l%.16<.08?'wavy':'grin',br:.5,by:.5,bl:.5}:{e:'wide',m:re>.3?'o':'flat',br:.5,by:.7,gx:.5}});if(y>.03){Bo.legs[0].rotation.x=.4*Math.sin(l*10);Bo.legs[1].rotation.x=-.4*Math.sin(l*10)}
 si({t,x:SX+.35,z:PZ,ry:-1.05,lean:.12*g,L:mix([-1.3,-.3,-.6],[-1.45,-.12,-.1],g),R:mix([-1.3,-.3,-.6],[-1.45,-.12,-.1],g),f:{e:la>.5?'wide':'open',m:l>.5&&l<E16?talk(l,'open','smile'):la>.5?'o':'smile',by:la*.8,gx:-.5,gy:-.5*la}});
 const q=mid(Si);ba(t,q.x-.22,q.y+.0,q.z+.1,{ry:-.95,k:.84,rz:.0,L:[-1.55-.5*cl(y)+.12*Math.sin(l*10),.0,-.05],R:[-1.55-.5*cl(y)-.12*Math.sin(l*10),.0,-.05],f:la>.5&&up>.3?{e:'wide',m:'o',by:.8}:HA(t)});
 const qk=la>.5;onHead(Bo,{flap:qk?1.1*Math.abs(Math.sin(l*24)):.1,dy:qk?.9*Math.max(0,up-.1):0,hx:qk?-.3:0});if(up>0)puff(V(PX-.25,.05,PZ),up,{r:.7,s:.12})});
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
