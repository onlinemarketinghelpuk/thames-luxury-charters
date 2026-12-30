"""What makes TLC's own home page theirs: the compass, the river with ten landmarks and their stories, and the links that help plan an event.
Homes 2 to 8 all carry these. Texts come from landmarks.json and content.json. Styles: css/homes.css."""
import math,photos
# one small line drawing for each landmark, in the order of landmarks.json (Putney to the Thames Barrier)
ICONS=['<circle cx="11.6" cy="6.6" r="1.7"/><path d="M3 16h18l-2.200 3H5.200zM9 16l2-6 4 3M2 10.500l20 3.500"/>',
 '<path d="M4 21V10h16v11M6 10V3h2v7M16 10V3h2v7M9.500 21v-6h5v6M2 21h20"/>',
 '<path d="M9 21V9.500h6V21M8 9.500v-5h8v5zM9.200 4.500 12 1.500l2.800 3M7 21h10M12 13v5"/><circle cx="12" cy="7" r="1.200"/>',
 '<circle cx="12" cy="10" r="7.500"/><path d="M12 2.500v15M4.500 10h15M6.700 4.700l10.600 10.600M17.300 4.700 6.700 15.300M12 10 8 21.500M12 10l4 11.500M6 21.500h12"/>',
 '<path d="M8.200 21.500C5.500 14 7 5.500 12 2c5 3.500 6.500 12 3.800 19.500zM6.800 13l8.500 8M7.600 7.500l9.200 8.500M17.200 13l-8.500 8M16.400 7.500 7.200 16"/>',
 '<path d="M5 21V6l2-3 2 3v15M15 21V6l2-3 2 3v15M9 8.500h6M9 11h6M1.500 17h21M5 8c-.8 4-1.800 6-3.500 7M19 8c.8 4 1.800 6 3.500 7"/>',
 '<path d="M9.500 21V7L12 3.500 14.500 7v14M4 21V11h5.500M20 21v-8h-5.500M6 14h1.500M6 17h1.500M17 16h1M17 18.500h1M12 10v1M12 14v1M2 21h20"/>',
 '<path d="M3 17h17l-2.500 3.500H6zM8 17V4M13 17V3M17.500 17V6M5 8h6M4.500 12h7M10.500 7h5M10 12h6M20 17l2.500-3"/>',
 '<path d="M2 18c2-5 6-7 10-7s8 2 10 7zM6 13 4.500 6M9.500 11.300 8.500 4M14.500 11.300l1-7.300M18 13l1.500-7M1 21h22"/>',
 '<path d="M3 20v-5a3.500 5 0 0 1 7 0v5M14 20v-5a3.500 5 0 0 1 7 0v5M1 20h22M10 17h4"/>']
icon=lambda i: f'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">{ICONS[i]}</svg>'
def compass(c=''):
    """The sixteen-point compass from TLC's boats. Drawn in the text colour."""
    pt=lambda r,a: f'{100+r*math.sin(math.radians(a)):.1f} {100-r*math.cos(math.radians(a)):.1f}'
    out=''
    for off,step,R,r in((22.5,45,58,17),(45,90,70,19),(0,90,97,22)):
        for a in range(4 if step==90 else 8):
            a=off+a*step; w=22.5 if step==45 else 45
            out+=f'<path class="lit" d="M100 100 {pt(r,a-w)} {pt(R,a)}Z"/><path class="dim" d="M100 100 {pt(r,a+w)} {pt(R,a)}Z"/>'
    ticks=''.join(f'M{pt(79,a)} {pt(83,a)}' for a in range(0,360,10))
    return f'<svg class="compass {c}" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="76"/><circle cx="100" cy="100" r="86"/><path class="tick" d="{ticks}"/>{out}</svg>'
def build(z):
    E,im,S,G,UP,BY,LAND,ic=(z[k] for k in 'E im S G UP BY LAND ic'.split()); assert len(LAND)==10
    # larger photos of the same place where TLC has one
    BIG={'Palace of Westminster':S('52/thames-luxury-charters-ps-elizabethan-paddle-steamer-london-westminster-houses-parliament.jpg'),'Tower Bridge':z['BRIDGE']}
    for n,s in(('Putney','putney-pier'),('Battersea Power Station Pier','battersea-power-station-pier'),('London Eye','london-eye-waterloo-pier'),('Canary Wharf','canary-wharf-pier'),('The O2','north-greenwich-pier')): BIG[n]=BY[f'/pier-information/{s}/']['hero'][0]
    name=lambda x: x['name'].replace(' Pier','')
    say=lambda t: t.replace(' - and hearing! - ',' (and hearing!) ').replace(' - ',', ')
    def sight(i,x):
        links=''.join(f'<a href="{u}">{E(t).replace("View ","").replace(" information","").replace(" pier"," Pier")}</a>' for t,u in x['links'])
        return f'<li id="see-{i+1}"><div class="ph">{im(BIG.get(x["name"],x["img"]))}</div><div class="t"><h3>{icon(i)}{E(name(x))}</h3><p>{E(say(x["text"]))}</p>{f"<p class=go>{links}</p>" if links else ""}</div></li>'
    light=lambda h,w: photos.tag(h).replace('@SIZES@',w)   # small WebP copies, see photos.py
    SEE=light(''.join(sight(i,x) for i,x in enumerate(LAND)),'(min-width:48rem) 24rem,80vw'); SEEH='What you will see from the river'
    sights=lambda c: f'<section class="sights {c}"><div class="wrap"><div class="band-head row"><h2>{SEEH}</h2><div class="spin" hidden><button type="button" data-d="-1" aria-label="Upstream">{ic("arrow")}</button><button type="button" data-d="1" aria-label="Downstream">{ic("arrow")}</button></div></div></div><ul class="tales">{SEE}</ul></section>'
    P=[('viewings-tastings',G('216/thames-luxury-charters-wine-dinner.jpg')),('food-menus-drinks',G('142/thames-luxury-charters-foodbydish-canapes.jpg')),('entertainment-styling-brochures',G('88/dixie-queen-live-band-dance-floor.jpg')),('branding-opportunities',S('179/adidas-butlers-wharf-pier-branding.jpg')),('booking-procedure',S('19/thames-luxury-charters-booking-procedure-tower-bridge.jpg')),('friends-of-tlc',S('58/thames-luxury-charters-erasmus-party-boat-london-upper-deck-service.jpg'))]
    def link(k,img):
        u=f'/your-event/{k}/' if k!='friends-of-tlc' else f'/about-tlc/{k}/'; p=BY[u]
        return f'<li><div class="ph">{im(img)}</div><div><h3><a href="{u}">{E(p["h1"])}</a></h3><p>{E(p["desc"])}</p></div></li>'
    plan=lambda c: f'<section class="help {c}"><div class="wrap"><div class="band-head row"><h2>{compass()}Your event</h2><a class="btn line" href="{z["BROCHURE"]}">Download the brochure</a></div><ul>{light("".join(link(*x) for x in P),"12rem")}</ul></div></section>'
    return dict(LAND=LAND,name=name,SEE=SEE,SEEH=SEEH,sights=sights,plan=plan,icon=icon,compass=compass)
