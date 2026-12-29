"""Builds ../site (static, ready for Vercel) from content.json using the 8 templates."""
import json,re,os,csv,math,shutil,html
HERE=os.path.dirname(os.path.abspath(__file__)); SITE=os.path.join(HERE,'..','site')
RAW=open(f'{HERE}/content.json',encoding='utf8').read()
for a,b in (('will be make for','will make for'),('upmost','utmost'),('completely unique celebrations wedding reception','a completely unique wedding reception'),('a unforgettable','an unforgettable')): RAW=RAW.replace(a,b)   # typos on the current site
RAW=re.sub(r'(/galleryimages/\d+/)_resampled/Fill[^/]+/',r'\1',RAW)   # full-size photos instead of 275px thumbnails
D=json.loads(RAW); PG=D['pages']; BY={p['path']:p for p in PG}
E=lambda s: html.escape(s or '',quote=True)
LIVE='https://www.thamesluxurycharters.co.uk'; UP=LIVE+'/assets/Uploads/'
TEL='+44 (0)20 7357 7751'; TELH='tel:+442073577751'
strip=lambda h: re.sub(r'\s+',' ',html.unescape(re.sub('<[^>]+>',' ',h))).strip()

# ---------- which template each page uses ----------
TPL={'home':'Home','hub':'Hub','service':'Service','boat':'Boat','general':'General','newslist':'News list','post':'News post','contact':'Contact'}
def tpl(p):
    c=p['cls']
    if p['path'].startswith('/events/'): return 'service'
    return {'ss-homepage':'home','ss-fleetpage':'hub','ss-servicelistpage':'hub','ss-servicepage':'service','ss-boatpage':'boat','ss-contentpage':'general','ss-bookingpage':'general','ss-newslistpage':'newslist','ss-newspage':'post','ss-contactpage':'contact'}[c]
for p in PG: p['tpl']=tpl(p)
block=lambda p,k: next((b['v'] for b in p['blocks'] if b['k']==k),None)
blocks=lambda p,k: [b['v'] for b in p['blocks'] if b['k']==k]
SHOUT={'/company/terms-and-conditions/':'Terms and conditions'}
for p in PG: p['h1']=SHOUT.get(p['path'],p['h1'])
BY['/events/villains-voyage-halloween/']['h1']='Villains Voyage: Halloween on the Thames'
# Pages that only had a still from the old banner video get one of TLC's own photos that suits the subject
G='galleryimages/'; HEROES={'/charters/corporate/':'sliderimages/37/thames-luxury-charters-mv-edwardian-boat-open-deck-dining-lunch-meeting.jpg','/charters/corporate/meeting-venues/liveries-associations-alumni/':'sliderimages/8/thames-luxury-charters-dixie-queen-paddle-steamer-lower-deck2.jpg','/charters/corporate/meeting-venues/unique-conference-venues-london/':G+'158/thames-luxury-charters-conference-corporate-boat-hire.jpg','/charters/corporate/company-events/summer-party-boat/':'sliderimages/41/thames-luxury-charters-mv-edwardian-boat-upper-open-deck-tower-bridge.jpg','/charters/corporate/company-events/company-anniversary-party-boat/':G+'223/thames-luxury-charters-dixie-queen-paddle-steamer-tower-bridge-sunset.jpg','/charters/personal/':G+'143/thames-luxury-charters-champagne-reception.jpg','/charters/river-thames-boat-hire/':G+'144/thames-luxury-charters-mv-edwardian-boat-sailing-fleet.jpg','/charters/catered-london-event-venues/':G+'142/thames-luxury-charters-foodbydish-canapes.jpg','/charters/themed-london-event-venues/':G+'143/thames-luxury-charters-casino-roulette-wheel.jpg','/charters/unique-london-event-venues/':G+'147/tlc-fine-dining.jpg','/charters/unique-london-party-venues/':G+'159/thames-luxury-charters-dixie-queen-paddle-steamer.jpg','/charters/weddings/unique-london-wedding-venues/':G+'148/thames-luxury-charters-wedding-reception-boats-couple-kiss.jpg','/your-event/viewings-tastings/':'sliderimages/10/thames-luxury-charters-ps-elizabethan-paddle-steamer-london-table-setting.jpg','/your-event/food-menus-drinks/':G+'142/thames-luxury-charters-foodbydish-buffet.jpg','/your-event/entertainment-styling-brochures/':G+'88/dixie-queen-live-band-dance-floor.jpg','/your-event/faq/':'sliderimages/10/elizabethan-new-upper-deck.jpg','/pier-information/tower-pier/':'sliderimages/8/thames-luxury-charters-dixie-queen-paddle-steamer-tower-bridge2.jpg','/about-tlc/careers/':G+'142/thames-luxury-charters-barman-cocktail.jpg','/about-tlc/how-to-book-a-london-party-boat/':G+'159/thames-luxury-charters-mv-edwardian-boat-sailing-fleet.jpg'}
for p in PG:
    if p['path'] in HEROES: assert 'fallback' in p['hero'][0],p['path']; p['hero'][0]=UP+HEROES[p['path']]
TH=json.load(open(f'{HERE}/thumbs.json'))   # each news post's own photo
TH['/news/east-vs-west-thames-routes/']=UP+'sliderimages/37/thames-luxury-charters-mv-edwardian-boat-sailing-london.jpg'   # live thumbnail (16.04.2022.jpg) is an unrelated group photo
HEAVY='0U3A Best-Thames-Piers Private-Boat Best-Time Booking-a-Boat Wedding-Boat Hire-a-Thames Corporate-event-ideas Christmas-party-boat Our-Fleet'.split()   # originals over 1 MB: keep the site's 400px copy
for p in PG:
    if p['tpl']=='post': u=TH[p['path']]; p['thumb']=u; p['hero']=[u if any(h in u for h in HEAVY) else re.sub(r'_resampled/[^/]+/','',u)]
def short(p):
    if p['desc']: return p['desc'],False
    t=strip(' '.join(blocks(p,'rich'))) or f"{p['h1']} on the River Thames with Thames Luxury Charters. Explore your options and enquire for a bespoke proposal."
    return (t if len(t)<155 else t[:152].rsplit(' ',1)[0]+'…'),True
def thumb(p): return p.get('thumb') or p['hero'][0] if p['hero'] else UP+'bannerimages/thames-luxury-charters-tower-bridge-london.jpg'

