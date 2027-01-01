duM.forEach((m,i)=>{m.color.set(i?'#f4e2e8':'#fffaf4');m.emissive.set('#ffffff');m.emissiveIntensity=.15});
let FLS=0,SPL=null;const CY={8.5:1745};
const talk=(t,a='open',b='o')=>t%.24<.14?a:b;
const dec=(x,w=50,d=8)=>x>0?Math.sin(x*w)*Math.exp(-x*d):0;
const PI=Math.PI,Q=PI/2,DOWN={L:[0,.08,-.15],R:[0,.08,-.15]},TH=S.TH;
const LP=(a,b,u)=>[0,1,2,3,4].map(i=>lp(a[i]||0,b[i]||0,u));
const P=(c,p)=>{c.pose({...DOWN,...p,f:(p.t||0)<1||p.nbk?p.f||{}:blink(p.t||0,p.f||{})});c.ptr.visible=c.pr.visible=false;c.kn.forEach(k=>{k.visible=!!p.kn;k.rotation.x=1.5+(p.kx||0)});c.legs.forEach((l,i)=>{l.visible=true;l.children[1].visible=l.children[2].visible=!p.kn;if(p.lg)l.rotation.x=p.lg[i];l.rotation.z=(p.sp||0)*(i?1:-1)});return c};
const WD2=[-2.7,-.8,-.1],UP=[-2.95,-.3,-.05],JOY={e:'happy',m:'open',by:.5},GLAD={e:'happy',m:'smile',by:.3},YELL={e:'wide',m:'yell',br:.6,by:.7},HIPS=[.35,.75,-1.5,0,-.5];
/* décor ; à appeler après C */
const Se=(t,x,y,z,o={})=>{SGN=o.sg??0;light('gym',x,y,z);if(o.f)fill.intensity=o.f;gym.visible=true;gym.ceil.visible=o.ce!==0};
const Wa=(t,x,y,z,o={})=>{SGN=o.sg??0;light('ward',x,y,z);if(o.f)fill.intensity=o.f;ward.visible=true;ward.anim(t);P(Wf,{t,x:-3.3,y:.05,z:-1.55,rx:-1.42,s:.95,f:{e:'closed',m:'smile'},nbk:1,hz:.15});Wf.legs.forEach(l=>l.visible=false)};
/* étiquette collée au torse (pend sous le menton) ou dressée derrière lui ; .ink effacé par défaut */
const tagOn=(g,c,w,o={})=>{c.root.updateMatrixWorld(true);g.visible=true;const s=c.root.scale.x,h=w*TH;g.ink.visible=!!o.ink;if(o.back){const r=c.root.rotation.y+(o.ry||0);g.position.set(c.root.position.x-Math.sin(r)*(o.d||.5)+(o.dx||0),(o.y||.04)+h/2,c.root.position.z-Math.cos(r)*(o.d||.5));g.rotation.order='YXZ';g.rotation.set(o.rx||0,r,o.rz||0)}else{g.position.copy(c.tor.localToWorld(V(0,.8-h/2/s,.3+(o.z||0))));c.tor.getWorldQuaternion(g.quaternion);g.rotateX(o.rx||0);g.rotateZ(o.rz||0)}g.scale.setScalar(w)};
const inH=(o,c,i,d=[0,0,0],r=[0,0,0],s=1)=>{const h=hold(c,i);o.visible=true;o.position.set(h.x+d[0],h.y+d[1],h.z+d[2]);o.rotation.set(...r);o.scale.setScalar(s);return o};
const pop=(a,b,x,d=.32)=>lp(a,b,x<=0?0:bk(x/d)+.12*dec(x-d*.8,26,6));
const FS=1.1,Fo=(t,p)=>P(Fr,{t,s:FS,...p});
/* sportifs du fond : mode 'work' ou 'gasp' */
const folk=(t,A,mode='work')=>[Pa,Pb,Pc].forEach((c,i)=>{if(!A[i])return;const[x,z,r]=A[i],w=Math.sin(t*5+i*2),k=mode==='work';P(c,{t,x,z,ry:r??-Math.sign(x)*.4,L:k?(i===1?[-2.9+.5*w,-.3,-.05]:[-.3,.15,-1.2-.9*w]):[-2.4,.3,-.6],R:k?(i===1?[-2.9-.5*w,-.3,-.05]:[-.3,.15,-1.2+.9*w]):[-2.4,.3,-.6],hop:k&&i===1?.12*Math.abs(Math.sin(t*6)):0,f:k?{e:'open',m:i===0?'teeth':'smile',br:-.3}:{e:'wide',m:'yell',by:.8}})});
/* bébé : au creux d'un bras (porteur c) */
const baby=(t,c,o={})=>{c.root.updateMatrixWorld(true);const v=c.tor.localToWorld(V(o.x??.05,o.y??.3,o.z??.56));swad.visible=true;swad.position.copy(v);swad.rotation.order='YXZ';swad.rotation.set(o.rx??-.25,c.root.rotation.y+(o.ry||0),o.rz??-.95);swad.scale.setScalar(o.s||.92);swad.open(o.e);swad.h.rotation.set(0,0,(o.hz||0)+.04*Math.sin(t*3))};
const ARM=[-.75,.02,-1.15,0,-.35],ARM2=[-.7,.02,-1.25,0,-.4];

