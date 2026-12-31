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

  /* Home 4: a picture comes in like the tide. Its edge is a bend of the river, with a line of light blue ahead of it */
  function tide(pic,foam,ms,done){
    var b=pic.getBoundingClientRect(),w=b.width,h=b.height,t0=0,dead=false,
      edge=function(k,x){var a=w*.13*Math.sin(Math.PI*k)+w*.03,s=function(f){return (x+a*f).toFixed(1)};return 'path("M-60 -2H'+s(.9)+'C'+s(1.5)+' '+(h*.2).toFixed(1)+' '+s(-1.7)+' '+(h*.32).toFixed(1)+' '+s(-.6)+' '+(h*.55).toFixed(1)+'S'+s(1.1)+' '+(h*.86).toFixed(1)+' '+s(-.2)+' '+(h+2).toFixed(1)+'H-60Z")'},
      step=function(t){if(dead)return;t0=t0||t;var k=clamp((t-t0)/ms,0,1),e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,x=-w*.2+w*1.4*e;pic.style.clipPath=edge(k,x);foam.style.clipPath=edge(k,x+w*.028*Math.sin(Math.PI*k));if(k<1)requestAnimationFrame(step);else{pic.style.clipPath='';foam.style.visibility='hidden';if(done)done()}};
    pic.style.clipPath='inset(0 100% 0 0)';foam.style.clipPath='inset(0 100% 0 0)';foam.style.visibility='visible';requestAnimationFrame(step);return function(){dead=true;pic.style.clipPath=''}
  }

  /* Home 4: the header is clear while it lies over the film. The film comes in with the tide, and a boat sails the course of the Thames past ten landmarks */
  var hero4=$('.hero4');
  if(hero4){
    var B4=document.body,stage4=$('.stage4',hero4),run4=$('.run4',hero4),way4=$('.way4',run4),stops=all('li',run4),tales4=all('.tales>li',hero4),boat4=$('.boat4',run4),ship4=$('img',boat4),bed4=[],L4=way4.getTotalLength(),at4=0,goal4=null,open4=-1,now4=-1,seen4=true,last4=0,over4=false,lean4=0,big4=matchMedia('(min-width:62rem)');
    onFrame(function(){B4.classList.toggle('clear4',hero4.getBoundingClientRect().top+stage4.offsetHeight>90)});
    for(var b4=0;b4<=L4;b4+=5){var q4=way4.getPointAtLength(b4);bed4.push([q4.x,q4.y])}hero4.classList.add('live4');
    var spot4=stops.map(function(s,i){var x=parseFloat(s.style.getPropertyValue('--x'))*14.4,y=parseFloat(s.style.getPropertyValue('--y'))*3,best=0,m=1e9;for(var l=0;l<=L4;l+=4){var p=way4.getPointAtLength(l),d=(p.x-x)*(p.x-x)+(p.y-y)*(p.y-y);if(d<m){m=d;best=l}}tales4[i].style.setProperty('--x',s.style.getPropertyValue('--x'));tales4[i].style.setProperty('--y',s.style.getPropertyValue('--y'));return best}),
      put4=function(){var p=way4.getPointAtLength(at4);boat4.style.left=p.x/14.4+'%';boat4.style.top=p.y/3+'%';boat4.style.opacity=clamp(Math.min(at4,L4-at4)/30,0,1);var n=way4.getPointAtLength(Math.min(L4,at4+14)),m=way4.getPointAtLength(Math.max(0,at4-14)),a=Math.atan2((n.y-m.y)*run4.offsetHeight/300,Math.max(6,(n.x-m.x)*run4.offsetWidth/1440))*57.3;lean4+=(clamp(a*.3,-9,9)-lean4)*.12;boat4.style.rotate=lean4.toFixed(2)+'deg';way4.setAttribute('d','M'+bed4.slice(0,Math.floor(at4/5)+1).concat([[p.x,p.y]]).map(function(b){return b[0].toFixed(1)+' '+b[1].toFixed(1)}).join('L'))},
      show4=function(i){if(i===now4)return;now4=i;stops.forEach(function(s,n){s.classList.toggle('on',n===i)});tales4.forEach(function(s,n){s.classList.toggle('on',n===i)})},
      close4=function(back){if(open4<0)return;tales4[open4].classList.remove('open');if(back)$('a',stops[open4]).focus({preventScroll:true});open4=-1;goal4=null},
      pick4=function(i,full){if(open4>=0&&open4!==i)close4();goal4=spot4[i];if(calm||halted){at4=goal4;put4()}show4(i);if(full){open4=i;tales4[i].classList.add('open')}},
      sail4=function(t){requestAnimationFrame(sail4);var d=Math.min(60,t-last4);last4=t;if(!seen4||halted||document.hidden)return;if(goal4!==null){at4+=(goal4-at4)*Math.min(1,d*.006);put4();return}if(over4)return;at4+=d*L4/70000;if(at4>L4)at4=0;put4();var n=-1;spot4.forEach(function(s,i){if(at4>s-L4*.012&&at4<s+L4*.05)n=i});show4(n)};
    at4=calm?spot4[5]:spot4[0]-L4*.05;put4();if(calm)show4(5);
    stops.forEach(function(s,i){var a=$('a',s);a.addEventListener('click',function(e){if(!big4.matches)return;e.preventDefault();if(open4===i){close4();return}pick4(i,true);var x=$('.shut4',tales4[i]);x.focus({preventScroll:true})});a.addEventListener('pointerenter',function(){if(open4<0)pick4(i)});a.addEventListener('pointerleave',function(){if(open4<0)goal4=null})});
    tales4.forEach(function(l){var x=document.createElement('button');x.type='button';x.className='shut4';x.setAttribute('aria-label','Close '+$('h3',l).textContent);x.innerHTML='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';x.addEventListener('click',function(){close4(true)});l.append(x)});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')close4(true)});document.addEventListener('pointerdown',function(e){if(open4>=0&&!e.target.closest('.tales,.run4'))close4()});
    if(window.IntersectionObserver)new IntersectionObserver(function(e){seen4=e[e.length-1].isIntersecting}).observe(run4);
    if(!calm){requestAnimationFrame(sail4);var film4=$('.film4',stage4),im4=$('img',film4),come4=function(){tide(film4,$('.foam4',stage4),1700)};if(scrollY<innerHeight/2){if(im4.complete)come4();else{film4.style.clipPath='inset(0 100% 0 0)';im4.addEventListener('load',come4,{once:true});im4.addEventListener('error',function(){film4.style.clipPath=''},{once:true})}}}
  }

  /* Home 4: six occasions. The picture follows the one that is pointed at, and moves on by itself until then */
  var six4=$('.six4 ul');
  if(six4){
    var occ4=all('li',six4),foam6=document.createElement('li'),cur6=0,z6=1,stop6=null,mine=false,in6=false;foam6.className='foam4';foam6.setAttribute('role','presentation');foam6.setAttribute('aria-hidden','true');six4.append(foam6);six4.classList.add('live');six4.closest('section').insertAdjacentHTML('beforeend','<svg class="bank6" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="land" d="M-2 -1H72C118 17 100 34 58 48S2 78 52 101H-2Z"/><path class="rim" d="M72 -1C118 17 100 34 58 48S2 78 52 101"/></svg>');
    var turn6=function(i){if(i===cur6)return;if(stop6)stop6();occ4[cur6].classList.remove('on');cur6=i;var l=occ4[i],p=$('.ph',l);l.classList.add('on');z6+=2;foam6.style.zIndex=z6-1;p.style.zIndex=z6;if(z6>990){z6=3;occ4.forEach(function(o){$('.ph',o).style.zIndex=0});p.style.zIndex=3}stop6=calm||innerWidth<992?null:tide(p,foam6,900)};
    occ4[0].classList.add('on');$('.ph',occ4[0]).style.zIndex=1;
    occ4.forEach(function(l,i){var a=$('h3 a',l);a.addEventListener('pointerenter',function(){mine=true;turn6(i)});a.addEventListener('focus',function(){mine=true;turn6(i)})});six4.addEventListener('pointerleave',function(){mine=false});
    if(window.IntersectionObserver)new IntersectionObserver(function(e){in6=e[e.length-1].isIntersecting},{threshold:.4}).observe(six4);
    if(!calm)setInterval(function(){if(in6&&!mine&&!halted&&!document.hidden&&innerWidth>=992)turn6((cur6+1)%6)},3600);
  }

  /* Home 4: one boat at a time on the river. The boat that is there sails away, the next one comes in */
  var dock4=$('.dock4');
  if(dock4){
    var fleet4=dock4.closest('section'),ships4=all('.moor4',dock4),keys4=all('.pick4 button',fleet4),sail5=0,rest4=true,in4=false,due4=0,x4=null,
      moor=function(i){i=(i+ships4.length)%ships4.length;keys4.forEach(function(k,n){k.setAttribute('aria-pressed',n===i)});if(i===sail5&&ships4[i].classList.contains('on'))return;
        ships4.forEach(function(l,n){l.inert=n!==i;if(n!==i&&l.classList.contains('on')){l.classList.remove('on');l.classList.add('gone');clearTimeout(l.t4);l.t4=setTimeout(function(){l.classList.remove('gone');var p=$('.rooms4 [aria-pressed=true]',l);if(p)p.click()},calm?0:1250)}});
        var l=ships4[i];clearTimeout(l.t4);l.classList.remove('gone');l.offsetWidth;l.classList.add('on');sail5=i;due4=performance.now()+7500};
    dock4.classList.add('live');$('.pick4',fleet4).hidden=false;all('.hull4 img',dock4).forEach(function(i){i.loading='eager'});keys4.forEach(function(k,i){k.setAttribute('aria-pressed',i===0);k.addEventListener('click',function(){rest4=false;moor(i)})});ships4.forEach(function(l){l.inert=true});
    if(calm||!window.IntersectionObserver)moor(0);else new IntersectionObserver(function(e){in4=e[e.length-1].isIntersecting;if(in4&&!ships4[sail5].classList.contains('on'))moor(0)},{threshold:.3}).observe(dock4);
    /* left alone, the fleet passes by; a click, a finger or the keyboard stops that */
    ['pointerdown','focusin'].forEach(function(e){fleet4.addEventListener(e,function(){rest4=false})});dock4.addEventListener('pointermove',function(){due4=performance.now()+7500});
    if(!calm)setInterval(function(){if(rest4&&in4&&!halted&&!document.hidden&&performance.now()>due4)moor(sail5+1)},400);
    dock4.addEventListener('touchstart',function(e){x4=[e.touches[0].clientX,e.touches[0].clientY]},{passive:true});dock4.addEventListener('touchend',function(e){if(!x4)return;var dx=e.changedTouches[0].clientX-x4[0],dy=e.changedTouches[0].clientY-x4[1];x4=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.6)moor(sail5+(dx<0?1:-1))},{passive:true});
  }

  /* Home 4: small pictures of each boat's rooms. One click and the room comes in with the tide, another and the film is back */
  all('.moor4').forEach(function(m){
    var film=$('.hull4',m),rooms=all('.rooms4 li',m),foam=document.createElement('div'),now=null,stop=null,label=function(){rooms.forEach(function(l){$('button',l).setAttribute('aria-pressed',l===now)})};foam.className='foam4';film.after(foam);
    rooms.forEach(function(l){var i=$('img',l),b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Show the room: '+i.alt);b.addEventListener('click',function(){
      if(stop)stop();all('.room4',m).slice(0,-1).forEach(function(r){r.remove()});var old=$('.room4',m),back=now===l;now=back?null:l;label();
      if(back){if(old)old.remove();return}
      var r=document.createElement('div'),big=i.cloneNode();r.className='ph room4';big.sizes='100vw';big.alt='';big.loading='eager';r.append(big);(old||film).after(r);r.after(foam);r.before(foam);
      var go=function(){if(calm){if(old)old.remove();return}stop=tide(r,foam,1100,function(){if(old)old.remove()})};if(!calm)r.style.clipPath='inset(0 100% 0 0)';if(big.complete)go();else{big.addEventListener('load',go,{once:true});big.addEventListener('error',function(){r.remove();now=null;label()},{once:true})}});l.append(b)});label();
  });

  /* Home 4: the map of London. A pier's name, or its light on the map, brings the map to it and stands its picture there. Left alone, the map visits the piers one by one */
  var quay4=$('.quay4');
  if(quay4){
    var land4=$('.land4',quay4),row4=$('.ports4',quay4),names4=all('li',row4),pins4=all('.land4 li',quay4),spot4b=document.createElement('a'),pier4=-1,held4=false,here4=false,wait4=0,until4=0,quiet4=0,slide4=matchMedia('(max-width:62rem)'),
      num=function(l,k){return parseFloat(l.style.getPropertyValue(k))},
      place4=function(){if(pier4<0)return;var a=$('a',pins4[pier4]).getBoundingClientRect(),q=quay4.getBoundingClientRect();spot4b.style.transform='translate('+((a.left+a.right)/2-q.left).toFixed(1)+'px,'+((a.top+a.bottom)/2-q.top).toFixed(1)+'px)'},
      follow4=function(t){place4();if(t<until4)requestAnimationFrame(follow4);else until4=0},
      go4=function(i){
        if(i===pier4)return;pier4=i;names4.forEach(function(l,n){l.classList.toggle('on',n===i)});pins4.forEach(function(l,n){l.classList.toggle('on',n===i)});spot4b.classList.remove('on');
        if(i<0){land4.style.removeProperty('--cx');land4.style.removeProperty('--cy');land4.style.removeProperty('--z');return}
        var x=num(pins4[i],'--x'),y=num(pins4[i],'--y'),z=slide4.matches?1.15:1.45,w=land4.offsetWidth*z,h=land4.offsetHeight*z,ex=quay4.clientWidth*.56/w,ey=quay4.clientHeight*.1/h,side=quay4.clientWidth*(slide4.matches?.2:.34)/w;
        land4.style.setProperty('--z',z);land4.style.setProperty('--cx',clamp(clamp(x,ex,1-ex),x-side,x+side).toFixed(4));land4.style.setProperty('--cy',Math.min(y+(slide4.matches?.03:.05)/z,1-ey).toFixed(4));
        var l=names4[i],pic=new Image(),show=function(){if(pier4!==i)return;spot4b.href=$('a',l).href;spot4b.innerHTML='<span><b></b></span>';$('b',spot4b).textContent=l.textContent;spot4b.firstChild.prepend(pic);place4();spot4b.classList.add('on')};
        pic.alt='';pic.src=l.dataset.pic;setTimeout(function(){if(pic.complete)show();else pic.addEventListener('load',show,{once:true})},calm?0:420);
        var run=until4>0;until4=performance.now()+1700;if(!run)requestAnimationFrame(follow4)},
      free4=function(){held4=false;wait4=performance.now()+2600;setTimeout(function(){if(!held4&&!slide4.matches&&performance.now()>=wait4-60)go4(-1)},2600)},
      mid4b=function(){var c=row4.getBoundingClientRect(),m=c.left+c.width/2,b=0,d=1e9;names4.forEach(function(l,n){var r=l.getBoundingClientRect(),e=Math.abs((r.left+r.right)/2-m);if(e<d){d=e;b=n}});return b};
    spot4b.className='spot4';spot4b.tabIndex=-1;spot4b.setAttribute('aria-hidden','true');quay4.append(spot4b);
    names4.concat(pins4).forEach(function(l,n){var i=n%names4.length,a=$('a',l);
      a.addEventListener('pointerenter',function(e){if(e.pointerType==='touch')return;held4=true;go4(i)});a.addEventListener('pointerleave',function(e){if(e.pointerType!=='touch')free4()});
      a.addEventListener('focus',function(){if(a.matches(':focus-visible')){held4=true;go4(i)}});a.addEventListener('blur',free4)});
    spot4b.addEventListener('pointerenter',function(){held4=true});spot4b.addEventListener('pointerleave',free4);
    /* on a phone the names slide, and the one in the middle is the pier on the map */
    row4.addEventListener('scroll',function(){if(!slide4.matches)return;clearTimeout(quiet4);quiet4=setTimeout(function(){go4(mid4b())},110)},{passive:true});
    ['pointerdown','wheel','touchstart'].forEach(function(e){row4.addEventListener(e,function(){wait4=performance.now()+9000},{passive:true})});
    addEventListener('resize',function(){var i=pier4;if(i<0)return;pier4=-1;go4(i)});
    if(window.IntersectionObserver)new IntersectionObserver(function(e){here4=e[e.length-1].isIntersecting;if(here4){wait4=Math.max(wait4,performance.now()+2600);if(slide4.matches&&pier4<0)go4(mid4b())}},{threshold:.55}).observe(quay4);
    if(!calm)setInterval(function(){if(!here4||held4||halted||document.hidden||performance.now()<wait4)return;wait4=performance.now()+4200;var i=(pier4+1)%names4.length;if(slide4.matches){var l=names4[i];row4.scrollTo({left:l.offsetLeft+l.offsetWidth/2-row4.clientWidth/2-(row4.offsetParent===quay4?0:row4.offsetLeft),behavior:'smooth'})}else go4(i)},300);
  }

  /* Home 4: slow drift of the film in the bend and of the middle column, and pictures that open when they are reached */
  if($('.h4')&&!calm){
    var flow4=$('.flow4'),mid4=all('.kit4 li:nth-child(3n+2)');
    onFrame(function(){var h=innerHeight;if(flow4){var r=flow4.getBoundingClientRect();if(r.top<h&&r.bottom>0)flow4.style.setProperty('--drift',(((r.top+r.height/2)/h-.5)*-14).toFixed(2)+'%')}var k=$('.kit4 ul');if(k){var q=k.getBoundingClientRect();if(q.top<h&&q.bottom>0)mid4.forEach(function(l){l.style.setProperty('--drift',clamp(((q.top+q.height/2)/h-.5)*70,-60,70).toFixed(1)+'px')})}});
    if(window.IntersectionObserver){var io4=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.firstElementChild.classList.add('up');io4.unobserve(e.target)}})},{rootMargin:'0px 0px -12% 0px'});all('.kit4 li,.post4 li:not(:first-child)').forEach(function(l){var p=l.firstElementChild;if(l.getBoundingClientRect().top<innerHeight)return;p.classList.add('veil4');io4.observe(l)})}
  }

  /* rows of cards that slide sideways: the arrows move one card */
  all('.sights').forEach(function(s){var r=$('.tales',s),p=$('.spin',s);if(!r||!p)return;p.hidden=false;all('button',p).forEach(function(b){b.addEventListener('click',function(){r.scrollBy({left:b.dataset.d*(r.children[1].offsetLeft-r.children[0].offsetLeft),behavior:calm?'instant':'smooth'})})})});

  /* Home 5: pages of landmarks, with a line that shows how far along the river you are */
  var road5=$('.sights5 .tales');
  if(road5){
    var bar5=document.createElement('p'),lm5=all('li',road5),turn5=all('.sights5 .spin button'),line5,num5,
      seen5=function(){return Math.max(1,Math.round(road5.clientWidth/(lm5[1].offsetLeft-lm5[0].offsetLeft)))},
      mark5=function(){var max=road5.scrollWidth-road5.clientWidth,x=road5.scrollLeft,w=road5.clientWidth/road5.scrollWidth,n=seen5(),a=x>=max-2?lm5.length-n+1:Math.round(x/(lm5[1].offsetLeft-lm5[0].offsetLeft))+1;line5.style.setProperty('--w',w*100+'%');line5.style.setProperty('--at',(max>0?x/max:0)*(1/w-1)*100+'%');num5.textContent=(n>1?a+' to '+Math.min(lm5.length,a+n-1):a)+' of '+lm5.length;turn5[0].setAttribute('aria-disabled',x<=2);turn5[1].setAttribute('aria-disabled',x>=max-2)};
    bar5.className='far5';bar5.innerHTML='<i></i><b></b>';line5=bar5.firstChild;num5=bar5.lastChild;road5.after(bar5);road5.addEventListener('scroll',mark5,{passive:true});addEventListener('resize',mark5);mark5();
    turn5.forEach(function(b){b.addEventListener('click',function(e){e.stopImmediatePropagation();var s=lm5[1].offsetLeft-lm5[0].offsetLeft;road5.scrollTo({left:(Math.round(road5.scrollLeft/s)+b.dataset.d*seen5())*s,behavior:calm?'instant':'smooth'})},true)});
  }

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
