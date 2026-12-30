const s=T.lines.map(l=>l.start),e=T.lines.map(l=>l.end),at=(i,k)=>mix(s[i],e[i],k);
// key moments, all tied to the voice
const HIT=.07,BED=.3,OUTS=at(1,.37),                 // cloud hits the roof, the bed ; cut outside
 S3=s[3]-.3,SHUT=at(3,.6),S4=s[4]-.25,SN=e[5]-.32,CL=SN+.38,LANDP=CL+1.3, // sneeze, collapse, landing
 PICK=at(6,.62),S7=s[7]-.3,K8=at(8,.36),HANG=e[8]-.35,WIDE=HANG+.55,
 S9=s[9]-.35,S10=s[10]-.3,JUMP=at(10,.56),CR=e[10]+.42;      // the cloud jumps, second crash
const HX=-270,TX=330,P=46,TOP=-9200,SEA=-8560,CX=[0,1,-1,2,-2];
const NK=[[OUTS,1],[at(2,.42),1],[e[2]-.05,12],[S4,12],[at(4,.42),100],[at(4,.62),110],[e[4]-.05,200],[at(5,.05),205],[at(5,.5),300],[CL,300],[CL+1.1,0],[PICK,0],[PICK+.01,1],[S7,1],[S7+.1,5],[e[7],60],[K8,1000]];
function num(t){if(t<NK[0][0])return 0;for(let i=1;i<NK.length;i++)if(t<NK[i][0]){const k=seg(t,NK[i-1][0],NK[i][0]);return mix(NK[i-1][1],NK[i][1],i==NK.length-1?Math.pow(k,1.7):k)}return 1000}
const single=t=>t<S4;
const topY=t=>{const n=num(t);return single(t)?-Math.max(1,Math.floor(n+.001))*P:-Math.max(1,n/5)*P};
const sway=(t,y)=>{const a=t>SN&&t<CL?Math.sin(t*42)*.012*seg(t,SN,CL)*-y/2:0;return Math.sin(t*1.7)*Math.min(9,-y*.012)+a};
// sky of each act
const act=[[0,'#27306e','#9a7cc4'],[OUTS-.01,'#27306e','#9a7cc4'],[OUTS,'#6a62b8','#ffc1a8'],[e[1],'#6a62b8','#ffc1a8'],[at(2,.6),'#6cb6e0','#ffe6bd'],[e[3],'#58b4e6','#fff0cf'],[S4,'#ef7f6b','#ffd38a'],[e[4],'#b4578f','#ffab7d'],[at(5,.6),'#3b2f7d','#9a6bb0'],[CL,'#3b2f7d','#9a6bb0'],[LANDP,'#5a6791','#aab4cc'],[S7-.01,'#5a6791','#aab4cc'],[S7,'#a9cdea','#f1f6ff'],[e[7]+.3,'#8fb9e6','#e8eefc'],[K8,'#f08fa0','#ffdf9f'],[HANG,'#f59a92','#ffe6a6'],[WIDE+.6,'#35b8dd','#fff3c4'],[S9-.01,'#35b8dd','#fff3c4'],[S9,'#171d4f','#5f4f9e'],[99,'#171d4f','#5f4f9e']];
function sky(t){let i=1;while(t>=act[i][0])i++;const k=ez(seg(t,act[i-1][0],act[i][0]));return[mc(act[i-1][1],act[i][1],k),mc(act[i-1][2],act[i][2],k)]}
const snow=t=>t<S7?0:t<WIDE?1:1-ez(seg(t,WIDE+.2,WIDE+1));
const dark=t=>t<OUTS?1:t<S7?(t>at(5,.6)?ez(seg(t,at(5,.6),SN))*.55:0):t>=S9?1:0;
// positions of the little cloud
const HOME=[TX+60,TOP-330];
function fallPos(t){const k=seg(t,JUMP,CR),j=seg(t,CR,CR+.28);return[mix(mix(HOME[0]-120,HX+120,ez(k)),HX+70,j),mix(mix(HOME[1]-20,-520,k*k),-110,j)-Math.sin(cl(k*5)*Math.PI)*130]}
const lerpCam=(a,b,k)=>a.map((v,i)=>i==2?Math.exp(mix(Math.log(v),Math.log(b[i]),k)):mix(v,b[i],k));
function cam(t){
 const IN=[HX,-225,1.9],ty=topY(t);
 if(t<OUTS)return lerpCam([HX,-290,1.62],IN,ez(seg(t,.25,1.1)));
 if(t<S3)return lerpCam([TX,-190,1.62],[TX,-420,1.02],ez(seg(t,s[2]-.1,s[2]+.8)));
 if(t<S4)return lerpCam([690,-420,1],[705,-425,1.07],ez(seg(t,S3,S4)));
 if(t<CL){return lerpCam(lerpCam([TX,-240,1.25],[TX,ty-90,1.12],ez(seg(t,S4,S4+.5))),[TX,ty-115,2.05],ez(seg(t,s[5]+.1,SN-.25)))}
 if(t<S7){const p=pipFall(t),c=[TX,Math.min(-170,p[1]-60),1.25];return lerpCam(lerpCam([TX,topY(CL-.01)-115,2.05],c,ez(seg(t,CL,CL+.45))),[TX,-150,1.75],ez(seg(t,LANDP,s[6]+.2)))}
 if(t<WIDE){const c=lerpCam([TX+70,-235,1.02],[TX,ty-110,1.15],ez(seg(t,e[7]-.35,e[7]+.25)));return lerpCam(c,[TX+15,TOP-190,1.45],ez(seg(t,K8,HANG)))}
 if(t<S9)return lerpCam([TX+15,TOP-190,1.45],[TX,-4350,.142],ez(seg(t,WIDE,WIDE+1.05)));
 if(t<S10)return lerpCam(IN,[HX,-190,2.15],seg(t,S9,S10));
 if(t<JUMP)return lerpCam([HOME[0]-40,HOME[1]+30,1.7],[HOME[0]-60,HOME[1]+20,1.95],seg(t,S10,JUMP));
 const f=fallPos(t),c=[f[0],Math.min(f[1]+60,-225),mix(1.95,1.25,ez(seg(t,JUMP,JUMP+.3)))];return lerpCam(c,[HX,-225,1.9],ez(seg(t,CR-.12,CR+.5)))}
