// Home 8: The river runs down the page. One Thames winds past every section through a porcelain model of London and opens into the sea at the foot.
// The canvas is part of the page and moves with it, so the river never slips against the words while scrolling.
import {T,C,Bag,view,all,$,clamp,lerp,damp,calm,slim,wake,light,paint,rng,kick} from './kit.js';
import {boat} from './boats.js';import {porcelain,bridge,wheel,LAND,town} from './model.js';
const K=Math.SQRT1_2,D=.62,RIM=.34;   // seen from 45 degrees above; depth of the river below its walls; width of the wall top
const riverMat=u=>new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,vertexShader:'attribute vec3 a;attribute vec2 n;varying vec3 A;varying vec2 N,P;void main(){A=a;N=n;P=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 A;varying vec2 N,P;uniform float t,sea0,sea1;
  float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  // the surface: many small waves from different directions, each pushed along by the ones before it. Returns slope and height
  vec3 waves(vec2 p,float px,float t){float a=.6,f=1.05,k=1.,sp=1.05,sum=0.;vec3 o=vec3(0.);for(int i=0;i<17;i++){vec2 d=vec2(cos(a),sin(a));float x=dot(d,p)*f+t*sp,w=exp(sin(x)-1.),q=w*cos(x),m=k*(1.-smoothstep(.7,2.,f*px));o.xy+=d*q*f*m;o.z+=w*m;p-=d*q*k*.30/f*1.6;sum+=k;a+=2.17+.31*sin(float(i)*1.7);f*=1.25;k*=.83;sp*=1.12;}return vec3(o.xy*.125,o.z/sum);}
  void main(){float s=A.x,w=A.y,e=fwidth(s)*1.2;float rim=abs(s)-w;vec3 c;float al=1.;
    if(rim>0.){float q=rim/${RIM.toFixed(2)};c=mix(vec3(.995),vec3(.90,.925,.955),smoothstep(.72,1.,q)*.6+(1.-smoothstep(0.,.16,q))*.5);al=1.-smoothstep(${RIM.toFixed(2)}-e,${RIM.toFixed(2)},rim);}
    else{float s2=s-${D.toFixed(2)}*N.y,over=abs(s2)-w;
      if(over>0.){float f=clamp(-rim/max(abs(s2)-abs(s),.0001),0.,1.);c=mix(vec3(.90,.92,.95),vec3(.60,.69,.80),f*.9);float j=fract(A.z*.9);c*=1.-.05*step(.94,j);c=mix(c,vec3(.34,.52,.68),smoothstep(.80,.96,f)*.75);}
      else{vec2 p=vec2(P.x,P.y-${D.toFixed(2)});float in0=-over,sea=smoothstep(sea0,sea1,p.y);
        float gust=ns(p*.21+vec2(t*.10,-t*.07))*.65+ns(p*.55+vec2(-t*.12,t*.16))*.35;gust=smoothstep(.25,.78,gust);   // wind darkens the water in patches
        vec3 wv=waves(p*1.25,fwidth(P.x)*1.25,t*1.15);float edge=smoothstep(0.,1.1,in0);vec2 g=wv.xy*mix(.8,1.35,gust)*mix(.55,1.,edge);
        vec3 n=normalize(vec3(-g.x,1.,-g.y)),v=vec3(0.,.7071,.7071),q=reflect(-v,n);float nv=max(dot(n,v),0.),fr=.03+.97*pow(1.-nv,4.);
        vec3 sky=mix(vec3(.93,.95,.965),vec3(.42,.61,.78),smoothstep(.05,.85,q.y));sky=mix(sky,vec3(1.,.965,.90),.35*smoothstep(.2,-.7,q.x));
        float d=smoothstep(0.,min(3.2,w),in0+(ns(p*.9)-.5)*1.1);
        vec3 dp=mix(vec3(.066,.232,.345),vec3(.042,.165,.300),sea),sh=mix(vec3(.225,.440,.490),vec3(.110,.300,.420),sea);c=mix(sh,dp,d);
        c*=mix(1.10,.84,gust);c+=vec3(.06,.15,.175)*smoothstep(.28,.62,wv.z)*(1.-.3*gust);   // light through the crests
        c=mix(c,sky,clamp(fr*2.6,0.,.85));
        vec3 hv=normalize(vec3(-.20,.90,.40));float sp=max(dot(n,hv),0.);c+=vec3(1.,.95,.86)*(pow(sp,420.)*1.25+pow(sp,60.)*.10)*mix(.35,1.,gust);
        float lap=in0+(ns(vec2(A.z*1.6,s2*2.)+vec2(t*.35,0.))-.5)*.20+sin(t*.8+A.z*.7)*.03;c=mix(c,vec3(.86,.92,.94),(1.-smoothstep(.02,.13,lap))*.55);
        float side=dot(N,vec2(-.80,.30))*sign(s2);c*=1.-.30*smoothstep(.0,.6,side)*(1.-smoothstep(.10,.85,in0));}
    }gl_FragColor=vec4(c,al);}`});
const box=(e,o)=>{const r=e.getBoundingClientRect();return{l:r.left,r:r.right,t:r.top-o,b:r.bottom-o,w:r.width,h:r.height,x:(r.left+r.right)/2,y:(r.top+r.bottom)/2-o}};
// the course of the river, taken from where the words and photographs stand. Each point is [x, y, half width], in page pixels and model units
function course(M,W,U){const o=M.getBoundingClientRect().top,b=q=>{const e=$(q,M);return e&&box(e,o)},h=b('.src8'),c8=b('.copy8'),pf=b('.plan8'),is=b('.isle8'),col=b('.isle8 .col'),ph=b('.isle8 .pic8'),t1=b('.shore8 .r1'),t2=b('.shore8 .r2'),qs=all('.quay8 .boat .ph',M).map(e=>box(e,o)),be=b('.berths'),v=b('.say8 .voices'),vh=b('.say8 .band-head'),n=b('.news8 .cards'),nh=b('.news8 .band-head'),th=b('.shore8 .band-head'),pc=b('.pier8 .col'),s=b('.sea8'),phone=innerWidth<=832,P=[],k={},put=(...a)=>P.push(...a);
  if(!phone){const wrap=b('.src8 .wrap'),L=wrap.l+20,R=wrap.r-20,w=R-L,gp=c8.l-pf.r,xb=pf.r+gp*.425,by=h.t+h.h*.5;k.bridge={x:xb,y:by,s:clamp(gp/U/44*1.02,.2,.52)};const hb=k.bridge.s*16.5;
    put([xb,h.t-420,hb],[xb,h.t-60,hb],[xb,by,hb],[xb-w*.008,h.b-90,hb*.9]);
    const xi=(col.r+ph.l)/2;put([lerp(xb,xi,.4)+w*.02,h.b+90,3.5],[xi,is.t+is.h*.36,2.7],[xi,is.b-is.h*.3,2.7],[xi+w*.1,is.b+10,2.7]);
    const xr=R-w*.085,xl=L+w*.085;put([xr-w*.02,t1.t-40,2.7],[xr,t1.t+t1.h*.35,2.6],[xr,t1.b-t1.h*.2,2.6]);const mid=(t1.b+t2.t)/2;put([L+w*.62,mid-14,2],[L+w*.36,mid+14,2]);put([xl,t2.t+t2.h*.25,2.6],[xl,t2.b-t2.h*.15,2.6]);
    const q=qs[0],y=q.y+q.h*.12,hq=q.h*.80/(2*U*K);put([xl-w*.035,q.t-150,2.6],[L-w*.012,y-70,hq*.8],[L+w*.15,y-2,hq],[L+w*.4,y,hq],[L+w*.68,y,hq],[R-w*.02,y+8,hq*.9]);k.quay=y;
    put([W+190,y+230,3],[W+200,be.t-330,3],[be.x+be.w*.2,be.t-70,2.6]);const m=7;for(let i=0;i<=m;i++)put([be.x+Math.sin(i*1.9+.6)*be.w*.045,be.t+be.h*(.06+.88*i/m),2.2]);
    const gy=(be.b+vh.t)/2;put([L+w*.44,gy-6,2.3],[L+w*.2,gy+34,2.3],[xl,v.t+v.h*.15,2.7],[xl,v.b-v.h*.1,2.7]);const ny=(v.b+nh.t)/2;put([L+w*.24,ny-14,2.3],[L+w*.55,ny+8,2.3],[n.r-n.w*.335,n.t+n.h*.4,2.7],[L+w*.62,n.b+20,3.2]);
  }else{const L=0,R=W;k.bridge={x:W*.5,y:lerp(c8.b,pf.t,.44),s:clamp(W/U*.92/44,.2,.6)};const hb=k.bridge.s*16.5;
    const by=k.bridge.y;put([W+260,by-190,hb*.45],[W*.86,by-165,hb*.6],[W*.5,by-70,hb],[W*.5,by,hb],[W*.5,pf.t+10,hb*.95],[W*.56,pf.t+130,hb*.8],[W*.8,pf.b-40,2.8]);
    put([W-6,is.t+40,2.3],[W+8,is.t+is.h*.5,2.1],[W+6,th.b-6,2]);put([W*.5,t1.t-50,1.6],[-40,t1.t+80,2],[-60,t2.b-120,2]);
    const hq=q=>q.h*.74/(2*U*K);qs.forEach((q,i)=>{const y=q.y+q.h*.12,a=i%2?W+70:-70,z=W-a;put([a,q.t-30,2],[W*.22*(i%2?0:1)+W*.78*(i%2?1:0),y,hq(q)],[W*.78*(i%2?0:1)+W*.22*(i%2?1:0),y,hq(q)],[z,q.b+60,2])});
    const x=be.l+30;put([W+50,pc.t-20,2],[W+46,pc.b-30,1.9],[W*.52,be.t-62,1.4],[x+6,be.t-20,1.3]);for(let i=0;i<=6;i++)put([x+Math.sin(i*2)*5,be.t+be.h*(.04+.92*i/6),1.25]);
    const ny=(v.b+nh.t)/2;put([-6,be.b+70,2],[-8,v.t+v.h*.5,2.1],[-4,v.b-20,2],[W*.5,ny,1.5],[W+30,nh.t+10,1.8],[W+40,n.b-160,2],[W*.6,n.b+40,2.6]);}
  put([W*.5,s.t+(phone?70:120),phone?W/U*.42:W/U*.40],[W*.5,s.t+s.h*.42,W/U*.75],[W*.5,s.t+s.h*.72,W/U*1.1],[W*.5,s.b+500,W/U*1.2]);k.sea=s;k.phone=phone;return{P,k}}
const run=M=>view(M,v=>{
  const s=new T.Scene,cam=new T.OrthographicCamera(-1,1,1,-1,.1,400),bx=$('.run8',M),l=light(s,{sky:'#ffffff',ground:'#aebdd8',fill:2.1,power:2.2,sun:'#ffefd8',from:[-14,20,9],shadow:30,map:slim()?1024:2048,soft:5});l.d.shadow.camera.far=160;l.d.shadow.bias=-.0008;
  const mat=porcelain(),u={t:{value:0},sea0:{value:1e5},sea1:{value:2e5}},rm=riverMat(u);let strip=new T.Mesh(new T.BufferGeometry,rm);strip.frustumCulled=false;strip.renderOrder=-3;s.add(strip);
  const sm=new T.ShadowMaterial({color:'#3f5686',opacity:.3,depthWrite:false}),floor=new T.Mesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),sm);floor.receiveShadow=true;floor.renderOrder=-2;s.add(floor);
  const br=bridge(mat);s.add(br.g);const we=wheel(mat);s.add(we.g);const L={};for(const k in LAND)s.add(L[k]=LAND[k](mat));let homes=null;
  // boats, each with its own wash and a soft reflection
  const fleet={};const make=k=>{const g=boat(k);g.night(.55);const r=new T.Group,m=paint({rough:.6});m.transparent=true;m.opacity=.07;m.depthWrite=false;g.layers3.forEach(p=>{const q=new T.Mesh(p.geometry,m);q.renderOrder=-1;r.add(q)});r.scale.y=-1;r.position.y=.04;g.add(r);const f=wake(k==='dq'?8:6.5,1.35);f.renderOrder=-1;g.add(f);g.wash=f.u.k;g.wt=f.u.t;s.add(g);return g};
  for(const k of['dq','el','ed'])fleet[k]=make(k);const guide=make('dq'),tender=make('ed');
  const rod=new Bag;rod.box(1,.09,.42,[.5,.02,0],C.brass);for(const x of[.12,.9])for(const z of[.17,-.17])rod.cyl(.05,.05,.9,[x,-.2,z],'#a57c4e',{seg:6});const jet=new T.InstancedMesh(rod.geometry(),paint({rough:.35,night:.6}),40);const lb=new Bag;lb.cyl(.03,.03,.42,[0,.2,0],C.brass,{seg:6}).ball(.13,[0,.46,0],'#fff1d0',{seg:12,glow:.8});const tips=new T.InstancedMesh(lb.geometry(),jet.material,40);tips.frustumCulled=false;s.add(tips);jet.castShadow=true;jet.frustumCulled=false;s.add(jet);
  let W=2,H=2,U=40,off=0,MH=1,pts=[],cum=[],K1={},want=-1,at=-1,vel=0,piers=[],goal=0,tu=0,open=0,cards=[],ready=false,y0=0;const X=x=>(x-W/2)/U,Z=y=>y/(U*K),V=new T.Vector3;
  const pos=i=>{const f=clamp(i,0,pts.length-1.001),a=f|0,k=f-a,p=pts[a],q=pts[a+1];return{x:lerp(p.x,q.x,k),z:lerp(p.z,q.z,k),tx:lerp(p.tx,q.tx,k),tz:lerp(p.tz,q.tz,k),w:lerp(p.w,q.w,k)}};
  const near=(x,z)=>{let b=0,d=1e9;for(let i=0;i<pts.length;i+=2){const q=(pts[i].x-x)**2+(pts[i].z-z)**2;if(q<d){d=q;b=i}}return[b,Math.sqrt(d)]};
  function build(){W=bx.clientWidth;H=bx.clientHeight;U=clamp(innerWidth/36,19,46);MH=M.offsetHeight;const c=course(M,W,U);K1=c.k;
    const cv=new T.CatmullRomCurve3(c.P.map(p=>new T.Vector3(X(p[0]),p[2],Z(p[1]))),false,'centripetal');cv.arcLengthDivisions=900;const n=Math.ceil(cv.getLength()/.42),sp=cv.getSpacedPoints(n);
    pts=sp.map((p,i)=>{const a=sp[Math.max(0,i-1)],b=sp[Math.min(n,i+1)],d=Math.hypot(b.x-a.x,b.z-a.z)||1;return{x:p.x,z:p.z,w:Math.max(.9,p.y),tx:(b.x-a.x)/d,tz:(b.z-a.z)/d}});
    const Q=[],A=[],Nn=[],I=[];let d=0;pts.forEach((p,i)=>{if(i)d+=Math.hypot(p.x-pts[i-1].x,p.z-pts[i-1].z);const nx=-p.tz,nz=p.tx,o=p.w+RIM+.05;for(const e of[-1,1]){Q.push(p.x+nx*o*e,0,p.z+nz*o*e);A.push(o*e,p.w,d);Nn.push(nx,nz)}if(i){const k=i*2;I.push(k-2,k-1,k,k-1,k+1,k)}});
    const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(Q,3));g.setAttribute('a',new T.Float32BufferAttribute(A,3));g.setAttribute('n',new T.Float32BufferAttribute(Nn,2));g.setIndex(I);strip.geometry.dispose();strip.geometry=g;rm.side=T.DoubleSide;
    u.sea0.value=Z(K1.sea.t-200);u.sea1.value=Z(K1.sea.t+K1.sea.h*.6);floor.scale.set(W/U+4,1,Z(MH)+40);floor.position.z=Z(MH)/2;
    scene();ready=true;v.wake=true}
  function scene(){const o=M.getBoundingClientRect().top,ph=K1.phone,b=q=>{const e=$(q,M);return e&&box(e,o)};
    // words and pictures keep their ground clear
    const keep=all('.src8 .copy8>*,.plan8,.isle8 .col,.isle8 .pic8,.shore8 h2,.shore8 li,.quay8 h2,.quay8 .btn,.quay8 .finder,.quay8 .boat,.quay8 .after,.pier8 .col,.berths li,.say8 h2,.say8 .quote,.news8 h2,.news8 .btn,.news8 li,.sea8 .wrap',M).map(e=>{const r=box(e,o);if(!ph&&e.matches('.pier8 .col'))r.b=b('.berths').b;if(e.matches('.berths li')){if(ph)r.l-=70;else if(r.x<b('.berths').x)r.r+=150;else r.l-=150}return r}).filter(r=>r.w);
    const free=(x,z,w,h,m=12)=>{const l=x*U+W/2,y=z*U*K;return!keep.some(r=>l+w*U/2+m>r.l&&l-w*U/2-m<r.r&&y+w*U*K/2+m>r.t&&y-w*U*K/2-h*U*K-m<r.b)};
    const taken=[],set=(g,x,y,k,ry=0,w=6,h=6)=>{const p=[X(x),Z(y)];g.visible=true;g.position.set(p[0],0,p[1]);g.scale.setScalar(k);g.rotation.y=ry;taken.push([p[0],p[1],w*k]);g.userData.z=p[1]};
    for(const k in L)L[k].visible=false;we.g.visible=false;const B=K1.bridge,bp=pos(near(X(B.x),Z(B.y))[0]);br.g.position.set(bp.x,-.35,bp.z);br.g.scale.setScalar(B.s);br.g.rotation.y=Math.atan2(-bp.tz,bp.tx)+Math.PI/2;for(const q of[-21,-14,14,21])taken.push([bp.x+q*B.s,bp.z,4.5*B.s]);
    const f=clamp(W/1440,.62,1.2)*40/U;
    if(!ph){const h=b('.src8'),r1=b('.shore8 .r1'),r2=b('.shore8 .r2'),hd=b('.shore8 .band-head'),be=b('.berths'),pc=b('.pier8 .col'),vo=b('.say8 .voices'),vh=b('.say8 .band-head'),wr=b('.src8 .wrap'),R=wr.r-20,Lf=wr.l+20,w=R-Lf;
      const c8=b('.copy8');set(L.shard,c8.r-w*.03,h.b+70,.17*f,0,7);set(L.gherkin,c8.l+w*.05,h.b+50,.17*f,0,5);set(L.parliament,Lf+w*.55,hd.b-6,.165*f,0,22);
      set(we.g,R-w*.045,r2.t-4,.0*f+.17*f,-.5,15);set(L.pauls,be.r-be.w*.06,be.t+be.h*.27,.27*f,-.3,11);set(L.battersea,be.l+be.w*.06,be.t+be.h*.20,.19*f,.3,11);set(L.wharf,be.r-be.w*.05,be.t+be.h*.62,.22*f,-.2,11);set(L.dome,be.l+be.w*.13,be.b+66,.15*f,0,17);
    }else{const a=b('.copy8').b,z=b('.plan8').t;set(L.shard,W*.90,lerp(a,z,.40),.17*f*1.4,0,7);set(L.gherkin,W*.1,lerp(a,z,.37),.15*f*1.4,0,5)}
    {const S=K1.sea,q=pos(near(X(W/2),Z(S.t+(ph?70:120)))[0]);set(L.barrier,W/2,S.t+(ph?70:120),W/U*(ph?.33:.27)/18.2,0,20);L.barrier.position.y=-.5;L.barrier.scale.y*=.8}
    // houses stand along the banks, with trees and lamps by the water
    const r=rng(17),houses=[],flats=[],trees=[],lamps=[],spots=[];const clear=(x,z,q)=>!taken.some(t=>(t[0]-x)**2+((t[1]-z)*.9)**2<(t[2]*.62+q)**2);const seaZ=Z(K1.sea.t+20);
    for(let i=3;i<pts.length-3;i++){const p=pts[i];if(p.z>seaZ)break;for(const e of[1,-1]){const nx=-p.tz*e,nz=p.tx*e;
      if(i%5===0){const x=p.x+nx*(p.w+.2),z=p.z+nz*(p.w+.2);if(near(x,z)[1]>p.w-.05&&free(x,z,.2,.7,2))lamps.push([x,z,0,1,1,1])}
      if(i%2===0&&r()<.62){const a=p.w+.85+r()*.35,x=p.x+nx*a,z=p.z+nz*a,k=.7+r()*.5;if(near(x,z)[1]>p.w+.7&&free(x,z,.8,1,6)&&clear(x,z,.4)&&!spots.some(q=>(q[0]-x)**2+(q[1]-z)**2<.55)){spots.push([x,z]);trees.push([x,z,r()*6,k,k,k])}}
      for(let row=0;row<(ph?3:5);row++){if(r()<.2)continue;const a=p.w+2.1+row*1.75+r()*.4,x=p.x+nx*a,z=p.z+nz*a,q=near(x,z);if(q[1]<pts[q[0]].w+1.6)continue;const big=r()<.2,w=big?1+r()*.35:.85+r()*.4,d=.85+r()*.4,h=big?1.5+r()*1.5:.75+r()*.6;
        if(!free(x,z,w+.3,h+.4,16)||!clear(x,z,.8)||spots.some(m=>(m[0]-x)**2+(m[1]-z)**2<(m[2]?1.75:1.0)**2))continue;spots.push([x,z,1]);(big?flats:houses).push([x,z,Math.round(r()*3)*Math.PI/2*(big?0:1)+Math.atan2(-p.tz,p.tx)*(Math.abs(p.tx)>.7?1:0),w,h,d])}}}
    if(homes){s.remove(homes);homes.children.forEach(m=>m.dispose())}homes=town(mat,{houses,flats,trees,lamps});s.add(homes);
    // brass jetties: one to every pier name
    const k=new T.Object3D;let n=0;piers=all('.berths li',M).map(e=>{const c=box(e,o),i=near(X(K1.phone?c.l-20:be0(o)),Z(c.y))[0],p=pts[i],side=c.x>p.x*U+W/2?1:-1,x0=p.x+side*(p.w-.75),x1=side>0?X(c.l-6):X(c.r+6),len=Math.max(.8,Math.abs(x1-x0));k.position.set(x0+side*len,-.1,p.z);k.rotation.set(0,side>0?Math.PI:0,0);k.scale.set(len,1,1);k.updateMatrix();jet.setMatrixAt(n,k.matrix);k.position.set(x0+side*.12,-.08,p.z);k.rotation.set(0,0,0);k.scale.setScalar(1);k.updateMatrix();tips.setMatrixAt(n++,k.matrix);return{e,i,side}});
    cards=all('.quay8 .boat',M).map((e,j)=>{const c=box($('.ph',e),o);if(!K1.phone||1){const p=pos(near(X(c.x),Z(c.y+c.h*.12))[0]);return{e,g:fleet[e.dataset.k],x:X(c.x),z:p.z,dir:p.tx>=0?1:-1,a:1,w:c.w/U}}});
    jet.count=tips.count=n;jet.instanceMatrix.needsUpdate=tips.instanceMatrix.needsUpdate=true}
  const be0=o=>box($('.berths',M),o).x;
  let tm=0;const again=()=>{clearTimeout(tm);tm=setTimeout(()=>{if(M.offsetHeight!==MH||bx.clientWidth!==W){v.size=true;kick()}},120)};new ResizeObserver(again).observe(M);
  const shift=()=>{y0=Math.round(clamp(-M.getBoundingClientRect().top-(H-innerHeight)/2,0,Math.max(0,MH-H)));bx.style.transform=`translate3d(0,${y0}px,0)`};addEventListener('scroll',()=>{shift();v.wake=true},{passive:true});
  all('.berths a',M).forEach(a=>{const go=()=>{goal=[...a.closest('ul').children].indexOf(a.closest('li'))};a.addEventListener('pointerenter',go);a.addEventListener('focus',go)});
  return{scene:s,camera:cam,size(){build();cam.left=-W/2/U;cam.right=W/2/U;cam.top=H/2/U;cam.bottom=-H/2/U;shift()},
   frame({t,dt,first}){if(!ready)return;shift();u.t.value=t;const zc=Z(y0+H/2);cam.position.set(0,70,zc+70);cam.lookAt(0,0,zc);cam.updateMatrixWorld();
    l.d.position.set(-26,34,zc+30);l.d.target.position.set(0,0,zc);const R0=Math.max(W/U*.56,H/U*.85);const sc=l.d.shadow.camera;if(Math.abs(sc.right-R0)>.5){sc.left=sc.bottom=-R0;sc.right=sc.top=R0;sc.updateProjectionMatrix()}
    const lo=Z(y0)-9,hi=Z(y0+H)+12;[br.g,we.g,...Object.values(L)].forEach(g=>{const z=g.position.z;if(g.userData.z!==undefined||g===br.g)g.visible=z>lo&&z<hi&&(g===br.g||g.userData.on!==false)});
    open=first&&calm?.8:damp(open,.84,.9,dt);br.open(open);we.wheel.rotation.z=t*.05;
    // the Dixie Queen leads the way down the page
    const sy=y0+H/2,top=-M.getBoundingClientRect().top;let aim=Math.min(Z(top+innerHeight*lerp(K1.phone?.77:.665,.56,clamp(top/500))),Z(K1.sea.t+K1.sea.h*(K1.phone?.32:.30))),i0=0;{let a=0,b=pts.length-1;for(let i=0;i<pts.length;i++)if(pts[i].z>=aim){b=i;break}want=b}
    if(at<0||first||Math.abs(pts[Math.round(at)].z-pts[want].z)*U*K>innerHeight*1.1){at=want;vel=0}const gap=want-at,max=calm?1e6:26;vel=damp(vel,clamp(gap*2.2,-max,max),4,dt);at=clamp(at+(calm?gap:vel*dt),0,pts.length-2);
    const gp=pos(at);if(guide.ry===undefined)guide.ry=Math.atan2(-gp.tz,gp.tx);const ry=Math.atan2(-gp.tz,gp.tx);let dr=((ry-guide.ry+Math.PI)%6.28319+6.28319)%6.28319-Math.PI;guide.ry+=first?dr:dr*(1-Math.exp(-5*dt));const small=K1.phone?.62:clamp(gp.w/3.1,.6,.86);guide.k=guide.k?damp(guide.k,small,2,dt):small;
    const quay=!K1.phone&&Math.abs(gp.z*U*K-K1.quay)<150,hide=quay?0:1;guide.a=guide.a===undefined?hide:damp(guide.a,hide,5,dt);guide.visible=guide.a>.02;
    guide.position.set(gp.x,-D+.05+Math.sin(t*.9)*.03,gp.z);guide.rotation.set(Math.sin(t*.7)*.015,guide.ry,Math.sin(t*.8)*.01);guide.scale.setScalar(guide.k*guide.a);guide.wt.value=t;guide.wash.value=clamp(Math.abs(vel)/9+.28);
    // the three boats at their moorings: the ones that are too small go pale and drop back
    cards.forEach((c,j)=>{const g=c.g,no=c.e.classList.contains('no'),k=K1.phone?.95:clamp(c.w/11.6,.6,1);c.a=first?(no?0:1):damp(c.a,no?0:1,4,dt);g.visible=c.z>lo&&c.z<hi;g.position.set(c.x+(calm?0:Math.sin(t*.3+j*2)*.08),-D+.05+Math.sin(t*.8+j*1.7)*.035,c.z-(1-c.a)*.75);g.rotation.set(Math.sin(t*.6+j)*.014,(c.dir>0?0:Math.PI)+.12+Math.sin(t*.25+j)*.02,Math.sin(t*.7+j)*.01);g.scale.setScalar(k*lerp(.86,1,c.a));g.mat.emissive.setScalar((1-c.a)*.5);g.wt.value=t;g.wash.value=.22});
    // a small boat calls at the pier under the pointer
    if(piers.length){const q=piers[clamp(goal,0,piers.length-1)];tu=first||!tu?q.i:damp(tu,q.i,calm?99:1.6,dt);const p=pos(tu),d=q.i-tu;tender.visible=p.z>lo&&p.z<hi;const y=Math.atan2(-p.tz,p.tx);tender.position.set(p.x+q.side*p.w*.42,-D+.05+Math.sin(t)*.03,p.z);const flip=d<-2?Math.PI:0;tender.fl=tender.fl===undefined?0:damp(tender.fl,flip,3,dt);tender.rotation.set(0,y+tender.fl,0);tender.scale.setScalar(K1.phone?.32:.5);tender.wt.value=t;tender.wash.value=clamp(Math.abs(d)/12);piers.forEach((e,j)=>e.e.classList.toggle('here',j===goal))}
   }}},{through:false,res:.92});
export default function(){const M=$('main');M.classList.add('flow8');run(M)}
