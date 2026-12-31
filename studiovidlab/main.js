import * as T from 'three';import * as L from './lib.js';import * as S from './pool.js';
const {B,G:Gp,mk,cl,lp,ez,eo,bk,sg,tex,sign,makeChar,MAT,rr,R,pick,seed,F}=L;
await document.fonts.load('40px LG');await document.fonts.ready;
const TM=await(await fetch('timing.json')).json();const W=1080,H=1920;
const ren=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});ren.setPixelRatio(new URLSearchParams(location.search).get('hq')?1.5:1);ren.setSize(W,H,false);ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.toneMapping=T.NeutralToneMapping;ren.setClearColor(0,0);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(40,W/H,.3,4500);
const hemi=new T.HemisphereLight(),sun=new T.DirectionalLight(),fill=new T.DirectionalLight(),pt=new T.PointLight(0xffc070,0,14,1.6),pt2=new T.PointLight(0x9fd0ff,0,7,1.6);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-15,right:15,top:17,bottom:-15,near:1,far:90});sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;sun.shadow.radius=5;sc.add(hemi,sun,sun.target,fill,fill.target,pt,pt2);
const grad=(a,b,c)=>tex(8,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(.45,b);g.addColorStop(.75,c);x.fillStyle=g;x.fillRect(0,0,w,h)});
const PR={
 snow:{bg:grad('#3f97e8','#8ccaf6','#ffeedd'),fog:'#cfe6f8',sun:'#ffe9c4',si:2.5,sp:[-6,10,12],hs:'#dcecff',hg:'#e6d2cf',hi:1.35,a:.45,l:.9,f:.5,ex:.98},
 morn:{bg:grad('#5fa9e6','#a9d6f2','#ffe6c4'),fog:'#c9ddea',sun:'#ffe2b4',si:2.9,sp:[-6,14,12],hs:'#cfe6ff',hg:'#b99c86',hi:1.7,a:.12,l:.1,f:.45,ex:1},
 noon:{bg:grad('#3f97e8','#8ccaf6','#d8f0fb'),fog:'#a3d3f5',sun:'#fff3dc',si:3.0,sp:[6,15,12],hs:'#d8ecff',hg:'#b8a48e',hi:1.75,a:.08,l:.05,f:.45,ex:1},
 gold:{bg:grad('#5f9fe0','#ffc89a','#ffe3b0'),fog:'#ffd8ac',sun:'#ffd9a6',si:2.8,sp:[-6,12,13],hs:'#fff0e4',hg:'#b99a8e',hi:1.55,a:.5,l:.4,f:.9,ex:1},
 hall:{bg:grad('#3f97e8','#8ccaf6','#d8f0fb'),fog:'#ffe9c8',sun:'#fff0d8',si:2.5,sp:[-5,9,12],hs:'#ffffff',hg:'#f3cdb0',hi:1.9,a:.3,l:.6,f:.5,ex:1},
 eve:{bg:grad('#5f7fd0','#ffb98a','#ffe0a8'),fog:'#ffd2a4',sun:'#ffd4a0',si:2.7,sp:[-5,8,12],hs:'#fff8f0',hg:'#f0bfa0',hi:1.95,a:.5,l:1.6,f:.6,ex:1},
 dusk:{bg:grad('#1c2358','#57438f','#e08a86'),fog:'#6d5694',sun:'#a99cff',si:1.0,sp:[8,13,12],hs:'#8f8ae0',hg:'#5a4668',hi:1.35,a:1.5,l:3,f:.5,ex:1.08},
 room:{bg:grad('#20263f','#20263f','#20263f'),fog:'#20263f',sun:'#ffdcae',si:2.0,sp:[-4,9,8],hs:'#ffe9d0',hg:'#a87d62',hi:1.25,a:1.2,l:2.4,f:.35,ex:1},
 bed:{bg:grad('#20263f','#20263f','#20263f'),fog:'#20263f',sun:'#9fb4ff',si:.7,sp:[5,9,7],hs:'#9a94d8',hg:'#6a5070',hi:1.35,a:1.2,l:2.6,f:.25,ex:1.05},
 day:{bg:grad('#3f97e8','#8ccaf6','#d8f0fb'),fog:'#ffe6bd',sun:'#fff0d2',si:2.4,sp:[-4,8,10],hs:'#fff4e2',hg:'#d0a078',hi:1.7,a:.35,l:.6,f:.5,ex:1},
 evil:{bg:grad('#3a0f28','#a82b35','#ff8a4a'),fog:'#b8413c',sun:'#ff9a5a',si:2.8,sp:[-8,10,9],hs:'#ff9a90',hg:'#9a4a58',hi:2.15,a:1.2,l:1.5,f:.4,ex:1}};
function light(n,tx,ty,tz){const p=PR[n];sc.background=p.bg;sc.fog.color.set(p.fog);sun.color.set(p.sun);sun.intensity=p.si;sun.target.position.set(tx,ty,tz);{const day=['morn','noon','gold','day','hall','eve','snow'].includes(n),sx=day?(tx>1?-1:tx<-1?1:-1)*Math.abs(p.sp[0]):p.sp[0],back=cam.position.z<tz?-1:1;sun.position.set(tx+sx*1.8,ty+p.sp[1]*1.8,tz+p.sp[2]*1.8*(day?back:1))};hemi.color.set(p.hs);hemi.groundColor.set(p.hg);hemi.intensity=p.hi;MAT.a.emissiveIntensity=p.a;MAT.l.emissiveIntensity=p.l;fill.intensity=p.f;fill.position.copy(cam.position);fill.target.position.set(tx,ty,tz);ren.toneMappingExposure=p.ex*1.1;night=p.a>1;pt.intensity=0;pt2.intensity=0}
let night=false;sc.fog=new T.Fog(0xffffff,70,330);

