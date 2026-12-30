# Run from this folder after tts.py (needs timing.json and v*.wav). Writes mix.wav.
import numpy as np,json,soundfile as sf
from numpy.random import default_rng
R=default_rng(11);S=48000;T=json.load(open('timing.json'));D=T['total'];n=int(S*D);t=np.arange(n)/S
def lp(x,f):
    X=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/S);return np.fft.irfft(X/(1+(q/f)**4),len(x))
def bp(x,a,b):return lp(x,b)-lp(x,a)
env=lambda ks:np.interp(t,[k[0] for k in ks],[k[1] for k in ks])
nrm=lambda x:x/np.abs(x).max()
s=[l['start'] for l in T['lines']];e=[l['end'] for l in T['lines']];at=lambda i,k:s[i]+(e[i]-s[i])*k
# same key moments as scene.js
OUTS=at(1,.37);S3=s[3]-.3;SHUT=at(3,.6);S4=s[4]-.25;SN=e[5]-.32;CL=SN+.38;LAND=CL+1.3;PICK=at(6,.62);S7=s[7]-.3;K8=at(8,.36);HANG=e[8]-.35;WIDE=HANG+.55;S9=s[9]-.35;S10=s[10]-.3;JUMP=at(10,.56);CR=e[10]+.42
no=R.standard_normal(n);no2=R.standard_normal(n)
rain=nrm(bp(no,1800,9000))*env([(0,0),(1.1,0),(1.4,.17),(OUTS,.2),(OUTS+.05,.05),(SN,.05),(CL,0),(CR+.3,0),(CR+.6,.13),(D,.05)])
wind=nrm(bp(no2,180,650))*env([(0,.05),(S4,.05),(SN-.2,.16),(CL,.1),(LAND,.03),(S7,.1),(e[7],.16),(K8,.3),(K8+.3,.08),(S9-.1,.05),(S9,.02),(JUMP-.05,.05),(CR-.05,.5),(CR,.03),(D,.02)])
fx=rain+wind
def add(b,a,x,v=1):
    i=int(a*S);m=min(len(x),n-i)
    if m>0:b[i:i+m]+=x[:m]*v
def tn(f,d,dec,h=(1,.3,.1)):
    u=np.arange(int(d*S))/S;return sum(a*np.sin(2*np.pi*f*(k+1)*u) for k,a in enumerate(h))*np.exp(-u*dec)*np.minimum(1,u*200)
def noise(d,a,b,dec,att=60):
    u=np.arange(int(d*S))/S;return nrm(bp(R.standard_normal(len(u)),a,b))*np.exp(-u*dec)*np.minimum(1,u*att)
def sweep(f0,f1,d,v=1):
    u=np.arange(int(d*S))/S;return np.sin(2*np.pi*(f0*u+(f1-f0)*u*u/2/d))*np.sin(np.pi*np.minimum(1,u/d))**.5*v
def thud(f=120):
    u=np.arange(int(.3*S))/S;return np.sin(2*np.pi*(f*u-60*u*u))*np.exp(-u*18)
def clack(p=1):return tn(R.uniform(380,760)*p,.12,45,(1,.6,.5))+noise(.12,1500,6000,80,900)*.5
def boing(d=.45):
    u=np.arange(int(d*S))/S;return np.sin(2*np.pi*(190*u+130*u*u+6*np.sin(2*np.pi*11*u)/11))*np.exp(-u*7)
def crash(a):
    add(fx,a,noise(.7,250,5000,7,900),.75);add(fx,a,thud(130),.6)
    for i in range(12):add(fx,a+.05+R.uniform(0,.8),clack(),.13)
crash(.05);add(fx,.3,boing(),.35);add(fx,.32,noise(.35,200,1200,9),.3);add(fx,.35,sweep(350,900,.45),.12);add(fx,.98,thud(150),.35)
for i in range(4):add(fx,OUTS+.05+i*.604,sweep(300,560,.2),.13);add(fx,OUTS+.55+i*.604,clack(),.12)
for k in range(11):add(fx,at(2,.42)+(e[2]-.05-at(2,.42))*k/11,tn(420*2**(k/12),.15,30,(1,.5,.3)),.2)
for k in range(7):                                   # tiny neighbour giggles
    for d in(0,.07):add(fx,s[3]+.05+k*.16+d,sweep(520+90*(k%3)+d*900,400+80*(k%2),.075),.1)
