/* Behaviour for home page designs 2 to 8. site.js runs first. Every page still works without this file. */
(function(){
  var $=function(s,r){return (r||document).querySelector(s)},all=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var calm=matchMedia('(prefers-reduced-motion:reduce)').matches,net=navigator.connection||{},thrifty=net.saveData||/2g/.test(net.effectiveType||'');
  var clamp=function(n,a,b){return Math.min(b,Math.max(a,n))};
  function start(v){if(!v.src){v.src=v.dataset.src;if(v.dataset.end){v.defaultPlaybackRate=v.playbackRate=.6;v.addEventListener('timeupdate',function(){if(v.currentTime>=+v.dataset.end)v.currentTime=+v.dataset.start})}if(+v.dataset.start)v.addEventListener('loadedmetadata',function(){v.currentTime=+v.dataset.start},{once:true})}var p=v.play();if(p)p.catch(function(){})}
  function onFrame(fn){var q=false,run=function(){q=false;fn()};var ask=function(){if(!q){q=true;requestAnimationFrame(run)}};addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);addEventListener('load',ask);ask();return ask}

  /* Homes 2 to 5 have no 3D scenes: films and slow movements only, with one button that stops them all */
  var H=document.documentElement,real=/\bh[2-5]\b/.test(document.body.className),halted=false,films=[];
  if(real&&!calm){
    H.classList.add('fx');
    var pb=document.createElement('button');pb.type='button';pb.className='pause3d';pb.innerHTML='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path class="pl" d="m7 4 13 8-13 8z"/><path class="pa" d="M8 5v14M16 5v14"/></svg>';
    var tell=function(){pb.classList.toggle('on',!halted);pb.setAttribute('aria-label',(halted?'Play':'Pause')+' the films');H.classList.toggle('still',halted);films.forEach(function(f){f()})};
    pb.addEventListener('click',function(){halted=!halted;tell()});tell();document.body.append(pb);
    var ft=$('.foot');if(ft&&window.IntersectionObserver)new IntersectionObserver(function(e){pb.classList.toggle('away',e[e.length-1].isIntersecting)},{rootMargin:'0px 0px -40% 0px'}).observe(ft);
  }

  /* background films: load after the photo, play only on screen, can always be paused */
  all('.clip').forEach(function(c){
    var v=$('video',c),b=$('.clip-btn',c);if(!v)return;
    v.addEventListener('playing',function(){c.classList.add('rolling')});
    var stopped=calm||thrifty,seen=true,sync=function(){if(!stopped&&!halted&&seen&&!document.hidden)start(v);else v.pause()},
      label=function(on){if(b){b.classList.toggle('on',on);b.setAttribute('aria-label',(on?'Pause':'Play')+' the background film')}};
    if(b){b.hidden=false;b.addEventListener('click',function(){stopped=!v.paused;sync()})}
    v.addEventListener('play',function(){label(true)});v.addEventListener('pause',function(){label(false)});
    films.push(sync);document.addEventListener('visibilitychange',sync);
    if(window.IntersectionObserver)new IntersectionObserver(function(e){seen=e[e.length-1].isIntersecting;sync()}).observe(v.parentNode);else sync();
  });

  /* fetch the 3D scenes once the page is readable. Skipped on data saver and very slow connections */
  if(!thrifty&&/\bh[6-8]\b/.test(document.body.className)&&window.WebGL2RenderingContext){var me=document.currentScript,sc=document.createElement('script');sc.src=me.src.replace(/homes\.js.*$/,'scenes.js?v='+me.dataset.scenes);sc.async=true;document.body.append(sc)}

  /* Home 3: the enquiry button takes the guest number with it */
  var go=$('.guests-go'),fg=$('#fg');
  if(go&&fg){var base=go.getAttribute('href').split('?')[0],put=function(){go.href=base+'?guests='+fg.value;go.textContent='Enquire for '+fg.value+' guests'};fg.addEventListener('input',put);addEventListener('pageshow',put);put()}

  /* Home 2: the hero film. It plays only the shots on the river. The last picture of each shot stays on a canvas and fades into the next */
  var sky=$('.view2');
  if(sky&&!calm&&!thrifty){
    var film=$('video',sky),last=$('canvas',sky),shots=JSON.parse(sky.dataset.shots),shot=0,jumping=false,inView=true,rolling=false,tick2=0,
      cue=function(){film.currentTime=shots[shot][0];film.style.objectPosition=shots[shot][2]+'% 50%'},
      watch=function(){tick2=0;if(!rolling)return;
        if(!jumping&&film.currentTime>=shots[shot][1]){jumping=true;last.width=film.videoWidth;last.height=film.videoHeight;last.getContext('2d').drawImage(film,0,0);last.style.objectPosition=film.style.objectPosition;last.className='up';shot=(shot+1)%shots.length;cue()}
        tick2=requestAnimationFrame(watch)},
      sync2=function(){rolling=!halted&&inView&&!document.hidden;if(!rolling){film.pause();return}
        if(!film.src){film.addEventListener('loadedmetadata',function(){film.defaultPlaybackRate=film.playbackRate=.6;cue()},{once:true});film.src=film.dataset.src}
        var p=film.play();if(p)p.catch(function(){});if(!tick2)tick2=requestAnimationFrame(watch)};
    film.addEventListener('playing',function(){film.className='up'},{once:true});
    film.addEventListener('seeked',function(){if(jumping){last.className='';jumping=false}});
    films.push(sync2);document.addEventListener('visibilitychange',sync2);
    if(window.IntersectionObserver)new IntersectionObserver(function(e){inView=e[e.length-1].isIntersecting;sync2()}).observe(sky);else sync2();
  }

  /* Home 2: the map of the real river lies in 3D space. The page scroll flies along it from pier to pier */
  var rt=$('.route2');
  if(rt&&!calm){
    var hold=$('.hold2',rt),land=$('.land2',rt),way=JSON.parse(rt.dataset.way),sum=[0],W2=+getComputedStyle(rt).getPropertyValue('--w'),H2=+getComputedStyle(rt).getPropertyValue('--hh'),
      tiles=all('i',land).map(function(e){var t=e.dataset.t.split('-');return{e:e,t:e.dataset.t,x:t[0]*1024+512,y:t[1]*1024+512}}),dir2=$('.base2',land).src.replace(/base\.webp.*$/,''),
      ez=function(t){t=clamp(t,0,1);return t*t*t*(t*(t*6-15)+10)},mix2=function(a,b,t){return a+(b-a)*t};
    for(var i=1;i<way.length;i++)sum[i]=sum[i-1]+Math.hypot(way[i][0]-way[i-1][0],way[i][1]-way[i-1][1]);
    var on2=function(d){d=clamp(d,0,sum[sum.length-1]);var i=1;while(i<sum.length-1&&sum[i]<d)i++;var a=way[i-1],b=way[i],t=(d-sum[i-1])/(sum[i]-sum[i-1]);return[mix2(a[0],b[0],t),mix2(a[1],b[1],t)]},
      soft=function(d){var x=0,y=0;for(var k=-3;k<4;k++){var p=on2(d+k*70);x+=p[0]/7;y+=p[1]/7}return[x,y]},
      stops=all('.pins2 li',rt).map(function(l){var x=+l.dataset.x,y=+l.dataset.y,best=0,far=1e9;for(var d=0;d<sum[sum.length-1];d+=12){var p=on2(d),q=Math.hypot(p[0]-x,p[1]-y);if(q<far){far=q;best=d}}return{l:l,d:best}}).sort(function(a,b){return a.d-b.d}),
      FROM=.13,step=(1-FROM)/stops.length,near=null,
      at2=function(i){return FROM+step*(i+.5)};
    var fly=onFrame(function(){
      var r=rt.getBoundingClientRect();if(r.top>innerHeight*1.2||r.bottom<-innerHeight*.2)return;
      var p=clamp(-r.top/(r.height-innerHeight),0,1),u=parseFloat(getComputedStyle(rt).getPropertyValue('--u')),vw=innerWidth,f=(p-FROM)/step-.5,i=clamp(Math.floor(f),0,stops.length-2),t=clamp(f-i,0,1),e=ez((t-.12)/.76),d=mix2(stops[i].d,stops[i+1].d,e),
        c=soft(d),a=soft(d-160),b=soft(d+160),dive=ez((p-.03)/(FROM-.03)),turn=clamp(Math.atan2(b[1]-a[1],b[0]-a[0])*-.2,-.24,.24),big=clamp(vw/1180,.86,1.6)*(1+.1*Math.sin(Math.PI*t)*-1),
        s0=Math.max(vw/W2*1.12,.12),s=Math.exp(mix2(Math.log(s0),Math.log(big),dive)),px=mix2(+stops[i].l.dataset.x,+stops[i+1].l.dataset.x,e),x=mix2(W2/2,Math.max(mix2(c[0],px,vw<700?.8:0),560),dive),y=mix2(H2*.52,c[1],dive),rx=mix2(.55,.93,dive),rz=turn*dive,k=s/u;
      land.style.transform='rotateX('+rx.toFixed(4)+'rad) rotateZ('+rz.toFixed(4)+'rad) scale3d('+k.toFixed(4)+','+k.toFixed(4)+','+k.toFixed(4)+') translate('+(-x*u).toFixed(1)+'px,'+(-y*u).toFixed(1)+'px)';
      land.style.setProperty('--rx',rx.toFixed(4)+'rad');land.style.setProperty('--rz',rz.toFixed(4)+'rad');land.style.setProperty('--si',(1/k).toFixed(4));
      hold.classList.toggle('far',dive<.62);
      var n=dive<.8?-1:clamp(Math.round(f),0,stops.length-1);if(n!==near){near=n;stops.forEach(function(q,j){q.l.classList.toggle('at',j===n);q.l.classList.toggle('hush',n>=0&&j!==n&&Math.abs(q.l.dataset.x-stops[n].l.dataset.x)<190&&Math.abs(q.l.dataset.y-stops[n].l.dataset.y)<330)})}
      if(p>.01||r.top<innerHeight)tiles.forEach(function(q){var dx=Math.abs(q.x-(dive<.5?stops[0].l.dataset.x:x)),dy=q.y-(dive<.5?stops[0].l.dataset.y:y),want=dx<vw*.9/big+900&&dy<1500&&dy>-2300;if(want&&!q.src){q.src=1;var m=new Image();m.onload=function(){q.e.style.backgroundImage='url('+m.src+')';q.e.classList.add('in')};m.src=dir2+q.t+'.webp'}});
    });
    stops.forEach(function(q,i){q.l.addEventListener('focusin',function(e){if(e.target.matches(':focus-visible'))requestAnimationFrame(function(){if(near===i)return;fixed();var r=rt.getBoundingClientRect();scrollTo({top:scrollY+r.top+at2(i)*(r.height-innerHeight),behavior:'instant'});fly()})})});
    var fixed=function(){$('.lens2',rt).scrollLeft=hold.scrollLeft=hold.scrollTop=0};hold.addEventListener('scroll',fixed);
  }

  /* Home 3: the photo follows the pier under the pointer or keyboard */
  var show=$('.show3 img');
  if(show){var pick=function(li){var u=new URL(li.dataset.pic,location.href).href;all('.quay3 li').forEach(function(l){l.classList.toggle('on',l===li)});if(show.dataset.u===u)return;show.dataset.u=u;var n=new Image();n.onload=function(){if(show.dataset.u!==u)return;var o=show.cloneNode();show.after(o);show.removeAttribute('srcset');show.src=u;setTimeout(function(){o.style.opacity=0;setTimeout(function(){o.remove()},calm?0:420)},20)};n.src=u};
    all('.quay3 li').forEach(function(l){l.addEventListener('pointerenter',function(){pick(l)});l.addEventListener('focusin',function(){pick(l)})})}

  /* Home 4: the album slides sideways while the page scrolls. Small screens swipe it */
  var alb=$('.album4');
  if(alb&&!calm){var strip=$('ul',alb),slide=onFrame(function(){if(innerWidth<992){strip.style.transform='';return}var r=alb.getBoundingClientRect(),t=clamp(-r.top/(r.height-innerHeight),0,1);strip.style.transform='translateX('+(-t*Math.max(0,strip.scrollWidth-innerWidth)).toFixed(1)+'px)'});
    all('li',strip).forEach(function(l){l.addEventListener('focusin',function(e){if(innerWidth<992||!e.target.matches(':focus-visible'))return;$('.hold4',alb).scrollLeft=0;var r=alb.getBoundingClientRect(),go=strip.scrollWidth-innerWidth;scrollTo({top:scrollY+r.top+clamp((l.offsetLeft-innerWidth*.25)/go,0,1)*(r.height-innerHeight),behavior:'instant'});slide()})})}

  /* Home 5: the sentence picks the film behind it and the boats that fit */
  var say=$('.say');
  if(say){
    var so=$('#s-o'),sg=$('#s-g'),back=$('.back5'),pic=$('img',back),reel=$('video',back),fit=$('.say-fit'),word=$('#say-word'),boats=all('li',fit),there=true;fit.hidden=false;
    var pickO=function(){return so.options[so.selectedIndex].dataset},
      run5=function(){if(reel.src&&pickO().film&&!calm&&!thrifty&&!halted&&there&&!document.hidden){var p=reel.play();if(p)p.catch(function(){})}else reel.pause()},
      scene5=function(){var o=pickO(),u=new URL(o.pic,location.href).href;back.classList.remove('rolling');if((pic.currentSrc||pic.src).replace(/-\d+\.webp/,'')!==u.replace(/-\d+\.webp/,'')){var n=new Image();n.onload=function(){if(pickO()===o){pic.removeAttribute('srcset');pic.src=u}};n.src=u}
        if(!o.film||calm||thrifty){reel.pause();return}if(reel.dataset.on!==o.film+o.at){reel.dataset.on=o.film+o.at;reel.src=o.film;reel.addEventListener('loadedmetadata',function(){reel.currentTime=+o.at},{once:true})}run5();if(!reel.paused&&reel.readyState>2)back.classList.add('rolling')};
    reel.addEventListener('playing',function(){if(pickO().film)setTimeout(function(){back.classList.add('rolling')},120)});films.push(run5);document.addEventListener('visibilitychange',run5);
    if(window.IntersectionObserver)new IntersectionObserver(function(e){there=e[e.length-1].isIntersecting;run5()}).observe(back);
    var count=function(){var n=+sg.value||0,ok=0;boats.forEach(function(b){var y=n&&n<=+b.dataset.cap;b.classList.toggle('no',!y);if(y)ok++});
      word.textContent=!n?'Tell us how many guests':ok===3?'All three boats fit '+n+' guests':ok===2?'Two boats fit '+n+' guests':ok===1?'One boat fits '+n+' guests':'More than 620 guests? Please call us'};
    var sd=$('#s-d'),sv=$('.s-v',say),when=function(){var x=sd.valueAsDate;sv.textContent=x?x.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}):'a date to choose'};
    sv.hidden=false;sd.addEventListener('input',when);sd.addEventListener('change',when);addEventListener('pageshow',when);when();
    so.addEventListener('change',scene5);sg.addEventListener('input',count);var both=function(){scene5();count()};addEventListener('pageshow',both);both();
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
  /* Home 6: the piers on a brass dial. It follows the page until someone takes hold of it */
  var dl=$('.dial');
  if(dl){
    var ul=$('ul',dl),pl=all('li',ul),lamp=all('.lamp',dl),ship=$('.ship',dl),go6=$('.go6',dl),nm=$('.name6',dl),N=pl.length,held=false,on6=null,
      set6=function(n){if(n===on6)return;on6=n;var f=(n%N+N)%N,a=$('a',pl[f]),c=lamp[f];ul.style.setProperty('--at',n);pl.forEach(function(l,i){l.classList.toggle('here',i===f)});nm.textContent=pl[f].dataset.n;go6.href=a.href;go6.textContent='Directions and landmarks';ship.style.transform='translate('+c.getAttribute('cx')+'px,'+c.getAttribute('cy')+'px)'},
      near6=function(i){held=true;var f=(on6%N+N)%N,d=((i-f+N+N/2)%N)-N/2;set6(on6+d)};
    dl.classList.add('dialled');$('.read6',dl).hidden=false;set6(0);
    $('.read6 .spin',dl).addEventListener('click',function(e){var b=e.target.closest('button');if(b){held=true;set6(on6+ +b.dataset.d)}});
    pl.forEach(function(l,i){l.addEventListener('click',function(e){if(!l.classList.contains('here')){e.preventDefault();near6(i)}});l.addEventListener('focusin',function(e){if(e.target.matches(':focus-visible')){near6(i);dl.scrollLeft=dl.scrollTop=0}})});
    lamp.forEach(function(c,i){c.addEventListener('click',function(){near6(i)})});
    if(!calm)onFrame(function(){if(held)return;var r=dl.getBoundingClientRect(),t=(innerHeight*.72-r.top)/(innerHeight*.72);set6(Math.round(clamp(t,0,1)*(N-1)))});
  }
  /* Home 6: the covers of the portholes swing up as the reviews come into view */
  var hat=all('.hatch');
  if(hat.length&&!calm)onFrame(function(){hat.forEach(function(h){var r=h.getBoundingClientRect(),t=clamp((innerHeight*.86-r.top-r.height*.3)/(innerHeight*.42),0,1);h.style.setProperty('--open',(t*t*(3-2*t)).toFixed(3))})});
})();
