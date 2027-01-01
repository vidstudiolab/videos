import * as T from 'three';import * as L from './lib.js';import * as S from './office.js';
const {B,G:Gp,mk,cl,lp,ez,eo,bk,sg,tex,sign,makeChar,MAT,rr,R,pick,seed,F}=L;
await document.fonts.load('40px LG');await document.fonts.ready;
const TM=await(await fetch('timing.json')).json();const W=1080,H=1920;
const ren=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});ren.setPixelRatio(new URLSearchParams(location.search).get('hq')?1.5:1);ren.setSize(W,H,false);ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.toneMapping=T.NeutralToneMapping;ren.setClearColor(0,0);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(40,W/H,.3,4500);
const hemi=new T.HemisphereLight(),sun=new T.DirectionalLight(),fill=new T.DirectionalLight(),pt=new T.PointLight(0xffc070,0,14,1.6),pt2=new T.PointLight(0x9fd0ff,0,7,1.6);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-15,right:15,top:17,bottom:-15,near:1,far:90});sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;sun.shadow.radius=5;sc.add(hemi,sun,sun.target,fill,fill.target,pt,pt2);
const grad=(a,b,c)=>tex(8,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(.45,b);g.addColorStop(.75,c);x.fillStyle=g;x.fillRect(0,0,w,h)});
const PR={
 desk:{bg:grad('#2f8fe6','#8fd0f8','#eaf7ff'),fog:'#cfe8f8',sun:'#fff0d4',si:2.5,sp:[-5,11,12],hs:'#fbfaff',hg:'#f0cdb0',hi:1.85,a:.15,l:.55,f:.6,ex:1},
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
function light(n,tx,ty,tz){const p=PR[n];sc.background=p.bg;sc.fog.color.set(p.fog);sun.color.set(p.sun);sun.intensity=p.si;sun.target.position.set(tx,ty,tz);{const day=['morn','noon','gold','day','hall','eve','snow','party','bedn','fall','glow','lift','nite','cafe','park','canal','hill','desk'].includes(n),sx=SGN?SGN*Math.abs(p.sp[0]):day?(tx>1?-1:tx<-1?1:-1)*Math.abs(p.sp[0]):p.sp[0],back=cam.position.z<tz?-1:1;sun.position.set(tx+sx*1.8,ty+p.sp[1]*1.8,tz+p.sp[2]*1.8*(day?back:1))};hemi.color.set(p.hs);hemi.groundColor.set(p.hg);hemi.intensity=p.hi;MAT.a.emissiveIntensity=p.a;MAT.l.emissiveIntensity=p.l;fill.intensity=p.f;fill.position.copy(cam.position);fill.target.position.set(tx,ty,tz);ren.toneMappingExposure=p.ex*1.1;night=p.a>1;pt.intensity=0;pt2.intensity=0}
let night=false,SGN=0;sc.fog=new T.Fog(0xffffff,70,420);

/* sets */
const add=o=>{sc.add(o);return o};
const lob=add(S.makeLobby()),rm=add(S.makeRoom()),desk=add(S.makeDesk()),ch1=add(S.makeChair('#4f8cff')),ch2=add(S.makeChair('#ff6f91')),wat=add(S.makeWater()),pud=add(S.makePuddle()),pud2=add(S.makePuddle()),jet=add(S.makeJet()),fish=add(S.makeFish()),jug=add(S.makeJug()),note=add(S.makeNote()),prn=add(S.makePrinter()),pot=add(S.makePot()),clip=add(S.makeClip()),mug=add(S.makeMug()),mugs=['#ff5a8a','#ffd257','#4f8cff','#57c46a','#ff8f5a'].map(c=>add(S.makeMug(c))),shs=[...Array(12)].map(()=>add(S.makeSheet()));
const slip=add(new T.Group());mk(slip,.72,.03,.47,'#ffe14a',0,0,0,.01);
/* actors */
const fingers=(c,i)=>{const e=c.arms[i].e;for(let k=0;k<4;k++)mk(e,.062,.14,.13,c.o.skin,-.105+k*.07,-.5,0,.028);mk(e,.08,.17,.12,c.o.skin,(i?-1:1)*.19,-.4,0,.03).rotation.z=(i?1:-1)*-.6};
const per=o=>{const c=makeChar(o);for(const l of c.legs)mk(l,.475,.05,.605,'#ffffff',0,-.7,.05,.02);for(const i of[0,1])fingers(c,i);c.kn=c.legs.map(l=>{const g=Gp(l,0,-.42,.02);mk(g,.43,.6,.44,o.pants,0,-.3,0,.06);mk(g,.45,.17,.58,o.shoe,0,-.62,.05,.06);g.visible=false;return g});c.ptr=mk(c.arms[1].e,.075,.26,.11,c.o.skin,-.03,-.6,.02,.03);c.pr=mk(c.arms[0].e,.08,.27,.12,c.o.skin,.105,-.6,.02,.03);c.ptr.visible=c.pr.visible=false;return c};
const SK='#ffcfa6',PW='#d3dcea',PD='#5f7fb4',QW='#ead8f6',QD='#8a68b8';
/* He : candidat ; Bo : patronne ; Co : collègues de l'open space */
const He=per({skin:SK,hair:'messy',hc:'#e07a28',brow:'#a8521a',fr:1,shirt:'#ffffff',pants:PW,shoe:'#8a4a2c'});
mk(He.tor,.2,.14,.08,'#e0263c',0,.76,.27,.03);mk(He.tor,.17,.52,.05,'#ff2f45',0,.44,.275,.03);for(const s of[-1,1])mk(He.tor,.24,.12,.07,'#eaf1fb',s*.17,.81,.26,.03).rotation.z=s*.35;mk(He.tor,.94,.1,.54,'#4a3428',0,.03,0,.03);mk(He.tor,.14,.1,.03,'#ffd257',0,.03,.275,.01);
const Bo=per({skin:'#a8683e',hair:'bun',hc:'#2c1a2e',brow:'#2c1a2e',glasses:1,shirt:'#7a3fd0',jacket:1,inner:'#ffe14a',trim:'#6a30c0',pants:QW,shoe:'#ff4f7a'});
for(const s of[-1,1])mk(Bo.head,.1,.13,.1,'#ffd257',s*.5,.2,.04,.04);const mask=S.makeMask();Bo.head.add(mask);
const stain=(c,w,d)=>{const st=S.makeStain(d);c.legs.forEach((l,i)=>l.add(st[i]));const ms=c.legs.map(l=>l.children[0]).concat(c.kn.map(k=>k.children[0])),m=ms[0].material.clone();ms.forEach(q=>q.material=m);const A=new T.Color(w),B=new T.Color(d);return(k,full)=>{st.forEach(q=>{q.visible=k>.02&&full<.98;q.material.opacity=Math.min(1,k*1.5)});m.color.copy(A).lerp(B,full);m.roughness=.62-.35*full}};
const heW=stain(He,PW,PD),boW=stain(Bo,QW,QD);
const Co=[{skin:'#f2bd94',hair:'long',hc:'#5a2f1c',shirt:'#57c46a',pants:'#3a5fc0',shoe:'#ffffff'},{skin:'#8a5a3c',hair:'short',hc:'#1f1512',shirt:'#ffb020',stripe:'#ff7a3a',pants:'#4a5a78',shoe:'#ffffff'},{skin:'#ffd9b8',hair:'curly',hc:'#c8452e',shirt:'#4f9cff',pants:'#f0d9b0',shoe:'#ff5a5a'},{skin:'#c98a5c',hair:'afro',hc:'#2a1a16',shirt:'#ff6fa8',pants:'#3f8f8a',shoe:'#ffe14a'},{skin:'#ffcfa6',hair:'tails',hc:'#f0c04a',shirt:'#9a6cf0',pants:'#2b3a6a',shoe:'#ffffff'}].map(per);
const Ac=[He,Bo,...Co];Ac.forEach(c=>sc.add(c.root));
const str=add(new T.Mesh(new T.CylinderGeometry(1,1,1,14),new T.MeshStandardMaterial({color:'#6fd0ff',roughness:.1,transparent:true,opacity:.85,emissive:0x2fa0f0,emissiveIntensity:.35})));
const peM=['#ff9ec4','#ffc4da','#ff7fb0'].map(c=>new T.MeshStandardMaterial({color:c,roughness:.8,side:T.DoubleSide})),pet=[...Array(70)].map((_,i)=>{const m=new T.Mesh(new T.BoxGeometry(.13,.02,.1),peM[i%3]);m.userData=[rr(-1,1),rr(0,1),rr(-1,1),rr(2,6)];sc.add(m);return m});
const stk2=[...Array(18)].map((_,i)=>{const m=new T.Mesh(new T.BoxGeometry(.035,.035,1),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.45,depthWrite:false}));m.userData=[rr(0,6.28),rr(.5,1.7),rr(0,1),rr(-.3,.8)];sc.add(m);return m});
const ringM=[.3,.22,.15].map(o=>new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:o,depthWrite:false})),rings=[...Array(9)].map((_,i)=>{const m=new T.Mesh(new T.TorusGeometry(1,.035,6,40),ringM[i%3]);m.rotation.x=-Math.PI/2;m.renderOrder=3;sc.add(m);return m});
const chM=['#f3c97e','#ffe0a0','#eebf72','#ffe9b8'].map(c=>new T.MeshStandardMaterial({color:c,roughness:.8})),chips=[...Array(40)].map((_,i)=>{const m=new T.Mesh(new T.SphereGeometry(rr(.045,.1),12,9),chM[i%4]);m.castShadow=true;m.userData=[rr(-1,1),rr(.3,1),rr(-1,1),rr(3,9)];sc.add(m);return m});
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
const chc=q=>chM.forEach((m,i)=>m.color.set(q[i%q.length])),WA=['#6fd0ff','#bfeaff','#3fb4f2','#ffffff'];duM.forEach((m,i)=>{m.color.set(i?'#dff4ff':'#ffffff');m.emissive.set('#ffffff');m.emissiveIntensity=.2});chc(WA);
let FLS=0,SPL=null;const CY={12:330};
const talk=(t,a='open',b='o')=>t%.24<.14?a:b;
const dec=(x,w=50,d=8)=>x>0?Math.sin(x*w)*Math.exp(-x*d):0;
const PI=Math.PI,Q=PI/2,DOWN={L:[0,.08,-.15],R:[0,.08,-.15]};
const LP=(a,b,u)=>[0,1,2,3,4].map(i=>lp(a[i]||0,b[i]||0,u));
const P=(c,p)=>{c.pose({...DOWN,...p,f:(p.t||0)<1||p.nbk?p.f||{}:blink(p.t||0,p.f||{})});c.ptr.visible=c.pr.visible=false;c.kn.forEach(k=>{k.visible=!!p.kn;k.rotation.x=1.5+(p.kx||0)});c.legs.forEach((l,i)=>{l.visible=true;l.children[1].visible=l.children[2].visible=!p.kn;if(p.lg)l.rotation.x=p.lg[i]});return c};
/* he : candidat (w = tache 0 à 1, fw = pantalon trempé 0 à 1) ; bo : patronne (mk:1 = masque) */
const he=p=>{P(He,p);heW(p.w??1,p.fw??0);return He},bo=p=>{P(Bo,p);mask.visible=!!p.mk;boW(p.w??0,p.fw??0);return Bo};
const Lb=(t,x,y,z,o={})=>{SGN=o.sg??0;light('desk',x,y,z);if(o.f)fill.intensity=o.f;lob.visible=true;lob.door(o.door||0)};
const Rm=(t,x,y,z,o={})=>{SGN=o.sg??0;light('desk',x,y,z);if(o.f)fill.intensity=o.f;rm.visible=true;rm.back.visible=o.back!==0;rm.cityG.visible=o.back!==0;rm.left.visible=o.left!==0;rm.right.visible=o.right!==0;rm.front.visible=!!o.front;rm.open.visible=!!o.open;rm.far.visible=o.far!==0;rm.top.visible=o.top!==0;rm.pl.visible=o.pl!==0};
/* niveau de l'eau dans la salle, sur toute la durée */
const K3=wt(3,'water'),K35=wt(3.5,'water'),K5=wt(5,'weakness'),K55=wt(5.5,'pee'),K7=wt(7,'scared'),K8=wt(8,'job');
const LV=[[0,0],[K35-.05,0],[K35+.5,.62],[T0(4),.66],[wt(4,'strength')+.2,1.0],[T0(5),1.05],[K5,1.12],[K5+1.5,2.35],[K55,2.42],[K55+.4,2.95],[K7+.1,2.95],[T0(7.5),2.5],[T0(8),1.3],[K8+.15,0],[99,0]];
const lvl=t=>{let i=0;while(t>LV[i+1][0])i++;return lp(LV[i][1],LV[i+1][1],ez((t-LV[i][0])/(LV[i+1][0]-LV[i][0])))};
const rise=t=>Math.max(0,lvl(t)-.62),HX=-1.5,BX=1.5;
const room=(t,o={})=>{const h=lvl(t),r=rise(t),k=cl(r*3),b=k*.07*Math.sin(t*2.6),q=k*.03*Math.sin(t*2.1+1);if(h>.03)wat.set(h,t,o.a??.07,o.ff??1);
 put(desk,0,r+b,0);desk.rotation.z=q;put(ch1,HX-.05,r+b*.8,-.02,Q-.5);put(ch2,BX+.05,r+b*.9,-.02,-Q+.5);ch1.rotation.z=q*1.4;ch2.rotation.z=-q*1.4;
 if(o.jug!==0){put(jug,.18,S.DT+r+b,.55,0,.72)}if(o.mg!==0)put(mug,-.25,S.DT+r+b,-.5);return{h,r,b,q}};
