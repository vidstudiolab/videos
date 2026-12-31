const chc=q=>chM.forEach((m,i)=>m.color.set(q[i%q.length]));duM.forEach((m,i)=>{m.color.set(i?'#c4f08a':'#a6e85c');m.emissive.set('#8fdc4a');m.emissiveIntensity=.25});
let FLS=0,SPL=null;const CY={};
const talk=(t,a='open',b='o')=>t%.24<.14?a:b;
const dec=(x,w=50,d=8)=>x>0?Math.sin(x*w)*Math.exp(-x*d):0;
const PI=Math.PI,Q=PI/2,DOWN={L:[0,.08,-.15],R:[0,.08,-.15]},NO={L:[-1.45,-.35,-.75],R:[-1.45,-.35,-.75]},HUG={L:[-.95,-.1,-1.0],R:[-.95,-.1,-1.0]};
const P=(c,p)=>{c.pose(p);c.ptr.visible=!!p.pt;c.pr.visible=false;c.legs.forEach((l,i)=>{l.children.forEach(m=>{if(m!==c.kn[i])m.visible=!(p.sit&&m!==l.children[0])});l.visible=!p.nl;c.kn[i].visible=!!p.sit;c.kn[i].rotation.x=1.5});return c};
/* bo : le héros, zo : Zoé (hat = chapeau soulevé, red = rougeur), bs pz kd : passagers */
const bo=p=>P(Bo,{s:.98,...DOWN,...p});
const zR=new T.Color('#e8402c'),zN=new T.Color('#a9683f');
const zo=(p,o={})=>{ZV(true);P(Zo,{s:.93,...DOWN,...p});zsk[0].color.copy(zN).lerp(zR,o.red||0);const k=o.lift||0;hat.visible=true;hat.position.set(k*.32,.86+k*1.0+.02*(o.wob||0),-.02-.1*k);hat.rotation.set(-.12-k*.25,0,-k*.55+(o.wob||0)*.05);hat.scale.setScalar(1)};
const bs=p=>P(Bs,{s:1,...HUG,...p}),pz=p=>{P(Pz,{s:1.04,...HUG,...p});const m=mid(Pz),r=Pz.root.rotation.y;put(pizz,m.x+Math.sin(r)*.42,m.y+.06,m.z+Math.cos(r)*.42,r)};
const kd=(p,o={})=>{P(Kd,{s:.8,L:[-.45,-.1,-.85],R:[-.45,-.1,-.85],...p});const m=mid(Kd),r=Kd.root.rotation.y;put(bowl,m.x+Math.sin(r)*.24,m.y+.05,m.z+Math.cos(r)*.24,o.br??r,o.bs||.75);bowl.fish(o.fx??Math.sin(p.t*1.7)*.8,o.fd??(Math.cos(p.t*1.7)>0?0:PI),p.t||0)};
/* hauteur de la cabine : arrêt au 4, puis au 5 */
const FL=n=>(n-1)*S.FH,W5=wt(5.5,'waiting'),HH=t=>t<T0(4)?lp(0,FL(2.9),ez(t/T0(4)*.5)*2*.85):t<T0(5)?lp(FL(2.615),FL(4),eo((t-T0(4))/(T0(5)-T0(4)))):t<T0(5.5)?FL(4):t<W5-.1?lp(FL(4),FL(5),ez((t-T0(5.5))/(W5-.1-T0(5.5)))):t<T0(6)?FL(5):lp(FL(5),FL(8.7),(t-T0(6))/(TM.dur-T0(6)));
/* décor : c = 'in' caméra côté ville, 'out' caméra côté portes ; hide = parois cachées */
const Se=(t,o={})=>{const h=o.h??HH(t);light('lift',o.x||0,o.y||1.4,o.z||0);cab.visible=twr.visible=town.visible=true;twr.at(h);town.position.y=-h;twr.visible=o.tw!==0;town.anim(t);cab.door(o.door||0);cab.num(Math.floor(h/S.FH+1.04));
 for(const k of['front','left','right','back','top'])cab[k].visible=!(o.hide||[]).includes(k);cab.D.forEach(d=>d.visible=!(o.hide||[]).includes('back'))};