# ---------- the river: drawn from the real course of the Thames, Putney to the Barrier ----------
C=[(-.2230,51.4700),(-.2160,51.4690),(-.2020,51.4640),(-.1880,51.4650),(-.1800,51.4745),(-.1725,51.4811),(-.1670,51.4830),(-.1500,51.4848),(-.1440,51.4845),(-.1270,51.4870),(-.1248,51.4915),(-.1235,51.5015),(-.1205,51.5055),(-.1169,51.5086),(-.1040,51.5106),(-.0970,51.5095),(-.0877,51.5079),(-.0795,51.5070),(-.0735,51.5040),(-.0600,51.5030),(-.0500,51.5020),(-.0360,51.5085),(-.0285,51.5050),(-.0290,51.4950),(-.0230,51.4870),(-.0095,51.4835),(-.0010,51.4865),(.0010,51.4950),(-.0010,51.5055),(.0050,51.5080),(.0085,51.5020),(.0190,51.4950),(.0367,51.4970),(.0470,51.4985)]
XY=lambda a: ((a[0]+.2230)*4440, (51.5106-a[1])*4440/.6225+78)
def path(pts):
    s='M%.1f %.1f'%pts[0]
    for i in range(len(pts)-1):
        a=pts[max(i-1,0)];b=pts[i];c=pts[i+1];d=pts[min(i+2,len(pts)-1)]
        s+='C%.1f %.1f %.1f %.1f %.1f %.1f'%(b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6,c[0]-(d[0]-b[0])/6,c[1]-(d[1]-b[1])/6,*c)
    return s
RP=path([XY(c) for c in C])
# slug, label, position, label offset (dx,dy), anchor
PIERS=[('putney-pier','Putney',(-.2160,51.4690),(-10,40),'start'),('imperial-wharf-marina','Imperial Wharf',(-.1815,51.4722),(20,34),'start'),('chelsea-harbour-pier','Chelsea Harbour',(-.1785,51.4760),(-14,-28),'end'),('cadogan-pier','Cadogan',(-.1670,51.4830),(-6,-26),'end'),('battersea-power-station-pier','Battersea Power Station',(-.1440,51.4845),(0,40),'middle'),('millbank-pier','Millbank',(-.1248,51.4915),(18,6),'start'),('westminster-pier','Westminster',(-.1237,51.5005),(-18,6),'end'),('london-eye-waterloo-pier','London Eye',(-.1222,51.5035),(20,30),'start'),('embankment-pier','Embankment',(-.1200,51.5060),(-22,-10),'end'),('festival-pier','Festival',(-.1169,51.5086),(18,24),'start'),('crown-pier','Crown',(-.1060,51.5104),(-14,-26),'middle'),('blackfriars-pier','Blackfriars',(-.1015,51.5103),(10,-46),'middle'),('bankside-pier','Bankside',(-.0970,51.5095),(34,42),'middle'),('tower-pier','Tower',(-.0795,51.5070),(6,-28),'middle'),('butlers-wharf-pier',"Butler's Wharf",(-.0720,51.5037),(6,40),'middle'),('canary-wharf-pier','Canary Wharf',(-.0285,51.5050),(20,6),'start'),('greenwich-pier','Greenwich',(-.0095,51.4835),(0,42),'middle'),('north-greenwich-pier','North Greenwich for The O2',(.0082,51.5025),(24,-6),'start')]
def river(here='',title='',text='',draw=False):
    g=''
    for s,l,at,(dx,dy),an in PIERS:
        x,y=XY(at); h=s==here; big=abs(dy)>30 and s!='putney-pier'
        g+=f'<a href="/pier-information/{s}/"{" class=here aria-current=page" if h else ""}>'
        if big: g+=f'<line class="lead" x1="{x:.0f}" y1="{y:.0f}" x2="{x+dx:.0f}" y2="{y+dy+(-14 if dy>0 else 5):.0f}"/>'
        g+=f'<circle class="dot" cx="{x:.0f}" cy="{y:.0f}" r="7"/><text x="{x+dx:.0f}" y="{y+dy:.0f}" text-anchor="{an}">{E(l)}</text></a>'
    li=''.join(f'<li><a href="/pier-information/{s}/"{" aria-current=page" if s==here else ""}>{E(l)}</a></li>' for s,l,*_ in PIERS)
    head=f'<div class="river-head"><h2>{title}</h2><p>{text}</p></div>' if title else ''
    return f'<section class="river" aria-label="Piers on the Thames"><div class="wrap">{head}<svg viewBox="-10 10 1230 425" role="group" aria-label="Map of the Thames from Putney to the Thames Barrier with the piers we use"><path class="water{" draw" if draw else ""}" pathLength="1" d="{RP}"/>{g}</svg><ul class="pier-list">{li}</ul></div></section>'

# ---------- icons (Lucide, 24px grid) ----------
IC=dict(phone='<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
arrow='<path d="M5 12h14M12 5l7 7-7 7"/>',wine='<path d="M8 22h8M7 10h10M12 15v7M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5Z"/>',cal='<path d="M8 2v4M16 2v4M3 10h18"/><rect x="3" y="4" width="18" height="18" rx="2"/>',users='<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/><circle cx="9" cy="7" r="4"/>',down='<path d="m6 9 6 6 6-6"/>',play='<path d="m6 3 14 9-14 9z"/>',pin='<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',mail='<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',images='<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',tour='<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>')
ic=lambda n: f'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">{IC[n]}</svg>'
LOGO=LIVE+'/themes/thamesluxurycharters/dist/img/general/logo-white.png'

# ---------- enquiry starter: occasion, date and guests, carried into the contact form ----------
OCC=['Corporate event','Wedding','Party or milestone','Christmas party','Summer party',"New Year's Eve",'Filming or PR','Something else']
def occasion(u):
    for k,v in (('christmas',3),('summer',4),('new-years',5),('wedding',1),('engagement',1),('filming',6),('/corporate/',0),('/personal/',2)):
        if k in u: return OCC[v]
    return ''
def planner(u=''):
    o=occasion(u); op='<option value="">Choose an occasion</option>'+''.join(f'<option{" selected" if x==o else ""}>{E(x)}</option>' for x in OCC)
    # Home shows the bar on its own, so it carries a title; at the end of other pages the heading above it does that job
    t='' if u else '<p class="pl-t">Plan your event<small>We will send a bespoke proposal.</small></p>'
    return f'<form class="planner{" titled" if t else ""}" action="/contact/" method="get" aria-label="Start an enquiry">{t}<div><label for="pl-o">Occasion</label>{ic("wine")}<select id="pl-o" name="occasion">{op}</select></div><div class="pl-date"><label for="pl-d">Preferred date</label>{ic("cal")}<input id="pl-d" name="date" type="date"><span class="pl-v" aria-hidden="true" hidden>Choose a date</span></div><div class="pl-num"><label for="pl-g">Guests</label>{ic("users")}<input id="pl-g" name="guests" type="number" inputmode="numeric" min="1" placeholder="Up to 620"><span class="pl-s" hidden><button type="button" data-n="-10" aria-label="10 fewer guests">&minus;</button><button type="button" data-n="10" aria-label="10 more guests">+</button></span></div><button class="btn">Start your enquiry{ic("arrow")}</button></form>'

