// The Thames from Putney to the Thames Barrier, laid out from the river's real course. Buildings and boats are drawn larger than scale.
import {T,C,Bag,paint,water,rng,lerp,clamp,place,light} from './kit.js';
const LL=[[-.2330,51.4712],[-.2230,51.4700],[-.2160,51.4690],[-.2020,51.4640],[-.1880,51.4650],[-.1800,51.4745],[-.1725,51.4811],[-.1670,51.4830],[-.1500,51.4848],[-.1440,51.4845],[-.1270,51.4870],[-.1248,51.4915],[-.1235,51.5015],[-.1205,51.5055],[-.1169,51.5086],[-.1040,51.5106],[-.0970,51.5095],[-.0877,51.5079],[-.0795,51.5070],[-.0735,51.5040],[-.0600,51.5030],[-.0500,51.5020],[-.0360,51.5085],[-.0285,51.5050],[-.0290,51.4950],[-.0230,51.4870],[-.0095,51.4835],[-.0010,51.4865],[.0010,51.4950],[-.0010,51.5055],[.0050,51.5080],[.0085,51.5020],[.0190,51.4950],[.0367,51.4970],[.0470,51.4985],[.0600,51.4970]];
export const S=1.45,W=15;   // world units per map unit, half the river's width
export const at=(lon,lat)=>new T.Vector3((lon+.2230)*4440*S,0,((51.5106-lat)*4440/.6225+78)*S);
export const curve=new T.CatmullRomCurve3(LL.map(p=>at(...p)),false,'centripetal');curve.arcLengthDivisions=1200;
const N=1400,PT=curve.getSpacedPoints(N),L=curve.getLength();
export const near=v=>{let b=0,d=1e9;for(let i=0;i<=N;i++){const q=(PT[i].x-v.x)**2+(PT[i].z-v.z)**2;if(q<d){d=q;b=i}}return{u:b/N,d:Math.sqrt(d)}};
export const point=u=>curve.getPointAt(clamp(u)),dir=u=>curve.getTangentAt(clamp(u,.001,.999));
export const uAt=(lon,lat)=>near(at(lon,lat)).u;
// a spot beside the river: u along it, side -1 north / +1 south, out = distance from the bank
const beside=(u,side,out)=>{const p=point(u),t=dir(u);return{x:p.x-t.z*side*(W+out),z:p.z+t.x*side*(W+out),ry:Math.atan2(-t.z,t.x)}};

const mats=[];const P=o=>{const m=paint(o);mats.push(m);return m};
const marks=[];   // keep ordinary buildings off the landmarks
const put=(x,z,r)=>marks.push([x,z,r]);

export function towerBridge(g,mat){
  const u=uAt(-.0755,51.5055),p=point(u),t=dir(u),ry=Math.atan2(-t.z,t.x)+Math.PI/2,b=new Bag,st='#d8cbb4',rf='#5b6f8c',te='#6fb3cf',wh='#f4f3ee';
  for(const s of[1,-1]){const X=s*7.6;
    b.box(5.4,3.2,7.4,[X,1.2,0],'#b9ab95').box(4,12.4,4.4,[X,8.6,0],st);
    for(const a of[1,-1])for(const c of[1,-1]){b.cyl(.72,.78,15.4,[X+a*1.9,9.4,c*2.1],'#e4d9c4',{seg:8}).cyl(.02,.8,2.7,[X+a*1.9,18.4,c*2.1],rf,{seg:8}).cyl(.03,.03,.9,[X+a*1.9,20,c*2.1],C.gold,{seg:4})}
    b.geo(new T.ConeGeometry(2.9,4.2,4),rf,{at:[X,17,0],r:[0,Math.PI/4,0]}).cyl(.05,.05,1.6,[X,19.6,0],C.gold,{seg:4});
    for(const c of[1,-1]){for(const[y,h]of[[5.7,1.6],[8.6,1.5],[11.3,1.5]])for(let i=-1;i<=1;i++)b.box(.55,h,.1,[X+i*.95,y,c*2.22],'#4a4a63',{glow:.9});b.box(2.6,.9,.12,[X,14.2,c*2.2],'#efe6d3')}
    for(const a of[1,-1])for(const y of[5.7,8.6,11.3])b.box(.1,1.4,.9,[X+a*2.02,y,0],'#4a4a63',{glow:.9});
    b.box(4.6,.3,5,[X,10,0],'#efe6d3').box(4.6,.3,5,[X,7.2,0],'#efe6d3').box(4.7,.35,5.1,[X,14.9,0],'#efe6d3');
    // side spans hang from curved chains
    const x1=s*9.4,x2=s*20;b.box(10.8,.5,4.2,[(x1+x2)/2,4.1,0],te);b.box(10.8,.16,3.6,[(x1+x2)/2,4.42,0],'#8d8896');
    for(const z of[2,-2]){let q;for(let i=0;i<=10;i++){const k=i/10,n=[lerp(x1,x2,k),4.6+7.4*Math.pow(1-k,2.1),z];if(q){b.rod(q,n,.17,te);b.rod([q[0],q[1]-.8*(1-k),z],[n[0],n[1]-.8*(1-k),z],.1,wh)}b.rod([n[0],4.3,z],n,.05,wh);q=n}}
    b.box(3.4,7,5.2,[s*21.4,4,0],st);b.geo(new T.ConeGeometry(2.9,2.2,4),rf,{at:[s*21.4,8.6,0],r:[0,Math.PI/4,0]});
  }
  for(const z of[1.35,-1.35]){b.box(11.4,1.1,.9,[0,12.6,z],wh).box(11.4,.16,1.1,[0,13.2,z],te).box(11.4,.16,1.1,[0,12.05,z],te);for(let i=0;i<9;i++)b.box(.7,.6,.95,[-4.8+i*1.2,12.62,z],'#7fb7d0',{glow:.35})}
  const o=new T.Group;o.add(b.mesh(mat,false));const leaf=[1,-1].map(s=>{const l=new Bag;l.box(5.7,.45,4,[-s*2.85,0,0],te).box(5.7,.14,3.4,[-s*2.85,.28,0],'#8d8896');for(const z of[1.95,-1.95]){l.box(5.7,.5,.1,[-s*2.85,.55,z],wh);for(let i=0;i<5;i++)l.box(.1,.5,.14,[-s*(.6+i*1.1),.55,z],te)}const m=l.mesh(mat,false);m.position.set(s*5.7,4,0);m.userData.s=s;o.add(m);return m});
  o.position.set(p.x,0,p.z);o.rotation.y=ry;g.add(o);put(p.x,p.z,30);
  return{u,open:k=>leaf.forEach(m=>m.rotation.z=-m.userData.s*k*1.32),group:o}}
