// Frontier towns, ceremonial spires and working orbital docks.
import {collection,b,a,c,G,bar,hip,rad,ring,disc,bead,spin,motion,circle,
 line,H,S,milk,light,gold,ink,jade,blue,red,wood,violet,tree,wing,
 dome,arch,steps,orbit as halo,gem,shard,rotunda,portal,mast,fan,archway,cream,ice,aqua,
 warm,navy,metal} from './parts.js'
const [orbit,add]=collection('orbit','#b5a698','#fad587','#52546a')
export {orbit}
const bone='#eee0bb',dust='#d19c67',rust='#b5522c',sand='#ffd090',hull='#b9c6cd',alloy='#566880',night='#272938',signal='#ff652e'
function vault(g,x,z,r,h,col=bone){
 c(g,x,h/2,z,r*.91,r,h,col,24)
 dome(g,x,h,z,r*.926,col,.724)
 circle(12,r*.957,(u,v,q,i)=>{
  const t=G(g,x+u,0,z+v,q)
  b(t,0,h*.663,0,r*.245,.104,.072,ink)
  if(i%2)b(t,0,h*.273,.019,.088,h*.548,.145,dust)
 })
}
function hatch(g,x,z,col=rust){
 arch(g,x,.026,z,.507,.578,col,night)
 for(const s of S)b(g,x+s*.271,.297,z+.039,.054,.606,.146,col)
 b(g,x,.543,z+.072,.679,.052,.225,col)
 b(g,x,.517,z+.19,.435,.026,.026,warm)
}
function condenser(g,x,z,h){
 const t=G(g,x,0,z)
 rad(t,0,0,0,.092,h,hull,12)
 for(const [k,r] of [[.064,.186],[.236,.131],[.677,.169],[.724,.187],[.882,.133]])rad(t,0,h*k,0,r,.065,bone,12)
 circle(4,.109,(u,v)=>rad(t,u,h*.367,v,.019,h*.63,alloy,6))
 mast(t,0,h,0,.324)
}
function dish(g,x,y,z,r,col=hull){
 const t=motion(G(g,x,y,z),'sweep',.694,.944,x)
 rad(t,0,0,0,.071,r,alloy)
 const h=G(t,0,r,0,0,-.711)
 c(h,0,0,0,r,r*.266,r*.441,col,32,H)
 disc(h,0,0,r*.227,r*.824,alloy)
 ring(h,0,0,r*.247,r*.926,.038,col,36)
 circle(4,r*.837,(u,v)=>bar(h,u,v,r*.235,0,0,r*.91,.021,metal))
 bead(h,0,0,r*.926,.069,signal)
}
function bay(g,x,y,z,w,d,h,col,trim=alloy){
 const t=G(g,x,y,z)
 hip(t,0,0,0,w,h,d,col,w*.846,d*.862)
 b(t,0,h*.883,0,w*.934,.132,d*.954,trim)
 b(t,0,h-.014,0,w*.824,.061,d*.822,col)
 for(let i=0;i<4;i++){
  const f=G(t,0,0,0,i*H)
  const width=i%2?d:w,depth=i%2?w:d
  const n=Math.max(3,Math.floor(width/.243))
  // Ribbed service panels beneath the viewport strip.
  for(const s of S){
   const vent=G(f,s*width*.254,h*.313,depth*.489,0,-.069*depth/h)
   b(vent,0,0,0,width*.157,h*.257,.044,trim)
   line(4,h*.049,u=>b(vent,0,u,.024,width*.122,.019,.017,alloy))
  }
  line(n,width*.851/n,(u,j)=>{
   b(f,u,h*.682,depth*.452,width*.717/n,.13,.048,night)
   b(f,u,h*.68,depth*.452+.027,width*.513/n,.039,.02,j%4?light:warm)
   if(j===0||j===n-1)b(f,u,h*.29,depth*.492,.085,h*.577,.102,trim,0,-.135)
  })
 }
}
function hangar(g,w,col){
 bay(g,0,0,-.192,w,1.658,.916,col)
 b(g,0,.314,.696,w*.676,.622,.054,navy)
 line(6,.083,z=>b(g,0,.308+z,.73,w*.589,.057,.026,alloy))
 for(const s of S)b(g,s*w*.335,.334,.74,.117,.682,.121,signal)
 b(g,0,.665,.753,w*.758,.049,.105,light)
}
function barrel(g,x,z,r,h,col=metal){
 rad(g,x,0,z,r,h,col,16)
 for(const k of [.02,.217,.835,.973])rad(g,x,h*k,z,r+.027,.044,alloy,16)
 rad(g,x,h+.022,z,r*.658,.049,night,16)
}
function mastCity(g,x,z,r,h,col){
 c(g,x,h*.487,z,r*.623,r,h*.974,col,16)
 for(let j=0;j<6;j++){
  const radius=r*(1.002-j*.071)
  rad(g,x,h*(.114+j*.141),z,radius,.062,alloy,24)
  rad(g,x,h*(.114+j*.141)+.061,z,radius,.02,light,24)
 }
 rotunda(g,x,h*.88,z,r*.872,.439,alloy,col,12,ink)
 c(g,x,h*.88+.547,z,.086,r*.783,.216,col,16)
 mast(g,x,h*.88+.657,z,r*1.527)
}
function landing(g,x,z,r){
 rad(g,x,0,z,r,.083,alloy,36)
 ring(g,x,.083,z,r*.783,.036,gold,36,H)
 circle(12,r*.957,(u,v,q)=>b(g,x+u,.095,z+v,.098,.043,.076,warm,q))
}
add('twin','双日旅店',2,g=>{
 vault(g,-.363,-.21,.774,.667)
 vault(g,.678,.139,.514,.526,sand)
 hatch(g,-.362,.544)
 condenser(g,.849,-.699,1.373)
 line(3,.141,x=>rad(g,x+.773,0,.878,.056,.244,dust))
})
add('market','沙海集市',3,g=>{
 vault(g,-.548,-.446,.638,.856,sand)
 bay(g,.552,0,-.39,1.032,1.287,.859,bone,dust)
 for(const s of S){
  const t=G(g,s*.587,0,.626)
  for(const k of S)rad(t,k*.524,0,.379,.028,.859,wood,8)
  line(9,.126,(x,i)=>b(t,x,.851,0,.126,.033,.986,i%2?cream:s>0?rust:jade,0,.192))
  b(t,0,.241,.256,.962,.353,.316,dust)
  line(6,.129,(x,i)=>bead(t,x,.443,.258,.08,i%2?gold:red))
 }
})
add('moisture','水汽农场',3,g=>{
 vault(g,0,0,.676,.536)
 hatch(g,0,.681)
 for(const s of S){
  condenser(g,s*.952,-.743,1.739)
  condenser(g,s*1.071,.469,1.082)
  bar(g,s*1.061,.348,.466,s*.949,.349,-.733,.096,dust)
 }
 dish(g,0,1.02,0,.416,bone)
})
add('cantina','边境小酒馆',3,g=>{
 bay(g,0,0,-.139,2.078,1.346,.885,dust,rust)
 vault(g,-.659,-.182,.567,1.012)
 vault(g,.644,-.127,.51,.956,sand)
 hatch(g,0,.559)
 for(const s of S){
  b(g,s*.749,.735,.676,.632,.041,.449,rust,0,.19)
  line(3,.183,x=>rad(g,x+s*.746,0,.814,.055,.659,wood))
 }
 mast(g,0,.873,0,1.089)
})
add('pit','飞梭维修棚',3,g=>{
 hangar(g,1.969,dust)
 for(const s of S){
  const t=G(g,s*.798,1.161,-.041)
  c(t,0,0,0,.26,.272,1.633,bone,16,H)
  fan(t,0,0,.823,.251,rust,true)
  for(const z of [-.51,.56])ring(t,0,0,z,.271,.036,rust)
 }
 bar(g,-.52,1.183,0,.52,1.183,0,.053,light)
})
add('junker','废铁回收站',3,g=>{
 bay(g,-.327,0,-.156,1.412,1.356,1.113,rust)
 hatch(g,-.319,.545)
 for(const s of S)barrel(g,.849,s*.466,.365,s>0?.787:1.561,dust)
 const t=motion(G(g,-.569,1.131,-.138),'sweep',.75,.413)
 rad(t,0,0,0,.116,.858,alloy)
 bar(t,0,.821,0,1.27,1.032,0,.134,gold)
 bar(t,0,.232,0,.893,.941,0,.058,ink)
 rad(t,1.206,.53,0,.021,.485,navy)
 rad(t,1.206,.426,0,.199,.136,rust)
})
add('mesa','红峡瞭望台',3,g=>{
 for(const s of S)for(let i=0;i<5;i++)c(g,s*.887,.167+i*.322,-.163,.412-i*.036,.461-i*.044,.343,i%2?rust:dust,7)
 bay(g,0,1.527,-.158,2.442,1.031,.58,bone)
 vault(g,0,-.14,.49,.579);hatch(g,0,.346)
 dish(g,0,2.144,-.172,.558)
})
add('canopy','树海议事厅',3,g=>{
 for(const s of S){
  tree(g,s*.744,0,-.522,1.319,1)
  c(g,s*.531,.753,.097,.124,.27,1.506,wood,8)
 }
 rotunda(g,0,1.298,.124,.873,.693,wood,dust,16,jade)
 c(g,0,2.219,.124,.139,1.102,.568,jade,14)
 ring(g,0,1.343,.124,1.026,.084,wood,32,H)
 for(let i=0;i<12;i++)b(g,.91*Math.sin(.22*i),.09+i*.108,.12+.91*Math.cos(.22*i),.269,.068,.424,dust,.22*i)
})
add('council','星穹议会厅',4,g=>{
 rotunda(g,0,0,0,.851,1.018,metal,alloy,22,ink)
 portal(g,0,0,.879,.599,metal)
 c(g,0,1.236,0,1.333,.841,.547,hull,48)
 rad(g,0,1.505,0,1.341,.139,navy,48)
 dome(g,0,1.617,0,1.21,hull,.498)
 circle(32,1.336,(x,z,q,i)=>b(g,x,1.576,z,.146,.048,.021,i%4?ice:gold,q))
 dish(g,0,2.283,0,.355)
})
add('order','晨辉圣殿',4,g=>{
 bay(g,0,0,0,2.139,2.022,.842,bone,dust)
 for(const s of S)for(const k of S)mastCity(g,s*.836,k*.744,.241,1.863,bone)
 mastCity(g,0,0,.415,2.949,sand)
 steps(g,0,0,1.241,.889,4)
 hatch(g,0,1.008)
})
add('kyber','晶矿洞窟',3,g=>{
 archway(g,0,.834,0,.761,metal,ice)
 for(const s of S)for(let j=0;j<4;j++){
  const x=s*(.887+j*.074)
  shard(g,x,0,j*.477-.817,.245,2.491-j*.558,[blue,aqua,ice,violet][j],-s*.044)
 }
 gem(g,0,.835,0,.375,light)
 landing(g,0,.785,.506)
})
add('imperial','黑曜指挥塔',3,g=>{
 hip(g,0,0,0,2.166,2.287,1.832,night,1.047,.91)
 for(const s of S)for(const k of S)bar(g,s*1.066,.03,k*.914,s*.506,2.356,k*.443,.111,alloy)
 bay(g,0,2.266,0,1.891,1.487,.673,alloy,night)
 mast(g,0,2.951,0,.894)
 for(let j=0;j<7;j++)b(g,0,.796+j*.176,.797-j*.035,.084,.136,.044,signal)
 hatch(g,0,.902,metal)
})
add('cloud','云城停泊台',3,g=>{
 c(g,0,.771,0,.219,.401,1.542,alloy,24)
 c(g,0,1.411,0,1.194,.225,.499,rust,40)
 rotunda(g,0,1.645,0,1.193,.424,hull,cream,26,ink)
 for(const s of S)for(const k of S)mastCity(g,s*.438,k*.441,.199,2.097+.225*s,bone)
 mastCity(g,0,0,.286,2.763,bone)
})
add('tundra','冰原雷达营',3,g=>{
 hangar(g,2.255,milk)
 for(const s of S){
  vault(g,s*.704,-.282,.482,.922,milk)
  condenser(g,s*1.159,.729,1.32)
 }
 dish(g,0,.968,.173,.745)
})
add('droid','机修工坊',2,g=>{
 rotunda(g,0,0,0,.858,.998,hull,blue)
 portal(g,0,0,.854,.474,blue)
 fan(g,0,1.092,0,.648,blue)
 for(const s of S){
  barrel(g,s*1.041,-.184,.226,1.439)
  mast(g,s*1.042,1.489,-.181,.611)
  bar(g,s*1.032,.84,-.173,s*.526,1.489,-.282,.085,gold)
 }
})
add('fleet','舰队船坞',4,g=>{
 landing(g,0,0,1.252)
 for(const s of S){
  bay(g,s*.989,0,0,.543,1.848,1.113,hull)
  bar(g,s*1.161,.681,-.696,s*.752,2.091,-.48,.182,alloy)
  mast(g,s*.769,2.111,-.487,.593)
 }
 const t=motion(G(g,0,1.422,0),'float',1.427,.114)
 a(t,0,0,0,.399,.284,1.108,hull,2)
 b(t,0,0,-.188,1.756,.114,.416,rust)
 for(const s of S){
  c(t,s*.586,0,-.16,.198,.212,1.259,hull,16,H)
  disc(t,s*.586,0,.477,.153,navy)
  disc(t,s*.586,0,.514,.088,light)
 }
 a(t,0,.21,.407,.229,.161,.357,alloy,1)
})
add('signal','远星信标',2,g=>{
 mastCity(g,0,0,.699,2.178,metal)
 for(const s of S){
  bar(g,s*.551,1.273,0,s*1.113,.079,0,.191,bone)
  barrel(g,s*1.079,.024,.183,.524)
 }
 halo(g,0,2.627,0,.877,ice)
})
add('relay','深空中继站',3,g=>{
 bay(g,0,0,0,1.515,1.295,.801,alloy)
 hatch(g,0,.638,hull)
 dish(g,-.18,.811,-.12,.942)
 for(const s of S){
  barrel(g,s*1.031,.063,.198,.661)
  mast(g,s*1.036,.721,.065,.963)
 }
})
add('reactor','离子冷却厂',3,g=>{
 for(const s of S){
  c(g,s*.636,.584,-.364,.345,.58,1.168,hull,24)
  c(g,s*.636,1.441,-.364,.536,.348,.556,alloy,24)
  fan(g,s*.636,1.744,-.364,.474,metal)
  for(let i=0;i<3;i++)ring(g,s*.636,1.173+i*.131,-.364,.351+i*.047,.035,light,32,H)
 }
 bay(g,0,0,.636,1.646,.825,.798,hull)
 hatch(g,0,1.046,blue)
})
add('moon','月轨防御站',4,g=>{
 landing(g,0,0,1.114)
 rotunda(g,0,.091,0,.746,.52,alloy,metal)
 const t=spin(G(g,0,1.684,0),'y',.272)
 a(t,0,0,0,.904,.904,.904,alloy,3)
 for(let j=-3;j<=3;j++){
  const y=j*.21
  ring(t,0,y,0,Math.sqrt(.904**2-y*y),j?.016:.041,j?hull:night,48,H)
 }
 for(let j=0;j<4;j++)ring(t,0,0,0,.907,.018,metal,48,0,j*.785)
 for(const s of S)disc(t,s*.37,.185,.803,.213,night,.096)
 halo(g,0,1.685,0,1.203,signal)
})
add('prism','双刃训练厅',3,g=>{
 hangar(g,2.056,alloy)
 for(const s of S){
  const t=G(g,s*.709,.884,.296,0,0,s*.718)
  rad(t,0,0,0,.113,.621,night,12)
  for(let j=0;j<4;j++)rad(t,0,.139*j,0,.124,.053,hull)
  rad(t,0,.62,0,.074,1.533,s>0?red:light)
  rad(t,0,.613,0,.085,.084,warm)
 }
})
add('ring','跃迁环港',4,g=>{
 landing(g,0,0,1.103)
 for(const s of S)bay(g,s*.928,0,0,.673,.966,.821,alloy)
 const t=spin(G(g,0,1.391,0),'z',.397)
 archway(t,0,0,0,1.129,hull,navy)
 ring(t,0,0,0,.984,.038,light,52)
 circle(8,1.119,(u,v,q)=>{
  const k=G(t,u,v,0,0,0,-q)
  b(k,0,0,0,.319,.376,.432,alloy)
  b(k,0,0,.223,.246,.051,.04,ice)
 })
 dish(g,-.916,.836,.474,.298)
})
add('outpost','丛林前哨',3,g=>{
 for(const s of S)tree(g,s*.946,0,-.857,1.082,1)
 bay(g,0,0,-.124,2.051,1.303,.736,'#657d52')
 hatch(g,0,.519,hull)
 rotunda(g,-.321,.729,-.28,.591,.896,'#82946a',alloy)
 dish(g,-.321,1.619,-.281,.38)
 barrel(g,.88,.937,.227,.481,rust)
})
add('royal','湖畔王宫',4,g=>{
 wing(g,0,-.279,2.221,1.273,2,bone,jade,'flat','arch')
 for(const s of S){
  rotunda(g,s*.882,0,.33,.349,1.804,bone,cream)
  dome(g,s*.882,1.8,.33,.396,jade,1.241)
  mast(g,s*.882,2.339,.33,.358,gold)
 }
 dome(g,0,1.292,-.24,.727,jade)
 steps(g,0,0,.926,1.211,6)
 for(const s of S)tree(g,s*.872,0,.975,.905,2)
})
add('capital','千层首都塔',4,g=>{
 for(const s of S){
  mastCity(g,s*.821,-.419,.398,2.376+s*.237,hull)
  mastCity(g,s*.773,.597,.343,1.18+s*.296,alloy)
 }
 mastCity(g,0,0,.491,3.462,hull)
 for(const y of [1.085,2.252])b(g,0,y,-.427,1.62,.183,.376,metal)
 portal(g,0,0,.492,.485,alloy)
 halo(g,0,3.611,0,.768,light)
})
