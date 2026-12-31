const s=T.lines.map(l=>l.start),e=T.lines.map(l=>l.end),at=(i,k)=>mix(s[i],e[i],k);
// key moments, all tied to the voice
const GO=at(1,.56),SL=e[5]-.35,REL=SL+.24,LAND=SL+1.02,POP=s[6]-.62, // push starts ; slip, lets go, lands in the snow, head out
 S3=s[3]-.25,ALM=at(3,.62),S4=s[4]-.2,BED=at(4,.47),S5=s[5]-.25,S7=s[7]-.3,DIAL=at(7,.55),BG=s[8]-.2, // BG = midnight, first bell
 DOWN=s[9]-1.0,MEET=e[9]+.35;
const CY=-1000,R=300,PI=Math.PI,rad=d=>d*PI/180;
const drop=u=>Math.cos(u*3.93)*Math.exp(-2.2*u);                    // the loose hand falls to the 6 and swings
const NK=[[GO,0],[e[1],1.2],[at(2,.28),2],[at(2,.5),10],[at(2,.62),14],[e[2],100],[S3,112],[S4-.01,535],[S4,540],[at(4,.42),600],[BED,601],[S5-.01,676],[S5,676],[SL,688]];
function num(t){if(t<GO)return 0;if(t<SL){for(let i=1;i<NK.length;i++)if(t<NK[i][0])return mix(NK[i-1][1],NK[i][1],seg(t,NK[i-1][0],NK[i][0]))}
 if(t<DIAL)return 660+28*drop(t-SL)*(t-SL>3?0:1);if(t<BG){const k=seg(t,DIAL,BG);return mix(660,690,k*.85+.15*k*k+Math.sin(k*28)*.006)}return 690}
const shown=t=>t>SL&&t<DIAL?Math.max(660,Math.floor(num(t))):Math.floor(num(t)+.02);
const ang=t=>t<GO?180-170*drop(t):180+6*num(t);                     // minute hand, degrees, 0 = twelve
const on=(a,r)=>[Math.sin(rad(a))*r,CY-Math.cos(rad(a))*r];
// four moods: 0 noon, 1 sunset, 2 night, 3 party
const act=t=>t<S3?ez(seg(t,s[2],e[2]))*.45:t<S4?mix(.7,1.1,seg(t,S3,S4)):t<BG?2:2+ez(seg(t,BG,BG+.5));
let A=0;const C=(...q)=>{const i=Math.min(2,Math.floor(A));return mc(q[i],q[i+1],A-i)};
const camK=[[0,.8,0,-800,1.12],[s[1]-.15,.7,-140,-560,.74],[GO-.55,.7,0,-985,1.14],[s[2],1.5,0,-985,1.22],[S3,0,-770,-190,1.42],[S3+.01,1.6,-760,-200,1.52],[ALM-.12,.6,-905,-575,1.95],[S4,0,0,-985,1.14],[S4+.01,1.4,0,-985,1.2],[BED,0,-790,-215,1.3],[BED+.01,1.4,-770,-215,1.38],[S5,0,0,-1000,1.2],[S5+.05,1.1,-90,-1165,1.7],[SL,.3,-150,-900,1.05],[REL,.65,-450,-190,1.35],[LAND+.05,.6,-505,-205,1.6],[s[6],1.6,-540,-215,1.72],[S7,0,-180,-250,1.3],[S7+.01,DIAL-S7,-150,-560,1.3],[DIAL,0,0,-960,1.2],[DIAL+.05,BG-DIAL,-40,-1060,1.45],[BG,.6,-120,-900,.5],[BG+.7,2,-120,-920,.53],[s[9]-.75,.7,-585,-215,1.5],[e[9]+1.0,1.4,-420,-520,.92]];
function cam(t){let c=[25,-1190,2.05];for(const[a,d,x,y,z]of camK)if(t>=a){const k=d?ez(seg(t,a,a+d)):1;c=[mix(c[0],x,k),mix(c[1],y,k),Math.exp(mix(Math.log(c[2]),Math.log(z),k))]}return c}
// road of the traveller
const RP=[[-1450,-800],[-1190,-700],[-930,-560],[-1130,-480],[-880,-410],[-690,-345],[-880,-240],[-760,-130]];
const RK=[[S3,1.6],[e[3],2.05],[BED,2.7],[S4+2.2,3.1],[SL,4.4],[s[6],4.85],[S7,5.15],[BG,6.7],[BG+.6,7]];
const road=t=>{let u=RK[0][1];for(let i=1;i<RK.length;i++)u=mix(u,RK[i][1],seg(t,RK[i-1][0],RK[i][0]));const i=Math.min(6,Math.floor(u));return[mix(RP[i][0],RP[i+1][0],u-i),mix(RP[i][1],RP[i+1][1],u-i),RP[i+1][0]>RP[i][0]?1:-1]};
function glow(x,y,r,c,a){const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${c},${a})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}
const bob=(t,w)=>w?Math.abs(Math.sin(t*15))*6:Math.sin(t*3)*1.5;
function mom(x,y,k,d,t,o){glow(x+d*62*k,y-62*k,190*k,'255,214,110',.75);
 g.save();g.translate(x,y);g.scale(k*d,k);if(!o.up){g.fillStyle='#8a4f3a';rr(-78,-44,40,34,6);g.fill();g.fillStyle='#ffcf8a';g.fillRect(-61,-44,6,34)}g.restore();
 pip(x,y,k,d,t,o);g.save();g.translate(x,y);g.scale(k*d,k);g.translate(0,-bob(t,o.walk));
 g.fillStyle='#4a5bb8';g.beginPath();g.moveTo(-29,-92);g.quadraticCurveTo(-18,-142,1,-143);g.quadraticCurveTo(22,-142,31,-92);g.fill();g.fillStyle='#fdf6ff';rr(-35,-103,72,17,8);g.fill();g.beginPath();g.arc(1,-146,13,0,7);g.fill();
 if(!o.up){g.strokeStyle='#5b2c3c';g.lineWidth=4;g.beginPath();g.moveTo(48,-26);g.lineTo(62,-78);g.stroke();g.fillStyle='#5b2c3c';rr(50,-80,24,7,3);g.fill();rr(50,-45,24,7,3);g.fill();g.fillStyle='#ffe27a';rr(52,-73,20,28,5);g.fill()}g.restore()}
