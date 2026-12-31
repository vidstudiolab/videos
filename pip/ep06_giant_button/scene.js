const s=T.lines.map(l=>l.start),e=T.lines.map(l=>l.end),at=(i,k)=>mix(s[i],e[i],k),PI=Math.PI,END=T.total;
// key moments, all tied to the voice
const H0=.24,LAND=1.22,S1=s[1]-.3,S2=s[2]-.2,S3=s[3]-.2,S4=s[4]-.15,GOB=at(4,.42),S5=s[5]-.3,HIT=at(5,.62),S6=s[6]-.3,CL=at(6,.27),NOSE=at(6,.6),S7=s[7]-.2,S8=s[8]-.2,DIVE=s[9]-.05,SEEN=DIVE+1.25,LIFT=s[10]-.45,SEW=e[10]+.05;
const R=620,GAP=-2750,TOPB=-4150;
// four moods: 0 morning, 1 sunset, 2 storm, 3 gold
const act=t=>t<S3?ez(seg(t,s[2],e[2]))*.35:t<S5?mix(.6,1.15,seg(t,S3,S5)):t<LIFT?mix(1.6,2,seg(t,S5,HIT))-.35*ez(seg(t,S8,SEEN)):mix(1.65,3,ez(seg(t,LIFT,SEW)));
let A=0;const C=(...q)=>{const i=Math.min(2,Math.floor(A));return mc(q[i],q[i+1],A-i)};
// number of patches
const NK=[[S2,1],[at(2,.42),1],[at(2,.48),2],[at(2,.74),2],[at(2,.8),3],[e[2],7],[S3,38],[at(3,.2),50],[e[3],90],[S4,270],[at(4,.18),300],[e[4],420],[S5,590],[at(5,.3),700]];
const num=t=>{if(t<S1)return 0;if(t<S2)return 1;if(t>=HIT)return Math.floor(700*(1-ez(seg(t,HIT+.05,HIT+.75))));for(let i=1;i<NK.length;i++)if(t<NK[i][0])return Math.floor(mix(NK[i-1][1],NK[i][1],seg(t,NK[i-1][0],NK[i][0]))+.01);return 700};
const rise=t=>t<S3?0:t<HIT?.72*seg(t,S3,HIT):mix(.72,1,ez(seg(t,HIT,HIT+.4)));
const camK=[[1.18,.75,0,-3250,.2],[S1,0,330,-120,1.5],[S1+.01,S2-S1,300,-190,1.35],[S2,0,60,-150,1.3],[S2+.02,2.2,20,-190,1.12],[S3,0,0,-240,.98],[S3+.02,2.2,0,-260,.84],[S4,0,0,-330,.66],[S4+.02,GOB-S4+.7,0,-300,.54],[S5,0,0,-700,.45],[S5+.02,1.2,0,-640,.5],[HIT,.35,0,-330,.62],[HIT+.75,1.0,40,-90,1.45],[S6,0,-60,-130,1.35],[CL,.4,-40,-420,.9],[CL+.4,NOSE-CL-.4,-40,-2200,.62],[NOSE,0,0,-5800,.46],[NOSE+.02,1.3,0,-5800,.53],[S7,0,0,-3300,.46],[S7+.02,.75,0,-2750,.5],[S8,0,0,-4150,.66],[S8+.02,1.4,0,-4150,.72],[DIVE,1.05,0,60,.74],[SEEN,.8,0,0,.8],[LIFT,.95,0,-2300,.4],[LIFT+1,1,0,-4150,.215],[SEW+.9,2.2,0,-4250,.235]];
function cam(t){let c=[20,-250,1.1];for(const[a,d,x,y,z]of camK)if(t>=a){const k=d?ez(seg(t,a,a+d)):1;c=[mix(c[0],x,k),mix(c[1],y,k),Math.exp(mix(Math.log(c[2]),Math.log(z),k))]}return c}
function glow(x,y,r,c,a){const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${c},${a})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}
const el=(x,y,a,b,f)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()};
function tear(x,y,k){g.save();g.translate(x,y);g.scale(k,k);g.fillStyle='#8fdcff';g.beginPath();g.moveTo(0,-190);g.bezierCurveTo(30,-110,100,-60,100,15);g.bezierCurveTo(100,75,55,110,0,110);g.bezierCurveTo(-55,110,-100,75,-100,15);g.bezierCurveTo(-100,-60,-30,-110,0,-190);g.fill();g.strokeStyle='#e9faff';g.lineWidth=15;g.lineCap='round';g.beginPath();g.arc(0,12,68,PI*.62,PI*1.05);g.stroke();el(38,42,16,22,'rgba(255,255,255,.6)');g.restore()}
function splash(x,y,u,k){if(u<0||u>1.3)return;for(let i=0;i<34;i++){const w=PI*(1.03+.94*i/33),v=(700+rnd(i)*900)*k,X=x+Math.cos(w)*v*u,Y=y+Math.sin(w)*v*u*1.1+1500*k*u*u;if(Y>y+60*k)continue;g.globalAlpha=1-seg(u,.8,1.3);el(X,Y,(14+rnd(i+4)*24)*k,(14+rnd(i+4)*24)*k,i%3?'#8fdcff':'#eafaff')}g.globalAlpha=1;
 if(u<.5){g.globalAlpha=1-u*2;g.strokeStyle='#eafaff';g.lineWidth=40*k*(1-u);g.beginPath();g.ellipse(x,y,(100+1100*u)*k,(36+400*u)*k,0,0,7);g.stroke();g.globalAlpha=1}}
