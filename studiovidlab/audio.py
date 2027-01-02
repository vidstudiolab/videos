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
for x in [st[x] for x in st if x in(3,5,7)]:put(fx,x-.12,whoosh(),.16)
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
def wob(x,g=.5,n=5):# gelée qui tremble
    for i in range(n):put(fx,x+i*.075,pop(150+18*(i%2),.12,1.25),g*(1-i*.16))
def swellup(x,d,g,f0,f1):eyes(x,d,g,f0,f1);put(fx,x+d,splat(),.7*g);wob(x+d+.03,.8*g)
def heartb(a,b,p=.6):
    x=a
    while x<b:put(fx,x,boom(.14,62),1.5);put(fx,x+p*.28,boom(.12,52),1.0);x+=p
def chew(a,b):
    x=a
    while x<b:put(fx,x,splat(),.28);x+=.17
end=lambda s:tt_end(s)
def giggle(a,b,g=.16,n=6):laugh(a,b,g,n)
def zip_(x,d=.3,g=.5,f0=240,f1=620):put(fx,x,stretch(d,f0,f1),g*.45);put(fx,x,whoosh(d),g*.9)
def bonk(x,g=1):put(fx,x,pop(330,.12,.6),.7*g);put(fx,x,boom(.25,110),1.5*g)
def gasp(x,g=.35):t=tt(.4);y=band(nz(.4),900,4200);put(fx,x,y/np.abs(y).max()*np.sin(pi*t/.4)**.7*np.linspace(.4,1,len(t)),g)
def bells(x,ns=(0,4,7,12),g=.22,f=784):
    for i,q in enumerate(ns):put(fx,x+i*.07,bell(f*2**(q/12),.9,5),g)
def boing(x,g=.6,f=150,n=.9):# planche qui vibre
    t=tt(n);y=np.tanh(2.2*np.sin(2*pi*np.cumsum(f*(1+.5*np.exp(-t*7)*np.sin(2*pi*21*t)))/sr))*np.exp(-t*5.5)*(.55+.45*np.sin(2*pi*21*t));put(fx,x,band(y,80,1800),g);put(fx,x,boom(.25,100),g*1.4)
def rise(x,d,g=.6,f0=140,f1=900):put(fx,x,stretch(d,f0,f1),g*.5);put(fx,x,whoosh(d),g);put(fx,x,rumble(d),g*.8);put(fx,x+d-.03,boom(.4,90),g*2)
def wind(a,b,g=.14):t=tt(b-a);y=band(nz(b-a),250,1100);put(fx,a,y/np.abs(y).max()*(.6+.4*np.sin(2*pi*.6*t+1))*np.minimum(1,t/.25)*np.minimum(1,(b-a-t)/.2),g)
def plouf(x,g=1):put(fx,x,splash(),1.1*g);put(fx,x,boom(.5,75),2.2*g);put(fx,x+.1,splash(),.6*g)
def lap(a,b,g=.12):
    x=a
    while x<b:t=tt(.5);y=band(nz(.5),350,2200);put(fx,x,y/np.abs(y).max()*np.sin(pi*t/.5)**2,g*r.uniform(.5,1));x+=r.uniform(.45,.8)
def cheer(a,b,g=.4):
    x=a
    while x<b-.3:crowd(x,min(.75,b-x),g);x+=.42
def slidedown(x,d,g=.6):t=tt(d);f=1300*(160/1300)**(t/d);put(fx,x,np.sin(2*pi*np.cumsum(f)/sr)*np.minimum(1,t*40)*np.minimum(1,(d-t)*20),g*.5);put(fx,x,whoosh(d),g*1.4);put(fx,x,rumble(d),g)