function hat(x,y,k,d,c,t){g.save();g.translate(x,y);g.scale(k*d,k);g.fillStyle=c;g.beginPath();g.moveTo(-20,-108);g.lineTo(2,-166);g.lineTo(23,-108);g.fill();g.fillStyle='#fff';for(const q of[[-4,-120],[8,-128],[1,-143]]){g.beginPath();g.arc(q[0],q[1],4,0,7);g.fill()}g.beginPath();g.arc(2,-167,8,0,7);g.fill();g.restore()}
function gear(x,y,r,a,c){g.save();g.translate(x,y);g.rotate(a);g.fillStyle=c;for(let i=0;i<8;i++){g.rotate(PI/4);rr(-r*.2,-r*1.25,r*.4,r*.5,r*.08);g.fill()}g.beginPath();g.arc(0,0,r,0,7);g.arc(0,0,r*.42,0,7,true);g.fill();g.restore()}
function house(x,k,col,roof,lit){g.save();g.translate(x,0);g.scale(k,k);g.fillStyle='#7b4560';g.fillRect(50,-330,36,90);g.fillStyle=C('#fff','#ffe3e6','#aebbe8','#ffd9e6');g.fillRect(44,-340,48,16);
 g.fillStyle=C(col,mc(col,'#d85a6a',.2),mc(col,'#2b2a66',.55),mc(col,'#8a3f8a',.2));g.fillRect(-120,-190,240,196);g.fillStyle=C(roof,mc(roof,'#a03a5a',.25),mc(roof,'#23235a',.55),mc(roof,'#6a2f7a',.25));g.beginPath();g.moveTo(-155,-180);g.lineTo(0,-330);g.lineTo(155,-180);g.fill();
 g.fillStyle=C('#ffffff','#ffe3e6','#b9c5ee','#ffd9e6');g.beginPath();g.moveTo(-160,-172);g.quadraticCurveTo(-60,-300,0,-350);g.quadraticCurveTo(60,-300,160,-172);g.quadraticCurveTo(120,-190,95,-214);g.quadraticCurveTo(60,-215,40,-262);g.quadraticCurveTo(0,-290,-30,-262);g.quadraticCurveTo(-60,-215,-100,-208);g.quadraticCurveTo(-120,-190,-160,-172);g.fill();
 if(lit)glow(56,-105,120,'255,210,110',.45);g.fillStyle=lit?'#ffe08a':C('#bfe0f2','#ffd58a','#39407e','#ffe08a');rr(22,-140,68,68,10);g.fill();g.fillStyle='#7b4560';g.fillRect(53,-140,6,68);g.fillRect(22,-109,68,6);rr(-86,-120,66,126,[33,33,0,0]);g.fill();g.fillStyle='#ffcf4d';g.beginPath();g.arc(-34,-54,5,0,7);g.fill();g.restore()}
