"""One footer for each of Home 2 to Home 9. Text and links come from the normal footer (build.py), so they always match Home 1.
Looks live in css/homes.css under "Footers"."""
import re,math
BOAT='<svg class="f-boat" viewBox="0 0 92 44" aria-hidden="true"><path fill="#fff3dc" d="M20 20h50v8H20zM26 12h36v7H26z"/><path fill="#c39a6d" d="M40 0h5v12h-5zM48 2h5v10h-5z"/><path fill="#2b1351" d="M24 22h4v4h-4zM32 22h4v4h-4zM40 22h4v4h-4zM48 22h4v4h-4zM56 22h4v4h-4zM30 14h4v3h-4zM38 14h4v3h-4zM46 14h4v3h-4zM54 14h4v3h-4z"/><path fill="#a63a55" d="M4 28h84l-9 12H13z"/></svg>'
def build(n,h):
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
    # 3 to 9 keep the classic footer: logo, contact, link columns, closing line. Colours and shapes come from each page's own header and sections
    elif n==3: x=f'<div class="wrap"><div class="f-top">{brand}{talk}</div>{cols(4)}{base}</div>'
    elif n==4: x=f'<div class="wrap"><div class="f-top">{brand}{talk}</div>{cols(4)}{base}</div>'
    elif n==5:   # the page opens with one sentence to complete and closes with one sentence too: the contact details stand in the same white boxes
        ask=f'<h2 class="vh">Contact</h2><p class="f-say">Call {tel} or <span>{re.sub(">[^<]*</a>",">email us</a>",mail)}.</span> <span class="f-at">You will find us at {re.sub("(9-10 Copper Row,) (London SE1 2LH)",r"<span>\1</span> <span>\2.</span>",addr)}</span></p>'; assert "2LH.</span>" in ask
        x=f'<div class="wrap">{ask}<div class="f-rows">{"".join(col(g) for g in G[:4])}</div><div class="f-end">{brand}{social}</div>{base}</div>'
    elif n==6: x=f'<div class="wrap"><div class="f-grid"><div>{brand}{talk}</div>{cols(4)}</div>{base}</div>'
    elif n==7: x=f'<div class="wrap"><div class="f-grid"><div>{brand}{talk}</div>{cols(4)}</div>{base}</div>'
    elif n==9: x=f'<div class="wrap"><div class="f-grid"><div>{brand}{talk}</div>{cols(4)}</div></div><div class="f-bar"><div class="wrap">{base}</div></div>'
    else: x=f'<div class="wrap"><div class="f-grid">{cols(4)}<div>{brand}{talk}</div></div>{base}</div>'
    links=lambda s: sorted(re.findall(r'href="([^"]*)"',s)); assert links(x)==links(f),n
    return h[:a]+f'<footer class="foot f{n}">{x}</footer>'+h[b:]
