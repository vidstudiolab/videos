// Two sets, both with the floor at y=0. MUSEUM: the painting is centred on x=0, the window on x=760. STREET: cafe x=0, mayor x=800, lamppost x=1650, pigeons x=2500.
const s=T.lines.map(l=>l.start),e=T.lines.map(l=>l.end),at=(i,k)=>mix(s[i],e[i],k),PI=Math.PI,END=T.total,PS=1.4;
// key moments, all tied to the voice (same list in audio.py)
const OUT=.1,LANDP=.95,S1=s[1]-.2,RUN=at(1,.55),S2=s[2]-.2,CATCH1=at(2,.42),MAY=at(2,.52),CATCH2=at(2,.97),S3=s[3]-.22,S4=s[4]-.2,FULL5=at(4,.34),PIG=at(4,.47),PIGUP=at(4,.72),S5=s[5]-.25,LAST=at(5,.72),OUT2=at(6,.18),S7=s[7]-.45,S8=s[8]-.2,DIP=at(8,.42),PAINT=e[8]-.05,S9=s[9]-.4,SLEEP=at(9,.25),S10=s[10]-.45,HOME=at(10,.2),S11=s[11]-.3;
const street=t=>t>=S2&&t<S4||t>=PIG&&t<S5;
// moods: 0 day, 1 dusk, 2 night, 3 morning
const act=t=>t<S4?0:t<OUT2?.8:t<S7?mix(.8,1.3,seg(t,OUT2,S7)):t<S10?mix(1.3,2,ez(seg(t,S7,S7+.9))):mix(2,3,ez(seg(t,S10-.1,S10+.9)));
let A=0,NOW=0;const C=(...q)=>{const i=Math.min(2,Math.floor(A));return mc(q[i],q[i+1],A-i)};
const night=()=>cl(1-Math.abs(A-2)*1.15);
const el=(x,y,a,b,f,r=0)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,Math.max(0,a),Math.max(0,b),r,0,7);g.fill()};
function glow(x,y,r,c,a){const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${c},${a})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}
const put=(x,y,f,k=1,r=0)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(k,k);f();g.restore()};
const box=(x,y,w,h,r,f)=>{g.fillStyle=f;rr(x,y,w,h,r);g.fill()};
const line=(c,w,...p)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.stroke()};
// ---- cameras: [start, duration of the move (0 = cut), x, y, zoom]
const camK=[[.0,.95,10,-330,1.12],[1.1,1.2,205,-360,.87],[S1-.1,.45,120,-250,1.3],[RUN,.6,420,-300,1.15],
 [S2,0,40,-120,1.75],[S2+.05,MAY-S2-.1,10,-130,1.95],[MAY-.05,.38,770,-215,1.6],[S3-.12,.42,1625,-310,1.22],[S3+.5,S4-S3-.5,1625,-300,1.3],
 [S4,0,60,-340,1.1],[S4+.02,PIG-S4,0,-390,1.32],[PIG,0,2490,-165,1.45],[PIG+.1,S5-PIG,2500,-185,1.72],
 [S5,0,-20,-330,1.35],[S5+.05,.9,-5,-395,1.75],[OUT2,.45,40,-320,1.0],[OUT2+.5,.9,0,-330,1.06],[S7,1.1,0,-335,1.3],
 [S8-.05,.5,-560,-320,1.45],[DIP+.45,.6,-15,-330,1.42],[S9,.8,500,-270,1.1],[S9+.9,1.4,500,-250,1.2],[S10,1.0,560,-340,.98],[HOME+.55,1.3,60,-350,1.1],[S11-.1,1.7,0,-352,1.34]];
function cam(t){let c=[-110,-250,1.75];for(const[a,d,x,y,z]of camK)if(t>=a){const k=d?ez(seg(t,a,a+d)):1;c=[mix(c[0],x,k),mix(c[1],y,k),Math.exp(mix(Math.log(c[2]),Math.log(z),k))]}return c}
// ---- birds
const BC=['#ff8f3f','#3fb8c9','#ff6f9f','#ffc93c','#7c6fe0','#5cc46a','#f4f0ff','#ef5350'];
function bird(x,y,k,d,t,o={}){const i=o.i||0,c=o.pig?'#8f96b8':BC[i%8],dk=mc(c,'#2a1038',.28),f=o.perch?0:Math.sin(t*26+i*1.7);g.save();g.translate(x,y);g.scale(k*d,k);g.rotate(o.r||0);
 if(o.perch){g.strokeStyle='#e58a2a';g.lineWidth=4;g.beginPath();g.moveTo(-5,20);g.lineTo(-5,30);g.moveTo(6,20);g.lineTo(6,30);g.stroke()}
 g.fillStyle=dk;g.beginPath();g.moveTo(-20,-2);g.lineTo(-54,-12);g.lineTo(-50,8);g.lineTo(-18,12);g.fill();
 el(0,0,28,23,c);el(16,-16,17,16,c);el(6,8,17,12,mc(c,'#fff8ea',.5));
 if(o.pig){el(12,-4,12,7,'#58b39a')}
 g.fillStyle='#ffb02e';g.beginPath();g.moveTo(31,-19);g.lineTo(47,-13);g.lineTo(30,-9);g.fill();
 if(o.tired){g.strokeStyle='#2a1038';g.lineWidth=3.4;g.beginPath();g.moveTo(15,-19);g.lineTo(25,-17);g.stroke()}else{const b=(t+i*.37)%3.1<.1?.15:1;el(20,-19,4.4,5.4*b,'#2a1038');el(21.5,-21,1.5,1.5,'#fff')}
 g.fillStyle=dk;if(o.perch){g.beginPath();g.ellipse(-7,2,18,11,.35,0,7);g.fill()}else{g.beginPath();g.moveTo(8,-6);g.quadraticCurveTo(-12,-52*f-8,-36,-46*f);g.quadraticCurveTo(-30,-4,-10,8);g.fill()}
 if(o.tired){const p=(t*1.5+i*.3)%1;g.globalAlpha=1-p;el(-2-p*14,-34-p*6,5,7,'#dff6ff');g.globalAlpha=1}
 g.restore()}
