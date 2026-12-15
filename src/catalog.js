import {storagePrefix} from './night.js'
// Remember one anchor per category instead of a page number. The same building
// stays in view even when a phone rotates or a wide browser is resized.
const storageKey=storagePrefix+'catalog.v1'
let memory={}
try{
 const saved=JSON.parse(localStorage.getItem(storageKey))
 if(saved&&typeof saved==='object'&&!Array.isArray(saved))memory=saved
}catch{}
function save(){
 try{localStorage.setItem(storageKey,JSON.stringify(memory))}catch{}
}
export const eachPage=cat=>innerWidth<520?3:innerWidth<770?5:cat==='lamps'?8:7
export function recalled(cat,list){
 return Math.floor(Math.max(0,list.findIndex(d=>d.id===memory[cat]?.anchor))/eachPage(cat))
}
export function remember(cat,d,selected=false){
 if(!d)return
 memory[cat]={anchor:d.id,pick:selected?d.id:memory[cat]?.pick}
 save()
}
export const lastPick=cat=>memory[cat]?.pick
