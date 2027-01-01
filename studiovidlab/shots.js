const chc=q=>chM.forEach((m,i)=>m.color.set(q[i%q.length]));const duC=(a,b)=>duM.forEach((m,i)=>{m.color.set(i?b:a);m.emissive.set(a);m.emissiveIntensity=.2});duC('#ffffff','#f6ead8');
let FLS=0,SPL=null;const CY={};
const talk=(t,a='open',b='o')=>t%.24<.14?a:b;
const dec=(x,w=50,d=8)=>x>0?Math.sin(x*w)*Math.exp(-x*d):0;
const PI=Math.PI,Q=PI/2,DOWN={L:[0,.08,-.15],R:[0,.08,-.15]},UP={L:[-2.9,-.16,-.05],R:[-2.9,-.16,-.05]};
const P=(c,p)=>{c.pose(p);c.ptr.visible=c.pr.visible=false;c.kn.forEach(k=>{k.visible=!!p.kn;k.rotation.x=1.5});c.legs.forEach(l=>{l.visible=true;l.children[1].visible=l.children[2].visible=!p.kn});return c};
/* papa : sa:1 = bras normal des deux côtés ; hat:1 = caleçon sur la tête */
const da=p=>{P(Da,{s:1,...DOWN,...p});Da.hat.visible=!!p.hat;Da.arms[0].a.visible=!!p.sa;return Da};
/* vélo et fille. d = distance roulée, p = pédalage, no:1 = sans les mains ; K = pose de la fille */
const BARS={L:[-1.18,-.12,-.1],R:[-1.18,-.12,-.1]};
const rd=(t,x,z,ry,o={},K={})=>{put(bike,x,o.y||0,z,ry,o.s||1);bike.rotation.order='YXZ';bike.rotation.x=o.rx||0;bike.rotation.z=o.rz||0;const d=o.d??0,p=o.p??d*1.1;bike.ride(d,p,o.st||0);
 P(Ki,{t,s:.74,y:.5,z:-.3,kn:1,lean:.1,...BARS,...K});Ki.legs.forEach((l,i)=>{const a=p+(i?0:PI),f=-1.02+.36*Math.sin(a);l.rotation.x=f;l.rotation.z=(i?1:-1)*.06;Ki.kn[i].rotation.x=-f+.12+.3*Math.cos(a)});bike.updateMatrixWorld(true)};
