import * as T from 'three';import * as L from './lib.js';import * as S from './beach.js';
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
const beach=add(S.makeBeach()),ball=add(S.makeBall()),cone=add(S.makeCone()),crab=add(S.makeCrab()),buoy=add(S.makeBuoy()),gull=add(S.makeGull()),mound=add(S.makeMound());
// petits arcs blancs autour de la main qui salue
const arcM=new T.MeshBasicMaterial({color:'#ffffff',fog:false}),arcs=[-1,1].map(s=>{const g=add(new T.Group());[.52,.74].forEach(r=>{const m=new T.Mesh(new T.TorusGeometry(r,.035,8,16,.95),arcM);m.rotation.z=(s>0?0:Math.PI)-.475;g.add(m)});return g});
seed(5);const clouds=[];for(let i=0;i<14;i++){const b=new B();for(let k=0;k<5;k++)b.box(rr(-4,4),rr(-.6,.8),rr(-1.5,1.5),rr(3.5,6),rr(1.3,2.2),rr(2.5,4),'#ffffff',{r:.55});const o=b.build(false);o.traverse(m=>{if(m.isMesh){m.material=new T.MeshStandardMaterial({color:0xffffff,roughness:1,emissive:0xffffff,emissiveIntensity:.3,fog:false});m.receiveShadow=false}});o.position.set(rr(-46,46),rr(25,42),i%3?rr(-85,-50):rr(50,75));o.userData.x=o.position.x;sc.add(o);clouds.push(o)}