export function eye(g,mat){
  const u=uAt(-.1205,51.5035),s=beside(u,1,-1.5),o=new T.Group,w=new T.Group,b=new Bag,f=new Bag,R=13,n=32;
  b.geo(new T.TorusGeometry(R,.17,6,96),C.white).geo(new T.TorusGeometry(R-1.1,.12,5,96),C.white,{at:[0,0,.55]}).geo(new T.TorusGeometry(R-1.1,.12,5,96),C.white,{at:[0,0,-.55]});
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2,c=Math.cos(a),q=Math.sin(a);b.rod([0,0,i%2?.5:-.5],[c*(R-1.1),q*(R-1.1),i%2?.55:-.55],.025,'#e6e9f2',{seg:3});b.rod([c*R,q*R,0],[c*(R-1.1),q*(R-1.1),.55],.06,C.white,{seg:3}).rod([c*R,q*R,0],[c*(R-1.1),q*(R-1.1),-.55],.06,C.white,{seg:3});b.geo(new T.SphereGeometry(.62,10,7),'#9fc4e8',{at:[c*(R+.85),q*(R+.85),0],s:[1,.72,.72],r:[0,0,0],glow:.75})}
  b.cyl(.55,.55,2.6,[0,0,0],C.white,{r:[Math.PI/2,0,0]});
  f.rod([0,R+3.2,0],[-6.4,0,-7],.36,C.white,{seg:8}).rod([0,R+3.2,0],[6.4,0,-7],.36,C.white,{seg:8}).cyl(.4,.4,3,[0,R+3.2,-1],C.white,{r:[Math.PI/2,0,0]}).box(17,1.1,2.4,[0,.9,1],'#cfd3de').box(9,1.6,3,[0,1.4,-8],'#cfd3de');
  w.add(b.mesh(mat,false));w.position.y=R+3.2;o.add(w,f.mesh(mat,false));o.position.set(s.x,0,s.z);o.rotation.y=s.ry+Math.PI;g.add(o);put(s.x,s.z,17);return{u,wheel:w,group:o,R:R+.85,n}}
