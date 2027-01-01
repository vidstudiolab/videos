import * as T from 'three';import * as L from './lib.js';import * as S from './cafe.js';
const {B,G:Gp,mk,cl,lp,ez,eo,bk,sg,tex,sign,makeChar,MAT,rr,R,pick,seed,F}=L;
await document.fonts.load('40px LG');await document.fonts.ready;
const TM=await(await fetch('timing.json')).json();const W=1080,H=1920;
const ren=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});ren.setPixelRatio(new URLSearchParams(location.search).get('hq')?1.5:1);ren.setSize(W,H,false);ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.toneMapping=T.NeutralToneMapping;ren.setClearColor(0,0);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(40,W/H,.3,4500);
const hemi=new T.HemisphereLight(),sun=new T.DirectionalLight(),fill=new T.DirectionalLight(),pt=new T.PointLight(0xffc070,0,14,1.6),pt2=new T.PointLight(0x9fd0ff,0,7,1.6);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-15,right:15,top:17,bottom:-15,near:1,far:90});sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;sun.shadow.radius=5;sc.add(hemi,sun,sun.target,fill,fill.target,pt,pt2);
const grad=(a,b,c)=>tex(8,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(.45,b);g.addColorStop(.75,c);x.fillStyle=g;x.fillRect(0,0,w,h)});
const PR={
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
function light(n,tx,ty,tz){const p=PR[n];sc.background=p.bg;sc.fog.color.set(p.fog);sun.color.set(p.sun);sun.intensity=p.si;sun.target.position.set(tx,ty,tz);{const day=['morn','noon','gold','day','hall','eve','snow','party','bedn','fall','glow','lift','nite','cafe'].includes(n),sx=day?(tx>1?-1:tx<-1?1:-1)*Math.abs(p.sp[0]):p.sp[0],back=cam.position.z<tz?-1:1;sun.position.set(tx+sx*1.8,ty+p.sp[1]*1.8,tz+p.sp[2]*1.8*(day?back:1))};hemi.color.set(p.hs);hemi.groundColor.set(p.hg);hemi.intensity=p.hi;MAT.a.emissiveIntensity=p.a;MAT.l.emissiveIntensity=p.l;fill.intensity=p.f;fill.position.copy(cam.position);fill.target.position.set(tx,ty,tz);ren.toneMappingExposure=p.ex*1.1;night=p.a>1;pt.intensity=0;pt2.intensity=0}
let night=false;sc.fog=new T.Fog(0xffffff,60,300);

/* sets */
const add=o=>{sc.add(o);return o};
const rm=add(S.makeCafe()),sw=add(S.makeSand()),sw2=add(S.makeSand()),box=add(S.makeBox('#3f7cff','#ffb020','MY LUNCH')),sbox=add(S.makeBox('#36b37e','#ff6f61','SAM')),le=add(S.makeLeash()),jer=add(S.makeJersey()),tray=add(S.makeTray()),milk=add(S.makeMilk()),apple=add(S.makeApple()),crumbs=add(S.makeCrumbs());
/* actors */
const fingers=(c,i)=>{const e=c.arms[i].e;for(let k=0;k<4;k++)mk(e,.062,.14,.13,c.o.skin,-.105+k*.07,-.5,0,.028);mk(e,.08,.17,.12,c.o.skin,(i?-1:1)*.19,-.4,0,.03).rotation.z=(i?1:-1)*-.6};
const per=o=>{const c=makeChar(o);for(const l of c.legs)mk(l,.475,.05,.605,'#ffffff',0,-.7,.05,.02);for(const i of[0,1])fingers(c,i);c.kn=c.legs.map(l=>{const g=Gp(l,0,-.42,.02);mk(g,.43,.6,.44,o.pants,0,-.3,0,.06);mk(g,.45,.17,.58,o.shoe,0,-.62,.05,.06);g.visible=false;return g});c.ptr=mk(c.arms[1].e,.075,.26,.11,c.o.skin,-.03,-.6,.02,.03);c.pr=mk(c.arms[0].e,.08,.27,.12,c.o.skin,.105,-.6,.02,.03);c.ptr.visible=c.pr.visible=false;return c};
const Bo=per({skin:'#c98a5c',hair:'spike',hc:'#231712',brow:'#231712',band:'#ffffff',shirt:'#ffc52e',stripe:'#ff7a3c',pants:'#2f9fb0',shoe:'#ff4f5a'});
const Sam=per({skin:'#f6c8a4',hair:'messy',hc:'#d9893a',brow:'#a85f22',shirt:'#5b7cf0',sleeve:'#8fa8ff',hood:'#4562cc',pants:'#5a4a7a',shoe:'#57c48a',fr:1});
const Co=per({skin:'#eab08a',hair:'cap',hat:'#e0303a',hc:'#6a4a34',brow:'#4a3020',shirt:'#e0303a',jacket:1,inner:'#ffffff',trim:'#ffffff',pants:'#2b3a55',shoe:'#ffffff'});{const M='#4a3020';for(const s of[-1,1])mk(Co.head,.24,.11,.1,M,s*.12,.3,.43,.04).rotation.z=-s*.18;mk(Co.tor,.04,.36,.03,'#2b3a55',0,.62,.285,.01);mk(Co.tor,.2,.14,.12,'#ffd21e',0,.42,.31,.04)}
const KD=[['#f2b58c','long','#e8b04a','#ff8fc0','#7a5ac8'],['#8a5a3c','afro','#241814','#57c48a','#ffffff'],['#ffd9b8','short','#7a4a26','#ff6f61','#3a4a6a'],['#d99a6c','tails','#2a1a14','#9a8cf0','#ff8f5a'],['#f2c29a','curly','#b8542a','#4f9cff','#ffd257'],['#a86f4a','bun','#1f1512','#ffd257','#e0558a'],['#ffd0a8','messy','#f0d070','#ff5a8a','#2f9fb0'],['#c98a5c','short','#1c1411','#8fdc6a','#5a4a7a'],['#f2b58c','tails','#a8501f','#58c4d8','#ff6f61'],['#8a5a3c','short','#17100d','#ff8f5a','#4f9cff'],['#ffd9b8','long','#4a2c1c','#57c4a0','#ffffff'],['#e8ae82','curly','#3a2418','#ff4f5a','#ffd257']].map(([skin,hair,hc,shirt,pants],i)=>per({skin,hair,hc,shirt,stripe:i%3?undefined:'#ffffff',pants,shoe:'#ffffff'}));
const ALL=[Bo,Sam,Co,...KD];ALL.forEach(c=>sc.add(c.root));
const stk2=[...Array(18)].map((_,i)=>{const m=new T.Mesh(new T.BoxGeometry(.035,.035,1),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.45,depthWrite:false}));m.userData=[rr(0,6.28),rr(.5,1.7),rr(0,1),rr(-.3,.8)];sc.add(m);return m});
const ringM=[.3,.22,.15].map(o=>new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:o,depthWrite:false})),rings=[...Array(9)].map((_,i)=>{const m=new T.Mesh(new T.TorusGeometry(1,.035,6,40),ringM[i%3]);m.rotation.x=-Math.PI/2;m.renderOrder=3;sc.add(m);return m});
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
const chc=q=>chM.forEach((m,i)=>m.color.set(q[i%q.length]));const duC=(a,b)=>duM.forEach((m,i)=>{m.color.set(i?b:a);m.emissive.set(a);m.emissiveIntensity=.2});duC('#ffffff','#ffeecb');chc(['#ffe9bd','#5fd04a','#ff4a3d','#ffcf2e']);
let FLS=0,SPL=null;const CY={};
const talk=(t,a='open',b='o')=>t%.24<.14?a:b;
const dec=(x,w=50,d=8)=>x>0?Math.sin(x*w)*Math.exp(-x*d):0;
const PI=Math.PI,Q=PI/2,TY=S.TY,TB=S.TABS,DOWN={L:[0,.08,-.15],R:[0,.08,-.15]},REST={L:[-.75,-.12,-.85],R:[-.75,-.12,-.85]},EAT={L:[-1.15,-.32,-1.35],R:[-1.15,-.32,-1.35]},FOLD={L:[-.8,-.5,-1.3],R:[-.95,-.5,-1.3]};
/* P : pose ; kn:1 = genoux pliés visibles, nl:1 = jambes cachées */
const P=(c,p)=>{c.pose(p);c.ptr.visible=c.pr.visible=false;c.kn.forEach(k=>{k.visible=!!p.kn;k.rotation.x=1.5});c.legs.forEach(l=>{l.visible=!p.nl;l.children[1].visible=l.children[2].visible=!p.kn});return c};
const bo=p=>P(Bo,{s:.98,...DOWN,...p}),sam=p=>P(Sam,{s:.96,...DOWN,...p}),co=p=>P(Co,{s:1.3,...DOWN,...p});
/* kids : 12 élèves assis ; mode chat, look (vers at), gasp, laugh ; hide = tables cachées */
const KP=[[1,-1,-1.2],[1,-1,.3],[1,1,-.5],[1,-1,1.5],[2,-1,-1.3],[2,-1,.1],[2,-1,1.4],[2,1,.9],[4,-1,-1.1],[4,-1,.5],[5,-1,-.4],[5,-1,1.1]];
const kids=(t,mode='chat',o={})=>KP.forEach(([b,d,q],i)=>{if((o.hide||[]).includes(b))return;const[x,z]=TB[b],px=x+q,pz=z+d*1.22,ry=d>0?PI:0,w=Math.sin(t*3.1+i*1.7),at=o.at;let hy=.35*w,f={e:i%4===1?'happy':'open',m:(t*2+i)%3<1.4?talk(t+i*.07,'open','smile'):'smile',gx:w*.6},a=REST,hop=0;
 if(at&&mode!=='chat'){let r=Math.atan2(at[0]-px,at[1]-pz)-ry;r=Math.atan2(Math.sin(r),Math.cos(r));hy=cl(r,-1.25,1.25);f={e:'wide',m:mode==='gasp'?'o':'flat',by:.7,gx:cl(r,-1,1)};if(mode==='laugh'){f={e:'happy',m:'open',by:.5};hop=.05*Math.abs(Math.sin(t*13+i));a=i%2?{L:[-2.2,-.3,-.4],R:REST.R}:REST}}
 P(KD[i],{t,s:.94,x:px,z:pz,ry,sit:1,...a,hy,hop,lean:.03*w,f})});