/* sets */
const add=o=>{sc.add(o);return o};
const pool=add(S.makePool()),tw=add(S.makeTower()),sky=add(S.makeSky()),plane=add(S.makePlane()),bird=add(S.makeBird()),bird2=add(S.makeBird()),gog=add(S.makeGoggles()),phone=add(S.makePhone()),ban=add(S.makeBanner('GO BEN!'));
/* actors */
const SK='#f3bd92',swim=(o,c2)=>{const c=makeChar({pants:'#e8344c',shoe:o.skin,...o,sleeve:o.sleeve||o.skin});c.legs.forEach(l=>{mk(l,.445,.3,.475,o.skin,0,-.47,0,.05);if(c2)mk(l,.05,.3,.475,c2,(l.position.x<0?-1:1)*.205,-.14,0,.02)});mk(c.tor,.935,.2,.535,c.o.pants,0,.06,0,.05);return c};
const Bo=swim({skin:SK,shirt:SK,pants:'#ff3f5a',hair:'messy',hc:'#f5c542',brow:'#b8781c',fr:1},'#ffffff');
const Da=swim({skin:'#eeb084',shirt:'#eeb084',pants:'#1fa7a0',hair:'short',hc:'#d99a2a',brow:'#9a5f14',},'#ffe14a');mk(Da.head,.92,.17,.2,'#d99a2a',0,.05,.34,.06);for(const s of[-1,1])mk(Da.head,.13,.42,.3,'#d99a2a',s*.42,.2,.28,.05);mk(Da.head,.36,.07,.05,'#d99a2a',0,.315,.42,.025);
mk(Da.tor,.84,.5,.4,'#eeb084',0,.24,.16,.16);mk(Da.tor,.06,.06,.03,'#c98055',0,.2,.37,.01);mk(Da.tor,.3,.14,.03,'#d99a2a',0,.68,.262,.01);for(const[x,y,q]of[[-.3,.2,0],[.28,.1,1],[-.05,.02,1]])for(const l of Da.legs)mk(l,.12,.1,.02,q?'#ff7a5a':'#ffe14a',x*.4,-.1-y*.5,.235,.01);
const Gi=swim({skin:'#a5683f',shirt:'#ff5fa8',stripe:'#ffd23c',pants:'#ff5fa8',hair:'tails',hc:'#2a1a18',brow:'#1a0f0c',tie:'#7fe8ff'});for(const A of Gi.arms)for(const y of[-.12,-.3])mk(A.a,.48,.17,.52,'#ff9a1f',0,y,0,.08);
const Pi=makeChar({skin:'#c98a5c',shirt:'#ffffff',sleeve:'#ffffff',pants:'#26304a',shoe:'#26304a',hair:'cap',hat:'#1f3f8f',hc:'#1c1418',brow:'#1c1418'});mk(Pi.tor,.16,.5,.03,'#1b2440',0,.5,.265,.01);
const KD=[['long','#2a1a18','#2fa0f0','#f0c09a',-4.6,21.6,1],['afro','#241614','#ffb01f','#8a5636',-2.6,21.9,1.05],['spike','#6a3a20','#6fd04a','#f6caa4',2.9,21.7,1],['bun','#e07030','#b06ae8','#f6caa4',4.7,21.9,.95],['curly','#1a1010','#ff6fa0','#a86a44',-6.6,22,.8],['cap','#2a1a18','#ff5f57','#e8a878',6.6,21.8,1],['short','#1c1418','#ff8f3a','#c98a5c',-11.4,7,1],['long','#e8b850','#3fc89a','#f6caa4',-11.6,10.5,.8],['afro','#5a2a18','#ffd23c','#c98a5c',11.4,6,1],['tails','#8a3a1a','#5f86e8','#f6caa4',11.5,9.5,.8]];
const kids=KD.map(([hair,hc,sh,skin,x,z,s],i)=>Object.assign(swim({skin,shirt:i%2?sh:skin,pants:sh,hair,hc,brow:hc,hat:'#ff5f57',band:hc}),{X:x,Z:z,S:s}));
const lif=swim({skin:'#e8a878',shirt:'#e8233c',pants:'#e8233c',hair:'cap',hat:'#e8233c',hc:'#2a1a18',brow:'#2a1a18',glasses:0});
const ALL=[Bo,Da,Gi,Pi,lif,...kids];ALL.forEach(c=>sc.add(c.root));
const fingers=(c,i)=>{const e=c.arms[i].e;for(let k=0;k<4;k++)mk(e,.062,.14,.13,c.o.skin,-.105+k*.07,-.5,0,.028);mk(e,.08,.17,.12,c.o.skin,(i?-1:1)*.19,-.4,0,.03).rotation.z=(i?1:-1)*-.6};
for(const c of[Bo,Da])for(const i of[0,1])fingers(c,i);
const ptr=mk(Bo.arms[1].e,.075,.26,.11,SK,-.03,-.6,.02,.03);
const ringM=[.7,.45,.25].map(o=>new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:o,depthWrite:false})),rings=[...Array(9)].map((_,i)=>{const m=new T.Mesh(new T.TorusGeometry(1,.035,6,40),ringM[i%3]);m.rotation.x=-Math.PI/2;m.renderOrder=3;sc.add(m);return m});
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