/* 1 : l'étiquette jaillit du torse, il s'envole du tapis, tombe dans les ballons ; la caméra est projetée avec lui */
const HT=.1,FL=.5,LA=HT+FL;
shot(1,0,T0(2),(l,u,t)=>{const r=cl((l-HT)/FL),d=l-LA,e=ez(cl((l+.06)/.85)),hx=lp(.15,4.7,r),g=Math.max(0,l-.95);
 const fx=l<LA?hx:4.55,ft=lp(-.78,fx-.1,ez(l/.34)),fy=l<LA?1.55+1.1*Math.sin(r*PI*.86):lp(1.75,1.2,ez(d/.3));C([ft-lp(-.1,.9,e)+1.0*g,lp(2.0,2.5,e),lp(7.3,8.2,Math.sin(e*PI))-.5*g],[ft,lp(1.55,fy,ez(l/.25)),1.1],lp(39,38,e),lp(-.14,0,e)+.16*Math.sin(e*PI)+.04*dec(d,42,7),1);Se(t,lp(0,4,e),1.4,1,{f:1.1,sg:-1});
 tread.visible=true;tread.position.set(.15,0,1);tread.rotation.y=-Q;tread.roll(t*1.6);balls.position.set(5.0,0,.45);balls.set(d+.04);
 if(l<LA)P(He,{t,x:hx,z:lp(1,1.25,r),y:.32+1.55*Math.sin(r*PI*.86),ry:lp(-1.15,-.45,r),rx:lp(0,-.75,ez(r*1.6)),walk:r>0?null:l*22+1,lg:r>0?[-1.1+.4*Math.sin(l*30),-.7-.4*Math.sin(l*30)]:null,hy:lp(.75,.1,r),hx:lp(0,.3,r),L:r>0?[-2.5+.35*Math.sin(l*28),-.85,-.1]:[-.9,.2,-1.1],R:r>0?[-2.5-.35*Math.sin(l*28),-.85,-.1]:[.4,.2,-1.1],f:{...YELL,mh:1.1}});
 else{const q=ez(d/.22);P(He,{t,x:4.55-.15*q,z:1.65,y:lp(.55,-.16,q)+.16*Math.abs(dec(d-.1,16,6)),ry:-.35,rx:lp(-.7,-.16,q),sit:1,kn:1,lg:[-1.5-.3*Math.max(0,dec(d,18,4)),-1.5+.2*dec(d,18,4)],sp:.14,L:LP([-2.6,-.8,-.1],[-.55,.55,-.4],ez((d-.2)/.3)),R:LP([-2.6,-.8,-.1],[-.55,.55,-.4],ez((d-.2)/.3)),hz:.16*dec(d,14,3),f:{e:'wide',m:d<.45?'yell':talk(l,'teeth','wavy'),mh:.9,br:.8,by:.5,gx:-.5}})}
 Fo(t,{x:-2.05+(l>1?0:0),z:1,ry:lp(1.15,.9,e),lean:-.12*(1-e),L:LP([-1.9,.5,-.2],[-2.75,-.5,-.1],ez(l/.3)),R:LP([.5,.75,-.3],WD2,ez(l/.3)),f:JOY});
 // ressort : tendu jusqu'au héros, puis il oscille
 const X=l<HT?lp(-1.15,-.2,l/HT):l<HT+.14?lp(-.2,.95,(l-HT)/.14):-.55+1.5*Math.exp(-(l-HT-.14)*5)*Math.cos((l-HT-.14)*19);const a=Fr.tor.localToWorld(V(0,.5,.28)),b=V(X,1.62,1.12);coil.span(a,b.clone().add(V(-.28,0,-.12)),.17);tgF.visible=true;tgF.ink.visible=false;tgF.position.copy(b);tgF.rotation.set(0,.72,.06*Math.sin(l*40)*Math.exp(-l*3));tgF.scale.setScalar(1.45);
 if(l>HT-.03){burst(V(.1,1.6,1.3),l-HT,{n:16,w:2.2,up:2.4,s:1.3});stars(l-HT,.1,1.7,1.5)}if(d>0){puff(V(4.5,.1,1.6),d,{r:1.3,s:.24});burst(V(4.6,.8,1.5),d,{n:22,k0:16,w:2.6,up:3.2,s:1.4})}
 folk(t,[[-3.8,-3.3,.6],[2.2,-3.6,.1],[7.4,-2.2,-.7]],l>.35?'gasp':'work')});