const VC=['#8ad0b0','#f3b45c','#9d8be8','#6bb6e8','#f08fb4'],HC=['#ef5f7a','#5cc3b0','#ffcf4d','#ff8a5c','#7aa7ee'];
function table(t){const night=t>=BED-.01&&t<BG,sn=t>=S4;
 for(let i=0;i<4;i++){const x=-985+i*92,seat=t>=S3-.01&&t<S4;if(seat){const y=-34-Math.abs(Math.sin(t*5+i*1.4))*(i%2?12:6);pip(x,y,.95,i==3?1:i%2?-1:1,t+i,{col:VC[i],up:i%2&&t<ALM});hat(x,y,.95,i==3?1:i%2?-1:1,HC[i],t)}}
 // the empty chair
 const E=-608;g.strokeStyle='#e2604f';g.lineCap='round';g.lineWidth=13;g.beginPath();g.moveTo(E+38,-186);g.lineTo(E+36,0);g.moveTo(E+38,-176);g.lineTo(E-38,-176);g.moveTo(E+37,-132);g.lineTo(E-37,-132);g.moveTo(E-38,-186);g.lineTo(E-36,0);g.stroke();g.lineWidth=16;g.beginPath();g.moveTo(E-40,-72);g.lineTo(E+40,-72);g.stroke();
 if(sn){g.fillStyle='#e9efff';rr(E-46,-196,92,14,7);g.fill()}hat(E,28,1,1,'#ffcf4d',t);
 // table
 g.fillStyle='#7a4a52';g.fillRect(-1010,-80,16,84);g.fillRect(-680,-80,16,84);g.fillStyle=C('#fff4ea','#ffe0cc','#a9b2e6','#ffe0ee');rr(-1040,-96,402,26,8);g.fill();g.fillStyle=C('#ef6f7a','#e2607a','#5a4a96','#ef6f9a');g.beginPath();g.moveTo(-1036,-74);for(let i=0;i<8;i++){g.lineTo(-1036+i*49.5+25,-38);g.lineTo(-1036+(i+1)*49.5,-74)}g.fill();
 g.fillStyle='#ffb3c4';rr(-880,-136,80,42,8);g.fill();g.fillStyle='#fff';rr(-884,-142,88,16,8);g.fill();g.fillStyle='#7aa7ee';g.fillRect(-843,-170,7,28);if(t<S4||t>=BG){g.fillStyle='#ffcf4d';g.beginPath();g.ellipse(-839.5,-179,6,10+Math.sin(t*20)*2,0,0,7);g.fill()}
 for(let i=0;i<4;i++){const x=[-1000,-930,-760,-690][i];g.fillStyle=HC[i+1];rr(x-12,-124,24,28,4);g.fill()}
 if(sn){g.fillStyle='#e9efff';g.beginPath();g.moveTo(-1040,-92);for(let i=0;i<=8;i++)g.quadraticCurveTo(-1040+i*50-25,-112-(i%3)*5,-1040+i*50,-94);g.fill()}
 // string of lights
 g.fillStyle='#7b4560';g.fillRect(-1112,-330,14,334);g.strokeStyle='#5b2c4c';g.lineWidth=5;g.beginPath();const L=k=>[mix(-1105,-255,k),mix(-326,-380,k)+Math.sin(k*PI)*110];for(let k=0;k<=1.001;k+=.05)g.lineTo(...L(k));g.stroke();for(let i=1;i<13;i++){const[x,y]=L(i/13),o=!night&&A>.4;if(o)glow(x,y+14,46,'255,215,120',.5);g.fillStyle=o?HC[i%5]:mc(HC[i%5],'#2a2a5e',.6);g.beginPath();g.ellipse(x,y+14,10,13,0,0,7);g.fill()}}
