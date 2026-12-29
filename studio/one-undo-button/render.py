import sys,time,base64,subprocess
from playwright.sync_api import sync_playwright
k,a,z=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3]);port=9100+k
srv=subprocess.Popen(['python3','-m','http.server',str(port),'--bind','127.0.0.1'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport={'width':1080,'height':1920})
    g.goto(f'http://127.0.0.1:{port}/index.html');g.wait_for_function('window.ready',timeout=60000)
    f=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','15','-pix_fmt','yuv420p',f'seg{k}.mp4'],stdin=subprocess.PIPE)
    for n in range(a,z):
        d=g.evaluate("t=>{frame(t);return document.getElementById('o').toDataURL('image/jpeg',.94)}",(n+.01)/30);f.stdin.write(base64.b64decode(d.split(',')[1]))
        if n%50==0:print(k,n-a,z-a,flush=True)
    f.stdin.close();print('done',k,f.wait(),flush=True)
srv.kill()
