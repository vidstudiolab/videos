import * as T from 'three';import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
export {T};export const W=1080,H=1920;
await Promise.all(['LG','LO','PH'].map(f=>document.fonts.load('40px '+f)));
let sd=11;export const R=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},rr=(a,b)=>a+(b-a)*R(),pk=a=>a[Math.floor(R()*a.length)%a.length];
export const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lp=(a,b,t)=>a+(b-a)*t,sg=(t,a,b)=>cl((t-a)/(b-a)),ez=t=>{t=cl(t);return t*t*(3-2*t)},eo=t=>1-Math.pow(1-cl(t),3),bk=t=>{t=cl(t);return 1+2.7*Math.pow(t-1,3)+1.7*Math.pow(t-1,2)};
export const hash=i=>{const s=Math.sin(i*127.1+3.7)*43758.5453;return s-Math.floor(s)};
export const ren=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});ren.setSize(W,H);ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFShadowMap;ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.0;
export const sc=new T.Scene(),cam=new T.PerspectiveCamera(48,W/H,.1,900);
export const sun=new T.DirectionalLight('#fff1d0',2.6);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.06;sun.shadow.radius=4;sc.add(sun,sun.target);
export const hemi=new T.HemisphereLight('#cfe4ff','#8a90b0',1.7);sc.add(hemi);
export const fill=new T.DirectionalLight('#ffffff',.8);sc.add(fill,fill.target);
export const pt=new T.PointLight('#ffb060',0,40,1.4);sc.add(pt);
sc.fog=new T.Fog('#cfe2f4',60,330);
const skc=document.createElement('canvas');skc.width=8;skc.height=512;const skt=new T.CanvasTexture(skc);skt.colorSpace=T.SRGBColorSpace;
export const dome=new T.Mesh(new T.SphereGeometry(700,24,24),new T.MeshBasicMaterial({map:skt,side:T.BackSide,fog:false,depthWrite:false,toneMapped:false}));sc.add(dome);
export const winMat=new T.MeshBasicMaterial({vertexColors:true}),glowMat=new T.MeshBasicMaterial({vertexColors:true,toneMapped:false});
const MD={
 day:{sky:['#2f7fd6','#6fb4ee','#c4e4fb','#e6f3fc'],fog:'#cfe4f6',sun:'#fff0cf',si:3.0,sd:[-28,40,-30],h:'#cfe2ff',g:'#a9b2d6',hi:1.75,win:'#ffe2a0',f:.55,fd:[60,330]},
 late:{sky:['#4a6fc0','#8fa6dc','#f3c9b0','#ffdca8'],fog:'#eacdc4',sun:'#ffcf94',si:3.0,sd:[-34,26,-20],h:'#c9d0ff',g:'#a99fc4',hi:1.55,win:'#ffd98a',f:.8,fd:[60,330]},
 dusk:{sky:['#1d2560','#4a4596','#c26a92','#ffa877'],fog:'#8c6a9c',sun:'#ff9d70',si:1.7,sd:[-34,22,-16],h:'#8f98ee',g:'#6a5f96',hi:1.7,win:'#ffd070',f:1.0,fd:[50,280]},
 room:{sky:['#141a40','#141a40','#141a40','#141a40'],fog:'#141a40',sun:'#ffdcae',si:1.7,sd:[9,16,14],h:'#ffe3c4',g:'#8a6a6a',hi:1.15,win:'#ffd070',f:.35,fd:[60,330]}};
let cm='';export const cm0=()=>{cm=''};export function mood(m,c=[0,0,0],r=34,rot=0){const M=MD[m];if(cm!==m){cm=m;const x=skc.getContext('2d'),g=x.createLinearGradient(0,0,0,512);[0,.3,.47,.53].forEach((s,i)=>g.addColorStop(s,M.sky[i]));x.fillStyle=g;x.fillRect(0,0,8,512);skt.needsUpdate=true;sc.fog.color.set(M.fog);sc.fog.near=M.fd[0];sc.fog.far=M.fd[1];sun.color.set(M.sun);sun.intensity=M.si;hemi.color.set(M.h);hemi.groundColor.set(M.g);hemi.intensity=M.hi;winMat.color.set(M.win);fill.intensity=M.f}
 const d=new T.Vector3(...M.sd).applyAxisAngle(new T.Vector3(0,1,0),rot);sun.target.position.set(...c);sun.position.set(c[0]+d.x*2,c[1]+d.y*2,c[2]+d.z*2);const s=sun.shadow.camera;if(s.right!==r){s.left=s.bottom=-r;s.right=s.top=r;s.near=1;s.far=220;s.updateProjectionMatrix()}}
