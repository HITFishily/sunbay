// Trail towns, elemental gyms and expedition facilities.
import {collection,b,a,c,G,bar,hip,rad,ring,disc,bead,spin,motion,circle,
 line,H,S,milk,light,gold,ink,leaf,jade,blue,pink,lemon,tomato,red,
 wood,lake,mint,violet,lilac,tree,flower,wing,canopy,rail,dome,roundel,steps,star,
 pennant,orbit,gem,shard,rotunda,portal,mast,fan,archway,cream,ice,aqua} from './parts.js'
const [wild,add]=collection('wild','#afd86c','#ffe4ad','#498569')
export {wild}
function bloom(g,x,y,z,r,col){
 const t=G(g,x,y,z)
 circle(8,r*.62,(u,v,q,i)=>{
  const petal=G(t,u,i%2*.04,v,q,-.26)
  a(petal,0,0,0,r*.28,r*.196,r*.5,col,1)
  b(petal,0,r*.176,0,.022,.024,r*.48,cream)
 })
 a(t,0,.085,0,r*.42,r*.29,r*.42,gold,1)
 circle(9,r*.277,(u,v)=>bead(t,u,r*.25+.074,v,.046,lemon))
}
function badge(g,y,z,col,kind){
 const t=G(g,0,y,z)
 disc(t,0,0,0,.241,milk,.083)
 ring(t,0,0,.045,.228,.024,col)
 if(kind==='heal'){
  for(const q of [0,H])b(t,0,0,.062,.1,.316,.04,red,0,0,q)
 }else if(kind==='bolt'){
  for(const s of S)b(t,-s*.033,s*.068,.078,.09,.199,.033,gold,0,0,-.58)
  b(t,0,0,.078,.179,.054,.03,gold)
 }else star(t,0,0,.064,.16,col)
}
function gym(g,col,r=.91){
 rotunda(g,0,0,0,r,.79,milk,col)
 portal(g,0,0,r,.51,col)
 rad(g,0,.764,0,r+.12,.108,col,40)
 rad(g,0,.865,0,r+.06,.06,milk,40)
}
function grove(g,col=leaf){
 for(const s of S){
  tree(g,s*1.086,0,-.91,.765,col===pink?3:0)
  line(3,.2,v=>flower(g,s*1.21,.014,v+.57,col,.105))
 }
}
add('clinic','花冠精灵中心',3,g=>{
 for(const s of S){
  rotunda(g,s*.791,0,-.08,.47,.72,cream,red)
  dome(g,s*.791,.7,-.08,.5,tomato,.76)
  bloom(g,s*.935,.285,.786,.284,pink)
 }
 rotunda(g,0,0,0,.673,1.14,milk,red)
 dome(g,0,1.1,0,.771,red,.6)
 circle(10,.68,(x,z,q)=>b(g,x,1.325,z,.048,.038,.17,milk,q,-.65))
 portal(g,0,0,.706,.62,red)
 badge(g,.963,.729,red,'heal')
 bloom(g,0,1.69,0,.396,pink)
})
add('meadow','芽叶道馆',3,g=>{
 grove(g,pink);gym(g,jade,.812)
 for(const s of S){
  const l=G(g,s*.508,1.24,0,0,0,-s*.74)
  a(l,0,.17,0,.36,.815,.28,leaf,1)
  bar(l,0,-.36,.251,0,.84,.115,.04,cream)
 }
 bloom(g,0,1.677,0,.722,pink)
})
add('tidal','潮旋道馆',3,g=>{
 gym(g,blue)
 for(let i=0;i<3;i++){
  const t=G(g,0,.998+i*.236,0,0,.18*(i-1))
  ring(t,0,0,0,.836-i*.173,.137,i%2?milk:lake,48,H)
 }
 a(g,0,1.405,0,.532,.715,.532,blue,2)
 orbit(g,0,1.69,0,.734,ice,.66)
 badge(g,.81,.985,lake)
})
add('surge','雷鸣道馆',3,g=>{
 wing(g,0,0,1.5,1.49,2,lemon,ink,'flat','glass')
 for(const s of S){
  rotunda(g,s*.957,0,-.08,.312,1.378,ink,gold,10)
  for(let i=0;i<4;i++)rad(g,s*.957,1.39+i*.119,-.08,.32-i*.043,.082,i%2?ink:gold)
  mast(g,s*.957,1.84,-.08,.574)
 }
 fan(g,0,1.33,0,.58,gold)
 badge(g,1.09,.832,ink,'bolt')
})
add('ember','熔岩道馆',3,g=>{
 gym(g,tomato,.842)
 for(let i=0;i<4;i++)c(g,0,1.05+i*.202,0,.808-i*.129,.994-i*.129,.258,i%2?'#803948':'#ad4937',10)
 ring(g,0,1.81,0,.442,.07,gold,30,H)
 circle(7,.264,(x,z,q,i)=>shard(g,x,1.8,z,.145,.41+i*.044,i%2?gold:tomato))
 for(const s of S)shard(g,s*1.02,0,.25,.275,1.048,tomato,-s*.225)
})
add('glacier','极光冰馆',3,g=>{
 gym(g,lake,.74)
 for(let i=-3;i<=3;i++)shard(g,i*.322,.15,-.527,.292,2.32-Math.abs(i)*.355,i%2?light:blue,-i*.095)
 gem(g,0,1.416,.245,.38,ice)
 for(const s of S)shard(g,s*.827,0,.731,.225,.74,aqua)
})
add('dream','念力星馆',3,g=>{
 gym(g,violet,.77)
 a(g,0,1.103,0,.856,.321,.856,lilac,1)
 archway(g,0,1.749,-.11,.811,violet,gold)
 gem(g,0,1.827,0,.465,pink)
 circle(8,1.069,(x,z,q)=>{if(z<.72)rad(g,x,0,z,.093,1.054,lilac,8)})
})
add('stone','化石研究所',3,g=>{
 wing(g,0,-.14,1.838,1.36,2,cream,'#ae6941','gable','arch')
 for(const s of S){
  drumFossil(g,s*.92,.652,.307)
  for(let j=0;j<4;j++)bar(g,s*.43,.1,-.62+j*.348,s*1.25,1.094,-.62+j*.348,.092,cream)
 }
 disc(g,0,1.419,.655,.243,wood)
 for(let i=0;i<27;i++){
  const q=i*.345,r=.212-i*.007
  bead(g,Math.sin(q)*r,1.419+Math.cos(q)*r,.693,.038,cream)
 }
})
function drumFossil(g,x,z,r){
 c(g,x,.36,z,r*.7,r,.72,'#c68855',7)
 shard(g,x,.692,z,.158,.495,gold)
}
add('nest','飞行驿站',3,g=>{
 rotunda(g,0,0,0,.53,1.206,cream,blue)
 portal(g,0,0,.522,.465,blue)
 rad(g,0,1.2,0,1.04,.158,milk,36)
 dome(g,0,1.36,0,.571,lake)
 for(const s of S)for(let i=0;i<5;i++){
  const f=G(g,s*(.783+i*.099),1.473+i*.102,0,0,0,s*.47)
  a(f,0,0,0,.124,.363,.377,i%2?light:milk,1)
 }
 orbit(g,0,1.84,0,.48,gold)
})
add('shade','月影道馆',3,g=>{
 wing(g,0,0,1.369,1.177,2,lilac,violet,'gable','arch')
 for(const s of S){
  const h=s<0?1.56:.963
  rotunda(g,s*.848,0,-.21,.322,h,ink,violet,9)
  c(g,s*.848,h+.392,-.21,.014,.44,.794,violet,10)
  bead(g,s*.848,h+.827,-.21,.087,gold)
 }
 ring(g,0,1.76,.153,.364,.082,lemon)
 star(g,0,1.72,.193,.18,pink)
})
add('orchard','树果培育屋',2,g=>{
 wing(g,0,-.12,1.577,1.37,1,cream,red,'gable','shutter')
 canopy(g,0,.588,.566,1.56,jade)
 circle(5,.341,(x,z,q,i)=>a(g,x,1.303,z,.329,.349,.329,i%2?tomato:red,1))
 for(const s of S){
  a(g,.175*s,1.739,0,.163,.377,.176,leaf).rotation.z=-s*.93
  tree(g,1.062*s,0,.2,.775)
  line(3,.146,u=>bead(g,s*1.048+u,.136,.911,.094,tomato))
 }
})
add('egg','彩斑孵育园',2,g=>{
 grove(g);gym(g,leaf,.852)
 const t=motion(G(g,0,.94,0),'sway',1.9,.105)
 a(t,0,.587,0,.616,.83,.616,cream,2)
 circle(7,.566,(x,z,q,i)=>a(t,x,.47+i%2*.29,z,.139,.158,.1,i%2?leaf:jade,1).rotation.y=q)
 ring(g,0,.977,0,.565,.118,gold,36,H)
})
add('lab','图鉴实验室',3,g=>{
 wing(g,-.296,-.196,1.53,1.573,2,milk,jade,'flat','glass')
 rotunda(g,.714,0,.258,.524,1.65,cream,jade)
 dome(g,.714,1.634,.258,.563,lake)
 const scope=motion(G(g,-.391,1.743,-.229),'sweep',.813,.77)
 rad(g,-.391,1.25,-.229,.122,.53,ink)
 c(scope,0,0,0,.32,.19,.925,milk,24,1.047)
 disc(scope,0,.231,.41,.299,blue).rotation.x=1.047
 mast(g,-.89,1.328,.274,.739)
})
add('mart','蓝顶补给店',2,g=>{
 wing(g,0,-.107,2.12,1.478,1,milk,blue,'flat','glass')
 canopy(g,0,.649,.634,2.223,lake,.344,13)
 hip(g,0,.697,-.1,2.296,.437,1.668,blue,1.947,1.163)
 const crate=G(g,0,1.131,0,.32)
 b(crate,0,.285,0,.731,.57,.515,lemon)
 b(crate,0,.491,0,.78,.092,.56,tomato)
 for(const s of S)b(crate,s*.189,.299,0,.082,.6,.576,milk)
})
add('dojo','格斗训练场',3,g=>{
 wing(g,0,-.361,1.963,1.296,1,cream,red,'east','timber')
 rad(g,0,0,.623,.644,.087,wood,32)
 ring(g,0,.095,.623,.493,.027,milk,32,H)
 for(const s of S){
  bar(g,s*.924,0,.535,s*.924,1.062,.535,.083,wood)
  b(g,s*.924,1.062,.535,.53,.068,.081,wood)
  const bag=motion(G(g,s*.887,1.051,.535),'sway',2,.19,s)
  rad(bag,0,-.805,0,.145,.592,red)
  rad(bag,0,-.231,0,.02,.24,ink)
 }
})
add('park','捕虫大会馆',3,g=>{
 grove(g);wing(g,0,0,1.28,1.136,1,lemon,jade,'hip','timber')
 for(const s of S){
  const t=motion(G(g,0,.946,0),'sweep',2,.23,s)
  for(const j of [0,1]){
   const p=G(t,s*(.64-j*.158),1.041-j*.689,0,0,0,-s*(.66+j*1.37))
   a(p,0,0,0,.396,.7,.117,j?gold:jade,1)
   a(p,0,.038,.077,.321,.52,.075,j?lemon:mint,1)
   disc(p,0,.148,.145,.144,ink)
  }
 }
 rad(g,0,.909,.062,.117,1.238,wood)
})
add('coral','珊瑚潜水社',2,g=>{
 wing(g,0,-.08,1.89,1.334,1,milk,lake,'flat','glass')
 a(g,0,.798,-.114,1.036,.487,.743,blue,1)
 for(const s of S){
  ring(g,s*.678,.439,.641,.17,.046,tomato)
  for(let i=0;i<3;i++)shard(g,s*(.866+i*.134),0,-.66,.14,1.101-i*.17,pink,-s*.13)
 }
 const t=motion(G(g,0,1.25,0),'float',1.4,.085)
 for(let i=0;i<3;i++)ring(t,i*.225-.226,.178+i*.194,0,.184-i*.037,.033,light)
})
add('rally','彩虹竞技场',4,g=>{
 gym(g,red,1.082)
 c(g,0,1.007,0,1.298,1.044,.367,milk,48)
 rad(g,0,1.191,0,1.195,.024,jade,48)
 for(const r of [.36,.825,1.169])ring(g,0,1.222,0,r,.027,milk,48,H)
 circle(24,1.188,(u,v,q,i)=>{
  const t=G(g,u,1.21,v,q)
  b(t,0,.102,0,.29,.126,.216,[red,lake,gold,jade][i%4],0,-.25)
  if(i%3===0)pennant(t,-.103,.16,0,i%2?red:blue)
 })
 badge(g,.96,1.246,gold)
})
add('safari','原野巡护站',3,g=>{
 wing(g,-.49,-.022,1.099,1.28,2,cream,leaf,'hip','timber')
 rail(g,-.49,.635,.829,1.133,wood)
 b(g,-.49,.616,.735,1.223,.065,.323,wood)
 for(const s of S)tree(g,.815,0,s*.519,1.165,1)
 mast(g,-.493,1.612,0,.595)
 roundel(g,-.49,1.024,.683,.187,gold)
})
add('breeze','风车牧场',3,g=>{
 wing(g,0,-.23,2.223,1.187,1,milk,red,'gable','shutter')
 rotunda(g,-.47,0,.346,.433,1.732,cream,red,10)
 dome(g,-.47,1.73,.346,.487,red)
 const t=spin(G(g,-.47,1.506,.88),'z',.91)
 circle(4,0,(u,v,q)=>{
  const f=G(t,0,0,0,0,0,q)
  b(f,0,.408,0,.042,.836,.062,wood)
  b(f,.091,.515,0,.179,.571,.042,lemon)
 })
 disc(t,0,0,.023,.124,red,.12)
 rail(g,.693,0,.912,.773)
})
add('spring','岩浴疗养院',3,g=>{
 wing(g,0,-.586,1.877,1.088,1,cream,jade,'east','timber')
 rad(g,0,0,.645,.587,.14,lake,36)
 circle(13,.604,(x,z,q,i)=>a(g,x,.135,z+.645,.184,.169,.174,i%2?'#86959c':'#b3bfae'))
 for(const s of S){
  tree(g,s*1.066,0,.59,.851,3)
  const puff=motion(G(g,s*.159,.612,.62),'float',1.59,.131,s)
  for(let i=0;i<3;i++)bead(puff,.062*Math.sin(i*3),i*.183,0,.102-i*.018,ice)
 }
})
add('express','磁浮列车站',3,g=>{
 wing(g,0,-.579,2.373,.974,2,milk,blue,'gable','glass')
 const train=G(g,0,.331,.561)
 b(train,0,0,0,1.807,.552,.591,milk)
 for(const s of S)a(train,s*.899,0,0,.386,.281,.296,lake,1)
 b(train,0,-.143,0,1.944,.096,.618,red)
 line(7,.247,x=>b(train,x,.068,0,.198,.19,.6,ink))
 for(const z of [.414,.718])b(g,0,.053,z,2.682,.092,.066,ink)
 roundel(g,0,1.36,-.02,.183,gold)
})
add('aura','波导灯塔',2,g=>{
 rotunda(g,0,0,0,.76,.699,milk,lake)
 portal(g,0,0,.745,.44,blue)
 c(g,0,1.261,0,.342,.575,1.202,milk,24)
 for(let j=0;j<3;j++)rad(g,0,.949+j*.365,0,.55-j*.073,.117,blue)
 rad(g,0,1.849,0,.588,.122,gold)
 gem(g,0,2.43,0,.38,lake)
})
add('festival','缎带剧院',3,g=>{
 wing(g,0,0,1.975,1.39,2,milk,pink,'hip','arch')
 canopy(g,0,.643,.688,1.273,pink)
 for(const s of S){
  const loop=G(g,s*.389,1.814,0,0,0,s*.566)
  ring(loop,0,0,0,.379,.092,red).scale.x*=1.24
  bar(g,0,1.687,.105,s*.683,1.164,.838,.155,pink,.049)
 }
 star(g,0,1.698,.227,.292,gold)
})
add('league','冠军殿堂',4,g=>{
 for(const s of S){
  rotunda(g,s*.864,0,-.218,.385,1.777,milk,blue,12)
  dome(g,s*.864,1.764,-.218,.454,gold)
  pennant(g,s*.864,2.263,-.218,red)
 }
 wing(g,0,-.08,1.199,1.56,3,cream,blue,'hip','arch')
 steps(g,0,0,1.131,1.169,4)
 for(const s of S)b(g,s*.497,.908,.757,.117,1.723,.136,gold)
 c(g,0,2.528,0,.51,.19,.566,gold,24)
 for(const s of S)ring(g,s*.457,2.622,0,.189,.052,gold)
 star(g,0,2.639,.466,.187,red)
 orbit(g,0,2.963,0,.626,lemon)
})