/* Se : décor. hide = murs cachés, tb = tables cachées, k = mode des élèves */
const Se=(t,o={})=>{light('cafe',o.x||0,o.y||1.6,o.z||0);if(o.f)fill.intensity=o.f;rm.visible=true;for(const k of['front','left','right','back'])rm[k].visible=!(o.hide||['front']).includes(k);rm.tabs.forEach((m,i)=>m.visible=!(o.tb||[]).includes(i));if(o.kd!==0)kids(t,o.k,{at:o.at,hide:o.tb})};
const sand=(s,x,y,z,ry,p={},k=1)=>{put(s,x,y,z,ry,k);s.set(p)};
const keys=(K,l)=>{let i=0;while(i<K.length-2&&l>K[i+1][0])i++;const n=K.length,g=j=>K[Math.max(0,Math.min(n-1,j))],u=cl((l-K[i][0])/(K[i+1][0]-K[i][0])),[a,b,c,d]=[g(i-1),g(i),g(i+1),g(i+2)];return[1,2,3].map(k=>{const dt=c[0]-b[0],m1=(c[k]-a[k])/Math.max(.01,c[0]-a[0])*dt,m2=(d[k]-b[k])/Math.max(.01,d[0]-b[0])*dt,u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*b[k]+(u3-2*u2+u)*m1+(3*u2-2*u3)*c[k]+(u3-u2)*m2})};
const speed=(x,y,z,ry,n=10,w=1.3)=>{for(let i=0;i<n;i++){const s=stk2[i],q=s.userData;s.visible=true;s.position.set(x+Math.sin(ry)*-q[2]*2,y+Math.sin(q[0])*q[1]*.6,z+Math.cos(q[0])*q[1]*.8);s.rotation.set(0,ry,0);s.scale.set(w,w,1.2)}};
const dustRun=(x,z,l,dx,dz=0,n=8)=>{for(let i=0;i<n;i++){const d=dust[i],q=(l*2.6+i/n)%1;d.visible=true;d.position.set(x-dx*(.3+q*1.2),.12+q*.3,z-dz*q+d.userData[3]*.3);d.scale.setScalar(.15*(1-q))}};
const SX=TB[3][0],SZ=TB[3][1],SS=SZ-1.22; // table et place de Sam
const sb=(k,o={})=>{put(sbox,o.x??SX,TY,(o.z??SZ-.1),0,.86);sbox.set({});sbox.lid(k)};

