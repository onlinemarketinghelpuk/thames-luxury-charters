"""Home page designs 2 to 8, and the page that shows all eight. Home 1 is the normal home page and is not touched here.
Every design carries the same text, links and enquiry fields as Home 1. Layout lives in css/homes.css, behaviour in js/homes.js."""
import os,re,json,math,shutil,footers
NAMES=[(1,'Film and booking bar','/','The fleet film opens behind the Tower Bridge leaves, with the enquiry bar just below it.','A classic start that shows a little of everything.'),
(2,'River voyage','/home-2/','A 3D London built along the real course of the Thames. Scrolling sails the Dixie Queen from Putney by day to the Thames Barrier at night.','Telling the story of an event on the river.'),
(3,'Model fleet','/home-3/','The three boats as 3D models at sunset. Move the guest slider and the boats that fit light up and come forward. Decks lift apart, and a river table shows the piers.','Visitors who first ask which boat fits their numbers.'),
(4,'Pop-up book','/home-4/','A printed brochure that comes to life: paper London pops up from the page, leaflets unfold, the fleet takes the stage of a toy theatre and letters slide out of their envelopes.','A warm, playful, premium feel on a light background.'),
(5,'Your guests','/home-5/','Visitors complete one sentence and a 3D party fills with exactly that many guests. Crowds form the numbers 620, 235 and 90, and the piers sit on a departure board.','Getting enquiries quickly, especially from adverts.'),
(6,'Porthole','/home-6/','The film plays inside a brass porthole that opens to fill the screen. Dark throughout, with occasions on a 3D carousel.','Evening events, and the strongest first impression.'),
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
    closing=lambda bar=True: cta(dict(path='/home-design/' if bar else '/')).replace('<section class="cta">','<section class="cta" id="enquire">')
    chips='<ul class="chips">'+''.join(f'<li><a href="/pier-information/{s}/">{E(l)}</a></li>' for s,l,*_ in PIERS)+'</ul>'

    # ---------- Home 2: one unbroken 3D voyage. Each data-leg is a stretch of river, sailed by the page scroll (build/3d/src/home2.js) ----------
    place=lambda s,l: f'<p class="place">{ic("pin")}'+(f'<a href="/pier-information/{s}/">{l}</a>' if s else l)+'</p>'
    LAB={'westminster-pier':(-16,10,'end'),'london-eye-waterloo-pier':(17,16,'start'),'embankment-pier':(-18,-12,'end'),'festival-pier':(24,38,'start'),'crown-pier':(-26,-44,'end'),'blackfriars-pier':(-4,-74,'middle'),'bankside-pier':(16,62,'start'),'tower-pier':(24,-40,'start'),'butlers-wharf-pier':(14,38,'start'),'imperial-wharf-marina':(18,24,'start'),'chelsea-harbour-pier':(-18,-14,'end'),'cadogan-pier':(-16,-26,'end')}
    def dot(s,l,at,d,an):
        dx,dy,an=LAB.get(s,(*d,an)); n=math.hypot(dx,dy); lead=f'<i style="--l:{n-12:.0f}px;--a:{math.degrees(math.atan2(-dx,dy)):.0f}deg"></i>' if n>34 else ''
        return f'<li><a href="/pier-information/{s}/" data-x="{at[0]}" data-y="{at[1]}" class="{an}" style="--dx:{dx}px;--dy:{dy}px">{lead}<span>{E(l)}</span></a></li>'
    dots=''.join(dot(*z) for z in PIERS)
    b2=f'''<div class="voyage"><div class="film3d" data-3d></div>
<section class="v-hero" data-leg><div class="wrap"><h1>{H1}</h1><p>{SUB}</p><div class="acts">{START}{WATCH("line")}</div></div><div class="flat">{im(BRIDGE,"The Dixie Queen sailing under the raised Tower Bridge",False)}</div></section>
<section class="v-story" data-leg><div class="wrap"><div class="sheet">{place("putney-pier","Putney")}<h2>{IH}</h2><div class="prose">{IT}</div></div></div></section>
<section class="v-eye" data-leg><div class="hold"><div class="wrap">{place("westminster-pier","Westminster")}<h2>What are you planning?</h2></div><ul class="caps">'''+''.join(f'<li><div class="ph">{im(PIC[k])}</div><div class="t"><h3><a href="{f[k]["href"]}">{E(k)}</a></h3><p>{E(f[k]["text"])}</p></div></li>' for k in FOUR)+f'''</ul></div></section>
<section class="v-bridge" data-leg><div class="hold"><div class="flat">{im(SUNSET)}</div><div class="wrap">{place("tower-pier","Tower Bridge")}<h2>{E(f["Fleet"]["text"])}</h2></div></div></section>
<section class="v-fleet dark" data-leg><h2 class="vh">Fleet</h2>'''+''.join(f'<article><div class="wrap"><p class="big">{s["Max Capacity"]}</p><h3><a href="/fleet/{k}/">{n}</a></h3><p>{cap(s)}</p><div class="ph">{im(u,n)}</div>'+(f'<p class="after">{TOUR} <a href="/fleet/">Compare the fleet</a></p>' if i==2 else '')+'</div></article>' for i,(n,s,k,u) in enumerate(boats))+f'''</section>
<section class="v-say dark" data-leg><div class="wrap head">{place("greenwich-pier","Greenwich")}<h2>What our guests say</h2></div>{"".join(f'<div class="turn"><div class="wrap">{quote(q,"big" if i==0 else "")}</div></div>' for i,q in enumerate(QS))}</section>
<section class="v-news dark" data-leg><div class="hold"><div class="wrap">{place("north-greenwich-pier","North Greenwich")}<h2>Latest news</h2><a class="btn ghost" href="/news/">All news</a></div><ul class="boards">'''+''.join(f'<li><img src="{E(n["img"])}" alt="" loading="lazy"><div><time>{n["date"]}</time><h3><a href="{E(n["href"])}">{E(n["title"])}</a></h3></div></li>' for n in NEWS)+f'''</ul></div></section>
<section class="v-map dark" data-leg><div class="hold"><div class="wrap"><h2>Choose where you board</h2><p>{PIERT}</p>{chips}</div><ul class="pier-dots">{dots}</ul></div></section>
<section class="v-last dark" data-leg id="enquire"><div class="wrap">{place("","Thames Barrier")}<h2>It's wonderful on water</h2><p>Tell us the date, the guest numbers and the occasion. We will send a bespoke proposal.</p>{planner("/home-design/")}</div></section></div>'''

    # ---------- Home 3: the boats are the first screen ----------
    op=''.join(f'<option value="{i}">{E(l).replace("Max Capacity","Maximum capacity")}</option>' for i,l in enumerate(SPEC[0][1]))
    three=lambda k: f'<div class="g3" data-3d data-scene="{k}"></div>'
    b3=f'''<section class="trio" data-scene3="quay"><div class="wrap trio-head"><h1>{H1}</h1><p>{SUB}</p></div><div class="panels"><div class="g3" data-3d></div>'''+''.join(f'<article class="boat panel" data-k="{BF[k][0]}" data-caps="{",".join(str(v) for v in s.values())}"><div class="ph flat">{im(u,"",False)}</div><div class="info"><p class="num">{s["Max Capacity"]}<small>guests</small></p><h2><a href="/fleet/{k}/">{n}</a></h2><p class="fit" hidden></p><p class="det">{cap(s)}</p></div></article>' for n,s,k,u in boats)+f'''</div><div class="deckbar"><div class="wrap"><div class="finder" hidden><div><label for="fg">How many guests?</label><input id="fg" type="range" min="10" max="620" step="10" value="120"></div><output for="fg fs">120</output><div><label for="fs">Style of event</label><select id="fs">{op}</select></div></div><a class="btn guests-go" href="/contact/">Start your enquiry</a></div></div></section>
<section class="lift3" data-scene3="decks"><div class="hold"><div class="g3" data-3d></div><div class="wrap"><div class="col"><h2>{IH}</h2><div class="prose">{IT}</div></div></div><div class="ph flat wrap">{im(DINING,"Tables laid for fine dining aboard the Elizabethan")}</div></div></section>
<section class="blue" data-scene3="plan"><div class="hold"><div class="g3" data-3d></div><div class="wrap"><div class="blue-head"><h2>{E(f["Fleet"]["text"])}</h2><p class="after">{TOUR}</p><p><a class="btn ghost" href="/fleet/">Compare the fleet</a></p></div>{compare()}</div></div></section>
<section class="prism"><div class="hold"><h2>What are you planning?</h2><ul>'''+''.join(f'<li style="--i:{i}">{im(PIC[k])}<div><h3><a href="{f[k]["href"]}">{E(k)}</a></h3><p>{E(f[k]["text"])}</p></div></li>' for i,k in enumerate(FOUR))+f'''</ul><div class="ticks" aria-hidden="true">{"<i></i>"*4}</div></div></section>
<section class="table3" data-scene3="table"><div class="wrap"><div class="col"><h2>Choose where you board</h2><p>{PIERT}</p></div></div><div class="g3" data-3d></div><div class="wrap"><ul class="chips ink">'''+''.join(f'<li><a href="/pier-information/{s}/" data-x="{at[0]}" data-y="{at[1]}">{E(l)}</a></li>' for s,l,at,*_ in PIERS)+f'''</ul></div></section>
<section class="hang"><div class="wrap"><h2>What our guests say</h2><div class="ropes">{"".join(f'<div class="sign"><i></i><i></i>{quote(q)}</div>' for q in QS)}</div></div></section>
<section class="deal"><div class="hold"><div class="wrap"><div class="band-head row"><h2>Latest news</h2>{ALLNEWS}</div>{cards(NEWS,"three")}</div></div></section>
{closing().replace('<section class="cta" id="enquire">','<section class="cta sail3" id="enquire" data-scene3="home"><div class="g3" data-3d></div>')}'''

    # ---------- Home 4: large type, white space ----------
    paras=re.findall(r'<p\b.*?</p>',IT,re.S); assert len(paras)>=3; T1=''.join(paras[:2]); T2=IT[IT.index(paras[1])+len(paras[1]):]
    MON=lambda d: d.split(' ')
    b4=f'''<section class="pop-hero" data-scene4="pop"><div class="wrap"><h1>{H1}</h1><div class="ed-sub"><p>{SUB}</p><div class="acts">{START}{WATCH("line")}</div></div></div><div class="g3" data-3d></div><div class="ph flat wrap">{im(HEAD,"The Elizabethan passing Tower Bridge",False)}</div></section>
<section class="fold"><div class="hold"><div class="wrap"><h2>What are you planning?</h2><ul>'''+''.join(f'<li><div class="face">{im(PIC[k])}<div><h3><a href="{f[k]["href"]}">{E(k)}</a></h3><p>{E(f[k]["text"])}</p></div></div></li>' for k in SIX)+f'''</ul></div></div></section>
<section class="book"><div class="hold"><div class="wrap"><div class="spread"><div class="pg l pic">{im(DINING,"Tables laid for fine dining aboard the Elizabethan")}</div><div class="turnpage"><div class="pg r front"><h2>{IH}</h2><div class="prose">{T1}</div></div><div class="pg l back"><div class="prose">{T2}</div></div></div><div class="pg r pic">{im(S("43/thames-luxury-charters-mv-edwardian-boat-upper-open-deck-tower-bridge.jpg"),"The open deck of the Edwardian at Tower Bridge")}</div></div></div></div></section>
<section class="toy" data-scene4="toy"><div class="wrap band-head row"><h2>{E(f["Fleet"]["text"])}</h2><a class="btn ghost" href="/fleet/">Compare the fleet</a></div><div class="g3" data-3d></div><div class="wrap"><ul class="toy-list">'''+''.join(f'<li><div class="ph flat">{im(u)}</div><h3><a href="/fleet/{k}/">{n}</a></h3><p>{cap(s)}</p></li>' for n,s,k,u in boats)+f'''</ul></div></section>
<section class="post4"><div class="wrap"><h2>What our guests say</h2><div class="envs">'''+''.join(f'<div class="env"><i class="flap"></i><i class="in"></i><div class="letter">{quote(q)}</div><i class="pocket"></i><i class="seal"></i></div>' for q in QS)+f'''</div></div></section>
<div class="unfold">{MAP()}</div>
<section class="tear"><div class="wrap"><div class="band-head row"><h2>Latest news</h2>{ALLNEWS}</div><ul>'''+''.join(f'<li><div class="cal"><img src="{E(n["img"])}" alt="" loading="lazy"><div class="txt"><time>{n["date"]}</time><h3><a href="{E(n["href"])}">{E(n["title"])}</a></h3></div><div class="day" aria-hidden="true"><b>{MON(n["date"])[0]}</b><span>{MON(n["date"])[1]}</span><small>{MON(n["date"])[2]}</small></div><i class="bar"></i></div></li>' for n in NEWS)+f'''</ul></div></section>
<div class="invite">{closing()}</div>'''

    # ---------- Home 5: one sentence starts the enquiry ----------
    SAY=[('Corporate event','a corporate event','Corporate Events'),('Wedding','a wedding','Weddings'),('Party or milestone','a party or milestone','Personal Events'),('Christmas party','a Christmas party',S('38/tlc-christmas-table-setting.jpg')),('Summer party','a summer party','Summer Party Venues'),("New Year's Eve","New Year's Eve",S('59/thames-luxury-charters-london-eye-fireworks-slide.jpg')),('Filming or PR','filming or PR',S('56/thames-luxury-charters-adidas-butlers-wharf-pier.jpg')),('Something else','something else',G('144/thames-luxury-charters-dixie-queen-paddle-steamer.jpg'))]
    assert [s[0] for s in SAY]==OCC
    so=''.join(f'<option value="{E(v)}" data-pic="{E(PIC.get(u,u))}"{" selected" if v=="Wedding" else ""}>{E(t)}</option>' for v,t,u in SAY)
    st=[re.search(r'<h[2-4][^>]*>(.*?)</h[2-4]>',s['html'],re.S) for s in block(BY['/your-event/booking-procedure/'],'steps')]; st=[strip(z[1]) for z in st if z]; assert len(st)==6,st
    ROOMS=['Corporate Events','Weddings','Personal Events','Summer Party Venues','Fleet','3D Tours']
    b5=f'''<section class="say-hero" data-scene5="party"><div class="wrap"><div class="say-card"><h1>{H1}</h1><p class="say-sub">{SUB}</p><form class="say" action="/contact/" method="get" aria-label="Start an enquiry"><p>We are planning <span class="slot"><label for="s-o" class="vh">Occasion</label><select id="s-o" name="occasion">{so}</select></span> for <span class="slot n"><label for="s-g" class="vh">Number of guests</label><input id="s-g" name="guests" type="number" inputmode="numeric" min="1" max="620" value="120"></span> guests on <span class="slot d"><label for="s-d" class="vh">Preferred date</label><span class="s-v" aria-hidden="true" hidden>a date to choose</span><input id="s-d" name="date" type="date"></span></p><button class="btn">Start your enquiry{ic("arrow")}</button></form></div><div class="say-pic"><div class="ph flat">{im(PIC["Weddings"],"",False)}</div><div class="g3" data-3d></div></div>
<div class="say-fit" hidden><p id="say-word" aria-live="polite"></p><ul>'''+''.join(f'<li data-cap="{s["Max Capacity"]}">{im(u,"",False)}<div><a href="/fleet/{k}/">{n}</a><span>up to {s["Max Capacity"]} guests</span></div></li>' for n,s,k,u in boats)+f'''</ul></div></div></section>
<section class="climb" data-scene5="climb"><div class="hold"><div class="g3" data-3d></div><div class="wrap"><h2>Six steps to your event</h2><ol>{"".join(f"<li>{E(z)}</li>" for z in st)}</ol><a class="btn" href="/your-event/booking-procedure/">See the booking procedure</a></div></div></section>
<section class="rooms"><div class="wrap"><h2>What are you planning?</h2><ul>'''+''.join(f'<li class="room r{i}"><div class="cube" aria-hidden="true"><b class="bk">{im(PIC[k])}</b><b class="fl1"></b><b class="cl1"></b><b class="lf1"></b><b class="rt1"></b></div><div class="tx"><h3><a href="{f[k]["href"]}">{E(k)}</a></h3><p>{E(f[k]["text"])}</p></div></li>' for i,k in enumerate(ROOMS))+f'''</ul></div></section>
<section class="crowd" data-scene5="crowd"><div class="hold"><div class="wrap band-head row"><h2>{E(f["Fleet"]["text"])}</h2><a class="btn line" href="/fleet/">Compare the fleet</a></div><div class="g3" data-3d></div><ul class="sizes">'''+''.join(f'<li data-cap="{s["Max Capacity"]}"><b class="flat">{s["Max Capacity"]}</b><h3><a href="/fleet/{k}/">{n}</a></h3><p>{cap(s)}</p></li>' for n,s,k,u in boats)+f'''</ul></div></section>
<section class="laid" data-scene5="laid"><div class="hold"><div class="g3" data-3d></div><div class="wrap"><div class="col"><h2>{IH}</h2><div class="prose">{IT}</div></div><div class="ph flat">{im(DINING,"Tables laid for fine dining aboard the Elizabethan")}</div></div></div></section>
<section class="talk" data-scene5="talk"><div class="wrap"><h2>What our guests say</h2><div class="bubbles">{"".join(f'<div class="bubble">{quote(q)}</div>' for q in QS)}</div></div><div class="g3" data-3d></div></section>
<section class="flaps"><div class="wrap"><div class="flap-head"><h2>Choose where you board</h2><p>{PIERT}</p></div><ul>'''+''.join(f'<li><a href="/pier-information/{s}/">{E(l)}</a></li>' for s,l,*_ in PIERS)+f'''</ul></div></section>
<section class="toss"><div class="wrap"><div class="band-head row"><h2>Latest news</h2>{ALLNEWS}</div><ul>'''+''.join(f'<li><img src="{E(n["img"])}" alt="" loading="lazy"><time>{n["date"]}</time><h3><a href="{E(n["href"])}">{E(n["title"])}</a></h3></li>' for n in NEWS)+f'''</ul></div></section>
{closing(False).replace('<section class="cta" id="enquire">','<section class="cta aboard5" id="enquire" data-scene5="aboard"><div class="g3" data-3d></div>')}'''

    # ---------- Home 6: through the porthole ----------
    bolts=''.join(f'<i style="--a:{i*30}deg"></i>' for i in range(12))
    b6=f'''<section class="port clip"><div class="stick"><div class="scene">{im(HEAD,"",False)}{vid("fleet",0)}</div><div class="ring" aria-hidden="true">{bolts}</div><div class="wrap say1"><h1>{H1}</h1><p>{SUB}</p><div class="acts">{START}{WATCH()}</div></div><div class="wrap say2"><h2>{IH}</h2></div>{PAUSE}</div></section>
<section class="aboard"><div class="wrap"><div class="prose">{IT}</div></div></section>
<section class="turner"><div class="wrap band-head row"><h2>What are you planning?</h2><div class="spin" hidden><button type="button" data-d="-1" aria-label="Previous occasion">{ic("arrow")}</button><button type="button" data-d="1" aria-label="Next occasion">{ic("arrow")}</button></div></div><div class="stage"><ul class="wheel">'''+''.join(f'<li style="--i:{i}">{im(PIC[k])}<div><h3><a href="{f[k]["href"]}">{E(k)}</a></h3><p>{E(f[k]["text"])}</p></div></li>' for i,k in enumerate(SIX))+f'''</ul></div></section>
<section class="stack"><h2 class="vh">{E(f["Fleet"]["text"])}</h2>'''+''.join(f'<article>{im(u)}<div class="wrap"><h3><a href="/fleet/{k}/">{n}</a></h3><dl>'+''.join(f'<div><dt>{E(l).replace("Max Capacity","Maximum guests")}</dt><dd>{v}</dd></div>' for l,v in s.items())+'</dl></div></article>' for n,s,k,u in boats)+f'''</section><p class="wrap after">{TOUR} <a href="/fleet/">Compare the fleet</a></p>
{MAP()}<section class="band"><div class="wrap"><div class="band-head"><h2>What our guests say</h2></div><div class="voices n3">{quote(QS[0],"big")}{quote(QS[1])}{quote(QS[2])}</div></div></section>
<section class="band tight"><div class="wrap"><div class="band-head row"><h2>Latest news</h2>{ALLNEWS}</div>{cards(NEWS,"three")}</div></section>{closing()}'''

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
{tiles("tide")}{fl("","blocks")}{CHART}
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
<section class="say8"><div class="wrap"><div class="band-head"><h2>What our guests say</h2></div>{voices}</div></section>
<section class="news8"><div class="wrap"><div class="band-head row"><h2>Latest news</h2>{ALLNEWS}</div>{cards(NEWS,"three")}</div></section>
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
    page('/homes/','Eight home page designs | Thames Luxury Charters','Eight home page designs to compare.',f'<section class="post-head"><div class="wrap"><h1>Eight home page designs</h1><p class="intro">Each one holds the same text, photos, links and enquiry fields, so you can judge the layout alone. Colours and type are the current placeholders and will follow the approved brand. Parts can be combined.</p></div></section><section class="picker"><div class="wrap"><ul>{li}</ul></div></section>',cls='hd homes'); finish('/homes/',0)
    print('home designs: 7 pages and the overview')
