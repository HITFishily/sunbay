import {Box3,InstancedMesh,InstancedBufferAttribute} from 'three'
import {art} from './art.js'
import {look,draw,dirty,frame,camera,setLighting,soft,merge,moving,meshIcon} from './render.js'
import {groups,cats,sync,placedModels,board,animate} from './world.js'
import {coats,visitor,bodyMaterial} from './people.js'
import {themes} from './crossover/index.js'
import {daylight} from './time.js'
import {animateSurprise,clearSurprise,surprise} from './surprises.js'

const $=selector=>document.querySelector(selector)
const dialog=$('dialog'),canvas=$('#game'),npc=document.body.dataset.kind==='npc'
$('#crest').innerHTML=art('home')
const files={home:['homes','residences'],shop:['shops','boutiques'],civic:['civic','district'],landmark:['landmarks','wonders']}
function building(o){
 const file=o.theme?'crossover/'+o.theme:files[o.cat][o.fresh?1:0]
 return {...o,file,meta:(themes[o.theme]||cats[o.cat])+' · '+o.w+' × '+o.d,pic:'assets/icons/'+o.id+'.webp'}
}
const colors=['珊瑚红','明黄','湖蓝','樱粉','矢车菊蓝','橘色','奶白','葡萄紫','松绿','深蓝']
function person(color,n){
 const cat=n%3===0?'bun':n%3===1?'hat':'short'
 const name=(colors[n]||color)+(n===1?'气球小朋友':{bun:'丸子头',hat:'草帽客',short:'短发客'}[cat])
 const base=visitor(n,merge)
 const pic=meshIcon(base)
 const mesh=new InstancedMesh(base.geometry,bodyMaterial(base.material),1)
 mesh.frustumCulled=false
 mesh.geometry.setAttribute('gait',new InstancedBufferAttribute(new Float32Array(1),1))
 return {id:'visitor_'+n,name,cat,meta:'外观 '+n+' · '+color,file:'people',mesh,pic}
}
const filters=npc?{all:'全部',bun:'丸子头',hat:'草帽',short:'短发'}:{all:'全部',home:'住宅',shop:'商业',civic:'公共',landmark:'地标',crossover:'联动'}
const all=npc?coats.map(person):Object.keys(filters).slice(1).flatMap(k=>groups[k].map(building))
let category='all',shown,index=0,current,drag=null,night=false,zoom=1,height=1,span=6
const theme=$('select')
theme.innerHTML=Object.entries({all:'全部主题',...themes}).map(([key,name])=>'<option value="'+key+'">'+name+'</option>').join('')
$('.tools').innerHTML=Object.keys(filters).map(k=>'<button data-category="'+k+'">'+filters[k]+'</button>').join('')
function fill(){
 for(let b of $('.tools').children)b.setAttribute('aria-pressed',String(b.dataset.category===category))
 theme.hidden=category!=='crossover'
 const s=$('input').value.trim().toLowerCase()
 shown=all.filter(o=>(category==='all'||category===o.cat)&&(theme.hidden||theme.value==='all'||theme.value===o.theme)&&
  [o.name,o.id,o.meta,o.file].join(' ').toLowerCase().includes(s))
 $('#export').disabled=!shown.length
 $('#count').textContent=shown.length+' / '+all.length
 $('#list').innerHTML=shown.map((o,i)=>
  `<button class="card" data-i="${i}"><img loading="lazy" alt="" src="${o.pic}"><b>${o.name}</b><small>${o.meta}</small><code>${o.id}</code></button>`).join('')
 $('#empty').hidden=shown.length>0
}
$('#export').onclick=()=>{
 const rows=[['ID','名称','分类','属性','源码'],...shown.map(o=>[o.id,o.name,filters[o.cat],o.meta,'src/'+o.file+'.js'])]
 const csv=rows.map(row=>row.map(v=>'"'+v.replaceAll('"','""')+'"').join(',')).join('\r\n')
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob(['\ufeff',csv],{type:'text/csv;charset=utf-8'}))
 a.download=(npc?'NPC':'建筑')+'清单.csv'
 a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