/*SHOTS*/
const bx=chips.map(m=>m.geometry),bl=new T.SphereGeometry(.09,12,10),drops=b=>chips.forEach((m,i)=>m.geometry=b?bl:bx[i]);
const chc=q=>chM.forEach((m,i)=>m.color.set(q[i%q.length])),WA=['#8fe6ff','#ffffff','#5fd0f5','#c9f6ff'];
let FLS=0,SPL=null;const CY={};drops(1);chc(WA);
const talk=(t,a='open',b='o')=>t%.24<.14?a:b;
const dec=(x,w=50,d=8)=>x>0?Math.sin(x*w)*Math.exp(-x*d):0;
const tr=(t,a=1)=>Math.sin(t*61)*.012*a;
const BS=.86,DS=1.16,H0=9,HL=1.05,YW=-1.36; // tailles, hauteur de départ, vraie hauteur, fond du bassin
/* plongeoir : h hauteur, bd flexion ; pieds du personnage posés sur la planche */
const brd=(h,bd=0)=>{tw.set(h,bd)},on=(h,z,bd=0)=>h+tw.at(z,bd);
const bo=p=>{Bo.pose({s:BS,...p});ptr.visible=!!p.pt};
const da=p=>Da.pose({s:DS,...p});
const gogOn=()=>{Bo.root.updateMatrixWorld(true);const v=V(0,.8,.46);Bo.head.localToWorld(v);gog.visible=true;gog.position.copy(v);Bo.head.getWorldQuaternion(gog.quaternion);gog.scale.setScalar(BS*1.05)};
const Se=(t,o={})=>{const h=o.h||0;light(o.l||'noon',o.x||0,h+(o.y??1),o.z||0);pool.visible=true;pool.anim(t);pool.city.visible=true;sky.visible=h>14||!!o.sky;sun.shadow.camera.far=90};
const ring=(x,z,t,s=1,k=0)=>{for(let i=0;i<3;i++){const m=rings[k+i],q=(t*.5+i/3)%1;m.visible=true;m.position.set(x,.03,z);m.scale.setScalar(s*(.75+q*1.1));m.material=ringM[q<.35?0:q<.7?1:2]}};
/* public : 'cheer' saute les bras levés, 'look' regarde sans rien dire, 'shock', 'clap' */
const crowd=(t,m='cheer',o={})=>{kids.forEach((c,i)=>{const side=i>5,p={t:t+i*.7,s:c.S,x:c.X,y:.3,z:c.Z,ry:side?(c.X<0?1.9:-1.9):Math.PI,hx:o.up||0};const q=Math.sin(t*9+i*1.7);
 if(m==='cheer')Object.assign(p,{hop:.16*Math.abs(q),L:[-2.8+.25*q,-.35,-.1],R:[-2.8-.25*q,-.35,-.1],f:{e:'happy',m:'open'}});else if(m==='look')Object.assign(p,{hz:.12*(i%2?1:-1),L:[-.1,.05,-.1],R:i%3?[-.1,.05,-.1]:[-2.3,-.3,-1.7],f:{e:i%2?'open':'half',m:i%3?'flat':'o',by:.4}});else Object.assign(p,{L:[-2.0,-.4,-1.6],R:[-2.0,-.4,-1.6],f:{e:'wide',m:'o',by:.7}});c.pose(p)});
 lif.pose({t,sit:1,x:-11.3,y:2.55,z:1.5,ry:1.57,L:[-.9,.1,-.4],R:[-.9,.1,-.4],f:{e:'open',m:m==='cheer'?'smile':'o'}});
 if(!o.nb){ban.visible=true;ban.position.set(.15,3.5+.12*Math.sin(t*9),22.4);ban.rotation.set(0,Math.PI,.04*Math.sin(t*7));}};
const poolDad=(t,p={})=>{const x=p.x??0,z=p.z??4.6;da({t,x,y:YW+.06*Math.sin(t*2.4)+(p.dy||0),z,ry:Math.PI,...p,...(p.f?{f:p.f}:{})});ring(x,z,t,1.0,p.rk||0)};
const phoneIn=(c,i,dx=0,dy=0)=>{const h=hold(c,i);phone.visible=true;phone.position.set(h.x+dx,h.y+dy,h.z);phone.rotation.set(0,0,0);phone.scale.setScalar(1.2);return h};
const splash=(x,z,l,o={})=>{burst(V(x,0,z),l,{n:o.n||40,w:o.w||2.2,up:o.up||6.2,s:o.s||1.05,z:.3,y0:-.2});puff(V(x,-.1,z),l,{r:o.r||1.9,s:o.f||.26,n:22,d:.9})};
const windmill=(t,k=1)=>({L:[-1.6+Math.sin(t*25)*1.3*k,1.3,-.2],R:[-1.6+Math.cos(t*25)*1.3*k,1.3,-.2]});
const speed=(h,t,x=0,z=0)=>{for(let i=0;i<26;i++){const m=dust[i],[a,,,d]=m.userData;m.visible=true;const q=((i*.37+t*2.6)%1);m.position.set(x+a*.42+(a>0?1.4:-1.4),h+9-q*18,z-3+d*5);m.scale.set(.035,1.3,.035)}};
duM.forEach(m=>m.color.set('#ffffff'));
/* 1 : il court, freine au bout de la planche, ses lunettes tombent dans le vide ; la caméra le suit de côté puis passe au-dessus du vide */
shot(1,0,T0(2),(l,u,t)=>{const r=cl((l+.12)/.4),z=lp(-1.7,1.32,1-(1-r)*(1-r)),d=l-.27,sk=cl(d/.12),v=ez((l-.12)/.72),bd=.14*r+.3*Math.max(0,d>0?Math.exp(-d*2)*(.6+.4*Math.cos(d*22)):0);
 C([lp(-2.7,-2.5,v),H0+lp(1.75,4.3,v),lp(z*.6+2.1,3.9,v)],[lp(0,.45,v),H0+lp(1.35,.75,v),lp(z,1.45,v)],lp(41,46,v),lp(-.05,.12,v),1.15);Se(t,{h:H0,z:1});crowd(t,'cheer');poolDad(t,{L:[-2.9,-.3,-.1],R:[-2.6,-.2,-.3],hx:-.5,f:{e:'happy',m:'open'}});brd(H0,bd);
 const w=windmill(l,1);bo({t,z,y:on(H0,z,bd),ry:lp(-.15,-.5,sk),lean:lp(.3,-.05+.36*Math.sin(d*13)*Math.exp(-d*.7),sk),hx:lp(-.1,-.22,sk),hy:-.25*sk,hz:.12*Math.sin(d*17)*sk,walk:d<0?l*26+1:null,L:d<0?[Math.sin(l*26)*1.2-.4,.2,-1.4]:w.L,R:d<0?[-Math.sin(l*26)*1.2-.4,.2,-1.4]:w.R,f:{e:'wide',m:d<0?'teeth':'shout',br:.8,by:.8,gy:sk*.6}});
 if(d<.02)gogOn();else{const q=d-.02;gog.visible=true;gog.scale.setScalar(1.15);gog.position.set(.15+q*1.5,H0+1.95+2.0*q-7*q*q,z+.55+q*1.6);gog.rotation.set(q*9,q*4,q*6)}});
