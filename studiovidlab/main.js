import * as T from 'three';import * as L from './lib.js';import * as S from './boulevard.js';import {makeDog2} from './yard.js';
const {B,G:Gp,mk,cl,lp,ez,eo,bk,sg,tex,sign,makeChar,MAT,rr,R,pick,seed,F}=L;
await document.fonts.load('40px LG');await document.fonts.ready;
const TM=await(await fetch('timing.json')).json();const W=1080,H=1920;
const ren=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});ren.setPixelRatio(new URLSearchParams(location.search).get('hq')?1.5:1);ren.setSize(W,H,false);ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.toneMapping=T.NeutralToneMapping;ren.setClearColor(0,0);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(40,W/H,.3,4500);
const hemi=new T.HemisphereLight(),sun=new T.DirectionalLight(),fill=new T.DirectionalLight(),pt=new T.PointLight(0xffc070,0,14,1.6),pt2=new T.PointLight(0x9fd0ff,0,7,1.6);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-15,right:15,top:17,bottom:-15,near:1,far:90});sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;sun.shadow.radius=5;sc.add(hemi,sun,sun.target,fill,fill.target,pt,pt2);
const grad=(a,b,c)=>tex(8,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(.45,b);g.addColorStop(.75,c);x.fillStyle=g;x.fillRect(0,0,w,h)});
const PR={
 jaca:{bg:grad('#2f8fe6','#84ccf8','#ffeede'),fog:'#d4e6f8',sun:'#fff0d6',si:2.8,sp:[-3.4,12,12],hs:'#f2f4ff',hg:'#f0cdb4',hi:1.8,a:.15,l:.45,f:.75,ex:1},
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
function light(n,tx,ty,tz){const p=PR[n];sc.background=p.bg;sc.fog.color.set(p.fog);sun.color.set(p.sun);sun.intensity=p.si;sun.target.position.set(tx,ty,tz);{const day=['morn','noon','gold','day','hall','eve','snow','party','bedn','fall','glow','lift','nite','cafe','park','canal','hill','desk','mesa','jaca'].includes(n),sx=SGN?SGN*Math.abs(p.sp[0]):day?(tx>1?-1:tx<-1?1:-1)*Math.abs(p.sp[0]):p.sp[0],back=cam.position.z<tz?-1:1;sun.position.set(tx+sx*1.8,ty+p.sp[1]*1.8,tz+p.sp[2]*1.8*(day?back:1))};hemi.color.set(p.hs);hemi.groundColor.set(p.hg);hemi.intensity=p.hi;MAT.a.emissiveIntensity=p.a;MAT.l.emissiveIntensity=p.l;fill.intensity=p.f;fill.position.copy(cam.position);fill.target.position.set(tx,ty,tz);ren.toneMappingExposure=p.ex*1.1;night=p.a>1;pt.intensity=0;pt2.intensity=0}
let night=false,SGN=0;sc.fog=new T.Fog(0xffffff,70,420);

/* sets */
const add=o=>{sc.add(o);return o};
const bl=add(S.makeBoulevard()),rig=add(new T.Group()),arm=S.makeArm(),mo=S.makeMochi(),broom=add(S.makeBroom()),bouq=add(S.makeBouquet()),BN=S.makeBand(),jack=add(S.makeJack()),cones=add(S.makeCones()),dog=add(makeDog2());rig.add(arm,mo);for(const o of[BN.tuba,BN.drum,BN.trom,...BN.cy])sc.add(o);
const fish=add(new T.Group());{const m=(w,h,d,c,x,y,z,r)=>mk(fish,w,h,d,c,x,y,z,r);m(.62,.06,.62,'#ffffff',0,0,0,.03);m(.42,.14,.2,'#7cc4ff',0,.09,0,.06);m(.12,.2,.08,'#4a94dd',-.26,.1,0,.03);m(.05,.05,.03,'#17111a',.14,.12,.1,.02)}
const brM=['#d9683e','#c4552f','#e88a5a','#8a5a3c'].map(c=>new T.MeshStandardMaterial({color:c,roughness:.8})),brk=[...Array(34)].map((_,i)=>{const m=new T.Mesh(new T.BoxGeometry(rr(.12,.34),rr(.1,.26),rr(.08,.16)),brM[i%4]);m.castShadow=true;m.userData=[rr(-1,1),rr(.2,1.1),rr(.3,1.2),rr(-9,9),rr(.5,1.3)];sc.add(m);return m});
const claw=add(new T.Group()),clM=new T.MeshBasicMaterial({color:'#ffffff',toneMapped:false});for(let i=0;i<3;i++){const c=new T.Mesh(new T.CapsuleGeometry(.035,1.0,4,8),clM);c.position.x=(i-1)*.2;c.rotation.z=-.35;claw.add(c)}
/* actors */
const fingers=(c,i)=>{const e=c.arms[i].e;for(let k=0;k<4;k++)mk(e,.062,.14,.13,c.o.skin,-.105+k*.07,-.5,0,.028);mk(e,.08,.17,.12,c.o.skin,(i?-1:1)*.19,-.4,0,.03).rotation.z=(i?1:-1)*-.6};
const per=o=>{const c=makeChar(o);for(const l of c.legs)mk(l,.475,.05,.605,'#ffffff',0,-.7,.05,.02);for(const i of[0,1])fingers(c,i);c.kn=c.legs.map(l=>{const g=Gp(l,0,-.42,.02);mk(g,.43,.6,.44,o.pants,0,-.3,0,.06);mk(g,.45,.17,.58,o.shoe,0,-.62,.05,.06);g.visible=false;return g});c.ptr=mk(c.arms[1].e,.075,.26,.11,c.o.skin,-.03,-.6,.02,.03);c.pr=mk(c.arms[0].e,.08,.27,.12,c.o.skin,.105,-.6,.02,.03);c.ptr.visible=c.pr.visible=false;return c};
/* He : héros ; Da : son rendez-vous ; Wo : ouvrier ; B4 : fanfare ; Pa, Pb : passants */
const He=per({skin:'#d4925f',hair:'messy',hc:'#2a1a18',brow:'#2a1a18',shirt:'#ffc02e',stripe:'#ffffff',pants:'#2f4aa0',shoe:'#ff5a4a'});
const plast=[[-.27,.17,.3],[.3,.24,-.35],[.02,.69,.15]].map(([x,y,r])=>{const g=Gp(He.head,x,y,.412);g.rotation.z=r;mk(g,.25,.09,.03,'#ffb6c8',0,0,0,.03);mk(g,.09,.085,.036,'#fff0f4',0,0,0,.02);return g});
const Da=per({skin:'#ffd2ae',hair:'long',hc:'#7a2f1c',brow:'#5a2214',shirt:'#e8305a',pants:'#e8305a',shoe:'#ffffff'});mk(Da.tor,1.04,.3,.66,'#e8305a',0,-.02,0,.09);mk(Da.tor,.94,.1,.55,'#ffffff',0,.16,0,.03);for(const s of[-1,1])mk(Da.head,.1,.12,.1,'#ffd257',s*.5,.16,.06,.04);mk(Da.head,.26,.24,.2,'#ffffff',-.36,.92,.16,.08);mk(Da.head,.1,.1,.22,'#ffd257',-.36,.92,.17,.04);
const Wo=per({skin:'#eeb48c',hair:'short',hc:'#8a5030',brow:'#6a3a20',shirt:'#ff8a1f',pants:'#3f5a8a',shoe:'#8a5a2c'});for(const y of[.25,.55])mk(Wo.tor,.94,.11,.54,'#fff27a',0,y,0,.02);mk(Wo.head,.98,.34,.94,'#ffd21f',0,.9,0,.16);mk(Wo.head,1.06,.08,1.16,'#ffd21f',0,.76,.06,.04);mk(Wo.head,.16,.38,.96,'#ffe98a',0,.92,0,.07);for(const s of[-1,1])mk(Wo.head,.27,.11,.1,'#6a3a20',s*.12,.28,.43,.045).rotation.z=-s*.2;
const B4=[['#f2bd94','#3a2418','short'],['#a8683e','#1f1414','afro'],['#ffd2ae','#e8b04a','tails'],['#c98a5c','#2a1a16','short']].map(([sk,hc,h],i)=>{const c=per({skin:sk,hair:h,hc,brow:hc,shirt:'#2f62d8',pants:'#ffffff',shoe:'#26304a',tie:'#ff4f5f'});mk(c.tor,.3,.8,.05,'#ff4f5f',0,.43,.26,.02);for(let k=0;k<4;k++)for(const s of[-1,1])mk(c.tor,.08,.08,.04,'#ffd257',s*.09,.18+k*.18,.29,.02);for(const s of[-1,1])mk(c.tor,.36,.09,.44,'#ffd257',s*.6,.86,0,.04);mk(c.head,.8,.55,.78,'#2f62d8',0,1.16,-.02,.08);mk(c.head,.84,.1,.82,'#ffd257',0,.93,-.02,.03);mk(c.head,.76,.07,.34,'#26304a',0,.9,.5,.03);mk(c.head,.16,.42,.14,'#ff4f5f',0,1.56,.28,.06);return c});
const Pa=per({skin:'#8a5232',hair:'bun',hc:'#1f1414',brow:'#1f1414',shirt:'#5fcf8a',pants:'#2f9f6c',shoe:'#ffffff'}),Pb=per({skin:'#ffd2ae',hair:'cap',hat:'#35b5e8',hc:'#a8683a',brow:'#8a5030',shirt:'#ffffff',stripe:'#35b5e8',pants:'#c98a5c',shoe:'#35b5e8'});
const Ac=[He,Da,Wo,...B4,Pa,Pb];Ac.forEach(c=>sc.add(c.root));
const str=add(new T.Mesh(new T.CylinderGeometry(1,1,1,14),new T.MeshStandardMaterial({color:'#6fd0ff',roughness:.1,transparent:true,opacity:.85,emissive:0x2fa0f0,emissiveIntensity:.35})));
const peM=['#b06cf0','#c48af8','#d8a4ff'].map(c=>new T.MeshStandardMaterial({color:c,roughness:.8,side:T.DoubleSide})),pet=[...Array(70)].map((_,i)=>{const m=new T.Mesh(new T.BoxGeometry(.13,.02,.1),peM[i%3]);m.userData=[rr(-1,1),rr(0,1),rr(-1,1),rr(2,6)];sc.add(m);return m});
const stk2=[...Array(18)].map((_,i)=>{const m=new T.Mesh(new T.BoxGeometry(.035,.035,1),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.45,depthWrite:false}));m.userData=[rr(0,6.28),rr(.5,1.7),rr(0,1),rr(-.3,.8)];sc.add(m);return m});
const ringM=[.3,.22,.15].map(o=>new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:o,depthWrite:false})),rings=[...Array(9)].map((_,i)=>{const m=new T.Mesh(new T.TorusGeometry(1,.035,6,40),ringM[i%3]);m.rotation.x=-Math.PI/2;m.renderOrder=3;sc.add(m);return m});
const chM=['#ff4f7a','#ffd23a','#ffffff','#5fbf6a'].map(c=>new T.MeshStandardMaterial({color:c,roughness:.8})),chips=[...Array(40)].map((_,i)=>{const m=new T.Mesh(new T.SphereGeometry(rr(.045,.1),12,9),chM[i%4]);m.castShadow=true;m.userData=[rr(-1,1),rr(.3,1),rr(-1,1),rr(3,9)];sc.add(m);return m});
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
duM.forEach((m,i)=>{m.color.set(i?'#f4e2e8':'#fffaf4');m.emissive.set('#ffffff');m.emissiveIntensity=.15});
let FLS=0,SPL=null;const CY={};
const talk=(t,a='open',b='o')=>t%.24<.14?a:b;
const dec=(x,w=50,d=8)=>x>0?Math.sin(x*w)*Math.exp(-x*d):0;
const PI=Math.PI,Q=PI/2,DOWN={L:[0,.08,-.15],R:[0,.08,-.15]},PZ=S.PZ;
const LP=(a,b,u)=>[0,1,2,3,4].map(i=>lp(a[i]||0,b[i]||0,u));
const P=(c,p)=>{c.pose({...DOWN,...p,f:(p.t||0)<1||p.nbk?p.f||{}:blink(p.t||0,p.f||{})});c.ptr.visible=c.pr.visible=false;c.kn.forEach(k=>{k.visible=!!p.kn;k.rotation.x=1.5+(p.kx||0)});c.legs.forEach((l,i)=>{l.visible=true;l.children[1].visible=l.children[2].visible=!p.kn;if(p.lg)l.rotation.x=p.lg[i];l.rotation.z=(p.sp||0)*(i?1:-1)});if(p.nb!=null)plast.forEach((b,i)=>b.visible=i<p.nb);else if(c===He)plast.forEach(b=>b.visible=true);return c};
const UP=[-2.95,-.3,-.05],JOY={e:'happy',m:'open',by:.5},GLAD={e:'happy',m:'smile',by:.3},YELL={e:'wide',m:'yell',br:.6,by:.7};
/* SHH : index devant les lèvres (bras droit du héros, à gauche de l'image) */
const SHH=[-1.1,.0,-1.74,0,-.84],CALM=[-1.25,.35,-.55];
/* décor ; à appeler après C, pour cacher les arbres et lampadaires trop proches de la caméra */
const Se=(t,x,y,z,o={})=>{SGN=o.sg??0;light('jaca',x,y,z);if(o.f)fill.intensity=o.f;bl.visible=true;const c=cam.position,dx=x-c.x,dz=z-c.z,q=dx*dx+dz*dz;bl.trees.forEach(m=>{const a=m.userData,u=cl(((a.x-c.x)*dx+(a.z-c.z)*dz)/q,0,.95);m.visible=Math.hypot(c.x+dx*u-a.x,c.z+dz*u-a.z)>(o.tr??2.6)});bl.fo.visible=o.fo!==0;bl.flags.visible=o.fl!==0;bl.lamps.visible=o.la!==0;if(o.pet!==0)pet.forEach((m,i)=>{const[a,b,d,w]=m.userData,k=(t*.13*(.6+b*.6)+i*.37)%1;m.visible=true;m.position.set(x+a*4.6+.4*Math.sin(t*w*.5+i),6.5*(1-k),z-3.5+d*6);m.rotation.set(t*w*.6,i,t*w*.4);m.scale.setScalar(1)})};
/* fauteuil + héros assis + chat sur les genoux, d'un bloc */
const rg=(t,o)=>{rig.visible=true;rig.position.set(o.x||0,o.y||0,o.z||0);rig.rotation.order='YXZ';rig.rotation.set(o.rx||0,o.ry||0,o.rz||0);rig.scale.setScalar(1);arm.q.scale.set(1+(o.sq||0)*.12,1-(o.sq||0)*.16,1);arm.roll(o.d??o.z??0);
 if(o.he){rig.add(He.root);P(He,{t,sit:1,kn:1,y:.5-(o.sq||0)*.12,z:.25,...o.he})}else if(He.root.parent===rig){sc.add(He.root);He.root.visible=false}
 if(o.cat!==0){rig.add(mo);mo.pose({t,m:'curl',...(o.cat||{})});const c=o.cat||{};mo.position.set(c.x||0,(c.y??1.24)-(o.sq||0)*.14,c.z??.7);mo.rotation.set(0,c.ry||0,c.rz||0);mo.scale.setScalar(c.s||.98)}else if(mo.parent===rig){sc.add(mo);mo.visible=false}rig.updateMatrixWorld(true)};
