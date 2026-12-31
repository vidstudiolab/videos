# Run from this folder after tts.py (needs timing.json and v*.wav). Writes mix.wav.
import numpy as np,json,soundfile as sf
from numpy.random import default_rng
R=default_rng(23);S=48000;T=json.load(open('timing.json'));D=T['total'];n=int(S*D);t=np.arange(n)/S
def lp(x,f):
    X=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/S);return np.fft.irfft(X/(1+(q/f)**4),len(x))
def bp(x,a,b):return lp(x,b)-lp(x,a)
env=lambda ks:np.interp(t,[k[0] for k in ks],[k[1] for k in ks])
nrm=lambda x:x/np.abs(x).max()
s=[l['start'] for l in T['lines']];e=[l['end'] for l in T['lines']];at=lambda i,k:s[i]+(e[i]-s[i])*k
# same key moments as scene.js
GO=at(1,.56);SL=e[5]-.35;REL=SL+.24;LAND=SL+1.02;POP=s[6]-.62;S3=s[3]-.25;ALM=at(3,.62);S4=s[4]-.2;BED=at(4,.47);S5=s[5]-.25;S7=s[7]-.3;DIAL=at(7,.55);BG=s[8]-.2;DOWN=s[9]-1.0;MEET=e[9]+.35
fx=nrm(bp(R.standard_normal(n),180,800))*env([(0,.03),(S3,.03),(S4,.1),(SL,.16),(LAND,.1),(POP,.05),(s[7],.05),(DIAL,.12),(BG-.05,.18),(BG+.1,.02),(D,.02)])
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
    u=np.arange(int(.3*S))/S;return np.sin(2*np.pi*(f*u-60*u*u))*np.exp(-u*18)
def ting(f,dec=14):                                      # small metal piece
    u=np.arange(int(.6*S))/S;return sum(a*np.sin(2*np.pi*f*r*u) for r,a in((1,1),(2.76,.6),(5.4,.3)))*np.exp(-u*dec)*np.minimum(1,u*900)
def bell(f=196):
    u=np.arange(int(4.5*S))/S;return sum(a*np.sin(2*np.pi*f*r*u)*np.exp(-u*k) for r,a,k in((.5,.7,.6),(1,1,.9),(1.19,.55,1.2),(1.5,.4,1.5),(2,.6,1.8),(2.74,.3,2.8),(4.1,.2,4)))*np.minimum(1,u*600)
def tick(p=1):return noise(.05,1800*p,7000,90,2000)+.6*tn(900*p,.05,70,(1,.5))
def creak(d=.5,f=230):
    u=np.arange(int(d*S))/S;return np.sign(np.sin(2*np.pi*(f*u+50*u*u)+3*np.sin(2*np.pi*9*u)))*np.sin(np.pi*u/d)*.5
# opening: the clock bursts, the hand falls with Pip
add(fx,0,noise(.8,250,6000,7,900),.7);add(fx,0,thud(120),.6);add(fx,.02,ting(700,5),.3)
for q in np.sort(R.uniform(.03,1.5,16)):add(fx,q,ting(R.uniform(650,2100)),.1)
u=np.arange(int(.9*S))/S;add(fx,.02,np.sin(2*np.pi*(170*u+160*u*u+9*np.sin(2*np.pi*13*u)/13))*np.exp(-u*4),.3)
add(fx,.05,sweep(850,260,.4),.18);add(fx,.38,noise(.3,300,1500,8,15),.25);add(fx,.85,creak(.4,200),.05);add(fx,1.3,creak(.35,230),.035)
add(fx,GO-.3,ting(900),.12);add(fx,GO,creak(.6,150),.07)
# pushing: one tick per minute, never faster than 14 a second
def ticks(a,b,r0,r1,v):
    q=a;i=0
    while q<b:add(fx,q,tick(1 if i%2 else .75),v);i+=1;q+=1/(r0+(r1-r0)*(q-a)/(b-a))
ticks(GO+.2,at(2,.28),1.6,2.4,.3);ticks(at(2,.28),e[2],7,14,.22);ticks(S3,S4,5,5,.05);ticks(S4,BED,14,14,.2);ticks(BED,S5,4,4,.05);ticks(S5,SL-.05,8,3.2,.3)
for q in(S5+.2,S5+.75,S5+1.2):add(fx,q,creak(.45,120),.07)
# party murmur, the lonely lantern, people going home
for k in range(9):
    for d in(0,.07):add(fx,S3+.05+k*.17+d,sweep(520+90*(k%3)+d*900,420+80*(k%2),.075),.07)
