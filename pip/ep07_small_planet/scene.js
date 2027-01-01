// A tiny round planet. u = distance along the ground (one full turn = TURN), r = distance from the centre. Everything stands on the circle.
const s=T.lines.map(l=>l.start),e=T.lines.map(l=>l.end),at=(i,k)=>mix(s[i],e[i],k),PI=Math.PI,END=T.total;
const R=1100,TURN=2*PI*R,PR=R-64,PS=1.45,LEN=990;
// key moments, all tied to the voice (same list in audio.py)
const SNAP=.55,LANDED=1.35,S1=s[1]-.25,S2=s[2]-.12,S3=s[3]-.15,S4=s[4]-.15,S5=s[5]-.2,S6=s[6]-.15,FALL=at(6,.44),GONE=at(6,.86),S7=s[7]-.2,STEP=at(7,.8),BARK=at(8,.3),TURNB=at(8,.68),S9=s[9]-.25,S10=s[10]-.1,STOP=e[10]+.05,LEAP=e[10]+.25,HUG=LEAP+.62;
const VIL=3000,MILL=4720,STA=-150;
// moods: 0 morning, 1 sunset, 2 night, 3 sunrise
const act=t=>t<S3?.12*seg(t,S2,S3):t<S4?.14:t<S5?mix(.85,1.1,seg(t,S4,S5)):t<S6?mix(1.82,2,seg(t,S5,S6)):t<S9?2:t<STOP?mix(2,2.45,ez(seg(t,S9,S10+.5))):mix(2.45,3,ez(seg(t,STOP,STOP+.9)));
let A=0;const C=(...q)=>{const i=Math.min(2,Math.floor(A));return mc(q[i],q[i+1],A-i)};
// where Pip is, where the back of the train is
const pu=t=>{if(t<SNAP)return 210+t*700;if(t<S1)return 595+190*(1-Math.pow(1-seg(t,SNAP,LANDED),2));if(t<S2){const q=t-S1;return 785+q*720+(q<.3?-720*q*(1-q/.3)*.5:0)}
 if(t<S3)return 3850+(t-S2)*780;if(t<S4)return VIL-60+(t-at(3,.66))*560;if(t<S5)return VIL-60+(t-at(4,.66))*600;if(t<S6)return VIL-60+(t-at(5,.3))*720;
 if(t<FALL)return-30+(t-FALL)*760;return 110-140*Math.pow(1-seg(t,FALL,FALL+.6),2)+42*ez(seg(t,STEP,STEP+.4))};
const gK=[[0,250],[SNAP,300],[LANDED,620],[S1,800],[S1+.7,800],[S2,640],[at(2,.62),330],[S3-.5,430],[S3,640],[S3+.01,900],[S5,900],[S5+.01,640],[S6,560],[S6+.01,600],[FALL,520],[FALL+.5,600],[GONE,1230],[S7,1900]];
const gap=t=>{for(let i=1;i<gK.length;i++)if(t<gK[i][0])return mix(gK[i-1][1],gK[i][1],seg(t,gK[i-1][0],gK[i][0]));return 1900};
const back=t=>mix(1750,1250,seg(t,BARK,S9))*(t<S9?1:0)+(t>=S9?mix(1250,285,1-Math.pow(1-seg(t,S9,STOP),1.5)):0);  // from Pip back to the nose of the train, at the end
// steps
const NK=[[S1,0],[e[1],420],[S2,800],[at(2,.3),1000],[S3,1900],[S4,4200],[at(4,.18),5000],[S5,8200],[at(5,.22),10000],[e[5],14500],[S6,17200],[FALL-.25,20000]];
const num=t=>{if(t>=STEP+.25)return 20001;for(let i=1;i<NK.length;i++)if(t<NK[i][0])return Math.max(0,Math.floor(mix(NK[i-1][1],NK[i][1],seg(t,NK[i-1][0],NK[i][0]))));return 20000};
// camera: dx from Pip along the ground, height over the ground, zoom. Point shown at screen (540,900)
const camK=[[0,SNAP,150,165,1.62],[SNAP,.5,120,165,1.35],[LANDED-.1,1,40,120,1.6],[S1,.7,190,170,.98],[S2,0,120,150,1.2],[S2+.02,2,170,170,1],[S3,0,0,225,.94],[S3+.02,2.8,70,215,1],[S4,0,0,225,.94],[S4+.02,2.8,70,215,1],[S5,0,120,190,1.02],[S5+.02,2.4,170,170,1.12],[S6,0,150,170,.9],[S6+.02,1,120,150,1],[FALL+.05,.8,330,100,.8],[S7-.1,.9,20,110,1.5],[BARK,.5,-60,120,1.3],[S9,1.05,0,-1040,.345],[S10,1.4,0,-1060,.36],[STOP-.1,.85,-120,170,1.1],[HUG,1.6,-70,165,1.25]];
function cam(t){let c=[230,190,1.28];for(const[a,d,x,y,z]of camK)if(t>=a){const k=d?ez(seg(t,a,a+d)):1;c=[mix(c[0],x,k),mix(c[1],y,k),Math.exp(mix(Math.log(c[2]),Math.log(z),k))]}return c}
const wide=t=>ez(seg(t,S9,S9+1.05))*(1-ez(seg(t,STOP-.1,STOP+.75)));
const el=(x,y,a,b,f)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()};
function glow(x,y,r,c,a){const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${c},${a})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}
function on(u,r,f,k=1){g.save();g.rotate(u/R);g.translate(0,-r);g.scale(k,k);f();g.restore()}
const pol=(u,r)=>[Math.sin(u/R)*r,-Math.cos(u/R)*r];
const puff=(x,y,k,c)=>{g.fillStyle=c;for(const w of[[-95,0,60],[-30,-38,82],[52,-20,70],[110,8,46],[10,18,70]]){g.beginPath();g.arc(x+w[0]*k,y+w[1]*k,w[2]*k,0,7);g.fill()}};
// Pip's dog: small, cream, one brown ear. Feet at 0
function dog(x,y,k,d,t,o={}){g.save();g.translate(x,y);g.scale(k*d,k);g.rotate(o.rot||0);const w=Math.sin(t*(o.sad?4:22))*.4,b=o.bark?Math.max(0,Math.sin(t*15)):0;
 g.lineCap='round';g.strokeStyle='#8a5236';g.lineWidth=13;g.beginPath();g.moveTo(-42,-44);g.quadraticCurveTo(-64,-58,-66+w*26,-88);g.stroke();
 g.strokeStyle='#e9d3b0';g.lineWidth=14;for(const q of[-28,-12,18,32]){g.beginPath();g.moveTo(q,-22);g.lineTo(q+(o.leap?(q<0?-20:20):0),o.leap?-8:-5);g.stroke()}
 g.fillStyle='#fff1d8';rr(-50,-66,96,50,25);g.fill();el(-22,-52,20,13,'#b8744a');
 g.fillStyle='#39a9ea';rr(24,-76,15,40,7);g.fill();el(36,-36,7,7,'#ffcf4d');
 g.save();g.translate(44,-84-b*5);g.rotate(-b*.22);el(0,0,33,30,'#fff1d8');el(25,9,18,13+b*4,'#fff1d8');if(b>.25)el(25,17,10,8*b,'#d8485a');el(41,2,7,6,'#3a1226');
 const bl=(t%3.1)<.12?.15:1;el(10,-6,4.5,7*bl,'#3a1226');g.fillStyle='#b8744a';g.save();g.translate(-14,-22);g.rotate(.35+(o.wind?-1-Math.sin(t*19)*.2:Math.sin(t*6)*.08));g.beginPath();g.ellipse(-4,20,12,27,.2,0,7);g.fill();g.restore();g.restore();g.restore()}
