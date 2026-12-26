import * as T from 'three'
const {sin,cos}=Math
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v))

export const bounds={west:-24,east:48,north:-28,south:17}
export const mapWidth=bounds.east-bounds.west+16

// The original island, including its tidal inlet and the widening river mouth.
export function river(z){return -8.23-.52*sin(z*.64)-1.1*sin(z*.26)}
export function coast(x,z){
 const rx=river(z),width=1.75+.24*sin(z*.77)+Math.max(z-2,0)*.435
 const bank=10.5+1.96*sin(x*.529)+1.12*sin(x*.28+1.81)
 const mainland=Math.min(Math.abs(x-rx)-width,bank-z,23.5+sin(z*.6)*1.25-Math.abs(x),z+24+sin(x*.47)*1.6)
 if(x<24)return mainland
 // Union the old shores with the extensions so every saved lot stays on land.
 return Math.max(mainland,
  shore(x-34,z+19,7.4,5.4,.28,0),
  shore(x-40,z+6,7,5.7,-.38,2),
  shore(x-35,z-7,7.6,5.2,.14,4),
  shore(x-36,z+20.6,9.6,6.9,.28,0),
  shore(x-37,z+6,11,6.25,-.19,2),
  shore(x-36,z-9.4,9.8,6.9,.14,4))
}
function shore(x,z,rx,rz,tilt,phase){
 const u=(x*cos(tilt)+z*sin(tilt))/rx,v=(z*cos(tilt)-x*sin(tilt))/rz
 const a=Math.atan2(v,u)
 return rz*(1-Math.hypot(u,v))+.52*sin(3*a+phase)+.32*cos(5*a-phase)+.17*sin(8*a+phase)
}
export function water(x,z){return coast(x,z)<.51}
export function terrain(material){
 const group=new T.Group(),l=6,n=36,tiles=6,east=9,seaLevel=-.185
 const palette=['#259fde','#26afe0','#28c5e0','#52dfdc','#99e7d5','#ffe9b9','#efda96','#a7d35a'].map(v=>new T.Color(v).convertLinearToSRGB())
 // Only the shoreline has relief. Inland meshes contain no objects or occupied cells.
 for(let u=-tiles;u<east;u++)for(let v=-tiles;v<tiles;v++){
  const pos=[],idx=[],colors=[],norm=[],ground=[]
  for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){
   const x=(j/n+u)*l,z=(i/n+v)*l,d=coast(x,z)+.033*sin(x*5+z*4)+.023*cos(x*7-z*5)
   const y=clamp((d-.28)*.55,seaLevel,-.003)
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
 // Extend the boundary out to sea without drawing a second surface under the
 // river. Match every edge vertex so even grazing views have no T-junctions.
 const end=east*l,edge=tiles*l,w=(tiles+east)*n,h=2*tiles*n,steps=2*(w+h)
 const plane=new T.PlaneGeometry(1,1,steps,1)
 const pos=plane.attributes.position,colors=[],ground=[]
 const ocean=palette[0].toArray()
 for(let i=0;i<=steps;i++){
  const [x,z]=i<w?[(i/n-tiles)*l,-edge]:
   i<w+h?[end,((i-w)/n-tiles)*l]:
   i<2*w+h?[(east-(i-w-h)/n)*l,edge]:[-edge,(tiles-(i-2*w-h)/n)*l]
  pos.setXYZ(i+steps+1,x,seaLevel,z)
  pos.setXYZ(i,x*10,seaLevel,z*10)
  colors.push(...ocean,...ocean);ground.push(-1,-1)
 }
 plane.computeVertexNormals()
 plane.setAttribute('pigment',new T.Float32BufferAttribute(colors,3))
 plane.setAttribute('emissive',new T.Float32BufferAttribute(ground,1))
 const sea=new T.Mesh(plane,material);sea.layers.set(1);sea.renderOrder=101;group.add(sea)
 return group
}
