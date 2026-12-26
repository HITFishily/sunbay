import {makeWalkers} from './people.js'
import {streetUniforms,streetGLSL,halos} from './lamp-field.js'
import {skyGLSL,streetFog,cloudsTexture} from './street-sky.js'
import {terrain} from './terrain.js'
import * as T from 'three'
import {seed} from './kit.js'
export const V=T.Vector3, H=Math.PI/2
export const scene=new T.Scene(),moving=new T.Scene(),vehicles=new T.Scene()
export const camera=new T.OrthographicCamera(-8,8,5,-5,.1,160)
camera.layers.enable(1)
export const look={x:0,z:.54,angle:.641,pitch:.69,span:13.3}
const sun=new V(-.56,1,.64).normalize(),sunCamera=new T.OrthographicCamera(-20,20,20,-20,.1,160)
const ua={...streetUniforms,sun:{value:sun},plane:{value:new T.Matrix4()},atlas:{value:null},night:{value:0},grid:{value:0},preview:{value:0},
 ambient:{value:new V(.65,.716,.798)},direct:{value:new V(.46,.384,.234)},fill:{value:new V(.052,.031,.029)}}
const vertex=`
 attribute vec3 pigment;
 attribute float emissive;
 varying float isLit;
 varying vec3 paint,coords,N;
 void main(){
  paint=pigment;isLit=emissive;
  N=normalize(mat3(modelMatrix)*normal);
  vec4 p=modelMatrix*vec4(position,1.);
  coords=p.xyz;
  gl_Position=projectionMatrix*viewMatrix*p;
 }`
const lighting=streetGLSL+`
 uniform vec3 sun,ambient,direct,fill;
 uniform mat4 plane;
 uniform highp sampler2DShadow atlas;
 uniform float night,grid,preview;
 float sunLight(vec3 n,vec3 coords){
   vec3 a=(plane*vec4(coords+.014*n,1.)).xyz*.5+.5;
   if(any(greaterThan(abs(a.xy-.5),vec2(.498))))return 1.;
   vec2 h=vec2(.68)/vec2(textureSize(atlas,0));
   float d=a.z-.000081;
   #ifdef COMPACT_SHADOW
   return texture(atlas,vec3(a.xy,d));
   #else
   return .25*(texture(atlas,vec3(a.xy+h,d))+texture(atlas,vec3(a.xy-h,d))+
      texture(atlas,vec3(a.xy+vec2(h.x,-h.y),d))+texture(atlas,vec3(a.xy+vec2(-h.x,h.y),d)));
   #endif
 }
 vec3 lightSurface(vec3 p,vec3 n,vec3 coords,float lit,float z){
  float light=preview>0.?1.:sunLight(n,coords);
  float sunlit=max(0.,dot(n,sun));
  vec3 c=p*(ambient*(1.+max(n.y,0.)*.09))+fill;
  c+=p*direct*light*sunlit;
  c+=vec3(.053,.024,.014)*max(0.,-n.y);
  float power=lampPower*smoothstep(.08,.91,night);
  if(preview==0.)c=lightStreets(c,p,n,coords,power);
  if(lit>3.5){
    c=mix(c,min(vec3(1.),p*1.08+vec3(.05)),smoothstep(.10,.8,night));
  }else if(lit>2.5){
    c=mix(c,min(vec3(1.),p*.79+vec3(.31)),clamp(power*1.35,0.,1.));
  }else if(lit>.5 && night>0. && coords.y>.075){
    float t=fract(sin(dot(floor(coords.xz*2.),vec2(4.47,9.57)))*1663.066);
    vec3 lightColor=lit>1.5?vec3(.21,.825,.96):vec3(1.,.748+t*.16,.34+t*.32);
    c=mix(c,lightColor,smoothstep(.02+.22*t,.86+.14*t,night)*(.92+.08*t));
  }
  if(coords.y<-.14)c=mix(c,p,.49-.46*night);
  float fog=smoothstep(12.,44.,(z-.5)*160.);
  if(preview==0.)c=mix(c,ambient*.93+fill,fog*.32);
  return c;
 }`
