# Run from this folder after tts.py (needs timing.json and v*.wav). Writes mix.wav.
import numpy as np,json,soundfile as sf
from numpy.random import default_rng
R=default_rng(99);S=48000;T=json.load(open('timing.json'));D=T['total'];n=int(S*D);t=np.arange(n)/S
def lp(x,f):
    X=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/S);return np.fft.irfft(X/(1+(q/f)**4),len(x))
def bp(x,a,b):return lp(x,b)-lp(x,a)
env=lambda ks:np.interp(t,[k[0] for k in ks],[k[1] for k in ks])
nrm=lambda x:x/np.abs(x).max()
s=[l['start'] for l in T['lines']];e=[l['end'] for l in T['lines']];at=lambda i,k:s[i]+(e[i]-s[i])*k
# same key moments as scene.js
OUT=.1;LANDP=.95;S1=s[1]-.2;RUN=at(1,.55);S2=s[2]-.2;CATCH1=at(2,.42);MAY=at(2,.52);CATCH2=at(2,.97);S3=s[3]-.22;S4=s[4]-.2;FULL5=at(4,.34);PIG=at(4,.47);PIGUP=at(4,.72);S5=s[5]-.25;LAST=at(5,.72);OUT2=at(6,.18);S7=s[7]-.45;S8=s[8]-.2;DIP=at(8,.42);PAINT=e[8]-.05;S9=s[9]-.4;SLEEP=at(9,.25);S10=s[10]-.45;HOME=at(10,.2);S11=s[11]-.3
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
fx=np.zeros(n)
def chirp(a,v=.05,p=1):
    for j in range(2+int(R.random()*2)):add(fx,a+j*.075,sweep(2300*p+500*R.random(),3300*p+600*R.random(),.055),v)
def flaps(a,b,v,rate=42):                                # a whole flock: many soft wing beats
    for q in np.arange(a,b,1/rate):
        k=(q-a)/(b-a);add(fx,q+R.random()*.02,noise(.05,350,2600+1500*R.random(),45,400),v*np.sin(np.pi*min(1,k*1.15+.12))*(.5+.8*R.random()))
def swish(a,v=.3,d=.22):add(fx,a,noise(d,700,5200,9,14),v)
def pop(a,v=.25,p=1):add(fx,a,sweep(380*p,980*p,.09),v)
# opening
add(fx,0,noise(.16,1500,6000,14,300),.3);flaps(OUT,2.9,.34,70);add(fx,OUT,noise(1.1,160,1400,2.2,30),.7);add(fx,OUT+.02,sweep(700,210,.75),.3)
for q in np.arange(OUT,2.7,.085):chirp(q,.045)
add(fx,LANDP-.06,thud(95),1.2);add(fx,LANDP-.06,noise(.3,250,2600,10,700),.6);add(fx,LANDP+.1,tn(330,.3,10,(1,.5,.4)),.16)
for i in range(3):add(fx,LANDP+.02+i*.09,noise(.05,700,3200,45,1500),.3)     # the wooden ladder
# the net
add(fx,S1,sweep(300,900,.25),.22);swish(S1+.12,.3);add(fx,S1+.34,thud(140),.5)
for q in np.arange(RUN,S2+.05,.105):add(fx,q,noise(.05,400,2400,50,900),.25)
# flocks on the cuts
for a in(S2,S4,PIG,S5):add(fx,a-.2,noise(.42,200,2600,3,12),.5);flaps(a-.2,a+.22,.3,60);chirp(a-.1,.05);chirp(a+.05,.05)
# soup
for q in np.arange(S2+.1,CATCH1-.08,.11):add(fx,q,sweep(500+300*R.random(),900+400*R.random(),.05),.09);add(fx,q+.03,noise(.05,900,5000,40,800),.08)
chirp(S2+.25,.09,.8);swish(CATCH1-.14,.45,.18);add(fx,CATCH1,noise(.35,400,5000,9,500),.5);pop(CATCH1+.02,.28);chirp(CATCH1+.12,.09)
# the mayor
chirp(MAY+.2,.09);add(fx,CATCH2-.3,sweep(260,760,.26),.25);swish(CATCH2-.13,.45,.18);add(fx,CATCH2,lp(noise(.2,80,700,14,300),600),.6);pop(CATCH2+.02,.28,1.15)
for q in(CATCH1,CATCH2,at(4,.1),FULL5):add(fx,q,tn(1319,.5,8,(1,.2)),.12);add(fx,q+.08,tn(1760,.5,8,(1,.2)),.1)
# tourists: laughs and cameras
for k,q in enumerate(np.arange(S3+.15,S4-.15,.14)):
    for d in(0,.06):add(fx,q+d,sweep(560+80*(k%3)+d*900,440+70*(k%2),.075),.08)
