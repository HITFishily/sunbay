import {bounds} from './terrain.js'
import {Box3} from 'three'
import {placedModels,defs,size} from './world.js'

const clamp=(v,min,max)=>Math.min(max,Math.max(min,v))
export const flightIcon=`<svg viewBox="0 0 64 64" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">
 <defs><linearGradient id="cape" x2="0" y2="1"><stop stop-color="#ff8a50"/><stop offset=".53" stop-color="#fa3b35"/><stop offset="1" stop-color="#ac173e"/></linearGradient></defs>
 <path fill="#fff7de" d="M2 42q-1-7 8-7 5-10 12-2l7 10zm37-8q3-9 9-7 7-13 12 0l4 7z"/>
 <path d="M3 53l16-8M17 60l14-10M6 28l11-5" stroke="#fff" stroke-width="3"/>
 <path d="M44 7q-17 2-24 18L4 48q10-6 19 1t18 2q-1-14 12-31z" fill="url(#cape)" stroke="#802137" stroke-width="2.5"/>
 <path d="M15 43l21-27-13 29M30 49l14-28q-11 15-10 29" fill="#aa1639"/>
 <path d="M48 3l3 10 10 4-10 3-4 11-4-11-10-4 10-3z" fill="#ffda41" stroke="#975016" stroke-width="2"/>
 <path d="M48 10l-2 5-5 1" stroke="#fff" stroke-width="2" fill="none"/>
</svg>`

// Cache roof heights once per takeoff. Building edits are disabled while flying.
export function takeoff(view,look){
 const roofs=new Map()
 const box=new Box3()
 for(const [p,m] of placedModels){
  const d=defs[p.id]
  if(d.cat==='road')continue
  const [w,h]=size(d,p.r)
  let top=m.geometry.boundingBox.max.y
  for(const part of m.userData.dyn)top=Math.max(top,box.setFromObject(part).max.y)
  for(let i=0;i<w;i++)for(let j=0;j<h;j++)roofs.set((p.x+i)*100+p.z+j,top)
 }
 function clearance(){
  let floor=1.25
  for(let i=Math.ceil(view.x-3);i<=view.x+3;i++)for(let j=Math.ceil(view.z-3);j<=view.z+3;j++){
   const top=roofs.get(i*100+j)
   if(!top)continue
   const distance=Math.max(0,Math.abs(i-view.x)-.65,Math.abs(j-view.z)-.65)
   floor=Math.max(floor,top+.68-distance*2.8)
  }
  return floor
 }
 let altitude=clamp(look.span*.54,5,18)
 const offset=altitude*.98
 Object.assign(view,{x:clamp(look.x+offset*Math.sin(look.angle),bounds.west-5,bounds.east+5),
  z:clamp(look.z+offset*Math.cos(look.angle),bounds.north-5,bounds.south+5),yaw:look.angle,pitch:-.79,fov:69})
 view.y=Math.max(altitude,clearance())
 let vx=0,vz=0,target=null
 function lift(amount){
  if(amount>0)altitude=Math.max(view.y,altitude)
  altitude=clamp(altitude+amount,1.25,32)
 }
 function stop(){vx=vz=0;target=null}
 function tick(dt,held){
  const forward=+held('w')-held('s'),side=+held('d')-held('a'),turn=+held('left')-held('right')
  const climb=+held('rise')-held('sink')
  const speed=(3.4+view.y*.39)*(held('shift')?2.3:1)
  const step=Math.min(dt,.1)
  lift(climb*step*speed)
  view.yaw+=turn*step*1.83
  let dx=0,dz=0
  if(side||forward){
   target=null
   const s=Math.sin(view.yaw),c=Math.cos(view.yaw),v=speed/Math.hypot(side,forward)
   dx=(side*c-forward*s)*v;dz=(-forward*c-side*s)*v
  }else if(target){
   const x=target.x-view.x,z=target.z-view.z,d=Math.hypot(x,z)
   if(d<.08){stop();return true}
   else{const k=Math.min(3,speed/d);dx=x*k;dz=z*k}
  }
  const ease=1-Math.exp(-step*11)
  vx+=(dx-vx)*ease;vz+=(dz-vz)*ease
  if(!target&&!turn&&!climb&&!dx&&!dz&&Math.abs(vx)+Math.abs(vz)<.005&&Math.abs(view.y-Math.max(altitude,clearance()))<.005)return false
  view.x=clamp(view.x+vx*step,bounds.west-5,bounds.east+5)
  view.z=clamp(view.z+vz*step,bounds.north-5,bounds.south+5)
  const floor=clearance()
  view.y=Math.max(floor,view.y+(Math.max(floor,altitude)-view.y)*ease)
  return true
 }
 return {tick,lift,stop,get target(){return target},go(x,z){target={x:clamp(x,bounds.west-5,bounds.east+5),z:clamp(z,bounds.north-5,bounds.south+5)}}}
}
