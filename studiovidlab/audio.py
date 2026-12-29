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
c2=w(2,'never')-.1;p2=w(2,'date')-.02;q3=w(3.5,'basically')-.05;q4=w(4.5,'single')-.05;q7=w(7,'wrote')-.05;c7=w(7,'it')+.62;c8=w(8,'i',1)-.08;q12=w(12,'she')
def stretch(d,f0=160,f1=620):# ballon qui gonfle
    t=tt(d);u=t/d;f=f0*(f1/f0)**(u**1.3)*(1+.03*np.sin(2*np.pi*31*t));y=np.tanh(2.5*np.sin(2*np.pi*np.cumsum(f)/sr))*(.6+.4*np.sin(2*np.pi*47*t));return band(y,150,3200)*np.minimum(1,t*40)*np.minimum(1,(d-t)*30)
def deflate(d,f0=700,f1=150):
    t=tt(d);u=t/d;y=band(nz(d),900,7000);f=f0*(f1/f0)**u*(1+.05*np.sin(2*np.pi*22*t));return (y/np.abs(y).max()*.7+.45*np.tanh(2*np.sin(2*np.pi*np.cumsum(f)/sr)))*np.minimum(1,t*50)*np.minimum(1,(d-t)*12)
def swell(x,d,g=.4):put(fx,x,stretch(d),g);put(fx,x+d-.03,pop(260,.2,2.2),g*1.3);put(fx,x+d,boom(.6,75),g*2.6)
def crk(a,b,g=.5,n=None,lo=700,hi=6000):# craquements
    n=n or int((b-a)*22)
    for i in range(n):
        x=a+(b-a)*(i+r.uniform(0,.9))/n;y=band(nz(.05),lo,hi)*np.exp(-tt(.05)*r.uniform(60,140));put(fx,x,y/np.abs(y).max(),g*r.uniform(.35,1))
        if i%4==0:put(fx,x,boom(.16,r.uniform(110,210)),g*.8)
def clink(f=2100,g=.4):return sum(a*np.sin(2*np.pi*f*h*tt(.5))*np.exp(-tt(.5)*(9+4*h)) for h,a in((1,1),(1.53,.6),(2.41,.35)))*g
def splash():y=band(nz(.6),400,5000);t=tt(.6);return y/np.abs(y).max()*np.exp(-t*6)*np.minimum(1,t*60)
for x in [st[x] for x in st if x not in(1,3.5,4.5,9.5,10.2,14.5)]+[c2,c7,c8]:put(fx,x-.15,whoosh(),.2)
# ouverture : tête qui gonfle, table renversée, chute
put(fx,0,stretch(.4),.55);put(fx,.02,clink(1700),.6);put(fx,.08,clink(2300),.5);put(fx,.1,boom(.3,130),1.0);put(fx,.2,whoosh(.5),.8);put(fx,.72,boom(.7,62),1.9);put(fx,.72,splat(),.5);put(fx,.6,boom(.3,110),.8);put(fx,.95,clink(1400),.55);put(fx,1.1,clink(2700,.5),.4);put(fx,1.06,splat(),.9)
put(fx,st[2]+.03,pop(300,.25,2.4),.5);put(fx,c2+.05,bell(1319,.8,6),.3);put(fx,p2,stretch(.27),.4);put(fx,p2+.25,pop(700,.1,.4),1.0);put(fx,p2+.26,boom(.4,90),1.3)
ding(st[3]+.1,0,.3);swell(q3,.3);put(fx,q3+.3,clink(900,.6),.8);put(fx,q3+.4,creak(.9,160,120),.2);put(fx,q3+.95,creak(.7,150,110),.13)
ding(st[4]+.1,2,.3);swell(q4,.3,.48);laugh(q4+.6,st[5]-.15,.06,4)
put(fx,st[5]+.12,boom(.5,80),1.4);put(fx,st[5]+.14,clink(1200),.4);put(fx,w(5,'own')-.05,bell(1568,.7,6),.25)
put(fx,q7-.08,pop(520,.14,2),.5);put(fx,q7+.15,stretch(.85,120,760),.6);put(fx,q7+.2,rumble(c7-q7),1.6);crk(q7+.5,c7,.6)
for i in range(5):put(fx,q7+.4+i*.16,clink(r.uniform(1400,2600),.4),.4)
put(fx,c7,boom(1.1,55),2.4);crk(c7,c7+.7,1.0,26);put(fx,c7+.02,splat(),.8);put(fx,c7,rumble(1.2),1.4)
t=tt(.3);horn=np.tanh(2*(np.sin(2*np.pi*392*t)+np.sin(2*np.pi*494*t)))*np.minimum(1,t*60)*np.minimum(1,(.3-t)*20);put(fx,c7+.75,horn,.2);put(fx,c7+1.15,horn,.14)
for i in range(7):put(fx,c7+.3+i*.11,pop(1900+i*120,.07,1.4),.12)
def heart(a,b,g=.8,p=.62):
    x=a
    while x<b:put(fx,x,boom(.25,60),g);put(fx,x+.17,boom(.22,52),g*.65);x+=p