// chairs: pre-drawn sprites, origin = middle of the feet
const CC=['#ff8a5c','#ffcf4d','#5cc3b0','#ef6f8e','#7aa7ee','#b98be6'],SP=CC.map(q=>{const k=document.createElement('canvas');k.width=300;k.height=420;const h=k.getContext('2d');h.scale(4,4);h.translate(37.5,101);h.lineCap='round';h.lineJoin='round';const dk=mc(q,'#4a1f45',.35);
 h.strokeStyle=dk;h.lineWidth=6;h.beginPath();h.moveTo(-18,-42);h.lineTo(-22,-3);h.moveTo(16,-42);h.lineTo(20,-3);h.stroke();h.lineWidth=4;h.beginPath();h.moveTo(-20,-20);h.lineTo(18,-20);h.stroke();
 h.strokeStyle=q;h.lineWidth=7;h.beginPath();h.moveTo(-22,-44);h.lineTo(-27,-92);h.stroke();h.lineWidth=6;h.beginPath();h.moveTo(-10,-46);h.lineTo(-13,-90);h.stroke();h.lineWidth=12;h.beginPath();h.moveTo(-28,-91);h.lineTo(-8,-91);h.stroke();h.lineWidth=11;h.strokeStyle=q;h.beginPath();h.moveTo(-22,-43);h.lineTo(20,-43);h.stroke();h.strokeStyle='rgba(255,255,255,.4)';h.lineWidth=3;h.beginPath();h.moveTo(-20,-46);h.lineTo(18,-46);h.stroke();return k});
function chair(x,y,i,a,k){g.save();g.translate(x,y);if(a)g.rotate(a);const d=rnd(i*3+1)<.5?-1:1;g.scale((k||1)*d,k||1);g.drawImage(SP[Math.floor(rnd(i+11)*6)],-37.5,-101,75,105);g.restore()}
function stone(x,y,w,h,k,a){chair(x,y+18,k,0,1)}
function cpos(i,t){return single(t)?[0,-i*P]:[CX[i%5]*60,-Math.floor(i/5)*P]}
const HP=[];for(let i=0;i<300;i++){const q=rnd(i*7+2)+rnd(i*5+9)-1;HP.push([TX+q*215,-Math.pow(1-Math.abs(q),1.1)*250*rnd(i+77)-(1-Math.abs(q))*20,(rnd(i+31)-.5)*5])}
function pipFall(t){const u=seg(t,CL,LANDP);return[TX+Math.sin(u*3.14)*60,mix(-60*P,8,u*u)]}
function tower(t,y0,y1){ // y0 top, y1 bottom of the visible part
 if(t>=CL&&t<S7){const N=t>PICK?299:300;for(let i=0;i<N;i++){const[x,y]=cpos(i,t),h=-y/2760,u=seg(t,CL+(1-h)*.12+rnd(i)*.1,CL+.5+h*.75+rnd(i)*.12),q=u*u,X=mix(TX+x,HP[i][0],ez(u))+Math.sin(u*Math.PI)*(rnd(i+3)-.5)*420,Y=mix(y,HP[i][1],q)-(u>=1?Math.max(0,Math.sin(seg(t,CL+1.2,CL+1.5)*3.14))*18*rnd(i):0);if(Y>y0-120&&Y<y1+120)chair(X,Y,i,HP[i][2]*u+Math.sin(u*Math.PI)*3*(rnd(i+8)-.5),1)}return}
 const n=Math.floor(num(t)+.001);if(!n)return;const per=single(t)?1:5,a=Math.max(0,Math.floor(-y1/P)-1)*per,b=Math.min(n,(Math.ceil(-y0/P)+1)*per);
 for(let i=b-1;i>=a;i--){const[x,y]=cpos(i,t);chair(TX+x+sway(t,y),y,i,0,i>n-2?1.06:1)}}
