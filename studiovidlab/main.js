import * as T from 'three';import * as L from './lib.js';import * as S from './market.js';
const {B,G:Gp,mk,cl,lp,ez,eo,bk,sg,tex,sign,makeChar,MAT,rr,R,pick,seed,F}=L;
await document.fonts.load('40px LG');await document.fonts.ready;
const TM=await(await fetch('timing.json')).json();const W=1080,H=1920;
const ren=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});ren.setPixelRatio(new URLSearchParams(location.search).get('hq')?1.5:1);ren.setSize(W,H,false);ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.toneMapping=T.NeutralToneMapping;ren.setClearColor(0,0);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(40,W/H,.1,260);
const hemi=new T.HemisphereLight(),sun=new T.DirectionalLight(),fill=new T.DirectionalLight(),pt=new T.PointLight(0xffc070,0,14,1.6),pt2=new T.PointLight(0x9fd0ff,0,7,1.6);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-15,right:15,top:17,bottom:-15,near:1,far:90});sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;sun.shadow.radius=5;sc.add(hemi,sun,sun.target,fill,fill.target,pt,pt2);
const grad=(a,b,c)=>tex(8,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(.45,b);g.addColorStop(.75,c);x.fillStyle=g;x.fillRect(0,0,w,h)});
const PR={
 snow:{bg:grad('#3f97e8','#8ccaf6','#ffeedd'),fog:'#cfe6f8',sun:'#ffe9c4',si:2.5,sp:[-6,10,12],hs:'#dcecff',hg:'#e6d2cf',hi:1.35,a:.45,l:.9,f:.5,ex:.98},
 morn:{bg:grad('#5fa9e6','#a9d6f2','#ffe6c4'),fog:'#c9ddea',sun:'#ffe2b4',si:2.9,sp:[-6,14,12],hs:'#cfe6ff',hg:'#b99c86',hi:1.7,a:.12,l:.1,f:.45,ex:1},
 noon:{bg:grad('#3f97e8','#8ccaf6','#d8f0fb'),fog:'#b9dcf3',sun:'#fff3dc',si:3.0,sp:[6,15,12],hs:'#d8ecff',hg:'#b8a48e',hi:1.75,a:.08,l:.05,f:.45,ex:1},
 gold:{bg:grad('#5f9fe0','#ffc89a','#ffe3b0'),fog:'#ffd8ac',sun:'#ffd9a6',si:2.8,sp:[-6,12,13],hs:'#fff0e4',hg:'#b99a8e',hi:1.55,a:.5,l:.4,f:.9,ex:1},
 hall:{bg:grad('#3f97e8','#8ccaf6','#d8f0fb'),fog:'#ffe9c8',sun:'#fff0d8',si:2.5,sp:[-5,9,12],hs:'#ffffff',hg:'#f3cdb0',hi:1.9,a:.3,l:.6,f:.5,ex:1},
 eve:{bg:grad('#5f7fd0','#ffb98a','#ffe0a8'),fog:'#ffd2a4',sun:'#ffd4a0',si:2.7,sp:[-5,8,12],hs:'#fff8f0',hg:'#f0bfa0',hi:1.95,a:.5,l:1.6,f:.6,ex:1},
 dusk:{bg:grad('#1c2358','#57438f','#e08a86'),fog:'#6d5694',sun:'#a99cff',si:1.0,sp:[8,13,12],hs:'#8f8ae0',hg:'#5a4668',hi:1.35,a:1.5,l:3,f:.5,ex:1.08},
 room:{bg:grad('#20263f','#20263f','#20263f'),fog:'#20263f',sun:'#ffdcae',si:2.0,sp:[-4,9,8],hs:'#ffe9d0',hg:'#a87d62',hi:1.25,a:1.2,l:2.4,f:.35,ex:1},
 bed:{bg:grad('#20263f','#20263f','#20263f'),fog:'#20263f',sun:'#9fb4ff',si:.7,sp:[5,9,7],hs:'#9a94d8',hg:'#6a5070',hi:1.35,a:1.2,l:2.6,f:.25,ex:1.05},
 day:{bg:grad('#3f97e8','#8ccaf6','#d8f0fb'),fog:'#ffe6bd',sun:'#fff0d2',si:2.4,sp:[-4,8,10],hs:'#fff4e2',hg:'#d0a078',hi:1.7,a:.35,l:.6,f:.5,ex:1},
 evil:{bg:grad('#3a0f28','#a82b35','#ff8a4a'),fog:'#b8413c',sun:'#ff9a5a',si:2.8,sp:[-8,10,9],hs:'#ff9a90',hg:'#7a3048',hi:1.7,a:1.2,l:1.5,f:.4,ex:1}};
function light(n,tx,ty,tz){const p=PR[n];sc.background=p.bg;sc.fog.color.set(p.fog);sun.color.set(p.sun);sun.intensity=p.si;sun.target.position.set(tx,ty,tz);{const day=['morn','noon','gold','day','hall','eve','snow'].includes(n),sx=day?(tx>1?-1:tx<-1?1:-1)*Math.abs(p.sp[0]):p.sp[0],back=cam.position.z<tz?-1:1;sun.position.set(tx+sx*1.8,ty+p.sp[1]*1.8,tz+p.sp[2]*1.8*(day?back:1))};hemi.color.set(p.hs);hemi.groundColor.set(p.hg);hemi.intensity=p.hi;MAT.a.emissiveIntensity=p.a;MAT.l.emissiveIntensity=p.l;fill.intensity=p.f;fill.position.copy(cam.position);fill.target.position.set(tx,ty,tz);ren.toneMappingExposure=p.ex*1.1;night=p.a>1;pt.intensity=0;pt2.intensity=0}
let night=false;sc.fog=new T.Fog(0xffffff,40,230);


