// village enneigé, gare, train et lits qui s'accrochent
import * as T from 'three';import {B,R,rr,pick,sign,seed,mk,G as Gp,tex} from './lib.js';import {carB,lamp,mailbox} from './city.js';
const SN='#ffffff',WH='#fff8ec';
// maison à pignon, façade vers +z, base au sol. o.hole : pas de porte (elle est à part)
export function house(b,g,x,z,ry,col,rc,dc,o={}){
 b.at(x,0,z,ry);const w=o.w||7.4,h=o.h||5.6,d=6,dk=new T.Color(col).multiplyScalar(.86).getStyle();
 if(o.hole){b.box(-w/4-.85,0,-d/2,w/2-1.7,h,d,col);b.box(w/4+.85,0,-d/2,w/2-1.7,h,d,col);b.box(0,4.7,-d/2,3.6,h-4.7,d,col);b.box(0,0,-2.6,3.6,4.7,.2,'#ffd9a0',{k:'a'});b.box(0,.0,-1.3,3.6,.12,2.6,'#b8743f')}
 else b.box(0,0,-d/2,w,h,d,col);
 for(let y=.5;y<h;y+=.42)for(const s of(o.hole?[-1,1]:[0]))b.box(s?s*(w/4+.85):0,y,.01,s?w/2-1.7:w,.05,.06,dk);
 for(const s of[-1,1])b.box(s*w/2,0,.03,.3,h,.24,WH);b.box(0,0,.05,o.hole?0.01:w+.1,.4,.2,'#a9a3b0');
 // toit à deux pentes + pignon
 const H=2.7,n=9;for(let i=0;i<n;i++)b.box(0,h+i*H/n,-d/2,w*(1-(i+.2)/n),H/n+.02,d-.1,i%2?col:dk);
 const L=Math.hypot(w/2+.6,H+.4),a=Math.atan2(H+.4,w/2+.6);for(const s of[-1,1]){b.geo(new T.BoxGeometry(L,.26,d+1.1),s*(w/4+.1),h+H/2+.02,-d/2,rc,'m',0,0,-s*a);b.geo(new T.BoxGeometry(L+.1,.3,d+1.25),s*(w/4+.12),h+H/2+.28,-d/2,SN,'m',0,0,-s*a);b.geo(new T.BoxGeometry(L,.3,.14),s*(w/4+.1),h+H/2-.02,.52,WH,'m',0,0,-s*a)}
 b.box(w*.28,h+1.4,-3.6,.9,2.3,.9,'#b5533c');b.box(w*.28,h+3.7,-3.6,1.1,.3,1.1,SN,{r:.1});
 // guirlande lumineuse
 const lc=['#ff4f5e','#ffd23c','#4fc0ff','#6fe06a'];for(const s of[-1,1])for(let i=0;i<8;i++){const u=(i+.5)/8;b.sph(s*(w/2+.5)*(1-u),h-.35+u*(H+.2),.68,.12,lc[i%4],{k:'l'})}
 const wn=(X,Y,W,Hh)=>{b.box(X,Y-.12,.06,W+.34,Hh+.24,.12,WH);b.box(X,Y,.1,W,Hh,.12,'#ffe0a0',{k:'a'});b.box(X,Y,.14,.08,Hh,.1,WH);b.box(X,Y+Hh/2-.04,.14,W,.08,.1,WH);for(const s of[-1,1])b.box(X+s*(W/2+.4),Y-.06,.08,.42,Hh+.12,.1,dc);b.box(X,Y-.42,.26,W+.3,.3,.4,'#8a5535');b.box(X,Y-.14,.26,W+.34,.12,.46,SN,{r:.05})};
 if(!o.hole){b.box(-w*.2,0,.06,1.8,2.9,.12,WH);b.box(-w*.2,0,.1,1.4,2.7,.14,dc);b.sph(-w*.2+.5,1.3,.22,.08,'#ffd257');b.cyl(-w*.2,1.85,.2,.36,.36,.1,'#3f8a4a',{rx:Math.PI/2});b.sph(-w*.2,1.6,.28,.1,'#e8344c');b.box(-w*.2,0,.8,2.2,.2,1.4,'#c9c4cf');b.box(-w*.2,2.95,.5,2.3,.16,1.1,rc);b.box(-w*.2,3.1,.5,2.4,.16,1.2,SN,{r:.06});wn(w*.24,1.3,1.6,1.6);for(const s of[-1,1])wn(s*w*.24,3.75,1.2,1.3)}
 else{for(const s of[-1,1]){wn(s*(w/4+.85),1.3,w/2-3.1,1.7)}b.box(0,h-.2+.5,.12,1.2,1.0,.12,WH);b.box(0,h+.4,.16,.95,.8,.12,'#ffe0a0',{k:'a'})}
}
export function pine(b,x,z,s=1){b.at(x,0,z);b.cyl(0,0,0,.2*s,.26*s,.9*s,'#7a4a30');[[1.55,.7,1.5],[1.25,1.65,1.4],[.9,2.55,1.3],[.52,3.35,1.1]].forEach(([r,y,h],i)=>{b.cyl(0,y*s,0,.18*s,r*s,h*s,['#2f8f5a','#38a065'][i%2],{n:9});b.cyl(0,(y+h*.42)*s,0,.15*s,r*.66*s,h*.62*s,SN,{n:9})})}
const drift=(b,x,z,w,d,h)=>b.sph(x,-.1,z,w,SN,{sy:h/w});
function snowman(b,x,z){b.at(x,0,z);b.sph(0,.6,0,.75,SN);b.sph(0,1.6,0,.55,SN);b.sph(0,2.4,0,.42,SN);b.cyl(0,2.4,.5,.02,.09,.5,'#ff8a2c',{rx:Math.PI/2});for(const s of[-1,1])b.sph(s*.15,2.5,.37,.06,'#1b1518');b.box(0,1.95,0,.95,.2,.95,'#e8344c',{r:.06});b.box(.25,1.4,.48,.2,.6,.1,'#e8344c');b.cyl(0,2.75,0,.5,.5,.07,'#2b2f4a');b.cyl(0,2.8,0,.34,.34,.5,'#2b2f4a');for(const s of[-1,1])b.box(s*.8,1.6,0,.9,.07,.07,'#7a4a30',{rz:s*.5});for(const y of[1.45,1.7])b.sph(0,y,.55,.06,'#1b1518')}
function fence(b,x0,x1,z){b.at(0,0,0);for(let x=x0;x<=x1;x+=.5){b.box(x,0,z,.24,1.05,.1,WH);b.box(x,1.05,z,.26,.1,.14,SN)}for(const y of[.3,.7])b.box((x0+x1)/2,y,z,x1-x0,.12,.07,WH)}
const HC=[['#ff9f8a','#c2453f','#2f7f86'],['#8fd0e8','#3f6fae','#e8584f'],['#ffd97a','#c9702f','#3f8f6a'],['#b8e0a0','#4f8f6f','#e0702f'],['#d8b4f0','#7a5ab0','#ffb02f'],['#ffb8cf','#c24a74','#3f74c9']];
/* jardin devant la maison du héros : façade +z, porte au centre */
export function makeYard(){seed(8);const g=new T.Group(),b=new B();
 b.at(0,0,0);b.box(0,-.3,-10,90,.3,40,SN);b.box(0,-.28,14,90,.3,9,'#7f8796');b.box(0,-.1,8.9,90,.16,1.2,'#dfe3ee');b.box(0,-.02,4.2,2.6,.05,8,'#c8cbd8');for(let i=0;i<7;i++)b.box(rr(-.5,.5),.03,1.2+i*1.1,1.3,.04,.7,'#b4b7c6');
 for(let i=0;i<30;i++)b.box(-44+i*3,-.0,14,1.6,.03,.16,'#ffe08a');
 house(b,g,0,0,0,'#ffcf66','#c9503f','#2f8f9a',{w:9.4,h:6.4,hole:1});b.at(0,0,0);b.box(0,0,.75,3.9,.2,1.5,'#c9c4cf');
 for(const s of[-1,1]){b.box(s*1.75,0,.1,.26,4.75,.3,WH);b.box(s*2.0,0,1.2,.2,4.7,.2,WH)}b.box(0,4.7,.1,3.9,.3,.34,WH);b.box(0,4.75,.8,4.6,.2,1.7,'#c9503f');b.box(0,4.93,.8,4.7,.24,1.8,SN,{r:.1});
 house(b,g,-11,-1,0,...HC[1]);house(b,g,11,-1,0,...HC[5]);house(b,g,-20,-2,0,...HC[3]);house(b,g,20,-2,0,...HC[4]);
 for(const[x,z,s]of[[-6.4,-1.5,1.35],[6.5,-2,1.3],[-15.8,-1,1.2],[15.6,-1,1.3],[-4,-12,2],[5,-12,2.2],[-13,-12,2.1],[14,-12,2]])pine(b,x,z,s);
 fence(b,-13,-2.2,7.6);fence(b,2.2,13,7.6);b.at(0,0,0);for(const[x,z,w,h]of[[-3.6,1.2,1.3,.5],[3.8,1.3,1.5,.6],[-7.5,3,2.2,.5],[7,4,2,.5]])drift(b,x,z,w,1,h);
 snowman(b,4.3,3.4);mailbox(b,-3.2,6.6);g.add(b.build());return g}
