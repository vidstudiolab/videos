import json,numpy as np,soundfile as sf
from numpy.random import default_rng
T=json.load(open('timing.json'));sr=48000;D=T['dur'];N=int(D*sr);r=default_rng(4);L=T['lines']
v,vs=sf.read('voice.wav');v=np.interp(np.arange(N)/sr,np.arange(len(v))/vs,v);fx=np.zeros(N);mu=np.zeros(N)
import re
def w(s,k,n=0):return [x[1] for l in L if l['shot']==s for x in l['words'] if re.sub('[^a-z]','',x[0].lower())==k][n]
st={l['shot']:max(0,l['start']-.12) for l in L}
def put(b,t,a,g=1):
    i=max(0,int(t*sr));a=a[:max(0,N-i)];b[i:i+len(a)]+=a*g
tt=lambda d:np.arange(int(d*sr))/sr
def band(x,a,b):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/sr);X*=1/(1+(f/b)**4)*(1-1/(1+(f/max(a,1))**4));return np.fft.irfft(X,len(x))
nz=lambda d:r.normal(size=int(d*sr))
def whoosh(d=.34):y=band(nz(d),500,3500);t=np.arange(len(y))/len(y);return y/np.abs(y).max()*np.sin(np.pi*t)**2
def pop(f=520,d=.1,u=2):t=tt(d);return np.sin(2*np.pi*np.cumsum(f*(1+(u-1)*t/d))/sr)*np.exp(-t*26)
def boom(d=.8,f=70):t=tt(d);return np.sin(2*np.pi*np.cumsum(f*(.45+.55*np.exp(-t*14)))/sr)*np.exp(-t*5)
def bell(f,d=1.1,k=5):t=tt(d);return (np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t)+.15*np.sin(6.02*np.pi*f*t))*np.exp(-t*k)*np.minimum(1,t*300)
def click():t=tt(.03);return np.sin(2*np.pi*2300*t)*np.exp(-t*170)
def splat():y=band(nz(.35),200,1800);t=tt(.35)[:len(y)];return y/np.abs(y).max()*np.exp(-t*14)+boom(.35,130)*.8
def buzz():t=tt(.42);return np.tanh(2*np.sin(2*np.pi*165*t))*(np.sin(2*np.pi*28*t)>-.2)*np.minimum(1,t*60)*np.minimum(1,(.42-t)*30)
def tick3(t0,g):
    for i in range(3):put(fx,t0+i*.13,pop([430,520,620][i],.08,1.3),g)
def dots(a,b,g=.16):
    x=a
    while x<b:tick3(x,g);x+=.74
def step(x):put(fx,x,band(nz(.06),150,1200)*np.exp(-tt(.06)*70)*3,.35)
def bark():t=tt(.16);f=420*(1+.5*np.sin(np.pi*t/.16));return np.tanh(3*np.sin(2*np.pi*np.cumsum(f)/sr))*np.sin(np.pi*t/.16)*.7
def ding(x,n=0,g=.5):put(fx,x,pop(520+n*90,.14,2),g);put(fx,x+.05,bell(1175*2**(n/12),.7,7),g*.6)
def creak(d,f0=90,f1=150):t=tt(d);f=np.linspace(f0,f1,len(t))+12*np.sin(2*np.pi*5*t);y=np.tanh(4*np.sin(2*np.pi*np.cumsum(f)/sr))*(.5+.5*np.sin(2*np.pi*23*t));return band(y,250,1800)*np.minimum(1,t/.1)*np.minimum(1,(d-t)/.1)
def drag(d,lo=200,hi=1500):t=tt(d);y=band(nz(d),lo,hi);return y/np.abs(y).max()*(.65+.35*np.sin(2*np.pi*17*t))*np.minimum(1,t/.05)*np.minimum(1,(d-t)/.08)
def rumble(d):t=tt(d);y=band(nz(d),25,170);return y/np.abs(y).max()*np.minimum(1,t/.4)*np.minimum(1,(d-t)/.15)
def zap(d):t=tt(d);return np.tanh(2*np.sin(2*np.pi*880*t+6*np.sin(2*np.pi*60*t)))*np.minimum(1,t*50)*np.minimum(1,(d-t)*20)
def ha(f):# syllabe de rire synthetique
    t=tt(.15);p=f*(1.12-.35*t/.15);s=sum(np.sin(2*np.pi*np.cumsum(p*h)/sr)*np.exp(-((f*h-850)/420)**2)+.5*np.sin(2*np.pi*np.cumsum(p*h)/sr)*np.exp(-((f*h-1500)/400)**2) for h in range(1,12));n=band(nz(.15),900,3000);return (s*.6+n/np.abs(n).max()*.18)*np.sin(np.pi*np.minimum(1,t/.15))**.7
