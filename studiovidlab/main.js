import * as T from 'three';import * as L from './lib.js';import * as S from './farm.js';import * as SC from './school.js';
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
 gold:{bg:grad('#5f9fe0','#ffc89a','#ffe3b0'),fog:'#ffd8ac',sun:'#ffd9a6',si:2.8,sp:[-6,17,11],hs:'#fff0e4',hg:'#b99a8e',hi:1.55,a:.5,l:.4,f:.9,ex:1},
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
const farm=add(S.makeFarm()),camp=add(S.makeCampus()),car=add(S.makeCar()),boxes=add(S.makeBoxes()),hen=add(S.makeHen()),bus=add(SC.makeBus());
/* actors */
const fingers=(c,i)=>{const e=c.arms[i].e;for(let k=0;k<4;k++)mk(e,.062,.14,.13,c.o.skin,-.105+k*.07,-.5,0,.028);mk(e,.08,.17,.12,c.o.skin,(i?-1:1)*.19,-.4,0,.03).rotation.z=(i?1:-1)*-.6};
const per=o=>{const c=makeChar(o);for(const l of c.legs)mk(l,.475,.05,.605,'#ffffff',0,-.7,.05,.02);for(const i of[0,1])fingers(c,i);c.ptr=mk(c.arms[1].e,.075,.26,.11,c.o.skin,-.03,-.6,.02,.03);c.pr=mk(c.arms[0].e,.08,.27,.12,c.o.skin,.105,-.6,.02,.03);c.ptr.visible=c.pr.visible=false;return c};
const tongue=c=>{const g=c.tg=Gp(c.head,0,.2,.38);const m=mk(g,.17,.07,1,'#ff6f8a',0,0,.5,.03);mk(g,.03,.075,.9,'#e0506e',0,.002,.46,.01);g.visible=false;return c};
const Bo=tongue(per({skin:'#f1bd90',hair:'messy',hc:'#33201c',brow:'#33201c',fr:1,shirt:'#ffd02f',stripe:'#ff5f4a',pants:'#2f8f86',shoe:'#4a5fd0'}));
const Si=tongue(per({skin:'#f1bd90',hair:'long',hc:'#33201c',brow:'#33201c',shirt:'#8a5fe0',stripe:'#c9b0ff',pants:'#3f5fae',shoe:'#ff8fb8'}));
const Gr=per({skin:'#eab08a',hair:'cap',hat:'#5f8f4a',hc:'#e9e9ef',brow:'#d8d8e0',glasses:1,shirt:'#3f9ad0',stripe:'#e8f4ff',pants:'#7a5a44',shoe:'#4a3428'});
for(const s of[-1,1]){mk(Gr.head,.24,.11,.1,'#f2f2f6',s*.11,.27,.43,.05).rotation.z=-s*.25;mk(Si.head,.1,.1,.06,'#ffd23c',s*.49,.16,.06,.03)}mk(Si.head,.99,.09,.5,'#ff8fb8',0,.86,.0,.04);
{const g=Si.pk=Gp(Si.tor);mk(g,.78,.78,.34,'#ff7a4a',0,.44,-.42,.1);mk(g,.5,.34,.1,'#ffb02f',0,.28,-.6,.05);mk(g,.2,.12,.08,'#c9502a',0,.88,-.42,.03);for(const s of[-1,1])mk(g,.12,.72,.05,'#c9502a',s*.3,.5,.262,.02)}
const ALL=[Bo,Si,Gr];ALL.forEach(c=>sc.add(c.root));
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
const chc=q=>chM.forEach((m,i)=>m.color.set(q[i%q.length]));duM.forEach(m=>m.color.set('#ffeec4'));
let FLS=0,SPL=null;const CY={};
const talk=(t,a='open',b='o')=>t%.24<.14?a:b;
const dec=(x,w=50,d=8)=>x>0?Math.sin(x*w)*Math.exp(-x*d):0;
const KS=.74,Q=Math.PI/2,HX=S.HX,HY=S.HY,HZ=S.HZ,dang=(c,a=-1.35)=>{c.legs.forEach((l,i)=>l.rotation.x=a+(i?.06:-.04));return c};
const P=(c,p)=>{c.pose(p);c.ptr.visible=!!p.pt;c.pr.visible=!!p.nz;c.legs.forEach(l=>l.children.forEach((m,i)=>m.visible=!i||!p.ns));if(c.tg){c.tg.visible=!!p.tg;c.tg.scale.set(1,1,Math.max(.01,p.tg||0));c.tg.rotation.set(p.tx||0,p.ty||0,0)}return c};
/* bo : le petit frère, si : la grande sœur (bag:1 = sac à dos), gp : papi */
const bo=p=>P(Bo,{s:KS,...p}),si=p=>{P(Si,{s:1,...p});Si.pk.visible=!!p.bag;return Si},gp=p=>P(Gr,{s:1.02,...p});
/* décor : M = longueur ajoutée, x = centre de la lumière, dr = distance roulée, cp = campus */
const Se=(t,o={})=>{light(o.l||'noon',o.x||0,1,o.z||0);const w=o.cp?camp:farm;w.visible=true;w.position.x=o.dr!=null?26-o.dr:0;if(!o.cp)farm.anim(t);car.visible=true;car.q.children[2].visible=true;car.position.set(0,0,0);car.set(o.M||0,{hop:o.hop||0,rz:o.rz||0,roll:(o.dr||0)/.5});car.door(o.door||0);if(!o.nb){boxes.visible=true;boxes.position.set(-2.42,1.36+(o.hop||0)*1.3,0);boxes.rotation.set(0,0,(o.rz||0)+.02*Math.sin((o.dr||0)*2));boxes.scale.setScalar(.95)}sun.shadow.camera.far=90};
const drv=(t,M=0,p={})=>dang(gp({t,sit:1,x:M+.6,y:.48+(p.hp||0),z:-.6,ry:Q,L:[-1.2,.05,-.25],R:[-1.2,.05,-.25],f:{e:'open',m:'flat'},...p}));
const nap=(t,M=0)=>drv(t,M,{hx:.3+.1*Math.sin(t*2.6),hz:.18,br:.04*Math.sin(t*2.6),L:[-.4,.1,-.9],R:[-.4,.1,-.9],f:{e:'closed',m:'o'}});
const sitB=(c,x,z,p)=>dang(c({sit:1,x,y:(c===bo?.6:.5)+(p.hp||0),z,ry:Q,...p}));
const run=(l,k=26)=>l*k,DOWN={L:[0,.08,-.15],R:[0,.08,-.15]},HI={L:[-2.75,-.55,-.1],R:[-2.75,-.55,-.1]};
const EWW={e:'wide',m:'wavy',br:.7,by:.6};
const dustRun=(x,l,z=2.2)=>{for(let k=0;k<4;k++)puff(V(x-.5-k*.3,.05,z),(l*1.6+k*.25)%1*.45,{r:.45,s:.12,n:8,k0:k*9,d:.45})};

