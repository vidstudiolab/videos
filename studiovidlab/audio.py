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
D13=st[13.5]-st[13];c1=1.32;c3=w(3,'so')-.06;q3=w(3,'turned')-.05;c4=w(4,'the',1)-.05;c7=w(7,'halfway')-.1;c8=w(8,'and')-.06;c9=w(9,'and')-.05;c10=w(10,'it')-.06;cs=w(10.5,'stopped');c11=w(11,'she',1)-.06;q11=w(11,'took');c15=w(15,'stamp')-.35
def crk(a,b,g=.5,n=None,lo=700,hi=6000):# craquements
    n=n or int((b-a)*22)
    for i in range(n):
        x=a+(b-a)*(i+r.uniform(0,.9))/n;y=band(nz(.05),lo,hi)*np.exp(-tt(.05)*r.uniform(60,140));put(fx,x,y/np.abs(y).max(),g*r.uniform(.35,1))
        if i%4==0:put(fx,x,boom(.16,r.uniform(110,210)),g*.8)
def clink(f=2100,g=.4):return sum(a*np.sin(2*np.pi*f*h*tt(.5))*np.exp(-tt(.5)*(9+4*h)) for h,a in((1,1),(1.53,.6),(2.41,.35)))*g
def splash():y=band(nz(.6),400,5000);t=tt(.6);return y/np.abs(y).max()*np.exp(-t*6)*np.minimum(1,t*60)
for x in [st[x] for x in st if x not in(1,1.5)]+[c1,c3,c4,c7,c8,c9,c10,c11]:put(fx,x-.15,whoosh(),.2)
# ouverture
put(fx,0,splash(),.8);put(fx,0,whoosh(.35),.9);put(fx,.02,pop(700,.3,.45),.4);put(fx,.3,boom(.5,85),1.6);put(fx,.3,clink(1500),.7);put(fx,.34,whoosh(.55),.8);put(fx,.45,pop(380,.45,2.4),.35);put(fx,.98,boom(.5,75),1.6);put(fx,.98,splat(),.7);put(fx,1.0,clink(1900),.8);put(fx,1.25,boom(.12,300),.3)
crk(c1+.08,c1+.6,.6,9);put(fx,c1+.1,clink(2600,.5),.6)
for i in range(4):put(fx,st[2]+.05+i*.39,click(),1.6);put(fx,st[2]+.05+i*.39,boom(.1,190),.5)
put(fx,w(2,'im')-.05,boom(.9,60),1.1)
for i in range(4):step(st[3]+.1+i*.24)
put(fx,q3,drag(.45,900,5000),.4);put(fx,q3+.62,bell(1319,.8,6),.35);put(fx,q3+.7,bell(1760,.8,6),.3)
crk(st[4]+.15,c4-.05,.35,12);crk(c4+.05,st[5]-.3,.7);put(fx,c4+.05,rumble(st[5]-c4-.3),.6);put(fx,c4+.45,pop(300,.3,2.4),.4)
put(fx,st[5]+.18,drag(.8,150,1200),.8);put(fx,st[5]+.95,boom(.3,110),.8);put(fx,st[5]+1.15,bell(1319,.7,6),.3)
crk(st[5.5]+.1,st[6]-.25,.75);put(fx,st[5.5]+.1,rumble(st[6]-st[5.5]-.35),.8)
qp=w(6,'with')+.15;put(fx,st[6]+.1,whoosh(.5),.4);put(fx,qp,boom(.35,120),1.1);put(fx,qp+.02,clink(900,.4),.3);put(fx,qp+.25,bell(1319,.7,6),.3)
crk(st[6.5]+.1,st[7]-.1,.9);put(fx,st[6.5]+.1,rumble(st[7]-st[6.5]-.2),1.3)
for i in range(6):put(fx,st[6.5]+.5+i*.27,clink(2400+i*170,.3),.22);put(fx,st[6.5]+.7+i*.25,boom(.12,r.uniform(200,330)),.35)
crk(st[7]+.05,st[8]-.15,.95);put(fx,st[7],rumble(st[8]-st[7]-.1),1.5)
t=tt(.32);horn=np.tanh(2*(np.sin(2*np.pi*392*t)+np.sin(2*np.pi*494*t)))*np.minimum(1,t*60)*np.minimum(1,(.32-t)*20);put(fx,c7+.85,horn,.2);put(fx,c7+1.35,horn,.14);put(fx,c7+.5,drag(.45,900,3500),.35);put(fx,c7+.95,boom(.4,90),.9)
for i in range(4):step(st[8]+.08+i*.33);put(fx,st[8]+.08+i*.33,boom(.1,170),.6)
for i in range(5):put(fx,st[8.0]+.5+i*.5,boom(.07,360),.2)
def heart(a,b,g=.8,p=.62):
    x=a
    while x<b:put(fx,x,boom(.25,60),g);put(fx,x+.17,boom(.22,52),g*.65);x+=p
