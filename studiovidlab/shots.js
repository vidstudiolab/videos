duM.forEach((m,i)=>{m.color.set(i?'#fff0dc':'#fffaf0');m.emissive.set('#ffffff');m.emissiveIntensity=.15});
let FLS=0,SPL=null;const CY={};
const talk=(t,a='open',b='o')=>t%.24<.14?a:b;
const dec=(x,w=50,d=8)=>x>0?Math.sin(x*w)*Math.exp(-x*d):0;
const PI=Math.PI,Q=PI/2,DOWN={L:[0,.08,-.15],R:[0,.08,-.15]};
const LP=(a,b,u)=>[0,1,2,3,4].map(i=>lp(a[i]||0,b[i]||0,u));
const P=(c,p)=>{c.pose({...DOWN,...p,f:(p.t||0)<1||p.nbk?p.f||{}:blink(p.t||0,p.f||{})});c.ptr.visible=c.pr.visible=false;c.kn.forEach(k=>{k.visible=!!p.kn;k.rotation.x=1.5+(p.kx||0)});c.legs.forEach((l,i)=>{l.visible=!p.nl;l.children[1].visible=l.children[2].visible=!p.kn;if(p.lg)l.rotation.x=p.lg[i];l.rotation.z=(p.sp||0)*(i?1:-1)});return c};
const UP=[-2.95,-.3,-.05],JOY={e:'happy',m:'open',by:.5},YELL={e:'wide',m:'yell',br:.6,by:.7};
/* lissage des poses (plan-séquence : pas de coupe pour cacher un changement de pose). fn(t) donne les réglages, h = demi-fenêtre en secondes */
const smo=(fn,t,h)=>{const c=fn(t);if(h<.005)return c;const o={...c},N=4,S=[];for(let i=-N;i<=N;i++)S.push(fn(t+h*i/N)||c);const av=f=>S.reduce((a,p)=>a+f(p),0)/S.length;
 for(const k of['x','y','z','ry','rx','rz','hx','hy','hz','lean','hop','sp','tw'])o[k]=av(p=>p[k]||0);
 for(const k of['L','R'])if(S.every(p=>p[k]))o[k]=[0,1,2,3,4].map(i=>av(p=>p[k][i]||0));if(S.some(p=>p.lg)&&c.walk==null)o.lg=[0,1].map(i=>av(p=>p.lg?p.lg[i]:0));return o};
/* k(t,a,b) : 0 à 1 entre a et b, adouci */
const k01=(t,a,b)=>ez((t-a)/(b-a)),on=(t,a,b)=>t>=a&&t<b;
/* chemin de la file : s=0 au seuil, négatif dehors (arrive de la gauche), positif dedans */
const walkP=s=>{const r=1.6,A=r*Q;if(s<-1-A){return[-r+(s+1+A),1+r,Q]}if(s<-1){const a=(-1-s)/r;return[-r+r*Math.cos(a),1+r*Math.sin(a),PI-a]}if(s<2.3)return[0,-s,PI];if(s<2.3+A){const a=(s-2.3)/r;return[-r+r*Math.cos(a),-2.3-r*Math.sin(a),PI+a]}return[-r-(s-2.3-A),-3.9,PI+Q]};
/* distance parcourue par la file : ruée, puis marche */
const SPD=t=>t<.22?1.5:t<1.2?lp(8.5,8,(t-.22)):lp(8,2.05,ez((t-1.2)/.6)),DT=[0];for(let i=1;i<60*48;i++)DT.push(DT[i-1]+SPD((i-.5)/60)/60);const Dq=t=>{const i=Math.max(0,t)*60,j=Math.floor(i);return lp(DT[j],DT[j+1],i-j)};
const TS=wt(6,'soccer')+.35,TW=wt(6.3,'wedding')+.15,TH=wt(6.6,'horse')+.3,TL=T0(8)-.95;
const dS=Dq(TS)+1.2,dW=Dq(TW)+1.2,dH=Dq(TH)+1.2,dL=Dq(TL),QU=[];
{seed(5);let d=1.35,k=0;const push=(v,d,o,s=1)=>QU.push({v,d,o,s,p:rr(0,6)});
 while(d<dL+46){const near=d>dS-1.9&&d<dH+3.0;if(!near)push([0,3,6,1,4,7,2,5][k%8],d,(k%2?1:-1)*rr(.05,.3),rr(.9,1.06));k++;d+=d<12?rr(.5,.62):rr(.72,.9);if(d>dL-.3&&d<dL+.5)QU.L=QU.length}
 for(let i=0;i<7;i++)push(8+i%2,dS-1.4+i*.52,i%2?.34:-.34,.97);
 push(10,dW-.55,.0,1);push(11,dW+.25,.0,1.03);push(12,dW+1.0,.34,1);push(13,dW+1.15,-.34,1)}
