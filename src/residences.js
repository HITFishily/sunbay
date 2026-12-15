import {b,c,a,G,hip,roof,bar,pane,door,tree,bush,flower,ring,spin,P,H,S,sin,cos,milk,sand,snow,ink,slate,bay,blue,lake,glass,light,red,tomato,peach,pink,lemon,gold,copper,oak,wood,mint,jade,pine,leaf,lilac,violet,brick,line,circle,rad,bead,disc,motion,lot,lawn,stone,pier,tile,plaza,entry,pot,border,lamp,rail,canopy,roundel,arch,steps,gable,cap,chimney,dome,spire,drum,balcony,wing,parasol,pennant,star,cat} from './atelier.js'

export const residences=[]
const add=(id,name,w,d,fn,base=lawn)=>lot(residences,id,name,w,d,base,fn)

add('spruce','雪岭三角屋',2,2,g=>{
 b(g,0,.056,.016,1.68,.11,1.51,oak)
 gable(g,0,.11,-.115,1.55,1.17,1.59,pine,copper)
 roof(g,0,.124,.48,1.41,1.48,.033,glass)
 for(const s of S){
  bar(g,s*.71,.117,.51,0,1.637,.51,.052,milk)
  b(g,s*.29,.539,.515,.04,.837,.04,milk)
  tree(g,s*.79,0,.56,.53,1)
 }
 b(g,0,.813,.532,.823,.042,.045,milk)
 door(g,0,.113,.512,.376,.583,0,red)
 chimney(g,-.24,1.054,-.401)
 for(const s of S)line(4,.213,z=>bar(g,s*.759,.141,z-.098,s*.061,1.611,z-.098,.024,jade))
 entry(g,0,.93)
 for(let i of S)pot(g,.51*i,.11,.645,.092,lemon)
})
add('lichen','苔原烟囱屋',3,2,g=>{
 wing(g,-.32,-.18,1.61,1.15,1,oak,leaf,'gable','timber')
 wing(g,.825,-.05,.78,1.01,1,sand,pine,'gable','shutter')
 line(6,.18,(v,i)=>{bush(g,-.3+v,1.12-Math.abs(v)*.67,-.26,.136);flower(g,-.3+v,1.24-Math.abs(v)*.67,-.25,lemon,.044)})
 chimney(g,-.64,.945,-.47)
 const puff=motion(G(g,-.64,1.64,-.47),'float',1.75,.074)
 for(let i=0;i<3;i++)bead(puff,i*.103,i*.115,0,.065+i*.019,['#f9d9b3',milk,snow][i])
 border(g,3,2,2);entry(g,-.32,.918,.412,5)
 tree(g,1.25,0,-.46,.7,1)
})
add('fjords','峡湾彩屋',3,2,g=>{
 line(3,.893,(x,i)=>{
  const k=[red,lemon,jade][i],z=i===1?-.242:-.115
  wing(g,x,z,.815,1.11,i===1?3:2,k,ink,'gable','plain')
  entry(g,x,.93,.337,5)
  if(i!==1)balcony(g,x,.607,z+.555,.725,milk,true)
 })
 border(g,3,2,1)
})
add('log','松林瞭望居',2,3,g=>{
 for(const i of S)for(const j of S){
  b(g,i*.43,.522,j*.435-.15,.107,1.042,.105,oak)
  bar(g,i*.42,.041,j*.43-.15,-i*.42,.947,j*.43-.15,.05,wood)
 }
 b(g,0,1,-.09,1.58,.112,1.42,copper)
 wing(g,0,-.234,1.223,1.058,1,sand,red,'hip','glass',1.061)
 rail(g,0,1.064,.591,1.47,wood)
 for(const i of S)rail(g,i*.757,1.064,-.103,1.347,wood,H)
 for(let i=0;i<9;i++)b(g,0,.059*(i+1),1.29-.093*i,.49,.118*(i+1),.101,oak)
 tree(g,-.52,0,-.99,1.39,1);tree(g,.61,0,1,1.07,1)
 pennant(g,0,2.07,-.21)
})
add('stilts','潮汐高脚屋',3,2,g=>{
 b(g,0,.02,0,2.85,.041,1.84,'#32bdc5')
 for(const x of [-1,0,1])for(const z of [-.67,.447])rad(g,x,0,z,.074,.447,wood)
 b(g,0,.449,-.125,2.45,.103,1.516,pier)
 wing(g,-.371,-.2,1.382,.921,1,peach,bay,'hip','shutter',.506)
 rail(g,-.772,.502,.587,.802,milk);rail(g,.79,.502,.587,.73,milk)
 parasol(g,.768,.513,-.16,.396,red)
 ring(g,.75,.623,.62,.133,.038,tomato,18)
 steps(g,0,.025,.937,.719,4,oak)
 for(let i of S)rad(g,.39*i,.019,.856,.057,.485,wood)
})
add('hutong','槐香四合院',3,3,g=>{
 wing(g,0,-.841,2.41,.808,1,milk,slate,'east','timber')
 for(const s of S){
  const t=G(g,s*.981,0,.31,-s*H)
  wing(t,0,0,1.42,.626,1,milk,slate,'east','timber')
  b(g,s*.893,.205,1.163,.957,.408,.145,milk)
  b(g,s*.893,.436,1.163,.99,.053,.202,slate)
  a(g,s*.345,.409,1.235,.083,.12,.083,red)
 }
 door(g,0,0,1.144,.54,.6,0,red,wood)
 cap(g,0,.614,1.165,.589,.225,.25,slate,'east')
 tree(g,-.314,0,.236,.905,3)
 entry(g,0,1.393,.583,2)
},stone)
add('lanterns','灯笼町屋',2,2,g=>{
 wing(g,0,-.175,1.493,1.216,2,sand,pine,'east','timber')
 cap(g,0,.636,.403,1.51,.302,.208,pine,'hip')
 line(10,.14,x=>b(g,x,.907,.49,.021,.427,.025,wood))
 for(let i of S){
  a(g,i*.578,.444,.633,.081,.125,.082,red)
  b(g,i*.578,.337,.633,.069,.061,.071,gold)
  pot(g,i*.74,0,.74)
 }
 entry(g,0,.93,.457)
},pier)
add('crane','白鹤水榭',3,3,g=>{
 b(g,0,.019,0,2.826,.042,2.85,'#48bcac')
 b(g,-.277,.108,-.377,1.983,.168,1.853,tile)
 drum(g,-.289,.192,-.426,.68,.842,milk,wood)
 cap(g,-.289,1.049,-.426,1.279,1.287,.517,slate,'east')
 cap(g,-.289,1.541,-.426,.834,.65,.434,pine,'east')
 for(let i of S)rail(g,-.292+.44*i,.203,.48,.518,red)
 line(9,.127,(z,i)=>b(g,-.285,.145-.059*cos(P*i/4),.785+z,.538,.1,.13,oak))
 for(let j=0;j<5;j++)rad(g,.617+.231*sin(j*1.82),.043,.55+.163*j,.127,.02,pine,10)
 tree(g,1.02,.078,-.814,.896,3);bush(g,.984,.037,-.77,.371)
},tile)
add('bamboo','竹影长廊',3,2,g=>{
 wing(g,-.337,-.18,1.68,1.118,1,milk,wood,'hip','timber')
 wing(g,.835,-.213,.742,1.099,2,peach,slate,'east','arch')
 b(g,-.325,.064,.561,1.86,.112,.559,copper)
 line(6,.311,x=>b(g,x-.349,.41,.703,.039,.622,.039,wood))
 b(g,-.337,.722,.624,1.958,.065,.555,slate,0,.17)
 line(5,.078,(x,i)=>{
  const h=.643+.138*(i%3)
  rad(g,1.05+x,0,.617,h*.032,h,pine,7)
  a(g,1.08+x,h,.617,.058,.156,.071,leaf)
 })
})
add('sloped','山茶坡屋',3,3,g=>{
 for(let i=0;i<3;i++){
  const x=(i-1)*.811,z=.478-i*.489
  b(g,x,.159*i,z,.882,.316*i+.01,1.234,slate)
  wing(g,x,z,.795,1.267,1, milk,[tomato,red,wood][i],'gable','shutter',i*.32)
  pot(g,x+.232,i*.321,z+.761)
 }
 steps(g,.76,0,1.347,.771,13)
 tree(g,-.848,0,-.77,1.13,3);border(g,3,3,2)
})
add('aegean','爱琴蓝顶屋',3,2,g=>{
 wing(g,.43,-.227,1.401,1.08,1,snow,blue,'flat','arch')
 wing(g,-.647,-.151,.97,1.227,2,snow,blue,'flat','shutter')
 dome(g,-.647,1.304,-.134,.482,blue)
 for(let i=0;i<8;i++)b(g,-.084+i*.139,.043*(8-i),.51,.142,.086*(8-i),.336,milk)
 pot(g,.921,.7,-.368);rail(g,.565,.699,.311,.948,blue)
 border(g,3,2,1)
},tile)
add('cliff','蓝湾泳池墅',3,3,g=>{
 wing(g,-.43,-.44,1.751,1.382,1,milk,oak,'flat','glass')
 wing(g,-.727,-.61,1.037,.913,1,snow,pine,'flat','glass',.703)
 b(g,.562,.099,.071,1.17,.203,2.481,tile)
 b(g,.613,.205,.207,.884,.025,1.91,'#25b9d4')
 line(3,.22,(u,i)=>b(g,.632+u,.221,.11+i*.177,.168,.009,.026,snow))
 parasol(g,-.874,0,.862,.455,tomato)
 for(const s of S)b(g,-.833+.179*s,.137,.781,.177,.082,.526,milk)
 tree(g,1.24,0,-1.077,1,2)
},pier)
add('riad','橙花庭邸',3,3,g=>{
 wing(g,0,-.77,2.327,1.081,2,peach,red,'flat','arch')
 for(let s of S){
  drum(g,s*.889,0,.216,.403,.948,sand,milk,7)
  dome(g,s*.889,.95,.216,.449,jade)
  tree(g,s*.999,0,1,.854,2)
 }
 rad(g,0,.003,.712,.41,.149,milk,8)
 rad(g,0,.145,.712,.343,.011,lake,8)
 rad(g,0,.145,.712,.066,.17,sand)
 bead(g,0,.361,.712,.087,light)
 canopy(g,0,.566,-.208,.776,jade)
},tile)
add('trulli','石帽小院',3,2,g=>{
 line(3,.823,(x,i)=>{
  const r=i===1?.533:.412,h=i===1?.936:.614,z=i===1?-.214:.023
  drum(g,x,0,z,r,h,milk,sand,6)
  for(let j=0;j<5;j++)c(g,x,h+(j+.5)*.157,z,(r+.06)*(.8-.2*j),(r+.06)*(1-.2*j)+.019,.165,j%2?ink:slate,14)
  bead(g,x,h+.813,z,.078,milk)
  if(i===1)door(g,0,0,z+r+.063,.424,.62,0,pine)
 })
 entry(g,0,.907,.405,4);border(g,3,2,2)
})
add('hacienda','红瓦拱廊宅',3,2,g=>{
 wing(g,.31,-.31,1.748,.912,1,'#ffdc86',tomato,'hip','shutter')
 wing(g,-.921,-.113,.719,1.24,2,milk,brick,'hip','arch')
 line(5,.426,x=>rad(g,x+.31,0,.472,.036,.534,milk,10))
 cap(g,.31,.559,.352,1.853,.385,.177,brick)
 balcony(g,-.921,.648,.517,.717,ink,true)
 border(g,3,2,1)
},stone)
add('deco','翡翠摩登楼',2,2,g=>{
 for(const [w,d,y,n] of [[1.517,1.21,0,2],[1.21,1.014,1.21,2],[.86,.815,2.42,1]]){
  wing(g,0,-.094,w,d,n,mint,pine,'flat','glass',y,y===0,.571)
  for(const v of S)b(g,v*(w/2-.111),y+.56*n/2,-.09+d/2,.078,.62*n,.108,milk)
 }
 for(let j=-2;j<=2;j++)b(g,j*.129,3.097,-.155,.11,.63-.15*Math.abs(j),.454,j%2?pine:gold)
 canopy(g,0,.522,.511,.769,pine);border(g,2,2,1)
},plaza)
add('helix','风旋公寓',3,3,g=>{
 for(let i=0;i<8;i++){
  const t=G(g,0,i*.459,-.031,.191*i)
  b(t,0,.218,0,1.49,.451,1.127,glass)
  b(t,0,.438,0,1.779,.075,1.451,i%3===1?mint:snow)
  for(let s of S){
   line(7,.232,x=>b(t,x,.225,.564*s,.024,.399,.021,ink))
   line(4,.308,z=>b(t,.746*s,.225,z,.021,.399,.025,milk))
   b(t,s*.716,.202,s*.495,.074,.41,.151,milk)
  }
 }
 door(g,0,0,.575,.444,.429,0,jade)
 rad(g,0,3.69,0,.392,.292,pine);rad(g,0,3.94,0,.442,.068,snow)
 for(const s of S)tree(g,s*1.181,0,.871,1.061,2)
 border(g,3,3,1)
},tile)
add('skywalk','云端连廊宅',3,2,g=>{
 for(let s of S){
  wing(g,s*.849,-.106,.811,1.2,s>0?5:4,s>0?lilac:peach,slate,'flat','glass')
  for(let i=1;i<4;i++)balcony(g,.849*s,.62*i,.481,.746,milk,i%2)
  tree(g,s*1.271,0,.546,.622,2)
 }
 b(g,0,1.814,-.076,1,.4,.52,glass)
 for(let y of [1.598,2.031])b(g,0,y,-.076,1,.08,.63,milk)
 line(5,.166,x=>b(g,x,1.805,.196,.026,.414,.024,milk))
},stone)
add('terrace','橄榄阶庭',3,3,g=>{
 for(let i=0;i<4;i++){
  let w=2.29-.339*i,z=-.041-i*.19,d=2.06-i*.386
  wing(g,-.061*i,z,w,d,1,i%2?milk:sand,pine,'flat','glass',i*.687,!i)
  if(i)line(6,.234,(u,j)=>bush(g,u-.077*i,.685*i+.014,z+d/2+.176,.116,j%2?leaf:'#30a364'))
  if(i===3)parasol(g,-.07,2.755,-.581,.343,gold)
 }
 border(g,3,3,2)
})
add('capsule','积木胶囊楼',2,2,g=>{
 b(g,0,1.431,0,.831,2.862,.862,slate)
 for(let i=0;i<5;i++)for(let j=0;j<4;j++){
  let t=G(g,0,i*.55,0,j*H),x=i%2?.141:-.141
  b(t,x,.256,.541,.623,.503,.655,[milk,peach,lemon,mint][(j+i)%4])
  roundel(t,x,.257,.88,.17,ink)
 }
 door(g,0,0,.89,.319,.469,0,red)
 rad(g,0,2.856,0,.394,.157,ink);bead(g,0,3.119,0,.15,light)
},plaza)
add('acorn','橡果精灵屋',2,2,g=>{
 a(g,0,.561,-.134,.681,.617,.671,sand,1)
 rad(g,0,0,-.134,.568,.57,sand,14);b(g,0,.295,.425,.376,.589,.191,sand)
 c(g,0,1.072,-.134,.537,.817,.428,oak,16)
 a(g,0,1.237,-.134,.603,.259,.608,copper)
 bar(g,0,1.357,-.134,.116,1.681,-.134,.105,wood)
 a(g,-.126,1.578,-.134,.224,.066,.112,leaf).rotation.z=-.316
 circle(14,.732,(x,z,q,i)=>bead(g,x,.936,z-.134,.091,i%2?copper:wood))
 for(const s of S)roundel(g,.399*s,.641,.416,.115,wood)
 door(g,0,.002,.507,.328,.54,0,jade)
 entry(g,0,.919);border(g,2,2,2)
})
add('treeloft','榕树上的家',3,3,g=>{
 c(g,0,.858,-.25,.199,.344,1.764,wood,9)
 for(let i of S){
  bar(g,0,.428,-.25,.676*i,1.249,-.092,.155,oak)
  a(g,.697*i,1.725,-.659,.649,.698,.638,pine)
  a(g,.678*i,2.087,-.564,.554,.487,.594,leaf)
  a(g,.527*i,2.336,-.447,.373,.326,.357,'#94c942')
 }
 b(g,0,1.131,.09,1.98,.123,1.434,copper)
 wing(g,0,-.044,1.268,1.108,1,sand,red,'gable','timber',1.19)
 for(let s of S){
  rail(g,s*.609,1.189,.76,.681,milk)
  bar(g,s*.167,.04,1.24,s*.167,1.143,.784,.039,oak)
 }
 for(let i=0;i<8;i++)b(g,0,.126+i*.14,1.20-i*.057,.363,.037,.056,sand)
 border(g,3,3,2)
})
add('honey','蜂巢别馆',2,2,g=>{
 for(let j=0;j<7;j++){
  const r=.734-.033*(j-2.1)**2
  c(g,0,.106+j*.194,-.067,r-.034,r,.201,j%2?gold:lemon,12)
 }
 for(let i of S){
  roundel(g,.385*i,.733,.508,.14,wood)
  pot(g,.669*i,0,.615)
 }
 door(g,0,0,.659,.359,.554,0,red)
 const t=spin(G(g,0,1.298,-.01),'y',1.51)
 a(t,.742,0,0,.082,.076,.146,gold)
 a(t,.742,0,.007,.084,.077,.049,wood)
 for(let s of S)a(t,.742+s*.084,.066,0,.098,.028,.066,milk)
})
add('catloft','猫咪阁楼',2,2,g=>{
 wing(g,0,-.173,1.41,1.156,2,'#ffdaa7',violet,'gable','shutter')
 for(let s of S){
  c(g,.486*s,1.603,-.063,.01,.237,.578,violet,4)
  roundel(g,.368*s,1.047,.463,.117,ink)
 }
 balcony(g,0,.603,.419,1.243,milk,true)
 cat(g,0,.656,.526,1.14)
 entry(g,0,.917,.431,4);border(g,2,2,1)
})
add('shoe','小矮人靴屋',3,2,g=>{
 a(g,.301,.395,.003,.972,.423,.651,red,1)
 b(g,.186,.106,0,2.206,.194,1.241,wood)
 drum(g,-.531,.104,0,.608,1.261,tomato,sand,7)
 rad(g,-.531,1.326,0,.708,.214,lemon)
 spire(g,-.531,1.493,0,.802,.803,pine)
 for(let j=0;j<3;j++)b(g,.125,.776+j*.17,0,.151,.057,.823,milk)
 door(g,-.529,0,.683,.419,.627,0,pine)
 roundel(g,.738,.442,.578,.13,milk)
 border(g,3,2,2)
})

add('windchime','风铃小屋',2,2,g=>{
 b(g,0,.39,-.13,1.44,.78,1.16,peach)
 gable(g,0,.78,-.13,1.62,1.23,.68,jade,milk)
 roundel(g,0,1.02,.49,.146,oak)
 chimney(g,.46,.95,-.38)
 b(g,0,.046,.62,1.58,.092,.36,oak)
 door(g,0,.092,.45,.31,.54,0,wood)
 for(const s of S){
  pane(g,s*.47,.42,.45,.32,.36)
  pane(g,s*.72,.42,-.16,.45,.36,s*H)
  pot(g,s*.77,0,.82,.115,pink)
  b(g,s*.65,.72,.57,.03,.03,.28,wood)
  const bell=motion(G(g,s*.65,.72,.7),'sway',2.6,.24,s)
  c(bell,0,-.07,0,.035,.078,.115,gold,10)
  bead(bell,0,-.14,0,.027,tomato)
  b(bell,0,-.225,0,.046,.15,.014,jade)
 }
})