// a flock: N birds on a curve P0 P1 P2 P3, [x,y,scale] each
const B3=(a,b,c,d,k)=>{const q=1-k;return a*q*q*q+3*b*q*q*k+3*c*q*k*k+d*k*k*k};
function flock(t,t0,dur,N,life,path,seed=0){for(let i=0;i<N;i++){const a=t0+dur*(i+rnd(i+seed)*2)/N,k=(t-a)/(life*(.8+.4*rnd(i+seed+9)));if(k<=0||k>=1)continue;const P=path(i+seed),p=[0,1,2].map(j=>B3(P[0][j],P[1][j],P[2][j],P[3][j],k)),q=B3(P[0][0],P[1][0],P[2][0],P[3][0],k+.02);bird(p[0],p[1]+Math.sin(t*8+i)*7,p[2],q>=p[0]?1:-1,t,{i:i+seed,r:-.12})}}
const WX=760,WY=-440;
const outPath=i=>[[(rnd(i)-.5)*440,-470+(rnd(i+1)-.5)*420,.45],[60+rnd(i+2)*330,-980+rnd(i+3)*1040,2.3],[420+rnd(i+4)*200,-820+rnd(i+5)*700,1.7],[WX+(rnd(i+6)-.5)*120,WY+(rnd(i+7)-.5)*200,.26]];
// ---- the painting: 600 x 560, from y=-750 to y=-190
const PX=300,PT=-750,PB=-190;
// the tree Pip paints. Segments in order of growth, and places to land
const SG=[],SP=[];(function grow(x,y,a,l,w,d,o){const X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l;SG.push([x,y,X,Y,w,d,o]);if(d>1)for(const q of d>4?[1]:[.5,1])SP.push([mix(x,X,q),mix(y,Y,q)]);if(d>=6)return;const n=d<1?3:d<4?2+(rnd(SG.length)>.55?1:0):2;for(let i=0;i<n;i++){const u=n==1?0:(i/(n-1)-.5)*2;grow(X,Y,a+u*(d<1?.95:.55)+(rnd(SG.length+i)-.5)*.28-Math.cos(a)*.05,l*(d<1?.74:.8)*(.88+rnd(SG.length+7)*.2),w*.66,d+1,o+1)}})(0,PB+20,-PI/2,150,40,0,0);
const PER=[];for(const p of SP.map((p,i)=>[p[0],p[1],rnd(i+77)]).sort((a,b)=>a[2]-b[2])){if(Math.abs(p[0])>PX-28||p[1]<PT+34||p[1]>PB-120)continue;if(PER.every(q=>Math.hypot(q[0]-p[0],q[1]-p[1])>25))PER.push(p)}PER.forEach((p,i)=>p[3]=rnd(i+300));
const nPer=PER.length,arr=i=>HOME+.55+PER[i][3]*2.15;
const tree=t=>t<PAINT?0:Math.pow(seg(t,PAINT,S9+.05),1.15);
const filled=t=>t<OUT?1:t<S4?0:t<OUT2?mix(.14,1,seg(t,S4,S5)):0;
function tired(t){const n=Math.round(38*filled(t));for(let i=0;i<n;i++){const w=.9+rnd(i)*.7,a=t*w*(i%2?1:-1)*1.5+rnd(i+3)*7,x=(rnd(i+5)-.5)*350+Math.cos(a)*75,y=(PT+PB)/2+(rnd(i+8)-.5)*380+Math.sin(a*1.3)*35+(t>S4?Math.sin(t*3+i)*12:0);bird(x,y,.62,-Math.sin(a)*(i%2?1:-1)>0?1:-1,t*.75,{i,tired:t>S4&&i%2==0})}}
function branches(k){const M=7;for(const[x,y,X,Y,w,d,o]of SG){const q=cl(k*M-o);if(q<=0)continue;line(d%2?'#8a5330':'#7b4727',Math.max(3.5,w),x,y,mix(x,X,q),mix(y,Y,q));if(d<3)line('rgba(214,150,96,.6)',Math.max(2,w*.16),x-w*.2,y,mix(x,X,q)-w*.2,mix(y,Y,q))}}
function frame(x,y,w,h,f=30){g.fillStyle='rgba(30,8,40,.22)';rr(x-w/2-f+10,y-h/2-f+20,w+2*f,h+2*f,12);g.fill();const n=night();box(x-w/2-f,y-h/2-f,w+2*f,h+2*f,12,mc('#d99a2b','#6a4a72',n*.6));box(x-w/2-f+8,y-h/2-f+8,w+2*f-16,h+2*f-16,8,mc('#f5c34f','#8a6590',n*.6));box(x-w/2-8,y-h/2-8,w+16,h+16,4,mc('#b87718','#4d3560',n*.6));
 for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]])el(x+a*(w/2+f/2),y+b*(h/2+f/2),f*.62,f*.62,mc('#ffdb7a','#9a76a0',n*.6))}