theme.onchange=fill
$('.tools').onclick=e=>{if(e.target.dataset.category){category=e.target.dataset.category;fill()}}
$('input').oninput=fill
$('#list').onclick=e=>{const el=e.target.closest('.card');if(el)view(+el.dataset.i)}
fill()
function fit(){
 if(!dialog.open)return
 const o=shown[index],radius=npc?height*.64:Math.hypot(o.w,o.d)
 span=Math.max((height*.88+radius*.51)*1.32,radius*1.22*innerHeight/innerWidth)
 look.span=span*zoom
 frame(camera,look.span,innerWidth,innerHeight,0,height*.407,0,look.angle,look.pitch)
 dirty()
}
function view(i){
 if(!shown.length)return
 clearSurprise()
 index=(i+shown.length)%shown.length
 const o=shown[index]
 let triangles=0
 const bounds=new Box3()
 function measure(root){
  bounds.expandByObject(root,true)
  root.traverse(m=>{if(m.isMesh)triangles+=(m.geometry.index?.count??m.geometry.attributes.position.count)/3})
 }
 if(npc){
  current?.removeFromParent()
  current=o.mesh
  moving.add(current)
  measure(current)
 }else{
  current={id:o.id,x:(1-o.w)/2,z:(1-o.d)/2,r:0}
  sync([current],board([current]))
  const model=placedModels.get(current)
  measure(model)
  for(const root of model.userData.dyn)measure(root)
 }
 height=bounds.max.y
 $('#asset span').textContent=o.id
 $('#copy').textContent='复制 ID'
 $('#copy').onclick=async()=>{
  try{await navigator.clipboard.writeText(o.id);$('#copy').textContent='已复制'}
  catch{window.getSelection().selectAllChildren($('#asset span'));$('#copy').textContent='已选中'}
 }
 if(!dialog.open)dialog.showModal()
 $('#caption strong').textContent=o.name
 $('#modelinfo').textContent=o.meta+' · '+triangles.toLocaleString()+' 三角面 · '+(index+1)+' / '+shown.length+' · src/'+o.file+'.js'
 $('#previous').hidden=$('#next').hidden=shown.length===1
 zoom=1;Object.assign(look,{x:0,z:0,angle:npc?.31:.583,pitch:npc?.19:.552})
 setLighting(values);fit()
}
$('#next').onclick=()=>view(index+1)
$('#previous').onclick=()=>view(index-1)
$('#light').onclick=()=>{
 night=!night;$('#light').textContent=night?'切换日景':'切换夜景'
 fade={from:values,to:daylight(night?1320:540),t:0}
}
let values=daylight(540),fade=null
$('#back').onclick=()=>dialog.close()
dialog.onclose=()=>{clearSurprise();drag=null;fade=null;values=daylight(night?1320:540);if(npc)current.removeFromParent();else sync([],new Map())}
window.addEventListener('resize',fit)
window.addEventListener('keydown',e=>{
 if(!dialog.open)return
 if(e.key==='ArrowLeft')view(index-1)
 if(e.key==='ArrowRight')view(index+1)
})
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,a:look.angle,p:look.pitch,move:false}}
canvas.onpointermove=e=>{
 if(!drag)return
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y
 if(!drag.move&&Math.hypot(dx,dy)<4)return
 drag.move=true;look.angle=drag.a-dx*.011;look.pitch=Math.max(.085,Math.min(1.49,drag.p+dy*.008));fit()
}
canvas.onpointerup=e=>{
 if(!npc&&drag&&!drag.move)surprise(current.id,placedModels.get(current),()=>{})
 drag=null
}
canvas.onpointercancel=()=>drag=null
canvas.onwheel=e=>{e.preventDefault();zoom=Math.max(.55,Math.min(1.45,zoom*Math.exp(e.deltaY*.001)));fit()}
let last=0,time=0
function tick(now){
 requestAnimationFrame(tick)
 if(!dialog.open||now-last<(soft?55:15))return
 const dt=Math.min(.18,(now-last)/1000)
 last=now;time+=dt
 if(fade){
  fade.t=Math.min(1,fade.t+dt*.72)
  const u=fade.t*fade.t*(3-2*fade.t)
  values=fade.from.map((v,j)=>v+(fade.to[j]-v)*u);setLighting(values)
  if(fade.t===1)fade=null
 }
 if(npc){
  const gait=current.geometry.attributes.gait
  gait.setX(0,Math.sin(time*6));gait.needsUpdate=true
 }else{animate(time,dt);animateSurprise(dt)}
 draw()
}
requestAnimationFrame(tick)
