const s=T.lines.map(l=>l.start),e=T.lines.map(l=>l.end),M=60,BR=e[5]-.35,B=e[7]+.2,OUT=B+1.4;

const DR=[e[6]-.75,e[6]-.05,e[6]+.6];
const DK=[[s[1]+.3,0],[e[1],3],[s[2]+.5,10],[e[2]+.3,16],[s[3]+.6,50],[s[4],53],[s[5]-.3,88],[s[5]+1.0,99],[s[7],99],[e[7],100]];
function dep(t){if(t<=DK[0][0])return 0;for(let i=1;i<DK.length;i++)if(t<DK[i][0])return mix(DK[i-1][1],DK[i][1],seg(t,DK[i-1][0],DK[i][0]));return 100}
const lvl=t=>mix(6000,-20,Math.pow(seg(t,B,OUT),1.6));
const bloom=t=>seg(t,OUT-.1,OUT+1.3);
const dune=(x,i)=>-60-i*46+Math.sin(x/(330+i*90)+i*2.1)*(26+i*16);
const surf=x=>Math.abs(x)<200?0:Math.sin((Math.abs(x)-200)/260)*-14;
function cam(t){const py=t<B?dep(t)*M:lvl(t);
 if(t<s[1]){const k=ez(seg(t,0,.7));return[mix(40,0,k),mix(-250,-110,k),mix(2,1.55,ez(seg(t,.7,1.6)))]}
 if(t<s[4]-.1){return[0,mix(-110,py-110,ez(seg(t,s[1],s[1]+.5))),1.55]}
 if(t<s[5]-.25)return[0,-150,mix(1,1.08,seg(t,s[4],s[5]))];
 if(t<B)return[0,py-70,mix(1.6,2,ez(seg(t,BR,e[6])))];
 if(t<OUT)return[0,py-110,mix(2,1.3,ez(seg(t,B,B+.5)))];
 const k=ez(seg(t,s[9]-.35,s[9]+1.1));return[0,mix(mix(-130,-170,ez(seg(t,OUT,OUT+.5))),3548,k),Math.exp(mix(Math.log(mix(1.3,1.02,ez(seg(t,OUT,OUT+.6)))),Math.log(.155),k))]}
