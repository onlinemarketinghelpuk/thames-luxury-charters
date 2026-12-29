"""Home page designs 2 to 5: four layouts made only from TLC's own films, photographs and words. No 3D models.
Home 2 also shows the real Thames, drawn from OpenStreetMap by build/map/. Styles: css/homes.css. Behaviour: js/homes.js."""
import json,os,re,photos
HERE=os.path.dirname(os.path.abspath(__file__))
# where each pier stands on the map picture (pixels of 2 metres), from OpenStreetMap
AT={'putney-pier':(571,2740),'imperial-wharf-marina':(1770,2499),'chelsea-harbour-pier':(1809,2360),'cadogan-pier':(2270,1864),'battersea-power-station-pier':(2988,1822),'millbank-pier':(3707,1382),'westminster-pier':(3767,812),'london-eye-waterloo-pier':(3873,739),'embankment-pier':(3839,512),'festival-pier':(3966,536),'crown-pier':(4232,321),'blackfriars-pier':(4545,324),'bankside-pier':(4689,437),'tower-pier':(5285,512),'butlers-wharf-pier':(5483,694),'canary-wharf-pier':(7051,619),'greenwich-pier':(7717,1805),'north-greenwich-pier':(8342,797)}
NORTH=1001   # the map picture starts this much further north than the numbers above
def build(z):
    E,im,vid,ic,quote,cap,f,boats,PIC,FOUR,SIX,S,G,UP,HEAD,DINING,SUNSET,BRIDGE,PAUSE,WATCH,START,H1,SUB,IH,IT,QS,NEWS,ALLNEWS,PIERS,PIERT,TOUR,BF,BY,cards,closing,compare,chips,op,OCC,strip,block=(z[k] for k in 'E im vid ic quote cap f boats PIC FOUR SIX S G UP HEAD DINING SUNSET BRIDGE PAUSE WATCH START H1 SUB IH IT QS NEWS ALLNEWS PIERS PIERT TOUR BF BY cards closing compare chips op OCC strip block'.split())
    FL=E(f['Fleet']['text']); FILM=dict(z['BF']); R='_resampled/ScaleWidthWyIxOTIwIl0/'
    pier=lambda s: BY[f'/pier-information/{s}/']['hero'][0]
    # the seconds of each boat's film in which the boat itself is on the river: only this part plays, a little slowed
    SAIL={'dq':(10.95,13.6),'el':(14.35,16.3),'ed':(7.9,11.2)}
    sail=lambda u,k,lazy=True: clip(u,BF[k][0],SAIL[BF[k][0]][0],lazy=lazy).replace('data-start=',f'data-end="{SAIL[BF[k][0]][1]}" data-start=').replace('class="ph clip"',f'class="ph clip {BF[k][0]}"')
    clip=lambda u,k,t,alt='',lazy=True: f'<div class="ph clip">{im(u,alt,lazy)}{vid(k,t)}</div>'
    occ=lambda k,c='',pic=None: f'<li{c}><div class="ph">{im(pic or PIC[k])}</div><div class="t"><h3><a href="{f[k]["href"]}">{E(k)}</a></h3><p>{E(f[k]["text"])}</p></div></li>'
    def last(img,cls,bar=True):   # the closing words of every page, over a photograph that belongs to this design
        h=closing(bar); h,n=re.subn(r'<img src="[^"]*"',f'<img src="{E(img)}"',h,count=1); assert n==1
        return h.replace('<section class="cta"',f'<section class="cta {cls}"')
    news=lambda c='': f'<section class="band {c}"><div class="wrap"><div class="band-head row"><h2>Latest news</h2>{ALLNEWS}</div>{cards(NEWS,"three")}</div></section>'

    TL=z['TL']   # TLC's compass, landmarks and planning links (build/tlc.py)
    # ---------- Home 2: the real river. An aerial photograph, then the real map of London in 3D, flown from pier to pier ----------
    m=json.load(open(f'{HERE}/map/tiles.json')); way=json.load(open(f'{HERE}/map/route.json')); assert {s for s,*_ in PIERS}==set(AT)
    tiles=''.join(f'<i data-t="{t}" style="left:calc({int(t.split("-")[0])*1024}*var(--u));top:calc({int(t.split("-")[1])*1024}*var(--u))"></i>' for t in m['tiles'])
    pins=''.join(f'<li data-x="{AT[s][0]}" data-y="{AT[s][1]+NORTH}" style="--x:{AT[s][0]};--y:{AT[s][1]+NORTH}"><a href="/pier-information/{s}/"><span class="shot">{im(pier(s))}</span><b>{E(l)}</b></a></li>' for s,l,*_ in PIERS)
    # the hero film: only the shots on the river, from afternoon to night. Start, end, side to keep in view on narrow screens
    RIVER=[(2.05,3.55,86),(5.25,6.8,50),(8.8,9.95,52),(14.3,16.2,55),(16.6,18.5,14)]
    river2=f'<video muted playsinline preload="none" tabindex="-1" aria-hidden="true" data-src="{z["VID"]+z["_F"]["fleet"]}"></video><canvas aria-hidden="true"></canvas>'
    row=lambda i,b: (lambda n,s,k,u: f'<li>{sail(u,k)}<div class="t"><h3><a href="/fleet/{k}/">{n}</a></h3><p class="n2"><b>{s["Max Capacity"]}</b> guests</p><p>{cap(s)}</p><a class="btn line" href="/fleet/{k}/">See the {n}</a></div></li>')(*b)
    b2=f'''<section class="air2"><div class="view2" data-shots="{json.dumps(RIVER,separators=(",",":"))}"><div class="cover2">{im(UP+"bannerimages/thames-luxury-charters-tower-bridge-london.jpg","Tower Bridge and the Thames from the air, looking east to Canary Wharf",False)}</div>{river2}</div><div class="wrap"><h1>{H1}</h1><div class="under2"><p>{SUB}</p><div class="acts">{START}{WATCH()}</div></div></div></section>
<section class="route2" style="--w:{m["w"]};--hh:{m["h"]}" data-way="{json.dumps(way,separators=(",",":"))}"><div class="hold2"><div class="lens2"><div class="land2"><img class="base2" src="../img/thames/base.webp" alt="Map of the real Thames from Putney to the Thames Barrier, with London&#x27;s streets and buildings" loading="lazy" width="2400" height="{round(2400*m["h"]/m["w"])}">{tiles}<b class="edge"></b><b class="edge"></b><ul class="pins2">{pins}</ul></div></div><div class="haze2" aria-hidden="true"></div><div class="wrap head2"><h2>Choose where you board</h2><p>{PIERT}</p></div>{chips.replace('class="chips"','class="chips chips2 wrap"')}<p class="credit2">Map data © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a></p></div></section>
{TL["sights"]("sights2")}
<section class="tale2"><div class="wrap"><div class="ph">{im(HEAD,"The Elizabethan passing Tower Bridge")}</div><div><h2>{IH}</h2><div class="prose">{IT}</div></div></div></section>
<section class="fleet2"><div class="wrap"><div class="band-head row"><h2>{FL}</h2><a class="btn line" href="/fleet/">Compare the fleet</a></div><ul>{"".join(row(i,b) for i,b in enumerate(boats))}</ul><p class="after">{TOUR}</p></div></section>
<section class="bank2"><svg class="bend2" viewBox="-10 10 1230 425" preserveAspectRatio="none" aria-hidden="true"><path d="{z["RP"]}"/></svg><div class="wrap"><h2>What are you planning?</h2><ul>{"".join(occ(k) for k in FOUR)}</ul></div></section>
<section class="band say2b"><div class="wrap"><div class="band-head"><h2>What our guests say</h2></div><div class="voices n3">{quote(QS[0],"big")}{quote(QS[1])}{quote(QS[2])}</div></div></section>
{TL["plan"]("help2")}{news("pale")}{last(S("52/thames-luxury-charters-ps-elizabethan-paddle-steamer-london-westminster-houses-parliament.jpg"),"end2")}'''

    # ---------- Home 3: three boats, three films ----------
    INSIDE={'dixie-queen':[(S('8/thames-luxury-charters-dixie-queen-paddle-steamer-lower-deck2.jpg'),'The Dixie Queen’s lower deck laid for guests'),(G('88/dixie-queen-live-band-dance-floor.jpg'),'A live band on the Dixie Queen’s dance floor'),(G('88/dixie-queen-formal-dining-layout.jpg'),'Round tables set for dinner on the Dixie Queen'),(G('88/dixie-queen-flower-wall-entrance.jpg'),'Flowers around the Dixie Queen’s staircase')],
     'elizabethan':[(S('10/elizabethan-upper-deck-2020-03.jpg'),'The Elizabethan’s upper deck lounge'),(DINING,'Tables laid for fine dining aboard the Elizabethan'),(G('142/elizabethan-new-upper-deck.jpg'),'The Elizabethan under way'),(S('38/thames-luxury-charters-elizabethan-christmas-bar.jpg'),'The Elizabethan’s bar dressed for Christmas')],
     'edwardian':[(S(f'11/{R}Edwardian-Top-Deck-2-BBQ.jpg'),'The Edwardian’s top deck beside Tower Bridge'),(S(f'11/{R}0U3A3317.jpg'),'The Edwardian’s saloon set for dinner'),(S(f'11/{R}0U3A3546.jpg'),'The bar on the Edwardian'),(S(f'11/{R}Edwardian-1.jpg'),'The Edwardian passing the Houses of Parliament')]}
    panel=lambda n,s,k,u: f'<article class="boat panel3" data-caps="{",".join(str(v) for v in s.values())}">{sail(u,k,lazy=False)}<div class="info"><p class="num">{s["Max Capacity"]}<small>guests</small></p><h2><a href="/fleet/{k}/">{n}</a></h2><p class="fit" hidden></p><p class="det">{cap(s)}</p></div></article>'
    deck=lambda n,s,k,u: f'<article class="deck3"><div class="tag3"><h3>{n}</h3><p>{cap(s)}</p><a class="btn line" href="/fleet/{k}/">See the {n}</a></div><div class="pics3">'+''.join(f'<div class="ph">{im(a,b)}</div>' for a,b in INSIDE[k])+'</div></article>'
    b3=f'''<section class="tri3"><div class="wrap head3"><h1>{H1}</h1><p>{SUB}</p></div><div class="panels3">{"".join(panel(*b) for b in boats)}</div><div class="deckbar"><div class="wrap"><div class="finder" hidden><div><label for="fg">How many guests?</label><input id="fg" type="range" min="10" max="620" step="10" value="120"></div><output for="fg fs">120</output><div><label for="fs">Style of event</label><select id="fs">{op}</select></div></div><a class="btn guests-go" href="/contact/">Start your enquiry</a></div></div></section>
<section class="hello3"><div class="wrap"><h2>{IH}</h2><div class="prose">{IT}</div></div></section>
<section class="aboard3"><div class="wrap"><h2>{FL}</h2>{"".join(deck(*b) for b in boats)}</div></section>
<section class="facts3"><div class="wrap"><div><h2>Compare the fleet</h2><p class="after">{TOUR}</p></div>{compare()}</div></section>
<section class="lanes3"><div class="wrap"><h2>What are you planning?</h2><ul>{"".join(occ(k) for k in FOUR)}</ul></div></section>
<section class="quay3"><div class="wrap"><div><h2>Choose where you board</h2><p>{PIERT}</p><ul>{"".join(f'<li data-pic="{E(pier(s))}"><a href="/pier-information/{s}/">{E(l)}</a></li>' for s,l,*_ in PIERS)}</ul></div><div class="ph show3">{im(pier("butlers-wharf-pier"))}</div></div></section>
{TL["sights"]("sights3")}{TL["plan"]("help3")}
<section class="band say3b"><div class="wrap"><h2>What our guests say</h2><div class="cols3">{"".join(quote(q) for q in QS)}</div></div></section>
{news()}{last(S("33/thames-luxury-charters-dixie-queen-tower-bridge-night.jpg"),"end3")}'''

    # ---------- Home 4: the photo album ----------
    # the hero: photo, place on the screen (-1 to 1), distance, width on the screen (vw), shape. Real positions follow from the perspective of 1000px
    SPACE=[(HEAD,-.72,-.50,500,21,'3/2'),(S('43/thames-luxury-charters-champagne.jpg'),.76,-.56,700,15,'1'),(S('43/thames-luxury-charters-mv-edwardian-boat-upper-open-deck-tower-bridge.jpg'),.76,.50,350,20,'4/3'),(G('142/thames-luxury-charters-foodbydish-canapes.jpg'),-.68,.62,800,15,'4/3'),
      (G('88/dixie-queen-live-band-dance-floor.jpg'),-.14,-.80,1300,12,'3/2'),(G('88/dixie-queen-flower-wall-entrance.jpg'),.22,.84,1100,10,'4/5'),(G('144/thames-luxury-charters-dixie-queen-paddle-steamer.jpg'),.36,-.82,1700,10,'3/2'),(DINING,-1.0,.06,1500,10,'4/5'),
      (G('88/thames-luxury-charters-wedding-reception-boats-band.jpg'),1.0,-.02,1900,9,'1'),(G('223/thames-luxury-charters-erasmus-tower-bridge-staff-party.jpg'),-.40,-.70,2300,8,'3/2'),(G('142/thames-luxury-charters-cocktail.jpg'),-.24,.80,2500,6,'4/5'),(G('141/summer-bbq-river-thames-luxury-charters-01.jpg'),.52,.74,2800,7,'3/2')]
    # deeper in: these come out of the light once the headline has gone, and pass on both sides. Place is where they pass
    DEEP=[(S('58/thames-luxury-charters-group-drink-cheers.jpg'),-.62,-.34,1350,30,'3/2'),(S('52/thames-luxury-charters-ps-elizabethan-paddle-steamer-london-westminster-houses-parliament.jpg'),.66,.30,1600,32,'3/2'),(G('216/thames-luxury-charters-wine-dinner.jpg'),-.50,.58,1850,24,'4/3'),(S('10/elizabethan-upper-deck-2020-01.jpg'),.52,-.56,2100,28,'3/2'),
      (S('37/thames-luxury-charters-mv-edwardian-boat-sailing-london.jpg'),-.74,.12,2400,30,'3/2'),(G('142/thames-luxury-charters-barman-cocktail.jpg'),.78,.02,2650,26,'4/3'),(G('88/thames-luxury-charters-wedding-reception-boats-table-setting.jpg'),-.40,-.66,2900,22,'4/3'),(S('33/thames-luxury-charters-dixie-queen-tower-bridge-night.jpg'),.46,.66,3150,26,'3/2')]
    def pass4(i,u,x,y,d,w,ar): return f'<div class="fl4 in4" data-z="{-d}" style="--x:{x};--y:{y};--z:{-d}px;--w:{w};--ar:{ar};--t:{6+i*7%5}s"><div class="ph">{im(u)}</div></div>'
    def float4(i,u,x,y,d,w,ar):
        k=1+d/1000; return f'<div class="fl4{" far4" if abs(y)<.3 else ""}" data-z="{-d}" style="--x:{x*k:.3f};--y:{y*k:.3f};--z:{-d}px;--w:{w*k:.1f};--ar:{ar};--t:{6+i*7%5}s"><div class="ph">{im(u,"",False)}</div></div>'
    ALB={'Corporate Events':G('223/thames-luxury-charters-erasmus-tower-bridge-staff-party.jpg'),'3D Tours':S('10/elizabethan-upper-deck-2020-01.jpg'),'Fleet':G('142/elizabethan-new-upper-deck.jpg')}
    paper=lambda n: f'<li><div class="ph"><img src="{E(n["img"])}" alt="" loading="lazy"></div><time>{n["date"]}</time><h3><a href="{E(n["href"])}">{E(n["title"])}</a></h3></li>'
    b4=f"""<section class="fly4"><div class="pin4"><div class="deep4" aria-hidden="true">{"".join(float4(i,*x) for i,x in enumerate(SPACE))}{"".join(pass4(i,*x) for i,x in enumerate(DEEP))}<div class="arrive4 ph clip">{im(G("88/thames-luxury-charters-wedding-reception-boats-couple-kiss.jpg"),"",False)}{vid("wed",1.7)}</div></div><div class="mid4 wrap"><h1>{H1}</h1><p>{SUB}</p><div class="acts">{START}{WATCH("line")}</div></div><div class="over4"><div class="wrap"><h2>{IH}</h2></div></div></div></section>
<section class="lead4"><div class="wrap prose">{IT}</div></section>
<section class="pile4"><div class="wrap"><h2>What are you planning?</h2><ul>{"".join(occ(k,f' style="--n:{i}"',ALB.get(k)) for i,k in enumerate(SIX))}</ul></div></section>
<section class="dock4"><div class="wrap"><h2>{FL}</h2><div class="pair4"><div class="reel4">{"".join(sail(u,k) for n,s,k,u in boats)}</div><ul>{"".join(f'<li><h3>{n}</h3><p>{cap(s)}</p><a class="btn line" href="/fleet/{k}/">See the {n}</a></li>' for n,s,k,u in boats)}</ul></div><p class="after">{TOUR} <a href="/fleet/">Compare the fleet</a></p></div></section>
<section class="fan4"><div class="wrap"><h2>{TL["SEEH"]}</h2><ul class="tales">{TL["SEE"]}</ul><div class="quay4"><div><h3>Choose where you board</h3><p>{PIERT}</p></div>{chips}</div></div></section>
{TL["plan"]("kit4")}
<section class="talk4"><div class="wrap"><h2>What our guests say</h2><div class="set4">{quote(QS[0],"big")}{quote(QS[1])}{quote(QS[2])}</div></div></section>
<section class="post4"><div class="wrap"><div class="band-head row"><h2>Latest news</h2>{ALLNEWS}</div><ul>{"".join(map(paper,NEWS))}</ul></div></section>
{last(BRIDGE,"end4")}"""

    # ---------- Home 5: one sentence starts the enquiry, and the film behind it follows the occasion ----------
    SAY=[('Corporate event','a corporate event',PIC['Corporate Events'],'dq',2.6),('Wedding','a wedding',G('88/wedding-cake-champagne.jpg'),'wed',9.2),('Party or milestone','a party or milestone',G('88/dixie-queen-live-band-dance-floor.jpg'),'fleet',10.4),('Christmas party','a Christmas party',S(f'42/{R}TLC-NYE-25-5-of-573.jpg'),'',0),('Summer party','a summer party',PIC['Summer Party Venues'],'ed',0),("New Year's Eve","New Year's Eve",S('59/thames-luxury-charters-london-eye-fireworks-slide.jpg'),'',0),('Filming or PR','filming or PR',S('40/thames-luxury-charters-river-thames-filming-camera-crew.jpg'),'',0),('Something else','something else',HEAD,'fleet',14.2)]
    assert [s[0] for s in SAY]==OCC
    so=''.join(f'<option value="{E(v)}" data-pic="{E(u)}" data-film="{z["VID"]+z["_F"][k] if k else ""}" data-at="{at}"{" selected" if v=="Wedding" else ""}>{E(t)}</option>' for v,t,u,k,at in SAY)
    st=[re.search(r'<h[2-4][^>]*>(.*?)</h[2-4]>',s['html'],re.S) for s in block(BY['/your-event/booking-procedure/'],'steps')]; st=[strip(x[1]) for x in st if x]; assert len(st)==6,st
    SHOTS=[S('19/thames-luxury-charters-booking-procedure-tower-bridge.jpg'),S('37/thames-luxury-charters-meeting-venue-erasmus-tower-bridge.jpg'),S('8/thames-luxury-charters-dixie-queen-paddle-steamer-lower-deck2.jpg'),G('142/thames-luxury-charters-foodbydish-canapes.jpg'),G('88/thames-luxury-charters-wedding-reception-boats-table-setting.jpg'),S('58/thames-luxury-charters-group-drink-cheers.jpg')]
    b5=f'''<section class="ask5"><div class="back5">{im(SAY[1][2],"",False)}<video muted loop playsinline preload="none" tabindex="-1" aria-hidden="true"></video></div><div class="wrap"><h1>{H1}</h1><p class="sub5">{SUB}</p><form class="say" action="/contact/" method="get" aria-label="Start an enquiry"><p>We are planning <span class="slot"><label for="s-o" class="vh">Occasion</label><select id="s-o" name="occasion">{so}</select></span> for <span class="slot n"><label for="s-g" class="vh">Number of guests</label><input id="s-g" name="guests" type="number" inputmode="numeric" min="1" max="620" value="120"></span> guests on <span class="slot d"><label for="s-d" class="vh">Preferred date</label><span class="s-v" aria-hidden="true" hidden>a date to choose</span><input id="s-d" name="date" type="date"></span></p><button class="btn">Start your enquiry{ic("arrow")}</button></form></div></section>
<section class="fits5"><div class="wrap say-fit" hidden><p id="say-word" aria-live="polite"></p><ul>{"".join(f'<li data-cap="{s["Max Capacity"]}">{im(u,"",False)}<div><a href="/fleet/{k}/">{n}</a><span>up to {s["Max Capacity"]} guests</span></div></li>' for n,s,k,u in boats)}</ul></div></section>
<section class="steps5"><div class="wrap"><div class="band-head row"><h2>Six steps to your event</h2><a class="btn line" href="/your-event/booking-procedure/">See the booking procedure</a></div><ol>{"".join(f'<li><div class="ph">{im(p)}</div><p>{E(x)}</p></li>' for x,p in zip(st,SHOTS))}</ol></div></section>
<section class="bento5"><div class="wrap"><h2>What are you planning?</h2><ul>{"".join(occ(k,f' class="b{i}"') for i,k in enumerate(["Weddings","Corporate Events","Personal Events","Summer Party Venues","Fleet","3D Tours"]))}</ul></div></section>
<section class="scale5"><div class="wrap"><div class="band-head row"><h2>{FL}</h2><a class="btn line" href="/fleet/">Compare the fleet</a></div><ul>{"".join(f'<li style="--n:{s["Max Capacity"]**.5:.2f}">{sail(u,k)}<b>{s["Max Capacity"]}</b><h3><a href="/fleet/{k}/">{n}</a></h3><p>{cap(s)}</p></li>' for n,s,k,u in boats)}</ul></div></section>
<section class="film5 clip">{im(G("142/thames-luxury-charters-barman-cocktail.jpg"))}{vid("dq",2.6)}<div class="wrap"><div class="sheet5"><h2>{IH}</h2><div class="prose">{IT}</div></div></div></section>
<section class="band say5b"><div class="wrap"><h2>What our guests say</h2>{"".join(quote(q,"big" if i==0 else "") for i,q in enumerate(QS))}</div></section>
<section class="board5"><div class="wrap"><div class="flap-head"><h2>Choose where you board</h2><p>{PIERT}</p></div><ul>{"".join(f'<li><a href="/pier-information/{s}/"><span class="ph">{im(pier(s))}</span>{E(l)}</a></li>' for s,l,*_ in PIERS)}</ul></div></section>
{TL["sights"]("sights5")}{TL["plan"]("help5")}{news()}{last(S(f"42/{R}TLC-NYE-25-511-of-574.jpg"),"end5",False)}'''
    # how wide each section shows its photographs, so that phones and small tiles take the small copy
    WIDE={'air2':'178vh','route2':'23rem','tale2':'(min-width:62rem) 50vw,95vw','fleet2':'(min-width:62rem) 60vw,95vw','tri3':'(min-width:62rem) 60vw,95vw','aboard3':'(min-width:62rem) 45vw,95vw','quay3':'(min-width:62rem) 50vw,95vw','lanes3':'(min-width:48rem) 48vw,95vw','fly4':'(min-width:62rem) 32vw,60vw','pile4':'(min-width:62rem) 52vw,95vw','dock4':'(min-width:62rem) 54vw,95vw','post4':'(min-width:62rem) 45vw,95vw','board5':'7rem','fits5':'6rem','ask5':'178vh','film5':'100vw','bento5':'(min-width:62rem) 48vw,95vw','scale5':'(min-width:62rem) 45vw,95vw','cta':'100vw'}
    def light(b):
        out=[]
        for part in re.split(r'(?=<section )',b):
            c=re.match(r'<section class="(\w+)',part); out.append(photos.tag(part).replace('@SIZES@',WIDE.get(c and c[1],'(min-width:62rem) 32vw,95vw')))
        b=''.join(out); return re.sub(r'data-pic="(https://www\.thamesluxurycharters[^"]+)"',lambda m:(photos.fetch([m[1]]),f'data-pic="../img/photo/{photos.name(m[1])}-1600.webp"')[1],b)
    return tuple(map(light,(b2,b3,b4,b5)))
