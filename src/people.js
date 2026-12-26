import * as T from 'three'
import {box as b,ball as a,group as G,beam as bar,cyl as c} from './kit.js'
import {footTraffic,crowdCaps} from './footpaths.js'

const W='#fff3c5',coal='#302c41',gold='#eca92a',navy='#15294b',cedar='#69342a'
export const coats=['#ef5747','#ffd249','#2f97a3','#eb89b1','#6682d3','#ef8c42','#fff1d8','#734685','#31966b','#216899']
// Reuse the Sakura visitors, with articulated shoulders and hips. All of a
// visitor's parts are one mesh. Limbs carry a pivot height and a swing scale.
export function visitor(n,merge){
 const t=new T.Group()
 t.userData.articulated=true
 const skin=['#ffce95','#ffc58d','#bc7651','#ffdda9','#eaab7c'][n%5],coat=coats[n]
 const hair=[coal,'#653933','#352336','#9a5637'][n%4]
 const head=G(t,0,.274,.008)
 a(head,0,0,0,.081,.084,.082,skin)
 a(head,0,.034,-.016,.087,.073,.087,hair)
 const pants=n===6?'#677342':navy
 for(const s of [-1,1]){
  a(head,.025*s,-.003,.072,.008,.011,.008,coal)
  a(head,.075*s,.011,.009,.017,.031,.033,hair)
  a(head,.045*s,-.022,.062,.011,.006,.007,'#ee957c')
  const arm=G(t)
  b(arm,.059*s,.164,.003,.031,.092,.063,coat,0,0,s*.145)
  a(arm,.064*s,.12,.004,.014,.022,.022,skin)
  const leg=G(t,s*.026,.097,0)
  b(leg,0,-.036,0,.034,.089,.036,pants)
  b(leg,0,-.08,.013,.04,.033,.055,cedar)
  b(leg,0,-.091,.013,.041,.009,.056,W)
  for(const m of leg.children)m.userData.motion=[.097,s*.54]
  if(n!==1||s<0)for(const m of arm.children)m.userData.motion=[.204,-s*.36]
 }
 a(head,0,-.03,.073,.011,.005,.004,cedar)
 if(n%3===1){
  c(head,0,.075,0,.086,.116,.027,W,12)
  c(head,0,.096,0,.062,.072,.05,gold,12)
  c(head,0,.086,0,.074,.074,.014,coat,12)
 }else if(n%3===0){
  a(head,.057,.091,-.044,.038,.043,.035,hair)
  a(head,.074,.068,-.013,.024,.016,.023,coat)
 }
 c(t,0,.157,0,.048,.063,.125,coat,8)
 b(t,0,.157,0,.108,.033,.114,n%2?navy:W)
 if(n%3===0)b(t,0,.157,-.066,.092,.061,.037,gold)
 else{
  b(t,0,.176,-.061,.092,.077,.042,cedar)
  b(t,0,.167,-.085,.065,.033,.013,'#d38c44')
  b(t,0,.175,-.093,.012,.017,.006,gold)
 }
 if(n===1){
  bar(t,.064,.12,.012,.098,.44,0,.003,W)
  a(t,.098,.482,0,.064,.081,.066,'#ff3a47')
  a(t,.084,.515,.046,.014,.012,.011,'#ffafa2')
 }
 return merge(t)
}
const stepVertex=`
 attribute vec3 pigment;
 attribute float emissive;
 attribute vec2 joint;
 attribute float gait;
 varying float isLit,visitorFade;
 varying vec3 paint,coords,N;
 void main(){
  float angle=gait*joint.y;
  float s=sin(angle),c=cos(angle);
  mat2 swing=mat2(c,s,-s,c);
  vec3 p=position,n=normal;
  p.y-=joint.x;p.yz=swing*p.yz;p.y+=joint.x;
  n.yz=swing*n.yz;
  paint=pigment;isLit=emissive;
  N=normalize(mat3(instanceMatrix)*n);
  coords=(instanceMatrix*vec4(p,1.)).xyz;
  visitorFade=smoothstep(.115,.355,distance(cameraPosition.xz,instanceMatrix[3].xz));
  gl_Position=projectionMatrix*viewMatrix*vec4(coords,1.);
 }`
