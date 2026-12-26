import {takeoff,flightIcon} from './flight.js'
import * as T from 'three'
import {ground,moving,look,streetCamera,streetPoint,streetScreen} from './render.js'
import {coast,water} from './terrain.js'
import {key,defs,size} from './world.js'
import {$,ic,btn} from './ui.js'
import {closeClock} from './time.js'

const clamp=(n,a,b)=>Math.max(a,Math.min(n,b))
const directions=[[0,-1],[1,0],[0,1],[-1,0]]
const angleTo=(a,b)=>Math.atan2(a.x-b.x,a.z-b.z)
const yawDiff=a=>Math.atan2(Math.sin(a),Math.cos(a))
const icon=`<svg viewBox="0 0 64 76" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">
 <ellipse cx="32" cy="70" rx="19" ry="4" fill="#9f591c" opacity=".22"/>
 <g stroke="#663f27" stroke-width="2.4">
 <path fill="#99502d" d="M20 59H30V70H14Q10 63 20 62ZM44 59H34V70H50Q54 63 44 62Z"/>
 <path fill="#ffc582" d="M20 38Q14 37 11 48L9 54Q10 61 17 56L23 45M44 38Q50 37 53 48L55 54Q54 61 47 56L41 45"/>
 <path fill="#f77625" d="M20 35H44L53 46 45 50 42 45 22 46 19 50 11 46Z"/>
 <path fill="#228cca" d="M19 43H23V37H27V44H37V37H41V43H45L44 62H34L32 55 30 62H20Z"/>
 <path fill="#84defa" stroke="#0f679a" d="M27 46H37V52Q32 55 27 52Z"/>
 <path fill="#ffca83" d="M11 22Q2 22 7 32L12 33Q15 44 32 44Q50 44 52 33Q59 33 59 27Q58 22 53 22L50 12H14Z"/>
 <path fill="#854b26" d="M11 20L13 29 19 21H46L51 29 54 20Z"/>
 <path fill="#ffb30e" d="M12 17Q13 4 32 4T52 17Q60 16 60 21Q60 25 32 25Q4 25 4 21Q4 16 12 17Z"/>
 <path d="M25 13L26 4Q32 1 38 4L39 13" fill="#ffe841"/>
 <path d="M10 19Q33 16 53 19M17 13L20 10" stroke="#fff7a4" fill="none" stroke-width="3"/>
 <path d="M22 28V31M42 28V31" stroke-width="3.6" stroke="#4b2818"/>
 <path d="M29 35Q32 38 36 35" fill="none"/>
 <path d="M17 34H20M44 34H47" stroke="#f18e58" stroke-width="3"/>
 </g></svg>`