const IN={hide:['front','top']},OUT={hide:['back','top'],tw:0};
/* passagers : dos aux portes (côté 'in') ou dos à la ville ('out', b=1) */
const crowd=(t,m='calm',b=0,o={})=>{const z=b?1:-1,r=b?PI:0,f={calm:{e:'open',m:'flat'},ew:{e:'wide',m:'wavy',br:.5,by:.6},gasp:{e:'wide',m:'o',by:.8,br:.4},stare:{e:'half',m:'flat',br:-.7},grin:{e:'happy',m:'open'}}[m],ln=m==='ew'?-.18:0,q=o.at||[[-1.95,1.2],[1.95,1.3],[-.55,1.65]],y=o.ry||[.25,-.25,.1];
 const j=(i)=>m==='calm'?0:.03*Math.sin(t*22+i*2);
 bs({t,x:q[0][0]*(b?-1:1),z:q[0][1]*z,ry:r+y[0],lean:ln,tz:j(0),f:blink(t+.4,f),...(o.a||{})});pz({t,x:q[1][0]*(b?-1:1),z:q[1][1]*z,ry:r+y[1],lean:ln,tz:j(1),f:blink(t+1.1,f),...(o.b||{})});kd({t,x:q[2][0]*(b?-1:1),z:q[2][1]*z,ry:r+y[2],lean:ln,tz:j(2),f:blink(t+1.9,f),...(o.c||{})},o.fk||{})};
const fl=(i,k,o={})=>{const h=hold(Bo,i);flw.visible=true;flw.position.copy(h).add(V(0,-.05,0));flw.rotation.set(o.rx||0,o.ry||0,o.rz||0);flw.scale.setScalar(o.s||1.15);if(o.mir)flw.scale.x*=-1;flw.set(k)};
const tt=p=>toot.set(p),t2=p=>toot2.set(p);
const petals=(p,l)=>{chc(['#c86a72','#a0705a','#ff7a96','#8a6a4a']);burst(p,l,{n:9,sp:.55,w:.6,up:.5,s:.7,y0:.05})};

/* 1 : il plonge entre les portes, propulsé par le nuage ; la caméra traverse la vitre et fonce sur lui */
shot(1,0,T0(2),(l,u,t)=>{const k=eo(l/.95),f=ez((l-.24)/.22),a=bk((l-.62)/.26),v=ez((l-.9)/.7);
 C([lp(-2.3,.55,k),lp(4.3,2.15,k),lp(5.2,6.7-.4*v,k)],[lp(-.15,.05,k),lp(1.35,2.1,k),lp(-1.6,.5,k)],lp(40,41,k),lp(-.26,.02,k),1);Se(t,{...IN,door:1-ez(l/.5)});
 crowd(t,l<.12?'calm':'ew',0,{at:[[-2.25,1.3],[2.25,1.4],[-1.55,1.75]],a:{...(l>.3?NO:{})},ry:[.6,-.45,.4]});
 zo({t,x:1.35,z:-.05,ry:-.35,tz:-.12*f,f:{e:'wide',m:l<.5?'o':'flat',by:.6,gx:-.6}},{wob:Math.sin(l*24)*(1-cl(l))});
 const z0=lp(-2.7,.45,ez(l/.34)),w=l*17;
 bo({t,x:-.25,y:lp(.95,0,ez((l-.05)/.27)),z:z0,rx:lp(1.0,0,f),hx:lp(-.75,0,f),hz:f*.09*Math.sin(w),L:mix([-2.8,-.2,-.1],[-1.5,-.42+.3*Math.sin(w),-.7],f),R:mix([-2.6,-.25,-.1],[-1.2,.35,-.8],f),br:-.16*Math.exp(-Math.abs(l-.36)*14)+.03*dec(l-.4,30,6),f:{e:'wide',m:l<.85?'shout':'teeth',br:.5,by:.8}});
 if(f<.6){Bo.legs[0].rotation.x=.5*Math.sin(l*40);Bo.legs[1].rotation.x=-.5*Math.sin(l*40)}
 fl(0,.75*ez((l-.45)/.6),{rz:lp(1.3,.42,f),rx:.2,s:1.0,ry:0,mir:1});
 for(let i=0;i<22;i++){const m=dust[i],q=i/22,b=l-q*.32;if(b<0||b>.75)continue;m.visible=true;m.position.set(-.25+m.userData[3]*.45*(1+b),lp(1.5,.55,q)+m.userData[1]*.4+b*.5,lp(-3.1,-.35,q)-b*.4);m.scale.setScalar(.36*m.userData[2]*(1-b/.75)*(.5+b*2))}
 tt({t,x:lp(.25,-.25,cl(l/.4)),y:lp(2.55,3.3,bk((l-.2)/.35)),z:lp(-3.2,.35,ez(l/.45)),s:lp(1.05,.88,cl(l/.4)),ar:a,an:-Q,sq:.25*dec(l-.62,28,7)})});
/* 2 : aveu au spectateur, la ville derrière */
shot(2,T0(2),T0(3),(l,u,t)=>{const v=ez(u);C([lp(.5,.2,v),2.15,lp(-3.9,-3.3,v)],[0,2.3,.3],38,.02,1);Se(t,OUT);crowd(t,'ew',1,{at:[[-1.75,1.35],[2.0,1.4],[-.9,1.75]]});Zo.root.visible=false;
 bo({t,x:.05,z:.3,ry:PI,lean:.1,L:[-1.6,-.5,-1.35],R:DOWN.R,hx:.05,hz:.06,f:{e:'open',m:talk(l,'wavy','flat'),br:.9,by:.3,gx:0}});tt({t,x:.0,y:3.28+.08*Math.sin(l*9),z:.3,s:.62,ar:1,an:-Q,ry:PI})});