// a button of the coat, and the island: exactly the same shape. sq = how flat we see it, hole = colour inside the holes
const HO=195,HR=98;
function disc(x,y,sq,h,hole,isl){const rim=C('#f0a03c','#ee8f45','#b8785a','#ffae3d'),inn=C('#ffc766','#ffb35e','#d69a6c','#ffd070'),sd=C('#c9762c','#b85d38','#7a4a55','#d98528');
 g.fillStyle=sd;g.beginPath();g.ellipse(x,y+h,R,R*sq,0,0,PI);g.lineTo(x-R,y);g.lineTo(x+R,y);g.lineTo(x+R,y+h);g.fill();el(x,y,R,R*sq,rim);el(x,y,R*.85,R*.85*sq,sd);el(x,y+14*sq+4,R*.84,R*.84*sq-3,inn);
 for(const a of[-1,1])for(const b of[-1,1]){const X=x+a*HO,Y=y+b*HO*sq;el(X,Y,HR+16,(HR+16)*sq,rim);el(X,Y,HR,HR*sq,sd);el(X,Y+9,HR-3,HR*sq-9,hole);if(isl){g.strokeStyle='rgba(235,250,255,.7)';g.lineWidth=6;g.beginPath();g.ellipse(X,Y+10,HR*.55,HR*.5*sq,0,PI*1.1,PI*1.7);g.stroke()}}}
const HUT=[[-380,-150,1.05,'#e2604f'],[-10,-430,1.15,'#6d6fd0'],[395,-200,1.1,'#d8558a'],[-250,-405,.85,'#3fa58f'],[260,-420,.9,'#e2604f']];
function hut(x,y,k,col){g.save();g.translate(x,y);g.scale(k,k);g.fillStyle=C('#fff6e4','#ffe2c4','#a79cc4','#fff6e0');g.fillRect(-62,-92,124,96);g.fillStyle=C(col,mc(col,'#a03a5a',.2),mc(col,'#2a2a5a',.5),col);g.beginPath();g.moveTo(-88,-84);g.quadraticCurveTo(-20,-120,0,-190);g.quadraticCurveTo(20,-120,88,-84);g.fill();g.fillStyle='#6b3550';rr(-44,-58,38,62,[19,19,0,0]);g.fill();g.fillStyle=A>.7&&A<2.6?'#ffe08a':'#7cc6df';rr(12,-62,34,32,7);g.fill();g.restore()}
function tree(x,y,k,t){g.save();g.translate(x,y);g.scale(k,k);g.rotate(Math.sin(t*1.7+x)*.05);g.fillStyle='#8a5a3c';g.fillRect(-8,-60,16,64);for(const q of[[-26,-78,34],[24,-82,36],[0,-112,38]]){g.fillStyle=C('#6cba6a','#a8a05a','#3f6a78','#7fd06a');g.beginPath();g.arc(...q,0,7);g.fill()}g.restore()}
function tufts(x,y,sq){for(let i=0;i<54;i++){const a=rnd(i)*6.283,r=Math.sqrt(rnd(i+70))*R*.8,X=Math.cos(a)*r,Y=Math.sin(a)*r;if(Math.abs(Math.abs(X)-HO)<140&&Math.abs(Math.abs(Y)-HO)<140)continue;g.strokeStyle=C('#6cba6a','#a8a05a','#4a7a80','#7fd06a');g.lineWidth=6;g.lineCap='round';for(const d of[-10,0,10]){g.beginPath();g.moveTo(x+X,y+Y*sq);g.lineTo(x+X+d,y+Y*sq-(d?18:26));g.stroke()}}}
const VC=['#8ad0b0','#f3b45c','#9d8be8','#6bb6e8'];
const QC=['#ff7f8f','#ffd25e','#6fd0bd','#a99af0','#fff3dd','#ff9f5c','#7fbdf2'];
const GG=n=>{const c=n<=8?Math.min(4,n):Math.ceil(Math.sqrt(n*1.75)),p=n<=8?118:mix(118,mix(56,43,seg(n,60,700)),ez(seg(n,8,50)));return[c,p,Math.ceil(n/c)]};
function quilt(n,yb,t){const[c,p,r]=GG(n),W=c*p,top=yb-r*p;                 // hangs between two poles, one square per patch
 const px=W/2+26;g.strokeStyle='#7a4a35';g.lineWidth=16;g.lineCap='round';g.beginPath();g.moveTo(-px,30);g.lineTo(-px,top-34);g.moveTo(px,30);g.lineTo(px,top-34);g.stroke();g.lineWidth=7;g.strokeStyle='#fff3dd';g.beginPath();g.moveTo(-px,top-14);g.lineTo(px,top-14);g.stroke();
 for(let i=0;i<n;i++){const a=i%c,b=Math.floor(i/c),x=-W/2+a*p,y=top+b*p,w=Math.sin(t*3+a*.35+b*.2)*p*.07*Math.min(4,b)/2;g.fillStyle=QC[(a*3+b*5+Math.floor(rnd(a*31+b*17)*3))%7];g.fillRect(x+w,y+Math.sin(t*2+a*.4)*p*.05,p+1.5,p+1.5);if(p>60){g.strokeStyle='rgba(90,40,80,.45)';g.lineWidth=4;g.setLineDash([13,11]);g.strokeRect(x+w+8,y+8,p-16,p-16);g.setLineDash([]);if((i+1)%3==0){el(x+w+p/2,y+p/2,15,15,'rgba(255,255,255,.55)')}}else if((a+b)%4==0)el(x+w+p/2,y+p/2,p*.16,p*.16,'rgba(255,255,255,.5)')}
 return[c,p,W,top]}
