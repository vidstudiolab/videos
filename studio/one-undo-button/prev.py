import os,sys,time,base64,io,subprocess,atexit,random
from playwright.sync_api import sync_playwright
from PIL import Image
port=random.randint(8300,8900);srv=subprocess.Popen(['python3','-m','http.server',str(port),'--bind','127.0.0.1'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);atexit.register(srv.kill);time.sleep(.6)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/opt/pw-browsers/chromium',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport={'width':1080,'height':1920})
    g.on('console',lambda m:print('LOG',m.text[:400]) if m.type in('error',) else None);g.on('pageerror',lambda e:(print('ERR',str(e)[:600],flush=True),srv.kill(),os._exit(1)))
    t0=time.time();g.goto(f'http://127.0.0.1:{port}/index.html');g.wait_for_function('window.ready',timeout=25000);print('load',round(time.time()-t0,1))
    sh=g.evaluate('SH');ims=[];t1=time.time()
    for x in sys.argv[2:]:
        if x[0]=='=':t=float(x[1:])
        else:
            i,u=x.split('@');s=sh[int(i)-1];t=s['a']+(s['b']-s['a'])*float(u)
        d=g.evaluate("t=>{frame(t);return document.getElementById('o').toDataURL('image/jpeg',.9)}",t);im=Image.open(io.BytesIO(base64.b64decode(d.split(',')[1])));ims.append(im.resize((360,640)) if len(sys.argv)>4 else im.resize((720,1280)))
    print('sec/frame',(time.time()-t1)/len(ims));w,h=ims[0].size;n=min(5,len(ims));S=Image.new('RGB',(w*n,h*((len(ims)+n-1)//n)))
    for k,im in enumerate(ims):S.paste(im,((k%n)*w,(k//n)*h))
    S.save(sys.argv[1],quality=88)
