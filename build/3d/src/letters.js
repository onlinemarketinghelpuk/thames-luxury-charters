// Solid letters made from the page's own display typeface: each letter is drawn on a canvas, its outline traced, then pushed out into 3D.
// Because the font is read from the page, a new brand font in brand.css changes these letters too.
import {T,C} from './kit.js';import {toCreasedNormals} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
const EM=260,PAD=70,cache={};let face="'Libre Caslon Display',Georgia,serif";
export async function useFont(el){face=getComputedStyle(el).fontFamily||face;try{await Promise.race([document.fonts.load('400 '+EM+'px '+face,"Luxury on the Thames since 1993“”'"),new Promise(r=>setTimeout(r,3500))])}catch(e){}}
const E={1:'LB',2:'BR',3:'LR',4:'RT',5:'LB RT',6:'BT',7:'LT',8:'TL',9:'TB',10:'TL BR',11:'TR',12:'RL',13:'RB',14:'BL'};
function trace(a,W,H){   // outlines at half opacity, with the inside always on the right
  const next=new Map,at=(x,y)=>a[(y*W+x)*4+3]/255-.5;
  for(let y=0;y<H-1;y++)for(let x=0;x<W-1;x++){const tl=at(x,y),tr=at(x+1,y),br=at(x+1,y+1),bl=at(x,y+1),n=(tl>0?8:0)|(tr>0?4:0)|(br>0?2:0)|(bl>0?1:0);if(!E[n])continue;
    const p={T:()=>['h'+x+'_'+y,x+tl/(tl-tr),y],B:()=>['h'+x+'_'+(y+1),x+bl/(bl-br),y+1],L:()=>['v'+x+'_'+y,x,y+tl/(tl-bl)],R:()=>['v'+(x+1)+'_'+y,x+1,y+tr/(tr-br)]};
    for(const s of E[n].split(' ')){const f=p[s[0]](),t=p[s[1]]();next.set(f[0],[t[0],f[1],f[2]])}}
  const out=[];while(next.size){let k=next.keys().next().value;const c=[];while(next.has(k)){const[t,x,y]=next.get(k);next.delete(k);c.push([x,y]);k=t}if(c.length>8)out.push(c)}return out}
function thin(p,eps){   // drop points that lie on a straight run
  const far=(a,b,q)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);return l<1e-6?Math.hypot(q[0]-a[0],q[1]-a[1]):Math.abs(dy*(q[0]-a[0])-dx*(q[1]-a[1]))/l};
  const cut=(i,j,k)=>{let m=0,b=-1;for(let q=i+1;q<j;q++){const d=far(p[i],p[j],p[q]);if(d>m){m=d;b=q}}if(m>eps){cut(i,b,k);k.push(b);cut(b,j,k)}};const h=p.length>>1,k=[0];cut(0,h,k);k.push(h);cut(h,p.length-1,k);return k.map(i=>p[i])}
const area=p=>p.reduce((s,[x,y],i)=>{const q=p[(i+1)%p.length];return s+x*q[1]-q[0]*y},0)/2,inside=(p,[x,y])=>{let r=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[c,d]=p[j];if(b>y!==d>y&&x<(c-a)*(y-b)/(d-b)+a)r=!r}return r};
const pen=(()=>{let x;return()=>{if(!x){const c=document.createElement('canvas');c.width=c.height=EM+PAD*2;x=c.getContext('2d',{willReadFrequently:true})}x.font='400 '+EM+'px '+face;x.textBaseline='alphabetic';return x}})();
// one letter, 1 unit = 1 em. Front in "col", sides in "side"
export function glyph(ch,o={}){const key=ch+JSON.stringify(o);if(cache[key]!==undefined)return cache[key];
  const x=pen(),S=EM+PAD*2;x.clearRect(0,0,S,S);x.fillStyle='#000';x.fillText(ch,PAD,EM+10);
  const C1=trace(x.getImageData(0,0,S,S).data,S,S).map(p=>thin(p,.22)).filter(p=>p.length>2).map(p=>({p,a:area(p)}));if(!C1.length)return cache[key]=null;
  const top=Math.max(...C1.map(c=>Math.abs(c.a))),sign=Math.sign(C1.find(c=>Math.abs(c.a)===top).a),V=p=>p.map(([a,b])=>new T.Vector2((a-PAD)/EM,(EM+10-b)/EM)),outer=C1.filter(c=>Math.sign(c.a)===sign).map(c=>({...c,s:new T.Shape(V(c.p))}));
  C1.filter(c=>Math.sign(c.a)!==sign).forEach(c=>{const f=outer.find(q=>inside(q.p,c.p[0]));if(f)f.s.holes.push(new T.Path(V(c.p)))});
  const d=o.depth||.16,bv=o.bevel??.006;let g=new T.ExtrudeGeometry(outer.map(q=>q.s),{depth:d,bevelEnabled:bv>0,bevelSize:bv*.6,bevelThickness:bv,bevelOffset:-bv*.3,bevelSegments:1,curveSegments:1});g.translate(0,0,-d/2);g=toCreasedNormals(g,.7);g.deleteAttribute('uv');
  const N=g.attributes.normal,n=N.count,cc=new Float32Array(n*3),gl=new Float32Array(n),a=new T.Color(o.col||'#fff6e6'),b=new T.Color(o.side||C.brass);for(let i=0;i<n;i++){const f=N.getZ(i)>.9;(f?a:b).toArray(cc,i*3);gl[i]=f?(o.glow??.35):0}
  g.setAttribute('color',new T.BufferAttribute(cc,3));g.setAttribute('glow',new T.BufferAttribute(gl,1));g.computeBoundingBox();return cache[key]=g}
// a line of letters, each its own mesh so it can move. Returns {group, list, width} with the line centred on x
export function line(text,mat,o={}){const x=pen(),g=new T.Group,list=[],w=x.measureText(text).width/EM;[...text].forEach((ch,i)=>{if(ch===' ')return;const at=x.measureText(text.slice(0,i+1)).width/EM-x.measureText(ch).width/EM,q=glyph(ch,o);if(!q)return;const m=new T.Mesh(q,mat);m.castShadow=m.receiveShadow=true;m.position.x=at-w/2;m.home=m.position.x;list.push(m);g.add(m)});return{group:g,list,width:w}}