/* actors */
const heO={skin:'#f0bd92',shirt:'#ffd23c',sleeve:'#f0bd92',stripe:'#ff8a2c',pants:'#1fa39a',shoe:'#f0bd92',hair:'messy',hc:'#b8461f',brow:'#8a3214',fr:1};
const giO={skin:'#8f5a3a',shirt:'#ff4f7a',sleeve:'#8f5a3a',pants:'#ffffff',shoe:'#8f5a3a',hair:'bun',hc:'#221512',brow:'#1b100d'};
const Hr=makeChar(heO),Gi=makeChar(giO);sc.add(Hr.root,Gi.root);
// de vrais doigts, pour que le salut se lise
const fingers=(c,i)=>{const e=c.arms[i].e;for(let k=0;k<4;k++)mk(e,.062,.2,.13,c.o.skin,-.105+k*.07,-.54,0,.028);mk(e,.08,.17,.12,c.o.skin,(i?-1:1)*.19,-.4,0,.03).rotation.z=(i?1:-1)*-.6};
for(const c of[Hr,Gi]){fingers(c,0);fingers(c,1);for(const s of[-1,1])mk(c.tor,.22,.12,.54,c.o.shirt,s*.34,.84,0,.04)}
const XO=[{hair:'cap',hat:'#ff3b30',hc:'#6a3a1c',shirt:'#ff3b30',pants:'#ff3b30',skin:'#c98a5c',glasses:0},{hair:'short',hc:'#d9d9de',beard:'#f2f2f4',shirt:'#5fb0ff',stripe:'#ffffff',pants:'#2f5f9a',skin:'#e8b090'},{hair:'long',hc:'#e8b84a',shirt:'#4fc0a0',pants:'#2f8f83',skin:'#f3c9a4'},{hair:'afro',hc:'#241815',shirt:'#ff9f3a',pants:'#3f74c9',skin:'#6a3f28'},{hair:'spike',hc:'#2a1a14',band:'#ff4f5e',shirt:'#3f8fe8',pants:'#ffffff',skin:'#d9a07a'},{hair:'tails',tie:'#ff5f7a',hc:'#7a4422',shirt:'#b06ae8',pants:'#ffd23c',skin:'#f0c39c'}];
const X=XO.map(o=>makeChar({shoe:o.skin,sleeve:o.skin,...o}));X.forEach(x=>sc.add(x.root));mk(X[0].tor,.4,.14,.03,'#ffffff',0,.55,.27,.01);mk(X[0].tor,.14,.4,.03,'#ffffff',0,.55,.272,.01);
const show=(o,x,y,z,p=1,t=0,s=1)=>{if(p<=0)return;o.visible=true;o.position.set(x,y+Math.sin(t*2.5)*.03,z);o.scale.setScalar(Math.max(.001,bk(p))*s);L.billboard(o,cam)};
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
const he=p=>Hr.pose({...p,f:p.nb?p.f:blink(p.t+.6,p.f||{})}),gi=p=>Gi.pose({s:.97,...p,f:p.nb?p.f:blink(p.t+1.4,p.f||{})});
const HX=0,HZ=3,GZ=-5.6,WS=19; // place du héros, place de la fille, vitesse du salut
const sky=t=>clouds.forEach(c=>{c.visible=true;c.position.x=c.userData.x+t*.8});
const Be=(t,x,y,z)=>{light('noon',x,y,z);beach.visible=true;beach.anim(t);sky(t)};
const wv=(t,k=1,up=2.62)=>[-.12,up+.5*k*Math.sin(t*WS),0,0,.6*k*Math.sin(t*WS-.8)];
const arc=(c,t,s=1)=>{const h=hold(c,0),q=Math.sin(t*WS);arcs.forEach((a,i)=>{const on=i?q>-.2:q<.2;a.visible=on;a.position.copy(h);a.quaternion.copy(cam.quaternion);a.scale.setScalar(s)})};
const SITY=-.34;
// tout le monde autour. st=1 : ils fixent le héros
const crowd=(t,o={})=>{const st=o.st??1,A=[[1,-3.7,3.0],[2,4.1,2.6],[5,-5.4,-1.6]];A.forEach(([i,x,z],k)=>{if(o.no?.includes(i))return;const a=Math.atan2((o.tx??HX)-x,(o.tz??HZ)-z);X[i].pose({x,z,y:SITY,sit:1,ry:st?a:(k%2?.4:-.5)+Math.PI*0,t,L:[-.7,.1,-.4],R:[-.7,.1,-.4],f:st?(k%2?{e:'wide',m:'o',by:.6}:{e:'half',m:'flat',br:-.5}):{e:'open',m:'smile'}})})};
const team=(t,o={})=>{const f=o.f||{e:'wide',m:'o',by:.5};[[3,-2.6,-7.3],[4,2.7,-7.6]].forEach(([i,x,z],k)=>{if(o.no?.includes(i))return;X[i].pose({x,z,ry:Math.atan2((o.tx??HX)-x,(o.tz??HZ)-z),t:t+k,f,L:[-.2,.15,-.5],R:[-.2,.15,-.5],...(o.p||{})})})};
/* 1 : sa main l'arrache du sol, la glace part dans la figure du voisin */
const c1=T0(1.5),IH=.5;
shot(1,0,c1,(l,u,t)=>{const T1=l+.11,s=Math.sin(T1*WS),im=l-IH,sh=im>0?Math.sin(im*62)*.07*Math.exp(-im*8):0;C([-.55+u*.1+sh,2.0+sh,HZ-6.5+u*.4],[-.62,1.72,HZ],46.5);Be(t,0,1,HZ);
 const hop=Math.abs(Math.sin(T1*WS*.5+.6))*.55;he({x:.12+s*.2,y:.08+hop,z:HZ,ry:Math.PI,rz:-s*.2,t,nb:1,R:[-.15,2.45+.85*s,0,0,.75*Math.sin(T1*WS-.7)],L:l<.16?[-1.5,.2,-.6]:[-.6-.5*Math.sin(t*23),1.15+.35*Math.sin(t*21),-.4],hx:-.05,hz:s*.12,f:l<.75?{e:'wide',m:'shout',br:.7,by:.6}:{e:'wide',m:'teeth',br:1}});Hr.legs[0].rotation.x=Math.sin(t*22)*.75;Hr.legs[1].rotation.x=-Math.sin(t*22)*.75;arc(Hr,T1,1);
 // glace
 const a=V(-.75,1.6,HZ-.75),e=V(-1.95,1.4,HZ-.66),q=cl((l+.04)/IH);cone.visible=true;if(q<1){cone.position.lerpVectors(a,e,q);cone.position.y+=Math.sin(q*Math.PI)*.95;cone.rotation.set(0,0,q*7.6);cone.scale.setScalar(1.35)}else{cone.position.set(-1.95,1.36-Math.max(0,im-.12)*.18,HZ-.62);cone.rotation.set(1.6,0,.15);cone.scale.setScalar(1.35)}
 X[1].pose({x:-1.95,z:HZ,y:SITY+.1,sit:1,ry:Math.PI,t,hx:im>0?-.3*Math.exp(-im*4):0,hz:im>0?.12*Math.sin(im*20)*Math.exp(-im*4):0,L:im>0&&im<.4?[-1.6,.9,-.3]:[-1.0,-.15,-1.0],R:im>0&&im<.4?[-1.6,.9,-.3]:[-1.0,-.15,-1.0],f:im>0?{e:'closed',m:'flat',br:-.8}:{e:'happy',m:'smile'}});if(im>0)burst(V(-1.95,1.4,HZ-.75),im,{n:18,w:1.5,up:1.8,s:.9,z:-1.6});
 puff(V(0,0,HZ),(l*2.6)%.6,{r:1.1,n:14,s:.2,d:.6});});