/* 3 : Zoé, et la fleur */
const F3=wt(3,'bring')-T0(3)-.1;
shot(3,T0(3),T0(3.5),(l,u,t)=>{const v=ez(u),g=ez((l-F3)/.35);C([lp(-.2,.15,v),lp(2.2,2.0,v),lp(6.4,5.8,v)],[lp(.75,.15,ez((l-.9)/.6)),1.75,.1],39,lp(.03,-.02,v),1);Se(t,IN);crowd(t,'ew',0,{at:[[-2.1,1.5],[2.15,1.5],[-.1,1.8]]});
 zo({t,x:1.05,z:.15,ry:lp(-.1,-.75,ez((l-F3+.3)/.4)),hz:.05*Math.sin(l*3),L:[-.5,.0,-1.1],R:g>0?[-.75,-.1,-1.0]:DOWN.R,f:blink(t,{e:'open',m:'smile',by:.3,gx:-.4*g})},{wob:Math.sin(l*18)*.5});
 bo({t,x:-.85,z:.0,ry:lp(.2,.7,g),L:DOWN.L,R:mix([.5,.2,-.6],[-1.1,.1,-.2],g),f:{e:g>0?'happy':'open',m:g>0?'grin':'smile',br:.6,by:.5,gx:.6}});fl(0,0,{rz:-.22*g,s:1.05});tt({t,x:-1.95,y:2.6+.1*Math.sin(l*4),z:-.35,s:.75,ry:.5,gx:.8})});
/* 3.5 : la fleur meurt */
const D3=wt(3.5,'died')-T0(3.5)-.05;
shot(3.5,T0(3.5),T0(4),(l,u,t)=>{const v=ez(u),k=ez((l-D3+.1)/.5);C([lp(-.4,-.15,v),lp(2.2,2.1,v),lp(5.5,4.9,v)],[.03,1.95,.2],37,lp(-.04,.02,v),1);Se(t,IN);crowd(t,'ew',0,{at:[[-2.1,1.5],[2.15,1.5],[-.1,1.8]]});
 zo({t,x:1.2,z:.0,ry:-.7,f:{e:'wide',m:l>D3?'o':'smile',by:.6,gx:-.5,gy:.3}},{});bo({t,x:-.95,z:-.1,ry:.7,R:[-1.05,.05,-.2],f:{e:l>D3?'wide':'happy',m:l>D3?'wavy':'grin',br:.8,by:.6,gx:.6,gy:.2}});fl(0,k,{rz:-.25,s:1.3});
 const h=hold(Bo,0);petals(V(h.x+.75,h.y+.55,h.z+.25),l-D3-.15);tt({t,x:lp(-.9,-.1,ez(l/.4)),y:3.45,z:.35,s:.6,ry:.2,gx:.7,gy:-.6,e:l>D3+.3?'happy':'open'})});
/* 4 : vue de dehors, il se décale */
shot(4,T0(4),T0(4.5),(l,u,t)=>{const v=ez(u),a=ez((l-.12)/.5);C([lp(11.8,10.2,v),lp(4.4,3.3,v),lp(2.6,2.2,v)],[-.6,1.5,.75],41,lp(-.05,.01,v),1);Se(t,{hide:[]});
 crowd(t,'ew',0,{at:[[-1.5,1.5],[1.6,1.6],[.1,1.7]],ry:[.9,.9,.9]});zo({t,x:-.6,z:-.2,ry:1.1,f:{e:'open',m:'flat'}});
 bo({t,x:1.6,z:lp(1.5,-.45,a),ry:lp(PI-.4,1.25,ez((l-.4)/.2)),walk:a>0&&a<1?l*24:null,L:[-.3,.3,-.6],R:[-.3,.3,-.6],f:{e:'wide',m:'teeth',by:.5}});tt({t,x:1.7,y:3.0,z:1.55,s:.9,ry:1.2,gx:.5})});
/* 4.5 : le nuage se décale aussi et se frotte à lui */
shot(4.5,T0(4.5),T0(5),(l,u,t)=>{const v=ez(u),k=ez((l-.12)/.4),h=l>.55?1:0;C([lp(-.8,-.4,v),2.2,lp(6.0,5.4,v)],[-.55,2.0,.2],38,lp(-.03,.03,v),1);Se(t,IN);crowd(t,'ew',0,{at:[[-2.3,1.5],[1.9,1.4],[.75,1.7]],ry:[.4,-.5,-.3]});zo({t,x:1.75,z:-.5,ry:-.6,f:{e:'open',m:'flat',gx:-.6}});
 bo({t,x:-1.0,z:.3,ry:.15,hz:h*(-.16+.03*Math.sin(l*16)),hy:h*.15,L:[-.1,.15,-.3],R:[-.1,.15,-.3],f:{e:h?'half':'wide',m:h?'flat':'teeth',br:.6,gx:.8,gy:-.2}});tt({t,x:lp(1.4,-.02,k),y:lp(3.0,2.25,k)+.05*Math.sin(l*16)*h,z:.45,s:.72,rz:h*.2,e:h?'happy':'open',gx:-.8})});
