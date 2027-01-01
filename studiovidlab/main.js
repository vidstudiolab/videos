import * as T from 'three';import * as L from './lib.js';import * as S from './adobe.js';
const {B,G:Gp,mk,cl,lp,ez,eo,bk,sg,tex,sign,makeChar,MAT,rr,R,pick,seed,F}=L;
await document.fonts.load('40px LG');await document.fonts.ready;
const TM=await(await fetch('timing.json')).json();const W=1080,H=1920;
const ren=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});ren.setPixelRatio(new URLSearchParams(location.search).get('hq')?1.5:1);ren.setSize(W,H,false);ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.toneMapping=T.NeutralToneMapping;ren.setClearColor(0,0);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(40,W/H,.3,4500);
const hemi=new T.HemisphereLight(),sun=new T.DirectionalLight(),fill=new T.DirectionalLight(),pt=new T.PointLight(0xffc070,0,14,1.6),pt2=new T.PointLight(0x9fd0ff,0,7,1.6);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-15,right:15,top:17,bottom:-15,near:1,far:90});sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;sun.shadow.radius=5;sc.add(hemi,sun,sun.target,fill,fill.target,pt,pt2);
const grad=(a,b,c)=>tex(8,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(.45,b);g.addColorStop(.75,c);x.fillStyle=g;x.fillRect(0,0,w,h)});
const PR={
 mesa:{bg:grad('#3f93e6','#9fd0f4','#ffdcae'),fog:'#ffdcb4',sun:'#ffeccb',si:2.7,sp:[-5,11,12],hs:'#fff6ee',hg:'#f0bd94',hi:1.8,a:.35,l:.8,f:.75,ex:1},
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
function light(n,tx,ty,tz){const p=PR[n];sc.background=p.bg;sc.fog.color.set(p.fog);sun.color.set(p.sun);sun.intensity=p.si;sun.target.position.set(tx,ty,tz);{const day=['morn','noon','gold','day','hall','eve','snow','party','bedn','fall','glow','lift','nite','cafe','park','canal','hill','desk','mesa'].includes(n),sx=SGN?SGN*Math.abs(p.sp[0]):day?(tx>1?-1:tx<-1?1:-1)*Math.abs(p.sp[0]):p.sp[0],back=cam.position.z<tz?-1:1;sun.position.set(tx+sx*1.8,ty+p.sp[1]*1.8,tz+p.sp[2]*1.8*(day?back:1))};hemi.color.set(p.hs);hemi.groundColor.set(p.hg);hemi.intensity=p.hi;MAT.a.emissiveIntensity=p.a;MAT.l.emissiveIntensity=p.l;fill.intensity=p.f;fill.position.copy(cam.position);fill.target.position.set(tx,ty,tz);ren.toneMappingExposure=p.ex*1.1;night=p.a>1;pt.intensity=0;pt2.intensity=0}
let night=false,SGN=0;sc.fog=new T.Fog(0xffffff,70,420);

/* sets */
const add=o=>{sc.add(o);return o};
const ad=add(S.makeAdobe()),rack=add(S.makeRack()),taxi=add(S.makeTaxi()),tick=add(S.makeTicket()),foil=add(S.makeFoil()),plates=['#ff5a8a','#2f8fe0','#ffd23a','#7ccf5a','#b06cf0','#ff7a3a'].map(c=>add(S.makePlate(c)));
const brM=['#f2a272','#e88d5e','#18b3b0','#ffe0b0'].map(c=>new T.MeshStandardMaterial({color:c,roughness:.8})),brk=[...Array(34)].map((_,i)=>{const m=new T.Mesh(new T.BoxGeometry(rr(.2,.55),rr(.18,.4),rr(.18,.35)),brM[i%4]);m.castShadow=true;m.userData=[rr(-1,1),rr(.2,3.3),rr(.4,1.3),rr(-6,6),rr(.4,1.2)];sc.add(m);return m});
/* actors */
const fingers=(c,i)=>{const e=c.arms[i].e;for(let k=0;k<4;k++)mk(e,.062,.14,.13,c.o.skin,-.105+k*.07,-.5,0,.028);mk(e,.08,.17,.12,c.o.skin,(i?-1:1)*.19,-.4,0,.03).rotation.z=(i?1:-1)*-.6};
const per=o=>{const c=makeChar(o);for(const l of c.legs)mk(l,.475,.05,.605,'#ffffff',0,-.7,.05,.02);for(const i of[0,1])fingers(c,i);c.kn=c.legs.map(l=>{const g=Gp(l,0,-.42,.02);mk(g,.43,.6,.44,o.pants,0,-.3,0,.06);mk(g,.45,.17,.58,o.shoe,0,-.62,.05,.06);g.visible=false;return g});c.ptr=mk(c.arms[1].e,.075,.26,.11,c.o.skin,-.03,-.6,.02,.03);c.pr=mk(c.arms[0].e,.08,.27,.12,c.o.skin,.105,-.6,.02,.03);c.ptr.visible=c.pr.visible=false;return c};
/* He : héros ; Gm : mamie ; Au : tante Carol ; Ki : petite cousine ; Un : oncle Bob ; Gp2 : papi ; Te : cousin ado ; Dr : chauffeur */
const He=per({skin:'#ffcfa6',hair:'curly',hc:'#4a2a1c',brow:'#3a2016',fr:1,shirt:'#12b0a6',stripe:'#ffffff',pants:'#34428a',shoe:'#ff5a3c'});
const Gm=per({skin:'#f2bd94',hair:'bun',hc:'#f4f1f6',brow:'#c9c2d0',glasses:1,shirt:'#b48af0',pants:'#8a62cc',shoe:'#ff8fb0',apron:'#fff3dc'});for(const s of[-1,1])mk(Gm.head,.1,.12,.1,'#ffd257',s*.5,.2,.04,.04);for(let k=0;k<7;k++)mk(Gm.tor,.1,.1,.08,'#ffffff',-.27+k*.09,.8-.05*(1-Math.pow((k-3)/3,2))*1.6,.28,.04);
const Au=per({skin:'#ffd0aa',hair:'long',hc:'#e2492c',brow:'#a82f1a',shirt:'#f0379a',pants:'#8a2fb0',shoe:'#ffd23a'});for(const s of[-1,1]){const r=new T.Mesh(new T.TorusGeometry(.11,.03,8,18),new T.MeshStandardMaterial({color:'#ffd257',roughness:.3}));r.position.set(s*.53,.13,.05);r.rotation.y=Q0();Au.head.add(r)}function Q0(){return Math.PI/2}mk(Au.head,.3,.24,.2,'#ffd23a',.34,.98,.2,.08);
const Ki=per({skin:'#ffcfa6',hair:'tails',hc:'#f0c04a',brow:'#b88420',shirt:'#ffffff',overall:'#ff7a3a',pants:'#ff7a3a',shoe:'#ffffff',tie:'#ff3f7f'});
const Un=per({skin:'#eeb48c',hair:'short',hc:'#8a5a3c',brow:'#6a4028',shirt:'#3a7fe0',pants:'#f0dcb0',shoe:'#8a4a2c'});mk(Un.tor,.98,.56,.66,'#3a7fe0',0,.3,.04,.16);[[-.28,.62,.28],[.25,.7,.28],[-.05,.35,.38],[.3,.3,.38],[-.33,.25,.37],[.02,.08,.37]].forEach(([x,y,z],i)=>{for(let k=0;k<5;k++)mk(Un.tor,.085,.085,.03,i%2?'#ffe14a':'#ffffff',x+.07*Math.cos(k*1.26),y+.07*Math.sin(k*1.26),z,.03)});for(const s of[-1,1])mk(Un.head,.26,.1,.1,'#6a4028',s*.12,.3,.43,.045).rotation.z=-s*.2;
const Gr=per({skin:'#f2bd94',hair:'short',hc:'#dcd8e0',brow:'#b8b2c0',glasses:1,shirt:'#ffffff',sleeve:'#ffffff',pants:'#7a5a48',shoe:'#4a3428'});mk(Gr.tor,.95,.72,.55,'#4fae5a',0,.35,0,.06);for(const y of[.2,.42])mk(Gr.tor,.96,.07,.56,'#ffe14a',0,y,0,.02);
const Te=per({skin:'#c98a5c',hair:'cap',hat:'#ff3f5f',hc:'#2a1a16',brow:'#2a1a16',shirt:'#ffb020',hood:'#ff9000',pants:'#3f5f9a',shoe:'#ffffff'});
const Dr=per({skin:'#a8683e',hair:'cap',hat:'#26222b',hc:'#26181a',brow:'#26181a',shirt:'#8a5a3c',jacket:1,inner:'#ffffff',trim:'#6a4028',pants:'#4a5a8a',shoe:'#26222b'});for(let k=0;k<8;k++)mk(Dr.head,.115,.09,.03,k%2?'#26222b':'#ffcb1f',-.4+k*.114,.8,.44,.01);for(const s of[-1,1])mk(Dr.head,.25,.1,.1,'#26181a',s*.12,.3,.43,.045).rotation.z=-s*.2;
const Ac=[He,Gm,Au,Ki,Un,Gr,Te,Dr];Ac.forEach(c=>sc.add(c.root));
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
let STP=null;let LABS=[];const lab=(txt,x,y,z,p,o={})=>{if(p>0)LABS.push({txt,v:new T.Vector3(x,y,z),p,...o})};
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
duM.forEach((m,i)=>{m.color.set(i?'#ffe2c0':'#fff4e2');m.emissive.set('#ffffff');m.emissiveIntensity=.15});
let FLS=0,SPL=null;const CY={1:1660};
const talk=(t,a='open',b='o')=>t%.24<.14?a:b;
const dec=(x,w=50,d=8)=>x>0?Math.sin(x*w)*Math.exp(-x*d):0;
const PI=Math.PI,Q=PI/2,DOWN={L:[0,.08,-.15],R:[0,.08,-.15]};
const LP=(a,b,u)=>[0,1,2,3,4].map(i=>lp(a[i]||0,b[i]||0,u));
const P=(c,p)=>{c.pose({...DOWN,...p,f:(p.t||0)<1||p.nbk?p.f||{}:blink(p.t||0,p.f||{})});c.ptr.visible=c.pr.visible=false;c.kn.forEach(k=>{k.visible=!!p.kn;k.rotation.x=1.5+(p.kx||0)});c.legs.forEach((l,i)=>{l.visible=true;l.children[1].visible=l.children[2].visible=!p.kn;if(p.lg)l.rotation.x=p.lg[i];l.rotation.z=(p.sp||0)*(i?1:-1)});return c};
/* poses : HUG = bras refermés autour de quelqu'un, OPEN = bras grands ouverts, UP = bras en l'air */
const HUG=[-1.35,.05,-.1,0,-1.15],OPEN=[-.3,1.45,-.1],DIAG=[-.85,1.4,-.1],UP=[-2.95,-.3,-.05],JOY={e:'happy',m:'open',by:.5},GLAD={e:'happy',m:'smile',by:.3},YELL={e:'wide',m:'yell',br:.6,by:.7},SLEEP={e:'closed',m:'o',br:.3};
/* décor : in=1 salon (caméra côté façade), hole=1 mur défoncé */
const Se=(t,x,y,z,o={})=>{SGN=o.sg??0;light('mesa',x,y,z);if(o.f)fill.intensity=o.f;ad.visible=true;const i=!!o.in;ad.front.visible=!i&&!o.hole;ad.hole.visible=!i&&!!o.hole;ad.porch.visible=!i&&o.porch!==0;ad.top.visible=o.top??!i;ad.ban.visible=o.ban!==0;ad.back.visible=ad.pap.visible=o.back!==0;ad.left.visible=o.left!==0;ad.right.visible=o.right!==0;ad.yard.visible=o.yard!==0;ad.gate.visible=o.gate!==0;ad.near.visible=ad.far.visible=true;if(!o.in){pt.intensity=18;pt.color.set('#ffd9a0');pt.position.set(0,3.2,-3)}};
/* repère local autour de (x,y,z,ry) */
const at=(x,y,z,ry)=>(dx,dy,dz)=>({x:x+dx*Math.cos(ry)+dz*Math.sin(ry),y:y+dy,z:z-dx*Math.sin(ry)+dz*Math.cos(ry)});
/* proches collés : a tante (sur le dos), k petite (jambe), u oncle (côté gauche de l'image), g papi (côté droit), e ado (en l'air derrière) ; valeurs 0 à 1 = arrivée */
const stuck=(t,x,y,z,ry,w={},o={})=>{const A=at(x,y,z,ry),j=o.j||0,b=i=>.04*Math.abs(Math.sin(t*(j?17:3)+i));
 if(w.a){const p=A(-.05,1.02+b(0),-.48);P(Au,{t,...p,ry,rz:.05*Math.sin(t*6),L:[-.8,.0,-.35,0,-.6],R:[-.8,.0,-.35,0,-.6],lg:[-1.15,-1.15],sp:.75,hx:.1,hz:.14,f:o.fa||JOY})}
 if(w.k){const p=A(.62,.02+b(1)*(j?2:0),.2);P(Ki,{t,...p,s:.66,ry:ry-Q*.8,L:HUG,R:HUG,lg:[-.5,-.5],hx:-.35,hy:.5,f:o.fk||JOY})}
 if(w.u){const p=A(-1.24,b(2),.12);P(Un,{t,...p,ry:ry+.62,rz:-.2+.02*Math.sin(t*2),L:[-1.3,.1,-.2,0,-.9],R:[-1.25,.1,-.3,0,-1.0],hz:-.2,lean:.06,f:o.fu||SLEEP})}
 if(w.g){const p=A(1.3,b(3),-.12);P(Gr,{t,...p,ry:ry-.62,rz:.16,L:[-1.25,.1,-.3,0,-1.0],R:[-1.3,.1,-.2,0,-.9],hz:.2,f:o.fg||JOY})}
 if(w.e){const p=A(.75,1.62+b(4)*2,-.7);P(Te,{t,...p,ry:ry-.15,rz:-.45+.06*Math.sin(t*(j?15:4)),L:[-1.2,.1,-.2,0,-.8],R:[-1.2,.1,-.2,0,-.8],lg:[.3,.5],f:o.fe||JOY})}};
const zz=(t,x,y,z)=>{for(let i=0;i<2;i++){const q=(t*.6+i/2)%1;lab('Z',x+.25*Math.sin(q*6)+q*.35,y+q*.9,z,Math.sin(q*PI),{col:'#ffffff',sz:70+40*q})}};
const drv=(t,x,z,p)=>{P(Dr,{t,x,y:-.38,z,sit:1,...p});Dr.legs.forEach(l=>l.visible=false)};
const inR=(o,c,s=1,d=[0,0,.12],ry)=>{const h=hold(c,0);put(o,h.x+d[0],h.y+d[1],h.z+d[2],ry??c.root.rotation.y,s);return o};
const step=(n,txt,l,f,d0=.1)=>{STP={n,txt,p:cl((l-d0)/.3),x:cl((l-f)/.18)}};
const fly=(l,o=V(0,1.4,0),n=6)=>{if(l>0&&l<1.3)plates.slice(0,n).forEach((m,i)=>{const a=(i%2?1:-1)*(.62+.2*(i>>1));m.visible=true;m.scale.setScalar(1);m.position.set(o.x+a*2.4*l,Math.max(.08,o.y+(2.2+.6*(i%3))*l-4.9*l*l),o.z+(2.2+.8*(i%2))*l);m.rotation.set(l*9+i,i,l*7)})};
const bricks=(l,z=0)=>{if(l>0&&l<2.2)brk.forEach((m,i)=>{const[a,y,c,r,k]=m.userData;m.visible=true;const Y=y+k*3*l-4.9*l*l;m.position.set(a*1.9+a*3.4*Math.min(l,1),Math.max(.14,Y),z+c*4.2*Math.min(l,1));const q=Math.min(l,1);m.rotation.set(r*q,r*q*.7,r*q*.5)})};

/* 1 : il fonce vers la porte, tante Carol collée en travers de son dos ; elle se coince ; la caméra est aspirée en arrière à travers la porte */
const J=.52;
const wedge=(t,z,q,f,o={})=>{const h=o.h||0;poseC(Au,V(lp(-.34,-.45,q),lp(1.85,1.5,q)+.04*Math.sin(t*25)*(1-q),z-lp(.3,.12,q)),.25*h,lp(0,.12,q),lp(.62,.16,q)+.06*Math.sin(t*20)*(1-q)+.05*Math.sin(t*9)*q,{t,L:LP([-1.3,0,-.2,0,-.7],[-1.35,-.05,-.1,0,-1.2],q),R:LP([-1.3,0,-.2,0,-.7],[-1.15,.1,-.3],q),lg:[.4*Math.sin(t*26),-.4*Math.sin(t*26)],hy:lp(-.1,.25,q),hz:-.12*q,f});Au.kn.forEach(k=>k.visible=false);Au.ptr.visible=Au.pr.visible=false};
shot(1,0,T0(2),(l,u,t)=>{const r=cl(l/J),d=l-J,q=ez((d+.06)/.12),z=lp(-6.9,-.42,r)+(d>0?.45*Math.exp(-d*5)*Math.cos(d*16)*Math.min(1,d*12):0),cz=eo(l/1.15),h=d>0?Math.exp(-d*4)*Math.sin(Math.min(d*20,PI)):0;Se(t,0,1.5,z,{f:1.2,ban:0,back:1,yard:1,gate:0});
 C([lp(.55,-.3,cz),lp(1.2,2.0,cz),lp(-1.5,4.9,cz)],[lp(0,.12,cz),lp(1.75,1.68,cz),lp(-7,-.6,cz)],lp(43,39,cz),lp(.2,-.04,ez(l/1.1))+.05*dec(d,42,7),1);
 P(He,{t,x:.4*q,y:d>0?.1*Math.exp(-d*5):.12*Math.abs(Math.sin(l*22)),z:z+.1,ry:0,rz:-.1*q,walk:l*24,wa:1.5,lean:lp(.3,-.02,ez(d/.3))+.45*h,hx:-.12-.2*h,L:d>0?[-1.5-.35*Math.sin(t*9),.3,-.2]:[-1.9,.1,-.3],R:d>0?[-1.35+.35*Math.sin(t*9),.1,-.3]:[-1.9+.3*Math.sin(l*22),.1,-.3],f:{...YELL,mh:d>0?1.15:.95}});
 wedge(t,z,q,d>0&&d<.3?{e:'closed',m:'teeth',br:.5}:JOY,{h});
 fly(d,V(0,1.1,.3));if(d>0){puff(V(-.95,1.5,.1),d,{r:.5,s:.17});puff(V(.95,1.5,.1),d,{k0:14,r:.5,s:.17});burst(V(0,2.9,.2),d,{n:26,w:2.4,up:1.5,s:1.0})}});
/* 2 : le billet */
const H2=wt(2,'starts')-T0(2)+.1;
shot(2,T0(2),T0(2)+H2,(l,u,t)=>{const v=ez(u),k=ez((l-.05)/.25);Se(t,0,1.6,0,{f:1.25,ban:0,gate:0});C([lp(.75,.35,v),lp(2.2,2.05,v),lp(4.6,4.0,v)],[.14,1.75,-.3],lp(39,38,v),lp(-.04,.02,v),1);
 P(He,{t,x:.4,z:-.32,y:.02,ry:0,rz:-.1,lean:.12,walk:t*14,wa:.6,L:[-1.0-.3*Math.sin(t*11),.4,-.3],R:LP([-1.3,.1,-.2],[-1.3,-.12,-.15,0,-.1],k),f:{e:'wide',m:talk(l,'open','teeth'),br:.8,by:.6}});
 wedge(t,-.42,1,GLAD);const h=hold(He,0);put(tick,h.x+.05,h.y+.12,h.z+.3,.08,.8*k+.01);tick.rotation.z=.06*Math.sin(t*9)});
/* 2.2 : le taxi attend, vu de la rue */
shot(2.2,T0(2)+H2,T0(3),(l,u,t)=>{const v=ez(u);Se(t,0,1.5,6,{f:1.1,ban:0,sg:1});put(taxi,1.8,.02*Math.sin(t*30),S.TZX,0,1);C([lp(-1.5,-1.1,v),lp(3.1,2.8,v),18.3],[lp(1.1,1.25,v),lp(1.9,1.8,v),10],lp(40,38,v),lp(.03,-.01,v),1);
 drv(t,2.25,S.TZX+.35,{ry:lp(-.2,-.1,v),hy:-.1,L:[-1.5,.2,-1.1,0,-.5],R:[-1.25+.12*Math.sin(l*16),-.1,-1.25,0,-.4],f:{e:'half',m:'flat',br:-.3}});
 P(He,{t,x:.4,z:-.2,y:.1,ry:0,lean:.2,walk:t*16,wa:.8,L:[-1.6-.5*Math.sin(t*13),.5,-.2],R:[-1.6+.5*Math.sin(t*13),.5,-.2],f:YELL});wedge(t,-.3,1,JOY)});
/* 3 : juste un signe de la main ; la petite arrive */
const K3=wt(3.5,'too')-.28;
shot(3,T0(3),T0(4),(l,u,t)=>{const v=ez(u),d=t-K3,f=cl((d+.38)/.38);Se(t,0,1.6,-3,{in:1,f:1.0,top:0});C([lp(-.9,.5,v),lp(2.7,2.3,v),lp(4.6,3.7,v)],[lp(.1,.15,v),lp(1.75,1.6,v),-3],lp(40,38,v),lp(.04,-.03,v)+.03*dec(d,40,6),1);
 const wv=Math.sin(l*15),on=d>0;stuck(t,0,0,-3,.02,{a:1,k:on});
 P(He,{t,x:0,z:-3,y:0,ry:0,hz:on?-.1:0,hx:on?.35:0,hy:on?.4:0,hop:on?.12*Math.abs(dec(d,10,4)):0,L:on?LP(UP,[-1.0,.7,-.3],ez(d/.15)):[-2.7,-.45+.3*wv,-.1],R:on?LP(UP,[-1.0,.7,-.3],ez(d/.15)):[-2.7,-.45-.3*wv,-.1],f:on?{e:'wide',m:d<.9?'teeth':'flat',br:.7,by:.5,gy:.9,gx:.6}:{e:'happy',m:talk(l,'open','smile'),by:.4}});
 if(!on&&d>-.42){P(Ki,{t,x:lp(3.3,.75,f),y:.9*Math.sin(f*PI)*.9+.15*f,z:lp(-1.6,-2.8,f),s:.66,ry:-Q*.8,rx:.35,L:OPEN,R:OPEN,lg:[.5,.8],f:JOY})}if(on)puff(V(.6,.3,-2.6),d,{r:.6,s:.16});
 P(Gr,{t,x:-2.1,z:-6.4,ry:.5,R:[-2.7,-.4+.2*Math.sin(t*9),-.1],f:JOY});P(Te,{t:t+1,x:2.3,z:-6.6,ry:-.4,R:[-1.1,-.2,-1.2],f:GLAD});
 step('1','JUST WAVE',l,K3-T0(3)+.15)});
/* 4 : dis que tu es fatigué ; oncle Bob */
const K4=wt(4.5,'bob')-.1;
shot(4,T0(4),T0(5),(l,u,t)=>{const v=ez(u),d=t-K4,yw=ez((l-.35)/.3)*(1-ez((l-1.55)/.3)),f=cl((d+.4)/.4);Se(t,0,1.6,-3,{in:1,f:1.0,top:0});C([lp(.9,-.3,v),lp(2.2,2.5,v),lp(3.3,4.3,v)],[lp(.1,-.2,v),lp(1.9,1.65,v),-3],lp(38,39,v),lp(-.04,.03,v)+.03*dec(d,38,6),1);
 const on=d>0,tl=on?-.14*Math.exp(-d*1.6)*Math.cos(d*9)-.03:0;stuck(t,0,0,-3,.0,{a:1,k:1,u:on},{fa:{e:'happy',m:'smile'}});
 P(He,{t,x:0,z:-3,y:0,ry:0,rz:-tl*.8,hx:-.15*yw,hz:on?.16:0,hy:on?-.35:0,L:LP([-.3,.3,-.3],[-2.75,-.8,-.5],yw),R:on?[-.2,.25,-.2]:LP([-.3,.3,-.3],[-1.9,.15,-1.7,0,-.5],yw),f:on?{e:'wide',m:'flat',br:.8,by:.5,gx:-.8}:yw>.3?{e:'closed',m:'yell',mh:1.05,br:.5}:{e:'half',m:talk(l,'o','sad'),br:.6}});
 if(!on){const x=lp(-2.6,-1.25,ez((l-.3)/.9));P(Un,{t,x,z:-3.1+.2*(1-f),ry:.75,walk:l<1.2?l*9:null,rz:-.3*f*f,hz:-.3*f,L:LP([0,.1,-.2],HUG,f),R:LP([-1.9*yw,.1,-1.6*yw-.2],HUG,f),f:d>-.5?{e:'closed',m:'o'}:{e:'half',m:'flat',br:.4}})}else{puff(V(-1,.3,-2.6),d,{r:.8,s:.2});if(d>.35)zz(t,-1.25,2.5,-2.9)}
 P(Gr,{t,x:2.6,z:-6.4,ry:-.5,L:[-1.0,-.1,-1.1],f:GLAD});step('2',"SAY YOU'RE TIRED",l,K4-T0(4)+.25)});
/* 5 : se cacher dans les manteaux ; les manteaux l'enlacent */
const K5=wt(5.5,'coats')+.12,RX=-3.2,RZ=-4.6;
shot(5,T0(5),T0(6),(l,u,t)=>{const v=ez(u),d=t-K5,on=d>0;Se(t,RX,1.6,RZ,{in:1,f:1.05,top:0,sg:1});C([RX+lp(-.7,.5,v),lp(2.1,2.35,v),RZ+lp(7.2,6.0,v)],[RX,1.72,RZ],lp(40,38,v),lp(.03,-.03,v)+.03*dec(d,40,6),1);
 put(rack,RX,0,RZ,0);const e=ez((l-.15)/.4);rack.co.forEach((q,i)=>{q.visible=true;q.position.x=-1.38+i*.92+[-.28,-.5,.5,.3][i]*e;q.position.z=.1+(on?.06:0);q.rotation.z=[.05,.1,-.1,-.05][i]*e+.06*Math.sin(t*(on?24:5)+i)*(l<.8||Math.abs(d)<.5?1:.25);q.rotation.x=0});
 const pk=Math.sin(l*2.6);P(He,{t,x:RX,z:RZ+.05,y:0,ry:0,hy:on?0:.35*pk,hop:on?.14*Math.abs(dec(d,11,4)):0,L:[-.1,.02,-.1],R:[-.1,.02,-.1],f:on?{...YELL,mh:1.1}:{e:'wide',m:l<1.5?talk(l,'o','flat'):'grin',gx:pk,by:.5,br:.3}});
 const q=bk(d/.22);if(on){for(const[c,s]of[[Gr,1],[Te,-1]])P(c,{t,x:RX+s*(1.32-.3*q),z:RZ+.0,y:.05,ry:-s*.72,rz:s*.16*q,L:LP(OPEN,s>0?[-1.35,.1,-.2,0,-.7]:[-1.35,.0,-.2,0,-.8],q),R:LP(OPEN,s>0?[-1.35,0,-.2,0,-.8]:[-1.35,.1,-.2,0,-.7],q),hz:s*.15,f:JOY});puff(V(RX-.8,1.4,RZ+.6),d,{r:.7,s:.16});puff(V(RX+.8,1.4,RZ+.6),d,{k0:14,r:.7,s:.16})}
 stuck(t,RX,0,RZ,0,{k:1},{});
 step('3','HIDE IN THE COATS',l,K5-T0(5)+.2)});
/* 6 : cours ! tout le monde traverse le mur */
const K6=wt(6,'run')+.05;
shot(6,T0(6),T0(6.5),(l,u,t)=>{const d=t-K6,k=Math.max(0,d),z=d<0?-1.6-.5*ez((d+.9)/.8):lp(-2.1,4.6,cl(k/1.75)),v=ez(u),on=d>.18;Se(t,0,1.6,Math.max(0,z),{hole:on,f:1.15,ban:0,gate:0});
 C([lp(-.9,.9,v),lp(1.5,1.3,ez(k/1.2)),lp(5.4,10.0,ez(k/1.5))],[0,lp(1.6,1.75,ez(k)),lp(-.5,3.2,ez(k/1.5))],lp(40,42,v),lp(.05,-.05,v)+.05*dec(d-.18,40,5),1);
 stuck(t,0,d<0?0:.1*Math.abs(Math.sin(l*17)),z,0,{a:1,k:1,u:1,g:1,e:1},{j:d>0});
 P(He,{t,x:0,y:d<0?0:.1*Math.abs(Math.sin(l*17)),z,ry:0,walk:d<0?null:l*21,wa:1.5,lean:d<0?-.1:.3,hx:d<0?.1:-.2,L:d<0?[-.6,.2,-1.2]:[-1.2+.9*Math.sin(l*21),.2,-.8],R:d<0?[-.6,.2,-1.2]:[-1.2-.9*Math.sin(l*21),.2,-.8],f:d<0?{e:'open',m:'teeth',br:-.9}:{...YELL,br:-.6,mh:1.15}});
 if(on){bricks(d-.18,.1);puff(V(-1.5,.8,.6),d-.18,{r:1.7,s:.45,d:.9});puff(V(1.5,1.6,.6),d-.18,{k0:14,n:16,r:1.9,s:.45,d:.9})}step('4','RUN!',l,99)});
/* 6.5 : le portillon les décolle un par un */
const PO=[6.6,6.7,6.8].map(s=>wt(s,'pop')),GZ=S.GZ;
shot(6.5,T0(6.5),T0(7),(l,u,t)=>{const v=ez(u),sq=ez((l-.1)/.45),n=PO.map(p=>t-p),o=PO.reduce((a,p)=>a+.33*ez((t-p+.05)/.14),0);Se(t,0,1.6,GZ,{hole:1,f:1.15,ban:0});const z=GZ-.75+.35*sq+o*.95;
 C([lp(-.8,.6,v),lp(2.2,1.95,v),GZ+lp(7.0,7.6,v)],[0,lp(1.7,1.8,v),GZ],lp(39,40,v),lp(-.03,.03,v)+.025*(dec(n[0],45,8)+dec(n[1],45,8)+dec(n[2],45,8)),1);
 const g=n.map(x=>x<0);const st=.05*Math.sin(l*24);P(He,{t,x:st*.4,y:0,z,ry:lp(0,-.25,sq),walk:l*13,wa:.7,lean:.25,hx:-.15,L:LP([-1.2,.2,-.5],UP,sq),R:LP([-1.6,.2,-.4],[-2.9,-.25,-.05],sq),f:o>.9?{e:'happy',m:'open',by:.6}:{e:'closed',m:'teeth',br:-.8}});He.root.scale.x=1-.28*sq*(1-o*.9);
 const zc=GZ-1.15+.1*Math.sin(l*24);stuck(t,0,0,zc,0,{a:g[1],k:g[0],u:g[2],g:g[2],e:g[1]},{j:1,fa:{e:'closed',m:'teeth'},fg:{e:'closed',m:'teeth'}});
 const fl=(c,d,s,H,p={})=>{if(d<0)return;const q=cl(d/.75);P(c,{t,x:s*lp(.9,2.5,q),y:Math.max(0,.6+H*d-5.5*d*d),z:GZ-lp(1.0,1.9,q),rz:-s*4.2*(1-q)*Math.min(1,d*4),ry:0,L:OPEN,R:OPEN,f:{e:'wide',m:'o',by:.8},...p})};
 fl(Ki,n[0],1.15,5,{s:.66});fl(Au,n[1],-1.05,5.4);fl(Te,n[1],1.5,5.8);fl(Un,n[2],-1.75,4.6,{f:{e:'wide',m:'o'}});fl(Gr,n[2],.75,5.2);
 n.forEach((d,i)=>{if(d>0){puff(V([.7,-.3,0][i],1.5,GZ+.2),d,{r:1.0,s:.2,d:.45});if(i===2||d<.5)burst(V([.6,-.5,0][i],1.8,GZ+.4),d,{n:13,k0:i*13,w:2.2,up:2.6,s:1})}})});
/* 7 : libre ! */
shot(7,T0(7),T0(7.5),(l,u,t)=>{const v=ez(u),h=Math.abs(Math.sin(l*8));Se(t,0,2,GZ+1.4,{hole:1,f:1.2,ban:0});C([lp(1.0,-.6,v),lp(1.1,1.4,v),GZ+lp(6.8,6.2,v)],[0,lp(1.9,2.0,v),GZ+1.3],lp(41,39,v),lp(.06,-.05,v),1);
 P(He,{t,x:0,y:.55*h,z:GZ+1.3,ry:.15*Math.sin(l*5),L:[-2.95,-.35-.15*Math.sin(l*16),-.05],R:[-2.95,-.35+.15*Math.sin(l*16),-.05],lg:[-.25*h,.25*h],sp:.2*h,f:{e:'happy',m:'open',by:.8,bl:.5}});inR(tick,He,.6,[.12,.28,.05],0);
 [[Au,-2.3,-1.3],[Un,-3.3,-1.5],[Ki,2.0,-1.1],[Gr,2.6,-1.6],[Te,3.5,-1.3]].forEach(([c,x,z],i)=>P(c,{t:t+i*.4,x,y:i===2?.35:0,z:GZ+z,ry:0,s:i===2?.66:1,hz:.1*Math.sin(t*4+i),f:{e:'wide',m:'o',by:.5}}))});
/* 7.5 : la main sur la portière, il se retourne ; puis mamie, seule sur le perron */
const H75=wt(7.5,'grandma')-T0(7.5)+.2;
shot(7.5,T0(7.5),T0(7.5)+H75,(l,u,t)=>{const v=ez(u),k=ez((l-.12)/.25);Se(t,S.TX,1.6,S.TZX-1.5,{hole:1,f:1.25,ban:0});put(taxi,S.TX,0,S.TZX,0,1);C([S.TX-1.9,lp(2.2,2.1,v),S.TZX-7.2],[S.TX+.1,1.6,S.TZX-1.2],lp(40,38,v),.02,1);ad.gate.visible=false;ad.yard.visible=false;
 P(He,{t,x:S.TX-.1,z:S.TZX-1.85,y:0,ry:lp(.5,PI+.35,k)*1,hy:lp(0,.2,k),L:[-.9,.1,-.3],R:[-.2,.1,-.3],f:{e:'wide',m:k>.5?'o':'open',by:.6}});drv(t,S.TX+.45,S.TZX-.1,{ry:PI,L:[-1.3,0,-.3],R:[-1.3,0,-.3],f:{e:'open',m:'flat'}})});
shot(7.7,T0(7.5)+H75,T0(8),(l,u,t)=>{const v=ez(u);Se(t,0,1.6,1.5,{hole:1,f:1.3,ban:0,gate:0});C([lp(.5,.15,v),lp(2.3,2.05,v),lp(10.4,7.4,v)],[0,lp(1.75,1.6,v),1.5],lp(36,34,v),0,1);
 P(Gm,{t,x:0,z:1.7,y:.05,ry:0,hz:.06,L:[-1.05,-.1,-.75,0,-.5],R:[-2.35,-.1+.14*Math.sin(l*7),-.35],f:{e:l>1.3?'half':'open',m:'smile',br:.9,bl:.5,wet:l>1?1:0}});const h=hold(Gm,1);put(foil,h.x-.1,h.y+.02,h.z+.14,0,.85)});
/* 8 : déjà en retard ; il fait demi-tour */
const H8=wt(8,'late')-T0(8)+.3;
shot(8,T0(8),T0(9),(l,u,t)=>{const v=ez(u),d=l-H8,k=ez(d/.3);Se(t,0,1.5,S.TZX-2,{hole:1,f:1.2,ban:0,sg:1});put(taxi,1.8,.015*Math.sin(t*32),S.TZX,0,1);
 C([lp(-1.7,-1.1,v),lp(2.5,2.9,v),18.3],[lp(.1,.9,v),lp(1.65,1.7,v),10],lp(39,38,v),lp(-.03,.02,v),1);
 const z=lp(S.TZX-2.15,3.2,ez((d-.1)/1.35));P(He,{t,x:lp(-1.25,0,ez(d/.6)),z,y:0,ry:lp(.35,PI,k),walk:d>.1?l*21:null,wa:1.4,lean:d>.1?.25:0,hx:d<0?.15:0,L:d>.1?[-.9+.9*Math.sin(l*21),.15,-1]:[-.3,.1,-.3],R:d>.1?[-.9-.9*Math.sin(l*21),.15,-1]:[-1.15,-.1,-.9],f:d<0?{e:'open',m:'sad',br:1,gy:.6}:{e:'wide',m:'o'}});if(d<.1)inR(tick,He,.6,[0,.1,.14],.3);
 P(Gm,{t,x:0,z:1.7,y:.05,R:[-2.35,.1+.14*Math.sin(l*7),-.35],f:{e:'open',m:'smile',br:.7}});
 drv(t,2.25,S.TZX+.35,{ry:-.2,hy:-.4*k,L:[-1.5,.2,-1.1],R:LP([-1.25,-.1,-1.25,0,-.4],[-2.2,.5,-.4],k),f:d<0?{e:'half',m:'flat',br:-.4}:{e:'wide',m:'yell',mh:.8}});
 if(d>.1)for(let i=0;i<3;i++)puff(V(0,0,z+.7+i*.5),(l*1.4+i/3)%1*.5,{k0:i*12,n:10,r:.4,s:.12,d:.5})});
/* 9 : le câlin, et elle lâche */
const K9=wt(9,'let')-T0(9)-.05;
shot(9,T0(9),T0(9.5),(l,u,t)=>{const v=ez(u),a=ez((l-.0)/.2),k=ez((l-K9)/.3);Se(t,0,1.7,1.7,{hole:1,f:1.3,ban:0,gate:0});C([lp(-1.2,.5,v),lp(2.3,2.1,v),lp(7.9,7.9,v)],[0,1.78,1.7],lp(37,35,v),lp(.03,-.02,v),1);
 const sw=.05*Math.sin(l*4)*(1-k);P(Gm,{t,x:-.6,z:1.6,y:.05,ry:.7,rz:sw,L:LP(LP(OPEN,[-1.35,.05,-.15,0,-.95],a),[-.35,2.15,-.05],k),R:LP(LP(OPEN,[-1.35,.05,-.15,0,-.95],a),[-.35,2.15,-.05],k),hz:-.1*(1-k),f:k>.5?{e:'open',m:'smile',by:.5,gx:.4}:{e:'closed',m:'smile',br:.5,bl:.6}});
 P(He,{t,x:.5,z:1.55,y:.05,ry:-.8,rz:sw,L:[-1.35,.05,-.15,0,-.95],R:[-1.35,.05,-.15,0,-.95],hz:.14,hx:.08,f:{e:'closed',m:'smile',br:.9,bl:.6,wet:1}})});
/* 9.5 : lui, non ; elle marche, il pend à son cou */
const hang=(t,x,y,z,f,o={})=>{const s=.16*Math.sin(t*(o.w||5.5));P(Gm,{t,x,y,z,ry:o.ry||0,walk:o.walk,L:o.L||[-.2,.25,-.3],R:o.R||[-.3,1.2,-.3],hz:.1,hy:.2,rz:.05,f:o.fg||{e:'wide',m:'smile',by:.7,gx:.6}});
 P(He,{t,x:x+1.22+s*.4,y:y+.6,z:z+.16,ry:-.42,rz:.36+s*.5,L:[-1.45,-.05,-.1,0,-1.0],R:[-1.05,.12,-.1,0,-.3],lg:[.3+s*1.5,-.35-s*1.5],sp:.12,hz:.06,f})};
shot(9.5,T0(9.5),T0(10),(l,u,t)=>{const v=ez(u);Se(t,0,1.7,2,{hole:1,f:1.25,ban:0,gate:0});C([lp(-.2,.7,v),lp(1.9,2.2,v),lp(8.8,10.2,v)],[lp(.35,.4,v),1.65,2],lp(38,39,v),lp(-.02,.03,v),1);
 const q=ez((l-.55)/1.3);hang(t,lp(-.25,-.1,q),.06*Math.abs(Math.sin(l*7))*(l>.5?1:0),lp(1.6,2.9,q),l<.6?{e:'closed',m:'smile',br:.9,bl:.6}:{e:'wide',m:l<1.0?'flat':'teeth',br:.6,by:.6,gy:.3},{walk:l>.55?l*7:null,w:7})});
/* 10 : c'était moi */
const H10=wt(10,'i')-T0(10)-.1;
shot(10,T0(10),T0(11),(l,u,t)=>{const d=l-H10,b=d>0,v=ez(u);Se(t,0,1.7,3,{hole:1,f:1.3,ban:0,gate:0});
 if(!b){C([lp(.9,.75,v),2.5,lp(7.6,7.1,v)],[.48,2.25,3],lp(36,34,v),.03,1);hang(t,-.25,0,2.8,{e:'wide',m:talk(l,'o','flat'),by:.8,br:.5},{w:3})}
 else{const w=ez(d/1.6);C([lp(-.6,.5,w),lp(2.7,2.9,w),lp(11.2,10.4,w)],[.2,1.75,2.6],40,lp(.03,-.03,w),1);hang(t,-.2,0,3.0,{e:'happy',m:talk(l,'grin','open'),br:.8,by:.3,bl:.8},{w:5,fg:JOY,L:[-.7,.7,-.5],R:[-.7,.7,-.5]});
 [[Au,-1.75,1.3,.35],[Un,-2.35,2.4,.6],[Ki,2.35,3.4,-.5],[Gr,2.5,1.9,-.4],[Te,1.1,.5,-.1]].forEach(([c,x,z,r],i)=>{const k=Math.abs(Math.sin(l*11+i));P(c,{t,x,z,y:.04,ry:r,s:i===2?.66:1,hop:.05*k,lean:.12*k,hx:-.12*k,L:i%2?[-1.0,-.1,-1.3]:[-.6,.1,-.9],R:i%2?[-.6,.1,-.9]:[-1.9,-.1,-.4],f:JOY});if(i%2===0&&i!==2)c.pr.visible=true})}});
/* 11 : au spectateur */
shot(11,T0(11),T0(12),(l,u,t)=>{const v=ez(u);Se(t,0,1.7,3,{hole:1,f:1.25,ban:0,gate:0});C([lp(.7,-.5,v),lp(2.5,2.3,v),lp(9.8,8.8,v)],[0,1.68,3],lp(40,38,v),lp(.03,-.02,v),1);
 P(He,{t,x:0,z:3.3,y:0,ry:0,hz:.06*Math.sin(l*4),L:[-1.35,.1,-.1],R:[-.3,.9,-.4],f:{e:l>1.5?'wink':'open',m:talk(l,'open','smile'),by:.5,bl:.5}});He.ptr.visible=true;
 P(Gm,{t,x:-1.12,z:2.9,y:0,ry:.35,L:HUG,R:[-.5,.2,-.5],hz:-.12,f:GLAD});P(Au,{t,x:1.15,z:2.8,y:0,ry:-.4,R:HUG,L:[-2.6,-.3+.2*Math.sin(t*10),-.2],hz:.12,f:JOY});P(Un,{t,x:-.75,z:1.7,y:.1,ry:.1,hz:.3,f:SLEEP});P(Gr,{t,x:.75,z:1.6,y:.1,ry:-.1,f:JOY});P(Ki,{t,x:.0,z:1.9,y:1.75,s:.66,ry:0,L:UP,R:UP,f:JOY});P(Te,{t,x:1.95,z:1.9,y:0,ry:-.35,R:[-1.3,0,-1.6],f:{e:'wink',m:'grin'}})});
/* 12 : bye ! il se décolle et court au taxi */
const H12=wt(12,'bye')-T0(12)-.05;
shot(12,T0(12),T0(12.5),(l,u,t)=>{const d=l-H12,on=d>0,z=lp(4.2,S.TZX-1.9,cl((d-.05)/1.35)),v=ez(u);Se(t,0,1.6,7,{hole:1,f:1.25,ban:0,gate:on?0:0});
 C([lp(1.5,-.9,v),lp(2.0,2.2,v),lp(10.5,15.5,ez(d/1.3))],[lp(.1,0,v),1.6,lp(4,7.5,ez(d/1.3))],lp(39,38,v),lp(-.05,.03,v),1);
 P(He,{t,x:0,z,y:on?.1*Math.abs(Math.sin(l*19)):0,ry:0,walk:on?l*21:null,wa:1.5,lean:on?.28:-.12,hx:-.1,L:on?[-2.2+.5*Math.sin(l*21),.4,-.5]:[-1.3,.3,-.2],R:on?[-1.5,0,-.6]:[-1.2,0,-.6],f:on?{e:'wide',m:'open',by:.6}:{e:'closed',m:'teeth',br:-.5}});inR(tick,He,.6,[0,.2,.12],0);
 P(Gm,{t,x:-.5,z:2.6,y:0,ry:0,R:[-2.6,-.3+.25*Math.sin(t*11),-.2],L:[-.4,.2,-.3],f:JOY});[[Au,-1.6,2.0],[Un,-2.5,1.4],[Ki,.65,2.8],[Gr,1.5,2.0],[Te,2.4,1.5]].forEach(([c,x,z],i)=>P(c,{t:t+i*.3,x,z,y:0,s:i===2?.66:1,L:i===1?[0,.1,-.2]:[-2.7,-.35+.25*Math.sin(t*12+i),-.1],f:i===1?SLEEP:JOY}));
 if(on)burst(V(0,1.6,3.4),d,{n:18,w:1.8,up:2.2,s:.9})});
/* 12.5 : le chauffeur sort, les bras grands ouverts */
const DUR=TM.dur,KD=wt(12.5,'driver')-T0(12.5)-.1,KO=wt(12.5,'out')-T0(12.5)-.05;
shot(12.5,T0(12.5),T0(12.5)+KO,(l,u,t)=>{const v=ez(u),k=ez((l-KD)/.35);Se(t,.9,1.6,S.TZX,{hole:1,f:1.25,ban:0,gate:0,yard:0,porch:0});put(taxi,S.TX,0,S.TZX,0,1);taxi.dr(k);C([lp(-1.2,-.6,v),lp(2.5,2.3,v),S.TZX-lp(8.6,7.8,v)],[lp(.3,.3,v),1.6,S.TZX-1.2],lp(40,38,v),lp(.03,-.02,v),1);
 P(He,{t,x:-.72,z:S.TZX-2.3,y:0,ry:lp(.6,1.5,k),L:[-.3,.1,-.5],R:[-1.1,0,-.9],f:{e:'wide',m:k>.4?'flat':'smile',by:.4+.4*k,gx:.4}});inR(tick,He,.55,[0,.16,-.1],PI);
 const o=ez((l-KD-.15)/.4);P(Dr,{t,L:LP([-1.3,0,-.3],DOWN.L,o),R:LP([-1.3,0,-.3],DOWN.R,o),x:S.TX+lp(.45,.6,o),y:lp(-.38,0,ez(o*2)),z:S.TZX-lp(.1,2.1,o),ry:lp(PI,PI+.9,o),sit:o<.4?1:0,f:{e:'open',m:'flat',br:.8,wet:o>.5?1:0}});if(o<.4)Dr.legs.forEach(l=>l.visible=false)});
shot(13,T0(12.5)+KO,DUR+.1,(l,u,t)=>{const v=ez(u),o=bk(l/.35),g=ez((l-.75)/(DUR-T0(12.5)-KO-.75));Se(t,.3,1.7,S.TZX-2.2,{hole:1,f:1.3,ban:0,gate:0,yard:0,porch:0});put(taxi,S.TX+.6,0,S.TZX,0,1);taxi.dr(1);
 C([lp(-.5,-.15,v),lp(2.3,2.2,v),S.TZX-lp(10.6,9.7,v)],[lp(.35,.1,v),lp(1.7,1.75,v),S.TZX-2.2],lp(39,37,v),lp(-.03,.03,v),1);
 P(He,{t,x:-.95,z:S.TZX-2.2,y:0,ry:PI-.95,lean:-.16*g,hx:-.08,L:[-.7,.3,-.9],R:[-.9,.25,-.9],f:{e:'wide',m:g>.3?'teeth':'flat',br:.9,by:.9,gx:-.5}});const h=hold(He,0);put(tick,h.x,h.y+.15,h.z-.3,PI,.55);tick.rotation.z=.05*Math.sin(t*26);
 const x=lp(1.35,.5,g);P(Dr,{t,x,z:S.TZX-2.15,y:0,ry:PI+.42,hz:.08*Math.sin(l*5),walk:g>0&&g<1?l*7:null,wa:.6,lean:.12*g,L:LP([0,.1,-.2],[-.5-.45*g,2.05-.25*g+.05*Math.sin(l*9),-.05],o),R:LP([0,.1,-.2],[-.5-.45*g,2.05-.25*g+.05*Math.sin(l*9),-.05],o),f:{e:'happy',m:'open',br:.9,by:.3,bl:.6,wet:1}})});
/* frame */
const o=document.getElementById('o'),O=o.getContext('2d'),sm=document.createElement('canvas');sm.width=135;sm.height=240;const sx=sm.getContext('2d');
const vig=O.createRadialGradient(W/2,H*.47,H*.3,W/2,H*.5,H*.66);vig.addColorStop(0,'rgba(20,8,35,0)');vig.addColorStop(1,'rgba(20,8,35,.2)');
let LS=null;const keep=new Set([hemi,sun,sun.target,fill,fill.target,pt,pt2]);
const dtx=(s,x,y,z,f,lw=34)=>{O.save();O.translate(x,y);O.font=`${z}px LG`;O.textAlign='center';O.lineJoin='round';O.lineWidth=lw;O.strokeStyle='#15110d';O.strokeText(s,0,0);O.fillStyle=f;O.fillText(s,0,0);O.restore()};
window.frame=t=>{const s=SH.find(s=>t>=s.a&&t<s.b)||SH[SH.length-1];const l=t-s.a,u=cl(l/(s.b-s.a));sc.children.forEach(c=>{if(!keep.has(c))c.visible=false});LAB=null;LABS=[];STP=null;FLS=0;SPL=null;s.f(l,u,t);if(s!==LS){LS=s;sc.children.forEach(c=>{if(!keep.has(c))c.visible=false});LABS=[];s.f(l,u,t)}
 O.globalCompositeOperation='source-over';O.globalAlpha=1;
 ren.render(sc,cam);O.drawImage(ren.domElement,0,0,W,H);
 // écran partagé : la bande centrale de chaque vue occupe une moitié de l'image
 if(SPL){const e=ren.domElement,q=e.height/4;O.drawImage(e,0,q,e.width,q*2,0,0,W,H/2);SPL();ren.render(sc,cam);O.drawImage(e,0,q,e.width,q*2,0,H/2,W,H/2);O.fillStyle='#ffffff';O.fillRect(0,H/2-9,W,18)}
 sx.filter=night?'brightness(.75) contrast(2) blur(3px)':'brightness(.62) contrast(2) blur(3px)';sx.drawImage(o,0,0,135,240);O.globalCompositeOperation='screen';O.globalAlpha=night?.22:.1;O.imageSmoothingQuality='high';O.drawImage(sm,0,0,W,H);O.globalAlpha=1;O.globalCompositeOperation='source-over';
 O.fillStyle=vig;O.fillRect(0,0,W,H);
 if(FLS>0){O.globalAlpha=FLS*.92;O.fillStyle='#ffffff';O.fillRect(0,0,W,H);O.globalAlpha=1}
 if(LAB&&LAB[1]>0){O.save();const q=bk(LAB[1]);O.translate(W/2,360);O.scale(q,q);dtx(LAB[0],0,0,104,'#fff',30);O.restore()}
 LABS.forEach(q=>{const v=q.v.clone().project(cam),z=q.sz||120;O.font=`${z}px LG`;const hw=O.measureText(q.txt).width/2+30,x=cl((v.x+1)/2*W,hw,W-hw),y=cl((1-v.y)/2*H,z+110,H-500);O.save();O.translate(x,y);const s=bk(q.p);O.scale(s,s);O.rotate(-.05);dtx(q.txt,0,0,z,q.col||'#7dff5a',z*.28);O.restore()});
 // étape du faux tutoriel : pastille numérotée, puis tampon FAIL
 if(STP){const{n,txt,p,x:X}=STP,q=bk(p);if(q>0){O.save();O.translate(W/2,265);O.scale(q,q);O.font='92px LG';const w=O.measureText(txt).width,h=150,tw=w+230;O.fillStyle='#15110d';O.beginPath();O.roundRect(-tw/2-10,-h/2-10,tw+20,h+20,52);O.fill();O.fillStyle='#ffffff';O.beginPath();O.roundRect(-tw/2,-h/2,tw,h,44);O.fill();O.fillStyle='#ff3f7f';O.beginPath();O.arc(-tw/2+78,0,58,0,7);O.fill();O.fillStyle='#fff';O.textAlign='center';O.fillText(n,-tw/2+78,33);O.fillStyle='#1c2430';O.textAlign='left';O.fillText(txt,-tw/2+165,33);
  if(X>0){const k=1+1.2*(1-eo(X));O.globalAlpha=cl(X*3);O.rotate(-.13);O.scale(k,k);O.font='150px LG';O.textAlign='center';const fw=O.measureText('FAIL').width+70;O.lineWidth=34;O.strokeStyle='#ffffff';O.strokeRect(-fw/2,-95,fw,186);O.lineWidth=15;O.strokeStyle='#e8202f';O.strokeRect(-fw/2,-95,fw,186);O.lineJoin='round';O.lineWidth=30;O.strokeStyle='#fff';O.strokeText('FAIL',0,53);O.fillStyle='#e8202f';O.fillText('FAIL',0,53)}O.restore()}}
 const w=WD.find(w=>t>=w.a&&t<w.b);if(w){const q=.8+.2*bk(sg(t,w.a,w.a+.1));O.save();O.translate(W/2,(CY[s.id]||1600));O.scale(q,q);dtx(w.w.replace(/[.,!?]+$/,''),0,0,104,'#ffff2e',40);O.restore()}
};
window.SH=SH.map(({id,a,b})=>({id,a,b}));window.DUR=TM.dur;frame(.1);window.ready=true;