function wheel(x,y,r,a,c){el(x,y,r,r,'#3b2447');el(x,y,r*.68,r*.68,c);g.strokeStyle='#3b2447';g.lineWidth=5;for(let i=0;i<3;i++){const q=a+i*PI/3;g.beginPath();g.moveTo(x-Math.cos(q)*r*.7,y-Math.sin(q)*r*.7);g.lineTo(x+Math.cos(q)*r*.7,y+Math.sin(q)*r*.7);g.stroke()}}
const nightly=()=>cl((A-1.2)*2)*(1-seg(A,2.5,3));
function train(u,t,o={}){const rot=u/26,br=(i)=>Math.abs(Math.sin(t*13+i))*4*(o.still?0:1),n=nightly(),win=mc('#bfe9f2','#ffe08a',n),q=R-18,dark=c=>mc(c,'#2b2a66',.34*n);
 on(u+505,q,()=>{g.fillStyle='#3b2447';g.fillRect(-170,-42,340,12)});on(u+230,q,()=>{g.fillStyle='#3b2447';g.fillRect(-150,-42,300,12)});
 [[u+250,'#f4b93e','#d98a2b'],[u+535,'#9a7be0','#7355b8']].forEach(([c,a,b],i)=>on(c,q,()=>{g.translate(0,-br(i));g.fillStyle=dark(a);rr(-125,-262,250,232,26);g.fill();g.fillStyle=dark(b);g.fillRect(-125,-92,250,26);rr(-142,-286,284,38,19);g.fill();
  for(const x of[-82,0,82]){g.fillStyle=win;rr(x-30,-226,60,82,14);g.fill();g.fillStyle='rgba(255,255,255,.35)';rr(x-22,-218,14,58,7);g.fill()}g.translate(0,br(i));wheel(-76,-26,29,rot,'#ffdf9a');wheel(76,-26,29,rot,'#ffdf9a')}));
 // the open balcony at the back, with a red lamp
 on(u+75,q,()=>{g.translate(0,-br(0));g.fillStyle=dark('#d98a2b');rr(-62,-54,124,22,8);g.fill();g.strokeStyle=dark('#d98a2b');g.lineWidth=9;g.beginPath();g.moveTo(-54,-54);g.lineTo(-54,-96);g.moveTo(48,-54);g.lineTo(48,-262);g.stroke();if(n>0)glow(-54,-112,170,'255,70,70',.75*n);el(-54,-112,17,17,n>.3?'#ff5a5a':'#d8485a');el(-58,-117,6,6,'#ffd0c8')});
 on(u+840,q,()=>{g.translate(0,-br(2));const a=dark('#2f9f9a'),b=dark('#1f7480');g.fillStyle=a;rr(-145,-270,126,240,18);g.fill();g.fillStyle=b;rr(-160,-292,156,34,17);g.fill();g.fillStyle=win;rr(-116,-236,70,84,14);g.fill();g.fillStyle=a;rr(-50,-178,190,140,54);g.fill();g.fillStyle=b;g.fillRect(20,-178,16,140);g.fillStyle=dark('#e9574f');g.fillRect(-145,-58,300,24);g.fillStyle=b;g.beginPath();g.moveTo(60,-170);g.lineTo(52,-262);g.lineTo(112,-262);g.lineTo(100,-170);g.fill();rr(44,-280,76,24,10);g.fill();el(-5,-182,24,18,dark('#ffcf4d'));
  g.fillStyle=dark('#e9574f');g.beginPath();g.moveTo(128,-58);g.lineTo(196,-8);g.lineTo(128,-8);g.fill();el(142,-118,23,23,'#fff6cf');g.translate(0,br(2));wheel(-92,-36,39,rot,'#ffdf9a');wheel(6,-28,31,rot,'#ffdf9a');wheel(88,-28,31,rot,'#ffdf9a')});
 if(!o.still||t<STOP+1.2)for(let i=0;i<9;i++){const p=(t*1.1+i/9)%1,[x,y]=pol(u+920-p*(o.still?60:520),R+270+p*260);g.globalAlpha=(1-p)*.85;el(x,y,26+p*66,26+p*66,C('#fff7ea','#ffe2cf','#9a95d0','#fff4e6'))}g.globalAlpha=1}
