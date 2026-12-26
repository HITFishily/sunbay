import {Settings, Camera, Move, RotateCw, House, Undo2, Redo2, X, ChevronRight, ChevronLeft, Check, Plus, Copy, Download, Upload, Volume2, VolumeOff, Pause, Play, FastForward, Pencil, Trash2, MapPin, HelpCircle, BookOpen, Sunrise, Sun, Moon, Clock3, Expand, SquareArrowOutUpRight, Navigation, TreePine, CircleAlert, Lightbulb, Star} from 'lucide'
import {art} from './art.js'
import {cats} from './world.js'
export const $=q=>document.querySelector(q)
const list={Settings,Camera,Move,RotateCw,House,Undo2,Redo2,X,ChevronRight,ChevronLeft,Check,Plus,Copy,Download,Upload,Volume2,VolumeOff,Pause,Play,FastForward,Pencil,Trash2,MapPin,HelpCircle,BookOpen,Sunrise,Sun,Moon,Clock3,Expand,SquareArrowOutUpRight,Navigation,TreePine,CircleAlert,Lightbulb,Star}
export const ic=(key,n=22,sw=2.7)=>'<svg width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+sw+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+list[key].map(([t,a])=>'<'+t+' '+Object.entries(a).map(([k,v])=>k+'="'+v+'"').join(' ')+'/>').join('')+'</svg>'
export const num=n=>Math.floor(n).toLocaleString('en-US')
export const btn=(act,content,label,cls='round')=>`<button class="${cls}" data-act="${act}" title="${label}" aria-label="${label}">${content}</button>`
export const cross=btn('close',ic('X',21,3.4),'关闭','close')
const svg=(shapes,cl='')=>'<svg class="'+cl+'" width="100%" height="100%" viewBox="0 0 64 64" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+shapes+'</svg>'
const cam=svg('<path d="M8 24H19L25 14H40L46 24H56" fill="#526481" stroke="#2d415e" stroke-width="3"/><rect x="11" y="17" width="9" height="6" rx="2" fill="#f66a4b"/><rect x="5" y="22" width="54" height="33" rx="7" fill="#5cbbe6" stroke="#345372" stroke-width="3"/><path d="M8 32H56V41H8" stroke="#fff" stroke-width="8"/><circle cx="32" cy="38" r="15" stroke="#fff9e9" stroke-width="3" fill="#313f63"/><circle cx="32" cy="38" r="9" fill="url(#ocean)"/><circle cx="29" cy="34" r="3" fill="#fff"/><path d="M49 27H53" stroke="#fff" stroke-width="3"/>')
const gear=svg('<path d="M26 5H38L40 13L46 16L54 13L60 24L53 30V36L59 42L53 52L45 49L39 52L38 59H25L24 51L18 48L10 51L4 40L11 34V28L5 22L11 12L19 15L25 12Z" fill="url(#silver)" stroke="#5b6071" stroke-width="3"/><circle cx="32" cy="32" r="11" fill="#657286" stroke="white" stroke-width="2"/><circle cx="32" cy="32" r="7.5" fill="#fff6dc"/>')
export function initUI(){
 $('#ui').innerHTML=`
 <svg style="position:absolute" width="0" height="0"><defs>
 ${[['gold','#fff594','#ffcb20','#ff9a08'],['ocean','#97efff','#39bafa','#218bea'],['rose','#ffb7a6','#ff6676','#f44261'],['silver','#f0f7fe','#a5b7cc','#8094ac']].map(([k,c,a,b])=>`<linearGradient id="${k}" x1="30%" x2="56%" y2="0%" gradientUnits="objectBoundingBox" y1="9%"><stop stop-color="${c}"/><stop offset=".54" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`.replace('y2="0%"','y2="95%"')).join('')}
 </defs></svg>
 <div id="hud">
 <aside class="sidebar" aria-label="小镇工具">
  <button class="fold cream" data-act="sidebar" aria-controls="townTools" aria-expanded="true" aria-label="收起侧边栏" title="收起侧边栏">${ic('ChevronLeft',20,3.5)}</button>
  <div class="cream" id="townTools">
   ${btn('town',`<span class="badge">${art('home')}</span><div class="towninfo"><div><b id="townname"></b>${ic('Pencil',14,3)}</div><small class="creative"><strong>∞</strong> 无限建造</small></div>`,'小镇信息与改名','town')}
   ${btn('clock',`<span class="sun"></span><div><small id="day"></small><b id="time"></b></div>`,'时间与光照','clock')}
   <div class="viewModes"></div>
   ${btn('origin',ic('House',22)+'<span>归位</span>','回到起点 H','origin')}
   ${btn('photo',cam+'<span>拍照</span>','相机模式','photo')}
   ${btn('settings',gear+'<span>设置</span>','设置','gear')}
  </div>
 </aside>
 <div id="skybox"></div>
 <div id="history"></div>
 <section id="bottom">
  <button class="dockFold cream" data-act="dock" aria-controls="buildTools" aria-expanded="true" aria-label="收起建造栏" title="收起建造栏">${ic('ChevronRight',20,3.5)}</button>
  <div id="buildTools">
   <div id="tray"></div>
   <nav class="cream" aria-label="建造分类">${Object.entries(cats).map(([key,name])=>btn(key,'<span>'+art(key)+'</span><b>'+name+'</b>',name,'category '+key)).join('')}</nav>
  </div>
 </section>
 </div>
 <div id="capture" hidden>${btn('shot',ic('Camera')+' 保存照片','保存照片','primary')}${btn('photoexit',ic('X'),'退出相机')}</div>
 <div id="modal"></div>
 <div id="toast" hidden></div>
 <input type="file" accept=".json,application/json" hidden id="file">
 `
}
