export const K='#17171F';
const P=d=>new Path2D(d);
export function sh(c,d,f,w=5,s=K){const p=typeof d==='string'?P(d):d;if(f){c.fillStyle=f;c.fill(p)}if(w){c.lineWidth=w;c.strokeStyle=s;c.stroke(p)}}
export function limb(c,pts,w,col,o=4){const p=new Path2D();p.moveTo(...pts[0]);if(pts.length===3)p.quadraticCurveTo(...pts[1],...pts[2]);else if(pts.length===4)p.bezierCurveTo(...pts[1],...pts[2],...pts[3]);else p.lineTo(...pts[1]);c.lineCap='round';c.lineJoin='round';c.strokeStyle=K;c.lineWidth=w+o*2;c.stroke(p);c.strokeStyle=col;c.lineWidth=w+(o?0:1.5);c.stroke(p)}
const circ=(x,y,r,ry)=>{const p=new Path2D();p.ellipse(x,y,r,ry||r,0,0,7);return p};
const SK='#AFC1D0',LD='#9AB0C2';
function eye(c,x,y,r,lid,px,py,pr,shine){sh(c,circ(x,y,r),'#fff',5);c.save();c.clip(circ(x,y,r-1));sh(c,circ(x+px,y+py,pr),K,0);if(shine){sh(c,circ(x+px-pr*.35,y+py-pr*.35,pr*.36),'#fff',0);sh(c,circ(x+px+pr*.35,y+py+pr*.4,pr*.18),'#fff',0)}
 if(lid>0){const ly=y-r+2*r*lid;c.fillStyle=LD;c.fillRect(x-r,y-r,2*r,ly-y+r);c.lineWidth=5;c.strokeStyle=K;c.beginPath();c.moveTo(x-r,ly);c.lineTo(x+r,ly);c.stroke()}c.restore();sh(c,circ(x,y,r),null,5)}
const drop=(c,x,y,a)=>{c.globalAlpha=1-a;sh(c,`M${x} ${y-14+a*34}Q${x-12} ${y+8+a*34} ${x} ${y+11+a*34}Q${x+12} ${y+8+a*34} ${x} ${y-14+a*34}Z`,'#7FD3F0',4);c.globalAlpha=1};
export function head(c,f,t,o={}){ // face name
 c.lineJoin='round';c.lineCap='round';
 const look=o.look||[0,0];const blink=(t%2.7)>2.56&&!['wink','shock','panic','ko','sleep'].includes(f);
 sh(c,'M66 -58Q132 -50 144 -12Q112 -20 80 -8Z','#432C80',7);sh(c,circ(0,0,88),SK,7);
 sh(c,'M46 -62A78 78 0 0 1 8 80Q86 74 84 0Q82 -44 46 -62Z','#8FA6BA',0);
 sh(c,'M-91 -14C-96 -80 -50 -114 0 -114C50 -114 96 -80 91 -14Q0 -52 -91 -14Z','#6B49BF',7);
 sh(c,'M40 -104Q86 -80 86 -26L64 -34Q68 -76 40 -104Z','#553799',0);
 sh(c,'M-34 -36Q-32 -80 0 -80Q32 -80 34 -36Q0 -44 -34 -36Z','#8FA6BA',5);
 c.save();c.translate(0,-38);c.rotate((o.hair||0)+Math.sin(t*5)*.05);c.translate(0,38);sh(c,'M-14 -38C-34 -62 -18 -90 14 -98C6 -84 12 -74 32 -74C16 -66 10 -54 14 -38Z','#F2762E',5);c.restore();
 sh(c,'M-88 -18Q0 -52 88 -18',null,17);sh(c,'M-88 -18Q0 -52 88 -18',null,8,'#8A69DB');sh(c,circ(0,-116,7),'#8A69DB',5);
 const E=(r,l,px,py,pr,s)=>{const b=blink?1:l;eye(c,-32,16,r,b,px+look[0],py+look[1],pr,s);eye(c,34,16,r,b,px+look[0],py+look[1],pr,s)};
 const M=(d,fl,w=6)=>sh(c,d,fl,w);
 if(f==='blase'){E(26,.45,8,7,8);M('M-12 60Q10 63 26 54')}
 else if(f==='fine'){const tw=(t%.7)<.12?.7:.4;eye(c,-32,16,26,.3,look[0],3+look[1],7);eye(c,34,16,26,tw,look[0],5+look[1],7);M('M-34 50Q0 58 34 50Q26 74 0 74Q-26 74 -34 50Z','#fff',5);M('M-16 54V71M0 55V74M16 54V71',null,3);drop(c,82,10,(t*.8)%1)}
 else if(f==='idea'){E(25,.38,11,5,8);M('M-58 0L-10 6',null,10);const b=Math.sin(t*8)*3;M(`M10 ${-10+b}Q34 ${-24+b} 60 ${-8+b}`,null,10);M('M-22 58Q18 74 42 44',null,7)}
 else if(f==='wink'){eye(c,-32,16,28,.16,6,5,11,1);M('M10 20Q34 -2 60 16',null,8);M('M58 16L68 10M56 22L68 24',null,5);M('M-58 -14Q-34 -26 -10 -14',null,9);M('M-26 50Q10 66 40 42Q34 74 6 74Q-18 72 -26 50Z','#7A2433',5);M('M-20 54Q10 66 35 48L32 56Q8 68 -16 60Z','#fff',0)}
 else if(f==='dead'){E(27,.25,0,3,8);M('M-16 60H18')}
 else if(f==='shock'){E(32,0,0,0,5);sh(c,circ(0,62,15,14),'#7A2433',5)}
 else if(f==='panic'){eye(c,-32,16,32,0,-6+look[0],-3,5);eye(c,34,16,28,0,6+look[0],3,5);M('M-34 58Q0 40 36 56Q30 82 0 82Q-30 82 -34 58Z','#7A2433',5);M('M-24 56Q0 48 26 55L22 62H-20Z','#fff',0);drop(c,-84,4,(t*1.3)%1);drop(c,86,18,(t*1.3+.5)%1)}
 else if(f==='sad'){E(30,0,0,4,17,1);M('M-58 -8L-22 -20M24 -20L60 -8',null,8);M('M-14 66Q2 54 18 66')}
 else if(f==='sleep'){M('M-54 20Q-32 34 -10 20M12 20Q34 34 56 20',null,6);const s=6+Math.sin(t*3)*3;sh(c,circ(6,58,s+4,s+2),'#7A2433',5)}
 else if(f==='soft'){E(27,.18,-4,8,13,1);M('M-22 56Q4 72 28 54')}
 M('M-68 44L-48 54',null,15);sh(c,'M-68 44L-48 54',null,8,'#F3C9A5');
}
export function egg(c,cr=0,wob=0){c.save();c.rotate(wob);c.lineJoin='round';const e=P('M0 -46C26 -46 40 -10 38 12C36 34 20 44 0 44C-20 44 -36 34 -38 12C-40 -10 -26 -46 0 -46Z');sh(c,e,'#A79F92',5);c.save();c.clip(e);sh(c,'M14 -50Q46 0 8 50H50V-50Z','#8A8276',0);for(const[x,y,r]of[[-16,-12,6],[8,-26,4],[4,14,7],[-20,20,4],[22,0,4],[-4,-34,3],[20,28,4]])sh(c,circ(x,y,r),'#746C62',0);c.restore();sh(c,e,null,5);
 if(cr>0){const z=[[-38,2],[-24,-10],[-13,4],[-2,-12],[8,3],[19,-10],[28,2],[38,-6]],n=1+cr*(z.length-1);c.beginPath();c.moveTo(...z[0]);for(let i=1;i<z.length;i++){const k=Math.min(1,Math.max(0,n-i));if(k<=0)break;c.lineTo(z[i-1][0]+(z[i][0]-z[i-1][0])*k,z[i-1][1]+(z[i][1]-z[i-1][1])*k)}c.lineWidth=4.5;c.strokeStyle=K;c.stroke();if(cr>.6)sh(c,'M-2 -12L4 -26L-3 -34M8 3L12 16',null,3.5)}c.restore()}
