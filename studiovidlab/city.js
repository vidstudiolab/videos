import * as T from 'three';import {B,R,rr,pick,sign,seed,tex} from './lib.js';
const TRIM=['#f2e8d5','#e9dcc4','#f6f0e4'],GL='#8fb7cf',GD='#5f8298';
const WALLC=['#b5533c','#8a4a3a','#c9875a','#d9b382','#7f8f9f','#a86b55','#6f7f6a','#c4a27a'];
export function win(b,x,y,w,h,z,tr,o={}){
 b.box(x,y-.08,z,w+.24,h+.16,.1,tr);const lit=o.lit??R()<.55;b.box(x,y,z+.03,w,h,.1,lit?'#a9c6d6':GD,{k:lit?'a':'b'});
 b.box(x,y,z+.06,.06,h,.09,tr);b.box(x,y+h/2-.03,z+.06,w,.06,.09,tr);b.box(x,y-.16,z+.08,w+.4,.1,.28,tr);
 if(!lit||R()<.5){const c=pick(['#f4d9a8','#e8a5a0','#c5d8e8']);b.box(x-w/2+.13,y+.03,z+.055,.2,h-.06,.09,c);b.box(x+w/2-.13,y+.03,z+.055,.2,h-.06,.09,c)}
 if(o.shut)for(const s of[-1,1]){b.box(x+s*(w/2+.32),y-.05,z+.03,.36,h+.1,.09,o.shut);for(let i=0;i<5;i++)b.box(x+s*(w/2+.32),y+.12+i*(h/5),z+.07,.28,.05,.06,'#ffffff22'.slice(0,7))}
 if(o.box){b.box(x,y-.34,z+.24,w+.1,.24,.34,'#7a4a30');for(let i=0;i<5;i++)b.sph(x-w/2+.1+i*(w/4.6),y-.04,z+.26,.14,pick(['#ff7a59','#ffd257','#e8486b','#5f9e4e','#5f9e4e']))}
 if(o.ac){b.box(x,y-.02,z+.3,w*.7,.42,.5,'#d7d9dc');for(let i=0;i<3;i++)b.box(x,y+.06+i*.11,z+.56,w*.55,.04,.02,'#8c9299')}}
