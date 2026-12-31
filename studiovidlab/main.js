import * as T from 'three';import * as L from './lib.js';import * as S from './skate.js';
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
 noon:{bg:grad('#3f97e8','#8ccaf6','#d8f0fb'),fog:'#a3d3f5',sun:'#fff3dc',si:3.0,sp:[6,15,12],hs:'#d8ecff',hg:'#b8a48e',hi:1.8,a:.08,l:.05,f:.8,ex:1},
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
const park=add(S.makePark()),couch=add(S.makeCouch()),boards=['#ff3f7a','#36c9c0','#ffd23c','#a070e8'].map(c=>add(S.makeBoard(c))),capF=add(S.capOn(null));
/* actors : tout le monde porte la même tenue (casquette jaune, t-shirt violet, baskets rouges) */
const FIT={shirt:'#8a4fff',stripe:'#ffffff',pants:'#2f6fe0',shoe:'#ff3b4a'};
const fingers=(c,i)=>{const e=c.arms[i].e;for(let k=0;k<4;k++)mk(e,.062,.14,.13,c.o.skin,-.105+k*.07,-.5,0,.028);mk(e,.08,.17,.12,c.o.skin,(i?-1:1)*.19,-.4,0,.03).rotation.z=(i?1:-1)*-.6};
const per=(o,cap=1)=>{const c=makeChar({...FIT,sleeve:'#8a4fff',hat:'#ffd21f',...o});for(const l of c.legs){mk(l,.455,.05,.585,'#c9283a',0,-.7,.05,.02);for(const z of[-.16,-.03,.1,.23])mk(l,.36,.02,.06,'#ffffff',0,-.722,z+.03,.008);mk(l,.475,.045,.605,'#ffffff',0,-.655,.05,.02)};for(const A of c.arms)mk(A.e,.3,.07,.36,'#ffffff',0,-.24,0,.03);if(cap)c.cap=S.capOn(c.head);for(const i of[0,1])fingers(c,i);c.ptr=mk(c.arms[1].e,.075,.26,.11,c.o.skin,-.03,-.6,.02,.03);c.ptr.visible=false;c.pr=mk(c.arms[0].e,.08,.27,.12,c.o.skin,.105,-.6,.02,.03);c.pr.visible=false;return c};
const ME={skin:'#e9a877',hc:'#6b3420',brow:'#4a2214'},BRO={...ME,fr:1};
const He=per({...ME,hair:'short'}),H2=per({...ME,hair:'short'}),Hn=per({...ME,hair:'messy'},0);
const Br=[...Array(15)].map(()=>per({...BRO,hair:'short'})),Bn=per({...BRO,hair:'messy'},0);
const Big=per({skin:'#8a5636',hair:'short',hc:'#1c1212',brow:'#1c1212'}),K1=per({skin:'#f6caa4',hair:'tails',hc:'#ff8a3a',brow:'#b8541c',tie:'#36c9c0'}),K3=per({skin:'#f3bd92',hair:'short',hc:'#e8b850',brow:'#a8781c'});
Big.gl=Gp(Big.head,0,.42,.44);for(const s of[-1,1]){mk(Big.gl,.36,.25,.07,'#14121c',s*.21,0,0,.05);const q=mk(Big.gl,.12,.04,.02,'#8fd8ff',s*.21-.06,.06,.035,.01);q.rotation.z=.5;mk(Big.gl,.05,.05,.5,'#14121c',s*.44,.03,-.24,.02)}mk(Big.gl,.12,.06,.06,'#14121c',0,.04,0,.02);
const ALL=[He,H2,Hn,Bn,Big,K1,K3,...Br];ALL.forEach(c=>sc.add(c.root));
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
const chc=q=>chM.forEach((m,i)=>m.color.set(q[i%q.length]));chc(['#ffd21f','#ffffff','#ff5f9a','#5fd8ff']);duM.forEach(m=>m.color.set('#ffffff'));
let FLS=0,SPL=null;const CY={};
const talk=(t,a='open',b='o')=>t%.24<.14?a:b;
const dec=(x,w=50,d=8)=>x>0?Math.sin(x*w)*Math.exp(-x*d):0;
const tr=(t,a=1)=>Math.sin(t*61)*.012*a;
const HS=.95,LS=.66,PY=S.PY,SX=S.SX,SZ=S.CZ+.5,dang=(c,a=-.8)=>{c.legs.forEach((l,i)=>l.rotation.x=a+(i?.08:-.05));return c};
const P=(c,p)=>{c.pose(p);c.ptr.visible=!!p.pt;c.pr.visible=!!p.nz;return c};
const he=p=>P(He,{s:HS,...p}),hn=p=>P(Hn,{s:HS,...p}),br=(i,p)=>P(Br[i],{s:LS,...p}),bn=p=>P(Bn,{s:LS,...p});
const Se=(t,o={})=>{light(o.l||'noon',o.x||0,o.y??1,o.z||0);park.visible=true;put(couch,0,PY,S.CZ);sun.shadow.camera.far=90};
/* apparition d'un petit frère : jaillit, puis se tasse ; k de 0 à 1 */
const pk=(l,d=.3)=>l<=0?0:Math.max(.02,bk(l/d));
const popFx=(x,y,z,l,s=1,k=0)=>{burst(V(x,y,z),l,{n:13,k0:k*13,w:2.0*s,up:3.6*s,s:1.05*s,z:.2,y0:-9});puff(V(x,y-.2,z),l,{r:1.1*s,s:.24*s,n:12,k0:k*12,d:.42})};
/* les trois du canapé : 'chill','laugh','look','gross','pat' ; places 0,1,3 */
const seat=(c,i,p)=>{P(c,{sit:1,x:SX[i],y:PY+.12,z:SZ,...p});dang(c)};
const cool=(t,m='chill',o={})=>{const q=Math.sin(t*11),L0=[-.5,.12,-.75],R0=[-.5,.12,-.75];Big.gl.position.set(0,.42,.44);Big.gl.rotation.x=0;
 const f={chill:[{e:'half',m:'smile'},{e:'half',m:'flat'},{e:'half',m:'smile'}],laugh:[LAUGH,{e:'open',m:'open'},LAUGH],look:[{e:'open',m:'o',by:.5},{e:'open',m:'flat'},{e:'open',m:'o',by:.5}],gross:[{e:'one',m:'wavy',br:.5},{e:'open',m:'wavy'},{e:'half',m:'flat'}],pat:[{e:'open',m:'smile'},{e:'open',m:'grin'},{e:'open',m:'smile'}]}[m];
 const a=m==='laugh';
 if(!o.no1)seat(K1,0,{s:.98,t,L:a?[-1.75,.0,-.3]:m==='gross'?[-1.2,.5,-1.5]:L0,R:a?[-.7,-.25,-1.5]:R0,hx:a?-.2+.1*q:0,hz:a?.08*q:.05,hy:.15,lean:a?.08*q:0,f:f[0],...o.k1});
 if(!o.nob)seat(Big,1,{s:1.12,t,L:m==='pat'?[-.75,.75,-.35+.35*Math.max(0,Math.sin(t*13))]:[-.15,1.35,-.35],R:[-.5,.12,-.75],hy:m==='pat'?.0:.1,hz:-.05,lean:a?-.06*q:-.06,f:f[1],...o.big});
 if(!o.no3)seat(K3,3,{s:1,t,L:a?[-.7,-.25,-1.5]:L0,R:a?[-1.75,.0,-.3]:R0,hx:a?-.2-.1*q:0,hz:a?-.08*q:-.05,hy:-.15,lean:a?-.08*q:0,f:f[2],...o.k3})};