/* sets */
const add=o=>{sc.add(o);return o};
const mkt=add(S.makeMarket()),cake=add(S.makeCake()),purse=add(S.makePurse()),btn=add(S.makeButton()),milks=[...Array(12)].map(()=>add(S.makeMilk())),items=[...Array(12)].map((_,i)=>add(S.makeItem(i)));
const gum=add(new T.Mesh(new T.SphereGeometry(1,20,16),new T.MeshStandardMaterial({color:'#ff7fc0',roughness:.2})));
const basket=add(new T.Group());mk(basket,.9,.4,.6,'#e8443c',0,.2,0,.05);mk(basket,.96,.08,.66,'#c22f2a',0,.42,0,.03);mk(basket,.2,.5,.2,'#ffd23c',-.2,.5,0,.03);mk(basket,.24,.3,.24,'#4fc06a',.15,.5,.05,.06);
seed(5);const clouds=[];for(let i=0;i<14;i++){const b=new B();for(let k=0;k<5;k++)b.box(rr(-4,4),rr(-.6,.8),rr(-1.5,1.5),rr(3.5,6),rr(1.3,2.2),rr(2.5,4),'#ffffff',{r:.55});const o=b.build(false);o.traverse(m=>{if(m.isMesh){m.material=new T.MeshStandardMaterial({color:0xffffff,roughness:1,emissive:0xffffff,emissiveIntensity:.3,fog:false});m.receiveShadow=false}});o.position.set(rr(-46,46),rr(25,42),i%3?rr(-85,-50):rr(50,75));o.userData.x=o.position.x;sc.add(o);clouds.push(o)}
/* actors */
const SK='#e8b07e',HCc='#5a2a18';
const Hr=makeChar({skin:SK,shirt:'#35c26a',sleeve:'#ffffff',stripe:'#ffffff',pants:'#3a5fc0',shoe:'#ff5a3c',hair:'curly',hc:HCc,brow:'#3c1a0e',fr:1});
const Mo=makeChar({skin:SK,shirt:'#ff5a4a',sleeve:'#ff5a4a',scarf:'#ffd23c',pants:'#2f3f78',shoe:'#ffffff',hair:'bun',hc:HCc,brow:'#3c1a0e'});
const Nb=makeChar({skin:'#f3c9a4',shirt:'#38b6c8',pants:'#ffffff',shoe:'#d9782f',hair:'long',hc:'#e8b84a',brow:'#a87a24'});
const Gr=makeChar({skin:'#f0c39c',shirt:'#b678e0',apron:'#ffe3f0',pants:'#7a4fb0',shoe:'#5a3a7a',hair:'bun',hc:'#e4e4ec',brow:'#b8b8c4',glasses:1});
const Ca=makeChar({skin:'#c98a5c',shirt:'#ffd23c',sleeve:'#ffd23c',apron:'#2fae8f',pants:'#39425c',shoe:'#26304a',hair:'tails',tie:'#ff5f8f',hc:'#241815',brow:'#1b100d'});
const MC=[['long','#241815','#ff8f3a','#8f5a3a'],['bun','#c8602a','#4fc06a','#f3c9a4'],['curly','#1f1512','#ff6fa0','#6a3f28'],['long','#8a4a26','#3fa0e8','#f0bd92'],['tails','#e8b84a','#b678e0','#f3c9a4'],['afro','#241815','#ffd23c','#8f5a3a'],['bun','#2a1a14','#38c0b0','#d9a07a'],['long','#d9542e','#5f7fe8','#f6d0b0']];
const M=MC.map(([hair,hc,shirt,skin],i)=>makeChar({hair,hc,shirt,skin,tie:'#ff5f7a',scarf:i%3===0?'#ffffff':0,pants:['#3a4a80','#ffffff','#5a3a7a'][i%3],shoe:['#ff5f5f','#39425c','#ffd23c'][i%3],brow:hc}));
const X=[{hair:'cap',hat:'#ff3b30',hc:'#6a3a1c',shirt:'#ffffff',stripe:'#3fa0e8',pants:'#3a4a80',skin:'#c98a5c'},{hair:'short',hc:'#d9d9de',beard:'#f2f2f4',shirt:'#5fb0ff',pants:'#7a5a3a',skin:'#e8b090'},{hair:'spike',hc:'#2a1a14',band:'#ff4f5e',shirt:'#ff8f3a',hood:'#e07020',pants:'#39425c',skin:'#d9a07a'},{hair:'beanie',hat:'#b05fe0',hat2:'#8a3fc0',hc:'#5a2a18',shirt:'#ffd23c',hood:'#e8b020',pants:'#3a6fd0',skin:'#f0c39c'}].map(o=>makeChar({shoe:'#39425c',...o}));
const ALL=[Hr,Mo,Nb,Gr,Ca,...M,...X];ALL.forEach(c=>sc.add(c.root));
// doigts, et index levé pour « one second »
const fingers=(c,i)=>{const e=c.arms[i].e;for(let k=0;k<4;k++)mk(e,.062,.14,.13,c.o.skin,-.105+k*.07,-.5,0,.028);mk(e,.08,.17,.12,c.o.skin,(i?-1:1)*.19,-.4,0,.03).rotation.z=(i?1:-1)*-.6};
for(const c of[Hr,Ca]){fingers(c,0);fingers(c,1)}fingers(Mo,1);const idx=mk(Mo.arms[0].e,.1,.34,.12,SK,-.06,-.62,0,.04);mk(Mo.arms[0].e,.08,.17,.12,SK,.19,-.4,0,.03).rotation.z=.6;
// poches retournées : zéro dollar
const pock=[-1,1].map(s=>{const p=Gp(Hr.body,s*.44,.0,.1);mk(p,.1,.3,.24,'#ffffff',s*.09,-.12,0,.035).rotation.z=s*.35;return p});
const chM=['#f3c97e','#ffe0a0','#eebf72','#ffe9b8'].map(c=>new T.MeshStandardMaterial({color:c,roughness:.8})),chips=[...Array(40)].map((_,i)=>{const m=new T.Mesh(new T.BoxGeometry(rr(.08,.2),rr(.07,.16),rr(.08,.18)),chM[i%4]);m.castShadow=true;m.userData=[rr(-1,1),rr(.3,1),rr(-1,1),rr(3,9)];sc.add(m);return m});
const swM=new T.MeshStandardMaterial({color:'#6fd0ff',roughness:.2}),sweat=[...Array(6)].map(()=>{const m=new T.Mesh(new T.SphereGeometry(.055,10,8),swM);m.scale.y=1.4;sc.add(m);return m});
const duM=[.75,.5].map(o=>new T.MeshStandardMaterial({color:'#ffeec4',transparent:true,opacity:o,roughness:1,depthWrite:false})),dust=[...Array(44)].map((_,i)=>{const m=new T.Mesh(new T.SphereGeometry(1,12,9),duM[i%2]);m.userData=[rr(-12,12),rr(0,1),rr(.5,1.1),rr(-.8,.8)];sc.add(m);return m});
const burst=(p,l,o={})=>{const n=o.n||16,k0=o.k0||0;for(let i=k0;i<Math.min(40,k0+n);i++){const m=chips[i],[a,b,c,r]=m.userData,q=l*(o.sp||1);if(q<0||q>1.4)continue;m.visible=true;m.position.set(p.x+a*q*(o.w||1.3),Math.max(o.y0??.05,p.y+b*q*(o.up??2.6)-4.9*q*q),p.z+(c*.5+.6*(o.z??1))*q*(o.w||1.3));m.rotation.set(r*q,r*q*1.3,0);m.scale.setScalar(o.s||1)}};
const puff=(p,l,o={})=>{const d=o.d||.7,q=l/d;if(q<0||q>1)return;for(let i=(o.k0||0);i<(o.k0||0)+(o.n||12);i++){const m=dust[i%44],a=i*2.4;m.visible=true;m.position.set(p.x+Math.cos(a)*eo(q)*(o.r||.8),p.y+.1+q*.5*(i%3)*.5,p.z+Math.sin(a)*eo(q)*(o.r||.8)*.6);m.scale.setScalar(Math.max(.01,(o.s||.2)*(1+(i%3)*.4)*(1-q)))}};
/* timing */
const WD=[],ST={};TM.lines.forEach((l,i)=>{ST[l.shot]=i?l.start-.12:0;l.words.forEach(([w,a,e],j)=>WD.push({s:l.shot,w,a,b:j+1<l.words.length?l.words[j+1][1]:l.end+.22}))});
const wt=(s,k,n=0)=>{const q=WD.filter(w=>w.s===s&&w.w.toLowerCase().replace(/[^a-z]/g,'')===k)[n];if(!q)throw Error('word '+s+k);return q.a},T0=s=>ST[s];
let LABS=[];const lab=(txt,x,y,z,p,o={})=>{if(p>0)LABS.push({txt,v:new T.Vector3(x,y,z),p,...o})};
const V=(x,y,z)=>new T.Vector3(x,y,z);
const C=(a,b,f=40,r=0)=>{cam.position.set(...a);cam.up.set(0,1,0);cam.fov=f*1.15;cam.updateProjectionMatrix();cam.lookAt(...b);if(r)cam.rotateZ(r);cam.updateMatrixWorld()};
const mix=(a,b,u)=>a.map((v,i)=>lp(v,b[i],u)),mixA=(a,b,g)=>[0,1,2,3,4].map(i=>lp(a[i]||0,b[i]||0,g));
const blink=(t,f)=>((t%2.7)<.11&&(!f.e||f.e==='open'||f.e==='wide'))?{...f,e:'closed'}:f;
const put=(o,x,y,z,ry=0,s=1)=>{o.visible=true;o.position.set(x,y,z);o.rotation.set(0,ry,0);o.scale.setScalar(s);return o};
const hold=(c,i)=>{c.root.updateMatrixWorld(true);const v=V();c.arms[i].hold.getWorldPosition(v);return v},mid=c=>hold(c,0).add(hold(c,1)).multiplyScalar(.5);
const LAUGH={e:'happy',m:'open',by:.6},SHOCK={e:'wide',m:'o',br:.5,by:.8};

