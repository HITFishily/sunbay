// Hill country, elven sanctuaries, mountain keeps and the shadow lands.
import {collection,G,b,c,a,rad,ring,disc,bar,hip,arch,door,tree,flower,wing,drum,spire,gem,shard,pennant,rail,roundel,steps,spin,motion,bead,circle,line,S,H,milk,gold,wood,jade,leaf,ink,cream,metal,warm,red,light} from './parts.js'
const [realm,add]=collection('realm','#91b563','#ece0ba','#776352')
export {realm}
const moss='#588136',stone='#9195a7',ash='#393448',wine='#95324a',copper='#be7438'
function keep(g,x,z,r,h,col,roof){
 const t=G(g,x,0,z)
 const floors=Math.ceil(h/.93)
 for(let i=0;i<floors;i++)drum(t,0,i*h/floors,0,r,h/floors,col,col===ash?ink:cream,8)
 circle(8,r,(u,v,q)=>{
  b(t,u,h*.49,v,.064,h,.075,col,q)
  b(t,u,h+.079,v,r*.388,.171,.126,col,q)
 })
 if(roof)spire(t,0,h+.066,0,r*1.23,r*2.43,roof)
 else pennant(t,0,h,0,col===ash?red:jade)
}
function wheel(g,x,y,z,r,blades,col){
 const t=spin(G(g,x,y,z),'z',.64)
 ring(t,0,0,0,r*.78,.034,wood,32)
 circle(blades,0,(u,v,q)=>{
  const f=G(t,0,0,0,0,0,q)
  b(f,0,r/2,0,.042,r,.04,wood)
  b(f,.053,r*.74,0,blades>6?.119:.185,r*.48,.062,col)
 })
 disc(t,0,0,.036,.093,gold,.108)
}
function hill(g,x,z,w,col){
 const t=G(g,x,0,z)
 for(let i=0;i<8;i++)c(t,0,.055+i*.11,0,w*Math.sqrt(1-((i+1)/8)**2),w*Math.sqrt(1-(i/8)**2),.11,moss,28).scale.z*=.91/w
 b(t,0,.31,.523,w*1.48,.62,.39,cream)
 hip(t,0,.591,.506,w*1.72,.148,.55,leaf,w*1.21,.39)
 disc(t,0,.344,.735,.325,col)
 ring(t,0,.344,.762,.327,.042,wood)
 disc(t,0,.344,.802,.049,gold)
 for(const s of S)roundel(t,s*w*.557,.357,.754,.128,wood,warm)
 line(7,w*.189,(u,i)=>flower(t,u,.713,.627,i%2?red:milk,.063))
 b(t,-w*.377,.852,-.158,.163,.519,.172,copper)
 b(t,-w*.377,1.11,-.158,.214,.084,.214,wood)
}
function grove(g,col=leaf){
 for(const s of S){
  const t=G(g,s*.849,0,-.322)
  c(t,0,.744,0,.061,.197,1.49,wood,8)
  circle(6,.284,(x,z,q,i)=>{
   const y=1.33+i%3*.237
   bar(t,0,.601,0,x,y,z,.078,wood)
   a(t,x,y,z,.289,.357,.296,i%2?col:moss,1)
  })
  a(t,0,1.956,0,.388,.365,.421,col,1)
 }
}
function cliff(g,h,col=stone){
 for(let i=-3;i<=3;i++){
  const y=h*(1-Math.abs(i)*.181)
  c(g,i*.341,y/2,-.46,.175,.423,y,col,7)
  c(g,i*.341,y+.179,-.46,.019,.181,.367,milk,7)
 }
}
function beacon(g,x,y,z){
 const t=motion(G(g,x,y,z),'float',3,.043)
 circle(6,.113,(u,v,q,i)=>shard(t,u,0,v,.074,i%2?.331:.211,i%2?gold:red))
 c(g,x,y-.087,z,.297,.099,.226,ash,10)
}
add('shire','夏尔圆门居',2,g=>{hill(g,0,0,1.17,jade);tree(g,.93,0,-.635,.964)})
add('orchard','袋底果庄',3,g=>{grove(g,gold);hill(g,0,.203,1.053,wine);for(const s of S)rail(g,s*.831,0,1.14,.674,wood)})
add('mill','绿丘风磨坊',3,g=>{hill(g,.304,.14,.921,wood);keep(g,-.575,-.239,.408,1.565,cream,wine);wheel(g,-.575,1.227,.328,.804,4,cream)})
add('inn','跃马旅舍',3,g=>{wing(g,-.28,-.17,1.448,1.39,2,cream,wine,'gable','timber');wing(g,.709,.268,.789,1.104,1,cream,wood,'gable','timber');pennant(g,-.259,1.836,0,wine)})
add('brew','麦溪酿酒坊',2,g=>{wing(g,0,-.273,1.941,1.284,1,cream,moss,'gable','timber');wheel(g,.539,.661,.648,.573,12,copper);for(const x of [-.858,-.46])drum(g,x,0,.801,.157,.436,wood,ink,0)})
add('haven','幽谷长廊',4,g=>{grove(g,gold);wing(g,0,.32,2.024,.847,2,milk,jade,'hip','arch');keep(g,-.464,-.473,.376,1.94,milk,jade);steps(g,0,0,1.095,1.31)})
add('goldwood','金叶树宫',4,g=>{grove(g,gold);rad(g,0,0,0,.225,1.817,wood);drum(g,0,1.141,0,.694,.685,cream,gold,12);spire(g,0,1.816,0,.835,.86,jade);for(let j=0;j<20;j++)b(g,.65*Math.sin(j*.279),.055+j*.055,.65*Math.cos(j*.279),.247,.062,.4,wood,j*.279)})
add('swan','天鹅白港',3,g=>{drum(g,0,0,0,.755,.894,milk,gold,12);for(const s of S)for(let i=0;i<5;i++)shard(g,s*(.49+i*.151),.48,.32-i*.221,.173,.716+i*.261,milk,-s*.119);gem(g,0,1.465,0,.433,light)})
add('moon','月泉圣堂',3,g=>{keep(g,0,-.546,.535,1.617,milk,jade);rad(g,0,0,.566,.62,.196,light);ring(g,0,.184,.566,.61,.061,cream,36,H);ring(g,0,1.028,.563,.49,.073,gold);gem(g,0,1.025,.563,.246,jade)})
add('grey','灰港引航塔',3,g=>{keep(g,0,-.24,.59,2.638,stone);beacon(g,0,2.841,-.24);for(const s of S)wing(g,s*.715,.402,.716,.817,1,cream,jade,'hip','arch')})
add('white','白城七重台',4,g=>{
 for(let i=0;i<7;i++){
  const r=1.212-i*.132
  rad(g,0,i*.294,-i*.024,r,.291,milk,36)
  circle(24,r,(x,z,q)=>b(g,x,i*.294+.177,z-i*.024,.052,.116,.021,ink,q))
  rad(g,0,i*.294+.261,-i*.024,r+.031,.049,metal,36)
 }
 keep(g,0,-.166,.297,2.806,milk,ink);arch(g,0,0,1.241,.447,.544,gold,wood)
})
add('mark','金鬃王厅',3,g=>{wing(g,0,0,1.859,1.5,2,wood,gold,'gable','timber');for(const s of S){bar(g,s*.875,1.361,.831,-s*.262,2.123,.831,.082,wood);pennant(g,s*.994,0,.895,jade)}steps(g,0,0,1.104,1.05)})
add('fort','圣盔山堡',4,g=>{cliff(g,1.653);for(const s of S)keep(g,s*.851,.332,.384,1.329,stone);b(g,0,.46,.407,1.57,.926,.534,stone);arch(g,0,0,.704,.696,.815,cream,wood);line(7,.159,x=>b(g,x,.986,.593,.094,.139,.14,stone))})
add('watch','风云岗哨',2,g=>{keep(g,-.15,-.135,.669,1.483,stone);for(let j=0;j<5;j++)b(g,.905*Math.sin(j*.46),.192+j*.094,.905*Math.cos(j*.46),.24,.385+j*.188,.241,stone,j*.46)})
add('fire','群山烽火台',3,g=>{cliff(g,1.327);keep(g,0,.317,.511,1.195,stone);beacon(g,0,1.393,.317);for(const s of S)tree(g,s*.867,0,.596,.917,1)})
add('gate','星纹矿门',3,g=>{cliff(g,1.797,ash);arch(g,0,0,.075,1.206,1.47,metal,ink);ring(g,0,1.48,.126,.325,.037,light);for(const s of S)shard(g,s*.687,0,.492,.2,1.301,light)})
add('forge','孤山锻造炉',3,g=>{wing(g,0,0,1.46,1.385,1,stone,ash,'hip','arch');for(const s of S){keep(g,s*.873,-.26,.342,s<0?1.425:1.793,ash);beacon(g,s*.873,s<0?1.65:2.01,-.26)}wheel(g,0,.767,.863,.428,8,gold)})
add('treasure','山腹宝库',3,g=>{cliff(g,1.176);drum(g,0,0,.203,.887,.848,ash,copper,10);circle(9,.581,(u,v,q,i)=>shard(g,u,.85,v+.203,.193,.395+i*.062,gold));gem(g,0,1.889,.109,.427,light)})
add('lake','长湖水榭',3,g=>{rad(g,0,0,0,1.301,.044,light);for(const s of S){for(const k of S)rad(g,s*.724,0,k*.432,.079,.396,wood);wing(g,s*.511,-.159,.953,1.166,s<0?2:1,cream,s<0?wine:jade,'gable','timber',.383)}b(g,0,.366,0,2.363,.081,1.994,wood);steps(g,0,0,1.232,.692,6)})
add('isengard','黑曜四棱塔',4,g=>{keep(g,0,0,.516,2.694,ash);for(const s of S)for(const k of S)hip(g,s*.471,0,k*.471,.564,3.642,.564,ash,.036,.036);gem(g,0,3.216,0,.294,red)})
add('crater','末日火山殿',4,g=>{for(let i=0;i<7;i++)c(g,0,.152+i*.29,0,1.071-i*.12,1.279-i*.12,.321,i%2?ash:'#60353b',10);ring(g,0,2.055,0,.382,.081,red,28,H);beacon(g,0,2.244,0);arch(g,0,0,1.13,.663,.688,ink,red)})
add('veil','暗影双堡',3,g=>{for(const s of S)keep(g,s*.697,0,.453,s<0?2.014:1.463,ash,wine);b(g,0,1.117,0,1.202,.418,.566,ash);line(5,.182,x=>b(g,x,1.126,.299,.048,.191,.035,red))})
add('ranger','游侠林屋',2,g=>{grove(g);wing(g,0,.269,1.269,1.082,1,cream,moss,'gable','timber');rail(g,.755,0,1.036,.693,wood)})
add('rune','秘银刻印院',3,g=>{drum(g,0,0,0,.989,1.063,stone,metal,12);const t=spin(G(g,0,1.671,0),'y',.49);circle(8,.76,(x,z,q)=>shard(t,x,-.468,z,.171,.899,metal));ring(t,0,0,0,.774,.051,light,32,H);gem(g,0,1.81,0,.377,jade)})
add('crown','星冠议事厅',4,g=>{circle(5,.811,(x,z,q)=>keep(g,x,z,.266,1.08-z*.591,milk,jade),Math.PI);keep(g,0,0,.462,2.389,cream,gold);steps(g,0,0,1.051,.897,5)})