const shl=()=>{Da.root.updateMatrixWorld(true);return Da.tor.localToWorld(V(-.6,.68,0))};
const bar=()=>{const v=bike.bar(),y=bike.rotation.y;return V(v.x-.07*Math.sin(y),v.y+.1,v.z-.07*Math.cos(y))};
/* bras élastique entre l'épaule de papa et la barre du vélo ; M = points intermédiaires */
const rch=(M=[],o={})=>{const e=o.to||bar();arm.visible=true;arm.position.set(0,0,0);arm.rotation.set(0,0,0);arm.scale.setScalar(1);const hy=o.hy??bike.rotation.y,bk_=e.clone().add(V(-.42*Math.sin(hy),.0,-.42*Math.cos(hy)));arm.set([shl(),...M,...(o.nb?[]:[bk_]),e],{curl:1,...o,hy,hx:o.hx||0})};
const strt=(y=1.55,w=0,t=0,n=3,a)=>{const s=shl(),e=bar(),r=[];for(let i=1;i<=n;i++){const u=i/(n+1);r.push(V(lp(s.x,e.x,u),lp(s.y,e.y,u)+w*Math.sin(t*16+i*1.7),lp(s.z,e.z,u)+w*.6*Math.cos(t*13+i*2)))}return r};
const Se=(t,x=0,y=1.6,z=0,o={})=>{SGN=o.sg??0;light('canal',x,y,z);if(o.f)fill.intensity=o.f;rm.visible=true;rm.anim(t);rm.lamp.visible=o.lamp!==0;rm.br.visible=o.br!==0;rm.trees.forEach(m=>m.visible=!(o.tr||[]).includes(m.userData.x))};
const keys=(K,l)=>{let i=0;while(i<K.length-2&&l>K[i+1][0])i++;const n=K.length,g=j=>K[Math.max(0,Math.min(n-1,j))],u=cl((l-K[i][0])/(K[i+1][0]-K[i][0])),[a,b,c,d]=[g(i-1),g(i),g(i+1),g(i+2)];return[1,2,3].map(k=>{const dt=c[0]-b[0],m1=(c[k]-a[k])/Math.max(.01,c[0]-a[0])*dt,m2=(d[k]-b[k])/Math.max(.01,d[0]-b[0])*dt,u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*b[k]+(u3-2*u2+u)*m1+(3*u2-2*u3)*c[k]+(u3-u2)*m2})};
const petals=(x,y,z,l,o={})=>{const n=o.n||70;for(let i=0;i<n;i++){const m=pet[i],[a,b,c,r]=m.userData,q=l-b*(o.sp??.3);if(q<0)continue;const Y=y+b*2.2*Math.min(1,q*3)-q*q*(1.6+b);m.visible=true;m.position.set(x+a*(o.w||2)*Math.min(1,q*2.2),Math.max(.04,Y),z+c*(o.d||1.6)*Math.min(1,q*2.2));m.rotation.set(Y>.04?q*r:0,i,Y>.04?q*r*.7:0)}};
const FLW=['#ff4f7a','#ffe14a','#ffffff','#b07cff'];peM.forEach((m,i)=>m.color.set(FLW[i]));
const skid=(x,z,l,o={})=>{for(let i=0;i<10;i++){const q=(l*2.2+i/10)%1,m=dust[i+(o.k0||0)];m.visible=true;m.position.set(x+(o.dx??-1)*q*(o.L||1.4)+.1*Math.sin(i*5),.08+q*.45*((i%3)+1)*.4,z+.35*Math.sin(i*2.4));m.scale.setScalar(.2*(o.s||1)*Math.sin(q*3.14)*(1+(i%2)*.4))}};
const hang=(i,u,t,o={})=>{const v=arm.at(u),c=clo[i];put(c,v.x,v.y+.1,v.z+(o.z||0),o.ry||0,o.s||1.15);c.q.rotation.x=.18*Math.sin(t*5+i*1.3)+(o.sw||0);c.q.rotation.z=.08*Math.sin(t*4+i)};
const uAt=x=>{let a=0,b=1;for(let i=0;i<22;i++){const m=(a+b)/2;arm.at(m).x<x?a=m:b=m}return a};
const YELL={e:'wide',m:'yell',br:.6,by:.7},JOY={e:'happy',m:'open',by:.5,bl:.5};
const[LX,LZ]=S.LAMP;

/* 1 : elle file, son bras s'étire ; la caméra court le long du bras, de son visage à sa fille */
shot(1,0,T0(2),(l,u,t)=>{const bx=-2.75+4.4*l+.9*l*l,h=.5,sk=ez((l-h)/.2),dx=-5.9+lp(3.2*l,1.6+1.5*(l-h),l>h?1:0);
 C(keys([[0,-4.6,1.5,7.5],[.35,-1.0,2.1,6.2],[.8,bx+3.5,2.5,2.1],[1.7,bx+3.1,2.2,1.85]],l),keys([[0,-4.25,1.5,0],[.35,-3.0,1.5,0],[.8,bx-1.3,1.5,-.15],[1.7,bx-1.2,1.55,-.15]],l),lp(40,43,ez(l)),lp(-.1,.03,ez(l/1.1)),1);Se(t,bx-1,1.6,0,{sg:1,f:1.15,lamp:0});
 rd(t,bx,0,Q,{d:bx*1.1,p:l*17,rz:.05*Math.sin(l*9)},{f:l<1.25?{e:'wide',m:'yell',by:.6,br:.3}:{e:'wide',m:'open',by:.5},hx:-.05,hy:-.12});
 da({t,x:dx,ry:Q-.12,walk:sk<.5?l*20:undefined,wa:1.3,lean:lp(.3,-.32,sk),L:lp(0,1,sk)>.5?[-2.5+.6*Math.sin(l*20),.5,-.2]:[-2.2,.5,-.3],hx:lp(-.15,.12,sk),f:{...YELL,mh:1.1}});if(sk>.5){Da.legs[0].rotation.x=-.75+.05*Math.sin(l*40);Da.legs[1].rotation.x=-.5;skid(dx+.5,0,l,{dx:-.6})}
 rch(strt(1.5,.05,l));if(l<h)put(stall,-4.25,0,.15,Q*.0+.3,1);else{chc([...FLW]);burst(V(-4.0,.8,.2),l-h,{n:40,w:2.4,up:5,s:1.3});petals(-3.9,.9,.2,l-h,{w:2.6})}});