// the little cloud. o: mood 1 happy -1 sad, open (arms), sq (squash), rain (length), eyes 'shut'
const puff=(q)=>{for(const[a,b,r]of q){g.beginPath();g.arc(a,b,r,0,7);g.fill()}};
function cloud(x,y,k,t,o={}){g.save();g.translate(x,y);g.rotate(o.a||0);
 if(o.rain){g.strokeStyle='#6fc4f2';g.lineCap='round';g.lineWidth=5*k;for(let i=0;i<9;i++){const p=(t*2.1+rnd(i+2))%1,X=(-56+i*14)*k;g.globalAlpha=1-p*.6;g.beginPath();g.moveTo(X,(26+p*o.rain)*k);g.lineTo(X-2,(40+p*o.rain)*k);g.stroke()}g.globalAlpha=1}
 g.scale(k*(1+(o.sq||0)*.35),k*(1-(o.sq||0)*.35));const B=[[-46,8,30],[-20,-16,38],[20,-20,42],[50,6,31],[0,14,34]];
 if(o.open){g.strokeStyle='#7f8fd0';g.lineCap='round';g.lineWidth=25;g.beginPath();g.moveTo(-60,0);g.lineTo(-100,-32);g.moveTo(60,0);g.lineTo(100,-32);g.stroke();g.strokeStyle='#fdfcff';g.lineWidth=16;g.stroke()}
 g.fillStyle='#7f8fd0';puff(B.map(q=>[q[0],q[1],q[2]+5]));g.fillStyle='#d5dcf7';puff(B);g.fillStyle='#fdfcff';puff(B.map(q=>[q[0]*.96-2,q[1]-7,q[2]-6]));
 g.fillStyle='rgba(255,140,165,.6)';for(const q of[-34,34]){g.beginPath();g.ellipse(q,10,11,7,0,0,7);g.fill()}
 g.fillStyle='#3a1226';g.strokeStyle='#3a1226';g.lineWidth=5;g.lineCap='round';const lx=o.look||0;
 for(const q of[-17,17]){g.beginPath();if(o.shut){g.arc(q+lx,2,8,Math.PI*1.1,Math.PI*1.9);g.stroke()}else{g.ellipse(q+lx,-2,6,9*((t+1.2)%3.1<.12?.15:1),0,0,7);g.fill()}}
 g.beginPath();if(o.open){g.arc(lx,8,13,0,Math.PI);g.fill()}else if(o.mood<0){g.arc(lx,20,8,Math.PI*1.15,Math.PI*1.85);g.stroke()}else{g.arc(lx,9,9,.25,Math.PI-.25);g.stroke()}g.restore()}
function big(x,y,k,col,sh){g.save();g.translate(x,y);g.scale(k,k);const B=[[-150,10,70],[-80,-40,90],[20,-70,105],[110,-20,85],[170,20,60],[0,20,90]];g.fillStyle=sh;puff(B.map(q=>[q[0],q[1]+14,q[2]]));g.fillStyle=col;puff(B);g.restore()}
// Pip's house, open like a doll's house. hole: 0 none 1 open 2 patched
const RW=292,EY=-292,AY=-520;
const roofY=x=>AY+Math.abs(x)*(EY-AY)/ -RW*-1;
function slab(a,b,jag){g.beginPath();const n=6;g.moveTo(a,roofY(a)-22);g.lineTo(b,roofY(b)-22);if(jag&1)for(let i=0;i<=n;i++)g.lineTo(b+(i%2?14:-6),roofY(b)-22+i*46/n);else g.lineTo(b,roofY(b)+24);g.lineTo(a,roofY(a)+24);if(jag&2)for(let i=n;i>=0;i--)g.lineTo(a+(i%2?-14:6),roofY(a)-22+i*46/n);g.fill()}
function house(t,nt){const hole=t<HIT||t>=CR?(t<HIT?0:1):t<S7?1:2,wet=t<S7?seg(t,s[1]-.3,OUTS)*1:0;g.save();g.translate(HX,0);
 g.fillStyle='#b8574f';g.fillRect(-150,-590,56,170);g.fillStyle='#8f3f45';g.fillRect(-158,-600,72,24);
 g.fillStyle='#7b4560';g.beginPath();g.moveTo(-240,6);g.lineTo(-240,EY+10);g.lineTo(0,AY+20);g.lineTo(240,EY+10);g.lineTo(240,6);g.fill();
 g.fillStyle=mc('#ffcf94','#f4a86e',nt);g.beginPath();g.moveTo(-222,0);g.lineTo(-222,EY+18);g.lineTo(0,AY+44);g.lineTo(222,EY+18);g.lineTo(222,0);g.fill();
 g.fillStyle='rgba(255,255,255,.16)';for(let i=-4;i<=4;i++)g.fillRect(i*50-7,EY+34,14,-EY-34);
 g.fillStyle='#c97a55';g.fillRect(-222,-14,444,18);
 // window, picture, shelf, lamp
 g.fillStyle='#7b4560';rr(-196,-236,96,96,48);g.fill();g.fillStyle=nt>.5?'#3a4590':'#bfe6f5';rr(-187,-227,78,78,39);g.fill();g.fillStyle='#7b4560';g.fillRect(-151,-228,6,80);g.fillRect(-188,-191,80,6);
 g.save();g.translate(150,-208);g.rotate(t<HIT?0:.22+Math.sin(t*5)*.05*Math.exp(-t));g.fillStyle='#7b4560';rr(-40,-32,80,64,6);g.fill();g.fillStyle='#8fd6c6';rr(-32,-24,64,48,4);g.fill();g.fillStyle='#ff6b57';g.beginPath();g.moveTo(-14,18);g.quadraticCurveTo(-8,-14,0,-16);g.quadraticCurveTo(8,-14,14,18);g.fill();g.restore();
 g.fillStyle='#7b4560';g.fillRect(118,-112,92,9);for(const[q,c2,h]of[[132,'#5cc3b0',34],[148,'#ffcf4d',28],[163,'#ef6f8e',36],[188,'#7aa7ee',22]]){g.fillStyle=c2;g.fillRect(q-6,-112-h,13,h)}
 g.fillStyle='#8a4a52';g.fillRect(-206,-62,58,10);g.fillRect(-182,-54,10,44);g.fillStyle='#ffe9a8';g.beginPath();g.moveTo(-198,-86);g.lineTo(-156,-86);g.lineTo(-166,-120);g.lineTo(-188,-120);g.fill();g.fillStyle='#7b4560';g.fillRect(-180,-86,6,24);
 {const q=g.createRadialGradient(-177,-95,10,-177,-95,230);q.addColorStop(0,`rgba(255,240,170,${.5*nt})`);q.addColorStop(1,'rgba(255,240,170,0)');g.fillStyle=q;g.fillRect(-222,-320,440,310)}
 // bed
 const bq=t<1?Math.sin(seg(t,BED,BED+.3)*Math.PI)*16:t>CR?Math.sin(seg(t,CR+.28,CR+.55)*Math.PI)*16:0;g.fillStyle='#7b4560';rr(-128,-96,18,96,6);g.fill();rr(126,-70,16,70,6);g.fill();g.fillStyle='#fff3e0';rr(-112,-58+bq,240,34,12);g.fill();g.fillStyle='#c9d7f7';rr(-106,-78+bq,70,28,14);g.fill();rr(-34,-78+bq,70,28,14);g.fill();g.fillStyle='#8a4a52';g.fillRect(-112,-28,240,14);
 g.restore();
 // blanket is drawn after the characters (see blanket)
 return{hole,wet}}