/* 5 : il le pousse dehors, au 4 ; vu du couloir */
const P5=wt(5,'pushed')-T0(5);
shot(5,T0(5),T0(5.5),(l,u,t)=>{const v=ez(u),q=cl((l-P5-.12)/.55),th=ez((l-P5)/.16),cd=ez((l-1.0)/.45);C([lp(-.9,-.2,v),lp(1.7,2.1,v),lp(-7.6,-8.4,v)],[0,1.75,-1.5],41,lp(.04,-.02,v),1);Se(t,{hide:['top'],door:1-cd*1});twr.visible=true;
 crowd(t,'gasp',1,{at:[[-1.7,.7],[1.75,.8],[-.75,1.5]]});zo({t,x:.72,z:.5,ry:PI-.1,f:{e:'wide',m:'o',by:.5}});
 bo({t,x:-.1,z:lp(-1.3,-1.75,th)+.5*cd,ry:PI,lean:lp(-.1,.35,th)*(1-cd),L:[lp(-.9,-1.5,th),-.1,lp(-1.3,-.05,th)],R:[lp(-.9,-1.5,th),-.1,lp(-1.3,-.05,th)],f:{e:l>1.1?'happy':'open',m:l>1.1?'grin':'teeth',br:-.5}});
 tt({t,x:lp(-.1,-.62,q),y:lp(1.35,1.05,q)+.35*Math.sin(q*PI),z:lp(-2.6,-4.6,eo(q)),s:lp(.68,.66,q),ry:PI,rz:q<1?q*6.28:0,sq:th<1?-.2:.2*dec(l-P5-.67,26,6),m:'sad',gy:.3})});
/* 5.5 : il attend au 5 */
const O5=W5-T0(5.5)-.08;
shot(5.5,T0(5.5),T0(6),(l,u,t)=>{const v=ez(u),d=bk((l-O5)/.35),e=l>O5+.75?1:0,j=ez((l-O5-1.15)/.4);C([lp(-1.5,-.95,v),lp(2.2,2.35,v),lp(6.4,5.6,v)],[lp(.1,.0,v),1.8,-1.4],39,lp(.03,-.02,v),1);Se(t,{...IN,door:cl(d)});
 zo({t,x:2.05,z:-.9,ry:-.6,f:{e:l>O5+.3?'wide':'open',m:l>O5+.3?'o':'flat',gx:-.6}});crowd(t,l>O5+.3?'gasp':'calm',0,{at:[[-2.3,1.5],[2.35,1.6],[-1.95,-.35]],ry:[1.2,-1.9,2.3]});Pz.root.visible=pizz.visible=Kd.root.visible=bowl.visible=false;
 bo({t,x:-1.05,z:.35,ry:l<O5+.2?.25:lp(.25,.55,e),hy:l<O5+.2?0:e?-.3:.75,tz:.03,...(l<O5+.2?{L:[.3,.5,-1.9],R:[.3,.5,-1.9]}:DOWN),f:{e:l<O5+.2?'happy':e?'half':'wide',m:l<O5+.2?'smile':e?'flat':'o',br:e?.5:.3,gx:e?0:.8}});
 tt({t,x:lp(.75,.45,j),y:lp(1.75,2.9,j),z:lp(-3.7,-.6,j),s:lp(1.05,.95,j),e:'happy',rz:.12*Math.sin(l*8),sq:.12*Math.abs(Math.sin(l*8))})});
/* 6 : il panique et le cache derrière quelqu'un */
const H6=wt(6,'hid')-T0(6),C6=wt(6,'closest')-T0(6);
shot(6,T0(6),T0(6.5),(l,u,t)=>{const v=ez(u),p=l<H6,g=ez((l-H6)/.35);C([lp(.4,-.5,v),lp(2.2,2.05,v),lp(-6.6,-5.7,v)],[lp(.35,-.45,ez((l-H6+.1)/.5)),1.85,.2],39,lp(-.05,.04,v)+.012*Math.sin(l*30)*(p?1:0),1);Se(t,OUT);crowd(t,'ew',1,{at:[[-2.05,1.3],[2.25,1.5],[-.5,1.8]]});
 const bx=lp(.75,-.25,g);bo({t,x:bx+(p?.07*Math.sin(l*30):0),z:lp(-.2,.1,g),ry:lp(PI+(p?.35*Math.sin(l*11):0),PI+.55,g),walk:!p&&g<1?l*26:null,L:[-1.35,-.2,-.6],R:[-1.35,-.2,-.6],f:{e:'wide',m:p?'shout':'teeth',br:.6,by:.7,gx:p?Math.sin(l*11):.6}});
 zo({t,x:-1.35,z:.15,ry:PI+.35,L:[-.5,0,-1.1],f:blink(t,{e:'open',m:'smile',gx:.4})},{wob:Math.sin(l*16)*.5});
 const m=mid(Bo),q=ez((l-C6)/.35);tt({t,x:lp(m.x-.05,-1.65,q),y:lp(m.y+.12,1.95,q)+.5*Math.sin(q*PI),z:lp(m.z-.4,.95,q),s:lp(.8,.85,q),ry:PI,m:'sad',e:'open',sq:.1*Math.sin(l*24)})});
