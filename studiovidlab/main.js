import * as T from 'three';import * as L from './lib.js';import * as S from './grandma.js';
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

import {makeGlass} from './garden.js';

/* sets */
const add=o=>{sc.add(o);return o};
const kit=add(S.makeKitchen()),tab=add(S.makeTable()),chair=add(S.makeChair()),stand=add(S.makeStand()),purse=add(S.makePurse()),plant=add(S.makePlant()),cat=add(S.makeCat()),pot=add(S.makePot()),fork=add(S.makeFork()),ladle=add(S.makeLadle()),dish=add(S.makePlate(.62)),dish2=add(S.makePlate(.5)),glass=add(makeGlass('#ff9f3a'));
const LV=[1,2,3,4,5].map(i=>add(S.makeLoaf(i)));
/* actors */
const SK='#c98a5c';
const Bo=makeChar({skin:SK,shirt:'#19b5ae',sleeve:'#19b5ae',stripe:'#fff6e0',pants:'#3a4a8c',shoe:'#ff7a2c',hair:'curly',hc:'#2a1a18',brow:'#1c100e'});
const GO={skin:SK,shirt:'#a05ad0',sleeve:'#a05ad0',apron:'#fff8f0',pants:'#7a3fae',shoe:'#ff8fb8',hair:'bun',hc:'#eceaf4',brow:'#b9b4c8',glasses:1};
const Gm=makeChar(GO),Gy=makeChar({...GO,hc:'#5a3420',brow:'#3c2014'});
const heart=c=>{const s=new T.Shape();s.moveTo(0,-.17);s.bezierCurveTo(-.3,.02,-.2,.24,0,.1);s.bezierCurveTo(.2,.24,.3,.02,0,-.17);const m=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.03,bevelEnabled:true,bevelSize:.012,bevelThickness:.01,bevelSegments:2}),new T.MeshStandardMaterial({color:'#ff3f5f',roughness:.4}));m.position.set(0,.42,.29);c.tor.add(m);mk(c.tor,.94,.1,.54,'#ffe0ea',0,.03,0,.03);for(let i=0;i<7;i++)mk(c.tor,.085,.085,.085,'#ffffff',-.24+i*.08,.82-.05*Math.sin(i/6*3.14),.27,.04)};heart(Gm);heart(Gy);
const ALL=[Bo,Gm,Gy];ALL.forEach(c=>sc.add(c.root));
const fingers=(c,i)=>{const e=c.arms[i].e;for(let k=0;k<4;k++)mk(e,.062,.14,.13,c.o.skin,-.105+k*.07,-.5,0,.028);mk(e,.08,.17,.12,c.o.skin,(i?-1:1)*.19,-.4,0,.03).rotation.z=(i?1:-1)*-.6};
for(const c of ALL){fingers(c,0);fingers(c,1)}
const ptr=mk(Bo.arms[1].e,.075,.26,.11,SK,-.03,-.6,.02,.03);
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