/* 2 : tout en bas, papa filme */
const PA=wt(2,'dad')-T0(2)-.05;
shot(2,T0(2),T0(2)+PA+.1,(l,u,t)=>{const v=eo(u);C([lp(2.0,1.5,v),H0+lp(4.2,3.4,v),lp(-1.9,-.9,v)],[lp(.35,.45,v),H0-lp(.6,2.4,v),lp(2.3,2.9,v)],49,-.06,1);Se(t,{h:3,z:4});crowd(t,'cheer');poolDad(t,{L:[-2.9,-.4+.3*Math.sin(t*12),-.1],R:[-2.6,-.2,-.3],hx:-.5,f:{e:'happy',m:'open'}});brd(H0,.14);bo({t,z:1.2,y:on(H0,1.2,.14),lean:.3,hx:.5,L:[-.5,.9,-.4],R:[-.5,.9,-.4],hz:tr(t,2)})});
shot(2.5,T0(2)+PA+.1,T0(3),(l,u,t)=>{const v=ez(u);C([lp(2.3,1.7,v),lp(2.2,1.9,v),lp(-1.0,-.3,v)],[.45,1.75,5.2],42,.02,1.15);Se(t,{z:5});crowd(t,'cheer');const q=Math.sin(t*10);poolDad(t,{dy:.1*Math.abs(q),hx:-.22,ry:Math.PI-.1,L:[-1.95,.0,-.5],R:[-2.85,-.35+.25*q,-.1],f:{e:'happy',m:'open',bl:.6}});phoneIn(Da,1,0,.22)});
/* 3 : je m'étire */
const ST3=wt(3,'stretching')-T0(3);
shot(3,T0(3),T0(3.5),(l,u,t)=>{const v=ez(u),q=Math.sin((l-.1)*5.2);C([lp(1.5,1.1,v),H0+lp(2.5,2.2,v),lp(6.0,5.3,v)],[0,H0+1.05,1],41,.02,1.1);Se(t,{h:H0,z:1});brd(H0,.13);bo({t,z:.95,y:on(H0,.95,.13),tz:-.42*q,hz:.15*q,L:q>0?[-.2,.5,-1.5]:[-2.95,-.55,-.2],R:q>0?[-2.95,-.55,-.2]:[-.2,.5,-1.5],f:{e:'wide',m:l<TM.lines[2].end-T0(3)?talk(l,'grin','teeth'):'grin',gx:Math.sin(l*7)>0?.8:-.8,br:.8,by:.4}});sweatOn(Bo,t);bird.visible=true;bird.position.set(lp(5,-3.5,u),H0+3.1,-3);bird.rotation.set(0,-1.4,0);bird.fly(t)});
/* 3.5 : plan large, la planche monte */
const HG=wt(3.5,'higher')-T0(3.5);
shot(3.5,T0(3.5),T0(4),(l,u,t)=>{const g=.12*ez(l/.3)+.88*eo((l-HG+.12)/.6),h=lp(H0,25,g),k=dec(l-HG,40,4)*.12;C([lp(5.2,6.2,g)+k,lp(1.6,1.3,g),lp(13.5,15.5,g)],[.2,lp(6.2,12.6,g)+k,0],47,.03,1);Se(t,{h:5});sky.visible=true;crowd(t,l>HG?'shock':'cheer',{up:-.4,nb:1});poolDad(t,{hx:-.6,L:[-2.4,-.1,-.4],R:[-.6,.5,-.3]});phoneIn(Da,1,0,.2);brd(h,.13);bo({t,z:.95,y:on(h,.95,.13),s:1.15,L:[-1.6,1.1,-.1],R:[-1.6,1.1,-.1],f:{e:'wide',m:'o'}})});
/* 4 : je remonte mon maillot */
shot(4,T0(4),T0(4.5),(l,u,t)=>{const h=25,v=ez(u),q=Math.abs(Math.sin(l*9));C([lp(-1.5,-1.2,v),h+lp(2.9,2.5,v),lp(5.0,4.4,v)],[0,h+1.0,1],41,-.02,1.1);Se(t,{h,z:1});brd(h,.13);bo({t,z:.95,y:on(h,.95,.13),hop:.08*q,lean:.12,hx:.05,L:[-.15,.28-.1*q,-.75-.35*q],R:[-.15,.28-.1*q,-.75-.35*q],f:{e:'half',m:'flat',gx:.9,by:.7}});for(const[b,k]of[[bird,0],[bird2,1]]){b.visible=true;b.position.set(1.8+k*1.1-u*.8,h+2.9-k*.7,-1.5-k);b.rotation.set(0,-1.0,0);b.fly(t+k)}});
/* 4.5 : encore plus haut */
shot(4.5,T0(4.5),T0(5),(l,u,t)=>{const g=eo((l-.05)/.75),h=lp(25,58,g),k=dec(l-.05,45,4)*.1;C([2.1+k,h+lp(3.6,4.4,u)+k,4.4],[.1,h+.8,.9],47,.08*(1-g)+.02,1.1);Se(t,{h,z:1});brd(h,-.12*(1-g)+.13);bo({t,z:.95,y:on(h,.95,.1),body:0,lean:.35*(1-g),L:[-1.4,1.25,-.2],R:[-1.4,1.25,-.2],hx:-.1,hz:tr(t,3),f:{e:'wide',m:'shout',br:.8,by:.8}});if(g<.97)speed(h,t,0,1)});
/* 5 : la petite fille passe devant */
const h5=58;
shot(5,T0(5),T0(5.5),(l,u,t)=>{const v=ez(u),gz=lp(-2.6,.55,ez(u*1.02));C([lp(-2.7,-2.4,v),h5+lp(2.3,2.1,v),lp(5.0,4.7,v)],[-.05,h5+.95,.3],42,.0,1.1);Se(t,{h:h5,z:1});brd(h5,.12);bo({t,x:-.42,z:-.55,ry:.35,y:on(h5,-.5,.12),hy:.35,L:[-.4,.35,-.3],R:[-2.0,-.1,-.4+.2*Math.sin(l*8)],f:{e:'open',m:'grin',gx:.7,br:.4}});Gi.pose({t,s:.66,x:.26,z:gz,y:on(h5,gz,.12),walk:l*13,f:{e:'half',m:'flat',br:-.4}})});
/* 5.5 : salto arrière */
shot(5.5,T0(5.5),T0(6),(l,u,t)=>{const v=ez(u),j=cl((l-.12)/1.05);C([lp(4.4,5.2,v),h5+lp(2.7,1.9,v),lp(5.6,6.4,v)],[.1,h5+lp(1.6,1.2,v),1.9],44,.03,1.1);Se(t,{h:h5,z:1});const bd=.12+.16*dec(l-.1,24,3);brd(h5,bd);bo({t,z:.1,x:-.1,ry:.35,y:on(h5,.1,bd),lean:.1,hx:lp(-.2,.35,j),L:[-1.9,-.35,-1.6],R:[-1.9,-.35,-1.6],f:{e:'wide',m:'o',by:.9,gy:lp(-.5,1,j)}});
 const y=on(h5,1.5,0)+.1+3.4*Math.sin(Math.min(1,j*1.25)*3.14)*(j<.8?1:0)-(j>.8?(j-.8)*30:0);poseC(Gi,V(.2,y+.8,1.6+j*1.6),-j*13,-.5,0,{t,s:.66,L:[-2.9,.2,-.1],R:[-2.9,.2,-.1],f:{e:'happy',m:'open'}})});
