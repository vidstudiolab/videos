import * as T from 'three';import * as L from './lib.js';import * as S from './newhouse.js';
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
const hs=add(S.makeHouse()),crate=add(S.makeCrate()),cave=add(S.makeCellar()),onion=add(S.makeOnion()),chip=add(S.makeChip()),bag=add(S.makeBag()),lampe=add(S.makeLamp());
const box=[0,1,2].map(i=>{const g=new T.Group();mk(g,.62,.5,.55,['#d9a066','#e2ad74','#cf9358'][i],0,0,0,.03);mk(g,.12,.51,.56,'#f3dcae',0,0,0,.02);return add(g)});
const pil=add(new T.Group());mk(pil,.8,.55,.26,'#ffffff',0,0,0,.12);mk(pil,.82,.1,.27,'#ff8fb8',0,.12,0,.05);
/* actors */
const SK='#f2b48a';
const Bo=makeChar({skin:SK,shirt:'#ff7a2c',sleeve:'#ff7a2c',stripe:'#fff0d8',pants:'#3f5fae',shoe:'#ffffff',hair:'messy',hc:'#7a3418',brow:'#5e2610',fr:1});
const Si=makeChar({skin:SK,shirt:'#ffe14a',sleeve:'#ffe14a',overall:'#8a5fd8',pants:'#8a5fd8',shoe:'#ff5f8f',hair:'tails',hc:'#8a3c1c',tie:'#4fd0c0',brow:'#5e2610'});
const ALL=[Bo,Si];ALL.forEach(c=>sc.add(c.root));const eB=L.makeEyes(Bo,{iris:'#3f9a5a'}),eS=L.makeEyes(Si,{iris:'#8a5a2c'});
const fingers=(c,i)=>{const e=c.arms[i].e;for(let k=0;k<4;k++)mk(e,.062,k===(i?0:3)?.14:.14,.13,c.o.skin,-.105+k*.07,-.5,0,.028);mk(e,.08,.17,.12,c.o.skin,(i?-1:1)*.19,-.4,0,.03).rotation.z=(i?1:-1)*-.6};
for(const c of ALL){fingers(c,0);fingers(c,1)}
const ptr=mk(Bo.arms[1].e,.075,.26,.11,SK,-.03,-.6,.02,.03);
const teM=new T.MeshStandardMaterial({color:'#38a8ff',roughness:.12,emissive:0x2f9cff,emissiveIntensity:.25}),tears=[...Array(90)].map(()=>{const m=new T.Mesh(new T.SphereGeometry(.085,10,8),teM);sc.add(m);return m});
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
const C=(a,b,f=40,r=0,K=1.3)=>{a=a.map((v,i)=>b[i]+(v-b[i])*K);cam.position.set(...a);cam.up.set(0,1,0);cam.fov=f*1.27;cam.updateProjectionMatrix();cam.lookAt(...b);if(r)cam.rotateZ(r);cam.updateMatrixWorld()};
const mix=(a,b,u)=>a.map((v,i)=>lp(v,b[i],u)),mixA=(a,b,g)=>[0,1,2,3,4].map(i=>lp(a[i]||0,b[i]||0,g));
const blink=(t,f)=>((t%2.7)<.11&&(!f.e||f.e==='open'||f.e==='wide'))?{...f,e:'closed'}:f;
const put=(o,x,y,z,ry=0,s=1)=>{o.visible=true;o.position.set(x,y,z);o.rotation.set(0,ry,0);o.scale.setScalar(s);return o};
const hold=(c,i)=>{c.root.updateMatrixWorld(true);const v=V();c.arms[i].hold.getWorldPosition(v);return v},mid=c=>hold(c,0).add(hold(c,1)).multiplyScalar(.5);
const LAUGH={e:'happy',m:'open',by:.6},SHOCK={e:'wide',m:'o',br:.5,by:.8};