/* 1 : il plonge à plat ventre sur la table, le sandwich court vers la caméra, qui tourne autour de lui et recule */
const K1=[[0,-.7,1.7,3.6],[.3,-3.0,2.1,3.5],[.6,-5.2,2.7,2.3],[.95,-6.3,2.6,1.4],[1.35,-6.5,2.3,1.1],[2.2,-6.2,2.1,1.3]];
shot(1,0,T0(2),(l,u,t)=>{const q=cl(l/.62),j=cl((l-.62)/.3),r=cl((l-.92)/.9),b=ez((l-.5)/.3);
 C(keys(K1,l),[lp(1.75,-1.9,ez(l/.6)),lp(1.55,1.2,ez(l/.7)),lp(.5,.6,cl(l))],lp(40,43,cl(l)),lp(-.16,.03,ez(l/.7))+.03*dec(l-.45,40,7),1);Se(t,{x:-1,hide:['left','front'],tb:[4],k:l>.5?'laugh':'look',at:[0,.5],f:1.1});
 const sx=r>0?lp(-3.5,-5.6,r):j>0?lp(-2.6,-3.5,j):lp(1.35,-2.6,q),sz=r>0?lp(.14,2.6,ez(r)):.14,sy=j<1?TY*(1-j*j)+.5*Math.sin(j*PI):0;if(j<=0||j>=1||1)sand(sw,sx,sy,sz,r>0?lp(-Q,-.5,ez(r*1.5)):-Q,{run:l*30,len:.4,amp:j>0&&j<1?.5:1,tx:.14},.76);
 const fx=lp(lp(4.75,.7,lp(q,eo(q),.4)),-.45,ez((l-.55)/.5)),fy=lp(lp(1.55,TY+.3,ez(l/.42))+.35*Math.sin(cl(l/.42)*PI),TY+.3,0)+.1*Math.abs(dec(l-.42,16,6)),gr=.25*Math.sin(l*26)*(1-b);
 bo({t,x:fx,y:fy,z:.5,ry:-Q,rx:lp(1.25,1.55,ez(l/.42))+.12*b,hx:-1.0,L:[-2.75+gr,-.25,-.1],R:[-2.75-gr,-.25,-.1],f:{e:l>.44&&l<.56?'closed':'wide',m:'yell',br:l>1.1?.9:-.2,by:.7}});Bo.legs[0].rotation.x=.4*Math.sin(l*24)*(1-b);Bo.legs[1].rotation.x=-.4*Math.sin(l*24)*(1-b)+.5*b;
 // la boîte, la pomme et le lait volent
 const fl=(o,v,x,y,z,k,s)=>{const a=Math.max(0,l+.12),Y=y+v[1]*a-5.2*a*a;if(Y>-.1){put(o,x+v[0]*a,Math.max(.05,Y),z+v[2]*a,0,s);o.rotation.set(a*k,a*k*.7,a*k*1.2)}};
 fl(box,[-.3,4.2,-2.6],2.1,TY+.3,-.5,6,.85);box.set({});box.lid(.9);if(!box.visible)0;fl(apple,[-2.0,3.6,-1.4],1.6,TY+.2,-.2,7,1);fl(milk,[-1.2,4.2,-1.0],1.9,TY+.2,-.3,8,1.1);
 if(l>.4)puff(V(-.9,TY,.9),l-.4,{r:1.1,s:.16});if(l<.5)speed(fx-1.2,fy,.5,-Q,12);if(r>0)dustRun(sx,sz,l,-1)});