heart(st[9],st[10]-.1)
for i in range(3):put(fx,st[9.5]+.5+i*.4,click(),.8)
def shrink(x,d,g=.5):put(fx,x,deflate(d),g);put(fx,x+d,pop(600,.12,.5),g)
shrink(w(10.2,'burn')+.1,.55);shrink(w(10.4,'one')+.45,.55);shrink(w(10.6,'never'),.8,.42)
put(fx,st[10.4]+.62,boom(.4,85),1.5);laugh(st[10.4]+.75,st[10.6]-.1,.2,8)
put(fx,w(11,'i')-.04,bell(988,1.0,4),.3)
put(fx,q12-.3,whoosh(.5),.6);put(fx,q12,boom(.9,60),1.6)
for k,n in enumerate([0,4,7,12,16]):put(fx,q12+k*.06,bell(784*2**(n/12),1.5,3),.22)
put(fx,w(13,'second')-.1,bell(1319,.8,6),.25);heart(st[13]+.2,st[14]-.1,.6)
for i in range(6):step(st[14]+i*.36);put(fx,st[14]+i*.36,boom(.08,230),.35)
put(fx,st[14.5]+.05,creak(.35,170,240),.25);put(fx,st[14.5]+.08,bell(2093,.9,5),.3);put(fx,st[14.5]+.2,bell(1760,.9,5),.22);put(fx,w(14.5,'stopped')-.03,boom(.8,58),1.2)
a=w(14.5,'stopped')+.5;heart(a,D-.3,1.0,.5);d=D-a;t=tt(d);put(fx,a,np.sin(2*np.pi*np.cumsum(220*2**(1.5*(t/d)))/sr)*(t/d)**2,.3);put(fx,D-.3,whoosh(.28),.8)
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
B=lambda n:[x+n for x in P1 if 0] or P1
groove(0,st[2],140,[C,G],P1,.12);groove(st[2],st[3],126,[Am,F],[0,None,2,None,1,None,2,1],.11)
groove(st[3],st[3.5],124,[C],P1,.1);groove(st[3.5],st[4],124,[F,G],P1,.12);groove(st[4],st[4.5],128,[C],P1,.1);groove(st[4.5],st[5],128,[F,G],P1,.13)
groove(st[5],st[6],116,[C,Am],[0,None,1,None,3,None,1,None],.12)
# sa chanson : motif chanté, repris au retournement
SONG=[(0,76),(.5,79),(1,84),(1.75,83),(2,79),(2.5,81),(3,79),(3.5,76)]
def song(a,b,g,q=.42):
    for t0,n in SONG*2:
        pass
    for rep in range(4):
        for t0,n in SONG:
            x=a+(t0+rep*4)*q
            if x<b-.1:put(mu,x,bell(mf(n),.9,3.5),g);put(mu,x,pluck(mf(n-12),.5,6),g*.8)
song(st[6]+.1,st[7],.15);groove(st[6],st[7],143,[C,F],[0,None,1,None,2,None,1,None],.08)
groove(st[7],q7+.15,143,[Am],[0,None,1,None,2,None,1,None],.1);groove(q7+.15,c7,156,[Am,E],[0,1,2,3,4,3,4,5],.15);groove(c7,st[8],156,[Am,F,C,E],[0,2,3,2,4,2,3,5],.16);chords(c7,st[8],[Am,F],1.0,.09,0)
chords(st[8],st[9],[Am,F],1.6,.1);chords(st[9],st[10],[Dm,E],1.6,.09,0);groove(st[9],st[10],100,[Dm,E],[0,None,None,None,1,None,None,None],.09,0)
chords(st[10],st[10.2],[F],1.6,.09);groove(st[10.2],st[10.6],126,[C,G],P1,.1);chords(st[10.6],st[11],[F,C,G],1.0,.11);chords(st[11],q12,[Am,F],1.4,.09)
song(q12,st[13]+.2,.17);groove(q12,st[13],143,[C,F],P1,.13);chords(q12,st[13],[C,F],1.0,.1,0)
chords(st[13],st[14],[F,G],1.5,.1);chords(st[14],D-.2,[Am,E],1.9,.1);groove(w(14.5,'stopped'),D-.2,118,[E],[0,None,0,None,1,None,0,None],.11,0)
def env(x):
    b=960;e=np.array([np.abs(x[i:i+b]).max() for i in range(0,len(x),b)]);e=np.convolve(e,np.ones(9)/9,'same');return np.interp(np.arange(len(x)),np.arange(len(e))*b,e)
e=np.clip(env(v)/.3,0,1);mix=v*.95+fx*.42*(1-.4*e)+mu*1.0*(1-.45*e);mix=np.tanh(mix*1.1)*.92;mix[-240:]*=np.linspace(1,0,240)
sf.write('mix.wav',np.stack([mix,mix],1),sr);rms=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9);print(D,'v',rms(v),'fx',rms(fx*.42),'mu',rms(mu))