function roof(t,hole){g.save();g.translate(HX,0);g.fillStyle='#d8505c';if(!hole)slab(0,RW,0);else{slab(0,58,1);slab(166,RW,2)}g.fillStyle='#e8656a';slab(-RW,2,0);
 g.fillStyle='rgba(255,255,255,.22)';for(let i=0;i<6;i++){const x=-RW+22+i*46;g.beginPath();g.arc(x,roofY(x)-12,17,0,Math.PI);g.fill()}
 if(snow(t)>0){g.globalAlpha=snow(t);g.strokeStyle='#fbfdff';g.lineWidth=26;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(-RW,EY-28);g.lineTo(0,AY-26);g.lineTo(RW,EY-28);g.stroke();g.globalAlpha=1}
 if(hole==2)for(let i=0;i<3;i++){const x=78+i*34;g.save();g.translate(x,roofY(x)-14+i%2*6);g.rotate(.66+(i-1)*.16);g.fillStyle=['#e0b07a','#cf9660','#e8bf8c'][i];rr(-74,-13,148,26,5);g.fill();g.fillStyle='#6b3f3c';for(const q of[-60,60]){g.beginPath();g.arc(q,0,4,0,7);g.fill()}g.restore()}
 g.restore();
 for(const T0 of[HIT,CR])if(t>=T0&&t<T0+1.5)for(let i=0;i<22;i++){const u=t-T0,vx=(rnd(i+T0)-(T0==CR?.03:.2))*640,vy=-260-rnd(i+4)*620,x=HX+112+vx*u,y=-430+vy*u+1500*u*u*.75;if(y<-6||i%3){g.save();g.translate(x,Math.min(y,-8));g.rotate(u*(rnd(i+9)-.5)*22);g.fillStyle=['#d8505c','#e0b07a','#8f3f45'][i%3];rr(-19,-8,24+rnd(i)*26,15,3);g.fill();g.restore()}}}
function nhouse(x,wall,rf,vc,t,i){const sh=ez(seg(t,SHUT+i*.12,SHUT+.16+i*.12))*(t<S7?1:0);g.save();g.translate(x,0);g.fillStyle=wall;rr(-122,-300,244,306,14);g.fill();g.fillStyle='rgba(255,255,255,.18)';g.fillRect(-122,-64,244,12);g.fillStyle=rf;g.beginPath();g.moveTo(-158,-280);g.quadraticCurveTo(-60,-330,0,-455);g.quadraticCurveTo(60,-330,158,-280);g.fill();if(snow(t)>0){g.globalAlpha=snow(t);g.strokeStyle='#fbfdff';g.lineWidth=24;g.lineCap='round';g.beginPath();g.moveTo(-156,-288);g.quadraticCurveTo(-60,-334,0,-458);g.quadraticCurveTo(60,-334,156,-288);g.stroke();g.globalAlpha=1}
 g.fillStyle='#5b2c4c';rr(-74,-262,148,164,16);g.fill();g.save();rr(-64,-252,128,144,10);g.clip();g.fillStyle='#ffe2a0';g.fillRect(-70,-260,140,160);if(t<S7){const L=t>s[3]-.2;pip(0,-86-(L?Math.abs(Math.sin(t*15+i))*10:0),.98,-1,t+i,{col:vc,up:L,lean:L?Math.sin(t*15+i)*.1:0})}g.restore();
 g.fillStyle=mc(rf,'#3a1d44',.15);for(const d of[-1,1]){const w=mix(26,67,sh);g.save();g.translate(d*mix(98,33,sh),-180);rr(-w/2,-80,w,160,8);g.fill();g.fillStyle='rgba(255,255,255,.25)';for(let q=-60;q<70;q+=24)g.fillRect(-w/2+6,q,w-12,7);g.fillStyle=mc(rf,'#3a1d44',.15);g.restore()}
 g.fillStyle='#c97a55';rr(-84,-98,168,16,6);g.fill();g.restore()}
function tree(x,k,t,sn){g.save();g.translate(x,0);g.scale(k,k);g.fillStyle='#6b3f4c';rr(-13,-130,26,136,8);g.fill();const c2=mc(t<S7?'#f0923f':t<WIDE?'#dfe9fb':'#ff9fc0','#2b2c6b',dark(t)*.35);g.fillStyle=mc(c2,'#7a3b5c',.22);puff([[-46,-150,54],[44,-160,58],[0,-210,64]]);g.fillStyle=c2;puff([[-50,-160,44],[36,-174,48],[-6,-222,52]]);g.restore()}
function lantern(t,n){const a=ez(seg(t,OUTS+.1,OUTS+.5))*(1-ez(seg(t,S9-.3,S9-.02)));if(a<=0)return;const b=t>CL&&t<LANDP?Math.sin(t*30)*.06:0;g.save();g.translate(250,mix(-420,0,a));g.rotate(Math.sin(t*2)*.035+b);g.strokeStyle='#5b2c3c';g.lineWidth=7;g.beginPath();g.moveTo(0,-40);g.lineTo(0,170);g.stroke();
 g.fillStyle='#5b2c3c';rr(-62,166,124,24,9);g.fill();rr(-62,404,124,22,9);g.fill();g.fillStyle='#e8453f';g.beginPath();g.ellipse(0,297,156,116,0,0,7);g.fill();g.fillStyle='#ff6a4d';g.beginPath();g.ellipse(0,297,118,116,0,0,7);g.fill();g.fillStyle='#ffdf8e';g.beginPath();g.ellipse(0,297,132,88,0,0,7);g.fill();
 g.fillStyle='#4a1f35';g.textAlign='center';g.font='700 34px F';g.fillText('CHAIRS',0,256);g.font=`700 ${n>999?98:108}px F`;g.fillText(n,0,346);g.restore()}