const bx=chips.map(m=>m.geometry),bl=new T.SphereGeometry(.09,12,10),drops=b=>chips.forEach((m,i)=>m.geometry=b?bl:bx[i]);
const chc=q=>chM.forEach((m,i)=>m.color.set(q[i%q.length])),KE=['#e8301f','#ff5a3a','#a5643a','#d02818'],GV=['#8a4a22','#a5602f','#6e3818','#b87440'],WO=['#a8603a','#d08850','#ffffff','#8fb8e8'];
let FLS=0,SPL=null;const CY={};
const talk=(t,a='open',b='o')=>t%.24<.14?a:b;
const dec=(x,w=50,d=8)=>x>0?Math.sin(x*w)*Math.exp(-x*d):0,bmp=x=>x>0?Math.abs(Math.sin(x*11))*Math.exp(-x*4.5):0;
const tr=(t,a=1)=>Math.sin(t*61)*.012*a;
const TY=1.04,HZ=-1.5,SX=3.5,SZ=-.9,TOP=2.62;
const bo=p=>{Bo.pose({z:HZ,...p});ptr.visible=!!p.pt};
const sit=p=>{bo({sit:1,y:.25,lean:.06,L:[-1.0,.1,-.45],R:[-1.0,.1,-.45],...p});Bo.legs.forEach(l=>l.rotation.x=-.7)};
const gm=p=>Gm.pose({s:.92,z:HZ,...p});
const up=p=>bo({sit:1,y:TOP-.36,z:.12,x:-.1,L:[-.5,.3,-.3],R:[-.5,.3,-.3],...p});
const Se=(t,o={})=>{light(o.l||'hall',o.x||0,1.3,o.z||0);const c=cam.position;kit.visible=true;kit.front.visible=c.z<6.6;kit.right.visible=c.x<5.5;kit.left.visible=c.x>-5.5;kit.door(o.door??0);const k=o.br||0;tab.visible=!o.nt;tab.q.position.y=-.9*k;tab.q.rotation.z=.03*Math.sin(k*3);tab.legs.forEach((m,i)=>{const s=i%2?1:-1;m.position.set(s*(1.3+.75*k),.42-.32*k,(i<2?-.65:.65)+(i<2?-.3:.75)*k);m.rotation.set(0,k*i,s*1.45*k)});if(!o.nch)put(chair,0,0,HZ-.08);put(stand,SX,0,SZ);put(purse,SX,1.01,SZ,o.pry||0);purse.set(o.fat||0,o.op||0,o.pw||0);put(plant,-2.45,0,-.9);plant.dead(o.dead??0,t);stM.opacity=.7};
const LF=LV[0],big=(k,w=0,x=0)=>LF.at(x,lp(TY+.02,.1,Math.min(1,k)),lp(0,-.95,k),[lp(.8,4.4,k),lp(.8,5.05,k),lp(.8,4.2,k)],{w});
const place=(o={})=>{put(dish,0,TY,0);if(!o.ng)put(glass,.95,TY,.25)};
const inH=(o,c,i,dx=0,dy=0,dz=0)=>{const h=hold(c,i);o.visible=true;o.position.set(h.x+dx,h.y+dy,h.z+dz);return h};
/* 1 : il bondit par-dessus la table et tend le plat au spectateur ; le plat gonfle dans ses mains */
const G1=.2;
shot(1,0,T0(2),(l,u,t)=>{const v=eo(l/.95),a=lp(-1.05,.1,v),r=lp(5.6,3.75,v),im=l-G1,sh=dec(im,60,7)*.06;C([Math.sin(a)*r+sh,lp(3.3,2.1,v)+sh,-.7+Math.cos(a)*r],[0,lp(1.5,1.68,v),-.6],41,lp(-.12,.02,v),1);Se(t,{nch:1});
 const q=cl((l+.05)/.22),g=bk(im/.22),w=dec(im,34,6),j=ez((l-.55)/.12)*(1-ez((l-.8)/.15));
 put(chair,0,.0,-1.75-.5*q);chair.rotation.x=-1.25*cl((l+.04)/.3);chair.position.y=.35*Math.sin(cl(l/.3)*3.14);
 bo({t,z:lp(-1.55,-1.12,q),y:.0,hop:.28*Math.sin(cl(l/.26)*3.14),lean:lp(-.1,.36,q)+.1*j,hx:lp(.1,-.3,q)+.08*w,hy:l>.34&&l<.56?.9:0,hz:.05*w,L:mixA([-.4,.5,-.3],[-1.5,-.02,-.2],q),R:mixA([-.4,.5,-.3],[-1.5,-.02,-.2],q),f:{e:'wide',m:l<.34?'teeth':l<.56?'wavy':talk(l,'shout','teeth'),br:.7,by:.7}});
 const h=mid(Bo),s=lp(.5,1.28,Math.max(0,g));const lq=ez((l+.06)/.2),th=ez((l-.5)/.2);LF.at(0,lp(TY+.05,h.y-.2-.1*s+.12*th,lq),lp(.1,h.z+.2+.35*th,lq),s,{w:.09*w,rz:.08*w+.07*Math.sin(l*17),rx:-.32*lq});
 const gq=l+.03;put(glass,.95+gq*.9,Math.max(TY,TY+1.9*gq-4.6*gq*gq),.3+gq*.5).rotation.set(gq*5,0,-gq*6);
 const tu=ez((l-.3)/.35);gm({t,x:1.75,z:-3.1,ry:lp(3.14,.5,tu),lean:.05,L:[-.9,.1,-.8],R:[-.9,.1,-.8],f:{e:'open',m:'smile'}});
 chc(KE);drops(1);if(im>-.02)burst(V(0,1.5,-.2),im+.02,{n:34,w:1.9,up:2.3,s:.6,y0:TY+.02});drops(im>-.02)});
/* 2 : je déteste */
const HT=wt(2,'hate')-T0(2);
shot(2,T0(2),T0(3),(l,u,t)=>{const v=ez(u);C([lp(-.75,-.45,v),2.15,lp(3.3,2.9,v)],[.05,1.62,-1.2],40,.02,1);Se(t);place();const y=l>HT-.05,k=y?Math.sin(l*24)*Math.exp(-(l-HT)*3):0;
 LF.at(0,TY+.03,0,.85,{w:.03*Math.sin(l*11)});sit({t,lean:.02-.16*cl((l-HT)/.15),hy:.12*k*3,hx:.05,R:[-1.75,.0,-.75],L:[-.85,.15,-.6],f:{e:y?'closed':'half',m:y?'wavy':'flat',br:y?-.7:.3,bl:.2}});
 const h=inH(fork,Bo,0,0,.12,.05);fork.rotation.set(.2,0,-.35);LV[1].at(h.x+.14,h.y+.36,h.z+.07,.3,{rz:-.35+.06*Math.sin(l*13)});stink(h.x+.14,h.y+.5,h.z+.1,t+3,{w:.12,h:.5,s:.06});
 gm({t,x:1.75,z:-3.1,ry:2.6+.1*Math.sin(l*4),lean:.1,L:[-1.0,.1,-.8],R:[-1.1+.2*Math.sin(l*9),.1,-.8],f:{e:'happy',m:'smile'}})});