const ct=(t,x,y,z,ry,p={})=>{sc.add(mo);mo.pose({t,...p});mo.position.set(x,y,z);mo.rotation.set(p.rx||0,ry,p.rz||0);mo.scale.setScalar(p.s||1)};
const inH=(o,c,i,d=[0,0,0],r=[0,0,0],s=1)=>{const h=hold(c,i);o.visible=true;o.position.set(h.x+d[0],h.y+d[1],h.z+d[2]);o.rotation.set(...r);o.scale.setScalar(s);return o};
const shards=(l,x,y,z,n0,n,w=1.8)=>{if(l>-.01&&l<2)for(let i=n0;i<n0+n;i++){const m=brk[i],[a,b,c,r,k]=m.userData,q=Math.min(l,1.1);m.visible=true;m.position.set(x+a*w*q,Math.max(.08,y+b*.5+k*3*l-4.9*l*l),z+c*w*1.5*q);m.rotation.set(r*q,r*q*.7,r*q*.5)}};
const shh=(l,x,y,z,sz=120)=>lab('SHHH!',x,y,z,cl(l/.18)*(l<.85?1:0),{col:'#ffffff',sz});
/* fanfare : mode 'play' ou 'tip' (sur la pointe des pieds) ; A = [x,z] des quatre */
const band=(t,A,mode,o={})=>{const play=mode==='play';B4.forEach((c,i)=>{const[x,z]=A[i],w=t*(play?11:4.2)+i*.5,pf={e:play?(i%2?'closed':'happy'):'wide',m:play?'o':'flat',by:.4,br:play?0:.4,gx:-Math.sign(x)*.8};
 const AR=[[[-1.0,-.05,-1.15],[-1.0,-.05,-1.15]],[[-.9+(play?.5*Math.sin(w*2):0),.55,-.8],[-.9-(play?.5*Math.sin(w*2):0),.55,-.8]],[[-1.35,-.1,-.5],[-1.2,-.1,-.9]],[[-1.35,play?.35+.35*Math.sin(w*2):.02,-.3],[-1.35,play?.35+.35*Math.sin(w*2):.02,-.3]]][i];
 P(c,{t,x,z,y:play?0:.04+.05*Math.abs(Math.sin(w)),ry:-Math.sign(x)*(o.ry??.12),walk:w,wa:play?1:.9,lean:play?-.05:.2,hop:play?.07*Math.abs(Math.sin(w)):0,L:AR[1],R:AR[0],hx:play?-.1:-.15,f:i<2&&!play||i===1||i===3?pf:{...pf,m:play?'o':'flat'}});c.root.updateMatrixWorld(true);const g=(v)=>c.tor.localToWorld(V(...v)),ry=c.root.rotation.y,pu=(q,v,s=1,rz=0,rx=0)=>{const p=g(v);q.visible=true;q.position.copy(p);q.rotation.order='YXZ';q.rotation.set(rx,ry,rz);q.scale.setScalar(s*(play?1+.05*Math.sin(t*26):1))};
 if(i===0)pu(BN.tuba,[.12,.42,.62],.82);if(i===1)pu(BN.drum,[0,.28,.72],.82);if(i===2){pu(BN.trom,[0,.98,.72],.85);BN.trom.sl.position.z=play?.25+.25*Math.sin(w*2.2):0}if(i===3){const h0=hold(c,0),h1=hold(c,1);[h0,h1].forEach((h,k)=>{const q=BN.cy[k];q.visible=true;q.position.copy(h);q.rotation.set(0,ry,0);q.scale.setScalar(.95)})}})};