export function baby(c,t,o={}){c.lineJoin='round';c.lineCap='round';const C='#F08A4B',D='#D66F35';
 limb(c,[[-10,20],[-34,30],[-46,14]],11,C);sh(c,circ(0,14,24,26),C,5);sh(c,circ(5,18,13,17),'#FCE0B0',0);limb(c,[[14,6],[24,10],[26,2+Math.sin(t*9)*4]],5,C,3);limb(c,[[-9,36],[-9,44]],10,C);limb(c,[[11,36],[11,44]],10,C);
 c.save();c.translate(4,-26);c.rotate(o.rot||0);sh(c,'M-34 0C-36 -30 -14 -40 8 -38C30 -36 34 -20 44 -12C52 -4 50 14 34 18C10 26 -30 26 -34 0Z',C,5);sh(c,circ(40,-6,2.5),K,0);
 const bl=(t%2.1)>1.98;for(const[x,r]of[[-10,13],[16,12]]){sh(c,circ(x,-8,r,bl?2:r),bl?K:'#fff',4);if(!bl){sh(c,circ(x+(o.lx||0),-8+(o.ly||0),r*.68),K,0);sh(c,circ(x+(o.lx||0)-3,-12+(o.ly||0),3.2),'#fff',0)}}
 if(o.talk){sh(c,circ(22,12,7,3+Math.abs(Math.sin(t*14))*5),'#7A2433',4)}else sh(c,'M10 10Q24 16 38 8',null,4);
 if(o.shell!==0)sh(c,'M-30 -20C-28 -56 20 -58 28 -24L18 -32L10 -21L0 -33L-9 -21L-19 -31Z','#A79F92',5);c.restore()}