/* éclat blanc de l'impact */
const stM2=new T.MeshBasicMaterial({color:'#fff6b0',toneMapped:false}),star=[...Array(9)].map(()=>{const m=new T.Mesh(new T.ConeGeometry(.07,.7,4),stM2);sc.add(m);return m});
function stars(l,x,y,z){const q=l/.2;if(q<0||q>1)return;star.forEach((m,i)=>{const a=i/9*6.28;m.visible=true;m.position.set(x+Math.cos(a)*(.4+q*.9),y+Math.sin(a)*(.4+q*.9),z);m.rotation.z=a-Q;m.scale.setScalar(1.2*(1-q)+.01)})}
/* 2 : « son meilleur ami » : tee-shirt BFF */
shot(2,T0(2),T0(3),(l,u,t)=>{const v=ez(u),k=ez((l-.25)/.35),q=Math.sin(l*8)*.04;C([lp(-.7,.35,v),lp(2.0,2.15,v),lp(9.2,8.5,v)],[lp(0,.1,v),lp(1.55,1.6,v),1.5],lp(39,37,v),lp(-.04,.02,v),1);Se(t,0,1.5,1.5,{f:1.15});
 Fo(t,{x:.35,z:1.35,ry:-.08,hz:.08*Math.sin(l*6),hop:.05*Math.abs(Math.sin(l*8)),R:[-.25,1.35,-.5],L:LP([-.3,.3,-.6],[-1.55,.35,-.55],k),f:{...JOY,e:k>.5?'happy':'open'}});tagOn(tgF,Fr,.84,{rz:-.05});
 P(He,{t,x:-1.0,z:1.55,ry:.12,hy:.25,tz:-.05+q,L:[-.1,.05,-.3],R:[-1.1,.1,-1.35],f:{e:'wide',m:l>1.3?'wavy':'teeth',br:1,by:.4,gx:.9,gy:.5}});if(l>.5)sweatOn(He,t);const h=hold(Fr,1);shirt.visible=true;shirt.position.set(h.x+.12,h.y+.02,h.z+.16);shirt.rotation.set(.05,-.2,.07*Math.sin(l*7));shirt.scale.setScalar(.72*k+.01);
 folk(t,[[-3.6,-3.2],[2.4,-3.4],null]);for(let i=0;i<4;i++){const o=balls.children[i];}});
/* 3 : hey, buddy / champ / legend ; l'étiquette grandit */
const B3=wt(3,'buddy')+.1,C3=wt(3.3,'champ')+.1,L3=wt(3.6,'legend')+.1;
const day=(n,l)=>{LAB=['DAY '+n,cl(l/.22)]};
shot(3,T0(3),T0(3.3),(l,u,t)=>{const v=ez(u),d=t-B3,k=ez(d/.16),w=pop(.84,1.62,d);day(2,l-.15);C([lp(1.0,-.5,v),lp(2.0,2.3,v),lp(9.6,8.9,v)],[0,1.5,1.4],lp(39,38,v),lp(.04,-.03,v)+.03*dec(d,40,7),1);Se(t,0,1.5,1.4,{f:1.15});
 const x=lp(1.9,1.0,ez(l/.6));Fo(t,{x,z:1.3,ry:-.45,walk:l<.6?l*13:null,L:[-2.7+.35*Math.sin(l*15),.1,-.3],R:l<.6?null:[-.15,.3,-.3],f:JOY});tagOn(tgF,Fr,w,{rz:.08*dec(d,24,5)});
 const s=ez(d/.25);P(He,{t,x:-1.0-.08*s,z:1.5,ry:.45,rx:0,tz:.14*s,lean:-.16*s,hy:.1,lg:[0,-.7*Math.max(0,dec(d,9,3))],R:LP([-.25,.15,-1.5-.5*Math.sin(l*7)],WD2,k),L:LP([-.9,.25,-1.6],WD2,k),f:k>.5?YELL:{e:'open',m:talk(l,'teeth','open'),br:.7,gx:.6}});
 if(d<0)inH(bell1,He,0,[0,-.02,.05],[0,.4,0]);else{const q=d;put(bell1,-1.5-1.1*q,Math.max(.25,1.3+2.6*q-5.5*q*q),1.7+.5*q,q*7);bell1.rotation.x=q*9}
 if(d>0){burst(V(.6,1.1,1.9),d,{n:16,w:2,up:2.2});stars(d,-.15,1.3,2.0)}folk(t,[[-3.9,-3.4],[3.0,-3.6],null],d>.1?'gasp':'work')});
