// Optional standalone streetscape with a separate set of local saves.
export const nightTour=typeof NIGHT_VIEW!=='undefined'&&NIGHT_VIEW
export const storagePrefix=nightTour?'sunbay.tour.':'sunbay.'
export function boulevard(){
 const list=[]
 function add(id,x,z,r=0){list.push({id,x,z,r})}
 for(let z=-11;z<=6;z++){
  add('avenue',6,z)
  add('starlane',12,z)
  add('brickwalk',0,z)
 }
 for(let z of [-11,3])for(let x=-11;x<=16;x++)if(x!==0&&x!==6&&x!==12)add('mosaic',x,z)
 for(let [j,id] of ['gaslamp','palacelamp','moonlamp','pearls','swan','lilylamp','seaglass','lamp'].entries()){
  const z=2-j*1.5
  add(id,j%2?7:5,Math.round(z),j===4?1:0)
  add(id,j%2?11:13,Math.round(z),0)
  add(id,j%2?1:-1,Math.round(z),0)
 }
 for(let x of [5,7,11,13,-1,1])for(let z of [-10,-7,-4,-1,2]){
  if(list.some(a=>a.x===x&&a.z===z))continue
  if(x===7&&z===-1){add('hydrangea',x,z);continue}
  if(x===7&&z===-4){add('gingko',x,z);continue}
  add(['jacaranda','redmaple','hydrangea','gingko','willow','sunflowers'][(z+10)/3],x,z)
 }
 for(let [j,id] of ['icecream','toys','bakery','sweets','books','pizzeria'].entries()){
  add(id,8,1-2*j,3)
  add(['florist','fruit','tea','boutique','bikes','musicshop'][j],3,1-2*j,1)
  add(id,14,1-2*j,3);add(['books','icecream','tea','fruit','toys','surf'][j],-3,1-2*j,1)
 }
 for(let x of [1,3,8,13]){
  add('glowbrook',x,4)
  add('cocopair',x,6)
  if(x!==8)add('lavender',x,7)
 }
 for(let i=0;i<6;i++)add('wisteria',2,-9+i*2,1)
 for(let i=0;i<6;i++)add('lavender',10,-9+i*2,1)
 for(let x of [5,7,11]){
  add(x===5?'gaslamp':x===7?'palacelamp':'moonlamp',x,4)
  add('sunflowers',x,5)
 }
 for(let x of [0,6,12]){
  if(x===6)add('willow',x+1,6)
  add('seaglass',x,7)
 }
 return {day:1,hour:22,minute:0,light:'fixed',name:'星光花街',list,sound:false,view:{x:6,z:1,angle:.5,pitch:.70,span:8.2}}
}
