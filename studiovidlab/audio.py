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
c4=w(4,'typed')-.1;c7=w(7,'say')-.05;c9=w(9,'gave')-.1;c10=w(10,'stared')+.32;c12=w(12,'i')-.08;c13=w(13,'waiting')+.25;hs=w(14,'send')+.05;c14=w(14,'send')+.62;c14b=c14+1.05;m=w(15,'message')-.05
for x in [st[i] for i in range(2,15)]+[c9+1.05,c13]:put(fx,x-.15,whoosh(),.26)
dots(.1,st[2]-.5,.2)
h=w(2,'pizza')-.15;put(fx,h-.35,whoosh(.4),.4);put(fx,h,splat(),1.0);put(fx,st[2]+.5,boom(.5,120),.6)
put(fx,h+.25,pop(900,.12,.6),.2)
dots(st[3]+.3,w(3,'see')-.6,.16)
for i,d in enumerate([0,.12,.2,.35]):put(fx,w(3,'see')-.25+d,pop(500+i*130,.13,1.9),.55)
put(fx,w(3,'see')+.14,bark(),.3);put(fx,w(3,'see')+.34,bark(),.3)
a=w(4,'im');b=w(4,'friends')+.4;x=a
while x<b:put(fx,x,click(),r.uniform(.2,.4));x+=r.uniform(.06,.1)
p=w(5,'typing')-.1;put(fx,p,pop(500,.15,2.2),.7);dots(p+.35,st[6]-.4,.2)
dots(st[6]+.3,c7-.4,.16);put(fx,c7,boom(.4,160),.5);put(fx,w(6,'still'),pop(300,.2,.6),.4)
t=tt(2.6);y=band(nz(2.6),100,900);put(fx,st[8]+.3,y/np.abs(y).max()*np.sin(np.pi*t[:len(y)]/2.6)**.5,.5);put(fx,st[8],boom(1.2,60),.9)
for i in range(7):put(fx,st[8]+.7+i*.3,pop(260+i*45,.09,1.2),.3)
put(fx,c9+1.05+.27,bell(1760,.5,12),.35);put(fx,c9+1.4,bell(1320,.4,14),.15)
for i in range(4):put(fx,st[10]+.3+i*1.0,pop(300,.1,.9),.18)
r0=w(11,'reflection');x=st[11]+.1
while x<r0:step(x);x+=.24
put(fx,r0+.1,bell(988,2,2.2),.3);put(fx,r0+.1,bell(1047,2,2.2),.25);put(fx,r0+.1,boom(1.2,55),.9);dots(r0+.7,c12-.4,.2)
put(fx,c12,boom(.8,60),.7)
for k in range(3):put(fx,c12+.3+k*.62,bell(740,.25,14),.2)
put(fx,c13-.02,pop(400,.1,.8),.2);dots(st[13]+.2,st[14]-.4,.14)
put(fx,hs,click(),1.2);put(fx,hs+.02,boom(.3,150),.6)
t=tt(.45);put(fx,hs+.05,np.sin(2*np.pi*np.cumsum(500+1300*(t/.45)**2)/sr)*np.sin(np.pi*t/.45),.3)
put(fx,c14+.1,pop(520,.16,2.2),.7);put(fx,c14b,buzz(),.5);put(fx,c14b+.02,bell(1568,.9,6),.3);put(fx,c14b+.16,bell(2093,.9,6),.25)
# heartbeat then riser, hard cut
x=c14b+.7;i=0
while x<D-.15:put(fx,x,boom(.25,62),.9);put(fx,x+.17,boom(.25,55),.6);x+=max(.42,.8-i*.06);i+=1
d=D-m-.02;t=tt(d);put(fx,m,pop(420,.2,2.4),1.0);put(fx,m,bell(1319,1.6,2.6),.28)
rs=np.sin(2*np.pi*np.cumsum(220*2**(1.6*(t/d)))/sr)*(t/d)**2;y=band(nz(d),800,6000);y=y/np.abs(y).max()*(t[:len(y)]/d)**2.5;put(fx,m,rs,.35);put(fx,m,y,.45)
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
groove(0,st[2],132,[Am,F],[0,None,1,2,None,1,2,None],.1);groove(st[2],h,150,[Am,E],[0,1,2,1,3,2,1,2],.1)
groove(st[3],c4,124,[C,G,Am,F],[0,2,None,1,3,None,2,1],.1);chords(c4,st[5],[F,G],1.7,.08)
groove(st[5],c7,126,[C,F,G,C],[0,2,3,None,2,1,None,2],.1);groove(c7,st[8],126,[Dm,E],[0,None,0,None,0,1,0,1],.1)
groove(st[8],st[9]-.1,150,[Am,Am,E],[0,0,1,0,2,0,1,0],.13)
chords(st[9],st[11],[Am,F,Dm,E],1.7,.09);chords(st[11],r0,[Am],1.8,.07);chords(r0+.5,st[14],[F,C,G,Am],1.9,.09);chords(st[14],m,[F,G],1.7,.1)
def env(x):
    b=960;e=np.array([np.abs(x[i:i+b]).max() for i in range(0,len(x),b)]);e=np.convolve(e,np.ones(9)/9,'same');return np.interp(np.arange(len(x)),np.arange(len(e))*b,e)
e=np.clip(env(v)/.3,0,1);mix=v*.95+fx*.42*(1-.4*e)+mu*1.0*(1-.45*e);mix=np.tanh(mix*1.1)*.92;mix[-240:]*=np.linspace(1,0,240)
sf.write('mix.wav',np.stack([mix,mix],1),sr);rms=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9);print(D,'v',rms(v),'fx',rms(fx*.42),'mu',rms(mu))
