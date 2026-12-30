import * as T from 'three';import * as L from './lib.js';import * as K from './city.js';import * as S from './snow.js';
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
const road=add(S.makeRoad()),PX=600,yard=add(S.makeYard()),QX=300,plat=add(S.makePlatform()),train=add(S.makeTrainBig());yard.position.x=PX;plat.position.x=QX;
const cars=['#e8443c','#ffc23c','#3f86c9','#56b06a'].map((c,i)=>add(K.carB(c,i===1)));
const tick=add(S.makeTicket()),phone=add(new T.Group());mk(phone,.5,.9,.09,'#20242e',0,0,0,.05);{const m=new T.Mesh(new T.PlaneGeometry(.42,.8),new T.MeshBasicMaterial({color:'#bfe6ff'}));m.position.z=.05;phone.add(m)}const callS=new T.Mesh(new T.PlaneGeometry(.42,.8),new T.MeshBasicMaterial({map:tex(210,400,(x,W,H)=>{x.fillStyle='#ff8fb8';x.fillRect(0,0,W,H);x.fillStyle='#fff';x.textAlign='center';x.font='92px LG';x.fillText('SIS',W/2,150);x.fillStyle='#2fd06a';x.beginPath();x.arc(W/2,290,56,0,7);x.fill()}),toneMapped:false}));callS.position.z=.056;phone.add(callS);
const doorL=add(new T.Group());mk(doorL,2.9,3.6,.18,'#2f8f9a',0,1.8,0,.05);for(const x of[-.68,.68])for(const y of[1,2.6])mk(doorL,1.0,1.2,.1,'#46adb8',x,y,.08,.03);mk(doorL,.18,.18,.2,'#ffd257',1.15,1.75,.15,.06);{const w=new T.Mesh(new T.TorusGeometry(.42,.15,10,20),new T.MeshStandardMaterial({color:'#3f9a4e'}));w.position.set(0,2.6,.2);doorL.add(w);mk(doorL,.26,.2,.1,'#e8344c',0,2.18,.3,.05)}
const planks=[...Array(8)].map((_,i)=>{const g=add(new T.Group());mk(g,.22+(i%3)*.05,1.0+(i%4)*.35,.16,i%3?'#fff8ec':'#ffcf66',0,0,0,.03);return g});
const pole=add(new T.Group());mk(pole,.26,5.4,.26,'#2f5f8f',0,2.7,0,.08);mk(pole,.6,.3,.6,'#24303a',0,.15,0,.08);{const q=L.sign('STATION',1.9,.6,'#2f8f5a','#ffffff',{e:.25});q.position.set(.3,4.7,.16);pole.add(q);mk(pole,2.0,.7,.1,'#ffffff',.3,4.7,.09,.03)}
const bandB=add(new T.Group());{const q=['#3f86c9','#ffd23c','#ff6f5e','#ffffff'];for(let i=0;i<12;i++)for(let j=0;j<3;j++)mk(bandB,1/12,1/3,1,q[(i+j)%4],(i+.5)/12,-.5+(j+.5)/3,0,.005)}
seed(5);const clouds=[];for(let i=0;i<14;i++){const b=new B();for(let k=0;k<5;k++)b.box(rr(-4,4),rr(-.6,.8),rr(-1.5,1.5),rr(3.5,6),rr(1.3,2.2),rr(2.5,4),'#ffffff',{r:.55});const o=b.build(false);o.traverse(m=>{if(m.isMesh){m.material=new T.MeshStandardMaterial({color:0xffffff,roughness:1,emissive:0xffffff,emissiveIntensity:.3,fog:false});m.receiveShadow=false}});o.position.set(rr(-46,46),rr(25,42),i%3?rr(-85,-50):rr(50,75));o.userData.x=o.position.x;sc.add(o);clouds.push(o)}