heart(st[9]-.9,c9-.1);crk(c9+.1,st[10]-.2,.6);put(fx,c9+.1,rumble(st[10]-c9-.3),.5)
put(fx,st[10]+.2,whoosh(.4),.3);put(fx,st[10]+.6,clink(1700),.35);put(fx,c10+.3,boom(.8,58),.9)
crk(st[10.5]+.05,cs-.05,.5,8);put(fx,cs,boom(.9,62),1.2);put(fx,cs+.03,bell(784,1.4,3),.22)
put(fx,q11+.05,drag(.45,300,2000),.5);put(fx,q11+.4,boom(.5,80),.9);crk(q11+.4,q11+.7,.4,6);put(fx,w(12,'another')-.05,boom(.9,55),1.1)
for i in range(10):
    x=st[13]+.12+i*(D13-.95)/9+[.35,.4,.62,.6,.6,.34,.58,.79,.8,.78][i];put(fx,x,boom(.4,r.uniform(75,120)),1.1);put(fx,x,clink(r.uniform(600,1100),.3),.25);put(fx,x-.3,whoosh(.3),.25)
put(fx,st[13.5]+.15,bell(659,1.6,2.5),.25);put(fx,w(14,'only')-.05,boom(.8,58),1.0);put(fx,st[14]+.85,creak(.4,140,220),.25)
put(fx,st[15]+.15,creak(.6,100,170),.22);heart(c15+.05,D-.35,1.0,.5)
for a in(.55,1.55):put(fx,c15+a,whoosh(.45),.35)
d=D-c15-.4;t=tt(d);put(fx,c15+.4,np.sin(2*np.pi*np.cumsum(220*2**(1.5*(t/d)))/sr)*(t/d)**2,.32);y=band(nz(d),800,6000);put(fx,c15+.4,y/np.abs(y).max()*(t[:len(y)]/d)**2.5,.35);put(fx,D-.3,whoosh(.28),.9)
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
groove(0,st[2],140,[C,G],P1,.1);groove(st[2],st[3],112,[Am,E],[0,None,0,None,1,None,0,1],.1);groove(st[3],st[4],132,[C,F,G,C],[0,2,3,1,4,None,2,1],.11)
groove(st[4],st[5],120,[Am,Dm],[0,None,1,None,2,None,1,None],.1,0);chords(c4,st[5],[Am,E],1.2,.06)
groove(st[5],st[5.5],140,[C,G],P1,.12);groove(st[5.5],st[6],140,[Am,E],[0,1,2,1,3,2,1,2],.12);groove(st[6],st[6.5],146,[C,G],P1,.13);groove(st[6.5],st[7],146,[Dm,E],[0,1,2,1,3,2,1,2],.13)
groove(st[7],st[8],156,[Am,F,C,E],[0,2,3,2,4,2,3,5],.15);chords(st[7],st[8],[Am,F,E],1.4,.09,0)
groove(st[8],st[9],104,[Am,Dm],[0,None,None,1,None,None,0,None],.1,0);chords(st[9],st[10],[E],1.5,.08,0)
chords(st[10],st[11],[F,C,G],1.45,.1);chords(st[11],st[13],[Am,F,C,G],1.4,.1);groove(st[13],st[13.5],126,[Am,F,C,G],[0,2,3,2,4,2,3,5],.13);chords(st[13],st[14],[Am,F,C,G],1.3,.11)
chords(st[14],st[15],[Am],2.4,.09);groove(st[15],D-.25,118,[Am,E],[0,None,0,None,1,None,0,None],.12,0);chords(st[15],D-.2,[Am,E],1.3,.09)
def env(x):
    b=960;e=np.array([np.abs(x[i:i+b]).max() for i in range(0,len(x),b)]);e=np.convolve(e,np.ones(9)/9,'same');return np.interp(np.arange(len(x)),np.arange(len(e))*b,e)
e=np.clip(env(v)/.3,0,1);mix=v*.95+fx*.42*(1-.4*e)+mu*1.0*(1-.45*e);mix=np.tanh(mix*1.1)*.92;mix[-240:]*=np.linspace(1,0,240)
sf.write('mix.wav',np.stack([mix,mix],1),sr);rms=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9);print(D,'v',rms(v),'fx',rms(fx*.42),'mu',rms(mu))
