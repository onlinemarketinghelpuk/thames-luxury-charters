"""Home page designs 2 to 6, and the page that shows all six. Home 1 is the normal home page and is not touched here.
Every design carries the same text, links and enquiry fields as Home 1. Layout lives in css/homes.css, behaviour in js/homes.js."""
import os,re,json,shutil
NAMES=[(1,'Film and booking bar','/','The fleet film opens behind the Tower Bridge leaves, with the enquiry bar just below it.','A classic start that shows a little of everything.'),
(2,'River journey','/home-2/','The Thames runs down the page. A boat follows it from Putney in daylight to the Thames Barrier at night.','Telling the story of an event on the river.'),
(3,'Three boats','/home-3/','The three boats fill the first screen. Move the guest slider and the boats that are too small fade.','Visitors who first ask which boat fits their numbers.'),
(4,'Editorial','/home-4/','Large type on white, with the film set inside the headline and occasions as a list.','A calm, premium feel, close to a printed brochure.'),
(5,'Enquiry first','/home-5/','Visitors complete one sentence about their event and see which boats fit. The rest sits on one short board.','Getting enquiries quickly, especially from adverts.'),
(6,'Porthole','/home-6/','The film plays inside a brass porthole that opens to fill the screen. Dark throughout, with occasions on a 3D carousel.','Evening events, and the strongest first impression.')]
def build(g):
    UP,VID,_F,BY,E,ic,block,POSTS,pc,cards,planner,river,compare,SPEC,BOATBIG,SITE,HERE,RP,PIERS,OCC,BIZ,page,cta,TELH,TEL,strip,XY=(g[k] for k in 'UP VID _F BY E ic block POSTS pc cards planner river compare SPEC BOATBIG SITE HERE RP PIERS OCC BIZ page cta TELH TEL strip XY'.split())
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
    closing=lambda bar=True: cta(dict(path='/home-design/' if bar else '/')).replace('<section class="cta">','<section class="cta" id="enquire">')
    chips='<ul class="chips">'+''.join(f'<li><a href="/pier-information/{s}/">{E(l)}</a></li>' for s,l,*_ in PIERS)+'</ul>'

    # ---------- Home 2: the river runs down the page, day to night ----------
    HULL='<svg class="hull" viewBox="0 0 40 84" aria-hidden="true"><path d="M20 82C9 82 5 74 5 62V30C5 18 12 8 20 2c8 6 15 16 15 28v32c0 12-4 20-15 20Z"/><path class="deck" d="M20 70c-6 0-9-3-9-9V34c0-7 4-13 9-18 5 5 9 11 9 18v27c0 6-3 9-9 9Z"/><circle cx="20" cy="38" r="4"/><circle cx="20" cy="52" r="4"/></svg>'
    place=lambda s,l: f'<p class="place">{ic("pin")}'+(f'<a href="/pier-information/{s}/">{l}</a>' if s else l)+'</p>'
    b2=f'''<section class="r-hero"><div class="wrap"><h1>{H1}</h1><p>{SUB}</p><div class="acts">{START}{WATCH("line")}</div></div><div class="r-view">{im(BRIDGE,"The Dixie Queen sailing under the raised Tower Bridge",False)}</div></section>
<div class="journey"><svg class="flow" aria-hidden="true"><path class="bed"/><path class="run"/></svg><div class="sail" aria-hidden="true">{HULL}</div>
<section class="stop"><div class="wrap leg"><div class="txt">{place("putney-pier","Putney")}<h2>{IH}</h2><div class="prose">{IT}</div></div><span class="pin"></span><div class="ph tall">{im(G("141/summer-bbq-river-thames-luxury-charters-01.jpg"),"Union Jack deckchairs on deck, facing Tower Bridge")}</div></div></section>
<section class="stop"><div class="wrap"><div class="leg-head">{place("westminster-pier","Westminster")}<h2>What are you planning?</h2></div><span class="pin mid"></span><ul class="banks">'''+''.join(f'<li><div class="ph">{im(PIC[k])}</div><h3><a href="{f[k]["href"]}">{E(k)}</a></h3><p>{E(f[k]["text"])}</p></li>' for k in FOUR)+f'''</ul></div></section>
<section class="dusk">{im(SUNSET)}<div class="wrap">{place("tower-pier","Tower Bridge")}<h2>{E(f["Fleet"]["text"])}</h2></div></section>
<div class="night"><section class="stop"><div class="wrap"><h2 class="vh">Fleet</h2>'''+''.join(f'<div class="leg ship{" flip" if i%2 else ""}"><div class="txt"><h3><a href="/fleet/{k}/">{n}</a></h3><p class="big">{s["Max Capacity"]}</p><p>{cap(s)}</p></div><span class="pin"></span><div class="ph">{im(u,n)}</div></div>' for i,(n,s,k,u) in enumerate(boats))+f'''<p class="after solo">{TOUR} <a href="/fleet/">Compare the fleet</a></p></div></section>
<section class="stop"><div class="wrap leg"><div class="txt">{place("greenwich-pier","Greenwich")}<h2>What our guests say</h2>{quote(QS[0],"big")}</div><span class="pin"></span><div class="pair">{quote(QS[1])}{quote(QS[2])}</div></div></section>
<section class="stop"><div class="wrap leg flip"><div class="txt">{place("north-greenwich-pier","North Greenwich")}<h2>Latest news</h2><ul class="lines">'''+''.join(f'<li><time>{n["date"]}</time><a href="{E(n["href"])}">{E(n["title"])}</a></li>' for n in NEWS)+f'''</ul><p><a href="/news/">All news</a></p></div><span class="pin"></span><div class="txt"><h2>Choose where you board</h2><p>{PIERT}</p>{chips}</div></div></section>
<section class="stop last" id="enquire"><div class="wrap">{place("","Thames Barrier")}<span class="pin mid"></span><h2>It's wonderful on water</h2><p>Tell us the date, the guest numbers and the occasion. We will send a bespoke proposal.</p>{planner("/home-design/")}</div></section></div></div>'''

    # ---------- Home 3: the boats are the first screen ----------
    op=''.join(f'<option value="{i}">{E(l).replace("Max Capacity","Maximum capacity")}</option>' for i,l in enumerate(SPEC[0][1]))
    b3=f'''<section class="trio"><div class="wrap trio-head"><h1>{H1}</h1><p>{SUB}</p></div><div class="panels">'''+''.join(f'<article class="boat panel" data-caps="{",".join(str(v) for v in s.values())}"><div class="ph clip" data-hover>{im(u,"",False)}{vid(*BF[k])}</div><div class="info"><p class="num">{s["Max Capacity"]}<small>guests</small></p><h2><a href="/fleet/{k}/">{n}</a></h2><p class="fit" hidden></p><p class="det">{cap(s)}</p></div></article>' for n,s,k,u in boats)+f'''</div><div class="deckbar"><div class="wrap"><div class="finder" hidden><div><label for="fg">How many guests?</label><input id="fg" type="range" min="10" max="620" step="10" value="120"></div><output for="fg fs">120</output><div><label for="fs">Style of event</label><select id="fs">{op}</select></div></div><a class="btn guests-go" href="/contact/">Start your enquiry</a></div></div></section>
<section class="band"><div class="wrap duo"><div><h2>{IH}</h2><div class="prose">{IT}</div></div><div class="ph">{im(DINING,"Tables laid for fine dining aboard the Elizabethan")}</div></div></section>
<section class="band pale"><div class="wrap side"><div><h2>{E(f["Fleet"]["text"])}</h2><p class="after">{TOUR}</p><p><a class="btn line" href="/fleet/">Compare the fleet</a></p></div>{compare()}</div></section>
<section class="band"><div class="wrap side"><div><h2>What are you planning?</h2></div><ul class="rows">'''+''.join(f'<li><div class="ph">{im(PIC[k])}</div><div><h3><a href="{f[k]["href"]}">{E(k)}</a></h3><p>{E(f[k]["text"])}</p></div>{ic("arrow")}</li>' for k in FOUR)+f'''</ul></div></section>{MAP()}
<section class="band pale"><div class="wrap"><div class="band-head"><h2>What our guests say</h2></div><div class="three-q">{"".join(quote(q) for q in QS)}</div></div></section>
<section class="band"><div class="wrap"><div class="band-head row"><h2>Latest news</h2>{ALLNEWS}</div>{cards(NEWS,"three")}</div></section>{closing()}'''

    # ---------- Home 4: large type, white space ----------
    assert p['h1']=='Luxury on the Thames since 1993'
    b4=f'''<section class="ed-hero clip"><div class="wrap"><h1><span class="ln">Luxury <span class="win film">{im(HEAD,"",False)}{vid("fleet",0)}</span> on</span> <span class="ln">the Thames</span> <span class="ln"><span class="win">{im(G("88/thames-luxury-charters-wedding-reception-boats-couple-kiss.jpg"),"",False)}</span> since 1993</span></h1><div class="ed-sub"><p>{SUB}</p><div class="acts">{START}{WATCH("line")}{PAUSE}</div></div></div></section>
<section class="ed-list"><div class="wrap"><h2>What are you planning?</h2><ul>'''+''.join(f'<li><h3><a href="{f[k]["href"]}">{E(k)}</a></h3><p>{E(f[k]["text"])}</p><div class="ph">{im(PIC[k])}</div></li>' for k in SIX)+f'''</ul></div></section>
<section class="ed-story"><div class="wrap"><div class="ph a">{im(DINING,"Tables laid for fine dining aboard the Elizabethan")}</div><h2>{IH}</h2><div class="prose">{IT}</div><div class="ph b">{im(S("43/thames-luxury-charters-mv-edwardian-boat-upper-open-deck-tower-bridge.jpg"),"The open deck of the Edwardian at Tower Bridge")}</div></div></section>
<section class="ed-fleet"><div class="wrap"><div class="band-head row"><h2>{E(f["Fleet"]["text"])}</h2><a class="btn line" href="/fleet/">Compare the fleet</a></div><ul>'''+''.join(f'<li><div class="ph">{im(u)}</div><h3><a href="/fleet/{k}/">{n}</a></h3><p>{cap(s)}</p></li>' for n,s,k,u in boats)+f'''</ul></div></section>
<section class="ed-quote"><div class="wrap"><h2>What our guests say</h2>{quote(QS[0],"big")}<div class="pair">{quote(QS[1])}{quote(QS[2])}</div></div></section>{MAP()}
<section class="band"><div class="wrap side"><div><h2>Latest news</h2><p class="after">{ALLNEWS}</p></div><ul class="lines">'''+''.join(f'<li><time>{n["date"]}</time><a href="{E(n["href"])}">{E(n["title"])}</a></li>' for n in NEWS)+f'''</ul></div></section>{closing()}'''

    # ---------- Home 5: one sentence starts the enquiry ----------
    SAY=[('Corporate event','a corporate event','Corporate Events'),('Wedding','a wedding','Weddings'),('Party or milestone','a party or milestone','Personal Events'),('Christmas party','a Christmas party',S('38/tlc-christmas-table-setting.jpg')),('Summer party','a summer party','Summer Party Venues'),("New Year's Eve","New Year's Eve",S('59/thames-luxury-charters-london-eye-fireworks-slide.jpg')),('Filming or PR','filming or PR',S('56/thames-luxury-charters-adidas-butlers-wharf-pier.jpg')),('Something else','something else',G('144/thames-luxury-charters-dixie-queen-paddle-steamer.jpg'))]
    assert [s[0] for s in SAY]==OCC
    so=''.join(f'<option value="{E(v)}" data-pic="{E(PIC.get(u,u))}"{" selected" if v=="Wedding" else ""}>{E(t)}</option>' for v,t,u in SAY)
    st=[re.search(r'<h[2-4][^>]*>(.*?)</h[2-4]>',s['html'],re.S) for s in block(BY['/your-event/booking-procedure/'],'steps')]; st=[strip(z[1]) for z in st if z]; assert len(st)==6,st
    WPIC=S('8/thames-luxury-charters-dixie-queen-paddle-steamer-flowers2.jpg')
    tile=lambda k,c: f'<li class="{c} pic">{im(WPIC if k=="Weddings" else PIC[k])}<div><h3><a href="{f[k]["href"]}">{E(k)}</a></h3><p>{E(f[k]["text"])}</p></div></li>'
    b5=f'''<section class="say-hero"><div class="wrap"><div class="say-card"><h1>{H1}</h1><p class="say-sub">{SUB}</p><form class="say" action="/contact/" method="get" aria-label="Start an enquiry"><p>We are planning <span class="slot"><label for="s-o" class="vh">Occasion</label><select id="s-o" name="occasion">{so}</select></span> for <span class="slot n"><label for="s-g" class="vh">Number of guests</label><input id="s-g" name="guests" type="number" inputmode="numeric" min="1" max="620" value="120"></span> guests on <span class="slot d"><label for="s-d" class="vh">Preferred date</label><span class="s-v" aria-hidden="true" hidden>a date to choose</span><input id="s-d" name="date" type="date"></span></p><button class="btn">Start your enquiry{ic("arrow")}</button></form></div><div class="say-pic ph">{im(PIC["Weddings"],"",False)}</div>
<div class="say-fit" hidden><p id="say-word" aria-live="polite"></p><ul>'''+''.join(f'<li data-cap="{s["Max Capacity"]}">{im(u,"",False)}<div><a href="/fleet/{k}/">{n}</a><span>up to {s["Max Capacity"]} guests</span></div></li>' for n,s,k,u in boats)+f'''</ul></div></div></section>
<section class="band next"><div class="wrap"><div class="band-head row"><h2>Six steps to your event</h2><a class="btn line" href="/your-event/booking-procedure/">See the booking procedure</a></div><ol>{"".join(f"<li>{E(z)}</li>" for z in st)}</ol></div></section>
<section class="board"><div class="wrap"><h2 class="vh">Plan your event</h2><ul>{tile("Weddings","w2 h2x")}{tile("Corporate Events","w2")}{tile("Personal Events","w2")}{tile("Summer Party Venues","w2")}<li class="w2 pic">{im(PIC["3D Tours"])}<div><h3><a href="{T3["href"]}">{E(T3["title"])}</a></h3><p>{E(T3["text"])}</p></div></li>
<li class="w2 deep"><h3><a href="/fleet/">{E(f["Fleet"]["text"])}</a></h3><dl>'''+''.join(f'<div><dt>{n}</dt><dd>{s["Max Capacity"]}</dd></div>' for n,s,k,u in boats)+f'''</dl><p>Maximum guests</p></li><li class="w4 tide">{quote(QS[0],"big")}</li>
<li class="w4 story"><h3>{IH}</h3><div class="prose">{IT}</div></li><li class="w2 news"><h3><a href="/news/">Latest news</a></h3><ul class="lines">'''+''.join(f'<li><time>{n["date"]}</time><a href="{E(n["href"])}">{E(n["title"])}</a></li>' for n in NEWS)+f'''</ul></li><li class="w3 plain">{quote(QS[1])}</li><li class="w3 plain">{quote(QS[2])}</li><li class="w6 deep piers"><div><h3>Choose where you board</h3><p>{PIERT}</p></div><svg viewBox="-10 60 1230 330" aria-hidden="true"><path d="{RP}"/>'''+''.join('<circle cx="%.0f" cy="%.0f" r="9"/>'%XY(z[2]) for z in PIERS)+f'''</svg>{chips}</li></ul></div></section>{closing(False)}'''

    # ---------- Home 6: through the porthole ----------
    bolts=''.join(f'<i style="--a:{i*30}deg"></i>' for i in range(12))
    b6=f'''<section class="port clip"><div class="stick"><div class="scene">{im(HEAD,"",False)}{vid("fleet",0)}</div><div class="ring" aria-hidden="true">{bolts}</div><div class="wrap say1"><h1>{H1}</h1><p>{SUB}</p><div class="acts">{START}{WATCH()}</div></div><div class="wrap say2"><h2>{IH}</h2></div>{PAUSE}</div></section>
<section class="aboard"><div class="wrap"><div class="prose">{IT}</div></div></section>
<section class="turner"><div class="wrap band-head row"><h2>What are you planning?</h2><div class="spin" hidden><button type="button" data-d="-1" aria-label="Previous occasion">{ic("arrow")}</button><button type="button" data-d="1" aria-label="Next occasion">{ic("arrow")}</button></div></div><div class="stage"><ul class="wheel">'''+''.join(f'<li style="--i:{i}">{im(PIC[k])}<div><h3><a href="{f[k]["href"]}">{E(k)}</a></h3><p>{E(f[k]["text"])}</p></div></li>' for i,k in enumerate(SIX))+f'''</ul></div></section>
<section class="stack"><h2 class="vh">{E(f["Fleet"]["text"])}</h2>'''+''.join(f'<article>{im(u)}<div class="wrap"><h3><a href="/fleet/{k}/">{n}</a></h3><dl>'+''.join(f'<div><dt>{E(l).replace("Max Capacity","Maximum guests")}</dt><dd>{v}</dd></div>' for l,v in s.items())+'</dl></div></article>' for n,s,k,u in boats)+f'''</section><p class="wrap after">{TOUR} <a href="/fleet/">Compare the fleet</a></p>
{MAP()}<section class="band"><div class="wrap"><div class="band-head"><h2>What our guests say</h2></div><div class="voices n3">{quote(QS[0],"big")}{quote(QS[1])}{quote(QS[2])}</div></div></section>
<section class="band tight"><div class="wrap"><div class="band-head row"><h2>Latest news</h2>{ALLNEWS}</div>{cards(NEWS,"three")}</div></section>{closing()}'''

    ver=g['VER']
    def finish(path,n):
        fn=os.path.join(SITE,path.strip('/'),'index.html'); h=open(fn,encoding='utf8').read()
        h=h.replace('</head>',f'<link rel="stylesheet" href="../css/homes.css?v={ver("css/homes.css")}"></head>',1).replace('</body>',f'<script src="../js/homes.js?v={ver("js/homes.js")}" defer></script></body>',1)
        if n:
            pk='<nav class="preview picks" aria-label="Home page designs"><a href="../homes/">All designs</a>'+''.join(f'<a href="{".."+u}"{" aria-current=page" if i==n else ""} aria-label="Home {i}, {t}">{i}</a>' for i,t,u,*_ in NAMES)+'</nav>'
            h,k=re.subn(r'<span class="preview">.*?</span>',lambda _:pk,h,count=1); assert k==1
        open(fn,'w',encoding='utf8',newline='\n').write(h)
    for (n,t,u,*_),b in zip(NAMES[1:],(b2,b3,b4,b5,b6)):
        page(u,f'Home {n}: {t} | Thames Luxury Charters',p['desc'],b,[BIZ],cur='/',cls=f'hd h{n}',canon='/'); finish(u,n)
    # ---------- all six side by side ----------
    os.makedirs(f'{SITE}/img',exist_ok=True)
    for i in range(1,7):
        s=f'{HERE}/shots/home-{i}.jpg'
        if os.path.exists(s): shutil.copy(s,f'{SITE}/img/home-{i}.jpg')
    li=''.join(f'<li><div class="ph"><img src="/img/home-{i}.jpg" alt="First screen of Home {i}" width="960" height="573"{"" if i<3 else " loading=lazy"}></div><h2><a href="{u}">Home {i}: {t}</a></h2><p>{d}</p><p class="best"><strong>Best for:</strong> {w[0].lower()+w[1:]}</p></li>' for i,t,u,d,w in NAMES)
    page('/homes/','Six home page designs | Thames Luxury Charters','Six home page designs to compare.',f'<section class="post-head"><div class="wrap"><h1>Six home page designs</h1><p class="intro">Each one holds the same text, photos, links and enquiry fields, so you can judge the layout alone. Colours and type are the current placeholders and will follow the approved brand. Parts can be combined.</p></div></section><section class="picker"><div class="wrap"><ul>{li}</ul></div></section>',cls='hd homes'); finish('/homes/',0)
    print('home designs: 5 pages and the overview')
