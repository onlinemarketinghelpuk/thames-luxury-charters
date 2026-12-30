/* Behaviour for home page designs 2 to 9. site.js runs first. Every page still works without this file. */
(function(){
  var $=function(s,r){return (r||document).querySelector(s)},all=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var calm=matchMedia('(prefers-reduced-motion:reduce)').matches,net=navigator.connection||{},thrifty=net.saveData||/2g/.test(net.effectiveType||'');
  var clamp=function(n,a,b){return Math.min(b,Math.max(a,n))};
  function start(v){if(!v.src){v.src=v.dataset.src;if(+v.dataset.start)v.addEventListener('loadedmetadata',function(){v.currentTime=+v.dataset.start},{once:true})}var p=v.play();if(p)p.catch(function(){})}
  function onFrame(fn){var q=false,run=function(){q=false;fn()};var ask=function(){if(!q){q=true;requestAnimationFrame(run)}};addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);addEventListener('load',ask);ask();return ask}

  /* Home 2: its sections sit inside the voyage, where site.js does not look for a banner, so the back-to-top arrow is set up here */
  var up=$('.to-top'),first=$('.v-hero');
  if(up&&first&&!$('main > section')){
    up.addEventListener('click',function(){scrollTo(0,0)});
    onFrame(function(){up.hidden=first.getBoundingClientRect().bottom>$('.top').getBoundingClientRect().bottom;if(up.hidden)return;
      var r=up.getBoundingClientRect(),y=r.top+r.height/2;up.classList.toggle('away',[r.left,r.left+r.width/2].some(function(x){return document.elementsFromPoint(x,y).some(function(e){return e.closest('form')})}))});
  }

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

  /* all but Homes 6 and 9: fetch the 3D scenes once the page is readable. Skipped on data saver and very slow connections */
  if(!thrifty&&/\bh[2-578]\b/.test(document.body.className)&&window.WebGL2RenderingContext){var me=document.currentScript,sc=document.createElement('script');sc.src=me.src.replace(/homes\.js.*$/,'scenes.js?v='+me.dataset.scenes);sc.async=true;document.body.append(sc)}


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