/* 1 : ils plongent sur la poignée, la portière file, la caméra recule avec elle */
shot(1,0,T0(2),(l,u,t)=>{const E=.14,d=l-E,s=d>0?ez(d/.85):0,M=26*s,k=ez((l-.12)/.85),f=cl((l-.1)/.5),q=f*f,dn=l>.6;
 C([lp(.35,7.6,k),lp(1.35,2.7,k),lp(6.3,5.4,k)],[lp(-.45,1.6,k)+.6*Math.sin(3.14*cl(l/.6)),lp(1.5,1.05,k),lp(1.5,1.4,k)],lp(40,38,u),lp(-.1,.03,ez(l/.8))+.025*dec(l-.6,42,6),1);Se(t,{M,x:1,hop:.12*Math.max(0,dec(d,24,5))});drv(t,M,{hy:-.3});
 const y=lp(.75,0,q)+.12*Math.sin(cl(l/.3)*3.1),kick=dn?0:.55*Math.sin(l*36);
 bo({t,x:lp(-1.55,.15,eo(l/.7)),y:dn?.26:y+.1,z:2.55,ry:Q-.12,rx:lp(1.02,1.5,q),L:[-2.75,-.12,-.05],R:[dn?-2.75:-2.15+(d>0?.35*Math.sin(l*44):0),-.05,-.05],hx:dn?-1.2:-.85,hy:-.3,f:{e:dn?'closed':'wide',m:dn?'teeth':'shout',br:dn?.6:-.6,by:.6}});
 si({t,bag:1,x:lp(-2.6,-1.35,eo(l/.7)),y:dn?.3:y+.35*(1-q)+.1,z:1.95,ry:Q-.12,rx:lp(1.02,1.5,q),L:[-2.75,-.12,-.05],R:[dn?-2.75:-2.3-(d>0?.35*Math.sin(l*44):0),-.12,-.05],hx:dn?-1.2:-.85,hy:-.3,f:{e:dn?'closed':'wide',m:dn?'teeth':'shout',br:dn?.6:-.6,by:.6}});
 Bo.legs[0].rotation.x=kick;Bo.legs[1].rotation.x=-kick;Si.legs[0].rotation.x=-kick;Si.legs[1].rotation.x=kick;
 if(dn)puff(V(.8,.05,2.7),l-.6,{r:1.8,s:.22,n:20,d:.6});if(d>0)puff(V(2+M*.3,.1,1.9),d,{r:2.0,s:.18,n:16,k0:20,d:.5})});
