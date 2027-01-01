import * as T from 'three';import * as L from './lib.js';import * as S from './hill.js';
const {B,G:Gp,mk,cl,lp,ez,eo,bk,sg,tex,sign,makeChar,MAT,rr,R,pick,seed,F}=L;
await document.fonts.load('40px LG');await document.fonts.ready;
const TM=await(await fetch('timing.json')).json();const W=1080,H=1920;
const ren=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});ren.setPixelRatio(new URLSearchParams(location.search).get('hq')?1.5:1);ren.setSize(W,H,false);ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.toneMapping=T.NeutralToneMapping;ren.setClearColor(0,0);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(40,W/H,.3,4500);
const hemi=new T.HemisphereLight(),sun=new T.DirectionalLight(),fill=new T.DirectionalLight(),pt=new T.PointLight(0xffc070,0,14,1.6),pt2=new T.PointLight(0x9fd0ff,0,7,1.6);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-15,right:15,top:17,bottom:-15,near:1,far:90});sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;sun.shadow.radius=5;sc.add(hemi,sun,sun.target,fill,fill.target,pt,pt2);
const grad=(a,b,c)=>tex(8,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(.45,b);g.addColorStop(.75,c);x.fillStyle=g;x.fillRect(0,0,w,h)});
const PR={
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
function light(n,tx,ty,tz){const p=PR[n];sc.background=p.bg;sc.fog.color.set(p.fog);sun.color.set(p.sun);sun.intensity=p.si;sun.target.position.set(tx,ty,tz);{const day=['morn','noon','gold','day','hall','eve','snow','party','bedn','fall','glow','lift','nite','cafe','park','canal','hill'].includes(n),sx=SGN?SGN*Math.abs(p.sp[0]):day?(tx>1?-1:tx<-1?1:-1)*Math.abs(p.sp[0]):p.sp[0],back=cam.position.z<tz?-1:1;sun.position.set(tx+sx*1.8,ty+p.sp[1]*1.8,tz+p.sp[2]*1.8*(day?back:1))};hemi.color.set(p.hs);hemi.groundColor.set(p.hg);hemi.intensity=p.hi;MAT.a.emissiveIntensity=p.a;MAT.l.emissiveIntensity=p.l;fill.intensity=p.f;fill.position.copy(cam.position);fill.target.position.set(tx,ty,tz);ren.toneMappingExposure=p.ex*1.1;night=p.a>1;pt.intensity=0;pt2.intensity=0}
let night=false,SGN=0;sc.fog=new T.Fog(0xffffff,70,420);

/* sets */
const add=o=>{sc.add(o);return o};
const rm=add(S.makeHill()),can=add(S.makeCan()),post=add(S.makePoster()),post2=add(S.makePoster()),stk1=add(S.makeStack()),trk=add(S.makeTruck()),fon=add(S.makePhone('#f2bd94'));
/* actors */
const fingers=(c,i)=>{const e=c.arms[i].e;for(let k=0;k<4;k++)mk(e,.062,.14,.13,c.o.skin,-.105+k*.07,-.5,0,.028);mk(e,.08,.17,.12,c.o.skin,(i?-1:1)*.19,-.4,0,.03).rotation.z=(i?1:-1)*-.6};
const per=o=>{const c=makeChar(o);for(const l of c.legs)mk(l,.475,.05,.605,'#ffffff',0,-.7,.05,.02);for(const i of[0,1])fingers(c,i);c.kn=c.legs.map(l=>{const g=Gp(l,0,-.42,.02);mk(g,.43,.6,.44,o.pants,0,-.3,0,.06);mk(g,.45,.17,.58,o.shoe,0,-.62,.05,.06);g.visible=false;return g});c.ptr=mk(c.arms[1].e,.075,.26,.11,c.o.skin,-.03,-.6,.02,.03);c.pr=mk(c.arms[0].e,.08,.27,.12,c.o.skin,.105,-.6,.02,.03);c.ptr.visible=c.pr.visible=false;return c};
const SK='#f2bd94',HC='#6a3a1e',RD='#ff2f45';
const HO={skin:SK,hair:'messy',hc:HC,brow:HC,pants:'#2f6fd0',shoe:'#ffffff'};
/* He : héros avec le sweat ; Te : héros en t-shirt ; Gh : le sweat seul, vivant ; Be : Ben */
const He=per({...HO,shirt:RD,hood:'#e0203a',num:'BEN'});He.tuft=He.head.children.slice(7,13);He.up=S.makeHood(RD);He.head.add(He.up);
const Te=per({...HO,shirt:'#fffaf0',stripe:'#35b5e8',sleeve:SK});for(const a of Te.arms)mk(a.a,.33,.3,.39,'#35b5e8',0,-.08,0,.07);
const Gh=per({...HO,hair:'short',shirt:RD,hood:'#e0203a',num:'BEN'});Gh.head.children.forEach(m=>m.visible=false);Gh.head.add(S.makeHood(RD,1));for(const a of Gh.arms){a.e.children.forEach((m,i)=>{if(i>0)m.scale.setScalar(.0001)});mk(a.e,.31,.16,.37,'#e0203a',0,-.33,0,.05)}mk(Gh.tor,.95,.14,.55,'#e0203a',0,.05,0,.04);
const Be=per({skin:'#8a5a3c',hair:'curly',hc:'#1f1512',shirt:'#ffd23a',stripe:'#ff8a24',pants:'#2fa58f',shoe:'#8a5ac0'});
const Ac=[He,Te,Gh,Be];Ac.forEach(c=>sc.add(c.root));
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
const chc=q=>chM.forEach((m,i)=>m.color.set(q[i%q.length]));const duC=(a,b)=>duM.forEach((m,i)=>{m.color.set(i?b:a);m.emissive.set(a);m.emissiveIntensity=.2});duC('#ffffff','#f6ead8');
let FLS=0,SPL=null;const CY={};
const talk=(t,a='open',b='o')=>t%.24<.14?a:b;
const dec=(x,w=50,d=8)=>x>0?Math.sin(x*w)*Math.exp(-x*d):0;
const PI=Math.PI,Q=PI/2,DOWN={L:[0,.08,-.15],R:[0,.08,-.15]},UP={L:[-2.9,-.16,-.05],R:[-2.9,-.16,-.05]};
const P=(c,p)=>{c.pose({...DOWN,...p,f:(p.t||0)<1||p.nbk?p.f||{}:blink(p.t||0,p.f||{})});c.ptr.visible=c.pr.visible=false;c.kn.forEach(k=>{k.visible=!!p.kn;k.rotation.x=1.5});c.legs.forEach((l,i)=>{l.visible=true;l.children[1].visible=l.children[2].visible=!p.kn;if(p.lg)l.rotation.x=p.lg[i]});return c};
/* héros avec sweat (up:1 = capuche relevée), en t-shirt, sweat vivant, Ben */
const he=p=>{P(He,p);He.up.visible=!!p.up;He.tuft.forEach(m=>m.visible=!p.up);He.up.rotation.z=p.upz||0;return He},te=p=>P(Te,p),long=k=>Gh.arms.forEach(q=>{q.a.children[0].scale.y=k;q.a.children[0].position.y=-.17*k;q.e.position.y=-.36*k;q.e.scale.y=k}),gh=p=>{P(Gh,p);long(1);Gh.head.visible=!p.nh;Gh.legs.forEach(l=>l.visible=false);Gh.root.children.forEach(m=>{if(m.isMesh)m.visible=false});return Gh},be=p=>P(Be,p);
const g=S.gy,LY=S.LY,BX=S.BX,TX=S.TX,TZ=S.TZ,CX=S.CX;
const Se=(t,x,y,z,o={})=>{SGN=o.sg??0;light('hill',x,y,z);if(o.f)fill.intensity=o.f;rm.visible=true;rm.anim(t);rm.tree.visible=o.tree!==0;rm.door(o.door||0);rm.bell.scale.y=1;rm.bell.material.emissiveIntensity=o.bl??.5;if(o.st!==0)put(stk1,12.9,LY,-4.55);if(o.trk){put(trk,o.trk===1?20.7:o.trk,g(o.trk===1?20.7:o.trk),-1.1);trk.rotation.z=S.AN}if(o.po!==0){put(post,TX,g(TX)+2.3,TZ+.36)}if(o.can!==0){put(can,CX,g(CX)+.1,-3.9);can.lid.position.set(0,1.03,0);can.lid.rotation.set(0,0,0)}};
const keys=(K,l)=>{let i=0;while(i<K.length-2&&l>K[i+1][0])i++;const n=K.length,g=j=>K[Math.max(0,Math.min(n-1,j))],u=cl((l-K[i][0])/(K[i+1][0]-K[i][0])),[a,b,c,d]=[g(i-1),g(i),g(i+1),g(i+2)];return[1,2,3].map(k=>{const dt=c[0]-b[0],m1=(c[k]-a[k])/Math.max(.01,c[0]-a[0])*dt,m2=(d[k]-b[k])/Math.max(.01,d[0]-b[0])*dt,u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*b[k]+(u3-2*u2+u)*m1+(3*u2-2*u3)*c[k]+(u3-u2)*m2})};
const leaf=(x,y,z,l,o={})=>{const n=o.n||70;for(let i=0;i<n;i++){const m=pet[i],[a,b,c,r]=m.userData,q=l-b*(o.sp??.3);if(q<0)continue;const Y=y+b*2.2*Math.min(1,q*3)-q*q*(1.6+b);if(Y<g(x)+.04)continue;m.visible=true;m.position.set(x+a*(o.w||2)*Math.min(1,q*2.2),Y,z+c*(o.d||1.6)*Math.min(1,q*2.2));m.rotation.set(q*r,i,q*r*.7)}};
peM.forEach((m,i)=>m.color.set(['#4fc062','#86dc74','#3fae5a'][i]));
const skid=(x,z,l,o={})=>{for(let i=0;i<10;i++){const q=(l*2.2+i/10)%1,m=dust[i+(o.k0||0)],X=x+(o.dx??-1)*q*(o.L||1.4)+.1*Math.sin(i*5);m.visible=true;m.position.set(X,g(X)+.2+q*.45*((i%3)+1)*.4,z+.35*Math.sin(i*2.4));m.scale.setScalar(.2*(o.s||1)*Math.sin(q*3.14)*(1+(i%2)*.4))}};
const YELL={e:'wide',m:'yell',br:.6,by:.7},SAD={e:'open',m:'sad',br:1,wet:1},WARM={e:'happy',m:'open',by:.4,bl:.5};
const LP=(a,b,u)=>[0,1,2,3,4].map(i=>lp(a[i]||0,b[i]||0,u));

/* 1 : son sweat le traîne dans la montée ; la caméra dévale la rue et fonce sur lui. La dernière image de la vidéo est la même : boucle parfaite */
const X0=2.9,Z0=-3.2,CAM0=[[10.9,g(10.9)+2.6,-1.5],[X0-.2,g(X0)+1.45,Z0-.1]];
const drag0=(t,l,x)=>({t,x,z:Z0,y:g(x)+.1,ry:Q-.12,lean:-.42,L:[-1.28+.1*Math.sin(l*30),.06,-.05],R:[-1.28-.1*Math.sin(l*30),.06,-.05],hx:.16,lg:[-.85,-.55],f:{...YELL,mh:1.1}});
shot(1,0,T0(2),(l,u,t)=>{const x=X0+3.1*l+1.3*l*l,h=.5,d=l-h,k=ez(d/.22);Se(t,x,g(x)+1.4,Z0,{sg:1,f:1.15,tree:0,po:0,can:0});
 C(keys([[0,...CAM0[0]],[.5,9.0,g(9)+1.55,-1.7],[.95,x+3.5,g(x+3.5)+2.2,-1.7],[1.5,x+3.0,g(x+3.0)+2.7,-1.2]],l),keys([[0,...CAM0[1]],[.5,x,g(x)+1.5,Z0+.1],[1.5,x-.2,g(x)+1.45,Z0]],l),lp(38,44,ez(l)),lp(.12,-.05,ez(l/1.1)),1);
 if(d<0){he(drag0(t,l,x));skid(x+.5,Z0,l,{dx:-.8})}
 else{const a=lp(-.1,1.32,k),b=.1*Math.abs(Math.sin(d*9));he({t,x:x-lp(0,1.7,k),z:Z0,y:g(x-1.7*k)+lp(.1,.95,k)+b,ry:Q-.12,rx:a,L:[-2.95,-.1+.05*Math.sin(l*26),-.03],R:[-2.95,-.1-.05*Math.sin(l*26),-.03],hx:-1.0*k,lg:[.25*Math.sin(l*22),-.25*Math.sin(l*22)],f:{...YELL,mh:1.2}})}
 const c0=CX+.1;if(d<0)put(can,c0,g(c0)+.1,Z0-.8),can.lid.position.set(0,1.03,0),can.lid.rotation.set(0,0,0);else{const cx=c0-.4-2.8*d,cz=Z0-.8+2.6*Math.min(1,d*2.4);put(can,cx,g(cx)+.55+.9*Math.max(0,Math.sin(Math.min(1,d/.45)*PI)),cz);can.rotation.set(Q,0,d*11);can.lid.position.set(.4,1.03+4*d,-1.5*d);can.lid.rotation.set(d*14,0,d*9);chc(['#ffe14a','#35d0c0','#ffffff','#ff8fc0']);burst(V(c0,g(c0)+1.0,Z0-.2),d,{n:36,w:2.4,up:5,s:1.5,y0:g(c0)-.6})}});
/* 2 : l'affiche LOST, sur l'arbre auquel il s'accroche */
shot(2,T0(2),T0(2.5),(l,u,t)=>{const v=ez((l-.5)/.9),x=TX-.82,j=.03*Math.sin(l*44);Se(t,TX,g(TX)+1.6,TZ,{f:1.15});C([TX+lp(.4,-.3,v),g(TX)+lp(2.3,2.2,v),TZ+lp(3.9,5.2,v)],[TX+lp(-.25,-.3,v),g(TX)+lp(2.2,1.8,v),TZ],lp(36,38,v),lp(.07,-.03,v),1);
 const q=l>1.35;he({t,x:x+j,z:TZ+.35,y:g(x)+.1,ry:.85,lean:-.1,L:[-1.05,.15,-.5],R:[-1.15,-.35,-.25],hy:q?-.6:.25,hz:.05*Math.sin(l*9),lg:[-.25,.1],f:q?{e:'open',m:'wavy',br:1,gx:.2}:{e:'wide',m:'o',gx:.7,gy:-.2,br:.6,by:.5}})});
/* 2.5 : Ben, qui cherche toujours ; le héros se cache derrière l'arbre */
shot(2.5,T0(2.5),T0(3),(l,u,t)=>{const v=ez(u),bx=11.1;Se(t,bx,g(bx)+1.6,-1.9,{f:1.2,sg:1});C([lp(13.6,13.2,v),g(13.4)+lp(1.9,2.1,v),lp(1.6,1.9,v)],[lp(10.5,10.1,v),g(10.3)+1.55,-2.4],lp(41,39,v),lp(-.03,.03,v),1);
 be({t,x:bx,z:-1.6,y:g(bx),ry:.75,L:[-.8,-.2,-.5],R:[-.8,-.2,-.5],hx:.16,hy:.15*Math.sin(l*2.2),f:{e:'open',m:'sad',br:1,gy:.2}});Be.root.updateMatrixWorld(true);const p=Be.tor.localToWorld(V(0,.36,.72));put(post2,p.x,p.y,p.z,.75,.62);
 const k=ez((l-.35)/.3),x=TX-.1;he({t,x:x+.05,z:TZ+lp(-.1,.62,k),y:g(x)+.1,ry:1.25,L:[-.7,.1,-1.9],R:[-.7,.1,-1.9],lean:.12,f:{e:'wide',m:'wavy',br:.9,by:.5}})});
/* 3 : il serre l'arbre, à l'horizontale ; 3.5 : les manches lâchent */
const flag=(t,l,o)=>{const w=.07*Math.sin(l*15);return{t,x:TX+2.5,z:TZ+.52,y:g(TX)+1.28+.05*Math.sin(l*12),rz:1.5+w*.6,ry:.0,L:[-2.98,-.12,-.06],R:[-2.98,-.12,-.06],hz:-.32,lg:[.3*Math.sin(l*16),-.3*Math.sin(l*16)],...o}};
shot(3,T0(3),T0(3.5),(l,u,t)=>{const v=ez(u);Se(t,TX+1,g(TX)+1.4,TZ,{f:1.2,st:0});C([TX+lp(.9,1.7,v),g(TX)+lp(1.6,2.1,v),TZ+lp(7.2,6.6,v)],[TX+1.25,g(TX)+1.6,TZ+.2],41,lp(-.05,.04,v),1);
 he(flag(t,l,{f:l%1<.5?{e:'closed',m:'grin',br:-.8}:{...YELL,mh:.8}}));leaf(TX+.4,g(TX)+3.6,TZ+.4,l%1.1,{n:26,w:1.6})});
const H35=wt(3.5,'stopped')-T0(3.5);
shot(3.5,T0(3.5),T0(4),(l,u,t)=>{const a=ez((l-H35)/.18),b=ez((l-H35-.42)/.16),go=Math.max(0,l-H35-.95),x=9*go*go*1.6+2.5*go;Se(t,TX+1,g(TX)+1.4,TZ,{f:1.2,st:0});C([TX+1.4+Math.min(3.2,x*.35),g(TX)+1.9+.07*x*.5,TZ+6.1],[TX+1.15+Math.min(4,x*.42),g(TX)+1.6+.2*Math.min(4,x*.42),TZ+.2],40,lp(.04,-.03,u),1);
 const A=UP.L,o={L:LP([-2.98,-.12,-.06],[-2.5,-1.0,-.1],a),R:LP([-2.98,-.12,-.06],[-2.5,-1.0,-.1],b),hy:a>.5&&b<.5?-.35:0,f:b>.5?(go>0?{...YELL,mh:1.2}:{e:'wide',m:'flat',br:.6,by:.6}):a>.5?{e:'wide',m:'o',br:.6,by:.7,gx:-.6}:{e:'closed',m:'smile'}};const p=flag(t,l,o);p.x+=x+.0;p.y+=S.SL*x+.0;if(x<16)he(p);if(go>0)leaf(TX+1+x*.5,g(TX)+1.6,TZ+.5,go,{n:50,w:1.8})});
/* 4 : à la poubelle ; 4.5 : il me remet */
const ZC=-3.9,TE={t:0,x:CX-.95,y:g(CX-.95)+.1,z:ZC+.25};
const H4=wt(4,'trash')-T0(4);
shot(4,T0(4),T0(4.5),(l,u,t)=>{const v=ez(u),d=l-H4,s=d>0,pu=Math.abs(Math.sin(l*13));Se(t,CX,g(CX)+1.3,ZC,{f:1.2});C([CX+lp(.9,.0,v),g(CX)+lp(2.5,2.1,v),ZC+lp(5.9,5.2,v)],[CX-.35,g(CX)+lp(1.35,1.45,v),ZC],40,lp(.05,-.03,v)+.04*dec(d,40,7),1);
 if(!s){te({...TE,t,ry:1.1,lean:.35,L:[-1.25-.35*pu,-.1,-.1],R:[-1.25-.35*pu,-.1,-.1],f:{e:'closed',m:'grin',br:-1}});gh({t,x:CX,z:ZC,y:g(CX)-lp(.05,.75,l/H4)-.12*pu,s:.82,ry:.15,rz:.1*Math.sin(l*17),L:[-2.5+.5*Math.sin(l*21),-.4,-.2],R:[-2.5-.5*Math.sin(l*19),-.4,-.2]});can.lid.visible=false}
 else{can.lid.visible=true;const w=ez((d-.18)/.25);te({...TE,t,x:TE.x-.15*w,ry:lp(1.1,.35,w),lean:lp(.3,-.05,w),L:LP([-1.2,-.1,-.1],[-.7,.05,-1.5+.5*Math.sin(l*24)],w),R:LP([-1.2,-.1,-.1],[-.7,.05,-1.5-.5*Math.sin(l*24)],w),f:{e:'half',m:'smile',br:0,by:.3}});can.lid.position.y=1.03+.05*Math.abs(dec(d,30,6));puff(V(CX,g(CX)+1,ZC),d,{r:1})}});
const H45=wt(4.5,'me')-T0(4.5)+.05;
shot(4.5,T0(4.5),T0(5),(l,u,t)=>{const v=ez(u),d=l-H45,r=bk(l/.38),on=d>.2;Se(t,CX,g(CX)+1.5,ZC,{f:1.2});C([CX+lp(-.3,-.9,v),g(CX)+lp(2.1,2.0,v),ZC+lp(6.6,4.7,ez(l/1.4))],[CX-.55-.25*v,g(CX)+lp(1.85,1.5,ez(l/1.2)),ZC],42,lp(-.04,.03,v)+.05*dec(d-.2,40,7),1);
 can.lid.position.set(.9*cl(l*2.2),1.03+3.0*cl(l*1.6)-5.5*l*l,-.9*cl(l*2));can.lid.rotation.set(l*7,0,l*5);if(l>.95){can.lid.position.set(1.0,.02,-.2);can.lid.rotation.set(0,0,S.AN)}
 const tx=TE.x-.15;if(!on){te({...TE,t,x:tx,ry:.3,hy:l>.28?.8:0,hx:l>.28?-.3:0,L:[-.3,.15,-.6],R:[-.3,.15,-.6],f:l>.28?{e:'wide',m:'o',by:.9,br:.6}:{e:'half',m:'smile',by:.3}});
  const q=ez(d/.2),gx=lp(CX,tx,q),y=lp(g(CX)+lp(-.7,.85,r),TE.y+.1,q);gh({t,x:gx,z:ZC+.25*q+.02,y:y+(d>0?.9*Math.sin(q*PI):0),ry:lp(-.35,.3,q),s:lp(1.12,1.06,q),L:[lp(-2.3,-2.7,q)+.12*Math.sin(l*22),-.75,-.15],R:[lp(-2.3,-2.7,q)-.12*Math.sin(l*22),-.75,-.15],lean:.15})}
 else{const w=ez((d-.5)/.3);he({...TE,t,x:tx,ry:.25,up:1,upz:.14,hz:.1*Math.sin(l*6),L:LP([-1.0,1.1,-.1],[-.95,-.35,-1.35+.15*Math.sin(l*16)],w),R:LP([-1.0,1.1,-.1],[-.95,-.35,-1.35-.15*Math.sin(l*16)],w),f:{e:d<.5?'wide':'half',m:'flat',br:.4}});chc(['#ffe14a','#ffffff',RD]);burst(V(tx,g(CX)+1.9,ZC-.7),d-.2,{n:24,w:2.8,z:0,up:3.2,s:.9,y0:g(tx)});}});
/* 5 : le sweat sonne chez Ben */
const H5=wt(5,'rang')-T0(5);
shot(5,T0(5),T0(6),(l,u,t)=>{const v=ez(u),p=l<H5?ez(l/H5)*.8:1,d=l-H5,pr=d>0?Math.max(0,Math.sin(d*14)):0,x=12.75-.05*pr;Se(t,13.4,LY+1.5,-5,{f:1.25,bl:.4+2.5*pr,st:0});C([lp(15.3,15.0,v),LY+lp(2.1,1.9,v),lp(-2.4,-2.7,v)],[lp(13.1,13.2,v),LY+1.5,-5.35],lp(45,43,v),lp(.06,-.04,v)+.02*dec(d,50,6),1);
 rm.bell.position.z=S.BELL[2]-.04*pr;he({t,x,z:-5.5,y:LY,ry:Q+.02,lean:lp(-.3,-.16,p),L:[-1.55-.02*Math.sin(l*40)+.16*(1-p),.16,-.1*(1-p)-.02],R:[-1.15,-.55,-.55+.08*Math.sin(l*30)],hy:-.62,hx:.05,lg:[-.5,.1],f:d>0?{e:'wide',m:'yell',mh:.8,br:.7,by:.8}:{e:'closed',m:'grin',br:-1}})});
/* 6 : caché derrière les cartons ; 6.5 : la manche fait coucou */
const hid=(t,l,w,o)=>he({t,x:11.8,z:-4.5,y:LY-.28+.5*w,ry:.2,sit:w<.3,kn:w<.3,...o});
shot(6,T0(6),T0(6.5),(l,u,t)=>{const v=ez(u),s=l>.38;Se(t,12.8,LY+1.3,-4.5,{f:1.25});C([lp(12.5,12.2,v),LY+lp(2.3,2.0,v),lp(1.3,.1,v)],[lp(12.9,12.45,v),LY+lp(1.35,1.3,v),-4.6],40,lp(-.04,.03,v),1);
 const j=.05*Math.sin(l*38)*(s?1:0);hid(t,l,0,{y:LY-.28+(1-ez(l/.25))*.5,L:[-1.15+j,-.1,-1.35],R:[-1.05,-.45,-1.5],hy:s?.35:.1,hx:.22,f:s?{e:'open',m:talk(l,'o','flat'),gx:.4,gy:.6,br:.9}:{e:'wide',m:'wavy',br:.6}})});
const H65=wt(6.5,'waved')-T0(6.5)-.05;
shot(6.5,T0(6.5),T0(7),(l,u,t)=>{const v=ez(u),w=bk((l-H65)/.22),o=ez((l-.0)/.3),W=Math.sin((l-H65)*13);Se(t,13.4,LY+1.5,-4.7,{f:1.25,door:o});C([lp(13.0,13.2,v),LY+lp(2.2,2.4,v),lp(2.4,2.0,v)],[13.25,LY+1.45,-4.9],44,lp(.03,-.02,v),1);
 const s=l>1.05;hid(t,l,w*1.0,{y:LY-.28+.5*w,ry:.15,L:w>.05?[-3.0,-.38+.3*W,-.05,0,.2*W]:[-1.15,-.1,-1.35],R:[-.5,.2,-.6],hx:.05,f:{e:'wide',m:s?'grin':'yell',mh:.7,br:.9,by:.5,gx:.5}});
 be({t,x:S.DOOR-.02,z:-5.35,y:LY,ry:-.35,hy:-.45*ez((l-H65)/.3),L:[0,.1,-.2],R:[0,.1,-.2],f:l>H65+.15?{e:'wide',m:'o',by:.9,gx:-.5}:{e:'open',m:'flat',gx:.2}})});
/* 7 : il l'enlève et avoue ; 7.5 : je l'aimais, c'est tout */
const hug2=(p,y=.0,o={})=>{Te.root.updateMatrixWorld(true);const v=Te.tor.localToWorld(V(0,-.72+y,.62));gh({nh:1,x:v.x,y:v.y+.34,z:v.z,ry:Te.root.rotation.y,s:.8,L:[.05,.12,-.1],R:[.05,.12,-.1],...o})};
shot(7,T0(7),T0(7.5),(l,u,t)=>{const v=ez(u),k=ez((l-.55)/.4);Se(t,13.9,LY+1.5,-4.5,{f:1.25,door:1});C([lp(13.6,14.0,v),LY+lp(2.5,2.3,v),lp(1.7,.9,v)],[14.15,LY+1.45,-4.7],40,lp(-.02,.03,v),1);
 te({t,x:13.5,z:-4.3,y:LY,ry:lp(.55,.75,k),hx:lp(.3,.1,k),L:[lp(-.9,-1.3,k),-.1,-.35],R:[lp(-.9,-1.3,k),-.1,-.35],f:{e:'open',m:l>1.1?talk(l,'o','sad'):'sad',br:1,bl:.6,gx:.5*k,gy:.3*(1-k)}});hug2(t,lp(-.15,-.02,k),{t,L:[.1*Math.sin(l*3),.12,-.1]});
 be({t,x:15.1,z:-4.6,y:LY,ry:-.75,f:{e:l>1.5?'wide':'open',m:l>1.5?'o':'flat',br:.3,by:.3,gy:.2}})});
shot(7.5,T0(7.5),T0(8),(l,u,t)=>{const v=ez(u),k=ez(l/.5);Se(t,13.5,LY+1.6,-4.3,{f:1.3,door:1});C([lp(13.9,13.6,v),LY+lp(2.1,2.15,v),lp(-.2,-.8,v)],[13.5,LY+1.55,-4.2],36,lp(.03,-.02,v),1);
 te({t,x:13.5,z:-4.3,y:LY,ry:.25,hz:.13*k,hx:.12,L:[-.5,-.05,-.8],R:[-.5,-.05,-.8],f:{...SAD,gy:.3,bl:.6}});Te.root.updateMatrixWorld(true);const p=Te.tor.localToWorld(V(0,-.72,.52));gh({t,nh:1,x:p.x,y:p.y,z:p.z,ry:.25,s:.74,L:[.05,.1,-.1],R:[.05,.1,-.1],hz:.1})});
/* 8 : pas fâché ; 8.5 : il déménageait */
shot(8,T0(8),T0(8.5),(l,u,t)=>{const v=ez(u),k=ez((l-.5)/.4);Se(t,15.1,LY+1.7,-4.6,{f:1.3,door:1,sg:-1});C([lp(14.3,14.5,v),LY+lp(2.1,2.1,v),lp(-.9,-1.2,v)],[15.05,LY+1.75,-4.6],37,lp(-.03,.02,v),1);
 be({t,x:15.1,z:-4.6,y:LY,ry:-.4,hz:-.1*k,hx:.06,f:{e:'open',m:k>.5?'smile':'flat',br:1,wet:k>.5?1:0,gx:-.3}})});
const H85=wt(8.5,'moving')-T0(8.5);
shot(8.5,T0(8.5),T0(9),(l,u,t)=>{const w=ez((l-H85+.3)/.55),v=ez(u);Se(t,lp(15,18,w),LY+1.4,-3.4,{f:1.2,door:1,trk:1,sg:-1});
 C(mix([14.5,LY+2.1,-1.4],[10.9-.4*v,LY+3.5,4.6+.4*v],w),mix([15.05,LY+1.75,-4.6],[16.3,LY+1.25,-3.0],w),lp(37,47,w),lp(.02,-.02,v),1);
 be({t,x:15.5,z:-4.1,y:LY,ry:lp(-.4,.55,w),hy:lp(0,.3,w),hx:.1,R:[0,.1,-.15],L:[lp(0,-1.25,w),.35,-.1],f:{e:'open',m:'sad',br:1,wet:1}});
 te({t,x:13.95,z:-3.95,y:LY,ry:lp(.8,1.15,w),L:[-.9,-.2,-.7],R:[-.9,-.2,-.7],f:{e:'wide',m:'o',br:.8,by:.8}});if(w>.3)hug2(t,-.05,{t})});
/* 9 : quatorze appels ; et moi, je me cachais */
const H9=wt(9,'and')-T0(9)-.08;
shot(9,T0(9),T0(9)+H9,(l,u,t)=>{Se(t,13.4,LY+1.5,-4,{f:1.1,trk:1});const v=ez(u);C([12.9,LY+2.3,-.3-.5*v],[13.0,LY+1.95,-4],36,lp(-.05,.04,v),1);put(fon,12.92+.02*Math.sin(l*50)*(l%.5<.25?1:0),LY+1.95-1.6*(1-eo(l/.25)),-2.9,0,.62);fon.rotation.z=.06+.03*Math.sin(l*50)*(l%.5<.25?1:0)});
shot(9.5,T0(9)+H9,T0(10),(l,u,t)=>{const v=ez(u),k=ez((l-1.1)/.4);Se(t,13.5,LY+1.6,-4.3,{f:1.3,door:1});C([lp(12.7,13.0,v),LY+lp(2.5,2.2,v),lp(.3,-.5,v)],[13.9,LY+1.65,-4.3],39,lp(.04,-.02,v),1);
 te({t,x:13.5,z:-4.3,y:LY,ry:.1,hx:lp(.05,.3,k),hz:-.06,L:[-.5,-.05,-.8],R:[-.5,-.05,-.8],f:{e:k>.5?'closed':'open',m:'sad',br:1,wet:1,tear:cl((l-.3)/1.1)*.9+.01,gy:.4}});Te.root.updateMatrixWorld(true);const p=Te.tor.localToWorld(V(0,-.72,.52));gh({t,nh:1,x:p.x,y:p.y,z:p.z,ry:.1,s:.74,L:[.05,.1,-.1],R:[.05,.1,-.1],hz:.05});
 be({t,x:14.85,z:-4.6,y:LY,ry:-.5,hy:-.2,R:[lp(0,-.95,k),lp(.1,.6,k),-.25],f:{e:'open',m:'smile',br:.9,gx:-.5}})});
/* 10 : la manche essuie sa larme, puis le sweat les serre tous les deux */
const H10=wt(10,'it',1)-T0(10)-.05;
shot(10,T0(10),T0(10)+H10,(l,u,t)=>{const v=ez(u),k=ez((l-.25)/.45),r=.12*Math.sin(l*11)*k;Se(t,13.5,LY+1.6,-4.3,{f:1.3,door:1});C([lp(13.6,13.4,v),LY+2.15,lp(-.6,-1.1,v)],[13.45,LY+1.65,-4.2],36,lp(-.02,.02,v),1);
 te({t,x:13.5,z:-4.3,y:LY,ry:.1,hx:.12,hz:.08*k,L:[-.4,.1,-.7],R:[-.5,-.05,-.8],f:k>.6?{e:'wide',m:'o',br:.8,by:.6,gy:.5,bl:.6}:{...SAD,gy:.3}});Te.root.updateMatrixWorld(true);const p=Te.tor.localToWorld(V(0,-.72,.56));gh({t,nh:1,x:p.x,y:p.y,z:p.z,ry:.1,s:.74,L:[lp(.05,-3.0,k),lp(.1,.16,k)+r,-.12],R:[.05,.1,-.1],hx:-.2*k})});
shot(10.5,T0(10)+H10,T0(11),(l,u,t)=>{const v=ez(u),k=bk((l-.1)/.45),s=.03*Math.sin(l*5),dx=lp(.95,.56,cl(k,0,1.1));Se(t,14,LY+1.6,-4.3,{f:1.3,door:1});C([lp(14.3,13.9,v),LY+lp(2.3,2.35,v),lp(.9,-.1,v)],[14,LY+1.6,-4.3],38,lp(.03,-.03,v),1);
 gh({t,x:14,z:-4.85,y:LY-.5,s:1.45,hx:.22,L:[lp(-.5,-1.42,k),lp(1.0,.34,k),-.05,0,lp(.2,-1.35,k)],R:[lp(-.5,-1.42,k),lp(1.0,.34,k),-.05,0,lp(.2,-1.35,k)],hz:s});long(1.3);
 te({t,x:14-dx,z:-4.2,y:LY,ry:.3,hz:-.16*k+s,L:[.7,.1,-.1],R:[0,.02,-.1],f:{e:'closed',m:'smile',br:.6,bl:.7,wet:1}});be({t,x:14+dx,z:-4.2,y:LY,ry:-.3,hz:.16*k+s,L:[0,.02,-.1],R:[.7,.1,-.1],f:{e:'closed',m:'smile',br:.6,bl:.6}})});
/* 11 : garde-le, comme ça tu devras me le rendre */
const H11=wt(11,'now')-T0(11);
shot(11,T0(11),T0(12),(l,u,t)=>{const v=ez(u),k=ez((l-H11)/.3),p=ez(l/.3)*(1-k),b=ez((l-H11-.75)/.25);Se(t,14,LY+1.6,-4.3,{f:1.3,door:1,st:0});C([lp(13.5,14.2,v),LY+lp(2.4,2.25,v),lp(.8,.3,v)],[14.05,LY+1.62,-4.4],41,lp(-.03,.02,v),1);
 he({t,x:13.15,z:-4.4,y:LY,ry:.6,up:l<H11?1:0,upz:.05*Math.sin(l*20)*p,L:LP([0,.1,-.2],[-1.35,-.05,-.35],b),R:[0,.1,-.2],hz:.05*Math.sin(l*18)*p,f:l<H11?{e:'wide',m:'smile',br:.7,wet:1}:{e:'happy',m:'open',br:.5,bl:.6,wet:0}});
 be({t,x:14.9,z:-4.45,y:LY,ry:-.6,lean:.15*p,L:[0,.1,-.2],R:LP(LP([0,.1,-.2],[-1.85,.0,-.15],p),[-1.35,-.05,-.35],b),f:{e:k>.5?'wink':'open',m:talk(l,'open','smile'),br:.5,bl:.5}})});
/* 12 : à deux sur les marches, la rue et la baie */
shot(12,T0(12),T0(13),(l,u,t)=>{const v=ez(u),n=Math.sin(l*5)*.06;Se(t,14.7,LY+.8,-3,{f:1.25,door:1,trk:1});C([lp(14.9,12.4,v),LY+lp(1.5,2.2,v),lp(1.6,3.2,v)],[lp(14.7,15.2,v),LY+lp(.95,1.2,v),-3.3],lp(39,45,v),lp(.03,-.03,v),1);
 he({t,x:14.15,z:-3.85,y:LY-.5,ry:.12,sit:1,kn:1,hz:-.1+n,L:[.6,.25,-.2],R:[-2.7,-.2+.3*Math.sin(l*12),-.1],f:{...WARM,m:l%.5<.3?'open':'smile'}});be({t,x:15.25,z:-3.85,y:LY-.5,ry:-.12,sit:1,kn:1,hz:.1+n,L:[-2.7,-.2+.3*Math.sin(l*12+1),-.1],R:[.6,.25,-.2],f:{...WARM,m:l%.5<.2?'smile':'open'}})});
/* 13 : le camion s'en va */
shot(13,T0(13),T0(13.5),(l,u,t)=>{const v=ez(u),tx=14.6+1.5*l+1.3*l*l,X=8.0;Se(t,11,g(11)+1.6,-1.5,{f:1.2,sg:-1,trk:tx});trk.wh.forEach(w=>w.rotation.z=-tx*2);C([lp(3.0,2.4,v),g(3)+lp(2.9,3.3,v),lp(1.9,2.2,v)],[lp(9.6,11.0,v),g(10)+lp(1.7,2.1,v),-.75],lp(43,44,v),lp(-.03,.02,v),1);
 const wx=tx+1.9*Math.cos(S.AN),wy=g(tx)+1.9*Math.sin(S.AN);be({t,x:wx,y:wy+.55,z:.45,ry:-1.05,L:[-.3,.2,-.5],R:[-2.85,-.1+.4*Math.sin(l*12),-.1],hx:-.05,f:{e:'happy',m:'open',br:.9}});Be.legs.forEach(q=>q.visible=false);
 he({t,x:X,z:-1.9,y:g(X),ry:1.35,R:[0,.1,-.2],L:[-2.75,-.1+.3*Math.sin(l*9),-.1],f:{e:'open',m:'sad',br:1}});skid(tx-3.6,-1.1,l,{L:1.6,s:1.2})});
/* 13.5 : la manche bouge. Les deux. Il décolle : même image que la première */
const H13=wt(13.5,'sleeve')-T0(13.5);
shot(13.5,T0(13.5),TM.dur+.1,(l,u,t)=>{const D=TM.dur-T0(13.5),e=D-l,a=bk((l-H13)/.3),b=bk((l-1.75)/.25),z=ez((l-1.75)/(D-1.9)),pl=ez((.3-e)/.3);Se(t,X0,g(X0)+1.4,Z0,{sg:1,f:1.15,tree:0,po:0,can:0});put(can,CX+.1,g(CX+.1)+.1,Z0-.8);can.lid.position.set(0,1.03,0);can.lid.rotation.set(0,0,0);
 C(mix([X0+4.6,g(X0+4.6)+1.5,-.9],CAM0[0],z),mix([X0,g(X0)+1.75,Z0],CAM0[1],z),38,lp(-.04,.12,z),1);
 const j=(l>1.75?.06:.0)*Math.sin(l*46),q=drag0(t,0,X0),L0=LP([0,.1,-.15],[-1.75,.05,-.05],a),R0=LP([0,.1,-.15],[-1.75,.05,-.05],b);
 he({...q,t,x:X0,lean:lp(.0+(b>.5?-.2:0),q.lean,pl),L:LP(L0,q.L,pl),R:LP(R0,q.R,pl),hx:lp(a>.3&&b<.3?.22:0,q.hx,pl),hy:a>.3&&b<.3?.35:0,hop:0,tz:j*.5,lg:[lp(0,q.lg[0],pl),lp(0,q.lg[1],pl)],f:b>.4?(pl>.3?q.f:{e:'wide',m:'grin',br:.8,by:.8}):a>.3?{e:'wide',m:'o',by:.8,br:.4,gy:.5,gx:.5}:{e:'open',m:'sad',br:1,wet:1}});if(pl>.3)skid(X0+.5,Z0,l,{dx:-.8})});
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
