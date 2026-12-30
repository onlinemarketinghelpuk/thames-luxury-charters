"""Light copies of TLC's own photographs for Homes 2 to 5: 1600 and 640 px wide WebP in site/img/photo/, fetched once and kept.
In WordPress the media library makes these sizes by itself."""
import os,re,io,urllib.request,concurrent.futures as f
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','site','img','photo'); SIZE={}
def name(u): return re.sub(r'[^a-z0-9]+','-',u.split('/Uploads/')[-1].replace('_resampled/ScaleWidthWyIxOTIwIl0/','').rsplit('.',1)[0].replace('thames-luxury-charters-','').lower()).strip('-')
def fetch(urls):
    from PIL import Image
    os.makedirs(OUT,exist_ok=True)
    def one(u):
        n=name(u)
        if os.path.exists(f'{OUT}/{n}-640.webp'): return
        d=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'map-build'}),timeout=60).read(); i=Image.open(io.BytesIO(d)).convert('RGB')
        for w in(1600,640):
            k=min(1,w/i.width); i.resize((round(i.width*k),round(i.height*k)),Image.LANCZOS).save(f'{OUT}/{n}-{w}.webp',quality=76 if w>640 else 72,method=5)
    with f.ThreadPoolExecutor(8) as p: list(p.map(one,urls))
def tag(html):
    """Every TLC photo in this piece of page gets its light copies. sizes comes from data-s on the image, or a third of the screen."""
    urls=set(re.findall(r'<img src="(https://www\.thamesluxurycharters\.co\.uk/assets/Uploads/[^"]+\.jpe?g)"',html)); fetch(urls)
    def r(m):
        n=name(m[1]); return f'<img src="../img/photo/{n}-1600.webp" srcset="../img/photo/{n}-640.webp 640w,../img/photo/{n}-1600.webp 1600w" sizes="@SIZES@"'
    return re.sub(r'<img src="(https://www\.thamesluxurycharters\.co\.uk/assets/Uploads/[^"]+\.jpe?g)"',r,html)