const brd=(i,x,y,z,ry=0,rx=0,rz=0)=>{const b=boards[i];b.visible=true;b.position.set(x,y,z);b.rotation.set(rx,ry,rz);b.scale.setScalar(i?.85:1.1);return b};
const HIPS={L:[.25,.62,-.85,0,-1.35],R:[.25,.62,-.85,0,-1.35]},NOSE={R:[-1.38,.85,-1.62]},CAPA={R:[-2.62,.22,-.8]},BEG={L:[-1.0,.55,-1.05],R:[-1.0,.55,-1.05]},LAP=[-.5,.12,-.75],DOWN={L:[.0,.06,-.1],R:[.0,.06,-.1]},PNT={L:[-1.5,-.02,-.05],pt:1};
const COOLW=(t)=>cool(t,'laugh');
/* 1 : il saute de la rampe, le petit frère fait pareil derrière lui, et se dédouble en plein vol. La caméra décolle du sol avec eux en tournant */
const T1=.36;
shot(1,0,T0(2),(l,u,t)=>{const D=T0(2),q=l/D,x=lp(-.9,1.5,q),y=.7+3.0*q*(1-q)*1.3,v=ez(l/1.05),s=ez((l-.08)/.18),d=l-T1,f=ez((l-.8)/.35);
 C([lp(-3.4,2.3,v),lp(.3,3.6,v),lp(6.6,8.6,v)],[lp(-1.25,.3,v),lp(1.8,2.05,v)+.35*Math.sin(3.14*v),1.2],lp(40,40,v),lp(-.26,.09,v),1);Se(t,{z:0});COOLW(t);
 const surf={L:[-.5,1.35,-.2],R:[-.5,1.35,-.2]},w=Math.sin(l*26);
 he({t,x,y,z:1.1,ry:lp(.7,-.5,s),hy:-.4*s,lean:.18*(1-f)-.45*f,rz:-.1*f,hz:.05*w*f,L:mixA(surf.L,f>.4?[-1.6+w,1.2,-.2]:[-.6,1.2,-.3],s),R:mixA(surf.R,[-1.1,.45,-.05],s),f:{e:'wide',m:'shout',br:s>.5&&f<.5?-.9:.6,by:.2,gx:-.6*s}});
 brd(0,x+f*.7,y-.27+f*.35,1.1,.9,-.25-f*2,f*1.4);
 const bx=x-1.5,by=y+.1,sp=d>0?bk(d/.28):0,wd=d<0?1+.35*cl(1+d/.2)*Math.abs(Math.sin(l*40)):1;
 for(const k of[0,1]){if(k&&d<0)continue;const xx=bx+(k?.12:-.22)*sp,yy=by+(k?1.22:-.5)*sp,zz=1.7+(k?-.5:.3)*sp;br(k,{t,x:xx,y:yy,z:zz,s:.78*(d>0&&d<.16?.85+.3*Math.sin(d*20):1),ry:lp(.5,.3,s),hz:k?.12:-.1,lean:.12,L:k?[-2.75,-.55,-.2]:[-.5,1.3,-.2],R:s>.5&&d>.12?[-1.9,.45,-.05]:[-.5,1.3,-.2],f:{e:'happy',m:'open',by:.6}});if(d<0)Br[k].root.scale.x*=wd;brd(1+k,xx,yy-.2,zz,.9,-.2)}
 if(d>0)popFx(bx-.1,by+1,1.6,d,1.1)});