function deco(i){const d=5+i*3.1,x=(i%2?1:-1)*(185+rnd(i)*120),y=d*M;g.save();g.translate(x,y);g.rotate(rnd(i+5)*2-1);g.lineCap='round';const k=i%5;
 if(k==0){g.strokeStyle='#f1dcb8';g.lineWidth=8;g.beginPath();for(let a=0;a<15;a+=.2){const r=3+a*2.5;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.stroke()}
 else if(k==1){g.fillStyle='#f1e6d0';rr(-34,-7,68,14,7);g.fill();for(const q of[[-36,-8],[-36,8],[36,-8],[36,8]]){g.beginPath();g.arc(q[0],q[1],11,0,7);g.fill()}}
 else if(k==2){for(const q of[[-18,0,'#7ee0d0'],[8,-10,'#b48cf0'],[24,6,'#ffcf4d']]){g.fillStyle=q[2];g.beginPath();g.moveTo(q[0]-13,q[1]);g.lineTo(q[0],q[1]-28);g.lineTo(q[0]+13,q[1]);g.lineTo(q[0],q[1]+18);g.fill()}}
 else if(k==3){g.strokeStyle='#f1e6d0';g.lineWidth=6;g.beginPath();g.moveTo(-34,0);g.lineTo(36,0);for(let q=-18;q<30;q+=14){g.moveTo(q,-15);g.lineTo(q+5,15)}g.moveTo(36,0);g.lineTo(52,-14);g.moveTo(36,0);g.lineTo(52,14);g.stroke();g.fillStyle='#f1e6d0';g.beginPath();g.arc(-42,0,15,0,7);g.fill()}
 else{g.fillStyle='rgba(255,235,210,.3)';for(const q of[[-22,4,16],[8,-8,22],[34,10,12]]){g.beginPath();g.ellipse(q[0],q[1],q[2],q[2]*.75,0,0,7);g.fill()}}g.restore()}
function hut(x,sc,col){g.save();g.translate(x,surf(x));g.scale(sc,sc);g.fillStyle=col;g.beginPath();g.moveTo(-92,4);g.bezierCurveTo(-92,-160,92,-160,92,4);g.fill();g.fillStyle='#5b2c3c';g.beginPath();g.moveTo(-24,4);g.bezierCurveTo(-24,-76,24,-76,24,4);g.fill();g.fillStyle='#fff3dc';for(let i=-2;i<3;i++){g.beginPath();g.arc(i*24,-92+Math.abs(i)*7,6,0,7);g.fill()}g.restore()}
function shovel(a,broken){g.save();g.rotate(a);g.lineCap='round';g.strokeStyle='#c98a4b';g.lineWidth=9;g.beginPath();g.moveTo(0,-62);g.lineTo(0,broken?-6:34);g.stroke();if(!broken){g.fillStyle='#dfe7f0';g.beginPath();g.moveTo(-19,28);g.lineTo(19,28);g.lineTo(15,58);g.quadraticCurveTo(0,78,-15,58);g.fill()}g.restore()}
const VC=['#8ad0b0','#f3b45c','#9d8be8','#6bb6e8'];
function draw(t){g.setTransform(1,0,0,1,0,0);const bl=bloom(t),dusk=t>s[4]-.1&&t<s[5]-.25?1:0,d=dep(t),py=t<B?d*M:lvl(t),wide=ez(seg(t,s[9]-.35,s[9]+1.1));
 const G=g.createLinearGradient(0,0,0,1100);G.addColorStop(0,mc(mc('#f7b267','#4b2a63',dusk),'#58c4e0',bl));G.addColorStop(1,mc(mc('#ffe3b0','#f2805f',dusk),'#e4f7e6',bl));g.fillStyle=G;g.fillRect(0,0,1080,1920);
 let[cx,cy,z]=cam(t);if(t>B-.5&&t<OUT){const q=t<B?5:9;cx+=Math.sin(t*71)*q;cy+=Math.sin(t*57)*q}
 g.setTransform(z,0,0,z,540-cx*z,900-cy*z);
 g.fillStyle=mc(mc('#fff2c4','#ffcf8a',dusk),'#fff6c9',bl);g.beginPath();g.arc(250,dusk?-330+(t-s[4])*50:-560,100,0,7);g.fill();
 for(let i=2;i>=0;i--){g.fillStyle=mc(mc(['#e59a5c','#efb476','#f5c78c'][i],'#8a4a6b',dusk*.7),['#5fb87a','#83cc8c','#a9dda4'][i],bl);g.beginPath();g.moveTo(-4200,300);for(let x=-4200;x<=4200;x+=40)g.lineTo(x,dune(x,i));g.lineTo(4200,300);g.fill()}
 hut(-440,1.15,'#e8765c');hut(430,1,'#f0a35e');hut(640,1.2,'#d8648a');
 // strata
 const S=[[0,'#d98a4a'],[12,'#c26a45'],[30,'#a34d4e'],[55,'#7a3b5c'],[80,'#523063'],[104,'#38265a'],[130,'#281d49']];
 S.forEach(([q,col],i)=>{g.fillStyle=col;g.beginPath();g.moveTo(-4200,11500);for(let x=-4200;x<=4200;x+=30)g.lineTo(x,i?q*M+Math.sin(x/210+i)*26:surf(x));g.lineTo(4200,11500);g.fill()});
 // surface crust
 g.lineWidth=20;g.strokeStyle=mc('#f3c083','#b06a6a',dusk*.6);g.beginPath();for(let x=-4200;x<=4200;x+=30)g.lineTo(x,surf(x)+8);g.stroke();
 if(!bl){g.strokeStyle='#a9603a';g.lineWidth=5;for(let i=0;i<9;i++){const x=-560+i*140+rnd(i)*40;g.beginPath();g.moveTo(x,6);g.lineTo(x+14,26);g.lineTo(x-2,44);g.moveTo(x+14,26);g.lineTo(x+32,38);g.stroke()}}
 else{const R=bl*4300;g.strokeStyle='#5fbf5a';g.lineWidth=26;g.beginPath();for(let x=-R;x<=R;x+=30)g.lineTo(x,surf(x)+4);g.stroke();
  for(let i=0;i<34;i++){const x=(i%2?1:-1)*(150+i*24+rnd(i)*20),k=ez(seg(t,OUT+Math.abs(x)/1100,OUT+.3+Math.abs(x)/1100));if(k>0){g.save();g.translate(x,surf(x)-4);g.scale(k,k);const h=26+rnd(i+2)*34,w=Math.sin(t*3+i)*5;g.strokeStyle='#3f9a4c';g.lineWidth=6;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(0,-h/2,w,-h);g.stroke();g.fillStyle=['#ff7fa5','#ffcf4d','#fff','#b48cf0'][i%4];for(let a=0;a<5;a++){g.beginPath();g.arc(w+Math.cos(a*1.257)*9,-h+Math.sin(a*1.257)*9,7.5,0,7);g.fill()}g.fillStyle='#e2703a';g.beginPath();g.arc(w,-h,6,0,7);g.fill();g.restore()}}}
 for(let i=0;i<31;i++)deco(i);
 // hidden water
 const wg=.75+.25*Math.sin(t*2.5);let q=g.createRadialGradient(0,6330,40,0,6330,620);q.addColorStop(0,`rgba(90,210,255,${.55*wg})`);q.addColorStop(1,'rgba(90,210,255,0)');g.fillStyle=q;g.fillRect(-650,5700,1300,1300);
 g.fillStyle='#2f9fe0';g.beginPath();g.moveTo(-430,6330);g.bezierCurveTo(-400,6020,-150,6085,0,6070);g.bezierCurveTo(190,6060,400,6040,430,6330);g.bezierCurveTo(400,6640,-400,6640,-430,6330);g.fill();
 g.strokeStyle='rgba(230,250,255,.6)';g.lineWidth=7;for(let i=0;i<3;i++){g.beginPath();for(let x=-300+i*60;x<=300-i*60;x+=15)g.lineTo(x,6190+i*90+Math.sin(x/38+t*3+i)*8);g.stroke()}
 // shaft
 if(d>0){const bot=t<B?d*M:6120;g.fillStyle='#24142e';rr(-122,-2,244,bot+2,t<B?26:4);g.fill();g.fillStyle='rgba(255,200,140,.13)';g.fillRect(-122,0,12,bot-20);g.fillRect(110,0,12,bot-20);
  g.fillStyle='#fff1d6';g.textAlign='left';for(let m=5;m<=d;m+=5){g.globalAlpha=.6*(1-wide);g.fillRect(-122,m*M-3,30,6);if(m%10==0){g.font='700 30px F';g.fillText(m,-84,m*M+10)}}g.globalAlpha=1}
 // water column
 if(t>=B){const y=lvl(t);g.fillStyle='#2f9fe0';g.fillRect(-122,y,244,6130-y);g.fillStyle='rgba(255,255,255,.22)';for(let i=0;i<60;i++){const by=6100-((i*137+t*1500)%6100);if(by>y){g.beginPath();g.arc(-95+rnd(i)*190,by,5+rnd(i+4)*10,0,7);g.fill()}}
  g.fillStyle='#e6f8ff';for(let i=0;i<12;i++){g.beginPath();g.arc(-110+i*20,y+Math.sin(t*16+i*2)*9,15,0,7);g.fill()}
  if(t>OUT-.05){const h=(230+Math.sin(t*9)*16)*ez(seg(t,OUT-.05,OUT+.25));g.fillStyle='#4db8ef';g.beginPath();g.moveTo(-70,0);g.quadraticCurveTo(-34,-h*.7,-60,-h);g.quadraticCurveTo(0,-h-46,60,-h);g.quadraticCurveTo(34,-h*.7,70,0);g.fill();for(let i=0;i<46;i++){const p=(t*1.25+rnd(i))%1,vx=(rnd(i+30)-.5)*560,X=vx*p,Y=-h-200*p+560*p*p;if(Y<0){g.fillStyle=i%3?'#7fd0f7':'#e6f8ff';g.beginPath();g.arc(X,Y,6+rnd(i+8)*8,0,7);g.fill()}}}}
 // final marks
 if(wide>.3){for(let m=1;m<=99;m++){const k=seg(t,s[9]+.5+m*.0155,s[9]+.62+m*.0155);if(k>0){const big=m%10==0;g.fillStyle=m==99?'#ffcf4d':'#fff1d6';g.globalAlpha=wide*k;const w=(big?420:210)*(1+.5*(1-k));g.fillRect(-190-w,m*M-9,w,18);if(big){g.font='700 250px F';g.textAlign='right';g.fillText(m,-690,m*M+85)}}}g.globalAlpha=1}
 // opening: bucket and last drop
 if(t<s[1]+.2){const a=1-ez(seg(t,s[1]-.1,s[1]+.2)),tip=ez(seg(t,0,.22))*2.1;g.globalAlpha=a;g.save();g.translate(0,-330);g.strokeStyle='#7a4a35';g.lineWidth=7;g.beginPath();g.moveTo(0,-600);g.lineTo(0,-20);g.stroke();g.rotate(tip+Math.sin(t*11)*.12);g.fillStyle='#b8744a';g.beginPath();g.moveTo(-50,-36);g.lineTo(50,-36);g.lineTo(38,48);g.lineTo(-38,48);g.fill();g.fillStyle='#7a4a35';g.fillRect(-48,-22,96,10);g.fillRect(-42,22,84,10);g.restore();
  const f=seg(t,.12,.75),X=34,Y=mix(-300,-6,f*f);if(f<1){g.fillStyle='#39a9ea';g.beginPath();g.moveTo(X,Y-36);g.quadraticCurveTo(X+24,Y-4,X,Y+8);g.quadraticCurveTo(X-24,Y-4,X,Y-36);g.fill()}else{const k=seg(t,.75,1.7);for(let i=0;i<7;i++){g.fillStyle=`rgba(255,255,255,${.75*(1-k)})`;g.beginPath();g.arc(X+(rnd(i)-.5)*100*k,-10-k*150*(.5+rnd(i+3)),12+k*16,0,7);g.fill()}}g.globalAlpha=1;
  }
 // villagers
 const face=t<s[1]?1:0;for(let i=0;i<4;i++){const side=i%2?1:-1,home=side*(215+(i>>1)*95);let x=home,o={col:VC[i],sad:1},dir=-side,y=0;
  if(t<s[1]){if(t<.75)o={col:VC[i],up:1};y=t<.75?-Math.abs(Math.sin(t*12+i))*18:0}
  else if(dusk){x=home+side*(t-s[4]+.1)*170;dir=side;o.walk=1}
  else if(t>=OUT){x=home+side*140*(1-ez(seg(t,OUT,OUT+.7)));o={col:VC[i],up:1};y=-Math.abs(Math.sin(t*8+i*1.3))*34}
  else if(t>s[4])continue;
  pip(x,surf(x)+y,.92,dir,t+i,o)}
 // pip
 if(t<s[1]-.0){const x=-110;pip(x,0,1,1,t,t<.75?{up:1}:{sad:t<e[0]-.3})}
 else if(t<s[4]-.1||(t>=s[5]-.25&&t<BR)){const w=t*(t>s[2]?26:17),dir=Math.floor(t*1.4)%2?1:-1,x=dir*-22,dig=Math.sin(w);const y=d*M;for(let i=0;i<14;i++){const p=(t*2.3+rnd(i))%1,X=x+dir*40-dir*(40+rnd(i+3)*90)*p*1.3,Y=y-10-300*p+(320+rnd(i)*120)*p*p;g.fillStyle=['#f0b274','#d98a5a','#8a5570'][i%3];g.beginPath();g.arc(cl(X,-112,112),Math.min(y,Y),5+rnd(i+6)*7,0,7);g.fill()}pip(x,y+dig*3,1,dir,t,{lean:.1+dig*.1});g.save();g.translate(x+dir*46,y-46+dig*18);g.scale(dir,1);shovel(-.35+dig*.35);g.restore();
}
 else if(t>=BR&&t<s[7]){const y=99*M,sit=ez(seg(t,s[6],s[6]+.3)),hear=t>e[6]-.75;pip(-14,y+sit*12,1,1,hear?t:t*.4,{sad:!hear,lean:hear?.16:-.05,wind:.3});const k=t-BR;g.save();g.translate(38+Math.min(k,.6)*30,Math.min(y-8,y-60-240*k+900*k*k));g.rotate(Math.min(k*9,1.57));shovel(0,1);g.restore();g.save();g.translate(64,y-34);g.rotate(.5);g.fillStyle='#dfe7f0';g.beginPath();g.moveTo(-19,-20);g.lineTo(19,-20);g.lineTo(15,12);g.quadraticCurveTo(0,32,-15,12);g.fill();g.restore();
  if(k<.35){g.strokeStyle='#fff1d6';g.lineWidth=6;for(let i=0;i<8;i++){const a=i*.785;g.beginPath();g.moveTo(40+Math.cos(a)*(20+k*160),y-55+Math.sin(a)*(20+k*160));g.lineTo(40+Math.cos(a)*(38+k*200),y-55+Math.sin(a)*(38+k*200));g.stroke()}}
  for(const q of DR){const p=(t-q)/.9;if(p>0&&p<1){g.strokeStyle=`rgba(150,230,255,${1-p})`;g.lineWidth=7;for(const o of[0,45]){g.beginPath();g.arc(0,6110,40+p*210+o,Math.PI*1.2,Math.PI*1.8);g.stroke()}}}}
 else if(t>=s[7]&&t<B){const y=d*M,k=Math.sin(t*30);for(let i=0;i<18;i++){const p=(t*2.8+rnd(i))%1,X=(rnd(i+3)-.5)*230*p,Y=y-6-330*p+400*p*p;g.fillStyle=t>B-.6&&i%2?'#6ccaf5':['#8a6aa0','#6a4a86'][i%2];g.beginPath();g.arc(X,Math.min(y,Y),5+rnd(i+6)*8,0,7);g.fill()}pip(0,y+k*5,1,1,t,{lean:.22+k*.08});}
 else if(t>=B&&t<OUT)pip(0,lvl(t)+14,1,1,t,{up:1,wind:2.5,lean:Math.sin(t*18)*.12});
 else if(t>=OUT){const k=seg(t,OUT,OUT+.65),x=mix(0,-150,k),y=-20*(1-k)-Math.sin(k*Math.PI)*330;pip(x,k<1?y:-Math.abs(Math.sin(t*7))*(t<s[9]?22:0),1,1,t,{up:t<s[9],lean:k<1?-k*6.283:0})}
 // darkness with lantern glow
 g.setTransform(1,0,0,1,0,0);const dk=dusk?0:t<B?cl(d/60)*.82:t<OUT?(1-seg(t,B,OUT))*.6:0;if(dk>.01){const X=540-cx*z,Y=900+(py-70-cy)*z,q=g.createRadialGradient(X,Y,130,X,Y,820);q.addColorStop(0,'rgba(14,6,34,0)');q.addColorStop(1,`rgba(14,6,34,${dk})`);g.fillStyle=q;g.fillRect(0,0,1080,1920)}
 // hanging wooden sign
 const sa=ez(seg(t,s[1]-.1,s[1]+.35));if(sa>0){const v=t>s[9]+.5?Math.round(cl((t-s[9]-.5)/.0155,1,99)):t>OUT&&t<s[9]+.5?100:Math.floor(d+.01);g.save();g.translate(250,mix(-300,0,sa));g.rotate(Math.sin(t*2.2)*.03);g.strokeStyle='#5b2c3c';g.lineWidth=9;g.beginPath();g.moveTo(-90,-40);g.lineTo(-90,235);g.moveTo(90,-40);g.lineTo(90,235);g.stroke();g.fillStyle='#7a4a35';rr(-150,222,300,190,26);g.fill();g.fillStyle='#ffe0a6';rr(-138,234,276,166,18);g.fill();g.fillStyle='#4a1f35';g.textAlign='center';g.font='700 36px F';g.fillText('METERS',0,280);g.font='700 108px F';g.fillText(v,0,378);g.restore()}
 captions(t)
}