shot(3.3,T0(3.3),T0(3.6),(l,u,t)=>{const v=ez(u),d=t-C3,w=pop(1.62,2.3,d),k=ez(d/.15),X=-4.6;day(90,l-.05);C([X+lp(-1.0,.5,v),lp(2.1,2.4,v),lp(9.9,9.4,v)],[X,1.5,1.3],lp(39,39,v),lp(-.04,.03,v)+.035*dec(d,40,7),1);Se(t,X,1.5,1.3,{f:1.15});
 Fo(t,{x:X-.95,z:1.2,ry:.35,L:[-2.7,-.75,-.1],R:[-2.7+.3*Math.sin(l*15),-.75,-.1],hop:.07*Math.abs(Math.sin(l*9)),f:JOY});tagOn(tgF,Fr,w,{z:.05,rz:-.07*dec(d,24,5)});
 put(bench,X+1.35,0,1.0,.25);const q=Math.max(0,d),f=cl(d/.5);P(He,{t,x:X+1.3+.2*ez(f),z:1.1+.3*f,y:-.02+.75*Math.sin(f*PI)*(f<1?1:0)-.35*ez((f-.6)/.4),ry:-.4,rx:d>0?-.5*Math.sin(f*PI):0,sit:1,kn:1,L:LP([-.9,.15,-1.5-.4*Math.sin(l*8)],WD2,k),R:LP([-2.6,.1,-.2],WD2,k),f:k>.5?YELL:{e:'open',m:talk(l,'teeth','open'),br:.8,gx:-.6}});
 if(d<0)inH(bell2,He,1,[0,0,.05],[0,.3,0]);else{put(bell2,X+1.9+1.2*q,Math.max(.25,1.6+2.8*q-5.5*q*q),1.7,q*6);bell2.rotation.z=q*8;burst(V(X+.5,1.1,1.8),d,{n:18,w:2.2,up:2.6});stars(d,X+.45,1.3,2)}folk(t,[null,[X+2.8,-3.0],[X-.6,-3.9]],d>.1?'gasp':'work')});
shot(3.6,T0(3.6),T0(4),(l,u,t)=>{const v=ez(u),d=t-L3,w=pop(2.3,5.0,d,.4),k=ez(d/.15);day(300,l-.05);C([lp(.8,-.6,v),lp(1.5,2.1,v),lp(9.8,11.6,v)],[0,lp(1.7,1.95,v),1],lp(40,41,v),lp(.03,-.03,v)+.05*dec(d,38,5),1);Se(t,0,1.6,1,{f:1.15});
 Fo(t,{x:.35,z:.6,ry:-.12,L:[-2.75,-.5,-.1],R:[-2.75+.4*Math.sin(l*15),-.4,-.1],hop:.14*Math.abs(Math.sin(l*8)),f:JOY});tagOn(tgF,Fr,w,d>0?{back:1,rz:.05*dec(d,20,4),rx:-.04,dx:.05}:{z:.05});
 P(He,{t,x:-1.35,z:2.1,ry:.35,y:.02,lean:.1+.25*k,lg:k>.5?[-.35,.15]:null,hy:.2,hx:-.1,L:LP([-2.6,.2,-.3],WD2,k),R:LP([-.3,.1,-.3],WD2,k),f:k>.5?{...YELL,mh:.9,gx:.6}:{e:'open',m:talk(l,'teeth','open'),br:.9,gx:.6}});
 if(d>0){for(const s of[-1,1]){burst(V(s*1.7,2.6,.9),d,{n:16,k0:s>0?16:0,w:2.2,up:2.2,s:1.4});puff(V(s*1.8,.1,1),d,{k0:s>0?14:0,r:1.2,s:.26})}stars(d,.35,2.7,1.4);balls.position.set(1.9,0,2.2);balls.scale.setScalar(.75);balls.set(d)}
 const f=Math.max(0,d);folk(t,[[-2.6-1.6*Math.min(f,1),-.4,-1.2],[2.8+1.2*Math.min(f,1),-.6,1.2],null],d>.05?'gasp':'work')});
/* 4 : la gourde */
shot(4,T0(4),T0(4.5),(l,u,t)=>{const v=ez(u),k=ez((l-.35)/.6);C([lp(-.9,-.1,v),lp(2.5,1.9,v),lp(8.6,7.7,v)],[lp(.1,0,v),lp(1.3,1.25,v),1.5],lp(39,37,v),lp(-.04,.02,v),1);Se(t,0,1.4,1.5,{f:1.15});
 Fo(t,{x:1.05,z:-1.9,ry:.5,L:[-2.9-.0,-.2,-.05],R:[-2.9,-.2,-.05],hop:.05*Math.sin(t*5),y:0,f:{e:'closed',m:'teeth',br:-.5}});tagOn(tgF,Fr,5.0,{back:1,ry:-.45,rx:-.03});const a=hold(Fr,0),b=hold(Fr,1);put(bell1,(a.x+b.x)/2,a.y+.3,a.z,.5,1.7);
 put(bench,.55,0,2.1,.06);put(bot,1.05,.7,2.15,PI,.82);P(He,{t,x:lp(-1.6,-.55,k),z:2.0,y:-.38+.05*Math.abs(Math.sin(l*9)),ry:.75,lean:.42,lg:[-.9,.5],hy:lp(-.9,.25,k)+.0,hx:-.3,L:LP([-.9,.2,-1.3],[-1.45,-.1,-.1],k),R:[-.9,.3,-1.5],f:{e:'wide',m:'wavy',br:-.4,gx:l<.7?-.8:.8}});folk(t,[null,[-2.9,-3.6],null])});