/* 2 : elle gagne toujours */
const side=(cx,h,z,ty=1.35)=>[[cx,h,z],[cx,ty,1]];
shot(2,T0(2),T0(2.5),(l,u,t)=>{const x=3+l*5.2,v=ez(u),g=ez((l-.35)/.18);C([x+lp(2.4,1.6,v),1.9,lp(8.6,7.4,v)],[x-.1,1.75,0],39,.02,1.12);Se(t,{M:26,x});
 si({t,bag:1,x:x+.75,z:2.1,ry:Q-.3,walk:run(l),wa:1.3,lean:.12,hx:-.1,L:[-1.0+.6*Math.sin(l*26),.1,-1.1],R:mixA([.6,.1,-.4],[1.35,-.12,0],g),hy:-.35*g,f:{e:'happy',m:'grin',by:.5}});
 bo({t,x:x-.62-.1*(1-g),z:2.35,ry:Q-.35,walk:run(l,34),wa:1.3,lean:lp(.3,-.05,g),hx:-.35*g,L:[-1.7,.2+.4*Math.sin(l*30),-.2],R:[-1.5,.3-.4*Math.sin(l*30),-.2],f:{e:g>.5?'closed':'open',m:g>.5?'teeth':'shout',br:-.7}});dustRun(x,l)});
/* 2.5 : je l'ai vue le premier */
shot(2.5,T0(2.5),T0(2.7),(l,u,t)=>{const x=12+l*5.2,v=ez(u);C([x+lp(4.6,5.2,v),lp(1.6,1.8,v),lp(6.6,6.0,v)],[x-.05,1.4,1.5],39,-.04,1.15);Se(t,{M:lp(26,34,eo(u)),x});
 bo({t,x:x+.75,z:2.75,ry:Q-.35,walk:run(l,32),wa:1.4,lean:.15,hy:-.35,L:[-2.4,-.4+.3*Math.sin(l*22),-.2],R:[-1.3,.5+.3*Math.sin(l*22),-.3],f:{e:'wide',m:'shout',br:-.6,by:.5}});
 si({t,bag:1,x:x-1.05,z:2.0,ry:Q-.3,walk:run(l),wa:1.4,lean:.28,L:[-1.0+.6*Math.sin(l*26),.1,-1.1],R:[-1.0-.6*Math.sin(l*26),.1,-1.1],f:{e:'open',m:'teeth',br:-.8}});dustRun(x,l,2.4)});
/* 2.7 : je suis née la première, bras tendu sur le front */
shot(2.7,T0(2.7),T0(3),(l,u,t)=>{const v=ez(u),x=25,w=l*24;C([x+lp(-.8,-.3,v),lp(1.7,1.6,v),lp(7.8,6.9,v)],[x-.0,1.45,1.8],38,.03,1.15);Se(t,{M:lp(34,38,ez(u)),x});
 si({t,bag:1,x:x+.72,z:2,ry:-Q+.5,L:[-.2,.7,-1.9],R:[-1.42,.28,0],hx:.05,hz:.08,f:{e:'half',m:l<1.5?talk(l,'open','smile'):'grin',by:.5}});
 bo({t,x:x-.72,z:2.25,ry:Q-.75,hy:.15,lean:.3,hx:-.25,walk:l*30,wa:1.3,L:[-1.6+1.1*Math.sin(w),.3,-.1],R:[-1.6-1.1*Math.sin(w),.3,-.1],f:{e:'closed',m:'shout',br:-.9}});puff(V(x-.9,.05,2.3),(l*2.2)%1*.45,{r:.5,s:.13,n:9,d:.45})});
/* 3 : accroché au sac à dos */
shot(3,T0(3),T0(4),(l,u,t)=>{const x=31+l*3.8,v=ez(u),y=.04*Math.abs(Math.sin(l*26));C([x+lp(3.2,2.2,v),lp(1.1,1.5,v),lp(7.6,7.0,v)],[x+.1,1.3,1.8],39,lp(-.05,.02,v),1.15);Se(t,{M:lp(38,44,u),x});
 si({t,bag:1,x:x+.8,z:2,ry:Q-.35,walk:run(l,20),wa:1.2,lean:.5,hx:-.4,L:[-1.3+.7*Math.sin(l*20),.1,-.9],R:[-1.3-.7*Math.sin(l*20),.1,-.9],f:{e:'closed',m:'teeth',br:-1}});
 bo({t,x:x-.52,y:.0,z:2.3,ry:Q-.3,rx:-.45,hop:y,hx:.3,L:[-1.3,-.1,0],R:[-1.3,-.1,0],hz:.1*Math.sin(l*24),f:{e:'wide',m:'shout',br:.4,by:.5}});Bo.legs.forEach(q=>q.rotation.x=-.35);for(let k=0;k<3;k++)puff(V(x-.7-k*.25,.05,2.5),(l*2+k*.33)%1*.4,{r:.6,s:.16,n:12,k0:k*13,d:.4})});
