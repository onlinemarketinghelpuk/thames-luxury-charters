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
    # the panorama: nine views, the middle one straight ahead. Two are films
    VIEWS=[(G('88/dixie-queen-flower-wall-entrance.jpg'),),(G('142/thames-luxury-charters-foodbydish-canapes.jpg'),),('film','wed',1.7,G('88/thames-luxury-charters-wedding-reception-boats-couple-kiss.jpg')),(S('43/thames-luxury-charters-mv-edwardian-boat-upper-open-deck-tower-bridge.jpg'),),(HEAD,),(S('43/thames-luxury-charters-champagne.jpg'),),('film','dq',10.95,G('144/thames-luxury-charters-dixie-queen-paddle-steamer.jpg')),(G('88/dixie-queen-live-band-dance-floor.jpg'),),(G('88/thames-luxury-charters-wedding-reception-boats-band.jpg'),)]
    view=lambda i,c: f'<div class="ph{" clip" if c[0]=="film" else ""}" style="--i:{i-4}">{im(c[-1],"",False)}{vid(c[1],c[2]) if c[0]=="film" else ""}</div>'
    # the river from TLC's own banner, with ten landmarks at even steps along it
    PT=[(-120,232),(-20,226),(110,214),(230,226),(330,190),(400,122),(500,92),(610,116),(705,160),(800,132),(872,92),(940,120),(952,196),(1016,240),(1086,196),(1098,122),(1180,76),(1300,72),(1390,112),(1470,150),(1580,150)]
    RD=f'M{PT[1][0]} {PT[1][1]}'+''.join('C'+' '.join(f'{v:.0f}' for v in (b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6,c[0]-(d[0]-b[0])/6,c[1]-(d[1]-b[1])/6,*c)) for a,b,c,d in zip(PT,PT[1:],PT[2:],PT[3:]))
    LMK=[(110,214),(290,209),(400,122),(500,92),(655,139),(800,132),(945,155),(1048,226),(1180,76),(1340,86)]; 
    marks=''.join(f'<li style="--x:{x/14.4:.2f}%;--y:{y/3:.2f}%"><a href="#see-{i+1}">{TL["icon"](i)}<span>{E(TL["name"](l))}</span></a></li>' for i,((x,y),l) in enumerate(zip(LMK,TL['LAND'])))
    arrows=lambda a,b: f'<div class="spin" hidden><button type="button" data-d="-1" aria-label="{a}">{ic("arrow")}</button><button type="button" data-d="1" aria-label="{b}">{ic("arrow")}</button></div>'
    TONE={'Corporate Events':'indigo','Weddings':'rose','Personal Events':'bronze','Fleet':'claret','3D Tours':'night','Summer Party Venues':'tide'}; assert set(TONE)==set(SIX)
    ALB={'Corporate Events':G('223/thames-luxury-charters-erasmus-tower-bridge-staff-party.jpg'),'3D Tours':S('10/elizabethan-upper-deck-2020-01.jpg'),'Fleet':G('142/elizabethan-new-upper-deck.jpg')}
    IH4=IH.replace('enquiry','<em>enquiry</em>').replace('event','<em>event</em>'); assert IH4.count('<em>')==2
    paper=lambda n: f'<li><div class="ph"><img src="{E(n["img"])}" alt="" loading="lazy"></div><time>{n["date"]}</time><h3><a href="{E(n["href"])}">{E(n["title"])}</a></h3></li>'
    end4=last(DUSK:='../img/photo/thames-dusk-1600.webp',"end4").replace(f'<img src="{DUSK}"',f'<img src="{DUSK}" srcset="../img/photo/thames-dusk-640.webp 640w,{DUSK} 1600w" sizes="100vw"'); assert 'srcset="../img/photo/thames-dusk' in end4
    end4=end4.replace('<div class="wrap"><h2>',f'<div class="wrap">{TL["compass"]()}<h2>',1)
    b4=f"""<section class="hero4"><div class="wrap say4"><h1><span>{H1}</span><svg viewBox="0 0 1200 196" aria-hidden="true"><path id="arch" d="M20 190A2300 2300 0 0 1 1180 190"/><text><textPath href="#arch" startOffset="50%" text-anchor="middle">{H1}</textPath></text></svg></h1><p>{SUB}</p>{START}</div>
<div class="pano4"><div class="lens4" aria-hidden="true">{"".join(view(i,c) for i,c in enumerate(VIEWS))}</div><a class="film4" href="https://www.youtube.com/watch?v=yeXNCdnaxhA">{TL["compass"]()}<span>{ic("play")}Watch the film</span></a></div></section>
<section class="river4"><div class="flow4"><div class="run4"><svg viewBox="0 0 1440 300" preserveAspectRatio="none" aria-hidden="true"><path class="bank" d="{RD}V310H-20Z"/><path class="water" d="{RD}"/><path class="deep" d="{RD}"/><path class="shine" d="{RD}" transform="translate(0 -7)"/><path class="shine" d="{RD}" transform="translate(0 8)"/></svg><ul>{marks}</ul></div></div><div class="wrap"><div class="top4"><h2>{TL["SEEH"]}</h2>{arrows("Upstream","Downstream")}</div><ul class="see4">{TL["SEE"]}</ul><div class="piers4"><h3>Choose where you board</h3><p>{PIERT}</p>{chips}</div></div></section>
<section class="page4"><div class="wrap">{clip(DINING,"el",6.1)}<div class="mid4"><h2>{IH4}</h2><svg class="bend4" viewBox="0 40 1440 220" aria-hidden="true"><path d="{RD}"/></svg><div class="prose">{IT}</div></div><div class="ph">{im(S("43/thames-luxury-charters-mv-edwardian-boat-upper-open-deck-tower-bridge.jpg"))}</div></div></section>
<section class="six4"><div class="wrap"><h2>What are you planning?</h2><ul>{"".join(occ(k,f" class={TONE[k]}",ALB.get(k)) for k in SIX)}</ul></div></section>
<section class="stage4"><div class="wrap"><h2>{FL}</h2><ul>{"".join(f'<li>{sail(u,k)}<div class="cap4"><h3><a href="/fleet/{k}/">{n}</a></h3><p>{cap(s)}</p></div></li>' for n,s,k,u in boats)}</ul><p class="after">{TOUR} <a href="/fleet/">Compare the fleet</a></p></div></section>
{TL["plan"]("help4")}
<section class="words4"><div class="wrap"><div class="ph">{im(G("88/thames-luxury-charters-wedding-reception-boats-band.jpg"))}</div><div><h2>What our guests say</h2>{quote(QS[0],"big")}<div class="two4">{quote(QS[1])}{quote(QS[2])}</div></div></div></section>
<section class="post4"><div class="wrap"><div class="band-head row"><h2>Latest news</h2>{ALLNEWS}</div><ul>{"".join(map(paper,NEWS))}</ul></div></section>
{end4}"""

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
    WIDE={'air2':'178vh','route2':'23rem','tale2':'(min-width:62rem) 50vw,95vw','fleet2':'(min-width:62rem) 60vw,95vw','tri3':'(min-width:62rem) 60vw,95vw','aboard3':'(min-width:62rem) 45vw,95vw','quay3':'(min-width:62rem) 50vw,95vw','lanes3':'(min-width:48rem) 48vw,95vw','hero4':'(min-width:62rem) 30vw,60vw','page4':'(min-width:62rem) 26vw,95vw','six4':'(min-width:62rem) 30vw,48vw','stage4':'(min-width:62rem) 50vw,95vw','words4':'(min-width:62rem) 36vw,95vw','post4':'(min-width:62rem) 31vw,95vw','board5':'7rem','fits5':'6rem','ask5':'178vh','film5':'100vw','bento5':'(min-width:62rem) 48vw,95vw','scale5':'(min-width:62rem) 45vw,95vw','cta':'100vw'}
    def light(b):
        out=[]
        for part in re.split(r'(?=<section )',b):
            c=re.match(r'<section class="(\w+)',part); out.append(photos.tag(part).replace('@SIZES@',WIDE.get(c and c[1],'(min-width:62rem) 32vw,95vw')))
        b=''.join(out); return re.sub(r'data-pic="(https://www\.thamesluxurycharters[^"]+)"',lambda m:(photos.fetch([m[1]]),f'data-pic="../img/photo/{photos.name(m[1])}-1600.webp"')[1],b)
    return tuple(map(light,(b2,b3,b4,b5)))