function painting(t){const sh=(t>OUT&&t<OUT+.8?Math.sin(t*50)*.012*(1-seg(t,OUT,OUT+.8)):0)+(t>OUT2&&t<OUT2+.9?Math.sin(t*50)*.016*(1-seg(t,OUT2,OUT2+.9)):0);
 g.save();g.translate(0,-780);g.rotate(sh);g.translate(0,780);frame(0,(PT+PB)/2,PX*2,PB-PT,34);g.beginPath();g.rect(-PX,PT,PX*2,PB-PT);g.clip();
 const G=g.createLinearGradient(0,PT,0,PB),n=night()*.42;G.addColorStop(0,mc('#3f9fd8','#232a6a',n));G.addColorStop(.6,mc('#a5dcec','#4a4f94',n));G.addColorStop(1,mc('#ffe9c0','#8a78a8',n));g.fillStyle=G;g.fillRect(-PX,PT,PX*2,PB-PT);
 for(let i=0;i<70;i++){g.globalAlpha=.16;const y=PT+rnd(i)*560,x=(rnd(i+20)-.5)*560;line(i%2?'#ffffff':'#2f86c0',9+rnd(i+4)*9,x-50-rnd(i+2)*60,y,x,y-7,x+50+rnd(i+3)*60,y)}g.globalAlpha=1;
 for(const[x,y,k]of[[-170,-650,.62],[150,-560,.8],[-120,-330,.72],[210,-280,.5]])for(const w of[[-70,0,44],[-20,-26,58],[40,-12,50],[84,6,32]]){el(x+w[0]*k,y+w[1]*k,w[2]*k,w[2]*k,mc('#fffaf0','#8f8cc4',n));}
 branches(tree(t));g.restore();
 g.save();g.beginPath();g.rect(-PX,PT,PX*2,PB-PT);g.clip();tired(t);
 if(t>HOME)for(let i=0;i<nPer;i++){const a=arr(i);if(t>=a){const p=PER[i],j=t-a,w=j<.35?Math.sin(j/.35*PI)*-14:0;bird(p[0],p[1]-17+w,.6*(j<.15?.8+j*1.3:1),i%2?1:-1,t,{i,perch:1,r:Math.sin(t*3+i)*.05})}}
 g.restore();
 if(t>PAINT&&t<S9){const k=seg(t,PAINT,PAINT+.8);el(-8,mix(PB+10,PB-120,k),24,20,'#8a5330')}
}
// ---- people and props
const HOLD=(P,a=62,b=-96)=>{const c=Math.cos(P.l||0),q=Math.sin(P.l||0),d=P.d||1;return[P.x+PS*d*(a*c-b*q),P.y+PS*(a*q+b*c)]};
function net(x,y,r,k=1,o={}){put(x,y,()=>{line('#a8693a',9,0,58,0,-96);line('#d99a5c',3,-2,54,-2,-90);const sw=Math.sin(NOW*7)*6;g.fillStyle='rgba(255,255,255,.45)';g.beginPath();g.moveTo(-42,-128);g.bezierCurveTo(-40,-60,20+sw,-30,58+sw,-52);g.bezierCurveTo(60,-90,50,-110,42,-128);g.fill();g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=2.5;for(let i=-2;i<3;i++){g.beginPath();g.moveTo(i*16,-118);g.quadraticCurveTo(i*12+14,-80,46+sw+i*4,-54);g.stroke()}if(o.b!=null){bird(18,-82,.62,1,NOW,{i:o.b})}g.strokeStyle='#e9574f';g.lineWidth=9;g.beginPath();g.ellipse(0,-128,44,15,0,0,7);g.stroke()},k,r)}
function ladder(x,y,r){put(x,y,()=>{line('#9a5f35',12,-54,0,-18,-150);line('#9a5f35',12,54,0,18,-150);for(let i=1;i<4;i++)line('#c98a52',10,-54+i*10,-i*40,54-i*10,-i*40);box(-40,-162,80,16,6,'#e0a465')},1,r)}
const sleepP=(t)=>{g.save();g.translate(556,-92);g.scale(1,1+Math.sin(t*2.4)*.022);pip(0,0,PS,1,.05,{lean:-1.28,wind:.1});g.restore()};
function museum(t){const n=night(),w1=C('#3fa99f','#b5566a','#2b2a66','#f2a08a'),w2=C('#57bdb0','#c9697a','#343378','#ffb8a0');
 g.fillStyle=w1;g.fillRect(-1700,-1700,3700,1710);g.fillStyle=w2;for(let x=-1700;x<2000;x+=150)g.fillRect(x,-1700,75,1710);
 box(-1700,-1010,3700,26,0,C('#fff0d0','#ffd3a8','#5a569e','#fff3dc'));box(-1700,-1046,3700,12,0,C('#fff0d0','#ffd3a8','#5a569e','#fff3dc'));
 g.fillStyle=C('#2c7f7c','#8a3c56','#201e50','#d67c72');g.fillRect(-1700,-130,3700,140);g.fillStyle=C('#fff0d0','#ffd3a8','#5a569e','#fff3dc');g.fillRect(-1700,-140,3700,14);for(let x=-1660;x<2000;x+=170){g.strokeStyle=C('#49a39c','#a9546b','#34327a','#eb9c8c');g.lineWidth=6;rr(x,-112,130,84,8);g.stroke()}
 // the window and the town behind it
 const open=1;box(WX-170,-740,340,560,16,C('#fff0d0','#ffd3a8','#5a569e','#fff3dc'));g.save();rr(WX-145,-715,290,510,10);g.clip();const G=g.createLinearGradient(0,-715,0,-205);G.addColorStop(0,C('#6fc7ee','#f0806a','#141848','#ffc0b0'));G.addColorStop(1,C('#e9f9f0','#ffd98a','#4a4f9c','#fff0c0'));g.fillStyle=G;g.fillRect(WX-150,-720,300,520);
 if(A>1.5){if(A<2.6){glow(WX+50,-610,150,'210,220,255',.6);el(WX+50,-610,34,34,'#fdf6e0');el(WX+64,-618,27,27,C('#000000','#000000','#1b1f55','#ffc0b0'))}for(let i=0;i<16;i++)el(WX-130+rnd(i)*260,-700+rnd(i+3)*240,2.5,2.5,`rgba(255,255,255,${n*.8})`);const k=ez(seg(A,2.2,3));if(k>0){glow(WX-20,-430,260,'255,244,190',.9*k);el(WX-20,mix(-260,-470,k),54,54,'#fffbe0')}}
 for(let i=0;i<6;i++){const x=WX-150+i*54,h=80+rnd(i+2)*100;g.fillStyle=C('#8fc3c9','#b86a80','#2c2e70','#e9a99a');g.fillRect(x,-205-h,50,h);g.beginPath();g.moveTo(x-4,-205-h);g.lineTo(x+25,-240-h);g.lineTo(x+54,-205-h);g.fill();if(n>.2)box(x+15,-185-h,14,18,2,`rgba(255,220,120,${n})`)}
 for(const[a,d,m]of[[OUT+.9,5,1],[OUT2+.8,1.6,1],[S10,2.2,-1]]){const k=(t-a)/d;if(k>0&&k<1)for(let i=0;i<26;i++){const q=(k*1.5-rnd(i)*.5);if(q<0||q>1)continue;const u=m>0?q:1-q,x=WX+(rnd(i+4)-.5)*200*(.4+u),y=-440-u*190+(rnd(i+7)-.5)*130,z=9*(1-u)+4,f=Math.sin(t*20+i)*.6;g.strokeStyle=BC[i%8];g.lineWidth=4;g.beginPath();g.moveTo(x-z,y-z*f);g.lineTo(x,y);g.lineTo(x+z,y-z*f);g.stroke()}}
 g.restore();
 for(const q of[-1,1]){g.fillStyle=C('#ffe2a8','#f0a878','#57509a','#ffe9c8');g.beginPath();const x=WX+q*150;g.moveTo(x,-715);g.lineTo(x+q*92,-750);g.lineTo(x+q*92,-170);g.lineTo(x,-205);g.fill();g.fillStyle=C('#8fd8ea','#f4b68a','#3a4290','#ffd8c0');g.beginPath();g.moveTo(x+q*14,-690);g.lineTo(x+q*78,-714);g.lineTo(x+q*78,-206);g.lineTo(x+q*14,-230);g.fill();line(C('#ffe2a8','#f0a878','#57509a','#ffe9c8'),9,x+q*10,-460,x+q*84,-460)}
 // light from the window
 g.globalAlpha=A>2?.16+.2*(A-2):.22*(1-n*.3);g.fillStyle=A>1.5&&A<2.5?'#aebcff':'#fff2c0';g.beginPath();g.moveTo(WX-145,-715);g.lineTo(WX-145,-205);g.lineTo(WX-640,150);g.lineTo(WX-980,150);g.fill();g.globalAlpha=1;
 // other paintings: the brown cow (Pip will borrow its paint), a mayor, a fish
 frame(-640,-430,300,250);g.save();g.beginPath();g.rect(-790,-555,300,250);g.clip();g.fillStyle=mc('#ffe6a0','#6a64a8',n*.45);g.fillRect(-790,-555,300,250);el(-640,-300,230,70,mc('#8fce7a','#47508c',n*.45));
 put(-655,-345,()=>{const b=mc('#8a5330','#4a3050',n*.3);for(const x of[-62,-40,34,56])box(x,-34,16,50,5,b);box(-80,-96,158,76,34,b);el(-20,-24,18,10,'#ffb3b8');box(56,-136,66,62,22,b);el(104,-88,30,20,'#ffd0c4');el(112,-90,4,5,'#7a3a44');el(97,-90,4,5,'#7a3a44');el(82,-116,5,6,'#2a1038');el(104,-116,5,6,'#2a1038');for(const q of[60,112])line('#fff3dc',8,q,-136,q+(q>80?8:-8),-154);line(b,7,-80,-80,-102,-50);if(t>DIP+.1){const k=seg(t,DIP+.1,DIP+.35);el(-26,-62,36*k,22*k,'#f6ead2',.2);el(-10,-54,20*k,16*k,'#f6ead2')}});g.restore();
 frame(-1060,-440,210,270);g.fillStyle='#6a4a8a';g.fillRect(-1165,-575,210,270);g.save();g.beginPath();g.rect(-1165,-575,210,270);g.clip();pip(-1060,-290,1.7,1,.5,{col:'#6bb6e8'});g.restore();
 frame(1180,-440,240,190);g.fillStyle='#ffd9a0';g.fillRect(1060,-535,240,190);
 // lamps above the paintings
 for(const x of[0,-640]){const y=x?-640:-850;line('#8a5a2a',8,x,y,x,y+26);g.fillStyle='#f5c34f';rr(x-60,y+18,120,18,9);g.fill();glow(x,y+60,x?170:330,'255,232,170',.2+.2*n)}
 painting(t);
 // floor
 g.fillStyle=C('#e9c89a','#c98a72','#3a3578','#f4cfa8');g.fillRect(-1700,0,3700,1500);g.save();g.beginPath();g.rect(-1700,0,3700,1500);g.clip();g.fillStyle=C('#d9ae7c','#b5745f','#302b68','#e6b68c');for(let r=0;r<7;r++){const y0=r*r*13+r*26,y1=(r+1)*(r+1)*13+(r+1)*26,k0=1+y0/420,k1=1+y1/420;for(let i=-16;i<16;i++)if((i+r)%2==0){g.beginPath();g.moveTo(i*120*k0,y0);g.lineTo((i+1)*120*k0,y0);g.lineTo((i+1)*120*k1,y1);g.lineTo(i*120*k1,y1);g.fill()}}g.restore();g.fillStyle='rgba(40,10,50,.14)';g.fillRect(-1700,0,3700,12);
 // rug
 el(0,210,720,120,C('#b8405a','#8f2f50','#3b2a70','#d8596a'));el(0,206,690,106,C('#e0605f','#b5455a','#4f3a88','#f58078'));el(0,206,610,86,C('#f6b25a','#d98a50','#6a55a0','#ffc97a'));el(0,206,585,78,C('#e0605f','#b5455a','#4f3a88','#f58078'));
 // bench
 for(const x of[330,610])box(x,-60,20,66,5,C('#8a5236','#7a4238','#2b2555','#9a6246'));box(300,-88,360,32,12,C('#e9574f','#c9405a','#5a3f8a','#ff8070'));box(300,-88,360,10,5,'rgba(255,255,255,.25)');
 // rope barrier, left
 for(const x of[-430,-850]){box(x-7,-120,14,120,5,'#d99a2b');el(x,-124,14,14,'#ffdb7a');el(x,0,26,8,'#b87718')}g.strokeStyle='#c93a55';g.lineWidth=12;g.beginPath();g.moveTo(-430,-112);g.quadraticCurveTo(-640,-20,-850,-112);g.stroke();
 mPip(t);
}
function duster(x,y,r){put(x,y,()=>{line('#a8693a',9,0,50,0,-12);for(let i=0;i<13;i++){const a=-PI/2+(i-6)*.3;el(Math.cos(a)*24,-26+Math.sin(a)*(34+6*(i%2)),8,24,i%2?'#6a4f9e':'#8f74c8',a+PI/2)}el(0,-30,11,24,'#b9a2e6');el(0,-10,11,8,'#e9574f')},1.1,r)}
function mPip(t){let P;
 if(t<S2){ // the opening: he dusts, the birds burst out, he flies off his ladder
  const k=seg(t,OUT+.02,LANDP),fall=ez(seg(t,OUT+.05,OUT+.7));ladder(mix(-70,-60,fall),0,-fall*1.35*(1));
  if(t<LANDP){const q=1-Math.pow(1-k,1.6);P={x:mix(-70,-250,q),y:mix(-155,-26,k*k)-Math.sin(k*PI)*120,l:-k*(2*PI-1.5)-.06,d:1};duster(mix(-5,-330,k),mix(-330,-20,k*k)-Math.sin(k*PI)*260,-k*9);pip(P.x,P.y,PS,1,t+.5,{up:1,sad:1,lean:P.l,wind:3})}
  else if(t<S1){const u=ez(seg(t,1.35,1.75));duster(-345,-14,1.5);P={x:-250+40*u,y:-26*(1-u)-Math.sin(u*PI)*40,l:mix(-4.78+2*PI-.1,-.05,u)};pip(P.x,P.y,PS,1,t+1,{up:1,sad:1,lean:u<1?P.l-(u<1?0:0):Math.sin(t*3)*.03,wind:1.5})}
  else{duster(-345,-14,1.5);const r=t>RUN?(t-RUN)*780:0,h=Math.sin(seg(t,S1,S1+.35)*PI)*46;P={x:mix(-210,0,ez(seg(t,S1,S1+.35)))+r,y:-h,l:r?.16:0,d:1};const H=HOLD(P);net(H[0],H[1],r?.5+Math.sin(t*16)*.14:mix(-1.6,.12,ez(seg(t,S1,S1+.3))),1.25);pip(P.x,P.y,PS,1,t,{up:1,lean:P.l,walk:r>0,wind:2})}
  flock(t,OUT,1.5,120,1.15,outPath);return}
 if(t<PIG){ // he shakes the birds out of his net, into the painting
  ladder(-10,0,0);const sh=Math.sin(t*15);P={x:-10,y:-155,l:sh*.07};const H=HOLD(P);net(H[0],H[1],.1+sh*.28,1.2,{b:(t*6|0)});
  for(let i=0;i<22;i++){const a=S4+i*.1,k=(t-a)/.6;if(k>0&&k<1){const X=(rnd(i+2)-.5)*400,Y=-470+(rnd(i+5)-.5)*340;bird(mix(70,X,k),mix(-430,Y,k)-Math.sin(k*PI)*70,mix(.9,.55,k),X>70?1:-1,t,{i})}}
  pip(P.x,P.y,PS,1,t,{up:1,lean:P.l});return}
 if(t<S7){ // number 700, then they all leave again
  const k=seg(t,OUT2+.04,OUT2+.75);if(t<OUT2){ladder(-10,0,0);P={x:-10,y:-155+(t>LAST?-Math.abs(Math.sin((t-LAST)*9))*12:0),l:.03};const H=HOLD(P),q=ez(seg(t,LAST-.25,LAST+.15));pip(P.x,P.y,PS,1,t,{up:1,lean:P.l});bird(mix(H[0]+4,70,q),mix(H[1]-34,-450,q),mix(.95,.62,q),1,t,{i:3,perch:q==0})}
  else{const f=ez(k);ladder(mix(-10,10,f),0,-f*1.35);if(k<1){const q=1-Math.pow(1-k,1.6);pip(mix(-10,-190,q),mix(-155,-26,k*k)-Math.sin(k*PI)*110,PS,1,t,{up:1,sad:1,lean:-k*(2*PI-1.5),wind:3})}else pip(-190,-26,PS,1,t+1,{up:t<OUT2+1.1,sad:1,lean:-4.78+2*PI-.1,wind:.6});flock(t,OUT2,1.1,130,1.05,outPath,200)}return}
 if(t<S8){const u=ez(seg(t,S7,S7+.5));ladder(10,0,-1.35);pip(mix(-190,-150,u),mix(-26,0,u)-Math.sin(u*PI)*22,PS,1,t,{sad:1,lean:mix(1.4,-.14,u),wind:.5});return}
 if(t<S9){ // he borrows brown from the cow, then paints
  const a=seg(t,S8,DIP-.12),b=ez(seg(t,DIP-.12,DIP+.12)),c=seg(t,DIP+.4,PAINT-.1),w=(a>0&&a<1)||(c>0&&c<1);
  if(t<S8+.45)ladder(10,0,-1.35);else ladder(-10,0,0);let x=mix(-150,-720,a),d=-1,y=0;if(a>=1)d=1,y=-Math.sin(b*PI)*40;if(c>0){x=mix(-720,-45,c);d=1;y=-155*ez(seg(c,.75,1))}
  const st=t>PAINT?Math.sin((t-PAINT)*9)*.12:0;P={x,y,d,l:a>=1&&c==0?.06+b*.05:st*.5};const H=HOLD(P),tip=t>DIP;
  pip(x,y,PS,d,t,{up:1,walk:w,lean:P.l});put(H[0],H[1],()=>{line('#e0a465',9,0,30,0,-44);box(-7,-58,14,18,3,'#c9ccd8');g.fillStyle=tip?'#8a5330':'#fff3dc';g.beginPath();g.moveTo(-10,-58);g.quadraticCurveTo(-13,-82,1,-96);g.quadraticCurveTo(13,-80,10,-58);g.fill();if(tip&&c==0)el(4,-50+((t*3)%1)*60,5,7,'#8a5330')},1.1,d*(.2+st));return}
 // asleep, then the birds come home above him
 const wake=t>HOME+.95;ladder(t<S9+1?-10:-360,0,0);
 if(!wake){if(t<SLEEP){const k=seg(t,S9,SLEEP);pip(mix(-45,540,k),mix(-155,-92,k)-Math.sin(k*PI)*110,PS,1,t,{walk:1,up:1,lean:-1.28*ez(seg(k,.75,1))})}else sleepP(t);
  if(t>SLEEP+.2&&t<HOME+.3)for(let i=0;i<3;i++){const p=(t*.55+i/3)%1;g.globalAlpha=Math.sin(p*PI);g.font=`700 ${34+p*34}px F`;g.textAlign='center';g.fillStyle='#fff3dc';g.fillText('z',420+p*60+Math.sin(p*6)*14,-230-p*170)}g.globalAlpha=1}
 const inP=i=>{const p=PER[i%nPer];return[[WX+(rnd(i)-.5)*150,WY+(rnd(i+1)-.5)*200,.22],[WX-190-rnd(i+2)*160,-330-rnd(i+3)*420,1.15],[210+rnd(i+4)*220,-720+rnd(i+5)*360,1.0],[p[0],p[1]-17,.6]]};
 if(t>S10)for(let i=0;i<nPer+70;i++){const a=i<nPer?arr(i):HOME+.3+rnd(i+50)*2.2,L=1.15,k=(t-a+L)/L;if(k<=0||k>=1)continue;const Q=inP(i),p=[0,1,2].map(j=>B3(Q[0][j],Q[1][j],Q[2][j],Q[3][j],k));bird(p[0],p[1]+Math.sin(t*8+i)*6,p[2],-1,t,{i})}
 if(wake){const k=seg(t,HOME+.95,HOME+1.9),j=k<1?Math.sin(k*PI)*30:Math.abs(Math.sin((t-HOME)*5.5))*16*(t<S11+.8?1:.25),x=mix(500,40,ez(k)),y=-(k<.35?88*(1-k/.35):0)-j;pip(x,y,PS,-1,t,{up:1,walk:k<1,wind:2});
  const L=S11+.35,q=ez(seg(t,L-.5,L));if(q>0)bird(mix(330,x-4,q),mix(-620,y-PS*122-16,q),.8,-1,t,{i:3,perch:q==1})}
}
// ---- the street
function villa(x,w,h,c,i){const n=night(),W=C(c,mc(c,'#d8607a',.35),mc(c,'#2c2a6e',.6),c);g.fillStyle=W;g.fillRect(x,-h,w,h+6);g.fillStyle=mc(W,'#ffffff',.25);g.fillRect(x-10,-h-16,w+20,20);for(let r=0;r<Math.floor((h-190)/150);r++)for(let q=0;q<2;q++){const X=x+w*(.28+q*.44),Y=-h+90+r*150;box(X-34,Y-44,68,88,[34,34,6,6],mc(W,'#2a1038',.18));box(X-26,Y-36,52,76,[26,26,4,4],C('#8fdcf0','#ffe08a','#ffe08a','#cfeefa'));line(mc(W,'#ffffff',.5),5,X,Y-34,X,Y+40);line(mc(W,'#ffffff',.5),5,X-26,Y+4,X+26,Y+4)}
 // awning
 const a=['#e9574f','#3fb8c9','#f0a030','#7c6fe0'][i%4];for(let q=0;q<8;q++){g.fillStyle=q%2?'#fff3dc':a;const X=x+14+q*(w-28)/8;g.beginPath();g.moveTo(X,-196);g.lineTo(X+(w-28)/8,-196);g.lineTo(X+(w-28)/8,-150);g.arc(X+(w-28)/16,-150,(w-28)/16,0,PI);g.fill()}box(x+w*.14,-120,w*.34,126,8,mc(W,'#2a1038',.3));box(x+w*.56,-130,w*.3,92,8,C('#bfeefa','#ffd98a','#ffd98a','#cfeefa'))}
