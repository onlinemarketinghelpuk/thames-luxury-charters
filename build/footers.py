"""One footer for each of Home 2 to Home 8. Text and links come from the normal footer (build.py), so they always match Home 1.
Looks live in css/homes.css under "Footers"."""
import re,math,random
BOAT='<svg class="f-boat" viewBox="0 0 92 44" aria-hidden="true"><path fill="#fff3dc" d="M20 20h50v8H20zM26 12h36v7H26z"/><path fill="#c39a6d" d="M40 0h5v12h-5zM48 2h5v10h-5z"/><path fill="#2b1351" d="M24 22h4v4h-4zM32 22h4v4h-4zM40 22h4v4h-4zM48 22h4v4h-4zM56 22h4v4h-4zM30 14h4v3h-4zM38 14h4v3h-4zM46 14h4v3h-4zM54 14h4v3h-4z"/><path fill="#a63a55" d="M4 28h84l-9 12H13z"/></svg>'
def fizz():   # bubbles that thin out towards the top, and the foam they make
    r=random.Random(7); B=''.join(f'<circle cx="{r.random()*1440:.0f}" cy="{640-640*r.random()**1.7:.0f}" r="{1.5+r.random()**3*9:.1f}"/>' for _ in range(120))
    F=[]; x=-20
    while x<1470: q=13+r.random()*21; F.append(f'<circle cx="{x:.0f}" cy="{r.random()*14-4:.0f}" r="{q:.0f}"/>'); x+=q*.95
    F+=[f'<circle cx="{r.random()*1440:.0f}" cy="{26+r.random()*22:.0f}" r="{2+r.random()*5:.1f}"/>' for _ in range(60)]
    return f'<svg class="f-fizz" viewBox="0 0 1440 640" preserveAspectRatio="xMidYMax slice" aria-hidden="true">{B}</svg><svg class="f-foam" viewBox="0 0 1440 56" preserveAspectRatio="xMidYMin slice" aria-hidden="true">{"".join(F)}</svg>'
def build(n,h,pic):
    a=h.index('<footer class="foot">'); b=h.index('</footer>',a)+9; f=h[a:b]
    brand=re.search(r'<a class="brand".*?</a>',f,re.S)[0]; base=re.search(r'<div class="base">.*?</div>',f,re.S)[0]
    G=re.findall(r'<div><h2>(.*?)</h2><ul>(.*?)</ul></div>',f,re.S); assert len(G)==5 and G[4][0]=='Contact'
    tel,mail,addr,*soc=re.findall(r'<li>(.*?)</li>',G[4][1],re.S); assert len(soc)==3
    col=lambda g,c='': f'<div{c}><h2>{g[0]}</h2><ul>{g[1]}</ul></div>'
    cols=lambda k: '<div class="cols">'+''.join(col(g) for g in G[:k])+'</div>'
    social=f'<ul class="f-soc">{"".join(f"<li>{s}</li>" for s in soc)}</ul>'
    talk=f'<div class="f-talk"><h2 class="vh">Contact</h2><p class="f-tel">{tel}</p><p>{mail}</p><p>{addr}</p>{social}</div>'
    if n==2:   # the five groups are piers on one line of river
        d='M'+' '.join(f'{x},{24-12*math.cos(x/240*2*math.pi):.1f}' for x in range(0,1201,12))
        x=f'<div class="wrap">{brand}<div class="f-line"><svg class="f-river" viewBox="0 0 1200 48" preserveAspectRatio="none" aria-hidden="true"><path d="{d}"/></svg>{BOAT}{cols(5)}</div>{base}</div>'
    elif n==3: x=f'<div class="wrap">{brand}{cols(5)}{base}</div>'      # engraved brass plates on walnut
    elif n==4: x=f'<div class="wrap">{brand}{cols(5)}{base}</div>'      # a leaflet folded like a concertina
    elif n==5: x=f'<div class="wrap"><div class="f-card">{brand}{talk}{cols(4)}</div>{base}</div>'   # an invitation
    elif n==6: x=f'<div class="wrap"><div class="f-ring">{col(G[0])}{col(G[1])}<div class="f-port">{pic}{brand}{talk}</div>{col(G[2])}{col(G[3])}</div>{base}</div>'
    elif n==7: x=f'<div class="f-row"><div class="wrap">{brand}{talk}</div></div>'+''.join(f'<div class="f-row"><div class="wrap"><h2>{t}</h2><ul>{u}</ul></div></div>' for t,u in G[:4])+f'<div class="f-row"><div class="wrap">{base}</div></div>'
    else: x=f'{fizz()}<div class="wrap"><div class="f-two">{talk}{cols(4)}</div>{brand}{base}</div>'
    links=lambda s: sorted(re.findall(r'href="([^"]*)"',s)); assert links(x)==links(f),n
    return h[:a]+f'<footer class="foot f{n}">{x}</footer>'+h[b:]
