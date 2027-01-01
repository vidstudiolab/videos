# Run from this folder after tts.py (needs timing.json and v*.wav). Writes mix.wav.
import numpy as np,json,soundfile as sf
from numpy.random import default_rng
R=default_rng(88);S=48000;T=json.load(open('timing.json'));D=T['total'];n=int(S*D);t=np.arange(n)/S
def lp(x,f):
    X=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/S);return np.fft.irfft(X/(1+(q/f)**4),len(x))
def bp(x,a,b):return lp(x,b)-lp(x,a)
env=lambda ks:np.interp(t,[k[0] for k in ks],[k[1] for k in ks])
nrm=lambda x:x/np.abs(x).max()
s=[l['start'] for l in T['lines']];e=[l['end'] for l in T['lines']];at=lambda i,k:s[i]+(e[i]-s[i])*k
# same key moments as scene.js
YANK=.42;YANK2=at(0,.74);S1=s[1]-.2;S2=s[2]-.15;DIVE=at(2,.33);COUS=at(2,.74);S3=s[3]-.25;EAT=at(3,.42);S4=s[4]-.2;S5=s[5]-.2;SNAP=at(5,.76);S6=s[6]-.25;SNOW=at(6,.62);S7=s[7]-.35;S8=s[8]-.2;BREAK=at(8,.42);DROP=at(8,.72);LAND=DROP+.8;S9=s[9]-.4;PUSH=at(10,.6)
def add(b,a,x,v=1):
    i=int(a*S);m=min(len(x),n-i)
    if m>0 and i>=0:b[i:i+m]+=x[:m]*v
def tn(f,d,dec,h=(1,.3,.1)):
    u=np.arange(int(d*S))/S;return sum(a*np.sin(2*np.pi*f*(k+1)*u) for k,a in enumerate(h))*np.exp(-u*dec)*np.minimum(1,u*200)
def noise(d,a,b,dec,att=60):
    u=np.arange(int(d*S))/S;return nrm(bp(R.standard_normal(len(u)),a,b))*np.exp(-u*dec)*np.minimum(1,u*att)
def sweep(f0,f1,d):
    u=np.arange(int(d*S))/S;return np.sin(2*np.pi*(f0*u+(f1-f0)*u*u/2/d))*np.sin(np.pi*np.minimum(1,u/d))**.5
def thud(f=120):
    u=np.arange(int(.35*S))/S;return np.sin(2*np.pi*(f*u-60*u*u))*np.exp(-u*14)
def creak(d,f=170):                                       # stretched leaves and rope
    u=np.arange(int(d*S))/S;ph=np.cumsum(f*(1+.5*u/d)+18*np.sin(2*np.pi*7*u))/S;x=np.sign(np.sin(2*np.pi*ph))*np.exp(-((ph%1)*9));return nrm(bp(x,300,2600))*np.sin(np.pi*u/d)**.6
def squeak(a,p=1,v=.1,d=.11):add(fx,a,sweep(900*p,1500*p,d),v);add(fx,a,sweep(1800*p,2900*p,d),v*.25)
fx=np.zeros(n)
add(fx,0,nrm(bp(R.standard_normal(n),300,1500))*env([(0,.035),(DIVE,.035),(DIVE+.3,.008),(S3,.035),(S5,.03),(SNAP,.03),(SNAP+.1,.012),(SNOW,.012),(SNOW+.5,.05),(DROP,.05),(DROP+.5,.01),(S9,.03),(D,.03)]))
for a,b in((.15,YANK2-.3),(S1+.4,DIVE),(S3,S5),(S9,D)):    # birds
    for q in np.arange(a,b,.83):
        for j in range(3):add(fx,q+j*.09+R.random()*.1,sweep(2900+300*j,3500+200*j,.06),.03)
# opening: tug, yank into the hole
add(fx,0,creak(.45),.4);add(fx,0,noise(.42,250,1800,.5,200),.35);add(fx,YANK,sweep(900,220,.3),.35);add(fx,YANK+.24,thud(110),1.1);add(fx,YANK+.24,noise(.4,200,2500,8,800),.8)
for q in np.arange(YANK+.4,S1-.25,.13):add(fx,q,noise(.05,400,2600,50,900),.12)
add(fx,YANK2-.02,sweep(700,180,.18),.35);add(fx,YANK2+.1,thud(95),1);add(fx,YANK2+.1,noise(.35,200,2200,9,800),.6)
add(fx,S1-.25,sweep(300,950,.25),.25);add(fx,S1-.22,tn(520,.15,25,(1,.1)),.3);add(fx,S1+.12,thud(140),.5)
# the tug of war: one creak and one scrape each pull, faster and faster
def pulls(a,b,st,v):
    k=0
    for q in np.arange(a,b,st):
        add(fx,q,creak(st*.75,150+40*(k%2)),v);add(fx,q+st*.4,noise(.09,300,2200,24,500),v*.9);add(fx,q,thud(130),v*.5);k+=1