const VC=['#8ad0b0','#f3b45c','#9d8be8','#6bb6e8'];
function streetSet(t,cx){const G=g.createLinearGradient(0,-1100,0,0);G.addColorStop(0,C('#3fb4e6','#8a4a90','#1a1d55','#9fd8f0'));G.addColorStop(1,C('#ffe9b8','#ffb070','#6a63ac','#fff0c8'));g.fillStyle=G;g.fillRect(cx-900,-1700,1800,1800);
 glow(cx+230,-640,320,'255,244,190',.8);el(cx+230,-640,66,66,C('#fff8d8','#ffe9a0','#fff','#fff'));
 for(let i=0;i<14;i++){const x=i*330-700+cx*.55+(t*14);for(const w of[[-60,0,40],[-10,-26,56],[50,-6,44]])el(x+w[0],-760-rnd(i)*220+w[1],w[2],w[2],C('#ffffff','#ffd0b0','#555','#fff'))}
 for(let i=-4;i<30;i++){const x=i*150+cx*.35,h=420+rnd(i+30)*230;g.fillStyle=C('#8fcbd8','#c9708a','#3a3a80','#a0d0d8');g.fillRect(x,-h,140,h);g.beginPath();if(i%3){g.moveTo(x-6,-h);g.lineTo(x+70,-h-80);g.lineTo(x+146,-h)}else g.arc(x+70,-h,62,PI,0);g.fill()}
 const H=['#ffc9a0','#ffe3a8','#f6a5a0','#c9e0b0','#ffd0c0','#b8d8e8'];for(let i=-3;i<12;i++)villa(i*312-250,292,[520,640,470,590][(i+8)%4],H[(i+12)%6],i+8);
 g.fillStyle=C('#f3d9b0','#d99a84','#4a4488','#f3d9b0');g.fillRect(-1700,-4,5600,1500);g.fillStyle=C('#dcb98c','#bf7f74','#3d3878','#dcb98c');for(let r=0;r<9;r++)for(let i=-14;i<46;i++)if((i+r)%2){const y=14+r*52;rr(i*120+r*30,y,104,38,12);g.fill()}
 // flower pots and lamps
 for(let i=-2;i<9;i++){const x=i*400+215;if(Math.abs(x-1650)<120||Math.abs(x-2500)<250||Math.abs(x)<220)continue;box(x-26,-44,52,46,8,'#c9683f');for(let q=0;q<5;q++)el(x-26+q*13,-56-(q%2)*16,15,15,q%2?'#ff7f97':'#5cae62')}
 cafe(t);mayor(t);lamp(t);pigeons(t)}
