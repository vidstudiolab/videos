# Run from this folder after tts.py (needs timing.json and v*.wav). Writes mix.wav.
import numpy as np,json,soundfile as sf
from numpy.random import default_rng
R=default_rng(77);S=48000;T=json.load(open('timing.json'));D=T['total'];n=int(S*D);t=np.arange(n)/S
def lp(x,f):
    X=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/S);return np.fft.irfft(X/(1+(q/f)**4),len(x))
def bp(x,a,b):return lp(x,b)-lp(x,a)
env=lambda ks:np.interp(t,[k[0] for k in ks],[k[1] for k in ks])
nrm=lambda x:x/np.abs(x).max()
s=[l['start'] for l in T['lines']];e=[l['end'] for l in T['lines']];at=lambda i,k:s[i]+(e[i]-s[i])*k
# same key moments as scene.js
SNAP=.55;LANDED=1.35;S1=s[1]-.25;S2=s[2]-.12;S3=s[3]-.15;S4=s[4]-.15;S5=s[5]-.2;S6=s[6]-.15;FALL=at(6,.44);GONE=at(6,.86);S7=s[7]-.2;STEP=at(7,.8);BARK=at(8,.3);TURNB=at(8,.68);S9=s[9]-.25;S10=s[10]-.1;STOP=e[10]+.05;LEAP=e[10]+.25;HUG=LEAP+.62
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
def bark(p=1):                                            # small, bright dog
    u=np.arange(int(.15*S))/S;f=p*(430+420*np.sin(np.pi*np.minimum(1,u/.13))**.7);ph=2*np.pi*np.cumsum(f)/S
    x=sum(np.sin(ph*k)*a for k,a in((1,1),(2,.8),(3,.5),(4,.3),(5,.15)))+.5*nrm(bp(R.standard_normal(len(u)),700,4000));return nrm(x*np.sin(np.pi*u/.15)**.6)
def whistle(d=.7,p=1):
    u=np.arange(int(d*S))/S;v=1+.006*np.sin(2*np.pi*6*u);x=sum(np.sin(2*np.pi*f*p*np.cumsum(v)/S) for f in(622,784,932))+.5*nrm(bp(R.standard_normal(len(u)),1500,5000));return nrm(x*np.minimum(1,u*25)*np.minimum(1,(d-u)*8))
far=lambda x,f=1300:lp(x,f)
fx=nrm(bp(R.standard_normal(n),200,1200))*env([(0,.05),(S1,.035),(S5,.03),(FALL,.035),(S7,.02),(S9,.015),(D,.01)])
# train wheels: clack-clack, louder when it is near
loud=lambda q:np.interp(q,[0,SNAP,1.6,S1,S2,at(2,.62),S3,S3+.6,S5,S5+.3,S6,FALL,GONE,GONE+.05,BARK,S9,S10,STOP-.3,STOP,D],[.5,.5,.3,.14,.2,.34,.3,.08,.06,.2,.2,.22,.04,0,0,.07,.16,.28,.0,0])
q=0.0
while q<STOP:
    v=loud(q)
    if v>.01:
        for d,f in((0,1),(.07,.8)):add(fx,q+d,noise(.07,500,3500,40,900),v*.5*f);add(fx,q+d,thud(110),v*.45*f)
        add(fx,q+.14,noise(.12,1500,7000,18,80),v*.2)
    q+=.29
# opening: dragged, snap, tumble
add(fx,0,noise(.6,400,3000,.5,300),.5);add(fx,.02,whistle(.45),.16)
for a in(.08,.3,.85,1.15,1.62):add(fx,a,bark(1+.1*R.random()),.3)
add(fx,.1,sweep(300,760,.45),.12);add(fx,SNAP,noise(.09,1200,9000,45,2000),.9);add(fx,SNAP,sweep(1500,240,.16),.5);add(fx,SNAP+.03,sweep(420,1000,.22),.18)
for a,v in((SNAP+.27,.8),(SNAP+.53,.55),(LANDED-.02,.35)):add(fx,a,thud(125),v);add(fx,a,noise(.25,250,2500,14,500),v*.5)
# running feet, board flaps
def feet(a,b,st,v):
    for i,q in enumerate(np.arange(a,b,st)):add(fx,q,noise(.05,300+120*(i%2),2200,55,900),v);add(fx,q,thud(150 if i%2 else 130),v*.5)
