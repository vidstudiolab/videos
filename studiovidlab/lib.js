import * as T from 'three';
import {RoundedBoxGeometry} from './node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from './node_modules/three/examples/jsm/utils/BufferGeometryUtils.js';
let sd=11;export const seed=n=>{sd=n};export const R=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},rr=(a,b)=>a+(b-a)*R(),pick=a=>a[Math.floor(R()*a.length)];
export const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lp=(a,b,t)=>a+(b-a)*t,ez=t=>{t=cl(t);return t*t*(3-2*t)},eo=t=>1-Math.pow(1-cl(t),3),bk=t=>{t=cl(t);return 1+2.7*Math.pow(t-1,3)+1.7*Math.pow(t-1,2)},sg=(t,a,b)=>cl((t-a)/(b-a));
export const F='LG';
export const MAT={
 m:new T.MeshStandardMaterial({vertexColors:true,roughness:.72}),
 a:new T.MeshStandardMaterial({vertexColors:true,roughness:.3,emissive:0xffc46b,emissiveIntensity:0}), // windows lit at night
 b:new T.MeshStandardMaterial({vertexColors:true,roughness:.25}), // windows dark
 l:new T.MeshStandardMaterial({vertexColors:true,roughness:.4,emissive:0xffd99a,emissiveIntensity:0}), // lamps
};
const C=new T.Color();
export class B{
 constructor(){this.g={};this.m=new T.Matrix4()}
 at(x,y,z,ry=0){this.m=new T.Matrix4().makeRotationY(ry).setPosition(x,y,z);return this}
 geo(g,x,y,z,col,k='m',rx=0,ry=0,rz=0){
  if(g.index)g=g.toNonIndexed();g.deleteAttribute('uv');
  const q=new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz)).setPosition(x,y,z);g.applyMatrix4(q);g.applyMatrix4(this.m);
  C.set(col);const n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=C.r;a[i*3+1]=C.g;a[i*3+2]=C.b}
  g.setAttribute('color',new T.BufferAttribute(a,3));(this.g[k]??=[]).push(g);return this}
 // y = bottom
 box(x,y,z,w,h,d,col,o={}){const g=o.r?new RoundedBoxGeometry(w,h,d,2,o.r):new T.BoxGeometry(w,h,d);return this.geo(g,x,y+h/2,z,col,o.k,o.rx,o.ry,o.rz)}
 cyl(x,y,z,r1,r2,h,col,o={}){return this.geo(new T.CylinderGeometry(r1,r2,h,o.n||14),x,y+h/2,z,col,o.k,o.rx,o.ry,o.rz)}
 sph(x,y,z,r,col,o={}){const g=new T.SphereGeometry(r,14,10);if(o.sy)g.scale(1,o.sy,1);return this.geo(g,x,y,z,col,o.k)}
 build(sh=true){const G=new T.Group();for(const k in this.g){const M=new T.Mesh(mergeGeometries(this.g[k]),MAT[k]);M.castShadow=sh;M.receiveShadow=true;G.add(M)}return G}
}
export function tex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');draw(x,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.userData={c,x};return t}
export function sign(txt,w,h,bg,fg,o={}){const t=tex(Math.round(w*180),Math.round(h*180),(x,W,H)=>{x.fillStyle=bg;x.fillRect(0,0,W,H);x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';let s=H*.72;x.font=`${s}px ${F}`;const m=x.measureText(txt).width;if(m>W*.9){s*=W*.9/m;x.font=`${s}px ${F}`}x.fillText(txt,W/2,H*.55)});
 return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:t,roughness:.6,emissive:0xffffff,emissiveMap:t,emissiveIntensity:o.e??.12}))}