const notes=(t,x,y,z)=>{for(let i=0;i<4;i++){const q=(t*1.1+i/4)%1;lab(i%2?'♪':'♫',x+(i-1.5)*1.3+.2*Math.sin(q*8),y+q*1.3,z,Math.sin(q*PI),{col:['#ffe14a','#ff8fc0','#7dd8ff','#b8f08a'][i],sz:105})}};

/* 1 : le fauteuil s'envole du perron ; la caméra est au-dessus et descend en vrille devant lui */
const LD=.46;
shot(1,0,T0(2),(l,u,t)=>{const r=l/LD,a=l<LD,d=l-LD,z=a?lp(1.9,4.9,r):4.9+lp(0,5.2,1-Math.exp(-d*.95))*1.15,y=a?1.35+2.1*l-9.6*l*l*.72:.42*Math.abs(Math.sin(Math.min(d*8.5,PI)))*Math.exp(-d*1.5),e=eo(l/1.05),sq=d>0?dec(d,17,5)*.9:0;
 C([lp(1.9,.55,e),lp(9.2,2.15,e),lp(7.0,z+5.9,e)],[lp(.1,0,e),lp(1.9,1.65,e),lp(z,z+.1,e)],lp(43,39,e),lp(.75,-.03,eo(l/.95))+.04*dec(d,42,7),1);Se(t,0,1.5,z,{f:1.15,sg:-1});
 const fl=Math.exp(-Math.max(0,d-.2)*2.4),w=Math.sin(l*24);rg(t,{z,y:Math.max(0,y),rx:a?lp(-.3,.26,r):.12*dec(d,13,4),rz:.1*Math.sin(l*9)*fl,sq,he:{lg:[-1.5-.45*fl*Math.max(0,w),-1.5-.45*fl*Math.max(0,-w)],hx:lp(-.5,-.05,e),hz:.08*w*fl,L:LP([-1.3+.1*w,.45,-.7],[-2.75+.35*w,-.55,-.1],fl),R:LP([-1.3-.1*w,.45,-.7],[-2.75-.35*w,-.55,-.1],fl),f:{...YELL,mh:lp(.85,1.15,fl),m:l>1.05?talk(l,'yell','teeth'):'yell',mh:.9}},cat:{y:1.3+(a?.14*Math.sin(r*PI):.12*Math.abs(dec(d,9,3))),z:.66}});
 shards(l+.07,-1.25,1.2,1.5,0,13,2.1);shards(l+.02,1.25,1.2,1.6,13,13,2.1);burst(V(-1.2,1.3,1.7),l+.06,{n:20,w:2.3,up:3,s:1.5});burst(V(1.2,1.3,1.7),l+.02,{n:20,k0:20,w:2.3,up:3,s:1.5});
 if(d>0){puff(V(-.8,.1,4.9),d,{r:1.1,s:.24});puff(V(.8,.1,4.9),d,{k0:14,r:1.1,s:.24})}for(let i=0;i<2;i++)if(l>.9)puff(V(i?.7:-.7,0,z-.8),((l*2.2+i/2)%1)*.5,{k0:30+i*6,n:6,r:.3,s:.1,d:.5});
 P(Pa,{t,x:-3.9,z:10,ry:1.2,y:.14,L:UP,R:UP,f:{e:'wide',m:'o'}});P(Pb,{t,x:4.1,z:12,ry:-1.3,y:.14,L:[-2,.2,-1],f:{e:'wide',m:'o'}})});