/* assis : kx = jambes relevées */
const sitH=(t,p={})=>{const r=rise(t),k=cl(r*3);return he({t,x:HX,y:.27+r+k*.07*Math.sin(t*2.6)*.8+(p.up||0),z:0,ry:.92,sit:1,kn:1,fw:cl(lvl(t)*3+(p.fw0||0)),...p})};
const sitB=(t,p={})=>{const r=rise(t),k=cl(r*3);return bo({t,x:BX,y:.27+r+k*.07*Math.sin(t*2.6)*.9+(p.up||0),z:0,ry:-.92,sit:1,kn:1,...p})};
const cp=(d=.35)=>{Bo.root.updateMatrixWorld(true);const v=Bo.tor.localToWorld(V(-.1,.3,.5+d));clip.visible=true;clip.position.copy(v);clip.rotation.set(-.5,Bo.root.rotation.y,0,'YXZ');clip.scale.setScalar(.8)};
const WRITE=t=>({L:[-.95,-.1,-1.0],R:[-1.15+.05*Math.sin(t*24),-.35,-.75+.05*Math.cos(t*19)]});
const splash=(x,y,z,l,o={})=>burst(V(x,y,z),l,{n:30,w:2.6,up:4.2,s:1.1,y0:-2,...o});
const floats=(t,o={})=>{const h=lvl(t),y=(x,z)=>wat.y(x,z,t,h,.07);const pu=(m,x,z,d,ry,s)=>{put(m,x,y(x,z)-d,z,ry,s);m.rotation.x=.12*Math.sin(t*2.3+x);m.rotation.z=.12*Math.sin(t*1.9+z)};
 if(o.prn)pu(prn,o.prn[0],o.prn[1],.28,.5+t*.15,1);if(o.pot)pu(pot,o.pot[0],o.pot[1],.45,t*.2,1);(o.sh||[]).forEach(([x,z],i)=>pu(shs[i],x,z,-.03,i*1.3+t*.1,1))};