def popb(x,g=1,f=300):put(fx,x-.05,stretch(.14,f,f*3),.4*g);put(fx,x,pop(f*1.5,.16,2.3),1.3*g);put(fx,x,boom(.3,110),1.5*g);put(fx,x+.03,bell(1568*r.uniform(.95,1.1),.4,9),.18*g)
def unpop(x,g=.8,f=700):put(fx,x,pop(f,.13,.45),g);put(fx,x,band(nz(.12),900,6000)*np.sin(pi*tt(.12)/.12)*2,.12*g)
def roll(a,b,g=.35):t=tt(b-a);y=band(nz(b-a),120,1400);put(fx,a,y/np.abs(y).max()*(.7+.3*np.sin(2*pi*27*t))*np.minimum(1,t/.04)*np.minimum(1,(b-a-t)/.1),g)
def flap(x,n=6,g=.35,p=.075):
    for i in range(n):put(fx,x+i*p,band(nz(.06),300,2600)*np.sin(pi*tt(.06)/.06)*3,g*(1-i/n*.6))
def coo(x,g=.3):
    for i,(f,d) in enumerate(((430,.12),(520,.2),(410,.16))):t=tt(d);put(fx,x+i*.16,np.sin(2*pi*np.cumsum(f*(1+.05*np.sin(2*pi*28*t)))/sr)*np.sin(pi*t/d),g)
