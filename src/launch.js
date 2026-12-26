import cover from '../assets/cover.webp'
import theme from './sunbay.mp3'
import {$,btn,ic} from './ui.js'

const key='sunbay.music.volume'
const track=new Audio()
track.loop=true
let started=false
let volume=30
try{
 const value=Number(localStorage.getItem(key)??30)
 if(Number.isInteger(value)&&value>=0&&value<=100)volume=value
}catch{}

export function playTheme(){
 started=true
 track.volume=volume/100
 if(!volume||document.hidden){track.pause();return}
 if(!track.src)track.src=theme
 if(track.paused)track.play().catch(()=>{})
}
document.addEventListener('visibilitychange',()=>{if(started)playTheme()})

export function musicControl(){
 return `<label class="musicLevel">背景音乐<input aria-label="背景音乐音量" type="range" min="0" max="100" value="${volume}"><output>${volume}%</output></label>`
}

export function bindMusic(){
 $('#ui').addEventListener('input',e=>{
  if(!e.target.matches('.musicLevel input'))return
  volume=e.target.valueAsNumber
  e.target.nextElementSibling.value=volume+'%'
  try{localStorage.setItem(key,String(volume))}catch{}
  playTheme()
 })
}

export function showLaunch(){
 $('#hud').hidden=true
 const menu=document.createElement('section')
 menu.id='launch'
 menu.setAttribute('aria-label','晴湾小镇')
 menu.innerHTML=`<img alt="晴湾小镇" src="${cover}">
 <div class="launchOptions">
 ${btn('new',ic('Plus',26)+'新的游戏','新的游戏','begin')}
 ${btn('load',ic('BookOpen',24)+'载入存档','载入存档','resume')}
 ${btn('settings',ic('Settings',19)+'设置','设置','')}
 ${btn('help',ic('HelpCircle',19)+'操作指南','操作指南','')}
 </div>`
 $('#modal').before(menu)
}