export function westminster(g,mat){
  const u=uAt(-.1240,51.4995),s=beside(u,-1,5),b=new Bag,st='#dcc79c',dk='#b79d6d';
  b.box(24,5,6,[-14,3.2,0],st).box(24,.4,6.4,[-14,5.8,0],dk);for(let i=0;i<22;i++)for(const z of[3.05,-3.05]){b.box(.24,6.6,.24,[-25.5+i*1.1,4,z],dk);b.cyl(.01,.2,.9,[-25.5+i*1.1,7.6,z],dk,{seg:4});for(const y of[2.4,4.4])b.box(.5,1.2,.08,[-25+i*1.1,y,z],'#57506a',{glow:.8})}
  b.box(5,15,5,[-27.6,8,-1.5],st);for(const a of[1,-1])for(const c of[1,-1])b.cyl(.5,.5,17,[-27.6+a*2.4,8.6,-1.5+c*2.4],dk,{seg:6}).cyl(.01,.6,1.8,[-27.6+a*2.4,18,-1.5+c*2.4],'#6d6a72',{seg:6});b.cyl(.06,.06,4,[-27.6,17.5,-1.5],C.white);
  b.cyl(1.2,1.5,5,[-14,8,0],st,{seg:8}).cyl(.02,1.3,5,[-14,13,0],'#6d6a72',{seg:8});
  // the clock tower
  b.box(3,17,3,[1,9.4,0],st);for(const a of[1,-1])for(const c of[1,-1])b.box(.36,18,.36,[1+a*1.45,9.8,c*1.45],dk);b.box(3.5,3.5,3.5,[1,18.8,0],'#e9d8b2');for(let i=0;i<4;i++){const q=i*Math.PI/2;b.cyl(1.35,1.35,.12,[1+Math.sin(q)*1.78,18.8,Math.cos(q)*1.78],'#fffaf0',{seg:22,r:[Math.PI/2*Math.cos(q),0,-Math.PI/2*Math.sin(q)],glow:.75});b.within(new T.Matrix4().makeRotationY(q).premultiply(new T.Matrix4().makeTranslation(1,18.8,0)),b=>b.box(.12,.95,.05,[0,.4,1.88],C.deep).box(.65,.12,.05,[.28,0,1.88],C.deep))}
  b.geo(new T.ConeGeometry(2.6,2.4,4),'#4d5a63',{at:[1,21.7,0],r:[0,Math.PI/4,0]}).box(1.7,1.3,1.7,[1,23,0],C.gold).geo(new T.ConeGeometry(1.35,3.6,4),'#4d5a63',{at:[1,25.3,0],r:[0,Math.PI/4,0]}).cyl(.05,.05,1.6,[1,27.6,0],C.gold);
  const m=b.mesh(mat,false);m.position.set(s.x,0,s.z);m.rotation.y=s.ry;g.add(m);const v=new T.Vector3(-13,0,0).applyAxisAngle(new T.Vector3(0,1,0),s.ry);put(s.x+v.x,s.z+v.z,20);put(s.x,s.z,9);return{u}}
function arch(g,mat,lon,lat,col,o={}){   // a plain arched bridge
  const u=uAt(lon,lat),p=point(u),t=dir(u),b=new Bag,n=o.n||3,sp=2*W/n,y=o.y||5.2;b.box(2*W+16,.5,o.w||3.4,[0,y+.1,0],col);for(const z of[1,-1])b.box(2*W+16,.5,.14,[0,y+.55,z*(o.w||3.4)/2],o.rail||C.white);
  if(!o.thin)for(let i=0;i<n;i++){const x=-W+sp*(i+.5),s=new T.Shape;s.moveTo(-sp/2,y);s.lineTo(-sp/2,1.4);s.absellipse(0,1.4,sp/2-.35,y-1.75,Math.PI,0,true);s.lineTo(sp/2,1.4);s.lineTo(sp/2,y);s.closePath();b.slab(s,(o.w||3.4)*.9,[x,0,0],o.side||col,{seg:14})}
  for(let i=1;i<n;i++)b.box(o.thin?.5:1.1,y,o.w?o.w+.6:4.2,[-W+sp*i,y/2-1.2,0],o.pier||C.stone);if(o.lamps!==0)for(let i=0;i<=8;i++)for(const z of[1,-1])b.ball(.16,[-W+i*W/4,y+1.4,z*(o.w||3.4)/2],'#fff3d6',{seg:5,glow:2}).cyl(.03,.03,.7,[-W+i*W/4,y+1,z*(o.w||3.4)/2],'#3a3648',{seg:3});
  if(o.cable)for(const x of[-7,7])for(const z of[1,-1]){b.box(.5,11,.5,[x,7,z*1.9],o.cable);for(let i=1;i<6;i++)for(const s of[1,-1])b.rod([x,12,z*1.9],[x+s*i*1.7,y,z*1.9],.04,C.white,{seg:3})}
  const m=b.mesh(mat,false);m.position.set(p.x,0,p.z);m.rotation.y=Math.atan2(-t.z,t.x)+Math.PI/2;g.add(m)}