/* 2 : le coach garde le maillot */
const N2=wt(2,'no')-T0(2),G2=wt(2,'game')-T0(2);
shot(2,T0(2),T0(3),(l,u,t)=>{const v=ez(u),up=ez((l-N2+.1)/.3),h=Math.abs(Math.sin(l*7.5))*.5;C([lp(2.7,3.2,v),lp(1.9,2.3,v),lp(-.3,.3,v)],[7.6,2.75,.6],44,lp(.05,-.02,v),1);Se(t,{x:6.5,z:1,hide:['left','front'],tb:[5],k:'chat',f:1.3});
 co({t,x:7.9,z:1.15,ry:-Q-.1,L:FOLD.L,R:mix([-1.3,.15,-.3],[-2.55,.25,-.15],up),hx:.12,hy:.1,hz:.05*Math.sin(l*9),f:{e:'half',m:l<1.75?talk(l,'open','flat'):'flat',br:-.9,gy:.5}});
 const q=hold(Co,0);put(jer,q.x-.15,q.y+lp(.1,.42,up),q.z-.3*up,-Q-.1,.95);jer.rotation.z=.12*Math.sin(l*8);
 bo({t,x:6.7,z:-.35,ry:.55,y:h,L:[-2.9,-.1,-.05],R:[-2.9+.2*Math.sin(l*15),-.1,-.05],hx:-.35,f:{e:'wide',m:'o',br:.8}})});
/* 3 : le cadenas */
const L3=wt(3,'lock')-T0(3);
shot(3,T0(3),T0(4),(l,u,t)=>{const v=ez(u),k=ez((l-L3+.05)/.14);C([lp(1.5,.7,v),lp(3.0,2.8,v),lp(5.2,4.5,v)],[0,1.6,-.1],38,lp(-.04,.02,v)+.03*dec(l-L3-.08,45,8),1);Se(t,{z:-1,tb:[4,5]});
 put(box,-.12,TY,.5,0,.85);box.set({sq:0});box.lid(0);box.lock.visible=l>L3-.45;box.lock.scale.setScalar(1.35);box.lock.position.z=.5+1.1*(1-ez((l-L3+.45)/.4));if(l>L3+.08)burst(V(0,TY+.5,1.1),l-L3-.08,{n:8,w:.7,up:1,s:.4});
 bo({t,z:-.76,sit:1,...(k>.5?FOLD:REST),lean:.12*(1-k),hz:.08*k,hy:.1,f:{e:k>.5?'half':'open',m:k>.5?'grin':'flat',br:-.6,by:.2,gy:.6*(1-k)}})});
/* 4 : la boîte a des pattes */
const T4=wt(4,'took')-T0(4),B4=wt(4,'box')-T0(4);
shot(4,T0(4),T0(5),(l,u,t)=>{const e=ez((l-T4+.02)/.14),r=cl((l-B4)/.95),x=lp(0,3.0,r*r*.6+r*.4),off=ez((x-2.35)/.5),v=ez(u);C([lp(-1.9,-1.3,v),lp(2.5,2.3,v),lp(4.9,5.4,v)],[lp(.1,.9,ez((l-B4)/.8)),1.6,0],41,lp(.05,-.03,v)+.02*dec(l-T4-.1,45,8),1);Se(t,{z:-1,tb:[4,5],k:l>B4?'laugh':'chat',at:[x,.5]});
 put(box,x+3*cl((r-.95)*3),TY-TY*off*off+.3*Math.sin(off*PI),.45+.3*off,lp(0,Q,ez((l-B4+.2)/.2)),.88);box.lid(0);box.lock.visible=true;box.lock.position.z=.5;box.set({ext:e,run:l*30*(l>B4-.1?1:0),amp:l>B4-.1?.9:0,hop:.25*Math.sin(cl((l-T4)/.25)*PI)});
 const a=l>B4+.1;bo({t,z:-.76+(a?.1:0),sit:1,lean:a?.35:0,...(a?{L:[-1.9,-.2,-.1],R:REST.R}:{L:[-1.5,.5,-.7],R:[-1.5,.5,-.7]}),hy:lp(0,.9,ez((l-B4)/.5)),f:{e:'wide',m:a?'yell':'o',br:.5,by:.9,gx:a?.9:0,gy:a?0:.5}})});
/* 5 : la laisse */
const LZ=3.3,tail=(s,y=.95)=>{s.updateMatrixWorld(true);return s.localToWorld(V(0,y,0))};
shot(5,T0(5),T0(6),(l,u,t)=>{const v=ez(u),p=ez((l-.95)/.3);C([lp(2.9,1.9,v),lp(2.1,2.2,v),lp(8.4,7.9,v)],[0,1.45,LZ],38,lp(.03,-.02,v),1);Se(t,{z:3,tb:[4,5]});
 sand(sw,1.05+.25*p,0,LZ+.35,lp(.5,Q,p),{run:l*16,amp:.35+.4*p,sq:.12*Math.abs(Math.sin(l*8)),tx:-.1*p},1.05);
 bo({t,x:-.75,z:LZ,ry:.45,rz:-.1*p,L:[-1.1,.2,-.3],R:FOLD.R,hz:.06,f:{e:p>.5?'open':'happy',m:p>.5?'flat':'grin',by:.5,gx:.8,gy:.5}});le.span(hold(Bo,1),tail(sw,.85),.5-.4*p)});
