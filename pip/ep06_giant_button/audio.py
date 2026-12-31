# Run from this folder after tts.py (needs timing.json and v*.wav). Writes mix.wav.
import numpy as np,json,soundfile as sf
from numpy.random import default_rng
R=default_rng(61);S=48000;T=json.load(open('timing.json'));D=T['total'];n=int(S*D);t=np.arange(n)/S
def lp(x,f):
    X=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/S);return np.fft.irfft(X/(1+(q/f)**4),len(x))
def bp(x,a,b):return lp(x,b)-lp(x,a)
env=lambda ks:np.interp(t,[k[0] for k in ks],[k[1] for k in ks])
nrm=lambda x:x/np.abs(x).max()
s=[l['start'] for l in T['lines']];e=[l['end'] for l in T['lines']];at=lambda i,k:s[i]+(e[i]-s[i])*k
# same key moments as scene.js
H0=.24;LAND=1.22;S1=s[1]-.3;S2=s[2]-.2;S3=s[3]-.2;S4=s[4]-.15;GOB=at(4,.42);S5=s[5]-.3;HIT=at(5,.62);S6=s[6]-.3;CL=at(6,.27);NOSE=at(6,.6);S7=s[7]-.2;S8=s[8]-.2;DIVE=s[9]-.05;SEEN=DIVE+1.25;LIFT=s[10]-.45;SEW=e[10]+.05
# sea, with slow waves; rain in the storm
fx=nrm(bp(R.standard_normal(n),150,900))*(.6+.4*np.sin(2*np.pi*.35*t))*env([(0,.06),(S5,.09),(HIT,.12),(S6,.06),(NOSE,.03),(DIVE,.02),(SEEN,.08),(LIFT,.06),(D,.05)])
fx+=nrm(bp(R.standard_normal(n),2500,8000))*env([(0,0),(S5-.3,0),(HIT,.035),(HIT+.9,.015),(S6,.025),(DIVE,.02),(LIFT,.01),(LIFT+.4,0),(D,0)])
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
def drip(p=1):return sweep(500*p,1300*p,.07)
def big(a,v):                                             # a tear as large as a house
    add(fx,a,thud(85),.9*v);add(fx,a,noise(1.3,200,5000,3.2,900),.75*v)
    for q in np.sort(R.uniform(.25,1.2,14)):add(fx,a+q,drip(R.uniform(.6,1.8)),.1*v)
def voice(a,ns,d,v,f=95):                                 # the giant: a soft low hum
    for i,m in enumerate(ns):
        u=np.arange(int(d*S))/S;fr=f*2**(m/12)*(1+.015*np.sin(2*np.pi*6*u));ph=2*np.pi*np.cumsum(fr)/S
        x=sum(np.sin(ph*k)/k**1.1*(1 if k in(1,2,5,6) else .35) for k in range(1,10));add(fx,a+i*d*.8,x*np.sin(np.pi*u/d)**.8,v)
# opening
add(fx,0,sweep(1500,500,.26),.25);big(H0,1);add(fx,H0+.05,sweep(300,900,.35),.2);add(fx,H0+.45,sweep(900,300,.5),.13)
add(fx,LAND,noise(.5,400,5000,7,600),.45);add(fx,LAND+.02,thud(150),.35)
voice(1.35,(5,3,0),.42,.09)
# small tears landing on the sea, same rhythm as the picture
for i in range(4):
    for k in range(40):
        a=(k-i*.27+.8485)/.62
        if 1.3<a<LIFT and not HIT<a<S6-.4:add(fx,a,drip(R.uniform(.5,.8)),.09);add(fx,a,noise(.15,600,4000,20,400),.07)
add(fx,S1+.1,noise(.25,900,5000,12,40),.25)
# sewing
def stitch(a,v=.2):add(fx,a,noise(.07,2500,9000,45,900),v);add(fx,a+.03,tn(1250,.06,60,(1,.4)),v*.5)
for q in np.arange(S2+.15,S3,.29):stitch(q)
for k in(.02,.48,.8):add(fx,at(2,k),tn(880,.3,14,(1,.2)),.13)
for q in np.arange(S3,S5,.085):stitch(q,.09)
for q in np.arange(S5,at(5,.3),.06):stitch(q,.1)
add(fx,at(5,.3),tn(1318,.6,7,(1,.2)),.13)
# neighbours laugh, oars
for k in range(12):
    for d in(0,.06):add(fx,S4+.25+k*.15+d,sweep(560+80*(k%3)+d*900,440+70*(k%2),.075),.09)