# ---------- shared parts ----------
NAV=[('Charters','/charters/',[('Corporate events','/charters/corporate/'),('Personal events','/charters/personal/'),('Weddings','/charters/weddings/'),('Create your own event','/charters/create-your-own-event/'),('Thames boat hire','/charters/river-thames-boat-hire/')]),
('Fleet','/fleet/',[('Dixie Queen','/fleet/dixie-queen/'),('Elizabethan','/fleet/elizabethan/'),('Edwardian','/fleet/edwardian/')]),
('Your event','/your-event/',[('Viewings & tastings','/your-event/viewings-tastings/'),('Menus & drinks','/your-event/food-menus-drinks/'),('Entertainment & styling','/your-event/entertainment-styling-brochures/'),('Branding opportunities','/your-event/branding-opportunities/'),('Pier information','/pier-information/'),('Booking procedure','/your-event/booking-procedure/'),('FAQ','/your-event/faq/')]),
('Summer & BBQ','/charters/corporate/company-events/summer-party-boat/',[]),('Christmas','/charters/corporate/company-events/christmas-events/',[]),("New Year's Eve",'/charters/personal/seasonal/new-years-eve-party-boat-dinner/',[]),
('About','/about-tlc/',[('About TLC','/about-tlc/'),('News','/news/'),('Sustainability & charity','/about-tlc/sustainability-charity/'),('Friends of TLC','/about-tlc/friends-of-tlc/'),('Careers','/about-tlc/careers/')])]
FOOT=[('TLC',[('About TLC','/about-tlc/'),('Careers','/about-tlc/careers/'),('News','/news/'),('Sustainability','/about-tlc/sustainability-charity/'),('Contact','/contact/')]),
('Charters',[('Corporate events','/charters/corporate/'),('Personal events','/charters/personal/'),('Weddings','/charters/weddings/'),('Create your own event','/charters/create-your-own-event/'),('Summer parties','/charters/corporate/company-events/summer-party-boat/'),('Christmas parties','/charters/corporate/company-events/christmas-events/'),("New Year's Eve",'/charters/personal/seasonal/new-years-eve-party-boat-dinner/')]),
('Fleet',[('Dixie Queen','/fleet/dixie-queen/'),('Elizabethan','/fleet/elizabethan/'),('Edwardian','/fleet/edwardian/')]),
('Your event',[('Viewings & tastings','/your-event/viewings-tastings/'),('Menus & drinks','/your-event/food-menus-drinks/'),('Entertainment & styling','/your-event/entertainment-styling-brochures/'),('Pier information','/pier-information/'),('Booking procedure','/your-event/booking-procedure/'),('FAQ','/your-event/faq/')])]
def head_html(cur):
    li=''
    for t,h,sub in NAV:
        x='<ul>'+''.join(f'<li><a href="{u}"{" aria-current=page" if cur==u else ""}>{E(n)}</a></li>' for n,u in sub)+'</ul>' if sub else ''
        on=cur==h or any(cur==u for _,u in sub) or (sub and h!='/' and cur.startswith(h) and not any(cur==q for _,q,_ in NAV))
        li+=f'<li><a href="{h}"{" aria-current=page" if cur==h else ""}{" class=on" if on else ""}>{E(t)}{ic("down") if sub else ""}</a>{x}</li>'
    return f'<div class="strip"><div class="wrap"><span class="preview">Template preview. <a href="/review/">See the page plan</a></span><span class="where">{ic("pin")}Butler\'s Wharf Pier, Tower Bridge</span><a class="where" href="mailto:enquiries@thamesluxurycharters.co.uk">{ic("mail")}enquiries@thamesluxurycharters.co.uk</a><a class="where" href="{TELH}">{ic("phone")}{TEL}</a></div></div><header class="top"><div class="wrap"><a class="brand" href="/"><img src="{LOGO}" alt="" width="68" height="33"><span>Thames Luxury Charters</span></a><button class="menu-btn" aria-expanded="false" aria-controls="nav">Menu</button><nav class="nav" id="nav" aria-label="Main"><ul>{li}</ul></nav><a class="btn" href="/contact/">Enquire</a></div></header>'
def foot_html():
    c=''.join(f'<div><h2>{t}</h2><ul>'+''.join(f'<li><a href="{u}">{E(n)}</a></li>' for n,u in l)+'</ul></div>' for t,l in FOOT)
    c+=f'<div><h2>Contact</h2><ul><li><a href="{TELH}">{TEL}</a></li><li><a href="mailto:enquiries@thamesluxurycharters.co.uk">Email enquiries</a></li><li>Admirals Court, 9-10 Copper Row, London SE1 2LH</li><li><a href="https://www.linkedin.com/company/2481522">LinkedIn</a></li><li><a href="https://www.facebook.com/thamesluxurycharters">Facebook</a></li><li><a href="https://www.instagram.com/tlclondon/">Instagram</a></li></ul></div>'
    return f'<footer class="foot"><svg class="foot-river" viewBox="-10 60 1230 330" preserveAspectRatio="none" aria-hidden="true"><path d="{RP}"/></svg><div class="wrap"><a class="brand" href="/"><img src="{LOGO}" alt="" width="68" height="33" loading="lazy"><span>Thames Luxury Charters</span></a><div class="cols">{c}</div><div class="base"><span>© 2026 Thames Luxury Charters</span><a href="/company/terms-and-conditions/">Terms and conditions</a><a href="/company/privacy-policy/">Privacy policy</a><a href="/company/nathalie-crouch-photography/">Nathalie Crouch Photography</a></div></div></footer>'
CTAIMG=UP+'bannerimages/thames-luxury-charters-tower-bridge-london.jpg'
def cta(p):
    act=f'<a class="btn" href="/contact/">Start your enquiry</a>' if p['path']=='/' else planner(p['path'])
    return f'<section class="cta"><img src="{CTAIMG}" alt="" loading="lazy"><div class="wrap"><h2>It\'s wonderful on water</h2><p>Tell us the date, the guest numbers and the occasion. We will send a bespoke proposal.</p>{act}</div></section>'
JUMP='<button class="to-top" type="button" aria-label="Back to the top of the page" hidden><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg></button>'
MOB=f'<div class="mobar"><a href="{TELH}">{ic("phone")}Call</a><a class="btn" href="/contact/">Enquire</a></div>'
BIZ={"@context":"https://schema.org","@type":"LocalBusiness","name":"Thames Luxury Charters","url":LIVE+"/","telephone":"+442073577751","email":"enquiries@thamesluxurycharters.co.uk","foundingDate":"1993","address":{"@type":"PostalAddress","streetAddress":"Admirals Court, 9-10 Copper Row","addressLocality":"London","postalCode":"SE1 2LH","addressCountry":"GB"},"openingHours":"Mo-Fr 09:00-17:30"}
def trail(p):
    out=[('Home','/')];seg=p.strip('/').split('/');a='/'
    for s in seg[:-1]:
        a+=s+'/'
        if a in BY: out.append((BY[a]['h1'],a))
    return out
def crumbs(p,h1): return '<nav class="crumbs" aria-label="Breadcrumb">'+'<span aria-hidden="true">/</span>'.join(f'<a href="{u}">{E(n)}</a>' for n,u in trail(p))+'</nav>'
import hashlib
VER=lambda f: hashlib.md5(open(os.path.join(SITE,f),'rb').read().replace(b'\r\n',b'\n')).hexdigest()[:8]
ALT=json.load(open(f'{HERE}/alt.json',encoding='utf8')); LAND=json.load(open(f'{HERE}/landmarks.json',encoding='utf8'))
BROCHURE=UP+'2025/tlc-brand-brochure-2025-v5.pdf'
def describe(b):
    """Photo descriptions from alt.json. Photos in cards stay undescribed, because the link beside them already says where they lead."""
    def f(m):
        i=b.rfind('class="card',0,m.start()); t=ALT.get(html.unescape(m[1]).split('/')[-1])
        return m[0] if not t or (i>-1 and '</li>' not in b[i:m.start()]) else m[0].replace('alt=""',f'alt="{E(t)}"')
    return re.sub(r'<img (?=[^>]*alt="")[^>]*?src="([^"]+)"[^>]*>',f,b)