// the village: cow on the roof, always
function cow(t,o){g.save();g.scale(1.15,1.15);g.strokeStyle='#8a5a4a';g.lineWidth=7;g.lineCap='round';g.beginPath();g.moveTo(-66,-76);g.quadraticCurveTo(-92,-66+Math.sin(t*4)*8,-86,-34);g.stroke();g.fillStyle='#fff6ee';if(!o.sleep)for(const x of[-54,-32,26,46])g.fillRect(x-8,-36,16,38);rr(-72,-100,144,o.sleep?100:72,34);g.fill();el(-32,-76,26,18,'#5a3a4a');el(26,-54,20,14,'#5a3a4a');
 g.translate(84,o.sleep?-54:-106+Math.sin(t*3)*3);g.strokeStyle='#e8c27a';g.lineWidth=9;g.beginPath();g.moveTo(-16,-28);g.quadraticCurveTo(-26,-46,-14,-54);g.moveTo(16,-28);g.quadraticCurveTo(26,-46,14,-54);g.stroke();el(-36,-18,16,9,'#5a3a4a');el(36,-18,16,9,'#fff6ee');g.fillStyle='#fff6ee';rr(-30,-36,60,64,24);g.fill();el(0,20,29,18,'#ffb3b3');el(-10,19,4,5,'#b8607a');el(10,19,4,5,'#b8607a');g.fillStyle='#3a1226';
 if(o.sleep){g.strokeStyle='#3a1226';g.lineWidth=4;for(const x of[-13,13]){g.beginPath();g.arc(x,-10,6,0,PI);g.stroke()}}else for(const x of[-13,13])el(x,-10,5,7,'#3a1226');
 g.translate(0,0);g.strokeStyle='#6aa84f';if(!o.sleep){g.lineWidth=5;g.beginPath();g.moveTo(20,24);g.quadraticCurveTo(40,20+Math.sin(t*9)*6,48,8);g.stroke()}g.restore();
 if(o.sleep){g.fillStyle='#fff6e0';g.font='700 62px F';for(let i=0;i<3;i++){const p=(t*.5+i/3)%1;g.globalAlpha=Math.sin(p*PI);g.fillText('z',150+p*70,-110-p*130)}g.globalAlpha=1}}
function house(w,h,wall,roof,o={}){const n=nightly();g.fillStyle=mc(wall,'#4a4590',n*.55);g.fillRect(-w/2,-h,w,h+14);g.fillStyle=mc(roof,'#332c70',n*.5);g.beginPath();g.moveTo(-w/2-28,-h+6);if(o.flat){g.lineTo(-w/2+34,-h-74);g.lineTo(w/2-34,-h-74)}else g.quadraticCurveTo(-w*.12,-h-34,0,-h-130),g.quadraticCurveTo(w*.12,-h-34,w/2+28,-h+6);g.lineTo(w/2+28,-h+6);g.fill();
 const W=mc('#7cc6df','#ffe08a',Math.min(1,n*1.5));if(n>.2)glow(o.flat?-w*.28:w*.2,-h*.58,120,'255,220,120',.5*n);for(const x of o.flat?[-w*.28,w*.28]:[w*.2]){g.fillStyle=W;rr(x-28,-h*.58-30,56,60,12);g.fill();g.fillStyle=mc(roof,'#332c70',n*.5);g.fillRect(x-3,-h*.58-30,6,60)}
 g.fillStyle=mc(o.door||'#7a4a35','#332c70',n*.4);rr((o.flat?0:-w*.2)-32,-98,64,112,[32,32,0,0]);g.fill();el((o.flat?0:-w*.2)+17,-44,5,5,'#ffe08a')}