/* 1.5 : elle est là-bas, avec toute son équipe. Tout le monde regarde */
shot(1.5,c1,T0(2),(l,u,t)=>{C([.75-u*.15,3.0,HZ+6.0-u*.4],[.35,1.55,GZ+1],45);Be(t,0,1,0);he({x:-.45+Math.sin(t*WS)*.1,z:HZ-.6,y:Math.abs(Math.sin(t*WS*.5))*.14,ry:Math.PI-.15,rz:-Math.sin(t*WS)*.13,t,R:wv(t,1.25),L:[-2.2,-.55,-.7],hy:-.75,f:{e:'wide',m:'teeth',br:1}});arc(Hr,t,1);
 gi({x:1.25,z:GZ,ry:-.1,t,L:[-.2,.1,-.3],R:l<.55?wv(t*.55+.3,.7):[lp(-.12,-.2,ez((l-.55)/.3)),lp(2.6,.15,ez((l-.55)/.3)),-.2],f:l<.6?{e:'happy',m:'open'}:{e:'wide',m:'o',by:.6}});team(t);put(ball,.35,.42,GZ+.8);crowd(t,{no:[1]})});
/* 2 : seul sur sa serviette */
shot(2,T0(2),T0(3),(l,u,t)=>{const v=ez(u);C([lp(-1.4,-.6,v),lp(5.8,4.6,v),lp(HZ+11,HZ+9.6,v)],[0,1.3,-1],43);Be(t,0,1,0);he({x:0,y:SITY+.08,z:HZ,sit:1,ry:.35,t,R:wv(t),L:[-.9,-.35,-1.1],hz:.05,hy:-.1,f:{e:'open',m:'sad',br:1,gx:Math.sin(l*2.4)}});arc(Hr,t,1);crowd(t);gi({x:.8,z:GZ,ry:.0,t,R:[0,.1,-.2],f:{e:'wide',m:'o'}});team(t);put(ball,1.7,.42,GZ+.3)});
/* 3 : il s'assoit dessus, elle le catapulte */
const TH=wt(3.5,'threw')-T0(3)-.05;
shot(3,T0(3),T0(4),(l,u,t)=>{const im=l-TH,k=cl(im/.95),fl=im>0&&k<1,ld=im-.95,sh=ld>0?Math.sin(ld*60)*.09*Math.exp(-ld*8):0;C([2.6+sh,2.1+sh,HZ+6.6+(im>0?eo(im/.4)*1.5:-u)],[lp(.05,1.15,ez(im/.6)),lp(1.0,2.0,ez(im/.3))-ez((im-.55)/.4)*.75,HZ],43);Be(t,0,1,HZ);crowd(t);team(t,{no:[]});gi({x:-1,z:GZ,t,f:SHOCK});
 if(im<0){const d=ez(l/.28),j=l>.45?Math.sin(l*48)*.05*(l-.4)*3:0;he({x:j,z:HZ,y:lp(.35,SITY+.1,d)+Math.abs(j)*1.5,sit:1,ry:.3,rz:j*1.6,tz:-.12,t,nb:1,R:[.55,.12+j,.1],L:[-1.0,-.25,-.9],f:l<.62?{e:'half',m:'grin',br:-.4}:{e:'wide',m:'wavy',br:.8,gx:-.6,gy:.6}});if(l>.5)puff(V(-.3,0,HZ),(l*4)%.5,{r:.9,n:12,s:.16,d:.5})}
 else if(fl){he({x:k*1.5,z:HZ,y:Math.sin(k*Math.PI)*2.9+.3*(1-k),ry:.3,rx:k*Math.PI*2.5,t,nb:1,R:wv(t,1.2),L:[-2.4,.9,-.2],f:{e:'wide',m:'shout',br:.8}});Hr.root.position.y+=.6*Math.sin(k*Math.PI);Hr.legs[0].rotation.x=-.8;Hr.legs[1].rotation.x=.6;burst(V(0,.3,HZ),im,{n:32,w:2.2,up:3.4,s:1.2});puff(V(0,0,HZ),im,{r:1.9,n:22,s:.3,d:.7})}
 else{he({x:1.5,z:HZ-1.0,y:.27,ry:.3,rx:Math.PI/2,t,nb:1,hx:-.75,R:[-.15,2.5+.4*Math.sin(t*WS),0,0,.5*Math.sin(t*WS-.8)],L:[-2.6,.5,-.1],f:{e:'closed',m:'flat',br:.6}});arc(Hr,t,.9);burst(V(1.5,.2,HZ+.6),ld,{n:26,w:2,up:2,s:1});puff(V(1.5,0,HZ+.4),ld,{r:2,n:24,s:.3,d:.7})}});
