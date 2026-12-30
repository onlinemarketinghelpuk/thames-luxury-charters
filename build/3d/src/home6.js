// Home 6: an evening on board. Each boat sails out through a brass porthole while the sky turns from sunset to night; at the end the river goes by outside the cabin windows.
import {T,C,Bag,view,all,$,clamp,lerp,ease,damp,step,calm,slim,pointer,water,light,paint,rng,backdrop,glowSprite,sparks} from './kit.js';
import {boat} from './boats.js';import {keel,props} from './under.js';import {towerBridge,eye} from './london.js';import {LAND} from './model.js';
const full=k=>{const g=boat(k);g.add(keel(k).mesh(g.mat,true));const p=props(k,g.mat);g.add(p);g.spin=p.spin;return g};
const bridge=(s,mat)=>{const g=new T.Group,b=towerBridge(g,mat);b.open(.3);b.group.position.set(0,0,0);b.group.rotation.set(0,0,0);g.scale.setScalar(s);return g};
const wheel=(s,mat)=>{const g=new T.Group,e=eye(g,mat);e.group.position.set(0,0,0);e.group.rotation.set(0,0,0);g.scale.setScalar(s);g.turn=e.wheel;return g};
const land=(k,s,mat)=>{const g=LAND[k](mat);g.scale.setScalar(s);return g};
// a row of city blocks with some of the lights on
const blocks=(b,r,x0,x1,z,o={})=>{for(let x=x0;x<x1;){const q=2.4+r()*3,h=2.5+r()*r()*(o.h||12),y=z-r()*(o.deep||22);if(!(o.skip||[]).some(([a,w])=>Math.abs(x+q/2-a)<w)){b.box(q,h,3,[x+q/2,h/2,y],o.col[r()*o.col.length|0]);for(let k=0;k<h*q*.34;k++)if(r()>.35)b.box(.3,.38,.1,[x+q/2+(r()-.5)*(q-.7),.6+r()*(h-1),y+1.56],r()>.25?'#ffdfae':'#cfe0ff',{glow:.6+r()*.9})}x+=q+r()*.7}return b};