/* 2 : par terre, les deux font exactement comme lui */
shot(2,T0(2),T0(3),(l,u,t)=>{const v=eo(u),L=wt(2,'two')-T0(2)-.1,h=l<.4?0:l<L+.25?-.75*ez((l-.4)/.15):lp(-.75,.75,ez((l-L-.25)/.18)),k=.1*Math.max(0,1-l*4);C([lp(.7,.0,v),lp(2.1,1.9,v),lp(6.6,5.9,v)],[0,1.05,1.2],38,.05*(1-v),1.42);Se(t,{z:1});COOLW(t);
 const p={sit:1,L:[-.1,.75,-.15],R:[-.1,.75,-.15],lean:-.12,hop:k};he({t,...p,x:0,y:-.28,z:1.4,hy:h,f:{e:'wide',m:l<.35?'teeth':talk(l,'wavy','flat'),br:.6,by:.4,gx:h}});
 for(const i of[0,1])br(i,{t,...p,x:i?1.12:-1.12,y:-.19,z:1.65,hy:h*.6,f:{e:i&&l>L?'happy':'wide',m:'smile',br:.2,by:.5,gx:h}});brd(0,lp(.2,2.6,eo(l/1.3)),.0,3.0,1.3);if(l<.7)puff(V(0,.1,1.6),l,{r:1.6,s:.22,n:16})});
/* 3 : plan large, le canapé des grands */
shot(3,T0(3),T0(4),(l,u,t)=>{const v=ez(u);C([lp(4.6,3.0,v),lp(3.4,3.0,v),lp(10.5,9.2,v)],[lp(.4,.1,v),lp(1.9,2.2,v),-2.4],41,-.015,1);Se(t,{z:-2});COOLW(t);
 const p={L:[-.2,.35,-.3],R:[-.2,.35,-.3],ry:2.6,hy:.25};he({t,...p,x:-.3,z:1.4,hop:.02*Math.sin(t*20),f:{e:'wide',m:'teeth'}});br(0,{t,...p,x:-1.6,z:1.6});br(1,{t,...p,x:.95,z:1.7});brd(0,2.4,0,2.8,1.2)});
/* 4 : la place libre */
const N4=wt(4,'i')-T0(4)-.08;
shot(4,T0(4),T0(4)+N4,(l,u,t)=>{const v=ez(u);C([lp(1.6,.75,v),lp(4.1,3.75,v),lp(2.4,.4,v)],[lp(.2,.45,v),2.75,S.CZ],37,.01,1.3);Se(t,{y:3,z:-6});cool(t,'pat',{big:{hy:.45}});const q=(t*13/6.283)%1;if(l>.1)puff(V(SX[2],PY+.62,SZ+.2),q*.48,{r:.6,s:.1,n:10,d:.48})});
shot(4.5,T0(4)+N4,T0(5),(l,u,t)=>{const v=ez(u),j=.1*Math.abs(Math.sin(l*12));C([lp(.5,.2,v),lp(2.2,1.9,v),lp(6.6,5.5,v)],[0,1.4,1.5],38,.02,1.32);Se(t,{z:1});cool(t,'chill');he({t,...BEG,x:0,z:1.5,hop:j,hx:-.12,f:{e:'wide',m:'grin',br:.8,by:.5,gy:-.4}});for(const i of[0,1])br(i,{t,...BEG,x:i?1.1:-1.1,z:1.75,hop:j,hx:-.12,f:{e:'wide',m:'grin',br:.8,by:.5,gy:-.4}})});
/* 5 : il fait le cool, puis ils sortent de derrière lui */
const F5=wt(5,'fixed')-T0(5);
shot(5,T0(5),T0(6),(l,u,t)=>{const M=T0(5.5)-T0(5),v=ez(u),o=bk((l-M+.12)/.35),a=ez((l-F5+.1)/.2),F=wt(5.5,'fixed')-T0(5),b=ez((l-F+.1)/.2),wg=l<M?.09*Math.sin(l*17):0,wb=.09*Math.sin(l*17);
 C([lp(-.9,-.1,v),lp(1.5,1.75,v),lp(4.9,6.4,ez((l-M+.3)/.5))],[0,1.45,1.3],38,-.03,1.38);Se(t,{z:1});cool(t,l>M?'laugh':'chill');
 he({t,x:0,z:1.6,ry:-.12,tz:.05,hy:l>M+.3?.3*Math.sin((l-M)*5):0,hz:.1+wg,L:HIPS.L,R:mixA(HIPS.R,[CAPA.R[0]+wg*2,CAPA.R[1],CAPA.R[2]],a),f:{e:l>M+.2?'wide':'half',m:l>M+.2?'flat':'smile',by:l>M+.2?.6:.3,gx:l>M+.2?Math.sin((l-M)*5):0}});
 if(l>M-.12)for(const i of[0,1])br(i,{t,x:(i?1:-1)*lp(.1,1.1,o),z:1.35,ry:-.12,hz:(i?-1:1)*.1+wb,tz:(i?.18:-.18)*(1-o),L:HIPS.L,R:mixA(HIPS.R,[CAPA.R[0]+wb*2,CAPA.R[1],CAPA.R[2]],b),f:{e:'half',m:'smile',by:.3}})});