const M4=wt(4.5,'mine');
shot(4.5,T0(4.5),T0(5),(l,u,t)=>{const v=ez(u),d=t-M4,k=ez((d+.35)/.35);C([lp(.35,.1,v),lp(1.75,1.7,v),lp(7.4,6.9,v)],[.0,lp(1.5,1.42,v),1.6],lp(38,36,v),lp(.02,-.02,v),1);Se(t,0,1.4,1.6,{f:1.2});
 P(He,{t,x:-.72,z:1.35,y:-.1,ry:.2,hy:d>.45?-.1:.25,hx:d>.45?0:.12,L:[-1.1,-.12,-.75],R:[-.95,.05,-1.0],f:d>.45?{e:'half',m:'flat',br:0,by:.2}:{e:'open',m:'o',br:-.3,gx:.8,gy:.5}});
 put(bot,.68,.72+.1*Math.sin(k*PI),2.3,lp(PI*1.0,-.12,k),1.08);put(bench,.4,-.25,2.3,0,1.1);Fo(t,{x:1.5,z:-3.6,ry:.2,L:UP,R:UP,f:{e:'closed',m:'teeth'}});tagOn(tgF,Fr,5.0,{back:1,ry:-.2});folk(t,[[-2.6,-3.4],null,null])});
/* 5 : ma mère ; il dit « hi, Mom! » */
shot(5,T0(5),T0(5.5),(l,u,t)=>{const v=ez(u),X=4.4,k=ez((t-wt(5,'so')+.1)/.3);C([X+lp(1.0,-.3,v),lp(2.1,2.3,v),lp(10.2,9.4,v)],[X,1.5,1.4],lp(40,39,v),lp(.04,-.02,v),1);Se(t,X,1.5,1.4,{f:1.15});
 Fo(t,{x:X+1.25,z:.7,ry:-.5,L:[-2.7+.3*Math.sin(l*14),.1,-.3],R:[-.2,.3,-.3],f:JOY});tagOn(tgF,Fr,5.0,{back:1,ry:.4,dx:-.35,d:.6});
 P(Mo,{t,x:X-.15,z:1.75,s:.86,ry:.35,walk:l<.5?l*11:null,hy:.2,L:[-.9,.15,-1.3],R:[-.9,.15,-1.3],f:GLAD});P(He,{t,x:X-1.3,z:1.35,ry:.5,lean:.12*k,hy:.15,R:[-.25,.2,-1.2],L:LP([-.9,-.1,-.5],[-1.5,.0,-.15],k),f:{e:'wide',m:talk(l,'teeth','open'),br:-.4,by:.6,gx:.9}});He.ptr.visible=k>.5;folk(t,[null,null,[X+2.6,-4]])});
const H5=wt(5.5,'hi')-.05;
shot(5.5,T0(5.5),T0(6),(l,u,t)=>{const v=ez(u),d=t-H5,k=ez(d/.3),X=4.4,s=Math.sin(Math.max(0,d)*7)*Math.exp(-Math.max(0,d-.9)*2);C([X+lp(-.7,.3,v),lp(2.2,2.4,v),lp(10.8,10.0,v)],[X-.1,lp(1.6,1.75,v),1.2],lp(39,38,v),lp(-.04,.02,v)+.02*dec(d,36,6),1);Se(t,X,1.5,1.2,{f:1.15});
 Fo(t,{x:X+1.12,z:.75,ry:-.45+.12*s,lean:-.1*k,hx:-.1,L:LP([-2.2,.5,-.3],[-1.35,-.05,-.75],k),R:LP([-2.2,.5,-.3],[-1.35,-.05,-.75],k),hop:.1*Math.abs(s),f:{...JOY,m:talk(l,'open','smile')}});tagOn(tgF,Fr,pop(5.0,5.4,d),{back:1,ry:.3,dx:-.3,d:.6,rz:.03*s});
 P(Mo,{t,x:X+.08,z:1.5,y:.4*k+.06*Math.abs(s),s:.86,ry:lp(.5,.15,k),rz:.1*s,lg:[-.3+.5*s,-.3-.5*s],L:[-2.1,-1.1,-.1],R:[-2.1,-1.1,-.1],f:{e:k>.5?'wide':'open',m:k>.5?'yell':'smile',mh:.7,by:.7}});
 const q=ez((d-.5)/.3);P(He,{t,x:X-1.4,z:1.5,ry:.3,hx:.2*q,hy:lp(.5,-.1,q),R:LP([-.2,.1,-.4],[-1.5,.02,-1.72,0,-.62],q),L:[-.1,.1,-.2],f:q>.5?{e:'closed',m:'flat',br:.9}:{e:'wide',m:'o',br:.6,gx:.8}});if(d>0&&d<1.5)lab('HI, MOM!',X+.5,3.75,1.5,cl(d/.18),{col:'#ffffff',sz:118});folk(t,[null,null,[X+2.9,-4]])});