/* 4 : enterrée dans le sable, elle ressort avec un crabe */
const UP=wt(4.5,'made')-T0(4)+.02;
shot(4,T0(4),T0(5),(l,u,t)=>{const im=l-UP,sh=im>0?Math.sin(im*60)*.07*Math.exp(-im*8):0,z=lp(0,1,ez((im-.35)/.5));C([-.75+sh,lp(1.75,2.1,z)+sh,HZ+lp(6.2,5.9,z)-u*.4],[-.55,lp(1.0,1.62,z),HZ],42);Be(t,0,1,HZ);crowd(t,{no:[1]});gi({x:1,z:GZ,t,f:{e:'open',m:'flat'}});team(t);
 const mx=-1.12,mz=HZ+.55;put(mound,mx,im>0?-.12:0,mz,.4,im>0?.95:lp(.6,1.05,ez(l/.6))*(1+(l>UP-.45?Math.sin(l*60)*.03:0)));
 if(im<0){const pat=Math.sin(l*21);he({x:-.05,y:SITY+.05,z:HZ,sit:1,ry:0,tz:.16,t,nb:1,R:[-.75,.42,-.25],L:[-1.25+pat*.16,-.75,-.5+pat*.2],hy:-.35,f:{e:l<.9?'half':'happy',m:'grin',br:-.3,gx:-.5}});puff(V(mx,.3,mz),(l*3.3)%.35,{r:.6,n:8,s:.09,d:.35})}
 else{const g=bk(im/.18);he({x:-.05,y:SITY+.05,z:HZ,sit:1,ry:0,tz:.16*(1-g)-.03,t,nb:1,R:im<.18?mixA([-.75,.42,-.25,0,0],wv(t,.8,2.5),g):wv(t,.62,2.45),L:im<.5?[-1.5,.7,-.5]:[-.8,-.2,-.9],hy:-.45,hz:.05,f:im<.55?{e:'wide',m:'shout',br:.5,gx:-.7,gy:-.6}:{e:'half',m:'flat',br:.6,gx:-.8,gy:-.6}});const h=hold(Hr,0);crab.visible=true;crab.position.set(h.x-.02,h.y+.26,h.z+.08);crab.rotation.set(0,.15,-Math.sin(t*WS)*.3);crab.scale.setScalar(.78);crab.cl.forEach((a,i)=>a.rotation.z=(i?-1:1)*(.25+.35*Math.sin(t*WS+i)));burst(V(mx,.5,mz),im,{n:36,w:1.9,up:3.2,s:1.1});puff(V(mx,0,mz),im,{r:1.4,n:20,s:.24,d:.65})}});
