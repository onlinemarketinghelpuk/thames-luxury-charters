"""Deeper audit of every built page: nesting errors, ids, headings, alt text, empty elements, anchors, leftover wording."""
import os,re,collections,html
from urllib.parse import urljoin
from html.parser import HTMLParser
from bs4 import BeautifulSoup as B
S=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','site')
VOID=set('area base br col embed hr img input link meta source track wbr circle path line'.split())
BLOCK=set('p div ul ol table h1 h2 h3 h4 section blockquote hr form aside article details dl figure'.split())
class V(HTMLParser):
    def __init__(s): super().__init__(convert_charrefs=True); s.st=[]; s.er=[]
    def handle_starttag(s,t,a):
        if t in BLOCK and 'p' in s.st: s.er.append(f'<{t}> inside <p>')
        if t in BLOCK and any(h in s.st for h in('h1','h2','h3','h4')): s.er.append(f'<{t}> inside heading')
        if t=='a' and 'a' in s.st: s.er.append('nested <a>')
        if t=='li' and (not s.st or s.st[-1] not in('ul','ol')): s.er.append('li outside list')
        if s.st and s.st[-1] in('ul','ol') and t!='li': s.er.append(f'<{t}> directly in list')
        k=[x for x,_ in a]
        if len(k)!=len(set(k)): s.er.append(f'duplicate attribute on <{t}>')
        if t not in VOID: s.st.append(t)
    def handle_endtag(s,t):
        if t in VOID: return
        if not s.st or s.st[-1]!=t: s.er.append(f'</{t}> closes <{s.st[-1] if s.st else None}>'); 
        if t in s.st:
            while s.st.pop()!=t: pass
P={}
for r,_,f in os.walk(S):
    for x in f:
        if x.endswith('.html'): u=os.path.relpath(os.path.join(r,x),S).replace('\\','/').replace('index.html',''); P['/'+u]=open(os.path.join(r,x),encoding='utf8').read()
D={u:B(s,'lxml') for u,s in P.items()}
I=collections.defaultdict(list)
for u,s in P.items():
    v=V(); v.feed(s)
    for e in set(v.er): I['html: '+e].append(u)
    if v.st: I['html: unclosed '+str(v.st)].append(u)
    d=D[u]; m=d.main
    ids=[x['id'] for x in d.select('[id]')]
    if len(ids)!=len(set(ids)): I['duplicate id'].append(u)
    for h in m.select('h1,h2,h3,h4,p,li,a,button,summary'):
        if not h.get_text(strip=True) and not h.find(['img','iframe']) and not h.get('aria-label'): I[f'empty <{h.name}>'].append(u)
    lv=[int(h.name[1]) for h in m.select('h1,h2,h3,h4')]
    if any(b-a>1 for a,b in zip(lv,lv[1:])): I['heading level skipped'].append(u)
    for h in m.select('h2,h3'):
        if len(h.get_text(strip=True))>130: I['very long heading'].append((u,h.get_text(strip=True)[:60]))
    for a in d.select('a[href]'):
        if not re.match(r'[a-zA-Z]+:|#',a['href']): a['href']=urljoin(u,a['href'])
        p,_,fr=a['href'].partition('#')
        if fr and (p in D or not p) and not D[p or u].select_one(f'[id="{fr}"]'): I['anchor target missing'].append((u,a['href']))
        if a['href'].startswith('http:'): I['http link'].append((u,a['href']))
        if re.match(r'https?://(www\.)?thamesluxurycharters\.co\.uk',a['href']) and '/assets/' not in a['href']: I['link to old site'].append((u,a['href']))
    for i in m.select('.prose img'):
        if not i.get('alt'): I['content image without alt'].append(u)
    t=m.get_text(' ',strip=True)
    for w in(r'\bclick (?:the|on)?.{0,25}(?:icon|below|button)',r'lorem',r'\bundefined\b|\bNone\b',r'\[sitetree',r'�',r'&(?:amp|nbsp|#\d+);',r'\bupmost\b',r'will be make',r'unique celebrations wedding reception'):
        for z in re.findall('.{0,30}'+w+'.{0,20}',t,0 if 'None' in w else re.I)[:2]: I['wording'].append((u,z))
    ds=d.select_one('meta[name=description]')['content']; 
    if not ds: I['no description'].append(u)
    im=[x for x in m.select('.prose .btn')]; 
    if len(im)>4: I['many buttons'].append((u,len(im)))
for k,v in sorted(I.items()): print(f'{k}: {len(v)} on {len(set(map(str,v)))} ->',list(dict.fromkeys(v))[:8])
print('pages',len(P))