def page(path,title,desc,body,ld=(),cur='',cls='',canon=None):
    if path in BY and path!='/': body=describe(body)
    lds=list(ld)
    if path not in('/','/404','/review/') and path in BY: lds.append({"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":i+1,"name":n,"item":LIVE+u} for i,(n,u) in enumerate(trail(path)+[(BY[path]['h1'],path)])]})
    s=''.join('<script type="application/ld+json">'+json.dumps(x,ensure_ascii=False).replace('</','<\\/')+'</script>' for x in lds)
    h=f'<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{E(title)}</title><meta name="description" content="{E(desc)}"><meta name="robots" content="noindex,nofollow"><link rel="canonical" href="{LIVE}{canon or path}"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="/css/brand.css?v={VER("css/brand.css")}"><link rel="stylesheet" href="/css/site.css?v={VER("css/site.css")}">{s}</head><body class="{cls}"><a class="skip" href="#main">Skip to content</a>{head_html(cur or path)}<main id="main">{body}</main>{foot_html()}{JUMP}{"" if path in("/contact/","/review/") else MOB}<script src="/js/site.js?v={VER("js/site.js")}" defer></script></body></html>'
    # Links are written relative to the page, so the site opens from disk (double-click) as well as from a server.
    # 404.html is served at any depth, so it keeps root paths and loads its files itself when opened from disk.
    if path=='/404': h=h.replace('</body>','''<script>if(location.protocol==='file:'){['brand','site'].forEach(function(n){var l=document.createElement('link');l.rel='stylesheet';l.href='css/'+n+'.css';document.head.append(l)});var s=document.createElement('script');s.src='js/site.js';document.body.append(s)}</script></body>''')
    else:
        up='../'*len([x for x in path.split('/') if x]) or './'
        h=re.sub(r'(\s(?:href|src|action)=")/(?!/)',lambda m:m[1]+up,h)
    f=os.path.join(SITE,'404.html') if path=='/404' else os.path.join(SITE,path.strip('/'),'index.html')
    os.makedirs(os.path.dirname(f),exist_ok=True); open(f,'w',encoding='utf8',newline='\n').write(h)
# TLC's own banner films, still on the current site: file, second to start from (each boat opens on its own shot)
VID='https://www.thamesluxurycharters.co.uk/assets/Uploads/'
_F=dict(brand='videos/mp4s/291016-TLC-BRANDLOOP-WEB.mp4',fleet='videos/mp4s/050117-TLC-FLEETVIDEO-WEB.mp4',dq='videos/mp4s/131016-TLC-DQ-WEB.mp4',el='videos/mp4s/291016-TLC-ELIZABETHAN-WEB.mp4',ed='videos/mp4s/291016-TLC-EDWARDIAN-WEB.mp4',wed='2020/videos/tlc-wedding-banner-site.mp4')
FILM={u:(_F[f],t) for u,f,t in [
 ('/','fleet',0),('/fleet/','fleet',2),('/fleet/dixie-queen/','dq',10.4),('/fleet/elizabethan/','el',14.3),('/fleet/edwardian/','ed',7.3),
 ('/charters/weddings/','wed',0),('/charters/weddings/wedding-reception-boat/','wed',8.6),('/charters/weddings/unique-london-wedding-venues/','wed',1.7),
 ('/charters/corporate/','dq',3.9),('/charters/corporate/meeting-venues/liveries-associations-alumni/','brand',9.2),('/charters/corporate/meeting-venues/unique-conference-venues-london/','fleet',7.1),
 ('/charters/corporate/company-events/summer-party-boat/','ed',0),('/charters/corporate/company-events/company-anniversary-party-boat/','el',6.1),
 ('/charters/create-your-own-event/','ed',11.5),('/charters/personal/','fleet',10.2),('/charters/catered-london-event-venues/','el',4.5),('/charters/themed-london-event-venues/','dq',2.1),
 ('/charters/river-thames-boat-hire/','fleet',3.8),('/charters/unique-london-event-venues/','fleet',8.8),('/charters/unique-london-party-venues/','fleet',14.2),
 ('/pier-information/tower-pier/','el',0),('/your-event/viewings-tastings/','ed',3.9),('/your-event/food-menus-drinks/','dq',0),('/your-event/entertainment-styling-brochures/','el',11.2),('/your-event/faq/','brand',0),
 ('/about-tlc/careers/','brand',9.2),('/about-tlc/how-to-book-a-london-party-boat/','brand',3.1),
 ('/charters/corporate/company-events/','dq',3.9),('/charters/corporate/filming-pr/','fleet',12.2),('/charters/personal/parties/','fleet',10.2),('/charters/personal/seasonal/','fleet',14.2),('/contact/','fleet',8.8),('/news/','brand',3.1)]}