for i in range(4):
    for a in(S3+.25+i*.3+(i%2)*.1,S3+1+i*.3+(i%2)*.1):add(fx,a-.02,noise(.03,1800,9000,120,3000),.4);add(fx,a+.045,noise(.03,1200,7000,120,3000),.28);add(fx,a,sweep(5200,7200,.3),.018)
# birds go back in the picture
for i in range(13):pop(S4+.1+i*.1,.11,1+.06*i);add(fx,S4+.1+i*.1,noise(.05,350,3000,40,500),.16)
for q in np.arange(S4,PIG,.16):chirp(q,.035)
# pigeons
def coo(a,v=.16):
    for j,(f,d) in enumerate(((330,.14),(390,.24),(330,.16))):
        u=np.arange(int(d*S))/S;add(fx,a+(0,.15,.4)[j],np.sin(2*np.pi*f*u+.8*np.sin(2*np.pi*24*u))*np.sin(np.pi*u/d),v)
coo(PIG+.15);coo(PIGUP+.15,.22);pop(PIGUP,.2,.8)
# number seven hundred, then all of them again
for q in np.arange(S5+.3,OUT2-.05,.2):chirp(q,.03)
for i,m in enumerate((1047,1319,1568,2093)):add(fx,LAST+.05+i*.06,tn(m,.7,6,(1,.2)),.1)
flaps(OUT2,OUT2+2.0,.42,75);add(fx,OUT2,noise(1.2,140,1500,2,30),.8);add(fx,OUT2+.05,sweep(740,190,.7),.3)
for q in np.arange(OUT2,OUT2+1.6,.075):chirp(q,.045)
add(fx,OUT2+.74,thud(85),1.2);add(fx,OUT2+.74,noise(.3,250,2600,10,700),.6)
for i in range(3):add(fx,OUT2+.82+i*.1,noise(.05,700,3200,45,1500),.28)
# night
for q in np.arange(S7+.3,S10,1.05):
    for j in range(4):add(fx,q+j*.06,sweep(4100,4200,.04),.012)
for q in np.arange(S8+.05,DIP-.15,.13):add(fx,q,noise(.05,300,1800,50,900),.2)
add(fx,DIP-.03,lp(noise(.16,200,1600,14,200),1400),.5);add(fx,DIP+.08,sweep(300,620,.12),.16)
for q in np.arange(DIP+.42,PAINT-.15,.1):add(fx,q,noise(.05,300,1800,50,900),.18)
for q in np.arange(PAINT,S9,.3):add(fx,q,noise(.24,600,3600,4,18),.2)
add(fx,S9+.1,noise(.3,300,2000,8,20),.14);add(fx,SLEEP,thud(120),.45)
for q in(SLEEP+.45,SLEEP+1.35):
    if q<S10:add(fx,q,lp(noise(.5,70,420,.5,5),400)*np.sin(np.linspace(0,np.pi,int(.5*S))),.28)
