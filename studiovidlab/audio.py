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
for x in [st[x] for x in st if x in(3,5,6,7,9,10,12.5,13,17)]:put(fx,x-.12,whoosh(),.18)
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
YO=w(8,'you')-.05;BG=w(7.5,'bigger')-.05;PO=w(3,'potato')-.04;RA=w(10.5,'raised')-.02;SM=w(2,'and')-.1;RS=w(14,'raise')-.05;HQ=w(15,'hard');ST=w(16,'stopped');YT=w(17,'turn')
def giggle(a,b,g=.16,n=6):laugh(a,b,g,n)
def zip_(x,d=.3,g=.5,f0=240,f1=620):put(fx,x,stretch(d,f0,f1),g*.45);put(fx,x,whoosh(d),g*.9)
def bonk(x,g=1):put(fx,x,pop(330,.12,.6),.7*g);put(fx,x,boom(.25,110),1.5*g)
def gasp(x,g=.35):t=tt(.4);y=band(nz(.4),900,4200);put(fx,x,y/np.abs(y).max()*np.sin(pi*t/.4)**.7*np.linspace(.4,1,len(t)),g)
def bells(x,ns=(0,4,7,12),g=.22,f=784):
    for i,q in enumerate(ns):put(fx,x+i*.07,bell(f*2**(q/12),.9,5),g)
