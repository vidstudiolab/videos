// A garden seen from the side: y=0 is the ground, positive y is the soil. The carrot hole is at x=0.
const s=T.lines.map(l=>l.start),e=T.lines.map(l=>l.end),at=(i,k)=>mix(s[i],e[i],k),PI=Math.PI,END=T.total,PS=1.5;
// key moments, all tied to the voice (same list in audio.py)
const YANK=.42,YANK2=at(0,.74),S1=s[1]-.2,S2=s[2]-.15,DIVE=at(2,.33),COUS=at(2,.74),S3=s[3]-.25,EAT=at(3,.42),S4=s[4]-.2,S5=s[5]-.2,SNAP=at(5,.76),S6=s[6]-.25,SNOW=at(6,.62),S7=s[7]-.35,S8=s[8]-.2,BREAK=at(8,.42),DROP=at(8,.72),LAND=DROP+.8,S9=s[9]-.4,PUSH=at(10,.6);
// moods: 0 spring morning, 1 end of summer, 2 winter night, 3 pink spring
const act=t=>t<S4?.15*seg(t,S2,S4):t<S5?mix(.15,1,seg(t,S4,S5-.3)):t<SNAP?1:t<SNOW?mix(1,1.45,ez(seg(t,SNAP,S6+.3))):t<S9?mix(1.45,2,ez(seg(t,SNOW,SNOW+1))):3;
let A=0;const C=(...q)=>{const i=Math.min(2,Math.floor(A));return mc(q[i],q[i+1],A-i)};
const snow=t=>t<S9?ez(seg(t,SNOW+.1,S7+.4)):0,night=()=>cl((A-1.15)*1.4)*(A<2.5?1:0);
const el=(x,y,a,b,f)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()};
function glow(x,y,r,c,a){const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${c},${a})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}
const at_=(x,y,f,k=1,r=0)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(k,k);f();g.restore()};
const puff=(x,y,k,c)=>{g.fillStyle=c;for(const w of[[-95,0,60],[-30,-38,82],[52,-20,70],[110,8,46],[10,18,70]]){g.beginPath();g.arc(x+w[0]*k,y+w[1]*k,w[2]*k,0,7);g.fill()}};
const camK=[[0,1.0,-5,-115,1.45],[YANK2,.25,0,-75,1.66],[S1-.1,.45,-35,-130,1.5],[DIVE-.25,.65,62,505,1.5],[S3-.12,.45,-10,-95,1.02],[S4,1.1,0,425,.69],[S5-.05,.55,-25,40,1.55],[SNAP,.16,-215,-60,.95],[S6,.9,-270,-100,1.5],[SNOW,1.3,-200,-130,1.2],[S7,.6,-190,-125,2.1],[S8,.6,-85,-60,1.65],[DROP+.1,.7,25,545,1.6]];
function cam(t){let c=[-70,-125,2.05];if(t>=S9){c=[-5,-10,1.45];const k=ez(seg(t,PUSH-.05,PUSH+.75));const k2=ez(seg(t,PUSH+1.1,END));return[c[0]*(1-k),mix(mix(c[1],-215,k),-330,k2),Math.exp(mix(Math.log(mix(1.6,1.45,ez(seg(t,S9,S9+1)))),Math.log(mix(.74,.98,k2)),k))]}
 for(const[a,d,x,y,z]of camK)if(t>=a){const k=ez(seg(t,a,a+d));c=[mix(c[0],x,k),mix(c[1],y,k),Math.exp(mix(Math.log(c[2]),Math.log(z),k))]}return c}
const NK=[[S1,1],[e[1],24],[at(2,.02),100],[S3,260],[S4,900],[at(4,.06),1000],[S5,2780],[SNAP-.25,3000]];
const num=t=>{if(t<S1)return 1;for(let i=1;i<NK.length;i++)if(t<NK[i][0])return Math.floor(mix(NK[i-1][1],NK[i][1],seg(t,NK[i-1][0],NK[i][0])));return 3000};
// the fight: +1 Pip wins, -1 the other side wins
const tug=t=>{const f=t>S5?17:t>S4?13:t>S2?9:7;return Math.sin(t*f)*.8+Math.sin(t*f*2.3)*.2};
const hand=(P)=>{const c=Math.cos(P.l),q=Math.sin(P.l),y=-96,x=62;return[P.x+PS*(x*c-y*q),P.y+PS*(x*q+y*c)]};
// giant carrot of the end
const topY=t=>{const k=seg(t,PUSH,PUSH+.5);return 20-470*(k<1?1-Math.pow(1-k,3):1)+(t>PUSH+.5?Math.sin((t-PUSH-.5)*9)*26*Math.exp(-(t-PUSH-.5)*3.5):0)};
function pose(t){ // x,y = feet, l = lean
 if(t<YANK){const k=Math.sin(t*19);return{x:-118-14*k,y:0,l:-.3-.14*k,up:1,sad:1,walk:1,d:1}}
 if(t<S1-.25){const k=seg(t,YANK,YANK+.3),k2=ez(seg(t,YANK2,YANK2+.14)),a=ez(k);return{x:mix(-118,20,a),y:mix(0,-58,a)-Math.sin(k*PI)*120+k2*52,l:mix(-.3,PI*.97,a)+(k>=1?Math.sin(t*17)*.09:0),up:1,sad:1,walk:1,d:1}}
 if(t<S1+.12){const k=ez(seg(t,S1-.25,S1+.12));return{x:mix(20,-118,k),y:mix(-6,0,k)-Math.sin(k*PI)*130,l:mix(PI*.97,-.2,k),up:1,d:1}}
 if(t<SNAP){const u=tug(t);return{x:-112-13*u,y:0,l:-.24-.17*u,up:1,sad:t>S5||u<0,walk:u<-.2,d:1}}
 if(t<S6+.2){const k=seg(t,SNAP,SNAP+.55),q=1-Math.pow(1-k,2),g2=ez(seg(t,S6-.25,S6+.2));return{x:mix(-112,-345,q),y:-Math.sin(k*PI)*210-(k>=1?20*(1-g2):0),l:k<1?-.3-q*(2*PI+1.05):mix(-1.35,-.05,g2),up:k<1,sad:1,d:1,fly:k<1,wind:k<1?3:.3}}
 if(t<S7)return{x:-345,y:0,l:-.03+(t>SNOW+.4?Math.sin(t*38)*.016:0),up:1,sad:1,d:1,wind:.5};
 if(t<S8)return{x:-205,y:0,l:Math.sin(t*36)*.01,up:1,sad:1,d:1,wind:.7};
 if(t<S9){const k=seg(t,S8,S8+.55);return{x:mix(-205,-122,k),y:0,l:k<1?.06:mix(0,.16,ez(seg(t,DROP-.15,DROP+.15))),up:1,sad:t<BREAK,walk:k<1,d:1,wind:.7}}
 if(t<PUSH){const k=seg(t,at(9,.3),at(9,.45)),u=Math.sin((t-S9)*9)*k;return{x:-112-10*u,y:0,l:mix(0,-.2,k)-.1*u,up:1,d:1,walk:0}}
 const k=seg(t,PUSH,PUSH+.85),h=topY(t)-26;return{x:mix(-112,-58,ez(k)),y:(k<1?mix(0,h,Math.min(1,k*1.6))-Math.sin(k*PI)*250:h-Math.abs(Math.sin((t-PUSH-.85)*6.5))*34),l:k<1?ez(k)*2*PI:Math.sin(t*6)*.05,up:1,d:1,wind:2}}