/* 6 : c'est le sandwich qui le promène */
shot(6,T0(6),T0(7),(l,u,t)=>{const x=lp(3.6,-3.6,u*.9+.1*u*u),bp=.28*Math.abs(Math.sin(l*5.5)),w=Math.sin(l*7);C([x-lp(3.6,3.0,u),1.75,LZ+lp(3.0,1.9,u)],[x+1.0,1.35,LZ],44,.06*Math.sin(l*5),1);Se(t,{x,z:LZ,hide:['left','front'],tb:[4,5],k:'laugh',at:[x,LZ],f:1.2});
 sand(sw,x-.3,0,LZ+.15,-Q,{run:l*34,len:.45,tx:.2},1.05);const hx=x+2.3;put(tray,hx,bp+.02,LZ+.25*w,-Q,1.05);tray.rotation.z=0;tray.rotation.set(0,0,-.12+.1*w);
 bo({t,x:hx,y:bp+.1,z:LZ+.25*w,ry:-Q,rx:-.34+.06*w,rz:.12*w,L:[-1.75,-.15,-.05],R:[-1.75,-.15,-.05],f:{e:'wide',m:'yell',br:.5,by:.8}});Bo.legs[0].rotation.x=-.25;Bo.legs[1].rotation.x=.15;le.span(mid(Bo),tail(sw,.8),0);dustRun(x,LZ,l,-1);speed(x+1,1.6,LZ,-Q,12);
 for(let i=0;i<2;i++){const o=[milk,apple][i],a=((l*1.1+i*.5)%1);put(o,hx+.5+a*1.8,.3+2.2*a-2.6*a*a,LZ-.6+i*.9,0,1.1);o.rotation.set(a*8,a*5,0)}});
/* 7 : assis dessus */
const S7=wt(7,'sat')-T0(7);
shot(7,T0(7),T0(7.5),(l,u,t)=>{const v=ez(u),pl=ez((l-S7+.1)/.13),up=ez((l-S7-.95)/.16),r=cl((l-S7-1.25)/1.0),x=5.2*r*r+.4*r,z=lp(1.72,3.0,up),sq=lp(0,.85,pl)*(1-up);
 C([lp(.9,-1.0,v),lp(1.9,1.8,v),lp(6.9,8.3,v)],[lp(0,1.7,ez(r)),lp(1.35,1.85,up),1.8],lp(40,44,up),lp(-.03,.04,v)+.03*dec(l-S7,40,8),1);Se(t,{z:2,tb:[4,5],k:up>.5?'laugh':'chat',at:[x,2]});
 const by=lp(.34,0,up),H=.6*(1-sq*.5),len=.62;sand(sw,x-(r>0?.25:0),by,z-.3*(1-ez((l-S7-1.1)/.2)),lp(0,Q,ez((l-S7-1.1)/.2)),{ext:up,len,sq,run:l*32*(r>0?1:0),amp:r>0?.9:0},1.1);
 const top=by+(len*up+H)*1.1-.37;bo({t,x,y:lp(1.1,top,pl)+.1*Math.abs(dec(l-S7-1.1,14,4))+.06*Math.abs(Math.sin(l*16))*(r>0?1:0),z:z-.05,ry:lp(0,Q*.75,ez((l-S7-1.1)/.25)),sit:1,kn:1,...(up>.3?{L:[-1.9,.9,-.2],R:[-1.9,.9+.3*Math.sin(l*20),-.2]}:REST),hz:up>.3?.1*Math.sin(l*18):.06,f:up>.2?{e:'wide',m:'yell',br:.5,by:.9}:{e:pl>.5?'half':'open',m:'grin',br:-.4}});
 if(r>0)dustRun(x,z,l,1);if(pl>.9&&up<.5)puff(V(x,.5,2.2),l-S7,{r:.9,s:.13})});
/* 7.5 : le ventre gronde */
const Y7=wt(7.5,'stomach')-T0(7.5);
shot(7.5,T0(7.5),T0(8),(l,u,t)=>{const v=ez(u),k=ez((l-Y7)/.25)*(1-ez((l-Y7-1.7)/.3)),j=.035*Math.sin(l*70)*k,a=ez((l-Y7-.25)/.5);C([lp(-.9,-.3,v),lp(2.5,2.25,v),lp(5.0,4.3,v)],[0+j*.4,1.5,-.2],41,lp(.03,-.03,v)+j*.3,1);Se(t,{z:-1,tb:[4,5],k:a>.3?'gasp':'chat',at:[0,-.7]});
 bo({t,x:j,z:-.76,sit:1,lean:.22,L:[-.6,-.45,-1.25],R:[-.6,-.45,-1.25],br:.05*Math.sin(l*35)*k,hz:.06+j,f:{e:k>.5?(l%.9<.12?'closed':'open'):'half',m:k>.5?'wavy':'flat',br:1,gx:k>.5?.8*Math.sign(Math.sin(l*4)):0}});
 [[2,-1],[9,1]].forEach(([i,s])=>P(KD[i],{t,s:.95,x:s*(1.25+.75*a),z:-.76,rz:-s*.2*a,sit:1,...(a>.3?{L:[-1.3,.2,-1.2],R:[-1.3,.2,-1.2]}:REST),hy:-s*lp(.1,.7,a),f:{e:a>.2?'wide':'open',m:a>.2?'wavy':'smile',br:a>.2?.9:0,by:a*.8,gx:-s*.8}}));
 put(tray,-1.5,TY+.02+Math.abs(j),.35,.1,.6);put(milk,-1.5,TY+.06+Math.abs(j)*2,.3,0,.9);put(tray,-1.5,TY+.02,.35,.1,.6);put(apple,1.4,TY+Math.abs(j)*2,.35,0,1.1);lab('GRRRRR',.1,2.75,0,sg(l,Y7,Y7+.15)*(k>.05?1:0),{col:'#ffb13c',sz:130})});