const YELL={e:'wide',m:'yell',br:.6,by:.7},GRIN={e:'wide',m:'grin',br:.8,by:.5};

/* 1 : le jet du robinet cassé le pousse à travers les toilettes, la porte et l'accueil ; la caméra file de côté avec lui */
shot(1,0,T0(2),(l,u,t)=>{const k=cl(l/1.38),x=-10.6+10.6*(1.5*k-.5*k*k*k),ho=l<.75,bs=Math.sin(l*34);Lb(t,x,1.4,-1.2,{f:1.0,door:x>-6.1?1-.25*Math.max(0,l-.75)*3:0,sg:1});
 C([lp(-8.4,1.5,1.5*k-.5*k*k*k)+.2,lp(1.35,2.15,ez(k)),lp(5.2,6.6,ez(k))],[lp(-10.5,.75,1.5*k-.5*k*k*k),lp(1.25,1.45,ez(k)),-1.2],lp(41,42,k),lp(.13,-.02,ez(k*1.1)),1);
 const sp=ez((l-.95)/.4);he({t,x,z:-1.2,y:.05+.06*Math.abs(bs),ry:lp(-.62,.35,sp),lean:lp(-.34,.05,sp),lg:[lp(-.75+.12*bs,0,sp),lp(-.4-.12*bs,0,sp)],L:LP([-1.5+.25*bs,.75,-.2],[-.5,.6,-.4],sp),R:LP([-1.6-.25*bs,.75,-.2],[-.5,.6,-.4],sp),hx:.1,hz:.06*bs,w:cl(.35+l*2),f:{...YELL,mh:1.15}});
 if(ho)jet.set(V(-12.6,1.42,-1.2),V(x-.12,.78,-.98),t,.15*(1-.5*ez((l-.6)/.15)));
 for(let i=0;i<9;i++){const a=i*2.4,q=l-.02*i,sx=x*0-10.2+i*.55+q*(3.2-i*.15),y=1.5+2.6*q*(1-.1*(i%3))-3.3*q*q+.4*(i%4);if(y<.03||q<0)continue;put(shs[i],sx+.5*Math.sin(a),y,-1.0+Math.cos(a)*1.1*q+.3,a,1);shs[i].rotation.set(q*7+a,a,q*5)}
 if(l<.8)burst(V(x+.1,.9,-.9),(l*1.0)%.5,{n:38,w:2.6,up:3.2,s:1.25});put(pud2,lp(-10.5,-3.5,k),.01,-1.1,0,1);pud2.scale.set(.5+4*k,1,.55);
 bo({t,x:2.7,z:-1.5,y:0,ry:-.55,...WRITE(0),f:{e:'wide',m:'o',by:.8}});cp();put(ch1,0,-50,0)});