export function gus(c,p){const t=p.t||0;c.save();c.translate(p.x||0,p.y||0);c.rotate(p.rot||0);c.scale(p.sx||1,p.sy||1);c.lineJoin='round';c.lineCap='round';
 const hy=p.hip??-138,fL=p.fL||[-18,0],fR=p.fR||[18,0];
 for(const[f,hx,d]of[[fL,-13,-1],[fR,13,1]]){const kx=(hx+f[0])/2+(p.knee||0)*(p.kneeSame?1:d),ky=(hy+f[1])/2-(p.kneeUp||0);limb(c,[[hx,hy],[kx,ky],[f[0],f[1]-14]],10,'#4A5C99');c.save();c.translate(f[0],f[1]-7);c.rotate(f[2]||0);const s=p.shoe||d;c.scale(s,1);sh(c,'M-12 7V-10H8Q28 -10 28 7Z','#fff',5);sh(c,'M-11 7H27',null,5,'#E8553D');c.restore()}
 c.save();c.translate(0,hy+8);c.rotate(p.lean||0);
 const aL=p.aL||[-30,-28],aR=p.aR||[32,-28],bL=p.bL||[-58,-60],bR=p.bR||[58,-60];
 const arm=(s,b,a)=>{limb(c,[s,b,a],10,'#F7C52D');sh(c,circ(a[0],a[1],9),SK,4)};
 if(!p.hug){if(p.back!==0)arm([-28,-84],bL,aL)}
 sh(c,'M-33 -82Q-33 -116 0 -116Q33 -116 33 -82L37 -16Q37 2 19 2H-19Q-37 2 -37 -16Z','#F7C52D',5);sh(c,'M19 -108Q28 -96 31 -4Q14 0 11 -2Q23 -54 19 -108Z','#DBA51C',0);sh(c,'M-25 -22L-19 -48H19L25 -22Z','#E9B41F',4);sh(c,'M-9 -110V-80M9 -110V-84',null,4,'#fff');
 if(p.dirt)dirt(c,t);if(p.back===0)arm([-28,-84],bL,aL);
 if(p.hug){c.save();c.translate(p.ex||0,-46+(p.ey||0));if(p.baby)c.scale(.82,.82);if(p.baby)baby(c,t,p.baby);else egg(c,p.crack||0,p.wob||0);c.restore();const Q=p.baby?[-92,-8,-18]:[-66,-44,-28];limb(c,[[-29,-86],[Q[0],Q[1]],[-14,Q[2]]],10,'#F7C52D');sh(c,circ(-14,Q[2],9),SK,4);if(p.aR)arm([29,-86],bR,aR);else{limb(c,[[29,-86],[p.baby?92:66,p.baby?-8:-40],[16,p.baby?-14:-20]],10,'#F7C52D');sh(c,circ(16,p.baby?-14:-20,9),SK,4)}}
 else{if(p.item){c.save();c.translate(aR[0],aR[1]);p.item(c);c.restore()}if(p.phone){c.save();c.translate(aR[0],aR[1]-14);c.rotate(.15);sh(c,'M-15 -26H15V26H-15Z','#22252F',4);sh(c,'M-11 -20H11V18H-11Z','#5FA8E8',0);c.restore()}arm([28,-84],bR,aR)}
 c.save();c.translate((p.hx||0),-178+(p.hyy||0));c.rotate(p.hr||0);c.scale(.74*(p.flipH?-1:1),.74);head(c,p.face||'blase',t,p);if(p.helmet){c.save();c.translate(0,-(p.hUp||0));helmet(c);c.restore()}if(p.dirt){sh(c,circ(-52,-66,17,12),'#6B4426',4);sh(c,circ(-34,-78,9,7),'#6B4426',4);sh(c,circ(60,44,12,9),'#6B4426',4)}c.restore();c.restore();if(p.dirt&&p.hip===undefined)flies(c,t);c.restore()}
// ---------- dinosaurs
const R='#C9503C',RD='#99352B',RB='#F2C99A';
export function rexHead(c,o={}){const j=o.jaw||0,t=o.t||0;c.lineJoin='round';c.lineCap='round';
 c.save();c.translate(8,4);c.rotate(j*.55);sh(c,'M-34 -10L20 2H186Q206 6 198 26Q170 52 110 54Q30 58 -14 40Z',R,7);sh(c,'M6 34Q60 50 118 46Q176 42 196 22L190 14Q120 36 10 24Z',RB,0);if(j>.05){sh(c,'M0 0H184L176 12H10Z','#7A2433',0);sh(c,'M30 8Q80 -8 140 8Z','#F0788C',4)}
 for(let i=0;i<8;i++){const x=34+i*20;sh(c,`M${x-8} 5L${x} -13L${x+8} 5Z`,'#FFF8E6',4)}c.restore();
 if(j>.05)sh(c,`M-20 0L30 6L40 ${20+j*20}L-4 ${24+j*10}Z`,'#5E1826',0);
 for(let i=0;i<9;i++){const x=30+i*20;sh(c,`M${x-9} 2L${x} ${26-(i%2)*7}L${x+9} 2Z`,'#FFF8E6',4)}
 sh(c,'M-70 30C-82 -30 -52 -82 6 -92C30 -104 62 -98 78 -80C128 -84 186 -72 212 -44C226 -26 222 0 206 6Q120 14 34 8Q10 14 -6 34Q-30 52 -70 30Z',R,7);
 sh(c,'M-30 -74Q-18 -52 -30 -36M-54 -52Q-40 -34 -50 -14M100 -78Q106 -62 98 -52M134 -74Q140 -60 132 -50',null,11,RD);sh(c,circ(194,-38,6,4),K,0);
 const e=o.eye||'angry',bl=(t%3.1)>2.98;const ex=52,ey=-50;
 if(e==='soft'){sh(c,circ(ex,ey,27),'#fff',6);if(bl)sh(c,circ(ex,ey,27),R,6);else{sh(c,circ(ex+(o.lx||4),ey+(o.ly||4),19),'#3A2415',0);sh(c,circ(ex-4,ey-6,7),'#fff',0);sh(c,circ(ex+12,ey+10,4),'#fff',0)}sh(c,'M22 -92Q44 -104 74 -90',null,9)}
 else{const ep=circ(ex,ey,25);sh(c,ep,'#FFD24A',6);c.save();c.clip(ep);sh(c,circ(ex+(o.lx||8),ey+(o.ly||4),5.5,15),K,0);if(o.lid){c.fillStyle=R;c.fillRect(ex-30,ey-30,60,60*o.lid)}c.restore();sh(c,ep,null,6);sh(c,'M14 -86L86 -62',null,15,K);sh(c,'M14 -88L86 -65',null,8,RD)}}
