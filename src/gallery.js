import {Box3} from 'three'
import {art} from './art.js'
import {look,draw,dirty,frame,camera,setLighting,soft} from './render.js'
import {defs,cats,sync,placedModels,board,animate} from './world.js'
import {daylight} from './time.js'
import {animateSurprise,clearSurprise,surprise} from './surprises.js'
import catalog from 'new-catalog'

const $=selector=>document.querySelector(selector)
const dialog=$('dialog'),canvas=$('#game')
$('#crest').innerHTML=art('home')
if(location.protocol==='file:')$('header a').hidden=true
const all=Object.keys(catalog)
let category='all',shown,index=0,current,drag=null,night=false,zoom=1,height=1,span=6
const filters={all:'全部',home:'住宅',shop:'商业',civic:'公共',landmark:'地标',motion:'有动画'}
$('.tools').innerHTML=Object.keys(filters).map(k=>'<button data-category="'+k+'">'+filters[k]+'</button>').join('')
function fill(){
 for(let b of $('.tools').children)b.setAttribute('aria-pressed',String(b.dataset.category===category))
 const s=$('input').value.trim()
 shown=all.filter(id=>(category==='all'||category===defs[id].cat||category==='motion'&&catalog[id].animated)&&defs[id].name.includes(s))
 $('#list').innerHTML=shown.map((id,i)=>{
  const o=defs[id]
  return '<button class="card" data-i="'+i+'">'+(catalog[id].animated?'<span class="tag">动态</span>':'')+'<img alt="" src="'+catalog[id].pic+'"><b>'+o.name+'</b><small>'+cats[o.cat]+' · '+o.w+' × '+o.d+'</small></button>'
 }).join('')
 $('#empty').hidden=shown.length>0
}
$('.tools').onclick=e=>{if(e.target.dataset.category){category=e.target.dataset.category;fill()}}
$('input').oninput=fill
$('#list').onclick=e=>{const el=e.target.closest('.card');if(el)view(+el.dataset.i)}
fill()
function fit(){
 if(!dialog.open)return
 const o=defs[current.id],radius=Math.hypot(o.w,o.d)
 span=Math.max((height*.88+radius*.51)*1.32,radius*1.22*innerHeight/innerWidth)
 look.span=span*zoom
 frame(camera,look.span,innerWidth,innerHeight,0,height*.407,0,look.angle,look.pitch)
 dirty()
}
function view(i){
 if(!shown.length)return
 clearSurprise()
 index=(i+shown.length)%shown.length
 const id=shown[index],o=defs[id]
 current={id,x:(1-o.w)/2,z:(1-o.d)/2,r:0}
 sync([current],board([current]))
 let bounds=new Box3().setFromObject(placedModels.get(current),true)
 for(const root of placedModels.get(current).userData.dyn)bounds.expandByObject(root,true)
 height=bounds.max.y
 if(!dialog.open)dialog.showModal()
 $('#caption strong').textContent=o.name
 $('#modelinfo').textContent=o.w+' × '+o.d+'  ·  拖动旋转  ·  '+(index+1)+' / '+shown.length
 $('#previous').hidden=$('#next').hidden=shown.length===1
 zoom=1;Object.assign(look,{x:0,z:0,angle:.583,pitch:.552})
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
dialog.onclose=()=>{clearSurprise();drag=null;fade=null;values=daylight(night?1320:540);sync([],new Map())}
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
 if(drag&&!drag.move)surprise(current.id,placedModels.get(current),()=>{})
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
 animate(time,dt);animateSurprise(dt);draw()
}
requestAnimationFrame(tick)