/* 5 : le maître nageur */
const DV=wt(5,'dove')-T0(5)-.05,LD=DV+.42;
const guard=(x,z,t,f,o={})=>X[0].pose({x,y:.27,z,ry:-Math.PI/2,rx:Math.PI/2,hx:-.8,t,L:[-2.75,.12,-.1],R:[-2.75,.12,-.1],f,...o});
const lonely=(t,f,o={})=>{he({x:-.7,y:SITY+.08,z:HZ,sit:1,ry:.25,t,nb:1,R:wv(t),L:[-.9,-.2,-1.0],f,...o});arc(Hr,t,1)};
shot(5,T0(5),T0(5.5),(l,u,t)=>{const im=l-LD,sh=im>0?Math.sin(im*60)*.09*Math.exp(-im*8):0;C([.75+sh,2.6+sh,HZ+10.6-u*.9],[.45,1.35,HZ-.5],43);Be(t,0,1,HZ);crowd(t,{no:[2]});team(t);gi({x:1.6,z:GZ,t,f:SHOCK});lonely(t,im>-.1?{e:'closed',m:'teeth',br:1}:{e:'wide',m:'wavy',br:.8,gx:.7},{hy:.3});
 if(l<DV){const x=lp(9.5,5.6,l/DV);X[0].pose({x,z:HZ+.2,ry:-Math.PI/2+.25,rx:.25,t,walk:t*17,wa:1.3,L:[-1.2+Math.sin(t*17)*.8,.3,-1],R:[-1.2-Math.sin(t*17)*.8,.3,-1],f:{e:'wide',m:'shout',br:-.8}});puff(V(x+.4,0,HZ),(l*4)%.45,{r:.7,n:10,s:.16,d:.45})}
 else{const q=cl((l-DV)/.42),sl=im>0?eo(im/.55):0,x=lp(5.6,3.3,q)-sl*.75;guard(x+1.3,HZ+.35,t,im<.1?{e:'wide',m:'shout',br:-.7}:{e:'wide',m:'grin',br:-.6});if(q<1){X[0].root.position.y+=Math.sin(q*Math.PI*.9)*1.25;X[0].root.rotation.x=lp(.9,Math.PI/2+.1,q)}else{puff(V(x+.2,0,HZ+.4),im,{r:2,n:26,s:.32,d:.8});burst(V(x-.2,.2,HZ+.5),im,{n:28,w:1.8,up:2.2})}}
 const bq=cl((l-DV-.05)/.55);buoy.visible=true;if(l<DV+.05){const h=mid(X[0]);buoy.position.set(h.x-.2,h.y+.5,h.z);buoy.rotation.set(1.2,0,0);buoy.scale.setScalar(.8)}else{buoy.position.set(lp(4.8,-.7,bq),lp(1.8,.62,bq*bq)+Math.sin(bq*Math.PI)*2.0,HZ+.12);buoy.rotation.set((1-bq)*5,bq*4,.0);buoy.scale.setScalar(lp(.8,1.0,bq))}});