export function building(b,G,sd,z,w,fl,col,type,o={}){
 const s=sd,x=s*8;b.at(x,0.15,z,-s*Math.PI/2);const tr=pick(TRIM),H=3.7+fl*3.1,D=8;
 b.box(0,3.7,-D/2,w-.06,fl*3.1,D,col);b.box(0,0,-D/2,w-.06,3.7,D-.1,o.gcol||col);
 // brick texture : scattered bricks
 const dk=new T.Color(col).multiplyScalar(.84).getStyle(),lt=new T.Color(col).multiplyScalar(1.12).getStyle();
 for(let i=0;i<w*fl*3;i++)b.box(rr(-w/2+.3,w/2-.3),3.8+rr(0,fl*3.1-.4),0,.34,.13,.05,R()<.5?dk:lt);
 for(const e of[-1,1])for(let y=0;y<H-.5;y+=.9)b.box(e*(w/2-.17),y,0,.34,.42,.12,tr);
 b.box(0,H,.05,w+.1,.34,.6,tr);b.box(0,H+.34,-.1,w-.1,.4,.4,col);for(let i=0;i<w*1.6;i++)b.box(-w/2+.35+i*.62,H-.22,.16,.2,.24,.3,tr);b.box(0,3.55,.1,w,.22,.34,tr);
 const n=Math.max(2,Math.floor(w/2.1)),shut=R()<.4?pick(['#2f6b5c','#35557f','#8c3b3b']):null;
 for(let f=0;f<fl;f++)for(let i=0;i<n;i++){const wx=(i-(n-1)/2)*(w/n),y=4.55+f*3.1;win(b,wx,y,shut?.95:1.15,1.7,.0,tr,{shut:type==='fire'?null:shut,box:R()<.33,ac:type==='fire'&&R()<.3})
  if(type==='balc'&&f%2===0&&i%2===0){b.box(wx,y-.35,.6,1.9,.12,1.1,'#5a5560');for(let k=0;k<8;k++)b.box(wx-.9+k*.257,y-.25,1.12,.05,.75,.05,'#2e2c36');b.box(wx,y+.5,1.12,1.95,.08,.08,'#2e2c36');b.sph(wx+.6,y+.1,.8,.28,'#4d8a45')}}
 if(type==='fire'){for(let f=0;f<fl;f++){const y=4.3+f*3.1;b.box(0,y,.62,w*.62,.08,1.05,'#2f3440');for(let k=0;k<12;k++)b.box(-w*.3+k*w*.6/11,y,1.12,.045,.85,.045,'#2f3440');b.box(0,y+.85,1.12,w*.62,.06,.06,'#2f3440');b.box(0,y+.45,1.12,w*.62,.05,.05,'#2f3440');if(f<fl-1){b.box((f%2?1:-1)*.2,y+1.4,.75,.1,3.6,.1,'#2f3440',{rz:(f%2?1:-1)*.7});b.box((f%2?1:-1)*.2,y+1.4,1.0,.1,3.6,.1,'#2f3440',{rz:(f%2?1:-1)*.7})}}}
 // roof
 const q=R();if(q<.45){b.cyl(w*.15,H+1.5,-3,1.1,1.1,2,'#8a5a3a');b.cyl(w*.15,H+3.5,-3,.1,1.25,.9,'#5b4636');for(const a of[-1,1])for(const c of[-1,1])b.box(w*.15+a*.7,H+.3,-3+c*.7,.12,1.3,.12,'#4a4038')}
 else if(q<.8){b.box(-w*.2,H+.3,-2,.8,1.5,.8,dk);b.box(-w*.2,H+1.8,-2,.95,.2,.95,tr)}
 // ground floor
 if(o.shop){const c=o.c1||'#c23b3b',ww=w-2.6;
  b.box(0,0,.04,w-.5,3.3,.2,o.front||'#3b4a5c');b.box(-.75,.62,.12,ww,2.05,.1,'#ffe2b0',{k:'a'});b.box(-.75,.42,.35,ww+.2,.2,.62,tr);
  for(let i=0;i<ww*2.2;i++){const px=-.75-ww/2+.25+i*.45,h=rr(.25,.7);if(o.shop==='BAKERY')b.sph(px,.8,.4,.17,pick(['#d99a4e','#e8b46a','#b8733a']),{sy:.7});else if(o.shop==='FLOWERS'){b.cyl(px,.62,.42,.14,.1,.3,'#a85f3c');b.sph(px,1.08,.42,.2,pick(['#ff6f91','#ffd257','#b678e0','#ff8a4c']))}else b.box(px,.62,.36,.3,h,.24,pick(['#e8584f','#3f7fb5','#f2b63d','#56976a','#8e5ea8']))}
  for(let k=0;k<=3;k++)b.box(-.75-ww/2+k*ww/3,.55,.24,.09,2.2,.12,tr);b.box(-.75,2.62,.24,ww+.1,.1,.12,tr);
  b.box(w/2-1.05,0,.14,1.15,2.6,.12,c);b.box(w/2-1.05,1,.2,.75,1.3,.08,'#ffe2b0',{k:'a'});b.sph(w/2-.62,1.05,.28,.06,'#f2c14e');
  const ns=Math.round((w-.6)/.5);for(let i=0;i<ns;i++)b.box(-(w-.6)/2+.25+i*(w-.6)/ns,2.68,.6,(w-.6)/ns,.08,.95,i%2?'#fbf4e6':c,{rx:.42});
  for(let i=0;i<ns;i++)b.box(-(w-.6)/2+.25+i*(w-.6)/ns,2.3,1.04,(w-.6)/ns,.26,.05,i%2?'#fbf4e6':c);
  const g=sign(o.shop,Math.min(w-1.2,4.6),.72,c,'#fff6dc',{e:.25});const a=new T.Group();a.position.set(x,0.15,z);a.rotation.y=-s*Math.PI/2;g.position.set(0,3.55,.62);a.add(g);G.add(a);b.box(0,3.16,.5,Math.min(w-1,4.8),.82,.2,c);
  // blade sign visible from the street
  const g2=sign(o.shop,1.5,.55,c,'#fff6dc',{e:.25}),g3=g2.clone();g2.rotation.y=Math.PI/2;g2.position.set(-w/2+.4,4.3,1.0);g3.rotation.y=-Math.PI/2;g3.position.set(-w/2+.32,4.3,1.0);a.add(g2,g3);b.box(-w/2+.36,4.0,1.0,.06,.62,1.56,'#2e2c36')}
 else{for(let i=0;i<6;i++)b.box(w*.2,i*.17,1.75-i*.3,1.8,.17,.36,tr);b.box(w*.2,0,.12,1.8,1.02,.4,tr);const dy=1.02;b.box(w*.2,dy,.05,1.5,2.35,.16,tr);b.box(w*.2,dy,.12,1.1,2.1,.14,pick(['#2c5f8a','#a83a3a','#2f6b4f','#e0a03a']));b.box(w*.2,dy+1.5,.18,.7,.35,.1,'#ffe2b0',{k:'a'});b.sph(w*.2+.4,dy+1,.24,.06,'#f2c14e');
  for(const e of[-1,1]){b.box(w*.2+e*.98,.1,1.75,.14,1.15,.14,'#2e2c36');b.box(w*.2+e*.98,.95,1.0,.09,.09,1.75,'#2e2c36',{rx:.5});b.cyl(w*.2+e*1.25,0,.7,.26,.2,.45,'#a85f3c');b.sph(w*.2+e*1.25,.68,.7,.34,'#4d8a45')}
  win(b,-w*.24,1.1,1.3,1.8,.02,tr,{box:true});b.box(w*.2+.95,2.4,.25,.2,.32,.2,'#ffe9b8',{k:'l'})}}
