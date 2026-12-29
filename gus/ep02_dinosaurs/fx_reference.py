import json,numpy as np,soundfile as sf
from numpy.random import default_rng
T=json.load(open('timing.json'));sr=48000;D=T['dur'];N=int(D*sr);r=default_rng(3)
v,vs=sf.read('voice.wav');v=np.interp(np.arange(N)/sr,np.arange(len(v))/vs,v)
fx=np.zeros(N);mu=np.zeros(N)
L=T['lines']
def w(s,k,n=0):return [x[1] for l in L if l['shot']==s for x in l['words'] if k in x[0].lower()][n]
st={};[st.setdefault(l['shot'],l['start']-.1) for l in L]
def put(b,t,a,g=1):
    i=max(0,int(t*sr));a=a[:max(0,N-i)];b[i:i+len(a)]+=a*g
tt=lambda d:np.arange(int(d*sr))/sr
def lpf(x,f0,f1=None):
    f=np.linspace(f0,f1 or f0,len(x));y=np.zeros(len(x));z=z2=0.
    k=1-np.exp(-2*np.pi*f/sr)
    for i in range(len(x)):
        z+=k[i]*(x[i]-z);z2+=k[i]*(z-z2);y[i]=z2
    return y
def whoosh(d=.32):t=tt(d);x=r.normal(size=len(t));y=lpf(x,600,4200)-lpf(x,200,500);return y/np.abs(y).max()*np.sin(np.pi*t/d)**2
def boom(d=.9,f=70):t=tt(d);p=2*np.pi*np.cumsum(f*(.45+.55*np.exp(-t*14)))/sr;return np.sin(p)*np.exp(-t*5)+.25*lpf(r.normal(size=len(t)),300)*np.exp(-t*9)*6
def pop(f=500,d=.09,u=2.2):t=tt(d);return np.sin(2*np.pi*np.cumsum(f*(1+(u-1)*t/d))/sr)*np.exp(-t*28)
def crack():
    y=np.zeros(int(.45*sr))
    for k in range(9):
        i=int(r.uniform(0,.28)*sr);t=tt(.03);y[i:i+len(t)]+=r.normal(size=len(t))*np.exp(-t*220)*r.uniform(.4,1)
    return y
def roar(d=1.6):
    t=tt(d);f=95*(1+.5*np.sin(np.pi*np.minimum(1,t/d*1.1)))+9*np.sin(t*70);p=2*np.pi*np.cumsum(f)/sr;x=sum(np.sin(p*k+k)/k**.7 for k in range(1,14))*(1+.6*np.sin(2*np.pi*31*t))+r.normal(size=len(t))*2.2
    y=lpf(x,1500,700);y=np.tanh(y*1.3);return y*np.minimum(1,t/.1)*np.minimum(1,(d-t)/.5)
def boing(d=.5):t=tt(d);return np.sin(2*np.pi*np.cumsum(180+160*np.exp(-t*3)*np.sin(t*50)+300*t)/sr)*np.exp(-t*5)
def squeak():
    t=tt(.42);f=np.where(t<.2,900+500*np.sin(np.pi*t/.2),1150+650*np.sin(np.pi*(t-.2)/.22));e=np.abs(np.sin(np.pi*t/.21))**.6
    p=2*np.pi*np.cumsum(f)/sr;return (np.sin(p)+.35*np.sin(2*p)+.15*np.sin(3*p))*e
def ding():t=tt(1);return (np.sin(2*np.pi*1318*t)+.5*np.sin(2*np.pi*1976*t))*np.exp(-t*6)
def slide(d,a,b):t=tt(d);return np.sin(2*np.pi*np.cumsum(np.linspace(a,b,len(t))+12*np.sin(t*38))/sr)*np.sin(np.pi*t/d)**.4
HARD={9,15,16,20,25}
for s in st:
    if s!=1 and s not in HARD:put(fx,st[s]-.14,whoosh(),.34)
def thud(t,g=1):put(fx,t,boom(.6,110),.75*g)
def flap(d=.34):t=tt(d);return lpf(r.normal(size=len(t)),700,250)*np.sin(np.pi*t/d)**2*5
def splash():
    t=tt(.6);y=lpf(r.normal(size=len(t)),900,250)*np.exp(-t*9)*6
    for k in range(6):q=pop(r.uniform(160,320),.08,.5);z=int(r.uniform(0,.3)*sr);y[z:z+len(q)]+=q*.5
    return y
