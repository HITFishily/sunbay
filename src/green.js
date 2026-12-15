import {plantings,streetLights} from './promenade.js'
// Parks and small street furniture. +Z faces the street.
import {bulb,box,ball,cyl,hip,beam,group,tree,bush,flower,path,spin,rock} from './kit.js'

const PI=Math.PI, H=PI*.5, TAU=2*PI
const cream='#fff2cd', ivory='#fffbeb', stone='#e4c798', bronze='#b67439',
      gold='#ffb32b', lemon='#ffdc53', red='#f44754', blush='#ff93a8',
      berry='#bc3549', violet='#a47ae6', orange='#ff8e36', azure='#208ed0',
      aqua='#38d8df', mint='#acfff3', teal='#208a8b', pine='#205e5d',
      leaves='#429449', lime='#86bf38', shade='#297955', iron='#324f60',
      oak='#bb673c', cedar='#e99b50', bark='#804735'
const line=(n,gap,f)=>{for(let i=0;i<n;i++) f((i-(n-1)/2)*gap,i)}
const circle=(n,r,f,start=0)=>{for(let i=0;i<n;i++){
  const a=start+i*TAU/n
  f(r*Math.sin(a),r*Math.cos(a),a,i)
}}
const disk=(g,y,rad,h,color,n=24)=>cyl(g,0,y+h*.5,0,rad,rad,h,color,n)
const crown=(g,x,y,z,r,c)=>ball(g,x,y,z,r,r*.77,r,c)

// Keep the rounded crowns inside their lots at every random foliage rotation.
function canopy(g,x,y,z,h,kind,spread){
  const a=tree(g,x,y,z,h,kind)
  a.scale.x=a.scale.z=spread
}
function blossoms(g,x,z,r,c,y=0){
  crown(g,x,y+r*.56,z,r,leaves)
  circle(5,r*.62,(u,v,a,i)=>{
    const s=r*(i%2?.32:.28)
    ball(g,x+u,y+r*1.12,z+v,s,s*.87,s,i===0?ivory:c)
  },3*x+2*z)
  crown(g,x,y+r*1.36,z,r*.36,c===ivory?lemon:c)
}
function seat(parent,x,z,ry=0,y=0){
  const g=group(parent,x,y,z,ry)
  for(const s of [-1,1]){
    const u=s*.212
    for(const v of [-.071,.071]) box(g,u,.065,v,.032,.13,.032,iron)
    box(g,u,.12,0,.037,.024,.22,iron)
    beam(g,u,.105,-.072,u,.316,-.115,.031,iron)
    box(g,u,.20,.067,.022,.145,.022,iron)
    box(g,u,.25,-.01,.032,.022,.195,iron)
  }
  line(3,.067,v=>box(g,0,.15,v,.578,.034,.058,cedar))
  line(2,.071,v=>box(g,0,.26+v,-.088-v*.23,.582,.061,.032,oak,0,-.2))
}
function lantern(g,x,y,z){
  cyl(g,x,y+.075,z,.056,.081,.15,iron,8)
  cyl(g,x,y+.356,z,.023,.039,.53,iron,8)
  for(const h of [.15,.51,.59]) cyl(g,x,y+h,z,.05,.05,.025,gold,8)
  cyl(g,x,y+.625,z,.095,.05,.065,iron,8)
  bulb(cyl(g,x,y+.733,z,.098,.075,.168,'#fff5a3',6),'#ffcf70',1.24,2.36,.46)
  circle(6,.09,(dx,dz)=>beam(g,x+.78*dx,y+.65,z+.78*dz,x+dx,y+.82,z+dz,.011,iron))
  cyl(g,x,y+.854,z,.039,.135,.096,iron,6)
  crown(g,x,y+.915,z,.041,gold)
}
function trough(g,x,z,w,d,c){
  box(g,x,.072,z,w,.12,d,oak)
  box(g,x,.137,z,w+.035,.041,d+.035,cedar)
  box(g,x,.159,z,w-.025,.016,d-.025,bark)
  const n=Math.round(w/(d*.77))
  line(n,w/n,(v,i)=>blossoms(g,x+v,z,.54*d,i%2?c:ivory,.147))
}

