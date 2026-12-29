// Shared 3D tools: colours, a geometry bag that merges parts into one mesh, water, people, and the page's single renderer.
import * as T from 'three';
export {T};
// keep brand colours true: only the brightest highlights are rolled off
T.ShaderChunk.tonemapping_pars_fragment=T.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }','vec3 CustomToneMapping( vec3 color ) { color*=toneMappingExposure;vec3 h=.78+.22*(1.-exp(-(color-.78)/.3));return mix(color,h,step(.78,color)); }');
export const C={night:'#2b1351',deep:'#1c0b38',tide:'#7dade1',pale:'#eaf2fb',brass:'#c39a6d',gold:'#e0b064',claret:'#87223c',white:'#fbfaf8',cream:'#f1e7d8',wood:'#7a4026',black:'#17161c',navy:'#18213f',glass:'#27314a',grey:'#a9a7b4',stone:'#d9cfc0',leaf:'#5f8a63'};
export const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
export const slim=()=>innerWidth<=832;
export const clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n)),lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t),step=(a,b,t)=>ease(clamp((t-a)/(b-a))),damp=(a,b,k,dt)=>lerp(a,b,1-Math.exp(-k*dt));
export const rng=(s=1)=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
export const $=(s,r=document)=>r.querySelector(s),all=(s,r=document)=>[...r.querySelectorAll(s)];

// ---- merged geometry: every part keeps its colour, and "glow" says how strongly it lights up at night
const _m=new T.Matrix4,_q=new T.Quaternion,_e=new T.Euler,_v=new T.Vector3,_s=new T.Vector3,_c=new T.Color;
export class Bag{
  constructor(){this.p=[];this.n=[];this.c=[];this.g=[];this.i=[];this.stack=[]}
  geo(g,col,o={}){
    const at=o.at||[0,0,0],r=o.r||[0,0,0],sc=o.s||[1,1,1];_m.compose(_v.set(...at),_q.setFromEuler(_e.set(...r)),_s.set(...sc));
    if(this.base)_m.premultiply(this.base);
    const flip=_m.determinant()<0,h=g.clone().applyMatrix4(_m),P=h.attributes.position,N=h.attributes.normal,b=this.p.length/3,own=h.attributes.color,G=h.attributes.glow;_c.set(col||'#fff');
    for(let k=0;k<P.count;k++){this.p.push(P.getX(k),P.getY(k),P.getZ(k));this.n.push(N.getX(k),N.getY(k),N.getZ(k));own?this.c.push(own.getX(k),own.getY(k),own.getZ(k)):this.c.push(_c.r,_c.g,_c.b);this.g.push(G?G.getX(k):o.glow||0)}
    const I=h.index,n=I?I.count:P.count;for(let k=0;k<n;k+=3){const a=I?I.getX(k):k,d=I?I.getX(k+1):k+1,e=I?I.getX(k+2):k+2;flip?this.i.push(b+a,b+e,b+d):this.i.push(b+a,b+d,b+e)}
    h.dispose();return this}
  box(w,h,d,at,col,o={}){return this.geo(new T.BoxGeometry(w,h,d),col,{...o,at})}
  cyl(a,b,h,at,col,o={}){return this.geo(new T.CylinderGeometry(a,b,h,o.seg||12,1,!!o.open),col,{...o,at})}
  ball(r,at,col,o={}){return this.geo(new T.SphereGeometry(r,o.seg||10,o.seg?Math.ceil(o.seg*.7):7),col,{...o,at})}
  rod(a,b,r,col,o={}){const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),l=d.length(),g=new T.CylinderGeometry(r,r,l,o.seg||5,1,true);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize()));return this.geo(g,col,{...o,at:A.add(B).multiplyScalar(.5).toArray()})}
  // outline in x/y pushed out along z, centred
  slab(pts,d,at,col,o={}){const s=pts instanceof T.Shape?pts:new T.Shape(pts.map(p=>new T.Vector2(...p)));const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:!!o.bevel,bevelSize:o.bevel||0,bevelThickness:o.bevel||0,bevelSegments:2,curveSegments:o.seg||10});g.translate(0,0,-d/2);return this.geo(g,col,{...o,at})}
  within(m,fn){const b=this.base;this.base=b?b.clone().multiply(m):m;fn(this);this.base=b;return this}
  geometry(){const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));g.setAttribute('glow',new T.Float32BufferAttribute(this.g,1));g.setIndex(this.i);g.computeBoundingSphere();return g}
  mesh(mat,shadow=true){const m=new T.Mesh(this.geometry(),mat);m.castShadow=m.receiveShadow=shadow;return m}
}
export const place=(x=0,y=0,z=0,ry=0,s=1)=>new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(0,ry,0)),new T.Vector3(s,s,s));
// painted surface: vertex colours, plus warm light wherever a part has glow
export function paint(o={}){   // o.grain: the fine tooth of cartridge paper
  const u={uGlow:{value:o.night||0},uLift:{value:o.lift||0}},m=new T.MeshStandardMaterial({vertexColors:true,roughness:o.rough??.58,metalness:o.metal||0,side:o.side||T.FrontSide,transparent:!!o.transparent});m.u=u;
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float glow;varying float vG;varying vec3 vO;').replace('#include <begin_vertex>','#include <begin_vertex>\nvG=glow;vO=position;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vG;varying vec3 vO;uniform float uGlow,uLift;float gH(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float gN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(gH(i),gH(i+vec2(1,0)),f.x),mix(gH(i+vec2(0,1)),gH(i+vec2(1,1)),f.x),f.y);}').replace('#include <color_fragment>','#include <color_fragment>\n'+(o.grain?'{vec2 q=vO.xy+vO.zz*.37;float n=gN(q*vec2(13.,41.))*.5+gN(q*vec2(47.,29.))*.5;diffuseColor.rgb*=1.+(n-.5)*'+o.grain.toFixed(3)+';}':'')).replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vec3(1.,.66,.3)*vG*uGlow+diffuseColor.rgb*uLift;')};
  m.customProgramCacheKey=()=>'p'+(o.grain||0);return m}