def laugh(a,b,g=.2,n=9):
    for k in range(n):
        f=r.uniform(170,400);x=a+r.uniform(0,.22);sp=r.uniform(.17,.23);i=0
        while x<b-.12:
            put(fx,x,ha(f*(1-.02*(i%6))),g*r.uniform(.5,1)*min(1,(b-x)*2.2));x+=sp;i+=1
            if i%6==0:x+=r.uniform(.05,.2)
def tt_end(s):return [l for l in L if l['shot']==s][0]['end']
def stretch(d,f0=160,f1=620):# ballon qui gonfle
    t=tt(d);u=t/d;f=f0*(f1/f0)**(u**1.3)*(1+.03*np.sin(2*np.pi*31*t));y=np.tanh(2.5*np.sin(2*np.pi*np.cumsum(f)/sr))*(.6+.4*np.sin(2*np.pi*47*t));return band(y,150,3200)*np.minimum(1,t*40)*np.minimum(1,(d-t)*30)
def deflate(d,f0=700,f1=150):
    t=tt(d);u=t/d;y=band(nz(d),900,7000);f=f0*(f1/f0)**u*(1+.05*np.sin(2*np.pi*22*t));return (y/np.abs(y).max()*.7+.45*np.tanh(2*np.sin(2*np.pi*np.cumsum(f)/sr)))*np.minimum(1,t*50)*np.minimum(1,(d-t)*12)
def swell(x,d,g=.4):put(fx,x,stretch(d),g);put(fx,x+d-.03,pop(260,.2,2.2),g*1.3);put(fx,x+d,boom(.6,75),g*2.6)
def crk(a,b,g=.5,n=None,lo=700,hi=6000):# craquements
    n=n or int((b-a)*22)
    for i in range(n):
        x=a+(b-a)*(i+r.uniform(0,.9))/n;y=band(nz(.05),lo,hi)*np.exp(-tt(.05)*r.uniform(60,140));put(fx,x,y/np.abs(y).max(),g*r.uniform(.35,1))
        if i%4==0:put(fx,x,boom(.16,r.uniform(110,210)),g*.8)
def clink(f=2100,g=.4):return sum(a*np.sin(2*np.pi*f*h*tt(.5))*np.exp(-tt(.5)*(9+4*h)) for h,a in((1,1),(1.53,.6),(2.41,.35)))*g
def splash():y=band(nz(.6),400,5000);t=tt(.6);return y/np.abs(y).max()*np.exp(-t*6)*np.minimum(1,t*60)

hard=w(3.5,'harder')-.03;tuck=w(4,'tucked')-.05;hit=w(8.5,'too')-.02;jump=w(10.5,'jumped')-.12
for x in [st[x] for x in st if x not in(1,5.5,6.5,8,8.5)]:put(fx,x-.12,whoosh(),.2)
def heart(a,b,g=.8,p=.62):
    x=a
    while x<b:put(fx,x,boom(.25,60),g);put(fx,x+.17,boom(.22,52),g*.65);x+=p
