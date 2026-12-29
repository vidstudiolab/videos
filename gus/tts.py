import sys
V=sys.argv[1]
exec(open(V+'/lines.py').read())
import json,re,numpy as np,soundfile as sf,parselmouth
from parselmouth.praat import call
from kokoro_onnx import Kokoro
k=Kokoro('kokoro-v1.0.onnx','voices-v1.0.bin');PIT=float(sys.argv[2]) if len(sys.argv)>2 else 1.075  # 1.155 until 2026-12-29: the owner asked for a slightly slower, deeper voice
out=[];t=0.0;meta=[];sr=24000
def trim(a):
    i=np.where(np.abs(a)>.012)[0];return a[max(0,i[0]-300):i[-1]+900]
nm=lambda x:re.sub(r'[^a-z]','',x.lower())
def say(x):return x.replace('Homo habilis','Homo habbiliss').replace('Habilis','Habbiliss').replace('T. rex','Tee rex').replace('Quetzalcoatlus','Ketsal-koh-attluss').replace('Ankylosaurus','Ankai-luh-sorus')
for s,txt,p,sp,sh,rg,eb,g,em in L:
    a,sr=k.create(say(txt),voice='am_adam',speed=sp,lang='en-us');a=trim(a);n=int(len(a)/PIT);a=np.interp(np.arange(n)*PIT,np.arange(len(a)),a);d=len(a)/sr
    ws=[x for x in txt.replace('T. rex','T.\u00a0rex').split() if nm(x)]
    w=[]
    # real pauses in the audio guide the timing of the words
    for x in ws:w.append(len(nm(x))+1.6)
    b=240;e=np.array([np.sqrt((a[i:i+b]**2).mean()) for i in range(0,len(a),b)]);q=e<.018
    gaps=[];i=0
    while i<len(q):
        if q[i]:
            j=i
            while j<len(q) and q[j]:j+=1
            if (j-i)*b/sr>.11 and i>5 and j<len(q)-4:gaps.append((i*b/sr,j*b/sr))
            i=j
        else:i+=1
    br=[i for i,x in enumerate(ws[:-1]) if re.search(r'[.,!?]"?$',x) and x!='T.']
    seg=[(0,0.)];end=[]
    if len(gaps)>len(br):gaps=sorted(sorted(gaps,key=lambda z:z[0]-z[1])[:len(br)])
    tot=sum(w);cum=np.cumsum(w)/tot
    used=0
    for ga,gb in gaps:
        c=[i for i in br if i>=used]
        if not c:break
        i=min(c,key=lambda i:abs(cum[i]*d-ga));end.append(ga);seg.append((i+1,gb));used=i+1
    end.append(d);W=[]
    for z,(i0,t0) in enumerate(seg):
        i1=seg[z+1][0] if z+1<len(seg) else len(ws);S=sum(w[i0:i1]) or 1;c=t0
        for i in range(i0,i1):W.append([ws[i].replace('\u00a0',' '),c,c+w[i]/S*(end[z]-t0)]);c+=w[i]/S*(end[z]-t0)
    snd=parselmouth.Sound(a.astype(float),sr);man=call(snd,'To Manipulation',.01,70,320);pt=call(man,'Extract pitch tier');m=call(pt,'Get number of points')
    if m:
        P=[(call(pt,'Get time from index',i+1),call(pt,'Get value at index',i+1)) for i in range(m)];md=np.median([f for _,f in P])
        nt=call('Create PitchTier','x',0,d)
        for tt,f in P:
            c=sh+eb*max(0,(tt-(d-.45))/.45)
            for wd,ws0,we in W:
                for kx,v in em.items():
                    if kx in nm(wd):c+=v*np.exp(-((tt-(ws0+we)/2)/max(.1,(we-ws0)*.55))**2)
            call(nt,'Add point',tt,float(np.clip(md*(f/md)**rg*2**(c/12),75,330)))
        call([man,nt],'Replace pitch tier');a=call(man,'Get resynthesis (overlap-add)').values[0]
    a=a/np.sqrt((a[np.abs(a)>.02]**2).mean())*.13*g;f=min(240,len(a)//4);a[:f]*=np.linspace(0,1,f);a[-f:]*=np.linspace(1,0,f)
    meta.append(dict(shot=s,text=txt,start=round(t,3),end=round(t+d,3),words=[[x,round(t+c,3)] for x,c,_ in W]))
    out+=[a,np.zeros(int(p*sr))];t+=len(a)/sr+int(p*sr)/sr
v=np.concatenate(out);v=np.tanh(v*1.5)/1.5;sf.write(V+'/voice.wav',v/np.abs(v).max()*.9,sr)
json.dump(dict(dur=t,lines=meta),open(V+'/timing.json','w'),indent=0);print(round(t,2),len(v)/sr);[print(m['shot'],m['start'],m['end'],m['text'][:44]) for m in meta]
