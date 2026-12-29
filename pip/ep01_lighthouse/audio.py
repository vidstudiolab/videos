# Run from this folder after tts.py (needs timing.json and v*.wav). Writes mix.wav.
import numpy as np,json,soundfile as sf
from numpy.random import default_rng
R=default_rng(3);S=48000;D=26.3;n=int(S*D);t=np.arange(n)/S
T=json.load(open('timing.json'))
def lp(x,f):
    X=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/S);return np.fft.irfft(X/(1+(q/f)**4),len(x))
def bp(x,a,b):return lp(x,b)-lp(x,a)
env=lambda ks:np.interp(t,[k[0] for k in ks],[k[1] for k in ks])
no=R.standard_normal(n);nrm=lambda x:x/np.abs(x).max()
fx=nrm(bp(no,150,900))*(.6+.4*np.sin(t*1.7))*env([(0,.3),(1.9,.3),(2.5,.05),(11,.05),(11.7,.32),(13.1,.28),(13.9,.04),(26.3,.05)])
def add(b,at,x,v=1):
    i=int(at*S);m=min(len(x),n-i)
    if m>0:b[i:i+m]+=x[:m]*v
def tn(f,d,dec,h=(1,.3,.1)):
    u=np.arange(int(d*S))/S;return sum(a*np.sin(2*np.pi*f*(k+1)*u) for k,a in enumerate(h))*np.exp(-u*dec)*np.minimum(1,u*200)
def thud(f=120):
    u=np.arange(int(.25*S))/S;return np.sin(2*np.pi*(f*u-60*u*u))*np.exp(-u*22)+.35*lp(R.standard_normal(len(u)),2500)*np.exp(-u*60)
def thunder():
    u=np.arange(int(1.8*S))/S;return nrm(lp(R.standard_normal(len(u)),180))*np.exp(-u*2.4)*np.minimum(1,u*40)
add(fx,.08,thunder(),.45);add(fx,11.75,thunder(),.6);add(fx,12.5,thunder(),.5)
u=np.arange(int(1.1*S))/S;add(fx,.85,nrm(bp(R.standard_normal(len(u)),300,3000))*np.sin(np.pi*u/1.1)**2,.4)
for q in(3.65,5.15,7.55,14.95):add(fx,q,thud(),.55)
for k in range(3,36,2):add(fx,8.5+(k-3)/33*2.4,thud(130+k*3),.24)
for k in range(3,56,3):add(fx,15.75+(k-3)/53*1.55,thud(130+k*3),.22)
for q in np.arange(5.8,7.6,.24):
    u=np.arange(int(.13*S))/S;f=1050-2200*u+R.uniform(-90,90);add(fx,q,np.sign(np.sin(2*np.pi*f*u))*np.sin(np.pi*u/.13)*.4,.09)
u=np.arange(int(1.2*S))/S;add(fx,18.3,nrm(bp(R.standard_normal(len(u)),200,2200))*np.exp(-u*3.5)*np.minimum(1,u*12),.45)
mu=np.zeros(n);H=lambda m:440*2**((m-69)/12)
for a,b,c in[(0,2.2,(45,52,57)),(2.2,5.4,(53,60,65)),(5.4,8.3,(50,57,65)),(8.3,11.4,(48,55,64)),(11.4,13.7,(45,51,57)),(15.7,17.2,(53,60,69)),(17.2,18.35,(55,62,71)),(18.35,21.4,(48,55,64,72)),(21.4,23.6,(53,60,69)),(23.6,26.3,(48,55,64,76))]:
    d=b-a+.5;u=np.arange(int(d*S))/S;e=np.minimum(1,u/.35)*np.minimum(1,(d-u)/.5)
    for m in c:add(mu,a,(np.sin(2*np.pi*H(m)*u)+.35*np.sin(2*np.pi*H(m)*1.004*u)+.2*np.sin(4*np.pi*H(m)*u))*e,.045)
for a,b,st,sc in[(2.3,8.2,.36,(65,69,72,77,72,69)),(8.4,11.3,.18,(64,67,72,76,79,76,72,67)),(15.75,18.3,.16,(65,69,72,77,81,84,81,77)),(18.4,25,.3,(72,76,79,84,79,76))]:
    for i,q in enumerate(np.arange(a,b,st)):add(mu,q,tn(H(sc[i%len(sc)]),.9,6),.075)
for m in(72,76,79,84):add(mu,18.35,tn(H(m),3,1.6),.1);add(mu,24.3,tn(H(m),2,1.6),.06)
vo=np.zeros(n)
for i,l in enumerate(T['lines']):
    a,_=sf.read(f'v{i}.wav');add(vo,l['start'],a/np.abs(a).max(),.8)
e=lp(np.abs(vo),6);duck=1-.45*np.clip(e/.12,0,1)
m=vo+(fx*.8+mu*1.25)*duck;m*=env([(0,1),(25.4,1),(26.3,0)])
sf.write('mix.wav',np.stack([m,m],1)/np.abs(m).max()*.95,S)