function city(g,mat){
  const b=new Bag,B=(lon,lat,r,fn,ry=0)=>{const p=at(lon,lat);let q=near(p);if(q.d<W+r*.8){const c=point(q.u),k=(W+r*.8+1)/Math.max(q.d,.1);p.x=c.x+(p.x-c.x)*k;p.z=c.z+(p.z-c.z)*k}put(p.x,p.z,r+2);b.within(place(p.x,1,p.z,ry),fn)};
  // Battersea Power Station
  B(-.1460,51.4820,10,b=>{b.box(16,7,9,[0,3.5,0],'#a9674c').box(12,9,6,[0,4.5,0],'#b87456');for(const x of[1,-1])for(const z of[1,-1])b.box(3,10.5,3,[x*6.6,5.2,z*3.4],'#a9674c').cyl(.75,1.1,9,[x*6.6,14.6,z*3.4],'#f3efe6',{seg:14}).cyl(.8,.8,.5,[x*6.6,19,z*3.4],'#e3ddd0',{seg:14});for(let i=0;i<7;i++)for(const z of[1,-1])b.box(.7,4.6,.1,[-4.2+i*1.4,5,z*3.05+z*1.5],'#5c4b60',{glow:.8})});
  // St Paul's
  B(-.0985,51.5138,10,b=>{b.box(17,5,6,[0,2.5,0],'#e5dfd2').box(6,5,13,[1,2.5,0],'#e5dfd2').cyl(3.1,3.3,4.4,[1,7,0],'#eee9dd',{seg:20});for(let i=0;i<16;i++){const a=i/16*6.283;b.cyl(.16,.16,3,[1+Math.cos(a)*3.5,7.2,Math.sin(a)*3.5],'#fff',{seg:5})}b.geo(new T.SphereGeometry(3.05,22,10,0,6.3,0,1.57),'#8fa3b0',{at:[1,9.2,0],s:[1,1.12,1]}).cyl(.6,.7,1.7,[1,13.2,0],'#eee9dd',{seg:10}).ball(.35,[1,14.5,0],C.gold);for(const z of[2.4,-2.4])b.box(1.7,8.4,1.7,[-7.6,4.2,z],'#eee9dd').cyl(.3,.9,2,[-7.6,9.4,z],'#8fa3b0',{seg:8})});
  // City towers
  B(-.0803,51.5145,6,b=>{const p=[];for(let i=0;i<=14;i++){const k=i/14;p.push(new T.Vector2(3.1*Math.pow(Math.sin(Math.PI*(.2+.8*k)),.72)*(k>.98?.04:1),k*21))}b.geo(new T.LatheGeometry(p,22),'#7fa3b8',{glow:.18});for(let j=0;j<11;j++)for(const s of[1,-1]){let q;for(let i=0;i<=14;i++){const k=i/14,a=j/11*6.283+s*k*3,r=p[i].x+.05,n=[Math.cos(a)*r,k*21,Math.sin(a)*r];if(q&&i<14)b.rod(q,n,.05,'#dbe8ef',{seg:3});q=n}}});
  B(-.0835,51.5113,6,b=>{const s=new T.Shape;s.moveTo(-2.4,0);s.lineTo(2.4,0);s.quadraticCurveTo(2.6,9,3.6,18);s.quadraticCurveTo(0,20.6,-3.6,18);s.quadraticCurveTo(-2.6,9,-2.4,0);b.slab(s,4.4,[0,0,0],'#93a9bb',{glow:.15});for(let i=0;i<14;i++)for(const z of[1,-1])b.box(4.7+i*.12,.12,.06,[0,1.2+i*1.2,z*2.22],'#eaf1f5')});
  B(-.0822,51.5138,5,b=>{b.slab([[-2.6,0],[3.2,0],[-1.6,24],[-2.6,24]],4.6,[0,0,0],'#86a0b6',{glow:.15});for(let i=0;i<9;i++)b.box(5.9-i*.55,.1,4.7,[.3-i*.27,1.5+i*2.4,0],'#dfe9ef')});
  B(-.0830,51.5162,5,b=>{b.box(4.4,26,4.4,[0,13,0],'#7690ab',{glow:.15});for(let i=0;i<12;i++)b.box(4.5,.1,4.5,[0,1.5+i*2.1,0],'#d7e3ec')});
  // The Shard
  B(-.0865,51.5040,8,b=>{for(let i=0;i<4;i++){const q=i*Math.PI/2+.4;b.geo(new T.ConeGeometry(4.6-i*.12,37-i*1.7,4),i%2?'#a9c6da':'#8fb2cb',{at:[Math.cos(q)*.35,18.5-i*.85,Math.sin(q)*.35],r:[0,Math.PI/4+.12*i,0],glow:.14})}});
  // Tower of London
  B(-.0762,51.5085,7,b=>{b.box(6,4.6,6,[0,2.3,0],'#e8ddc6');for(const x of[1,-1])for(const z of[1,-1])b.box(1.5,6,1.5,[x*3,3,z*3],'#e8ddc6').geo(new T.SphereGeometry(.85,10,6,0,6.3,0,1.6),'#5f7488',{at:[x*3,6,z*3]});b.box(13,1.8,.6,[0,.9,6],'#cdbf9f').box(13,1.8,.6,[0,.9,-6],'#cdbf9f').box(.6,1.8,12,[6.4,.9,0],'#cdbf9f').box(.6,1.8,12,[-6.4,.9,0],'#cdbf9f')});
  // Canary Wharf
  B(-.0196,51.5050,14,b=>{const t=(x,z,w,h,c,p)=>{b.box(w,h,w,[x,h/2,z],c,{glow:.16});for(let i=0;i<h/2-1;i++)b.box(w+.08,.1,w+.08,[x,1.4+i*2,z],'#dfe8ee');if(p)b.geo(new T.ConeGeometry(w*.72,3.2,4),'#c8d4dc',{at:[x,h+1.6,z],r:[0,Math.PI/4,0]}).ball(.2,[x,h+3.4,z],'#fff',{glow:2,seg:5})};t(0,0,5,27,'#8ea2b6',1);t(-7,3,4.4,22,'#7e9ab3');t(7,2,4.4,22,'#7e9ab3');t(-6,-6,4,17,'#93a6b5');t(6,-6,4,19,'#a5b3c4');t(0,8,4,14,'#8197ad')});
  // Greenwich: the twin domes and the Cutty Sark
  B(-.0065,51.4805,12,b=>{for(const x of[6,-6]){b.box(7,4,15,[x,2,0],'#efe9dc').box(7.4,.4,15.4,[x,4.1,0],'#d8cfbd').cyl(1.3,1.4,3,[x*.72,6,-6],'#f6f2e8',{seg:12}).geo(new T.SphereGeometry(1.35,14,8,0,6.3,0,1.57),'#8494a1',{at:[x*.72,7.4,-6],s:[1,1.25,1]}).cyl(.2,.2,1.2,[x*.72,9.4,-6],C.gold,{seg:6});for(let i=0;i<13;i++)b.cyl(.2,.2,3.2,[x-Math.sign(x)*3.8,1.6,-6.6+i*1.1],'#fff',{seg:6});for(let i=0;i<6;i++)b.box(.08,1.6,.8,[x+Math.sign(x)*3.55,2.4,-6+i*2.4],'#57506a',{glow:.8})}});
  B(-.0125,51.4822,6,b=>{b.slab([[-6,1],[-5.6,3],[5,3],[7.4,3.6],[5.4,1]],1.9,[0,0,0],'#2a2530');b.box(13,.8,4,[0,.4,0],'#9fc0d6',{glow:.6});for(const[x,h]of[[-3.6,13],[0,15],[3.6,14]]){b.cyl(.09,.14,h,[x,3+h/2,0],'#c08a4a',{seg:5});for(let i=0;i<4;i++)b.cyl(.05,.05,5-i*.9,[x,5.4+i*2.4,0],'#c08a4a',{seg:4,r:[Math.PI/2,0,0]});b.rod([x,3+h,0],[x+2.6,3,.8],.02,'#5b5060',{seg:3}).rod([x,3+h,0],[x+2.6,3,-.8],.02,'#5b5060',{seg:3})}b.rod([6,3.4,0],[10,5.4,0],.09,'#c08a4a')});
  // The O2
  B(.0032,51.5030,16,b=>{b.geo(new T.SphereGeometry(20,40,10,0,6.3,0,.78),'#fbfbfd',{at:[0,-13.6,0],s:[1,1,1],glow:.1}).cyl(14.1,14.1,1.4,[0,.4,0],'#e2e5ee',{seg:40});for(let i=0;i<12;i++){const a=i/12*6.283,c=Math.cos(a),s=Math.sin(a);b.rod([c*8.4,3,s*8.4],[c*10.8,12.5,s*10.8],.24,'#f0b429').rod([c*10.8,12.5,s*10.8],[c*14,1,s*14],.035,'#8c8a99',{seg:3}).rod([c*10.8,12.5,s*10.8],[c*4.5,6,s*4.5],.035,'#8c8a99',{seg:3});b.ball(.2,[c*10.8,12.7,s*10.8],'#ff8a7a',{glow:2,seg:5})}});
  // Putney: the church by the bridge
  B(-.2134,51.4656,5,b=>{b.box(7,3,3.4,[1,1.5,0],'#d7c7a6').box(2.4,6.4,2.4,[-3.4,3.2,0],'#cbb892');for(const x of[1,-1])for(const z of[1,-1])b.cyl(.01,.24,1,[-3.4+x,6.9,z],'#b8a57e',{seg:4})});
  g.add(b.mesh(mat,false))}
