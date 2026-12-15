import {b,c,a,G,hip,roof,bar,pane,door,tree,bush,flower,ring,spin,P,H,S,sin,cos,milk,sand,snow,ink,slate,bay,blue,lake,glass,light,red,tomato,peach,pink,lemon,gold,copper,oak,wood,mint,jade,pine,leaf,lilac,violet,brick,line,circle,rad,bead,disc,motion,lot,lawn,stone,pier,tile,plaza,entry,pot,border,lamp,rail,canopy,roundel,arch,steps,gable,cap,chimney,dome,spire,drum,balcony,wing,parasol,pennant,star,cat} from './atelier.js'

export const wonders=[]
const add=(id,name,w,d,fn,base=stone)=>lot(wonders,id,name,w,d,base,fn)
function plinth(g,y,r,n=20){
 for(let j=0;j<3;j++)rad(g,0,y+j*.081,0,r-j*.09,.085,j===1?sand:milk,n)
}
function guard(g,x,z,h,col,top){
 drum(g,x,0,z,.309,h,col,sand,6)
 spire(g,x,h,z,.424,.794,top,8)
}
function goldRoof(g,x,y,z,r,h,col){
 rad(g,x,y,z,r+.045,.087,gold,16)
 c(g,x,y+h*.247,z,r*.84,r,h*.47,col,16)
 c(g,x,y+h*.682,z,.03,r*.852,h*.61,col,16)
 bead(g,x,y+h,z,.076,gold)
}
function chains(g,x,y,z,r,n,col){
 circle(n,r,(u,v,q,i)=>{
  const t=G(g,x+u,y,z+v,q)
  b(t,0,0,0,r*2*P/n*.967,.131,.056,i%2?gold:col)
  bead(t,0,-.049,.036,.046,'#fff193')
 })
}
function cornerLamps(g,w,d){for(let s of S)for(let k of S)lamp(g,s*(w/2-.206),0,k*(d/2-.216),.872)}
function turret(g,x,z,r,h,col,cap){
 drum(g,x,0,z,r,h,col,milk,6)
 dome(g,x,h,z,r+.028,cap,1.421)
 rad(g,x,h+r*1.38,z,.023,.25,gold,7)
}
// The old quarter
add('riverhall','烟雨望江楼',4,3,g=>{
 b(g,0,.102,-.048,3.231,.207,2.199,milk)
 for(let i=0;i<3;i++){
  const y=.213+i*.847,w=2.671-i*.529,d=1.659-i*.352
  wing(g,0,-.075,w,d,1,red,pine,'open','timber',y,i===0,.688)
  cap(g,0,y+.682,-.075,w+.192,d+.106,.433,pine,'east')
  for(let s of S){
   if(i>0)rail(g,0,y+.084,-.075+s*(d/2+.118),w+.231,gold)
   line(4,w/4,x=>a(g,x,y+.531,-.075+s*(d/2+.13),.064,.102,.064,tomato))
  }
 }
 steps(g,0,0,1.371,1.087,4)
 for(let s of S){tree(g,s*1.583,.01,.846,.834,3);lamp(g,1.122*s,.207, .957,.772)}
},lawn)
add('drumgate','朱雀鼓楼门',4,2,g=>{
 for(let s of S){
  b(g,s*1.117,.503,0,1.163,1.001,1.058,slate)
  b(g,s*1.117,.083,0,1.224,.163,1.129,sand)
  for(let j=0;j<3;j++)b(g,s*1.117,.284+j*.213,.536,1.138,.019,.031,ink)
  arch(g,s*1.126,.213,.54,.378,.576,sand,wood)
  pennant(g,s*1.493,1.381,0)
 }
 for(let i=0;i<13;i++){
  const q=P*(i+.5)/13
  b(g,.603*cos(q),.445+.603*sin(q),0,.234,.16,1.138,milk,0,0,q)
 }
 b(g,0,1.089,0,3.527,.181,1.263,brick)
 for(let i of S)rail(g,0,1.18,.592*i,3.459,milk)
 wing(g,0,0,2.08,.784,1,red,jade,'east','timber',1.182,false)
 disc(g,0,1.487,.426,.187,gold);disc(g,0,1.487,.452,.143,red)
 cap(g,0,2.116,0,1.567,.617,.392,pine,'east')
})
add('lotus','金莲浮屠',3,3,g=>{
 rad(g,0,0,0,1.402,.094,lake,32)
 plinth(g,.091,1.151,12)
 drum(g,0,.331,0,.707,.591,milk,gold,10)
 for(let j=0;j<3;j++)circle(12,.681-j*.103,(x,z,q,i)=>{
  const t=G(g,x,.848+j*.216,z,q)
  const p=G(t,0,0,.112,0,.876-j*.258)
  a(p,0,.269,0,.215,.371,.146,j===0?pink:j===1?peach:milk)
  c(p,0,.583,0,.009,.118,.214,j===0?pink:j===1?peach:milk,7)
 },j*P/12)
 for(let j=0;j<7;j++)c(g,0,1.617+j*.144,0,.377-.059*j,.49-.061*j,.146,gold,14)
 spire(g,0,2.654,0,.128,.571,gold)
},tile)
add('palms','孔雀蓝宫殿',4,3,g=>{
 wing(g,0,-.366,2.579,1.384,2,milk,jade,'flat','arch')
 dome(g,0,1.324,-.338,.827,bay,1.151)
 spire(g,0,2.291,-.338,.09,.387,gold)
 for(let s of S)for(let k of S)turret(g,1.444*s,.862*k,.298,k===-1?1.821:1.311,milk,jade)
 arch(g,0,.093,.367,.922,1.213,gold,pine)
 door(g,0,0,.409,.468,.687,0,oak)
 b(g,0,.044,.938,.84,.082,.927,milk)
 b(g,0,.086,.938,.636,.019,.898,'#25b9d4')
 line(4,.564,x=>tree(g,x*1.093,0,.696,.448,2))
})
add('copperhall','琥珀大礼堂',4,3,g=>{
 wing(g,0,-.453,3.21,1.473,2,brick,jade,'mansard','arch')
 drum(g,0,1.473,-.457,.684,.684,sand,milk,10)
 dome(g,0,2.161,-.457,.728,jade)
 spire(g,0,2.91,-.457,.08,.372,gold)
 steps(g,0,0,1.351,2.236,6)
 line(6,.342,x=>{
  rad(g,x,.259,.761,.073,1.094,milk)
  for(let y of [.261,1.248])rad(g,x,y,.761,.107,.104,sand)
 })
 b(g,0,1.4,.523,2.121,.151,.908,milk)
 gable(g,0,1.459,.49,2.222,.804,.556,jade,sand)
 for(let s of S)lamp(g,s*1.466,0,.916)
},tile)
add('aqua','古城引水桥',4,2,g=>{
 b(g,0,.029,0,3.9,.059,.747,lake)
 for(let i=0;i<2;i++){
  const n=i===0?4:8,r=1.763/n,y=i?1.083:0,stem=i?.436:.597
  line(n+1,r*2,x=>{
   b(g,x,y+stem/2,0,.131,stem+.061,.493,sand)
   b(g,x,y+stem,0,.186,.08,.568,milk)
   b(g,x,y+.069,0,.201,.142,.582,brick)
  })
  line(n,r*2,x=>{
   for(let j=0;j<9;j++){
    const q=P*(j+.5)/9
    b(g,x+r*cos(q),y+stem+r*sin(q),0,.104,r*.396,.5,j%2?peach:sand,0,0,q)
   }
  })
  b(g,0,y+stem+r,0,3.814,.133,.584,milk)
 }
 for(let s of S)b(g,0,1.875,s*.257,3.809,.113,.056,brick)
 b(g,0,1.831,0,3.77,.061,.413,lake)
 for(let j of S)for(let k of S)bush(g,1.498*j,0,.719*k,.208)
},lawn)
// Fairground machines
add('chairs','飞椅花冠塔',3,3,g=>{
 plinth(g,0,1.307)
 rad(g,0,.229,0,.247,1.994,tomato)
 for(let i=0;i<7;i++)rad(g,0,.347+i*.23,0,.259,.082,milk)
 const t=spin(G(g,0,2.006,0),'y',.91)
 rad(t,0,0,0,1.083,.143,pink,24)
 goldRoof(t,0,.129,0,1.098,.684,red)
 chains(t,0,.011,0,1.082,24,bay)
 circle(10,.854,(x,z,q,i)=>{
  const m=G(t,x,0,z,q)
  for(let k of S)bar(m,k*.106,0,0,k*.106,-.931,.318,.018,slate)
  b(m,0,-.946,.335,.298,.079,.25,i%2?blue:gold)
  b(m,-.126,-.839,.335,.055,.21,.25,i%2?blue:gold)
 })
 star(t,0,1.043,0,.223)
},tile)
add('galleon','摇摆探险船',4,3,g=>{
 b(g,0,.043,0,3.719,.086,2.327,lake)
 for(let k of S){
  for(let s of S)bar(g,s*1.106,.09,.671*k,0,1.932,.671*k,.114,bay)
  b(g,0,.147,k*.672,2.663,.18,.361,milk)
  disc(g,0,1.929,k*.724,.185,gold,.176)
  disc(g,0,1.929,k*.59,.091,ink,.235)
 }
 c(g,0,1.929,0,.066,.066,1.45,wood,12,H)
 const t=motion(G(g,0,1.933,0),'sway',1.476,.709)
 for(let k of S)for(let s of S)bar(t,s*.998,-1.141,.342*k,0,0,.342*k,.041,oak)
 hip(t,0,-1.575,0,1.736,.425,.489,oak,2.43,.77)
 b(t,0,-1.139,0,2.481,.083,.81,gold)
 line(6,.353,x=>{b(t,x,-1.009,0,.075,.216,.726,red);disc(t,x,-1.279,.364,.068,milk)})
 pennant(t,1.009,-1.103,0,tomato)
 cornerLamps(g,4,3)
},pier)
add('cups','茶杯旋舞场',3,3,g=>{
 plinth(g,0,1.379,24)
 const t=spin(G(g,0,.251,0),'y',.704)
 rad(t,0,0,0,1.201,.089,mint,24)
 drum(t,0,.078,0,.237,.863,pink,milk,5)
 spire(t,0,.94,0,.468,.563,red)
 circle(6,.795,(x,z,q,i)=>{
  const u=spin(G(t,x,.079,z,q),'y',-1.53)
  rad(u,0,0,0,.317,.066,milk)
  c(u,0,.179,0,.293,.193,.261,[blue,red,jade][i%3],14)
  ring(u,.28,.196,0,.093,.032,gold)
  rad(u,0,.301,0,.288,.039,milk)
  rad(u,0,.335,0,.253,.012,oak)
 })
},lawn)
add('circus','星糖马戏团',3,3,g=>{
 rad(g,0,0,0,1.157,.926,red,24)
 circle(24,1.145,(x,z,q,i)=>{
  b(g,x,.458,z,.293,.89,.061,i%2?milk:red,q)
  bead(g,x,.819,z,.048,gold)
 })
 for(let i=0;i<2;i++){
  const r=1.327-i*.506
  c(g,0,1.104+i*.383,0,r-.589,r,.496,i?tomato:red,24)
  circle(12,r,(x,z,q)=>bar(g,x,.873+i*.382,z,x*(1-.589/r),1.364+i*.382,z*(1-.589/r),.043,milk))
 }
 rad(g,0,1.732,0,.251,.098,lemon)
 spire(g,0,1.831,0,.314,.342,bay)
 pennant(g,0,2.261,0)
 arch(g,0,.019,1.193,.746,.852,gold,ink)
 canopy(g,0,.839,1.184,.885,bay,.221)
 for(let s of S)star(g,.758*s,.608,.929,.186,gold)
})
add('drop','云梯观光塔',3,3,g=>{
 plinth(g,0,1.251)
 drum(g,0,.224,0,.823,.687,milk,blue,9)
 for(let s of S)for(let j of S)b(g,s*.305,2.403,j*.305,.124,3.203,.121,j===1?red:blue)
 for(let i=0;i<6;i++)for(let s of S){
  bar(g,-.305,1+i*.486,s*.305,.305,1.468+i*.486,s*.305,.046,slate)
  bar(g,s*.305,1+i*.486,.305,s*.305,1.465+i*.486,-.305,.046,gold)
 }
 const t=motion(G(g,0,2.369,0),'float',1.107,1.123)
 rad(t,0,0,0,.752,.127,gold)
 circle(12,.595,(x,z,q)=>b(t,x,.259,z,.231,.225,.222,tomato,q))
 rail(t,0,.139,.703,.427,milk)
 goldRoof(g,0,3.937,0,.709,.697,blue)
 pennant(g,0,4.731,0)
},tile)