const VC=['#8ad0b0','#f3b45c','#9d8be8','#6bb6e8'];
function village(t){const night=A>1.4&&A<2.3,second=t>=S4&&t<S5;
 on(VIL-345,R-8,()=>house(190,170,'#ffe9cc','#3fa58f',{door:'#e9574f'}));on(VIL+355,R-8,()=>house(200,190,'#ffdcc4','#6d6fd0'));
 on(VIL,R-8,()=>{house(330,215,'#fff3dc','#e9574f',{flat:1,door:'#3f7fc4'});g.fillStyle=mc('#ffd76a','#6a5f8a',nightly()*.6);g.beginPath();g.ellipse(0,-286,128,20,0,PI,0);g.fill();g.translate(-20,-294);cow(t,{sleep:night})});
 if(night)return;const pass=Math.abs(t<S5?pu(t)-VIL:0)<700||t>S9;
 for(let i=0;i<4;i++){const u=VIL+[-225,-470,215,490][i],b=pass?Math.abs(Math.sin(t*11+i*1.3))*26:0;on(u,R-6+b,()=>{pip(0,0,1.02,i<2?1:-1,t+i,{col:VC[i],up:i%2==0||!second,lean:Math.sin(t*15+i)*.09});
   if(second&&i%2){g.fillStyle='#fff';g.beginPath();g.moveTo(-26,-74);g.lineTo(26,-74);g.lineTo(19,-22);g.lineTo(-19,-22);g.fill();g.fillStyle='#e9574f';for(const x of[-15,3])g.fillRect(x,-74,10,52);for(let j=0;j<7;j++)el(-22+j*7.5,-78-(j%3)*7,10,9,'#fff2c0');const p=(t*2.2+i)%1;el(8*p,-85-60*p+80*p*p,7,7,'#fff2c0')}
   if(second&&!(i%2)){g.save();g.translate(i<2?62:-62,-100);g.rotate(Math.sin(t*12+i)*.4);g.strokeStyle='#7a4a35';g.lineWidth=6;g.beginPath();g.moveTo(0,10);g.lineTo(0,-90);g.stroke();g.fillStyle='#ffcf4d';g.beginPath();g.moveTo(0,-90);g.lineTo(64,-70);g.lineTo(0,-46);g.fill();g.restore()}});
  if(pass&&t<S5){const k=(t*1.5+i*.37)%1;on(u+(i<2?-1:1)*30*k,R+165+k*95,()=>{g.globalAlpha=Math.sin(k*PI);g.rotate((i%2?1:-1)*.16);g.font='700 50px F';g.textAlign='center';g.lineJoin='round';g.lineWidth=10;g.strokeStyle='#4a1f45';g.strokeText('HA',0,0);g.fillStyle='#fff6e0';g.fillText('HA',0,0)});g.globalAlpha=1}}}
function station(t){const n=nightly(),d=c=>mc(c,'#2b2a66',.45*n);on(STA,R-8,()=>{g.fillStyle=d('#c9b7a6');rr(-250,-14,520,30,8);g.fill();g.fillStyle=d('#ffe3c0');g.fillRect(-190,-190,260,180);g.fillStyle=d('#d8658a');rr(-225,-222,330,44,14);g.fill();g.fillStyle=d('#ffe3c0');g.fillRect(-60,-400,110,200);g.fillStyle=d('#d8658a');g.beginPath();g.moveTo(-80,-392);g.lineTo(-5,-488);g.lineTo(70,-392);g.fill();el(-5,-322,42,42,d('#7a4a6a'));el(-5,-322,34,34,mc('#fff8ea','#ffe08a',n));g.strokeStyle='#4a1f45';g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(-5,-322);g.lineTo(-5+Math.sin(t*.9)*22,-322-Math.cos(t*.9)*22);g.moveTo(-5,-322);g.lineTo(9,-316);g.stroke();
  g.fillStyle=mc('#7cc6df','#ffe08a',n);rr(-160,-150,64,64,12);g.fill();g.fillStyle=d('#7a4a35');rr(-60,-122,72,112,[36,36,0,0]);g.fill();
  g.strokeStyle=d('#5b3a6a');g.lineWidth=12;g.beginPath();g.moveTo(205,0);g.lineTo(205,-215);g.stroke();if(n>0)glow(205,-240,260,'255,225,140',.75*n);el(205,-240,27,27,mc('#fff3d0','#ffe58a',n))})}