/* actors */
const heO={skin:'#c98a5c',shirt:'#5fb0ff',stripe:'#ffffff',pants:'#5fb0ff',shoe:'#ff8fb0',hair:'curly',hc:'#2c1a16',brow:'#20120f'};
const siO={skin:'#c98a5c',shirt:'#b06ae8',stripe:'#ffe37a',pants:'#b06ae8',shoe:'#7de0c0',hair:'tails',tie:'#ffd23c',hc:'#2c1a16',brow:'#20120f'};
const Hr=makeChar(heO),Si=makeChar(siO);sc.add(Hr.root,Si.root);
// masque de nuit sur le front, pantoufles lapin
for(const[c,m,m2]of[[Hr,'#ff6f5e','#ffffff'],[Si,'#4fc0ff','#ffe37a']]){mk(c.head,.98,.09,.9,m2,0,.8,0,.03);for(const s of[-1,1])mk(c.head,.4,.2,.08,m,s*.21,.8,.45,.08);c.legs.forEach(l=>{for(const s of[-1,1])mk(l,.08,.24,.08,c.o.shoe,s*.1,-.46,.24,.03).rotation.x=-.3})}
const bedH=add(S.makeBed({wood:'#c9753a',wood2:'#9a5228',st:'#9fc8f0',q:['#3f86c9','#ffd23c','#ff6f5e','#ffffff']})),bedS=add(S.makeBed({wood:'#ff9fc0',wood2:'#e8638f',st:'#ffc2d8',q:['#ff7fa8','#7de0c0','#ffe37a','#ffffff']}));
const XO=[{hair:'long',hc:'#e0b050',shirt:'#e8584f',pants:'#3f5f9a',skin:'#f0c39c',scarf:'#ffffff'},{hair:'short',hc:'#8a8a92',beard:'#e8e8ec',shirt:'#3f8f6a',pants:'#4a4038',skin:'#e0a884',glasses:1,scarf:'#ffd23c'},{hair:'afro',hc:'#241815',shirt:'#ffb02f',pants:'#3f74c9',skin:'#6a3f28',scarf:'#e8443c'},{hair:'beanie',hat:'#4fc0b0',hat2:'#2f8f83',hc:'#5a3320',shirt:'#7a5ab0',pants:'#3a4668',skin:'#f5d3b3'},{hair:'cap',hat:'#2f4f9a',hc:'#3a2418',shirt:'#2f4f9a',pants:'#26304a',skin:'#d9a07a'}];
const X=XO.map(o=>makeChar({shoe:'#4a3530',...o}));X.forEach(x=>sc.add(x.root));
const bub=o=>add(L.textBubble(...o)),bQ=bub(['ARE YOU CLOSE?','#ffffff','#1c2430',1.05]),b2=bub(['2 MINUTES!','#3b8bff','#ffffff',1.15]);
const show=(o,x,y,z,p=1,t=0,s=1)=>{if(p<=0)return;o.visible=true;o.position.set(x,y+Math.sin(t*2.5)*.03,z);o.scale.setScalar(Math.max(.001,bk(p))*s);L.billboard(o,cam)};
const flM=new T.MeshBasicMaterial({color:'#ffffff',fog:false}),fl=[...Array(120)].map(()=>{const m=new T.Mesh(new T.SphereGeometry(1,7,6),flM);m.userData=[rr(-9,9),rr(0,1),rr(-12,8),rr(.03,.065),rr(0,6)];sc.add(m);return m});
const snowf=(t,x,z)=>fl.forEach(m=>{const[a,b,c,s,p]=m.userData,q=((b-t*.14)%1+1)%1;m.visible=true;m.position.set(x+a+Math.sin(t+p)*.4,q*10,z+c);m.scale.setScalar(s)});
const chM=['#ffffff','#fff8ec','#ffcf66','#dfe9f6'].map(c=>new T.MeshStandardMaterial({color:c,roughness:.8})),chips=[...Array(40)].map((_,i)=>{const m=new T.Mesh(new T.BoxGeometry(rr(.08,.2),rr(.07,.16),rr(.08,.18)),chM[i%4]);m.castShadow=true;m.userData=[rr(-1,1),rr(.3,1),rr(-1,1),rr(3,9)];sc.add(m);return m});
const swM=new T.MeshStandardMaterial({color:'#6fd0ff',roughness:.2}),sweat=[...Array(6)].map(()=>{const m=new T.Mesh(new T.SphereGeometry(.055,10,8),swM);m.scale.y=1.4;sc.add(m);return m});
const duM=[.75,.5].map(o=>new T.MeshStandardMaterial({color:'#ffffff',transparent:true,opacity:o,roughness:1,depthWrite:false})),dust=[...Array(44)].map((_,i)=>{const m=new T.Mesh(new T.SphereGeometry(1,12,9),duM[i%2]);m.userData=[rr(-12,12),rr(0,1),rr(.5,1.1),rr(-.8,.8)];sc.add(m);return m});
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
const he=p=>Hr.pose({...p,f:p.nb?p.f:blink(p.t+.6,p.f||{})}),si=p=>Si.pose({s:.97,...p,f:p.nb?p.f:blink(p.t+1.4,p.f||{})});
const vL=(c,x,y,z)=>c.root.localToWorld(V(x,y,z));
const wear=(b,c,o={})=>{c.root.updateMatrixWorld(true);b.visible=true;b.position.copy(vL(c,0,o.oy??.35,-.3));b.quaternion.copy(c.root.quaternion).multiply(new T.Quaternion().setFromEuler(new T.Euler(o.rx||0,0,o.rz||0)));b.scale.setScalar(o.s||1);b.wrap.visible=o.wrap??true;b.quilt.visible=!!o.q;b.pil.position.y=o.q?2.42:1.7;if(o.q){b.quilt.scale.set(1,o.q,1);b.quilt.position.z=.1}};
const HB=1.45;const lieP=(x,z,ry=0,k=1)=>{const a=ry;return{x:x+Math.sin(a)*1.3*k,y:HB*k,z:z+Math.cos(a)*1.3*k,rx:-Math.PI/2*k,ry}};
const lie=(b,c,fn,x,z,ry,t,p={},q=1)=>{fn({...lieP(x,z,ry),t,hx:.42,L:[-.15,.12,-.1],R:[-.15,.12,-.1],...p});wear(b,c,{oy:-.35,wrap:false,q})};
const run=(t,o={})=>({t,walk:t*15,wa:1.25,rx:.2,...o});
const inHand=(c,i,o,dx=0,dy=0,dz=0,r=[0,0,0],s=1)=>{const h=hold(c,i);o.visible=true;o.position.set(h.x+dx,h.y+dy,h.z+dz);o.rotation.set(...r);o.scale.setScalar(s)};
const ear=(c,s=-1)=>{c.root.updateMatrixWorld(true);phone.visible=true;const v=c.head.localToWorld(V(s*.6,.36,.12));phone.position.copy(v);phone.quaternion.copy(c.head.getWorldQuaternion(new T.Quaternion())).multiply(new T.Quaternion().setFromEuler(new T.Euler(0,-s*Math.PI/2,.0)));phone.scale.setScalar(.95)};
const sky=(x,t)=>clouds.forEach(c=>{c.visible=true;c.position.x=x+c.userData.x+t*.8});
const Rd=(t,x,y,z)=>{light('snow',x,y,z);road.visible=true;sky(0,t);snowf(t,x,z)},Yd=(t,x,y,z)=>{light('snow',PX+x,y,z);yard.visible=true;sky(PX,t);snowf(t,PX+x,z)},Pl=(t,x,y,z)=>{light('snow',QX+x,y,z);plat.visible=train.visible=true;sky(QX,t)};
const ZB=-9;
/* 1 : le lit arrache la porte avec lui */
const c1=T0(1.5),LAND=.5;const hz1=l=>l<LAND?lp(.7,4.1,l/LAND):4.1+(l-LAND)*3.1;
const S1=(l,t,close)=>{const z=hz1(l),im=l-LAND,air=l<LAND,y=air?.2+Math.sin((.1+.9*l/LAND)*Math.PI)*.7:0;Yd(t,0,1,z);
 he({x:PX,y,z,t,nb:1,rx:air?.12+l*.3:.22,rz:air?Math.sin(l*9)*.12:Math.sin(l*15)*.05,walk:air?null:l*16,wa:1.3,L:air?[-.25,2.0+Math.sin(l*30)*.25,-.2]:[-1.3+Math.sin(l*16)*.5,.45,-1.1],R:air?[-.25,1.95,-.15]:[-.35,1.7+Math.sin(l*16)*.15,-.2],f:air?{e:'wide',m:'shout',br:.7}:im<.12?{e:'closed',m:'teeth',br:.8}:{e:'wide',m:'teeth',br:.9}});
 if(air){Hr.legs[0].rotation.x=-1.0+l*1.6;Hr.legs[1].rotation.x=.7-l*1.2}
 wear(bedH,Hr,{rx:air?-.1:.12*Math.sin(im*16)*Math.exp(-im*3),rz:Math.sin(l*15)*.04});
 const d=l+.06;doorL.visible=true;doorL.position.set(PX-1.0-d*4.4,.5+d*3.4-4*d*d,1.7+d*5.2);doorL.rotation.set(d*2.6,-.3-d*2.4,d*1.9);
 planks.forEach((p,i)=>{const s=i%2?1:-1,q=l+.05,yy=1+(i>>1)*.9+q*(2.5+i%3)-5.5*q*q;p.visible=true;p.position.set(PX+s*(1.7+q*(2.2+i*.35)),Math.max(.1,yy),.4+q*(3+i%4*1.3));p.rotation.set(q*(4+i),q*3,q*(5-i)*(yy>.1?1:.4))});
 burst(V(PX,2.6,1),l+.07,{n:40,w:3.2,up:3.6,s:1.5});if(!air)puff(V(PX,0,4.2),im,{r:2.3,n:26,s:.32,d:.75})};
