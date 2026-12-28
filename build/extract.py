"""Turns saved copies of the current site's pages into clean content blocks (content.json).
usage: python extract.py <folder with map.json and pages/>"""
import json,re,sys,os,collections
from urllib.parse import urlsplit
from bs4 import BeautifulSoup as B, NavigableString
SRC=sys.argv[1]; OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'content.json')
LIVE='https://www.thamesluxurycharters.co.uk'
M=json.load(open(f'{SRC}/map.json'))
GONE={'/why-tlc/':'/about-tlc/','/bespoke-services/':'/your-event/'}
REDIR=dict(GONE)
for c in M:
    if '301' in c[13] or (c[11] in('Keep','Refresh') and c[12]!=c[2]):
        REDIR[c[2]]=GONE.get(c[12],c[12])
FIX={ # links on the current site that already return 404 (or are broken CMS shortcodes)
 '/about-tlc/meet-the-team/':'/about-tlc/','/why-tlc/team/':'/about-tlc/',
 '/charters/personal/seasonal/christmas-celebrations/':'/charters/corporate/company-events/christmas-events/',
 '/charters/corporate/company-events/christmas-party-boat/':'/charters/corporate/company-events/christmas-events/',
 '/charters/personal/seasonal/halloween-on-the-thames/':'/events/villains-voyage-halloween/',
 '/charters/personal/seasonal/summer-party-boat/':'/charters/corporate/company-events/summer-party-boat/',
 '/index.php/charters/corporate/filming-pr/product-launches-pr-events/':'/charters/corporate/filming-pr/product-launches-pr-events/',
 '/about-tlc/2019-christmas-countdown/':'/charters/corporate/company-events/christmas-events/'}
KEEP=[c for c in M if c[11] in('Keep','Refresh') and c[2] not in GONE and not c[2].endswith('.pdf')]
LIVEPATHS={c[12] for c in KEEP}
dead=collections.defaultdict(set)
def asset(u):
    u=u.strip().strip('\'"')
    if u.startswith('//'): return 'https:'+u
    if re.match(r'https?:',u): return u
    return LIVE+'/'+u.lstrip('/')
def link(h,page):
    h=h.strip()
    if h.startswith(('mailto:','tel:')): return h
    if h.startswith('#'): return h
    if h.startswith('javascript'): return '/contact/'
    h=re.sub(r'^https?://(www\.)?thamesluxurycharters\.co\.uk','',h) or '/'
    if re.match(r'https?:|//',h): return h
    if 'assets/' in h: return asset(h)
    if 'sitetree_link' in h: return '/contact/'
    s=urlsplit(h); p='/'+s.path.lstrip('/'); 
    if not p.endswith('/'): p+='/'
    p=FIX.get(p,p); p=REDIR.get(p,p); p=GONE.get(p,p)
    if p not in LIVEPATHS: dead[p].add(page); return None
    if p=='/charters/' and s.fragment in('corporate','celebrations'): return '/charters/'+{'corporate':'corporate/','celebrations':'personal/'}[s.fragment]
    return p+('#'+s.fragment if s.fragment else '')   # internal utm tags dropped on purpose
