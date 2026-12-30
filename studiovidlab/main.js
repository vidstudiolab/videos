import * as T from 'three';import * as L from './lib.js';import * as S from './classroom.js';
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
 evil:{bg:grad('#3a0f28','#a82b35','#ff8a4a'),fog:'#b8413c',sun:'#ff9a5a',si:2.8,sp:[-8,10,9],hs:'#ff9a90',hg:'#9a4a58',hi:2.15,a:1.2,l:1.5,f:.4,ex:1}};
function light(n,tx,ty,tz){const p=PR[n];sc.background=p.bg;sc.fog.color.set(p.fog);sun.color.set(p.sun);sun.intensity=p.si;sun.target.position.set(tx,ty,tz);{const day=['morn','noon','gold','day','hall','eve','snow'].includes(n),sx=day?(tx>1?-1:tx<-1?1:-1)*Math.abs(p.sp[0]):p.sp[0],back=cam.position.z<tz?-1:1;sun.position.set(tx+sx*1.8,ty+p.sp[1]*1.8,tz+p.sp[2]*1.8*(day?back:1))};hemi.color.set(p.hs);hemi.groundColor.set(p.hg);hemi.intensity=p.hi;MAT.a.emissiveIntensity=p.a;MAT.l.emissiveIntensity=p.l;fill.intensity=p.f;fill.position.copy(cam.position);fill.target.position.set(tx,ty,tz);ren.toneMappingExposure=p.ex*1.1;night=p.a>1;pt.intensity=0;pt2.intensity=0}
let night=false;sc.fog=new T.Fog(0xffffff,40,230);