shot(5.5,T0(5.5),T0(6),(l,u,t)=>{C([.4,2.1,HZ+8.0-u*.5],[.3,1.15,HZ],42);Be(t,0,1,HZ);crowd(t,{no:[2]});team(t);gi({x:1.6,z:GZ,t,f:{e:'open',m:'flat'}});lonely(t,{e:'half',m:'flat',br:.3,gx:l>.7?.8:0,gy:.3},{hy:l>.7?.35:0});put(buoy,-.7,.62,HZ+.12,4);buoy.rotation.z=.05;guard(3.85,HZ+.35,t,{e:'happy',m:'grin'},{L:[-2.75,.12,-.1],R:l>.35?[-2.9,.1,-.1,0,.0]:[-2.75,.12,-.1]});});
/* 6 : partir ou s'excuser */
shot(6,T0(6),T0(6.5),(l,u,t)=>{C([.7,2.2,HZ-5.4+u*.4],[.12,1.75,HZ],39);Be(t,0,1,HZ);he({x:0,z:HZ,ry:Math.PI-.2,t,R:wv(t,.9),L:[-.1,.08,-.2],hx:.2,hy:-.12,f:{e:'open',m:'sad',br:1,wet:1,gy:.5,gx:.3}});arc(Hr,t,1)});
shot(6.5,T0(6.5),T0(7),(l,u,t)=>{const z=HZ-.6-l*2.15;C([3.4,2.5,z-6.6],[.1,1.65,z+.2],42);Be(t,0,1,z);he({x:0,z,ry:Math.PI,t,walk:l*10,wa:.85,R:wv(t,.95),L:[Math.sin(l*10)*.4,.1,-.4],f:{e:'wide',m:'wavy',br:.9,gx:Math.sin(l*4)*.8}});arc(Hr,t,1);
 const A=[[1,-3.5,1.6],[2,3.1,2.4],[5,-3.4,-1.8],[0,-4.6,4.6]];A.forEach(([i,x,zz],k)=>X[i].pose({x,z:zz,y:i?SITY:0,sit:!!i,ry:Math.atan2(-x,z-zz),t,L:[-.6,.1,-.5],R:[-.6,.1,-.5],f:k%2?{e:'wide',m:'o',by:.6}:{e:'half',m:'flat',br:-.5}}))});