/* 3 : plan large, puis elle, attendrie */
const HB=wt(3,'itll')-T0(3)-.05;
shot(3,T0(3),T0(3)+HB,(l,u,t)=>{const v=ez(u);C([1.7-v*.5,2.75,6.4-v*.4],[.45,1.5,-1.6],43,0,1);Se(t);place();LF.at(0,TY+.03,0,.85,{w:.02*Math.sin(l*9)});stink(0,1.55,0,t+3,{w:.25,h:.7});
 sit({t,hy:.35,hx:-.05,f:{e:'happy',m:'grin',br:.6}});const w=l<.55;gm({t,x:lp(2.2,1.25,ez(l/.55)),z:lp(-2.6,-1.5,ez(l/.55)),ry:w?-.9:-.35,walk:w?l*13:null,lean:.08,L:[-1.0,.1,-.9],R:[-1.35,-.35,-.6],f:{e:'happy',m:'open',bl:.6}})});
shot(3.5,T0(3)+HB,T0(4),(l,u,t)=>{const v=ez(u);C([1.0-v*.1,2.05,lp(1.9,1.5,v)],[1.25,1.72,-1.5],38,0,1);Se(t);place({ng:1});LF.at(0,TY+.03,0,.85);sit({t,hy:.5,f:{e:'open',m:'smile',gx:.6,br:.7}});gm({t,x:1.25,z:-1.5,ry:-.15,hz:.14+.03*Math.sin(l*4),lean:.02,L:[-1.55,-.5,-1.35],R:[-1.55,-.5,-1.35],f:{e:'open',m:'smile',br:.8,by:.3,wet:1,bl:.7}})});
/* 4 : c'est bon ? */
shot(4,T0(4),T0(4.5),(l,u,t)=>{const v=ez(u);C([.35,2.15,lp(3.3,2.8,v)],[.5,1.75,-1.3],40,-.02,1);Se(t);place();LF.at(0,TY+.03,0,.85,{w:.02*Math.sin(l*9)});sit({t,x:-.1,lean:-.02,hy:.5,hz:.08,hx:.0,R:[-1.75,.0,-.75],f:{e:'wide',m:'wavy',gx:.7,br:.8}});const h=inH(fork,Bo,0,0,.12,.05);fork.rotation.set(.2,0,-.35);LV[1].at(h.x+.14,h.y+.36,h.z+.07,.3,{rz:-.35});
 gm({t,x:lp(1.5,1.02,eo(l/.3)),z:-1.15,ry:-.55,lean:.32,hx:-.22,hz:-.1,L:[-1.55,-.5,-1.35],R:[-1.55,-.5,-1.35],f:{e:'wide',m:talk(l,'open','smile'),gx:-.5,by:.8,bl:.6}})});
/* 4.5 : yum, le plat double */
const YM=wt(4.5,'yum')-T0(4.5),GR=YM+.42;
shot(4.5,T0(4.5),T0(4.5)+GR,(l,u,t)=>{const v=ez(u);C([-.15,2.1,lp(2.7,2.25,v)],[.0,1.78,-1.3],39,.02,1);Se(t);place();LF.at(0,TY+.03,0,.85);const y=l>YM-.03;sit({t,lean:.05,hx:y?-.1:.05*Math.sin(l*16),hz:y?.1:0,R:y?[-1.9,.35,-.9]:[-1.6,-.2,-1.25],L:[-.9,.1,-.5],f:{e:y?'happy':'one',m:y?(l<YM+.16?'open':'grin'):(l%.2<.1?'flat':'wavy'),br:y?.3:.7,bl:.4}});gm({t,x:1.15,z:-1.35,ry:-.4,lean:.15,hz:-.1,L:[-1.55,-.5,-1.35],R:[-1.55,-.5,-1.35],f:{e:'wide',m:'o',gx:-.6,by:.6}})});
shot(4.7,T0(4.5)+GR,T0(4.8),(l,u,t)=>{const g=Math.max(0,bk((l-.06)/.26)),im=l-.12,sh=dec(im,55,6)*.07;C([.55+sh,2.55+sh,lp(3.9,4.7,eo(l/.35))],[.15,1.65,-.9],41,.02,1);Se(t);put(glass,.95+Math.max(0,im)*2.2,Math.max(0,TY+2*Math.max(0,im)-4.9*im*im),.25).rotation.z=-Math.max(0,im)*5;put(dish,0,TY,0);
 LF.at(0,TY+.02,.1,lp(.85,2.15,g),{w:.07*dec(im,28,5)});sit({t,z:HZ-.12*g,lean:-.2*g,hx:.05,hop:.25*Math.sin(cl(im/.3)*3.14),L:[-2.7,-.3,-.1],R:[-2.7,-.3,-.1],f:{e:'wide',m:'o',by:.8}});gm({t,x:1.75,z:-1.5,ry:-.4,hop:.18*Math.abs(Math.sin(l*8)),L:[-2.0,-.35,-.8],R:[-2.0,-.35,-.8],f:{e:'happy',m:'open',bl:.7}});
 chc(KE);if(im>0){burst(V(0,1.8,.2),im,{n:36,w:1.9,up:2.8,s:.9,y0:TY+.02});puff(V(0,1.2,.2),im,{r:1.5,n:14,s:.15})}drops(1)});