const sweatOn=(c,t)=>{sweat.forEach((m,i)=>{const q=(t*1.6+i/6)%1,s=i%2?1:-1,v=V(s*(.4+q*.5),.75+q*.5-q*q*1.1,.2);c.head.localToWorld(v);m.visible=true;m.position.copy(v)})};
const poseC=(c,p,rx,ry,rz,o)=>{const e=new T.Euler(rx,ry,rz,'YXZ'),v=V(0,1.3,0).applyEuler(e);c.pose({...o,x:p.x-v.x,y:p.y-v.y,z:p.z-v.z,rx,ry,rz})};
const SH=[];const shot=(id,a,b,f)=>SH.push({id,a,b,f});let LAB=null;
chM.forEach((m,i)=>m.color.set(['#ff5f5f','#ffd23c','#3fa0e8','#4fc06a'][i]));
const HS=.86,CZ=-3.65; // taille du héros, comptoir
const he=p=>{pock.forEach(q=>{const k=p.pk??1;q.visible=k>0;q.scale.setScalar(Math.max(.01,bk(k)))});Hr.pose({s:HS,y:.04,...p,f:p.nb?p.f:blink(p.t+.6,p.f||{})})};
const mo=p=>{idx.visible=!!p.one;Mo.pose({s:1.06,y:.04,...p,f:p.nb?p.f:blink(p.t+1.4,p.f||{})})};
const sky=t=>clouds.forEach(c=>{c.visible=true;c.position.x=c.userData.x+t*.8});
const Be=(t,x,y,z,d=0)=>{light('hall',x,y,z);mkt.visible=true;mkt.belt(d);sky(t)};
const cakeIn=(c,o={})=>{const h=o.one!=null?hold(c,o.one):mid(c);cake.visible=true;cake.position.set(h.x+(o.dx||0),h.y+(o.dy??-.1),h.z+(o.dz||0));cake.rotation.set(o.rx||0,o.ry??c.root.rotation.y,o.rz||0);cake.scale.setScalar(o.s||.74)};
const cakeOn=(x=-.95,z=CZ+.05,ry=Math.PI,s=.95)=>{cake.visible=true;cake.position.set(x,1.22,z);cake.rotation.set(0,ry,0);cake.scale.setScalar(s)};
// articles posés sur le tapis, emportés vers la caisse ; d : distance parcourue
const flow=(d,o={})=>items.forEach((m,i)=>{if(i<(o.k0||0)||i>=(o.n??9))return;const L=11.8,z=9.3-((d+i*2.63)%L),x=(o.x||[-1.05,1.02,-.9,1.1])[i%4];m.visible=true;m.position.set(x,.05,z);m.scale.setScalar(1);m.rotation.set(m.userData.r?-d*4:0,i*1.3,0);if(i%4===2){m.rotation.set(-d*4,0,0)}});
const milkIn=(k,c,i,o={})=>{const h=hold(c,i),m=milks[k];m.visible=true;m.position.set(h.x,h.y-.2+(o.dy||0),h.z);m.rotation.set(0,c.root.rotation.y,o.rz||0);m.scale.setScalar(o.s||1)};
const cash=(t,o={})=>Ca.pose({x:.55,z:-5.0,s:1.05,t,L:[-.2,.1,-.4],R:[-1.35,.05,-.15],...o,f:blink(t+.3,o.f||{e:'half',m:'flat',br:-.4})});
const run=(t,w=20,a=1)=>{const s=Math.sin(t*w);Hr.legs[0].rotation.x=s*.95*a;Hr.legs[1].rotation.x=-s*.95*a};
/* 1 : le tapis l'entraîne vers la caisse, une orange le fait trébucher, le gâteau s'envole */
const TR=.24,CT=1.02;
shot(1,0,T0(1.5),(l,u,t)=>{const af=l-CT,sh=af>0?Math.sin(af*55)*.05*Math.exp(-af*8):0;C([1.15+sh-u*.25,2.25+sh,7.0-u*.5],[.1,1.45,.4],44);const d=l*5.2;Be(t,0,1,1.5,d);flow(d,{k0:0,n:9,x:[-1.15,1.12,-1.1,1.15]});cash(t,{L:[-1.5,.15,-.1],R:[-1.5,.15,-.1],lean:.15,f:{e:'half',m:'grin',br:-.8}});
 const fl=l>TR&&l<CT,q=cl((l-TR)/(CT-TR));let z=2.5-Math.min(l,1.1)*1.35-Math.max(0,l-1.1)*.5;
 const f=l<TR?{e:'wide',m:'teeth',br:.9}:fl?{e:'wide',m:'shout',br:.9,by:.7,gy:-.5}:{e:'wide',m:'wavy',br:1};
 if(l<TR)he({z,t,nb:1,pk:0,lean:.16,L:[-.85,-.1,-.55],R:[-.85,-.1,-.55],f});
 else if(fl){const a=Math.sin(q*Math.PI);he({z,y:.04+a*.5,rx:a*.28-.1*q,rz:.22*Math.sin(q*6.3),t,nb:1,pk:0,lean:.3*q,L:[-2.4+q*.9,.7*a,-.2],R:[-2.4+q*.9,.7*a,-.2],hx:-.35*a,f})}
 else he({z,t,nb:1,pk:0,lean:.38*Math.exp(-af*3)+.18,hop:-.1*Math.exp(-af*7),L:[-.7,-.1,-.5],R:[-.7,-.1,-.5],f});
 run(l+.06,24,fl?1.15:1);
 if(fl){const h=mid(Hr);cake.visible=true;cake.scale.setScalar(.78);const a=V(0,1.1,z+.75),e=h;cake.position.set(lp(a.x,e.x,q)+Math.sin(q*Math.PI)*.25,lp(a.y,e.y,q)+Math.sin(q*Math.PI)*1.6,lp(a.z,e.z,q)+Math.sin(q*Math.PI)*.3);cake.rotation.set(Math.sin(q*Math.PI)*.5,q*Math.PI*2,-Math.sin(q*Math.PI*2)*.6)}else cakeIn(Hr,{rz:Math.sin(l*30)*.07,dz:.08});
 const or=items[2],k=l-TR;or.visible=true;or.scale.setScalar(1.5);if(k<0)or.position.set(.2,.05,z+.35-k*6);else or.position.set(.2+k*2.6,.05+Math.max(0,Math.sin(Math.min(1,k/.6)*Math.PI))*1.5,z+.4+k*3);or.rotation.set(l*9,0,l*7);
 puff(V(0,0,z-.2),(l*3)%.5,{r:.8,n:10,s:.13,d:.5});if(af>0)burst(V(0,.1,z),af,{n:10,s:.6,up:1.4})});