OK={'p','h2','h3','h4','ul','ol','li','a','strong','em','table','thead','tbody','tr','th','td','img','iframe','br','hr','blockquote','sup'}
def rich(el,page):
    el=B(str(el),'lxml').body
    KEEPID={a['name'] for a in el.select('a[name]')}
    for x in el.select('script,style,svg,form,.gallery,.featured-service__anchor'): x.decompose()
    for b in el.select('.btn'):
        b.attrs={'class':['__btn']}
    for b in list(el.select('.button-icon, a.btn, a.cta__btn')):
        t=b.get_text(' ',strip=True); a=b.find_parent('a')
        n=el.find_all and B('','lxml').new_tag('a'); n.string=t; n['class']='btn'
        if a is not None: n['href']=a.get('href','/contact/'); a.replace_with(n)
        else: n['href']='/contact/'; b.replace_with(n)
    for t in list(el.find_all(True)):
        if t.name is None or t.decomposed: continue
        if t.name=='b': t.name='strong'
        if t.name=='i': t.name='em'
        if t.name in('h1',): t.name='h2'
        if t.name in('h5','h6'): t.name='p'
        if t.name=='img':
            s=t.get('src','')
            if 'SPLITTER' in s or not s: t.decompose(); continue
            alt=t.get('alt','').strip()
            if re.match(r'^(\d+|ChatGPT.*|IMG.*|.*\.(jpg|png))$',alt,re.I): alt=''
            t.attrs={'src':asset(s),'alt':alt,'loading':'lazy'}; continue
        if t.name=='iframe':
            s=t.get('src',''); 
            if s.startswith('//'): s='https:'+s
            ti='Map' if 'maps' in s else '3D tour' if 'matterport' in s else 'Video'
            t.attrs={'src':s,'title':ti,'loading':'lazy','allowfullscreen':''}; continue
        if t.name=='a':
            if not t.get('href'):
                n=t.get('name'); q=t.find_parent(['h1','h2','h3','h4','p'])
                if n and n!='tour' and q is not None: q['id']=n   # keep on-page anchors
                t.unwrap(); continue
            h=link(t['href'],page); c=t.get('class')
            if not h or (not t.get_text(strip=True) and not t.find('img')): t.unwrap(); continue
            t.attrs={'href':h}
            if c and 'btn' in c: t['class']='btn'
            continue
        if t.name not in OK: t.unwrap(); continue
        t.attrs={k:v for k,v in t.attrs.items() if k in('colspan','rowspan','scope') or (k=='id' and v in KEEPID)}
    for t in list(el.find_all(['p','h2','h3','h4','li','ul','strong','em'])):
        if not t.decomposed and not t.get_text(strip=True).strip('\u200b\xa0 ') and not t.find(['img','iframe']): t.decompose()
    # stray text / inline runs directly under root become paragraphs
    for f in list(el.find_all('iframe')):          # video or map: must not sit inside a paragraph
        q=f.find_parent(['p','h2','h3','h4'])
        if q is not None:
            q.insert_before(f.extract())
            if not q.get_text(strip=True) and not q.find('img'): q.decompose()
    out=[];run=[]
    BL={'p','h2','h3','h4','ul','ol','table','hr','blockquote','iframe'}
    def flush():
        s=''.join(run).strip(); run.clear()
        s=re.sub(r'^(<br/>\s*)+|(\s*<br/>)+$','',s)
        if B(s,'lxml').get_text(strip=True) or '<img' in s: out.append(f'<p>{s}</p>')
    for k in list(el.children):
        if getattr(k,'name',None) in BL: flush(); out.append(str(k))
        else: run.append(str(k))
    flush()
    h=re.sub(r'\s+',' ','\n'.join(out)).replace('\xa0',' ')
    h=re.sub(r'(<table>.*?</table>)',r'<div class="table">\1</div>',h)
    return re.sub(r'(<iframe[^>]*></iframe>)',r'<div class="embed">\1</div>',h)
def bg(e):
    m=re.search(r'url\(([^)]+)\)',e.get('style','')) if e is not None else None
    u=m.group(1).strip('\'" ') if m else ''
    return asset(u) if u else ''
def T(e): return re.sub(r'\s+',' ',e.get_text(' ',strip=True)) if e is not None else ''
def card(e,page):
    a=e.select_one('a[href]'); h=e.select_one('h3'); im=e.select_one('[style*=url]')
    p=[x for x in e.select('p') if 'read-more' not in x.get('class',[]) and T(x) and T(x)!='Read more']
    return dict(title=T(h),href=(link(a['href'],page) if a else None) or '/contact/',img=bg(im) or (asset(e.img['src']) if e.img else ''),text=' '.join(T(x) for x in p))