/* 6 : l'avion */
const h6=76,PL=wt(6,'pilot')-T0(6)-.2;
shot(6,T0(6),T0(7),(l,u,t)=>{const D=T0(7)-T0(6),v=ez((l-PL+.35)/.5),px=l<PL?lp(-13,-4.6,eo(l/PL)):lp(-4.6,-3.2,(l-PL)/(D-PL));C([lp(1.8,.55,v),h6+lp(3.6,2.6,v),lp(8.6,4.9,v)],[lp(-.2,-.1,v),h6+lp(1.7,1.75,v),-1.5],lp(46,42,v),.02,1.05);Se(t,{h:h6,z:-1,y:2});brd(h6,.12);const s=l-PL;
 plane.visible=true;plane.position.set(px,h6+2.5+.08*Math.sin(l*5),-3.9);plane.rotation.set(.02*Math.sin(l*4),0,.03);
 Pi.pose({t,s:.98,x:px+3.4,y:h6+.72+.08*Math.sin(l*5),z:-1.72,hy:(px<-6?.5:.15)+(s>.35?.42*Math.sin((s-.35)*10):0),hx:.08,L:[-.3,.2,-.8],R:[-.3,.2,-.8],f:{e:s>.35?'half':'wide',m:s>.35?'flat':'o',br:.6,by:.4}});Pi.legs.forEach(q=>q.visible=false);
 bo({t,x:.95,z:.3,y:on(h6,.3,.12),ry:lp(.3,-.35,v),hy:-.55*v-.2,hx:-.12,L:[-.6,.4,-1.0],R:s>.1?[-2.6,-.35+.25*Math.sin(l*11),-.3]:[-.6,.5,-1.0],hz:tr(t,2),f:{e:'wide',m:s>.6?'wavy':'grin',gx:-.8,gy:-.2,br:.9,by:.5}})});