/* 1.5 : le gâteau de papa, les poches vides */
const ZR=wt(1.5,'zero')-T0(1.5)-.08;
shot(1.5,T0(1.5),T0(2),(l,u,t)=>{const v=ez(u);C([-.6+v*.15,2.1,6.0-v*.35],[lp(.06,.32,v),1.28,1.2],39);const d=l*3+10;Be(t,0,1,1.2,d);flow(d,{x:[-1.15,1.12,-1.2,1.2]});cash(t,{f:{e:'half',m:'flat',br:-.8}});const k=(l-ZR)/.2,g=ez(k);
 he({x:.05,z:1.2,t,pk:cl(k),walk:t*13,wa:.7,L:mixA([-.8,-.1,-.6],[-1.2,.75,-.55],g),R:mixA([-.8,-.1,-.6],[.1,.75,-.95],g),hy:-.1*g,hz:.1*g,f:l<ZR?{e:'open',m:'wavy',br:.7,gx:.2,gy:.5}:{e:'wide',m:'wavy',br:1}});
 if(g<=0)cakeIn(Hr,{dz:.08});else{const h=hold(Hr,1);const a=mid(Hr);cakeIn(Hr,{one:1,dx:(a.x-h.x)*(1-g)+.05*g,dz:.08,dy:.0,s:.74})}});
