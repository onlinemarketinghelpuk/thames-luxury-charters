// Home 7: Waterline. The page keeps the classic order of Home 1, and every section plays with the surface of the river.
import {T,C,Bag,view,all,$,clamp,lerp,ease,damp,step,calm,slim,pointer,water,wake,light,paint,rng,backdrop,glowSprite} from './kit.js';
import {boat} from './boats.js';import {keel,props} from './under.js';import {towerBridge} from './london.js';import {track} from './fx.js';import {tilt} from './tilt.js';
const NOISE=`float h1(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float caus(vec2 p,float t){float a=0.;for(int i=0;i<3;i++){p+=vec2(sin(p.y*1.3+t*.7),cos(p.x*1.1-t*.6))*.55;a+=pow(1.-abs(sin(p.x*1.7+p.y)*cos(p.y*1.5-p.x*.7)),5.);p*=1.45;}return a*.4;}`;
const full=k=>{const g=boat(k),m=keel(k).mesh(g.mat,false);g.add(m);g.under=m;const p=props(k,g.mat);g.add(p);g.spin=p.spin;return g};
// the surface as the lens cuts it. The same sum runs in the shader and on the headline
const AMP=.0125,ripple=(x,t)=>AMP*(.5*Math.sin(x*4.6+t*.9)+.32*Math.sin(x*9.7-t*1.25)+.18*Math.sin(x*21+t*1.9));
const dive=el=>view(el,()=>{
  const s=new T.Scene,cam=new T.PerspectiveCamera(24,2,.5,900),haze='#f3e6d8';s.background=backdrop([[0,'#6ea6dc'],[.2,'#9cc5ea'],[.38,'#cfe2f3'],[.5,'#fbeedd'],[1,'#fbeedd']]);s.fog=new T.Fog(haze,90,420);
  light(s,{sky:'#f2f8ff',ground:'#7fa9c9',fill:1.7,power:2.7,sun:'#ffe9c9',from:[-9,12,14],shadow:9,map:1024});
  const w=water(900,600,{deep:'#1f6f98',sky:'#cfe5f3',sun:'#fff3da',fog:[60,320],fogColor:haze,mirror:.8,glitter:.7,scale:.9});w.position.z=-262;s.add(w);
  // London in the morning haze
  const far=new T.Group,b=new Bag,r=rng(23),fm=paint({rough:1});for(let i=0;i<110;i++){const x=(i-55)*4.2+r()*2;if(Math.abs(x-6)<27)continue;const h=3+r()*r()*13,q=2.6+r()*2.6;b.box(q,h,4,[x,h/2,-200-r()*26],['#a9bdd6','#b7c7db','#9fb4d0'][r()*3|0])}
  b.geo(new T.ConeGeometry(5,36,4),'#a3b9d5',{at:[-52,18,-214]}).geo(new T.SphereGeometry(4.4,18,12),'#aabfd8',{at:[84,10,-205],s:[.82,2.3,.82]}).cyl(4,4.2,7,[-96,8,-206],'#a9bdd6',{seg:16}).ball(4.1,[-96,12.5,-206],'#9fb4d0',{seg:16}).cyl(.5,.7,4.5,[-96,18,-206],'#9fb4d0',{seg:8});far.add(b.mesh(fm,false));
  const tb=new T.Group,br=towerBridge(tb,fm);br.open(.5);br.group.position.set(0,0,0);br.group.rotation.set(0,0,0);tb.scale.setScalar(1.02);tb.position.set(6,-1.6,-172);far.add(tb);s.add(far);
  const sun=glowSprite('#ffe2b4',120,.75);sun.position.set(-46,26,-330);s.add(sun);
  for(let i=0;i<9;i++){const c=glowSprite('#ffffff',1,.3);c.material.blending=T.NormalBlending;c.scale.set(70+r()*70,9+r()*9,1);c.position.set((r()-.5)*300,46+r()*46,-340);s.add(c)}
  const g=full('el');g.night(.12);s.add(g);const f=wake(8,1.5);f.u.k.value=.8;g.add(f);
  // a small shoal, only seen below
  const fish=new Bag;fish.geo(new T.SphereGeometry(.16,10,7),'#cfe7ee',{s:[1.7,.62,.34]}).geo(new T.ConeGeometry(.1,.2,4),'#a8cfdb',{at:[-.32,0,0],r:[0,0,-Math.PI/2],s:[1,1,.3]});const N=46,fi=new T.InstancedMesh(fish.geometry(),paint({lift:.25}),N),sd=Array.from({length:N},()=>[r()*6.28,r(),r(),r()]),o=new T.Object3D;fi.frustumCulled=false;s.add(fi);
  // the anchor chain runs down out of the first screen
  const ch=new Bag;for(let i=0;i<64;i++)ch.geo(new T.TorusGeometry(.075,.022,6,12),C.gold,{at:[Math.sin(i*.05)*.35,-i*.115,0],r:[0,i%2?Math.PI/2:0,0],s:[.72,1,1]});const chain=ch.mesh(paint({rough:.35,lift:.12}),false);s.add(chain);
  const rt=new T.WebGLRenderTarget(2,2,{type:T.HalfFloatType,samples:4}),u={t:{value:0},L:{value:.5},asp:{value:2},map:{value:rt.texture},lx:{value:1.2},fin:{value:1},dn:{value:0}};
  const lens=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:u,transparent:true,depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`varying vec2 v;uniform float t,L,asp,lx,dn;uniform sampler2D map;${NOISE}
  void main(){float x=v.x*asp,ln=L+${AMP}*(.5*sin(x*4.6+t*.9)+.32*sin(x*9.7-t*1.25)+.18*sin(x*21.+t*1.9)),d=ln-v.y;if(d<-.004)discard;float dd=d+dn;
   vec3 c=mix(vec3(.045,.27,.42),vec3(.022,.135,.31),smoothstep(0.,.24,dd));c=mix(c,vec3(.016,.022,.095),smoothstep(.14,.66,dd));
   float sx=(x-lx)/(dd+.62),ray=ns(vec2(sx*7.+t*.12,t*.07))*ns(vec2(sx*15.-t*.16,3.+t*.05));ray=smoothstep(.2,.85,ray)*exp(-dd*2.6)*smoothstep(0.,.05,dd);c+=vec3(.34,.74,.80)*ray*(.16+.62*smoothstep(asp*.34,asp*.62,x));
   c+=vec3(.55,.85,.9)*(exp(-d*46.)*(.35+.5*ns(vec2(x*16.+t*.5,d*70.-t*.4)))+exp(-d*11.)*.07);
   vec2 q=vec2(ns(vec2(x*9.,v.y*14.-t*.5)),ns(vec2(x*8.+5.,v.y*12.+t*.4)))-.5;vec4 m=texture2D(map,v+q*vec2(.005,.007));m.rgb/=max(m.a,.001);
   float ca=caus(vec2(x*7.,v.y*9.),t);vec3 k=m.rgb*vec3(.52,.86,.95)*(1.+ca*1.25*exp(-d*7.));c=mix(c,mix(k,c,clamp(.12+d*1.5,0.,.82)),m.a);
   for(int i=0;i<2;i++){float z=float(i),n=26.+z*20.;vec2 p=vec2(x,v.y-t*(.006+z*.004))*n,id=floor(p),fr=fract(p)-.5;float a=h1(id+z*9.);vec2 off=(vec2(h1(id+3.),h1(id+7.))-.5)*.7;c+=vec3(.7,.92,1.)*smoothstep(.09,.0,length(fr-off))*step(.82,a)*.28*(1.-z*.4);}
   float e=smoothstep(-.004,-.0012,d);c=mix(c,vec3(.93,.985,1.),(1.-smoothstep(.0,.0045,abs(d-.0005)))*.85);
   gl_FragColor=vec4(c,e);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`}));lens.frustumCulled=false;lens.renderOrder=999;s.add(lens);
  const over=$('.over',el),h1=$('h1',el);let asp=2,base=.5,q=0,t0=null;const P=new T.Vector3;
  return{scene:s,camera:cam,size(a,v){asp=a;rt.setSize(Math.max(2,v.w*.8|0),Math.max(2,v.h*.8|0));base=parseFloat(getComputedStyle(el).getPropertyValue('--wl'))/100||.5},
   before(R){const bg=s.background,fo=s.fog,hid=[w,far,sun,f];lens.visible=false;fi.visible=chain.visible=false;if(cam.position.y>.08)w.reflect(R,s,cam,slim()?256:512);
     const was=hid.map(m=>m.visible);hid.forEach(m=>m.visible=false);s.children.forEach(m=>{if(m.isSprite)m.visible=false});fi.visible=chain.visible=true;s.background=null;s.fog=null;R.setRenderTarget(rt);R.setClearAlpha(0);R.clear();R.render(s,cam);R.setRenderTarget(null);
     s.background=bg;s.fog=fo;hid.forEach((m,i)=>m.visible=was[i]);s.children.forEach(m=>{if(m.isSprite)m.visible=true});fi.visible=chain.visible=false;lens.visible=true},
   frame({t,dt,first}){if(t0===null)t0=t;const R0=el.getBoundingClientRect(),goal=calm?0:clamp(-R0.top/(R0.height*.9));q=first?goal:damp(q,goal,9,dt);const tall=asp<1.15,px=calm?0:pointer.x,py=calm?0:pointer.y,inn=calm?1:step(0,2.6,t-t0);
     const D=tall?clamp(17/asp,24,40):clamp(50/asp,23,36);cam.position.set(px*.8,lerp(.34,-1.9,ease(q))-py*.06,D);cam.rotation.set(0,px*.02,0);cam.fov=24;
     cam.setViewOffset(1000,1000/asp,(tall?-.02:innerWidth<1200?-.25:-.232)*1000,(.5-base)*1000/asp,1000,1000/asp);cam.updateProjectionMatrix();cam.updateMatrixWorld();
     g.position.set(lerp(tall?-2.5:-.7,tall?0:.35,inn),Math.sin(t*.8)*.03-.02,0);g.rotation.set(Math.sin(t*.6)*.012,lerp(.5,.3,inn)+Math.sin(t*.22)*.05,Math.sin(t*.7)*.009);g.scale.setScalar(tall?.98:1.02);g.spin(t*5);w.u.t.value=f.u.t.value=u.t.value=t;
     chain.position.set(g.position.x+3.35,-.2,.5);chain.rotation.z=Math.sin(t*.5)*.02;
     sd.forEach(([a,b1,c,d],i)=>{const v=a+t*(.1+b1*.05),R1=5+c*3.4;o.position.set(Math.cos(v)*R1-1.2,-2.9-d*1.5+Math.sin(t*.7+a*3)*.16,Math.sin(v)*2.6-1.5);o.rotation.set(0,-v-Math.PI/2,Math.sin(t*3+a*5)*.06);o.scale.setScalar(.7+b1*.6);o.updateMatrix();fi.setMatrixAt(i,o.matrix)});fi.instanceMatrix.needsUpdate=true;
     P.set(0,0,1).project(cam);u.L.value=P.y*.5+.5;u.asp.value=asp;u.lx.value=asp*.7;u.dn.value=q*.25;
     // cut the headline at the same wave
     const hb=h1.getBoundingClientRect(),W=R0.width,H=R0.height,x0=hb.left-R0.left,y0=hb.top-R0.top,pt=[];for(let i=0;i<=28;i++){const X=hb.width*(i/28*1.08-.04);pt.push([X.toFixed(1),(((1-u.L.value-ripple((x0+X)/H,t))*H)-y0).toFixed(1)])}const pad=over.offsetTop,shift=q=>q[0]+'px '+(q[1]-pad).toFixed(1)+'px';
     const far1=hb.width*1.04,l=-hb.width*.04;over.style.setProperty('--over',`polygon(${l}px -99px,${far1}px -99px,${pt.map(shift).reverse().join(',')})`);h1.style.setProperty('--under',`polygon(${l}px 999px,${far1}px 999px,${pt.map(q=>q[0]+'px '+q[1]+'px').reverse().join(',')})`)}}},{through:true});
