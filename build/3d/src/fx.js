// 3D made from the page itself: real text and photographs folded, hung and turned in space. Runs only when motion is allowed (html.fx)
import {calm,clamp,damp,isPaused} from './kit.js';
const L=[];let raf=0,last=0;
const go=()=>{if(!raf)raf=requestAnimationFrame(run)};
function run(now){raf=0;const dt=last?Math.min(.05,(now-last)/1000):.016;last=now;let more=false;
  for(const t of L){if(!t.on)continue;const r=t.el.getBoundingClientRect(),room=r.height-innerHeight,p=t.pinned&&room>40?clamp(-r.top/room):clamp((innerHeight-r.top)/(innerHeight+r.height)),was=t.q;t.q=t.q===null?p:damp(t.q,p,8,dt);if(Math.abs(t.q-p)<.0003)t.q=p;const v=was===null?0:(t.q-was)/dt;
    if(t.fn(t.q,v,dt,now/1000)||t.q!==p)more=true}
  if(more)go();else last=0}
if(!calm){addEventListener('scroll',go,{passive:true});addEventListener('resize',go);addEventListener('pointermove',go,{passive:true})}
// fn(progress, speed, dt, time) may return true to be called again on the next frame
export function track(el,fn,pinned=true){if(!el||calm)return;const t={el,fn,pinned,on:false,q:null};L.push(t);new IntersectionObserver(e=>{t.on=e[e.length-1].isIntersecting;go()},{rootMargin:'20% 0px'}).observe(el);go()}