/* 2 : maman s'en va, un doigt levé */
shot(2,T0(2),T0(3),(l,u,t)=>{const fx={x:[-1.15,-1.2,-1.1,-1.2],n:6};const v=ez(u);C([lp(1.5,1.2,v),3.35,lp(-3.6,-3.2,v)],[-.1,1.35,6],43);const d=l*3.4+16;Be(t,0,1,4,d);flow(d,fx);const z=lp(4.3,10.5,Math.pow(u,.9));mo({x:-.45,z,ry:Math.PI-.1*Math.sin(t*3),one:1,t,walk:t*15,wa:.9,R:[-.35,2.75+.12*Math.sin(t*14),0],L:[-.6-Math.sin(t*15)*.5,.15,-.8],f:{e:'happy',m:'open',by:.4}});
 he({x:.95,z:2.0-u*.4,ry:-.35,t,walk:t*15,wa:.9,L:[-1.3,.05,-.4],R:[-1.7,.15,-.05],hy:-.1,f:SHOCK});cakeIn(Hr,{one:1,dx:-.2,dz:.15});
 M[3].pose({x:-4.6,z:9.2,ry:1.2,t,L:[-.8,.1,-.6],R:[-1.2,.1,-.3]});X[1].pose({x:4.4,z:9.4,ry:-2.2,t,L:[-1.1,.1,-.4]})});
/* 3 : une mamie passe devant */
const hs=(t,o={})=>{he({x:.85,z:1.0,ry:Math.PI-.35,t,walk:t*12,wa:.6,L:[-1.0,.05,-.5],R:[-.9,.9,-.3],...o});cakeIn(Hr,{one:1,dx:.15,dz:-.12,ry:Math.PI-.2})};
shot(3,T0(3),T0(3.5),(l,u,t)=>{C([-1.2+u*.3,2.9,-5.6],[.2,1.2,1.8],41);const d=l*3.6;Be(t,0,1,1,d);flow(d,{x:[-1.25,1.25,-1.25,1.25],n:7});const z=4.8-l*3.1;hs(t,{hy:l>.5?.45:-.1,f:{e:'happy',m:'grin'}});Gr.pose({x:-.45,z,ry:Math.PI-.1,s:.92,y:.04,t,L:[-1.1,-.1,-.7],R:l>.55?[-.5,2.3+.25*Math.sin(t*12),0]:[-1.1,-.1,-.7],hy:-.25,f:{e:'happy',m:'open'}});const h=hold(Gr,1);basket.visible=true;basket.position.set(h.x+.1,h.y-.3,h.z-.1);basket.rotation.set(0,0,0);basket.scale.setScalar(.8)});
/* 3.5 : puis tout le monde */
shot(3.5,T0(3.5),T0(4),(l,u,t)=>{C([-.7,3.2,-6.0-u*.25],[.2,1.2,2.0],42);const d=l*10+5;Be(t,0,1,1,d);[X[0],M[0],X[2],M[5],X[1],M[4],X[3],M[1]].forEach((c,i)=>{const z=7.6+i*1.5-l*6.3;if(z<-2.7)return;c.pose({x:-.5+(i%2)*.3,z,y:.04+Math.abs(Math.sin(t*7+i))*.12,ry:Math.PI,rz:Math.sin(t*9+i)*.07,t:t+i,lean:-.1,L:[-1.2,.1,-.6],R:i%3?[-1.2,.1,-.6]:[-2.8,.2,-.1],f:i%2?{e:'happy',m:'open'}:{e:'open',m:'grin'}});if(i%3)milkIn(i,c,0)});
 hs(t,{x:1.12,ry:Math.PI-.35+Math.sin(l*16)*.25,tw:Math.sin(l*16)*.2,hy:Math.sin(l*13)*.5,R:[-2.2,.6,-.3],f:{e:'wide',m:'wavy',br:.9,gx:Math.sin(l*13)}});puff(V(-.3,0,1),(l*4)%.5,{r:1,n:12,s:.14,d:.5})});