// ---------- the fleet ----------
const RAD=4.3,Y0=1.75;   // the porthole's radius, and how far its centre stands above the water
const SKY=[['#33246b','#a34a7d','#ffb074'],['#1b1a55','#5d4596','#f0a08e'],['#080a2a','#182457','#4c5fa6']].map(a=>a.map(c=>new T.Color(c)));
const DEEP=['#4a2f6e','#28306f','#0c1a44'].map(c=>new T.Color(c)),SEA=['#f0a792','#a789bd','#4a62a8'].map(c=>new T.Color(c));
const fleet=el=>view(el,()=>{
  const s=new T.Scene,cam=new T.PerspectiveCamera(26,2,.5,900),haze=new T.Color('#f3a98a');s.fog=new T.Fog(haze,70,330);
  const l=light(s,{sky:'#dcd6ff',ground:'#5a3a6e',fill:1.55,power:2.7,sun:'#ffdfba',from:[-3,11,16],shadow:15,map:slim()?1024:2048,soft:6});
  // everything behind the porthole is hidden by a wall that writes only depth, so the boat alone can come out of it
  const hole=(r,mat)=>{const a=new T.Shape;a.moveTo(-90,-60);a.lineTo(90,-60);a.lineTo(90,60);a.lineTo(-90,60);a.closePath();const h=new T.Path;h.absarc(0,Y0,r,0,Math.PI*2,true);a.holes.push(h);const m=new T.Mesh(new T.ShapeGeometry(a,96),mat);s.add(m);return m};
  const wall=hole(RAD+.05,new T.MeshBasicMaterial({colorWrite:false}));wall.position.z=-.05;wall.renderOrder=-10;
  const shade=hole(RAD+.62,new T.ShadowMaterial({color:'#07021a',opacity:.4,depthWrite:false}));shade.position.z=-.03;shade.receiveShadow=true;shade.renderOrder=-9;
  // brass: a turned ring with its bolts; the light around it is painted in, like the ring in the first screen
  const prof=[[RAD-.02,-.3],[RAD-.02,.16],[RAD+.07,.26],[RAD+.2,.26],[RAD+.26,.14],[RAD+.34,.14],[RAD+.4,.32],[RAD+.72,.32],[RAD+.84,.2],[RAD+.86,0],[RAD+.86,-.1]].map(q=>new T.Vector2(...q)),lg=new T.LatheGeometry(prof,128);lg.rotateX(Math.PI/2);
  {const P=lg.attributes.position,c=[],k=new T.Color,a=new T.Color('#a87741'),b=new T.Color('#ffeccb'),m=new T.Color('#dcae74');for(let i=0;i<P.count;i++){const q=Math.atan2(P.getY(i),P.getX(i)),v=.5+.5*Math.sin(q*2+.7),w=.5+.5*Math.sin(q*5-1.1);k.copy(a).lerp(m,v).lerp(b,Math.pow(v*w,1.6)*.85);c.push(k.r,k.g,k.b)}lg.setAttribute('color',new T.Float32BufferAttribute(c,3))}
  const rb=new Bag;rb.geo(lg,'#fff');for(let i=0;i<14;i++){const q=i/14*Math.PI*2+.1,x=Math.cos(q)*(RAD+.56),y=Math.sin(q)*(RAD+.56);rb.cyl(.13,.15,.12,[x,y,.36],'#a87a48',{seg:6,r:[Math.PI/2,0,0]}).ball(.09,[x,y,.42],'#f0d3a6',{seg:10})}
  const ring=rb.mesh(paint({rough:.36,lift:.3}));ring.position.y=Y0;ring.material.side=T.DoubleSide;s.add(ring);
  // sky, city, water
  const su={a:{value:new T.Color},b:{value:new T.Color},c:{value:new T.Color},n:{value:0},t:{value:0},x:{value:0}};
  const sky=new T.Mesh(new T.PlaneGeometry(900,360),new T.ShaderMaterial({uniforms:su,depthWrite:false,vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 p;uniform vec3 a,b,c;uniform float n,t,x;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  void main(){float y=clamp((p.y+4.)/74.,0.,1.);vec3 k=mix(c,b,smoothstep(0.,.42,y));k=mix(k,a,smoothstep(.3,1.,y));vec2 q=vec2(p.x+x*22.,p.y);float d=ns(q*vec2(.022,.10))*.6+ns(q*vec2(.055,.22)+7.)*.4;k=mix(k,mix(c,vec3(1.),.12),smoothstep(.5,.85,d)*.5*(1.-n*.8)*(1.-y*.6));vec2 g=p.xy*.34,i=floor(g);float s=step(.968,h(i))*smoothstep(.32,.0,length(fract(g)-.5-.25*(vec2(h(i+3.),h(i+9.))-.5)));k+=s*n*(.55+.45*sin(t*1.4+h(i)*40.))*smoothstep(.15,.5,y);gl_FragColor=vec4(k,1.);
  #include <colorspace_fragment>
  }`}));sky.position.set(0,0,-300);sky.renderOrder=-5;s.add(sky);
  const w=water(900,500,{deep:'#4a2f6e',sky:'#f0a792',sun:'#ffd9ac',fog:[50,260],fogColor:'#f3a98a',mirror:.9,glitter:.5,scale:1.05});w.position.z=-250.08;s.add(w);
  const city=new T.Group,cm=paint({rough:1,night:.5}),lm=paint({rough:.9,night:.5});lm.color.set('#8f84c2');city.add(blocks(new Bag,rng(5),-60,250,-96,{col:['#6d5f9e','#5f5492','#77689f'],h:11,skip:[[0,17],[88,13],[116,10],[196,9]]}).mesh(cm,false));
  const put=(g,x,z)=>{g.position.set(x,-.6,z);city.add(g);return g};put(bridge(.62,lm),0,-88);put(land('parliament',.62,lm),90,-92);const ey=put(wheel(.5,lm),116,-86);put(land('shard',.72,lm),182,-98);put(land('pauls',.8,lm),196,-86);put(land('gherkin',.85,lm),211,-98);city.traverse(m=>{m.castShadow=false;m.receiveShadow=false});s.add(city);
  // below the waterline the porthole is cut like glass
  const sg=new T.Shape,a0=Math.asin(-Y0/RAD);sg.absarc(0,Y0,RAD+.03,a0,-Math.PI-a0,true);sg.closePath();const cu={t:su.t,top:{value:new T.Color},low:{value:new T.Color('#0a0b2c')}};
  const cut=new T.Mesh(new T.ShapeGeometry(sg,64),new T.ShaderMaterial({uniforms:cu,transparent:true,depthWrite:false,vertexShader:'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 p;uniform float t;uniform vec3 top,low;void main(){float y=.035*sin(p.x*2.3+t*1.1)+.02*sin(p.x*5.1-t*1.6)-.05,d=y-p.y;if(d<0.)discard;vec3 c=mix(top,low,smoothstep(0.,2.1,d));float r=pow(.5+.5*sin(p.x*2.1+d*.9+t*.25+sin(p.x*.8-t*.2)*2.),5.);c+=top*r*.55*exp(-d*1.1);c+=vec3(1.,.86,.78)*smoothstep(.045,.0,d)*.55;gl_FragColor=vec4(c,.93);
  #include <colorspace_fragment>
  }`}));cut.position.z=-.02;cut.renderOrder=5;s.add(cut);
  const li=all('.boats6>li',el),pick=all('.pick6 button',el),B=li.map((e,i)=>{const g=full(e.dataset.k);g.k=[1,1.12,1.34][i];g.scale.setScalar(g.k);g.s=null;s.add(g);return g});
  let asp=2,sel=-1,k=0;const A=new T.Color,mix3=(o,L,v)=>{const i=Math.min(1,v|0);o.copy(L[i]).lerp(L[i+1],v-i)};
  return{scene:s,camera:cam,size(a){asp=a},
   before(R){const hid=[wall,shade,ring,cut,sky];hid.forEach(m=>m.visible=false);w.reflect(R,s,cam,slim()?256:512);hid.forEach(m=>m.visible=true)},
   frame({t,dt,p,first}){const tall=asp<1.05,q=p*3,wide=innerWidth;
     // which boat has the porthole, and how late it is
     const now=clamp(Math.floor(q+.02),0,2);if(now!==sel){sel=now;li.forEach((e,i)=>e.classList.toggle('now',i===now));pick.forEach((e,i)=>e.setAttribute('aria-current',i===now))}
     k=first?q:damp(k,q,5,dt);const v=clamp(step(.7,1.3,k)+step(1.7,2.3,k),0,2);
     mix3(su.a.value,SKY.map(x=>x[0]),v);mix3(su.b.value,SKY.map(x=>x[1]),v);mix3(su.c.value,SKY.map(x=>x[2]),v);su.n.value=clamp(v-.5);su.t.value=t;su.x.value=v;haze.copy(su.c.value);w.u.fogC.value.copy(haze);mix3(w.u.deep.value,DEEP,v);mix3(w.u.sky.value,SEA,v);cu.top.value.copy(w.u.sky.value).lerp(w.u.deep.value,.55);w.u.glit.value=.5-v*.15;w.u.t.value=t;
     cm.u.uGlow.value=.25+v*.55;lm.u.uGlow.value=.3+v*.5;l.d.intensity=lerp(2.7,1.9,v/2);l.h.intensity=lerp(1.6,1.45,v/2);city.position.x=-98*v+(tall?0:2);ey.turn.rotation.z=t*.05;
     B.forEach((g,i)=>{const m=q-i,inn=i?step(-.24,.22,m):1,out=i<2?clamp((m-.72)/.42):0,goal=(inn-1)*30+(clamp((m-.2)/.55)-.5)*1.5+Math.pow(out,1.7)*34;g.s=g.s===null||first?goal:damp(g.s,goal,7,dt);
       g.visible=g.s>-29&&g.s<30;const a=.62,c=Math.cos(a),n=Math.sin(a),o=g.s+[3,2.7,2.5][i]*(tall?.75:1);g.position.set(-c*o+.55,Math.sin(t*.9+i)*.05-.02,n*o-.1);g.rotation.set(Math.sin(t*.7+i)*.018,Math.PI+a,Math.sin(t*.8+i)*.014);g.spin(t*5);const far=g.s>5;if(g.far!==far){g.far=far;g.traverse(m=>{if(m.isMesh)m.castShadow=!far})}g.mat.u.uGlow.value=.45+v*.5;g.mat.u.uLift.value=.03+v*.03});
     const f=tall?Math.min(.42,.80*asp):Math.min(.70,.41*asp),D=(RAD+.4)/f/Math.tan(cam.fov*Math.PI/360),px=calm?0:pointer.x,py=calm?0:pointer.y;
     cam.position.set(px*1.5,Y0+.9-py*.7,D);cam.lookAt(0,Y0,0);cam.setViewOffset(1000,1000/asp,(tall?0:-.205)*1000,(tall?.185:-.035)*1000/asp,1000,1000/asp);cam.updateProjectionMatrix();cam.updateMatrixWorld()}}});

