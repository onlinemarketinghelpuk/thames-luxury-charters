"""Home 4's map: the same map of London as Home 2 (bake.py), in Home 4's indigo and river blue. Run once after bake.py; writes site/img/thames/blue-1600.webp and blue-3200.webp."""
import json,os
import numpy as np
from PIL import Image
D=os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))),'site','img','thames'); m=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'tiles.json')))
W=3200; k=W/m['w']; im=Image.open(f'{D}/base.webp').convert('RGB').resize((W,round(m['h']*k)),Image.LANCZOS)
for t in m['tiles']:   # the detailed tiles along the river are sharper than the base
    x,y=map(int,t.split('-')); p=Image.open(f'{D}/{t}.webp').convert('RGB'); a,b=round(x*1024*k),round(y*1024*k); s=1024*k/p.width; im.paste(p.resize((round((x+1)*1024*k)-a if p.width>=1024 else round(p.width*s),round(p.height*s)),Image.LANCZOS),(a,b))
a=np.asarray(im).astype(float)/255; l=a@[.3,.59,.11]
stops=[(0,'0d0d33'),(.16,'1b1b4b'),(.3,'2b2d63'),(.46,'485691'),(.6,'6b8ac4'),(.74,'86b7ec'),(.86,'b4d6f7'),(1,'ffffff')]; X=[s for s,_ in stops]; C=[[int(c[i:i+2],16) for i in(0,2,4)] for _,c in stops]
o=Image.fromarray(np.stack([np.interp(l,X,[c[i] for c in C]) for i in range(3)],-1).round().astype('uint8'))
for w in (3200,1600): f=f'{D}/blue-{w}.webp'; (o if w==W else o.resize((w,round(o.height*w/W)),Image.LANCZOS)).save(f,quality=74,method=6); print(w,os.path.getsize(f)//1024,'KB')