function leaves(x,y,hx,hy,t,k=1){const c=C('#43a85c','#5f9a45','#3d7a68','#52b866'),c2=C('#6fcf78','#8cb856','#5a9c80','#86dc86');g.lineCap='round';
 const a=Math.atan2(hy-y,hx-x);for(let i=-2;i<3;i++){const o=i*13*k,w=Math.sin(t*9+i)*4,px=(x+hx)/2-Math.sin(a)*o*1.5,py=(y+hy)/2+Math.cos(a)*o*1.5;g.strokeStyle=i%2?c:c2;g.lineWidth=11*k;g.beginPath();g.moveTo(x+i*5*k,y);g.quadraticCurveTo(px,py,hx,hy);const fx=hx+Math.cos(a+i*.34)*62*k+w,fy=hy+Math.sin(a+i*.34)*62*k;g.quadraticCurveTo(hx+Math.cos(a)*16,hy+Math.sin(a)*16,fx,fy);g.stroke();g.fillStyle=g.strokeStyle;for(const q of[.45,.75,1]){g.beginPath();g.arc(mix(hx,fx,q)+5*(i%2),mix(hy,fy,q),11*k,0,7);g.fill()}}}
// the root, hanging from its crown at (0,0)
function root(w,len,o={}){const G=g.createLinearGradient(-w/2,0,w/2,0);G.addColorStop(0,'#ffa23c');G.addColorStop(.6,'#ff8a2a');G.addColorStop(1,'#e56a1c');g.fillStyle=G;g.beginPath();if(o.cut){g.moveTo(-w*.48,16);for(let i=0;i<=6;i++)g.lineTo(-w*.48+w*.96*i/6,i%2?4:22)}else{g.moveTo(-w*.48,20);g.quadraticCurveTo(-w*.42,-8,0,-4);g.quadraticCurveTo(w*.42,-8,w*.48,20)}g.bezierCurveTo(w*.5,len*.4,w*.16,len*.85,0,len);g.bezierCurveTo(-w*.16,len*.85,-w*.5,len*.4,-w*.48,20);g.fill();
 g.strokeStyle='#c9540f';g.lineWidth=Math.max(3,w*.05);g.lineCap='round';for(const[a,b,c]of[[.14,-.4,-.12],[.27,.08,.38],[.4,-.34,-.06],[.55,.02,.25],[.7,-.16,.0]]){g.beginPath();g.moveTo(w*a*0+w*b,len*a);g.quadraticCurveTo(w*(b+c)/2,len*a+w*.07,w*c,len*a);g.stroke()}
 g.strokeStyle='rgba(255,236,190,.65)';g.lineWidth=w*.07;g.beginPath();g.moveTo(-w*.3,len*.12);g.quadraticCurveTo(-w*.28,len*.3,-w*.18,len*.46);g.stroke()}
