import * as T from 'three';import * as L from './lib.js';import * as S from './camp.js';
const {B,G:Gp,mk,cl,lp,ez,eo,bk,sg,tex,sign,makeChar,MAT,rr,R,pick,seed,F}=L;
await document.fonts.load('40px LG');await document.fonts.ready;
const TM=await(await fetch('timing.json')).json();const W=1080,H=1920;
const ren=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});ren.setPixelRatio(new URLSearchParams(location.search).get('hq')?1.5:1);ren.setSize(W,H,false);ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.toneMapping=T.NeutralToneMapping;ren.setClearColor(0,0);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(40,W/H,.3,4500);
const hemi=new T.HemisphereLight(),sun=new T.DirectionalLight(),fill=new T.DirectionalLight(),pt=new T.PointLight(0xffc070,0,14,1.6),pt2=new T.PointLight(0x9fd0ff,0,7,1.6);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-15,right:15,top:17,bottom:-15,near:1,far:90});sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;sun.shadow.radius=5;sc.add(hemi,sun,sun.target,fill,fill.target,pt,pt2);
const grad=(a,b,c)=>tex(8,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(.45,b);g.addColorStop(.75,c);x.fillStyle=g;x.fillRect(0,0,w,h)});
const PR={
 camp:{bg:grad('#2f8fe6','#7cc8f8','#e6f6ff'),fog:'#c4e4fa',sun:'#fff0d2',si:2.9,sp:[-5,12,12],hs:'#eef6ff',hg:'#d2dca4',hi:1.8,a:.15,l:.5,f:.75,ex:1},
 gym:{bg:grad('#2f8fe6','#8fd0f8','#eaf7ff'),fog:'#cfe8f8',sun:'#fff0d4',si:2.5,sp:[-5,10,12],hs:'#fbfaff',hg:'#f3cfb0',hi:1.85,a:.15,l:.55,f:.6,ex:1},
 ward:{bg:grad('#2f8fe6','#8fd0f8','#fff0d8'),fog:'#d8ecf8',sun:'#fff0dc',si:2.3,sp:[-4,9,12],hs:'#fffaff',hg:'#f6d4c0',hi:1.85,a:.2,l:.6,f:.55,ex:1},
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
function light(n,tx,ty,tz){const p=PR[n];sc.background=p.bg;sc.fog.color.set(p.fog);sun.color.set(p.sun);sun.intensity=p.si;sun.target.position.set(tx,ty,tz);{const day=['morn','noon','gold','day','hall','eve','snow','party','bedn','fall','glow','lift','nite','cafe','park','canal','hill','desk','mesa','jaca','camp','gym','ward'].includes(n),sx=SGN?SGN*Math.abs(p.sp[0]):day?(tx>1?-1:tx<-1?1:-1)*Math.abs(p.sp[0]):p.sp[0],back=cam.position.z<tz?-1:1;sun.position.set(tx+sx*1.8,ty+p.sp[1]*1.8,tz+p.sp[2]*1.8*(day?back:1))};hemi.color.set(p.hs);hemi.groundColor.set(p.hg);hemi.intensity=p.hi;MAT.a.emissiveIntensity=p.a;MAT.l.emissiveIntensity=p.l;fill.intensity=p.f;fill.position.copy(cam.position);fill.target.position.set(tx,ty,tz);ren.toneMappingExposure=p.ex*1.1;night=p.a>1;pt.intensity=0;pt2.intensity=0}
let night=false,SGN=0;sc.fog=new T.Fog(0xffffff,70,420);

/* sets */
const add=o=>{sc.add(o);return o};
const camp=add(S.makeCamp()),tent=add(S.makeTent()),bbench=add(S.makeBabyBench()),canoe=add(S.makeCanoe()),bush=add(S.makeBush()),cooler=add(S.makeCooler()),barrel=add(S.makeBarrel()),lid=add(S.makeLid()),wash=add(S.makeWash()),frame0=add(S.makeFrame()),popsi=add(S.makePop()),torch=add(S.makeTorch()),pillow=add(S.makePillow()),pillow2=add(S.makePillow());
/* actors */
const fingers=(c,i)=>{const e=c.arms[i].e;for(let k=0;k<4;k++)mk(e,.062,.14,.13,c.o.skin,-.105+k*.07,-.5,0,.028);mk(e,.08,.17,.12,c.o.skin,(i?-1:1)*.19,-.4,0,.03).rotation.z=(i?1:-1)*-.6};
const per=o=>{const c=makeChar(o);for(const l of c.legs)mk(l,.475,.05,.605,'#ffffff',0,-.7,.05,.02);for(const i of[0,1])fingers(c,i);c.kn=c.legs.map(l=>{const g=Gp(l,0,-.42,.02);mk(g,.43,.6,.44,o.pants,0,-.3,0,.06);mk(g,.45,.17,.58,o.shoe,0,-.62,.05,.06);g.visible=false;return g});c.ptr=mk(c.arms[1].e,.075,.26,.11,c.o.skin,-.03,-.6,.02,.03);c.pr=mk(c.arms[0].e,.08,.27,.12,c.o.skin,.105,-.6,.02,.03);c.ptr.visible=c.pr.visible=false;return c};
/* He : petit frère ; Si : grande soeur ; Gi : toute petite fille ; Gr : Greg, le buisson ; Fz : enfant gelé ; K : 9 enfants du camp */
const He=per({skin:'#f0bd92',hair:'cap',hat:'#ff4a3d',hc:'#7a4424',brow:'#7a4424',fr:1,shirt:'#ffd23a',stripe:'#ffffff',sleeve:'#ffd23a',pants:'#2f8fe6',shoe:'#ff4a3d'});mk(He.head,.3,.24,.04,'#ffffff',0,.92,.45,.05);
const Si=per({skin:'#f0bd92',hair:'tails',tie:'#ffd23a',hc:'#7a4424',brow:'#7a4424',shirt:'#9a4ff0',sleeve:'#f0bd92',pants:'#ff6ab0',shoe:'#ffffff',scarf:'#ffd23a'});
const Gi=per({skin:'#8a5232',hair:'bun',hc:'#1f1414',brow:'#1f1414',shirt:'#ffffff',overall:'#ff7ab8',pants:'#ff7ab8',shoe:'#ffd23a'});
const Gr=per({skin:'#ffd0aa',hair:'short',hc:'#2f9a52',brow:'#4a2f1c',shirt:'#3fae58',pants:'#2f7a46',shoe:'#8a5433',glasses:1});[[0,1.12,0,.4],[-.36,1.0,.1,.33],[.36,1.02,.08,.34],[0,.98,-.34,.4],[-.5,.6,-.2,.28],[.5,.62,-.2,.28],[.1,1.38,-.05,.26]].forEach(([x,y,z,r],i)=>{const m=new T.Mesh(new T.IcosahedronGeometry(r,1),new T.MeshStandardMaterial({color:['#3fae58','#57c265','#2f9a52'][i%3],roughness:.9,flatShading:true}));m.position.set(x,y,z);m.castShadow=true;Gr.head.add(m)});mk(Gr.head,.13,.13,.13,'#ff6a8a',.3,1.3,.2,.05);
const Fz=per({skin:'#9fd4f5',hair:'messy',hc:'#f2fbff',brow:'#5f8fc8',shirt:'#ff8a3a',pants:'#3f5fe0',shoe:'#ffffff',scarf:'#ff5a8a'});for(let i=0;i<5;i++){const m=new T.Mesh(new T.ConeGeometry(.05,.24-.04*(i%2),8),new T.MeshStandardMaterial({color:'#e8faff',roughness:.1}));m.rotation.x=Math.PI;m.position.set(-.3+i*.15,.66,.43);Fz.head.add(m)}
const KO=[['#8a5232','afro','#1f1414','#35b5e8'],['#ffd0aa','long','#e0a03a','#ff5a8a'],['#c98a5c','short','#2a1a16','#7ccf5a'],['#ffd8b8','messy','#e0682a','#8d5cf0'],['#9a5f3a','tails','#1f1414','#ffcf3a'],['#ffd0aa','bun','#5a3420','#ff7a3a'],['#e6ac80','spike','#1f1414','#2fb8a8'],['#6f4228','curly','#1a1010','#ff4f5f'],['#ffd8b8','short','#e8b04a','#3f7cf0']],K=KO.map(([sk,h,c,sh],i)=>per({skin:sk,hair:h,hc:c,brow:c,band:'#ffffff',tie:'#ff5a8a',shirt:sh,sleeve:i%2?sk:sh,pants:['#3f6fe0','#26304a','#ff8a2f'][i%3],shoe:'#ffffff',scarf:'#ff3f4a',glasses:i===3?1:0}));
const bon=S.makeBonnet();He.head.add(bon);
const Ac=[He,Si,Gi,Gr,Fz,...K];Ac.forEach(c=>sc.add(c.root));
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
let CNT=null,STP=null;let LABS=[];const lab=(txt,x,y,z,p,o={})=>{if(p>0)LABS.push({txt,v:new T.Vector3(x,y,z),p,...o})};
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
duM.forEach((m,i)=>{m.color.set(i?'#eaf4d8':'#fffaf0');m.emissive.set('#ffffff');m.emissiveIntensity=.15});
let FLS=0,SPL=null;const CY={};
const talk=(t,a='open',b='o')=>t%.24<.14?a:b;
const dec=(x,w=50,d=8)=>x>0?Math.sin(x*w)*Math.exp(-x*d):0;
const PI=Math.PI,Q=PI/2,DOWN={L:[0,.08,-.15],R:[0,.08,-.15]};
const LP=(a,b,u)=>[0,1,2,3,4].map(i=>lp(a[i]||0,b[i]||0,u));
const P=(c,p)=>{c.pose({...DOWN,...p,f:(p.t||0)<1||p.nbk?p.f||{}:blink(p.t||0,p.f||{})});c.ptr.visible=c.pr.visible=false;c.kn.forEach(k=>{k.visible=!!p.kn;k.rotation.x=1.5+(p.kx||0)});c.legs.forEach((l,i)=>{l.visible=!p.nl;l.children[1].visible=l.children[2].visible=!p.kn;if(p.lg)l.rotation.x=p.lg[i];l.rotation.z=(p.sp||0)*(i?1:-1)});return c};
const WD2=[-2.7,-.8,-.1],UP=[-2.95,-.3,-.05],JOY={e:'happy',m:'open',by:.5},GLAD={e:'happy',m:'smile',by:.3},YELL={e:'wide',m:'yell',br:.6,by:.7},HIPS=[.35,.75,-1.5,0,-.5],HID=[-2.0,-.12,-1.05,0,-.85];
const inH=(o,c,i,d=[0,0,0],r=[0,0,0],s=1)=>{const h=hold(c,i);o.visible=true;o.position.set(h.x+d[0],h.y+d[1],h.z+d[2]);o.rotation.set(...r);o.scale.setScalar(s);return o};
const HS=.82,SS=1.12,GS=.6,KS=.78,[TX,TZ]=S.TREE,[BX,BZ]=S.BENCH,[CX,CZ]=S.CANOE,[UX,UZ]=S.BUSH,[OX,OZ]=S.COOL,[AX,AZ]=S.BAR,[MX,MZ]=S.MIR;
const he=(t,p)=>{bon.visible=!!p.bon;return P(He,{t,s:HS,...p})},si=(t,p)=>P(Si,{t,s:SS,...p}),gi=(t,p)=>P(Gi,{t,s:GS,...p});
/* décor ; à appeler après C */
const Se=(t,x,y,z,o={})=>{SGN=o.sg??0;light('camp',x,y,z);fill.intensity=o.f||1.1;camp.visible=true;camp.anim(t);camp.tree.visible=o.tree!==0;
 const on=(g,[a,b],k)=>{if(o[k]!==0){put(g,a,0,b)}};on(tent,S.TENT,'tent');tent.fl(1.25);tent.q.scale.set(1,1,1);on(bbench,S.BENCH,'bench');on(barrel,S.BAR,'bar');on(cooler,S.COOL,'cool');cooler.lid(0);on(wash,S.MIR,'wash');if(o.can!==0){put(canoe,CX,0,CZ);canoe.set({h:0})}if(o.bush!==0){put(bush,UX,0,UZ);bush.q.scale.set(1,1,1)}};
/* compte à rebours : zéro à Z0 */
const Z0=wt(9,'three')+3;
const cnt=t=>{const r=Z0-t;if(r>-.75&&r<29){const n=Math.max(0,Math.ceil(r-1e-4));CNT={n,f:r>0?n-r:-r,k:cl(r/28)}}};
/* enfants entassés dans la tente : pyramide de têtes ; push 0 à 1 */
const PY=[[-1.32,.58,-.2],[-.44,.66,0],[.44,.6,-.02],[1.32,.56,-.22],[-.86,1.5,-.38],[0,1.58,-.25],[.86,1.48,-.4],[-.34,2.4,-.55],[.4,2.36,-.6]];
const pile=(t,push,mood='mad')=>K.forEach((c,i)=>{const[x,y,z]=PY[i],w=Math.sin(t*9+i*1.7);P(c,{t:t+i,x:x+.03*w,y:y-2.0*KS+.03*w,z:z+.42*push,s:KS,ry:-x*.12,hz:.1*Math.sin(i*2.3)+.05*w,hy:mood==='no'?.35*Math.sin(t*13+i):0,nl:1,L:LP([-2.2,.1,-.5],[-1.75,.05,-.05],push),R:LP([-2.2,.1,-.5],[-1.75,.05,-.05],push),f:mood==='mad'?{e:i%3===1?'wide':'open',m:push>.3?'yell':(i%2?'teeth':'yell'),mh:.75,br:-.8}:mood==='no'?{e:'open',m:i%2?'flat':'o',br:-.5}:{e:'happy',m:'open',by:.5}})});
const stM2=new T.MeshBasicMaterial({color:'#fff6b0',toneMapped:false}),star=[...Array(9)].map(()=>{const m=new T.Mesh(new T.ConeGeometry(.07,.7,4),stM2);sc.add(m);return m});
function stars(l,x,y,z){const q=l/.2;if(q<0||q>1)return;star.forEach((m,i)=>{const a=i/9*6.28;m.visible=true;m.position.set(x+Math.cos(a)*(.4+q*.9),y+Math.sin(a)*(.4+q*.9),z);m.rotation.z=a-Q;m.scale.setScalar(1.2*(1-q)+.01)})}
/* feuilles qui giclent */
const lfM=['#57c265','#3fae58','#8fe06a'].map(c=>new T.MeshStandardMaterial({color:c,roughness:.8,side:T.DoubleSide})),lfs=[...Array(30)].map((_,i)=>{const m=new T.Mesh(new T.CircleGeometry(.11,6),lfM[i%3]);m.scale.set(1,.6,1);m.userData=[rr(-1,1),rr(.5,1.2),rr(-.6,1),rr(4,10)];sc.add(m);return m});
const leaves=(p,l,o={})=>lfs.forEach(m=>{const[a,b,c,r]=m.userData,q=l;if(q<0||q>1.5)return;m.visible=true;const k=1-Math.exp(-q*3);m.position.set(p.x+a*k*(o.w||1.9),Math.max(.06,p.y+b*3.0*q-3.6*q*q),p.z+c*k*1.5);m.rotation.set(r*q,r*q*.7,r)});

/* 1 : il plonge dans la tente, elle est bourrée d'enfants, ils le renvoient dehors ; la caméra tourne autour de lui */
const HT=.16,LA=.84;
shot(1,0,T0(2),(l,u,t)=>{const r=cl((l-HT)/(LA-HT)),d=l-LA,e=ez(cl((l+.1)/1.05)),th=lp(1.32,-.1,e),z=l<HT?lp(2.5,.95,l/HT):lp(.95,4.35,eo(r)*.55+r*.45),y=l<HT?.55:.3+1.75*Math.sin(r*PI)*(1-.1*r),g=Math.max(0,l-1.05);
 const Rr=lp(7.7,8.0,e)-.35*g,tz=lp(1.0,lp(z,3.2,ez(d/.3)),ez(l/.45)),ty=lp(1.5,l<LA?1.35+.35*Math.sin(r*PI):1.55,ez(l/.3));C([Math.sin(th)*Rr,lp(1.7,2.9,e),tz+Math.cos(th)*Rr],[lp(.1,0,e),ty,tz],lp(41,40,e),.1*Math.sin(e*PI)+.05*dec(l-HT,40,8),1);Se(t,0,1.5,2.5,{f:1.15,sg:-1,bench:0,bar:0});
 const k=Math.max(0,dec(l-HT+.02,13,5));tent.q.scale.set(1+.1*k,1+.12*k-.06*Math.max(0,dec(l-HT,26,6)),1+.1*k);pile(t,l<HT?0:Math.exp(-Math.max(0,l-HT-.12)*3.5)*ez((l-HT)/.07),'mad');
 if(l<LA){const sp=ez((l-HT)/.34);he(t,{x:0,y,z,ry:lp(PI,2*PI,sp),rx:l<HT?1.25:lp(1.25,-.75,ez(r/.55)),lg:l<HT?[.25+.4*Math.sin(l*40),.25-.4*Math.sin(l*40)]:[-1.1+.45*Math.sin(l*26),-.8-.45*Math.sin(l*26)],L:l<HT?UP:[-2.3+.5*Math.sin(l*27),-.9,-.1],R:l<HT?UP:[-2.3-.5*Math.sin(l*27),-.9,-.1],f:{...YELL,mh:1.15}})}
 else{const q=ez(d/.2);he(t,{x:0,z:4.35+.18*q,y:-.36*HS*1.0+.18*Math.abs(dec(d,15,6)),ry:.05,rx:lp(-.5,-.08,q),sit:1,kn:1,sp:.16,L:LP([-2.6,-.9,-.1],[-.5,.55,-.3],ez((d-.12)/.25)),R:LP([-2.6,-.9,-.1],[-.5,.55,-.3],ez((d-.12)/.25)),hz:.18*dec(d,15,4),f:{e:'wide',m:d<.3?'yell':'wavy',mh:.9,br:.9,by:.4}})}
 [[pillow,-1.5,2.6,3.0,1],[pillow2,1.7,3.1,2.2,-1],[torch,.9,3.9,3.4,2]].forEach(([o,vx,vy,vz,w])=>{const q=l-HT;if(q<0){o.visible=false;return}const y2=1.2+vy*q-5*q*q,f=Math.max(.14,y2);put(o,vx*Math.min(q,1),f,.6+vz*Math.min(q,1),w*q*3);o.rotation.x=y2>.14?q*9*w:Q*1.0});
 if(l>HT){stars(l-HT,0,1.5,1.5);burst(V(0,1.3,1.1),l-HT,{n:20,w:2.6,up:3,s:1.1})}if(d>0){puff(V(0,.05,4.3),d,{r:1.5,s:.25});leaves(V(0,.2,4.3),d,{w:1.6})}});
/* 2 : sa soeur compte ; le banc des bébés */
shot(2,T0(2),T0(3),(l,u,t)=>{const v=ez((l-.15)/1.3),k=ez((l-.75)/.3);C([lp(8.9,11.3,v),lp(2.1,2.3,v),lp(9.0,8.4,v)],[lp(9.7,11.2,v),lp(1.8,1.7,v),.3],lp(40,38,v),lp(-.05,.03,v),1);Se(t,10.3,1.6,.5,{});
 si(t,{x:TX+.1,z:TZ+1.35,ry:.1,lean:.05,hop:.03*Math.sin(l*9),hz:.05*Math.sin(l*5),L:HID,R:HID,f:{e:'none',m:talk(l,'open','smile')}});
 bbench.duck.position.y=.57+.1*Math.abs(Math.sin(l*8))*k;bbench.q=0;});
/* 3 : souvenir : c'est toujours lui */
shot(3,T0(3),T0(4),(l,u,t)=>{const v=ez(u);C([BX+lp(.5,-.2,v),lp(1.9,1.8,v),BZ+lp(7.4,6.2,v)],[BX,1.5,BZ],lp(38,36,v),lp(.03,-.02,v),1);Se(t,BX,1.4,BZ,{f:1.15});
 he(t,{x:BX+.1,y:.02,z:BZ+.1,sit:1,kn:1,bon:1,ry:0,lean:.05,hx:.12,L:[-.35,.12,-.5],R:[-.35,.12,-.5],f:{e:'half',m:'none',br:1}});He.root.position.y=.1;bbench.duck.position.y=.57+.08*Math.abs(Math.sin(l*9));
 P(K[1],{t,x:BX-1.15,z:BZ-1.1,s:.95,ry:.45,hop:.07*Math.abs(Math.sin(l*12)),L:[-1.45,-.05,-.1],R:[-.9,.1,-1.5],f:JOY});P(K[6],{t:t+1,x:BX+1.2,z:BZ-1.15,s:1,ry:-.45,lean:.15*Math.abs(Math.sin(l*11)),L:[-.8,.05,-1.3],R:[-.8,.05,-1.3],f:JOY})});
/* 4 : le canoë */
const C4=wt(4,'canoe');
shot(4,T0(4),T0(4.5),(l,u,t)=>{cnt(t);const v=ez(u),d=t-C4-.2,k=ez(l/.75),q=ez(d/.3);C([CX+lp(2.6,.6,v),lp(2.5,2.0,v),CZ+lp(9.6,8.3,v)],[CX+lp(1.0,.3,v),lp(1.5,1.2,v),CZ+.3],lp(41,39,v),lp(.04,-.02,v),1);Se(t,CX,1.2,CZ+.5,{});
 canoe.set({h:.06+.26*q+.02*Math.sin(t*30)*q,run:null});he(t,{x:lp(CX+4.2,CX+.95,k),z:CZ+1.35,y:k<1?0:-.28*ez((l-.75)/.2),ry:lp(-1.5,-2.5,ez((l-.55)/.3)),walk:k<1?l*19:null,lean:k<1?.2:.55,lg:k<1?null:[-.9,.5],hy:k<1?.5:1.0,L:k<1?null:[-1.0,.2,-.4],R:k<1?null:[-1.0,.2,-.4],f:{e:'wide',m:k<1?'teeth':'o',by:.5,gx:.5}});if(d>0)puff(V(CX,.05,CZ+.8),d,{r:1.6,s:.16})});
const C45=wt(4.5,'canoe')-.1;
shot(4.5,T0(4.5),T0(5),(l,u,t)=>{cnt(t);const v=ez(u),d=t-C45,k=ez(d/.25),r=Math.max(0,d-.3),x=CX-2.3*r*ez(r/.5)*1.5;C([CX+lp(.5,-.6,v),lp(1.7,2.3,v),CZ+lp(8.6,10.8,v)],[CX+lp(.2,-.35,v),lp(1.25,1.4,v),CZ+.2],lp(39,41,v),lp(-.03,.03,v),1);Se(t,CX-1,1.2,CZ+.5,{});
 canoe.position.x=x;canoe.position.y=.05*Math.abs(Math.sin(r*22));canoe.set({h:lp(.32,1.08,k)+.08*dec(d-.2,20,6),run:r>0?r*22:null,rz:-.05*ez(r/.3)});
 he(t,{x:CX+1.35,z:CZ+1.75,y:-.28,ry:lp(-2.5,-.75,ez((d-.25)/.35)),lean:.1,lg:[-.9,.5],hy:-.35,L:LP([-1.0,.2,-.4],[-1.5,.3,-.1],k),R:LP([-1.0,.2,-.4],[-.5,.5,-.4],k),f:{e:'wide',m:d>.2?(d>1.1?'flat':'yell'):'o',mh:.7,br:.7,by:.5,gx:-.8}});
 if(r>0)for(let i=0;i<2;i++)puff(V(x+2.2,.05,CZ+.3),(r*1+i*.35)%.7,{k0:i*14,r:.8,s:.17})});
/* 5 : il saute dans un buisson */
const J5=wt(5,'bush')-.05;
shot(5,T0(5),T0(5.5),(l,u,t)=>{cnt(t);const v=ez(u),d=t-J5,j=cl((t-J5+.5)/.5),run=cl(l/.45);C([UX+lp(1.6,-.3,v),lp(1.6,2.1,v),UZ+lp(9.2,7.6,v)],[UX+lp(.9,0,ez(l/.7)),lp(1.5,1.25,v),UZ],lp(41,38,v),lp(-.05,.02,v)+.03*dec(d,40,7),1);Se(t,UX,1.3,UZ,{tent:1});
 const sq=Math.max(0,dec(d,14,5));bush.q.scale.set(1.15+.3*sq,1.15-.35*sq,1.15+.2*sq);bush.q.rotation.z=.05*Math.sin(t*30)*ez(d/.1)*Math.exp(-Math.max(0,d)*3);
 if(d<0)he(t,{x:lp(UX+3.6,UX+.15,l<.02?0:ez((run*.5+j*.5))),z:UZ+.3,y:1.5*Math.sin(j*PI*.8)+.1,ry:-1.3,rx:1.35*ez(j),walk:j<=0?l*20:null,lg:j>0?[.3,-.2]:null,L:j>0?UP:null,R:j>0?UP:null,hy:.5,f:YELL});
 else{he(t,{x:UX+.0,z:UZ+.72,y:.1,ry:.1,hx:-.05,hz:.14*dec(d-.1,16,4),nl:1,L:[-2.5,-.55,-.2],R:[-2.5,-.55,-.2],f:d<.35?{e:'closed',m:'teeth',br:.5}:{e:d>.75?'open':'happy',m:d>.75?'smile':'open',gx:.2,by:.3}});He.root.position.y=.0;leaves(V(UX,1.0,UZ+.6),d,{w:2.1})}});
/* 5.5 : ce buisson se lève : c'est Greg */
const greg=(t,h,o={})=>{P(Gr,{t,x:UX,z:UZ-.1,y:lp(-1.25,.12,h),s:1.08,ry:o.ry||0,hy:o.hy||0,hz:o.hz||0,L:o.L||[-1.0,.05,-1.0],R:o.R||[-1.0,.05,-1.0],f:o.g||{e:'half',m:'flat'}});put(bush,UX,lp(0,.35,h),UZ,o.ry||0,1);bush.q.scale.set(1.12,1.05,1.0);bush.q.position.y=-.15*h};
shot(5.5,T0(5.5),T0(5.7),(l,u,t)=>{cnt(t);const v=ez(u),h=ez((l-.12)/.55)+.06*dec(l-.6,20,6);C([UX+lp(-.5,.4,v),lp(1.5,2.2,v),UZ+lp(7.6,8.3,v)],[UX-.15,lp(1.25,1.95,v),UZ+.2],lp(38,39,v),lp(.02,-.03,v),1);Se(t,UX,1.6,UZ,{bush:0});
 greg(t,h,{g:{e:'half',m:'flat'}});he(t,{x:UX-.05-.95*h,z:UZ+lp(.9,.95,h),y:lp(0,.66,h),ry:lp(.1,.45,h),hx:-.12*h,hy:.35*h,lg:[-.3+.35*Math.sin(l*13),-.3-.35*Math.sin(l*13)],L:[-2.5,-.55,-.2],R:[-2.5,-.55,-.2],hop:0,f:{e:'wide',m:h>.5?'wavy':'o',br:.8,by:.6,gy:-.5,gx:.8*h}});He.root.scale.setScalar(.74);leaves(V(UX,1.2,UZ+.6),l-.1,{w:1.8})});
shot(5.7,T0(5.7),T0(5.8),(l,u,t)=>{cnt(t);const v=ez(u),w=Math.sin(l*12),k=ez((l-.55)/.25);C([UX+lp(.5,.1,v),lp(2.5,2.45,v),UZ+lp(7.8,6.9,v)],[UX-.25,lp(2.05,2.1,v),UZ+.3],lp(37,35,v),lp(-.03,.02,v),1);Se(t,UX,1.9,UZ,{bush:0,f:1.2});
 greg(t,1,{ry:-.05,hy:.28,hz:.08,L:LP([-1.0,.05,-1.0],[-2.1,-.75-.2*w,-.35],k),g:{e:l>.9&&l<1.02?'closed':'half',m:k>.5?'smile':'flat',gx:.5}});he(t,{x:UX-.95,z:UZ+.95,y:.62,ry:.5,hy:.35,hx:-.15,lg:[-.2+.2*Math.sin(l*9),-.2-.2*Math.sin(l*9)],L:[-1.5,-.2,-.3],R:[-.2,.25,-.3],f:{e:'wide',m:'flat',br:.6,by:.5,gx:.9,gy:-.5}});He.root.scale.setScalar(.76)});
/* 5.8 : la glacière */
const O5=wt(5.8,'open');
shot(5.8,T0(5.8),T0(5.9),(l,u,t)=>{cnt(t);const v=ez(u),k=ez((l-.0)/.55),d=t-O5-.35,o=bk(cl(d/.35));C([OX+lp(1.8,.5,v),lp(2.3,2.5,v),OZ+lp(9.2,8.2,v)],[OX+lp(.8,.4,v),lp(1.3,1.45,v),OZ],lp(40,38,v),lp(.04,-.02,v),1);Se(t,OX,1.3,OZ,{});
 cooler.lid(d>0?o:0);const a=ez(d/.3);he(t,{x:lp(OX+4.5,OX+1.75,k),z:OZ+.15,ry:lp(-1.5,-1.0,ez((l-.4)/.2)),walk:k<1?l*19:null,hy:.35,lean:k<1?.1:-.1*a,L:k<1?null:LP([-1.1,.0,-.3],[-2.2,-.9,-.1],a),R:k<1?null:LP([-1.1,.0,-.3],[-1.1,-.9,-.2],a),f:d>.25?{e:'wide',m:'o',by:.8,gx:-.2}:{e:'open',m:'smile',br:-.3,gx:.3}});
 if(d>-.02){puff(V(OX,1.1,OZ),Math.max(0,d),{r:1.3,s:.24,d:1});P(Fz,{t,nbk:1,x:OX-.15+.02*Math.sin(t*60),y:lp(-1.3,-.22,ez((d-.1)/.3)),z:OZ-.05,s:.8,nl:1,ry:.1,L:[-.75,.0,-1.5,0,-.5],R:[-.75,.0,-1.5,0,-.5],f:{e:'open',m:'teeth',br:.9}})}});
shot(5.9,T0(5.9),T0(6),(l,u,t)=>{cnt(t);const v=ez(u),s=.028*Math.sin(t*62),k=ez((l-.95)/.35);C([OX+lp(-.5,.1,v),lp(2.3,2.0,v),OZ+lp(7.2,6.4,v)],[OX+.25,lp(1.6,1.55,v),OZ],lp(38,36,v),lp(-.03,.02,v),1);Se(t,OX,1.4,OZ,{f:1.2});cooler.lid(1.02);
 P(Fz,{t,nbk:1,x:OX-.25+s,y:-.16,z:OZ-.02,s:.84,nl:1,ry:.12,hz:s*1.2,hy:.35*k,L:LP([-1.05,-.05,-1.35,0,-.3],[-1.35,-.1,-.35],k),R:[-.75,.0,-1.5,0,-.5],f:{e:l>.7&&l<.8?'closed':'open',m:talk(l*1.7,'teeth','wavy'),br:1,gx:.5*k}});inH(popsi,Fz,1,[0,.02,.06],[.1,0,-.1],1.05);
 he(t,{x:OX+1.5,z:OZ-.15,ry:-.7,hy:.2,hx:.1,L:[-.3,.15,-.4],R:[-.3,.15,-.4],f:{e:k>.5?'half':'wide',m:'flat',br:.5,gx:-.7,gy:.1}});for(let i=0;i<2;i++)puff(V(OX-.2,1.0,OZ+.1),(l*.5+i*.5)%1,{k0:i*12,r:1.5,s:.09,d:1})});

/* 6 : un tonneau vide */
shot(6,T0(6),T0(6.5),(l,u,t)=>{cnt(t);const v=ez(u),k=ez(l/.6),j=cl((l-1.15)/.5),q=ez((l-.6)/.2);C([AX+lp(-2.2,-.3,v),lp(2.2,2.7,v),AZ+lp(9.3,8.0,v)],[AX+lp(-.8,-.2,v),lp(1.4,1.5,v),AZ],lp(41,39,v),lp(-.04,.02,v),1);Se(t,AX,1.3,AZ,{});
 put(lid,AX+1.25,.45,AZ+.5,.3);lid.rotation.z=-1.25;
 const x=lp(AX-4.6,AX-1.35,k),sx=lp(x,AX,ez(j));he(t,{x:sx,z:AZ+lp(.35,0,ez(j)),y:j>0?1.65*Math.sin(j*PI*.84)+lp(0,-.55,j):0,ry:lp(1.5,.55,ez(j)),walk:k<1?l*20:null,lg:j>0?[-1.0,-.6]:null,hx:.3*q*(1-j),hy:-.2,L:k<1?null:LP([-1.1,.1,-.3],WD2,ez((l-.85)/.2)),R:k<1?null:LP([-1.1,.1,-.3],WD2,ez((l-.85)/.2)),f:l>.85?{...JOY,e:'happy'}:{e:'wide',m:'o',by:.7,gx:.5}})});
const inBar=(t,c,s,h,p)=>{const o=P(c,{t,x:AX,z:AZ,y:h-2.0*s,s,nl:1,...p});return o};
shot(6.5,T0(6.5),T0(7),(l,u,t)=>{cnt(t);const v=ez(u),k=ez(l/.35),b=.05*Math.sin(l*7)*(l>.5?1:0),h=lp(2.25,1.62,k)+b;C([AX+lp(.6,-.2,v),lp(2.2,2.1,v),AZ+lp(7.0,5.3,v)],[AX,lp(1.5,1.55,v),AZ],lp(37,35,v),lp(.03,-.02,v),1);Se(t,AX,1.5,AZ,{f:1.15});
 bon.visible=false;inBar(t,He,HS,h,{ry:.0,hy:.35*Math.sin(l*2.6),L:[-2.35,.02,-1.2,0,-.1],R:[-2.35,.02,-1.2,0,-.1],f:{e:l>1.5?'wink':'open',m:'smile',by:.3,gx:.6*Math.sin(l*2.6)}});put(lid,AX,h+.38,AZ-.03,.2,.9);lid.rotation.z=.07*Math.sin(l*5)});
/* 7 : une fille encore plus petite, sans cachette */
const G7=wt(7,'girl');
shot(7,T0(7),T0(8),(l,u,t)=>{cnt(t);const v=ez(u),gx=AX-1.75,f=Math.sin(l*3.4),n=ez((l-1.9)/.3);C([lp(AX-.6,AX-1.0,v),lp(1.9,1.6,v),AZ+lp(8.8,7.7,v)],[AX-.85,lp(1.2,1.1,v),AZ+.5],lp(39,37,v),lp(-.03,.02,v),1);Se(t,AX-1,1.2,AZ+.5,{f:1.15});
 gi(t,{x:gx+.35*f*(1-n),z:AZ+1.3,ry:lp(1.2*Math.cos(l*3.4),.35,n),walk:n<1?l*17:null,wa:.8*(1-n),hy:.2*f,L:LP([-.9,.05,-1.9,0,-.3],[-.75,.0,-1.5,0,-.5],n),R:LP([-.9,.05,-1.9,0,-.3],[-.75,.0,-1.5,0,-.5],n),f:{e:n>.5?'open':'wide',m:n>.5?'sad':'yell',mh:.6,br:1,by:.4,wet:1,gx:n>.5?.7:f}});
 bon.visible=false;const s=ez((l-.5)/.35);inBar(t,He,HS,lp(1.58,1.78,s),{x:AX+.1,ry:-.45*s,L:[-2.35,.02,-1.2,0,-.1],R:[-2.35,.02,-1.2,0,-.1],f:{e:'open',m:n>.5?'sad':'flat',br:.9*s,gx:-.7*s,gy:.5*s}});put(lid,AX+.1,lp(1.96,2.16,s),AZ-.03,.2,.9);lid.rotation.z=-.1*s});
/* 8 : il lui laisse sa place */
const B8=wt(8,'barrel');
shot(8,T0(8),T0(9),(l,u,t)=>{cnt(t);const v=ez(u),d=t-B8,k=ez((d+.1)/.45),sk=ez((l-.05)/.35);C([AX+lp(-.1,-.75,v),lp(2.4,2.1,v),AZ+lp(7.4,6.3,v)],[AX-.5,lp(1.55,1.5,v),AZ+.2],lp(38,36,v),lp(.03,-.02,v),1);Se(t,AX-.5,1.4,AZ,{f:1.15});
 inBar(t,Gi,.66,lp(2.3,lp(1.85,1.74,k),sk),{x:AX+.1,ry:-.35,hx:-.08,L:[-2.35,.02,-1.2,0,-.1],R:[-2.35,.02,-1.2,0,-.1],f:k>.6?{e:'happy',m:'smile',wet:1}:{e:'wide',m:'o',by:.5,wet:1,gx:-.6}});
 const h=lp(2.9,2.16,k);he(t,{x:AX-1.45,z:AZ+.45,ry:.85,hy:-.1-.45*ez((d-.75)/.3),hx:-.05,L:LP([-2.25,-.05,-.25],[-1.75,-.1,-.1],k),R:LP([-2.1,-.3,-.25],[-1.65,-.3,-.1],k),f:d>.75?{e:'wide',m:'wavy',br:.9,by:.6,gx:-.9}:{e:'open',m:'smile',br:.7,gx:.6}});
 put(lid,lp(AX-.55,AX+.08,k),h,AZ+.15*(1-k),.2,.9);lid.rotation.z=lp(.2,-.02,k)});
/* 9 : trois secondes, nulle part où aller */
shot(9,T0(9),Z0-.95,(l,u,t)=>{cnt(t);const v=ez(u),a=l*3.1,th=lp(.5,-.35,u);C([Math.sin(th)*9.2-.3,lp(3.6,2.9,v),4.0+Math.cos(th)*9.2],[-.25,lp(1.5,1.6,v),3.2],lp(42,40,v),lp(.05,-.03,v),1);Se(t,0,1.5,3,{bush:0,can:0,f:1.15});
 pile(t,0,'no');P(Gr,{t,x:-2.9,z:1.4,y:-.3,s:.95,ry:.3,hy:.4*Math.sin(t*10),L:[-1.5,.1,-.2],R:[-1.0,.05,-1.0],f:{e:'half',m:'flat'}});put(bush,-2.9,0,1.5,0,.95);bush.q.position.y=0;bush.q.scale.set(1.05,1,1);put(canoe,3.6,0,1.4,-.25,.72);canoe.set({h:.95+.03*Math.sin(t*20),run:t*8});
 const w=Math.floor(l*2.6)%2?1:-1,s=ez((l*2.6%1)/.35);he(t,{x:.45*w*(2*s-1)*.6,z:4.6,ry:.75*w*(2*s-1),walk:l*20,wa:.7,hop:.05*Math.abs(Math.sin(l*18)),hy:.5*w*(2*s-1),L:[-2.4+.3*Math.sin(l*21),-.6,-.5],R:[-2.4-.3*Math.sin(l*21),-.6,-.5],f:{...YELL,mh:.9,m:l%.5<.3?'yell':'teeth',gx:.8*w}});sweatOn(He,t)});
/* 9.5 : elle va ouvrir les yeux */
shot(9.5,Z0-.95,Z0,(l,u,t)=>{cnt(t);const v=ez(u),k=ez((l-.5)/.4);C([TX+lp(.5,.15,v),lp(2.5,2.35,v),TZ+lp(7.2,5.6,v)],[TX,lp(2.1,2.15,v),TZ+1.2],lp(37,34,v),lp(-.04,.0,v),1);Se(t,TX,2,TZ+1,{f:1.2,bench:0});
 si(t,{x:TX,z:TZ+1.35,lean:.05,L:LP(HID,[-1.75,-.3,-1.5,0,-.3],k),R:LP(HID,[-1.75,-.3,-1.5,0,-.3],k),f:k>.55?{e:'open',m:'smile',br:-.5}:{e:'none',m:'open'}})});
/* 10 : elle regarde partout */
const E10=wt(10,'everywhere');
shot(10,Z0,T0(11),(l,u,t)=>{cnt(t);const v=ez(u),j=ez(l/.3),q=l-.45,s=q<0?0:Math.sin(q*3.6);C([TX+lp(-.3,.35,v),lp(2.5,2.3,v),TZ+lp(9.4,8.3,v)],[TX,lp(1.9,1.85,v),TZ+2],lp(39,38,v),lp(.03,-.02,v),1);Se(t,TX,1.8,TZ+2,{f:1.15});
 si(t,{x:TX,z:TZ+lp(1.35,2.5,j),hop:.25*Math.sin(j*PI),ry:.55*s,hy:.65*s,lean:.1+.06*Math.abs(s),L:l<.5?LP([-1.75,-.3,-1.5,0,-.3],WD2,ez(l/.15)):LP(WD2,HIPS,ez((l-.5)/.2)),R:l<.5?LP([-1.75,-.3,-1.5,0,-.3],WD2,ez(l/.15)):LP(WD2,[-2.35,-.3,-1.25,0,-.25],ez((l-.5)/.2)),f:l<.5?{e:'wide',m:'open',by:.6}:{e:'open',m:l>1.9?'wavy':'flat',br:-.5,gx:.9*Math.sign(s)}})});
/* petit frère collé dans le dos de sa soeur (elle est en x,z, tournée de r) */
const glue=(t,x,z,r,p={})=>{const D=p.D||.78;he(t,{x:x-Math.sin(r)*D,z:z-Math.cos(r)*D,ry:r,...p})};
/* 11 : sauf dans son dos */
shot(11,T0(11),T0(12),(l,u,t)=>{const e=ez((l-.1)/1.5),r=lp(0,-.95,e),th=lp(.0,.78,e),z=TZ+2.5,g=Math.max(0,l-1.6);C([TX+Math.sin(th)*8.2+.3*e,lp(2.2,1.9,e),z+Math.cos(th)*lp(8.0,7.2,e)],[TX+.25*e,lp(1.8,1.5,e),z],lp(38,36,e)-g*.8,lp(-.02,.03,e),1);Se(t,TX,1.5,z,{f:1.15,bench:0});
 const s=Math.sin(l*2.2);si(t,{x:TX,z,ry:r,hy:-.35*Math.sin(l*2.5),L:HIPS,R:[-2.0,-.05,-1.45,0,-.25],f:{e:'open',m:'flat',br:-.5,gx:-.6}});
 glue(t,TX,z,r,{D:.88,hop:.05+.02*Math.sin(l*9),hy:lp(0,1.15,ez((l-1.3)/.3)),hx:-.04,L:[-.45,.12,-1.1],R:[-.45,.12,-1.1],f:{e:'wide',m:l>1.5?'teeth':'flat',br:.6,by:.7,bl:.7,gx:l>1.5?.3:-.1}})});
/* 12 : ils marchent ensemble ; elle se retourne d'un coup, il tourne avec elle */
const SP=wt(12,'sister')+.35;
shot(12,T0(12),T0(13),(l,u,t)=>{const v=ez(u),q=cl((t-SP)/.75),e=ez(q),x=lp(10.6,13.9,cl((l-.0)/3.2)*(1)-.12*Math.sin(q*PI)),r=Q+2*PI*e,go=q>0&&q<1;C([x+lp(.9,-.1,v),lp(1.8,2.2,v),2.6+lp(8.2,9.0,v)],[x+lp(-.25,.35,v),1.55,2.4],lp(38,39,v),lp(.03,-.02,v),1);Se(t,x,1.5,2.4,{f:1.15,bench:0});bbench.visible=false;wash.position.x=MX+.3;
 si(t,{x,z:2.4,ry:r,walk:l*7.5,wa:.75,hy:go?0:.35*Math.sin(l*3)-.3,lean:.06,f:{e:go?'wide':'open',m:go?'o':'flat',br:-.5,gx:-.5}});
 glue(t,x,2.4,r,{D:lp(.95,1.1,Math.sin(q*PI)),walk:go?l*26:l*7.5,wa:go?1:.9,hop:go?.05:.06+.03*Math.sin(l*15),lean:.08,hy:go?0:-.9,L:go?[-2.3,-.5,-.3]:[-1.0,.1,-1.3],R:go?[-2.3,-.5,-.3]:[-1.0,.1,-1.3],f:go?{...YELL,mh:.8}:{e:l>2.5?'happy':'wide',m:l>2.5?'smile':'teeth',br:.5,by:.5,gx:-.4}});if(go)puff(V(x,.05,2.4),q*.75,{r:1.2,s:.16})});
/* 13 : un miroir */
const M13=wt(13,'mirror')+.42;
shot(13,T0(13),M13,(l,u,t)=>{const v=ez(u),k=ez((l-.15)/.25);C([MX+lp(-3.9,-3.3,v),lp(2.3,2.35,v),MZ+lp(8.9,7.7,v)],[MX-.1,lp(1.75,1.8,v),MZ+1.1],lp(39,37,v),lp(.03,-.02,v)+.02*dec(l-.15,36,6),1);Se(t,MX,1.6,MZ+1,{f:1.15});
 const z=MZ+lp(2.0,1.45,ez(l/.4));si(t,{x:MX+.1,z,ry:PI,walk:l<.4?l*12:null,hz:.1,hx:-.03,L:l<.4?null:[-2.35,-.2,-1.35],R:[-.2,.1,-.3],f:{e:'open',m:'smile'}});
 glue(t,MX+.1,z,PI,{D:.98,x:MX-.15,ry:lp(PI,2*PI-.3,k),L:LP([-.5,.1,-.8],[-2.5,-.5,-.5],k),R:LP([-.5,.1,-.8],[-2.5,-.5,-.5],k),hop:.1*Math.sin(cl((l-.15)/.25)*PI),f:{...YELL,mh:.9}})});
/* 13.5 : vu depuis le miroir ; son regard commence à glisser vers lui. Coupé. */
shot(13.5,M13,TM.dur+.1,(l,u,t)=>{const D=TM.dur-M13,k=ez((l-D+.5)/.3),v=ez(l/D),s=Math.sin(l*9);C([MX+.05,lp(2.15,2.1,v),MZ+lp(-4.1,-3.3,v)],[MX-.36,lp(2.0,1.95,v),MZ+1.4],lp(36,33,v),0,1);Se(t,MX,1.7,MZ+1.4,{f:1.25,wash:0,bench:0});
 const fz=1.05,w=1.95;frame0.visible=true;const cx=cam.position,dir=V(MX-.36,lp(2.0,1.95,v),MZ+1.4).sub(cx).normalize(),p=cx.clone().addScaledVector(dir,2.5);frame0.position.copy(p);frame0.quaternion.copy(cam.quaternion);const hh=2*2.5*Math.tan(cam.fov*PI/360);frame0.scale.set(hh*(W/H)/2.62,hh/3.75,1);
 si(t,{nbk:1,x:MX+.22,z:MZ+1.5,ry:PI,hz:-.07+.04*s*(1-k),hx:.02,hy:.3*k,R:[-2.45,-.32,-1.5+.12*s*(1-k),0,-.1],L:[-.2,.1,-.3],f:k>.5?{e:'wide',m:'flat',by:.8,gx:1}:{e:l>.35&&l<.45?'closed':'open',m:'smile',by:.3,gy:-.5}});
 const q=ez((l-.1)/.5);he(t,{nbk:1,x:MX-.84-.16*q,y:.3,z:MZ+2.35,ry:PI-.12,hz:.16*q,L:[-.5,.1,-1],R:[-.5,.1,-1],f:{e:'wide',m:k>.4?'teeth':'wavy',br:1,by:.6,gx:-.5+.3*k,tear:0}});sweatOn(He,t)});
/* frame */
const o=document.getElementById('o'),O=o.getContext('2d'),sm=document.createElement('canvas');sm.width=135;sm.height=240;const sx=sm.getContext('2d');
const vig=O.createRadialGradient(W/2,H*.47,H*.3,W/2,H*.5,H*.66);vig.addColorStop(0,'rgba(20,8,35,0)');vig.addColorStop(1,'rgba(20,8,35,.2)');
let LS=null;const keep=new Set([hemi,sun,sun.target,fill,fill.target,pt,pt2]);
const dtx=(s,x,y,z,f,lw=34)=>{O.save();O.translate(x,y);O.font=`${z}px LG`;O.textAlign='center';O.lineJoin='round';O.lineWidth=lw;O.strokeStyle='#15110d';O.strokeText(s,0,0);O.fillStyle=f;O.fillText(s,0,0);O.restore()};
window.frame=t=>{const s=SH.find(s=>t>=s.a&&t<s.b)||SH[SH.length-1];const l=t-s.a,u=cl(l/(s.b-s.a));sc.children.forEach(c=>{if(!keep.has(c))c.visible=false});LAB=null;CNT=null;LABS=[];STP=null;FLS=0;SPL=null;s.f(l,u,t);if(s!==LS){LS=s;sc.children.forEach(c=>{if(!keep.has(c))c.visible=false});LABS=[];s.f(l,u,t)}
 O.globalCompositeOperation='source-over';O.globalAlpha=1;
 ren.render(sc,cam);O.drawImage(ren.domElement,0,0,W,H);
 // écran partagé : la bande centrale de chaque vue occupe une moitié de l'image
 if(SPL){const e=ren.domElement,q=e.height/4;O.drawImage(e,0,q,e.width,q*2,0,0,W,H/2);SPL();ren.render(sc,cam);O.drawImage(e,0,q,e.width,q*2,0,H/2,W,H/2);O.fillStyle='#ffffff';O.fillRect(0,H/2-9,W,18)}
 sx.filter=night?'brightness(.75) contrast(2) blur(3px)':'brightness(.62) contrast(2) blur(3px)';sx.drawImage(o,0,0,135,240);O.globalCompositeOperation='screen';O.globalAlpha=night?.22:.1;O.imageSmoothingQuality='high';O.drawImage(sm,0,0,W,H);O.globalAlpha=1;O.globalCompositeOperation='source-over';
 O.fillStyle=vig;O.fillRect(0,0,W,H);
 if(FLS>0){O.globalAlpha=FLS*.92;O.fillStyle='#ffffff';O.fillRect(0,0,W,H);O.globalAlpha=1}
 if(LAB&&LAB[1]>0){O.save();const q=bk(LAB[1]);O.translate(W/2,225);O.scale(q,q);O.font='96px LG';const w=O.measureText(LAB[0]).width+110;O.fillStyle='#15110d';O.beginPath();O.roundRect(-w/2-10,-82,w+20,164,44);O.fill();O.fillStyle='#ffffff';O.beginPath();O.roundRect(-w/2,-72,w,144,36);O.fill();O.fillStyle='#f0283c';O.textAlign='center';O.fillText(LAB[0],0,35);O.restore()}
 LABS.forEach(q=>{const v=q.v.clone().project(cam),z=q.sz||120;O.font=`${z}px LG`;const hw=O.measureText(q.txt).width/2+30,x=cl((v.x+1)/2*W,hw,W-hw),y=cl((1-v.y)/2*H,z+110,H-500);O.save();O.translate(x,y);const s=bk(q.p);O.scale(s,s);O.rotate(-.05);dtx(q.txt,0,0,z,q.col||'#7dff5a',z*.28);O.restore()});
 // compte à rebours en temps réel : CNT={n: nombre, f: 0 à 1 dans la seconde, k: part restante}
 if(CNT){const{n,f,k}=CNT,hot=n<=5,q=1+(hot?.3:.1)*Math.exp(-f*9);O.save();O.translate(W/2,250);O.scale(q,q);O.fillStyle='#15110d';O.beginPath();O.arc(0,0,128,0,7);O.fill();O.fillStyle=hot?'#ff3b30':'#ffffff';O.beginPath();O.arc(0,0,116,0,7);O.fill();O.lineWidth=20;O.strokeStyle=hot?'#ffd23a':'#e4e8f2';O.beginPath();O.arc(0,0,101,0,7);O.stroke();O.strokeStyle=hot?'#ffffff':'#ff3f7f';O.beginPath();O.arc(0,0,101,-Math.PI/2,-Math.PI/2+6.283*k);O.stroke();O.font=`${n>9?112:132}px LG`;O.textAlign='center';O.fillStyle=hot?'#ffffff':'#15110d';O.fillText(n,0,n>9?42:49);O.restore()}
 // étape du faux tutoriel : pastille numérotée, puis tampon FAIL
 if(STP){const{n,txt,p,x:X}=STP,q=bk(p);if(q>0){O.save();O.translate(W/2,265);O.scale(q,q);O.font='92px LG';const w=O.measureText(txt).width,h=150,tw=w+230;O.fillStyle='#15110d';O.beginPath();O.roundRect(-tw/2-10,-h/2-10,tw+20,h+20,52);O.fill();O.fillStyle='#ffffff';O.beginPath();O.roundRect(-tw/2,-h/2,tw,h,44);O.fill();O.fillStyle='#ff3f7f';O.beginPath();O.arc(-tw/2+78,0,58,0,7);O.fill();O.fillStyle='#fff';O.textAlign='center';O.fillText(n,-tw/2+78,33);O.fillStyle='#1c2430';O.textAlign='left';O.fillText(txt,-tw/2+165,33);
  if(X>0){const k=1+1.2*(1-eo(X));O.globalAlpha=cl(X*3);O.rotate(-.13);O.scale(k,k);O.font='150px LG';O.textAlign='center';const fw=O.measureText('FAIL').width+70;O.lineWidth=34;O.strokeStyle='#ffffff';O.strokeRect(-fw/2,-95,fw,186);O.lineWidth=15;O.strokeStyle='#e8202f';O.strokeRect(-fw/2,-95,fw,186);O.lineJoin='round';O.lineWidth=30;O.strokeStyle='#fff';O.strokeText('FAIL',0,53);O.fillStyle='#e8202f';O.fillText('FAIL',0,53)}O.restore()}}
 const w=WD.find(w=>t>=w.a&&t<w.b);if(w){const q=.8+.2*bk(sg(t,w.a,w.a+.1));O.save();O.translate(W/2,(CY[s.id]||1600));O.scale(q,q);dtx(w.w.replace(/[.,!?]+$/,''),0,0,104,'#ffff2e',40);O.restore()}
};
window.SH=SH.map(({id,a,b})=>({id,a,b}));window.DUR=TM.dur;frame(.1);window.ready=true;