const litMat=new T.ShaderMaterial({
 uniforms:ua,vertexShader:vertex,
 fragmentShader:lighting+`
 varying float isLit;
 varying vec3 paint,coords,N;
 void main(){
  vec3 c=lightSurface(paint,normalize(N),coords,isLit,gl_FragCoord.z);
  gl_FragColor=vec4(c,1.);
 }`
})
// The flat mainland uses a single grass texture. Its repeating color field has
// no objects or occupancy data. A deterministic noise field keeps it world-locked.
function grassTexture(){
 const side=512,pixels=new Uint8Array(side*side)
 let s=8403
 const rand=()=>{s=Math.imul(1664525,s)+1013904223|0;return (s>>>0)/4294967296}
 const table=Float32Array.from({length:128*128},()=>rand()-.5)
 const smooth=x=>x*x*(3-2*x)
 function noise(x,z,n){
  const u=x*n/side,v=z*n/side,i=Math.floor(u),j=Math.floor(v)
  const a=smooth(u-i),b=smooth(v-j),row=j=>(1-a)*table[(j%n)*128+i]+a*table[(j%n)*128+(i+1)%n]
  return row(j)*(1-b)+row(j+1)*b
 }
 for(let j=0;j<side;j++)for(let i=0;i<side;i++){
  const broad=noise(i,j,5)*.68+noise(i,j,13)*.38
  const fine=noise(i,j,40)*.17+noise(i,j,116)*.1
  const v=.51+broad*.66+fine*1.1+(rand()-.5)*.125
  pixels[i+j*side]=Math.round(255*Math.min(1,Math.max(0,v)))
 }
 const tex=new T.DataTexture(pixels,side,side,T.RedFormat)
 tex.wrapS=tex.wrapT=T.RepeatWrapping
 tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter
 tex.generateMipmaps=true;tex.needsUpdate=true
 return tex
}
const grassMap=grassTexture()
const groundGLSL=`
 uniform sampler2D grass;
 vec3 landPaint(vec3 p,vec3 point){
  if(point.y<-.15){
   vec2 coord=point.xz;
   float r=texture2D(grass,coord*vec2(.12,.92)+.07*sin(coord.yx)).r;
   float light=smoothstep(.74,.87,r);
   return mix(p,vec3(.83,.99,1.),light*.57);
  }
  float f=texture2D(grass,point.xz/13.).r*.8+texture2D(grass,point.zx/38.).r*.2;
  vec3 turf=mix(vec3(.386,.667,.255),vec3(.65,.835,.338),f);
  return mix(p,turf,smoothstep(-.085,-.006,point.y));
 }`
