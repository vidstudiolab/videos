wh({6,11,17,18,40})
put(fx,0,boom(.3,150),.9);put(fx,.02,slide(.38,700,1500),.12);put(fx,.1,whoosh(.35),.4)
thud(.42,1.3);t=tt(.6);put(fx,.44,lpf(r.normal(size=len(t)),2600,500)*2.2*np.exp(-t*5),.6);put(fx,.46,boing(.45),.28)
put(fx,1.0,clink(),.18);q9=w(1,'everybody')-.1;put(fx,q9,pop(260,.2,.5),.5)
put(fx,q9+.4,crickets(st[3]-q9-.5),.02)
put(fx,w(2,'stare')+.4,boing(.35),.18)
put(fx,w(3,'two')-.15,pop(500,.1),.5);put(fx,w(3,'two')-.4,whoosh(.4),.4)
for i in range(3):put(fx,st[4]+.08+i*.09,pop(350+i*90,.12),.5)
put(fx,w(4,'four')-.2,pop(450),.35);put(fx,w(4,'brain')-.2,pop(600),.35);put(fx,w(4,'brain')+.1,pop(300,.16),.5)
mk=w(5,'makes',1)-.15;x=st[5]+.36
while x<mk-.1:put(fx,x,clink(),.3);x+=2*np.pi/13
put(fx,mk,boom(.4,140),1);put(fx,mk,crack()[:int(.1*sr)],.6);put(fx,mk+.08,slide(.6,700,1500),.1)
h=w(6,'hit')-.05;put(fx,h,clink(),.6);put(fx,h,crack()[:int(.12*sr)],.7);t=tt(.6);put(fx,w(6,'razor')-.15,(np.sin(2*np.pi*3100*t)+.6*np.sin(2*np.pi*4650*t))*np.exp(-t*5),.12);put(fx,w(6,'razor')+.1,pop(450),.35)
put(fx,w(7,'leftovers')-.1,pop(330,.15,.6),.45);x=w(7,'smashed')+.0
while x<st[8]-.2:put(fx,x,boom(.2,160),.7);put(fx,x,crack()[:int(.15*sr)],.5);x+=2*np.pi/12
put(fx,st[8]+.1,growl(1.6),.45);put(fx,w(8,'wants')+.35,growl(1.5),.8);put(fx,w(8,'wants')-.2,boom(1,55),.7)
steps(st[9],w(9,'those')-.2,.1);
for i in range(6):put(fx,st[9]+.7+i*.12,pop(400+i*70,.05),.25)
put(fx,w(9,'long')-.15,pop(500),.35);put(fx,w(9,'gus')-.1,slide(1,900,250),.1);put(fx,w(9,'gus')+1.0,boom(.4,110),.7)
put(fx,st[11],growl(1.0),.3)
u=w(11,'umbrella')-.05;put(fx,u,fwoomp(),1);put(fx,st[12]+.05,screech(),.12);put(fx,st[12],boing(),.35);put(fx,w(12,'nobody')-.1,slide(.8,600,1500),.08);steps(w(12,'nobody')-.1,w(12,'nobody')+.8,.07);put(fx,w(12,'nobody')+.25,pop(450),.35)
for i in range(8):put(fx,st[13]+i*.16,squeak()[:int(.2*sr)],.07)
put(fx,st[14]+.4,crickets(st[16]-st[14]-.4),.016);t=tt(1.2)
x=w(14,'fire')-1
while x<w(14,'oldest')-.35:t=tt(.08);put(fx,x,lpf(r.normal(size=len(t)),2600)*np.sin(np.pi*t/.08)*1.2,.35);x+=.157
put(fx,w(14,'oldest')-.35,pop(260,.2,.5),.5);put(fx,w(14,'four')-.15,ding(),.2)
for i in range(2):t=tt(.8);put(fx,st[15]+.3+i*.95,lpf(r.normal(size=len(t)),400)*(1+.7*np.sin(t*230))*np.sin(np.pi*t/.8)*2,.25)
put(fx,w(16,'umbrella')-1,pop(300,.2,.5),.5)
for k in('tools','bones'):put(fx,w(17,k)-.2,pop(520),.35)
put(fx,w(17,'one',1)-.35,whoosh(.6),.45);t=tt(2);put(fx,w(17,'one',1),(np.sin(2*np.pi*110*t)+np.sin(2*np.pi*130.8*t)+np.sin(2*np.pi*155.6*t))*np.minimum(1,t/.5)*np.exp(-t*.9),.2)
put(fx,st[18]+.02,boing(),.45);
F0=st[40]+.75;x=st[40]+.08
while x<F0-.1:put(fx,x,clink(),.32);x+=2*np.pi/24
put(fx,F0,fwoomp(),1.1);t=tt(max(.3,D-F0));y=lpf(r.normal(size=len(t)),700)*1.6
for k in range(int((D-F0)*14)):
    i0=int(r.uniform(0,D-F0-.05)*sr);q=tt(.02);y[i0:i0+len(q)]+=r.normal(size=len(q))*np.exp(-q*260)*1.3
put(fx,F0,y*np.minimum(1,(t[-1]-t)/.2),.35);put(fx,st[40]+.1,pop(500),.3)
sect(F0,D-.4,132,[60,67],[0,7,12,7,4,7,12,16],.12,1)
sect(.45,q9,126,[60,65,57,67],[0,None,7,4,None,7,12,None],.11)
sect(w(3,'two')-.1,st[4],104,[60,65],[0,None,7,4,None,7,12,None],.1)
sect(st[4],st[8],122,[62,60,65,57],[0,7,None,4,7,None,12,7],.11,1)
sect(st[8],st[9],76,[57,56],[0,None,None,1],.09)
sect(st[9],w(9,'gus')-.2,164,[57,57,53,52],[0,12,7,12,3,12,7,12],.12,1)
sect(st[11],u-.2,80,[57],[0,None,1,None],.09)
sect(st[12],st[13],132,[65,60],[0,4,7,4],.1,1)
party(st[13],st[14],168)
sect(st[14],st[16],70,[60,57,53,55],[0,None,7,None,12,None,7,None],.1)
sect(st[16],st[17],100,[65,60],[0,None,4,7],.1)
sect(st[17],w(17,'one',1)-.35,96,[60,62],[0,4,7,12,7,4,7,4],.1)
