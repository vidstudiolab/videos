import json,re,numpy as np,soundfile as sf,parselmouth
from parselmouth.praat import call
from kokoro_onnx import Kokoro
exec(open('lines.py').read())
k=Kokoro('kokoro-v1.0.onnx','voices-v1.0.bin');PIT=1.155
out=[];t=0.;meta=[]
nm=lambda x:re.sub(r'[^a-z]','',x.lower())
for s,txt,p,sp,sh,rg,eb,g,em in L:
    a,sr=k.create(txt,voice='am_adam',speed=sp,lang='en-us')
    i=np.where(np.abs(a)>.012)[0];a=a[max(0,i[0]-300):i[-1]+900]
    n=int(len(a)/PIT);a=np.interp(np.arange(n)*PIT,np.arange(len(a)),a);d=len(a)/sr
    ws=txt.split();w=[len(nm(x))+1.6 for x in ws]
    b=240;e=np.array([np.sqrt((a[i:i+b]**2).mean()) for i in range(0,len(a),b)]);q=e<.018
    gaps=[];i=0
    while i<len(q):
        if q[i]:
            j=i
            while j<len(q) and q[j]:j+=1
            if (j-i)*b/sr>.09 and i>5 and j<len(q)-4:gaps.append((i*b/sr,j*b/sr))
            i=j
        else:i+=1
    br=[i for i,x in enumerate(ws[:-1]) if re.search(r'[.,!?]$',x)]
    if len(gaps)>len(br):gaps=sorted(sorted(gaps,key=lambda z:z[0]-z[1])[:len(br)])
    cum=np.cumsum(w)/sum(w);seg=[(0,0.)];end=[];used=0
    for ga,gb in gaps:
        c=[i for i in br if i>=used]
        if not c:break
        i=min(c,key=lambda i:abs(cum[i]*d-ga));end.append(ga);seg.append((i+1,gb));used=i+1
    end.append(d);W=[]
    for z,(i0,t0) in enumerate(seg):
        i1=seg[z+1][0] if z+1<len(seg) else len(ws);S=sum(w[i0:i1]) or 1;c=t0
        for i in range(i0,i1):
            dd=w[i]/S*(end[z]-t0);W.append([ws[i],c,c+dd]);c+=dd
    snd=parselmouth.Sound(a.astype(float),sr);man=call(snd,'To Manipulation',.01,70,320);pt=call(man,'Extract pitch tier');m=call(pt,'Get number of points')
    P=[(call(pt,'Get time from index',i+1),call(pt,'Get value at index',i+1)) for i in range(m)];md=np.median([f for _,f in P])
    nt=call('Create PitchTier','x',0,d)
    for tt,f in P:
        c=sh+eb*max(0,(tt-(d-.45))/.45)
        for wd,a0,a1 in W:
            for kx,v in em.items():
                if kx==nm(wd):c+=v*np.exp(-((tt-(a0+a1)/2)/max(.1,(a1-a0)*.55))**2)
        call(nt,'Add point',tt,float(np.clip(md*(f/md)**rg*2**(c/12),75,330)))
    call([man,nt],'Replace pitch tier');a=call(man,'Get resynthesis (overlap-add)').values[0]
    a=a/np.sqrt((a[np.abs(a)>.02]**2).mean())*.13*g;f=min(240,len(a)//4);a[:f]*=np.linspace(0,1,f);a[-f:]*=np.linspace(1,0,f)
    meta.append(dict(shot=s,text=txt,start=round(t,3),end=round(t+d,3),words=[[x,round(t+c,3),round(t+e,3)] for x,c,e in W]))
    out+=[a,np.zeros(int(p*sr))];t+=(len(a)+int(p*sr))/sr
v=np.concatenate(out);v=np.tanh(v*1.5)/1.5;sf.write('voice.wav',v/np.abs(v).max()*.9,sr)
json.dump(dict(dur=t,lines=meta),open('timing.json','w'),indent=0);print(round(t,2))
for m in meta:print(m['shot'],m['start'],m['end'],[ (x,round(c-m['start'],2)) for x,c,_ in m['words']])