/* 6 : quit it ! il les dispute, ils se dédoublent */
const Q6=wt(6,'it')-T0(6)-.02;
shot(6,T0(6),T0(6.5),(l,u,t)=>{const v=ez(u),d=l-Q6,s=ez((l-.2)/.15);C([lp(-.6,.2,v),lp(2.9,2.7,v),lp(7.2,6.4,v)],[.1,1.2,1.2],39,.03+.03*dec(d,40,6),1.32);Se(t,{z:1});cool(t,'look');
 he({t,x:-1.05,z:1.35,ry:1.0,lean:.22*s,hy:-.25,L:mixA(HIPS.L,[-1.45,.05,-.1],s),pt:s>.5,R:HIPS.R,f:{e:s>.4?'closed':'open',m:s>.4?'shout':'flat',br:-1,by:-.2}});
 const sp=d>0?bk(d/.28):0;for(let i=0;i<4;i++){if(i>1&&d<0)continue;const g=i%2,o=i>1?1:-1,x=.45+g*1.0+(d>0?o*.3*sp:0),z=1.7-g*.35+(d>0?-o*.75*sp:0);br(i,{t,x,z,y:0,hop:d>0?.5*Math.sin(Math.min(1,d/.4)*3.14):0,ry:-.7,lean:.22*s,L:mixA(HIPS.L,[-1.45,.05,-.1],s),pt:s>.5,R:HIPS.R,f:{e:d>0?'happy':'open',m:d>0?'open':'smile',br:-.5}})}
 popFx(.5,1,1.8,d,1,0);popFx(1.5,1,1.3,d,1,1)});
/* 6.5 : quatre */
shot(6.5,T0(6.5),T0(7),(l,u,t)=>{const v=ez(u);C([lp(.5,.0,v),lp(2.2,2.0,v),lp(8.0,7.2,v)],[0,1.25,1],38,-.02,1.2);Se(t,{z:1});cool(t,'laugh');const q=.08*Math.sin(l*9);he({t,...HIPS,x:0,z:.7,hz:q,f:{e:'half',m:'flat',br:-.6}});[-1.5,-.62,.62,1.5].forEach((x,i)=>br(i,{t,...HIPS,x,z:i%3?1.9:1.45,hz:q,hop:.25*Math.max(0,Math.sin(3.14*cl((l-i*.05)/.28))),f:{e:'half',m:'flat',br:-.6}}))});
/* 7 : le doigt dans le nez */
const K7=wt(7,'nose')-T0(7)-.1,E7=TM.lines.find(q=>q.shot===7).end-T0(7)+.42;
shot(7,T0(7),T0(7)+E7,(l,u,t)=>{const v=ez(u),a=ez((l-.12)/.22),b=ez((l-K7-.45)/.22),w=.05*Math.sin(l*24);C([lp(.35,.0,v),lp(1.7,1.75,v),lp(6.0,6.9,v)],[0,1.35,1.3],37,.02,1.4);Se(t,{z:1});cool(t,'look');
 he({t,nz:a>.3,x:0,z:1.7,...DOWN,R:mixA(DOWN.R,[NOSE.R[0]+w,NOSE.R[1],NOSE.R[2]],a),hy:.3*Math.sin(l*2.4),hx:-.08,f:{e:'open',m:'flat',gx:l<K7+.5?-.8:.9,by:.5}});
 [-1.35,-1.95,1.95,1.35].forEach((x,i)=>br(i,{t,nz:b>.3,x,z:i%3?.9:2.0,...DOWN,R:mixA(DOWN.R,[NOSE.R[0]+w,NOSE.R[1],NOSE.R[2]],b),hx:-.08,f:{e:b>.5?'happy':'open',m:'smile',by:.4}}))});
