"""Checks the built site: every internal link resolves, one h1 per page, no text lost from content.json, no redirect chains."""
import os,re,json,collections,html
from urllib.parse import urljoin,unquote
from bs4 import BeautifulSoup as B
H=os.path.dirname(os.path.abspath(__file__)); S=os.path.join(H,'..','site'); D=json.load(open(f'{H}/content.json',encoding='utf8')); V=json.load(open(f'{S}/vercel.json'))
R={r['source']:r['destination'] for r in V['redirects']}
bad=collections.Counter();h1=[];n=0;miss=[];ext=set();disk=collections.Counter();titles=collections.Counter()
W=lambda s: collections.Counter(re.findall(r"[a-z0-9£']+",html.unescape(s).lower().replace('’',"'")))
def words(v):
    if isinstance(v,str): return '' if re.match(r'(https?:|/)\S*$',v) else re.sub('<[^>]+>',' ',v)
    if isinstance(v,list): return ' '.join(map(words,v))
    if isinstance(v,dict): return ' '.join(words(x) for k,x in v.items() if k not in('k','img','imgs','href','id'))
    return ''
for r,_,f in os.walk(S):
    for x in f:
        if not x.endswith('.html'): continue
        n+=1; d=B(open(os.path.join(r,x),encoding='utf8').read(),'lxml'); u='/'+os.path.relpath(r,S).replace('\\','/').strip('.')+'/'; u=u.replace('//','/')
        if len(d.select('h1'))!=1 or not d.h1.get_text(strip=True): h1.append(u)
        titles[d.title.text]+=1
        for a in d.select('[href],[src],[action]'):   # opened from disk: nothing may start at the root, every file must exist
            for k in('href','src','action'):
                v=a.get(k,'')
                if not v or re.match(r'[a-zA-Z]+:|#',v) or x=='404.html' or a.has_attr('data-old'): continue
                q=os.path.normpath(os.path.join(r,unquote(re.split('[?#]',v)[0])))
                if v[0]=='/' or not os.path.isfile(os.path.join(q,'index.html') if v.split('?')[0].split('#')[0].endswith('/') else q): disk[v]+=1
        for a in d.select('a[href]'):
            t=urljoin(u,a['href']).split('#')[0].split('?')[0]
            if t.startswith('/') and not os.path.exists(S+t+'index.html') and not (u=='/review/' and t in R): bad[t]+=1
        for i in d.select('img[src]'): ext.add(i['src'])
        p=next((p for p in D['pages'] if p['path']==u and x!='404.html'),None)
        if p:
            m=W(words(p['blocks']))-W(d.main.get_text(' ')); 
            if sum(m.values())>8: miss.append((u,sum(m.values()),list(m)[:10]))
print('html files',n,'| pages without exactly one filled h1',h1,'| broken internal links',dict(bad)); print('files not found from disk',dict(disk)); print('text missing',miss)
print('duplicate titles',[t for t,c in titles.items() if c>1]); print('redirect chains',[a for a,b in R.items() if b in R],'| redirect to missing page',[b for b in R.values() if not os.path.exists(S+b+'index.html')]); print('distinct images',len(ext))
json.dump(sorted(ext),open(f'{H}/images.json','w'))