feet(S1+.25,S5,.185,.24);feet(S5,FALL-.05,.215,.24)
for a,b,st in((S1+.3,S2,.11),(S2,S3,.08),(S3,S5,.065),(S5,FALL-.25,.05)):
    for q in np.arange(a,b,st):add(fx,q,noise(.02,2500,9000,160,2000),.085)
for q in(at(2,.3),at(4,.18),at(5,.22)):add(fx,q,tn(1318,.4,10,(1,.2)),.13);add(fx,q+.08,tn(1760,.4,10,(1,.2)),.1)
for a in(at(2,.55),at(2,.66),at(2,.9),at(2,.97)+.12):add(fx,a,bark(1.05),.22)
# laughing village, cow
def moo(a,v,p=1):
    u=np.arange(int(.75*S))/S;f=p*(150+35*np.sin(np.pi*u/.75));ph=2*np.pi*np.cumsum(f)/S;x=sum(np.sin(ph*k)/k*(1.6 if k in(3,4) else 1) for k in range(1,9));add(fx,a,nrm(x)*np.sin(np.pi*u/.75)**.5,v)
moo(at(3,.62),.13);moo(at(4,.84),.13,1.06)
for a,b in((at(3,.74),e[3]+.25),(at(4,.35),at(4,.95))):
    for k,q in enumerate(np.arange(a,b,.14)):
        for d in(0,.06):add(fx,q+d,sweep(560+80*(k%3)+d*900,440+70*(k%2),.075),.075)
# night: crickets, snore of the cow
for q in np.arange(S5+.3,S9,.62):
    for j in range(3):add(fx,q+j*.05,tn(4300,.035,60,(1,)),.022)