/* 6.5 : la flèche sur Zoé */
const Z6=wt(6.5,'zoe')-T0(6.5);
shot(6.5,T0(6.5),T0(7),(l,u,t)=>{const v=ez(u),a=bk((l-Z6+.12)/.3),r=ez((l-Z6+.4)/.35);C([lp(-.9,-1.0,v),lp(2.3,2.25,v),lp(-5.4,-4.7,v)],[lp(-.5,-.9,r),lp(1.9,2.3,r),.3],lp(38,39,v),lp(-.02,.03,v),1);Se(t,OUT);crowd(t,l>Z6?'gasp':'calm',1,{at:[[-2.15,1.4],[2.25,1.5],[-.35,1.8]],ry:[-.5,.6,.4]});
 bo({t,x:.35,z:.45,ry:PI+.35,hy:.2,L:[.4,.4,-1.0],R:[.4,.4,-1.0],f:{e:l>Z6?'wide':'happy',m:l>Z6?'o':'smile',br:.6,by:.7,gx:.8,gy:-.2}});zo({t,x:-1.05,z:.25,ry:PI+.05,hx:l>Z6+.35?-.12:0,f:{e:l>Z6?'wide':'open',m:l>Z6?'o':'smile',by:.6,gy:l>Z6+.3?-.9:0}},{});
 tt({t,x:-1.05,y:lp(1.9,3.72,ez((l-Z6+.4)/.35)),z:lp(1.0,.3,r),s:.92,ar:a,an:-Q,ry:PI,sq:.2*dec(l-Z6,26,6)})});
/* 7 : tout le monde la fixe, elle rougit */
const R7=wt(7,'her',1)-T0(7);
shot(7,T0(7),T0(8),(l,u,t)=>{const v=ez(l/R7);if(l<R7-.05){C([lp(-.3,.15,v),lp(3.3,3.0,v),lp(7.4,6.8,v)],[.15,1.45,-.1],39,lp(.04,-.01,v),1);Se(t,IN);const g=ez((l-.2)/.3);
  crowd(t,'stare',0,{at:[[-1.65,.75],[1.95,.95],[.35,1.65]],ry:[lp(.3,1.15,g),lp(-.3,-1.1,g),0],a:{lean:.2*g},b:{lean:.2*g}});bo({t,x:-1.35,z:.95,ry:.75,L:[-1.7,-.55,-1.4],R:[-1.7,-.55,-1.4],f:{e:'wide',m:'wavy',br:.9,by:.6,gx:.7}});
  zo({t,x:.3,z:.35,ry:.02,s:.93*(1-.06*g),L:[-.6,-.1,-1.4],R:[-.6,-.1,-1.4],hx:.1,f:{e:'wide',m:'flat',br:.9,by:.4,gx:Math.sin(l*7)}},{red:.15});tt({t,x:.3,y:3.5,z:.3,s:.85,ar:1,an:-Q});return}
 const d=l-R7+.05,k=ez(d/.85),w=ez(d/1.4);C([lp(.35,.2,w),lp(2.15,2.1,w),lp(4.0,3.3,w)],[.3,2.12,.35],37,lp(-.03,.02,w),1);Se(t,IN);crowd(t,'stare',0,{at:[[-1.2,.75],[1.75,.95],[.4,1.75]],ry:[1.0,-1.0,0]});
 zo({t,x:.3,z:.35,L:[-1.0,-.2,-1.4],R:[-1.0,-.2,-1.4],hx:.12*k,hz:.03*Math.sin(d*30)*k,f:{e:d>.9?'closed':'wide',m:'wavy',br:1,by:.3,wet:k>.8,bl:.28+.5*k}},{red:k*.95});if(k>.6)for(let i=0;i<8;i++){const m=dust[i*2+1],q=(t*1.1+i/8)%1;m.visible=true;m.position.set(.3+(i%2?1:-1)*(.62+q*.35),2.2+q*.9,.3);m.scale.setScalar(.12*Math.sin(q*PI))}});