/* 8 : la filature */
const sneak=l=>l<1.15?l:l<1.95?1.15:l-.8;
shot(8,T0(8),T0(9),(l,u,t)=>{const q=sneak(l),x=lp(-1.9,1.7,q/1.9),st=ez((l-1.1)/.16)*(1-ez((l-1.85)/.15)),v=ez(u);C([x+lp(1.3,2.0,v),lp(1.7,2.0,v),lp(8.9,8.4,v)],[x+1.0,1.35,LZ],42,lp(.03,-.03,v),1);Se(t,{z:3,x,tb:[4,5]});
 sand(sw,x+1.85,0,LZ+.1,lp(Q,-.9,st),{run:q*15,amp:.5*(1-st),tx:-.12*st},.9);
 bo({t,x:x-.1,z:LZ,ry:Q-.55,walk:q*9,wa:.75,lean:.3,y:-.08*st,L:[-1.55,-.28,-.75],R:[-1.55,-.28,-.75],hx:-.18+.2*st,f:{e:st>.5?'wide':'open',m:st>.5?'flat':'o',br:-.3,gx:.6,by:.5}});
 const h=mid(Bo);put(tray,h.x+.1,h.y+lp(-.35,.0,st),h.z+.1,0,.95);tray.rotation.order='YXZ';tray.rotation.set(Q,Q-.55,0)});
/* 9 : droit vers Sam */
shot(9,T0(9),T0(10),(l,u,t)=>{const v=ez(u),r=cl(l/.75),j=cl((l-.75)/.35);C([lp(3.0,4.3,v),lp(1.6,2.5,v),lp(2.2,-.3,v)],[lp(4.9,SX,v),1.45,SZ-.2],40,lp(-.05,.02,v),1);Se(t,{x:SX,z:SZ,hide:['front']});sb(1);
 sand(sw,j>0?lp(4.6,SX-1.2,j):lp(3.6,4.6,r),j>0?lp(0,TY,j)+.9*Math.sin(j*PI):0,j>0?lp(-2.7,SZ-.1,j):lp(.6,-2.7,r),j>=1?lp(2.8,.9,ez((l-1.1)/.3)):2.8,{run:l*30,amp:j>=1?.15:1},.8);if(j<=0)dustRun(lp(3.6,4.6,r),lp(.6,-2.7,r),l,.3,-1);
 const k=ez((l-1.0)/.2);sam({t,x:SX,z:SS,sit:1,...REST,hop:.14*k,f:{e:k>.5?'wide':'open',m:'smile',by:k,gy:.3,gx:-.5*k}})});
/* 10 : caché derrière son couvercle */
const A10=wt(10,'alone')-T0(10);
shot(10,T0(10),T0(11),(l,u,t)=>{const v=ez(u),ch=Math.abs(Math.sin(l*9));C([lp(2.2,3.0,v),lp(2.7,2.5,v),lp(-2.0,-2.7,v)],[SX-.1,1.6,SS+.35],39,lp(.03,-.02,v),1);Se(t,{x:SX,z:SZ});sb(1);
 sand(sw,SX-1.25,TY,SZ-.3,2.0,{run:0,amp:0,tx:.06*Math.sin(l*5),sq:.1*Math.abs(Math.sin(l*5))},.66);
 sam({t,x:SX,z:SS,sit:1,L:[-1.0,-.25,-1.2],R:[-1.0-.1*ch,-.25,-1.3],lean:.12,hx:.05*ch,hy:l>A10&&l<A10+.9?-.75:-.05,f:{e:'open',m:ch>.5?'flat':'o',gx:l>A10&&l<A10+.9?-.8:0,gy:.4,br:.5}})});
/* 11 : il regarde par-dessus le couvercle */
shot(11,T0(11),T0(12),(l,u,t)=>{const v=ez(u),k=ez((l-.25)/.7),w=ez((l-1.35)/.15);C([SX-.05,lp(2.0,2.12,v),lp(-6.2,-5.95,v)],[SX,lp(2.0,2.3,k),-3.4],50,lp(.02,-.02,v),1);Se(t,{x:SX,z:SZ,hide:[],tb:[5],k:'chat',f:1.2});rm.front.scale.y=1.7;fill.position.set(SX,3,-7);sb(1);
 bo({t,x:SX+.02,y:lp(-.8,.62,k),z:-3.35,ry:PI,hx:.34*k,L:[-1.7,-.05,-.8],R:[-1.7,-.05,-.8],f:{e:w>.5?'wide':'open',m:w>.5?'o':'flat',gy:.9,by:.5+.4*w,br:w*.9}})});
/* 12 : vide. Il fait semblant de mâcher */
const P12=wt(12,'he')-T0(12)-.08,C12=wt(12,'chew')-T0(12);
shot(12,T0(12),T0(13),(l,u,t)=>{if(l<P12){const v=ez(l/P12);C([SX,lp(4.1,3.1,v),lp(-5.75,-5.3,v)],[SX,1.2,SZ-.05],40,lp(-.06,.04,v),1);Se(t,{x:SX,z:SZ,f:1});sb(1.1);put(crumbs,SX,TY+.0,SZ-.1,0,.86);return}
 const d=l-P12,v=ez(d/2.6),s=ez((d-(C12-P12)-.25)/.25),ch=Math.abs(Math.sin(l*9))*(1-s),lo=ez((d-.1)/.5);C([lp(4.0,4.5,v),lp(2.5,2.35,v),lp(-1.9,-2.7,v)],[SX,1.72,SS+.2],37,lp(.03,-.02,v),1);Se(t,{x:SX,z:SZ});sb(lp(1,1.72,lo));
 sam({t,x:SX,z:SS,sit:1,L:[-1.0,-.25,-1.2],R:[-1.0-.12*ch,-.25,-1.3+.2*s],lean:.05+.08*s,hx:.05*ch+.16*ez((d-2.3)/.4),hy:-.15,f:{e:s>.3&&d<2.3?'wide':'open',m:s>.5?'wavy':ch>.5?'flat':'o',br:.4+.6*s,by:.4*s,gy:d>2.3?.9:0,gx:s>.3&&d<2.3?-.4:0,wet:s>.5?1:0,bl:.28+.35*s}})});
