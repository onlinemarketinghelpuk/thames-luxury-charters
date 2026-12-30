"""Draws the real Thames, from Putney to the Thames Barrier, for Home 2: OpenStreetMap streets, parks, river and every building at its height,
seen from the south at sunset. Output: site/img/thames/ (tiles of 1024 px at 2 m per px, and base.webp for the whole river).
The map data is about 200 MB, so it is not kept here: fetch.py downloads it again.   python build/map/fetch.py DIR ; python build/map/bake.py DIR"""
import json,sys,os,math,random,re,pickle
from multiprocessing import Pool
import numpy as np
from PIL import Image,ImageDraw,ImageFilter,ImageChops
X0,X1,Y0,Y1=-.232,.046,51.4565,51.5345; M=2.0; KX=111320*math.cos(math.radians(51.4865))/M; KY=111250/M
W,H=round((X1-X0)*KX),round((Y1-Y0)*KY); T=1024; SS=2; UP=1.25   # UP: metres of height drawn as metres north, right for a view tilted by about 51 degrees
HERE=os.path.dirname(os.path.abspath(__file__)); OUT=os.path.join(HERE,'..','..','site','img','thames')
px=lambda g:[((p['lon']-X0)*KX,(Y1-p['lat'])*KY) for p in g if p]
def rings(e):
    if e['type']=='way': return [px(e.get('geometry',[]))],[]
    out=[]
    for role in('outer','inner'):
        ways=[px(m['geometry']) for m in e['members'] if m.get('geometry') and m['role']==role]; done=[]
        while ways:
            r=ways.pop()
            grew=True
            while grew and math.dist(r[0],r[-1])>.01:
                grew=False
                for i,w in enumerate(ways):
                    for q in(w,w[::-1]):
                        if math.dist(r[-1],q[0])<.01: r=r+q[1:]; ways.pop(i); grew=True; break
                    if grew: break
            done.append(r)
        out.append(done)
    return out
def num(s):
    m=re.search(r'\d+(?:[.,]\d+)?',s or ''); return float(m[0].replace(',','.')) if m else 0
def load(d):
    seen=set(); G=[]; B=[]
    for i in range(16):
        for k in'gb':
            for e in json.load(open(f'{d}/{k}{i}.json',encoding='utf8'))['elements']:
                if(e['type'],e['id'])in seen: continue
                seen.add((e['type'],e['id'])); t=e.get('tags',{})
                if k=='b':
                    if t.get('location')=='underground' or t.get('building')=='roof' and 'height' not in t: continue
                    o,n=rings(e); lv=num(t.get('building:levels','')); h=num(t.get('height','')) or lv*3.2+(1.5 if lv else 0)
                    part=t.get('building:part','no')!='no'; sh=t.get('roof:shape',''); rr=num(t.get('roof:height',''));
                    if part and(sh=='skillion' and rr>150 or e['id']==666126950): continue   # the glass sides of the Shard: its pyramid is drawn instead
                    lo=num(t.get('min_height','')) or num(t.get('building:min_level',''))*3.2
                    for r in o:
                        if len(r)<4: continue
                        a=abs(sum(p[0]*q[1]-q[0]*p[1] for p,q in zip(r,r[1:]+r[:1])))/2*M*M
                        if h>20 and all(abs(x-(.232-.1196)*KX)<26 and abs(y-(51.5345-51.5033)*KY)<48 for x,y in r): continue   # the London Eye is drawn as a wheel below
                        if a<(5 if part and h>30 else 25): continue
                        rh=h or(4 if a<45 else 8.5 if a<260 else 13 if a<2500 else 11)
                        if t.get('name')=='The Shard': rh=12
                        B.append((r,rh,min(lo,rh),part,2 if sh in('dome','onion') else 1 if sh in('pyramidal','cone','spire') else 0,num(t.get('roof:height','')),t.get('building','')in('church','cathedral','palace') or 'historic' in t))
                else: G.append((e['type'],t,rings(e)))
    return G,B
def kind(t):
    n,l,u,h,m=(t.get(k) for k in('natural','leisure','landuse','highway','man_made'))
    if t.get('tunnel')in('yes','building_passage') or t.get('covered')=='yes': return None
    if m=='bridge': return'bridge'
    if m=='pier': return'pier'
    if n=='water' or t.get('waterway')=='dock': return'water'
    if n in('wood','scrub') or u=='forest': return'wood'
    if l in('park','garden','pitch','golf_course','nature_reserve') or u in('grass','cemetery','recreation_ground','meadow'): return'park' if l!='pitch' else'pitch'
    if t.get('railway'): return'rail'
    return h
