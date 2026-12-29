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
c1=w(1,'i',1)-.06;e2=tt_end(2)+.12;c3=w(3,'one')-.1;c4=w(4,'everything')-.05;c5=w(5,'and')-.05;e5=tt_end(5)+.15;c8=w(8,'substitutes')-.06;c10=w(10,'good')-.12;c11=w(11,'and')-.05;e11=tt_end(11)+.18;GO=w(12,'i',1)-.05;BUMP=st[13]-.05;c14=w(14,'one')-.12
cuts=[st[x] for x in st if x not in(1,)]+[c1,e2,c4,c5,c8]
for x in cuts:put(fx,x-.15,whoosh(),.24)
put(fx,0,whoosh(.4),.9);put(fx,0,creak(.36,150,330),.45);put(fx,.36,pop(300,.42,3.2),.45);put(fx,.36,whoosh(.42),.7);put(fx,.8,boom(.5,75),1.6);put(fx,.8,splat(),.9);laugh(.5,c1-.05,.12,6);put(fx,c1,pop(300,.25,.55),.4);laugh(c1+.1,st[2]-.1,.05,5)
for q in(.3,1.1):put(fx,st[2]+q,whoosh(.6),.35)
put(fx,e2-.35,bark(),.3);put(fx,e2+.15,zap(1.0),.10);put(fx,e2+.4,drag(.9,2500,8000),.12);put(fx,e2+.75,bark(),.3);put(fx,e2+.95,bark(),.25)
put(fx,st[3]+.2,creak(c3-st[3]-.1),.35);put(fx,c3+.1,drag(.35,800,4000),.3);ding(c3+.24,0);put(fx,c3+1.0,pop(330,.22,.55),.4)
put(fx,st[4]+.1,creak(c4-st[4]),.5);put(fx,c4+.35,pop(260,.5,.7),.25)
x5=w(5,'one');put(fx,x5,drag(.3,500,3000),.35);ding(x5+.12,0);laugh(c5+.1,e5,.26,12);laugh(e5,st[6]-.12,.2,10)
put(fx,w(6,'last')-.1,pop(400,.2,.6),.4);b6=w(6,'broom');put(fx,b6-.05,boom(.35,130),.7);put(fx,b6+.03,bell(523,.3,14),.25);put(fx,b6+.75,pop(300,.3,.5),.45)
put(fx,st[7]+.1,creak(1.3,80,170),.35)
put(fx,st[7.2]+.15,drag(.4,800,4000),.35);ding(st[7.2]+.32,2);put(fx,st[7.4]+.15,drag(.4,300,2200),.6);ding(st[7.4]+.28,5,.6)
put(fx,st[7.6]+.12,drag(.85,120,900),1.1);put(fx,st[7.6]+.12,rumble(.9),.9);ding(st[7.6]+.33,9,.7);t=tt(.45);horn=np.tanh(2*(np.sin(2*np.pi*392*t)+np.sin(2*np.pi*494*t)))*np.minimum(1,t*60)*np.minimum(1,(.45-t)*20);put(fx,st[7.6]+1.25,horn,.22);put(fx,st[7.6]+.9,boom(.4,90),.9)
put(fx,st[8]+.05,boom(.6,70),.9);laugh(c8+1.0,st[9]-.05,.1,5)
put(fx,w(9,'gave')-.05,whoosh(.3),.5);put(fx,w(9,'challenge')-.05,boom(.7,65),1.0)
put(fx,c10+.4,boom(.4,150),.9);put(fx,c10+.4,bell(233,.7,6),.5);put(fx,c10+.4,bell(371,.5,9),.3)
put(fx,st[11]+.1,creak(c11-st[11],90,190),.55);put(fx,c11+.3,creak(e11-c11-.4,190,120),.3);put(fx,c11+.36,pop(330,.35,.45),.6);laugh(e11,st[12]-.1,.28,13);laugh(st[12],st[12]+.9,.1,8);put(fx,st[12]+.1,creak(GO-st[12],110,230),.4)
put(fx,GO,boom(1.3,55),1.3);put(fx,GO,rumble(BUMP-GO+.1),1.5);put(fx,GO+.05,drag(BUMP-GO,90,600),.8)
for i in range(16):put(fx,GO+.3+i*(BUMP-GO-.4)/16,boom(.18,r.uniform(90,220)),.35)
for i in range(1,11):put(fx,GO+.15+i*.2,pop(480+i*55,.08,1.5),.22)
put(fx,BUMP,boom(1.1,60),1.7);put(fx,BUMP,splat(),.7)
for i in range(4):put(fx,st[13]+.05+i*.62,drag(.3,250,1800),.7);put(fx,st[13]+.05+i*.62,boom(.25,100),.6)
put(fx,st[14],creak(c14-st[14],130,230),.35)
x=c14;i=0
while x<D-.12:put(fx,x,boom(.25,62),1.0);put(fx,x+.15,boom(.22,55),.65);x+=max(.34,.62-i*.05);i+=1
put(fx,c14+1.15,drag(.35,300,1500),.35);d=D-c14-.6;t=tt(d);put(fx,c14+.6,creak(d,150,320),.45)
y=band(nz(d),800,6000);y=y/np.abs(y).max()*(t[:len(y)]/d)**2.5;put(fx,c14+.6,np.sin(2*np.pi*np.cumsum(220*2**(1.6*(t/d)))/sr)*(t/d)**2,.35);put(fx,c14+.6,y,.4)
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
groove(0,c1,136,[C,G],P1,.1);chords(c1,st[2],[Am,F],1.5,.08);groove(st[2],st[3],136,[C,F,G,C],[0,2,3,1,4,None,2,1],.11)
groove(st[3],st[4],120,[Am,F],[0,None,1,None,2,None,1,None],.09,0);groove(st[4],c5,140,[Am,E],[0,1,2,1,3,2,1,2],.1)
groove(c5,e5,140,[C,G],P1,.09);chords(e5,st[6],[Am],1.6,.08);groove(st[6],st[7],112,[F,C],[0,None,2,None,1,None,None,None],.09,0)
groove(st[7],st[7.6],144,[Am,F,C,G],[0,1,2,3,2,1,2,4],.11);groove(st[7.6],st[8],144,[C,G,C,G],[3,4,5,4,3,2,3,5],.12)
groove(st[8],st[9],116,[Dm,E],[0,None,0,None,0,1,0,1],.11);chords(st[9],st[11],[Am,F,Dm,E],1.35,.1)
groove(st[11],c11,150,[Am,E],[0,0,1,0,2,0,1,0],.12);groove(e11,st[12],140,[C,G],P1,.07);chords(st[12],GO,[E],1.6,.09)
groove(GO,st[14],152,[Am,F,C,G],[0,2,3,2,4,2,3,5],.15);chords(GO,st[14],[Am,F,C,G],1.58,.1,0);chords(st[14],D,[Am,F,E],1.3,.09)
def env(x):
    b=960;e=np.array([np.abs(x[i:i+b]).max() for i in range(0,len(x),b)]);e=np.convolve(e,np.ones(9)/9,'same');return np.interp(np.arange(len(x)),np.arange(len(e))*b,e)
e=np.clip(env(v)/.3,0,1);mix=v*.95+fx*.42*(1-.4*e)+mu*1.0*(1-.45*e);mix=np.tanh(mix*1.1)*.92;mix[-240:]*=np.linspace(1,0,240)
sf.write('mix.wav',np.stack([mix,mix],1),sr);rms=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9);print(D,'v',rms(v),'fx',rms(fx*.42),'mu',rms(mu))
