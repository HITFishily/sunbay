// Comic metropolis: a skyline of skybridges, armatures and power plants.
import {collection,b,a,c,G,bar,hip,rad,ring,disc,bead,spin,motion,circle,
 line,H,S,milk,light,gold,ink,jade,blue,red,wood,violet,lilac,tree,
 wing,dome,steps,star,orbit,gem,shard,rotunda,portal,mast,fan,archway,cream,ice,
 aqua,warm,navy,metal} from './parts.js'
const [hero,add]=collection('hero','#879ca9','#ffcc56','#33415a')
export {hero}
const armor='#ba2035',steel='#3c5871',cobalt='#21549e',onyx='#272340',brass='#e39d38',neon='#38d8df'
function tower(g,x,y,z,w,d,n,col,trim,pane='#31698c',twist=0){
 const t=G(g,x,y,z)
 for(let k=0;k<n;k++){
  const f=G(t,0,k*.367,0,k*twist)
  b(f,0,.164,0,w,.328,d,pane)
  b(f,0,.334,0,w+.077,.068,d+.077,col)
  b(f,0,.288,0,w+.023,.027,d+.023,k%3?trim:neon)
  for(const s of S){
   for(const j of S)b(f,s*w/2,.18,j*d/2,.074,.369,.074,trim)
   line(Math.floor(w/.233),.217,(u,i)=>{
    b(f,u,.153,s*d/2,.027,.306,.028,col)
    if((k+i)%3===0)b(f,u+.065,.161,s*d/2,.076,.149,.014,light)
   })
   line(Math.floor(d/.216),.208,u=>b(f,s*w/2,.15,u,.032,.3,.026,col))
  }
 }
 return y+n*.367
}
function core(g,x,y,z,r,col=light){
 const t=G(g,x,y,z)
 disc(t,0,0,0,r,navy,.12)
 ring(t,0,0,.061,r,.035,metal,36)
 ring(t,0,0,.072,r*.746,.036,col,36)
 const disk=spin(G(t,0,0,.096),'z',.664)
 circle(12,r*.76,(x,y,q,i)=>b(disk,x,y,0,r*.112,r*.452,.064,i%3?milk:gold,0,0,-q))
 disc(t,0,0,.08,r*.475,col,.086)
 disc(t,0,0,.133,r*.304,milk)
}
function pad(g,x,y,z,r,col=gold){
 rad(g,x,y,z,r,.073,steel,32)
 ring(g,x,y+.08,z,r*.83,.024,col,36,H)
 for(const s of S)b(g,x+s*r*.225,y+.078,z,.077,.02,r*.722,milk)
 b(g,x,y+.079,z,r*.491,.021,.081,milk)
 circle(8,r*.962,(u,v)=>bead(g,x+u,y+.096,z+v,.031,warm))
}
function braces(g,x,z,w,d,h,col){
 for(const s of S){
  for(const k of S)bar(g,x+s*w*.582,0,z+k*d*.542,x+s*w*.455,h,z+k*d*.457,.105,col)
  bar(g,x-w*.47,.241,z+s*d*.548,x+w*.47,h-.145,z+s*d*.548,.06,col)
 }
}
function base(g,col,w=1.684,d=1.36){
 tower(g,0,0,0,w,d,2,ink,col)
 portal(g,0,0,d/2,.544,col)
}
function fins(g,x,z,r,h,n,col){
 circle(n,r,(u,v,q,i)=>{
  const t=G(g,x+u,0,z+v,q)
  hip(t,0,0,0,.146,h*(i%2?1:.819),.327,col,.046,.041)
  b(t,0,h*.397,.085,.04,h*.746,.021,i%2?gold:light,0,-.109)
 })
}
add('arc','方舟能源塔',4,g=>{
 base(g,armor,2.11)
 tower(g,-.2,.734,-.124,1.25,1.046,6,armor,brass)
 tower(g,-.376,2.936,-.235,.827,.81,3,armor,brass)
 for(const s of S)bar(g,-.192+s*.923,.37,.59,-.371+s*.46,3.891,.159,.143,armor)
 pad(g,.577,2.875,.318,.713)
 core(g,-.212,2.061,.546,.409)
 mast(g,-.538,4.029,-.2,.817,brass)
})
add('web','蛛网通讯楼',3,g=>{
 tower(g,0,0,0,1.326,1.207,7,cobalt,armor)
 portal(g,0,0,.62,.479,armor)
 for(const s of S)for(const k of S){
  bar(g,s*1.218,.065,k*.927,s*.48,2.613,k*.521,.094,armor)
  bar(g,s*.674,.694,k*.655,s*1.061,.751,k*.857,.07,armor)
 }
 const t=G(g,0,1.672,.722)
 for(let j=1;j<5;j++)ring(t,0,0,0,j*.136,.012,milk,8)
 circle(8,.536,(u,v)=>bar(t,0,0,0,u,v,0,.019,milk))
 mast(g,0,2.569,0,.834,armor)
})
add('sanctum','秘术环窗阁',3,g=>{
 wing(g,0,-.07,1.93,1.48,3,'#a45642',navy,'hip','arch')
 dome(g,0,2.071,-.07,.62,jade)
 const t=G(g,0,1.925,.76)
 disc(t,0,0,0,.502,navy,.108)
 ring(t,0,0,.074,.506,.058,brass,40)
 for(const s of S)for(const k of S)bar(t,s*.385,k*.308,.079,-s*.122,0,.079,.039,gold)
 ring(t,0,0,.086,.161,.028,warm)
 for(const s of S)tree(g,s*1.067,0,.937,.6,2)
})
add('shield','星盾纪念馆',3,g=>{
 base(g,cobalt,2.17)
 for(const s of S)line(3,.256,u=>rad(g,s*.761+u,0,.812,.072,.873,milk))
 const t=G(g,0,1.461,0,0,-.294)
 for(let j=0;j<4;j++)disc(t,0,0,j*.069,.911-j*.171,[armor,milk,armor,cobalt][j],.115)
 star(t,0,0,.312,.369,milk)
 steps(g,0,0,1.099,.941,3)
})
add('gamma','伽马反应站',3,g=>{
 const acid='#a2e139'
 for(const s of S){
  rotunda(g,s*.884,0,-.296,.386,1.301,violet,navy,12,acid)
  fan(g,s*.884,1.342,-.296,.329,metal)
 }
 rotunda(g,0,0,.338,.638,1.856,navy,violet,16,acid)
 portal(g,0,0,.994,.482,violet)
 for(let i=0;i<3;i++)rad(g,0,1.808+i*.109,.338,.698-i*.072,.091,i%2?acid:navy)
 gem(g,0,2.499,.338,.362,acid)
})
add('bifrost','虹桥守望台',3,g=>{
 rotunda(g,0,0,0,1.012,.677,brass,cream)
 dome(g,0,.651,0,.963,gold,.637)
 for(let i=0;i<5;i++)ring(g,0,1.548,-.616+i*.215,1.04-i*.09,.052,[red,gold,jade,blue,violet][i],48)
 portal(g,0,0,1.016,.485,brass)
 for(const s of S)shard(g,s*1.083,0,.278,.169,2.359,brass)
})
add('palace','金穹天宫',4,g=>{
 rotunda(g,0,0,0,.855,1.533,milk,brass)
 dome(g,0,1.482,0,.847,gold,1.36)
 fins(g,0,0,1.103,2.795,14,brass)
 portal(g,0,0,1.126,.691,brass)
 mast(g,0,2.675,0,.569,brass)
})
add('storm','风暴锻造所',3,g=>{
 base(g,navy)
 for(const s of S){
  rotunda(g,s*.884,0,-.41,.334,1.575,steel,metal)
  shard(g,s*.884,1.592,-.41,.247,.747,ice)
 }
 archway(g,0,1.477,.052,.714,steel,light)
 const t=motion(G(g,0,1.422,.012),'float',1.543,.078)
 rad(t,0,-.516,0,.069,.725,wood)
 b(t,0,.202,0,.751,.385,.37,metal)
 for(const s of S)b(t,s*.333,.202,0,.079,.435,.429,navy)
})
add('panther','振金王庭',4,g=>{
 rotunda(g,0,0,0,.941,.691,onyx,brass,20,violet)
 rotunda(g,0,.688,0,.603,1.488,onyx,lilac,15,violet)
 dome(g,0,2.151,0,.659,onyx)
 for(const s of S)for(let i=0;i<4;i++){
  const x=s*(.643+i*.133),z=-.713+i*.412
  shard(g,x,0,z,.214,3.146-i*.536,onyx)
  bar(g,x,.365,z+.176,x,2.525-i*.451,z+.161,.033,gold)
 }
 portal(g,0,0,.94,.621,violet)
 gem(g,0,3.119,0,.318,lilac)
})
add('quantum','量子跃迁门',3,g=>{
 for(const s of S)tower(g,s*.981,0,0,.524,1.017,3,ink,metal)
 for(let j=0;j<3;j++){
  const t=spin(G(g,0,1.312,-.384+j*.374),'z',j%2?.405:-.285)
  archway(t,0,0,0,1.046-j*.116,j%2?armor:metal,light)
 }
 pad(g,0,.077,.596,.625,light)
 gem(g,0,1.324,0,.365,red)
})
add('academy','变种学院',4,g=>{
 wing(g,0,-.427,2.353,1.238,2,'#b95339',navy,'hip','arch')
 for(const s of S)wing(g,s*.904,.439,.674,1.013,2,cream,navy,'gable','arch')
 const t=G(g,0,0,.218)
 tower(t,0,0,0,.659,.709,5,brass,wood)
 hip(t,0,1.844,0,.864,.549,.851,navy,.135,.132)
 portal(t,0,0,.366,.416,wood)
 disc(t,0,1.449,.396,.241,ink)
 for(const s of S)b(t,0,1.449,.439,.369,.062,.039,gold,0,0,s*.736)
})
add('optic','红束观测所',2,g=>{
 rotunda(g,0,0,0,.823,1.017,navy,gold)
 portal(g,0,0,.855,.525,red)
 const t=motion(G(g,0,1.567,0),'sweep',1.227,.685)
 a(t,0,0,0,1.04,.607,.619,cobalt,2)
 b(t,0,0,.522,1.803,.316,.304,gold)
 b(t,0,0,.686,1.561,.16,.045,armor)
 b(t,0,0,.713,1.439,.041,.013,warm)
})
add('claw','合金铸造厂',3,g=>{
 wing(g,0,0,2.048,1.34,2,'#e99c0d',navy,'flat','glass')
 for(const s of S)for(let i=0;i<3;i++){
  const x=s*(.477+i*.197)
  bar(g,x,.311,.793,x,1.479,.397,.092,navy)
  shard(g,x,1.335,.431,.138,1.314-.21*i,metal,-s*.15)
 }
 fan(g,0,1.363,-.168,.423,ink)
})
add('portal','镜界图书馆',3,g=>{
 for(let i=0;i<6;i++){
  const t=G(g,0,i*.389,0,i*.168)
  tower(t,0,0,0,1.702-i*.101,1.248,1,onyx,brass,violet)
 }
 portal(g,0,0,.645,.48,brass)
 const t=spin(G(g,0,2.832,0),'y',.631)
 for(const q of [0,H])ring(t,0,0,0,.539,.038,gold,8,0,q)
 shard(t,0,-.352,0,.225,.704,jade)
})
add('hovertower','神盾指挥舰坞',4,g=>{
 base(g,ink,1.267)
 tower(g,0,.734,0,.944,.868,2,steel,metal)
 b(g,0,1.457,0,1.237,.236,2.446,navy)
 for(const s of S){
  b(g,s*.826,1.468,0,.661,.14,1.636,metal)
  for(const k of S)fan(g,s*.93,1.552,k*.752,.424,ink)
  b(g,s*.421,1.585,0,.034,.02,2.239,warm)
 }
 tower(g,-.133,1.594,-.58,.746,.752,2,navy,metal)
 mast(g,0,2.33,-.58,.593)
 pad(g,0,1.594,.638,.435)
})
add('orbit','银河护卫港',3,g=>{
 rotunda(g,0,0,0,.819,.792,brass,navy)
 portal(g,0,0,.84,.504,brass)
 const t=motion(G(g,0,1.564,0),'float',1.273,.091)
 a(t,0,0,0,.398,.313,.978,steel,2)
 a(t,0,.161,.431,.209,.214,.348,light,1)
 for(const s of S){
  bar(t,s*.182,0,.494,s*1.197,.246,-.491,.244,brass,.338)
  bar(t,s*1.195,.246,-.491,s*.829,.457,-.932,.175,cobalt)
  c(t,s*.661,.122,-.421,.184,.146,.823,ink,16,H)
  disc(t,s*.661,.122,.012,.126,light)
 }
})
add('rescue','红翼救援站',3,g=>{
 base(g,armor,1.343)
 tower(g,0,.734,0,.741,.822,3,armor,cream)
 for(const s of S)for(let i=0;i<5;i++)bar(g,s*.334,.57+i*.157,.067,s*(.66+i*.139),.705+i*.362,-.181,.143,i%2?armor:milk,.439)
 core(g,0,1.397,.473,.257)
 pad(g,0,1.85,0,.607,red)
})
add('wasp','蜂巢微缩所',3,g=>{
 circle(6,.84,(x,z,q,i)=>{
  const h=.687+(3-Math.abs(i-3))*.41
  c(g,x,h/2,z,.439,.439,h,ink,6)
  for(let j=.088;j<h;j+=.314)c(g,x,j,z,.452,.452,.083,brass,6)
  c(g,x,h,z,.385,.385,.079,neon,6)
 })
 portal(g,0,0,1.222,.398,gold)
 gem(g,0,2.014,0,.386,gold)
})
add('sea','深海王座',3,g=>{
 rotunda(g,0,0,0,.771,1.039,jade,brass)
 dome(g,0,1.029,0,.848,aqua)
 fins(g,0,0,1.047,1.506,11,jade)
 for(const s of [-1,0,1]){
  bar(g,0,1.763,0,s*.437,2.093,0,.076,gold)
  shard(g,s*.437,2.031,0,.104,s?.577:.939,gold)
 }
 portal(g,0,0,1.156,.503,jade)
})
add('press','号角日报大楼',3,g=>{
 wing(g,0,0,1.602,1.373,4,'#b7664d',cream,'flat','arch')
 tower(g,0,2.563,0,1.061,.946,2,wood,cream)
 const t=G(g,0,3.688,0,.766,-.226)
 c(t,0,0,0,.389,.082,.931,gold,24,H)
 disc(t,0,0,.478,.327,armor)
 ring(t,0,0,.509,.361,.038,brass)
 for(const s of S)tree(g,s*1.01,0,.863,.733)
})
add('gauntlet','无限晶石馆',3,g=>{
 base(g,brass,1.768)
 dome(g,0,.724,0,.905,violet)
 const t=spin(G(g,0,1.865,0),'y',.382)
 circle(6,.878,(x,z,q,i)=>{
  const m=G(t,x,.163*Math.cos(q*2),z,q)
  ring(m,0,0,0,.248,.042,gold,8)
  shard(m,0,-.213,0,.171,.421,[aqua,red,'#7cee59',gold,violet,'#ff7519'][i])
 })
 gem(g,0,1.983,0,.383,ice)
})
add('redroom','红幕谍报局',2,g=>{
 tower(g,0,0,0,1.438,1.422,5,onyx,armor,'#563154')
 braces(g,0,0,1.438,1.426,1.849,red)
 portal(g,0,0,.859,.488,armor)
 hip(g,0,1.859,0,1.671,.517,1.671,armor,.495,.495)
 for(const s of S)bar(g,s*.824,1.862,.824,s*.247,2.398,.247,.046,navy)
 mast(g,0,2.384,0,.721)
})
add('pump','纳米动力站',3,g=>{
 tower(g,0,0,-.43,1.343,.899,4,metal,navy)
 for(const s of S){
  rotunda(g,s*.748,0,.344,.481,1.047,armor,metal)
  fan(g,s*.748,1.08,.344,.398,steel)
  ring(g,s*.752,1.304,-.167,.574,.075,red,28,0,H)
 }
 portal(g,0,0,.219,.414,red)
 core(g,0,1.413,.032,.357)
})
add('signal','街区守望楼',2,g=>{
 wing(g,0,-.153,1.921,1.371,3,'#a23b33',ink,'flat','glass')
 for(let i=0;i<3;i++){
  b(g,0,.113+i*.591,.76,1.313,.063,.404,ink)
  for(const s of S)bar(g,s*.638,.134+i*.591,.935,-s*.638,.648+i*.591,.935,.031,metal)
 }
 rotunda(g,-.383,1.961,-.199,.393,.664,wood,navy,8,wood)
 c(g,-.383,2.707,-.199,.04,.457,.206,armor,12)
 mast(g,.605,1.951,.13,1.26)
})
add('assemble','英雄集结中心',4,g=>{
 for(const s of S){
  const n=s>0?6:9
  const y=tower(g,s*.661,0,-.153,.895,1.094,n,cobalt,metal)
  braces(g,s*.661,-.153,.886,1.094,y,metal)
  mast(g,s*.661,y,-.153,.593)
 }
 tower(g,0,1.488,.182,1.446,.755,2,armor,metal)
 archway(g,0,1.849,.678,.501,navy,neon)
 star(g,0,1.849,.75,.332,gold)
 pad(g,0,.018,.629,.51)
})