/* 2 : trois ans, trois coups de patte, trois pansements */
const B2=[.3,.95,1.55].map(x=>T0(2)+x);
shot(2,T0(2),T0(3),(l,u,t)=>{FLS=Math.max(0,1-l/.14);const v=ez(u),n=B2.map(b=>t-b),k=n.reduce((a,d)=>a+(d>-.12&&d<.22?Math.sin(cl((d+.12)/.34)*PI):0),0),j=n.reduce((a,d)=>a+dec(d,24,7),0),c=n.filter(d=>d>0).length;
 C([lp(.5,-.1,v),lp(1.9,1.75,v),lp(10.3,9.7,v)],[lp(.05,0,v),1.2,4],lp(40,37,v),lp(.03,-.03,v)+.03*j,1);Se(t,0,1.3,4,{f:1.15});
 ct(t,-.95,.0,4.0,Q*.72,{m:'sit',s:1.4,paw:cl(k),e:k>.2?'wide':'half',hy:-.35,hx:-.28,gx:.6,ms:k>.3?1:0,arch:k,ts:2.5,tail:.8});
 sc.add(He.root);P(He,{t,x:.92,z:4.0,y:-.22,ry:-Q*.62,sit:1,kn:1,kx:1.1,nb:c,nbk:1,hy:-.9*Math.max(0,j)+.1,hz:.35*j,tz:-.12*Math.abs(j),L:[-1.25,.1,-.3],R:[-1.25,.1,-.3],f:c&&k>.15||Math.abs(j)>.15?{e:'closed',m:'teeth',br:.6}:{e:'happy',m:c>2?'wavy':'smile',br:c*.35}});const h=mid(He);put(fish,h.x-.12,h.y+.08,h.z+.05,-.6,.9);
 const d=n.map(x=>x>0&&x<.24?x:9).reduce((a,b)=>Math.min(a,b));if(d<1){claw.visible=true;claw.position.set(.72,1.72,5.0);claw.rotation.set(0,0,lp(.9,.35,d/.24));const e=Math.sin(cl(d/.24)*PI);claw.scale.set(.85*e+.01,lp(.35,.8,eo(d/.1)),.6*e+.01)}});
