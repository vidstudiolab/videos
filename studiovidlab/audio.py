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

from math import pi
for x in [st[x] for x in st if x in(2,3,4,5,7,8,11,14)]:put(fx,x-.12,whoosh(),.18)
def steps(a,b,p=.21,g=1):
    x=a
    while x<b:step(x);put(fx,x,boom(.09,170),.3*g);x+=p
def beep(x,f=1320,d=.11,g=.35):t=tt(d);put(fx,x,np.sin(2*pi*f*t)*np.minimum(1,t*300)*np.minimum(1,(d-t)*200),g)
def scream(x,d,g=.3):# souffle du cri
    t=tt(d);y=band(nz(d),700,4500);put(fx,x,y/np.abs(y).max()*np.exp(-t*3),g)

def grow(x,d=.3,g=.6,f0=200,f1=760):put(fx,x,stretch(d,f0,f1),g*.7);put(fx,x+d-.04,pop(480,.16,2.2),g*1.5);put(fx,x,band(nz(d),1200,7000)*np.sin(pi*tt(d)/d)*3,g*.22)
def rustle(a,b,g=.25):
    x=a
    while x<b:put(fx,x,band(nz(.09),2000,9000)*np.sin(pi*tt(.09)/.09)*3,g*r.uniform(.3,1));x+=r.uniform(.05,.11)
def crowd(x,d=.7,g=.3):# « oh ! » de la foule
    t=tt(d)
    for i in range(9):
        f=r.uniform(170,420)*(1+.12*np.sin(pi*t/d));y=np.tanh(2*np.sin(2*pi*np.cumsum(f)/sr));y=band(y,300,1100);put(fx,x+r.uniform(0,.08),y/np.abs(y).max()*np.sin(pi*t/d)**.6,g/3)
def birds(a,b,g=.05):
    x=a
    while x<b:
        for k in range(3):put(fx,x+k*.09,pop(r.uniform(2300,3300),.07,1.4),g)
        x+=r.uniform(.9,1.8)
def snore(x,d,g=.5,f0=62):# inspiration râpeuse puis sifflement
    a=d*.52;t=tt(a);y=band(nz(a),90,1300)[:len(t)];y=y/np.abs(y).max();y=np.tanh(3*y*(.15+.85*np.maximum(0,np.sin(2*pi*(f0*.45)*t))**2))+.6*np.tanh(3*np.sin(2*pi*np.cumsum(f0*(1+.25*t/a))/sr))*np.maximum(0,np.sin(2*pi*(f0*.45)*t));put(fx,x,y*np.minimum(1,t/.06)*np.minimum(1,(a-t)*18),g)
    b=d*.46;t=tt(b);f=np.linspace(1250,520,len(t))*(1+.02*np.sin(2*pi*9*t));put(fx,x+a,np.sin(2*pi*np.cumsum(f)/sr)*np.sin(pi*t/b)**.6,g*.3)
def slam(x,k=1):# le sol cède
    put(fx,x,boom(1.0,58),2.4*k);put(fx,x,boom(.4,120),1.6*k);crk(x,x+.4*k,.55*k,int(16*k),300,5000);put(fx,x,splat(),.7*k)
    for i in range(int(7*k)):put(fx,x+.12+r.uniform(0,.55*k),boom(.08,r.uniform(150,320)),.6*r.uniform(.4,1))
def squeak(x,n=3,g=.18):
    for i in range(n):put(fx,x+i*.24,creak(.13,520+60*(i%2),760),g*(1-i*.2))
def slurp(x):y=band(nz(.17),500,4200);t=tt(.17);put(fx,x,y/np.abs(y).max()*np.sin(pi*t/.17)**2,.5);put(fx,x+.08,pop(700,.08,1.6),.4)
def eyes(x,d=.24,g=.8,f0=170,f1=620):# yeux qui gonflent
    put(fx,x,stretch(d,f0,f1),g*.7);put(fx,x+d-.03,pop(300,.2,2.4),g*1.6);put(fx,x+d,boom(.35,95),g*1.8)
def thud(x,g=1):put(fx,x,boom(.45,85),2.2*g);crk(x,x+.12,.35*g,5,300,3500);put(fx,x,splat(),.35*g)
def tumble(x,n=5):
    for i in range(n):put(fx,x+.35+i*.16+r.uniform(0,.05),boom(.12,r.uniform(130,240)),1.0*(1-i*.13))
