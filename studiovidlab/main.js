import * as T from 'three';import * as L from './lib.js';import * as S from './rue.js';
const {B,G:Gp,mk,cl,lp,ez,eo,bk,sg,tex,sign,makeChar,MAT,rr,R,pick,seed,F}=L;
await document.fonts.load('40px LG');await document.fonts.ready;
const TM=await(await fetch('timing.json')).json();const W=1080,H=1920;
const ren=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});ren.setPixelRatio(new URLSearchParams(location.search).get('hq')?1.5:1);ren.setSize(W,H,false);ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.toneMapping=T.NeutralToneMapping;ren.setClearColor(0,0);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(40,W/H,.3,4500);
const hemi=new T.HemisphereLight(),sun=new T.DirectionalLight(),fill=new T.DirectionalLight(),pt=new T.PointLight(0xffc070,0,14,1.6),pt2=new T.PointLight(0x9fd0ff,0,7,1.6);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-15,right:15,top:17,bottom:-15,near:1,far:90});sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;sun.shadow.radius=5;sc.add(hemi,sun,sun.target,fill,fill.target,pt,pt2);
const grad=(a,b,c)=>tex(8,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(.45,b);g.addColorStop(.75,c);x.fillStyle=g;x.fillRect(0,0,w,h)});
const PR={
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
function light(n,tx,ty,tz){const p=PR[n];sc.background=p.bg;sc.fog.color.set(p.fog);sun.color.set(p.sun);sun.intensity=p.si;sun.target.position.set(tx,ty,tz);{const day=['morn','noon','gold','day','hall','eve','snow','party','bedn','fall','glow','lift','nite','cafe','park','canal','hill','desk','mesa','jaca','camp','gym','ward','rue'].includes(n),sx=SGN?SGN*Math.abs(p.sp[0]):day?(tx>1?-1:tx<-1?1:-1)*Math.abs(p.sp[0]):p.sp[0],back=cam.position.z<tz?-1:1;sun.position.set(tx+sx*1.8,ty+p.sp[1]*1.8,tz+p.sp[2]*1.8*(day?back:1))};hemi.color.set(p.hs);hemi.groundColor.set(p.hg);hemi.intensity=p.hi;MAT.a.emissiveIntensity=p.a;MAT.l.emissiveIntensity=p.l;fill.intensity=p.f;fill.position.copy(cam.position);fill.target.position.set(tx,ty,tz);ren.toneMappingExposure=p.ex*1.1;night=p.a>1;pt.intensity=0;pt2.intensity=0}
let night=false,SGN=0;sc.fog=new T.Fog(0xffffff,70,420);

/* sets */
const add=o=>{sc.add(o);return o};
const rue=add(S.makeRue()),d1=add(S.makeDoor(0,'#e8305a')),d2=add(S.makeDoor(11,'#2f6fd0')),D1=d1,D2=d2,cake=add(S.makeCake()),plate=add(S.makePlate()),balM=add(S.makeBal('MOM','#ff4f8a')),horse=add(S.makeHorse()),crs=[0,1].map(()=>add(S.makeCrutch())),put2=o=>{o.visible=true};
const flyers=[['#f2c48a',.16,.16,.9],['#3f7cf0',.5,.3,.5],['#ffffff',.5,.03,.65],['#ffd23a',.55,.12,.4]].map(([c,w,h,d])=>{const g=new T.Group();mk(g,w,h,d,c,0,0,0,.05);return add(g)});
/* avant-bras violets de la dame, derrière la vitrine */
const gl2=[0,1].map(()=>{const g=new T.Group();mk(g,.26,.3,.3,'#ffd6e8',0,0,0,.08);mk(g,.34,1.3,.34,'#8d5cf0',0,.75,0,.08);mk(g,.38,.14,.38,'#ffffff',0,.2,0,.05);return add(g)});
/* actors */
const fingers=(c,i)=>{const e=c.arms[i].e;for(let k=0;k<4;k++)mk(e,.062,.14,.13,c.o.skin,-.105+k*.07,-.5,0,.028);mk(e,.08,.17,.12,c.o.skin,(i?-1:1)*.19,-.4,0,.03).rotation.z=(i?1:-1)*-.6};
const per=o=>{const c=makeChar(o);for(const l of c.legs)mk(l,.475,.05,.605,'#ffffff',0,-.7,.05,.02);for(const i of[0,1])fingers(c,i);c.kn=c.legs.map(l=>{const g=Gp(l,0,-.42,.02);mk(g,.43,.6,.44,o.pants,0,-.3,0,.06);mk(g,.45,.17,.58,o.shoe,0,-.62,.05,.06);g.visible=false;return g});c.ptr=mk(c.arms[1].e,.075,.26,.11,c.o.skin,-.03,-.6,.02,.03);c.pr=mk(c.arms[0].e,.08,.27,.12,c.o.skin,.105,-.6,.02,.03);c.ptr.visible=c.pr.visible=false;return c};
/* He : héros ; La : la dame au chapeau rose ; Cr : l'homme aux béquilles ; Mo : maman ; Rd : cavalière ; FK : 14 figurants légers */
const He=per({skin:'#e6ac80',hair:'curly',hc:'#4a2a1c',brow:'#4a2a1c',shirt:'#2f7cf0',hood:'#2466d0',sleeve:'#2f7cf0',pants:'#f2e2c4',shoe:'#ff5a3c'});{const h=S.makeHat('#ffd23a','#ff4f8a');h.position.set(.06,1.1,.02);h.rotation.z=-.12;He.head.add(h)}
const La=per({skin:'#ffd8bc',hair:'bun',hc:'#f4f0f6',brow:'#b8b0bc',shirt:'#8d5cf0',sleeve:'#8d5cf0',pants:'#5a3fb0',shoe:'#3a2a50',glasses:1,scarf:'#ffffff'});mk(La.head,1.25,.09,1.2,'#ff6fae',0,.99,0,.04);mk(La.head,.8,.34,.78,'#ff6fae',0,1.14,0,.12);mk(La.head,.84,.1,.82,'#ffffff',0,1.04,0,.04);mk(La.head,.2,.2,.1,'#ffd23a',.3,1.1,.42,.05);for(const a of La.arms){mk(a.e,.3,.24,.36,'#ffd6e8',0,-.37,0,.07)}mk(La.tor,1.0,.34,.6,'#8d5cf0',0,-.1,0,.1);
const bag=(()=>{const g=Gp(La.arms[1].e,0,-.6,.05);mk(g,.5,.4,.24,'#ff6fae',0,-.2,0,.08);return g})();
const Cr=per({skin:'#f0bd92',hair:'short',hc:'#c86a2c',brow:'#a8541c',beard:0,shirt:'#ff8a2f',stripe:'#ffffff',sleeve:'#f0bd92',pants:'#3f5fa8',shoe:'#ffffff'});mk(Cr.legs[1],.54,.66,.58,'#ffffff',0,-.36,.01,.1);mk(Cr.head,.96,.14,.9,'#ffffff',0,.68,-.005,.04);
const Mo=per({skin:'#e6ac80',hair:'long',hc:'#4a2a1c',brow:'#4a2a1c',shirt:'#ff6a5a',sleeve:'#ff6a5a',pants:'#ffffff',shoe:'#ffffff'});{const h=S.makeHat('#35b5e8','#ffffff');h.position.set(0,.98,.02);Mo.head.add(h)}
const Rd=per({skin:'#9a5f3a',hair:'tails',tie:'#ffd23a',hc:'#1f1414',brow:'#1f1414',shirt:'#ffffff',sleeve:'#ffffff',pants:'#e8305a',shoe:'#2a2024'});mk(Rd.head,1.0,.3,.94,'#2a2a3a',0,.9,-.01,.12);mk(Rd.head,.8,.07,.3,'#2a2a3a',0,.78,.52,.03);
L.SG.n=1;const FKO=[
 {skin:'#ffd0aa',hair:'long',hc:'#e0a03a',shirt:'#ff5a8a',pants:'#3f6fe0',shoe:'#ffffff'},
 {skin:'#8a5232',hair:'afro',hc:'#1f1414',shirt:'#35b5e8',pants:'#26304a',shoe:'#ffffff'},
 {skin:'#ffd8b8',hair:'cap',hat:'#2fa88a',hc:'#7a4424',shirt:'#ffcf3a',stripe:'#ffffff',pants:'#3f5fa8',shoe:'#ff5a3c'},
 {skin:'#c98a5c',hair:'short',hc:'#2a1a16',shirt:'#7ccf5a',pants:'#8a5a3c',shoe:'#3a2a24',pack:'#ff8a2f'},
 {skin:'#ffd0aa',hair:'bun',hc:'#c8502c',shirt:'#2fb8a8',pants:'#ffffff',shoe:'#ff5a8a',scarf:'#ffd23a'},
 {skin:'#6f4228',hair:'curly',hc:'#1a1010',shirt:'#ff7a3a',pants:'#2f4f9a',shoe:'#ffffff',glasses:0},
 {skin:'#e6ac80',hair:'messy',hc:'#8a8a9a',shirt:'#8a5cc8',pants:'#4a4a5a',shoe:'#2a2024',beard:'#9a9aaa'},
 {skin:'#ffd8b8',hair:'tails',tie:'#ff5a8a',hc:'#7a4424',shirt:'#ffffff',overall:'#3f7cf0',pants:'#3f7cf0',shoe:'#ffd23a'},
 {skin:'#c98a5c',hair:'spike',band:'#ffffff',hc:'#1f1414',shirt:'#e8203a',stripe:'#ffffff',sleeve:'#e8203a',pants:'#ffffff',shoe:'#2a2024'},
 {skin:'#ffd0aa',hair:'short',hc:'#e0a03a',shirt:'#e8203a',stripe:'#ffffff',sleeve:'#e8203a',pants:'#ffffff',shoe:'#2a2024'},
 {skin:'#e6ac80',hair:'bun',hc:'#4a2a1c',shirt:'#ffffff',sleeve:'#ffffff',pants:'#ffffff',shoe:'#ffffff'},
 {skin:'#8a5232',hair:'short',hc:'#1f1414',shirt:'#26263a',pants:'#26263a',shoe:'#15151c'},
 {skin:'#ffd8b8',hair:'curly',hc:'#e0682a',shirt:'#ff9ecb',sleeve:'#ffd8b8',pants:'#ff9ecb',shoe:'#ffffff'},
 {skin:'#c98a5c',hair:'messy',hc:'#2a1a16',shirt:'#5a7ad0',pants:'#5a7ad0',shoe:'#2a2024'}];
const FK=FKO.map((o,i)=>{const c=per({brow:o.hc,...o});if(i===10){for(let k=0;k<4;k++)mk(c.body,1.05+k*.17,.24,.8+k*.17,'#ffffff',0,-.05-k*.17,0,.08);mk(c.head,1.05,.9,.08,'#f4fbff',0,.5,-.56,.03);mk(c.head,1.0,.1,.9,'#ffffff',0,.98,0,.04);for(let k=0;k<5;k++)mk(c.head,.15,.15,.15,k%2?'#ff8fb8':'#ffffff',-.36+k*.18,1.02,.38,.05)}if(i===11||i===13){mk(c.tor,.3,.7,.03,'#ffffff',0,.5,.262,.01);mk(c.tor,.26,.12,.05,i===11?'#15151c':'#ffd23a',0,.78,.285,.02);if(i===11){mk(c.head,1.15,.07,1.1,'#15151c',0,.98,0,.03);mk(c.head,.8,.55,.76,'#15151c',0,1.28,0,.06)}}if(i===12){mk(c.body,1.1,.45,.75,'#ff9ecb',0,-.12,0,.08)}return add(L.crowdOf(c,18,i%3===1?{e:'happy',m:'open'}:i%3?{e:'open',m:'smile'}:{e:'happy',m:'smile'}))});L.SG.n=3;
const Ac=[He,La,Cr,Mo,Rd];Ac.forEach(c=>sc.add(c.root));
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
duM.forEach((m,i)=>{m.color.set(i?'#fff0dc':'#fffaf0');m.emissive.set('#ffffff');m.emissiveIntensity=.15});
let FLS=0,SPL=null;const CY={};
const talk=(t,a='open',b='o')=>t%.24<.14?a:b;
const dec=(x,w=50,d=8)=>x>0?Math.sin(x*w)*Math.exp(-x*d):0;
const PI=Math.PI,Q=PI/2,DOWN={L:[0,.08,-.15],R:[0,.08,-.15]};
const LP=(a,b,u)=>[0,1,2,3,4].map(i=>lp(a[i]||0,b[i]||0,u));
const P=(c,p)=>{c.pose({...DOWN,...p,f:(p.t||0)<1||p.nbk?p.f||{}:blink(p.t||0,p.f||{})});c.ptr.visible=c.pr.visible=false;c.kn.forEach(k=>{k.visible=!!p.kn;k.rotation.x=1.5+(p.kx||0)});c.legs.forEach((l,i)=>{l.visible=!p.nl;l.children[1].visible=l.children[2].visible=!p.kn;if(p.lg)l.rotation.x=p.lg[i];l.rotation.z=(p.sp||0)*(i?1:-1)});return c};
const UP=[-2.95,-.3,-.05],JOY={e:'happy',m:'open',by:.5},YELL={e:'wide',m:'yell',br:.6,by:.7};
/* lissage des poses (plan-séquence : pas de coupe pour cacher un changement de pose). fn(t) donne les réglages, h = demi-fenêtre en secondes */
const smo=(fn,t,h)=>{const c=fn(t);if(h<.005)return c;const o={...c},N=4,S=[];for(let i=-N;i<=N;i++)S.push(fn(t+h*i/N)||c);const av=f=>S.reduce((a,p)=>a+f(p),0)/S.length;
 for(const k of['x','y','z','ry','rx','rz','hx','hy','hz','lean','hop','sp','tw'])o[k]=av(p=>p[k]||0);
 for(const k of['L','R'])if(S.every(p=>p[k]))o[k]=[0,1,2,3,4].map(i=>av(p=>p[k][i]||0));if(S.some(p=>p.lg)&&c.walk==null)o.lg=[0,1].map(i=>av(p=>p.lg?p.lg[i]:0));return o};
/* k(t,a,b) : 0 à 1 entre a et b, adouci */
const k01=(t,a,b)=>ez((t-a)/(b-a)),on=(t,a,b)=>t>=a&&t<b;
/* chemin de la file : s=0 au seuil, négatif dehors (arrive de la gauche), positif dedans */
const walkP=s=>{const r=1.6,A=r*Q;if(s<-1-A){return[-r+(s+1+A),1+r,Q]}if(s<-1){const a=(-1-s)/r;return[-r+r*Math.cos(a),1+r*Math.sin(a),PI-a]}if(s<2.3)return[0,-s,PI];if(s<2.3+A){const a=(s-2.3)/r;return[-r+r*Math.cos(a),-2.3-r*Math.sin(a),PI+a]}return[-r-(s-2.3-A),-3.9,PI+Q]};
/* distance parcourue par la file : ruée, puis marche */
const SPD=t=>t<.22?1.5:t<1.2?lp(8.5,8,(t-.22)):lp(8,2.05,ez((t-1.2)/.6)),DT=[0];for(let i=1;i<60*48;i++)DT.push(DT[i-1]+SPD((i-.5)/60)/60);const Dq=t=>{const i=Math.max(0,t)*60,j=Math.floor(i);return lp(DT[j],DT[j+1],i-j)};
const TS=wt(6,'soccer')+.35,TW=wt(6.3,'wedding')+.15,TH=wt(6.6,'horse')+.3,TL=T0(8)-.95;
const dS=Dq(TS)+1.2,dW=Dq(TW)+1.2,dH=Dq(TH)+1.2,dL=Dq(TL),QU=[];
{seed(5);let d=1.35,k=0;const push=(v,d,o,s=1)=>QU.push({v,d,o,s,p:rr(0,6)});
 while(d<dL+46){const near=d>dS-1.9&&d<dH+3.0;if(!near)push([0,3,6,1,4,7,2,5][k%8],d,(k%2?1:-1)*rr(.05,.3),rr(.9,1.06));k++;d+=d<12?rr(.5,.62):rr(.72,.9);if(d>dL-.3&&d<dL+.5)QU.L=QU.length}
 for(let i=0;i<7;i++)push(8+i%2,dS-1.4+i*.52,i%2?.34:-.34,.97);
 push(10,dW-.55,.0,1);push(11,dW+.25,.0,1.03);push(12,dW+1.0,.34,1);push(13,dW+1.15,-.34,1)}
const SPEC=QU.length-11;
const queue=t=>{FK.forEach(f=>f.begin());const D=Dq(t),fast=SPD(t)>4;QU.forEach((q,i)=>{const s=D-q.d;if(s>8||s<-75)return;if(i<SPEC&&q.d>dL&&t>6.3)return;const[x,z,r]=walkP(s),c=Math.cos(r),n=Math.sin(r);let o=q.o*(s>-1.5&&s<1?.45:1);const run=i>=SPEC&&i<SPEC+7;
  FK[q.v].add1({x:x+c*o,z:z-n*o,ry:r,s:q.s,walk:q.p+(fast?t*24:D*3.3*(run?1.5:1)),wa:fast?1.3:run?1.25:.85,hop:fast?.12*Math.abs(Math.sin(t*16+q.p)):run?.1*Math.abs(Math.sin(t*9+i)):0,lean:fast?.22:run?.1:0,...(fast?{L:[-2.2+.5*Math.sin(t*22+q.p),.3],R:[-2.2-.5*Math.sin(t*22+q.p),.3]}:{})})});
 // visages contre la vitrine de gauche
 const SQ=[[-4.2,-.6,0,2],[-1.8,-.62,0,5],[-3.0,-.6,0,7],[-3.6,-.95,.75,1],[-2.3,-.95,.8,6],[-4.3,-1.2,1.1,3],[-1.7,-1.2,1.2,0],[-3.0,-1.1,1.5,4]];if(t>6&&t<XR)SQ.forEach(([x,z,y,v],i)=>{const a=k01(t,8.5+i*1.35,9.1+i*1.35);if(a>0)FK[v].add1({x:x+.03*Math.sin(t*3+i),y:y-1.4*(1-a),z:z-.3*(1-a),ry:.1*Math.sin(t*1.3+i),s:.98,rz:.12*Math.sin(i*2.1),L:[-2.5,.25],R:[-2.5,.25]})})};
/* fin : toute la boulangerie ressort en courant vers la porte de maman */
const XR=T0(15)-.1;
const exitRun=t=>{const e=1.5+(t-XR)*2.55;if(t<XR)return;for(let i=0;i<74;i++){const s=e-1.2-i*.155+.9*((i*7)%5)/5,o=((i*37)%19)/19;if(s<-1.4)continue;const z=1.7+o*2.3,k=cl((s-1.2)/3);let x,zz,r;if(s<1.3){x=((i%3)-1)*.32;zz=s*1.1;r=0}else{x=(s-1.3)*1.05+((i%3)-1)*.32;zz=lp(1.43,z,k);r=lp(.5,Q-.05,k)}const g=t*19+i*1.7;
  FK[i%14].add1({x,z:zz,ry:r,s:1,walk:g,wa:1.25,hop:.13*Math.abs(Math.sin(g*.7)),lean:.2,L:i%3?[-2.6+.4*Math.sin(g),.35]:[-1.2,.1],R:i%3===1?[-1.3,.1]:[-2.6-.4*Math.sin(g),.35]})}};
/* caméra : un seul plan, sans coupe. [instant, position, regard, champ vertical] */
const c8=T0(8),c9=T0(9),c10=T0(10),hur=wt(10,'hurry'),c11=T0(11),c12=T0(12),tk=wt(12,'takes'),c13=T0(13),c135=T0(13.5),c14=T0(14),c15=T0(15),Df=TM.dur;
const KY=[[-.35,[-1.4,5.2,9.0],[1.6,1.6,1.2],50],[0,[-.6,4.5,9.0],[1.75,1.6,1.2],47],[.55,[1.9,2.7,8.9],[2.2,1.45,1.2],46],[1.1,[3.6,1.9,8.5],[2.2,1.45,1.0],46],[1.8,[4.3,1.9,8.0],[2.1,1.6,.9],46],[T0(3)-.1,[4.9,2.0,7.6],[2.3,1.7,.6],46],[wt(3,'cake'),[3.9,2.0,8.4],[2.65,1.75,.3],46],[T0(4)-.3,[3.6,2.0,8.0],[2.6,1.8,.3],45],[T0(4)+.7,[2.9,2.0,7.0],[1.7,1.65,1.3],44],[T0(5)-.35,[3.2,2.1,7.0],[1.5,1.7,1.3],45],[T0(5)+.7,[6.9,3.0,7.0],[-1.7,1.9,1.4],60],[T0(5.5)+.55,[6.5,2.9,7.3],[-1.2,1.8,1.4],58],[T0(6),[4.6,2.2,8.6],[.9,1.6,1.2],48],[T0(6.6)-.2,[3.6,2.0,8.6],[.75,1.6,1.3],47],[TH+.5,[3.3,2.0,9.0],[1.0,1.8,1.0],47],[T0(7)+.1,[3.9,1.8,8.4],[2.3,1.5,.6],46],[T0(7.5)-.2,[4.4,1.7,7.9],[2.75,1.55,.4],46],[T0(7.5)+1,[4.3,1.6,7.5],[2.8,1.5,.4],46],[c8-.1,[4.4,2.5,9.0],[1.5,1.5,1.2],48],[c8+1.1,[4.6,2.9,9.8],[.7,1.6,1.4],50],[c9+.05,[3.8,2.6,8.4],[.6,1.6,1.9],49],[c9+1.3,[1.9,2.5,5.8],[-8,1.4,2.6],40],[c10+.2,[-2.6,2.1,5.3],[-13,1.3,2.6],38],[hur,[-4.6,1.9,5.9],[-11.2,1.35,2.5],42],[hur+1.0,[-1.0,2.0,7.0],[-7.3,1.4,2.3],46],[c11+.35,[3.0,1.9,7.6],[1.9,1.6,1.3],45],[c12-.3,[3.7,1.9,7.8],[2.4,1.65,.8],45],[tk,[3.8,1.95,8.0],[2.75,1.75,.2],45],[c12+1.9,[3.7,1.9,7.8],[2.6,1.7,.3],45],[c13+.1,[2.9,2.0,8.6],[1.5,1.5,1.3],46],[c13+1.5,[2.5,2.0,10.0],[2.1,1.5,2.2],45],[c135+.4,[2.3,1.9,9.8],[2.2,1.55,2.5],44],[c14-.5,[2.5,1.9,9.8],[2.35,1.6,2.5],45],[c14,[3.8,2.0,10.2],[3.7,1.7,2.4],46],[c14+.6,[7.2,2.3,11.2],[6.9,2.1,1.9],48],[c14+1.4,[10.4,2.6,11.6],[10.5,2.9,1.5],49],[c14+2.1,[12.4,2.5,10.8],[12.3,2.7,1.5],48],[c15-.1,[13.7,2.3,9.8],[12.5,2.0,1.5],47],[c15+.65,[16.7,2.5,7.6],[12.0,1.7,1.7],49],[c15+1.5,[18.2,2.9,5.2],[10.3,1.65,2.15],57],[Df+.2,[17.4,2.6,4.7],[10.9,1.7,1.95],56]].map(([t,a,b,f])=>[t,...a,...b,f]);
const camAt=t=>{let i=0;while(i<KY.length-2&&t>=KY[i+1][0])i++;const a=KY[i],b=KY[i+1],h=b[0]-a[0],u=cl((t-a[0])/h),tg=j=>{const p=KY[Math.max(0,j-1)],n=KY[Math.min(KY.length-1,j+1)];return(c)=>{const q=KY[j];if(j===0||j===KY.length-1)return(n[c]-p[c])/(n[0]-p[0]);const d0=(q[c]-p[c])/(q[0]-p[0]),d1=(n[c]-q[c])/(n[0]-q[0]);return d0*d1<=0?0:2*d0*d1/(d0+d1)}},m0=tg(i),m1=tg(i+1),u2=u*u,u3=u2*u;return[1,2,3,4,5,6,7].map(c=>(2*u3-3*u2+1)*a[c]+(u3-2*u2+u)*h*m0(c)+(-2*u3+3*u2)*b[c]+(u3-u2)*h*m1(c))};
/* instants du héros */
const PL=.26,FL=1.28,LD=1.62,FT=wt(7,'foot')-.15,SLP=T0(7.5)+1.15,UPB=SLP+.75,STEP=c8+1.35,BACK=c11-.55,GIVE=wt(13.5,'busy')+.55,RUN=c14-.35,ARR=c14+2.15,OPN=ARR+.1;
const A0=1.78;
const dA=t=>t<PL?lp(.75,1.7,ez(t/PL)):t<LD?1.7+.5*Math.sin(cl((t-PL)/(LD-PL))*PI)+.12*dec(t-PL,30,3):t<SLP?A0+.05*dec(t-LD,24,5)+.02*Math.sin(t*5):t<UPB?A0-.55*Math.sin(cl((t-SLP)/(UPB-SLP))*PI):t<c13+1.9?A0:lp(A0,.25,k01(t,c13+1.9,c13+3.2));
const dB=t=>lp(0,A0,bk(cl((t-OPN)/.35)))-.95*k01(t,Df-.75,Df+.15);
const HX=t=>{const v=D1.tip(dA(t));return[v.x+.7,v.z+.12]};
const lp5=h=>LP([-1.15,.18,-.55],[-.72,.42,-.62],h);const SAD={e:'open',m:'sad',br:1,by:.2},HOLDR=[-.55,.95,-.55];
let Hp=V(0,0,0);
function hero(t){const h=t<LD?0:Math.min(.1,(t-LD),Math.abs(t-SLP)<.35?.03:.1,t>ARR-.2&&t<ARR+.1?.06:.1),p=smo(heroP,t,h);P(He,{...p,t});Hp.set(p.x,p.y||0,p.z)}
function heroP(t){const a=dA(t),tip=D1.tip(a),[hx,hz]=HX(t),g=p=>p;
 if(t<PL){const u=ez(t/PL);return g({x:tip.x+.75,z:tip.z+.35,ry:-.75,rz:-.3*u,rx:-.1,L:LP([-1.6,-.5,-.2],[-1.9,.9,-.1],u),R:[-1.35,.35,-.25],lg:[-.5*u,.5*u],f:{...YELL,m:'o'}})}
 if(t<FL){const u=(t-PL),e=ez(u/.16),w=Math.sin(u*25),zr=lp(-.3,1.5,e)+.13*w;const R2=2.42,cx=Math.sin(-zr),cy=Math.cos(zr);// mains accrochées à la poignée
  const y=1.62+.14*Math.sin(u*17);return g({x:tip.x-cx*R2,y:Math.max(.05,y-cy*R2),z:tip.z+.22,rz:zr,ry:.12*w,L:[-3.0,.12,-.05],R:[-3.0,.12,-.05],lg:[.5*Math.sin(u*31),-.5*Math.sin(u*31)],sp:.16,hz:.12*w,f:{...YELL,mh:1.15}})}
 if(t<LD){const u=ez((t-FL)/(LD-FL));return g({x:lp(tip.x+2.35,hx,u),y:lp(1.45,0,u*u),z:lp(tip.z+.22,hz,u),rz:lp(1.5,0,u),L:LP([-2.95,-.32,-.05],[-.6,.9,-.3],u),R:LP([-2.95,-.32,-.05],HOLDR,u),f:{...YELL,mh:.9}})}
 const base={x:hx,z:hz,ry:-.3,R:HOLDR,L:[-.15,.15,-.3]};
 if(t<T0(3)-.1){const u=t-LD;return g({...base,hop:-.16*Math.abs(dec(u,12,5)),ry:-.1,hy:lp(.15,-.15+.25*Math.sin(u*5),ez(u/.4)),lean:.06,L:LP([-.6,.9,-.3],[-2.45,-.8,-.3],ez(u/.3)),f:{e:'wide',m:u<1?'yell':'wavy',mh:.6,br:.9,by:.6,gx:-.8}})}
 if(t<T0(4)-.15){const u=k01(t,T0(3)-.1,T0(3)+.3),l=t>wt(3,'last')?1:0;return g({...base,ry:lp(-.3,.25,u),hy:lp(-.5,.45+.25*Math.sin(t*2),u),L:LP([-.15,.15,-.3],[-1.1,.95,-.05],u),f:{e:l?'wide':'open',m:l?'yell':'sad',mh:.6,br:1,by:.4,gx:.7*u}})}
 if(t<T0(5)-.1){const r=wt(4,'rude'),lt=Math.sin(cl((t-wt(4,'just'))/(r-wt(4,'just')-.05))*PI),b=t>r-.1;return g({...base,R:LP(HOLDR,[-1.1,1.1,-.9],lt),hy:-.12+(b?.28*Math.sin((t-r)*15)*Math.exp(-(t-r)*2):0),L:[-.15,.15,-.3],f:b?{e:'wide',m:'grin',by:.5,br:.5,gx:-.8}:{e:lt>.4?'half':'open',m:'flat',gx:-.8*(1-lt)+.5*lt,br:.3}})}
 if(t<T0(5.5)-.1)return g({...base,ry:-.05,hy:.2,hx:.16*Math.max(0,Math.sin(t*7.5)),L:[-2.45,-.75-.2*Math.sin(t*11),-.25],f:{e:'happy',m:'grin'}});
 if(t<T0(6)-.1){const o=.5+.5*Math.sin((t-T0(5.5))*6.5);return g({...base,ry:-.15,lean:.12,hy:.18+.3*Math.sin((t-T0(5.5))*3),L:LP([-1.25,-.5,-.5],[-1.15,-1.0,-.05],o),f:{e:'wide',m:o>.5?'sad':'o',br:1,by:.4,gx:-.7}})}
 if(t<T0(6.6)-.1){const j=on(t,TS-.8,TS+1)?Math.abs(Math.sin(t*9)):0;return g({...base,ry:-.25,hy:-.2+.3*Math.sin(t*4),tw:.1*Math.sin(t*9)*(j?1:0),L:[-.35-.15*j,.3,-.9],hop:.05*j,f:{e:t>TW-.3?'wide':'open',m:t>TW-.3?'o':'wavy',br:.5,by:.4,gx:-.8}})}
 if(t<FT-.35)return g({...base,x:hx+.12*k01(t,TH-.5,TH),ry:-.35,hy:lp(-.55,.25,k01(t,TH+.55,TH+.85)),hx:-.15*(1-k01(t,TH+.5,TH+.8)),f:t>TH+.65?{e:'half',m:'flat',gx:.2}:{e:'wide',m:'flat',gx:-.9,gy:-.5,by:.5}});
 if(t<UPB){const u=k01(t,FT-.35,FT+.1),v=k01(t,T0(7.5)-.45,T0(7.5)+.3),f=k01(t,SLP,SLP+.16),b=k01(t,UPB-.32,UPB),w=Math.sin(t*21)*v*(1-f),rz=lp(lp(0,-.5,u),-.86,v);
  return g({x:lp(lp(hx,1.22,u),hx,b),y:lp(.1*u+.12*v,-.02,f)*(1-b)+.3*f*(1-b),z:lp(lp(hz,.72,u),hz,b),rz:lp(lp(rz,-1.5,f),0,b)+.02*w,ry:lp(-.3*(1-u),-.3,b),sp:.42*u*(1-f),lg:[.0,.15*w],L:LP(LP([-.3,.2,-.3],[-2.85+.12*w,-.15+.1*w,-.05],u),[-.4,.9,-.3],b),R:LP(LP(HOLDR,[-2.9-.12*w,-.2+.1*w,-.05],u),HOLDR,b),hz:.28*v*(1-f),hy:.3*v*(1-f),f:f>0?{e:'closed',m:'teeth',br:.7}:v>.5?{e:'wide',m:'teeth',gx:.8,br:.8,by:.4,bl:.7}:{e:'open',m:'wavy',gx:.8,br:.4}})}
 if(t<c9-.05){const s=k01(t,c8+.1,c8+.5),j=k01(t,c8+1.0,c8+1.2)*(1-k01(t,c9-.55,c9-.3));const m=k01(t,c9-.55,c9-.1);return g({...base,x:hx+.05,z:hz+.25*m,ry:lp(-.3,-.9,s)*(1-j)+.1*j,hy:lp(.4,-.35,s)*(1-j)+.35*Math.sin((t-c8)*5)*(1-j)*(1-m),hop:.3*Math.abs(Math.sin((t-c8-1)*9))*j,L:LP([-.3,.2,-.3],[-2.7,-.65,-.1],j),R:LP(HOLDR,[-2.7,-.65,-.1],j),f:j>.5?JOY:{e:'wide',m:s<.5?'wavy':'o',by:.5,gx:-.5}})}
 if(t<BACK+.1){const q=k01(t,hur-.1,hur+.2);return g({...base,ry:-.95,hy:-.35,lean:.08,f:{e:'wide',m:q>.5?'wavy':'flat',br:.6,by:.6,gx:-.7}})}
 if(t<c12-.2){const s=k01(t,wt(11,'hold')-.1,wt(11,'hold')+.35),l=Math.sin((t-BACK)*2.6);return g({...base,ry:lp(-.5,-.2,s),hy:t<wt(11,'hold')?(.7*Math.sin((t-BACK)*5.2)):lp(.2,-.3,s),hx:.18*s,R:HOLDR,L:LP([-.2,.15,-.3],[-.62,-.45,-.9],s),lean:.1*s,f:s>.5?{e:'closed',m:'sad',br:1}:{e:'wide',m:'wavy',br:.9,by:.4,gx:l>0?.8:-.8}})}
 if(t<c13+.35){const s=k01(t,tk-.35,tk),d=k01(t,tk+.75,tk+1.25);return g({...base,ry:lp(-.2,.5,s)*(1-d),hy:.55*s*(1-d),hx:.38*d,lean:.18*d,R:HOLDR,L:LP([-.62,-.45,-.9],LP([-1.35,.35,-.1],[-.05,.05,-.1],d),s),f:d>.5?{e:'closed',m:'sad',br:1,tear:cl((t-tk-1.2)/1)*.8}:{e:'wide',m:s>.5?'yell':'sad',mh:.65,br:1,wet:1,gx:.8*s}})}
 if(t<RUN){const u=k01(t,c13+.8,c13+1.2),m=k01(t,c13+1.25,c13+1.95),gv=k01(t,GIVE-.45,GIVE),j=k01(t,GIVE+.15,GIVE+.3);return g({x:lp(hx,2.95,m),z:lp(hz,2.75,m),ry:lp(-.2,-.95,m),walk:m>0&&m<1?t*14:null,hx:.38*(1-u),hy:lp(0,-.25,u),hop:.1*Math.abs(Math.sin((t-GIVE)*10))*j,R:LP(LP(HOLDR,[-.3,.2,-.3],m),[-.95,-.05,-.4],gv),L:LP([-.1,.05,-.2],[-.95,-.05,-.4],gv),f:gv>.6?{...JOY,wet:1}:{e:u>.5?'wide':'closed',m:u>.5?(t%2.1<.2?'flat':'o'):'sad',br:.8,by:.6*u,wet:1,gx:-.3}})}
 {const u=cl((t-RUN)/(ARR-RUN)),e=u<.12?u*u/.24:u-.06,x=lp(2.95,12.95,cl(e/.94)),z=2.75+.55*Math.sin(u*PI)-.55*k01(t,ARR-.5,ARR);
  if(t<ARR)return g({x,z,ry:lp(-.95,1.2,k01(t,RUN,RUN+.3)),walk:x*2.6,wa:1.2,hop:.06*Math.abs(Math.sin(x*2.6)),lean:.12,hy:-.35,L:[-.95,-.05,-.4],R:[-.95,-.05,-.4],f:JOY});
  const tp=D2.tip(dB(t)),o=k01(t,ARR,ARR+.3),h=k01(t,c15+.05,c15+.35),sl=k01(t,Df-.75,Df),fc=k01(t,c15+1.15,c15+1.5);return g({x:lp(12.95,tp.x+.72+.25*sl,o),z:lp(2.2,tp.z+.12,o),ry:lp(1.2,lp(lp(.25,-.55,h),.5,fc),o),hy:lp(-.35,lp(lp(.1,-.75,h),.32+.12*Math.sin(t*7),fc),o),lean:-.06*h,tw:0,R:LP(LP([-.95,-.05,-.4],HOLDR,o),[-1.0,.75,-.9],sl),L:lp5(h),hop:.04*Math.abs(dec(t-c15-.1,14,4)),f:h<.5?{e:'happy',m:'smile'}:{e:'wide',m:t>c15+1.2?'wavy':'yell',mh:.8,br:1,by:.7,gx:-.8*(1-k01(t,Df-1.15,Df-1))+.5*k01(t,Df-1.15,Df-1)*(t<Df-.55?1:-1.6)}})}}
/* gâteau : vitrine, gants violets, mamie, héros */
function cakeDo(t){let p=V(...S.CK);const tk0=tk-.1,l1=tk+1.35;gl2.forEach(g=>g.visible=false);plate.visible=false;
 if(t<l1){const i=k01(t,tk0-.35,tk0+.1),o=k01(t,tk0+.35,tk0+1.3);p.y+=1.15*ez(o/.7)+.0;p.z-=1.1*ez((o-.55)/.45);if(i>0)gl2.forEach((g,k)=>{const s=k?1:-1;g.visible=true;const up=lp(1.5,0,i);g.position.set(p.x+s*.66,p.y+.12+up*.7,p.z-.0-up*.5);g.rotation.set(-.9,0,s*-.12)});put(cake,p.x,p.y,p.z);if(o>=1)cake.visible=false;return}
 if(t<c13-.35){cake.visible=false;return}
 const la=mid(La),q=k01(t,GIVE-.1,GIVE+.25);la.y+=.06;if(q<1){const m=t>GIVE-.5?mid(He):la;p.copy(la).lerp(m,q)}else p.copy(mid(He));if(t>ARR){const h=hold(He,1),o=k01(t,ARR,ARR+.3);p.lerp(h.add(V(.16,-.04,.1)),o)}p.y-=.06;put(cake,p.x,p.y,p.z,0,.8);put(plate,p.x,p.y,p.z,0,.8)}
/* la dame : entre la première, ressort avec le gâteau */
function lady(t){if(t<2.4){const s=Dq(t)-.05,[x,z,r]=walkP(s);P(La,{t,x,z,ry:r,s:.95,walk:t*20,hy:t<.3?-.9:0,f:{e:'happy',m:'smile'}});bag.visible=true;return}
 if(t>c13-.4){const m=k01(t,c13-.35,c13+1.35),z=lp(-2.3,3.0,m),x=lp(0,1.45,ez((m-.45)/.55)),gv=k01(t,GIVE-.05,GIVE+.3),w=k01(t,GIVE+.5,GIVE+.8);P(La,{t,x,z,s:.95,ry:lp(0,.9,ez((m-.55)/.45))*(1-.35*w),walk:m<1?m*17:null,wa:.8,hz:.08*Math.sin(t*3),hy:-.2*gv,L:LP([-.95,-.05,-.4],LP([-.3,.1,-.5],[-2.6+.0,-.3-.3*Math.sin(t*10),-.2],w),gv),R:LP([-.95,-.05,-.4],[-.3,.1,-.5],gv),f:on(t,c135,GIVE+.1)?{e:'happy',m:talk(t,'open','smile')}:{e:'happy',m:'smile'}})}}
function crutP(t){const X0=-13.6,h=Math.max(0,t-hur+.05),S0=-1-1.6*Q,sx=X0+.55*Math.max(0,Math.min(t,hur)-c8-.6)+2.95*h-.2,s=(sx+1.6)+S0,[x,z,r]=walkP(s),f=h>0?1:0,p=f?h*13:t*3.2,k=Math.sin(p),sf=on(t,hur-1.15,hur+.05)?1:0;
 return{ps:s,sf,f0:f,h,k,r,x,z,ry:f||sf<1?r:r-.25,hop:.16*f*Math.abs(Math.sin(p*.5+.3)),lean:.16*f+.05,lg:[.45*k,-.85],hy:.3,L:[-.5+.4*k,.28,-.15],R:sf?[-2.7,-.35-.25*Math.sin(t*12),-.1]:[-.5+.4*k,.28,-.15],hz:.08*k*f,f:f?{e:'wide',m:'teeth',br:.7,by:.3}:{e:sf?'wide':'open',m:sf?'open':'smile',by:.3}}}
function crut(t){if(t<c8+.6||t>c13+.4)return;const p=smo(crutP,t,.09);if(p.ps>7.5)return;P(Cr,{...p,t});const q=cl((-p.R[0]-.95)/1.6);
 [0,1].forEach(i=>{const v=hold(Cr,i),c=crs[i],u=i?0:q;c.visible=true;c.position.set(v.x,v.y+lp(.48,-.1,u),v.z);c.rotation.order='YXZ';c.rotation.set(lp(-.25*p.k-.05,2.6,u),p.r,0)});if(p.f0){sweatOn(Cr,t);puff(V(p.x-.5,.03,p.z),(p.h*1.9)%1*.7,{r:.5,s:.12,n:8})}}
function horseDo(t){const D=Dq(t);let s=D-dH;if(t<T0(8)+1&&s>-26&&s<7.5){const[x,z,r]=walkP(s),[x2,z2]=walkP(s-1.0),a=Math.atan2(x-x2,z-z2);put(horse,(x+x2)/2,0,(z+z2)/2,a);horse.run(D*2.6);horse.position.y=.05*Math.abs(Math.sin(D*2.6));const d=k01(s,-1.9,-.9);if(s>-1)horse.n.rotation.x=.3+.5*d;P(Rd,{t,x:(x+x2)/2,z:(z+z2)/2,y:.95*.9+.5,ry:a,s:.9,sit:1,sp:.3,lg:[-.9,-.9],lean:.1+1.05*d,L:[-.9,.1,-.5],R:s<-1.2&&s>-5?[-2.4,.2,-.7]:[-.9,.1,-.5],hx:-.3*d,f:{e:'happy',m:'smile'}})}
 if(t>XR+.5){const g=(t-XR-.5),x=lp(-7,5.6,g/(Df-XR-.5)),z=4.5;put(horse,x,0,z,Q);horse.run(t*15);horse.position.y=.22*Math.abs(Math.sin(t*7.5));P(Rd,{t,x:x-.1,z,y:1.38+horse.position.y,ry:Q,s:.9,sit:1,sp:.3,lg:[-.9,-.9],lean:.2,L:[-.9,.1,-.5],R:[-2.7,-.3-.3*Math.sin(t*12),-.1],f:YELL})}}
const FLY=[[-1.6,4.2,1.2],[-.9,4.6,.4],[-2.2,5,.8],[-.4,5.6,-.2]];
shot(1,0,TM.dur+.2,(l,u,t)=>{const[px,py,pz,lx,ly,lz,f]=camAt(t);C([px,py,pz],[lx,ly,lz],f/1.27,t<1.4?.09*Math.sin(cl(t/1.2)*PI)+.03*dec(t-PL,38,6):0,1);SGN=-1;light('rue',cl(lx,-13,12),1.5,lz);rue.visible=true;rue.opp.visible=pz<14;rue.opp.children.forEach(m=>m.castShadow=false);
 put2(d1);d1.a(dA(t));put2(d2);d2.a(dB(t));queue(t);if(t>XR)exitRun(t);FK.forEach(f=>f.end());
 bag.visible=false;lady(t);crut(t);horseDo(t);hero(t);cakeDo(t);
 // maman à sa fenêtre
 P(Mo,{t,x:10.6,y:4.2,z:.42,s:.95,nl:1,hz:.1*Math.sin(t*5),hx:.15,hy:t>c15?-.5*k01(t,c15+.1,c15+.4):-.2,L:[-2.6,-.35-.3*Math.sin(t*9),-.15],R:[-2.6,-.35+.3*Math.sin(t*9),-.15],f:t>c15+.2?{e:'wide',m:'o',by:.6,gx:-.8}:JOY});
 // ballon attaché au héros
 {He.root.updateMatrixWorld(true);const a=V(.1,.72,-.3);He.tor.localToWorld(a);const fl=on(t,PL,FL)?1:0,v=V(a.x+.62,a.y+2.0+.06*Math.sin(t*2.3),a.z-.25);if(t<LD){const q=fl?ez((t-PL)/.15):t<PL?0:1-k01(t,FL,LD+.1);v.lerp(V(a.x+1.5,a.y+1.15+.18*Math.sin(t*23),a.z+.1),q)}if(t>RUN&&t<ARR+.3)v.x-=1.5*Math.sin(cl((t-RUN)/(ARR-RUN+.2))*PI);if(t>FT-.4&&t<UPB)v.lerp(V(1.6,3.9,.6),k01(t,FT-.4,FT)*(1-k01(t,UPB-.3,UPB)));balM.visible=true;balM.h.rotation.y=0;balM.yaw=Math.atan2(px-v.x,pz-v.z);balM.at(a,v,.07*Math.sin(t*1.9)+(fl?-.5:0))}
 // souffle de la ruée
 if(t>PL&&t<1.7){const q=t-PL;burst(V(.2,1.2,2.4),q,{n:22,w:2.6,up:3.8,s:1.1});puff(V(.4,.05,2.3),q,{r:2.2,s:.26});flyers.forEach((o,i)=>{const[vx,vy,vz]=FLY[i],y=1.2+vy*q-5*q*q;if(y<.06)return;put(o,-.4+vx*q,y+.9,2.0+vz*q,q*7+i);o.rotation.x=q*9})}
 if(on(t,LD,LD+.7))puff(V(Hp.x,.03,Hp.z),t-LD,{r:.9,s:.16});if(on(t,SLP+.1,SLP+.8)){puff(V(2.9,.03,.9),t-SLP-.1,{r:1.2,s:.2});}
 if(on(t,c8+.2,c9+1))for(let i=0;i<1;i++){const q=t-c8-.2;put(flyers[0],3-2.2*q,.12+.1*Math.abs(Math.sin(q*6)),3.4,q*3);flyers[0].rotation.x=q*5}
 // mercis
 const th=(a,x,y,z,c)=>{const q=(t-a);if(q>0&&q<.8)lab('THANKS!',x-.3*q,y+.5*q,z,cl(q/.14)*(q>.65?(.8-q)/.15:1),{sz:78,col:c})};const t5=wt(5,'says');th(t5-.35,-2.4,2.9,2.4,'#ffffff');th(t5,.1,3.0,1.2,'#7dff5a');th(t5+.6,-3.6,2.9,2.6,'#8fe6ff');th(TH+.05,-.4,3.5,1.6,'#ffffff');
 if(on(t,tk+1.05,c13))star3(t-tk-1.05,3.75,1.7,-.6);if(on(t,GIVE+.05,GIVE+.9))burst(V(2.4,2.1,2.9),t-GIVE-.05,{n:22,w:1.6,up:2.6,s:.8})});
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