for i,m in enumerate((79,86)):add(fx,ALM+i*.16,tn(440*2**((m-69)/12),1.4,3,(1,.2)),.16)
for q in np.arange(BED,S5,.13):add(fx,q,noise(.09,900,4500,40,300),.13)
for q in(BED+.6,BED+.95,BED+1.2):add(fx,q,thud(170),.25)
# slip, fall, snow
add(fx,SL,sweep(1500,500,.28),.3);add(fx,SL,noise(.3,1500,7000,9,400),.4);add(fx,SL+.05,noise(.5,250,1400,5,8),.4);add(fx,REL,sweep(1000,220,.78),.16);add(fx,SL+.36,ting(420,6),.25)
add(fx,LAND,thud(95),.9);add(fx,LAND,noise(.6,250,4000,7,500),.6)
for q in(LAND+.35,LAND+.5):add(fx,q,noise(.07,800,4000,40,300),.12)
add(fx,POP,sweep(260,620,.13),.3);add(fx,POP,noise(.2,1200,7000,15,300),.3)
# ladder, last push
for q in np.arange(S7+.05,DIAL,.16):add(fx,q,tn(R.uniform(300,380),.12,40,(1,.5,.3)),.25)
ticks(DIAL,BG-.12,9,4,.28)
for q in np.arange(DIAL+.1,BG-.3,.5):add(fx,q,creak(.45,110+30*(q-DIAL)),.07)
# midnight
for i in range(5):add(fx,BG+i*1.15,bell(),.42 if i==0 else .22 if BG+i*1.15<s[9]-.3 else .1)
def boom(a,v):
    if a>D-.4:return
    add(fx,a-.3,sweep(700,1900,.3),.05*v);add(fx,a,thud(80),.6*v);add(fx,a,noise(.9,120,2500,6,900),.32*v);w=np.zeros(int(1.1*S))
    for q in R.uniform(.25,1,30):
        i=int(q*S);x=noise(.03,3000,12000,120,3000);w[i:i+len(x)]+=x[:len(w)-i]*R.uniform(.3,1)
    add(fx,a,w,.13*v)
for i in range(14):boom(BG+.12+i*.215,.85 if i%2==0 else .4)
for i in range(1,11,2):boom(s[9]-.7+i*.4,.28)
add(fx,DOWN,sweep(300,700,.3),.12);add(fx,DOWN+.7,thud(130),.4)
for q in np.arange(s[9]-.7,s[9]+.35,.24):add(fx,q,noise(.09,900,4500,40,300),.16)
for q in np.arange(s[9]+.45,MEET,.13):add(fx,q,noise(.07,900,4500,45,300),.16)
add(fx,MEET-.05,sweep(320,640,.2),.18);add(fx,MEET,thud(140),.3)
for i in range(4):add(fx,MEET+.05+i*.28,tn(880*2**([0,4,7,12][i]/12),.7,7,(1,.2)),.12)
# music: a slow music box waltz in D, out during the fall
mu=np.zeros(n);H=lambda m:440*2**((m-69)/12)
for a,b,c in[(0,s[1],(50,57,62,66)),(s[1],GO,(47,54,62)),(GO,s[2],(43,55,62,71)),(s[2],S3,(45,57,64,73)),(S3,ALM,(50,62,66,69)),(ALM,S4,(47,59,62,66)),(S4,BED,(43,55,59,62)),(BED,S5,(40,52,59,67)),(S5,SL,(45,52,61,64)),(s[6]-.1,s[7]-.4,(47,59,66)),(S7,DIAL,(43,55,62)),(DIAL,BG,(45,57,64,67)),(BG,BG+1.3,(50,62,69,74,78)),(BG+1.3,DOWN,(43,59,67,71,74)),(DOWN,s[9]-.1,(45,61,64,69)),(s[9]-.1,MEET,(47,59,66,74)),(MEET,D,(50,62,66,69,74))]:
    d=b-a+.5;u=np.arange(int(d*S))/S;v=np.minimum(1,u/.25)*np.minimum(1,(d-u)/.5)
    for m in c:add(mu,a,(np.sin(2*np.pi*H(m)*u)+.35*np.sin(2*np.pi*H(m)*1.004*u)+.2*np.sin(4*np.pi*H(m)*u))*v,.04)
for a,b,st,sc in[(GO,S3,.24,(74,78,81,79,78,74)),(S3,ALM,.2,(81,83,81,78,74,78)),(ALM,S4,.4,(78,74,71)),(S4,BED,.17,(74,79,83,86,83,79)),(BED,S5,.36,(76,74,71)),(S5,SL,.18,(73,76,79,81,79,76)),(s[6],s[7]-.5,.6,(66,71)),(S7,DIAL,.24,(74,79,83)),(DIAL,BG,.14,(73,76,79,81,85,88)),(BG,DOWN,.16,(86,90,93,98,93,90)),(DOWN,D-1.3,.24,(86,81,78,81,83,78))]:
    for i,q in enumerate(np.arange(a,b,st)):add(mu,q,tn(H(sc[i%len(sc)]),1,5.5,(1,.12,.25)),.07)
for m in(74,78,81,86):add(mu,D-1.25,tn(H(m),1.2,2.4),.07)
vo=np.zeros(n)
for i,l in enumerate(T['lines']):
    a,_=sf.read(f'v{i}.wav');add(vo,l['start'],a/np.abs(a).max(),.8)
en=lp(np.abs(vo),6);duck=1-.5*np.clip(en/.12,0,1)
cut=env([(0,1),(LAND+.75,1),(LAND+.85,.12),(s[6]-.05,.25),(s[6],1),(D,1)])     # the silence after the fall
cut=np.where((t>POP-.02)&(t<POP+.25),np.maximum(cut,.6),cut)
m=vo+(fx*.8*cut+mu*1.25)*duck;m*=env([(0,1),(D-.7,1),(D,0)])
sf.write('mix.wav',np.stack([m,m],1)/np.abs(m).max()*.95,S)