/* 4.8 : grosse erreur */
shot(4.8,T0(4.8),T0(5),(l,u,t)=>{const v=ez(u);C([-.1,2.5,lp(3.7,3.2,v)],[0,1.98,-.9],38,.0,1);Se(t);put(dish,0,TY,0);LF.at(0,TY+.02,.1,2.15,{w:.012*Math.sin(l*12)});stink(0,2.1,.2,t+4,{w:.6,h:.7,s:.09});const q=eo(l/.3);sit({t,z:-1.45,y:lp(.1,.42,q),lean:.1,hx:.02,L:[-1.5,.05,-.6],R:[-1.5,.05,-.6],f:{e:'open',m:'flat',br:.8,by:.2,gx:l>.75?.7:0}});gm({t,x:1.8,z:-2.9,ry:2.5,L:[-1,.1,-.8],R:[-1,.1,-.8],walk:l*9,wa:.4})});
/* 5 : la plante */
const PL=wt(5,'plant')-T0(5)-.1,DD=wt(5.5,'died')-T0(5.5)-.12;
shot(5,T0(5),T0(5.5),(l,u,t)=>{const v=ez(u);C([-1.15,2.35,lp(4.3,3.9,v)],[-1.45,1.55,-1],41,0,1);Se(t);put(dish,0,TY,0);LF.at(.1,TY+.02,.1,1.75);const q=ez(l/.55),d=l-PL;sit({t,x:-.62,tz:.3*q,lean:.05,hy:d<0?-.6:.9,hx:.1,R:mixA([-1.2,.1,-.5],[-1.35,1.0,-.1],q),L:[-1,.1,-.5],f:{e:d<0?'open':'wide',m:d<0?'teeth':'flat',gx:d<0?-.6:.8,br:.5}});
 const h=hold(Bo,0),y=d<0?h.y-.05:h.y-.05-5*d*d;if(y>1.15)LV[1].at(lp(h.x,-2.3,cl(d*4)),y,lp(h.z,-.8,cl(d*4)),.42,{rz:d>0?d*5:0});gm({t,x:1.7,z:-3.1,ry:2.9,L:[-1,.1,-.8],R:[-1.1+.2*Math.sin(l*9),.1,-.8]})});
shot(5.5,T0(5.5),T0(6),(l,u,t)=>{const v=ez(u),k=bk((l-DD)/.35),im=l-DD-.12;C([lp(-1.9,-2.1,v),2.0,lp(2.6,2.2,v)],[-2.15,1.4,-.95],40,.03,1);const kk=Math.max(0,k);Se(t,{dead:kk});if(l<DD)plant.rotation.z=.05*Math.sin(l*40);put(dish,0,TY,0);LF.at(.4,TY+.02,.1,1.7);sit({t,x:-.55,tz:.16,hy:-.75,hx:.12,f:{e:im>0?'wide':'open',m:im>0?'o':'smile',gx:-.5,gy:.4,by:.5}});chc(['#8a7038','#6fa84a','#a89048']);drops(0);if(im>0)puff(V(-2.45,1.0,-.6),im,{r:.9,n:12,s:.12,d:.6})});
/* 6 : le chat */
const CT=wt(6,'cat')-T0(6)-.1;
shot(6,T0(6),T0(6.5),(l,u,t)=>{const v=ez(u);C([.7,2.3,lp(4.3,3.8,v)],[.68,1.6,-.8],40,-.02,1);Se(t);put(dish,-.75,TY,.1);LF.at(-.78,TY+.02,.1,1.0);const q=ez(l/.45),b=ez((l-CT)/.2);sit({t,x:-.05,lean:.1,tz:-.12*q,hy:.6,hx:.08,L:mixA([-1,.1,-.5],[-1.45,.35,-.1],q),R:[-.9,.1,-.5],f:{e:'happy',m:'grin',br:.6}});const h=inH(fork,Bo,1,.02,.05,.1);fork.rotation.set(.3,0,-.9);LV[1].at(h.x+.3,h.y+.16,h.z+.18,.36,{rz:-.5});stink(h.x+.3,h.y+.3,h.z+.2,t+3,{w:.1,h:.45,s:.05});
 put(cat,1.68,TY,-.2,-1.15,1.12);cat.pose({t,sit:1,hy:-.1+.5*b,hx:-.25*b,eye:1+.35*b*(l<CT+.35?1:0),bored:l>CT+.3,tail:.6})});
