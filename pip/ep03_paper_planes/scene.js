const s=T.lines.map(l=>l.start),e=T.lines.map(l=>l.end);
// key moments, all tied to the voice
const T1=mix(s[1],e[1],.62),                 // first throw
 WD=mix(s[5],e[5],.5),                       // wind takes the paper
 TL=mix(s[7],e[7],.72),LAND=e[8]-.3,         // last throw, landing
 RUN=s[9]+.05,HUG=e[9]+.35,WIDE=s[10]-.45;
const ED=380,DEEP=1400,PX=-450,FR='#5cc0c4',YL='#ffd766',YD='#e0a93c',TE='#8ff0e2',TD='#3fa9b0',tot=T.total;
const NK=[[T1-.01,0],[T1,1],[mix(s[2],e[2],.55),1],[e[2]+.25,11],[s[3],11],[mix(s[3],e[3],.42),200],[e[3],214],[s[5]-.12,214],[mix(s[5],e[5],.32),900],[TL-.01,900],[TL,901]];
function num(t){if(t<=NK[0][0])return 0;for(let i=1;i<NK.length;i++)if(t<NK[i][0])return Math.floor(mix(NK[i-1][1],NK[i][1],seg(t,NK[i-1][0],NK[i][0]))+.001);return 901}
// height of the pile 0..1, the viewer sees it before Pip does
const fill=t=>{const n=num(t);return n<12?n*.003:mix(.05,1,Math.pow(n/901,.8))};
const ptop=(x,f)=>mix(DEEP-10,6,f)-Math.cos((Math.abs(x)-200)/200*1.5)*mix(20,95,seg(f,0,.3))*(1-f*.94)+Math.sin(x/37)*5;
// launches: his (from the left) and hers (from the right)
const L=[];(()=>{L.push(T1);const a=mix(s[2],e[2],.55),b=e[2]+.25;for(let i=0;i<10;i++)L.push(a+(b-a)*i/10);for(let q=s[3];q<e[3]+.1;q+=.075)L.push(q);for(let q=s[5]-.1;q<WD-.2;q+=.05)L.push(q)})();
const HL=[];for(let q=1.5;q<TL-1;q+=.21)HL.push(q+rnd(q*9)*.1);
const act=[[0,'#6fc3dd','#fdeccb'],[e[0]-.2,'#6fc3dd','#fdeccb'],[s[1]+.4,'#b9b8dc','#f3e6ec'],[e[3],'#b9b8dc','#f3e6ec'],[s[4]+.2,'#5b3f8c','#ff9d76'],[e[4],'#5b3f8c','#ff9d76'],[s[5]+.5,'#1d1a4b','#5a4a94'],[e[7]-.2,'#1d1a4b','#5a4a94'],[LAND,'#5561a8','#f0a3b0'],[LAND+1.2,'#36b3de','#ffe9a8'],[99,'#36b3de','#ffe9a8']];
function sky(t){let i=1;while(t>=act[i][0])i++;const k=ez(seg(t,act[i-1][0],act[i][0]));return[mc(act[i-1][1],act[i][1],k),mc(act[i-1][2],act[i][2],k)]}
const night=t=>ez(seg(t,s[4],s[5]+.5))*(1-ez(seg(t,LAND-.3,LAND+1)));
const fogA=t=>ez(seg(t,e[0]-.75,s[1]+.35))*(1-ez(seg(t,LAND+.05,LAND+1.25)));
function plane(x,y,a,k,col,dk,fl){g.save();g.translate(x,y);g.rotate(a);g.scale(k,k*(fl||1));g.fillStyle=dk;g.beginPath();g.moveTo(46,0);g.lineTo(-30,20);g.lineTo(-14,4);g.fill();g.fillStyle=col;g.beginPath();g.moveTo(46,0);g.lineTo(-40,-24);g.lineTo(-20,3);g.fill();g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.moveTo(46,0);g.lineTo(-20,3);g.lineTo(-30,-8);g.fill();g.restore()}
// flying path of a planned throw (his: d=1). p 0..1
function path(i,p,d,f){const X=330+rnd(i)*210-(i%7==0?60:0),yb=ptop(d>0?-ED+X*.9:ED-X*.9,f);return[d*(PX+34)+d*X*1.02*Math.pow(p,.8),-120-Math.sin(p*Math.PI)*(70+rnd(i+4)*80)*(1-p*.4)+(yb+120)*Math.pow(p,2.6)]}
function lastPos(t){const p=seg(t,TL,LAND);return[mix(PX+44,-40,ez(p)*.5+p*.5),mix(-120,-14,p*p)-Math.sin(p*Math.PI)*110+Math.sin(p*9)*12*(1-p),p]}
const lerpCam=(a,b,k)=>a.map((v,i)=>i==2?Math.exp(mix(Math.log(v),Math.log(b[i]),k)):mix(v,b[i],k));
function cam(t){
 const W0=[-10,-130,.96],W=[0,-90,.86],P=[-370,-130,1.5],D=[-40,DEEP-420,.98],V=[-590,-150,1.18],N=[-430,-150,1.35],C=[-400,-95,2.15];
 let c=lerpCam(W0,W,ez(seg(t,.35,1.1)));const to=(b,a,z)=>{c=lerpCam(c,b,ez(seg(t,a,z)))};
 to(P,s[1]-.15,s[1]+.6);
 const y=ptop(-150,fill(t))-60;to([-60,y,1.15],mix(s[3],e[3],.42),mix(s[3],e[3],.66));
 to(V,s[4]-.35,s[4]+.2);to([-470,-150,1.12],s[5]-.3,s[5]+.3);to([-560,-210,1.05],WD,WD+.7);to(C,e[5]+.1,s[6]+.1);
 to(N,s[7]-.1,TL);if(t>TL){const l=lastPos(t);to([l[0]+20,l[1]-60,1.45],TL,TL+.7)}
 to([0,-90,.88],LAND+.25,LAND+1.1);to([-20,-120,1.32],RUN+.4,HUG);to([0,430,.62],WIDE,WIDE+1.15);return c}