/* 3 : elle a choisi ses genoux */
shot(3,T0(3),T0(4),(l,u,t)=>{const v=ez(u),z=14+.25*l;C([lp(-.95,.25,v),lp(3.3,2.6,v),z+lp(4.3,3.7,v)],[lp(0,-.12,v),lp(1.85,1.8,v),z+.3],lp(38,37,v),lp(-.05,.02,v),1);Se(t,0,1.7,z,{f:1.1});
 const p=.5+.5*Math.sin(l*5);rg(t,{z,he:{hx:.24,hz:.08*Math.sin(l*2),L:[-.85-.1*p,.35,-1.0,0,-.1],R:[-.85-.1*(1-p),.35,-1.0,0,-.1],f:{e:l>1.2&&l<2.3?'happy':'open',m:l>1.2?'smile':'wavy',br:1,by:.4,gy:.9,wet:1,bl:.7}}});
 for(let i=0;i<4;i++){const q=(t*.5+i/4)%1;lab('♥',-.9+i*.6+.1*Math.sin(q*7),2.9+q*.7,z+.3,Math.sin(q*PI),{col:'#ff5a8a',sz:70+20*(i%2)})}});
/* 4 : le rendez-vous */
shot(4,T0(4),T0(4.5),(l,u,t)=>{const v=ez(u),z=16;C([lp(1.2,.7,v),lp(2.2,2.4,v),z+lp(5.6,5.1,v)],[.1,1.75,z+.2],lp(38,37,v),lp(.05,0,v),1);Se(t,0,1.7,z,{f:1.1});const k=bk((l-.15)/.3);
 rg(t,{z,he:{hy:.25*k,L:LP([-.9,.3,-.9],[-1.0,.75,-.75],k),R:[-.85,.35,-1.0],f:{e:'wide',m:talk(l,'teeth','open'),br:.8,by:.7,gx:.6}}});inH(bouq,He,1,[.1,.12,.12],[.1,0,-.3+.05*Math.sin(l*12)],1.0*cl(k*1.2+.01))});
/* 4.5 : alors j'ai pris le fauteuil ; plan large, il pagaie au balai */
shot(4.5,T0(4.5),T0(5),(l,u,t)=>{const v=ez(u),z=18+2.6*l+.25*Math.sin(l*6),w=l*6;C([lp(-1.9,1.5,v),lp(4.6,3.0,v),lp(29,34,v)],[lp(.1,0,v),lp(2.0,1.9,v),z-.5],lp(42,41,v),lp(-.05,.03,v),1);Se(t,0,1.5,z,{f:1.1,sg:-1});
 const s=Math.sin(w),c=Math.cos(w);rg(t,{z,rz:.03*s,ry:.06*s,he:{tw:.15*s,L:[-1.15-.25*s,.05,-.55],R:[-1.0-.3*s,.3,-.35+.2*c],f:{e:'open',m:'teeth',br:-.7,by:.2}}});const h=hold(He,0);broom.visible=true;broom.position.set(h.x-.12,h.y+.35,h.z);broom.rotation.set(-.55*s,0,-.28);broom.scale.setScalar(1);put(bouq,.98,1.35,z+.55,0,.9);bouq.rotation.z=-.25;
 P(Pa,{t,x:-3.6,z:22.5,y:.14,ry:.9,hx:-.05,L:[-.2,.1,-.3],R:[-2.0,.1,-1.0],f:{e:'wide',m:'o',by:.6}});P(Pb,{t,x:3.5,z:25.5,y:.14,ry:-1,R:[-.3,.1,-.3],L:[-1.5,.1,-.3],f:{e:'wide',m:'open',by:.6}});Pb.ptr.visible=true;puff(V(-1.2,0,z-.4),((l*.95)%1)*.6,{n:8,r:.35,s:.1,d:.5})});