/* 2 : la dernière fois elle est tombée : genoux pleins de pansements, puis le panneau LAST TRY et sa tête sérieuse */
shot(2,T0(2),T0(3),(l,u,t)=>{const bx=-12+4.2*l,v=ez((l-.75)/1.0),w=ez((l-2)/1.3);C([bx+lp(lp(2.0,3.3,v),3.1,w),lp(1.0,2.0,v),lp(1.7,1.5,v)],[bx+lp(.1,0,v),lp(.72,lp(1.6,1.68,w),v),lp(-.05,-.12,v)],38,lp(.05,-.02,v),1);Se(t,bx,1.4,0,{sg:1,f:1.15,tr:[-13]});
 rd(t,bx,0,Q,{d:bx,p:l*9,rz:.04*Math.sin(l*6)},{f:{e:l>1.2&&l<1.35?'closed':'open',m:'flat',br:-.9,by:-.3},hx:.02,hy:-.14});
 da({t,x:bx-8.5,ry:Q,lean:-.3,L:[-2.4+.4*Math.sin(l*18),.5,-.2],f:YELL});Da.legs[0].rotation.x=-.7;Da.legs[1].rotation.x=-.5;rch(strt(1.5,.05,l));skid(bx-8,0,l)});
/* 3 : j'ai tenu bon : plan large, tout le quai */
shot(3,T0(3),T0(4),(l,u,t)=>{const bx=1.5+1.5*l,v=ez(u),dx=-7.2+.5*l;C([lp(5.6,7.2,v),lp(3.2,5.3,v),lp(3.0,3.6,v)],[lp(-1.0,-1.0,v),lp(1.5,1.0,v),-.35],46,lp(-.04,.03,v),1);Se(t,-1,1.4,0,{sg:1,f:1.1,tr:[6],lamp:0});
 rd(t,bx,0,Q,{d:bx,p:l*10},{f:{e:'open',m:'smile'},hy:-.1});
 da({t,x:dx,ry:Q-.1,lean:-.38,L:[-2.5+.4*Math.sin(l*18),.6,-.2],hx:.15,f:{e:'wide',m:'grin',br:.7,by:.4}});Da.legs[0].rotation.x=-.8;Da.legs[1].rotation.x=-.55;skid(dx+.6,0,l);rch(strt(1.5,.04,l,4));
 const jx=-1.2,jz=lp(3.6,-3.2,cl(l/2.0)),near=1-Math.min(1,Math.abs(jz)/1.5);P(Jo,{t,x:jx,z:jz,y:near>0?1.75*Math.sin(near*Q):0,ry:PI,walk:near>.1?undefined:l*13,wa:1.2,...(near>.1?UP:{}),f:{e:'wide',m:'o',by:.7},hy:.6});if(near>.1){Jo.legs[0].rotation.x=-1.2;Jo.legs[1].rotation.x=.9}
 P(La,{t,x:-3.6,z:-2.9,ry:.5,L:[-1.3,.2,-1.0],R:[-.2,.1,-.3],f:{e:'wide',m:'o',by:.6}})});
/* 4 : devant la boulangerie, sans les mains (indice du retournement) */
const bakery=(l,u,t,fb)=>{const bx=S.BAK-2.3+(fb?2.3:1.9)*l,v=ez(u);C([bx+lp(1.9,1.3,v),lp(2.0,2.2,v),lp(6.9,6.4,v)],[bx+.25,1.75,-.4],39,lp(.04,-.02,v),1);Se(t,bx,1.5,0,{f:1.1,tr:[6,15],br:0});
 const w=Math.sin(l*9);rd(t,bx,0,Q-.5,{d:bx,p:l*8,rz:.05*Math.sin(l*4)},{lean:0,L:[-2.75+.12*w,-.35,-.1],R:[-2.75-.12*w,-.35,-.1],hy:-.25,hx:-.06,f:fb?{e:'wink',m:'open',bl:.5}:{e:'happy',m:l%.5<.3?'open':'smile',bl:.5}});
 P(Bk,{t,x:S.BAK+1.75,z:-2.9,ry:-.45,L:[-2.7,-.2-.25*Math.sin(l*12),-.15],R:[-1.1,.05,-.5],f:{e:'happy',m:'open',bl:.5}});
 arm.visible=true;da({t,x:bx-12,z:0,ry:Q});rch(strt(1.5,.05,l,4));Da.root.visible=false};
