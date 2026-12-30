# OpenStreetMap: one strip of the Thames at a time, kept on disk so a rerun continues
import os,sys; os.chdir(sys.argv[1])
import urllib.request as u,urllib.parse as p,json,os,sys,time
T0=time.time();E=['https://overpass-api.de/api/interpreter','https://overpass.kumi.systems/api/interpreter']
N=8;X0,X1=-.232,.046;B=[(a,X0+(X1-X0)*i/N,b,X0+(X1-X0)*(i+1)/N) for a,b in((51.4565,51.5165),(51.5165,51.5345)) for i in range(N)]
Q={'b':'(way["building"]({b});relation["building"]["type"="multipolygon"]({b});way["building:part"]({b}););out body geom qt;',
   'g':'(way["natural"="water"]({b});relation["natural"="water"]({b});way["waterway"="dock"]({b});way["leisure"~"^(park|garden|pitch|golf_course|nature_reserve)$"]({b});relation["leisure"="park"]({b});way["landuse"~"^(grass|cemetery|recreation_ground|forest|meadow)$"]({b});way["natural"~"^(wood|scrub)$"]({b});way["highway"~"^(motorway|trunk|primary|secondary|tertiary|residential|unclassified)$"]({b});way["railway"="rail"]({b});way["man_made"~"^(pier|bridge)$"]({b}););out body geom qt;'}
for k in Q:
    for i,b in enumerate(B):
        fn=f'{k}{i}.json'
        if os.path.exists(fn): continue
        if time.time()-T0>600: print('more to do');sys.exit()
        q='[out:json][timeout:50];'+Q[k].replace('{b}',','.join(f'{v:.5f}' for v in b))
        for e in E:
            try:
                d=u.urlopen(u.Request(e,p.urlencode({'data':q}).encode(),{'User-Agent':'map-build'}),timeout=55).read();n=len(json.loads(d)['elements']);open(fn,'wb').write(d);print(fn,n,len(d)>>10,'KB',round(time.time()-T0));break
            except Exception as x: print(fn,e[8:30],repr(x)[:90])