/* 6 : deux ans plus tard, la maternité */
const TW=5.0,FX=.75,FZ=-.6;
const fTag=(t,o={})=>tagOn(tgF,Fr,TW,{back:1,rx:-.03,d:.75,...o});
shot(6,T0(6),T0(6.5),(l,u,t)=>{const v=ez(u);day(730,l-.1);C([lp(-1.9,-.6,v),lp(2.9,2.5,v),lp(11.2,9.6,v)],[lp(-.4,.0,v),lp(1.9,1.8,v),0],lp(42,41,v),lp(-.04,.01,v),1);Wa(t,0,1.6,0,{f:1.15});
 const k=ez((l-.4)/.5);Fo(t,{x:FX,z:FZ,ry:-.25,hx:.15*(1-k),hop:.05*Math.abs(Math.sin(l*7)),L:ARM,R:LP(ARM2,[-2.6+.3*Math.sin(l*14),.15,-.3],k),f:{...JOY,wet:1}});fTag(t,{ry:.2});baby(t,Fr,{x:.1,y:.32});
 P(He,{t,x:lp(-2.3,-1.3,ez(l/.9)),z:1.6,ry:lp(1.3,.75,ez(l/.9)),walk:l<.9?l*10:null,hy:.1,L:l<.9?null:[-.3,.3,-.6],f:{e:'wide',m:'open',by:.8,gx:.6}})});
/* 6.5 : la première personne qu'il a appelée */
shot(6.5,T0(6.5),T0(7),(l,u,t)=>{const v=ez(u),k=ez((l-.1)/.3),q=ez((l-1.1)/.3);C([lp(.5,-.25,v),lp(2.2,2.1,v),lp(8.4,7.3,v)],[lp(0,-.05,v),lp(1.65,1.7,v),.2],lp(38,37,v),lp(.03,-.02,v),1);Wa(t,0,1.6,.2,{f:1.15});
 Fo(t,{x:.75,z:0,ry:-.25,hy:-.35,hz:.1,R:LP([-.2,.3,-.3],[-.35,1.3,-.45],k),L:ARM,f:{e:'happy',m:'smile',by:.4,wet:1}});fTag(t,{ry:.2,d:1.0});baby(t,Fr,{x:.22,y:.28,ry:-.1});
 P(He,{t,x:-.75,z:.35,ry:.15,hy:lp(.35,.0,q),hx:.1*q,L:[-.1,.05,-.2],R:[-.1,.05,-.2],f:q>.5?{e:'open',m:'sad',br:1,gx:-.4,gy:.6}:{e:'open',m:'smile',br:.7,gx:.8}})});
/* 7 : l'aveu */
const K7=wt(7,'i');
shot(7,T0(7),T0(7.5),(l,u,t)=>{const v=ez(u),d=t-K7,k=ez((d+.1)/.25);C([lp(.55,.25,v),lp(2.0,1.95,v),lp(7.5,5.9,v)],[lp(1.1,1.0,v),lp(1.75,1.85,v),.4],lp(37,35,v),lp(-.02,.01,v),1);Wa(t,1,1.7,.4,{f:1.2});
 P(He,{t,x:1.0,z:.4,ry:-.2,hx:lp(.22,-.02,k),hy:lp(.15,-.25,k),lean:.05,L:LP([-.85,.0,-1.5,0,-.5],[-.75,.5,-.9],k),R:LP([-.85,.0,-1.5,0,-.5],[-.75,.5,-.9],k),f:{e:'open',m:d<0?(l>.3&&l<.8?'flat':'wavy'):d<.9?talk(l,'open','o'):'wavy',br:1,by:.2,gx:k>.5?-.6:.3,gy:k>.5?0:.8,wet:1}})});
/* 7.5 : il me fixe, le bébé aussi */
shot(7.5,T0(7.5),T0(8),(l,u,t)=>{const v=ez(u);C([lp(-.15,.1,v),lp(1.9,1.95,v),lp(6.9,5.4,v)],[.0,lp(1.6,1.68,v),0],lp(37,35,v),lp(.02,-.01,v),1);Wa(t,0,1.7,0,{f:1.15});
 Fo(t,{t,nbk:1,x:0,z:-.1,ry:-.06,L:ARM,R:ARM2,hz:.07*ez((l-1.1)/.4),f:{e:l>.95&&l<1.05||l>1.2&&l<1.3?'closed':'wide',m:'flat',by:.6,br:.3}});fTag(t,{d:1.0,ry:.05,dx:.25});baby(t,Fr,{x:.08,y:.2,e:!(l>1.45&&l<1.55),rz:-.75,s:1})});