shot(6.5,T0(6.5),T0(7),(l,u,t)=>{const v=ez(u),D=T0(7)-T0(6.5);C([lp(-2.7,-3.0,v),1.55,lp(-.5,-1.0,v)],[-3.85,1.15,-6],43,0,1);Se(t,{door:1,x:-3,z:-4});const s=l>D-.7;put(cat,-3.95,-.02,lp(-3.6,-6.4,Math.min(1,l/(D-.55))),Math.PI,1.55);cat.pose({t,suit:1,walk:s?null:l*15,hy:s?-1.0*ez((l-D+.7)/.2):0,bored:1,tail:.9+.2*Math.sin(l*6)})});
/* 7 : le sac */
const PU=wt(7,'purse')-T0(7)+.12;
shot(7,T0(7),T0(8),(l,u,t)=>{const v=ez(u);C([lp(2.7,2.95,v),2.4,lp(3.3,2.9,v)],[SX-.4,1.72,-1.2],43,.02,1);const c=l>PU,im=l-PU,p=Math.abs(Math.sin(l*8.5)),q=cl(l/PU);Se(t,{fat:.55*q+.06*dec(im,30,6),op:c?0:1,pw:.03*Math.sin(l*17)*(c?0:1),x:3,z:-1});
 bo({t,x:SX-.85,z:-1.35,ry:.75,lean:c?.05:.2+.14*p,hx:c?-.1:.15,hy:c?-.6:(l%1<.5?-.1:-1.0),L:c?[-1.2,-.1,-.4]:[-1.35-.3*p,-.15,-.25],R:c?[-1.2,-.1,-.4]:[-1.35-.3*p,-.15,-.25],f:{e:c?'happy':'wide',m:c?'grin':'teeth',gx:c?0:-.7,br:c?.3:-.5}});if(!c)LV[1].at(SX,lp(2.15,1.5,q)+.1*(1-p)*(1-q),SZ,[lp(.95,.8,q),lp(.95,.6,q),.7],{ry:.1,w:.05*Math.sin(l*17)});else puff(V(SX,1.9,SZ+.2),im,{r:.7,n:10,s:.09,d:.5});
 gm({t,x:1.6,z:-3.0,ry:3.0,L:[-1,.1,-.8],R:[-1.1+.2*Math.sin(l*9),.1,-.8]})});