/* 4 : elle lèche la poignée */
const M4=44,H4=M4+HX,crouch=(c,s)=>c.legs.forEach((l,i)=>l.rotation.x=i?-1.1:.9);
const lk=(t,p={})=>{si({t,bag:1,x:H4+1.2,z:1.95,ry:-Q+.45,hop:-.5,lean:.3,hx:-.12,L:[-.4,.5,-.8],R:[-.5,.3,-.9],...p});crouch(Si)};
shot(4,T0(4),T0(4.5),(l,u,t)=>{const v=ez(u),A=.45,k=l>A?1:0,s=k?Math.sin((l-A)*11):0,q=ez((l-.2)/.25);C([H4+lp(-.5,-.15,v),lp(1.75,1.6,v),lp(6.8,5.9,v)],[H4+.15,1.4,1.4],36,-.03,1.1);Se(t,{M:M4,x:H4});drv(t,M4,{hy:0});
 lk(t,{hy:.0+.1*s,hz:.12*s,tg:.55*q,tx:-.12,ty:-.75+.25*s,f:{e:'half',m:'o',by:.4,gx:-.6}});bo({t,x:H4-1.0,z:2.0,ry:.6,L:[-2.5,-1.0,-.9],R:[-2.5,-1.0,-.9],hx:.05,f:{e:'wide',m:l>A?'o':'flat',br:.8,by:.8,gx:.6}})});
/* 4.5 : lui aussi, et la portière repart avec les langues */
const Z5=wt(4.5,'too')-T0(4.5)+.45;
shot(4.5,T0(4.5),T0(5),(l,u,t)=>{const v=ez(u),d=l-Z5,s=Math.sin(l*12),M=M4+(d>0?.1*d+18*Math.pow(cl(d/.55),2.2):0),st=d>0?cl(d/.22):0,bk1=d>.22;C([H4+lp(.2,.0,v)+.02*dec(d,50,6),1.55,lp(6.5,6.8,ez(d/.4))],[H4,1.36,1.4],36,.03,1.1);Se(t,{M,x:H4});drv(t,M);
 const j=l>.75&&d<0;lk(t,{hy:0,hz:j?0:.1*s,tg:bk1?.0:.5+.6*st,tx:-.1,ty:-.75+.1*s*(j?0:1)+1.9*st,f:{e:d>0?'wide':j?'wide':'half',m:'o',br:.4,by:.6,gx:j?-.3:0}});
 bo({t,x:H4-.98,z:1.95,ry:Q-.45,lean:.12,hx:-.05,hop:-.12,L:[-.4,.4,-.8],R:[-.5,.3,-.9],hz:j?0:-.1*s,tg:bk1?.0:(.62+1.6*st)*ez(l/.2),tx:.05,ty:.75-.1*s*(j?0:1)-.35*st,f:{e:d>0||j?'wide':'closed',m:'o',br:.4,by:.6,gx:j?.3:0}});if(d>.05)puff(V(H4,.2,2.2),d-.05,{r:1.6,s:.2,n:18,d:.5})});
/* 5 : papi fait la sieste */
shot(5,T0(5),T0(6),(l,u,t)=>{const v=ez(u),M=66;C([M+lp(4.9,4.3,v),lp(2.4,2.2,v),lp(3.0,2.2,v)],[M+.5,1.95,-.45],37,-.03,1.1);Se(t,{M,x:M});nap(t,M);const h=V(0,1.0,0);Gr.head.localToWorld(h);hen.pose({x:h.x-.05,y:h.y+.02,z:h.z,ry:Q-.9,nod:Math.sin(l*9),hy:.5*Math.sin(l*3)});
 for(let i=0;i<3;i++){const q=(l*.6+i/3)%1;lab('Z',M+.9+.3*Math.sin(q*6),2.5+q*1.1,.1+q*.5,q<.85?.9:0,{sz:70+60*q,col:'#ffffff'})}});
