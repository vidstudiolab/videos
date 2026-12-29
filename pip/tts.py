"""python3 tts.py EPISODE_DIR : narration (Kokoro af_heart, female) -> v*.wav + timing.json
lines.json: {"lines":[{"text":"...","gap":0.4,"speed":1.2}, ...]} ; gap = silence after the line, speed optional."""
import sys,os,json,urllib.request,numpy as np,soundfile as sf,subprocess
from kokoro_onnx import Kokoro
B='https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/';C=os.path.expanduser('~/kokoro');os.makedirs(C,exist_ok=True)
for f in('kokoro-v1.0.int8.onnx','voices-v1.0.bin'):
    if not os.path.exists(f'{C}/{f}'):subprocess.run(['curl','-sfL','-o',f'{C}/{f}',B+f],check=True)
k=Kokoro(f'{C}/kokoro-v1.0.int8.onnx',f'{C}/voices-v1.0.bin');os.chdir(sys.argv[1])
def trim(a,sr):
    i=np.where(np.abs(a)>.024*np.abs(a).max())[0];return a[max(0,i[0]-int(.01*sr)):i[-1]+int(.05*sr)]
t=.25;out=[]
for i,l in enumerate(json.load(open('lines.json'))['lines']):
    a,sr=k.create(l['text'],voice='af_heart',speed=l.get('speed',1.2),lang='en-us');sf.write('_r.wav',trim(a,sr),sr)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','_r.wav','-ar','48000',f'v{i}.wav'],check=True)
    d=sf.info(f'v{i}.wav').duration;out.append(dict(text=l['text'],start=round(t,3),end=round(t+d,3)));t+=d+l.get('gap',.4);print(out[-1])
os.remove('_r.wav');json.dump(dict(lines=out,total=round(t,2)),open('timing.json','w'),indent=1);print('total',round(t,2),'s')