/* 7 : à plat ventre, papa est un point */
const h7=104,lie=(t,p={})=>bo({t,rx:1.5,x:0,y:h7+.32,z:-.45,hx:-1.15,L:[-2.5,.18,-.45],R:[-2.5,.18,-.45],...p});
shot(7,T0(7),T0(7.5),(l,u,t)=>{const v=ez(u);C([lp(2.3,2.0,v),h7+lp(5.6,4.9,v),lp(-.9,-.5,v)],[lp(1.0,.9,v),h7-1.0,lp(1.0,1.2,v)],lp(50,46,v),lp(-.12,.06,v),1.05);Se(t,{h:h7-4,z:1});sky.visible=false;brd(h7,.1);lie(t,{hx:-.5,hz:tr(t,2)});for(let i=0;i<10;i++){const m=dust[i],a=i*.63+.2;m.visible=true;m.position.set(Math.cos(a)*lp(19,17,v),h7-46-(i%3)*5,6+Math.sin(a)*19);m.scale.set(6+(i%3),2.5,4.5+(i%2)*2)}});
shot(7.5,T0(7.5),T0(8),(l,u,t)=>{const v=ez(u),b=wt(7.5,'take')-T0(7.5),k=l>b;C([lp(1.35,1.0,v),h7+lp(.55,.75,v),lp(4.5,4.0,v)],[.05,h7+.62,1.1],38,.03,1.1);Se(t,{h:h7,z:1});brd(h7,.1);lie(t,{hy:k?.12:.3,hz:k?.14:.05,R:[-2.5,.18,-.45],L:k?[-2.6,.35,-1.5]:[-2.5,.18,-.45],f:{e:k?'open':'wide',m:k?(l>b+.75?'smile':'o'):'wavy',br:1,by:.4,wet:k?1:0}})});
/* 8 : l'échelle est juste là */
shot(8,T0(8),T0(9),(l,u,t)=>{const v=ez(u),b=wt(8,'and')-T0(8),w=ez(l/b),z=lp(.6,-2.6,w),s=ez((l-b)/.35);C([lp(2.5,2.1,v),h7+lp(2.9,2.5,v),lp(4.2,2.1,v)],[-.05,h7+1.05,lp(-1.2,-3.0,v)],43,-.02,1.1);Se(t,{h:h7,z:-2});brd(h7,.1);bo({t,z,y:on(h7,Math.max(-1.8,z),.1),ry:lp(Math.PI-.5,.55,s),walk:l<b?l*11:null,wa:.7,lean:.1,hx:lp(0,.32,s),L:s>.3?[-.25,.12,-.3]:null,R:s>.3?[-.25,.12,-.3]:null,f:{e:'half',m:'sad',br:.9,gy:.6}})});
/* 9 : je l'ai crié */
shot(9,T0(9),T0(9.5),(l,u,t)=>{const v=ez(u),z=lp(-2.2,1.15,ez(l/1.15)),s=ez((l-1.15)/.3);C([lp(-2.0,-1.3,v),h7+lp(2.2,1.8,v),lp(5.8,4.9,v)],[0,h7+1.15,lp(-.4,1.0,v)],41,-.03,1.1);Se(t,{h:h7,z:0});brd(h7,.12);bo({t,z,y:on(h7,Math.max(-1.8,z),.12),walk:l<1.15?l*13:null,lean:lp(.12,-.16,s),hx:lp(.05,-.25,s),tw:0,L:lp(0,1,s)>.4?[-.35,.5,-1.5]:null,R:s>.4?[-.35,.5,-1.5]:null,hz:tr(t,2),f:{e:s>.4?'closed':'open',m:s>.4?'teeth':'flat',br:s>.4?.7:.9,by:.2}})});
/* 9.5 : Papa ! J'ai peur ! puis la chute de la planche */
const SC=TM.lines.find(q=>q.shot===9.5).end-T0(9.5)+.05,HF=(l)=>{const q=cl((l-SC)/(T0(10)-T0(9.5)-SC));return lp(h7,14,q*q*(1.6-.6*q))};
shot(9.5,T0(9.5),T0(10),(l,u,t)=>{const h=HF(l),f=ez((l-SC)/.25),a=eo(l/.5);C([lp(lp(1.0,.7,a),2.6,f),h+lp(1.65,3.7,f),lp(lp(5.2,3.4,a),4.6,f)],[0,h+lp(1.55,1.2,f),1.1],lp(41,47,f),lp(.03,-.06,f)+.015*Math.sin(l*70)*f,1.1);Se(t,{h,z:1});brd(h,-.15*f+.12);const y=on(h,1.0,.1)+.55*f;
 bo({t,z:1.0,y,lean:lp(.32,-.1,f),hx:lp(-.32,-.1,f),hz:tr(t,3),L:f>.3?[-2.7,-.55+.2*Math.sin(l*33),-.1]:[-2.35,-.12,-1.35],R:f>.3?[-2.7,-.55+.2*Math.cos(l*33),-.1]:[-2.35,-.12,-1.35],f:{e:f>.3?'wide':'closed',m:'shout',br:1,by:.5,wet:1}});if(f>.2)speed(h,-t*1.4,0,1)});