function tree(x,y,k,a,b){g.save();g.translate(x,y);g.scale(k,k);g.fillStyle='#5c3a4d';g.fillRect(-9,-50,18,54);for(let i=0;i<3;i++){g.fillStyle=i%2?b:a;g.beginPath();g.moveTo(-70+i*15,-36-i*52);g.quadraticCurveTo(0,-20-i*52,70-i*15,-36-i*52);g.lineTo(0,-138-i*48);g.fill()}g.restore()}
function house(x,k,wall,roof,nt){g.save();g.translate(x,0);g.scale(k,k);g.fillStyle=wall;rr(-80,-110,160,114,12);g.fill();g.fillStyle=roof;g.beginPath();g.moveTo(-108,-98);g.lineTo(0,-206);g.lineTo(108,-98);g.fill();g.fillStyle='#5b2c3c';rr(-22,-62,44,66,20);g.fill();g.fillStyle=mc('#bfe9f2','#ffd257',nt);rr(34,-80,30,30,6);g.fill();rr(-64,-80,30,30,6);g.fill();g.restore()}
function cliff(d,nt){g.save();g.scale(d,1);const C=['#a56a86','#8d567d','#744673','#5c3867','#482c5a'];
 C.forEach((q,i)=>{g.fillStyle=mc(q,'#2a2258',nt*.55);const y0=i*330;if(i==4)g.fillRect(-3200,y0+390,3200-ED-8,2500);g.beginPath();g.moveTo(-3200,y0);g.lineTo(-ED-8,y0+Math.sin(i*2)*10);for(let y=y0;y<=y0+400;y+=50)g.lineTo(-ED-14+Math.sin(y/70)*12+Math.sin(y/23)*5,y);g.lineTo(-3200,y0+400);g.fill();g.fillStyle='rgba(255,235,220,.13)';for(let k=0;k<7;k++){rr(-ED-120-k*170-rnd(k+i*9)*70,y0+60+rnd(k*3+i)*200,70+rnd(k+i)*60,13,7);g.fill()}});
 g.fillStyle=mc('#6fc07c','#33467c',nt*.7);g.beginPath();g.moveTo(-3200,34);g.lineTo(-3200,-4);g.lineTo(-ED-6,-2);g.quadraticCurveTo(-ED+14,10,-ED-10,34);for(let x=-ED-20;x>-1700;x-=34)g.quadraticCurveTo(x+17,62,x,34);g.fill();
 g.fillStyle=mc('#9be08f','#4a5c96',nt*.7);g.fillRect(-3200,-4,3200-ED-10,9);
 for(let i=0;i<16;i++){const x=-ED-40-i*58-rnd(i)*20;g.strokeStyle=mc('#4e9d66','#2c3b70',nt*.7);g.lineWidth=5;g.lineCap='round';for(const q of[-7,0,7]){g.beginPath();g.moveTo(x+q,2);g.lineTo(x+q*2,-16-rnd(i+q)*8);g.stroke()}if(i%3==0){g.fillStyle=['#ff8fa6','#fff','#ffcf4d'][i%9/3|0];g.beginPath();g.arc(x+26,-12,7,0,7);g.fill()}}g.restore()}