# banners with no photo of their own on the current site
POSTER={'/charters/corporate/company-events/':'sliderimages/37/thames-luxury-charters-mv-edwardian-boat-open-deck-dining-lunch-meeting.jpg','/charters/corporate/filming-pr/':'bannerimages/thames-luxury-charters-elizabethan-tower-bridge-header.jpg','/charters/personal/parties/':'sliderimages/41/thames-luxury-charters-canard-duchene-champagne-ice.jpg','/charters/personal/seasonal/':'sliderimages/8/thames-luxury-charters-dixie-queen-paddle-steamer.jpg','/contact/':'sliderimages/41/thames-luxury-charters-mv-edwardian-boat-upper-open-deck-tower-bridge.jpg','/news/':'bannerimages/thames-luxury-charters-elizabethan-tower-bridge-header.jpg'}
# Home only: which boat is on screen, in seconds of the fleet film
SEEN=[(1.9,8.7,'Edwardian','/fleet/edwardian/'),(14.1,16.3,'Dixie Queen','/fleet/dixie-queen/'),(16.3,99,'Elizabethan','/fleet/elizabethan/')]
# Two bridge leaves that lift to show the film. The timer opens them even if the film or site.js never loads.
LEAF='<svg viewBox="0 0 720 64" preserveAspectRatio="xMaxYMax slice" aria-hidden="true"><path d="M0 4H720M0 60H720'+''.join(f'M{x} 60L{x+30} 4L{x+60} 60M{x+30} 4V60' for x in range(0,720,60))+'"/></svg>'
BRIDGE=f'<div class="bridge" aria-hidden="true"><div class="leaf">{LEAF}</div><div class="leaf r">{LEAF}</div></div><script>(function(h){{try{{if(matchMedia("(prefers-reduced-motion:reduce)").matches||sessionStorage.getItem("tlc_bridge")&&performance.getEntriesByType("navigation")[0].type!=="reload")return;sessionStorage.setItem("tlc_bridge","1")}}catch(e){{return}}h.classList.add("shut");setTimeout(function(){{h.classList.add("open")}},1500)}})(document.currentScript.parentNode)</script>'
def hero(p,sub='',acts='',img=None,cls='',after=''):
    im=UP+POSTER[p['path']] if p['path'] in POSTER else img or (p['hero'][0] if p['hero'] else '')
    tag=f'<img src="{E(im)}" alt="" fetchpriority="high">' if im else ''
    cr=crumbs(p['path'],p['h1']) if p['path']!='/' else ''
    fm=FILM.get(p['path'])
    if im:   # every photo banner moves: TLC's film where there is one, otherwise the photo sways like a boat at its mooring
        cls+=' film-hero'; home=p['path']=='/'; what='film' if fm else 'motion'
        if fm: tag=f'<div class="reel">{tag}<video muted loop playsinline preload="none" tabindex="-1" aria-hidden="true" data-src="{VID}{fm[0]}" data-start="{fm[1]}"></video></div>'+(BRIDGE if home else '')
        else: tag=f'<div class="reel"><div class="sway{" back" if len(p["path"])%2 else ""}">{tag}</div></div>'
        seen='<span class="seen">'+''.join(f'<a href="{u}" data-in="{a}" data-out="{b}" hidden><small>On screen</small>{n}</a>' for a,b,n,u in SEEN)+'</span>' if home else ''
        acts+=f'<span class="reel-ctl">{seen}<button class="reel-btn" type="button" data-what="{what}" aria-label="Play the background {what}" hidden><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path class="pl" d="m7 4 13 8-13 8z"/><path class="pa" d="M8 5v14M16 5v14"/></svg></button></span>'
    return f'<section class="hero {cls}{"" if im else " plain"}{" long" if len(p["h1"])>26 else ""}">{tag}<div class="wrap">{cr}<h1>{E(p["h1"])}</h1>{f"<p>{sub}</p>" if sub else ""}{f"<div class=acts>{acts}</div>" if acts else ""}</div></section>'+(f'<div class="wrap lift">{after}</div>' if after else '')
def card(c,cls=''):
    im=f'<div class="ph"><img src="{E(c["img"])}" alt="" loading="lazy"></div>' if c.get('img') else ''
    dt=f'<time>{c["date"]}</time>' if c.get('date') else ''
    return f'<li class="card">{im}{dt}<h3><a href="{E(c["href"])}">{E(c["title"])}</a></h3>{f"<p>{E(c["text"])}</p>" if c.get("text") else ""}</li>'
cards=lambda l,cls='': f'<ul class="cards {cls}">'+''.join(card(c) for c in l)+'</ul>'
def prose(h):
    h=re.sub(r' ?Click the charter icons? below to find out more\.','',h)   # old-layout wording
    def fix(m):   # tables on the current site that are missing their first header cell
        t=m[0]; hd=re.search(r'<thead>.*?</thead>',t,re.S); bd=re.search(r'<tbody>\s*<tr>(.*?)</tr>',t,re.S)
        if hd and bd and len(re.findall('<t[hd][ >]',hd[0]))+1==len(re.findall('<t[hd][ >]',bd[1])): t=t.replace('<tr>','<tr><td></td>',1)
        return t
    h=re.sub(r'<table>.*?</table>',fix,h,flags=re.S)
    h=re.sub(r'<h([234])((?: id="[^"]*")?)>(.*?)</h\1>',lambda m: f'<p class="lead"{m[2]}>{m[3]}</p>' if len(strip(m[3]))>110 else m[0],h)   # sentences styled as headings
    lv=[1]
    def step(m): lv[0]=min(int(m[1]),lv[0]+1); return f'<h{lv[0]}{m[2]}>{m[3]}</h{lv[0]}>'
    h=re.sub(r'<h([234])((?: id="[^"]*")?)>(.*?)</h\1>',step,h)
    h=re.sub(r'(?:<p>\s*(?:<img[^>]*>\s*)+</p>\s*){2,}',lambda m:'<div class="pics">'+''.join(re.findall(r'<img[^>]*>',m.group(0)))+'</div>',h)
    return h
def gallery(l,name):
    if len(l)<2: return ''
    big=min(5,len(l)) if len(l)!=4 else 4; n=len(l)
    b=''.join(f'<button aria-label="Enlarge photo {i+1} of {n}"{" class=extra" if i>=big else ""}><img src="{E(u)}" alt="{E(name)}, photo {i+1}" loading="lazy"></button>' for i,u in enumerate(l))
    al=f'<button class="btn line all">{ic("images")}View all {n} photos</button>' if n>big else ''
    return f'<section class="band" aria-label="Gallery"><div class="wrap"><div class="band-head row"><h2>Gallery</h2>{al}</div><div class="gallery n{big}">{b}</div></div></section>'
def quotes(q,first=None):
    if not q: return ''
    b=lambda x,c='':f'<blockquote class="quote {c}">'+''.join(f'<p>{E(t)}</p>' for t in x['q'])+f'<footer>{E(x["n"])}</footer></blockquote>'
    s=first or sorted(q,key=lambda x:abs(len(' '.join(x['q']))-185)); a,r=s[:3],s[3:]
    m=f'<details class="more"><summary>Read {len(r)} more reviews</summary><div class="quotes">{"".join(map(b,r))}</div></details>' if r else ''
    return f'<section class="band pale"><div class="wrap"><div class="band-head"><h2>What our guests say</h2></div><div class="voices n{len(a)}">{b(a[0],"big")}{"".join(map(b,a[1:]))}</div>{m}</div></section>'
def related(p):
    r=block(p,'related')
    return f'<section class="band"><div class="wrap"><div class="band-head"><h2>Keep planning</h2></div>{cards(r)}</div></section>' if r else ''
def aside(boats=True):
    l='<ul>'+''.join(f'<li><a href="/fleet/{k}/">{n}</a><span>up to {x["Max Capacity"]} guests</span></li>' for n,x,k in SPEC)+'</ul>' if boats else ''
    return f'<aside class="aside"><h2>Plan your event</h2><p>Our Events Management Team answers weekdays, 9am to 5:30pm.</p><a class="tel" href="{TELH}">{ic("phone")}{TEL}</a><a class="btn" href="/contact/">Enquire</a>{l}</aside>'