/* 10 : la planche était à un mètre */
shot(10,T0(10),T0(10.5),(l,u,t)=>{const k=dec(l-.02,26,4),v=ez(u),o=ez((l-.55)/.15);C([lp(7.0,7.4,v),lp(1.7,1.8,v),lp(3.6,4.3,v)],[.0,1.3,2.35],43,.0+.02*k,1.1);Se(t,{z:2});brd(HL+.12*k,.12+.2*k);crowd(t,'look');bo({t,z:1.0,ry:.75,y:on(HL+.12*k,1.0,.12+.2*k),lean:.35-.2*o,hx:.1+.12*o,tz:.0,L:[-.9,.9-.5*o,-.6],R:[-.9,.9-.5*o,-.6],hz:tr(t,2)*(1-o),f:{e:o>.5?'wide':'closed',m:o>.5?'o':'teeth',br:.6,gy:o*.7,by:o*.6}});poolDad(t,{z:3.9,hx:-.18,L:[-1.7,-.05,-.7],R:[-.4,.4,-.3],f:{e:'open',m:'smile',br:.6}});phoneIn(Da,1,0,.22);if(l<.8)splash(0,1.4,l,{n:20,w:1.6,up:2.2,s:1.3,r:1.4,f:.18})});
/* 10.5 : ça l'a toujours été : plan large */
shot(10.5,T0(10.5),T0(11),(l,u,t)=>{const v=eo(u);C([lp(6.6,7.6,v),lp(3.6,4.8,v),lp(8,11,v)],[0,lp(.9,.7,v),lp(2,2.0,v)],46,.0,1);Se(t,{z:3});crowd(t,'look',{nb:1});brd(HL,.12);bo({t,z:1.0,y:on(HL,1.0,.12),ry:.35,hy:.3*Math.sin(l*4),L:[-.2,.15,-.2],R:[-.2,.15,-.2],f:{e:'open',m:'flat',by:.6}});poolDad(t,{z:3.9,hx:-.18,L:[-1.7,-.05,-.7],R:[-.3,.3,-.3]});phoneIn(Da,1,0,.22);Gi.pose({t,s:.66,x:-1.2,y:.3,z:-3.0,ry:.6,L:[-.2,.5,-1.5],R:[-.2,.5,-1.5],f:{e:'half',m:'flat'}})});
/* 11 : il lâche son téléphone et ouvre les bras */
const DN=wt(11,'phone')-T0(11),GY=wt(11,'got')-T0(11)-.25;
shot(11,T0(11),T0(12),(l,u,t)=>{const v=ez(u),q=bk((l-GY)/.35),d=l-DN;C([lp(-1.4,-.9,v),lp(2.9,2.7,v),lp(-.9,-.4,v)],[.0,1.05,4.5],43,-.02,1.12);Se(t,{z:4});crowd(t,'look',{nb:1});brd(HL,.12);const L0=[-1.75,-.1,-.5],L1=[-1.2,.85,-.2];poolDad(t,{z:4.3,hx:-.3,lean:.05,L:d<0?L0:mixA([-1.4,.7,-.3],L1,q),R:mixA([-.4,.4,-.3],L1,q),f:{e:l>GY+.5?'happy':'open',m:l>GY?talk(l,'open','smile'):'smile',br:.7,bl:.5}});
 if(d<0)phoneIn(Da,1,0,.22);else{const y=1.5+1.2*d-9*d*d;phone.visible=y>-1.2;phone.position.set(-1.25-d*.7,y,3.75);phone.rotation.set(d*7,0,d*5);const s=d-.52;if(s>0)splash(-1.5,3.7,s,{n:14,w:.7,up:3,s:1.3,r:.6,f:.14})}});
/* 12 : alors j'ai sauté */
const JU=wt(12,'jumped')-T0(12)-.12,FT=.62;
shot(12,T0(12),T0(13),(l,u,t)=>{const j=cl((l-JU)/FT),d=l-JU-FT,h=ez(d/.3),v=eo((l-JU)/1.2);C([lp(6.4,4.6,h),lp(1.9,1.8,h),lp(4.9,3.6,h)],[lp(.0,.1,h),lp(1.6,1.0,h),lp(2.7,3.95,h)],lp(45,40,h),.02,1.1);Se(t,{z:3});crowd(t,d>0?'cheer':'look');const bd=.12+(l<JU?.22*ez(l/JU):.3*dec(l-JU+.05,24,3));brd(HL,bd);
 if(d<0){const y=lp(on(HL,1.0,bd),-.35,j)+1.5*4*j*(1-j)*.62;bo({t,x:0,z:lp(1.0,3.35,j),y:l<JU?on(HL,1.0,bd):y,lean:l<JU?.35:.1,hx:-.1,L:j>0?[-2.7,-.6,-.1]:[.6,.3,-.2],R:j>0?[-2.7,-.6,-.1]:[.6,.3,-.2],rx:.25*j,f:{e:j>.1?'closed':'wide',m:'shout',br:.5,by:.7}});Bo.legs[0].rotation.x=-.8*j;Bo.legs[1].rotation.x=.5*j}
 else bo({t,x:.3,z:3.3,y:-.5+.07*Math.sin(t*4),ry:1.45,lean:.0,L:[-2.9,-.4,-.1],R:[-.9,-.3,-.9],hy:0,hz:.14,f:{e:'happy',m:'open',bl:.7}});
 const k=ez((l-JU-FT+.1)/.25);poolDad(t,{z:lp(4.35,4.5,h),ry:Math.PI-1.45*h,hx:lp(-.3,.0,h),hz:-.12*h,L:mixA([-1.2,.85,-.2],[-1.0,.6,-.6],k),R:mixA([-1.2,.85,-.2],[-1.1,.75,-.9],k),f:{e:d>.1?'happy':'open',m:'open',bl:.6}});if(d>0)splash(0,3.5,d,{w:2.6,up:7})});