function leg(c,h,f,col,s=1){const mx=(h[0]+f[0])/2,my=(h[1]+f[1])/2;const k=[mx+58*s,my-6],a=[f[0]-34*s,f[1]-52];limb(c,[h,k],84,col,4);limb(c,[k,a],42,col,4);limb(c,[h,k],84,col,0);limb(c,[a,[f[0]-6,f[1]-16]],30,col,4);limb(c,[k,a],42,col,0);sh(c,`M${f[0]-40} ${f[1]}Q${f[0]-40} ${f[1]-34} ${f[0]} ${f[1]-34}Q${f[0]+58} ${f[1]-30} ${f[0]+64} ${f[1]}Z`,col,6);for(const d of[20,40,60])sh(c,`M${f[0]+d-8} ${f[1]}L${f[0]+d+8} ${f[1]+2}L${f[0]+d-2} ${f[1]-14}Z`,'#FFF8E6',3)}
export function rex(c,o={}){const t=o.t||0,f=o.phase;c.save();c.lineJoin='round';c.lineCap='round';let a=[-30,0],b=[60,0],bob=0;if(f!==undefined){a=[Math.sin(f)*105,-Math.max(0,Math.cos(f))*60];b=[-Math.sin(f)*105,-Math.max(0,-Math.cos(f))*60];bob=-Math.abs(Math.sin(f))*16}
 c.translate(0,bob);const tw=Math.sin(t*3)*22;leg(c,[34,-215],[b[0]+20,b[1]-bob],RD);
 const bd=P(`M-430 ${-330+tw}C-300 -300 -170 -350 -60 -352C40 -358 90 -380 130 -440C170 -480 240 -450 250 -400C250 -340 220 -260 160 -212C100 -170 0 -160 -70 -190C-190 -230 -300 -260 -430 ${-330+tw}Z`);sh(c,bd,R,7);c.save();c.clip(bd);sh(c,'M260 -400Q230 -260 130 -205Q40 -150 -90 -196Q40 -200 120 -260Q180 -310 200 -400Z',RB,0);for(let i=0;i<9;i++){const x=-330+i*52;sh(c,`M${x} -400Q${x+22} -330 ${x+4} -290`,null,15,RD)}c.restore();sh(c,bd,null,7);
 limb(c,[[176,-280],[214,-262],[206,-232+Math.sin(t*6)*5]],16,R);sh(c,`M204 -232L216 -216M204 -232L200 -214`,null,6);
 leg(c,[-30,-215],[a[0]-20,a[1]-bob],R);
 c.save();c.translate(196+(o.hx||0),-430+(o.hy||0));c.rotate(o.hr||0);rexHead(c,o);c.restore();c.restore()}
export function trike(c,o={}){const t=o.t||0,C='#6E8FC9',D='#4F6BA3',j=o.jump||0;c.save();c.translate(0,-j);c.lineJoin='round';c.lineCap='round';for(const x of[-110,70])limb(c,[[x,-110],[x,-20]],48,D);
 const b=P('M-300 -70C-240 -120 -220 -230 -90 -250C30 -266 130 -230 150 -160C160 -90 90 -60 -30 -58C-130 -56 -200 -60 -300 -70Z');sh(c,b,C,7);c.save();c.clip(b);sh(c,'M-260 -60Q-60 -110 160 -90V-20H-260Z','#C9D6EC',0);for(const[x,y,r]of[[-120,-210,20],[-60,-222,14],[-170,-160,14],[0,-214,18],[60,-200,12]])sh(c,circ(x,y,r),D,0);c.restore();sh(c,b,null,7);
 for(const x of[-150,30]){limb(c,[[x,-100],[x,-20]],52,C);limb(c,[[x,-110],[x,-60]],52,C,0);for(const d of[-16,2,20])sh(c,circ(x+d,2,7,8),'#FFF8E6',4)}
 c.save();c.translate(150,-170);c.rotate(o.hr||0);sh(c,'M-20 60C-70 20 -80 -80 -20 -110C30 -130 60 -90 60 -40Z',D,7);for(let i=0;i<6;i++){const a=2.3+i*.42;sh(c,circ(4+Math.cos(a)*86,-24+Math.sin(a)*92,11),'#F2C99A',5)}sh(c,'M-10 -52C40 -70 100 -40 150 10C166 30 156 46 136 44C80 74 10 70 -14 40C-34 10 -30 -36 -10 -52Z',C,7);sh(c,'M124 -14Q170 10 158 40Q146 58 130 40Q138 16 124 -14Z','#F2C99A',6);
 sh(c,'M24 -50Q70 -90 120 -96Q90 -64 58 -34Z','#FFF8E6',6);sh(c,'M104 -16Q112 -46 128 -52Q132 -26 122 -6Z','#FFF8E6',6);sh(c,'M70 42Q100 44 124 34',null,6);
 const e=circ(50,-4,17);sh(c,e,'#fff',5);c.save();c.clip(e);sh(c,circ(50+(o.lx||0),-4+(o.ly||0),7),K,0);c.fillStyle=C;c.fillRect(30,-24,40,20*(o.lid??1));c.restore();sh(c,'M28 -22L72 -10',null,9);c.restore();c.restore()}