shot(1,0,c1,(l,u,t)=>{const z=hz1(l),im=l-LAND,sh=im>0?Math.sin(im*66)*.1*Math.exp(-im*8):0;C([PX+1.5-u*.6+sh,1.9+sh,z+7.0],[PX-.22,2.25,z-.4],44);S1(l,t);inHand(Hr,0,tick,.08,.34,.12,[0,.2,.16+Math.sin(l*20)*.12],.85)});
/* 1.5 : le billet */
shot(1.5,c1,T0(2),(l,u,t)=>{const L0=l+c1,z=hz1(L0),q=sg(l,.05,.6);C([PX+.7,2.5,z+5.3-ez(u)*.7],[PX,1.8,z+.2],42);S1(L0,t);const k=ez(sg(l,.5,.7));he({x:PX,z,...run(L0,{wa:1.2}),nb:1,L:mixA([-2.3,.35,-.5],[-1.05,-.3,-1.0],k),R:mixA([-2.3,.35,-.5],[-1.05,-.3,-1.0],k),f:l<.58?{e:'wide',m:'o',gy:-.9,br:.6,by:.8}:{e:'wide',m:'teeth',br:.9}});wear(bedH,Hr,{rx:.03*Math.sin(l*16)});
 const h=mid(Hr),a=Math.sin(q*Math.PI)*1.15;tick.visible=true;tick.position.set(h.x,h.y-.02+a,h.z+.22);tick.rotation.set(-.15+(q>0&&q<1?q*12.56:0),0,-.08+Math.sin(l*15)*.05);tick.scale.setScalar(1.0)});