/* ---------- faces ---------- */
function drawFace(x,f){
 const W=256;x.clearRect(0,0,W,W);const ey=118,ex=50,gx=(f.gx||0)*9,gy=(f.gy||0)*10,ink='#1b1518';
 x.lineCap='round';x.lineJoin='round';
 if(f.fr){x.fillStyle='rgba(170,84,40,.55)';for(const [a,b] of[[-78,150],[-64,158],[-70,142],[78,150],[64,158],[70,142]]){x.beginPath();x.arc(128+a,b,3.4,0,7);x.fill()}}
 x.fillStyle=`rgba(240,110,95,${f.bl??.28})`;for(const s of[-1,1]){x.beginPath();x.ellipse(128+s*78,160,19,10,0,0,7);x.fill()}
 for(const s of[-1,1]){const cx=128+s*ex;x.fillStyle=ink;x.strokeStyle=ink;x.lineWidth=8;const e=f.e==='one'?(s>0?'wide':'closed'):f.e==='wink'?(s>0?'closed':'open'):f.e||'open';if(e==='none')continue;
  if(e==='closed'){x.beginPath();x.arc(cx,ey-6,16,.35,Math.PI-.35);x.stroke()}
  else if(e==='happy'){x.beginPath();x.arc(cx,ey+12,17,Math.PI+.3,-.3);x.stroke()}
  else if(e==='wide'){x.fillStyle='#fff';x.beginPath();x.ellipse(cx,ey,24,28,0,0,7);x.fill();x.lineWidth=5;x.stroke();x.fillStyle=ink;x.beginPath();x.ellipse(cx+gx*1.1,ey+gy*1.2,11,13,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(cx+gx*1.1+4,ey+gy*1.2-5,4,0,7);x.fill()}
  else{const h=e==='half'?13:23;x.save();x.beginPath();x.rect(0,e==='half'?ey-3:0,W,W);x.clip();x.beginPath();x.ellipse(cx+gx,ey+gy,17,23,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(cx+gx*1.5+6,ey+gy*1.3-(e==='half'?-6:9),6.5,0,7);x.fill();x.beginPath();x.arc(cx+gx*1.5-6,ey+gy*1.3+9,3.2,0,7);x.fill();x.restore();if(e==='half'){x.lineWidth=7;x.beginPath();x.moveTo(cx-20,ey-3);x.lineTo(cx+20,ey-3);x.stroke()}}
  if(f.wet){x.fillStyle='rgba(120,200,255,.9)';x.beginPath();x.ellipse(cx+s*4,ey+25,10,6,0,0,7);x.fill()}
  // brows : br>0 sad, <0 angry
  const br=(f.br||0)*13,by=ey-44-(f.by||0)*12;x.strokeStyle=f.hc||ink;x.lineWidth=9;x.beginPath();x.moveTo(cx-s*18,by-br);x.lineTo(cx+s*18,by+br);x.stroke()}
 if(f.tear){x.fillStyle='#7cc9ff';x.beginPath();x.ellipse(128+ex+6,ey+30+f.tear*70,8,12,0,0,7);x.fill()}
 x.strokeStyle=ink;x.fillStyle=ink;x.lineWidth=7;const my=186,m=f.m||'smile';x.beginPath();
 if(m==='smile'){x.arc(128,my-18,24,.5,Math.PI-.5);x.stroke()}
 else if(m==='sad'){x.arc(128,my+18,20,Math.PI+.5,-.5);x.stroke()}
 else if(m==='flat'){x.moveTo(112,my);x.lineTo(144,my);x.stroke()}
 else if(m==='wavy'){x.moveTo(102,my);x.bezierCurveTo(112,my-14,120,my+12,128,my);x.bezierCurveTo(136,my-12,146,my+12,154,my);x.stroke()}
 else if(m==='o'){x.ellipse(128,my,11,14,0,0,7);x.fill()}
 else if(m==='yell'){const k=f.mh||1,w=27*k,h=33*k,y=my-6;x.ellipse(128,y,w,h,0,0,7);x.fill();x.save();x.clip();x.fillStyle='#fff';x.fillRect(90,y-h,80,h*.42);x.fillStyle='#e85a62';x.beginPath();x.ellipse(128,y+h*.9,w*.85,h*.55,0,0,7);x.fill();x.restore();x.lineWidth=6;x.beginPath();x.ellipse(128,y,w,h,0,0,7);x.stroke()}
 else if(m==='open'||m==='shout'){const h=m==='shout'?34:26,w=m==='shout'?34:30;x.moveTo(128-w,my-12);x.quadraticCurveTo(128,my-18,128+w,my-12);x.quadraticCurveTo(128+w-4,my+h,128,my+h);x.quadraticCurveTo(128-w+4,my+h,128-w,my-12);x.fill();x.save();x.clip();x.fillStyle='#fff';x.fillRect(90,my-22,80,14);x.fillStyle='#e85a62';x.beginPath();x.ellipse(128,my+h,20,13,0,0,7);x.fill();x.restore()}
 else if(m==='teeth'||m==='grin'){x.roundRect(m==='grin'?92:98,my-14,m==='grin'?72:60,26,12);x.fillStyle='#fff';x.fill();x.lineWidth=6;x.stroke();x.lineWidth=3;x.beginPath();for(let i=1;i<4;i++){const q=98+i*15;x.moveTo(q,my-13);x.lineTo(q,my+11)}x.stroke()}
}
const FC=new Map();
function faceTex(f){f={...f,gx:Math.round((f.gx||0)*5)/5,gy:Math.round((f.gy||0)*5)/5,br:Math.round((f.br||0)*6)/6,by:Math.round((f.by||0)*4)/4,tear:f.tear?Math.round(f.tear*20)/20+.01:0};const k=JSON.stringify(f);let t=FC.get(k);if(!t){t=tex(256,256,x=>drawFace(x,f));FC.set(k,t)}return t}

/* ---------- bubbles ---------- */
const wm=c=>new T.MeshStandardMaterial({color:c,roughness:.35,emissive:c,emissiveIntensity:.28});
const bubW=wm(0xffffff),dotM=[wm(0x5b6b86),wm(0x5b6b86),wm(0x5b6b86)];
export function dotsBubble(){
 const g=new T.Group(),b=new T.Mesh(new RoundedBoxGeometry(1.3,.68,.24,5,.12),bubW);b.position.y=.5;g.add(b);
 for(const[x,y,r]of[[-.16,.08,.09],[-.05,-.07,.05]]){const s=new T.Mesh(new T.SphereGeometry(r,14,10),bubW);s.position.set(x,y,0);g.add(s)}
 const d=[-1,0,1].map(i=>{const s=new T.Mesh(new T.SphereGeometry(.115,18,14),dotM[0]);s.position.set(i*.34,.5,.12);g.add(s);return s});
 g.traverse(o=>{if(o.isMesh)o.castShadow=true});
 g.anim=(t,o={})=>{d.forEach((s,i)=>{const p=((t*1.35-i*.16)%1+1)%1,u=p<.4?Math.sin(p/.4*Math.PI):0;const q=1-(o.merge||0);s.position.set((i-1)*.34*q,.5+u*.15*(o.amp??1)*q,.13);s.scale.setScalar((1+u*.22)*(o.ds??1))})};return g}
export function textBubble(txt,col='#ffffff',fg='#1c2430',bigness=1){
 const c=document.createElement('canvas').getContext('2d');c.font=`100px ${F}`;const L=txt.split('\n'),tw=Math.max(...L.map(l=>c.measureText(l).width))/100*.42*bigness,w=tw+.45,h=L.length*.44*bigness+.32;
 const g=new T.Group(),b=new T.Mesh(new RoundedBoxGeometry(w,h,.24,5,.12),wm(col));b.position.y=.16+h/2;b.castShadow=true;g.add(b);
 for(const[x,y,r]of[[-.16,.08,.09],[-.05,-.07,.05]]){const s=new T.Mesh(new T.SphereGeometry(r,14,10),b.material);s.position.set(x,y,0);g.add(s)}
 const t=tex(Math.round(w*220),Math.round(h*220),(x,W,H)=>{x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';x.font=`${92*bigness}px ${F}`;L.forEach((l,i)=>x.fillText(l,W/2,H/2+(i-(L.length-1)/2)*97*bigness+7))});
 const p=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}));p.position.set(0,.16+h/2,.126);g.add(p);return g}

/* ---------- yeux géants en 3D ---------- */
// makeEyes(perso) puis .set({r:rayon, gx, gy, lid:0 ouvert à 1 fermé, br:sourcils, red:0 à 1, p:taille pupille, refl:0/1}). Visage : e:'none'
const capG=(r,th)=>{const g=new T.SphereGeometry(r,40,20,0,Math.PI*2,0,th);g.rotateX(Math.PI/2);const p=g.attributes.position,u=g.attributes.uv,q=2*r*Math.sin(th);for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/q+.5,p.getY(i)/q+.5);return g};
export function makeEyes(c,o={}){const sm=(col,x={})=>new T.MeshStandardMaterial({color:col,roughness:.18,...x}),wh=sm('#ffffff',{emissive:0xffffff,emissiveIntensity:.12}),lidM=sm(new T.Color(c.o.skin).multiplyScalar(.93),{roughness:.6,side:T.DoubleSide}),ink=new T.MeshBasicMaterial({color:'#2a1a1c',side:T.BackSide}),dk=sm('#17111a'),iris=sm(o.iris||'#3f8f5a'),ring=sm(new T.Color(o.iris||'#3f8f5a').multiplyScalar(.5)),spec=new T.MeshBasicMaterial({color:'#ffffff',toneMapped:false}),refM=new T.MeshBasicMaterial({color:'#ffffff'});
 const vein=tex(512,512,(x,W)=>{x.clearRect(0,0,W,W);x.strokeStyle='#e8303a';x.lineCap='round';for(let i=0;i<14;i++){const a=i/14*6.28+.2;let r=250,b=a;x.lineWidth=7;x.beginPath();x.moveTo(256+Math.cos(b)*r,256+Math.sin(b)*r);for(let k=0;k<4;k++){r-=24;b+=(k%2?1:-1)*.11;x.lineTo(256+Math.cos(b)*r,256+Math.sin(b)*r)}x.stroke()}}),veM=new T.MeshStandardMaterial({map:vein,transparent:true,roughness:.2,opacity:0,depthWrite:false});
 const E=[-1,1].map(s=>{const g=G(c.head),add=(p,ge,m,sh)=>{const q=new T.Mesh(ge,m);q.castShadow=!!sh;p.add(q);return q};add(g,new T.SphereGeometry(1,40,28),wh,1);add(g,new T.SphereGeometry(1.075,40,28),ink);
  const k=G(g);add(k,capG(1.004,1.25),veM);add(k,capG(1.008,.62),ring);const ir=add(k,capG(1.014,.55),iris),pu=add(k,capG(1.02,.34),dk),rf=add(k,capG(1.024,.56),refM);const s1=add(k,capG(1.032,.13),spec);s1.rotation.set(-.3,.27,0);const s2=add(k,capG(1.032,.06),spec);s2.rotation.set(.2,-.22,0);
  const lid=(up)=>{const l=add(g,new T.SphereGeometry(1.046,40,14,0,Math.PI*2,0,Math.PI/2),lidM,0),t=add(l,new T.TorusGeometry(1.046,.035,8,40,Math.PI),dk);t.rotation.x=(up?1:-1)*Math.PI/2;if(up)l.lash=[-.62,-.21,.21,.62].map(f=>{const q=add(l,new T.BoxGeometry(.07,.3,.07),dk);q.position.set(Math.sin(f)*1.08,-.13,Math.cos(f)*1.08);q.rotation.z=f*.7;q.visible=false;return q});return l};
  const b=mk(c.head,.34,.09,.12,c.o.brow||c.o.hc,0,0,0,.04);return{g,k,pu,rf,s1,s2,u:lid(1),l:lid(0),b,s}});
 const e={refM};e.set=p=>{const r=p.r||0,on=r>.01;E.forEach(q=>{q.g.visible=on;q.b.visible=on;if(!on)return;const R=r*(1+(q.s>0?(p.un||0):-(p.un||0))),d=Math.max(.21,r*1.0),y=.46+Math.max(0,r-.17)*1.0;q.g.position.set(q.s*d,y,.4+R*.22);q.g.scale.set(R,R*1.04,R*.82);q.k.rotation.set(-(p.gy||0)*.5,(p.gx||0)*.55,0);const a=p.lid||0;q.u.rotation.x=lp(-.75,.5,a);q.l.rotation.x=Math.PI+lp(1.15,.5,a);q.u.lash.forEach(m=>m.visible=!!p.lash);q.pu.scale.set(p.p||1,p.p||1,1);q.rf.visible=!!p.refl;q.s1.visible=q.s2.visible=!p.refl;
   q.b.position.set(q.s*d,y+R*1.12+.07+(p.by||0)*.1,.42+R*.35);q.b.scale.setScalar(1+R*1.3);q.b.rotation.z=-q.s*(p.br||0)*.38});veM.opacity=p.red||0;wh.color.set('#ffffff').lerp(new T.Color('#ffb0ac'),(p.red||0)*.7)};
 e.world=(i,v)=>{E[i].g.updateWorldMatrix(true,false);return E[i].g.localToWorld(v||new T.Vector3(0,0,1))};return e}

