import sys,re
V=sys.argv[1];m=open('base/main.js').read()
i=m.index("// ---- shots");j=m.index("const F={");k=m.index("function lines(")
head,setup,tail=m[:i],m[i:j],m[k:]
def r(s,a,b):
    assert a in s,a[:90];return s.replace(a,b,1)
head=r(head,"'timing.json'","'%s/timing.json'"%V)
a=head.index("function mood(m)");b=head.index("const lam=")
head=head[:a]+open('mood.js').read()+head[b:]
head=r(head,"const w=this.c.width,h=this.c.height,k=U*s/p;","if(tint==='#fff')tint=TINT;const w=this.c.width,h=this.c.height,k=U*s/p;")
head=r(head,"const inst=(g,m,L,sh=true)=>{","const inst=(g,m,L,sh=true)=>{if(!L.length)return;")
exec(open(V+'/world.py').read())
props="""
const PR=[...Array(9)].map(()=>new Spr(1000,1000,(c,o)=>o.d(c,o))),habs=[...Array(5)].map(()=>new Spr(800,900,C.hab)),catS=new Spr(1700,1100,C.cat);
const prop=(i,pos,d,o={},s={})=>PR[i].show(pos,{d,...o},{p:3,oy:.5,...s});const hab=(i,pos,o,s={})=>habs[i].show(pos,o,{p:2.4,oy:.93,...s});
const EXTRA=[...PR,...habs,catS];
"""
fx=open(V+'/shots.js').read()
xi=fx.index("const F={")
out=head+props+setup+fx[:xi]+fx[xi:]+"\n"+tail
out=r(out,"DIRT=[7,9,10,12,24].includes(s.id);","DIRT=false;for(const q of EXTRA)q.g.visible=false;if(window.RESET)RESET();")
out=re.sub(r"const HARD=new Set\(\[[^\]]*\]\)","const HARD=new Set(HARDS)",out)
out=re.sub(r"\[3,9,15,17,20,21,22,25\]\.includes\(s\.id\)\|\|\(s\.id===16&&w\.a<wt\(16,'hunting'\)-\.4\)\?1500:1390","(typeof CAPY!=='undefined'&&CAPY[s.id])||(LOWCAP.includes(s.id)?1500:1390)",out)
assert 'HARDS)' in out and 'LOWCAP.' in out
# CAPY={scene:y} in shots.js moves the caption of one scene
open(V+'.js','w').write(out)
open(V+'.html','w').write(open('index.html').read().replace('src=main.js','src=%s.js'%V))
