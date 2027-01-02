import * as T from 'three';import * as L from './lib.js';import * as S from './theater.js';
const {B,G:Gp,mk,cl,lp,ez,eo,bk,sg,tex,sign,makeChar,MAT,rr,R,pick,seed,F}=L;
await document.fonts.load('40px LG');await document.fonts.ready;
const TM=await(await fetch('timing.json')).json();const W=1080,H=1920;
const ren=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});ren.setPixelRatio(new URLSearchParams(location.search).get('hq')?1.5:1);ren.setSize(W,H,false);ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.toneMapping=T.NeutralToneMapping;ren.setClearColor(0,0);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(40,W/H,.3,4500);
const hemi=new T.HemisphereLight(),sun=new T.DirectionalLight(),fill=new T.DirectionalLight(),pt=new T.PointLight(0xffc070,0,14,1.6),pt2=new T.PointLight(0x9fd0ff,0,7,1.6);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-15,right:15,top:17,bottom:-15,near:1,far:90});sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;sun.shadow.radius=5;sc.add(hemi,sun,sun.target,fill,fill.target,pt,pt2);
const grad=(a,b,c)=>tex(8,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(.45,b);g.addColorStop(.75,c);x.fillStyle=g;x.fillRect(0,0,w,h)});
const PR={
 reh:{bg:grad('#8fd0f8','#bfe6fb','#fff0dc'),fog:'#ffe9cf',sun:'#fff0d2',si:2.35,sp:[-5,11,12],hs:'#fffaf2',hg:'#f0c8a0',hi:1.85,a:.35,l:.9,f:.7,ex:1},
 show:{bg:grad('#2a2468','#4a3a98','#7a4aa8'),fog:'#5a3f8a',sun:'#ffe2b0',si:2.5,sp:[-4,11,12],hs:'#d8c4ff',hg:'#b07aa0',hi:1.3,a:.1,l:2.2,f:.75,ex:1.02},
 isle:{bg:grad('#1f86e6','#6cc4fa','#e8f7ff'),fog:'#cfeafa',sun:'#fff0d2',si:2.7,sp:[-5,12,12],hs:'#f2f7ff',hg:'#f0d8c0',hi:1.6,a:.15,l:.5,f:.65,ex:.98},
 rue:{bg:grad('#2f8fe6','#84ccf8','#fff0dc'),fog:'#dbe8f4',sun:'#fff0d2',si:2.75,sp:[-5,12,12],hs:'#f6f6ff',hg:'#f0cdb0',hi:1.8,a:.15,l:.55,f:.75,ex:1},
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
function light(n,tx,ty,tz){const p=PR[n];sc.background=p.bg;sc.fog.color.set(p.fog);sun.color.set(p.sun);sun.intensity=p.si;sun.target.position.set(tx,ty,tz);{const day=['reh','show','morn','noon','gold','day','hall','eve','snow','party','bedn','fall','glow','lift','nite','cafe','park','canal','hill','desk','mesa','jaca','camp','gym','ward','rue','isle'].includes(n),sx=SGN?SGN*Math.abs(p.sp[0]):day?(tx>1?-1:tx<-1?1:-1)*Math.abs(p.sp[0]):p.sp[0],back=cam.position.z<tz?-1:1;sun.position.set(tx+sx*1.8,ty+p.sp[1]*1.8,tz+p.sp[2]*1.8*(day?back:1))};hemi.color.set(p.hs);hemi.groundColor.set(p.hg);hemi.intensity=p.hi;MAT.a.emissiveIntensity=p.a;MAT.l.emissiveIntensity=p.l;fill.intensity=p.f;fill.position.copy(cam.position);fill.target.position.set(tx,ty,tz);ren.toneMappingExposure=p.ex*1.1;night=p.a>1;pt.intensity=0;pt2.intensity=0}
let night=false,SGN=0;sc.fog=new T.Fog(0xffffff,70,420);

/* sets */
const add=o=>{sc.add(o);return o};
const th=add(S.makeTheater()),mic=add(S.makeMic()),drg=add(S.makeDragon()),jk=add(S.makeJacket()),sword=add(S.makeSword()),spoon=add(S.makeSpoon()),PG=S.makePages(16).map(add),
 cut=add((()=>{const b=new B();b.box(0,0,0,1.4,.9,.7,'#b8a8a0',{r:.1});b.box(.9,0,.05,.8,.55,.6,'#a89890',{r:.1});b.box(-.1,.9,0,.9,.35,.55,'#c8bab0',{r:.1});return b.build()})());
const nw=add((()=>{const b=new B();for(const s of[-1,1])for(let i=0;i<4;i++){b.box(s*7.62,2.7,2.6+i*4.3,.05,3.8,1.86,'#28306e');for(let k=0;k<5;k++)b.box(s*7.58,3+((k*7)%6)*.55,2.1+i*4.3+((k*5)%4)*.3,.04,.08,.08,'#fff6c0',{k:'l'})}return b.build(false)})());
const rack=add((()=>{const g=new T.Group(),b=new B();b.cyl(0,0,0,.45,.5,.08,'#8a5230');b.cyl(0,0,0,.05,.05,2.3,'#a8683a');b.box(0,1.62,0,1.0,.08,.08,'#a8683a',{r:.02});for(let i=0;i<22;i++){const a=i/11*6.28;b.sph(Math.sin(a)*.4,.75+(i%4)*.24,Math.cos(a)*.26,.26,i%5?'#ffffff':'#f1ecff')}for(let i=0;i<9;i++){const a=i/9*6.28;b.sph(Math.cos(a)*.36,2.15+Math.sin(a)*.36,-.05,.22,'#ffffff')}for(const s of[-1,1]){b.box(s*.66,2.1,0,.38,.16,.2,'#4a4048',{r:.06,rz:-s*.5});b.box(s*.62,1.15,0,.26,.62,.3,'#ffffff',{r:.1,rz:s*.35})}g.add(b.build());const q=sign('TOBY?',.95,.42,'#ffe14a','#e0263c',{e:.3});q.position.set(0,1.1,.55);q.rotation.z=-.08;g.add(q);return g})());
/* actors */
const fingers=(c,i,m)=>{const e=c.arms[i].e,q=[];for(let k=0;k<4;k++)q.push(mk(e,.062,.14,.13,c.o.skin,-.105+k*.07,-.5,0,.028));const th=mk(e,.08,.17,.12,c.o.skin,(i?-1:1)*.19,-.4,0,.03);th.rotation.z=(i?1:-1)*-.6;q.push(th);return q};
const per=o=>{const c=makeChar(o);for(const l of c.legs)mk(l,.475,.05,.605,'#ffffff',0,-.7,.05,.02);c.fg=[0,1].map(i=>fingers(c,i));c.kn=c.legs.map(l=>{const g=Gp(l,0,-.42,.02);mk(g,.43,.6,.44,o.pants,0,-.3,0,.06);mk(g,.45,.17,.58,o.shoe,0,-.62,.05,.06);g.visible=false;return g});c.ptr=mk(c.arms[1].e,.075,.26,.11,c.o.skin,-.03,-.6,.02,.03);c.pr=mk(c.arms[0].e,.08,.27,.12,c.o.skin,.105,-.6,.02,.03);c.ptr.visible=c.pr.visible=false;return c};
/* To : chevalier ; Be : la prof, Ms. Bell ; Mo : la vraie maman ; Ki : mouton, arbre, soleil, roi */
const To=per({skin:'#ffd0aa',hair:'short',hc:'#d8622a',brow:'#a8441a',fr:1,shirt:'#c6d0e0',sleeve:'#dfe6f2',pants:'#aab6ca',shoe:'#5f6a82'});To.kt=S.knightOn(To);To.jk=S.jacketOn(To);
const Be=per({skin:'#c98a5c',hair:'bun',hc:'#3a2018',brow:'#3a2018',shirt:'#fff6ea',sleeve:'#ffc22e',pants:'#c98a5c',shoe:'#e8364f',glasses:1});
for(const s of[-1,1])mk(Be.tor,.34,.9,.6,'#ffc22e',s*.33,.42,0,.07);mk(Be.tor,1.0,.5,.2,'#ffc22e',0,.6,-.22,.06);{const sk=Gp(Be.body,0,.05);mk(sk,1.02,.3,.66,'#2fa88a',0,-.08,0,.1);mk(sk,1.12,.34,.74,'#35b896',0,-.3,0,.1);Be.sk=sk;Be.lap0=0;Be.lap=mk(Be.body,1.06,.5,.86,'#35b896',0,.0,.42,.1);mk(Be.tor,.18,.18,.06,'#ff3a3a',-.33,.66,.32,.07);mk(Be.tor,.05,.08,.04,'#4fb04a',-.33,.78,.32,.01);for(const s of[-1,1])mk(Be.head,.13,.16,.1,'#ff5a8a',s*.48,.2,.04,.04);mk(Be.head,.44,.1,.44,'#ff5a8a',0,1.0,-.2,.04)}
const wip=Gp(sc);{const k='#c98a5c';mk(wip,.34,.3,.3,k,0,0,.05,.09);for(let i=0;i<4;i++)mk(wip,.08,.12,.2,k,-.12+i*.08,.06,-.14,.035);mk(wip,.1,.24,.12,k,.05,.2,-.02,.045);mk(wip,.38,.36,.75,'#ffc22e',0,0,.55,.09)}
const Mo=per({skin:'#ffd0aa',hair:'long',hc:'#d8622a',brow:'#a8441a',fr:1,shirt:'#2fc4c8',sleeve:'#2fc4c8',pants:'#26a8ac',shoe:'#ffffff'});mk(Mo.tor,.3,.3,.05,'#ffffff',.22,.52,.27,.02);mk(Mo.tor,.12,.12,.06,'#ff5a7a',.22,.56,.28,.02);mk(Mo.tor,.5,.1,.5,'#ffffff',0,.84,.03,.04);mk(Mo.tor,.12,1.0,.6,'#8a5230',-.2,.4,0,.03).rotation.z=.5;mk(Mo.tor,.34,.5,.5,'#a8683a',.64,.02,.0,.08);
const Ki=[['#ffd8b8','short','#ffffff','#ffffff'],['#8a5232','short','#9a6238','#8a5230'],['#ffd0aa','tails','#ffdb3a','#ff9a2e'],['#c98a5c','short','#8a4ad8','#6a34b0']].map(([sk,h,c,p],i)=>{const k=per({skin:sk,hair:h,hc:['#3a2a24','#1f1414','#e0a03a','#2a1a16'][i],brow:['#3a2a24','#1f1414','#b87a2a','#2a1a16'][i],shirt:c,sleeve:c,pants:p,shoe:'#5a4a5a'});[S.sheepOn,S.treeOn,S.sunOn,S.crownOn][i](k);return k});
/* public : 5 modèles x 2 visages */
L.SG.n=1;const FM=[['#e8ab80','long','#3a2018','#ff5a9a'],['#8a5232','short','#1f1414','#ffcf3a'],['#ffd0aa','bun','#e0a03a','#8a5ae8'],['#c98a5c','curly','#2a1a16','#4fc05a'],['#ffd8b8','short','#8d8f9c','#ff8a3a']];
const crw=(f,n)=>FM.map(([s,h,c,t])=>add(L.crowdOf(makeChar({skin:s,hair:h,hc:c,shirt:t,sleeve:t,pants:'#3a4a7a',shoe:'#4a3a3a'}),n,f))),CR={smile:crw({e:'happy',m:'open',by:.4},18),wow:crw({e:'wide',m:'o',by:.6},18),calm:crw({e:'open',m:'flat'},18)};L.SG.n=3;
const Ac=[To,Be,Mo,...Ki];Ac.forEach(c=>sc.add(c.root));
const tearM=new T.MeshStandardMaterial({color:'#6fc8ff',roughness:.15}),tears=[...Array(10)].map(()=>{const m=new T.Mesh(new T.SphereGeometry(.075,12,9),tearM);m.scale.y=1.5;sc.add(m);return m});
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
const st3M=new T.MeshBasicMaterial({color:'#fff6b0',toneMapped:false}),star9=[...Array(9)].map(()=>{const m=new T.Mesh(new T.ConeGeometry(.05,.5,4),st3M);sc.add(m);return m});
function star3(l,x,y,z){const q=l/.35;if(q<0||q>1)return;star9.forEach((m,i)=>{const a=i/9*6.28;m.visible=true;m.position.set(x+Math.cos(a)*(.2+q*.6),y+Math.sin(a)*(.2+q*.6),z);m.rotation.z=a-Math.PI/2;m.scale.setScalar(1.1*(1-q)+.01)})}
const SH=[];const shot=(id,a,b,f)=>SH.push({id,a,b,f});let LAB=null;

/*SHOTS*/
duM.forEach((m,i)=>{m.color.set(i?'#fff6ea':'#ffffff');m.emissive.set('#ffffff');m.emissiveIntensity=.15});
let FLS=0,SPL=null;const CY={};
const talk=(t,a='open',b='o')=>t%.24<.14?a:b;
const dec=(x,w=50,d=8)=>x>0?Math.sin(x*w)*Math.exp(-x*d):0;
const PI=Math.PI,Q=PI/2,DOWN={L:[0,.08,-.15],R:[0,.08,-.15]};
const LP=(a,b,u)=>[0,1,2,3,4].map(i=>lp(a[i]||0,b[i]||0,u));
const P=(c,p)=>{c.pose({...DOWN,...p,f:(p.t||0)<1||p.nbk?p.f||{}:blink(p.t||0,p.f||{})});c.ptr.visible=c.pr.visible=false;c.kn.forEach(k=>{k.visible=!!p.kn;k.rotation.x=1.5+(p.kx||0)});c.legs.forEach((l,i)=>{l.visible=!p.nl;l.children[1].visible=l.children[2].visible=!p.kn;if(p.lg)l.rotation.x=p.lg[i];l.rotation.z=(p.sp||0)*(i?1:-1)});return c};
const YELL={e:'wide',m:'yell',br:.6,by:.7},JOY={e:'happy',m:'open',by:.5},LOVE={e:'happy',m:'smile',bl:.75,by:.5};
const k01=(t,a,b)=>ez((t-a)/(b-a)),{H0,ZB,RZ,SX,MS}=S;
const cm=(a,b,f=50,r=0)=>C(a,b,f/1.27,r,1);
const e_=(s)=>TM.lines.find(l=>l.shot===s).end;
/* décor : n=1 soir ; bb=1 panneau BABY ; cu = ouverture du rideau 0 à 1 ; dr = portes */
const Se=(t,x,y,z,o={})=>{light(o.n?'show':'reh',x,y,z);th.visible=true;th.anim(t);nw.visible=!!o.n;th.baby.visible=!!o.bb;th.door(o.dr||0);th.cur.forEach((q,i)=>{const k=o.cu??1;q.scale.x=lp(2.35,1,k)});th.spot(0,0,0,1,0);th.sg.position.z=.3;th.baby.position.z=.36;th.tg.visible=!!o.n};
/* objet dans une main */
const inHand=(c,i,ob,rx=1.35,s=1,z=.14,rz=0)=>{c.root.updateMatrixWorld(true);const v=V(0,-.5,z);c.arms[i].e.localToWorld(v);ob.visible=true;ob.position.copy(v);ob.quaternion.copy(c.arms[i].e.getWorldQuaternion(new T.Quaternion()));ob.rotateX(rx);if(rz)ob.rotateZ(rz);ob.scale.setScalar(s)};
const TS=.92,BS=1.2;
const he=(t,p)=>{P(To,{s:TS,...p,t});To.jk(p.jk);To.kt.anim(t,p.wv??1);To.kt.cp.visible=!p.jk;To.kt.pd.forEach(m=>m.visible=!p.jk);if(p.sw!=null)inHand(To,p.sw,sword,p.sr??1.35,.95)};
const be=(t,p)=>{P(Be,{s:BS,...p,t});Be.arms[0].a.visible=true;Be.lap.visible=!!p.sit},mo=(t,p)=>P(Mo,{s:BS*.98,...p,t}),ki=(i,t,p)=>P(Ki[i],{s:.86,y:H0,...p,t});
const pc=(c,f,p,rx,ry,rz,s,o)=>{const e=new T.Euler(rx,ry,rz,'YXZ'),v=V(0,1.3*s,0).applyEuler(e);f({...o,s,x:p.x-v.x,y:p.y-v.y,z:p.z-v.z,rx,ry,rz})};
const cry=(c,t,n=10)=>tears.slice(0,n).forEach((m,i)=>{const q=(t*1.5+i/n)%1,s=i%2?1:-1,v=V(s*(.22+q*.75),.42+q*.45-q*q*1.3,.5+q*.25);c.head.localToWorld(v);m.visible=true;m.position.copy(v)});
/* rires des enfants : se tiennent le ventre, montrent du doigt */
const lol=(i,t,p)=>{const w=t*(13+i)+i*2,a=i%2;ki(i,t,{hop:.07*Math.abs(Math.sin(w*.5)),lean:.16+.1*Math.sin(w*.5),hx:-.25,hz:.1*Math.sin(w*.37),R:a?[-.9,.1,-1.1,0,-.9]:[-1.5,.05,-.05],L:a?[-1.5,.05,-.05]:[-.9,.1,-1.1,0,-.9],f:{e:'happy',m:'open',by:.6},...p})};
/* public : kind = smile | wow | calm ; up = bras levés ; rows ; who(i,s,j) filtre */
const aud=(t,kind,o={})=>{const q=CR[kind];q.forEach(c=>c.begin());let n=0;for(let i=0;i<(o.rows||8);i++)for(const s of[-1,1])for(let j=0;j<5;j++){n++;if(i===0&&s===1&&j===0)continue;if(o.who&&!o.who(i,s,j))continue;const k=(i*3+j*2+(s>0?1:0))%5,w=t*(o.sp||6)+n*1.7,u=o.up?(o.up===2||n%3?1:0):0;q[k].add1({x:s*SX(j),y:u&&o.std?.0:0,z:RZ(i)+(u&&o.std?-.15:.1),ry:PI+.12*s,s:o.s||.98,sit:!(u&&o.std),hop:u?.06*Math.abs(Math.sin(w)):.0,lean:o.fw||0,L:u?[-2.7+.25*Math.sin(w),-.35]:[-.5,.05],R:u&&n%2?[-2.7-.25*Math.sin(w),-.35]:[-.5,.05]})}q.forEach(c=>c.end())};
const pages=(t,t0,x,y,z,o={})=>PG.forEach((g,i)=>{const[a,b,c,r,w]=g.userData,q=t-t0+(o.pre||0);if(q<0)return;g.visible=true;g.position.set(x+a*(.5+q*2.3),Math.max(.05+(o.y0||0),y+b*3.6*q-2.6*q*q+.25*Math.sin(q*6+r)),z+c*(.4+q*1.6));g.rotation.set(r+q*w,r*2+q*w*.6,q*3);g.scale.setScalar(1.15)});
const putMic=(x,z,rz=0,rx=0,ry=0)=>{mic.visible=true;mic.position.set(x,H0,z);mic.rotation.set(rx,ry,rz);mic.scale.setScalar(.9)};
/* ===== 1 : la prof traverse la salle en volant et le soulève ===== */
const HIT=.46,C0=V(.1,H0,-1.7);
const hugged=(t,a,lift,o={})=>{const fx=Math.sin(a),fz=Math.cos(a);be(t,{x:C0.x,y:C0.y,z:C0.z,ry:a,lean:-.1,hz:-.22,hx:.05,L:[-1.25,-.42,-.35,0,-.5],R:[-1.25,-.42,-.35,0,-.5],f:LOVE,...o.b});he(t,{x:C0.x+fx*.66+fz*.2,y:C0.y+lift,z:C0.z+fz*.66-fx*.2,ry:a,hz:.2,L:[-.15,1.15,-.1],R:[-.15,1.15,-.1],...o.h})};
shot(1,0,T0(2),(l,u,t)=>{Se(t,0,1.6,-1);
 [[0,-2.3,-3.2],[1,1.9,-3.9],[2,.5,-4.4],[3,-1.1,-4.2]].forEach(([i,x,z])=>ki(i,t,{x,z,ry:-x*.15,L:[-2.3,-.3,-.5],R:[-2.3,-.3,-.5],hop:.12*Math.abs(Math.sin(t*9+i)),f:{e:'wide',m:'o',by:.8}}));
 if(t<HIT){const q=t/HIT,b=ez(q);pc(Be,p=>be(t,p),V(lp(3.3,.75,q),H0+lp(2.15,1.45,q)+.35*Math.sin(q*PI),lp(-.9,-1.55,q)),lp(1.2,.3,q*q),-Q+.35,.08*Math.sin(t*20),BS,{L:[-2.75,-.3,-.05],R:[-2.75,-.3,-.05],hx:lp(-.85,-.1,q),hy:.35,lg:[.3*Math.sin(t*26),-.3*Math.sin(t*26)],f:{...JOY,m:'yell',mh:.7}});
  he(t,{x:lp(-.35,-.75,b),y:H0+.18*Math.sin(q*PI),z:-1.55,ry:.5,lean:lp(.1,-.4,b),L:[-2.2-1.1*Math.sin(t*19),-.6,-.2],R:[-2.2+1.1*Math.sin(t*19+.6),-.6,-.2],lg:[-.9*b,.5*b-.3],hx:-.05,f:{...YELL,mh:1.2,gx:.8}});putMic(-.15,-.75,.35*q,0)}
 else{const q=cl((t-HIT)/.62),e=eo(q),a=-Q+2.5*PI*e;hugged(t,a,.45+.25*Math.sin(q*PI),{h:{lg:[-1.25*(1-e)-.2+.35*Math.sin(t*22),-1.0*(1-e)-.2-.35*Math.sin(t*22)],rx:-.35*(1-e),f:{...YELL,mh:1.1,gx:.4}}});const w=t-HIT;putMic(-.15+1.2*w,-.7+.6*w,-1.45*cl(w/.35),0);mic.position.y=H0+.12*cl(w/.3)+Math.abs(Math.sin(w*7))*.45*Math.exp(-w*2.6);star3(w,0,H0+1.6,-.7);puff(V(0,H0,-1.6),w,{r:1.9,s:.3,d:.6,n:16})}
 pages(t,0,.9,H0+1.2,-3.0,{pre:.15,y0:H0});
 const a=eo(t/1.15);cm([lp(3.3,.5,a),lp(3.1,2.9,a),lp(4.6,4.3,a)],[lp(1.15,.05,a),lp(2.75,2.6,a),-1.5],lp(58,54,a),lp(.2,.02,a))});
/* ===== 2 : dans un micro ===== */
shot(2,T0(2),T0(3),(l,u,t)=>{Se(t,0,1.6,-1);const b=l>.35?1:0,sh=.02*Math.sin(t*90)*b;hugged(t,.06*Math.sin(t*7),.42,{h:{hz:.28,hx:.1,f:{e:'wide',m:'wavy',gx:.5,gy:.9,br:.9,by:.6},lg:[.3*Math.sin(t*12),-.3*Math.sin(t*12)]}});
 [[0,-1.9,-3.6],[3,1.9,-3.7]].forEach(([i,x,z])=>ki(i,t,{x,z,ry:x>0?-.4:.4,f:{e:'wide',m:'o'},L:[-.9,.1,-1.9,0,-.3],R:[-.9,.1,-1.9,0,-.3]}));
 mic.visible=true;mic.scale.setScalar(1.15);mic.position.set(-1.05+sh,H0+.2+sh,.45);mic.rotation.set(0,.25,-1.42);if(b){lab('SCREEE!',.6,H0+.75,.5,cl((l-.35)/.15),{sz:112,col:'#ff5f7a'});rings.slice(0,4).forEach((m,i)=>{const q=(l*2.2+i/4)%1;m.visible=true;m.position.set(.68,H0+.28,.5);m.rotation.set(0,.2,0);m.scale.setScalar(.2+q*1.3)})}
 const a=eo(l/.5);cm([.35,H0+lp(1.3,1.5,a),lp(4.6,4.2,a)+.1*u],[.12,H0+1.35,-1],58,.04+sh*.4)});
/* ===== 3 : et elle m'a cru ===== */
shot(3,T0(3),T0(4),(l,u,t)=>{Se(t,0,1.6,-1);const r=.13*Math.sin(l*5.2);be(t,{x:0,y:H0,z:-1.7,rz:r*.5,hz:-.18,hx:.28,L:[-.95,.25,-.55,0,-.85],R:[-.95,.25,-.55,0,-.85],f:{...LOVE,wet:1}});pc(To,p=>he(t,p),V(.05+r*.7,H0+1.36,-.78),0,.05,-1.38+r,TS,{L:[-.3,.5,-.3],R:[.1,.35,-.1],hz:.25,hx:-.1,lg:[-.5+.3*Math.sin(t*11),-.5-.3*Math.sin(t*11)],f:{e:'wide',m:'flat',gx:-.1,gy:-.1,br:.6}});
 lol(1,t,{x:-1.75,z:-3.1,ry:.45});lol(3,t,{x:1.8,z:-3.2,ry:-.45});lol(2,t,{x:-.95,z:-4.3,ry:.15});lol(0,t,{x:1.0,z:-4.3,ry:-.15});cm([.5-.3*u,H0+2.35,3.7-.5*u],[0,H0+1.65,-1.6],56,-.02)});
/* ===== 4 : chevalier, puis le mouton qui attend ===== */
shot(4,T0(4),T0(4.5),(l,u,t)=>{Se(t,0,2,-2);const a=bk(cl(l/.4));cut.visible=true;cut.position.set(-.1,H0,-2.3);he(t,{x:0,y:H0+1.2+.5*Math.sin(cl(l/.4)*PI),z:-2.3,ry:-.12,wv:2,sp:.25,L:LP([-.3,.3,-.3],[-2.95,-.25,-.05],a),R:[-.15,.75,-.1,0,-1.5],sw:1,sr:2.75,hx:-.12,f:{e:'open',m:'grin',br:-.6,by:.2}});drg.visible=true;drg.position.set(-2.2,H0,-3.4);drg.rotation.set(0,-.5,0);drg.scale.setScalar(.95);drg.set(.5+.4*Math.sin(t*6));if(l<.5)puff(V(0,H0+1.2,-2.2),l-.3,{r:1,s:.2,d:.4});cm([lp(1.3,.5,ez(u)),H0+.75,3.1-.3*u],[0,H0+2.5,-2.3],60,.07*(1-u))});
shot(4.5,T0(4.5),T0(5),(l,u,t)=>{Se(t,0,2,-2);const k=wt(4.5,'and')-T0(4.5),a=ez(cl((l-k+.1)/.55));rack.visible=true;rack.position.set(1.75,H0,-1.9);rack.rotation.set(0,-.2,.03*Math.sin(t*4));rack.scale.setScalar(1.05);he(t,{x:-.45,y:H0,z:-1.9,ry:.25+.5*a,hy:.35*a,R:[-.1,.15,-.2],L:LP([-.1,.15,-.2],[-1.0,.15,-1.6,0,-.5],a),f:{e:'wide',m:a>.5?'wavy':'flat',gx:.8*a,br:.9*a,by:.5}});lol(3,t,{x:-2.1,z:-3.1,ry:.6});lol(1,t,{x:-1.1,z:-4.2,ry:.3});lol(2,t,{x:.5,z:-3.9,ry:-.2});cm([lp(-.8,.75,a),H0+1.9,lp(3.0,3.5,a)],[lp(-.55,.75,a),H0+1.55,-1.9],56,lp(.04,-.02,a))});
/* ===== 5 : pas sans manteau ===== */
const ZP=T0(5)+.62;
shot(5,T0(5),T0(6),(l,u,t)=>{Se(t,0,2,-2);const j=t>=ZP,g=k01(t,T0(5),T0(5)+.3),z=dec(t-ZP,22,6);he(t,{x:-.3,y:H0,z:-1.6,jk:j,hop:.1*Math.max(0,z),L:j?[0,1.05,-.05]:[-.3,.3,-.3],R:j?[0,1.05,-.05]:[-2.6,-.3,-.1],hz:.1*z,f:j?{e:'wide',m:'flat',gx:.1,br:.5}:{e:'wide',m:'o',gx:.8,by:.8}});
 be(t,{x:lp(2.6,.95,g),y:H0,z:-1.75,ry:-.75,lean:.24*g,hx:.1,L:j?[-1.0-.3*z,.1,-.9]:[-1.45,.05,-.1],R:j?LP([-1.3,.35,-.3],[-1.0,.3,-.9],k01(t,ZP,ZP+.3)):[-1.45,.05,-.1],f:{e:'open',m:t<e_(5)&&l>.1?talk(t):'smile',br:-.3,by:.3,gx:-.5,gy:.3}});
 if(!j){jk.visible=true;jk.set(0);const q=k01(t,ZP-.3,ZP);jk.position.set(lp(.75,-.25,q)+ (1-g)*1.5,H0+lp(1.65,1.7,q),lp(-.9,-1.2,q));jk.rotation.set(0,-.5*(1-q),.1*Math.sin(t*14));jk.scale.setScalar(1.05)}else puff(V(-.3,H0+1,-1),t-ZP,{r:1.3,s:.24,d:.45});
 lol(3,t,{x:-1.9,z:-3.5,ry:.5});lol(1,t,{x:1.0,z:-4.3,ry:-.3});cm([.2-.1*u,H0+2.0,3.6-.4*u],[.15,H0+1.4,-1.6],57,-.03)});
/* ===== 6 : la joue ===== */
shot(6,T0(6),T0(6.5)+.02,(l,u,t)=>{Se(t,0,2,-2);const k=wt(6,'wiped')-T0(6)+.02,w=l>k?1:0,q=ez((l-k)/.12),r=Math.sin((l-k)*30)*w;he(t,{x:-.45,y:H0,z:-1.3,ry:.12,jk:1,L:[0,1.05,-.05],R:[0,1.05,-.05],hz:-.16*q+.12*r,hy:-.15*q+.1*r,f:w?{e:'one',m:'teeth',br:.8,bl:.8}:{e:'wide',m:'wavy',gx:.9,gy:-.5,br:.8}});be(t,{x:1.2,y:H0,z:-1.25,ry:-.95,lean:.16,hx:.12,hy:.25,L:[-.3,.2,-.3],R:w?[-1.5+.1*r,.18+.06*r,-.12]:[-1.5,.0,-1.75,0,-.75],f:w?{e:'open',m:'smile',br:-.4,gx:-.5,gy:.6}:{e:'closed',m:'o',by:.4}});lol(2,t,{x:-1.7,z:-3.6,ry:.4});lol(0,t,{x:.3,z:-4.2,ry:-.1});Be.arms[0].a.visible=false;{const hx=w?-.17+.09*r:.74,hy=H0+(w?1.5+.07*Math.cos((l-k)*30):1.92),hz=w?-.72:-.5;wip.visible=true;wip.position.set(hx,hy,hz);wip.lookAt(.98,H0+1.35,-.75)}if(w)for(let i=0;i<3;i++){const m=tears[i],q=((l-k)*2.4+i/3)%1;m.visible=true;m.position.set(-.3-.3*q*(i-.3),H0+1.6+.3*q-.8*q*q,-.7);m.scale.set(.7,1,.7)}cm([.05,H0+2.15,2.6-.3*u],[.2,H0+1.72,-1.5],54,.03)});
shot(6.5,T0(6.5)+.02,T0(7),(l,u,t)=>{Se(t,0,2,-2);he(t,{x:0,y:H0,z:-1.5,jk:1,L:[0,1.05,-.05],R:[0,1.05,-.05],hz:.05*dec(l,20,4),f:{e:'half',m:'flat',gy:-.1,wet:1,bl:.9,br:.2}});lol(1,t,{x:-1.35,z:-3.6,ry:.4});lol(3,t,{x:1.4,z:-3.6,ry:-.4});const q=cl((l-.15)/.7);if(q>0&&q<1){const m=tears[0];m.visible=true;const v=V(.36,.28-.3*q,.47);To.head.localToWorld(v);m.position.copy(v);m.scale.set(1.3,1.9,1.3)}cm([.25,H0+1.75,lp(2.0,1.35,eo(l/.35))],[0,H0+1.5,-1.5],50,-.05)});
/* ===== 7 : brocoli en plein combat ===== */
const BR=wt(7,'broccoli')+.16;
shot(7,T0(7),T0(8),(l,u,t)=>{Se(t,0,2,-2);const at=cl(l/(BR-T0(7))),n=t>=BR,c=dec(t-BR,20,5);drg.visible=true;drg.position.set(-1.85+.25*Math.sin(l*5)*(n?0:1),H0,-2.5);drg.rotation.set(0,-.35,0);drg.scale.setScalar(.98);drg.set(n?.15:.55+.45*Math.sin(l*13),n?-.5:0);
 he(t,{x:lp(.95,.35,ez(at)),y:H0,z:-1.65,ry:lp(-.75,-.25,ez(at)),jk:1,walk:n?undefined:l*19,wa:1.1,sw:1,sr:n?1.9:2.1,L:n?[-.5,1.0,-.1]:[-2.5+.5*Math.sin(l*11),-.3,-.2],R:n?[-.1,.7,-.1]:[-1.2,.5,-.4],hx:-.1+.15*c,f:n?{e:'wide',m:(t%.3)<.15?'grin':'wavy',bl:.95,br:.5,gx:.5}:{...YELL,br:-.8,mh:1.25}});
 const g=k01(t,BR-.55,BR);be(t,{x:lp(3.3,1.62,g),y:H0,z:-1.7,ry:-.95,lean:.2,hx:.08,R:[-1.5,.2,-.1],L:[-.9,.1,-1.3,0,-.6],f:{e:'happy',m:n?'smile':'open',by:.6,bl:.5}});const m=V(.34,1.05,.0);To.root.updateMatrixWorld(true);const h=V(.04,.1,.58);To.head.localToWorld(h);const s=V(lp(h.x+1.9,h.x+.12,g),h.y-.05+.35*Math.sin(g*PI*2)*(1-g),h.z+.1);spoon.visible=true;spoon.position.copy(s);spoon.rotation.set(0,-Q+.35-.0,.5*Math.cos(g*PI*2)*(1-g));spoon.scale.setScalar(n?.62:1.15);
 cm([.3,H0+2.1,lp(4.2,3.5,ez(u))],[lp(-.25,.2,ez(u)),H0+1.55,-1.7],60,-.03+.03*c)});
/* ===== 8 : Sir Baby ===== */
const SB=wt(8,'baby')+.02;
shot(8,T0(8),T0(9),(l,u,t)=>{const p=t>=SB;Se(t,0,3,-1,{bb:p});if(p){const q=cl((t-SB)/.16);th.baby.scale.setScalar(lp(2.4,1,eo(q)));th.baby.position.z=lp(2.5,.36,eo(q));puff(V(1.7,H0+6,.5),t-SB-.12,{r:1.3,s:.24,d:.5})}he(t,{x:0,y:H0,z:-1.3,jk:1,L:[0,.95,-.05],R:[0,.95,-.05],hx:p?-.1:.22,f:{e:p?'wide':'half',m:'sad',br:1,gy:p?-.9:.5}});
 lol(0,t,{x:-1.55,z:-1.5,ry:1.1});lol(3,t,{x:1.6,z:-1.5,ry:-1.1});lol(1,t,{x:-.95,z:-3.0,ry:.3});lol(2,t,{x:1.0,z:-3.0,ry:-.3});const a=k01(t,SB-.7,SB);cm([.3-.3*a,lp(H0+1.9,H0+2.6,a),lp(4.3,9.9,a)+.1*dec(t-SB-.1,40,7)],[0,lp(H0+1.35,H0+3.45,a),-1],lp(58,57,a),.03*(1-a))});
/* ===== 9 : je l'ai crié ===== */
shot(9,T0(9),T0(9.5),(l,u,t)=>{Se(t,0,2,-2,{bb:1});const s=.015*Math.sin(t*70)*u;he(t,{x:s,y:H0,z:-1.5,jk:1,tz:s,L:[-.3,.5,-.5],R:[-.3,.5,-.5],br:.05*u,f:{e:'closed',m:'teeth',br:-1,bl:.4+.5*u}});lol(1,t,{x:-1.4,z:-3.4,ry:.4});lol(3,t,{x:1.4,z:-3.5,ry:-.4});cm([-.35,H0+1.7,2.3-.9*ez(u)],[0,H0+1.5,-1.5],50,.07*u)});
const YM=wt(9.5,'youre');
shot(9.5,T0(9.5),e_(9.5)+.25,(l,u,t)=>{Se(t,0,2,-2,{bb:1});const y=k01(t,YM-.06,YM+.1),d=k01(t,e_(9.5)-.12,e_(9.5)+.2);he(t,{x:-.95,y:H0,z:-1.5,ry:.95,jk:1,lean:.3*y,hx:-.28,L:[.5*y,.55,-.1],R:[.5*y,.55,-.1],f:{e:'closed',m:t<e_(9.5)?'yell':'flat',mh:1.1+.15*Math.sin(t*30),br:-1,bl:.9}});
 be(t,{x:.95,y:H0,z:-1.7,ry:-.9,lean:-.16*y+.2*d,hx:-.06+.2*d,L:[-.9,.25,-.9],R:[-1.1,.2,-.9+.5*d],f:{e:d>.5?'open':'wide',m:d>.5?'sad':'o',br:.4+.6*d,by:.6,gx:-.5,gy:.4}});[[1,-2.3,-3.2],[0,.0,-3.9],[3,2.2,-3.4]].forEach(([i,x,z])=>ki(i,t,{x,z,ry:0,L:[-.9,.1,-1.9,0,-.3],R:[-.9,.1,-1.9,0,-.3],f:{e:'wide',m:'o',by:.7}}));if(y>.5&&t<e_(9.5))rings.slice(0,4).forEach((m,i)=>{const q=(l*2.4+i/4)%1;m.visible=true;m.position.set(lp(-.55,.9,q),H0+1.55,lp(-1.2,-1.5,q));m.rotation.set(0,Q-.3,0);m.scale.setScalar(.15+q*.6)});cm([.05,H0+2.0,4.0-.3*ez(u)],[0,H0+1.55,-1.5],58,-.05*y)});
/* ===== 10 : elle plie la veste et s'en va ===== */
shot(10,e_(9.5)+.25,wt(10,'and')-.15,(l,u,t)=>{Se(t,0,2,-2,{bb:1});const k=t>wt(10,'folded')+.12,g=dec(t-wt(10,'folded')-.12,16,6);be(t,{x:0,y:H0,z:-1.6,hx:.3,hz:.05,lean:.06,L:[-.95-.1*g,-.1,-.75],R:[-.95-.1*g,-.1,-.75],f:{e:'open',m:k?'smile':'sad',br:1,gy:.7,wet:1}});jk.visible=true;jk.set(k?1:0);jk.position.set(0,H0+(k?1.28:1.75),-.72);jk.rotation.set(k?.25:.1,0,k?0:.05*Math.sin(t*5));jk.scale.setScalar(k?.9:.85);ki(0,t,{x:-1.7,z:-3.6,ry:.3,f:{e:'open',m:'sad',br:.7}});ki(2,t,{x:1.7,z:-3.7,ry:-.3,f:{e:'open',m:'sad',br:.7}});cm([.3,H0+2.6,2.7-.3*u],[0,H0+1.9,-1.5],50,.02)});
shot(10.5,wt(10,'and')-.15,T0(11),(l,u,t)=>{const z=lp(4.5,15.6,u),d=k01(u,.72,.95);Se(t,0,1.5,6,{bb:1,dr:d*.8});he(t,{x:-.75,y:H0,z:-.9,hx:.12,L:[0,.06,-.1],R:[0,.06,-.1]});be(t,{x:.1,y:0,z,walk:t*7.5,wa:.7,hx:.28,lean:.06,L:[-.9,.2,-1.0],R:[-.9,.2,-1.0],ry:0});cm([.35,H0+2.75-.1*u,-4.3+.4*u],[.0,H0+.9,5],52,.02)});
/* ===== 11 : le grand soir ===== */
shot(11,T0(11),T0(11.5),(l,u,t)=>{Se(t,0,2.5,-1,{n:1,cu:ez(cl((l-.1)/.95))});[[0,-2.1,-2.2],[1,-1.1,-2.8],[2,1.1,-2.8],[3,2.1,-2.2]].forEach(([i,x,z])=>ki(i,t,{x,z,ry:0,L:[-2.7,-.35,-.1+.3*Math.sin(t*13+i)],R:[-.1,.1,-.15],f:JOY}));he(t,{x:0,y:H0,z:-1.7,sw:0,sr:1.3,R:[-1.2,.1,-.5],f:{e:'wide',m:'wavy',br:.7,gy:.3}});aud(t,'smile',{up:1,sp:9});drg.visible=true;drg.position.set(-2.2,H0,-4.4);drg.rotation.set(0,-.3,0);drg.scale.setScalar(.9);drg.set(.3);const a=eo(u);cm([lp(-1.6,0,a),lp(5.9,4.3,a),lp(16.2,11.2,a)],[0,lp(2.9,3.7,a),-1],lp(56,54,a),.06*(1-a))});
shot(11.5,T0(11.5),T0(12),(l,u,t)=>{Se(t,0,1.5,5,{n:1});aud(t,'smile',{up:2,sp:9});[[0,-1.5,-.6],[2,1.45,-.7]].forEach(([i,x,z])=>ki(i,t,{x,z,ry:0,hop:.12*Math.abs(Math.sin(t*9+i)),L:[-2.8,-.35,-.1+.3*Math.sin(t*14+i)],R:[-2.8,-.35,-.1-.3*Math.sin(t*14+i)]}));cm([lp(.9,-.7,ez(u)),H0+3.1,-5.2+.5*u],[lp(.3,-.2,u),1.9,5],56)});
/* ===== 12 : la place vide ===== */
shot(12,T0(12),T0(13),(l,u,t)=>{Se(t,1,1.5,4,{n:1});aud(t,'calm');th.spot(MS[0],0,MS[1],.75,k01(l,.5,.9));const a=ez(cl(l/1.15));cm([lp(-.9,1.35,a),lp(2.6,2.15,a),lp(-.9,-.1,a)-.0*u],[lp(-1.6,MS[0],a),lp(1.2,1.02,a),MS[1]],lp(54,44-3*u,a),.05*(1-a))});
/* ===== 13 : trou de mémoire ===== */
const shk=(t,a=1)=>.022*a*Math.sin(t*58);
const solo=(t,p)=>{th.spot(0,H0,-1.5,1,1);putMic(0,-.78);he(t,{x:0,y:H0,z:-1.5,L:[-.35,.0,-.7,0,-.5],R:[-.35,.0,-.7,0,-.5],...p})};
shot(13,T0(13),T0(14),(l,u,t)=>{Se(t,0,2,-1.5,{n:1});solo(t,{tz:shk(t),lg:[shk(t,3),-shk(t,3)],f:{e:'wide',m:'wavy',br:1,by:.6,gx:.9*Math.sin(l*6)}});sweatOn(To,t);[[1,-2.3,-3.6],[3,2.3,-3.6]].forEach(([i,x,z])=>ki(i,t,{x,z,ry:x>0?-.5:.5,f:{e:'wide',m:'flat',br:.7},R:[-.9,.1,-1.5,0,-.5]}));const a=ez(u);cm([lp(-1.5,.55,a),lp(H0+3.3,H0+2.1,a),lp(6.2,2.6,a)],[0,lp(H0+1.7,H0+1.45,a),-1.5],lp(56,52,a),.05*(1-a))});
shot(14,T0(14),T0(14.5),(l,u,t)=>{Se(t,0,1.5,4,{n:1});solo(t,{hx:.25*k01(l,.3,.7),tz:shk(t,.6)});aud(t,'calm');cm([.95-.2*u,H0+2.5,-4.6+.3*u],[.35,H0+.75,3],52,-.03)});
/* ===== 14.5 : Maman ? ===== */
const EM=e_(14.5);
shot(14.5,T0(14.5),EM+.25,(l,u,t)=>{Se(t,0,2,-1.5,{n:1});const a=ez(cl(l/.3));solo(t,{lean:.1*a,hx:-.05,f:{e:'open',m:t>wt(14.5,'mom')&&t<EM?'o':'sad',br:1,by:.3,wet:1,gx:-.3}});cm([.42,H0+2.0,1.5-.25*u],[0,H0+1.55,-1.5],48,.02)});
shot(14.6,EM+.25,T0(15),(l,u,t)=>{Se(t,1,1.5,4,{n:1});aud(t,'wow',{fw:.06});th.spot(MS[0],0,MS[1],.75,1);cm([lp(.2,.6,u),2.5,-1.6+.3*u],[.9,1.35,4.6],52,-.02)});
/* ===== 15 : je suis là ===== */
const inSeat=(t,p)=>{be(t,{x:MS[0],y:.05,z:MS[1]+.1,ry:PI,sit:1,kn:1,lg:[-1.5,-1.5],L:[-1.0,.0,-.75],R:[-1.0,.0,-.75],...p});Be.sk.rotation.x=0;jk.visible=true;jk.set(1);jk.position.set(MS[0]+(p.dx||0),1.42,MS[1]-.75);jk.rotation.set(0,PI,0);jk.scale.setScalar(.85)};
shot(15,T0(15),T0(15.5),(l,u,t)=>{Se(t,1,1.5,4,{n:1});aud(t,'wow');th.spot(MS[0],0,MS[1],.85,1);const g=ez(cl(l/.5)),x=lp(-.9,MS[0],g);if(g<1){be(t,{x,y:0,z:MS[1]-.25,ry:PI-.9*(1-g),walk:l*17,wa:.8,L:[-1.0,.0,-.75],R:[-1.0,.0,-.75],f:{...JOY}});jk.visible=true;jk.set(1);jk.position.set(x,1.55,MS[1]-1.05);jk.rotation.set(0,PI,0);jk.scale.setScalar(.85)}else inSeat(t,{hop:-.06*dec(l-.5,18,7),f:{e:'open',m:t<e_(15)?talk(t):'smile',bl:.6,by:.4,gy:-.5,wet:1}});cm([lp(.5,1.0,g),2.5,-.55+.2*u],[lp(.4,1.5,g),1.55,4],50,.03*(1-g))});
const RJ=wt(15.5,'with')-.12;
shot(15.5,T0(15.5),RJ,(l,u,t)=>{Se(t,0,2,-1.5,{n:1});solo(t,{hx:-.05,L:LP([-.35,.0,-.7,0,-.5],[-.7,.1,-1.6,0,-.6],ez(u)),f:{e:l>.5?'happy':'wide',m:l>.35?'smile':'o',br:.8,by:.6,wet:1,bl:.6,gx:-.4,gy:.3}});cm([.35,H0+1.95,1.7-.3*u],[0,H0+1.55,-1.5],50,-.02)});
shot(15.6,RJ,T0(16),(l,u,t)=>{Se(t,1,1.5,4,{n:1});aud(t,'smile',{who:(i,s,j)=>1});th.spot(MS[0],0,MS[1],.85,1);inSeat(t,{hz:.08*Math.sin(l*3),f:{...LOVE,e:'happy',wet:1}});jk.position.y+=.12*ez(l/.4);cm([1.25-.2*u,2.25,lp(.5,.0,0)+.35*ez(u)],[1.55,1.5,4],48,-.02)});
/* ===== 16 : la pièce, avec le manteau ===== */
shot(16,T0(16),T0(17),(l,u,t)=>{Se(t,0,2.5,-1,{n:1});th.spot(0,H0,-1.6,1,1);const a=bk(cl(l/.35)),f=k01(l,.45,.95);he(t,{x:0,y:H0+.35*Math.sin(cl(l/.4)*PI)+.12*Math.abs(Math.sin(l*7))*(l>.5),z:-1.5,jk:1,sw:1,sr:2.75,L:LP([-.4,.3,-.4],[-2.9,-.35,-.05],a),R:[-.1,.95,-.1,0,-1.3],hx:-.1,f:JOY});drg.visible=true;drg.position.set(-1.9,H0+.1*f,-2.9);drg.rotation.set(0,-.35,1.45*f);drg.scale.setScalar(.95);drg.set(.6);if(f>.95)puff(V(-2.2,H0,-2.6),l-.95,{r:1.4,s:.3,d:.6});[[0,1.7,-2.9],[2,2.5,-2.2],[3,.9,-3.9]].forEach(([i,x,z])=>ki(i,t,{x,z,ry:-.3,hop:.2*Math.abs(Math.sin(t*9+i)),L:[-2.8,-.35,-.1],R:[-2.8,-.35,-.1],f:JOY}));
 be(t,{x:-1.5,y:0,z:1.7,ry:PI-.35,L:[-1.45,-.25+.25*Math.abs(Math.sin(t*15)),-.5],R:[-1.45,-.25+.25*Math.abs(Math.sin(t*15)),-.5],hop:.08*Math.abs(Math.sin(t*8))});PG.forEach((g,i)=>{if(i>11)return;});chips.forEach((m,i)=>{const[x,b,c,d]=m.userData,q=(l*.45+b)%1;m.visible=true;m.position.set(x*3,H0+5.2-5*q,-1.5+c*2);m.rotation.set(q*d*3,q*d*2,0);m.scale.setScalar(1.1)});cm([lp(1.3,.3,ez(u)),H0+1.6,6.6-.5*u],[-.1,H0+1.55,-1.4],58,.04*(1-u))});
/* ===== 17 : les portes claquent ===== */
const DO=T0(17)+.06;
shot(17,T0(17),T0(18),(l,u,t)=>{Se(t,0,1.8,14,{n:1,dr:bk(cl((t-DO)/.2))});aud(t,'wow',{who:(i)=>i>4});const g=cl((l-.05)/.45),s=l>.5?1:0;mo(t,{x:0,y:0,z:lp(18.6,14.6,eo(g)),ry:PI,walk:s?undefined:l*22,wa:1.2,lean:s?.32+.05*Math.sin(l*14):.15,hx:s?-.3:0,hz:.05,L:s?[-.9,.1,-.1]:[-1.6,.2,-.3],R:s?LP([-.9,.1,-.1],[-2.8,-.3,-.1+.3*Math.sin(l*18)],k01(l,.6,.8)):[.4,.2,-.8],f:{e:'wide',m:t<e_(17)&&l>.1?talk(t,'yell','open'):'open',mh:.7,br:.7,by:.5,bl:.7}});sweatOn(Mo,t);puff(V(0,.5,17.2),t-DO-.1,{r:1.8,s:.3,d:.5});cm([.25,2.0,lp(8.6,9.9,eo(u))],[0,1.75,15],54,-.05+.03*u)});
/* ===== 18 : Maman ? ===== */
shot(18,T0(18),T0(19),(l,u,t)=>{Se(t,0,2,-1.5,{n:1});th.spot(0,H0,-1.5,1,1);he(t,{x:0,y:H0,z:-1.5,jk:1,L:[-.2,.9,-.1],R:[-.2,.9,-.1],hx:-.06,hop:.06*dec(l,18,6),f:{e:'wide',m:'o',by:.9,br:.6,gx:-.2}});lol;ki(0,t,{x:-1.5,z:-3.3,ry:.2,f:{e:'wide',m:'o'}});ki(3,t,{x:1.5,z:-3.3,ry:-.2,f:{e:'wide',m:'o'}});cm([.1,H0+1.8,lp(1.9,1.2,eo(l/.3))],[0,H0+1.5,-1.5],50)});
/* ===== 19 : deux mamans ===== */
const AR=T0(19)+.62,DE=TM.dur;
const two=(t,l,o={})=>{const g=k01(t,AR,AR+.3),tk=t<e_(19)&&t>T0(19)+.1,h=.0;be(t,{x:.95,y:0,z:2.2,ry:PI+.12,L:LP([-.2,.1,-.3],[-1.35,-.75+1.5*0,-.1],g),R:LP([-.2,.1,-.3],[-1.35,.75*-1,-.1],g),hx:-.12,hz:.1,f:{e:tk?'open':'happy',m:tk?talk(t):'open',by:.6,bl:.5,gy:-.5}});mo(t,{x:-.95,y:0,z:2.2,ry:PI-.12,L:LP([-.2,.1,-.3],[-1.35,-.75,-.1],g),R:LP([-.2,.1,-.3],[-1.35,-.75,-.1],g),hx:-.12,hz:-.1,f:{e:tk?'open':'happy',m:tk?talk(t):'open',by:.6,bl:.5,gy:-.5}})};
const JP=AR+.38;
shot(19,T0(19),JP,(l,u,t)=>{Se(t,0,1.5,3,{n:1});aud(t,'wow',{who:(i,s,j)=>i>0||j>1});two(t,l);cm([0,3.2,-4.5+.25*u],[0,1.9,2.4],53)});
shot(20,JP,DE+.1,(l,u,t)=>{Se(t,0,2,0,{n:1});two(t,l);const a=cl(l/(DE-JP)),j=cl((a-.5)/.5),z=a<.5?lp(-4.2,-.35,a/.5):lp(-.35,1.3,j);he(t,{x:.12*Math.sin(a*7)*(1-j),y:H0+1.1*Math.sin(j*PI*.55),z,jk:1,walk:j>0?undefined:l*24,wa:1.3,lean:j>0?.1:.2,L:j>0?[-1.9,-.95,-.05]:[-.9*Math.sin(l*24),.1,-1],R:j>0?[-1.9,-.95,-.05]:[.9*Math.sin(l*24),.1,-1],lg:j>0?[-.9,.55]:undefined,f:{...JOY,e:'wide',gx:j>.2?.8*Math.sin(l*9):0}});[[0,-2.0,-3],[3,2.0,-3]].forEach(([i,x,z])=>ki(i,t,{x,z,ry:0,f:{e:'wide',m:'o',by:.7},L:[-.9,.1,-1.9,0,-.3],R:[-.9,.1,-1.9,0,-.3]}));const q=ez(a);cm([0,lp(3.2,2.9,q),lp(8.6,7.4,q)],[0,lp(2.3,2.6,q),-.5],50,.03*Math.sin(a*3))});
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