function barrier(g,mat){
  const u=uAt(.0367,51.4970),p=point(u),t=dir(u),b=new Bag;for(let i=-2;i<=2;i++){const x=i*7.2;b.box(1.9,3.4,9,[x,.8,0],'#cfc6b8');const s=new T.Shape;s.moveTo(-4.4,0);s.quadraticCurveTo(-4,5.2,1.2,5.6);s.quadraticCurveTo(4.6,4.2,4.6,0);s.closePath();b.slab(s,2,[x,2.5,0],'#dfe6ee',{r:[0,Math.PI/2,0],bevel:.12,seg:14});for(let k=0;k<4;k++)b.box(2.3,.1,.1,[x,3.4+k*1,3-k*1.3],'#9aa7b8');b.box(1,.5,.1,[x,4.4,-4.5],'#ffd9a0',{glow:1.6}).ball(.2,[x,8.3,-1],'#ff5a4a',{glow:2.4,seg:6})}
  const lit=P({rough:.5});const m=b.mesh(lit,false);m.position.set(p.x,0,p.z);m.rotation.y=Math.atan2(-t.z,t.x)+Math.PI/2;g.add(m);return{u,group:m,lit}}

function ground(){   // land with the river cut out of it
  const w=L_BOX,c=document.createElement('canvas');c.width=2048;c.height=768;const x=c.getContext('2d'),k=2048/w.w,X=v=>(v.x-w.x)*k,Z=v=>(v.z-w.z)*(768/w.d),r=rng(5);
  x.fillStyle='#fff';x.fillRect(0,0,2048,768);
  const line=()=>{x.beginPath();PT.forEach((p,i)=>x[i?'lineTo':'moveTo'](X(p),Z(p)))};
  x.fillStyle='#e7e2ea';x.fillRect(0,0,2048,768);x.strokeStyle='#f6f3f6';for(let i=0;i<220;i++){x.lineWidth=1+r()*2;x.beginPath();const a=r()*2048,b=r()*768,q=r()*6.3;x.moveTo(a,b);x.lineTo(a+Math.cos(q)*260,b+Math.sin(q)*260);x.stroke()}
  for(const[lon,lat,a,b]of PARKS){const p=at(lon,lat);x.fillStyle='#a9c79a';x.beginPath();x.ellipse(X(p),Z(p),a*k,b*k,0,0,7);x.fill()}
  x.lineJoin=x.lineCap='round';line();x.lineWidth=(2*W+8)*k;x.strokeStyle='#d3c8c4';x.stroke();
  const col=new T.CanvasTexture(c);col.colorSpace=T.SRGBColorSpace;col.anisotropy=8;
  const d=document.createElement('canvas');d.width=4096;d.height=1536;const y=d.getContext('2d');y.scale(2,2);y.fillStyle='#fff';y.fillRect(0,0,2048,768);y.lineJoin=y.lineCap='round';y.beginPath();PT.forEach((p,i)=>y[i?'lineTo':'moveTo'](X(p),Z(p)));y.lineWidth=2*W*k;y.strokeStyle='#000';y.stroke();
  const cut=new T.CanvasTexture(d);cut.generateMipmaps=false;cut.minFilter=T.LinearFilter;
  const m=new T.Mesh(new T.PlaneGeometry(w.w,w.d).rotateX(-Math.PI/2),new T.MeshStandardMaterial({map:col,alphaMap:cut,alphaTest:.5,roughness:.95}));m.position.set(w.x+w.w/2,1,w.z+w.d/2);
  // embankment walls
  const P=[],I=[];for(const s of[1,-1]){let prev=-1;for(let i=0;i<=N;i+=2){const p=PT[i],t=dir(i/N),v={x:p.x-t.z*s*W,z:p.z+t.x*s*W};if(near(v).d<W-.35){prev=-1;continue}const n=P.length/3;P.push(v.x,1.02,v.z,v.x,-.8,v.z);if(prev>=0)I.push(prev,prev+1,n,n,prev+1,n+1);prev=n}}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();
  return[m,new T.Mesh(g,new T.MeshStandardMaterial({color:'#b5a9a4',roughness:.9,side:T.DoubleSide}))]}