function boat(x,y,k,d,t,vs,o){g.save();g.translate(x,y+Math.sin(t*2.4+x)*8*k);g.rotate(Math.sin(t*2+x)*.05);vs.forEach((v,i)=>pip((i-.5)*105*k,-14*k-(o.up?Math.abs(Math.sin(t*8+i*1.6))*24*k:0),.95*k,o.face||d,t+i,{col:VC[v],up:o.up}));g.scale(k*d,k);g.fillStyle='#a5583f';g.beginPath();g.moveTo(-150,-48);g.lineTo(165,-48);g.quadraticCurveTo(130,40,70,40);g.lineTo(-90,40);g.quadraticCurveTo(-140,36,-150,-48);g.fill();g.fillStyle='#ffdf9a';g.fillRect(-150,-52,316,14);g.restore();
 g.strokeStyle='rgba(235,250,255,.7)';g.lineWidth=9*k;g.lineCap='round';g.beginPath();g.moveTo(x-170*k,y+38*k);g.quadraticCurveTo(x,y+58*k,x+170*k,y+38*k);g.stroke()}
// the giant
const happy=t=>ez(seg(t,LIFT+.2,SEW));
function giant(t,iy){const hp=happy(t),sob=(1-hp)*Math.sin(t*7)*10,coat=C('#2f8a78','#3c7a72','#274d68','#2fa98a'),cd=C('#277566','#326760','#204159','#26937a'),sk=C('#c9ace6','#d3a0c8','#8f82c4','#d3b2f0'),skd=C('#ab8bd0','#b97fae','#7467ab','#b592dc');
 g.save();g.translate(0,sob);
 // sleeves behind
 g.fillStyle=coat;g.beginPath();g.moveTo(-2350,-300);g.bezierCurveTo(-2350,-2600,-2200,-4500,-1150,-4980);g.lineTo(1150,-4980);g.bezierCurveTo(2200,-4500,2350,-2600,2350,-300);g.fill();
 g.fillStyle=cd;for(let y=-4700;y<-300;y+=250)for(let x=-2100+((y/250)&1)*150;x<2200;x+=300){if(Math.abs(Math.abs(x)-687)<70||(Math.abs(x)<660&&y<GAP+R+120)||Math.abs(x)>1500+(-y<3600?600:0))continue;g.beginPath();g.moveTo(x,y-50);g.lineTo(x+42,y);g.lineTo(x,y+50);g.lineTo(x-42,y);g.fill()}
 g.fillRect(-700,-5000,26,4700);g.fillRect(674,-5000,26,4700);
 disc(0,TOPB,1,26,cd);
 // the empty place: a dashed ring, four stitches, a loose thread
 if(t<SEW+.4){g.strokeStyle=cd;g.lineWidth=20;g.setLineDash([70,50]);g.beginPath();g.arc(0,GAP,R*.94,0,7);g.stroke();g.setLineDash([]);g.strokeStyle='#fff0cf';g.lineCap='round';g.lineWidth=17;for(const a of[-1,1])for(const b of[-1,1]){g.beginPath();g.moveTo(a*HO-34,GAP+b*HO-30);g.lineTo(a*HO+34,GAP+b*HO+30);g.stroke()}}
 g.restore();
 // head
 g.save();g.translate(0,sob*2.2);g.rotate(hp*Math.sin(t*3)*.02);
 for(const d of[-1,1]){el(d*1290,-5950,230,300,skd);el(d*1290,-5950,130,190,sk)}
 g.fillStyle=sk;g.beginPath();g.moveTo(-1300,-5900);g.bezierCurveTo(-1330,-6900,-800,-7250,0,-7250);g.bezierCurveTo(800,-7250,1330,-6900,1300,-5900);g.bezierCurveTo(1330,-5050,700,-4720,0,-4720);g.bezierCurveTo(-700,-4720,-1330,-5050,-1300,-5900);g.fill();
 // knitted hat
 g.fillStyle=C('#e2604f','#d84f55','#7d3f68','#ef6a55');g.beginPath();g.moveTo(-1190,-6560);g.bezierCurveTo(-1100,-7650,-500,-7900,60,-7900);g.bezierCurveTo(600,-7880,1100,-7600,1190,-6560);g.fill();g.fillStyle=C('#ffe3b8','#ffd2a4','#b79fc6','#fff0c8');rr(-1290,-6720,2580,300,150);g.fill();g.beginPath();g.arc(60,-7930,240,0,7);g.fill();
 for(const d of[-1,1]){el(d*830,-5500,250,150,'rgba(255,120,140,'+(.25+.25*hp)+')');
  g.lineCap='round';g.strokeStyle='#4a2a5c';
  if(hp<.6){el(d*490,-5990,215,235,'#fff');const lx=t>NOSE&&t<S7?-d*70:0,ly=t>NOSE&&t<S7?70:75;el(d*490+lx,-5990+ly,112,128,'#3a1d4c');el(d*490+lx-36,-5990+ly-48,36,40,'#fff');g.fillStyle=sk;g.beginPath();g.ellipse(d*490,-6190,270,150,d*.3,0,7);g.fill();
   g.strokeStyle='#8fdcff';g.lineWidth=95;g.beginPath();g.moveTo(d*570,-5790);g.bezierCurveTo(d*720,-5500,d*800,-5300,d*760,-4960);g.stroke();g.strokeStyle='#d8f5ff';g.lineWidth=22;g.setLineDash([120,170]);g.lineDashOffset=-t*900;g.stroke();g.setLineDash([])}
  else{g.lineWidth=62;g.beginPath();g.arc(d*490,-5930,185,PI*1.12,PI*1.88);g.stroke()}
  g.strokeStyle='#6a4488';g.lineWidth=100;g.beginPath();g.moveTo(d*300,-6330-hp*30+(1-hp)*-70);g.quadraticCurveTo(d*520,-6400-hp*70,d*760,-6330+(1-hp)*110);g.stroke()}
 el(0,-5690,330,270,skd);el(-90,-5770,95,60,'rgba(255,255,255,.28)');
 g.strokeStyle='#4a2a5c';if(hp>.55){g.fillStyle='#5a2348';g.beginPath();g.moveTo(-430,-5290);g.quadraticCurveTo(0,-5220,430,-5290);g.quadraticCurveTo(330,-4900,0,-4890);g.quadraticCurveTo(-330,-4900,-430,-5290);g.fill();el(0,-4985,190,75,'#ff8a96')}else{g.lineWidth=58;g.beginPath();for(let i=-10;i<=10;i++)g.lineTo(i*32,-5190+i*i*1.5+Math.sin(i*1.1+t*16)*14);g.stroke()}
 g.restore();return[coat,cd,sk,skd]}