pages=[];loss=[]
W=lambda s: re.findall(r"[a-z0-9£']+",s.lower().replace('’',"'"))
for c in KEEP:
    path=c[12]; raw=open(f'{SRC}/pages/{c[0]}.html',encoding='utf8').read(); d=B(raw,'lxml')
    for x in d.select('script,style,noscript,svg'): x.decompose()
    cls=d.body['class'][0]; meta=lambda n:(d.select_one(f'meta[name={n}]') or {}).get('content','')
    P=dict(path=path,old=c[2],cls=cls,section=c[4],type=c[5],decision=c[11],note=c[15],lastmod=c[6],title=T(d.title),desc=meta('description').strip())
    ban=d.select_one('.banner-wrap,.banner__wrap'); hero=[]
    for x in d.select('.bannercarousel__item,.banner[style],.banner__image[style],.newsarticle__image'):
        u=bg(x)
        if u and u not in hero: hero.append(u)
    if ban is not None:
        for im in ban.select('.banner img'): 
            u=asset(im.get('src','')); 
            if 'hotspot' not in u and u not in hero: hero.append(u)
    P['h1']=T(d.select_one('.banner__content h1,h1.curve-title')) or T(d.select_one('h1')) or P['title'].split('|')[0].strip(); P['hero']=hero
    P['video']=next((a['href'] for a in (ban.select('a[href*=youtube]') if ban is not None else [])),'')
    for x in d.select('header.header,.header-wrap,footer,.footer__copy,.river,.content__bottom,.latest-news,.navdrop'): x.decompose()
    ref=B(str(d.body),'lxml')
    for x in ref.select('.banner__content,.bannercarousel__content,.gallery,.testimonials__quote-short,.newsfilter,.newsarticle__share,.newspage__nav-wrap,.contact-form,.success-message,.imgcontent-index,.boatsintro,.cta__wrap,.read-more,.ctabuttons-heading,.banner-small-wrapper'): x.decompose()
    P['blocks']=[]
    add=lambda k,v: v and P['blocks'].append({'k':k,'v':v})
    x=d.select_one('.banner-content__bottom'); 
    if x is not None: add('tour',rich(x,path))
    if cls=='ss-newspage':
        a=d.select_one('.newsarticle__content'); h=a.select_one('h1,h2')
        P['date']=T(d.select_one('.newsarticle__date')); P['h1']=T(h)
        ht=T(h); h.decompose(); add('rich',rich(a,path))
        P['cats']=[]
    elif cls=='ss-newslistpage': P['h1']='Latest news'
    else:
        x=d.select_one('.boat-specs')
        if x is not None: add('specs',[dict(label=T(i.h3),n=T(i.select_one('.boat-specs__content'))) for i in x.select('.boat-specs__item')])
        done=set()
        for t in d.select('.typ'):
            if any(id(p) in done for p in t.parents): continue
            if t.find_parent(class_=re.compile(r'testimonials|card-item|featured__item|banner|related-pages|carousel|boatsintro|contact-form|success|gallery')): continue
            if t.find_parent(class_='featured-services') is not None or t.find_parent(class_='imgcontent') is not None: continue
            done.add(id(t)); add('rich',rich(t,path))
        fs=d.select_one('.featured-services')
        if fs is not None:
            g=None;G=[]
            for k in fs.find_all(recursive=False):
                kc=k.get('class',[])
                if 'featured-service__content' in kc:
                    h=k.select_one('h1,h2'); a=h.a if h is not None and h.a else None
                    an=k.select_one('.featured-service__anchor'); g=dict(id=(an or {}).get('id',''),title=T(h),href=link(a['href'],path) if a else None,imgs=[],cards=[])
                    if h is not None: h.decompose()
                    g['html']=rich(k,path); G.append(g)
                elif g is None: g=dict(title='',href=None,imgs=[],cards=[],html=''); G.append(g)
                if 'carousel-slider' in kc: g['imgs']+=[bg(z) for z in k.select('[style*=url]') if bg(z)]
                if 'cards' in kc: g['cards']+=[z for z in (card(z,path) for z in k.select('.card-container')) if z['title']]
            add('groups',G)
        add('steps',[dict(html=rich(z.select_one('.imgcontent-content__container') ,path).replace(f'<p>{T(z.select_one(".imgcontent-index"))}</p>','') ,img=asset(z.img['src']) if z.img else bg(z.select_one('[style*=url]'))) for z in d.select('.imgcontent-container')])
        add('featured',[card(z,path) for z in d.select('.featured__item')])
        gal=[asset(z['href']) for z in d.select('.gallery a[href*=assets]')]
        gal+=[u for z in d.select('.galleryimages__image') for u in [bg(z) or (asset(z.img['src']) if z.img else '')] if u]
        add('gallery',list(dict.fromkeys(gal)))
        q=[];s=set()
        for z in d.select('.testimonials__item'):
            t=T(z.select_one('.testimonials__quote')); 
            if t and t not in s: s.add(t); q.append(dict(q=[T(p) for p in z.select('.testimonials__quote p') if T(p)] or [t],n=T(z.select_one('.testimonials__name'))))
        add('quotes',q)
    add('related',[card(z,path) for z in d.select('.related-pages .card-container')])
    if cls=='ss-newslistpage':
        P['list']=[dict(href=z.a['href'],date=T(z.select_one('.newslist__date')),img=bg(z.select_one('.newslist__image')),title=T(z.select_one('.newslist__title')),text=T(z.select_one('.newslist__summary'))) for z in d.select('.newslist__item')]
    if cls=='ss-contactpage': P['form']=True
    out=collections.Counter(W(B(json.dumps(P,ensure_ascii=False).replace('\\"','"').replace('\\n',' '),'lxml').get_text(' ')+' '+P['title']))
    rw=collections.Counter(W(T(ref.body))); miss=rw-out
    lost=[w for w in miss if out[w]==0]
    loss.append((sum(miss.values()),sum(rw.values()),path,lost[:14]))
    pages.append(P)