shot(4,T0(4),T0(5),(l,u,t)=>bakery(l,u,t,0));
/* 5 : une dame étend son linge sur mon bras */
const HG=[.15,.75,1.45,2.1],AX=[-.35,.3,.95,1.55],Ord=[1,2,0,4];
shot(5,T0(5),T0(6),(l,u,t)=>{const v=ez(u);C([lp(.8,.2,v),lp(2.5,2.3,v),lp(9.4,8.5,v)],[lp(.0,-.0,v),1.55,0],41,lp(-.03,.02,v),1);Se(t,0,1.5,0,{f:1.15,lamp:0});
 const k=HG.filter(h=>l>h).length,jg=.05*dec(l-(HG[k-1]||9),30,6);put(bike,14,0,0,Q);bike.visible=true;da({t,x:-1.5,z:0,ry:.75,lean:-.12,L:[-.2,.15,-.4],hy:lp(.35,-.25,ez((l-1.5)/.4)),hx:.05,f:l<1.5?{e:'wide',m:'o',gx:.9,br:.5,by:.5}:{e:'half',m:'flat',br:.3}});
 const s=shl();rch([V(-.8,1.52+jg,.42),V(0,1.5+jg,.32),V(1.2,1.5+jg,.3),V(2.4,1.52,.25),V(5,1.55,.1)]);
 const lx=lp(-.55,AX[Math.min(3,k)],ez((l-(HG[k-1]??0))/.3)),pr=k<4?ez((l-HG[k]+.3)/.2)*(1-ez((l-HG[k])/.2)):0;P(La,{t,x:lx+.1,z:-.62,ry:.05,y:.12,L:[-1.5-.9*(1-pr),.1,-.3],R:[-1.5-.9*(1-pr),.1,-.3],hz:.06*Math.sin(l*6),hx:.1,f:{e:'happy',m:l>1.9?talk(l,'open','smile'):'smile',bl:.5}});
 for(let i=0;i<4;i++)if(l>HG[i])hang(Ord[i],uAt(AX[i]),t,{sw:.5*dec(l-HG[i],12,4),z:.02});put(bask,1.75,0,.1)});
/* 6 : elle tourne à gauche */
shot(6,T0(6),T0(6.5),(l,u,t)=>{const a=lp(-.15,1.75,ez(l/1.1)),r=2.4,cx=-4,cz=-.3-1.6,x=cx+r*Math.sin(a),z=cz+r*Math.cos(a);C([lp(-.6,.4,u),lp(2.4,2.0,u),lp(4.3,3.3,u)],[x-.1,1.45,z],41,lp(-.05,.06,u),1);Se(t,x,1.5,z,{sg:1,f:1.15,lamp:0});
 rd(t,x,z,Q+a,{d:l*6,p:l*14,rz:.32,st:.3},{hz:-.15,hy:-.35,f:{e:'open',m:'grin',br:-.4}});da({t,x:-12,z:.6,ry:Q});rch([V(-8,1.5,.5),V(-5.4,1.5,.45)]);Da.root.visible=false});
/* 6.5 : moi, je prends un lampadaire en pleine figure */
const H6=wt(6.5,'lamppost')-T0(6.5)+.12;
shot(6.5,T0(6.5),T0(7),(l,u,t)=>{const q=Math.pow(cl(l/H6),1.5),d=l-H6,hit=d>0,v=ez(u);C([lp(1.5,.5,v),lp(2.3,2.15,v),lp(7.6,5.9,v)],[lp(-.3,0,v),1.75,LZ-.4],40,lp(.06,-.02,v)+.05*dec(d,42,6),1);Se(t,0,1.5,LZ,{f:1.15});
 const z=LZ-.56,dz=lp(-3.6,z,q),y=hit?0:.75*Math.sin(Math.min(1,q*1.15)*PI)*.9+.1;rm.lamp.position.set(LX,0,LZ);rm.lamp.rotation.x=0;rm.lamp.children.forEach(m=>m.position.set(-LX,0,-LZ));rm.lamp.rotation.set(.05*dec(d,30,5),0,.03*dec(d,26,5));
 da({t,x:lp(-1.6,0,q),z:dz,y,ry:lp(.5,0,q),rx:hit?0:.25*(1-q),lean:hit?.02:.1*(1-q),L:hit?[-1.5,-.35,-.7]:[-2.6+.5*Math.sin(l*24),.5,-.1],hx:hit?0:-.2,f:hit?{e:d<.25?'closed':'wide',m:'wavy',br:.8,by:.5,gx:.0,bl:.7}:{...YELL,mh:1.1}});if(!hit){Da.legs[0].rotation.x=.5+.5*Math.sin(l*18);Da.legs[1].rotation.x=.5-.5*Math.sin(l*18)}
 rch([V(-.62,1.45,dz+.45),V(hit?0:.5,1.42,Math.max(dz+.9,LZ+.32)),V(1.4,1.45,LZ+.7),V(5,1.5,LZ+1)],{to:V(12,1.5,LZ+1.2),hy:Q});
 if(hit&&d<.7){chc(['#ffe14a','#ffffff']);burst(V(0,2.0,LZ+.1),d,{n:14,w:1.5,up:1.8,s:.7});puff(V(0,0,LZ-.3),d,{r:1})}});
