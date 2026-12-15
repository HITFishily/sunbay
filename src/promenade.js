import {a,b,c,G,rad,bar,hip,bush,bead,ring,flower,star,circle,line,S,P,H,sin,cos,ink,oak,wood,gold,milk,jade,red,leaf,peach,sand,lake,pink} from './atelier.js'
import {bulb,spin,rock} from './kit.js'

export const streetLights=[]
const light=(id,name,build)=>streetLights.push({id,name,w:1,d:1,build,lamp:true,fresh:true})
const iron='#25404e',brass='#d99431',warm='#ffe196',ice='#b6f6ff',petal='#ffc0d2'
function foot(g,h,paint=iron,collar=brass){
 for(const [y,r,t,color] of [[0,.173,.044,'#e1c89e'],[.044,.132,.054,paint],[.096,.093,.091,paint],[.183,.084,.025,collar],[.207,.062,.08,paint]]){
  rad(g,0,y,0,r,t,color,10)
 }
 c(g,0,(h+.252)/2,0,.026,.048,h-.252,paint,10)
 for(let y of [.306,h-.04])rad(g,0,y,0,.051,.033,collar,10)
}
function planted(g,color=red){
 for(const s of S){
  bush(g,.151*s,.001,-.075,.111)
  flower(g,.167*s,.013,.062,color,.052)
 }
}
function globe(g,x,y,z,r,tint,power,reach=2.21){
 const m=a(g,x,y,z,r,r,r,tint,1)
 bulb(m,tint,power,reach,r*3.65)
}
light('gaslamp','蔷薇双灯',g=>{
 foot(g,1.143)
 for(const s of S){
  const x=s*.269
  bar(g,0,.703,0,x,.965,0,.032,iron)
  b(g,x*.5,.963,0,.286,.044,.059,iron)
  ring(g,s*.088,.923,0,.075,.012,brass,14)
  c(g,x,1,0,.094,.039,.069,iron,6)
  bulb(c(g,x,1.145,0,.122,.083,.234,warm,6),warm,.69,2.39,.48)
  circle(6,.125,(u,v)=>bar(g,x+.633*u,1.027,v*.633,x+u,1.263,v,.014,iron))
  c(g,x,1.316,0,.033,.157,.116,iron,6)
  bead(g,x,1.399,0,.036,gold)
 }
 bead(g,0,1.174,0,.048,gold);planted(g,pink)
})
light('swan','白鹭弯臂灯',g=>{
 const t=G(g,0,0,-.227)
 foot(t,1.203,'#57788f',milk)
 let last=[0,1.18]
 for(let i=1;i<=8;i++){
  const q=H*i/8,x=.312*(1-cos(q)),y=1.18+.312*sin(q)
  bar(t,0,last[1],last[0],0,y,x,.066,'#57788f');last=[x,y]
 }
 b(t,0,1.489,.459,.191,.062,.401,ink)
 b(t,0,1.531,.46,.16,.033,.308,jade)
 bulb(b(t,0,1.445,.481,.169,.052,.338,'#d9f7ff'),'#b1e4ff',1.49,2.87,.57)
 for(let s of S)for(let j=0;j<3;j++)b(t,s*.068,1.56,.373+j*.086,.012,.026,.034,milk)
 b(t,0,.102,0,.229,.184,.215,'#88a3ad')
 line(4,.053,x=>b(t,x,.107,.11,.026,.079,.009,ink))
})
light('palacelamp','长安宫灯',g=>{
 foot(g,1.016,'#9e3030',gold)
 b(g,0,.953,0,.714,.053,.061,wood)
 for(let s of S){
  bar(g,s*.041,.781,0,s*.227,.947,0,.037,wood)
  const t=G(g,s*.274,.899,0)
  rad(t,0,-.046,0,.025,.095,gold)
  bulb(a(t,0,-.174,0,.123,.154,.119,'#ff683a',1),'#ff813b',.74,2.15,.468)
  for(let i of S)rad(t,0,-.189+i*.139,0,.075,.035,gold,8)
  for(let j of [-1,0,1])b(t,.022*j,-.391,0,.015,.146,.018,red)
  bead(t,0,-.314,0,.03,brass)
 }
 bulb(c(g,0,1.159,0,.159,.149,.321,'#ffd77c',8),'#ffbc66',.826,2.44,.582)
 for(let s of S)for(let v of S)b(g,s*.112,1.157,.111*v,.025,.336,.024,wood)
 hip(g,0,1.31,0,.468,.146,.466,iron,.148,.143)
 for(let s of S)for(let v of S)bar(g,s*.146,1.363,v*.152,s*.267,1.398,v*.267,.036,iron)
 bead(g,0,1.502,0,.056,gold);planted(g)
})
light('pearls','珍珠球灯',g=>{
 foot(g,1.215,jade,milk)
 for(let s of S){
  bar(g,0,.763,0,.235*s,.987,0,.043,jade)
  rad(g,.235*s,.96,0,.071,.054,gold)
  globe(g,.235*s,1.104,0,.136,'#fff5c3',.461)
 }
 rad(g,0,1.213,0,.087,.057,jade)
 globe(g,0,1.418,0,.177,'#fff3c7',.79,2.496)
 ring(g,0,1.418,0,.177,.013,brass,24,H)
 planted(g,'#b799fb')
})
light('moonlamp','星月路灯',g=>{
 foot(g,.937,'#394478',gold)
 ring(g,0,1.239,0,.324,.026,brass,26)
 for(let j=0;j<11;j++){
  const q=-1.844+j*.31,r=.036+.051*sin(j*P/10)
  const m=bead(g,sin(q)*.258,1.254-cos(q)*.258,0,r,'#ffd25b')
  m.userData.lampGlass=true
 }
 b(g,.078,1.483,0,.014,.134,.016,brass)
 const q=star(g,.078,1.322,.002,.143,'#fff19d')
 q.traverse(o=>{if(o.isMesh)o.userData.lampGlass=true})
 bulb(bead(g,.078,1.316,.021,.066,'#ffe380'),'#ffe380',1.28,2.244,.62)
 bead(g,0,1.591,0,.034,'#ffa938')
 for(let s of S)flower(g,.186*s,.01,.014,'#ffce4e',.092)
})
light('lilylamp','郁金香花灯',g=>{
 foot(g,.892,'#307966',gold)
 for(const i of [-1,0,1]){
  const x=i*.253,y=i===0?1.142:i>0?.914:.736,z=i===0?-.065:.057
  bar(g,0,.305,0,x,y-.132,z,.033,jade)
  const t=G(g,x,y,z)
  const k=[petal,'#fff5a0','#ffafdb'][i+1]
  globe(t,0,.01,0,.121,k,.578)
  circle(5,.087,(u,v,q,j)=>{
   const l=G(t,u,0,v,q)
   const m=a(l,0,-.021,0,.076,.149,.047,j%2?pink:k)
   m.rotation.x=.246;m.userData.lampGlass=true
  })
  a(g,x*.535,.545,z,.067,.199,.048,leaf).rotation.z=i*-.692
 }
 circle(7,.136,(x,z,q,i)=>{const t=G(g,x,.137,z,q);a(t,0,0,.027,.081,.203,.065,i%2?leaf:'#439445').rotation.x=.825})
})
light('seaglass','海蓝引航灯',g=>{
 rad(g,0,.004,0,.231,.058,'#eaca97')
 c(g,0,.375,0,.119,.176,.631,milk,12)
 for(let j=0;j<3;j++)c(g,0,.14+j*.216,0,.17-.019*j,.177-.019*j,.093,jade,12)
 rad(g,0,.687,0,.206,.075,ink)
 bulb(c(g,0,.961,0,.133,.141,.403,ice,12),ice,1.361,2.47,.592)
 circle(6,.161,(x,z)=>rad(g,x,.758,z,.014,.404,iron,7))
 for(let j of [.815,1.062])rad(g,0,j,0,.168,.019,brass)
 c(g,0,1.25,0,.06,.233,.186,jade,12)
 ring(g,0,1.397,0,.081,.019,brass,16)
 ring(g,0,.442,.172,.136,.034,'#ff6245',18)
 for(let s of S)b(g,0,.439+s*.133,.172,.052,.067,.075,milk)
})


