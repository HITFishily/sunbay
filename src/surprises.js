// Small, temporary 3D animations triggered by inspecting particular buildings.
// They live outside the persistent town and reuse the same few meshes.
import {Group} from 'three'
import {b,a,ring,star,disc,light,lemon,milk,red,blue,pink,jade,gold} from './atelier.js'
import {moving,merge,look} from './render.js'
const special={
 link_realm_white:['stars',4.72],link_realm_moon:['bubbles',1.57],link_realm_haven:['notes',3.82],
 link_shinobi_ramen:['bubbles',1.13],link_shinobi_healer:['hearts',1.89],link_shinobi_leaf:['stars',4.18],
 link_nba_la:['stars',2.04],link_nba_boston:['notes',2.04],link_nba_bay:['stars',2.11],
 link_wild_clinic:['hearts',2.02],link_wild_tidal:['bubbles',2.12],link_wild_league:['stars',4.2],
 link_ki_wish:['stars',3.94],link_ki_noodle:['bubbles',1.37],link_ki_bell:['notes',3.53],
 link_hero_arc:['stars',5.45],link_hero_quantum:['bubbles',2.48],link_hero_press:['notes',4.14],
 link_orbit_ring:['stars',3.48],link_orbit_moon:['stars',3.68],link_orbit_cantina:['notes',1.86],
 bay_windchime:['notes',1.5], bay_lemonsoda:['bubbles',1.89], bay_tidalorrery:['stars',3.2],
 bay_catloft:['hearts',1.62], bay_pet:['hearts',1.96],
 bay_musicbox:['notes',2.04], bay_organ:['notes',2.12],
 bay_luna:['stars',1.98], bay_book:['stars',2.08], bay_reef:['bubbles',2.35]
}
const pool=new Map(),burst=new Group()
let elapsed=0,kind=''
function particle(k,index){
 const i=index%3,key=k+i
 if(!pool.has(key)){
  const g=new Group()
  if(k==='hearts'){
   for(let s of [-1,1])a(g,.052*s,.01,0,.061,.122,.055,[red,pink,'#ff3652'][i]).rotation.z=-.71*s
  }else if(k==='stars')star(g,0,0,0,.173,[lemon,'#fff193',gold][i])
  else if(k==='bubbles'){
   ring(g,0,0,0,.12,.018,light,16)
   disc(g,-.044,.052,0,.031,milk,.024)
  }else{
   const paint=[jade,red,blue][i]
   a(g,-.03,-.073,0,.084,.062,.05,paint)
   b(g,.038,.046,0,.034,.239,.044,paint)
   b(g,.088,.143,0,.115,.071,.039,paint,0,0,-.399)
  }
  pool.set(key,merge(g))
 }
 return pool.get(key).clone()
}
export function clearSurprise(){burst.removeFromParent();burst.clear()}
export function surprise(id,building,play){
 if(!special[id]||!building)return
 clearSurprise()
 const [shape,height]=special[id]
 kind=shape
 burst.position.copy(building.position);burst.position.y=height
 for(let j=0;j<10;j++)burst.add(particle(kind,j))
 elapsed=0;animateSurprise(0);moving.add(burst)
 if(kind==='notes')play(id==='bay_musicbox'?4:5)
 if(kind==='stars')play(3)
}
export function animateSurprise(dt){
 if(!burst.children.length)return
 elapsed+=dt
 if(elapsed>2.88){clearSurprise();return}
 burst.rotation.y=look.angle
 burst.children.forEach((m,i)=>{
  const t=Math.min(1,Math.max(0,(elapsed-i*.128)/1.718))
  m.visible=t>0&&t<1
  if(!m.visible)return
  const u=Math.sin(i*3.9),k=kind==='stars'
  m.position.set(u*(.19+1.02*t),k?(2.82*t-1.82*t*t):t*1.39+.106*Math.sin(i+6*t),.445+.086*Math.cos(t*5+i))
  m.rotation.set(-look.pitch,0,k?t*4:.328*Math.cos(t*4+i))
  m.scale.setScalar(Math.sin(Math.PI*t)**.54*(1.057+.246*Math.sin(i)))
 })
}
