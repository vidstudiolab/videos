# python3 join.py EP out.mp4 : joins the scenes in story order, adds the sound, writes EP/sheet.jpg
import sys,json,subprocess as sp,os
V,out=sys.argv[1:3];ids=[]
for l in json.load(open(V+'/timing.json'))['lines']:
    if l['shot'] not in ids:ids.append(l['shot'])
miss=[i for i in ids if not os.path.exists(f'{V}/sc/{i:02d}.mp4')]
if miss:sys.exit(f'missing scenes {miss}')
open(V+'/l.txt','w').write(''.join(f"file 'sc/{i:02d}.mp4'\n" for i in ids))
r=lambda c:sp.run(c,check=True)
r(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',V+'/l.txt','-c','copy',V+'/v.mp4'])
r(['ffmpeg','-v','error','-y','-i',V+'/v.mp4','-i',V+'/mix.wav','-map','0:v','-map','1:a','-c:v','copy','-af','loudnorm=I=-14:TP=-1.5','-ar','48000','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',out])
if os.path.getsize(out)>70e6:
    r(['ffmpeg','-v','error','-y','-i',out,'-c:v','libx264','-preset','fast','-crf','21','-pix_fmt','yuv420p','-c:a','copy','-movflags','+faststart',out+'.s.mp4']);os.replace(out+'.s.mp4',out)
r(['ffmpeg','-v','error','-y','-i',out,'-vf','fps=1/1.45,scale=170:-1,tile=12x5','-frames:v','1',V+'/sheet.jpg'])
print(sp.run(['ffprobe','-v','error','-show_entries','stream=codec_type,width,height,duration','-show_entries','format=size','-of','compact',out],capture_output=True,text=True).stdout)