function arms(t,iy,p){const[coat,cd,sk]=p,k=ez(seg(t,LIFT-.35,LIFT+.1)),r=ez(seg(t,SEW+.1,SEW+.7));for(const d of[-1,1]){let hx=mix(2250,790,k),hy=mix(-250,iy+40,k);hx=mix(hx,1900,r);hy=mix(hy,-3600-Math.abs(Math.sin(t*6))*170,r);
  g.lineCap='round';g.strokeStyle=cd;g.lineWidth=790;g.beginPath();g.moveTo(d*1800,-4350);g.quadraticCurveTo(d*2650,mix(-2300,-2000,k),d*(hx+260),hy);g.stroke();g.strokeStyle=coat;g.lineWidth=730;g.stroke();
  g.save();g.translate(d*hx,hy);g.scale(d,1);g.fillStyle='#ffe3b8';rr(130,-420,170,840,80);g.fill();el(0,0,300,330,sk);g.strokeStyle=sk;g.lineWidth=165;for(const q of[-190,-20,150]){g.beginPath();g.moveTo(-60,q);g.lineTo(-230,q*.8);g.stroke()}g.restore()}}
function draw(t){g.setTransform(1,0,0,1,0,0);A=act(t);
 let[cx,cy,z]=cam(t);const sh=(a,p,d)=>t>a&&t<a+d?p*(1-(t-a)/d):0,q=sh(H0,26,.5)+sh(HIT,30,.6)+sh(SEW-.08,18,.35);cx+=Math.sin(t*91)*q/z;cy+=Math.sin(t*73)*q/z;
 const HZ=-900,hy=900+(HZ-cy)*z,G=g.createLinearGradient(0,hy-1500,0,hy);G.addColorStop(0,C('#6fb7d6','#e8637a','#232552','#4fc3ea'));G.addColorStop(1,C('#e3f4ea','#ffd7a0','#75619f','#fff0c0'));g.fillStyle=G;g.fillRect(0,0,1080,1920);
 g.setTransform(z,0,0,z,540-cx*z,900-cy*z);
 // sky: sun, clouds, rainbow, far islands
 const hp=happy(t);if(hp>0){glow(-1700,-7300,2600*hp,'255,250,200',.9);el(-1700,-7300,480,480,'#fff6c4');g.save();g.globalAlpha=.75*hp;g.lineWidth=230;['#ff7f8f','#ffb35c','#ffe36e','#7fd99a','#6fc3f2','#a99af0'].forEach((c,i)=>{g.strokeStyle=c;g.beginPath();g.arc(300,HZ,6300-i*225,PI,PI+PI*ez(seg(t,LIFT+.5,SEW+.7)));g.stroke()});g.restore()}
 for(let i=0;i<13;i++){const x=((i*911+t*60*(1+i%3))%8600)-4300,y=-1500-rnd(i+3)*6700,k=1.2+rnd(i)*1.3;g.fillStyle=C('rgba(0,0,0,0)'.length?'#f4fbf6':'','#ffc3a0','#4b4680','#ffffff');for(const w of[[-190,0,120],[0,-60,180],[190,0,130],[60,40,130],[-90,40,120]]){g.beginPath();g.arc(x+w[0]*k,y+w[1]*k,w[2]*k,0,7);g.fill()}}
 for(const[x,w,h]of[[-2900,900,420],[-1700,500,240],[2650,800,480],[1650,420,200],[4100,900,300],[-4300,800,360]]){g.fillStyle=C('#8cc6c4','#c9708a','#3c3d74','#79d3b0');g.beginPath();g.moveTo(x-w,HZ+6);g.quadraticCurveTo(x-w*.3,HZ-h*1.5,x+w*.15,HZ-h*.8);g.quadraticCurveTo(x+w*.6,HZ-h,x+w,HZ+6);g.fill()}
 const S=g.createLinearGradient(0,HZ,0,1500);S.addColorStop(0,C('#5fb9cc','#d9778a','#3a3f80','#43c9da'));S.addColorStop(1,C('#1c6f9c','#6b3a7a','#181a48','#1379b4'));g.fillStyle=S;g.fillRect(-9000,HZ,18000,14000);
 const lift=ez(seg(t,LIFT,SEW)),iy=mix(0,GAP,lift);
 const pal=giant(t,iy);
 // sea in front of the giant
 const S2_=g.createLinearGradient(0,-460,0,1500);S2_.addColorStop(0,C('#48a9c4','#bb6684','#33377a','#34bcd4'));S2_.addColorStop(1,C('#1c6f9c','#6b3a7a','#181a48','#1379b4'));g.fillStyle=S2_;g.beginPath();g.moveTo(-9000,13000);for(let x=-9000;x<=9000;x+=90)g.lineTo(x,-440+Math.sin(x/170+t*3)*13);g.lineTo(9000,13000);g.fill();
 g.strokeStyle=C('rgba(255,255,255,1)'.length?'#d9f4f7':'','#ffc4b8','#7f83c4','#e2fbff');g.lineCap='round';for(let i=0;i<120;i++){const y=-360+Math.pow(rnd(i),1.4)*3000,k=1+(y+400)/1100,x=((rnd(i+30)*9000+t*70*k)%9000)-4500;g.globalAlpha=.5*Math.sin(PI*((t*.4+rnd(i+9))%1));g.lineWidth=7*k;g.beginPath();g.moveTo(x-70*k,y);g.quadraticCurveTo(x-35*k,y-20*k,x,y);g.quadraticCurveTo(x+35*k,y-20*k,x+70*k,y);g.stroke()}g.globalAlpha=1;
 // small tears that keep filling the sea
 if(t<LIFT)for(let i=0;i<4;i++){const d=i%2?1:-1,p=(t*.62+i*.27)%1,y=mix(-4950,-60,p*p/.72),X=d*(770+i*30);if(p*p<.72)tear(X,Math.min(y,-150),1.15);else splash(X,-60,(p-.8485)*2.2,.5)}
 // island
 const sq=t<DIVE?.36:mix(.36,1,ez(seg(t,DIVE+.15,SEEN))),W=rise(t),h=t<LIFT?mix(150,16,W)*(sq>.5?1-ez(seg(sq,.5,1)):1):26;
 const rock=(a)=>t>a?Math.sin((t-a)*9)*.075*Math.exp(-(t-a)*2.4):0,ro=rock(H0)+rock(HIT)+Math.sin(t*1.6)*.006;
 if(t<LIFT+.25){const f=1-seg(t,LIFT,LIFT+.25);g.globalAlpha=f;el(0,h+22,R*1.13,R*1.13*sq,C('#8fd6e0','#e8a0a0','#565ba6','#9feaf0'));el(0,h+12,R*1.05,R*1.05*sq,C('#e6fafa','#ffd9c8','#a3a6dc','#f0feff'));g.globalAlpha=1}
 if(t>LIFT&&t<SEW+.2)for(let i=0;i<46;i++){const p=(t*1.5+rnd(i))%1,x=(rnd(i+8)-.5)*R*1.9,y=iy+Math.sqrt(Math.max(0,R*R-x*x))+p*p*1500;if(y<-60)tear(x,y,.2+rnd(i)*.28)}
 g.save();g.translate(0,iy);g.rotate(ro*(sq<.9?1:.2)+(t>LIFT?Math.sin((t-LIFT)*9)*.05*(1-lift):0));
 disc(0,0,sq,h,t<LIFT+.4?C('#3a9cc4','#8a4f8a','#2f3580','#35b4dc'):pal[1],t<LIFT+.4);tufts(0,0,sq);
 // stitches through the four holes at the end
 if(t>SEW-.45){const k=seg(t,SEW-.45,SEW+.1);g.strokeStyle='#fff0cf';g.lineWidth=44;g.lineCap='round';for(const[d,a]of[[1,seg(k,0,.5)],[-1,seg(k,.5,1)]])if(a>0){g.beginPath();g.moveTo(-HO*d,-HO);g.lineTo(mix(-HO,HO,a)*d,mix(-HO,HO,a));g.stroke()}}
 if(t>=HIT&&t<DIVE&&sq<.5){g.globalAlpha=.55*seg(t,HIT+.2,HIT+.7);g.strokeStyle=C('#8fd6e0','#e8a0a0','#6e74c0','#9feaf0');g.lineWidth=70;g.beginPath();g.ellipse(0,6,R*.97,R*.97*sq-20,0,0,7);g.stroke();g.globalAlpha=1}
 const items=HUT.map((q,i)=>[q[1]*sq,()=>hut(q[0],q[1]*sq,q[2],q[3])]).concat([[-535,-60,1],[545,20,.9],[120,-500,.9],[-120,-530,.8]].map(q=>[q[1]*sq,()=>tree(q[0],q[1]*sq,q[2],t)]));items.sort((a,b)=>a[0]-b[0]).forEach(i=>i[1]());
 // quilt
 const n=num(t);
 if(t>=S2&&t<HIT){const[c,p,Wd,top]=quilt(n,t<S3?90:40,t);
  if(t<S3){const i=n-1,X=-Wd/2+(i%c)*p+p/2,Y=top+Math.floor(i/c)*p+p/2,a=t*20;pip(Math.min(X+Wd*.0+p*.95,330),150,1.12,-1,t,{up:1,lean:-.05+Math.sin(a)*.05});const nx=X+p*.42+Math.cos(a)*16,ny=Y+Math.sin(a)*34;g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();g.moveTo(nx,ny);g.quadraticCurveTo(nx+60,ny+90,X+p*.6,120);g.stroke();g.save();g.translate(nx,ny);g.rotate(-.7);g.fillStyle='#f4f8ff';rr(-5,-44,10,88,5);g.fill();g.restore()}
  else if(t<S5){const k=t<S4?1:1.35,w=Math.sin(t*2.6)*(t<S4?190:260);pip(w,150,k,Math.cos(t*2.6)>0?1:-1,t,{up:1,walk:1})}
  else pip(0,160,1.7,1,t,{up:1,lean:Math.sin(t*14)*.05})}
 // villagers on the island
 if(t<GOB){for(let i=0;i<4;i++){const hx=[-450,470,-330,350][i],hy=[40,40,120,120][i];if((t>=S1&&t<S2&&i%2)||(t>=S2&&t<S3))continue;const u=t-H0-.06,j=t<LAND+.6&&u>0&&u<.85?Math.sin(u/.85*PI)*(260+i*50):0,sd=hx<0?1:-1;if(t>=S1&&t<S2&&i==2)continue;pip(hx,hy-j,.9,sd,t+i,{col:VC[i],up:t<1.3||(t>S4&&i%2==0),sad:t>1.3&&t<S4,lean:j?(i%2?1:-1)*u*1.5*(u<.85?1:0):t>S4?Math.sin(t*16+i)*.1:0})}}
 // Pip on the island
 if(t<H0)pip(mix(70,175,t/H0),105,1.15,1,t,{walk:1,up:1,lean:.22,wind:2});
 else if(t<LAND){const k=seg(t,H0,LAND);pip(mix(175,HO,k),mix(105,HO*.36+40,k)-Math.sin(k*PI)*470,1.15,1,t,{up:1,wind:3,lean:k*6.283,sad:1})}
 else if(t<S1){g.save();g.beginPath();g.rect(-100,-700,600,700+HO*.36+20);g.clip();pip(HO,HO*.36+62+Math.sin(t*5)*5,1.15,1,t,{sad:1,up:1});g.restore();splash(HO,HO*.36,(t-LAND),.38)}
 else if(t<S2){const k=ez(seg(t,S1+.1,S1+.4)),x=330,y=130;pip(x,y,1.35,1,t,{up:1,lean:-.06});const hx=x+82,hy=y-140-k*36+Math.sin(t*9)*5;g.save();g.translate(hx,hy);g.rotate(Math.sin(t*5)*.09);g.fillStyle='#fff3dd';g.beginPath();g.moveTo(-54,-100);g.quadraticCurveTo(0,-88+Math.sin(t*8)*8,54,-100);g.quadraticCurveTo(62,-50,54,4);g.quadraticCurveTo(0,14+Math.sin(t*8)*8,-54,4);g.quadraticCurveTo(-46,-50,-54,-100);g.fill();g.strokeStyle='#ff7f8f';g.lineWidth=7;g.stroke();el(0,-48,15,15,'#ff7f8f');g.restore()}
 else if(t>=HIT&&t<CL){const k=seg(t,HIT,HIT+.65),x=mix(0,-60,k);if(k<1)pip(x,mix(160,150,k)-Math.sin(k*PI)*380,1.35,1,t,{up:1,wind:3,sad:1,lean:-k*6.283});else pip(x,150,1.35,1,t<S6?t*.35:t,{sad:1,wind:.4,lean:t<S6?-.05:0})
  if(k>=1&&t<s[6])for(let i=0;i<3;i++){const p=(t*1.3+i*.33)%1;tear(x+(i-1)*42,30+p*110,.07)}}
 g.restore();
 // loose thread, and Pip climbing it
 if(t<LIFT+.3){const ty=t>=S6&&t<S7?-70:-1080,tx=-70;g.strokeStyle='#fff0cf';g.lineWidth=17;g.lineCap='round';g.beginPath();g.moveTo(-HO,GAP+HO);g.bezierCurveTo(-HO-60,GAP+900,tx+90+Math.sin(t*2)*20,ty-800,tx+Math.sin(t*2)*12,ty);g.stroke()}
 if(t>=CL&&t<NOSE){const k=seg(t,CL,NOSE),y=mix(150,-2250,k*k*.5+k*.5);pip(-70,y+70,1.7,Math.floor(t*7)%2?1:-1,t,{up:1,walk:1,wind:2})}
 if(t>=NOSE&&t<S7){const x=0,y=-5945+Math.sin(t*7)*22;pip(x,y,2.1,1,t,{up:t<NOSE+.5,lean:-.04});const k=ez(seg(t,NOSE+.12,NOSE+.4));g.save();g.translate(x+20,y-520);g.scale(k*1.5,k*1.5);g.fillStyle='#fff';g.beginPath();g.moveTo(-34,86);g.lineTo(-14,165);g.lineTo(34,86);g.fill();rr(-130,-120,260,220,80);g.fill();g.fillStyle='#e2503f';g.font='700 200px F';g.textAlign='center';g.fillText('?',0,62);g.restore()}
 if(t>=S7&&t<S8){pip(-HO+10,GAP+HO+330+Math.sin(t*3)*20,2,1,t,{up:1,lean:Math.sin(t*3)*.12});}
 if(t>=S8&&t<SEEN+1.2){ // hops from hole to hole, one for each word of the voice, then leans and looks down
  const u=cl((t-at(8,.42))/((e[8]-at(8,.42))/3.2),0,3),i=Math.min(2,Math.floor(u)),f=u-i,P=[[-1,-1],[1,-1],[-1,1],[1,1]],a=P[i],b=P[i+1],x=mix(a[0],b[0],f)*HO,y=TOPB+mix(a[1],b[1],f)*HO+HR-10-Math.sin(f*PI)*110;
  g.strokeStyle='#fffbe2';g.lineWidth=15;for(let j=0;j<=Math.floor(u+.02);j++)if(t>at(8,.42)-.1){g.beginPath();g.arc(P[j][0]*HO,TOPB+P[j][1]*HO,HR+16,0,7);g.stroke()}
  pip(x,y,1.35,t>DIVE-.3?-1:1,t,{up:f>0&&f<1,lean:t>DIVE-.3?.5*ez(seg(t,DIVE-.3,DIVE+.1)):0})}
 if(t>SEEN-.1&&t<LIFT){const k=ez(seg(t,SEEN-.1,SEEN+.15));g.strokeStyle='#fffbe2';g.lineWidth=16*k;for(const a of[-1,1])for(const b of[-1,1]){g.beginPath();g.arc(a*HO,b*HO,(HR+18)*(1+.1*(1-k)),0,7);g.stroke()}g.beginPath();g.arc(0,0,R+22,0,7);g.stroke()}
 // big tears
 if(t<H0)tear(-230,mix(-560,-40,t/H0),2.5);
 splash(-230,60,t-H0,1.15);
 if(t>HIT-.55&&t<HIT)tear(0,mix(-3600,-330,Math.pow(seg(t,HIT-.55,HIT),1.4)),4.2);
 splash(0,40,t-HIT,1.7);
 if(t>=HIT&&t<S6)for(let i=0;i<150;i++){const u=t-HIT,w=PI*(1+rnd(i)),v=500+rnd(i+5)*1700,X0=(rnd(i+11)-.5)*1300,Y0=-rnd(i+17)*750,x=X0+Math.cos(w)*v*.8*(1-Math.exp(-u*1.6)),fl=130+rnd(i+40)*520,y=Math.min(fl,Y0+Math.sin(w)*v*u*.8+1500*u*u);if(y>=fl&&Math.abs(x)<R*1.1)continue;g.save();g.translate(x,y);g.rotate(y>=fl?0:u*(4+rnd(i)*7));if(y>=fl)g.scale(1.2,.45);g.fillStyle=QC[i%7];g.globalAlpha=1-seg(t,S6-.6,S6-.1)*.0;g.fillRect(-22,-22,44,44);g.restore()}
 // boats
 if(t>=GOB&&t<HIT+2){const k=seg(t,GOB,S5+1);for(const d of[-1,1])boat(d*mix(400,1250,k),mix(420,300,k),1.25,d,t,d<0?[0,2]:[1,3],{face:-d,up:t<e[4]+.2})}
 if(t>=LIFT+.2)for(const d of[-1,1])boat(d*mix(2100,1250,ez(seg(t,LIFT+.2,SEW+.8))),d*60-150,3,-d,t,d<0?[0,2]:[1,3],{up:1});
 if(t>=LIFT-.35)arms(t,iy,pal);
 // Pip comes back down on his village
 if(t>=LIFT+.05){const k=seg(t,LIFT+.05,LIFT+.75),top=iy-R*.98,y=mix(top-1700,top,k*k)-(k<1?0:Math.abs(Math.sin(t*7))*110);pip(60,y,mix(1.6,2.9,ez(seg(t,LIFT+.6,SEW+.2))),1,t,{up:1,wind:2,lean:k<1?.2:0})}
 if(t>SEW)for(let i=0;i<9;i++){const u=(t-SEW-i*.09)/1.4;if(u>0&&u<1){const w=i*.698-PI/2,x=Math.cos(w)*(R+120+u*520),y=GAP+Math.sin(w)*(R+120+u*520);g.globalAlpha=1-u;g.fillStyle=i%2?'#fff6c4':'#ff9fb0';g.save();g.translate(x,y);g.rotate(u*2);g.beginPath();for(let j=0;j<10;j++){const r=j%2?34:85,a=j*PI/5;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.fill();g.restore();g.globalAlpha=1}}
 if(t>END-.95){const k=seg(t,END-.95,END);tear(690,mix(-5760,-4800,k*k),2*ez(seg(k,0,.3)))}   // one last, happy tear: back to the first image
 // rain of the storm
 g.setTransform(1,0,0,1,0,0);const rn=t<LIFT?cl(A-1.2,0,.55):0;if(rn>0){g.strokeStyle=`rgba(190,215,255,${rn*.55})`;g.lineWidth=4;for(let i=0;i<60;i++){const x=(rnd(i)*1300-t*160)%1200,y=(rnd(i+9)*2000+t*(1500+rnd(i)*600))%2050-80;g.beginPath();g.moveTo((x+1200)%1200,y);g.lineTo((x+1200)%1200-8,y+52);g.stroke()}}
 // counter: a spool of thread, it empties when everything is lost
 const pa=ez(seg(t,S1-.05,S1+.35))*(1-ez(seg(t,S6-.05,S6+.3)));if(pa>0){const hit=t>HIT&&t<HIT+.9?Math.sin(t*60)*.05:0;g.save();g.translate(250,-120);g.rotate(Math.sin(t*2.4)*.03+hit);g.translate(0,mix(-560,0,pa));g.strokeStyle='#ff7f8f';g.lineWidth=8;g.beginPath();g.moveTo(0,-100);g.lineTo(0,310);g.stroke();
  g.fillStyle='#9a5a3a';rr(-150,304,300,42,18);g.fill();rr(-150,520,300,42,18);g.fill();g.fillStyle='#c98a55';rr(-150,304,300,18,9);g.fill();rr(-150,520,300,18,9);g.fill();const w=130;g.fillStyle='#ff7f8f';rr(-w,344,w*2,178,22);g.fill();g.strokeStyle='rgba(160,40,80,.28)';g.lineWidth=5;for(let i=0;i<8;i++){const y=362+i*21+(t*40%21)*(t<HIT&&t>S2?1:0);if(y<516){g.beginPath();g.moveTo(-w+6,y);g.lineTo(w-6,y-7);g.stroke()}}
  g.fillStyle='#fff6e4';rr(-108,358,216,150,24);g.fill();g.fillStyle=t>HIT?'#c22f4a':'#4a1f45';g.textAlign='center';g.font='700 34px F';g.fillText(num(t)==1?'PATCH':'PATCHES',0,396);g.font='700 100px F';g.fillText(num(t),0,488);g.restore()}
 captions(t)
}