/* 4 : plus personne, il freine des deux pieds */
shot(4,T0(4),T0(5),(l,u,t)=>{C([-1.35+u*.15,2.75,-6.9],[.2,1.35,-.4],43);const d=l*5;Be(t,0,1,0,d);cash(t,{L:[-1.5,.1,-.1],R:[-1.5,.1,-.1]});const z=lp(3.4,-1.9,Math.pow(u,.85));he({x:-.35,z,ry:Math.PI,rx:-.32,y:.06,t,nb:1,L:[-.9,.0,-.5],R:[-.9,.0,-.5],rz:Math.sin(l*40)*.02,f:{e:'wide',m:'teeth',br:1}});Hr.legs[0].rotation.x=-.55;Hr.legs[1].rotation.x=-.42;cakeIn(Hr,{dz:-.08,dy:-.02});puff(V(-.35,0,z-.5),(l*4)%.42,{r:.7,n:14,s:.17,d:.42})});
/* 5 : la caissière */
const FO=wt(5,'forty')-T0(5)-.05;
shot(5,T0(5),T0(5.5),(l,u,t)=>{C([-.15,2.4,-.6-u*.3],[.55,1.75,-5],39);Be(t,0,1,-4);cakeOn(-.75,CZ+.05,0);const p=l>FO,k=(l-FO)/.18;cash(t,{R:p?mixA([-.2,.1,-.4],[-1.5,-.05,-.0],bk(k)):[-.2,.1,-.4],hx:p?.05:-.06,f:p?{e:'half',m:l%.3<.17?'open':'flat',br:-.7}:{e:'half',m:'o',br:-.3}});if(!p){const v=V(0,.2,.42),r=.05+.3*ez(l/FO);v.z+=r;Ca.head.updateWorldMatrix(true,false);Ca.head.localToWorld(v);gum.visible=true;gum.position.copy(v);gum.scale.setScalar(r)}});
/* 5.5 : il a un bouton */
const cz=(t,o={})=>he({x:-.05,z:-2.35,ry:Math.PI,t,...o});
shot(5.5,T0(5.5),T0(6),(l,u,t)=>{const v=ez(u);C([-.1,2.4,-7.3+v*.4],[.12,1.5,-2.5],36);Be(t,0,1,-2);cakeOn(.98);const g=bk(l/.25);cz(t,{L:[-.4,.1,-.3],R:mixA([-.2,.1,-.6],[-1.75,-.12,-.05],g),hz:.09,f:l<.55?{e:'open',m:'grin',br:.6}:{e:'wide',m:'grin',br:1,gx:l%.5<.25?.6:-.6}});const h=hold(Hr,0);btn.visible=true;btn.position.set(h.x,h.y+.3,h.z-.06);btn.rotation.set(0,Math.PI+Math.sin(l*7)*.35,0);btn.scale.setScalar(1.05)});
/* 6 : partir sans le gâteau ? */
shot(6,T0(6),T0(6.5),(l,u,t)=>{const v=ez(u);C([lp(-1.5,-1.3,v),2.75,-7.5],[.12,1.45,-2.9],38);Be(t,0,1,-3);const p=ez(u)*.45;cakeOn(.35+p*.3,CZ+.1-p,Math.PI);cash(t,{x:1.0,ry:-.25,L:[-1.45,.0,-.25],R:[-1.45,.25,-.2],f:{e:'half',m:'flat',br:-.7}});const r=l>wt(6,'run')-T0(6)-.25;cz(t,{x:-.35-(r?.25:0),ry:Math.PI-(r?.5:-.25),hy:r?-.55:.3,lean:r?.05:.15,L:r?[-.3,.35,-1.2]:[-1.3,-.05,-.3],R:r?[-.6,.3,-1.2]:[-.3,.1,-.4],f:r?{e:'wide',m:'wavy',br:.9,gx:.8}:{e:'open',m:'sad',br:1,wet:1,gx:-.4,gy:.6}});if(r){Hr.legs[0].rotation.x=-.5;Hr.legs[1].rotation.x=.4}});
/* 6.5 : la honte de sa vie */
const EB=wt(6.5,'embarrassing')-T0(6.5);
const teens=(t,o={})=>{X[2].pose({x:-1.05,z:-.2,s:.9,y:.04,ry:Math.PI-.3,t,L:[-1.0,-.35,-1.5],R:[-1.0,-.35,-1.5],hz:.08,f:{e:'half',m:'grin',br:-.3},...o});X[3].pose({x:1.15,z:-.3,s:.9,y:.04,ry:Math.PI+.3,t:t+1,L:[-1.0,-.35,-1.5],R:[-1.0,-.35,-1.5],hz:-.08,f:{e:'half',m:'flat',br:-.3},...o})};
shot(6.5,T0(6.5),T0(7),(l,u,t)=>{const v=ez(u);C([lp(.3,.1,v),2.45,lp(-7.4,-6.6,v)],[0,1.5,-2.3],37);Be(t,0,1,-2);teens(t);cakeOn(.98);const b=ez((l-EB-.3)/.6);cz(t,{br:.1*b,L:[-.2-.5*b,.15+.5*b,-.6-b],R:[-.2-.5*b,.15+.5*b,-.6-b],hx:.22*(1-b)-.12*b,hy:l<EB?.25*Math.sin(l*5):0,f:b<.3?{e:'open',m:'wavy',br:1,bl:.7,gx:Math.sin(l*5)}:{e:'closed',m:'flat',br:-.5,bl:1}})});
/* 7 : MOMMY */
const MM=wt(7,'mommy')-T0(7)-.04;
shot(7,T0(7),T0(8),(l,u,t)=>{const im=l-MM,k=im>0?eo(im/.12):0,sh=im>0?Math.sin(im*70)*.06*Math.exp(-im*2.4):0;C([.05+sh,lp(2.4,2.1,k)+sh,lp(-6.4,-7.0,k)],[0+sh,lp(1.55,1.62,k),-2.3],lp(34,41,k));Be(t,0,1,-2);teens(t,im>0?{f:SHOCK,rx:.14*k,L:[-2.4,.9,-.8],R:[-2.4,.9,-.8]}:{});cakeOn(.98);cz(t,{nb:1,br:im>0?-.04:.1,lean:im>0?.12:-.1,L:im>0?[-2.2,.5,-1.7]:[-.7,.6,-1.6],R:im>0?[-2.2,.5,-1.7]:[-.7,.6,-1.6],hx:-.22*k+(im>0?Math.sin(l*50)*.02:0),f:im>0?{e:'closed',m:'shout',br:.7,bl:1}:{e:'closed',m:'flat',br:-.4,bl:1}});
 if(im>0){burst(V(-1.9,1.2,-1),im,{n:18,w:1.8,up:3.4,s:1.3,z:0});burst(V(1.9,1.2,-1),im,{n:18,k0:18,w:1.8,up:3.6,s:1.3,z:0})}});
/* 8 : toutes les mamans arrivent, du lait dans les mains */
shot(8,T0(8),T0(8.5),(l,u,t)=>{const sh=Math.sin(l*44)*.03*(u+.3);C([-.55+sh,3.1+sh,-6.4],[.05,1.3,2.6],43);Be(t,0,1,2);he({x:.95,z:-1.7,ry:-.25,t,L:[-.3,.4,-.5],R:[-.3,.4,-.5],f:SHOCK});
 [[0,0,-.2],[1,1.6,.85],[2,2.6,-.75],[3,3.9,.4],[4,2.4,-3.95],[5,3.4,3.95],[6,5.4,-.5],[7,6.0,.9]].forEach(([i,dz,x],k)=>{const z=9.6+dz-l*5.4,s=t*19+i*1.7;M[i].pose({x,z,y:.04+Math.abs(Math.sin(s))*.14,ry:Math.PI+(x<-2?-.12:x>2?.12:0),rz:Math.sin(s)*.06,lean:.22,walk:s,wa:1.25,t:t+i,L:[-2.5+.3*Math.sin(s),.25,-.1],R:i%2?[-1.6,.2,-.3]:[-2.5-.3*Math.sin(s),.25,-.1],f:{e:'wide',m:i%3?'shout':'open',br:.6}});milkIn(i,M[i],1,{dy:.2});if(i<4)puff(V(x,0,z+.4),(l*3+i*.13)%.5,{r:.7,n:10,k0:i*11,s:.2,d:.5})})});