/* 2 : la gare au bout de la rue */
shot(2,T0(2),T0(3),(l,u,t)=>{const z=-17-l*5.2;C([2.2,2.7,z+11],[.6,4.4,-40],45);Rd(t,0,1,z);he({x:.6,z,ry:Math.PI-.42,...run(l),rx:.3,R:[-.4,1.75+Math.sin(l*15)*.2,-.1]});wear(bedH,Hr,{oy:.6,rz:Math.sin(l*15)*.08});inHand(Hr,0,tick,0,.3,0,[0,0,Math.sin(l*15)*.2],.9);puff(V(.5,0,z+.6),(l*2.2)%.5,{r:.7,n:8,s:.16,d:.5});X[0].pose({x:4.9,z:-24,ry:-1.2,t,f:SHOCK,R:[-1.6,.2,-.2]});X[1].pose({x:-5,z:-27,ry:1.1,t,f:SHOCK});cars[2].visible=true;put(cars[2],2.4,0,-33,Math.PI)});
/* 3 : il tire, le lit tire plus fort */
const hardT=wt(3.5,'harder')-.03,PXX=1.55;
const tug=(l,t,hx,bt,lift,f)=>{const cy=lp(1.35,1.75,lift),rx=lp(.35,1.38,lift);put(pole,PXX,0,ZB);pole.rotation.z=.05*lift*Math.sin(t*30)*.4-.04*lift;
 poseC(Hr,V(hx,cy,ZB+.12),0,Math.PI/2,0,{});{const e=new T.Euler(rx,Math.PI/2,0,'YXZ'),v=V(0,1.3,0).applyEuler(e);he({x:hx-v.x,y:Math.max(0,cy-v.y),z:ZB+.12-v.z,rx,ry:Math.PI/2,t,nb:1,hx:-rx*.55,hy:-.75,L:[lp(-2.0,-2.9,lift),.12,-.15],R:[lp(-2.0,-2.9,lift),.12,-.15],f});if(lift>.3){Hr.legs[0].rotation.x=.2+Math.sin(t*22)*.35;Hr.legs[1].rotation.x=.2-Math.sin(t*22)*.35}}
 bedH.visible=true;bedH.position.set(-2.75-bt*.3,.32,ZB);bedH.rotation.set(-.12-bt*.22,Math.PI/2,0,'YXZ');bedH.scale.setScalar(1);bedH.wrap.visible=false;bedH.quilt.visible=false;bedH.pil.position.y=1.7;
 const a=V(-2.5-bt*.45,1.35,ZB),b=V(hx-.12,cy-.12,ZB+.12),d=b.clone().sub(a);bandB.visible=true;bandB.position.copy(a);bandB.rotation.set(0,0,Math.atan2(d.y,d.x));bandB.scale.set(d.length()+.45,lp(.95,.62,lift),1.12)};