/* ---------- characters ---------- */
const mc=new Map(),mat=c=>{let m=mc.get(c);if(!m){m=new T.MeshStandardMaterial({color:c,roughness:.62});mc.set(c,m)}return m};
/* SG.n : finesse des arrondis (3 ; 1 pour les figurants de makeCrowd) */
export const SG={n:3};
const gc=new Map(),rb=(w,h,d,r=.07)=>{const k=[w,h,d,r,SG.n].join();let g=gc.get(k);if(!g){g=new RoundedBoxGeometry(w,h,d,SG.n,Math.min(r,w/2.01,h/2.01,d/2.01));gc.set(k,g)}return g};
export const mk=(p,w,h,d,c,x=0,y=0,z=0,r)=>{const m=new T.Mesh(rb(w,h,d,r),mat(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m};
export const G=(p,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g};
const HAIR={
 messy(h,c){mk(h,.94,.2,.9,c,0,.86,-.02,.09);mk(h,.92,.5,.24,c,0,.58,-.36,.09);for(const s of[-1,1])mk(h,.12,.34,.46,c,s*.45,.68,-.12,.05);const q=[[-.3,.98,.3,.3,.24],[.02,1.0,.34,.34,.26],[.32,.97,.28,.28,.22],[-.18,1.04,-.05,.36,.24],[.2,1.05,-.1,.36,.26],[0,1.0,-.36,.4,.24]];q.forEach(([x,y,z,w,hh],i)=>{const m=mk(h,w,hh,.34,c,x,y,z,.09);m.rotation.set(.12*(i%2?1:-1),.3*(i%3-1),.22*(i%2?1:-1))})},
 beanie(h,c,o){mk(h,.96,.34,.92,o.hat,0,.92,-.02,.14);mk(h,1.0,.17,.96,o.hat2,0,.76,-.01,.06);mk(h,.24,.2,.24,o.hat2,0,1.15,0,.1);mk(h,.9,.3,.2,c,0,.56,-.36,.07);for(const s of[-1,1])mk(h,.08,.24,.34,c,s*.445,.58,-.16,.04)},
 short(h,c){mk(h,.94,.22,.9,c,0,.86,-.02,.08);mk(h,.92,.46,.22,c,0,.6,-.36,.08);for(const s of[-1,1])mk(h,.1,.24,.5,c,s*.45,.7,-.1,.04)},
 long(h,c){mk(h,.96,.24,.92,c,0,.87,-.02,.1);mk(h,.98,.95,.26,c,0,.4,-.38,.1);for(const s of[-1,1])mk(h,.16,.8,.5,c,s*.47,.44,-.14,.07)},
 bun(h,c){mk(h,.94,.22,.9,c,0,.86,-.02,.09);mk(h,.92,.5,.24,c,0,.6,-.36,.09);mk(h,.4,.34,.4,c,0,1.1,-.2,.15)},
 afro(h,c){mk(h,1.12,.5,1.02,c,0,.92,-.08,.2);mk(h,1.1,.6,.4,c,0,.6,-.4,.18)},
 curly(h,c){mk(h,.96,.24,.92,c,0,.86,-.02,.11);mk(h,.94,.56,.26,c,0,.56,-.36,.1);const q=[[-.36,.98,.28],[-.12,1.04,.33],[.13,.99,.34],[.36,1.0,.27],[-.4,1.05,0],[-.13,1.13,.06],[.15,1.12,.03],[.4,1.03,-.02],[-.3,1.03,-.3],[0,1.09,-.27],[.3,1.03,-.3],[-.47,.82,.05],[.47,.82,.03],[-.47,.72,-.2],[.47,.72,-.2]];q.forEach(([x,y,z],i)=>{const m=mk(h,.3,.27,.3,c,x,y,z,.12);m.rotation.set(i*.7,i*1.1,i*.4)})},
 spike(h,c,o){mk(h,.94,.2,.9,c,0,.85,-.02,.08);mk(h,.92,.46,.22,c,0,.6,-.36,.08);for(const s of[-1,1])mk(h,.1,.22,.5,c,s*.45,.7,-.1,.04);[[-.32,.3],[-.11,.42],[.11,.42],[.32,.3]].forEach(([x,hh],i)=>{const m=mk(h,.24,hh,.78,c,x,.98,-.02,.07);m.rotation.set(-.12,0,-x*.5)});mk(h,.95,.12,.87,o.band||'#ffffff',0,.7,-.005,.04)},
 tails(h,c,o){mk(h,.95,.24,.92,c,0,.87,-.02,.1);mk(h,.92,.5,.24,c,0,.6,-.36,.1);for(const s of[-1,1]){mk(h,.14,.14,.14,o.tie||'#ffd257',s*.5,.72,-.22,.05);mk(h,.24,.55,.26,c,s*.62,.45,-.22,.1)}},
 cap(h,c,o){mk(h,.94,.28,.9,o.hat,0,.88,-.02,.12);mk(h,.7,.07,.4,o.hat,0,.78,.55,.03);mk(h,.9,.3,.2,c,0,.58,-.36,.07)}};
export function makeChar(o){
 const root=new T.Group(),body=G(root,0,.72),tor=G(body);
 mk(tor,.92,.86,.52,o.shirt,0,.43,0,.08);
 if(o.jacket){mk(tor,.26,.8,.05,o.inner,0,.44,.255,.02);mk(tor,.96,.12,.56,o.trim,0,.06,0,.04);mk(tor,.5,.09,.5,o.trim,0,.85,.03,.04);const p=mk(tor,.2,.2,.04,o.trim,.28,.6,.262,.02);}
 if(o.hood){mk(tor,.74,.22,.36,o.hood,0,.84,-.2,.1);mk(tor,.52,.24,.05,o.hood,0,.2,.262,.03);for(const s of[-1,1])mk(tor,.035,.26,.03,'#f5efe2',s*.1,.68,.27,.012)}
 if(o.pack){mk(tor,.72,.74,.3,o.pack,0,.44,-.4,.1);for(const s of[-1,1])mk(tor,.12,.72,.05,o.pack,s*.3,.5,.262,.02)}
 if(o.apron)mk(tor,.66,.7,.05,o.apron,0,.32,.265,.02);
 if(o.stripe)for(const y of[.34,.6])mk(tor,.935,.12,.535,o.stripe,0,y,0,.03);
 if(o.overall){mk(tor,.935,.34,.535,o.overall,0,.14,0,.05);mk(tor,.56,.36,.05,o.overall,0,.44,.262,.02);for(const s of[-1,1]){mk(tor,.12,.34,.05,o.overall,s*.24,.72,.262,.02);mk(tor,.12,.05,.54,o.overall,s*.24,.86,0,.02);mk(tor,.09,.09,.03,'#ffd257',s*.24,.6,.29,.02)}}
 const plate=(txt,bg,fg,w,h,y,z)=>{const s=sign(txt,w,h,bg,fg,{e:.1});s.position.set(0,y,z);tor.add(s);return s};
 if(o.num){mk(tor,.935,.1,.535,'#ffffff',0,.1,0,.03);plate(o.num,o.shirt,'#ffffff',.62,.5,.5,.2625);const q=plate(o.num,o.shirt,'#ffffff',.62,.5,.5,-.2625);q.rotation.y=Math.PI}
 const bib=G(tor);if(o.bib){mk(bib,1.0,.72,.64,'#9be23c',0,.42,0,.06);for(const s of[-1,1])mk(bib,.2,.1,.6,'#9be23c',s*.32,.83,0,.03);const q=sign('SUB',.8,.44,'#9be23c','#1c2430',{e:.12});q.position.set(0,.45,.324);bib.add(q)}bib.visible=false;
 if(o.scarf){mk(tor,.62,.17,.6,o.scarf,0,.86,0,.07);mk(tor,.18,.42,.06,o.scarf,.18,.6,.28,.02)}
 const legs=[-1,1].map(s=>{const l=G(body,s*.23,.02);mk(l,.43,.62,.46,o.pants,0,-.3,0,.06);mk(l,.45,.17,.58,o.shoe,0,-.635,.05,.06);return l});
 const arms=[-1,1].map(s=>{const a=G(tor,s*.6,.76);a.rotation.order='ZXY';mk(a,.3,.5,.36,o.sleeve||o.shirt,0,-.17,0,.08);const e=G(a,0,-.36);mk(e,.285,.36,.345,o.sleeve||o.shirt,0,-.13,0,.07);mk(e,.27,.22,.33,o.skin,0,-.36,0,.07);
  const br=G(e,0,-.27);if(o.brace&&s===1){mk(br,.35,.1,.41,'#ff2f6d',0,0,0,.045);mk(br,.12,.13,.05,'#ffe14a',0,0,.2,.02)}
  const ph=G(e,0,-.4,.1);mk(ph,.3,.56,.05,'#20242e',0,.1,0,.03);const sc=new T.Mesh(new T.PlaneGeometry(.26,.5),new T.MeshBasicMaterial({color:0xcfe6ff}));sc.position.set(0,.1,-.028);sc.rotation.y=Math.PI;ph.add(sc);
  const hold=G(e,0,-.44,0);return{a,e,br,ph,hold}});
 const head=G(tor,0,.86);mk(head,.88,.8,.8,o.skin,0,.41,0,.09);for(const s of[-1,1])mk(head,.08,.2,.18,o.skin,s*.46,.38,.02,.035);
 HAIR[o.hair](head,o.hc,o);if(o.beard){mk(head,.9,.26,.2,o.beard,0,.12,.33,.08)}if(o.glasses){for(const s of[-1,1]){const r=new T.Mesh(new T.TorusGeometry(.14,.024,8,20),mat('#26222b'));r.position.set(s*.17,.44,.43);head.add(r)}mk(head,.09,.03,.03,'#26222b',0,.44,.43,.01)}
 const fm=new T.MeshStandardMaterial({transparent:true,roughness:.6,polygonOffset:true,polygonOffsetFactor:-2}),fp=new T.Mesh(new T.PlaneGeometry(.84,.8),fm);fp.position.set(0,.4,.4035);head.add(fp);fp.receiveShadow=true;
 const dots=dotsBubble();root.add(dots);
 const blob=new T.Mesh(new T.PlaneGeometry(1.7,1.2),blobM);blob.rotation.x=-Math.PI/2;blob.position.y=.015;root.add(blob);
 const c={root,body,tor,legs,arms,head,dots,extra:null,o,bib};
 c.pose=(p={})=>{root.visible=true;blob.visible=!(Math.abs(p.rx||0)>.6||(p.y||0)>.45);root.position.set(p.x||0,p.y||0,p.z||0);bib.visible=!!p.bib;root.rotation.order='YXZ';root.rotation.set(p.rx||0,p.ry||0,p.rz||0);root.scale.setScalar(p.s||1);
  const w=p.walk,sw=w!=null?Math.sin(w)*.62*(p.wa??1):0,bob=w!=null?Math.abs(Math.cos(w))*.05:0;
  body.position.y=(p.sit?.55:.72)+bob+(p.hop||0);body.rotation.x=0;
  legs[0].rotation.x=p.sit?-1.5:sw;legs[1].rotation.x=p.sit?-1.5:-sw;
  tor.rotation.set(p.lean||0,p.tw||0,p.tz||0);tor.scale.set(1,1+(p.br||0),1);
  head.rotation.set(p.hx||0,p.hy||0,p.hz||0);
  const L=p.L||[-sw*.9,.06,-.15],Rr=p.R||[sw*.9,.06,-.15];
  [[arms[0],Rr,-1],[arms[1],L,1]].forEach(([A,q,s])=>{A.a.rotation.set(q[0],q[3]||0,s*q[1]);A.e.rotation.set(q[2]||0,0,(q[4]||0)*s);A.ph.visible=false;A.br.visible=true});
  if(p.phone!=null){const A=arms[p.phone],q=p.phone?L:Rr;A.ph.visible=true;A.ph.rotation.x=-(q[0]+(q[2]||0)+(p.lean||0))+.45}
  arms[1].br.visible=p.nobr?false:true;
  fm.map=faceTex({hc:o.brow||o.hc,fr:o.fr,...(p.f||{})});fm.map.needsUpdate=fm.map.version===0;fm.needsUpdate=!fm._i;fm._i=1;
  dots.visible=!!p.d;if(p.d){dots.position.set(0,(p.sit?2.5:2.67)+(p.hop||0)+(p.dy||0)+Math.sin((p.t||0)*2.2)*.035+(o.hair==='beanie'?.12:0),0);dots.scale.setScalar(p.d===true?1:Math.max(.001,p.d));dots.anim(p.t||0,p.da||{})}
  c.face_cam=p.d;return c};return c}
const blobM=new T.MeshBasicMaterial({transparent:true,depthWrite:false,opacity:.55,map:tex(128,128,x=>{const g=x.createRadialGradient(64,64,8,64,64,62);g.addColorStop(0,'rgba(15,10,30,.9)');g.addColorStop(1,'rgba(15,10,30,0)');x.fillStyle=g;x.fillRect(0,0,128,128)})});
export function billboard(o,cam){const v=new T.Vector3();o.getWorldPosition(v);const pr=o.parent?o.parent.getWorldQuaternion(new T.Quaternion()).invert():new T.Quaternion();const a=Math.atan2(cam.position.x-v.x,cam.position.z-v.z);o.quaternion.copy(pr).multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),a))}