const SPEC=QU.length-11;
const queue=t=>{FK.forEach(f=>f.begin());const D=Dq(t),fast=SPD(t)>4;QU.forEach((q,i)=>{const s=D-q.d;if(s>8||s<-75)return;if(i<SPEC&&q.d>dL&&t>6.3)return;const[x,z,r]=walkP(s),c=Math.cos(r),n=Math.sin(r);let o=q.o*(s>-1.5&&s<1?.45:1);const run=i>=SPEC&&i<SPEC+7;
  FK[q.v].add1({x:x+c*o,z:z-n*o,ry:r,s:q.s,walk:q.p+(fast?t*24:D*3.3*(run?1.5:1)),wa:fast?1.3:run?1.25:.85,hop:fast?.12*Math.abs(Math.sin(t*16+q.p)):run?.1*Math.abs(Math.sin(t*9+i)):0,lean:fast?.22:run?.1:0,...(fast?{L:[-2.2+.5*Math.sin(t*22+q.p),.3],R:[-2.2-.5*Math.sin(t*22+q.p),.3]}:{})})});
 // visages contre la vitrine de gauche
 const SQ=[[-4.2,-.6,0,2],[-1.8,-.62,0,5],[-3.0,-.6,0,7],[-3.6,-.95,.75,1],[-2.3,-.95,.8,6],[-4.3,-1.2,1.1,3],[-1.7,-1.2,1.2,0],[-3.0,-1.1,1.5,4]];if(t>6&&t<XR)SQ.forEach(([x,z,y,v],i)=>{const a=k01(t,8.5+i*1.35,9.1+i*1.35);if(a>0)FK[v].add1({x:x+.03*Math.sin(t*3+i),y:y-1.4*(1-a),z:z-.3*(1-a),ry:.1*Math.sin(t*1.3+i),s:.98,rz:.12*Math.sin(i*2.1),L:[-2.5,.25],R:[-2.5,.25]})})};
/* fin : toute la boulangerie ressort en courant vers la porte de maman */
const XR=T0(15)-.1;
const exitRun=t=>{const e=1.5+(t-XR)*2.55;if(t<XR)return;for(let i=0;i<74;i++){const s=e-1.2-i*.155+.9*((i*7)%5)/5,o=((i*37)%19)/19;if(s<-1.4)continue;const z=1.7+o*2.3,k=cl((s-1.2)/3);let x,zz,r;if(s<1.3){x=((i%3)-1)*.32;zz=s*1.1;r=0}else{x=(s-1.3)*1.05+((i%3)-1)*.32;zz=lp(1.43,z,k);r=lp(.5,Q-.05,k)}const g=t*19+i*1.7;
  FK[i%14].add1({x,z:zz,ry:r,s:1,walk:g,wa:1.25,hop:.13*Math.abs(Math.sin(g*.7)),lean:.2,L:i%3?[-2.6+.4*Math.sin(g),.35]:[-1.2,.1],R:i%3===1?[-1.3,.1]:[-2.6-.4*Math.sin(g),.35]})}};