YT=lambda p: f'<a class="btn ghost" href="{E(p["video"])}">{ic("play")}Watch the film</a>' if p.get('video') else ''
SPEC=[(n,{s['label']:int(s['n']) for s in block(BY[f'/fleet/{k}/'],'specs')},k) for n,k in(('Dixie Queen','dixie-queen'),('Elizabethan','elizabethan'),('Edwardian','edwardian'))]
BOATIMG={'dixie-queen':UP+'mainimages/_resampled/ScaleWidthWyI2MDAiXQ/thames-luxury-charters-dixie-queen-paddle-steamer-tower-bridge-lights.jpg','elizabethan':UP+'mainimages/_resampled/ScaleWidthWyI2MDAiXQ/elizabethan-new-upper-deck.jpg','edwardian':UP+'mainimages/_resampled/ScaleWidthWyI2MDAiXQ/Edwardian-1-1.jpg'}
BOATBIG={'dixie-queen':UP+'sliderimages/37/thames-luxury-charters-dixie-queen-paddle-steamer.jpg','elizabethan':UP+'sliderimages/10/elizabethan-new-upper-deck.jpg','edwardian':UP+'sliderimages/37/thames-luxury-charters-mv-edwardian-boat-sailing-london.jpg'}
boatcards=[dict(title=n,href=f'/fleet/{k}/',img=BOATIMG[k],text=f"Up to {s['Max Capacity']} guests, or {s['Fine Dining']} for fine dining.") for n,s,k in SPEC]
def compare(cur=''):
    ks=list(SPEC[0][1]); on=lambda k:' class="cur"' if k==cur else ''
    return '<div class="table"><table class="compare"><thead><tr><th scope="col">Guests, up to</th>'+''.join(f'<th scope="col"{on(k)}><a href="/fleet/{k}/">{n}</a></th>' for n,_,k in SPEC)+'</tr></thead><tbody>'+''.join(f'<tr><th scope="row">{E(l).replace("Max Capacity","Maximum guests")}</th>'+''.join(f'<td{on(k)}>{x[l]}</td>' for _,x,k in SPEC)+'</tr>' for l in ks)+'</tbody></table></div>'
def fleet():
    """Fleet cards with the guest-number finder. Without JavaScript the finder stays hidden and the cards still work."""
    op=''.join(f'<option value="{i}">{E(l).replace("Max Capacity","Maximum capacity")}</option>' for i,l in enumerate(SPEC[0][1]))
    f=f'<div class="finder" hidden><div><label for="fg">How many guests?</label><input id="fg" type="range" min="10" max="620" step="10" value="120"></div><output for="fg fs">120</output><div><label for="fs">Style of event</label><select id="fs">{op}</select></div></div>'
    c=''.join(f'<li class="card boat" data-caps="{",".join(str(v) for v in x.values())}"><div class="ph"><img src="{BOATBIG[k]}" alt="" loading="lazy"></div><h3><a href="/fleet/{k}/">{n}</a></h3><p>Up to {x["Max Capacity"]} guests, or {x["Fine Dining"]} for fine dining.</p><p class="fit" hidden></p></li>' for n,x,k in SPEC)
    return f+f'<ul class="cards three">{c}</ul>'
def featured(p):
    f=block(p,'featured'); return f'<section class="band"><div class="wrap">{cards(f)}</div></section>' if f else ''
MON='January February March April May June July August September October November December'.split()
def nice(d):
    m=re.match(r'(\d+)\.(\d+)\.(\d+)',d or ''); return f'{int(m[1])} {MON[int(m[2])-1]} 20{m[3]}' if m else ''
def key(p):
    m=re.match(r'(\d+)\.(\d+)\.(\d+)',p.get('date','')); return (int(m[3]),int(m[2]),int(m[1])) if m else (0,)
POSTS=sorted([p for p in PG if p['tpl']=='post'],key=key,reverse=True)

# ---------- 1 Home ----------
def t_home(p):
    x=block(p,'rich'); x=re.sub(r'<p><img[^>]*river-blue[^>]*></p>','',x); m=re.match(r'\s*<h2>(.*?)</h2>(.*)',x,re.S)
    f={c['title']:c for c in block(p,'featured')}
    b=hero(p,'Private charter boats for corporate events, weddings and parties, sailing from Tower Bridge.',f'<a class="btn ghost" href="https://www.youtube.com/watch?v=yeXNCdnaxhA">{ic("play")}Watch the film</a>',cls='home',after=planner())
    b+=f'<section class="band"><div class="wrap duo"><div><h2>{m[1]}</h2><div class="prose">{m[2]}</div></div><div class="ph"><img src="{UP}sliderimages/10/thames-luxury-charters-ps-elizabethan-paddle-steamer-london-fine-dining-internal.jpg" alt="Tables laid for fine dining aboard the Elizabethan" loading="lazy"></div></div></section>'
    pic={'Corporate Events':'sliderimages/37/thames-luxury-charters-mv-edwardian-boat-open-deck-dining-lunch-meeting.jpg','Weddings':'galleryimages/88/elizabethan-wedding-dining-layout.jpg','Personal Events':'sliderimages/41/thames-luxury-charters-canard-duchene-champagne-ice.jpg','Summer Party Venues':'sliderimages/41/thames-luxury-charters-mv-edwardian-boat-upper-open-deck-tower-bridge.jpg'}
    b+='<section class="band tight"><div class="wrap"><div class="band-head"><h2>What are you planning?</h2></div><ul class="tiles">'+''.join(f'<li><img src="{UP}{u}" alt="" loading="lazy"><div><h3><a href="{f[k]["href"]}">{E(k)}</a></h3><p>{E(f[k]["text"])}</p></div></li>' for k,u in pic.items())+'</ul></div></section>'
    t=f['3D Tours']
    b+=f'<section class="band pale"><div class="wrap"><div class="band-head row"><h2>{E(f["Fleet"]["text"])}</h2><a class="btn line" href="/fleet/">Compare the fleet</a></div>{fleet()}<p class="after">{ic("tour")}{E(t["text"])} with our <a href="{t["href"]}">{E(t["title"])}</a>.</p></div></section>'
    b+=river(title='Choose where you board',text='We sail from Putney to the Thames Barrier. Pick a pier for directions, landmarks and the boats that can call there.',draw=True)
    allq={q['n']:q for z in PG for q in (block(z,'quotes') or [])}; pick=[next(q for n,q in allq.items() if n==w or w=='Mark Hubbard' and n.startswith(w)) for w in ('Flight Club','Mark Hubbard','Chris')]
    b+=quotes(pick,pick)
    b+=f'<section class="band"><div class="wrap"><div class="band-head row"><h2>Latest news</h2><a class="btn line" href="/news/">All news</a></div>{cards([pc(x) for x in POSTS[:3]],"three")}</div></section>'
    return b,[BIZ]
def pc(x): return dict(title=x['h1'],href=x['path'],img=thumb(x),text=short(x)[0],date=nice(x.get('date')))
# ---------- 2 Hub ----------
def landmarks():
    # On the current site this text is repeated on 95 pages. Here it has one home, beside the river map.
    li=''.join(f'<li class="card"><div class="ph"><img src="{x["img"]}" alt="" loading="lazy"></div><h3>{E(x["name"].replace(" Station Pier"," Station"))}</h3><p>{E(x["text"])}</p>'+(f'<p>{"<br>".join(f"<a href={chr(34)}{u}{chr(34)}>{E(BY[u][chr(104)+chr(49)])}</a>" for _,u in x["links"])}</p>' if x['links'] else '')+'</li>' for x in LAND)
    return f'<section class="band" id="landmarks"><div class="wrap"><div class="band-head"><h2>What you will see from the river</h2></div><ul class="cards" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,14rem),1fr))">{li}</ul></div></section>'