export function bodyMaterial(base,street=false){
 return new T.ShaderMaterial({
  uniforms:base.uniforms,defines:{...base.defines,...(street?{WALKING_PERSON:1}:{})},
  vertexShader:stepVertex,fragmentShader:base.fragmentShader,transparent:street
 })
}
function shadows(){
 const geo=new T.PlaneGeometry(.282,.209).rotateX(-Math.PI/2)
 const mat=new T.ShaderMaterial({
  transparent:true,depthWrite:false,
  vertexShader:`
   varying vec2 q;
   varying float alpha;
   void main(){
    q=uv*2.-1.;
    alpha=projectionMatrix[3][3]>.5?1.:smoothstep(.115,.355,distance(cameraPosition.xz,instanceMatrix[3].xz));
    gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);
   }`,
  fragmentShader:`
   varying vec2 q;
   varying float alpha;
   void main(){
    float v=1.-smoothstep(.0,1.,dot(q,q));
    gl_FragColor=vec4(.12,.065,.17,v*.34*alpha);
   }`
 })
 return batch(geo,mat)
}
const capacity=Math.max(...crowdCaps)
function batch(geo,mat){
 const m=new T.InstancedMesh(geo,mat,capacity)
 m.frustumCulled=false
 m.instanceMatrix.setUsage(T.DynamicDrawUsage)
 m.count=0
 return m
}
export function makeWalkers(merge,overhead,street){
 const routes=footTraffic(),stage=new T.Scene(),batches=new Map()
 const viewMat=bodyMaterial(overhead),walkMat=bodyMaterial(street,true)
 const shade=shadows(),pose=new T.Object3D()
 shade.renderOrder=-1
 stage.add(shade)
 function insert(n){
  const geo=visitor(n,merge).geometry
  geo.setAttribute('gait',new T.InstancedBufferAttribute(new Float32Array(capacity),1).setUsage(T.DynamicDrawUsage))
  const mesh=batch(geo,viewMat)
  stage.add(mesh)
  batches.set(n,mesh)
  return mesh
 }
 function update(dt){
  if(!routes.agents.length)return
  routes.step(dt)
  shade.count=0
  for(const m of batches.values())m.count=0
  for(const p of routes.agents){
   const m=batches.get(p.variant)||insert(p.variant)
   const gait=Math.sin(p.phase)*(p.stride??1)
   pose.position.set(p.x,p.y+.009,p.z)
   pose.scale.setScalar(p.height)
   pose.rotation.y=p.yaw
   pose.updateMatrix();shade.setMatrixAt(shade.count++,pose.matrix)
   pose.position.y=p.y+.006*gait*gait
   pose.updateMatrix()
   m.geometry.attributes.gait.setX(m.count,gait)
   m.setMatrixAt(m.count++,pose.matrix)
  }
  shade.instanceMatrix.needsUpdate=true
  for(const m of batches.values()){
   m.visible=m.count>0
   if(!m.visible)continue
   m.instanceMatrix.needsUpdate=true
   m.geometry.attributes.gait.needsUpdate=true
  }
 }
 return {
  update,
  get count(){return routes.agents.length},
  // Allow a pedestrian crossing the traffic lane to clear it first.
  crossing(x,z,dx,dz){
   for(const a of routes.agents){
    const u=a.x-x,v=a.z-z,ahead=u*dx+v*dz
    if(ahead<.15||ahead>.72)continue
    const lateral=u*dz-v*dx
    if(Math.abs(lateral)>.32)continue
    const cross=Math.sin(a.heading)*dz-Math.cos(a.heading)*dx
    if(Math.abs(cross)>.52&&Math.abs(lateral+.11*cross)<.225)return true
   }
   return false
  },
  sync(tiles,setting){if(routes.refresh(tiles,setting))update(0)},
  draw(renderer,cam){
   if(!routes.agents.length)return
   for(const mesh of batches.values())mesh.material=cam.isPerspectiveCamera?walkMat:viewMat
   renderer.render(stage,cam)
  }
 }
}