/* 6 : il a fallu prendre le bus */
const busAt=(x,z)=>{put(bus,x,.02*Math.abs(Math.sin(x*2)),z,Math.PI)};
shot(6,T0(6),T0(7),(l,u,t)=>{const x=8+l*13,v=ez(u);C([x+lp(5,1.5,v),lp(3.4,3.9,v),lp(11.5,13.5,v)],[x+lp(.4,1.2,v),2.0,-1.5],40,.02,1);Se(t,{M:74,x});busAt(x,-3.5);const w=.12*Math.sin(l*22);
 bo({t,x:x-1.35-w,y:.78,z:-2.42,ry:.55,lean:.1,hz:.15*Math.sin(l*22),L:[-1.6,.2,-.1],R:[-.3,.4,-.4],f:{e:'closed',m:'teeth',br:-.8}});si({t,x:x-.05-w,y:.32,z:-2.55,ry:-.5,lean:.1,hz:.12*Math.sin(l*22+1),L:[-.3,.4,-.4],R:[-1.6,.2,-.1],f:{e:'closed',m:'teeth',br:-.8}});for(let k=0;k<3;k++)puff(V(x-4.2-k*.7,.2,-3.2),(l*1.4+k*.33)%1*.6,{r:.7,s:.22,n:12,k0:k*13,d:.6})});
/* 7 : enfin, la portière */
const M7=74,H7=M7+HX,F7=wt(7,'the')-T0(7);
const atDoor=(t,l,a,p={},q={})=>{bo({t,x:H7-.72,z:2.15,ry:Q-.55,lean:.35,hx:-.2,L:[-1.1,.05,-.2],R:[-1.15,-.35,-.1],...p});si({t,bag:1,x:H7+.95,z:2.15,ry:-Q+.5,lean:.3,hx:-.1,R:[-.95,.15,-.1],L:[-.2,.2,-.6],...q})};
shot(7,T0(7),T0(8),(l,u,t)=>{const v=ez(u),n=l<F7,br=Math.sin(l*13),w=.05*Math.sin(l*34)*(n?0:1);C([H7+lp(.7,.1,v),lp(2.0,1.6,v),lp(7.6,6.2,v)],[H7+.03,1.35,1.5],37,.02,1.12);Se(t,{M:M7,x:H7,hop:Math.abs(w)*.5});nap(t,M7);
 atDoor(t,l,0,{x:H7-.72-(n?lp(1.2,.38,ez(l/.6)):0)+w,walk:n?l*14:null,lean:n?.42+.06*br:.2,hx:n?.1:-.2,f:n?{e:'half',m:'open',br:.8}:{e:'closed',m:'teeth',br:-.9}},{x:H7+.95+(n?lp(1.2,.45,ez(l/.6)):0)+w,walk:n?l*14:null,lean:n?.42-.06*br:.2,hx:n?.1:-.1,f:n?{e:'half',m:'open',br:.8}:{e:'closed',m:'teeth',br:-.9}});if(n)sweatOn(Bo,t)});
/* 8 : elle lâche, la voiture redevient petite */
const G8=wt(8,'go')-T0(8);
shot(8,T0(8),T0(9),(l,u,t)=>{const v=ez(u),q=ez((l-.75)/.3),d=l-G8-.12,s=d>0?eo(d/.45):0,M=M7*(1-s),bx=M7*s;
 // la portière reste où elle est, l'arrière revient vers eux
 C([H7+lp(-.3,-1.0,v),lp(1.6,2.1,v),lp(6.2,9.4,ez((l-G8)/.5))],[H7+lp(.03,-.8,ez((l-G8)/.5)),lp(1.4,1.5,v),1.2],38,lp(-.02,.02,v)+.02*dec(d-.4,40,6),1.1);Se(t,{M,x:H7});car.position.x=bx;boxes.position.x+=bx;car.q.rotation.z=.03*dec(d-.38,22,4);nap(t,M7);
 atDoor(t,l,0,{lean:.2*(1-q),hx:-.25*q,hy:.1,f:{e:q>.5?'wide':'open',m:q>.5?'o':'teeth',br:q>.5?.5:-.6,by:.6*q,gx:.4}},{lean:lp(.2,.0,q),R:mixA([-.95,.15,-.1],[-.05,.15,-.3],q),f:{e:'open',m:q>.5?'smile':'flat',br:.5,gx:-.3,gy:.5}});if(d>0)for(let k=0;k<3;k++)puff(V(H7-3.5-k,.1,1.7),d-.25-k*.05,{r:1.2,s:.22,n:12,k0:k*13,d:.6})});
/* à partir d'ici la voiture est courte, en x=0 */
const pair=(t,p={},q={})=>{bo({t,x:HX-.62,z:2.35,ry:.7,...DOWN,...p});si({t,bag:1,x:HX+.55,z:2.3,ry:-.6,...DOWN,...q})};
shot(9,T0(9),T0(9.5),(l,u,t)=>{const v=ez(u),a=ez((l-.45)/.25),w=.12*Math.sin(l*16)*a;C([HX+lp(-.9,-.5,v),lp(1.55,1.65,v),lp(6.0,5.3,v)],[HX,1.55,2.1],36,.02,1.1);Se(t,{});nap(t);
 pair(t,{hx:-.25,hz:w*.6,f:{e:'wide',m:'flat',br:.4,by:.5,gx:.5,gy:-.3}},{ry:-.75,hx:.2,lean:.05,R:mixA([0,.1,-.2],[-1.32,.05+w,-.25],a),f:{e:'open',m:talk(l,'open','smile'),br:.5,gx:-.4,gy:.4}})});