export const plantings=[]
const plant=(id,name,w,d,build)=>plantings.push({id,name,w,d,build,fresh:true})
const twig='#7d4836',deep='#268453',lime='#98c73d'
function roots(g,h){
 c(g,0,h/2,0,.037,.091,h,twig,8)
 circle(5,.167,(u,v,q,i)=>bar(g,0,.162,0,u,.018,v,.049,twig))
}
function fallen(g,palette){
 for(let j=1;j<28;j++){
  const u=j*2.4,r=.103+j*.011
  a(g,r*sin(u),.013,r*cos(u),.039,.014,.024,palette[j%palette.length]).rotation.y=u
 }
}
plant('gingko','金秋银杏',1,1,g=>{
 const colors=['#eca420','#ffbe0b','#ffda3e','#ffe775']
 roots(g,1.18)
 for(let i=0;i<18;i++){
  const q=i*2.4,r=.277-i*.012,t=G(g,0,.494+i*.051,0,q)
  bar(t,0,0,0,0,.272,r,.033,twig)
  a(t,0,.253,r,.206-i*.004,.229,.178,colors[Math.floor(i/5)]).rotation.x=.47
  a(t,.034,.384,r+.064,.107,.151,.089,colors[Math.min(3,1+Math.floor(i/6))]).rotation.x=.52
 }
 fallen(g,colors)
})
plant('redmaple','丹枫树',1,1,g=>{
 const colors=['#b22432','#e23b28','#ff5833','#ff8c31']
 bar(g,.056,.013,0,-.077,.523,0,.118,twig)
 bar(g,-.077,.523,0,.072,1.035,-.053,.08,twig)
 for(let j=0;j<9;j++){
  const q=j*2.4,r=.265-j*.019,y=.662+j*.064,x=sin(q)*r,z=cos(q)*r
  bar(g,-.072+j*.016,y-.252,0,x,y,z,.048,twig)
  const t=G(g,x,y,z,q)
  a(t,0,0,0,.224,.115,.211,colors[j<6?0:1])
  circle(5,.122,(u,v,ang,i)=>a(t,u,.061+.022*sin(i*j),v,.127,.087,.115,colors[1+(j+i)%2]))
  a(t,0,.103,.014,.165,.093,.15,colors[j>6?3:2])
 }
 fallen(g,colors)
})
plant('jacaranda','蓝花楹',1,1,g=>{
 roots(g,.816)
 circle(8,.241,(x,z,q,i)=>{
  const y=.874+.086*sin(3*q)
  bar(g,0,.393,0,x,y,z,.047,twig)
  const t=G(g,x,y,z,q)
  a(t,0,0,0,.171,.169,.193,'#7957bc')
  circle(5,.105,(u,v,k,j)=>bead(t,u,.072+.063*cos(j*3.2),v,.102,['#955dde','#a891ff','#bb91ff'][(i+j)%3]))
  for(let s of S)bead(t,s*.069,.16,.052,.066,'#dac0ff')
 })
 a(g,0,1.163,0,.287,.239,.271,'#a281eb')
 circle(6,.157,(x,z,q,i)=>bead(g,x,1.261+.044*cos(3*q),z,.118,i%2?'#c0a2ff':'#dcc8ff'))
 fallen(g,['#c4a5ff','#b886fb'])
})
plant('cocopair','海风椰林',2,1,g=>{
 for(let s of S){
  const t=G(g,.247*s,.015,-.044*s)
  t.scale.setScalar(s>0?.814:1)
  const q=G(t,0,0,0,0,0,-s*.161)
  for(let j=0;j<11;j++)c(q,0,.055+j*.109,0,.065,.093-j*.002,.119,j%2?'#ad6239':'#cc8643',8)
  const top=G(q,0,1.206,0,0,0,s*.161)
  circle(9,0,(x,z,k,i)=>{
   const y=i%2?.085:.191,l=G(top,0,0,0,k)
   a(l,0,y*.49,.124,.106,.05,.177,i%2?'#34a05d':lime).rotation.x=-y*3.4
   a(l,0,y-.055,.318,.089,.042,.156,i%2?deep:leaf).rotation.x=.58
   for(const d of S)a(l,d*.067,y-.048,.276,.041,.037,.122,leaf).rotation.y=.417*d
  })
  circle(4,.106,(x,z,q,i)=>bead(top,x,-.063,z,.083,i%2?'#97512a':'#c07730'))
  bush(t,0,.003,.156,.154,leaf);flower(t,.183,.014,.066,'#ff6062',.086)
 }
 rock(g,-.025,.032,-.192,.156)
})
plant('willow','垂丝柳',1,1,g=>{
 roots(g,1.06)
 a(g,0,1.087,0,.351,.227,.332,deep)
 circle(13,.297,(x,z,q,i)=>{
  bar(g,0,.682,0,x,1.126,z,.042,twig)
  const t=G(g,x,1.131,z,q)
  const color=['#48aa5c','#7ac744','#b2d947'][i%3]
  a(t,0,0,-.039,.158,.134,.204,color)
  for(let j of S){
   const len=.416+.195*cos(i*4.7+j)+.226
   a(t,j*.042,-len*.413,.089,.096,len*.524,.075,color).rotation.x=-.117
   c(t,j*.042,-len*.833,.124,.061,.006,len*.441,j===1?lime:color,6)
  }
 })
 a(g,0,1.227,0,.279,.159,.271,lime)
 bush(g,-.156,.037,0,.133,deep)
 flower(g,.043,.018,.168,milk,.071)
})


