// Fictional city arenas with an open roof so the court is readable from above.
import {collection,G,b,c,a,rad,ring,disc,bar,hip,spin,motion,bead,circle,line,S,H,P,sin,cos,milk,gold,ink,cream,metal,warm,red,light,navy,portal,star,mast} from './parts.js'
const [nba,add]=collection('nba','#63788b','#fff9c8','#243048')
export {nba}
function court(g,col,trim){
 const t=G(g,0,.132,0)
 b(t,0,-.061,0,1.956,.122,1.184,col)
 line(14,.067,(z,i)=>b(t,0,.004,z,1.73,.012,.067,i%2?'#e69a48':'#f5b969'))
 b(t,0,.014,0,.014,.008,.934,milk)
 for(const s of S){
  b(t,0,.014,s*.464,1.731,.008,.014,milk)
  b(t,s*.86,.014,0,.013,.008,.939,milk)
  b(t,s*.692,.015,0,.316,.008,.296,col)
  ring(t,s*.531,.022,0,.117,.008,milk,24,H)
  for(let j=-9;j<9;j++){
   const q=j*P/18
   bar(t,s*(.78-.402*cos(q)),.022,.402*sin(q),s*(.78-.402*cos(q+P/18)),.022,.402*sin(q+P/18),.014,milk)
  }
  b(t,s*.931,.139,0,.062,.278,.081,navy)
  b(t,s*.859,.262,0,.184,.03,.036,metal)
  b(t,s*.784,.259,0,.024,.136,.223,milk)
  b(t,s*.767,.259,0,.014,.083,.125,ink)
  ring(t,s*.711,.234,0,.049,.011,red,16,H)
  circle(8,.044,(x,z)=>bar(t,s*.711+x,.23,z,s*.711+x*.64,.155,z*.64,.004,milk))
 }
 rad(t,0,.018,0,.149,.01,col,32)
 star(G(t,0,.035,0,0,-H),0,0,0,.113,trim)
}
function ball(g,x,y,z,r){
 const t=spin(G(g,x,y,z),'y',.89)
 a(t,0,0,0,r,r,r,'#f8802b',2)
 for(const q of [0,H])ring(t,0,0,0,r,.009,navy,32,0,q)
 ring(t,0,0,0,r,.009,navy,32,H)
 for(const s of S)ring(t,0,s*r*.728,0,r*.684,.008,navy,24,H)
}
function arch(g,z,y,h,col){
 for(let j=-10;j<10;j++){
  const x=j*.126
  bar(g,x,y+h*(1-x*x/1.588),z,x+.126,y+h*(1-(x+.126)**2/1.588),z,.057,col)
 }
}
function arena(id,name,col,trim,style,roof){
 add(id,name,4,g=>{
  court(g,col,trim)
  const n=[16,24,12,32,20][style],power=[.69,.89,.535,1,.73][style]
  // Superellipse perimeter, with straight sections by the sidelines.
  function point(j,i){
   const q=P*2*j/n,curve=v=>Math.sign(v)*Math.abs(v)**power
   return [(1.022+i*.067)*curve(sin(q)),(.641+i*.103)*curve(cos(q))]
  }
  for(let i=0;i<5;i++)for(let j=0;j<n;j++){
   const [x,z]=point(j-.5,i),[u,v]=point(j+.5,i)
   const w=Math.hypot(x-u,z-v),q=Math.atan2(z-v,u-x)
   const t=G(g,(x+u)/2,0,(z+v)/2,q)
   const h=.222+i*.101+(style===2?.106:0)*Math.abs(sin(q))
   b(t,0,h/2,0,w+.026,h,.144,i===4?navy:i%2?col:trim)
   if(i!==4){
    line(5,w*.181,(a,k)=>b(t,a,h+.028,0,w*.148,.065,.072,k===0?metal:(j+i)%4===1?trim:col))
    continue
   }
   b(t,0,.343,.077,w,.276,.033,'#396586')
   b(t,0,.479,.095,w,.027,.026,light)
   line(3,w*.299,a=>b(t,a,.343,.103,.019,.265,.029,metal))
   b(t,0,h,.012,w+.052,.117,.212,col)
   b(t,0,h+.059,.016,w+.062,.027,.215,trim)
   b(t,0,.112,.084,w,.152,.044,col)
   if(style===2||style===0)bar(t,-w*.43,.043,.101,w*.43,.561,.101,.039,trim)
   if(style===1||style===4)b(t,-w*.415,.346,.12,.049,.655,.071,trim)
  }
  portal(g,0,0,1.19,.632,col,trim)
  for(const s of S){
   b(g,s*.551,.313,1.123,.143,.628,.194,col)
   line(4,.084,u=>b(g,s*.551,.356+u,1.226,.106,.041,.029,warm))
  }
  roof(g,col,trim)
 })
}
function screen(g,x,y,z,w,col){
 const t=G(g,x,y,z)
 b(t,0,0,0,w,.345,.109,col)
 b(t,0,0,.064,w-.043,.29,.033,navy)
 for(const s of S)line(4,.049,u=>b(t,s*w*.305,u,.091,w*.218,.023,.021,s>0?light:gold))
 star(t,0,0,.101,.115,milk)
}
function crown(g,col,n,h){
 circle(n,1,(x,z,q,i)=>{
  const t=G(g,1.16*x,.69,.953*z,q)
  hip(t,0,0,0,.25,i%2?h:h*.618,.154,col,.028,.026)
  bead(t,0,i%2?h:h*.618,0,.028,warm)
 })
}
function lights(g,col,h=1.113){
 for(const s of S)for(const k of S){
  const t=G(g,s*.928,0,k*.715,s*k*.667)
  rad(t,0,0,0,.033,h,metal)
  b(t,0,h,0,.419,.227,.067,col)
  for(const y of [-.05,.05])line(4,.092,x=>disc(t,x,h+y,.049,.04,warm))
 }
}
function roofRing(g,y,col,r=1.163){
 const t=G(g,0,y,0);t.scale.z=.813
 ring(t,0,0,0,r,.079,col,48,H)
}
function sail(g,col,h){
 for(const s of S)for(let j=-6;j<=6;j++){
  const x=j*.154,y=h*(1-x*x)
  bar(g,x,.648,s*.981,x,.684+y,s*.731,.152,col,.051)
  bar(g,x,.651,s*1.106,x,.684+y,s*.731,.021,milk)
 }
}
function bridge(g,col,h){
 for(const s of S){
  arch(g,s*.821,.562,h,col)
  line(9,.234,x=>bar(g,x,.643,s*.821,x,.562+h*(1-x*x/1.588),s*.821,.021,metal))
 }
}
function board(g,col){
 for(const s of S)rad(g,s*.417,.615,-.962,.037,.679,metal)
 screen(g,0,1.236,-.962,1.041,col)
}
function drum(g,col,trim){
 roofRing(g,.995,col)
 circle(16,1,(x,z,q,i)=>b(g,x*1.16,.826,z*.953,.092,.366,.079,i%2?trim:col,q))
}
const purple='#54238e',green='#08805b',orange='#ff7722',blue='#1a54bf',maroon='#862342',cyan='#25bbd6'
arena('la','洛城紫金馆',purple,gold,1,(g,c,t)=>{crown(g,t,16,.548);ball(g,0,1.081,1.069,.277)})
arena('boston','波城绿荫馆',green,milk,0,(g,c,t)=>{bridge(g,c,.644);board(g,t);for(const s of S)star(g,s*.529,.894,.863,.114,gold)})
arena('ny','纽约花园馆',blue,orange,3,(g,c,t)=>{drum(g,c,t);roofRing(g,1.104,t);ball(g,0,1.358,-.929,.291)})
arena('bay','金湾大桥馆',blue,gold,4,(g,c,t)=>{
 for(const s of S){
  b(g,s*.792,.762,.82,.106,1.512,.137,t)
  line(8,.174,x=>bar(g,s*.792,1.473,.82,x,.69,.932,.014,t))
 }
 screen(g,0,.829,1.137,.831,c)
})
arena('chicago','芝城红角馆',red,navy,2,(g,c,t)=>{sail(g,c,.407);for(const s of S)bar(g,s*.861,.665,.824,s*1.312,1.457,.344,.149,milk)})
arena('miami','迈城霓虹馆','#e84497',cyan,1,(g,c,t)=>{roofRing(g,.716,t);roofRing(g,.881,c,1.059);lights(g,t,1.222)})
arena('dallas','达拉斯星馆',navy,metal,0,(g,c,t)=>{sail(g,t,.636);star(g,0,1.068,.926,.349,blue)})
arena('houston','休城升空馆',red,milk,4,(g,col,t)=>{
 for(const s of S){
  rad(g,s*1.18,.51,0,.161,.67,milk)
  c(g,s*1.18,1.358,0,.012,.16,.356,col,12)
 }
 bridge(g,col,.447)
})
arena('denver','丹佛雪峰馆',navy,gold,2,(g,c,t)=>{crown(g,milk,12,.768);screen(g,0,.861,1.106,.855,t)})
arena('phoenix','凤凰城日冕馆',purple,orange,3,(g,c,t)=>{
 const sun=spin(G(g,0,1.095,-.894),'z',.46)
 disc(sun,0,0,0,.357,t)
 circle(14,.443,(x,z,q)=>b(sun,x,z,0,.072,.214,.053,gold,0,0,-q))
 roofRing(g,.721,t)
})
arena('toronto','多伦多枫火馆',red,metal,0,(g,c,t)=>{board(g,c);for(const s of S){mast(g,s*1.194,.625,0,1.36,t);rad(g,s*1.194,1.584,0,.207,.139,c)}})
arena('brooklyn','布城黑钢馆',navy,milk,2,(g,c,t)=>{bridge(g,c,.833);for(const s of S)bar(g,s*1.169,.581,.812,-s*.566,1.209,.812,.046,t)})
arena('philly','费城钟楼馆',blue,red,4,(g,col,t)=>{lights(g,col);c(g,0,1.088,1.121,.141,.271,.362,gold,16);bead(g,0,.893,1.121,.078,t);arch(g,1.132,.553,.817,col)})
arena('atlanta','亚城红翼馆',red,gold,1,(g,c,t)=>{for(const s of S)for(let j=0;j<6;j++)bar(g,s*.607,.648,.633-j*.202,s*1.25,1.363-j*.119,.397-j*.198,.144,j%2?t:c)})
arena('milwaukee','密城森林馆','#165749',cream,0,(g,c,t)=>{sail(g,c,.34);lights(g,c,1.379);board(g,t)})
arena('portland','波特兰玫瑰馆',navy,red,3,(g,c,t)=>{circle(16,1,(x,z,q)=>a(g,x*1.14,.878,z*.913,.22,.262,.114,t,1).rotation.set(-.462,q,0,'YXZ'));ball(g,0,.93,1.186,.184)})
arena('sac','国王光束馆',purple,metal,2,(g,c,t)=>{crown(g,c,10,.446);for(const s of S){bar(g,s*.74,.673,-.837,0,2.051,-.837,.06,light);mast(g,s*.74,.653,-.837,1.06,t)}})
arena('indy','印城赛道馆',gold,navy,4,(g,c,t)=>{drum(g,t,c);for(let i=-5;i<=5;i++)for(const s of S)b(g,i*.111,.922+s*.056,1.042,.11,.11,.041,(i+s/2+.5)%2?milk:navy)})
arena('memphis','孟城蓝调馆',cyan,navy,0,(g,c,t)=>{bridge(g,c,.394);for(let i=-4;i<=4;i++)rad(g,i*.211,.643,-.784,.085,.655+.318*cos(i*1.66),i%2?t:metal)})
arena('orlando','奥兰多魔星馆',blue,metal,3,(g,c,t)=>{lights(g,c);const f=spin(G(g,0,1.238,-.814),'z',.537);star(f,0,0,0,.549,gold);ring(f,0,0,0,.55,.047,t)})
arena('minn','明州冰湖馆','#23508c','#83dcce',1,(g,c,t)=>{crown(g,t,20,.513);roofRing(g,.953,milk,1.019);board(g,c)})
arena('okc','雷霆穹顶馆',cyan,orange,2,(g,c,t)=>{sail(g,c,.584);for(const s of S)bar(g,s*1.161,.71,.354,s*.159,1.265,-.889,.095,t)})
arena('spurs','银城马刺馆',navy,metal,0,(g,c,t)=>{lights(g,c);bridge(g,t,.503);ball(g,0,1.378,-.829,.279)})
arena('utah','盐湖峡谷馆','#573888',gold,4,(g,c,t)=>{for(const s of S)line(11,.191,(x,i)=>b(g,x,.836,s*.874,.167,.433+.383*sin(i*1.432),.179,i%2?t:orange));board(g,c)})
arena('pacific','太平洋帆影馆',red,blue,1,(g,c,t)=>{for(const s of S){mast(g,s*.573,.64,s*.883,1.039);for(let i=0;i<11;i++)bar(g,s*.573,1.573-i*.083,s*.883,s*(.379-i*.143),.686,s*.883,.093,i%3?milk:t)}ball(g,0,.922,1.148,.216)})
