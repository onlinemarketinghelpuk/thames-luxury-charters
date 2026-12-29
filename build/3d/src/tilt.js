// cards that lean towards the pointer. The angle goes to CSS, which moves the photo and the words by different amounts
import {calm} from './kit.js';
export function tilt(list,deg=6){if(calm||!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
  list.forEach(e=>{e.addEventListener('pointermove',v=>{const r=e.getBoundingClientRect(),x=(v.clientX-r.left)/r.width-.5,y=(v.clientY-r.top)/r.height-.5;e.style.setProperty('--ty',(x*deg*2).toFixed(2)+'deg');e.style.setProperty('--tx',(-y*deg*2).toFixed(2)+'deg');e.style.setProperty('--mx',x.toFixed(3));e.style.setProperty('--my',y.toFixed(3))});
    e.addEventListener('pointerleave',()=>['--tx','--ty','--mx','--my'].forEach(k=>e.style.removeProperty(k)))})}