/* 2 : face à la patronne, qui baisse les yeux */
const lobby=(t)=>{put(pud2,.1,.02,-.9,0,.95)};
const H2=wt(2,'job')-T0(2);
shot(2,T0(2),T0(2.5),(l,u,t)=>{const v=ez(u),d=ez((l-H2+.15)/.25);Lb(t,1.3,1.4,-1,{f:1.1,door:.2,sg:1});lobby(t);C([lp(1.9,1.35,v),lp(2.5,2.3,v),lp(6.9,6.5,v)],[1.3,lp(1.72,1.68,v),-1.2],lp(40,38,v),lp(-.03,.02,v),1);
 he({t,x:.15,z:-1,y:0,ry:.5,hx:-.02,L:[-1.35+.1*Math.sin(l*14),.1,-.15],R:[0,.16,-.2],f:{e:'wide',m:l<H2+.35?talk(l,'open','grin'):'grin',br:.8,by:.5,gx:.3}});sweatOn(He,t);
 bo({t,x:2.5,z:-1.25,y:0,ry:-.5,hx:.22*d,...WRITE(0),f:{e:d>.5?'half':'open',m:d>.5?'wavy':'flat',gx:-.6*d,gy:.9*d,by:.3*d}});cp()});
/* 2.5 : si je rate ça... */
shot(2.5,T0(2.5),T0(3),(l,u,t)=>{const v=ez(u);Lb(t,.6,1.5,-1,{f:1.25,door:0,sg:1});lobby(t);C([lp(-.55,-.15,v),lp(2.2,2.15,v),lp(4.1,2.7,v)],[lp(.75,.45,v),lp(1.8,1.85,v),-1],lp(37,36,v),lp(.05,-.02,v),1);
 he({t,x:.15,z:-1,y:0,ry:-.05,hy:.1*Math.sin(l*2.5),L:[0,.1,-.2],R:[0,.12,-.2],f:{e:'wide',m:l>1.9?'wavy':'grin',br:1,by:.4,gx:l%1.1<.55?-.7:.7}});sweatOn(He,t);
 bo({t,x:2.25,z:-2.6,y:0,ry:-.7,...WRITE(t),hx:.2,f:{e:'open',m:'flat',gy:.5}});cp()});
/* 3 : assis. Ça vient du lavabo ; 3.2 : la flaque sous le bureau */
const H3=wt(3,'just')-T0(3)-.1;
shot(3,T0(3),T0(3)+H3,(l,u,t)=>{const v=ez(u);Rm(t,0,1.6,0,{f:1.15});room(t);C([lp(-.6,.1,v),lp(3.5,3.2,v),lp(7.6,7.0,v)],[0,lp(1.6,1.7,v),0],lp(41,39,v),lp(-.04,.02,v),1.14);
 sitH(t,{L:[-.9+.15*Math.sin(l*16),-.1,-.7],R:[-1.1,.35,-1.1+.3*Math.sin(l*12)],hx:.08,f:{e:'wide',m:talk(l,'open','grin'),br:.7,by:.5,gy:l<.55?.8:0}});sitB(t,{hx:.16,hy:-.1,...WRITE(0),f:{e:'half',m:'flat',gx:-.4,gy:.6}});cp()});
shot(3.2,T0(3)+H3,T0(3.5),(l,u,t)=>{const v=ez(u),d=t-K3-.05;Rm(t,-.6,.8,0,{f:1.25});room(t);C([lp(-.9,-.1,v),lp(1.0,1.5,v),lp(4.9,5.9,v)],[lp(-1.0,-.1,v),lp(.75,1.05,v),0],lp(38,42,v),lp(.05,-.03,v),1);
 const g1=d>0?bk(d/.5):0;if(d>0){put(pud,lp(-1.0,-.2,ez(d/1.4)),.05,.5,0,.01+.75*g1+1.25*ez((d-.3)/1.1));pud.scale.y=1;for(const s of[-1,1]){const q=(d*1.0)%.55;if(d<1.5)burst(V(-1.0+s*.28,.35,.75),q,{n:12,k0:s>0?0:14,w:1.3,up:3.0,s:.9,y0:.08})}}
 sitH(t,{w:1,kx:d>0?-.25*Math.abs(dec(d,16,2)):0,hx:d>.3?.4:.1,L:[-.9,-.1,-.7],R:[-.9,-.1,-.7],f:{e:'wide',m:d>.2?'wavy':'grin',br:.8,gy:d>.3?.9:0}});sitB(t,{hx:.35,kx:-.55*ez((d-.9)/.25),...WRITE(0),f:{e:d>.9?'wide':'half',m:d>.9?'o':'flat',gy:.9,gx:-.4}})});
/* 3.5 : l'eau monte d'un coup */
shot(3.5,T0(3.5),T0(4),(l,u,t)=>{const v=ez(u),d=t-K35+.05;Rm(t,0,1.5,0,{f:1.15});const{h}=room(t);C([lp(.7,-.3,v),lp(2.7,3.3,v),lp(7.4,7.9,v)],[0,lp(1.5,1.55,v),0],lp(38,41,v),lp(.03,-.03,v)+.03*dec(d,40,6),1.1);if(d<.25)put(pud,-.2,.05,.5,0,2);
 floats(t,h>.2?{sh:[[-2.6,1.8],[2.5,2.0],[.3,2.6],[-1.2,3.0],[1.4,3.2]],pot:[3.1,-1.2]}:{});if(d>0){splash(-1,.5,1.2,d,{n:40,w:3.6});puff(V(0,.5,1.4),d,{r:2.2,s:.3,d:.8})}
 const j=d>0?.16*Math.abs(dec(d,9,3)):0;sitH(t,{w:1,up:j,kx:-.4*ez(d/.2),L:[d>0?-1.5:-1.2,.5,-.5],R:[d>0?-1.5:-1.2,.5,-.5],f:d>.1?{e:'wide',m:'grin',br:.9,by:.8,gy:.4}:{e:'wide',m:talk(l,'open','smile'),br:.7,by:.4}});
 sitB(t,{up:j*.8,kx:-.5*ez(d/.2),hx:.12,L:[-1.6,-.1,-.8],R:[-1.6,-.1,-.8],f:{e:'wide',m:'flat',gy:.8,by:.6}})});
