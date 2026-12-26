import {rebuildLamps} from './lamp-field.js'
import {roads} from './roads.js'
import {residences} from './residences.js'
import {boutiques} from './boutiques.js'
import {district} from './district.js'
import {wonders} from './wonders.js'
import {actuate} from './actuate.js'
import {water,bounds} from './terrain.js'
import * as T from 'three'
import {box,cyl,rnd} from './kit.js'
import {scene,moving,merge,model,dirty,H,vehicles,pedestrians} from './render.js'
import {homes} from './homes.js'
import {shops} from './shops.js'
import {civic} from './civic.js'
import {landmarks} from './landmarks.js'
import {crossover} from './crossover/index.js'
import {green} from './green.js'
const dirs=[[0,1],[1,0],[0,-1],[-1,0]]

export const cats={road:'道路',home:'住宅',shop:'商业',civic:'公共',green:'绿化',landmark:'地标',crossover:'联动',bulldoze:'拆除'}
export const groups={road:roads,home:[...homes,...residences],shop:[...shops,...boutiques],civic:[...civic,...district],green,landmark:[...landmarks,...wonders],crossover}
export const defs={}
for(const [cat,list] of Object.entries(groups))for(const o of list){
 o.cat=cat
 defs[o.id]=o
}
export const key=(x,z)=>`${x},${z}`
export const size=(o,r=0)=>r%2?[o.d,o.w]:[o.w,o.d]
export const parts=(p,fn)=>{
 const [w,d]=size(defs[p.id],p.r)
 for(let i=0;i<w;i++)for(let j=0;j<d;j++)fn(p.x+i,p.z+j)
}
export function inBounds(x,z){
 return Number.isSafeInteger(x)&&Number.isSafeInteger(z)&&x>=bounds.west&&x<=bounds.east&&z>=bounds.north&&z<=bounds.south
}
export function canPlace(p,occ,ignore=null){
 if(!p||!Object.hasOwn(defs,p.id)||!inBounds(p.x,p.z))return '超出小镇边界'
 const rd=defs[p.id].cat==='road'
 let err=''
 parts(p,(x,z)=>{
  if(!inBounds(x,z)){err='超出小镇边界';return}
  if(!rd&&water(x,z)){err='请在陆地上建造';return}
  const cell=occ.get(key(x,z))
  if(cell&&cell!==ignore&&(!rd||defs[cell.id].cat!=='road'))err='这里已有建筑'
 })
 return err
}
export function board(list){
 const occ=new Map()
 for(let p of list)parts(p,(x,z)=>occ.set(key(x,z),p))
 return occ
}
export function start(){
 return {list:[],name:'晴湾小镇',hour:9,minute:0,light:'auto',sound:true}
}
const placed=new Map(),spins=[]
export const placedModels=placed
function off(o){o?.removeFromParent()}
export function sync(list,occ,skip){
 const alive=new Set(list)
 for(const [p,obj] of placed)if(!alive.has(p)||skip===p){off(obj);placed.delete(p)}
 for(const m of spins)off(m.root)
 spins.length=0
 for(const p of list){
  if(skip===p)continue
  const d=defs[p.id]
  let mask=0
  if(d.cat==='road'){
   for(let i=0;i<4;i++){
    let other=occ.get(key(p.x+dirs[i][0],p.z+dirs[i][1]))
    if(other&&other!==skip&&defs[other.id].cat==='road')mask|=1<<i
   }
  }
  if(d.cat==='road'&&water(p.x,p.z))mask|=16
  let m=placed.get(p)
  if(!m||m.userData.mask!==mask){
   off(m)
   m=model(d,mask)
   let [w,h]=size(d,p.r)
   m.position.set(p.x+(w-1)*.5,0,p.z+(h-1)*.5)
   m.rotation.y=p.r*H
   m.userData={mask,p}
   placed.set(p,m);scene.add(m)
   m.userData.dyn=m.children.splice(0)
   for(let a of m.userData.dyn)a.parent=null
  }
  for(const a of m.userData.dyn){
    let root=new T.Group();root.position.copy(m.position);root.rotation.copy(m.rotation);root.add(a)
    let parts=[]
    root.traverse(o=>{if(o.userData.spin)parts.push(o)})
    spins.push({root,parts});moving.add(root)
  }
 }
 rebuildLamps(placed)
 traffic(list,occ,skip)
 sidewalks(list,occ,skip)
 dirty(true)
}
let paths=[]
export let crowdLevel=2
export function setCrowdLevel(value){
 if(!Number.isInteger(value)||value<0||value>3)return
 crowdLevel=value
 pedestrians.sync(paths,crowdLevel)
 dirty()
}
function sidewalks(list,occ,skip){
 paths=[]
 for(const p of list){
  if(p===skip||defs[p.id].cat!=='road')continue
  let weight=defs[p.id].drive?.81:1.18
  for(const [dx,dz] of dirs){
   const other=occ.get(key(p.x+dx,p.z+dz))
   if(!other||other===skip)continue
   const cat=defs[other.id].cat
   if(cat==='shop'||cat==='landmark'||cat==='crossover')weight+=.46
   if(cat==='civic'||cat==='green')weight+=.13
  }
  const height={street:.053,lane:.04,deck:.04,avenue:.05,brickwalk:.043,mosaic:.042,starlane:.04}[p.id]
  paths.push({x:p.x,z:p.z,id:p.id,drive:defs[p.id].drive,bridge:water(p.x,p.z),height,weight})
 }
 pedestrians.sync(paths,crowdLevel)
}
function car(c,i){
 let g=new T.Group(),dark='#253756',white='#fff2ce',truck=i%4===1
 box(g,0,.104,0,.217,.108,.407,c)
 box(g,0,.105,.206,.093,.037,.012,dark)
 box(g,0,.103,.213,.052,.016,.007,'#f2e6bc')
 box(g,0,.092,-.21,.058,.026,.008,'#f5dd9a')
 box(g,0,.055,.21,.219,.018,.016,'#43526a')
 box(g,0,.055,-.21,.219,.018,.016,'#43526a')
 box(g,0,.065,0,.208,.044,.414,white)
 box(g,0,.178,truck?.105:-.026,.188,.087,truck?.106:.227,dark)
 box(g,0,.231,truck?.105:-.026,.194,.036,truck?.125:.234,c)
 for(let s of [-1,1]){
  if(!truck)box(g,s*.092,.172,-.03,.012,.097,.016,c)
  box(g,s*.092,.183,truck?.154:.082,.017,.092,.017,c)
  box(g,s*.092,.183,truck?.058:-.134,.017,.092,.017,c)
  box(g,s*.111,.165,truck?.13:.075,.032,.022,.025,c)
  box(g,s*.071,.122,.204,.065,.045,.014,'#644937')
  box(g,s*.071,.122,.211,.052,.031,.014,'#fff193')
  box(g,s*.07,.105,-.207,.044,.032,.015,'#f54a39')
  for(let m of [-1,1]){
   cyl(g,s*.099,.064,.128*m,.05,.05,.054,dark,10,0,H)
   cyl(g,s*.129,.064,.128*m,.022,.022,.01,white,8,0,H)
  }
 }
 if(truck){
  box(g,0,.202,-.078,.228,.177,.26,white)
  box(g,0,.205,-.078,.233,.053,.264,c)
  box(g,0,.206,-.211,.008,.156,.005,'#b19c82')
 }
 const m=merge(g)
 const contact=new T.Mesh(carFootprint,carShade)
 contact.position.y=.016
 m.add(contact)
 return m
}
const carFootprint=new T.PlaneGeometry(.384,.61).rotateX(-Math.PI/2)
const carShade=new T.ShaderMaterial({
 transparent:true,depthWrite:false,
 vertexShader:`
 varying vec2 xy;
 varying float show;
 void main(){
   xy=uv*2.-1.;
   show=smoothstep(.39,.8,distance(cameraPosition,modelMatrix[3].xyz));
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,
 fragmentShader:`
 varying vec2 xy;
 varying float show;
 void main(){
   float r=length(max(abs(xy)-vec2(.16,.32),0.));
   gl_FragColor=vec4(.07,.07,.17,.48*show*(1.-smoothstep(.24,.69,r)));
 }`
})
const carCache=[]
let cars=[]
function traffic(list,occ,skip){
 for(let a of cars)off(a.m)
 cars=[]
 const roads=list.filter(p=>p!==skip&&defs[p.id].drive)
 function connections(p){
  return dirs.map(([i,j])=>occ.get(key(p.x+i,p.z+j))).filter(v=>v&&v!==skip&&defs[v.id].drive)
 }
 let candidates=roads.filter(p=>connections(p).length>1)
 const count=Math.min(19,Math.ceil(candidates.length/7))
 for(let i=0;i<count;i++){
  let p=candidates[Math.floor((i+.62)*candidates.length/count)]
  if(!carCache[i])carCache[i]=car(['#ff604c','#ffb900','#5ecbeb','#e64e3d','#fff2b7','#43b59e','#fb9e24','#c65269','#3e94ef'][i%9],i)
  let m=carCache[i]
  vehicles.add(m)
  let next=connections(p)[i%2]
  cars.push({m,p,next,f:i*.28%1,speed:.55+i%5*.08,connections})
 }
}
function laneOffset(c){
 const onBridge=(placed.get(c.p)?.userData.mask&16)||(placed.get(c.next)?.userData.mask&16)
 return onBridge ? .128 : .156
}
export function animate(time,dt){
 pedestrians.update(dt)
 for(let {parts} of spins)for(let m of parts){
  actuate(m,time)
 }
 for(let c of cars){
  const ux=c.next.x-c.p.x,uz=c.next.z-c.p.z,b=laneOffset(c)
  const yieldWay=pedestrians.count&&pedestrians.crossing(c.p.x+c.f*ux-b*uz,c.p.z+c.f*uz+b*ux,ux,uz)
  c.f+=yieldWay?0:dt*c.speed
  if(c.f>1){
   c.f-=1
   let options=c.connections(c.next).filter(o=>o!==c.p),prev=c.p
   c.p=c.next;c.next=options[Math.floor(rnd()*options.length)]||prev
  }
  const dx=c.next.x-c.p.x,dz=c.next.z-c.p.z
  const margin=laneOffset(c)
  c.m.position.set(c.p.x+c.f*dx-margin*dz,.028,c.p.z+c.f*dz+margin*dx)
  c.m.rotation.y=Math.atan2(dx,dz)
 }
}