for q in np.arange(GOB+.2,HIT-.3,.42):add(fx,q,noise(.3,300,1800,9,12),.2)
# the big one
add(fx,HIT-.55,sweep(1700,350,.55),.3);big(HIT,1.25);add(fx,HIT+.05,noise(.6,150,900,4,20),.5)
for q in np.arange(HIT+.1,HIT+.75,.05):add(fx,q,tn(R.uniform(500,900),.06,50,(1,.4)),.06)
for q in(HIT+1.35,HIT+1.85,HIT+2.3):add(fx,q,drip(1.3),.16)
# climbing, asking
for q in np.arange(CL+.05,NOSE,.15):add(fx,q,tn(R.uniform(260,330),.1,40,(1,.5,.3)),.25)
add(fx,NOSE+.15,sweep(420,840,.16),.25);voice(e[6]+.02,(3,0),.35,.07)
add(fx,S7+.05,noise(.6,200,1200,5,8),.15)
for j in range(4):add(fx,at(8,.42)+j*(e[8]-at(8,.42))/3.2,tn([523,659,784,1047][j],.5,8,(1,.25)),.18)
# looking down
add(fx,DIVE,noise(1.2,200,1400,1.2,4),.3);add(fx,DIVE,sweep(1100,240,1.15),.1)
for m in(523,784,1047,1568):add(fx,SEEN,tn(m,2,2.4,(1,.3)),.11)
# lifting the island, sewing it back
add(fx,LIFT-.1,noise(1.8,120,2500,1.5,5),.55);add(fx,LIFT,sweep(110,330,1.5),.16)
for q in np.sort(R.uniform(LIFT+.3,SEW+.5,26)):add(fx,q,drip(R.uniform(.6,1.8)),.07)
add(fx,SEW-.42,sweep(500,1500,.2),.13);add(fx,SEW-.2,sweep(600,1800,.2),.13);add(fx,SEW-.02,thud(140),.9);add(fx,SEW,noise(.08,1500,8000,40,2000),.35)
voice(SEW+.25,(5,9,5,12,9),.26,.1,120)
for i in range(9):add(fx,SEW+.05+i*.09,tn(1047*2**([0,2,4,7,9,12,14,16,19][i]/12),.5,8,(1,.2)),.07)
for k in range(10):add(fx,SEW+.5+k*.17,sweep(620+90*(k%3),760+80*(k%2),.09),.06)
add(fx,D-.9,sweep(900,1500,.12),.12);add(fx,D-.75,sweep(1500,600,.7),.08)
# music: a small plucked lullaby in F, in six, cut by the big tear
mu=np.zeros(n);H=lambda m:440*2**((m-69)/12);cache={}
def pluck(m,d=1.6):
    if m not in cache:
        N=int(S/H(m));b=lp(R.uniform(-1,1,N),5000);o=np.zeros(int(d*S));o[:N]=b
        for i in range(N,len(o),N):
            c=o[i-N:i];c=.5*(c+np.roll(c,1))*.995;o[i:i+N]=c[:len(o)-i]
        cache[m]=nrm(o)
    return cache[m]
F,Bb,Cc,Dm,Gm,A7=(41,53,60,65,69),(46,53,58,62,70),(48,55,60,64,72),(50,57,62,65,74),(43,55,58,62,70),(45,57,61,64,73)
def play(a,b,ch,st,v=1,up=0):
    i=0
    for q in np.arange(a,b-.02,st):
        c=ch[int((q-a)/(b-a)*len(ch))%len(ch)];o=[0,2,3,4,3,2][i%6];add(mu,q,pluck(c[o]+(12 if o else 0)+up),(.16 if o==0 else .1)*v);i+=1
def pad(a,b,c,v=.035):
    d=b-a+.5;u=np.arange(int(d*S))/S;w=np.minimum(1,u/.3)*np.minimum(1,(d-u)/.5)
    for m in c[1:]:add(mu,a,(np.sin(2*np.pi*H(m)*u)+.4*np.sin(2*np.pi*H(m)*1.005*u))*w,v)
play(LAND,S1,[Dm],.24,.7);play(S1,S2,[F,Bb],.2);play(S2,S3,[F,Cc],.19);play(S3,S4,[Dm,Bb],.16);play(S4,S5,[Gm,Cc],.135);play(S5,HIT-.5,[A7],.11,1.1)
pad(S1,S3,F);pad(S3,S4,Dm);pad(S4,S5,Gm);pad(S5,HIT-.45,A7,.045)
play(CL,S7,[Dm,Bb],.24,.7);pad(S6+.3,S7,Dm,.03);play(S7,S8,[Gm],.24,.7);play(S8,DIVE,[Cc],.2,.8);pad(S7,DIVE,Gm,.025);pad(SEEN,LIFT,Bb,.04)
play(LIFT,SEW,[Bb,Cc],.12,1.1);pad(LIFT,SEW,Cc,.045);play(SEW,D-.5,[F,Bb,F],.14,1.25,0);pad(SEW,D,F,.06)
for i,m in enumerate((77,81,84,89,86,84,81,84,77)):add(mu,SEW+.14+i*.28,tn(H(m),.9,4,(1,.15,.2)),.1)
vo=np.zeros(n)
for i,l in enumerate(T['lines']):
    a,_=sf.read(f'v{i}.wav');add(vo,l['start'],a/np.abs(a).max(),.8)
en=lp(np.abs(vo),6);duck=1-.5*np.clip(en/.12,0,1)
cut=env([(0,1),(HIT+.95,1),(HIT+1.1,.05),(S6-.05,.06),(S6+.3,1),(D,1)])     # the silence after the big tear
m=vo+(fx*.8*cut+mu*1.25)*duck;m*=env([(0,1),(D-.5,1),(D,0)])
sf.write('mix.wav',np.stack([m,m],1)/np.abs(m).max()*.95,S)