/* 8 : il suffit de se taire */
shot(8,T0(8),T0(9),(l,u,t)=>{const v=ez(u);C([lp(.75,.45,v),2.15,lp(-4.1,-3.2,v)],[.12,2.05,.2],37,lp(.05,-.01,v),1);Se(t,OUT);crowd(t,'stare',1,{at:[[-.6,1.9],[2.3,1.7],[2.1,.6]],ry:[-.7,.3,.9]});Kd.root.visible=bowl.visible=false;
 zo({t,x:-.8,z:1.45,ry:PI+.1,hx:.35,L:[-.6,-.1,-1.4],R:[-.6,-.1,-1.4],f:{e:'half',m:'sad',br:1,wet:1}},{red:.8});tt({t,x:-.8,y:3.5,z:1.4,s:.7,ar:1,an:-Q,ry:PI});
 bo({t,x:.55,z:-.1,ry:PI-.05,hz:.02*Math.sin(l*34),L:[-1.2,.42,-1.75],R:[-1.2,.42,-1.75],f:{e:l>.7&&l<1.5?'wide':'open',m:'wavy',br:1,by:.4,gx:l>.7&&l<1.5?.9:0}});Bo.arms.forEach(a=>a.a.rotation.x+=.02*Math.sin(l*30));sweatOn(Bo,t)});
/* 9 : « it was me ! » */
const M9=wt(9,'it')-T0(9);
shot(9,T0(9),T0(10),(l,u,t)=>{const k=bk((l-M9)/.25),j=cl((l-M9+.05)/.45),q=ez((l-M9-.25)/.35),v=eo((l-M9)/.5);C([lp(1.2,.2,v),lp(2.7,1.55,v),lp(7.0,5.5,v)],[lp(.1,.0,v),lp(1.7,2.05,v),.3],40,lp(-.03,.05,v)+.02*dec(l-M9,40,5),1);Se(t,IN);crowd(t,l>M9+.1?'gasp':'stare',0,{at:[[-1.95,1.1],[2.45,1.5],[-.75,1.75]],ry:[.5,-.6,.2]});
 zo({t,x:1.35,z:-.5,ry:-.5,f:{e:l>M9?'wide':'closed',m:l>M9?'o':'sad',br:.7,by:.5,gx:-.7}},{red:.8-.5*q});
 bo({t,x:lp(-1.0,-.05,ez(l/M9)),y:.55*Math.sin(j*PI),z:lp(.2,.75,ez(l/M9)),ry:.05,walk:l<M9?l*22:null,L:mix(DOWN.L,[-2.85,-.55,-.05],k),R:mix(DOWN.R,[-2.85,-.55,-.05],k),br:.08*dec(l-M9-.4,26,6),f:{e:l>M9+.75?'closed':'wide',m:l>M9?'shout':'teeth',br:l>M9?.5:-.3,by:.7}});
 tt({t,x:lp(1.35,-.05,q),y:lp(3.4,3.62,q)+.5*Math.sin(q*PI),z:lp(-.5,.6,q),s:.9,ar:q<.1||q>.9?1:.2,an:-Q,sq:.2*dec(l-M9-.6,26,6)})});
/* 10 : même le poisson rouge s'écarte */
const G10=wt(10,'goldfish')-T0(10);
shot(10,T0(10),T0(11),(l,u,t)=>{const v=ez(u),g=ez((l-G10)/.4),b=ez(l/.35);C([lp(.1,.3,v),lp(2.1,1.95,v),lp(7.0,6.1,v)],[lp(.05,.2,v),lp(1.75,1.7,v),0],41,lp(.03,-.02,v),1);Se(t,IN);
 bs({t,x:lp(1.2,1.85,b),z:-1.45,ry:-.55,lean:-.15,...NO,f:{e:'wide',m:'wavy',br:.7,by:.7,gx:-.8}});pz({t,x:lp(1.6,2.35,b),z:-.35,ry:-.6,lean:-.12,f:{e:'wide',m:'o',br:.6,by:.8,gx:-.8}});
 kd({t,x:lp(.8,1.0,b),z:.95,ry:-.35,f:{e:'wide',m:'wavy',br:.7,by:.6,gx:-.8}},{bs:1.05,br:0,fx:lp(-.85,1.15,g),fd:l<G10-.05?PI:0});
 zo({t,x:.25,z:-1.5,ry:-.35,f:{e:'open',m:'flat',br:.6,by:.5,gx:-.6}},{red:.2});
 bo({t,x:-.95,z:.1,ry:.25,hz:-.12,L:[0,.12,-.2],R:[0,.12,-.2],lean:.06,f:{e:l>.9?'closed':'half',m:'sad',br:1,gx:.4}});fl(0,1,{rz:.5,s:1.0,mir:1});tt({t,x:-.35,y:2.7+.05*Math.sin(l*6),z:.3,s:.7,rz:.2,e:'happy'})});