/* 8 : je lui ai donné ton prénom */
const N8=wt(8,'but');
shot(8,T0(8),T0(8.5),(l,u,t)=>{const v=ez(u),d=t-N8,k=ez((d+.1)/.3);C([lp(-.6,.25,v),lp(2.2,2.1,v),lp(8.5,7.7,v)],[0,lp(1.6,1.65,v),.1],lp(38,37,v),lp(-.03,.02,v),1);Wa(t,0,1.6,.1,{f:1.15});
 Fo(t,{x:.85,z:-.1,ry:-.5,hy:-.1,hx:k*.05,L:ARM,R:LP(ARM2,[-1.35,.05,-.35],k),f:{e:'open',m:d>0?talk(l,'open','o'):'flat',br:1,by:.6,gx:-.6,wet:1}});Fr.pr.visible=k>.5;fTag(t,{ry:.45,d:1.0,dx:.1});baby(t,Fr,{x:.2,y:.26,ry:.25});
 const q=ez((t-wt(8,'son'))/.25);P(He,{t,x:-1.0,z:.5,ry:.6,lean:-.1*q,L:LP([-.1,.1,-.3],[-.9,.3,-1.1],q),R:LP([-.1,.1,-.3],[-.9,.3,-1.1],q),f:q>.5?{e:'wide',m:'o',br:.8,by:.8,gx:.6}:{e:'open',m:'sad',br:1,gx:.6}})});
/* 8.5 : voici Kevin */
const K8=wt(8.5,'kevin');
shot(8.5,T0(8.5),T0(9),(l,u,t)=>{const v=ez(u),d=t-K8;C([lp(-.35,.1,v),lp(2.3,2.1,v),lp(5.6,4.5,v)],[lp(.1,.05,v),lp(1.25,1.12,v),.4],lp(36,34,v),lp(-.04,.02,v),1);Wa(t,0,1.3,.4,{f:1.2});
 Fo(t,{x:.05,z:-.15,ry:0,lean:.06,hx:.35,L:[-.9,-.05,-.8],R:[-.9,-.05,-.8],f:{e:'happy',m:'smile',wet:1}});fTag(t,{d:1.1});baby(t,Fr,{x:0,y:.16,z:.74,rz:.0,rx:-.12,s:1.2,e:d<-.1||d>.45,hz:.1*Math.sin(l*4)});
 const p=pop(.01,.98,d,.25);tgK.visible=d>0;const h=swad.position;tgK.position.set(h.x,h.y-.38,h.z+.42);tgK.rotation.set(-.1,0,-.06+.1*dec(d,22,5));tgK.scale.setScalar(Math.max(.01,p));if(d>0)stars(d,h.x,h.y-.3,h.z+.6)});
/* 9 : je ne m'appelle pas Kevin ; une étiquette vide jaillit de MON torse */
const K9=TM.lines.find(q=>q.shot===9).end-.05;
shot(9,T0(9),T0(10),(l,u,t)=>{const v=ez(u),d=t-K9,k=ez(d/.12),q=ez((d-.95)/.3);C([lp(.5,-.1,v),lp(2.05,2.1,v),lp(7.3,8.3,ez((d+.1)/.4))],[lp(-.2,0,ez((d+.1)/.4)),lp(1.7,1.6,v),.2],lp(37,38,v),lp(.02,-.02,v)+.05*dec(d,40,6),1);Wa(t,0,1.6,.2,{f:1.15});
 P(He,{t,x:-.72,z:.4,ry:.1,lean:-.2*k*(1-q),hx:lp(-.02,.35*q,k),hy:lp(.0,0,k),L:LP([-.1,.1,-.25],WD2,k*(1-q)),R:LP([-.1,.1,-.25],WD2,k*(1-q)),f:d<0?{e:'half',m:l<1.2?talk(l,'flat','o'):'flat',br:.3,gx:0}:q<.5?{...YELL,mh:.9}:{e:'wide',m:'o',br:.7,gy:.9}});
 Fo(t,{x:1.05,z:-.3,ry:-.4,hy:-.15,lean:-.1*k,L:ARM,R:LP(ARM2,[-1.9,.1,-1.5],k),f:d<0?{e:'happy',m:'smile',wet:1}:{e:'wide',m:'yell',mh:.9,by:.8,br:.4,gx:-.6}});fTag(t,{ry:.35,d:1.0,dx:.05});baby(t,Fr,{x:.25,y:.24,ry:.2,e:d>0});
 if(d>-.02){const z=.35+1.35*(1-Math.exp(-Math.max(0,d)*16))*(.62+.38*Math.cos(d*17)*Math.exp(-d*3.4)),a=He.tor.localToWorld(V(0,.42,.28)),b=V(-.72+.02,1.12,.4+z);coil.span(a,b.clone().add(V(0,0,-.22)),.15);tgH.visible=true;tgH.ink.visible=false;tgH.position.copy(b);tgH.rotation.set(-.06,.06,.1*dec(d,21,3));tgH.scale.setScalar(1.25*bk(cl(d/.16)+.05));stars(d,b.x,b.y,b.z+.2);burst(V(-.7,1.3,1.4),d,{n:20,w:2.2,up:2.6,s:1.2})}});