/* 4 : je reste calme. Elle met son masque */
const H4=wt(4,'calm')-T0(4);
shot(4,T0(4),T0(4.5),(l,u,t)=>{const v=ez(u);Rm(t,-.5,2,0,{f:1.2});room(t);C([lp(3.0,2.3,v),lp(2.9,2.75,v),lp(5.9,5.7,v)],[lp(-.35,-.15,v),lp(1.95,2.0,v),0],lp(38,39,v),lp(-.03,.03,v),1.12);
 floats(t,{prn:[lp(-4.2,-2.0,u),-2.0],pot:[lp(3.8,2.2,u),-2.4],sh:[[-2.9,1.6],[2.9,1.4],[-3.5,2.9]]});
 sitH(t,{L:[-1.15,-.05,-.45],R:[-.9,.15,-.55],hz:.05*Math.sin(l*3),lean:-.05,f:l>H4-.1?{e:'closed',m:'grin',br:.7,by:.3}:{e:'wide',m:talk(l,'open','grin'),br:.5,by:.4}});sweatOn(He,t);
 const m=ez((l-.95)/.3);sitB(t,{mk:l>1.15,L:[lp(-.9,-2.5,m*(1-ez((l-1.35)/.3))),-.3,lp(-.8,-.9,m)],R:[lp(-.9,-2.5,m*(1-ez((l-1.35)/.3))),-.3,lp(-.8,-.9,m)],f:{e:'open',m:'flat',gx:-.3}})});
/* 4.5 : ce n'est pas mon poisson */
const H45=wt(4.5,'not')-T0(4.5)-.35;
shot(4.5,T0(4.5),T0(5),(l,u,t)=>{const v=ez(u),q=(l-H45)/.95;Rm(t,0,2,0,{f:1.15});const{h}=room(t);C([lp(-.5,.4,v),lp(2.9,2.7,v),lp(7.6,7.0,v)],[0,lp(2.05,2.15,v),0],lp(40,39,v),lp(.04,-.03,v),1.15);floats(t,{prn:[-2.6,-2.1],pot:[2.9,-2.5],sh:[[-2.9,2.0],[2.7,2.2]]});
 const x=lp(-2.1,2.1,q);if(q>-.15&&q<1.15){put(fish,x,h-.3+2.55*Math.sin(cl(q,0,1)*PI)*1.0-(q<0||q>1?.5:0),1.15,0,.95);fish.rotation.set(0,0,lp(1.05,-1.05,cl(q)));fish.tail.rotation.y=.7*Math.sin(l*30)}
 splash(-2.1,h,1.15,q*.95,{n:16,w:1.3,up:3});splash(2.1,h,1.15,(q-1)*.95,{n:20,k0:17,w:1.5,up:3.4});const gz=cl(q)*2-1;
 sitH(t,{L:[-1.1,-.05,-.5],R:[-.9,.15,-.55],hy:lp(-.35,.25,cl(q)),f:{e:'wide',m:q>1.05?'grin':q>0?'o':'flat',br:.6,by:.6,gx:gz*.8,gy:-.6*Math.sin(cl(q)*PI)}});sitB(t,{mk:1,hy:lp(-.25,.35,cl(q)),...WRITE(0),f:{e:'wide',m:'flat',gx:gz*.8,gy:-.5*Math.sin(cl(q)*PI)}})});
/* 5 : j'explique trop ; tout flotte vers le plafond */
shot(5,T0(5),T0(5.5),(l,u,t)=>{const h=lvl(t),w=ez((l-.5)/1.5);Rm(t,0,2+h*.4,0,{f:1.15});room(t,{a:.1});C([lp(-.9,.9,ez(u)),lp(2.9,4.3,w),lp(6.4,8.9,w)],[0,lp(2.1,3.3,w),0],lp(40,43,w),lp(-.04,.04,ez(u)),1.1);
 floats(t,{prn:[-3.0+.3*l,-2.0],pot:[2.8,-2.3],sh:[[-3.2,2.2],[3.1,2.4],[.6,3.2],[-1.8,3.4],[2.0,3.6]]});put(fish,lp(3.4,-3.4,u),h-.05,2.6,PI);fish.rotation.z=.2*Math.sin(l*7);fish.tail.rotation.y=.6*Math.sin(l*18);
 const e=l>1.1;sitH(t,{L:[-1.1,.3+.1*Math.sin(l*5),-.5],R:[-1.1,.45,-.9+.2*Math.sin(l*9)],hx:e?-.1:0,f:{e:'wide',m:talk(l,'open','grin'),br:.9,by:.5,gy:e?-.7:.3}});sitB(t,{mk:1,...WRITE(t),hx:.15,f:{e:'half',m:'flat',gy:.4}})});
/* 5.5 : le cri de trop */
shot(5.5,T0(5.5),K55+.75,(l,u,t)=>{const d=t-K55,z=ez((d+.1)/.15);Rm(t,-1,4,0,{f:1.25});const{r}=room(t,{a:.1+.15*cl(d*4)});C([lp(-.1,-.45,z),lp(4.0,4.3,z),lp(4.6,3.3,z)],[lp(-1.05,-1.25,z),lp(3.5,3.95,z),0],lp(38,37,z),lp(.05,-.06,z)+.03*dec(d,45,5),1);
 sitH(t,{ry:.45,up:.12*z,L:[lp(-1.2,-2.7,z),-.6,-.2],R:[lp(-1.2,-2.7,z),-.6,-.2],hx:-.1*z,f:z>.5?{...YELL,mh:1.2,br:.9}:{e:'closed',m:'open',br:-.6}});sitB(t,{mk:1,L:[-1.7,.1,-.8],R:[-1.7,.1,-.8],hx:-.1,f:{e:'wide',m:'o'}});if(d>0){splash(-1.6,lvl(t),1.3,d,{n:20,w:2.6,up:5});splash(.6,lvl(t),-1.2,d,{n:20,k0:20,w:3.4,up:5})}});