/* 5 : le chien */
const H5=wt(5,'shushed')+.05;
shot(5,T0(5),T0(6),(l,u,t)=>{const v=ez(u),d=t-H5,z=28,on=d>.12;C([lp(.5,-.3,v),lp(2.3,2.1,v),z+lp(8.2,7.3,v)],[lp(-.15,-.1,v),lp(1.55,1.5,v),z+.3],lp(40,38,v),lp(-.04,.02,v)+(on?0:.008*Math.sin(t*40)),1);Se(t,0,1.5,z,{f:1.1});
 const k=ez((d+.15)/.2),b=on?0:Math.max(0,Math.sin(t*19));rg(t,{x:.85,z,ry:-.22,he:{hy:-.42*k,hx:-.04*k,R:[-.9,.3,-1.0],L:LP([-1.0,.5,-.9],SHH,k),f:on?{e:'wide',m:'o',br:-.5,gx:-.8}:{e:'wide',m:'teeth',br:.9,by:.6,gx:-.8}},cat:{z:on?undefined:.1}});if(k>.4)He.ptr.visible=true;
 dog.pose({t,x:-1.45,z:z+1.0,y:on?0:.16*b,ry:.42,s:1.15,sit:ez((d-.15)/.3),m:on?0:b,e:on?'sad':'closed',ear:on?0:b*.5,gx:.6,hx:on?.1:-.25*b,wag:on?.15:.9,tg:0});if(!on)lab('WOOF!',-1.7,2.6,z+1.2,cl(.3+b),{col:'#ffe14a',sz:110});shh(d-.02,-.35,3.25,z+.6)});
/* 6 : la fanfare */
const H6=wt(6,'band')+.18,AB=[[-1.95,-.4],[1.95,-.3],[-2.95,-2.4],[2.95,-2.3]];
shot(6,T0(6),T0(6.5),(l,u,t)=>{const v=ez(u),d=t-H6,on=d>.1,z=40+.5*l,k=ez((d+.16)/.2);C([lp(-1.0,.7,v),lp(2.6,3.1,v),z+lp(9.0,10.6,v)],[0,lp(1.75,1.7,v),z-.2],lp(41,40,v),lp(.05,-.03,v)+(on?0:.012*Math.sin(t*36)),1);Se(t,0,1.5,z,{f:1.1});
 const s=d<.55?-1:Math.sin((d-.55)*3.2);rg(t,{z:z+1.5,rz:on?0:.02*Math.sin(t*34),he:{hy:on?.55*s:.3*Math.sin(t*9),tw:on?.18*s:0,R:LP([-1.9,-.2,-1.9],[-.9,.3,-1.0],k),L:LP([-1.9,-.2,-1.9],SHH,k),f:on?{e:'wide',m:'o',br:-.6,gx:s}:{e:'closed',m:'teeth',br:.8}},cat:{z:on?undefined:.1}});if(k>.4)He.ptr.visible=true;
 band(t,AB.map(([x,q])=>[x,z+q]),on?'tip':'play');if(!on)notes(t,0,3.1,z);if(on)dog.pose({t,x:-1.5,z:z+2.7,ry:.15,s:.85,run:t*4,e:'wide',m:0,hx:.1,wag:.1,gx:.5});shh(d-.02,0,3.55,z+1.6,130)});
/* 6.5 : le marteau-piqueur */
const H7=wt(6.5,'jackhammer')+.35;
shot(6.5,T0(6.5),T0(7),(l,u,t)=>{const v=ez(u),d=t-H7,on=d>.08,z=54,k=ez((d+.16)/.2),j=on?0:1,sh=Math.sin(t*95)*.03*j;C([lp(.9,-.5,v),lp(2.3,2.5,v),z+lp(7.8,8.6,v)],[lp(-.1,0,v),lp(1.6,1.6,v),z],lp(40,39,v),lp(-.04,.02,v)+.014*Math.sin(t*70)*j,1);Se(t,0,1.5,z,{f:1.1});
 rg(t,{x:1.15,z:z+.3,ry:-.35,y:.03*Math.abs(Math.sin(t*60))*j,he:{hy:-.55*k,R:[-.9,.3,-1.0],L:LP([-1.0,.4,-1.0],SHH,k),f:on?{e:'wide',m:'o',br:-.7,gx:-.8}:{e:'wide',m:'wavy',br:.9,gx:-.8}},cat:{z:on?undefined:.08}});if(k>.4)He.ptr.visible=true;
 const sl=on?ez((d-.55)/.3)*Math.sin((d-.55)*7):0,y=on?.06+.06*Math.max(0,sl):.06*Math.abs(Math.sin(t*48));put(jack,-1.3+sh,y,z+1.25,.35);P(Wo,{t,x:-1.38+sh*1.6,y:y*.8,z:z+.42,ry:.35,lean:.16,L:[-.95,.02,-.42],R:[-.95,.02,-.42],hx:on?-.05:.1,hy:on?.35:0,hz:on?0:sh*2,f:on?{e:'wide',m:d>.5?'wavy':'o',gx:.8,by:.6}:{e:'closed',m:'teeth',br:-.8}});cones.visible=true;cones.position.set(-1.3,0,z+1.1);
 if(!on){for(let i=0;i<2;i++)puff(V(-1.3,0,z+1.3),((t*2.6+i/2)%1)*.5,{k0:i*12,n:10,r:.7,s:.16,d:.5});lab('BRRRT!',-1.25,3.0,z+.9,.8+.2*Math.sin(t*40),{col:'#ffb03a',sz:120})}shh(d-.02,.1,3.3,z+.8,130);
 band(t,[[-.5,z-3.2],[2.7,z-2.6],[-2.3,z-4.2],[.9,z-4.6]],'tip',{ry:0});dog.pose({t,x:-2.5,z:z-1.7,ry:.3,s:.8,run:t*4,e:'wide',wag:.1,gx:.6})});