for a in(SHUT+.13,SHUT+.25):add(fx,a,clack(.6),.6);add(fx,a,thud(170),.45)
for q in np.arange(at(4,.02),at(5,.5),.062):add(fx,q,clack(1+.5*(q-S4)/3),.13)
add(fx,SN-.55,noise(.5,900,3500,.5,3),.12);add(fx,SN-.55,sweep(420,760,.5),.1)   # breath in
add(fx,SN,noise(.35,700,7000,11,700),.85);add(fx,SN,sweep(900,300,.2),.4)          # sneeze
for q in np.arange(SN+.08,CL,.045):add(fx,q,clack(.8),.18)
for q in CL+np.sort(R.uniform(0,1.35,95)):add(fx,q,clack(R.uniform(.5,1.2)),.17)
u=np.arange(int(1.7*S))/S;add(fx,CL,nrm(lp(R.standard_normal(len(u)),160))*np.minimum(1,u)*np.exp(-np.maximum(0,u-1.2)*9),.5)
add(fx,LAND,thud(95),.8);add(fx,LAND,noise(.4,200,2500,9,900),.4);add(fx,LAND+.45,clack(.7),.2)
add(fx,PICK,clack(),.35);add(fx,PICK,sweep(300,480,.2),.12)
for q in np.arange(S7,e[7]+.2,.11):add(fx,q,clack(),.16)
for i in range(9):add(fx,S7+i*.16,noise(.09,1500,5000,35,300),.12)
k=np.linspace(0,1,34)
for i,q in enumerate(e[7]+.2+(K8-e[7]-.2)*k**.75):add(fx,q,tn(300*2**(i/14),.14,30,(1,.5,.3)),.13)
add(fx,K8,tn(880,1,5),.2);add(fx,HANG-.1,sweep(400,1100,.5),.14)
add(fx,HANG+.3,noise(2,3000,9000,1.6,5),.12)
for i,m in enumerate((72,76,79,84,88,91,96)):add(fx,WIDE+.35+i*.1,tn(440*2**((m-69)/12),1.4,3,(1,.25)),.13)
add(fx,JUMP-.3,sweep(260,200,.25),.15);add(fx,JUMP,boing(.4),.3)
add(fx,JUMP+.1,sweep(1500,500,CR-JUMP-.1),.14)
crash(CR);add(fx,CR+.28,boing(),.35)
for i in range(3):add(fx,CR+.45+i*.25,tn(1046*2**(i*4/12),.6,7,(1,.2)),.12)
# music: a little waltz in G, stops dead at the sneeze
mu=np.zeros(n);H=lambda m:440*2**((m-69)/12)
def pad(a,b,c,v=.045):
    d=b-a+.4;u=np.arange(int(d*S))/S;q=np.minimum(1,u/.25)*np.minimum(1,(d-u)/.4)
    for m in c:add(mu,a,(np.sin(2*np.pi*H(m)*u)+.3*np.sin(2*np.pi*H(m)*1.003*u)+.2*np.sin(4*np.pi*H(m)*u))*q,v)
def waltz(a,b,ch,mel,st=.2,v=1):
    for i,q in enumerate(np.arange(a,b-.05,st)):
        c=ch[(i//6)%len(ch)]
        if i%3==0:add(mu,q,tn(H(c[0]-12),.7,5,(1,.4)),.15*v)
        else:add(mu,q,tn(H(c[1+i%3-1]),.4,11,(1,.4,.2)),.06*v)
        m=mel[i%len(mel)]
        if m:add(mu,q,tn(H(m),.8,6,(1,.25,.08)),.085*v)
G=(55,62,67,71);Em=(52,59,64,67);C=(48,60,64,67);Dd=(50,57,62,66);Am=(57,60,64,69);Bm=(47,59,62,66)
waltz(1.1,S3,[G,Em,C,Dd],[79,0,78,79,83,0,76,0,74,76,79,0,76,0,79,84,83,0,81,0,78,74,0,0],.2,.9)
waltz(S3,S4,[Am,Dd],[72,0,0,71,0,0,69,0,0,66,0,0],.2,.8)
waltz(S4,SN-.5,[C,G,Am,Dd],[76,79,84,83,79,76,74,79,83,86,83,79],.13)
pad(1.1,S3,(55,62,71));pad(S3,S4,(57,60,64));pad(S4,SN-.5,(48,55,64))
pad(s[6],e[6],(52,59,67),.03)
for i,m in enumerate((67,71,76)):add(mu,PICK+.05+i*.2,tn(H(m),1.5,3),.1)
waltz(S7,K8,[G,Em,C,Dd],[79,83,86,83,79,83,76,79,83,79,76,79,76,79,84,79,76,79,78,81,86,81,78,81],.13)
pad(S7,K8,(55,62,71));pad(K8,HANG,(50,57,66,72),.05)
pad(HANG+.1,WIDE+.4,(48,60,67,76),.05);pad(WIDE+.4,S9-.4,(55,62,71,79),.055)
waltz(HANG+.1,S9-.5,[C,G],[84,88,91,96,91,88,83,86,91,95,91,86],.12)
for i,m in enumerate((71,0,67,0,64,0)):
    if m:add(mu,s[9]+i*.3,tn(H(m),1.6,2.6,(1,.15)),.1)
pad(S9,S10,(52,59),.025);pad(S10,JUMP,(50,57,66),.045)
pad(CR+.3,D,(55,62,71,79),.05);waltz(CR+.35,D-.35,[G],[79,83,86,91,86,83],.15)
vo=np.zeros(n)
for i,l in enumerate(T['lines']):
    a,_=sf.read(f'v{i}.wav');add(vo,l['start'],a/np.abs(a).max(),.8)
en=lp(np.abs(vo),6);duck=1-.45*np.clip(en/.12,0,1)
m=vo+(fx*.75+mu*1.15)*duck;m*=env([(0,1),(D-.5,1),(D,0)])
m=np.tanh(m*1.1);sf.write('mix.wav',np.stack([m,m],1)/np.abs(m).max()*.95,S)
