(function(){
  var $=function(s,r){return (r||document).querySelector(s)},all=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  /* This page's address within the site ("/fleet/"), the same on a server and when the file is opened from disk */
  var root=document.currentScript.src.replace(/js\/site\.js.*$/,''),local=location.protocol==='file:';
  var here=local?'/'+location.href.split(/[?#]/)[0].slice(root.length).replace(/index\.html$/,''):location.pathname;
  if(local){   /* a browser does not open index.html for a folder on disk, so name it */
    all('a[href],form[action]').forEach(function(e){
      var k=e.tagName==='FORM'?'action':'href',v=e.getAttribute(k);
      if(e.dataset.old!==undefined){e.removeAttribute(k);return}   /* redirects only exist on the server */
      if(/^([a-z]+:|#|\/\/)/i.test(v))return;
      var m=/^([^?#]*)(.*)$/.exec(v),p=m[1].charAt(0)==='/'?root+m[1].slice(1):m[1];
      e.setAttribute(k,p.replace(/\/$/,'/index.html')+m[2]);
    });
    all('iframe[src*="youtube.com/embed/"]').forEach(function(i){   /* YouTube refuses to play inside a file opened from disk: show its picture and a link */
      var id=/embed\/([^?]+)/.exec(i.src)[1],l=document.createElement('a');l.className='film';l.href='https://www.youtube.com/watch?v='+id;l.target='_blank';l.rel='noopener';
      l.innerHTML='<img alt="" src="https://i.ytimg.com/vi/'+id+'/hqdefault.jpg"><span class="btn">Watch on YouTube</span>';i.replaceWith(l)});
  }
  var mb=$('.menu-btn'),nav=$('.nav');
  if(mb)mb.addEventListener('click',function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)});

  /* Enquiry source: remembered for this visit only, written into the form's hidden fields */
  var KEY='tlc_source',src={};
  try{src=JSON.parse(sessionStorage.getItem(KEY)||'{}')}catch(e){}
  var q=new URLSearchParams(location.search);
  if(!src.landing_page){
    src.landing_page=here;
    var ext='';try{if(document.referrer&&new URL(document.referrer).host!==location.host)ext=document.referrer}catch(e){}
    src.referrer=ext;
    ['utm_source','utm_medium','utm_campaign','utm_term','utm_content','gclid'].forEach(function(k){if(q.get(k))src[k]=q.get(k)});
  }
  /* no past dates */
  var now=new Date(),iso=new Date(now-now.getTimezoneOffset()*6e4).toISOString().slice(0,10);
  all('input[type=date]').forEach(function(i){i.min=iso});
  if(here!=='/contact/')src.enquiry_page=here;
  try{sessionStorage.setItem(KEY,JSON.stringify(src))}catch(e){}

  var f=$('#enquiry');
  if(f){
    all('input[type=hidden]',f).forEach(function(i){i.value=src[i.name]||''});
    all('[data-from]',f).forEach(function(i){var v=q.get(i.dataset.from);if(v)i.value=v});   /* carried over from the enquiry starter */
    f.addEventListener('submit',function(e){
      e.preventDefault();
      window.dataLayer=window.dataLayer||[];
      window.dataLayer.push({event:'enquiry_submitted',enquiry_page:src.enquiry_page||'',landing_page:src.landing_page||''});
      var box=$('#sent'),dl=$('dl',box);dl.textContent='';
      all('input[type=hidden]',f).forEach(function(i){var t=document.createElement('dt'),d=document.createElement('dd');t.textContent=i.dataset.label;d.textContent=i.value||'None';dl.append(t,d)});
      f.hidden=true;box.hidden=false;box.focus();
    });
  }

  all('[data-tour]').forEach(function(b){b.addEventListener('click',function(){
    var d=document.createElement('div');d.className='embed';var i=document.createElement('iframe');
    i.src=b.dataset.tour;i.title=b.dataset.title;i.allowFullscreen=true;d.append(i);b.replaceWith(d)})});

  var shots=all('.gallery button'),more=$('.all');
  if(more)more.addEventListener('click',function(){shots[0].click()});
  if(shots.length){
    var dlg=document.createElement('dialog');dlg.className='view';dlg.setAttribute('aria-label','Photo');
    dlg.innerHTML='<img alt=""><div class="bar"><button class="btn" data-d="-1">Previous</button><button class="btn" data-d="1">Next</button><button class="btn" data-d="0">Close</button></div>';
    document.body.append(dlg);var at=0,show=function(n){at=(n+shots.length)%shots.length;var s=$('img',shots[at]);$('img',dlg).src=s.src;$('img',dlg).alt=s.alt};
    shots.forEach(function(b,n){b.addEventListener('click',function(){show(n);dlg.showModal()})});
    dlg.addEventListener('click',function(e){var d=e.target.dataset.d;if(d==='0'||e.target===dlg)dlg.close();else if(d)show(at+ +d)});
    dlg.addEventListener('keydown',function(e){if(e.key==='ArrowRight')show(at+1);if(e.key==='ArrowLeft')show(at-1)});
  }

  /* moving banner: a film (loads after the photo, plays only while on screen) or a photo swinging in 3D. Both can be paused */
  var fh=$('.film-hero'),lean=fh||$('.post-head:has(.turn)'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(fh){
    var vid=$('video',fh),pb=$('.reel-btn',fh),
      label=function(on){pb.classList.toggle('on',on);pb.setAttribute('aria-label',(on?'Pause':'Play')+' the background '+pb.dataset.what)};
    if(vid){
      var caps=all('.seen a',fh),net=navigator.connection||{},off=calm||net.saveData||/2g/.test(net.effectiveType||''),seenNow=true,
        go=function(){if(!vid.src){vid.src=vid.dataset.src;if(+vid.dataset.start)vid.addEventListener('loadedmetadata',function(){vid.currentTime=+vid.dataset.start},{once:true})}var p=vid.play();if(p)p.catch(function(){})},
        sync=function(){if(!off&&seenNow&&!document.hidden)go();else vid.pause()};
      pb.hidden=false;
      vid.addEventListener('playing',function(){fh.classList.add('rolling','open')});
      vid.addEventListener('play',function(){label(true)});vid.addEventListener('pause',function(){label(false)});
      vid.addEventListener('timeupdate',function(){caps.forEach(function(a){a.hidden=!(vid.currentTime>=+a.dataset.in&&vid.currentTime<+a.dataset.out)})});
      pb.addEventListener('click',function(){off=!vid.paused;sync()});
      document.addEventListener('visibilitychange',sync);
      if(window.IntersectionObserver)new IntersectionObserver(function(e){seenNow=e[e.length-1].isIntersecting;sync()}).observe(fh);else sync();
    }else if(!calm){
      pb.hidden=false;label(true);
      pb.addEventListener('click',function(){label(!fh.classList.toggle('still'))});
    }
  }
  /* depth: the picture turns a little towards the pointer, the words stay still */
  if(lean&&!calm&&matchMedia('(hover:hover) and (pointer:fine)').matches){
    var set=function(x,y){lean.style.setProperty('--x',x);lean.style.setProperty('--y',y)};
    lean.addEventListener('pointermove',function(e){var r=lean.getBoundingClientRect();set(((e.clientX-r.left)/r.width-.5).toFixed(3),((e.clientY-r.top)/r.height-.5).toFixed(3))});
    lean.addEventListener('pointerleave',function(){set(0,0)});
  }

  /* enquiry starter: a date people can read, and buttons for the guest number */
  all('.planner').forEach(function(p){
    var d=$('[type=date]',p),v=$('.pl-v',p),n=$('[type=number]',p),st=$('.pl-s',p),
      say=function(x,m){v.textContent=x.toLocaleDateString('en-GB',{day:'numeric',month:m,year:'numeric',timeZone:'UTC'})},
      fit=function(){var x=d.valueAsDate;if(x){say(x,'long');if(v.clientWidth&&v.scrollWidth>v.clientWidth)say(x,'short')}},   /* short month where the cell is narrow */
      show=function(){var x=d.valueAsDate;if(x)fit();else v.textContent='Choose a date';v.classList.toggle('set',!!x)};
    d.addEventListener('blur',function(){setTimeout(fit)});addEventListener('resize',fit);if(document.fonts)document.fonts.ready.then(fit);
    v.hidden=st.hidden=false;show();d.addEventListener('input',show);d.addEventListener('change',show);addEventListener('pageshow',show);
    st.addEventListener('click',function(e){var k=+e.target.dataset.n;if(!k)return;var c=+n.value;n.value=c?Math.min(620,Math.max(10,c+k)):50});
  });

  /* back-to-top arrow: appears once the banner has scrolled away, hides as soon as the banner is back */
  var jump=$('.to-top'),ban=$('main > section');
  if(jump&&ban){
    var aim=function(){
      jump.hidden=scrollY<80||ban.getBoundingClientRect().bottom>$('.top').getBoundingClientRect().bottom;
      if(jump.hidden)return;
      var r=jump.getBoundingClientRect(),y=r.top+r.height/2;   /* step aside while it would cover a form */
      jump.classList.toggle('away',[r.left,r.left+r.width/2].some(function(x){return document.elementsFromPoint(x,y).some(function(e){return e.closest('form')})}))};
    jump.addEventListener('click',function(){scrollTo(0,0)});
    addEventListener('scroll',aim,{passive:true});addEventListener('resize',aim);addEventListener('load',aim);aim();
  }

  /* guest finder: which boats suit this number of guests */
  var fin=$('.finder');
  if(fin){
    var g=$('#fg'),st=$('#fs'),out=$('output',fin),boats=all('.boat');fin.hidden=false;
    var run=function(){var n=+g.value,word=st.value==='0'?'':', '+st.options[st.selectedIndex].text.toLowerCase();out.textContent=n;g.style.setProperty('--at',(n-g.min)/(g.max-g.min)*100+'%');
      boats.forEach(function(b){var c=+b.dataset.caps.split(',')[st.value],ok=n<=c,p=$('.fit',b);p.hidden=false;b.classList.toggle('no',!ok);p.textContent=ok?'Fits '+n+' guests'+word:'Holds up to '+c+' guests'+word})};
    g.addEventListener('input',run);st.addEventListener('change',run);run();
  }

  var rows=all('#plan tbody tr'),sel=all('.filters select');
  sel.forEach(function(s){s.addEventListener('change',function(){var n=0;rows.forEach(function(r){var ok=sel.every(function(x){return !x.value||r.dataset[x.name]===x.value});r.hidden=!ok;if(ok)n++});$('#count').textContent=n+' pages'})});
})();