pulls(S1+.2,DIVE-.1,.45,.3);pulls(DIVE-.1,S3,.5,.13);pulls(S3,S4,.5,.2);pulls(S4,S5,.24,.18);pulls(S5,SNAP-.05,.185,.34)
def ticks(a,b,st,v=.06):
    for q in np.arange(a,b,st):add(fx,q,noise(.02,2500,9000,160,2000),v)
ticks(S1+.2,S2,.1);ticks(S2,S4,.085,.05);ticks(S4,SNAP-.25,.05,.05)
for q in(at(2,.02),at(4,.06),SNAP-.25):add(fx,q,tn(1318,.4,10,(1,.2)),.13);add(fx,q+.08,tn(1760,.4,10,(1,.2)),.1)
# down below
add(fx,DIVE-.25,noise(.6,120,900,3,8),.3)
for j,p in enumerate((1,1.25,1.5)):squeak(COUS-.45+j*.13,p,.13)
for q in(COUS,COUS+.12,COUS+.24):add(fx,q,thud(170),.25)
squeak(COUS+.4,1.3,.1)
# neighbours: pop, laughs, crunch
for i in range(4):add(fx,S3+.16+i*.07,sweep(320+60*i,900+80*i,.09),.2)
for k,q in enumerate(np.arange(S3+.3,EAT+.35,.14)):
    for d in(0,.06):add(fx,q+d,sweep(560+80*(k%3)+d*900,440+70*(k%2),.075),.08)
for q in np.arange(EAT+.1,S4,.15):add(fx,q,noise(.06,1200,7000,45,1500),.2);add(fx,q+.03,noise(.03,800,5000,80,1500),.14)
# cousins arrive, one pop each
for i in range(7):squeak(S4+.35+i*.11+.25,1+.05*i,.05,.07);squeak(S4+.95+i*.13+.25,1.3+.05*i,.05,.07)
# it snaps
add(fx,SNAP-.25,creak(.25,330),.5);add(fx,SNAP,noise(.16,900,9000,26,2500),1.3);add(fx,SNAP,tn(190,.25,16),.6);add(fx,SNAP+.03,sweep(1100,260,.5),.22);add(fx,SNAP+.5,noise(.3,500,4000,10,400),.3)
add(fx,SNAP+.53,thud(85),1.2);add(fx,SNAP+.55,noise(.4,250,3500,8,700),.8);add(fx,SNAP+.62,tn(340,.5,6,(1,.5,.5,.3)),.25);add(fx,SNAP+.8,noise(.08,300,1800,30,700),.2)
add(fx,S6-.1,noise(.3,800,4000,8,30),.1)
add(fx,SNOW,nrm(bp(R.standard_normal(int(5*S)),250,700)*np.sin(np.pi*np.linspace(0,1,int(5*S)))*(1+.5*np.sin(np.linspace(0,16,int(5*S))))),.11)
for k,m in enumerate((1568,1319,1760)):add(fx,SNOW+.2+k*.35,tn(m,.9,5,(1,.1)),.05)
for q in(S8+.05,S8+.2,S8+.35,S8+.5):add(fx,q,noise(.12,1500,6000,25,120),.16)
add(fx,BREAK,noise(.12,900,6000,30,900),.45);add(fx,BREAK+.05,noise(.1,500,3000,30,900),.25)
add(fx,DROP,sweep(900,260,.8),.13);add(fx,LAND,thud(150),.45);add(fx,LAND,noise(.1,500,3000,30,900),.25)
for i,m in enumerate((1047,1319,1568,2093)):add(fx,LAND+.03+i*.07,tn(m,.9,5,(1,.2)),.09)
for i in range(6):squeak(LAND+.12+i*.1,1.1+.12*(i%4),.09)
# spring, and the push
add(fx,at(9,.3),creak(.35,190),.2);add(fx,at(9,.62),creak(.35,210),.2);add(fx,PUSH-.5,lp(noise(.55,40,220,.1,4),200),.7)
add(fx,PUSH,thud(75),1.6);add(fx,PUSH,noise(.8,120,3000,4.5,500),1);add(fx,PUSH+.02,sweep(260,1250,.5),.3);add(fx,PUSH+.5,tn(260,.3,12),.2)
for i in range(10):q=PUSH+.18+i*.085;add(fx,q,sweep(300+45*i,820+80*i,.09),.24);add(fx,q,noise(.12,250,2500,22,900),.3)
for i in range(2,10):squeak(PUSH+.75+i*.1,1+.07*i,.08)
squeak(PUSH+1.3,1.6,.13);squeak(PUSH+1.45,1.9,.12)
for k,q in enumerate(np.arange(PUSH+.9,D-.4,.48)):add(fx,q,noise(.06,700,4000,40,800),.14)
# music: a small garden waltz in F. plucked strings, a clarinet, and a tuba when we are under the ground
mu=np.zeros(n);H=lambda m:440*2**((m-69)/12)
def pluck(a,m,v=.1):u=np.arange(int(.5*S))/S;add(mu,a,sum(np.sin(2*np.pi*H(m)*k*u)*np.exp(-u*(7+4*k))/k**1.2 for k in range(1,7))*np.minimum(1,u*400),v)
def tuba(a,m,d,v=.2):
    u=np.arange(int(d*S))/S;add(mu,a,sum(np.sin(2*np.pi*H(m)*k*u)/k**1.6 for k in range(1,6))*np.minimum(1,u/.03)*np.minimum(1,(d-u)/.08),v)