const TREES=[];for(let i=0;i<46;i++){const u=i*TURN/46+rnd(i)*90-45,d=(u-VIL),q=(u+TURN/2)%TURN-TURN/2;if(Math.abs(d)<640||Math.abs(q-STA)<330||Math.abs(u-MILL)<210)continue;TREES.push([u,i%3,.8+rnd(i+9)*.7])}
function tree(k,t,i){g.fillStyle=C('#8a5a3c','#7a4a4a','#3a2f62','#8a5a4a');g.fillRect(-9,-90,18,100);if(k==0){g.fillStyle=C('#3fa37a','#a8704a','#2f4a80','#5fb87a');for(let j=0;j<3;j++){g.beginPath();g.moveTo(-72+j*15,-70-j*55);g.lineTo(0,-170-j*55);g.lineTo(72-j*15,-70-j*55);g.fill()}}
 else{const c=k==1?C('#7cc66a','#e59a4a','#3f5c92','#ff9fb0'):C('#ffb35c','#d8658a','#54509a','#ffd07a');for(const q of[[-34,-112,44],[34,-116,46],[0,-162,50]]){g.fillStyle=c;g.beginPath();g.arc(q[0]+Math.sin(t*2+i)*4,q[1],q[2],0,7);g.fill()}el(-16,-172,15,11,'rgba(255,255,255,.28)')}}
function mill(t){const n=nightly(),d=c=>mc(c,'#2b2a66',.45*n);g.fillStyle=d('#fff0dc');g.beginPath();g.moveTo(-80,8);g.lineTo(-48,-300);g.lineTo(48,-300);g.lineTo(80,8);g.fill();g.fillStyle=d('#e2784f');g.beginPath();g.arc(0,-298,54,PI,0);g.fill();g.fillStyle=mc('#7cc6df','#ffe08a',n);rr(-20,-210,40,50,20);g.fill();g.fillStyle=d('#7a4a35');rr(-26,-78,52,86,[26,26,0,0]);g.fill();g.translate(0,-300);g.rotate(t*1.5);for(let i=0;i<4;i++){g.rotate(PI/2);g.fillStyle=d('#a5583f');g.fillRect(-5,0,10,190);g.fillStyle=d('#ffdf9a');g.fillRect(5,40,44,146)}el(0,0,16,16,d('#7a4a35'))}
function planet(t,w){glow(0,0,R*1.5,A>2.3?'255,210,170':A>1.3?'120,130,240':'255,255,240',.5);el(0,0,R,R,C('#8ed079','#e9b25c','#3d5a96','#a5dc86'));
 g.save();g.beginPath();g.arc(0,0,R,0,7);g.clip();
 const in_=C('#74bf6b','#d9954e','#33497f','#8acb74');for(const[u,r,a,b]of[[300,620,330,190],[1700,760,260,120],[2900,520,360,210],[4100,740,300,140],[5300,600,340,200],[6400,820,180,80],[900,860,150,70],[3500,880,150,60],[4800,900,170,60]])on(u,r,()=>el(0,0,a,b,in_));
 for(let i=0;i<170;i++){const u=rnd(i)*TURN,r=Math.sqrt(.04+.96*rnd(i+300))*(R-140),k=.55+r/R*.6;on(u,r,()=>{if(i%4==0){const c=C('#4fa564','#b8743f','#2c3f78','#63b565');el(-20,-12,26,24,c);el(18,-14,30,27,c);el(0,-32,27,24,c)}else if(i%4==1){g.strokeStyle=C('#4fa564','#b8743f','#2c3f78','#63b565');g.lineWidth=7;g.lineCap='round';for(const d of[-12,0,12]){g.beginPath();g.moveTo(d*.4,0);g.lineTo(d,-26);g.stroke()}}else{const c=['#ff8fa8','#fff3dd','#ffcf4d','#b48cf0'][i%7%4];g.fillStyle=mc(c,'#4a4fa0',nightly()*.55);for(let a=0;a<5;a++){g.beginPath();g.arc(Math.cos(a*1.257)*10,-14+Math.sin(a*1.257)*10,8,0,7);g.fill()}el(0,-14,6,6,mc('#f08a3a','#4a4fa0',nightly()*.55))}},k)}
 const lk=C('#58bfe0','#e88a7a','#2c3f86','#6fd0ea'),lk2=C('#d6f4fa','#ffd9b8','#6f86d0','#e6fbff');for(const[u,r,a,b]of[[1150,640,215,92],[3600,560,240,110],[5750,700,200,80],[2350,800,150,46],[4600,330,170,90]])on(u,r,()=>{el(0,4,a+14,b+12,C('#f3e3b0','#ffcf8a','#4f5fa8','#fbeebc'));el(0,0,a,b,lk);g.strokeStyle=lk2;g.lineWidth=8;g.lineCap='round';for(let i=0;i<3;i++){const x=-a*.5+i*a*.42+Math.sin(t*2+i)*10,y=-b*.3+i*b*.3;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+22,y-12,x+44,y);g.stroke()}});
 const q=g.createRadialGradient(-300,-420,R*.5,0,0,R*1.02);q.addColorStop(0,'rgba(40,20,80,0)');q.addColorStop(1,`rgba(40,20,80,${.14+.2*w})`);g.fillStyle=q;g.fillRect(-R,-R,2*R,2*R);g.restore();
 const ring=(r,wd,c)=>{g.strokeStyle=c;g.lineWidth=wd;g.beginPath();g.arc(0,0,r,0,7);g.stroke()};ring(R-64,58,C('#f3dca6','#ffd08a','#56639f','#f7e6b4'));ring(R-5,12,C('#a9e08c','#ffd07a','#5672b4','#c2eda0'))}