/* 7 : moi ou le chat */
const ME=wt(7,'me'),CT=wt(7,'cat'),HX=-.95,DX=1.35;
const his=(t,o={})=>rg(t,{x:HX,z:PZ,ry:.32,...o});
const HIP=[.35,.75,-1.5,0,-.5];
const tip4=(t,z=PZ-5)=>{band(t,[[-2.6,z],[2.9,z+.3],[-.9,z-1],[1.0,z-1.3]],'tip',{ry:0})};
shot(7,T0(7),T0(8),(l,u,t)=>{const v=ez(u),a=ez((t-ME+.12)/.18),b=ez((t-CT+.15)/.18);C([lp(-.6,.4,v),lp(2.5,2.3,v),PZ+lp(9.2,8.0,v)],[.15,1.65,PZ],lp(39,37,v),lp(.03,-.02,v),1);Se(t,0,1.6,PZ,{f:1.15});
 his(t,{he:{hy:.35,L:[-.9,.3,-1.0],R:[-.9,.3,-1.0],f:{e:'wide',m:b>.5?'wavy':'teeth',br:.9,by:.4,gx:.8}}});
 P(Da,{t,x:DX,z:PZ+.2,y:0,ry:-.5,hz:.05*Math.sin(l*9),lean:.06*b,R:LP(LP(HIP,[-.95,.0,-1.7,0,-.55],a),[-1.2,-.25,-.2],b),L:HIP,f:{e:'open',m:talk(l,'open','flat'),br:-.9,gx:-.5}});tip4(t);P(Pa,{t,x:6,z:PZ-3,ry:-.4,f:{e:'wide',m:'o'}})});
/* 8 : je choisis le chat */
const K8=wt(8,'cat');
shot(8,T0(8),T0(9),(l,u,t)=>{const v=ez(u),k=ez((t-K8+.25)/.35),o=ez((t-K8-.5)/.25);C([lp(-.2,.1,v),lp(2.7,2.5,v),PZ+lp(7.2,6.6,v)],[lp(-.1,.1,v),lp(1.7,1.65,v),PZ+.2],lp(38,37,v),lp(-.03,.02,v),1);Se(t,-.5,1.6,PZ,{f:1.15});
 his(t,{he:{hx:.2*k,hy:lp(.35,-.1,k)+.1*o,hz:.1*o,L:LP([-1.5,.5,-.8],[-1.15,-.05,-.55],k),R:[-.85,.35,-1.0],f:k>.5?{e:'closed',m:'smile',br:.4,bl:.7}:{e:'open',m:'flat',gx:.8,br:.7}}});const h=hold(He,1);inH(bouq,He,1,[0,.14,.1],[lp(.1,.9,k),.3,-.25],.95);
 P(Da,{t,x:DX-.05,z:PZ-.5,y:0,ry:-.5,lean:-.1*o,L:LP(HIP,[-.5,1.0,-.4],o),R:LP(HIP,[-.5,1.0,-.4],o),f:o>.3?{e:'wide',m:'yell',mh:.9,br:-.3,by:.8}:{e:'half',m:'flat',br:-.8,gx:-.6}});tip4(t)});
/* 9 : elle s'en va, et montre le nom ; il se penche, on lit */
const K9=wt(9,'thats')-.05;
shot(9,T0(9),K9,(l,u,t)=>{const v=ez(u);C([lp(-.5,-.1,v),lp(2.3,2.4,v),PZ+lp(8.6,7.8,v)],[lp(.2,.1,v),1.7,PZ],lp(39,37,v),lp(.02,-.02,v),1);Se(t,0,1.6,PZ,{f:1.15});const k=ez((l-.1)/.3);
 his(t,{he:{hy:.35,L:[-.9,.3,-1.0],R:[-.9,.3,-1.0],f:{e:'open',m:'smile',gx:.8,br:.5}}});put(bouq,HX+.5,1.52,PZ+1.15,0,.8);bouq.rotation.z=-1.2;P(Da,{t,x:DX+.2,z:PZ+.1,y:0,ry:lp(.5,-.75,k),walk:l<.2?l*16:null,R:LP([-.2,.1,-.3],[-1.75,-.05,-.1],k),L:HIP,f:{e:'half',m:talk(l,'open','flat'),br:-.4,gx:-.5}});Da.pr.visible=true;tip4(t)});
shot(9.5,K9,T0(10.5),(l,u,t)=>{const v=ez(cl(l/1.1)),k=ez((l-.12)/.32),q=ez((t-T0(10))/.3),w=ez(l/(T0(10.5)-K9));C([lp(.15,-.05,v),lp(2.75,2.62,v),PZ+lp(5.6,lp(4.8,4.6,w),v)],[lp(0,-.16,v),lp(1.95,2.12,v),PZ],lp(37,36,v),lp(-.03,.01,v),1);Se(t,0,2,PZ,{f:1.2,la:1});
 rg(t,{x:0,z:PZ,he:{tz:.66*k,x:-.26*k,hz:-.3*k,hy:lp(.5,lp(.95,.1,q),k),hx:lp(-.25*k,.05,q),L:[-.85,.3,-1.0],R:[-.85,.3,-1.0],f:q>.5?{e:'wide',m:'flat',br:1,by:.3}:{e:'wide',m:l<.5?'smile':'o',br:.5,by:.6,gx:.9,gy:-.6}}});put(bouq,.62,1.45,PZ+.95,0,.6);bouq.rotation.z=-1.3;P(Da,{t,x:2.4,z:PZ-4+(-2*l),ry:PI-.3,walk:l*9});});
/* 10.5 : elle avait choisi son fauteuil */
shot(10.5,T0(10.5),T0(11),(l,u,t)=>{const v=ez(u);C([lp(.9,1.5,v),lp(2.5,3.0,v),PZ+lp(5.6,8.4,v)],[lp(0,.1,v),lp(1.75,1.7,v),PZ],lp(37,40,v),lp(.02,-.02,v),1);Se(t,0,1.6,PZ,{f:1.15});const k=ez((t-wt(10.5,'she')+.1)/.35);
 rg(t,{x:0,z:PZ,he:{tz:.34,x:-.1,hz:-.05,hx:lp(.3,-.12,k),hy:lp(0,.75,k),L:[-.6,.25,-.6],R:[-.6,.25,-.6],f:{e:k>.5?'open':'half',m:'sad',br:1,gy:k>.5?-.3:.8,gx:.4*k,wet:1}},cat:{hz:.15*Math.sin(l*3)}});put(bouq,1.5,.12,PZ+1.1,.4,.8);bouq.rotation.z=-1.4;P(Da,{t,x:2.6,z:PZ-9-1.5*l,ry:PI-.2,walk:l*9})});