function tower(t){const w=C('#f3b98a','#ee9478','#54528f','#b46f9d'),w2=C('#e0a077','#d97f6d','#46447f','#a0608f'),sn=C('#fff','#ffe3e6','#b9c5ee','#ffd9e6');
 g.fillStyle=w;g.fillRect(-250,-1440,500,1446);g.fillStyle=w2;g.fillRect(150,-1440,100,1446);for(let i=0;i<26;i++){const x=-225+rnd(i)*390,y=-40-rnd(i+40)*1360;rr(x,y,58,24,6);g.fill()}
 g.fillStyle=w;g.fillRect(-190,-1640,380,210);g.fillStyle=C('#5b2c4c','#4b2350','#1f1c4c','#4b2350');rr(-95,-1620,190,190,[95,95,0,0]);g.fill();
 g.save();g.translate(0,-1610);g.rotate(t>BG&&t<D9?Math.sin((t-BG)*7)*.5*Math.exp(-(t-BG)*.12):0);g.fillStyle='#ffcf4d';g.beginPath();g.moveTo(-62,140);g.quadraticCurveTo(-42,110,-38,60);g.quadraticCurveTo(-30,20,0,18);g.quadraticCurveTo(30,20,38,60);g.quadraticCurveTo(42,110,62,140);g.fill();g.beginPath();g.arc(0,146,15,0,7);g.fill();g.restore();
 g.fillStyle=C('#d8505f','#c4425f','#4a2f6e','#c0487a');g.beginPath();g.moveTo(-250,-1625);g.lineTo(0,-1950);g.lineTo(250,-1625);g.fill();g.fillStyle=sn;g.beginPath();g.moveTo(-130,-1781);g.lineTo(0,-1960);g.lineTo(130,-1781);g.quadraticCurveTo(80,-1760,50,-1800);g.quadraticCurveTo(10,-1750,-30,-1795);g.quadraticCurveTo(-80,-1750,-130,-1781);g.fill();rr(-262,-1640,524,26,13);g.fill();rr(-262,-1452,524,24,12);g.fill();g.fillStyle='#ffcf4d';g.beginPath();g.arc(0,-1970,20,0,7);g.fill();
 g.fillStyle='#7b4560';rr(40,-190,130,196,[65,65,0,0]);g.fill();g.fillStyle='#ffcf4d';g.beginPath();g.arc(62,-86,8,0,7);g.fill();for(const y of[-330,-480]){const l=A>.6;g.fillStyle='#7b4560';rr(62,y-10,86,104,[43,43,8,8]);g.fill();g.fillStyle=l?'#ffdc85':'#bfe0f2';rr(72,y,66,84,[33,33,4,4]);g.fill()}
 g.strokeStyle='#8a5a4a';g.lineWidth=11;g.beginPath();g.moveTo(-190,0);g.lineTo(-190,-640);g.moveTo(-110,0);g.lineTo(-110,-640);g.stroke();g.lineWidth=8;for(let y=-30;y>-620;y-=44){g.beginPath();g.moveTo(-190,y);g.lineTo(-110,y);g.stroke()}
 // dial
 if(A>1.2)glow(0,CY,760,'255,214,130',.4);g.fillStyle='#d99a2e';g.beginPath();g.arc(0,CY,418,0,7);g.fill();g.fillStyle='#ffcf4d';g.beginPath();g.arc(0,CY,406,0,7);g.fill();g.fillStyle=C('#33407f','#4a3278','#262560','#4a3a96');g.beginPath();g.arc(0,CY,388,0,7);g.fill();g.fillStyle='#ffcf4d';g.beginPath();g.arc(0,CY,R+9,0,7);g.fill();g.fillStyle=C('#fff6e2','#ffe9c4','#ffedb8','#fff3cc');g.beginPath();g.arc(0,CY,R,0,7);g.fill();
 g.fillStyle='#fff6e2';g.textAlign='center';g.textBaseline='middle';for(let i=1;i<=12;i++){const[x,y]=on(i*30,348);g.font=`700 ${i%3?46:66}px F`;g.fillText(i,x,y+3)}g.textBaseline='alphabetic';
 g.fillStyle='rgba(91,44,60,.28)';for(let i=0;i<60;i++){g.save();g.translate(0,CY);g.rotate(rad(i*6));g.fillRect(-2,-R+8,4,i%5?12:22);g.restore()}
 if(A>1.5){g.fillStyle='#fdfcff';g.beginPath();g.moveTo(-300,CY-292);g.quadraticCurveTo(0,CY-580,300,CY-292);g.quadraticCurveTo(210,CY-330,150,CY-366);g.quadraticCurveTo(0,CY-425,-150,CY-366);g.quadraticCurveTo(-210,CY-330,-300,CY-292);g.fill()}
 // hour hand, broken heart of the clock, minute hand with its handle bar
 g.save();g.translate(0,CY);g.save();g.rotate(rad((30+Math.max(0,num(t)))/2+(t<.8?Math.sin(t*50)*8*(1-t/.8):0)));g.fillStyle='#e2604f';rr(-11,-160,22,175,11);g.fill();g.beginPath();g.moveTo(-26,-148);g.lineTo(0,-196);g.lineTo(26,-148);g.fill();g.restore();
 g.save();g.rotate(rad(ang(t)));g.fillStyle='#3a2458';rr(-10,-280,20,310,10);g.fill();g.beginPath();g.moveTo(-20,-262);g.lineTo(0,-296);g.lineTo(20,-262);g.fill();g.strokeStyle='#3a2458';g.lineCap='round';g.lineWidth=17;g.beginPath();g.moveTo(-60,-215);g.lineTo(60,-215);g.stroke();g.restore();
 g.fillStyle='#3a2458';g.beginPath();g.arc(0,0,42,0,7);g.fill();gear(0,0,20,t<1?t*14:ang(t)*.03,'#d99a2e');const sp=Math.sin(t*(t<2.5?30:4))*(t<2.5?.5*Math.exp(-t*1.4):.05);g.save();g.rotate(.9+sp);g.strokeStyle='#8f9ccc';g.lineWidth=7;g.beginPath();const l=ez(seg(t,0,.18));for(let i=0;i<=40;i++)g.lineTo(26+i*2.7*l,Math.sin(i*1.05)*15);g.stroke();g.restore();g.restore()}