/* 7 : elle fait le tour, deux fois : il est ficelé au lampadaire */
const CZ=LZ-.3,coil=(f,yb=1.5)=>{const r=[],n=Math.max(2,Math.ceil((f+Q)/.35));for(let i=1;i<n;i++){const a=-Q+(f+Q)*i/n,k=ez((a-(f-1.15))/1.15),R_=lp(.74,2.15,k),y=lp(1.42-.2*(a+Q)/6.28,yb,k);r.push(V(R_*Math.sin(a),y,CZ+R_*Math.cos(a)))}return r};
const rstL=()=>{rm.lamp.position.set(0,0,0);rm.lamp.rotation.set(0,0,0);rm.lamp.children.forEach(m=>m.position.set(0,0,0))};
shot(7,T0(7),T0(8),(l,u,t)=>{rstL();const v=ez(u),f=-.2+6.283*2.15*cl(l/2.2),r=2.3,x=r*Math.sin(f),z=CZ+r*Math.cos(f);C([lp(-.9,1.0,v),lp(4.2,5.6,v),lp(11.6,10.8,v)],[.15,1.05,CZ+.3],43,lp(-.03,.03,v),1);Se(t,0,1.5,CZ,{f:1.15,tr:[6]});
 const sp=.07*Math.sin(l*26);da({t,x:0,z:LZ-.56,hz:sp,L:[-.1,.02,-.1],f:{e:l>1.3?'half':'wide',m:'wavy',br:.8,gx:.9*Math.sin(f),by:.4}});
 rd(t,x,z,Q+f,{d:l*12,p:l*18,rz:.3},{f:JOY,hz:-.1,hy:-.1});rch(coil(f-.35));if(l>.1)skid(x,z,l,{s:.7,L:.5})});
/* 8 : elle pédale comme une folle, et n'avance pas */
const bx8=6.2;
shot(8,T0(8),T0(9),(l,u,t)=>{const v=ez(u),y=.03*Math.abs(Math.sin(l*30)),n=l>1.35;C([lp(9.8,9.0,v),lp(1.5,2.3,v),lp(3.1,3.3,v)],[lp(6.0,5.7,v),lp(1.25,1.45,v),.68],42,lp(.06,-.03,v),1);Se(t,5,1.5,1,{sg:1,f:1.15,tr:[6]});
 da({t,x:0,z:LZ-.56,ry:0,L:[-.1,.02,-.1],hy:1.0,f:{e:'wide',m:'flat',br:.5}});rd(t,bx8+.05*Math.sin(l*22),.9,Q,{d:l*26,p:l*24,rx:-.05+.03*Math.sin(l*24),y},{lean:.32,hx:-.15,hy:-.15+(n?-.35*ez((l-1.35)/.3):0),f:n?{e:'wide',m:l>1.9?'flat':'o',br:.4,by:.4,gx:-.5}:{e:'closed',m:'grin',br:-1}});
 const s=V(.75,1.1,CZ+.15);rch([...coil(Q*3.05-.3).slice(0,-3),s,V(3.4,1.4+.025*Math.sin(l*60),1.3)]);skid(bx8-.6,.9,l,{L:2.2,s:1.5});skid(bx8-.5,.9,l+.07,{L:1.6,s:1.1,k0:12})});
/* 9 : c'était moi */
shot(9,T0(9),T0(10),(l,u,t)=>{const v=ez(u),k=ez((l-.5)/.3);C([lp(4.0,3.5,v),lp(2.1,2.0,v),lp(5.6,4.9,v)],[.25,lp(1.6,1.72,v),CZ],38,lp(.02,-.03,v),1);Se(t,0,1.5,CZ,{f:1.2});
 da({t,x:0,z:LZ-.56,L:[-.1,.02,-.1],hy:lp(.85,.38,k),hx:.08*k,f:{e:k>.5?'open':'wide',m:k>.5?'sad':'flat',br:k>.5?1:.4,wet:k>.5,gx:k>.5?0:.8,gy:.3*k}});put(bike,7,0,1.3,Q);rch([...coil(Q*3.05-.3).slice(0,-3),V(.8,1.15,CZ+.2),V(3.4,1.35+.02*Math.sin(l*60),1.5)])});