/* rue : route le long de z, gare au fond (z=-52) */
export const SZN=-50;
export function makeRoad(){seed(12);const g=new T.Group(),b=new B();
 b.at(0,0,0);b.box(0,-.4,-15,120,.3,120,SN);b.box(0,-.12,-15,8.4,.12,68,'#7f8796');for(const s of[-1,1]){b.box(s*5.1,-.12,-15,1.9,.22,68,'#dfe3ee');b.box(s*4.2,-.12,-15,.2,.26,68,'#f6f7fb')}
 for(let z=-46;z<18;z+=2.6)if(Math.abs(z+4.4)>3)b.box(0,.0,z,.18,.02,1.3,'#ffe08a');for(let i=0;i<7;i++)b.box(-3.6+i*1.2,.0,-4.6,.66,.022,3,'#ffffff');
 for(let i=0;i<50;i++)b.box(rr(-4,4),.0,rr(-46,18),rr(.4,1.4),.016,rr(.3,1),pick(['#e9edf6','#8b93a2']));
 let k=0;for(const z of[14,5.2,-3.6,-12.4,-21.2,-30,-38.8])for(const s of[-1,1]){house(b,g,s*9.6,z+(s>0?-1:0),-s*Math.PI/2,...HC[k++%6],{w:6.8,h:rr(4.8,6)});pine(b,s*7.7,z+4.3+(s>0?-1:0),rr(.75,1.05))}
 for(const z of[9,0,-9,-18,-27,-36])for(const s of[-1,1])lamp(b,s*5.2,z);
 snowman(b,-6.9,-6.6);mailbox(b,6,-7.2,-Math.PI/2);b.at(0,0,0);for(let i=0;i<34;i++)drift(b,(i%2?1:-1)*rr(6.6,7.8),rr(-46,18),rr(.6,1.3),1,rr(.25,.5));
 // guirlandes au-dessus de la rue
 const lc=['#ff4f5e','#ffd23c','#4fc0ff','#6fe06a'];for(const z of[3,-34])for(let i=0;i<15;i++){const u=(i/14)*2-1;b.sph(u*5,3.9+u*u*.75,z,.11,lc[i%4],{k:'l'})}
 // gare
 b.at(0,0,SZN);b.box(-7,0,-3,9.5,6,6,'#ff9d6b');b.box(7,0,-3,9.5,6,6,'#ff9d6b');b.box(0,4.4,-3,5,1.6,6,'#ff9d6b');b.box(0,0,-5.6,5,4.4,.3,'#ffe0a0',{k:'a'});b.box(0,5.9,-3,24.4,.5,7,'#3f7f86');b.box(0,6.35,-3,24.6,.35,7.2,SN,{r:.12});
 b.box(0,6,-1.8,5.4,7,3.6,'#ffb27f');b.box(0,13,-1.8,6.1,.5,4.3,WH);b.cyl(0,13.5,-1.8,.1,4.1,3.4,'#3f7f86',{n:4,ry:Math.PI/4});b.cyl(0,14.7,-1.8,.1,2.7,2.3,SN,{n:4,ry:Math.PI/4});
 for(const s of[-1,1]){b.box(s*2.6,0,.1,.5,4.6,.5,WH);for(let i=0;i<3;i++){const x=s*(4.4+i*2.6);b.box(x,1.2,.06,1.6,2.8,.14,WH);b.box(x,1.35,.1,1.3,2.5,.16,'#ffe0a0',{k:'a'});b.box(x,1.35,.15,.1,2.5,.12,WH)}}b.box(0,4.4,.1,5.7,.4,.5,WH);
 const sg=sign('TRAIN STATION',5.2,.95,'#2f5f8f','#ffffff',{e:.3});sg.position.set(0,5.5,SZN+.62);g.add(sg);b.box(0,4.95,.35,5.5,1.15,.4,WH);
 // horloge : 7 h 50, train à 8 h
 const ct=tex(512,512,(x,W)=>{x.fillStyle='#fffdf4';x.fillRect(0,0,W,W);x.translate(256,256);x.strokeStyle='#1c2430';for(let i=0;i<12;i++){x.save();x.rotate(i*Math.PI/6);x.lineWidth=i%3?14:26;x.beginPath();x.moveTo(0,-226);x.lineTo(0,-186);x.stroke();x.restore()}x.lineCap='round';x.lineWidth=30;x.save();x.rotate(-(10/60)*2*Math.PI-Math.PI/90);x.beginPath();x.moveTo(0,20);x.lineTo(0,-172);x.stroke();x.restore();x.save();x.rotate(7.84*Math.PI/6);x.lineWidth=36;x.beginPath();x.moveTo(0,16);x.lineTo(0,-112);x.stroke();x.restore();x.fillStyle='#e8344c';x.beginPath();x.arc(0,0,26,0,7);x.fill()});
 const cm=new T.Mesh(new T.CircleGeometry(2.05,40),new T.MeshStandardMaterial({map:ct,roughness:.5,emissive:0xffffff,emissiveMap:ct,emissiveIntensity:.25}));cm.position.set(0,9.6,SZN+.26);g.add(cm);b.cyl(0,9.5,.02,2.35,2.35,.36,'#e0a03a',{rx:Math.PI/2,n:40});
 for(let i=0;i<26;i++){const x=-60+i*4.8,z=-66-(i%2)*8;pine(b,x,z,rr(1.8,3))}
 b.at(0,0,0);for(let i=0;i<9;i++){const x=-72+i*18,h=rr(16,28);b.cyl(x,-1,-112,.4,rr(15,20),h,'#9fb8dc',{n:6});b.cyl(x,-1+h*.55,-112,.35,7.6,h*.46,SN,{n:6})}
 g.add(b.build());return g}