def world(d):
    G,B=load(d); g=[]
    for ty,t,(o,n) in G:
        k=kind(t)
        if not k: continue
        line=k in('rail','motorway','trunk','primary','secondary','tertiary','residential','unclassified')
        for i,r in enumerate(o+n):
            if len(r)>1: xs=[p[0] for p in r]; ys=[p[1] for p in r]; g.append((k,r,line,i>=len(o),t.get('bridge')not in(None,'no'),(min(xs),min(ys),max(xs),max(ys))))
    b=[]
    for r,h,lo,part,cone,rh,old in B:
        xs=[p[0] for p in r]; ys=[p[1] for p in r]; b.append((r,h,lo,part,cone,rh,old,(min(xs),min(ys),max(xs),max(ys))))
    # north first, so that nearer buildings cover further ones. Raised parts are drawn right after the building they stand on
    grid={}
    for x in b:
        if x[3]: continue
        q=x[7]
        for i in range(int(q[0])//64,int(q[2])//64+1):
            for j in range(int(q[1])//64,int(q[3])//64+1): grid.setdefault((i,j),[]).append(q)
    def key(x):
        q=x[7]
        if not x[3]: return q[3],0,0,0
        cx,cy=(q[0]+q[2])/2,(q[1]+q[3])/2; u=[z[3] for z in grid.get((int(cx)//64,int(cy)//64),[]) if z[0]<=cx<=z[2] and z[1]<=cy<=z[3]]
        return max(u+[q[3]]),1,x[2],q[3]
    b.sort(key=key)
    return g,b
mix=lambda a,b,t: tuple(round(x+(y-x)*max(0,min(1,t))) for x,y in zip(a,b))
LANDC=(52,30,84); PARK=(58,62,92); WOOD=(46,54,82); PITCH=(70,74,104)
WIDE=dict(motorway=22,trunk=17,primary=15,secondary=12,tertiary=10,residential=6.5,unclassified=6.5,rail=5)
def tile(job):
    cx,cy,g,b=job; pad=40; S=SS; w=T+2*pad; ox,oy=cx*T-pad,cy*T-pad
    hit=lambda q,m=0: q[2]+m>=ox and q[0]-m<=ox+w and q[3]+m>=oy and q[1]-m<=oy+w+200
    P=lambda r,dy=0,dx=0:[((x-ox+dx)*S,(y-oy-dy)*S) for x,y in r]
    im=Image.new('RGB',(w*S,w*S),LANDC); d=ImageDraw.Draw(im); g=[x for x in g if hit(x[5],12)]; b=[x for x in b if hit(x[7],260)]
    for k,c in(('park',PARK),('pitch',PITCH),('wood',WOOD)):
        for x in g:
            if x[0]==k and not x[3]: d.polygon(P(x[1]),fill=c)
    rnd=random.Random(cx*31+cy)
    def roads(on):
        for col,add in(((74,48,110),3),((134,92,142),0)):
            for x in g:
                if x[2] and x[4]==on and (x[0]!='rail' or not add):
                    ww=WIDE[x[0]]/M*S; cc=(92,68,116) if x[0]=='rail' else mix(col,(238,176,150),(WIDE[x[0]]-6)/26) if not add else col
                    d.line(P(x[1]),fill=cc,width=max(1,round(ww+add*(3 if on else 1))),joint='curve')
    roads(False)
    # the river: pink sunset light, darker towards the south bank
    m=Image.new('L',im.size,0); e=ImageDraw.Draw(m)
    for x in g:
        if x[0]=='water': e.polygon(P(x[1]),fill=0 if x[3] else 255)
    yy,xx=np.mgrid[0:w*S:2,0:w*S:2]; X=xx/S+ox; Y=yy/S+oy
    n=(np.sin(X*.021+Y*.05)+np.sin(X*.047-Y*.031+2)+np.sin(X*.011+Y*.017+np.sin(X*.009)*2))/3; f=np.clip(.5+.5*np.sin(X*.0013-.6)+n*.1,0,1)[...,None]
    riv=Image.fromarray((np.array([231,160,160])*(1-f)+np.array([250,193,160])*f+n[...,None]*7).clip(0,255).astype('uint8')).resize(im.size)
    im.paste(Image.new('RGB',im.size,(33,16,58)),(0,-3*S),m); im.paste(riv,(0,0),m)
    edge=ImageChops.subtract(m.filter(ImageFilter.GaussianBlur(5*S)),ImageChops.invert(m)); inner=ImageChops.multiply(ImageChops.invert(m.filter(ImageFilter.GaussianBlur(6*S))),m); im.paste(Image.new('RGB',im.size,(128,70,120)),(0,0),inner.point(lambda v:int(v*.8)))
    d=ImageDraw.Draw(im)
    for x in g:
        if x[0]=='pier': (d.line(P(x[1]),fill=(96,60,104),width=5) if math.dist(x[1][0],x[1][-1])>.01 else d.polygon(P(x[1]),fill=(96,60,104)))
    # bridges throw a shadow on the water, then carry their road
    sh=Image.new('L',im.size,0); s=ImageDraw.Draw(sh)
    for x in g:
        if x[0]=='bridge': s.polygon(P(x[1],-7),fill=120)
    im.paste(Image.new('RGB',im.size,(70,30,84)),(0,0),sh.filter(ImageFilter.GaussianBlur(2))); d=ImageDraw.Draw(im)
    for x in g:
        if x[0]=='bridge': d.polygon(P(x[1],-2.5),fill=(110,72,118)); d.polygon(P(x[1]),fill=(214,156,152))
    roads(True)
    # evening shadows fall to the east
    sh=Image.new('L',im.size,0); s=ImageDraw.Draw(sh)
    for r,h,lo,part,cone,rh,old,q in b:
        if lo>3: continue
        a=min(h,120)*.62/M; k=P(r); z=P(r,-a*.25,a); s.polygon(z,fill=135)
        for i in range(len(k)-1): s.polygon([k[i],k[i+1],z[i+1],z[i]],fill=135)
    im.paste(Image.new('RGB',im.size,(24,10,48)),(0,0),sh.filter(ImageFilter.GaussianBlur(1.2))); d=ImageDraw.Draw(im)
    for r,h,lo,part,cone,rh,old,q in b:
        u=h*UP/M; l=lo*UP/M; t=min(1,(h/70)**.7); roof=mix((112,76,132),(255,200,164),t*.95+(.18 if old else 0)); j=((q[0]*7.3+q[1]*3.1)%1-.5)*.16; roof=mix(roof,(255,214,184) if j>0 else(60,34,92),abs(j)); 
        area=sum(p[0]*z[1]-z[0]*p[1] for p,z in zip(r,r[1:]))
        base=P(r,l); body=u-(rh*UP/M if cone and rh else 0) if cone else u; top=P(r,max(l,body))
        for i in range(len(r)-1):
            (x1,y1),(x2,y2)=r[i],r[i+1]; dx,dy=x2-x1,y2-y1; L=math.hypot(dx,dy) or 1; nx,ny=(dy/L,-dx/L) if area>0 else(-dy/L,dx/L)
            if ny<=.02 and body==l: continue
            if ny<=0: continue
            west=max(0,-nx); wall=mix((58,32,90),(236,138,120),west*.75+t*.12)   # the sun is low in the west
            d.polygon([base[i],base[i+1],top[i+1],top[i]],fill=wall)
            if (h-lo)>16 and L*M>9:   # lit windows
                for _ in range(min(60,int((h-lo)*L*M/170))):
                    f=rnd.random(); v=rnd.random()*.9; X=(x1+dx*f-ox)*S; Yb=(y1+dy*f-oy-(l+(body-l)*v))*S; d.rectangle([X,Yb,X+1.2,Yb+1.2],fill=(255,214,140))
        if cone==2:   # a dome: rings that close towards the top
            ax=sum(p[0] for p in r[:-1])/(len(r)-1); ay=sum(p[1] for p in r[:-1])/(len(r)-1); hd=u-max(l,body)
            for k in range(7):
                a=k/7*math.pi/2; c=math.cos(a); z=max(l,body)+hd*math.sin(a); d.polygon([((ax+(x-ax)*c-ox)*S,(ay+(y-ay)*c-oy-z)*S) for x,y in r],fill=mix((120,96,140),(255,214,186),k/6))
        elif cone:
            ax=sum(p[0] for p in r[:-1])/(len(r)-1); ay=sum(p[1] for p in r[:-1])/(len(r)-1); ap=((ax-ox)*S,(ay-oy-u)*S)
            for i in sorted(range(len(r)-1),key=lambda i:r[i][1]+r[i+1][1]):
                dx=r[i+1][0]-r[i][0]; dy=r[i+1][1]-r[i][1]; west=(-dy if area>0 else dy)/(math.hypot(dx,dy) or 1); d.polygon([top[i],top[i+1],ap],fill=mix(roof,(255,190,150) if west>0 else(74,44,104),abs(west)*.6))
        else: d.polygon(top,fill=roof)
    # two landmarks that are not buildings in the data: the chains of Tower Bridge and the London Eye
    Q=lambda lon,lat,h=0:(((lon-X0)*KX-ox)*S,((Y1-lat)*KY-oy-h*UP/M)*S)
    for (a,ha),(c,hc) in((((-.07495,51.50607),44),((-.07437,51.50692),12)),(((-.07580,51.50488),44),((-.07640,51.50402),12))):
        for off in(-.00011,.00011):
            pts=[Q(a[0]+(c[0]-a[0])*k/16+off,a[1]+(c[1]-a[1])*k/16,9+(ha-9)*(1-k/16)**2+(hc-9)*(k/16)**2) for k in range(17)]
            for k in range(0,17,2): d.line([pts[k],Q(a[0]+(c[0]-a[0])*k/16+off,a[1]+(c[1]-a[1])*k/16,9)],fill=(168,196,222),width=1)
            d.line(pts,fill=(206,228,244),width=3,joint='curve')
    ring=[Q(-.1196+60*math.cos(a)*.30/69305,51.5033+60*math.cos(a)*.954/111250,70+60*math.sin(a)) for a in np.linspace(0,2*math.pi,49)]; hub=Q(-.1196,51.5033,70)
    for a in(-14,14): d.line([hub,Q(-.1196+34/69305,51.5033+a/111250,0)],fill=(236,226,240),width=3)
    for q in ring[::3]: d.line([hub,q],fill=(190,170,205),width=1)
    d.line(ring,fill=(255,244,240),width=4,joint='curve')
    for q in ring[::2]: d.ellipse([q[0]-2.4,q[1]-2.4,q[0]+2.4,q[1]+2.4],fill=(255,226,190))
    # street lamps
    for x in g:
        if x[2] and x[0] in('trunk','primary','secondary','motorway'):
            r=x[1]; acc=0
            for a,c in zip(r,r[1:]):
                L=math.dist(a,c); 
                while acc<L:
                    f=acc/L if L else 0; X=(a[0]+(c[0]-a[0])*f-ox)*S; Yb=(a[1]+(c[1]-a[1])*f-oy)*S; d.rectangle([X,Yb,X+1.4,Yb+1.4],fill=(255,206,140)); acc+=16
                acc-=L
    im=im.resize((w,w),Image.LANCZOS).crop((pad,pad,pad+T,pad+T)); im=im.crop((0,0,min(T,W-cx*T),min(T,H-cy*T)))
    im.save(f'{OUT}/_{cx}-{cy}.png'); return cx,cy
if __name__=='__main__':
    os.makedirs(OUT,exist_ok=True); only=sys.argv[2:]
    c=f'{sys.argv[1]}/world.pickle'   # read once, kept beside the downloaded data
    if not os.path.exists(c): pickle.dump(world(sys.argv[1]),open(c,'wb'))
    g,b=pickle.load(open(c,'rb')); print(W,H,len(g),len(b),flush=True)
    cells=[tuple(map(int,s.split('-'))) for s in only] or [(x,y) for x in range(math.ceil(W/T)) for y in range(math.ceil(H/T))]
    def jobs():
        for x,y in cells:
            q=(x*T-60,y*T-60,x*T+T+60,y*T+T+300); near=lambda z,m: z[2]+m>=q[0] and z[0]-m<=q[2] and z[3]+m>=q[1] and z[1]-m<=q[3]
            yield x,y,[z for z in g if near(z[5],12)],[z for z in b if near(z[7],200)]
    with Pool(4) as p:
        for c in p.imap_unordered(tile,jobs()): print(*c,end='  ',flush=True)
    print()
    # tiles for the web, and one small picture of the whole river
    if not only:
        full=Image.new('RGB',(W,H),LANDC)
        for x,y in cells: f=f'{OUT}/_{x}-{y}.png'; full.paste(Image.open(f),(x*T,y*T)); os.remove(f)
        full.resize((2400,round(2400*H/W)),Image.LANCZOS).save(f'{OUT}/base.webp',quality=74,method=6)
        way=json.load(open(f'{HERE}/route.json')); keep=[]
        for x,y in cells:
            if any(x*T-420<X<x*T+T+420 and y*T-560<Y<y*T+T+300 for X,Y in way): full.crop((x*T,y*T,min(W,x*T+T),min(H,y*T+T))).save(f'{OUT}/{x}-{y}.webp',quality=70,method=6); keep.append(f'{x}-{y}')
        json.dump(dict(w=W,h=H,tiles=keep),open(f'{HERE}/tiles.json','w')); print(len(keep),'tiles')
