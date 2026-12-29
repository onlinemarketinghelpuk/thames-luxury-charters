// The three TLC boats, built from the photographs. Bow points to +x, waterline is y=0, Dixie Queen is 10 units long.
import {T,C,Bag,paint,label,lerp,clamp} from './kit.js';
function hull(b,o){   // lofted hull. beam(u), top(u), foot(u) with u from stern 0 to bow 1
  const U=o.seg||44,P=[],col=[],I=[],k=new T.Color,line=o.line||o.color;
  // bands down the side: rim, painted line, topsides, boot stripe. Each keeps its own hard edge
  const at=(u,v,s)=>{const top=o.top(u),fl=1-(o.flare||.2)*v*v*(u>.6?1+(u-.6)*2.4:1);return[(u-.5)*o.len+(o.rake||0)*Math.pow(clamp((u-.72)/.28),1.5)*(1-v),lerp(top,-.42,v),s*o.beam(u)*Math.max(.02,fl)]};
  const boot=u=>(o.top(u)-.07)/(o.top(u)+.42),bands=[[u=>0,u=>.05,o.edge||o.color],[u=>.05,u=>.1,line],[u=>.1,u=>lerp(.1,boot(u),.5),o.color],[u=>lerp(.1,boot(u),.5),boot,o.color],[boot,u=>1,o.boot||C.claret]];
  for(const s of[1,-1])for(const[f,g,c]of bands){const base=P.length/3;k.set(c);for(let i=0;i<=U;i++){const u=i/U;for(const v of[f(u),g(u)]){P.push(...at(u,v,s));col.push(k.r,k.g,k.b)}}
    for(let i=0;i<U;i++){const a=base+i*2,c2=a+2;s>0?I.push(a,a+1,c2,c2,a+1,c2+1):I.push(a,c2,a+1,c2,c2+1,a+1)}}
  // transom
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(I);g.computeVertexNormals();b.geo(g,'#fff');
  const be=o.beam(0),h=o.top(0)+.42;b.box(.04,h,be*1.96,[-o.len/2+.01,o.top(0)-h/2,0],o.color);
  deck(b,o,o.top,-.03,o.deck||'#b78a5e')}
function deck(b,o,top,dy,col,a=0,z=1){   // flat deck that follows the hull outline
  const s=[],U=30;for(let i=0;i<=U;i++){const u=lerp(a,z,i/U);s.push([(u-.5)*o.len+(o.rake||0)*Math.pow(clamp((u-.72)/.28),1.5),o.beam(u)*.985,top(u)+dy])}
  const P=[],I=[];s.forEach(([x,w,y])=>P.push(x,y,w,x,y,-w));for(let i=0;i<U;i++){const k=i*2;I.push(k,k+2,k+1,k+1,k+2,k+3)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();b.geo(g,col)}
const plate=(b,x0,x1,w,y,h,col,round=0,o={})=>{   // a deck plate with a rounded front
  const s=new T.Shape,r=Math.min(w,round);s.moveTo(x0,-w);s.lineTo(x1-r,-w);r?s.absellipse(x1-r,0,r,w,-Math.PI/2,Math.PI/2):s.lineTo(x1,w);s.lineTo(x0,w);s.closePath();
  const g=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false,curveSegments:14});g.rotateX(-Math.PI/2);b.geo(g,col,{at:[0,y,0],...o})};
const windows=(b,x0,x1,n,y,w,h,z,o={})=>{for(let i=0;i<n;i++){const x=n>1?lerp(x0,x1,i/(n-1)):x0;for(const s of[1,-1]){
  if(o.arch){const a=new T.Shape;a.moveTo(-w/2,-h/2);a.lineTo(w/2,-h/2);a.lineTo(w/2,h/2-w/2);a.absarc(0,h/2-w/2,w/2,0,Math.PI);a.closePath();b.slab(a,.03,[x,y,s*z],o.col||C.glass,{glow:o.glow??1,seg:6})}
  else b.box(w,h,.03,[x,y,s*z],o.col||C.glass,{glow:o.glow??1})}}};
function rail(b,x0,x1,z,y,h=.3,o={}){const c=o.col||C.white,n=Math.max(2,Math.round((x1-x0)/(o.gap||.34)));for(const s of o.one?[o.one]:[1,-1]){b.box(x1-x0,.025,.025,[(x0+x1)/2,y+h,s*z],c).box(x1-x0,.014,.014,[(x0+x1)/2,y+h*.62,s*z],c).box(x1-x0,.014,.014,[(x0+x1)/2,y+h*.3,s*z],c);for(let i=0;i<=n;i++)b.box(.02,h,.02,[lerp(x0,x1,i/n),y+h/2,s*z],c)}
  if(o.front!==undefined){b.box(.025,.025,z*2,[x1,y+h,0],c).box(.014,.014,z*2,[x1,y+h*.5,0],c);for(let i=1;i<5;i++)b.box(.02,h,.02,[x1,y+h/2,lerp(-z,z,i/5)],c)}
  if(o.back){b.box(.025,.025,z*2,[x0,y+h,0],c).box(.014,.014,z*2,[x0,y+h*.5,0],c);for(let i=1;i<5;i++)b.box(.02,h,.02,[x0,y+h/2,lerp(-z,z,i/5)],c)}}