shot(3,T0(3),T0(3.5),(l,u,t)=>{C([-.7,2.7,ZB+13.6-u*.7],[-1.0,2.3,ZB],42);Rd(t,0,1,ZB);const k=ez(sg(l,.05,.55));tug(l,t,lp(-1.1,.12,k),k*.5,k,{e:'closed',m:'teeth',br:-.9,bl:.8});inHand(Hr,0,tick,.1,.5,.25,[0,0,.2],.75);X[3].pose({x:-3.4,z:ZB-5.4,ry:.4,t,f:SHOCK});X[4].pose({x:3.9,z:ZB-5,ry:-.5,t,f:SHOCK})});
shot(3.5,T0(3.5),T0(4),(l,u,t)=>{const h=hardT-T0(3.5),im=l-h-.16,sh=im>0?Math.sin(im*60)*.12*Math.exp(-im*7):0;C([-.6-ez(sg(l,h,h+.5))*.9+sh,2.45+sh,ZB+11.6-u*1.4],[-.75-ez(sg(l,h,h+.5))*1.1,2.0,ZB],42);Rd(t,0,1,ZB);
 if(l<h){tug(l,t,.12+Math.sin(l*50)*.03,.5+l*1.2,1,{e:'wide',m:'teeth',br:1});inHand(Hr,0,tick,.1,.5,.25,[0,0,.2],.75)}
 else{put(pole,PXX,0,ZB);pole.rotation.z=Math.sin((l-h)*32)*.07*Math.exp(-(l-h)*4);const q=cl((l-h)/.16),x=lp(.1,-2.3,q*q),w=im>0?-.28*Math.sin(im*9)*Math.exp(-im*3):0;he({x,y:im<0?.5*(1-q):Math.abs(Math.sin(im*9))*.12*Math.exp(-im*4),z:ZB,rx:im<0?.9*(1-q):w-.05,ry:lp(Math.PI/2,.55,cl(im/.3)),t,nb:1,L:im<.35?[-1.6,.8,-.2]:[-.4,.25,-.3],R:im<.35?[-1.6,.8,-.2]:[-1.2,.2,-1.0],f:im<.45?{e:'closed',m:'teeth',br:1}:{e:'half',m:'flat',br:-.4,gx:.2}});wear(bedH,Hr);if(im>0){burst(V(x,1.6,ZB+.5),im,{n:26,w:2.2,up:2.6,s:1});puff(V(x,0,ZB),im,{r:1.9,n:22,s:.28,d:.7})}inHand(Hr,0,tick,-.5,.12,.15,[0,.2,.2],.75)}
 X[3].pose({x:-4.9,z:ZB-5.4,ry:.4,t,f:SHOCK});X[4].pose({x:3.9,z:ZB-5,ry:-.5,t,f:SHOCK})});
/* 4 : le lit le borde */
const ZR=ZB-1;
shot(4,T0(4),T0(4.5),(l,u,t)=>{const q=cl(l/.3),im=l-.3,sh=im>0?Math.sin(im*60)*.1*Math.exp(-im*8):0,k=q*q,tu=wt(4,'tucked')-T0(4)-.05,g=l<tu?.35:lp(.35,1,bk((l-tu)/.28));C([1.7+sh,4.9+sh,ZR+6.6-u*.5],[.0,1.35,ZR-.2],41);Rd(t,0,1,ZR);
 he({...lieP(0,ZR,0,k),z:ZR+1.3,t,nb:1,hx:.42*k,L:l<tu+.1?[-1.9+Math.sin(l*26)*.5,.5,-.4]:[-.15,.12,-.1],R:l<tu+.1?[-1.9-Math.sin(l*26)*.5,.5,-.4]:[-.15,.12,-.1],f:l<tu+.15?{e:'wide',m:'shout',br:.8}:{e:l%.5<.12?'closed':'wide',m:'flat',br:.6,gx:-.5}});wear(bedH,Hr,{oy:-.35,wrap:false,q:g*(1+(l>tu+.35?Math.sin(l*24)*.02:0))});if(im>0)puff(V(0,0,ZR),im,{r:2.6,n:28,s:.32,d:.8});if(l>tu)burst(V(0,1.9,ZR+.3),l-tu-.1,{n:12,w:1.6,up:1.6})});
