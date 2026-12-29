import sys
V=sys.argv[1]
import json,numpy as np,soundfile as sf
from numpy.random import default_rng
T=json.load(open(V+'/timing.json'));sr=48000;D=T['dur'];N=int(D*sr);r=default_rng(3)
v,vs=sf.read(V+'/voice.wav');v=np.interp(np.arange(N)/sr,np.arange(len(v))/vs,v)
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
def thud(t,g=1):put(fx,t,boom(.6,110),.75*g)
def flap(d=.34):t=tt(d);return lpf(r.normal(size=len(t)),700,250)*np.sin(np.pi*t/d)**2*5
def splash():
    t=tt(.6);y=lpf(r.normal(size=len(t)),900,250)*np.exp(-t*9)*6
    for k in range(6):q=pop(r.uniform(160,320),.08,.5);z=int(r.uniform(0,.3)*sr);y[z:z+len(q)]+=q*.5
    return y
def screech():t=tt(.7);f=1500+500*np.sin(np.pi*t/.7)+90*np.sin(t*190);return np.tanh(2*np.sin(2*np.pi*np.cumsum(f)/sr))*np.sin(np.pi*t/.7)**.7
def buzz(d):t=tt(d);return np.tanh(3*np.sin(2*np.pi*np.cumsum(210+18*np.sin(t*11))/sr))*np.sin(np.pi*t/d)*(.6+.4*np.sin(t*7))
def tick():t=tt(.03);return np.sin(2*np.pi*2100*t)*np.exp(-t*160)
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

def wh(hard):
    for s in st:
        if s!=1 and s not in hard:put(fx,st[s]-.14,whoosh(),.34)
def rumble(d,g=1):t=tt(d);return lpf(r.normal(size=len(t)),180)*np.sin(np.pi*t/d)**.5*6*g
def sea(d):t=tt(d);return lpf(r.normal(size=len(t)),900,500)*(.6+.4*np.sin(t*1.7))*2
def steps(a,b,q=np.pi/15):
    x=a
    while x<b:t=tt(.05);put(fx,x,lpf(r.normal(size=len(t)),1500)*np.exp(-t*70),.5);x+=q
def party(a,b,bpm=170):sect(a,b,bpm,[72,69,65,67],[0,4,7,12,7,4,7,12],.13,1)
def fwoomp():t=tt(.5);y=lpf(r.normal(size=len(t)),200,2600);return y/np.abs(y).max()*np.exp(-((t-.09)/.09)**2)+boom(.5,120)*.8
def clink():t=tt(.25);return (np.sin(2*np.pi*2900*t)+.7*np.sin(2*np.pi*4370*t)+.5*np.sin(2*np.pi*6100*t))*np.exp(-t*34)
def growl(d=1.4):t=tt(d);return lpf(r.normal(size=len(t)),500)*(1+.8*np.sin(t*165))*np.sin(np.pi*t/d)*2.6
def crickets(d):t=tt(d);return np.sin(2*np.pi*4300*t)*(np.sin(2*np.pi*26*t)>0)*(np.sin(2*np.pi*1.4*t)>.1)
exec(open(V+'/fx.py').read())
def fast_env(x):
    b=960;e=np.array([np.abs(x[i:i+b]).max() for i in range(0,len(x),b)]);e=np.convolve(e,np.ones(9)/9,'same');return np.interp(np.arange(len(x)),np.arange(len(e))*b,e)
e=np.clip(fast_env(v)/.3,0,1);mix=v*.95+fx*.5*(1-.35*e)+mu*(1-.45*e)
mix=np.tanh(mix*1.1)*.92;sf.write(V+'/mix.wav',np.stack([mix,mix],1),sr);print(D,np.abs(mix).max())