/* 11 : il se lève ; elle n'ouvre même pas un œil */
const K11=wt(11,'up')-.12,E11=wt(11,'even');
shot(11,T0(11),T0(12),(l,u,t)=>{const v=ez(u),d=t-K11,k=ez(d/.3),q=ez((t-E11)/.35),wv=q*Math.sin(t*13);C([lp(.5,-.2,v),lp(2.4,2.5,v),PZ+lp(8.0,6.9,v)],[lp(.1,0,v),lp(1.6,1.5,v),PZ+.1],lp(39,37,v),lp(-.02,.02,v),1);Se(t,0,1.5,PZ,{f:1.15});
 rg(t,{x:.95,z:PZ,ry:-.15,he:0,cat:{y:lp(1.25,.86,bk(d/.3)),z:.22,s:1.08}});put(bouq,2.3,.12,PZ+1.1,.4,.8);bouq.rotation.z=-1.4;
 sc.add(He.root);P(He,{t,x:lp(-.1,-1.0,k),z:PZ+lp(.7,.95,k),y:.35*Math.sin(k*PI),ry:lp(0,.85,q),lean:.34*q,hx:.1*q,L:LP([-.3,.3,-.5],[-1.35,-.1+.35*wv,-.35],q),R:LP([-.3,.3,-.5],[.2,.2,-.6],q),f:{e:q>.5?'wide':'half',m:q>.5?'flat':'sad',br:1,gy:.5,gx:.5*q}})});
/* 12 : il rentre seul ; puis un petit miaou */
const MW=wt(12.5,'meow')-.12;
shot(12,T0(12),T0(13),(l,u,t)=>{const v=ez(u),d=t-MW,s=Math.min(l,MW-T0(12)),hz=PZ-6-1.1*s;/* il rentre vers la rue, caméra devant lui */
 C([lp(-.9,-.2,v),lp(2.0,2.3,v),hz-lp(6.6,7.6,v)],[lp(.1,.25,v),lp(1.55,1.45,v),hz],lp(39,37,v),lp(.03,-.02,v),1);Se(t,0,1.5,hz,{f:1.25});const k=ez((d-.28)/.3);
 sc.add(He.root);P(He,{t,x:.55,z:hz,y:0,ry:PI+k*2.5,walk:d<0?l*5.2:null,wa:.75,lean:d<0?.16:0,hx:d<0?.38:-.08,L:d<0?[.05,.05,-.1]:[-.3,.3,-.4],R:d<0?[.05,.05,-.1]:[-.3,.3,-.4],f:d<0?{e:'half',m:'sad',br:1,gy:.7}:{e:'wide',m:'o',by:.9}});
 rg(t,{x:-.9,z:PZ,ry:-.1,he:0,cat:d<-.15?{y:.86,z:.22}:0});if(d>=-.15)ct(t,-.85,.0,hz+2.9,PI,{m:'sit',s:1.3,ms:d>0&&d<.45?1:0,e:'open',hx:-.1,ts:1.6});});
/* 13 : elle regarde le fauteuil, elle le regarde, lui */
const E13=TM.lines[TM.lines.length-1].end,ZF=PZ-8,DUR=TM.dur;
const fin=(t,a)=>{rg(t,{x:-1.55,z:ZF-.8,ry:.45,he:0,cat:0});sc.add(He.root);P(He,{t,x:1.42,z:ZF-.3,y:-.42,ry:-.45,hx:-.02,L:LP([-.5,.35,-.5],[-1.0,1.05,-.25],a),R:LP([-.9+.3*Math.abs(Math.sin(t*9)),.0,-.5],[-1.0,1.05,-.25],a),f:{e:'wide',m:a>.5?'teeth':'wavy',br:1,by:.8,gx:-.7,gy:.2,wet:1}})};
shot(13,T0(13),E13+.05,(l,u,t)=>{const v=ez(u),D=E13-T0(13),a=ez((l-.2)/.25)-ez((l-D*.5)/.3),b=ez((l-D*.5-.1)/.3);C([lp(0,.0,v),lp(1.5,1.75,v),ZF+lp(6.6,8.2,v)],[0,lp(1.05,1.35,v),ZF],lp(37,40,v),0,1);Se(t,0,1.3,ZF,{f:1.2,fo:0});fin(t,0);
 ct(t,0,0,ZF+1.5,0,{m:'sit',s:1.3,hy:-.85*a+.85*b,gx:-.4*a+.4*b,e:'open',hx:-.12,ts:2.2})});
/* 14 : elle se prépare, elle saute. Coupé */
shot(14,E13+.05,DUR+.1,(l,u,t)=>{const D=DUR-E13-.05,J=D-.62,d=l-J,v=ez(cl(l/J)),c=ez(l/.3),f=cl(d/.62);C([0,lp(1.5,1.15,v),ZF+lp(8.2,7.9,v)],[0,lp(1.3,1.45,v)+.3*ez(f),ZF],lp(40,38,v),0,1);Se(t,0,1.3,ZF,{f:1.25,fo:0});fin(t,ez((l-.35)/.3));
 const g=l<J?Math.sin(t*lp(10,30,l/J))*.16*c:0,sd=l<J?Math.sin(l*4.4):0;if(d<0)ct(t,0,0,ZF+1.5,0,{m:'stand',cr:c,s:1.3,wig:g,e:'wide',gx:.5*sd,hy:.45*sd,tail:-.5,ts:3});else ct(t,0,1.7*Math.sin(f*PI*.52),ZF+1.5-.9*f,0,{m:'stand',s:1.3,rx:-.45+.3*f,e:'wide',lg:[-1.7,1.3],len:.22,tail:-.8,ts:1});
 if(d>0)puff(V(0,0,ZF+1.5),d,{r:.7,s:.14,d:.5})});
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