export function installWalk({canvas,getTown,getBoard,prepare,say,openRoads}){
 const walker=document.createElement('button')
 walker.id='walker';walker.className='round';walker.title='拖到道路上进入街景'
 walker.setAttribute('aria-label','街景 · 拖动小人到道路')
 walker.innerHTML=icon+'<b>街景</b>'
 const flyer=document.createElement('button')
 flyer.id='flyer';flyer.className='round';flyer.title='祖国人模式'
 flyer.setAttribute('aria-label','祖国人模式');flyer.innerHTML=flightIcon
 $('.right').prepend(flyer,walker)
 let flight=null
 const controls=document.createElement('section');controls.id='walking'
 controls.innerHTML=`
  ${btn('returnMap',ic('ChevronLeft',21,3.4)+'退出街景','退出街景','cream map-return')}
  <div id="walkmap" class="cream"><canvas id="minimap" width="348" height="260" aria-label="附近的道路，点击可沿路前往" title="点选地图上的道路，沿路前往"></canvas><span id="streetLabel"></span></div>
  <div id="walkkeys">${[['w',0,'前进'],['left',-90,'左转'],['s',180,'后退'],['right',90,'右转']].map(([move,angle,name])=>`<button class="round" data-move="${move}" title="${name}" aria-label="${name}"><span style="transform:rotate(${angle}deg)">${ic('ChevronRight',26,3.4)}</span></button>`).join('')}</div>
  <div id="flightKeys">
   <button class="round" data-move="rise" aria-label="上升" title="上升 · 空格">${ic('ChevronRight',22)}上升</button>
   <button class="round" data-move="sink" aria-label="下降" title="下降 · C">${ic('ChevronRight',22)}下降</button>
   <button class="round" data-move="shift" title="按住加速 · Shift">加速</button>
  </div>
  <div id="streetArrows"></div>
 `
 $('#hud').append(controls)
 const dragger=document.createElement('div')
 dragger.id='dropPerson';dragger.innerHTML=icon;dragger.hidden=true;$('#ui').append(dragger)
 const banner=document.createElement('div')
 banner.id='pickRoad';banner.innerHTML='把小人放到蓝色道路上'+btn('cancelWalk',ic('X',17),'取消街景选点','close')
 banner.hidden=true;$('#hud').append(banner)
 const view={x:0,z:0,yaw:0,pitch:.105,fov:70}
 const pressed=new Set(),touchKeys=new Map(),touches=new Map()
 const road=(x,z)=>{
  const p=getBoard().get(key(x,z));return p&&defs[p.id].cat==='road'?p:null
 }
 const here=()=>road(Math.round(view.x),Math.round(view.z))
 const adjacent=p=>p?directions.map(([x,z])=>road(p.x+x,p.z+z)).filter(Boolean):[]
 let picking=false,active=false,pin=null,drag=null,lookDrag=null,travel=[],roadMesh=null,oldIndicators='',turned=false
 const patch=new T.PlaneGeometry(.96,.96).rotateX(-Math.PI/2)
 const paint=new T.MeshBasicMaterial({color:0x009cfc,transparent:true,opacity:.66,depthTest:false,depthWrite:false})
 const target=new T.Mesh(new T.RingGeometry(.32,.45,36).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0xffed5b,transparent:true,opacity:1,depthTest:false,depthWrite:false}))
 target.renderOrder=21
 function begin(){
  prepare()
  const roads=getTown().list.filter(p=>defs[p.id].cat==='road')
  if(!roads.length){say('先铺一段道路，再把小人拖到路上',2300);openRoads();return false}
  picking=true;document.body.classList.add('picking')
  banner.hidden=false;walker.setAttribute('aria-pressed','true')
  roadMesh=new T.InstancedMesh(patch,paint,roads.length)
  const mat=new T.Matrix4()
  roads.forEach((p,i)=>roadMesh.setMatrixAt(i,mat.makeTranslation(p.x,.05,p.z)))
  roadMesh.renderOrder=20;moving.add(roadMesh,target);target.visible=false
  return true
 }
 function cancel(){
  if(!picking)return
  picking=false;pin=null;drag=null;document.body.classList.remove('picking')
  dragger.hidden=banner.hidden=true;walker.setAttribute('aria-pressed','false')
  roadMesh?.removeFromParent();roadMesh?.dispose();roadMesh=null;target.removeFromParent()
 }
 function hover(x,y){
  const p=ground(x,y,.05)
  dragger.hidden=false;dragger.style.transform='translate('+x+'px,'+y+'px)'
  const tx=Math.round(p.x),tz=Math.round(p.z)
  pin=road(tx,tz)
  if(!pin){
   let closest=.67
   for(const [dx,dz] of directions){
    const q=road(tx+dx,tz+dz)
    if(!q)continue
    const d=Math.hypot(q.x-p.x,q.z-p.z)
    if(d<closest){pin=q;closest=d}
   }
  }
  dragger.classList.toggle('valid',!!pin)
  target.visible=!!pin
  if(pin)target.position.set(pin.x,.055,pin.z)
 }
 const back=controls.querySelector('.map-return')
 const walkBack=back.innerHTML
 const map=$('#minimap'),ctx=map.getContext('2d')
 const mapHint=map.title,mapLabel=map.getAttribute('aria-label')
 flyer.onclick=()=>{
  cancel();prepare();releaseAll()
  flight=takeoff(view,look)
  active=true
  document.body.classList.add('walking','flying')
  back.innerHTML=ic('ChevronLeft',21,3.4)+'退出飞行'
  back.setAttribute('aria-label','退出飞行');back.title='退出飞行'
  map.title='点击飞往目标位置';map.setAttribute('aria-label',map.title)
  arrows.replaceChildren()
  refresh()
  say(matchMedia('(pointer: coarse)').matches?'拖动环顾 · 长按升降 · 点小地图飞往目的地':'WASD 飞行 · 空格上升 · C 下降 · Shift 加速 · 拖动环顾',3800)
 }
 function enter(p){
  cancel();closeClock()
  if(!p)return
  // Face the longest street, breaking ties in favor of the current map bearing.
  let face=look.angle,score=-Infinity
  for(const [dx,dz] of directions){
   let n=0
   while(road(p.x+dx*(n+1),p.z+dz*(n+1)))n++
   if(!n)continue
   const yaw=Math.atan2(-dx,-dz),val=Math.min(8,n)+.34*Math.cos(look.angle-yaw)
   if(val>score){face=yaw;score=val}
  }
  active=true;travel=[];turned=false;oldIndicators=''
  document.body.classList.add('walking')
  Object.assign(view,{x:p.x,z:p.z,yaw:face,pitch:.106,fov:innerWidth<innerHeight?83:69})
  refresh()
  say(matchMedia('(pointer: coarse)').matches?'拖动画面环顾，点箭头沿街走':'拖动环顾 · 点路面或用 WASD 行走 · Esc 返回',2600)
 }
 function exit(){
  if(!active)return
  closeClock();releaseAll();active=false;document.body.classList.remove('walking','flying')
  if(flight){
   flight=null;delete view.y
   back.innerHTML=walkBack;back.title='退出街景';back.setAttribute('aria-label',back.title)
   map.title=mapHint;map.setAttribute('aria-label',mapLabel)
  }
  $('#toast').hidden=true;streetCamera(null)
 }
 function endDrop(x,y){
  hover(x,y)
  if(pin)enter(pin)
  else{cancel();say('请选择一格道路或桥面')}
 }
 function buttonDown(e){
  if(e.button!==0)return
  e.preventDefault()
  const was=picking
  if(!picking&&!begin())return
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false,was}
  walker.setPointerCapture(e.pointerId)
 }
 walker.onpointerdown=buttonDown
 walker.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId)return
  if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>5)drag.moved=true
  if(drag.moved)hover(e.clientX,e.clientY)
 }
 walker.onpointerup=e=>{
  if(!drag||drag.id!==e.pointerId)return
  const {moved,was}=drag;drag=null
  if(moved)endDrop(e.clientX,e.clientY)
  else if(was)cancel()
 }
 walker.onpointercancel=cancel
 walker.onclick=e=>{e.stopPropagation();if(e.detail===0&&e.pointerType!=='touch'&&!e.pointerType){if(picking)cancel();else begin()}}
 banner.querySelector('button').onclick=cancel
 controls.querySelector('.map-return').onclick=exit
 function plan(p){
  if(!p)return
  const a=here()
  if(!a)return
  if(p===a){travel=[];drawMap();guides();return}
  const queue=[a],parent=new Map([[a,null]])
  for(let i=0;i<queue.length&&!parent.has(p);i++){
   for(let b of adjacent(queue[i]))if(!parent.has(b)){queue.push(b);parent.set(b,queue[i])}
  }
  if(!parent.has(p)){say('两段路还没有连通');return}
  const path=[]
  for(let b=p;b!==a;b=parent.get(b))path.push(b)
  if(Math.hypot(a.x-view.x,a.z-view.z)>.07)path.push(a)
  travel=path.reverse();drawMap();guides()
 }
 const arrows=$('#streetArrows')
 function guides(){
  if(flight){
   const text='高度 '+view.y.toFixed(1)+' 格'
   if($('#streetLabel').textContent!==text)$('#streetLabel').textContent=text
   return
  }
  const p=here()
  if(!p)return
  const id=key(p.x,p.z)
  if(oldIndicators!==id){
   oldIndicators=id;arrows.replaceChildren()
   $('#streetLabel').textContent=(water(p.x,p.z)?'桥面':defs[p.id].name)+'  ·  '+p.x+', '+p.z
   for(const r of adjacent(p)){
    const button=document.createElement('button')
    button.innerHTML=ic('ChevronRight',28,3.8)
    button.className='step';button.setAttribute('aria-label','沿道路前进')
    button.destination=r;button.onclick=()=>plan(r)
    arrows.append(button)
   }
  }
  for(const b of arrows.children){
   const r=b.destination,screen=streetScreen(r.x,r.z)
   b.hidden=!screen||travel.length>0||!!lookDrag
   if(!b.hidden){
    b.style.left=screen[0]+'px';b.style.top=screen[1]+'px'
    b.firstChild.style.transform='rotate('+(-Math.PI/2-yawDiff(angleTo(view,r)-view.yaw))+'rad)'
   }
  }
 }
 const scale=25,airScale=5
 // Bake a cartographic view of the very same coastline once, at ten samples per tile.
 let coastMap
 function prepareMap(){
  coastMap=document.createElement('canvas')
  coastMap.width=coastMap.height=640
  const c=coastMap.getContext('2d'),im=c.createImageData(640,640)
  const palette=[[85,175,221],[96,208,216],[250,224,153],[176,213,136]]
  for(let i=0;i<640*640;i++){
   const dist=coast((i%640-320)/10,(Math.floor(i/640)-320)/10)
   const col=palette[dist<-.6?0:dist<.04?1:dist<.31?2:3]
   im.data[4*i]=col[0];im.data[4*i+1]=col[1];im.data[4*i+2]=col[2];im.data[4*i+3]=255
  }
  c.putImageData(im,0,0)
 }
 map.onclick=e=>{
  const rect=map.getBoundingClientRect()
  if(flight){
   flight.go(((e.clientX-rect.left)/rect.width-.5)*map.width/airScale,((e.clientY-rect.top)/rect.height-.5)*map.height/airScale-5)
   return
  }
  const x=Math.round(view.x+((e.clientX-rect.left)/rect.width-.5)*map.width/scale)
  const z=Math.round(view.z+((e.clientY-rect.top)/rect.height-.5)*map.height/scale)
  const goal=road(x,z)
  if(goal)plan(goal)
  else say('点选小地图上的道路，沿路前往')
 }
 function drawMap(){
  ctx.save();ctx.translate(174,130);ctx.scale(flight?airScale:scale,flight?airScale:scale)
  if(!coastMap)prepareMap()
  if(flight){
   ctx.fillStyle='#55afdd';ctx.fillRect(-35,-26,70,52)
   ctx.translate(0,5)
  }else ctx.translate(-view.x,-view.z)
  ctx.drawImage(coastMap,-32,-32,64,64)
  for(const p of getTown().list){
   if(!flight&&(Math.abs(p.x-view.x)>11||Math.abs(p.z-view.z)>10))continue
   const d=defs[p.id],[w,h]=size(d,p.r)
   ctx.fillStyle={road:'#fffaf0',home:'#ef9468',civic:'#65a5cd',green:'#50a866',landmark:'#ac87ca',crossover:'#e36aaa',shop:'#efb44e'}[d.cat]
   const g=d.cat==='road'?-.021:.06
   ctx.fillRect(p.x-.5+g,p.z-.5+g,w-2*g,h-2*g)
  }
  if(travel.length){
   ctx.beginPath();ctx.moveTo(view.x,view.z)
   for(const q of travel)ctx.lineTo(q.x,q.z)
   ctx.lineWidth=.28;ctx.strokeStyle='#0f9aea';ctx.lineJoin='round';ctx.lineCap='round';ctx.stroke()
   const dest=travel[travel.length-1]
   ctx.beginPath();ctx.arc(dest.x,dest.z,.36,0,Math.PI*2);ctx.fillStyle='#f26334';ctx.fill()
  }
  if(flight?.target){
   const {x,z}=flight.target
   ctx.beginPath();ctx.arc(x,z,1.4,0,Math.PI*2);ctx.fillStyle='#de3542';ctx.fill()
  }
  ctx.translate(view.x,view.z);ctx.rotate(-view.yaw)
  if(flight)ctx.scale(4,4)
  ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,2.1,-2.24,-.9);ctx.fillStyle='#1185d75a';ctx.fill()
  ctx.beginPath();ctx.moveTo(0,-.64);ctx.lineTo(.45,.4);ctx.lineTo(0,.21);ctx.lineTo(-.45,.4);ctx.closePath()
  ctx.fillStyle='#1787cb';ctx.fill();ctx.strokeStyle='white';ctx.lineWidth=.12;ctx.stroke();ctx.restore()
 }
 function refresh(interacting=false){
  view.pitch=clamp(view.pitch,flight?-Math.PI/2:-1.29,1.43)
  streetCamera(view,interacting);drawMap();guides()
 }
 function move(dx,dz){
  // Keep the eye on connected roads, allowing a little room on either sidewalk.
  function pass(x,z){
   for(const a of [-.075,.075])for(const b of [-.075,.075])if(!road(Math.round(x+a),Math.round(z+b)))return false
   return true
  }
  const n=Math.ceil(Math.max(Math.abs(dx),Math.abs(dz))/.13)
  for(let i=0;i<n;i++){
   if(pass(view.x+dx/n,view.z))view.x+=dx/n
   if(pass(view.x,view.z+dz/n))view.z+=dz/n
  }
 }
 function walk(dt){
  if(!active)return
  const held=k=>pressed.has(k)||[...touchKeys.values()].includes(k)
  if(flight){
   if(flight.tick(dt,held))refresh(true)
   return
  }
  const forward=+held('w')-held('s'),side=+held('d')-held('a'),turn=+held('left')-held('right')
  const step=Math.min(dt,.24)
  if(forward||side||turn){
   travel=[]
   view.yaw+=turn*step*1.93
   const dist=step*(held('shift')?2.1:1.09)/Math.max(1,Math.hypot(forward,side))
   const c=Math.cos(view.yaw),s=Math.sin(view.yaw)
   move((side*c-forward*s)*dist,(-forward*c-side*s)*dist)
   refresh(true)
  }else if(travel.length){
   const target=travel[0],dx=target.x-view.x,dz=target.z-view.z
   const d=Math.hypot(dx,dz),fraction=Math.min(1,step*1.62/Math.max(d,.001))
   if(d>.13){
    const amount=yawDiff(angleTo(view,target)-view.yaw)
    view.yaw+=amount*(1-Math.exp(-step*6))
   }
   view.x+=dx*fraction;view.z+=dz*fraction
   if(fraction===1)travel.shift()
   refresh(true)
  }
 }
 function releaseAll(){flight?.stop();pressed.clear();touchKeys.clear();touches.clear();lookDrag=null;travel=[];if(active){drawMap();guides()}}
 function pointer(e){
  const x=e.clientX,y=e.clientY
  if(picking){
   e.preventDefault();e.stopImmediatePropagation()
   if(e.type==='pointerdown'&&e.button===2){cancel();return}
   if(e.type==='pointerup')endDrop(x,y)
   else if(e.type==='pointercancel')cancel()
   else hover(x,y)
   return
  }
  if(!active)return
  e.preventDefault();e.stopImmediatePropagation()
  if(e.type==='pointerdown'){
   closeClock()
   if(travel.length){travel=[];drawMap()}
   canvas.setPointerCapture(e.pointerId);touches.set(e.pointerId,{x,y});travel=[]
   lookDrag={x,y,id:e.pointerId,turned:false};turned=false
   if(touches.size===2)lookDrag.distance=spread()
  }else if(e.type==='pointermove'&&lookDrag&&touches.has(e.pointerId)){
   touches.set(e.pointerId,{x,y})
   if(touches.size>=2){
    const gap=spread();view.fov=clamp(view.fov*(lookDrag.distance||gap)/gap,43,96)
    lookDrag.distance=gap;turned=true;refresh(true);return
   }
   if(lookDrag.id!==e.pointerId)return
   const dx=x-lookDrag.x,dy=y-lookDrag.y
   if(!turned&&Math.hypot(dx,dy)<4)return
   turned=true
   // Grab the scene: dragging the panorama to the right looks left.
   const sensitivity=view.fov*Math.PI/180/Math.min(innerHeight,innerWidth*1.12)
   view.yaw+=dx*sensitivity*1.22;view.pitch+=dy*sensitivity
   lookDrag.x=x;lookDrag.y=y;refresh(true)
  }else if(e.type==='pointerup'||e.type==='pointercancel'){
   touches.delete(e.pointerId)
   if(!flight&&!touches.size&&lookDrag&&e.type==='pointerup'&&!turned){
    const q=streetPoint(x,y)
    if(q)plan(road(Math.round(q.x),Math.round(q.z)))
   }
   lookDrag=null;guides()
  }
 }
 function spread(){
  const [a,b]=touches.values();return Math.max(3,Math.hypot(a.x-b.x,a.y-b.y))
 }
 for(const type of ['pointerdown','pointermove','pointerup','pointercancel'])canvas.addEventListener(type,pointer,{capture:true})
 canvas.addEventListener('wheel',e=>{
  if(!active)return
  e.stopImmediatePropagation();e.preventDefault()
  if(flight){flight.lift(clamp(-e.deltaY*.018,-4,4));return}
  view.fov=clamp(view.fov+e.deltaY*.035,43,96);refresh(true)
 },{capture:true,passive:false})
 function keyboard(e){
  if(!active&&!picking)return
  if(e.key==='Escape'){
   if(e.type!=='keydown'||e.repeat)return
   if($('#skybox').firstChild||$('#hud').hidden)return
   e.stopImmediatePropagation()
   if(active)exit();else cancel()
   return
  }
  if(picking){if(!['Tab','Enter',' '].includes(e.key))e.stopImmediatePropagation();return}
  if(e.target.type==='range'&&e.type==='keydown'&&!['a','s','d','w','q','e','c',' '].includes(e.key.toLowerCase()))return
  if((e.altKey||e.ctrlKey||e.metaKey)&&e.type==='keydown')return
  let k=e.key.toLowerCase()
  k=({arrowup:'w',arrowdown:'s',arrowleft:'left',arrowright:'right',q:'left',e:'right'})[k]||k
  if(flight){
   if(k===' ')k='rise'
   if(k==='c')k='sink'
  }
  if(!['w','s','a','d','left','right','shift','rise','sink'].includes(k)){
   if(['+','-','=','h','r'].includes(k))e.stopImmediatePropagation()
   return
  }
  e.stopImmediatePropagation();e.preventDefault()
  if(e.type==='keydown')pressed.add(k);else pressed.delete(k)
 }
 window.addEventListener('keydown',keyboard,true)
 window.addEventListener('keyup',keyboard,true)
 window.addEventListener('blur',()=>{releaseAll();cancel()})
 window.addEventListener('resize',()=>{if(active)refresh()})
 controls.querySelectorAll('[data-move]').forEach(button=>{
  button.onpointerdown=e=>{
   e.preventDefault();button.setPointerCapture(e.pointerId)
   touchKeys.set(e.pointerId,button.dataset.move);walk(.065)
  }
  button.onpointerup=button.onpointercancel=button.onlostpointercapture=e=>touchKeys.delete(e.pointerId)
  button.onclick=e=>{if(e.detail===0&&!e.pointerType){touchKeys.set(-1,button.dataset.move);walk(.15);touchKeys.clear()}}
 })
 return {tick:walk,cancel,startAt:(x,z)=>enter(road(x,z)),get active(){return active},get picking(){return picking}}
}