/* ---------- foule : figurants légers (InstancedMesh), un modèle par personnage ---------- */
// const f=crowdOf(perso fabriqué avec SG.n=1, nombre max) ; f.begin() ; f.add({x,y,z,ry,s,walk,wa,L,R,lean,hop,rx}) ; f.end()
export function crowdOf(c,max=16,face={e:'open',m:'smile'}){c.pose({f:face});c.root.updateMatrixWorld(true);const g=new T.Group(),parts=[c.legs[0],c.legs[1],c.arms[0].a,c.arms[1].a],src=parts.map(()=>[]),rest=[];let fmap=null,fp=null;
 const hidden=o=>{for(let p=o;p&&p!==c.root;p=p.parent)if(!p.visible)return true;return false};
 c.root.traverse(o=>{if(!o.isMesh||hidden(o))return;if(o.material.map){if(o.material.transparent&&o.material.polygonOffset){fmap=o.material;fp=o}return}if(o.geometry.type==='PlaneGeometry')return;let i=-1;for(let p=o;p;p=p.parent){const k=parts.indexOf(p);if(k>=0){i=k;break}}const piv=i>=0?parts[i]:c.body;let q=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();q.deleteAttribute('uv');q.applyMatrix4(o.matrixWorld);q.applyMatrix4(piv.matrixWorld.clone().invert());const n=q.attributes.position.count,a=new Float32Array(n*3),k=o.material.color;for(let j=0;j<n;j++){a[j*3]=k.r;a[j*3+1]=k.g;a[j*3+2]=k.b}q.setAttribute('color',new T.BufferAttribute(a,3));(i>=0?src[i]:rest).push(q)});
 const im=(ge,m,sh=true)=>{const x=new T.InstancedMesh(ge,m,max);x.frustumCulled=false;x.castShadow=x.receiveShadow=sh;g.add(x);return x};
 const P=parts.map((p,i)=>{const m=p.matrixWorld,v=new T.Vector3().setFromMatrixPosition(m);return{v,im:im(mergeGeometries(src[i]),MAT.m)}}),body=im(mergeGeometries(rest),MAT.m),bv=new T.Vector3().setFromMatrixPosition(c.body.matrixWorld);
 const fg=fp.geometry.clone().applyMatrix4(fp.matrixWorld).applyMatrix4(c.body.matrixWorld.clone().invert()),fi=im(fg,new T.MeshStandardMaterial({map:fmap.map,transparent:true,roughness:.6,polygonOffset:true,polygonOffsetFactor:-2}),false);c.root.visible=false;
 let n=0;const M=new T.Matrix4(),A=new T.Matrix4(),E=new T.Euler(0,0,0,'ZXY'),Q=new T.Quaternion(),one=new T.Vector3(1,1,1),t=new T.Vector3(),s3=new T.Vector3(),E2=new T.Euler(0,0,0,'YXZ');
 g.begin=()=>{n=0;g.visible=true};g.add1=p=>{if(n>=max)return;const s=p.s||1,w=p.walk,sw=w!=null?Math.sin(w)*.62*(p.wa??1):0,bob=(w!=null?Math.abs(Math.cos(w))*.05:0)+(p.hop||0)-(p.sit?.17:0);
  M.compose(t.set(p.x,(p.y||0)+bob*s,p.z),Q.setFromEuler(E2.set((p.lean||0)+(p.rx||0),p.ry||0,p.rz||0)),s3.setScalar(s));
  body.setMatrixAt(n,A.makeTranslation(bv.x,bv.y,bv.z).premultiply(M));fi.setMatrixAt(n,A);
  const Lr=p.L||[-sw*.9,.06],Rr=p.R||[sw*.9,.06];P.forEach((q,i)=>{const r=i<2&&p.sit?[-1.5,0]:i===0?[sw,0]:i===1?[-sw,0]:i===2?[Rr[0],-Rr[1]]:[Lr[0],Lr[1]];A.compose(q.v,Q.setFromEuler(E.set(r[0],0,r[1])),one).premultiply(M);q.im.setMatrixAt(n,A)});n++};
 g.end=()=>{for(const m of[body,fi,...P.map(q=>q.im)]){m.count=n;m.instanceMatrix.needsUpdate=true}};return g}
