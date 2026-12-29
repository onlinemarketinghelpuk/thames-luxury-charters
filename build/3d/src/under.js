// What a boat looks like below the waterline: the rest of the hull, a rudder and brass propellers
import {T,C,Bag,lerp,clamp} from './kit.js';import {HULLS} from './boats.js';
const DEEP={dq:.98,el:.92,ed:1.0};
export function keel(k,b=new Bag){
  const H=HULLS[k],U=48,V=9,P=[],I=[],D=DEEP[k];
  const at=(u,v,s)=>{const fl=1-(H.flare||.2)*(u>.6?1+(u-.6)*2.4:1),w=H.beam(u)*Math.max(.02,fl),q=v/V,a=q*Math.PI/2,rise=1-.55*Math.pow(clamp((.2-u)/.2),1.4)-.35*Math.pow(clamp((u-.86)/.14),2);return[(u-.5)*H.len*(1-.012*q),-.41-(D-.41)*Math.sin(a)*rise,s*w*Math.pow(Math.cos(a),.62)]};
  for(const s of[1,-1]){const o=P.length/3;for(let i=0;i<=U;i++)for(let j=0;j<=V;j++)P.push(...at(i/U,j,s));for(let i=0;i<U;i++)for(let j=0;j<V;j++){const a=o+i*(V+1)+j,c=a+V+1;s>0?I.push(a,a+1,c,c,a+1,c+1):I.push(a,c,a+1,c,c+1,a+1)}}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();b.geo(g,'#8b2a40');
  const x=-H.len/2;b.box(.42,.62,.06,[x-.02,-.62,0],'#5d1a2a').box(H.len*.62,.1,.07,[.1,-D-.02,0],'#5d1a2a');
  for(const z of[-.34,.34])b.rod([x+1.2,-.62,z],[x+.36,-.66,z],.035,C.gold,{seg:8}).cyl(.07,.05,.16,[x+.34,-.66,z],C.gold,{seg:10,r:[0,0,Math.PI/2]});
  return b}
// one propeller, turned by the scene
export function props(k,mat){const H=HULLS[k],g=new T.Group;for(const z of[-.34,.34]){const b=new Bag;for(let i=0;i<4;i++){const a=i*Math.PI/2;b.geo(new T.SphereGeometry(.15,10,6),C.gold,{at:[0,Math.cos(a)*.15,Math.sin(a)*.15],r:[a,.6,0],s:[.16,1,.55]})}const m=b.mesh(mat,false);m.position.set(-H.len/2+.28,-.66,z);g.add(m)}g.spin=v=>g.children.forEach((m,i)=>m.rotation.x=i?v:-v);return g}