const VC=['#8ad0b0','#f3b45c','#9d8be8','#6bb6e8','#e58fc0'];
const SC=[];for(let i=0;i<46;i++)SC.push([(rnd(i)-.5)*2600+TX,-1100-i*158,.4+rnd(i+5)*.7]);
function draw(t){g.setTransform(1,0,0,1,0,0);const nt=dark(t),sn=snow(t),[A,B]=sky(t),G=g.createLinearGradient(0,0,0,1500);G.addColorStop(0,A);G.addColorStop(1,B);g.fillStyle=G;g.fillRect(0,0,1080,1920);
 let[cx,cy,z]=cam(t);const shake=(a,d,q)=>{if(t>a&&t<a+d){const k=q*(1-(t-a)/d);cx+=Math.sin(t*71)*k;cy+=Math.sin(t*57)*k}};shake(HIT,.7,16);shake(SN,.4,7);shake(LANDP-.5,.9,14);shake(CR,.7,16);
 const wide=t>=WIDE&&t<S9?ez(seg(t,WIDE,WIDE+1.05)):0,high=cl(-cy/1500)*(1-wide);
 // stars / sun
 if(nt>.4||(t>at(5,.4)&&t<S7)){for(let i=0;i<70;i++){g.fillStyle=`rgba(255,248,220,${Math.max(nt,.4)*(.45+.45*Math.sin(t*3+i))})`;g.beginPath();g.arc(rnd(i)*1080,((rnd(i+50)*1500-cy*.12*z)%1500+1500)%1500,2.5+rnd(i+9)*4,0,7);g.fill()}}
 if(t>=S3&&t<at(5,.6)||t>=e[7]&&t<S9){const y=t<S4?430:t<S7?mix(760,1150,seg(t,S4,s[5])):mix(1120,560,ez(seg(t,K8,WIDE+1))),x=t<S7?800:760;let q=g.createRadialGradient(x,y,60,x,y,560);q.addColorStop(0,'rgba(255,248,200,.8)');q.addColorStop(1,'rgba(255,240,180,0)');g.fillStyle=q;g.fillRect(0,0,1080,1920);g.fillStyle='#fffbe2';g.beginPath();g.arc(x,y,96,0,7);g.fill()}
 const W=()=>g.setTransform(z,0,0,z,540-cx*z,900-cy*z),y0=cy-900/z,y1=cy+1020/z;W();
 // rainbow (payoff)
 if(wide>.2){const k=ez(seg(t,WIDE+.35,WIDE+1.15));g.lineWidth=270;['#ff6f7d','#ffa65c','#ffe06b','#7edb8f','#5fc3f2','#a78bf0'].forEach((q,i)=>{g.strokeStyle=q;g.globalAlpha=.85;g.beginPath();g.ellipse(TX,200,3350-i*262,6500-i*262,0,Math.PI,Math.PI*(1+k));g.stroke()});g.globalAlpha=1}
 // far sky clouds
 for(const[X,Y,k]of SC){const px=TX+(X-TX)*1,py=Y;if(py>y0-300&&py<y1+300&&Math.abs(X-TX)>250*k+150)big(px+Math.sin(t*.4+k*9)*20,py,k,mc('#ffffff',B,.45),mc(A,B,.6))}
 if(wide>.1)for(let i=0;i<16;i++){g.globalAlpha=wide;big(TX+(i%2?1:-1)*(1500+rnd(i+3)*2300),-1700-i*400,1.6+rnd(i+8)*1.4,'#ffffff','#bfe3f0');g.globalAlpha=1}
 // hills
 const gr=q=>mc(mc(q,'#26265f',nt*.62),'#dfeafa',sn*.8);
 if(y1>-1400||wide){if(wide>.01){g.globalAlpha=wide;for(let i=0;i<2;i++){g.fillStyle=['#7fc3c9','#6cbf9c'][i];g.beginPath();g.moveTo(-6000,900);for(let x=-6000;x<=6600;x+=60)g.lineTo(x,-520+i*300-Math.abs(((x/(1500-i*300)+i*.4+.2)%2+2)%2-1)*(900-i*350));g.lineTo(6600,900);g.fill()}g.globalAlpha=1}
 const pal=t<S7?['#a9b27c','#c9b56a','#d99a55']:t<WIDE?['#c5d7f0','#d4e2f6','#e4eefb']:['#7ed39a','#67c783','#54bb6e'];for(let i=0;i<3;i++){g.fillStyle=mc(mc(pal[i],'#26265f',nt*.62),B,.3-i*.12);g.beginPath();g.moveTo(-6000,300);for(let x=-6000;x<=6600;x+=50)g.lineTo(x,-190+i*62+Math.sin(x/(280+i*70)+i*2)*(48-i*8)+cx*0);g.lineTo(6600,300);g.fill()}}
 if(y1>-600){for(const[x,k]of[[-760,1.25],[-590,.9],[1180,1.2],[1390,1],[555+60,.0]])if(k)tree(x,k,t,sn);
 nhouse(700,'#f2c6a0','#4f9f9b','#8ad0b0',t,0);nhouse(1000,'#f6d98c','#9a68b8','#f3b45c',t,1);
 // ground
 g.fillStyle=mc(mc(t<S7?'#8d6a4a':t>=WIDE&&t<S9?'#8a6a5c':'#7a6a8a','#241f52',nt*.6),'#7f8fc0',sn*.5);g.fillRect(-6000,0,12600,4200);g.fillStyle=mc(mc(t<S7?'#b9a24d':'#5fc26a','#2d2f6e',nt*.6),'#f8fbff',sn);g.fillRect(-6000,-4,12600,wide?mix(60,140,wide):60);
 if(!wide){const A0=mc(mc(t<S7?'#6f4f3e':'#66577a','#1b1745',nt*.6),'#6f7fb2',sn*.5),A1=mc(mc(t<S7?'#5a3d38':'#54466b','#151238',nt*.6),'#5e6ca0',sn*.5);[[210,A0],[400,A1]].forEach(([Y,q],k)=>{g.fillStyle=q;g.beginPath();g.moveTo(-1700,2600);for(let x=-1700;x<2300;x+=40)g.lineTo(x,Y+Math.sin(x/(150+k*70)+k*2)*24);g.lineTo(2300,2600);g.fill()});
  for(let i=0;i<60;i++){const x=-1300+i*56+rnd(i)*40,y=110+rnd(i+13)*470,k=i%4;if(k==0){g.strokeStyle='rgba(255,235,210,.35)';g.lineWidth=6;g.beginPath();for(let a=0;a<13;a+=.3)g.lineTo(x+Math.cos(a)*(2+a*1.7),y+Math.sin(a)*(2+a*1.7));g.stroke()}else{g.fillStyle=k==1?'rgba(255,235,210,.22)':'rgba(20,8,40,.18)';g.beginPath();g.ellipse(x,y,16+rnd(i+3)*20,10+rnd(i+5)*10,rnd(i),0,7);g.fill()}}}
 for(let x=-1500;x<2100;x+=60){g.beginPath();g.arc(x,54,32,0,Math.PI);g.fill()}
 for(let i=0;i<40;i++){const x=-900+i*58+rnd(i)*30;if(sn<.5&&!wide&&(x<HX-260||x>HX+260)){g.strokeStyle=mc('#8c8a3c','#26265f',nt*.6);g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(x,0);g.lineTo(x-6,-16);g.moveTo(x+5,0);g.lineTo(x+9,-19);g.stroke()}}
 const hh=house(t,Math.max(nt,sn*.4));
 // characters inside
 if(t<OUTS){const fl=ez(seg(t,1.05,1.5)),k=seg(t,HIT-.07,BED),cxx=mix(HX+150,HX+45,k),cyy=t<BED?mix(-560,-92,k*k*.6+k*.4):mix(-88,-262,fl)-Math.sin(seg(t,BED+.15,.95)*Math.PI)*34;
  // room rain
  if(t>1.25){g.strokeStyle='#8fd4f7';g.lineWidth=4.5;g.lineCap='round';for(let i=0;i<54;i++){const p=(t*1.9+rnd(i))%1,x=HX-210+i*7.9,h=-225+p*225;g.globalAlpha=cl((t-1.25)*3)*(1-p*.3);g.beginPath();g.moveTo(x,h);g.lineTo(x-2,h+17);g.stroke()}g.globalAlpha=1}
  const u=seg(t,BED-.02,1.0),px=mix(HX-62,HX-128,u),py=t<BED?-62:mix(-62,-4,u*u)-Math.sin(u*Math.PI)*215;
  if(t<1.35){g.save();g.translate(mix(HX+20,HX+150,u),mix(-52,-22,u)-Math.sin(u*Math.PI)*150);g.rotate(u*.9*(1-u)*3);g.fillStyle='#5cc3b0';g.beginPath();g.moveTo(-90,10);g.quadraticCurveTo(-40,-36-Math.sin(t*20)*14*(1-u),10,-8);g.quadraticCurveTo(50,-26,84,12);g.lineTo(70,24);g.lineTo(-84,24);g.fill();g.fillStyle='#ffe08a';for(const q of[-50,-10,34]){g.beginPath();g.arc(q,4,7,0,7);g.fill()}g.restore()}
  cloud(cxx,cyy,1.0,t,{a:t<BED?.35:Math.sin(t*3)*.06,sq:t<BED?-.25:Math.sin(seg(t,BED,BED+.35)*Math.PI)*.8,mood:1,look:t>1.1?-7:0,shut:t>.4&&t<.8});
  if(t<BED+.02)pip(HX-62,-56,1.05,1,.05+t,{up:t>HIT,lean:-.35}); // jolted awake
  else pip(px,py,1.15,1,t+.6,{up:u<1,lean:u<1?-u*6.283:.02,sad:u>=1,wind:u<1?2.4:1});
  if(t>s[1]-.2){const lv=mix(0,38,seg(t,s[1]-.2,OUTS));g.fillStyle='rgba(80,175,235,.62)';g.beginPath();g.moveTo(HX-222,4);for(let q=-222;q<=222;q+=12)g.lineTo(HX+q,-lv+Math.sin(q/26+t*7)*4);g.lineTo(HX+222,4);g.fill();g.save();g.translate(HX+120,-lv-4);g.rotate(Math.sin(t*4)*.15);g.fillStyle='#ffcf4d';g.beginPath();g.arc(0,0,22,0,Math.PI);g.fill();g.restore()}
 }else if(t>=S9&&t<CR+3){const cr=t>=CR,fp=fallPos(t),lnd=CR+.28,hug=t>lnd+.12,bob=hug?Math.abs(Math.sin(t*9))*10:0;
  if(hug){g.strokeStyle='#8fd4f7';g.lineWidth=4.5;g.lineCap='round';for(let i=0;i<30;i++){const p=(t*1.9+rnd(i))%1,x=HX-100+i*8,h=-190+p*140;g.globalAlpha=.9;g.beginPath();g.moveTo(x,h);g.lineTo(x-2,h+15);g.stroke()}g.globalAlpha=1}
  const cd=t>=JUMP?1:0;
  const PP=()=>pip(HX-(cr?82:58),-42-bob,1.15,1,t<S10?t*.7:t,{sad:!cr,up:cr,lean:cr?.1:.0,wind:cr?2:.25});if(!cr)PP();
  if(cr){const k=seg(t,lnd,lnd+.4);cloud(mix(fp[0],HX+78,ez(seg(t,lnd-.1,lnd+.2))),t<lnd?fp[1]:-102-bob,1,t,{open:1,a:t<lnd?-.3:-.12,sq:t>lnd?Math.sin(k*Math.PI)*.5:-.2,shut:hug});PP()}
  g.fillStyle='#5cc3b0';g.beginPath();g.moveTo(HX-114,-26);g.quadraticCurveTo(HX-100,-62,HX-50,-58);g.quadraticCurveTo(HX+30,-52-(cr?0:0),HX+130,-56);g.lineTo(HX+132,-24);g.fill();g.fillStyle='#ffe08a';for(const q of[-76,-28,22,70,112]){g.beginPath();g.arc(HX+q,-40,7,0,7);g.fill()}
  if(hug){for(let i=0;i<3;i++){const p=(t-lnd-.12-i*.25)/1.1;if(p>0&&p<1){g.save();g.translate(HX+(i-1)*70+10,-200-p*110);g.scale(1.5,1.5);g.globalAlpha=1-p;g.fillStyle='#ff5d7d';g.beginPath();g.moveTo(0,10);g.bezierCurveTo(-24,-8,-10,-22,0,-9);g.bezierCurveTo(10,-22,24,-8,0,10);g.fill();g.restore()}}}}
 roof(t,hh.hole)}
 // birds passing during the climb
 if(t>S4&&t<SN)for(let i=0;i<7;i++){const Y=-500-i*330,X=TX+((t*120+i*260)%900-450)*(i%2?1:-1);g.strokeStyle='#5b2c5c';g.lineWidth=7;g.lineCap='round';const w=Math.sin(t*14+i)*16;g.beginPath();g.moveTo(X-26,Y-w);g.quadraticCurveTo(X-8,Y-12,X,Y);g.quadraticCurveTo(X+8,Y-12,X+26,Y-w);g.stroke()}
 // sea of clouds, back
 const sea=y0<SEA+700&&t>=e[7]-.5||wide,sc=t>=S9?['#8d8fd6','#5c5aa8']:[mc('#fff1e6','#ffffff',wide),mc('#f0a5b0','#a9d6ee',ez(seg(t,HANG,WIDE+.6)))];
 if(sea)for(let i=-10;i<=10;i++)big(TX+i*430+rnd(i+30)*120,SEA-30-rnd(i+20)*150,1.35+rnd(i+40)*.6,mc(sc[0],sc[1],.35),mc(sc[1],A,.35));
 if(t>=OUTS&&t<S9)tower(t,y0,y1);
 // home place of the little cloud: its family
 if(sea&&t>K8-.8){const w=Math.sin(t*1.3)*8;big(HOME[0]+330,HOME[1]+40+w,1.05,sc[0],sc[1]);big(HOME[0]-390,HOME[1]+90-w,.9,sc[0],sc[1]);big(HOME[0]+30,HOME[1]+165,t>=S9?.95:.001,sc[0],sc[1])}
 // after hanging: light
 if(t>HANG&&t<S9){const k=ez(seg(t,HANG,HANG+.5)),x=HOME[0],y=HOME[1],q=g.createRadialGradient(x,y,20,x,y,1500*k+30);q.addColorStop(0,'rgba(255,255,225,.95)');q.addColorStop(.35,'rgba(255,245,180,.45)');q.addColorStop(1,'rgba(255,245,180,0)');g.fillStyle=q;g.globalAlpha=1-wide*.5;g.fillRect(x-1600,y-1600,3200,3200);g.globalAlpha=1}
 // villagers in winter bring their own chairs
 if(t>=S7&&t<e[7]+.6)for(let i=0;i<5;i++){const x=TX+190+i*118-((t-S7)*150)%118;pip(x,6,.95,-1,t+i*.37,{col:VC[i],walk:1,carry:i*3+Math.floor((t-S7)*150/118)*3+2})}
 if(t>=S7&&t<e[7]+.6)for(let i=0;i<4;i++){const p=((t-S7)*1.7+i/4)%1,Y=mix(-120,topY(t)-20,p),X=TX+mix(200,40,p*p);chair(X,Y-Math.sin(p*Math.PI)*90,i+9,p*6.28,1)}
 // Pip and the cloud on the tower
 if(t>=OUTS&&t<CL&&!(t>=CL)){const ty=topY(t),sx=TX+sway(t,ty);let hop=0,o={up:1},pt=t,dir=1,ck={rain:115,mood:1,look:0},cd=0;
  if(t<at(2,.3))hop=Math.pow(Math.abs(Math.sin((t-OUTS)*5.2)),.8)*46;else if(t<e[2])hop=Math.abs(Math.sin(t*20))*10;else if(t<S4){o.sad=1;dir=1}else if(t<s[5]+.3){hop=Math.abs(Math.sin(t*17))*16;ck.rain=125}
  const w1=ez(seg(t,at(5,.45),SN-.08)),ac=ez(seg(t,SN-.08,SN+.05));if(w1>0){o.lean=mix(-.28*w1,.42,ac);pt=2.72;o.wind=1+ac*3;cd=ac;if(ac<.1)hop=w1*8}
  if(ac<.5)cloud(sx+4,ty-190-hop,1,t,{...ck,look:0});else{const u=seg(t,SN,CL);cloud(sx+4+u*46,ty-196-u*70,1,t,{open:1,a:u*.6})}
  pip(sx,ty+2-hop,1.15,dir,pt,ac>.5?{...o,up:0}:o);
  if(ac>.3){const u=t-SN+.05;for(let i=0;i<26;i++){const a=(rnd(i)-.5)*.9+.1,r=(90+rnd(i+6)*330)*Math.pow(u*2.2,.6);g.fillStyle=i%2?'#e8f6ff':'#a9dcf7';g.globalAlpha=cl(1.2-u*2);g.beginPath();g.arc(sx+62+Math.cos(a)*r,ty-70+Math.sin(a)*r,4+rnd(i+3)*8,0,7);g.fill()}g.globalAlpha=1}}
 else if(t>=CL&&t<S7){const[px,py]=pipFall(t),fly=t<LANDP,cu=ez(seg(t,CL,s[6]-.2)),cyy=mix(-60*P-260,-215,cu),up=t>=PICK,look=t>=s[6]&&!up?Math.sin((t-s[6])*4)*.12:0;
  if(fly)pip(px,py,1.15,1,t,{up:1,lean:(t-CL)*7.5,wind:3});else{const b=Math.sin(seg(t,LANDP,LANDP+.25)*Math.PI);pip(TX,10+b*8,1.35,t>=s[6]&&t<PICK-.2&&Math.sin((t-s[6])*4.2)<0?-1:1,t,up?{carry:0,lean:Math.sin(t*3)*.02}:{sad:1,wind:.4});
   if(!up&&t<s[6]+.1){g.save();g.translate(TX-2,-212+b*8);g.rotate(2.85);chair(0,46,4,0,.9);g.restore()}}
  cloud(mix(TX+60,TX+135,cu),cyy+Math.sin(t*2.4)*6,1,t,{mood:1,look:cu>.9?-8:0,a:Math.sin(t*2)*.05,open:t<CL+.4,rain:t>s[6]?90:0})}
 else if(t>=S7&&t<S9){const ty=topY(t),sx=TX+sway(t,ty)*(1-wide),hop=t<K8?Math.abs(Math.sin(t*18))*14:t<HANG?mix(0,34,ez(seg(t,HANG-.5,HANG))):Math.abs(Math.sin(t*8))*26,k=ez(seg(t,HANG-.12,HANG+.45)),px=[sx+4,ty-190-hop];
  if(t<HANG+2.2)cloud(mix(px[0],HOME[0],k),mix(px[1],HOME[1],k)-Math.sin(k*Math.PI)*40,1,t,{rain:t<K8+.2?115:0,mood:t>K8+.5&&t<HANG+.1?-1:1,look:t>HANG?-8:0});
  pip(sx-(t>HANG?k*30:0),ty+2-hop,1.15,1,t,{up:1,wind:1.6})}
 else if(t>=S10&&t<CR){const f=fallPos(t);if(t<JUMP){const c2=ez(seg(t,JUMP-.35,JUMP-.05)),pk=ez(seg(t,S10,S10+.4));cloud(HOME[0]-mix(20,120,pk),HOME[1]-6+c2*22,1.05,t,{mood:1,look:-9,sq:c2*.6,a:-.12*pk,open:0})}
  else{g.strokeStyle='rgba(220,230,255,.55)';g.lineWidth=8;g.lineCap='round';for(let i=0;i<7;i++){const X=f[0]-75+i*25,L=200+rnd(i+Math.floor(t*30))*260;g.beginPath();g.moveTo(X,f[1]-90);g.lineTo(X+10,f[1]-90-L);g.stroke()}cloud(f[0],f[1],1.05,t,{open:1,sq:-.22,a:Math.sin(t*20)*.05})}}
 // sea of clouds, front
 if(sea)for(let i=-10;i<=10;i++)big(TX+215+i*430+rnd(i+60)*100,SEA+130+rnd(i+70)*110,1.5+rnd(i+80)*.5,sc[0],sc[1]);
 if(sea&&!wide&&y1>SEA+260&&y1<SEA+800){g.fillStyle=sc[1];g.fillRect(TX-3000,SEA+330,6000,480)}
 // spring in the wide shot
 if(wide>.3){for(let i=0;i<90;i++){const x=TX+(i-45)*84+rnd(i)*50,k=ez(seg(t,WIDE+.7+Math.abs(x-TX)/7000,WIDE+1+Math.abs(x-TX)/7000));if(k>0&&!(x>HX-280&&x<1150)){g.fillStyle=['#ff7fa5','#ffcf4d','#ffffff','#b48cf0'][i%4];const h=60+rnd(i+3)*90;g.beginPath();g.arc(x,-h*k,46*k,0,7);g.fill()}}}
 g.setTransform(1,0,0,1,0,0);
 // snow
 if(sn>.05&&t<K8+.1){g.fillStyle='#fff';const v=t>e[7]?(t-e[7])*1500:0;for(let i=0;i<110;i++){const r=4+rnd(i+2)*8,y=((rnd(i)*1920+t*(170+rnd(i+7)*170)+v)%1960)-20;g.globalAlpha=.85*(1-seg(t,K8-.3,K8+.1));g.beginPath();g.arc((rnd(i+90)*1120+Math.sin(t*1.5+i)*30)%1100,y,r,0,7);g.fill()}g.globalAlpha=1}
 lantern(t,Math.floor(num(t)+.001));
 captions(t)}
