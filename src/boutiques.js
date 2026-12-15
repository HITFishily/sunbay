import {b,c,a,G,hip,roof,bar,pane,door,tree,bush,flower,ring,spin,P,H,S,sin,cos,milk,sand,snow,ink,slate,bay,blue,lake,glass,light,red,tomato,peach,pink,lemon,gold,copper,oak,wood,mint,jade,pine,leaf,lilac,violet,brick,line,circle,rad,bead,disc,motion,lot,lawn,stone,pier,tile,plaza,entry,pot,border,lamp,rail,canopy,roundel,arch,steps,gable,cap,chimney,dome,spire,drum,balcony,wing,parasol,pennant,star,cat} from './atelier.js'

export const boutiques=[]
const add=(id,name,w,d,fn,base=tile)=>lot(boutiques,id,name,w,d,base,fn)
// A glass retail floor, with display plinths, door frames and side entrances.
function storefront(g,x,z,w,d,wall,trim,upper=0,style='flat',awning=true){
 const f=z+d/2,h=.784
 b(g,x,h/2,z,w,h,d,wall)
 b(g,x,.088,z,w+.059,.176,d+.048,trim)
 for(const s of S){
  const p=x+s*w*.309
  pane(g,p,.415,f,w*.293,.43,0,milk,glass,false)
  b(g,p,.187,f+.064,w*.309,.055,.154,trim)
  line(3,w*.071,(u,i)=>b(g,p+u,.263,f+.064,w*.053,.087+i*.03,.062,[gold,red,mint][i]))
  line(Math.max(1,Math.floor(d/.444)),.425,u=>arch(g,x+s*w/2,.181,z+u,.293,.43,milk,glass,s*H))
  b(g,x+s*(w/2-.027),.387,f,.077,.773,.085,trim)
 }
 door(g,x,0,f,.373,.635,0,trim)
 if(awning)canopy(g,x,.667,f,w*.976,trim,.244,11)
 b(g,x,.717,z,w+.066,.097,d+.064,milk)
 if(upper)return wing(g,x,z,w,d,upper,wall,trim,style,'arch',h,false)
 cap(g,x,h,z,w,d,.401,trim,style)
 return h
}
function sign(g,x,y,z,w,col,frame=gold){
 b(g,x,y,z,w,.252,.081,frame)
 b(g,x,y,z+.039,w-.049,.189,.036,col)
 line(5,w*.144,(u,i)=>b(g,x+u,y,z+.061,w*.076,.082+.039*(i%2),.015,milk))
 for(let s of S)bead(g,x+s*(w*.5-.054),y,z+.059,.025,lemon)
}
function stool(g,x,z,col=red){
 rad(g,x,0,z,.039,.197,ink);rad(g,x,.17,z,.097,.061,col)
}
function booth(g,x,z,w,col){
 b(g,x,.207,z,w,.375,.538,oak)
 b(g,x,.41,z,w+.067,.059,.617,sand)
 for(let s of S)b(g,x+s*w*.451,.511,z,.047,1,.057,wood)
 gable(g,x,.91,z,w+.038,.611,.299,col,milk)
 canopy(g,x,.878,z+.224,w,col,.222,7)
 line(4,w*.227,(u,j)=>{
  b(g,x+u,.473,z+.134,w*.202,.066,.262,copper)
  for(let s of S)bead(g,x+u+.033*s,.543,z+.136+.043*s,.062,[red,gold,leaf,pink][j])
 })
}
function bowl(g,x,y,z,r,col){
 const t=G(g,x,y,z);t.scale.setScalar(r)
 c(t,0,.432,0,.979,.492,.858,col,20)
 rad(t,0,.813,0,1,.112,milk)
 rad(t,0,.925,0,.862,.023,copper)
 return t
}
// Food lanes
add('ramen','招福拉面馆',2,2,g=>{
 storefront(g,0,-.194,1.491,1.118,sand,wood,0,'east',false)
 line(5,.235,(x,i)=>b(g,x,.577,.47,.227,.229,.036,i===2?milk:red))
 for(let s of S){
  a(g,.68*s,.445,.544,.084,.134,.081,red)
  stool(g,.639*s,.8)
  bar(g,.137*s,1.452,-.1,.302*s,1.997,-.191,.031,wood)
 }
 const t=bowl(g,0,1.236,-.14,.407,red)
 line(4,.314,(x,i)=>bead(t,x,.97,.348,.152,[leaf,lemon,peach,milk][i]))
},pier)
add('boba','珍珠奶茶铺',2,2,g=>{
 drum(g,0,0,-.056,.693,.73,peach,milk,9)
 c(g,0,1.118,-.056,.759,.667,.81,'#e69a5b',24)
 rad(g,0,1.484,-.056,.802,.122,milk)
 dome(g,0,1.556,-.056,.664,pink,.462)
 bar(g,.038,1.792,-.086,.29,2.244,-.199,.123,red)
 circle(15,.687,(x,z,q,i)=>bead(g,x,.892+.165*(i%2),z-.056,.096,wood))
 door(g,0,0,.679,.401,.577,0,jade)
 border(g,2,2,1)
})
add('sushi','鲤鱼寿司屋',3,2,g=>{
 storefront(g,-.313,-.207,1.728,1.203,milk,ink,1,'east',false)
 line(6,.239,x=>b(g,x-.309,.625,.492,.22,.204,.05,bay))
 booth(g,.876,-.122,.733,tomato)
 for(let s of S)a(g,-.313+s*.778,.532,.514,.078,.14,.078,tomato)
 const fish=motion(G(g,-.322,1.438,.638),'sway',1.7,.106)
 a(fish,0,0,0,.366,.167,.081,tomato)
 c(fish,-.37,0,0,.031,.154,.211,red,4,0,-H)
 bead(fish,.206,.031,.072,.028,ink)
 for(let j of [-1,0,1])b(fish,-.052+j*.115,0,.078,.031,.217,.019,milk,0,0,-.31)
},stone)
add('tapas','番茄小酒馆',3,2,g=>{
 storefront(g,.344,-.254,1.591,1.17,peach,red,1,'mansard')
 balcony(g,.349,.804,.336,1.409,pine,true)
 parasol(g,-.828,0,-.054,.55,tomato)
 rad(g,-.828,.249,-.054,.292,.06,milk)
 for(let s of S){stool(g,-.824+s*.318,.158,jade);pot(g,1.247*s,0,.735)}
 sign(g,.305,.756,.452,.711,wood)
},stone)
add('diner','流星餐车站',3,2,g=>{
 const p=G(g,-.254,.174,-.107)
 b(p,0,.446,0,1.954,.847,1.012,tomato)
 b(p,0,.68,0,1.99,.344,1.051,milk)
 b(p,0,.887,0,2.061,.12,1.105,jade)
 b(p,0,.924,0,1.953,.109,.979,snow)
 pane(p,-.27,.565,.543,1.177,.389,0,ink)
 b(p,-.279,.34,.644,1.216,.057,.25,milk)
 door(p,.647,.027,.541,.361,.734,0,red)
 canopy(p,-.254,.82,.535,1.33,jade)
 for(let s of S){
  pane(p,s*1.004,.688,0,.754,.242,s*H)
  for(let v of S){disc(p,s*.677,.0,v*.489,.152,ink,.141);disc(p,s*.677,.0,v*.568,.075,milk)}
 }
 rad(g,1.037,0,-.259,.043,1.34,jade);star(g,1.037,1.412,-.259,.356,gold)
 for(let s of S)stool(g,.907+s*.216,.428,jade)
 rad(g,.91,0,.453,.031,.296,ink);rad(g,.91,.284,.453,.156,.061,tomato)
 pennant(g,-.968,1.108,-.219)
})
add('glaze','糖环甜甜圈',2,2,g=>{
 storefront(g,0,-.201,1.426,1.14,mint,pink)
 const t=spin(G(g,0,1.405,-.15),'y',.673)
 ring(t,0,0,0,.387,.184,copper,28)
 for(let s of S){
  ring(t,0,0,.062*s,.39,.157,pink,28)
  circle(15,.408,(x,z,q,i)=>b(t,x,z,s*.219,.079,.027,.02,[lemon,milk,light][i%3],0,0,q*1.41))
 }
 border(g,2,2,1)
})
add('macaron','马卡龙沙龙',2,2,g=>{
 drum(g,0,0,-.113,.733,.747,pink,milk,9)
 for(let j=0;j<3;j++){
  const y=.741+j*.306,r=.76-.119*j
  for(let v of [0,.19])rad(g,0,y+v,-.113,r,.121,[mint,lemon,pink][j])
  rad(g,0,y+.115,-.113,r*.951,.085,milk)
 }
 for(let s of S)bead(g,.085*s,1.767,-.113,.12,red)
 canopy(g,0,.625,.639,.715,red,.215,7)
 door(g,0,0,.643,.337,.522,0,red)
 border(g,2,2,1)
})
add('cacao','可可制糖厂',3,2,g=>{
 wing(g,-.277,-.215,1.942,1.121,1,brick,wood,'mansard','arch')
 b(g,-.289,.973,-.292,1.59,.092,.704,wood)
 for(let s of S)line(5,.288,x=>hip(g,x-.293,1.013,-.277+s*.162,.26,.101,.283,oak,.198,.201))
 drum(g,.962,0,-.151,.343,1.286,sand,wood,6);dome(g,.962,1.297,-.151,.382,copper)
 for(let j=0;j<2;j++){
  rad(g,-1.029+j*.286,.651,-.495,.102,.807+j*.339,oak)
  rad(g,-1.029+j*.286,1.421+j*.339,-.495,.136,.093,sand)
 }
 sign(g,-.231,.683,.435,.911,wood)
 border(g,3,2,1)
},stone)
add('crepe','蜂糖可丽饼',2,2,g=>{
 storefront(g,0,-.191,1.347,1.147,lemon,tomato,0,'gable')
 const t=G(g,0,1.318,.373,0,0,-.28)
 c(t,0,0,0,.266,.022,.724,copper,10)
 c(t,0,.165,0,.232,.142,.249,lemon,10)
 line(4,.103,(x,i)=>bead(t,x,.35,0,.108,i%2?red:milk))
 pot(g,.743,0,.664);stool(g,-.659,.741)
})
add('melon','西瓜冰饮亭',2,2,g=>{
 drum(g,0,0,0,.582,.628,mint,pine,8)
 dome(g,0,.618,0,.755,leaf,.828)
 circle(10,.471,(x,z,t)=>bar(g,x*.33,1.301,z*.33,x*1.528,.81,z*1.528,.038,pine))
 const m=G(g,0,.964,.673,0,0,P)
 disc(m,0,0,0,.346,pine)
 disc(m,0,0,.027,.317,milk)
 disc(m,0,0,.051,.287,red)
 circle(8,.193,(x,z)=>bead(m,x,z,.079,.016,ink))
 door(g,0,0,.638,.319,.554,0,jade)
 for(let s of S)stool(g,s*.569,.711,jade)
},pier)
// Artisans
add('cuckoo','布谷钟表店',2,2,g=>{
 storefront(g,0,-.203,1.346,1.076,sand,wood,1,'gable')
 disc(g,0,1.206,.401,.281,milk,.1);ring(g,0,1.206,.46,.275,.031,gold)
 circle(12,.215,(x,z)=>bead(g,x,1.206+z,.464,.017,wood))
 for(let j of [0,1]){
  const hand=spin(G(g,0,1.207,.486+j*.018),'z',j?-.77:-.064)
  b(hand,0,.07-j*-.026,0,.024,.139+j*.056,.019,ink)
 }
 const pendulum=motion(G(g,0,1.011,.636),'sway',3.5,.389)
 b(pendulum,0,-.218,0,.025,.436,.025,gold)
 disc(pendulum,0,-.441,0,.083,gold)
 border(g,2,2,1)
})
add('pottery','陶土窑坊',3,2,g=>{
 wing(g,-.601,-.187,1.326,1.153,1,sand,jade,'gable','timber')
 c(g,.629,.459,-.201,.319,.604,.917,brick,14)
 for(let i=0;i<5;i++)rad(g,.629,.136+i*.152,-.201,.585-i*.046,.034,oak,14)
 rad(g,.629,.896,-.201,.169,.403,brick)
 rad(g,.629,1.288,-.201,.214,.064,wood)
 arch(g,.629,.055,.346,.432,.479,sand,ink)
 b(g,-.301,.24,.64,1.346,.065,.301,oak)
 for(let s of S)b(g,-.301+s*.574,.134,.641,.06,.268,.194,wood)
 line(5,.243,(x,i)=>{
  const k=[red,jade,sand,blue,milk][i]
  a(g,x-.304,.369,.64,.091,.101,.091,k)
  rad(g,x-.304,.432,.64,.058,.063+i*.012,k)
 })
},stone)
add('perfume','鸢尾香水屋',2,2,g=>{
 storefront(g,0,-.174,1.396,1.117,lilac,violet,0,'flat')
 const t=G(g,0,.875,-.119)
 a(t,0,.337,0,.493,.426,.343,pink,1)
 b(t,0,.348,.327,.393,.276,.042,milk)
 star(t,0,.355,.371,.114,gold)
 rad(t,0,.716,0,.115,.177,gold)
 c(t,0,.952,0,.147,.223,.157,lake,8)
 c(t,0,1.081,0,.081,.146,.104,light,8)
 for(let s of S)tree(g,s*.694,0,.64,.811,2)
})
add('camera','银盐照相馆',3,2,g=>{
 storefront(g,0,-.196,2.354,1.173,milk,ink,0,'flat',false)
 b(g,0,1.135,-.195,1.778,.597,.831,ink)
 b(g,0,1.442,-.195,1.797,.079,.846,slate)
 hip(g,0,1.484,-.191,.62,.17,.614,ink,.417,.534)
 for(let j=0;j<4;j++)disc(g,0,1.192,.307+j*.119,.392-j*.044,[slate,ink,gold,bay][j],.128)
 disc(g,0,1.192,.739,.178,ink)
 bead(g,.071,1.253,.774,.045,light)
 b(g,.608,1.266,.246,.284,.162,.032,'#fff193')
 rad(g,-.644,1.481,-.192,.107,.067,red)
 border(g,3,2,1)
},plaza)
add('looms','彩线织坊',2,2,g=>{
 storefront(g,0,-.179,1.467,1.146,peach,jade,0,'flat')
 line(3,.439,(x,i)=>{
  const h=i===1?.781:.526
  for(let y of [.879,.879+h])rad(g,x,y,-.116,.217,.066,oak)
  for(let j=0;j<7;j++)rad(g,x,.928+j*h/7,-.116,.176+(j%2)*.014,h/7,[pink,lemon,lake][i])
 })
 entry(g,0,.921,.523);border(g,2,2,1)
})
// Specialty shops
add('musicbox','八音盒琴行',3,2,g=>{
 wing(g,0,-.191,2.322,1.166,2,milk,ink,'flat','glass')
 line(15,.149,(x,i)=>{
  b(g,x,.671,.567,.144,.076,.348,milk)
  if(i%7!==2&&i%7!==6&&i<14)b(g,x+.073,.733,.522,.079,.064,.25,ink)
 })
 const t=spin(G(g,0,1.309,-.166),'y',.887)
 rad(t,0,0,0,.541,.104,red)
 for(let s of S){
  b(t,s*.197,.454,0,.045,.679,.047,ink)
  a(t,s*.197-.083,.187,0,.125,.077,.066,ink)
 }
 b(t,0,.782,0,.438,.122,.061,ink,0,0,.12)
 for(let i of S)lamp(g,1.268*i,0,.753,.743)
})
add('barber','绅士理发厅',2,2,g=>{
 storefront(g,0,-.187,1.429,1.168,mint,bay,1,'mansard',false)
 for(let s of S){
  let x=.579*s
  const t=spin(G(g,x,.283,.567),'y',s*2.1)
  rad(t,0,0,0,.077,.537,milk,16)
  for(let i=0;i<21;i++){let q=i*.49;b(t,.075*sin(q),i*.025,.075*cos(q),.076,.036,.014,i<10?tomato:blue,q)}
  for(let y of [.257,.823])rad(g,x,y,.567,.099,.062,gold)
 }
 sign(g,0,.771,.479,.765,red)
})
add('pet','小爪宠物屋',2,2,g=>{
 storefront(g,0,-.204,1.445,1.148,lemon,tomato)
 const t=G(g,0,.902,-.126);t.scale.setScalar(2.7)
 cat(t,0,0,0)
 for(let s of S)pot(g,.723*s,0,.721)
},lawn)
add('kite','风筝杂货铺',2,2,g=>{
 storefront(g,0,-.19,1.422,1.101,peach,jade,0,'east')
 bar(g,0,.636,-.3,.28,1.937,-.224,.026,oak)
 const k=motion(G(g,.28,1.901,-.224),'sway',1.74,.27)
 b(k,0,0,0,.546,.546,.056,gold,0,0,P/4)
 for(let v of S){b(k,v*.159,0,.035,.164,.164,.022,red,0,0,P/4);b(k,0,v*.159,.035,.164,.164,.022,bay,0,0,P/4)}
 for(let i=0;i<5;i++)b(k,.066*sin(i),-.431-.094*i,0,.079,.152,.047,i%2?pink:lake,0,0,.509*cos(i))
 border(g,2,2,2)
},lawn)
add('lanes','霓虹保龄馆',3,2,g=>{
 storefront(g,0,-.231,2.395,1.059,lilac,violet,0,'flat',false)
 line(4,.302,(x,i)=>{
  const pin=G(g,x-.25,.889,-.276);pin.rotation.z=(i-1.5)*.158
  a(pin,0,.24,0,.146,.273,.146,milk);rad(pin,0,.403,0,.072,.174,red);bead(pin,0,.629,0,.105,milk)
 })
 bead(g,.68,1.192,.023,.36,bay)
 for(let v of [-1,0,1])bead(g,.69+v*.086,1.316+(v===0?.074:0),.346,.039,ink)
 line(9,.247,(x,i)=>bead(g,x,.823,.456,.051,i%2?light:'#fff193'))
},plaza)