/* 4.5 : au milieu de la route */
const jam=(t,o={})=>{const s=o.in??1;put(cars[0],-2.0,0,ZR-5.6-(1-s)*4,0);cars[0].rotation.x=.05*(1-s);put(cars[1],2.1,0,ZR-7.4-(1-s)*3,0);put(cars[3],-2.0,0,ZR-10.8,0);if(o.front)put(cars[2],2.3,0,ZR+5.6+(1-s)*3,Math.PI);
 [[0,-3.9,-2.6,1.0],[1,-4.9,-.3,1.35],[3,4.9,-1.6,-1.2],[4,4.4,-3.6,-.8],[2,-4.3,-4.6,.7]].forEach(([i,x,z,r],k)=>{if(o.no?.includes(i))return;X[i].pose({x,z:ZR+z,ry:r,t,f:k%2?{e:'wide',m:'o',by:.6}:{e:'half',m:'flat',br:-.7},R:k%2?[-1.45,.05,-.2]:[-.8,-.2,-1.6],L:k%2?[0,.1,-.2]:[-.8,-.2,-1.6]})})};
shot(4.5,T0(4.5),T0(5),(l,u,t)=>{const v=ez(u);C([lp(.4,1.0,v),lp(6.4,7.0,v),ZR+lp(9.0,10,v)],[0,1.3,ZR-2.2],43);Rd(t,0,1,ZR);lie(bedH,Hr,he,0,ZR,0,t,{f:{e:'wide',m:'wavy',br:.8,gx:Math.sin(l*7)}});jam(t,{in:eo(l/.45),front:1})});
/* 5 : le message */
const closeC=(l,u,dx=0)=>C([.95+dx,4.0,ZR+3.55-u*.3],[-.05+dx*.6,2.02,ZR-1.05],38);
const ph5=(t,f,o={})=>{lie(bedH,Hr,he,0,ZR,0,t,{hx:.62,hy:-.12,R:[-1.75,.25,-.5],L:[-1.5,-.1,-.75],f,...o})};
shot(5,T0(5),T0(5.5),(l,u,t)=>{closeC(l,u);Rd(t,0,1,ZR);jam(t);ph5(t,{e:'open',m:'flat',gx:-.6,gy:-.2,br:.4});const h=hold(Hr,0);callS.visible=false;phone.visible=true;phone.position.set(h.x-.02,h.y+.2,h.z+.05);phone.rotation.set(-.5,.5,.1+Math.sin(l*60)*.06*(l<.3));phone.scale.setScalar(.85);show(bQ,.05,2.98,ZR-.9,sg(l,.15,.4),t,.5)});
shot(5.5,T0(5.5),T0(6),(l,u,t)=>{const q=wt(5.5,'two')-T0(5.5);closeC(l,.5+u*.5);Rd(t,0,1,ZR);jam(t);ph5(t,l<q?{e:'half',m:'flat',gx:-.6,br:-.2}:{e:l>q+.7?'open':'happy',m:l>q+.7?'wavy':'grin',gx:l>q+.7?.8:0,br:.5});const h=hold(Hr,0);callS.visible=false;phone.visible=true;phone.position.set(h.x-.02,h.y+.2,h.z+.05);phone.rotation.set(-.5,.5,.1);phone.scale.setScalar(.85);show(b2,.05,2.98,ZR-.9,sg(l,q-.05,q+.15),t,.62);if(l>q+.6)Hr.root.visible&&sweatOn(Hr,t)});
/* 6 : elle appelle, il dit la vérité */
shot(6,T0(6),T0(6.5),(l,u,t)=>{const q=wt(6,'called')-T0(6),r=l%.9<.5?Math.sin(l*75)*.07:0;C([.35,3.45,ZR+2.6-u*.3],[-.12,2.35,ZR-.9],37);Rd(t,0,1,ZR);jam(t);ph5(t,{e:'wide',m:'wavy',br:1,gx:-.7,gy:-.4});const h=hold(Hr,0);phone.visible=true;phone.position.set(h.x+.04+r*.3,h.y+.24,h.z+.05);phone.rotation.set(-.5,.45,.1+r);phone.scale.setScalar(.95);callS.visible=true});
const call=(t,f,o={})=>{lie(bedH,Hr,he,0,ZR,0,t,{hx:.5,R:[-2.5,.28,-1.6],L:[-.35,.0,-1.2],f,...o});ear(Hr)};
shot(6.5,T0(6.5),T0(7),(l,u,t)=>{C([.75,3.7,ZR+3.0-u*.25],[-.05,2.0,ZR-1.05],37);Rd(t,0,1,ZR);jam(t);call(t,{e:l<.45?'closed':'open',m:l>.35&&l%.36<.2?'open':'wavy',br:1,gx:.4})});
shot(7,T0(7),T0(8),(l,u,t)=>{C([.5,3.5,ZR+2.3-u*.25],[-.03,2.05,ZR-1.1],36);Rd(t,0,1,ZR);jam(t);const talk=l<1.75&&l%.34<.19;call(t,{e:'open',m:talk?'open':'sad',br:1,gx:l>1.8?.6:.2,gy:.2,wet:1,tear:l>1.3?cl((l-1.3)/1.1):0})});
shot(8,T0(8),T0(8.5),(l,u,t)=>{C([.45,3.4,ZR+2.0],[-.03,2.05,ZR-1.1],35);Rd(t,0,1,ZR);jam(t);call(t,{e:'closed',m:'teeth',br:1,wet:1},{hx:.5,hz:.06})});
/* 8.5 : elle aussi */
const HIT=wt(8.5,'too')-T0(8.5)-.02;
shot(8.5,T0(8.5),T0(9),(l,u,t)=>{const im=l-HIT,sh=im>0?Math.sin(im*60)*.1*Math.exp(-im*8):0;C([1.25+sh,5.3+sh,ZR+9.0-u*.6],[1.0,1.6,ZR-.4],42);Rd(t,1,1,ZR);jam(t,{no:[3,4]});const b=im>0?-.45*eo(im/.35):0,sx=im<0?lp(9,2.35,cl(l/HIT)):2.35+b*.4,lau=im>.75;const w=im>0?Math.sin(im*14)*.06*Math.exp(-im*4):0;
 lie(bedH,Hr,he,-.05+b,ZR,-.05*cl(im*4),t,{hx:.45,hy:im<0?0:.75*ez(im/.25),R:[-2.5,.28,-1.6],L:lau?[-.9,.2,-1.0]:[-.35,0,-1.2],f:im<.05?{e:'closed',m:'teeth',br:1}:lau?LAUGH:{e:'wide',m:'o',by:.8,gx:.6}});if(!lau)ear(Hr);Hr.root.rotation.z=w;
 lie(bedS,Si,si,sx,ZR,im<0?.25:.25-.13*eo(im/.3),t,{hx:.45,hy:im<.2?0:-.75*ez((im-.2)/.25),L:[-2.5,.28,-1.6],R:lau?[-.9,.2,-1.0]:[-.35,0,-1.2],f:im<0?{e:'wide',m:'shout'}:lau?LAUGH:{e:'half',m:'teeth',br:.8,gx:-.6}});
 puff(V(sx+(im<0?1.2:1.0),0,ZR+.5),im<0?(l*5)%.5:im,{r:1.8,n:24,s:.3,d:im<0?.5:.8});if(im>0)burst(V(1.15,1.8,ZR+.8),im,{n:30,w:2,up:3,s:1.1})});