def tremble(a,b,g=.14):
    x=a
    while x<b:put(fx,x,pop(r.uniform(900,1150),.045,1.15),g);x+=.055
def water(a,b,g=.5):t=tt(b-a);y=band(nz(b-a),700,6500);put(fx,a,y/np.abs(y).max()*(.7+.3*np.sin(2*pi*9*t))*np.minimum(1,t/.08)*np.minimum(1,(b-a-t)/.12),g)
NI=w(2,'nice')-.1;BA=w(2,'one',1)-.05;SLP=w(1.5,'sleep')-.06;DI=w(4,'dinner')-.12;PZ=w(4.5,'pizzas')-.1;BW=w(5,'blew');CH=w(5.5,'chip')+.05;ON=w(6,'onion')-.05;BK=w(10.5,'blinked')+.1;RE=w(14,'rematch')-.05;NT=w(15,'im')-.06
put(fx,0,whoosh(.26),1.3);thud(.2,1.1);eyes(.17,.18,1.1);tumble(.25)
put(fx,st[1.5]+.02,pop(520,.12,1.8),.6);put(fx,SLP,creak(.75,95,170),.6);put(fx,SLP+.1,rumble(1.0),1.2);put(fx,SLP,whoosh(.3),.5)
birds(st[2],NI)
for i,q in enumerate([0,4,7,12]):put(fx,NI+.05+i*.06,bell(784*2**(q/12),.8,5),.22)
put(fx,BA,creak(.6,80,120),.45);put(fx,BA+.05,boom(.9,48),2.0)
eyes(w(3,'staring')-.1,.2,.8)
for k in range(5):put(fx,st[4]+.1+k*.3,click(),.5)
eyes(DI,.26,.9,190,680);eyes(PZ,.3,1.15,120,760);put(fx,PZ+.33,creak(.3,200,260),.2)
t=tt(1.15);y=band(nz(1.15),400,3800);put(fx,BW,y/np.abs(y).max()*np.minimum(1,t/.08)*np.minimum(1,(1.15-t)/.3),1.0);rustle(BW+.1,BW+1.1,.35)
put(fx,CH-.35,whoosh(.25),.3);crk(CH,CH+.12,1.0,6,1500,8000);crk(CH+.2,CH+.3,.7,5,1500,8000);crk(CH+.39,CH+.48,.6,4,1500,8000)
put(fx,ON-.2,whoosh(.28),.7);put(fx,ON,pop(380,.14,2),.7)
water(ON+.45,st[7]-.02,.6);tremble(ON+.45,st[7],.1);put(fx,ON+.45,splash(),.7)
tremble(w(7,'started'),st[8]-.1);put(fx,st[7.5]+.1,creak(.9,240,330),.14)
for q in(st[8]+.1,st[8]+.6):put(fx,q,boom(.14,62),1.6);put(fx,q+.17,boom(.12,52),1.0)
put(fx,w(8,'and')-.1,whoosh(.9),.4);put(fx,w(8,'saw'),rumble(1.4),1.3);put(fx,w(8,'basement'),creak(.8,85,125),.3)
put(fx,st[8.5]+.15,creak(.9,90,150),.45)
x=st[9]
while x<st[10.5]-.1:put(fx,x,boom(.14,62),1.5);put(fx,x+.17,boom(.12,52),1.0);x+=.66
tremble(st[9]+.1,st[10]-.2,.06)
put(fx,BK-.02,pop(300,.1,.6),1.0);put(fx,BK+.13,deflate(.4,760,190),.55);put(fx,BK+.5,pop(700,.1,1.6),.6)
put(fx,BK+.62,whoosh(.25),.5)
for i,q in enumerate([0,4,7,12,16]):put(fx,BK+.64+i*.06,bell(784*2**(q/12),.9,5),.25)
for q in(.98,1.4):put(fx,BK+q,boom(.14,170),1.0)
x=w(11,'heard')+.05
while x<st[12]+.6:step(x);put(fx,x,boom(.08,190),.55);x+=.22
put(fx,st[11]+.2,creak(.7,110,95),.12);put(fx,w(11,'little')-.05,pop(520,.12,1.7),.4)
C0=w(12,'and')-.05;put(fx,C0,boom(.25,110),1.3);squeak(C0+.05,2,.14);put(fx,C0+.1,band(nz(.3),300,2500)*np.sin(pi*tt(.3)/.3)*2.5,.3)
snore(st[13]+.2,1.1,.16,70)
eyes(st[13.5]+.02,.18,.9);put(fx,w(13.5,'saw'),pop(480,.12,1.8),.4)
birds(st[14],RE);put(fx,RE-.22,whoosh(.24),1.0);thud(RE,1.1);eyes(RE-.02,.2,1.1,130,640);tumble(RE,4)
put(fx,NT,boom(.9,55),2.2);put(fx,NT,whoosh(.25),.7)
x=NT+.1;p=.5
while x<D-.05:put(fx,x,boom(.14,62),1.8);put(fx,x+p*.3,boom(.12,52),1.2);x+=p;p*=.9
tremble(NT+.4,D-.03,.13);t=tt(D-NT-.05);put(fx,NT,np.tanh(2*np.sin(2*pi*np.cumsum(np.linspace(170,470,len(t)))/sr))*np.linspace(0,1,len(t))**1.6,.16)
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
# marche nuptiale (Wagner, domaine public)
def march(x,bpm=112,g=.12):
    q=60/bpm
    for n,b,d in [(67,0,1),(72,1,.75),(72,1.75,.25),(72,2,2),(67,4,1),(74,5,.75),(71,5.75,.25),(72,6,2)]:
        for h in(0,-12,4 if n==72 else 3):
            t=tt(d*q);f=mf(n+h);put(mu,x+b*q,sum(np.sin(2*pi*f*k*t)/k for k in(1,2,3,4))*np.minimum(1,t*40)*np.minimum(1,(d*q-t)*20),g*(.9 if h==0 else .4))