/* caméra : un seul plan, sans coupe. [instant, position, regard, champ vertical] */
const c8=T0(8),c9=T0(9),c10=T0(10),hur=wt(10,'hurry'),c11=T0(11),c12=T0(12),tk=wt(12,'takes'),c13=T0(13),c135=T0(13.5),c14=T0(14),c15=T0(15),Df=TM.dur;
const KY=[[-.35,[-1.4,5.2,9.0],[1.6,1.6,1.2],50],[0,[-.6,4.5,9.0],[1.75,1.6,1.2],47],[.55,[1.9,2.7,8.9],[2.2,1.45,1.2],46],[1.1,[3.6,1.9,8.5],[2.2,1.45,1.0],46],[1.8,[4.3,1.9,8.0],[2.1,1.6,.9],46],[T0(3)-.1,[4.9,2.0,7.6],[2.3,1.7,.6],46],[wt(3,'cake'),[3.9,2.0,8.4],[2.65,1.75,.3],46],[T0(4)-.3,[3.6,2.0,8.0],[2.6,1.8,.3],45],[T0(4)+.7,[2.9,2.0,7.0],[1.7,1.65,1.3],44],[T0(5)-.35,[3.2,2.1,7.0],[1.5,1.7,1.3],45],[T0(5)+.7,[6.9,3.0,7.0],[-1.7,1.9,1.4],60],[T0(5.5)+.55,[6.5,2.9,7.3],[-1.2,1.8,1.4],58],[T0(6),[4.6,2.2,8.6],[.9,1.6,1.2],48],[T0(6.6)-.2,[3.6,2.0,8.6],[.75,1.6,1.3],47],[TH+.5,[3.3,2.0,9.0],[1.0,1.8,1.0],47],[T0(7)+.1,[3.9,1.8,8.4],[2.3,1.5,.6],46],[T0(7.5)-.2,[4.4,1.7,7.9],[2.75,1.55,.4],46],[T0(7.5)+1,[4.3,1.6,7.5],[2.8,1.5,.4],46],[c8-.1,[4.4,2.5,9.0],[1.5,1.5,1.2],48],[c8+1.1,[4.6,2.9,9.8],[.7,1.6,1.4],50],[c9+.05,[3.8,2.6,8.4],[.6,1.6,1.9],49],[c9+1.3,[1.9,2.5,5.8],[-8,1.4,2.6],40],[c10+.2,[-2.6,2.1,5.3],[-13,1.3,2.6],38],[hur,[-4.6,1.9,5.9],[-11.2,1.35,2.5],42],[hur+1.0,[-1.0,2.0,7.0],[-7.3,1.4,2.3],46],[c11+.35,[3.0,1.9,7.6],[1.9,1.6,1.3],45],[c12-.3,[3.7,1.9,7.8],[2.4,1.65,.8],45],[tk,[3.8,1.95,8.0],[2.75,1.75,.2],45],[c12+1.9,[3.7,1.9,7.8],[2.6,1.7,.3],45],[c13+.1,[2.9,2.0,8.6],[1.5,1.5,1.3],46],[c13+1.5,[2.5,2.0,10.0],[2.1,1.5,2.2],45],[c135+.4,[2.3,1.9,9.8],[2.2,1.55,2.5],44],[c14-.5,[2.5,1.9,9.8],[2.35,1.6,2.5],45],[c14,[3.8,2.0,10.2],[3.7,1.7,2.4],46],[c14+.6,[7.2,2.3,11.2],[6.9,2.1,1.9],48],[c14+1.4,[10.4,2.6,11.6],[10.5,2.9,1.5],49],[c14+2.1,[12.4,2.5,10.8],[12.3,2.7,1.5],48],[c15-.1,[13.7,2.3,9.8],[12.5,2.0,1.5],47],[c15+.65,[16.7,2.5,7.6],[12.0,1.7,1.7],49],[c15+1.5,[18.2,2.9,5.2],[10.3,1.65,2.15],57],[Df+.2,[17.4,2.6,4.7],[10.9,1.7,1.95],56]].map(([t,a,b,f])=>[t,...a,...b,f]);
const camAt=t=>{let i=0;while(i<KY.length-2&&t>=KY[i+1][0])i++;const a=KY[i],b=KY[i+1],h=b[0]-a[0],u=cl((t-a[0])/h),tg=j=>{const p=KY[Math.max(0,j-1)],n=KY[Math.min(KY.length-1,j+1)];return(c)=>{const q=KY[j];if(j===0||j===KY.length-1)return(n[c]-p[c])/(n[0]-p[0]);const d0=(q[c]-p[c])/(q[0]-p[0]),d1=(n[c]-q[c])/(n[0]-q[0]);return d0*d1<=0?0:2*d0*d1/(d0+d1)}},m0=tg(i),m1=tg(i+1),u2=u*u,u3=u2*u;return[1,2,3,4,5,6,7].map(c=>(2*u3-3*u2+1)*a[c]+(u3-2*u2+u)*h*m0(c)+(-2*u3+3*u2)*b[c]+(u3-u2)*h*m1(c))};
/* instants du héros */
const PL=.26,FL=1.28,LD=1.62,FT=wt(7,'foot')-.15,SLP=T0(7.5)+1.15,UPB=SLP+.75,STEP=c8+1.35,BACK=c11-.55,GIVE=wt(13.5,'busy')+.55,RUN=c14-.35,ARR=c14+2.15,OPN=ARR+.1;
const A0=1.78;
const dA=t=>t<PL?lp(.75,1.7,ez(t/PL)):t<LD?1.7+.5*Math.sin(cl((t-PL)/(LD-PL))*PI)+.12*dec(t-PL,30,3):t<SLP?A0+.05*dec(t-LD,24,5)+.02*Math.sin(t*5):t<UPB?A0-.55*Math.sin(cl((t-SLP)/(UPB-SLP))*PI):t<c13+1.9?A0:lp(A0,.25,k01(t,c13+1.9,c13+3.2));
const dB=t=>lp(0,A0,bk(cl((t-OPN)/.35)))-.95*k01(t,Df-.75,Df+.15);
const HX=t=>{const v=D1.tip(dA(t));return[v.x+.7,v.z+.12]};
const lp5=h=>LP([-1.15,.18,-.55],[-.72,.42,-.62],h);const SAD={e:'open',m:'sad',br:1,by:.2},HOLDR=[-.55,.95,-.55];
let Hp=V(0,0,0);
function hero(t){const h=t<LD?0:Math.min(.1,(t-LD),Math.abs(t-SLP)<.35?.03:.1,t>ARR-.2&&t<ARR+.1?.06:.1),p=smo(heroP,t,h);P(He,{...p,t});Hp.set(p.x,p.y||0,p.z)}
function heroP(t){const a=dA(t),tip=D1.tip(a),[hx,hz]=HX(t),g=p=>p;
 if(t<PL){const u=ez(t/PL);return g({x:tip.x+.75,z:tip.z+.35,ry:-.75,rz:-.3*u,rx:-.1,L:LP([-1.6,-.5,-.2],[-1.9,.9,-.1],u),R:[-1.35,.35,-.25],lg:[-.5*u,.5*u],f:{...YELL,m:'o'}})}
 if(t<FL){const u=(t-PL),e=ez(u/.16),w=Math.sin(u*25),zr=lp(-.3,1.5,e)+.13*w;const R2=2.42,cx=Math.sin(-zr),cy=Math.cos(zr);// mains accrochées à la poignée
  const y=1.62+.14*Math.sin(u*17);return g({x:tip.x-cx*R2,y:Math.max(.05,y-cy*R2),z:tip.z+.22,rz:zr,ry:.12*w,L:[-3.0,.12,-.05],R:[-3.0,.12,-.05],lg:[.5*Math.sin(u*31),-.5*Math.sin(u*31)],sp:.16,hz:.12*w,f:{...YELL,mh:1.15}})}
 if(t<LD){const u=ez((t-FL)/(LD-FL));return g({x:lp(tip.x+2.35,hx,u),y:lp(1.45,0,u*u),z:lp(tip.z+.22,hz,u),rz:lp(1.5,0,u),L:LP([-2.95,-.32,-.05],[-.6,.9,-.3],u),R:LP([-2.95,-.32,-.05],HOLDR,u),f:{...YELL,mh:.9}})}
 const base={x:hx,z:hz,ry:-.3,R:HOLDR,L:[-.15,.15,-.3]};
 if(t<T0(3)-.1){const u=t-LD;return g({...base,hop:-.16*Math.abs(dec(u,12,5)),ry:-.1,hy:lp(.15,-.15+.25*Math.sin(u*5),ez(u/.4)),lean:.06,L:LP([-.6,.9,-.3],[-2.45,-.8,-.3],ez(u/.3)),f:{e:'wide',m:u<1?'yell':'wavy',mh:.6,br:.9,by:.6,gx:-.8}})}
 if(t<T0(4)-.15){const u=k01(t,T0(3)-.1,T0(3)+.3),l=t>wt(3,'last')?1:0;return g({...base,ry:lp(-.3,.25,u),hy:lp(-.5,.45+.25*Math.sin(t*2),u),L:LP([-.15,.15,-.3],[-1.1,.95,-.05],u),f:{e:l?'wide':'open',m:l?'yell':'sad',mh:.6,br:1,by:.4,gx:.7*u}})}
 if(t<T0(5)-.1){const r=wt(4,'rude'),lt=Math.sin(cl((t-wt(4,'just'))/(r-wt(4,'just')-.05))*PI),b=t>r-.1;return g({...base,R:LP(HOLDR,[-1.1,1.1,-.9],lt),hy:-.12+(b?.28*Math.sin((t-r)*15)*Math.exp(-(t-r)*2):0),L:[-.15,.15,-.3],f:b?{e:'wide',m:'grin',by:.5,br:.5,gx:-.8}:{e:lt>.4?'half':'open',m:'flat',gx:-.8*(1-lt)+.5*lt,br:.3}})}
 if(t<T0(5.5)-.1)return g({...base,ry:-.05,hy:.2,hx:.16*Math.max(0,Math.sin(t*7.5)),L:[-2.45,-.75-.2*Math.sin(t*11),-.25],f:{e:'happy',m:'grin'}});
 if(t<T0(6)-.1){const o=.5+.5*Math.sin((t-T0(5.5))*6.5);return g({...base,ry:-.15,lean:.12,hy:.18+.3*Math.sin((t-T0(5.5))*3),L:LP([-1.25,-.5,-.5],[-1.15,-1.0,-.05],o),f:{e:'wide',m:o>.5?'sad':'o',br:1,by:.4,gx:-.7}})}
 if(t<T0(6.6)-.1){const j=on(t,TS-.8,TS+1)?Math.abs(Math.sin(t*9)):0;return g({...base,ry:-.25,hy:-.2+.3*Math.sin(t*4),tw:.1*Math.sin(t*9)*(j?1:0),L:[-.35-.15*j,.3,-.9],hop:.05*j,f:{e:t>TW-.3?'wide':'open',m:t>TW-.3?'o':'wavy',br:.5,by:.4,gx:-.8}})}
 if(t<FT-.35)return g({...base,x:hx+.12*k01(t,TH-.5,TH),ry:-.35,hy:lp(-.55,.25,k01(t,TH+.55,TH+.85)),hx:-.15*(1-k01(t,TH+.5,TH+.8)),f:t>TH+.65?{e:'half',m:'flat',gx:.2}:{e:'wide',m:'flat',gx:-.9,gy:-.5,by:.5}});
 if(t<UPB){const u=k01(t,FT-.35,FT+.1),v=k01(t,T0(7.5)-.45,T0(7.5)+.3),f=k01(t,SLP,SLP+.16),b=k01(t,UPB-.32,UPB),w=Math.sin(t*21)*v*(1-f),rz=lp(lp(0,-.5,u),-.86,v);
  return g({x:lp(lp(hx,1.22,u),hx,b),y:lp(.1*u+.12*v,-.02,f)*(1-b)+.3*f*(1-b),z:lp(lp(hz,.72,u),hz,b),rz:lp(lp(rz,-1.5,f),0,b)+.02*w,ry:lp(-.3*(1-u),-.3,b),sp:.42*u*(1-f),lg:[.0,.15*w],L:LP(LP([-.3,.2,-.3],[-2.85+.12*w,-.15+.1*w,-.05],u),[-.4,.9,-.3],b),R:LP(LP(HOLDR,[-2.9-.12*w,-.2+.1*w,-.05],u),HOLDR,b),hz:.28*v*(1-f),hy:.3*v*(1-f),f:f>0?{e:'closed',m:'teeth',br:.7}:v>.5?{e:'wide',m:'teeth',gx:.8,br:.8,by:.4,bl:.7}:{e:'open',m:'wavy',gx:.8,br:.4}})}
 if(t<c9-.05){const s=k01(t,c8+.1,c8+.5),j=k01(t,c8+1.0,c8+1.2)*(1-k01(t,c9-.55,c9-.3));const m=k01(t,c9-.55,c9-.1);return g({...base,x:hx+.05,z:hz+.25*m,ry:lp(-.3,-.9,s)*(1-j)+.1*j,hy:lp(.4,-.35,s)*(1-j)+.35*Math.sin((t-c8)*5)*(1-j)*(1-m),hop:.3*Math.abs(Math.sin((t-c8-1)*9))*j,L:LP([-.3,.2,-.3],[-2.7,-.65,-.1],j),R:LP(HOLDR,[-2.7,-.65,-.1],j),f:j>.5?JOY:{e:'wide',m:s<.5?'wavy':'o',by:.5,gx:-.5}})}
 if(t<BACK+.1){const q=k01(t,hur-.1,hur+.2);return g({...base,ry:-.95,hy:-.35,lean:.08,f:{e:'wide',m:q>.5?'wavy':'flat',br:.6,by:.6,gx:-.7}})}
 if(t<c12-.2){const s=k01(t,wt(11,'hold')-.1,wt(11,'hold')+.35),l=Math.sin((t-BACK)*2.6);return g({...base,ry:lp(-.5,-.2,s),hy:t<wt(11,'hold')?(.7*Math.sin((t-BACK)*5.2)):lp(.2,-.3,s),hx:.18*s,R:HOLDR,L:LP([-.2,.15,-.3],[-.62,-.45,-.9],s),lean:.1*s,f:s>.5?{e:'closed',m:'sad',br:1}:{e:'wide',m:'wavy',br:.9,by:.4,gx:l>0?.8:-.8}})}
 if(t<c13+.35){const s=k01(t,tk-.35,tk),d=k01(t,tk+.75,tk+1.25);return g({...base,ry:lp(-.2,.5,s)*(1-d),hy:.55*s*(1-d),hx:.38*d,lean:.18*d,R:HOLDR,L:LP([-.62,-.45,-.9],LP([-1.35,.35,-.1],[-.05,.05,-.1],d),s),f:d>.5?{e:'closed',m:'sad',br:1,tear:cl((t-tk-1.2)/1)*.8}:{e:'wide',m:s>.5?'yell':'sad',mh:.65,br:1,wet:1,gx:.8*s}})}
 if(t<RUN){const u=k01(t,c13+.8,c13+1.2),m=k01(t,c13+1.25,c13+1.95),gv=k01(t,GIVE-.45,GIVE),j=k01(t,GIVE+.15,GIVE+.3);return g({x:lp(hx,2.95,m),z:lp(hz,2.75,m),ry:lp(-.2,-.95,m),walk:m>0&&m<1?t*14:null,hx:.38*(1-u),hy:lp(0,-.25,u),hop:.1*Math.abs(Math.sin((t-GIVE)*10))*j,R:LP(LP(HOLDR,[-.3,.2,-.3],m),[-.95,-.05,-.4],gv),L:LP([-.1,.05,-.2],[-.95,-.05,-.4],gv),f:gv>.6?{...JOY,wet:1}:{e:u>.5?'wide':'closed',m:u>.5?(t%2.1<.2?'flat':'o'):'sad',br:.8,by:.6*u,wet:1,gx:-.3}})}
 {const u=cl((t-RUN)/(ARR-RUN)),e=u<.12?u*u/.24:u-.06,x=lp(2.95,12.95,cl(e/.94)),z=2.75+.55*Math.sin(u*PI)-.55*k01(t,ARR-.5,ARR);
  if(t<ARR)return g({x,z,ry:lp(-.95,1.2,k01(t,RUN,RUN+.3)),walk:x*2.6,wa:1.2,hop:.06*Math.abs(Math.sin(x*2.6)),lean:.12,hy:-.35,L:[-.95,-.05,-.4],R:[-.95,-.05,-.4],f:JOY});
  const tp=D2.tip(dB(t)),o=k01(t,ARR,ARR+.3),h=k01(t,c15+.05,c15+.35),sl=k01(t,Df-.75,Df),fc=k01(t,c15+1.15,c15+1.5);return g({x:lp(12.95,tp.x+.72+.25*sl,o),z:lp(2.2,tp.z+.12,o),ry:lp(1.2,lp(lp(.25,-.55,h),.5,fc),o),hy:lp(-.35,lp(lp(.1,-.75,h),.32+.12*Math.sin(t*7),fc),o),lean:-.06*h,tw:0,R:LP(LP([-.95,-.05,-.4],HOLDR,o),[-1.0,.75,-.9],sl),L:lp5(h),hop:.04*Math.abs(dec(t-c15-.1,14,4)),f:h<.5?{e:'happy',m:'smile'}:{e:'wide',m:t>c15+1.2?'wavy':'yell',mh:.8,br:1,by:.7,gx:-.8*(1-k01(t,Df-1.15,Df-1))+.5*k01(t,Df-1.15,Df-1)*(t<Df-.55?1:-1.6)}})}}