function cafe(t){if(t>MAY+.5)return;const c=t>CATCH1;
 pip(-118,0,1.5,1,t,{col:VC[0],sad:!c,lean:c?-.1:.06});
 box(-150,-30,70,10,4,'#a8693a');box(-52,-92,210,16,8,'#fff3dc');for(let i=0;i<9;i++){g.fillStyle=i%2?'#e9574f':'#fff8ea';g.beginPath();g.moveTo(-52+i*23.3,-78);g.lineTo(-29+i*23.3,-78);g.lineTo(-40+i*23.3,-54);g.fill()}box(44,-78,16,80,4,'#a8693a');box(10,-8,84,10,5,'#a8693a');
 g.fillStyle='#5aa0d8';g.beginPath();g.moveTo(-32,-136);g.lineTo(74,-136);g.quadraticCurveTo(64,-92,40,-92);g.lineTo(2,-92);g.quadraticCurveTo(-22,-92,-32,-136);g.fill();el(21,-136,53,11,'#ff9a4a');
 const k=ez(seg(t,CATCH1-.06,CATCH1+.06));
 if(!c){const b=Math.sin(t*11)*4;g.save();g.beginPath();g.rect(-60,-320,170,186);g.clip();bird(16,-150+b,1.05,-1,t,{i:0,r:Math.sin(t*13)*.12});g.restore();el(21,-131,46,7,'#ff9a4a');box(-4,-208+b,30,14,7,'#ffd9ec');for(let i=0;i<9;i++){const p=(t*2.1+i/9)%1;el(21+(rnd(i)-.5)*150*p,-140-120*p+150*p*p,6,7,'#ff9a4a')}}
 else for(let i=0;i<14;i++){const p=seg(t,CATCH1,CATCH1+.5);if(p<1)el(21+(rnd(i)-.5)*320*p,-140-240*p*rnd(i+2)+330*p*p,9*(1-p*.5),10*(1-p*.5),'#ff9a4a')}
 const P={x:190,y:-Math.sin(seg(t,CATCH1-.3,CATCH1+.1)*PI)*46,d:-1,l:mix(.1,-.06,k)},H=HOLD(P);pip(P.x,P.y,PS,-1,t,{up:1,lean:P.l});net(H[0],H[1]+20,c?-1.05+ez(seg(t,CATCH1+.2,CATCH1+.5))*.9:mix(-.12+Math.sin(t*9)*.06,-1.05,k),1.1,{b:c?0:null})}
