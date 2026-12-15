import assert from 'node:assert/strict'
import {footTraffic,paths,crowdCaps} from './src/footpaths.js'
import {roads} from './src/roads.js'
import {boulevard} from './src/night.js'
import {water} from './src/terrain.js'
const roadById=new Map(roads.map(r=>[r.id,r]))
function tile(x,z,id='street'){
 return {x,z,id,drive:roadById.get(id).drive,bridge:water(x,z),weight:1,height:.04}
}
function verify(tiles,traffic,steps){
 const cells=new Set(tiles.map(p=>[p.x,p.z].join(',')))
 const map=paths(tiles)
 let exits=0
 for(const v of tiles)for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]])if(cells.has([v.x+dx,v.z+dz].join(',')))exits++
 assert.equal(map.byKey.size,exits)
 for(const part of map.byKey.values()){
  const {x,z}=part.at
  let last=-1
  for(const p of part.pts){
   assert(p.d>last)
   assert(Math.abs(p.x-x)<=.50001&&Math.abs(p.z-z)<=.50001)
   last=p.d
  }
  const dest=map.byKey.get(part.to.key+'/'+part.exit)
  assert(dest)
  const a=part.pts.at(-1),b=dest.pts[0]
  assert(Math.hypot(a.x-b.x,a.z-b.z)<1e-6)
 }
 for(let i=0;i<steps;i++){
  traffic.step(i%6===0?.5:.129)
  for(const a of traffic.agents){
   assert([a.x,a.y,a.z,a.yaw,a.phase].every(Number.isFinite))
   assert(cells.has([Math.round(a.x),Math.round(a.z)].join(',')))
  }
 }
}
const f=footTraffic()
f.refresh([],2);assert.equal(f.agents.length,0)
f.refresh([tile(0,0)],2);assert.equal(f.agents.length,0)
f.refresh([tile(0,0),tile(1,1)],2);assert.equal(f.agents.length,0)
for(const r of roads){
 const pair=[tile(0,0,r.id),tile(1,0,r.id)]
 f.refresh(pair,2);assert.ok(f.agents.length>0)
 verify(pair,f,180)
 f.refresh([pair[0]],2);assert.equal(f.agents.length,0)
}
console.log('All road types, isolated tiles, turning back and demolition passed.')
const ring=[]
for(let j=-12;j<=6;j++){
 ring.push(tile(j,0),tile(j,-4,'deck'))
 if(j<=-4)ring.push(tile(j,4,'avenue'))
}
for(let j=-3;j<=5;j++)if(j!==0)ring.push(tile(2,j,'starlane'))
for(let i=-3;i<=3;i++)if(i!==0)ring.push(tile(-7,i,'mosaic'))
let counts=[]
for(let level=0;level<=3;level++){
 f.refresh(ring,level)
 counts.push(f.agents.length)
 verify(ring,f,600)
}
assert.equal(counts[0],0)
assert(counts[1]<counts[2]&&counts[2]<counts[3])
const line=ring.filter(p=>p.x!==-7&&p.z!==4)
f.refresh(line,2);verify(line,f,450)
const fixed=f.agents.map(a=>[a.id,a.x,a.z])
assert.equal(f.refresh(line,2),false)
assert.deepEqual(fixed,f.agents.map(a=>[a.id,a.x,a.z]))
console.log('Bridge, junctions, mixed road, rerouting, unchanged paths and levels passed',counts)
const mixed=boulevard().list.filter(p=>roadById.has(p.id)).map(p=>tile(p.x,p.z,p.id))
f.refresh(mixed,2);verify(mixed,f,1000)
const city=[]
for(let i=-24;i<=24;i++)for(let j=-25;j<=13;j++)city.push(tile(i,j,roads[(i+50+j)%7].id))
f.refresh(city,3);verify(city,f,100)
assert(f.agents.length<=crowdCaps[3])
console.log('Night scene and maximum grid passed',f.agents.length)
f.refresh([],3);assert.equal(f.agents.length,0)