/* 10 : je ne voulais pas, mais j'ai lâché : les doigts s'ouvrent un par un */
const G10=wt(10,'let')-T0(10)-.25;
shot(10,T0(10),T0(11),(l,u,t)=>{const q=l-G10,go=Math.max(0,q-.62),bx=bx8+4.5*go*go+1.5*go,v=ez(l/2),z0=.9;C([bx8+lp(-2.3,-1.9,v)+(bx-bx8)*.45,lp(2.7,2.45,v),lp(3.5,3.1,v)+1.2*ez(go)],[bx8+lp(-.45,-.6,v)+(bx-bx8)*.8,lp(1.7,1.62,v),z0],lp(37,35,v),lp(.03,-.02,v),1);Se(t,bx8,1.5,z0,{f:1.2,tr:[6]});
 da({t,x:0,z:LZ-.56,L:[-.1,.02,-.1],hy:1.2,f:YELL});rd(t,bx,z0,Q,{d:bx*2+l*(go>0?0:16),p:l*(go>0?15:20),y:go>0?0:.02*Math.abs(Math.sin(l*30))},{lean:.2,f:{e:'open',m:'grin'},hy:go>0?0:-.1});
 const b=V(bx8-.85-.07-.5*ez(go*1.6)-.0,1.6-.25*ez(go*1.5)+(go>0?0:.01*Math.sin(l*60)),z0);rch([V(.8,1.15,CZ+.2),V(3.2,1.35-.2*ez(go),1.4)],{to:b,hy:Q,curl:[0,1,2,3].map(i=>1-ez((q-(3-i)*.15)/.16)),hx:-.35*ez(go*2),hs:1.1});skid(bx-.6,z0,l,{L:1.5})});
/* 11 : mon bras revient. Fort */
const B11=wt(11,'back')-T0(11)+.05;
shot(11,T0(11),T0(12),(l,u,t)=>{const d=l-B11,hit=d>0,v=ez(u);C([lp(1.0,.1,v),lp(2.2,2.1,v),lp(7.8,6.3,v)],[.1,1.65,CZ],41,lp(-.04,.02,v)+.06*dec(d,45,6),1);Se(t,0,1.5,CZ,{f:1.2,lamp:1});
 const sp=hit?(1-Math.pow(1-cl(d/1.0),2.2))*PI*6:0,zz=hit?LZ-.56+1.1*ez(d/.4)*1:LZ-.56;
 if(!hit){da({t,x:0,z:zz,L:[-.1,.02,-.1],hy:.45,f:{e:'wide',m:l>.25?'yell':'o',gx:.9,br:.6,by:.7}});const q=Math.pow(l/B11,1.6),e=V(lp(12,.35,q),lp(1.4,2.0,q)+.5*Math.sin(l*20)*(1-q),lp(1.2,zz+.55,q));rch([...coil(Q*.9).slice(0,-3),V(lp(5,.9,q),1.35+.3*Math.sin(l*18)*(1-q),zz+.9)],{to:e,hy:-Q,curl:0,hs:1.25,nb:1});for(let i=0;i<4;i++)hang(Ord[i],.55+i*.11,t,{sw:1.0})}
 else{da({t,x:.45*Math.sin(d*5)*cl(d)*.4,z:zz,ry:sp,sa:1,hat:1,L:d<1?[-1.3,1.2,-.1]:[-.2,.35,-.2],R:d<1?[-1.3,1.2,-.1]:[-.2,.35,-.2],hz:d>.8?.14*Math.sin(l*7):0,tz:d>.8?.05*Math.sin(l*7+1):0,f:{e:d>.9?'half':'closed',m:'wavy',br:.7,gx:.8*Math.sin(l*7),bl:.9}});
  [[2,-1.0,2.6],[0,1.15,3.0],[4,.6,3.4]].forEach(([i,x,w])=>{const c=clo[i],y=Math.max(.5,2.0+w*d-5.5*d*d);put(c,x*Math.min(1.5,d*2.4),y>.5?y:.1,zz+.5+.3*i*.3,0,1.1);c.q.rotation.z=y>.5?d*7:0;c.q.rotation.x=y>.5?0:-1.5});
  chc(['#ffe14a','#ffffff','#ff8fc0']);if(d<.8)burst(V(0,2.1,zz+.3),d,{n:18,w:1.9,up:2.4,s:.8});puff(V(0,0,zz),d,{r:1.3})}});