function mayor(t){if(t<MAY-.3||t>S3+.5)return;const c=t>CATCH2,w=Math.sin(t*20)*.03;
 const x=830;pip(x,0,2.15,1,t,{col:'#9d8be8',lean:w*.5,sad:1});g.strokeStyle='#ffcf4d';g.lineWidth=9;g.beginPath();g.arc(x+4,-118,48,.35,PI-.35);g.stroke();el(x+4,-66,16,16,'#ffcf4d');el(x+4,-66,9,9,'#fff3c0');
 put(x+4,-240,()=>{for(const[a,b,r]of[[-52,10,34],[52,10,34],[-40,-34,42],[40,-34,42],[0,-58,52],[-24,-94,38],[26,-96,38]])el(a,b,r,r,'#f4f0ff');g.strokeStyle='#cfc6ee';g.lineWidth=5;for(const[a,b]of[[-44,0],[44,0],[-18,-50],[24,-60],[0,-96]]){g.beginPath();g.arc(a,b,15,.4,4.6);g.stroke()}},1,w);
 if(!c)bird(x+6,-366,1.1,-1,t,{i:2,perch:1,r:Math.sin(t*8)*.06});
 const k=ez(seg(t,CATCH2-.16,CATCH2)),j=Math.sin(seg(t,CATCH2-.3,CATCH2+.25)*PI)*150,P={x:640,y:-j,d:1,l:.05},H=HOLD(P);pip(P.x,P.y,PS,1,t,{up:1,lean:P.l,walk:j==0&&t<MAY+.25});net(H[0],H[1],c?.5:mix(-.2,.85,k),1.15,{b:c?2:null})}
