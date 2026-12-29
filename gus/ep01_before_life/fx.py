wh({4,10,12,15,16,18,19})

q9=w(1,'alone')+.25
def bla(f):
    t=tt(.13);p=2*np.pi*f*t;return (np.sin(p)+.6*np.sin(2*p)+.4*np.sin(3*p))*np.sin(np.pi*t/.13)
x=0.
while x<q9:
    for f in(150,210,280,120):put(fx,x+r.uniform(0,.08),bla(f*r.uniform(.8,1.35)),.07)
    x+=.12
for i in range(5):put(fx,.12+i*.3,pop(500+i*60),.4)
for i in(.5,1.2,1.9):put(fx,i,ding(),.12)
put(fx,q9,whoosh(.4),.7);put(fx,q9+.12,boom(.7,70),.5)
t=tt(w(2,'finally')-q9-.2);put(fx,q9+.3,lpf(r.normal(size=len(t)),420)*(.5+.5*np.sin(t*1.9))*np.sin(np.pi*t/t[-1]),.5)
put(fx,w(2,'finally')-.12,ding(),.3)
put(fx,st[3]+.05,pop(500,.1),.4)
for k in('animals','plants','germ'):put(fx,w(3,k)-.2,boom(.3,170),.6)
a0=w(4,'without');put(fx,a0-.02,pop(300,.2,2.4),.6);put(fx,a0,slide(st[5]-.6-a0,500,900),.05)
x=a0
while x<st[5]-.6:put(fx,x,tick(),.4);x+=.17
put(fx,st[5]-.5,pop(200,.15,.5),.8);put(fx,st[5]-.48,boom(.3,150),.6)
put(fx,st[5],sea(st[6]-st[5]),.12);put(fx,w(5,'iron')-.1,ding(),.2)
put(fx,st[6]+.1,rumble(1.6),.4);t=tt(2);put(fx,w(6,'enormous')-.3,(np.sin(2*np.pi*110*t)+np.sin(2*np.pi*138.6*t)+np.sin(2*np.pi*164.8*t)+np.sin(2*np.pi*220*t))*np.minimum(1,t/.08)*np.exp(-t*1.6),.22);put(fx,w(6,'fifteen')-.1,ding(),.2)
d=st[9]-st[7];t=tt(d);put(fx,st[7],lpf(r.normal(size=len(t)),300,1500)*np.minimum(1,t/1.6)*3,.35);steps(st[7]+.5,st[8])
put(fx,w(8,'surfs')-.05,boing(.5),.3);put(fx,w(8,'bad'),pop(300,.2,.5),.4);put(fx,st[9]-.1,splash(),.7)
put(fx,w(9,"it's"),rumble(1.4),.9);put(fx,st[10],boom(1.4,55),1.3);put(fx,st[10],rumble(1.6),.9);put(fx,st[10]+.1,slide(1,500,1600),.1)
for k,f in((w(11,'sets'),(700,350)),(w(11,'rises'),(350,700)),(w(11,'sets',1),(700,350)),(w(11,'whole'),(350,900))):put(fx,k-.05,slide(.42,*f),.1)
put(fx,w(11,'ten')-.3,pop(450),.4);put(fx,w(12,'fine')-.15,ding(),.12)
q0=w(13,'asteroids')-.3
for i in range(7):put(fx,q0+i*.32,slide(.9,1500-i*60,300),.035);put(fx,q0+1.2+i*.3,boom(.6,80),.5)
steps(q0,st[14]);put(fx,w(13,'water')-.2,pop(600,.12),.4)
h=w(14,'inch')-.05;put(fx,h-.7,slide(.7,1400,300),.08);put(fx,h,boom(1.2,60),1.2);put(fx,h,crack(),.8);f=w(14,'falls');put(fx,f-.2,slide(max(.4,w(14,'pond')-f+.2),1200,400),.08);put(fx,w(14,'pond')+.1,splash(),.7)
for i in range(18):put(fx,st[15]+.1+i*.17,pop(r.uniform(300,900),.06,1.8),.14)
put(fx,w(15,'bacteria')-.3,pop(400,.14),.5)
for i in range(12):put(fx,st[16]+i*.1,squeak()[:int(.2*sr)],.05)
put(fx,w(17,'fish')-.12,pop(500),.5);put(fx,w(17,'dinosaurs')-.05,roar(.6),.25);put(fx,w(17,'monkeys')-.1,squeak(),.2);put(fx,w(17,'you')-.1,ding(),.25)
put(fx,w(18,'one')-.2,ding(),.2);put(fx,w(18,'sandwich')-.3,pop(330,.2,.5),.6)
t=tt(.9);put(fx,st[19]+.1,np.sin(2*np.pi*np.cumsum(70+40*np.sin(t*14)+20*np.sin(t*31))/sr)*np.sin(np.pi*t/.9),.35);put(fx,w(19,'that')-.15,boom(.35,120),.5)
sect(0,q9,178,[62,63,65,66],[0,12,7,12,3,12,7,15],.13,1)
sect(w(2,'finally')-.1,st[4],108,[57,53,60,55],[0,None,7,3,None,7,12,None],.11)
sect(st[4],st[5]-.5,150,[57,58],[0,1,0,1],.09)
sect(st[5],st[7],100,[57,60,53,55],[0,None,7,12,None,7,3,None],.1)
sect(st[7],st[9],168,[57,57,53,55],[0,12,7,12,3,12,7,12],.12,1)
sect(st[9],w(9,"it's"),96,[65,60],[0,4,7,4],.1)
sect(st[10]+.5,st[14],140,[57,60,55,53],[0,7,12,7,3,7,12,15],.1,1)
sect(st[15],st[16],92,[60],[0,None,3,None],.08)
party(st[16],st[18],172)
sect(st[18],st[19],104,[60,65,57,55],[0,4,7,12,7,4,7,4],.1)