def horn(x,f=392,d=.3,g=.2):
    t=tt(d);put(fx,x,np.tanh(2*(np.sin(2*np.pi*f*t)+np.sin(2*np.pi*f*1.26*t)))*np.minimum(1,t*60)*np.minimum(1,(d-t)*20),g)
def steps(a,b,p=.21,g=1):
    x=a
    while x<b:step(x);put(fx,x,boom(.09,170),.35*g);x+=p
# ouverture : la porte explose
put(fx,0,boom(.6,85),2.4);crk(0,.45,1.1,20);put(fx,.0,splat(),.8);put(fx,.1,whoosh(.45),.8);put(fx,.5,boom(.8,58),2.2);put(fx,.5,splat(),.7);crk(.5,.9,.4,8);steps(.7,st[2])
put(fx,st[1.5]+.06,whoosh(.5),.5);put(fx,st[1.5]+.66,pop(520,.12,1.8),.6);put(fx,w(1.5,'ticket')-.05,bell(1319,.8,6),.25)
steps(st[2],st[3]);
for i in range(int((st[3]-st[2])/.5)+1):put(fx,st[2]+.1+i*.5,click(),1.0)
put(fx,w(2,'ten')-.1,bell(523,1.4,3),.35)
put(fx,st[3]+.05,stretch(hard-st[3]-.05,130,620),.38);put(fx,st[3]+.1,creak(hard-st[3]-.1,120,220),.18)
put(fx,hard,whoosh(.25),.9);put(fx,hard+.16,boom(.7,62),2.2);put(fx,hard+.16,splat(),.7)
for i in range(4):put(fx,hard+.02+i*.13,np.sin(2*np.pi*(1300)*tt(.3))*np.exp(-tt(.3)*14),.2*(1-.2*i))
put(fx,st[4]+.3,boom(.8,60),2.2);put(fx,st[4]+.3,splat(),.5);put(fx,tuck,pop(330,.22,2.4),.7);put(fx,tuck+.2,splat(),.3)
for i,x in enumerate((.42,.78,1.25)):horn(st[4.5]+x,[392,330,440][i],.28,.17)
horn(st[5]-.35,370,.4,.12)
put(fx,st[5]+.12,bell(1568,.5,8),.45);put(fx,st[5]+.24,bell(2093,.6,8),.45)
for i in range(6):put(fx,st[5.5]+.05+i*.06,click(),.7)
put(fx,w(5.5,'two')-.05,whoosh(.25),.5);put(fx,w(5.5,'two'),pop(500,.14,2),.6);horn(st[6]-.4,415,.25,.13)
for a0 in (st[6]+.05,st[6]+.9):
    for i in range(8):put(fx,a0+i*.06,bell([1047,1319][i%2],.12,16),.3)