function lamp(t){if(t<S3-.3)return;const x=1650,sw=Math.sin(t*5)*.03;box(x-10,-560,20,566,6,'#3d3a6e');box(x-28,-22,56,26,8,'#3d3a6e');line('#3d3a6e',14,x,-540,x+120,-540);line('#3d3a6e',6,x+30,-540,x+4,-490);box(x+92,-536,60,66,12,'#ffe79a');box(x+86,-548,72,16,6,'#3d3a6e');
 bird(x+136,-574,1.05,-1,t,{i:5,perch:1,r:Math.sin(t*6)*.08});
 const P={x:x-46,y:-262+Math.sin(t*9)*8,d:1,l:.14+sw};const H=HOLD(P);net(H[0],H[1],.62+Math.sin(t*9)*.2,1.05);pip(P.x,P.y,PS,1,t,{up:1,lean:P.l,walk:1,wind:1.6});
 [[1360,1,0],[1478,1,3],[1800,-1,1],[1915,-1,2]].forEach(([X,d,i])=>{const b=Math.abs(Math.sin(t*11+i*1.3))*16;pip(X,-b,1.35,d,t+i,{col:VC[i],up:1,lean:Math.sin(t*22+i)*.03});const cx=X+d*70,cy=-b-148;box(cx-32,cy-24,64,46,9,'#3a3560');box(cx-12,cy-34,24,12,4,'#3a3560');el(cx+d*4,cy,16,16,'#9fd8f0');el(cx+d*4,cy,8,8,'#2a1038');el(X,-b-166,31,9,'#fff3dc');box(X-19,-b-188,38,22,[14,14,0,0],'#fff3dc');
  const a=S3+.25+i*.3+(i%2)*.1;for(const q of[a,a+.75]){const p=(t-q)/.22;if(p>0&&p<1){glow(cx,cy,230,'255,255,240',.95*(1-p));g.fillStyle=`rgba(255,255,255,${1-p})`;for(let r=0;r<8;r++){g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(r*.785-.08)*120,cy+Math.sin(r*.785-.08)*120);g.lineTo(cx+Math.cos(r*.785+.08)*120,cy+Math.sin(r*.785+.08)*120);g.fill()}}}
  const k=(t*1.7+i*.27)%1;put(X-d*20,-230-k*80,()=>{g.globalAlpha=Math.sin(k*PI);g.font='700 50px F';g.textAlign='center';g.lineJoin='round';g.lineWidth=11;g.strokeStyle='#4a1f45';g.strokeText('HA',0,0);g.fillStyle='#fff6e0';g.fillText('HA',0,0);g.globalAlpha=1},1,d*-.16)})}