// a block of river cut out like a paperweight, with one boat afloat in it
const WAVE=`float wv(vec2 p,float t){return .055*sin(p.x*1.1+t*1.2)+.038*sin(p.y*1.7+p.x*.6+t*1.6)+.018*sin(p.x*3.1-t*2.1);}`,wv=(x,z,t)=>.055*Math.sin(x*1.1+t*1.2)+.038*Math.sin(z*1.7+x*.6+t*1.6)+.018*Math.sin(x*3.1-t*2.1);
const block=li=>view(li,()=>{
  const s=new T.Scene,cam=new T.PerspectiveCamera(22,1.5,1,120),k=li.dataset.k,g=full(k),X=11.8,Z=4.6,D=2.35;light(s,{sky:'#ffffff',ground:'#8db4d4',fill:1.75,power:2.6,from:[-6,12,9]});const root=new T.Group;root.add(g);s.add(root);
  const u={t:{value:0}},geo=new T.BoxGeometry(X,D,Z,96,1,40);geo.translate(0,-D/2,0);
  const mk=(side,al)=>new T.Mesh(geo,new T.ShaderMaterial({uniforms:{...u,al:{value:al}},transparent:true,depthWrite:false,side,vertexShader:`uniform float t;varying vec3 vP,vN,vW;${WAVE}void main(){vec3 p=position;vN=normal;if(p.y>-.01)p.y+=wv(p.xz,t);vP=p;vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
   fragmentShader:`uniform float t,al;varying vec3 vP,vN,vW;${NOISE}${WAVE}void main(){vec3 c;float a;if(vN.y>.5){vec2 p=vP.xz;float e=.05,h=wv(p,t);vec2 n=vec2(wv(p+vec2(e,0),t)-h,wv(p+vec2(0,e),t)-h)/e;n+=.16*(vec2(ns(p*4.+t*.8),ns(p*4.+7.-t*.7))-.5);vec3 N=normalize(vec3(-n.x,1.,-n.y)),V=normalize(cameraPosition-vW);float f=pow(1.-max(dot(N,V),0.),2.6);c=mix(vec3(.10,.36,.60),vec3(.80,.92,1.),clamp(f*1.2,0.,1.));c+=pow(max(dot(N,normalize(V+vec3(-.45,.8,.5))),0.),140.)*.9;c+=caus(p*1.3,t)*.09;a=.62+f*.3;}
    else{float d=clamp(-vP.y/${D},0.,1.);c=mix(vec3(.30,.66,.86),vec3(.055,.16,.40),smoothstep(0.,.95,d));float x=abs(vN.x)>.5?vP.z:vP.x;c+=vec3(.3,.45,.45)*caus(vec2(x*.8+d*.8,d*2.),t*.7)*(1.-d)*.32;c+=vec3(.5,.6,.6)*(1.-smoothstep(0.,.03,wv(vP.xz,t)-vP.y));a=mix(.40,.80,d);if(abs(vN.x)>.5)c*=.86;}
    gl_FragColor=vec4(c,a*al);
    #include <colorspace_fragment>
   }`}));
  const back=mk(T.BackSide,.55),front=mk(T.FrontSide,1);back.renderOrder=1;front.renderOrder=3;root.add(back,front);
  const bed=new Bag,r=rng(k.charCodeAt(0));bed.box(X,.3,Z,[0,-D-.15,0],'#c9b48f');for(let i=0;i<60;i++)bed.ball(.08+r()*.2,[(r()-.5)*(X-.6),-D+.02,(r()-.5)*(Z-.5)],['#b19a75','#d8c6a4','#8f8a86','#a08a6a'][r()*4|0],{seg:7,s:[1,.5,1]});root.add(bed.mesh(paint({rough:.95}),false));
  const sh=new T.Mesh(new T.PlaneGeometry(X*1.5,Z*2.4).rotateX(-Math.PI/2),new T.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;void main(){float d=length(max(abs(v)-vec2(.5,.26),0.)*vec2(1.6,1.25));gl_FragColor=vec4(.10,.13,.30,.34*smoothstep(.75,0.,d));}'}));sh.position.y=-D-.31;root.add(sh);
  let on=1,hot=0,h=0,asp=1.5;li.addEventListener('pointerenter',()=>hot=1);li.addEventListener('pointerleave',()=>hot=0);li.addEventListener('focusin',()=>hot=1);li.addEventListener('focusout',()=>hot=0);
  return{scene:s,camera:cam,size(a){asp=a},frame({t,dt,p,first}){on=damp(on,li.classList.contains('no')?0:1,4,dt);h=damp(h,hot,4,dt);u.t.value=t;back.material.uniforms.t.value=front.material.uniforms.t.value=t;const T1=calm?0:t;
    const y=wv(0,0,T1);g.position.set(-.1,y-.02,0);g.rotation.set((wv(0,.9,T1)-wv(0,-.9,T1))*.4,0,(wv(2.5,0,T1)-wv(-2.5,0,T1))*.16);g.spin(t*4);g.night(lerp(0,.25+h*.7,on));
    root.rotation.y=(calm?-.42:lerp(-.72,-.2,p)+Math.sin(t*.25)*.03)-h*.34;const d=clamp(42/asp,26,44);cam.position.set(0,lerp(8.4,9.6,1-p),d*.94);cam.lookAt(0,-.35,0)}}},{through:true});
const sea=el=>view(el,()=>{   // the Edwardian passes under the reviews
  const s=new T.Scene,cam=new T.PerspectiveCamera(22,4,.5,500),bg='#eaf2fb';light(s,{sky:'#ffffff',ground:'#9dbfe0',fill:1.8,power:2.4,from:[-8,10,9]});const w=water(700,300,{deep:'#4f8fc4',sky:'#dcebfa',fog:[34,150],fogColor:bg,mirror:.7,glitter:.5});w.u.fogC.value.setRGB(.845,.983,1.33);w.position.z=-120;s.add(w);const g=full('ed'),f=wake(7,1.5);g.add(f);s.add(g);let asp=4;
  return{scene:s,camera:cam,size(a){asp=a},before(R){w.reflect(R,s,cam,512)},frame({t,p}){w.u.t.value=f.u.t.value=t;const W=Math.min(17,6.4*asp*.62);g.position.set(calm?W*.4:lerp(-W-3,W+1,clamp(p*1.25-.12)),Math.sin(t)*.05,0);g.rotation.set(Math.sin(t*.9)*.02,.16,Math.sin(t*.8)*.018);g.spin(t*6);cam.position.set(0,2.5,30);cam.lookAt(0,1.35,0);cam.fov=asp<2?17:13;cam.updateProjectionMatrix()}}},{through:true});
const above=el=>view(el,()=>{   // the enquiry, seen from below: the Dixie Queen crosses the light on the surface
  const s=new T.Scene,cam=new T.PerspectiveCamera(50,2,.2,300);s.background=new T.Color('#0b1238');s.fog=new T.Fog('#0b1238',9,46);const l=light(s,{sky:'#8fd0e6',ground:'#6fa6cf',fill:3.1,power:1.4,sun:'#c8f0ff',from:[2,14,2]});
  const u={t:{value:0},b:{value:new T.Vector4}},sf=new T.Mesh(new T.PlaneGeometry(260,260).rotateX(Math.PI/2),new T.ShaderMaterial({uniforms:u,vertexShader:'varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:`varying vec3 w;uniform float t;${NOISE}
   void main(){vec2 p=w.xz;vec3 V=normalize(w-cameraPosition);vec2 n=vec2(ns(p*.55+t*.35)-.5,ns(p*.55+9.-t*.3)-.5)*.42+vec2(ns(p*1.9-t*.7)-.5,ns(p*1.9+4.+t*.6)-.5)*.2;float a=normalize(V+vec3(n.x,0.,n.y)).y;float win=smoothstep(.60,.74,a);
   vec3 sky=mix(vec3(.93,.60,.42),vec3(.36,.70,.88),smoothstep(.66,.95,a));vec3 dk=vec3(.018,.045,.16)+vec3(.03,.16,.26)*smoothstep(.2,.65,a);vec3 c=mix(dk,sky,win);c+=vec3(.7,.95,1.)*pow(caus(p*.55,t*.8),1.6)*(.10+.42*win);float d=distance(w,cameraPosition);c=mix(c,vec3(.0033,.0060,.0395),smoothstep(16.,70.,d));gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
   }`}));s.add(sf);
  const g=full('dq');g.scale.setScalar(1.25);s.add(g);g.children.forEach(m=>{if(m!==g.under&&m!==g.layers3[0]&&g.layers3.includes(m))m.visible=false});
  const ray=new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 v;uniform float t;${NOISE}void main(){float a=ns(vec2(v.x*9.+t*.12,t*.1))*ns(vec2(v.x*21.-t*.1,2.));gl_FragColor=vec4(.45,.8,.95,smoothstep(.22,.8,a)*pow(v.y,1.7)*smoothstep(0.,.2,v.x)*smoothstep(1.,.8,v.x)*.32);}`});for(let i=0;i<3;i++){const m=new T.Mesh(new T.PlaneGeometry(26,15),ray);m.position.set((i-1)*3,-7,-8-i*4);m.rotation.z=(i-1)*.12;s.add(m)}
  const n=260,P=new Float32Array(n*3),r=rng(4);for(let i=0;i<n;i++)P.set([(r()-.5)*30,-r()*14,-r()*22+4],i*3);const pg=new T.BufferGeometry;pg.setAttribute('position',new T.BufferAttribute(P,3));const pm=new T.Points(pg,new T.PointsMaterial({color:'#bfe9f7',size:.055,transparent:true,opacity:.6,depthWrite:false}));s.add(pm);let asp=2;
  return{scene:s,camera:cam,size(a){asp=a;cam.fov=a<1?66:50},frame({t,p}){const q=calm?.55:p;u.t.value=t;cam.position.set(calm?0:pointer.x*.5,-7.6,9);cam.lookAt(calm?0:pointer.x*.9,asp<1?-1.6:-1.1,-3.2);const X=asp<1?6:13;g.position.set(lerp(-X,X*.62,q),Math.sin(t*.7)*.06,-3.4);g.rotation.set(Math.sin(t*.6)*.02,.34,0);g.spin(t*7);pm.position.y=(t*.12)%1.5-.7;l.d.position.set(2,14,2)}}},{through:true});
export default function(){
  const S={dive,sea,above};all('[data-scene7]').forEach(e=>S[e.dataset.scene7](e));all('.blocks .card').forEach(block);
  tilt(all('.tide li'),5);
  // photographs afloat: three depths that part as the page moves
  const f=$('.rafts');if(f)track(f,(p,v,dt,t)=>{const k=(p-.5)*2;f.style.setProperty('--ry',(-14+p*16+pointer.x*4).toFixed(2)+'deg');f.style.setProperty('--rx',(6-p*9-pointer.y*3).toFixed(2)+'deg');all('.raft',f).forEach((e,i)=>{e.style.setProperty('--dy',(-k*i*30+Math.sin(t*.9+i*1.9)*7).toFixed(1)+'px');e.style.setProperty('--rz',(Math.sin(t*.7+i*2.3)*.9).toFixed(2)+'deg')});return true},false);
  const m=$('.chart .deep');if(m)track(m,p=>{const k=calm?1:ease(clamp((p-.1)/.38));m.style.setProperty('--open',k.toFixed(3));m.style.setProperty('--tx',(pointer.x*3).toFixed(2)+'deg');m.style.setProperty('--ti',(lerp(34,12,k)-pointer.y*2).toFixed(2)+'deg');return false},false);
  const n=$('.surface');if(n){const c=all('.cards>*',n);track(n,p=>c.forEach((e,i)=>{const k=ease(clamp((p-.08-i*.05)/.3));e.style.transform=k>=1?'':`perspective(1200px) translate3d(0,${((1-k)*120).toFixed(1)}px,${((k-1)*220).toFixed(1)}px) rotateX(${((k-1)*38).toFixed(2)}deg)`}),false)}
}