const PARKS=[[-.2190,51.4745,26,20],[-.2255,51.4655,22,14],[-.1560,51.4795,30,13],[-.2050,51.4690,18,12],[-.1300,51.5035,22,8],[-.0010,51.4775,26,13],[-.1930,51.4600,18,10],[.0300,51.5010,16,8]];
const L_BOX=(()=>{const a=at(-.2480,51.5290),b=at(.0750,51.4500);return{x:a.x,z:a.z,w:b.x-a.x,d:b.z-a.z}})();
function buildings(){
  const r=rng(11),list=[],w=L_BOX,pal=['#f6f1ec','#ece3dd','#e3d9e0','#dccbbd','#d3ab95','#d9ddea','#efe8f3','#c99c84','#e4deee'],cw=at(-.0196,51.5050),ct=at(-.0830,51.5140);
  for(let x=w.x+10;x<w.x+w.w-10;x+=6.6)for(let z=w.z+10;z<w.z+w.d-10;z+=6.6){const v={x:x+(r()-.5)*2.6,z:z+(r()-.5)*2.6},n=near(v);if(n.d<W+4.2||n.d>95||r()<(n.d-W)/150)continue;
    if(marks.some(m=>(m[0]-v.x)**2+(m[1]-v.z)**2<m[2]**2))continue;const park=PARKS.some(p=>{const q=at(p[0],p[1]);return((v.x-q.x)/(p[2]+2))**2+((v.z-q.z)/(p[3]+2))**2<1});if(park)continue;
    const c=Math.exp(-((v.x-ct.x)**2+(v.z-ct.z)**2)/2600),k=Math.exp(-((v.x-cw.x)**2+(v.z-cw.z)**2)/1500),h=(1.6+r()*3.2+Math.pow(r(),5)*7)*(1+c*1.7+k*2)*(n.d<W+13?.92:1);
    const a=dir(n.u);list.push([v.x,v.z,3.6+r()*2.4,h,3.6+r()*2.4,Math.atan2(-a.z,a.x),pal[r()*pal.length|0]])}
  const u={night:{value:0}},m=new T.MeshStandardMaterial({roughness:.8});m.u=u;
  m.onBeforeCompile=s=>{s.uniforms.night=u.night;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vL,vN2;varying float vI;varying vec3 vS;').replace('#include <begin_vertex>','#include <begin_vertex>\nvS=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vL=(position+vec3(0.,.5,0.))*vS;vN2=normal;vI=fract(sin(dot(instanceMatrix[3].xz,vec2(12.9898,78.233)))*43758.5453);');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vL,vN2;varying float vI;varying vec3 vS;uniform float night;float hs(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5453);}').replace('#include <color_fragment>',`#include <color_fragment>
      float wall=1.-step(.5,abs(vN2.y));vec2 q=vec2(abs(vN2.x)>.5?vL.z:vL.x,vL.y)/vec2(.62,.78);vec2 c=floor(q),f=fract(q);float win=wall*step(.24,f.x)*step(f.x,.76)*step(.26,f.y)*step(f.y,.8)*step(.5,q.y)*step(vL.y,vS.y-.28);
      diffuseColor.rgb*=mix(1.,.62,win*.75);diffuseColor.rgb*=mix(.74,1.,smoothstep(0.,1.6,vL.y));float lit=win*step(.52,hs(c+vI*91.+floor(vN2.xz*3.)*7.));`).replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=mix(vec3(1.,.62,.28),vec3(1.,.82,.58),vI)*lit*night*.95;')};
  const g=new T.InstancedMesh(new T.BoxGeometry(1,1,1),m,list.length),k=new T.Object3D,c=new T.Color;list.forEach((b,i)=>{k.position.set(b[0],1+b[3]/2,b[1]);k.scale.set(b[2],b[3],b[4]);k.rotation.y=b[5];k.updateMatrix();g.setMatrixAt(i,k.matrix);g.setColorAt(i,c.set(b[6]))});g.frustumCulled=false;return{mesh:g,u}}
function trees(){
  const r=rng(4),pts=[];for(const p of PARKS){const q=at(p[0],p[1]);for(let i=0;i<p[2]*p[3]/7;i++){const a=r()*6.3,d=Math.sqrt(r()),v={x:q.x+Math.cos(a)*d*p[2],z:q.z+Math.sin(a)*d*p[3]};if(near(v).d>W+2.4&&!marks.some(m=>(m[0]-v.x)**2+(m[1]-v.z)**2<m[2]**2))pts.push([v.x,v.z,.8+r()*.9])}}
  for(let i=0;i<=N;i+=5)for(const s of[1,-1]){if(r()<.35)continue;const b=beside(i/N,s,2.3);if(near(b).d>W+1.8&&!marks.some(m=>(m[0]-b.x)**2+(m[1]-b.z)**2<(m[2]*.8)**2))pts.push([b.x,b.z,.6+r()*.45])}
  const b=new Bag;b.geo(new T.IcosahedronGeometry(1,1),'#fff',{at:[0,1.9,0],s:[1,1.15,1]});b.cyl(.12,.16,1.2,[0,.6,0],'#8a7a70',{seg:4});
  const m=new T.InstancedMesh(b.geometry(),new T.MeshStandardMaterial({roughness:.95,vertexColors:true,flatShading:true}),pts.length),k=new T.Object3D,c=new T.Color,G=['#6f9e6c','#84ae78','#5c8a62','#93b87f'];pts.forEach((p,i)=>{k.position.set(p[0],1,p[1]);k.scale.setScalar(p[2]);k.rotation.y=i;k.updateMatrix();m.setMatrixAt(i,k.matrix);m.setColorAt(i,c.set(G[r()*4|0]))});m.frustumCulled=false;return m}
function sky(){
  const u={top:{value:new T.Color},low:{value:new T.Color},night:{value:0},sun:{value:new T.Vector3(0,.3,-1)},sc:{value:new T.Color('#fff')}};
  const m=new T.Mesh(new T.SphereGeometry(900,24,16),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,depthTest:false,uniforms:u,vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 d;uniform vec3 top,low,sun,sc;uniform float night;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(low,top,pow(smoothstep(0.,.62,y),.75));vec2 q=v.xz/(y+.16);float cl=n(q*1.1)*.55+n(q*2.3+4.)*.3+n(q*5.+9.)*.15;c=mix(c,mix(vec3(1.),sc,.55),smoothstep(.5,.86,cl)*smoothstep(.02,.22,y)*.6*(1.-night*.85));
  float s=max(dot(v,normalize(sun)),0.);c+=sc*(pow(s,900.)*1.6*(1.-night)+pow(s,9.)*.3*(1.-night)+pow(s,2600.)*1.4*night);vec2 g=v.xz/(y+.35)*70.;float st=step(.991,h(floor(g)))*smoothstep(.45,.1,length(fract(g)-.5));c+=st*night*smoothstep(.06,.3,y)*.9;gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }`}));m.frustumCulled=false;m.renderOrder=-10;m.u=u;return m}