/* 13 : il lui donne tout */
const HX=SX-.78,MX=SX+.72,V13=wt(13,'starving')-T0(13),G13=wt(13,'gave')-T0(13);
shot(13,T0(13),T0(14),(l,u,t)=>{const v=ez(u),g=ez((l-G13)/.7),gr=ez((l-V13)/.15)*(1-ez((l-V13-.6)/.15)),j=.03*Math.sin(l*70)*gr;C([lp(SX-1.5,SX-.2,v),lp(2.75,2.5,v),lp(-.3,-1.2,v)],[SX-.05,1.6,SS+.3],41,lp(-.03,.02,v),1);Se(t,{x:SX,z:SZ});put(sbox,MX+.55,TY,SZ+.3,-.25,.7);sbox.set({});sbox.lid(0);
 const sx=lp(HX,MX-.1,g);sand(sw,sx,TY,SZ-.05,0,{ext:0,sq:.1*gr},.72);const re=g>0&&g<1;
 bo({t,x:HX+j,z:SS,sit:1,lean:.12+.22*Math.sin(g*PI),L:g>.02?mix([-1.0,-.1,-.5],[-1.35,.25,-.1],ez(Math.sin(g*PI*.5))):[-1.0,-.25,-.7],R:g>.02?REST.R:[-1.0,-.25,-.7],hy:lp(0,.5,g),f:{e:l<V13+.7?'open':l<G13-.02?'closed':'open',m:l<V13+.7?'wavy':g>.6?'smile':'flat',br:.9-.5*g,gy:l<G13?.8:.1,gx:g}});
 sam({t,x:MX,z:SS,sit:1,...REST,hy:-.45,f:{e:g>.5?'wide':'open',m:g>.6?'o':'wavy',br:.8,by:.8*g,wet:1,gx:-.6,gy:g>.5?.7:0}})});
/* 14 : il se coupe en deux */
const P14=wt(14,'split')-T0(14),H14=wt(14,'half')-T0(14);
shot(14,T0(14),T0(15),(l,u,t)=>{const v=ez(u),k=cl((l-P14)/(H14-P14)),c=l-H14-.05,sp=c>0?bk(c/.25)*.28:0,go=ez((c-.55)/.7),e=ez((l-.15)/.15);C([lp(SX+.9,SX+.1,v),lp(3.5,3.1,v),lp(-.7,-1.0,v)],[SX-.02,1.45,SS+.4],41,lp(.03,-.02,v)+.03*dec(c,40,7),1);Se(t,{x:SX,z:SZ});
 const sh=.05*Math.sin(l*80)*k*(c<0?1:0),x0=lp(MX-.1,SX-.02,ez((l-.15)/.35)),pr={ext:e,len:.36,sq:.25*k*(c<0?1:0)};
 if(c<0)sand(sw,x0+sh,TY,SZ+.0,0,{...pr,run:l*30,amp:l<.5?.7:.0},.7);else{sand(sw,lp(x0-sp,HX+.1,go)+.1,TY,SZ+.15,0,{ext:1,len:.36,one:1,two:1,run:c*26,amp:go>0&&go<1?.8:0,hop:.3*Math.sin(cl(c/.3)*PI)},.7);sand(sw2,lp(x0+sp,MX-.1,go)-.1,TY,SZ+.15,0,{ext:1,len:.36,one:-1,two:1,run:c*26,amp:go>0&&go<1?.8:0,hop:.3*Math.sin(cl(c/.3)*PI)},.7);burst(V(SX,TY+.6,SZ+.2),c,{n:18,w:1,up:1.5,s:.5})}
 const a=c>0,hp=c>1.2;bo({t,x:HX,z:SS,sit:1,...(a&&!hp?{L:[-1.5,.5,-.9],R:[-1.5,.5,-.9]}:REST),hx:.1,hop:hp?.05*Math.abs(Math.sin(l*12)):0,f:hp?{e:'happy',m:'open',by:.5}:{e:'wide',m:'o',by:a?.9:.5,gy:.8,gx:.4}});sam({t,x:MX,z:SS,sit:1,...(a&&!hp?{L:[-1.5,.5,-.9],R:[-1.5,.5,-.9]}:REST),hx:.1,hop:hp?.05*Math.abs(Math.sin(l*12+1)):0,f:hp?{e:'happy',m:'open',by:.5}:{e:'wide',m:'o',by:a?.9:.5,gy:.8,gx:-.4}})});