shot(7.5,T0(7)+E7,T0(8),(l,u,t)=>{const v=ez(u);C([lp(.7,.2,v),lp(3.4,3.3,v),lp(3.4,2.5,v)],[0,2.75,S.CZ],37,-.02,1.2);Se(t,{y:3,z:-6});cool(t,'gross',{k3:{nz:l>.25,R:mixA([-.5,.12,-.75],NOSE.R,ez((l-.15)/.3)),hy:-.3,f:{e:'half',m:'smile'}},big:{hy:.12*Math.sin(l*9),L:[-.5,.12,-.75]}})});
/* 8 : go home ! puis il y en a partout */
shot(8,T0(8),T0(8.5),(l,u,t)=>{const v=eo(l/.35);C([lp(.8,.3,v),lp(1.2,1.5,v),lp(5.4,3.9,v)],[0,lp(1.6,1.75,v),1.6],40,.08*(1-v)+.012*Math.sin(l*70),1.15);Se(t,{z:1});cool(t,'look');he({t,x:0,z:1.6,lean:.12,hx:-.22,L:[-.3,.75,-.3],R:[-.3,.75,-.3],hz:tr(t,2),f:{e:'closed',m:'shout',br:-1}});[-1.5,1.5].forEach((x,i)=>br(i,{t,x,z:.7,lean:.12,hx:-.22,L:[-.3,.75,-.3],R:[-.3,.75,-.3],f:{e:'closed',m:'shout',br:-1}}))});
const FL=[[-1.2,2.6],[1.2,2.6],[-2.5,1.5],[2.5,1.5],[-1.4,.2],[1.4,.2],[0,3.8],[-2.6,3.8],[2.6,3.8],[-3.6,.2],[3.6,.2],[-1.3,5.0],[1.3,5.0],[-3.9,2.7],[3.9,2.7]];
shot(8.5,T0(8.5),T0(9),(l,u,t)=>{const v=eo(u);C([lp(1.2,.2,v),lp(3.6,6.6,v),lp(7.5,12.2,v)],[0,lp(1.1,.8,v),lp(1.4,.9,v)],41,lp(.05,0,v),1);Se(t,{z:1});cool(t,'look',{k1:SHOCK2(),k3:SHOCK2()});const j=l>1?.35*Math.abs(Math.sin((l-1)*8)):0;he({t,x:0,z:1.4,L:[-2.35,-.35,-1.5],R:[-2.35,-.35,-1.5],hy:.5*Math.sin(l*7),hop:j,f:{e:'wide',m:'shout',br:.9,by:.7}});
 FL.forEach(([x,z],i)=>{const d=l-(i-2)*.055,s=i<2?1:pk(d,.26);if(s<=0)return;br(i,{t,x,z,s:LS*s,L:[-2.35,-.35,-1.5],R:[-2.35,-.35,-1.5],hop:j+(i<2?0:.5*Math.max(0,Math.sin(3.14*cl(d/.3)))),f:{e:'happy',m:'open',by:.6}});if(i>1&&d>0&&d<.4&&i%5===2)popFx(x,1,z,d,.9,(i/5|0)%3)})});
function SHOCK2(){return{f:SHOCK,L:[-1.9,-.35,-1.5],R:[-1.9,-.35,-1.5]}}
/* 9 : c'est ton frère ? */
shot(9,T0(9),T0(10),(l,u,t)=>{const v=ez(u),a=ez((l-.4)/.25);C([lp(.2,.3,v),lp(2.7,2.8,v),lp(1.6,.2,v)],[-.35,3.0,S.CZ],37,.03,1.2);Se(t,{y:3,z:-6});cool(t,'look',{big:{lean:.28,hx:-.12,hy:.15,L:mixA([-.5,.12,-.75],[-1.2,.05,-.1],a),pt:a>.5,R:[-.5,.12,-.9],f:{e:'open',m:talk(l,'open','flat')}}})});
/* 10 : jamais vu */
const N10=wt(10,'never')-T0(10);
shot(10,T0(10),T0(11),(l,u,t)=>{const v=ez(u),a=ez((l-N10+.1)/.25),s=ez((l-N10-.35)/.3),q=.14*Math.sin(l*15)*(l<1.65?1:0);C([lp(-.5,-.1,v),lp(2.1,1.9,v),lp(6.3,5.6,v)],[.15,1.4,1],37,-.03,1.2);Se(t,{z:0});cool(t,'look');
 he({t,x:-.6,z:2.0,ry:.1,hy:-.25+.1*q,hx:.05,L:DOWN.L,R:mixA(DOWN.R,[-1.35,.35+q,-1.0],a),f:{e:s>.5?'half':'open',m:l<1.6?talk(l,'grin','flat'):'wavy',gx:-.8,br:.6}});
 [[.95,1.7],[1.75,.5],[-1.9,.4],[.45,-.5],[-.9,-.6],[1.5,-1.0]].forEach(([x,z],i)=>br(i,{t,x,z,ry:i===2?.3:-.3,hy:x>-1?-.3:.3,hx:.22*s,L:DOWN.L,R:mixA([-2.5,.2+.2*Math.sin(l*12),-.2],DOWN.R,s),f:{e:s>.5?'open':'happy',m:s>.5?'sad':'open',br:s>.5?1:0,wet:s>.8?1:0,gy:.3*s}}))});
/* 11 : ils disparaissent, il n'en reste qu'un */
shot(11,T0(11),T0(12),(l,u,t)=>{const v=ez(u);C([lp(1.4,.35,v),lp(3.2,1.35,v),lp(8.6,4.3,v)],[lp(.1,0,v),lp(.9,1.0,v),1.4],39,.02*(1-v),1.15);Se(t,{z:1});cool(t,'chill');
 [[0,1.6],[-1.4,1.9],[1.4,1.9],[-.9,.3],[.9,.3],[-2.2,.7],[2.2,.7],[0,-.8]].forEach(([x,z],i)=>{const d=l-.12-i*.085,g=i?1-ez(d/.14):1;if(g<=.01){if(d<.6&&i%3===1)puff(V(x,.8,z),d-.12,{r:.7,s:.2,n:12,k0:12*((i/3)|0),d:.4});return}br(i,{t,x,z,s:LS*g,...DOWN,hx:.28*(i?1:ez(l)),f:{e:'open',m:'sad',br:1,gy:.5,wet:1,tear:i?0:cl((l-1.0)/.8)}})})});