add('spice','香料拱廊市集',4,2,g=>{
 line(3,1.163,(x,i)=>{
  booth(g,x,.186,1.069,[red,bay,gold][i])
  drum(g,x,0,-.524,.376,.913,peach,sand,6)
  dome(g,x,.923,-.524,.417,[jade,tomato,jade][i])
 })
 for(let s of S)lamp(g,s*1.771,0,.726,1)
},stone)
add('boatshop','白帆船坞',3,3,g=>{
 wing(g,-.672,-.492,1.219,1.651,1,red,bay,'gable','timber',0,true,.889)
 b(g,.601,.026,0,1.274,.057,2.784,lake)
 const t=motion(G(g,.615,.165,.036),'float',1.948,.046)
 hip(t,0,0,0,.534,.234,1.284,milk,.719,1.74)
 b(t,0,.242,0,.675,.039,1.568,copper)
 rad(t,0,.225,-.021,.025,1.555,wood)
 const sail=G(t,0,.296,.147,-.8)
 hip(sail,.148,0,0,.596,1.381,.045,snow,.018,.044)
 hip(sail,-.212,.021,0,.227,.854,.05,lemon,.019,.047)
 pennant(t,0,1.591,-.021,tomato)
 for(let s of S)for(let j of [-1,0,1])rad(g,.61+s*.574,0,j*1.091,.068,.432,wood)
 ring(g,-.668,.514,.838,.215,.06,red)
 b(g,-.668,.232,.646,.547,.457,.373,milk)
 lamp(g,-1.176,0,1.102)
 for(let i=0;i<5;i++)b(g,-.632,.012,1.041+.094*i,1.374,.016,.017,oak)
},pier)
add('bloom','蝴蝶兰花房',3,3,g=>{
 for(let s of S){
  const t=G(g,s*.57,0,-.283)
  wing(t,0,0,1.10,1.86,1,mint,jade,'open','glass')
  gable(t,0,.609,0,1.09,1.86,.534,lake,milk)
  line(4,.425,z=>{for(let k of S)bar(t,k*.59,.622,z,0,1.212,z,.038,milk)})
  line(4,.249,x=>pot(g,s*.679+x,0,.983,.109,s===1?pink:lilac))
 }
 const t=spin(G(g,0,1.412,0),'y',1.016)
 for(let s of S)for(let j of S)a(t,1.09+s*.081,j*.072,.044,.081,.091,.022,j===1?pink:lemon).rotation.z=-s*j*.544
},lawn)
add('camp','萤火露营地',3,3,g=>{
 const tent=(x,z,r,col)=>{
  c(g,x,.597,z,.05,r,1.213,col,12)
  c(g,x,.309,z,r*.592,r*1.02,.605,milk,12)
  roof(g,x,.009,z+r*.656,.527,.641,r*.71,wood)
  for(let i of S)bar(g,x+i*.281,.003,z+r*1.022,x, .687,z+r*.714,.04,oak)
  pennant(g,x,1.131,z,col)
 }
 tent(-.456,-.529,.723,tomato);tent(.769,.219,.543,jade)
 tree(g,-1.123,0,.282,.971,1);tree(g,.913,0,-.892,1.084,1)
 circle(9,.201,(x,z)=>bead(g,x-.472,.059,z+.763,.069,slate))
 for(let j=0;j<3;j++){
  const t=motion(G(g,-.548+.079*j,.184,.765),'float',5,.034,j*1.8)
  c(t,0,0,0,.004,.074,.222+(j%2)*.158,j%2?lemon:tomato,6)
 }
 lamp(g,1.145,0,1.051,.638)
},lawn)
add('bathhotel','樱汤旅舍',4,3,g=>{
 wing(g,0,-.612,3.141,1.064,2,milk,pine,'east','timber')
 for(let s of S){
  wing(g,s*1.152,.415,.97,1.062,1,peach,ink,'east','timber')
  tree(g,s*1.549,0,1.136,.604,3)
  a(g,.413*s,.441,.066,.084,.141,.084,red)
 }
 rad(g,0,.001,.813,.52,.151,slate)
 rad(g,0,.152,.813,.446,.009,'#38d8df')
 for(let i of S){
  let t=motion(G(g,i*.155,.343,.831),'float',1.515,.09,i)
  a(t,0,0,0,.107,.058,.074,milk);bead(t,.055,.14,0,.048,snow)
 }
 sign(g,0,.732,.022,.791,wood)
},pier)