const bulbs=(b,a,z,n,sag=.25)=>{for(let i=0;i<=n;i++){const t=i/n,x=lerp(a[0],z[0],t),y=lerp(a[1],z[1],t)-Math.sin(t*Math.PI)*sag,w=lerp(a[2],z[2],t);b.geo(new T.OctahedronGeometry(.032,0),'#ffe3b0',{at:[x,y,w],glow:2.6})}};
const edge=(b,x0,x1,z,y,n)=>{for(let i=0;i<=n;i++)for(const s of[1,-1])b.geo(new T.OctahedronGeometry(.03,0),'#ffdca0',{at:[lerp(x0,x1,i/n),y,s*z],glow:2.6})};
function star(b,x,y,z,r,o={}){const ry=o.side?0:Math.PI/2;   // the TLC compass star between the funnels
  const s=new T.Shape,n=16;for(let i=0;i<n;i++){const a=i/n*Math.PI*2+Math.PI/2,q=i%4===0?r:i%2===0?r*.74:r*.4;s[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}s.closePath();
  b.slab(s,.05,[x,y,z],o.a||C.claret,{r:[0,ry,0]});b.geo(new T.TorusGeometry(r*.62,r*.09,6,22),o.b||C.white,{at:[x,y,z],r:[0,ry,0]});b.cyl(r*.3,r*.3,.09,[x,y,z],o.c||C.night,{r:o.side?[Math.PI/2,0,0]:[0,0,Math.PI/2]})}
function funnels(b,x,z,y0,h,r,o={}){const bands=o.bands||0;for(const s of[1,-1]){b.cyl(r,r*1.04,h,[x,y0+h/2,s*z],C.black,{seg:16}).cyl(r*1.12,r*1.12,.09,[x,y0+h,s*z],o.cap||C.black,{seg:16}).cyl(r*.86,r*.86,.02,[x,y0+h+.05,s*z],'#050507',{seg:14});for(let i=0;i<bands;i++)b.cyl(r*1.07,r*1.07,.06,[x,y0+h*(.2+.7*i/(bands-1)),s*z],C.gold,{seg:16})}
  const c=o.arch??.22,n=8,p=i=>[x,y0+h*.93+Math.sin(i/n*Math.PI)*c,lerp(-z,z,i/n)];for(let i=0;i<n;i++){b.rod(p(i),p(i+1),.022,C.black);const q=p(i),w=p(i+1);b.rod([q[0],q[1]-.16,q[2]],[w[0],w[1]-.16,w[2]],.016,C.black);b.rod(q,[w[0],w[1]-.16,w[2]],.01,C.black)}star(b,x,y0+h*.93+c-.08,0,o.star||.3)}
const flag=(b,x,y,z,h=.9)=>{b.cyl(.014,.018,h,[x,y+h/2,z],C.white,{seg:5});b.box(.3,.18,.012,[x-.16,y+h-.12,z],C.white)};
const ring=(b,x,y,z)=>b.geo(new T.TorusGeometry(.085,.03,6,14),'#d9452f',{at:[x,y,z]});

export const HULLS={
  dq:{len:10,beam:u=>1.12*Math.min(1,Math.pow(u/.05+.25,.4))*(u>.86?Math.sqrt(1-Math.pow((u-.86)/.14*.86,2)):1),top:u=>.42+.1*Math.pow(Math.max(0,u-.7)/.3,2),color:C.black,line:C.claret,flare:.12,rake:.15},
  el:{len:8.2,beam:u=>.94*Math.min(1,Math.pow(u/.12+.12,.45))*(u>.62?Math.cos(Math.min(1,(u-.62)/.38)*1.5):1),top:u=>.44+.3*Math.pow(Math.max(0,u-.55)/.45,2),color:'#3a0f16',line:C.white,flare:.24,rake:.3},
  ed:{len:6.8,beam:u=>.84*Math.min(1,Math.pow(u/.12+.1,.45))*(u>.55?Math.cos((u-.55)/.45*1.5):1),top:u=>.5+.72*Math.pow(Math.max(0,u-.5)/.5,1.8),color:C.navy,line:C.gold,flare:.32,rake:.55}};
// each boat comes back in layers, so a design can lift the decks apart
const PART={
 dq:()=>{const H=HULLS.dq,h=new Bag,a=new Bag,m=new Bag,t=new Bag;hull(h,H);
  // main deck
  a.box(7.9,.72,1.98,[-.75,.8,0],C.white);windows(a,-3.1,.4,14,.86,.17,.3,.995);windows(a,1.05,2.9,6,.86,.2,.34,.995);a.box(.5,.5,.03,[.72,.75,.995],'#d9d5cd').box(.5,.5,.03,[.72,.75,-.995],'#d9d5cd');
  plate(a,-4.72,4.55,1.1,1.16,.06,C.white,.5);a.box(9.0,.05,.03,[-.2,1.13,1.1],C.claret).box(9.0,.05,.03,[-.2,1.13,-1.1],C.claret);edge(a,-4.6,4.2,1.12,1.1,34);rail(a,3.2,4.75,.98,.46,.3,{front:1});
  for(let i=0;i<4;i++)for(const s of[1,-1])a.box(.04,.62,.04,[3.35+i*.4,.8,s*.92],C.white);
  // upper deck: saloon aft, open deck forward
  m.box(5.1,.68,1.9,[-2.05,1.56,0],C.white);windows(m,-3.3,.2,15,1.62,.15,.3,.955);plate(m,-4.7,1.2,1.06,1.9,.05,C.white,.2);m.box(5.9,.045,.03,[-1.75,1.88,1.07],C.claret).box(5.9,.045,.03,[-1.75,1.88,-1.07],C.claret);edge(m,-4.6,1.1,1.08,1.85,24);
  m.box(1.2,.62,1.5,[1.05,1.53,0],C.white);windows(m,.75,1.45,3,1.6,.2,.3,.76);rail(m,.55,4.4,1.04,1.22,.32,{front:1});rail(m,-4.65,-1.6,1.0,1.95,.28,{back:1});
  for(const s of[1,-1])star(m,-4.28,1.58,s*.95,.17,{side:1});
  // pilot house and funnels
  t.box(2.0,.62,1.3,[1.3,2.24,0],C.white);windows(t,.55,2.05,6,2.3,.2,.3,.66);for(let i=0;i<4;i++)t.box(.03,.3,.2,[2.31,2.3,-.45+i*.3],C.glass,{glow:1});plate(t,.15,2.5,.78,2.55,.09,C.claret,.3);plate(t,.2,2.4,.7,2.64,.04,C.white,.3);t.box(1.5,.5,1.1,[.0-.6,2.18,0],C.white);
  rail(t,2.4,3.0,.66,1.95,.01);funnels(t,-.05,.62,1.95,1.75,.13,{star:.27,arch:.16});ring(t,.35,2.2,.67);
  t.cyl(.02,.03,1.3,[4.35,1.9,0],C.white,{seg:5});t.cyl(.02,.03,1.1,[-4.55,2.4,0],C.white,{seg:5});bulbs(t,[4.35,2.5,0],[-.05,3.5,.4],22,.5);bulbs(t,[-4.55,2.95,0],[-.05,3.5,-.4],24,.55);flag(t,-4.62,2.6,0,.6);
  return[h,a,m,t]},
 el:()=>{const H=HULLS.el,h=new Bag,a=new Bag,m=new Bag,t=new Bag;hull(h,H);
  a.box(5.9,.66,1.56,[-.85,.79,0],C.white);windows(a,-3.45,.1,9,.84,.33,.27,.785);windows(a,1.25,1.95,3,.84,.17,.27,.785);a.box(.24,.52,.03,[.72,.74,.785],'#8a5a2c').box(.24,.52,.03,[.72,.74,-.785],'#8a5a2c');
  {const s=new T.CylinderGeometry(.78,.78,.66,20,1,false,0,Math.PI);a.geo(s,C.white,{at:[2.1,.79,0]})}
  plate(a,-3.95,3.05,.9,1.12,.06,C.white,.9);edge(a,-3.85,2.2,.92,1.09,18);rail(a,2.75,3.5,.42,.62,.26,{front:1});rail(a,1.6,2.75,.7,.5,.28);
  // mahogany saloon
  m.box(4.5,.56,1.36,[-1.55,1.46,0],'#5a1f22');windows(m,-3.45,.3,8,1.5,.36,.27,.685);plate(m,-3.95,.95,.86,1.74,.055,C.white,0);rail(m,-3.9,2.25,.86,1.18,.3,{back:1});edge(m,-3.85,.8,.87,1.72,14);
  // round wheelhouse
  t.cyl(.78,.78,.36,[1.75,1.36,0],'#5a1f22',{seg:28}).cyl(.74,.76,.36,[1.75,1.72,0],'#35405c',{seg:28,glow:.55});for(let i=0;i<14;i++){const q=i/14*Math.PI*2;t.box(.05,.38,.05,[1.75+Math.cos(q)*.75,1.72,Math.sin(q)*.75],C.white,{r:[0,-q,0]})}t.cyl(.8,.9,.05,[1.75,1.93,0],C.white,{seg:28}).cyl(.3,.86,.08,[1.75,1.99,0],C.white,{seg:28});
  funnels(t,.72,.66,1.18,2.5,.125,{bands:5,star:.27,arch:.26});ring(t,2.4,.8,.62);flag(t,3.75,.72,0,1.0);flag(t,-3.9,1.75,0,.7);bulbs(t,[-3.9,2.4,0],[.72,3.3,0],20,.45);
  return[h,a,m,t]},
 ed:()=>{const H=HULLS.ed,h=new Bag,a=new Bag,m=new Bag,t=new Bag;hull(h,H);
  a.box(4.3,.62,1.36,[-.85,.8,0],C.white);windows(a,-2.75,.95,10,.84,.2,.32,.685,{arch:1});plate(a,-3.15,1.45,.78,1.11,.05,C.white,.1);edge(a,-3.05,1.3,.8,1.08,14);
  m.box(1.5,.3,1.2,[1.05,1.28,0],C.white);rail(m,-3.1,.35,.76,1.16,.32,{back:1});rail(m,1.45,2.9,.42,1.0,.24,{front:1});
  // wooden wheelhouse
  t.box(1.0,.66,1.02,[.95,1.72,0],C.wood);windows(t,.68,1.22,2,1.78,.32,.32,.515,{arch:1});for(let i=0;i<3;i++){const a=new T.Shape,w=.24,q=.32;a.moveTo(-w/2,-q/2);a.lineTo(w/2,-q/2);a.lineTo(w/2,q/2-w/2);a.absarc(0,q/2-w/2,w/2,0,Math.PI);a.closePath();t.slab(a,.03,[1.455,1.78,-.32+i*.32],C.glass,{r:[0,Math.PI/2,0],glow:1})}
  t.box(1.2,.05,1.2,[.95,2.07,0],'#4b2413').box(.9,.05,.9,[.95,2.11,0],'#4b2413');t.cyl(.17,.18,.7,[.02,1.5,0],C.navy,{seg:18}).cyl(.175,.175,.22,[.02,1.92,0],C.white,{seg:18}).cyl(.19,.19,.04,[.02,2.04,0],C.gold,{seg:18});star(t,.21,1.8,0,.15,{a:C.gold,b:C.gold});
  ring(t,1.75,1.35,.55);flag(t,3.15,1.3,0,1.0);flag(t,-3.15,1.2,0,.8);bulbs(t,[-3.1,1.9,0],[.45,2.15,0],14,.3);
  return[h,a,m,t]}};
const NAME={dq:['Dixie Queen',-3.98,.72,1.0,.25,'#4a4460'],el:['ELIZABETHAN',2.25,.4,.0,.23,'#fff'],ed:['EDWARDIAN',2.05,.72,0,.24,C.gold]};
// deck spots where guests can stand: [x, y, z range]
export const SPOTS={dq:[[1.7,4.2,1.22,.85],[-4.4,-1.8,1.95,.8]],el:[[-3.7,.5,1.8,0.001]],ed:[[-2.9,.2,1.16,.6]]};
const SAVED={};export const layers=k=>SAVED[k]||(SAVED[k]=PART[k]().map(b=>b.geometry()));   // hull, main deck, upper deck, top
export function boat(k,mat=paint()){
  const g=new T.Group,L=layers(k).map(b=>{const m=new T.Mesh(b,mat);m.castShadow=m.receiveShadow=true;g.add(m);return m});g.layers3=L;g.mat=mat;g.kind=k;
  const[n,x,y,z,h,c]=NAME[k];for(const s of[1,-1]){const l=label(k==='dq'?'Dixie Queen':n,{h,color:c});const H=HULLS[k];
    if(k==='dq'){l.position.set(x,.84,s*1.0);l.rotation.y=s>0?0:Math.PI;L[1].add(l)}
    else{const u=x/H.len+.5,a=(H.beam(u+.05)-H.beam(u-.05))/(.1*H.len),w=H.beam(u);l.position.set(x+.1,H.top(u)-(k==='ed'?.27:.22),s*(w*.985+.035));l.rotation.y=(s>0?0:Math.PI)-s*Math.atan(a);L[0].add(l)}}
  g.night=v=>{mat.u.uGlow.value=v};return g}