add(fx,at(5,.12),noise(.6,120,500,1.5,3),.12)
for a in(at(5,.6),at(5,.92)):add(fx,a,far(bark(1)),.16)
# the fall, the train goes away
add(fx,FALL-.06,noise(.1,500,4000,30,900),.6);add(fx,FALL+.02,sweep(700,260,.4),.16);add(fx,FALL+.38,thud(95),1.1);add(fx,FALL+.38,noise(.5,150,1800,8,500),.6);add(fx,FALL+.6,far(whistle(.9,.94),900),.15);add(fx,FALL+.75,far(bark(.95),900),.18)
# one small step
add(fx,STEP+.24,noise(.06,300,2400,45,900),.35);add(fx,STEP+.24,thud(150),.3);add(fx,STEP+.27,noise(.03,2500,9000,120,2000),.35);add(fx,STEP+.3,tn(1568,.8,5,(1,.15)),.15)
# barking behind him
for a,v in((BARK,.16),(BARK+.2,.2),(TURNB-.02,.3),(TURNB+.22,.34)):add(fx,a,far(bark(1),2600),v)
add(fx,BARK,tn(1175,.3,9),.1);add(fx,TURNB,sweep(380,900,.22),.15)
add(fx,S9+.05,whistle(.5),.14);add(fx,S9,noise(1.1,200,1800,1.6,4),.22)
for a in np.arange(S9+.5,STOP,.37):add(fx,a,bark(1+.08*R.random()),.13)
sc=(0,2,4,7,9)
for k,q in enumerate(np.linspace(S9+.45,S10+.75,24)):add(fx,q,tn(587*2**((sc[k%5]+12*(k//5)*.5)/12),.35,11,(1,.2)),.045)
# brakes, leap, hug
add(fx,STOP-.5,noise(.7,2500,6000,2.5,6),.1);add(fx,STOP,noise(.7,1500,7000,7,60),.09)
add(fx,LEAP,sweep(420,1150,.4),.2);add(fx,HUG,thud(150),.7);add(fx,HUG,noise(.12,500,4000,25,800),.3)
for k,a in enumerate((HUG+.1,HUG+.32,HUG+.75,HUG+1.15)):add(fx,a,bark(1.15+.05*(k%2)),.2)
for i in range(7):add(fx,HUG+.05+i*.1,tn(1175*2**([0,4,7,12,16,19,24][i]/12),.5,8,(1,.2)),.06)
# music: a little travelling tune in D, bass on the wheels, soft reed on top
mu=np.zeros(n);H=lambda m:440*2**((m-69)/12)
def bass(a,m,v=.3):u=np.arange(int(.3*S))/S;add(mu,a,(np.sin(2*np.pi*H(m)*u)+.3*np.sin(4*np.pi*H(m)*u))*np.exp(-u*9)*np.minimum(1,u*150),v)
def chop(a,ms,v=.055):
    for m in ms:add(mu,a,tn(H(m),.22,16,(1,.5,.2,.1)),v)
def reed(a,m,d,v=.075):
    u=np.arange(int(d*S))/S;ph=2*np.pi*H(m)*np.cumsum(1+.004*np.sin(2*np.pi*5.2*u)*np.minimum(1,u*4))/S
    add(mu,a,(np.sin(ph)+.06*np.sin(2*ph)+.34*np.sin(3*ph)+.12*np.sin(5*ph))*np.minimum(1,u/.03)*np.minimum(1,(d-u)/.07),v)
def pad(a,b,c,v=.03):
    d=b-a+.4;u=np.arange(int(d*S))/S;w=np.minimum(1,u/.3)*np.minimum(1,(d-u)/.45)
    for m in c:add(mu,a,(np.sin(2*np.pi*H(m)*u)+.4*np.sin(2*np.pi*H(m)*1.004*u))*w,v)
Dd,Bm,G,Aa,Em,Fm,Bb=(38,62,66,69),(35,59,62,66),(43,59,62,67),(33,61,64,69),(40,59,64,67),(42,61,66,69),(34,58,62,65)
def trot(a,b,ch,bt,v=1,mel=None,up=0):
    k=int(round((b-a)/bt));bt=(b-a)/k
    for i in range(k):
        c=ch[min(len(ch)-1,i*len(ch)//k)];q=a+i*bt;bass(q,c[0]+up+(7 if i%2 else 0),.3*v);chop(q+bt/2,[m+up for m in c[1:]],.05*v)
        if mel and mel[i%len(mel)] is not None:reed(q,mel[i%len(mel)]+up,bt*.85,.07*v)
trot(S1,S3,[Dd,G,Bm,Aa],.37,1,(74,78,81,78,79,76,78,74,76,73))
trot(S3,S4,[Dd,G],.37,1,(74,78,81,83,81,78,79,76))
trot(S4,S5,[Dd,G],.37,1.05,(74,78,81,83,81,78,79,76),2)          # the same village: the same tune, one step higher
trot(S5,S6,[Bm,Em],.34,.9,(71,None,74,None,78,None,76,None))
trot(S6,FALL-.02,[Fm],.32,.9)
pad(S7+.2,STEP,(54,57,62),.022)
for i,m in enumerate((62,66,69)):add(mu,S7+.35+i*.75,tn(H(m),1.6,2.2,(1,.1)),.07)
pad(BARK,S9,(57,61,64),.02)
pad(S9,S10,(43,59,62,67,74),.032);pad(S10,STOP,(45,61,64,69,73),.036)
for i,m in enumerate((79,81,83,86,85,83,81,88)):reed(S9+.1+i*(STOP-S9-.1)/8,m-12,(STOP-S9)/8*.95,.06)
trot(STOP+.02,D-.35,[Dd,G,Aa,Dd],.34,1.15,(86,83,81,78,79,81,86,86));pad(STOP,D-.2,(50,62,66,69,74),.032)
vo=np.zeros(n)
for i,l in enumerate(T['lines']):
    a,_=sf.read(f'v{i}.wav');add(vo,l['start'],a/np.abs(a).max(),.8)
en=lp(np.abs(vo),6);duck=1-.5*np.clip(en/.12,0,1)
cut=env([(0,1),(GONE+.15,1),(GONE+.4,.05),(S7-.05,.06),(S7+.3,1),(D,1)])   # the silence once the train is gone
m=vo+(fx*.8*cut+mu*1.1*cut)*duck;m*=env([(0,1),(D-.45,1),(D,0)])
sf.write('mix.wav',np.stack([m,m],1)/np.abs(m).max()*.95,S)