plant('sunflowers','向日葵花田',1,1,g=>{
 line(3,.321,(x,i)=>line(3,.287,(z,j)=>{
  let h=.822-.188*j+.072*sin(2*i+3*j)
  rad(g,x,0,z,.017,h,deep,7)
  for(let s of S)a(g,x+s*.057,h*.474+s*.069,z,.051,.096,.057,s<0?leaf:deep).rotation.z=-s*.805
  const t=G(g,x,h,z,.43*(i-1)+.172,-.39)
  circle(10,.098,(u,v,q,k)=>{
   const l=G(t,u,v,0,0,0,-q)
   a(l,0,0,0,.035,.058,.025,k%2?'#ffe141':'#ffb21c')
  })
  c(t,0,0,.013,.079,.077,.054,'#884528',12,H)
  circle(6,.046,(u,v)=>bead(t,u,v,.043,.012,'#d48037'))
 }))
})
plant('lavender','薰衣草垄',2,1,g=>{
 b(g,0,.021,0,1.947,.044,.93,'#99b94e')
 for(let s of S){
  b(g,0,.074,.436*s,1.943,.098,.061,'#d49d60')
  line(4,.612,x=>b(g,x,.106,.429*s,.071,.208,.079,sand))
 }
 line(7,.266,(x,i)=>line(3,.251,(z,j)=>{
  bush(g,x,.067,z,.138,deep)
  circle(4,.068,(u,v,q,k)=>{
   const h=.334+.077*cos(4*i+j+k*5),t=G(g,x+u,h,z+v,q,.168)
   rad(t,0,-.207,0,.012,.207,leaf,6)
   c(t,0,.013,0,.034,.052,.142,['#794cc1','#bf8af6','#975ee6'][(k+i+j)%3],7)
   a(t,0,.103,0,.038,.065,.039,k%2?'#daacff':'#b997fb')
  })
 }))
})
plant('hydrangea','绣球花篱',1,1,g=>{
 circle(9,.3,(x,z,q,i)=>{
  const t=G(g,x,.136,z,q)
  a(t,0,0,0,.152,.146,.188,i%2?deep:leaf)
  a(t,0,.085,.078,.088,.176,.068,i%2?'#42af74':deep).rotation.x=.643
 })
 const colors=['#65a7ff','#ffa0c2','#9473e4','#68ddf7']
 for(let i=0;i<8;i++){
  const t=G(g,i?sin(i*.8976)*.289:0,i?.344+.041*cos(3*i):.476,i?cos(i*.8976)*.289:0)
  bead(t,0,0,0,.16,colors[i%4])
  for(let k=0;k<19;k++){
   let y=.127-k*.01,r=Math.sqrt(.0196-y*y),q=k*2.4
   bead(t,r*sin(q),y,r*cos(q),.054,k%5?colors[i%4]:milk)
  }
 }
})
plant('wisteria','紫藤花廊',2,1,g=>{
 line(7,.256,(x,i)=>b(g,x,.02,0,.233,.041,.868,i%2?'#efdab1':'#efc396'))
 for(let s of S){
  b(g,0,1.139,s*.328,1.907,.086,.068,wood)
  for(let v of S){
   const t=G(g,.752*v,0,.331*s)
   b(t,0,.565,0,.089,1.113,.089,oak)
   b(t,0,.128,0,.151,.254,.151,sand)
   bar(t,0,.772,0,-.297*v,1.113,0,.061,wood)
   for(let j=0;j<8;j++)a(t,.048*sin(j*1.42),.289+j*.109,.043*cos(j*1.42),.073,.111,.067,j%2?deep:leaf)
  }
 }
 line(9,.216,(x,i)=>{
  b(g,x,1.201,0,.086,.084,.967,oak)
  line(3,.295,(z,j)=>{
   a(g,x,1.246+.033*sin(i*j),z,.145,.104,.188,(i+j)%2?deep:leaf)
   if(j===1)return
   const y=1.249,d=.213+.086*cos(i*5.16+j),t=G(g,x,y,Math.sign(z)*.376)
   for(let k=0;k<5;k++){
    const r=.096-k*.014
    a(t,.019*sin(k*3),-.021-d*k/3,.025,r,r*1.43,r,['#8358cb','#a475f4','#b590ff','#cdabff','#e1baff'][k])
   }
  })
 })
})
plant('glowbrook','流萤浅溪',2,2,g=>{
 b(g,0,.021,0,1.96,.043,1.96,'#8dbc56')
 for(let j=-4;j<=4;j++){
  let x=j*.216,z=sin(3*x)*.293
  b(g,x,.046,z,.217,.017,.775,'#67dbd1')
  b(g,x,.058,z,.217,.01,.509,'#2dadba')
  b(g,x,.065,z+.11*cos(j),.122,.012,.035,'#a7f2f1')
  for(let s of S){
   rock(g,x,.084,z+.428*s,.113)
   bush(g,x,.067,z+.519*s,.106,j%2?deep:leaf)
  }
 }
 for(let s of S){
  const t=G(g,.505*s,.045,-.651*s)
  for(let i=-1;i<=1;i++){
   bush(t,i*.259,0,0,.172)
   flower(t,i*.259,.069,.173*s,s>0?gold:pink,.082)
   line(3,.066,(u,j)=>{
    const h=.474+.094*sin(i+2*j)
    rad(t,i*.238+u,0,-.099*s,.015,h,deep,6)
    a(t,i*.238+u,h,-.099*s,.041,.11,.04,j===1?gold:oak)
   })
  }
 }
 for(let j=-2;j<=2;j++)c(g,.062*sin(j*2),.115,j*.271,.145,.123,.124,j%2?'#c3af93':'#fff4cf',7)
 for(let j=0;j<3;j++){
  const t=G(g,0,.25+j*.115,0)
  circle(5,.323+j*.209,(x,z,q,i)=>{
   const y=.089*sin(q*3)
   bead(t,x,y,z,.031,'#fff48d').userData.inlay=true
   for(let s of S)a(t,x+s*.024,y+.019,z,.016,.019,.038,milk).rotation.z=s*-.63
  },j)
  spin(t,'y',j===1?-.58:.367+j*.189)
 }
})