/* 12 : il a la place */
const G12=wt(12,'got')-T0(12)-.15;
shot(12,T0(12),T0(13),(l,u,t)=>{const v=ez(u),j=cl((l-G12+.25)/.4),b=dec(l-G12-.15,28,6);C([lp(1.3,.3,v),lp(3.6,3.7,v),lp(1.6,3.4,v)],[.1,2.7,S.CZ],lp(37,38,v),.02,1.2);Se(t,{y:3,z:-6});cool(t,l>G12?'laugh':'pat',{big:{hop:.08*b,...(l>G12-.3?{L:LAP}:{})},k1:{hop:-.06*b},k3:{hop:.06*b}});
 if(j<1)he({t,x:SX[2],y:PY+lp(.5,.12,j)+1.6*j*(1-j)*2,z:lp(SZ+2.2,SZ,j),L:[-2.7,-.4,-.1],R:[-2.7,-.4,-.1],ry:3.14*(1-j),f:LAUGH});else he({t,sit:1,x:SX[2],y:PY+.12,z:SZ,hop:.1*b,L:[-2.7,-.35+.1*Math.sin(l*18),-.1],R:[-2.7,-.35+.1*Math.sin(l*18),-.1],f:LAUGH});if(j>=1)dang(He);if(l>G12+.15)puff(V(SX[2],PY+.5,SZ+.5),l-G12-.15,{r:1,s:.16})});
/* 13 : même casquette, même t-shirt, mêmes baskets */
const S1=wt(13,'same',1)-T0(13)-.06,S2=wt(13,'same',2)-T0(13)-.06;
shot(13,T0(13),T0(14),(l,u,t)=>{const i=l<S1?0:l<S2?1:2,a=[0,S1,S2][i],e=[S1,S2,T0(14)-T0(13)][i],q=(l-a)/(e-a),x=(i%2?-1:1)*lp(-.95,.95,ez(q)),y=[3.6,2.75,2.1][i],k=.06*Math.max(0,1-(l-a)*7);C([x*1.05,y+[.35,.3,.5][i],S.CZ+[8.6,8.2,8.2][i]],[x,y-k,S.CZ+.6],[27,27,27][i],(i%2?-.04:.04),1);Se(t,{y:3,z:-6});cool(t,'chill',{big:{L:[-.5,.12,-.75]}});he({t,sit:1,x:SX[2],y:PY+.12,z:SZ,L:[-.5,.12,-.75],R:[-.5,.12,-.75],hy:i===2?0:.4*Math.sin(l*4),hx:i===2?.35:0,f:{e:'open',m:i?'flat':'smile',gx:Math.sin(l*4),by:i*.3}});dang(He)});
/* 14 : à son tour */
const M14=wt(14,'me')-T0(14)+.1,L14=wt(14,'stop')-T0(14)-.2;
shot(14,T0(14),T0(15),(l,u,t)=>{const v=ez(l/M14),d=l-M14,o=ez((l-L14)/.25),sp=d>0?bk(d/.3):0;C([lp(.6,.75,v),lp(3.3,3.35,v),lp(.6,-1.2,v)+1.7*ez(d/.35)],[lp(.1,.05,v)+.45*ez(d/.35),3.05,S.CZ],37,.02+.03*dec(d,40,6),1.2);Se(t,{y:3,z:-6});
 cool(t,d>0?'look':'chill',{big:{hy:.75*ez((l-.35)/.25),lean:.03,L:mixA([-.5,.12,-.75],[-1.35,.35,-.2],o),pt:o>.5&&d<.3,R:[-.5,.12,-.75],f:{e:'half',m:d>0?'o':o>.3?talk(l,'open','flat'):'flat',br:-.5,by:.2}},k3:d>0?{x:SX[3]+.55*sp,rz:-.35*sp,y:PY+.12+.15*sp,L:[-2.4,.4,-.2],R:[-2.4,.4,-.2],f:SHOCK}:{hy:-.5}});
 Big.gl.position.y=.42-.17*o;Big.gl.position.z=.47;Big.gl.rotation.x=.2*o;
 const me={t,sit:1,y:PY+.12,z:SZ,L:mixA([-.5,.12,-.75],[-.4,-.1,-1.2],o),R:mixA([-.5,.12,-.75],[-.4,-.1,-1.2],o),hy:-.65*ez((l-.55)/.25)*(1-ez(d/.3)),f:{e:'wide',m:d>0?'o':'teeth',br:.7,by:.5,gx:d>0?0:-.7}};
 he({...me,x:SX[2]-(d>0?.08*sp:0)});dang(He);if(d>0)dang(P(H2,{...me,s:HS,x:SX[2]+.95*sp,y:PY+.12+.35*Math.sin(3.14*cl(d/.35)),z:SZ+.1}));popFx(SX[2]+.45,3.1,SZ+.7,d,1.15,0);if(d<.9)popFx(SX[2]+.45,3.4,SZ+.4,d-.05,1,1)});