/* 9 : ils courent tous les deux */
shot(9,T0(9),T0(10),(l,u,t)=>{const z=-20-l*4.6*-1;C([lp(.9,-.5,u),lp(2.2,2.7,u),z+11.4],[0,2.3,z],42);Rd(t,0,1,z);const b=Math.sin(l*15);
 he({x:-1.5,z,...run(l),ry:.12,hy:l>1?.35:0,L:[-1.0-b*.8,.25,-1.0],R:[-1.0+b*.8,.25,-1.0],f:l>.9?LAUGH:{e:'open',m:'open',br:.3}});wear(bedH,Hr,{rz:b*.05});
 si({x:1.5,z:z+.35,...run(l+.12),ry:-.12,hy:l>1.2?-.3:0,L:[-1.0+b*.8,.25,-1.0],R:[-2.7+b*.12,.15,-.2],f:l>1.2?LAUGH:{e:'wide',m:'grin'}});wear(bedS,Si,{rz:-b*.05});inHand(Si,0,tick,0,.32,.1,[0,0,b*.15],.9);
 for(let i=0;i<2;i++)puff(V(i?1.5:-1.5,0,z-.2),(l*2.4+i*.25)%.5,{r:.9,n:12,k0:i*12,s:.18,d:.5});
 [[0,-4.9,-9],[1,4.9,-12],[2,-4.8,-15],[3,4.8,-4.5]].forEach(([i,x,zz],k)=>X[i].pose({x,z:zz,ry:x<0?1.0:-1.0,t,f:{e:'wide',m:'open',by:.7},hop:Math.abs(Math.sin(t*9+k))*.12,L:[-2.7,.3,-.2],R:[-2.7,.3,-.2]}))});