def screech():t=tt(.7);f=1500+500*np.sin(np.pi*t/.7)+90*np.sin(t*190);return np.tanh(2*np.sin(2*np.pi*np.cumsum(f)/sr))*np.sin(np.pi*t/.7)**.7
def buzz(d):t=tt(d);return np.tanh(3*np.sin(2*np.pi*np.cumsum(210+18*np.sin(t*11))/sr))*np.sin(np.pi*t/d)*(.6+.4*np.sin(t*7))
def tick():t=tt(.03);return np.sin(2*np.pi*2100*t)*np.exp(-t*160)

for i in(0,1.25,2.5):t=tt(.8);put(fx,i,lpf(r.normal(size=len(t)),500)*(1+.7*np.sin(t*210))*np.sin(np.pi*t/.8)*2,.22)
for i in(.75,1.05,2.0):t=tt(.26);put(fx,i,lpf(r.normal(size=len(t)),1700)*np.sin(np.pi*t/.26)*1.4,.35)
put(fx,0,boom(.9,55),.5)
t=tt(.55);sl=lpf(r.normal(size=len(t)),500,3200)*np.sin(np.pi*t/.55)*2.2*(1+.6*np.sin(t*95));put(fx,w(2,'now')-.12,sl,.7);put(fx,w(2,'now')-.1,slide(.5,220,640),.16);put(fx,w(2,'pillow')-.15,pop(300,.2,.5),.5)
put(fx,st[3]+.05,pop(500,.1),.4);put(fx,w(3,'humans')-.2,pop(300,.2,.5),.4)
x=st[21]+.1
while x<w(21,'twenty'):put(fx,x,tick(),.35);x+=.14
put(fx,w(21,'twenty')-.05,ding(),.25)
for q in range(5):t=tt(.05);put(fx,w(4,'climbs')-.1+q*.15,lpf(r.normal(size=len(t)),1200)*np.exp(-t*60),.6)
for i in range(3):t=tt(.65);put(fx,st[5]+.5+i*.62,lpf(r.normal(size=len(t)),350)*np.sin(np.pi*t/.65)*3,.4)
put(fx,w(5,"that's")-.14,boom(.7,90),.5);put(fx,st[6]+.02,boing(),.4);put(fx,st[6]+.42,slide(max(.4,st[22]-st[6]-.5),600,1500),.08)
put(fx,st[22]+.05,slide(.8,1300,800),.07);put(fx,w(22,'catches')+.1,boom(.4,140),.6);put(fx,w(22,'quetz')-.25,screech(),.1)
x=w(22,'catches')
while x<st[23]:put(fx,x,flap(),.4);x+=2*np.pi/5.2/2
put(fx,w(22,'wide')-.1,pop(450),.4);S=w(23,'soft');put(fx,st[23]+.1,slide(S-.25-st[23],1500,380),.09);put(fx,S-.2,splash(),.9);thud(S-.2);put(fx,w(23,"it's"),pop(260,.2,.6),.6);put(fx,w(23,"it's")+.3,buzz(st[25]-w(23,"it's")-.3),.035)
put(fx,w(25,'seventeen')-.1,ding(),.25);put(fx,w(25,'gus')-.1,pop(330,.15,.6),.5);put(fx,w(25,'gus'),buzz(1.3),.035)
put(fx,w(7,'once'),boom(1.1,60),1);put(fx,w(7,'twice'),boom(1.2,58),1.2);put(fx,st[8]+.1,roar(1.9),.5);put(fx,st[8]+.2,boom(1.2,50),.8);thud(w(8,'shatters')+.05,1.1);put(fx,w(8,'shatters')+.05,crack(),.8)
put(fx,w(9,'fine')-.15,ding(),.12);put(fx,w(10,'freezes')-.45,pop(900,.08,.4),.5)
t=tt(1.1);put(fx,st[11]-.6,lpf(r.normal(size=len(t)),260)*(1+np.sin(t*150))*np.sin(np.pi*t/1.1)*3,.35);put(fx,w(11,'myth'),boom(.35,170),.9)
for q in(0,.28):t=tt(.24);put(fx,w(11,'nose')+q,lpf(r.normal(size=len(t)),1800)*np.sin(np.pi*t/.24)*1.4,.4)
put(fx,w(11,'gus'),buzz(1.5),.035)
x=st[12]
while x<w(24,'swings'):put(fx,x,boom(.4,75),.5);x+=np.pi/9
x=st[12]
while x<st[24]+.5:t=tt(.05);put(fx,x,lpf(r.normal(size=len(t)),1500)*np.exp(-t*70),.5);x+=np.pi/15
put(fx,w(12,'twelve')-.1,pop(400),.4);put(fx,w(12,'gus')+.05,pop(300,.2,.5),.5)
put(fx,w(24,'swings')+.25,whoosh(.6),.8);G=w(24,'gus');put(fx,G-.02,boom(.5,150),1.1);put(fx,G,boing(.6),.35);put(fx,G,splash(),.35);put(fx,G+.1,slide(.7,500,1600),.08)
put(fx,st[13]+.5,slide(.9,1100,300),.08)
t=tt(1.5);put(fx,w(14,'opens'),lpf(r.normal(size=len(t)),500)*(1+.7*np.sin(t*170))*np.sin(np.pi*t/1.5)*2.4,.4)
put(fx,w(15,'crack'),crack(),1);put(fx,w(16,'egg')-.1,pop(380,.14),.7);put(fx,w(16,'egg')-.08,crack(),.5);put(fx,w(16,'just'),ding(),.22);put(fx,w(17,'gus')+.42,squeak(),.26)
put(fx,w(18,'mom'),pop(300,.22,.45),.5);d=D-st[19];t=tt(d);put(fx,st[19],lpf(r.normal(size=len(t)),220,900)*(t/d)**2*5,.55);put(fx,D-.32,boom(.32,60),.9)
# plucked music, original pattern
def pluck(f,d=.4,b=1):t=tt(d);return (np.sin(2*np.pi*f*t)+.5*np.sin(4*np.pi*f*t)*b+.22*np.sin(6*np.pi*f*t)*b)*np.exp(-t*9)*np.minimum(1,t*400)
m=lambda n:440*2**((n-69)/12)
def sect(a,b,bpm,ch,pat,g,kick=0):
    q=60/bpm/2;x=a;i=0
    while x<b-.05:
        c=ch[(i//8)%len(ch)]
        if i%4==0:put(mu,x,pluck(m(c-24),.5),g*1.3)
        n=pat[i%len(pat)]
        if n is not None:put(mu,x,pluck(m(c+n),.35),g*.8)
        if kick and i%2==0:put(mu,x,boom(.2,95),g*1.1)
        if i%2:t=tt(.03);put(mu,x,r.normal(size=len(t))*np.exp(-t*150),g*.14)
        x+=q;i+=1
sect(0,st[3],76,[60,65],[0,None,None,7,None,None,4,None],.09)
sect(st[3],st[6],112,[60,57,65,67],[0,None,7,4,None,7,12,None],.11)
sect(st[6],w(23,'soft')-.3,148,[62,65,60,67],[0,7,12,7,4,7,12,16],.11,1)
sect(w(23,"it's"),st[7],96,[60,58],[0,None,3,None,7,None,3,None],.1)
for s,e in[(st[7],st[12])]:
    t=tt(e-s);put(mu,s,(np.sin(2*np.pi*55*t)+.6*np.sin(2*np.pi*82.4*t+np.sin(t*2)))*np.minimum(1,t/.6)*(.7+.3*np.sin(t*4)),.07)
    sect(s,e,76,[57,56],[0,None,None,1],.08)
sect(st[12],st[13]+.5,164,[57,57,53,52],[0,12,7,12,3,12,7,12],.12,1)
t=tt(st[16]-st[13]-.5);put(mu,st[13]+.5,np.sin(2*np.pi*np.linspace(65,98,len(t)).cumsum()/sr)*np.minimum(1,t),.08)
sect(st[16]+.4,st[19],92,[65,60,62,58],[0,4,7,12,7,4,7,4],.1)
def fast_env(x):
    b=960;e=np.array([np.abs(x[i:i+b]).max() for i in range(0,len(x),b)]);e=np.convolve(e,np.ones(9)/9,'same');return np.interp(np.arange(len(x)),np.arange(len(e))*b,e)
e=np.clip(fast_env(v)/.3,0,1);mix=v*.95+fx*.5*(1-.35*e)+mu*(1-.45*e)
mix=np.tanh(mix*1.1)*.92;sf.write('mix.wav',np.stack([mix,mix],1),sr);print(D,np.abs(mix).max())