/* 15 : oh */
shot(15,T0(15),T0(16),(l,u,t)=>{const v=ez(u),a=ez((l-.12)/.2),b=ez((l-.85)/.3);C([1.12,lp(3.35,3.3,v),lp(-1.6,-2.2,v)],[1.12,3.05,SZ],36,lp(-.03,.02,v),1.2);Se(t,{y:3,z:-6});cool(t,'look',{k3:{x:3.0,rz:-.3},big:{hy:.7,L:LAP}});const p={t,sit:1,y:PY+.12,z:SZ,L:[-.4,-.1,-1.2],R:[-.4,-.1,-1.2],s:HS};
 he({...p,x:.57,hy:.8*a*(1-b),hx:.2*b,f:{e:b>.5?'open':'wide',m:b>.5?'sad':'o',br:.5+.5*b,by:.6,gx:.7*(1-b)}});P(H2,{...p,x:1.67,hy:-.8*a*(1-b),hx:.2*b,f:{e:b>.5?'open':'wide',m:b>.5?'sad':'o',br:.5+.5*b,by:.6,gx:-.7*(1-b)}});dang(He);dang(H2)});
/* 16 : il rend la casquette et la place */
const V16=wt(16,'gave')-T0(16);
shot(16,T0(16),T0(17),(l,u,t)=>{const v=ez(u),d=l-V16,q=cl((d-.05)/.45);C([lp(2.2,1.3,v),lp(3.5,3.4,v),lp(2.6,1.7,v)],[lp(.4,.3,v),2.75,SZ+.6],38,-.02,1.25);Se(t,{y:3,z:-5});cool(t,'look',{big:{hy:.5,L:q>.9?[-1.3,-.1,-.6]:[-.8,.12,-.7],f:{e:'open',m:'o'}},k3:{hy:-.5}});Big.gl.position.y=.25;
 const w=ez((d-.55)/.3),pz=SZ+1.1,A=d<0?[-2.4,-.4,-1.0]:mixA([-2.4,-.4,-1.0],[-1.3,.35,-.1],q);hn({t,x:.85,y:PY,z:pz,ry:lp(-.55,.25,w),R:w>.4?DOWN.R:A,L:DOWN.L,hx:.05,f:{e:'open',m:w>.4?'smile':'flat',br:.6}});capF.visible=true;const a=Hn.head.localToWorld(V(0,.88,0)),h=hold(Big,1);if(d<0){Hn.root.updateMatrixWorld(true);capF.position.copy(Hn.head.localToWorld(V(0,.95,0)));capF.rotation.set(0,-.55,0)}else{capF.position.set(lp(a.x,h.x,q),lp(a.y,h.y+.1,q)+1.0*q*(1-q)*2,lp(a.z,h.z+.15,q));capF.rotation.set(0,-.55+q*6.28,.2*q)}capF.scale.setScalar(HS);
 if(l<.3)P(H2,{t,sit:1,s:HS*(1-ez((l-.05)/.18)),x:1.67,y:PY+.12,z:SZ,f:SHOCK}),dang(H2);if(l>.1)popFx(1.67,3,SZ+.4,l-.12,.9)});
/* 17 : copie-moi tant que tu veux. il s'assoit à côté de lui sur le bac */
const BX=5.6,BY=.62+.1,BZ=2.6,C17=wt(17,'copy')-T0(17);
const onb=(c,x,p)=>dang(P(c,{sit:1,x:BX+x,y:BY-.36*(p.s||1)+.02,z:BZ+.62,...p}),-.75);
shot(17,T0(17),T0(18),(l,u,t)=>{const v=ez(u),a=ez(l/.45),k=l-C17,cp=ez((k-.55)/.2),q=cl((k-.55)/.7);C([BX+lp(1.5,.4,v),lp(2.0,1.8,v),BZ+lp(6.4,4.9,v)],[BX+.05,1.35,BZ],38,.02,1.2);Se(t,{x:BX,z:BZ});
 onb(Hn,lp(-1.4,-.55,a),{s:HS,t,hop:.35*Math.sin(3.14*a),ry:.1,hy:.6,hx:.12,L:k>1.0?[-.5,.85,-.5]:[-.4,.15,-.7],R:[-.4,.12,-.7],f:{e:k>.9?'happy':'open',m:k>0&&k<.95?talk(l,'open','smile'):'smile',br:.5,gx:.6}});
 const hy=lp(0,-.6,ez((l-.35)/.25)),bp={s:LS,t,ry:-.1,hy,hx:lp(.3,-.12,ez((l-.35)/.25)),L:[-.4,.12,-.7],R:cp>0?mixA([-.4,.12,-.7],[-2.8,.3,-.1],Math.sin(Math.min(1,q*1.1)*3.14)):[-.4,.12,-.7],f:{e:k>.6?'happy':'open',m:k>.6?'open':k>0?'o':'sad',br:k>.6?0:.8,wet:k<.6?1:0,gx:-.5}};
 if(k<.6)onb(Br[0],.6,bp);else{onb(Bn,.6,bp);capF.visible=true;capF.scale.setScalar(LS);capF.position.set(BX+.6+q*1.5,1.95+3.2*q-3.6*q*q,BZ+.4+q*.6);capF.rotation.set(q*5,0,-q*7)}});