/* 13 : envoie ça */
shot(13,T0(13),T0(14),(l,u,t)=>{const v=ez(u),q=bk(l/.25);C([lp(-.7,-.35,v),lp(2.0,1.8,v),lp(-1.5,-.9,v)],[.1,1.0,4.3],41,-.02,1.15);Se(t,{z:4});crowd(t,'cheer',{nb:1});poolDad(t,{x:-.62,z:4.7,hz:.08,hy:.15,L:[-.5,.6,-1.0],R:[-2.6,-.35+.2*Math.sin(t*9),-.1],f:{e:'happy',m:'smile',bl:.6}});bo({t,x:.62,z:3.95,y:-.45+.05*Math.sin(t*3),ry:Math.PI+.12,hz:-.06,pt:1,L:mixA([-.6,.3,-.4],[-1.45,-.05,-.1],q),R:[-.5,.6,-.4],f:{e:'open',m:talk(l,'open','smile'),br:.2,by:.5,bl:.5}});ring(.62,3.95,t+.3,.7,3)});
/* 14 : à toi, papa ! la planche s'envole avec lui */
const UP=TM.lines.find(q=>q.shot===14).end-T0(14)+.12;
shot(14,T0(14),T0(15),(l,u,t)=>{const v=ez(u),g=cl((l-UP)/.6),h=lp(HL,40,g*g*(1.5-.5*g)),lk=eo((l-UP)/.5);C([lp(2.0,1.7,v),lp(1.5,1.1,v),8.8],[.2,lp(1.75,9.5,lk*lk),1.0],lp(42,46,lk),.02+.012*Math.sin(l*70)*(g>0&&g<1?1:0),1.1);Se(t,{z:2});sky.visible=true;crowd(t,l>UP?'shock':'cheer',{nb:1,up:l>UP?-.4:0});const bd=.22+(l>UP?-.1:.05*Math.sin(l*9));brd(h,bd);const s=l>.45;
 da({t,x:0,z:.9,y:on(h,.9,bd),lean:l>UP?.2:-.05,L:l>UP?[-1.6,1.2,-.1]:[-1.5,1.35,-1.9],R:l>UP?[-1.6,1.2,-.1]:[-1.5,1.35,-1.9],hop:l<UP?.05*Math.abs(Math.sin(l*8)):0,f:{e:l>UP?'wide':'wink',m:l>UP?'shout':'grin',by:.6,br:l>UP?.8:-.3}});
 bo({t,x:1.05,z:4.3,y:YW+.12,ry:Math.PI-.25,hx:lp(-.1,-.75,lk),L:[-2.5,.1,-.2],R:[-.5,.6,-.4]});ring(1.05,4.3,t,.7);if(g>0&&g<1)speed(h*.5+2,-t*1.5,0,1)});
/* 15 : papa ? */
shot(15,T0(15),T0(16),(l,u,t)=>{const v=ez(u);C([lp(-.55,-.3,v),lp(3.9,3.4,v),lp(.8,1.2,v)],[.0,.55,4.4],lp(42,39,v),.02,1.1);Se(t,{z:4});crowd(t,'shock',{nb:1,up:-.4});bo({t,x:0,z:4.3,y:YW+.2+.05*Math.sin(t*3),ry:Math.PI+.05,hx:-.5,hz:.08,L:[-.6,.8,-.5],R:[-.6,.8,-.5],f:{e:'wide',m:l<.55?'o':'wavy',gy:-.6,br:.9,by:.7}});ring(0,4.3,t,.75)});
/* 16 : t'inquiète, je te tiens. coupe au moment où papa bascule */
const OK2=wt(16,'got')-T0(16)-.32;
CY[16]=1500;
shot(16,T0(16),T0(16)+OK2,(l,u,t)=>{const v=ez(u),q=bk(l/.3);C([lp(1.2,.9,v),lp(3.5,3.2,v),lp(.4,.7,v)],[.0,.75,4.4],41,-.02,1.12);Se(t,{z:4});crowd(t,'shock',{nb:1,up:-.4});bo({t,x:0,z:4.3,y:YW+.28+.05*Math.sin(t*3),ry:Math.PI-.1,hx:-.42,L:mixA([-.6,.8,-.5],[-2.75,-.75,-.1],q),R:mixA([-.6,.8,-.5],[-2.75,-.75,-.1],q),f:{e:'open',m:talk(l,'open','smile'),br:.7,by:.4}});ring(0,4.3,t,.75)});
const DZ=TM.dur-T0(16)-OK2,DA=DZ*.42;
shot(17,T0(16)+OK2,T0(16)+OK2+DA,(l,u,t)=>{const h=34,v=ez(u),bd=.3+.1*Math.sin(l*15);C([lp(-1.9,-1.3,v),h+lp(3.2,2.8,v),lp(5.8,4.6,v)],[0,h+1.6,1.2],43,lp(-.05,.03,v),1.12);Se(t,{h:h-4,z:1});sky.visible=true;brd(h,bd);const w=windmill(l*.8,.8);da({t,z:1.2,y:on(h,1.2,bd),lean:.12*Math.sin(l*9),hx:.05,hz:.08*Math.sin(l*14),L:w.L,R:w.R,f:{e:'wide',m:l<.35?'teeth':'shout',br:1,by:.8,gy:.7}})});
shot(18,T0(16)+OK2+DA,TM.dur+1,(l,u,t)=>{const q=cl(l/(DZ-DA)),e=q*q,h=17,bd=.34+.1*Math.sin(l*15)*(1-q)+.2*e;C([lp(-4.2,-3.5,q),h+lp(3.0,4.2,q),lp(-.6,-.9,q)],[lp(.5,.9,q),h+lp(.2,-.6,q),lp(2.0,2.9,q)],lp(48,52,q),lp(.0,.1,e),1.12);Se(t,{h:h-4,z:1});sky.visible=true;brd(h,bd);
 const w=windmill(l*.9+.4,.9);da({t,x:0,z:1.3,y:on(h,1.3,bd),rx:.08*Math.sin(l*9)*(1-q)+.6*e,ry:-.5,hx:-.15,hy:-.75,L:w.L,R:w.R,f:{e:'wide',m:'shout',br:1,by:.8,gy:.7}});
 bo({t,x:4.6,z:7.4,y:YW+.3,ry:Math.PI+.5,hx:-.7,L:[-2.8,-.75,-.05],R:[-2.8,-.75,-.05],s:1.25,f:{e:'open',m:'open'}});ring(4.6,7.4,t,1.2)});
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
