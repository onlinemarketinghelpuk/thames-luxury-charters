import {ready,calm,setPaused,isPaused,kick,stats} from './kit.js';import home2 from './home2.js';import home3 from './home3.js';import home4 from './home4.js';import home5 from './home5.js';import home7 from './home7.js';import home8 from './home8.js';
const HOME={h2:home2,h3:home3,h4:home4,h5:home5,h7:home7,h8:home8};
const id=Object.keys(HOME).find(k=>document.body.classList.contains(k));
const start=n=>{if(!ready()){if(n<3)setTimeout(start,1500*(n+1),n+1);return}
  document.documentElement.classList.add('on3d');if(!calm)document.documentElement.classList.add('fx');
  const b=document.createElement('button');b.type='button';b.className='pause3d';b.innerHTML='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path class="pl" d="m7 4 13 8-13 8z"/><path class="pa" d="M8 5v14M16 5v14"/></svg>';
  const set=()=>{b.classList.toggle('on',!isPaused());b.setAttribute('aria-label',(isPaused()?'Play':'Pause')+' the 3D motion')};b.addEventListener('click',()=>{setPaused(!isPaused());set()});set();if(!calm)document.body.append(b);{const f=document.querySelector('.foot');f&&new IntersectionObserver(e=>b.classList.toggle('away',e[e.length-1].isIntersecting),{rootMargin:'0px 0px -40% 0px'}).observe(f)}
  HOME[id]();kick();window.tlc3d=stats;
  // photographs that turn and fold must be ready before they come into view
  setTimeout(()=>document.querySelectorAll('main img[loading=lazy]').forEach(i=>{i.fetchPriority='low';i.loading='eager'}),900)};
if(id)start(0);
