"""Cuts the Elizabethan out of TLC's own photograph for the river line in Home 4. Run once; the result is site/img/ship-elizabethan.webp."""
import os
from PIL import Image,ImageDraw,ImageFilter,ImageEnhance
import numpy as np
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); K=3
src=Image.open(f'{ROOT}/site/img/photo/galleryimages-142-elizabethan-new-upper-deck-1600.webp').convert('RGB')
m=Image.new('L',(src.width*K,src.height*K)); d=ImageDraw.Draw(m)
P=lambda s:[(float(a)*K,float(b)*K) for a,b in (q.split(',') for q in s.split())]
poly=lambda s: d.polygon(P(s),fill=255)
line=lambda s,w: d.line(P(s),fill=255,width=int(w*K),joint='curve')
# hull, decks, funnels and wheelhouse
poly('246,474 330,468 400,460 480,448 560,436 620,424 660,413 716,407 717,360 721,250 725,120 727,60 728,53 764,53 764,60 762,130 759,220 756,330 754,403 800,398 878,388 878,323 863,321 880,312 950,298 999,294 999,240 1000,150 1000,138 1033,138 1032,150 1032,293 1080,294 1130,298 1131,291 1137,291 1141,300 1165,312 1181,327 1184,336 1178,345 1153,352 1154,404 1163,418 1163,440 1180,445 1198,451 1203,458 1201,526 1165,527 1162,598 1162,657 1225,655 1240,648 1250,645 1343,642 1344,672 1365,672 1365,683 1343,684 1347,790 1320,783 1230,775 1140,769 1060,764 1000,755 900,744 800,736 700,725 600,711 560,705 500,699 450,694 400,685 350,675 300,667 260,659 235,654 215,644 200,625 192,612 187,605 192,595 193,570 205,565 222,560 218,545 220,511 284,514 284,482 246,479')
# rails, mast and boom on the foredeck
for s in ('1098,604 1180,598 1338,590','1100,622 1338,611','1100,639 1338,629','1100,656 1192,652','1187,599 1187,660','1273,593 1273,645','1322,592 1322,640'): line(s,4)
line('1326,376 1337,640',6); line('1236,595 1315,560',4); line('1266,575 1296,640',5); poly('1226,597 1250,597 1252,645 1226,650')
poly('1327,396 1329,449 1300,449 1285,452 1262,475 1250,487 1243,478 1243,455 1255,437 1290,410')
# the arch between the funnels, with TLC's compass
for s in ('762,86 800,79 880,77','762,98 800,99 877,112','762,108 1002,174','920,93 960,122 1003,155','913,117 1003,167'): line(s,5)
line('814,80 814,98',7); line('967,130 965,147',9); line('898,56 898,72',4); d.ellipse([871*K,64*K,926*K,136*K],fill=255)
a=np.asarray(m.resize(src.size,Image.LANCZOS)).astype(float)
# the sky seen through the rail at the stern
r=np.asarray(src).astype(float); sky=(r[...,2]>r[...,0]+22)&(r[...,2]>150); box=np.zeros(a.shape,bool); box[480:548,215:284]=True; a[sky&box]=0
out=src.copy(); out=ImageEnhance.Brightness(out).enhance(1.1); out=ImageEnhance.Contrast(out).enhance(1.05); out.putalpha(Image.fromarray(a.clip(0,255).astype('uint8')))
out=out.crop((180,45,1372,795)); out=out.resize((480,round(480*out.height/out.width)),Image.LANCZOS); out.save(f'{ROOT}/site/img/ship-elizabethan.webp',quality=90,method=6); print(out.size,os.path.getsize(f'{ROOT}/site/img/ship-elizabethan.webp'))