export function tree(b,x,z,c,h=1){b.at(x,.15,z);b.box(0,0,0,1.3,.04,1.3,'#6b4a34');b.cyl(0,0,0,.13,.19,2.6*h,'#6d4a35');b.box(.25,2.1*h,0,.1,.9,.1,'#6d4a35',{rz:-.6});for(const[a,y,d,r]of[[0,3.5,0,1.15],[.7,3.1,.3,.8],[-.7,3.2,-.2,.85],[.1,4.2,-.2,.85],[-.2,3.1,.6,.75]])b.box(a,y*h-r*.7,d,r*1.5,r*1.3,r*1.5,new T.Color(c).multiplyScalar(rr(.88,1.12)).getStyle(),{r:.28,ry:rr(0,1)});for(let i=0;i<14;i++)b.box(rr(-1.6,1.6),0,rr(-1.6,1.6),.16,.03,.12,c,{ry:rr(0,3)})}
export function lamp(b,x,z){b.at(x,.15,z);const s=x>0?-1:1;b.cyl(0,0,0,.16,.2,.5,'#24303a');b.cyl(0,.5,0,.07,.08,3.6,'#24303a');b.box(s*.35,4.05,0,.9,.09,.09,'#24303a');b.box(s*.75,3.5,0,.36,.46,.36,'#fff1cc',{k:'l',r:.08});b.box(s*.75,3.96,0,.46,.1,.46,'#24303a')}
export function bench(b,x,z,ry){b.at(x,.15,z,ry);for(let i=0;i<3;i++)b.box(0,.5,-.2+i*.22,2.6,.08,.19,'#b8743f');for(let i=0;i<3;i++)b.box(0,.78+i*.22,-.38-i*.03,2.6,.17,.07,'#b8743f');for(const e of[-1,1]){b.box(e*1.1,0,0,.1,.5,.6,'#24303a');b.box(e*1.1,.5,-.44,.1,.95,.08,'#24303a')}}
export function mailbox(b,x,z,ry=0){b.at(x,.15,z,ry);b.box(0,.25,0,.95,1.15,.8,'#2b5fae',{r:.05});b.cyl(0,.99,0,.4,.4,.95,'#2b5fae',{rz:Math.PI/2,n:18});b.box(0,1.28,.42,.7,.1,.06,'#16335f');b.box(0,.75,.41,.4,.28,.03,'#f3f0e6');for(const a of[-1,1])for(const c of[-1,1])b.box(a*.38,0,c*.3,.12,.3,.12,'#1d4480')}
export function carB(col,taxi){const b=new B();b.box(0,.28,0,1.75,.62,3.9,col,{r:.16});b.box(0,.82,-.15,1.55,.62,2.1,col,{r:.16});b.box(0,.9,-.15,1.6,.42,1.7,'#3d5566');b.box(0,.9,-.15,1.38,.42,2.16,'#3d5566');for(const s of[-1,1]){b.box(s*.58,.55,1.94,.34,.2,.06,'#fff3c8',{k:'l'});b.box(s*.6,.55,-1.94,.3,.18,.06,'#d8322e');for(const z of[-1.2,1.2]){b.cyl(s*.86,.0,z,.36,.36,.22,'#23232a',{rz:Math.PI/2});b.cyl(s*.93,.2,z,.17,.17,.14,'#c9ccd2',{rz:Math.PI/2})}}b.box(0,.3,1.97,1.6,.14,.08,'#d9dbe0');b.box(0,.3,-1.97,1.6,.14,.08,'#d9dbe0');if(taxi){b.box(0,1.42,-.1,.55,.2,.24,'#fff3c8',{k:'l'});for(let i=0;i<9;i++)for(const s of[-1,1])b.box(s*.88,.62,-1.6+i*.4,.02,.13,.2,'#222')}return b.build()}
export function makeStreet(){
 seed(77);const G=new T.Group(),b=new B();
 b.at(0,0,0);b.box(0,-.2,-30,9,.2,150,'#6a6f80');for(const s of[-1,1]){b.box(s*6.3,-.2,-30,3.6,.35,150,'#c9c0b2');b.box(s*4.55,-.2,-30,.16,.36,150,'#e2dbcd');for(let z=-100;z<40;z+=1.8)b.box(s*6.3,.14,z,3.4,.014,.04,'#a59c8f');b.box(s*6.3,.14,-30,.04,.014,150,'#a59c8f')}
 for(let z=-100;z<42;z+=3)b.box(0,-.01,z,.14,.02,1.5,'#f3d34f');
 for(const z0 of[-7,-34])for(let i=0;i<8;i++)b.box(-3.85+i*1.1,-.012,z0,.62,.024,2.6,'#f1efe8');
 for(let i=0;i<60;i++)b.box(rr(-4,4),-.012,rr(-60,20),rr(.3,1.1),.014,rr(.2,.9),pick(['#50545f','#60646f']));for(const z of[-3,-19])b.cyl(1.8,-.02,z,.42,.42,.035,'#42454f');
 // buildings
 const right=[['BOOKS',7,3,'#6f7f6a','#2f6b4f'],[null,6.4,4,'#b5533c'],['BAKERY',7,3,'#d9b382','#c96a3a'],[null,6.4,3,'#8a4a3a'],['TOYS',6.6,4,'#7f8f9f','#d1495b'],[null,6.2,3,'#c9875a'],[null,6.4,5,'#a86b55'],['CINEMA',8,3,'#c4a27a','#7a3b8c'],[null,6.4,4,'#b5533c'],[null,7,5,'#7f8f9f']];
 const left=[[null,6.4,3,'#c9875a'],['PIZZA',7,4,'#a86b55','#c8372d'],['CAFE',7.4,3,'#c4a27a','#2c6e63'],[null,6.4,5,'#7f8f9f'],['FLOWERS',6.4,3,'#b5533c','#b0528f'],[null,6.4,4,'#d9b382'],['DINER',7,3,'#6f7f6a','#2c5f8a'],[null,6.4,5,'#8a4a3a'],[null,6.6,4,'#c9875a'],[null,7,3,'#a86b55']];
 for(const[s,A]of[[1,right],[-1,left]]){let z=13;A.forEach(([shop,w,fl,col,c1],i)=>{const zz=z-w/2;building(b,G,s,zz,w,fl,col,shop?(i%2?'fire':'balc'):pick(['fire','balc','plain']),shop?{shop,c1}:{});z-=w})}
 {const E=[[1,29.4,7,4,'#a86b55','fire'],[1,22.4,7,3,'#c4a27a','balc'],[1,16.2,6.4,5,'#7f8f9f','fire'],[-1,29.4,7,3,'#b5533c','balc'],[-1,22.4,7,5,'#d9b382','fire'],[-1,16.2,6.4,4,'#8a4a3a','plain']];for(const[sd,z,w,f,cl,ty]of E)building(b,G,sd,z,w,f,cl,ty);b.at(0,0,0);for(let i=0;i<5;i++){const x=-18+i*9,h=rr(12,17);b.box(x,0,46,8.8,h,6,['#b5533c','#c9875a','#7f8f9f','#a86b55','#d9b382'][i]);b.box(x,h,46,9,.5,6.4,'#f2e8d5');for(let y=2;y<h-2;y+=3)for(let k=-1;k<=1;k++)b.box(x+k*2.6,y,42.95,1.3,1.8,.1,'#a9c6d6',{k:R()<.5?'a':'b'})}}
 const tc=['#e8892f','#d9602c','#f0b03a','#c94f32','#e39a35'];[[-5.2,3.5],[-5.2,-11.6],[-5.2,-19],[-5.2,-27],[-5.2,-41],[5.2,-17.5],[5.2,-25.5],[5.2,-40],[5.2,9.5],[5.2,20],[-5.2,18]].forEach(([x,z],i)=>tree(b,x,z,tc[i%5],rr(.95,1.15)));
 for(const z of[6,-5,-14.5,-23,-31,-45])for(const s of[-1,1])lamp(b,s*4.95,z-(s>0?0:1.2));
 bench(b,6.9,-13.6,-Math.PI/2);bench(b,-6.9,-22,Math.PI/2);mailbox(b,5.2,-16.2,-Math.PI/2);
 // hydrant, bins, bikes, newspaper box, signs
 for(const[x,z]of[[5,-19.2],[-5,-16]]){b.at(x,.15,z);b.cyl(0,0,0,.17,.2,.62,'#d8322e');b.sph(0,.64,0,.18,'#d8322e');b.cyl(0,.32,0,.08,.08,.56,'#f2c14e',{rz:Math.PI/2})}
 for(const[x,z]of[[-5.1,-8.3],[5.1,-28]]){b.at(x,.15,z);b.cyl(0,0,0,.3,.25,.9,'#3d6b52');b.cyl(0,.9,0,.33,.33,.08,'#2a4a39')}
 b.at(-5,.15,-6.2);b.box(0,.3,0,.6,.9,.5,'#e0a03a',{r:.05});b.box(0,.6,.26,.4,.4,.04,'#f5efe2');
 for(const[x,z]of[[-4.95,-9]]){b.at(x,.15,z);b.cyl(0,0,0,.05,.05,3,'#8c9299');b.box(0,2.4,.05,.75,.75,.06,'#f2c14e',{rz:Math.PI/4})}
 // traffic light
 b.at(4.9,.15,-32);b.cyl(0,0,0,.09,.11,5,'#24303a');b.box(-1.6,4.8,0,3.4,.1,.1,'#24303a');b.box(-2.6,3.9,0,.4,1.1,.35,'#24303a');b.sph(-2.6,4.75,.18,.13,'#e8382e',{k:'m'});b.sph(-2.6,4.45,.18,.13,'#f2c14e');b.sph(-2.6,4.15,.18,.13,'#3fbf6b',{k:'l'});
 // hot-dog cart
 b.at(5.6,.15,-20.5,-Math.PI/2);b.box(0,.45,0,1.7,.8,.9,'#e8e4da',{r:.05});b.box(0,.7,.46,1.5,.3,.03,'#d8322e');b.cyl(-.6,0,.3,.26,.26,.1,'#23232a',{rx:Math.PI/2});b.cyl(0,1.2,0,.04,.04,1.4,'#8c9299');b.cyl(0,2.5,0,.05,1.3,.45,'#e8382e',{n:8});b.cyl(0,2.46,0,1.0,1.32,.1,'#fbf4e6',{n:8});
 // café terrace
 for(const z of[-9.2,-11.4,-3.1]){b.at(-6.1,.15,z);b.cyl(0,0,0,.35,.4,.06,'#24303a');b.cyl(0,0,0,.05,.05,.95,'#24303a');b.cyl(0,.95,0,.62,.62,.07,'#f4ead6',{n:24})}
 // elevated train line and far skyline
 b.at(0,0,-62);for(const x of[-14,-5.5,5.5,14])b.box(x,0,0,.7,7,.9,'#3f6b66');b.box(0,7,0,60,.6,3.6,'#3f6b66');b.box(0,7.6,1.7,60,.7,.12,'#4f8580');for(let i=-20;i<20;i++)b.box(i*1.4,6.4,1.7,.12,.7,.1,'#355a56',{rz:.7});
 b.at(0,0,0);for(let i=0;i<40;i++){const row=i%2,x=-62+Math.floor(i/2)*6.4+row*3,z=row?rr(-108,-98):rr(-88,-78),h=row?rr(26,46):rr(12,27),w=rr(5,6.6),cl=pick(['#5f86b8','#c98468','#8a78b0','#d9a860','#5fa0a0','#b8687a','#7f93c4']),lt=new T.Color(cl).lerp(new T.Color('#ffffff'),.35).getStyle();
  b.box(x,0,z,w,h,w,cl);b.box(x,h,z,w+.5,.6,w+.5,lt);b.box(x,h+.6,z,w*.6,rr(1.2,3.5),w*.6,cl);if(R()<.4)b.cyl(x,h+3,z,.08,.12,rr(3,6),'#d8483e');else if(R()<.5){b.cyl(x+1,h+1.6,z,.9,.9,1.6,'#8a5a3a');b.cyl(x+1,h+3.2,z,.1,1.05,.8,'#5b4636')}
  for(let y=1.6;y<h-1.4;y+=1.9){b.box(x,y-.32,z+w/2,w,.12,.12,lt);for(let k=-2;k<=2;k++)b.box(x+k*w*.185,y,z+w/2,w*.11,1.05,.1,R()<.5?'#e6f4fb':'#3f5f86',{k:R()<.6?'a':'b'})}}
 G.add(b.build());
 const st=[sign('MAPLE ST',1.5,.36,'#1f7a4d','#ffffff',{e:.25})];st[0].position.set(4.3,3.9,-31.8);G.add(st[0]);
 return G}
export function makeTrain(){const b=new B();for(let i=0;i<4;i++){b.box(i*7.4,0,0,7.1,2.3,2.4,'#d8dbe0',{r:.12});b.box(i*7.4,.35,1.2,7,.35,.06,'#e8584f');for(let k=0;k<5;k++)b.box(i*7.4-2.7+k*1.35,1.05,1.2,.95,.75,.06,'#ffe2b0',{k:'a'})}return b.build()}
