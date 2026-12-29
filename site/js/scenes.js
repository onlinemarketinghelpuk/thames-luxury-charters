/* 3D scenes for home page designs 2 to 5. Made by build/3d (npm run build). Contains three.js, MIT licence, (c) three.js authors. */
(()=>{var Bx=Object.defineProperty;var zx=(s,e)=>{for(var t in e)Bx(s,t,{get:e[t],enumerable:!0})};var U={};zx(U,{ACESFilmicToneMapping:()=>Vu,AddEquation:()=>Cs,AddOperation:()=>Hf,AdditiveAnimationBlendMode:()=>Qu,AdditiveBlending:()=>vr,AgXToneMapping:()=>Hu,AlphaFormat:()=>$u,AlwaysCompare:()=>td,AlwaysDepth:()=>_o,AlwaysStencilFunc:()=>$f,AmbientLight:()=>ml,AnimationAction:()=>Al,AnimationClip:()=>ws,AnimationLoader:()=>qh,AnimationMixer:()=>ru,AnimationObjectGroup:()=>su,AnimationUtils:()=>Xh,ArcCurve:()=>zo,ArrayCamera:()=>Sl,ArrowHelper:()=>Eu,AttachedBindMode:()=>Ah,Audio:()=>wl,AudioAnalyser:()=>iu,AudioContext:()=>Ca,AudioListener:()=>tu,AudioLoader:()=>jh,AxesHelper:()=>Cu,BackSide:()=>Mn,BasicDepthPacking:()=>Zf,BasicShadowMap:()=>_0,BatchedMesh:()=>Lo,BezierInterpolant:()=>ul,Bone:()=>aa,BooleanKeyframeTrack:()=>Ii,Box2:()=>El,Box3:()=>nn,Box3Helper:()=>Tu,BoxGeometry:()=>Pi,BoxHelper:()=>wu,BufferAttribute:()=>bt,BufferGeometry:()=>at,BufferGeometryLoader:()=>Ml,ByteType:()=>qu,Cache:()=>ci,Camera:()=>fr,CameraHelper:()=>bu,CanvasTexture:()=>Ss,CapsuleGeometry:()=>Uo,CatmullRomCurve3:()=>ko,CineonToneMapping:()=>Gu,CircleGeometry:()=>Fo,ClampToEdgeWrapping:()=>Tn,Clock:()=>uu,Color:()=>Pe,ColorKeyframeTrack:()=>ba,ColorManagement:()=>pt,Compatibility:()=>ag,CompressedArrayTexture:()=>Gh,CompressedCubeTexture:()=>Vh,CompressedTexture:()=>sr,CompressedTextureLoader:()=>Yh,ConeGeometry:()=>ua,ConstantAlphaFactor:()=>kf,ConstantColorFactor:()=>Bf,Controls:()=>Pu,CubeCamera:()=>gr,CubeDepthTexture:()=>ca,CubeReflectionMapping:()=>jn,CubeRefractionMapping:()=>Di,CubeTexture:()=>Ms,CubeTextureLoader:()=>Zh,CubicBezierCurve:()=>da,CubicBezierCurve3:()=>Go,CubicInterpolant:()=>cl,CullFaceBack:()=>Nu,CullFaceFront:()=>Sf,CullFaceFrontBack:()=>x0,CullFaceNone:()=>Mf,Curve:()=>Fn,CurvePath:()=>Ho,CustomBlending:()=>wf,CustomToneMapping:()=>Pa,CylinderGeometry:()=>$i,Cylindrical:()=>fu,Data3DTexture:()=>Qs,DataArrayTexture:()=>Ks,DataTexture:()=>An,DataTextureLoader:()=>Jh,DataUtils:()=>Iu,DecrementStencilOp:()=>O0,DecrementWrapStencilOp:()=>z0,DefaultLoadingManager:()=>cp,DepthFormat:()=>hi,DepthStencilFormat:()=>_i,DepthTexture:()=>Ri,DetachedBindMode:()=>Wf,DirectionalLight:()=>mr,DirectionalLightHelper:()=>Su,DiscreteInterpolant:()=>hl,DodecahedronGeometry:()=>Oo,DoubleSide:()=>gi,DstAlphaFactor:()=>Df,DstColorFactor:()=>Uf,DynamicCopyUsage:()=>eg,DynamicDrawUsage:()=>Z0,DynamicReadUsage:()=>K0,EdgesGeometry:()=>Bo,EllipseCurve:()=>rr,EqualCompare:()=>jf,EqualDepth:()=>yo,EqualStencilFunc:()=>H0,EquirectangularReflectionMapping:()=>yr,EquirectangularRefractionMapping:()=>Mr,Euler:()=>Cn,EventDispatcher:()=>Un,ExternalTexture:()=>ha,ExtrudeGeometry:()=>or,FileLoader:()=>Qn,Float16BufferAttribute:()=>Fh,Float32BufferAttribute:()=>Fe,FloatType:()=>dn,Fog:()=>Eo,FogExp2:()=>Ao,FramebufferTexture:()=>kh,FrontSide:()=>mi,Frustum:()=>Ci,FrustumArray:()=>oa,GLBufferAttribute:()=>cu,GLSL1:()=>ng,GLSL3:()=>nd,GreaterCompare:()=>ep,GreaterDepth:()=>So,GreaterEqualCompare:()=>ed,GreaterEqualDepth:()=>Mo,GreaterEqualStencilFunc:()=>Y0,GreaterStencilFunc:()=>X0,GridHelper:()=>yu,Group:()=>li,HTMLTexture:()=>Hh,HalfFloatType:()=>On,HemisphereLight:()=>ur,HemisphereLightHelper:()=>vu,IcosahedronGeometry:()=>Yo,ImageBitmapLoader:()=>Qh,ImageLoader:()=>Ts,ImageUtils:()=>To,IncrementStencilOp:()=>F0,IncrementWrapStencilOp:()=>B0,InstancedBufferAttribute:()=>Ji,InstancedBufferGeometry:()=>vl,InstancedInterleavedBuffer:()=>yl,InstancedMesh:()=>ys,Int16BufferAttribute:()=>Nh,Int32BufferAttribute:()=>Uh,Int8BufferAttribute:()=>Ih,IntType:()=>Pl,InterleavedBuffer:()=>tr,InterleavedBufferAttribute:()=>_s,Interpolant:()=>es,InterpolateBezier:()=>Eh,InterpolateDiscrete:()=>Kr,InterpolateLinear:()=>wo,InterpolateSmooth:()=>uo,InterpolationSamplingMode:()=>rg,InterpolationSamplingType:()=>sg,InvertStencilOp:()=>k0,KeepStencilOp:()=>fo,KeyframeTrack:()=>Rn,LOD:()=>Ro,LatheGeometry:()=>lr,Layers:()=>js,LessCompare:()=>Qf,LessDepth:()=>vo,LessEqualCompare:()=>ju,LessEqualDepth:()=>Js,LessEqualStencilFunc:()=>W0,LessStencilFunc:()=>V0,Light:()=>pi,LightProbe:()=>xl,LightShadow:()=>dr,Line:()=>ui,Line3:()=>mu,LineBasicMaterial:()=>ln,LineCurve:()=>fa,LineCurve3:()=>Vo,LineDashedMaterial:()=>ll,LineLoop:()=>Do,LineSegments:()=>Wn,LinearFilter:()=>Ut,LinearInterpolant:()=>Sa,LinearMipMapLinearFilter:()=>b0,LinearMipMapNearestFilter:()=>S0,LinearMipmapLinearFilter:()=>Ni,LinearMipmapNearestFilter:()=>Xu,LinearSRGBColorSpace:()=>jr,LinearToneMapping:()=>zu,LinearTransfer:()=>ea,Loader:()=>fn,LoaderUtils:()=>Ea,LoadingManager:()=>Ta,LoopOnce:()=>Xf,LoopPingPong:()=>Yf,LoopRepeat:()=>qf,MOUSE:()=>m0,Material:()=>jt,MaterialBlending:()=>v0,MaterialLoader:()=>_l,MathUtils:()=>mg,Matrix2:()=>pu,Matrix3:()=>rt,Matrix4:()=>je,MaxEquation:()=>Cf,Mesh:()=>Lt,MeshBasicMaterial:()=>Kn,MeshDepthMaterial:()=>ya,MeshDistanceMaterial:()=>Ma,MeshLambertMaterial:()=>al,MeshMatcapMaterial:()=>ol,MeshNormalMaterial:()=>rl,MeshPhongMaterial:()=>il,MeshPhysicalMaterial:()=>nl,MeshStandardMaterial:()=>ji,MeshToonMaterial:()=>sl,MinEquation:()=>Ef,MirroredRepeatWrapping:()=>$r,MixOperation:()=>Vf,MultiplyBlending:()=>Fu,MultiplyOperation:()=>Ra,NearestFilter:()=>Ct,NearestMipMapLinearFilter:()=>M0,NearestMipMapNearestFilter:()=>y0,NearestMipmapLinearFilter:()=>Rl,NearestMipmapNearestFilter:()=>Ia,NeutralToneMapping:()=>Wu,NeverCompare:()=>Kf,NeverDepth:()=>xo,NeverStencilFunc:()=>G0,NoBlending:()=>Es,NoColorSpace:()=>Fi,NoNormalPacking:()=>I0,NoToneMapping:()=>xi,NormalAnimationBlendMode:()=>dc,NormalBlending:()=>_r,NormalGAPacking:()=>D0,NormalRGPacking:()=>L0,NotEqualCompare:()=>tp,NotEqualDepth:()=>bo,NotEqualStencilFunc:()=>q0,NumberKeyframeTrack:()=>cr,Object3D:()=>yt,ObjectLoader:()=>Kh,ObjectSpaceNormalMap:()=>Jf,OctahedronGeometry:()=>_a,OneFactor:()=>Pf,OneMinusConstantAlphaFactor:()=>Gf,OneMinusConstantColorFactor:()=>zf,OneMinusDstAlphaFactor:()=>Nf,OneMinusDstColorFactor:()=>Ff,OneMinusSrcAlphaFactor:()=>Bu,OneMinusSrcColorFactor:()=>Lf,OrthographicCamera:()=>pr,PCFShadowMap:()=>As,PCFSoftShadowMap:()=>bf,PMREMGenerator:()=>xc,Path:()=>bs,PerspectiveCamera:()=>Zt,Plane:()=>Jn,PlaneGeometry:()=>fi,PlaneHelper:()=>Au,PointLight:()=>pl,PointLightHelper:()=>_u,Points:()=>ir,PointsMaterial:()=>la,PolarGridHelper:()=>Mu,PolyhedronGeometry:()=>Ki,PositionalAudio:()=>nu,PropertyBinding:()=>wt,PropertyMixer:()=>Tl,QuadraticBezierCurve:()=>pa,QuadraticBezierCurve3:()=>ma,Quaternion:()=>Wt,QuaternionKeyframeTrack:()=>hr,QuaternionLinearInterpolant:()=>dl,R11_EAC_Format:()=>Hl,RED_GREEN_RGTC2_Format:()=>Ba,RED_RGTC1_Format:()=>cc,REVISION:()=>yf,RG11_EAC_Format:()=>Oa,RGBADepthPacking:()=>C0,RGBAFormat:()=>En,RGBAIntegerFormat:()=>Ul,RGBA_ASTC_10x10_Format:()=>ic,RGBA_ASTC_10x5_Format:()=>ec,RGBA_ASTC_10x6_Format:()=>tc,RGBA_ASTC_10x8_Format:()=>nc,RGBA_ASTC_12x10_Format:()=>sc,RGBA_ASTC_12x12_Format:()=>rc,RGBA_ASTC_4x4_Format:()=>ql,RGBA_ASTC_5x4_Format:()=>Yl,RGBA_ASTC_5x5_Format:()=>Zl,RGBA_ASTC_6x5_Format:()=>Jl,RGBA_ASTC_6x6_Format:()=>$l,RGBA_ASTC_8x5_Format:()=>Kl,RGBA_ASTC_8x6_Format:()=>Ql,RGBA_ASTC_8x8_Format:()=>jl,RGBA_BPTC_Format:()=>ac,RGBA_ETC2_EAC_Format:()=>Vl,RGBA_PVRTC_2BPPV1_Format:()=>zl,RGBA_PVRTC_4BPPV1_Format:()=>Bl,RGBA_S3TC_DXT1_Format:()=>Na,RGBA_S3TC_DXT3_Format:()=>Ua,RGBA_S3TC_DXT5_Format:()=>Fa,RGBDepthPacking:()=>R0,RGBFormat:()=>Ku,RGBIntegerFormat:()=>w0,RGB_BPTC_SIGNED_Format:()=>oc,RGB_BPTC_UNSIGNED_Format:()=>lc,RGB_ETC1_Format:()=>kl,RGB_ETC2_Format:()=>Gl,RGB_PVRTC_2BPPV1_Format:()=>Ol,RGB_PVRTC_4BPPV1_Format:()=>Fl,RGB_S3TC_DXT1_Format:()=>Da,RGDepthPacking:()=>P0,RGFormat:()=>ts,RGIntegerFormat:()=>Nl,RawShaderMaterial:()=>va,Ray:()=>Zi,Raycaster:()=>hu,RectAreaLight:()=>gl,RedFormat:()=>Dl,RedIntegerFormat:()=>La,ReinhardToneMapping:()=>ku,RenderObjectRefreshType:()=>og,RenderTarget:()=>ia,RenderTarget3D:()=>au,RepeatWrapping:()=>Jr,ReplaceStencilOp:()=>U0,ReverseSubtractEquation:()=>Af,RingGeometry:()=>Zo,SIGNED_R11_EAC_Format:()=>Wl,SIGNED_RED_GREEN_RGTC2_Format:()=>uc,SIGNED_RED_RGTC1_Format:()=>hc,SIGNED_RG11_EAC_Format:()=>Xl,SRGBColorSpace:()=>tn,SRGBTransfer:()=>St,Scene:()=>Co,ShaderChunk:()=>ot,ShaderLib:()=>vi,ShaderMaterial:()=>yn,ShadowMaterial:()=>tl,Shape:()=>di,ShapeGeometry:()=>Jo,ShapePath:()=>Ru,ShapeUtils:()=>$n,ShortType:()=>Yu,Skeleton:()=>Io,SkeletonHelper:()=>xu,SkinnedMesh:()=>Po,Source:()=>Ch,Sphere:()=>Qt,SphereGeometry:()=>Qi,Spherical:()=>du,SphericalHarmonics3:()=>Aa,SplineCurve:()=>ga,SpotLight:()=>fl,SpotLightHelper:()=>gu,Sprite:()=>nr,SpriteMaterial:()=>vs,SrcAlphaFactor:()=>Ou,SrcAlphaSaturateFactor:()=>Of,SrcColorFactor:()=>If,StaticCopyUsage:()=>j0,StaticDrawUsage:()=>fc,StaticReadUsage:()=>$0,StereoCamera:()=>eu,StreamCopyUsage:()=>tg,StreamDrawUsage:()=>J0,StreamReadUsage:()=>Q0,StringKeyframeTrack:()=>Li,SubtractEquation:()=>Tf,SubtractiveBlending:()=>Uu,TOUCH:()=>g0,TangentSpaceNormalMap:()=>Ui,TetrahedronGeometry:()=>$o,Texture:()=>Xt,TextureLoader:()=>$h,TextureSource:()=>Hn,TextureUtils:()=>Lu,Timer:()=>bl,TimestampQuery:()=>ig,TorusGeometry:()=>Ko,TorusKnotGeometry:()=>Qo,Triangle:()=>xs,TriangleFanDrawMode:()=>E0,TriangleStripDrawMode:()=>A0,TrianglesDrawMode:()=>T0,TubeGeometry:()=>jo,UVMapping:()=>Cl,Uint16BufferAttribute:()=>sa,Uint32BufferAttribute:()=>ra,Uint8BufferAttribute:()=>Lh,Uint8ClampedBufferAttribute:()=>Dh,Uniform:()=>ou,UniformsGroup:()=>lu,UniformsLib:()=>Ue,UniformsUtils:()=>lp,UnsignedByteType:()=>Pn,UnsignedInt101111Type:()=>Ju,UnsignedInt248Type:()=>Rs,UnsignedInt5999Type:()=>Zu,UnsignedIntType:()=>Xn,UnsignedShort4444Type:()=>Il,UnsignedShort5551Type:()=>Ll,UnsignedShortType:()=>Sr,VSMShadowMap:()=>xr,Vector2:()=>re,Vector3:()=>D,Vector4:()=>xt,VectorKeyframeTrack:()=>wa,VideoFrameTexture:()=>zh,VideoTexture:()=>No,WebGL3DRenderTarget:()=>Ph,WebGLArrayRenderTarget:()=>Rh,WebGLCoordinateSystem:()=>Nn,WebGLCubeRenderTarget:()=>ka,WebGLRenderTarget:()=>on,WebGLRenderer:()=>_c,WebGLUtils:()=>ix,WebGPUCoordinateSystem:()=>ms,WebXRController:()=>er,WireframeGeometry:()=>el,WrapAroundEnding:()=>Qr,ZeroCurvatureEnding:()=>fs,ZeroFactor:()=>Rf,ZeroSlopeEnding:()=>ps,ZeroStencilOp:()=>N0,createCanvasElement:()=>np,error:()=>qe,getConsoleFunction:()=>ug,log:()=>na,setConsoleFunction:()=>hg,warn:()=>Re,warnOnce:()=>un});var yf="188",m0={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},g0={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Mf=0,Nu=1,Sf=2,x0=3,_0=0,As=1,bf=2,xr=3,mi=0,Mn=1,gi=2,Es=0,_r=1,vr=2,Uu=3,Fu=4,wf=5,v0=6,Cs=100,Tf=101,Af=102,Ef=103,Cf=104,Rf=200,Pf=201,If=202,Lf=203,Ou=204,Bu=205,Df=206,Nf=207,Uf=208,Ff=209,Of=210,Bf=211,zf=212,kf=213,Gf=214,xo=0,_o=1,vo=2,Js=3,yo=4,Mo=5,So=6,bo=7,Ra=0,Vf=1,Hf=2,xi=0,zu=1,ku=2,Gu=3,Vu=4,Pa=5,Hu=6,Wu=7,Ah="attached",Wf="detached",Cl=300,jn=301,Di=302,yr=303,Mr=304,Jr=1e3,Tn=1001,$r=1002,Ct=1003,Ia=1004,y0=1004,Rl=1005,M0=1005,Ut=1006,Xu=1007,S0=1007,Ni=1008,b0=1008,Pn=1009,qu=1010,Yu=1011,Sr=1012,Pl=1013,Xn=1014,dn=1015,On=1016,Il=1017,Ll=1018,Rs=1020,Zu=35902,Ju=35899,$u=1021,Ku=1022,En=1023,hi=1026,_i=1027,Dl=1028,La=1029,ts=1030,Nl=1031,w0=1032,Ul=1033,Da=33776,Na=33777,Ua=33778,Fa=33779,Fl=35840,Ol=35841,Bl=35842,zl=35843,kl=36196,Gl=37492,Vl=37496,Hl=37488,Wl=37489,Oa=37490,Xl=37491,ql=37808,Yl=37809,Zl=37810,Jl=37811,$l=37812,Kl=37813,Ql=37814,jl=37815,ec=37816,tc=37817,nc=37818,ic=37819,sc=37820,rc=37821,ac=36492,oc=36494,lc=36495,cc=36283,hc=36284,Ba=36285,uc=36286,Xf=2200,qf=2201,Yf=2202,Kr=2300,wo=2301,uo=2302,Eh=2303,fs=2400,ps=2401,Qr=2402,dc=2500,Qu=2501,T0=0,A0=1,E0=2,Zf=3200,C0=3201,R0=3202,P0=3203,Ui=0,Jf=1,Fi="",tn="srgb",jr="srgb-linear",ea="linear",St="srgb",I0="",L0="rg",D0="ga",N0=0,fo=7680,U0=7681,F0=7682,O0=7683,B0=34055,z0=34056,k0=5386,G0=512,V0=513,H0=514,W0=515,X0=516,q0=517,Y0=518,$f=519,Kf=512,Qf=513,jf=514,ju=515,ep=516,tp=517,ed=518,td=519,fc=35044,Z0=35048,J0=35040,$0=35045,K0=35049,Q0=35041,j0=35046,eg=35050,tg=35042,ng="100",nd="300 es",Nn=2e3,ms=2001,ig={COMPUTE:"compute",RENDER:"render"},sg={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},rg={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},ag={TEXTURE_COMPARE:"depthTextureCompare"},og={NONE:0,SHARED:1,FULL:2};function kx(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function $p(s,e){let t=s.length;for(s.push(e);t>0;){let n=t-1>>1;if(s[n]<=e)break;s[t]=s[n],t=n}s[t]=e}function Kp(s){let e=s[0],t=s.pop(),n=s.length;if(n===0)return e;let i=0,r;for(;(r=2*i+1)<n&&(r+1<n&&s[r+1]<s[r]&&r++,!(s[r]>=t));)s[i]=s[r],i=r;return s[i]=t,e}var lg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(lg.Float16Array=Float16Array);function qr(s,e){return new lg[s](e)}function cg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ta(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function np(){let s=ta("canvas");return s.style.display="block",s}var Qp={},gs=null;function hg(s){gs=s}function ug(){return gs}function na(...s){let e="THREE."+s.shift();gs?gs("log",e,...s):console.log(e,...s)}function dg(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Re(...s){s=dg(s);let e="THREE."+s.shift();if(gs)gs("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function qe(...s){s=dg(s);let e="THREE."+s.shift();if(gs)gs("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function un(...s){let e=s.join(" ");e in Qp||(Qp[e]=!0,Re(...s))}function fg(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var pg={[xo]:xo,[vo]:So,[yo]:yo,[Js]:Mo,[_o]:_o,[So]:vo,[bo]:bo,[Mo]:Js},Un=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jp=1234567,Zs=Math.PI/180,$s=180/Math.PI;function ei(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[s&255]+xn[s>>8&255]+xn[s>>16&255]+xn[s>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function tt(s,e,t){return Math.max(e,Math.min(t,s))}function ip(s,e){return(s%e+e)%e}function Gx(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Vx(s,e,t){return s!==e?(t-s)/(e-s):0}function po(s,e,t){return(1-t)*s+t*e}function Hx(s,e,t,n){return po(s,e,1-Math.exp(-t*n))}function Wx(s,e=1){return e-Math.abs(ip(s,e*2)-e)}function Xx(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function qx(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Yx(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Zx(s,e){return s+Math.random()*(e-s)}function Jx(s){return s*(.5-Math.random())}function $x(s){s!==void 0&&(jp=s);let e=jp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Kx(s){return s*Zs}function Qx(s){return s*$s}function jx(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function e_(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function pc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function t_(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*f,o*h,o*c);break;default:Re("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function id(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sp(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=id(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function rp(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=id(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var mg={DEG2RAD:Zs,RAD2DEG:$s,generateUUID:ei,clamp:tt,euclideanModulo:ip,mapLinear:Gx,inverseLerp:Vx,lerp:po,damp:Hx,pingpong:Wx,smoothstep:Xx,smootherstep:qx,randInt:Yx,randFloat:Zx,randFloatSpread:Jx,seededRandom:$x,degToRad:Kx,radToDeg:Qx,isPowerOfTwo:jx,ceilPowerOfTwo:e_,floorPowerOfTwo:pc,setQuaternionFromProperEuler:t_,normalize:rp,denormalize:sp},dp=class dp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};dp.prototype.isVector2=!0;var re=dp,Wt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],p=r[a+2],_=r[a+3];if(u!==_||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*_;g<0&&(d=-d,f=-f,p=-p,_=-_,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),M=Math.sin(v);m=Math.sin(m*v)/M,o=Math.sin(o*v)/M,l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+_*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Re("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},fp=class fp{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(em.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(em.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bd.copy(this).projectOnVector(e),this.sub(bd)}reflect(e){return this.sub(bd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fp.prototype.isVector3=!0;var D=fp,bd=new D,em=new Wt,pp=class pp{constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],_=i[0],g=i[3],m=i[6],v=i[1],M=i[4],y=i[7],w=i[2],b=i[5],x=i[8];return r[0]=a*_+o*v+l*w,r[3]=a*g+o*M+l*b,r[6]=a*m+o*y+l*x,r[1]=c*_+h*v+u*w,r[4]=c*g+h*M+u*b,r[7]=c*m+h*y+u*x,r[2]=d*_+f*v+p*w,r[5]=d*g+f*M+p*b,r[8]=d*m+f*y+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=u*_,e[1]=(i*c-h*n)*_,e[2]=(o*n-i*a)*_,e[3]=d*_,e[4]=(h*t-i*l)*_,e[5]=(i*r-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return un("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wd.makeScale(e,t)),this}rotate(e){return un("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wd.makeRotation(-e)),this}translate(e,t){return un("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};pp.prototype.isMatrix3=!0;var rt=pp,wd=new rt,tm=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nm=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function n_(){let s={enabled:!0,workingColorSpace:jr,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===St&&(i.r=Yi(i.r),i.g=Yi(i.g),i.b=Yi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===St&&(i.r=Zr(i.r),i.g=Zr(i.g),i.b=Zr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Fi?ea:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[jr]:{primaries:e,whitePoint:n,transfer:ea,toXYZ:tm,fromXYZ:nm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:e,whitePoint:n,transfer:St,toXYZ:tm,fromXYZ:nm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),s}var pt=n_();function Yi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Zr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ar,To=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ar===void 0&&(Ar=ta("canvas")),Ar.width=e.width,Ar.height=e.height;let i=Ar.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ar}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ta("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Yi(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Yi(t[n]/255)*255):t[n]=Yi(t[n]);return{data:t,width:e.width,height:e.height}}else return Re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},i_=0,Hn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:i_++}),this.uuid=ei(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Td(i[a].image)):r.push(Td(i[a]))}else r=Td(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Td(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?To.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Re("Texture: Unable to serialize Texture."),{})}var Ch=class extends Hn{constructor(e=null){un('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(e),this.isSource=!0}},s_=0,Ad=new D,Xt=class s extends Un{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Tn,i=Tn,r=Ut,a=Ni,o=En,l=Pn,c=s.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:s_++}),this.uuid=ei(),this.name="",this.source=new Hn(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ad).x}get height(){return this.source.getSize(Ad).y}get depth(){return this.source.getSize(Ad).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Re(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Re(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Cl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Jr:e.x=e.x-Math.floor(e.x);break;case Tn:e.x=e.x<0?0:1;break;case $r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Jr:e.y=e.y-Math.floor(e.y);break;case Tn:e.y=e.y<0?0:1;break;case $r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=Cl;Xt.DEFAULT_ANISOTROPY=1;var mp=class mp{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=tt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(f+1)/2,w=(m+1)/2,b=(h+d)/4,x=(u+_)/4,S=(p+g)/4;return M>y&&M>w?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=b/n,r=x/n):y>w?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=b/i,r=S/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=x/r,i=S/r),this.set(n,i,r,t),this}let v=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};mp.prototype.isVector4=!0;var xt=mp,ia=class extends Un{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ut,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Xt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ut,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Hn(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends ia{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ks=class extends Xt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Rh=class extends on{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Ks(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Qs=class extends Xt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Ph=class extends on{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Qs(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Du=class Du{constructor(e,t,n,i,r,a,o,l,c,h,u,d,f,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,u,d,f,p,_,g)}set(e,t,n,i,r,a,o,l,c,h,u,d,f,p,_,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Du().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Er.setFromMatrixColumn(e,0).length(),r=1/Er.setFromMatrixColumn(e,1).length(),a=1/Er.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d+_*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d-_*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,_=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=_-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-_*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(r_,e,a_)}lookAt(e,t,n){let i=this.elements;return Gn.subVectors(e,t),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),ls.crossVectors(n,Gn),ls.lengthSq()===0&&(Math.abs(n.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),ls.crossVectors(n,Gn)),ls.normalize(),Lc.crossVectors(Gn,ls),i[0]=ls.x,i[4]=Lc.x,i[8]=Gn.x,i[1]=ls.y,i[5]=Lc.y,i[9]=Gn.y,i[2]=ls.z,i[6]=Lc.z,i[10]=Gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],_=n[6],g=n[10],m=n[14],v=n[3],M=n[7],y=n[11],w=n[15],b=i[0],x=i[4],S=i[8],A=i[12],T=i[1],R=i[5],N=i[9],P=i[13],L=i[2],k=i[6],q=i[10],V=i[14],W=i[3],X=i[7],K=i[11],ue=i[15];return r[0]=a*b+o*T+l*L+c*W,r[4]=a*x+o*R+l*k+c*X,r[8]=a*S+o*N+l*q+c*K,r[12]=a*A+o*P+l*V+c*ue,r[1]=h*b+u*T+d*L+f*W,r[5]=h*x+u*R+d*k+f*X,r[9]=h*S+u*N+d*q+f*K,r[13]=h*A+u*P+d*V+f*ue,r[2]=p*b+_*T+g*L+m*W,r[6]=p*x+_*R+g*k+m*X,r[10]=p*S+_*N+g*q+m*K,r[14]=p*A+_*P+g*V+m*ue,r[3]=v*b+M*T+y*L+w*W,r[7]=v*x+M*R+y*k+w*X,r[11]=v*S+M*N+y*q+w*K,r[15]=v*A+M*P+y*V+w*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],_=e[7],g=e[11],m=e[15],v=l*f-c*d,M=o*f-c*u,y=o*d-l*u,w=a*f-c*h,b=a*d-l*h,x=a*u-o*h;return t*(_*v-g*M+m*y)-n*(p*v-g*w+m*b)+i*(p*M-_*w+m*x)-r*(p*y-_*b+g*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],_=e[13],g=e[14],m=e[15],v=t*o-n*a,M=t*l-i*a,y=t*c-r*a,w=n*l-i*o,b=n*c-r*o,x=i*c-r*l,S=h*_-u*p,A=h*g-d*p,T=h*m-f*p,R=u*g-d*_,N=u*m-f*_,P=d*m-f*g,L=v*P-M*N+y*R+w*T-b*A+x*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/L;return e[0]=(o*P-l*N+c*R)*k,e[1]=(i*N-n*P-r*R)*k,e[2]=(_*x-g*b+m*w)*k,e[3]=(d*b-u*x-f*w)*k,e[4]=(l*T-a*P-c*A)*k,e[5]=(t*P-i*T+r*A)*k,e[6]=(g*y-p*x-m*M)*k,e[7]=(h*x-d*y+f*M)*k,e[8]=(a*N-o*T+c*S)*k,e[9]=(n*T-t*N-r*S)*k,e[10]=(p*b-_*y+m*v)*k,e[11]=(u*y-h*b-f*v)*k,e[12]=(o*A-a*R-l*S)*k,e[13]=(t*R-n*A+i*S)*k,e[14]=(_*M-p*w-g*v)*k,e[15]=(h*w-u*M+d*v)*k,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,_=a*h,g=a*u,m=o*u,v=l*c,M=l*h,y=l*u,w=n.x,b=n.y,x=n.z;return i[0]=(1-(_+m))*w,i[1]=(f+y)*w,i[2]=(p-M)*w,i[3]=0,i[4]=(f-y)*b,i[5]=(1-(d+m))*b,i[6]=(g+v)*b,i[7]=0,i[8]=(p+M)*x,i[9]=(g-v)*x,i[10]=(1-(d+_))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Er.set(i[0],i[1],i[2]).length(),o=Er.set(i[4],i[5],i[6]).length(),l=Er.set(i[8],i[9],i[10]).length();r<0&&(a=-a),ii.copy(this);let c=1/a,h=1/o,u=1/l;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=h,ii.elements[5]*=h,ii.elements[6]*=h,ii.elements[8]*=u,ii.elements[9]*=u,ii.elements[10]*=u,t.setFromRotationMatrix(ii),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=Nn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===Nn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ms)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Nn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===Nn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===ms)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Du.prototype.isMatrix4=!0;var je=Du,Er=new D,ii=new je,r_=new D(0,0,0),a_=new D(1,1,1),ls=new D,Lc=new D,Gn=new D,im=new je,sm=new Wt,Cn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Re("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return im.makeRotationFromQuaternion(e),this.setFromRotationMatrix(im,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sm.setFromEuler(this),this.setFromQuaternion(sm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var js=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},o_=0,rm=new D,Cr=new Wt,ki=new je,Dc=new D,Qa=new D,l_=new D,c_=new Wt,am=new D(1,0,0),om=new D(0,1,0),lm=new D(0,0,1),cm={type:"added"},h_={type:"removed"},Rr={type:"childadded",child:null},Ed={type:"childremoved",child:null},Cd=!0,Rd=!0,yt=class s extends Un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:o_++}),this.uuid=ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new D,t=new Cn,n=new Wt,i=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new je},normalMatrix:{value:new rt}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=Cd,this.matrixWorldAutoUpdate=Rd,this.matrixWorldNeedsUpdate=!1,this.layers=new js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.premultiply(Cr),this}rotateX(e){return this.rotateOnAxis(am,e)}rotateY(e){return this.rotateOnAxis(om,e)}rotateZ(e){return this.rotateOnAxis(lm,e)}translateOnAxis(e,t){return rm.copy(e).applyQuaternion(this.quaternion),this.position.add(rm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(am,e)}translateY(e){return this.translateOnAxis(om,e)}translateZ(e){return this.translateOnAxis(lm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Dc.copy(e):Dc.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Qa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(Qa,Dc,this.up):ki.lookAt(Dc,Qa,this.up),this.quaternion.setFromRotationMatrix(ki),i&&(ki.extractRotation(i.matrixWorld),Cr.setFromRotationMatrix(ki),this.quaternion.premultiply(Cr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cm),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(h_),Ed.child=e,this.dispatchEvent(Ed),Ed.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cm),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,e,l_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,c_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return un('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Cd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){un('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Cd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return un('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){un('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rd=e}};yt.DEFAULT_UP=new D(0,1,0);var li=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},u_={type:"move"},er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(u_)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new li;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},Os={h:0,s:0,l:0};function Pd(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=pt.workingColorSpace){if(e=ip(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Pd(a,r,e+1/3),this.g=Pd(a,r,e),this.b=Pd(a,r,e-1/3)}return pt.colorSpaceToWorking(this,i),this}setStyle(e,t=tn){function n(r){r!==void 0&&parseFloat(r)<1&&Re("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Re("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Re("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){let n=gg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Re("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=Zr(e.r),this.g=Zr(e.g),this.b=Zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return pt.workingToColorSpace(_n.copy(this),e),Math.round(tt(_n.r*255,0,255))*65536+Math.round(tt(_n.g*255,0,255))*256+Math.round(tt(_n.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(_n.copy(this),t);let n=_n.r,i=_n.g,r=_n.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=tn){pt.workingToColorSpace(_n.copy(this),e);let t=_n.r,n=_n.g,i=_n.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(si),this.setHSL(si.h+e,si.s+t,si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(si),e.getHSL(Os),si.s===0&&(si.h=Os.h),Os.s===0&&(Os.h=si.h);let n=po(si.h,Os.h,t),i=po(si.s,Os.s,t),r=po(si.l,Os.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new Pe;Pe.NAMES=gg;var Ao=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pe(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Eo=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Pe(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Co=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ri=new D,Gi=new D,Id=new D,Vi=new D,Pr=new D,Ir=new D,hm=new D,Ld=new D,Dd=new D,Nd=new D,Ud=new xt,Fd=new xt,Od=new xt,xs=class s{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ri.subVectors(e,t),i.cross(ri);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ri.subVectors(i,t),Gi.subVectors(n,t),Id.subVectors(e,t);let a=ri.dot(ri),o=ri.dot(Gi),l=ri.dot(Id),c=Gi.dot(Gi),h=Gi.dot(Id),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vi.x),l.addScaledVector(a,Vi.y),l.addScaledVector(o,Vi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return Ud.setScalar(0),Fd.setScalar(0),Od.setScalar(0),Ud.fromBufferAttribute(e,t),Fd.fromBufferAttribute(e,n),Od.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Ud,r.x),a.addScaledVector(Fd,r.y),a.addScaledVector(Od,r.z),a}static isFrontFacing(e,t,n,i){return ri.subVectors(n,t),Gi.subVectors(e,t),ri.cross(Gi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),ri.cross(Gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;Pr.subVectors(i,n),Ir.subVectors(r,n),Ld.subVectors(e,n);let l=Pr.dot(Ld),c=Ir.dot(Ld);if(l<=0&&c<=0)return t.copy(n);Dd.subVectors(e,i);let h=Pr.dot(Dd),u=Ir.dot(Dd);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Pr,a);Nd.subVectors(e,r);let f=Pr.dot(Nd),p=Ir.dot(Nd);if(p>=0&&f<=p)return t.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ir,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return hm.subVectors(r,i),o=(u-h)/(u-h+(f-p)),t.copy(i).addScaledVector(hm,o);let m=1/(g+_+d);return a=_*m,o=d*m,t.copy(n).addScaledVector(Pr,a).addScaledVector(Ir,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},nn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ai):ai.fromBufferAttribute(r,a),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nc.copy(n.boundingBox)),Nc.applyMatrix4(e.matrixWorld),this.union(Nc)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ja),Uc.subVectors(this.max,ja),Lr.subVectors(e.a,ja),Dr.subVectors(e.b,ja),Nr.subVectors(e.c,ja),!Bd(d_,Lr,Dr,Nr,Uc)))return!1;cs.subVectors(Dr,Lr),hs.subVectors(Nr,Dr),Bs.subVectors(Lr,Nr);let t=[0,-cs.z,cs.y,0,-hs.z,hs.y,0,-Bs.z,Bs.y,cs.z,0,-cs.x,hs.z,0,-hs.x,Bs.z,0,-Bs.x,-cs.y,cs.x,0,-hs.y,hs.x,0,-Bs.y,Bs.x,0];return Bd(t,Lr,Dr,Nr,Uc)?(Fc.crossVectors(cs,hs),t=[Fc.x,Fc.y,Fc.z],Bd(t,Lr,Dr,Nr,Uc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hi=[new D,new D,new D,new D,new D,new D,new D,new D],ai=new D,Nc=new nn,Lr=new D,Dr=new D,Nr=new D,cs=new D,hs=new D,Bs=new D,ja=new D,Uc=new D,Fc=new D,zs=new D,d_=[1,0,0,0,1,0,0,0,1];function Bd(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){zs.fromArray(s,r);let o=i.x*Math.abs(zs.x)+i.y*Math.abs(zs.y)+i.z*Math.abs(zs.z),l=e.dot(zs),c=t.dot(zs),h=n.dot(zs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Kt=new D,Oc=new re,f_=0,bt=class extends Un{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:f_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=fc,this.updateRanges=[],this.gpuType=dn,this.version=0,this._normalizationScale=e!==void 0?id(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Oc.fromBufferAttribute(this,t),Oc.applyMatrix3(e),this.setXY(t,Oc.x,Oc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):rp(e,this.array)}},Ih=class extends bt{constructor(e,t,n){super(new Int8Array(e),t,n)}},Lh=class extends bt{constructor(e,t,n){super(new Uint8Array(e),t,n)}},Dh=class extends bt{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},Nh=class extends bt{constructor(e,t,n){super(new Int16Array(e),t,n)}},sa=class extends bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Uh=class extends bt{constructor(e,t,n){super(new Int32Array(e),t,n)}},ra=class extends bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Fh=class extends bt{constructor(e,t,n){typeof Float16Array<"u"?super(new Float16Array(e),t,n):(un("Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array."),super(new Float32Array(e),t,n)),this.isFloat16BufferAttribute=!0}},Fe=class extends bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},p_=new nn,eo=new D,zd=new D,Qt=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):p_.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;eo.subVectors(e,this.center);let t=eo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(eo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(eo.copy(e.center).add(zd)),this.expandByPoint(eo.copy(e.center).sub(zd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},m_=0,Zn=new je,kd=new yt,Ur=new D,Vn=new nn,to=new nn,wi=new D,Bc=new D,zc=new D,at=class s extends Un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:m_++}),this.uuid=ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kx(e)?ra:sa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,t,n){return Zn.makeTranslation(e,t,n),this.applyMatrix4(Zn),this}scale(e,t,n){return Zn.makeScale(e,t,n),this.applyMatrix4(Zn),this}lookAt(e){return kd.lookAt(e),kd.updateMatrix(),this.applyMatrix4(kd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ur).negate(),this.translate(Ur.x,Ur.y,Ur.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Fe(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Bc.addVectors(this.boundingBox.min,Vn.min),zc.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(Bc),this.boundingBox.expandByPoint(zc)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];to.setFromBufferAttribute(o),this.morphTargetsRelative?(Bc.addVectors(Vn.min,to.min),zc.addVectors(Vn.max,to.max),Vn.expandByPoint(Bc),Vn.expandByPoint(zc)):(Vn.expandByPoint(to.min),Vn.expandByPoint(to.max))}Vn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)wi.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(wi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)wi.fromBufferAttribute(o,c),l&&(Ur.fromBufferAttribute(e,c),wi.add(Ur)),i=Math.max(i,n.distanceToSquared(wi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new bt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)o[A]=new D,l[A]=new D;let h=new D,u=new D,d=new D,f=new re,p=new re,_=new re,g=new D,m=new D;function v(A,T,R){c[A]=c[T]=c[R]=1,h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,T),d.fromBufferAttribute(n,R),f.fromBufferAttribute(r,A),p.fromBufferAttribute(r,T),_.fromBufferAttribute(r,R),u.sub(h),d.sub(h),p.sub(f),_.sub(f);let N=1/(p.x*_.y-_.x*p.y);isFinite(N)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(N),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(N),o[A].add(g),o[T].add(g),o[R].add(g),l[A].add(m),l[T].add(m),l[R].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let A=0,T=M.length;A<T;++A){let R=M[A],N=R.start,P=R.count;for(let L=N,k=Math.min(e.count,N+P);L<k;L+=3)v(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let y=new D,w=new D,b=new D,x=new D;function S(A){b.fromBufferAttribute(i,A),x.copy(b);let T=o[A];y.copy(T),y.sub(b.multiplyScalar(b.dot(T))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),w.crossVectors(x,T);let N=w.dot(l[A])<0?-1:1;a.setXYZW(A,y.x,y.y,y.z,N)}for(let A=0,T=n.count;A<T;++A)c[A]&&S(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wi.fromBufferAttribute(e,t),wi.normalize(),e.setXYZ(t,wi.x,wi.y,wi.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new bt(d,h,u)}if(this.index===null)return Re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},tr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=fc,this.updateRanges=[],this.version=0,this.uuid=ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=um(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=um(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function um(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=ei()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var wn=new D,_s=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?id(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){na("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){na("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sp(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):rp(e,this.data.array)}},Gd=new D,g_=new D,x_=new rt,Jn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Gd.subVectors(n,t).cross(g_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Gd),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||x_.getNormalMatrix(e),i=this.coplanarPoint(Gd).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},__=0,jt=class extends Un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:__++}),this.uuid=ei(),this.name="",this.type="Material",this.blending=_r,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ou,this.blendDst=Bu,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=Js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$f,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fo,this.stencilZFail=fo,this.stencilZPass=fo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Re(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Re(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Pe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Jn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new re().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},vs=class extends jt{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fr,no=new D,Or=new D,Br=new D,zr=new re,io=new re,xg=new je,kc=new D,so=new D,Gc=new D,dm=new re,Vd=new re,fm=new re,nr=class extends yt{constructor(e=new vs){if(super(),this.isSprite=!0,this.type="Sprite",Fr===void 0){Fr=new at;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new tr(t,5);Fr.setIndex([0,1,2,0,2,3]),Fr.setAttribute("position",new _s(n,3,0,!1)),Fr.setAttribute("uv",new _s(n,2,3,!1))}this.geometry=Fr,this.material=e,this.center=new re(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&qe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Or.setFromMatrixScale(this.matrixWorld),xg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Br.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Or.multiplyScalar(-Br.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Vc(kc.set(-.5,-.5,0),Br,a,Or,i,r),Vc(so.set(.5,-.5,0),Br,a,Or,i,r),Vc(Gc.set(.5,.5,0),Br,a,Or,i,r),dm.set(0,0),Vd.set(1,0),fm.set(1,1);let o=e.ray.intersectTriangle(kc,so,Gc,!1,no);if(o===null&&(Vc(so.set(-.5,.5,0),Br,a,Or,i,r),Vd.set(0,1),o=e.ray.intersectTriangle(kc,Gc,so,!1,no),o===null))return;let l=e.ray.origin.distanceTo(no);l<e.near||l>e.far||t.push({distance:l,point:no.clone(),uv:xs.getInterpolation(no,kc,so,Gc,dm,Vd,fm,new re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Vc(s,e,t,n,i,r){zr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(io.x=r*zr.x-i*zr.y,io.y=i*zr.x+r*zr.y):io.copy(zr),s.copy(e),s.x+=io.x,s.y+=io.y,s.applyMatrix4(xg)}var Hc=new D,pm=new D,Ro=class extends yt{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,i=t.length;n<i;n++){let r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this.transition=e.transition,this}addLevel(e,t=0,n=0){t=Math.abs(t);let i=this.levels,r;for(r=0;r<i.length&&!(t<i[r].distance);r++);return i.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let i=t.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let r=t[n].distance;if(t[n].object.visible&&this.transition===!1&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){Hc.setFromMatrixPosition(this.matrixWorld);let i=e.ray.origin.distanceTo(Hc);this.getObjectForDistance(i).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){Hc.setFromMatrixPosition(e.matrixWorld),pm.setFromMatrixPosition(this.matrixWorld);let n=Hc.distanceTo(pm)/e.zoom;t[0].object.visible=!0;let i,r;for(i=1,r=t.length;i<r;i++){let a=t[i].distance;if(t[i].object.visible&&this.transition===!1&&(a-=a*t[i].hysteresis),n>=a)t[i-1].object.visible=!1,t[i].object.visible=!0;else break}if(this._currentLevel=i-1,this._transitionProgress=0,this.transition===!0&&i<r&&t[i].hysteresis>0){let a=t[i].distance,o=a*(1-Math.min(t[i].hysteresis,1));n>o&&(t[i].object.visible=!0,this._transitionProgress=(n-o)/(a-o),i++)}for(;i<r;i++)t[i].object.visible=!1}}toJSON(e){let t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.transition=this.transition,t.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let a=n[i];t.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return t}},Wi=new D,Hd=new D,Wc=new D,Xc=new D,Zi=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wi.copy(this.origin).addScaledVector(this.direction,t),Wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Hd.copy(e).add(t).multiplyScalar(.5),Wc.copy(t).sub(e).normalize(),Xc.copy(this.origin).sub(Hd);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Wc),o=Xc.dot(this.direction),l=-Xc.dot(Wc),c=Xc.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Hd).addScaledVector(Wc,d),f}intersectSphere(e,t){if(e.radius<0)return null;Wi.subVectors(e.center,this.origin);let n=Wi.dot(this.direction),i=Wi.dot(Wi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Wi)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,_=t.y-a.y,g=t.z-a.z,m=n.x-a.x,v=n.y-a.y,M=n.z-a.z,y=Math.abs(l),w=Math.abs(c),b=Math.abs(h),x,S,A,T,R,N,P,L,k,q,V,W;if(y>=w&&y>=b?(A=l,N=u,k=p,W=m,l>=0?(x=c,S=h,T=d,R=f,P=_,L=g,q=v,V=M):(x=h,S=c,T=f,R=d,P=g,L=_,q=M,V=v)):w>=b?(A=c,N=d,k=_,W=v,c>=0?(x=h,S=l,T=f,R=u,P=g,L=p,q=M,V=m):(x=l,S=h,T=u,R=f,P=p,L=g,q=m,V=M)):(A=h,N=f,k=g,W=M,h>=0?(x=l,S=c,T=u,R=d,P=p,L=_,q=m,V=v):(x=c,S=l,T=d,R=u,P=_,L=p,q=v,V=m)),A===0)return null;let X=x/A,K=S/A,ue=1/A,ie=T-X*N,Be=R-K*N,$=P-X*k,fe=L-K*k,Ee=q-X*W,ze=V-K*W,H=Ee*fe-ze*$,oe=ie*ze-Be*Ee,Me=$*Be-fe*ie;if(i){if(H<0||oe<0||Me<0)return null}else if((H<0||oe<0||Me<0)&&(H>0||oe>0||Me>0))return null;let Se=H+oe+Me;if(Se===0)return null;let Ie=ue*(H*N+oe*k+Me*W);return(Se>0?Ie<0:Ie>0)?null:this.at(Ie/Se,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kn=class extends jt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Ra,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},mm=new je,ks=new Zi,qc=new Qt,gm=new D,Yc=new D,Zc=new D,Jc=new D,xm=new D,_m=new D,vm=new D,$c=new re,Kc=new re,Qc=new re,Wd=new xt,jc=new xt,ym=new D,eh=new D,Lt=class extends yt{constructor(e=new at,t=new Kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){jc.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Wd.fromBufferAttribute(a[c],t),o?jc.addScaledVector(Wd,u):jc.addScaledVector(Wd.sub(n),u))}n.add(jc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qc.copy(n.boundingSphere),qc.applyMatrix4(r),ks.copy(e.ray).recast(e.near),!(qc.containsPoint(ks.origin)===!1&&(ks.intersectSphere(qc,gm)===null||ks.origin.distanceToSquared(gm)>(e.far-e.near)**2))&&(mm.copy(r).invert(),ks.copy(e.ray).applyMatrix4(mm),!(n.boundingBox!==null&&ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ks)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=a[g.materialIndex],v=Math.max(g.start,f.start),M=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,w=M;y<w;y+=3){let b=o.getX(y),x=o.getX(y+1),S=o.getX(y+2);i=th(this,m,e,n,c,h,u,b,x,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let v=o.getX(g),M=o.getX(g+1),y=o.getX(g+2);i=th(this,a,e,n,c,h,u,v,M,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=a[g.materialIndex],v=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,w=M;y<w;y+=3){let b=y,x=y+1,S=y+2;i=th(this,m,e,n,c,h,u,b,x,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let v=g,M=g+1,y=g+2;i=th(this,a,e,n,c,h,u,v,M,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function v_(s,e,t,n,i,r,a,o){let l;if(e.side===Mn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===mi,o),l===null)return null;eh.copy(o),eh.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(eh);return c<t.near||c>t.far?null:{distance:c,point:eh.clone(),object:s}}function th(s,e,t,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,Yc),s.getVertexAttribute("position",l,Zc),s.getVertexAttribute("position",c,Jc);let h=v_(s,e,t,n,Yc,Zc,Jc,ym);if(h){let u=new D;xs.getBarycoord(ym,Yc,Zc,Jc,u),i&&(s.getVertexAttribute("uv",o,$c),s.getVertexAttribute("uv",l,Kc),s.getVertexAttribute("uv",c,Qc),h.uv=new re().addScaledVector($c,u.x).addScaledVector(Kc,u.y).addScaledVector(Qc,u.z)),r&&(s.getVertexAttribute("uv1",o,$c),s.getVertexAttribute("uv1",l,Kc),s.getVertexAttribute("uv1",c,Qc),h.uv1=new re().addScaledVector($c,u.x).addScaledVector(Kc,u.y).addScaledVector(Qc,u.z)),a&&(s.getVertexAttribute("normal",o,xm),s.getVertexAttribute("normal",l,_m),s.getVertexAttribute("normal",c,vm),h.normal=new D().addScaledVector(xm,u.x).addScaledVector(_m,u.y).addScaledVector(vm,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new D,materialIndex:0};xs.getNormal(Yc,Zc,Jc,d.normal),h.face=d,h.barycoord=u}return h}var ro=new xt,Mm=new xt,Sm=new xt,bm=new xt,ao=new xt,nh=new D,Xd=new Qt,wm=new je,qd=new Zi,Po=class extends Lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ah,this.bindMatrix=new je,this.bindMatrixInverse=new je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new nn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,nh),this.boundingBox.expandByPoint(nh)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Qt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,nh),this.boundingSphere.expandByPoint(nh)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xd.copy(this.boundingSphere),Xd.applyMatrix4(i),e.ray.intersectsSphere(Xd)!==!1&&(wm.copy(i).invert(),qd.copy(e.ray).applyMatrix4(wm),!(this.boundingBox!==null&&qd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,qd)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(ao.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,ao),n.x=ao.x,n.y=ao.y,n.z=ao.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new xt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ah?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Wf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Re("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Mm.fromBufferAttribute(i.attributes.skinIndex,e),Sm.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(ro.copy(t),t.set(0,0,0,0)):(ro.set(t.x,t.y,t.z,1),t.set(0,0,0)),ro.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Sm.getComponent(r);if(a!==0){let o=Mm.getComponent(r);bm.copy(ro).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(bm,a)}}return t.isVector4&&(t.w=ro.w),t.applyMatrix4(this.bindMatrixInverse)}},aa=class extends yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},An=class extends Xt{constructor(e=null,t=1,n=1,i,r,a,o,l,c=Ct,h=Ct,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Tm=new je,y_=new je,Io=class s{constructor(e=[],t=[]){this.uuid=ei(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Re("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:y_;Tm.multiplyMatrices(o,t[r]),Tm.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new An(t,e,e,En,dn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(Re("Skeleton: No bone found with UUID:",r),a=new aa),this.bones.push(a),this.boneInverses.push(new je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Ji=class extends bt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},kr=new je,Am=new je,ih=[],Em=new nn,M_=new je,oo=new Lt,lo=new Qt,ys=class extends Lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ji(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,M_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new nn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,kr),Em.copy(e.boundingBox).applyMatrix4(kr),this.boundingBox.union(Em)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,kr),lo.copy(e.boundingSphere).applyMatrix4(kr),this.boundingSphere.union(lo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(oo.geometry=this.geometry,oo.material=this.material,oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lo.copy(this.boundingSphere),lo.applyMatrix4(n),e.ray.intersectsSphere(lo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,kr),Am.multiplyMatrices(n,kr),oo.matrixWorld=Am,oo.raycast(e,ih);for(let a=0,o=ih.length;a<o;a++){let l=ih[a];l.instanceId=r,l.object=this,t.push(l)}ih.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ji(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new An(new Float32Array(i*this.count),i,this.count,Dl,dn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Gs=new Qt,S_=new re(.5,.5),sh=new D,Ci=class{constructor(e=new Jn,t=new Jn,n=new Jn,i=new Jn,r=new Jn,a=new Jn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Nn,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],_=r[9],g=r[10],m=r[11],v=r[12],M=r[13],y=r[14],w=r[15];if(i[0].setComponents(c-a,f-h,m-p,w-v).normalize(),i[1].setComponents(c+a,f+h,m+p,w+v).normalize(),i[2].setComponents(c+o,f+u,m+_,w+M).normalize(),i[3].setComponents(c-o,f-u,m-_,w-M).normalize(),n)i[4].setComponents(l,d,g,y).normalize(),i[5].setComponents(c-l,f-d,m-g,w-y).normalize();else if(i[4].setComponents(c-l,f-d,m-g,w-y).normalize(),t===Nn)i[5].setComponents(c+l,f+d,m+g,w+y).normalize();else if(t===ms)i[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(e){Gs.center.set(0,0,0);let t=S_.distanceTo(e.center);return Gs.radius=.7071067811865476+t,Gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(sh.x=i.normal.x>0?e.max.x:e.min.x,sh.y=i.normal.y>0?e.max.y:e.min.y,sh.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(sh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cm=new je,oa=class s{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];Cm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ci),n[i].setFromProjectionMatrix(Cm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Ci),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};function b_(s,e){return s-e}function w_(s,e){return s.z-e.z}function T_(s,e){return e.z-s.z}var lf=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},Dn=new je,A_=new Pe(1,1,1),E_=new Ci,C_=new oa,rh=new nn,Ti=new Qt,Yd=new D,Rm=new D,Pm=new D,R_=new D,Zd=new lf,vn=new Lt,ah=[];function P_(s,e,t=0){let n=e.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==e.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let a=0;a<n;a++)e.setComponent(r+t,a,s.getComponent(r,a))}else e.array.set(s.array,t*n);e.needsUpdate=!0}function Ai(s,e){if(s.constructor!==e.constructor){let t=Math.min(s.length,e.length);for(let n=0;n<t;n++)e[n]=s[n]}else{let t=Math.min(s.length,e.length);e.set(new s.constructor(s.buffer,0,t))}}var Lo=class extends Lt{constructor(e,t,n=t*2,i){super(new at,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(e){if(e===0)return this._indirectTexture;let t=this._indirectTextures,n=t[e-1];return n===void 0&&(n=this._createIndirectTexture(),t[e-1]=n),n}_createIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e);return new An(t,e,e,La,Xn)}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new An(t,e,e,En,dn);this._matricesTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new An(t,e,e,En,dn);n.colorSpace=pt.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let a=e.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),u=new bt(h,l,c);t.setAttribute(r,u)}if(e.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new bt(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=e.getAttribute(n),r=t.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nn);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Dn),this.getBoundingBoxAt(r,rh).applyMatrix4(Dn),e.union(rh)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qt);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Dn),this.getBoundingSphereAt(r,Ti).applyMatrix4(Dn),e.union(Ti)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(i=Kp(this._availableInstanceIds),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;Dn.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(A_.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let a=e.getIndex();if(a!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?a.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(l=Kp(this._availableGeometryIds),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(i&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute("position").count;for(let h in n.attributes){let u=t.getAttribute(h),d=n.getAttribute(h);P_(u,d,l);let f=u.itemSize;for(let p=u.count,_=c;p<_;p++){let g=l+p;for(let m=0;m<f;m++)d.setComponent(g,m,0)}d.needsUpdate=!0,d.addUpdateRange(l*f,c*f)}if(i){let h=o.indexStart,u=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let d=0;d<a.count;d++)r.setX(h+d,l+a.getX(d));for(let d=a.count,f=u;d<f;d++)r.setX(h+d,l);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=i?o.indexStart:o.vertexStart,o.count=i?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,$p(this._availableGeometryIds,e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,$p(this._availableInstanceIds,e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,i=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=i[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==t){let{indexStart:h,vertexStart:u,reservedIndexCount:d}=c,f=r.index,p=f.array,_=e-u;for(let g=h;g<h+d;g++)p[g]=p[g]+_;f.array.copyWithin(t,h,h+d),f.addUpdateRange(t,d),f.needsUpdate=!0,c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:h,reservedVertexCount:u}=c,d=r.attributes;for(let f in d){let p=d[f],{array:_,itemSize:g}=p;_.copyWithin(e*g,h*g,(h+u)*g),p.addUpdateRange(e*g,u*g),p.needsUpdate=!0}c.vertexStart=e}e+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){let r=new nn,a=n.index,o=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;a&&(h=a.getX(h)),r.expandByPoint(Yd.fromBufferAttribute(o,h))}i.boundingBox=r}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){let r=new Qt;this.getBoundingBoxAt(e,rh),rh.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let u=c;a&&(u=a.getX(u)),Yd.fromBufferAttribute(o,u),l=Math.max(l,r.center.distanceToSquared(Yd))}r.radius=Math.sqrt(l),i.boundingSphere=r}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,i=this._matricesTexture.image.data;return t.toArray(i,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(b_);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let i=new Int32Array(e),r=new Int32Array(e);Ai(this._multiDrawCounts,i),Ai(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r;let a=new Int32Array(e),o=new Int32Array(e),l=new Int32Array(e);Ai(this._mergedDrawCounts,a),Ai(this._mergedDrawStarts,o),Ai(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=e;let c=this._indirectTexture,h=this._matricesTexture,u=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),Ai(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),h.dispose(),this._initMatricesTexture(),Ai(h.image.data,this._matricesTexture.image.data),u&&(u.dispose(),this._initColorsTexture(),Ai(u.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new at,this._initializeGeometry(r));let a=this.geometry;r.index&&Ai(r.index.array,a.index.array);for(let o in r.attributes)Ai(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(e,t){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),Ti.copy(this.boundingSphere),Ti.applyMatrix4(r),e.ray.intersectsSphere(Ti)!==!1){vn.material=this.material,vn.geometry.index=a.index,vn.geometry.attributes=a.attributes,vn.geometry.boundingBox===null&&(vn.geometry.boundingBox=new nn),vn.geometry.boundingSphere===null&&(vn.geometry.boundingSphere=new Qt);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,h=i[c];vn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,vn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,vn.geometry.boundingBox),this.getBoundingSphereAt(c,vn.geometry.boundingSphere),vn.raycast(e,ah);for(let u=0,d=ah.length;u<d;u++){let f=ah[u];f.object=this,f.batchId=o,t.push(f)}ah.length=0}vn.material=null,vn.geometry.index=null,vn.geometry.attributes={},vn.geometry.setDrawRange(0,1/0)}}copy(e,t){return super.copy(e,t),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this.customSort=e.customSort,this._geometryInfo=e._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox!==null?n.boundingBox.clone():null,boundingSphere:n.boundingSphere!==null?n.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(n=>({...n})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._multiDrawCount=e._multiDrawCount,this._mergedDrawCount=e._mergedDrawCount,this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture!==null?(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let e of this._indirectTextures)e!==void 0&&e.dispose();this._indirectTextures=[]}_updateDrawParameters(e,t,n,i="multiDraw",r=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=t.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=1;n.wireframe&&(l=2,o=t.attributes.position.count>65535?4:2);let c=this._instanceInfo,h=this._multiDrawStarts,u=this._multiDrawCounts,d=this._mergedDrawStarts,f=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,_=this._geometryInfo,g=this.perObjectFrustumCulled,m=r.image.data,v=e.isArrayCamera?C_:E_;g&&(e.isArrayCamera?v.setFromArrayCamera(e):(Dn.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),v.setFromProjectionMatrix(Dn,e.coordinateSystem,e.reversedDepth)));let M=0,y=0;if(this.sortObjects){Dn.copy(this.matrixWorld).invert(),Rm.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Dn),Pm.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(Dn);for(let x=0,S=c.length;x<S;x++)if(c[x].visible&&c[x].active){let A=c[x].geometryIndex;this.getMatrixAt(x,Dn),this.getBoundingSphereAt(A,Ti).applyMatrix4(Dn);let T=!1;if(g&&(T=!v.intersectsSphere(Ti)),!T){let R=_[A],N=R_.subVectors(Ti.center,Rm).dot(Pm);Zd.push(R.start,R.count,N,x)}}let w=Zd.list,b=this.customSort;b===null?w.sort(n.transparent?T_:w_):b.call(this,w,e);for(let x=0,S=w.length;x<S;x++){let A=w[x],T=A.start*o*l,R=A.count*l;i==="merged"?y>0&&d[y-1]===T&&f[y-1]===R?p[y-1]++:(d[y]=T,f[y]=R,p[y]=1,y++):(h[M]=T,u[M]=R),m[M]=A.index,M++}Zd.reset()}else for(let w=0,b=c.length;w<b;w++)if(c[w].visible&&c[w].active){let x=c[w].geometryIndex,S=!1;if(g&&(this.getMatrixAt(w,Dn),this.getBoundingSphereAt(x,Ti).applyMatrix4(Dn),S=!v.intersectsSphere(Ti)),!S){let A=_[x],T=A.start*o*l,R=A.count*l;i==="merged"?y>0&&d[y-1]===T&&f[y-1]===R?p[y-1]++:(d[y]=T,f[y]=R,p[y]=1,y++):(h[M]=T,u[M]=R),m[M]=w,M++}}r.needsUpdate=!0,this._multiDrawCount=M,this._mergedDrawCount=y,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(e,t,n,i,r){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,i,r)}onBeforeShadow(e,t,n,i,r,a){e.isWebGPURenderer!==!0&&this._updateDrawParameters(i,r,a)}},ln=class extends jt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Oh=new D,Bh=new D,Im=new je,co=new Zi,oh=new Qt,Jd=new D,Lm=new D,ui=class extends yt{constructor(e=new at,t=new ln){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Oh.fromBufferAttribute(t,i-1),Bh.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Oh.distanceTo(Bh);e.setAttribute("lineDistance",new Fe(n,1))}else Re("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oh.copy(n.boundingSphere),oh.applyMatrix4(i),oh.radius+=r,e.ray.intersectsSphere(oh)===!1)return;Im.copy(i).invert(),co.copy(e.ray).applyMatrix4(Im);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=f,g=p-1;_<g;_+=c){let m=h.getX(_),v=h.getX(_+1),M=lh(this,e,co,l,m,v,_);M&&t.push(M)}if(this.isLineLoop){let _=h.getX(p-1),g=h.getX(f),m=lh(this,e,co,l,_,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let _=f,g=p-1;_<g;_+=c){let m=lh(this,e,co,l,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){let _=lh(this,e,co,l,p-1,f,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function lh(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(Oh.fromBufferAttribute(o,i),Bh.fromBufferAttribute(o,r),t.distanceSqToSegment(Oh,Bh,Jd,Lm)>n)return;Jd.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Jd);if(!(c<e.near||c>e.far))return{distance:c,point:Lm.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Dm=new D,Nm=new D,Wn=class extends ui{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Dm.fromBufferAttribute(t,i),Nm.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Dm.distanceTo(Nm);e.setAttribute("lineDistance",new Fe(n,1))}else Re("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Do=class extends ui{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},la=class extends jt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Um=new je,cf=new Zi,ch=new Qt,hh=new D,ir=class extends yt{constructor(e=new at,t=new la){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ch.copy(n.boundingSphere),ch.applyMatrix4(i),ch.radius+=r,e.ray.intersectsSphere(ch)===!1)return;Um.copy(i).invert(),cf.copy(e.ray).applyMatrix4(Um);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,_=f;p<_;p++){let g=c.getX(p);hh.fromBufferAttribute(u,g),Fm(hh,g,l,i,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,_=f;p<_;p++)hh.fromBufferAttribute(u,p),Fm(hh,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Fm(s,e,t,n,i,r,a){let o=cf.distanceSqToPoint(s);if(o<t){let l=new D;cf.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var No=class extends Xt{constructor(e,t,n,i,r=Ut,a=Ut,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},zh=class extends No{constructor(e,t,n,i,r,a,o,l){super({},e,t,n,i,r,a,o,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},kh=class extends Xt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Ct,this.minFilter=Ct,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new Hn(Object.assign({},e.image)),this}},sr=class extends Xt{constructor(e=[],t,n,i,r,a,o,l,c,h,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Gh=class extends sr{constructor(e,t,n,i,r,a){super(e,t,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=Tn,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Vh=class extends sr{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,jn),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},Ms=class extends Xt{constructor(e=[],t=jn,n,i,r,a,o,l,c,h){super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ss=class extends Xt{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hh=class extends Xt{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let h=e?e.parentNode:null;h!==null&&"requestPaint"in h&&(h.onpaint=()=>{this.needsUpdate=!0},h.requestPaint())}dispose(){let e=this.image?this.image.parentNode:null;e!==null&&"onpaint"in e&&(e.onpaint=null),super.dispose()}},Ri=class extends Xt{constructor(e,t,n=Xn,i,r,a,o=Ct,l=Ct,c,h=hi,u=1){if(h!==hi&&h!==_i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ca=class extends Ri{constructor(e,t=Xn,n=jn,i,r,a=Ct,o=Ct,l,c=hi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ha=class extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Pi=class s extends at{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Fe(c,3)),this.setAttribute("normal",new Fe(h,3)),this.setAttribute("uv",new Fe(u,2));function p(_,g,m,v,M,y,w,b,x,S,A){let T=y/x,R=w/S,N=y/2,P=w/2,L=b/2,k=x+1,q=S+1,V=0,W=0,X=new D;for(let K=0;K<q;K++){let ue=K*R-P;for(let ie=0;ie<k;ie++){let Be=ie*T-N;X[_]=Be*v,X[g]=ue*M,X[m]=L,c.push(X.x,X.y,X.z),X[_]=0,X[g]=0,X[m]=b>0?1:-1,h.push(X.x,X.y,X.z),u.push(ie/x),u.push(1-K/S),V+=1}}for(let K=0;K<S;K++)for(let ue=0;ue<x;ue++){let ie=d+ue+k*K,Be=d+ue+k*(K+1),$=d+(ue+1)+k*(K+1),fe=d+(ue+1)+k*K;l.push(ie,Be,fe),l.push(Be,$,fe),W+=6}o.addGroup(f,W,A),f+=W,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Uo=class s extends at{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+r,_=i+1,g=new D,m=new D;for(let v=0;v<=p;v++){let M=0,y=0,w=0,b=0;if(v<=n){let A=v/n,T=A*Math.PI/2;y=-h-e*Math.cos(T),w=e*Math.sin(T),b=-e*Math.cos(T),M=A*u}else if(v<=n+r){let A=(v-n)/r;y=-h+A*t,w=e,b=0,M=u+A*d}else{let A=(v-n-r)/n,T=A*Math.PI/2;y=h+e*Math.sin(T),w=e*Math.cos(T),b=e*Math.sin(T),M=u+d+A*u}let x=Math.max(0,Math.min(1,M/f)),S=0;v===0?S=-.5/i:v===p&&(S=.5/i);for(let A=0;A<=i;A++){let T=A/i,R=T*Math.PI*2,N=Math.sin(R),P=Math.cos(R);m.x=-w*P,m.y=y,m.z=w*N,o.push(m.x,m.y,m.z),g.set(-w*P,b,w*N),g.normalize(),l.push(g.x,g.y,g.z),c.push(T+S,x)}if(v>0){let A=(v-1)*_;for(let T=0;T<i;T++){let R=A+T,N=A+T+1,P=v*_+T,L=v*_+T+1;a.push(R,N,P),a.push(N,L,P)}}}this.setIndex(a),this.setAttribute("position",new Fe(o,3)),this.setAttribute("normal",new Fe(l,3)),this.setAttribute("uv",new Fe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Fo=class s extends at{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new D,h=new re;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Fe(a,3)),this.setAttribute("normal",new Fe(o,3)),this.setAttribute("uv",new Fe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},$i=class s extends at{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,_=[],g=n/2,m=0;v(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(d,3)),this.setAttribute("uv",new Fe(f,2));function v(){let y=new D,w=new D,b=0,x=(t-e)/n;for(let S=0;S<=r;S++){let A=[],T=S/r,R=T*(t-e)+e;for(let N=0;N<=i;N++){let P=N/i,L=P*l+o,k=Math.sin(L),q=Math.cos(L);w.x=R*k,w.y=-T*n+g,w.z=R*q,u.push(w.x,w.y,w.z),y.set(k,x,q).normalize(),d.push(y.x,y.y,y.z),f.push(P,1-T),A.push(p++)}_.push(A)}for(let S=0;S<i;S++)for(let A=0;A<r;A++){let T=_[A][S],R=_[A+1][S],N=_[A+1][S+1],P=_[A][S+1];(e>0||A!==0)&&(h.push(T,R,P),b+=3),(t>0||A!==r-1)&&(h.push(R,N,P),b+=3)}c.addGroup(m,b,0),m+=b}function M(y){let w=p,b=new re,x=new D,S=0,A=y===!0?e:t,T=y===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,g*T,0),d.push(0,T,0),f.push(.5,.5),p++;let R=p;for(let N=0;N<=i;N++){let L=N/i*l+o,k=Math.cos(L),q=Math.sin(L);x.x=A*q,x.y=g*T,x.z=A*k,u.push(x.x,x.y,x.z),d.push(0,T,0),b.x=k*.5+.5,b.y=q*.5*T+.5,f.push(b.x,b.y),p++}for(let N=0;N<i;N++){let P=w+N,L=R+N;y===!0?h.push(L,L+1,P):h.push(L+1,L,P),S+=3}c.addGroup(m,S,y===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ua=class s extends $i{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ki=class s extends at{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Fe(r,3)),this.setAttribute("normal",new Fe(r.slice(),3)),this.setAttribute("uv",new Fe(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let M=new D,y=new D,w=new D;for(let b=0;b<t.length;b+=3)f(t[b+0],M),f(t[b+1],y),f(t[b+2],w),l(M,y,w,v)}function l(v,M,y,w){let b=w+1,x=[];for(let S=0;S<=b;S++){x[S]=[];let A=v.clone().lerp(y,S/b),T=M.clone().lerp(y,S/b),R=b-S;for(let N=0;N<=R;N++)N===0&&S===b?x[S][N]=A:x[S][N]=A.clone().lerp(T,N/R)}for(let S=0;S<b;S++)for(let A=0;A<2*(b-S)-1;A++){let T=Math.floor(A/2);A%2===0?(d(x[S][T+1]),d(x[S+1][T]),d(x[S][T])):(d(x[S][T+1]),d(x[S+1][T+1]),d(x[S+1][T]))}}function c(v){let M=new D;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(v),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let v=new D;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let y=g(v)/2/Math.PI+.5,w=m(v)/Math.PI+.5;a.push(y,1-w)}p(),u()}function u(){for(let v=0;v<a.length;v+=6){let M=a[v+0],y=a[v+2],w=a[v+4],b=Math.max(M,y,w),x=Math.min(M,y,w);b>.9&&x<.1&&(M<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,M){let y=v*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function p(){let v=new D,M=new D,y=new D,w=new D,b=new re,x=new re,S=new re;for(let A=0,T=0;A<r.length;A+=9,T+=6){v.set(r[A+0],r[A+1],r[A+2]),M.set(r[A+3],r[A+4],r[A+5]),y.set(r[A+6],r[A+7],r[A+8]),b.set(a[T+0],a[T+1]),x.set(a[T+2],a[T+3]),S.set(a[T+4],a[T+5]),w.copy(v).add(M).add(y).divideScalar(3);let R=g(w);_(b,T+0,v,R),_(x,T+2,M,R),_(S,T+4,y,R)}}function _(v,M,y,w){w<0&&v.x===1&&(a[M]=v.x-1),y.x===0&&y.z===0&&(a[M]=w/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}},Oo=class s extends Ki{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},uh=new D,dh=new D,$d=new D,fh=new xs,Bo=class extends at{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(Zs*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d=new Map,f=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:_,b:g,c:m}=fh;if(_.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),fh.getNormal($d),u[0]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,u[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){let M=(v+1)%3,y=u[v],w=u[M],b=fh[h[v]],x=fh[h[M]],S=`${y}_${w}`,A=`${w}_${y}`,T=d.get(A);T?($d.dot(T.normal)<=r&&(f.push(b.x,b.y,b.z),f.push(x.x,x.y,x.z)),d.set(A,null)):d.has(S)||d.set(S,{index0:c[v],index1:c[M],normal:$d.clone()})}}for(let p of d.values())if(p){let{index0:_,index1:g}=p;uh.fromBufferAttribute(o,_),dh.fromBufferAttribute(o,g),f.push(uh.x,uh.y,uh.z),f.push(dh.x,dh.y,dh.z)}this.setAttribute("position",new Fe(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Re("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new re:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,i=[],r=[],a=[],o=new D,l=new je;for(let f=0;f<=e;f++){let p=f/e;i[f]=this.getTangentAt(p,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(tt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(tt(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},rr=class extends Fn{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new re){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},zo=class extends rr{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ap(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var Om=new D,Bm=new D,Kd=new ap,Qd=new ap,jd=new ap,ko=class extends Fn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new D){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Bm.subVectors(i[0],i[1]).add(i[0]),c=Bm);let u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Om.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Om),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),Kd.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,_,g),Qd.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,_,g),jd.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(Kd.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Qd.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),jd.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Kd.calc(l),Qd.calc(l),jd.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new D().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function zm(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function I_(s,e){let t=1-s;return t*t*e}function L_(s,e){return 2*(1-s)*s*e}function D_(s,e){return s*s*e}function mo(s,e,t,n){return I_(s,e)+L_(s,t)+D_(s,n)}function N_(s,e){let t=1-s;return t*t*t*e}function U_(s,e){let t=1-s;return 3*t*t*s*e}function F_(s,e){return 3*(1-s)*s*s*e}function O_(s,e){return s*s*s*e}function go(s,e,t,n,i){return N_(s,e)+U_(s,t)+F_(s,n)+O_(s,i)}var da=class extends Fn{constructor(e=new re,t=new re,n=new re,i=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new re){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(go(e,i.x,r.x,a.x,o.x),go(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Go=class extends Fn{constructor(e=new D,t=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new D){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(go(e,i.x,r.x,a.x,o.x),go(e,i.y,r.y,a.y,o.y),go(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fa=class extends Fn{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vo=class extends Fn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pa=class extends Fn{constructor(e=new re,t=new re,n=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(mo(e,i.x,r.x,a.x),mo(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ma=class extends Fn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(mo(e,i.x,r.x,a.x),mo(e,i.y,r.y,a.y),mo(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ga=class extends Fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(zm(o,l.x,c.x,h.x,u.x),zm(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new re().fromArray(i))}return this}},Wh=Object.freeze({__proto__:null,ArcCurve:zo,CatmullRomCurve3:ko,CubicBezierCurve:da,CubicBezierCurve3:Go,EllipseCurve:rr,LineCurve:fa,LineCurve3:Vo,QuadraticBezierCurve:pa,QuadraticBezierCurve3:ma,SplineCurve:ga}),Ho=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Wh[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},bs=class extends Ho{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new fa(this.currentPoint.clone(),new re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new pa(this.currentPoint.clone(),new re(e,t),new re(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new da(this.currentPoint.clone(),new re(e,t),new re(n,i),new re(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ga(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){let c=new rr(e,t,n,i,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},di=class extends bs{constructor(e){super(e),this.uuid=ei(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new bs().fromJSON(i))}return this}};function B_(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=_g(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=H_(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let h=o,u=l;for(let d=t;d<i;d+=t){let f=s[d],p=s[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Wo(r,a,t,o,l,c,0),a}function _g(s,e,t,n,i){let r;if(i===e1(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=km(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=km(a/n|0,s[a],s[a+1],r);return r&&xa(r,r.next)&&(qo(r),r=r.next),r}function ar(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(xa(t,t.next)||zt(t.prev,t,t.next)===0)){if(qo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Wo(s,e,t,n,i,r,a){if(!s)return;!a&&r&&Z_(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?k_(s,n,i,r):z_(s)){e.push(l.i,s.i,c.i),qo(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=G_(ar(s),e),Wo(s,e,t,n,i,r,2)):a===2&&V_(s,e,t,n,i,r):Wo(ar(s),e,t,n,i,r,1);break}}}function z_(s){let e=s.prev,t=s,n=s.next;if(zt(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,r,a),u=Math.min(o,l,c),d=Math.max(i,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&ho(i,o,r,l,a,c,p.x,p.y)&&zt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function k_(s,e,t,n){let i=s.prev,r=s,a=s.next;if(zt(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),_=Math.max(o,l,c),g=Math.max(h,u,d),m=hf(f,p,e,t,n),v=hf(_,g,e,t,n),M=s.prevZ,y=s.nextZ;for(;M&&M.z>=m&&y&&y.z<=v;){if(M.x>=f&&M.x<=_&&M.y>=p&&M.y<=g&&M!==i&&M!==a&&ho(o,h,l,u,c,d,M.x,M.y)&&zt(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=_&&y.y>=p&&y.y<=g&&y!==i&&y!==a&&ho(o,h,l,u,c,d,y.x,y.y)&&zt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=m;){if(M.x>=f&&M.x<=_&&M.y>=p&&M.y<=g&&M!==i&&M!==a&&ho(o,h,l,u,c,d,M.x,M.y)&&zt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=_&&y.y>=p&&y.y<=g&&y!==i&&y!==a&&ho(o,h,l,u,c,d,y.x,y.y)&&zt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function G_(s,e){let t=s;do{let n=t.prev,i=t.next.next;!xa(n,i)&&yg(n,t,t.next,i)&&Xo(n,i)&&Xo(i,n)&&(e.push(n.i,t.i,i.i),qo(t),qo(t.next),t=s=i),t=t.next}while(t!==s);return ar(t)}function V_(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&K_(a,o)){let l=Mg(a,o);a=ar(a,a.next),l=ar(l,l.next),Wo(a,e,t,n,i,r,0),Wo(l,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function H_(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,c=_g(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push($_(c))}i.sort(W_);for(let r=0;r<i.length;r++)t=X_(i[r],t);return t}function W_(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function X_(s,e){let t=q_(s,e);if(!t)return e;let n=Mg(t,s);return ar(n,n.next),ar(t,t.next)}function q_(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(xa(s,t))return t;do{if(xa(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&vg(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);Xo(t,s)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Y_(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Y_(s,e){return zt(s.prev,s,e.prev)<0&&zt(e.next,s,s.next)<0}function Z_(s,e,t,n){let i=s;do i.z===0&&(i.z=hf(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,J_(i)}function J_(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function hf(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function $_(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function vg(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function ho(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&vg(s,e,t,n,i,r,a,o)}function K_(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Q_(s,e)&&(Xo(s,e)&&Xo(e,s)&&j_(s,e)&&(zt(s.prev,s,e.prev)||zt(s,e.prev,e))||xa(s,e)&&zt(s.prev,s,s.next)>0&&zt(e.prev,e,e.next)>0)}function zt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function xa(s,e){return s.x===e.x&&s.y===e.y}function yg(s,e,t,n){let i=mh(zt(s,e,t)),r=mh(zt(s,e,n)),a=mh(zt(t,n,s)),o=mh(zt(t,n,e));return!!(i!==r&&a!==o||i===0&&ph(s,t,e)||r===0&&ph(s,n,e)||a===0&&ph(t,s,n)||o===0&&ph(t,e,n))}function ph(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function mh(s){return s>0?1:s<0?-1:0}function Q_(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&yg(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Xo(s,e){return zt(s.prev,s,s.next)<0?zt(s,e,s.next)>=0&&zt(s,s.prev,e)>=0:zt(s,e,s.prev)<0||zt(s,s.next,e)<0}function j_(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Mg(s,e){let t=uf(s.i,s.x,s.y),n=uf(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function km(s,e,t,n){let i=uf(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function qo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function uf(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function e1(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var df=class{static triangulate(e,t,n=2){return B_(e,t,n)}},$n=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Gm(e),Vm(n,e);let a=e.length;t.forEach(Gm);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,Vm(n,t[l]);let o=df.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Gm(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Vm(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var or=class s extends at{constructor(e=new di([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Fe(i,3)),this.setAttribute("uv",new Fe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:t1,M,y=!1,w,b,x,S;if(m){M=m.getSpacedPoints(h),y=!0,d=!1;let ne=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,ne),b=new D,x=new D,S=new D}d||(g=0,f=0,p=0,_=0);let A=o.extractPoints(c),T=A.shape,R=A.holes;!$n.isClockWise(T)&&(T=T.reverse());for(let ne=0,le=R.length;ne<le;ne++){let ae=R[ne];$n.isClockWise(ae)&&(R[ne]=ae.reverse())}function P(ne){let ae=10000000000000001e-36,we=ne[0];for(let pe=1;pe<=ne.length;pe++){let st=pe%ne.length,Xe=ne[st],lt=Xe.x-we.x,ct=Xe.y-we.y,gt=lt*lt+ct*ct,B=Math.max(Math.abs(Xe.x),Math.abs(Xe.y),Math.abs(we.x),Math.abs(we.y)),Gt=ae*B*B;if(gt<=Gt){ne.splice(st,1),pe--;continue}we=Xe}}P(T),R.forEach(P);let L=R.length,k=T;for(let ne=0;ne<L;ne++){let le=R[ne];T=T.concat(le)}function q(ne,le,ae){return le||qe("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(le,ae)}let V=T.length;function W(ne,le,ae){let we,pe,st,Xe=ne.x-le.x,lt=ne.y-le.y,ct=ae.x-ne.x,gt=ae.y-ne.y,B=Xe*Xe+lt*lt,Gt=Xe*gt-lt*ct;if(Math.abs(Gt)>Number.EPSILON){let ut=Math.sqrt(B),vt=Math.sqrt(ct*ct+gt*gt),_e=le.x-lt/ut,Pt=le.y+Xe/ut,$e=ae.x-gt/vt,et=ae.y+ct/vt,I=(($e-_e)*gt-(et-Pt)*ct)/(Xe*gt-lt*ct);we=_e+Xe*I-ne.x,pe=Pt+lt*I-ne.y;let E=we*we+pe*pe;if(E<=2)return new re(we,pe);st=Math.sqrt(E/2)}else{let ut=!1;Xe>Number.EPSILON?ct>Number.EPSILON&&(ut=!0):Xe<-Number.EPSILON?ct<-Number.EPSILON&&(ut=!0):Math.sign(lt)===Math.sign(gt)&&(ut=!0),ut?(we=-lt,pe=Xe,st=Math.sqrt(B)):(we=Xe,pe=lt,st=Math.sqrt(B/2))}return new re(we/st,pe/st)}let X=[];for(let ne=0,le=k.length,ae=le-1,we=ne+1;ne<le;ne++,ae++,we++)ae===le&&(ae=0),we===le&&(we=0),X[ne]=W(k[ne],k[ae],k[we]);let K=[],ue,ie=X.concat();for(let ne=0,le=L;ne<le;ne++){let ae=R[ne];ue=[];for(let we=0,pe=ae.length,st=pe-1,Xe=we+1;we<pe;we++,st++,Xe++)st===pe&&(st=0),Xe===pe&&(Xe=0),ue[we]=W(ae[we],ae[st],ae[Xe]);K.push(ue),ie=ie.concat(ue)}let Be;if(g===0)Be=$n.triangulateShape(k,R);else{let ne=[],le=[];for(let ae=0;ae<g;ae++){let we=ae/g,pe=f*Math.cos(we*Math.PI/2),st=p*Math.sin(we*Math.PI/2)+_;for(let Xe=0,lt=k.length;Xe<lt;Xe++){let ct=q(k[Xe],X[Xe],st);oe(ct.x,ct.y,-pe),we===0&&ne.push(ct)}for(let Xe=0,lt=L;Xe<lt;Xe++){let ct=R[Xe];ue=K[Xe];let gt=[];for(let B=0,Gt=ct.length;B<Gt;B++){let ut=q(ct[B],ue[B],st);oe(ut.x,ut.y,-pe),we===0&&gt.push(ut)}we===0&&le.push(gt)}}Be=$n.triangulateShape(ne,le)}let $=Be.length,fe=p+_;for(let ne=0;ne<V;ne++){let le=d?q(T[ne],ie[ne],fe):T[ne];y?(x.copy(w.normals[0]).multiplyScalar(le.x),b.copy(w.binormals[0]).multiplyScalar(le.y),S.copy(M[0]).add(x).add(b),oe(S.x,S.y,S.z)):oe(le.x,le.y,0)}for(let ne=1;ne<=h;ne++)for(let le=0;le<V;le++){let ae=d?q(T[le],ie[le],fe):T[le];y?(x.copy(w.normals[ne]).multiplyScalar(ae.x),b.copy(w.binormals[ne]).multiplyScalar(ae.y),S.copy(M[ne]).add(x).add(b),oe(S.x,S.y,S.z)):oe(ae.x,ae.y,u/h*ne)}for(let ne=g-1;ne>=0;ne--){let le=ne/g,ae=f*Math.cos(le*Math.PI/2),we=p*Math.sin(le*Math.PI/2)+_;for(let pe=0,st=k.length;pe<st;pe++){let Xe=q(k[pe],X[pe],we);oe(Xe.x,Xe.y,u+ae)}for(let pe=0,st=R.length;pe<st;pe++){let Xe=R[pe];ue=K[pe];for(let lt=0,ct=Xe.length;lt<ct;lt++){let gt=q(Xe[lt],ue[lt],we);y?oe(gt.x,gt.y+M[h-1].y,M[h-1].x+ae):oe(gt.x,gt.y,u+ae)}}}Ee(),ze();function Ee(){let ne=i.length/3;if(d){let le=0,ae=V*le;for(let we=0;we<$;we++){let pe=Be[we];Me(pe[2]+ae,pe[1]+ae,pe[0]+ae)}le=h+g*2,ae=V*le;for(let we=0;we<$;we++){let pe=Be[we];Me(pe[0]+ae,pe[1]+ae,pe[2]+ae)}}else{for(let le=0;le<$;le++){let ae=Be[le];Me(ae[2],ae[1],ae[0])}for(let le=0;le<$;le++){let ae=Be[le];Me(ae[0]+V*h,ae[1]+V*h,ae[2]+V*h)}}n.addGroup(ne,i.length/3-ne,0)}function ze(){let ne=i.length/3,le=0;H(k,le),le+=k.length;for(let ae=0,we=R.length;ae<we;ae++){let pe=R[ae];H(pe,le),le+=pe.length}n.addGroup(ne,i.length/3-ne,1)}function H(ne,le){let ae=ne.length;for(;--ae>=0;){let we=ae,pe=ae-1;pe<0&&(pe=ne.length-1);for(let st=0,Xe=h+g*2;st<Xe;st++){let lt=V*st,ct=V*(st+1),gt=le+we+lt,B=le+pe+lt,Gt=le+pe+ct,ut=le+we+ct;Se(gt,B,Gt,ut)}}}function oe(ne,le,ae){l.push(ne),l.push(le),l.push(ae)}function Me(ne,le,ae){Ie(ne),Ie(le),Ie(ae);let we=i.length/3,pe=v.generateTopUV(n,i,we-3,we-2,we-1);Ve(pe[0]),Ve(pe[1]),Ve(pe[2])}function Se(ne,le,ae,we){Ie(ne),Ie(le),Ie(we),Ie(le),Ie(ae),Ie(we);let pe=i.length/3,st=v.generateSideWallUV(n,i,pe-6,pe-3,pe-2,pe-1);Ve(st[0]),Ve(st[1]),Ve(st[3]),Ve(st[1]),Ve(st[2]),Ve(st[3])}function Ie(ne){i.push(l[ne*3+0]),i.push(l[ne*3+1]),i.push(l[ne*3+2])}function Ve(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return n1(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Wh[i.type]().fromJSON(i)),new s(n,e.options)}},t1={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new re(r,a),new re(o,l),new re(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],p=e[i*3+2],_=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new re(a,1-l),new re(c,1-u),new re(d,1-p),new re(_,1-m)]:[new re(o,1-l),new re(h,1-u),new re(f,1-p),new re(g,1-m)]}};function n1(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Yo=class s extends Ki{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},lr=class s extends at{constructor(e=[new re(0,-.5),new re(.5,0),new re(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=tt(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new D,d=new re,f=new D,p=new D,_=new D,g=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-g,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(p)}for(let v=0;v<=t;v++){let M=n+v*h*i,y=Math.sin(M),w=Math.cos(M);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*y,u.y=e[b].y,u.z=e[b].x*w,a.push(u.x,u.y,u.z),d.x=v/t,d.y=b/(e.length-1),o.push(d.x,d.y);let x=l[3*b+0]*y,S=l[3*b+1],A=l[3*b+0]*w;c.push(x,S,A)}}for(let v=0;v<t;v++)for(let M=0;M<e.length-1;M++){let y=M+v*e.length,w=y,b=y+e.length,x=y+e.length+1,S=y+1;r.push(w,b,S),r.push(x,S,b)}this.setIndex(r),this.setAttribute("position",new Fe(a,3)),this.setAttribute("uv",new Fe(o,2)),this.setAttribute("normal",new Fe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},_a=class s extends Ki{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},fi=class s extends at{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],_=[],g=[];for(let m=0;m<h;m++){let v=m*d-a;for(let M=0;M<c;M++){let y=M*u-r;p.push(y,-v,0),_.push(0,0,1),g.push(M/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let M=v+c*m,y=v+c*(m+1),w=v+1+c*(m+1),b=v+1+c*m;f.push(M,y,b),f.push(y,w,b)}this.setIndex(f),this.setAttribute("position",new Fe(p,3)),this.setAttribute("normal",new Fe(_,3)),this.setAttribute("uv",new Fe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Zo=class s extends at{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/i,f=new D,p=new re;for(let _=0;_<=i;_++){for(let g=0;g<=n;g++){let m=r+g/n*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let _=0;_<i;_++){let g=_*(n+1);for(let m=0;m<n;m++){let v=m+g,M=v,y=v+n+1,w=v+n+2,b=v+1;o.push(M,y,b),o.push(y,w,b)}}this.setIndex(o),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(c,3)),this.setAttribute("uv",new Fe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Jo=class s extends at{constructor(e=new di([new re(0,.5),new re(-.5,-.5),new re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Fe(i,3)),this.setAttribute("normal",new Fe(r,3)),this.setAttribute("uv",new Fe(a,2));function c(h){let u=i.length/3,d=h.extractPoints(t),f=d.shape,p=d.holes;$n.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){let v=p[g];$n.isClockWise(v)===!0&&(p[g]=v.reverse())}let _=$n.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){let v=p[g];f=f.concat(v)}for(let g=0,m=f.length;g<m;g++){let v=f[g];i.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let g=0,m=_.length;g<m;g++){let v=_[g],M=v[0]+u,y=v[1]+u,w=v[2]+u;n.push(M,y,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return i1(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new s(n,e.curveSegments)}};function i1(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var Qi=class s extends at{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new D,d=new D,f=[],p=[],_=[],g=[];for(let m=0;m<=n;m++){let v=[],M=m/n,y=a+M*o,w=e*Math.cos(y),b=Math.sqrt(e*e-w*w),x=0;m===0&&a===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let A=S/t,T=i+A*r;u.x=-b*Math.cos(T),u.y=w,u.z=b*Math.sin(T),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(A+x,1-M),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let M=h[m][v+1],y=h[m][v],w=h[m+1][v],b=h[m+1][v+1];(m!==0||a>0)&&f.push(M,y,b),(m!==n-1||l<Math.PI)&&f.push(y,w,b)}this.setIndex(f),this.setAttribute("position",new Fe(p,3)),this.setAttribute("normal",new Fe(_,3)),this.setAttribute("uv",new Fe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},$o=class s extends Ki{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Ko=class s extends at{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],d=new D,f=new D,p=new D;for(let _=0;_<=n;_++){let g=a+_/n*o;for(let m=0;m<=i;m++){let v=m/i*r;f.x=(e+t*Math.cos(g))*Math.cos(v),f.y=(e+t*Math.cos(g))*Math.sin(v),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(m/i),u.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=i;g++){let m=(i+1)*_+g-1,v=(i+1)*(_-1)+g-1,M=(i+1)*(_-1)+g,y=(i+1)*_+g;l.push(m,v,y),l.push(v,M,y)}this.setIndex(l),this.setAttribute("position",new Fe(c,3)),this.setAttribute("normal",new Fe(h,3)),this.setAttribute("uv",new Fe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Qo=class s extends at{constructor(e=1,t=.4,n=64,i=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:r,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new D,d=new D,f=new D,p=new D,_=new D,g=new D,m=new D;for(let M=0;M<=n;++M){let y=M/n*r*Math.PI*2;v(y,r,a,e,f),v(y+.01,r,a,e,p),g.subVectors(p,f),m.addVectors(p,f),_.crossVectors(g,m),m.crossVectors(_,g),_.normalize(),m.normalize();for(let w=0;w<=i;++w){let b=w/i*Math.PI*2,x=-t*Math.cos(b),S=t*Math.sin(b);u.x=f.x+(x*m.x+S*_.x),u.y=f.y+(x*m.y+S*_.y),u.z=f.z+(x*m.z+S*_.z),l.push(u.x,u.y,u.z),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),h.push(M/n),h.push(w/i)}}for(let M=1;M<=n;M++)for(let y=1;y<=i;y++){let w=(i+1)*(M-1)+(y-1),b=(i+1)*M+(y-1),x=(i+1)*M+y,S=(i+1)*(M-1)+y;o.push(w,b,S),o.push(b,x,S)}this.setIndex(o),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(c,3)),this.setAttribute("uv",new Fe(h,2));function v(M,y,w,b,x){let S=Math.cos(M),A=Math.sin(M),T=w/y*M,R=Math.cos(T);x.x=b*(2+R)*.5*S,x.y=b*(2+R)*A*.5,x.z=b*Math.sin(T)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},jo=class s extends at{constructor(e=new ma(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new re,h=new D,u=[],d=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(d,3)),this.setAttribute("uv",new Fe(f,2));function _(){for(let M=0;M<t;M++)g(M);g(r===!1?t:0),v(),m()}function g(M){h=e.getPointAt(M/t,h);let y=a.normals[M],w=a.binormals[M];for(let b=0;b<=i;b++){let x=b/i*Math.PI*2,S=Math.sin(x),A=-Math.cos(x);l.x=A*y.x+S*w.x,l.y=A*y.y+S*w.y,l.z=A*y.z+S*w.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let M=1;M<=t;M++)for(let y=1;y<=i;y++){let w=(i+1)*(M-1)+(y-1),b=(i+1)*M+(y-1),x=(i+1)*M+y,S=(i+1)*(M-1)+y;p.push(w,b,S),p.push(b,x,S)}}function v(){for(let M=0;M<=t;M++)for(let y=0;y<=i;y++)c.x=M/t,c.y=y/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Wh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},el=class extends at{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new D,r=new D;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start,f=u.count;for(let p=d,_=Math.min(o.count,d+f);p<_;p+=3)for(let g=0;g<3;g++){let m=o.getX(p+g),v=o.getX(p+(g+1)%3);i.fromBufferAttribute(a,m),r.fromBufferAttribute(a,v),Hm(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),Hm(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Fe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Hm(s,e,t){let n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}var Wm=Object.freeze({__proto__:null,BoxGeometry:Pi,CapsuleGeometry:Uo,CircleGeometry:Fo,ConeGeometry:ua,CylinderGeometry:$i,DodecahedronGeometry:Oo,EdgesGeometry:Bo,ExtrudeGeometry:or,IcosahedronGeometry:Yo,LatheGeometry:lr,OctahedronGeometry:_a,PlaneGeometry:fi,PolyhedronGeometry:Ki,RingGeometry:Zo,ShapeGeometry:Jo,SphereGeometry:Qi,TetrahedronGeometry:$o,TorusGeometry:Ko,TorusKnotGeometry:Qo,TubeGeometry:jo,WireframeGeometry:el}),tl=class extends jt{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Pe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function br(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Xm(i))i.isRenderTargetTexture?(Re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Xm(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Sn(s){let e={};for(let t=0;t<s.length;t++){let n=br(s[t]);for(let i in n)e[i]=n[i]}return e}function Xm(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function s1(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function op(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var lp={clone:br,merge:Sn},r1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,a1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends jt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=r1,this.fragmentShader=a1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=br(e.uniforms),this.uniformsGroups=s1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Pe().setHex(i.value);break;case"v2":this.uniforms[n].value=new re().fromArray(i.value);break;case"v3":this.uniforms[n].value=new D().fromArray(i.value);break;case"v4":this.uniforms[n].value=new xt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new rt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new je().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},va=class extends yn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ji=class extends jt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ui,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nl=class extends ji{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return un('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){un('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},il=class extends jt{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Pe(16777215),this.specular=new Pe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ui,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Ra,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sl=class extends jt{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Pe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ui,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rl=class extends jt{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ui,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},al=class extends jt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ui,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Ra,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ya=class extends jt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ma=class extends jt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},ol=class extends jt{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Pe(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ui,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}},ll=class extends ln{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function oi(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Yr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Sg(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function ff(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function bg(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}function o1(s,e,t,n,i=30){let r=s.clone();r.name=e;let a=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),u=[],d=[];for(let f=0;f<c.times.length;++f){let p=c.times[f]*i;if(!(p<t||p>=n)){u.push(c.times[f]);for(let _=0;_<h;++_)d.push(c.values[f*h+_])}}u.length!==0&&(c.times=oi(u,c.times.constructor),c.values=oi(d,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function l1(s,e=0,t=s,n=30){n<=0&&(n=30);let i=t.tracks.length,r=e/n;for(let a=0;a<i;++a){let o=t.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(m){return m.name===o.name&&m.ValueTypeName===l});if(c===void 0)continue;let h=0,u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let d=0,f=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=f/3);let p=o.times.length-1,_;if(r<=o.times[0]){let m=h,v=u-h;_=o.values.slice(m,v)}else if(r>=o.times[p]){let m=p*u+h,v=m+u-h;_=o.values.slice(m,v)}else{let m=o.createInterpolant();m.evaluate(r),_=m.resultBuffer.slice()}l==="quaternion"&&new Wt().fromArray(_).normalize().conjugate().toArray(_);let g=c.times.length;for(let m=0;m<g;++m)if(l==="quaternion")for(let v=0;v<f;v+=4){let M=m*f+v;Wt.multiplyQuaternionsFlat(c.values,M,_,0,c.values,M)}else{let v=m*f+d,M=f-d*2;for(let y=0;y<M;++y)c.values[v+y]-=_[y]}}return s.blendMode=Qu,s}var Xh=class{static convertArray(e,t){return oi(e,t)}static isTypedArray(e){return cg(e)}static hasTangents(e){return Yr(e)}static getKeyframeOrder(e){return Sg(e)}static sortedArray(e,t,n){return ff(e,t,n)}static flattenJSON(e,t,n,i){bg(e,t,n,i)}static subclip(e,t,n,i,r=30){return o1(e,t,n,i,r)}static makeClipAdditive(e,t=0,n=e,i=30){return l1(e,t,n,i)}},es=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},cl=class extends es{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fs,endingEnd:fs}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case ps:r=e,o=2*t-n;break;case Qr:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ps:a=e,l=2*n-t;break;case Qr:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),_=p*p,g=_*p,m=-d*g+2*d*_-d*p,v=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*p+1,M=(-1-f)*g+(1.5+f)*_+.5*p,y=f*g-f*_;for(let w=0;w!==o;++w)r[w]=m*a[h+w]+v*a[c+w]+M*a[l+w]+y*a[u+w];return r}},Sa=class extends es{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},hl=class extends es{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},ul=class extends es{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(i-t),_=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*_+a[l+g]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let _=a[c+p],g=a[l+p],m=f*d+p*2,v=u[m],M=u[m+1],y=e*d+p*2,w=h[y],b=h[y+1],x=h1(n,t,v,w,i);r[p]=wg(x,_,M,b,g)}return r}};function wg(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function c1(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function h1(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=wg(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=c1(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Rn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=oi(t,this.TimeBufferType),this.values=oi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:oi(e.times,Array),values:oi(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Yr(e.settings)&&(n.settings={inTangents:oi(e.settings.inTangents,Array),outTangents:oi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ul(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Kr:t=this.InterpolantFactoryMethodDiscrete;break;case wo:t=this.InterpolantFactoryMethodLinear;break;case uo:t=this.InterpolantFactoryMethodSmooth;break;case Eh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Re("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kr;case this.InterpolantFactoryMethodLinear:return wo;case this.InterpolantFactoryMethodSmooth:return uo;case this.InterpolantFactoryMethodBezier:return Eh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Yr(this.settings)&&(qm(this.settings.inTangents,e),qm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Yr(this.settings)&&(Ym(this.settings.inTangents,e),Ym(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&cg(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===uo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let _=t[u+p];if(_!==t[d+p]||_!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Yr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function qm(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Ym(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=wo;var Ii=class extends Rn{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=Kr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var ba=class extends Rn{constructor(e,t,n,i){super(e,t,n,i)}};ba.prototype.ValueTypeName="color";var cr=class extends Rn{constructor(e,t,n,i){super(e,t,n,i)}};cr.prototype.ValueTypeName="number";var dl=class extends es{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)Wt.slerpFlat(r,0,a,c-o,a,c,l);return r}},hr=class extends Rn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new dl(this.times,this.values,this.getValueSize(),e)}};hr.prototype.ValueTypeName="quaternion";hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends Rn{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=Kr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var wa=class extends Rn{constructor(e,t,n,i){super(e,t,n,i)}};wa.prototype.ValueTypeName="vector";var ws=class{constructor(e="",t=-1,n=[],i=dc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ei(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(d1(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Rn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Sg(l);l=ff(l,1,h),c=ff(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new cr(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function u1(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return cr;case"vector":case"vector2":case"vector3":case"vector4":return wa;case"color":return ba;case"quaternion":return hr;case"bool":case"boolean":return Ii;case"string":return Li}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function d1(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=u1(s.type);if(s.times===void 0){let n=[],i=[];bg(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Yr(s.settings)&&(t.settings={inTangents:oi(s.settings.inTangents,Float32Array),outTangents:oi(s.settings.outTangents,Float32Array)}),t}var ci={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Zm(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Zm(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Zm(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ta=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cp=new Ta,fn=class{constructor(e){this.manager=e!==void 0?e:cp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};fn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xi={},pf=class extends Error{constructor(e,t){super(e),this.response=t}},Qn=class extends fn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ci.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Xi[e]!==void 0){Xi[e].push({onLoad:t,onProgress:n,onError:i});return}Xi[e]=[],Xi[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Re("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Xi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,_=0,g=new ReadableStream({start(m){v();function v(){u.read().then(({done:M,value:y})=>{if(M)m.close();else{_+=y.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:f});for(let b=0,x=h.length;b<x;b++){let S=h[b];S.onProgress&&S.onProgress(w)}m.enqueue(y),v()}},M=>{m.error(M)})}}});return new Response(g)}else throw new pf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{ci.add(`file:${e}`,c);let h=Xi[e];delete Xi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Xi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Xi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},qh=class extends fn{constructor(e){super(e)}load(e,t,n,i){let r=this,a=new Qn(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){i?i(l):qe(l),r.manager.itemError(e)}},n,i)}parse(e){let t=[];for(let n=0;n<e.length;n++){let i=ws.parse(e[n]);t.push(i)}return t}},Yh=class extends fn{constructor(e){super(e)}load(e,t,n,i){let r=this,a=[],o=new sr,l=new Qn(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(u){l.load(e[u],function(d){let f=r.parse(d,!0);a[u]={width:f.width,height:f.height,format:f.format,mipmaps:f.mipmaps},c+=1,c===6&&(f.mipmapCount===1&&(o.minFilter=Ut),o.image=a,o.format=f.format,o.needsUpdate=!0,t&&t(o))},n,i)}if(Array.isArray(e))for(let u=0,d=e.length;u<d;++u)h(u);else l.load(e,function(u){let d=r.parse(u,!0);if(d.isCubemap){let f=d.mipmaps.length/d.mipmapCount;for(let p=0;p<f;p++){a[p]={mipmaps:[]};for(let _=0;_<d.mipmapCount;_++)a[p].mipmaps.push(d.mipmaps[p*d.mipmapCount+_]),a[p].format=d.format,a[p].width=d.width,a[p].height=d.height}o.image=a}else o.image.width=d.width,o.image.height=d.height,o.mipmaps=d.mipmaps;d.mipmapCount===1&&(o.minFilter=Ut),o.format=d.format,o.needsUpdate=!0,t&&t(o)},n,i);return o}},Gr=new WeakMap,Ts=class extends fn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ci.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Gr.get(a);u===void 0&&(u=[],Gr.set(a,u)),u.push({onLoad:t,onError:i})}return a}let o=ta("img");function l(){h(),t&&t(this);let u=Gr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Gr.delete(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),ci.remove(`image:${e}`);let d=Gr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}Gr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ci.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},Zh=class extends fn{constructor(e){super(e)}load(e,t,n,i){let r=new Ms;r.colorSpace=tn;let a=new Ts(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(e[c],function(h){r.images[c]=h,o++,o===6&&(r.needsUpdate=!0,t&&t(r))},void 0,i)}for(let c=0;c<e.length;++c)l(c);return r}},Jh=class extends fn{constructor(e){super(e)}load(e,t,n,i){let r=this,a=new An,o=new Qn(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(l){let c;try{c=r.parse(l)}catch(h){i!==void 0?i(h):qe(h);return}r._applyTexData(a,c),t&&t(a,c)},n,i),a}createDataTexture(e){let t=new An;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:Tn,e.wrapT=t.wrapT!==void 0?t.wrapT:Tn,e.magFilter=t.magFilter!==void 0?t.magFilter:Ut,e.minFilter=t.minFilter!==void 0?t.minFilter:Ut,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=Ni),t.mipmapCount===1&&(e.minFilter=Ut),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},$h=class extends fn{constructor(e){super(e)}load(e,t,n,i){let r=new Xt,a=new Ts(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},pi=class extends yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ur=class extends pi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ef=new je,Jm=new D,$m=new D,dr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ci,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Jm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jm),$m.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($m),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){ef.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ef,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===ms||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ef)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gh=new D,xh=new Wt,Ei=new D,fr=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(gh,xh,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gh,xh,Ei.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(gh,xh,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gh,xh,Ei.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},us=new D,Km=new re,Qm=new re,Zt=class extends fr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$s*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $s*2*Math.atan(Math.tan(Zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(us.x,us.y).multiplyScalar(-e/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(us.x,us.y).multiplyScalar(-e/us.z)}getViewSize(e,t){return this.getViewBounds(e,Km,Qm),t.subVectors(Qm,Km)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mf=class extends dr{constructor(){super(new Zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=$s*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},fl=class extends pi{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new mf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},gf=class extends dr{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0}},pl=class extends pi{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new gf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},pr=class extends fr{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xf=class extends dr{constructor(){super(new pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mr=class extends pi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new xf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ml=class extends pi{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},gl=class extends pi{constructor(e,t,n=10,i=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e,t){return super.copy(e,t),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},Aa=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new D)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,i=e.y,r=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.282095),t.addScaledVector(a[1],.488603*i),t.addScaledVector(a[2],.488603*r),t.addScaledVector(a[3],.488603*n),t.addScaledVector(a[4],1.092548*(n*i)),t.addScaledVector(a[5],1.092548*(i*r)),t.addScaledVector(a[6],.315392*(3*r*r-1)),t.addScaledVector(a[7],1.092548*(n*r)),t.addScaledVector(a[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){let n=e.x,i=e.y,r=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.886227),t.addScaledVector(a[1],2*.511664*i),t.addScaledVector(a[2],2*.511664*r),t.addScaledVector(a[3],2*.511664*n),t.addScaledVector(a[4],2*.429043*n*i),t.addScaledVector(a[5],2*.429043*i*r),t.addScaledVector(a[6],.743125*r*r-.247708),t.addScaledVector(a[7],2*.429043*n*r),t.addScaledVector(a[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){let n=e.x,i=e.y,r=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*r,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*r,t[6]=.315392*(3*r*r-1),t[7]=1.092548*n*r,t[8]=.546274*(n*n-i*i)}},xl=class extends pi{constructor(e=new Aa,t=1){super(void 0,t),un('LightProbe: "LightProbe" has been removed. Use "LightProbeGrid" or "Scene.environment" instead.'),this.isLightProbe=!0,this.type="LightProbe",this.sh=e}copy(e,t){return super.copy(e,t),this.sh.copy(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},jm={},_l=class s extends fn{constructor(e){super(e),this.textures={}}load(e,t,n,i){let r=this,a=new Qn(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){i?i(l):qe(l),r.manager.itemError(e)}},n,i)}parse(e){let t=this.createMaterialFromType(e.type);return t.fromJSON(e,this.textures),t}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return s.createMaterialFromType(e)}static createMaterialFromType(e){let n={ShadowMaterial:tl,SpriteMaterial:vs,RawShaderMaterial:va,ShaderMaterial:yn,PointsMaterial:la,MeshPhysicalMaterial:nl,MeshStandardMaterial:ji,MeshPhongMaterial:il,MeshToonMaterial:sl,MeshNormalMaterial:rl,MeshLambertMaterial:al,MeshDepthMaterial:ya,MeshDistanceMaterial:Ma,MeshBasicMaterial:Kn,MeshMatcapMaterial:ol,LineDashedMaterial:ll,LineBasicMaterial:ln,Material:jt,...jm}[e],i;return n===void 0?(un(`MaterialLoader: Unknown material type "${e}". Use .registerMaterial() before starting the deserialization process.`),i=new jt):i=new n,i}static registerMaterial(e,t){jm[e]=t}},Ea=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},vl=class extends at{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},yl=class extends tr{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},Ml=class extends fn{constructor(e){super(e)}load(e,t,n,i){let r=this,a=new Qn(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){i?i(l):qe(l),r.manager.itemError(e)}},n,i)}parse(e){let t={},n={};function i(f,p){if(t[p]!==void 0)return t[p];let g=f.interleavedBuffers[p],m=r(f,g.buffer),v=qr(g.type,m),M;return g.isInstancedInterleavedBuffer?M=new yl(v,g.stride,g.meshPerAttribute):M=new tr(v,g.stride),M.uuid=g.uuid,g.usage!==void 0&&M.setUsage(g.usage),t[p]=M,M}function r(f,p){if(n[p]!==void 0)return n[p];let g=f.arrayBuffers[p],m=new Uint32Array(g).buffer;return n[p]=m,m}let a=e.isInstancedBufferGeometry?new vl:new at;e.isInstancedBufferGeometry&&typeof e.instanceCount=="number"&&(a.instanceCount=e.instanceCount);let o=e.data.index;if(o!==void 0){let f=qr(o.type,o.array);a.setIndex(new bt(f,1))}let l=e.data.attributes;for(let f in l){let p=l[f],_;if(p.isInterleavedBufferAttribute){let g=i(e.data,p.data);_=new _s(g,p.itemSize,p.offset,p.normalized)}else{let g=qr(p.type,p.array);p.isInstancedBufferAttribute?_=new Ji(g,p.itemSize,p.normalized,p.meshPerAttribute):_=new bt(g,p.itemSize,p.normalized)}p.name!==void 0&&(_.name=p.name),p.usage!==void 0&&_.setUsage(p.usage),p.gpuType!==void 0&&(_.gpuType=p.gpuType),a.setAttribute(f,_)}let c=e.data.morphAttributes;if(c)for(let f in c){let p=c[f],_=[];for(let g=0,m=p.length;g<m;g++){let v=p[g],M;if(v.isInterleavedBufferAttribute){let y=i(e.data,v.data);M=new _s(y,v.itemSize,v.offset,v.normalized)}else{let y=qr(v.type,v.array);M=new bt(y,v.itemSize,v.normalized)}v.name!==void 0&&(M.name=v.name),v.usage!==void 0&&M.setUsage(v.usage),v.gpuType!==void 0&&(M.gpuType=v.gpuType),_.push(M)}a.morphAttributes[f]=_}e.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let u=e.data.groups||e.data.drawcalls||e.data.offsets;if(u!==void 0)for(let f=0,p=u.length;f!==p;++f){let _=u[f],g=_.count===null?1/0:_.count;a.addGroup(_.start,g,_.materialIndex)}let d=e.data.boundingSphere;return d!==void 0&&(a.boundingSphere=new Qt().fromJSON(d)),e.name&&(a.name=e.name),e.userData&&(a.userData=e.userData),a}},tf={},Kh=class extends fn{constructor(e){super(e)}load(e,t,n,i){let r=this,a=this.path===""?Ea.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||a;let o=new Qn(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){let c=null;try{c=JSON.parse(l)}catch(u){i!==void 0&&i(u),qe("ObjectLoader: Can't parse "+e+".",u.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+e)),qe("ObjectLoader: Can't load "+e);return}r.parse(c,t)},n,i)}async loadAsync(e,t){let n=this,i=this.path===""?Ea.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||i;let r=new Qn(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let a=await r.loadAsync(e,t),o;try{o=JSON.parse(a)}catch(c){throw new Error("THREE.ObjectLoader: Can't parse "+e+". "+c.message)}let l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(o)}parse(e,t){let n=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,i),a=this.parseImages(e.images,function(){t!==void 0&&t(c)}),o=this.parseTextures(e.textures,a),l=this.parseMaterials(e.materials,o),c=this.parseObject(e.object,r,l,o,n),h=this.parseSkeletons(e.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),t!==void 0){let u=!1;for(let d in a)if(a[d].data instanceof HTMLImageElement){u=!0;break}u===!1&&t(c)}return c}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,n),r=await this.parseImagesAsync(e.images),a=this.parseTextures(e.textures,r),o=this.parseMaterials(e.materials,a),l=this.parseObject(e.object,i,o,a,t),c=this.parseSkeletons(e.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(e,t){tf[e]=t}parseShapes(e){let t={};if(e!==void 0)for(let n=0,i=e.length;n<i;n++){let r=new di().fromJSON(e[n]);t[r.uuid]=r}return t}parseSkeletons(e,t){let n={},i={};if(t.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),e!==void 0)for(let r=0,a=e.length;r<a;r++){let o=new Io().fromJSON(e[r],i);n[o.uuid]=o}return n}parseGeometries(e,t){let n={};if(e!==void 0){let i=new Ml;for(let r=0,a=e.length;r<a;r++){let o,l=e[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=i.parse(l);break;default:l.type in Wm?o=Wm[l.type].fromJSON(l,t):l.type in tf?o=tf[l.type].fromJSON(l,t):Re(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(e,t){let n={},i={};if(e!==void 0){let r=new _l;r.setTextures(t);for(let a=0,o=e.length;a<o;a++){let l=e[a];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let i=e[n],r=ws.parse(i);t[r.uuid]=r}return t}parseImages(e,t){let n=this,i={},r;function a(l){return l=n.manager.resolveURL(l),n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(h)}else return l.data?{data:qr(l.type,l.data),width:l.width,height:l.height}:null}if(e!==void 0&&e.length>0){let l=new Ta(t);r=new Ts(l),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=e.length;c<h;c++){let u=e[c],d=u.url;if(Array.isArray(d)){let f=[];for(let p=0,_=d.length;p<_;p++){let g=d[p],m=o(g);m!==null&&(m instanceof HTMLImageElement?f.push(m):f.push(new An(m.data,m.width,m.height)))}i[u.uuid]=new Hn(f)}else{let f=o(u.url);i[u.uuid]=new Hn(f)}}}return i}async parseImagesAsync(e){let t=this,n={},i;async function r(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:t.resourcePath+o;return await i.loadAsync(l)}else return a.data?{data:qr(a.type,a.data),width:a.width,height:a.height}:null}if(e!==void 0&&e.length>0){i=new Ts(this.manager),i.setPriority(this.priority),i.setCache(this.cache),i.setCrossOrigin(this.crossOrigin);for(let a=0,o=e.length;a<o;a++){let l=e[a],c=l.url;if(Array.isArray(c)){let h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u],p=await r(f);p!==null&&(p instanceof HTMLImageElement?h.push(p):h.push(new An(p.data,p.width,p.height)))}n[l.uuid]=new Hn(h)}else{let h=await r(l.url);n[l.uuid]=new Hn(h)}}}return n}parseTextures(e,t){function n(r,a){return typeof r=="number"?r:(Re("ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}let i={};if(e!==void 0)for(let r=0,a=e.length;r<a;r++){let o=e[r];o.image===void 0&&Re('ObjectLoader: No "image" specified for',o.uuid),t[o.image]===void 0&&Re("ObjectLoader: Undefined image",o.image);let l=t[o.image],c=l.data,h;Array.isArray(c)?(h=new Ms,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new An:h=new Xt,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,f1)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],e0),h.wrapT=n(o.wrap[1],e0)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,t0)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,t0)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.mipmapsAutoUpdate!==void 0&&(h.mipmapsAutoUpdate=o.mipmapsAutoUpdate),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.normalized!==void 0&&(h.normalized=o.normalized),o.userData!==void 0&&(h.userData=o.userData),i[o.uuid]=h}return i}parseObject(e,t,n,i,r){let a;function o(d){return t[d]===void 0&&Re("ObjectLoader: Undefined geometry",d),t[d]}function l(d){if(d!==void 0){if(Array.isArray(d)){let f=[];for(let p=0,_=d.length;p<_;p++){let g=d[p];n[g]===void 0&&Re("ObjectLoader: Undefined material",g),f.push(n[g])}return f}return n[d]===void 0&&Re("ObjectLoader: Undefined material",d),n[d]}}function c(d){return i[d]===void 0&&Re("ObjectLoader: Undefined texture",d),i[d]}let h,u;switch(e.type){case"Scene":a=new Co,e.background!==void 0&&(Number.isInteger(e.background)?a.background=new Pe(e.background):a.background=c(e.background)),e.environment!==void 0&&(a.environment=c(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?a.fog=new Eo(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(a.fog=new Ao(e.fog.color,e.fog.density)),e.fog.name!==""&&(a.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(a.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(a.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&a.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":a=new Zt(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(a.focus=e.focus),e.zoom!==void 0&&(a.zoom=e.zoom),e.filmGauge!==void 0&&(a.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(a.filmOffset=e.filmOffset),e.view!==void 0&&(a.view=Object.assign({},e.view)),a.updateProjectionMatrix();break;case"OrthographicCamera":a=new pr(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(a.zoom=e.zoom),e.view!==void 0&&(a.view=Object.assign({},e.view)),a.updateProjectionMatrix();break;case"AmbientLight":a=new ml(e.color,e.intensity);break;case"DirectionalLight":a=new mr(e.color,e.intensity),a.target=e.target||"";break;case"PointLight":a=new pl(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":a=new gl(e.color,e.intensity,e.width,e.height);break;case"SpotLight":a=new fl(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),a.target=e.target||"",e.map!==void 0&&(a.map=c(e.map));break;case"HemisphereLight":a=new ur(e.color,e.groundColor,e.intensity);break;case"LightProbe":let d=new Aa().fromArray(e.sh);a=new xl(d,e.intensity);break;case"SkinnedMesh":h=o(e.geometry),u=l(e.material),a=new Po(h,u),e.bindMode!==void 0&&(a.bindMode=e.bindMode),e.bindMatrix!==void 0&&a.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(a.skeleton=e.skeleton);break;case"Mesh":h=o(e.geometry),u=l(e.material),a=new Lt(h,u);break;case"InstancedMesh":h=o(e.geometry),u=l(e.material);let f=e.count,p=e.instanceMatrix,_=e.instanceColor;a=new ys(h,u,f),a.instanceMatrix=new Ji(new Float32Array(p.array),16),_!==void 0&&(a.instanceColor=new Ji(new Float32Array(_.array),_.itemSize)),e.morphTexture!==void 0&&(a.morphTexture=c(e.morphTexture.uuid));break;case"BatchedMesh":h=o(e.geometry),u=l(e.material),a=new Lo(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,u),a.geometry=h,a.perObjectFrustumCulled=e.perObjectFrustumCulled,a.sortObjects=e.sortObjects,a._drawRanges=e.drawRanges,a._reservedRanges=e.reservedRanges,a._geometryInfo=e.geometryInfo.map(g=>{let m=null,v=null;return g.boundingBox!==void 0&&(m=new nn().fromJSON(g.boundingBox)),g.boundingSphere!==void 0&&(v=new Qt().fromJSON(g.boundingSphere)),{...g,boundingBox:m,boundingSphere:v}}),a._instanceInfo=e.instanceInfo,a._availableInstanceIds=e.availableInstanceIds.slice().sort((g,m)=>g-m),a._availableGeometryIds=e.availableGeometryIds.slice().sort((g,m)=>g-m),a._nextIndexStart=e.nextIndexStart,a._nextVertexStart=e.nextVertexStart,a._geometryCount=e.geometryCount,a._maxInstanceCount=e.maxInstanceCount,a._maxVertexCount=e.maxVertexCount,a._maxIndexCount=e.maxIndexCount,a._geometryInitialized=e.geometryInitialized,a._matricesTexture=c(e.matricesTexture.uuid),a._indirectTexture=c(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(a._colorsTexture=c(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(a.boundingSphere=new Qt().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(a.boundingBox=new nn().fromJSON(e.boundingBox));break;case"LOD":a=new Ro;break;case"Line":a=new ui(o(e.geometry),l(e.material));break;case"LineLoop":a=new Do(o(e.geometry),l(e.material));break;case"LineSegments":a=new Wn(o(e.geometry),l(e.material));break;case"PointCloud":case"Points":a=new ir(o(e.geometry),l(e.material));break;case"Sprite":a=new nr(l(e.material)),e.center!==void 0&&a.center.fromArray(e.center);break;case"Group":a=new li;break;case"Bone":a=new aa;break;default:a=new yt}if(a.uuid=e.uuid,e.name!==void 0&&(a.name=e.name),e.pivot!==void 0&&(a.pivot=new D().fromArray(e.pivot)),e.matrix!==void 0?(a.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=e.matrixAutoUpdate),a.matrixAutoUpdate&&(a.matrix.decompose(a.position,a.quaternion,a.scale),a.pivot!==null&&a.position.copy(a.pivot).applyMatrix4(a.matrix).sub(a.pivot))):(e.position!==void 0&&a.position.fromArray(e.position),e.rotation!==void 0&&a.rotation.fromArray(e.rotation),e.quaternion!==void 0&&a.quaternion.fromArray(e.quaternion),e.scale!==void 0&&a.scale.fromArray(e.scale)),e.matrixWorldAutoUpdate!==void 0&&(a.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate),e.up!==void 0&&a.up.fromArray(e.up),e.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),e.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=e.morphTargetInfluences.slice()),e.castShadow!==void 0&&(a.castShadow=e.castShadow),e.receiveShadow!==void 0&&(a.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(a.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(a.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(a.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(a.shadow.radius=e.shadow.radius),e.shadow.autoUpdate!==void 0&&(a.shadow.autoUpdate=e.shadow.autoUpdate),e.shadow.blurSamples!==void 0&&(a.shadow.blurSamples=e.shadow.blurSamples),e.shadow.focus!==void 0&&(a.shadow.focus=e.shadow.focus),e.shadow.aspect!==void 0&&(a.shadow.aspect=e.shadow.aspect),e.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.mapType!==void 0&&(a.shadow.mapType=e.shadow.mapType),e.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(a.visible=e.visible),e.frustumCulled!==void 0&&(a.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(a.renderOrder=e.renderOrder),e.static!==void 0&&(a.static=e.static),e.count!==void 0&&(a.count=e.count),e.userData!==void 0&&(a.userData=e.userData),e.layers!==void 0&&(a.layers.mask=e.layers),e.children!==void 0){let d=e.children;for(let f=0;f<d.length;f++)a.add(this.parseObject(d[f],t,n,i,r))}if(e.animations!==void 0){let d=e.animations;for(let f=0;f<d.length;f++){let p=d[f];a.animations.push(r[p])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(a.autoUpdate=e.autoUpdate),e.transition!==void 0&&(a.transition=e.transition);let d=e.levels;for(let f=0;f<d.length;f++){let p=d[f],_=a.getObjectByProperty("uuid",p.object);_!==void 0&&a.addLevel(_,p.distance,p.hysteresis)}}return a}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=t[n.skeleton];i===void 0?Re("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,i=e.getObjectByProperty("uuid",n);i!==void 0?t.target=i:t.target=new yt}})}},f1={UVMapping:Cl,CubeReflectionMapping:jn,CubeRefractionMapping:Di,EquirectangularReflectionMapping:yr,EquirectangularRefractionMapping:Mr},e0={RepeatWrapping:Jr,ClampToEdgeWrapping:Tn,MirroredRepeatWrapping:$r},t0={NearestFilter:Ct,NearestMipmapNearestFilter:Ia,NearestMipmapLinearFilter:Rl,LinearFilter:Ut,LinearMipmapNearestFilter:Xu,LinearMipmapLinearFilter:Ni},nf=new WeakMap,Qh=class extends fn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Re("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Re("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ci.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{nf.has(a)===!0?(i&&i(nf.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ci.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),nf.set(l,c),ci.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ci.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},_h,Ca=class{static getContext(){return _h===void 0&&(_h=new(window.AudioContext||window.webkitAudioContext)),_h}static setContext(e){_h=e}},jh=class extends fn{constructor(e){super(e)}load(e,t,n,i){let r=this,a=new Qn(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){try{let c=l.slice(0),h=Ca.getContext(),u=e+"#decode";r.manager.itemStart(u),h.decodeAudioData(c,function(d){t(d),r.manager.itemEnd(u)}).catch(function(d){o(d),r.manager.itemEnd(u)})}catch(c){o(c)}},n,i);function o(l){i?i(l):qe(l),r.manager.itemError(e)}}},n0=new je,i0=new je,Vs=new je,eu=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Zt,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Zt,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,Vs.copy(e.projectionMatrix);let i=t.eyeSep/2,r=i*t.near/t.focus,a=t.near*Math.tan(Zs*t.fov*.5)/t.zoom,o,l;i0.elements[12]=-i,n0.elements[12]=i,o=-a*t.aspect+r,l=a*t.aspect+r,Vs.elements[0]=2*t.near/(l-o),Vs.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy(Vs),o=-a*t.aspect-r,l=a*t.aspect-r,Vs.elements[0]=2*t.near/(l-o),Vs.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy(Vs)}this.cameraL.matrix.copy(e.matrixWorld).multiply(i0),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(e.matrixWorld).multiply(n0),this.cameraR.matrixWorldNeedsUpdate=!0}},Vr=-90,Hr=1,gr=class extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Zt(Vr,Hr,e,t);i.layers=this.layers,this.add(i);let r=new Zt(Vr,Hr,e,t);r.layers=this.layers,this.add(r);let a=new Zt(Vr,Hr,e,t);a.layers=this.layers,this.add(a);let o=new Zt(Vr,Hr,e,t);o.layers=this.layers,this.add(o);let l=new Zt(Vr,Hr,e,t);l.layers=this.layers,this.add(l);let c=new Zt(Vr,Hr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ms)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Sl=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},bl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=p1.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function p1(){this._document.hidden===!1&&this.reset()}var Hs=new D,sf=new Wt,m1=new D,Ws=new D,Xs=new D,tu=class extends yt{constructor(){super(),this.type="AudioListener",this.context=Ca.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new bl}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e),this._timer.update();let t=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(Hs,sf,m1),Ws.set(0,0,-1).applyQuaternion(sf),Xs.set(0,1,0).applyQuaternion(sf),t.positionX){let n=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(Hs.x,n),t.positionY.linearRampToValueAtTime(Hs.y,n),t.positionZ.linearRampToValueAtTime(Hs.z,n),t.forwardX.linearRampToValueAtTime(Ws.x,n),t.forwardY.linearRampToValueAtTime(Ws.y,n),t.forwardZ.linearRampToValueAtTime(Ws.z,n),t.upX.linearRampToValueAtTime(Xs.x,n),t.upY.linearRampToValueAtTime(Xs.y,n),t.upZ.linearRampToValueAtTime(Xs.z,n)}else t.setPosition(Hs.x,Hs.y,Hs.z),t.setOrientation(Ws.x,Ws.y,Ws.z,Xs.x,Xs.y,Xs.z)}},wl=class extends yt{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){Re("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){Re("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){Re("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){Re("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){Re("Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(Re("Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){Re("Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(Re("Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},qs=new D,s0=new Wt,g1=new D,Ys=new D,nu=class extends wl{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(qs,s0,g1),Ys.set(0,0,1).applyQuaternion(s0);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(qs.x,n),t.positionY.linearRampToValueAtTime(qs.y,n),t.positionZ.linearRampToValueAtTime(qs.z,n),t.orientationX.linearRampToValueAtTime(Ys.x,n),t.orientationY.linearRampToValueAtTime(Ys.y,n),t.orientationZ.linearRampToValueAtTime(Ys.z,n)}else t.setPosition(qs.x,qs.y,qs.z),t.setOrientation(Ys.x,Ys.y,Ys.z)}},iu=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},Tl=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,a;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,a=i;r!==a;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){Wt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let a=this._workIndex*r;Wt.multiplyQuaternionsFlat(e,a,e,t,e,n),Wt.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,r){let a=1-i;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*i}}},hp="\\[\\]\\.:\\/",x1=new RegExp("["+hp+"]","g"),up="[^"+hp+"]",_1="[^"+hp.replace("\\.","")+"]",v1=/((?:WC+[\/:])*)/.source.replace("WC",up),y1=/(WCOD+)?/.source.replace("WCOD",_1),M1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",up),S1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",up),b1=new RegExp("^"+v1+y1+M1+S1+"$"),w1=["material","materials","bones","map"],vh=["__proto__","constructor","prototype"],_f=class{constructor(e,t,n){let i=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(x1,"")}static parseTrackName(e){let t=b1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);w1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Re("PropertyBinding: No target node found for track: "+this.path+".");return}if(vh.includes(n)||vh.includes(t.objectIndex)||vh.includes(i)||vh.includes(r)){qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;qe("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=_f;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var su=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=ei(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,i=arguments.length;n!==i;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,a=r.length,o,l=e.length,c=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let d=arguments[h],f=d.uuid,p=t[f];if(p===void 0){p=l++,t[f]=p,e.push(d);for(let _=0,g=a;_!==g;++_)r[_].push(new wt(d,n[_],i[_]))}else if(p<c){o=e[p];let _=--c,g=e[_];t[g.uuid]=p,e[p]=g,t[f]=_,e[_]=d;for(let m=0,v=a;m!==v;++m){let M=r[m],y=M[_],w=M[p];M[p]=y,w===void 0&&(w=new wt(d,n[m],i[m])),M[_]=w}}else e[p]!==o&&qe("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,h=t[c];if(h!==void 0&&h>=r){let u=r++,d=e[u];t[d.uuid]=h,e[h]=d,t[c]=u,e[u]=l;for(let f=0,p=i;f!==p;++f){let _=n[f],g=_[u],m=_[h];_[h]=g,_[u]=m}}}this.nCachedObjects_=r}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,a=e.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o],h=c.uuid,u=t[h];if(u!==void 0)if(delete t[h],u<r){let d=--r,f=e[d],p=--a,_=e[p];u!==d&&(t[f.uuid]=u),e[u]=f,d!==p&&(t[_.uuid]=d),e[d]=_,e.pop();for(let g=0,m=i;g!==m;++g){let v=n[g],M=v[d],y=v[p];v[u]=M,v[d]=y,v.pop()}}else{let d=--a,f=e[d];u!==d&&(t[f.uuid]=u),e[u]=f,e.pop();for(let p=0,_=i;p!==_;++p){let g=n[p];g[u]=g[d],g.pop()}}}this.nCachedObjects_=r}subscribe_(e,t){let n=this._bindingsIndicesByPath,i=n[e],r=this._bindings;if(i!==void 0)return r[i];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,u=new Array(c);i=r.length,n[e]=i,a.push(e),o.push(t),r.push(u);for(let d=h,f=l.length;d!==f;++d){let p=l[d];u[d]=new wt(p,e,t)}return u}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let i=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=i[o];t[c]=n,a[n]=l,a.pop(),r[n]=r[o],r.pop(),i[n]=i[o],i.pop()}}},Al=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:fs,endingEnd:fs};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=qf,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,a=r/i,o=i/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Qu:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case dc:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,a=n===Yf;if(e===0)return r===-1?i:a&&(r&1)===1?t-i:i;if(n===Xf){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=i;if(a&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings,r=i.endingStart,a=i.endingEnd;if(n?(i.endingStart=ps,i.endingEnd=ps):(e?i.endingStart=this.zeroSlopeAtStart?ps:fs:i.endingStart=Qr,t?i.endingEnd=this.zeroSlopeAtEnd?ps:fs:i.endingEnd=Qr),i.endingStart!==r||i.endingEnd!==a){let o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}},T1=new Float32Array(1),ru=class extends Un{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let u=0;u!==r;++u){let d=i[u],f=d.name,p=h.get(f);if(p!==void 0)++p.referenceCount,a[u]=p;else{if(p=a[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}let _=t&&t._propertyBindings[u].binding.parsedPath;p=new Tl(wt.create(n,f,_),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),a[u]=p}o[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip.get(i);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,a=r.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,a);else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a.get(r),l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;u.delete(d),l.length===0&&a.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,a=i.get(t);a===void 0&&(a=new Map,i.set(t,a)),a.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(i),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),o.delete(r),o.size===0&&a.delete(i)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Sa(new Float32Array(2),new Float32Array(2),1,T1),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,a=typeof e=="string"?ws.findByName(i,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip.get(o),c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=dc),l!==void 0){let u=l.actionByRoot.get(r);if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new Al(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?ws.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(i)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i.get(n);if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}i.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(t);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let i=this._bindingsByRootAndName,r=i.get(t);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},au=class extends ia{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isRenderTarget3D=!0,this.depth=n;for(let r=0;r<this.textures.length;r++){let a=new Qs(null,e,t,n);a.isRenderTargetTexture=!0,a.renderTarget=this,this.textures[r]=a}this._setTextureOptions(i)}},ou=class s{constructor(e){this.value=e}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},A1=0,lu=class extends Un{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:A1++}),this.name="",this.usage=fc,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,i=t.length;n<i;n++){let r=t[n];Array.isArray(r)?this.uniforms.push(r.map(a=>a.clone())):this.uniforms.push(r.clone())}return this}clone(){return new this.constructor().copy(this)}},cu=class{constructor(e,t,n,i,r,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=i,this.count=r,this.normalized=a,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},r0=new je,hu=class{constructor(e,t,n=0,i=1/0){this.ray=new Zi(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new js,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return r0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(r0),this}intersectObject(e,t=!0,n=[]){return vf(e,this,n,t),n.sort(a0),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)vf(e[i],this,n,t);return n.sort(a0),n}};function a0(s,e){return s.distance-e.distance}function vf(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)vf(r[a],e,t,!0)}}var uu=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Re("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},du=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=tt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(tt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},fu=class{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},gp=class gp{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};gp.prototype.isMatrix2=!0;var pu=gp,o0=new re,El=class{constructor(e=new re(1/0,1/0),t=new re(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=o0.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,o0).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},l0=new D,yh=new D,Wr=new D,Xr=new D,rf=new D,E1=new D,C1=new D,mu=class{constructor(e=new D,t=new D){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){l0.subVectors(e,this.start),yh.subVectors(this.end,this.start);let n=yh.dot(yh);if(n===0)return 0;let r=yh.dot(l0)/n;return t&&(r=tt(r,0,1)),r}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=E1,n=C1){let i=10000000000000001e-32,r,a,o=this.start,l=e.start,c=this.end,h=e.end;Wr.subVectors(c,o),Xr.subVectors(h,l),rf.subVectors(o,l);let u=Wr.dot(Wr),d=Xr.dot(Xr),f=Xr.dot(rf);if(u<=i&&d<=i)return t.copy(o),n.copy(l),t.distanceToSquared(n);if(u<=i)r=0,a=f/d,a=tt(a,0,1);else{let p=Wr.dot(rf);if(d<=i)a=0,r=tt(-p/u,0,1);else{let _=Wr.dot(Xr),g=u*d-_*_;g!==0?r=tt((_*f-p*d)/g,0,1):r=0,a=(_*r+f)/d,a<0?(a=0,r=tt(-p/u,0,1)):a>1&&(a=1,r=tt((_-p)/u,0,1))}}return t.copy(o).addScaledVector(Wr,r),n.copy(l).addScaledVector(Xr,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},c0=new D,gu=class extends yt{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new at,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,h=o/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new Fe(i,3));let r=new ln({fog:!1,toneMapped:!1});this.cone=new Wn(n,r),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),c0.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(c0),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},ds=new D,Mh=new je,af=new je,xu=class extends Wn{constructor(e){let t=Tg(e),n=new at,i=[],r=[];for(let c=0;c<t.length;c++){let h=t[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new Fe(i,3)),n.setAttribute("color",new Fe(r,3));let a=new ln({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let o=new Pe(255),l=new Pe(65280);this.setColors(o,l)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,i=n.getAttribute("position");af.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<t.length;r++){let o=t[r];o.parent&&o.parent.isBone&&(Mh.multiplyMatrices(af,o.matrixWorld),ds.setFromMatrixPosition(Mh),i.setXYZ(a,ds.x,ds.y,ds.z),Mh.multiplyMatrices(af,o.parent.matrixWorld),ds.setFromMatrixPosition(Mh),i.setXYZ(a+1,ds.x,ds.y,ds.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,e.r,e.g,e.b),i.setXYZ(r+1,t.r,t.g,t.b);return i.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Tg(s){let e=[];s.isBone===!0&&e.push(s);for(let t=0;t<s.children.length;t++)e.push(...Tg(s.children[t]));return e}var _u=class extends Lt{constructor(e,t,n){let i=new Qi(t,4,2),r=new Kn({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},R1=new D,h0=new Pe,u0=new Pe,vu=class extends yt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new _a(t);i.rotateY(Math.PI*.5),this.material=new Kn({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),a=new Float32Array(r.count*3);i.setAttribute("color",new bt(a,3)),this.add(new Lt(i,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");h0.copy(this.light.color),u0.copy(this.light.groundColor);for(let n=0,i=t.count;n<i;n++){let r=n<i/2?h0:u0;t.setXYZ(n,r.r,r.g,r.b)}t.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),e.lookAt(R1.setFromMatrixPosition(this.light.matrixWorld).negate())}},yu=class extends Wn{constructor(e=10,t=10,n=4473924,i=8947848){n=new Pe(n),i=new Pe(i);let r=t/2,a=e/t,o=e/2,l=[],c=[];for(let d=0,f=0,p=-o;d<=t;d++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let _=d===r?n:i;_.toArray(c,f),f+=3,_.toArray(c,f),f+=3,_.toArray(c,f),f+=3,_.toArray(c,f),f+=3}let h=new at;h.setAttribute("position",new Fe(l,3)),h.setAttribute("color",new Fe(c,3));let u=new ln({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Mu=class extends Wn{constructor(e=10,t=16,n=8,i=64,r=4473924,a=8947848){r=new Pe(r),a=new Pe(a);let o=[],l=[];if(t>1)for(let u=0;u<t;u++){let d=u/t*(Math.PI*2),f=Math.sin(d)*e,p=Math.cos(d)*e;o.push(0,0,0),o.push(f,0,p);let _=u&1?r:a;l.push(_.r,_.g,_.b),l.push(_.r,_.g,_.b)}for(let u=0;u<n;u++){let d=u&1?r:a,f=e-e/n*u;for(let p=0;p<i;p++){let _=p/i*(Math.PI*2),g=Math.sin(_)*f,m=Math.cos(_)*f;o.push(g,0,m),l.push(d.r,d.g,d.b),_=(p+1)/i*(Math.PI*2),g=Math.sin(_)*f,m=Math.cos(_)*f,o.push(g,0,m),l.push(d.r,d.g,d.b)}}let c=new at;c.setAttribute("position",new Fe(o,3)),c.setAttribute("color",new Fe(l,3));let h=new ln({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},d0=new D,Sh=new D,f0=new D,Su=class extends yt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let i=new at;i.setAttribute("position",new Fe([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let r=new ln({fog:!1,toneMapped:!1});this.lightPlane=new ui(i,r),this.add(this.lightPlane),i=new at,i.setAttribute("position",new Fe([0,0,0,0,0,1],3)),this.targetLine=new ui(i,r),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),d0.setFromMatrixPosition(this.light.matrixWorld),Sh.setFromMatrixPosition(this.light.target.matrixWorld),f0.subVectors(Sh,d0),this.lightPlane.lookAt(Sh),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Sh),this.targetLine.scale.z=f0.length()}},bh=new D,Ht=new fr,bu=class extends Wn{constructor(e){let t=new at,n=new ln({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(p,_){l(p),l(_)}function l(p){i.push(0,0,0),r.push(0,0,0),a[p]===void 0&&(a[p]=[]),a[p].push(i.length/3-1)}t.setAttribute("position",new Fe(i,3)),t.setAttribute("color",new Fe(r,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new Pe(16755200),h=new Pe(16711680),u=new Pe(43775),d=new Pe(16777215),f=new Pe(3355443);this.setColors(c,h,u,d,f)}setColors(e,t,n,i,r){let o=this.geometry.getAttribute("color");return o.setXYZ(0,e.r,e.g,e.b),o.setXYZ(1,e.r,e.g,e.b),o.setXYZ(2,e.r,e.g,e.b),o.setXYZ(3,e.r,e.g,e.b),o.setXYZ(4,e.r,e.g,e.b),o.setXYZ(5,e.r,e.g,e.b),o.setXYZ(6,e.r,e.g,e.b),o.setXYZ(7,e.r,e.g,e.b),o.setXYZ(8,e.r,e.g,e.b),o.setXYZ(9,e.r,e.g,e.b),o.setXYZ(10,e.r,e.g,e.b),o.setXYZ(11,e.r,e.g,e.b),o.setXYZ(12,e.r,e.g,e.b),o.setXYZ(13,e.r,e.g,e.b),o.setXYZ(14,e.r,e.g,e.b),o.setXYZ(15,e.r,e.g,e.b),o.setXYZ(16,e.r,e.g,e.b),o.setXYZ(17,e.r,e.g,e.b),o.setXYZ(18,e.r,e.g,e.b),o.setXYZ(19,e.r,e.g,e.b),o.setXYZ(20,e.r,e.g,e.b),o.setXYZ(21,e.r,e.g,e.b),o.setXYZ(22,e.r,e.g,e.b),o.setXYZ(23,e.r,e.g,e.b),o.setXYZ(24,t.r,t.g,t.b),o.setXYZ(25,t.r,t.g,t.b),o.setXYZ(26,t.r,t.g,t.b),o.setXYZ(27,t.r,t.g,t.b),o.setXYZ(28,t.r,t.g,t.b),o.setXYZ(29,t.r,t.g,t.b),o.setXYZ(30,t.r,t.g,t.b),o.setXYZ(31,t.r,t.g,t.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,i.r,i.g,i.b),o.setXYZ(39,i.r,i.g,i.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,n=1,i=1,r,a;if(Ht.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,a=0;else if(this.camera.coordinateSystem===Nn)r=-1,a=1;else if(this.camera.coordinateSystem===ms)r=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);Yt("c",t,e,Ht,0,0,r),Yt("t",t,e,Ht,0,0,a),Yt("n1",t,e,Ht,-n,-i,r),Yt("n2",t,e,Ht,n,-i,r),Yt("n3",t,e,Ht,-n,i,r),Yt("n4",t,e,Ht,n,i,r),Yt("f1",t,e,Ht,-n,-i,a),Yt("f2",t,e,Ht,n,-i,a),Yt("f3",t,e,Ht,-n,i,a),Yt("f4",t,e,Ht,n,i,a),Yt("u1",t,e,Ht,n*.7,i*1.1,r),Yt("u2",t,e,Ht,-n*.7,i*1.1,r),Yt("u3",t,e,Ht,0,i*2,r),Yt("cf1",t,e,Ht,-n,0,a),Yt("cf2",t,e,Ht,n,0,a),Yt("cf3",t,e,Ht,0,-i,a),Yt("cf4",t,e,Ht,0,i,a),Yt("cn1",t,e,Ht,-n,0,r),Yt("cn2",t,e,Ht,n,0,r),Yt("cn3",t,e,Ht,0,-i,r),Yt("cn4",t,e,Ht,0,i,r),e.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Yt(s,e,t,n,i,r,a){bh.set(i,r,a).unproject(n);let o=e[s];if(o!==void 0){let l=t.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],bh.x,bh.y,bh.z)}}var wh=new nn,wu=class extends Wn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new at;r.setIndex(new bt(n,1)),r.setAttribute("position",new bt(i,3)),super(r,new ln({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&wh.setFromObject(this.object),wh.isEmpty())return;let e=wh.min,t=wh.max,n=this.geometry.attributes.position,i=n.array;i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=e.x,i[4]=t.y,i[5]=t.z,i[6]=e.x,i[7]=e.y,i[8]=t.z,i[9]=t.x,i[10]=e.y,i[11]=t.z,i[12]=t.x,i[13]=t.y,i[14]=e.z,i[15]=e.x,i[16]=t.y,i[17]=e.z,i[18]=e.x,i[19]=e.y,i[20]=e.z,i[21]=t.x,i[22]=e.y,i[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Tu=class extends Wn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new at;r.setIndex(new bt(n,1)),r.setAttribute("position",new Fe(i,3)),super(r,new ln({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Au=class extends ui{constructor(e,t=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new at;a.setAttribute("position",new Fe(r,3)),a.computeBoundingSphere(),super(a,new ln({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new at;l.setAttribute("position",new Fe(o,3)),l.computeBoundingSphere(),this.add(new Lt(l,new Kn({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},p0=new D,Th,of,Eu=class extends yt{constructor(e=new D(0,0,1),t=new D(0,0,0),n=1,i=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",Th===void 0&&(Th=new at,Th.setAttribute("position",new Fe([0,0,0,0,1,0],3)),of=new ua(.5,1,5,1),of.translate(0,-.5,0)),this.position.copy(t),this.line=new ui(Th,new ln({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Lt(of,new Kn({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{p0.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(p0,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Cu=class extends Wn{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new at;i.setAttribute("position",new Fe(t,3)),i.setAttribute("color",new Fe(n,3));let r=new ln({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(e,t,n){let i=new Pe,r=this.geometry.attributes.color.array;return i.set(e),i.toArray(r,0),i.toArray(r,3),i.set(t),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Ru=class{constructor(){this.type="ShapePath",this.color=new Pe,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new bs,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,r,a){return this.currentPath.bezierCurveTo(e,t,n,i,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let h=!1,u=c.length;for(let d=0,f=u-1;d<u;f=d++){let p=c[d],_=c[f];p.y>l.y!=_.y>l.y&&l.x<(_.x-p.x)*(l.y-p.y)/(_.y-p.y)+p.x&&(h=!h)}return h}function t(l,c){let h=c.getCenter(new re);if(e(h,l))return h;let u=h.y,d=[],f=l.length;for(let p=0;p<f;p++){let _=l[p],g=l[(p+1)%f];if(_.y>u!=g.y>u){let m=_.x+(u-_.y)*(g.x-_.x)/(g.y-_.y);d.push(m)}}return d.length>1&&(d.sort((p,_)=>p-_),h.x=(d[0]+d[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Re('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let i=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=$n.area(c);if(h===0)continue;let u=new El;for(let d=0;d<c.length;d++)u.expandByPoint(c[d]);r.push({subPath:l,points:c,boundingBox:u,interiorPoint:t(c,u),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let u=l-1;u>=0;u--){let d=r[u];if(d.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,d.points)){c.container=d.exclude?d.container:d,h=d.winding,c.winding+=h;break}}i(c.winding)===i(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new di;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new bs;h.curves=l.subPath.curves,c.holes.push(h)}return a}},Pu=class extends Un{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}},qi=P1();function P1(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function I1(s){Math.abs(s)>65504&&Re("DataUtils.toHalfFloat(): Value out of range."),s=tt(s,-65504,65504),qi.floatView[0]=s;let e=qi.uint32View[0],t=e>>23&511;return qi.baseTable[t]+((e&8388607)>>qi.shiftTable[t])}function L1(s){let e=s>>10;return qi.uint32View[0]=qi.mantissaTable[qi.offsetTable[e]+(s&1023)]+qi.exponentTable[e],qi.floatView[0]}var Iu=class{static toHalfFloat(e){return I1(e)}static fromHalfFloat(e){return L1(e)}};function D1(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function N1(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function U1(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function sd(s,e,t,n){let i=F1(n);switch(t){case $u:return s*e;case Dl:return s*e/i.components*i.byteLength;case La:return s*e/i.components*i.byteLength;case ts:return s*e*2/i.components*i.byteLength;case Nl:return s*e*2/i.components*i.byteLength;case Ku:return s*e*3/i.components*i.byteLength;case En:return s*e*4/i.components*i.byteLength;case Ul:return s*e*4/i.components*i.byteLength;case Da:case Na:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ua:case Fa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ol:case zl:return Math.max(s,16)*Math.max(e,8)/4;case Fl:case Bl:return Math.max(s,8)*Math.max(e,8)/2;case kl:case Gl:case Hl:case Wl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Vl:case Oa:case Xl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ql:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case $l:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case jl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ec:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case tc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case nc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ic:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case sc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case rc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ac:case oc:case lc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case cc:case hc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ba:case uc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function F1(s){switch(s){case Pn:case qu:return{byteLength:1,components:1};case Sr:case Yu:case On:return{byteLength:2,components:1};case Il:case Ll:return{byteLength:2,components:4};case Xn:case Pl:case dn:return{byteLength:4,components:1};case Zu:case Ju:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var Lu=class{static contain(e,t){return D1(e,t)}static cover(e,t){return N1(e,t)}static fill(e){return U1(e)}static getByteLength(e,t,n,i){return sd(e,t,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Yg(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function O1(s){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(s.bindBuffer(h,l),d.length===0)s.bufferSubData(h,0,u);else{d.sort(i);let f=0;for(let p=1;p<d.length;p++){let _=d[f],g=d[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,_=d.length;p<_;p++){let g=d[p];s.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var B1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,z1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,k1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,G1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,V1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,H1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,W1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,X1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,q1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Y1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Z1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,J1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,K1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Q1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,j1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ev=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,iv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,av=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,ov=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,lv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,cv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fv="gl_FragColor = linearToOutputTexel( gl_FragColor );",pv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,gv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,_v=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,yv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Tv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Av=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ev=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Rv=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Pv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Iv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Uv=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Fv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ov=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Bv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zv=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,kv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Yv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$v=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kv=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ey=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ty=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ny=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,iy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ry=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ay=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,oy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ly=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,uy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dy=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,fy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,py=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,my=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_y=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vy=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,yy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,My=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Sy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,by=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wy=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ty=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ay=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ey=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ry=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Py=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Iy=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ly=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Fy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Oy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,By=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ky=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Wy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Xy=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,qy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$y=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ky=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Qy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,eM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tM=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,nM=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iM=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,sM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,rM=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,aM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,oM=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,lM=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cM=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,uM=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,dM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,fM=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,mM=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,gM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ot={alphahash_fragment:B1,alphahash_pars_fragment:z1,alphamap_fragment:k1,alphamap_pars_fragment:G1,alphatest_fragment:V1,alphatest_pars_fragment:H1,aomap_fragment:W1,aomap_pars_fragment:X1,batching_pars_vertex:q1,batching_vertex:Y1,begin_vertex:Z1,beginnormal_vertex:J1,bsdfs:$1,iridescence_fragment:K1,bumpmap_pars_fragment:Q1,clipping_planes_fragment:j1,clipping_planes_pars_fragment:ev,clipping_planes_pars_vertex:tv,clipping_planes_vertex:nv,color_fragment:iv,color_pars_fragment:sv,color_pars_vertex:rv,color_vertex:av,common:ov,defaultnormal_vertex:lv,displacementmap_pars_vertex:cv,displacementmap_vertex:hv,emissivemap_fragment:uv,emissivemap_pars_fragment:dv,colorspace_fragment:fv,colorspace_pars_fragment:pv,envmap_fragment:mv,envmap_common_pars_fragment:gv,envmap_pars_fragment:xv,envmap_pars_vertex:_v,envmap_physical_pars_fragment:Rv,envmap_vertex:vv,fog_vertex:yv,fog_pars_vertex:Mv,fog_fragment:Sv,fog_pars_fragment:bv,gradientmap_pars_fragment:wv,lightmap_pars_fragment:Tv,lights_lambert_fragment:Av,lights_lambert_pars_fragment:Ev,lights_pars_begin:Cv,lights_toon_fragment:Pv,lights_toon_pars_fragment:Iv,lights_phong_fragment:Lv,lights_phong_pars_fragment:Dv,lights_physical_fragment:Nv,lights_physical_pars_fragment:Uv,lights_fragment_begin:Fv,lights_fragment_maps:Ov,lights_fragment_end:Bv,lightprobes_pars_fragment:zv,logdepthbuf_fragment:kv,logdepthbuf_pars_fragment:Gv,logdepthbuf_pars_vertex:Vv,logdepthbuf_vertex:Hv,map_fragment:Wv,map_pars_fragment:Xv,map_particle_fragment:qv,map_particle_pars_fragment:Yv,metalnessmap_fragment:Zv,metalnessmap_pars_fragment:Jv,morphinstance_vertex:$v,morphcolor_vertex:Kv,morphnormal_vertex:Qv,morphtarget_pars_vertex:jv,morphtarget_vertex:ey,normal_fragment_begin:ty,normal_fragment_maps:ny,normal_pars_fragment:iy,normal_pars_vertex:sy,normal_vertex:ry,normalmap_pars_fragment:ay,clearcoat_normal_fragment_begin:oy,clearcoat_normal_fragment_maps:ly,clearcoat_pars_fragment:cy,iridescence_pars_fragment:hy,opaque_fragment:uy,packing:dy,premultiplied_alpha_fragment:fy,project_vertex:py,dithering_fragment:my,dithering_pars_fragment:gy,roughnessmap_fragment:xy,roughnessmap_pars_fragment:_y,shadowmap_pars_fragment:vy,shadowmap_pars_vertex:yy,shadowmap_vertex:My,shadowmask_pars_fragment:Sy,skinbase_vertex:by,skinning_pars_vertex:wy,skinning_vertex:Ty,skinnormal_vertex:Ay,specularmap_fragment:Ey,specularmap_pars_fragment:Cy,tonemapping_fragment:Ry,tonemapping_pars_fragment:Py,transmission_fragment:Iy,transmission_pars_fragment:Ly,uv_pars_fragment:Dy,uv_pars_vertex:Ny,uv_vertex:Uy,worldpos_vertex:Fy,background_vert:Oy,background_frag:By,backgroundCube_vert:zy,backgroundCube_frag:ky,cube_vert:Gy,cube_frag:Vy,depth_vert:Hy,depth_frag:Wy,distance_vert:Xy,distance_frag:qy,equirect_vert:Yy,equirect_frag:Zy,linedashed_vert:Jy,linedashed_frag:$y,meshbasic_vert:Ky,meshbasic_frag:Qy,meshlambert_vert:jy,meshlambert_frag:eM,meshmatcap_vert:tM,meshmatcap_frag:nM,meshnormal_vert:iM,meshnormal_frag:sM,meshphong_vert:rM,meshphong_frag:aM,meshphysical_vert:oM,meshphysical_frag:lM,meshtoon_vert:cM,meshtoon_frag:hM,points_vert:uM,points_frag:dM,shadow_vert:fM,shadow_frag:pM,sprite_vert:mM,sprite_frag:gM},ka=class extends on{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ms(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Pi(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:Es});r.uniforms.tEquirect.value=t;let a=new Lt(i,r),o=t.minFilter;return t.minFilter===Ni&&(t.minFilter=Ut),new gr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},od=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new gr(1,10,null),this._boxMesh=new Lt(new Pi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===jn||e.mapping===Di?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ag(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ag(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ld(s,e,t){return new ka(s,{minFilter:Ni,generateMipmaps:e,type:On,colorSpace:jr,depthBuffer:t})}function Ga(s,e,t){return new yn({name:s,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:Mn,blending:Es,depthTest:!1,depthWrite:!1})}function Ag(s){return Ga(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Eg(s){return Ga(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var xM=256,Cg=256,_M=512,vp=class{constructor(e){this._cubeMapGenerator=new od(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(pc(6/r),16),xM),o=Math.min(2*a,Cg),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ld(a,!1,!1),n.texture.minFilter=Ut);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=vM());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===jn||e.mapping===Di?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(pc(i),Cg),_M);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ld(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function vM(){return Ga("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ue={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},vi={basic:{uniforms:Sn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Sn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Pe(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Sn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Sn([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Sn([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new Pe(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Sn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Sn([Ue.points,Ue.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Sn([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Sn([Ue.common,Ue.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Sn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Sn([Ue.sprite,Ue.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:Sn([Ue.common,Ue.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:Sn([Ue.lights,Ue.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};vi.physical={uniforms:Sn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var rd={r:0,b:0,g:0},yM=new je,Zg=new rt;Zg.set(-1,0,0,0,1,0,0,0,1);function MM(s,e,t,n,i,r){let a=new Pe(0),o=i===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function _(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let x=b.mapping;(x===jn||x===Di||x===yr||x===Mr)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(w):b=e.get(b)}return b}function g(w){let b=w.background,x=f.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(w,x));let S=w.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==S){let A=b.image;if(!(A&&(b.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;p===null&&(p=new vp(s)),x.renderTarget=p.fromTexture(b,S,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function m(w){let b=!1,x=_(w);x===null?M(a,o):x&&x.isColor&&(M(x,1),b=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(w,b){let x=_(b);x&&x.isCubeTexture?(c===void 0&&(c=new Lt(new Pi(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:br(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(yM.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Zg),c.material.toneMapped=pt.getTransfer(x.colorSpace)!==St,(h!==x||u!==x.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Lt(new fi(2,2),new yn({name:"BackgroundMaterial",uniforms:br(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=pt.getTransfer(x.colorSpace)!==St,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function M(w,b){w.getRGB(rd,op(s)),t.buffers.color.setClear(rd.r,rd.g,rd.b,b,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),o=b,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,M(a,o)},render:m,addToRenderList:v,dispose:y}}function SM(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(R,N,P,L,k){let q=!1,V=u(R,L,P,N);r!==V&&(r=V,c(r.object)),q=f(R,L,P,k),q&&p(R,L,P,k),k!==null&&e.update(k,s.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,y(R,N,P,L),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return s.createVertexArray()}function c(R){return s.bindVertexArray(R)}function h(R){return s.deleteVertexArray(R)}function u(R,N,P,L){let k=L.wireframe===!0,q=n[N.id];q===void 0&&(q={},n[N.id]=q);let V=R.isInstancedMesh===!0?R.id:0,W=q[V];W===void 0&&(W={},q[V]=W);let X=W[P.id];X===void 0&&(X={},W[P.id]=X);let K=X[k];return K===void 0&&(K=d(l()),X[k]=K),K}function d(R){let N=[],P=[],L=[];for(let k=0;k<t;k++)N[k]=0,P[k]=0,L[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:P,attributeDivisors:L,object:R,attributes:{},index:null}}function f(R,N,P,L){let k=r.attributes,q=N.attributes,V=0,W=P.getAttributes();for(let X in W)if(W[X].location>=0){let ue=k[X],ie=q[X];if(ie===void 0&&(X==="instanceMatrix"&&R.instanceMatrix&&(ie=R.instanceMatrix),X==="instanceColor"&&R.instanceColor&&(ie=R.instanceColor)),ue===void 0||ue.attribute!==ie||ie&&ue.data!==ie.data)return!0;V++}return r.attributesNum!==V||r.index!==L}function p(R,N,P,L){let k={},q=N.attributes,V=0,W=P.getAttributes();for(let X in W)if(W[X].location>=0){let ue=q[X];ue===void 0&&(X==="instanceMatrix"&&R.instanceMatrix&&(ue=R.instanceMatrix),X==="instanceColor"&&R.instanceColor&&(ue=R.instanceColor));let ie={};ie.attribute=ue,ue&&ue.data&&(ie.data=ue.data),k[X]=ie,V++}r.attributes=k,r.attributesNum=V,r.index=L}function _(){let R=r.newAttributes;for(let N=0,P=R.length;N<P;N++)R[N]=0}function g(R){m(R,0)}function m(R,N){let P=r.newAttributes,L=r.enabledAttributes,k=r.attributeDivisors;P[R]=1,L[R]===0&&(s.enableVertexAttribArray(R),L[R]=1),k[R]!==N&&(s.vertexAttribDivisor(R,N),k[R]=N)}function v(){let R=r.newAttributes,N=r.enabledAttributes;for(let P=0,L=N.length;P<L;P++)N[P]!==R[P]&&(s.disableVertexAttribArray(P),N[P]=0)}function M(R,N,P,L,k,q,V){V===!0?s.vertexAttribIPointer(R,N,P,k,q):s.vertexAttribPointer(R,N,P,L,k,q)}function y(R,N,P,L){_();let k=L.attributes,q=P.getAttributes(),V=N.defaultAttributeValues;for(let W in q){let X=q[W];if(X.location>=0){let K=k[W];if(K===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(K=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(K=R.instanceColor)),K!==void 0){let ue=K.normalized,ie=K.itemSize,Be=e.get(K);if(Be===void 0)continue;let $=Be.buffer,fe=Be.type,Ee=Be.bytesPerElement,ze=fe===s.INT||fe===s.UNSIGNED_INT||K.gpuType===Pl;if(K.isInterleavedBufferAttribute){let H=K.data,oe=H.isInterleavedBuffer===!0?H.stride:H.itemSize,Me=K.offset;if(H.isInstancedInterleavedBuffer||H.isInstancedBufferAttribute){for(let Se=0;Se<X.locationSize;Se++)m(X.location+Se,H.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let Se=0;Se<X.locationSize;Se++)g(X.location+Se);s.bindBuffer(s.ARRAY_BUFFER,$);for(let Se=0;Se<X.locationSize;Se++)M(X.location+Se,ie/X.locationSize,fe,ue,oe*Ee,(Me+ie/X.locationSize*Se)*Ee,ze)}else{if(K.isInstancedBufferAttribute){for(let H=0;H<X.locationSize;H++)m(X.location+H,K.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let H=0;H<X.locationSize;H++)g(X.location+H);s.bindBuffer(s.ARRAY_BUFFER,$);for(let H=0;H<X.locationSize;H++)M(X.location+H,ie/X.locationSize,fe,ue,ie*Ee,ie/X.locationSize*H*Ee,ze)}}else if(V!==void 0){let ue=V[W];if(ue!==void 0)switch(ue.length){case 2:s.vertexAttrib2fv(X.location,ue);break;case 3:s.vertexAttrib3fv(X.location,ue);break;case 4:s.vertexAttrib4fv(X.location,ue);break;default:s.vertexAttrib1fv(X.location,ue)}}}}v()}function w(){A();for(let R in n){let N=n[R];for(let P in N){let L=N[P];for(let k in L){let q=L[k];for(let V in q)h(q[V].object),delete q[V];delete L[k]}}delete n[R]}}function b(R){if(n[R.id]===void 0)return;let N=n[R.id];for(let P in N){let L=N[P];for(let k in L){let q=L[k];for(let V in q)h(q[V].object),delete q[V];delete L[k]}}delete n[R.id]}function x(R){for(let N in n){let P=n[N];for(let L in P){let k=P[L];if(k[R.id]===void 0)continue;let q=k[R.id];for(let V in q)h(q[V].object),delete q[V];delete k[R.id]}}}function S(R){for(let N in n){let P=n[N],L=R.isInstancedMesh===!0?R.id:0,k=P[L];if(k!==void 0){for(let q in k){let V=k[q];for(let W in V)h(V[W].object),delete V[W];delete k[q]}delete P[L],Object.keys(P).length===0&&delete n[N]}}}function A(){T(),a=!0,r!==i&&(r=i,c(r.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:A,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function bM(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function wM(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==En&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===On&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Pn&&x!==dn&&!S&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Re("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Re("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Re("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:w,samples:b}}function TM(s){let e=this,t=null,n=0,i=!1,r=!1,a=new Jn,o=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!i||p===null||p.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,M=v*4,y=m.clippingState||null;l.value=y,y=h(p,d,M,f);for(let w=0;w!==M;++w)y[w]=t[w];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,p!==!0||g===null){let m=f+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,y=f;M!==_;++M,y+=4)a.copy(u[M]).applyMatrix4(v,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var Rg=256,AM=3,EM=20,Jg=256,$g=16,CM=3,RM=new D,PM=new Pe,xc=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new od(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=RM}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(PM));let g=new gr(n,i,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Rg,pc(e))}_fromTexture(e,t){e.mapping===jn||e.mapping===Di?this._setSize(e.image.length===0?Rg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ld(e,!1,!1),n=Math.log2(e)-AM;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ld(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=IM(),this._integrationMaterial=LM());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/$g);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-CM)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Jg*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=DM());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function IM(){return Ga("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jg}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function LM(){return Ga("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$g}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function DM(){return Ga("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${EM}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function NM(s){let e=new WeakMap,t=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===yr||f===Mr)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new ka(p.height);return _.fromEquirectangularTexture(s,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===yr||f===Mr,_=f===jn||f===Di;if(p||_){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new xc(s)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new xc(s)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===yr?d.mapping=jn:f===Mr&&(d.mapping=Di),d}function l(d){let f=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function UM(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&un("WebGLRenderer: "+n+" extension not supported."),i}}}function FM(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return i[_.id]!==void 0||(_.addEventListener("dispose",o),i[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(p){let _=p.attributes;for(let g in _)e.update(_[g],s.ARRAY_BUFFER)}function u(p){let _=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=_!==null?_.count:g.count-1,M=g.count>=65535?ra:sa,y=new M(Math.ceil(v/3)*6,1),w=y.array;if(_!==null){let x=_.array;m=_.version;for(let S=0,A=0;S<v;S+=3){let T=x[S+0],R=x[S+1],N=x[S+2];w[A++]=T,w[A++]=R,w[A++]=R,w[A++]=N,w[A++]=N,w[A++]=T}}else{m=g.version;for(let x=0,S=0;x<v;x+=3){let A=x+0,T=x+1,R=x+2;w[S++]=A,w[S++]=T,w[S++]=T,w[S++]=R,w[S++]=R,w[S++]=A}}y.version=m;let b=r.get(p);b&&e.remove(b),r.set(p,y)}function d(p){let _=r.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in i){let _=i[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function OM(s,e,t){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let g=0;g<f;g++)_+=d[g];t.update(_,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function BM(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:qe("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function zM(s,e,t){let n=new WeakMap,i=new xt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let A=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),_===!0&&(M=3);let y=o.attributes.position.count*M,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*w*4*u),x=new Ks(b,y,w,u);x.type=dn,x.needsUpdate=!0;let S=M*4;for(let T=0;T<u;T++){let R=g[T],N=m[T],P=v[T],L=y*w*4*T;for(let k=0;k<R.count;k++){let q=k*S;f===!0&&(i.fromBufferAttribute(R,k),b[L+q+0]=i.x,b[L+q+1]=i.y,b[L+q+2]=i.z,b[L+q+3]=0),p===!0&&(i.fromBufferAttribute(N,k),b[L+q+4]=i.x,b[L+q+5]=i.y,b[L+q+6]=i.z,b[L+q+7]=0),_===!0&&(i.fromBufferAttribute(P,k),b[L+q+8]=i.x,b[L+q+9]=i.y,b[L+q+10]=i.z,b[L+q+11]=P.itemSize===4?i.w:1)}}d={count:u,texture:x,size:new re(y,w)},n.set(o,d),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function kM(s,e,t,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var GM={[zu]:"LINEAR_TONE_MAPPING",[ku]:"REINHARD_TONE_MAPPING",[Gu]:"CINEON_TONE_MAPPING",[Vu]:"ACES_FILMIC_TONE_MAPPING",[Hu]:"AGX_TONE_MAPPING",[Wu]:"NEUTRAL_TONE_MAPPING",[Pa]:"CUSTOM_TONE_MAPPING"};function VM(s,e,t,n,i,r){let a=new on(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new at;h.setAttribute("position",new Fe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Fe([0,2,0,0,2,0],2));let u=new va({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Lt(h,u),f=new pr(-1,1,1,-1,0,1),p=null,_=null,g=!1,m,v=null,M=[],y=!1,w=performance.now();this.setSize=function(b,x){a.setSize(b,x),o!==null&&o.setSize(b,x),l!==null&&l.setSize(b,x);for(let S=0;S<M.length;S++){let A=M[S];A.setSize&&A.setSize(b,x)}},this.setEffects=function(b){M=b,y=M.length>0&&M[0].isRenderPass===!0;let x=a.width,S=a.height;M.length>0&&o===null&&(o=new on(x,S,{type:On,depthBuffer:!1,stencilBuffer:!1}),l=new on(x,S,{type:On,depthBuffer:!1,stencilBuffer:!1}));let A=i===!0&&M.some(T=>T.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&c===null&&(c=new Ri(x,S),r===!0&&(c.format=_i,c.type=Rs)),a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let T=0;T<M.length;T++){let R=M[T];R.setSize&&R.setSize(x,S),A&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(b,x){if(g||b.toneMapping===xi&&M.length===0)return!1;if(v=x,x!==null){let S=x.width,A=x.height;(a.width!==S||a.height!==A)&&this.setSize(S,A)}return y===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=xi,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=m,g=!0;let x=performance.now(),S=(x-w)/1e3;w=x;let A=a,T=o;for(let R=0;R<M.length;R++){let N=M[R];N.enabled!==!1&&(N.render(b,T,A,S),N.needsSwap!==!1&&(A=T,T=T===o?l:o))}if(p!==b.outputColorSpace||_!==b.toneMapping){p=b.outputColorSpace,_=b.toneMapping,u.defines={},pt.getTransfer(p)===St&&(u.defines.SRGB_TRANSFER="");let R=GM[_];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=A.texture,b.setRenderTarget(v),b.render(d,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Kg=new Xt,Qg=new Ri(1,1),jg=new ca(1),ex=new Ks,tx=new Qs,nx=new Ms,Pg=[],Ig=[],Lg=new Float32Array(16),Dg=new Float32Array(9),Ng=new Float32Array(4);function Va(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Pg[i];if(r===void 0&&(r=new Float32Array(i),Pg[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function sn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function rn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function cd(s,e){let t=Ig[e];t===void 0&&(t=new Int32Array(e),Ig[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function HM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function WM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;s.uniform2fv(this.addr,e),rn(t,e)}}function XM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;s.uniform3fv(this.addr,e),rn(t,e)}}function qM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;s.uniform4fv(this.addr,e),rn(t,e)}}function YM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Ng.set(n),s.uniformMatrix2fv(this.addr,!1,Ng),rn(t,n)}}function ZM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Dg.set(n),s.uniformMatrix3fv(this.addr,!1,Dg),rn(t,n)}}function JM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Lg.set(n),s.uniformMatrix4fv(this.addr,!1,Lg),rn(t,n)}}function $M(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function KM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;s.uniform2iv(this.addr,e),rn(t,e)}}function QM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;s.uniform3iv(this.addr,e),rn(t,e)}}function jM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;s.uniform4iv(this.addr,e),rn(t,e)}}function eS(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function tS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;s.uniform2uiv(this.addr,e),rn(t,e)}}function nS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;s.uniform3uiv(this.addr,e),rn(t,e)}}function iS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;s.uniform4uiv(this.addr,e),rn(t,e)}}function hd(s){return s.version===0&&(s.compareFunction=td,s.needsUpdate=!0),s}function sS(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=hd(Qg):r=Kg,t.setTexture2D(e||r,i)}function rS(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||tx,i)}function aS(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=hd(jg):r=nx,t.setTextureCube(e||r,i)}function oS(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||ex,i)}function lS(s){switch(s){case 5126:return HM;case 35664:return WM;case 35665:return XM;case 35666:return qM;case 35674:return YM;case 35675:return ZM;case 35676:return JM;case 5124:case 35670:return $M;case 35667:case 35671:return KM;case 35668:case 35672:return QM;case 35669:case 35673:return jM;case 5125:return eS;case 36294:return tS;case 36295:return nS;case 36296:return iS;case 35678:case 36198:case 36298:case 36306:case 35682:return sS;case 35679:case 36299:case 36307:return rS;case 35680:case 36300:case 36308:case 36293:return aS;case 36289:case 36303:case 36311:case 36292:return oS}}function cS(s,e){s.uniform1fv(this.addr,e)}function hS(s,e){let t=Va(e,this.size,2);s.uniform2fv(this.addr,t)}function uS(s,e){let t=Va(e,this.size,3);s.uniform3fv(this.addr,t)}function dS(s,e){let t=Va(e,this.size,4);s.uniform4fv(this.addr,t)}function fS(s,e){let t=Va(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function pS(s,e){let t=Va(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function mS(s,e){let t=Va(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function gS(s,e){s.uniform1iv(this.addr,e)}function xS(s,e){s.uniform2iv(this.addr,e)}function _S(s,e){s.uniform3iv(this.addr,e)}function vS(s,e){s.uniform4iv(this.addr,e)}function yS(s,e){s.uniform1uiv(this.addr,e)}function MS(s,e){s.uniform2uiv(this.addr,e)}function SS(s,e){s.uniform3uiv(this.addr,e)}function bS(s,e){s.uniform4uiv(this.addr,e)}function wS(s,e,t){let n=this.cache,i=e.length,r=cd(t,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=hd(Qg):a=Kg;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function TS(s,e,t){let n=this.cache,i=e.length,r=cd(t,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||tx,r[a])}function AS(s,e,t){let n=this.cache,i=e.length,r=cd(t,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=hd(jg):a=nx;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function ES(s,e,t){let n=this.cache,i=e.length,r=cd(t,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||ex,r[a])}function CS(s){switch(s){case 5126:return cS;case 35664:return hS;case 35665:return uS;case 35666:return dS;case 35674:return fS;case 35675:return pS;case 35676:return mS;case 5124:case 35670:return gS;case 35667:case 35671:return xS;case 35668:case 35672:return _S;case 35669:case 35673:return vS;case 5125:return yS;case 36294:return MS;case 36295:return SS;case 36296:return bS;case 35678:case 36198:case 36298:case 36306:case 35682:return wS;case 35679:case 36299:case 36307:return TS;case 35680:case 36300:case 36308:case 36293:return AS;case 36289:case 36303:case 36311:case 36292:return ES}}var yp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=lS(t.type)}},Mp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=CS(t.type)}},Sp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},xp=/(\w+)(\])?(\[|\.)?/g;function Ug(s,e){s.seq.push(e),s.map[e.id]=e}function RS(s,e,t){let n=s.name,i=n.length;for(xp.lastIndex=0;;){let r=xp.exec(n),a=xp.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Ug(t,c===void 0?new yp(o,s,e):new Mp(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Sp(o),Ug(t,u)),t=u}}}var za=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);RS(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Fg(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var PS=37297,IS=0;function LS(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Og=new rt;function DS(s){pt._getMatrix(Og,pt.workingColorSpace,s);let e=`mat3( ${Og.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(s)){case ea:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return Re("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Bg(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+LS(s.getShaderSource(e),o)}else return r}function NS(s,e){let t=DS(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var US={[zu]:"Linear",[ku]:"Reinhard",[Gu]:"Cineon",[Vu]:"ACESFilmic",[Hu]:"AgX",[Wu]:"Neutral",[Pa]:"Custom"};function FS(s,e){let t=US[e];return t===void 0?(Re("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ad=new D;function OS(){pt.getLuminanceCoefficients(ad);let s=ad.x.toFixed(4),e=ad.y.toFixed(4),t=ad.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function BS(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gc).join(`
`)}function zS(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function kS(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function gc(s){return s!==""}function zg(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function kg(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var GS=/^[ \t]*#include +<([\w\d./]+)>/gm;function bp(s){return s.replace(GS,VS)}function VS(s,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return bp(t)}var HS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gg(s){return s.replace(HS,WS)}function WS(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Vg(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var XS={[As]:"SHADOWMAP_TYPE_PCF",[xr]:"SHADOWMAP_TYPE_VSM"};function qS(s){return XS[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var YS={[Di]:"ENVMAP_MODE_REFRACTION"};function ZS(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":YS[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var JS={[Ra]:"ENVMAP_BLENDING_MULTIPLY",[Vf]:"ENVMAP_BLENDING_MIX",[Hf]:"ENVMAP_BLENDING_ADD"};function $S(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":JS[s.combine]||"ENVMAP_BLENDING_NONE"}function KS(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=qS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ZS(t),u=$S(t),d=BS(t),f=zS(r),p=i.createProgram(),_,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(gc).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(gc).join(`
`),g.length>0&&(g+=`
`)):(_=[Vg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gc).join(`
`),g=[Vg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xi?"#define TONE_MAPPING":"",t.toneMapping!==xi?ot.tonemapping_pars_fragment:"",t.toneMapping!==xi?FS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,NS("linearToOutputTexel",t.outputColorSpace),OS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(gc).join(`
`)),a=bp(a),a=zg(a,t),a=kg(a,t),o=bp(o),o=zg(o,t),o=kg(o,t),a=Gg(a),o=Gg(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===nd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+_+a,M=m+g+o,y=Fg(i,i.VERTEX_SHADER,v),w=Fg(i,i.FRAGMENT_SHADER,M);i.attachShader(p,y),i.attachShader(p,w),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function b(T){if(s.debug.checkShaderErrors){let R=i.getProgramInfoLog(p)||"",N=i.getShaderInfoLog(y)||"",P=i.getShaderInfoLog(w)||"",L=R.trim(),k=N.trim(),q=P.trim(),V=!0,W=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,y,w);else{let X=Bg(i,y,"vertex"),K=Bg(i,w,"fragment");qe("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+X+`
`+K)}else L!==""?Re("WebGLProgram: Program Info Log:",L):(k===""||q==="")&&(W=!1);W&&(T.diagnostics={runnable:V,programLog:L,vertexShader:{log:k,prefix:_},fragmentShader:{log:q,prefix:g}})}i.deleteShader(y),i.deleteShader(w),x=new za(i,p),S=kS(i,p)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(p,PS)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=IS++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=w,this}var QS=0,wp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Tp(e),t.set(e,n)),n}},Tp=class{constructor(e){this.id=QS++,this.code=e,this.usedTimes=0}};function jS(s){return s===ts||s===Oa||s===Ba}function eb(s,e,t,n,i,r){let a=new js,o=new wp,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,A,T,R,N){let P=T.fog,L=R.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=e.get(x.envMap||k,q),W=d[x.type],X=n.precision;x.precision!==null&&(X=n.getMaxPrecision(x.precision),X!==x.precision&&Re("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let K=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ue=K!==void 0?K.length:0,ie=0;L.morphAttributes.position!==void 0&&(ie=1),L.morphAttributes.normal!==void 0&&(ie=2),L.morphAttributes.color!==void 0&&(ie=3);let Be,$,fe,Ee;if(W){let Ne=vi[W];Be=Ne.vertexShader,$=Ne.fragmentShader}else{Be=x.vertexShader,$=x.fragmentShader;let Ne=o.getVertexShaderStage(x),dt=o.getFragmentShaderStage(x);o.update(x,Ne,dt),fe=Ne.id,Ee=dt.id}let ze=s.getRenderTarget(),H=s.state.buffers.depth.getReversed(),oe=R.isInstancedMesh===!0,Me=R.isBatchedMesh===!0,Se=!!x.map,Ie=!!x.matcap,Ve=!!V,ne=Ve&&V.isPMREMTexture===!0,le=!!x.aoMap,ae=!!x.lightMap,we=!!x.bumpMap&&x.wireframe===!1,pe=!!x.normalMap,st=!!x.displacementMap,Xe=!!x.emissiveMap,lt=!!x.metalnessMap,ct=!!x.roughnessMap,gt=x.anisotropy>0,B=x.clearcoat>0,Gt=x.diffuseRoughness>0,ut=x.dispersion>0,vt=x.retroreflectivity>0,_e=x.iridescence>0,Pt=x.sheen>0,$e=x.transmission>0,et=gt&&!!x.anisotropyMap,I=B&&!!x.clearcoatMap,E=B&&!!x.clearcoatNormalMap,G=B&&!!x.clearcoatRoughnessMap,se=Gt&&!!x.diffuseRoughnessMap,Q=_e&&!!x.iridescenceMap,ge=_e&&!!x.iridescenceThicknessMap,be=Pt&&!!x.sheenColorMap,ee=Pt&&!!x.sheenRoughnessMap,te=!!x.specularMap,xe=!!x.specularColorMap,ke=!!x.specularIntensityMap,O=$e&&!!x.transmissionMap,j=$e&&!!x.thicknessMap,ce=!!x.gradientMap,me=!!x.alphaMap,Ce=x.alphaTest>0,De=!!x.alphaHash,nt=!!x.extensions,he=xi;x.toneMapped&&(ze===null||ze.isXRRenderTarget===!0)&&(he=s.toneMapping);let ht=ne?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ze={shaderID:W,shaderType:x.type,shaderName:x.name,vertexShader:Be,fragmentShader:$,defines:x.defines,customVertexShaderID:fe,customFragmentShaderID:Ee,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:Me,batchingColor:Me&&R._colorsTexture!==null,instancing:oe,instancingColor:oe&&R.instanceColor!==null,instancingMorph:oe&&R.morphTexture!==null,outputColorSpace:ze===null?s.outputColorSpace:ze.isXRRenderTarget===!0?ze.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Se,matcap:Ie,envMap:Ve,envMapMode:Ve&&V.mapping,envMapPMREM:ne,envMapMaxLod:ne?ht.length-1:null,envMapSize:ne?ht[0].width:null,aoMap:le,lightMap:ae,bumpMap:we,normalMap:pe,displacementMap:st,emissiveMap:Xe,normalMapObjectSpace:pe&&x.normalMapType===Jf,normalMapTangentSpace:pe&&x.normalMapType===Ui,packedNormalMap:pe&&x.normalMapType===Ui&&jS(x.normalMap.format),metalnessMap:lt,roughnessMap:ct,anisotropy:gt,anisotropyMap:et,clearcoat:B,clearcoatMap:I,clearcoatNormalMap:E,clearcoatRoughnessMap:G,diffuseRoughness:Gt,diffuseRoughnessMap:se,dispersion:ut,retroreflection:vt,iridescence:_e,iridescenceMap:Q,iridescenceThicknessMap:ge,sheen:Pt,sheenColorMap:be,sheenRoughnessMap:ee,specularMap:te,specularColorMap:xe,specularIntensityMap:ke,transmission:$e,transmissionMap:O,thicknessMap:j,gradientMap:ce,opaque:x.transparent===!1&&x.blending===_r&&x.alphaToCoverage===!1,alphaMap:me,alphaTest:Ce,alphaHash:De,combine:x.combine,mapUv:Se&&f(x.map.channel),aoMapUv:le&&f(x.aoMap.channel),lightMapUv:ae&&f(x.lightMap.channel),bumpMapUv:we&&f(x.bumpMap.channel),normalMapUv:pe&&f(x.normalMap.channel),displacementMapUv:st&&f(x.displacementMap.channel),emissiveMapUv:Xe&&f(x.emissiveMap.channel),metalnessMapUv:lt&&f(x.metalnessMap.channel),roughnessMapUv:ct&&f(x.roughnessMap.channel),anisotropyMapUv:et&&f(x.anisotropyMap.channel),clearcoatMapUv:I&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:be&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:ee&&f(x.sheenRoughnessMap.channel),specularMapUv:te&&f(x.specularMap.channel),specularColorMapUv:xe&&f(x.specularColorMap.channel),specularIntensityMapUv:ke&&f(x.specularIntensityMap.channel),transmissionMapUv:O&&f(x.transmissionMap.channel),thicknessMapUv:j&&f(x.thicknessMap.channel),alphaMapUv:me&&f(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(pe||gt),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!L.attributes.uv&&(Se||me),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&pe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:H,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:ie,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:he,decodeVideoTexture:Se&&x.map.isVideoTexture===!0&&pt.getTransfer(x.map.colorSpace)===St,decodeVideoTextureEmissive:Xe&&x.emissiveMap.isVideoTexture===!0&&pt.getTransfer(x.emissiveMap.colorSpace)===St,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===gi,flipSided:x.side===Mn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:nt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&x.extensions.multiDraw===!0||Me)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ze.vertexUv1s=l.has(1),Ze.vertexUv2s=l.has(2),Ze.vertexUv3s=l.has(3),l.clear(),Ze}function _(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let A in x.defines)S.push(A),S.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(g(S,x),m(S,x)),S.push(x.customProgramCacheKey),S.join()}function g(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function m(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let S=d[x.type],A;if(S){let T=vi[S];A=lp.clone(T.uniforms)}else A=x.uniforms;return A}function M(x,S){let A=h.get(S);return A!==void 0?++A.usedTimes:(A=new KS(s,S,x,i),c.push(A),h.set(S,A)),A}function y(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:b}}function tb(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function nb(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Hg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Wg(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,_,g,m){let v=s[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:m},s[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=a(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=g,v.group=m),e++,v}function l(d,f,p,_,g,m,v){v.reversedDepth===!0&&(g=-g);let M=o(d,f,p,_,g,m);p.transmission>0?n.push(M):p.transparent===!0?i.push(M):t.push(M)}function c(d,f,p,_,g,m){let v=o(d,f,p,_,g,m);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||nb),n.length>1&&n.sort(f||Hg),i.length>1&&i.sort(f||Hg)}function u(){for(let d=e,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function ib(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Wg,s.set(n,[a])):i>=r.length?(a=new Wg,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function sb(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Pe};break;case"SpotLight":t={position:new D,direction:new D,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new D,halfWidth:new D,halfHeight:new D};break}return s[e.id]=t,t}}}function rb(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var ab=0;function ob(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function lb(s){let e=new sb,t=rb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new D,r=new je,a=new je;function o(c){let h=0,u=0,d=0,f=0,p=0,_=0,g=0,m=0,v=0,M=0,y=0,w=0,b=0,x=0,S=0,A=0;c.sort(ob);for(let R=0,N=c.length;R<N;R++){let P=c[R],L=P.color,k=P.intensity,q=P.distance,V=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ts?V=P.shadow.map.texture:V=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=L.r*k,u+=L.g*k,d+=L.b*k;else if(P.isSunLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,K=t.get(P);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=K,n.sunShadowMap[p]=V;let ue=X.getViewportCount();for(let ie=0;ie<ue;ie++)n.sunShadowMatrix[_+ie]=X.getMatrix(ie),n.sunShadowCascade[_+ie]=X._cascadeData[ie];_+=ue,p++}n.sun[f]=W,f++}else if(P.isDirectionalLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,K=t.get(P);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,n.directionalShadow[g]=K,n.directionalShadowMap[g]=V,n.directionalShadowMatrix[g]=P.shadow.matrix,w++}n.directional[g]=W,g++}else if(P.isSpotLight){let W=e.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(L).multiplyScalar(k),W.distance=q,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,n.spot[v]=W;let X=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,X.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[v]=X.matrix,P.castShadow){let K=t.get(P);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,n.spotShadow[v]=K,n.spotShadowMap[v]=V,x++}v++}else if(P.isRectAreaLight){let W=e.get(P);W.color.copy(L).multiplyScalar(k),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),n.rectArea[M]=W,M++}else if(P.isPointLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let X=P.shadow,K=t.get(P);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,K.shadowCameraNear=X.camera.near,K.shadowCameraFar=X.camera.far,n.pointShadow[m]=K,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=P.shadow.matrix,b++}n.point[m]=W,m++}else if(P.isHemisphereLight){let W=e.get(P);W.skyColor.copy(P.color).multiplyScalar(k),W.groundColor.copy(P.groundColor).multiplyScalar(k),n.hemi[y]=W,y++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let T=n.hash;(T.sunLength!==f||T.directionalLength!==g||T.pointLength!==m||T.spotLength!==v||T.rectAreaLength!==M||T.hemiLength!==y||T.numSunShadows!==p||T.numDirectionalShadows!==w||T.numPointShadows!==b||T.numSpotShadows!==x||T.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=g,n.spot.length=v,n.rectArea.length=M,n.point.length=m,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-A,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=A,T.sunLength=f,T.directionalLength=g,T.pointLength=m,T.spotLength=v,T.rectAreaLength=M,T.hemiLength=y,T.numSunShadows=p,T.numDirectionalShadows=w,T.numPointShadows=b,T.numSpotShadows=x,T.numSpotMaps=S,n.version=ab++)}function l(c,h){let u=0,d=0,f=0,p=0,_=0,g=0,m=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let y=c[v];if(y.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(m),d++}else if(y.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Xg(s){let e=new lb(s),t=[],n=[],i=[];function r(u){h.camera=u,t.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function cb(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Xg(s),e.set(i,[o])):r>=a.length?(o=new Xg(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var hb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ub=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,db=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],fb=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],qg=new je,mc=new D,_p=new D;function pb(s,e,t){let n=new Ci,i=new re,r=new re,a=new xt,o=new ya,l=new Ma,c={},h=t.maxTextureSize,u={[mi]:Mn,[Mn]:mi,[gi]:gi},d=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:hb,fragmentShader:ub}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new at;p.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Lt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=As;let m=this.type;this.render=function(b,x,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===bf&&(Re("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=As);let A=s.getRenderTarget(),T=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),N=s.state;N.setBlending(Es),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let P=m!==this.type;P&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(k=>k.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,k=b.length;L<k;L++){let q=b[L],V=q.shadow;if(V===void 0){Re("WebGLShadowMap:",q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);let W=V.getFrameExtents();i.multiply(W),r.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/W.x),i.x=r.x*W.x,V.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/W.y),i.y=r.y*W.y,V.mapSize.y=r.y));let X=s.state.buffers.depth.getReversed();if(V.camera._reversedDepth=X,V.map===null||P===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===xr){if(q.isPointLight){Re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new on(i.x,i.y,{format:ts,type:On,minFilter:Ut,magFilter:Ut,generateMipmaps:!1}),V.map.texture.name=q.name+".shadowMap",V.map.depthTexture=new Ri(i.x,i.y,dn),V.map.depthTexture.name=q.name+".shadowMapDepth",V.map.depthTexture.format=hi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ct,V.map.depthTexture.magFilter=Ct}else q.isPointLight?(V.map=new ka(i.x),V.map.depthTexture=new ca(i.x,Xn)):(V.map=new on(i.x,i.y),V.map.depthTexture=new Ri(i.x,i.y,Xn)),V.map.depthTexture.name=q.name+".shadowMap",V.map.depthTexture.format=hi,this.type===As?(V.map.depthTexture.compareFunction=X?ed:ju,V.map.depthTexture.minFilter=Ut,V.map.depthTexture.magFilter=Ut):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ct,V.map.depthTexture.magFilter=Ct);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==i.x||V.map.height!==i.y)&&V.map.setSize(i.x,i.y);let K=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();q.isPointLight!==!0&&V.updateMatrices(q,S);let ue=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:S.layers;for(let ie=0;ie<K;ie++){let Be=V.getCamera(ie);if(q.isPointLight){let $=V.camera,fe=V.matrix,Ee=q.distance||$.far;Ee!==$.far&&($.far=Ee,$.updateProjectionMatrix()),mc.setFromMatrixPosition(q.matrixWorld),$.position.copy(mc),_p.copy($.position),_p.add(db[ie]),$.up.copy(fb[ie]),$.lookAt(_p),$.updateMatrixWorld(),fe.makeTranslation(-mc.x,-mc.y,-mc.z),qg.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),V._frustum.setFromProjectionMatrix(qg,$.coordinateSystem,$.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)s.setRenderTarget(V.map,ie),s.clear();else{ie===0&&(s.setRenderTarget(V.map),s.clear());let $=V.getViewport(ie);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),N.viewport(a)}n=V.getFrustum(ie),y(x,S,Be,q,ue,this.type)}V.isPointLightShadow!==!0&&this.type===xr&&v(V,S),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(A,T,R)};function v(b,x){let S=e.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new on(i.x,i.y,{format:ts,type:On}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(x,null,S,d,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(x,null,S,f,_,null)}function M(b,x,S,A){let T=null,R=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)T=R;else if(T=S.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=T.uuid,P=x.uuid,L=c[N];L===void 0&&(L={},c[N]=L);let k=L[P];k===void 0&&(k=T.clone(),L[P]=k,x.addEventListener("dispose",w)),T=k}if(T.visible=x.visible,T.wireframe=x.wireframe,A===xr?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:u[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let N=s.properties.get(T);N.light=S}return T}function y(b,x,S,A,T,R){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&R===xr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let L=e.update(b),k=b.material;if(Array.isArray(k)){let q=L.groups;for(let V=0,W=q.length;V<W;V++){let X=q[V],K=k[X.materialIndex];if(K&&K.visible){let ue=M(b,K,A,R);b.onBeforeShadow(s,b,x,S,L,ue,X),s.renderBufferDirect(S,null,L,ue,b,X),b.onAfterShadow(s,b,x,S,L,ue,X)}}}else if(k.visible){let q=M(b,k,A,R);b.onBeforeShadow(s,b,x,S,L,q,null),s.renderBufferDirect(S,null,L,q,b,null),b.onAfterShadow(s,b,x,S,L,q,null)}}let P=b.children;for(let L=0,k=P.length;L<k;L++)y(P[L],x,S,A,T,R)}function w(b){b.target.removeEventListener("dispose",w);for(let S in c){let A=c[S],T=b.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}function mb(s,e){function t(){let O=!1,j=new xt,ce=null,me=new xt(0,0,0,0);return{setMask:function(Ce){ce!==Ce&&!O&&(s.colorMask(Ce,Ce,Ce,Ce),ce=Ce)},setLocked:function(Ce){O=Ce},setClear:function(Ce,De,nt,he,ht){ht===!0&&(Ce*=he,De*=he,nt*=he),j.set(Ce,De,nt,he),me.equals(j)===!1&&(s.clearColor(Ce,De,nt,he),me.copy(j))},reset:function(){O=!1,ce=null,me.set(-1,0,0,0)}}}function n(){let O=!1,j=!1,ce=null,me=null,Ce=null;return{setReversed:function(De){if(j!==De){let nt=e.get("EXT_clip_control");De?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT),j=De;let he=Ce;Ce=null,this.setClear(he)}},getReversed:function(){return j},setTest:function(De){De?H(s.DEPTH_TEST):oe(s.DEPTH_TEST)},setMask:function(De){ce!==De&&!O&&(s.depthMask(De),ce=De)},setFunc:function(De){if(j&&(De=pg[De]),me!==De){switch(De){case xo:s.depthFunc(s.NEVER);break;case _o:s.depthFunc(s.ALWAYS);break;case vo:s.depthFunc(s.LESS);break;case Js:s.depthFunc(s.LEQUAL);break;case yo:s.depthFunc(s.EQUAL);break;case Mo:s.depthFunc(s.GEQUAL);break;case So:s.depthFunc(s.GREATER);break;case bo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}me=De}},setLocked:function(De){O=De},setClear:function(De){Ce!==De&&(Ce=De,j&&(De=1-De),s.clearDepth(De))},reset:function(){O=!1,ce=null,me=null,Ce=null,j=!1}}}function i(){let O=!1,j=null,ce=null,me=null,Ce=null,De=null,nt=null,he=null,ht=null;return{setTest:function(Ze){O||(Ze?H(s.STENCIL_TEST):oe(s.STENCIL_TEST))},setMask:function(Ze){j!==Ze&&!O&&(s.stencilMask(Ze),j=Ze)},setFunc:function(Ze,Ne,dt){(ce!==Ze||me!==Ne||Ce!==dt)&&(s.stencilFunc(Ze,Ne,dt),ce=Ze,me=Ne,Ce=dt)},setOp:function(Ze,Ne,dt){(De!==Ze||nt!==Ne||he!==dt)&&(s.stencilOp(Ze,Ne,dt),De=Ze,nt=Ne,he=dt)},setLocked:function(Ze){O=Ze},setClear:function(Ze){ht!==Ze&&(s.clearStencil(Ze),ht=Ze)},reset:function(){O=!1,j=null,ce=null,me=null,Ce=null,De=null,nt=null,he=null,ht=null}}}let r=new t,a=new n,o=new i,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],_=null,g=!1,m=null,v=null,M=null,y=null,w=null,b=null,x=null,S=new Pe(0,0,0),A=0,T=!1,R=null,N=null,P=null,L=null,k=null,q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,W=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=W>=1):X.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=W>=2);let K=null,ue={},ie=s.getParameter(s.SCISSOR_BOX),Be=s.getParameter(s.VIEWPORT),$=new xt().fromArray(ie),fe=new xt().fromArray(Be);function Ee(O,j,ce,me){let Ce=new Uint8Array(4),De=s.createTexture();s.bindTexture(O,De),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let nt=0;nt<ce;nt++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(j,0,s.RGBA,1,1,me,0,s.RGBA,s.UNSIGNED_BYTE,Ce):s.texImage2D(j+nt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ce);return De}let ze={};ze[s.TEXTURE_2D]=Ee(s.TEXTURE_2D,s.TEXTURE_2D,1),ze[s.TEXTURE_CUBE_MAP]=Ee(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ze[s.TEXTURE_2D_ARRAY]=Ee(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ze[s.TEXTURE_3D]=Ee(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),H(s.DEPTH_TEST),a.setFunc(Js),pe(!1),st(Nu),H(s.CULL_FACE),ae(Es);function H(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function oe(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function Me(O,j){return O===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===j&&d[s.READ_FRAMEBUFFER]===j?!1:(s.bindFramebuffer(s.FRAMEBUFFER,j),d[s.DRAW_FRAMEBUFFER]=j,d[s.READ_FRAMEBUFFER]=j,!0):d[O]===j?!1:(s.bindFramebuffer(O,j),d[O]=j,!0)}function Se(O){return O===s.FRAMEBUFFER&&(O=s.DRAW_FRAMEBUFFER),d[O]||null}function Ie(O,j){let ce=p,me=!1;if(O){ce=f.get(j),ce===void 0&&(ce=[],f.set(j,ce));let Ce=O.textures;if(ce.length!==Ce.length||ce[0]!==s.COLOR_ATTACHMENT0){for(let De=0,nt=Ce.length;De<nt;De++)ce[De]=s.COLOR_ATTACHMENT0+De;ce.length=Ce.length,me=!0}}else ce[0]!==s.BACK&&(ce[0]=s.BACK,me=!0);me&&s.drawBuffers(ce)}function Ve(O){return _!==O?(s.useProgram(O),_=O,!0):!1}let ne={[Cs]:s.FUNC_ADD,[Tf]:s.FUNC_SUBTRACT,[Af]:s.FUNC_REVERSE_SUBTRACT};ne[Ef]=s.MIN,ne[Cf]=s.MAX;let le={[Rf]:s.ZERO,[Pf]:s.ONE,[If]:s.SRC_COLOR,[Ou]:s.SRC_ALPHA,[Of]:s.SRC_ALPHA_SATURATE,[Uf]:s.DST_COLOR,[Df]:s.DST_ALPHA,[Lf]:s.ONE_MINUS_SRC_COLOR,[Bu]:s.ONE_MINUS_SRC_ALPHA,[Ff]:s.ONE_MINUS_DST_COLOR,[Nf]:s.ONE_MINUS_DST_ALPHA,[Bf]:s.CONSTANT_COLOR,[zf]:s.ONE_MINUS_CONSTANT_COLOR,[kf]:s.CONSTANT_ALPHA,[Gf]:s.ONE_MINUS_CONSTANT_ALPHA};function ae(O,j,ce,me,Ce,De,nt,he,ht,Ze){if(O===Es){g===!0&&(oe(s.BLEND),g=!1);return}if(g===!1&&(H(s.BLEND),g=!0),O!==wf){if(O!==m||Ze!==T){if((v!==Cs||w!==Cs)&&(s.blendEquation(s.FUNC_ADD),v=Cs,w=Cs),Ze)switch(O){case _r:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case vr:s.blendFunc(s.ONE,s.ONE);break;case Uu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Fu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:qe("WebGLState: Invalid blending: ",O);break}else switch(O){case _r:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case vr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Uu:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fu:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",O);break}M=null,y=null,b=null,x=null,S.set(0,0,0),A=0,m=O,T=Ze}return}Ce=Ce||j,De=De||ce,nt=nt||me,(j!==v||Ce!==w)&&(s.blendEquationSeparate(ne[j],ne[Ce]),v=j,w=Ce),(ce!==M||me!==y||De!==b||nt!==x)&&(s.blendFuncSeparate(le[ce],le[me],le[De],le[nt]),M=ce,y=me,b=De,x=nt),(he.equals(S)===!1||ht!==A)&&(s.blendColor(he.r,he.g,he.b,ht),S.copy(he),A=ht),m=O,T=!1}function we(O,j){O.side===gi?oe(s.CULL_FACE):H(s.CULL_FACE);let ce=O.side===Mn;j&&(ce=!ce),pe(ce),O.blending===_r&&O.transparent===!1?ae(Es):ae(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let me=O.stencilWrite;o.setTest(me),me&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),lt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?H(s.SAMPLE_ALPHA_TO_COVERAGE):oe(s.SAMPLE_ALPHA_TO_COVERAGE)}function pe(O){R!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),R=O)}function st(O){O!==Mf?(H(s.CULL_FACE),O!==N&&(O===Nu?s.cullFace(s.BACK):O===Sf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):oe(s.CULL_FACE),N=O}function Xe(O){O!==P&&(V&&s.lineWidth(O),P=O)}function lt(O,j,ce){O?(H(s.POLYGON_OFFSET_FILL),(L!==j||k!==ce)&&(L=j,k=ce,a.getReversed()&&(j=-j,ce=-ce),s.polygonOffset(j,ce))):oe(s.POLYGON_OFFSET_FILL)}function ct(O){O?H(s.SCISSOR_TEST):oe(s.SCISSOR_TEST)}function gt(O){O===void 0&&(O=s.TEXTURE0+q-1),K!==O&&(s.activeTexture(O),K=O)}function B(O,j,ce){ce===void 0&&(K===null?ce=s.TEXTURE0+q-1:ce=K);let me=ue[ce];me===void 0&&(me={type:void 0,texture:void 0},ue[ce]=me),(me.type!==O||me.texture!==j)&&(K!==ce&&(s.activeTexture(ce),K=ce),s.bindTexture(O,j||ze[O]),me.type=O,me.texture=j)}function Gt(){let O=ue[K];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ut(){try{s.compressedTexImage2D(...arguments)}catch(O){qe("WebGLState:",O)}}function vt(){try{s.compressedTexImage3D(...arguments)}catch(O){qe("WebGLState:",O)}}function _e(){try{s.texSubImage2D(...arguments)}catch(O){qe("WebGLState:",O)}}function Pt(){try{s.texSubImage3D(...arguments)}catch(O){qe("WebGLState:",O)}}function $e(){try{s.compressedTexSubImage2D(...arguments)}catch(O){qe("WebGLState:",O)}}function et(){try{s.compressedTexSubImage3D(...arguments)}catch(O){qe("WebGLState:",O)}}function I(){try{s.texStorage2D(...arguments)}catch(O){qe("WebGLState:",O)}}function E(){try{s.texStorage3D(...arguments)}catch(O){qe("WebGLState:",O)}}function G(){try{s.texImage2D(...arguments)}catch(O){qe("WebGLState:",O)}}function se(){try{s.texImage3D(...arguments)}catch(O){qe("WebGLState:",O)}}function Q(O){return u[O]!==void 0?u[O]:s.getParameter(O)}function ge(O,j){u[O]!==j&&(s.pixelStorei(O,j),u[O]=j)}function be(O){$.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),$.copy(O))}function ee(O){fe.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),fe.copy(O))}function te(O,j){let ce=c.get(j);ce===void 0&&(ce=new WeakMap,c.set(j,ce));let me=ce.get(O);me===void 0&&(me=s.getUniformBlockIndex(j,O.name),s.uniformBlockBinding(j,me,me),ce.set(O,me))}function xe(O,j,ce){let Ce=c.get(j).get(O);l[Ce]!==ce&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ce,ce),l[Ce]=ce)}function ke(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,ue={},d={},l={},f=new WeakMap,p=[],_=null,g=!1,m=null,v=null,M=null,y=null,w=null,b=null,x=null,S=new Pe(0,0,0),A=0,T=!1,R=null,N=null,P=null,L=null,k=null,$.set(0,0,s.canvas.width,s.canvas.height),fe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:H,disable:oe,bindFramebuffer:Me,getBoundFramebuffer:Se,drawBuffers:Ie,useProgram:Ve,setBlending:ae,setMaterial:we,setFlipSided:pe,setCullFace:st,setLineWidth:Xe,setPolygonOffset:lt,setScissorTest:ct,activeTexture:gt,bindTexture:B,unbindTexture:Gt,compressedTexImage2D:ut,compressedTexImage3D:vt,texImage2D:G,texImage3D:se,pixelStorei:ge,getParameter:Q,updateUBOMapping:te,uniformBlockBinding:xe,texStorage2D:I,texStorage3D:E,texSubImage2D:_e,texSubImage3D:Pt,compressedTexSubImage2D:$e,compressedTexSubImage3D:et,scissor:be,viewport:ee,reset:ke}}function gb(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new re,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,_=new FinalizationRegistry(I=>p.delete(I)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,E){return g?new OffscreenCanvas(I,E):ta("canvas")}function v(I,E,G){let se=1,Q=et(I);if((Q.width>G||Q.height>G)&&(se=G/Math.max(Q.width,Q.height)),se<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ge=Math.floor(se*Q.width),be=Math.floor(se*Q.height);d===void 0&&(d=m(ge,be));let ee=E?m(ge,be):d;return ee.width=ge,ee.height=be,ee.getContext("2d").drawImage(I,0,0,ge,be),Re("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ge+"x"+be+")."),ee}else return"data"in I&&Re("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),I;return I}function M(I){return I.type===dn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function y(I){s.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(I,E,G,se,Q,ge=!1){if(I!==null){if(s[I]!==void 0)return s[I];Re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let be;se&&(be=e.get("EXT_texture_norm16"),be||Re("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=E;if(E===s.RED&&(G===s.FLOAT&&(ee=s.R32F),G===s.HALF_FLOAT&&(ee=s.R16F),G===s.UNSIGNED_BYTE&&(ee=s.R8),G===s.UNSIGNED_SHORT&&be&&(ee=be.R16_EXT),G===s.SHORT&&be&&(ee=be.R16_SNORM_EXT)),E===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(ee=s.R8UI),G===s.UNSIGNED_SHORT&&(ee=s.R16UI),G===s.UNSIGNED_INT&&(ee=s.R32UI),G===s.BYTE&&(ee=s.R8I),G===s.SHORT&&(ee=s.R16I),G===s.INT&&(ee=s.R32I)),E===s.RG&&(G===s.FLOAT&&(ee=s.RG32F),G===s.HALF_FLOAT&&(ee=s.RG16F),G===s.UNSIGNED_BYTE&&(ee=s.RG8),G===s.UNSIGNED_SHORT&&be&&(ee=be.RG16_EXT),G===s.SHORT&&be&&(ee=be.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(ee=s.RG8UI),G===s.UNSIGNED_SHORT&&(ee=s.RG16UI),G===s.UNSIGNED_INT&&(ee=s.RG32UI),G===s.BYTE&&(ee=s.RG8I),G===s.SHORT&&(ee=s.RG16I),G===s.INT&&(ee=s.RG32I)),E===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(ee=s.RGB8UI),G===s.UNSIGNED_SHORT&&(ee=s.RGB16UI),G===s.UNSIGNED_INT&&(ee=s.RGB32UI),G===s.BYTE&&(ee=s.RGB8I),G===s.SHORT&&(ee=s.RGB16I),G===s.INT&&(ee=s.RGB32I)),E===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(ee=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(ee=s.RGBA16UI),G===s.UNSIGNED_INT&&(ee=s.RGBA32UI),G===s.BYTE&&(ee=s.RGBA8I),G===s.SHORT&&(ee=s.RGBA16I),G===s.INT&&(ee=s.RGBA32I)),E===s.RGB&&(G===s.UNSIGNED_SHORT&&be&&(ee=be.RGB16_EXT),G===s.SHORT&&be&&(ee=be.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&(ee=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(ee=s.R11F_G11F_B10F)),E===s.RGBA){let te=ge?ea:pt.getTransfer(Q);G===s.FLOAT&&(ee=s.RGBA32F),G===s.HALF_FLOAT&&(ee=s.RGBA16F),G===s.UNSIGNED_BYTE&&(ee=te===St?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&be&&(ee=be.RGBA16_EXT),G===s.SHORT&&be&&(ee=be.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&(ee=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(ee=s.RGB5_A1)}return(ee===s.R16F||ee===s.R32F||ee===s.RG16F||ee===s.RG32F||ee===s.RGBA16F||ee===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function x(I,E){let G;return I?E===null||E===Xn||E===Rs?G=s.DEPTH24_STENCIL8:E===dn?G=s.DEPTH32F_STENCIL8:E===Sr&&(G=s.DEPTH24_STENCIL8,Re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Xn||E===Rs?G=s.DEPTH_COMPONENT24:E===dn?G=s.DEPTH_COMPONENT32F:E===Sr&&(G=s.DEPTH_COMPONENT16),G}function S(I,E){return M(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ct&&I.minFilter!==Ut?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function A(I){let E=new WeakRef(I);n.get(I).__ref=E,p.add(E),_.register(I,E,E)}function T(I){let E=n.get(I).__ref;E!==void 0&&(p.delete(E),_.unregister(E))}function R(I){P(I.target)}function N(I){L(I.target)}function P(I){I.removeEventListener("dispose",R),T(I),q(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function L(I){I.removeEventListener("dispose",N),T(I),W(I)}function k(){for(let I of p){let E=I.deref();E!==void 0&&(E.isRenderTarget===!0?L(E):P(E))}p.clear(),u.clear()}function q(I){let E=n.get(I);if(E.__webglInit===void 0)return;let G=I.source,se=f.get(G);if(se){let Q=se[E.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&V(I),Object.keys(se).length===0&&f.delete(G)}n.remove(I)}function V(I){let E=n.get(I);s.deleteTexture(E.__webglTexture);let G=I.source,se=f.get(G);delete se[E.__cacheKey],a.memory.textures--}function W(I){let E=n.get(I);E.__depthDisposeCallback&&E.__depthDisposeCallback();let G=I.depthTexture;if(G&&G.renderTarget===I&&P(G),I.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(E.__webglFramebuffer[Q]))for(let ge=0;ge<E.__webglFramebuffer[Q].length;ge++)s.deleteFramebuffer(E.__webglFramebuffer[Q][ge]);else s.deleteFramebuffer(E.__webglFramebuffer[Q]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[Q])}else{if(Array.isArray(E.__webglFramebuffer))for(let Q=0;Q<E.__webglFramebuffer.length;Q++)s.deleteFramebuffer(E.__webglFramebuffer[Q]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Q=0;Q<E.__webglColorRenderbuffer.length;Q++)E.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[Q]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let se=I.textures;for(let Q=0,ge=se.length;Q<ge;Q++){let be=n.get(se[Q]);be.__webglTexture&&(s.deleteTexture(be.__webglTexture),a.memory.textures--),n.remove(se[Q])}n.remove(I)}let X=0;function K(){X=0}function ue(){return X}function ie(I){X=I}function Be(){let I=X;return I>=i.maxTextures&&Re("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+i.maxTextures),X+=1,I}function $(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.mipmapsAutoUpdate),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function fe(I,E){let G=n.get(I);if(I.isVideoTexture&&Pt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let se=I.image;if(se===null)Re("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Re("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(G,I,E);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+E)}function Ee(I,E){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){ae(G,I,E);return}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+E)}function ze(I,E){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){ae(G,I,E);return}t.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+E)}function H(I,E){let G=n.get(I);if(I.version>0&&G.__version!==I.version){we(G,I,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+E)}let oe={[Jr]:s.REPEAT,[Tn]:s.CLAMP_TO_EDGE,[$r]:s.MIRRORED_REPEAT},Me={[Ct]:s.NEAREST,[Ia]:s.NEAREST_MIPMAP_NEAREST,[Rl]:s.NEAREST_MIPMAP_LINEAR,[Ut]:s.LINEAR,[Xu]:s.LINEAR_MIPMAP_NEAREST,[Ni]:s.LINEAR_MIPMAP_LINEAR},Se={[Kf]:s.NEVER,[td]:s.ALWAYS,[Qf]:s.LESS,[ju]:s.LEQUAL,[jf]:s.EQUAL,[ed]:s.GEQUAL,[ep]:s.GREATER,[tp]:s.NOTEQUAL};function Ie(I,E){let G=E.magFilter,se=E.minFilter;if(E.type===dn&&E.format!==hi&&E.format!==_i&&e.has("OES_texture_float_linear")===!1&&((G!==Ct||se!==Ct&&se!==Ia)&&un("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Ct,se=se!==Ct&&se!==Ut&&E.mipmaps.length>0?Ia:Ct),s.texParameteri(I,s.TEXTURE_WRAP_S,oe[E.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,oe[E.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,oe[E.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,Me[G]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,Me[se]),E.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,Se[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ct||E.minFilter!==Rl&&E.minFilter!==Ni||E.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Ve(I,E){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",R),A(E));let se=E.source,Q=f.get(se);Q===void 0&&(Q={},f.set(se,Q));let ge=$(E);if(ge!==I.__cacheKey){Q[ge]===void 0&&(Q[ge]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),Q[ge].usedTimes++;let be=Q[I.__cacheKey];be!==void 0&&(Q[I.__cacheKey].usedTimes--,be.usedTimes===0&&V(E)),I.__cacheKey=ge,I.__webglTexture=Q[ge].texture}return G}function ne(I,E,G){return Math.floor(Math.floor(I/G)/E)}function le(I,E,G,se){let ge=I.updateRanges;if(ge.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,G,se,E.data);else{ge.sort((ke,O)=>ke.start-O.start);let be=0;for(let ke=1;ke<ge.length;ke++){let O=ge[be],j=ge[ke],ce=O.start+O.count,me=ne(j.start,E.width,4),Ce=ne(O.start,E.width,4);j.start<=ce+1&&me===Ce&&ne(j.start+j.count-1,E.width,4)===me?O.count=Math.max(O.count,j.start+j.count-O.start):(++be,ge[be]=j)}ge.length=be+1;let ee=t.getParameter(s.UNPACK_ROW_LENGTH),te=t.getParameter(s.UNPACK_SKIP_PIXELS),xe=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let ke=0,O=ge.length;ke<O;ke++){let j=ge[ke],ce=Math.floor(j.start/4),me=Math.ceil(j.count/4),Ce=ce%E.width,De=Math.floor(ce/E.width),nt=me,he=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(s.UNPACK_SKIP_ROWS,De),t.texSubImage2D(s.TEXTURE_2D,0,Ce,De,nt,he,G,se,E.data)}I.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ee),t.pixelStorei(s.UNPACK_SKIP_PIXELS,te),t.pixelStorei(s.UNPACK_SKIP_ROWS,xe)}}function ae(I,E,G){let se=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(se=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(se=s.TEXTURE_3D);let Q=Ve(I,E),ge=E.source;t.bindTexture(se,I.__webglTexture,s.TEXTURE0+G);let be=n.get(ge);if(ge.version!==be.__version||Q===!0){if(t.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let he=pt.getPrimaries(pt.workingColorSpace),ht=E.colorSpace===Fi?null:pt.getPrimaries(E.colorSpace),Ze=E.colorSpace===Fi||he===ht?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze)}t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let te=v(E.image,!1,i.maxTextureSize);te=$e(E,te);let xe=r.convert(E.format,E.colorSpace),ke=r.convert(E.type),O=b(E.internalFormat,xe,ke,E.normalized,E.colorSpace,E.isVideoTexture);Ie(se,E);let j,ce=E.mipmaps,me=E.isVideoTexture!==!0,Ce=be.__version===void 0||Q===!0,De=ge.dataReady,nt=S(E,te);if(E.isDepthTexture)O=x(E.format===_i,E.type),Ce&&(me?t.texStorage2D(s.TEXTURE_2D,1,O,te.width,te.height):t.texImage2D(s.TEXTURE_2D,0,O,te.width,te.height,0,xe,ke,null));else if(E.isDataTexture)if(ce.length>0){me&&Ce&&t.texStorage2D(s.TEXTURE_2D,nt,O,ce[0].width,ce[0].height);for(let he=0,ht=ce.length;he<ht;he++)j=ce[he],me?De&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,j.width,j.height,xe,ke,j.data):t.texImage2D(s.TEXTURE_2D,he,O,j.width,j.height,0,xe,ke,j.data);E.generateMipmaps=!1}else me?(Ce&&t.texStorage2D(s.TEXTURE_2D,nt,O,te.width,te.height),De&&le(E,te,xe,ke)):t.texImage2D(s.TEXTURE_2D,0,O,te.width,te.height,0,xe,ke,te.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){me&&Ce&&t.texStorage3D(s.TEXTURE_2D_ARRAY,nt,O,ce[0].width,ce[0].height,te.depth);for(let he=0,ht=ce.length;he<ht;he++)if(j=ce[he],E.format!==En)if(xe!==null)if(me){if(De)if(E.layerUpdates.size>0){let Ze=sd(j.width,j.height,E.format,E.type);for(let Ne of E.layerUpdates){let dt=j.data.subarray(Ne*Ze/j.data.BYTES_PER_ELEMENT,(Ne+1)*Ze/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,Ne,j.width,j.height,1,xe,dt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,j.width,j.height,te.depth,xe,j.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,he,O,j.width,j.height,te.depth,0,j.data,0,0);else Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?De&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,j.width,j.height,te.depth,xe,ke,j.data):t.texImage3D(s.TEXTURE_2D_ARRAY,he,O,j.width,j.height,te.depth,0,xe,ke,j.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{me&&Ce&&t.texStorage2D(s.TEXTURE_2D,nt,O,ce[0].width,ce[0].height);for(let he=0,ht=ce.length;he<ht;he++)j=ce[he],E.format!==En?xe!==null?me?De&&t.compressedTexSubImage2D(s.TEXTURE_2D,he,0,0,j.width,j.height,xe,j.data):t.compressedTexImage2D(s.TEXTURE_2D,he,O,j.width,j.height,0,j.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?De&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,j.width,j.height,xe,ke,j.data):t.texImage2D(s.TEXTURE_2D,he,O,j.width,j.height,0,xe,ke,j.data)}else if(E.isDataArrayTexture)if(me){if(Ce&&t.texStorage3D(s.TEXTURE_2D_ARRAY,nt,O,te.width,te.height,te.depth),De)if(E.layerUpdates.size>0){let he=sd(te.width,te.height,E.format,E.type);for(let ht of E.layerUpdates){let Ze=te.data.subarray(ht*he/te.data.BYTES_PER_ELEMENT,(ht+1)*he/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ht,te.width,te.height,1,xe,ke,Ze)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,xe,ke,te.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,O,te.width,te.height,te.depth,0,xe,ke,te.data);else if(E.isData3DTexture)me?(Ce&&t.texStorage3D(s.TEXTURE_3D,nt,O,te.width,te.height,te.depth),De&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,xe,ke,te.data)):t.texImage3D(s.TEXTURE_3D,0,O,te.width,te.height,te.depth,0,xe,ke,te.data);else if(E.isFramebufferTexture){if(Ce)if(me)t.texStorage2D(s.TEXTURE_2D,nt,O,te.width,te.height);else{let he=te.width,ht=te.height;for(let Ze=0;Ze<nt;Ze++)t.texImage2D(s.TEXTURE_2D,Ze,O,he,ht,0,xe,ke,null),he>>=1,ht>>=1}}else if(E.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let he=s.canvas;if(he.getAttribute("content")!=="drawable"&&he.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==he){he.appendChild(te),u.add(E),he.onpaint=dt=>{let $t=dt.changedElements;for(let ti of u)$t.includes(ti.image)&&(ti.needsUpdate=!0)},he.requestPaint();return}let ht;try{ht=he.getElementImageDefaultSize(te)}catch(dt){if(dt.name!=="InvalidStateError")throw dt;he.requestPaint();return}let Ze=Math.ceil(ht.width),Ne=Math.ceil(ht.height);if(Ze===0||Ne===0)return;(Ce||I.__width!==Ze||I.__height!==Ne)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ze,Ne,0,s.RGBA,s.UNSIGNED_BYTE,null),I.__width=Ze,I.__height=Ne),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,te,{width:Ze,height:Ne}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ce.length>0){if(me&&Ce){let he=et(ce[0]);t.texStorage2D(s.TEXTURE_2D,nt,O,he.width,he.height)}for(let he=0,ht=ce.length;he<ht;he++)j=ce[he],me?De&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,xe,ke,j):t.texImage2D(s.TEXTURE_2D,he,O,xe,ke,j);E.generateMipmaps=!1}else if(me){if(Ce){let he=et(te);t.texStorage2D(s.TEXTURE_2D,nt,O,he.width,he.height)}De&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,xe,ke,te)}else t.texImage2D(s.TEXTURE_2D,0,O,xe,ke,te);M(E)&&E.mipmapsAutoUpdate===!0&&y(se),be.__version=ge.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function we(I,E,G){if(E.image.length!==6)return;let se=Ve(I,E),Q=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+G);let ge=n.get(Q);if(Q.version!==ge.__version||se===!0){t.activeTexture(s.TEXTURE0+G);let be=pt.getPrimaries(pt.workingColorSpace),ee=E.colorSpace===Fi?null:pt.getPrimaries(E.colorSpace),te=E.colorSpace===Fi||be===ee?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let xe=E.isCompressedTexture||E.image[0].isCompressedTexture,ke=E.image[0]&&E.image[0].isDataTexture,O=[];for(let Ne=0;Ne<6;Ne++)!xe&&!ke?O[Ne]=v(E.image[Ne],!0,i.maxCubemapSize):O[Ne]=ke?E.image[Ne].image:E.image[Ne],O[Ne]=$e(E,O[Ne]);let j=O[0],ce=r.convert(E.format,E.colorSpace),me=r.convert(E.type),Ce=b(E.internalFormat,ce,me,E.normalized,E.colorSpace),De=E.isVideoTexture!==!0,nt=ge.__version===void 0||se===!0,he=Q.dataReady,ht=S(E,j);Ie(s.TEXTURE_CUBE_MAP,E);let Ze;if(E.isDepthTexture){if(Ce=x(E.format===_i,E.type),nt)if(De)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Ce,j.width,j.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Ce,j.width,j.height,0,ce,me,null)}else if(xe){De&&nt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ht,Ce,j.width,j.height);for(let Ne=0;Ne<6;Ne++){Ze=O[Ne].mipmaps;for(let dt=0;dt<Ze.length;dt++){let $t=Ze[dt];E.format!==En?ce!==null?De?he&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,dt,0,0,$t.width,$t.height,ce,$t.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,dt,Ce,$t.width,$t.height,0,$t.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,dt,0,0,$t.width,$t.height,ce,me,$t.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,dt,Ce,$t.width,$t.height,0,ce,me,$t.data)}}}else{if(Ze=E.mipmaps,De&&nt){Ze.length>0&&ht++;let Ne=et(O[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ht,Ce,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(ke){De?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,O[Ne].width,O[Ne].height,ce,me,O[Ne].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Ce,O[Ne].width,O[Ne].height,0,ce,me,O[Ne].data);for(let dt=0;dt<Ze.length;dt++){let ti=Ze[dt].image[Ne].image;De?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,dt+1,0,0,ti.width,ti.height,ce,me,ti.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,dt+1,Ce,ti.width,ti.height,0,ce,me,ti.data)}}else{De?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,ce,me,O[Ne]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Ce,ce,me,O[Ne]);for(let dt=0;dt<Ze.length;dt++){let $t=Ze[dt];De?he&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,dt+1,0,0,ce,me,$t.image[Ne]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,dt+1,Ce,ce,me,$t.image[Ne])}}}M(E)&&E.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),ge.__version=Q.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function pe(I,E,G,se,Q,ge){let be=r.convert(G.format,G.colorSpace),ee=r.convert(G.type),te=b(G.internalFormat,be,ee,G.normalized,G.colorSpace),xe=n.get(E),ke=n.get(G);if(ke.__renderTarget=E,!xe.__hasExternalTextures){let O=Math.max(1,E.width>>ge),j=Math.max(1,E.height>>ge);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?t.texImage3D(Q,ge,te,O,j,E.depth,0,be,ee,null):t.texImage2D(Q,ge,te,O,j,0,be,ee,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),_e(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,se,Q,ke.__webglTexture,0,vt(E)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,se,Q,ke.__webglTexture,ge),t.bindFramebuffer(s.FRAMEBUFFER,null)}function st(I,E,G){if(s.bindRenderbuffer(s.RENDERBUFFER,I),E.depthBuffer){let se=E.depthTexture,Q=se&&se.isDepthTexture?se.type:null,ge=x(E.stencilBuffer,Q),be=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;_e(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,vt(E),ge,E.width,E.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,vt(E),ge,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,ge,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,be,s.RENDERBUFFER,I)}else{let se=E.textures;for(let Q=0;Q<se.length;Q++){let ge=se[Q],be=r.convert(ge.format,ge.colorSpace),ee=r.convert(ge.type),te=b(ge.internalFormat,be,ee,ge.normalized,ge.colorSpace);_e(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,vt(E),te,E.width,E.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,vt(E),te,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,te,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Xe(I,E,G){let se=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(E.depthTexture);Q.__renderTarget=E;let ge=se?E.depthTexture.image[0]:E.depthTexture.image;(!Q.__webglTexture||ge.width!==E.width||ge.height!==E.height)&&(ge.width=E.width,ge.height=E.height,E.depthTexture.needsUpdate=!0),se?H(E.depthTexture,0):fe(E.depthTexture,0);let be=Q.__webglTexture,ee=vt(E),te=se?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,xe=E.depthTexture.format===_i?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===hi)_e(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xe,te,be,0,ee):s.framebufferTexture2D(s.FRAMEBUFFER,xe,te,be,0);else if(E.depthTexture.format===_i)_e(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xe,te,be,0,ee):s.framebufferTexture2D(s.FRAMEBUFFER,xe,te,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(I){let E=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let se=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),se){let Q=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,se.removeEventListener("dispose",Q)};se.addEventListener("dispose",Q),E.__depthDisposeCallback=Q}E.__boundDepthTexture=se}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if(G)for(let se=0;se<6;se++)Xe(E.__webglFramebuffer[se],I,se);else I.texture.mipmaps.length>0?Xe(E.__webglFramebuffer[0],I,0):Xe(E.__webglFramebuffer,I,0);else if(G){E.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[se]),E.__webglDepthbuffer[se]===void 0)E.__webglDepthbuffer[se]=s.createRenderbuffer(),st(E.__webglDepthbuffer[se],I,!1);else{let Q=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ge=E.__webglDepthbuffer[se];s.bindRenderbuffer(s.RENDERBUFFER,ge),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ge)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),st(E.__webglDepthbuffer,I,!1);else{let Q=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ge=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ge),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ge)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ct(I,E,G){let se=n.get(I);E!==void 0&&pe(se.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&lt(I)}function gt(I){let E=I.texture,G=n.get(I),se=n.get(E);I.addEventListener("dispose",N),A(I);let Q=I.textures,ge=I.isWebGLCubeRenderTarget===!0,be=Q.length>1;if(be||(se.__webglTexture===void 0&&(se.__webglTexture=s.createTexture()),se.__version=E.version,a.memory.textures++),ge){G.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(E.mipmaps.length>0){G.__webglFramebuffer[ee]=[];for(let te=0;te<E.mipmaps.length;te++)G.__webglFramebuffer[ee][te]=s.createFramebuffer()}else G.__webglFramebuffer[ee]=s.createFramebuffer()}else{if(E.mipmaps.length>0){G.__webglFramebuffer=[];for(let ee=0;ee<E.mipmaps.length;ee++)G.__webglFramebuffer[ee]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(be)for(let ee=0,te=Q.length;ee<te;ee++){let xe=n.get(Q[ee]);xe.__webglTexture===void 0&&(xe.__webglTexture=s.createTexture(),a.memory.textures++)}if(I.samples>0&&_e(I)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ee=0;ee<Q.length;ee++){let te=Q[ee];G.__webglColorRenderbuffer[ee]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[ee]);let xe=r.convert(te.format,te.colorSpace),ke=r.convert(te.type),O=b(te.internalFormat,xe,ke,te.normalized,te.colorSpace,I.isXRRenderTarget===!0),j=vt(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,j,O,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ee,s.RENDERBUFFER,G.__webglColorRenderbuffer[ee])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),st(G.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ge){t.bindTexture(s.TEXTURE_CUBE_MAP,se.__webglTexture),Ie(s.TEXTURE_CUBE_MAP,E);for(let ee=0;ee<6;ee++)if(E.mipmaps.length>0)for(let te=0;te<E.mipmaps.length;te++)pe(G.__webglFramebuffer[ee][te],I,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te);else pe(G.__webglFramebuffer[ee],I,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);M(E)?y(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(be){for(let ee=0,te=Q.length;ee<te;ee++){let xe=Q[ee],ke=n.get(xe),O=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(O=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(O,ke.__webglTexture),Ie(O,xe),pe(G.__webglFramebuffer,I,xe,s.COLOR_ATTACHMENT0+ee,O,0),M(xe)&&y(O)}t.unbindTexture()}else{let ee=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ee=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ee,se.__webglTexture),Ie(ee,E),E.mipmaps.length>0)for(let te=0;te<E.mipmaps.length;te++)pe(G.__webglFramebuffer[te],I,E,s.COLOR_ATTACHMENT0,ee,te);else pe(G.__webglFramebuffer,I,E,s.COLOR_ATTACHMENT0,ee,0);M(E)?y(ee):E.mipmaps.length>0&&s.texParameteri(ee,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&lt(I)}function B(I){let E=I.textures;for(let G=0,se=E.length;G<se;G++){let Q=E[G];if(M(Q)&&Q.mipmapsAutoUpdate===!0){let ge=w(I),be=n.get(Q).__webglTexture;t.bindTexture(ge,be),y(ge),t.unbindTexture()}}}let Gt=[];function ut(I){if(I.samples>0){if(_e(I)===!1){let E=I.textures,G=I.width,se=I.height,Q=s.COLOR_BUFFER_BIT,ge=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=n.get(I),ee=E.length>1;if(ee)for(let xe=0;xe<E.length;xe++)t.bindFramebuffer(s.FRAMEBUFFER,be.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,be.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let xe=0;xe<E.length;xe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),ee){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,be.__webglColorRenderbuffer[xe]);let ke=n.get(E[xe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ke,0)}s.blitFramebuffer(0,0,G,se,0,0,G,se,Q,s.NEAREST),l===!0&&(Gt.length=0,Gt.push(s.COLOR_ATTACHMENT0+xe),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Gt.push(ge),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Gt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ee)for(let xe=0;xe<E.length;xe++){t.bindFramebuffer(s.FRAMEBUFFER,be.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.RENDERBUFFER,be.__webglColorRenderbuffer[xe]);let ke=n.get(E[xe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,be.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.TEXTURE_2D,ke,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let E=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function vt(I){return Math.min(i.maxSamples,I.samples)}function _e(I){let E=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Pt(I){let E=a.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function $e(I,E){let G=I.colorSpace,se=I.format,Q=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==jr&&G!==Fi&&(pt.getTransfer(G)===St?(se!==En||Q!==Pn)&&Re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",G)),E}function et(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Be,this.resetTextureUnits=K,this.getTextureUnits=ue,this.setTextureUnits=ie,this.setTexture2D=fe,this.setTexture2DArray=Ee,this.setTexture3D=ze,this.setTextureCube=H,this.rebindTextures=ct,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=_e,this.dispose=k}function ix(s,e){function t(n,i=Fi){let r,a=pt.getTransfer(i);if(n===Pn)return s.UNSIGNED_BYTE;if(n===Il)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ll)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Zu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ju)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===qu)return s.BYTE;if(n===Yu)return s.SHORT;if(n===Sr)return s.UNSIGNED_SHORT;if(n===Pl)return s.INT;if(n===Xn)return s.UNSIGNED_INT;if(n===dn)return s.FLOAT;if(n===On)return s.HALF_FLOAT;if(n===$u)return s.ALPHA;if(n===Ku)return s.RGB;if(n===En)return s.RGBA;if(n===hi)return s.DEPTH_COMPONENT;if(n===_i)return s.DEPTH_STENCIL;if(n===Dl)return s.RED;if(n===La)return s.RED_INTEGER;if(n===ts)return s.RG;if(n===Nl)return s.RG_INTEGER;if(n===Ul)return s.RGBA_INTEGER;if(n===Da||n===Na||n===Ua||n===Fa)if(a===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fl||n===Ol||n===Bl||n===zl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kl||n===Gl||n===Vl||n===Hl||n===Wl||n===Oa||n===Xl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===kl||n===Gl)return a===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Vl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Hl)return r.COMPRESSED_R11_EAC;if(n===Wl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Oa)return r.COMPRESSED_RG11_EAC;if(n===Xl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ql||n===Yl||n===Zl||n===Jl||n===$l||n===Kl||n===Ql||n===jl||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ql)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$l)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ql)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ec)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ic)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rc)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ac||n===oc||n===lc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ac)return a===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cc||n===hc||n===Ba||n===uc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===cc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ba)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var xb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_b=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ap=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ha(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yn({vertexShader:xb,fragmentShader:_b,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Lt(new fi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ep=class extends Un{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",g=new Ap,m={},v=t.getContextAttributes(),M=null,y=null,w=[],b=[],x=new re,S=null,A=null,T=new Zt;T.viewport=new xt;let R=new Zt;R.viewport=new xt;let N=[T,R],P=new Sl,L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let fe=w[$];return fe===void 0&&(fe=new er,w[$]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function($){let fe=w[$];return fe===void 0&&(fe=new er,w[$]=fe),fe.getGripSpace()},this.getHand=function($){let fe=w[$];return fe===void 0&&(fe=new er,w[$]=fe),fe.getHandSpace()};function q($){let fe=b.indexOf($.inputSource);if(fe===-1)return;let Ee=w[fe];Ee!==void 0&&(Ee.update($.inputSource,$.frame,c||a),Ee.dispatchEvent({type:$.type,data:$.inputSource}))}function V(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",W);for(let $=0;$<w.length;$++){let fe=b[$];fe!==null&&(b[$]=null,w[$].disconnect(fe))}L=null,k=null,g.reset();for(let $ in m)delete m[$];if(e.setRenderTarget(M),f=null,d=null,u=null,i=null,y=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),A!==null){let $=A.camera;$.fov=A.fov,$.zoom=A.zoom,$.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",V),i.addEventListener("inputsourceschange",W),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,ze=null,H=null;v.depth&&(H=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=v.stencil?_i:hi,ze=v.stencil?Rs:Xn);let oe={colorFormat:t.RGBA8,depthFormat:H,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(oe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new on(d.textureWidth,d.textureHeight,{format:En,type:Pn,depthTexture:new Ri(d.textureWidth,d.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ee={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,Ee),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new on(f.framebufferWidth,f.framebufferHeight,{format:En,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Be.setContext(i),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W($){for(let fe=0;fe<$.removed.length;fe++){let Ee=$.removed[fe],ze=b.indexOf(Ee);ze>=0&&(b[ze]=null,w[ze].disconnect(Ee))}for(let fe=0;fe<$.added.length;fe++){let Ee=$.added[fe],ze=b.indexOf(Ee);if(ze===-1){for(let oe=0;oe<w.length;oe++)if(oe>=b.length){b.push(Ee),ze=oe;break}else if(b[oe]===null){b[oe]=Ee,ze=oe;break}if(ze===-1)break}let H=w[ze];H&&H.connect(Ee)}}function X($,fe){fe===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(fe.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let fe=$.near,Ee=$.far;g.texture!==null&&(g.depthNear>0&&(fe=g.depthNear),g.depthFar>0&&(Ee=g.depthFar)),P.near=R.near=T.near=fe,P.far=R.far=T.far=Ee,(L!==P.near||k!==P.far)&&(i.updateRenderState({depthNear:P.near,depthFar:P.far}),L=P.near,k=P.far),P.layers.mask=$.layers.mask|6,T.layers.mask=P.layers.mask&-5,R.layers.mask=P.layers.mask&-3;let ze=$.parent,H=P.cameras;X(P,ze);for(let oe=0;oe<H.length;oe++)X(H[oe],ze);P.projectionMatrix.copy(T.projectionMatrix),P.projectionMatrixInverse.copy(T.projectionMatrixInverse),A===null&&$.isPerspectiveCamera&&(A={camera:$,fov:$.fov,zoom:$.zoom}),K($,P,ze)};function K($,fe,Ee){Ee===null?$.matrix.copy(fe.matrixWorld):($.matrix.copy(Ee.matrixWorld),$.matrix.invert(),$.matrix.multiply(fe.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(fe.projectionMatrix),$.projectionMatrixInverse.copy(fe.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=$s*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function($){return m[$]};let ue=null;function ie($,fe){if(h=fe.getViewerPose(c||a),p=fe,h!==null){let Ee=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let ze=!1;Ee.length!==P.cameras.length&&(P.cameras.length=0,ze=!0);for(let Se=0;Se<Ee.length;Se++){let Ie=Ee[Se],Ve=null;if(f!==null)Ve=f.getViewport(Ie);else{let le=u.getViewSubImage(d,Ie);Ve=le.viewport,Se===0&&(e.setRenderTargetTextures(y,le.colorTexture,le.depthStencilTexture),e.setRenderTarget(y))}let ne=N[Se];ne===void 0&&(ne=new Zt,ne.layers.enable(Se),ne.viewport=new xt,N[Se]=ne),ne.matrix.fromArray(Ie.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Ie.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),Se===0&&(P.matrix.copy(ne.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ze===!0&&P.cameras.push(ne)}let H=i.enabledFeatures;if(H&&H.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let Se=u.getDepthInformation(Ee[0]);Se&&Se.isValid&&Se.texture&&g.init(Se,i.renderState)}if(H&&H.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let Se=0;Se<Ee.length;Se++){let Ie=Ee[Se].camera;if(Ie){let Ve=m[Ie];Ve||(Ve=new ha,m[Ie]=Ve);let ne=u.getCameraImage(Ie);Ve.sourceTexture=ne}}}}for(let Ee=0;Ee<w.length;Ee++){let ze=b[Ee],H=w[Ee];ze!==null&&H!==void 0&&H.update(ze,fe,c||a)}ue&&ue($,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),p=null}let Be=new Yg;Be.setAnimationLoop(ie),this.setAnimationLoop=function($){ue=$},this.dispose=function(){}}},vb=new je,sx=new rt;sx.set(-1,0,0,0,1,0,0,0,1);function yb(s,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,op(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,v,M,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Mn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Mn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),M=v.envMap,y=v.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(vb.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(sx),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=M*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Mn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Mb(s,e,t,n){let i={},r={};function a(v,M){let y=M.program;n.uniformBlockBinding(v,y,i[v.id])}function o(v,M){let y=i[v.id];y===void 0&&(p(v),y=l(v),i[v.id]=y,v.addEventListener("dispose",g));let w=M.program;n.updateUBOMapping(v,w);let b=e.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let M=s.createBuffer(),y=v.__size,w=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,y,w),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(v){let M=i[v.id],y=v.uniforms,w=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let b=0,x=y.length;b<x;b++){let S=y[b];if(Array.isArray(S))for(let A=0,T=S.length;A<T;A++)h(S[A],b,A,w);else h(S,b,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,M,y,w){if(d(v,M,y,w)===!0){let b=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let A=0;A<x.length;A++){let T=x[A],R=_(T,!0);u(T,v.__data,S),S+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,v.__data)}}function u(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function d(v,M,y,w){let b=v.value,x=M+"_"+y;if(Array.isArray(b)){w[x]===void 0&&(w[x]=[]);let S=w[x],A=!1;for(let T=0;T<b.length;T++)f(b[T],S,T)===!0&&(A=!0);return A}return f(b,w,x)}function f(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{let w=M[y];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function p(v){let M=v.uniforms,y=0,w=16;for(let x=0,S=M.length;x<S;x++){let A=Array.isArray(M[x])?M[x]:[M[x]];for(let T=0,R=A.length;T<R;T++){let N=A[T],P=Array.isArray(N.value)?N.value:[N.value],L=Array.isArray(M[x])||Array.isArray(N.value),k=y;for(let V=0,W=P.length;V<W;V++){let X=P[V],K=_(X,L),ue=y%w,ie=ue%K.boundary,Be=ue+ie;y+=ie,Be!==0&&w-Be<K.storage&&(y+=w-Be),V===0&&(k=y),y+=K.storage}let q=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new q((y-k)/Float32Array.BYTES_PER_ELEMENT),N.__offset=k}}let b=y%w;return b>0&&(y+=w-b),v.__size=y,v.__cache={},this}function _(v,M){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Re("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(v){let M=v.target;M.removeEventListener("dispose",g),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function m(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:a,update:o,dispose:m}}var Sb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oi=null;function bb(){return Oi===null&&(Oi=new An(Sb,16,16,ts,On),Oi.name="DFG_LUT",Oi.minFilter=Ut,Oi.magFilter=Ut,Oi.wrapS=Tn,Oi.wrapT=Tn,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}var _c=class{constructor(e={}){let{canvas:t=np(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Pn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=f,g=new Set([Ul,Nl,La]),m=new Set([Pn,Xn,Sr,Rs,Il,Ll]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,x=[],S=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,R=!1,N=null,P=null,L=null,k=null;this._outputColorSpace=tn;let q=0,V=0,W=null,X=-1,K=null,ue=new xt,ie=new xt,Be=null,$=new Pe(0),fe=0,Ee=t.width,ze=t.height,H=1,oe=null,Me=null,Se=new xt(0,0,Ee,ze),Ie=new xt(0,0,Ee,ze),Ve=!1,ne=new Ci,le=new oa,ae=!1,we=!1,pe=new je,st=new D,Xe=new xt,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function gt(){return W===null?H:1}let B=n;function Gt(C,z){return t.getContext(C,z)}let ut,vt,_e,Pt,$e,et,I,E,G,se,Q,ge,be,ee,te,xe,ke,O,j,ce,me,Ce,De;try{let C={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ht,!1),t.addEventListener("webglcontextrestored",Ze,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),B===null){let z="webgl2";if(B=Gt(z,C),B===null)throw Gt(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(C){throw t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),qe("WebGLRenderer: "+C.message),C}function nt(){ut=new UM(B),ut.init(),me=new ix(B,ut),vt=new wM(B,ut,e,me),_e=new mb(B,ut),vt.reversedDepthBuffer&&d&&_e.buffers.depth.setReversed(!0),P=B.createFramebuffer(),L=B.createFramebuffer(),k=B.createFramebuffer(),Pt=new BM(B),$e=new tb,et=new gb(B,ut,_e,$e,vt,me,Pt),I=new NM(T),E=new O1(B),Ce=new SM(B,E),G=new FM(B,E,Pt,Ce),se=new kM(B,G,E,Ce,Pt),O=new zM(B,vt,et),te=new TM($e),Q=new eb(T,I,ut,vt,Ce,te),ge=new yb(T,$e),be=new ib,ee=new cb(ut),ke=new MM(T,I,_e,se,p,l),xe=new pb(T,se,vt),De=new Mb(B,Pt,vt,_e),j=new bM(B,ut,Pt),ce=new OM(B,ut,Pt),Pt.programs=Q.programs,T.capabilities=vt,T.extensions=ut,T.properties=$e,T.renderLists=be,T.shadowMap=xe,T.state=_e,T.info=Pt}_!==Pn&&(A=new VM(_,t.width,t.height,o,i,r));let he=new Ep(T,B);this.xr=he,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let C=ut.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ut.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(C){C===void 0||C===H||(H=C,this.setSize(Ee,ze,!1))},this.getSize=function(C){return C.set(Ee,ze)},this.setSize=function(C,z,J=!0){if(he.isPresenting){Re("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=C,ze=z,t.width=Math.floor(C*H),t.height=Math.floor(z*H),J===!0&&(t.style.width=C+"px",t.style.height=z+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,C,z)},this.getDrawingBufferSize=function(C){return C.set(Ee*H,ze*H).floor()},this.setDrawingBufferSize=function(C,z,J){Ee=C,ze=z,H=J,t.width=Math.floor(C*J),t.height=Math.floor(z*J),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,C,z)},this.setEffects=function(C){if(_===Pn){qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let z=0;z<C.length;z++)if(C[z].isOutputPass===!0){Re("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(ue)},this.getViewport=function(C){return C.copy(Se)},this.setViewport=function(C,z,J,Y){C.isVector4?Se.set(C.x,C.y,C.z,C.w):Se.set(C,z,J,Y),_e.viewport(ue.copy(Se).multiplyScalar(gt()).round())},this.getScissor=function(C){return C.copy(Ie)},this.setScissor=function(C,z,J,Y){C.isVector4?Ie.set(C.x,C.y,C.z,C.w):Ie.set(C,z,J,Y),_e.scissor(ie.copy(Ie).multiplyScalar(gt()).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(C){_e.setScissorTest(Ve=C)},this.setOpaqueSort=function(C){oe=C},this.setTransparentSort=function(C){Me=C},this.getClearColor=function(C){return C.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(C=!0,z=!0,J=!0){let Y=0;if(C){let Z=!1;if(W!==null){let Te=W.texture.format;Z=g.has(Te)}if(Z){let Te=W.texture.type,He=m.has(Te),Ae=ke.getClearColor(),Oe=ke.getClearAlpha(),Ke=Ae.r,it=Ae.g,mt=Ae.b;He?(v[0]=Ke,v[1]=it,v[2]=mt,v[3]=Oe,B.clearBufferuiv(B.COLOR,0,v)):(M[0]=Ke,M[1]=it,M[2]=mt,M[3]=Oe,B.clearBufferiv(B.COLOR,0,M))}else Y|=B.COLOR_BUFFER_BIT}z&&(Y|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(Y|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&B.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),N=C},this.dispose=function(){t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),A!==null&&A.dispose(),ke.dispose(),be.dispose(),ee.dispose(),et.dispose(),$e.dispose(),I.dispose(),se.dispose(),G.dispose(),Ce.dispose(),De.dispose(),Q.dispose(),he.dispose(),he.removeEventListener("sessionstart",kp),he.removeEventListener("sessionend",Gp),Ns.stop()};function ht(C){C.preventDefault(),na("WebGLRenderer: Context Lost."),R=!0}function Ze(){na("WebGLRenderer: Context Restored."),R=!1;let C=Pt.autoReset,z=xe.enabled,J=xe.autoUpdate,Y=xe.needsUpdate,Z=xe.type;nt(),Pt.autoReset=C,xe.enabled=z,xe.autoUpdate=J,xe.needsUpdate=Y,xe.type=Z}function Ne(C){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function dt(C){let z=C.target;z.removeEventListener("dispose",dt),$t(z)}function $t(C){ti(C),$e.remove(C)}function ti(C){let z=$e.get(C).programs;z!==void 0&&(z.forEach(function(J){Q.releaseProgram(J)}),(C.isShaderMaterial||C.isNodeMaterial)&&Q.releaseShaderCache(C))}this.renderBufferDirect=function(C,z,J,Y,Z,Te){z===null&&(z=lt);let He=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Ae=Ux(C,z,J,Y,Z);_e.setMaterial(Y,He);let Oe=J.index,Ke=1;if(Y.wireframe===!0){if(Oe=G.getWireframeAttribute(J),Oe===void 0)return;Ke=2}let it=J.drawRange,mt=J.attributes.position,Ye=it.start*Ke,ft=(it.start+it.count)*Ke;Te!==null&&(Ye=Math.max(Ye,Te.start*Ke),ft=Math.min(ft,(Te.start+Te.count)*Ke)),Oe!==null?(Ye=Math.max(Ye,0),ft=Math.min(ft,Oe.count)):mt!=null&&(Ye=Math.max(Ye,0),ft=Math.min(ft,mt.count));let Vt=ft-Ye;if(Vt<0||Vt===1/0)return;Ce.setup(Z,Y,Ae,J,Oe);let It,Et=j;if(Oe!==null&&(It=E.get(Oe),Et=ce,Et.setIndex(It)),Z.isMesh)Y.wireframe===!0?(_e.setLineWidth(Y.wireframeLinewidth*gt()),Et.setMode(B.LINES)):Et.setMode(B.TRIANGLES);else if(Z.isLine){let mn=Y.linewidth;mn===void 0&&(mn=1),_e.setLineWidth(mn*gt()),Z.isLineSegments?Et.setMode(B.LINES):Z.isLineLoop?Et.setMode(B.LINE_LOOP):Et.setMode(B.LINE_STRIP)}else Z.isPoints?Et.setMode(B.POINTS):Z.isSprite&&Et.setMode(B.TRIANGLES);if(Z.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))Et.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let mn=Z._multiDrawStarts,We=Z._multiDrawCounts,bn=Z._multiDrawCount,Mt=Oe?E.get(Oe).bytesPerElement:1,Us=$e.get(Y).currentProgram.getUniforms();for(let gn=0;gn<bn;gn++)Us.setValue(B,"_gl_DrawID",gn),Et.render(mn[gn]/Mt,We[gn])}else if(Z.isInstancedMesh)Et.renderInstances(Ye,Vt,Z.count);else if(J.isInstancedBufferGeometry){let mn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,We=Math.min(J.instanceCount,mn);Et.renderInstances(Ye,Vt,We)}else Et.render(Ye,Vt)};function zp(C,z,J,Y){N!==null&&C.isNodeMaterial&&N.setObject(Y,C),ae===!0&&te.setState(C,J,!1),C.transparent===!0&&C.side===gi&&C.forceSinglePass===!1?(C.side=Mn,C.needsUpdate=!0,Ka(C,z,Y),C.side=mi,C.needsUpdate=!0,Ka(C,z,Y),C.side=gi):Ka(C,z,Y)}this.compile=function(C,z,J=null){J===null&&(J=C),N!==null&&N.renderStart(C,z,J),b=ee.get(J),b.init(z),S.push(b),J.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),C!==J&&C.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),b.setupLights(),N!==null&&N.updateLights(b.state.lightsArray),we=this.localClippingEnabled,ae=te.init(this.clippingPlanes,we),ae===!0&&te.setGlobalState(this.clippingPlanes,z),N!==null&&xe.render(b.state.shadowsArray,J,z);let Y=new Set;return C.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Te=Z.material;if(Te)if(Array.isArray(Te))for(let He=0;He<Te.length;He++){let Ae=Te[He];zp(Ae,J,z,Z),Y.add(Ae)}else zp(Te,J,z,Z),Y.add(Te)}),b=S.pop(),N!==null&&N.renderEnd(),Y},this.compileAsync=function(C,z,J=null){let Y=this.compile(C,z,J);return new Promise(Z=>{function Te(){if(Y.forEach(function(He){let Oe=$e.get(He).currentProgram;(Oe===void 0||Oe.isReady())&&Y.delete(He)}),Y.size===0){Z(C);return}setTimeout(Te,10)}ut.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Md=null;function Dx(C){Md&&Md(C)}function kp(){Ns.stop()}function Gp(){Ns.start()}let Ns=new Yg;Ns.setAnimationLoop(Dx),typeof self<"u"&&Ns.setContext(self),this.setAnimationLoop=function(C){Md=C,he.setAnimationLoop(C),C===null?Ns.stop():Ns.start()},he.addEventListener("sessionstart",kp),he.addEventListener("sessionend",Gp),this.render=function(C,z){if(z!==void 0&&z.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;N!==null&&N.renderStart(C,z);let J=he.enabled===!0&&he.isPresenting===!0,Y=A!==null&&(W===null||J)&&A.begin(T,W);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(z),z=he.getCamera()),C.isScene===!0&&C.onBeforeRender(T,C,z,W),b=ee.get(C,S.length),b.init(z),b.state.textureUnits=et.getTextureUnits(),S.push(b),pe.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?le.setFromArrayCamera(z):ne.setFromProjectionMatrix(pe,Nn,z.reversedDepth),we=this.localClippingEnabled,ae=te.init(this.clippingPlanes,we),w=be.get(C,x.length),w.init(),x.push(w),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let He=T.xr.getDepthSensingMesh();He!==null&&Sd(He,z,-1/0,T.sortObjects)}Sd(C,z,0,T.sortObjects),w.finish(),N!==null&&N.updateLights(b.state.lightsArray),T.sortObjects===!0&&w.sort(oe,Me),ct=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,ct&&ke.addToRenderList(w,C),this.info.autoReset===!0&&this.info.reset(),ae===!0&&te.beginShadows();let Z=b.state.shadowsArray;if(xe.render(Z,C,z),ae===!0&&te.endShadows(),(Y&&A.hasRenderPass())===!1){let He=w.opaque,Ae=w.transmissive;if(b.setupLights(),z.isArrayCamera){let Oe=z.cameras;if(Ae.length>0)for(let Ke=0,it=Oe.length;Ke<it;Ke++){let mt=Oe[Ke];Hp(He,Ae,C,mt)}ct&&ke.render(C);for(let Ke=0,it=Oe.length;Ke<it;Ke++){let mt=Oe[Ke];Vp(w,C,mt,mt.viewport)}}else Ae.length>0&&Hp(He,Ae,C,z),ct&&ke.render(C),Vp(w,C,z)}W!==null&&V===0&&(et.updateMultisampleRenderTarget(W),et.updateRenderTargetMipmap(W)),Y&&A.end(T),C.isScene===!0&&C.onAfterRender(T,C,z),Ce.resetDefaultState(),X=-1,K=null,S.pop(),S.length>0?(b=S[S.length-1],et.setTextureUnits(b.state.textureUnits),ae===!0&&te.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,N!==null&&N.renderEnd()};function Sd(C,z,J,Y){if(C.visible===!1)return;if(C.layers.test(z.layers)){if(C.isGroup)J=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(z);else if(C.isLight)b.pushLight(C),C.castShadow&&b.pushShadow(C);else if(C.isSprite){let He=z.isArrayCamera?le:ne;if(!C.frustumCulled||C.intersectsFrustum(He)){Y&&Xe.setFromMatrixPosition(C.matrixWorld).applyMatrix4(pe);let Ae=se.update(C),Oe=C.material;Oe.visible&&w.push(C,Ae,Oe,J,Xe.z,null,z)}}else if(C.isMesh||C.isLine||C.isPoints){let He=z.isArrayCamera?le:ne;if(!C.frustumCulled||C.intersectsFrustum(He)){let Ae=se.update(C),Oe=C.material;if(Y&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Xe.copy(C.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Xe.copy(Ae.boundingSphere.center)),Xe.applyMatrix4(C.matrixWorld).applyMatrix4(pe)),Array.isArray(Oe)){let Ke=Ae.groups;for(let it=0,mt=Ke.length;it<mt;it++){let Ye=Ke[it],ft=Oe[Ye.materialIndex];ft&&ft.visible&&w.push(C,Ae,ft,J,Xe.z,Ye,z)}}else Oe.visible&&w.push(C,Ae,Oe,J,Xe.z,null,z)}}}let Te=C.children;for(let He=0,Ae=Te.length;He<Ae;He++)Sd(Te[He],z,J,Y)}function Vp(C,z,J,Y){let{opaque:Z,transmissive:Te,transparent:He}=C;b.setupLightsView(J),ae===!0&&te.setGlobalState(T.clippingPlanes,J),Y&&_e.viewport(ue.copy(Y)),Z.length>0&&Pc(Z,z,J),Te.length>0&&Pc(Te,z,J),He.length>0&&Pc(He,z,J),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Hp(C,z,J,Y){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Y.id]===void 0){let Ye=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Y.id]=new on(1,1,{generateMipmaps:!0,type:Ye?On:Pn,minFilter:Ni,samples:Math.max(4,vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let Te=b.state.transmissionRenderTarget[Y.id],He=Y.viewport||ue;Te.setSize(He.z*T.transmissionResolutionScale,He.w*T.transmissionResolutionScale);let Ae=T.getRenderTarget(),Oe=T.getActiveCubeFace(),Ke=T.getActiveMipmapLevel();T.setRenderTarget(Te),T.getClearColor($),fe=T.getClearAlpha(),fe<1&&T.setClearColor(16777215,.5),T.clear(),ct&&ke.render(J);let it=T.toneMapping;T.toneMapping=xi;let mt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),b.setupLightsView(Y),ae===!0&&te.setGlobalState(T.clippingPlanes,Y),Pc(C,J,Y),et.updateMultisampleRenderTarget(Te),et.updateRenderTargetMipmap(Te),ut.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let ft=0,Vt=z.length;ft<Vt;ft++){let It=z[ft],{object:Et,geometry:mn,material:We,group:bn}=It;if(We.side===gi&&Et.layers.test(Y.layers)){let Mt=We.side;We.side=Mn,We.needsUpdate=!0,Wp(Et,J,Y,mn,We,bn),We.side=Mt,We.needsUpdate=!0,Ye=!0}}Ye===!0&&(et.updateMultisampleRenderTarget(Te),et.updateRenderTargetMipmap(Te))}T.setRenderTarget(Ae,Oe,Ke),T.setClearColor($,fe),mt!==void 0&&(Y.viewport=mt),T.toneMapping=it}function Pc(C,z,J){let Y=z.isScene===!0?z.overrideMaterial:null;for(let Z=0,Te=C.length;Z<Te;Z++){let He=C[Z],{object:Ae,geometry:Oe,group:Ke}=He,it=He.material;it.allowOverride===!0&&Y!==null&&(it=Y),Ae.layers.test(J.layers)&&Wp(Ae,z,J,Oe,it,Ke)}}function Wp(C,z,J,Y,Z,Te){N!==null&&Z.isNodeMaterial&&N.setObject(C,Z),C.onBeforeRender(T,z,J,Y,Z,Te),C.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Z.onBeforeRender(T,z,J,Y,C,Te),Z.transparent===!0&&Z.side===gi&&Z.forceSinglePass===!1?(Z.side=Mn,Z.needsUpdate=!0,T.renderBufferDirect(J,z,Y,Z,C,Te),Z.side=mi,Z.needsUpdate=!0,T.renderBufferDirect(J,z,Y,Z,C,Te),Z.side=gi):T.renderBufferDirect(J,z,Y,Z,C,Te),C.onAfterRender(T,z,J,Y,Z,Te)}function Xp(C){let z=0;for(let J of C)J.texture!==null&&z++;return z}function Ka(C,z,J){z.isScene!==!0&&(z=lt);let Y=$e.get(C),Z=b.state.lights,Te=b.state.shadowsArray,He=Z.state.version,Ae=Q.getParameters(C,Z.state,Te,z,J,b.state.lightProbeGridArray),Oe=Q.getProgramCacheKey(Ae),Ke=Y.programs;Y.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?z.environment:null,Y.fog=z.fog;let it=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Y.envMap=I.get(C.envMap||Y.environment,it),Y.envMapRotation=Y.environment!==null&&C.envMap===null?z.environmentRotation:C.envMapRotation,Ke===void 0&&(C.addEventListener("dispose",dt),Ke=new Map,Y.programs=Ke,Y.programVariants=new Map);let mt=Ke.get(Oe);if(mt!==void 0){if(Y.currentProgram===mt&&Y.lightsStateVersion===He)return Yp(C,Ae),mt}else Ae.uniforms=Q.getUniforms(C),N!==null&&C.isNodeMaterial&&N.build(C,J,Ae),C.onBeforeCompile(Ae,T),mt=Q.acquireProgram(Ae,Oe),Ke.set(Oe,mt),Y.uniforms=Ae.uniforms;let Ye=Y.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ye.clippingPlanes=te.uniform),Yp(C,Ae),Y.needsLights=Ox(C),Y.lightsStateVersion=He,Y.needsLights&&(Ye.ambientLightColor.value=Z.state.ambient,Ye.sunLights.value=Z.state.sun,Ye.sunLightShadows.value=Z.state.sunShadow,Ye.directionalLights.value=Z.state.directional,Ye.directionalLightShadows.value=Z.state.directionalShadow,Ye.spotLights.value=Z.state.spot,Ye.spotLightShadows.value=Z.state.spotShadow,Ye.rectAreaLights.value=Z.state.rectArea,Ye.ltc_1.value=Z.state.rectAreaLTC1,Ye.ltc_2.value=Z.state.rectAreaLTC2,Ye.pointLights.value=Z.state.point,Ye.pointLightShadows.value=Z.state.pointShadow,Ye.hemisphereLights.value=Z.state.hemi,Ye.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ye.sunShadowCascade.value=Z.state.sunShadowCascade,Ye.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ye.spotLightMatrix.value=Z.state.spotLightMatrix,Ye.spotLightMap.value=Z.state.spotLightMap,Ye.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.numLightProbeGrids=Xp(b.state.lightProbeGridArray),Y.currentProgram=mt,Y.uniformsList=null,mt}function Nx(C,z,J,Y,Z){let Te=$e.get(C),He=Te.currentProgram.id+","+Y+","+Z,Ae=Te.programVariants.get(He);return Ae===void 0?(Ae=Ka(C,z,J),Te.programVariants.set(He,Ae)):(Te.currentProgram=Ae,Te.uniformsList=null,Te.outputColorSpace=Y,Te.toneMapping=Z),Ae}function qp(C){if(C.uniformsList===null){let z=C.currentProgram.getUniforms();C.uniformsList=za.seqWithValue(z.seq,C.uniforms)}return C.uniformsList}function Yp(C,z){let J=$e.get(C);J.outputColorSpace=z.outputColorSpace,J.batching=z.batching,J.batchingColor=z.batchingColor,J.instancing=z.instancing,J.instancingColor=z.instancingColor,J.instancingMorph=z.instancingMorph,J.skinning=z.skinning,J.morphTargets=z.morphTargets,J.morphNormals=z.morphNormals,J.morphColors=z.morphColors,J.morphTargetsCount=z.morphTargetsCount,J.numClippingPlanes=z.numClippingPlanes,J.numIntersection=z.numClipIntersection,J.vertexAlphas=z.vertexAlphas,J.vertexTangents=z.vertexTangents,J.toneMapping=z.toneMapping}function Ux(C,z,J,Y,Z){z.isScene!==!0&&(z=lt),et.resetTextureUnits();let Te=z.fog,He=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?z.environment:null,Ae=W===null?T.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:pt.workingColorSpace,Oe=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Ke=I.get(Y.envMap||He,Oe),it=Y.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,mt=!!J.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ye=!!J.morphAttributes.position,ft=!!J.morphAttributes.normal,Vt=!!J.morphAttributes.color,It=xi;Y.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(It=T.toneMapping);let Et=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,mn=Et!==void 0?Et.length:0,We=$e.get(Y),bn=b.state.lights;if(ae===!0&&(we===!0||C!==K)){let Nt=C===K&&Y.id===X;te.setState(Y,C,Nt)}let Mt=!1,Us=!1;Y.version===We.__version?We.needsLights&&We.lightsStateVersion!==bn.state.version||Z.isBatchedMesh&&We.batching===!1||!Z.isBatchedMesh&&We.batching===!0||Z.isBatchedMesh&&We.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&We.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&We.instancing===!1||!Z.isInstancedMesh&&We.instancing===!0||Z.isSkinnedMesh&&We.skinning===!1||!Z.isSkinnedMesh&&We.skinning===!0||Z.isInstancedMesh&&We.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&We.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&We.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&We.instancingMorph===!1&&Z.morphTexture!==null||We.envMap!==Ke||Y.fog===!0&&We.fog!==Te||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==te.numPlanes||We.numIntersection!==te.numIntersection)||We.vertexAlphas!==it||We.vertexTangents!==mt||We.morphTargets!==Ye||We.morphNormals!==ft||We.morphColors!==Vt||We.morphTargetsCount!==mn||We.numLightProbeGrids!==Xp(b.state.lightProbeGridArray)?Mt=!0:(We.outputColorSpace!==Ae||We.toneMapping!==It)&&(Us=!0):(Mt=!0,We.__version=Y.version);let gn=We.currentProgram;(Mt===!0||Us===!0)&&(gn=Us===!0?Nx(Y,z,Z,Ae,It):Ka(Y,z,Z),N&&Y.isNodeMaterial&&N.onUpdateProgram(Y,gn,We));let Ic=!1,os=!1,Fs=!1,_t=gn.getUniforms(),an=We.uniforms;if(_e.useProgram(gn.program)&&(Ic=!0,os=!0,Fs=!0),Y.id!==X&&(X=Y.id,os=!0),Ic||K!==C){_e.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),_t.setValue(B,"projectionMatrix",C.projectionMatrix),_t.setValue(B,"viewMatrix",C.matrixWorldInverse);let en=_t.map.cameraPosition;en!==void 0&&en.setValue(B,st.setFromMatrixPosition(C.matrixWorld)),vt.logarithmicDepthBuffer&&_t.setValue(B,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&_t.setValue(B,"isOrthographic",C.isOrthographicCamera===!0),K!==C&&(K=C,os=!0,Fs=!0)}if(We.needsLights&&(bn.state.sunShadowMap.length>0&&_t.setValue(B,"sunShadowMap",bn.state.sunShadowMap,et),bn.state.directionalShadowMap.length>0&&_t.setValue(B,"directionalShadowMap",bn.state.directionalShadowMap,et),bn.state.spotShadowMap.length>0&&_t.setValue(B,"spotShadowMap",bn.state.spotShadowMap,et),bn.state.pointShadowMap.length>0&&_t.setValue(B,"pointShadowMap",bn.state.pointShadowMap,et)),Z.isSkinnedMesh){_t.setOptional(B,Z,"bindMatrix"),_t.setOptional(B,Z,"bindMatrixInverse");let Nt=Z.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),_t.setValue(B,"boneTexture",Nt.boneTexture,et))}Z.isBatchedMesh&&(_t.setOptional(B,Z,"batchingTexture"),_t.setValue(B,"batchingTexture",Z._matricesTexture,et),_t.setOptional(B,Z,"batchingIdTexture"),_t.setValue(B,"batchingIdTexture",Z._indirectTexture,et),_t.setOptional(B,Z,"batchingColorTexture"),Z._colorsTexture!==null&&_t.setValue(B,"batchingColorTexture",Z._colorsTexture,et));let ni=J.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&O.update(Z,J,gn),(os||We.receiveShadow!==Z.receiveShadow)&&(We.receiveShadow=Z.receiveShadow,_t.setValue(B,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&z.environment!==null&&(an.envMapIntensity.value=z.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=bb()),os){if(_t.setValue(B,"toneMappingExposure",T.toneMappingExposure),We.needsLights&&Fx(an,Fs),Te&&Y.fog===!0&&ge.refreshFogUniforms(an,Te),ge.refreshMaterialUniforms(an,Y,H,ze,b.state.transmissionRenderTarget[C.id]),We.needsLights&&We.numLightProbeGrids>0){let Nt=y,en=0;for(let bi of b.state.lightProbeGridArray)bi.texture!==null&&(Nt.textures[en]=bi.texture,Nt.min[en]=bi.boundingBox.min,Nt.max[en]=bi.boundingBox.max,Nt.resolution[en]=bi.resolution,Nt.intensity[en]=bi.intensity,en++);for(let bi in Nt)Nt[bi].length=en;an.probesSH.value=Nt.textures,an.probesMin.value=Nt.min,an.probesMax.value=Nt.max,an.probesResolution.value=Nt.resolution,an.probesIntensity.value=Nt.intensity}za.upload(B,qp(We),an,et)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(za.upload(B,qp(We),an,et),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&_t.setValue(B,"center",Z.center),_t.setValue(B,"modelViewMatrix",Z.modelViewMatrix),_t.setValue(B,"normalMatrix",Z.normalMatrix),_t.setValue(B,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let Nt=Y.uniformsGroups;for(let en=0,bi=Nt.length;en<bi;en++){let Jp=Nt[en];De.update(Jp,gn),De.bind(Jp,gn)}}return gn}function Fx(C,z){C.ambientLightColor.needsUpdate=z,C.sunLights.needsUpdate=z,C.sunLightShadows.needsUpdate=z,C.directionalLights.needsUpdate=z,C.directionalLightShadows.needsUpdate=z,C.pointLights.needsUpdate=z,C.pointLightShadows.needsUpdate=z,C.spotLights.needsUpdate=z,C.spotLightShadows.needsUpdate=z,C.rectAreaLights.needsUpdate=z,C.hemisphereLights.needsUpdate=z}function Ox(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(C,z,J){let Y=$e.get(C);Y.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),$e.get(C.texture).__webglTexture=z,$e.get(C.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:J,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,z){let J=$e.get(C);J.__webglFramebuffer=z,J.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(C,z=0,J=0){W=C,q=z,V=J;let Y=null,Z=!1,Te=!1;if(C){let Ae=$e.get(C);if(Ae.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(B.FRAMEBUFFER,Ae.__webglFramebuffer),ue.copy(C.viewport),ie.copy(C.scissor),Be=C.scissorTest,_e.viewport(ue),_e.scissor(ie),_e.setScissorTest(Be),X=-1;return}else if(Ae.__webglFramebuffer===void 0)et.setupRenderTarget(C);else if(Ae.__hasExternalTextures)et.rebindTextures(C,$e.get(C.texture).__webglTexture,$e.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let it=C.depthTexture;if(Ae.__boundDepthTexture!==it){if(it!==null&&$e.has(it)&&(C.width!==it.image.width||C.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(C)}}let Oe=C.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Te=!0);let Ke=$e.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ke[z])?Y=Ke[z][J]:Y=Ke[z],Z=!0):C.samples>0&&et.useMultisampledRTT(C)===!1?Y=$e.get(C).__webglMultisampledFramebuffer:Array.isArray(Ke)?Y=Ke[J]:Y=Ke,ue.copy(C.viewport),ie.copy(C.scissor),Be=C.scissorTest}else ue.copy(Se).multiplyScalar(H).round(),ie.copy(Ie).multiplyScalar(H).round(),Be=Ve;if(J!==0&&(Y=P),_e.bindFramebuffer(B.FRAMEBUFFER,Y)&&_e.drawBuffers(C,Y),_e.viewport(ue),_e.scissor(ie),_e.setScissorTest(Be),Z){let Ae=$e.get(C.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ae.__webglTexture,J)}else if(Te){let Ae=z;for(let Oe=0;Oe<C.textures.length;Oe++){let Ke=$e.get(C.textures[Oe]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Oe,Ke.__webglTexture,J,Ae)}}else if(C!==null&&J!==0){let Ae=$e.get(C.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ae.__webglTexture,J)}X=-1};function Zp(C){let z=$e.get(C);return(z.__readFormat!==C.format||z.__readType!==C.type)&&(z.__readFormat=C.format,z.__readType=C.type,z.__formatReadable=vt.textureFormatReadable(C.format),z.__typeReadable=vt.textureTypeReadable(C.type)),z}this.readRenderTargetPixels=function(C,z,J,Y,Z,Te,He,Ae=0){if(!(C&&C.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=$e.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&He!==void 0&&(Oe=Oe[He]),Array.isArray(Oe)&&(Oe=Oe[0]),Oe){let Ke=_e.getBoundFramebuffer(B.READ_FRAMEBUFFER);_e.bindFramebuffer(B.READ_FRAMEBUFFER,Oe);try{let it=C.textures[Ae],mt=it.format,Ye=it.type;C.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ae);let ft=Zp(it);if(ft.__formatReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ft.__typeReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=C.width-Y&&J>=0&&J<=C.height-Z&&B.readPixels(z,J,Y,Z,me.convert(mt),me.convert(Ye),Te)}finally{_e.bindFramebuffer(B.READ_FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(C,z,J,Y,Z,Te,He,Ae=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=$e.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&He!==void 0&&(Oe=Oe[He]),Array.isArray(Oe)&&(Oe=Oe[0]),Oe)if(z>=0&&z<=C.width-Y&&J>=0&&J<=C.height-Z){let Ke=_e.getBoundFramebuffer(B.READ_FRAMEBUFFER);_e.bindFramebuffer(B.READ_FRAMEBUFFER,Oe);let it=C.textures[Ae],mt=it.format,Ye=it.type;C.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ae);let ft=Zp(it);if(ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Vt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Vt),B.bufferData(B.PIXEL_PACK_BUFFER,Te.byteLength,B.STREAM_READ),B.readPixels(z,J,Y,Z,me.convert(mt),me.convert(Ye),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),_e.bindFramebuffer(B.READ_FRAMEBUFFER,Ke);let It=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await fg(B,It,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Vt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Te),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Vt),B.deleteSync(It),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,z=null,J=0){let Y=Math.pow(2,-J),Z=Math.floor(C.image.width*Y),Te=Math.floor(C.image.height*Y),He=z!==null?z.x:0,Ae=z!==null?z.y:0;et.setTexture2D(C,0),_e.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,J,0,0,He,Ae,Z,Te),_e.unbindTexture()},this.copyTextureToTexture=function(C,z,J=null,Y=null,Z=0,Te=0){let He,Ae,Oe,Ke,it,mt,Ye,ft,Vt,It=C.isCompressedTexture?C.mipmaps[Te]:C.image;if(J!==null)He=J.max.x-J.min.x,Ae=J.max.y-J.min.y,Oe=J.isBox3?J.max.z-J.min.z:1,Ke=J.min.x,it=J.min.y,mt=J.isBox3?J.min.z:0;else{let _t=Math.pow(2,-Z);He=Math.floor(C.width*_t),Ae=Math.floor(C.height*_t),C.isDataArrayTexture?Oe=It.depth:C.isData3DTexture?Oe=Math.floor(It.depth*_t):Oe=1,Ke=0,it=0,mt=0}Y!==null?(Ye=Y.x,ft=Y.y,Vt=Y.z):(Ye=0,ft=0,Vt=0);let Et=me.convert(z.format),mn=me.convert(z.type),We;z.isData3DTexture?(et.setTexture3D(z,0),We=B.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(et.setTexture2DArray(z,0),We=B.TEXTURE_2D_ARRAY):(et.setTexture2D(z,0),We=B.TEXTURE_2D),_e.activeTexture(B.TEXTURE0),_e.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,z.flipY),_e.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),_e.pixelStorei(B.UNPACK_ALIGNMENT,z.unpackAlignment);let bn=_e.getParameter(B.UNPACK_ROW_LENGTH),Mt=_e.getParameter(B.UNPACK_IMAGE_HEIGHT),Us=_e.getParameter(B.UNPACK_SKIP_PIXELS),gn=_e.getParameter(B.UNPACK_SKIP_ROWS),Ic=_e.getParameter(B.UNPACK_SKIP_IMAGES);_e.pixelStorei(B.UNPACK_ROW_LENGTH,It.width),_e.pixelStorei(B.UNPACK_IMAGE_HEIGHT,It.height),_e.pixelStorei(B.UNPACK_SKIP_PIXELS,Ke),_e.pixelStorei(B.UNPACK_SKIP_ROWS,it),_e.pixelStorei(B.UNPACK_SKIP_IMAGES,mt);let os=C.isDataArrayTexture||C.isData3DTexture,Fs=z.isDataArrayTexture||z.isData3DTexture;if(C.isDepthTexture){let _t=$e.get(C),an=$e.get(z),ni=$e.get(_t.__renderTarget),Nt=$e.get(an.__renderTarget);_e.bindFramebuffer(B.READ_FRAMEBUFFER,ni.__webglFramebuffer),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let en=0;en<Oe;en++)os&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,$e.get(C).__webglTexture,Z,mt+en),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,$e.get(z).__webglTexture,Te,Vt+en)),B.blitFramebuffer(Ke,it,Ke+He,it+Ae,Ye,ft,Ye+He,ft+Ae,B.DEPTH_BUFFER_BIT,B.NEAREST);_e.bindFramebuffer(B.READ_FRAMEBUFFER,null),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Z!==0||C.isRenderTargetTexture||$e.has(C)){let _t=$e.get(C),an=$e.get(z);_e.bindFramebuffer(B.READ_FRAMEBUFFER,L),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,k);for(let ni=0;ni<Oe;ni++)os?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,_t.__webglTexture,Z,mt+ni):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,_t.__webglTexture,Z),Fs?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,an.__webglTexture,Te,Vt+ni):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,an.__webglTexture,Te),Z!==0?B.blitFramebuffer(Ke,it,Ke+He,it+Ae,Ye,ft,Ye+He,ft+Ae,B.COLOR_BUFFER_BIT,B.NEAREST):Fs?B.copyTexSubImage3D(We,Te,Ye,ft,Vt+ni,Ke,it,He,Ae):B.copyTexSubImage2D(We,Te,Ye,ft,Ke,it,He,Ae);_e.bindFramebuffer(B.READ_FRAMEBUFFER,null),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Fs?C.isDataTexture||C.isData3DTexture?B.texSubImage3D(We,Te,Ye,ft,Vt,He,Ae,Oe,Et,mn,It.data):z.isCompressedArrayTexture?B.compressedTexSubImage3D(We,Te,Ye,ft,Vt,It.width,It.height,Oe,Et,It.data):B.texSubImage3D(We,Te,Ye,ft,Vt,He,Ae,Oe,Et,mn,It):C.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Te,Ye,ft,He,Ae,Et,mn,It.data):C.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Te,Ye,ft,It.width,It.height,Et,It.data):B.texSubImage2D(B.TEXTURE_2D,Te,Ye,ft,He,Ae,Et,mn,It);_e.pixelStorei(B.UNPACK_ROW_LENGTH,bn),_e.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Mt),_e.pixelStorei(B.UNPACK_SKIP_PIXELS,Us),_e.pixelStorei(B.UNPACK_SKIP_ROWS,gn),_e.pixelStorei(B.UNPACK_SKIP_IMAGES,Ic),Te===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&B.generateMipmap(We),_e.unbindTexture()},this.initRenderTarget=function(C){$e.get(C).__webglFramebuffer===void 0&&et.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?et.setTextureCube(C,0):C.isData3DTexture?et.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?et.setTexture2DArray(C,0):et.setTexture2D(C,0),_e.unbindTexture()},this.resetState=function(){q=0,V=0,W=null,_e.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};ot.tonemapping_pars_fragment=ot.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }","vec3 CustomToneMapping( vec3 color ) { color*=toneMappingExposure;vec3 h=.78+.22*(1.-exp(-(color-.78)/.3));return mix(color,h,step(.78,color)); }");var F={night:"#2b1351",deep:"#1c0b38",tide:"#7dade1",pale:"#eaf2fb",brass:"#c39a6d",gold:"#e0b064",claret:"#87223c",white:"#fbfaf8",cream:"#f1e7d8",wood:"#7a4026",black:"#17161c",navy:"#18213f",glass:"#27314a",grey:"#a9a7b4",stone:"#d9cfc0",leaf:"#5f8a63"},Ge=matchMedia("(prefers-reduced-motion:reduce)").matches,Bn=()=>innerWidth<=832,ve=(s,e=0,t=1)=>Math.min(t,Math.max(e,s)),ye=(s,e,t)=>s+(e-s)*t,Dt=s=>s*s*(3-2*s),Rt=(s,e,t)=>Dt(ve((t-s)/(e-s))),cn=(s,e,t,n)=>ye(s,e,1-Math.exp(-t*n)),qt=(s=1)=>()=>{s|=0,s=s+1831565813|0;let e=Math.imul(s^s>>>15,1|s);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},Tt=(s,e=document)=>e.querySelector(s),At=(s,e=document)=>[...e.querySelectorAll(s)],ud=new je,wb=new Wt,Tb=new Cn,Ab=new D,Eb=new D,Ha=new Pe,Je=class{constructor(){this.p=[],this.n=[],this.c=[],this.g=[],this.i=[],this.stack=[]}geo(e,t,n={}){let i=n.at||[0,0,0],r=n.r||[0,0,0],a=n.s||[1,1,1];ud.compose(Ab.set(...i),wb.setFromEuler(Tb.set(...r)),Eb.set(...a)),this.base&&ud.premultiply(this.base);let o=ud.determinant()<0,l=e.clone().applyMatrix4(ud),c=l.attributes.position,h=l.attributes.normal,u=this.p.length/3,d=l.attributes.color;Ha.set(t||"#fff");for(let _=0;_<c.count;_++)this.p.push(c.getX(_),c.getY(_),c.getZ(_)),this.n.push(h.getX(_),h.getY(_),h.getZ(_)),d?this.c.push(d.getX(_),d.getY(_),d.getZ(_)):this.c.push(Ha.r,Ha.g,Ha.b),this.g.push(n.glow||0);let f=l.index,p=f?f.count:c.count;for(let _=0;_<p;_+=3){let g=f?f.getX(_):_,m=f?f.getX(_+1):_+1,v=f?f.getX(_+2):_+2;o?this.i.push(u+g,u+v,u+m):this.i.push(u+g,u+m,u+v)}return l.dispose(),this}box(e,t,n,i,r,a={}){return this.geo(new Pi(e,t,n),r,{...a,at:i})}cyl(e,t,n,i,r,a={}){return this.geo(new $i(e,t,n,a.seg||12,1,!!a.open),r,{...a,at:i})}ball(e,t,n,i={}){return this.geo(new Qi(e,i.seg||10,i.seg?Math.ceil(i.seg*.7):7),n,{...i,at:t})}rod(e,t,n,i,r={}){let a=new D(...e),o=new D(...t),l=o.clone().sub(a),c=l.length(),h=new $i(n,n,c,r.seg||5,1,!0);return h.applyQuaternion(new Wt().setFromUnitVectors(new D(0,1,0),l.normalize())),this.geo(h,i,{...r,at:a.add(o).multiplyScalar(.5).toArray()})}slab(e,t,n,i,r={}){let a=e instanceof di?e:new di(e.map(l=>new re(...l))),o=new or(a,{depth:t,bevelEnabled:!!r.bevel,bevelSize:r.bevel||0,bevelThickness:r.bevel||0,bevelSegments:2,curveSegments:r.seg||10});return o.translate(0,0,-t/2),this.geo(o,i,{...r,at:n})}within(e,t){let n=this.base;return this.base=n?n.clone().multiply(e):e,t(this),this.base=n,this}geometry(){let e=new at;return e.setAttribute("position",new Fe(this.p,3)),e.setAttribute("normal",new Fe(this.n,3)),e.setAttribute("color",new Fe(this.c,3)),e.setAttribute("glow",new Fe(this.g,1)),e.setIndex(this.i),e.computeBoundingSphere(),e}mesh(e,t=!0){let n=new Lt(this.geometry(),e);return n.castShadow=n.receiveShadow=t,n}},lx=(s=0,e=0,t=0,n=0,i=1)=>new je().compose(new D(s,e,t),new Wt().setFromEuler(new Cn(0,n,0)),new D(i,i,i));function Jt(s={}){let e={uGlow:{value:s.night||0},uLift:{value:s.lift||0}},t=new ji({vertexColors:!0,roughness:s.rough??.58,metalness:s.metal||0,side:s.side||mi,transparent:!!s.transparent});return t.u=e,t.onBeforeCompile=n=>{Object.assign(n.uniforms,e),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float glow;varying float vG;varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vG=glow;vO=position;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vG;varying vec3 vO;uniform float uGlow,uLift;float gH(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float gN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(gH(i),gH(i+vec2(1,0)),f.x),mix(gH(i+vec2(0,1)),gH(i+vec2(1,1)),f.x),f.y);}`).replace("#include <color_fragment>",`#include <color_fragment>
`+(s.grain?"{vec2 q=vO.xy+vO.zz*.37;float n=gN(q*vec2(13.,41.))*.5+gN(q*vec2(47.,29.))*.5;diffuseColor.rgb*=1.+(n-.5)*"+s.grain.toFixed(3)+";}":"")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vec3(1.,.66,.3)*vG*uGlow+diffuseColor.rgb*uLift;`)},t.customProgramCacheKey=()=>"p"+(s.grain||0),t}function pn(s,e={}){let t=new ur(e.sky||"#ffffff",e.ground||"#8f86b0",e.fill??1.5),n=new mr(e.sun||"#fff3df",e.power??2.6);if(n.position.set(...e.from||[6,10,7]),e.shadow){n.castShadow=!0;let i=e.shadow;n.shadow.mapSize.set(e.map||1024,e.map||1024),Object.assign(n.shadow.camera,{left:-i,right:i,top:i,bottom:-i,near:.5,far:i*6}),n.shadow.bias=-4e-4,n.shadow.normalBias=.03,n.shadow.radius=e.soft||4}return s.add(t,n,n.target),{h:t,d:n}}var cx=s=>{let e=document.createElement("canvas");e.width=4,e.height=512;let t=e.getContext("2d"),n=t.createLinearGradient(0,0,0,512);for(let[r,a]of s)n.addColorStop(r,a);t.fillStyle=n,t.fillRect(0,0,4,512);let i=new Ss(e);return i.colorSpace=tn,i},Rp=(s,e,t=1)=>{let n=document.createElement("canvas");n.width=n.height=256;let i=n.getContext("2d"),r=i.createRadialGradient(128,128,0,128,128,128);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.12,"rgba(255,255,255,.75)"),r.addColorStop(.4,"rgba(255,255,255,.2)"),r.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=r,i.fillRect(0,0,256,256);let a=new nr(new vs({map:new Ss(n),color:s,transparent:!0,opacity:t,blending:vr,depthWrite:!1,fog:!1}));return a.scale.setScalar(e),a};function is(s,e,t={}){let n=new on(512,512,{samples:0,type:On}),i=new Zt,r=new je,a={t:{value:0},map:{value:n.texture},tm:{value:r},deep:{value:new Pe(t.deep||"#3d5f96")},sky:{value:new Pe(t.sky||"#cfe2f7")},sun:{value:new Pe(t.sun||"#fff1d6")},dir:{value:new D(.4,.5,.6).normalize()},glit:{value:t.glitter??.8},mir:{value:t.mirror??.75},scale:{value:t.scale||1},fogA:{value:t.fog?.[0]||1e5},fogB:{value:t.fog?.[1]||2e5},fogC:{value:new Pe(t.fogColor||"#fff")},amp:{value:t.amp??1}},o=t.geometry||new fi(s,e).rotateX(-Math.PI/2),l=new yn({uniforms:a,transparent:!!t.transparent,vertexShader:"uniform mat4 tm;varying vec4 vR;varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vR=tm*w;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform float t,glit,mir,scale,fogA,fogB,amp;uniform sampler2D map;uniform vec3 deep,sky,sun,dir,fogC;varying vec4 vR;varying vec3 vW;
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
  }`}),c=new Lt(o,l);return c.u=a,c.rt=n,c.reflect=(h,u,d,f=512)=>{n.width!==f&&n.setSize(f,f);let p=c.position.y,_=d.getWorldPosition(new D),g=d.getWorldDirection(new D);i.fov=d.fov,i.aspect=d.aspect,i.near=d.near,i.far=d.far,i.projectionMatrix.copy(d.projectionMatrix),i.position.set(_.x,2*p-_.y,_.z),i.up.set(0,1,0),i.lookAt(_.x+g.x,2*p-_.y-g.y,_.z+g.z),i.updateMatrixWorld(),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(i.projectionMatrix).multiply(i.matrixWorldInverse);let m=u.background,v=h.getClearAlpha(),M=h.shadowMap.autoUpdate;u.background=null,c.visible=!1,h.shadowMap.autoUpdate=!1,h.setRenderTarget(n),h.setClearAlpha(0),h.clear(),h.render(u,i),h.setRenderTarget(null),h.setClearAlpha(v),c.visible=!0,u.background=m,h.shadowMap.autoUpdate=M},c}function Wa(s,e){let t={t:{value:0},k:{value:1}},n=new fi(s*1.9,e*4,1,1).rotateX(-Math.PI/2);n.translate(-s*.42,.02,0);let i=new Lt(n,new yn({transparent:!0,depthWrite:!1,uniforms:t,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float t,k;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  void main(){float x=1.-v.x,y=abs(v.y-.5)*2.;float w=.2+x*.62;float e=smoothstep(.13,.0,abs(y-w))*smoothstep(.02,.12,x)*(1.-x);float c=smoothstep(.25,.0,y)*smoothstep(.55,.62,x)*(1.-smoothstep(.62,1.,x));float f=n(vec2(x*46.+t*5.,v.y*34.))*.6+n(vec2(x*110.+t*9.,v.y*80.))*.4;gl_FragColor=vec4(vec3(.96,.98,1.),clamp((e*1.1+c)*smoothstep(.36,.72,f)*k,0.,.85));}`}));return i.u=t,i}function hx(s,e,t,n,i){let r=e.map(b=>b.clone().project(t));if(r.some(b=>b.z>1||b.z<-1))return s.style.visibility="hidden",!1;let[a,o,l,c]=r.map(b=>[(b.x*.5+.5)*n,(-b.y*.5+.5)*i]),h=s.offsetWidth,u=s.offsetHeight,d=o[0]-l[0],f=c[0]-l[0],p=a[0]-o[0]+l[0]-c[0],_=o[1]-l[1],g=c[1]-l[1],m=a[1]-o[1]+l[1]-c[1],v=d*g-f*_;if(Math.abs(v)<1e-6)return s.style.visibility="hidden",!1;let M=(p*g-f*m)/v,y=(d*m-p*_)/v,w=[(o[0]-a[0]+M*o[0])/h,(o[1]-a[1]+M*o[1])/h,0,M/h,(c[0]-a[0]+y*c[0])/u,(c[1]-a[1]+y*c[1])/u,0,y/u,0,0,1,0,a[0],a[1],0,1];return s.style.visibility="visible",s.style.transform="matrix3d("+w.map(b=>+b.toFixed(7)).join(",")+")",!0}function ux(s=7,e=150){let t=new at,n=new Float32Array(s*e*3),i=new Float32Array(s*e),r=qt(8);for(let c=0;c<s*e;c++){let h=r()*6.283,u=r()*2-1,d=Math.sqrt(1-u*u),f=.72+r()*.3;n.set([Math.cos(h)*d*f,u*f,Math.sin(h)*d*f],c*3),i[c]=c/e|0}t.setAttribute("position",new bt(n,3)),t.setAttribute("b",new bt(i,1));let a={t:{value:0},c:{value:Array.from({length:s},()=>new xt(0,0,0,-99))},col:{value:Array.from({length:s},()=>new Pe)},px:{value:1},size:{value:9}},o=new ir(t,new yn({uniforms:a,transparent:!0,depthWrite:!1,blending:vr,vertexShader:`attribute float b;uniform float t,px,size;uniform vec4 c[${s}];uniform vec3 col[${s}];varying vec4 v;void main(){int i=int(b+.5);float a=t-c[i].w;float k=clamp(a/2.6,0.,1.);float e=1.-exp(-3.4*k);vec3 p=c[i].xyz+position*e*size;p.y-=k*k*size*.45;v=vec4(mix(vec3(1.),col[i],smoothstep(0.,.25,k)),a<0.||a>2.6?0.:pow(1.-k,1.4));vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=px*(1.-k*.5)/-q.z;}`,fragmentShader:`varying vec4 v;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(v.rgb,v.a*smoothstep(.5,.05,d));
  #include <colorspace_fragment>
  }`}));o.frustumCulled=!1,o.u=a;let l=0;return o.fire=(c,h,u)=>{a.c.value[l].set(c.x,c.y,c.z,u),a.col.value[l].set(h),l=(l+1)%s},o}var rx=["#2b1351","#87223c","#c39a6d","#f1e7d8","#4c6fa5","#17161c","#fbfaf8","#6b4a8a","#a84a5d","#33466e"],ax=["#f0c8a6","#d9a27a","#a86f4a","#7b4b32","#f5d9c0"];function ss(s,e,t=3){let n=new Je;n.geo(new lr([[.2,0],[.135,.6],[.09,.71],[0,.74]].map(u=>new re(...u)),7),"#fff");let i=new Je;i.geo(new Qi(.13,7,5),"#fff",{at:[0,.84,0]});let r=new ji({roughness:.75}),a=new ys(n.geometry(),r,s),o=new ys(i.geometry(),r,s),l=qt(t),c=new yt,h=new li;for(let u=0;u<s;u++)a.setColorAt(u,Ha.set(rx[l()*rx.length|0])),o.setColorAt(u,Ha.set(ax[l()*ax.length|0]));return a.castShadow=o.castShadow=!0,a.frustumCulled=o.frustumCulled=!1,h.add(a,o),h.put=(u,d,f,p,_=0,g=1)=>{c.position.set(d,f,p),c.rotation.set(0,_,0),c.scale.setScalar(Math.max(g,1e-4)),c.updateMatrix(),a.setMatrixAt(u,c.matrix),o.setMatrixAt(u,c.matrix)},h.done=(u=s)=>{a.count=o.count=u,a.instanceMatrix.needsUpdate=o.instanceMatrix.needsUpdate=!0},h}function dx(s,e={}){let t=document.createElement("canvas"),n=t.getContext("2d"),i=e.font||"64px 'Libre Caslon Text',Georgia,serif";n.font=i;let r=Math.ceil(n.measureText(s).width)+24;t.width=r,t.height=96,n.font=i,n.fillStyle=e.color||"#fff",n.textBaseline="middle",n.fillText(s,12,50);let a=new Ss(t);a.colorSpace=tn,a.anisotropy=4;let o=e.h||.3;return new Lt(new fi(o*r/96,o),new Kn({map:a,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}))}var Mc=[],Ft,ns,Ps=1,Is=Ge,ox=0,yc=0,vc=0,dd=0,Cp=0,Ot={x:0,y:0};addEventListener("pointermove",s=>{Ot.x=s.clientX/innerWidth*2-1,Ot.y=s.clientY/innerHeight*2-1},{passive:!0});function fx(){if(Ft)return Ft;try{Ft=new _c({antialias:!0,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1})}catch{return null}return Ft.outputColorSpace=tn,Ft.toneMapping=Pa,Ft.toneMappingExposure=1,Ft.shadowMap.enabled=!0,Ft.shadowMap.type=As,Ft.setClearColor(0,0),Ft.setPixelRatio(1),ns=Ft.domElement,ns.addEventListener("webglcontextlost",s=>{s.preventDefault(),document.documentElement.classList.remove("on3d")}),Ft}function hn(s,e,t={}){let n=Tt("[data-3d]",s)||s,i=t.direct?ns:document.createElement("canvas");i.className="c3",i.setAttribute("aria-hidden","true"),n.prepend(i);let r={el:s,box:n,cv:i,x:t.direct?null:i.getContext("2d"),make:e,o:t,on:!1,w:0,h:0,p:0,q:0,first:!0};return Mc.push(r),new IntersectionObserver(a=>{r.on=a[a.length-1].isIntersecting,r.on&&Ls()},{rootMargin:"12% 0px"}).observe(n),new ResizeObserver(()=>{r.size=!0,r.first=!0,Ls()}).observe(n),r}var Ls=()=>{Cp||(Cp=requestAnimationFrame(Rb))},px=s=>{Is=s,Ls()},Xa=()=>Is;addEventListener("scroll",Ls,{passive:!0});document.addEventListener("visibilitychange",()=>{yc=0,Ls()});function Cb(s){let e=(s.o.own&&Bn()?s.box:s.el).getBoundingClientRect(),t=e.height-innerHeight;return t>40&&!s.o.through?ve(-e.top/t):ve((innerHeight-e.top)/(innerHeight+e.height))}function Rb(s){if(Cp=0,document.hidden||!Ft)return;let e=yc?Math.min(.05,(s-yc)/1e3):.016,t=s-yc;yc=s,Is||(ox+=e);let n=!1,i=0;for(let r of Mc){if(!r.on)continue;r.s||(r.s=r.make(r),r.size=!0);let a=Math.min(devicePixelRatio||1,Bn()?1.6:1.5)*Ps*(r.o.res||1);(r.size||r.dpr!==a)&&(r.size=!1,r.dpr=a,r.w=Math.max(2,Math.round(r.box.clientWidth*a)),r.h=Math.max(2,Math.round(r.box.clientHeight*a)),r.x?(r.cv.width=r.w,r.cv.height=r.h):Ft.setSize(r.w,r.h,!1),r.s.camera.aspect=r.w/r.h,r.s.size?.(r.w/r.h,r),r.s.camera.updateProjectionMatrix()),r.p=Cb(r);let o=r.q;if(r.q=r.first||Ge?r.p:cn(r.q,r.p,7,e),Math.abs(r.q-r.p)<2e-4&&(r.q=r.p),Is&&!r.first&&r.q===o&&!r.wake)continue;r.wake=!1,r.x&&(ns.width<r.w||ns.height<r.h)&&Ft.setSize(Math.max(ns.width,r.w),Math.max(ns.height,r.h),!1),r.s.frame({t:ox,dt:Is?.016:e,p:r.q,first:r.first,still:Is,v:r}),r.first=!1;let l=ns.height-r.h;r.s.before&&r.s.before(Ft,r),Ft.setViewport(0,l,r.w,r.h),Ft.setScissor(0,l,r.w,r.h),Ft.setScissorTest(!0),Ft.render(r.s.scene,r.s.camera),Ft.setScissorTest(!1),r.x&&(r.x.clearRect(0,0,r.w,r.h),r.x.drawImage(ns,0,0,r.w,r.h,0,0,r.w,r.h)),r.shown||(r.shown=!0,r.box.classList.add("drawn")),i++,Is&&r.q!==r.p&&(n=!0)}Is||(n=Mc.some(r=>r.on),i&&t<400&&(t>27?(vc++,dd=0):t<18.5&&(dd++,vc=Math.max(0,vc-.25)),vc>22&&Ps>.55&&(Ps=Math.max(.55,Ps-.12),vc=0),dd>500&&Ps<1&&(Ps=Math.min(1,Ps+.08),dd=0))),(n||Mc.some(r=>r.on&&r.wake))&&Ls()}var mx=()=>({quality:Ps,views:Mc.map(s=>({on:s.on,p:+s.p.toFixed(3),w:s.w,h:s.h})),info:Ft&&{calls:Ft.info.render.calls,tris:Ft.info.render.triangles}}),Sc=(s,e,t,n)=>{let i=s.clone().project(e);return[(i.x*.5+.5)*t,(-i.y*.5+.5)*n,i.z]};var Pb=[[-.233,51.4712],[-.223,51.47],[-.216,51.469],[-.202,51.464],[-.188,51.465],[-.18,51.4745],[-.1725,51.4811],[-.167,51.483],[-.15,51.4848],[-.144,51.4845],[-.127,51.487],[-.1248,51.4915],[-.1235,51.5015],[-.1205,51.5055],[-.1169,51.5086],[-.104,51.5106],[-.097,51.5095],[-.0877,51.5079],[-.0795,51.507],[-.0735,51.504],[-.06,51.503],[-.05,51.502],[-.036,51.5085],[-.0285,51.505],[-.029,51.495],[-.023,51.487],[-.0095,51.4835],[-.001,51.4865],[.001,51.495],[-.001,51.5055],[.005,51.508],[.0085,51.502],[.019,51.495],[.0367,51.497],[.047,51.4985],[.06,51.497]],gx=1.45,kt=15,zn=(s,e)=>new U.Vector3((s+.223)*4440*gx,0,((51.5106-e)*4440/.6225+78)*gx),qn=new U.CatmullRomCurve3(Pb.map(s=>zn(...s)),!1,"centripetal");qn.arcLengthDivisions=1200;var wr=1400,bc=qn.getSpacedPoints(wr),d2=qn.getLength(),Bi=s=>{let e=0,t=1e9;for(let n=0;n<=wr;n++){let i=(bc[n].x-s.x)**2+(bc[n].z-s.z)**2;i<t&&(t=i,e=n)}return{u:e/wr,d:Math.sqrt(t)}},Mi=s=>qn.getPointAt(ve(s)),Si=s=>qn.getTangentAt(ve(s,.001,.999)),Bt=(s,e)=>Bi(zn(s,e)).u,fd=(s,e,t)=>{let n=Mi(s),i=Si(s);return{x:n.x-i.z*e*(kt+t),z:n.z+i.x*e*(kt+t),ry:Math.atan2(-i.z,i.x)}},_x=[],vx=s=>{let e=Jt(s);return _x.push(e),e},wc=[],qa=(s,e,t)=>wc.push([s,e,t]);function Ya(s,e){let t=Bt(-.0755,51.5055),n=Mi(t),i=Si(t),r=Math.atan2(-i.z,i.x)+Math.PI/2,a=new Je,o="#d8cbb4",l="#5b6f8c",c="#6fb3cf",h="#f4f3ee";for(let f of[1,-1]){let p=f*7.6;a.box(5.4,3.2,7.4,[p,1.2,0],"#b9ab95").box(4,12.4,4.4,[p,8.6,0],o);for(let m of[1,-1])for(let v of[1,-1])a.cyl(.72,.78,15.4,[p+m*1.9,9.4,v*2.1],"#e4d9c4",{seg:8}).cyl(.02,.8,2.7,[p+m*1.9,18.4,v*2.1],l,{seg:8}).cyl(.03,.03,.9,[p+m*1.9,20,v*2.1],F.gold,{seg:4});a.geo(new U.ConeGeometry(2.9,4.2,4),l,{at:[p,17,0],r:[0,Math.PI/4,0]}).cyl(.05,.05,1.6,[p,19.6,0],F.gold,{seg:4});for(let m of[1,-1]){for(let[v,M]of[[5.7,1.6],[8.6,1.5],[11.3,1.5]])for(let y=-1;y<=1;y++)a.box(.55,M,.1,[p+y*.95,v,m*2.22],"#4a4a63",{glow:.9});a.box(2.6,.9,.12,[p,14.2,m*2.2],"#efe6d3")}for(let m of[1,-1])for(let v of[5.7,8.6,11.3])a.box(.1,1.4,.9,[p+m*2.02,v,0],"#4a4a63",{glow:.9});a.box(4.6,.3,5,[p,10,0],"#efe6d3").box(4.6,.3,5,[p,7.2,0],"#efe6d3").box(4.7,.35,5.1,[p,14.9,0],"#efe6d3");let _=f*9.4,g=f*20;a.box(10.8,.5,4.2,[(_+g)/2,4.1,0],c),a.box(10.8,.16,3.6,[(_+g)/2,4.42,0],"#8d8896");for(let m of[2,-2]){let v;for(let M=0;M<=10;M++){let y=M/10,w=[ye(_,g,y),4.6+7.4*Math.pow(1-y,2.1),m];v&&(a.rod(v,w,.17,c),a.rod([v[0],v[1]-.8*(1-y),m],[w[0],w[1]-.8*(1-y),m],.1,h)),a.rod([w[0],4.3,m],w,.05,h),v=w}}a.box(3.4,7,5.2,[f*21.4,4,0],o),a.geo(new U.ConeGeometry(2.9,2.2,4),l,{at:[f*21.4,8.6,0],r:[0,Math.PI/4,0]})}for(let f of[1.35,-1.35]){a.box(11.4,1.1,.9,[0,12.6,f],h).box(11.4,.16,1.1,[0,13.2,f],c).box(11.4,.16,1.1,[0,12.05,f],c);for(let p=0;p<9;p++)a.box(.7,.6,.95,[-4.8+p*1.2,12.62,f],"#7fb7d0",{glow:.35})}let u=new U.Group;u.add(a.mesh(e,!1));let d=[1,-1].map(f=>{let p=new Je;p.box(5.7,.45,4,[-f*2.85,0,0],c).box(5.7,.14,3.4,[-f*2.85,.28,0],"#8d8896");for(let g of[1.95,-1.95]){p.box(5.7,.5,.1,[-f*2.85,.55,g],h);for(let m=0;m<5;m++)p.box(.1,.5,.14,[-f*(.6+m*1.1),.55,g],c)}let _=p.mesh(e,!1);return _.position.set(f*5.7,4,0),_.userData.s=f,u.add(_),_});return u.position.set(n.x,0,n.z),u.rotation.y=r,s.add(u),qa(n.x,n.z,30),{u:t,open:f=>d.forEach(p=>p.rotation.z=-p.userData.s*f*1.32),group:u}}function pd(s,e){let t=Bt(-.1205,51.5035),n=fd(t,1,-1.5),i=new U.Group,r=new U.Group,a=new Je,o=new Je,l=13,c=32;a.geo(new U.TorusGeometry(l,.17,6,96),F.white).geo(new U.TorusGeometry(l-1.1,.12,5,96),F.white,{at:[0,0,.55]}).geo(new U.TorusGeometry(l-1.1,.12,5,96),F.white,{at:[0,0,-.55]});for(let h=0;h<c;h++){let u=h/c*Math.PI*2,d=Math.cos(u),f=Math.sin(u);a.rod([0,0,h%2?.5:-.5],[d*(l-1.1),f*(l-1.1),h%2?.55:-.55],.025,"#e6e9f2",{seg:3}),a.rod([d*l,f*l,0],[d*(l-1.1),f*(l-1.1),.55],.06,F.white,{seg:3}).rod([d*l,f*l,0],[d*(l-1.1),f*(l-1.1),-.55],.06,F.white,{seg:3}),a.geo(new U.SphereGeometry(.62,10,7),"#9fc4e8",{at:[d*(l+.85),f*(l+.85),0],s:[1,.72,.72],r:[0,0,0],glow:.75})}return a.cyl(.55,.55,2.6,[0,0,0],F.white,{r:[Math.PI/2,0,0]}),o.rod([0,l+3.2,0],[-6.4,0,-7],.36,F.white,{seg:8}).rod([0,l+3.2,0],[6.4,0,-7],.36,F.white,{seg:8}).cyl(.4,.4,3,[0,l+3.2,-1],F.white,{r:[Math.PI/2,0,0]}).box(17,1.1,2.4,[0,.9,1],"#cfd3de").box(9,1.6,3,[0,1.4,-8],"#cfd3de"),r.add(a.mesh(e,!1)),r.position.y=l+3.2,i.add(r,o.mesh(e,!1)),i.position.set(n.x,0,n.z),i.rotation.y=n.ry+Math.PI,s.add(i),qa(n.x,n.z,17),{u:t,wheel:r,group:i,R:l+.85,n:c}}function Pp(s,e){let t=Bt(-.124,51.4995),n=fd(t,-1,5),i=new Je,r="#dcc79c",a="#b79d6d";i.box(24,5,6,[-14,3.2,0],r).box(24,.4,6.4,[-14,5.8,0],a);for(let c=0;c<22;c++)for(let h of[3.05,-3.05]){i.box(.24,6.6,.24,[-25.5+c*1.1,4,h],a),i.cyl(.01,.2,.9,[-25.5+c*1.1,7.6,h],a,{seg:4});for(let u of[2.4,4.4])i.box(.5,1.2,.08,[-25+c*1.1,u,h],"#57506a",{glow:.8})}i.box(5,15,5,[-27.6,8,-1.5],r);for(let c of[1,-1])for(let h of[1,-1])i.cyl(.5,.5,17,[-27.6+c*2.4,8.6,-1.5+h*2.4],a,{seg:6}).cyl(.01,.6,1.8,[-27.6+c*2.4,18,-1.5+h*2.4],"#6d6a72",{seg:6});i.cyl(.06,.06,4,[-27.6,17.5,-1.5],F.white),i.cyl(1.2,1.5,5,[-14,8,0],r,{seg:8}).cyl(.02,1.3,5,[-14,13,0],"#6d6a72",{seg:8}),i.box(3,17,3,[1,9.4,0],r);for(let c of[1,-1])for(let h of[1,-1])i.box(.36,18,.36,[1+c*1.45,9.8,h*1.45],a);i.box(3.5,3.5,3.5,[1,18.8,0],"#e9d8b2");for(let c=0;c<4;c++){let h=c*Math.PI/2;i.cyl(1.35,1.35,.12,[1+Math.sin(h)*1.78,18.8,Math.cos(h)*1.78],"#fffaf0",{seg:22,r:[Math.PI/2*Math.cos(h),0,-Math.PI/2*Math.sin(h)],glow:.75}),i.within(new U.Matrix4().makeRotationY(h).premultiply(new U.Matrix4().makeTranslation(1,18.8,0)),u=>u.box(.12,.95,.05,[0,.4,1.88],F.deep).box(.65,.12,.05,[.28,0,1.88],F.deep))}i.geo(new U.ConeGeometry(2.6,2.4,4),"#4d5a63",{at:[1,21.7,0],r:[0,Math.PI/4,0]}).box(1.7,1.3,1.7,[1,23,0],F.gold).geo(new U.ConeGeometry(1.35,3.6,4),"#4d5a63",{at:[1,25.3,0],r:[0,Math.PI/4,0]}).cyl(.05,.05,1.6,[1,27.6,0],F.gold);let o=i.mesh(e,!1);o.position.set(n.x,0,n.z),o.rotation.y=n.ry,s.add(o);let l=new U.Vector3(-13,0,0).applyAxisAngle(new U.Vector3(0,1,0),n.ry);return qa(n.x+l.x,n.z+l.z,20),qa(n.x,n.z,9),{u:t}}function yi(s,e,t,n,i,r={}){let a=Bt(t,n),o=Mi(a),l=Si(a),c=new Je,h=r.n||3,u=2*kt/h,d=r.y||5.2;c.box(2*kt+16,.5,r.w||3.4,[0,d+.1,0],i);for(let p of[1,-1])c.box(2*kt+16,.5,.14,[0,d+.55,p*(r.w||3.4)/2],r.rail||F.white);if(!r.thin)for(let p=0;p<h;p++){let _=-kt+u*(p+.5),g=new U.Shape;g.moveTo(-u/2,d),g.lineTo(-u/2,1.4),g.absellipse(0,1.4,u/2-.35,d-1.75,Math.PI,0,!0),g.lineTo(u/2,1.4),g.lineTo(u/2,d),g.closePath(),c.slab(g,(r.w||3.4)*.9,[_,0,0],r.side||i,{seg:14})}for(let p=1;p<h;p++)c.box(r.thin?.5:1.1,d,r.w?r.w+.6:4.2,[-kt+u*p,d/2-1.2,0],r.pier||F.stone);if(r.lamps!==0)for(let p=0;p<=8;p++)for(let _ of[1,-1])c.ball(.16,[-kt+p*kt/4,d+1.4,_*(r.w||3.4)/2],"#fff3d6",{seg:5,glow:2}).cyl(.03,.03,.7,[-kt+p*kt/4,d+1,_*(r.w||3.4)/2],"#3a3648",{seg:3});if(r.cable)for(let p of[-7,7])for(let _ of[1,-1]){c.box(.5,11,.5,[p,7,_*1.9],r.cable);for(let g=1;g<6;g++)for(let m of[1,-1])c.rod([p,12,_*1.9],[p+m*g*1.7,d,_*1.9],.04,F.white,{seg:3})}let f=c.mesh(e,!1);f.position.set(o.x,0,o.z),f.rotation.y=Math.atan2(-l.z,l.x)+Math.PI/2,s.add(f)}function Ib(s,e){let t=new Je,n=(i,r,a,o,l=0)=>{let c=zn(i,r),h=Bi(c);if(h.d<kt+a*.8){let u=Mi(h.u),d=(kt+a*.8+1)/Math.max(h.d,.1);c.x=u.x+(c.x-u.x)*d,c.z=u.z+(c.z-u.z)*d}qa(c.x,c.z,a+2),t.within(lx(c.x,1,c.z,l),o)};n(-.146,51.482,10,i=>{i.box(16,7,9,[0,3.5,0],"#a9674c").box(12,9,6,[0,4.5,0],"#b87456");for(let r of[1,-1])for(let a of[1,-1])i.box(3,10.5,3,[r*6.6,5.2,a*3.4],"#a9674c").cyl(.75,1.1,9,[r*6.6,14.6,a*3.4],"#f3efe6",{seg:14}).cyl(.8,.8,.5,[r*6.6,19,a*3.4],"#e3ddd0",{seg:14});for(let r=0;r<7;r++)for(let a of[1,-1])i.box(.7,4.6,.1,[-4.2+r*1.4,5,a*3.05+a*1.5],"#5c4b60",{glow:.8})}),n(-.0985,51.5138,10,i=>{i.box(17,5,6,[0,2.5,0],"#e5dfd2").box(6,5,13,[1,2.5,0],"#e5dfd2").cyl(3.1,3.3,4.4,[1,7,0],"#eee9dd",{seg:20});for(let r=0;r<16;r++){let a=r/16*6.283;i.cyl(.16,.16,3,[1+Math.cos(a)*3.5,7.2,Math.sin(a)*3.5],"#fff",{seg:5})}i.geo(new U.SphereGeometry(3.05,22,10,0,6.3,0,1.57),"#8fa3b0",{at:[1,9.2,0],s:[1,1.12,1]}).cyl(.6,.7,1.7,[1,13.2,0],"#eee9dd",{seg:10}).ball(.35,[1,14.5,0],F.gold);for(let r of[2.4,-2.4])i.box(1.7,8.4,1.7,[-7.6,4.2,r],"#eee9dd").cyl(.3,.9,2,[-7.6,9.4,r],"#8fa3b0",{seg:8})}),n(-.0803,51.5145,6,i=>{let r=[];for(let a=0;a<=14;a++){let o=a/14;r.push(new U.Vector2(3.1*Math.pow(Math.sin(Math.PI*(.2+.8*o)),.72)*(o>.98?.04:1),o*21))}i.geo(new U.LatheGeometry(r,22),"#7fa3b8",{glow:.18});for(let a=0;a<11;a++)for(let o of[1,-1]){let l;for(let c=0;c<=14;c++){let h=c/14,u=a/11*6.283+o*h*3,d=r[c].x+.05,f=[Math.cos(u)*d,h*21,Math.sin(u)*d];l&&c<14&&i.rod(l,f,.05,"#dbe8ef",{seg:3}),l=f}}}),n(-.0835,51.5113,6,i=>{let r=new U.Shape;r.moveTo(-2.4,0),r.lineTo(2.4,0),r.quadraticCurveTo(2.6,9,3.6,18),r.quadraticCurveTo(0,20.6,-3.6,18),r.quadraticCurveTo(-2.6,9,-2.4,0),i.slab(r,4.4,[0,0,0],"#93a9bb",{glow:.15});for(let a=0;a<14;a++)for(let o of[1,-1])i.box(4.7+a*.12,.12,.06,[0,1.2+a*1.2,o*2.22],"#eaf1f5")}),n(-.0822,51.5138,5,i=>{i.slab([[-2.6,0],[3.2,0],[-1.6,24],[-2.6,24]],4.6,[0,0,0],"#86a0b6",{glow:.15});for(let r=0;r<9;r++)i.box(5.9-r*.55,.1,4.7,[.3-r*.27,1.5+r*2.4,0],"#dfe9ef")}),n(-.083,51.5162,5,i=>{i.box(4.4,26,4.4,[0,13,0],"#7690ab",{glow:.15});for(let r=0;r<12;r++)i.box(4.5,.1,4.5,[0,1.5+r*2.1,0],"#d7e3ec")}),n(-.0865,51.504,8,i=>{for(let r=0;r<4;r++){let a=r*Math.PI/2+.4;i.geo(new U.ConeGeometry(4.6-r*.12,37-r*1.7,4),r%2?"#a9c6da":"#8fb2cb",{at:[Math.cos(a)*.35,18.5-r*.85,Math.sin(a)*.35],r:[0,Math.PI/4+.12*r,0],glow:.14})}}),n(-.0762,51.5085,7,i=>{i.box(6,4.6,6,[0,2.3,0],"#e8ddc6");for(let r of[1,-1])for(let a of[1,-1])i.box(1.5,6,1.5,[r*3,3,a*3],"#e8ddc6").geo(new U.SphereGeometry(.85,10,6,0,6.3,0,1.6),"#5f7488",{at:[r*3,6,a*3]});i.box(13,1.8,.6,[0,.9,6],"#cdbf9f").box(13,1.8,.6,[0,.9,-6],"#cdbf9f").box(.6,1.8,12,[6.4,.9,0],"#cdbf9f").box(.6,1.8,12,[-6.4,.9,0],"#cdbf9f")}),n(-.0196,51.505,14,i=>{let r=(a,o,l,c,h,u)=>{i.box(l,c,l,[a,c/2,o],h,{glow:.16});for(let d=0;d<c/2-1;d++)i.box(l+.08,.1,l+.08,[a,1.4+d*2,o],"#dfe8ee");u&&i.geo(new U.ConeGeometry(l*.72,3.2,4),"#c8d4dc",{at:[a,c+1.6,o],r:[0,Math.PI/4,0]}).ball(.2,[a,c+3.4,o],"#fff",{glow:2,seg:5})};r(0,0,5,27,"#8ea2b6",1),r(-7,3,4.4,22,"#7e9ab3"),r(7,2,4.4,22,"#7e9ab3"),r(-6,-6,4,17,"#93a6b5"),r(6,-6,4,19,"#a5b3c4"),r(0,8,4,14,"#8197ad")}),n(-.0065,51.4805,12,i=>{for(let r of[6,-6]){i.box(7,4,15,[r,2,0],"#efe9dc").box(7.4,.4,15.4,[r,4.1,0],"#d8cfbd").cyl(1.3,1.4,3,[r*.72,6,-6],"#f6f2e8",{seg:12}).geo(new U.SphereGeometry(1.35,14,8,0,6.3,0,1.57),"#8494a1",{at:[r*.72,7.4,-6],s:[1,1.25,1]}).cyl(.2,.2,1.2,[r*.72,9.4,-6],F.gold,{seg:6});for(let a=0;a<13;a++)i.cyl(.2,.2,3.2,[r-Math.sign(r)*3.8,1.6,-6.6+a*1.1],"#fff",{seg:6});for(let a=0;a<6;a++)i.box(.08,1.6,.8,[r+Math.sign(r)*3.55,2.4,-6+a*2.4],"#57506a",{glow:.8})}}),n(-.0125,51.4822,6,i=>{i.slab([[-6,1],[-5.6,3],[5,3],[7.4,3.6],[5.4,1]],1.9,[0,0,0],"#2a2530"),i.box(13,.8,4,[0,.4,0],"#9fc0d6",{glow:.6});for(let[r,a]of[[-3.6,13],[0,15],[3.6,14]]){i.cyl(.09,.14,a,[r,3+a/2,0],"#c08a4a",{seg:5});for(let o=0;o<4;o++)i.cyl(.05,.05,5-o*.9,[r,5.4+o*2.4,0],"#c08a4a",{seg:4,r:[Math.PI/2,0,0]});i.rod([r,3+a,0],[r+2.6,3,.8],.02,"#5b5060",{seg:3}).rod([r,3+a,0],[r+2.6,3,-.8],.02,"#5b5060",{seg:3})}i.rod([6,3.4,0],[10,5.4,0],.09,"#c08a4a")}),n(.0032,51.503,16,i=>{i.geo(new U.SphereGeometry(20,40,10,0,6.3,0,.78),"#fbfbfd",{at:[0,-13.6,0],s:[1,1,1],glow:.1}).cyl(14.1,14.1,1.4,[0,.4,0],"#e2e5ee",{seg:40});for(let r=0;r<12;r++){let a=r/12*6.283,o=Math.cos(a),l=Math.sin(a);i.rod([o*8.4,3,l*8.4],[o*10.8,12.5,l*10.8],.24,"#f0b429").rod([o*10.8,12.5,l*10.8],[o*14,1,l*14],.035,"#8c8a99",{seg:3}).rod([o*10.8,12.5,l*10.8],[o*4.5,6,l*4.5],.035,"#8c8a99",{seg:3}),i.ball(.2,[o*10.8,12.7,l*10.8],"#ff8a7a",{glow:2,seg:5})}}),n(-.2134,51.4656,5,i=>{i.box(7,3,3.4,[1,1.5,0],"#d7c7a6").box(2.4,6.4,2.4,[-3.4,3.2,0],"#cbb892");for(let r of[1,-1])for(let a of[1,-1])i.cyl(.01,.24,1,[-3.4+r,6.9,a],"#b8a57e",{seg:4})}),s.add(t.mesh(e,!1))}function Lb(s,e){let t=Bt(.0367,51.497),n=Mi(t),i=Si(t),r=new Je;for(let l=-2;l<=2;l++){let c=l*7.2;r.box(1.9,3.4,9,[c,.8,0],"#cfc6b8");let h=new U.Shape;h.moveTo(-4.4,0),h.quadraticCurveTo(-4,5.2,1.2,5.6),h.quadraticCurveTo(4.6,4.2,4.6,0),h.closePath(),r.slab(h,2,[c,2.5,0],"#dfe6ee",{r:[0,Math.PI/2,0],bevel:.12,seg:14});for(let u=0;u<4;u++)r.box(2.3,.1,.1,[c,3.4+u*1,3-u*1.3],"#9aa7b8");r.box(1,.5,.1,[c,4.4,-4.5],"#ffd9a0",{glow:1.6}).ball(.2,[c,8.3,-1],"#ff5a4a",{glow:2.4,seg:6})}let a=vx({rough:.5}),o=r.mesh(a,!1);return o.position.set(n.x,0,n.z),o.rotation.y=Math.atan2(-i.z,i.x)+Math.PI/2,s.add(o),{u:t,group:o,lit:a}}function Db(){let s=Ds,e=document.createElement("canvas");e.width=2048,e.height=768;let t=e.getContext("2d"),n=2048/s.w,i=g=>(g.x-s.x)*n,r=g=>(g.z-s.z)*(768/s.d),a=qt(5);t.fillStyle="#fff",t.fillRect(0,0,2048,768);let o=()=>{t.beginPath(),bc.forEach((g,m)=>t[m?"lineTo":"moveTo"](i(g),r(g)))};t.fillStyle="#e7e2ea",t.fillRect(0,0,2048,768),t.strokeStyle="#f6f3f6";for(let g=0;g<220;g++){t.lineWidth=1+a()*2,t.beginPath();let m=a()*2048,v=a()*768,M=a()*6.3;t.moveTo(m,v),t.lineTo(m+Math.cos(M)*260,v+Math.sin(M)*260),t.stroke()}for(let[g,m,v,M]of Ip){let y=zn(g,m);t.fillStyle="#a9c79a",t.beginPath(),t.ellipse(i(y),r(y),v*n,M*n,0,0,7),t.fill()}t.lineJoin=t.lineCap="round",o(),t.lineWidth=(2*kt+8)*n,t.strokeStyle="#d3c8c4",t.stroke();let l=new U.CanvasTexture(e);l.colorSpace=U.SRGBColorSpace,l.anisotropy=8;let c=document.createElement("canvas");c.width=4096,c.height=1536;let h=c.getContext("2d");h.scale(2,2),h.fillStyle="#fff",h.fillRect(0,0,2048,768),h.lineJoin=h.lineCap="round",h.beginPath(),bc.forEach((g,m)=>h[m?"lineTo":"moveTo"](i(g),r(g))),h.lineWidth=2*kt*n,h.strokeStyle="#000",h.stroke();let u=new U.CanvasTexture(c);u.generateMipmaps=!1,u.minFilter=U.LinearFilter;let d=new U.Mesh(new U.PlaneGeometry(s.w,s.d).rotateX(-Math.PI/2),new U.MeshStandardMaterial({map:l,alphaMap:u,alphaTest:.5,roughness:.95}));d.position.set(s.x+s.w/2,1,s.z+s.d/2);let f=[],p=[];for(let g of[1,-1]){let m=-1;for(let v=0;v<=wr;v+=2){let M=bc[v],y=Si(v/wr),w={x:M.x-y.z*g*kt,z:M.z+y.x*g*kt};if(Bi(w).d<kt-.35){m=-1;continue}let b=f.length/3;f.push(w.x,1.02,w.z,w.x,-.8,w.z),m>=0&&p.push(m,m+1,b,b,m+1,b+1),m=b}}let _=new U.BufferGeometry;return _.setAttribute("position",new U.Float32BufferAttribute(f,3)),_.setIndex(p),_.computeVertexNormals(),[d,new U.Mesh(_,new U.MeshStandardMaterial({color:"#b5a9a4",roughness:.9,side:U.DoubleSide}))]}var Ip=[[-.219,51.4745,26,20],[-.2255,51.4655,22,14],[-.156,51.4795,30,13],[-.205,51.469,18,12],[-.13,51.5035,22,8],[-.001,51.4775,26,13],[-.193,51.46,18,10],[.03,51.501,16,8]],Ds=(()=>{let s=zn(-.248,51.529),e=zn(.075,51.45);return{x:s.x,z:s.z,w:e.x-s.x,d:e.z-s.z}})();function Nb(){let s=qt(11),e=[],t=Ds,n=["#f6f1ec","#ece3dd","#e3d9e0","#dccbbd","#d3ab95","#d9ddea","#efe8f3","#c99c84","#e4deee"],i=zn(-.0196,51.505),r=zn(-.083,51.514);for(let u=t.x+10;u<t.x+t.w-10;u+=6.6)for(let d=t.z+10;d<t.z+t.d-10;d+=6.6){let f={x:u+(s()-.5)*2.6,z:d+(s()-.5)*2.6},p=Bi(f);if(p.d<kt+4.2||p.d>95||s()<(p.d-kt)/150||wc.some(y=>(y[0]-f.x)**2+(y[1]-f.z)**2<y[2]**2)||Ip.some(y=>{let w=zn(y[0],y[1]);return((f.x-w.x)/(y[2]+2))**2+((f.z-w.z)/(y[3]+2))**2<1}))continue;let g=Math.exp(-((f.x-r.x)**2+(f.z-r.z)**2)/2600),m=Math.exp(-((f.x-i.x)**2+(f.z-i.z)**2)/1500),v=(1.6+s()*3.2+Math.pow(s(),5)*7)*(1+g*1.7+m*2)*(p.d<kt+13?.92:1),M=Si(p.u);e.push([f.x,f.z,3.6+s()*2.4,v,3.6+s()*2.4,Math.atan2(-M.z,M.x),n[s()*n.length|0]])}let a={night:{value:0}},o=new U.MeshStandardMaterial({roughness:.8});o.u=a,o.onBeforeCompile=u=>{u.uniforms.night=a.night,u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vL,vN2;varying float vI;varying vec3 vS;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vS=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vL=(position+vec3(0.,.5,0.))*vS;vN2=normal;vI=fract(sin(dot(instanceMatrix[3].xz,vec2(12.9898,78.233)))*43758.5453);`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vL,vN2;varying float vI;varying vec3 vS;uniform float night;float hs(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5453);}`).replace("#include <color_fragment>",`#include <color_fragment>
      float wall=1.-step(.5,abs(vN2.y));vec2 q=vec2(abs(vN2.x)>.5?vL.z:vL.x,vL.y)/vec2(.62,.78);vec2 c=floor(q),f=fract(q);float win=wall*step(.24,f.x)*step(f.x,.76)*step(.26,f.y)*step(f.y,.8)*step(.5,q.y)*step(vL.y,vS.y-.28);
      diffuseColor.rgb*=mix(1.,.62,win*.75);diffuseColor.rgb*=mix(.74,1.,smoothstep(0.,1.6,vL.y));float lit=win*step(.52,hs(c+vI*91.+floor(vN2.xz*3.)*7.));`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=mix(vec3(1.,.62,.28),vec3(1.,.82,.58),vI)*lit*night*.95;`)};let l=new U.InstancedMesh(new U.BoxGeometry(1,1,1),o,e.length),c=new U.Object3D,h=new U.Color;return e.forEach((u,d)=>{c.position.set(u[0],1+u[3]/2,u[1]),c.scale.set(u[2],u[3],u[4]),c.rotation.y=u[5],c.updateMatrix(),l.setMatrixAt(d,c.matrix),l.setColorAt(d,h.set(u[6]))}),l.frustumCulled=!1,{mesh:l,u:a}}function Ub(){let s=qt(4),e=[];for(let o of Ip){let l=zn(o[0],o[1]);for(let c=0;c<o[2]*o[3]/7;c++){let h=s()*6.3,u=Math.sqrt(s()),d={x:l.x+Math.cos(h)*u*o[2],z:l.z+Math.sin(h)*u*o[3]};Bi(d).d>kt+2.4&&!wc.some(f=>(f[0]-d.x)**2+(f[1]-d.z)**2<f[2]**2)&&e.push([d.x,d.z,.8+s()*.9])}}for(let o=0;o<=wr;o+=5)for(let l of[1,-1]){if(s()<.35)continue;let c=fd(o/wr,l,2.3);Bi(c).d>kt+1.8&&!wc.some(h=>(h[0]-c.x)**2+(h[1]-c.z)**2<(h[2]*.8)**2)&&e.push([c.x,c.z,.6+s()*.45])}let t=new Je;t.geo(new U.IcosahedronGeometry(1,1),"#fff",{at:[0,1.9,0],s:[1,1.15,1]}),t.cyl(.12,.16,1.2,[0,.6,0],"#8a7a70",{seg:4});let n=new U.InstancedMesh(t.geometry(),new U.MeshStandardMaterial({roughness:.95,vertexColors:!0,flatShading:!0}),e.length),i=new U.Object3D,r=new U.Color,a=["#6f9e6c","#84ae78","#5c8a62","#93b87f"];return e.forEach((o,l)=>{i.position.set(o[0],1,o[1]),i.scale.setScalar(o[2]),i.rotation.y=l,i.updateMatrix(),n.setMatrixAt(l,i.matrix),n.setColorAt(l,r.set(a[s()*4|0]))}),n.frustumCulled=!1,n}function Fb(){let s={top:{value:new U.Color},low:{value:new U.Color},night:{value:0},sun:{value:new U.Vector3(0,.3,-1)},sc:{value:new U.Color("#fff")}},e=new U.Mesh(new U.SphereGeometry(900,24,16),new U.ShaderMaterial({side:U.BackSide,depthWrite:!1,depthTest:!1,uniforms:s,vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 top,low,sun,sc;uniform float night;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(low,top,pow(smoothstep(0.,.62,y),.75));vec2 q=v.xz/(y+.16);float cl=n(q*1.1)*.55+n(q*2.3+4.)*.3+n(q*5.+9.)*.15;c=mix(c,mix(vec3(1.),sc,.55),smoothstep(.5,.86,cl)*smoothstep(.02,.22,y)*.6*(1.-night*.85));
  float s=max(dot(v,normalize(sun)),0.);c+=sc*(pow(s,900.)*1.6*(1.-night)+pow(s,9.)*.3*(1.-night)+pow(s,2600.)*1.4*night);vec2 g=v.xz/(y+.35)*70.;float st=step(.991,h(floor(g)))*smoothstep(.45,.1,length(fract(g)-.5));c+=st*night*smoothstep(.06,.3,y)*.9;gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }`}));return e.frustumCulled=!1,e.renderOrder=-10,e.u=s,e}var xx=[{top:"#5f9fe0",low:"#dcebfa",sun:"#fff4de",pow:2.7,fill:1.7,gr:"#a79fc0",deep:"#40659c",ws:"#c9def5",fog:"#dbe8f7",n:0},{top:"#7f8fd0",low:"#ffd9ab",sun:"#ffd6a0",pow:2.7,fill:1.35,gr:"#a07f9f",deep:"#4c5a94",ws:"#f3cfae",fog:"#f4d3b6",n:.12},{top:"#3f2f7a",low:"#f59a72",sun:"#ff9a63",pow:1.9,fill:1,gr:"#5b3f7d",deep:"#33306e",ws:"#c9789a",fog:"#b8708e",n:.6},{top:"#160c33",low:"#4a3a78",sun:"#c3ccff",pow:.9,fill:1.1,gr:"#4d4270",deep:"#1d1540",ws:"#4c3f74",fog:"#33265a",n:1}];function yx(){wc.length=0,_x.length=0;let s=new U.Scene,e=vx({rough:.72}),t=pn(s,{}),n=Ya(s,e),i=pd(s,e);Pp(s,e);let r=Lb(s,e);Ib(s,e);{let g=Bt(.0086,51.5012);for(let m of[4,16,28])for(let v of[-.008,0,.008]){let M=fd(g+v,-1,m);qa(M.x,M.z,15)}}yi(s,e,-.213,51.4675,"#d9d2c2",{n:3,side:"#cfc7b5"}),yi(s,e,-.187,51.4655,"#cdd6df",{n:4,thin:1}),yi(s,e,-.1666,51.4823,"#f4e3e6",{n:2,thin:1,cable:"#f7e6e9",rail:"#e8b9c4"}),yi(s,e,-.15,51.4848,"#dfe3ea",{n:2,thin:1,cable:"#b5474c"}),yi(s,e,-.1262,51.4875,"#c8703f",{n:4,rail:"#5b84a8",pier:"#bcb0a4"}),yi(s,e,-.1247,51.4945,"#8d8f9c",{n:4,rail:"#a0424a"}),yi(s,e,-.1222,51.5008,"#7fae8f",{n:5,rail:"#9cc4a8",side:"#8ab899"}),yi(s,e,-.1169,51.5086,"#ece8df",{n:4}),yi(s,e,-.104,51.5106,"#b04a4a",{n:4,rail:"#f1e9dd"}),yi(s,e,-.0985,51.5098,"#cfd6df",{n:2,thin:1,w:1.6,lamps:0}),yi(s,e,-.0877,51.5079,"#d9d5cc",{n:3});let a=Db();s.add(...a);let o=new U.Mesh(new U.PlaneGeometry(9e3,6e3).rotateX(-Math.PI/2),new U.MeshStandardMaterial({color:"#e7e2ea",roughness:1}));o.position.set(1e3,-3,0),s.add(o);let l=Nb();s.add(l.mesh);let c=Ub();s.add(c);let h=Fb();s.add(h);let u=is(1,1,{geometry:new U.PlaneGeometry(Ds.w,Ds.d).rotateX(-Math.PI/2),fog:[150,420],mirror:.7});u.position.set(Ds.x+Ds.w/2,0,Ds.z+Ds.d/2),s.add(u),s.fog=new U.Fog("#fff",120,460);let d=new U.Color,f=new U.Color,p=(g,m,v,M)=>M.copy(d.set(g)).lerp(f.set(m),v);return{scene:s,time:g=>{g=ve(g,0,3);let m=Math.min(2,Math.floor(g)),v=g-m,M=xx[m],y=xx[m+1];p(M.top,y.top,v,h.u.top.value),p(M.low,y.low,v,h.u.low.value),p(M.sun,y.sun,v,t.d.color),h.u.sc.value.copy(t.d.color),t.d.intensity=ye(M.pow,y.pow,v),t.h.intensity=ye(M.fill,y.fill,v),p(M.top,y.top,v,t.h.color).lerp(f.set("#fff"),.65*(1-g/3)+.15),p(M.gr,y.gr,v,t.h.groundColor),p(M.deep,y.deep,v,u.u.deep.value),p(M.ws,y.ws,v,u.u.sky.value),u.u.sun.value.copy(t.d.color),p(M.fog,y.fog,v,s.fog.color),u.u.fogC.value.copy(s.fog.color);let w=ye(M.n,y.n,v);return h.u.night.value=w,l.u.night.value=w,e.u.uGlow.value=w*1.3,e.u.uLift.value=w*w*.2,r.lit.u.uGlow.value=w,r.lit.u.uLift.value=w*w*.5,w},city:l.u.night,land:a[0],wide:o,bridge:n,eye:i,barrier:r,water:u,sky:h,lt:t,mat:e,sunTo(g){h.u.sun.value.copy(g),u.u.dir.value.copy(g).normalize(),t.d.position.copy(g).multiplyScalar(50)}}}function Lp(s,e){let t=e.seg||44,n=[],i=[],r=[],a=new U.Color,o=e.line||e.color,l=(p,_,g)=>{let m=e.top(p),v=1-(e.flare||.2)*_*_*(p>.6?1+(p-.6)*2.4:1);return[(p-.5)*e.len+(e.rake||0)*Math.pow(ve((p-.72)/.28),1.5)*(1-_),ye(m,-.42,_),g*e.beam(p)*Math.max(.02,v)]},c=p=>(e.top(p)-.07)/(e.top(p)+.42),h=[[p=>0,p=>.05,e.edge||e.color],[p=>.05,p=>.1,o],[p=>.1,p=>ye(.1,c(p),.5),e.color],[p=>ye(.1,c(p),.5),c,e.color],[c,p=>1,e.boot||F.claret]];for(let p of[1,-1])for(let[_,g,m]of h){let v=n.length/3;a.set(m);for(let M=0;M<=t;M++){let y=M/t;for(let w of[_(y),g(y)])n.push(...l(y,w,p)),i.push(a.r,a.g,a.b)}for(let M=0;M<t;M++){let y=v+M*2,w=y+2;p>0?r.push(y,y+1,w,w,y+1,w+1):r.push(y,w,y+1,w,w+1,y+1)}}let u=new U.BufferGeometry;u.setAttribute("position",new U.Float32BufferAttribute(n,3)),u.setAttribute("color",new U.Float32BufferAttribute(i,3)),u.setIndex(r),u.computeVertexNormals(),s.geo(u,"#fff");let d=e.beam(0),f=e.top(0)+.42;s.box(.04,f,d*1.96,[-e.len/2+.01,e.top(0)-f/2,0],e.color),Ob(s,e,e.top,-.03,e.deck||"#b78a5e")}function Ob(s,e,t,n,i,r=0,a=1){let o=[];for(let d=0;d<=30;d++){let f=ye(r,a,d/30);o.push([(f-.5)*e.len+(e.rake||0)*Math.pow(ve((f-.72)/.28),1.5),e.beam(f)*.985,t(f)+n])}let c=[],h=[];o.forEach(([d,f,p])=>c.push(d,p,f,d,p,-f));for(let d=0;d<30;d++){let f=d*2;h.push(f,f+2,f+1,f+1,f+2,f+3)}let u=new U.BufferGeometry;u.setAttribute("position",new U.Float32BufferAttribute(c,3)),u.setIndex(h),u.computeVertexNormals(),s.geo(u,i)}var Tr=(s,e,t,n,i,r,a,o=0,l={})=>{let c=new U.Shape,h=Math.min(n,o);c.moveTo(e,-n),c.lineTo(t-h,-n),h?c.absellipse(t-h,0,h,n,-Math.PI/2,Math.PI/2):c.lineTo(t,n),c.lineTo(e,n),c.closePath();let u=new U.ExtrudeGeometry(c,{depth:r,bevelEnabled:!1,curveSegments:14});u.rotateX(-Math.PI/2),s.geo(u,a,{at:[0,i,0],...l})},zi=(s,e,t,n,i,r,a,o,l={})=>{for(let c=0;c<n;c++){let h=n>1?ye(e,t,c/(n-1)):e;for(let u of[1,-1])if(l.arch){let d=new U.Shape;d.moveTo(-r/2,-a/2),d.lineTo(r/2,-a/2),d.lineTo(r/2,a/2-r/2),d.absarc(0,a/2-r/2,r/2,0,Math.PI),d.closePath(),s.slab(d,.03,[h,i,u*o],l.col||F.glass,{glow:l.glow??1,seg:6})}else s.box(r,a,.03,[h,i,u*o],l.col||F.glass,{glow:l.glow??1})}};function rs(s,e,t,n,i,r=.3,a={}){let o=a.col||F.white,l=Math.max(2,Math.round((t-e)/(a.gap||.34)));for(let c of a.one?[a.one]:[1,-1]){s.box(t-e,.025,.025,[(e+t)/2,i+r,c*n],o).box(t-e,.014,.014,[(e+t)/2,i+r*.62,c*n],o).box(t-e,.014,.014,[(e+t)/2,i+r*.3,c*n],o);for(let h=0;h<=l;h++)s.box(.02,r,.02,[ye(e,t,h/l),i+r/2,c*n],o)}if(a.front!==void 0){s.box(.025,.025,n*2,[t,i+r,0],o).box(.014,.014,n*2,[t,i+r*.5,0],o);for(let c=1;c<5;c++)s.box(.02,r,.02,[t,i+r/2,ye(-n,n,c/5)],o)}if(a.back){s.box(.025,.025,n*2,[e,i+r,0],o).box(.014,.014,n*2,[e,i+r*.5,0],o);for(let c=1;c<5;c++)s.box(.02,r,.02,[e,i+r/2,ye(-n,n,c/5)],o)}}var md=(s,e,t,n,i=.25)=>{for(let r=0;r<=n;r++){let a=r/n,o=ye(e[0],t[0],a),l=ye(e[1],t[1],a)-Math.sin(a*Math.PI)*i,c=ye(e[2],t[2],a);s.geo(new U.OctahedronGeometry(.032,0),"#ffe3b0",{at:[o,l,c],glow:2.6})}},Tc=(s,e,t,n,i,r)=>{for(let a=0;a<=r;a++)for(let o of[1,-1])s.geo(new U.OctahedronGeometry(.03,0),"#ffdca0",{at:[ye(e,t,a/r),i,o*n],glow:2.6})};function Np(s,e,t,n,i,r={}){let a=r.side?0:Math.PI/2,o=new U.Shape,l=16;for(let c=0;c<l;c++){let h=c/l*Math.PI*2+Math.PI/2,u=c%4===0?i:c%2===0?i*.74:i*.4;o[c?"lineTo":"moveTo"](Math.cos(h)*u,Math.sin(h)*u)}o.closePath(),s.slab(o,.05,[e,t,n],r.a||F.claret,{r:[0,a,0]}),s.geo(new U.TorusGeometry(i*.62,i*.09,6,22),r.b||F.white,{at:[e,t,n],r:[0,a,0]}),s.cyl(i*.3,i*.3,.09,[e,t,n],r.c||F.night,{r:r.side?[Math.PI/2,0,0]:[0,0,Math.PI/2]})}function Mx(s,e,t,n,i,r,a={}){let o=a.bands||0;for(let u of[1,-1]){s.cyl(r,r*1.04,i,[e,n+i/2,u*t],F.black,{seg:16}).cyl(r*1.12,r*1.12,.09,[e,n+i,u*t],a.cap||F.black,{seg:16}).cyl(r*.86,r*.86,.02,[e,n+i+.05,u*t],"#050507",{seg:14});for(let d=0;d<o;d++)s.cyl(r*1.07,r*1.07,.06,[e,n+i*(.2+.7*d/(o-1)),u*t],F.gold,{seg:16})}let l=a.arch??.22,c=8,h=u=>[e,n+i*.93+Math.sin(u/c*Math.PI)*l,ye(-t,t,u/c)];for(let u=0;u<c;u++){s.rod(h(u),h(u+1),.022,F.black);let d=h(u),f=h(u+1);s.rod([d[0],d[1]-.16,d[2]],[f[0],f[1]-.16,f[2]],.016,F.black),s.rod(d,[f[0],f[1]-.16,f[2]],.01,F.black)}Np(s,e,n+i*.93+l-.08,0,a.star||.3)}var Ac=(s,e,t,n,i=.9)=>{s.cyl(.014,.018,i,[e,t+i/2,n],F.white,{seg:5}),s.box(.3,.18,.012,[e-.16,t+i-.12,n],F.white)},Dp=(s,e,t,n)=>s.geo(new U.TorusGeometry(.085,.03,6,14),"#d9452f",{at:[e,t,n]}),gd={dq:{len:10,beam:s=>1.12*Math.min(1,Math.pow(s/.05+.25,.4))*(s>.86?Math.sqrt(1-Math.pow((s-.86)/.14*.86,2)):1),top:s=>.42+.1*Math.pow(Math.max(0,s-.7)/.3,2),color:F.black,line:F.claret,flare:.12,rake:.15},el:{len:8.2,beam:s=>.94*Math.min(1,Math.pow(s/.12+.12,.45))*(s>.62?Math.cos(Math.min(1,(s-.62)/.38)*1.5):1),top:s=>.44+.3*Math.pow(Math.max(0,s-.55)/.45,2),color:"#3a0f16",line:F.white,flare:.24,rake:.3},ed:{len:6.8,beam:s=>.84*Math.min(1,Math.pow(s/.12+.1,.45))*(s>.55?Math.cos((s-.55)/.45*1.5):1),top:s=>.5+.72*Math.pow(Math.max(0,s-.5)/.5,1.8),color:F.navy,line:F.gold,flare:.32,rake:.55}},Bb={dq:()=>{let s=gd.dq,e=new Je,t=new Je,n=new Je,i=new Je;Lp(e,s),t.box(7.9,.72,1.98,[-.75,.8,0],F.white),zi(t,-3.1,.4,14,.86,.17,.3,.995),zi(t,1.05,2.9,6,.86,.2,.34,.995),t.box(.5,.5,.03,[.72,.75,.995],"#d9d5cd").box(.5,.5,.03,[.72,.75,-.995],"#d9d5cd"),Tr(t,-4.72,4.55,1.1,1.16,.06,F.white,.5),t.box(9,.05,.03,[-.2,1.13,1.1],F.claret).box(9,.05,.03,[-.2,1.13,-1.1],F.claret),Tc(t,-4.6,4.2,1.12,1.1,34),rs(t,3.2,4.75,.98,.46,.3,{front:1});for(let r=0;r<4;r++)for(let a of[1,-1])t.box(.04,.62,.04,[3.35+r*.4,.8,a*.92],F.white);n.box(5.1,.68,1.9,[-2.05,1.56,0],F.white),zi(n,-3.3,.2,15,1.62,.15,.3,.955),Tr(n,-4.7,1.2,1.06,1.9,.05,F.white,.2),n.box(5.9,.045,.03,[-1.75,1.88,1.07],F.claret).box(5.9,.045,.03,[-1.75,1.88,-1.07],F.claret),Tc(n,-4.6,1.1,1.08,1.85,24),n.box(1.2,.62,1.5,[1.05,1.53,0],F.white),zi(n,.75,1.45,3,1.6,.2,.3,.76),rs(n,.55,4.4,1.04,1.22,.32,{front:1}),rs(n,-4.65,-1.6,1,1.95,.28,{back:1});for(let r of[1,-1])Np(n,-4.28,1.58,r*.95,.17,{side:1});i.box(2,.62,1.3,[1.3,2.24,0],F.white),zi(i,.55,2.05,6,2.3,.2,.3,.66);for(let r=0;r<4;r++)i.box(.03,.3,.2,[2.31,2.3,-.45+r*.3],F.glass,{glow:1});return Tr(i,.15,2.5,.78,2.55,.09,F.claret,.3),Tr(i,.2,2.4,.7,2.64,.04,F.white,.3),i.box(1.5,.5,1.1,[0-.6,2.18,0],F.white),rs(i,2.4,3,.66,1.95,.01),Mx(i,-.05,.62,1.95,1.75,.13,{star:.27,arch:.16}),Dp(i,.35,2.2,.67),i.cyl(.02,.03,1.3,[4.35,1.9,0],F.white,{seg:5}),i.cyl(.02,.03,1.1,[-4.55,2.4,0],F.white,{seg:5}),md(i,[4.35,2.5,0],[-.05,3.5,.4],22,.5),md(i,[-4.55,2.95,0],[-.05,3.5,-.4],24,.55),Ac(i,-4.62,2.6,0,.6),[e,t,n,i]},el:()=>{let s=gd.el,e=new Je,t=new Je,n=new Je,i=new Je;Lp(e,s),t.box(5.9,.66,1.56,[-.85,.79,0],F.white),zi(t,-3.45,.1,9,.84,.33,.27,.785),zi(t,1.25,1.95,3,.84,.17,.27,.785),t.box(.24,.52,.03,[.72,.74,.785],"#8a5a2c").box(.24,.52,.03,[.72,.74,-.785],"#8a5a2c");{let r=new U.CylinderGeometry(.78,.78,.66,20,1,!1,0,Math.PI);t.geo(r,F.white,{at:[2.1,.79,0]})}Tr(t,-3.95,3.05,.9,1.12,.06,F.white,.9),Tc(t,-3.85,2.2,.92,1.09,18),rs(t,2.75,3.5,.42,.62,.26,{front:1}),rs(t,1.6,2.75,.7,.5,.28),n.box(4.5,.56,1.36,[-1.55,1.46,0],"#5a1f22"),zi(n,-3.45,.3,8,1.5,.36,.27,.685),Tr(n,-3.95,.95,.86,1.74,.055,F.white,0),rs(n,-3.9,2.25,.86,1.18,.3,{back:1}),Tc(n,-3.85,.8,.87,1.72,14),i.cyl(.78,.78,.36,[1.75,1.36,0],"#5a1f22",{seg:28}).cyl(.74,.76,.36,[1.75,1.72,0],"#35405c",{seg:28,glow:.55});for(let r=0;r<14;r++){let a=r/14*Math.PI*2;i.box(.05,.38,.05,[1.75+Math.cos(a)*.75,1.72,Math.sin(a)*.75],F.white,{r:[0,-a,0]})}return i.cyl(.8,.9,.05,[1.75,1.93,0],F.white,{seg:28}).cyl(.3,.86,.08,[1.75,1.99,0],F.white,{seg:28}),Mx(i,.72,.66,1.18,2.5,.125,{bands:5,star:.27,arch:.26}),Dp(i,2.4,.8,.62),Ac(i,3.75,.72,0,1),Ac(i,-3.9,1.75,0,.7),md(i,[-3.9,2.4,0],[.72,3.3,0],20,.45),[e,t,n,i]},ed:()=>{let s=gd.ed,e=new Je,t=new Je,n=new Je,i=new Je;Lp(e,s),t.box(4.3,.62,1.36,[-.85,.8,0],F.white),zi(t,-2.75,.95,10,.84,.2,.32,.685,{arch:1}),Tr(t,-3.15,1.45,.78,1.11,.05,F.white,.1),Tc(t,-3.05,1.3,.8,1.08,14),n.box(1.5,.3,1.2,[1.05,1.28,0],F.white),rs(n,-3.1,.35,.76,1.16,.32,{back:1}),rs(n,1.45,2.9,.42,1,.24,{front:1}),i.box(1,.66,1.02,[.95,1.72,0],F.wood),zi(i,.68,1.22,2,1.78,.32,.32,.515,{arch:1});for(let r=0;r<3;r++){let a=new U.Shape,o=.24,l=.32;a.moveTo(-o/2,-l/2),a.lineTo(o/2,-l/2),a.lineTo(o/2,l/2-o/2),a.absarc(0,l/2-o/2,o/2,0,Math.PI),a.closePath(),i.slab(a,.03,[1.455,1.78,-.32+r*.32],F.glass,{r:[0,Math.PI/2,0],glow:1})}return i.box(1.2,.05,1.2,[.95,2.07,0],"#4b2413").box(.9,.05,.9,[.95,2.11,0],"#4b2413"),i.cyl(.17,.18,.7,[.02,1.5,0],F.navy,{seg:18}).cyl(.175,.175,.22,[.02,1.92,0],F.white,{seg:18}).cyl(.19,.19,.04,[.02,2.04,0],F.gold,{seg:18}),Np(i,.21,1.8,0,.15,{a:F.gold,b:F.gold}),Dp(i,1.75,1.35,.55),Ac(i,3.15,1.3,0,1),Ac(i,-3.15,1.2,0,.8),md(i,[-3.1,1.9,0],[.45,2.15,0],14,.3),[e,t,n,i]}},zb={dq:["Dixie Queen",-3.98,.72,1,.25,"#4a4460"],el:["ELIZABETHAN",2.25,.4,0,.23,"#fff"],ed:["EDWARDIAN",2.05,.72,0,.24,F.gold]};var Sx={},Up=s=>Sx[s]||(Sx[s]=Bb[s]().map(e=>e.geometry()));function kn(s,e=Jt()){let t=new U.Group,n=Up(s).map(h=>{let u=new U.Mesh(h,e);return u.castShadow=u.receiveShadow=!0,t.add(u),u});t.layers3=n,t.mat=e,t.kind=s;let[i,r,a,o,l,c]=zb[s];for(let h of[1,-1]){let u=dx(s==="dq"?"Dixie Queen":i,{h:l,color:c}),d=gd[s];if(s==="dq")u.position.set(r,.84,h*1),u.rotation.y=h>0?0:Math.PI,n[1].add(u);else{let f=r/d.len+.5,p=(d.beam(f+.05)-d.beam(f-.05))/(.1*d.len),_=d.beam(f);u.position.set(r+.1,d.top(f)-(s==="ed"?.27:.22),h*(_*.985+.035)),u.rotation.y=(h>0?0:Math.PI)-h*Math.atan(p),n[0].add(u)}}return t.night=h=>{e.u.uGlow.value=h},t}function bx(){let s=Tt(".voyage");if(!s)return;let e=At("[data-leg]",s),t=At(".caps li",s),n=At(".boards li",s),i=At(".pier-dots a",s),r=Tt(".caps",s);hn(s,()=>{let a=yx(),{scene:o}=a,l=new U.PerspectiveCamera(38,1,.4,2600),c=kn("dq"),h=kn("el"),u=kn("ed");o.add(c,h,u);let d=ss(46,null,5);c.add(d);let f=H=>{let oe=Math.sin(H*127.1)*43758.5;return oe-Math.floor(oe)};for(let H=0;H<46;H++)H<30?d.put(H,1.5+f(H)*2.6,1.22,(f(H+50)-.5)*1.7,f(H+9)*6.3,.36+f(H+3)*.06):d.put(H,-4.4+f(H)*2.7,1.95,(f(H+50)-.5)*1.6,f(H+9)*6.3,.36+f(H+3)*.06);d.done();let p=Wa(10,2.4);c.add(p);let _=ux(8,150);o.add(_),_.u.size.value=13;let g=new U.InstancedMesh(new U.CylinderGeometry(1.6,1.6,1,10,1,!0).translate(0,.5,0),new U.MeshBasicMaterial({color:"#ffcf8f",transparent:!0,opacity:0,depthWrite:!1,blending:U.AdditiveBlending,side:U.DoubleSide,fog:!1}),i.length),m=new U.InstancedMesh(new U.SphereGeometry(4.6,14,8),new U.MeshBasicMaterial({color:"#ffd9a3",fog:!1,transparent:!0,opacity:0}),i.length),v=new U.Object3D,M=i.map(H=>{let oe=zn(+H.dataset.x,+H.dataset.y),Me=Bi(oe).u;return Mi(Me)});g.frustumCulled=m.frustumCulled=!1,o.add(g,m);let y=Bt(.0086,51.5012),w=new U.Group,b=[];o.add(w);{let H=new Je;n.forEach((oe,Me)=>{let Se=Mi(y),Ie=Si(y),Ve=new U.Vector3(Ie.z,0,-Ie.x),ne=Se.clone().addScaledVector(Ie,(1-Me)*12.8).addScaledVector(Ve,-5+Math.abs(Me-1)*2.6),le=new U.Matrix4().makeBasis(Ie.clone().negate(),new U.Vector3(0,1,0),Ve.clone()).setPosition(ne),ae=new U.Matrix4().makeRotationY((Me-1)*-.32);le.multiply(ae),b.push(le),H.within(le,we=>{we.box(12.4,.7,5,[0,.1,0],"#cfc7da").box(11.6,.12,4.4,[0,.5,0],"#8a6a4b");for(let pe of[-5.6,5.6])we.cyl(.13,.13,10.6,[pe,5.6,0],"#3b3350",{seg:6});we.box(11.6,.18,.18,[0,10.8,0],"#3b3350").box(11.4,8.6,.12,[0,6.3,.14],"#241742");for(let pe=0;pe<9;pe++)we.ball(.13,[-5.4+pe*1.35,11.05,0],"#ffe0b0",{seg:5,glow:2.4})})}),w.add(H.mesh(a.mat,!1))}let x=(H,oe)=>[[-5.6,10.6],[5.6,10.6],[5.6,10.6-oe],[-5.6,10.6-oe]].map(Me=>new U.Vector3(Me[0],Me[1],-.02).applyMatrix4(H)),S={put:Bt(-.212,51.4668),put2:Bt(-.199,51.464),bat:Bt(-.149,51.4848),bat2:Bt(-.138,51.485),wes:Bt(-.1236,51.4972),eye:Bt(-.1212,51.5045),lon:Bt(-.0822,51.5073),tb:a.bridge.u,ber:Bt(-.0665,51.5033),el:Bt(-.057,51.5024),ed:Bt(-.048,51.5028),dog:Bt(-.029,51.495),gre:Bt(-.012,51.4838),gre2:Bt(-.006,51.4842),o2:Bt(.006,51.5072),bar:Bt(.0325,51.4964)},A=(H,oe,Me)=>new U.Vector3(H,oe,Me).applyMatrix4((a.eye.group.updateMatrixWorld(),a.eye.group.matrixWorld)),T=(H,oe,Me)=>new U.Vector3(H,oe,Me).applyMatrix4(b[1]),R=(H,oe,Me,Se)=>{let Ie=Mi(H),Ve=Si(H);return new U.Vector3(Ie.x+Ve.x*oe-Ve.z*Me,Se,Ie.z+Ve.z*oe+Ve.x*Me)},N=(H,oe,Me)=>{let Se=Si(oe);H.position.copy(R(oe,0,Me,0)),H.rotation.y=Math.atan2(-Se.z,Se.x)};N(h,S.el,-3),N(u,S.ed,-3);let P=Mi(Bt(-.09,51.5085)),L=(H,oe,Me)=>new U.Vector3(H,oe,Me),k=[[0,S.put,L(19,4.2,11),L(-1,3.4,0),0,0,0,-.2,38],[.55,S.put+.006,L(17,3.4,14),L(0,2.4,0),0,0,0,-.17,38],[1,S.put2,L(3,3.6,20),L(0,1.6,0),.05,0,.25,0,36],[1.3,S.bat-.03,L(-13,6,16),L(3,2,-2),.1,0,.25,0,38],[1.65,S.bat,L(-12,5,17),L(3,3.4,-3),.16,0,.25,0,40],[1.97,S.bat2,L(-15,9,9),L(12,3,0),.25,0,.12,0,40],[2.08,S.wes,A(-24,9,52),A(-4,13,0),.4,0,.12,0,38],[2.2,S.wes+.004,A(-3,15,45),A(0,16,0),.5,0,.2,0,38],[2.86,S.eye,A(4,13,45),A(0,16,0),.8,0,.2,0,38],[2.98,S.eye+.01,A(20,16,46),A(4,12,0),.9,0,.1,0,38],[3.05,S.lon,L(-21,8,6),L(10,6,0),1.35,0,0,0,40],[3.35,S.tb-.022,L(-19,4.6,5),L(12,7.6,0),1.55,.6,0,0,42],[3.68,S.tb-.004,L(-15,2.6,-5),L(10,7,0),1.75,1,0,0,46],[3.95,S.tb+.012,L(-17,5,-3),L(12,5,0),2,1,0,0,44],[4.04,S.tb+.02,L(9,4.4,14),L(-3,3.4,0),2.4,1,.2,0,40],[4.28,S.tb+.026,L(15,3.2,8),L(-3,3.4,0),2.7,.5,.2,0,40],[4.44,S.el+.014,R(S.el,9,12,3),R(S.el,0,-3,2),2.85,0,.2,0,32],[4.62,S.el+.016,R(S.el,3,12,2.4),R(S.el,0,-3,2),2.9,0,.2,0,32],[4.78,S.ed+.02,R(S.ed,8,8,2.6),R(S.ed,0,-3,1.5),3,0,.2,0,34],[4.99,S.ed+.022,R(S.ed,4,9,2.2),R(S.ed,0,-3,1.5),3,0,.2,0,34],[5.06,S.gre-.02,L(-22,5,-14),L(8,10,8),3,0,.2,0,46],[5.9,S.gre2,L(-20,4,-17),L(8,12,9),3,0,.2,0,46],[6.1,S.o2-.012,T(-7,7,38),T(0,6,0),3,0,0,-.03,40],[6.82,S.o2,T(5,6,37),T(0,6,0),3,0,0,-.03,40],[7.12,S.o2+.01,P.clone().add(L(0,1500,620)),P.clone().add(L(0,0,40)),3,0,0,0,40],[7.8,S.o2+.02,P.clone().add(L(0,1440,560)),P.clone().add(L(0,0,40)),3,0,0,0,40],[8.15,S.bar-.006,L(-50,15,10),L(20,3,0),3,0,0,.2,40],[9,S.bar,L(-44,11,6),L(20,3,0),3,0,0,.2,40]],q=new U.Matrix4,V=new U.Vector3,W=new U.Vector3,X=new U.Vector3,K=new U.Vector3,ue=H=>H>=6&&H<=9||H>=16&&H<=19||H>=22&&H<=25,ie=null,Be=0,$=-1,fe=1,Ee=(H,oe)=>{H.style.visibility=oe?"visible":"hidden"},ze=()=>{let H=innerHeight*.5,oe=0;return e.forEach((Me,Se)=>{let Ie=Me.getBoundingClientRect(),Ve=(H-Ie.top)/Ie.height;Ve>=0&&(oe=Se+ve(Ve,0,.9999))}),oe};return{scene:o,camera:l,size(H){fe=H},before(H,oe){a.water.reflect(H,o,l,oe.w<900?384:512)},frame({t:H,dt:oe,first:Me,still:Se,v:Ie}){let Ve=ze();Ge&&(Ve=Ve>=2&&Ve<3?2.18+.2*Math.floor((Ve-2)*4):[.3,1.5,2.5,3.5,4.36,5.5,6.5,7.5,8.6][Math.floor(Ve)]),ie=Me||ie===null||Ge?Ve:cn(ie,Ve,5,oe),Math.abs(ie-Ve)<4e-4&&(ie=Ve),ie!==Ve&&(Ie.wake=!0);let ne=0;for(;ne<k.length-2&&k[ne+1][0]<=ie;)ne++;let le=k[ne],ae=k[ne+1],we=Dt(ve((ie-le[0])/(ae[0]-le[0]))),pe=Bn(),st=ye(le[1],ae[1],we),Xe=Mi(st),lt=Si(st);c.position.set(Xe.x,Math.sin(H*.9)*.03,Xe.z),c.rotation.set(Math.sin(H*.7)*.008,Math.atan2(-lt.z,lt.x),Math.sin(H*.55)*.006),q.makeRotationY(c.rotation.y).setPosition(Xe.x,0,Xe.z),p.u.t.value=H,V.copy(le[2]),W.copy(le[3]),X.copy(ae[2]),K.copy(ae[3]),ue(ne)||(V.applyMatrix4(q),W.applyMatrix4(q)),ue(ne+1)||(X.applyMatrix4(q),K.applyMatrix4(q)),V.lerp(X,we),W.lerp(K,we);let ct=V.distanceTo(W),gt=fe<1?ye(1,Math.min(1.75,1.2/fe),1):1;V.sub(W).multiplyScalar(ie>6.9&&ie<8.1?ye(1,Math.max(1,1.72/fe),Rt(6.95,7.12,ie)*(1-Rt(7.85,8.05,ie))):1).add(W),Ge||(V.x+=Math.sin(H*.21)*ct*.008+Ot.x*ct*.012,V.y+=Math.sin(H*.27)*ct*.005-Ot.y*ct*.008);let B=Rt(6.95,7.12,ie)*(1-Rt(7.85,8.05,ie));V.y=Math.max(V.y,1.1),l.position.copy(V),l.up.set(0,1,0),l.lookAt(W),l.fov=gt===1?ye(le[8],ae[8],we):2*Math.atan(Math.tan(ye(le[8],ae[8],we)*Math.PI/360)*(ie>6.9&&ie<8.1?1:gt))*180/Math.PI;let Gt=pe?0:ye(le[6],ae[6],we),ut=ye(le[7],ae[7],we)+(pe?ie<1||ie>7&&ie<8?.02:(ie>=8,.2):0);l.setViewOffset(Ie.w,Ie.h,-Gt*Ie.w,ut*Ie.h,Ie.w,Ie.h),l.updateProjectionMatrix(),l.updateMatrixWorld(),l.matrixWorldInverse.copy(l.matrixWorld).invert();let vt=a.time(ye(le[4],ae[4],we));for(let G of[c,h,u])G.night(vt*1.5),G.mat.u.uLift.value=vt*vt*.3;a.bridge.open(ye(le[5],ae[5],we)),a.sky.position.copy(l.position),a.water.u.t.value=H;let _e=ie<3?[-.5+ie*.1,.62-.12*ie,.6]:ie<4.2?[-1,.13,.12]:[.9,.42,-.5];a.sunTo(V.set(..._e).normalize()),l.near=B>.3?6:.4,l.far=B>.02?14e3:2600,o.fog.near=ye(120,14e3,B),o.fog.far=ye(460,2e4,B),a.water.u.fogA.value=ye(150,14e3,B),a.water.u.fogB.value=ye(420,2e4,B),B>0&&(a.water.u.deep.value.lerp(xd.set(F.tide),B*.9),a.water.u.sky.value.lerp(xd,B*.9)),a.city.value=vt*(1+B*3),a.land.material.color.set("#fff").lerp(xd.set("#5a4390"),B),a.wide.material.color.set("#e7e2ea").lerp(xd.set("#4d3a7c"),B),a.water.u.glit.value=.8*(1-B),a.water.u.mir.value=.7*(1-B),g.material.opacity=.34*B,m.material.opacity=B,g.visible=m.visible=B>.01,g.visible&&(M.forEach((G,se)=>{let Q=Dt(ve(B*2.4-se*.08));v.position.copy(G),v.scale.set(1,Math.max(.01,Q*(60+14*Math.sin(H*1.3+se))),1),v.updateMatrix(),g.setMatrixAt(se,v.matrix),v.scale.setScalar(Math.max(.01,Q)),v.updateMatrix(),m.setMatrixAt(se,v.matrix)}),g.instanceMatrix.needsUpdate=m.instanceMatrix.needsUpdate=!0);let Pt=Ie.box.clientWidth,$e=Ie.box.clientHeight;($!==(ie|0)||B>0)&&i.forEach((G,se)=>{let Q=Sc(M[se],l,Pt,$e);G.style.transform=`translate(${Q[0].toFixed(1)}px,${Q[1].toFixed(1)}px)`,G.style.opacity=ve(B*2.2-se*.05),Ee(G,B>.45)}),$=ie|0;let et=ie>1.9&&ie<3.1,I=(G=>{let se=Math.min(2,Math.floor(G));return se+Dt(ve((G-se-.28)/.72))})(ve((ie-2.18)/.6)*3);if(a.eye.wheel.rotation.z=et?-(I*Math.PI/4):H*.05,et){a.eye.group.updateMatrixWorld(!0);let G=pe?-Math.PI/2:Math.PI,se=Rt(2.1,2.17,ie)*(1-Rt(2.84,2.9,ie));t.forEach((Q,ge)=>{let be=G+ge*Math.PI/4+Math.PI/32*0,ee=V.set(Math.cos(be)*a.eye.R,Math.sin(be)*a.eye.R,.4).applyMatrix4(a.eye.wheel.matrixWorld),te=Sc(ee,l,Pt,$e),xe=ve(1-Math.abs(ge-I)*1.15),ke=ye(pe?.2:.26,1,Dt(xe));Q.style.transform=`translate(${te[0].toFixed(1)}px,${te[1].toFixed(1)}px) translate(-50%,-50%) scale(${ke.toFixed(3)})`,Q.style.opacity=se,Q.style.zIndex=Math.round(xe*10),Ee(Q,se>.02),Q.classList.toggle("front",xe>.55)})}else t.forEach(G=>Ee(G,!1));let E=ie>5.95&&ie<7.06;if(n.forEach((G,se)=>{if(!E){Ee(G,!1);return}if(pe){G.style.transform="",Ee(G,!0);return}G.style.opacity=Rt(5.97,6.1,ie)*(1-Rt(6.9,6.99,ie)),hx(G,x(b[se],11.2*G.offsetHeight/G.offsetWidth),l,Pt,$e)}),w.visible=!pe,ie>4.9&&ie<6.05&&!Se&&H-Be>.75){Be=H;let G=R(S.gre2,f(H)*36-12,20+f(H+1)*26,17+f(H+2)*13);_.fire(G,["#ffcf87","#9fc6f5","#ff8fa6","#fff3dc","#d7b3ff"][f(H+3)*5|0],H)}_.u.t.value=Se?H+0:H,_.u.px.value=Ie.h*.9,_.visible=ie>4.8&&ie<6.2,Ge&&_.visible&&!_.set&&(_.set=1,[0,1,2,3].forEach(G=>_.fire(R(S.gre2,-8+G*11,24+G*4,20+G%2*7),["#ffcf87","#9fc6f5","#ff8fa6","#fff3dc"][G],H-.7)))}}},{direct:!0})}var xd=new U.Color;var wx=[],Fp=0,_d=0,Za=()=>{Fp||(Fp=requestAnimationFrame(kb))};function kb(s){Fp=0;let e=_d?Math.min(.05,(s-_d)/1e3):.016;_d=s;let t=!1;for(let n of wx){if(!n.on)continue;let i=n.el.getBoundingClientRect(),r=i.height-innerHeight,a=n.pinned&&r>40?ve(-i.top/r):ve((innerHeight-i.top)/(innerHeight+i.height)),o=n.q;n.q=n.q===null?a:cn(n.q,a,8,e),Math.abs(n.q-a)<3e-4&&(n.q=a);let l=o===null?0:(n.q-o)/e;(n.fn(n.q,l,e,s/1e3)||n.q!==a)&&(t=!0)}t?Za():_d=0}Ge||(addEventListener("scroll",Za,{passive:!0}),addEventListener("resize",Za),addEventListener("pointermove",Za,{passive:!0}));function In(s,e,t=!0){if(!s||Ge)return;let n={el:s,fn:e,pinned:t,on:!1,q:null};wx.push(n),new IntersectionObserver(i=>{n.on=i[i.length-1].isIntersecting,Za()},{rootMargin:"20% 0px"}).observe(s),Za()}var Ja=(s,e,t)=>new U.Vector3(s,e,t),Gb=s=>hn(s,()=>{let e=new U.Scene,t=new U.PerspectiveCamera(26,2,.5,600),n="#dd8f78";e.background=cx([[0,"#2b1351"],[.16,"#4a2766"],[.29,"#8d4f7c"],[.38,"#d9826f"],[.44,"#f7b987"],[.5,n],[1,"#3b2360"]]),e.fog=new U.Fog(n,70,330),pn(e,{sky:"#dccdf5",ground:"#6b4c80",fill:1.5,power:2.1,sun:"#ffc9a0",from:[-13,9,12],shadow:20,map:2048});let i=is(700,420,{deep:"#231045",sky:"#a2627f",sun:"#ffc793",fog:[60,250],fogColor:n,mirror:.95,glitter:.7,amp:.85});i.position.z=-150,i.u.dir.value.set(.12,.13,-1).normalize(),e.add(i);let r=new U.Group,a=Jt({night:.85,rough:1}),o=new Je,l=qt(14),c="#4a2c63",h=new U.Group,u=Ya(h,Jt({night:.9,rough:1}));u.open(.42),u.group.position.set(0,0,0),u.group.rotation.set(0,0,0),h.scale.setScalar(.82),h.position.set(27,-1.4,-128),r.add(h);for(let M=0;M<120;M++){let y=(M-60)*3.1+l()*1.5;if(Math.abs(y-27)<21)continue;let w=2.4+l()*l()*8.5,b=2+l()*2;o.box(b,w,3,[y,w/2,-146-l()*16],l()>.5?c:"#573472");for(let x=0;x<w*1.3;x++)l()>.35&&o.box(.28,.34,.1,[y+(l()-.5)*b*.8,.7+l()*(w-1),-144],"#6a4775",{glow:1.2})}o.geo(new U.ConeGeometry(3.6,24,4),c,{at:[-30,12,-160]}).geo(new U.SphereGeometry(3.1,18,12),"#573472",{at:[62,7.5,-150],s:[.82,2.2,.82]}).cyl(3,3.2,5,[-58,6,-150],"#573472",{seg:16}).ball(3,[-58,9,-150],c,{seg:16}).cyl(.4,.5,3,[-58,13,-150],c,{seg:8}).box(9,5,4,[-58,2.5,-150],c),r.add(o.mesh(a,!1)),e.add(r);let d=Rp("#ffb36b",62,.95),f=Rp("#fff0cf",15,1);d.position.set(4,4.5,-190),f.position.set(4,4.5,-189),e.add(d,f);let p=Tt(".trio-head",s);new ResizeObserver(()=>s.style.setProperty("--head",p.getBoundingClientRect().height+"px")).observe(p);let _=At(".panel",s),g=_.map((M,y)=>{let w=kn(M.dataset.k);w.f=1,w.turn=0,w.hot=!1,e.add(w);for(let[b,x]of[["pointerenter",1],["pointerleave",0],["focusin",1],["focusout",0]])M.addEventListener(b,()=>w.hot=!!x);return w}),m=2,v=null;return{scene:e,camera:t,size(M){m=M},before(M){i.reflect(M,e,t,Bn()?512:1024)},frame({t:M,dt:y,first:w}){v===null&&(v=M);let b=m<1.15,x=Ge?0:Ot.x,S=Ge?0:Ot.y;t.position.set(x*1.3,b?26:3.7-S*.35,b?31:36),t.lookAt(x*.3,b?0:innerHeight<720?1.1:2.15,b?1.5:0),t.fov=b?34:ve(60/m,19,34),t.updateProjectionMatrix(),r.position.x=x*-3,g.forEach((A,T)=>{let R=!_[T].classList.contains("no"),N=R?1:0;A.f=w?N:cn(A.f,N,2.6,y);let P=Dt(ve(A.f)),L=Ge?1:Rt(0,1.7,M-v-T*.16),k=b?2.9-T*.5:(T-1)*12.5,q=b?(T-1)*9.4:0;A.position.set(k+(1-L)*-22+(1-P)*(b?3:(T-1)*5.6),Math.sin(M*.9+T*2)*.035,q-(1-P)*(b?1.5:17)),A.turn=cn(A.turn,A.hot?1:0,4,y),A.night(ye(.05,1.35+A.turn*.5,P)),A.mat.u.uLift.value=ye(-.05,.1,P),A.rotation.set(Math.sin(M*.7+T)*.01,ye(.42,.2,P)+Math.sin(M*.25+T*1.7)*.06-A.turn*.6,Math.sin(M*.6+T)*.008),A.scale.setScalar(b?.82:1.04)}),i.u.t.value=M}}}),Vb=s=>hn(s,()=>{let e=new U.Scene,t=new U.PerspectiveCamera(26,2,.5,200);pn(e,{sky:"#ffffff",ground:"#b9cbe6",fill:1.75,power:2.5,from:[7,15,9],shadow:13,map:2048,soft:6});let n=kn("dq"),i=n.layers3;e.add(n);let r=new U.Mesh(new U.CircleGeometry(30,48).rotateX(-Math.PI/2),new U.ShadowMaterial({opacity:.2,color:"#1c0b38"}));r.position.y=-1.24,e.add(r);let a=new Je;a.cyl(5.3,5.5,.42,[0,-1.02,0],"#5a2f1b",{seg:90,s:[1,1,.4]}).cyl(5.36,5.36,.09,[0,-.86,0],F.gold,{seg:90,s:[1,1,.41]}).cyl(5.1,5.1,.03,[0,-.79,0],"#74432a",{seg:90,s:[1,1,.4]});for(let l of[-2.9,2.9])a.cyl(.07,.07,.5,[l,-.55,0],F.gold,{seg:12}).box(.16,.1,1.5,[l,-.34,0],F.gold).box(.16,.34,.1,[l,-.2,.75],F.gold).box(.16,.34,.1,[l,-.2,-.75],F.gold).cyl(.3,.36,.06,[l,-.77,0],F.gold,{seg:20});e.add(a.mesh(Jt({rough:.35}))),n.night(.55);let o=(l,c,h,u,d,f)=>{let p=new Je,_=[],g=qt(d);p.box(c-l+.5,.02,1.86,[(l+c)/2,h,0],f?"#8c5a36":F.claret);for(let M=0;M<d;M++){let y=ye(l,c,(M+.5)/d);for(let w of[-.48,.48])if(!(f&&M>d-3)){p.cyl(.21,.25,.24,[y,h+.13,w],F.white,{seg:14}).ball(.04,[y,h+.3,w],F.gold,{seg:6,glow:1.2}).cyl(.012,.012,.08,[y,h+.28,w],F.gold,{seg:4});for(let b=0;b<5;b++){let x=b/5*6.28+M;_.push([y+Math.cos(x)*.33,h,w+Math.sin(x)*.33,-x])}}}if(f)for(let M=0;M<16;M++)_.push([c-.75+(g()-.5)*1.3,h,(g()-.5)*1.4,g()*6]);let m=p.mesh(n.mat);u.add(m);let v=ss(_.length,null,d);return _.forEach((M,y)=>v.put(y,M[0],M[1],M[2],M[3],.36)),v.done(),u.add(v),v};return o(-4.2,2.9,.47,i[0],9,!0),o(-4.3,.3,1.23,i[1],6,!1),{scene:e,camera:t,size(l){this.a=l,t.fov=Bn()||l<1.1?30:26},frame({t:l,p:c}){let h=Bn()||this.a<1.1,u=Ge?.85:Rt(h?.25:.06,h?.6:.5,c)*(1-Rt(h?.95:.88,1.02,c)*0),d=[0,1.75,3.55,4.95];i.forEach((_,g)=>_.position.y=d[g]*u+(g&&u>.05?Math.sin(l*.8+g)*.02*u:0));let f=ye(.95,-.55,c)+(Ge?0:Ot.x*.12),p=h?33:ye(24,29,u)*(innerWidth<1200?1.14:1);t.position.set(Math.sin(f)*p,ye(5,8.5,u)-(Ge?0:Ot.y*.8),Math.cos(f)*p),t.lookAt(0,ye(1.2,3.7,u),0),h?t.clearViewOffset():t.setViewOffset(1e3,1e3/this.a,innerWidth<1200?-270:-235,0,1e3,1e3/this.a),t.updateProjectionMatrix()}}},{own:!0}),Hb=s=>hn(s,()=>{let e=new U.Scene,t=new U.PerspectiveCamera(18,2,1,400),n=[],i=["#ffffff","#bfdcfb","#ffd9a6"],r=new U.MeshBasicMaterial({color:"#351a62",side:U.DoubleSide,polygonOffset:!0,polygonOffsetFactor:1.5,polygonOffsetUnits:2,transparent:!0,opacity:1});["dq","el","ed"].forEach((o,l)=>{let c=new U.Group;for(let u of Up(o)){let d=new U.Mesh(u,r);d.renderOrder=0,c.add(d);let f=new U.EdgesGeometry(u,32),p=new U.LineSegments(f,new U.LineBasicMaterial({color:i[l],transparent:!0,opacity:.92}));p.n=f.attributes.position.count,c.add(p)}let h=new U.LineSegments(new U.BufferGeometry().setFromPoints([Ja(-6,0,0),Ja(6.4,0,0)]),new U.LineBasicMaterial({color:F.tide,transparent:!0,opacity:.7}));c.add(h),e.add(c),n.push(c)});let a=2;return{scene:e,camera:t,size(o){a=o},frame({t:o,p:l}){let c=a<1.25,h=!c&&innerHeight<720,u=c?0:11.6;t.position.set(0,0,c?62:ve(109/a,54,110)),t.lookAt(0,0,0),n.forEach((d,f)=>{let p=Ge?1:ve(l*(c?2.2:2.6)-f*.16-(c?.3:0));d.children.forEach((g,m)=>{g.n&&g.geometry.setDrawRange(0,Math.floor(g.n*Dt(ve(p*1.5-m*.13))/2)*2)});let _=Ge?.6:Rt(.34,.72,l);d.position.set((f-1)*u,c?(1-f)*6.2-1:h?-.75:-.2,0),d.rotation.set(ye(Math.PI/2,.16,_),0,0),d.rotation.order="XYZ",d.children.forEach(g=>g.rotation.y=Ge?-.5:ye(0,-.55,Rt(.5,.85,l))+Math.sin(o*.3+f)*.06*_),d.scale.setScalar(c?1.05:h?.84:1)})}}},{own:!0,res:1.3}),Wb=s=>hn(s,()=>{let e=new U.Scene,t=new U.PerspectiveCamera(24,2,.5,200);pn(e,{sky:"#fff6ea",ground:"#c5a988",fill:1.55,power:3,from:[-9,15,7],shadow:16,map:2048,soft:5});let n=1/70,i=qn.getPointAt(.5),r=W=>Ja((W.x-900)*n,0,(W.z-205)*n),a=new U.Group;e.add(a);let o=document.createElement("canvas");o.width=2048,o.height=720;let l=o.getContext("2d"),c=qt(21);l.fillStyle="#6b4027",l.fillRect(0,0,2048,720);for(let W=0;W<620;W++){let X=c()*720,K=c()*9,ue=.0012+c()*.0018,ie=(X-300)/300;l.strokeStyle=c()>.42?`rgba(${34+c()*26|0},${16+c()*14|0},8,${.1+c()*.26})`:`rgba(${176+c()*40|0},${112+c()*30|0},66,${.06+c()*.16})`,l.lineWidth=.6+c()*c()*5,l.beginPath();for(let Be=0;Be<=2048;Be+=24)l.lineTo(Be,X+Math.sin(Be*ue+K)*10+Math.sin(Be*.0031+1.3)*26*(1-Math.min(1,Math.abs(ie))));l.stroke()}let h=new U.CanvasTexture(o);h.colorSpace=U.SRGBColorSpace,h.anisotropy=8,h.repeat.set(1/27.4,1/10.4),h.offset.set(.5,.5);let u=new U.MeshStandardMaterial({color:"#4a2815",roughness:.6}),d=new U.MeshStandardMaterial({map:h,roughness:.34}),f=new U.Shape,p=(W,X)=>X*(4.75+Math.sin(W*7+X)*.16+Math.sin(W*17+X*2)*.09);f.moveTo(-13.5,p(0,-1));for(let W=1;W<=60;W++)f.lineTo(-13.5+27*W/60,p(W/60,-1));for(let W=60;W>=0;W--)f.lineTo(-13.5+27*W/60,p(W/60,1));f.closePath();let _=new U.ExtrudeGeometry(f,{depth:.62,bevelEnabled:!0,bevelSize:.12,bevelThickness:.1,bevelSegments:3});_.rotateX(-Math.PI/2);let g=new U.Mesh(_,[d,u]);g.position.y=-.72,g.castShadow=g.receiveShadow=!0,a.add(g);let m=new Je;for(let W of[-11.5,11.5])for(let X of[-3.4,3.4])m.cyl(.2,.13,3.2,[W,-2.2,X],F.night,{seg:10});a.add(m.mesh(Jt()));let v=(W,X,K)=>{let ue=[],ie=[],Be=[];for(let ze=0;ze<=420;ze++){let H=ze/420,oe=r(qn.getPointAt(H)),Me=qn.getTangentAt(ve(H,.001,.999)),Se=W*(1+.12*Math.sin(ze*.21));for(let Ie of[1,-1])ue.push(ve(oe.x-Me.z*Ie*Se,-13.5,13.5),X,oe.z+Me.x*Ie*Se),Be.push(0,1,0);if(ze<420){let Ie=ze*2;ie.push(Ie,Ie+2,Ie+1,Ie+1,Ie+2,Ie+3)}}let fe=new U.BufferGeometry;fe.setAttribute("position",new U.Float32BufferAttribute(ue,3)),fe.setAttribute("normal",new U.Float32BufferAttribute(Be,3)),fe.setIndex(ie);let Ee=new U.Mesh(fe,K);return Ee.receiveShadow=!0,a.add(Ee),Ee};v(.4,.012,new U.MeshStandardMaterial({color:"#2e170b",roughness:.8,side:U.DoubleSide})),v(.355,.026,new U.MeshStandardMaterial({color:"#e2b066",roughness:.25,metalness:.3,side:U.DoubleSide}));let M=is(1,1,{geometry:new U.PlaneGeometry(.01,.01),deep:"#0f4a96",sky:"#8fd0f7",scale:3.2,glitter:1,mirror:.5,amp:.9}),y=v(.315,.042,M.material),w=At(".chips a",s),b=w.map(W=>r(qn.getPointAt(Bi(zn(+W.dataset.x,+W.dataset.y)).u))),x=new U.MeshStandardMaterial({color:"#e2b066",roughness:.26,metalness:.3}),S=new Je;S.cyl(.035,.035,1,[0,.5,0],"#fff",{seg:8}).ball(.15,[0,1.08,0],"#fff",{seg:14});let A=S.geometry(),T=b.map((W,X)=>{let K=new U.Mesh(A,x);return K.castShadow=!0,K.position.copy(W),K.k=0,a.add(K),K}),R=-1;w.forEach((W,X)=>{for(let[K,ue]of[["pointerenter",X],["focus",X],["pointerleave",-1],["blur",-1]])W.addEventListener(K,()=>R=ue)});let N=[];for(let[W,X]of[[Ya,.066],[pd,.05],[Pp,.046]]){let K=new U.Group,ue=W(K,x),ie=qn.getPointAt(ue.u),Be=K.children[K.children.length-1],$=Ja(Be.position.x-ie.x,0,Be.position.z-ie.z);$.length()>1?$.normalize().multiplyScalar(W===pd?1:1.12):$.set(0,0,0),Be.position.copy(r(ie)).add($).setY(W===Ya?-.05:0),Be.scale.setScalar(X),Be.traverse(fe=>{fe.isMesh&&(fe.castShadow=!0)}),a.add(Be),N.push({o:Be,sc:X,wheel:ue.wheel}),ue.open&&ue.open(.55)}let P=kn("dq");P.scale.setScalar(.115),a.add(P);let L=Ja(0,0,0),k=Ja(0,0,0),q=2,V=0;return{scene:e,camera:t,size(W){q=W},before(){},frame({t:W,dt:X,p:K,first:ue}){M.u.t.value=W*.6,N.forEach((Me,Se)=>{Me.o.scale.setScalar(Me.sc*Math.max(.001,Ge?1:Rt(0,.16,K-.1-Se*.05))),Me.wheel&&(Me.wheel.rotation.z=W*.12)});let Be=.02+.96*(W*.018%1);P.position.copy(r(qn.getPointAt(Be))).setY(.06);let $=qn.getTangentAt(ve(Be,.001,.999));P.rotation.y=Math.atan2(-$.z,$.x),T.forEach((Me,Se)=>{let Ie=Math.max(0,1-P.position.distanceTo(Me.position)/1.1);Me.k=cn(Me.k,Se===R?1:Ie*.4,8,X);let Ve=Ge?1:Rt(0,.12,K-.12-Se*.013);Me.scale.set(1+Me.k*.9,Math.max(.01,Ve*(.75+Me.k*1.1)),1+Me.k*.9)});let fe=R>=0,Ee=ve(72/q,30,132)*(fe?.62:1),ze=fe?b[R]:k.set(0,0,.2);L.lerp(ze,ue?1:1-Math.exp(-3*X));let H=Ge?.8:ye(.5,.86,Rt(.1,.6,K)),oe=this.d=this.d?cn(this.d,Ee,3,X):Ee;t.position.set(L.x+(Ge?0:Ot.x*2.4),Math.sin(H)*oe,L.z+Math.cos(H)*oe),t.lookAt(L),a.rotation.y=Ge?0:ye(-.09,.04,K)}}},{own:!0}),Xb=s=>hn(s,()=>{let e=new U.Scene,t=new U.PerspectiveCamera(32,2,.5,400),n="#3b2a66";e.background=new U.Color(n),e.fog=new U.Fog(n,40,150);let i=pn(e,{sky:"#b9a8ea",ground:"#4a3566",fill:1.5,power:2.2,sun:"#ffb784",from:[-10,6,-4]}),r=is(400,400,{deep:"#1d1540",sky:"#7a5a92",sun:"#ffb784",fog:[30,150],fogColor:n,mirror:.9});r.u.dir.value.set(-.5,.25,-.8).normalize(),e.add(r);let a=kn("el");a.night(1.5),a.mat.u.uLift.value=.12,e.add(a);let o=Wa(8,2);a.add(o);let l=new Je,c=qt(6);for(let _=0;_<70;_++){let g=(_-35)*3.6+c()*2,m=2+c()*c()*13;l.box(2.4+c()*2,m,3,[g,m/2,-78-c()*14],"#33255a");for(let v=0;v<m*1.1;v++)c()>.4&&l.box(.3,.4,.1,[g+(c()-.5)*2,.6+c()*(m-1),-72],"#fff",{glow:1.1})}let h=Jt({night:1}),u=l.mesh(h,!1);e.add(u);let d=new U.Group,f=Ya(d,h);f.open(.5),f.group.position.set(0,0,0),f.group.rotation.set(0,0,0),d.scale.setScalar(.72),d.position.set(-15,-1,-66),e.add(d);let p=2;return{scene:e,camera:t,size(_){p=_},before(_){r.reflect(_,e,t,512)},frame({t:_,p:g}){let m=Ge?.6:ve(g*1.7);r.u.t.value=o.u.t.value=_,a.position.set(ye(p<1?2:9,p<1?.5:3.4,m),Math.sin(_)*.04,ye(-34,-2,Dt(m))),a.rotation.set(0,-Math.PI/2+ye(.18,.62,m),Math.sin(_*.7)*.012),t.position.set(0,ye(3,2.6,m),19),t.lookAt(0,p<1?-1.5:2.1,0),t.fov=p<1?46:32,t.updateProjectionMatrix()}}},{through:!0});function Tx(){let s={quay:Gb,decks:Vb,plan:Hb,table:Wb,home:Xb};At("[data-scene3]").forEach(i=>s[i.dataset.scene3](i));let e=Tt(".prism");if(e){let i=At("li",e);In(e,r=>{let a=r*3.3-.15,o=ve(Math.round(a),0,3),l=ve(a,0,3)-Math.floor(ve(a,0,3)),c=Math.floor(ve(a,0,3))+Dt(ve((l-.25)/.5));Tt("ul",e).style.setProperty("--t",c.toFixed(4)),At(".ticks i",e).forEach((h,u)=>h.style.setProperty("--on",ve(1-Math.abs(u-c)).toFixed(3))),i.forEach((h,u)=>{h.style.setProperty("--sh",ve(Math.abs(u-c)*.75).toFixed(3)),h.style.pointerEvents=u===Math.round(c)?"":"none"})}),i.forEach((r,a)=>Tt("a",r).addEventListener("focus",()=>{if(Ge)return;let o=e.getBoundingClientRect();scrollTo({top:o.top+scrollY+(a+.15)/3.3*(o.height-innerHeight),behavior:"instant"})}))}let t=Tt(".hang");if(t){let i=At(".sign",t).map((a,o)=>({e:a,x:-34-o*7,v:0,z:(o-1)*2.4,w:0})),r=scrollY;In(t,(a,o,l)=>{let c=scrollY-r;r=scrollY;let h=!1;return i.forEach((u,d)=>{a>.12+d*.03&&(u.v+=(-u.x*26-u.v*1.5+c*2.2*(1+d*.15))*l,u.x=ve(u.x+u.v*l,-62,40),u.w+=(-u.z*22-u.w*1.3+Ot.x*3*(d+1)*.4)*l,u.z+=u.w*l),u.e.style.setProperty("--rx",u.x.toFixed(2)+"deg"),u.e.style.setProperty("--rz",u.z.toFixed(2)+"deg"),(Math.abs(u.v)>.05||Math.abs(u.x)>.05||Math.abs(u.w)>.05)&&(h=!0)}),h},!1)}let n=Tt(".deal");if(n){let i=At(".cards>*",n);In(n,r=>{if(Bn()||innerWidth<992){i.forEach(o=>o.style.transform="");return}let a=i[0].offsetWidth+24;i.forEach((o,l)=>{let c=Dt(ve((r-.04-l*.17)/.42)),h=(1-l)*a*(1-c);o.style.transform=`translate3d(${h.toFixed(1)}px,${((1-c)*70-l*6*(1-c)).toFixed(1)}px,${(Math.sin(c*Math.PI)*320-l*2).toFixed(1)}px) rotateX(${((1-c)*58).toFixed(2)}deg) rotateY(${((1-c)*180).toFixed(2)}deg) rotateZ(${((1-c)*(l-1)*9).toFixed(2)}deg)`,o.style.backfaceVisibility="hidden"})})}}var qb=.05,Le=(s,e=[])=>{let t=new U.Shape(s.map(n=>new U.Vector2(...n)));for(let n of e)t.holes.push(n);return t},Ec=(s,e,t,n,i)=>{let r=new U.Path;return r.moveTo(s-t/2,e),r.lineTo(s+t/2,e),i?(r.lineTo(s+t/2,e+n-t/2),r.absarc(s,e+n-t/2,t/2,0,Math.PI,!1)):(r.lineTo(s+t/2,e+n),r.lineTo(s-t/2,e+n)),r.closePath(),r},de=(s,e,t,n,i={})=>{let r=new U.ExtrudeGeometry(e,{depth:i.d||qb,bevelEnabled:!1,curveSegments:14});s.geo(r,n,{at:[i.x||0,i.y||0,t]})},Ln=(s,e,t,n,i,r,a)=>Array.from({length:t},(o,l)=>Ec(ye(s,e,t>1?l/(t-1):0),n,i,r,a)),Qe=(s,e,t,n)=>[[s,e],[t,e],[t,n],[s,n]],Op=s=>{let e=[];for(let t=0;t<16;t++){let n=t/16*6.283+Math.PI/2,i=t%4===0?s:t%2===0?s*.72:s*.4;e.push([Math.cos(n)*i,Math.sin(n)*i])}return Le(e)};function Ax(s){let e=new Je,t="#ffd58a",n="#fffdf8";if(s==="dq"){de(e,Le([[-3.1,0],[-3.1,.42],[3.1,.42],[3.35,.62],[3.1,0]]),.16,F.black),de(e,Le(Qe(-3.1,.36,3.15,.44)),.22,F.claret),de(e,Le(Qe(-2.95,.42,2.1,1),Ln(-2.4,1.8,17,.58,.13,.24)),.1,n),de(e,Le(Qe(-2.9,.44,2.05,.98)),0,t),de(e,Le(Qe(-3.1,.98,3,1.05)),.2,F.claret),de(e,Le(Qe(-2.95,1.05,.7,1.58),Ln(-2.2,.45,13,1.2,.13,.22)),.08,n),de(e,Le(Qe(-2.9,1.06,.65,1.56)),-.02,t),de(e,Le(Qe(-3.05,1.57,1,1.64)),.18,F.claret);let i=[];for(let r=0;r<9;r++)i.push(Ec(.95+r*.23,1.08,.15,.2));de(e,Le(Qe(.7,1.05,2.95,1.34),i),.14,n),de(e,Le(Qe(.1,1.64,1.45,2.1),Ln(.3,1.25,6,1.78,.12,.2)),.06,n),de(e,Le(Qe(.12,1.65,1.4,2.08)),-.04,t),de(e,Le([[-.05,2.1],[1.6,2.1],[1.45,2.24],[.1,2.24]]),.14,F.claret),de(e,Le(Qe(-.3,1.6,-.12,3)),.02,F.black),de(e,Le(Qe(.02,1.6,.2,3)),-.1,"#2a2834"),de(e,Op(.26),0,F.claret,{x:-.05,y:3.12}),de(e,Op(.15),.14,F.claret,{x:-2.65,y:1.33})}if(s==="el"){de(e,Le([[-2.55,0],[-2.6,.5],[1.6,.46],[2.75,.78],[2.6,0]]),.16,"#4a121c"),de(e,Le([[-2.6,.46],[1.6,.42],[2.75,.74],[2.75,.8],[1.6,.5],[-2.6,.53]]),.22,n),de(e,Le(Qe(-2.45,.5,1.75,1.08),[...Ln(-2.1,0,8,.66,.2,.24),...Ln(.75,1.45,4,.66,.13,.24)]),.1,n),de(e,Le(Qe(-2.4,.5,1.7,1.06)),0,t),de(e,Le(Qe(-2.6,1.07,2.05,1.13)),.2,n),de(e,Le(Qe(-2.4,1.13,.55,1.6),Ln(-2.1,.3,9,1.28,.22,.2)),.08,"#6b2229"),de(e,Le(Qe(-2.35,1.14,.5,1.58)),-.02,t),de(e,Le(Qe(-2.6,1.59,.7,1.66)),.18,n),de(e,Le([[.65,1.13],[1.85,1.13],[1.85,1.72],[.65,1.72]],Ln(.83,1.67,5,1.38,.13,.24)),.1,"#6b2229"),de(e,Le(Qe(.7,1.2,1.8,1.7)),0,t),de(e,Le([[.45,1.72],[2.05,1.72],[1.7,1.86],[.8,1.86]]),.18,n);for(let[i,r,a]of[[.18,.02,F.black],[.5,-.1,"#2a2834"]]){de(e,Le(Qe(i,1.1,i+.17,3.2)),r,a);for(let o=0;o<4;o++)de(e,Le(Qe(i-.02,1.75+o*.4,i+.19,1.82+o*.4)),r+.05,F.gold)}de(e,Op(.24),0,F.claret,{x:.43,y:3.36})}if(s==="ed"){de(e,Le([[-2.1,0],[-2.2,.56],[.4,.56],[1.6,.86],[2.35,1.25],[1.95,0]]),.16,F.navy),de(e,Le([[-2.2,.5],[.4,.5],[1.6,.8],[2.35,1.19],[2.35,1.26],[1.6,.87],[.4,.57],[-2.2,.57]]),.22,F.gold),de(e,Le(Qe(-2,.56,1.05,1.12),Ln(-1.75,.8,10,.68,.17,.3,1)),.1,n),de(e,Le(Qe(-1.95,.56,1,1.1)),0,t);let i=[];for(let r=0;r<9;r++)i.push(Ec(-1.86+r*.23,1.16,.15,.2));de(e,Le(Qe(-2,1.12,.1,1.42),i),.14,n),de(e,Le(Qe(.25,1.12,1.05,1.78),Ln(.42,.88,3,1.34,.17,.3,1)),.08,F.wood),de(e,Le(Qe(.3,1.2,1,1.76)),-.02,t),de(e,Le([[.1,1.78],[1.2,1.78],[1.1,1.88],[.2,1.88]]),.16,"#4b2413"),de(e,Le(Qe(-.18,1.1,.1,1.75)),0,F.navy),de(e,Le(Qe(-.18,1.75,.1,1.95)),0,n),de(e,Le(Qe(-.2,1.95,.12,2)),.03,F.gold)}return e}var $a=(s,e,t,n,i,r,a,o=0)=>{let l=[[-t/2,-n]],c=a*12;for(let h=0;h<=c;h++){let u=h/c,d=(u*a+o)%1;l.push([-t/2+t*u,r*Math.pow(Math.abs(Math.sin(d*Math.PI)),1.4)])}l.push([t/2,-n]),de(s,Le(l),e,i)},vd=(s,e,t,n,i,r="#fff")=>{let a=new U.Shape;a.moveTo(-1.1*i,0),a.absarc(-.75*i,.32*i,.38*i,Math.PI*1.25,Math.PI*.42,!0),a.absarc(-.1*i,.6*i,.56*i,Math.PI*.95,Math.PI*.18,!0),a.absarc(.68*i,.36*i,.42*i,Math.PI*.6,-Math.PI*.35,!0),a.lineTo(1*i,0),a.closePath(),de(s,a,n,r,{x:e,y:t})};function Ex(s){let e="#e9dcc4",t="#6f8aa8",n="#7dade1",i="#fffdf8";for(let a of[1,-1]){let o=a*2.35;de(s,Le([[-.85,0],[-.85,3.7],[-1,3.75],[-1,4.35],[-.82,5],[-.64,4.35],[-.5,4.35],[0,5.75],[.5,4.35],[.64,4.35],[.82,5],[1,4.35],[1,3.75],[.85,3.7],[.85,0]],[Ec(0,.55,.86,1.35,1),...Ln(-.42,.42,3,2.15,.2,.5,1),...Ln(-.42,.42,3,2.95,.2,.5,1)]),0,e,{x:o}),de(s,Le(Qe(-.75,.4,.75,3.6)),-.3,"#ffe0a3",{x:o}),de(s,Le(Qe(-1.05,3.62,1.05,3.78)),.12,i,{x:o}),de(s,Le(Qe(-1,2.72,1,2.82)),.12,i,{x:o}),de(s,Le([[-.5,4.3],[.5,4.3],[0,5.7]]),.1,t,{x:o});for(let u of[-.82,.82])de(s,Le([[-.18,4.35],[.18,4.35],[0,5.02]]),.12,t,{x:o+u});de(s,Le(Qe(-1.25,-.9,1.25,.42)),.2,"#cdbb9c",{x:o});let c=[],h=[];for(let u=0;u<=16;u++){let d=u/16,f=a*(3.2+d*4.4),p=.75+2.7*Math.pow(1-d,2.1);c.push([f,p+.14]),h.unshift([f,p-.1])}de(s,Le([...c,...h]),.1,n);for(let u=1;u<9;u++){let d=u/9,f=a*(3.2+d*4.4);de(s,Le(Qe(f-.03,.5,f+.03,.75+2.7*Math.pow(1-d,2.1))),.06,i)}de(s,Le(Qe(Math.min(a*3.1,a*7.7),.38,Math.max(a*3.1,a*7.7),.66)),.14,n)}let r=[];for(let a=0;a<9;a++)r.push(Ec(-1.2+a*.3,3,.2,.24));de(s,Le(Qe(-1.55,2.9,1.55,3.34),r),.05,i),de(s,Le(Qe(-1.55,3.34,1.55,3.44)),.1,n)}var Yb=s=>hn(s,()=>{let e=new U.Scene,t=new U.PerspectiveCamera(24,2,.5,200);pn(e,{sky:"#f4f3ff",ground:"#d9b9b0",fill:1.55,power:2.7,sun:"#ffe7c8",from:[-9,13,11],shadow:15,map:2048,soft:6});let n=Jt({rough:.95,grain:.1}),i=Jt({rough:.95,side:U.DoubleSide,grain:.12,night:.22}),r=new U.Group;e.add(r);let a=new U.Mesh(new U.PlaneGeometry(120,80).rotateX(-Math.PI/2),new U.ShadowMaterial({opacity:.16,color:"#1c0b38"}));a.position.y=-.32,a.receiveShadow=!0,e.add(a);let o=(x,S,A)=>{let T=new U.Group,R=new Je;R.box(x+.5,.14,S+.6,[0,-.27,A*(S/2)],F.claret);for(let N=0;N<7;N++)R.box(x-N*.04,.028,S-N*.03,[0,-.18+N*.03,A*S/2],N%2?"#d8b47c":"#fff6e6");if(A>0)for(let N of[-1,1])R.box(.75,.16,.75,[N*(x/2-.1),-.27,S],F.gold);return T.add(R.mesh(n)),T},l=o(18.4,6.8,-1),c=o(18.4,5.4,1);r.add(l,c);let h=[],u=(x,S,A,T=0)=>{let R=new Je;A(R);let N=new U.Group,P=R.mesh(i);return N.add(P),N.position.set(T,.02,x),r.add(N),h.push({g:N,delay:S,x:T}),N};u(-6.3,.4,x=>{let S=new U.Shape;S.absarc(0,0,3.1,0,Math.PI*2),de(x,S,0,"#f7b183",{x:2.9,y:2.9});let A=new U.Shape;A.absarc(0,0,2.45,0,Math.PI*2),de(x,A,.06,"#fbc99c",{x:2.9,y:2.9})});let d=(x,S,A,T,R,N,P=.5)=>{for(let L=A;L<T;L+=.34)for(let k=-P;k<=P;k+=.24)N()>.45&&de(x,Le(Qe(S+k-.05,L,S+k+.05,L+.15)),R,"#ffe6b0",{d:.02})};u(-5.7,.5,x=>{let S=qt(9),A=[[-8.8,0]],T=[];for(let R=-8.8;R<8.7;R+=.8){let N=1.6+S()*2.5;A.push([R,N],[R+.8,N]),T.push([R+.4,N])}A.push([8.8,0]),de(x,Le(A),0,"#b9b4dc");for(let[R,N]of T)d(x,R,.5,N-.3,.05,S,.24)}),u(-5.1,.56,x=>{let S=qt(4),A="#8e8fc9";de(x,Le([[-5.5,0],[-4.72,6.5],[-4.6,6.5],[-3.8,0]]),0,A);for(let P=1;P<7;P++)de(x,Le(Qe(-4.66-.72*(1-P/7.4),P*.86,-4.66+.72*(1-P/7.4),P*.86+.05)),.05,"#d6d4f0",{d:.02});let T=new U.Shape;T.moveTo(5,0),T.quadraticCurveTo(4.5,3.5,5.75,5),T.quadraticCurveTo(7,3.5,6.5,0),T.closePath(),de(x,T,0,A);for(let P=0;P<5;P++){let L=.5+P*.85,k=[.86,.98,.96,.8,.5][P];de(x,Le([[5.75-k,L],[5.75,L+.62],[5.75+k,L],[5.75+k*.9,L],[5.75,L+.5],[5.75-k*.9,L]]),.05,"#d6d4f0",{d:.02})}let R=-7.2;de(x,Le(Qe(R-1.4,0,R+1.4,1.5),Ln(R-1.1,R+1.1,6,.4,.2,.7,1)),0,"#efe0cb"),de(x,Le(Qe(R-.75,1.5,R+.75,2.4),Ln(R-.55,R+.55,5,1.65,.12,.55,1)),.05,"#f7ebda");let N=new U.Shape;N.absarc(0,0,.8,0,Math.PI),N.closePath(),de(x,N,.02,A,{x:R,y:2.4}),de(x,Le(Qe(R-.16,3.15,R+.16,3.6)),.04,"#f7ebda"),de(x,Le([[R-.05,3.6],[R+.05,3.6],[R,4.2]]),.04,F.gold)}),u(-4.25,.68,x=>{de(x,Le(Qe(-8.1-.42,0,-8.1+.42,3.7),[...Ln(-8.1-.2,-8.1+.2,2,.7,.14,1,1),...Ln(-8.1-.2,-8.1+.2,2,2.1,.14,1,1)]),0,"#e9cfa2"),de(x,Le(Qe(-8.1-.52,3.7,-8.1+.52,4.6)),.05,"#f7e3bf");let T=new U.Shape;T.absarc(0,0,.34,0,Math.PI*2),de(x,T,.11,"#fffdf6",{x:-8.1,y:4.15}),de(x,Le(Qe(-8.1-.02,4.13,-8.1+.02,4.42)),.17,F.night,{d:.02}),de(x,Le(Qe(-8.1-.01,4.12,-8.1+.2,4.16)),.17,F.night,{d:.02}),de(x,Le([[-8.1-.58,4.6],[-8.1+.58,4.6],[-8.1+.2,5.2],[-8.1+.2,5.4],[-8.1,6.2],[-8.1-.2,5.4],[-8.1-.2,5.2]]),.05,"#6f8aa8")});let f=new U.Group,p=u(-4.3,.72,x=>{de(x,Le([[-1.2,0],[-1.05,0],[.06,2.75],[-.06,2.75]]),-.06,"#fffdf8",{x:8}),de(x,Le([[1.2,0],[1.05,0],[-.06,2.75],[.06,2.75]]),-.06,"#fffdf8",{x:8})});{let x=new Je,S=new U.Shape;S.absarc(0,0,2,0,Math.PI*2);let A=new U.Path;A.absarc(0,0,1.88,0,Math.PI*2,!0),S.holes.push(A),de(x,S,0,"#fffdf8");for(let R=0;R<20;R++){let N=R/20*6.283,P=new U.Shape;P.absarc(0,0,.14,0,Math.PI*2),de(x,P,.03,R%2?F.claret:"#7dade1",{x:Math.cos(N)*2.06,y:Math.sin(N)*2.06}),x.rod([0,0,.03],[Math.cos(N)*1.9,Math.sin(N)*1.9,.03],.014,"#fffdf8",{seg:3})}let T=new U.Shape;T.absarc(0,0,.2,0,Math.PI*2),de(x,T,.05,F.gold),f.add(x.mesh(i)),f.position.set(8,2.75,.05),p.add(f)}let _=u(-4.9,.75,x=>{vd(x,-2.7,5.2,0,.62),vd(x,9,5.2,.05,.7),vd(x,1.6,4.9,.02,.5);for(let[S,A]of[[-2.7,5.3],[9,5.3],[1.6,5]])de(x,Le(Qe(S-.015,0,S+.015,A)),-.05,"#e7dccf")});u(-3,.62,Ex);let g=[1,-1].map(x=>{let S=new Je;de(S,Le(x>0?Qe(-1.5,-.12,0,.16):Qe(0,-.12,1.5,.16)),.08,"#7dade1");let A=S.mesh(i);return A.position.set(x*1.5,.5,-0),h[h.length-1].g.add(A),A});u(-1.9,.42,x=>$a(x,0,17.6,0,"#3f6fb4",.62,15));let m=u(-.75,.34,x=>$a(x,0,17.7,0,"#5f95d3",.56,13,.4)),v=u(.05,.55,x=>{let S=Ax("dq");x.p=S.p,x.n=S.n,x.c=S.c,x.g=S.g,x.i=S.i});v.scale.setScalar(.98);let M=u(.95,.28,x=>$a(x,0,17.8,0,"#86b4e6",.5,14,.2)),y=u(2,.2,x=>$a(x,0,17.9,0,"#b3d2f3",.44,12,.6));u(3,.14,x=>$a(x,0,18,0,"#dcebfb",.36,13,.1)),u(4.3,.1,x=>{de(x,Le(Qe(-9,0,9,.16)),0,"#e3cfae");let S=qt(5);for(let T of[-8.2,-7.1,-5.9,5.9,7.2,8.3]){de(x,Le(Qe(T-.05,0,T+.05,.7)),0,F.wood);let R=new U.Shape,N=.5+S()*.2;R.absarc(0,0,N,0,Math.PI*2),de(x,R,.04,S()>.5?"#5f8a63":"#7da676",{x:T,y:.95+N*.5});let P=new U.Shape;P.absarc(0,0,N*.6,0,Math.PI*2),de(x,P,.1,"#93b98a",{x:T-.08,y:1+N*.5})}for(let T of[-4.7,-2.4,2.4,4.7]){de(x,Le(Qe(T-.03,0,T+.03,1.15)),.02,F.night);let R=new U.Shape;R.absarc(0,0,.13,0,Math.PI*2),de(x,R,.03,"#ffd98a",{x:T,y:1.24}),de(x,Le([[T-.14,1.36],[T+.14,1.36],[T,1.5]]),.04,F.night)}let A=[F.night,F.claret,"#c39a6d","#4c6fa5","#6b4a8a"];for(let T=0;T<9;T++){let R=-1.7+T*.42+S()*.12,N=new U.Shape;N.absarc(0,0,.075,0,Math.PI*2),de(x,Le([[R-.13,.1],[R+.13,.1],[R+.07,.52],[R-.07,.52]]),.05+T%2*.05,A[T%5]),de(x,N,.05+T%2*.05,"#e7b998",{x:R,y:.6})}});let w=2,b=null;return{scene:e,camera:t,size(x){w=x},frame({t:x,p:S}){b===null&&(b=x);let A=w<1,T=Ge?3:Math.min(3,(x-b)*.9),R=Ge?0:Rt(.62,1,S)*0,N=1-Math.pow(1-ve(T/1.15),3);c.rotation.x=ye(-Math.PI*.96,0,N),h.forEach(V=>{let W=ve((T-.55-V.delay)/.8),X=W<=0?0:1-Math.pow(2,-8*W)*Math.cos(W*8.5);V.g.rotation.x=ye(-Math.PI/2*.98,0,ve(X,0,1.12))+R,V.g.visible=W>0});let P=Ge?0:x;m.position.x=Math.sin(P*.55)*.22,M.position.x=-Math.sin(P*.5+1)*.26,y.position.x=Math.sin(P*.45+2)*.24,v.position.x=(Ge?0:ye(-1.3,1.5,ve(S*1.3)))+Math.sin(P*.3)*.3,v.rotation.z=Math.sin(P*.9)*.018,v.position.y=Math.sin(P*1.1)*.05,_.position.x=Math.sin(P*.2)*.4,f.rotation.z=P*.16;let L=ve(Ge?.7:Rt(1.6,3,T)*.8+Math.sin(P*.4)*.06);g[0].rotation.z=-L*.95,g[1].rotation.z=L*.95;let k=A?ve(42/w,50,76):ve(64/w,31,50),q=ye(.27,.56,ve(S*1.15));t.position.set(Ge?0:Ot.x*2.6,2+Math.sin(q)*k,Math.cos(q)*k),t.lookAt(0,A?1.9:ye(4.5,2.2,ve(S*1.2)),-.6),t.fov=A?28:24,t.updateProjectionMatrix(),r.rotation.y=Ge?0:ye(-.05,.1,S)}}}),Zb=s=>hn(s,()=>{let e=new U.Scene,t=new U.PerspectiveCamera(22,2,.5,200);pn(e,{sky:"#fff1e2",ground:"#d9a48c",fill:1.5,power:2.6,sun:"#ffe6c4",from:[-6,10,13],shadow:17,map:2048,soft:7});let n=Jt({rough:.95,grain:.1,night:.15}),i=new Je;de(i,Le(Qe(-34,-8,34,18)),-5.2,"#f8c9a4");for(let[w,b]of[[6.4,"#f9d2b0"],[4.6,"#fbdcbd"],[3,"#fdeacf"]]){let x=new U.Shape;x.absarc(0,0,w,0,Math.PI*2),de(i,x,-5.1+(6.4-w)*.04,b,{x:0,y:2.4})}let r=qt(2);for(let[w,b,x,S,A]of[[-4.3,"#d99a9b",1.3,2.2,1.1],[-3.7,"#a9698c",.7,1.7,.8]]){let T=[[-34,-4]];for(let R=-34;R<=34;R+=A){let N=x+r()*S;T.push([R,N],[R+A,N]);for(let P=.2;P<N-.25;P+=.36)r()>.5&&de(i,Le(Qe(R+A*.3,P,R+A*.3+.1,P+.16)),w+.05,"#ffe2ac",{d:.02})}T.push([34,-4]),de(i,Le(T),w,b)}e.add(i.mesh(n));let a=new Je;Ex(a);let o=a.mesh(n);o.position.set(0,-.7,-3.1),o.scale.setScalar(.78),e.add(o);let l=["#2f5c9e","#4a7fc4","#6d9fdc","#9cc4ee"].map((w,b)=>{let x=new Je;$a(x,0,60,7,w,.5-.04*b,44+b*2,b*.37);let S=x.mesh(n);return S.position.set(0,-.55-b*.34,-1.9+b*1.15),e.add(S),S}),c=["dq","el","ed"].map(w=>{let b=Ax(w).mesh(n);return e.add(b),b}),h=[0,1,2,3].map(w=>{let b=new Je;vd(b,0,0,0,.6+w%3*.16,"#fff4e6");let x=b.mesh(n);return x.position.z=-3,e.add(x),x}),u=(w,b,x)=>{let S=new U.PlaneGeometry(w,b,x*10,1),A=S.attributes.position;for(let T=0;T<A.count;T++){let R=(A.getX(T)/w+.5)*x*6.283;A.setZ(T,Math.sin(R)*.22+Math.sin(R*.5+1)*.08)}return S.computeVertexNormals(),S},d=new U.MeshStandardMaterial({color:"#9c2440",roughness:.72,side:U.DoubleSide}),f=[-1,1].map(w=>{let b=new U.Mesh(u(1,14,1),d);return b.receiveShadow=!0,b.q=w,e.add(b),b}),p=new U.Group,_=new U.Group;e.add(p,_);let g=2,m=9,v=4,M=30,y=()=>{let w=g<1.1;M=w?22.5:ve(56/g,26,46),t.fov=w?30:22,v=Math.tan(t.fov*Math.PI/360)*(M-3),m=v*g;let b=m+1.4;f.forEach(L=>{L.geometry.dispose(),L.geometry=u(b,v*2+3,w?7:15)});for(let L of[p,_])L.children.forEach(k=>k.geometry.dispose()),L.clear();let x=new Je,S=Math.max(5,Math.round(m/1.25)),A=(m+1)*2/S,T=w?.75:.95,R=(L,k)=>{let q=new U.Shape;q.moveTo(-m-1,4),q.lineTo(-m-1,0);for(let V=0;V<S;V++)q.quadraticCurveTo(-m-1+A*(V+.5),-T*L*2-k,-m-1+A*(V+1),-k*0);return q.lineTo(m+1,4),q.closePath(),q};de(x,R(1,.12),0,F.gold),de(x,R(1,-.06),.07,"#87223c"),de(x,R(.62,.1),.16,F.gold),de(x,R(.62,-.05),.22,"#a82c49");{let L=x.mesh(n);L.castShadow=!1,p.add(L)}let N=new Je;N.box(m*2+3,.5,1.4,[0,0,0],"#6b3a24").box(m*2+3,.09,1.46,[0,.27,0],F.gold);let P=Math.max(6,Math.round(m*1.1));for(let L=0;L<P;L++)N.ball(.15,[ye(-m+.8,m-.8,L/(P-1)),.4,.5],"#fff0c9",{seg:12,glow:4}).cyl(.17,.2,.12,[ye(-m+.8,m-.8,L/(P-1)),.3,.5],F.gold,{seg:12});_.add(N.mesh(n))};return{scene:e,camera:t,size(w){g=w,y()},frame({t:w,p:b}){let x=g<1.1,S=Ge?0:w,A=x?.9:v-2.55,T=Ge?1:Rt(.1,.42,b);l.forEach((N,P)=>{N.position.x=Math.sin(S*(.5-.05*P)+P*1.7)*.5+(Ge?0:(b-.5)*(P%2?-3:3)),N.position.y=-.55-P*.34+Math.sin(S*.8+P)*.05});let R=[-.56,0,.55];c.forEach((N,P)=>{let L=Ge?1:Rt(.2+P*.05,.5+P*.05,b);N.scale.setScalar(x?.92:Math.min(1.12,m/10.4)),N.position.x=(x?(P-1)*1.3:R[P]*m)+(x?0:-(1-L)*7),N.position.z=x?[-1.3,-.15,1][P]:-1.3,N.position.y=(x?[1.55,.1,-1.35][P]:-.62)+Math.sin(S*1.1+P*1.4)*.09-(1-L)*(x?4:.4),N.rotation.z=Math.sin(S*.8+P*2)*.028}),x&&l.forEach((N,P)=>{N.position.y=[1.45,0,-1.45,-2.7][P]+Math.sin(S*.8+P)*.05,N.position.z=[-.9,.3,1.5,2.2][P]}),o.position.y=x?1.2:-.7,h.forEach((N,P)=>{N.position.x=-9+P*6.2+Math.sin(S*.15+P)*1.5,N.position.y=(x?5.2:3.9)+P%2*.7}),f.forEach(N=>{let P=m+1.4,L=ye(1,x?.16:.2,T);N.scale.x=L,N.position.set(N.q*(m+.9-P*L/2),A,2.5),N.rotation.z=N.q*Math.sin(S*.7)*.004}),p.position.set(0,A+v-(x?.15:.05),3),_.position.set(0,A-v+.18,3.1),t.position.set(Ge?0:Ot.x*1.8+(b-.5)*2,A+.5-(Ge?0:Ot.y*.6),M),t.lookAt(0,A,-1),t.updateProjectionMatrix()}}},{own:!0});function Cx(){let s={pop:Yb,toy:Zb};if(At("[data-scene4]").forEach(r=>s[r.dataset.scene4](r)),Ge)return;let e=Tt(".fold");if(e){let r=At("li",e),a=Tt("ul",e),o=-1;r.forEach((c,h)=>{c.addEventListener("pointerenter",()=>o=h),c.addEventListener("pointerleave",()=>o=-1)});let l=r.map(()=>1.36);In(e,(c,h,u)=>{let d=a.clientWidth,f=d<900,p=f?Math.min(d*.74,300):d/5.75,_=ye(1.36,.34,Dt(ve(c/.5))),g=0,m=0,v=!1,M=0,y=[];r.forEach((b,x)=>{let S=Math.floor(x/2),A=o>=0&&Math.floor(o/2)===S?Math.min(_,.12):_;l[x]=cn(l[x],A,o>=0||Math.abs(l[x]-A)>.01?9:99,u),Math.abs(l[x]-A)>.002&&(v=!0),y.push([M,l[x]]),M+=p*Math.cos(l[x])});let w=f?ye(0,Math.min(0,d-M),ve((c-.25)/.6)):(d-M)/2;return r.forEach((b,x)=>{let S=y[x][1],A=x%2?-1:1,T=x%2?-p*Math.sin(y[x-1][1]):0;b.style.width=p+"px",b.style.transform=`translate3d(${(w+y[x][0]).toFixed(1)}px,0,${T.toFixed(1)}px) rotateY(${(A*S*57.2958).toFixed(2)}deg)`,b.style.setProperty("--sh",(x%2?.02+S*.12:S*.32).toFixed(3))}),v})}let t=Tt(".book");t&&In(t,r=>{let a=innerWidth<992?0:Dt(ve((r-.3)/.36)),o=Tt(".spread",t);o.style.setProperty("--t",a.toFixed(4)),o.style.setProperty("--sh",(Math.sin(a*Math.PI)*.8).toFixed(3));let l=innerWidth<992;Tt(".front",t).style.pointerEvents=!l&&a>.5?"none":"",Tt(".back",t).style.pointerEvents=l||a>.5?"":"none"}),At(".env").forEach((r,a)=>In(r,o=>{let l=ve((o-.1-(innerWidth<992?0:a*.05))/.3),c=ve(l/.4),h=Tt(".letter",r),u=h.offsetHeight,d=(1-Dt(ve((l-.35)/.65)))*(u-40);r.style.setProperty("--f",(180*(1-Dt(c))).toFixed(1)+"deg"),r.style.setProperty("--fz",c<.5?4:1),r.style.setProperty("--y",d.toFixed(1)+"px"),r.style.setProperty("--c",Math.max(0,d-70).toFixed(1)+"px"),Tt(".seal",r).style.opacity=1},!1));let n=Tt(".unfold");if(n){let r=n.firstElementChild,a=6,o=null,l=0,c=()=>{o&&o.remove(),l=innerWidth,o=document.createElement("div"),o.className="slices",o.setAttribute("aria-hidden","true"),o.inert=!0;let h=n.clientWidth;for(let u=0;u<a;u++){let d=document.createElement("div");d.className="slice",d.style.width=h/a+1+"px";let f=r.cloneNode(!0);f.removeAttribute("id"),At("[id]",f).forEach(p=>p.removeAttribute("id")),f.style.width=h+"px",f.style.height=r.offsetHeight+"px",f.style.transform=`translateX(${-u*h/a}px)`,d.append(f),o.append(d)}n.append(o)};In(n,h=>{let u=Dt(ve((h-.1)/.34));if(u>=1){o&&(o.style.display="none");return}(!o||l!==innerWidth)&&c(),o.style.display="";let d=n.clientWidth,f=d/a,p=(1-u)*1.3,_=d*Math.cos(p);[...o.children].forEach((g,m)=>{g.style.transformOrigin="0 50%",g.style.transform=`translate3d(${((d-_)/2+m*f*Math.cos(p)).toFixed(1)}px,0,${(m%2?-f*Math.sin(p):0).toFixed(1)}px) rotateY(${((m%2?-1:1)*p*57.2958).toFixed(2)}deg)`,g.style.setProperty("--sh",(m%2?p*.12:p*.42).toFixed(3))})},!1)}At(".cal").forEach((r,a)=>In(r,o=>{let l=ve((o-.36-(innerWidth<832?0:a*.07))/.24);r.style.setProperty("--r",(Dt(l)*158).toFixed(1)+"deg"),r.style.setProperty("--o",l>.55?(1-(l-.55)/.3).toFixed(2):1)},!1));let i=Tt(".invite");i&&In(i,r=>{Tt(".cta",i).style.setProperty("--r",(-(1-Dt(ve((r-.08)/.34)))*62).toFixed(2)+"deg")},!1)}var Rc="#e8a9b0",Jb="#c65b72",$b="#5f8a63",as=.92,Bp=(s,e,t=.18)=>{let n=new U.Mesh(new U.PlaneGeometry(90,90).rotateX(-Math.PI/2),new U.ShadowMaterial({opacity:t,color:"#3a1022"}));return n.position.y=e,n.receiveShadow=!0,s.add(n),n},Cc=(s,e=40)=>new U.LatheGeometry(s.map(t=>new U.Vector2(...t)),e),Yn=(s,e,t,n,i,r,a="#f0c8a6",o={})=>(s.cyl(.13*i,(o.gown?.3:.2)*i,.62*i,[e,t+.31*i,n],r,{seg:14}).ball(.14*i,[e,t+.6*i,n],r,{seg:14}).ball(.135*i,[e,t+.86*i,n],a,{seg:14}),o.hair&&s.ball(.142*i,[e,t+.9*i,n-.03*i],o.hair,{seg:14,s:[1,.9,1]}),s),Kb=()=>{let s=document.createElement("canvas");s.width=s.height=1024;let e=s.getContext("2d"),t=qt(5);for(let i=0;i<22;i++){e.fillStyle=["#d8ab7a","#cf9f6d","#dfb587","#c99763"][t()*4|0],e.fillRect(0,i*47,1024,46),e.fillStyle="#7a4f2c",e.fillRect(0,i*47+45,1024,2);let r=t()*1024;e.fillRect(r,i*47,2,46);for(let a=0;a<9;a++)e.fillStyle=`rgba(90,50,20,${.04+t()*.08})`,e.fillRect(t()*900,i*47+t()*44,80+t()*240,1)}let n=new U.CanvasTexture(s);return n.colorSpace=U.SRGBColorSpace,n.anisotropy=8,n},yd=(s,e,t,n=2)=>{let i=qt(n);for(let r=0;r<e;r++){let a=t(r/e,i);s.ball(.1+i()*.07,a,["#fff",Rc,Jb,"#f7dfe0",$b][i()*5|0],{seg:6})}},Qb=[s=>{s.cyl(1.2,1.25,.16,[0,.08,0],F.claret,{seg:40}).box(2,1.15,.08,[0,1.15,-.45],F.night).box(1.86,1,.02,[0,1.15,-.4],F.pale,{glow:.5});for(let[e,t]of[[-.6,.3],[-.25,.45],[.1,.62],[.45,.8]])s.box(.22,t,.03,[e,.74+t/2,-.38],e>.4?F.claret:F.tide);s.box(.07,.6,.07,[-.85,.42,-.45],F.black).box(.07,.6,.07,[.85,.42,-.45],F.black).box(.34,.5,.26,[.55,.41,.45],F.wood).box(.42,.05,.34,[.55,.68,.45],F.brass,{r:[.3,0,0]}),Yn(s,.55,.16,.12,.72,F.night,"#d9a27a"),Yn(s,-.5,.16,.3,.72,F.white,"#a86f4a")},s=>{s.cyl(1.2,1.25,.12,[0,.06,0],"#fff",{seg:40}),yd(s,120,(e,t)=>{let n=e*Math.PI;return[Math.cos(n)*1+(t()-.5)*.2,.3+Math.sin(n)*1.75+(t()-.5)*.2,-.4+(t()-.5)*.2]}),Yn(s,-.24,.12,-.1,.8,F.black,"#d9a27a",{hair:"#3b2418"}),Yn(s,.24,.12,-.1,.8,"#fff","#f5d9c0",{gown:1,hair:"#7a4a26"}),s.cyl(.26,.26,.16,[.82,.62,.5],"#fff",{seg:20}).cyl(.18,.18,.16,[.82,.78,.5],"#fff",{seg:20}).cyl(.1,.1,.16,[.82,.94,.5],"#fff",{seg:20}).cyl(.32,.3,.42,[.82,.33,.5],Rc,{seg:20}),yd(s,12,(e,t)=>[.82+Math.cos(e*6.3)*.24,.56,.5+Math.sin(e*6.3)*.24],7)},s=>{s.cyl(1.05,1.05,.42,[0,.21,0],Rc,{seg:40}).cyl(.74,.74,.4,[0,.62,0],"#fff",{seg:40}).cyl(.44,.44,.36,[0,1,0],F.claret,{seg:30});for(let e=0;e<20;e++){let t=e/20*6.283;s.ball(.085,[Math.cos(t)*1.02,.42,Math.sin(t)*1.02],"#fff",{seg:8}).ball(.07,[Math.cos(t)*.72,.82,Math.sin(t)*.72],F.gold,{seg:8})}for(let e=0;e<6;e++){let t=e/6*6.283;s.cyl(.03,.03,.3,[Math.cos(t)*.28,1.33,Math.sin(t)*.28],F.tide,{seg:6}).ball(.05,[Math.cos(t)*.28,1.53,Math.sin(t)*.28],F.gold,{seg:6,glow:2,s:[1,1.5,1]})}for(let e=0;e<9;e++){let t=e/9*6.283+.2,n=1.2,i=2.1+e%3*.42;s.rod([Math.cos(t)*n,0,Math.sin(t)*n],[Math.cos(t)*n*1.1,i,Math.sin(t)*n*1.1],.008,"#8f86b0").ball(.27,[Math.cos(t)*n*1.1,i+.26,Math.sin(t)*n*1.1],[F.claret,F.tide,F.gold][e%3],{seg:16,s:[1,1.18,1]})}},s=>{s.cyl(.16,.18,.5,[0,.25,0],F.wood),[[1.15,1.05,.75],[.92,.95,1.35],[.68,.85,1.95],[.42,.75,2.5]].forEach(([e,t,n],i)=>{s.cyl(0,e,t,[0,n,0],["#2f6b4a","#357552","#3c805a","#438a62"][i],{seg:18});for(let r=0;r<9-i;r++){let a=r/(9-i)*6.283+i;s.ball(.075,[Math.cos(a)*e*.9,n-t*.42,Math.sin(a)*e*.9],[F.claret,F.gold,F.white][r%3],{seg:8,glow:r%3===1?1.6:.2})}}),s.ball(.16,[0,2.98,0],F.gold,{seg:5,glow:2});for(let e=0;e<7;e++){let t=e/7*6.283,n=.24+e%3*.07;s.box(n,n,n,[Math.cos(t)*1.12,n/2,Math.sin(t)*1.12],[F.claret,F.tide,F.white][e%3],{r:[0,t,0]}).box(n*1.03,n*1.03,n*.2,[Math.cos(t)*1.12,n/2,Math.sin(t)*1.12],F.gold,{r:[0,t,0]})}},s=>{for(let[e,t,n,i]of[[-.35,-.2,1,F.claret],[.75,.5,.7,F.tide]]){s.cyl(.035*n,.035*n,2.3*n,[e,1.15*n,t],F.white);for(let r=0;r<12;r++){let a=r/12*6.283,o=new U.CylinderGeometry(.02*n,1.25*n,.5*n,2,1,!0,a,6.283/12);s.geo(o,r%2?"#fff":i,{at:[e,2.12*n,t]}),s.geo(o.clone().scale(-1,1,1),r%2?"#eee":i,{at:[e,2.11*n,t],s:[-1,1,1]})}s.ball(.05*n,[e,2.4*n,t],F.gold)}for(let e=0;e<5;e++){let t=e/5*6.283+.5,n=new U.Matrix4().makeRotationY(-t).setPosition(Math.cos(t)*.95,0,Math.sin(t)*.95);s.within(n,i=>{i.box(.62,.03,.4,[-.02,.3,0],e%2?F.claret:F.tide,{r:[0,0,.62]}).box(.62,.032,.12,[-.02,.301,0],"#fff",{r:[0,0,.62]});for(let r of[-.21,.21])i.rod([-.32,0,r],[.28,.55,r],.018,F.wood).rod([.26,0,r],[-.22,.32,r],.018,F.wood)})}s.cyl(.3,.24,.26,[.1,.5,1],F.black,{seg:18}).cyl(.31,.31,.02,[.1,.64,1],"#ff9a5a",{seg:18,glow:1.2});for(let e=0;e<3;e++)s.rod([.1+Math.cos(e*2.1)*.2,.4,1+Math.sin(e*2.1)*.2],[.1+Math.cos(e*2.1)*.3,0,1+Math.sin(e*2.1)*.3],.018,F.black)},s=>{s.box(.95,2.5,.95,[0,1.25,0],"#d9bd8d").box(1.1,.95,1.1,[0,2.9,0],"#e2c899").box(1.2,.1,1.2,[0,2.4,0],F.gold).box(1.2,.1,1.2,[0,3.42,0],F.gold);for(let e=0;e<4;e++){let t=e*Math.PI/2,n=new U.Matrix4().makeRotationY(t);s.within(n,i=>{i.cyl(.4,.4,.05,[0,2.9,.56],"#fffbe9",{seg:28,r:[Math.PI/2,0,0],glow:.9}).box(.045,.34,.03,[0,3.05,.6],F.night).box(.045,.26,.03,[.02,3,.605],F.night,{r:[0,0,-.06]});for(let r of[-.28,0,.28])i.box(.13,1.7,.03,[r,1.35,.475],"#b8945f").box(.07,1.5,.03,[r,1.35,.49],"#ffd58a",{glow:.7})})}s.cyl(0,.82,1,[0,3.95,0],"#50617a",{seg:4,r:[0,Math.PI/4,0]}).ball(.08,[0,4.5,0],F.gold,{glow:1.5})},s=>{s.cyl(1.25,1.28,.05,[0,.03,0],F.claret,{seg:40});for(let e=0;e<3;e++){let t=e*2.094+.5;s.rod([0,1.15,0],[Math.cos(t)*.55,.05,Math.sin(t)*.55],.03,F.black)}s.box(.95,.5,.42,[0,1.42,0],F.night).cyl(.15,.19,.36,[.64,1.42,0],F.black,{seg:18,r:[0,0,Math.PI/2]}).cyl(.15,.15,.02,[.83,1.42,0],F.tide,{seg:18,r:[0,0,Math.PI/2],glow:.8}).cyl(.27,.27,.12,[-.26,1.92,0],F.black,{seg:22,r:[Math.PI/2,0,0]}).cyl(.21,.21,.12,[.22,1.86,0],F.black,{seg:22,r:[Math.PI/2,0,0]}).ball(.05,[-.4,1.55,.22],"#ff5a5a",{glow:2});for(let e of[-1,1])s.rod([e*.95,0,-.75],[e*.95,2.2,-.75],.03,F.black).box(.55,.4,.22,[e*.95,2.3,-.7],F.black,{r:[.35,-e*.4,0]}).box(.46,.32,.03,[e*.92,2.26,-.56],"#fff3cf",{r:[.35,-e*.4,0],glow:1.6});s.box(.62,.42,.04,[.55,.3,.85],F.black,{r:[-.25,-.3,0]});for(let e=0;e<4;e++)s.box(.11,.1,.045,[.33+e*.15,.56,.8],e%2?F.black:"#fff",{r:[-.25,-.3,.12]})},s=>{s.cyl(1.2,1.25,.14,[0,.07,0],F.night,{seg:40}).box(.12,.4,.7,[-.6,.3,0],F.brass).box(.12,.4,.7,[.6,.3,0],F.brass)}],jb=s=>hn(s,()=>{let e=new U.Scene,t=new U.PerspectiveCamera(24,1,1,120),n=pn(e,{sky:"#fff6f2",ground:"#c98f97",fill:1.75,power:2.5,from:[-6,12,8],shadow:8,map:2048,soft:5}),i=new U.Group;e.add(i),Bp(e,-1.15,.16);let r=new U.Mesh(new U.CircleGeometry(4.75,72).rotateX(-Math.PI/2),new U.MeshStandardMaterial({map:Kb(),roughness:.7}));r.receiveShadow=!0,i.add(r);let a=Jt(),o=new Je;o.cyl(4.75,4.75,.5,[0,-.26,0],F.wood,{seg:72,open:!0}),o.geo(new U.TorusGeometry(6.35,.17,12,90).rotateX(Math.PI/2),F.brass,{at:[0,-.12,0]}),o.cyl(6.35,5.5,1,[0,-.62,0],F.night,{seg:80,open:!0}).cyl(5.5,5.5,.04,[0,-1.12,0],F.night,{seg:80});for(let L=0;L<30;L++){let k=L/30*6.283;o.cyl(.025,.025,.42,[Math.cos(k)*4.66,.21,Math.sin(k)*4.66],"#fff",{seg:6})}o.geo(new U.TorusGeometry(4.66,.035,8,90).rotateX(Math.PI/2),F.brass,{at:[0,.43,0]}),i.add(o.mesh(a));let l=is(1,1,{geometry:new U.RingGeometry(4.75,6.3,90,1).rotateX(-Math.PI/2),deep:"#3f79c4",sky:"#a9cdf3",scale:1.7,mirror:0,glitter:1,amp:1});l.position.y=-.24,i.add(l);let c=kn("dq");c.scale.setScalar(.2),i.add(c);let h=Qb.map((L,k)=>{let q=new Je;L(q);let V=q.mesh(a),W=new U.Group;if(W.add(V),k===7){let X=kn("ed");X.scale.setScalar(.42),X.position.y=.62,W.add(X)}return W.k=0,W.visible=!1,i.add(W),W}),u=620,d=ss(u,null,11),f=new Float32Array(u),p=qt(4),_=Array.from({length:u},(L,k)=>{let q=Math.sqrt(2.1+(k+.5)*.0305),V=k*2.39996;return[Math.cos(V)*q,Math.sin(V)*q,Math.PI/2-V+Math.PI,p()*6.28,q]});i.add(d);let g=170,m=new U.InstancedMesh(new U.OctahedronGeometry(.05),new U.MeshStandardMaterial({roughness:.6,emissive:"#fff",emissiveIntensity:.12}),g),v=new U.Object3D,M=new U.Color,y=Array.from({length:g},()=>[p(),p(),p(),p()]);m.frustumCulled=!1,i.add(m);let w={1:["#fff",Rc,"#f7dfe0"],2:[F.claret,F.tide,F.gold],3:["#fff"],5:[F.gold,"#ff8fa3",F.tide,"#fff"]},b=-1,x=0,S=Tt("#s-o"),A=Tt("#s-g"),T=Tt("#s-d"),R={v:0},N=1,P=L=>s.classList.toggle("dusk",L);return{scene:e,camera:t,size(L){N=L},frame({t:L,dt:k,p:q,first:V}){let W=Math.max(0,S.selectedIndex),X=ve(Math.round(+A.value||0),0,u),K=T.value?+T.value.slice(5,7):0,ue=K===12||K>0&&K<3||K===11,ie=W===3||W===5||ue;ie!==R.on&&(R.on=ie,P(ie)),R.v=V?+ie:cn(R.v,+ie,3,k),a.u.uGlow.value=ye(.25,1.1,R.v),n.d.intensity=ye(2.5,1.5,R.v),n.h.intensity=ye(1.75,1.25,R.v),n.d.color.set("#fff3df").lerp(M.set("#b9c8ff"),R.v),h.forEach((H,oe)=>{let Me=oe===W?1:0;H.k=V?Me:cn(H.k,Me,Me?5:11,k),H.visible=H.k>.02;let Se=Me?H.k*(1+.16*Math.sin(H.k*Math.PI)):H.k;H.scale.setScalar(Math.max(.001,Se)),H.rotation.y=(1-H.k)*1.4*(Me?-1:1)});for(let H=0;H<u;H++){let oe=H<X?1:0;f[H]=V?oe:cn(f[H],oe,oe?Math.max(1.6,7-H*.008):9,k);let Me=_[H],Se=Ge?0:Math.max(0,Math.sin(L*3.1+Me[3]))*(W===2||W===5?.13:.045);d.put(H,Me[0],Se*f[H]+(1-f[H])*-.15,Me[1],Me[2]+Math.sin(L*.8+Me[3])*.25,.42*f[H])}d.done();let Be=ue&&!w[W]?3:w[W]?W:-1;if(Be!==b){if(x=Math.max(0,x-k*3),x===0||V){if(b=Be,w[b])for(let H=0;H<g;H++)m.setColorAt(H,M.set(w[b][H%w[b].length]));m.instanceColor&&(m.instanceColor.needsUpdate=!0)}}else x=Math.min(1,x+k*2);if(m.visible=b>0&&!Ge,m.visible){for(let H=0;H<g;H++){let oe=y[H];if(b===5){let Me=H%5,Se=(L*.42+Me*.23)%1,Ie=1-Math.exp(-4*Se),Ve=oe[0]*6.283,ne=oe[1]*2-1,le=Math.sqrt(1-ne*ne),ae=1.5*Ie;v.position.set(Math.cos(Me*1.9+1)*2.7+Math.cos(Ve)*le*ae,4.6+Math.sin(Me*2.3)*.7+ne*ae-Se*Se*.9,Math.sin(Me*1.9+1)*1.4-1+Math.sin(Ve)*le*ae),v.scale.setScalar(x*1.5*(1-Se))}else{let Me=(oe[1]-L*(.09+oe[2]*.06))%1,Se=(Me+1)%1,Ie=oe[0]*6.283,Ve=Math.sqrt(oe[3])*5;v.position.set(Math.cos(Ie)*Ve+Math.sin(L+oe[2]*9)*.2,Se*5,Math.sin(Ie)*Ve),v.scale.setScalar(x*(b===3?.8:1.05)*Math.min(1,Se*8)*Math.min(1,(1-Se)*8))}v.rotation.set(L*2+H,L*1.3+H,0),v.updateMatrix(),m.setMatrixAt(H,v.matrix)}m.instanceMatrix.needsUpdate=!0}let $=-L*.16;c.position.set(Math.cos($)*5.5,-.2+Math.sin(L*1.3)*.015,Math.sin($)*5.5),c.rotation.y=-$+Math.PI/2,l.u.t.value=L;let fe=X?Math.sqrt(2.1+X*.0305):1.5,Ee=ye(.86,1,ve((fe-2.4)/2)),ze=ve(36.5/Math.min(N,1.2),31,46)*Ee;i.rotation.y=Ge?.3:L*.05+Ot.x*.22,t.position.set(0,ze*ye(.56,.72,q),ze*.8),t.lookAt(0,W===5?1.15:.55,0)}}}),e2=s=>{let e=At("ol li",s);return hn(s,()=>{let t=new U.Scene,n=new U.PerspectiveCamera(30,2,.5,120);pn(t,{sky:"#ffeef0",ground:"#5a1428",fill:1.35,power:2.7,from:[7,13,9],shadow:12,map:2048,soft:5});let i=Jt({night:.5}),r=new U.Group,a=new Je;t.add(r);let o=1.35,l=(_,g=3)=>[Math.cos(_*as)*g,_*o,-Math.sin(_*as)*g];for(let _=-3;_<9;_++){let g=new U.Shape;g.moveTo(.35,0),g.absarc(0,0,4.25,-as*.46,as*.46,!1),g.lineTo(.35,0);let m=new U.ExtrudeGeometry(g,{depth:.16,bevelEnabled:!1,curveSegments:16});m.rotateX(-Math.PI/2),a.geo(m,_<0||_>5?"#7a1c35":"#fff6ee",{at:[0,_*o-.16,0],r:[0,_*as,0]}),m.scale(1.012,1,1.012),_>=0&&_<6&&a.geo(m,F.brass,{at:[0,_*o-.2,0],r:[0,_*as,0],s:[1,.4,1]});let v=l(_,4.1);a.cyl(.035,.035,1.25,[v[0],v[1]+.62,v[2]],F.brass,{seg:8})}a.cyl(.36,.36,22,[0,4,0],F.brass,{seg:28});let c=[];for(let _=-30;_<=84;_++){let g=l(_/10,4.1);c.push(new U.Vector3(g[0],g[1]+1.25,g[2]))}a.geo(new U.TubeGeometry(new U.CatmullRomCurve3(c),260,.05,8),F.brass),r.add(a.mesh(i));let h=[_=>{_.box(1.7,1.1,.08,[0,.75,0],"#fff",{r:[-.18,0,0]}),_.rod([-.84,1.28,-.05],[0,.72,.1],.022,F.brass).rod([.84,1.28,-.05],[0,.72,.1],.022,F.brass).cyl(.16,.16,.06,[0,.7,.11],F.claret,{seg:18,r:[Math.PI/2-.18,0,0]}).box(1.2,.1,.5,[0,.05,0],F.night)},_=>{Yn(_,-.5,0,.1,1.25,F.night,"#f0c8a6",{hair:"#3b2418"}),Yn(_,.5,0,.1,1.25,F.tide,"#a86f4a",{hair:"#17161c"}),_.rod([-.33,.62,.2],[.33,.62,.2],.05,"#e2b592")},_=>{_.box(1.4,1.45,.12,[0,.82,0],"#fff",{r:[-.14,0,0]}).box(1.42,.32,.14,[0,1.42,-.085],F.claret,{r:[-.14,0,0]});for(let g=0;g<20;g++)_.box(.16,.14,.02,[-.5+g%5*.25,1.1-(g/5|0)*.22,.03+(g/5|0)*.032],g===13?F.claret:"#d9d3e6",{r:[-.14,0,0],s:g===13?[1.3,1.3,1.6]:[1,1,1]});_.box(1,.08,.5,[0,.04,0],F.night)},_=>{_.box(1.3,1.65,.04,[0,.9,0],"#fffdf8",{r:[-.3,0,0]});for(let g=0;g<6;g++)_.box(g===5?.5:.95,.035,.02,[g===5?-.22:0,1.42-g*.17,-.14+g*.053],"#a9a7b4",{r:[-.3,0,0]});_.rod([-.35,.38,.21],[.1,.45,.19],.018,F.night).rod([.1,.42,.24],[.62,1.05,.62],.05,F.claret,{seg:10}).rod([.1,.42,.24],[.05,.36,.21],.025,F.gold);for(let g=0;g<4;g++)_.cyl(.22,.22,.07,[.75,.04+g*.075,.1],g%2?F.gold:F.brass,{seg:20})},_=>{_.cyl(.8,.7,.07,[0,.32,0],"#fff",{seg:36}).geo(new U.SphereGeometry(.62,28,12,0,6.29,0,Math.PI/2),"#cfd3e2",{at:[0,.36,0]}).ball(.09,[0,1.03,0],F.gold,{seg:12}).cyl(.4,.5,.28,[0,.14,0],F.night,{seg:26}),_.cyl(.13,.13,.72,[.95,.36,-.2],"#2f5a42",{seg:14}).cyl(.05,.12,.24,[.95,.83,-.2],"#2f5a42",{seg:12}).cyl(.055,.055,.2,[.95,1.02,-.2],F.gold,{seg:12}),_.ball(.13,[-.95,.6,0],F.night,{seg:12,s:[1.2,.85,1]}).ball(.13,[-.5,.72,.35],F.night,{seg:12,s:[1.2,.85,1]}).rod([-.83,.6,0],[-.83,1.35,0],.025,F.night).rod([-.38,.72,.35],[-.38,1.47,.35],.025,F.night).rod([-.83,1.35,0],[-.38,1.47,.35],.05,F.night)},_=>{_.box(.1,.35,.5,[-.7,.17,0],F.brass).box(.1,.35,.5,[.7,.17,0],F.brass)}].map((_,g)=>{let m=new Je;_(m);let v=new U.Group;if(v.add(m.mesh(i)),g===5){let y=kn("el");y.scale.setScalar(.42),y.position.y=.32,y.night(.9),v.add(y)}let M=l(g,2.65);return v.position.set(...M),v.rotation.y=g*as+Math.PI/2,r.add(v),v}),u=ss(5,null,7);r.add(u);let d=2,f=-1,p=_=>{_!==f&&(f=_,e.forEach((g,m)=>{g.classList.toggle("now",m===_),g.classList.toggle("done",m<_)}))};return{scene:t,camera:n,size(_){d=_},frame({t:_,p:g}){let m=Bn()||d<1.1,v=Bn()&&!Ge?ve((innerHeight*.76-e[0].getBoundingClientRect().top)/e[0].offsetHeight-.35,0,5):ve(g*6.2-.35,0,5),M=Math.floor(v),y=Math.min(5,M+Dt(ve((v-M-.3)/.5)));p(Math.round(y)),h.forEach((x,S)=>{let A=Ge?1:ve(1-Math.abs(S-y)*.8);x.scale.setScalar(ye(.62,1.02,Dt(A))),x.position.y=S*o+(A>.6&&!Ge?Math.abs(Math.sin(_*1.6))*.05:0)});for(let x=0;x<5;x++){let S=ve(y-0-x*.11,0,5),A=S-Math.floor(S),T=(S-.36+x%2*.09)*as,R=3.5-x%3*.34,N=Math.floor(S)+Rt(.3,.7,A);u.put(x,Math.cos(T)*R,N*o+Math.sin(A*Math.PI)*.45*(A>0&&A<1?1:0),-Math.sin(T)*R,T+Math.PI,.82)}u.done();let w=y*as+.12+(Ge?0:Ot.x*.1),b=m?15.5:14.5;r.position.y=-y*o,n.position.set(Math.cos(w)*b,3.7-(Ge?0:Ot.y*.5),-Math.sin(w)*b),n.lookAt(0,.75,0),m?n.clearViewOffset():n.setViewOffset(1e3,1e3/d,innerWidth<1200?-300:-215,0,1e3,1e3/d)}}})};function t2(s,e,t){let n=document.createElement("canvas"),i=n.width=900,r=n.height=420,a=n.getContext("2d",{willReadFrequently:!0});a.font="700 400px Cabin,Arial,sans-serif",a.textAlign="center",a.textBaseline="middle",a.letterSpacing="14px",a.fillText(s,i/2,r/2);let o=a.getImageData(0,0,i,r).data,l=(w,b)=>o[((b|0)*i+(w|0))*4+3]>128,c=w=>{let b=[],x=0;for(let S=w/2;S<r;S+=w*.866,x++)for(let A=x%2*w/2;A<i;A+=w)l(A,S)&&b.push([A,S]);return b},h=6,u=90;for(let w=0;w<22;w++){let b=(h+u)/2;c(b).length>=e?h=b:u=b}let d=c(h),f=t/h,p=d.length-e,_=[],g=0;d.forEach((w,b)=>{if(p&&Math.floor((b+1)*p/d.length)>g){g++;return}_.push(w)});let m=1e9,v=-1e9,M=-1e9,y=1e9;for(let w of _)m=Math.min(m,w[0]),v=Math.max(v,w[0]),M=Math.max(M,w[1]),y=Math.min(y,w[1]);return{p:_.map(w=>[(w[0]-(m+v)/2)*f,(w[1]-M)*f]),w:(v-m)*f,h:(M-y)*f}}var n2=s=>{let e=At(".sizes li",s),t=e.map(n=>+n.dataset.cap);return hn(s,()=>{let n=new U.Scene,i=new U.PerspectiveCamera(22,2,1,400);pn(n,{sky:"#ffffff",ground:"#a9c3e6",fill:1.7,power:2.4,from:[-14,26,10],shadow:27,map:2048,soft:3}),Bp(n,0,.2);let r=.56,a=t.map(m=>t2(String(m),m,r)),o=t.reduce((m,v)=>m+v),l=ss(o,null,31);n.add(l);let c=qt(12),h=[];a.forEach((m,v)=>m.p.forEach(M=>h.push({g:v,p:M,s:[(c()-.5)*90,c()*30-7],d:c(),f:c()*6.28})));let u=[[0,0],[0,0],[0,0]],d=[0,0,0],f=2,p=60,_=0,g=-1;return e.forEach((m,v)=>{for(let[M,y]of[["pointerenter",v],["focusin",v],["pointerleave",-1],["focusout",-1]])m.addEventListener(M,()=>g=y)}),{scene:n,camera:i,size(m){f=m;let v=m<1.1,M=4.2;if(v){let y=0;a.forEach((b,x)=>{y+=b.h*(x?1:0)+(x?5.4:0),u[x]=[0,y]});let w=(u[2][1]-a[0].h)/2+1.4;u.forEach(b=>b[1]-=w),p=Math.max((a[0].w+3)/m,38)/(2*Math.tan(11*Math.PI/180)),_=0}else{let y=a.reduce((b,x)=>b+x.w,0)+M*2,w=-y/2;a.forEach((b,x)=>{u[x]=[w+b.w/2,4.4],w+=b.w+M}),p=Math.max((y+8)/m,23)/(2*Math.tan(11*Math.PI/180)),_=0}},frame({t:m,dt:v,p:M,first:y,v:w}){let b=f<1.1,x=Ge?1:ve((M-(b?.16:.03))/(b?.3:.62));d.forEach((A,T)=>d[T]=cn(A,g===T?1:0,7,v)),h.forEach((A,T)=>{let R=Dt(ve((x-A.d*.42)/.58)),N=u[A.g][0]+A.p[0],P=u[A.g][1]+A.p[1],L=ye(A.s[0]*(b?.4:1),N,R),k=ye(A.s[1],P,R),q=R>0&&R<1,V=d[A.g]*Math.max(0,Math.sin(m*7-A.p[0]*.5))*.9+(q?Math.abs(Math.sin(m*9+A.f))*.12:Ge?0:Math.max(0,Math.sin(m*1.7+A.f)-.93)*3);l.put(T,L,V,k,q?Math.atan2(N-A.s[0],P-A.s[1]):Math.sin(A.f)*.3,1.32)}),l.done();let S=b?1.02:ye(.62,.98,Dt(x));if(i.position.set(Ge?0:Ot.x*2.5,Math.sin(S)*p,Math.cos(S)*p+_),i.lookAt(0,0,b?_:-3.7),i.updateMatrixWorld(),b)e.forEach(A=>A.style.setProperty("--o",1));else{let A=w.box.clientWidth,T=w.box.clientHeight,R=w.box.getBoundingClientRect(),N=Tt(".sizes",s).getBoundingClientRect();e.forEach((P,L)=>{let k=Sc(new U.Vector3(u[L][0],0,u[L][1]+1.5),i,A,T);P.style.setProperty("--x",ve(k[0]+R.left-N.left,116,A-116).toFixed(1)+"px"),P.style.setProperty("--y",(k[1]+R.top-N.top).toFixed(1)+"px"),P.style.setProperty("--o",ve((x-.7)/.25).toFixed(3))})}}}},{own:!0})},i2=s=>hn(s,()=>{let e=new U.Scene,t=new U.PerspectiveCamera(26,2,.5,120);pn(e,{sky:"#fffaf4",ground:"#d8b9a5",fill:1.45,power:2.8,from:[-7,11,-3],shadow:10,map:2048,soft:6});let n=Jt({rough:.35}),i=Jt({rough:.95,side:U.DoubleSide}),r=new U.MeshStandardMaterial({color:"#e9f1fb",roughness:.08,metalness:.1,transparent:!0,opacity:.42,side:U.DoubleSide,depthWrite:!1}),a=new Je;a.cyl(6.2,6.2,.12,[0,-.06,0],"#fffdfa",{seg:90});let o=[];for(let m=0;m<=180;m++){let v=m/180*6.2832;o.push(new U.Vector2(Math.cos(v),Math.sin(v)))}let l=new U.CylinderGeometry(6.2,6.6,3.6,180,1,!0),c=l.attributes.position;for(let m=0;m<c.count;m++)if(c.getY(m)<0){let v=Math.atan2(c.getZ(m),c.getX(m)),M=1+.035*Math.sin(v*26);c.setX(m,c.getX(m)*M),c.setZ(m,c.getZ(m)*M)}l.computeVertexNormals(),a.geo(l,"#fbf5ee",{at:[0,-1.85,0]}),e.add(a.mesh(i));let h=(m,v,M,y,w={})=>{let b=new Je;m(b);let x=b.mesh(w.mat||n);return x.home=[v,M,y],x.o=w,e.add(x),x},u="#c9cede",d=m=>{m.box(.1,.035,1.25,[0,0,.35],u).box(.24,.035,.18,[0,0,-.36],u);for(let v=0;v<4;v++)m.box(.036,.03,.42,[-.1+v*.068,0,-.64],u)},f=m=>{m.box(.13,.045,.95,[0,0,.5],u).slab([[-.07,0],[.07,0],[.09,.75],[.02,1.05],[-.07,.95]],.03,[0,0,.05],u,{r:[-Math.PI/2,0,0]})},p=m=>m.box(.09,.035,1.1,[0,0,.42],u).ball(.2,[0,.02,-.34],u,{seg:16,s:[.85,.25,1.25]}),_=[h(m=>m.geo(Cc([[0,.02],[1.62,.02],[1.72,.07],[1.76,.1],[1.7,.1],[1.6,.06],[0,.06]],64),F.brass),0,0,1.5),h(m=>m.geo(Cc([[0,.02],[.95,.02],[1.4,.12],[1.44,.15],[1.38,.15],[.95,.07],[0,.07]],64),"#fff").geo(new U.TorusGeometry(1.36,.014,6,70).rotateX(Math.PI/2),F.claret,{at:[0,.152,0]}),0,.08,1.5),h(m=>m.geo(Cc([[0,.02],[.6,.02],[.95,.1],[.98,.12],[.92,.12],[.6,.06],[0,.06]],56),"#fff").geo(new U.TorusGeometry(.92,.012,6,60).rotateX(Math.PI/2),F.gold,{at:[0,.122,0]}),0,.2,1.5),h(m=>{for(let v=0;v<7;v++){let M=(v-3)*.3;m.slab([[0,0],[.17,.75],[0,1],[-.17,.75]],.03,[0,.06,-.02*v],v%2?F.claret:"#9d2f4b",{r:[-.42,0,M]})}m.geo(new U.TorusGeometry(.13,.045,8,20),F.gold,{at:[0,.16,0]})},0,.3,1.62,{spin:2}),h(d,-2.1,.03,1.5),h(d,-2.5,.03,1.55),h(f,2.08,.03,1.45),h(p,2.5,.03,1.5),h(m=>m.geo(Cc([[0,.01],[.42,.02],[.42,.04],[.05,.07],[.04,.95],[.28,1.1],[.43,1.42],[.38,1.95]],36),"#fff"),1.55,0,-.55,{mat:r,spin:1}),h(m=>m.geo(Cc([[0,.01],[.36,.02],[.36,.04],[.04,.07],[.035,.95],[.16,1.1],[.2,2.05]],32),"#fff"),2.3,0,-.15,{mat:r,spin:1}),h(m=>{m.cyl(.36,.28,.55,[0,.28,0],F.night,{seg:28}),yd(m,64,(v,M)=>{let y=v*47,w=Math.sqrt(v)*.85;return[Math.cos(y)*w,.72+(1-v)*.5+M()*.1,Math.sin(y)*w]},9)},-.35,0,-1.9,{spin:2}),...[[-1.9,-1.5],[1.2,-2.3]].map(([m,v])=>h(M=>M.cyl(.26,.3,.07,[0,.04,0],F.brass,{seg:24}).cyl(.045,.06,.5,[0,.3,0],F.brass).cyl(.13,.13,.05,[0,.55,0],F.brass,{seg:18}).cyl(.065,.065,1.1,[0,1.1,0],"#fffaf0",{seg:14}).ball(.07,[0,1.76,0],F.gold,{seg:10,s:[1,2,1],glow:2.2}),m,0,v)),h(m=>m.box(.95,.62,.03,[0,.32,0],"#fffdf8",{r:[-.2,0,0]}).box(.6,.03,.01,[0,.42,0],F.claret,{r:[-.2,0,0]}).box(.4,.022,.01,[0,.3,.025],"#a9a7b4",{r:[-.2,0,0]}),-2,0,-.35)];n.u.uGlow.value=1;let g=2;return{scene:e,camera:t,size(m){g=m},frame({t:m,p:v}){let M=Bn()||g<1.1,y=Ge?1:ve((v-(M?.12:.02))/(M?.42:.66));_.forEach((S,A)=>{let T=ve((y*1.12-A*.052)/.36),R=1-Math.pow(1-T,3),N=T>=1?0:Math.sin(T*9)*.12*(1-T),P=S.home;S.visible=T>0,S.position.set(P[0]*(1+(1-R)*.5),P[1]+(1-R)*7+Math.max(0,N),P[2]),S.rotation.set((1-R)*(A%2?1.5:-1.3),(1-R)*(S.o.spin||1)*2,(1-R)*(A%3-1)*1.2)});let w=Ge?.12:ye(-.5,.34,v)+Ot.x*.08,b=M?20:ve(27/g,14,20),x=ye(.62,.86,v);t.position.set(Math.sin(w)*Math.cos(x)*b,Math.sin(x)*b,Math.cos(w)*Math.cos(x)*b),t.lookAt(0,.3,-.1),M?t.clearViewOffset():t.setViewOffset(1e3,1e3/g,innerWidth<1200?-285:-225,0,1e3,1e3/g)}}},{own:!0}),s2=s=>{let e=At(".bubble",s);return hn(s,()=>{let t=new U.Scene,n=new U.PerspectiveCamera(20,3,.5,100);pn(t,{sky:"#fff9ee",ground:"#d79a62",fill:1.6,power:2.4,from:[-5,9,9],shadow:11,map:1024,soft:6}),Bp(t,0,.2);let i=Jt(),r=(h,u,d,f)=>h.cyl(.07,.03,.16,[u,d,f],F.gold,{seg:12,glow:.3}).cyl(.012,.012,.12,[u,d-.13,f],"#fff"),a=[h=>{Yn(h,-.95,0,-.35,1.7,F.tide,"#7b4b32",{hair:F.black}),Yn(h,-.35,0,.05,1.9,F.claret,"#f0c8a6",{hair:"#3b2418"}),Yn(h,.38,0,.05,1.8,F.night,"#d9a27a",{hair:F.black}),Yn(h,1,0,-.35,1.65,F.brass,"#f5d9c0",{hair:"#a5642f"}),h.rod([-.2,.95,.2],[-.02,1.42,.35],.055,F.claret).rod([.2,.95,.2],[.06,1.42,.35],.055,F.night),r(h,-.05,1.56,.36),r(h,.13,1.56,.36)},h=>{Yn(h,-.55,0,0,1.85,F.night,"#f0c8a6",{hair:"#5b3a22"});for(let u=0;u<3;u++)h.rod([.6,1.12,0],[.6+Math.cos(u*2.09+.4)*.42,0,Math.sin(u*2.09+.4)*.42],.03,F.black);h.box(.7,.42,.36,[.6,1.34,0],F.black,{r:[0,-.5,0]}).cyl(.2,.2,.1,[.46,1.7,0],F.black,{seg:20,r:[Math.PI/2,0,-0]}).cyl(.15,.15,.1,[.8,1.66,.1],F.black,{seg:20,r:[Math.PI/2,0,0]}).cyl(.11,.15,.3,[.98,1.34,.22],F.claret,{seg:16,r:[0,-.5,Math.PI/2]}),h.rod([-.35,1,.1],[.2,1.3,.05],.055,F.night)},h=>{Yn(h,-.36,0,0,1.85,F.black,"#d9a27a",{hair:"#3b2418"}),Yn(h,.38,0,0,1.75,"#fff","#f5d9c0",{gown:1,hair:"#7a4a26"}),yd(h,14,(u,d)=>[.05+(d()-.5)*.22,.78+(d()-.5)*.2,.36+(d()-.5)*.12],3);for(let u=0;u<9;u++){let d=u/8*Math.PI;h.ball(.045,[.38+Math.cos(d)*.22,1.66+Math.sin(d)*.09,.06],u%2?Rc:"#fff",{seg:6})}}].map(h=>{let u=new Je;h(u);let d=u.mesh(i);return t.add(d),d}),o=[0,0,0],l=-1;e.forEach((h,u)=>{h.addEventListener("pointerenter",()=>l=u),h.addEventListener("pointerleave",()=>l=-1)});let c=3;return{scene:t,camera:n,size(h){c=h},frame({t:h,dt:u,p:d,v:f}){let p=f.box.clientWidth,_=Bn(),g=_?17:15.5;n.position.set(0,2.1,g),n.lookAt(0,1.05,0),n.updateMatrixWorld();let m=2*Math.tan(10*Math.PI/180)*g*c,v=f.box.getBoundingClientRect();a.forEach((M,y)=>{o[y]=cn(o[y],l===y?1:0,7,u);let w=e[y].getBoundingClientRect(),b=_?(y-1)*m*.31:((w.left+w.width/2-v.left)/p-.5)*m,x=Ge?1:Rt(.12+y*.04,.3+y*.04,d);M.position.set(b,(1-x)*-3+Math.abs(Math.sin(h*(2+o[y]*5)+y))*(.03+o[y]*.16),0),M.rotation.y=(Ge?0:Ot.x*.35)+Math.sin(h*.5+y)*.1,M.scale.setScalar(_?.8:1)})}}},{own:!0})},r2=s=>hn(s,()=>{let e=new U.Scene,t=new U.PerspectiveCamera(26,2,.5,400),n="#cfe1f6";e.background=new U.Color(n),e.fog=new U.Fog(n,45,130),pn(e,{sky:"#fff",ground:"#a7b8dc",fill:1.7,power:2.6,sun:"#ffe9c8",from:[-9,13,10],shadow:20,map:2048});let i=is(300,220,{deep:"#6f9fd8",sky:"#cfe3f9",fog:[38,125],fogColor:n,mirror:.65,glitter:.5,amp:.8});e.add(i);let r=kn("ed");r.scale.setScalar(1.55),e.add(r);let a=Wa(8,2);r.add(a);let o=Jt(),l=new Je,c=qt(3);l.box(15.4,.35,2.3,[-9.2,.55,5.4],"#b98a5a");for(let _=0;_<30;_++)l.box(.03,.02,2.3,[-15.3+_*.47,.735,5.4],"#7a4f2c");for(let _=0;_<6;_++)for(let g of[4.4,6.4])l.cyl(.13,.13,3,[-14.6+_*2.5,-.5,g],F.night,{seg:10}).ball(.15,[-14.6+_*2.5,1.02,g],F.brass,{seg:10});for(let _ of[-13,-9.2,-5.4])l.rod([_,.7,6.35],[_,3.1,6.35],.04,F.night).ball(.2,[_,3.2,6.35],"#fff3cf",{seg:12,glow:.6});for(let _=0;_<60;_++){let g=(_-30)*3.4+c()*2,m=2+c()*c()*11;l.box(2.4+c()*2,m,3,[g,m/2,-62-c()*12],["#b2c8e4","#bdd0ea","#a9c0df"][c()*3|0])}e.add(l.mesh(o));let h=new Je;h.box(3.4,.08,.8,[0,0,0],"#d8ab7a").rod([-1.7,.55,.38],[1.7,.55,.38],.03,F.brass).rod([-1.7,.55,-.38],[1.7,.55,-.38],.03,F.brass);let u=h.mesh(o);e.add(u);let d=26,f=ss(d,null,19);e.add(f);let p=2;return{scene:e,camera:t,size(_){p=_},before(_){i.reflect(_,e,t,512)},frame({t:_,p:g}){let m=p<1,v=Ge?.55:g,M=Dt(ve((v-.66)/.34)),y=(m?1.4:3.4)+M*(m?7:9),w=Math.sin(_*.9)*.03;r.position.set(y,w,3-M*2.2),r.rotation.set(Math.sin(_*.8)*.01,M*.12,0),a.u.k.value=M,i.u.t.value=a.u.t.value=_;let b=Rt(.6,.68,v);u.position.set((m?-2.7:-1.6)-b*2.6,.95,4.55),u.rotation.set(0,.62,.09),u.visible=b<1;for(let x=0;x<d;x++){let S=ve((v-.08)*2.15-(d-x)*0+x*-.026+.25,0,1),A=S,T=m?-4:-2.9,R,N,P,L;if(A<.62){let q=A/.62;R=ye(-14.2+x%4*.3,T,q),N=.73,P=5.4+(x*7%5-2)*.3,L=Math.PI/2}else if(A<.8){let q=(A-.62)/.18;R=ye(T,T+2.7,q),N=ye(.95,1.1,q),P=ye(5.2,3.9,q),L=Math.PI/2+.5}else{let q=(A-.8)/.2;R=y-2.6+x%9*.27*q,N=1.76+w,P=r.position.z+(x*5%3-1)*.42,L=.2,N=ye(1.1,N,q),R=ye(T+2.7,R,q),P=ye(3.9,P,q)}let k=A>0&&A<1&&!Ge;f.put(x,R,N+(k?Math.abs(Math.sin(A*60+x))*.07:Math.max(0,Math.sin(_*4+x))*(M>.02?.1:0)),P,L,.86)}f.done(),t.position.set(m?0:-1.2+M*1.5,m?6.5:5,m?35:27),t.lookAt(m?.2:M*1.5,m?2.6:3,0),t.fov=m?32:ve(52/p,22,32),t.updateProjectionMatrix()}}});function Rx(){let s={party:jb,climb:e2,crowd:n2,laid:i2,talk:s2,aboard:r2};At("[data-scene5]").forEach(n=>s[n.dataset.scene5](n));let e=Tt(".flaps");if(e){let n="ABCDEFGHIJKLMNOPQRSTUVWXYZ",i=[];At("a",e).forEach((c,h)=>{let u=c.textContent.trim(),d=document.createElement("span");d.className="fl",d.setAttribute("aria-hidden","true");let f=document.createElement("span");f.className="vh",f.textContent=u;let p=0;u.toUpperCase().split(" ").forEach((m,v,M)=>{let y=document.createElement("span");y.className="wd";for(let w of m+(v<M.length-1?" ":"")){let b=document.createElement("i");b.textContent=w,b.to=w,b.row=h,b.n=p++,y.append(b),i.push(b)}d.append(y)});let _=document.createElement("span");for(_.className="wd rest";p<26;p++)_.append(document.createElement("i"));d.append(_),c.replaceChildren(f,d);let g=i.filter(m=>m.row===h);c.addEventListener("pointerenter",()=>l(g,0))});let r=new Set,a=0,o=c=>{a=0;for(let h of r)c<h.next||(h.left--,h.next=c+62,h.textContent=h.left>0?h.to===" "?" ":n[Math.random()*26|0]:h.to,h.animate([{transform:"rotateX(-88deg)",filter:"brightness(.5)"},{transform:"none",filter:"none"}],{duration:110,easing:"ease-out"}),h.left<=0&&r.delete(h));r.size&&(a=requestAnimationFrame(o))},l=(c,h)=>{if(Ge||Xa())return;let u=performance.now();c.forEach(d=>{d.left=4+(d.n*.35|0),d.next=u+h*d.row+d.n*14,r.add(d)}),a||(a=requestAnimationFrame(o))};Ge||new IntersectionObserver((c,h)=>{c[c.length-1].isIntersecting&&(h.disconnect(),l(i,55))},{threshold:.25}).observe(e)}At(".room").forEach((n,i)=>In(n,r=>{n.style.setProperty("--px",(50+Ot.x*26).toFixed(2)+"%"),n.style.setProperty("--py",ye(-6,106,r).toFixed(2)+"%")},!1)),At(".bubble").forEach((n,i)=>In(n,r=>{let a=ve((r-.16-(innerWidth<992?0:i*.06))/.2),o=a<=0?0:1-Math.pow(2,-9*a)*Math.cos(a*9);n.style.setProperty("--k",ve(o,.02,1.08).toFixed(3)),n.style.setProperty("--r",((1-ve(o))*50).toFixed(1)+"deg"),n.style.setProperty("--o",ve(a*5).toFixed(2))},!1));let t=Tt(".toss");if(t){let n=At("li",t),i=[[-1,-26],[.2,18],[1.1,34]];In(t,r=>{n.forEach((a,o)=>{let l=ve((r-.14-(innerWidth<832?0:o*.07))/.26),c=1-Math.pow(1-l,3);a.style.transform=`translate3d(${(i[o][0]*(1-c)*46).toFixed(1)}vw,${((1-c)*-34).toFixed(1)}vh,${((1-c)*900).toFixed(0)}px) rotateX(${((1-c)*70).toFixed(1)}deg) rotateZ(${(i[o][1]*(1-c)*3+[-3.2,1.6,3.6][o]).toFixed(2)}deg)`})},!1)}}var Px={h2:bx,h3:Tx,h4:Cx,h5:Rx},Ix=Object.keys(Px).find(s=>document.body.classList.contains(s)),Lx=s=>{if(!fx()){s<3&&setTimeout(Lx,1500*(s+1),s+1);return}document.documentElement.classList.add("on3d"),Ge||document.documentElement.classList.add("fx");let e=document.createElement("button");e.type="button",e.className="pause3d",e.innerHTML='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path class="pl" d="m7 4 13 8-13 8z"/><path class="pa" d="M8 5v14M16 5v14"/></svg>';let t=()=>{e.classList.toggle("on",!Xa()),e.setAttribute("aria-label",(Xa()?"Play":"Pause")+" the 3D motion")};e.addEventListener("click",()=>{px(!Xa()),t()}),t(),Ge||document.body.append(e),Px[Ix](),Ls(),window.tlc3d=mx,setTimeout(()=>document.querySelectorAll("main img[loading=lazy]").forEach(n=>{n.fetchPriority="low",n.loading="eager"}),900)};Ix&&Lx(0);})();