/* 8.5 : sauf la mienne */
const RG=[[0,-1.25,-1.1,1.1],[1,1.2,-1.2,-1.1],[2,-.85,.25,.35],[3,.75,.2,-.35],[4,-.05,1.0,0]];
const ring=(t,o={})=>RG.forEach(([i,x,z,a],k)=>{const c=M[i];c.pose({x:x*(o.w||1),z:z+(o.dz||0),y:.04,ry:Math.PI+Math.atan2(x,(z+1.7)*1.4)*.8,t:t+i*.6,lean:.1,L:[-1.5+.1*Math.sin(t*5+i),-.05,-.15],R:[-.5,.1,-.7],hz:.08*Math.sin(t*3+i),f:{e:i%2?'open':'happy',m:(t*3+i)%1<.5?'open':'smile',br:.5},...(o.p?.[i]||{})});if(!o.nm)milkIn(i,c,1)});
shot(8.5,T0(8.5),T0(8.7),(l,u,t)=>{C([.45,4.2,-7.7+u*.3],[0,1.25,-1.5],39);Be(t,0,1,-1.5);ring(t,{w:1.12});cakeOn(1.25);he({x:0,z:-2.0,ry:Math.PI+Math.sin(l*4.2)*.6,hy:Math.sin(l*4.2-.4)*.5,t,L:[-.2,.1,-.4],R:[-.2,.1,-.4],f:l<.55?{e:'wide',m:'flat',br:.6,gx:Math.sin(l*8)}:{e:'open',m:'sad',br:1}})});
/* 8.7 : elle papote */
shot(8.7,T0(8.7),T0(9),(l,u,t)=>{C([.35-u*.2,2.25,5.0],[.0,1.6,11],37);Be(t,0,1,11);const y=t%.24<.13;mo({x:-.72,z:11,ry:Math.PI-.6,t,L:[-.9+.3*Math.sin(t*9),.15,-1.2],R:[-.6,.35+.2*Math.sin(t*7),-1.5+.3*Math.sin(t*9)],hz:.07*Math.sin(t*6),f:{e:l>.8?'happy':'open',m:y?'open':'grin',by:.5}});milkIn(0,Mo,1);Nb.pose({x:.78,z:11.1,ry:Math.PI+.6,t,L:[-1.0,.1,-1.1],R:[-1.9,-.25,-1.6],hx:-.12+.08*Math.sin(t*13),f:{e:'happy',m:'open'}})});
/* 9 : à envoyer */
shot(9,T0(9),T0(10),(l,u,t)=>{const v=ez(u);C([lp(-.3,.0,v),2.6,lp(-7.8,-7.3,v)],[0,1.55,-2.2],38);Be(t,0,1,-2);cakeOn(1.12);const s=Math.sin(t*15);
 ring(t,{w:.98,dz:-.45,p:{0:{x:-1.08,z:-2.2,ry:Math.PI-.75,L:[-.5,.1,-.6],R:[-1.62+s*.07,-.18,-.12],lean:.14},1:{x:1.12,z:-2.1,ry:Math.PI+.75,R:[-.5,.1,-.6],L:[-2.05+s*.06,-.12,-.15],lean:.1}}});
 cz(t,{x:0,z:-2.3,hz:s*.035-.03,L:[-.1,.06,-.15],R:[-.1,.06,-.15],f:{e:'half',m:'flat',br:.3,bl:.8,gx:l>1.2&&l<1.7?.7:0}})});
/* 10 : la voilà, elle ouvre son sac */
const OV=wt(10,'over')-T0(10),OP=wt(10,'opened')-T0(10);
shot(10,T0(10),T0(10.5),(l,u,t)=>{const v=ez(u);C([lp(-.5,-.2,v),2.8,lp(-8.6,-8.1,v)],[-.05,1.45,-2.3],40);Be(t,0,1,-1.5);cakeOn(-1.15);const q=eo(l/OV),z=lp(5.5,-2.35,q),r=q<.97;[2,3,4].forEach((i,k)=>M[i].pose({x:[-1.1,-.15,1.5][k]*1.05,z:.7+k%2*.4,y:.04,ry:Math.PI,t:t+i,hop:Math.abs(Math.sin(t*8+k))*.12,L:[-2.5,.3,-.3],R:[-2.5,.3,-.3],f:LAUGH}));
 const op=ez((l-OP)/.25);mo({x:.72,z,ry:Math.PI+(r?0:.1),t,walk:r?t*20:null,wa:1.2,lean:r?.2:.12,L:r?[-2.4,.3,-.2]:[-1.3,-.1,-.3],R:r?[-1.2,.2,-.8]:[-1.35-.35*op,-.1,-.3],hx:r?0:.22,f:r?{e:'wide',m:'open',br:.6}:{e:'happy',m:'open'}});if(!r)puff(V(.72,0,-2),l-OV*.8,{r:1.1,n:16,s:.2,d:.6});
 purse.visible=true;if(l<OV){const h=hold(Mo,0);purse.position.set(h.x,h.y-.4,h.z)}else purse.position.set(.95,1.22,CZ+.1);purse.rotation.set(0,Math.PI,0);purse.scale.setScalar(.85);purse.flap.rotation.x=-2.7*op;
 if(r)milkIn(0,Mo,1,{dy:.2});else{milks[0].visible=true;milks[0].position.set(1.75,1.22,CZ+.1);milks[0].rotation.set(0,Math.PI,0);milks[0].scale.setScalar(1)}
 cz(t,{x:-.4,hop:Math.abs(Math.sin(t*9))*.12*(l>OV*.6?1:0),hy:l<OV?.3:-.45,ry:Math.PI,L:l>OV*.6?[-2.6,.35,-.2]:[-.2,.1,-.3],R:l>OV*.6?[-2.6,.35,-.2]:[-.2,.1,-.3],f:l>OV*.6?LAUGH:{e:'wide',m:'o',br:.6}})});