/* 10 : les portes se ferment */
const J=T0(10.5),EN=TM.dur,kD=t=>1-.7*cl((t-T0(10)-.5)/(EN-T0(10)-.5));
const wagon=(t)=>{train.position.set(QX,0,0);train.doors(kD(t));const on=(t*3.2)%1<.5;train.lt.material.emissiveIntensity=on?1.6:.1;[[2,-4.5],[0,-6.4],[1,6.3]].forEach(([i,x],k)=>{});X[4].pose({x:QX+.1,y:.12,z:-1.75,s:.95,ry:.35,t,L:[-1.55,.1,-.1],R:[-1.2,.1,-1.0+Math.sin(t*12)*.5],f:{e:'wide',m:'shout',br:-.4}})};
shot(10,T0(10),J,(l,u,t)=>{const x=lp(5.4,2.9,cl(l/2.3)),v=ez(u);C([QX+lp(.2,-1.2,v),2.6,lp(13.6,12.2,v)],[QX+lp(2.2,1.3,v),2.15,1.5],40);Pl(t,0,1,1);wagon(t);const b=Math.sin(l*15);
 si({x:QX+x,z:lp(3.4,3.4,u),...run(l),ry:-.95,L:[-1.0+b*.8,.25,-1.0],R:[-2.6,.15,-.2],f:{e:'wide',m:'shout',br:.6}});wear(bedS,Si,{rz:b*.05});inHand(Si,0,tick,0,.32,.1,[0,-.4,b*.15],.85);
 he({x:QX+x+2.9,z:3.0,...run(l+.1),ry:-.95,L:[-1.5,.3,-.4],R:[-1.5,.3,-.4],f:{e:'wide',m:'shout',br:.8}});wear(bedH,Hr,{rz:-b*.05})});
shot(10.5,J,EN+1,(l,u,t)=>{const D=EN-J,go=wt(10.5,'jumped')-J-.12,q=sg(l,go,D),e=q<.35?q/.35*.55:.55+(q-.35)/.65*.27,cr=ez(sg(l,0,go));C([QX+lp(-2.6,-2.9,ez(l/D)),lp(1.9,1.6,l/D),lp(13,11.6,ez(l/D))],[QX+lp(1.2,.85,ez(l/D)),2.2,1],lp(39,35,ez(l/D)));Pl(t,0,1,1);wagon(t);
 const x=lp(2.7,.25,e),z=lp(3.5,.2,e),y=q>0?Math.sin(Math.min(1,e*.95)*Math.PI*.82)*1.05:0;si({x:QX+x,y:y-(q>0?0:.12*cr),z,ry:lp(-1.15,-2.35+1.0,e),rx:q>0?.32:.28*cr,t,nb:1,hy:.55,L:q>0?[-1.5,.25,-.15]:[.7,.3,-.5],R:q>0?[-2.75,.15,-.15]:[-.9,.3,-.6],f:{e:'wide',m:q>0?'shout':'teeth',br:q>0?.4:-.6}});if(q>0){Si.legs[0].rotation.x=-1.1;Si.legs[1].rotation.x=.85}wear(bedS,Si,{rx:q>0?-.06:0});inHand(Si,0,tick,0,.3,.05,[0,-.4,.1],.85);
 if(q>0)puff(V(QX+2.7,0,3.5),(l-go),{r:1.3,n:16,s:.24,d:.7});
 he({x:QX+3.7,z:1.9,ry:-.95,t,rx:.12,hy:.4,L:[-1.75,.15,-.1],R:[-1.75,.15,-.1],f:{e:'wide',m:'o',br:.9,by:.6}});wear(bedH,Hr)});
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