/* quai : le train est en z<0, portes au centre, quai vers +z */
export function makePlatform(){seed(3);const g=new T.Group(),b=new B();b.at(0,0,0);
 b.box(0,-.3,5,80,.3,10,'#c9bfd0');for(let x=-39;x<40;x+=2)b.box(x,.0,5,.05,.012,10,'#aaa0b4');for(let z=1;z<10;z+=2)b.box(0,.0,z,80,.012,.05,'#aaa0b4');b.box(0,.0,.42,80,.02,.5,'#ffd23c');b.box(0,-1.3,-2,80,.2,5,'#7a7480');b.box(0,-.4,-20,120,.3,28,SN);
 for(const x of[-7,7.6])lamp(b,x,1.6);snowman(b,-3.4,2.4);b.at(0,0,0);for(let i=0;i<12;i++)pine(b,-33+i*6,-9-(i%3)*3,rr(1.6,2.4));b.at(0,0,0);for(let i=0;i<7;i++)b.cyl(-60+i*20,-1,-60,.4,17,rr(16,24),'#9fb8dc',{n:6});
 for(const x of[-9.5,9.5]){b.at(x,0,4.4);for(let i=0;i<3;i++)b.box(0,.5,-.2+i*.22,2.6,.08,.19,'#b8743f');b.box(0,.8,-.4,2.6,.5,.08,'#b8743f');for(const e of[-1,1])b.box(e*1.1,0,0,.1,.5,.6,'#24303a')}

 g.add(b.build());return g}