json.dump(dict(pages=pages,redirects=REDIR,gone=[c[2] for c in M if '410' in c[11]],map=[[c[2],c[4],c[5],c[11],c[12],c[15]] for c in M]),open(OUT,'w',encoding='utf8'),ensure_ascii=False,indent=1)
print(len(pages),collections.Counter(p['cls'] for p in pages))
print('words in source',sum(l[1] for l in loss)); print('pages with words fully missing:')
for l in sorted(loss,key=lambda l:-len(l[3]))[:25]:
    if l[3]: print(l)
print('no hero',[p['path'] for p in pages if not p['hero']]); print('dead links dropped',{k:len(v) for k,v in dead.items()})
for p in pages:
    if p['cls']=='ss-servicelistpage': print(p['path'],[b['k'] for b in p['blocks']])

# ---------- each news post's own thumbnail, taken from the links that point to it ----------
import glob as _g,collections as _c
_m=_c.defaultdict(list)
for _f in _g.glob(os.path.join(sys.argv[1],'pages','*.html')):
    for _a in B(open(_f,encoding='utf8').read(),'lxml').select('a[href*="/news/"]'):
        _h=_a['href'].split('?')[0].replace('https://www.thamesluxurycharters.co.uk','')
        for _x in _a.select('img[src],[style*=url]'):
            _u=_x.get('src') or re.search(r"url\('?([^')]+)",_x['style'])[1]
            if '/Uploads/' in _u: _m[_h].append('https://www.thamesluxurycharters.co.uk'+_u)
json.dump({k:sorted(set(v),key=lambda u:'/news/_resampled' not in u)[0] for k,v in _m.items()},open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'thumbs.json'),'w'),indent=1)