def t_hub(p):
    g=block(p,'groups') or []; b=hero(p,'',f'<a class="btn" href="/contact/">Enquire</a>{YT(p)}')
    for x in g: x['id']=x.get('id') or re.sub(r'[^a-z0-9]+','-',x['title'].lower()).strip('-')
    named=[x for x in g if x['title']]
    if len(named)>2: b+='<nav class="jump" aria-label="On this page"><div class="wrap">'+''.join(f'<a href="#{x["id"]}">{E(x["title"])}</a>' for x in named)+'</div></nav>'
    for x in blocks(p,'rich'):
        if strip(x): b+=f'<section class="band"><div class="wrap split"><div class="prose">{prose(x)}</div>{aside(False)}</div></section>'
    if p['path']=='/fleet/': b+=f'<section class="band pale"><div class="wrap">{fleet()}<div class="band-head later"><h2>Compare the fleet</h2></div>{compare()}<p style="margin-top:1.75rem"><a class="btn line" href="{BROCHURE}">Download the brochure (PDF)</a></p></div></section>'
    if p['path']=='/pier-information/': b+=river(title='From Putney to the Thames Barrier',text='Select a pier for directions and the boats that can call there.',draw=True)+landmarks()
    seen=set()
    for n,x in enumerate(g):
        x['imgs']=sorted(x['imgs'],key=lambda u:u.split('/')[-1] in seen); seen|={u.split('/')[-1] for u in x['imgs'][:1]}   # no repeated lead photo
        ti=f'<h2>{f"<a href={chr(34)}{x["href"]}{chr(34)}>{E(x["title"])}</a>" if x['href'] and x['href']!=p['path'] else E(x['title'])}</h2>' if x['title'] else ''
        im=f'<div class="ph"><img src="{E(x["imgs"][0])}" alt="" loading="lazy"></div>' if x['imgs'] else ''
        tx=f'{ti}<div class="prose">{prose(x["html"])}</div>'
        inner=f'<div class="group"><div class="group-text">{tx}{im}</div>{cards(x["cards"],"two" if len(x["cards"])>1 else "one")}</div>' if x['cards'] else f'<div class="duo{" flip" if n%2 else ""}"><div>{tx}</div>{im}</div>'
        b+=f'<section class="band{" pale" if n%2 else ""}" id="{x["id"]}"><div class="wrap">{inner}</div></section>'
    if not g and p['path']!='/fleet/':
        kids=[q for q in PG if q['path'].startswith(p['path']) and q['path']!=p['path']]
        b+=f'<section class="band"><div class="wrap"><div class="band-head"><h2>Explore the options</h2></div>{cards([dict(title=q["h1"],href=q["path"],img=thumb(q),text=short(q)[0]) for q in kids],"three")}</div></section>'
    more=list(dict.fromkeys((block(p,'gallery') or [])+[u for x in g for u in x['imgs'][1:]]))
    return b+gallery(more,p['h1'])+quotes(block(p,'quotes'))+related(p),[]
# ---------- 3 Service (also piers, venue landing pages, events) ----------
def t_service(p):
    r=blocks(p,'rich'); pier=p['path'].startswith('/pier-information/')
    b=hero(p,'',f'<a class="btn" href="/contact/">Enquire</a>{YT(p)}')
    if pier: b+=river(p['path'].strip('/').split('/')[-1])
    b+=f'<section class="band"><div class="wrap split"><div class="prose">{prose(r[0]) if r else ""}</div>{aside()}</div></section>'
    b+=gallery(block(p,'gallery') or [],p['h1'])+quotes(block(p,'quotes'))
    for x in r[1:]:
        if strip(x) or '<iframe' in x: b+=f'<section class="band tight"><div class="wrap"><div class="prose wide">{prose(x)}</div></div></section>'
    f=block(p,'featured'); b+=featured(p) if f and not block(p,'related') else ''
    if f and block(p,'related'):
        have={c['href'] for c in block(p,'related')}
        for c in f:
            if c['href'] not in have: block(p,'related').append(c)
    return b+related(p),[]
# ---------- 4 Boat ----------
def specs(sp):
    top=max(int(x['n']) for x in sp)
    return '<dl class="specs">'+''.join(f'<div><dt>{E(x["label"]).replace("Max Capacity","Maximum guests")}</dt><dd>{x["n"]}<span class="bar" style="width:{int(x["n"])/top*100:.0f}%"></span></dd></div>' for x in sp)+'</dl>'
def t_boat(p):
    sp=block(p,'specs'); r=blocks(p,'rich'); tour=block(p,'tour') or ''
    src=re.search(r'<iframe[^>]*src="([^"]+)"',tour); th=re.search(r'<h2>(.*?)</h2>',tour)
    note=re.sub(r'<div class="embed">.*?</div>|<h2>.*?</h2>|<p>\s*</p>','',tour)
    b=hero(p,'',f'<a class="btn" href="/contact/">Enquire</a><a class="btn ghost" href="#tour">{ic("tour")}Take the 3D tour</a>',after=specs(sp))
    r[0]=re.sub(r'^\s*<p>\s*<a class="btn"[^>]*>.*?</a>\s*</p>|^\s*<p>\s*<a [^>]*class="btn"[^>]*>.*?</a>\s*</p>','',r[0])
    b+=f'<section class="band"><div class="wrap split"><div class="prose">{"".join(prose(x) for x in r)}</div>{aside(False)}</div></section>'
    im=p['hero'][min(2,len(p['hero'])-1)]
    b+=f'<section class="band pale" id="tour"><div class="wrap"><div class="band-head"><h2>{th[1] if th else "3D tour"}</h2></div><div class="tour"><button class="tour-btn" data-tour="{E(html.unescape(src[1]))}" data-title="3D tour of {E(p["h1"])}"><img src="{E(im)}" alt="" loading="lazy"><span class="btn">{ic("tour")}Start the 3D tour</span></button></div><div class="prose note">{note}</div></div></section>'
    b+=gallery(list(dict.fromkeys((block(p,'gallery') or [])+p['hero'])),p['h1'])+quotes(block(p,'quotes'))
    b+=f'<section class="band"><div class="wrap"><div class="band-head"><h2>Compare the fleet</h2></div>{compare(p["path"].split("/")[2])}</div></section>'
    return b+related(p),[]