export const setNight=(m,v)=>{m.u.uGlow.value=v};

// soft, even studio light for metal, glass and paint
export function light(scene,o={}){
  const h=new T.HemisphereLight(o.sky||'#ffffff',o.ground||'#8f86b0',o.fill??1.5),d=new T.DirectionalLight(o.sun||'#fff3df',o.power??2.6);d.position.set(...(o.from||[6,10,7]));
  if(o.shadow){d.castShadow=true;const s=o.shadow;d.shadow.mapSize.set(o.map||1024,o.map||1024);Object.assign(d.shadow.camera,{left:-s,right:s,top:s,bottom:-s,near:.5,far:s*6});d.shadow.bias=-.0004;d.shadow.normalBias=.03;d.shadow.radius=o.soft||4}
  scene.add(h,d,d.target);return{h,d}}

// a sky painted behind everything: [[position from the top, colour], ...]
export const backdrop=st=>{const c=document.createElement('canvas');c.width=4;c.height=512;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,512);for(const[a,b]of st)g.addColorStop(a,b);x.fillStyle=g;x.fillRect(0,0,4,512);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
export const glowSprite=(col,size,op=1)=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),g=x.createRadialGradient(128,128,0,128,128,128);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.12,'rgba(255,255,255,.75)');g.addColorStop(.4,'rgba(255,255,255,.2)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,256,256);const m=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),color:col,transparent:true,opacity:op,blending:T.AdditiveBlending,depthWrite:false,fog:false}));m.scale.setScalar(size);return m};
// river water: moving ripples, sky colour, sun glitter and a real, broken reflection of what stands on it
export function water(w,d,o={}){
  const rt=new T.WebGLRenderTarget(512,512,{samples:0,type:T.HalfFloatType}),mc=new T.PerspectiveCamera,tm=new T.Matrix4;
  const u={t:{value:0},map:{value:rt.texture},tm:{value:tm},deep:{value:new T.Color(o.deep||'#3d5f96')},sky:{value:new T.Color(o.sky||'#cfe2f7')},sun:{value:new T.Color(o.sun||'#fff1d6')},dir:{value:new T.Vector3(.4,.5,.6).normalize()},glit:{value:o.glitter??.8},mir:{value:o.mirror??.75},scale:{value:o.scale||1},fogA:{value:o.fog?.[0]||1e5},fogB:{value:o.fog?.[1]||2e5},fogC:{value:new T.Color(o.fogColor||'#fff')},amp:{value:o.amp??1}};
  const g=o.geometry||new T.PlaneGeometry(w,d).rotateX(-Math.PI/2);
  const m=new T.ShaderMaterial({uniforms:u,transparent:!!o.transparent,vertexShader:`uniform mat4 tm;varying vec4 vR;varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vR=tm*w;gl_Position=projectionMatrix*viewMatrix*w;}`,
  fragmentShader:`uniform float t,glit,mir,scale,fogA,fogB,amp;uniform sampler2D map;uniform vec3 deep,sky,sun,dir,fogC;varying vec4 vR;varying vec3 vW;
  vec2 w(vec2 p,vec2 d,float f,float s){return d*f*cos(dot(p,d)*f+t*s);}
  void main(){vec2 p=vW.xz*scale;float far=distance(cameraPosition,vW);float k=amp/(1.+far*.012);
   p+=.35*vec2(sin(p.y*.7+t*.3),cos(p.x*.6-t*.25));
   vec2 n=w(p,vec2(.8,.6),1.1,1.1)*.3+w(p,vec2(-.45,.9),1.9,1.5)*.2+w(p,vec2(.95,-.3),3.3,2.1)*.12+w(p,vec2(.2,1.),5.7,2.9)*.07+w(p,vec2(-.9,-.42),8.3,3.6)*.045;n*=.24*k;
   vec3 N=normalize(vec3(-n.x,1.,-n.y)),V=normalize(cameraPosition-vW);float fr=pow(1.-max(dot(N,V),0.),3.)*.85+.1;
   vec2 uv=vR.xy/vR.w+n*vec2(.05,.16);vec4 r=texture2D(map,clamp(uv,.002,.998));
   vec3 c=mix(deep,sky,clamp(fr,0.,1.));r.rgb/=max(r.a,.001);c=mix(c,r.rgb,r.a*mir*clamp(fr*1.4+.3,0.,1.));
   vec3 H=normalize(V+dir);float s=pow(max(dot(N,H),0.),220.);c+=sun*s*glit*2.2;
   c+=sky*.05*smoothstep(.16,.3,n.x+n.y);
   c=mix(c,fogC,smoothstep(fogA,fogB,far));
   gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`});
  const me=new T.Mesh(g,m);me.u=u;me.rt=rt;
  me.reflect=(R,scene,cam,size=512)=>{   // draw the scene once from below the surface
    if(rt.width!==size)rt.setSize(size,size);
    const y=me.position.y,p=cam.getWorldPosition(new T.Vector3),d=cam.getWorldDirection(new T.Vector3);mc.fov=cam.fov;mc.aspect=cam.aspect;mc.near=cam.near;mc.far=cam.far;mc.projectionMatrix.copy(cam.projectionMatrix);
    mc.position.set(p.x,2*y-p.y,p.z);mc.up.set(0,1,0);mc.lookAt(p.x+d.x,2*y-p.y-d.y,p.z+d.z);mc.updateMatrixWorld();
    tm.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(mc.projectionMatrix).multiply(mc.matrixWorldInverse);
    const bg=scene.background,f=R.getClearAlpha(),sh=R.shadowMap.autoUpdate;scene.background=null;me.visible=false;R.shadowMap.autoUpdate=false;R.setRenderTarget(rt);R.setClearAlpha(0);R.clear();R.render(scene,mc);R.setRenderTarget(null);R.setClearAlpha(f);me.visible=true;scene.background=bg;R.shadowMap.autoUpdate=sh};
  return me}

// foam left behind a moving boat
export function wake(len,wid){const u={t:{value:0},k:{value:1}},g=new T.PlaneGeometry(len*1.9,wid*4,1,1).rotateX(-Math.PI/2);g.translate(-len*.42,.02,0);
  const m=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:u,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 v;uniform float t,k;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  void main(){float x=1.-v.x,y=abs(v.y-.5)*2.;float w=.2+x*.62;float e=smoothstep(.13,.0,abs(y-w))*smoothstep(.02,.12,x)*(1.-x);float c=smoothstep(.25,.0,y)*smoothstep(.55,.62,x)*(1.-smoothstep(.62,1.,x));float f=n(vec2(x*46.+t*5.,v.y*34.))*.6+n(vec2(x*110.+t*9.,v.y*80.))*.4;gl_FragColor=vec4(vec3(.96,.98,1.),clamp((e*1.1+c)*smoothstep(.36,.72,f)*k,0.,.85));}`}));m.u=u;return m}
// a flat piece of the page held at a place in the scene: maps the element's box onto the four projected corners
export function pin(el,corners,cam,w,h){
  const q=corners.map(c=>c.clone().project(cam));if(q.some(c=>c.z>1||c.z<-1)){el.style.visibility='hidden';return false}
  const[a,b,c,d]=q.map(p=>[(p.x*.5+.5)*w,(-p.y*.5+.5)*h]),W=el.offsetWidth,H=el.offsetHeight;   // a top left, b top right, c bottom right, d bottom left
  const dx1=b[0]-c[0],dx2=d[0]-c[0],sx=a[0]-b[0]+c[0]-d[0],dy1=b[1]-c[1],dy2=d[1]-c[1],sy=a[1]-b[1]+c[1]-d[1],z=dx1*dy2-dx2*dy1;if(Math.abs(z)<1e-6){el.style.visibility='hidden';return false}
  const g=(sx*dy2-dx2*sy)/z,k=(dx1*sy-sx*dy1)/z,m=[(b[0]-a[0]+g*b[0])/W,(b[1]-a[1]+g*b[1])/W,0,g/W,(d[0]-a[0]+k*d[0])/H,(d[1]-a[1]+k*d[1])/H,0,k/H,0,0,1,0,a[0],a[1],0,1];
  el.style.visibility='visible';el.style.transform='matrix3d('+m.map(n=>+n.toFixed(7)).join(',')+')';return true}
export function sparks(max=7,n=150){   // fireworks: each burst is worked out on the graphics card from its start time
  const g=new T.BufferGeometry,P=new Float32Array(max*n*3),B=new Float32Array(max*n),r=rng(8);for(let i=0;i<max*n;i++){const a=r()*6.283,z=r()*2-1,q=Math.sqrt(1-z*z),s=.72+r()*.3;P.set([Math.cos(a)*q*s,z*s,Math.sin(a)*q*s],i*3);B[i]=i/n|0}
  g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('b',new T.BufferAttribute(B,1));
  const u={t:{value:0},c:{value:Array.from({length:max},()=>new T.Vector4(0,0,0,-99))},col:{value:Array.from({length:max},()=>new T.Color)},px:{value:1},size:{value:9}};
  const m=new T.Points(g,new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:`attribute float b;uniform float t,px,size;uniform vec4 c[${max}];uniform vec3 col[${max}];varying vec4 v;void main(){int i=int(b+.5);float a=t-c[i].w;float k=clamp(a/2.6,0.,1.);float e=1.-exp(-3.4*k);vec3 p=c[i].xyz+position*e*size;p.y-=k*k*size*.45;v=vec4(mix(vec3(1.),col[i],smoothstep(0.,.25,k)),a<0.||a>2.6?0.:pow(1.-k,1.4));vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=px*(1.-k*.5)/-q.z;}`,fragmentShader:`varying vec4 v;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(v.rgb,v.a*smoothstep(.5,.05,d));
  #include <colorspace_fragment>
  }`}));
  m.frustumCulled=false;m.u=u;let i=0;m.fire=(p,color,t)=>{u.c.value[i].set(p.x,p.y,p.z,t);u.col.value[i].set(color);i=(i+1)%max};return m}

// people: one small figure drawn many times. put(i,x,y,z,turn,scale)
const COATS=['#2b1351','#87223c','#c39a6d','#f1e7d8','#4c6fa5','#17161c','#fbfaf8','#6b4a8a','#a84a5d','#33466e'],SKIN=['#f0c8a6','#d9a27a','#a86f4a','#7b4b32','#f5d9c0'];
export function people(n,mat,seed=3){
  const b=new Bag;b.geo(new T.LatheGeometry([[.2,0],[.135,.6],[.09,.71],[0,.74]].map(q=>new T.Vector2(...q)),7),'#fff');const h=new Bag;h.geo(new T.SphereGeometry(.13,7,5),'#fff',{at:[0,.84,0]});
  const M=new T.MeshStandardMaterial({roughness:.75}),a=new T.InstancedMesh(b.geometry(),M,n),c=new T.InstancedMesh(h.geometry(),M,n),r=rng(seed),k=new T.Object3D,g=new T.Group;
  for(let i=0;i<n;i++){a.setColorAt(i,_c.set(COATS[r()*COATS.length|0]));c.setColorAt(i,_c.set(SKIN[r()*SKIN.length|0]))}
  a.castShadow=c.castShadow=true;a.frustumCulled=c.frustumCulled=false;g.add(a,c);
  g.put=(i,x,y,z,t=0,s=1)=>{k.position.set(x,y,z);k.rotation.set(0,t,0);k.scale.setScalar(Math.max(s,.0001));k.updateMatrix();a.setMatrixAt(i,k.matrix);c.setMatrixAt(i,k.matrix)};
  g.done=(m=n)=>{a.count=c.count=m;a.instanceMatrix.needsUpdate=c.instanceMatrix.needsUpdate=true};return g}

export function label(text,o={}){   // words painted on a surface
  const c=document.createElement('canvas'),x=c.getContext('2d'),f=(o.font||"64px 'Libre Caslon Text',Georgia,serif");x.font=f;const w=Math.ceil(x.measureText(text).width)+24;c.width=w;c.height=96;x.font=f;x.fillStyle=o.color||'#fff';x.textBaseline='middle';x.fillText(text,12,50);
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;const h=o.h||.3,m=new T.Mesh(new T.PlaneGeometry(h*w/96,h),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));return m}

// ---- one renderer for the whole page. Each scene has its own canvas in the page and is only drawn while it is on screen
const views=[];let R,buf,lost=false,quality=1,paused=calm,time=0,last=0,slow=0,fast=0,raf=0;
export const pointer={x:0,y:0};addEventListener('pointermove',e=>{pointer.x=e.clientX/innerWidth*2-1;pointer.y=e.clientY/innerHeight*2-1},{passive:true});
export function ready(){
  if(R)return R;
  try{R=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance',preserveDrawingBuffer:false})}catch(e){return null}
  R.outputColorSpace=T.SRGBColorSpace;R.toneMapping=T.CustomToneMapping;R.toneMappingExposure=1;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.setClearColor(0,0);R.setPixelRatio(1);buf=R.domElement;
  // if the computer takes the 3D away, the page goes back to its plain layout
  buf.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;document.documentElement.classList.remove('on3d');all('main [style]').forEach(n=>['transform','visibility','opacity'].forEach(k=>n.style.removeProperty(k)));$('.pause3d')?.remove()});return R}
// v: {el, make(ctx) -> {scene,camera,frame(state)}, tall}. progress runs 0 to 1 while the element's track passes the screen
export function view(el,make,o={}){
  const box=$('[data-3d]',el)||el,cv=o.direct?buf:document.createElement('canvas');cv.className='c3';cv.setAttribute('aria-hidden','true');box.prepend(cv);
  const v={el,box,cv,x:o.direct?null:cv.getContext('2d'),make,o,on:false,w:0,h:0,p:0,q:0,first:true};views.push(v);
  new IntersectionObserver(e=>{v.on=e[e.length-1].isIntersecting;v.on&&kick()},{rootMargin:'12% 0px'}).observe(box);
  new ResizeObserver(()=>{v.size=true;v.first=true;kick()}).observe(box);return v}
export const kick=()=>{if(!raf)raf=requestAnimationFrame(loop)};
export const setPaused=b=>{paused=b;kick()},isPaused=()=>paused;
addEventListener('scroll',kick,{passive:true});document.addEventListener('visibilitychange',()=>{last=0;kick()});
export function progress(v){const r=(v.o.own&&slim()?v.box:v.el).getBoundingClientRect(),room=r.height-innerHeight;return room>40&&!v.o.through?clamp(-r.top/room):clamp((innerHeight-r.top)/(innerHeight+r.height))}
function loop(now){
  raf=0;if(document.hidden||!R||lost)return;const dt=last?Math.min(.05,(now-last)/1000):.016,gap=now-last;last=now;if(!paused)time+=dt;let live=false,drew=0;
  for(const v of views){if(!v.on)continue;
    if(!v.s){v.s=v.make(v);v.size=true}
    const dpr=Math.min(devicePixelRatio||1,slim()?1.6:1.5)*quality*(v.o.res||1);
    if(v.size||v.dpr!==dpr){v.size=false;v.dpr=dpr;v.w=Math.max(2,Math.round(v.box.clientWidth*dpr));v.h=Math.max(2,Math.round(v.box.clientHeight*dpr));if(v.x){v.cv.width=v.w;v.cv.height=v.h}else R.setSize(v.w,v.h,false);v.s.camera.aspect=v.w/v.h;v.s.size?.(v.w/v.h,v);v.s.camera.updateProjectionMatrix()}
    v.p=progress(v);const was=v.q;v.q=v.first||calm?v.p:damp(v.q,v.p,7,dt);if(Math.abs(v.q-v.p)<.0002)v.q=v.p;
    if(paused&&!v.first&&v.q===was&&!v.wake)continue;v.wake=false;
    if(v.x&&(buf.width<v.w||buf.height<v.h))R.setSize(Math.max(buf.width,v.w),Math.max(buf.height,v.h),false);
    v.s.frame({t:time,dt:paused?.016:dt,p:v.q,first:v.first,still:paused,v});v.first=false;
    const y=buf.height-v.h;if(v.s.before)v.s.before(R,v);
    R.setViewport(0,y,v.w,v.h);R.setScissor(0,y,v.w,v.h);R.setScissorTest(true);R.render(v.s.scene,v.s.camera);R.setScissorTest(false);
    if(v.x){v.x.clearRect(0,0,v.w,v.h);v.x.drawImage(buf,0,0,v.w,v.h,0,0,v.w,v.h)}if(!v.shown){v.shown=true;v.box.classList.add('drawn')}drew++;
    if(paused&&v.q!==v.p)live=true}
  if(!paused){live=views.some(v=>v.on);   // keep the page smooth: draw fewer pixels when the computer is slow
    if(drew&&gap<400){if(gap>27){slow++;fast=0}else if(gap<18.5){fast++;slow=Math.max(0,slow-.25)}if(slow>22&&quality>.55){quality=Math.max(.55,quality-.12);slow=0}if(fast>500&&quality<1){quality=Math.min(1,quality+.08);fast=0}}}
  if(live||views.some(v=>v.on&&v.wake))kick()}
export const stats=()=>({quality,views:views.map(v=>({on:v.on,p:+v.p.toFixed(3),w:v.w,h:v.h})),info:R&&{calls:R.info.render.calls,tris:R.info.render.triangles}});
// clear glass: nearly invisible face on, bright at the rim. Works for single and repeated (instanced) shapes
export const glass=(o={})=>new T.ShaderMaterial({transparent:true,depthWrite:false,side:o.side??T.DoubleSide,uniforms:{rim:{value:new T.Color(o.rim||'#ffffff')},body:{value:new T.Color(o.body||'#dfeaf7')},lo:{value:o.lo??.05},hi:{value:o.hi??.8},pw:{value:o.pow??2.4},L:{value:new T.Vector3(-.5,.75,.6).normalize()}},
  vertexShader:`varying vec3 vN,vV;void main(){vec4 p=vec4(position,1.);vec3 n=normal;
  #ifdef USE_INSTANCING
  p=instanceMatrix*p;n=mat3(instanceMatrix)*n;
  #endif
  vec4 w=modelMatrix*p;vN=normalize(mat3(modelMatrix)*n);vV=normalize(cameraPosition-w.xyz);gl_Position=projectionMatrix*viewMatrix*w;}`,
  fragmentShader:`varying vec3 vN,vV;uniform vec3 rim,body,L;uniform float lo,hi,pw;void main(){vec3 N=normalize(vN);if(dot(N,vV)<0.)N=-N;float f=pow(1.-clamp(dot(N,vV),0.,1.),pw),s=pow(max(dot(N,normalize(L+vV)),0.),90.)+.5*pow(max(dot(N,normalize(vec3(.8,.35,.5)+vV)),0.),160.);gl_FragColor=vec4(mix(body,rim,f)+s,clamp(lo+f*hi+s,0.,1.));
  #include <colorspace_fragment>
  }`});
export const project=(p,cam,w,h)=>{const q=p.clone().project(cam);return[(q.x*.5+.5)*w,(-q.y*.5+.5)*h,q.z]};
