import {b,c,a,G,hip,roof,bar,pane,door,tree,bush,flower,ring,spin,P,H,S,sin,cos,milk,sand,snow,ink,slate,bay,blue,lake,glass,light,red,tomato,peach,pink,lemon,gold,copper,oak,wood,mint,jade,pine,leaf,lilac,violet,brick,line,circle,rad,bead,disc,motion,lot,lawn,stone,pier,tile,plaza,entry,pot,border,lamp,rail,canopy,roundel,arch,steps,gable,cap,chimney,dome,spire,drum,balcony,wing,parasol,pennant,star,cat} from './atelier.js'

export const district=[]
const add=(id,name,w,d,fn,floor=plaza)=>lot(district,id,name,w,d,floor,fn)
function pole(g,x,z,h,col=milk){
 rad(g,x,0,z,.108,.091,slate)
 rad(g,x,.058,z,.061,h,col)
 rad(g,x,h-.079,z,.097,.118,sand)
}
function lotLights(g,w,d){
 for(let s of S)lamp(g,s*(w/2-.19),0,d/2-.18,.85)
}
function vault(g,x,y,z,w,d,col,trim=milk,rise=.46){
 const t=G(g,x,y,z)
 for(let i=0;i<12;i++){
  let l=P*i/12,r=P*(i+1)/12
  bar(t,w*.5*cos(l),rise*sin(l),0,w*.5*cos(r),rise*sin(r),0,.046,col,d)
  for(let s of S)bar(t,w*.5*cos(l),rise*sin(l),s*d/2,w*.5*cos(r),rise*sin(r),s*d/2,.062,trim)
 }
 for(let s of S)c(t,0,0,s*(d/2-.029),w/2,w/2,.027,glass,24,H).scale.z=rise
}
function windmill(g,x,z,h,size,col=milk){
 c(g,x,h/2,z,.057,.118,h,milk)
 b(g,x,h,z,.199,.181,.367,col)
 const t=spin(G(g,x,h,z+.22),'z',1.5)
 circle(3,0,(u,v,q)=>{
  const r=G(t,0,0,0,0,0,q)
  hip(r,0,.043,0,.13,size-.041,.046,col,.042,.032)
  b(r,0,size-.074,0,.062,.115,.044,tomato)
 })
 bead(t,0,0,.037,.103,red)
}
function cross(g,x,y,z,r,col){
 for(let q of [0,H])b(g,x,y,z,r,r*.31,.045,col,0,0,q)
}
// Getting around
add('cable','松峰缆车站',3,3,g=>{
 wing(g,0,-.727,2.142,1.007,2,oak,pine,'gable','timber')
 const t=G(g,.079,0,.943)
 for(let s of S)b(t,s*.608,.806,0,.107,1.589,.121,red)
 b(t,0,1.601,0,1.734,.087,.134,red)
 for(let s of S){
  bar(g,s*.361,1.469,-.401,s*.361,1.646,1.238,.029,ink)
  const r=motion(G(g,s*.361,1.568,.456+s*.237),'sway',1.812,.09,s)
  b(r,0,-.146,0,.038,.341,.046,ink)
  b(r,0,-.531,0,.5,.443,.509,s>0?tomato:lemon)
  b(r,0,-.457,0,.514,.221,.521,glass)
  for(let i of S)b(r,i*.165,-.457,.263,.03,.241,.034,milk)
  b(r,0,-.318,0,.568,.057,.57,milk)
 }
 for(let s of S)tree(g,s*1.152,0,.09,.987,1)
},lawn)
add('airport','海岛航站楼',4,3,g=>{
 wing(g,.398,-.587,2.547,1.123,1,milk,blue,'flat','glass',0,true,.848)
 vault(g,.39,.913,-.576,2.608,1.235,bay,milk,.362)
 c(g,-1.353,1.046,-.55,.221,.339,2.087,sand,10)
 for(const y of [1.696,2.264])rad(g,-1.353,y,-.55,.499,.102,milk,10)
 c(g,-1.353,2.023,-.55,.476,.373,.452,glass,10)
 rad(g,-1.353,2.366,-.55,.272,.087,blue)
 pennant(g,-1.353,2.441,-.55)
 const t=G(g,.04,.263,.717,.169)
 a(t,0,0,0,1.064,.149,.138,milk,1)
 b(t,0,-.019,0,.347,.049,1.021,blue)
 b(t,-.714,.057,0,.203,.041,.532,red)
 a(t,.794,.068,0,.187,.057,.096,ink)
 b(t,-.789,.124,0,.231,.313,.06,tomato,0,0,.37)
 for(let s of S){
  c(t,.043,-.088,.341*s,.096,.09,.261,ink,12,0,H)
  line(7,.136,x=>bead(t,x,.058,.127*s,.032,slate))
  disc(t,-.38,-.146,s*.129,.083,ink)
 }
 lotLights(g,4,3)
})
add('tram','海棠电车库',4,2,g=>{
 wing(g,-.792,-.138,1.667,1.284,1,brick,slate,'open','arch',0,true,.836)
 vault(g,-.792,.827,-.138,1.831,1.437,jade)
 for(let s of S)b(g,.886,.029,s*.215,.035,.058,2.072,ink,H)
 const t=G(g,.744,.156,.025)
 b(t,0,.282,0,1.918,.471,.625,jade)
 b(t,0,.537,0,1.905,.377,.617,lemon)
 b(t,0,.756,0,1.996,.082,.725,milk)
 for(let s of S){
  line(6,.296,x=>pane(t,x,.531,s*.309,.259,.261,s>0?0:P,wood,glass,false))
  pane(t,s*.951,.556,0,.469,.261,s*H,wood)
  disc(t,.713*s,.014,.245,.127,ink,.203)
  for(let j of S)bar(t,0,.79,0,j*.259,1.006,0,.027,ink)
 }
 b(t,0,1.012,0,.602,.036,.067,ink)
})
add('metro','地铁花园站',3,2,g=>{
 for(let s of S){
  line(3,.517,z=>pole(g,.764*s,z,.824,pine))
  rail(g,.757*s,.037,0,1.549,pine,H,.333)
 }
 vault(g,0,.83,-.076,1.746,1.464,lake,milk,.46)
 b(g,0,.027,-.07,1.345,.047,1.168,ink)
 line(5,.128,(z,i)=>b(g,0,.096-.013*i,z+.454,1.143,.104,.111,slate))
 disc(g,0,1.104,.705,.227,blue)
 for(let s of S){
  b(g,s*.074,1.104,.746,.054,.239,.049,milk)
  bar(g,s*.076,1.219,.746,0,1.084,.746,.043,milk)
  tree(g,s*1.152,0,-.453,1.012,2)
  lamp(g,s*1.149,0,.672)
 }
},tile)
add('charge','电能补给站',3,2,g=>{
 wing(g,-.827,-.058,.87,1.139,1,mint,pine,'flat','glass')
 line(3,.496,x=>{
  b(g,x+.526,.302,-.204,.248,.61,.235,milk)
  b(g,x+.526,.419,-.069,.175,.177,.045,jade)
  ring(g,x+.609,.271,.02,.138,.021,ink)
  b(g,x+.526,.027,.551,.406,.023,.531,'#68b399')
  b(g,x+.526,.042,.597,.151,.009,.208,milk)
 })
 for(let s of S)pole(g,.562+s*.677,-.447,.988)
 b(g,.493,.991,-.16,1.729,.11,1.329,jade,0,.134)
 line(6,.26,x=>b(g,x+.494,1.058,-.16,.238,.032,1.151,slate,0,.134))
})
// Community and learning
add('animal','小动物救助站',3,2,g=>{
 wing(g,-.326,-.204,1.582,1.132,1,peach,tomato,'gable','shutter')
 b(g,.847,.241,-.155,.626,.476,.763,milk)
 gable(g,.847,.481,-.155,.691,.811,.354,red)
 arch(g,.847,.031,.247,.324,.411,oak,ink)
 const t=motion(G(g,.847,.121,.369),'peek',1.551,.086)
 a(t,0,0,0,.128,.111,.11,copper)
 for(let s of S){a(t,.113*s,0,0,.047,.126,.066,wood);bead(t,s*.057,.027,.094,.016,ink)}
 bead(t,0,-.008,.115,.026,ink)
 for(let i of S)rail(g,.889+i*.388,.028,.429,.798,milk,H)
 rail(g,.894,.029,.837,.78,milk)
 disc(g,-.316,.753,.443,.209,milk);cross(g,-.316,.75,.491,.302,red)
 border(g,3,2,2)
},lawn)
add('dentist','薄荷牙科',2,2,g=>{
 wing(g,0,-.174,1.429,1.153,2,snow,jade,'flat','glass')
 const t=G(g,0,1.542,-.176)
 for(let s of S){
  a(t,s*.119,.167,0,.237,.203,.232,milk)
  c(t,s*.163,-.066,0,.154,.045,.336,milk,9,0,s*.216)
 }
 cross(g,.494,1.013,.456,.279,milk)
 canopy(g,0,.609,.429,.782,jade)
 border(g,2,2,1)
},tile)
add('artschool','调色盘艺校',3,3,g=>{
 for(let i of S)wing(g,.754*i,-.472,.989,1.044,i>0?2:1,i>0?lemon:mint,i>0?tomato:jade,'gable','plain')
 wing(g,0,.039,1.012,1.279,1,milk,blue,'flat','glass')
 const t=G(g,-.034,1.037,.679,0,0,.469)
 a(t,0,0,0,.47,.323,.093,sand,1)
 circle(6,.298,(x,y,q,i)=>disc(t,x,y*.676,.087,.063,[red,tomato,gold,jade,blue,violet][i]))
 bar(g,.288,.791,.427,.753,1.625,.427,.065,wood)
 a(g,.776,1.69,.427,.069,.135,.066,red)
 for(let s of S)tree(g,.982*s,0,.852,.826,3)
 entry(g,0,1.373,.72,6)
},lawn)
add('robots','星火实验室',3,2,g=>{
 wing(g,0,-.193,2.268,1.17,2,milk,slate,'flat','glass')
 for(let i of S){
  b(g,i*.99,.642,.427,.16,1.31,.136,lemon)
  b(g,i*.89,1.429,-.112,.452,.201,.615,blue)
 }
 const t=motion(G(g,0,1.371,-.169),'sweep',1.62,.839)
 b(t,0,.339,0,.757,.566,.596,mint)
 b(t,0,.353,.292,.647,.325,.067,ink)
 for(let s of S){
  disc(t,s*.153,.364,.339,.079,light)
  b(t,s*.409,.329,0,.074,.334,.31,gold)
 }
 rad(t,0,.619,0,.022,.167,slate)
 bead(t,0,.821,0,.063,red)
 entry(g,0,.929,.444,4)
})
add('seaschool','航海学院',4,3,g=>{
 for(let s of S){
  wing(g,1.119*s,-.087,1.125,1.646,2,sand,blue,'mansard','arch')
  pennant(g,s*1.092,1.671,-.111)
  tree(g,s*1.713,0,.791,.831,2)
 }
 wing(g,0,-.523,1.3,1.294,3,milk,bay,'gable','arch')
 const t=spin(G(g,0,1.659,.256),'z',.26)
 ring(t,0,0,0,.311,.045,oak)
 circle(8,.404,(x,y)=>bar(t,0,0,0,x,y,0,.041,oak))
 disc(t,0,0,.052,.082,gold)
 steps(g,0,1e-3,.543,.977,4)
 for(const s of S)pole(g,.407*s,.349,.894)
 cap(g,0,.876,.297,.932,.418,.219,blue)
 lotLights(g,4,3)
},stone)
// Recreation
add('tennis','青柠网球社',4,3,g=>{
 wing(g,0,-1.004,2.443,.624,1,milk,jade,'hip','plain')
 b(g,0,.014,.344,3.285,.044,1.798,bay)
 for(const s of S){
  for(let j of [.61,.846])b(g,0,.043,.344+s*j,3.088,.011,.026,snow)
  for(let i of [.838,1.534])b(g,i*s,.042,.344,.024,.009,1.71,snow)
  b(g,s*.771,.046,.344,1.363,.013,.023,snow)
  lamp(g,s*1.712,0,.847)
 }
 for(let j=0;j<5;j++)b(g,0,.071+j*.047,.344,.019,.016,1.841,j===4?milk:ink)
 line(15,.131,z=>b(g,0,.158,z+.344,.018,.232,.014,ink))
 bead(g,.79,.074,.843,.048,lemon)
},lawn)
add('rinks','极光冰场',3,3,g=>{
 b(g,0,.068,.191,2.656,.138,2.103,blue)
 b(g,0,.139,.191,2.519,.021,1.941,'#a1e6f5')
 ring(g,0,.154,.218,.382,.017,snow,24,H)
 for(let s of S){
  b(g,0,.157,.185+s*.477,2.514,.009,.031,tomato)
  rail(g,1.262*s,.156,.193,1.936,milk,H)
  tree(g,1.081*s,.063,-.962,.743,1)
 }
 wing(g,0,-.892,1.426,.804,1,mint,blue,'gable','plain')
 const t=spin(G(g,0,.199,.219),'y',.88)
 for(let s of S){
  a(t,.686*s,.097,0,.084,.121,.086,ink)
  a(t,.686*s,.083,.062,.064,.086,.04,milk)
  bead(t,.686*s,.219,0,.076,ink)
  bead(t,.686*s,.211,.078,.031,gold)
 }
},tile)
add('boulder','彩岩攀登馆',3,2,g=>{
 wing(g,-.775,-.173,.899,1.146,1,lemon,jade,'flat','glass')
 for(let i=0;i<4;i++){
  const x=.49+(i-1.5)*.386,h=[1.22,1.791,1.624,1.051][i]
  const t=G(g,x,0,.154,0,-.242)
  b(t,0,h/2,-.164,.379,h,.355,[ink,slate,bay,jade][i])
  for(let j=0;j<h/.163;j++)a(t,.112*sin(6*i+j*2.37),.083+j*.156,.043,.059,.041,.048,[lemon,tomato,milk,pink][(i+j)%4])
  pennant(t,0,h,-.142)
 }
 b(g,.49,.048,.631,1.604,.096,.559,tomato)
},lawn)
add('dive','蓝鲸跳水馆',3,3,g=>{
 wing(g,0,-.943,2.321,.711,1,milk,lake,'flat','glass')
 b(g,0,.072,.407,2.624,.149,1.819,snow)
 b(g,0,.149,.406,2.394,.022,1.604,'#25b9d4')
 for(let s of S){
  b(g,.031,.163,.389+s*.341,2.289,.012,.026,milk)
  b(g,-.878,.736,.374+s*.269,.09,1.436,.082,blue)
 }
 for(let i=0;i<2;i++){
  b(g,-.655,.72+i*.636,.382,.712,.083,.658,slate)
  b(g,-.28,.791+i*.631,.375,.674,.042,.181,lemon)
 }
 for(let i=0;i<10;i++)b(g,-1.069,.256+.136*i,.398,.063,.045,.346,ink)
 parasol(g,.768,.165,-.491,.34,red)
},stone)
add('dojo','松涛武道馆',3,3,g=>{
 wing(g,0,-.372,2.227,1.657,1,milk,ink,'east','timber',.145,true,.786)
 b(g,0,.077,-.311,2.512,.156,2.077,oak)
 steps(g,0,.002,1.004,.828,3)
 for(let s of S){
  b(g,.873*s,.613,.607,.089,.907,.084,red)
  tree(g,1.11*s,0,.981,.782,1)
 }
 cap(g,0,1.267,-.372,1.31,1.022,.343,slate,'east')
 disc(g,0,.913,.609,.173,red)
},lawn)


