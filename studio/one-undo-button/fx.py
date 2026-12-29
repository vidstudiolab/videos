def bp(x,a,b):return lpf(x,b)-lpf(x,a)
def crowd_n(d,g=1):t=tt(d);return bp(r.normal(size=len(t)),500,1900)*np.minimum(1,t/.15)*np.minimum(1,(d-t)/.25)*(1+.35*np.sin(t*23)*np.sin(t*7))*1.5*g
def boo(d):
    t=tt(d);y=np.zeros(len(t))
    for k in range(9):
        f=r.uniform(115,210)*(1-.18*t/d)+3*np.sin(t*r.uniform(20,34)+k);p=2*np.pi*np.cumsum(f)/sr+k;y+=sum(np.sin(p*h)/h for h in(1,2,3,4))
    return lpf(y,620)*np.minimum(1,t/.12)*np.minimum(1,(d-t)/.3)*.3
def click():return np.concatenate([boom(.09,240)*1.2,tick(),tick()])
def wind(d):t=tt(d);return lpf(r.normal(size=len(t)),700,420)*(.5+.5*np.sin(t*2.2))*np.minimum(1,t/.2)*np.minimum(1,(d-t)/.3)*1.6
def slidef(d):t=tt(d);return bp(r.normal(size=len(t)),900,3200)*(.7+.3*np.sin(t*31))*np.minimum(1,t/.08)*np.minimum(1,(d-t)/.12)*.9
def creak(d=.5):t=tt(d);f=130+70*np.sin(t*9)+260*t;return np.tanh(2*np.sin(2*np.pi*np.cumsum(f)/sr))*np.sin(np.pi*t/d)*(np.sin(2*np.pi*34*t)>.1)
def rewind(d=.9):t=tt(d);f=300+2200*(t/d)**2;return np.sin(2*np.pi*np.cumsum(f)/sr+4*np.sin(t*120))*np.sin(np.pi*t/d)*.7
def pad(a,b,n,g):
    d=b-a;t=tt(d);y=sum(np.sin(2*np.pi*m(k)*t+.6*np.sin(t*1.3+k)) for k in n);put(mu,a,y*np.minimum(1,t/.5)*np.minimum(1,(d-t)/.5),g)
def horn(d=.4):t=tt(d);return np.tanh(3*(np.sin(2*np.pi*440*t)+np.sin(2*np.pi*554*t)))*np.minimum(1,t/.01)*np.minimum(1,(d-t)/.05)
e=lambda s:[l['end'] for l in L if l['shot']==s][0]
wh({12,13,15,19,22,28})
# music
sect(0,st[11]-.0,152,[60,57,65,67],[0,7,12,7,4,7,12,16],.11,1)
sect(st[11],w(11,'slammed'),176,[57,57,53,55],[0,3,7,12,7,3,7,12],.13,1)
pad(st[13],st[16],[45,52,57],.05)
sect(st[16],w(18,'hit'),168,[57,56,55,53],[0,None,7,None,3,None,7,12],.13,1)
pad(w(21,"i'm"),e(21)+.5,[43,44],.10)
x=w(21,"i'm");k=.34
while x<e(21)+.45:put(fx,x,boom(.25,75),.8);put(fx,x+.12,boom(.2,65),.5);x+=k;k*=.93
sect(st[23],st[26],84,[57,53,60,55],[0,None,7,None,12,None,7,None],.13)
pad(st[23],st[26],[45,57,60,64],.028)
sect(st[27]-.05,e(28)+.2,88,[60,65,57,65],[0,7,12,16,19,16,12,7],.13);pad(st[27],e(28)+.3,[48,60,64,67],.03)
sect(st[30]+.02,D,152,[60],[0,7,12,7,4,7,12,16],.11,1)
# effects
put(fx,0,clink(),.5);put(fx,w(1,'crush')-.02,boom(.5,90),.8);put(fx,st[2]+.45,ding(),.3);put(fx,w(3,'undo')-.05,pop(420),.8);put(fx,w(3,'undo')+.02,ding(),.35)
put(fx,w(4,'press')+.12,click(),1);put(fx,w(4,'today')-.45,rewind(.8),.4)
for i in range(3):put(fx,w(5,'nobody')-.1+i*.12,pop(300+90*i,.12,1.6),.7)
for i in range(6):put(fx,st[6]+.12+i*.22,clink(),.25)
put(fx,st[7]+.12,boing(),.45)
go=st[9]-st[8]-.32
for i,q in enumerate((0,.36,.7)):put(fx,st[8]+go*q+.02,horn(.13),.17)
put(fx,st[8]+go,horn(.42)*1,.26);put(fx,st[8]+go,crowd_n(3.2),.28)
put(fx,st[9],slidef(st[11]-st[9]),.33);put(fx,st[9]+.1,squeak(),.25);put(fx,st[10]+.35,whoosh(.6),.7)
put(fx,st[11],slidef(w(11,'slammed')-st[11]+.1),.33)
put(fx,w(11,'slammed'),click(),1.3);put(fx,w(11,'slammed')+.55,click(),1.0)
for i in range(5):put(fx,st[12]+.12+i*.242,click(),.4)
put(fx,st[13],boom(1.1,60),.8);put(fx,w(14,'scratched')-.05,whoosh(.4),.4)
for i in range(3):put(fx,w(14,'scratched')+.15+i*.16,creak(.13),.12)
put(fx,st[15],boom(1,50),.9);put(fx,st[16],slidef(st[17]-st[16]),.33);put(fx,st[17],slidef(w(18,'hit')+.28-st[17]),.2)
c=w(18,'hit')+.28;put(fx,c,boom(1,60),1.0);put(fx,c,splash(),.55);put(fx,c,crack(),.5);put(fx,c+.02,fwoomp(),.45)
put(fx,st[19],wind(st[20]-st[19]),.5);put(fx,st[19]+.6,squeak(),.3)
put(fx,st[20],boo(e(20)-st[20]+.35),.3);put(fx,w(20,'out')-.05,boom(.4,120),.8)
ck=e(21)+.55;put(fx,ck,crack(),1.6);put(fx,ck,boom(.4,140),.8);put(fx,ck+.1,creak(.2),.5)
br=ck+.25;put(fx,br,rumble(1.3),1.2)
for i in range(9):put(fx,br+.05+i*.09,crack(),.8);put(fx,br+.08+i*.11,boom(.4,110+10*(i%3)),.5)
put(fx,st[22],wind(st[23]-st[22]),.4);put(fx,st[22]+.55,boom(.3,150),.4)
for i in range(5):put(fx,st[24]+.4+i*.5,whoosh(.7),.25)
h=w(26,'crushed')+.05;put(fx,h-.2,whoosh(.2),.4);put(fx,h,boom(1,55),1.0);put(fx,h,crack(),.7);put(fx,h+.05,rumble(.7),.45);put(fx,h+.5,squeak(),.2)
put(fx,w(27,'so')+.05,slidef(.55),.35);put(fx,w(27,'so')+.62,boom(.3,120),.5);put(fx,w(28,'last')-.1,ding(),.3)
put(fx,st[29],crickets(e(29)-st[29]+.7),.03);z=st[30]-.16;put(fx,z,click(),.8);put(fx,z+.02,rewind(.5),.4)
