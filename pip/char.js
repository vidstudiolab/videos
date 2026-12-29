// Pip's shared engine: helpers, Pip himself, captions. Loaded before each episode's scene.js.
// A scene.js must define draw(t): paint the whole 1080x1920 frame for second t, then call captions(t).
// If the scene uses pip({carry:k}), it must define stone(x,y,w,h,k,angle): what Pip carries.
if(!window.stone)window.stone=(x,y,w,h)=>{g.fillStyle='#d9cfc0';rr(x-w/2,y-h/2,w,h,9);g.fill()};
const g=c.getContext('2d'),T=window.TIMING;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ez=x=>{x=cl(x);return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,seg=(t,a,b)=>cl((t-a)/(b-a));
const rnd=i=>{let x=Math.sin(i*127.1+3.7)*43758.5;return x-Math.floor(x)};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mc=(a,b,k)=>{a=hex(a);b=hex(b);return'#'+a.map((v,i)=>Math.round(mix(v,b[i],k)).toString(16).padStart(2,'0')).join('')};
function rr(x,y,w,h,r){g.beginPath();g.roundRect(x,y,w,h,r)}
function pip(x,y,s,d,t,o={}){g.save();g.translate(x,y);g.scale(s*d,s);const w=o.walk?t*15:0,b=o.walk?Math.abs(Math.sin(w))*6:Math.sin(t*3)*1.5;
 g.strokeStyle='#7a2430';g.lineWidth=9;g.lineCap='round';for(const q of[0,Math.PI]){const k=o.walk?Math.sin(w+q)*15:0;g.beginPath();g.moveTo(q?10:-10,-22);g.lineTo((q?12:-12)+k,-2-(o.walk?Math.max(0,Math.cos(w+q))*8:0));g.stroke()}
 g.translate(0,-b);g.rotate(o.lean||0);
 g.fillStyle=o.col||'#ff6b57';g.beginPath();g.moveTo(-44,-18);g.quadraticCurveTo(-40,-70,-14,-112);g.quadraticCurveTo(0,-132,16,-110);g.quadraticCurveTo(40,-70,44,-18);g.quadraticCurveTo(0,-4,-44,-18);g.fill();
 if(!o.col){ g.fillStyle='#ffcf4d';g.beginPath();g.moveTo(-34,-58);g.quadraticCurveTo(0,-42,35,-58);g.lineTo(38,-42);g.quadraticCurveTo(0,-26,-37,-42);g.fill();
 const f=Math.sin(t*9)*8*(o.wind||1);g.beginPath();g.moveTo(-32,-56);g.quadraticCurveTo(-60,-62+f,-84,-50-f);g.lineTo(-80,-34-f);g.quadraticCurveTo(-56,-42+f,-32,-42);g.fill();
}
 const bl=(t%2.7)<.12?.15:1;g.fillStyle='#3a1226';for(const e of[2,22]){g.beginPath();g.ellipse(e,-78,5,8*bl,0,0,7);g.fill()}
 g.strokeStyle='#3a1226';g.lineWidth=4;g.beginPath();if(o.sad)g.arc(12,-56,6,Math.PI*1.15,Math.PI*1.85);else g.arc(12,-68,7,.2,Math.PI-.2);g.stroke();
 g.strokeStyle=o.col?mc(o.col,'#3a1226',.2):'#e2503f';g.lineWidth=10;if(o.carry!=null){g.beginPath();g.moveTo(-30,-46);g.lineTo(-34,-128);g.moveTo(32,-46);g.lineTo(34,-128);g.stroke();stone(0,-148,84,40,o.carry)}else if(o.up){g.beginPath();g.moveTo(32,-46);g.lineTo(62,-96);g.moveTo(-32,-46);g.lineTo(-58,-92);g.stroke()}else{g.beginPath();g.moveTo(-34,-40);g.lineTo(-46,-20);g.moveTo(34,-40);g.lineTo(46,-20);g.stroke()}
 g.restore()}

function captions(t){g.setTransform(1,0,0,1,0,0);
 // captions
 for(const l of T.lines){const ws=l.text.split(' '),ch=[];let b=[];for(const[wi,w]of ws.entries()){b.push(w);if((b.length>=3&&!(b.length==3&&/[.,]$/.test(ws[wi+1]||'')))||/[.,]$/.test(w)){ch.push(b.join(' '));b=[]}}if(b.length)ch.push(b.join(' '));const tot=ch.reduce((m,x)=>m+x.length+2,0);let u=l.start;ch.forEach((x,i)=>{const d=(l.end-l.start)*(x.length+2)/tot,e=i==ch.length-1?l.end+.25:u+d;if(t>=u&&t<e){const p=ez(seg(t,u,u+.1));g.save();g.translate(540,1450);g.scale(.85+.15*p,.85+.15*p);g.font='700 84px F';g.textAlign='center';const mw=g.measureText(x).width;if(mw>880)g.font=`700 ${Math.floor(84*880/mw)}px F`;g.lineJoin='round';g.lineWidth=20;g.strokeStyle='#2a1038';g.strokeText(x,0,0);g.fillStyle='#fff8ea';g.fillText(x,0,0);g.restore()}u+=d})}
}