/* gâteau : vitrine, gants violets, mamie, héros */
function cakeDo(t){let p=V(...S.CK);const tk0=tk-.1,l1=tk+1.35;gl2.forEach(g=>g.visible=false);plate.visible=false;
 if(t<l1){const i=k01(t,tk0-.35,tk0+.1),o=k01(t,tk0+.35,tk0+1.3);p.y+=1.15*ez(o/.7)+.0;p.z-=1.1*ez((o-.55)/.45);if(i>0)gl2.forEach((g,k)=>{const s=k?1:-1;g.visible=true;const up=lp(1.5,0,i);g.position.set(p.x+s*.66,p.y+.12+up*.7,p.z-.0-up*.5);g.rotation.set(-.9,0,s*-.12)});put(cake,p.x,p.y,p.z);if(o>=1)cake.visible=false;return}
 if(t<c13-.35){cake.visible=false;return}
 const la=mid(La),q=k01(t,GIVE-.1,GIVE+.25);la.y+=.06;if(q<1){const m=t>GIVE-.5?mid(He):la;p.copy(la).lerp(m,q)}else p.copy(mid(He));if(t>ARR){const h=hold(He,1),o=k01(t,ARR,ARR+.3);p.lerp(h.add(V(.16,-.04,.1)),o)}p.y-=.06;put(cake,p.x,p.y,p.z,0,.8);put(plate,p.x,p.y,p.z,0,.8)}
