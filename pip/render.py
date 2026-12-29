"""python3 render.py EPISODE_DIR test 0.3 1.4 ...   -> test.jpg contact sheet of those seconds
python3 render.py EPISODE_DIR full OUT.mp4         -> full video (needs mix.wav), 1080x1920, 30 fps"""
import sys,json,base64,subprocess,glob,os,time
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));d,mode=sys.argv[1:3]
T=json.load(open(f'{d}/timing.json'));F=base64.b64encode(open(f'{H}/Fredoka_700Bold.ttf','rb').read()).decode()
html=f"""<style>@font-face{{font-family:F;src:url(data:font/ttf;base64,{F});font-weight:700}}</style><canvas id=c width=1080 height=1920></canvas><script>window.TIMING={json.dumps(T)};</script><script>{open(H+'/char.js').read()}
{open(d+'/scene.js').read()}</script>"""
exe=(glob.glob('/opt/pw-browsers/chromium-*/chrome-linux*/chrome')or[None])[0]
def go(fn):
    with sync_playwright() as pw:
        p=pw.chromium.launch(executable_path=exe).new_page()
        def bad(e):print('PAGE ERROR',e);os._exit(1)
        p.on('pageerror',bad);p.set_content(html);p.evaluate("document.fonts.load('700 40px F')")
        return fn(lambda t:base64.b64decode(p.evaluate("t=>{draw(t);return c.toDataURL('image/jpeg',.93).split(',')[1]}",t)))
if mode=='test':
    ts=list(map(float,sys.argv[3:]))
    def f(fr):
        for i,t in enumerate(ts):open(f'{d}/_t{i:02d}.jpg','wb').write(fr(t))
    go(f);c=min(6,len(ts));subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'{d}/_t%02d.jpg','-vf',f'scale=400:-1,tile={c}x{-(-len(ts)//c)}','-frames:v','1',f'{d}/test.jpg'],check=True)
    for x in glob.glob(f'{d}/_t*.jpg'):os.remove(x)
elif mode=='part':
    a,z,o=int(sys.argv[3]),int(sys.argv[4]),sys.argv[5]
    e=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-c:v','libx264','-crf','18','-preset','veryfast','-pix_fmt','yuv420p',o],stdin=subprocess.PIPE)
    def f(fr):
        for i in range(a,z):e.stdin.write(fr(i/30))
    go(f);e.stdin.close();sys.exit(e.wait())
else:
    N=int(T['total']*30);h=N//2;ps=[subprocess.Popen([sys.executable,__file__,d,'part',str(a),str(z),f'{d}/_p{i}.mp4']) for i,(a,z) in enumerate([(0,h),(h,N)])]
    assert not any([q.wait() for q in ps]);open(f'{d}/_l.txt','w').write("file _p0.mp4\nfile _p1.mp4\n")
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-i',f'{d}/_l.txt','-i',f'{d}/mix.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-af','loudnorm=I=-14:TP=-1.5','-ar','48000','-movflags','+faststart','-shortest',sys.argv[3]],check=True)
    for x in glob.glob(f'{d}/_*'):os.remove(x)
    subprocess.run(['ffprobe','-v','error','-show_entries','stream=codec_name,width,height,duration','-of','csv',sys.argv[3]])