/* 5.8 : vu de l'open space, l'aquarium ; tout le monde s'est arrêté */
const CX5=[-2.5,-1.25,0,1.3,2.55],cow=(t,f)=>Co.forEach((c,i)=>f(c,i));
shot(5.8,K55+.75,T0(6)+.02,(l,u,t)=>{const v=ez(u);Rm(t,0,2.5,2,{f:1.1,front:1,open:1,far:0,sg:1});room(t,{a:.12});C([lp(.9,.2,v),lp(5.0,4.7,v),lp(14.2,13.4,v)],[0,lp(2.75,2.85,v),1],40,lp(.02,-.01,v),1);rm.open.visible=true;
 floats(t,{prn:[-3.3,1.0],pot:[3.2,.6],sh:[[-2.2,3],[2.2,3.2]]});put(fish,lp(-2.4,1.4,u),1.3,3.6,0,1.15);fish.tail.rotation.y=.7*Math.sin(l*14);
 sitH(t,{ry:.5,L:[-2.7,-.6,-.2],R:[-2.7,-.6,-.2],f:{e:'wide',m:'flat',br:1,by:.6}});sitB(t,{mk:1,ry:-.5,...WRITE(0),f:{e:'wide',m:'flat'}});
 cow(t,(c,i)=>{const k=ez((l-.05*i)/.25);P(c,{t,x:[-2.75,-1.45,-.1,1.35,2.75][i],z:8.2+.7*(i%2),y:0,ry:lp(i%2?-.9:.9,PI+(i-2)*.12,k),R:[-.5,.1,-.9]})})});
/* 6 : leurs têtes */
shot(6,T0(6)+.02,T0(7),(l,u,t)=>{const v=ez(u);Rm(t,0,1.8,6.6,{f:1.25,open:1,back:0,top:0,left:0,right:0,pl:0});C([lp(-.5,.4,v),lp(2.5,2.4,v),lp(-.6,.1,v)],[lp(-.1,.1,v),1.95,7.2],lp(40,38,v),lp(-.02,.02,v),1);
 cow(t,(c,i)=>{const bk=i%2,x=[-1.3,-.68,.0,.68,1.3][i];P(c,{t:t+i*.37,x,z:bk?7.9:6.7+.1*i,y:bk?.95:0,ry:PI+x*.08,hz:i===2?.12*Math.sin(l*1.5):0,L:[0,.1,-.2],R:i===2||i===4?[-1.15,-.25,-1.25-.25*ez((l-.5)/.4)]:[0,.1,-.2],f:{e:i===3?'half':'wide',m:['o','flat','flat','wavy','o'][i],gx:.3*Math.sin(l*2+i),by:.7,br:i===1?.7:.2}});if(i===2||i===4){const h=hold(c,0);put(mugs[i],h.x,h.y-.1,h.z-.14,0,1)}})});
/* 7 : fini les excuses, j'ai peur ; l'eau commence à baisser */
shot(7,T0(7),T0(7.5),(l,u,t)=>{const v=ez(u),r=rise(t),k=ez((t-K7+.1)/.3);Rm(t,-1,2+r,0,{f:1.3});room(t,{a:.06});C([lp(.5,.0,v),2.35+r,lp(4.3,3.5,v)],[lp(-1.15,-1.3,v),2.0+r,0],37,lp(-.03,.02,v),1);
 sitH(t,{ry:.5,hx:lp(.3,.05,k),hz:.06*k,L:[-.4,.05,-.7],R:[-.4,.05,-.7],f:{e:l<.25?'closed':'open',m:l<1.2?talk(l,'o','sad'):'sad',br:1,wet:k>.5?1:0,gy:.5*(1-k),gx:.3*k}});sitB(t,{mk:1,f:{e:'wide',m:'flat',gx:-.3}})});
/* 7.5 : la poignée de main répétée toute la nuit */
const H75=wt(7.5,'handshake')-T0(7.5)-.3;
shot(7.5,T0(7.5),T0(8),(l,u,t)=>{const v=ez(u),r=rise(t),k=ez((l-H75)/.25)*(1-ez((l-2.15)/.3)),sh=.22*Math.sin(l*15)*k,m=ez((l-1.5)/.35);Rm(t,0,2+r,0,{f:1.2});const{h}=room(t,{a:.05});C([lp(.6,-.2,v),2.9+r,lp(7.2,6.6,v)],[0,1.9+r,0],lp(40,39,v),lp(.03,-.02,v),1.15);floats(t,{prn:[-3.1,-1.9],pot:[3.0,-2.2],sh:[[-2.9,2.0],[2.7,2.2]]});
 sitH(t,{R:LP([-.5,.05,-.7],[-1.35+sh,-.25,-.25+sh*.5],k),L:[-.5,.05,-.7],hx:.05,hz:-.05,f:{e:'open',m:talk(l,'open','sad'),br:1,wet:1,bl:.55,gx:.3}});
 sitB(t,{mk:m<.5,hx:.05,hz:.08*m,L:[lp(-.9,-2.3,m*(1-ez((l-2.1)/.3))),-.3,-.9],R:[-.5,.05,-.7],f:{e:'open',m:m>.6?'smile':'flat',br:.8*m,gx:-.3}})});
/* 8 : l'eau s'en va */
shot(8,T0(8),T0(9),(l,u,t)=>{const v=ez(u),r=rise(t),h=lvl(t);Rm(t,-.8,1.8+r,0,{f:1.25});room(t,{a:.04});put(pud,-.1,.045,.4,0,1.7);C([lp(1.1,.6,v),lp(2.5+r,2.35,v),lp(4.9,4.2,v)],[lp(-.95,-1.1,v),lp(1.9+r,1.8,v),0],38,lp(-.02,.03,v),1);
 if(h>.2)for(let i=0;i<9;i++){const q=(l*1.3+i/9)%1,m=rings[i];m.visible=true;m.position.set(.3,h+.03,2.2);m.scale.setScalar(.2+1.5*(1-q))}
 sitH(t,{fw0:1,ry:.6,hx:.1,hz:.07,L:[-.45,.03,-.8],R:[-.45,.03,-.8],f:{e:l>1.5?'closed':'open',m:l<1.4?talk(l,'o','sad'):'sad',br:1,wet:1,bl:.6}});sweatOn(He,t*.5);sitB(t,{f:{e:'open',m:'smile',br:.6}})});