/* 11 : elle se penche vers lui */
const A11=wt(11,'leaned')-T0(11)-.15,N11=wt(11,'not')-T0(11);
shot(11,T0(11),T0(11.5),(l,u,t)=>{const v=ez(u),k=ez((l-A11)/.45);C([lp(.3,.0,v),2.3,lp(-5.3,-4.4,v)],[lp(.1,-.05,v),2.15,.3],38,lp(-.03,.02,v),1);Se(t,OUT);crowd(t,'ew',1,{at:[[2.2,1.5],[2.65,.4],[1.6,1.9]],ry:[.5,.7,.4]});Pz.root.visible=pizz.visible=false;
 zo({t,x:lp(-1.75,-.68,k),z:.45,ry:PI-.3*k,tz:.0,rz:.1*k,walk:k>0&&k<1?l*18:null,R:DOWN.R,L:k>.6?[-1.9,-.35,-1.2]:DOWN.L,f:{e:'half',m:l>N11?talk(l,'o','smile'):'smile',gx:-.7,br:.2}},{red:.3,wob:Math.sin(l*20)});
 bo({t,x:.62,z:.35,ry:PI,hz:.06,hy:-.1*k,f:{e:l>N11+.45?'wide':'half',m:l>N11+.45?'o':'sad',br:.7,by:l>N11+.4?.8:0,gx:l>N11?.9:0}});tt({t,x:1.35,y:3.3,z:.75,s:.7,ry:PI,gx:.6})});
/* 11.5 : sous le chapeau */
const H11=wt(11.5,'lifted')-T0(11.5)+.05,HT=wt(11.5,'hat')-T0(11.5);
shot(11.5,T0(11.5),T0(12),(l,u,t)=>{const v=ez(l/1.4),k=bk((l-H11)/.32),pk=bk((l-HT+.05)/.35),lg=l>HT+.75?1:0;C([lp(-.55,.05,v),lp(2.4,2.5,v),lp(6.4,6.6,v)],[.08,lp(2.1,2.45,v),.1],41,lp(-.03,.03,v),1);Se(t,IN);crowd(t,'gasp',0,{at:[[-2.15,1.4],[2.2,1.5],[-.4,1.8]],ry:[.3,-.4,.1]});
 zo({t,x:.68,z:.2,ry:-.22,hop:lg*.05*Math.abs(Math.sin(l*13)),L:[-2.7*cl(k),.3-.9*cl(k),-.35],R:lg?[-1.6,-.5,-1.4]:DOWN.R,f:{e:lg?'happy':'half',m:lg?'open':'teeth',br:.4,gx:-.6}},{red:.4*(1-lg*.6),lift:l<H11?0:k});
 const h=V(-.05,1.2,.1);Zo.head.localToWorld(h);if(l>H11)t2({t,x:h.x,y:h.y+.12+.55*pk,z:h.z+.1,s:.62*Math.max(.3,pk),gx:-.6,e:lg?'happy':'open',sq:.3*dec(l-HT,26,6),rz:.1*Math.sin(l*7)});
 bo({t,x:-.95,z:.25,ry:.4,hop:lg*.05*Math.abs(Math.sin(l*13+1)),L:lg?[-.5,.2,-1.5]:DOWN.L,hx:lg?-.15:-.05,f:{e:lg?'happy':l>HT?'wide':'open',m:lg?'open':l>HT?'o':'flat',by:.8,gx:.7,gy:l>HT?-.4:0}});tt({t,x:-1.05,y:3.45,z:-.3,s:.6,e:l>HT?'happy':'open',gx:.8})});
/* 12 : les deux nuages copinent, vue de dehors */
shot(12,T0(12),T0(13),(l,u,t)=>{const v=ez(u),a=t*3.2;C([lp(-9.2,-7.2,v),lp(4.4,3.2,v),lp(9.6,8.2,v)],[lp(.3,.0,v),1.75,.2],40,lp(.05,-.02,v),1);Se(t,{hide:[]});crowd(t,'ew',0,{at:[[1.9,1.5],[2.2,.6],[1.35,1.75]],ry:[-.6,-.7,-.5]});
 bo({t,x:-1.35,z:1.0,ry:-.5,hop:.07*Math.abs(Math.sin(l*8)),L:[-2.75,-.5+.25*Math.sin(l*12),-.2],f:{e:'happy',m:'open'}});zo({t,x:-.05,z:1.05,ry:-.45,hop:.07*Math.abs(Math.sin(l*8+1)),R:[-2.75,-.5+.25*Math.sin(l*12+1),-.2],f:{e:'happy',m:'open'}});
 tt({t,x:-.75+.95*Math.cos(a),y:3.25+.25*Math.sin(a*2),z:.9+.5*Math.sin(a),s:.62,ry:-.5,e:'happy'});t2({t,x:-.75-.95*Math.cos(a),y:3.25-.25*Math.sin(a*2),z:.9-.5*Math.sin(a),s:.5,ry:-.5,e:'happy'})});