/* 7 et 8 : face à face */
const FZ=GZ+2.15;
const duo=(t,a,b)=>{he({x:0,z:FZ,ry:Math.PI+.0,t,R:wv(t,.85),L:[-.1,.08,-.2],...a});gi({x:0,z:GZ,ry:0,t,L:[-.1,.1,-.3],R:[-.1,.1,-.3],...b})};
shot(7,T0(7),T0(8),(l,u,t)=>{const v=ez(u);C([lp(-7.4,-6.7,v),2.3,lp(FZ+1.6,FZ+1.1,v)],[0,1.6,(FZ+GZ)/2+.3],39);Be(t,0,1,FZ);const talk=l>.35&&l%.3<.17;duo(t,{ry:Math.PI+.35,hx:l>.4&&l<1?.25:0,L:[-.7,-.2,-1.3],f:{e:l>.4&&l<.95?'closed':'open',m:talk?'open':'wavy',br:1,bl:.7}},{ry:-.35,f:{e:'open',m:'flat',by:.4}});arc(Hr,t,.9);team(t,{tz:FZ});put(ball,1.0,.42,GZ-.6);X[2].pose({x:7,z:-4,y:SITY,sit:1,ry:-1.5,t,f:SHOCK})});
shot(8,T0(8),T0(8.5),(l,u,t)=>{const w=wt(8,'who')-T0(8)-.03;C([.95,2.2,GZ+4.3-u*.25],[.0,1.78,GZ],37);Be(t,0,1,GZ);gi({x:0,z:GZ,ry:.08,t,nb:1,hz:.22*ez((l-w)/.18),L:l>w?[-.7,.5,-1.5]:[-.1,.1,-.3],R:l>w?[-.7,.5,-1.5]:[-.1,.1,-.3],f:l<w?{e:'open',m:'flat',by:.5}:{e:'wide',m:'o',by:.9,br:.2}});team(t,{tz:FZ})});
/* 8.5 : derrière lui, personne */
const LK=wt(8.5,'looked')-T0(8.5),NB=wt(8.5,'nobody')-T0(8.5)-.1;
shot(8.5,T0(8.5),T0(8.5)+NB,(l,u,t)=>{C([-1.5,2.75,GZ-2.7],[.1,1.7,FZ+1.5],43);Be(t,0,1,FZ);const k=ez((l-LK+.05)/.3);he({x:0,z:FZ,ry:Math.PI-k*2.2,t,hy:-k*.7,R:wv(t,.8),L:[-.1,.1,-.2],f:{e:'open',m:'flat',br:.5}});arc(Hr,t,.9)});
shot(8.6,T0(8.5)+NB,T0(8.7),(l,u,t)=>{C([0,2.3,3.2-l*.5],[0,1.4,14],44);Be(t,0,1,9);put(gull,.0,0,9.5,Math.PI+Math.sin(l*7)*.35);gull.position.y=Math.abs(Math.sin(l*9))*.06});
/* 8.7 : c'est bien lui qu'elle saluait */
shot(8.7,T0(8.7),T0(9),(l,u,t)=>{const m=wt(8.7,'me')-T0(8.7)-.12;if(l<m){C([.1,2.25,GZ+5.9-l*.4],[-.4,1.75,GZ],39);Be(t,0,1,GZ);gi({x:0,z:GZ,ry:.04,t,nb:1,hz:.08*Math.sin(t*6),L:[-.2,.15,-.5],R:wv(t*.75,.8),f:{e:'happy',m:'open',by:.5,bl:.6}});team(t,{tz:FZ,f:{e:'happy',m:'open'}})}
 else{C([.9,2.2,FZ-4.9+(l-m)*.5],[.25,1.72,FZ],39);Be(t,0,1,FZ);he({x:0,z:FZ,ry:Math.PI-.1,t,nb:1,R:wv(t,.8),L:[-1.6,-.35,-1.7],hz:-.06,f:{e:'wide',m:'open',by:.9,br:.4,bl:.9}});arc(Hr,t,.9)}});
/* 9 : elle le saluait vraiment, lui */
shot(9,T0(9),T0(10),(l,u,t)=>{const v=ez(u);C([lp(6.2,6.45,v),2.3,lp(FZ-.7,FZ-.9,v)],[.0,1.68,(FZ+GZ)/2],45);Be(t,0,1,FZ);const c=l>.5,q=c?Math.abs(Math.sin((l-.5)*WS*.5)):0,g=ez(c?(l-.5)/.2:0);
 he({x:.0,z:lp(FZ,FZ-.12,g),ry:Math.PI-.25*(1-g),t,R:mixA(wv(t,.8),[-1.6-q*.4,.0,-.15,0,0],g),L:[-.4,.2,-.8],f:l<.4?{e:'wide',m:'open',by:.7,bl:.9}:{...LAUGH,bl:.8}});if(!c)arc(Hr,t,.9);
 gi({x:.0,z:GZ+.12*g,ry:.25*(1-g),t,L:mixA([-.1,.1,-.3],[-1.6-q*.4,.0,-.15],g),R:c?[-.3,.2,-.7]:wv(t*.6+.2,.7),f:{e:'happy',m:'open',by:.4}});team(t,{f:{e:'happy',m:'open'},tz:FZ,p:{hop:Math.abs(Math.sin(t*8))*.1}});put(ball,-1.6,.42,GZ-.3)});
