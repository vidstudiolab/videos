import sys,os
V=os.environ.get('V','index')
import sys,time,base64,io
from playwright.sync_api import sync_playwright
from PIL import Image
import subprocess,atexit
srv=subprocess.Popen(['python3','-m','http.server','8123','--bind','127.0.0.1'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);atexit.register(srv.kill);time.sleep(.7)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport={'width':1080,'height':1920})
    g.on('console',lambda m:print('LOG',m.text) if m.type=='error' else None);g.on('pageerror',lambda e:print('ERR',e))
    g.goto(f'http://127.0.0.1:8123/{V}.html');g.wait_for_function('window.ready',timeout=60000)
    sh=g.evaluate('SH');sel=[x.split('@') for x in sys.argv[2:]]or[[str(s['id']),u] for s in sh for u in('.3','.8')]
    ims=[]
    for i,u in sel:
        s=[q for q in sh if q['id']==int(i)][0];t=s['a']+(s['b']-s['a'])*float(u);t0=time.time()
        d=g.evaluate("t=>{frame(t);return document.getElementById('o').toDataURL('image/jpeg',.9)}",t);im=Image.open(io.BytesIO(base64.b64decode(d.split(',')[1])));ims.append(im.resize((324,576)))
        if len(sel)<=3: im.save(f'full_{i}_{u}.jpg')
    print('sec/frame',time.time()-t0)
    n=min(7,len(ims));S=Image.new('RGB',(324*n,576*((len(ims)+n-1)//n)))
    for k,im in enumerate(ims):S.paste(im,((k%n)*324,(k//n)*576))
    S.save(sys.argv[1],quality=88)