P3=[0,1,2,3,4,3,2,1]
groove(0,SLP,150,[Am,E],P3,.11);chords(SLP,st[2],[E],1.2,.09,0);groove(st[2],BA,132,[C,G],P1,.12);chords(BA,st[3],[Dm],1.3,.08,0)
groove(st[3],st[4.5],128,[Am,F],P2,.12);groove(st[4.5],BW,136,[Dm,E],P2,.12);groove(st[5.5],ON,128,[Am,F],P2,.11);groove(ON+.45,st[7],168,[Am,E],P3,.13)
groove(st[7],st[8],144,[Dm,E],P3,.11);chords(st[8],st[9],[Dm,E],1.4,.09,0);chords(st[9],st[10.5],[Am,F],1.35,.1);chords(st[10.5],BK,[E],1.3,.07,0)
groove(BK+.62,st[11],150,[C,G],P3,.13);chords(st[11],w(12,'and'),[Am,F],1.5,.1);chords(w(12,'and'),st[13],[C,G],1.3,.12);groove(st[13],st[13.5],128,[F,G,C],P1,.12)
groove(st[13.5],st[14],150,[Am,E],P3,.12);groove(st[14],RE,132,[C,F],P1,.12);groove(RE+.05,NT,152,[Am,E],P3,.12);chords(NT,D-.04,[Dm,E],1.0,.1)
fx=np.tanh(fx*.42/.3)*.3/.42
def env(x):
    b=960;e=np.array([np.abs(x[i:i+b]).max() for i in range(0,len(x),b)]);e=np.convolve(e,np.ones(9)/9,'same');return np.interp(np.arange(len(x)),np.arange(len(e))*b,e)
e=np.clip(env(v)/.3,0,1);mix=v*.95+fx*.42**.72*(1-.5*e)+mu*1.0*(1-.45*e);mix=np.tanh(mix*1.1)*.92;mix[-240:]*=np.linspace(1,0,240)
sf.write('mix.wav',np.stack([mix,mix],1),sr);rms=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9);print(D,'v',rms(v),'fx',rms(fx*.42*.72),'mu',rms(mu))

for l in L:
    i,j=int(l['start']*sr),int(l['end']*sr);print(l['shot'],'voix-fx dB',round(rms(v[i:j]*.95)-rms((fx*.42*.72*(1-.5*e))[i:j]),1),end=' | ')