def chat(a,b,g=.05):# bla-bla des mamans : syllabes sans mots
    x=a;k=0
    while x<b-.1:
        f=(250,310)[(k//7)%2]*r.uniform(.85,1.25);d=r.uniform(.08,.14);t=tt(d);y=np.tanh(2*np.sin(2*pi*np.cumsum(f*(1+.15*np.sin(pi*t/d)))/sr));y=band(y,350,1500);put(fx,x,y/np.abs(y).max()*np.sin(pi*t/d),g*r.uniform(.5,1));x+=d+r.uniform(.01,.05);k+=1
        if k%7==0:x+=.12
def tick(x,g=.6):put(fx,x,click(),g);put(fx,x,pop(900,.05,.7),g*.6)
def sproing(x,g=1):grow(x,.24,.7*g,170,560);put(fx,x+.2,boom(.4,85),1.6*g);rustle(x+.05,x+.45,.2*g)
def knock(x,g=1):put(fx,x,boom(.09,260),1.7*g);put(fx,x,band(nz(.05),800,4500)*np.exp(-tt(.05)*90)*3,.35*g)
def motor(a,b,g=.2,f0=58):t=tt(b-a);y=np.tanh(2*np.sin(2*pi*np.cumsum(f0+7*np.sin(2*pi*1.1*t)+2*np.sin(2*pi*9*t))/sr));put(fx,a,y*np.minimum(1,t*5)*np.minimum(1,(b-a-t)*4),g)
def longer(x,d=.6,g=1):put(fx,x,stretch(d,130,760),.55*g);put(fx,x,whoosh(d),1.3*g);put(fx,x,creak(d,120,420),.3*g);put(fx,x+d-.04,boom(.4,80),1.7*g)
def shorter(x,d=.45,g=1):slidedown(x,d,.7*g);put(fx,x+d-.03,boom(.6,70),2.4*g);put(fx,x+d,creak(.3,300,160),.4*g);boing(x+d,.35*g,170,.6)
def lick(x,g=.6):y=band(nz(.26),400,3600);t=tt(.26);put(fx,x,y/np.abs(y).max()*np.sin(pi*t/.26)**1.5*(.6+.4*np.sin(2*pi*34*t)),g);put(fx,x+.12,pop(420,.12,1.9),.5*g)
def cluck(x,g=.3):
    for i,(f,d) in enumerate(((620,.07),(560,.07),(900,.2))):t=tt(d);put(fx,x+i*.12,np.tanh(3*np.sin(2*pi*np.cumsum(f*(1+.3*np.sin(pi*t/d)))/sr))*np.sin(pi*t/d),g)
def yawn(x,d=.9,g=.5,f0=330,low=1):# grand bâillement : voyelle qui monte puis descend, et l'air aspiré
    t=tt(d);u=t/d;f=f0*low*(1+.35*np.sin(pi*np.minimum(1,u*1.25))-.35*u)*(1+.012*np.sin(2*pi*5.5*t));ph=2*pi*np.cumsum(f)/sr;c1=750+350*np.sin(pi*u);y=sum(np.sin(ph*h)*(np.exp(-((f*h-c1)/380)**2)+.45*np.exp(-((f*h-1500)/420)**2)+.06/h) for h in range(1,14));y/=np.abs(y).max();put(fx,x,y*np.minimum(1,t/.07)*np.minimum(1,(d-t)/.15),g)
def vac(a,b,g=.5):# aspirateur
    d=b-a;t=tt(d);y=band(nz(d),300,5200);y=y/np.abs(y).max();put(fx,a,y*(.65+.35*np.sin(2*pi*13*t))*np.minimum(1,t/.12)*np.minimum(1,(d-t)/.06)*(.5+.5*t/d),g);put(fx,a,rumble(d),g*1.2);put(fx,a,np.sin(2*pi*np.cumsum(np.linspace(180,520,len(t)))/sr)*np.minimum(1,t*10)*np.minimum(1,(d-t)*12),g*.22)
def gulp(x,g=1):put(fx,x,pop(620,.13,.35),g);put(fx,x+.09,pop(190,.12,2.4),g*.9);put(fx,x,boom(.2,120),g)
def meow(x,d=.7,g=.35):t=tt(d);u=t/d;f=620+380*np.sin(pi*u**.7);ph=2*pi*np.cumsum(f)/sr;y=sum(np.sin(ph*h)*np.exp(-((f*h-(900+1200*np.sin(pi*u)))/600)**2) for h in range(1,8));put(fx,x,y/np.abs(y).max()*np.sin(pi*u)**.5,g)
def horn(x,g=.3):t=tt(.5);f=np.where(t<.42,520,430);y=np.tanh(3*np.sin(2*pi*np.cumsum(f*(1+.02*np.sin(2*pi*30*t)))/sr));put(fx,x,band(y,400,3000)*np.minimum(1,t*60)*np.minimum(1,(.5-t)*20),g)
def gong(x,g=.4):put(fx,x,bell(392,1.8,2.2),g);put(fx,x,bell(587,1.5,2.8),g*.5)
def num(x,g=.8):put(fx,x,boom(.35,95),2*g);crowd(x,.4,.55*g);put(fx,x,bell(880,.5,8),.25*g)
def woof(x,f=300,g=.6,d=.2):# aboiement : plus f est bas, plus le chien est gros
    t=tt(d);u=t/d;p=f*(1+.45*np.sin(np.pi*np.minimum(1,u*1.3))-.25*u);ph=2*pi*np.cumsum(p)/sr;y=sum(np.sin(ph*h)*(np.exp(-((p*h-900)/500)**2)+.5/h) for h in range(1,12));n=band(nz(d),400,3000);y=np.tanh(1.6*(y/np.abs(y).max()+.25*n/np.abs(n).max()));put(fx,x,y*np.minimum(1,t*120)*np.minimum(1,(d-t)*18),g)
def pant(a,b,g=.12,p=.17):
    x=a;i=0
    while x<b-.1:t=tt(.13);y=band(nz(.13),*((900,5000) if i%2 else (500,2600)));put(fx,x,y/np.abs(y).max()*np.sin(pi*t/.13),g);x+=p;i+=1
def whine(x,d=.8,g=.2,f=720):t=tt(d);u=t/d;p=f*(1+.35*np.sin(pi*u)-.2*u)*(1+.02*np.sin(2*pi*7*t));y=np.sin(2*pi*np.cumsum(p)/sr)+.3*np.sin(4*pi*np.cumsum(p)/sr);put(fx,x,y*np.sin(pi*u)**.7,g)
def gal(a,b,p=.17,g=1,f=90):
    x=a
    while x<b:put(fx,x,boom(.16,f),1.5*g);put(fx,x+p*.35,boom(.12,f*1.2),1.0*g);put(fx,x,band(nz(.05),300,3000)*np.exp(-tt(.05)*70)*3,.2*g);x+=p
def puffup(x,g=1,k=1):# le chien gonfle
    put(fx,x,stretch(.26,150*k,640*k),.6*g);put(fx,x+.2,boom(.6,62),2.4*g);put(fx,x+.22,pop(300*k,.2,2.4),1.2*g);boing(x+.24,.35*g,120*k,.6)
def game(a,b,g=.05):
    x=a;q=[0,4,7,12,7,4,9,5];i=0
    while x<b-.05:t=tt(.08);put(fx,x,np.sign(np.sin(2*pi*660*2**(q[i%8]/12)*t))*np.exp(-t*22),g);x+=.115;i+=1
def tags(x,n=3,g=.1):
    for i in range(n):put(fx,x+i*.07,bell(2600+300*(i%2),.2,22),g)
S=st;W=w
def fart(x,d=.5,g=.6,f0=95,f1=60,wob=1):# prout de dessin animé : lèvres qui vibrent
    t=tt(d);u=t/d;f=np.interp(u,[0,.3,.65,1],[f0,f0*1.25,f0*.85,f1])*(1+.06*wob*np.sin(2*pi*13*t)+.03*np.sin(2*pi*31*t));ph=np.cumsum(f)/sr;p=(ph%1);y=np.exp(-p*7)-.14;n=band(nz(d),300,2600);y=np.tanh(3.2*y+.6*n/np.abs(n).max()*np.exp(-p*4));y=band(y,70,2300);put(fx,x,y/np.abs(y).max()*np.minimum(1,t*70)*np.minimum(1,(d-t)*14),g)
def toot(x,n=2,f=620,g=.3):# petite voix du nuage
    for i in range(n):put(fx,x+i*.11,pop(f*(1+.18*i),.1,1.5),g)
def arrow(x,g=1):grow(x-.05,.16,.5*g,300,900);put(fx,x+.1,bell(988,.7,6),.3*g);put(fx,x+.1,boom(.35,100),1.8*g)
def dinger(x,g=.4):put(fx,x,bell(1319,1.1,4),g);put(fx,x+.16,bell(1047,1.2,4),g)
def doors(x,d=.45,g=.5):put(fx,x,drag(d,200,1800),.4*g);put(fx,x+d-.03,boom(.2,120),1.8*g)
S=st;W=w
def pat(x,g=1):put(fx,x,boom(.16,120),1.1*g);put(fx,x,band(nz(.09),200,1800)*np.exp(-tt(.09)*45)*3,.3*g)
def tap(a,b,p=.075,g=.5):# doigts qui courent sur le parquet
    x=a;i=0
    while x<b:put(fx,x,boom(.07,190+40*(i%3)),1.5*g);put(fx,x,click(),.5*g);x+=p;i+=1
def low(x,d=.5,g=.5,f=70):# présence sous le lit
    t=tt(d);y=np.tanh(3*np.sin(2*pi*np.cumsum(f*(1+.25*np.sin(pi*t/d)))/sr))*(.5+.5*np.sin(2*pi*19*t));put(fx,x,band(y,50,900)*np.sin(pi*t/d)**.7,g)
def crick(a,b,g=.035):# grillons
    x=a
    while x<b-.3:
        for q in range(3):t=tt(.05);put(fx,x+q*.065,np.sin(2*pi*4300*t)*np.sin(pi*t/.05),g)
        x+=r.uniform(.7,1.1)
# 1 : plongeon, table, le sandwich file
def run(a,b,p=.09,g=.8,f=520):# petites baskets
    x=a;i=0
    while x<b:put(fx,x,pop(f+70*(i%2),.05,.7),g*.5);put(fx,x,boom(.06,210),1.1*g);put(fx,x,click(),.2*g);x+=p;i+=1
def legpop(x,g=1):put(fx,x,pop(380,.12,2.6),1.2*g);put(fx,x+.07,pop(520,.12,2.6),1.1*g);boing(x+.02,.35*g,190,.5)
def growl(x,d,g=.7):t=tt(d);f=72*(1+.35*np.sin(2*pi*1.7*t)+.12*np.sin(2*pi*5.3*t));y=np.tanh(3*np.sin(2*pi*np.cumsum(f)/sr))*(.45+.55*np.maximum(0,np.sin(2*pi*17*t+2*np.sin(2*pi*2*t))));n=band(nz(d),80,500);put(fx,x,band(y+.5*n/np.abs(n).max(),50,1100)*np.minimum(1,t/.08)*np.minimum(1,(d-t)/.2),g);put(fx,x,rumble(d),g*.9)
def clack(x,g=1):put(fx,x,clink(1500,.6*g));put(fx,x,boom(.12,180),1.8*g);put(fx,x+.06,click(),.8*g)
def babyl(a,b,g=.3,p=.15):# rire de bébé : petits hoquets aigus
    x=a;i=0
    while x<b-.1:
        put(fx,x,ha(r.uniform(560,640)*(1+.05*(i%3))*(1-.012*(i%7))),g*r.uniform(.75,1));x+=p;i+=1
        if i%7==0:x+=.14
def lift(x,d=.7,g=.35,f=420):# ça s'envole : sifflet qui monte
    t=tt(d);put(fx,x,np.sin(2*pi*np.cumsum(f*(1+1.5*(t/d)**1.4)*(1+.012*np.sin(2*pi*8*t)))/sr)*np.minimum(1,t*25)*np.minimum(1,(d-t)*12),g)
def quack(x,g=.5,f=300,d=.17):t=tt(d);p=f*(1.25-.45*t/d);y=np.tanh(4*np.sin(2*pi*np.cumsum(p)/sr));y=band(y,700,2600);put(fx,x,y/np.abs(y).max()*np.minimum(1,t*90)*np.minimum(1,(d-t)*25),g)
def goose(x,g=.3):quack(x,g,420,.12);quack(x+.13,g,560,.22)
def wheel(a,b,g=.12,p=.09):# roue libre et pavés
    x=a
    while x<b:put(fx,x,click(),g*.8);put(fx,x+.03,boom(.05,190),g*2);x+=p
def ring(x,g=.3):# sonnette de vélo
    for q in range(7):put(fx,x+q*.055,bell(2093,.5,9),g*(1-.06*q));put(fx,x+q*.055,bell(2637,.45,10),g*.5)
def twang(x,d=.5,g=.5,f0=150,f1=560):put(fx,x,stretch(d,f0,f1),g*.55);put(fx,x,creak(d,f0*1.3,f1*.8),g*.35)
def finger(x,n=0):put(fx,x,pop(420+70*n,.1,1.9),.75);put(fx,x,click(),.5)
def cloth(x,d=.3,g=.5):put(fx,x,band(nz(d),500,5200)*np.sin(pi*tt(d)/d)**.7*2.2,g*.4)
def dong(x,g=.5):put(fx,x,bell(1047,1.3,3.2),g);put(fx,x+.28,bell(831,1.6,2.8),g)
# 1 : jet, glissade, porte
def jetw(a,b,g=.6):t=tt(b-a);y=band(nz(b-a),500,7500);put(fx,a,y/np.abs(y).max()*(.75+.25*np.sin(2*pi*31*t))*np.minimum(1,t/.015)*np.minimum(1,(b-a-t)/.12),g);put(fx,a,rumble(b-a),g*.7)
def drip(x,g=.5):put(fx,x,pop(900,.07,2.1),g);put(fx,x+.05,pop(1350,.06,1.7),g*.5)
def glug(a,b,g=.5):
    x=a;i=0
    while x<b:put(fx,x,pop(r.uniform(170,300),.11,2.2),g);x+=r.uniform(.07,.13)
def flood(x,g=1):rise(x-.05,.45,.5*g,110,420);plouf(x+.05,1.0*g);put(fx,x,rumble(.9),.9*g);glug(x+.35,x+.95,.45*g)
def purr(a,b,g=.16):# ronron
    t=tt(b-a);y=band(nz(b-a),60,420);c=(t%1.25)/1.25;e=np.where(c<.55,np.sin(pi*c/.55),.75*np.sin(pi*(c-.55)/.45));put(fx,a,y/np.abs(y).max()*(.35+.65*np.maximum(0,np.sin(2*pi*25*t)))*np.abs(e)*np.minimum(1,t*3)*np.minimum(1,(b-a-t)*3),g)
def shush(x,g=.5,d=.62):# « chhh ! »
    t=tt(d);y=band(nz(d),2200,7500);put(fx,x,y/np.abs(y).max()*np.minimum(1,t/.05)*np.minimum(1,(d-t)/.2),g)
def swipe(x,g=1):put(fx,x-.08,whoosh(.18),1.2*g);put(fx,x,splat(),.55*g);crk(x,x+.1,.35*g,4,1500,7000)
def tip(a,b,p=.37,g=.3):# pointe des pieds
    x=a;i=0
    while x<b:put(fx,x,pop(620+120*(i%2),.06,1.3),g);put(fx,x,boom(.05,230),g);x+=p;i+=1
def jackh(a,b,g=.55):
    x=a
    while x<b:put(fx,x,boom(.06,125),2.2*g);put(fx,x,band(nz(.035),600,6000)*np.exp(-tt(.035)*80)*3,.5*g);x+=.052
def brass(x,n,d,g=.16):t=tt(d);f=mf0(n);y=sum(np.sin(2*pi*f*h*t)/h**.8 for h in range(1,8));put(fx,x,np.tanh(y)*np.minimum(1,t*45)*np.minimum(1,(d-t)*18),g)
mf0=lambda n:440*2**((n-69)/12)
def spring(x,g=1):boing(x,.7*g,190,.7);put(fx,x,pop(300,.16,3),1.3*g);put(fx,x,whoosh(.2),1.0*g)
def balls(x,n=14,g=.6,d=1.5):# ballons qui rebondissent
    for i in range(n):
        q=x+r.uniform(0,.25)+d*(i/n)**1.2;f=r.uniform(150,300);put(fx,q,pop(f,.13,1.6),g*(1-i/n*.7));put(fx,q,boom(.12,f*.6),1.2*g*(1-i/n*.7))
def big(x,k=1):# l'étiquette grandit d'un coup
    grow(x-.03,.2,.7*k,170/k,700/k);put(fx,x+.13,boom(.7,66),2.3*k);boing(x+.14,.45*k,130/k,.7);put(fx,x+.1,whoosh(.25),.8*k)
def hall(a,b,g=.03):
    t=tt(b-a);y=band(nz(b-a),220,1300);put(fx,a,y/np.abs(y).max()*(.7+.3*np.sin(2*pi*.9*t))*np.minimum(1,t*3)*np.minimum(1,(b-a-t)*3),g)
def scrib(a,b,g=.3):# feutre qui crisse
    t=tt(b-a);f=1500+380*np.sin(2*pi*3.1*t);y=band(nz(b-a),1400,6500);put(fx,a,(y/np.abs(y).max()*.7+.3*np.sin(2*pi*np.cumsum(f)/sr))*np.minimum(1,t/.03)*np.minimum(1,(b-a-t)/.05),g)
def giggle_b(a,b):babyl(a,b,.16)
# la porte : un seul plan, rue d'une vieille ville
def stamp(a,b,g=1,p=.045):# ruée : beaucoup de pieds
    x=a
    while x<b:put(fx,x,boom(.11,r.uniform(85,170)),g*r.uniform(.5,1.1));put(fx,x,band(nz(.05),200,1800)*np.exp(-tt(.05)*70)*3,.16*g);x+=r.uniform(.6,1.3)*p
def shopbell(x,g=.3):
    for i,f in enumerate((2093,2637,2093)):put(fx,x+i*.07,bell(f,.6,8),g*(1-.2*i))
def neigh(x,d=.8,g=.35):t=tt(d);u=t/d;f=(900-430*u)*(1+.13*np.sin(2*pi*13*t));ph=2*pi*np.cumsum(f)/sr;y=sum(np.sin(ph*h)/h for h in(1,2,3,4));put(fx,x,band(np.tanh(1.6*y),400,4200)*np.sin(pi*u)**.5,g)
def thx(x,f=300,g=.16):# « merci » marmonné
    for i,(k,d) in enumerate(((1.15,.13),(.9,.16))):t=tt(d);y=np.tanh(2*np.sin(2*pi*np.cumsum(f*k*(1+.1*np.sin(pi*t/d)))/sr));put(fx,x+i*.13,band(y,300,1500)*np.sin(pi*t/d),g)

def gull(x,g=.1):
    for i in range(3):t=tt(.22);put(fx,x+i*.27,np.tanh(2*np.sin(2*pi*np.cumsum(1500*(1+.35*np.sin(pi*t/.22)-.3*t/.22))/sr))*np.sin(pi*t/.22),g*(1-.2*i))
def paperb(x,g=.4):put(fx,x,band(nz(.2),1500,8000)*np.exp(-tt(.2)*16)*3,g)
lap(0,D,.05);gull(1.7);gull(W(5.5,'steps'),.07);gull(S[14]+.3,.07)
# 1 : la pastèque tombe, rattrapée du pied, renvoyée en haut
run(0,.5,.1,.8,380);slidedown(.02,.68,.75);put(fx,0,creak(.45,160,340),.45);rustle(0,.7,.3);put(fx,.34,whoosh(.35),1.2);thud(.72,1.2);boing(.73,.5,170,.5);spring(1.02,.9);put(fx,1.43,boom(.3,110),1.6);wob(1.44,.45,4)
put(fx,S[2],whoosh(.8),1.3);rise(S[2],.72,.3,160,520);put(fx,S[2]+.76,boom(.7,60),2.4);put(fx,S[2]+.76,bell(196,1.3,3),.25);giggle(S[2]+.9,S[2]+1.3,.03,3)
LK=W(3,'liked')
for i,q in enumerate((.12,.36,.6)):put(fx,S[3]+q,boom(.3,90-i*8),1.7);scrib(S[3]+q,S[3]+q+.13,.25)
for i in range(4):tick(LK+.78+i*.185,.5)
pat(S[4]+.15,1.0);put(fx,S[4]+.05,whoosh(.25),.5)
ding(W(4.5,'sir'),5,.25);put(fx,S[4.5]+.6,creak(.6,140,240),.3);tremble(S[4.5]+.8,S[5]-.1,.07)
run(S[5]-.05,S[5.5]-.1,.1,.8,400);put(fx,S[5],creak(.6,120,260),.4);put(fx,S[5]+.3,whoosh(.4),.8);put(fx,S[5]+.95,whoosh(.4),.9);put(fx,S[5]+1.0,creak(.6,260,130),.4);wob(S[5]+.5,.4);wob(S[5]+1.2,.4)
wind(S[5.5]-.1,S[6],.14);steps(S[5.5],S[6],.26,.4)
steps(S[6],S[6.5],.3,.4);put(fx,W(6,'purple')-.1,stretch(.7,200,520),.3);tremble(W(6,'purple'),S[6.5]-.1,.12);pant(S[6],S[6]+.6,.1)
x=W(6.5,'phone')-.05
while x<S[6.8]-.1:put(fx,x,buzz()[:int(.2*sr)],.28);rustle(x,x+.18,.2);x+=.3125
EG=W(6.8,'eggs')-.1;put(fx,EG,drag(.9,300,2200),.35);put(fx,EG+.1,creak(.7,300,560),.25);CT=W(6.9,'catch')+.08;slidedown(CT-.42,.42,.5);put(fx,CT,clack(CT,.6) or click(),.5);put(fx,CT,boom(.25,120),1.4);ding(CT+.08,7,.35)
pat(S[7]+.15,.9);rustle(S[7.5],S[7.5]+.7,.25);whine(W(7.5,'good')+.42,.5,.07,420)
steps(S[8],S[8.5],.24,.45);bells(W(8,'left'),(0,4,7),.14);RP=W(8.5,'rips');put(fx,S[8.5]+.1,creak(.5,300,620),.35);crk(RP-.02,RP+.2,.55,10,1200,8000);paperb(RP,.9)
for i in range(3):put(fx,RP+.17+i*.08,pop(300-30*i,.12,1.6),.8);put(fx,RP+.45+i*.07,pop(260,.1,1.6),.5)
SP=RP+.5;put(fx,SP,pop(900,.25,.3),.8);put(fx,SP,whoosh(.4),1.4);scream(SP,.9,.35);rustle(SP,SP+.6,.5);put(fx,SP+.1,creak(.5,400,150),.4);tumble(SP,4)
SU=RP+1.15;CR=RP+2.72;roll(SU,CR,.8);put(fx,SU,rumble(CR-SU),1.3);balls(SU,24,.5,1.4);rise(SU,CR-SU-.05,.3,200,900)
x=SU
while x<CR-.05:knock(x,.8);x+=.088
slam(CR,.95);balls(CR+.1,10,.4,.7);clink_=clink(1900,.4);put(fx,CR+.15,clink_,.6);put(fx,CR+.5,splat(),.6)
HT=W(9,'hates');put(fx,HT-.05,bell(185,1.4,2.5),.3)
for q in(.05,.48,.91):put(fx,HT+q,boom(.35,62),2.2)
pat(S[10]+.25,.9);heartb(S[10]-.2,W(11,'please'),.52)
YE=W(11,'please');ding(YE+.3,4,.25);e11=tt_end(11);tremble(e11+.55,S[12]-.05,.07);clack(e11+1.12,.5);whine(e11+.6,.6,.1,380)
put(fx,S[12],whoosh(.3),.8);bells(S[12]+.02,(0,4,7,12,16),.22);NB=W(12,'nobody')-.12;spring(NB,.7);squeak(NB+.25,4,.12);ding(W(12,'yes'),7,.4);cheer(W(12,'yes'),W(12,'yes')+.9,.14)
run(S[13],S[14]-.05,.17,.7,360);ding(S[13]+.1,9,.25);wob(S[13]+.9,.25)
pat(S[14]+.45,.9);bells(W(14,'family'),(0,4,7,12),.2)
MV=W(15,'dont')-.1;X=S[15];put(fx,S[14]+.9,creak(.8,130,230),.35);put(fx,X,bell(185,1.4,2.3),.35);put(fx,X,boom(.5,60),2);put(fx,X+.1,creak(MV-X+.5,160,380),.5);roll(MV,MV+.45*(D-MV),.55);heartb(X+.3,D-.3,.4);slidedown(MV+.45*(D-MV),.55*(D-MV)-.02,.8);gasp(D-.95,.35);rise(MV+.2,D-MV-.25,.3,130,760)
# voix étouffée par la boîte d'œufs
l75=[l for l in L if l['shot']==7.5][0];i0,i1=int((l75['start']-.05)*sr),int((l75['end']+.05)*sr);sg_=band(v[i0:i1],90,1150);v[i0:i1]=sg_*np.abs(v[i0:i1]).max()/np.abs(sg_).max()
def hall(a,b,g=.03):# brouhaha
    t=tt(b-a);y=band(nz(b-a),220,1300);put(fx,a,y/np.abs(y).max()*(.7+.3*np.sin(2*pi*.9*t))*np.minimum(1,t*3)*np.minimum(1,(b-a-t)*3),g)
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
Em=[64,67,71]
groove(0,S[2]-.02,164,[C,G],P3,.17);groove(S[2]+.76,S[4]-.05,108,[Am,E],P2,.14);groove(S[4],S[5.5]-.05,132,[C,F,G,C],P1,.15);groove(S[5.5],S[6.8]-.05,138,[F,C,G,Am],P1,.15)
groove(S[6.8],S[8]-.05,144,[Dm,G,C,E],P1,.15);groove(S[8],RP-.02,120,[F,G],P2,.15,0);groove(SU,CR-.05,184,[E,Am],P3,.17)
chords(CR+.5,S[12]-.1,[Am,F,Dm,E],1.35,.17);groove(S[12],S[14]-.05,132,[C,F,G,C],P1,.17);chords(S[14],X-.05,[F,C],.8,.16);groove(X+.1,D-.03,168,[E,Am],P3,.15)
fx=np.tanh(fx*.42/.3)*.3/.42
def env(x):
    b=960;e=np.array([np.abs(x[i:i+b]).max() for i in range(0,len(x),b)]);e=np.convolve(e,np.ones(9)/9,'same');return np.interp(np.arange(len(x)),np.arange(len(e))*b,e)
e=np.clip(env(v)/.3,0,1);mix=v*.95+fx*.42**.72*(1-.5*e)+mu*1.0*(1-.45*e);mix=np.tanh(mix*1.1)*.92;mix[-240:]*=np.linspace(1,0,240)
sf.write('mix.wav',np.stack([mix,mix],1),sr);rms=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9);print(D,'v',rms(v),'fx',rms(fx*.42*.72),'mu',rms(mu))

for l in L:
    i,j=int(l['start']*sr),int(l['end']*sr);print(l['shot'],'voix-fx dB',round(rms(v[i:j]*.95)-rms((fx*.42*.72*(1-.5*e))[i:j]),1),end=' | ')
