import {storagePrefix} from './night.js'
import {skyArt} from './skies.js'
import {$,btn,ic} from './ui.js'
import {setLighting,setLampPower} from './render.js'
const lampKey=storagePrefix+'graphics.lamp'
let level=125
try{
 const raw=Number(localStorage.getItem(lampKey)??125)
 if(Number.isFinite(raw)&&raw>=0&&raw<=200)level=raw
}catch{}
setLampPower(level)

// Clock times in minutes. The map can also be held at any minute between presets.
const presets=[['黎明',300],['日出',390],['上午',540],['正午',720],['午后',930],['日落',1065],['暮色',1140],['深夜',1320]]
const modeNames={fixed:'固定',auto:'自动',fast:'快进'}
const byTime=t=>t<246||t>=1230?7:t<350?0:t<458?1:t<660?2:t<810?3:t<1020?4:t<1100?5:6
const stamp=t=>String(Math.floor(t/60)).padStart(2,'0')+':'+String(Math.floor(t%60)).padStart(2,'0')
const minutes=t=>t.hour*60+t.minute
export const clockTime=t=>stamp(minutes(t))
const mix=(a,b,x)=>a.map((v,i)=>v+(b[i]-v)*x)
// Time, incident direction, ambient tint, direct sunlight, atmospheric scattering, illuminated windows.
const keys=[
 [0,     .56,.95,-.41,   .265,.321,.536,  .109,.140,.202,   .033,.031,.121, 1],
 [228,   .15,.82,-.67,   .279,.337,.555,  .099,.130,.223,   .043,.038,.125, 1],
 [300,  -.78,.58,-.28,   .424,.455,.664,  .245,.166,.186,   .115,.064,.132, .86],
 [350, -1.15,.46, .05,   .531,.523,.668,  .478,.227,.131,   .149,.082,.105, .54],
 [390, -1.24,.53, .29,   .635,.612,.697,  .704,.392,.16,    .122,.079,.059, .19],
 [460,  -.98,.78, .58,   .661,.702,.748,  .584,.392,.21,    .080,.041,.038, .00],
 [540,  -.56,  1, .64,   .651,.716,.798,  .460,.384,.234,   .052,.031,.029, .00],
 [720,  -.04,1.35,.50,   .673,.736,.807,  .392,.351,.258,   .043,.033,.031, .00],
 [930,   .71,.96, .68,   .697,.68, .738,  .492,.385,.208,   .060,.036,.030, .00],
 [1010, 1.09,.67, .39,   .681,.596,.627,  .639,.366,.144,   .110,.048,.034, .03],
 [1065, 1.24,.47, .18,   .605,.485,.576,  .802,.365,.142,   .178,.069,.063, .31],
 [1100, 1.08,.44,-.07,   .545,.428,.615,  .519,.236,.154,   .159,.071,.145, .71],
 [1140,  .89,.57,-.43,   .392,.381,.637,  .233,.174,.294,   .086,.047,.163, .94],
 [1200,  .74,.78,-.55,   .283,.337,.569,  .153,.165,.263,   .044,.034,.132, 1],
 [1320, .645,.92,-.50,   .259,.319,.543,  .127,.152,.235,   .031,.03, .118, 1]
]
export function daylight(t){
 const idx=keys.findLastIndex(k=>t>=k[0]),a=keys[idx],b=keys[(idx+1)%keys.length]
 const u=(t-a[0])/((b[0]||1440)-a[0])
 // Nonuniform cubic interpolation gives dawn and sunset more room for color changes.
 const before=keys[(idx+keys.length-1)%keys.length],after=keys[(idx+2)%keys.length]
 const gap=(x,y)=>(y[0]-x[0]+1440)%1440
 return a.slice(1).map((v,i)=>{
  const j=i+1,w=b[j],d=gap(a,b)
  const tangent=(x,y,z)=> (z[j]-y[j])*(y[j]-x[j])<=0?0:d*(z[j]-x[j])/gap(x,z)
  return v+(w-v)*u*u*(3-2*u)+u*(1-u)*((1-u)*tangent(before,a,b)-u*tangent(a,b,after))
 })
}
let current=null,transition=null,subMinute=0,lastArt=-1
export function resetTime(t){
 subMinute=0
 transition=null
 current=daylight(minutes(t))
 setLighting(current)
 updateClock(t)
}
export function updateClock(t){
 const time=minutes(t),i=byTime(time)
 if(lastArt!==i){$('.sun').innerHTML=skyArt(i);lastArt=i}
 $('#day').textContent=presets[i][0]+' · '+modeNames[t.light]
 $('#time').textContent=stamp(time)
 const slider=$('#sunTime')
 if(!slider)return
 slider.value=time
 slider.setAttribute('aria-valuetext',stamp(time))
 $('#skyStamp').textContent=stamp(time)
 for(const b of document.querySelectorAll('.sky-choice'))b.setAttribute('aria-pressed',String(+b.dataset.when===time))
 for(const b of document.querySelectorAll('.sky-mode'))b.setAttribute('aria-pressed',String(b.dataset.act==='cycle-'+t.light))
}
export function selectTime(t,time,sliding=false){
 t.light='fixed';t.hour=Math.floor(time/60);t.minute=time%60
 subMinute=0
 transition={from:current,elapsed:0,duration:sliding?.32:1.75}
 updateClock(t)
}
export function tickTime(t,dt,save){
 if(t.light!=='fixed'){
  subMinute+=dt*(t.light==='fast'?12:1)
  if(subMinute>=1){
   const whole=Math.floor(subMinute),next=minutes(t)+whole
   subMinute-=whole
   t.hour=Math.floor(next/60)%24;t.minute=next%60
   updateClock(t)
   if(t.minute<whole)save()
  }
 }
 if(!transition&&t.light==='fixed')return
 const goal=daylight(minutes(t)+subMinute)
 if(transition){
  transition.elapsed+=Math.min(dt,.13)
  const u=Math.min(1,transition.elapsed/transition.duration)
  current=mix(transition.from,goal,u*u*(3-2*u))
  if(u===1)transition=null
 }else current=goal
 setLighting(current)
}
export function closeClock(){
 $('#skybox').innerHTML=''
 $('.clock').setAttribute('aria-expanded','false')
}
export function clockPanel(t,save){
 const el=$('#skybox')
 if(el.firstChild){closeClock();return}
 $('.clock').setAttribute('aria-expanded','true')
 el.innerHTML=`<section class="sky-panel cream" role="dialog" aria-label="时间与光照">
 <div class="heading">时间与光照 <b id="skyStamp"></b>${btn('exitClock',ic('X',19,3.3),'收起光照面板','close')}</div>
 <div class="skies">${presets.map(([label,v],i)=>`<button class="sky-choice" data-act="time-${v}" data-when="${v}" title="${label} ${stamp(v)}"><span>${skyArt(i)}</span><b>${label}</b></button>`).join('')}</div>
 <input id="sunTime" type="range" min="0" max="1439" step="1" aria-label="光照时间">
 <div class="ticks"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>24:00</span></div>
 <div class="sky-modes">${Object.keys(modeNames).map((id,i)=>btn('cycle-'+id,ic(['Pause','Play','FastForward'][i],15)+modeNames[id]+(i===2?' ×12':''),['固定当前时间','自动 1 倍速','快进 12 倍速'][i],'sky-mode')).join('')}</div>
 <label class="lamp-level">${ic('Lightbulb',17)}路灯亮度
 <input id="lampLevel" type="range" aria-label="路灯亮度" min="0" max="200" step="5" value="${level}">
 <output for="lampLevel" id="lampPct">${level}%</output></label>
 </section>`
 updateClock(t)
 const slider=$('#sunTime')
 slider.oninput=()=>selectTime(t,slider.valueAsNumber,true)
 slider.onchange=save
 const lamps=$('#lampLevel')
 lamps.oninput=()=>{
  level=lamps.valueAsNumber
  $('#lampPct').value=level+'%'
  setLampPower(level)
  try{localStorage.setItem(lampKey,String(level))}catch{}
 }
}