function pigeons(t){if(t<PIG-.1)return;const u=ez(seg(t,PIGUP-.25,PIGUP));
 box(2210,-96,640,26,10,'#c9683f');for(const x of[2250,2790])box(x,-74,22,78,6,'#3d3a6e');
 [2290,2375,2640,2725,2805].forEach((x,i)=>bird(x,-132+(u>0?0:0),1.25,x<2500?1:-1,t,{i,pig:1,perch:1,r:Math.sin(t*(3+i*.4)+i)*.1}));
 const P={x:2475,y:0,d:1,l:.04},H=HOLD(P);pip(P.x,P.y,PS*1.05,1,t,{up:1,lean:Math.sin(t*4)*.05,sad:0});bird(mix(2560,H[0]-8,u),mix(-132,H[1]-38,u),1.35,-1,t,{i:7,pig:1,perch:1,r:Math.sin(t*5)*.04});
 if(u>=1)put(2585,-345,()=>{const k=ez(seg(t,PIGUP,PIGUP+.12));g.scale(k,k);g.font='700 110px F';g.textAlign='center';g.lineJoin='round';g.lineWidth=18;g.strokeStyle='#4a1f45';g.strokeText('?',0,0);g.fillStyle='#ffcf4d';g.fillText('?',0,0)},1,.12)}
// ---- the counter: a museum ticket
const NK=[[CATCH1,1],[CATCH2,2],[S3,2],[S4,214],[at(4,.1),300],[FULL5,500],[S5,698],[LAST,699],[LAST+.05,700],[OUT2,700],[OUT2+.9,0],[HOME+.3,0],[HOME+2.75,700]];
const num=t=>{if(t<NK[0][0])return 0;for(let i=1;i<NK.length;i++)if(t<NK[i][0])return Math.round(mix(NK[i-1][1],NK[i][1],i==1?0:seg(t,NK[i-1][0],NK[i][0])));return 700};
function ticket(t){const a=ez(seg(t,CATCH1-.1,CATCH1+.2))*(1-ez(seg(t,S7-.1,S7+.3)))+ez(seg(t,HOME+.1,HOME+.45))*(1-ez(seg(t,S11-.1,S11+.3)));if(a<=0)return;const N=num(t),red=t>OUT2&&t<S7+.5,hit=NK.some(q=>t>q[0]&&t<q[0]+.16)?1.06:1;put(250,mix(-200,304,a),()=>{g.fillStyle='rgba(30,8,40,.25)';rr(-150,-98,312,212,18);g.fill();
  const f=()=>{g.beginPath();g.moveTo(-138,-106);g.lineTo(138,-106);g.quadraticCurveTo(156,-106,156,-88);for(let i=0;i<5;i++)g.arc(156,-64+i*32,9,-PI/2,PI/2,true);g.lineTo(156,88);g.quadraticCurveTo(156,106,138,106);g.lineTo(-138,106);g.quadraticCurveTo(-156,106,-156,88);for(let i=4;i>=0;i--)g.arc(-156,-64+i*32,9,PI/2,-PI/2,true);g.lineTo(-156,-88);g.quadraticCurveTo(-156,-106,-138,-106)};
  f();g.fillStyle='#fff3d6';g.fill();g.save();f();g.clip();g.fillStyle=red?'#d8342f':'#e9574f';g.fillRect(-170,-120,340,76);g.restore();g.strokeStyle='#4a1f35';g.lineWidth=6;f();g.stroke();g.fillStyle='#fff8ea';g.textAlign='center';g.font='700 44px F';g.fillText('BIRDS BACK',0,-60);g.fillStyle=red?'#d8342f':'#4a1f35';g.font='700 112px F';g.fillText(N,0,66)},hit,-.04+Math.sin(t*2)*.012)}
// big birds cross the screen on the cuts
function wipe(t,a){const k=(t-a+.2)/.42;if(k<=0||k>=1)return;for(let i=0;i<18;i++){const r=i%6,x=mix(-500,1600,k*1.15-(i/6|0)*.12+rnd(i)*.06),y=120+r*330+rnd(i+4)*90;bird(x,y,7.2,1,t,{i:i*3+1})}}
function draw(t){NOW=t;A=act(t);g.setTransform(1,0,0,1,0,0);g.fillStyle='#2a1038';g.fillRect(0,0,1080,1920);let[cx,cy,z]=cam(t);
 const sh=(a,p,d)=>t>a&&t<a+d?p*(1-(t-a)/d):0,q=sh(OUT,16,.45)+sh(LANDP,20,.3)+sh(CATCH1,10,.2)+sh(OUT2,22,.5)+sh(OUT2+.75,14,.3);cx+=Math.sin(t*91)*q/z;cy+=Math.cos(t*77)*q/z;
 g.setTransform(z,0,0,z,540-cx*z,900-cy*z);if(street(t))streetSet(t,cx);else museum(t);
 g.setTransform(1,0,0,1,0,0);const n=street(t)?0:night();if(n>0){g.fillStyle=`rgba(24,20,80,${.2*n})`;g.fillRect(0,0,1080,1920)}
 if(t>HOME+.6)for(let i=0;i<22;i++){const p=((t-HOME)*.28+rnd(i))%1;g.globalAlpha=seg(t,HOME+.6,HOME+1.4)*Math.sin(p*PI)*.9;put(rnd(i+20)*1000+Math.sin(t*1.8+i)*50,p*1400,()=>el(0,0,15,5,BC[i%8]),1,t*1.6+i)}g.globalAlpha=1;
 for(const a of[S2,S4,PIG,S5])wipe(t,a);
 ticket(t);captions(t)}