/* 13 : coffee ? */
const K13=wt(13,'coffee')-T0(13);
shot(13,T0(13),T0(14),(l,u,t)=>{const v=ez(u),g=ez((l-.35)/.35);C([lp(-.1,.1,v),2.15,lp(-5.6,-4.9,v)],[0,1.95,.3],38,lp(.03,-.02,v),1);Se(t,OUT);crowd(t,'grin',1,{at:[[-2.0,1.6],[2.05,1.6],[-.05,1.95]]});bs({t,x:2.0,z:1.6,ry:PI+.2,...HUG,f:{e:'wide',m:'smile',by:.6}});
 bo({t,x:.85,z:.2,ry:PI+.6,L:mix([.2,.1,-.5],[-1.0,.1,-.2],g),lean:.05*g,f:{e:'open',m:l>K13?talk(l,'open','grin'):'smile',br:.9,by:.5,gx:.6}});fl(1,1,{rz:.35,s:1.1,mir:1});zo({t,x:-.9,z:.25,ry:PI-.5,f:{e:'wide',m:l>K13+.1?'o':'smile',by:.7,gx:-.6,gy:.2}},{red:.15});tt({t,x:1.7,y:3.3,z:.8,s:.6,ry:PI,gx:-.6});t2({t,x:-1.7,y:3.5,z:.8,s:.5,ry:PI,gx:.6})});
/* 14 : 9 ou 10 ? le doigt hésite */
const N9=wt(14,'nine')-T0(14),N10=wt(14,'ten')-T0(14),TE=TM.lines[TM.lines.length-1].end-T0(14);
const ZV=v=>{Zo.head.visible=v;Zo.legs.forEach(q=>q.visible=v);Zo.arms[1].a.visible=v;Zo.tor.children.forEach(q=>{if(q.isMesh)q.visible=v});Zo.root.children.forEach(q=>{if(q.isMesh)q.visible=v})};
const hand=(x,y,z)=>{zo({t:0,x:0,y:0,z:0,s:1.05,ry:PI+.55,R:[-1.95,0,-.1],f:{e:'none'}});ZV(false);Zo.root.updateMatrixWorld(true);const c=Zo.arms[0];c.e.updateWorldMatrix(true,false);const q=V(.105,-.74,.02).applyMatrix4(c.e.matrixWorld);Zo.root.position.set(x-q.x,y-q.y,z-q.z);Zo.pr.visible=true};
shot(14,T0(14),TM.dur+.1,(l,u,t)=>{ZV(true);const A=TE+.15,B0=A+1.25,X=2.0,Y=1.95,ZP=-2.12+.0;
 if(l>A&&l<B0){const d=l-A,v=ez(d/1.25);C([lp(.35,.15,v),2.15,lp(5.3,4.6,v)],[.2,2.05,.0],39,lp(-.02,.03,v),1);Se(t,IN);crowd(t,'gasp',0,{at:[[-1.7,1.5],[1.95,1.55],[.1,1.75]],ry:[.4,-.3,.1]});
  bo({t,x:-.9,z:.25,ry:.45,...HUG,hx:.03,tz:.02*Math.sin(d*28),f:{e:'wide',m:'wavy',br:1,by:.8,gx:.8}});fl(0,1,{rz:.45,s:1.0,mir:1});zo({t,x:.95,z:.3,ry:.3,R:[-1.2,-.05,-.3],hx:.12,f:{e:'half',m:'smile',br:.2,gx:d<.6?-.9:.5,gy:.4}},{red:.12});tt({t,x:-1.45,y:3.35,z:-.3,s:.6,gx:.6});t2({t,x:1.5,y:3.6,z:-.3,s:.5,gx:-.6});return}
 const e=l<=A?0:1,d=e?l-B0:l,v=e?ez(d/1.7):ez(l/A);
 C(e?[lp(X-1.0,X-.5,v),lp(Y+.55,Y+.25,v),lp(1.75,1.2,v)]:[lp(X-1.1,X-.35,v),lp(Y+.5,Y+.15,v),lp(3.0,2.0,v)],[X-(e?.02:.03),Y+.02,ZP],e?40:39,e?lp(.05,0,v):lp(-.04,0,v),1);Se(t,{hide:['front','top','right'],x:X,z:-1});put(pan,X,Y,ZP+.1,0,1);
 const a=l>N10-.05&&l<A?10:l>N9-.05&&l<A?9:0;const s=e?Math.sin(d*4.6):0;pan.lit(e?(s>0?10:9):a);
 if(e){const f=ez(d/.35),n=ez((d-.5)/1.3);hand(X-.4+.04*Math.sin(d*7),Y+.09+.52*s*(1-.1*n),ZP+lp(1.5,lp(.62,.4,n),f))}});