/* moitié tenue devant soi */
const inHand=(s,c,d,o={})=>{const h=mid(c);sand(s,h.x+d*.15+(o.x||0),h.y-.1+(o.y||0),h.z+.12+(o.z||0),0,{ext:0,one:d,...o.p},o.k||.58);s.rotation.x=o.rx??.35;s.rotation.y=o.ry||0};
/* 15 : ils trinquent */
const B15=wt(15,'bigger')-T0(15);
shot(15,T0(15),T0(16),(l,u,t)=>{const v=ez(u),ck=Math.exp(-Math.pow((l-.75)*6,2)),bt=ez((l-B15+.1)/.25),ch=Math.abs(Math.sin(l*10));C([lp(SX-3.2,SX-.9,v),lp(3.3,2.55,v),lp(.9,-.9,v)],[SX-.05,1.6,SS+.2],lp(43,41,v),lp(.04,-.02,v),1);Se(t,{x:SX,z:SZ});put(sbox,MX+.55,TY,SZ+.35,-.25,.7);sbox.set({});sbox.lid(0);
 bo({t,x:HX,z:SS,sit:1,L:mix([-1.0,-.2,-.9],[-1.35,.1,-.6],ck),R:mix([-1.0,-.2,-.9],[-1.35,-.55,-.6],ck),rz:-.08*ck,hy:.5,hz:.05*Math.sin(l*6),f:{e:'happy',m:'smile'}});inHand(sw,Bo,1,{});
 sam({t,x:MX,z:SS,sit:1,...(bt>.5?{L:[-1.25,-.35,-1.3],R:[-1.25,-.35,-1.3]}:{L:mix([-1.0,-.2,-.9],[-1.35,-.55,-.6],ck),R:mix([-1.0,-.2,-.9],[-1.35,.1,-.6],ck)}),rz:.08*ck,hy:lp(-.5,-.1,bt),hx:.04*ch*bt,f:{e:bt>.5?'closed':'happy',m:bt>.5?(ch>.5?'flat':'smile'):'open',bl:.5}});inHand(sw2,Sam,-1,{y:-.12*bt})});
/* 16 : le coach demande. Il ouvre la bouche, le sandwich ressort ses pattes et saute. Coupé */
const E16=TM.lines[TM.lines.length-1].end-T0(16);
shot(16,T0(16),TM.dur+.1,(l,u,t)=>{const A=E16+.15,co_=(k,o={})=>{pt.color.set('#fff0dc');pt.position.set(SX+.3,2.7,-5.2);pt.intensity=7;pt.distance=6;co({t,x:SX-.05,z:-7.55,lean:lp(0,.3,k),L:[-.35,.25,-.2],R:[-2.5,.5,-.1],hx:-.1,hy:-.22,f:{e:'half',m:l<E16?talk(l,'open','flat'):'flat',br:-.7,gx:-.5,gy:.6,...o}});const q=hold(Co,0);put(jer,HX-.42,3.72,-6.75,.1,.85);jer.rotation.z=.07*Math.sin(l*5)};
 if(l<A){const v=ez(l/A),k=ez(l/.4);C([lp(SX+.9,SX+.1,v),lp(2.5,2.65,v),lp(-.4,-1.0,v)],[SX-.1,lp(2.05,2.15,v),SS],45,lp(-.03,.02,v),1);Se(t,{x:SX,z:SZ});co_(k);
  const nd=l>E16-.1?.12*Math.sin((l-E16)*22):0;bo({t,x:HX,z:SS,sit:1,L:[-1.0,-.2,-.9],R:[-1.0,-.2,-.9],hy:lp(.4,.15,k),hx:-.15*k+nd,f:{e:'wide',m:'wavy',br:.8,by:.8,gx:.8,gy:-.6}});inHand(sw,Bo,1);
  sam({t,x:MX,z:SS,sit:1,L:[-1.15,-.3,-1.2],R:[-1.15,-.3,-1.2],hy:-.2,f:{e:'wide',m:'flat',by:.8,gx:-.7,gy:-.6}});inHand(sw2,Sam,-1,{y:-.1});return}
 const d=l-A,v=ez(d/3),op=ez((d-.25)/.9),lg=ez((d-1.35)/.12),jp=cl((d-2.55)/.9),fr=d>1.45;
 C([lp(SX-.1,HX+.35,v),lp(2.35,2.15,v),lp(-2.0,-3.1,v)],[lp(SX-.35,HX+.12,v),lp(2.15,2.32,v)+.05*jp,SS+.2],lp(44,47,v),lp(.02,-.05,v)+(lg>0?.012*Math.sin(d*60):0),1);Se(t,{x:SX,z:SZ});co_(1,{e:fr?'wide':'half',br:fr?.3:-.7,by:fr?.8:0,m:fr?'o':'flat'});
 const tr=lg*.03*Math.sin(d*60),b=ez((d-.5)/.75);
 bo({t,x:HX,z:SS,sit:1,lean:.08*b+.2*jp,L:mix(mix([-1.0,-.2,-.9],[-1.2,-.3,-1.05],b),[-1.7,.1,-.3],ez(jp*2)),R:mix(mix([-1.0,-.2,-.9],[-1.2,-.3,-1.05],b),[-1.7,.1,-.3],ez(jp*2)),hx:-.12*op+tr,f:{e:lg>0?'wide':op>.6?'closed':'open',m:op>.25?'yell':'flat',mh:Math.round(lp(.5,1.2,op)*20)/20,br:lg>0?.8:0,by:lg*.9,gy:lg>0?.6:0}});
 const h=mid(Bo);if(jp<=0)sand(sw,h.x+.12+tr,h.y-.22+.12*lg,h.z+.1,0,{one:1,two:1,ext:lg,len:.42,run:d*38,amp:1.1},.58);else{sand(sw,lp(HX+.1,HX+.62,jp),1.35+1.9*jp-1.15*jp*jp,lp(SS+.85,SS+1.15,jp),.5*jp,{one:1,two:1,ext:1,len:.42,run:d*40,amp:1.2},.58);sw.rotation.x=-.5*jp}
 if(lg<=0)sw.rotation.x=.35;
 sam({t,x:MX,z:SS,sit:1,L:[-1.15,-.3,-1.2],R:[-1.15,-.3,-1.2],hy:-.5,f:{e:'wide',m:fr?'o':'flat',by:.9,gx:-.9}});inHand(sw2,Sam,-1,{y:-.1});if(lg>0)burst(V(h.x,h.y,h.z),d-1.35,{n:8,w:.6,up:.9,s:.35})});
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
