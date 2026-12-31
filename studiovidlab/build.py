import re
s=open('main.js').read();a=s.index("/*SHOTS*/");b=s.index("/* frame */");open('main.js','w').write(s[:a]+"/*SHOTS*/\n"+open('shots.js').read()+s[b:])