const tops=(k,t)=>{const c=C('#43a85c','#5f9a45','#3d7a68','#52b866');g.strokeStyle=c;g.lineCap='round';for(let i=-2;i<3;i++){g.lineWidth=9*k;const w=Math.sin(t*3+i)*4;g.beginPath();g.moveTo(i*3*k,0);g.quadraticCurveTo(i*9*k,-34*k,i*20*k+w,-64*k+Math.abs(i)*7*k);g.stroke();g.fillStyle=i%2?c:C('#6fcf78','#8cb856','#5a9c80','#86dc86');g.beginPath();g.arc(i*20*k+w,-64*k+Math.abs(i)*7*k,11*k,0,7);g.arc(i*14*k+w,-46*k+Math.abs(i)*5*k,8*k,0,7);g.fill()}};
// a mole. feet at 0, about 105 high
const MC=['#7f6bb0','#8b6f86','#6a6fae','#9a7a72'];
function mole(x,y,k,d,t,o={}){g.save();g.translate(x,y);g.scale(k*d,k);g.rotate(o.lean||0);const c=MC[(o.i||0)%4],dk=mc(c,'#2a1038',.3);
 el(-20,-3,18,9,'#ff9fae');el(18,-3,18,9,'#ff9fae');
 g.fillStyle=c;g.beginPath();g.moveTo(-44,-10);g.bezierCurveTo(-52,-78,-30,-112,2,-112);g.bezierCurveTo(36,-112,50,-72,42,-10);g.quadraticCurveTo(0,4,-44,-10);g.fill();el(4,-34,27,28,mc(c,'#fff0e0',.45));
 g.fillStyle=c;g.beginPath();g.moveTo(10,-94);g.quadraticCurveTo(56,-88,60,-70);g.quadraticCurveTo(50,-54,10,-54);g.fill();el(60,-72,11,10,'#ff7f97');el(57,-76,3.5,3,'#ffd6dd');
 g.strokeStyle=dk;g.lineWidth=3;for(const q of[-5,4]){g.beginPath();g.moveTo(36,-64+q*.5);g.lineTo(18,-60+q*2);g.stroke()}
 g.strokeStyle='#2a1038';g.lineWidth=4.5;g.lineCap='round';if(o.awe||o.open){const bl=(t+(o.i||0)*.7)%2.9<.12?.15:1;el(24,-84,5.5,7*bl,'#2a1038');el(6,-84,5.5,7*bl,'#2a1038');el(26,-87,2,2,'#fff');el(8,-87,2,2,'#fff')}else{g.beginPath();g.moveTo(0,-88);g.lineTo(9,-83);g.lineTo(0,-79);g.moveTo(29,-88);g.lineTo(20,-83);g.lineTo(29,-79);g.stroke()}
 if(o.shout){el(34,-52,12,11,'#5a1f45');}else if(o.sad){g.beginPath();g.arc(34,-46,7,PI*1.15,PI*1.85);g.stroke()}else{g.beginPath();g.arc(34,-58,8,.3,PI-.5);g.stroke()}
 const h=(o.i||0)%4;if(h==0){g.fillStyle='#ffcf4d';g.beginPath();g.arc(4,-100,33,PI,0);g.fill();rr(-34,-104,80,10,5);g.fill();el(22,-116,11,11,'#fff8d8')}else if(h==1){g.fillStyle='#4fb3a5';g.beginPath();g.arc(2,-102,28,PI,0);g.fill();rr(20,-108,40,9,5);g.fill();el(2,-130,6,6,'#fff3dc')}else if(h==2){g.fillStyle='#ff7f97';for(const q of[-1,1]){g.beginPath();g.moveTo(-4,-112);g.lineTo(-4+q*26,-128);g.lineTo(-4+q*26,-98);g.fill()}el(-4,-112,8,8,'#d8506f')}else{g.fillStyle='#f0d08a';rr(-40,-106,86,10,5);g.fill();g.beginPath();g.arc(2,-104,26,PI,0);g.fill();g.fillStyle='#e9574f';g.fillRect(-23,-112,50,8)}
 const P=(a,b)=>{g.strokeStyle=dk;g.lineWidth=15;g.beginPath();g.moveTo(a[0]*.35,-46);g.lineTo(...a);g.stroke();el(a[0]+5,a[1],15,13,'#ff9fae')};
 if(o.up){P([34,-118]);P([-36,-116])}else if(o.pull){P([46,-46]);P([64,-44])}else if(o.cup){P([42,-60])}else{P([34,-26]);P([-30,-26])}
 g.restore()}
const FL=[720,1080,1440],RH=46;
function house(x,w,h,wall,roof){at_(x,0,()=>{const n=night();g.fillStyle=mc(wall,'#4a4590',n*.5);g.fillRect(-w/2,-h,w,h+14);g.fillStyle=mc(mc(roof,'#332c70',n*.35),'#eef2ff',snow(NOW)*.85);g.beginPath();g.moveTo(-w/2-28,-h+6);g.lineTo(-w*.28,-h-96);g.lineTo(w*.28,-h-96);g.lineTo(w/2+28,-h+6);g.fill();g.fillStyle=mc('#b0604a','#3a2f6a',n*.5);g.fillRect(w*.1,-h-140,34,60);
 const W=mc('#7cc6df','#ffe08a',Math.min(1,n*1.5));if(n>.1)glow(w*.2,-h*.58,130,'255,220,120',.5*n);g.fillStyle=W;rr(w*.2-28,-h*.58-30,56,60,12);g.fill();g.fillStyle=mc('#fff3dc','#6a5fa0',n*.5);g.fillRect(w*.2-3,-h*.58-30,6,60);g.fillRect(w*.2-28,-h*.58-3,56,6);g.fillStyle=mc('#7a4a35','#332c70',n*.4);rr(-w*.2-32,-98,64,112,[32,32,0,0]);g.fill();el(-w*.2+17,-44,5,5,'#ffe08a')})}
let NOW=0;
function tree(x,k,t,i){at_(x,0,()=>{g.fillStyle=C('#8a5a3c','#8a5238','#3a2f62','#8a5a4a');g.fillRect(-10,-100,20,110);const c=i%2?C('#7cc66a','#e59a4a','#c9d2f0','#ffb3c6'):C('#57b57a','#e8783f','#aab6e6','#ff9fb8');for(const q of[[-42,-124,50],[42,-128,52],[0,-182,58]])el(q[0]+Math.sin(t*2+i)*4,q[1],q[2],q[2],c);el(-18,-194,17,12,'rgba(255,255,255,.3)')},k)}
const bump=x=>Math.sin(x/210)*7;
function soil(t){const n=night();const S=[[0,'#a8643f','#a05a38','#5a4a80','#b0704a'],[170,'#8d4f3c','#874838','#4a3c72','#94583f'],[430,'#6f3c3c','#6a3838','#3b2f62','#77443f'],[860,'#54304a','#522c46','#2f2654','#5c3650'],[1300,'#3f2545','#3d2342','#251d47','#46294c']];
 S.forEach(([y,...c],i)=>{g.fillStyle=C(...c);g.beginPath();g.moveTo(-1700,2600);for(let x=-1700;x<=1700;x+=30)g.lineTo(x,i?y+Math.sin(x/190+i*1.7)*24:bump(x));g.lineTo(1700,2600);g.fill()});
 for(let i=0;i<90;i++){const x=(rnd(i)-.5)*2500,y=70+rnd(i+40)*1750;if(Math.abs(x)<95&&y<760)continue;const k=i%5;if(k<2){el(x,y,16+rnd(i+3)*22,11+rnd(i+6)*13,C('#c98a64','#c07f5a','#7a6aa6','#cf9470'));el(x-5,y-4,7,4,'rgba(255,255,255,.22)')}else if(k==2){g.strokeStyle='#ff9f9a';g.lineWidth=10;g.lineCap='round';g.beginPath();for(let q=0;q<=6;q++)g.lineTo(x+q*9,y+Math.sin(q*1.2+t*4+i)*7);g.stroke()}else if(k==3){g.strokeStyle='rgba(255,230,200,.35)';g.lineWidth=5;g.beginPath();for(let a=0;a<12;a+=.25)g.lineTo(x+Math.cos(a)*a*1.9,y+Math.sin(a)*a*1.9);g.stroke()}else el(x,y,6,6,'rgba(255,230,200,.3)')}}