# ---------- 5 General (text pages, FAQ, booking steps, legal) ----------
def t_general(p):
    r=blocks(p,'rich'); st=block(p,'steps'); ld=[]; b=hero(p,'',YT(p)); body=''
    if p['path']=='/your-event/faq/':
        h=''.join(r); parts=re.split(r'(<h[23]>.*?</h[23]>)',h); out='';open_=False;qa=[]; start=False
        for x in parts:
            if re.match(r'<h3>',x): out+=('</div></details>' if open_ else '')+f'<details><summary>{strip(x)}</summary><div class="prose">'; open_=True; qa.append([strip(x),''])
            elif re.match(r'<h2>',x): out+=('</div></details>' if open_ else '')+x; open_=False
            else:
                x=x.replace('<hr/>','') ; out+=x if open_ else f'<div class="prose">{x}</div>'
                if open_: qa[-1][1]+=strip(x)
        body=f'<div class="faq">{out}{"</div></details>" if open_ else ""}</div>'
        ld=[{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in qa if a]}]
    elif st:
        ol='<ol class="steps">'+''.join(f'<li class="step"><div class="txt prose">{x["html"]}</div>'+(f'<img src="{E(x["img"])}" alt="" loading="lazy">' if x['img'] else '')+'</li>' for x in st)+'</ol>'
        return b+f'<section class="band"><div class="wrap"><div class="prose" style="margin-bottom:3rem">{r[0]}</div>{ol}<div class="prose" style="margin-top:3rem">{"".join(r[1:])}</div></div></section>'+related(p),[]
    else: body='<div class="prose">'+''.join(prose(x) for x in r)+'</div>'
    b+=f'<section class="band"><div class="wrap split">{body}{aside()}</div></section>'
    return b+gallery(block(p,'gallery') or [],p['h1'])+quotes(block(p,'quotes'))+related(p),ld
# ---------- 6 News list ----------
def t_newslist(p):
    a=POSTS[0]; c=pc(a)
    b=hero(p)+f'<section class="wrap" style="padding-block:clamp(3rem,6vw,5rem) 5rem"><article class="lead-story"><div class="ph"><img src="{E(a["hero"][0])}" alt=""></div><div><time>{c["date"]}</time><h2><a href="{c["href"]}">{E(c["title"])}</a></h2><p>{E(c["text"])}</p></div></article>{cards([pc(x) for x in POSTS[1:]],"three")}</section>'
    return b,[]
# ---------- 7 News post ----------
def t_post(p):
    h=''.join(prose(x) for x in blocks(p,'rich')); hs=[];n=[0]
    def idh(m): n[0]+=1; i=m[1] or f's{n[0]}'; hs.append((i,strip(m[2]))); return f'<h2 id="{i}">{m[2]}</h2>'
    h=re.sub(r'<h2(?: id="([^"]*)")?>(.*?)</h2>',idh,h); i=POSTS.index(p)
    toc='<nav class="toc" aria-label="On this page"><ol>'+''.join(f'<li><a href="#{a}">{E(t)}</a></li>' for a,t in hs)+'</ol></nav>' if len(hs)>2 else ''
    side=f'<aside class="aside">{f"<h2>In this guide</h2>{toc}" if toc else "<h2>Plan your event</h2><p>Our Events Management Team answers weekdays, 9am to 5:30pm.</p>"}<a class="btn" href="/contact/">Enquire</a></aside>'
    u=LIVE+p['path']; im=f'<div class="ph turn"><img src="{E(p["hero"][0])}" alt=""></div>'
    b=f'<article><header class="post-head"><div class="wrap with-img"><div>{crumbs(p["path"],"")}<time>{nice(p.get("date"))}</time><h1>{E(p["h1"])}</h1></div>{im}</div></header><div class="band"><div class="wrap split"><div class="prose">{h}<p class="share">Share <a href="https://www.facebook.com/sharer/sharer.php?u={u}">Facebook</a> <a href="https://www.linkedin.com/sharing/share-offsite/?url={u}">LinkedIn</a> <a href="mailto:?subject={E(p["h1"])}&amp;body={u}">Email</a></p></div>{side}</div></div></article>'
    nx=[POSTS[(i+k)%len(POSTS)] for k in(1,2,3)]
    return b+f'<section class="band pale"><div class="wrap"><div class="band-head"><h2>More from the river</h2></div>{cards([pc(x) for x in nx],"three")}</div></section>',[{"@context":"https://schema.org","@type":"BlogPosting","headline":p['h1'],"image":p['hero'][:1],"description":short(p)[0],"author":{"@type":"Organization","name":"Thames Luxury Charters"}}]
# ---------- 8 Contact ----------
def t_contact(p):
    r=blocks(p,'rich')
    r[0]=re.sub(r'<h2>[^/]*?\+44.*?</h2>',f'<h2><a href="{TELH}">{TEL}</a></h2>',r[0]); r[0]=re.sub(r'<h2>(enquiries@[^<]+)</h2>',r'<h2><a href="mailto:\1">\1</a></h2>',r[0])
    hid=''.join(f'<input type="hidden" name="{n}" data-label="{l}">' for n,l in(('enquiry_page','Page they enquired from'),('landing_page','First page of the visit'),('referrer','Came from'),('utm_source','Campaign source'),('utm_medium','Campaign medium'),('utm_campaign','Campaign name'),('utm_term','Campaign term'),('utm_content','Campaign content'),('gclid','Google Ads click ID')))
    fd=lambda n,l,t,a: f'<div class="half"><label for="{n}">{l}</label><input id="{n}" name="{n}" type="{t}" autocomplete="{a}" required></div>'
    form=f'<form class="form" id="enquiry"><div class="trio"><div><label for="EventType">Occasion</label><select id="EventType" name="EventType" data-from="occasion"><option value="">Choose an occasion</option>{"".join(f"<option>{E(o)}</option>" for o in OCC)}</select></div><div><label for="EventDate">Preferred date</label><input id="EventDate" name="EventDate" type="date" data-from="date"></div><div><label for="GuestNumbers">Guests</label><input id="GuestNumbers" name="GuestNumbers" type="number" inputmode="numeric" min="1" data-from="guests"></div></div>{fd("FirstName","First name","text","given-name")}{fd("LastName","Last name","text","family-name")}{fd("PhoneNumber","Phone number","tel","tel")}{fd("Email","Email","email","email")}<div><label for="Comments">Tell us about your event</label><textarea id="Comments" name="Comments" rows="6" required></textarea></div>{hid}<div><p class="hint">Occasion, date and guests are optional.</p><button class="btn">Send enquiry</button></div></form><div class="sent" id="sent" tabindex="-1" hidden><h2>Enquiry form complete</h2><p>This is a preview, so nothing was sent. On the live site this enquiry goes to the TLC sales team with the source details below.</p><dl></dl></div>'
    body=f'<section class="band"><div class="wrap split"><div><div class="prose">{r[0]}</div><div class="formbox">{form}</div></div><div class="aside"><div class="prose">{"".join(r[1:])}</div><p style="margin-top:1.5rem"><a class="btn line" href="{BROCHURE}">Download the brochure (PDF)</a></p></div></div></section>'
    return hero(p)+body,[BIZ]
F=dict(home=t_home,hub=t_hub,service=t_service,boat=t_boat,general=t_general,newslist=t_newslist,post=t_post,contact=t_contact)
if __name__=='__main__':
    for d in os.listdir(SITE):
        if d not in('css','js','img') : 
            q=os.path.join(SITE,d); shutil.rmtree(q) if os.path.isdir(q) else os.remove(q)
    for p in PG:
        b,ld=F[p['tpl']](p)
        if p['tpl']!='contact': b+=cta(p)
        page(p['path'],p['title'],short(p)[0],b,ld)
    import review; review.build(globals())
    import homes; homes.build(globals())   # home page designs 2 to 8