# morning: they come home
flaps(S10+.1,HOME+2.9,.26,60)
for q in np.arange(S10+.2,D-.3,.1):chirp(q,.03 if q<HOME+2.9 else .018)
for i,a in enumerate(np.arange(HOME+.6,HOME+2.7,.07)):add(fx,a,tn(440*2**(([0,2,4,7,9][i%5]+12*(i//5%3))/12)*1.189,.35,9,(1,.15)),.045)
add(fx,HOME+.95,sweep(320,820,.18),.18)
for q in np.arange(HOME+1.05,HOME+1.9,.11):add(fx,q,noise(.05,400,2400,50,900),.14)
pop(S11+.35,.2,1.3);chirp(S11+.5,.09)
# music: a little museum jazz in G, swung. brushes, double bass, vibraphone, soft muted horn
mu=np.zeros(n);H=lambda m:440*2**((m-69)/12)
def bass(a,m,d=.4,v=.26):u=np.arange(int(d*S))/S;add(mu,a,sum(np.sin(2*np.pi*H(m)*k*u)*np.exp(-u*(3+2*k))/k**1.5 for k in range(1,6))*np.minimum(1,u*150)*np.minimum(1,(d-u)/.05),v)
def vib(a,m,v=.1,d=1.3):u=np.arange(int(d*S))/S;add(mu,a,(np.sin(2*np.pi*H(m)*u)+.25*np.sin(2*np.pi*H(m)*4*u)*np.exp(-u*9))*(1+.25*np.sin(2*np.pi*5.5*u))*np.exp(-u*3)*np.minimum(1,u*300),v)
def horn(a,m,d,v=.06):
    u=np.arange(int(d*S))/S;ph=2*np.pi*H(m)*np.cumsum(1+.004*np.sin(2*np.pi*5.2*u)*np.minimum(1,u*3))/S
    add(mu,a,(np.sin(ph)+.45*np.sin(2*ph)+.3*np.sin(3*ph)+.12*np.sin(4*ph))*np.minimum(1,u/.05)*np.minimum(1,(d-u)/.1),v)
def brush(a,v):add(mu,a,noise(.09,3000,11000,28,300),v)
def pad(a,b,c,v=.03):
    d=b-a+.4;u=np.arange(int(d*S))/S;w=np.minimum(1,u/.35)*np.minimum(1,(d-u)/.5)
    for m in c:add(mu,a,(np.sin(2*np.pi*H(m)*u)+.4*np.sin(2*np.pi*H(m)*1.004*u))*w,v)
G=(43,(59,62,66,69));Em=(40,(59,62,67,71));Am=(45,(60,64,67,71));D7=(38,(60,64,66,69));Cj=(48,(59,64,67,71));B7=(47,(57,63,66,69))
MEL=(74,None,78,79, 81,79,None,76, 74,None,71,74, 76,None,None,None, 79,None,78,76, 74,71,None,69, 71,74,76,None, 74,None,None,None)
def swing(a,b,ch,bt,v=1,mel=1,off=0,up=0):
    k=max(2,int(round((b-a)/bt)));bt=(b-a)/k
    for i in range(k):
        r,c=ch[(i//4)%len(ch)];q=a+i*bt;bass(q,r+(0,4,7,9)[i%4]-(1 if ch[(i//4)%len(ch)] in(Em,Am,B7) and i%4==1 else 0),bt*1.1,.24*v)
        brush(q,.05*v*(1.5 if i%2 else 1));brush(q+bt*.66,.035*v)
        if i%4 in(1,3):
            for m in c:vib(q+bt*.66*(i%4==3),m,.026*v,.5)
        if mel:
            for j in(0,1):
                m=MEL[(2*i+j+off)%32]
                if m:vib(q+j*bt*.66,m+up,.085*v,.9)
swing(.25,S2,[G,Am],.36);swing(S2,S4,[G,Em,Am,D7],.32,1.05,1,8);swing(S4,S5,[Am,D7],.27,1.1,1,16,2);swing(S5,OUT2-.05,[D7],.3,.9,0)
for i in range(6):vib(S5+.1+i*.3,(69,71,72,74,75,78)[i],.06,.6)
pad(S7+.1,S8,(52,59,64,67),.022);horn(S7+.5,71,.7,.045);horn(S7+1.25,67,.55,.04)
pad(S8,S9,(48,55,64,71),.024);pad(S9,S10,(50,57,64,66),.024)
for i,m in enumerate((67,71,74,76,79,78,74)):vib(S8+.1+i*.4,m,.06,1.6)
for i,m in enumerate((74,71,69,66)):vib(S9+.5+i*.5,m,.05,1.8)
pad(S10,HOME+.4,(50,57,62,66,69),.03)
swing(HOME+.4,D-.5,[G,Cj,Em,D7,G],.285,1.25,1,0,0)
pad(HOME+.4,D-.3,(55,62,66,71,74),.032)
for i,(m,d) in enumerate(((79,.55),(83,.55),(86,1.1),(84,.3),(83,.3),(81,.55),(79,1.3))):horn(HOME+.4+sum((.55,.55,1.1,.3,.3,.55,1.3)[:i]),m-12,d,.07)
for i,m in enumerate((79,83,86,90,91)):vib(D-1.0+i*.08,m,.07,1)
vo=np.zeros(n)
for i,l in enumerate(T['lines']):
    a,_=sf.read(f'v{i}.wav');add(vo,l['start'],a/np.abs(a).max(),.8)
en=lp(np.abs(vo),6);duck=1-.5*np.clip(en/.12,0,1)
cut=env([(0,1),(OUT2+1.05,1),(OUT2+1.3,.03),(S7-.05,.03),(S7+.25,1),(D,1)])   # the silence after the birds have left
m=vo+(fx*.8*cut+mu*1.15*cut)*duck;m*=env([(0,1),(D-.4,1),(D,0)])
sf.write('mix.wav',np.stack([m,m],1)/np.abs(m).max()*.95,S)
print('rms voice %.3f fx %.3f music %.3f'%tuple(np.sqrt((x**2).mean()) for x in(vo,fx*.8*cut*duck,mu*1.15*cut*duck)),'silence',round(OUT2+1.3,2),round(S7,2))