// ---- geometry batching
const gc={};export const rbg=(w,h,d,r=.12,q=3)=>{const k=[w,h,d,r,q].map(v=>v.toFixed(3)).join();return gc[k]??=new RoundedBoxGeometry(w,h,d,q,Math.min(r,w/2.01,h/2.01,d/2.01))};
const bx=new T.BoxGeometry(1,1,1);const cyl={};const cy=(a,b,h,n)=>cyl[[a,b,h,n]]??=new T.CylinderGeometry(a,b,h,n);
const colr=new T.Color();
export class B{constructor(){this.l=[];this.w=[];this.g=[];this.M=[new T.Matrix4()]}
 at(x,y,z,ry=0,fn,s=1,rx=0,rz=0){const m=new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,'YXZ')),new T.Vector3(s,s,s));this.M.push(this.top.clone().multiply(m));fn();this.M.pop();return this}
 get top(){return this.M[this.M.length-1]}
 put(g,x,y,z,c,o={}){let k=g.index?g.toNonIndexed():g.clone();k.deleteAttribute('uv');const m=new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(o.rx||0,o.ry||0,o.rz||0,'YXZ')),new T.Vector3(...(o.s||[1,1,1])));k.applyMatrix4(this.top.clone().multiply(m));colr.set(c);const n=k.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=colr.r;a[i*3+1]=colr.g;a[i*3+2]=colr.b}k.setAttribute('color',new T.BufferAttribute(a,3));(o.win?this.w:o.glow?this.g:this.l).push(k);return this}
 b(w,h,d,x,y,z,c,o={}){return this.put(bx,x,y,z,c,{...o,s:[w,h,d]})}
 r(w,h,d,x,y,z,c,o={}){return this.put(rbg(w,h,d,o.r??.12,o.q??2),x,y,z,c,o)}
 c(a,b,h,x,y,z,c,o={}){return this.put(cy(a,b,h,o.n||12),x,y,z,c,o)}
 s(r,x,y,z,c,o={}){return this.put(cyl['s'+(o.n||10)]??=new T.SphereGeometry(1,o.n||10,8),x,y,z,c,{...o,s:o.s?o.s.map(v=>v*r):[r,r,r]})}
 done(par=sc,sh=true){const G=new T.Group();for(const[l,m]of[[this.l,vm],[this.w,winMat],[this.g,glowMat]])if(l.length){const k=new T.Mesh(mergeGeometries(l),m);k.castShadow=sh&&m===vm;k.receiveShadow=true;G.add(k)}par.add(G);return G}}
export const vm=new T.MeshStandardMaterial({vertexColors:true,roughness:.8});
const mc={};export const mat=(c,o={})=>mc[c+JSON.stringify(o)]??=new T.MeshStandardMaterial({color:c,roughness:.72,...o});
export const mesh=(g,m,x=0,y=0,z=0,p=sc)=>{const k=new T.Mesh(g,typeof m==='string'?mat(m):m);k.position.set(x,y,z);k.castShadow=k.receiveShadow=true;p.add(k);return k};
// ---- text planes
export function tex(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
export function sign(lines,w,h,bg,fg,{f='LG',pad=.12,border=fg,k=1}={}){lines=[].concat(lines);const t=tex(Math.round(w*110),Math.round(h*110),(x,W,H)=>{x.fillStyle=bg;x.fillRect(0,0,W,H);if(border){x.strokeStyle=border;x.lineWidth=H*.05/Math.sqrt(lines.length);x.strokeRect(H*.05,H*.05,W-H*.1,H-H*.1)}x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';let s=H*(1-pad*2)/lines.length*.95;x.font=`${s}px ${f}`;const m=Math.max(...lines.map(l=>x.measureText(l).width));if(m>W*.86)s*=W*.86/m;x.font=`${s}px ${f}`;lines.forEach((l,i)=>x.fillText(l,W/2,H/2+(i-(lines.length-1)/2)*s*1.05+s*.06))});
 const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:t,roughness:.9}));m.receiveShadow=true;return m}