// ---------- the cabin windows ----------
const cabin=el=>view(el,()=>{
  const s=new T.Scene,cam=new T.PerspectiveCamera(20,3,.5,700),haze='#33306f';s.background=backdrop([[0,'#070822'],[.3,'#121747'],[.52,'#37357c'],[.62,'#6d4f8f'],[1,'#6d4f8f']]);s.fog=new T.Fog(haze,80,330);
  light(s,{sky:'#a9b6ff',ground:'#3a2a5e',fill:1.15,power:1.3,sun:'#ffd9ae',from:[-8,10,12]});
  const w=water(900,600,{deep:'#0a1238',sky:'#4b4f98',sun:'#ffcf94',fog:[60,280],fogColor:haze,mirror:.95,glitter:.12,scale:.9});w.position.z=-262;s.add(w);
  const L=280,bank=[],mat=paint({night:1.15,rough:1}),lm=paint({night:1.1,rough:.9});lm.color.set('#7f7ab8');const add=(g,x,z)=>{g.position.set(x,-.5,z);g.at=x;s.add(g);bank.push(g);return g};
  for(let i=0;i<10;i++){const g=new T.Group;g.add(blocks(new Bag,rng(40+i),-14,14,-82,{col:['#3b3a78','#34336e','#454085'],h:15,deep:26,skip:i===2?[[0,14]]:i===7?[[0,9]]:[]}).mesh(mat,false));add(g,i*28,0)}
  add(bridge(.62,lm),2*28,-78);const ey=add(wheel(.55,lm),7*28,-80);add(land('shard',.8,lm),4*28+6,-100);add(land('pauls',.8,lm),5*28+10,-88);add(land('gherkin',.8,lm),28,-100);
  const g=full('el');g.night(1.2);g.mat.u.uLift.value=.1;s.add(g);const boom=sparks(8,150);boom.u.size.value=12;s.add(boom);const P=new T.Vector3,r=rng(9),COL=['#ffcf8a','#ff9ab0','#a9c6ff','#ffe6bd'];let asp=3,next=0,H=400,x=-18;
  return{scene:s,camera:cam,size(a,v){asp=a;H=v.h},before(R){w.reflect(R,s,cam,slim()?512:1024)},
   frame({t,dt,first}){const go=calm?34:t*1.5+34;w.u.t.value=boom.u.t.value=t;ey.turn.rotation.z=t*.06;for(const b of bank)b.position.x=((b.at-go+L/2)%L+L)%L-L/2;
     boom.u.px.value=H*1.15;if(t>next){next=t+1.1+r()*1.5;P.set((r()-.5)*Math.min(62,17*asp),17+r()*8,-96);boom.fire(P,COL[r()*4|0],t+(calm?-1:0))}
     x=calm||first?5:x+dt*1.1;if(x>30)x=-30;g.position.set(x,Math.sin(t*.8)*.04-.02,-12);g.rotation.set(Math.sin(t*.6)*.014,.2,Math.sin(t*.7)*.01);g.spin(t*5);
     cam.fov=asp<1.6?22:19;cam.position.set(calm?0:pointer.x*1.6,2.7-(calm?0:pointer.y*.4),25);cam.rotation.set(.075,0,calm?0:Math.sin(t*.5)*.006);cam.updateProjectionMatrix()}}},{through:true});

export default function(){
  const f=$('.fleet6'),c=$('.cabin');if(c)cabin(c);if(!f||calm)return;fleet(f);
  // the three names, and a tab into a boat's link, bring that boat into the porthole
  const go=i=>{const r=f.getBoundingClientRect(),room=r.height-innerHeight;scrollTo({top:scrollY+r.top+room*[.12,.5,.88][i],behavior:'smooth'})};
  all('.pick6 button',f).forEach((b,i)=>b.addEventListener('click',()=>go(i)));all('.boats6>li',f).forEach((l,i)=>l.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible')&&!l.classList.contains('now'))go(i)}))}