export function makeTrainBig(){const g=new T.Group(),b=new B();b.at(0,0,-1.7);const D=3,c='#e8443c';
 // wagon : trou de porte de 2.6 au centre
 for(const s of[-1,1]){for(let k=0;k<2;k++){const x=s*(5.1+k*10.2+(k?.0:0)),w=k?9.6:7.6;b.box(k?s*14.2:x,.1,0,w,3.9,D,c,{r:.12});const X=k?s*14.2:x;b.box(X,1.0,.02,w+.02,.26,D+.03,'#ffe9c0');b.box(X,3.4,.02,w+.02,.2,D+.03,'#ffe9c0');for(let i=-1;i<=1;i++){b.box(X+i*2.35,1.6,D/2-.02,1.9,1.5,.1,WH,{r:.04});b.box(X+i*2.35,1.72,D/2,1.65,1.26,.12,'#ffe6b0',{k:'a'})}b.box(X,-.5,0,w-1,.6,D-.6,'#3a3f52');for(const q of[-1,1])b.cyl(X+q*(w/2-1.4),-.9,D/2-.5,.5,.5,.3,'#2a2e3c',{rx:Math.PI/2})}}
 b.box(0,3.6,0,2.8,.4,D,c);b.box(0,.0,0,2.8,.12,D,'#b8743f');b.box(0,.1,-D/2+.1,2.8,3.6,.12,'#ffe0a8',{k:'a'});b.box(0,3.45,0,2.6,.14,1,'#fff6dc',{k:'l'});b.box(0,4.0,0,38,.34,D-.2,'#f3e3d0',{r:.1});b.box(0,4.3,0,38,.26,D-.4,SN,{r:.1});for(const s of[-1,1])b.box(s*1.36,.1,D/2-.05,.16,3.6,.2,WH);b.box(0,3.62,D/2-.02,2.9,.16,.22,WH);
 g.add(b.build());
 g.dr=[-1,1].map(s=>{const q=new B();q.box(0,0,0,1.28,3.5,.1,'#ffc23c',{r:.04});q.box(0,1.6,.02,.8,1.5,.12,'#cdeeff',{r:.03});q.box(-s*.6,0,.02,.1,3.5,.14,'#2a2e3c');const m=q.build();g.add(m);return m});
 g.doors=k=>g.dr.forEach((m,i)=>m.position.set((i?1:-1)*lp_(.65,1.95,k),.12,-.13));g.doors(1);
 g.lt=mk(g,.3,.2,.12,'#ff3040',0,3.95,-.1,.05);g.lt.material=new T.MeshStandardMaterial({color:'#ff3040',emissive:'#ff3040',emissiveIntensity:.8});return g}