/* la dame : entre la première, ressort avec le gâteau */
function lady(t){if(t<2.4){const s=Dq(t)-.05,[x,z,r]=walkP(s);P(La,{t,x,z,ry:r,s:.95,walk:t*20,hy:t<.3?-.9:0,f:{e:'happy',m:'smile'}});bag.visible=true;return}
 if(t>c13-.4){const m=k01(t,c13-.35,c13+1.35),z=lp(-2.3,3.0,m),x=lp(0,1.45,ez((m-.45)/.55)),gv=k01(t,GIVE-.05,GIVE+.3),w=k01(t,GIVE+.5,GIVE+.8);P(La,{t,x,z,s:.95,ry:lp(0,.9,ez((m-.55)/.45))*(1-.35*w),walk:m<1?m*17:null,wa:.8,hz:.08*Math.sin(t*3),hy:-.2*gv,L:LP([-.95,-.05,-.4],LP([-.3,.1,-.5],[-2.6+.0,-.3-.3*Math.sin(t*10),-.2],w),gv),R:LP([-.95,-.05,-.4],[-.3,.1,-.5],gv),f:on(t,c135,GIVE+.1)?{e:'happy',m:talk(t,'open','smile')}:{e:'happy',m:'smile'}})}}
function crutP(t){const X0=-13.6,h=Math.max(0,t-hur+.05),S0=-1-1.6*Q,sx=X0+.55*Math.max(0,Math.min(t,hur)-c8-.6)+2.95*h-.2,s=(sx+1.6)+S0,[x,z,r]=walkP(s),f=h>0?1:0,p=f?h*13:t*3.2,k=Math.sin(p),sf=on(t,hur-1.15,hur+.05)?1:0;
 return{ps:s,sf,f0:f,h,k,r,x,z,ry:f||sf<1?r:r-.25,hop:.16*f*Math.abs(Math.sin(p*.5+.3)),lean:.16*f+.05,lg:[.45*k,-.85],hy:.3,L:[-.5+.4*k,.28,-.15],R:sf?[-2.7,-.35-.25*Math.sin(t*12),-.1]:[-.5+.4*k,.28,-.15],hz:.08*k*f,f:f?{e:'wide',m:'teeth',br:.7,by:.3}:{e:sf?'wide':'open',m:sf?'open':'smile',by:.3}}}
