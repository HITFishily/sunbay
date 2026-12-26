import {mapWidth} from './terrain.js'
import * as T from 'three'

// One world-space irradiance texture for both cameras. Repaint on edits,
// sample every frame, scale continuously with twilight and lamp brightness.
const unit=12,width=mapWidth*unit,height=64*unit,data=new Uint8Array(width*height*4)
const tex=new T.DataTexture(data,width,height,T.RGBAFormat)
tex.magFilter=tex.minFilter=T.LinearFilter
tex.needsUpdate=true
export const streetUniforms={lampMap:{value:tex},hasLamps:{value:0},lampPower:{value:1.25}}
export const streetGLSL=`
 uniform sampler2D lampMap;
 uniform float lampPower,hasLamps;
 vec3 lightStreets(vec3 c,vec3 p,vec3 n,vec3 pos,float power){
   if(power<=0. || hasLamps<.5 || pos.y>1.86 || pos.y<-.16)return c;
   vec3 radiance=texture2D(lampMap,(pos.xz+32.)/vec2(${mapWidth}.0,64.)).rgb;
   float elevation=(1.-smoothstep(.36,1.86,pos.y))*(.76+.24*n.y);
   vec3 bounce=(1.-exp(-radiance*power*2.4))*elevation;
   return c+(vec3(1.)-min(vec3(1.),c))*bounce*(.43+.55*p);
 }`
const stage=new T.Scene(),material=new T.ShaderMaterial({
 transparent:true,depthWrite:false,depthTest:true,blending:T.AdditiveBlending,
 uniforms:{strength:{value:0}},
 vertexShader:`
  attribute vec4 origin,glow;
  varying vec2 q;
  varying vec4 colorRadius;
  void main(){
   vec4 v=modelViewMatrix*vec4(origin.xyz,1.);
   v.xy+=position.xy*origin.w;
   v.z+=.056;
   q=position.xy;colorRadius=glow;
   gl_Position=projectionMatrix*v;
  }`,
 fragmentShader:`
  uniform float strength;
  varying vec2 q;
  varying vec4 colorRadius;
  void main(){
   float rr=dot(q,q);
   float a=(.46*exp(-rr*9.)+.235*exp(-rr*3.))*(1.-smoothstep(.56,1.,rr));
   gl_FragColor=vec4(colorRadius.rgb,clamp(a*strength*colorRadius.a,0.,1.));
  }`
})
let batch=null,previous=''
function pool(x,z,r,power,color){
 const X=(x+32)*unit-.5,Z=(z+32)*unit-.5,R=r*unit
 const x0=Math.max(0,Math.ceil(X-R)),x1=Math.min(width-1,Math.floor(X+R))
 const z0=Math.max(0,Math.ceil(Z-R)),z1=Math.min(height-1,Math.floor(Z+R))
 const [red,green,blue]=color.map(c=>Math.pow(c,2.08)*power*123)
 for(let v=z0;v<=z1;v++)for(let u=x0;u<=x1;u++){
  const k=(v*width+u)*4,d=((X-u)**2+(Z-v)**2)/(R*R)
  if(d>1)continue
  const f=(1-d)**2.85
  data[k]=Math.min(255,data[k]+Math.round(red*f))
  data[k+1]=Math.min(255,data[k+1]+Math.round(green*f))
  data[k+2]=Math.min(255,data[k+2]+Math.round(blue*f))
 }
}
export function rebuildLamps(placed){
 const lights=[]
 let key=''
 for(const m of placed.values()){
  const sources=m.geometry.userData.sources
  if(!sources?.length)continue
  m.updateMatrix()
  for(const src of sources){
   const pos=src.local.clone().applyMatrix4(m.matrix)
   lights.push({src,pos})
   key+=pos.toArray()+'|'+src.tint+','+src.power+','+src.reach+','+src.halo+';'
  }
 }
 if(previous===key)return
 previous=key
 if(batch){stage.remove(batch);batch.geometry.dispose();batch=null}
 streetUniforms.hasLamps.value=lights.length?1:0
 if(!lights.length)return
 data.fill(0)
 const centers=[],colors=[]
 for(const {src,pos} of lights){
  const color=new T.Color(src.tint).convertLinearToSRGB().toArray()
  pool(pos.x,pos.z,src.reach,src.power,color)
  centers.push(pos.x,pos.y,pos.z,src.halo)
  colors.push(...color,Math.sqrt(src.power))
 }
 tex.needsUpdate=true
 const geo=new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(2,2))
 geo.setAttribute('origin',new T.InstancedBufferAttribute(new Float32Array(centers),4))
 geo.setAttribute('glow',new T.InstancedBufferAttribute(new Float32Array(colors),4))
 geo.instanceCount=lights.length
 batch=new T.Mesh(geo,material)
 batch.frustumCulled=false
 stage.add(batch)
}
export function halos(renderer,cam,night){
 const power=streetUniforms.lampPower.value
 if(!batch||night<=.08||power<=0)return
 material.uniforms.strength.value=power*T.MathUtils.smoothstep(night,.08,.91)
 renderer.render(stage,cam)
}