/* 10 : ils éclatent de rire, il sort un feutre */
shot(10,T0(10),T0(10)+2.75,(l,u,t)=>{const v=ez(u),k=ez((l-1.15)/.3),a=Math.abs(Math.sin(l*11))*(1-k*.7);C([lp(-.4,.3,v),lp(2.2,2.1,v),lp(8.9,8.0,v)],[.05,lp(1.55,1.65,v),.2],lp(39,37,v),lp(-.03,.02,v),1);Wa(t,0,1.6,.2,{f:1.15});
 P(He,{t,x:-.95,z:.35,ry:.3,lean:.14*a,hx:-.12,hop:.05*a,L:ARM,R:ARM2,f:k>.5?{e:'wide',m:'smile',gx:.8,by:.6}:JOY});tagOn(tgH,He,.95,{rz:.05});baby(t,He,{x:.1,y:.16,z:.68,e:1,ry:.1,s:.86});
 Fo(t,{x:.95,z:0,ry:-.3,lean:-.08*a,hop:.05*a,hy:-.1,R:[-.3,.3,-.5],L:LP([-.9,.1,-1.4],[-2.35,.1,-.55],k),f:k>.5?{e:'wink',m:'smile',by:.6}:{...JOY,wet:1}});fTag(t,{ry:.25,d:.9});if(k>.05){inH(mark,Fr,1,[0,.18,.06],[.1,0,-.12],1.15*k);if(l>1.3&&l<1.5)stars(l-1.3,mark.position.x,mark.position.y+.5,mark.position.z+.2)}});
/* 11 : il écrit son prénom... coupé au deuxième trait */
const inkM=new T.MeshBasicMaterial({color:'#15203a'}),INK=[...Array(60)].map(()=>{const m=new T.Mesh(new T.CircleGeometry(.021,18),inkM);tgF.ink.add(m);return m}),S1=T0(10)+3.55,E1=S1+.85,S2=E1+.45;
const PA=q=>[-.235,.065-.3*q],PB=q=>[-.235+.16*q,.065-.012*q-.03*q*q];
const DUR=TM.dur;
shot(11,T0(10)+2.75,DUR+.1,(l,u,t)=>{const v=ez(u),q1=ez((t-S1)/(E1-S1)),q2=cl((t-S2)/.6),q=t<S2-.3?PA(q1):t<S2?mix(PA(1),PB(0),ez((t-S2+.3)/.3)):PB(q2);C([lp(.5,-.1,v),lp(2.2,2.0,v),lp(9.6,7.9,v)],[lp(.25,.3,v),lp(1.65,1.6,v),0],lp(39,37,v),lp(.03,-.015,v),1);Wa(t,0,1.6,0,{f:1.2});
 const tx=1.3,tz=-.95,h=TW*TH,pt3=V(tx+q[0]*TW,.04+h/2+q[1]*TW,tz+.14);/* il est de dos, à gauche du trait */
 const rch=ez((t-T0(10)-2.95)/.4);Fo(t,{x:-.98,z:tz+.95,ry:PI-.35,hy:-.25,hx:-.05,R:LP([-.3,.2,-.5],[-1.5-(pt3.y-1.75)*.75,-.05,-.1],rch),L:[-.1,.15,-.3],lean:.08,f:GLAD});tgF.visible=true;tgF.position.set(tx,.04+h/2,tz);tgF.rotation.set(0,0,0);tgF.scale.setScalar(TW);tgF.ink.visible=true;
 INK.forEach((m,i)=>{const a=i<40,z=a?i/39:(i-40)/19,p=a?PA(z):PB(z);m.visible=a?t>S1&&z<=q1:t>S2&&z<=q2;m.position.set(p[0],p[1],0)});
 mark.visible=rch>.2;const hh=hold(Fr,0),tip=rch>.95?pt3:pt3.clone().add(V(0,0,.25*(1-rch))),dir=hh.clone().sub(tip).normalize();mark.position.copy(tip).addScaledVector(dir,.72);mark.quaternion.setFromUnitVectors(V(0,1,0),dir.clone().negate());mark.scale.setScalar(1.1);
 P(He,{t,x:1.72,z:.45,ry:-.55,hy:-.3,lean:.08+.1*v,L:ARM,R:ARM2,hx:-.02,f:{e:'wide',m:t>S1?(t>S2?'yell':'o'):'teeth',mh:.6,by:.8,br:.4,gx:-.8}});baby(t,He,{x:.05,y:.18,z:.62,e:1,ry:-.1,rz:.8,s:.9})});