heart(st[6.5],st[8]-.1,.7);heart(st[8],hit-.3,1.0,.45)
put(fx,st[8.5]-.05,drag(hit-st[8.5]+.05,300,2500),.55);put(fx,hit,boom(1.0,58),2.4);put(fx,hit,splat(),.9);crk(hit,hit+.3,.5,8)
for i,n in enumerate([0,4,7,12]):put(fx,hit+.08+i*.06,bell(784*2**(n/12),1.2,3),.2)
laugh(hit+.8,st[9]+.1,.26,3);steps(st[9],st[10],.21);steps(st[9]+.1,st[10],.21,.8);laugh(st[9]+1.1,st[10],.12,3);steps(st[10],st[10.5],.21)
x=st[10]+.1
while x<D-.35:put(fx,x,bell(988,.2,12),.28);put(fx,x+.14,bell(784,.2,12),.24);x+=.42
put(fx,st[10]+.5,drag(D-st[10]-.6,120,700),.22);put(fx,jump,whoosh(.6),1.0);put(fx,jump,pop(240,.3,2.6),.6);put(fx,jump+.05,boom(.5,80),1.3)
heart(jump+.4,D-.25,1.1,.42);d=D-jump-.2;t=tt(d);put(fx,jump+.2,np.sin(2*np.pi*np.cumsum(220*2**(1.6*(t/d)))/sr)*(t/d)**2,.32);put(fx,D-.26,whoosh(.24),.9)
# music
mf=lambda n:440*2**((n-69)/12)
def pluck(f,d=.45,k=8):t=tt(d);return (np.sin(2*np.pi*f*t)+.45*np.sin(4*np.pi*f*t)+.18*np.sin(6*np.pi*f*t))*np.exp(-t*k)*np.minimum(1,t*350)
def pad(f,d):t=tt(d);return sum(np.sin(2*np.pi*f*(1+e)*t) for e in(-.003,.003,0))/3*np.minimum(1,t/.35)*np.minimum(1,(d-t)/.4)
hat=lambda:band(nz(.04),5000,16000)*np.exp(-tt(.04)*120)
def groove(a,b,bpm,ch,pat,g=.1,drum=1):
    q=30/bpm;x=a;i=0
    while x<b-.05:
        c=ch[(i//8)%len(ch)]
        if i%4==0:put(mu,x,pluck(mf(c[0]-24),.5,6),g*1.5)
        n=pat[i%len(pat)]
        if n is not None:put(mu,x,pluck(mf(c[n%3]+12*(n//3))),g*.75)
        if drum:
            if i%4==0:put(mu,x,boom(.2,95),g*1.3)
            if i%2:put(mu,x,hat(),g*1.2)
        x+=q;i+=1
def chords(a,b,ch,dur,g=.07,arp=1):
    x=a;i=0
    while x<b-.1:
        c=ch[i%len(ch)];d=min(dur+.3,b-x)
        for n in c:put(mu,x,pad(mf(n-12),d),g*.5)
        if arp:
            for k,n in enumerate([0,1,2,1]):
                if x+k*dur/4<b:put(mu,x+k*dur/4,bell(mf(c[n]+12),1.2,4),g*.55)
        x+=dur;i+=1
Am,F,C,G,Dm,E=[69,72,76],[65,69,72],[60,64,67],[67,71,74],[62,65,69],[64,68,71]
P1=[0,2,None,1,3,None,2,1]
B=lambda n:[x+n for x in P1 if 0] or P1
P2=[0,None,1,None,3,None,1,None]
groove(0,st[2],152,[C,G],P1,.13);groove(st[2],st[3],152,[Am,F],P1,.12)
groove(st[3],hard,138,[Dm,E],[0,1,2,3,2,3,4,3],.12);groove(hard+.3,st[4],126,[C],P2,.1)
groove(st[4],st[5],112,[F,C],P2,.12);groove(st[5],st[5.5],118,[C],P1,.09);groove(st[5.5],st[6],118,[F,G],P1,.1)
chords(st[6],st[6.5],[Dm],1.6,.08);chords(st[6.5],st[8],[Am,F],1.6,.11);chords(st[8],st[8.5],[E],1.6,.07,0)
groove(hit,st[9],150,[C,F],P1,.14);chords(hit,st[9],[C,F],1.0,.1,0);groove(st[9],st[10],156,[C,G,Am,F],P1,.15)
groove(st[10],jump,160,[Am,E],[0,1,2,3,4,3,2,1],.14);chords(jump,D-.15,[E],2.2,.13);groove(jump+.3,D-.2,150,[E],[0,0,1,0,2,0,3,0],.11)
def env(x):
    b=960;e=np.array([np.abs(x[i:i+b]).max() for i in range(0,len(x),b)]);e=np.convolve(e,np.ones(9)/9,'same');return np.interp(np.arange(len(x)),np.arange(len(e))*b,e)
e=np.clip(env(v)/.3,0,1);mix=v*.95+fx*.42*(1-.4*e)+mu*1.0*(1-.45*e);mix=np.tanh(mix*1.1)*.92;mix[-240:]*=np.linspace(1,0,240)
sf.write('mix.wav',np.stack([mix,mix],1),sr);rms=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9);print(D,'v',rms(v),'fx',rms(fx*.42),'mu',rms(mu))