/* 12 : trop peur pour regarder ; 13 : une sonnette : elle arrive, sans les mains */
const EYE=[-1.62,.02,-1.5],HID={L:[-1.72,-.1,-1.25,0,-.85],R:[-1.72,-.1,-1.25,0,-.85]};
shot(12,T0(12),T0(13),(l,u,t)=>{const v=ez(u);C([lp(.7,-.1,v),lp(2.3,2.15,v),lp(6.0,4.9,v)],[0,lp(1.65,1.85,v),1],39,lp(.03,-.02,v),1);Se(t,0,1.6,1,{f:1.2,lamp:0});
 da({t,x:.02*Math.sin(l*40),z:1,sa:1,hat:1,...HID,hx:.1,lean:.04,f:{e:'closed',m:'wavy',br:1}})});
const B13=wt(13,'bell')-T0(13);
shot(13,T0(13),T0(14),(l,u,t)=>{const v=ez(u),k=ez((l-B13-.05)/.25),a=2.6-3.75*cl((l-.2)/2.1),r=2.1,x=r*Math.sin(a),z=.4+r*.95*Math.cos(a);C([lp(-1.0,.7,v),lp(3.0,3.6,v),lp(10.9,10.0,v)],[0,1.4,.6],42,lp(-.03,.03,v),1);Se(t,0,1.6,.5,{f:1.2,lamp:0,tr:[6]});
 da({t,x:0,z:.3,sa:1,hat:1,L:mix(HID.L,[-.9,.5,-1.0,0,0],k),R:mix(HID.R,[-.9,.5,-1.0,0,0],k),hy:k*cl(Math.sin(a),-.8,.8)*.9,f:k>.5?{e:'wide',m:'o',by:.9,br:.5}:{e:'closed',m:'wavy',br:1}});
 rd(t,x,z,a-Q,{d:l*7,p:l*10,rz:-.15},{lean:0,L:[-2.7,-.45,-.1],R:[-2.7,-.45,-.1],hy:.2,f:JOY})});
/* 14 : « ça va depuis la boulangerie » */
const S14=wt(14,'since')-.04;
const two=(t,l,d={},k={},h=1)=>{da({t,x:-.84,z:1,ry:.62,sa:1,hat:h,...d});rd(t,.66,.75,-.42,{p:.4,st:-.1},{hy:-.45,...k})};
shot(14,T0(14),S14,(l,u,t)=>{const v=ez(u);C([lp(.5,.0,v),lp(2.5,2.4,v),lp(7.9,7.3,v)],[0,1.75,.9],39,lp(.02,-.02,v),1);Se(t,0,1.6,1,{f:1.2,lamp:0,tr:[6]});
 two(t,l,{L:[-.3,.2,-.4],R:[-.3,.2,-.4],hy:.15,f:{e:'wide',m:'o',by:.6,br:.5}},{f:{e:'open',m:talk(l,'open','smile'),by:.3}})});
shot(14.5,S14,T0(15),(l,u,t)=>{bakery(l+.25,u,t,1);FLS=Math.max(0,1-l/.18)});
/* 15 : tu avais juste l'air d'avoir très peur : elle lui tapote la joue */
shot(15,T0(15),T0(16),(l,u,t)=>{const v=ez(u),p=ez((l-.35)/.35),pt=.1*Math.abs(Math.sin(l*9)),j=l>1.45;C([lp(.4,-.1,v),lp(2.4,2.35,v),lp(6.9,6.2,v)],[-.02,lp(1.85,1.92,v),.9],38,lp(-.02,.02,v),1);Se(t,0,1.6,1,{f:1.2,lamp:0,tr:[6]});
 two(t,l,{ry:.55,hz:-.1*p,L:[-.3,.2,-.4],R:[-.3,.2,-.4],hy:.1,f:j?{e:'happy',m:'open',bl:.6,wet:0,br:.6,by:.3}:{e:'open',m:'wavy',br:1,wet:1,bl:.5}},{R:mix(BARS.R,[-.45,1.72+pt,-.05],p),hy:-.5,f:{e:j?'happy':'open',m:l<1.35&&l>.1?talk(l,'open','smile'):'smile',br:.3,bl:.5}})});