/* 9 : elle se verse la carafe dessus */
const H9=T0(9)+1.18,D9=t=>t-H9;
const pour=(t,x,y,z)=>{const d=D9(t),k=ez((d+.35)/.35);Bo.root.updateMatrixWorld(true);const h=hold(Bo,1),tx=lp(h.x,x+.52,k),ty=lp(h.y-.35,y+3.02,k);put(jug,tx,ty,z+.12,0,.85);jug.rotation.z=1.9*ez((d+.05)/.3);jug.lev.visible=d<1.1;if(d>.12&&d<1.25){const a=V(x+.06,y+3.1,z+.14),b=V(x,y+2.62,z+.14);str.visible=true;str.position.copy(a).add(b).multiplyScalar(.5);str.scale.set(.15,a.y-b.y+.1,.15);str.rotation.set(0,0,0);burst(V(x,y+2.66,z+.3),((d-.12)%.42),{n:38,w:2.3,up:2.6,s:1.15,y0:.05});
  drp.forEach((m,i)=>{const q=(d*2.6+i*.137)%1,s=i%2?1:-1;m.visible=true;m.position.set(x+s*(.3+.28*((i*7)%5)/5),y+2.55-q*2.3,z+.46+.05*(i%3));m.scale.set(.045,.17,.045)})}};
const drp=[...Array(22)].map(()=>{const m=new T.Mesh(new T.SphereGeometry(1,10,8),swM);sc.add(m);return m});
shot(9,T0(9),T0(9.5),(l,u,t)=>{const v=ez(u),d=D9(t),up=ez(l/.35);Rm(t,.8,1.9,0,{f:1.2});room(t,{jug:0});put(ch2,3.1,0,-.9,-Q);put(pud,-.1,.045,.4,0,1.7);C([lp(.6,1.1,ez((l-.6)/.6)),lp(2.5,2.4,v),lp(7.4,6.7,ez((l-.6)/.6))],[lp(.25,.6,ez((l-.6)/.6)),lp(1.75,1.85,v),0],lp(41,40,v),lp(.03,-.03,v),1.14);
 sitH(t,{fw0:1,hy:.15,hx:-.1,L:[lp(-.6,-1.4,ez((l-.1)/.2)),.25,-.4],R:[lp(-.6,-1.4,ez((l-.1)/.2)),.25,-.4],f:d>.15?{e:'wide',m:'o',by:1,br:.6}:{e:'wide',m:talk(l,'o','flat'),by:.7,br:.6,gx:.4}});
 const w=ez((d-.25)/.9);bo({t,x:1.75,z:.35,y:0,ry:-.3,w,fw:0,L:LP([-.9,.15,-.9],[-2.95,-.12,-.1],ez((d+.45)/.4)),R:[0,.14,-.2],hx:d>.1?-.06:.05,f:d>.12?{e:'closed',m:d>1.2?'smile':'flat',br:.3}:{e:'open',m:'smile',gx:-.5}});pour(t,1.75,0,.35)});
/* 9.5 : trempés tous les deux ; derrière la vitre, les collègues font pareil */
const H95=wt(9.5,'both')-T0(9.5);
shot(9.5,T0(9.5),T0(10),(l,u,t)=>{const v=ez(u);Rm(t,0,1.6,0,{f:1.3,front:1,open:1,back:0,left:1,right:1,top:0,pl:0});put(pud,0,.03,-.2,0,1.3);C([lp(.0,-.25,v),lp(2.0,2.35,v),lp(-6.3,-7.0,v)],[0,lp(1.5,1.75,v),.4],lp(39,41,v),lp(-.03,.03,v),1);
 he({t,x:.78,z:-.3,y:0,ry:PI-.12,fw:0,w:1,hx:l<.5?.3:0,hy:-.25,L:LP([.0,.3,-.2],[-.35,.5,-.5],ez(l/.3)),R:LP([.0,.3,-.2],[-.35,.5,-.5],ez(l/.3)),f:{e:'wide',m:talk(l,'open','grin'),br:.3,by:.5,gy:l<.5?.7:0}});
 bo({t,x:-.78,z:-.3,y:0,ry:PI+.12,w:1,hx:l<.5?.3:0,hy:.2,L:[.0,.3,-.2],R:[.0,.3,-.2],f:{e:l>.9?'happy':'open',m:l>.9?'open':'smile',by:.3,gy:l<.5?.7:0}});sweatOn(He,t);
 cow(t,(c,i)=>{const d=l-.45-.16*[2,1,0,1.5,2.5][i],k=ez((d+.3)/.3),x=[-2.75,-.55,.55,2.75,-3.5][i],Y=[0,1.05,1.05,0,1.0][i];P(c,{t,x,z:Y?6.9:6.2,y:Y,ry:PI,R:LP([-1.1,0,-1.2],[-2.95,-.3,-.45],k),L:[0,.15,-.2],f:d>0?{e:'closed',m:'open',by:.3}:{e:'open',m:'smile'}});const h=hold(c,0);put(mugs[i],h.x-.05*k,h.y-.1+.3*k,h.z-.14*(1-k),0,1);mugs[i].rotation.z=-2.3*ez(d/.2);
  if(d>.05&&d<.8)for(let j=0;j<8;j++){const m=chips[i*8+j],q=(d*2.2+j/8)%1;m.visible=true;m.position.set(x+.35*Math.sin(j*2.3)*(.5+q),Y+2.75-q*1.7,(Y?6.9:6.2)-.5);m.rotation.set(0,0,0);m.scale.setScalar(.8)}})});