/* 10 : le ballon arrive */
const EN=TM.dur,J=T0(10.5),BZ=-4.5,SV=wt(10,'ball')-T0(10)-.05;
const bp=T=>{const q=cl((T-(T0(10)+SV))/(EN-T0(10)-SV)),k=q<.42?q*1.25:.525+(q-.42)*.76;return V(lp(.6,-.62,k),lp(1.9,3.05,k)+Math.sin(Math.min(1,k)*Math.PI)*3.0,lp(-14,BZ-.35,k))};
const opp=(t,hit)=>{X[2].pose({x:.6,z:-14.3,ry:0,t,R:hit?[-2.7,.1,-.1]:[-1.2,.1,-.4],L:[-1.4,.1,-.5],hop:hit?.2:0,f:{e:'open',m:'grin',br:-.5}});X[5].pose({x:-2.6,z:-12.6,ry:.1,t,L:[-1.1,.1,-.6],R:[-1.1,.1,-.6],f:{e:'wide',m:'open'}})};
shot(10,T0(10),J,(l,u,t)=>{const v=ez(u);C([lp(3.0,2.2,v),lp(2.7,2.4,v),lp(BZ+9.4,BZ+8.4,v)],[lp(.55,.35,v),lp(1.9,2.7,v),BZ-1],44);Be(t,0,1,BZ);he({x:-.1,z:BZ,ry:Math.PI-.25,t,R:wv(t,.9),L:[-.7,.3,-.9],lean:.1,f:{e:'wide',m:'open'}});arc(Hr,t,1);
 gi({x:2.0,z:BZ+1.0,ry:l<SV?-1.2:-2.5,t,L:l<SV?[-.2,.1,-.4]:[-1.75,.0,-.05],R:l<SV?[-1.6,.0,-.2]:[-.9,.1,-1.2],f:{e:'open',m:l%.32<.18?'open':'grin',br:-.2}});X[3].pose({x:-3,z:BZ+.4,ry:Math.PI-.2,t,L:[-1.1,.1,-.6],R:[-1.1,.1,-.6]});opp(t,l>SV);ball.visible=true;ball.position.copy(bp(t));ball.rotation.set(t*8,t*3,0);if(l<SV)ball.position.set(.6,1.9,-13.8)});
/* 10.5 : sa main s'arrête. Coupe */
shot(10.5,J,EN+1,(l,u,t)=>{const D=EN-J,sp=wt(10.5,'stopped')-J-.02,k=cl((l-sp)/.16),m=l-sp,v=ez(l/D);C([lp(2.6,2.1,v),lp(2.5,2.7,v),BZ-4.15],[lp(.35,.5,v),lp(2.3,2.6,v),BZ],lp(49,43,v));Be(t,0,1,BZ);
 const up=wv(t,.95),st=[-.12,2.95,0,0,.05],R0=k<=0?up:mixA(up,st,bk(k));he({x:.12,z:BZ,ry:Math.PI-.12,t,nb:1,R:R0,L:m>.1?[-1.2,.9,-.4]:[-.7,.3,-.9],hy:m>.12?-.35:0,hx:m>.12?-.32:-.15,hop:0,f:m<.12?{e:'open',m:'grin',br:-.4,gy:-.6}:{e:'wide',m:m>.55?'shout':'o',br:1,by:.9,gx:-.8,gy:-.9}});if(k<=0)arc(Hr,t,1);
 gi({x:-2.1,z:BZ+1.5,ry:Math.PI-.5,t,nb:1,L:m>.2?[-2.3,.35,-1.6]:[-2.6,.3,-.2],R:m>.2?[-2.3,.35,-1.6]:[-2.6,.3,-.2],f:m>.2?SHOCK:{e:'happy',m:'open'}});X[3].pose({x:3.0,z:BZ+3,ry:Math.PI+.3,t,f:m>.2?SHOCK:{e:'happy',m:'open'},L:[-2.6,.3,-.2],R:[-2.6,.3,-.2]});
 // le ballon s'arrête à un souffle de la main
 const h=hold(Hr,0),q=cl(l/D),e=Math.pow(q,.8),b=V(.12+.86,3.42,BZ-.55);ball.visible=true;ball.position.set(lp(-.6,b.x,e),lp(5.0,b.y,e)+Math.sin(e*Math.PI)*.35,lp(BZ-3.4,b.z,e));ball.rotation.set(t*7,t*3,0)});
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