const sweatOn=(c,t)=>{sweat.forEach((m,i)=>{const q=(t*1.6+i/6)%1,s=i%2?1:-1,v=V(s*(.4+q*.5),.75+q*.5-q*q*1.1,.2);c.head.localToWorld(v);m.visible=true;m.position.copy(v)})};
const poseC=(c,p,rx,ry,rz,o)=>{const e=new T.Euler(rx,ry,rz,'YXZ'),v=V(0,1.3,0).applyEuler(e);c.pose({...o,x:p.x-v.x,y:p.y-v.y,z:p.z-v.z,rx,ry,rz})};
const SH=[];const shot=(id,a,b,f)=>SH.push({id,a,b,f});let LAB=null;
chM.forEach((m,i)=>m.color.set(['#ffcf4a','#ffe27a','#ffb93a','#fff0b0'][i]));
const bx=chips.map(m=>m.geometry),bl=new T.SphereGeometry(.09,12,10),drops=b=>chips.forEach((m,i)=>m.geometry=b?bl:bx[i]);
const LF=['#2fa83c','#4fd05a','#ff6f91','#ffd257'],CG=['#ffcf4a','#ffe27a','#ffb93a','#fff0b0'],chc=q=>chM.forEach((m,i)=>m.color.set(q[i]));
let FLS=0,SPL=null;const CY={};const PC=['#d9a066','#f3dcae','#fff0d2','#ffd23c'];
const talk=(t,a='open',b='o')=>t%.24<.14?a:b;
const dec=(x,w=50,d=8)=>x>0?Math.sin(x*w)*Math.exp(-x*d):0,bmp=x=>x>0?Math.abs(Math.sin(x*11))*Math.exp(-x*4.5):0;
const zz=(q,x,y,z)=>{if(q>0&&q<1)lab('ZZZ',x+q*.25,y+q*.5,z,cl(q*5)*1,{col:'#ffffff',sz:70+60*q})};
const YS=.47,SS=.82; // la petite sœur est debout sur un carton
const bo=p=>{const E=p.E||{r:0};Bo.pose({z:-1.3,lean:.22,L:[-1.0,.12,-.45],R:[-1.0,.12,-.45],...p,f:{...(E.r?{e:'none'}:{}),...(p.f||{})}});eB.set(E);ptr.visible=!!p.pt};
const si=p=>{const E=p.E||{r:0};Si.pose({s:SS,y:YS,z:1.3,ry:Math.PI,lean:.18,L:[-1.0,.12,-.45],R:[-1.0,.12,-.45],...p,f:{...(E.r?{e:'none'}:{}),...(p.f||{})}});eS.set(E)};
const Se=(t,o={})=>{light(o.l||'hall',o.x||0,1.3,o.z||0);hs.visible=true;hs.right.visible=cam.position.x<5.8;hs.front.visible=cam.position.z<6.7;hs.door(o.door??1);hs.glow.forEach(m=>m.scale.y=t%3.1<.13?.1:1);if(!o.nc)crate.visible=true;if(!o.nb)put(bag,.8,1.17,.12,Math.PI-.4,.78)};
const Ca=(t,o={})=>{light('bed',0,1,0);hs.visible=false;cave.visible=true;pt.position.set(-1.7,2.3,.6);pt.intensity=26;pt2.position.set(3.6,4.2,-1.6);pt2.intensity=22;hemi.intensity=1.5;fill.intensity=.55};
const tear=(c,E,l,o={})=>{c.root.updateMatrixWorld(true);const n=o.n||44;for(let i=0;i<n;i++){const k=(o.k0||0)+i,s=i%2,q=(l*1.5+i/n*3)%1,b=l-q/1.5;if(b<0||k>=90)continue;const m=tears[k],p=E.world(s,V((s?.3:-.3),-.5,.75)),d=c.root.rotation.y>2?-1:1,g=o.g??1;m.visible=true;p.x+=(s?1:-1)*q*(.55+.3*Math.sin(i*2.4))*g;p.y+=q*1.9*g-4.2*q*q;p.z+=d*q*(1.5+.4*Math.cos(i*3.1))*g;m.position.copy(p);m.scale.setScalar((o.s||1)*(1.25-.5*q))}};
const tr=(t,a=1)=>Math.sin(t*61)*.012*a;
/* 1 : il plonge par-dessus les cartons, ses yeux jaillissent */
const I1=.2,fly=(im)=>{const D=[[-1,1.0,.5,5],[1.15,1.35,.3,-6],[.35,1.9,-.2,4]],P=[[-.72,1.42,-.1],[-.68,1.92,-.08],[.78,1.42,0]];box.forEach((g,i)=>{const[a,b,c,r]=D[i],p=P[i],q=Math.max(0,im);g.visible=q<1.3;g.position.set(p[0]+a*q*2.6,p[1]+b*3.1*q-5.5*q*q,p[2]+c*q*3.2);g.rotation.set(r*q,r*q*.7+i*.3,r*q*.5)})};
const op=(l,t,sh=0)=>{const q=cl(l/I1),im=l-I1,e=bk((im+.03)/.2);const w=dec(im,34,6);bo({t,x:0,z:lp(-2.9,-1.15,q),y:.75*(1-q*q),rx:.5*(1-q),rz:.16*(1-q),lean:lp(.1,.42,q),hx:lp(-.7,-.3,q)+.12*w,hz:.05*w+tr(t,.5),L:im<0?[-2.5,.3,-.1]:[-1.15,.2,-.3],R:im<0?[-2.5,.3,-.1]:[-1.15,.2,-.3],E:{r:lp(.2,.47,Math.max(0,e))*(1+.06*w),br:-.5,p:lp(1.2,.75,e)},f:{m:im<0?'shout':l<.75?talk(l,'open','teeth'):'grin',bl:.6}})};
shot(1,0,T0(1.5),(l,u,t)=>{const im=l-I1,sh=dec(im,60,7)*.07;C([.12+sh,2.2+sh,lp(3.0,4.0,eo((l-.1)/.3))],[0,1.75,-1.2],40,.03*Math.sin(l*3),1);Se(t,{nb:1,door:0});fly(im);op(l,t);chc(PC);if(im>0){burst(V(0,1.2,-.1),im,{n:26,w:1.5,up:2.8,s:.8,y0:1.17});puff(V(0,1.1,0),im,{r:1.2,n:14,s:.13,d:.6})}});
/* 1.5 : « si tu clignes » (doigt vers le spectateur), puis la cave s'ouvre */
const SL=wt(1.5,'sleep')-T0(1.5)-.06;
shot(1.5,T0(1.5),T0(1.5)+SL,(l,u,t)=>{C([.1,2.15,4.0-u*.2],[0,1.75,-1.2],40,0,1);Se(t,{nb:1,door:0});const q=bk(l/.22);bo({t,z:-1.15,lean:.42,hx:-.3,hz:.06*Math.sin(l*9)+tr(t,.5),pt:1,L:mixA([-1.15,.2,-.3],[-2.0,-.05,-.1],q),R:[-1.15,.2,-.3],E:{r:.47+.02*Math.sin(l*20),br:-.7,p:.75},f:{m:talk(l,'open','teeth'),bl:.6}})});
shot(1.7,T0(1.5)+SL,T0(2),(l,u,t)=>{const v=eo(l/1.1),k=bk((l-.05)/.5);C([lp(.6,1.75,v),lp(2.0,1.85,v),lp(.2,-1.15,v)],[2.05,1.35-.15*v,-6],40,.04*Math.sin(l*2.5),1);Se(t,{nb:1,door:Math.max(0,k),x:2,z:-4});puff(V(2.05,.2,-4.6),l-.1,{r:1.2,n:12,s:.14,d:.8})});
/* 2 : plan large, les deux portes */
const NI=wt(2,'nice')-T0(2)-.1,BA=wt(2,'one',1)-T0(2)-.05;
shot(2,T0(2),T0(2)+NI,(l,u,t)=>{const v=ez(u);C([3.4-v*.3,3.7,9.3-v*.5],[-.05,1.6,-1.5],41,0,1);Se(t);bo({t,lean:.1,L:[-.3,.12,-.5],R:[-.3,.12,-.5],hy:-.5,f:{e:'open',m:'smile',gx:-.5}});si({t,lean:0,hy:.5,L:[-2.4,.5,-.2],R:[-.3,.12,-.5],f:{e:'open',m:'smile'}})});
shot(2.3,T0(2)+NI,T0(2)+BA,(l,u,t)=>{const v=eo(l/.6);C([lp(-1.2,-1.75,v),2.0,lp(.9,-.6,v)],[-2.15,1.75,-7],41,0,1);Se(t,{nc:1,nb:1,x:-2,z:-6});if(l<.7){chc(['#ffe14a','#ffffff','#ff8fb8','#ffd23c']);burst(V(-2.15,1.6,-5.6),l,{n:20,w:1.6,up:2.2,s:.6})}});
shot(2.6,T0(2)+BA,T0(3),(l,u,t)=>{const v=eo(l/.9);C([lp(1.0,1.8,v),2.1,lp(-.4,-1.6,v)],[2.05,1.2,-6.4],40,-.05*v,1);Se(t,{nc:1,nb:1,x:2,z:-6,door:1+.05*Math.sin(l*7)})});
/* 3 : concours de regard, de profil */
const ST0=wt(3,'staring')-T0(3)-.1;
const prof=(x,y,z,ty,f=40,r=0)=>C([x,y,z],[0,ty,0],f,r,1);
shot(3,T0(3),T0(4),(l,u,t)=>{const v=ez(u),q=bk((l-ST0)/.25),a=ez((l-ST0+.35)/.3);prof(8.3-v*.8,2.35,.0,1.6);Se(t);bo({t,lean:.05+.3*a,L:mixA([-.4,.12,-.6],[-1.15,.2,-.3],a),R:mixA([-.4,.12,-.6],[-1.15,.2,-.3],a),hx:-.15*a,E:{r:lp(.15,.3,q),br:-.6},f:{m:'grin'}});si({t,lean:.02+.26*a,L:mixA([-.4,.12,-.6],[-1.15,.2,-.3],a),R:mixA([-.4,.12,-.6],[-1.15,.2,-.3],a),hx:.0,E:{r:lp(.15,.34,q),br:-.7},f:{m:'teeth'}})});
/* 4 : des assiettes */
const DI=wt(4,'dinner')-T0(4)-.12;
shot(4,T0(4),T0(4.5),(l,u,t)=>{const v=ez(u),q=bk((l-DI)/.3),s=Math.floor(l*4)/4;C([.9-v*.5,2.2,3.9],[0,1.85,-1.2],40,.03,1);Se(t);bo({t,lean:.35,hx:-.22,hz:tr(t,1.2),E:{r:lp(.3,.38,cl(l/DI))+.17*Math.max(0,q)+.01*Math.sin(l*22),br:-.5,p:lp(1,.7,q),red:.25},f:{m:'teeth',bl:.7}});put(lampe,-.86,1.17,-.1,0,.72);sweat.forEach(m=>m.scale.y=1.4);sweatOn(Bo,t)});
/* 4.5 : des pizzas */
const PI2=wt(4.5,'pizzas')-T0(4.5)-.1;
shot(4.5,T0(4.5),T0(5),(l,u,t)=>{const q=bk((l-PI2)/.3),im=l-PI2-.15,sh=dec(im,50,6)*.06;C([-.55+sh,2.05+sh,lp(-2.7,-3.75,ez(q))],[0,1.95,1.2],41,-.03,1);Se(t);si({t,lean:.3,hx:-.2,hz:.06*Math.sin(l*5)*q,E:{r:lp(.4,.74,q)*(1+.05*dec(im,30,5)),br:-.6,p:lp(1,.8,q)},f:{m:'grin',bl:.7}})});
/* 5 : je souffle */
const BL=wt(5,'blew')-T0(5);
shot(5,T0(5),T0(5.5),(l,u,t)=>{const b=l>BL?Math.min(1,(l-BL)/.12)*cl((1.55-l)/.2):0;C([5.9,2.4,-2.5],[0,1.75,.3],43,0,1);Se(t,{nb:1});hs.right.visible=false;bo({t,lean:.4-.25*(1-cl(l/BL)),hx:-.25,E:{r:.5,br:-.7,red:.3,p:.75},f:{m:'o',bl:b>0?1:.8}});si({t,lean:.22-.05*b,hx:-.1*b,hz:.02*Math.sin(l*50)*b,E:{r:.72,br:0,p:.8},f:{m:'flat'}});
 chc(['#ffffff','#fff3c0','#ffd0e0','#cfeaff']);if(b>0)for(let i=0;i<40;i++){const m=chips[i],[a,c,d,r]=m.userData,q=((l-BL)*1.5+i/40)%1;if((l-BL)*1.5<i/40*.6)continue;m.visible=true;m.position.set(a*(.25+q*1.9),1.95+(c-.6)*(.4+q*3.4),-.35+q*6);m.rotation.set(r*q,r*q,0);m.scale.set(1.9,.2,2.2)}if(b>0)puff(V(0,1.6,1.3),(l-BL)%.5,{r:1.4,n:16,s:.13,d:.5})});