const D9=s[9]+99;
// fireworks: [time, x, y, size, colour]
const FC=['#ffcf4d','#ff7fa5','#7fe3d0','#b9a2ff','#ff9a5c','#8fd0ff'],FW=[];[[-640,-1500,1.25],[560,-1750,1.35],[-250,-2280,1.1],[640,-1150,1],[-820,-1000,1],[250,-2350,1.2],[-600,-1950,1.3],[620,-2050,1.2],[-820,-1500,1.2],[420,-1400,1.1],[-420,-2150,1.4],[760,-1800,1.3],[-900,-2050,1.1],[330,-2300,1.4]].forEach((q,i)=>FW.push([BG+.12+i*.215,q[0],q[1],q[2]*1.6,i]));
for(let i=0;i<11;i++)FW.push([s[9]-.7+i*.4,-1080+(i*397%1000),-(i>5?760:640)-(i*173%260),.62+(i>5?.35:0),i+2]);
function works(t){g.lineCap='round';for(const[a,x,y,k,c]of FW){const u=t-a;if(u<-.3||u>1.7)continue;const col=FC[c%6];if(u<0){g.strokeStyle=col;g.lineWidth=9*k;g.beginPath();g.moveTo(x,y-u*1500);g.lineTo(x,y-u*1500+60);g.stroke();continue}
  const r=(1-Math.exp(-u*4.2))*330*k,al=1-ez(seg(u,.7,1.65));g.globalAlpha=al;if(u<.35)glow(x,y,420*k,'255,240,200',.7*(1-u/.35));for(let i=0;i<30;i++){const w=i*PI/15,q=i%2?1:.62,X=x+Math.cos(w)*r*q,Y=y+Math.sin(w)*r*q+u*u*70*k;g.strokeStyle=i%2?col:'#fff6d8';g.lineWidth=(i%2?17:12)*k;g.beginPath();g.moveTo(X-Math.cos(w)*46*k*Math.exp(-u*2),Y-Math.sin(w)*46*k*Math.exp(-u*2));g.lineTo(X,Y);g.stroke()}g.globalAlpha=1}}