// day, golden hour, dusk, night
const DAY=[{top:'#5f9fe0',low:'#dcebfa',sun:'#fff4de',pow:2.7,fill:1.7,gr:'#a79fc0',deep:'#40659c',ws:'#c9def5',fog:'#dbe8f7',n:0},{top:'#7f8fd0',low:'#ffd9ab',sun:'#ffd6a0',pow:2.7,fill:1.35,gr:'#a07f9f',deep:'#4c5a94',ws:'#f3cfae',fog:'#f4d3b6',n:.12},{top:'#3f2f7a',low:'#f59a72',sun:'#ff9a63',pow:1.9,fill:1.0,gr:'#5b3f7d',deep:'#33306e',ws:'#c9789a',fog:'#b8708e',n:.6},{top:'#160c33',low:'#4a3a78',sun:'#c3ccff',pow:.9,fill:1.1,gr:'#4d4270',deep:'#1d1540',ws:'#4c3f74',fog:'#33265a',n:1}];
export function london(){
  marks.length=0;mats.length=0;const scene=new T.Scene,mat=P({rough:.72}),lt=light(scene,{});
  const tb=towerBridge(scene,mat),ey=eye(scene,mat);westminster(scene,mat);const br=barrier(scene,mat);city(scene,mat);
  {const u=uAt(.0086,51.5012);for(const o of[4,16,28])for(const d of[-.008,0,.008]){const s=beside(u+d,-1,o);put(s.x,s.z,15)}}   // open ground where the camera stands for the news
  arch(scene,mat,-.2130,51.4675,'#d9d2c2',{n:3,side:'#cfc7b5'});arch(scene,mat,-.1870,51.4655,'#cdd6df',{n:4,thin:1});arch(scene,mat,-.1666,51.4823,'#f4e3e6',{n:2,thin:1,cable:'#f7e6e9',rail:'#e8b9c4'});arch(scene,mat,-.1500,51.4848,'#dfe3ea',{n:2,thin:1,cable:'#b5474c'});arch(scene,mat,-.1262,51.4875,'#c8703f',{n:4,rail:'#5b84a8',pier:'#bcb0a4'});arch(scene,mat,-.1247,51.4945,'#8d8f9c',{n:4,rail:'#a0424a'});arch(scene,mat,-.1222,51.5008,'#7fae8f',{n:5,rail:'#9cc4a8',side:'#8ab899'});arch(scene,mat,-.1169,51.5086,'#ece8df',{n:4});arch(scene,mat,-.1040,51.5106,'#b04a4a',{n:4,rail:'#f1e9dd'});arch(scene,mat,-.0985,51.5098,'#cfd6df',{n:2,thin:1,w:1.6,lamps:0});arch(scene,mat,-.0877,51.5079,'#d9d5cc',{n:3});
  const gr=ground();scene.add(...gr);const wide=new T.Mesh(new T.PlaneGeometry(9000,6000).rotateX(-Math.PI/2),new T.MeshStandardMaterial({color:'#e7e2ea',roughness:1}));wide.position.set(1000,-3,0);scene.add(wide);const bd=buildings();scene.add(bd.mesh);const tr=trees();scene.add(tr);const sk=sky();scene.add(sk);
  const w=water(1,1,{geometry:new T.PlaneGeometry(L_BOX.w,L_BOX.d).rotateX(-Math.PI/2),fog:[150,420],mirror:.7});w.position.set(L_BOX.x+L_BOX.w/2,0,L_BOX.z+L_BOX.d/2);scene.add(w);scene.fog=new T.Fog('#fff',120,460);
  const a=new T.Color,b=new T.Color,mix=(x,y,t,o)=>o.copy(a.set(x)).lerp(b.set(y),t);
  const time=k=>{k=clamp(k,0,3);const i=Math.min(2,Math.floor(k)),t=k-i,A=DAY[i],B=DAY[i+1];mix(A.top,B.top,t,sk.u.top.value);mix(A.low,B.low,t,sk.u.low.value);mix(A.sun,B.sun,t,lt.d.color);sk.u.sc.value.copy(lt.d.color);lt.d.intensity=lerp(A.pow,B.pow,t);lt.h.intensity=lerp(A.fill,B.fill,t);mix(A.top,B.top,t,lt.h.color).lerp(b.set('#fff'),.65*(1-k/3)+.15);mix(A.gr,B.gr,t,lt.h.groundColor);mix(A.deep,B.deep,t,w.u.deep.value);mix(A.ws,B.ws,t,w.u.sky.value);w.u.sun.value.copy(lt.d.color);mix(A.fog,B.fog,t,scene.fog.color);w.u.fogC.value.copy(scene.fog.color);const n=lerp(A.n,B.n,t);sk.u.night.value=n;bd.u.night.value=n;mat.u.uGlow.value=n*1.3;mat.u.uLift.value=n*n*.2;br.lit.u.uGlow.value=n;br.lit.u.uLift.value=n*n*.5;return n};
  return{scene,time,city:bd.u.night,land:gr[0],wide,bridge:tb,eye:ey,barrier:br,water:w,sky:sk,lt,mat,sunTo(v){sk.u.sun.value.copy(v);w.u.dir.value.copy(v).normalize();lt.d.position.copy(v).multiplyScalar(50)}}}