const cave=(x0,x1,fl,h=178)=>{g.fillStyle='#2b1638';rr(x0,fl-h,x1-x0,h+8,70);g.fill();g.fillStyle='rgba(255,190,120,.10)';rr(x0+12,fl-h+12,x1-x0-24,h-14,58);g.fill();g.fillStyle='#8a5a58';rr(x0+34,fl-6,x1-x0-68,14,7);g.fill()};
function pulley(x,y,t){el(x,y,30,30,'#8a5236');el(x,y,22,22,'#d9964f');g.strokeStyle='#8a5236';g.lineWidth=6;for(let i=0;i<2;i++){const a=tug(t)*.6+i*PI/2;g.beginPath();g.moveTo(x-Math.cos(a)*20,y-Math.sin(a)*20);g.lineTo(x+Math.cos(a)*20,y+Math.sin(a)*20);g.stroke()}el(x,y,6,6,'#8a5236')}
const plate=(x,y)=>{el(x,y,34,8,'#e9f2ff');el(x,y-2,22,4,'#b9c6e6')};
const bread=(w,half,bite)=>{g.fillStyle='#c98142';g.beginPath();const a=half==1?0:-w,b=half==-1?0:w;g.moveTo(a,-w*.5);if(half!=1)g.quadraticCurveTo(-w*1.25,-w*1.25,-w*.4,-w*1.1);else g.lineTo(0,-w*1.05);if(half!=-1)g.lineTo(w*.4,-w*1.1),g.quadraticCurveTo(w*1.25,-w*1.25,w,-w*.5);else g.lineTo(0,-w*1.05);g.lineTo(b,w*.55);if(half){for(let i=0;i<5;i++)g.lineTo(half==1?(i%2?8:-4)+ (i==0?w*.0:0):0,w*.55)}g.lineTo(a,w*.55);g.fill();g.fillStyle='#ffe3ae';g.beginPath();const m=w*.16,A2=half==1?0:-w+m,B2=half==-1?0:w-m;rr(Math.min(A2,B2),-w*.86,Math.abs(B2-A2),w*1.28,w*.2);g.fill();g.fillStyle='#e6b673';for(const q of[[-.5,-.4],[.45,-.5],[.5,.1],[-.45,.15],[.2,-.15],[-.2,-.6]])if(!half||q[0]*half>0)el(q[0]*w,q[1]*w,w*.07,w*.05,'#e6b673')};
function dust(x,y,t0,t,n,k){const q=t-t0;if(q<0||q>.9)return;for(let i=0;i<n;i++){g.globalAlpha=(1-q/.9)*.9;const r=(14+rnd(i+2)*26)*k*(.6+q);el(x+(rnd(i)-.5)*320*k*q*1.7,y-10-rnd(i+4)*120*q*k,r,r,C('#ffe9c8','#ffdcb0','#d9def8','#fff0d8'))}g.globalAlpha=1}
function clods(x,y,t0,t,n,k){const q=t-t0;if(q<0||q>1)return;for(let i=0;i<n;i++){const vx=(rnd(i+11)-.5)*900*k,vy=-(500+rnd(i+5)*600)*k,Y=y+vy*q+1500*k*q*q;if(Y<y+30)el(x+vx*q,Y,7+rnd(i)*12,6+rnd(i+1)*9,['#8d4f3c','#b5734a','#6f3c3c'][i%3])}}
const VC=['#8ad0b0','#f3b45c','#9d8be8','#6bb6e8'];
function draw(t){NOW=t;g.setTransform(1,0,0,1,0,0);A=act(t);const n=night(),sn=snow(t),P=pose(t),end=t>=S9;let[cx,cy,z]=cam(t);
 const G=g.createLinearGradient(0,0,0,1150),md=A<1?['#8fd0c0','#ffe9a8']:['#8a3f86','#f0907a'],mk=A<2?Math.sin(PI*(A%1))*.75:0;G.addColorStop(0,mc(C('#45b5dc','#ef8354','#151a4e','#ff9bb3'),md[0],mk));G.addColorStop(1,mc(C('#e3f7e8','#ffe1a0','#5a63ac','#ffeccb'),md[1],mk));g.fillStyle=G;g.fillRect(0,0,1080,1920);
 const sh=(a,p,d)=>t>a&&t<a+d?p*(1-(t-a)/d):0,q=sh(YANK+.22,20,.4)+sh(YANK2+.1,22,.35)+sh(SNAP,24,.4)+sh(PUSH,26,.9)+(t>S5&&t<SNAP?5:0);
 cx+=Math.sin(t*91)*q/z;cy+=Math.cos(t*77)*q/z;g.setTransform(z,0,0,z,540-cx*z,900-cy*z);
 // sun and moon; in summer the days fly by
 const day=t>S4&&t<S5?(t-S4)*.85+.3:.3,f=day%1,sx=mix(-780,780,f),sy=-250-Math.sin(f*PI)*420;
 if(A<1.5){if(t>S4&&t<S5){glow(sx,sy,260,'255,240,170',.8);el(sx,sy,74,74,'#fff3c0')}else{glow(250,-430,300,'255,240,180',.8);el(250,-430,72,72,A>.8?'#fff0b8':'#fff8d6')}}
 else if(!end){glow(40,-390,280,'190,205,255',.5);el(40,-390,56,56,'#f4f0ff');el(22,-402,12,10,'#d9d4f2');el(58,-376,15,13,'#d9d4f2');for(let i=0;i<60;i++)el((rnd(i)-.5)*1400,-180-rnd(i+30)*720,2+rnd(i+4)*2.5,2+rnd(i+4)*2.5,`rgba(255,255,255,${.35+.5*Math.abs(Math.sin(t*2+i))})`)}
 else{const k=ez(seg(t,PUSH,PUSH+.7));g.save();g.translate(0,-470);g.rotate(t*.12);g.globalAlpha=.5*k;g.fillStyle='#fff4c8';for(let i=0;i<14;i++){g.rotate(PI/7);g.beginPath();g.moveTo(-30,0);g.lineTo(-130,-1500);g.lineTo(130,-1500);g.lineTo(30,0);g.fill()}g.restore();const sX=mix(260,0,k),sY=mix(-420,-470,k),r=mix(72,235,k);glow(sX,sY,r*2.6,'255,240,180',.85);el(sX,sY,r,r,'#fff3c4')}
 for(let i=0;i<8;i++){const x=((i*330+t*(t>S4&&t<S5?420:22))%2640)-1320;puff(x,-430-rnd(i+2)*380-(i%2)*90,.55+rnd(i)*.5,C('#ffffff','#fff0d0','#4f57a4','#fffaf2'))}
 // hills, houses, trees
 for(let L=0;L<2;L++){g.fillStyle=L?C('#7fce92','#dfae55','#6a76bd','#a9dfa0'):C('#a6dfc0','#f0c27a','#525ba6','#c9ecc0');g.beginPath();g.moveTo(-1700,40);for(let x=-1700;x<=1700;x+=30)g.lineTo(x,-(L?70:170)-Math.sin(x/(L?260:340)+L*2+1)*(L?38:60));g.lineTo(1700,40);g.fill()}
 tree(-640,1.1,t,0);tree(560,1.15,t,1);tree(790,.95,t,2);tree(-920,1,t,3);tree(330,.8,t,4);
 house(-455,250,190,'#ffdcb8','#ef6f5a');house(450,230,175,'#fff0d2','#4a9fb0');house(-790,220,170,'#ffe6c6','#8a78d8');house(760,240,185,'#ffd9c9','#e8a33f');
 // picket fence
 const fc=mc(C('#fff6e4','#ffeccb','#a5a8dc','#fff6e8'),'#ffffff',sn*.3);g.fillStyle=fc;for(let x=-1290;x<1300;x+=52){g.beginPath();g.moveTo(x-13,4);g.lineTo(x-13,-66);g.lineTo(x,-84);g.lineTo(x+13,-66);g.lineTo(x+13,4);g.fill()}g.fillRect(-1300,-54,2600,10);g.fillRect(-1300,-26,2600,10);
 soil(t);
 // tunnels
 const deep=ez(seg(t,S4-.1,S4+.5)),hole=t>=SNAP&&!end;
 if(hole){g.fillStyle='#2b1638';g.beginPath();g.moveTo(-62,-2);g.lineTo(62,-2);g.quadraticCurveTo(44,160,42,600);g.lineTo(-42,600);g.quadraticCurveTo(-44,160,-62,-2);g.fill()}
 if(!end){cave(-600,600,FL[0]);if(!hole){g.fillStyle='#2b1638';g.fillRect(-15,240,30,330)}
  if(deep>0){g.globalAlpha=deep;g.fillStyle='#2b1638';g.fillRect(478,690,64,240);g.fillRect(-542,1040,64,260);cave(-600,600,FL[1]);cave(-600,600,FL[2]);g.globalAlpha=1}
  for(let i=0;i<5;i++)glow(-460+i*235,FL[0]-120,150,'255,200,110',.22)}
 // rope and moles
 const u=t<S1?(t<YANK?-.2:-1):tug(t),cyr=t<YANK?-22+Math.sin(t*19)*-24:t<S1-.25?mix(-22,150,ez(seg(t,YANK,YANK+.25)))+44*ez(seg(t,YANK2,YANK2+.14)):t<S1+.12?mix(194,10,ez(seg(t,S1-.25,S1+.12))):-8-26*u;
 if(t<SNAP){const o=-u*9,tip=Math.max(262,cyr+262);g.strokeStyle='#ffe3ae';g.lineWidth=10;g.lineCap='round';g.lineJoin='round';const y1=FL[0]-RH,y2=FL[1]-RH,y3=FL[2]-RH;
  g.beginPath();g.moveTo(0,tip-44);g.lineTo(0,y1-26);g.quadraticCurveTo(0,y1,26,y1);g.lineTo(deep?484:t>COUS?370:250,y1);if(deep>0){g.quadraticCurveTo(510,y1,510,y1+26);g.lineTo(510,mix(y1+26,y2-26,deep));if(deep>=1){g.quadraticCurveTo(510,y2,484,y2);g.lineTo(-484,y2);g.quadraticCurveTo(-510,y2,-510,y2+26);g.lineTo(-510,y3-26);g.quadraticCurveTo(-510,y3,-484,y3);g.lineTo(480,y3)}}g.stroke();
  pulley(22,y1-22,t);if(deep>=1){pulley(488,y1+24,t);pulley(488,y2-24,t);pulley(-488,y2+24,t);pulley(-488,y3-24,t)}
  const row=(x,f,d,i,t0,from)=>{const k=ez(seg(t,t0,t0+.4));if(t<t0)return;const X=mix(from,x,k)+o*d*-1;mole(X,FL[f]-4-(k<1?Math.abs(Math.sin(t*22))*16:0),i==0?1.12:1.05,d,t+i*.3,{i,pull:k>=1,lean:k<1?.1:-.2-u*.1*-1,shout:i==0&&t>COUS-.45&&t<COUS,open:i==0&&t>COUS-.45&&t<COUS+.3})};
  plate(-170,FL[0]-10);plate(-250,FL[0]-10);
  row(160,0,-1,0,-9,160);row(300,0,-1,1,COUS,640);row(420,0,-1,2,S4-.1,560);
  for(let i=0;i<7;i++)row(390-i*128,1,1,i+3,S4+.35+i*.11,-620);for(let i=0;i<7;i++)row(-390+i*128,2,-1,i+10,S4+.95+i*.13,620);
  if(t>COUS-.45&&t<COUS){const k=(t-COUS+.45)/.45;g.strokeStyle='#ffe45c';g.lineWidth=9;for(let i=0;i<3;i++){g.globalAlpha=1-k*.6;g.beginPath();g.arc(214,FL[0]-68,34+i*30+k*26,-.9,.35);g.stroke()}g.globalAlpha=1}}
 else if(!end){ // after the snap: they have the root, cut in tiny slices, and wait in the cold
  const fall=seg(t,SNAP,SNAP+.5);if(t<S7)at_(150,mix(300,FL[0]-34,fall*fall),()=>root(74,250,{cut:1}),1,-fall*1.5);
  const look=t>DROP+.2,c=seg(t,LAND,LAND+.25);if(c>0)glow(0,FL[0]-130,330,'255,220,130',.55*c);
  if(t<S7)for(let i=0;i<4;i++)mole(-330+i*220+(i>1?60:0),FL[0]-6,1.05,i<2?1:-1,t+i,{i,lean:-1.2*Math.sin(fall*PI)});
  else{for(const[x,i,k]of[[-205,3,1.05],[-108,1,1.08],[128,2,1.02],[222,4,1.12],[312,5,1]])mole(x,FL[0]-6-(c>0?Math.abs(Math.sin(t*9+i))*12*c:0),k,x<0?1:-1,t+i*.4,{i,awe:look,sad:!c,up:c>0});for(const x of[-262,262])plate(x,FL[0]-12);
   mole(8,FL[0]-6,.82,-1,t,{i:6,awe:look,up:look,sad:!look})}
 }
 // ground crust
 const gr=C('#63bf5f','#c9a84a','#7f8ccc','#7fd06f');g.strokeStyle=gr;g.lineWidth=26;g.beginPath();for(let x=-1700;x<=1700;x+=30){if(Math.abs(x)<(hole?60:40)){if(x<0)g.stroke(),g.beginPath();continue}g.lineTo(x,bump(x)+6)}g.stroke();
 g.lineWidth=7;g.lineCap='round';for(let i=0;i<90;i++){const x=-1290+i*29;if(Math.abs(x)<70)continue;g.beginPath();g.moveTo(x,bump(x));g.lineTo(x+(i%3-1)*6+Math.sin(t*3+i)*3,bump(x)-14-rnd(i)*14);g.stroke()}
 if(sn>0){g.strokeStyle='#f3f6ff';g.lineWidth=46*sn;g.beginPath();for(let x=-1700;x<=1700;x+=30){if(Math.abs(x)<62){if(x<0)g.stroke(),g.beginPath();continue}g.lineTo(x,bump(x)+8-16*sn-Math.sin(x/70)*6*sn)}g.stroke()}
 // dirt around the hole
 const dc=mc('#8d4f3c','#e6eaff',sn*.7);if(!end||t<PUSH)for(const x of[-74,-52,54,76])el(x,2,27,15,dc);
 // other people's carrots
 const own=[215,345,-285,-415],pk=i=>ez(seg(t,S3+.15+i*.07,S3+.3+i*.07));
 if(!end&&A<1.35)for(const[i,x]of[...own,500,640,780,-545,-680,-820].entries()){if(i<4&&t>S3+.15+i*.07)continue;at_(x,bump(x),()=>{g.save();g.translate(0,4);root(40,120);g.restore();tops(.95,t+i)})}
 // wheelbarrow
 if(!end){const k=ez(seg(t,SNAP+.35,SNAP+.65));at_(-520-k*40,-k*58,()=>{g.strokeStyle='#8a5236';g.lineWidth=11;g.lineCap='round';g.beginPath();g.moveTo(66,-56);g.lineTo(122,-76);g.moveTo(40,-30);g.lineTo(54,0);g.stroke();g.fillStyle=mc('#4a9fb0','#4a4fa0',n*.5);g.beginPath();g.moveTo(-72,-88);g.lineTo(78,-88);g.lineTo(48,-30);g.lineTo(-40,-30);g.fill();el(-52,-22,24,24,'#5b2c3c');el(-52,-22,11,11,'#ffdf9a');if(sn)el(2,-88,72,14*sn,'#f3f6ff')},1.1,-k*1.1)}
 // neighbours
 if(t>S3-.3&&t<S4+.9){own.forEach((x,i)=>{const L=x<0,gone=seg(t,S4,S4+.9),X=x+(L?-1:1)*(36+gone*560),d=gone>0?(L?-1:1):(L?1:-1),b=t>EAT-.2?0:Math.abs(Math.sin(t*12+i))*20,ch=t>EAT?Math.sin(t*26+i)*.05:0;pip(X,-b,1.3,d,t+i,{col:VC[i],up:pk(i)>.3&&gone==0,walk:gone>0,lean:ch});
   if(pk(i)>.02&&gone==0){const bite=seg(t,EAT,S4)*.62,hx=X+d*1.3*56,hy=-b-1.3*92;at_(mix(x,hx,pk(i)),mix(0,hy-10,pk(i)),()=>{g.save();g.beginPath();g.rect(-80,-120,160,120+150*(1-bite));g.clip();root(42,140);g.restore();tops(.8,t)},.9,d*.25);if(t>EAT)for(let j=0;j<4;j++){const p=(t*2.4+j/4)%1;el(X+d*(40+p*40*rnd(j)),-92+p*p*110-p*20,5,5,'#ff9a35')}}
   const k=(t*1.6+i*.3)%1;if(t<EAT+.3&&gone==0)at_(X+(L?-30:30)*k,-215-k*80,()=>{g.globalAlpha=Math.sin(k*PI);g.font='700 54px F';g.textAlign='center';g.lineJoin='round';g.lineWidth=11;g.strokeStyle='#4a1f45';g.strokeText('HA',0,0);g.fillStyle='#fff6e0';g.fillText('HA',0,0);g.globalAlpha=1},1,(i%2?1:-1)*.16)})}
 // the carrot and Pip
 const H=hand(P),O={up:P.up,sad:P.sad,walk:P.walk,lean:P.l,wind:P.wind||1.6};
 if(t<SNAP){const pit=t<S1+.3?ez(seg(t,YANK+.08,YANK+.3))*(1-ez(seg(t,S1-.1,S1+.3))):0;if(pit>0){g.fillStyle='#4a2433';g.beginPath();g.moveTo(-118,-3);g.lineTo(122,-3);g.bezierCurveTo(112,290*pit,-96,290*pit,-118,-3);g.fill()}
  g.fillStyle='#4a2433';g.beginPath();g.moveTo(-50,-3);g.lineTo(50,-3);g.quadraticCurveTo(44,180,0,cyr+286);g.quadraticCurveTo(-44,180,-50,-3);g.fill();
  const down=t>YANK&&t<S1,cxr=down&&t<S1-.1?-6:0;at_(cxr,cyr,()=>root(78,262));g.strokeStyle='#ffe3ae';g.lineWidth=10;g.beginPath();g.ellipse(cxr,cyr+214,20,9,0,0,7);g.stroke();
  if(H[1]<cyr-10)leaves(cxr,cyr,H[0],H[1],t);else{at_(cxr,cyr,()=>tops(1.1,t))}
  if(t>.05&&t<YANK||t>S1)for(let i=0;i<10;i++){const p=(t*2.2+rnd(i))%1;el((rnd(i+3)-.5)*210*p,-20-170*p+210*p*p,5+rnd(i)*7,5+rnd(i)*6,['#8d4f3c','#b5734a','#6f3c3c'][i%3])}
  pip(P.x,P.y,PS,1,down?t*1.7+.4:t+.5,O);if(t>S1&&u<0)for(let i=0;i<4;i++){const p=(t*2.5+i/4)%1;el(P.x-20-p*50,-8-p*26,8+p*14,8+p*14,`rgba(255,236,205,${.8*(1-p)})`)}}
 else if(!end){ // leaves only
  if(t<S7){const lv=()=>{at_(H[0],H[1]+8,()=>tops(1.35,t),1,t<SNAP+.55?P.l:.12)};if(t<SNAP+.55||P.up){pip(P.x,P.y,PS,1,t,O);lv()}else{pip(P.x,P.y,PS,1,t,O);at_(P.x+70,-4,()=>tops(1.35,t),1,1.3)}}
  else{pip(P.x,P.y,PS,1,t,O);const hl=[P.x-87,P.y-144];if(t<BREAK)at_(t<S8?H[0]:H[0]-4,H[1]-22,()=>bread(34,0),1,Math.sin(t*3)*.05);else{at_(hl[0],hl[1]-20,()=>bread(34,-1),1,-.15);if(t<DROP)at_(H[0]+12,H[1]-20,()=>bread(34,1),1,.15);if(t<BREAK+.4)for(let i=0;i<8;i++){const p=(t-BREAK)/.4;el(mix(hl[0],H[0],.5+(rnd(i)-.5)*.9),H[1]-60+rnd(i+6)*50+p*p*130-p*rnd(i+3)*60,5,5,'#ffe3ae')}
    if(t>=DROP){const k=seg(t,DROP,LAND),w=seg(t,LAND,LAND+.3),yy=mix(H[1]-20,FL[0]-128,k*k);g.save();g.translate(mix(H[0]+12,0,ez(k*3)),yy-(k>=1?Math.abs(Math.sin(t*9+6))*0:0));g.rotate(k<1?k*7:0);bread(34,1);g.restore();if(w>0&&w<1){g.strokeStyle='#ffe9a0';g.lineWidth=8*(1-w);for(let i=0;i<9;i++){const a=i*.698;g.beginPath();g.moveTo(10+Math.cos(a)*(50+w*50),FL[0]-128+Math.sin(a)*(50+w*50));g.lineTo(10+Math.cos(a)*(70+w*90),FL[0]-128+Math.sin(a)*(70+w*90));g.stroke()}}}}
   if(t<DROP){const p=(t*.7)%1;g.globalAlpha=.6*Math.sin(p*PI);el(P.x+70+p*60,-98-p*34,10+p*20,8+p*15,'#eef2ff');g.globalAlpha=1}}
  if(t<SNAP+.35){const k=(t-SNAP)/.35;g.strokeStyle='#fff8dc';g.lineWidth=15*(1-k);for(let i=0;i<10;i++){const a=i*.628;g.beginPath();g.moveTo(Math.cos(a)*(40+k*120),-20+Math.sin(a)*(40+k*120));g.lineTo(Math.cos(a)*(80+k*200),-20+Math.sin(a)*(80+k*200));g.stroke()}}}
 else{ // spring
  const up=t>=PUSH,tp=up?topY(t):22-6*Math.sin((t-S9)*9)*seg(t,at(9,.3),at(9,.45)),W=up?mix(90,300,ez(seg(t,PUSH,PUSH+.3))):78,Ln=up?mix(262,800,ez(seg(t,PUSH,PUSH+.35))):262;
  if(up){const k=seg(t,PUSH,PUSH+.12);g.globalAlpha=k;cave(-430,430,560,300);for(const x of[-250,250])glow(x,390,230,'255,205,120',.4);g.fillStyle='#4a2433';g.beginPath();g.moveTo(-170*k,-3);g.lineTo(170*k,-3);g.lineTo(95,320);g.lineTo(-95,320);g.fill();
   for(const[x,i,b]of[[-330,3,0],[-215,1,0],[-112,0,1],[112,4,1],[215,2,0],[330,5,0]])mole(x,556-Math.abs(Math.sin(t*8+i))*(b?4:20),1.15,x<0?1:-1,t+i*.3,{i,up:1,awe:1,lean:b?.22:0});g.globalAlpha=1}
  else{g.fillStyle='#4a2433';g.beginPath();g.moveTo(-50,-3);g.lineTo(50,-3);g.quadraticCurveTo(44,180,0,310);g.quadraticCurveTo(-44,180,-50,-3);g.fill()}
  // the whole garden
  const LX=[-205,215,-330,345,-470,480,-600,610,-725,735];LX.forEach((x,i)=>{const t0=PUSH+.18+i*.085,k=seg(t,t0,t0+.3),kk=k<1?1-Math.pow(1-k,3):1+Math.sin((t-t0-.3)*14)*.12*Math.exp(-(t-t0-.3)*4),hh=(150+rnd(i+2)*110)*kk,w=74+rnd(i)*34;at_(x,20-hh,()=>{tops(up?mix(.6,1.5,k):.6,t+i);root(w,330)},1,(rnd(i+7)-.5)*.14);dust(x,0,t0,t,5,.7);clods(x,0,t0,t,7,.6)});
  LX.forEach((x,i)=>{const t0=PUSH+.75+i*.1,X=x+(x<0?64:-62),k=seg(t,t0,t0+.25);if(up&&k>0&&i>1){g.save();g.beginPath();g.rect(X-90,-300,180,302);g.clip();mole(X,78-118*(1-Math.pow(1-k,2))+Math.sin(t*6+i)*5+20,1,x<0?1:-1,t+i,{i,awe:1,up:i%2});g.restore();el(X,4,56,14,'#8d4f3c')}});
  at_(0,tp,()=>{if(up){g.save();g.scale(1,1);tops(2.5,t);g.restore()}root(W,Ln)});
  if(up)for(const x of[-150,-120,125,155])el(x,4,46,22,'#8d4f3c');
  if(!up){if(t>at(9,.18))leaves(0,tp,H[0],H[1],t);else at_(0,tp,()=>tops(1.5*ez(seg(t,S9-.1,S9+.3))+.01,t));}
  const mm=seg(t,PUSH+1.25,PUSH+1.55);if(up&&mm>0)mole(84,topY(t)+96-118*(1-Math.pow(1-mm,2))-(mm>=1?Math.abs(Math.sin((t-PUSH)*6.5+1))*26:0),1.02,-1,t,{i:6,awe:1,up:1});if(up)at_(0,tp,()=>root(W,Ln));
  pip(P.x,P.y,PS*(up?1.18:1),1,t,O);
  dust(0,0,PUSH,t,18,1.5);clods(0,0,PUSH,t,26,1.1);
  if(up)for(let i=0;i<26;i++){const p=((t-PUSH)*.35+rnd(i))%1,x=(i%2?1:-1)*(240+rnd(i+20)*520)+Math.sin(t*2+i)*40;g.globalAlpha=seg(t,PUSH+.3,PUSH+1)*Math.sin(p*PI);at_(x,-950+p*930,()=>el(0,0,11,7,i%2?'#ffb0c4':'#fff'),1,t*2+i)}g.globalAlpha=1}
 dust(30,0,YANK+.2,t,14,1);clods(20,0,YANK+.2,t,16,.8);clods(20,0,YANK2+.05,t,14,.8);dust(20,0,YANK2+.05,t,10,.9);dust(-112,0,S1+.08,t,7,.7);dust(-345,0,SNAP+.5,t,14,1.1);clods(0,0,SNAP,t,16,.9);
 g.setTransform(1,0,0,1,0,0);
 if(sn>0||(t>SNOW&&!end)){const a=seg(t,SNOW-.1,SNOW+.5)*(t>DROP+.1?1-seg(t,DROP+.1,DROP+.5):1);for(let i=0;i<110;i++){const sp=150+rnd(i)*190,y=(rnd(i+9)*2000+t*sp)%2000-40,x=(rnd(i+5)*1180+Math.sin(t*1.3+i)*50+t*30)%1180-50;if(y>900-cy*z-6)continue;g.globalAlpha=a*(.55+.45*rnd(i+2));el(x,y,4+rnd(i+1)*8,4+rnd(i+1)*8,'#fff')}g.globalAlpha=1}
 // the counter: a seed packet on a string
 const pa=ez(seg(t,S1-.05,S1+.35))*(1-ez(seg(t,S7-.1,S7+.3)))+(t>PUSH+.5?ez(seg(t,PUSH+.5,PUSH+.85)):0);if(pa>0){const N=end?1:num(t),red=t>SNAP&&!end;g.save();g.translate(245,mix(-480,0,pa));g.rotate(Math.sin(t*2.3)*.03+(t>SNAP&&t<SNAP+.5?Math.sin(t*70)*.05:0));g.strokeStyle='#8a5236';g.lineWidth=7;g.beginPath();g.moveTo(0,-60);g.lineTo(0,176);g.stroke();
  g.fillStyle='#4a1f35';g.beginPath();g.moveTo(-138,178);for(let i=0;i<=12;i++)g.lineTo(-138+i*23,i%2?166:180);g.lineTo(138,432);g.lineTo(-138,432);g.fill();g.fillStyle='#fff3d6';rr(-127,190,254,232,8);g.fill();g.fillStyle='#57b57a';g.fillRect(-127,190,254,58);g.fillStyle='#fff8ea';g.textAlign='center';g.font='700 40px F';g.fillText(end?'PUSHES':'PULLS',0,233);
  g.save();g.translate(0,290);g.rotate(.9);g.scale(.42,.42);const a0=A;A=0;g.translate(0,-50);tops(1,0);root(60,150);A=a0;g.restore();g.fillStyle=red?'#d8342f':'#4a1f35';g.font='700 88px F';g.fillText(N,0,408);g.restore()}
 captions(t)
}