# 1
put(fx,0,whoosh(.32),1.4);thud(.05,1.3);put(fx,.06,clink(900,.3),.5);rustle(.08,.5,.5);tumble(.02,6);put(fx,.24,boom(.35,90),1.6);zip_(.0,.3,.7)
# 2
zip_(st[2]+.05,.5,.45,200,420);zip_(st[2]+.75,.5,.4,420,220);put(fx,SM,pop(420,.12,1.6),.5);squeak(SM+.55,3,.14);put(fx,SM+.02,whoosh(.2),.4)
# 3
heartb(st[3]+.05,PO-.15,.5);put(fx,PO,pop(300,.16,.55),.9);put(fx,PO+.02,pop(560,.12,1.9),.6);giggle(PO+.45,st[3.5]+.15,.22,9)
put(fx,st[3.5],click(),2.2);put(fx,st[3.5]+.01,band(nz(.25),2500,12000)*np.exp(-tt(.25)*16)*3,.6);put(fx,st[3.5]+.05,bell(1800,.7,6),.15);giggle(st[3.5]+.8,st[5]-.05,.13,4)
# 5
x=st[5]+.03
while x<st[6]-.35:put(fx,x,band(nz(.055),1800,7500)*np.sin(pi*tt(.055)/.055)*3,.3);x+=.068
zip_(st[5]+.35,.45,.5);bonk(st[5]+.82,.7);tremble(st[5]+1.4,st[6]-.05,.07)
# 6
put(fx,w(6,'dropped'),clink(2600,.3),.6);put(fx,w(6,'dropped')+.14,clink(2300,.25),.5);put(fx,w(6,'dropped')+.25,clink(2500,.2),.4);zip_(st[6]+1.0,.4,.6);bonk(st[6]+1.42,.8);tremble(st[6]+1.5,st[7]-.1,.07)
# 7
rustle(st[7]+.05,st[7]+.6,.35);put(fx,w(7,'plant')-.03,pop(520,.14,1.9),.6);zip_(st[7]+.85,.4,.6);bonk(st[7]+1.26,.7)
eyes(st[7.5]+.02,.18,.6,200,420);swellup(BG-.02,.26,1.2,120,640);thud(BG+.22,.9);rustle(BG+.1,BG+.6,.4)
# 8
zip_(st[8]+.05,YO-st[8]-.1,.7,520,170);put(fx,YO,boom(1.0,52),2.6);put(fx,YO,thud and boom(.3,140),1.0);heartb(YO+.25,st[9]-.05,.42);tremble(YO+.1,st[9]-.05,.09)
put(fx,st[9]+.12,creak(.3,300,420),.2);put(fx,w(9,'either'),pop(330,.14,.6),.5)
zip_(st[9.5]+.1,.6,.35,300,200)
bells(st[10]+.75,(0,4,7),.14)
# 10.5
heartb(st[10.5]+.02,RA-.02,.3);put(fx,RA,whoosh(.28),1.2);bells(RA+.08,(0,5,9,12),.26);put(fx,RA+.05,boom(.4,95),1.5);gasp(RA+.18,.6);crowd(RA+.22,.6,.35);zip_(RA+.45,.32,.7);bonk(RA+.76,.8)
put(fx,st[11]+.02,whoosh(.25),.5);put(fx,w(11,'potato')-.05,pop(480,.14,1.8),.5);giggle(end(11)+.02,st[12]-.03,.12,5)
# 12
zip_(st[12]+.02,.36,.5);bells(st[12]+.36,(0,4,7,12,16),.28);bells(w(12,'cupcake'),(12,16,19),.16)
for i in range(3):put(fx,st[12]+.62+i*.35,pop(420,.12,1.8),.35)
crowd(st[12.5]+.4,1.0,.45);crowd(st[12.5]+.95,.9,.4)
for i in range(10):put(fx,st[12.5]+.35+.09*i,boom(.12,r.uniform(130,220)),.7)
put(fx,st[13]+.1,whoosh(.25),.6);bells(st[13]+.4,(0,4,7),.18);chew(w(13,'half')+.45,st[14]-.15)
put(fx,st[14]+.02,pop(520,.12,1.8),.6);put(fx,RS,whoosh(.22),.7);bells(RS+.08,(0,5,9),.16)
# 15
put(fx,st[15],boom(1.3,46),2.6);put(fx,st[15]+.2,rumble(st[16]-st[15]-.2),.5);creakd=max(.4,HQ-st[15]-.3);put(fx,st[15]+.3,stretch(creakd,90,300),.4);put(fx,HQ,boom(1.0,50),2.2);put(fx,HQ,bell(196,1.6,3),.35)
zip_(st[16]+.02,ST-st[16],.8,600,160);bonk(ST,1.2);put(fx,ST,boom(.9,55),2.2)
x=ST+.35;p=.46
while x<D-.05:put(fx,x,boom(.14,62),1.8);put(fx,x+p*.3,boom(.12,52),1.2);x+=p;p*=.93
squeak(st[17]+.15,1,.12);tremble(YT+.2,D-.03,.08);d=D-YT-.2;t=tt(d);put(fx,YT+.2,np.tanh(2*np.sin(2*pi*np.cumsum(np.linspace(170,480,len(t)))/sr))*np.linspace(0,1,len(t))**1.6,.17)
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
groove(0,st[2],160,[Am,E],P3,.13);groove(st[2],st[3],132,[Am,F],P2,.13);groove(st[3],PO,100,[C],P2,.1);chords(st[3.5]+.1,st[5]-.1,[F,C],.9,.1)
groove(st[5],st[7.5],128,[Am,F,Dm,E],P1,.13);groove(st[7.5],YO,146,[Am,E],P3,.14);groove(st[9],st[9.5],112,[Dm,Am],P2,.11);chords(st[9.5],RA,[F,G,Am,E],1.05,.12)
groove(RA+.1,st[11],150,[C,G],P3,.13);chords(st[11],st[12]-.05,[E],1.3,.07,0);groove(st[12]+.36,st[14],132,[C,F,G,C],P1,.13);groove(st[14],st[15]-.05,132,[F,G,C],P1,.12)
chords(st[15],st[16],[Am],2.4,.12,0);groove(st[15]+.2,ST,150,[Am,E],P3,.12);chords(st[17],D-.04,[E],1.5,.1,0)
fx=np.tanh(fx*.42/.3)*.3/.42
def env(x):
    b=960;e=np.array([np.abs(x[i:i+b]).max() for i in range(0,len(x),b)]);e=np.convolve(e,np.ones(9)/9,'same');return np.interp(np.arange(len(x)),np.arange(len(e))*b,e)
e=np.clip(env(v)/.3,0,1);mix=v*.95+fx*.42**.72*(1-.5*e)+mu*1.0*(1-.45*e);mix=np.tanh(mix*1.1)*.92;mix[-240:]*=np.linspace(1,0,240)
sf.write('mix.wav',np.stack([mix,mix],1),sr);rms=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9);print(D,'v',rms(v),'fx',rms(fx*.42*.72),'mu',rms(mu))

for l in L:
    i,j=int(l['start']*sr),int(l['end']*sr);print(l['shot'],'voix-fx dB',round(rms(v[i:j]*.95)-rms((fx*.42*.72*(1-.5*e))[i:j]),1),end=' | ')