/* 8 : assiette vide */
shot(8,T0(8),T0(8.5),(l,u,t)=>{const v=ez(u),H=wt(8,'and')-T0(8);C([lp(-.6,-.2,v),2.4,lp(4.2,3.7,v)],[.5,1.65,-1.2],41,0,1);Se(t,{fat:.55});put(glass,-.8,TY,.25);sit({t,x:-.35,hy:.45,hx:0,R:[-1.9,-.35,-1.2+.15*Math.sin(l*14)],f:{e:'happy',m:'smile',bl:.5}});const j=l>H;gm({t,x:.95,z:-1.3,ry:j?.0:-.3,hop:j?.2*Math.abs(Math.sin((l-H)*8)):0,hx:j?-.12:.25,hz:j?.12*Math.sin(l*8):0,L:j?[-1.35,-.35,-1.3]:[-1.25,-.1,-.5],R:j?[-1.35,-.35,-1.3]:[-1.25,-.1,-.5],f:{e:j?'happy':'wide',m:j?'open':'o',br:j?.5:0,bl:.7,gy:j?0:.7,wet:j?1:0}});const h=mid(Gm);put(dish2,h.x,h.y-(j?.5:.12),h.z+(j?.0:.15),0,j?.85:1);dish2.rotation.x=j?1.4:.45});
shot(8.5,T0(8.5),T0(9),(l,u,t)=>{const q=eo(l/.3);C([-.05,2.05,1.35],[0,1.68,-1.6],41,-.03+.05*u,1);Se(t,{fat:.55,nch:1});gm({t,x:0,z:lp(-1.9,-1.25,q),lean:.26*q,hx:-.2,hz:.1*Math.sin(l*5),L:[-1.3,-.02,-.55],R:[-1.3,-.02,-.55],f:{e:'wide',m:talk(l,'open','smile'),by:.8,bl:.7}});const h=mid(Gm);put(dish2,h.x,h.y+.0,h.z+.12);LV[1].at(h.x,h.y+.03,h.z+.12,.72,{w:.05*Math.sin(l*15)})});
/* 9 : yum... et il décolle */
const YU=wt(9,'yum')-T0(9),GU=YU+.42;
shot(9,T0(9),T0(9)+GU,(l,u,t)=>{const v=ez(u),y=l>YU-.04;C([.1,2.05,lp(2.5,1.55,v)],[0,1.86,-1.3],38,0,1);Se(t,{fat:.55});place({ng:1});LF.at(0,TY+.03,.05,.8);sit({t,lean:.02,hz:tr(t,1.5),hx:y?-.08:.04,f:{e:y?'happy':'wide',m:y?'wavy':l<.25?'wavy':'teeth',br:1,by:y?0:.4,gx:y?0:(l%.5<.25?.5:-.4),bl:.2}});sweatOn(Bo,t)});
shot(9.5,T0(9)+GU,T0(10),(l,u,t)=>{const g=.32*Math.max(0,bk((l-.05)/.22))+.68*Math.max(0,bk((l-.42)/.3)),i2=l-.5,sh=(dec(l-.1,55,7)*.05+dec(i2,45,4)*.12);C([.7+sh,2.9+sh,lp(6.4,7.7,eo((l-.35)/.4))],[-.45,lp(1.6,2.35,ez((l-.35)/.4)),-.8],46,.0,1);const q=cl(g);Se(t,{br:ez((l-.42)/.16),fat:lp(.55,1,cl(bk((l-.6)/.3))),pw:.05*dec(l-.7,30,5),nch:l>.45});big(g,.06*dec(l-.12,26,5)+.05*dec(i2,24,4));
 if(l<.45)sit({t,z:lp(HZ,-1.9,q),lean:-.25,L:[-2.7,-.3,-.1],R:[-2.7,-.3,-.1],f:{e:'wide',m:'shout',by:.8}});else{const a=eo((l-.42)/.4);bo({t,sit:1,x:-.1,z:lp(-1.6,.12,a),y:lp(.3,TOP-.36,bk((l-.42)/.4))+.5*Math.sin(cl((l-.45)/.5)*3.14),rz:.25*dec(l-.45,14,3),L:[-2.95,-.55+.25*Math.sin(l*20),-.05],R:[-2.95,-.55-.25*Math.sin(l*20),-.05],f:{e:'wide',m:'shout',by:.8}})}
 gm({t,x:-1.55,z:1.5,ry:.6,hx:-.35,hop:.25*Math.abs(Math.sin(l*8)),L:[-2.5,-.3,-.3],R:[-2.5,-.3,-.3],f:{e:'happy',m:'open',bl:.7}});chc(KE);drops(1);if(i2>0){burst(V(0,1.6,.7),i2,{n:40,w:2.7,up:3.6,s:1.3});puff(V(0,.2,.6),i2,{r:3,n:26,s:.3,d:.8})}});