/* 10 : la vraie poignée de main, et le spectateur */
shot(10,T0(10),T0(11),(l,u,t)=>{const v=ez(u),q=.16*Math.sin(l*15),loo=ez((l-.7)/.3);Rm(t,0,1.7,0,{f:1.25});put(pud,0,.045,.3,0,1.5);C([lp(-.5,.35,v),lp(2.4,2.25,v),lp(6.9,5.9,v)],[0,lp(1.6,1.75,v),0],lp(40,39,v),lp(-.04,.03,v),1.1);
 he({t,x:-.95,z:.2,y:0,ry:lp(.85,.55,loo),hy:-.3*loo,fw:0,w:1,L:[-1.12+q,.22,-.3+q*.4],R:[0,.15,-.2],hop:.03*Math.abs(Math.sin(l*15)),f:{e:'happy',m:talk(l,'open','smile'),by:.4,bl:.5}});
 bo({t,x:.95,z:.2,y:0,ry:lp(-.85,-.55,loo),hy:.3*loo,w:1,R:[-1.12+q,.22,-.3+q*.4],L:[0,.15,-.2],hop:.03*Math.abs(Math.sin(l*15+.4)),f:{e:'happy',m:'smile',by:.3,bl:.4}});burst(V(0,1.45,.7),(l*1.1)%.5,{n:13,w:1.8,up:2.4,s:.75});sweatOn(He,t)});
/* 11 : alors ? elle ne sourit plus, elle écrit, elle glisse le mot */
const H11=wt(11,'job')-T0(11);
shot(11,T0(11),T0(12),(l,u,t)=>{const v=ez(u),d=l-H11,w=ez((d-.1)/.25),sl=ez((d-1.05)/.35);Rm(t,0,1.7,0,{f:1.2});room(t,{jug:0,mg:0});put(pud,-.1,.045,.4,0,1.7);C([lp(-.9,-.2,v),lp(2.8,3.0,v),lp(6.9,5.6,v)],[lp(0,.05,v),lp(1.75,1.7,v),0],lp(40,38,v),lp(.03,-.02,v),1.14);
 sitH(t,{fw:0,w:1,L:[-1.1,-.1,-.4],R:[-1.1,-.1,-.4],lean:.1*w,f:{e:'wide',m:d<.25?talk(l,'open','grin'):d<.9?'grin':'wavy',br:.7,by:.6,gx:.3,gy:.5*w}});
 sitB(t,{w:1,hx:.28*w*(1-sl),lean:.12*w,R:LP(LP([-.5,.05,-.7],[-1.2+.05*Math.sin(l*26),-.1,-.3],w),[-1.45,.15,-.1],sl),L:[-1.0,-.05,-.45],f:{e:w>.5?'half':'happy',m:w>.5?'flat':'smile',gy:.7*w*(1-sl),gx:-.4*sl}});
 if(d>.1)put(slip,lp(.42,-.3,sl),S.DT+.04,.25,.12+.5*(1-sl),.9)});
/* 12 : il déplie, une goutte tombe sur le mot */
const DUR=TM.dur,HD=wt(12,'says')-T0(12)+.1;
shot(12,T0(12),DUR+.1,(l,u,t)=>{const o=bk((l-.15)/.55)*.97,d=l-HD,v=cl((d-.16)/1.15),z=ez(u);Rm(t,.8,1.9,0,{f:1.25});put(desk,0,0,0);put(ch2,BX+.05,0,-.02,-Q);put(pud,-.1,.045,.4,0,1.7);
 C([lp(-2.75,-2.6,z),lp(2.55,2.5,z),lp(.12,.06,z)],[1.5,lp(1.42,1.4,z),0],lp(43,40,z),lp(-.03,.02,z),1);
 bo({t,x:1.75,y:.27,z:0,ry:-Q,sit:1,kn:1,w:1,L:[-1.15,-.3,-.9],R:[-1.15,-.3,-.9],hx:.04,f:{e:d>.16?'wide':'open',m:d>.16?'o':'flat',by:d>.16?.8:.2,gy:d>.1?.5:0}});
 note.visible=true;note.set(o,v);note.scale.setScalar(.45);note.rotation.order='YXZ';note.position.set(-1.0,1.62+.01*Math.sin(l*9),0);note.rotation.set(-.12,-Q,.02*Math.sin(l*21));
 for(const s of[-1,1]){const m=hnd[s>0?1:0];m.visible=true;m.position.set(-1.0,1.5,s*.4);m.rotation.set(0,-Q,0)}
 if(d>-.25&&d<.2){const q=cl((d+.25)/.41),m=sweat[0];m.visible=true;m.position.set(-1.09,lp(2.75,1.44,q*q),0);m.scale.set(1.1,1.7,1.1)}else sweat[0].scale.set(1,1.4,1);burst(V(-1.15,1.42,0),d-.16,{n:14,w:.5,up:1.1,s:.3,z:0,y0:0})});
const hnd=[0,1].map(i=>{const g=new T.Group(),s=i?1:-1;mk(g,.3,.34,.2,SK,0,0,-.08,.07);for(let k=0;k<4;k++)mk(g,.16,.075,.1,SK,-s*.12*1,-.12+k*.08,.03,.03).position.x=-s*.14;mk(g,.3,.9,.3,'#ffffff',s*.06,-.58,-.1,.07);sc.add(g);return g});
/* frame */
const o=document.getElementById('o'),O=o.getContext('2d'),sm=document.createElement('canvas');sm.width=135;sm.height=240;const sx=sm.getContext('2d');
const vig=O.createRadialGradient(W/2,H*.47,H*.3,W/2,H*.5,H*.66);vig.addColorStop(0,'rgba(20,8,35,0)');vig.addColorStop(1,'rgba(20,8,35,.2)');
let LS=null;const keep=new Set([hemi,sun,sun.target,fill,fill.target,pt,pt2]);
const dtx=(s,x,y,z,f,lw=34)=>{O.save();O.translate(x,y);O.font=`${z}px LG`;O.textAlign='center';O.lineJoin='round';O.lineWidth=lw;O.strokeStyle='#15110d';O.strokeText(s,0,0);O.fillStyle=f;O.fillText(s,0,0);O.restore()};
window.frame=t=>{const s=SH.find(s=>t>=s.a&&t<s.b)||SH[SH.length-1];const l=t-s.a,u=cl(l/(s.b-s.a));sc.children.forEach(c=>{if(!keep.has(c))c.visible=false});LAB=null;LABS=[];FLS=0;SPL=null;s.f(l,u,t);if(s!==LS){LS=s;sc.children.forEach(c=>{if(!keep.has(c))c.visible=false});LABS=[];s.f(l,u,t)}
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
