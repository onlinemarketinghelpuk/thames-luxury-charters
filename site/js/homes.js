/* Behaviour for home page designs 2 to 6. site.js runs first. Every page still works without this file. */
(function(){
  var $=function(s,r){return (r||document).querySelector(s)},all=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var calm=matchMedia('(prefers-reduced-motion:reduce)').matches,net=navigator.connection||{},thrifty=net.saveData||/2g/.test(net.effectiveType||'');
  var clamp=function(n,a,b){return Math.min(b,Math.max(a,n))};
  function start(v){if(!v.src){v.src=v.dataset.src;if(+v.dataset.start)v.addEventListener('loadedmetadata',function(){v.currentTime=+v.dataset.start},{once:true})}var p=v.play();if(p)p.catch(function(){})}
  function onFrame(fn){var q=false,run=function(){q=false;fn()};var ask=function(){if(!q){q=true;requestAnimationFrame(run)}};addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);addEventListener('load',ask);ask();return ask}

  /* background films: load after the photo, play only on screen, can always be paused */
  all('.clip').forEach(function(c){
    var v=$('video',c),b=$('.clip-btn',c);if(!v)return;
    v.addEventListener('playing',function(){c.classList.add('rolling')});
    if(c.dataset.hover!==undefined){   /* Home 3: each boat's film plays while the pointer or focus is on it */
      if(calm||thrifty||!matchMedia('(hover:hover)').matches)return;
      var box=c.parentNode,on=function(){start(v)},off=function(){if(!box.matches(':hover,:focus-within')){v.pause();c.classList.remove('rolling')}};
      box.addEventListener('pointerenter',on);box.addEventListener('focusin',on);box.addEventListener('pointerleave',off);box.addEventListener('focusout',function(){setTimeout(off)});return;
    }
    var stopped=calm||thrifty,seen=true,sync=function(){if(!stopped&&seen&&!document.hidden)start(v);else v.pause()},
      label=function(on){if(b){b.classList.toggle('on',on);b.setAttribute('aria-label',(on?'Pause':'Play')+' the background film')}};
    if(b){b.hidden=false;b.addEventListener('click',function(){stopped=!v.paused;sync()})}
    v.addEventListener('play',function(){label(true)});v.addEventListener('pause',function(){label(false)});
    document.addEventListener('visibilitychange',sync);
    if(window.IntersectionObserver)new IntersectionObserver(function(e){seen=e[e.length-1].isIntersecting;sync()}).observe(v.parentNode);else sync();
  });

  /* Home 2: draw the river through its stops and move the boat along it */
  var j=$('.journey');
  if(j){
    var svg=$('.flow',j),bed=$('.bed',j),run=$('.run',j),boat=$('.sail',j),len=0,h=0;
    var draw=function(){
      var r=j.getBoundingClientRect(),w=r.width,slim=innerWidth<=832;h=r.height;svg.setAttribute('viewBox','0 0 '+w+' '+h);
      var pts=all('.pin',j).map(function(p){var q=p.getBoundingClientRect();return [q.left+q.width/2-r.left,q.top+q.height/2-r.top]}).sort(function(a,b){return a[1]-b[1]}),x0=pts[0][0],out=[[x0,0]],s=1;
      pts.forEach(function(p){var a=out[out.length-1],gap=p[1]-a[1],n=Math.max(1,Math.round(gap/(slim?420:560)));
        for(var i=1;i<=n;i++){out.push([p[0]+s*(slim?5:Math.min(46,w*.025)),a[1]+gap*(i-.5)/n]);s=-s}
        out.push(p)});
      var d='M'+out[0];for(var i=1;i<out.length;i++){var a=out[i-1],b=out[i],m=(a[1]+b[1])/2;d+='C'+[a[0],m,b[0],m,b[0],b[1]]}
      bed.setAttribute('d',d);run.setAttribute('d',d);len=run.getTotalLength();run.style.strokeDasharray=len;h=out[out.length-1][1];move();
    };
    var move=function(){
      if(!len)return;
      var y=calm?h:clamp(innerHeight*.55-j.getBoundingClientRect().top,0,h),a=0,b=len;
      for(var i=0;i<18;i++){var m=(a+b)/2;if(run.getPointAtLength(m).y<y)a=m;else b=m}
      var p=run.getPointAtLength(a),q=run.getPointAtLength(Math.min(len,a+6)),o=run.getPointAtLength(Math.max(0,a-6));
      run.style.strokeDashoffset=len-a;boat.classList.toggle('on',!calm&&y>0);
      boat.style.transform='translate('+p.x+'px,'+p.y+'px) rotate('+(Math.atan2(q.y-o.y,q.x-o.x)*180/Math.PI+90)+'deg)';
    };
    if(window.ResizeObserver)new ResizeObserver(draw).observe(j);else addEventListener('resize',draw);
    draw();onFrame(move);
  }

  /* Home 3: the enquiry button takes the guest number with it */
  var go=$('.guests-go'),fg=$('#fg');
  if(go&&fg){var base=go.getAttribute('href').split('?')[0],put=function(){go.href=base+'?guests='+fg.value;go.textContent='Enquire for '+fg.value+' guests'};fg.addEventListener('input',put);addEventListener('pageshow',put);put()}

  /* Home 5: the sentence picks the photo and the boats that fit */
  var say=$('.say');
  if(say){
    var so=$('#s-o'),sg=$('#s-g'),pic=$('.say-pic img'),fit=$('.say-fit'),word=$('#say-word'),boats=all('li',fit);fit.hidden=false;
    var photo=function(){var u=so.options[so.selectedIndex].dataset.pic;if(pic.src===u)return;var n=new Image();n.onload=function(){if(so.options[so.selectedIndex].dataset.pic!==u)return;pic.style.opacity=0;setTimeout(function(){pic.src=u;pic.style.opacity=1},calm?0:300)};n.src=u};
    var count=function(){var n=+sg.value||0,ok=0;boats.forEach(function(b){var y=n&&n<=+b.dataset.cap;b.classList.toggle('no',!y);if(y)ok++});
      word.textContent=!n?'Tell us how many guests':ok===3?'All three boats fit '+n+' guests':ok===2?'Two boats fit '+n+' guests':ok===1?'One boat fits '+n+' guests':'More than 620 guests? Please call us'};
    var sd=$('#s-d'),sv=$('.s-v',say),when=function(){var x=sd.valueAsDate;sv.textContent=x?x.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}):'a date to choose'};
    sv.hidden=false;sd.addEventListener('input',when);sd.addEventListener('change',when);addEventListener('pageshow',when);when();
    so.addEventListener('change',photo);sg.addEventListener('input',count);var both=function(){photo();count()};addEventListener('pageshow',both);both();
  }

  /* Home 6: the porthole opens as the page scrolls */
  var port=$('.port');
  if(port){
    var ring=$('.ring',port),s1=$('.say1',port),stick=$('.stick',port);
    if(!calm)onFrame(function(){
      var r=port.getBoundingClientRect(),t=clamp(-r.top/(r.height-innerHeight),0,1),cs=getComputedStyle(port),cx=parseFloat(cs.getPropertyValue('--cx'))/100*stick.offsetWidth,cy=parseFloat(cs.getPropertyValue('--cy'))/100*stick.offsetHeight,
        rad=(ring.offsetWidth-(innerWidth>992?86.4:54.4))/2*(parseFloat(getComputedStyle(document.documentElement).fontSize)/16),far=Math.hypot(Math.max(cx,stick.offsetWidth-cx),Math.max(cy,stick.offsetHeight-cy)),e=clamp(t/.8,0,1),k=1+(far/rad*1.04-1)*e*e;
      port.style.setProperty('--k',k.toFixed(4));port.style.setProperty('--f',clamp(t*1.6,0,1).toFixed(3));port.style.setProperty('--o',clamp((t-.62)/.2,0,1).toFixed(3));s1.classList.toggle('gone',t>.3)});
    if(!calm&&matchMedia('(hover:hover) and (pointer:fine)').matches)stick.addEventListener('pointermove',function(e){port.style.setProperty('--x',(e.clientX/innerWidth-.5).toFixed(3));port.style.setProperty('--y',(e.clientY/innerHeight-.5).toFixed(3))});
  }
  /* Home 6: occasions on a 3D carousel. Small screens keep the swipe row */
  var tn=$('.turner');
  if(tn){
    var wh=$('.wheel',tn),li=all('li',wh),at=0,turn=function(n){at=n;var f=(at%6+6)%6;li.forEach(function(l,i){l.style.setProperty('--p',(i-f+8)%6-2);l.classList.toggle('front',i===f)})},
      to=function(i){var f=(at%6+6)%6,d=((i-f+9)%6)-3;turn(at+d)};
    tn.classList.add('turning');$('.spin',tn).hidden=false;turn(0);
    $('.spin',tn).addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if(innerWidth<992)wh.scrollBy({left:+b.dataset.d*li[0].offsetWidth,behavior:calm?'auto':'smooth'});else turn(at+ +b.dataset.d)});
    li.forEach(function(l,i){l.addEventListener('focusin',function(e){if(innerWidth>=992&&e.target.matches(':focus-visible')){to(i);$('.stage',tn).scrollLeft=0}});l.addEventListener('click',function(e){if(innerWidth>=992&&!l.classList.contains('front')){e.preventDefault();to(i)}},true)});
  }
})();
