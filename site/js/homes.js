/* Behaviour for home page designs 2 to 9. site.js runs first. Every page still works without this file. */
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

  /* Homes 6 to 8: fetch the 3D scenes once the page is readable. Skipped on data saver and very slow connections */
  if(!thrifty&&/\bh[6-8]\b/.test(document.body.className)&&window.WebGL2RenderingContext){var me=document.currentScript,sc=document.createElement('script');sc.src=me.src.replace(/homes\.js.*$/,'scenes.js?v='+me.dataset.scenes);sc.async=true;document.body.append(sc)}


  /* Home 9: the smallest boat that holds the guests opens wide; pointing at another opens that one instead */
  var b9=$('.best9');
  if(b9){
    var n9=$('#fg'),st9=$('#fs'),bo9=all('.boat',b9),wide=function(k){b9.dataset.wide=k+1},best=function(){var k=0;bo9.forEach(function(b,i){if(+n9.value<=+b.dataset.caps.split(',')[st9.value])k=i});wide(k)};
    [n9,st9].forEach(function(e){e.addEventListener('input',best)});addEventListener('pageshow',best);best();
    bo9.forEach(function(b,i){b.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')wide(i)});b.addEventListener('focusin',function(){wide(i)})});
    b9.addEventListener('pointerleave',best);b9.addEventListener('focusout',best);
  }

  /* Home 9: pointing at a landmark, tapping it or reaching it with the keyboard opens its photo and text; with a mouse, a click on the open one goes to its pier page */
  var bd=$('.board9');
  if(bd){
    var route=$('.water',bd),mark=$('.mark',bd),len=route.getTotalLength(),row=$('.piers9',bd),chart=$('.chart9',bd),busy=0,at=0,run=0,want='',stops={};
    all('.map9 [data-p]',bd).forEach(function(a){
      var id=a.dataset.p,c=$('.dot',a),x=+c.getAttribute('cx'),y=+c.getAttribute('cy'),best=1e9,s=0;
      for(var i=0;i<=400;i++){var q=route.getPointAtLength(len*i/400),d=Math.hypot(q.x-x,q.y-y);if(d<best){best=d;s=len*i/400}}
      stops[id]={a:a,s:s,x:x,y:y};
      a.addEventListener('pointerenter',function(e){if(e.pointerType!=='touch')pick(id)});
      a.addEventListener('focus',function(){if(a.matches(':focus-visible'))pick(id)});
      a.addEventListener('click',function(e){
        if(swipe()){e.preventDefault();busy=performance.now()+900;pick(id);var li=$('.piers9 [data-p="'+id+'"]',bd);row.scrollTo({left:li.offsetLeft-$('li',row).offsetLeft,behavior:calm?'auto':'smooth'})}
        else if(want!==id){e.preventDefault();pick(id)}
      });
    });
    /* small screens: the map and the photos are two rows to swipe, and each follows the other */
    var swipe=function(){return getComputedStyle(row).display==='flex'},
    near=function(){var L=all('li',row),x=row.getBoundingClientRect().left+20,b=null,m=1e9;if(row.scrollLeft+row.clientWidth>row.scrollWidth-4)return L[L.length-1];L.forEach(function(l){var d=Math.abs(l.getBoundingClientRect().left-x);if(d<m){m=d;b=l}});return b},
    centre=function(id,now){var r=chart.getBoundingClientRect(),d=$('.disc',stops[id].a).getBoundingClientRect();if(chart.scrollWidth>chart.clientWidth+4)chart.scrollTo({left:chart.scrollLeft+d.left+d.width/2-r.left-r.width/2,behavior:now||calm?'auto':'smooth'})},
    put=function(x,y){mark.setAttribute('cx',x);mark.setAttribute('cy',y)},
    pick=function(id,now){
      var t=stops[id],li=$('.piers9 [data-p="'+id+'"]',bd),old=$('.piers9 .on',bd);if(!t||!li)return;
      if(old!==li){
        // keep the old photo up until the new one has arrived
        var im=$('img',li),swap=function(){if(want!==id)return;old=$('.piers9 .on',bd);if(old===li)return;all('.was',bd).forEach(function(e){e.classList.remove('was')});old.classList.remove('on');old.classList.add('was');li.classList.remove('was');li.classList.add('on')};
        want=id;im.loading='eager';if(im.complete&&im.naturalWidth||!im.decode)swap();else im.decode().then(swap,swap);
      }else want=id;
      for(var k in stops)stops[k].a.classList.toggle('on',k===id);
      centre(id,now);
      var from=at,me=++run,t0=performance.now();
      if(now||calm){at=t.s;put(t.x,t.y);return}
      requestAnimationFrame(function step(n){if(me!==run)return;var u=clamp((n-t0)/700,0,1),e=1-Math.pow(1-u,4);at=from+(t.s-from)*e;if(u<1){var q=route.getPointAtLength(at);put(q.x,q.y);requestAnimationFrame(step)}else put(t.x,t.y)});
    };
    mark.removeAttribute('hidden');setTimeout(function(){row.classList.add('js9')},0);pick($('.on',row).dataset.p,true);
    if(swipe())row.scrollLeft=$('.on',row).offsetLeft-$('li',row).offsetLeft;
    row.addEventListener('scroll',function(){if(swipe()&&performance.now()>busy){var l=near();if(l&&l.dataset.p!==want)pick(l.dataset.p)}},{passive:true});
  }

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

  /* Home 4: the scroll flies through TLC's photos, which float at different depths, and ends in a film that fills the screen */
  var fly4=$('.fly4');
  if(fly4&&real&&!calm){
    var deep4=$('.deep4',fly4),fl4=all('.fl4',deep4).map(function(e){return{e:e,z:+e.dataset.z,far:e.classList.contains('in4')?[1000,420]:[3500,1500]}}),goal4=$('.arrive4',deep4),mid4=$('.mid4',fly4),over4=$('.over4',fly4),mx=0,my=0,lx=0,ly=0,lean4=0,END4=3700,
      fade4=function(e,o){e.style.opacity=o.toFixed(3);e.style.visibility=o<.01?'hidden':'visible'},
      draw4=function(){var r=fly4.getBoundingClientRect();if(r.bottom<-50)return;var p=clamp((78-r.top)/(r.height-innerHeight),0,1),t=clamp(p/.74,0,1),cam=END4*(1-Math.pow(1-t,1.35)),calm4=1-t;
        deep4.style.transform='rotateX('+(ly*-3.2*calm4).toFixed(3)+'deg) rotateY('+(lx*4.5*calm4).toFixed(3)+'deg) translateZ('+cam.toFixed(1)+'px)';
        fl4.forEach(function(f){var d=f.z+cam;fade4(f.e,clamp((d+f.far[0])/f.far[1],0,1)*clamp((530-d)/280,0,1))});
        fade4(goal4,clamp((cam-END4+2000)/350,0,1));fade4(mid4,1-clamp((p-.015)/.055,0,1));mid4.style.transform='scale('+(1+p*1.5).toFixed(3)+')';fade4(over4,clamp((p-.72)/.08,0,1));over4.style.transform='translateY('+(40*(1-clamp((p-.72)/.1,0,1))).toFixed(1)+'px)'},
      ease4=function(){lean4=0;lx+=(mx-lx)*.07;ly+=(my-ly)*.07;draw4();if(Math.abs(mx-lx)+Math.abs(my-ly)>.004&&!halted)lean4=requestAnimationFrame(ease4)};
    onFrame(draw4);if(matchMedia('(hover:hover)').matches)fly4.addEventListener('pointermove',function(e){if(halted)return;mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1;if(!lean4)lean4=requestAnimationFrame(ease4)});
  }

  /* Home 4: each event card settles under the next one */
  var pile4=$('.pile4 ul');
  if(pile4&&!calm){
    var cards4=all('li',pile4),tops4=function(i){var y=pile4.getBoundingClientRect().top+scrollY;for(var k=0;k<i;k++)y+=cards4[k].offsetHeight+parseFloat(getComputedStyle(cards4[k]).marginBottom)+20;return y},
      sink4=onFrame(function(){if(innerWidth<992){cards4.forEach(function(c){c.style.transform=''});return}cards4.forEach(function(c,i){var n=cards4[i+1];if(!n)return;var a=c.getBoundingClientRect(),q=clamp(1-(n.getBoundingClientRect().top-a.top-18)/c.offsetHeight,0,1);c.style.transform='scale('+(1-.05*q).toFixed(4)+')'})});
    cards4.forEach(function(c,i){c.addEventListener('focusin',function(e){if(innerWidth<992||!e.target.matches(':focus-visible'))return;scrollTo({top:tops4(i)-parseFloat(getComputedStyle(c).top),behavior:'instant'});sink4()})});
  }

  /* Home 4: the film beside the boats changes to the boat being read */
  var dock4=$('.dock4');
  if(dock4){
    var reels4=all('.reel4 .ph',dock4),names4=all('li',dock4),boat4=-1;dock4.classList.add('live');
    onFrame(function(){var m=innerWidth<992?innerHeight*.72:innerHeight*.55,n=0;names4.forEach(function(l,i){if(l.getBoundingClientRect().top<m)n=i});if(n===boat4)return;reels4.forEach(function(r,i){r.classList.toggle('was',i===boat4);r.classList.toggle('on',i===n)});boat4=n});
  }

  /* Home 4: ten landmarks, one open at a time */
  var fan4=$('.fan4 .tales');
  if(fan4){
    var folds=all('li',fan4),unfold=function(n){folds.forEach(function(l,i){l.classList.toggle('on',i===n)})};fan4.classList.add('live');
    folds.forEach(function(l,i){var b=document.createElement('button'),s=document.createElement('span');b.type='button';b.className='open4';s.textContent=$('h3',l).textContent;b.append(s);b.addEventListener('click',function(){unfold(i);var a=$('.go a',l)||$('h3',l);if(a.tagName==='H3')a.tabIndex=-1;a.focus({preventScroll:true})});l.append(b)});unfold(5);
  }

  /* rows of cards that slide sideways: the arrows move one card */
  all('.sights').forEach(function(s){var r=$('.tales',s),p=$('.spin',s);if(!r||!p)return;p.hidden=false;all('button',p).forEach(function(b){b.addEventListener('click',function(){r.scrollBy({left:b.dataset.d*(r.children[1].offsetLeft-r.children[0].offsetLeft),behavior:calm?'instant':'smooth'})})})});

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
