# Run from this folder after tts.py (needs timing.json and v*.wav). Writes mix.wav.
import numpy as np,json,soundfile as sf
from numpy.random import default_rng
R=default_rng(11);S=48000;T=json.load(open('timing.json'));D=T['total'];n=int(S*D);t=np.arange(n)/S
def lp(x,f):
    X=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/S);return np.fft.irfft(X/(1+(q/f)**4),len(x))
def bp(x,a,b):return lp(x,b)-lp(x,a)
env=lambda ks:np.interp(t,[k[0] for k in ks],[k[1] for k in ks])
nrm=lambda x:x/np.abs(x).max();mix=lambda a,b,k:a+(b-a)*k
s=[l['start'] for l in T['lines']];e=[l['end'] for l in T['lines']]
# same moments as scene.js
T1=mix(s[1],e[1],.62);WD=mix(s[5],e[5],.5);TL=mix(s[7],e[7],.72);LAND=e[8]-.3;RUN=s[9]+.05;HUG=e[9]+.35;KB=mix(s[10],e[10],.1)
no=R.standard_normal(n)
fx=nrm(bp(no,150,600))*env([(0,.12),(e[0],.06),(s[4],.07),(WD-.2,.12),(WD+.25,.7),(e[5]+.2,.3),(s[6],.05),(TL,.04),(LAND,.02),(LAND+1,.06),(D,.05)])
def add(b,at,x,v=1):
    i=int(at*S);m=min(len(x),n-i)
    if m>0:b[i:i+m]+=x[:m]*v
def tn(f,d,dec,h=(1,.3,.1)):
    u=np.arange(int(d*S))/S;return sum(a*np.sin(2*np.pi*f*(k+1)*u) for k,a in enumerate(h))*np.exp(-u*dec)*np.minimum(1,u*200)
def thud(f=120):
    u=np.arange(int(.25*S))/S;return np.sin(2*np.pi*(f*u-60*u*u))*np.exp(-u*22)+.35*lp(R.standard_normal(len(u)),2500)*np.exp(-u*60)
def noise(d,a,b,dec,att=60):
    u=np.arange(int(d*S))/S;return nrm(bp(R.standard_normal(len(u)),a,b))*np.exp(-u*dec)*np.minimum(1,u*att)
def swish(d=.35,a=900,b=5000):
    u=np.arange(int(d*S))/S;return nrm(bp(R.standard_normal(len(u)),a,b))*np.sin(np.pi*u/d)**2
# bridge: snap, planks one after the other, landing
add(fx,.0,noise(.3,700,7000,22,900),.8);add(fx,.0,thud(190),.6)
for i in range(18):add(fx,.05+i*.045,tn(330+float(R.random())*260,.12,34,(1,.6,.4)),.17);add(fx,.05+i*.045,noise(.06,800,5000,60,600),.16)
add(fx,.72,thud(110),.55)
for i in range(6):add(fx,1.3+i*.17,thud(80),.13*(1-i*.13))
add(fx,e[0]-.6,swish(1.3,200,1400),.26)
# throws
throws=[T1]+[mix(mix(s[2],e[2],.55),e[2]+.25,i/10) for i in range(10)]
for q in throws:add(fx,q,swish(.3),.34);add(fx,q,tn(620+R.random()*200,.12,30,(1,.2)),.07)
for q in np.arange(s[3],e[3]+.1,.075):add(fx,q,swish(.2,1200,6000),.14)
for q in np.arange(s[5]-.1,WD-.2,.05):add(fx,q,swish(.17,1200,6500),.14)
for q in np.arange(mix(s[3],e[3],.6),e[3]+.3,.13):add(fx,q,noise(.09,1500,7000,45,500),.12)
for i in range(6):add(fx,mix(s[4],e[4],.75)+i*.19,thud(100),.12)
# wind steals the stack
for i in range(26):add(fx,WD+i*.045,noise(.12,1500,9000,24,250),.2*(1-i/34))
u=np.arange(int(1.5*S))/S;add(fx,WD-.1,nrm(bp(R.standard_normal(len(u)),300,1800))*np.sin(np.pi*u/1.5)**2,.55)
# folding, last throw, the landing he hears
add(fx,s[6]-.05,noise(.2,1800,8000,18,150),.18)
for q in(.15,.42,.7):add(fx,s[7]+q,noise(.13,2000,9000,24,300),.26)
add(fx,TL,swish(.6,700,4000),.36)
add(fx,LAND,noise(.12,1500,8000,38,900),.55);add(fx,LAND,tn(1174.7,1.8,3.2,(1,.25,.1)),.3);add(fx,LAND+.01,thud(170),.25)
add(fx,LAND+.1,swish(1.4,300,2500),.3)
for q in np.arange(RUN,HUG,.115):add(fx,q,noise(.08,900,6000,45,500),.2);add(fx,q,thud(190),.06)
add(fx,HUG,thud(130),.35);add(fx,HUG,swish(1.7,900,6000),.4);add(fx,s[10]-.45,swish(1.2,250,1600),.24);add(fx,KB,swish(.5,500,3000),.22)
for i,m in enumerate((79,83,86)):add(fx,KB+.3+i*.07,tn(440*2**((m-69)/12),.9,5,(1,.2)),.13)
# music: a slow music box in G, 3 beats; it really stops when the paper is gone
mu=np.zeros(n);H=lambda m:440*2**((m-69)/12)
for a,b,c in[(.0,e[0],(52,59,67)),(e[0],s[2],(48,55,64)),(s[2],s[3],(43,55,62)),(s[3],s[4],(50,57,66)),(s[4],s[5],(52,59,64)),(s[5],WD,(45,52,60)),(s[7],LAND-.35,(48,59,64)),(LAND+.1,s[9],(48,55,64,71)),(s[9],HUG,(50,57,66,74)),(HUG,s[10],(43,55,62,71)),(s[10],s[10]+1.4,(48,55,64,76)),(s[10]+1.4,D,(43,55,62,71,79))]:
    d=b-a+.45;u=np.arange(int(d*S))/S;v=np.minimum(1,u/.3)*np.minimum(1,(d-u)/.45)
    for m in c:add(mu,a,(np.sin(2*np.pi*H(m)*u)+.35*np.sin(2*np.pi*H(m)*1.004*u)+.18*np.sin(4*np.pi*H(m)*u))*v,.045)
for a,b,st,sc in[(s[1],s[3],.26,(67,71,74,79,74,71)),(s[3],s[4]-.2,.2,(66,69,74,78,74,69)),(s[5]-.1,WD,.15,(64,69,72,76,72,69)),(s[7]+.1,LAND-.6,.42,(76,71,67)),(LAND+.45,HUG,.17,(67,71,74,79,83,79,74,71)),(HUG,D-1.3,.24,(79,83,86,83,79,74))]:
    for i,q in enumerate(np.arange(a,b,st)):add(mu,q,tn(H(sc[i%len(sc)]),1,5.5,(1,.15,.22)),.075)
for m in(74,79,83,86):add(mu,HUG,tn(H(m),3,1.5),.09);add(mu,D-1.5,tn(H(m-0),1.6,1.8),.05)
vo=np.zeros(n)
for i,l in enumerate(T['lines']):
    a,_=sf.read(f'v{i}.wav');add(vo,l['start'],a/np.abs(a).max(),.8)
en=lp(np.abs(vo),6);duck=1-.45*np.clip(en/.12,0,1)
m=vo+(fx*.8+mu*1.25)*duck;m*=env([(0,1),(D-.8,1),(D,0)])
sf.write('mix.wav',np.stack([m,m],1)/np.abs(m).max()*.95,S)