/* 10.5 : one second. Le tapis repart. Coupe */
const EN=TM.dur,ON=wt(10.5,'one')-T0(10.5)-.05,GO=wt(10.5,'second')-T0(10.5)+.3;
shot(10.5,T0(10.5),EN+1,(l,u,t)=>{const D=EN-T0(10.5),g=l-GO,gg=Math.max(0,g),v=ez(l/D),sh=g>0?Math.sin(g*50)*.03:0;C([lp(-.1,.1,v)+sh,2.65+sh,lp(-8.1,-7.3,v)],[.2,1.5,-2.3],41);Be(t,0,1,-2,gg*5);
 const cg=ez(gg/.22);if(g<=0)cakeOn(-1.02);purse.visible=true;purse.position.set(.95,1.22,CZ+.1);purse.rotation.set(0,Math.PI,0);purse.scale.setScalar(.85);purse.flap.rotation.x=-2.7;
 const o=l>ON,k=bk((l-ON)/.2);if(g<0)mo({x:.45,z:-2.35,ry:Math.PI-(o?.12:0),t,nb:1,one:o,L:[-1.3,-.1,-.3],R:o?mixA([-1.5,-.1,-.3],[-.25,2.85,-.0],k):[-1.5+.18*Math.sin(l*20),-.1,-.3],hx:o?-.05:.32,hy:o?.25:0,f:o?{e:'open',m:l%.28<.16?'open':'grin',br:.8,by:.4,gx:-.5}:{e:l<.3?'open':'wide',m:l<.3?'smile':'flat',br:l<.3?0:.6,gy:.9}});
 else mo({x:.5+gg*.6,z:-2.35+gg*gg*7+gg*1.5,ry:ez(gg/.15)*1.0*-Math.PI+Math.PI+.1,one:1,t,walk:t*22,wa:1.3,lean:.2,R:[-.3,2.7,0],L:[-.8,.2,-1],f:{e:'happy',m:'open'}});
 he({x:-.55+cg*.2,z:-2.35+cg*.5,ry:Math.PI,t,nb:1,walk:g>0?t*26:null,wa:1.1,hy:g>0?(g<.4?.6*(1-ez((g-.25)/.15)):0):(o?-.5:-.4),L:g>0?[-.95,-.05,-.4]:[-.3,.1,-.5],R:g>0?[-.95,-.05,-.4]:[-.3,.1,-.5],rz:g>0?Math.sin(g*30)*.05:0,f:l<ON-.1?{e:'happy',m:'open'}:g<0?{e:'wide',m:'flat',br:.4}:{e:'wide',m:'shout',br:1,by:.6}});
 if(g>0){cakeIn(Hr,{dz:-.08,dy:.02});cake.position.lerpVectors(V(-1.02,1.22,CZ+.05),cake.position.clone(),cg);cake.position.y+=Math.sin(cg*Math.PI)*.35}});
/* frame */
const o=document.getElementById('o'),O=o.getContext('2d'),sm=document.createElement('canvas');sm.width=135;sm.height=240;const sx=sm.getContext('2d');
const vig=O.createRadialGradient(W/2,H*.47,H*.3,W/2,H*.5,H*.66);vig.addColorStop(0,'rgba(20,8,35,0)');vig.addColorStop(1,'rgba(20,8,35,.2)');
const keep=new Set([hemi,sun,sun.target,fill,fill.target,pt,pt2]);
const dtx=(s,x,y,z,f,lw=34)=>{O.save();O.translate(x,y);O.font=`${z}px LG`;O.textAlign='center';O.lineJoin='round';O.lineWidth=lw;O.strokeStyle='#15110d';O.strokeText(s,0,0);O.fillStyle=f;O.fillText(s,0,0);O.restore()};
const CY={};
window.frame=t=>{const s=SH.find(s=>t>=s.a&&t<s.b)||SH[SH.length-1];const l=t-s.a,u=cl(l/(s.b-s.a));sc.children.forEach(c=>{if(!keep.has(c))c.visible=false});LAB=null;LABS=[];s.f(l,u,t);
 O.globalCompositeOperation='source-over';O.globalAlpha=1;
 ren.render(sc,cam);O.drawImage(ren.domElement,0,0,W,H);
 sx.filter=night?'brightness(.75) contrast(2) blur(3px)':'brightness(.62) contrast(2) blur(3px)';sx.drawImage(o,0,0,135,240);O.globalCompositeOperation='screen';O.globalAlpha=night?.22:.1;O.imageSmoothingQuality='high';O.drawImage(sm,0,0,W,H);O.globalAlpha=1;O.globalCompositeOperation='source-over';
 O.fillStyle=vig;O.fillRect(0,0,W,H);
 if(LAB&&LAB[1]>0){O.save();const q=bk(LAB[1]);O.translate(W/2,360);O.scale(q,q);dtx(LAB[0],0,0,104,'#fff',30);O.restore()}
 LABS.forEach(q=>{const v=q.v.clone().project(cam),z=q.sz||120;O.font=`${z}px LG`;const hw=O.measureText(q.txt).width/2+30,x=cl((v.x+1)/2*W,hw,W-hw),y=cl((1-v.y)/2*H,z+110,H-500);O.save();O.translate(x,y);const s=bk(q.p);O.scale(s,s);O.rotate(-.05);dtx(q.txt,0,0,z,q.col||'#7dff5a',z*.28);O.restore()});
 const w=WD.find(w=>t>=w.a&&t<w.b);if(w){const q=.8+.2*bk(sg(t,w.a,w.a+.1));O.save();O.translate(W/2,(CY[s.id]||1600));O.scale(q,q);dtx(w.w.replace(/[.,!?]+$/,''),0,0,104,'#ffff2e',40);O.restore()}
};
window.SH=SH.map(({id,a,b})=>({id,a,b}));window.DUR=TM.dur;frame(.1);window.ready=true;