// ---- faces
const fc={};export function face(key){return fc[key]??=(()=>{const[ey,br,mo]=key.split('|');return tex(256,256,x=>{const D='#2a1712';x.lineCap='round';x.fillStyle='rgba(255,90,70,.33)';for(const q of[44,212]){x.beginPath();x.ellipse(q,150,21,12,0,0,7);x.fill()}
 for(const[q,s]of[[80,-1],[176,1]]){x.fillStyle=D;x.strokeStyle=D;x.lineWidth=9;const y=108;
  if(ey==='dot'||ey==='down'||ey==='left'||ey==='right'){x.beginPath();x.ellipse(q,y,16,25,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();const dx=ey==='left'?-6:ey==='right'?6:5,dy=ey==='down'?9:-9;x.arc(q+dx,y+dy,7,0,7);x.fill()}
  if(ey==='wide'){x.fillStyle='#fff';x.beginPath();x.arc(q,y,29,0,7);x.fill();x.lineWidth=6;x.stroke();x.fillStyle=D;x.beginPath();x.arc(q,y,11,0,7);x.fill()}
  if(ey==='shut'){x.beginPath();x.arc(q,y+10,17,Math.PI*1.1,Math.PI*1.9);x.stroke()}
  if(ey==='blink'){x.beginPath();x.moveTo(q-17,y+4);x.lineTo(q+17,y+4);x.stroke()}
  if(ey==='half'){x.beginPath();x.ellipse(q,y,16,24,0,0,Math.PI);x.fill();x.beginPath();x.moveTo(q-20,y);x.lineTo(q+20,y);x.stroke()}
  x.lineWidth=9;x.beginPath();const b={no:[66,66],up:[56,56],mad:[74,54],sad:[52,68],one:s<0?[66,66]:[50,56]}[br];/* outer,inner? */const o=br==='mad'?54:br==='sad'?70:b[0],n=br==='mad'?76:br==='sad'?54:b[1];x.moveTo(q+s*22,o);x.lineTo(q-s*20,n);x.stroke()}
 x.strokeStyle=D;x.fillStyle='#5a1414';x.lineWidth=8;x.beginPath();const c=128,y=176;
 if(mo==='smile'){x.arc(c,y-14,24,.35,Math.PI-.35);x.stroke()}if(mo==='frown'){x.arc(c,y+24,24,Math.PI+.45,-.45);x.stroke()}if(mo==='flat'){x.moveTo(c-20,y);x.lineTo(c+20,y);x.stroke()}if(mo==='smirk'){x.moveTo(c-22,y+4);x.quadraticCurveTo(c+8,y+12,c+26,y-10);x.stroke()}
 if(mo==='o'){x.ellipse(c,y+2,13,18,0,0,7);x.fill();x.stroke()}if(mo==='wavy'){x.moveTo(c-26,y);x.quadraticCurveTo(c-13,y-16,c,y);x.quadraticCurveTo(c+13,y+16,c+26,y);x.stroke()}
 if(mo==='talk'||mo==='yell'){const k=mo==='yell'?1.5:1;x.moveTo(c-24*k,y-9);x.lineTo(c+24*k,y-9);x.quadraticCurveTo(c+18*k,y+26*k,c,y+26*k);x.quadraticCurveTo(c-18*k,y+26*k,c-24*k,y-9);x.fill();x.stroke();x.fillStyle='#fff';x.fillRect(c-19*k,y-7,38*k,8)}
 if(mo==='teeth'){x.fillStyle='#fff';x.roundRect(c-30,y-12,60,24,8);x.fill();x.lineWidth=6;x.stroke();x.beginPath();for(const u of[-15,0,15]){x.moveTo(c+u,y-12);x.lineTo(c+u,y+12)}x.lineWidth=3;x.stroke()}})})()}
// ---- undo button
const btx=(k)=>tex(512,512,(x)=>{const r=k==='red';const g=x.createRadialGradient(210,190,30,256,256,250);g.addColorStop(0,r?'#ff6a5c':'#a9adb8');g.addColorStop(1,r?'#d3101c':'#6b707e');x.fillStyle=g;x.beginPath();x.arc(256,256,256,0,7);x.fill();x.textAlign='center';x.textBaseline='middle';x.fillStyle=r?'#fff':'#2b2e38';if(r){x.font='150px LG';x.fillText('UNDO',256,290);x.strokeStyle='#fff';x.lineWidth=22;x.beginPath();x.arc(256,150,50,Math.PI*.9,Math.PI*2.3);x.stroke();x.fillStyle='#fff';x.beginPath();x.moveTo(170,150);x.lineTo(232,140);x.lineTo(192,200);x.fill()}else{x.font='136px LG';x.fillText('USED',256,210);x.font='98px LG';x.fillText('TODAY',256,335);x.strokeStyle='rgba(40,42,52,.55)';x.lineWidth=5;for(let i=0;i<7;i++){x.beginPath();const a=hash(i)*6;x.moveTo(256+Math.cos(a)*205,256+Math.sin(a)*205);x.lineTo(256+Math.cos(a+.25)*235,256+Math.sin(a+.25)*235);x.stroke()}}});
const dl=tex(512,512,x=>{const g=x.createRadialGradient(210,190,30,256,256,250);g.addColorStop(0,'#a9adb8');g.addColorStop(1,'#6b707e');x.fillStyle=g;x.fillRect(0,0,512,512);x.strokeStyle='rgba(40,42,52,.5)';x.lineWidth=7;for(let i=0;i<6;i++){const a=hash(i)*6;x.beginPath();x.moveTo(256+Math.cos(a)*120,256+Math.sin(a)*120);x.lineTo(256+Math.cos(a+.3)*200,256+Math.sin(a+.3)*200);x.stroke()}});const bt={red:btx('red'),grey:btx('grey'),dull:dl};const bkT=tex(1024,1024,x=>{const g=x.createRadialGradient(420,380,40,512,512,520);g.addColorStop(0,'#d7b36a');g.addColorStop(1,'#a97f3a');x.fillStyle=g;x.fillRect(0,0,1024,1024);x.strokeStyle='#8a662c';x.lineWidth=14;x.beginPath();x.arc(512,512,440,0,7);x.stroke();x.textAlign='center';x.textBaseline='middle';for(const[c,o]of[['#f6dfa0',5],['#3f2a0e',0]]){x.fillStyle=c;x.strokeStyle=c;x.lineWidth=9;x.save();x.translate(512+o,500+o);x.rotate(-.06);x.font='215px PH';for(const[s,y]of[['NOT',-190],['THE',10],['BRIDGE',210]]){x.fillText(s,0,y);x.strokeText(s,0,y)}x.restore()}});
export function button(r=.34){const g=new T.Group();const ring=mesh(new T.CylinderGeometry(r*1.22,r*1.3,r*.42,28),mat('#f2c14e',{metalness:.25,roughness:.4}),0,0,0,g);ring.rotation.x=Math.PI/2;const d=mesh(new T.CylinderGeometry(r*.93,r,r*.42,28),'#c0141e',0,0,r*.3,g);d.rotation.x=Math.PI/2;const f=mesh(new T.CircleGeometry(r*.92,32),new T.MeshStandardMaterial({map:bt.red,roughness:.45,emissiveMap:bt.red,emissive:'#ffffff',emissiveIntensity:.35}),0,0,r*.515,g);f.castShadow=false;const b=mesh(new T.CircleGeometry(r*1.2,32),new T.MeshStandardMaterial({map:bkT,roughness:.5}),0,0,-r*.215,g);b.rotation.y=Math.PI;
 g.st=s=>{const m=bt[s];f.material.map=f.material.emissiveMap=m;f.material.emissiveIntensity=s==='red'?.4:.08;d.material=mat(s==='red'?'#c0141e':'#666b78')};g.push=k=>{d.position.z=r*(.3-.22*k);f.position.z=r*(.515-.22*k)};return g}
// ---- characters (feet at y=0, facing +z, ~4.6 tall)
export class Char{constructor(o){const g=this.g=new T.Group();this.b=new T.Group();g.add(this.b);sc.add(g);g.visible=false;const p=(w,h,d,c,x,y,z,par,r=.14)=>mesh(rbg(w,h,d,r,4),c,x,y,z,par);this.o=o;const b=this.b;
  this.leg=[-1,1].map(s=>{const l=new T.Group();l.position.set(s*.36,1.5,0);b.add(l);p(.68,1.2,.72,o.pants||'#2b3558',0,-.55,0,l);p(.72,.42,.95,o.shoe||'#3a2a26',0,-1.3,.1,l);return l});
  this.tor=new T.Group();this.tor.position.y=1.45;b.add(this.tor);const t=this.tor;p(1.5,1.62,.84,o.coat,0,.8,0,t,.16);if(o.belt)p(1.54,.2,.88,o.belt,0,.12,0,t,.05);if(o.stripe)p(1.53,.26,.87,o.stripe,0,.34,0,t,.05);if(o.trim)p(1.56,.24,.92,o.trim,0,.06,0,t,.1);
  this.arm=[-1,1].map(s=>{const l=new T.Group();l.position.set(s*1.02,1.42,0);t.add(l);p(.52,1.1,.6,o.sleeve||o.coat,0,-.42,0,l);p(.55,.5,.63,o.glove||o.skin,0,-1.1,0,l);if(o.trim)p(.58,.18,.66,o.trim,0,-.84,0,l,.06);return l});
  if(o.scarf){p(1.25,.34,1.02,o.scarf,0,1.66,0,t,.14);p(.3,.5,.2,o.scarf,.52,1.42,.45,t,.08)}
  this.hd=new T.Group();this.hd.position.y=1.68;t.add(this.hd);const h=this.hd;p(1.36,1.3,1.22,o.skin,0,.66,0,h,.2);for(const s of[-1,1])p(.16,.34,.3,o.skin,s*.74,.6,0,h,.07);
  this.f=mesh(new T.PlaneGeometry(1.24,1.24),new T.MeshStandardMaterial({transparent:true,roughness:.8,map:face('dot|no|smile')}),0,.64,.617,h);this.f.castShadow=false;const c=o.hair||'#4a2c1a';
  const H={flat(){p(1.46,.36,1.32,c,0,1.3,-.02,h,.13);p(1.46,.9,.3,c,0,.95,-.56,h,.1)},long(){this.flat();p(.24,1.3,.9,c,-.74,.6,-.2,h,.1);p(.24,1.3,.9,c,.74,.6,-.2,h,.1);p(1.5,1.6,.3,c,0,.5,-.62,h,.12)},bun(){this.flat();p(.7,.6,.7,c,0,1.72,-.1,h,.28)},afro(){p(1.75,.9,1.6,c,0,1.45,-.08,h,.4);p(1.7,1,.5,c,0,.95,-.6,h,.25)},bald(){},curl(){for(let i=0;i<9;i++)p(.56,.5,.56,c,(i%3-1)*.48,1.34+.08*(i%2),(Math.floor(i/3)-1)*.42,h,.2);p(1.44,.8,.3,c,0,.95,-.56,h,.12)},
   beanie(){const k=o.hat||'#d8433b';p(1.5,.5,1.36,k,0,1.38,0,h,.2);p(1.58,.28,1.44,o.hat2||'#fff',0,1.16,0,h,.12);p(.42,.42,.42,o.hat2||'#fff',0,1.8,0,h,.2)},
   barber(){p(.42,.4,1.3,c,-.54,1.32,0,h,.14);p(.42,.62,1.3,c,.54,1.42,0,h,.14);p(1.44,.8,.3,c,0,.8,-.56,h,.12);p(.2,.34,.2,c,0,1.4,.3,h,.08)},
   helmet(){const k=o.hat;p(1.62,.66,1.5,k,0,1.24,-.04,h,.26);p(1.6,1.2,.5,k,0,.75,-.52,h,.2);for(const s of[-1,1])p(.24,.95,.9,k,s*.76,.68,-.22,h,.1);p(.3,.12,1.52,o.hat2,0,1.56,-.04,h,.05);p(1.5,.4,.2,'#23262f',0,1.16,.68,h,.1);for(const s of[-1,1]){p(.6,.34,.14,o.lens||'#7fd8ff',s*.34,1.16,.76,h,.12)}}};H[o.style||'flat']();
  if(o.beard){const k=o.beard;p(1.42,.42,.36,k,0,.06,.52,h,.14);for(const s of[-1,1])p(.24,.78,.5,k,s*.62,.3,.42,h,.1);p(.9,.34,.3,k,0,-.14,.5,h,.13);for(const s of[-1,1])p(.42,.18,.2,k,s*.24,.44,.66,h,.08)}
  if(o.stache)for(const s of[-1,1])p(.42,.2,.2,o.stache,s*.22,.38,.66,h,.09);
  if(o.apron)p(1.2,1.7,.12,o.apron,0,.4,.44,t,.05);
  if(o.glasses)for(const s of[-1,1]){const q=mesh(new T.TorusGeometry(.24,.05,8,20),'#222',s*.235,.74,.67,h)}
  this.bt=button(o.br||.3);this.bt.position.set(0,.92,.47);t.add(this.bt);
  if(o.s)this.b.scale.setScalar(o.s)}
 set(x,y,z,o={}){const g=this.g;g.visible=true;g.position.set(x,y,z);g.rotation.set(o.rx||0,o.ry||0,o.rz||0,'YXZ');g.scale.setScalar(o.s||1);const a=o.la||[0,0],b=o.ra||[0,0];this.arm[0].rotation.set(b[0],0,b[1]-.06);this.arm[1].rotation.set(a[0],0,-a[1]+.06);const w=o.walk;let l=o.legs||[0,0];if(w!==undefined){const s=Math.sin(w*9);l=[s*.6,-s*.6];if(!o.la)this.arm[1].rotation.x=s*.5;if(!o.ra)this.arm[0].rotation.x=-s*.5;g.position.y+=Math.abs(Math.cos(w*9))*.12}if(o.sit)l=[-1.5,-1.5];this.leg[0].rotation.x=l[0];this.leg[1].rotation.x=l[1];const h=o.head||[0,0,0];this.hd.rotation.set(h[0],h[1],h[2]||0,'YXZ');this.tor.rotation.set(o.lean||0,o.tw||0,o.tilt||0);let f=o.face||'dot|no|smile';const bl=o.t!==undefined&&((o.t*.37+hash(this.g.id))%1)<.035;if(bl)f='blink'+f.slice(f.indexOf('|'));this.f.material.map=face(f);this.bt.visible=o.btn!=='none';this.bs='';if(o.btn!=='none')this.bt.st(this.bs=o.btn||'grey');this.bt.push(o.push||0);return this}}
// arm to chest: use these angles
export const PRESS=[-1.28,.62];
// ---- particles
const PM=new T.InstancedMesh(rbg(1,1,1,.25,2),new T.MeshStandardMaterial({color:'#fff',roughness:.9}),1400);PM.frustumCulled=false;PM.castShadow=false;sc.add(PM);PM.setColorAt(0,new T.Color('#fff'));let pn=0;const po=new T.Object3D(),pc=new T.Color();
export const P=(x,y,z,s,c='#ffffff',r=0)=>{if(pn>=1400)return;po.position.set(x,y,z);po.rotation.set(r,r*1.7,r*.6);if(Array.isArray(s))po.scale.set(...s);else po.scale.setScalar(s);po.updateMatrix();PM.setMatrixAt(pn,po.matrix);PM.setColorAt(pn,pc.set(c));pn++};
const GM=new T.InstancedMesh(rbg(1,1,1,.25,2),new T.MeshBasicMaterial({color:'#fff',toneMapped:false}),80);GM.frustumCulled=false;sc.add(GM);let gn=0;export const FL=(x,y,z,s,c,r)=>{po.position.set(x,y,z);po.rotation.set(r,r*1.7,r*.6);po.scale.setScalar(s);po.updateMatrix();GM.setMatrixAt(gn,po.matrix);GM.setColorAt(gn,pc.set(c));gn++};
export const p0=()=>{pn=0;gn=0},p1=()=>{GM.count=gn;GM.instanceMatrix.needsUpdate=true;if(GM.instanceColor)GM.instanceColor.needsUpdate=true;PM.count=pn;PM.instanceMatrix.needsUpdate=true;PM.instanceColor.needsUpdate=true};
export const burst=(x,y,z,t,n=50,v=9,s=.5,c=['#ffffff','#e6efff'],seed=0,g=14)=>{if(t<0||t>2.2)return;for(let i=0;i<n;i++){const a=hash(i+seed)*6.28,e=hash(i*3.1+seed)*1.2+.15,q=v*(.35+.65*hash(i*7.7+seed)),k=s*(.4+hash(i*1.9+seed))*(1-t/2.2);const yy=y+Math.sin(e)*q*t*1.3-g*t*t*.5;P(x+Math.cos(a)*Math.cos(e)*q*t,Math.max(y-.3,yy),z+Math.sin(a)*Math.cos(e)*q*t,Math.max(.01,k),c[i%c.length],i+t*4)}};
export const smoke=(x,y,z,t,n=8,s=1,c='#f4f4fa')=>{for(let i=0;i<n;i++){const a=((t*.35+i/n)%1);P(x+Math.sin(i*2+t)*.3+a*1.6,y+a*5,z,s*(.3+a*.9)*(1-a*a),c,i)}};
export const flakes=(t,n=170)=>{const f=new T.Vector3();cam.getWorldDirection(f);const c=cam.position;for(let i=0;i<n;i++){const d=6+26*hash(i),x=c.x+f.x*d+(hash(i*2.3)-.5)*26+Math.sin(t+i)*.6,z=c.z+f.z*d+(hash(i*5.1)-.5)*16,y=c.y+f.y*d-9+((hash(i*3.7)*18-t*3.2)%18+18)%18;P(x,y,z,.05+.05*hash(i*9),'#ffffff',i)}};
