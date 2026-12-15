import * as T from 'three'
const {sin,cos}=Math
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v))

// The original island, including its tidal inlet and the widening river mouth.
export function river(z){return -8.23-.52*sin(z*.64)-1.1*sin(z*.26)}
export function coast(x,z){
 const rx=river(z),width=1.75+.24*sin(z*.77)+Math.max(z-2,0)*.435
 const bank=10.5+1.96*sin(x*.529)+1.12*sin(x*.28+1.81)
 return Math.min(Math.abs(x-rx)-width,bank-z,23.5+sin(z*.6)*1.25-Math.abs(x),z+24+sin(x*.47)*1.6)
}
export function water(x,z){return coast(x,z)<.51}
export function terrain(material){
 const group=new T.Group(),l=6
 const palette=['#259fde','#26afe0','#28c5e0','#52dfdc','#99e7d5','#ffe9b9','#efda96','#a7d35a'].map(v=>new T.Color(v).convertLinearToSRGB())
 // Only the shoreline has relief. Inland meshes contain no objects or occupied cells.
 for(let u=-5;u<5;u++)for(let v=-5;v<5;v++){
  const pos=[],idx=[],colors=[],norm=[],ground=[]
  const n=36
  for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){
   const x=(j/n+u)*l,z=(i/n+v)*l,d=coast(x,z)+.033*sin(x*5+z*4)+.023*cos(x*7-z*5)
   const y=clamp((d-.28)*.55,-.185,-.003)
   const k=d<-.16?clamp(3.52+d*.965+.10*sin(z*7+x*5)+.13*cos(x*6-z*2),0,3):clamp((d+.16)*7.7+3.25,3.5,6.99)
   const a=Math.floor(k),c=palette[a].clone().lerp(palette[a+1],k-a)
   pos.push(x,y,z);colors.push(c.r,c.g,c.b);norm.push(0,1,0);ground.push(-1)
   const offset=i*(n+1)+j
   if(i<n&&j<n)idx.push(offset,offset+n+1,offset+1,offset+1,offset+n+1,offset+n+2)
  }
  const geo=new T.BufferGeometry()
  for(const [name,data] of [['position',pos],['pigment',colors],['normal',norm]])geo.setAttribute(name,new T.Float32BufferAttribute(data,3))
  geo.setAttribute('emissive',new T.Float32BufferAttribute(ground,1));geo.setIndex(idx)
  const m=new T.Mesh(geo,material)
  m.layers.set(1);m.renderOrder=100;group.add(m)
 }
 const plane=new T.PlaneGeometry(600,600).rotateX(-Math.PI/2)
 const ocean=palette[0].toArray()
 plane.setAttribute('pigment',new T.Float32BufferAttribute([...ocean,...ocean,...ocean,...ocean],3))
 plane.setAttribute('emissive',new T.Float32BufferAttribute([-1,-1,-1,-1],1))
 const sea=new T.Mesh(plane,material);sea.layers.set(1);sea.position.y=-.187;sea.renderOrder=101;group.add(sea)
 return group
}
