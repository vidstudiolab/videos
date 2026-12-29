# Run from this folder after tts.py (needs timing.json and v*.wav). Writes mix.wav.
import numpy as np,json,soundfile as sf
from numpy.random import default_rng
R=default_rng(3);S=48000;D=json.load(open('timing.json'))['total'];n=int(S*D);t=np.arange(n)/S
T=json.load(open('timing.json'))
def lp(x,f):
    X=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/S);return np.fft.irfft(X/(1+(q/f)**4),len(x))
def bp(x,a,b):return lp(x,b)-lp(x,a)
env=lambda ks:np.interp(t,[k[0] for k in ks],[k[1] for k in ks])
no=R.standard_normal(n);nrm=lambda x:x/np.abs(x).max()

s=[l['start'] for l in T['lines']];e=[l['end'] for l in T['lines']];BR=e[5]-.35;B=e[7]+.2;OUT=B+1.4
fx=nrm(bp(no,200,700))*env([(0,.09),(s[1],.08),(s[2],.02),(B-.05,.015),(B+.1,.3),(OUT,.5),(OUT+.6,.16),(s[9],.1),(D,.05)])
def add(b,at,x,v=1):
    i=int(at*S);m=min(len(x),n-i)
    if m>0:b[i:i+m]+=x[:m]*v
def tn(f,d,dec,h=(1,.3,.1)):
    u=np.arange(int(d*S))/S;return sum(a*np.sin(2*np.pi*f*(k+1)*u) for k,a in enumerate(h))*np.exp(-u*dec)*np.minimum(1,u*200)
def thud(f=120):
    u=np.arange(int(.25*S))/S;return np.sin(2*np.pi*(f*u-60*u*u))*np.exp(-u*22)+.35*lp(R.standard_normal(len(u)),2500)*np.exp(-u*60)

def noise(d,a,b,dec,att=60):
    u=np.arange(int(d*S))/S;return nrm(bp(R.standard_normal(len(u)),a,b))*np.exp(-u*dec)*np.minimum(1,u*att)
u=np.arange(int(.62*S))/S;add(fx,.12,np.sin(2*np.pi*(1300*u-750*u*u))*np.sin(np.pi*u/.62)*.5,.22)
add(fx,.75,noise(.9,2500,8000,4),.3);add(fx,.75,tn(900,.3,18),.3)
def digs(a,b,st):
    for q in np.arange(a,b,st):add(fx,q,noise(.16,500,3500,26,300),.24);add(fx,q,thud(150),.2)
digs(s[1]+.3,s[2],.3);digs(s[2],s[4]-.1,.22);digs(s[5]-.25,BR,.2);digs(s[7],B,.105)
add(fx,BR,noise(.25,900,7000,30,900),.9);add(fx,BR,tn(520,.5,12,(1,.7,.6)),.35)
for q in[e[6]-.75,e[6]-.05,e[6]+.6]:
    u=np.arange(int(.09*S))/S;add(fx,q,np.sin(2*np.pi*(700*u+5200*u*u))*np.exp(-u*18),.5);add(fx,q+.09,tn(1500,1.2,5,(1,.2)),.16);add(fx,q+.33,tn(1500,1,6,(1,.2)),.06)
add(fx,B-.5,nrm(lp(R.standard_normal(int(2*S)),110))*np.minimum(1,np.arange(int(2*S))/S*2),.4)
add(fx,OUT-.05,noise(1.6,400,6000,2.4),.55)
for m in range(1,100,3):add(fx,s[9]+.5+m*.0155,tn(500+m*9,.12,40,(1,.2)),.1)
mu=np.zeros(n);H=lambda m:440*2**((m-69)/12)
for a,b,c in[(0,s[1],(50,57,65)),(s[1],s[2],(46,53,62)),(s[2],s[3],(48,55,64)),(s[3],s[4],(45,52,60)),(s[4],s[5],(50,57,65)),(s[5],BR,(45,52,57)),(B,OUT,(46,53,62,70)),(OUT,s[8],(53,60,69,77)),(s[8],s[9],(48,55,64,76)),(s[9],s[9]+1.3,(46,58,65,74)),(s[9]+1.3,D,(53,60,69,77))]:
    d=b-a+.5;u=np.arange(int(d*S))/S;v=np.minimum(1,u/.3)*np.minimum(1,(d-u)/.5)
    for m in c:add(mu,a,(np.sin(2*np.pi*H(m)*u)+.35*np.sin(2*np.pi*H(m)*1.004*u)+.2*np.sin(4*np.pi*H(m)*u))*v,.045)
for a,b,st,sc in[(s[1],s[4]-.1,.22,(62,65,69,74,69,65)),(s[5]-.2,BR,.18,(57,60,64,69,64,60)),(B+.1,OUT,.1,(65,69,72,77,81,84,89,84)),(OUT,D-1.2,.22,(65,72,77,81,84,81,77,72))]:
    for i,q in enumerate(np.arange(a,b,st)):add(mu,q,tn(H(sc[i%len(sc)]),.8,6.5),.075)
for m in(77,81,84,89):add(mu,OUT,tn(H(m),3,1.6),.09);add(mu,s[9]+2.05,tn(H(m),2.4,1.5),.08)
vo=np.zeros(n)
for i,l in enumerate(T['lines']):
    a,_=sf.read(f'v{i}.wav');add(vo,l['start'],a/np.abs(a).max(),.8)
en=lp(np.abs(vo),6);duck=1-.45*np.clip(en/.12,0,1)
m=vo+(fx*.8+mu*1.25)*duck;m*=env([(0,1),(D-.8,1),(D,0)])
sf.write('mix.wav',np.stack([m,m],1)/np.abs(m).max()*.95,S)