export function sauro(c,o={}){const s=Math.sin((o.t||0)*.8+(o.k||0)),C=o.col||'#7FA06A',D=o.dk||'#66875A';c.lineJoin='round';c.lineCap='round';for(const x of[-70,70])limb(c,[[x,-120],[x,-14]],38,D);limb(c,[[-120,-170],[-250,-130],[-360,-170+s*14]],30,C,4);const nx=250+s*14;limb(c,[[90,-170],[190,-210],[170,-400],[nx,-470]],44,C,5);sh(c,circ(0,-170,150,82),C,6);limb(c,[[90,-175],[190,-210],[170,-400],[nx,-470]],44,C,0);for(const x of[-100,40])limb(c,[[x,-130],[x,-14]],42,C);limb(c,[[-100,-160],[-100,-80]],42,C,0);limb(c,[[40,-160],[40,-80]],42,C,0);sh(c,`M${nx-28} -486Q${nx+10} -510 ${nx+60} -478Q${nx+66} -452 ${nx+20} -450Q${nx-24} -448 ${nx-28} -486Z`,C,6);sh(c,circ(nx+8,-484,5),K,0)}
export function ptero(c,o={}){const f=Math.sin((o.t||0)*6+(o.k||0));c.lineJoin='round';const y=-60*f;sh(c,`M0 0Q-60 ${y-20} -170 ${y}Q-90 ${y*.4+20} -14 18Z`,'#8A5A4A',5);sh(c,`M0 0Q60 ${y-20} 170 ${y}Q90 ${y*.4+20} 14 18Z`,'#A86E58',5);sh(c,'M-14 26Q0 -14 30 -14L96 0L34 10Q10 30 -14 26Z','#C08468',5);sh(c,'M20 -14L-14 -36L6 -8Z','#C08468',4)}
export function dirt(c,t){const D='#6B4426';for(const[x,y,r]of[[-16,-34,11],[-4,-40,7],[14,-70,9],[22,-26,7],[-22,-78,6]]){sh(c,circ(x,y,r,r*.8),D,3.5)}}
export function flies(c,t){for(let i=0;i<4;i++){const a=t*(5+i)+i*2,x=Math.cos(a)*(58+i*8),y=-250+Math.sin(a*1.4)*70;sh(c,circ(x,y,3.5),K,0);sh(c,circ(x-3,y-4,4,2),'#dfefff',1.5);sh(c,circ(x+4,y-4,4,2),'#dfefff',1.5)}c.strokeStyle='#9BC53D';c.lineWidth=6;c.lineCap='round';for(let i=0;i<3;i++){c.globalAlpha=.75;c.beginPath();for(let k=0;k<=12;k++){const y=-300-k*7-((t*26+i*9)%22),x=(i-1)*52+Math.sin(k*.8+t*5+i)*9;k?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}c.globalAlpha=1}
export function quetz(c,o={}){const f=Math.sin((o.t||0)*5.2),C='#B5734F',D='#8E5238',M='#D9A066';c.lineJoin='round';c.lineCap='round';const y=-150*f;
 sh(c,`M10 -10Q-60 ${y-60} -330 ${y-20}Q-300 ${y*.7+40} -190 ${y*.4+48}Q-90 ${y*.2+70} -30 40Z`,D,7);
 limb(c,[[-30,20],[-70,40],[-96,64]],10,C);limb(c,[[-10,26],[-40,60],[-20,92]],10,C);
 sh(c,'M-60 10Q-40 -26 20 -26Q70 -24 80 4Q60 40 0 40Q-44 38 -60 10Z',C,7);limb(c,[[62,-4],[120,-10],[150,-70]],26,C,6);
 sh(c,'M128 -78Q126 -112 160 -112L196 -100L360 -62L196 -62Q150 -46 128 -78Z',M,7);sh(c,'M150 -110Q120 -170 176 -160L198 -100Z','#D8452F',6);sh(c,'M200 -80L352 -63',null,5);sh(c,circ(170,-88,11),'#fff',5);sh(c,circ(174,-87,5),K,0);sh(c,'M156 -104L186 -96',null,7);
 sh(c,`M50 -14Q120 ${y-70} 400 ${y-34}Q350 ${y*.7+44} 230 ${y*.4+52}Q110 ${y*.2+76} 20 34Z`,C,7);sh(c,`M50 -14Q120 ${y-70} 400 ${y-34}`,null,16);sh(c,`M50 -14Q120 ${y-70} 400 ${y-34}`,null,7,M)}
export function anky(c,o={}){const C='#C29A55',D='#8F6A36',t=o.t||0;c.lineJoin='round';c.lineCap='round';for(const x of[-90,80])limb(c,[[x,-70],[x,-18]],40,D);
 const w=Math.sin(t*4)*8;limb(c,[[-170,-86],[-260,-80],[-380,-92+w]],34,C,6);sh(c,`M-372 ${-130+w}Q-440 ${-146+w} -452 ${-96+w}Q-444 ${-48+w} -386 ${-54+w}Q-352 ${-66+w} -356 ${-96+w}Q-356 ${-118+w} -372 ${-130+w}Z`,D,7);sh(c,circ(-412,-96+w,14,20),C,4);
 for(const x of[-120,50]){limb(c,[[x,-70],[x,-16]],44,C);for(const d of[-13,2,17])sh(c,circ(x+d,3,6,7),'#FFF8E6',4)}
 const b=P('M-210 -76C-190 -160 -90 -204 10 -200C110 -196 170 -150 180 -96C170 -50 100 -40 0 -40C-110 -40 -190 -46 -210 -76Z');sh(c,b,C,7);c.save();c.clip(b);sh(c,'M-220 -70Q0 -40 190 -80V-20H-220Z','#EAD3A0',0);c.restore();sh(c,b,null,7);
 for(const[x,y]of[[-150,-150],[-96,-182],[-38,-200],[24,-202],[84,-188],[134,-160]])sh(c,`M${x-20} ${y+16}L${x} ${y-26}L${x+20} ${y+16}Q${x} ${y+26} ${x-20} ${y+16}Z`,'#EAD3A0',5);for(const[x,y]of[[-130,-110],[-70,-136],[-10,-146],[52,-142],[110,-116],[-90,-94],[-24,-100],[44,-98]])sh(c,circ(x,y,14,11),D,5);
 c.save();c.translate(190,-104);c.rotate(o.hr||0);sh(c,'M-30 -30Q0 -56 44 -44Q86 -30 92 2Q88 30 40 34Q-10 34 -34 12Z',C,7);sh(c,'M-14 -40L-40 -72L10 -50Z','#EAD3A0',5);sh(c,'M46 16Q70 18 88 6',null,5);sh(c,circ(38,-12,12),'#fff',5);sh(c,circ(38+(o.lx||0),-10,5),K,0);sh(c,'M22 -26L56 -18',null,8);sh(c,circ(80,-8,3),K,0);c.restore()}
export function sandwich(c,s=1,bite=0){c.save();c.scale(s,s);c.lineJoin='round';sh(c,'M-34 8Q-36 22 -26 24H26Q36 22 34 8Z','#D9A05B',4);sh(c,'M-38 4Q-28 14 -18 5Q-8 14 2 5Q12 14 22 5Q32 13 38 4L34 -4H-34Z','#7CC24A',4);sh(c,'M-35 -8H35V2H-35Z','#F08C8C',4);sh(c,'M-36 -8Q-38 -36 0 -38Q38 -36 36 -8Z','#E0AC68',4);for(const[x,y]of[[-16,-24],[2,-29],[18,-21]])sh(c,circ(x,y,2.6,1.8),'#FFF3D0',0);c.restore()}
export function umbC(c,s=1){c.save();c.scale(s,s);c.lineJoin='round';c.lineCap='round';sh(c,'M0 -88L-9 -78Q-15 -30 -5 2H5Q15 -30 9 -78Z','#E8453C',4);sh(c,'M0 -84Q3 -40 0 0M-7 -20Q0 -12 8 -20',null,3);sh(c,'M0 -88V-98',null,6);sh(c,'M0 2V26Q0 40 12 38Q20 35 18 26',null,9);sh(c,'M0 2V26Q0 40 12 38Q20 35 18 26',null,4,'#8A5A34');c.restore()}
export function umbO(c,o={}){const s=o.s||1;c.save();c.scale(s*(o.sx||1),s);c.lineJoin='round';c.lineCap='round';if(o.front){for(let i=0;i<8;i++){const a=i*Math.PI/4+.39,b=a+Math.PI/4,R=120,m=(a+b)/2;const p=new Path2D();p.moveTo(0,0);p.lineTo(Math.cos(a)*R,Math.sin(a)*R);p.quadraticCurveTo(Math.cos(m)*R*.94,Math.sin(m)*R*.94,Math.cos(b)*R,Math.sin(b)*R);p.closePath();sh(c,p,i%2?'#FFF4E0':'#E8453C',6)}sh(c,circ(0,0,9),'#FFD24A',5)}else{sh(c,'M0 -60V86Q0 104 16 101Q26 97 23 86',null,11);sh(c,'M0 -60V86Q0 104 16 101Q26 97 23 86',null,5,'#8A5A34');sh(c,'M-130 0Q-120 -96 0 -104Q120 -96 130 0Q108 -20 88 0Q66 -20 44 0Q22 -20 0 0Q-22 -20 -44 0Q-66 -20 -88 0Q-108 -20 -130 0Z','#E8453C',7);sh(c,'M-44 0Q-40 -70 0 -104Q40 -70 44 0Q22 -20 0 0Q-22 -20 -44 0Z','#FFF4E0',5);sh(c,'M0 -104V-118',null,8)}c.restore()}
export function hab(c,p={}){const t=p.t||0,S=p.S||'#8A5A3A',F=p.F||'#D9A273',H='#3B241A';c.save();c.translate(p.x||0,p.y||0);c.rotate(p.rot||0);c.scale(p.sx||1,p.sy||1);c.lineJoin='round';c.lineCap='round';const hy=p.hip??-76,fL=p.fL||[-20,0],fR=p.fR||[20,0];
 for(const[f,h,d]of[[fL,-13,-1],[fR,13,1]]){limb(c,[[h,hy],[(h+f[0])/2+d*(p.knee??9),(hy+f[1])/2],[f[0],f[1]-6]],12,S);sh(c,`M${f[0]-13} ${f[1]+3}Q${f[0]-13} ${f[1]-13} ${f[0]+2} ${f[1]-12}Q${f[0]+20} ${f[1]-11} ${f[0]+21} ${f[1]+3}Z`,F,4)}
 c.save();c.translate(0,hy+6);c.rotate(p.lean||0);const aL=p.aL||[-46,10],aR=p.aR||[46,10],bL=p.bL||[-60,-50],bR=p.bR||[60,-50];const arm=(s,b,a)=>{limb(c,[s,b,a],12,S);sh(c,circ(a[0],a[1],10),F,4)};
 sh(c,'M-31 -76Q-31 -98 0 -98Q31 -98 31 -76L35 -12Q35 6 17 6H-17Q-35 6 -35 -12Z',S,5);if(!p.S)sh(c,circ(0,-46,19,30),'#A87450',0);if(!p.S)for(const[x,y]of[[-22,-70],[20,-74],[-24,-20],[24,-24]])sh(c,`M${x-5} ${y}L${x} ${y+9}L${x+5} ${y}`,null,3,H);
 arm([-27,-74],bL,aL);if(p.item){c.save();c.translate(aR[0],aR[1]);p.item(c);c.restore()}arm([27,-74],bR,aR);
 c.save();c.translate(p.hx||0,-142+(p.hyy||0));c.rotate(p.hr||0);const lk=p.look||[0,0];sh(c,circ(-60,6,13),F,5);sh(c,circ(60,6,13),F,5);
 sh(c,p.girl?'M-62 30C-84 -20 -70 -76 0 -80C70 -76 84 -20 62 30L50 40L44 0H-44L-50 40Z':'M-60 10C-76 -30 -56 -74 -30 -66L-24 -84L-6 -70L6 -90L18 -70L38 -80L38 -62C66 -58 74 -20 60 10Z',H,6);
 sh(c,'M-54 -8C-54 -40 -30 -46 0 -46C30 -46 54 -40 54 -8C62 30 46 62 0 64C-46 62 -62 30 -54 -8Z',F,6);
 const f=p.face||'calm',bl=(t%2.9)>2.78,r=f==='wow'||f==='scared'?20:15;for(const x of[-21,21]){sh(c,circ(x,2,r,bl||f==='sleep'?2:r),bl||f==='sleep'?K:'#fff',4.5);if(!bl&&f!=='sleep')sh(c,circ(x+lk[0],2+lk[1],f==='scared'?4:7),K,0)}
 sh(c,f==='scared'||f==='wow'?'M-46 -30Q-20 -40 0 -30Q20 -40 46 -30':f==='smug'?'M-44 -8Q-20 -22 0 -10Q20 -22 44 -8':'M-46 -16Q-20 -26 0 -15Q20 -26 46 -16',null,13);sh(c,f==='scared'||f==='wow'?'M-46 -30Q-20 -40 0 -30Q20 -40 46 -30':f==='smug'?'M-44 -8Q-20 -22 0 -10Q20 -22 44 -8':'M-46 -16Q-20 -26 0 -15Q20 -26 46 -16',null,6,'#B97F54');
 sh(c,'M-9 24Q0 16 9 24',null,4.5);if(f==='wow')sh(c,circ(0,44,13,12),'#7A2433',4.5);else if(f==='scared')sh(c,'M-22 42Q0 30 22 42Q18 56 0 56Q-18 56 -22 42Z','#7A2433',4.5);else if(f==='happy')sh(c,'M-26 36Q0 44 26 36Q20 60 0 60Q-20 60 -26 36Z','#7A2433',4.5);else if(f==='smug')sh(c,'M-14 46Q8 52 24 38',null,5);else sh(c,'M-14 44H14',null,5);
 c.restore();c.restore();c.restore()}
export function cat(c,o={}){const C='#D99A3D',D='#8E5A22',L='#F4DDB0',t=o.t||0,f=o.phase,j=o.jaw||0;c.save();c.lineJoin='round';c.lineCap='round';const g=(x,k)=>f===undefined?[x,0]:[x+Math.sin(f+k)*46,-Math.max(0,Math.cos(f+k))*34];
 for(const[x,k]of[[-96,1],[86,2.6]]){const a=g(x,k);limb(c,[[x,-110],[x-14,-56],[a[0],a[1]-10]],30,D)}
 limb(c,[[-150,-150],[-200,-170],[-206,-206+Math.sin(t*5)*8]],15,C,5);const b=P('M-170 -120C-170 -190 -90 -196 -20 -190C40 -196 110 -210 150 -190C176 -150 150 -96 100 -90C20 -80 -120 -70 -150 -86Z');sh(c,b,C,7);c.save();c.clip(b);sh(c,'M-170 -96Q0 -60 150 -110V-60H-170Z',L,0);for(const[x,y]of[[-110,-160],[-60,-172],[-80,-136],[-20,-160],[20,-176],[40,-146],[80,-172],[96,-140],[-130,-126]])sh(c,circ(x,y,11,8),D,0);c.restore();sh(c,b,null,7);
 for(const[x,k]of[[-124,4.1],[112,5.6]]){const a=g(x,k);limb(c,[[x,-110],[x-14,-56],[a[0],a[1]-10]],32,C);limb(c,[[x,-120],[x-6,-90]],34,C,0);sh(c,`M${a[0]-20} ${a[1]+2}Q${a[0]-20} ${a[1]-20} ${a[0]+6} ${a[1]-20}Q${a[0]+32} ${a[1]-16} ${a[0]+32} ${a[1]+2}Z`,L,5)}
 c.save();c.translate(168,-196);c.rotate(o.hr||0);sh(c,circ(-34,-52,17,20),D,6);c.save();c.translate(-10,20);c.rotate(j*.6);sh(c,'M-30 -6H72Q84 8 66 22Q20 40 -24 20Z',L,6);if(j>.1)sh(c,'M-20 -4H66L60 8H-10Z','#7A2433',0);c.restore();
 sh(c,'M-64 14C-76 -40 -40 -70 6 -66C40 -64 60 -40 84 -26C98 -14 94 10 78 16Q30 30 -20 28Q-54 34 -64 14Z',C,7);sh(c,'M40 -14Q74 -22 90 -8Q92 10 78 16Q50 24 30 18Z',L,0);sh(c,circ(84,-20,11,8),K,0);sh(c,'M64 14Q66 60 54 78Q42 50 46 18Z','#FFF8E6',5);sh(c,'M82 12Q84 44 76 58Q68 36 68 16Z','#FFF8E6',5);sh(c,circ(-20,-60,17,20),C,6);
 const w=o.scared?18:14;sh(c,circ(16,-28,w),o.scared?'#fff':'#FFE27A',5);sh(c,circ(16+(o.lx??6),-26,o.scared?4:4,o.scared?4:10),K,0);if(!o.scared)sh(c,'M-6 -50L36 -36',null,10);c.restore();c.restore()}
export function fish(c,o={}){const t=o.t||0,w=Math.sin(t*9)*10;c.lineJoin='round';c.lineCap='round';for(const[x,k]of[[-30,0],[40,2]]){const a=[x+Math.sin(t*9+k)*18,-Math.max(0,Math.cos(t*9+k))*12];limb(c,[[x,-46],[x+8,-24],[a[0],a[1]-6]],12,'#3E9C8C')}sh(c,`M-70 -70L-130 ${-110+w}Q-116 ${-70+w} -130 ${-34+w}Z`,'#2F7F73',6);sh(c,'M-90 -70C-50 -130 60 -130 110 -76C70 -26 -40 -26 -90 -70Z','#4FB8A4',7);sh(c,'M-20 -114Q10 -150 40 -112Z','#2F7F73',6);sh(c,circ(66,-84,13),'#fff',5);sh(c,circ(70,-84,6),K,0);sh(c,'M84 -58Q74 -52 64 -58',null,5)}
export function bone(c,s=1){c.save();c.scale(s,s);sh(c,'M-60 -10Q-74 -30 -88 -18Q-98 -4 -84 2Q-98 12 -86 24Q-72 34 -60 14H60Q72 34 86 24Q98 12 84 2Q98 -4 88 -18Q74 -30 60 -10Z','#FFF4DC',6);c.restore()}
export function carcass(c){c.lineCap='round';c.lineJoin='round';sh(c,'M-150 -30Q-40 -90 120 -60',null,22);sh(c,'M-150 -30Q-40 -90 120 -60',null,12,'#FFF4DC');for(let i=0;i<6;i++){const x=-110+i*36,h=90-Math.abs(i-2.5)*8;const d=`M${x} ${-60-i*2}Q${x+46} ${-h-40} ${x+44} -4`;sh(c,d,null,18);sh(c,d,null,9,'#FFF4DC')}c.save();c.translate(170,-44);sh(c,'M-50 0C-54 -40 -10 -52 30 -30Q74 -20 76 4Q60 24 20 20Q-40 30 -50 0Z','#FFF4DC',7);sh(c,circ(-8,-14,12),K,0);sh(c,'M-20 -40Q-50 -90 -14 -110M6 -42Q10 -90 44 -100',null,14);sh(c,'M-20 -40Q-50 -90 -14 -110M6 -42Q10 -90 44 -100',null,6,'#D9C49A');c.restore()}
export function microbe(c,o={}){const t=(o.t||0)+(o.k||0);c.lineJoin='round';c.lineCap='round';c.lineWidth=7;c.strokeStyle=K;for(let i=0;i<3;i++){c.beginPath();for(let k=0;k<9;k++){const x=-48-k*9,y=(i-1)*13+Math.sin(k*.9+t*12+i)*7;k?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}sh(c,'M-20 -30H24Q54 -28 54 0Q54 28 24 30H-20Q-52 28 -52 0Q-52 -28 -20 -30Z',o.col||'#8FD14F',7);sh(c,circ(2,-6,9),'#fff',4);sh(c,circ(30,-6,9),'#fff',4);sh(c,circ(4,-6,4.5),K,0);sh(c,circ(32,-6,4.5),K,0);sh(c,'M4 9Q16 24 30 9Z','#7A2433',4)}
export function helmet(c){c.save();const p=circ(6,-8,142);c.globalAlpha=.2;sh(c,p,'#CFF1FF',0);c.globalAlpha=1;sh(c,p,null,8);sh(c,p,null,3,'#CFF1FF');sh(c,'M-96 -60Q-70 -112 -20 -124',null,13,'rgba(255,255,255,.75)');sh(c,'M-70 112H82Q92 128 82 142H-70Q-80 128 -70 112Z','#C9CED8',7);c.restore()}
export function longHead(c,o={}){const t=o.t||0,G='#7FA06A',D='#66875A',L='#CFE0A8';c.save();c.rotate(o.rot||0);c.lineJoin='round';c.lineCap='round';
 limb(c,[[120,-20],[330,-120],[330,-420],[560,-900]],150,G,6);limb(c,[[205,-40],[400,-140],[392,-430],[620,-880]],22,L,0);
 const lk=o.lick||0;if(lk>0){sh(c,`M-120 40Q-190 ${60+lk*40} ${-190-lk*70} ${70+lk*60}Q${-230-lk*70} ${130+lk*60} ${-170-lk*50} ${140+lk*50}Q-90 ${120+lk*30} -50 60Z`,'#F0788C',7);sh(c,`M-110 60Q-160 ${84+lk*40} ${-190-lk*60} ${104+lk*55}`,null,5,'#C9546A')}
 sh(c,'M-170 28Q-120 74 -20 78Q90 84 150 30L120 -10H-150Z',D,7);
 sh(c,'M-186 20C-226 -10 -214 -70 -160 -78C-120 -84 -96 -76 -70 -96C-30 -150 60 -170 130 -120C190 -70 190 0 140 40C60 34 -80 50 -186 20Z',G,8);
 sh(c,'M-176 14Q-60 44 120 24',null,6);for(const[x,y]of[[-178,-46],[-146,-56]])sh(c,circ(x,y,10,7),K,0);
 for(const[x,y,r]of[[90,-104,12],[122,-76,9],[70,-128,8],[132,-36,10]])sh(c,circ(x,y,r),D,0);
 const e=circ(6,-84,36);sh(c,e,'#fff',7);const b=(t%2.6)>2.42;c.save();c.clip(e);if(b){c.fillStyle=G;c.fillRect(-40,-130,90,100)}else{sh(c,circ(6+(o.lx??-10),-84+(o.ly??12),19),'#3A2415',0);sh(c,circ(-4+(o.lx??-10)+6,-92+(o.ly??12),7),'#fff',0);c.fillStyle=D;c.fillRect(-40,-130,90,18)}c.restore();sh(c,e,null,7);c.restore()}