// Infrastructure
add('wind','岬角风电场',4,3,g=>{
 windmill(g,-.695,-.507,2.053,1.087)
 windmill(g,.98,.468,1.47,.717)
 wing(g,-.713,.669,1.166,.721,1,milk,pine,'flat','glass',0,true,.52)
 for(let s of S)for(let i=0;i<4;i++)b(g,s*1.59,.147,-.952+.379*i,.324,.043,.327,blue,0,.373)
 border(g,4,3,2)
},lawn)
add('tidal','潮汐发电所',3,3,g=>{
 b(g,0,.023,0,2.853,.053,2.887,'#25b9d4')
 wing(g,0,-.722,2.51,1.046,1,peach,bay,'hip','arch',.212,true,.856)
 b(g,0,.126,-.725,2.635,.22,1.194,slate)
 for(let s of S){
  b(g,s*.998,.207,.516,.316,.402,1.704,milk)
  rail(g,s*.998,.392,.548,1.516,tomato,H)
  const t=spin(G(g,.414*s,.491,.564),'x',.841)
  for(let k of S)ring(t,k*.291,0,0,.452,.041,wood,20,0,H)
  circle(10,.447,(y,z,q)=>{
   b(t,0,y,z,.608,.069,.168,copper,0,-q)
   bar(t,0,0,0,0,y,z,.043,oak)
  })
 }
 c(g,0,.491,.564,.063,.063,2.242,slate,12,0,H)
},stone)
add('link','深空通信站',3,3,g=>{
 wing(g,0,-.25,2.212,1.615,1,milk,slate,'flat','glass')
 drum(g,0,.704,-.191,.382,.479,blue,snow,6)
 const t=motion(G(g,0,1.422,-.193),'sweep',.44,1.473)
 const p=G(t,0,0,0,0,.766)
 c(p,0,.164,0,.892,.156,.397,milk,24)
 c(p,0,.368,0,.849,.816,.024,'#9bc6d4',24)
 ring(p,0,.371,0,.866,.035,blue,28,H)
 circle(4,.743,(x,z)=>bar(p,x,.387,z,0,1.021,0,.023,slate))
 bead(p,0,1.024,0,.102,red)
 for(let i of S)tree(g,i*1.078,0,.913,.892,2)
 entry(g,0,1.362,.492,7)
},lawn)
add('desalt','海水淡化厂',3,3,g=>{
 wing(g,-.737,.106,.823,1.937,2,mint,pine,'flat','glass')
 for(let i of S){
  const z=i*.663
  rad(g,.559,0,z,.621,.344,milk)
  rad(g,.559,.344,z,.551,.014,lake)
  const t=spin(G(g,.559,.383,z),'y',i*.724)
  b(t,0,0,0,1.117,.044,.083,snow)
  rad(t,0,0,0,.081,.088,jade)
  bar(g,-.793,1.422,z,.056,1.422,z,.087,blue)
  b(g,.061,.896,z,.092,1.112,.091,blue)
 }
 rail(g,-.731,1.314,1.061,.797,jade)
 lamp(g,1.215,0,1.228,.716)
})
add('sorting','小镇分拣中心',3,2,g=>{
 wing(g,.588,-.312,1.428,1.04,1,sand,red,'flat','glass',0,true,.912)
 b(g,-.602,.478,-.286,1.241,.951,1.036,brick)
 for(let j=0;j<3;j++)gable(g,-.989+j*.395,.944,-.286,.398,1.023,.243,slate)
 b(g,-.299,.216,.528,1.935,.195,.307,ink)
 for(let i=0;i<15;i++)c(g,-1.194+i*.129,.31,.529,.055,.055,.307,slate,9,H)
 for(let j=0;j<4;j++){
  const x=-.931+.396*j
  b(g,x,.481,.541,.267,.222,.224,j%2?copper:sand)
  b(g,x,.487,.541,.053,.229,.234,milk)
 }
 pole(g,1.19,.647,.826,red);disc(g,1.19,.913,.661,.116,gold)
},stone)
// Culture and public safety
add('shadow','皮影戏楼',3,2,g=>{
 wing(g,0,-.26,2.327,.978,1,red,ink,'east','timber',0,true,.994)
 b(g,0,.582,.274,1.626,.655,.091,'#fff2c1')
 b(g,0,.191,.332,2.388,.165,.649,wood)
 for(let s of S){
  b(g,s*1.044,.621,.431,.087,.951,.089,red)
  a(g,.949*s,.843,.527,.094,.151,.096,gold)
  const t=motion(G(g,.339*s,.342,.341),'sway',2,.185,s)
  hip(t,0,0,0,.215,.298,.046,ink,.119,.042)
  disc(t,0,.376,0,.086,ink)
  bar(t,0,.214,0,-s*.182,.352,0,.031,ink)
 }
 cap(g,0,1.335,-.253,1.27,.662,.363,jade,'east')
},tile)
add('reef','珊瑚水族馆',3,3,g=>{
 drum(g,0,0,-.132,1.108,1.184,bay,milk,14)
 dome(g,0,1.159,-.132,1.185,lake,.61)
 const t=spin(G(g,0,2.145,-.153),'y',.463)
 rad(g,0,1.85,-.153,.057,.244,milk)
 a(t,0,0,0,.467,.221,.226,blue)
 a(t,.123,-.078,0,.318,.144,.195,milk)
 for(let s of S){a(t,-.474,.082,.095*s,.153,.06,.142,bay);bead(t,.279,.047,.163*s,.041,ink)}
 door(g,0,.012,1.022,.491,.694,0,blue)
 canopy(g,0,.74,1.063,.88,jade)
 lotLights(g,3,3)
},tile)
add('weather','银云气象台',2,2,g=>{
 wing(g,0,-.177,1.322,1.081,1,milk,pine,'flat','glass')
 rad(g,-.201,.689,-.246,.417,.131,blue)
 a(g,-.201,1.141,-.246,.423,.436,.423,snow,1)
 rad(g,.456,.672,.181,.027,1.105,slate)
 const t=spin(G(g,.456,1.739,.181),'y',2.765)
 circle(3,.251,(x,z,q)=>{
  bar(t,0,0,0,x,0,z,.017,slate)
  a(t,x,0,z,.086,.057,.069,red)
 })
 line(4,.284,x=>b(g,x,.087,.737,.187,.167,.19,slate))
},lawn)
add('rescue','山谷救援站',3,3,g=>{
 wing(g,-.116,-.716,2.087,.975,2,sand,tomato,'gable','timber')
 cross(g,-.114,1.442,-.191,.295,red)
 rad(g,0,.019,.679,.696,.064,slate)
 ring(g,0,.091,.679,.561,.024,milk,24,H)
 const t=G(g,0,.341,.701,.183)
 a(t,.151,0,0,.386,.195,.175,tomato)
 a(t,.328,.044,0,.224,.145,.173,glass)
 b(t,-.309,.029,0,.752,.074,.066,red)
 b(t,-.634,.092,0,.103,.286,.048,milk,0,0,.294)
 for(let s of S){bar(t,.096,-.098,0,.096,-.228,.132*s,.032,ink);b(t,.096,-.228,s*.132,.519,.035,.032,ink)}
 rad(t,0,.098,0,.028,.187,slate)
 const prop=spin(G(t,0,.289,0),'y',3.912)
 for(let k of [0,H])b(prop,0,0,0,1.114,.021,.064,ink,k)
 for(let s of S)tree(g,s*1.202,0,.316,.793,1)
},lawn)
add('nursery','市民育苗圃',3,3,g=>{
 wing(g,0,-.815,2.258,.806,1,milk,leaf,'gable','glass')
 for(let s of S){
  const x=.708*s
  b(g,x,.088,.48,.827,.169,1.468,oak)
  b(g,x,.166,.48,.731,.019,1.366,wood)
  for(let i=0;i<4;i++)line(3,.217,(u,j)=>flower(g,x+u,.176,-.03+i*.319,[pink,red,lemon][j],.089))
  tree(g,1.238*s,0,-.482,.697,2)
 }
 entry(g,0,1.334,.375,11)
},lawn)