function post(x){g.fillStyle='#6b3f3c';rr(x-9,-104,18,110,6);g.fill();g.fillStyle='#8a5548';rr(x-13,-110,26,16,6);g.fill()}
function kite(x,y,v,a,b,dk,t){g.save();g.translate(x,y);g.rotate(Math.sin(t*1.8+x)*.045);g.strokeStyle=dk;g.lineWidth=6;g.beginPath();g.moveTo(0,128);const w=q=>Math.sin(t*4+q*.05)*12;for(let q=0;q<130;q+=8)g.lineTo(w(q)*(q/60),128+q);g.stroke();for(const q of[45,90,126]){const X=w(q)*(q/60),Y=128+q;g.fillStyle=q==90?b:a;g.beginPath();g.moveTo(X,Y);g.lineTo(X-24,Y-12);g.lineTo(X-24,Y+12);g.fill();g.beginPath();g.moveTo(X,Y);g.lineTo(X+24,Y-12);g.lineTo(X+24,Y+12);g.fill()}
 g.lineJoin='round';const P=[[0,-138],[168,-6],[0,138],[-168,-6]];g.beginPath();P.forEach(p=>g.lineTo(...p));g.closePath();g.fillStyle=a;g.fill();g.fillStyle=b;g.beginPath();g.moveTo(0,-138);g.lineTo(168,-6);g.lineTo(0,-6);g.fill();g.beginPath();g.moveTo(-168,-6);g.lineTo(0,138);g.lineTo(0,-6);g.fill();g.beginPath();P.forEach(p=>g.lineTo(...p));g.closePath();g.lineWidth=11;g.strokeStyle=dk;g.stroke();
 g.textAlign='center';g.fillStyle='#4a1f35';g.font='700 30px F';g.fillText('PLANES',0,-46);g.font='700 100px F';g.fillText(v,0,48);g.restore()}