/* 10 : encore de la sauce */
shot(10,T0(10),T0(11),(l,u,t)=>{const v=ez(u);C([lp(1.4,.5,v),2.5,7.4-v*.5],[.2,2.15,-.4],45,0,1);Se(t,{br:1,fat:1,nch:1});big(1,.006*Math.sin(l*8));up({t,hx:.3,hy:.3,lean:.15,f:{e:'wide',m:'wavy',gy:.8,gx:.5,br:1}});const x=lp(2.9,.75,cl(l/1.55));gm({t,x,z:1.75,ry:l<1.55?-1.0:-.1,walk:l<1.55?l*13:null,wa:.8,lean:.02,hx:-.1,L:[-1.15,-.05,-.35],R:[-1.15,-.05,-.35],f:{e:'happy',m:'open',bl:.7}});const h=mid(Gm);put(pot,h.x,h.y-.45,h.z+.12,Gm.root.rotation.y,.9);stink(0,2.7,.2,t+5,{w:1.6,h:1.2,s:.14})});
/* 11 : je n'en peux plus */
shot(11,T0(11),T0(11.5),(l,u,t)=>{const v=ez(u);C([lp(-.7,-.5,v),TOP+1.35,lp(3.5,3.1,v)],[-.1,TOP+.95,0],40,0,1);Se(t,{br:1,fat:1,nch:1});big(1);up({t,lean:.12,hx:.25,hz:-.1,tz:.04,L:[-.75,-.2,-.9],R:[-.75,-.2,-.9],f:{e:l%1<.12?'closed':'open',m:'sad',br:1,gy:.6}})});
const HA=wt(11.5,'grandma')-T0(11.5),HE=TM.lines.find(q=>q.shot===11.5).end-T0(11.5);
shot(11.5,T0(11.5),T0(11.5)+HE+.28,(l,u,t)=>{const s=l>HA-.05&&l<HE,o=l>=HE;C([.35,TOP+1.35,lp(4.3,3.3,ez(l/1.2))],[-.1,TOP+1.0,.1],40,.02,1);Se(t,{br:1,fat:1,nch:1});big(1);up({t,lean:s?.22:o?-.05:.05,hx:s?-.12:.05,L:o?[-1.9,-.5,-1.5]:[-.8,.5,-.4],R:o?[-1.9,-.5,-1.5]:[-.8,.5,-.4],f:{e:s?'closed':'wide',m:s?talk(l,'shout','open'):'o',br:1,bl:.5}})});
shot(11.8,T0(11.5)+HE+.28,T0(12),(l,u,t)=>{const d=l-.22,f=1-.0;C([-.9,2.2,lp(5.9,5.5,ez(u))],[-1.7,1.4,1.3],41,0,1);Se(t,{br:1,fat:1,nch:1});big(1,0,.7);gm({t,x:-1.7,z:1.3,ry:.3,hx:-.3,L:d<0?[-1.15,-.05,-.35]:[-1.0,.2,-.4],R:d<0?[-1.15,-.05,-.35]:[-1.0,.2,-.4],f:{e:'wide',m:'flat',gy:-.5,by:.6}});const h=mid(Gm),y=d<0?h.y-.45:Math.max(0,h.y-.45-5.5*d*d);put(pot,h.x+.1,y,h.z+.22+Math.max(0,d)*.3,.3,.9);const im=d-.38;if(im>0){pot.rotation.z=-.1*dec(im,20,4);chc(GV);drops(1);burst(V(h.x+.1,.7,h.z+.6),im,{n:36,w:1.5,up:3.1,s:1.2})}});
/* 12 : quel soulagement */
const TH=wt(12,'oh')-T0(12)-.03;
shot(12,T0(12),T0(13),(l,u,t)=>{const r=ez((l-TH)/.3);C([-1.25,2.05,lp(4.4,3.9,ez(u))],[-1.75,1.7,1.3],39,0,1);Se(t,{br:1,fat:1,nch:1});big(1,0,.7);gm({t,x:-1.7,z:1.3,ry:.25,lean:.12*r,tz:.05*Math.sin(l*5)*r,hx:lp(-.15,-.28,r),hz:.1*r,L:mixA([-.6,.1,-.4],[-2.6,-.55,-1.2],r),R:mixA([-.6,.1,-.4],[-.5,.45,-.3],r),f:{e:r<.4?'wide':'closed',m:r<.4?'flat':talk(l,'open','smile'),br:r<.4?0:.9,bl:.6}})});
/* 13 : elle déteste aussi */
const duo=(t,p={},q={})=>{up({t,x:-.68,hy:.35,...p});gm({t,sit:1,y:TOP-.33,z:.12,x:.68,hy:-.35,L:[-.5,.3,-.3],R:[-.5,.3,-.3],...q})};
shot(13,T0(13),T0(13.5),(l,u,t)=>{const v=ez(u),H=wt(13,'hates')-T0(13);C([lp(.5,.3,v),TOP+1.5,lp(5.2,4.7,v)],[0,TOP+.75,0],41,0,1);Se(t,{br:1,fat:1,nch:1});big(1,.005*Math.sin(l*9));duo(t,{hy:.55,f:{e:'wide',m:l>H?'open':'o',gx:.5,by:.6}},{hy:-.1+(l>H?.4*Math.sin((l-H)*17)*Math.exp(-(l-H)*1.6):0),lean:.05,L:[-1.5,-.1,-.9],R:[-1.5,-.1,-.9],f:{e:'closed',m:'wavy',br:-.8}});stink(0,TOP,.5,t+3,{w:.9,h:.6,s:.08})});
/* 13.5 : souvenir */
const Y5=wt(13.5,'yum')-T0(13.5);
shot(13.5,T0(13.5),T0(14),(l,u,t)=>{const v=ez(u);C([lp(-.5,-.2,v),2.35,lp(4.3,3.7,v)],[.4,1.55,-1.2],40,0,1);Se(t,{l:'gold'});place();LF.at(0,TY+.03,.1,.8);const y=l>Y5-.1;Bo.pose({t,s:.66,sit:1,y:.72,z:-1.35,x:-.1,hop:y?.25*Math.abs(Math.sin((l-Y5)*8)):0,lean:.05,hx:-.15,L:y?[-2.8,-.3,-.1]:[-1.2,.0,-.7],R:y?[-2.8,-.3,-.1]:[-1.2+.2*Math.sin(l*12),.0,-.9],f:{e:y?'happy':'open',m:y?'open':l%.2<.1?'smile':'flat',bl:.8}});ptr.visible=false;Gy.pose({t,s:.92,x:1.2,z:-1.35,ry:-.4,lean:.12,hz:-.08,hop:y?.14*Math.abs(Math.sin((l-Y5)*7)):0,L:[-1.55,-.5,-1.35],R:[-1.55,-.5,-1.35],f:{e:y?'happy':'open',m:y?'open':'smile',gx:-.5,bl:.7,wet:y?1:0}})});
/* 14 : et toi, tu peux recracher */
shot(14,T0(14),T0(15),(l,u,t)=>{const q=bk(l/.25);C([-.45,TOP+1.35,lp(5.4,4.5,eo(l/.5))],[-.05,TOP+.8,.1],40,.03*q,1);Se(t,{br:1,fat:1,nch:1});big(1);duo(t,{x:-.6,hy:.05,lean:.2*q,hx:-.15,pt:1,L:mixA([-.5,.3,-.3],[-1.62,.02,-.1],q),f:{e:'open',m:talk(l,'open','smile'),br:.2,by:.5}},{x:.8,hy:-.2,hz:.12,f:{e:l<.7?'wide':'happy',m:l<.7?'o':'smile',by:.5}})});
/* 15 : les cachettes */
shot(15,T0(15),T0(16),(l,u,t)=>{const v=ez(u);C([lp(-.3,.2,v),TOP+1.6,lp(6.3,5.8,v)],[0,TOP+.7,0],41,0,1);Se(t,{br:1,fat:1,nch:1});big(1);const p=.62,k=Math.floor(l/p),a=(l%p)/p,th=a>.45;const A=th?[-2.3,.3,-.2]:[-.95,-.62,-1.35];duo(t,{hy:.3,R:A,L:[-.6,.2,-.4],f:{e:'happy',m:'open',bl:.5}},{hy:-.3,L:A,R:[-.6,.2,-.4],hz:.06*Math.sin(l*9),f:{e:'happy',m:'open',bl:.6}});
 [[Bo,0,-1],[Gm,1,1]].forEach(([c,i,s],n)=>{const h=hold(c,i),d=(a-.45)*p;if(!th)LV[1+n].at(h.x,h.y-.05,h.z+.12,.4,{rz:.2});else LV[1+n].at(h.x+s*d*3.6,h.y+3.2*d-6*d*d,h.z+d*2.6,.42,{rz:-s*d*12,rx:d*8})})});
