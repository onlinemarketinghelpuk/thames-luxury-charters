"""Home page designs 2 to 8, and the page that shows all eight. Home 1 is the normal home page and is not touched here.
Every design carries the text, links and enquiry fields of Home 1, plus the landmarks and planning links from tlc.py. Layout lives in css/homes.css, behaviour in js/homes.js."""
import os,re,json,math,shutil,footers,real,tlc
NAMES=[(1,'Film and booking bar','/','The fleet film opens behind the Tower Bridge leaves, with the enquiry bar just below it.','A classic start that shows a little of everything.'),
(2,'London from the air','/home-2/','The boats on film, from an afternoon on the river to the lights of the evening. Below, a map of the real city flies along the Thames from Putney to The O2 and raises a photo of every pier where it stands. The boats, events and reviews follow in quiet rows.','Showing where TLC sails and where guests can board.'),
(3,'Three boats','/home-3/','The Dixie Queen, the Elizabethan and the Edwardian side by side on film. Set the number of guests and the boats that fit stay in colour. Each boat then opens to photos of its own rooms and decks.','Visitors who first ask which boat fits their numbers.'),
(4,'Flying gallery','/home-4/','Photos of the boats, the food and the parties float in the air around the headline. Scrolling flies the visitor through them, until a film fills the screen. The events then settle on one another like cards, a large picture changes with each boat, and ten landmarks on the river open one at a time.','A modern first impression, led by real photos.'),
(5,'One sentence','/home-5/','Visitors finish one sentence: the occasion, the guests and the date. The film behind it changes to suit, and the boats that fit are named at once. Six photos then show how a booking runs.','Getting enquiries quickly, especially from adverts.'),
(6,'Porthole','/home-6/','The film plays inside a brass porthole that opens to fill the screen. Then an evening on board: the boats sail out of the porthole at sunset, the piers turn on a brass dial, and London goes by outside the cabin windows.','Evening events, and the strongest first impression.'),
(7,'Waterline','/home-7/','The classic order of Home 1, seen from the surface of the river: sky and city above, the hull and the deep below. The headline changes colour where the water crosses it, and each boat floats in its own block of river.','A fresh, daylight look that keeps a familiar layout.'),
(8,'The river','/home-8/','The enquiry form stands on one bank, the headline on the other, and Tower Bridge joins them. One 3D Thames winds down the whole page, past every section, through a white model of London. The Dixie Queen leads the way as you scroll, the fleet lies moored on it, the piers stand along it and it opens into the sea at the foot.','A light, modern look that leads visitors from the first screen to the enquiry.')]
def build(g):
    fleet=g['fleet']; UP,VID,_F,BY,E,ic,block,POSTS,pc,cards,planner,river,compare,SPEC,BOATBIG,SITE,HERE,RP,PIERS,OCC,BIZ,page,cta,TELH,TEL,strip,XY=(g[k] for k in 'UP VID _F BY E ic block POSTS pc cards planner river compare SPEC BOATBIG SITE HERE RP PIERS OCC BIZ page cta TELH TEL strip XY'.split())
    p=BY['/']; x=re.sub(r'<p><img[^>]*river-blue[^>]*></p>','',block(p,'rich')); m=re.match(r'\s*<h2>(.*?)</h2>(.*)',x,re.S); IH,IT=m[1],m[2]
    f={c['title']:c for c in block(p,'featured')}; H1=E(p['h1']); SUB='Private charter boats for corporate events, weddings and parties, sailing from Tower Bridge.'
    S=lambda s: UP+'sliderimages/'+s; G=lambda s: UP+'galleryimages/'+s
    PIC={'Corporate Events':S('58/thames-luxury-charters-group-drink-cheers.jpg'),'Weddings':G('88/thames-luxury-charters-wedding-reception-boats-couple-kiss.jpg'),'Personal Events':S('43/thames-luxury-charters-champagne.jpg'),'Summer Party Venues':G('141/summer-bbq-river-thames-luxury-charters-01.jpg'),'Fleet':G('144/thames-luxury-charters-dixie-queen-paddle-steamer.jpg'),'3D Tours':S('10/elizabethan-upper-deck-2020-02.jpg')}
    FOUR=['Corporate Events','Weddings','Personal Events','Summer Party Venues']; SIX=FOUR+['Fleet','3D Tours']
    BRIDGE=S('8/thames-luxury-charters-dixie-queen-paddle-steamer-tower-bridge2.jpg'); SUNSET=S('8/thames-luxury-charters-dixie-queen-paddle-steamer-tower-bridge-sunset2.jpg'); DINING=S('10/thames-luxury-charters-ps-elizabethan-paddle-steamer-london-fine-dining-internal.jpg')
    HEAD=UP+'bannerimages/thames-luxury-charters-elizabethan-tower-bridge-header.jpg'
    boats=[(n,s,k,BOATBIG[k]) for n,s,k in SPEC]; BF={'dixie-queen':('dq',10.4),'elizabethan':('el',14.3),'edwardian':('ed',7.3)}
    im=lambda u,alt='',lazy=True,c='': f'<img src="{E(u)}" alt="{E(alt)}"{" loading=lazy" if lazy else " fetchpriority=high"}{f" class={c}" if c else ""}>'
    vid=lambda k,t: f'<video muted loop playsinline preload="none" tabindex="-1" aria-hidden="true" data-src="{VID}{_F[k]}" data-start="{t}"></video>'
    PAUSE='<button class="reel-btn clip-btn" type="button" aria-label="Play the background film" hidden><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path class="pl" d="m7 4 13 8-13 8z"/><path class="pa" d="M8 5v14M16 5v14"/></svg></button>'
    WATCH=lambda c='ghost': f'<a class="btn {c}" href="https://www.youtube.com/watch?v=yeXNCdnaxhA">{ic("play")}Watch the film</a>'
    START='<a class="btn" href="#enquire">Start your enquiry</a>'
    allq={q['n']:q for z in g['PG'] for q in (block(z,'quotes') or [])}; QS=[next(q for n,q in allq.items() if n==w or w=='Mark Hubbard' and n.startswith(w)) for w in ('Flight Club','Mark Hubbard','Chris')]
    quote=lambda q,c='': f'<blockquote class="quote {c}">'+''.join(f'<p>{E(t)}</p>' for t in q['q'])+f'<footer>{E(q["n"])}</footer></blockquote>'
    cap=lambda s: f"Up to {s['Max Capacity']} guests, or {s['Fine Dining']} for fine dining."
    T3=f['3D Tours']; TOUR=f'{ic("tour")}{E(T3["text"])} with our <a href="{T3["href"]}">{E(T3["title"])}</a>.'
    NEWS=[pc(z) for z in POSTS[:3]]; ALLNEWS='<a class="btn line" href="/news/">All news</a>'; PIERT='We sail from Putney to the Thames Barrier. Pick a pier for directions, landmarks and the boats that can call there.'
    MAP=lambda: river(title='Choose where you board',text=PIERT,draw=True)
    closing=lambda bar=True: cta(dict(path='/home-design/' if bar else '/')).replace('<section class="cta">','<section class="cta" id="enquire">').replace("<h2>It's wonderful on water</h2>",'<h2><a href="/about-tlc/">Find out why it’s wonderful on water</a></h2>')
    chips='<ul class="chips">'+''.join(f'<li><a href="/pier-information/{s}/">{E(l)}</a></li>' for s,l,*_ in PIERS)+'</ul>'

    TL=tlc.build({**g,**locals()}); plan,sights,compass=TL['plan'],TL['sights'],TL['compass']   # landmarks, event planning, compass
    # ---------- Homes 2 to 5: TLC's own films and photographs (build/real.py) ----------
    op=''.join(f'<option value="{i}">{E(l).replace("Max Capacity","Maximum capacity")}</option>' for i,l in enumerate(SPEC[0][1]))
    b2,b3,b4,b5=real.build({**g,**locals()})

    # ---------- Home 6: through the porthole ----------
    bolts=''.join(f'<i style="--a:{i*30}deg"></i>' for i in range(12))
    # From the fleet on: an evening on board, sunset to midnight. Each section is one brass piece of the ship (build/3d/src/home6.js, js/homes.js)
    rim=f'<span class="rim" aria-hidden="true">{bolts}</span>'
    FLEET6=f'<section class="fleet6"><div class="pin6"><div class="g3" data-3d></div><div class="wrap"><h2>{E(f["Fleet"]["text"])}</h2><ul class="boats6">'+''.join(f'<li data-k="{BF[k][0]}"><div class="eye6">{im(u)}{rim}</div><h3><a href="/fleet/{k}/">{n}</a></h3><dl>'+''.join(f'<div><dt>{E(l).replace("Max Capacity","Maximum guests")}</dt><dd>{v}</dd></div>' for l,v in s.items())+'</dl></li>' for n,s,k,u in boats)+'</ul><div class="pick6">'+''.join(f'<button type="button">{n}</button>' for n,*_ in boats)+f'</div><p class="after">{TOUR} <a href="/fleet/">Compare the fleet</a></p></div></div></section>'
    lamps=''.join('<circle class="lamp" data-i="{}" cx="{:.0f}" cy="{:.0f}" r="7"/>'.format(i,*g['XY'](x[2])) for i,x in enumerate(PIERS))
    DIAL6=f'<section class="dial6"><div class="wrap head6"><h2>Choose where you board</h2><p>{PIERT}</p></div><div class="dial"><div class="disc"><ul>'+''.join(f'<li style="--i:{i}" data-n="{E(BY[f"/pier-information/{s}/"]["h1"])}"><a href="/pier-information/{s}/">{E(l)}</a></li>' for i,(s,l,*_) in enumerate(PIERS))+f'</ul></div><div class="mid6"><div class="read6" hidden><div class="spin"><button type="button" data-d="-1" aria-label="Previous pier, upstream">{ic("arrow")}</button><p class="name6" aria-hidden="true"></p><button type="button" data-d="1" aria-label="Next pier, downstream">{ic("arrow")}</button></div><a class="btn line go6" href="/pier-information/">Directions</a></div><svg class="map6" viewBox="-10 10 1230 425" aria-hidden="true"><path class="bed" d="{RP}"/><path class="water" d="{RP}"/>{lamps}<g class="ship"><circle r="26"/><circle r="11"/></g></svg></div></div></section>'
    hatch=lambda u,q,c='': f'<div class="guest {c}"><div class="eye6 hatch">{im(u)}{rim}<span class="lid" aria-hidden="true"></span></div>{quote(q,c)}</div>'
    def log(x):
        d,m=x['date'].split(' ',1); return f'<li><time><b>{d}</b> {m}</time><div><h3><a href="{x["href"]}">{E(x["title"])}</a></h3><p>{E(x["text"])}</p></div><div class="eye6">{im(x["img"])}</div></li>'
    LOG6=''.join(map(log,NEWS))
    words=re.search(r'<div class="wrap">(.*)</div></section>',closing(),re.S)[1]
    CABIN6=f'<section class="cabin" id="enquire"><div class="view6"><div class="glass6"><div class="flat">{im(SUNSET)}</div><div class="g3" data-3d></div></div>'+f'<div class="frame6">{rim}</div>'*3+f'</div><div class="wrap">{words}</div></section>'
    b6=f'''<section class="port clip"><div class="stick"><div class="scene">{im(HEAD,"",False)}{vid("fleet",0)}</div><div class="ring" aria-hidden="true">{bolts}</div><div class="wrap say1"><h1>{H1}</h1><p>{SUB}</p><div class="acts">{START}{WATCH()}</div></div><div class="wrap say2"><h2>{IH}</h2></div>{PAUSE}</div></section>
<section class="aboard"><div class="wrap"><div class="prose">{IT}</div></div></section>
<section class="turner"><div class="wrap band-head row"><h2>What are you planning?</h2><div class="spin" hidden><button type="button" data-d="-1" aria-label="Previous occasion">{ic("arrow")}</button><button type="button" data-d="1" aria-label="Next occasion">{ic("arrow")}</button></div></div><div class="stage"><ul class="wheel">'''+''.join(f'<li style="--i:{i}">{im(PIC[k])}<div><h3><a href="{f[k]["href"]}">{E(k)}</a></h3><p>{E(f[k]["text"])}</p></div></li>' for i,k in enumerate(SIX))+f'''</ul></div></section>
{FLEET6}
{DIAL6}
{sights("sights6")}
<section class="guests6"><div class="wrap"><h2>What our guests say</h2>{hatch(DINING,QS[0],"big")}{hatch(SUNSET,QS[1])}{hatch(S("10/elizabethan-upper-deck-2020-02.jpg"),QS[2])}</div></section>
{plan("help6")}
<section class="log6"><div class="wrap"><div class="band-head row"><h2>Latest news</h2>{ALLNEWS}</div><ul>{LOG6}</ul></div></section>
{CABIN6}'''

    # ---------- Homes 7 and 8: the classic order of Home 1, with 3D in every section ----------
    ONE,TWO=re.match(r'(.*?) (Thames.*)',p['h1']).groups(); FL=f["Fleet"]["text"]
    def fleet3(c):   # Home 1's guest finder and cards, with a 3D stage in place of each photo
        h=fleet().replace('class="ph"','class="ph" data-3d').replace('cards three',f'cards three {c}')
        for _,_,k in SPEC: h,n=re.subn(r'<li class="card boat"(?! data-k)(?=(?:(?!</li>).)*?/fleet/'+k+'/)',f'<li class="card boat" data-k="{BF[k][0]}"',h,count=1); assert n==1,k
        return h
    BAR=f'<div class="wrap lift">{planner()}</div>'; RIV=river(title='Choose where you board',text=PIERT)
    tiles=lambda c: f'<section class="band tight"><div class="wrap"><div class="band-head"><h2>What are you planning?</h2></div><ul class="tiles {c}">'+''.join(f'<li><div class="pic">{im(PIC[k])}</div><div class="cap"><h3><a href="{f[k]["href"]}">{E(k)}</a></h3><p>{E(f[k]["text"])}</p></div></li>' for k in FOUR)+'</ul></div></section>'
    fl=lambda c,k: f'<section class="band pale {c}"><div class="wrap"><div class="band-head row"><h2>{E(FL)}</h2><a class="btn line" href="/fleet/">Compare the fleet</a></div>{fleet3(k)}<p class="after">{TOUR}</p></div></section>'
    voices=f'<div class="voices n3">{quote(QS[0],"big")}{quote(QS[1])}{quote(QS[2])}</div>'
    news=lambda c: f'<section class="band {c}"><div class="wrap"><div class="band-head row"><h2>Latest news</h2>{ALLNEWS}</div>{cards(NEWS,"three")}</div></section>'
    # Home 7's map: the same river drawn five times, each cut deeper, like a chart made of layered board
    svg=re.search(r'<svg viewBox="-10 10.*?</svg>',RIV,re.S)[0]; view=re.search(r'viewBox="[^"]*"',svg)[0]; route=re.search(r'<path class="water[^>]*/>',svg)[0]
    cuts=''.join(f'<svg class="cut c{i}" {view} aria-hidden="true" style="--i:{i}"><path d="{RP}"/></svg>' for i in range(5))
    CHART=RIV.replace('class="river"','class="river chart"').replace(svg,f'<div class="deep">{cuts}{svg.replace(route,"")}</div>')
    b7=f'''<section class="dive" data-scene7="dive"><div class="g3" data-3d></div><div class="flat">{im(HEAD,"The Elizabethan passing Tower Bridge",False)}</div><div class="wrap"><h1 data-t="{E(ONE)}&#10;{E(TWO)}"><span class="over">{E(ONE)} <br>{E(TWO)}</span></h1><div class="below"><p>{SUB}</p><div class="acts">{WATCH()}</div></div></div></section>
{BAR}<section class="band"><div class="wrap duo"><div><h2>{IH}</h2><div class="prose">{IT}</div></div><div class="rafts"><div class="raft">{im(DINING,"Tables laid for fine dining aboard the Elizabethan")}</div><div class="raft">{im(PIC["Personal Events"])}</div><div class="raft">{im(PIC["Weddings"])}</div></div></div></section>
{tiles("tide")}{plan("help7")}{fl("","blocks")}{CHART}{sights("sights7")}
<section class="band pale sea7" data-scene7="sea"><div class="wrap"><div class="band-head"><h2>What our guests say</h2></div>{voices}</div><div class="g3" data-3d></div></section>
{news("surface")}{closing(False).replace('<section class="cta" id="enquire">','<section class="cta above7" id="enquire" data-scene7="above"><div class="g3" data-3d></div>')}'''
    # Home 8: one river runs down the page behind every section. Its course is worked out from where these blocks stand (build/3d/src/home8.js)
    shot=lambda k: f'<li><div class="pic">{im(PIC[k])}</div><div class="cap"><h3><a href="{f[k]["href"]}">{E(k)}</a></h3><p>{E(f[k]["text"])}</p></div></li>'
    berths=''.join(f'<li><a href="/pier-information/{s}/">{E(l)}</a></li>' for s,l,*_ in PIERS)
    b8=f'''<div class="g3 run8" data-3d></div><section class="src8"><div class="flat">{im(BRIDGE,"The Dixie Queen sailing under the raised Tower Bridge",False)}</div><div class="wrap"><div class="copy8"><h1>{H1}</h1><p>{SUB}</p><div class="acts">{WATCH("line")}</div></div><div class="plan8">{planner()}</div></div></section>
<section class="isle8"><div class="wrap"><div class="col"><h2>{IH}</h2><div class="prose">{IT}</div></div><div class="pic8">{im(DINING,"Tables laid for fine dining aboard the Elizabethan")}</div></div></section>
<section class="shore8"><div class="wrap"><div class="band-head"><h2>What are you planning?</h2></div><ul class="r1">{shot(FOUR[0])}{shot(FOUR[1])}</ul><ul class="r2">{shot(FOUR[2])}{shot(FOUR[3])}</ul></div></section>
<section class="quay8"><div class="wrap"><div class="band-head row"><h2>{E(FL)}</h2><a class="btn line" href="/fleet/">Compare the fleet</a></div>{fleet3("moor").replace(" data-3d","")}<p class="after">{TOUR}</p></div></section>
<section class="pier8"><div class="wrap"><div class="col"><h2>Choose where you board</h2><p>{PIERT}</p></div><ul class="berths">{berths}</ul></div></section>
{sights("sights8")}
<section class="say8"><div class="wrap"><div class="band-head"><h2>What our guests say</h2></div>{voices}</div></section>
<section class="news8"><div class="wrap"><div class="band-head row"><h2>Latest news</h2>{ALLNEWS}</div>{cards(NEWS,"three")}</div></section>
{plan("help8")}
{closing(False).replace('<section class="cta" id="enquire">','<section class="cta sea8" id="enquire">')}'''

    ver=g['VER']
    def finish(path,n):
        fn=os.path.join(SITE,path.strip('/'),'index.html'); h=open(fn,encoding='utf8').read()
        h=h.replace('</head>',f'<link rel="stylesheet" href="../css/homes.css?v={ver("css/homes.css")}"></head>',1).replace('</body>',f'<script src="../js/homes.js?v={ver("js/homes.js")}" data-scenes="{ver("js/scenes.js")}" defer></script></body>',1)
        if n:
            pk='<nav class="preview picks" aria-label="Home page designs"><a href="../homes/">All<span> designs</span></a>'+''.join(f'<a href="{".."+u}"{" aria-current=page" if i==n else ""} aria-label="Home {i}, {t}">{i}</a>' for i,t,u,*_ in NAMES)+'</nav>'
            h=footers.build(n,h)
            h,k=re.subn(r'<span class="preview">.*?</span>',lambda _:pk,h,count=1); assert k==1
        open(fn,'w',encoding='utf8',newline='\n').write(h)
    for (n,t,u,*_),b in zip(NAMES[1:],(b2,b3,b4,b5,b6,b7,b8)):
        page(u,f'Home {n}: {t} | Thames Luxury Charters',p['desc'],b,[BIZ],cur='/',cls=f'hd h{n}',canon='/'); finish(u,n)
    # ---------- all eight side by side ----------
    os.makedirs(f'{SITE}/img',exist_ok=True)
    for i in range(1,len(NAMES)+1):
        s=f'{HERE}/shots/home-{i}.jpg'
        if os.path.exists(s): shutil.copy(s,f'{SITE}/img/home-{i}.jpg')
    li=''.join(f'<li><div class="ph"><img src="/img/home-{i}.jpg" alt="First screen of Home {i}" width="960" height="573"{"" if i<3 else " loading=lazy"}></div><h2><a href="{u}">Home {i}: {t}</a></h2><p>{d}</p><p class="best"><strong>Best for:</strong> {w[0].lower()+w[1:]}</p></li>' for i,t,u,d,w in NAMES)
    page('/homes/','Eight home page designs | Thames Luxury Charters','Eight home page designs to compare.',f'<section class="post-head"><div class="wrap"><h1>Eight home page designs</h1><p class="intro">They share the same core text, links and enquiry fields, so you can judge the layout. Homes 2 to 8 also tell the stories of ten landmarks on the river and link to help with planning an event. Colours and type are the current placeholders and will follow the approved brand. Parts can be combined.</p></div></section><section class="picker"><div class="wrap"><ul>{li}</ul></div></section>',cls='hd homes'); finish('/homes/',0)
    print('home designs: 7 pages and the overview')