def clar(a,m,d,v=.08):
    u=np.arange(int(d*S))/S;ph=2*np.pi*H(m)*np.cumsum(1+.003*np.sin(2*np.pi*5*u)*np.minimum(1,u*4))/S
    add(mu,a,(np.sin(ph)+.3*np.sin(3*ph)+.14*np.sin(5*ph)+.04*np.sin(7*ph))*np.minimum(1,u/.025)*np.minimum(1,(d-u)/.06),v)
def box(a,m,v=.09):add(mu,a,tn(H(m),1.6,3,(1,.06,.18)),v)
def pad(a,b,c,v=.03):
    d=b-a+.4;u=np.arange(int(d*S))/S;w=np.minimum(1,u/.3)*np.minimum(1,(d-u)/.45)
    for m in c:add(mu,a,(np.sin(2*np.pi*H(m)*u)+.4*np.sin(2*np.pi*H(m)*1.004*u))*w,v)
F,C7,Dm,Bb,Gm=(41,60,65,69),(36,58,64,67),(38,57,62,65),(34,58,62,65),(43,58,62,67)
TUNE=(77,None,81, 84,82,81, 79,None,76, 79,77,76, 74,None,77, 82,81,79, 77,None,72, 77,None,None)
def waltz(a,b,ch,bt,v=1,low=0,up=0,off=0,mel=1):
    k=max(3,int(round((b-a)/bt)));bt=(b-a)/k
    for i in range(k):
        c=ch[(i//3)%len(ch)];q=a+i*bt
        if i%3==0:tuba(q,c[0]+(0 if low else 12),bt*.9,(.3 if low else .17)*v)
        else:
            for m in c[1:]:pluck(q,m+up-(12 if low else 0),.06*v)
        m=TUNE[(i+off)%24]
        if mel and m:clar(q,m+up-(24 if low else 0),bt*.88,.075*v)
waltz(S1,DIVE-.15,[F,C7],.27);waltz(DIVE-.15,S3,[F,C7],.27,1,1,0,9)
waltz(S3,S4,[Dm,Bb],.26,1,0,0,12);waltz(S4,S5,[F,C7,Dm,C7],.2,1.05,0,2);waltz(S5,SNAP-.02,[Gm],.16,1,0,4,15)
pad(SNOW,S7,(53,60,65),.022)
for i,m in enumerate((77,81,84,79,76,72)):box(S7+.05+i*.42,m)
pad(S7,DROP,(50,57,65),.024);pad(LAND,S9-.1,(53,60,69,77),.03)
for i,m in enumerate((77,81,84,89)):box(LAND+.35+i*.13,m,.07)
waltz(S9,PUSH-.5,[F,C7],.3,.75)
waltz(PUSH+.02,D-.25,[F,C7,Dm,Bb,F,C7,F],.215,1.25,0,0)
pad(PUSH,D-.2,(53,60,65,69,77),.034)
for i,m in enumerate((89,93,96,101,96,93,96,101,105)):box(PUSH+.3+i*.215,m,.05)
vo=np.zeros(n)
for i,l in enumerate(T['lines']):
    a,_=sf.read(f'v{i}.wav');add(vo,l['start'],a/np.abs(a).max(),.8)
en=lp(np.abs(vo),6);duck=1-.5*np.clip(en/.12,0,1)
cut=env([(0,1),(SNAP+.7,1),(SNAP+.95,.04),(S6-.05,.05),(S6+.3,1),(D,1)])   # the silence after the fall
m=vo+(fx*.8*cut+mu*1.1*cut)*duck;m*=env([(0,1),(D-.45,1),(D,0)])
sf.write('mix.wav',np.stack([m,m],1)/np.abs(m).max()*.95,S)
print('rms voice %.3f fx %.3f music %.3f'%tuple(np.sqrt((x**2).mean()) for x in(vo,fx*.8*cut*duck,mu*1.1*cut*duck)))