function sheet(x,y,a,k,fold,dr){g.save();g.translate(x,y);g.rotate(a);g.scale(k,k);g.fillStyle=TE;g.beginPath();g.moveTo(-32,mix(-42,-6,fold));g.lineTo(mix(32,40,fold),mix(-42,0,fold));g.lineTo(mix(32,20,fold),mix(42,6,fold));g.lineTo(-32,mix(42,20,fold));g.fill();if(dr&&fold<.25){g.lineCap='round';g.globalAlpha=1-fold*4;for(const[q,c2]of[[-13,'#ff6b57'],[13,'#2f8f97']]){g.fillStyle=c2;g.beginPath();g.moveTo(q-10,20);g.quadraticCurveTo(q-6,-10,q,-12);g.quadraticCurveTo(q+6,-10,q+10,20);g.fill()}g.fillStyle='#e8476a';g.beginPath();g.moveTo(0,-16);g.bezierCurveTo(-18,-30,-6,-40,0,-30);g.bezierCurveTo(6,-40,18,-30,0,-16);g.fill()}g.restore()}
const VC=['#f3b45c','#9d8be8','#8ad0b0'];
function draw(t){g.setTransform(1,0,0,1,0,0);const nt=night(t),fa=fogA(t),f=fill(t),[A,B]=sky(t),G=g.createLinearGradient(0,0,0,1500);G.addColorStop(0,A);G.addColorStop(1,B);g.fillStyle=G;g.fillRect(0,0,1080,1920);
 let[cx,cy,z]=cam(t);if(t<.75){const q=7*(1-t);cx+=Math.sin(t*70)*q;cy+=Math.sin(t*57)*q}if(t>WD&&t<e[5]+.3){cx+=Math.sin(t*50)*4;cy+=Math.sin(t*43)*3}
 const pay=ez(seg(t,LAND+.2,LAND+1.4));
 // far sky: sun, stars, mountains (parallax)
 const pz=.55+.45*z*.8,S0=(par)=>g.setTransform(pz,0,0,pz,540-cx*pz*par,900-(cy+110)*z*par*.8);
 S0(.15);if(nt>.3){for(let i=0;i<46;i++){g.fillStyle=`rgba(255,250,225,${(nt-.3)*(.5+.5*Math.sin(t*3+i))})`;g.beginPath();g.arc((rnd(i)-.5)*1900,-900+rnd(i+50)*900,3+rnd(i+9)*4,0,7);g.fill()}}
 if(pay>0){const y=mix(120,-330,pay);let q=g.createRadialGradient(120,y,60,120,y,620);q.addColorStop(0,'rgba(255,250,200,.85)');q.addColorStop(1,'rgba(255,240,170,0)');g.fillStyle=q;g.fillRect(-900,y-700,2000,1400);g.fillStyle='#fffbe0';g.beginPath();g.arc(120,y,120,0,7);g.fill()}
 else if(t<s[1]+.6){g.fillStyle=`rgba(255,250,225,${1-fa})`;g.beginPath();g.arc(170,-470,92,0,7);g.fill()}
 for(let i=0;i<3;i++){S0(.2+i*.13);g.fillStyle=mc(mc(['#a9b4dc','#8f93c9','#7a76b4'][i],mc(B,'#e59ac0',pay*.8),.35-.1*i+pay*.2),'#2b2560',nt*.6);g.beginPath();g.moveTo(-2600,2600);for(let x=-2600;x<=2600;x+=26){const n=Math.abs(((x/(210+i*50)+i*.37)%2+2)%2-1);g.lineTo(x,-60+i*95-n*(250-i*50)-Math.sin(x/170+i)*45)}g.lineTo(2600,2600);g.fill()}
 for(let i=0;i<5;i++){S0(.25);const x=((i*520+t*26)%2600)-1300,y=-620+rnd(i)*260;g.fillStyle=`rgba(255,255,255,${.6*(1-nt*.8)})`;for(const q of[[0,0,62],[60,14,46],[-60,16,42],[22,-28,44]]){g.beginPath();g.ellipse(x+q[0],y+q[1],q[2]*1.4,q[2]*.62,0,0,7);g.fill()}}
 g.setTransform(z,0,0,z,540-cx*z,900-cy*z);
 // inside of the canyon
 {const q=g.createLinearGradient(0,-40,0,DEEP);q.addColorStop(0,'rgba(92,62,120,0)');q.addColorStop(.16,mc('#7d5f9c','#2b2560',nt*.7));q.addColorStop(1,mc('#432f66','#17133d',nt*.7));g.fillStyle=q;g.fillRect(-ED-60,-40,ED*2+120,DEEP+900)}
 // the pile
 if(f>.001){for(const d of[-1,1]){g.fillStyle=d<0?mc(YD,'#6b4a86',nt*.35):mc(TD,'#3d3f86',nt*.35);g.beginPath();g.moveTo(0,DEEP+40);for(let x=0;x<=ED+14;x+=14)g.lineTo(d*x,ptop(d*x,f)+12);g.lineTo(d*(ED+14),DEEP+40);g.fill()}
  const vy0=cy-1000/z,vy1=cy+1100/z;for(let r=0;r<42;r++){const y=DEEP-r*35;if(y<vy0||y>vy1)continue;for(let q=0;q<12;q++){const i=r*13+q,x=-ED+34+q*63.5+(r%2)*22+rnd(i)*26-13;if(x>ED-6||y+16<ptop(x,f))continue;const mine=x+Math.sin(r*1.7)*26<0&&!(x>-230&&rnd(i*3+5)<.13);plane(x,Math.max(y,ptop(x,f)+4),(mine?0:Math.PI)+rnd(i+77)*1.1-.55,.92,mc(mine?YL:TE,'#4b4590',nt*.35),mine?'#c98f2e':'#2f939c')}}}
 // floor
 g.fillStyle=mc('#482c5a','#2a2258',nt*.55);g.fillRect(-ED-60,DEEP+20,ED*2+120,2500);
 // her planes and his planes in the air, behind the fog
 const seeHer=t<LAND;if(seeHer&&t>s[2])for(let i=0;i<HL.length;i++){const p=(t-HL[i])/1.35;if(p>0&&p<1){const a=path(i+400,p,-1,f),b=path(i+400,p+.02,-1,f);plane(a[0],a[1],Math.atan2(b[1]-a[1],b[0]-a[0]),.95,TE,TD)}}
 for(let i=0;i<L.length;i++){const p=(t-L[i])/(i?1.25:2.3);if(p>0&&p<1){const a=path(i,p,1,f),b=path(i,p+.02,1,f);plane(a[0],a[1],Math.atan2(b[1]-a[1],b[0]-a[0]),i?1:1.25,YL,YD)}}
 cliff(1,nt);cliff(-1,nt);
 tree(-1010,2,1.5,'#3f8f72','#57ab80');tree(-1200,2,1.9,'#3f8f72','#57ab80');house(-840,1.25,'#ffe0b8','#e8765c',nt);tree(-1420,2,1.4,'#3f8f72','#57ab80');
 house(780,1.2,'#d9f3ee','#3c9aa3',nt);tree(630,2,1.15,'#4a9a7a','#66b98a');tree(960,2,1.6,'#3f8f72','#57ab80');
 post(-ED-24);post(ED+24);
 // bridge breaking
 if(t<2.6){g.strokeStyle='#6b3f3c';g.lineWidth=8;for(const d of[-1,1]){const k=Math.min(1,Math.pow(cl((t+.12)/1.05),1.5)),sw=k>=1?Math.sin((t-.93)*5)*.12*Math.exp(-(t-.93)*1.5):0,an=k*1.5+sw;for(const o of[-86,-4]){g.beginPath();g.moveTo(d*(ED+20),o);const R=ED*.98,X=d*(ED+20)-d*Math.cos(an)*R,Y=o+Math.sin(an)*R+16;g.quadraticCurveTo((d*(ED+20)+X)/2+d*20,(o+Y)/2+46*(1-k*.5),X,Y);g.stroke()}}
  for(let i=-9;i<=9;i++){const x=i*39,bt=Math.abs(i)/9*.62-.1,q=Math.max(0,t-bt),y=22-Math.abs(i)*2+900*q*q,ro=q*(i%2?5:-6);if(y>DEEP)continue;g.save();g.translate(x+q*(rnd(i+20)-.5)*180,y-(q>0?q*130:0));g.rotate(ro);g.fillStyle=i%2?'#b8744a':'#a4623f';rr(-19,-9,38,18,5);g.fill();g.restore()}
  for(let i=0;i<16;i++){const q=seg(t,rnd(i)*.4-.1,rnd(i)*.4+.8);if(q>0&&q<1){g.fillStyle=`rgba(255,240,215,${.8*(1-q)})`;g.beginPath();g.arc((rnd(i+3)-.5)*360*(1+q),10-q*150*rnd(i+8),10+q*26,0,7);g.fill()}}}
 // villagers
 if(t>s[4]-.5&&t<s[5]+1.4){for(let i=0;i<3;i++){const go=seg(t,mix(s[4],e[4],.75)+i*.12,s[5]+1.5),x=-640-i*98+Math.sin(i)*8-go*620;pip(x,0,1.02+.06*(i%2),go>0?-1:1,t+i*.7,{col:VC[i],sad:1,walk:go>0,lean:go>0?0:Math.sin(t*13+i)*.09})}}
 // stack of paper
 const st=t<s[1]-.1||t>WD+.25?0:Math.round(mix(17,5,seg(num(t),0,900)));for(let i=0;i<st;i++){g.fillStyle=i%2?YL:'#fff0b5';rr(-590+Math.sin(i*2)*4,-10-i*8,76,9,3);g.fill()}
 if(t<s[1]+.4){const k=ez(seg(t,0,.7));pip(mix(300,452,k),-Math.sin(k*Math.PI)*46,1.1,k<1?1:-1,t+1,{col:FR,walk:k<1,up:k>=1,sad:k>=1})}
 // fog
 if(fa>0){const fc=mc(mc('#efe9f4','#b7a2cf',nt*.55),'#ffd9cf',seg(t,LAND-.2,LAND+.6)*.7),rev=1-seg(t,LAND+.05,LAND+1.25),fb=mix(330,1700,ez(seg(t,e[3]+.1,s[4]+.1))),fr=hex(fc);
  g.save();g.globalAlpha=1;for(let i=0;i<48;i++){const inx=t<s[1]+.4?1-ez(seg(t,e[0]-.75,s[1]+.35)):0,lay=i%2,x=mix(t>s[4]-.3?-300:-215,900,rnd(i))+Math.sin(t*.7+i)*34+inx*900+(1-rev)*(x0(i))*900,y=mix(-1050,x>40&&t>s[2]?1500:fb,rnd(i+60))+Math.cos(t*.5+i)*18,r=210+rnd(i+30)*130;const q=g.createRadialGradient(x,y,r*.15,x,y,r);const al=.92*fa;q.addColorStop(0,`rgba(${fr},${al})`);q.addColorStop(.55,`rgba(${fr},${al*.72})`);q.addColorStop(1,`rgba(${fr},0)`);g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)}
  // solid core so the other side is really hidden
  const xl=mix(-250,-ED-125,ez(seg(t,s[4]-.3,s[4]+.2))),q=g.createLinearGradient(xl,0,xl+mix(310,125,ez(seg(t,s[4]-.3,s[4]+.2))),0);q.addColorStop(0,`rgba(${fr},0)`);q.addColorStop(1,`rgba(${fr},${.97*fa})`);g.beginPath();const sh=(t<s[1]+.4?1-ez(seg(t,e[0]-.75,s[1]+.35)):0)*900;g.translate(sh,0);g.fillStyle=q;g.moveTo(xl-10,-1700);g.lineTo(1500,-1700);g.lineTo(1500,fb-120);for(let x=1500;x>=xl-10;x-=30)g.lineTo(x,fb-100+Math.sin(x/90+t)*34);g.fill();const lo=ez(seg(t,e[1],s[2]));if(lo>0){const w=g.createLinearGradient(-60,0,330,0);w.addColorStop(0,`rgba(${fr},0)`);w.addColorStop(.6,`rgba(${fr},${.8*fa*lo})`);w.addColorStop(1,`rgba(${fr},${.98*fa*lo})`);g.fillStyle=w;g.fillRect(-60,-1700,1600,3600)}g.restore()}
 // paper lifted by the hug
 if(t>HUG){for(let i=0;i<40;i++){const q=(t-HUG)/2.6-rnd(i)*.12;if(q>0&&q<1){const d=i%2?1:-1,x=d*(30+rnd(i+5)*430*Math.pow(q,.7)),y=-10-Math.sin(q*2.2)*(330+rnd(i+8)*420);g.globalAlpha=1-seg(q,.8,1);plane(x,y,-Math.PI/2+d*(.5+q*.9),.85,d<0?YL:TE,d<0?YD:TD,.6+.4*Math.sin(t*9+i));g.globalAlpha=1}}
  g.fillStyle='#ff5d7d';const h=ez(seg(t,HUG,HUG+.3)),y=-185-Math.sin(t*4)*8;g.save();g.translate(0,y);g.scale(h*1.5,h*1.5);g.beginPath();g.moveTo(0,22);g.bezierCurveTo(-42,-10,-18,-36,0,-14);g.bezierCurveTo(18,-36,42,-10,0,22);g.fill();g.restore()}
 // friend
 if(t>LAND+.3){const k=ez(seg(t,RUN+.75,HUG));let x=mix(452,42,k),y=k>0&&k<1?-Math.abs(Math.sin(t*13))*14:0;if(t>HUG)y=-Math.abs(Math.sin((t-HUG)*6))*Math.max(0,60-(t-HUG)*18);
  pip(x,y,1.1,-1,t+1,{col:FR,walk:k>0&&k<1,up:1});if(k<.15)plane(x-66,y-118,Math.PI+.25,1,TE,TD)}
 // Pip
 if(t<s[1]){const k=seg(t,0,.72),land=seg(t,.72,.95);const x=mix(-150,PX,k),y=-22-Math.sin(mix(.35,1,k)*Math.PI)*120+22*k;pip(x,k<1?y:0,1.1,t<1.05?-1:1,t,k<1?{up:1,walk:1,sad:1,wind:2.4,lean:.2-k*.1}:t<1.05?{sad:1,lean:.35*(1-land)}:{up:t<1.9,sad:1})}
 else if(t<WD){let th=0;for(const q of L)if(t>q-.13&&t<q+.16)th=1;const sw=t>s[3]?Math.sin(t*34)*.09:0;pip(PX,0,1.1,1,t,{up:th,lean:th?.12+sw:-.05,sad:t>s[4]-.1&&t<s[5]-.2});if(!th&&t>s[1]+.2&&t<s[4]-.3||(t>s[1]+.1&&t<T1-.1))plane(PX+62,-44,-.35,.9,YL,YD)}
 else if(t<e[5]+.45){const k=seg(t,WD,WD+.35),b=seg(t,WD+.35,e[5]+.1);pip(PX-60*k-60*b,-Math.sin(b*Math.PI)*120,1.1,-1,t,{up:1,sad:1,wind:3,walk:b<1,lean:-.12})}
 else if(t<RUN){const c2=t>s[6]-.3,x=c2?PX:PX-120,hear=t>LAND,fo=ez(seg(t,s[7]+.1,TL-.35)),th=t>TL-.16&&t<TL+.5;
  if(!c2)pip(mix(PX-120,PX,ez(seg(t,e[5]+.45,s[6]-.3))),0,1.1,1,t,{walk:1,sad:1});
  else{pip(x,hear?-Math.abs(Math.sin((t-LAND)*9))*26*(t<LAND+.6?1:.3):0,1.1,1,t*(t<TL?.6:1),{sad:!hear&&t<s[7],up:th||hear,lean:th?.18:hear?0:.05,wind:.5});
   if(t<TL){const lift=ez(seg(t,TL-.3,TL));const X=x+78,Y=mix(-62,-116,lift)+(t<s[6]+.15?mix(60,0,ez(seg(t,s[6]-.1,s[6]+.25))):0);if(fo<1)sheet(X,Y,.06+Math.sin(t*2)*.03,1.12,fo,1);else plane(X-6,Y,-.25,1.05,TE,TD)}}}
 else{const k=seg(t,RUN,HUG),q=k*k*(1.6-.6*k);let x=mix(PX,-42,q),y=k<1?-Math.abs(Math.sin(t*14))*20:-Math.abs(Math.sin((t-HUG)*6))*Math.max(0,60-(t-HUG)*18);pip(x,y,1.1,1,t,{walk:k<1,up:k>=1,wind:2});}
 // stolen paper
 if(t>WD-.05&&t<WD+2){for(let i=0;i<44;i++){const q=(t-WD-rnd(i)*.4)/1.3;if(q>0&&q<1){const x=-552-q*(500+rnd(i+3)*700)+Math.sin(q*7+i)*60,y=-20-rnd(i+2)*90-q*(260+rnd(i+6)*620)+Math.sin(q*9+i*2)*50;g.save();g.translate(x,y);g.rotate(q*9+i);g.scale(1,.35+.65*Math.abs(Math.sin(t*9+i)));g.fillStyle=i%2?YL:'#fff0b5';rr(-32,-24,64,48,4);g.fill();g.restore()}}
  g.strokeStyle='rgba(235,230,255,.5)';g.lineWidth=7;g.lineCap='round';for(let i=0;i<9;i++){const q=((t-WD)*1.4+rnd(i))%1,x=300-q*1600,y=-560+i*66;g.globalAlpha=Math.sin(q*Math.PI);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+110,y-26,x+230,y);g.stroke()}g.globalAlpha=1}
 // the last plane, in front of the fog
 if(t>=TL){const[x,y,p]=lastPos(t),b=lastPos(t+.03);if(p<1){g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=5;g.setLineDash([16,18]);g.beginPath();for(let q=Math.max(TL,t-.9);q<t-.06;q+=.04){const l=lastPos(q);g.lineTo(l[0]-30,l[1])}g.stroke();g.setLineDash([])}if(t<HUG)plane(x,y,p<1?Math.atan2(b[1]-y,b[0]-x)*.7:.06,1.12,TE,TD);
  const r=(t-LAND)/.8;if(r>0&&r<1){for(const o of[0,40]){g.strokeStyle=`rgba(255,255,255,${.95*(1-r)})`;g.lineWidth=8;g.beginPath();g.ellipse(x,y+14,40+r*230+o,(40+r*230+o)*.3,0,0,7);g.stroke()}}}
 // soft night vignette
 g.setTransform(1,0,0,1,0,0);if(nt>0){const q=g.createRadialGradient(540,860,380,540,900,1250);q.addColorStop(0,'rgba(16,10,48,0)');q.addColorStop(1,`rgba(16,10,48,${.55*nt})`);g.fillStyle=q;g.fillRect(0,0,1080,1920)}
 const ka=ez(seg(t,s[1]-.1,s[1]+.4)),kb=ez(seg(t,mix(s[10],e[10],.1),mix(s[10],e[10],.1)+.5));
 if(ka>0)kite(250,mix(-330,302,ka),num(t),'#ffd766','#ffbf57','#b5573f',t);
 if(kb>0)kite(770,mix(-330,302,kb),901,'#a5f3e8','#74dcd6','#2c7f8a',t);
 captions(t)}
function x0(i){return rnd(i)>.35?1:-.6}
