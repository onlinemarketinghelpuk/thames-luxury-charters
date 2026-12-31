"""The river under Home 5's closing photograph: the same fireworks, turned over and broken up by small waves. Two versions, so that the footer can fade between them and the water moves.
Run once; writes site/img/river5-a.webp and river5-b.webp."""
import os
import numpy as np
from PIL import Image,ImageFilter
I=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'site','img')
LINE=.745   # where the photograph is cut and the water begins (css: .end5>img)
p=Image.open(f'{I}/photo/sliderimages-42-tlc-nye-25-511-of-574-1600.webp').convert('RGB'); W,H=1600,round(1067*LINE)
a=np.asarray(p.crop((0,0,W,H)).filter(ImageFilter.GaussianBlur(1.6))).astype(float)[::-1]/255
y,x=np.mgrid[0:H,0:W]; deep=y/H
night=np.array([0x1f,0x0d,0x40])/255
for name,seed in (('a',5),('b',11)):
    r=np.random.default_rng(seed)
    def noise(cx,cy):   # smooth noise, long from side to side and short from top to bottom, like waves seen from the bank
        n=Image.fromarray((r.random((H//cy+3,W//cx+3))*255).astype('uint8')).resize((W,H),Image.BICUBIC); return np.asarray(n)/127.5-1
    n=noise(90,5)*.6+noise(38,3)*.4; m=noise(150,11); s=np.where(deep<.05,deep/.05,1)
    sy=np.clip(y+(n*(10+64*deep)+m*26*deep)*s,0,H-1).astype(int); sx=np.clip(x+(n*(5+16*deep)+m*12)*s,0,W-1).astype(int)
    w=a[sy,sx]; g=(w@[.25,.62,.13])[...,None]; w=np.clip(g+(w-g)*1.35,0,1.2)*[.86,.5,1]   # the white heart of the fireworks turns violet in the river
    crest=np.clip(n*1.5+m*.5,-1,1)[...,None]; k=(.60*(1-deep)**.8)[...,None]; o=night*(1-.45*deep[...,None])+w*k*(.72+.5*crest)
    l=(o@[.25,.62,.13])[...,None]; o*=np.minimum(1,.20/np.maximum(l,1e-6))**.85   # never so light that the words on it are hard to read
    f=f'{I}/river5-{name}.webp'; Image.fromarray((np.clip(o,0,1)*255).round().astype('uint8')).filter(ImageFilter.GaussianBlur(.6)).save(f,quality=68,method=6); print(name,os.path.getsize(f)//1024,'KB')
