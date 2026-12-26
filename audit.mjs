import {boulevard} from './src/night.js'
import {water,terrain,bounds} from './src/terrain.js'
import {roads} from './src/roads.js'
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {Group,Box3} from 'three'
import {homes} from './src/homes.js'
import {shops} from './src/shops.js'
import {civic} from './src/civic.js'
import {landmarks} from './src/landmarks.js'
import {green} from './src/green.js'
import {residences} from './src/residences.js'
import {boutiques} from './src/boutiques.js'
import {district} from './src/district.js'
import {wonders} from './src/wonders.js'
import {crossover,themes} from './src/crossover/index.js'
import {seed} from './src/kit.js'

// All four islands must be reachable by car, with no isolated roads or dead ends.
{
 const {list}=JSON.parse(readFileSync('examples/roads.json','utf8'))
 const cells=new Set(list.map(({x,z})=>x+','+z))
 assert.equal(cells.size,list.length)
 for(const {id,x,z} of list){
  assert.ok(roads.some(r=>r.id===id&&r.drive))
  assert.ok(x>=bounds.west&&x<=bounds.east&&z>=bounds.north&&z<=bounds.south)
 }
 const reached=new Set(),queue=[[list[0].x,list[0].z]]
 while(queue.length){
  const [x,z]=queue.pop(),key=x+','+z
  if(reached.has(key))continue
  reached.add(key)
  const neighbors=[[x-1,z],[x+1,z],[x,z-1],[x,z+1]].filter(([i,j])=>cells.has(i+','+j))
  assert.ok(neighbors.length>=2,'Dead end at '+key)
  queue.push(...neighbors)
 }
 assert.deepEqual(reached,cells)
 // Keep through streets and sizeable blocks on the mainland and each island.
 for(const z of [-12,-2])for(let x=-21;x<=21;x++)assert.ok(cells.has(x+','+z))
 for(let z=-25;z<=13;z++)assert.ok(cells.has('36,'+z))
 for(const [left,top,w,h] of [[4,-1,9,8],[14,-1,7,10],[4,-11,9,9],[-20,-11,8,9],[37,-21,6,5],[37,-9,6,7],[30,6,6,4]]){
  for(let x=left;x<left+w;x++)for(let z=top;z<top+h;z++){
   assert.ok(!water(x,z)&&!cells.has(x+','+z),'Blocked starter lot at '+x+','+z)
  }
 }
 console.log('Connected starter roads:',list.length,'tiles,',list.filter(p=>water(p.x,p.z)).length,'over water')
}
// Count connected buildable land beyond the original east limit.
{
 const visited=new Set(),areas=[]
 for(let x=25;x<=bounds.east;x++)for(let z=bounds.north;z<=bounds.south;z++){
  const queue=[[x,z]]
  let area=0
  while(queue.length){
   const [i,j]=queue.pop(),key=i+','+j
   if(visited.has(key)||water(i,j))continue
   assert.ok(i>24&&i<=bounds.east&&j>=bounds.north&&j<=bounds.south)
   visited.add(key);area++
   queue.push([i-1,j],[i+1,j],[i,j-1],[i,j+1])
  }
  if(area)areas.push(area)
 }
 assert.deepEqual(areas.sort((a,b)=>a-b),[190,192,192])
}
// Keep the open sea outside the terrain to prevent depth fighting in flight.
{
 const tiles=terrain().children.slice(),sea=tiles.pop()
 const bounds=new Box3()
 for(const tile of tiles)bounds.expandByObject(tile)
 const {index,attributes:{position,normal}}=sea.geometry
 for(let i=0;i<index.count;i+=3){
  const ids=[index.getX(i),index.getX(i+1),index.getX(i+2)]
  assert.ok(ids.every(j=>normal.getY(j)>.99),'Sea must face up')
  assert.ok([0,2].some(axis=>{
   const coords=ids.map(j=>position.getComponent(j,axis))
   return Math.max(...coords)<=bounds.min.getComponent(axis)||Math.min(...coords)>=bounds.max.getComponent(axis)
  }),'Sea overlaps terrain')
 }
}
let set=new Set(),names=new Set(),models=new Set(),pics=JSON.parse(readFileSync('./src/pics.json'))
for (const group of [residences,boutiques,district,wonders]) assert.equal(group.length,26)
assert.equal(crossover.length,175)
for(const key of Object.keys(themes))assert.equal(crossover.filter(d=>d.theme===key).length,25)
for(let list of [homes,shops,civic,landmarks,residences,boutiques,district,wonders,crossover,green]){
 for(let o of list){
  const g=new Group
  seed(o.id.split('').reduce((a,b)=>a*13+b.charCodeAt(0),0))
  o.build(g)
  assert.ok(!set.has(o.id)&&!names.has(o.name),o.id)
  set.add(o.id);names.add(o.name)
  if(o.lamp){
   let total=0
   g.traverse(n=>{if(n.userData.lamp?.power>0)total+=n.userData.lamp.power})
   assert.ok(total>=1.2,o.id+' is missing its light')
  }
  const b=new Box3().setFromObject(g,true)
  assert.ok(b.min.x>=-o.w/2-.002&&b.min.z>=-o.d/2-.002&&b.max.x<=o.w/2+.002&&b.max.z<=o.d/2+.002,o.id+' '+JSON.stringify(b))
  assert.ok(b.max.y>.1&&pics[o.id]?.length>1000)
  let shape=''
  g.traverse(a=>{
   if(a.isMesh){
    assert.ok(a.matrixWorld.elements.every(Number.isFinite))
    shape+=a.geometry.type+':'+a.matrixWorld.elements.map(v=>v.toFixed(4)).join(',')+'/'
   }
  })
  assert.ok(!models.has(shape))
  models.add(shape)
 }
 console.log(list.length,'validated',list[0].name,'to',list.at(-1).name)
}
assert.equal(models.size-green.length,385)
assert.equal(green.filter(o=>o.lamp).length,8)
assert.equal(green.filter(o=>o.fresh&&!o.lamp).length,10)
assert.equal(roads.length,7)
for(const o of roads){
 assert(!set.has(o.id)&&!names.has(o.name)&&pics[o.id]?.length>1000)
 set.add(o.id);names.add(o.name)
 for(let mask=0;mask<32;mask++){
  const g=new Group()
  o.build(g,mask)
  const b=new Box3().setFromObject(g,true)
  assert.ok([b.min.x,b.max.x,b.min.z,b.max.z].every(x=>Math.abs(x)<=.502),o.id+':'+mask)
 }
}
console.log('All 224 junction and bridge combinations fit')
assert.equal(Object.keys(pics).length,430)
assert.equal(new Set(Object.values(pics)).size,430)
const taken=new Set(),demo=boulevard()
const demoAssets=[...green,...shops,...roads]
for(const p of demo.list){
 const o=demoAssets.find(a=>a.id===p.id)
 assert.ok(o,p.id)
 const [w,d]=p.r%2?[o.d,o.w]:[o.w,o.d]
 for(let x=p.x;x<p.x+w;x++)for(let z=p.z;z<p.z+d;z++){
  const k=x+','+z
  assert.ok(!taken.has(k)&&(!water(x,z)||roads.includes(o)),o.id+' on invalid demo tile '+k)
  taken.add(k)
 }
}
assert.ok(demoAssets.filter(d=>d.fresh||d.lamp).every(d=>demo.list.some(p=>p.id===d.id)))
console.log('Night tour has all new outdoor models and all 8 lights')
await import('./range.mjs')
console.log(models.size,'models outside road category,',Object.keys(pics).length,'icons including roads')
