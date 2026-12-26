import * as T from 'three'
import {residences} from './src/residences.js'
import {boutiques} from './src/boutiques.js'
import {district} from './src/district.js'
import {wonders} from './src/wonders.js'
import {actuate} from './src/actuate.js'
import {crossover} from './src/crossover/index.js'
import {seed} from './src/kit.js'
let mCount=0,bCount=0,bad=0
for(const o of [...residences,...boutiques,...district,...wonders,...crossover]){
 const g=new T.Group()
 seed(o.id.split('').reduce((a,b)=>a*13+b.charCodeAt(0),0))
 o.build(g)
 const movers=[],top=[],box=new T.Box3()
 function mount(root,isMoving=false){
  for(const n of [...root.children]){
   if(n.userData.spin){
    const pivot=new T.Group()
    pivot.position.copy(n.position);pivot.quaternion.copy(n.quaternion);pivot.scale.copy(n.scale)
    n.position.set(0,0,0);n.rotation.set(0,0,0);n.scale.set(1,1,1)
    root.add(pivot);pivot.add(n)
    movers.push(n)
    if(!isMoving)top.push(n)
   }
   mount(n,!!n.userData.spin||isMoving)
  }
 }
 mount(g)
 if(!movers.length)continue
 mCount+=movers.length;bCount++
 for(let i=0;i<151;i++){
  const t=i*.39857
  for(let n of movers)actuate(n,t)
  g.updateMatrixWorld(true)
  for(let n of top)box.expandByObject(n,true)
 }
 let {min,max}=box
 if(Math.max(-min.x-o.w/2,-min.z-o.d/2,max.x-o.w/2,max.z-o.d/2)>.0001||min.y<-.005||!Number.isFinite(max.x)){
  console.log(o.name,box);bad++
 }
}
console.log(bCount,'moving buildings',mCount,'animated parts',bad,'overhang')
if(bad)process.exitCode=1
