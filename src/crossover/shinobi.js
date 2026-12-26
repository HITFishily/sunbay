// Mountain villages, lantern alleys and ninja training grounds.
import {collection,G,b,c,a,rad,ring,disc,bar,hip,door,tree,wing,drum,spire,gem,shard,rail,roundel,steps,spin,motion,bead,circle,line,S,H,milk,gold,wood,jade,leaf,ink,cream,metal,warm,red,light,canopy,dome,fan,mast} from './parts.js'
const [shinobi,add]=collection('shinobi','#dbc292','#fff1be','#934429')
export {shinobi}
const clay='#d9502f',slate='#364b61',violet='#79519c',dust='#df9d50'
function tiled(g,y,w,d,col){
 hip(g,0,y,0,w,.219,d,col,w*.754,d*.625)
 hip(g,0,y+.207,0,w*.77,.236,d*.644,col,w*.526,.043)
 for(const s of S){
  b(g,0,y,s*d*.495,w,.063,.069,wood)
  line(15,w/15,x=>bar(g,x,y+.026,s*d*.501,x*.534,y+.444,0,.034,col))
  for(const k of S){
   bar(g,s*w*.406,y,k*d*.414,s*w*.509,y+.139,k*d*.502,.075,col)
   bead(g,s*w*.512,y+.139,k*d*.502,.042,gold)
  }
 }
 b(g,0,y+.448,0,w*.626,.081,.091,col)
}
function lamp(g,x,y,z,col=red){
 const t=motion(G(g,x,y,z),'sway',2.311,.159,x)
 rad(t,0,-.23,0,.012,.23,wood)
 a(t,0,-.224,0,.108,.142,.108,col,1)
 for(const k of [-.366,-.225,-.103])rad(t,0,k,0,k===-.225?.111:.068,.024,ink)
 bead(t,0,-.406,0,.046,warm)
}
function seal(g,x,y,z,r,col){
 disc(g,x,y,z,r,cream)
 ring(g,x,y,z+.022,r,.024,col)
 for(let i=0;i<32;i++){
  const q=i*.297,t=r*(.065+i*.021)
  bead(g,x+t*Math.sin(q),y+t*Math.cos(q),z+.043,r*.091,col)
 }
}
function hall(g,x,z,w,d,n,col,wall=cream){
 const t=G(g,x,0,z)
 wing(t,0,0,w,d,n,wall,col,'open','timber')
 tiled(t,n*.62,w+.334,d+.358,col)
 for(const s of S)lamp(t,s*w*.436,n*.613,d/2+.129)
}
function scroll(g,x,y,z,r,h,col){
 rad(g,x,y,z,r,h,cream)
 for(const u of [0,.829])rad(g,x,y+h*u,z,r+.017,h*.171,col)
 for(const u of [.194,.771])rad(g,x,y+h*u,z,r+.012,.034,gold)
 rad(g,x,y+h,z,r*.539,.099,wood)
 seal(g,x,y+h*.495,z+r,r*.648,ink)
}
function blade(g,x,y,z,r){
 const t=spin(G(g,x,y,z),'z',1.13)
 circle(4,0,(u,v,q)=>{
  const f=G(t,0,0,0,0,0,q)
  hip(f,0,0,0,r*.727,r,r*.176,slate)
  bar(f,-r*.323,0,.048,0,r,.024,.043,metal)
 })
 disc(t,0,0,0,r*.31,gold,.125)
 disc(t,0,0,.082,r*.166,ink)
}
function tower(g,x,z,r,n,col){
 const t=G(g,x,0,z)
 for(let i=0;i<n;i++){
  const w=r*(1-i*.104)
  drum(t,0,i*.69,0,w,.69,cream,col,10)
  c(t,0,i*.69+.69,0,w*.789,w*1.239,.181,col,24)
 }
 dome(t,0,n*.69,0,r*.738,col,.58)
}
function pines(g){for(const s of S)tree(g,s*.962,0,-.664,1.384,1)}
add('leaf','木叶议事楼',4,g=>{
 tower(g,0,-.176,.887,3,clay)
 for(const s of S)tower(g,s*.876,.215,.389,2,clay)
 door(g,0,0,.723,.413,.598,0,wood)
 seal(g,0,1.614,.663,.362,clay)
 mast(g,0,2.512,-.165,.821)
})
add('gate','森隐村门',3,g=>{
 for(const s of S){
  b(g,s*.891,.696,0,.629,1.391,.649,jade)
  line(5,.116,x=>b(g,x+s*.891,.677,.337,.048,1.344,.046,wood))
  lamp(g,s*.514,1.223,.231)
 }
 b(g,0,1.354,0,2.294,.254,.576,clay)
 tiled(g,1.484,2.569,.933,slate)
 seal(g,0,1.379,.336,.262,red)
})
add('ramen','鸣潮拉面馆',2,g=>{
 hall(g,0,-.268,1.938,1.111,1,clay)
 canopy(g,0,.64,.346,2.01,red,.302,11)
 b(g,0,.321,.659,1.893,.074,.216,wood)
 line(5,.343,x=>{rad(g,x,0,.973,.044,.175,ink);rad(g,x,.174,.973,.114,.056,clay)})
 c(g,0,1.254,0,.474,.24,.335,milk,32)
 rad(g,0,1.422,0,.414,.024,dust)
 for(let j=0;j<5;j++)ring(g,0,1.456,0,.127+j*.052,.019,cream,24,H)
 for(const s of S)bar(g,.134+s*.061,1.444,0,.604+s*.086,1.99,0,.031,wood)
 seal(g,0,1.288,.4,.129,red)
})
add('academy','忍术学堂',3,g=>{
 hall(g,-.307,-.158,1.576,1.348,2,jade)
 tower(g,.806,.179,.369,2,slate)
 rail(g,-.321,.621,.742,1.53,wood)
 b(g,-.321,.618,.636,1.63,.054,.284,wood)
 seal(g,-.333,1.36,.764,.211,red)
})
add('scroll','封印卷轴馆',3,g=>{
 hall(g,0,-.29,1.164,1.213,2,slate)
 for(const s of S)scroll(g,s*.927,0,.253,.301,s>0?1.685:1.259,s>0?red:jade)
 scroll(g,0,1.662,-.29,.298,.843,red)
})
add('smith','手里剑工房',3,g=>{
 hall(g,0,0,1.83,1.204,1,slate,'#b5744e')
 for(const s of S)rad(g,s*.746,0,-.44,.172,1.504,ink,9)
 blade(g,0,1.338,.597,.708)
})
add('exam','中忍试炼场',4,g=>{
 drum(g,0,0,0,1.111,.81,dust,wood,20)
 rad(g,0,.817,0,1.051,.027,cream,40)
 for(const r of [.417,.843,1.09])ring(g,0,.845,0,r,.022,clay,36,H)
 circle(12,1.062,(x,z,q,i)=>{
  const f=G(g,x,.825,z,q)
  b(f,0,.086,0,.499,.143,.236,i%2?clay:jade)
  if(z<.01){rad(f,0,0,0,.042,.536,wood);b(f,0,.561,0,.628,.061,.496,slate,0,-.26)}
 })
 door(g,0,0,1.126,.466,.591)
})
add('target','苦无练习场',2,g=>{
 pines(g);hall(g,0,-.479,1.189,.782,1,wood)
 for(const s of [-1,0,1]){
  rad(g,s*.68,0,.656,.061,.839,wood)
  const t=motion(G(g,s*.68,.763,.656),'sweep',2,.379,s)
  for(let j=0;j<4;j++)disc(t,0,0,j*.032,.293-j*.073,j%2?red:cream)
 }
})
add('sand','砂隐风塔',3,g=>{
 for(const s of S)tower(g,s*.853,.183,.386,2,dust)
 c(g,0,1.019,-.16,.419,.768,2.038,dust,12)
 for(let i=0;i<6;i++)rad(g,0,.298+i*.281,-.16,.768-i*.048,.069,wood,12)
 fan(g,0,2.131,-.16,.634,clay,true)
 door(g,0,0,.604)
})
add('mist','雾港水影阁',3,g=>{
 rad(g,0,0,0,1.308,.046,light,36)
 tower(g,0,-.335,.75,3,jade)
 for(const s of S){rail(g,s*.391,.091,.913,.917,wood,H);b(g,s*.229,.081,.921,.451,.093,.906,wood)}
})
add('cloud','雷云山寨',4,g=>{
 for(const s of [-1,0,1]){
  const y=1.234+s*.577
  c(g,s*.786,y/2,0,.351,.554,y,metal,7)
  const t=G(g,s*.786,y,0)
  tower(t,0,0,.346,s?1:2,gold)
  mast(t,0,s?.91:1.587,0,.617)
 }
})
add('stone','岩隐要塞',3,g=>{
 for(let i=-2;i<=2;i++){
  const h=1.934-Math.abs(i)*.484
  c(g,i*.49,h/2,-.286,.263,.386,h,dust,6)
  rad(g,i*.49,h,-.286,.311,.142,clay,6)
 }
 hall(g,0,.485,1.462,.683,1,clay)
})
add('rain','雨城管塔',3,g=>{
 tower(g,-.193,0,.563,3,slate)
 for(const s of S)line(4,.329,(z,i)=>{
  const x=s*.891,h=1.818-z*1.645
  rad(g,x,0,z,.115,h,metal)
  for(let k=.215;k<h;k+=.348)rad(g,x,k,z,.139,.052,ink)
  rad(g,x,h,z,.146,.085,i%2?red:ink)
 })
 blade(g,-.193,1.378,.694,.397)
})
add('healer','樱花医疗院',3,g=>{
 hall(g,0,0,1.546,1.16,2,jade,milk)
 for(const s of S)tree(g,s*1.021,0,.628,.885,3)
 disc(g,0,1.287,.826,.277,milk)
 for(const q of [0,H])b(g,0,1.287,.863,.117,.383,.042,red,0,0,q)
})
add('tea','团子茶寮',2,g=>{
 hall(g,0,-.266,1.667,1.18,1,jade)
 canopy(g,0,.607,.394,1.71,jade)
 const t=G(g,0,1.056,0,0,0,-.712)
 rad(t,0,-.256,0,.031,1.356,wood)
 for(let j=0;j<3;j++)bead(t,0,.123+j*.346,0,.205,[leaf,cream,'#f68ca4'][j])
 b(g,0,.159,.864,1.571,.142,.189,clay)
})
add('bath','汤隐温泉',3,g=>{
 hall(g,0,-.565,1.993,1.02,1,slate)
 rad(g,0,0,.603,.638,.138,light)
 circle(14,.651,(x,z,q,i)=>a(g,x,.12,z+.603,.19,.16,.172,i%2?metal:ink))
 for(const s of S){
  tree(g,s*1.08,0,.163,.796,3)
  const t=motion(G(g,s*.217,.41,.556),'float',1.501,.135,s)
  for(let j=0;j<3;j++)bead(t,j*.031,j*.195,0,.111-j*.021,milk)
 }
})
add('fan','焰扇宗祠',3,g=>{
 hall(g,0,0,1.804,1.208,1,ink)
 const t=motion(G(g,0,.96,0),'sway',1.05,.13)
 for(let j=-5;j<=5;j++){
  const f=G(t,0,0,0,0,0,j*.202)
  b(f,0,.69,0,.031,1.38,.056,wood)
  b(f,0,1.041,0,.212,.615,.054,j%2?clay:red)
  b(f,0,1.324,0,.276,.07,.057,gold)
 }
})
add('moon','月轮结界台',3,g=>{
 drum(g,0,0,0,.897,.741,ink,violet,12)
 const t=spin(G(g,0,1.548,0),'z',.427)
 for(const r of [.552,.76])ring(t,0,0,0,r,.048,violet,36)
 circle(6,.656,(x,z)=>seal(t,x,z,0,.127,red))
 gem(g,0,1.548,0,.304,light)
})
add('summon','通灵契约殿',4,g=>{
 pines(g);hall(g,0,-.226,1.491,1.211,2,violet)
 for(const s of S)scroll(g,s*.923,0,.693,.226,1.294,slate)
 seal(g,0,1.322,.654,.358,violet)
 ring(g,0,.041,.865,.457,.033,gold,28,H)
})
add('anbu','暗部密阁',2,g=>{
 hall(g,0,0,1.389,1.184,2,ink,slate)
 for(const s of S)bar(g,s*.759,.679,.713,-s*.744,1.928,.713,.067,metal)
 blade(g,0,1.387,.798,.366)
})
add('bamboo','竹林道场',3,g=>{
 hall(g,0,.1,1.553,1.277,1,jade)
 for(const s of S)line(6,.283,(z,i)=>{
  const h=1.543-z*.879
  rad(g,s*1.111,0,z-.28,.064,h,jade,8)
  for(let j=.25;j<h;j+=.298)rad(g,s*1.111,j,z-.28,.075,.035,leaf,8)
  a(g,s*1.111,h,z-.28,.211,.378,.167,leaf).rotation.z=s*.471
 })
})
add('signal','烽烟传令站',2,g=>{
 tower(g,0,0,.677,2,clay)
 mast(g,0,1.734,0,1.239)
 for(let j=0;j<3;j++)b(motion(G(g,0,2.013+j*.324,0),'sweep',2,.632,j),.334,0,0,.671,.212,.034,[jade,red,gold][j])
})
add('forest','密林试炼塔',3,g=>{
 pines(g);tower(g,0,.371,.538,4,slate)
 for(const s of S)tree(g,s*.967,0,.534,1.023,1)
})
add('puppet','傀儡机关坊',3,g=>{
 hall(g,0,-.134,1.699,1.119,2,clay)
 for(const s of S){
  const t=spin(G(g,s*.526,1.42+s*.212,.784),'z',s*.732)
  ring(t,0,0,0,.412,.068,wood)
  circle(12,.458,(x,z,q)=>b(t,x,z,0,.091,.153,.108,gold,0,0,-q))
  blade(t,0,0,.084,.326)
 }
})
add('kage','五影会盟楼',4,g=>{
 circle(5,.895,(x,z,q,i)=>tower(g,x,z,.32,2,[jade,clay,metal,dust,slate][i]),Math.PI)
 hall(g,0,0,1.041,.991,3,red)
 seal(g,0,2.033,.664,.236,gold)
})