/* 18 : envoie ça */
shot(18,T0(18),T0(19),(l,u,t)=>{const v=ez(u),q=bk(l/.25),b=bk((l-.4)/.25);C([BX+lp(-.5,-.1,v),lp(1.9,1.75,v),BZ+lp(5.6,4.9,v)],[BX+.05,1.4,BZ],37,-.02,1.15);Se(t,{x:BX,z:BZ});
 onb(Hn,-.55,{s:HS,t,hy:.05,hz:-.08,L:mixA([-.4,.15,-.7],[-1.35,.0,-.15],q),pt:q>.5,R:[-.4,.12,-.7],f:{e:'open',m:talk(l,'open','smile'),by:.4,bl:.5}});onb(Bn,.6,{s:LS,t,hy:-.05,hz:-.08,L:mixA([-.4,.15,-.7],[-1.35,.0,-.15],b),pt:b>.5,R:[-.4,.12,-.7],f:{e:'happy',m:'open',by:.4,bl:.6}})});
/* 19 : la démarche rigolote, puis il fait pareil */
const S19=wt(19,'so')-T0(19)-.15,silly=(t,f)=>{const a=t*7.5,q=Math.sin(a);return{walk:a,wa:1.7,hop:.16*Math.abs(q),lean:-.22,tz:.2*q,hz:-.28*q,hx:-.1,L:[.25,.75+.55*Math.sin(a*2),-.85,0,-1.35],R:[.25,.75+.55*Math.sin(a*2),-.85,0,-1.35],f}};
shot(19,T0(19),T0(20),(l,u,t)=>{const x=lp(-3.0,2.1,u),k=ez((l-S19)/.35);C([x+lp(.4,-.75,k)+.8,lp(1.5,1.9,k),lp(6.6,8.2,k)],[x+lp(.1,-1.0,k),lp(1.0,1.25,k),1.6],39,.03*Math.sin(l*3),1);Se(t,{x,z:1});cool(t,'laugh');bn({t,...silly(l,{e:'happy',m:'open',by:.5}),x:x+.35,z:1.6,ry:.95});const hx=x-lp(4.6,1.75,k);hn({t,...silly(l,{e:'happy',m:'open',by:.5}),x:hx,z:1.6,ry:.95});if(l*7.5%3.14<.5)puff(V(x+.2,.05,1.7),(l*7.5%3.14)/7.5,{r:.5,s:.09,n:8,d:.3})});
/* 20 : il se retourne. stop... coupé net */
const TR=wt(20,'around')-T0(20)-.35,ST0=wt(20,'stop')-T0(20)-.05;
shot(20,T0(20),T0(20)+ST0,(l,u,t)=>{const v=ez(u),a=ez((l-TR)/.28),z=l<TR+.1;C([lp(.3,.2,v),lp(1.9,1.75,v),lp(7.0,5.9,v)],[.05,1.25,1.6],38,.02,1.35);Se(t,{z:1});cool(t,'look');const s0=silly(.63+l*.25*(1-a));hn({t,...s0,walk:.9,x:-.75,z:1.6,ry:.8,hy:a*.1,hop:0,f:{e:a>.5?'wide':'happy',m:a>.5?'grin':'open',by:.6,gx:.7*a}});
 bn({t,x:1.1,z:1.65,ry:lp(.95,-.75,a),hop:.14*Math.sin(3.14*a),hx:-.15*a,L:a>.3?HIPS.L:[-1.5,.7,-1.4],R:a>.3?HIPS.R:[-1.5,.7,-1.4],f:{e:'open',m:a>.5?'flat':'smile',br:-.8*a,gx:-.5*a}})});
shot(21,T0(20)+ST0,TM.dur+1,(l,u,t)=>{const D=TM.dur-T0(20)-ST0,q=cl(l/D),i=q<.42,k=i?q/.42:(q-.42)/.58;Se(t,{z:1});cool(t,'look');const w=Math.sin(l*48)*.09*k*k;
 if(i){C([lp(-.55,-.35,k),lp(1.75,1.55,k),lp(5.0,4.1,k)],[.85,1.2,1.65],36,-.03,1.25);bn({t,x:1.05,z:1.65,ry:-.45,lean:.16,hx:-.2,hy:-.05,L:[-1.55,-.1,-.05],R:HIPS.R,pt:1,f:{e:'open',m:k>.15?'shout':'o',br:-1,gx:-.3}});hn({t,...silly(.63),walk:.9,hop:0,x:-1.15,z:1.4,ry:.8,f:{e:'wide',m:'o',by:.6,gx:.7}})}
 else{C([lp(.75,.45,k),lp(1.9,1.85,k),lp(5.6,4.1,k*k)],[lp(-.6,-.7,k),1.65,1.6],37,lp(.0,.07,k),1.25);hn({t,...silly(.63),walk:.9,hop:0,x:-.75,z:1.6,ry:.45,hz:-.15+w,hy:.1,f:{e:'wide',m:'teeth',br:.9,by:.8,gx:.6}});Hn.root.scale.x*=1+.32*k*k+w*1.6;Hn.root.position.x+=w*.5;bn({t,x:1.0,z:1.9,ry:-1.1,L:[-1.55,-.05,-.05],R:HIPS.R,pt:1,lean:.16,hx:-.15,f:{e:'open',m:'shout',br:-1}})}});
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