const lp_=(a,b,t)=>a+(b-a)*t;
/* lit : longueur selon +y, dormeur face à +z, matelas en z=0 */
export function makeBed(c){const g=new T.Group(),w=2.05,h=3.3;
 mk(g,w+.16,h,.24,c.wood,0,h/2,-.5,.06);mk(g,w,h-.14,.42,'#fff6ea',0,h/2,-.2,.12);for(let i=0;i<6;i++)mk(g,.12,h-.3,.05,c.st,-w/2+.2+i*(w-.4)/5,h/2,.0,.02);
 mk(g,w+.5,.24,1.5,c.wood,0,h+.06,-.2,.1);mk(g,w+.66,.3,.26,c.wood2,0,h+.06,.5,.1);for(const s of[-1,1])mk(g,.3,.42,.3,c.wood2,s*(w/2+.16),h+.08,.5,.12);
 mk(g,w+.4,.2,.85,c.wood,0,-.06,-.34,.08);for(const s of[-1,1])for(const y of[.15,h-.15])mk(g,.22,.22,.6,c.wood2,s*(w/2-.1),y,-.85,.06);
 g.pil=mk(g,1.75,1.15,.36,'#ffffff',0,1.75,.1,.16);
 const patch=(p,W,H,n,m,z,x0=0,y0=0)=>{for(let i=0;i<n;i++)for(let j=0;j<m;j++)mk(p,W/n-.015,H/m-.015,.08,c.q[(i+j*2)%c.q.length],x0-W/2+(i+.5)*W/n,y0-H/2+(j+.5)*H/m,z,.035)};
 // couverture qui serre la taille
 g.wrap=Gp(g);mk(g.wrap,1.4,.74,1.1,c.q[0],0,.72,.32,.2);patch(g.wrap,1.24,.66,4,2,.86,0,.72);mk(g.wrap,1.46,.12,1.16,'#ffffff',0,1.1,.32,.05);for(const s of[-1,1]){mk(g.wrap,.12,.6,.8,c.q[1],s*.7,.72,.3,.05);const q=mk(g.wrap,.52,.36,.2,c.q[2],s*.17,.8+s*.05,.98,.09);q.rotation.z=s*.35}patch(g.wrap,1.95,.42,5,1,.06,0,.24);
 // couverture étalée (position couchée)
 g.quilt=Gp(g);mk(g.quilt,w+.14,1.75,.66,c.q[0],0,.98,.18,.18);patch(g.quilt,w-.08,1.45,5,4,.5,0,.86);mk(g.quilt,w+.18,.34,.74,'#ffffff',0,1.8,.17,.13);g.quilt.visible=false;return g}
export function makeTicket(){const g=new T.Group();const t=tex(720,360,(x,W,H)=>{x.fillStyle='#ffd23c';x.fillRect(0,0,W,H);x.strokeStyle='#c23a2c';x.lineWidth=16;x.strokeRect(20,20,W-40,H-40);x.fillStyle='#c23a2c';x.textAlign='center';x.font='118px LG';x.fillText('TRAIN',W*.62,160);x.fillText('TICKET',W*.62,290);x.fillRect(62,110,150,120);x.fillRect(84,230,30,30);x.fillRect(160,230,30,30);x.fillStyle='#fff';x.fillRect(80,130,50,50);x.fillRect(144,130,50,50)});
 mk(g,1.3,.65,.05,'#ffd23c',0,0,0,.02);for(const s of[1,-1]){const p=new T.Mesh(new T.PlaneGeometry(1.28,.63),new T.MeshStandardMaterial({map:t,roughness:.5,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.3}));p.position.z=s*.03;p.rotation.y=s>0?0:Math.PI;g.add(p)}return g}
export {carB};