/* 16 : ils rentrent le long du canal */
shot(16,T0(16),T0(17),(l,u,t)=>{const bx=16+2.3*l,v=ez(u);C([bx+lp(4.4,3.9,v),lp(2.2,3.4,v),lp(2.6,3.4,v)],[bx-.5,lp(1.6,1.7,v),.0],44,lp(.04,-.03,v),1);Se(t,bx,1.6,0,{sg:1,f:1.15,tr:[15,22]});
 rd(t,bx,-.55,Q-.15,{d:bx,p:l*8,rz:.04*Math.sin(l*5)},{lean:0,L:[-2.7,-.45-.1*Math.sin(l*9),-.1],R:[-2.7,-.45-.1*Math.sin(l*9),-.1],hy:-.1,f:JOY});
 da({t,x:bx-.25,z:.95,ry:Q-.35,walk:l*13,sa:1,wa:1.1,L:[-2.6,-.4,-.1],R:[-2.6,-.4,-.1],f:{e:'happy',m:'open',by:.6,bl:.5}})});
/* 17 : le grand pont. « Maintenant, lâche. » Les doigts s'ouvrent un par un, la roue bascule. Coupé */
const[PX,PZ]=S.BR,E17=TM.lines[TM.lines.length-1].end;
const onBr=(t,z,dz,f={},k={},c=1,o={})=>{const y=S.brY(z),rx=-S.brS(z)*-1;rd(t,PX,z,0,{y,rx:-S.brS(z),d:z*1.0,p:o.p||.5},k);const zd=z-dz;da({t,x:PX+(o.dx??.95),z:zd,y:S.brY(zd),ry:-.12,...f});rch([],{curl:c,hs:1.2})};
shot(17,T0(17),T0(17.5),(l,u,t)=>{const v=ez(u),z=lp(PZ-1.6,PZ-.1,ez(l/1.5));C([PX+lp(.7,1.2,v),lp(1.9,3.8,v),PZ+lp(7.0,5.6,v)],[PX,lp(4.1,5.0,v),PZ-.3],lp(50,46,v),lp(-.06,.02,v),1);Se(t,PX,4,PZ,{f:1.15});
 onBr(t,z,1.5,{walk:l<1.4?l*8:undefined,lean:.1,L:[-.6,.3,-.5],f:{e:'wide',m:'wavy',br:.7,by:.5,gy:.5}},{f:{e:'open',m:'smile',gy:.3},hx:.1},1,{p:l*4})});
shot(17.5,T0(17.5),TM.dur+.1,(l,u,t)=>{const e=E17-T0(17.5),d=l-e,D=TM.dur-T0(17.5),v=ez(l/e),w=ez((d-.1)/.9),z=PZ-.1+.75*w+.14*ez((d-.3)/1.4)+.28*Math.pow(Math.max(0,d-1.5),1.5),q=d-.75,cu=[0,1,2,3].map(i=>1-bk((q-i*.5)/.25)*(q>i*.5?1:0)*(i===3?.0:[1.45,1.25,1.05][i]));
 const y=S.brY(PZ);C(mix([PX+1.0,y+2.6,PZ+5.0],[PX-4.3,y+3.1,PZ+.8+.5*(z-PZ-.65)],w),mix([PX+.35,y+1.75,PZ-.5],[PX+.1,y+1.5,PZ+.02+.6*(z-PZ-.65)],w),lp(42,40,w),lp(.02,.05,ez(d/2.4)),1);Se(t,PX,y+1,PZ,{f:1.2,sg:-1});
 const sw=.03*Math.sin(l*34)*cl(d);onBr(t,z,lp(1.5,1.85,w)+.12*cl(d),{lean:.06,ry:lp(-.1,-.5,w),L:[-.9,.25,-1.4],hx:.08,hy:lp(-.1,-.5,w),hz:sw,f:{e:d>.4?'wide':'open',m:d>.3?(l%.16<.08?'wavy':'grin'):'sad',br:1,by:.5,gx:.2,gy:.5}},{hy:-.75*ez(l/.3)*(1-ez((d-.5)/.3)),lean:.05,f:{e:'open',m:l<e&&l>.05?talk(l,'open','smile'):'smile',br:-.2,gx:-.5*(1-ez((d-.5)/.3))}},d>.2?cu:1,{dx:lp(.9,.3,w)});if(d>.1)sweatOn(Da,t)});