shot(9.5,T0(9.5),T0(10),(l,u,t)=>{const v=ez(u);C([HX+lp(-.9,-.75,v),1.5,lp(5.4,4.7,v)],[HX-.1,1.4,2.2],37,-.03,1.1);Se(t,{});nap(t);pair(t,{ry:.35,hz:.16*ez(l/.4),hx:-.08,L:[-1.15,.1,-1.9],f:{e:'half',m:'wavy',br:-.5,by:.2,gx:.7}},{x:HX+.95,z:1.9,ry:-.4,hy:.2,f:{e:'open',m:'smile',br:.7,gx:.4}})});
/* 10 : il se souvient où ils vont ; la caméra glisse vers les cartons */
shot(10,T0(10),T0(10.5),(l,u,t)=>{const v=ez((l-.2)/1.5);C([lp(1.2,-1.3,v),lp(1.7,2.2,v),lp(6.4,6.6,v)],[lp(.3,-1.5,v),lp(1.45,1.75,v),1],37,lp(-.02,.02,v),1.1);Se(t,{});nap(t);pair(t,{x:lp(.15,-.1,u),z:2.3,ry:lp(.2,-1.0,ez((l-.1)/.6)),hy:-.2,L:[-.1,.1,-.3],R:[-.1,.1,-.3],f:{e:'wide',m:'o',br:.7,by:.5,gx:-.6}},{x:1.55,z:2.1,ry:-.3,f:{e:'open',m:'flat',br:.8,gy:.6}})});
shot(10.5,T0(10.5),T0(11),(l,u,t)=>{const v=ez(u);C([lp(-1.9,-2.2,v),lp(2.35,2.1,v),lp(5.4,3.9,v)],[-2.35,lp(1.98,1.92,v),.3],36,.03,1.05);Se(t,{});nap(t);bo({t,x:-.95,z:2.0,ry:-1.05,hx:-.05,...DOWN,f:{e:'open',m:'sad',br:1,wet:l>.7?1:0,gx:-.4}})});
/* 11 : la place dont il a toujours rêvé */
const op=(t,k,o={})=>Se(t,{door:k,...o});
shot(11,T0(11),T0(12),(l,u,t)=>{const v=ez(u);C([lp(3.4,2.9,v),lp(2.0,1.95,v),lp(-1.4,-1.0,v)],[.55,lp(1.45,1.55,v),1.5],41,.02,1);op(t,1);bo({t,x:.35,z:2.35,ry:Math.PI-.35,hx:.15,L:[-.9,.3,-1.2],R:[-.9,.3,-1.2],f:{e:'open',m:'flat',br:.7,gy:.6,gx:0}});si({t,bag:1,x:-.9,z:3.0,ry:Math.PI-.7,...DOWN,hx:.05,f:{e:'open',m:'smile',br:.6}});
 for(let i=0;i<5;i++){const q=(l*.7+i/5)%1,m=chips[i];chM.forEach(m=>m.color.set('#fff3a8'));m.visible=true;m.position.set(.35+.2*i%1,1.1+q*1.0,.3+.18*i);m.rotation.set(l*3,i,.78);m.scale.setScalar(.5*Math.sin(q*3.14))}});
/* 12 : il ferme la portière */
const S12=wt(12,'shut')-T0(12)+.05;
shot(12,T0(12),T0(13),(l,u,t)=>{const v=ez(u),k=1-ez((l-S12+.18)/.2),d=l-S12-.02;C([HX+lp(.9,.4,v),lp(1.5,1.6,v),lp(6.4,5.4,v)],[HX-.65,1.35,1.6],38,.015*dec(d,45,8),1.1);op(t,k,{hop:.03*dec(d,40,8)});nap(t);const h=k>.3;
 bo({t,x:HX-.95,z:2.3,ry:h?.95:lp(.95,.15,ez((l-S12-.3)/.4)),L:h||l<S12+.3?[-1.25,.1-.5*k,-.1]:DOWN.L,R:DOWN.R,hx:h?0:.12,f:{e:'open',m:l>S12+.3?'smile':'flat',br:.8,wet:1,gx:h?.4:0}});if(d>0)puff(V(HX-.4,.9,1.7),d,{r:.7,s:.12,n:9,d:.4});si({t,bag:1,x:HX+1.55,z:2.1,ry:-.8,...DOWN,f:{e:d>0?'wide':'open',m:d>0?'o':'smile',br:.4,by:.4,gx:-.5}})});