function crut(t){if(t<c8+.6||t>c13+.4)return;const p=smo(crutP,t,.09);if(p.ps>7.5)return;P(Cr,{...p,t});const q=cl((-p.R[0]-.95)/1.6);
 [0,1].forEach(i=>{const v=hold(Cr,i),c=crs[i],u=i?0:q;c.visible=true;c.position.set(v.x,v.y+lp(.48,-.1,u),v.z);c.rotation.order='YXZ';c.rotation.set(lp(-.25*p.k-.05,2.6,u),p.r,0)});if(p.f0){sweatOn(Cr,t);puff(V(p.x-.5,.03,p.z),(p.h*1.9)%1*.7,{r:.5,s:.12,n:8})}}
function horseDo(t){const D=Dq(t);let s=D-dH;if(t<T0(8)+1&&s>-26&&s<7.5){const[x,z,r]=walkP(s),[x2,z2]=walkP(s-1.0),a=Math.atan2(x-x2,z-z2);put(horse,(x+x2)/2,0,(z+z2)/2,a);horse.run(D*2.6);horse.position.y=.05*Math.abs(Math.sin(D*2.6));const d=k01(s,-1.9,-.9);if(s>-1)horse.n.rotation.x=.3+.5*d;P(Rd,{t,x:(x+x2)/2,z:(z+z2)/2,y:.95*.9+.5,ry:a,s:.9,sit:1,sp:.3,lg:[-.9,-.9],lean:.1+1.05*d,L:[-.9,.1,-.5],R:s<-1.2&&s>-5?[-2.4,.2,-.7]:[-.9,.1,-.5],hx:-.3*d,f:{e:'happy',m:'smile'}})}
 if(t>XR+.5){const g=(t-XR-.5),x=lp(-7,5.6,g/(Df-XR-.5)),z=4.5;put(horse,x,0,z,Q);horse.run(t*15);horse.position.y=.22*Math.abs(Math.sin(t*7.5));P(Rd,{t,x:x-.1,z,y:1.38+horse.position.y,ry:Q,s:.9,sit:1,sp:.3,lg:[-.9,-.9],lean:.2,L:[-.9,.1,-.5],R:[-2.7,-.3-.3*Math.sin(t*12),-.1],f:YELL})}}