/* sets */
const add=o=>{sc.add(o);return o};
const TY=S.TY,room=add(S.makeClassroom()),desk=add(S.makeDesk({ns:1})),chair=add(S.makeChair()),ydesk=add(S.makeDesk({ns:1})),book=add(S.makeBook('THE BOOK','#e8344c',{wrap:1})),book2=add(S.makeBook('THE BOOK','#e8344c',{wrap:1})),cup=add(S.makeCupcake()),cup2=add(S.makeCupcake()),bush=add(S.makeBush(1)),bush2=add(S.makeBush(2)),pot=add(S.makeBush(3)),leaves=add(S.makeLeaves());pot.pl.visible=false;
const SKT='#f2b48c',arm=add(S.makeReach(SKT,'#7a3fe0','#9a63f5')),yh=add(S.makeHand('#b9794e','#2fbf6a')),yh2=add(S.makeHand('#b9794e','#2fbf6a'));yh2.scale.x=-1;
const pencil=new T.Group();{L.mk(pencil,.07,.5,.07,'#ffc21f',0,0,0,.02);L.mk(pencil,.075,.09,.075,'#ff8fa8',0,.28,0,.02);L.mk(pencil,.05,.09,.05,'#3a2a24',0,-.28,0,.02)}sc.add(pencil);
const stack=['#2fa0f0','#ffd23c','#3fc070','#ff8fb8','#a070e8'].map((c,i)=>{const g=new T.Group();mk(g,.78,.16,.58,c,0,0,0,.02);mk(g,.72,.11,.6,'#fff6e0',.02,0,.01,.01);g.userData=[[-.9,3.6,2.6],[.8,4.6,3.2],[1.5,4.0,2.2],[2.2,5.0,2.9],[1.1,5.6,1.8]][i];return add(g)});
const sheet=add((()=>{const t=tex(300,380,(x,w,h)=>{x.fillStyle='#ffffff';x.fillRect(0,0,w,h);x.strokeStyle='#3a4a9c';x.lineWidth=5;for(let i=0;i<9;i++){x.beginPath();for(let k=0;k<60;k++){const X=30+k*4,Y=50+i*36+Math.sin(k*1.3+i)*9*Math.sin(k*.37+i*2);k?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke()}});const m=new T.Mesh(new T.BoxGeometry(.6,.015,.76),new T.MeshStandardMaterial({color:'#ffffff'}));const p=new T.Mesh(new T.PlaneGeometry(.58,.74),new T.MeshStandardMaterial({map:t}));p.rotation.x=-Math.PI/2;p.position.y=.01;m.add(p);return m})());
/* actors */
const SK='#e8a878';
const Bo=makeChar({skin:SK,shirt:'#ffc928',sleeve:'#ffc928',stripe:'#2f6fe0',pants:'#3a4a8c',shoe:'#ff4f5f',hair:'messy',hc:'#5a3018',brow:'#3a1c0e',fr:1});
const Te=makeChar({skin:SKT,shirt:'#7a3fe0',sleeve:'#7a3fe0',pants:'#3a2f6a',shoe:'#e8344c',hair:'bun',hc:'#c8401f',brow:'#8a2a12',glasses:1});
mk(Te.tor,.5,.7,.05,'#fff6ee',0,.46,.25,.02);for(let i=0;i<3;i++)mk(Te.tor,.07,.07,.04,'#ffd257',0,.25+i*.2,.285,.02);Te.arms[0].a.visible=false;
const KD=[['long','#2a1a18','#ff8fb8','#f0c09a',-3.95,0],['afro','#241614','#3fc89a','#8a5636',-1.97,0],['spike','#f0c040','#ff5f57','#f6caa4',3.95,0],['tails','#8a3a1a','#ffffff','#f6caa4',-3.0,-2.5],['short','#1c1418','#ff9f3a','#c98a5c',-1.0,-2.5],['curly','#3a2018','#2fb0c0','#a86a44',1.0,-2.5],['bun','#e8b850','#ff6fa0','#f6caa4',3.0,-2.5],['cap','#2a1a18','#5f86e8','#e8a878',-1.97,-4.9],['long','#e07030','#58c06a','#f6caa4',.1,-4.9],['short','#6a3a20','#c070e8','#e8a878',2.1,-4.9]];
const kids=KD.map(([hair,hc,sh,skin,x,z],i)=>{const c=makeChar({skin,shirt:sh,sleeve:sh,pants:'#3a4a8c',shoe:'#ffffff',hair,hc,brow:hc,hat:'#ff5f57',tie:'#ffd257'});return Object.assign(c,{X:x,Z:z,d:add(S.makeDesk()),h:add(S.makeChair(['#ff6b57','#3fc89a','#ffd23c'][i%3])),b:add(S.makeBook('THE BOOK',['#e8344c','#2f7fe0','#3fb060'][i%3])),bag:add(S.makeBag())})});
const ALL=[Bo,Te,...kids];ALL.forEach(c=>sc.add(c.root));
const fingers=(c,i)=>{const e=c.arms[i].e;for(let k=0;k<4;k++)mk(e,.062,.14,.13,c.o.skin,-.105+k*.07,-.5,0,.028);mk(e,.08,.17,.12,c.o.skin,(i?-1:1)*.19,-.4,0,.03).rotation.z=(i?1:-1)*-.6};
fingers(Bo,0);fingers(Bo,1);fingers(Te,1);
const ptr=mk(Bo.arms[1].e,.075,.26,.11,SK,-.03,-.6,.02,.03);
const icing=L.G(Bo.head);for(const[x,y,w]of[[-.12,.325,.2],[.1,.34,.22],[.24,.2,.1]])mk(icing,w,.09,.06,'#ff8fc4',x,y,.42,.03);
/* photo de classe */
const photo=add(new T.Group());{const bt=tex(512,512,(x,w)=>{const g=x.createRadialGradient(256,200,40,256,256,380);g.addColorStop(0,'#8fc8ff');g.addColorStop(1,'#3f6fd0');x.fillStyle=g;x.fillRect(0,0,w,w);for(let i=0;i<120;i++){x.fillStyle=`rgba(255,255,255,${.05*R()})`;x.beginPath();x.arc(R()*w,R()*w,40*R(),0,7);x.fill()}});const p=new T.Mesh(new T.PlaneGeometry(9,9),new T.MeshStandardMaterial({map:bt,roughness:1}));p.position.set(0,2,-1.2);p.receiveShadow=true;photo.add(p);mk(photo,8,.2,4,'#e8a868',0,-.1,.4,.02);
 for(const[t,x,c]of[['MIA',-1.12,'#ffffff'],['POTATO',0,'#ffe04a'],['JAKE',1.12,'#ffffff']]){const s=sign(t,t==='POTATO'?1.12:.8,.36,c,'#26304a',{e:.2});s.position.set(x,.98,.66);photo.add(s);mk(photo,(t==='POTATO'?1.12:.8)+.08,.44,.04,'#d89a2a',x,.98,.63,.02)}
 const s=sign('CLASS PHOTO',2.3,.42,'#26304a','#ffffff',{e:.2});s.position.set(0,3.45,.2);photo.add(s);for(const q of[-1,1])mk(photo,.14,4.3,.14,'#e8b23a',q*1.72,1.9,.75,.03);mk(photo,3.58,.14,.14,'#e8b23a',0,4.05,.75,.03);mk(photo,3.58,.14,.14,'#e8b23a',0,-.12,.75,.03)}
photo.position.set(0,0,-3);
const bub=add(L.textBubble('POTATO','#ffffff','#1c2430',1.25));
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
const HZ=0;
const bo=p=>{Bo.pose({...p});ptr.visible=!!p.pt;icing.visible=!!p.ic;Bo.legs.forEach(l=>l.scale.y=1);Bo.arms[0].a.scale.y=p.st||1};
const sit=p=>{bo({sit:1,y:.25,lean:.06,L:[-1.0,.1,-.5],R:[-1.0,.1,-.5],...p});Bo.legs.forEach(l=>l.rotation.x=-.9)};
const tea=p=>{const q={x:0,z:5.7,ry:Math.PI,s:1.12,L:[-.3,.5,-1.7],...p};Te.pose(q);Te.root.updateMatrixWorld(true);const v=V(-.62,.76,0);Te.tor.localToWorld(v);return v};
/* élèves : 0 tête dans les bras, 1 livre devant le visage, 2 sous la table, 3 sac sur la tête, 4 siffle ; 'gasp', 'mad', 'look' */
const MODE=[1,0,3,2,1,3,0,1,2,0];
const kid=(i,m,t,o={})=>{const c=kids[i],x=c.X,z=c.Z;put(c.d,x,0,z+1.05);put(c.h,x,0,z);const b={t:t+i*.7,sit:1,y:.25,x,z,f:{e:'open',m:'flat'}};const w=Math.sin(t*19+i*2)*.012;let bk=0;
 if(m===0)Object.assign(b,{lean:.72,hx:.25,hz:w*2,L:[-2.3,-.25,-.9],R:[-2.3,-.25,-.9],f:{e:'closed',m:'wavy'}});
 else if(m===1){Object.assign(b,{lean:.12,hz:w*2,L:[-1.45,-.1,-.55],R:[-1.45,-.1,-.55],f:{e:'wide',m:'wavy',br:.6}});bk=1}
 else if(m===2)Object.assign(b,{y:-.42,z:z+.1,hz:w*3,hx:-.1,L:[-2.4,-.2,-.6],R:[-2.4,-.2,-.6],f:{e:'wide',m:'teeth',br:.8,gx:Math.sin(t*3)>0?.7:-.7}});
 else if(m===3){Object.assign(b,{hz:w*3,L:[-.9,.1,-.7],R:[-.9,.1,-.7]});}
 else if(m==='gasp')Object.assign(b,{lean:-.12,hx:-.05,L:[-2.0,-.45,-1.5],R:[-2.0,-.45,-1.5],f:{e:'wide',m:'o',by:.8},...o});
 else if(m==='mad')Object.assign(b,{y:.25,sit:0,hop:.12*Math.abs(Math.sin(t*9+i)),lean:.15,L:[-2.5+.3*Math.sin(t*14+i),-.4,-.2],R:[-2.5-.3*Math.sin(t*14+i),-.4,-.2],f:{e:'wide',m:'shout',br:-.8},...o});
 else if(m==='sulk')Object.assign(b,{lean:.25,hz:.12*(i%2?1:-1),L:[-1.35,-.3,-1.6],R:[-1.35,-.3,-1.6],f:{e:'half',m:'sad',br:-.5}});
 else if(m==='laugh')Object.assign(b,{lean:.05+.12*Math.abs(Math.sin(t*10+i)),L:[-1.6,-.2,-.6],R:[-1.6,-.2,-.6],f:{e:'happy',m:'open'}});
 c.pose(b);c.legs.forEach(l=>l.rotation.x=b.sit?-.9:0);
 if(bk){put(c.b,x,1.98,z+.86);c.b.rotation.set(-.12,0,w*3)}else if(m===0||m==='sulk'){put(c.b,x+.45,TY+.23,z+1.15,0,.9);c.b.rotation.set(-Math.PI/2,0,.3)}
 if(m===3||o.bag){c.root.updateMatrixWorld(true);const v=V(0,0,0);c.head.getWorldPosition(v);put(c.bag,v.x,v.y,v.z);c.bag.rotation.set(0,b.hy||0,b.hz||0)}};
const all=(t,m,skip=[])=>kids.forEach((c,i)=>{if(!skip.includes(i))kid(i,m==null?MODE[i]:m,t)});
const Se=(t,o={})=>{light(o.l||'hall',o.x||0,1.4,o.z||0);const c=cam.position;room.visible=true;room.front.visible=c.z<7.6;room.back.visible=c.z>-7;room.left.visible=c.x>-6.6;room.right.visible=c.x<6.6;room.bd.forEach((m,i)=>m.visible=i===(o.bd||0));if(!o.nd){put(desk,0,0,1.05);put(chair,0,0,0)}};
const reach=(from,tip,dir,s,o={})=>arm.set({from,tip:V(...tip),dir:V(...dir),s,via:(o.via||[]).map(q=>V(...q)),curl:o.curl||0,roll:o.roll||0});
const wrap=(b,x,y,z,rx=0,ry=0,rz=0,s=1)=>{put(b,x,y,z,0,s);b.rotation.set(rx,ry,rz)};
const paper=['#ffffff','#fff6e0','#eaf4ff','#ffffff'],GOLD=['#ffd23c','#ff8fc4','#ffffff','#7fd8ff'];
/* 1 : le doigt géant balaie sa table, il plonge */
shot(1,0,T0(2),(l,u,t)=>{const v=eo(l/.85),im=l-.05,sh=dec(im,55,7)*.07;C([lp(2.6,.25,v)+sh,lp(4.2,1.95,v)+sh,lp(5.4,3.75,v)],[lp(.25,0,v),lp(1.75,1.55,v),.25],42,lp(.14,-.02,v),1);Se(t);all(t);
 const q=ez((l+.03)/.26),p=dec(l-.23,34,7);sit({t,y:lp(.42,-.42,q),z:lp(-.05,.02,q),lean:lp(-.18,.2,q),hx:lp(-.1,-.2,q)+.1*p,hz:.05*p,L:mixA([-1.9,1.0,-.5],[-2.75,-.42,-1.0],q),R:mixA([-1.9,1.0,-.5],[-2.75,-.42,-1.0],q),f:{e:'wide',m:l<.12?'teeth':talk(l,'shout','teeth'),br:.7,by:.7}});
 const k=(l+.16)/.75,x=lp(-1.75,3.3,cl(k));reach(V(-1.9,4.6,6.2),[x,1.86+.3*Math.max(0,x-.3),1.3-.2*Math.abs(x)],[.75,-.12,-.55],1.35,{via:[[x-2.6,3.0,3.6]],curl:.08*Math.sin(l*20)});
 stack.forEach((g,i)=>{const d=Math.max(0,im+.02-i*.006),[a,b,c]=g.userData;put(g,-.3+(a<.9?-1.6:a*1.7)*d,Math.max(TY+.09,TY+.09+i*.165+(i?b*d-7*d*d:.9*d-7*d*d)),1.05+c*.22*d);g.rotation.set(d*(6+i),.1*i+d*3,-d*(5+i*2))});
 chc(paper);if(im>-.02)burst(V(-.1,1.5,1.1),im+.02,{n:12,w:3.0,up:2.2,s:.6,y0:TY+.03})});
/* 2 : la prof cherche quelqu'un ; puis le livre encore emballé */
const SM=wt(2,'and')-T0(2)-.1;
shot(2,T0(2),T0(2)+SM,(l,u,t)=>{const v=ez(u);C([lp(-1.0,-.7,v),lp(3.9,3.6,v),lp(-4.4,-3.8,v)],[.05,2.15,3.2],45,.0,1);Se(t,{z:2});const f=tea({hx:.1,hy:.35*Math.sin(l*3.2),lean:.08,f:{e:'open',m:'smile',br:-.4}});all(t,null,[4,5,7,8,9]);sit({t,y:-.35,hz:.03*Math.sin(l*30),L:[-2.75,-.42,-1.0],R:[-2.75,-.42,-1.0]});const x=1.9*Math.sin(l*3.4-1.3),x2=1.9*Math.cos(l*3.4-1.3);reach(f,[x,2.75+.12*Math.sin(l*7),.4],[x2*.18+x*.12,-.32,-1],1.7,{via:[[x*.3+.5,3.3,4.2]]})});
shot(2.5,T0(2)+SM,T0(3),(l,u,t)=>{const v=ez(u),n=wt(2,'didnt')-T0(2)-SM;C([lp(.45,.2,v),2.15,lp(4.0,3.5,v)],[0,1.68,.4],40,.02,1);Se(t);all(t);const s=l>n-.05,w=s?.13*Math.sin((l-n)*19)*Math.exp(-(l-n)*1.6):0;sit({t,lean:.02,hx:.02,hy:w*1.6,L:[-1.1,-.12,-.75],R:[-1.1,-.12,-.75],f:{e:'wide',m:s?'wavy':'teeth',br:1,by:.4,gx:l%.9<.4?.6:-.6}});sweatOn(Bo,t);wrap(book,0,1.2,1.05,-.2,w,.02*Math.sin(l*31),.86)});
/* 3 : la dernière fois */
const PO=wt(3,'potato')-T0(3);
shot(3,T0(3),T0(3.5),(l,u,t)=>{const y=l>PO-.04,v=ez(u);C([lp(-.35,-.1,v),2.3,lp(1.0,1.5,v)],[.1,2.3,6.4],42,.0,1);Se(t,{bd:1,z:6,l:'gold',nd:1});bo({t,x:.1,z:6.5,ry:Math.PI,lean:y?-.1:.05,hx:y?-.12:0,hz:tr(t,1.5),L:y?[-.5,.5,-1.6]:[-.2,-.05,-.2],R:y?[-.5,.5,-1.6]:[-.2,-.05,-.2],f:{e:y?'happy':'wide',m:y?(l<PO+.3?'open':'grin'):'wavy',br:.9}});
 reach(V(5.2,3.0,2.0),[.72-.05*Math.sin(l*9),2.0,5.75],[-.75,-.05,.65],1.0,{via:[[3.4,2.6,3.6]]});if(!y)sweatOn(Bo,t);else{const q=bk((l-PO+.04)/.2);put(bub,.05,2.72,5.95,Math.PI,Math.max(.01,q*.92))}});
/* 3.5 : photo de classe */
shot(3.5,T0(3.5),T0(5),(l,u,t)=>{FLS=1-cl(l/.28);C([0,2.0,lp(4.0,3.4,ez(u))],[0,1.95,-3],42,.015,1);light('hall',0,1.4,-3);photo.visible=true;const k=l>.75;kids[3].pose({t,x:-1.12,z:-2.9,L:[-.1,.05,-.1],R:[-.1,.05,-.1],hy:k?.3:0,f:{e:'happy',m:k?'open':'grin'}});kids[4].pose({t,x:1.12,z:-2.9,L:[-.1,.05,-.1],R:[-.1,.05,-.1],hy:k?-.3:0,f:{e:'happy',m:k?'open':'grin'}});bo({t,x:0,z:-2.9,hz:-.04,L:[-.1,.05,-.1],R:[-.1,.05,-.1],f:{e:'half',m:'flat',br:.6}})});
/* 5 : je fais semblant d'écrire */
shot(5,T0(5),T0(6),(l,u,t)=>{const v=ez(u);C([lp(-1.15,-.8,v),2.45,lp(4.1,3.5,v)],[.42,1.68,.6],43,-.02,1);Se(t);all(t);const a=ez((l-.35)/.45),b=l>1.35,w=Math.sin(l*46);sit({t,lean:.34,hx:.12,hy:b?.15:0,hz:.03*w,R:[-1.25+.05*w,-.35+.12*Math.sin(l*31),-.35],L:[-1.25,-.1,-.5],f:{e:b?'wide':'open',m:b?'wavy':l%.3<.15?'teeth':'grin',gx:b?1:0,gy:b?0:.7,br:b?.9:-.6}});put(sheet,-.1,TY+.012,1.05,-.1);const h=hold(Bo,0);put(pencil,h.x+.02,h.y+.05,h.z+.12);pencil.rotation.set(.5+.2*w,0,-.4);
 reach(V(3.6,4.2,6),[lp(2.6,.6,a),2.0+.05*Math.sin(l*8),lp(2.0,1.15,a)],[-1,-.05,-.35],1.15,{via:[[3.3,2.6,3.0]],curl:.12*Math.sin(l*9)*a});chc(['#ffd257','#ffffff','#3a2a24']);const k=(l*3)%1;burst(V(h.x,TY+.1,1.15),k*.45,{n:9,w:.9,up:1.7,s:.35,y0:TY+.02});sweatOn(Bo,t)});
/* 6 : sous la table */
shot(6,T0(6),T0(7),(l,u,t)=>{const v=ez(u),D=T0(7)-T0(6);C([lp(.55,.3,v),.72,lp(4.6,4.1,v)],[.05,.92,.8],38,.02,1);Se(t,{nd:1});put(desk,0,0,1.05);all(t);const s=ez((l-1.15)/.2);bo({t,rx:1.5,y:.06,z:-1.0,hx:-1.4,hz:.05*Math.sin(l*7),L:[-2.7,.35,-.5],R:s>0?[-2.6,-.2,-1.35]:[-2.7,.35,-.5],f:{e:'wide',m:s>.3?'wavy':'grin',gx:s>0?.8:l<.7?-.5:0,gy:s>0?-.6:0,br:s>.3?.9:.2}});put(pencil,-.62,.06,1.55);pencil.rotation.set(1.57,0,1.1);
 const a=ez((l-1.0)/.4);reach(V(2.4,4.8,6),[lp(1.4,.42,a),lp(.9,.62+.04*Math.sin(l*11),a),lp(2.6,1.0,a)],[-.5,.0,-.8],.8,{via:[[1.9,1.6,3.2]],curl:.08*Math.sin(l*10)*a})});
/* 7 : je deviens une plante */
const PX=-4.75,PZ=-4.6;
const plantMan=(t,o={})=>{put(pot,PX,o.hop||0,PZ,0,1.02);bo({t,x:PX,y:.26+(o.hop||0),z:PZ,L:[-.25,1.35,-.5,0,.9],R:[-.25,1.35,-.5,0,.9],hz:.05*Math.sin(t*2.2),...o.p});Bo.legs.forEach(l=>{l.scale.y=.6});Bo.head.updateWorldMatrix(true,false);const v=V(0,.86,0);Bo.head.localToWorld(v);put(leaves,v.x,v.y,v.z);leaves.rotation.set(0,0,Bo.head.rotation.z+.03*Math.sin(t*5))};
shot(7,T0(7),T0(7.5),(l,u,t)=>{const v=ez(u);C([lp(-3.3,-3.6,v),2.35,lp(1.2,.7,v)],[-4.45,1.75,PZ],41,.0,1);Se(t,{x:-4,z:-4,nd:1});put(bush,PX-1.55,0,PZ-.7);put(bush2,PX+1.75,0,PZ-1.0);const a=ez((l-.85)/.4),k=l>1.15;plantMan(t,{p:{f:{e:k?'wide':'half',m:k?'wavy':'smile',gx:k?.9:0,br:k?.8:0}}});reach(V(3.5,4.2,4),[lp(-1.5,PX+.72,a),lp(3.0,2.35+.06*Math.sin(l*9),a),lp(-1.5,PZ+.55,a)],[-1,-.12,-.3],1.3,{via:[[-.8,3.2,-.5]],curl:.15*Math.sin(l*8)*a});if(k)sweatOn(Bo,t)});
/* 7.5 : le doigt grossit */
const BG=wt(7.5,'bigger')-T0(7.5);
shot(7.5,T0(7.5),T0(8),(l,u,t)=>{const g=.35*bk(l/.2)+.65*Math.max(0,bk((l-BG+.05)/.28)),sh=dec(l-BG-.1,48,5)*.08;C([lp(-3.1,-1.6,eo((l-BG+.1)/.4))+sh,2.6+sh,lp(1.0,3.5,eo((l-BG+.1)/.4))],[lp(-3.9,-3.35,eo((l-BG+.1)/.4)),2.2,PZ+.4],44,-.03,1);Se(t,{x:-4,z:-4,nd:1});put(bush,PX-1.55,0,PZ-.7);put(bush2,PX+1.75,0,PZ-1.0);plantMan(t,{hop:.18*Math.abs(Math.sin(l*13)),p:{lean:-.15*g,hx:-.1,hz:.1*Math.sin(l*24),f:{e:'wide',m:'shout',gx:.6,by:.8,br:.6}}});const s=lp(1.3,3.0,g);reach(V(3.5,5.0,5),[PX+.95,2.45,PZ+.9],[-1,-.1,-.35],s,{via:[[.2,4.0,.2]],roll:.06*dec(l-BG-.1,30,5)});chc(['#3fa85a','#58c06a','#2f9450']);burst(V(PX,2.9,PZ+.2),l-BG,{n:20,w:1.2,up:2.6,s:1})});
/* 8 : il s'arrête sur toi */
const YO=wt(8,'you')-T0(8)-.05,yhands=(t,y,sp=.3,z=1.05,cx=2.0,rz=0)=>{for(const[q,s]of[[yh,1],[yh2,-1]]){put(q,cx+s*sp,y+.012*Math.sin(t*37+s),z);q.scale.set(s*.62,.62,.62);q.rotation.set(-.2,Math.PI,s*(.25+rz)+.03*Math.sin(t*43))}};
CY[8]=1330;
shot(8,T0(8),T0(9),(l,u,t)=>{const d=l-YO,on=ez((l-.12)/(YO-.12)),sh=dec(d,50,6)*.05;C([2+sh,2.15+sh,-.3],[lp(.9,1.75,on),2.2,5],44,.02*on,1);Se(t,{z:3,nd:1});kids.slice(0,3).forEach((c,i)=>kid(i,MODE[i],t));const f=tea({hy:-.25*on,hx:.05,lean:.1,f:{e:'open',m:d>0?'grin':'smile',br:-.6}});
 const x=lp(-2.2,1.93,bk(on)),z=lp(2.4,lp(1.55,1.15,ez(d/.9)),on);reach(f,[x,2.18-.1*(1-on)+.02*Math.sin(l*21),z],[lp(-.4,.06,on),-.02,-1],1.5,{via:[[lp(-.6,1.1,on),3.1,4.4]]});if(d>-.05)yhands(t,lp(1.2,1.72,bk((d+.05)/.2)))});
/* 9 : toi non plus */
const ys=(o={})=>{put(ydesk,2.0,0,1.05);if(!o.nb)wrap(book2,2.05,TY+.27,1.05,-Math.PI/2+.0,0,.25,.9)};
shot(9,T0(9),T0(9.5),(l,u,t)=>{const v=ez(u);C([lp(3.7,3.45,v),2.75,lp(3.5,3.2,v)],[1.15,1.55,.6],41,.03,1);Se(t,{x:1,z:.5});ys();[1,3,4,5,8].forEach(i=>kid(i,MODE[i],t));const q=ez((l-.1)/.3);sit({t,ry:.45*q,x:.25*q,lean:.2,tz:-.12*q,hy:.5*q,hx:.12,L:mixA([-1,.1,-.5],[-1.35,.45,-.05],q),R:[-1,.1,-.5],pt:1,f:{e:l>.75?'half':'wide',m:l>.75?'flat':'o',gx:.5,gy:l<.75?.6:0,br:l>.75?-.5:.3,by:.4}})});
/* 9.5 : j'aurais pu me taire */
shot(9.5,T0(9.5),T0(10),(l,u,t)=>{const v=ez(u);C([lp(-.5,-.2,v),2.15,lp(4.1,3.7,v)],[.1,1.85,.2],41,-.02,1);Se(t);all(t);const q=ez(l/.7);sit({t,y:lp(.25,-.05,q),hy:lp(.6,-.15,q),lean:.1,L:[-1.35,-.12,-.8],R:[-1.35,-.12,-.8],f:{e:'open',m:'flat',gx:l>.7?1:0,br:.7}});wrap(book,0,lp(1.05,1.2,q),1.05,-.15,0,.02,.86);reach(V(-3.5,4.8,3),[1.0+.25*q,2.95,-.35],[1,-.12,.1],1.0,{via:[[-2.4,3.9,.6]],curl:.06*Math.sin(l*9)})});
/* 10 : mon meilleur ami */
shot(10,T0(10),T0(10.5),(l,u,t)=>{const v=ez(u);C([lp(2.5,2.15,v),2.2,lp(1.5,1.3,v)],[.1,1.98,.05],38,0,1);Se(t,{x:0,z:0});[0,1,3,4,7].forEach(i=>kid(i,MODE[i],t));const g=l>.75;sit({t,ry:.75,hy:.25,hx:g?.06:0,lean:.05,L:[-.9,.1,-.6],R:[-.9,.1,-.6],f:{e:g&&l<.9?'closed':'open',m:g?'smile':'flat',br:.9,by:.3,wet:1}})});
/* 10.5 : je lève la main */
const RA=wt(10.5,'raised')-T0(10.5);
shot(10.5,T0(10.5),T0(11),(l,u,t)=>{const d=l-RA+.02,q=bk(d/.24),qq=cl(q),sh=dec(d-.12,48,6)*.07;C([lp(-.5,-.85,qq)+sh,lp(1.9,1.25,qq)+sh,lp(3.3,4.6,eo(d/.35))],[lp(0,.12,qq),lp(1.9,2.85,qq),.1],43,-.04*qq,1);Se(t);const go=d>.15;kids.forEach((c,i)=>kid(i,go?'gasp':MODE[i],t,go?{hop:.1*Math.max(0,1-(d-.15)*3)}:{}));
 if(d<0)sit({t,hz:tr(t,2),L:[-1,.1,-.5],R:[-1.1+.1*Math.sin(l*40),.1,-.6],f:{e:'closed',m:'teeth',br:-.5}});else bo({t,y:lp(.25,.62,qq),z:-.05,hop:.3*Math.sin(cl(d/.35)*3.14),lean:-.04,hx:.05,hz:-.05,st:lp(1,1.4,qq),R:[lp(-1.1,-3.1,q),-.14,-.05],L:[-.15,.25,-.3],f:{e:l>RA+.7?'open':'closed',m:l>RA+.7?'teeth':'shout',br:.8,by:.4}});
 const a=ez((d-.45)/.3);if(a>0)reach(V(3.4,4.4,6.4),[lp(2.4,.5,a),lp(3.6,2.75,a),lp(2.6,.85,a)],[-.85,-.05,-.4],1.35,{via:[[2.7,3.2,4]]});chc(GOLD);burst(V(-.6,3.7,.3),d-.08,{n:18,w:1.2,up:1.4,s:.7})});
/* 11 : oui, Potato ? */
shot(11,T0(11),T0(12),(l,u,t)=>{const v=ez(u);C([lp(-.45,-.25,v),2.35,lp(2.5,2.9,v)],[.1,2.15,5.6],40,.02,1);Se(t,{z:5,nd:1});const p=l>wt(11,'potato')-T0(11)-.05;const f=tea({lean:.3,hx:-.2,hz:p?.16:.02,hy:.1,L:[-.6,.35,-2.0],f:{e:p?'wide':'open',m:l<TM.lines.find(q=>q.shot===11).end-T0(11)?talk(l,'open','smile'):'smile',by:p?.9:.2,br:p?.2:-.3}});reach(f,[1.3,2.0,2.4],[-.1,.02,-1],1.3,{via:[[1.35,1.75,4.9]]})});
/* 12 : le dernier cupcake */
const CK=wt(12,'win')-T0(12);
shot(12,T0(12),T0(12.5),(l,u,t)=>{const v=ez(u),a=bk(l/.4),j=l>.62;C([lp(.75,.4,v),2.55,lp(4.6,4.1,v)],[.12,2.25,.3],41,.02,1);Se(t);all(t);bo({t,x:-.32,y:.62,z:-.05,hop:j?.12*Math.abs(Math.sin((l-.62)*9)):0,lean:j?.1:-.08,R:j?[-1.5,-.2,-1.0]:[-2.9,-.1,-.2],L:j?[-1.5,-.2,-1.0]:[-.2,.2,-.3],f:{e:'wide',m:j?'open':'o',gx:j?.2:.5,gy:.3,by:.8,bl:j?.6:.28}});
 const x=lp(2.4,.72,a),y=lp(3.4,1.75,a)+.03*Math.sin(l*8);reach(V(3.2,4.6,6.4),[x,y,1.2],[-.8,.35,-.5],1.25,{via:[[2.9,2.0,3.4]]});put(cup,x+.02,y+.05,1.2,l*1.5,1.05);chc(GOLD);for(let i=0;i<14;i++){const m=chips[i],q=(l*1.2+i/14)%1,b=i*2.4;m.visible=true;m.position.set(x+Math.cos(b)*(.4+q*.6),y+.5+Math.sin(b)*(.4+q*.6),1.3);m.rotation.set(q*6,q*5,0);m.scale.setScalar(.6*Math.sin(q*3.14))}});
/* 12.5 : tous les autres se cachaient */
shot(12.5,T0(12.5),T0(13),(l,u,t)=>{const v=ez(u);C([lp(.9,.5,v),lp(4.3,4.1,v),lp(7.0,6.5,v)],[.0,1.6,-1.4],43,0,1);Se(t);kids.forEach((c,i)=>{const d=l-.35-.09*((i*7)%10);kid(i,d>0?'mad':MODE[i],t,{hop:d<.3?.35*Math.sin(cl(d/.3)*3.14):.1*Math.abs(Math.sin(t*9+i)),bag:MODE[i]===3})});sit({t,lean:.05,hx:.0,hz:.06*Math.sin(l*8),ic:1,L:[-1.75,-.35,-1.2],R:[-1.75,-.35,-1.2],f:{e:'happy',m:l%.3<.15?'open':'smile',bl:.7}});put(cup,0,TY,1.05,0,.8)});
/* 13 : la moitié pour toi */
shot(13,T0(13),T0(14),(l,u,t)=>{const v=ez(u),q=bk((l-.1)/.35);C([lp(2.75,2.55,v),2.25,lp(1.95,1.8,v)],[.42,1.88,.12],41,0,1);Se(t);[0,1,3,4,7].forEach(i=>kid(i,'sulk',t));sit({t,ry:.85,x:.05,lean:.12,hz:.1,ic:1,L:mixA([-.9,.1,-.8],[-1.5,-.02,-.1],q),R:[-.8,.1,-.6],f:{e:l>.8?'happy':'open',m:'grin',br:.3,bl:.7}});const h=hold(Bo,1);put(cup2,h.x+.05,h.y+.08,h.z+.05,t*.3,.8);cup2.scale.x=.42});
/* 14 : envoie ça */
const RS=wt(14,'raise')-T0(14)-.05;
shot(14,T0(14),T0(15),(l,u,t)=>{const v=ez(u),q=bk(l/.25),r=bk((l-RS)/.25);C([lp(.35,.1,v),2.35,lp(4.5,4.0,v)],[0,2.05,.2],41,.02,1);Se(t);kids.forEach((c,i)=>kid(i,'sulk',t));bo({t,y:.45,z:-.05,ic:1,lean:.12*q,hx:-.08,hz:.05*Math.sin(l*5),pt:1,hop:l>RS?.1*Math.abs(Math.sin((l-RS)*8)):0,L:mixA([-.5,.3,-.3],[-1.6,.0,-.1],q),R:l>RS?[lp(-.3,-3.05,r),-.14,-.05]:[-.3,.2,-.4],f:{e:l>RS?'happy':'open',m:talk(l,'open','smile'),br:.2,by:.5,bl:.5}})});
/* 15 : la question difficile */
const HQ=wt(15,'hard')-T0(15);
shot(15,T0(15),T0(16),(l,u,t)=>{const v=ez(u),q=ez((l-.25)/(HQ-.1)),d=l-HQ,sh=.012*Math.sin(l*50)*q;C([lp(-1.0,-.75,v)+sh,lp(1.7,1.35,v)+sh,lp(.4,.0,v)],[.4,lp(2.5,3.0,v),5.6],47,.03,1);Se(t,{l:'evil',bd:2,z:3,nd:1});const f=tea({s:1.2,lean:.12,hx:.12,hz:.05*Math.sin(l*3),L:[-.4,.6,-1.9],f:{e:'half',m:'grin',br:-1}});reach(f,[lp(1.2,.95,q)+.07*Math.sin(l*5),lp(1.7,3.95,q)+.05*Math.sin(l*8),lp(3.6,2.5,q)],[lp(-.1,-.22,q),lp(.05,-.12,q),-1],lp(1.1,1.7,q),{via:[[lp(1.7,2.3,q),lp(1.3,2.2,q),4.9]],curl:.1*Math.sin(l*7)})});
/* 16 : il s'arrête sur moi */
const ST2=wt(16,'stopped')-T0(16);
shot(16,T0(16),T0(17),(l,u,t)=>{const d=l-ST2,a=ez(l/ST2),v=ez(u),sh=dec(d,50,6)*.06,p=cl(d/.12);C([lp(-1.5,-1.2,v)+sh,2.25+sh,lp(4.0,3.5,v)],[.1,1.95,.5],41,-.03,1);Se(t,{l:'gold'});all(t);sit({t,lean:lp(.05,-.2,p)+.04*dec(d,20,4),hx:lp(.05,-.14,p),hz:tr(t,1.6),L:[-1.9,.35,-1.3],R:[-1.9,.35,-1.3],f:{e:'wide',m:d>0?'wavy':'o',br:1,by:.5,gx:0,gy:d>0?.5:0}});if(d>.2)sweatOn(Bo,t);reach(V(2.4,5.2,6.6),[lp(2.4,.12,a),lp(3.2,1.72,a),lp(2.6,.56-.12*p,a)],[-.32,lp(-.3,-.08,a),-1],2.0,{via:[[1.6,3.4,4.4]]})});
/* 17 : à ton tour ?  ta main commence à se lever... coupe */
CY[17]=1290;
shot(17,T0(17),TM.dur+1,(l,u,t)=>{const D=TM.dur-T0(17),z=ez(l/D),q=ez(l/.4),U=wt(17,'turn')-T0(17),k=cl((l-U-.15)/(D-U-.15));C([lp(3.1,2.6,z),2.3,lp(2.3,1.95,z)],[.2,1.95,.42],41,.025*z,1);Se(t,{l:'gold'});[0,1,3,4,7].forEach(i=>kid(i,MODE[i],t));sit({t,ry:.35,lean:-.05,hy:lp(-.1,.6,q),hx:.02,hz:tr(t,2)+.1*z,L:[-1.0,.1,-.7],R:[-1.0,.1,-.7],f:{e:l<.25?'wide':'open',m:l<.5?'wavy':l<U+.5?talk(l,'o','wavy'):'teeth',br:1,by:.6,wet:1}});sweatOn(Bo,t);
 reach(V(1.0,5.2,6.6),[-.02,1.95,.6],[-.12,-.1,-1],1.7,{via:[[.3,3.4,4.2]],roll:.02*Math.sin(l*30)});
 if(k>0){const a=V(.2,lp(-1.15,-.3,ez(k)*.9+.03*Math.sin(l*34)*k),-1.5);cam.localToWorld(a);put(yh,a.x,a.y,a.z,0,.62);yh.quaternion.copy(cam.quaternion);yh.rotateY(Math.PI);yh.rotateZ(.06*Math.sin(l*39)-.08)}});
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