/* 13 : derrière, avec elle */
shot(13,T0(13),T0(14),(l,u,t)=>{const v=ez(u),q=ez((l-.05)/.55),j=Math.sin(q*3.14)*.7;C([lp(3.6,2.7,v),lp(2.7,2.4,v),lp(5.4,4.4,v)],[-1.0,1.6,0],38,.02,1.05);Se(t,{hop:.05*Math.max(0,dec(l-.6,26,6))});nap(t);
 sitB(si,-1.08,-.58,{t,ry:Q-.35,hy:-.35+.2*q,f:{e:q>.6?'happy':'wide',m:q>.6?'open':'o',br:.5,by:.5,wet:q>.6?1:0},R:[-.5,.1,-.7],L:[-.5,.1,-.7]});
 if(q<1)bo({t,x:-1.05,y:lp(.2,.6,q)+j,z:lp(2.4,.5,q),ry:lp(Math.PI-.2,Q-.3,q),L:[-1.4,.3,-.2],R:[-1.4,.3,-.2],f:{e:'open',m:'teeth'}});else sitB(bo,-1.05,.5,{t,ry:Q-.3,hp:.06*Math.max(0,dec(l-.6,22,6)),L:[-.4,.1,-.9],R:[-.4,.1,-.9],hy:.45*ez((l-1)/.3),hz:.12*ez((l-1)/.3),f:{e:'happy',m:'grin',by:.4}})});
/* 14 : la guerre de l'accoudoir */
const rd=(l,v=13)=>l*v;
const arm=(t,l,o={})=>{const w=Math.sin(l*15);sitB(si,-1.08,-.58,{t,ry:Q-.1,tz:-.1+.07*w,hz:.1*w,R:[-.55,.62+.16*w,-1.2],L:[-.3,.1,-.9],f:{e:'open',m:'grin',br:-.6,gx:-.6},...o.s});sitB(bo,-1.05,.5,{t,ry:Q+.1,tz:-.02+.09*w,hz:.1*w,L:[-.6,.6-.16*w,-1.2],R:[-.3,.1,-.9],f:{e:'open',m:'teeth',br:-.7,gx:.6},...o.b})};
const wind=(t,k=1)=>{hen.pose({x:3.3,y:1.42,z:.45,ry:Q-.7,nod:Math.sin(t*9)*k,hy:.4*Math.sin(t*2)})};
shot(14,T0(14),T0(15),(l,u,t)=>{const v=ez(u),A=wt(14,'armrest')-T0(14),M=.9*Math.max(0,bk((l-A)/.3))*(l>A?1:0),h=.03*Math.abs(Math.sin(l*21));C([lp(4.6,3.9,v)+M,lp(3.5,3.1,v),lp(3.9,3.0,v)],[-.35+M*.4,1.6,0],38,.02,1.05);Se(t,{M,dr:rd(l),hop:h});drv(t,M,{hp:h,hy:l>A?-.9:0,f:{e:l>A?'wide':'open',m:l>A?'o':'smile',by:.4}});arm(t,l)});
/* 15 : envoie ça */
shot(15,T0(15),T0(16),(l,u,t)=>{const v=ez(u),q=bk(l/.25),h=.03*Math.abs(Math.sin(l*21));C([lp(2.2,1.6,v),lp(2.2,2.05,v),lp(2.3,1.7,v)],[-1.0,1.8,0],38,-.02,1.15);Se(t,{dr:20+rd(l),hop:h});drv(t,0,{hp:h});car.q.children[2].visible=false;Gr.root.visible=false;
 sitB(si,-1.08,-.5,{t,ns:1,ry:Q-.45,hz:.08*Math.sin(l*8),R:[-1.0,.1,-1.6],L:[-.3,.1,-.9],f:{e:'happy',m:'open',by:.5}});sitB(bo,-1.0,.5,{t,ns:1,ry:Q-.6,hz:-.08*Math.sin(l*8),L:[-1.35,.05,-.1],pt:1,R:[-.3,.1,-.9],f:{e:l%1.3<.2?'wink':'open',m:talk(l,'open','smile'),by:.5}});dang(Si,-1.3);dang(Bo,-1.3)});
/* 16 : on la dépose */
shot(16,T0(16),T0(17),(l,u,t)=>{const v=ez(u),w=.35*Math.sin(l*13);C([lp(-.6,-.9,v),lp(3.1,3.5,v),lp(9.8,10.8,v)],[lp(-1.7,-1.5,v),lp(1.9,2.4,v),-3],41,.0,1);Se(t,{cp:1,nb:1});drv(t,0,{hy:1.1});put(boxes,-4.9,0,-5.0,.15,.95);
 si({t,bag:1,x:-3.1,z:-4.2,ry:.3,R:[-.2,.1,-.4],L:[-2.75,-.2+w,-.1],f:{e:'happy',m:'open',br:.4,wet:1}});sitB(bo,-1.05,.45,{t,ry:Q+1.75,L:[-2.7,-.2+w*.6,-.1],R:[-.4,.1,-.8],f:{e:'open',m:'smile',br:.8}})});