/* 16 : pizza ! */
const PZ=wt(16,'pizza')-T0(16)-.05;
shot(16,T0(16),T0(16.5),(l,u,t)=>{const v=ez(u),y=l>PZ,j=y?.38*Math.abs(Math.sin((l-PZ)*7.5)):0;C([2.35,2.4,7.2-v*.5],[1.75,1.75,1.0],42,0,1);Se(t,{br:1,fat:1,nch:1,x:1});big(1,0,-.4);bo({t,x:1.05,z:1.5,hy:y?0:.5,hop:j,L:y?[-2.85,-.3,-.1]:[-.4,.1,-.4],R:y?[-2.85,-.3,-.1]:[-.4,.1,-.4],f:{e:y?'happy':'open',m:y?'open':'smile',bl:.5}});gm({t,x:2.5,z:1.4,ry:y?0:-.3,hop:j*.8,L:y?[-2.85,-.3,-.1]:[-.4,.1,-.4],R:y?[-2.85,-.3,-.1]:[-2.0,.2,-.6],f:{e:'happy',m:talk(l,'open','smile'),bl:.6}})});
/* 16.5 : son sac... coupe */
const RP=wt(16.5,'purse')-T0(16.5);
shot(16.5,T0(16.5),TM.dur+1,(l,u,t)=>{const D=TM.dur-T0(16.5),z=ez(l/D),q=ez((l-.3)/(RP-.1)),k=ez((l-RP)/(D-RP));C([lp(3.2,3.45,z),lp(2.5,2.3,z),lp(5.6,4.7,z)],[lp(3.45,3.5,z),lp(1.65,1.8,z),-.7],42,.03*k,1);const w=(.01+.03*k)*Math.sin(l*(40+20*k));Se(t,{br:1,nch:1,fat:.75+.12*k,pw:w,op:.03+.16*ez((l-D+.3)/.3),x:3.2,z:-1});big(1,0,-1.1);
 gm({t,x:lp(4.8,4.6,q),z:-1.0,ry:-1.25,lean:.05+.12*q,hx:.05,hy:.65,L:mixA([-.4,.1,-.3],[-2.05,-.12,-.05],q),R:[-.4,.15,-.4],f:{e:'happy',m:'smile',bl:.6}});
 const s=l>RP+.3;bo({t,x:2.45,z:-.95,ry:.7,lean:.05,hz:tr(t,1.5),hy:s?-.65:.1,L:s?[-.6,.2,-.5]:[-1.9,-.45,-1.45],R:s?[-.6,.2,-.5]:[-1.9,-.45,-1.45],f:{e:'wide',m:s?'teeth':'o',gx:s?0:.7,gy:s?0:.4,br:1,by:.7}});sweatOn(Bo,t);if(k>.2)crumb(k,l)});
const crumb=(k,l)=>{chc(KE);drops(1);for(let i=0;i<8;i++){const q=(l*1.3+i/8)%1,m=chips[i];m.visible=true;m.position.set(SX-.45+i*.13,2.05+.35*q-1.2*q*q,SZ+.35+.3*q);m.scale.setScalar(.5*(1-q))}};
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