// New skyline
add('airship','云鲸飞艇港',4,3,g=>{
 wing(g,0,-.467,2.694,1.123,2,milk,blue,'flat','glass')
 b(g,0,1.369,-.183,3.341,.121,1.666,slate)
 line(10,.302,x=>b(g,x,1.448,.503,.164,.031,.078,lemon))
 for(let s of S){b(g,1.427*s,.686,-.071,.149,1.376,.692,ink);rail(g,s*1.377,1.443,-.181,.981,milk,H)}
 const t=motion(G(g,-.047,2.673,0),'float',.926,.147)
 a(t,0,0,0,1.633,.612,.615,lemon,1)
 a(t,0,-.176,0,1.501,.489,.561,tomato,1)
 for(let j=-2;j<=2;j++)ring(t,j*.455,0,0,.606*Math.sqrt(1-(j*.455/1.615)**2),.026,milk,28,0,H)
 b(t,-1.266,.244,0,.501,.758,.103,red,0,0,.331)
 b(t,-1.268,.024,0,.547,.064,1.322,red)
 b(t,0,-.716,0,.769,.273,.396,oak)
 for(let s of S)line(4,.174,x=>pane(t,x,-.674,.201*s,.135,.119,s>0?0:P,milk,glass,false))
 for(let s of S){
  c(t,-.309,-.498,s*.491,.122,.122,.317,ink,10,0,H)
  const r=spin(G(t,-.482,-.496,.491*s),'x',5.41)
  b(r,0,0,0,.048,.507,.076,copper)
 }
 steps(g,0,0,.531,1.028,4)
 cornerLamps(g,4,3)
},plaza)
add('orbit','星轨航天馆',3,3,g=>{
 plinth(g,0,1.282)
 drum(g,0,.23,0,.987,.871,milk,ink,12)
 c(g,0,1.352,0,.367,1.052,.567,blue,20)
 rad(g,0,1.611,0,.41,.163,gold)
 const t=motion(G(g,0,1.886,0),'float',1.9,.106)
 rad(t,0,.21,0,.386,1.154,milk,16)
 goldRoof(t,0,1.357,0,.393,.742,red)
 for(let i of S){
  disc(t,0,.964,i*.367,.196,bay,.066);ring(t,0,.964,i*.404,.188,.036,gold)
  b(t,.376*i,.337,0,.296,.698,.098,tomato,0,0,i*.411)
 }
 rad(t,0,.041,0,.237,.229,ink)
 const planets=spin(G(g,0,2.223,0,0,0,.164),'y',.82)
 ring(planets,0,0,0,1.023,.023,light,36,H)
 for(let s of S)bead(planets,1.023*s,0,0,s>0?.183:.127,s>0?pink:lake)
},tile)
add('atlas','经纬地球馆',3,3,g=>{
 plinth(g,0,1.33)
 drum(g,0,.242,0,1.037,.751,sand,slate,12)
 c(g,0,1.183,0,.498,1.141,.409,pine,24)
 const t=G(g,0,2.337,0,0,0,-.344)
 ring(t,0,0,0,1.07,.058,gold,32)
 b(t,0,0,0,.074,2.321,.068,gold)
 const planet=spin(G(t),'y',.403)
 a(planet,0,0,0,.899,.899,.899,bay,2)
 for(let i of [-2,-1,0,1,2])ring(planet,0,i*.292,0,Math.sqrt(.812-(i*.292)**2),.014,light,32,H)
 for(let j=0;j<5;j++)ring(planet,0,0,0,.902,.013,light,32,0,j*P/5)
 for(const [u,v,r] of [[0,.18,.25],[.17,-.19,.224],[.44,.396,.34],[.913,.25,.264],[1.161,-.602,.171],[3,.288,.344],[3.176,-.284,.237],[4.292,.355,.301],[4.525,-.035,.29]]){
  const m=G(planet,0,0,0,u,v)
  a(m,0,0,.877,r,r*1.13,.093,leaf)
 }
})
add('pearl','珍珠旋转餐厅',3,3,g=>{
 plinth(g,0,1.251)
 for(let s of S)for(let k of S)bar(g,.812*s,.299,.812*k,.21*s,2.576,.21*k,.141,milk)
 c(g,0,1.608,0,.253,.451,2.916,slate,12)
 for(let y of [.687,2.317])rad(g,0,y,0,.49,.173,red)
 const t=spin(G(g,0,2.696,0),'y',.349)
 c(t,0,.214,0,1.132,.426,.518,jade,24)
 rad(t,0,.417,0,1.172,.126,sand)
 rad(t,0,.542,0,1.03,.49,glass,24)
 circle(24,1.033,(x,z,q,i)=>b(t,x,.788,z,.047,.487,.05,i%4?milk:gold,q))
 rad(t,0,1.005,0,1.17,.091,tomato)
 dome(t,0,1.087,0,.967,milk,.386)
 rad(g,0,4.187,0,.054,.593,red)
 bead(g,0,4.811,0,.094,light)
 cornerLamps(g,3,3)
},plaza)
add('crown','金穗大厦',3,3,g=>{
 for(let i=0;i<5;i++){
  const w=2.142-i*.309,h=1.122,y=.976*i
  b(g,0,y+.519,0,w,h,w*.779,ink)
  for(let q=0;q<4;q++){
   const t=G(g,0,y,0,q*H),s=q%2?w*.779:w,z=q%2?w/2:w*.39
   b(t,0,.534,z,s-.084,.863,.024,glass)
   line(8,(s-.091)/7,(x,j)=>b(t,x,.556,z+.024,.034,1.126,.037,j%3===0?gold:sand))
   for(let u of [.321,.679])b(t,0,u,z+.014,s,.039,.023,slate)
  }
  b(g,0,y+1.079,0,w+.039,.095,w*.785,gold)
 }
 hip(g,0,5.011,0,.902,.694,.749,copper,.271,.232)
 rad(g,0,5.703,0,.042,.462,gold)
 bead(g,0,6.181,0,.074,'#fff193')
 door(g,0,.037,.892,.513,.747,0,gold)
 canopy(g,0,.788,.886,.904,pine)
 cornerLamps(g,3,3)
},plaza)
add('halo','日晷之环',3,2,g=>{
 b(g,0,.127,0,2.641,.246,1.321,milk)
 b(g,0,.289,0,2.431,.127,1.078,bay)
 for(let i=0;i<24;i++){
  const q=i*P/12,t=G(g,0,1.475,0,0,0,-q)
  b(t,0,1.072,0,.245,.41,.687,glass)
  for(let s of S)b(t,0,1.074,.367*s,.236,.311,.059,i%4?jade:gold)
  b(t,0,1.285,0,.344,.054,.838,milk)
  b(t,0,.862,0,.224,.045,.791,milk)
 }
 const t=spin(G(g,0,1.475,0),'z',-.238)
 ring(t,0,0,0,.734,.026,gold,32)
 star(t,0,.709,0,.163,lemon)
 star(t,0,-.709,0,.095,milk)
 steps(g,0,.002,.931,1.139,4)
},tile)
add('sails','三桅帆船楼',4,3,g=>{
 for(let i=0;i<3;i++){
  const x=(i-1)*1.079,h=[2.353,3.613,1.814][i],n=[6,9,5][i]
  const t=G(g,x,0,-.106+i*.078)
  b(t,-.421,h*.559,-.162,.121,h*1.119,.659,milk)
  for(let j=0;j<n;j++){
   const w=.979-.766*(j/n)**2,d=1.396-.879*(j/n)
   b(t,w/2-.431,(j+.5)*h/n,0,w,h/n,d,i%2?bay:glass)
   b(t,w/2-.431,(j+1)*h/n,0,w+.056,.063,d+.075,milk)
   b(t,w-.469,(j+.5)*h/n,0,.066,h/n,d+.087,light)
  }
  pennant(t,-.429,h*1.115,-.222)
 }
 b(g,0,.123,.863,3.606,.231,.482,sand)
 rail(g,0,.232,1.087,3.476,milk)
 for(let s of S)parasol(g,s*1.181,.233,.839,.29,red)
},'#50c7d7')
// Storybook destinations
add('glacier','极光冰宫',4,3,g=>{
 plinth(g,0,1.229,8)
 wing(g,0,-.227,1.498,1.273,2,'#b4ebff',blue,'gable','arch',.245)
 for(let i of S){
  guard(g,1.26*i,-.386,1.854,mint,blue)
  guard(g,.939*i,.761,1.084,'#baeaff',jade)
 }
 drum(g,0,1.837,-.491,.41,.763,milk,bay,8)
 spire(g,0,2.544,-.491,.597,1.211,lake,8)
 for(let j of [-2,-1,0,1,2]){
  const q=G(g,j*.346,1.43,.604,0,0,-j*.296)
  c(q,0,.191,0,0,.102,.526,light,6)
 }
 steps(g,0,0,1.314,.819,5)
 tree(g,1.639,0,.676,.832,1);tree(g,-1.639,0,.831,.712,1)
},'#dbe9ed')
add('organ','流光管风琴厅',4,2,g=>{
 wing(g,0,-.083,3.332,1.116,1,wood,red,'flat','arch')
 line(17,.182,(x,i)=>{
  const h=1.078+.548*cos(i*.778)+.399*cos(i*.191)
  rad(g,x,.694,-.104,.082,h,gold,9)
  rad(g,x,h+.667,-.104,.089,.089,sand,9)
  rad(g,x,h+.756,-.104,.069,.012,ink,9)
  b(g,x,.856,-.02,.079,.108,.022,oak)
  const key=motion(G(g,x,.726,.591),'hop',2,.081,i*.649)
  b(key,0,0,0,.174,.064,.488,milk)
  if(i%7!==2&&i%7!==6&&i!==16)b(key,.091,.088,-.106,.073,.091,.229,ink)
 })
 for(let s of S)lamp(g,1.744*s,0,.689)
},tile)
add('book','翻页故事馆',3,3,g=>{
 wing(g,0,-.117,2.354,1.554,2,sand,red,'flat','arch')
 for(let s of S){
  const t=G(g,0,1.364,-.147,0,0,.294*s)
  b(t,s*.694,0,0,1.389,.124,1.965,red)
  b(t,s*.675,.144,0,1.324,.192,1.828,milk)
  line(7,.186,z=>b(t,s*.67,.249,z,.893,.016,.027,copper))
  tree(g,1.17*s,0,1.051,.751,2)
 }
 for(let j=0;j<3;j++){
  const t=motion(G(g,(j-1)*.497,2.029+.239*(j%2),-.27),'float',1.841,.118,j*1.371)
  star(t,0,0,0,.144,j===1?tomato:gold)
 }
 canopy(g,0,.662,.706,.837,red)
 entry(g,0,1.404,.787,5)
})
add('canal','拱桥商街',4,2,g=>{
 b(g,0,.027,0,3.902,.047,1.871,'#36b9d2')
 for(let s of S){
  b(g,s*1.394,.297,0,.983,.573,1.776,sand)
  steps(g,s*1.446,.579,.914,.644,5)
 }
 for(let j=0;j<19;j++){
  const q=P*(j+.5)/19
  b(g,.968*cos(q),.064+.959*sin(q),0,.183,.216,1.348,milk,0,0,q)
 }
 line(5,.69,(x,i)=>{
  const y=[.804,1.016,1.118,1.016,.804][i]
  b(g,x,y*.5+.261,0,.699,y-.488,.886,brick)
  wing(g,x,-.113,.646,.863,1,[sand,peach,mint,pink,lemon][i],i%2?pine:tomato,'gable','plain',y,true,.573)
  b(g,x,y,.523,.69,.067,.427,oak)
  rail(g,x,y+.04,.722,.671,milk)
 })
},pier)
add('bridge','赤霞悬索桥',4,2,g=>{
 b(g,0,.031,0,3.889,.064,1.857,lake)
 b(g,0,.474,0,3.882,.131,.803,slate)
 for(let s of S){
  for(let k of S){
   b(g,s*1.067,.937,.447*k,.137,1.833,.129,red)
   b(g,s*1.067,.201,.447*k,.262,.397,.264,milk)
   b(g,1.067*s,1.862,.447*k,.161,.119,.146,gold)
  }
  for(let h of [1.323,1.728])b(g,1.067*s,h,0,.129,.118,.848,red)
  let last
  line(27,.142,x=>{
   const y=Math.abs(x)<1.088?.829+.862*x*x:1.855-1.512*(Math.abs(x)-1.066)
   if(last)bar(g,last[0],last[1],.442*s,x,y,.442*s,.036,red)
   b(g,x,(y+.541)/2,.445*s,.016,y-.54,.017,milk)
   last=[x,y]
  })
 }
 line(13,.282,x=>b(g,x,.547,0,.167,.015,.024,lemon))
},stone)
add('luna','月兔许愿台',3,3,g=>{
 plinth(g,0,1.261)
 drum(g,0,.245,0,.965,.523,lilac,milk,10)
 c(g,0,.862,0,1.104,.884,.224,violet,20)
 const t=G(g,0,1.851,-.194,0,0,-.461)
 for(let j=0;j<17;j++){
  let q=(j-8)*.245,r=.053+.194*cos((j-8)*.191)
  bead(t,.912*sin(q),-.912*cos(q),0,r,gold)
 }
 const bunny=motion(G(g,.127,.98,.238),'hop',1.728,.194)
 a(bunny,0,.246,0,.241,.327,.201,milk)
 bead(bunny,0,.615,0,.293,milk)
 for(let s of S){
  a(bunny,s*.135,.986,0,.094,.281,.097,milk).rotation.z=-.19*s
  a(bunny,s*.135,.986,.075,.045,.206,.043,pink).rotation.z=-.19*s
  bead(bunny,s*.103,.625,.247,.029,ink)
  a(bunny,s*.126,.069,.106,.103,.065,.132,milk)
 }
 bead(bunny,0,.568,.267,.031,pink)
 circle(10,.963,(x,z,q,i)=>bead(g,x,.997,z,.085,i%2?light:'#fff193'))
},tile)
add('lotuslight','曙光水晶殿',3,3,g=>{
 plinth(g,0,1.336,8)
 drum(g,0,.231,0,.874,.874,slate,gold,12)
 circle(8,1.003,(x,z,q,i)=>{
  const t=G(g,x,.245,z,q)
  c(t,0,.695,0,.144,.226,1.379,mint,6)
  c(t,0,1.937,0,.006,.264,.726,i%2?lake:blue,6)
  rad(t,0,1.381,0,.195,.196,gold,6)
 },P/8)
 const t=spin(G(g,0,1.136,0),'y',.617)
 c(t,0,.513,0,.704,.303,1.013,bay,8)
 c(t,0,1.357,0,.026,.711,.7,lake,8)
 circle(8,.693,(x,z)=>bar(t,x,1.008,z,0,1.712,0,.034,gold))
 ring(t,0,.988,0,.741,.032,light,24,H)
 star(t,0,1.893,0,.192,gold)
},plaza)

add('tidalorrery','潮汐星仪',3,3,g=>{
 plinth(g,0,1.28,32)
 drum(g,0,.24,0,.84,.51,bay,gold,12)
 rad(g,0,.75,0,.97,.092,ink,32)
 circle(12,.87,(x,z)=>bead(g,x,.852,z,.044,light))
 c(g,0,.99,0,.1,.37,.32,gold)
 ring(g,0,1.97,0,.875,.046,gold,48)
 bead(g,0,1.97,0,.34,lake)
 ring(g,0,1.97,0,.345,.016,milk,32,H)
 const axis=spin(G(g,0,1.97,0),'y',.57)
 for(const s of S){
  const orbit=G(axis,0,0,0,0,H+s*.52)
  ring(orbit,0,0,0,.68,.022,s>0?gold:mint,40)
  bead(orbit,s*.68,0,0,.116,s>0?tomato:lemon)
 }
 star(g,0,2.99,0,.17,lemon)
 for(const s of S)lamp(g,s*1.12,0,1.08,.72)
},plaza)