const island=terrain(litMat)
scene.add(island)
// Cache geometry, normals and ambient occlusion separately from sunlight.
// A time change can then recolor the entire town without rebuilding its geometry.
const surfaceMat=new T.ShaderMaterial({
 uniforms:{grass:{value:grassMap}},vertexShader:vertex,
 fragmentShader:groundGLSL+`
 layout(location=1) out highp vec4 surface;
 varying float isLit;
 varying vec3 paint,coords,N;
 void main(){
  vec3 p=paint;
  if(isLit<-.5)p=landPaint(p,coords);
  surface=vec4(normalize(N)*.5+.5,clamp((isLit+1.)/5.,0.,1.));
  gl_FragColor=vec4(p,1.);
 }`
})
const shadowMat=new T.MeshBasicMaterial()
const lamps=new Set([0x2f6082,0x32648a,0x376582,0x3f6076,0x4e93ad,0x487798,0x4789ad,0x477699,0x39789a,0x417c93,0xfff5a3,0xfffaaf,0xffdf75,0xfff09b,0xfff193])
function flat(node){
 node.updateMatrixWorld(true)
 const meshes=[]
 let count=0,idx=0
 node.traverse(m=>{
  if(!m.isMesh)return
  let geo=m.geometry
  count+=geo.attributes.position.count
  idx+=geo.index?.count||geo.attributes.position.count
  meshes.push(m)
 })
 const geo=new T.BufferGeometry()
 const joints=node.userData.articulated?new Float32Array(count*2):null
 const lit=new Uint8Array(count),position=new Float32Array(count*3),normal=new Int8Array(count*3),color=new Uint8Array(count*3)
 const index=count>65534?new Uint32Array(idx):new Uint16Array(idx)
 let j=0,k=0
 const v=new V(),nm=new T.Matrix3(),c=new T.Color()
 for(let m of meshes){
   let a=m.geometry.attributes,ii=m.geometry.index
   nm.getNormalMatrix(m.matrixWorld);c.copy(m.material.color).convertLinearToSRGB()
   let red=Math.round(c.r*255),green=Math.round(c.g*255),blue=Math.round(c.b*255)
   let offset=j/3
   let paint=m.material.color.getHex()
   if(lamps.has(paint)||paint===0xfff09d||paint===0xfff2c1)lit.fill(1,offset,offset+a.position.count)
   if([0x25b9d4,0x38d8df,0x79f4fc,0xacfff3].includes(paint))lit.fill(2,offset,offset+a.position.count)
   if(m.userData.inlay)lit.fill(4,offset,offset+a.position.count)
   if(m.userData.lampGlass)lit.fill(3,offset,offset+a.position.count)
   if(m.userData.lamp){
    lit.fill(3,offset,offset+a.position.count)
    geo.userData.sources??=[]
    geo.userData.sources.push({...m.userData.lamp,local:new V().setFromMatrixPosition(m.matrixWorld)})
   }
   if(ii)for(let i=0;i<ii.count;i++)index[k++]=offset+ii.array[i]
   for(let i=0;i<a.position.count;i++,j+=3){
    if(!ii)index[k++]=j/3
    v.fromBufferAttribute(a.position,i).applyMatrix4(m.matrixWorld).toArray(position,j)
    v.fromBufferAttribute(a.normal,i).applyNormalMatrix(nm).multiplyScalar(127).round().toArray(normal,j)
    if(joints&&m.userData.motion)joints.set(m.userData.motion,(offset+i)*2)
    color[j]=red;color[j+1]=green;color[j+2]=blue
   }
 }
 geo.setAttribute('position',new T.BufferAttribute(position,3))
 if(joints)geo.setAttribute('joint',new T.BufferAttribute(joints,2))
 geo.setAttribute('emissive',new T.BufferAttribute(lit,1))
 geo.setAttribute('normal',new T.BufferAttribute(normal,3,true))
 geo.setAttribute('pigment',new T.BufferAttribute(color,3,true))
 geo.setIndex(new T.BufferAttribute(index,1))
 geo.computeBoundingBox()
 return new T.Mesh(geo,litMat)
}
export function merge(g){
 let parts=[]
 function detach(p){
  for(let el of [...p.children]){
   if(el.userData.spin){
    el.updateWorldMatrix(true,false)
    let mat=el.matrixWorld.clone()
    p.remove(el)
    let mount=new T.Group()
    mat.decompose(mount.position,mount.quaternion,mount.scale)
    el.rotation.set(0,0,0);el.position.set(0,0,0);el.scale.set(1,1,1)
    let m=merge(el)
    m.userData.spin=el.userData.spin
    mount.add(m);parts.push(mount)
   }else if(el.children.length)detach(el)
  }
 }
 detach(g)
 let m=flat(g)
 if(parts.length)m.add(...parts)
 return m
}
export const modelCache=new Map()
export function model(item,mask=0){
 let key=item.id+':'+mask
 if(!modelCache.has(key)){
  let g=new T.Group();seed(item.id.split('').reduce((a,b)=>a*13+b.charCodeAt(0),0))
  item.build(g,mask)
  modelCache.set(key,merge(g))
 }
 return modelCache.get(key).clone()
}
let changed=true,shadow=true,needsHigh=true,lastDrag=-Infinity
export let keepSharp=true
export function setDragClarity(enabled){
 keepSharp=enabled
 lastDrag=-Infinity
}
const screen=document.querySelector('#game')
function createRenderer(){
 try{
  return new T.WebGLRenderer({canvas:screen,alpha:false,antialias:false,preserveDrawingBuffer:true,powerPreference:'high-performance'})
 }catch(e){
  let el=document.getElementById('bootmsg')
  if(el)el.textContent='当前设备无法启动 3D 画面。请使用支持 WebGL 2 的浏览器，并开启硬件加速后重新加载。'
  throw e
 }
}
export const renderer=createRenderer()
renderer.autoClear=false
const gl=renderer.getContext()
export const soft=/SwiftShader|llvmpipe|software/i.test(gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info')?.UNMASKED_RENDERER_WEBGL||gl.RENDERER))
function rt(w,h,dep=true,count=1){
 return new T.WebGLRenderTarget(w,h,{count,depthBuffer:dep,depthTexture:dep?new T.DepthTexture(w,h,T.UnsignedIntType):null,minFilter:T.LinearFilter,magFilter:T.LinearFilter})
}
const sh=rt(soft?1280:2048,soft?1280:2048),raw=rt(32,32,true,2),baked=rt(32,32,false),litFrame=rt(32,32,false)
sh.depthTexture.compareFunction=T.LessEqualCompare
sh.depthTexture.minFilter=T.LinearFilter;sh.depthTexture.magFilter=T.LinearFilter
ua.atlas.value=sh.depthTexture
const clip=new T.Camera()
const screenUniforms={...ua,bare:{value:0},dep:{value:raw.depthTexture},base:{value:raw.texture},surfaceData:{value:raw.textures[1]},baked:{value:baked.texture},
 litFrame:{value:litFrame.texture},scale:{value:1},filtering:{value:1},fromClip:{value:new T.Matrix4()}}
function pass(fragmentShader){
 const m=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  uniforms:screenUniforms,defines:soft?{COMPACT_SHADOW:1}:{},
  vertexShader:`varying vec2 st;
    void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader,depthFunc:T.AlwaysDepth,depthWrite:true
 }))
 m.frustumCulled=false
 const stage=new T.Scene();stage.add(m)
 return stage
}
const aoPass=pass(`
 uniform sampler2D base,dep,surfaceData;
 uniform float scale,filtering;
 varying vec2 st;
 float dz(vec2 p,float z,float rad){
    float d=(z-texture2D(dep,p).r)*160.;
    return smoothstep(.0,rad*.6,d)* (1.-smoothstep(rad*.66,rad*3.,d));
 }
 void main(){
   vec3 c=texture2D(base,st).rgb;
   float z=texture2D(dep,st).r;
   vec2 res=vec2(textureSize(dep,0));
   float glow=0.;
   if(filtering>.5 && z<.9999){
     float occ=0.;
     vec2 a=vec2(.786,.618);
     for(int i=0;i<8;i++){
      float r=(.045+float(i)*.027);
      vec2 u=a*max(2.,scale*r*.61)/res;
      occ+=max(0.,dz(st+u,z,r)+dz(st-u,z,r)-.37);
      float kind=texture2D(surfaceData,st+u*1.46).a;
      glow+=step(.30,kind)*(1.-step(.70,kind))*.086;
      a=mat2(.362,.932,-.932,.362)*a;
     }
     c*=1.-min(.36,occ*.048);
   }
   gl_FragColor=vec4(c,glow);
 }`)
const shadePass=pass(lighting+`
 uniform sampler2D baked,surfaceData,dep;
 uniform float bare;
 uniform mat4 fromClip;
 varying vec2 st;
 void main(){
  float z=texture2D(dep,st).r;
  vec3 coords=(fromClip*vec4(vec3(st,z)*2.-1.,1.)).xyz;
  vec4 p=texture2D(baked,st);
  vec4 n=texture2D(surfaceData,st);
  vec3 c;
  if(bare>.5){
    c=p.rgb*(ambient*1.09+direct*sun.y)+fill;
    if(coords.y<-.14)c=mix(c,p.rgb,.49-.46*night);
    c=mix(c,ambient*.93+fill,.32*smoothstep(12.,44.,(z-.5)*160.));
  }else{
    c=lightSurface(p.rgb,normalize(n.xyz*2.-1.),coords,5.*n.a-1.,z);
  }
  c+=night*p.a*vec3(.82,.54,.19);
  if(grid>.0&&n.a<.15&&coords.y>-.02){
    vec2 a=abs(fract(coords.xz)-.5)/max(fwidth(coords.xz),vec2(.00001));
    c=mix(c,vec3(.99,1.,.9),.47*grid*(1.-smoothstep(.2,1.3,min(a.x,a.y))));
  }
  c=mix(vec3(dot(c,vec3(.24,.59,.17))),c,1.06);
  gl_FragColor=vec4(c,1.);
 }`)
const copy=pass(`
 uniform sampler2D litFrame,dep;
 varying vec2 st;
 void main(){
   gl_FragDepth=texture2D(dep,st).r;
   gl_FragColor=texture2D(litFrame,st);
 }`)
let lightChanged=true,lastLight=null
export function setLampPower(percent){
 ua.lampPower.value=percent/100;lightChanged=true
}
export function setLighting(values){
 // Tiny changes are below the color precision of the framebuffer.
 const threshold=soft?.003:.00065
 if(lastLight&&values.every((v,i)=>Math.abs(lastLight[i]-v)<(i<3?threshold*2:threshold)))return
 lastLight=values
 const next=new V().fromArray(values).normalize()
 if(next.distanceToSquared(sun)>.00000625){sun.copy(next);shadow=true}
 ua.ambient.value.fromArray(values,3)
 ua.direct.value.fromArray(values,6)
 ua.fill.value.fromArray(values,9)
 ua.night.value=values[12]
 lightChanged=true
}
export function dirty(s=false){changed=true;if(s)shadow=true}
export function grid(n){ua.grid.value=n;lightChanged=true}
export function frame(cam,span,w,h,x,y,z,angle,pitch){
 let a=span*.5,b=a*w/h
 Object.assign(cam,{left:-b,right:b,top:a,bottom:-a})
 cam.position.set(x+80*Math.sin(angle)*Math.cos(pitch),y+80*Math.sin(pitch),z+80*Math.cos(angle)*Math.cos(pitch))
 cam.lookAt(x,y,z);cam.updateProjectionMatrix();cam.updateMatrixWorld()
}
export function adjust(interacting=false){
 if(interacting&&!keepSharp)lastDrag=performance.now()
 frame(camera,look.span,innerWidth,innerHeight,look.x,0,look.z,look.angle,look.pitch);dirty()
}
export function ground(x,y,alt=0){
 let v=new V(x/innerWidth*2-1,1-y/innerHeight*2,0).unproject(camera)
 let offset=(v.y-alt)/(camera.position.y)
 v.x-=offset*(camera.position.x-look.x);v.z-=offset*(camera.position.z-look.z)
 v.y=alt;return v
}
let sunAt=new V(999,0,0),lightScale=0
function size(opt){
 let d=Math.min(opt?0.72:2,opt?(soft?.60:1):Math.sqrt((soft?2160000:5600000)/(innerWidth*innerHeight)))
 let w=Math.round(innerWidth*d),h=Math.round(innerHeight*d)
 if(raw.width!==w||raw.height!==h){
  raw.setSize(w,h);baked.setSize(w,h)
  const scale=soft?Math.min(1,Math.sqrt(1200000/(w*h))):1
  litFrame.setSize(Math.round(w*scale),Math.round(h*scale))
 }
 setOutputSize()
}
function setOutputSize(){
 let f=Math.min(devicePixelRatio,2)
 if(screen.width!==Math.round(innerWidth*f)||screen.height!==Math.round(innerHeight*f))renderer.setSize(Math.round(innerWidth*f),Math.round(innerHeight*f),false)
}
function renderBase(low){
 size(low)
 screenUniforms.fromClip.value.multiplyMatrices(camera.matrixWorld,camera.projectionMatrixInverse)
 scene.overrideMaterial=surfaceMat
 renderer.setRenderTarget(raw);renderer.clear();renderer.render(scene,camera)
 scene.overrideMaterial=null
 screenUniforms.scale.value=raw.height/look.span
 screenUniforms.bare.value=scene.children.length===1?1:0
 screenUniforms.filtering.value=low||scene.children.length===1?0:1
 renderer.setRenderTarget(baked);renderer.clear();renderer.render(aoPass,clip)
 changed=false;needsHigh=low;lightChanged=true
}
function updateShadow(center,range,street=false){
 if((street||!screenUniforms.bare.value||lightScale===0)&&(shadow||sunAt.distanceTo(center)>range*.10||Math.abs(range-lightScale)>range*.20)){
  sunAt.copy(center);lightScale=range
  sunCamera.position.copy(sun).multiplyScalar(80).add(center)
  sunCamera.lookAt(center)
  Object.assign(sunCamera,{left:-range/2,right:range/2,top:range/2,bottom:-range/2})
  sunCamera.updateProjectionMatrix();sunCamera.updateMatrixWorld()
  ua.plane.value.multiplyMatrices(sunCamera.projectionMatrix,sunCamera.matrixWorldInverse)
  scene.overrideMaterial=shadowMat;sunCamera.layers.set(0)
  renderer.setRenderTarget(sh);renderer.clear();renderer.render(scene,sunCamera)
  scene.overrideMaterial=null;shadow=false
 }
}
function illuminate(){
 updateShadow(new V(look.x,0,look.z),Math.max(25,look.span*Math.max(1.45,innerWidth/innerHeight)*1.35))
 renderer.setRenderTarget(litFrame);renderer.clear();renderer.render(shadePass,clip)
 lightChanged=false
}
// The street view shares the island, current buildings, sunlight and shadow map with the editor.
const eye=new T.PerspectiveCamera(70,1,.014,120)
eye.layers.enable(1)
const streetTarget=rt(32,32,true)
const streetVars={...ua,cloudsTex:{value:null},grass:{value:grassMap},eyePos:{value:eye.position},rays:{value:new T.Matrix4()}}
const streetMat=new T.ShaderMaterial({
 uniforms:streetVars,vertexShader:vertex,defines:soft?{COMPACT_SHADOW:1}:{},
 fragmentShader:lighting+groundGLSL+streetFog+`
 uniform vec3 eyePos;
 #ifdef WALKING_PERSON
 varying float visitorFade;
 #endif
 varying float isLit;
 varying vec3 paint,coords,N;
 void main(){
   vec3 n=normalize(N);
   float d=length(eyePos-coords);
   vec3 p=isLit<-.5?landPaint(paint,coords):paint;
   vec3 c=lightSurface(p,n,coords,isLit,.5);
   if(isLit>=0.){
    float foot=smoothstep(.0,.20,coords.y);
    c*=.92+.08*foot;
    c+=vec3(.033,.018,.009)*(.5-.5*n.y)*(1.-night);
   }
   c=mix(vec3(dot(c,vec3(.24,.59,.17))),c,1.06);
   // Thin the ground haze overhead, retaining a soft sea horizon.
   float depth=d/mix(1.,2.6,smoothstep(.4,12.,eyePos.y));
   float fog=max(1.-exp(-.013*depth-.00069*depth*depth),smoothstep(63.,103.,d));
   gl_FragColor=vec4(mix(c,horizon(),fog),1.);
   #ifdef WALKING_PERSON
   if(visitorFade<.01)discard;
   gl_FragColor.a=visitorFade;
   #endif
 }`
})
export const pedestrians=makeWalkers(merge,litMat,streetMat)
// When a vehicle passes the viewer, fade its whole body from the same
// center point. Keep the walking camera at a constant pedestrian height.
const nearCar=new T.ShaderMaterial({
 uniforms:streetVars,defines:streetMat.defines,transparent:true,
 vertexShader:'varying float show;'+vertex.replace('paint=pigment;',`
   show=smoothstep(.39,.8,distance(cameraPosition,modelMatrix[3].xyz));
   paint=pigment;`),
 fragmentShader:'varying float show;'+streetMat.fragmentShader.replace('horizon(),fog),1.);','horizon(),fog),show);')
})
function drawCars(cam){
 if(!vehicles.children.length)return
 for(const m of vehicles.children)m.material=cam===eye?nearCar:litMat
 renderer.render(vehicles,cam)
}
const skyScene=new T.Scene()
const skyQuad=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
 uniforms:streetVars,depthWrite:false,depthTest:false,
 vertexShader:`
  uniform mat4 rays;
  varying vec3 vRay;
  void main(){
    vRay=(rays*vec4(position.xy,1.,1.)).xyz;
    gl_Position=vec4(position.xy,1.,1.);
  }`,
 fragmentShader:`
  uniform vec3 sun,fill;
  uniform float night;
  uniform sampler2D cloudsTex;
  varying vec3 vRay;`+skyGLSL+`
  void main(){gl_FragColor=vec4(sky(normalize(vRay)),1.);}`
}))
skyQuad.frustumCulled=false;skyScene.add(skyQuad)
let atStreet=false
export function streetCamera(view,interacting=false){
 if(!view){
  atStreet=false;shadow=true;lastDrag=-Infinity;adjust();return
 }
 if(!atStreet){atStreet=true;shadow=true;streetVars.cloudsTex.value??=cloudsTexture()}
 if(interacting&&!keepSharp)lastDrag=performance.now()
 eye.position.set(view.x,view.y??.364,view.z)
 eye.rotation.set(view.pitch,view.yaw,0,'YXZ')
 eye.fov=view.fov;eye.aspect=innerWidth/innerHeight
 eye.updateProjectionMatrix();eye.updateMatrixWorld()
 streetVars.rays.value.copy(eye.matrixWorld).setPosition(0,0,0).multiply(eye.projectionMatrixInverse)
 changed=true
}
const streetCopy=pass(`
 uniform sampler2D streetColor,streetDepth;
 varying vec2 st;
 void main(){
  gl_FragColor=texture2D(streetColor,st);
  gl_FragDepth=texture2D(streetDepth,st).r;
 }`)
screenUniforms.streetColor={value:streetTarget.texture}
screenUniforms.streetDepth={value:streetTarget.depthTexture}
function renderStreet(low){
 const active=pedestrians.count>0||vehicles.children.length>0||moving.children.some(o=>o.isMesh||o.children.length>0)
 if(!changed&&!lightChanged&&!active&&!needsHigh)return
 if(changed||lightChanged||(!low&&needsHigh)){
  const factor=low?.72:Math.min(soft?1.25:2,Math.sqrt((soft?1640000:5400000)/(innerWidth*innerHeight)))
  streetTarget.setSize(Math.round(innerWidth*factor),Math.round(innerHeight*factor))
  setOutputSize()
  updateShadow(new V(eye.position.x,0,eye.position.z),Math.max(27,eye.position.y*3),true)
  renderer.setRenderTarget(streetTarget);renderer.clear()
  renderer.render(skyScene,clip)
  scene.overrideMaterial=streetMat
  renderer.render(scene,eye);scene.overrideMaterial=null
  changed=false;lightChanged=false;needsHigh=low
 }
 renderer.setRenderTarget(null)
 renderer.clear();renderer.render(streetCopy,clip)
 moving.overrideMaterial=streetMat;renderer.render(moving,eye);moving.overrideMaterial=null;drawCars(eye)
 pedestrians.draw(renderer,eye)
 halos(renderer,eye,ua.night.value)
}

let hadMoving=false
export function draw(){
 const low=!keepSharp&&performance.now()-lastDrag<180
 if(atStreet){renderStreet(low);return}
 if(changed||(!low&&needsHigh))renderBase(low)
 const active=pedestrians.count>0||vehicles.children.length>0||moving.children.some(o=>o.isMesh||o.children.length>0)
 if(!lightChanged&&!active&&!hadMoving)return
 hadMoving=active
 if(lightChanged)illuminate()
 renderer.setRenderTarget(null)
 renderer.clear();renderer.render(copy,clip);drawCars(camera);renderer.render(moving,camera)
 pedestrians.draw(renderer,camera)
 halos(renderer,camera,ua.night.value)
}
export function icon(item){
 if(!icon.ready){renderer.setRenderTarget(sh);renderer.clear();renderer.setRenderTarget(null);icon.ready=true}
 const pic=new T.Scene(),m=model(item,5)
 pic.add(m)
 const cam=new T.OrthographicCamera(-2,2,2,-2,.1,160)
 const b=new T.Box3().setFromObject(m),mid=b.getCenter(new V())
 function center(span){frame(cam,span,1,1,mid.x,mid.y,mid.z,.59,.555)}
 center(2)
 let view=new T.Box3()
 m.traverse(o=>{
  if(!o.isMesh)return
  let v=new V(),buf=o.geometry.attributes.position
  for(let i=0;i<buf.count;i++)view.expandByPoint(v.fromBufferAttribute(buf,i).applyMatrix4(o.matrixWorld).project(cam))
 })
 let half=view.getSize(new V()),q=view.getCenter(new V()).unproject(cam)
 frame(cam,Math.max(half.x,half.y)*1.07,1,1,q.x,q.y,q.z,.59,.555)
 const w=336
 const dst=thumb,old=ua.night.value
 ua.night.value=0;ua.preview.value=1
 renderer.setRenderTarget(dst);renderer.setClearColor(0x000000,0);renderer.clear();renderer.render(pic,cam)
 let tex=new Uint8Array(w*w*4)
 renderer.readRenderTargetPixels(dst,0,0,w,w,tex)
 renderer.setRenderTarget(null);ua.night.value=old;ua.preview.value=0
 const can=document.createElement('canvas');can.width=w;can.height=w
 const ctx=can.getContext('2d'),data=ctx.createImageData(w,w)
 for(let i=0;i<w;i++)data.data.set(tex.subarray(i*w*4,(i+1)*w*4),(w-i-1)*w*4)
 ctx.putImageData(data,0,0)
 return can.toDataURL()
}
const thumb=rt(336,336)
export function streetPoint(x,y){
 const v=new V(x/innerWidth*2-1,1-y/innerHeight*2,.5).unproject(eye).sub(eye.position)
 if(v.y>=0)return null
 return v.multiplyScalar((.044-eye.position.y)/v.y).add(eye.position)
}
export function streetScreen(x,z){
 const v=new V(x,.07,z).project(eye)
 if(v.z<0||v.z>1||Math.abs(v.x)>.85||v.y<-.8||v.y>.9)return null
 return [(1+v.x)*innerWidth/2,(1-v.y)*innerHeight/2]
}
