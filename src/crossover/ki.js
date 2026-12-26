// Mountain schools, cloud sanctuaries and retro-futurist capsule towns.
import {collection,b,a,c,G,bar,hip,rad,ring,disc,bead,door,spin,motion,
 circle,line,H,S,sin,cos,milk,light,gold,ink,leaf,jade,blue,pink,
 lemon,tomato,red,wood,lake,mint,tree,wing,canopy,rail,dome,roundel,steps,star,
 orbit,shard,rotunda,portal,mast,fan,archway,cream,warm} from './parts.js'
const [ki,add]=collection('ki','#eac794','#fff1c8','#9b492e')
export {ki}
const cinnabar='#cc3724',tile='#197a64',ochre='#f5811d',sky='#409ee5'
function lantern(g,x,y,z){
 const t=motion(G(g,x,y,z),'sway',1.8,.119,x*2)
 rad(t,0,-.138,0,.013,.139,wood)
 a(t,0,-.212,0,.098,.131,.098,cinnabar,1)
 for(const h of [-.322,-.239,-.181,-.111])rad(t,0,h,0,h<-.3||h>-.13?.063:.099,.024,gold,12)
 bead(t,0,-.369,0,.039,warm)
}
// Two slopes and raised corner ridges with glazed tile ends.
function eaves(g,y,w,d,h,col){
 const t=G(g,0,y,0)
 b(t,0,0,0,w*.917,.102,d*.91,cinnabar)
 hip(t,0,.031,0,w,h*.449,d,col,w*.702,d*.622)
 hip(t,0,h*.46,0,w*.706,h*.61,d*.63,col,w*.514,.024)
 b(t,0,h*1.08,0,w*.59,.085,.09,gold)
 for(const s of S){
  line(13,w/14,u=>bead(t,u,.046,s*d*.504,.036,gold))
  b(t,0,.03,s*d*.499,w,.043,.058,gold)
  b(t,s*w*.499,.03,0,.058,.043,d,gold)
  line(13,w/14,u=>bar(t,u,.055,s*d*.5,u*.68,h*.46+.023,s*d*.313,.026,col))
  for(const k of S){
   bar(t,s*w*.26,h*1.085,0,s*w*.36,h*.476,k*d*.317,.049,gold)
   bar(t,s*w*.36,h*.476,k*d*.317,s*w*.496,.068,k*d*.496,.05,gold)
   bar(t,s*w*.419,.037,k*d*.434,s*w*.516,.159,k*d*.516,.063,col)
   bead(t,s*w*.516,.16,k*d*.516,.049,gold)
  }
 }
}
function hall(g,x,y,z,w,d,h,col,wall=cream){
 const t=G(g,x,y,z)
 b(t,0,h*.5,0,w,h,d,wall)
 for(let i=0;i<4;i++){
  const f=G(t,0,0,0,i*H),l=i%2?d:w,r=(i%2?w:d)*.5
  const n=Math.max(2,Math.round(l/.37))
  line(n,l/n,u=>{
   b(f,u,h*.55,r,l/n*.811,h*.62,.027,i===0?wood:ink)
   line(4,l/n*.16,v=>b(f,u+v,h*.65,r+.019,l/n*.119,h*.32,.021,warm))
  })
  line(n+1,l/n,u=>{
   rad(f,u,0,r,.044,h,cinnabar,8)
   rad(f,u,.02,r,.057,.081,gold,8)
  })
  b(f,0,h*.913,r,l+.082,.067,.097,wood)
 }
 eaves(t,h,w+.363,d+.37,.227+w*.118,col)
 if(h>.61){
  door(t,0,0,d/2+.049,.381,.54,0,cinnabar,gold)
  for(const s of S)lantern(t,s*w*.409,h,d/2+.136)
 }
}
function tower(g,x,z,w,n,col){
 const t=G(g,x,0,z)
 for(let j=0;j<n;j++){
  const r=w*(1-.393*j/n)
  hall(t,0,j*.68,0,r,r,j?.449:.659,col)
 }
 const y=(n-1)*.68+.784
 mast(t,0,y,0,.609,gold)
 for(let i=0;i<4;i++)rad(t,0,y+.094*i,0,.136-i*.023,.048,gold)
}
function pearl(g,x,y,z,r,n=1){
 const t=motion(G(g,x,y,z),'float',1.64,.059,x)
 a(t,0,0,0,r,r,r,ochre,2)
 a(t,-r*.325,r*.546,r*.738,r*.253,r*.132,r*.105,lemon,1)
 circle(n,n===1?0:r*.47,(u,v)=>star(t,u,v,r*.964,r*(n===1?.43:.215),red))
}
function cloud(g,x,y,z,r){
 circle(6,r*.53,(u,v,q,i)=>a(g,x+u,y+.041*(i%2),z+v,r*.499,r*.308,r*.449,lemon,1))
 a(g,x,y+.039,z,r*.62,r*.352,r*.651,cream,1)
}
function palm(g,x,z,h){
 const t=G(g,x,0,z);t.scale.setScalar(h)
 for(let i=0;i<9;i++)c(t,0,i*.112+.056,0,.042,.065,.119,i%2?wood:'#a46434',8)
 circle(9,0,(x,z,q,i)=>{
  const u=G(t,0,1,0,q)
  a(u,0,.046,.213,.105,.05,.29,i%2?leaf:tile,1).rotation.x=i%2?.29:-.34
  if(i%3===1)bead(u,0,-.053,.093,.072,wood)
 })
}
function island(g,y,r){
 c(g,0,y*.42,0,r*.678,.236,y*.84,'#ba6943',9)
 c(g,0,y*.88,0,r,r*.676,y*.24,'#de9259',9)
 rad(g,0,y-.02,0,r,.056,leaf,24)
 for(const s of S)cloud(g,s*r*.729,y*.57,.124,r*.494)
}
function pod(g,x,y,z,r,h,col){
 rotunda(g,x,y,z,r,h,milk,col,16,ink)
 dome(g,x,y+h,z,r,col,.771)
 circle(8,r*.917,(u,v,q)=>b(g,x+u,y+h*.913,z+v,.093,.15,.111,milk,q))
}
add('tourney','天下武道会馆',4,g=>{
 hall(g,0,0,-.4,2.146,1.225,1.148,ochre)
 b(g,0,.086,.747,1.633,.17,.983,wood)
 for(let i=0;i<7;i++)line(4,.226,z=>b(g,(i-3)*.221,.19,.747+z,.212,.051,.218,cream))
 for(const s of S){
  rad(g,s*1.012,0,.823,.058,1.348,cinnabar)
  b(g,s*1.012,1.023,.823,.281,.603,.047,red)
  badgeSun(g,s*1.012,1.079,.88,.096)
 }
 badgeSun(g,0,1.106,.411,.261)
})
function badgeSun(g,x,y,z,r){
 disc(g,x,y,z,r,cream)
 ring(g,x,y,z+.025,r,.024,gold)
 for(const q of [0,.83,-.83])b(g,x,y,z+.037,r*.216,r*1.48,.03,ink,0,0,q)
}
add('summit','七曜神坛',3,g=>{
 tower(g,0,-.377,1.135,3,tile)
 rad(g,0,0,.821,.499,.215,cinnabar)
 ring(g,0,.211,.821,.45,.044,gold,32,H)
 pearl(g,0,.676,.821,.301,4)
 circle(6,.962,(u,v,q,i)=>{rad(g,u,0,v,.123,.447,wood,8);pearl(g,u,.687,v,.16,i+1)},.51)
})
add('turtle','海岛修行屋',2,g=>{
 rad(g,0,0,0,1.322,.059,lake,48)
 rad(g,0,.059,0,1.081,.053,cream,36)
 wing(g,0,0,1.142,1.038,1,pink,red,'gable','shutter',.112)
 canopy(g,0,.619,.54,.603,red,.218,5)
 palm(g,-.795,-.409,1.178);palm(g,.883,-.315,.862)
 ring(g,.449,.378,.601,.136,.036,milk)
 line(3,.156,z=>b(g,0,.121,.931+z,.416,.034,.129,wood))
})
add('sacred','云巅神殿',4,g=>{
 island(g,.917,1.133)
 pod(g,0,.945,-.274,.523,.621,gold)
 portal(g,0,.945,.253,.403,cinnabar)
 circle(12,.946,(x,z,q)=>{if(z<.724){rad(g,x,.953,z,.049,.607,milk);rad(g,x,1.553,z,.082,.084,gold)}})
 ring(g,0,1.653,0,.955,.072,milk,48,H)
 steps(g,0,.913,.75,.633)
 orbit(g,0,2.053,-.284,.49,gold)
})
add('pillar','天阶试炼塔',3,g=>{
 rad(g,0,0,0,.811,.196,tile)
 c(g,0,1.239,0,.207,.401,2.173,cream,16)
 for(let i=0;i<8;i++)rad(g,0,.252+i*.25,0,.421-i*.021,.035,gold)
 c(g,0,2.406,0,1.021,.203,.456,red,24)
 rotunda(g,0,2.62,0,.769,.566,milk,gold)
 dome(g,0,3.14,0,.941,tile,.599)
 cloud(g,.491,1.446,0,.638)
})
add('cloud','筋斗云驿站',2,g=>{
 cloud(g,0,.298,0,1.127)
 hall(g,0,.507,0,1.395,1.034,.735,red)
 for(let i=0;i<3;i++)cloud(g,-.846+i*.194,1.812+i*.179,-.227,.276+i*.105)
 steps(g,0,.023,1.041,.814,6)
})
add('bamboo','竹林拳舍',2,g=>{
 hall(g,0,0,.166,1.537,1.147,.841,tile)
 for(const s of S)line(4,.32,(z,i)=>{
  const h=1.768-z*1.174
  rad(g,s*1.069,0,z-.36,.055,h,tile,8)
  for(let j=0;j<h-.07;j+=.289)rad(g,s*1.069,j,z-.36,.07,.039,leaf,8)
  a(g,s*1.069,h,z-.36,.281,.311,.227,leaf).rotation.z=s*.64
 })
})
add('flame','火焰山武馆',3,g=>{
 island(g,.651,1.105)
 hall(g,0,.686,-.162,1.53,1.101,.703,cinnabar,lemon)
 for(const s of S)for(let j=0;j<3;j++)shard(g,s*(.913+j*.111),.145,-.769+j*.538,.243,1.943-j*.467,j%2?tomato:gold)
 pearl(g,0,2.064,-.162,.287,3)
})
add('gate','界域南天门',3,g=>{
 for(const s of S)tower(g,s*.88,-.361,.599,2,blue)
 archway(g,0,.814,.092,.753,cinnabar,gold)
 b(g,0,1.604,.091,2.464,.141,.513,wood)
 eaves(g,1.68,2.394,.841,.538,tile)
 steps(g,0,0,.822,1.245,5)
})
add('bell','破晓钟楼',3,g=>{
 tower(g,-.357,-.211,1.035,4,cinnabar)
 tree(g,.903,0,-.606,1.032,3)
 const t=G(g,.789,0,.626)
 for(const s of S)rad(t,s*.335,0,0,.045,.972,wood)
 eaves(t,.951,.966,.608,.245,tile)
 const bell=motion(G(t,0,.899,0),'sway',2,.18)
 c(bell,0,-.237,0,.158,.25,.445,gold,12)
 bead(bell,0,-.489,0,.079,wood)
})
add('serpent','盘龙藏经阁',3,g=>{
 tower(g,0,0,1.144,3,blue)
 for(let j=0;j<62;j++){
  const q=j*.197
  bead(g,1.012*sin(q),.364+j*.039,1.012*cos(q),.14,j%5?tile:gold)
 }
 pearl(g,0,3.043,0,.335,6)
})
add('noodle','武道拉面铺',2,g=>{
 hall(g,0,0,0,1.825,1.12,.763,cinnabar)
 canopy(g,0,.677,.732,1.747,red)
 c(g,0,1.382,0,.608,.322,.439,milk,36)
 rad(g,0,1.607,0,.55,.029,ochre,36)
 for(let j=0;j<6;j++)ring(g,0,1.653,0,.182+j*.058,.026,lemon,32,H)
 for(const s of S)bar(g,.102+s*.067,1.636,0,.641+s*.126,2.332,.056,.041,wood)
})
add('hour','时光修炼室',3,g=>{
 for(const s of S)pod(g,s*.843,0,-.216,.403,1.033,gold)
 hall(g,0,0,.151,1.078,1.146,1.321,milk)
 disc(g,0,1.216,.944,.379,cream)
 ring(g,0,1.216,.971,.379,.041,gold)
 circle(12,.306,(x,z,q)=>b(g,x,1.216+z,1,.035,.06,.033,ink,0,0,-q))
 b(g,-.078,1.242,1.018,.211,.037,.043,ink,0,0,-.356)
 b(spin(G(g,0,1.216,1.053),'z',-.52),0,.123,0,.032,.266,.028,red)
})
add('west','西都胶囊总部',4,g=>{
 pod(g,0,0,-.208,.929,1.156,blue)
 pod(g,-.792,0,.415,.411,.699,sky)
 pod(g,.811,0,.332,.415,.846,gold)
 portal(g,0,0,.745,.515,blue)
 const t=spin(G(g,0,2.686,-.206),'y',.67)
 t.rotation.z=-.63
 for(const s of S)a(t,0,s*.248,0,.333,.349,.333,s<0?milk:blue,2)
 rad(t,0,-.221,0,.333,.446,cream)
 ring(t,0,0,0,.337,.028,ink,32,H)
})
add('gravity','重力训练舱',3,g=>{
 rad(g,0,0,0,1.119,.222,ink)
 a(g,0,1.106,0,1,1,1,red,2)
 for(const z of [-.35,.35])ring(g,0,1.106,z,.94,.074,cream,48)
 ring(g,0,1.106,0,1.016,.063,ink,48,H)
 portal(g,0,0,1,.448,ink)
 fan(g,0,1.147,1.008,.342,gold,true)
})
add('dome','穹顶发明馆',3,g=>{
 pod(g,-.318,0,-.295,.832,.781,sky)
 pod(g,.554,0,.535,.566,.575,ochre)
 portal(g,-.318,0,.563,.431,blue)
 mast(g,-.318,1.461,-.295,.773)
 for(const s of S)ring(g,-.318,1.952+s*.078,-.295,.213,.033,gold,32,H)
})
add('shuttle','星际修行港',4,g=>{
 rotunda(g,0,0,0,1.123,.48,ink,ochre)
 const t=motion(G(g,0,.777,0),'float',1.33,.08)
 a(t,0,.64,0,.626,.954,.626,milk,2)
 ring(t,0,.611,0,.632,.061,sky,36,H)
 roundel(t,0,.932,.597,.199,ink,light)
 circle(4,.621,(x,z,q)=>{
  const fin=G(t,x,0,z,q)
  c(fin,0,.176,0,.081,.233,.712,tomato,8)
  rad(fin,0,-.224,0,.182,.167,ink)
 },.78)
})
add('radar','寻珠雷达站',2,g=>{
 pod(g,0,0,0,.853,.769,jade)
 portal(g,0,0,.864,.434,jade)
 const t=G(g,0,1.77,0,0,-.279)
 disc(t,0,0,0,.653,tile,.202)
 ring(t,0,0,.115,.609,.061,milk,40)
 for(const r of [.183,.374,.528])ring(t,0,0,.111,r,.012,mint)
 circle(7,.361,(x,z,q)=>bead(t,x,.788*z,.132,.054,gold))
 b(spin(G(t,0,0,.181),'z',1.45),0,.273,0,.033,.551,.022,light)
})
add('monorail','西都空轨站',3,g=>{
 wing(g,0,-.327,1.449,1.225,2,cream,sky,'flat','glass')
 for(const s of S)rad(g,s*.979,0,.466,.098,1.408,ink)
 b(g,0,1.411,.466,2.771,.105,.494,gold)
 const t=motion(G(g,0,1.73,.462),'float',1.49,.051)
 a(t,0,0,0,1.191,.344,.39,sky,2)
 line(6,.281,x=>disc(t,x,.016,.374-.14*x*x,.099,ink))
 mast(g,0,1.317,-.624,.684)
})
add('senzu','仙豆药庐',2,g=>{
 hall(g,0,0,0,1.453,1.271,.719,tile)
 c(g,0,1.401,0,.439,.267,.399,'#c98246',12)
 for(const s of S)a(g,s*.19,1.911,0,.205,.47,.195,leaf,1).rotation.z=-s*.73
 grove(g)
})
function grove(g){for(const s of S)tree(g,s*1.013,0,-.724,.89,3)}
add('fruit','神树果园',3,g=>{
 hall(g,0,0,.416,1.171,1.021,.719,ochre)
 rad(g,0,0,-.295,.231,1.804,wood)
 circle(8,.642,(x,z,q,i)=>{
  const h=1.63+i%3*.214
  bar(g,0,.633,-.295,x,h,z-.295,.139,wood)
  a(g,x,h,z-.295,.552,.6,.461,i%2?leaf:tile,1)
  bead(g,x,h-.22,z+.089,.157,red)
 })
 a(g,0,2.427,-.295,.71,.459,.632,leaf,1)
})
add('arena','界王星训练营',3,g=>{
 cloud(g,0,.369,0,1.175)
 a(g,0,1.122,0,.904,.904,.904,leaf,2)
 ring(g,0,1.122,0,.916,.083,cream,48,H+.331)
 pod(g,0,1.934,0,.411,.414,gold)
 orbit(g,0,1.122,0,1.207,blue,.627)
})
add('desert','沙漠变形车库',3,g=>{
 wing(g,0,-.289,1.939,1.379,1,lemon,red,'flat','glass')
 for(const s of S){
  c(g,s*.884,.8,-.223,.338,.338,1.52,tomato,24,H)
  fan(g,s*.884,.8,.573,.296,cream,true)
 }
 pod(g,0,.683,-.311,.565,.451,gold)
 rail(g,0,.687,.461,1.062,ink)
})
add('jade','碧泉隐居宫',3,g=>{
 grove(g)
 hall(g,0,0,-.273,1.369,1.178,.861,tile)
 hall(g,0,1.105,-.273,.791,.775,.538,jade)
 rad(g,0,0,.872,.456,.065,lake)
 bloomLotus(g)
})
function bloomLotus(g){
 circle(9,.197,(x,z,q)=>a(g,x,.201,.874+z,.077,.092,.199,pink,1).rotation.set(-.69,q,0,'YXZ'))
 bead(g,0,.243,.874,.118,gold)
}
add('wish','七星祈愿宫',4,g=>{
 for(const s of S)tower(g,s*.91,-.384,.517,3,tile)
 hall(g,0,0,.174,1.05,1.126,1.061,red)
 const t=spin(G(g,0,2.418,0),'y',.458)
 circle(7,.935,(x,z,q,i)=>pearl(t,x,.115*Math.sin(2*q),z,.209,i+1))
 pearl(g,0,2.501,0,.488,4)
 ring(g,0,2.418,0,.941,.028,gold,48,H)
})
