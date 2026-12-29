# patches the base 3D world: ground, plants, rocks, mountains, clouds
head=r(head,"const hh=(x,z)=>{","const hh=(x,z)=>{const q=Math.max(0,Math.abs(z+2)-12)/30;return Math.min(q*q,1)*2.2*(1+Math.sin(x*.09))+(Math.abs(z+1)>4?.08*Math.sin(x*.9+z*.7):0);")
for x,y in(("'#8fb552'","'#dcb75f'"),("'#6f9a42'","'#c99b45'"),("'#cdb476'","'#e2c48c'")):head=r(head,x,y)
head=r(head,"i<150;i++){const x=rr(-95,95),z=rr(-52,-9.5),s=rr(1.5,3.1)","i<46;i++){const x=rr(-95,95),z=rr(-52,-11),s=rr(1.3,2.3)")
head=r(head,"tl.push([x,y+3.9*s,z,s,rr(0,6),0,0,['#5fa04a','#4c8f4c','#79b04a'][i%3]])","tl.push([x,y+3.9*s,z,s,rr(0,6),0,0,['#7f9a3c','#6d8a38','#94a648'][i%3]])")
head=r(head,"i<420;i++","i<900;i++");head=r(head,"const s=rr(.35,1);fe.push","const s=rr(.45,1.1);fe.push")
head=r(head,"['#6bb04e','#4f9c55','#92bf4b','#3f8a50'][i%4]","['#e0b64e','#cf9f3c','#ecc868','#b98f3a'][i%4]")
head=r(head,"i<120;i++","i<34;i++");head=r(head,"['#5b9a4a','#478650','#7aa845'][i%3]","['#8c9c44','#74883c','#a0a850'][i%3]")
head=r(head,"inst(leafG(11,2.1,.3,1.7,.75),lm,tl);inst(leafG(9,1.25,.17,.75,.7),lm,fe)","inst(canopy(),lam('#fff'),tl);inst(leafG(13,.55,.05,-.2,.95),lm,fe)")
head=r(head,"function leafG(","""function canopy(){const P=[],N=[],I=[];for(const[x,y,z,a,b]of[[0,0,0,1.5,.34],[1.1,-.22,.3,.95,.26],[-1.05,-.16,-.2,1.05,.28],[.1,.2,-.4,1,.3],[-.2,-.28,.9,.8,.22]]){const g=new T.SphereGeometry(1,18,10),p=g.attributes.position,b0=P.length/3;for(let i=0;i<p.count;i++){const k=1+.07*Math.sin(p.getX(i)*9)*Math.cos(p.getZ(i)*9);P.push(x+p.getX(i)*a*k,y+p.getY(i)*b,z+p.getZ(i)*a*k)}for(const q of g.index.array)I.push(q+b0)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g}
function leafG(""")
head=r(head,"const VC=[-9,99]","const VC=[-140]")
head=r(head,"['#6d9a8a','#7ba79a','#5f8c84'][i%3]","['#b79a78','#c4a784','#a98c70'][i%3]")
head=r(head,"new T.CylinderGeometry(.13,.27,4,9,10)","new T.CylinderGeometry(.1,.2,4,9,10)")
