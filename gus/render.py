import sys,os
V=os.environ.get('V','index')
import sys,time,base64,subprocess,os
from playwright.sync_api import sync_playwright
port=sys.argv[1];ids=[int(x) for x in sys.argv[2].split(',')]
srv=subprocess.Popen(['python3','-m','http.server',port,'--bind','127.0.0.1'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7);SC=V+'/sc';os.makedirs(SC,exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport={'width':1080,'height':1920})
    g.goto(f'http://127.0.0.1:{port}/{V}.html');g.wait_for_function('window.ready',timeout=90000);S=g.evaluate('SH')
    for s in S:
        if s['id'] not in ids: continue
        a,z=round(s['a']*30),round(s['b']*30);t0=time.time();tmp=f"{SC}/{s['id']:02d}.tmp.mp4"
        f=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p','-r','30',tmp],stdin=subprocess.PIPE)
        for n in range(a,z):
            d=g.evaluate("t=>{frame(t);return document.getElementById('o').toDataURL('image/jpeg',.92)}",(n+.01)/30);f.stdin.write(base64.b64decode(d.split(',')[1]))
        f.stdin.close()
        if f.wait()==0: os.rename(tmp,f"{SC}/{s['id']:02d}.mp4")
        print(s['id'],z-a,round(time.time()-t0),flush=True)
srv.kill()
