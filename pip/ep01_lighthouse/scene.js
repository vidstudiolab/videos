const TX=760,GY=1130,CH=44,N=56;
// stones: position
function st(k){const r=k/4|0,i=[1,2,0,3][k%4],w=250-r*7,sw=w/4;return{x:TX-w/2+sw*(i+.5),y:GY-CH*(r+.5),w:sw-4,h:CH-4,r}}
// landing times
const land=[];land[0]=3.65;land[1]=5.15;land[2]=7.55;for(let k=3;k<36;k++)land[k]=8.5+(k-3)/33*2.4;
const land2=[];land2[2]=14.95;for(let k=3;k<N;k++)land2[k]=15.75+(k-3)/53*1.55;
const LIT=18.35;
function day(t){if(t<3.65)return 0;if(t<5.15)return 1;if(t<7.55)return 2;if(t<8.4)return 3;if(t<11)return Math.round(mix(3,200,seg(t,8.4,11)));if(t<14.95)return 200;if(t<15.7)return 201;return Math.round(mix(201,1000,ez(seg(t,15.7,17.4))))}
function night(t){ if(t<2.1)return 1;if(t<8.4)return .25;if(t<11.2)return .5-.5*Math.cos((t-8.4)/2.8*Math.PI*6+1);if(t<13.7)return 1;if(t<15.7)return .45;if(t<17.4)return .5-.5*Math.cos((t-15.7)/1.7*Math.PI*8+1);return ez(seg(t,17.4,18))*.4+.6}
const storm=t=>t<2.1?1:Math.min(ez(seg(t,11.1,11.6)),1-ez(seg(t,13.2,13.9)));
function stone(x,y,w,h,k,a=0){g.save();g.translate(x,y);g.rotate(a);g.fillStyle=k==0?'#ffb347':['#d9cfc0','#c6bbab','#e6dccd','#b8aea2'][Math.floor(rnd(k)*4)];rr(-w/2,-h/2,w,h,9);g.fill();g.fillStyle='rgba(40,20,60,.16)';rr(-w/2,h/2-10,w,10,6);g.fill();if(k==0){g.strokeStyle='#e2503f';g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(-8,3);g.lineTo(0,-8);g.lineTo(8,3);g.stroke()}g.restore()}
function gull(x,y,t,i){g.save();g.translate(x,y-Math.abs(Math.sin(t*13+i))*16);g.scale(-1.15,1.15);g.fillStyle='#fff';g.beginPath();g.ellipse(0,-34,34,24,-.2,0,7);g.fill();g.beginPath();g.arc(24,-66,18,0,7);g.fill();g.fillStyle='#8fa3b8';g.beginPath();g.ellipse(-8,-36,24,13,-.15,0,7);g.fill();const o=6+Math.abs(Math.sin(t*13+i))*13;g.fillStyle='#ff9f2e';g.beginPath();g.moveTo(38,-70);g.lineTo(66,-66-o);g.lineTo(40,-62);g.fill();g.beginPath();g.moveTo(38,-64);g.lineTo(62,-60+o*.6);g.lineTo(38,-57);g.fill();g.strokeStyle='#3a1226';g.lineWidth=4;g.beginPath();g.arc(27,-69,5,Math.PI,0);g.stroke();g.strokeStyle='#ff9f2e';g.beginPath();g.moveTo(-6,-12);g.lineTo(-6,0);g.moveTo(8,-12);g.lineTo(8,0);g.stroke();g.restore()}
function boat(x,y,s,a,col,lamp){g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);g.strokeStyle='#5b3a2e';g.lineWidth=8;g.beginPath();g.moveTo(0,-20);g.lineTo(0,-150);g.stroke();g.fillStyle=col;g.beginPath();g.moveTo(8,-148);g.quadraticCurveTo(80,-90,74,-38);g.lineTo(8,-34);g.fill();g.fillStyle='#f6ead8';g.beginPath();g.moveTo(-8,-130);g.quadraticCurveTo(-56,-80,-54,-38);g.lineTo(-8,-34);g.fill();g.fillStyle='#8a4b38';g.beginPath();g.moveTo(-86,-24);g.lineTo(88,-24);g.quadraticCurveTo(70,26,40,28);g.lineTo(-44,28);g.quadraticCurveTo(-74,20,-86,-24);g.fill();if(lamp){const q=g.createRadialGradient(0,-156,0,0,-156,70);q.addColorStop(0,'rgba(255,220,120,.9)');q.addColorStop(1,'rgba(255,200,90,0)');g.fillStyle=q;g.fillRect(-70,-226,140,140)}g.restore()}
const wy=(x,t,i,A)=>1250+i*62+Math.sin(x/(150+i*30)+t*(1.4+i*.3)+i*2)*A+Math.sin(x/67-t*2.1+i)*A*.35;
function wave(t,i,A,col){g.fillStyle=col;g.beginPath();g.moveTo(-900,2700);for(let x=-900;x<=2000;x+=20)g.lineTo(x,wy(x,t,i,A));g.lineTo(2000,2700);g.fill();g.strokeStyle='rgba(255,255,255,.28)';g.lineWidth=5;g.beginPath();for(let x=-900;x<=2000;x+=20)g.lineTo(x,wy(x,t,i,A)+3);g.stroke()}
const slope=x=>x<430?mix(1300,1130,ez(seg(x,250,430))):1130;
// camera keys: t,x,y,zoom
const K=[[0,150,1160,1.75],[1.9,130,1190,1.95],[2.35,520,1040,1.75],[3.9,650,1020,1.7],[5.4,640,1010,1.6],[5.9,700,1010,1.42],[8.0,700,1000,1.4],[8.8,600,900,1.08],[11.2,560,880,1.0],[13.2,560,900,1.02],[14,680,1030,1.9],[15.5,690,1020,1.85],[16.1,600,860,1.05],[17.4,600,800,1.0],[18.1,740,560,1.75],[19.1,740,560,1.7],[19.8,480,860,.86],[21.4,480,860,.88],[22.2,760,520,1.7],[23.6,760,1040,2.1],[26.3,760,1075,2.5]];
function cam(t){let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[i],b=K[i+1],k=ez(seg(t,a[0],b[0]));return[1,2,3].map(j=>mix(a[j],b[j],k))}
function draw(t){const n=night(t),s=storm(t),A=mix(9,34,s);g.setTransform(1,0,0,1,0,0);
 const G=g.createLinearGradient(0,0,0,1300);G.addColorStop(0,mc(mc('#5cc4c9','#1b1746',n),'#17202f',s*.8));G.addColorStop(1,mc(mc('#ffd9a0','#6a3b78',n),'#43546b',s*.8));g.fillStyle=G;g.fillRect(0,0,1080,1920);
 let[cx,cy,z]=cam(t);const fl=[11.75,12.5].some(q=>t>q&&t<q+.12)||(t>.08&&t<.16)||(t>.95&&t<1.05);if(s>.5){cx+=Math.sin(t*47)*5;cy+=Math.sin(t*39)*5}
 for(let i=0;i<60;i++){g.globalAlpha=n*(1-s)*(.4+.6*Math.abs(Math.sin(t*2+i)));g.fillStyle='#fff6dd';g.beginPath();g.arc(rnd(i)*1080,rnd(i+99)*1100,1.5+rnd(i+7)*3,0,7);g.fill()}g.globalAlpha=1;
 g.setTransform(z,0,0,z,540-cx*z,900-cy*z);
 // clouds
 for(let i=0;i<7;i++){const x=((i*330+t*(30+s*160))%2300)-600,y=560+rnd(i)*330;g.fillStyle=s>.3?`rgba(30,38,58,${.55*s})`:`rgba(255,245,230,${.35*(1-n*.6)})`;g.beginPath();for(const q of[[-60,0,48],[0,-24,66],[66,0,50]]){g.moveTo(x+q[0]+q[2],y+q[1]);g.arc(x+q[0],y+q[1],q[2],0,Math.PI*2)}g.fill()}
 const lit=ez(seg(t,LIT,LIT+.5)),topY=GY-CH*14;
 wave(t,0,A,mc('#2e9ca6','#263a7a',n));
 if(t<2.2){const k=seg(t,1.0,2.0),x=100+t*30;boat(x,wy(x,t,1,A)-10+k*k*230,1.15,Math.sin(t*5)*.28+k*1.5,'#4fb8a8')}
 if(t>19.2){[[-330,.6,'#4fb8a8'],[-120,.75,'#ff6b57'],[60,.9,'#ffcf4d'],[-520,.8,'#9d7be0']].forEach((b,i)=>{const x=b[0]+(t-19.2)*75;boat(x,wy(x,t,1,A)+(i%2)*26,b[1],Math.sin(t*2+i)*.06,b[2],1)})}
 wave(t,1,A,mc('#1f8492','#1e2d66',n));
 if(t<2.1){const k=seg(t,.75,1.9),x=mix(-520,240,k),h=330*Math.sin(Math.min(1,k*1.25)*Math.PI*.8);g.fillStyle='#17386b';g.beginPath();g.moveTo(x-420,1420);g.bezierCurveTo(x-180,1400,x-130,1250-h*1.2,x+90,1250-h);g.bezierCurveTo(x+10,1250-h*.75,x+20,1330,x+190,1420);g.fill();g.strokeStyle='#e9f6ff';g.lineWidth=16;g.lineCap='round';g.beginPath();g.moveTo(x-130,1275-h*.55);g.quadraticCurveTo(x-60,1250-h*1.08,x+90,1250-h);g.stroke();for(let i=0;i<16;i++){g.fillStyle='rgba(235,248,255,.9)';g.beginPath();g.arc(x+80+rnd(i)*150*k+i*4,1250-h+Math.sin(t*9+i)*26+rnd(i+5)*110,5+rnd(i+3)*10,0,7);g.fill()}}
 // beam behind tower
 if(lit>0){const a=Math.sin((t-LIT)*1.1)*.16+Math.PI-.0;for(const d of[a-.13,]){const q=g.createLinearGradient(TX,topY-50,TX-1300,topY);q.addColorStop(0,`rgba(255,225,130,${.62*lit})`);q.addColorStop(1,'rgba(255,225,130,0)');g.fillStyle=q;g.beginPath();g.moveTo(TX,topY-50);g.lineTo(TX+Math.cos(d-.1)*1500,topY-50+Math.sin(d-.1)*1500);g.lineTo(TX+Math.cos(d+.1)*1500,topY-50+Math.sin(d+.1)*1500);g.fill()}}
 // cliff
 g.fillStyle=mc('#7d5a6b','#3b2450',n);g.beginPath();g.moveTo(200,2700);g.lineTo(235,1310);for(let x=250;x<=430;x+=10)g.lineTo(x,slope(x));g.lineTo(2000,1130);g.lineTo(2000,2700);g.fill();
 g.fillStyle=mc('#8fc06a','#3f6a6b',n);g.beginPath();g.moveTo(232,1316);for(let x=250;x<=430;x+=10)g.lineTo(x,slope(x)-6);g.lineTo(2000,1124);g.lineTo(2000,1160);for(let x=2000;x>=430;x-=40)g.lineTo(x,1152+(x/40%2)*12);g.lineTo(250,1330);g.fill();
 g.fillStyle='rgba(20,8,40,.16)';for(let i=0;i<12;i++){rr(380+rnd(i)*640,1210+rnd(i+20)*420,60+rnd(i+4)*70,22,11);g.fill()}
 // stones
 for(let k=0;k<N;k++){const p=st(k);let L=land[k],vis=false,x=p.x,y=p.y,a=0;
  if(k<2){vis=t>=L}
  else if(L&&t<13.9){const f=11.65+(1-k/36)*.9;if(t<f){const q=seg(t,L-.16,L);vis=t>=(k<3?L:L-.16);if(k>2)y-=(1-q*q)*150}else{const d=t-f;x-=d*(420+rnd(k)*500);y+=-d*(260+rnd(k+9)*260)+d*d*900;a=d*(4+rnd(k)*7);vis=y<1700}}
  if(t>=13.9&&k>=2){L=land2[k];if(k==2)vis=t>=L;else{const q=seg(t,L-.14,L);vis=t>=L-.14;y-=(1-q*q)*150}}
  if(vis)stone(x,y,p.w,p.h,k,a)}
 // lantern room
 const lr=ez(seg(t,17.35,17.65));if(lr>0){g.save();g.translate(TX,topY);g.scale(1,lr);g.fillStyle='#7a2430';rr(-100,-14,200,18,6);g.fill();g.fillStyle=lit?'#ffe9a8':'#54608a';rr(-52,-100,104,88,8);g.fill();g.strokeStyle='#7a2430';g.lineWidth=7;for(const x of[-52,0,52]){g.beginPath();g.moveTo(x,-100);g.lineTo(x,-12);g.stroke()}g.fillStyle='#ff6b57';g.beginPath();g.moveTo(-74,-98);g.quadraticCurveTo(0,-190,74,-98);g.fill();g.restore()}
 if(lit>0){const R=330+Math.sin(t*14)*10+(1-lit)*300,q=g.createRadialGradient(TX,topY-55,0,TX,topY-55,R);q.addColorStop(0,`rgba(255,240,180,${.95*lit})`);q.addColorStop(.25,`rgba(255,205,100,${.45*lit})`);q.addColorStop(1,'rgba(255,190,80,0)');g.fillStyle=q;g.fillRect(TX-700,topY-755,1400,1400)}
 if(t>23){const q0=st(0),a=ez(seg(t,23.2,24.2))*(.75+.25*Math.sin(t*5)),q=g.createRadialGradient(q0.x,q0.y,0,q0.x,q0.y,150);q.addColorStop(0,`rgba(255,200,90,${.75*a})`);q.addColorStop(1,'rgba(255,200,90,0)');g.fillStyle=q;g.fillRect(q0.x-150,q0.y-150,300,300);stone(q0.x,q0.y,q0.w*(1+.12*a),q0.h*(1+.12*a),0)}
 // pip
 if(t>=2&&t<3.65){const x=mix(300,590,seg(t,2,3.5));pip(x,slope(x),1,1,t,{walk:t<3.5,carry:0,lean:.08})}
 else if(t>=3.65&&t<5.15){const k=t-3.65;if(k<.45)pip(590,1130,1,1,t,{});else{const x=mix(430,590,seg(t,4.1,5));pip(x,1130,1,1,t,{walk:t<5,carry:1,lean:.08})}}
 else if(t>=5.15&&t<7.55){if(t<6.1)pip(590,1130,1,t<5.5?1:-1,t,{sad:t>5.8});else{const x=mix(480,590,seg(t,6.3,7.3));pip(x,1130,1,1,t,{walk:t<7.3,carry:2,lean:.08})}}
 else if(t>=7.55&&t<11.1){const w=Math.abs(((t*1.6)%2)-1),d=((t*1.6)%2)<1?-1:1;pip(mix(470,590,w),1130,1,d,t*1.8,{walk:1,carry:d>0?5:null})}
 else if(t>=11.1&&t<13.7)pip(960,1130,1,-1,t,{sad:1,wind:2.4,lean:-.14+Math.sin(t*20)*.03});
 else if(t>=13.7&&t<15.7){const x=mix(480,590,seg(t,14.1,14.8));pip(x,1130,1,1,t,t<14.1?{sad:1}:t<14.95?{walk:t<14.8,carry:2,lean:.06}:{})}
 else if(t>=15.7&&t<17.3){const w=Math.abs(((t*2.4)%2)-1),d=((t*2.4)%2)<1?-1:1;pip(mix(470,590,w),1130,1,d,t*2.2,{walk:1,carry:d>0?7:null})}
 else if(t>=17.3){const k=ez(seg(t,17.3,18.1));const y=mix(1130,topY-12,k);pip(TX-98,y,.8,1,t,{walk:t<18.1,up:t>LIT-.1})}
 if(t>5.55&&t<8.3){for(let i=0;i<3;i++){const off=(1-ez(seg(t,5.55+i*.08,5.85+i*.08)))*-400-ez(seg(t,7.7,8.2))*700;gull(870+i*84-off*1,1130+off*.6,t,i*1.7)}}
 wave(t,3,A,mc('#166a7c','#16214f',n));
 // rain
 if(s>.05){g.setTransform(1,0,0,1,0,0);g.strokeStyle=`rgba(200,225,255,${.38*s})`;g.lineWidth=4;g.beginPath();for(let i=0;i<110;i++){const y=(rnd(i)*2100+t*2600)%2100-90,x=(rnd(i+50)*1500-t*700*.5+9000)%1500-100;g.moveTo(x,y);g.lineTo(x-22,y+75)}g.stroke()}
 g.setTransform(1,0,0,1,0,0);if(fl){g.fillStyle='rgba(235,240,255,.5)';g.fillRect(0,0,1080,1920)}
 // counter in the sky disc
 const da=t<3.3?ez(seg(t,2.3,2.7)):1-ez(seg(t,19.1,19.6));if(da>0){const d=day(t),pop=[3.65,5.15,7.55,14.95].reduce((m,q)=>t>=q?Math.max(m,1-seg(t,q,q+.3)):m,0),X=245,Y=330;g.save();g.globalAlpha=da;g.translate(X,Y);g.scale(1+pop*.14,1+pop*.14);g.fillStyle=mc('#ffcf4d','#f3ead6',n);g.beginPath();g.arc(0,0,138,0,7);g.fill();g.fillStyle='#3a1640';g.textAlign='center';g.font='700 40px F';g.fillText('DAY',0,-42);g.font=`700 ${d>999?96:116}px F`;g.fillText(d,0,58);g.restore()}
 captions(t)
}