add('lemonsoda','柠檬汽水铺',2,2,g=>{
 b(g,0,.42,-.12,1.5,.84,1.14,mint)
 b(g,0,.84,-.12,1.68,.105,1.32,jade)
 door(g,-.46,0,.45,.32,.61,0,jade)
 pane(g,.21,.46,.45,.77,.38)
 b(g,.21,.268,.55,.89,.06,.24,oak)
 for(const s of S)pane(g,s*.75,.43,-.12,.65,.42,s*H)
 canopy(g,0,.775,.46,1.56,lemon,.32)
 for(let i=0;i<3;i++)c(g,.05+i*.16,.37,.61,.052,.038,.14,[tomato,lemon,lake][i],10)
 c(g,0,1.2,-.12,.31,.23,.62,lake,24)
 rad(g,0,1.48,-.12,.34,.075,milk)
 b(g,.14,1.69,-.12,.063,.42,.063,tomato,0,0,-.35)
 disc(g,0,1.23,.17,.225,milk)
 disc(g,0,1.23,.2,.196,lemon)
 for(let i=0;i<3;i++)b(g,0,1.23,.226,.387,.014,.012,milk,0,0,i*P/3)
 for(const s of S)bead(motion(G(g,s*.46,1.27,.04),'float',2,.14,s),0,0,0,.086,light)
 pot(g,.75,0,.78)
})