/* 5.5 : elle mange une chips */
const CH=wt(5.5,'chip')-T0(5.5)+.05;
shot(5.5,T0(5.5),T0(6),(l,u,t)=>{C([.5,2.05,-3.5+u*.15],[0,1.8,1.2],40,0,1);Se(t);const q=ez(l/CH),im=l-CH,cr=im>0?Math.abs(Math.sin(im*16)):0;si({t,lean:.15,hx:-.12+.03*cr,L:[-1.0,.12,-.45],R:mixA([-1.0,.2,-.6],[-1.55,-.35,-1.35],q),E:{r:.7,br:.1,p:.8,by:0},f:{m:im>0?(cr>.5?'teeth':'flat'):q>.6?'open':'flat'}});if(im<.05){const h=hold(Si,0).lerp(Si.head.localToWorld(V(-.12,.14,.62)),ez((q-.3)/.6));put(chip,h.x,h.y,h.z-.05,0,1.15);chip.rotation.set(0,.2,.3)}if(im>0){chc(['#ffc83c','#ffdb70','#f2b02c','#ffe9a0']);burst(V(.0,1.45,.45),im,{n:16,w:.7,up:1.0,s:.45,z:-.6,y0:1.17})}});
/* 6 : l'oignon, puis les grandes eaux */
const ON=wt(6,'onion')-T0(6)-.05;
shot(6,T0(6),T0(6)+ON+.42,(l,u,t)=>{const q=bk((l-ON+.25)/.3);C([-.5,2.05,-3.6],[0,1.8,1.2],40,0,1);Se(t);si({t,lean:.15,hx:-.1,L:mixA([-.4,.1,-.6],[-1.85,-.1,-.25],q),E:{r:.7,br:-.6,p:.8,lid:.12},f:{m:'grin'}});const h=hold(Si,1);if(q>.05)put(onion,h.x,h.y+.12,h.z-.2,l*2,1.5)});
shot(6.5,T0(6)+ON+.42,T0(7),(l,u,t)=>{C([.45,2.3,4.4],[0,1.75,-1.2],41,.04*Math.sin(l*9),1);Se(t,{nb:1});const r=cl(l/.2);bo({t,lean:.3,hx:-.2+.05*Math.sin(l*30),hz:.06*Math.sin(l*23),L:[-1.15,.2,-.3],R:[-1.15,.2,-.3],E:{r:.56+.03*Math.sin(l*26),br:.9,by:.4,p:.55,red:r},f:{m:l%.24<.12?'wavy':'shout',bl:1}});tear(Bo,eB,l+.12,{n:84,s:1.1});put(onion,.8,1.42,.35,l*2,1.0)});
/* 7 : ses yeux tremblent */
shot(7,T0(7),T0(7.5),(l,u,t)=>{const v=ez(u),k=ez((l-.5)/.3);C([.55-v*.3,1.95,lp(-3.6,-3.0,v)],[0,1.85,1.2],40,0,1);Se(t);si({t,lean:.15,hx:-.1,hz:tr(t,2*k),E:{r:.68+.02*k*Math.sin(l*44),br:.7*k,by:.2*k,p:lp(.8,.5,k),gx:.35*k+.06*k*Math.sin(l*50),gy:.25*k,lid:.1*k+.08*k*Math.sin(l*37)},f:{m:k>.4?'wavy':'flat',bl:.5}})});
/* 7.5 : presque */
shot(7.5,T0(7.5),T0(8),(l,u,t)=>{const v=ez(u);C([6.0-v*.9,2.5,-2.6+v*.2],[0,1.75,.1],41,0,1);Se(t,{nb:1});hs.right.visible=false;bo({t,z:-1.12,lean:.3+.12*v,hx:-.22,hz:tr(t,1),E:{r:.52,br:-.8,red:.6,p:.7},f:{m:'grin',bl:.8}});si({t,lean:.08,hx:.0,hz:tr(t,2),E:{r:.66+.015*Math.sin(l*44),br:.7,p:.5,lid:.12,gx:.35},f:{m:'wavy'}})});
/* 8 : dans son œil, la porte de la cave */
const EY=wt(8,'eyes')-T0(8)-.15,D8=wt(8,'and')-T0(8)-.1;
shot(8,T0(8),T0(8)+D8,(l,u,t)=>{const v=ez(u);C([.25,2.2,3.9],[0,1.8,-1.2],40,.05*v,1);Se(t,{nb:1});bo({t,z:-1.4+.5*v,lean:.12+.36*v,hx:-.2,E:{r:.5,br:-.2,red:.4,p:.7},f:{m:'flat'}})});
shot(8.2,T0(8)+D8,T0(8.5),(l,u,t)=>{const v=ez(l/1.7);Se(t,{nb:1});si({t,lean:.05,hx:-.05,hz:tr(t,.7),E:{r:.7,br:.7,p:.6,lid:.02+.04*Math.sin(l*9),refl:1},f:{m:'wavy'}});Si.root.updateMatrixWorld(true);const p=eS.world(0,V(0,0,1));C([lp(.1,p.x-.05,v),lp(2.0,p.y+.02,v),lp(-2.9,p.z-1.12,v)],[lp(0,p.x,v),lp(1.85,p.y,v),p.z],40,0,1);Se(t,{nb:1})});
/* 8.5 : derrière moi */
shot(8.5,T0(8.5),T0(9),(l,u,t)=>{const v=ez(u);C([lp(-.9,-.6,v),2.2,lp(3.4,2.7,v)],[lp(.5,1.1,v),1.65,-3],38,0,1);Se(t,{nb:1,door:.75+.3*v,x:1});const k=ez((l-.35)/.4);bo({t,z:-1.3,x:-.6,lean:.1,hy:.75*k,hx:0,L:[-.5,.1,-.4],R:[-.5,.1,-.4],E:{r:.45,br:.5,gx:.8*k,p:.7},f:{m:'o'}})});
/* 9 : elle a peur */
shot(9,T0(9),T0(10),(l,u,t)=>{const v=ez(u);C([.3,2.0,lp(-2.5,-2.0,v)],[0,1.7,1.2],38,0,1);Se(t,{nb:1});si({t,lean:.02,hx:.0,hz:.08+tr(t,.8),tz:tr(t,1),L:[-1.05,-.45,-1.5],R:[-1.05,-.45,-1.5],E:{r:.45,br:1,by:.3,p:1.15,gx:.3,gy:.15,lid:.08},f:{m:'sad',bl:.5}});tear(Si,eS,l,{n:8,s:.55,g:.12})});
/* 10 : je pourrais gagner */
shot(10,T0(10),T0(10.5),(l,u,t)=>{const v=ez(u);C([-.35,2.15,lp(3.5,3.1,v)],[.05,1.86,-1.2],38,0,1);Se(t,{nb:1});bo({t,lean:.15,hx:-.05,hz:-.06,E:{r:.5,br:lp(-.4,.6,ez((l-.7)/.4)),p:.9,gy:-.2*v,lid:.06},f:{m:l<1?'flat':'smile'}})});
/* 10.5 : alors j'ai cligné */
const BK=wt(10.5,'blinked')-T0(10.5)+.1;
shot(10.5,T0(10.5),T0(10.5)+BK+.62,(l,u,t)=>{C([-.2,2.15,lp(3.1,2.4,ez((l-BK)/.4))],[.05,1.85,-1.2],38,0,1);Se(t,{nb:1});const q=ez((l-BK+.12)/.22),d=eo((l-BK-.15)/.25);bo({t,lean:.15,hx:-.05+.12*q-.1*d,hz:-.06,E:d<.97?{r:lp(.5,.13,d),br:.5,p:.9,lid:q*(1-cl(d*2.2)),lash:q>.15&&d<.4}:{r:0},f:{e:d<.97?'none':'happy',m:'smile',bl:.5,br:.4}});const im=l-BK-.15;chc(['#ffffff','#fff3c0','#ffe14a','#cfeaff']);if(im>0){puff(V(0,1.0,-.75),im,{r:1.2,n:12,s:.08,d:.5})}});
shot(10.8,T0(10.5)+BK+.62,T0(11),(l,u,t)=>{C([7.6,2.7,2.2],[0,1.85,.25],41,0,1);Se(t,{nb:1});hs.right.visible=false;const j=Math.abs(Math.sin(l*7.5+.3));bo({t,lean:.0,L:[-.3,.12,-.5],R:[-.3,.12,-.5],hx:-.12,f:{e:'happy',m:'smile'}});si({t,lean:0,y:YS+j*.75,ry:Math.PI+l*4.5,L:[-2.9,-.3,-.1],R:[-2.9,-.3,-.1],f:{e:'happy',m:'open',bl:.7}});chc(['#ff6b57','#ffe14a','#4fc06a','#3fa0e8']);burst(V(0,2.2,1.2),l+.05,{n:40,w:2,up:3.2,s:.8,z:0})});
/* 11 : la nuit, des petits pas */
const slp=(p={})=>bo({z:-1.05,y:.02,x:-.62,sit:1,lean:-.12,L:[-.7,.1,-.7],R:[-.7,.1,-.7],...p});
const PLP=[4.4,-2.6,1.6];
const stairs=(q)=>{const z=lp(-3.0,2.6,q),i=cl((2.2-z)/.62,0,9);return[4.4,Math.max(0,.33*Math.min(9,Math.ceil(i))),z]};
const pillow=(c,o={})=>{const h=mid(c);pil.visible=true;pil.position.copy(h);pil.rotation.set(0,c.root.rotation.y,.05);pil.scale.setScalar(.85)};
shot(11,T0(11),T0(12),(l,u,t)=>{const v=ez(u),D=T0(12)-T0(11);C([1.3,2.9,lp(8.6,8.2,v)],[lp(1.95,2.15,v),2.0,-.6],52,0,1);Ca(t);const hr=l>1.15;slp({t,hy:hr?.75:0,lean:hr?0:-.12,E:{r:0},f:hr?{e:'wide',m:'o',by:.6,gx:.6}:{e:'open',m:'sad',br:.7,gy:l%1.2<.6?.4:-.2}});const q=cl((l-.9)/(D-.9))*.42,[x,y,z]=stairs(q);if(l>.9){si({t,x,y:y+.12*Math.abs(Math.sin(l*14)),z,ry:-.1,lean:0,walk:l*14,wa:.6,L:[-1.0,-.35,-.9],R:[-1.0,-.35,-.9],E:{r:0},f:{e:'wide',m:'flat',br:.8}});pillow(Si)}});
/* 12 : elle a la belle chambre, elle dort dans la mienne */
const CM=wt(12,'and')-T0(12)-.05;
shot(12,T0(12),T0(12)+CM,(l,u,t)=>{const v=ez(u);C([1.7-v*.1,2.3,7.4-v*.4],[.95,1.45,.3],40,0,1);Ca(t);slp({t,hy:.6,lean:.02,E:{r:0},f:{e:'open',m:'o',by:.5,gx:.6}});const q=ez(l/.7);si({t,y:0,x:lp(3.4,2.0,q),z:1.2,ry:lp(-1.1,-.15,q),lean:0,walk:l<.7?l*13:null,L:[-1.0,-.35,-.9],R:[-1.0,-.35,-.9],E:{r:0},hx:.05,f:{e:'open',m:l>.7?'wavy':'flat',br:1,wet:1}});pillow(Si)});
const bed2=(t,p={},r={})=>{slp({t,lean:0,L:[-.75,.55,-.5],R:[-.7,.05,-.8],hz:-.06,...p});si({t,x:.42,y:.12,z:-1.02,ry:0,sit:1,lean:-.02,tz:0,hz:.3,L:[-.7,.05,-.8],R:[-.7,.05,-.8],...r})};
shot(12.5,T0(12)+CM,T0(13),(l,u,t)=>{const v=ez(u),b=Math.abs(Math.sin(l*7))*Math.exp(-l*4);C([lp(.5,.2,v),2.35,lp(4.9,4.3,v)],[-.1,1.5,-1],38,0,1);Ca(t);bed2(t,{y:.02+b*.2,hy:.25,f:{e:l<.9?'open':'happy',m:'smile',gx:.5}},{y:.12+b*.45,f:{e:l<1.0?'happy':'closed',m:'smile',bl:.6}})});
/* 13 : à envoyer */
shot(13,T0(13),T0(13.5),(l,u,t)=>{const v=ez(u);C([lp(-1.6,-1.2,v),2.9,6.2-v*.4],[0,1.45,-1],40,0,1);Ca(t);bed2(t,{hz:-.12+.02*Math.sin(l*3),f:{e:'happy',m:'smile',bl:.5}},{hz:.34+.02*Math.sin(l*3),f:{e:'closed',m:l%1.4<.7?'o':'smile',bl:.6}});zz((l*.6)%1,.6,2.3,-.7)});
/* 13.5 : et toi, tu as cligné */
shot(13.5,T0(13.5),T0(14),(l,u,t)=>{const q=bk((l-.02)/.2),im=l-.12;C([-.5+dec(im,50,7)*.05,2.1,lp(4.2,3.7,eo(l/.3))],[-.4,1.8,-1],40,.04*q,1);Ca(t);bed2(t,{pt:1,lean:.14*q,hz:.06*Math.sin(l*8),L:mixA([-.7,.05,-.8],[-1.85,-.1,-.1],q),E:{r:lp(.15,.4,q),br:-.7,p:.7},f:{m:talk(l,'open','grin'),bl:.6}},{x:.6,hz:.34,f:{e:'closed',m:'smile',bl:.6}})});
/* 14 : revanche */
const RE=wt(14,'rematch')-T0(14)-.05;
shot(14,T0(14),T0(15),(l,u,t)=>{const im=l-RE,q=cl((l-RE+.22)/.22),sh=dec(im,55,6)*.07;C([.5+sh,2.1+sh,lp(-3.0,-3.7,ez(q))],[0,1.8,1.2],40,0,1);Se(t,{nb:1});fly(im);chc(PC);const e=bk((im+.02)/.22);si({t,lean:lp(-.05,.34,q),hx:-.18*q,hop:im<0?.5*Math.sin(q*3.14):0,L:q<=0?[-.3,.12,-.5]:im<0?[-2.7,-.3,-.1]:[-1.15,.2,-.3],R:q<=0?[-.3,.12,-.5]:im<0?[-2.7,-.3,-.1]:[-1.15,.2,-.3],E:{r:lp(.17,.62,Math.max(0,e))*(1+.05*dec(im,30,6)),br:-.8,p:.8},f:{m:im>0?'grin':l>wt(14,'said')-T0(14)-.3?talk(l,'open','flat'):'smile'}});if(im>0){burst(V(0,1.2,.1),im,{n:24,w:1.5,up:2.6,s:.8,y0:1.17,z:-1})}});
/* 15 : face à face, puis écran partagé : les quatre paupières descendent... coupe */
const NT=wt(15,'im')-T0(15)-.06;
shot(15,T0(15),T0(15)+NT,(l,u,t)=>{const v=ez(u);prof(8.6-v*.8,2.35,0,1.62);Se(t,{nb:1});hs.right.visible=false;bo({t,lean:.35,L:[-1.15,.2,-.3],R:[-1.15,.2,-.3],hx:-.2,E:{r:.36,br:-.8},f:{m:'teeth'}});si({t,lean:.2,E:{r:.4,br:-.8},f:{m:'teeth'}})});
shot(15.5,T0(15)+NT,TM.dur+1,(l,u,t)=>{const D=TM.dur-T0(15)-NT,k=ez((l-.45)/(D-.5)),w=tr(t,1+2.5*k),z=lp(.35,0,ez(l/D));C([.1,2.1,-2.85-z],[0,2.13,1.2],41,.03,1);Se(t,{nb:1});
 si({t,lean:.15,hx:-.08,hz:-w,E:{r:.62+.012*Math.sin(l*37),br:-.7+1.1*k,p:.75,red:.2+.8*k,lid:.66*k+.07*k*Math.sin(l*29+1)},f:{m:'teeth',bl:.9}});bo({t,z:-1.3,lean:.15,hx:-.08,hz:w,E:{r:.52+.012*Math.sin(l*40),br:-.7+1.1*k,p:.75,red:.2+.8*k,lid:.66*k+.07*k*Math.sin(l*33)},f:{m:'teeth',bl:.9}});Bo.root.visible=false;if(k>0)tear(Si,eS,l-.45,{n:6,s:.6,g:.12});
 SPL=()=>{Bo.root.visible=true;Si.root.visible=false;tears.forEach(m=>m.visible=false);C([-.1,2.3,2.85+z],[0,2.17,-1.2],41,-.03,1);Se(t,{nb:1});if(k>0)tear(Bo,eB,l-.45,{n:6,s:.6,g:.12})}});
CY[15.5]=1010;
/* reflet de la cave dans ses yeux */
{hs.visible=true;[crate,cave,onion,chip,bag,lampe,pil,...box,...ALL.map(c=>c.root),...sweat,...tears,...chips,...dust].forEach(o=>o.visible=false);hs.door(1);C([1.2,1.7,-.6],[2.05,1.75,-6],62,0,1);light('hall',2,1.3,-4);fill.intensity=.2;ren.render(sc,cam);const c=document.createElement('canvas');c.width=c.height=640;const x=c.getContext('2d'),w=ren.domElement.width,h=ren.domElement.height;x.translate(640,0);x.scale(-1,1);x.drawImage(ren.domElement,0,(h-w)/2,w,w,0,0,640,640);const g=x.createRadialGradient(320,320,200,320,320,325);g.addColorStop(0,'rgba(20,8,30,0)');g.addColorStop(1,'rgba(20,8,30,.95)');x.fillStyle=g;x.fillRect(0,0,640,640);const q=new T.CanvasTexture(c);q.colorSpace=T.SRGBColorSpace;q.anisotropy=8;eS.refM.map=q;eS.refM.needsUpdate=true}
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