function track(){const c=C('#a5704e','#8f4f4a','#3a3268','#a5704e');for(let u=0;u<TURN-20;u+=TURN/138){const[x,y]=pol(u,R-22);g.save();g.translate(x,y);g.rotate(u/R);g.fillStyle=c;rr(-9,-9,18,26,4);g.fill();g.restore()}g.strokeStyle=C('#8b8fa8','#9a7a94','#7f88c8','#9a9fb8');g.lineWidth=8;g.beginPath();g.arc(0,0,R-16,0,7);g.stroke()}
function rope(a,b,sag,c='#39a9ea'){g.strokeStyle=c;g.lineWidth=9;g.lineCap='round';g.beginPath();g.moveTo(...a);g.quadraticCurveTo((a[0]+b[0])/2,(a[1]+b[1])/2+sag,...b);g.stroke()}
function dust(u,r,t0,t,n,k){const q=t-t0;if(q<0||q>.9)return;for(let i=0;i<n;i++){const[x,y]=pol(u+(rnd(i)-.5)*300*k*q*1.6,r+10+rnd(i+4)*110*q*k);g.globalAlpha=(1-q/.9)*.9;el(x,y,(14+rnd(i+2)*26)*k*(.6+q),(14+rnd(i+2)*26)*k*(.6+q),C('#fff3dc','#ffe2c0','#8a90c8','#fff3dc'))}g.globalAlpha=1}
function draw(t){g.setTransform(1,0,0,1,0,0);A=act(t);const w=wide(t),p=pu(t),[dx,ch,z0]=cam(t);let z=z0;
 // sky
 const G=g.createLinearGradient(0,0,0,1500);G.addColorStop(0,C('#54b9d8','#b04a86','#12123c','#5a79d8'));G.addColorStop(1,C('#e8f6dc','#ffc27a','#454192','#ffcfa0'));g.fillStyle=G;g.fillRect(0,0,1080,1920);
 const st=cl((A-1.25)*2)*(1-.75*seg(A,2.45,3));if(st>0)for(let i=0;i<130;i++){const x=rnd(i)*1080,y=rnd(i+50)*1920,k=.5+.5*Math.sin(t*3+i*2);g.globalAlpha=st*(.35+.65*k);el(x,y,2+rnd(i+7)*4,2+rnd(i+7)*4,i%5?'#fff':'#ffe39a')}g.globalAlpha=1;
 if(w>0){g.globalAlpha=w;el(890,330,58,58,'#f2a27a');el(872,314,16,12,'#dd8360');g.strokeStyle='#ffe0a0';g.lineWidth=11;g.beginPath();g.ellipse(890,330,98,24,-.35,0,7);g.stroke();el(905,1560,36,36,'#8fd0c8');el(180,1500,24,24,'#c9a6f0');g.globalAlpha=1}
 const sh=(a,pw,d)=>t>a&&t<a+d?pw*(1-(t-a)/d):0,q=sh(SNAP,16,.35)+sh(FALL,22,.4)+sh(HUG,9,.25);
 const ca=(p+dx)/R;g.translate(540+Math.sin(t*91)*q,900+Math.cos(t*77)*q);g.scale(z,z);g.translate(0,R+ch);g.rotate(-ca);
 // sun or moon, fixed to the view
 g.save();g.rotate(ca);if(A<1.5){const y=-R-mix(760,380,cl(A));glow(230,y,420,'255,245,200',.8);el(230,y,92,92,C('#fff6cf','#ffe08a','#ffe08a','#fff'))}else if(A<2.5&&w<.02){const y=-R-640;glow(210,y,330,'190,200,255',.45);el(210,y,82,82,'#f6f0ff');el(184,y-18,17,15,'#d9d0f0');el(232,y+24,24,20,'#d9d0f0')}
 const sr=ez(seg(t,STOP+.1,STOP+1));if(sr>0){const y=-R-mix(-200,330,sr);g.save();g.translate(-60,y);g.rotate(t*.14);g.globalAlpha=.42*sr;g.fillStyle='#fff2c0';for(let i=0;i<14;i++){g.rotate(PI/7);g.beginPath();g.moveTo(-34,0);g.lineTo(-120,-1400);g.lineTo(120,-1400);g.lineTo(34,0);g.fill()}g.restore();glow(-60,y,760,'255,236,170',.9);el(-60,y,250,250,'#fff0b0')}g.restore();
 for(let i=0;i<17;i++){const[x,y]=pol(i*TURN/17+t*(12+i%3*9),R+520+rnd(i+2)*420);g.save();g.translate(x,y);g.rotate(Math.atan2(x,-y));puff(0,0,.9+rnd(i)*.8,C('#ffffff','#ffd9b4','#4d4b98','#fff1e2'));g.restore()}
 // hills behind the ground
 for(let i=0;i<15;i++){const u=i*TURN/15+160,h=130+rnd(i+6)*170;on(u,R-30,()=>{g.fillStyle=C(i%2?'#7cc9a6':'#93d4a4',i%2?'#d9736f':'#e88d6a',i%2?'#2f3a7c':'#39468c',i%2?'#8fd0a0':'#a8dca0');g.beginPath();g.moveTo(-330,60);g.bezierCurveTo(-170,-h*.4,-110,-h,0,-h);g.bezierCurveTo(120,-h,170,-h*.4,330,60);g.fill()})}
 planet(t,w);
 TREES.forEach(([u,k,c],i)=>on(u,R-8,()=>tree(k,t,i),c));on(MILL,R-8,()=>mill(t));station(t);village(t);track();
 // footprints light up, all around the planet, from Pip to the train
 const tr=seg(t,S9+.45,S10+.75),fin=t>=BARK-.3;if(tr>0&&t<STOP+.6){const L=TURN-back(t)-LEN*.2;g.globalAlpha=1-seg(t,STOP,STOP+.6);for(let u=90;u<L*ez(tr);u+=62){const[x,y]=pol(p+u,R-64);el(x,y,19,19,'#ffe45c')}g.globalAlpha=1}
 // the train and the dog
 if(!fin){const u=p+gap(t);if(u-p<1850)train(u,t);if(u-p<1700)on(u+62,R-18+54,()=>dog(0,0,1.12,-1,t,{bark:t<LANDED||t>S2,sad:0}));
  const r=u/R,dg=[u+62-62,R+128];if(t<SNAP){}else{const a=pol(dg[0],dg[1]);rope(a,pol(dg[0]-60-Math.sin(t*13)*16,dg[1]-52),12)}}
 else{const b=back(t),u=p-b-LEN;on(u+LEN-20,R-18,()=>{const n=nightly();if(n>0){const B=g.createLinearGradient(0,0,760,0);B.addColorStop(0,`rgba(255,240,170,${.75*n})`);B.addColorStop(1,'rgba(255,240,170,0)');g.fillStyle=B;g.beginPath();g.moveTo(0,-130);g.lineTo(760,-270);g.lineTo(760,60);g.lineTo(0,-104);g.fill()}});train(u,t,{still:t>STOP});
  if(t<LEAP)on(u+LEN-62,R-18+176,()=>dog(0,0,mix(1.12,1.7,w),1,t,{bark:1,wind:1}))}
 // Pip
 const k1=mix(1,1.9,w),P=(u,r,d,tt,o,k=1)=>on(u,r,()=>pip(0,0,PS*k,d,tt,o)),hand=(L,y)=>{const c=Math.cos(L),q=Math.sin(L);return[p+PS*(62*c+96*q),y-PS*(62*q-96*c)]};
 if(t<SNAP){const L=.86+Math.sin(t*26)*.1,y=PR+112+Math.sin(t*21)*26;P(p,y,1,t,{up:1,lean:L,wind:3,sad:1,walk:1});const h=hand(L,y-18);rope(pol(...h),pol(p+gap(t),R+128),Math.sin(t*50)*4);for(let i=0;i<8;i++){const v=(t*3+i/8)%1,[x,y2]=pol(p-20-v*230,R-60+rnd(i)*60*v+10);g.globalAlpha=1-v;el(x,y2,12+v*26,12+v*26,'#fff3dc')}g.globalAlpha=1}
 else if(t<LANDED){const k=seg(t,SNAP,LANDED),b=Math.abs(Math.cos(k*PI*1.5))*(1-k);P(p,PR+40+b*190,1,t,{up:1,lean:.86+(2*PI-.86)*ez(k),wind:3,sad:1});rope(pol(p+40,PR+140+b*190),pol(p-20-60*(1-k),PR+50+b*120),26)}
 else if(t<S1){P(p,PR,1,t,{up:1,sad:1,lean:.12});rope(pol(p+88,PR+136),pol(p+120,PR+40+Math.sin(t*6)*5),20)}
 else if(t<FALL){const close=t>at(2,.4)&&t<at(2,.85);P(p,PR,1,t*(t>S5?.95:1.15),{walk:1,lean:t>S5?.3:.22,wind:2.4,up:close,sad:1});const h=close?[p+PS*82,PR+PS*92]:[p+PS*52,PR+PS*22];rope(pol(...h),pol(h[0]-95-Math.sin(t*14)*16,h[1]-26+Math.cos(t*17)*22),14);
  for(let i=0;i<6;i++){const v=(t*2.6+i/6)%1,[x,y]=pol(p-40-v*210,PR+6+rnd(i)*70*v);g.globalAlpha=.8*(1-v);el(x,y,9+v*20,9+v*20,C('#fff3dc','#ffe2c0','#8a90c8','#fff3dc'))}g.globalAlpha=1;
  if(A>1.4){for(let i=0;i<2;i++){const v=(t*1.7+i*.5)%1;on(p-10-v*90,PR+140+Math.sin(v*PI)*40,()=>{g.fillStyle='#bfe6ff';g.beginPath();g.moveTo(0,-16);g.quadraticCurveTo(12,4,0,10);g.quadraticCurveTo(-12,4,0,-16);g.fill()})}}}
 else if(t<S7+.5){const k=seg(t,FALL,FALL+.55),g2=ez(seg(t,S7,S7+.5));P(p,PR+24*(1-g2)+Math.sin(k*PI)*110,1,t<S7?t*.4:t,{up:k<1,sad:1,lean:(k<1?k*1.45:1.45)*(1-g2),wind:k<1?3:.25});}
 else if(t<STEP){P(p,PR,1,t*.6,{sad:1,lean:.1+Math.sin(t*5)*.03,wind:.4})}
 else if(t<STEP+.4){const k=seg(t,STEP,STEP+.4);P(p,PR,1,6*PI/15*2+k*PI/15,{walk:1,sad:1,lean:.1})}
 else{const back_=t>TURNB,j=t>TURNB&&t<TURNB+.4?Math.sin(seg(t,TURNB,TURNB+.4)*PI)*90:0,c=t>HUG?Math.abs(Math.sin((t-HUG)*7.5))*34:t>S10&&t<LEAP?Math.abs(Math.sin(t*9))*40*k1:0;P(p,PR+j+c,back_?-1:1,t,{up:t>TURNB,sad:t<BARK,lean:t>HUG&&t<HUG+.3?Math.sin(seg(t,HUG,HUG+.3)*PI)*.22:0,wind:t>S9?1.6:.7},k1);
  if(t>BARK-.05&&t<TURNB+.5&&t<S9){const k=ez(seg(t,BARK-.05,BARK+.12));on(p,PR+j+262,()=>{g.fillStyle='#ffe45c';g.strokeStyle='#4a1f45';g.lineWidth=16;g.lineJoin='round';g.font='700 120px F';g.textAlign='center';g.strokeText('!',0,0);g.fillText('!',0,0)},k)}
  if(t>=LEAP){const k=seg(t,LEAP,HUG),u=mix(p-back(t)-62,p-4,k),r=k<1?mix(R+158,PR+172,k)+Math.sin(k*PI)*230:PR+172+c;
   if(t>HUG)for(let i=0;i<8;i++){const v=(t-HUG)*.75-i*.14;if(v>0&&v<1)on(p+(rnd(i+3)-.5)*330,PR+210+v*330,()=>{g.globalAlpha=Math.sin(v*PI);g.rotate(Math.sin(t*3+i)*.3);g.fillStyle=i%2?'#ff6f8f':'#ff9fb0';g.beginPath();g.moveTo(0,22);g.bezierCurveTo(-46,-10,-24,-42,0,-18);g.bezierCurveTo(24,-42,46,-10,0,22);g.fill()},1.25)}g.globalAlpha=1;
   on(u,r,()=>dog(0,0,1.15,k<1?1:1,t,{leap:k<1,bark:1,wind:k<1,rot:k<1?mix(-.5,.35,k):Math.sin(t*9)*.06}));
  }}
 // dropped piece of leash, after the fall
 if(t>=FALL&&t<S9+.3){const k=seg(t,FALL,FALL+.5);rope(pol(p+150*k+40,PR+14+Math.sin(k*PI)*150),pol(p+150*k+125,PR+6+Math.sin(k*PI)*190),-16)}
 dust(595,PR,SNAP+.28,t,10,1);dust(770,PR,SNAP+.6,t,8,.8);dust(30,PR,FALL+.3,t,16,1.1);dust(p,PR,STEP+.3,t,5,.45);
 if(t>SNAP&&t<SNAP+.35){const k=(t-SNAP)/.35,[x,y]=pol(p+190,R+95);g.strokeStyle='#fff8dc';g.lineWidth=13*(1-k);g.lineCap='round';for(let i=0;i<9;i++){const a=i*.698;g.beginPath();g.moveTo(x+Math.cos(a)*(30+k*90),y+Math.sin(a)*(30+k*90));g.lineTo(x+Math.cos(a)*(65+k*150),y+Math.sin(a)*(65+k*150));g.stroke()}}
 g.setTransform(1,0,0,1,0,0);
 // the counter: a split-flap board from the station
 const pa=ez(seg(t,S1-.05,S1+.35))*(1-ez(seg(t,S9+.1,S9+.5)));if(pa>0){const n=num(t),shk=t>FALL&&t<FALL+.6?Math.sin(t*70)*.04:0,good=n==20001;g.save();g.translate(252,mix(-330,0,pa));g.rotate(Math.sin(t*2.2)*.018+shk);g.strokeStyle='#5b3a6a';g.lineWidth=9;g.beginPath();g.moveTo(-120,-60);g.lineTo(-120,212);g.moveTo(120,-60);g.lineTo(120,212);g.stroke();g.fillStyle='#5b3a6a';rr(-172,198,344,206,26);g.fill();g.fillStyle='#2a1a3f';rr(-158,212,316,178,18);g.fill();g.fillStyle='#fff3dc';g.textAlign='center';g.font='700 38px F';g.fillText('STEPS',0,252);
  const S=String(n).padStart(5,' ');for(let i=0;i<5;i++){const x=-122+i*61,fl=i==4&&good?1-ez(seg(t,STEP+.25,STEP+.5)):0;g.fillStyle=good&&i==4?'#ffe45c':'#463060';rr(x-27,268,54,106,9);g.fill();g.save();g.translate(x,321);g.scale(1,1-fl*.9);g.fillStyle=good&&i==4?'#2a1a3f':t>FALL&&!good?'#ff8a86':'#ffe08a';g.font='700 86px F';g.fillText(S[i],0,30);g.restore();g.fillStyle='rgba(20,8,36,.55)';g.fillRect(x-27,319,54,4)}g.restore()}
 captions(t)
}