function fountain(g){
  // Two limestone basins over a large ground pool.
  path(g,0,0,2,2,'#dab88a',.018)
  path(g,0,0,1.88,1.88,'#f5dfb4',.024)
  for(const i of [-1,1])for(const j of [-1,1]){
    const x=i*.782,z=j*.782
    cyl(g,x,.055,z,.216,.216,.062,cream,8)
    cyl(g,x,.091,z,.176,.176,.03,shade,8)
    blossoms(g,x,z,.177,i===j?red:blush,.10)
  }
  circle(16,.873,(x,z,a)=>box(g,x,.027,z,.127,.009,.048,stone,a))
  disk(g,.026,.835,.045,stone,24)
  disk(g,.071,.792,.044,ivory,24)
  disk(g,.115,.741,.10,'#cd9467')
  disk(g,.215,.776,.042,cream)
  disk(g,.257,.75,.016,ivory)
  disk(g,.273,.673,.012,'#25b9d4')
  disk(g,.285,.608,.01,aqua)
  // Central plinth
  disk(g,.29,.248,.053,cream,12)
  cyl(g,0,.424,0,.114,.197,.168,stone,12)
  disk(g,.492,.17,.04,gold,12)
  cyl(g,0,.587,0,.386,.156,.134,cream,20)
  disk(g,.632,.40,.036,ivory,20)
  disk(g,.668,.352,.015,aqua,20)
  cyl(g,0,.755,0,.071,.108,.171,cream,12)
  disk(g,.814,.105,.032,gold,12)
  cyl(g,0,.894,0,.229,.076,.099,cream,16)
  disk(g,.923,.244,.035,ivory,16)
  disk(g,.958,.204,.015,aqua,16)
  // Curving spillways with alternating thicknesses and splashes.
  const spray=(n,y,r,dr,apex,drop,offset,width)=>{
    circle(n,r,(x,z,a,k)=>{
      const q=group(g,x,y,z,a)
      let v=0,h=0
      for(let i=1;i<=5;i++){
        const t=i/5,u=t*dr,b=4*apex*t*(1-t)-drop*t*t
        beam(q,0,h,v,0,b,u,width*(i===5?.8:1),i<3?mint:'#79f4fc')
        h=b; v=u
      }
      crown(q,0,-drop+.004,dr,width*1.55,ivory)
      crown(q,.038,-drop+.048,dr-.014,width*.52,mint)
    },offset)
  }
  spray(8,.683,.318,.255,.131,.389,0,.043)
  spray(5,.97,.174,.142,.074,.289,.2,.028)
  // A gilded star, with moving glints and splash droplets.
  cyl(g,0,1.046,0,.027,.092,.157,gold,10)
  const star=group(g,0,1.25,0,.58)
  cyl(star,0,0,0,.108,.108,.057,gold,5,H)
  circle(5,0,(x,z,a)=>{
    const p=group(star,0,0,0,0,0,a)
    hip(p,0,.067,0,.139,.141,.065,lemon)
  })
  ball(star,0,0,0,.087,.087,.05,lemon)
  const drops=group(g)
  circle(17,.46,(x,z,a,i)=>{
    const q=group(drops,0,0,0,a)
    if(i%3===0){
      const y=.46+.08*Math.cos(a*5)
      box(q,0,y,.54,.083,.015,.015,ivory)
      box(q,0,y,.54,.015,.097,.015,ivory)
    }else{
      const b=.02+(i%3)*.004
      ball(q,0,.706+.142*Math.sin(a*3),.43+.04*Math.cos(i*2),b,b*1.3,b,mint)
    }
  })
  spin(drops,'y',.68)
}
function park(g){
  path(g,0,0,3,.41,'#f2d39b')
  path(g,0,0,.43,2,'#efcd95',.021)
  disk(g,.021,.443,.019,'#cf9d71',12)
  disk(g,.04,.393,.014,cream,12)
  disk(g,.054,.316,.014,'#e7b97e',12)
  disk(g,.068,.18,.014,cream,12)
  for(const s of [-1,1]){
    seat(g,.724*s,-.387)
    lantern(g,1.205*s,0,.355)
    canopy(g,1.055*s,0,-.589,1.14,s<0?3:0,.83)
    tree(g,.419*s,0,.682,.869,2)
    bush(g,.567*s,0,-.741,.193)
    blossoms(g,1.306*s,-.433,.175,s<0?lemon:red)
    blossoms(g,.684*s,.536,.19,s<0?red:violet)
    trough(g,1.026*s,.764,.718,.207,red)
  }
}
function garden(g){
  path(g,0,0,2,2,'#f7dfb1')
  for(const sx of [-1,1])for(const sz of [-1,1]){
    const q=group(g,0,0,0,(sx<0?PI:0)+(sz<0?H:0))
    box(q,.493,.034,.493,.705,.05,.705,stone)
    box(q,.493,.065,.493,.66,.022,.66,shade)
    box(q,.493,.14,.763,.662,.175,.117,leaves)
    box(q,.763,.14,.442,.117,.175,.524,leaves)
    tree(q,.715,.08,.715,.827,2)
    const c=sx<0?berry:red
    for(const a of [.281,.526])for(const b of [.281,.526]){
      blossoms(q,a,b,.148,a===b?c:lemon,.064)
    }
  }
  disk(g,.021,.207,.107,stone,10)
  disk(g,.128,.175,.04,cream,10)
  cyl(g,0,.224,0,.172,.118,.124,bronze,10)
  disk(g,.282,.192,.04,cream,10)
  crown(g,0,.419,0,.201,leaves)
  crown(g,0,.626,0,.121,lime)
}
function row(g){
  path(g,0,0,2,1,'#f2deb5',.014)
  path(g,0,-.18,1.92,.529,'#98c953',.023)
  for(const s of [-1,1]){
    canopy(g,s*.64,.024,-.124,1.075,0,.73)
    blossoms(g,s*.813,.094,.138,s<0?red:blush,.022)
    bush(g,s*.448,.023,-.116,.114)
  }
  seat(g,0,.126)
}
function specimen(kind){
  return g=>{
    if(kind===2) {
      tree(g,-.127,0,-.113,1.396,2)
      tree(g,.148,0,.127,1.01,2)
    }else if (kind===1)tree(g,0,0,-.043,1.355,kind)
    else canopy(g,0,0,0,1.226,kind,1.02)
    bush(g,.214,0,-.21,.147)
    bush(g,-.238,0,.109,.123)
    if(kind===1){
      rock(g,-.154,0,.20,.133)
      rock(g,.124,0,.218,.073)
    }else{
      flower(g,-.158,0,.186,kind===3?ivory:lemon,.079)
      flower(g,.183,0,.219,kind===3?blush:red,.069)
    }
    if(kind===3) circle(15,.363,(x,z,a,i)=>{
      const r=.72+.28*Math.cos(i*3)
      ball(g,x*r,.009,z*r,.034,.01,.022,i%3?blush:'#ffd4df')
    })
  }
}
function flowers(g){
  disk(g,0,.455,.046,stone,12)
  disk(g,.046,.418,.036,ivory,12)
  disk(g,.082,.389,.019,bark,12)
  circle(10,.283,(x,z,a,i)=>blossoms(g,x,z,.108,i%2?red:blush,.089))
  circle(5,.142,(x,z,a,i)=>blossoms(g,x,z,.103,lemon,.115))
  blossoms(g,0,0,.137,ivory,.138)
}
function hedge(g){
  box(g,0,.13,0,1,.26,.324,shade)
  box(g,0,.275,0,1,.167,.359,leaves)
  line(6,.147,(x,i)=>{
    crown(g,x,.349,0,.136,i%2?'#6db745':'#7dc747')
    for(const s of [-1,1])crown(g,x,.337,s*.12,.098,leaves)
    if(i%2)crown(g,x,.37,.18,.047,blush)
    else crown(g,x,.34,.187,.034,ivory)
  })
}
function lamp(g){
  disk(g,0,.19,.055,stone,8)
  lantern(g,0,.054,0)
  for(const s of [-1,1]){
    cyl(g,s*.152,.586,0,.081,.059,.119,oak,8)
    beam(g,0,.834,0,s*.148,.834,0,.024,iron)
    beam(g,s*.148,.834,0,s*.148,.625,0,.012,iron)
    blossoms(g,s*.152,0,.125,s<0?red:blush,.605)
  }
}
function bench(g){
  path(g,0,0,1,1,'#ecd8ad')
  seat(g,0,.047,0,.022)
  trough(g,0,-.259,.798,.204,red)
}
function arch(g){
  path(g,0,0,.521,1)
  for(const s of [-1,1]){
    const x=.334*s
    for(const v of [-.157,.157]){
      box(g,x,.405,v,.053,.81,.053,cream)
      box(g,x,.087,v,.083,.172,.083,stone)
      beam(g,x,.791,v,.2*s,.934,v,.049,cream)
      beam(g,.2*s,.934,v,0,1.004,v,.046,cream)
    }
    for(let i=0;i<4;i++){
      const y=.219+i*.167
      box(g,x,y,0,.035,.031,.335,ivory)
      beam(g,x,y,-.151,x,y+.152,.151,.018,ivory)
      beam(g,x,y,.151,x,y+.152,-.151,.018,ivory)
    }
    for(let k=0;k<6;k++){
      const y=.179+k*.126
      const z=.115+Math.cos(k*1.861)*.113
      crown(g,x,y,z,.1,leaves)
      crown(g,x+.03*s,y+.04,z+.072,.054,k%2?red:blush)
    }
    blossoms(g,x,.29,.126,red)
    bush(g,x,0,-.189,.13)
  }
  line(7,.112,(x,i)=>{
    const y=.962-1.52*x*x
    box(g,x,y,0,.038,.041,.432,cream)
    crown(g,x,y+.055,-.073,.124,leaves)
    blossoms(g,x,.121,.109,[blush,ivory,red][i%3],y+.006)
  })
}
function planter(g){
  disk(g,0,.355,.057,stone,8)
  cyl(g,0,.175,0,.302,.208,.268,oak,10)
  disk(g,.244,.319,.062,cedar,10)
  disk(g,.238,.295,.024,cream,10)
  disk(g,.306,.275,.016,bark,10)
  // A potted Mediterranean fan palm.
  cyl(g,0,.556,0,.066,.104,.48,bronze,8)
  for(let i=0;i<4;i++) cyl(g,0,.409+i*.096,0,.092,.079,.036,cedar,8)
  circle(10,0,(x,z,a,i)=>{
    const q=group(g,0,.787,0,a)
    const r=i%2?.338:.264, h=i%2?.092:.252, c=i%3?leaves:lime
    beam(q,0,0,0,0,h,r*.643,.095,c,.047)
    beam(q,0,h,r*.643,0,h-.059,r,.141,c,.056)
    beam(q,0,h-.059,r,0,h-.183,r*1.16,.074,c,.041)
  })
  circle(6,.179,(x,z,a,i)=>blossoms(g,x,z,.095,i%2?red:lemon,.306))
}
function playground(g){
  path(g,0,0,1.93,1.93,'#bd7749',.034)
  path(g,0,0,1.83,1.83,'#f6d994',.048)
  // Shingled playhouse with a curling slide and ladder.
  const q=group(g,-.5,0,-.231)
  for(const s of [-1,1]){
    for(const t of [-1,1])cyl(q,.207*s,.542,.207*t,.026,.026,.986,teal,8)
    box(q,.757*s*.27,.776,0,.036,.047,.4,orange)
    for(const v of [-.11,0,.11])box(q,s*.201,.683,v,.035,.162,.061,lemon)
    beam(q,s*.162,.063,-.531,s*.162,.567,-.21,.044,red)
  }
  line(5,.093,(y,i)=>box(q,0,.307+y,-.371+y*.653,.303,.027,.053,lemon))
  box(q,0,.556,0,.477,.068,.459,red)
  hip(q,0,1.021,0,.606,.296,.606,red,.061,.061)
  box(q,0,1.01,0,.62,.059,.62,lemon)
  cyl(q,0,1.391,0,.014,.014,.178,ivory,7)
  box(q,.088,1.438,0,.161,.093,.022,azure)
  for(const [a,b,c,d] of [[.584,.226,.545,.419],[.545,.419,.137,.812],[.137,.812,.104,1.021]]){
    beam(q,0,a,b,0,c,d,.264,lemon,.049)
    for(const x of [-.148,.148]) beam(q,x,a+.027,b,x,c+.027,d,.038,orange,.114)
  }
  // Swings
  const swing=group(g,.438,0,-.41)
  for(const s of [-1,1]){
    for(const t of [-1,1])beam(swing,s*.388,.047,t*.291,s*.388,.817,0,.049,azure)
    box(swing,s*.388,.325,0,.041,.042,.41,lemon)
    const v=.18*s
    box(swing,v,.229,.093*s,.241,.041,.127,red)
    for(const t of [-1,1])beam(swing,v+t*.087,.232,.097*s,v+t*.087,.819,0,.016,iron)
  }
  box(swing,0,.822,0,.938,.061,.054,orange)
  // Spinning roundabout
  const axis=group(g,.436,.041,.476)
  disk(axis,0,.067,.083,iron)
  disk(axis,.08,.355,.063,teal)
  disk(axis,.143,.326,.025,aqua)
  disk(axis,.168,.041,.216,red,10)
  const wheel=group(axis)
  circle(4,.241,(x,z,a,i)=>{
    const r=group(wheel,x,0,z,a)
    box(r,0,.197,0,.161,.057,.087,i%2?lemon:red)
    box(r,0,.252,.047,.161,.08,.029,i%2?lemon:red)
    beam(r,0,.366,-.24,0,.31,-.061,.025,ivory)
    box(r,0,.308,-.061,.134,.021,.019,ivory)
  })
  crown(wheel,0,.401,0,.071,lemon)
  spin(wheel,'y',.28)
}
function gazebo(g){
  path(g,0,.707,.53,.584,'#f3dcaa')
  for(const s of [-1,1]){
    tree(g,.695*s,0,-.697,1.144,2)
    blossoms(g,.684*s,.52,.172,blush)
    blossoms(g,.448*s,.731,.133,red)
    bush(g,.769*s,0,-.192,.184)
  }
  const q=group(g,0,0,0,PI/8)
  disk(q,0,.68,.071,stone,8)
  disk(q,.07,.62,.062,cream,8)
  disk(q,.13,.567,.059,cedar,8)
  circle(8,.513,(x,z,a,i)=>{
    const v=group(q,x,0,z,a)
    box(v,0,.608,0,.064,.884,.064,ivory)
    box(v,0,.306,0,.098,.24,.098,cream)
    box(v,0,.925,0,.094,.072,.094,cream)
    box(v,0,.959,0,.135,.042,.135,ivory)
    const r=group(v,0,0,0,PI/8)
    if(i!==7){
      box(r,.197,.43,0,.398,.045,.053,ivory)
      line(4,.075,t=>box(r,.197+t,.302,0,.024,.211,.024,cream))
    }
    beam(r,0,.801,0,.148,.962,0,.033,cream)
    beam(r,.393,.801,0,.245,.962,0,.033,cream)
    crown(r,.196,.918,0,.047,lemon)
  })
  disk(q,.98,.705,.063,ivory,8)
  disk(q,1.043,.708,.044,pine,8)
  cyl(q,0,1.266,0,.102,.697,.373,teal,8)
  circle(8,.692,(x,z)=>beam(q,x,1.081,z,x*.141,1.444,z*.141,.031,'#54b3a5'))
  disk(q,1.426,.129,.042,bronze,8)
  cyl(q,0,1.526,0,.022,.084,.132,gold,8)
  crown(q,0,1.616,0,.072,lemon)
}
function statue(g){
  path(g,0,0,2,2,'#e5cc9e')
  path(g,0,0,1.85,1.85,'#fff0c9',.028)
  circle(4,.96,(x,z)=>{
    bush(g,x,.031,z,.216)
    blossoms(g,x,z+.139,.13,red,.031)
  },PI/4)
  disk(g,.028,.734,.067,'#b7a181',8)
  disk(g,.095,.648,.071,stone,8)
  disk(g,.166,.561,.064,cream,8)
  hip(g,0,.23,0,.663,.466,.663,'#da9361',.517,.517)
  box(g,0,.248,0,.691,.055,.691,ivory)
  box(g,0,.691,0,.655,.074,.655,ivory)
  box(g,0,.753,0,.597,.064,.597,stone)
  circle(4,.312,(x,z,a)=>{
    const r=group(g,x,.474,z,a)
    box(r,0,0,0,.313,.207,.027,gold)
    box(r,0,0,.014,.26,.168,.009,pine)
    line(3,.034,(v,i)=>box(r,0,v,.022,i===0?.103:.172,.012,.008,cream))
  })
  // Gilded dolphin over a folded copper wave.
  const q=group(g,0,0,0,-.53)
  for(const s of [-1,1]){
    const wave=ball(q,-.124*s,.969,0,.136,.309,.223,teal)
    wave.rotation.z=-s*.489
    crown(q,.202*s,1.169,0,.128,'#49c7b1')
    crown(q,.252*s,1.242,.08,.069,mint)
  }
  const body=group(q,0,1.547,0,0,0,.406)
  ball(body,.086,0,0,.397,.194,.185,gold,1)
  ball(body,.412,-.048,0,.193,.061,.079,lemon)
  const tail=ball(body,-.266,-.093,0,.261,.109,.131,gold)
  tail.rotation.z=.588
  const fin=ball(body,-.064,.146,0,.073,.164,.047,gold)
  fin.rotation.z=.492
  for(const s of [-1,1]){
    const side=ball(body,.053,-.094,s*.177,.087,.052,.189,gold)
    side.rotation.set(.394*s,-.728*s,.063)
    const fluke=ball(body,-.432,-.199,s*.104,.075,.055,.165,lemon)
    fluke.rotation.y=-s*.403
    crown(body,.257,.031,s*.16,.029,pine)
  }
}
function lily(g,x,z,y,r,c){
  cyl(g,x,y,z,r,r,.013,leaves,9)
  circle(5,r*.347,(u,v,a)=>ball(g,x+u,y+.035,z+v,.034,.024,.044,c).rotation.y=a)
  crown(g,x,y+.06,z,.032,lemon)
}
function pond(g){
  disk(g,0,.842,.052,shade)
  disk(g,.052,.788,.022,'#179b9d')
  disk(g,.074,.653,.016,'#33c6c5')
  circle(19,.8,(x,z,a,i)=>{
    rock(g,x,.059,z,.143+.044*Math.sin(i*1.5))
    if(i%3===1)bush(g,x,.063,z,.133)
  })
  tree(g,.615,0,-.597,1.176,2)
  canopy(g,-.61,0,-.554,1.021,3,.79)
  blossoms(g,-.556,.685,.169,red)
  blossoms(g,.51,.633,.149,ivory)
  lily(g,.315,.267,.092,.131,blush)
  lily(g,.483,.042,.092,.1,ivory)
  lily(g,-.469,.259,.092,.133,'#ff5d94')
  // Pair of mallards.
  const ducks=group(g,0,.091,-.152)
  for(let i=0;i<2;i++){
    const q=group(ducks,-.214+i*.342,0,-.062+i*.143,i===1?1.455:.857)
    ball(q,0,.046,0,.084,.067,.139,i?ivory:'#a87652')
    crown(q,0,.142,.095,.078,i?ivory:pine)
    box(q,0,.126,.177,.069,.031,.061,orange)
    for(const s of [-1,1]){
      ball(q,.065*s,.161,.127,.012,.014,.013,iron)
      ball(q,.062*s,.06,-.024,.042,.051,.095,i?cream:'#74574a')
    }
  }
  spin(ducks,'y',.265)
}
function wheat(g){
  path(g,0,0,1.94,1.94,'#a76934',.04)
  line(8,.204,(x,i)=>{
    box(g,x,.073,0,.17,.091,1.748,'#d18832')
    line(9,.187,(z,j)=>{
      if(i>4&&j>5)return
      const k=i*9+j, h=.313+.06*Math.sin(35*k)
      const head=[lemon,'#ffd052','#ffed74','#ffc436'][k%4]
      box(g,x,h*.5,z,.179,h,.142,'#eca632',Math.cos(k*4)*.092)
      box(g,x,h+.034,z,.164,.124,.131,head,0,.137,.128)
      if(k%3===1)box(g,x+.04,h+.106,z,.069,.122,.054,head,0,.106,.082)
    })
  })
  for(const side of [-1,1]){
    const q=group(g,0,0,.911*side)
    line(6,.361,x=>box(q,x,.14,0,.067,.29,.067,oak))
    for(const h of [.091,.219])box(q,0,h,.018,1.914,.045,.039,cedar)
  }
  for(const [x,z,y] of [[.362,.519,.192],[.693,.529,.192],[.526,.513,.471]]){
    cyl(g,x,y,z,.161,.161,.418,'#f2b752',12,H)
    for(const s of [-1,1])cyl(g,x,y,z+.127*s,.167,.167,.028,bronze,12,H)
    cyl(g,x,y,z,.111,.111,.421,'#dc8e3a',12,H)
    cyl(g,x,y,z,.072,.072,.424,'#ffd369',12,H)
  }
}
function picnic(g){
  canopy(g,-.923,0,-.421,1.324,0,1.17)
  canopy(g,1.008,0,-.527,1.021,3,.96)
  for(const s of [-1,1]){
    bush(g,1.241*s,0,-.186,.174)
    blossoms(g,1.039*s,.243,.162,lemon)
    flower(g,.75*s,0,.549,red)
  }
  const q=group(g,0,0,.016,.203)
  path(q,0,0,1.361,1.216,ivory)
  line(8,.169,(x,i)=>line(7,.172,(z,j)=>{
    if(i%2||j%2)box(q,x,.021,z,.169,.007,.172,i%2&&j%2?red:'#ffb8a7')
  }))
  for(const s of [-1,1]){
    for(const z of [-.193,.193])beam(q,.339*s,.021,z*1.60,.339*s,.322,-z,.041,oak)
    box(q,.339*s,.144,0,.041,.049,.76,oak)
    box(q,0,.196,.341*s,.986,.056,.141,cedar)
  }
  line(4,.1,z=>box(q,0,.346,z,1.045,.047,.093,cedar))
  for(const s of [-1,1]){
    cyl(q,.283*s,.388,0,.098,.089,.025,ivory,12)
    crown(q,.296*s,.434,0,.054,s<0?red:lemon)
    cyl(q,.13*s,.426,.096*s,.032,.027,.103,azure,9)
  }
  cyl(q,0,.634,0,.018,.021,1.227,ivory,8)
  cyl(q,0,1.149,0,.057,.612,.215,red,12)
  circle(12,.601,(x,z,a,i)=>{
    beam(q,0,1.259,0,x,1.041,z,.028,ivory)
    const v=group(q,0,1.034,0,a+PI/12)
    box(v,0,-.026,.586,.316,.088,.032,i%2?ivory:red)
  })
  crown(q,0,1.299,0,.063,lemon)
}
function piergarden(g){
  path(g,0,0,1.88,1.88,stone,.085)
  path(g,0,0,1.717,1.717,'#218f9f',.092)
  path(g,0,0,1.588,1.588,'#44c2c5',.095)
  for(const s of [-1,1]){
    box(g,.898*s,.117,0,.115,.086,1.916,cream)
    box(g,0,.117,.898*s,1.684,.086,.117,cream)
  }
  line(8,.121,x=>box(g,x-.371,.2,-.47,.11,.051,.743,cedar))
  for(const s of [-1,1]){
    for(const x of [-.776,.078]){
      cyl(g,x,.189,-.471+s*.315,.046,.051,.361,oak,9)
      cyl(g,x,.354,-.471+s*.315,.052,.052,.044,cream,9)
    }
  }
  seat(g,-.368,-.487,0,.226)
  for(const i of [-1,0,1]){
    bush(g,.544+.175*i,.103,-.576,.179)
    flower(g,.539+.175*i,.103,-.432,blush)
  }
  lily(g,-.54,.48,.103,.123,blush)
  lily(g,-.324,.601,.103,.1,ivory)
  lily(g,.636,.17,.103,.111,blush)
  const shoal=group(g,.127,.117,.254)
  circle(3,.29,(x,z,a,i)=>{
    const q=group(shoal,x,0,z,a+H)
    ball(q,0,0,0,.056,.028,.128,i?ivory:orange)
    crown(q,0,.009,.048,.044,red)
    crown(q,0,.003,-.034,.041,i===1?iron:orange)
    for(const s of [-1,1])ball(q,.022*s,0,-.129,.021,.018,.056,orange).rotation.y=-s*.536
  })
  spin(shoal,'y',.57)
}
export const green=[
  ['oak','翠叶橡树',1,1,specimen(0)],
  ['pine','青松',1,1,specimen(1)],
  ['cypress','意式丝柏',1,1,specimen(2)],
  ['cherry','樱花树',1,1,specimen(3)],
  ['flowers','缤纷花坛',1,1,flowers],
  ['hedge','玫瑰绿篱',1,1,hedge],
  ['lamp','花篮路灯',1,1,lamp],
  ['bench','街角长椅',1,1,bench],
  ['arch','蔷薇花门',1,1,arch],
  ['planter','棕榈盆景',1,1,planter],
  ['row','林荫小道',2,1,row],
  ['fountain','星愿喷泉',2,2,fountain],
  ['park','街心公园',3,2,park],
  ['garden','几何花园',2,2,garden],
  ['playground','童趣乐园',2,2,playground],
  ['gazebo','翡翠凉亭',2,2,gazebo],
  ['statue','金海豚雕像',2,2,statue],
  ['pond','睡莲池',2,2,pond],
  ['wheat','金色麦田',2,2,wheat],
  ['picnic','野餐草坪',3,2,picnic],
  ['piergarden','锦鲤水榭',2,2,piergarden]
].map(([id,name,w,d,build])=>({id,name,w,d,build,lamp:id==='lamp'})).concat(plantings,streetLights)
