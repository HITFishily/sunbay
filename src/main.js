import {storagePrefix,nightTour} from './night.js'
import {surprise,animateSurprise,clearSurprise} from './surprises.js'
import {eachPage,recalled,remember,lastPick} from './catalog.js'
import {installWalk} from './walk.js'
import * as T from 'three'
import {moving,look,adjust,draw,soft,camera,ground,H,model,grid,keepSharp,setDragClarity} from './render.js'
import {start,board,sync,animate,crowdLevel,setCrowdLevel,defs,groups,cats,key,size,placedModels,canPlace} from './world.js'
import {load,validate,version,previousTown,route} from './state.js'
import {initUI,$,btn,ic,num,cross} from './ui.js'
import {clockTime,resetTime,updateClock,selectTime,tickTime,closeClock,clockPanel} from './time.js'
import {themes} from './crossover/index.js'
import pics from './pics.json'
const canvas=$('#game')
import {bindMusic,musicControl,playTheme,showLaunch} from './launch.js'

let launching=!nightTour
let town=load()
const hasSave=!!town
town??=start()
let occ,mode='',cat='',page=0,item=null,rot=0,selected=null,drag=null,touchPoint=null
let photo=false,back=[],forward=[],toastId,safe=true
// Graphics preferences belong to this browser and survive replacing the town.
const crowdKey=storagePrefix+'graphics.pedestrians'
try{setCrowdLevel(Number(localStorage.getItem(crowdKey)??2))}catch{}
const clarityKey=storagePrefix+'graphics.keepSharp'
try{setDragClarity(localStorage.getItem(clarityKey)!=='false')}catch{}
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
const say=(msg,ms=1550)=>{
 let el=$('#toast')
 el.textContent=msg;el.hidden=false;clearTimeout(toastId);toastId=setTimeout(()=>el.hidden=true,ms)
}
let audio
function sound(k=0){
 if(town.sound===false||!window.AudioContext)return
 try{
  audio??=new AudioContext()
  if(audio.state==='suspended')audio.resume()
  for(let [i,hz] of [[520],[590,790,990],[303,216],[784,988,1174,1568],[659,784,988,1175,988,784,880,988],[523,659,784,1047,1175,1047,784,659,523]][k].entries()){
    const o=audio.createOscillator(),v=audio.createGain(),at=audio.currentTime+i*(k>=4?.154:.073)
    o.frequency.value=hz;o.type='sine';v.gain.setValueAtTime(.0001,at);v.gain.exponentialRampToValueAtTime(.042,at+.009);v.gain.exponentialRampToValueAtTime(.0001,at+(k?.24:.113))
    o.connect(v).connect(audio.destination);o.start(at);o.stop(at+.3)
  }
 }catch{}
}
function save(){
 if(launching)return
 town.view={...look}
 try{localStorage.setItem(version,JSON.stringify(town));safe=true}
 catch{if(safe)say('浏览器无法存档，请在设置中导出进度',3200);safe=false}
}
function refresh(){
 occ=board(town.list)
 sync(town.list,occ,mode==='move'?selected:null)
 update();save()
}
function update(){
 $('#townname').textContent=town.name
 updateClock(town)
}
function addHistory(add=[],remove=[]){
 const delta={add,remove}
 apply(delta)
 back.push(delta);if(back.length>70)back.shift();forward=[];historyUI()
}
function apply(delta,undo=false){
 const add=undo?delta.remove:delta.add,remove=new Set(undo?delta.add:delta.remove)
 town.list=town.list.filter(p=>!remove.has(p)).concat(add)
 refresh()
}
function undoAction(isRedo=false){
 let from=isRedo?forward:back,to=isRedo?back:forward
 if(!from.length)return
 let top=from[from.length-1]
 finish()
 apply(top,!isRedo)
 to.push(from.pop());historyUI()
 say(isRedo?'已重做':'已撤销')
}
function historyUI(){
 $('#history').innerHTML=(back.length?btn('undo',ic('Undo2'),'撤销'):'')+(forward.length?btn('redo',ic('Redo2'),'重做'):'')
}
function setFolded(action,folded){
 const toggle=$('[data-act="'+action+'"]')
 const tools=document.getElementById(toggle.getAttribute('aria-controls'))
 tools.inert=folded
 toggle.setAttribute('aria-expanded',String(!folded))
 toggle.title=toggle.ariaLabel=(folded?'展开':'收起')+(action==='dock'?'建造栏':'侧边栏')
}
function changeMode(next='',d=null,p=null){
 if(next&&$('#buildTools').inert)setFolded('dock',false)
 clearSurprise()
 const was=mode==='move'
 mode=next;item=d;selected=p;rot=p?.r||0;touchPoint=null
 cat=d?.cat||(mode==='erase'?'bulldoze':'')
 canvas.classList.toggle('build',['erase','build','move'].includes(mode))
 clearPreview()
 if(was||next==='move')sync(town.list,occ,next==='move'?p:null)
 if(gridOn!==canvas.classList.contains('build')){
  gridOn=!gridOn;grid(+gridOn)
 }
 tray()
}
let gridOn=false
function finish(){
 closeClock()
 changeMode()
 $('#modal').innerHTML=''
}
const isRoad=()=>item?.cat==='road'
const lampList=groups.green.filter(o=>o.lamp)
const filterKey=storagePrefix+'catalog.onlyLamps'
let pageMenu=false,onlyLamps=false
try{onlyLamps=localStorage.getItem(filterKey)==='true'}catch{}
const themeKey=storagePrefix+'catalog.crossover'
const themeLists={all:groups.crossover}
for(const key of Object.keys(themes))themeLists[key]=groups.crossover.filter(o=>o.theme===key)
let theme='all'
try{
 const saved=localStorage.getItem(themeKey)
 if(Object.hasOwn(themeLists,saved))theme=saved
}catch{}
function shelfKey(){
 if(cat==='crossover')return 'crossover.'+theme
 return cat==='green'&&onlyLamps?'lamps':cat
}
function shelf(){
 if(cat==='crossover')return themeLists[theme]
 return shelfKey()==='lamps'?lampList:groups[cat]
}
function themeTabs(){
 const buttons=Object.entries({all:'全部',...themes}).map(([key,name])=>
  `<button data-act="theme-${key}" aria-pressed="${theme===key}">${name}</button>`)
 return '<div class="themes" role="group" aria-label="联动主题">'+buttons.join('')+'</div>'
}
function open(catName){
 changeMode('shop')
 cat=catName;pageMenu=false;page=recalled(shelfKey(),shelf())
 tray()
}
function jump(index){
 const list=shelf(),n=eachPage(shelfKey()),max=Math.ceil(list.length/n)
 page=(index+max)%max
 remember(shelfKey(),list[page*n])
 pageMenu=false
 tray()
}
function tray(){
 const el=$('#tray')
 for(let b of document.querySelectorAll('.category'))b.classList.toggle('active',b.dataset.act===cat)
 if(mode==='shop'&&cat){
  let list=shelf(),n=eachPage(shelfKey()),max=Math.ceil(list.length/n)
  page=clamp(page,0,max-1)
  let pages=Array.from({length:n},(_,i)=>list[page*n+i])
  if(list.length<n)pages=pages.slice(0,list.length)
  const byLamp=shelfKey()==='lamps'
  const lampButton=cat==='green'?btn('lamps',byLamp?'全部绿化':ic('Lightbulb',15)+'路灯 '+lampList.length,byLamp?'查看全部绿化':'只看路灯','lamps-btn'):''
  const pageCount=max>1?btn('pages',(page+1)+' / '+max,'选择页码','count'):'<span class="count"></span>'
  const pageList=pageMenu?'<div class="sheetpages">'+Array.from({length:max},(_,i)=>btn('sheet-'+i,(i+1),'第 '+(i+1)+' 页',i===page?'active':'')).join('')+'</div>':''
  let cards=pages.map(o=>o?`<button class="pick${o.id===lastPick(shelfKey())?' recent':''}" data-act="pick-${o.id}" title="${o.name} · ${o.w}×${o.d}"><img draggable="false" alt="" src="${pics[o.id]}"><small class="footprint">${o.w}×${o.d}</small><b>${o.name}</b></button>`:'<div></div>').join('')
  let prev=btn('prev',ic('ChevronLeft',28,3),'上一页','pagebtn')
  let next=btn('next',ic('ChevronRight',28,3),'下一页','pagebtn')
  el.innerHTML=`<div class="tray"><div class="heading">${byLamp?'路灯':cats[cat]}<small>共 ${list.length} 种</small>${lampButton}${cat==='crossover'?themeTabs():''}${pageCount}${cross}</div>${pageList}<div class="picker" ${pageMenu?'hidden':''}>${max>1?prev:''}<div class="page">${cards}</div>${max>1?next:''}</div></div>`
 }else if(mode==='erase'){
  el.innerHTML='<div class="tabrow"><div class="label"><b>拆除模式</b><span>点击建筑、道路或绿化即可移除</span></div>'+btn('done','完成','退出拆除','primary')+'</div>'
 }else if(item){
  const o=item, [w,d]=size(o,rot)
  let f=mode==='inspect',mv=mode==='move'
  const desc=f?(themes[o.theme]||cats[o.cat])+' · '+w+'×'+d:mv?'选择新位置 · '+w+'×'+d:isRoad()?'按住拖动铺路，跨水自动架桥':'选择空地 · '+w+'×'+d
  let spin=!isRoad()?btn('turn',ic('RotateCw',19)+'<em>旋转</em>','旋转 R','action'):''
  let options=f?btn('move',ic('Move',18)+'<em>搬迁</em>','搬迁','action')+btn('delete',ic('Trash2',18)+'<em>拆除</em>','拆除','danger'):''
  let confirm=touchPoint&&(!f&&!isRoad())?btn('solid',ic('Check',20)+'放置','确认放置','primary'):''
  el.innerHTML=`<div class="tabrow"><img src="${pics[o.id]}" alt=""><div class="label"><b>${mv?'搬迁 · ':''}${o.name}</b><span>${desc}</span></div>${spin+options+confirm+cross}</div>`
 }else el.innerHTML=''
}
const previewGroup=new T.Group();moving.add(previewGroup)
const patch=new T.PlaneGeometry(1,1).rotateX(-H)
const outline=new T.EdgesGeometry(patch)
const panels=['#62fd98','#ff6750','#ffe25b'].map((color,i)=>new T.MeshBasicMaterial({color,transparent:true,opacity:i===2?.26:.52,depthTest:false,depthWrite:false}))
const strokes=panels.map(m=>new T.LineBasicMaterial({color:m.color,transparent:true,depthTest:false,depthWrite:false}))
let ghost=null,previewHash=''
const ghostMat=new Map()
function previewMaterial(original){
 if(!ghostMat.has(original)){
  let m=original.clone()
  m.uniforms=original.uniforms
  m.depthTest=true
  m.depthFunc=T.LessEqualDepth
  m.uniforms={...original.uniforms,preview:{value:1}}
  m.vertexShader=m.vertexShader.replace('gl_Position=projectionMatrix*viewMatrix*p;', 'gl_Position=projectionMatrix*viewMatrix*p; gl_Position.z-=.085;')
  m.fragmentShader=m.fragmentShader.replace('gl_FragColor=vec4(c,1.);','gl_FragColor=vec4(mix(c,vec3(.89,1.,.89),.12),1.);')
  ghostMat.set(original,m)
 }
 return ghostMat.get(original)
}
function clearPreview(){
 previewHash='';previewGroup.clear()
}
function tile(p,color){
 let [w,h]=size(defs[p.id],p.r)
 let m=new T.Mesh(patch,panels[color])
 m.position.set(p.x+(w-1)/2,.043,p.z+(h-1)/2)
 m.scale.set(w*.995,1,h*.995);m.renderOrder=6;previewGroup.add(m)
 let wire=new T.LineSegments(outline,strokes[color]);wire.position.copy(m.position);wire.scale.copy(m.scale);wire.renderOrder=7;previewGroup.add(wire)
}
function pickAt(x,y){
 const ray=new T.Raycaster()
 ray.setFromCamera(new T.Vector2(x/innerWidth*2-1,1-y/innerHeight*2),camera)
 const hits=ray.intersectObjects(Array.from(placedModels.values()),false)
 let p=hits[0]?.object.userData.p
 if(!p){
  const a=ground(x,y);p=occ.get(key(Math.round(a.x),Math.round(a.z)))
 }
 return p
}
function pos(x,y){
 const a=ground(x,y),[w,d]=item?size(item,rot):[1,1]
 return {x:Math.round(a.x-(w-1)*.5),z:Math.round(a.z-(d-1)*.5),id:item?.id,r:rot}
}
function paths(p){
 return (drag?.road?route(drag.p,p):[p]).map(({x,z})=>({x,z,r:0,id:item.id}))
}
function showPreview(x,y){
 if(mode==='erase'){
  const p=pickAt(x,y)
  clearPreview()
  if(p)tile(p,1)
  return
 }
 if(!['build','move'].includes(mode))return
 const p=pos(x,y),hash=[p.x,p.z,p.id,p.r,drag?.p.x,drag?.p.z].join('.')
 if(hash===previewHash)return
 clearPreview();previewHash=hash
 if(isRoad()&&mode==='build'){
  for(let u of paths(p))tile(u,canPlace(u,occ)?1:0)
 }else{
  let err=canPlace(p,occ,selected)
  tile(p,err?1:0)
  if(!ghost||ghost.userData.id!==item.id){
   ghost=model(item,isRoad()?5:0);ghost.userData.id=item.id;ghost.traverse(o=>{if(o.isMesh)o.material=previewMaterial(o.material)})
  }
  const [w,h]=size(item,rot)
  ghost.position.set(p.x+(w-1)/2,.08,p.z+(h-1)/2)
  ghost.rotation.y=H*rot
  if(!err)previewGroup.add(ghost)
 }
}
function inspect(p){
 changeMode('inspect',defs[p.id],p)
 tile(p,2)
 surprise(p.id,placedModels.get(p),sound)
}
function remove(p){
 if(!p)return
 if(mode!=='erase')finish()
 addHistory([],[p]);clearPreview();sound(2);say('已拆除 '+defs[p.id].name)
}
function place(x,y){
 let movingNow=mode==='move',p=pos(x,y)
 let add=[],del=[]
 if(isRoad()&&!movingNow){
  for(let u of paths(p)){
   let err=canPlace(u,occ)
   if(err){say(err+'，请换一条路线');return}
   let old=occ.get(key(u.x,u.z))
   if(old?.id===u.id)continue
   if(old)del.push(old)
   add.push(u)
  }
  if(!add.length){say('这里已铺好道路');return}
 }else{
  let err=canPlace(p,occ,selected)
  if(err){say(err);return}
  const prev=occ.get(key(p.x,p.z))
  if(movingNow&&prev&&prev!==selected&&isRoad()){say('这里已有道路');return}
  if(movingNow)del.push(selected)
  add.push(p)
 }
 addHistory(add,del)
 clearPreview();sound(1)
 say((movingNow?'已搬迁 ':isRoad()?'已铺设 '+add.length+' 格':'已建造 ')+item.name)
 if(movingNow)finish()
 else if(touchPoint){touchPoint=null;tray()}
}
function turn(){
 if(!item||isRoad())return
 rot=(rot+1)%4
 if(mode==='inspect'){
  let p={...selected,r:rot},err=canPlace(p,occ,selected)
  if(err){rot=selected.r;say('旋转空间不足，请先搬迁');return}
  addHistory([p],[selected])
  inspect(p);sound(1)
 }else{
  tray();clearPreview()
  if(lastPoint)showPreview(...lastPoint)
 }
}
const action=(a,text,icon,cls='action')=>btn(a,(icon?ic(icon,18):'')+text,text,cls)
const row=(...v)=>'<div class="row">'+v.join('')+'</div>'
const stat=(a,b)=>'<div class="stat"><span>'+a+'</span><b>'+b+'</b></div>'
const note=t=>'<p>'+t+'</p>'
function dialog(title,content){
 $('#modal').innerHTML=`<div class="panel" role="dialog" aria-label="${title}"><div class="heading">${title}${cross}</div>${content}</div>`
}
function loadMenu(){
 dialog('载入存档',
  (hasSave?'<p id="savedTown"></p>'+row(action('continue','继续游戏','Play','primary')):note('当前浏览器还没有自动存档。'))+
  row(action('import','从 JSON 文件载入','Upload','subtle'))+
  (previousTown()?row(action('previous','载入旧版布局','RotateCw','subtle')):''))
 if(hasSave)$('#savedTown').textContent=town.name+' · '+clockTime(town)+' · '+town.list.length+' 个放置项'
}
function settings(){
 dialog('小镇设置',
 (nightTour?'':musicControl())+row(action('help','操作指南','HelpCircle','subtle'),action('audio',town.sound===false?'音效已关':'音效已开',town.sound===false?'VolumeOff':'Volume2','subtle'))+
 (launching?'':row(action('clock','时间与光照','Sun'),action('blank','新建空地','TreePine','subtle')))+
 `<button class="clarity" data-act="clarity" role="switch" aria-checked="${keepSharp}" aria-label="拖动时保持高清" aria-describedby="clarityTip">
   <span>拖动时保持高清<small id="clarityTip">平移、缩放和旋转时保持原画质。若有卡顿，可关闭此项。</small></span>
   <span class="track" aria-hidden="true"><span>开</span><span>关</span></span>
 </button>`+
 `<section class="crowd" role="group" aria-label="动态行人">
   <b>动态行人</b><small id="crowdTip">铺两格相连的道路，行人就会出现。</small>
   <div>${['关闭','稀疏','标准','热闹'].map((label,i)=>'<button aria-pressed="'+(i===crowdLevel)+'" data-act="crowd-'+i+'">'+label+'</button>').join('')}</div>
 </section>`+
 (launching?'':'<hr>'+stat('小镇存档',safe?'已在本机自动保存':'自动保存不可用')+
 row(action('export','导出存档','Download','subtle'),action('import','导入存档','Upload','subtle'))+
 (previousTown()?row(action('previous','载入旧版布局','RotateCw','subtle')):'')+
 note('自动存档只保存在当前浏览器中。更换设备或浏览器前，请先导出存档。')))
}
function help(){
 dialog('操作指南',stat('移动视角','拖动地图 / WASD')+stat('缩放','滚轮 / 双指缩放')+stat('旋转视角','Q、E / 右键拖动')+stat('建筑操作','点击已建造的建筑')+stat('旋转建筑','按 R 或点击旋转')+stat('撤销操作','Ctrl + Z')+stat('取消选择','Esc / 右键')+
 note('点街景上方的红披风进入「祖国人模式」。拖动环顾，WASD 飞行，空格上升、C 下降、Shift 加速。也可以长按屏幕按钮或点击小地图飞往目标。按 Esc 返回。')+note('将右侧小人拖到高亮的道路或桥面上，或先点小人再点道路。进入街景后拖动环顾，点击路面或小地图上的道路自动行走，也可以用 WASD 移动，方向键左右转身。按 Esc 或点下方的「退出街景」返回。')+note('「联动」收录 175 栋主题建筑，点主题名可单独浏览。各分类分别记住上次浏览的页码。点页码可以直接跳页。试着点一下建好的八音盒琴行，听听它的回应。')+note('点击底部分类挑选建筑。绿色区域可以放置，红色区域已被占用或超出陆地。手机上先点选地块，再点「放置」。')+note('行人会沿相连的道路和桥面散步。打开设置可调节人流密度，选择「关闭」可隐藏行人。')+note('在「绿化」里点「路灯」可查看 8 种灯。日落后路灯会逐渐亮起。点侧边栏里的时钟，拖动「路灯亮度」调节夜景。')+note('选择道路后按住拖动，可以一次铺好多格，经过河流会自动建桥。修路时可用右键或双指移动地图。')+row(launching?action('close','返回主菜单','ChevronLeft'):action('settings','返回设置','ChevronLeft')))
}
function download(href,name){
 let a=document.createElement('a');a.download=name;a.href=href;document.body.append(a);a.click();a.remove()
}
function saveAs(text,mime,name){
 const link=URL.createObjectURL(new Blob([text],{type:mime}))
 download(link,name);setTimeout(()=>URL.revokeObjectURL(link),5000)
}
let uploaded=null
function ask(id){
 if(id==='imported'&&launching&&!hasSave){reset(uploaded);return}
 dialog(id==='imported'?'导入小镇':'创建空白小镇',
 note(id==='imported'?'载入选中的存档将覆盖现在的小镇。':'新建空地将清空当前布局。此操作无法撤销。')+note('想保留现在的小镇，可以先导出一份存档。')+
 row(action('export','先导出存档','Download','subtle'),action('confirm-'+id,'确认替换','Check','danger')))
}
function reset(t){
 if(launching){
  launching=false
  $('#launch').remove()
  $('#hud').hidden=false
 }
 uploaded=null
 finish();town=t;back=[];forward=[];historyUI();restoreView();resetTime(town);refresh();say('小镇已准备好')
}
function click(a){
 if(!a)return
 if(walk.picking)walk.cancel()
 if(!['clock','exitClock','time','cycle'].includes(a.split('-')[0])&&$('#skybox').firstChild)closeClock()
 if(launching&&$('#modal').firstChild&&['new','load'].includes(a))return
 if(!nightTour)playTheme()
 if(a!=='audio')sound()
 if(Object.hasOwn(cats,a)){
  if(cat===a&&['shop','erase'].includes(mode)){finish();return}
  if(a==='bulldoze')changeMode('erase')
  else open(a)
  return
 }
 let [cmd,arg]=a.split('-')
 switch(cmd){
  case 'sidebar':setFolded('sidebar',!$('#townTools').inert);break
  case 'dock':
   // Never leave a placement or demolition tool active behind a hidden panel.
   if(mode&&mode!=='shop')finish()
   setFolded('dock',!$('#buildTools').inert)
   break
  case 'close':case 'done':
   if($('#modal').innerHTML){$('#modal').innerHTML='';uploaded=null}else finish()
   break
  case 'pick':remember(shelfKey(),defs[arg],true);changeMode('build',defs[arg]);break
  case 'turn':turn();break
  case 'prev':jump(page-1);break
  case 'next':jump(page+1);break
  case 'theme':
   if(cat!=='crossover'||!Object.hasOwn(themeLists,arg))return
   theme=arg
   try{localStorage.setItem(themeKey,theme)}catch{}
   open('crossover');break
  case 'lamps':
   onlyLamps=!onlyLamps
   try{localStorage.setItem(filterKey,String(onlyLamps))}catch{}
   pageMenu=false;page=recalled(shelfKey(),shelf());tray();break
  case 'pages':pageMenu=!pageMenu;tray();break
  case 'sheet':jump(Number(arg));break
  case 'move':changeMode('move',item,selected);break
  case 'delete':remove(selected);break
  case 'solid':if(touchPoint)place(...touchPoint);break
  case 'undo':undoAction();break
  case 'redo':undoAction(true);break
  case 'origin':center();break
  case 'clock':
   if($('#modal').innerHTML)$('#modal').innerHTML=''
   if(!$('#skybox').firstChild)changeMode()
   clockPanel(town,save);break
  case 'exitClock':closeClock();break
  case 'time':selectTime(town,Number(arg));save();break
  case 'cycle':town.light=arg;updateClock(town);save();break
  case 'new':if(hasSave)ask('blank');else reset(town);break
  case 'load':loadMenu();break
  case 'continue':reset(town);break
  case 'settings':settings();break
  case 'crowd':
   setCrowdLevel(Number(arg))
   document.querySelectorAll('.crowd button').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===crowdLevel)))
   try{localStorage.setItem(crowdKey,String(crowdLevel))}
   catch{say('当前浏览器无法保存行人设置，本次游玩仍然有效')}
   break
  case 'clarity':
   setDragClarity(!keepSharp)
   $('.clarity').setAttribute('aria-checked',String(keepSharp))
   try{localStorage.setItem(clarityKey,String(keepSharp))}
   catch{say('当前浏览器无法保存画质设置，本次游玩仍然有效')}
   break
  case 'town':{
   const counts={road:0,green:0,build:0}
   for(let p of town.list){const c=defs[p.id].cat;counts[c==='road'||c==='green'?c:'build']++}
   dialog('小镇信息',stat('建筑',num(counts.build)+' 栋')+stat('绿化与景观',num(counts.green)+' 处')+stat('道路',num(counts.road)+' 格')+note('小镇名称')+'<input id="name" maxlength="10" aria-label="小镇名称">'+row(action('rename','保存名称','Check','primary')))
   $('#name').value=town.name;$('#name').select();break
  }
  case 'rename':{
   const n=$('#name').value.trim();if(!n){say('请输入小镇名称');return}
   town.name=n;save();update();click('close');break
  }
  case 'audio':town.sound=town.sound===false;sound();save();settings();break
  case 'help':help();break
  case 'photo':finish();photo=true;$('#hud').hidden=true;$('#capture').hidden=false;break
  case 'photoexit':photo=false;$('#hud').hidden=false;$('#capture').hidden=true;break
  case 'shot':draw();download(canvas.toDataURL('image/png'),town.name+'-'+clockTime(town).replace(':','-')+'.png');break
  case 'export':saveAs(JSON.stringify(town),'application/json',town.name+'-存档.json');break
  case 'import':$('#file').click();break
  case 'blank':ask(cmd);break
  case 'previous':
   uploaded=previousTown()
   if(uploaded)ask('imported')
   else say('找不到旧版存档')
   break
  case 'confirm':reset(arg==='imported'?uploaded:{...start(),sound:town.sound});break
 }
}
function restoreView(){
 if(town.view){Object.assign(look,town.view);changedView()}else center()
}
function center(){
 const first=town.list[0]
 const focus=first&&!town.list.some(p=>Math.abs(p.x)<7&&Math.abs(p.z)<7)?first:{x:0,z:0}
 Object.assign(look,{x:focus.x,z:focus.z+.54,angle:.641,pitch:.69,span:innerWidth<innerHeight?Math.min(19,11.8*innerHeight/innerWidth):13.3})
 changedView()
}
function changedView(interacting=false){
 look.x=clamp(look.x,-24,24);look.z=clamp(look.z,-25,13)
 look.span=clamp(look.span,4,39)
 adjust(interacting)
 if(touchPoint){touchPoint=null;tray()}
 if(mode!=='inspect')clearPreview()
}
function zoom(f,x=innerWidth/2,y=innerHeight/2,interacting=false){
 const before=ground(x,y)
 look.span=clamp(look.span*f,4,39);adjust(interacting)
 const after=ground(x,y)
 look.x+=before.x-after.x;look.z+=before.z-after.z;changedView(interacting)
}
function orbit(diff){look.angle+=diff;changedView()}
let lastPoint=null
const pointers=new Map()
let pinch=null,skipUp=false
function pointerDown(e){
 if($('#skybox').firstChild)closeClock()
 if(e.button>2)return
 if(!pointers.size)skipUp=false
 canvas.setPointerCapture(e.pointerId)
 let x=e.clientX,y=e.clientY
 pointers.set(e.pointerId,{x,y})
 if(pointers.size>1){
  drag=null;skipUp=true;pinch=pinchData();return
 }
 const road=e.button===0&&mode==='build'&&isRoad()
 drag={x,y,oldX:x,oldY:y,road,p:pos(x,y),moved:false,button:e.button,mode}
 if(road)showPreview(x,y)
}
function pinchData(){
 let [a,b]=pointers.values()
 return {d:Math.max(3,Math.hypot(a.x-b.x,a.y-b.y)),x:(a.x+b.x)/2,y:(a.y+b.y)/2}
}
function pan(x,y,ox,oy){
 const a=ground(ox,oy),b=ground(x,y)
 look.x+=a.x-b.x;look.z+=a.z-b.z
 changedView(true)
}
function pointerMove(e){
 let x=e.clientX,y=e.clientY
 lastPoint=[x,y]
 if(pointers.has(e.pointerId))pointers.set(e.pointerId,{x,y})
 if(pointers.size>=2){
  let a=pinchData()
  if(pinch){zoom(pinch.d/a.d,a.x,a.y,true);pan(a.x,a.y,pinch.x,pinch.y)}
  pinch=a;return
 }
 if(!drag){if(e.pointerType!=='touch'&&!skipUp)showPreview(x,y);return}
 if(Math.hypot(x-drag.x,y-drag.y)>5)drag.moved=true
 if(drag.road){showPreview(x,y);return}
 if(drag.moved){
  if(drag.button===2&&mode!=='build'){
   look.angle-=(x-drag.oldX)*.007;look.pitch=clamp(look.pitch+(y-drag.oldY)*.005,.42,1.27);changedView(true)
  }else pan(x,y,drag.oldX,drag.oldY)
  drag.oldX=x;drag.oldY=y
 }
}
function pointerUp(e){
 pointers.delete(e.pointerId)
 if(skipUp||e.type==='pointercancel'||!drag||drag.mode!==mode){drag=null;pinch=null;return}
 let {clientX:x,clientY:y}=e
 if(drag.button===2&&!drag.moved){finish()}
 else if(drag.button===0&&!photo){
  if(drag.road){place(x,y);clearPreview()}
  else if(!drag.moved){
   if(mode==='erase')remove(pickAt(x,y))
   else if(mode==='move'||mode==='build'){
    if(e.pointerType==='touch'&&!isRoad()){
     touchPoint=[x,y];lastPoint=touchPoint;showPreview(x,y);tray()
    }else place(x,y)
   }else{
    let p=pickAt(x,y)
    if(p)inspect(p)
    else finish()
   }
  }
 }
 drag=null
}
function bind(){
 $('#ui').addEventListener('click',e=>{
  let b=e.target.closest('button[data-act]')
  if(b)click(b.dataset.act)
  else if(e.target===$('#modal'))click('close')
 })
 $('#file').onchange=async e=>{
  const f=e.target.files[0];if(!f)return
  try{
   uploaded=validate(JSON.parse(await f.text()))
   ask('imported')
  }catch{say('无法读取这份存档，请检查文件')}
  e.target.value=''
 }
 canvas.oncontextmenu=e=>e.preventDefault()
 canvas.addEventListener('pointerdown',pointerDown)
 canvas.addEventListener('pointermove',pointerMove)
 canvas.addEventListener('pointerup',pointerUp)
 canvas.addEventListener('pointercancel',pointerUp)
 canvas.addEventListener('pointerleave',()=>{if(!drag&&!touchPoint&&mode!=='inspect')clearPreview()})
 canvas.addEventListener('wheel',e=>{
  e.preventDefault()
  zoom(Math.exp(clamp(e.deltaY,-180,180)*.00113),e.clientX,e.clientY,true)
 },{passive:false})
 window.addEventListener('resize',()=>{if(mode==='shop'&&cat)page=recalled(shelfKey(),shelf());tray();changedView()})
 window.addEventListener('keydown',e=>{
  if(e.key==='Escape'){click(photo?'photoexit':$('#skybox').firstChild?'exitClock':'close');return}
  if(launching)return
  if(e.target.type==='range'||walk.active||walk.picking)return
  if($('#modal').innerHTML){if(e.key==='Enter'&&$('#name')&&!e.isComposing)click('rename');return}
  let k=e.key.toLowerCase()
  if((e.ctrlKey||e.metaKey)&&k==='z'){e.preventDefault();undoAction(e.shiftKey);return}
  if(e.ctrlKey||e.metaKey||e.altKey)return
  if(k==='r')turn()
  if(k==='q'||k==='e')orbit(k==='q'?-H:H)
  if(k==='+'||k==='=')zoom(.86)
  if(k==='-')zoom(1.17)
  if(k==='h')center()
  if(['a','d','s','w'].includes(k)){
    let d=innerHeight*.09
    pan(k==='a'?d:k==='d'?-d:0,k==='w'?d:k==='s'?-d:0,0,0)
  }
 })
 window.addEventListener('pagehide',save)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)save();last=0})
}
let last=0,runTime=3.8
function frame(now){
 requestAnimationFrame(frame)
 if(launching||document.hidden||now-last<(soft?50:15))return
 const dt=last?Math.min(.5,(now-last)/1000):0
 last=now
 runTime+=dt
 tickTime(town,dt,save)
 animate(runTime,dt)
 animateSurprise(dt)
 walk.tick(dt)
 draw()
}
initUI()
$('#boot')?.remove()
const walk=installWalk({canvas,getTown:()=>town,getBoard:()=>occ,prepare:finish,say,openRoads:()=>open('road')})
bind()
if(launching){bindMusic();showLaunch()}
else{restoreView();resetTime(town);refresh()}
if(nightTour)walk.startAt(6,1)
requestAnimationFrame(frame)
