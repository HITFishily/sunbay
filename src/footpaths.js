// One sidewalk for each side of a road. Connect directed edges at the
// boundary between tiles so a walker never cuts through a neighbouring lot.
const dirs=[[1,0],[0,1],[-1,0],[0,-1]]
const cell=(x,z)=>x+','+z
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
const mod=(x,n)=>(x%n+n)%n
const density=[0,.155,.32,.56]
export const crowdCaps=[0,50,104,184]
function hash(n){
 n=Math.imul(n^n>>>16,0x7feb352d)
 n=Math.imul(n^n>>>15,0x846ca68b)
 return ((n^n>>>16)>>>0)/4294967296
}
function offset(a,b){return Math.min(a.offset,b.offset)}
function nextDirection(at,heading){
 // At a junction prefer the pavement around the block. Selected squares
 // and pedestrian crossings also carry a through path in each direction.
 if(at.straight)return heading
 for(const turn of [1,0,3,2]){
  const dir=(heading+turn)%4
  if(at.links[dir])return dir
 }
}
function segment(at,heading){
 const exit=nextDirection(at,heading),from=at.links[(heading+2)%4],to=at.links[exit]
 const [dx,dz]=dirs[heading],[ex,ez]=dirs[exit]
 const r=offset(from,at),s=offset(at,to)
 const ax=at.x-.5*dx-r*dz,az=at.z-.5*dz+r*dx
 const bx=at.x+.5*ex-s*ez,bz=at.z+.5*ez+s*ex
 const turn=mod(exit-heading,4)
 // Cubic controls stay tangent to the approaching and departing walks.
 // A cul-de-sac turns back along the opposite side of the same tile.
 const bend=turn===1?1:-1
 const handle=turn===2?1.02:turn===0?.34:turn===3&&at.drive?.85:.63
 const u=turn%2?(.5-bend*s)*handle:handle
 const v=turn%2?(.5-bend*r)*handle:handle
 const pts=[]
 let length=0
 const count=turn===2?18:turn===0&&s===r?1:10
 for(let j=0;j<=count;j++){
  const t=j/count,k=1-t,f=3*t*k*k,h=3*t*t*k
  const x=(k*k*k+f)*ax+f*dx*u+(t*t*t+h)*bx-h*ex*v
  const z=(k*k*k+f)*az+f*dz*u+(t*t*t+h)*bz-h*ez*v
  if(j)length+=Math.hypot(x-pts[j-1].x,z-pts[j-1].z)
  pts.push({x,z,d:length})
 }
 return {pts,length,to,exit,key:at.key+'/'+heading,at}
}
// Each incoming edge maps to one distinct outgoing edge. This decomposes
// branches, traffic islands and dead ends into continuous closed paths.
export function paths(tiles){
 const nodes=new Map(),loops=[],byKey=new Map()
 for(const tile of tiles){
  const {x,z,drive,bridge,id}=tile,key=cell(x,z)
  nodes.set(key,{...tile,key,offset:bridge?(drive?.306:.238):drive?(id==='avenue'?.408:.396):id==='deck'?.204:.229})
 }
 for(const node of nodes.values()){
  node.links=dirs.map(([dx,dz])=>nodes.get(cell(node.x+dx,node.z+dz)))
  node.straight=node.links.every(Boolean)&&(!node.drive||node.links.some(n=>!n.drive))
 }
 for(const node of nodes.values())for(let i=0;i<4;i++){
  if(!node.links[(i+2)%4]||byKey.has(node.key+'/'+i))continue
  const loop={parts:[],length:0,weight:0}
  let at=node,dir=i
  do{
   const part=segment(at,dir)
   part.start=loop.length
   part.loop=loop
   byKey.set(part.key,part)
   loop.parts.push(part)
   loop.length+=part.length
   loop.weight+=part.length*at.weight
   dir=part.exit
   at=part.to
  }while(at!==node||dir!==i)
  if(loop.length>=1.32)loops.push(loop)
 }
 return {loops,byKey}
}
function locate(a){
 const {loop}=a
 a.s=mod(a.s,loop.length)
 let i=a.index||0
 if(i>=loop.parts.length||loop.parts[i].start>a.s)i=0
 while(i+1<loop.parts.length&&loop.parts[i+1].start<=a.s)i++
 a.index=i
 const part=loop.parts[i],pts=part.pts,d=a.s-part.start
 let j=1
 while(j<pts.length-1&&pts[j].d<d)j++
 const p=pts[j-1],q=pts[j],t=clamp((d-p.d)/(q.d-p.d),0,1)
 a.x=p.x+(q.x-p.x)*t
 a.z=p.z+(q.z-p.z)*t
 a.heading=Math.atan2(q.x-p.x,q.z-p.z)
 a.y=part.at.height
 a.key=part.key
 a.fraction=d/part.length
}
function population(loops,level){
 let total=0
 for(const l of loops){
  l.count=0
  // Weight pedestrian routes and storefronts more than quiet asphalt.
  l.demand=l.weight*density[level]
  total+=l.demand
 }
 const limit=Math.min(crowdCaps[level],Math.max(loops.length?1:0,Math.round(total)))
 // A capped, proportional allocation keeps small towns populated without
 // letting a very large network overwhelm slower devices.
 for(let j=0;j<limit;j++){
  let chosen=null,best=0
  for(const l of loops){
   if(l.count>=Math.floor(l.length/.58))continue
   const score=l.demand/(l.count+.55)
   if(score>best){chosen=l;best=score}
  }
  if(!chosen)break
  chosen.count++
 }
}
function distribute(l,retained,make){
 const n=l.count
 if(!n)return []
 const picks=retained.slice(0,n).sort((a,b)=>a.s-b.s)
 const span=l.length/n
 if(!picks.length){
  const first=l.parts[0].at
  const start=hash(75*first.x+first.z+418)*span
  for(let i=0;i<n;i++)picks.push(make(l,start+i*span))
 }else{
  // Newly connected segments get walkers in the longest available gap.
  while(picks.length<n){
   let first=0,width=0
   for(let i=0;i<picks.length;i++){
    const gap=(picks[i+1]?.s??picks[0].s+l.length)-picks[i].s
    if(gap>width){width=gap;first=i}
   }
   const s=picks[first].s+width*.5
   const index=s>=l.length?0:first+1
   picks.splice(index,0,make(l,mod(s,l.length)))
  }
 }
 for(let i=0;i<n;i++)picks[i].leader=n===1?null:picks[(i+1)%n]
 return picks
}
export function footTraffic(){
 let agents=[],serial=0,last='',level=2
 function refresh(tiles,setting){
  const signature=tiles.map(p=>p.x+','+p.z+':'+p.id+':'+p.weight).join('|')
  if(signature===last&&setting===level)return false
  last=signature;level=setting
  if(!setting||tiles.length<2){agents=[];return true}
  const {loops,byKey}=paths(tiles)
  population(loops,level)
  for(const l of loops)l.retained=[]
  for(const a of agents){
   const part=byKey.get(a.key)
   if(!part||!part.loop.count)continue
   a.loop=part.loop;a.index=0;a.s=part.start+a.fraction*part.length
   part.loop.retained.push(a)
  }
  const make=(loop,s)=>{
   const id=++serial,variant=(id*7+2)%10
   return {id,variant,loop,s,phase:hash(17*id)*Math.PI*2,
     height:variant===1?.73:.848+.147*hash(id+332),
     speed:.305+hash(id)*.086}
  }
  agents=loops.flatMap(l=>distribute(l,l.retained,make))
  for(const l of loops)l.retained=null
  for(const a of agents){locate(a);a.yaw=a.heading}
  return true
 }
 function step(dt){
  // Substep slow frames, and keep a small buffer behind slower walkers.
  while(dt>0){
   const t=Math.min(.083,dt)
   for(const a of agents){
    const gap=a.leader?mod(a.leader.s-a.s,a.loop.length):Infinity
    a.stride=clamp((gap-.24)/.18,0,1)
    // Match the pace of the group without packing a long promenade
    // into one queue behind the slowest visitor.
    const spacing=a.loop.length/a.loop.count
    const correction=a.leader?clamp((gap-spacing)*.16,-.063,.063):0
    const ds=a.stride*(a.speed+correction)*t
    a.phase+=ds*31
    a.s+=ds
    const y=a.y
    locate(a)
    a.y=y+(a.y-y)*Math.min(1,12*t)
    const turn=mod(a.heading-a.yaw+Math.PI,Math.PI*2)-Math.PI
    a.yaw+=turn*Math.min(1,15*t)
   }
   dt-=t
  }
 }
 return {refresh,step,get agents(){return agents}}
}