// Pip walking inside the rim, feet on it, pushing the handle
function pushing(t,hard){const a=ang(t)-(hard?18.5:17.5),[x,y]=on(a,R-2);g.save();g.translate(x,y);g.rotate(rad(a+180));const k=Math.sin(t*(hard?16:24));pip(0,0,1,-1,t,{walk:1,lean:.24+k*.04,sad:hard});g.strokeStyle='#e2503f';g.lineWidth=10;g.lineCap='round';g.beginPath();g.moveTo(-26,-50);g.lineTo(-54,-70);g.moveTo(-30,-62);g.lineTo(-54,-84);g.stroke();g.restore()}
function hang(t,v){const[x,y]=on(ang(t),215);pip(x,y+94,1,1,t,{up:1,lean:cl(v,-.6,.6),wind:3,sad:t<1.1||t>SL})}
function draw(t){g.setTransform(1,0,0,1,0,0);A=act(t);
 const G=g.createLinearGradient(0,0,0,1500);G.addColorStop(0,C('#63b9e8','#e8637a','#151a4a','#3b1f74'));G.addColorStop(1,C('#e6f6ff','#ffd49a','#4a55a2','#e0699e'));g.fillStyle=G;g.fillRect(0,0,1080,1920);
 if(A>1.5)for(let i=0;i<70;i++){g.fillStyle=`rgba(255,255,255,${.35+.4*Math.sin(t*2+i)**2})`;g.beginPath();g.arc(rnd(i)*1080,rnd(i+90)*1250,1.5+rnd(i+7)*2.5,0,7);g.fill()}
 let[cx,cy,z]=cam(t);const sh=(a,p,d)=>t>a&&t<a+d?p*(1-(t-a)/d):0,q=sh(0,16,.55)+sh(SL,14,.3)+sh(LAND,20,.35)+sh(BG,16,.5);cx+=Math.sin(t*91)*q/z;cy+=Math.sin(t*73)*q/z;
 g.setTransform(z,0,0,z,540-cx*z,900-cy*z);
 if(A<1.5){const sy=A<.6?-1650:-560,sx=A<.6?-420:-560;glow(sx,sy,420,'255,240,190',.7);g.fillStyle=C('#fffbe0','#fff0b0','#fff','#fff');g.beginPath();g.arc(sx,sy,90,0,7);g.fill()}
 if(A>=2){g.fillStyle='#fdf3d0';g.beginPath();g.arc(700,-1480,80,0,7);g.fill();g.fillStyle='rgba(200,190,220,.5)';for(const m of[[675,-1500,16],[725,-1460,22],[690,-1440,10]]){g.beginPath();g.arc(...m,0,7);g.fill()}}
 works(t);
 // mountains and the road
 const snc=C('#ffffff','#ffd9dc','#8d9ad8','#e6a6d8');for(const[mx,my,mw,c]of[[1050,-820,900,C('#a9cbe6','#d98aa0','#343c80','#7a479a')],[-1650,-900,900,C('#a9cbe6','#d98aa0','#343c80','#7a479a')],[-980,-960,860,C('#8fb8dc','#c97592','#3d468e','#8a509f')]]){g.fillStyle=c;g.beginPath();g.moveTo(mx-mw,20);g.lineTo(mx-60,my+50);g.quadraticCurveTo(mx,my-20,mx+60,my+50);g.lineTo(mx+mw,20);g.fill();g.fillStyle=snc;g.beginPath();g.moveTo(mx-210,my+215);g.lineTo(mx-60,my+50);g.quadraticCurveTo(mx,my-20,mx+60,my+50);g.lineTo(mx+210,my+215);g.lineTo(mx+110,my+170);g.lineTo(mx+40,my+240);g.lineTo(mx-50,my+165);g.lineTo(mx-120,my+235);g.fill()}
 g.strokeStyle=C('#e4f1fb','#f3b3b0','#6672bd','#c285c4');g.lineWidth=26;g.lineJoin='round';g.lineCap='round';g.beginPath();RP.forEach((p,i)=>i?g.lineTo(p[0],p[1]+3):g.moveTo(p[0],p[1]+3));g.stroke();
 for(let i=0;i<16;i++){const x=-1500+i*83+rnd(i)*40,y=-60-rnd(i+5)*620;if(RP.some((p,j)=>j&&Math.hypot(x-mix(p[0],RP[j-1][0],.5),y-mix(p[1],RP[j-1][1],.5))<150||Math.hypot(x-p[0],y-p[1])<95))continue;g.fillStyle=C('#5a9a9c','#8a5a86','#29306c','#5c3a86');g.beginPath();g.moveTo(x-26,y);g.lineTo(x,y-84);g.lineTo(x+26,y);g.fill();g.fillStyle=snc;g.beginPath();g.moveTo(x-11,y-50);g.lineTo(x,y-86);g.lineTo(x+11,y-50);g.fill()}
 if(t>=S3&&t<BG+.6){const[x,y,d]=road(t),f=1+.1*Math.sin(t*13);glow(x,y-22,150*f,'255,205,95',.85);mom(x,y,.36,d,t,{walk:1,lean:.12})}
 // ground
 const hill=x=>-46+Math.sin(x/260)*26;g.fillStyle=C('#d3e8f7','#f6bfb8','#5661ab','#b47cc0');g.beginPath();g.moveTo(-2600,1600);for(let x=-2600;x<=2600;x+=40)g.lineTo(x,hill(x));g.lineTo(2600,1600);g.fill();
 const lit=A>.6&&!(t>=BED+.6&&t<BG+.15);house(-1330,1.05,'#e8765c','#7d6bb0',lit);house(-1640,1.2,'#8ec6b4','#c25a72',lit);house(500,1.1,'#f0c05e','#c25a72',lit);house(800,.95,'#8ec6b4','#e0733f',lit);house(1110,1.15,'#e28aa0','#6f7fc4',lit);
 tower(t);
 const gy=C('#ffffff','#ffdcd4','#8390d8','#e3a9d6');g.fillStyle=gy;g.beginPath();g.moveTo(-2600,1600);for(let x=-2600;x<=2600;x+=40)g.lineTo(x,2+Math.sin(x/170)*7);g.lineTo(2600,1600);g.fill();g.fillStyle=C('#cfe3f4','#f3b4b4','#6a77c4','#c98bc8');for(let i=0;i<40;i++){const x=-1500+rnd(i)*2700,y=60+rnd(i+21)*700;g.beginPath();g.ellipse(x,y,50+rnd(i+3)*70,8,0,0,7);g.fill()}
 table(t);
 g.fillStyle=C('#dcecf8','#f3bfc0','#6673c4','#c78fc9');g.beginPath();g.moveTo(-2600,1700);for(let x=-2600;x<=2600;x+=40)g.lineTo(x,215+Math.sin(x/240+1)*38);g.lineTo(2600,1700);g.fill();for(let i=0;i<26;i++){const x=-1560+i*128+rnd(i+3)*50,k=1.1+rnd(i)*.7,y=330+rnd(i+13)*60;g.fillStyle=C('#5a9a9c','#8f5a84','#333a86','#6b428f');g.beginPath();g.moveTo(x-50*k,y+190);g.lineTo(x,y);g.lineTo(x+50*k,y+190);g.fill();g.fillStyle=gy;g.beginPath();g.moveTo(x-17*k,y+62);g.lineTo(x,y-4);g.lineTo(x+17*k,y+62);g.lineTo(x+4,y+48);g.fill()}
 // villagers
 for(let i=0;i<5;i++){const c=VC[i];
  if(t<S3){const x=[-560,-450,-330,330,450][i],y=t<1?-Math.abs(Math.sin(t*13+i))*24:0;pip(x,14+y,.92,x<0?1:-1,t+i,{col:c,up:t<1,sad:t>=1})}
  else if(t>=BED&&t<S5){const x=-560-i*88-(t-BED)*(230+i*22);pip(x,18,.95,-1,t+i*.3,{col:c,walk:1,sad:1,lean:.08});hat(x,18-bob(t+i*.3,1),.95,-1,HC[i],t)}
  else if(t>=BG+.2){const x=[-1090,-985,330,450,570][i],k=ez(seg(t,BG+.2+i*.08,BG+.75+i*.08)),H=[-1375,-1375,500,500,800][i];pip(mix(H,x,k),16-Math.abs(Math.sin(t*8+i*1.3))*38,.95,x<0?1:-1,t+i,{col:c,up:1})}}
 // opening: the clock bursts
 if(t<2){for(let i=0;i<13;i++){const w=-PI*.95+i*PI*.9/12+rnd(i)*.2,v=520+rnd(i+3)*520,u=t+.09,x=Math.cos(w)*v*u,y=CY+Math.sin(w)*v*u+900*u*u;gear(x,y,24+rnd(i+8)*34,u*(6+rnd(i)*8),['#d99a2e','#c4704a','#8f9ccc','#ffcf4d'][i%4])}const k=1-seg(t,0,.45);if(k>0)glow(0,CY,330*(1.2-k*.5),'255,245,200',.9*k)}
 // Pip
 if(t<GO){const v=(ang(t+.02)-ang(t-.02))/900;hang(t,-Math.cos(rad(ang(t)))*-v*2)}
 else if(t<SL&&!(t>=S3&&t<S4)&&!(t>=BED&&t<S5))pushing(t,t>S5);
 else if(t>=SL&&t<REL)hang(t,.5);
 else if(t>=REL&&t<LAND){const p=on(ang(REL),215),k=seg(t,REL,LAND);pip(mix(p[0],-460,k),mix(p[1]+94,-20,k*k*.75+k*.25)-Math.sin(k*PI)*70,1,-1,t,{up:1,wind:3,sad:1,lean:k*9.3})}
 else if(t>=LAND&&t<S7){const x=-460;if(t<POP){g.save();g.translate(x,-92+Math.sin(t*20)*3);g.rotate(PI);g.beginPath();g.rect(-120,-82,240,110);g.clip();pip(0,0,1,1,t,{walk:t>LAND+.25});g.restore()}else{const h=ez(seg(t,POP,POP+.22));g.save();g.beginPath();g.rect(x-300,-400,600,398);g.clip();pip(x,mix(80,6,h)-Math.sin(h*PI)*30,1,-1,t,{sad:1,lean:t>s[6]?-.06:0});g.restore();g.fillStyle='#fdfcff';g.beginPath();g.ellipse(x-1,mix(80,6,h)-Math.sin(h*PI)*30-118,25,13,0,0,7);g.fill()}
  g.fillStyle='#c3cdf5';g.beginPath();g.moveTo(x-125,16);g.quadraticCurveTo(x-60,-38,x,-30);g.quadraticCurveTo(x+70,-38,x+125,16);g.fill();
  const u=t-LAND;if(u<.8)for(let i=0;i<22;i++){const w=PI*(1+i/21),v=260+rnd(i)*330;g.globalAlpha=1-u/.8;g.fillStyle='#fdfcff';g.beginPath();g.arc(x+Math.cos(w)*v*u,-20+Math.sin(w)*v*1.3*u+700*u*u,9+rnd(i+4)*15,0,7);g.fill()}g.globalAlpha=1}
 else if(t>=S7&&t<DIAL){const k=seg(t,S7+.02,DIAL);pip(-150,mix(-30,-590,k),1,Math.floor(t*6)%2?1:-1,t,{up:1,walk:1})}
 else if(t>=DIAL&&t<BG+.08)pushing(t,1);
 else if(t>=BG+.08&&t<DOWN){const k=seg(t,BG+.08,BG+.6),p=on(ang(BG)-18.5,R-2);pip(mix(p[0],0,k),mix(p[1]+110,CY+R,k*k)-(k<1?0:Math.abs(Math.sin(t*8))*46),1,1,t,{up:1,lean:k<1?k*6.283:0,wind:2})}
 let hug=ez(seg(t,MEET-.35,MEET)),mx=mix(-985,-690,seg(t,s[9]-.9,s[9]+.35)),mw=t<s[9]+.35;
 if(t>=DOWN){const k=seg(t,DOWN,DOWN+.7),r=seg(t,s[9]+.45,MEET);if(k<1)pip(mix(0,-430,k),mix(CY+R,14,k*k)-Math.sin(k*PI)*120,1,-1,t,{up:1,wind:3});
  if(t>=s[9]-.95)mom(mx,16,1.4,1,t,{walk:mw,up:t>s[9]+.4});if(k>=1){const j=Math.sin(r*PI)*85*(r>.4||1);pip(mix(-430,-574,r),14-j-hug*34,1,-1,t,{up:t>s[9]-.1,walk:r>0&&r<1,lean:hug*.12+(r>=1?Math.sin(t*5)*.05:0)})}
  if(t>MEET)for(let i=0;i<4;i++){const u=(t-MEET-i*.28)/1.5;if(u>0&&u<1){const X=-640+(i-1.5)*62+Math.sin(u*6+i)*12,Y=-210-u*150,h=.9+i%2*.4;g.save();g.translate(X,Y);g.scale(h,h);g.globalAlpha=1-u*u;g.fillStyle='#ff6f91';g.beginPath();g.moveTo(0,18);g.bezierCurveTo(-34,-6,-16,-30,0,-12);g.bezierCurveTo(16,-30,34,-6,0,18);g.fill();g.restore()}}}
 // falling snow
 g.setTransform(1,0,0,1,0,0);const sn=t<S4?0:t<BG?1:.45;if(sn)for(let i=0;i<80;i++){const v=170+rnd(i)*260,x=((rnd(i+50)*1300-t*(t<LAND?190:50)*(.5+rnd(i)))%1200+1200)%1200-60,y=(rnd(i+9)*2000+t*v)%1980-30;g.fillStyle=`rgba(255,255,255,${sn*(.35+rnd(i+2)*.55)})`;g.beginPath();g.arc(x,y,3+rnd(i+6)*6,0,7);g.fill()}
 // counter: the pendulum of the clock
 const pa=ez(seg(t,GO-.35,GO+.15));if(pa>0){const hit=t>SL&&t<SL+.9?Math.sin(t*60)*.03:0;g.save();g.translate(250,-260);g.rotate(Math.sin(t*3.6)*.045+hit);g.translate(0,mix(-520,0,pa));g.fillStyle='#5b2c4c';g.fillRect(-8,-200,16,680);g.fillStyle='#d99a2e';g.beginPath();g.arc(0,565,122,0,7);g.fill();g.fillStyle='#ffcf4d';g.beginPath();g.arc(0,565,112,0,7);g.fill();g.fillStyle='#fff3cf';g.beginPath();g.arc(0,565,97,0,7);g.fill();g.fillStyle=t>SL&&t<S7?'#c22f4a':'#4a1f45';g.textAlign='center';g.font='700 32px F';g.fillText('MINUTES',0,532);g.font='700 92px F';g.fillText(shown(t),0,618);g.restore()}
 captions(t)
}