const FLY=[[-1.6,4.2,1.2],[-.9,4.6,.4],[-2.2,5,.8],[-.4,5.6,-.2]];
shot(1,0,TM.dur+.2,(l,u,t)=>{const[px,py,pz,lx,ly,lz,f]=camAt(t);C([px,py,pz],[lx,ly,lz],f/1.27,t<1.4?.09*Math.sin(cl(t/1.2)*PI)+.03*dec(t-PL,38,6):0,1);SGN=-1;light('rue',cl(lx,-13,12),1.5,lz);rue.visible=true;rue.opp.visible=pz<14;rue.opp.children.forEach(m=>m.castShadow=false);
 put2(d1);d1.a(dA(t));put2(d2);d2.a(dB(t));queue(t);if(t>XR)exitRun(t);FK.forEach(f=>f.end());
 bag.visible=false;lady(t);crut(t);horseDo(t);hero(t);cakeDo(t);
 // maman à sa fenêtre
 P(Mo,{t,x:10.6,y:4.2,z:.42,s:.95,nl:1,hz:.1*Math.sin(t*5),hx:.15,hy:t>c15?-.5*k01(t,c15+.1,c15+.4):-.2,L:[-2.6,-.35-.3*Math.sin(t*9),-.15],R:[-2.6,-.35+.3*Math.sin(t*9),-.15],f:t>c15+.2?{e:'wide',m:'o',by:.6,gx:-.8}:JOY});
 // ballon attaché au héros
 {He.root.updateMatrixWorld(true);const a=V(.1,.72,-.3);He.tor.localToWorld(a);const fl=on(t,PL,FL)?1:0,v=V(a.x+.62,a.y+2.0+.06*Math.sin(t*2.3),a.z-.25);if(t<LD){const q=fl?ez((t-PL)/.15):t<PL?0:1-k01(t,FL,LD+.1);v.lerp(V(a.x+1.5,a.y+1.15+.18*Math.sin(t*23),a.z+.1),q)}if(t>RUN&&t<ARR+.3)v.x-=1.5*Math.sin(cl((t-RUN)/(ARR-RUN+.2))*PI);if(t>FT-.4&&t<UPB)v.lerp(V(1.6,3.9,.6),k01(t,FT-.4,FT)*(1-k01(t,UPB-.3,UPB)));balM.visible=true;balM.h.rotation.y=0;balM.yaw=Math.atan2(px-v.x,pz-v.z);balM.at(a,v,.07*Math.sin(t*1.9)+(fl?-.5:0))}
 // souffle de la ruée
 if(t>PL&&t<1.7){const q=t-PL;burst(V(.2,1.2,2.4),q,{n:22,w:2.6,up:3.8,s:1.1});puff(V(.4,.05,2.3),q,{r:2.2,s:.26});flyers.forEach((o,i)=>{const[vx,vy,vz]=FLY[i],y=1.2+vy*q-5*q*q;if(y<.06)return;put(o,-.4+vx*q,y+.9,2.0+vz*q,q*7+i);o.rotation.x=q*9})}
 if(on(t,LD,LD+.7))puff(V(Hp.x,.03,Hp.z),t-LD,{r:.9,s:.16});if(on(t,SLP+.1,SLP+.8)){puff(V(2.9,.03,.9),t-SLP-.1,{r:1.2,s:.2});}
 if(on(t,c8+.2,c9+1))for(let i=0;i<1;i++){const q=t-c8-.2;put(flyers[0],3-2.2*q,.12+.1*Math.abs(Math.sin(q*6)),3.4,q*3);flyers[0].rotation.x=q*5}
 // mercis
 const th=(a,x,y,z,c)=>{const q=(t-a);if(q>0&&q<.8)lab('THANKS!',x-.3*q,y+.5*q,z,cl(q/.14)*(q>.65?(.8-q)/.15:1),{sz:78,col:c})};const t5=wt(5,'says');th(t5-.35,-2.4,2.9,2.4,'#ffffff');th(t5,.1,3.0,1.2,'#7dff5a');th(t5+.6,-3.6,2.9,2.6,'#8fe6ff');th(TH+.05,-.4,3.5,1.6,'#ffffff');
 if(on(t,tk+1.05,c13))star3(t-tk-1.05,3.75,1.7,-.6);if(on(t,GIVE+.05,GIVE+.9))burst(V(2.4,2.1,2.9),t-GIVE-.05,{n:22,w:1.6,up:2.6,s:.8})});
