// Home 2: one unbroken voyage. The page scroll sails the Dixie Queen from Putney by day to the Thames Barrier by night.
import {T,C,Bag,view,all,$,clamp,lerp,ease,damp,calm,slim,pointer,people,wake,pin,sparks,project,step} from './kit.js';
import {london,curve,point,dir,uAt,at,near,W} from './london.js';import {boat} from './boats.js';
export default function(){
  const root=$('.voyage');if(!root)return;const secs=all('[data-leg]',root),caps=all('.caps li',root),boards=all('.boards li',root),dots=all('.pier-dots a',root),capBox=$('.caps',root);
  view(root,()=>{
    const L=london(),{scene}=L,cam=new T.PerspectiveCamera(38,1,.4,2600),dq=boat('dq'),el=boat('el'),ed=boat('ed');scene.add(dq,el,ed);
    const guests=people(46,null,5);dq.add(guests);const rs=n=>{const x=Math.sin(n*127.1)*43758.5;return x-Math.floor(x)};for(let i=0;i<46;i++)i<30?guests.put(i,1.5+rs(i)*2.6,1.22,(rs(i+50)-.5)*1.7,rs(i+9)*6.3,.36+rs(i+3)*.06):guests.put(i,-4.4+rs(i)*2.7,1.95,(rs(i+50)-.5)*1.6,rs(i+9)*6.3,.36+rs(i+3)*.06);guests.done();
    const foam=wake(10,2.4);dq.add(foam);const boom=sparks(8,150);scene.add(boom);boom.u.size.value=13;
    // a beam of light on every pier
    const beam=new T.InstancedMesh(new T.CylinderGeometry(1.6,1.6,1,10,1,true).translate(0,.5,0),new T.MeshBasicMaterial({color:'#ffcf8f',transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,fog:false}),dots.length),pads=new T.InstancedMesh(new T.SphereGeometry(4.6,14,8),new T.MeshBasicMaterial({color:'#ffd9a3',fog:false,transparent:true,opacity:0}),dots.length),o=new T.Object3D,spot=dots.map(d=>{const p=at(+d.dataset.x,+d.dataset.y),u=near(p).u;return point(u)});beam.frustumCulled=pads.frustumCulled=false;scene.add(beam,pads);
    // the news stands on three floating stages
    const u0=uAt(.0086,51.5012),stages=new T.Group,frames=[];scene.add(stages);{const b=new Bag;boards.forEach((_,i)=>{const p=point(u0),t=dir(u0),n=new T.Vector3(t.z,0,-t.x),q=p.clone().addScaledVector(t,(1-i)*12.8).addScaledVector(n,-5+Math.abs(i-1)*2.6),f=new T.Matrix4().makeBasis(t.clone().negate(),new T.Vector3(0,1,0),n.clone()).setPosition(q);const face=new T.Matrix4().makeRotationY((i-1)*-.32);f.multiply(face);frames.push(f);
      b.within(f,b=>{b.box(12.4,.7,5,[0,.1,0],'#cfc7da').box(11.6,.12,4.4,[0,.5,0],'#8a6a4b');for(const x of[-5.6,5.6])b.cyl(.13,.13,10.6,[x,5.6,.0],'#3b3350',{seg:6});b.box(11.6,.18,.18,[0,10.8,0],'#3b3350').box(11.4,8.6,.12,[0,6.3,.14],'#241742');for(let k=0;k<9;k++)b.ball(.13,[-5.4+k*1.35,11.05,0],'#ffe0b0',{seg:5,glow:2.4})})});stages.add(b.mesh(L.mat,false))}
    const corner=(f,h)=>[[-5.6,10.6],[5.6,10.6],[5.6,10.6-h],[-5.6,10.6-h]].map(p=>new T.Vector3(p[0],p[1],-.02).applyMatrix4(f));
    // stops: u is the boat's place on the river, eye and look are in the boat's own frame unless a landmark is given
    const U={put:uAt(-.2120,51.4668),put2:uAt(-.1990,51.4640),bat:uAt(-.1490,51.4848),bat2:uAt(-.1380,51.4850),wes:uAt(-.1236,51.4972),eye:uAt(-.1212,51.5045),lon:uAt(-.0822,51.5073),tb:L.bridge.u,ber:uAt(-.0665,51.5033),el:uAt(-.0570,51.5024),ed:uAt(-.0480,51.5028),dog:uAt(-.0290,51.4950),gre:uAt(-.0120,51.4838),gre2:uAt(-.0060,51.4842),o2:uAt(.0060,51.5072),bar:uAt(.0325,51.4964)};
    const eyeAt=(x,y,z)=>new T.Vector3(x,y,z).applyMatrix4((L.eye.group.updateMatrixWorld(),L.eye.group.matrixWorld)),onNews=(x,y,z)=>new T.Vector3(x,y,z).applyMatrix4(frames[1]),side=(u,a,b,y)=>{const p=point(u),t=dir(u);return new T.Vector3(p.x+t.x*a-t.z*b,y,p.z+t.z*a+t.x*b)};
    const moor=(g,u,z)=>{const t=dir(u);g.position.copy(side(u,0,z,0));g.rotation.y=Math.atan2(-t.z,t.x)};moor(el,U.el,-3);moor(ed,U.ed,-3);
    const mid=point(uAt(-.0900,51.5085)),V=(x,y,z)=>new T.Vector3(x,y,z);
    // [leg + part, boat u, eye, look, time of day, bridge, sideways shift, lift, field of view]
    const K=[
     [0,U.put,V(19,4.2,11),V(-1,3.4,0),0,0,0,-.2,38],[.55,U.put+.006,V(17,3.4,14),V(0,2.4,0),0,0,0,-.17,38],
     [1,U.put2,V(3,3.6,20),V(0,1.6,0),.05,0,.25,0,36],[1.3,U.bat-.03,V(-13,6,16),V(3,2,-2),.1,0,.25,0,38],[1.65,U.bat,V(-12,5,17),V(3,3.4,-3),.16,0,.25,0,40],[1.97,U.bat2,V(-15,9,9),V(12,3,0),.25,0,.12,0,40],
     [2.08,U.wes,eyeAt(-24,9,52),eyeAt(-4,13,0),.4,0,.12,0,38],[2.2,U.wes+.004,eyeAt(-3,15,45),eyeAt(0,16,0),.5,0,.2,0,38],[2.86,U.eye,eyeAt(4,13,45),eyeAt(0,16,0),.8,0,.2,0,38],[2.98,U.eye+.01,eyeAt(20,16,46),eyeAt(4,12,0),.9,0,.1,0,38],
     [3.05,U.lon,V(-21,8,6),V(10,6,0),1.35,0,0,0,40],[3.35,U.tb-.022,V(-19,4.6,5),V(12,7.6,0),1.55,.6,0,0,42],[3.68,U.tb-.004,V(-15,2.6,-5),V(10,7,0),1.75,1,0,0,46],[3.95,U.tb+.012,V(-17,5,-3),V(12,5,0),2.0,1,0,0,44],
     [4.04,U.tb+.02,V(9,4.4,14),V(-3,3.4,0),2.4,1,.2,0,40],[4.28,U.tb+.026,V(15,3.2,8),V(-3,3.4,0),2.7,.5,.2,0,40],[4.44,U.el+.014,side(U.el,9,12,3),side(U.el,0,-3,2),2.85,0,.2,0,32],[4.62,U.el+.016,side(U.el,3,12,2.4),side(U.el,0,-3,2),2.9,0,.2,0,32],[4.78,U.ed+.02,side(U.ed,8,8,2.6),side(U.ed,0,-3,1.5),3,0,.2,0,34],[4.99,U.ed+.022,side(U.ed,4,9,2.2),side(U.ed,0,-3,1.5),3,0,.2,0,34],
     [5.06,U.gre-.02,V(-22,5,-14),V(8,10,8),3,0,.2,0,46],[5.9,U.gre2,V(-20,4,-17),V(8,12,9),3,0,.2,0,46],
     [6.1,U.o2-.012,onNews(-7,7,38),onNews(0,6,0),3,0,0,-.03,40],[6.82,U.o2,onNews(5,6,37),onNews(0,6,0),3,0,0,-.03,40],
     [7.12,U.o2+.01,mid.clone().add(V(0,1500,620)),mid.clone().add(V(0,0,40)),3,0,0,0,40],[7.8,U.o2+.02,mid.clone().add(V(0,1440,560)),mid.clone().add(V(0,0,40)),3,0,0,0,40],
     [8.15,U.bar-.006,V(-50,15,10),V(20,3,0),3,0,0,.2,40],[9,U.bar,V(-44,11,6),V(20,3,0),3,0,0,.2,40]];
    const fr=new T.Matrix4,a=new T.Vector3,b=new T.Vector3,e=new T.Vector3,f=new T.Vector3,isWorld=k=>(k>=6&&k<=9)||(k>=16&&k<=19)||(k>=22&&k<=25);let sm=null,fired=0,last=-1,asp=1;
    const hide=(n,v)=>{n.style.visibility=v?'visible':'hidden'};
    const legs=()=>{const m=innerHeight*.5;let k=0;secs.forEach((s,i)=>{const r=s.getBoundingClientRect(),t=(m-r.top)/r.height;if(t>=0)k=i+clamp(t,0,.9999)});return k};
    return{scene,camera:cam,size(x){asp=x},before(R,v){L.water.reflect(R,scene,cam,v.w<900?384:512)},frame({t,dt,first,still,v}){
      let k=legs();if(calm)k=k>=2&&k<3?2.18+.2*Math.floor((k-2)*4):[.3,1.5,2.5,3.5,4.36,5.5,6.5,7.5,8.6][Math.floor(k)];sm=first||sm===null||calm?k:damp(sm,k,5,dt);if(Math.abs(sm-k)<.0004)sm=k;if(sm!==k)v.wake=true;
      let i=0;while(i<K.length-2&&K[i+1][0]<=sm)i++;const A=K[i],B=K[i+1],q=ease(clamp((sm-A[0])/(B[0]-A[0]))),ph=slim();
      const u=lerp(A[1],B[1],q),p=point(u),d=dir(u);dq.position.set(p.x,Math.sin(t*.9)*.03,p.z);dq.rotation.set(Math.sin(t*.7)*.008,Math.atan2(-d.z,d.x),Math.sin(t*.55)*.006);fr.makeRotationY(dq.rotation.y).setPosition(p.x,0,p.z);foam.u.t.value=t;
      a.copy(A[2]);b.copy(A[3]);e.copy(B[2]);f.copy(B[3]);if(!isWorld(i)){a.applyMatrix4(fr);b.applyMatrix4(fr)}if(!isWorld(i+1)){e.applyMatrix4(fr);f.applyMatrix4(fr)}a.lerp(e,q);b.lerp(f,q);
      const far=a.distanceTo(b),wide=asp<1?lerp(1,Math.min(1.75,1.2/asp),1-0):1;a.sub(b).multiplyScalar(sm>6.9&&sm<8.1?lerp(1,Math.max(1,1.72/asp),step(6.95,7.12,sm)*(1-step(7.85,8.05,sm))):1).add(b);if(!calm){a.x+=Math.sin(t*.21)*far*.008+pointer.x*far*.012;a.y+=Math.sin(t*.27)*far*.005-pointer.y*far*.008}
      const top=step(6.95,7.12,sm)*(1-step(7.85,8.05,sm));a.y=Math.max(a.y,1.1);cam.position.copy(a);cam.up.set(0,1,0);cam.lookAt(b);cam.fov=wide===1?lerp(A[8],B[8],q):2*Math.atan(Math.tan(lerp(A[8],B[8],q)*Math.PI/360)*(sm>6.9&&sm<8.1?1:wide))*180/Math.PI;
      const sh=ph?0:lerp(A[6],B[6],q),up=lerp(A[7],B[7],q)+(ph?(sm<1?.02:sm>7&&sm<8?.02:sm>=8?.2:.2):0);cam.setViewOffset(v.w,v.h,-sh*v.w,up*v.h,v.w,v.h);cam.updateProjectionMatrix();cam.updateMatrixWorld();cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
      const n=L.time(lerp(A[4],B[4],q));for(const g of[dq,el,ed]){g.night(n*1.5);g.mat.u.uLift.value=n*n*.3}L.bridge.open(lerp(A[5],B[5],q));L.sky.position.copy(cam.position);L.water.u.t.value=t;
      const s=sm<3?[-.5+sm*.1,.62-.12*sm,.6]:sm<4.2?[-1,.13,.12]:[.9,.42,-.5];L.sunTo(a.set(...s).normalize());
      // the map from the air: no haze, and the river itself lights up
      cam.near=top>.3?6:.4;cam.far=top>.02?14000:2600;scene.fog.near=lerp(120,14000,top);scene.fog.far=lerp(460,20000,top);L.water.u.fogA.value=lerp(150,14000,top);L.water.u.fogB.value=lerp(420,20000,top);if(top>0){L.water.u.deep.value.lerp(a2.set(C.tide),top*.9);L.water.u.sky.value.lerp(a2,top*.9)}L.city.value=n*(1+top*3);L.land.material.color.set('#fff').lerp(a2.set('#5a4390'),top);L.wide.material.color.set('#e7e2ea').lerp(a2.set('#4d3a7c'),top);L.water.u.glit.value=.8*(1-top);L.water.u.mir.value=.7*(1-top);
      beam.material.opacity=.34*top;pads.material.opacity=top;beam.visible=pads.visible=top>.01;if(beam.visible){spot.forEach((s,j)=>{const g=ease(clamp(top*2.4-j*.08));o.position.copy(s);o.scale.set(1,Math.max(.01,g*(60+14*Math.sin(t*1.3+j))),1);o.updateMatrix();beam.setMatrixAt(j,o.matrix);o.scale.setScalar(Math.max(.01,g));o.updateMatrix();pads.setMatrixAt(j,o.matrix)});beam.instanceMatrix.needsUpdate=pads.instanceMatrix.needsUpdate=true}
      const cw=v.box.clientWidth,ch=v.box.clientHeight;
      if(last!==(sm|0)||(top>0)){dots.forEach((x,j)=>{const g=project(spot[j],cam,cw,ch);x.style.transform=`translate(${g[0].toFixed(1)}px,${g[1].toFixed(1)}px)`;x.style.opacity=clamp(top*2.2-j*.05);hide(x,top>.45)})}last=sm|0;
      // four photographs ride on the London Eye
      const inEye=sm>1.9&&sm<3.1,go=(x=>{const i=Math.min(2,Math.floor(x));return i+ease(clamp((x-i-.28)/.72))})(clamp((sm-2.18)/.6)*3);L.eye.wheel.rotation.z=inEye?-(go*Math.PI/4):t*.05;
      if(inEye){L.eye.group.updateMatrixWorld(true);const foc=ph?-Math.PI/2:Math.PI,vis=step(2.1,2.17,sm)*(1-step(2.84,2.9,sm));caps.forEach((c,j)=>{const an=foc+j*Math.PI/4+Math.PI/32*0,w=a.set(Math.cos(an)*L.eye.R,Math.sin(an)*L.eye.R,.4).applyMatrix4(L.eye.wheel.matrixWorld),g=project(w,cam,cw,ch),near=clamp(1-Math.abs(j-go)*1.15),z=lerp(ph?.2:.26,1,ease(near));
        c.style.transform=`translate(${g[0].toFixed(1)}px,${g[1].toFixed(1)}px) translate(-50%,-50%) scale(${z.toFixed(3)})`;c.style.opacity=vis;c.style.zIndex=Math.round(near*10);hide(c,vis>.02);c.classList.toggle('front',near>.55)})}else caps.forEach(c=>hide(c,false));
      // news pages stand in the scene itself
      const nv=sm>5.95&&sm<7.06;boards.forEach((c,j)=>{if(!nv){hide(c,false);return}if(ph){c.style.transform='';hide(c,true);return}c.style.opacity=step(5.97,6.1,sm)*(1-step(6.9,6.99,sm));pin(c,corner(frames[j],11.2*c.offsetHeight/c.offsetWidth),cam,cw,ch)});stages.visible=!ph;
      if(sm>4.9&&sm<6.05&&!still&&t-fired>.75){fired=t;const g=side(U.gre2,rs(t)*36-12,20+rs(t+1)*26,17+rs(t+2)*13);boom.fire(g,['#ffcf87','#9fc6f5','#ff8fa6','#fff3dc','#d7b3ff'][rs(t+3)*5|0],t)}boom.u.t.value=still?t+(calm?0:0):t;boom.u.px.value=v.h*.9;boom.visible=sm>4.8&&sm<6.2;
      if(calm&&boom.visible&&!boom.set){boom.set=1;[0,1,2,3].forEach(j=>boom.fire(side(U.gre2,-8+j*11,24+j*4,20+j%2*7),['#ffcf87','#9fc6f5','#ff8fa6','#fff3dc'][j],t-.7))}
    }}},{direct:true});
}
const a2=new T.Color;
