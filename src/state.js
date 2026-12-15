import {storagePrefix,nightTour,boulevard} from './night.js'
import {start,key,parts,defs,canPlace} from './world.js'

// Never overwrite a town from the earlier management game.
export const version=storagePrefix+'island.v2'
const legacy=storagePrefix+'local.v1'
export function validate(obj){
 if(!obj||typeof obj.name!=='string'||obj.name.length>30||!Array.isArray(obj.list))throw Error()
 if(![obj.day,obj.hour,obj.minute].every(Number.isSafeInteger)||obj.day<1||obj.hour<0||obj.hour>=24||obj.minute<0||obj.minute>=60)throw Error()
 const used=new Map()
 const list=obj.list.map(o=>{
  if(typeof o.id!=='string'||!Object.hasOwn(defs,o.id)||!Number.isInteger(o.r)||o.r<0||o.r>=4||canPlace(o,used)||used.has(key(o.x,o.z)))throw Error()
  let p={id:o.id,x:o.x,z:o.z,r:o.r}
  parts(p,(x,z)=>used.set(key(x,z),p))
  return p
 })
 let {hour,minute,day}=obj
 const light=['auto','fast','fixed'].includes(obj.light)?obj.light:obj.light==='moon'||obj.light==='sun'?'fixed':'auto'
 if(obj.light==='moon'||obj.light==='sun'){hour=obj.light==='moon'?22:12;minute=0}
 const town={list,day,hour,minute,light,name:obj.name||'晴湾小镇',sound:obj.sound!==false}
 const v=obj.view
 if(v&&[v.x,v.z,v.angle,v.pitch,v.span].every(Number.isFinite)&&Math.abs(v.x)<Number.MAX_SAFE_INTEGER&&Math.abs(v.z)<Number.MAX_SAFE_INTEGER&&v.pitch>=.42&&v.pitch<=1.27&&v.span>=4&&v.span<=39){
  town.view={x:v.x,z:v.z,angle:v.angle,pitch:v.pitch,span:v.span}
 }
 return town
}
function read(id){
 try{
  const raw=localStorage.getItem(id)
  if(raw)return validate(JSON.parse(raw))
 }catch(e){console.warn('未能读取本地存档',e)}
 return null
}
export const load=()=>read(version)||(nightTour?validate(boulevard()):start())
export const previousTown=()=>read(legacy)

export function route(a,b){
 let out=[]
 let x=a.x,z=a.z
 const stepX=()=>{while(x!==b.x){x+=Math.sign(b.x-x);out.push({x,z})}}
 const stepZ=()=>{while(z!==b.z){z+=Math.sign(b.z-z);out.push({x,z})}}
 out.push({x,z})
 if(Math.abs(b.x-a.x)>=Math.abs(b.z-a.z)){stepX();stepZ()}else{stepZ();stepX()}
 return out
}