/* 17 : la place de devant est à lui */
const alone=(t,p={})=>sitB(bo,.62,.42,{t,ry:Q-.3,L:[-.4,-.05,-1.0],R:[-.4,-.12,-1.0],...p});
shot(17,T0(17),T0(17.5),(l,u,t)=>{const v=ez(u);C([lp(5.4,4.4,v),lp(2.9,2.5,v),lp(5.2,4.0,v)],[lp(.1,.3,v),1.55,.2],38,.02,1.05);Se(t,{cp:1,nb:1});drv(t,0,{hy:-.2,f:{e:'open',m:'flat',br:.6}});alone(t,{hx:.05,f:{e:'open',m:'flat',br:.8,gy:.2}})});
shot(17.5,T0(17.5),T0(18),(l,u,t)=>{const v=ez(u);C([lp(3.9,3.4,v),lp(1.98,1.9,v),lp(.35,.25,v)],[.4,1.72,.4],36,-.02,1);Se(t,{cp:1,nb:1});Gr.root.visible=false;alone(t,{ry:Q-.15,hx:.28*ez(l/.7),hy:-.1,f:{e:'open',m:'sad',br:1,wet:1,gy:.6,tear:cl((l-.5)/.8)}})});
/* 18 : quelqu'un attrape la poignée. La main seulement */
const HD=(()=>{const g=new T.Group(),k='#f1bd90';mk(g,.3,.13,.34,k,0,.02,.1,.05);for(let i=0;i<4;i++)mk(g,.065,.2,.1,k,-.115+i*.077,-.04,-.1,.03);mk(g,.08,.1,.24,k,-.2,.04,.0,.035);mk(g,.27,.26,1.5,k,0,.05,.95,.07);g.visible=false;sc.add(g);return g})();
const GR=wt(18,'grabbed')-T0(18),E18=TM.lines.find(q=>q.shot===18).end-T0(18);
const hand=(k,op=0)=>{HD.visible=true;const a=op*1.15,dx=HX-1.92,x=1.92+dx*Math.cos(a)+(HZ-1.23)*Math.sin(a),z=1.23-dx*Math.sin(a)+(HZ-1.23)*Math.cos(a);HD.position.set(x+.1*(1-k),HY+.05+.35*(1-k),z+.1+1.3*(1-k));HD.rotation.set(-.12,a*.6,0)};
shot(18,T0(18),T0(18)+E18,(l,u,t)=>{const d=l-GR;Se(t,{cp:1,nb:1,hop:.03*dec(d,40,8)});drv(t,0,{hy:0});
 if(l<GR-.35){const v=ez(l/GR);C([lp(3.6,3.5,v),1.95,lp(.2,.3,v)],[.4,1.72,.42],37,.02,1);Gr.root.visible=false;alone(t,{ry:Q-.2,hx:.15*(1-ez((l-.3)/.2)),hy:-.35*ez((l-.3)/.2),f:{e:l>.35?'wide':'open',m:l>.35?'o':'sad',br:.8,wet:1,gx:l>.35?-.6:0}})}
 else{const v=ez((l-GR+.35)/1.1);C([HX+lp(-1.3,-.95,v),lp(1.75,1.6,v),lp(4.0,3.5,v)],[HX-.05,1.4,1.1],36,-.03+.02*dec(d,45,8),1);alone(t,{ry:Q-1.0,hx:.1,f:{e:'wide',m:'o',br:.8,by:.6,gx:.2,gy:.5}});hand(ez((d+.3)/.3))}});
/* 19 : la portière s'entrouvre. Coupé */
const G0=T0(18)+E18;
shot(19,G0,TM.dur+1,(l,u,t)=>{const D=TM.dur-G0,k=cl(l/D),j=.03*Math.abs(Math.sin(l*38))*(k<.45?1:0),o=.32*Math.pow(cl((k-.42)/.58),1.6)+j;C([HX+lp(-.95,-.5,k),lp(1.65,1.85,k),lp(3.7,3.9,k)],[HX-.03,lp(1.4,1.42,k),1.0],36,lp(-.03,.03,k),1);Se(t,{cp:1,nb:1,door:o});drv(t);alone(t,{ry:Q-1.05,hx:.05-.1*k,lean:-.05*k,f:{e:'wide',m:k>.6?'open':'o',br:.7,by:.8,gx:.2,gy:lp(.5,-.4,k)}});hand(1,o)});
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