add('gullpost','海鸥邮局',3,2,g=>{
 b(g,0,.48,-.14,2.48,.96,1.12,milk)
 hip(g,0,.96,-.14,2.72,.44,1.36,red,1.92,.48)
 b(g,0,.52,.46,.84,1.04,.24,brick)
 gable(g,0,1.04,.45,.96,.48,.37,red)
 door(g,0,0,.58,.46,.7,0,bay)
 b(g,0,.879,.6,.49,.258,.044,milk)
 for(const s of S){
  b(g,s*.11,.9,.63,.27,.024,.02,red,0,0,s*.61)
  arch(g,s*.81,.2,.42,.49,.61,bay)
  pane(g,s*1.24,.49,-.14,.53,.45,s*H,bay)
 }
 lamp(g,-1.19,0,.74)
 rad(g,1.13,0,.72,.14,.49,red)
 dome(g,1.13,.47,.72,.14,red,.65)
 b(g,1.13,.39,.86,.17,.05,.021,ink)
 const gull=motion(G(g,0,1.68,-.12),'float',2,.07)
 a(gull,0,0,0,.1,.085,.2,snow)
 bead(gull,0,.081,.15,.087,snow)
 b(gull,0,.075,.253,.063,.045,.096,gold)
 for(const s of S){
  bead(gull,s*.059,.1,.206,.013,ink)
  b(gull,s*.217,.072,0,.36,.044,.137,snow,0,0,s*.35)
  b(gull,s*.45,.11,0,.16,.035,.11,slate,0,0,-s*.32)
 }
})
