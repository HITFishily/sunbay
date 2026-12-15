// Houses of the old coast, garden district and hilltop
const plots=[
  ['暖阳小屋'],['蓝莓小筑'],['风铃木屋'],['薄荷洋房'],
  ['樱桃花舍'],['牧场农舍'],['贝壳白屋'],['林间小屋'],
  ['鹅黄别墅'],['红砖排屋'],['运河窄楼'],['奶油公寓'],
  ['柠檬庭院',3],['双生小院',3],['玫瑰庄园',3,3],['山麓木屋',3],
  ['橘子大宅',3],['垂藤别墅',3,3],['杏花人家',3],['风琴公寓',3],
  ['夕阳公馆'],['月光露台'],['渔人小舍'],['星光阁楼'],
  ['森林玻璃屋'],['童话蘑菇屋'],['湖畔木屋'],['阳光叠墅',3],
  ['雾蓝公寓'],['珊瑚公寓',3],['空中花园',3,3],['星海华庭',3,3]
]
const milk='#fff5da', pearl='#fffdf1', sand='#f2d29c', cork='#b66a43', dark='#794439', glass='#32648a', ice='#76cae8',
      clay='#ea5530', cherry='#c33037', orange='#fe8136', saffron='#ffbf43', cobalt='#4074ba', slate='#3b5478', copper='#238f92',
      lemon='#ffcf66', rose='#f78584', mint='#84dbc2', spruce='#386657', pistachio='#9eca53'

import {box,ball,cyl,roof,hip,beam,group,tree,bush,flower,pane,door,path,ring} from './kit.js'
const R=Math.PI/2, H=.57, signs=[-1,1], T=n=>.06+H*n
export const homes=plots.map(([name,w=2,d=2],i)=>({id:'h'+String(i+1).padStart(2,'0'),name,w,d,build:g=>house(g,i+1,w,d)}))

function house(g,k,W,D){
  const b=(...a)=>box(g,...a), c=(...a)=>cyl(g,...a), p=(...a)=>pane(g,...a), 
    f=(...a)=>flower(g,...a), s=(...a)=>bush(g,...a), a=(...x)=>ball(g,...x), v=(...x)=>beam(g,...x),
    h=(...x)=>hip(g,...x), paving=(...x)=>path(g,...x)
  const xedge=W/2,zedge=D/2
  function t(x,y,z,height,type){
    const canopy=tree(g,x,y,z,height,type)
    const radius=type===1 ? .302 : type===2 ? .183 : .503
    const width=Math.min(height,(xedge-Math.abs(x)-.005)/radius,(zedge-Math.abs(z)-.005)/radius)
    canopy.scale.set(width,height,width)
  }
  function garden(x=0,fence=true,trees=true){
    let start=.32
    for(let z=zedge-.09;z>start;z-=.19)paving(x,z,.36,.168,'#f6e5bc',.025)
    for(const i of signs){
      const l=Math.abs(i*(xedge-.08)-x)-.23
      if(l<.14)continue
      const mid=x+i*(.23+l/2)
      if(fence){
        b(mid,.145,zedge-.066,l,.05,.038,milk)
        const count=Math.ceil(l/.132)
        for(let j=0;j<=count;j++)b(mid-l/2+j*l/count,.116,zedge-.06,.069,j===0||j===count ? .29 : .222,.056,pearl)
      }
      s(mid,0,zedge-.23,.125,i>0?'#63b74b':'#74c932')
      f(Math.min(mid+.08,xedge-.125),.072,zedge-.202,k%2?rose:saffron,.082)
      if(l>.48){
        f(mid-.13,.03,zedge-.225,i>0?cherry:milk,.084)
        s(mid+i*(l/2-.09),0,zedge-.225,.128)
      }
    }
    if(trees)t(-xedge+(k%3===1 ? .163 : .252),0,zedge-.362,.77,k%3===1?2:k%3===0?1:3)
  }
  // Sloping tiled roof, contrasting gable, verge, ridge cap and courses of tiles.
  function pitch(x,y,z,w,d,rise,col,front=false,wall=milk,fascia=milk){
    const q=group(g,x,y,z,front?0:R)
    if(!front)[w,d]=[d,w]
    const dx=w*.5+.085,dz=d*.5+.073,sl=Math.hypot(dx,rise)
    roof(q,0,-.003,0,dx*2,rise,d+.002,wall)
    for(const i of signs){
      box(q,i*dx/2,rise/2+.018,0,sl+.014,.06,dz*2,col,0,0,-i*Math.atan2(rise,dx))
      box(q,i*dx,-.019,0,.047,.044,2*dz,fascia)
      for(let n=1;n<Math.ceil(sl/.195);n++){
        const m=n/Math.ceil(sl/.195)
        box(q,i*dx*m,rise*(1-m)+.055,0,.028,.021,dz*2,col)
      }
      for(const j of signs)beam(q,0,rise,j*dz,i*dx,-.012,j*dz,.056,fascia,.046)
    }
    box(q,0,rise+.05,0,.083,.064,dz*2+.04,col)
  }
  function chimney(x,y,z,col='#c6583a',height=.56){
    b(x,y,z,.167,height,.163,col)
    b(x,y+height/2-.03,z,.227,.08,.227,milk)
    b(x,y+height/2+.025,z,.187,.04,.187,col)
    b(x,y+height/2+.046,z,.102,.01,.105,dark)
  }
  function planter(x,y,z,w=.34,co=cherry){
    b(x,y,z,w,.085,.101,cork)
    b(x,y+.056,z,w+.011,.064,.113,pistachio)
    for(let j=-1;j<=1;j++)a(x+j*w/3,y+.094,z+.026,.051,.043,.045,j===0?pearl:co)
  }
  function dormer(x,y,z,w,co,wall=milk){
    b(x,y+.143,z,w,.29,.314,wall)
    p(x,y+.166,z+.157,w*.66,.223,0,pearl,glass,false)
    pitch(x,y+.287,z,w,.314,.168,co,true,wall)
  }
  function deck(x,y,z,w,d,co=milk,bar=slate){
    b(x,y,z+d/2,w,.059,d,co)
    b(x,y+.207,z+d,w,.037,.039,bar)
    for(let j=0;j<=Math.floor(w/.107);j++)b(x-w/2+w*j/Math.floor(w/.107),y+.11,z+d,.023,.193,.023,bar)
    for(const i of signs)b(x+i*w/2,y+.207,z+d/2,.029,.034,d,bar)
  }
  function wing(x,z,w,d,n,col,entry=1,cols=3,y=.06,trim=pearl,accent=null){
    const end=y+n*H, front=z+d/2, step=w/cols, ww=Math.min(.292,step*.606)
    b(x,y+n*H/2,z,w,n*H,d,col)
    b(x,y-.017,z,w+.042,.085,d+.043,'#d6b492')
    b(x,end-.033,z,w+.055,.068,d+.037,trim)
    for(let j=0;j<n;j++){
      const base=y+H*j,cy=base+.28
      if(j)b(x,base,z,w+.032,.039,d+.03,trim)
      for(let i=0;i<cols;i++){
        const cx=x+(i-(cols-1)/2)*step
        if(!j&&i===entry){
          door(g,cx,base,front,Math.min(step*.81,.331),.461,0,accent||cork,trim)
          b(cx,base-.016,front+.068,.374,.052,.176,sand)
        }else{
          p(cx,cy,front,ww,.326,0,trim,glass,n<=3)
          if(accent&&step>.44)for(const m of signs)b(cx+m*(ww/2+.031),cy,front+.018,.061,.315,.029,accent)
        }
        if(i%2===0)b(cx,cy,z-d/2,ww*.84,.29,.028,glass)
      }
      const count=Math.max(1,Math.round(d/.566))
      for(let ii=0;ii<count;ii++){
        const cz=z+d*((ii+.5)/count-.5)
        p(x+w/2,cy,cz,.261,.294,R,trim,glass,false)
        b(x-w/2,cy,cz,.021,.285,.225,glass)
      }
    }
    return end
  }
  function portico(x,z,w,h,d,col,co=milk){
    b(x,h,z+d/2,w,.056,d,co)
    hip(g,x,h+.023,z+d/2,w+.069,.145,d+.074,col,w*.73,.042)
    for(const i of signs){
      b(x+i*(w/2-.063),h/2,z+d-.068,.065,h,.069,co)
      b(x+i*(w/2-.063),.09,z+d-.068,.097,.176,.098,sand)
    }
  }
  function turret(x,z,y,r,ht,col,co,top=.54,n=8){
    c(x,y+ht/2,z,r,r,ht,col,n,0,0,Math.PI/n)
    c(x,y+ht-.037,z,r+.033,r+.025,.085,milk,n)
    c(x,y+ht+top/2,z,.018,r+.084,top,co,n)
    a(x,y+ht+top+.016,z,.047,.055,.047,saffron)
    for(let j=0;j<Math.floor(ht/H+.12);j++){
      const cy=y+ht-H*j-.31
      for(const angle of [0,Math.PI*2/n,-Math.PI*2/n])p(x+Math.sin(angle)*r*.925,cy,z+Math.cos(angle)*r*.925,.169,.298,angle,milk,glass,false)
    }
  }
  function cap(x,z,y,w,d,co,high=.41){
    b(x,y,z,w+.13,.07,d+.14,milk)
    h(x,y+.035,z,w+.173,high,d+.184,co,Math.max(.045,w-d),Math.max(.065,d-w))
    b(x,y+high+.046,z,Math.max(.073,w-d),.05,Math.max(.07,d-w),co)
  }
  switch(k){
    case 1:{
      const top=wing(0,-.145,1.45,1.124,1,lemon,1,3,.06,milk,copper)
      pitch(0,top,-.145,1.45,1.124,.488,orange)
      dormer(0,top+.024,.237,.43,clay,lemon)
      for(const i of signs)planter(i*.484,.18,.475,.293)
      chimney(-.502,top+.368,-.273)
      garden()
      break
    }
    case 2:{
      const top=wing(-.05,-.14,1.26,1.07,2,milk,0,2,.06,pearl,cobalt)
      pitch(-.05,top,-.14,1.26,1.07,.62,cobalt,true,milk,cobalt)
      turret(.373,.317,0,.283,1.219,pearl,slate,.367)
      c(-.05,top+.197,.405,.117,.117,.045,glass,12,R)
      ring(g,-.05,top+.197,.436,.105,.022,pearl,16)
      chimney(-.51,top+.28,-.442,slate)
      portico(-.36,.39,.53,.539,.226,cobalt)
      garden(-.365)
      break
    }
    case 3:{
      b(0,.065,-.05,1.53,.12,1.45,cork)
      pitch(0,.112,-.14,1.425,1.2,1.495,slate,true,cork,sand)
      for(let i=0;i<8;i++)b(0,.177+i*.145,.464,1.454-i*.159,.031,.025,dark)
      door(g,0,.125,.469,.332,.545,0,cherry)
      p(0,1.006,.467,.302,.349,0,milk,ice)
      for(const i of signs)p(.373*i,.409,.471,.19,.34,0,milk,glass,false)
      chimney(.462,.986,-.34,'#b88962',.86)
      garden(0,false,false)
      t(-.782,0,.477,.99,1)
      t(.812,0,-.62,.791,1)
      break
    }
    case 4:{
      const top=wing(0,-.165,1.471,1.105,2,mint,1,3,.06,pearl,copper)
      cap(0,-.165,top,1.471,1.105,clay,.478)
      portico(0,.379,1.559,.578,.286,clay)
      for(const i of signs){
        b(i*.741,.625,.393,.078,1.21,.086,pearl)
        planter(i*.493,.751,.451,.314,rose)
      }
      chimney(.421,top+.27,-.39)
      garden(0,false)
      break
    }
    case 5:{
      wing(0,-.148,1.468,1.121,1,rose,2,3,.06,milk,cherry)
      pitch(0,T(1),-.148,1.468,1.121,.496,cherry)
      wing(-.242,.283,.683,.472,1,'#ffb0a4',-1,1)
      pitch(-.242,T(1),.283,.683,.472,.457,clay,true,rose)
      c(-.242,.816,.532,.086,.086,.057,glass,12,R)
      planter(-.242,.176,.565,.425)
      chimney(.474,.998,-.317)
      for(let i=0;i<5;i++){
        s(-.675,i*.137,.432,.121)
        f(-.655,i*.137+.063,.52,i%2?cherry:pearl,.067)
      }
      garden(.493,false)
      break
    }
    case 6:{
      wing(-.229,-.13,.971,1.182,2,milk,1,2,.06,pearl,spruce)
      pitch(-.229,T(2),-.13,.971,1.182,.473,copper,true,milk,spruce)
      wing(.507,-.229,.582,.954,1,sand,-1,1)
      pitch(.507,T(1),-.229,.582,.954,.294,spruce,true)
      chimney(-.514,T(2)+.299,-.377,cork)
      portico(-.229,.459,1.023,.575,.257,copper)
      for(const i of signs)b(-.229+i*.471,.63,.462,.066,1.148,.055,cork)
      garden(0,false,false)
      t(.747,0,.492,.85,3)
      break
    }
    case 7:{
      wing(-.185,-.146,1.067,1.125,1,pearl,0,2,.06,milk,cobalt)
      wing(-.244,-.281,.877,.721,1,pearl,-1,2,T(1),milk,cobalt)
      deck(-.22,T(1),.09,1.025,.344,pearl,cobalt)
      turret(.393,-.187,.037,.388,1.339,pearl,cobalt,.102,12)
      a(.393,1.469,-.187,.411,.395,.416,cobalt,1)
      c(.393,1.42,-.187,.428,.435,.091,pearl,16)
      a(.393,1.89,-.187,.045,.055,.045,milk)
      portico(-.451,.411,.511,.531,.232,cobalt)
      garden(-.451,false)
      t(.746,0,.391,.879,2)
      break
    }
    case 8:{
      wing(0,-.143,1.328,1.101,1,sand,1,3,.06,milk,spruce)
      pitch(0,T(1),-.143,1.328,1.101,.702,spruce,true,milk,dark)
      for(const i of signs){
        for(let j=0;j<2;j++)b(i*(.224+j*.426),.355,.413,.052,.583,.054,dark)
        v(i*.224,.655,.416,i*.439,.903,.416,.051,dark)
        b(i*.656,.339,-.138,.056,.612,.068,dark)
      }
      b(0,.616,.421,1.391,.083,.061,dark)
      b(0,.967,.412,.046,.697,.04,dark)
      p(0,.897,.436,.306,.351,0,dark,ice)
      chimney(.461,1.075,-.301,cork,.773)
      garden(0,true,false)
      t(-.772,0,.348,.975,1)
      t(.773,0,-.559,1.116,1)
      break
    }
    case 9:{
      wing(-.12,-.192,1.198,1.056,2,lemon,1,2,.06,milk,clay)
      cap(-.12,-.192,T(2),1.198,1.056,clay)
      turret(.518,.18,.019,.331,1.68,lemon,cherry,.618)
      portico(-.108,.332,.795,.558,.302,clay)
      deck(-.388,.642,.352,.52,.17,milk,slate)
      garden(.1,false)
      break
    }
    case 10: case 11:{
      for(const i of signs){
        const cx=.383*i,n=k===10?2:i===1?3:2,col=k===10?i===1?'#be5542':'#dc704b':i===1?'#318caa':'#fcad59'
        wing(cx,-.118,.734,1.164,n,col,i>0?1:0,2)
        if(k===10){
          pitch(cx,T(n),-.118,.75,1.164,.421,slate)
          dormer(cx,T(n),.279,.318,slate,col)
          chimney(cx+i*.215,T(n)+.374,-.238)
        }else{
          pitch(cx,T(n),-.118,.595,1.164,.45,cherry,true,col)
          for(let j=0;j<4;j++){
            b(cx,T(n)+j*.115+.05,.484,.731-.149*j,.127,.12,col)
            b(cx,T(n)+j*.115+.106,.484,.752-.149*j,.031,.151,milk)
          }
          p(cx,T(n)+.166,.547,.183,.223)
        }
        planter(cx-i*.183,.738,.534,.29)
        paving(i*.566,.757,.301,.484)
        s(i*.16,0,.746,.203)
        f(i*.149,.124,.839,k===11?orange:rose,.1)
      }
      break
    }
    case 12:{
      const top=wing(0,-.158,1.437,1.168,3,'#ffe4ae')
      h(0,top,-.158,1.584,.497,1.281,slate,1.142,.848)
      b(0,top+.494,-.158,1.184,.06,.892,cobalt)
      for(const i of signs){
        dormer(i*.395,top+.035,.358,.331,slate)
        b(i*.686,.876,.429,.078,1.731,.061,milk)
      }
      deck(0,T(1),.429,1.498,.178)
      portico(0,.427,.492,.528,.232,cobalt)
      garden(0,false)
      break
    }
    case 13:{
      wing(.31,-.366,1.791,.896,2,lemon,1,3,.06,milk,copper)
      cap(.31,-.366,T(2),1.791,.896,clay)
      wing(-.917,-.065,.812,1.479,1,sand,-1,2)
      cap(-.917,-.065,T(1),.812,1.479,orange)
      portico(.31,.076,1.852,.518,.35,clay)
      for(let i=0;i<4;i++)b(-.534+i*.563,.268,.353,.078,.529,.076,pearl)
      deck(.304,T(1),.086,1.739,.276,milk,copper)
      paving(.382,.535,1.859,.892,'#ebd4a7')
      c(-.147,.101,.634,.303,.289,.18,pearl,12)
      c(-.147,.193,.634,.24,.24,.016,ice)
      c(-.147,.309,.634,.05,.071,.24,milk)
      c(-.147,.44,.634,.125,.062,.062,pearl)
      a(-.147,.499,.634,.056,.072,.056,ice)
      t(1.147,0,.62,1.217,2)
      s(.862,.03,.672,.159)
      f(.903,.11,.799,rose)
      s(-.937,0,.785,.157)
      break
    }
    case 14:{
      wing(0,-.27,1.047,.838,1,milk,0,1)
      cap(0,-.27,T(1),1.047,.838,slate,.26)
      for(const i of signs){
        wing(i*.823,-.115,.91,1.187,2,i>0?rose:mint,-1,2)
        pitch(.823*i,T(2),-.115,.91,1.187,.455,i>0?cherry:copper,true,i>0?rose:mint)
        c(.823*i,T(2)+.163,.495,.094,.094,.053,glass,12,R)
        deck(.823*i,T(1),.479,.827,.179,pearl,i>0?cherry:copper)
        t(i*1.292,0,.664,.94,2)
      }
      paving(0,.557,.363,.862)
      garden(0,true,false)
      break
    }
    case 15:{
      wing(0,-.328,2.097,1.489,2,'#ffd2bc',1,3,.06,milk,cherry)
      h(0,T(2),-.328,2.22,.656,1.607,slate,1.571,.86)
      b(0,1.851,-.328,1.592,.072,.904,cobalt)
      for(const i of signs){
        turret(.954*i,.248,.038,.406,1.735,'#ffc5ad',slate,.875)
        dormer(i*.393,T(2)+.084,.245,.382,cobalt)
        chimney(i*.708,1.779,-.72,cork,.752)
        t(i*1.15,0,-.95,.971,2)
        s(i*.481,0,.765,.163)
      }
      portico(0,.416,1.058,.565,.422,milk)
      deck(0,.733,.416,.99,.372,milk,cherry)
      garden()
      t(1.263,0,1.072,.877,2)
      break
    }
    case 16:{
      wing(0,-.14,2.097,1.179,2,cork,1,3,.06,sand,dark)
      pitch(0,T(2),-.14,2.36,1.367,.642,dark,true,cork,sand)
      for(const i of signs){
        p(.269*i,1.372,.556,.285,.291,0,sand)
        b(i*1.074,.718,.504,.116,1.044,.137,dark)
        planter(.668*i,.831,.768,.542)
        t(i*1.28,0,-.452,1.14,1)
        for(let j=0;j<5;j++) b(i*1.057,.646+j*.126,-.149,.06,.036,1.187,dark)
      }
      deck(0,T(1),.457,2.249,.264,dark,sand)
      chimney(.676,1.681,-.421,dark,.829)
      garden(0,false,false)
      break
    }
    case 17:{
      wing(0,-.202,2.442,1.122,1,pearl,2,5)
      wing(-.279,-.202,1.895,1.122,1,'#ffae5e',-1,3,T(1))
      wing(-.526,-.311,1.402,.899,1,pearl,-1,3,T(2))
      for(let i=0;i<3;i++)b(-.254*i,T(i+1),-.203,2.556-i*.503,.084,1.226,milk)
      deck(-.307,T(1),.358,1.982,.209,milk,cork)
      b(-.928,1.077,.432,.313,2.041,.204,orange)
      for(let j=0;j<4;j++)b(-.928,1.435-.166*j,.552,.231,.071,.037,glass)
      for(let i=0;i<3;i++)s(.997,T(1),.238-i*.296,.153)
      garden(0,false)
      break
    }
    case 18:{
      paving(0,0,2.742,2.747,'#f4d9ac')
      wing(-.722,-.084,.943,2.276,1,pearl,0,2)
      wing(.494,-.618,1.467,1.188,1,milk,0,3)
      b(.239,.895,-.576,2.207,.51,1.091,glass)
      for(let j=0;j<11;j++)b(-.852+j*.22,.889,-.015,.04,.528,.05,cork)
      for(let j=0;j<6;j++)b(1.348,.889,-1.082+j*.206,.035,.528,.035,cork)
      for(let i=0;i<2;i++)b(.239,T(i+1),-.576,2.32,.104,1.289,pearl)
      deck(.216,T(1),-.013,2.269,.269,milk,slate)
      for(let i=0;i<6;i++)s(.062+i*.207,T(2)+.019,-.113,.127)
      for(let j=0;j<4;j++)s(1.309,T(2)-j*.133,-.088,.125)
      b(.627,.048,.797,1.287,.078,.841,milk)
      b(.627,.097,.797,1.142,.034,.712,'#3cd6da')
      for(let i=0;i<3;i++)b(.416+i*.131,.117,.642+i*.076,.212,.008,.024,'#b9ffff')
      t(-1.113,0,-.774,1.36,2)
      t(-.208,0,1.117,.858,3)
      break
    }
    case 19:{
      wing(0,-.334,2.272,.824,1,milk,2,5,.06,dark,cherry)
      h(0,.628,-.334,2.711,.419,1.141,slate,2.181,.03)
      b(0,1.047,-.334,2.411,.089,.087,dark)
      for(const i of signs){
        wing(.863*i,.14,.641,.75,1,milk,-1,1,.06,dark,cherry)
        pitch(.863*i,T(1),.14,.697,.855,.31,slate,true,milk,dark)
        for(const j of signs)b(.863*i+.291*j,.337,.536,.056,.584,.055,dark)
        v(1.131*i,1.055,-.334,1.347*i,1.157,-.334,.062,dark)
        c(i*.366,.431,.124,.109,.109,.21,cherry,10)
        for(const j of signs)c(i*.366,.431+.117*j,.124,.067,.067,.043,saffron)
      }
      paving(0,.521,.411,.958)
      for(let i=0;i<3;i++)s(-1.097+i*.196,0,.713,.161)
      t(1.153,0,.552,1.199,3)
      break
    }
    case 20:{
      for(let i=0;i<4;i++){
        const x=-.91+.609*i,n=[2,4,3,2][i],col=[orange,mint,rose,lemon][i]
        wing(x,-.195,.601,1.105,n,col,i===1?0:-1,1)
        b(x,T(n),-.195,.647,.081,1.19,milk)
        for(let j=1;j<n;j++)b(x,T(j)+.063,.43,.417,.149,.169,pearl)
      }
      c(.043,1.004,-.651,.291,.291,1.992,sand)
      c(.043,2.028,-.651,.329,.329,.091,pearl)
      garden(-.301,false)
      break
    }
    case 21:{
      wing(-.089,-.175,1.291,1.093,3,'#ef9e64',0,2,.06,milk,cherry)
      turret(.406,.198,.024,.386,1.927,'#ffd09c',copper,.606)
      h(-.089,T(3),-.175,1.442,.416,1.244,copper,1.022,.755)
      dormer(-.38,T(3)+.057,.294,.391,copper,sand)
      for(const j of [1,2])deck(-.393,T(j),.371,.571,.169)
      portico(-.403,.373,.593,.546,.222,copper)
      garden(-.391,false)
      break
    }
    case 22:{
      wing(-.118,-.286,1.259,.918,4,'#c2e4dc',0,2)
      for(let j=0;j<4;j++){
        const y=T(j)
        c(.237,y+.282,.179,.404,.404,.564,glass,16)
        for(let i=0;i<7;i++){
          let angle=i*Math.PI/7-.646
          b(.237+Math.sin(angle)*.398,y+.274,.179+Math.cos(angle)*.398,.039,.563,.043,milk)
        }
        c(.237,y+.086,.179,.49,.49,.177,pearl,16)
        c(.237,y+.561,.179,.484,.484,.081,pearl,16)
      }
      b(-.118,T(4),-.286,1.355,.12,1.034,milk)
      garden(-.432,false)
      break
    }
    case 23:{
      for(const i of signs)for(const j of signs)c(.616*i,.22,.604*j,.078,.084,.457,cork,8)
      b(0,.413,0,1.513,.089,1.471,cork)
      wing(0,-.146,1.231,.942,1,'#6cb7ca',1,3,.46,pearl,clay)
      pitch(0,1.03,-.146,1.231,.942,.429,clay)
      deck(0,.463,.369,1.453,.316,cork,milk)
      for(let i=0;i<5;i++)b(-.58,.084+i*.086,.939-i*.112,.361,.077,.113,cork)
      ring(g,.416,.647,.716,.136,.043,cherry,18)
      for(const i of signs){
        b(.416+i*.133,.647,.716,.092,.049,.092,pearl)
        b(.416,.647+i*.133,.716,.049,.092,.092,pearl)
      }
      chimney(-.429,1.311,-.264,slate)
      t(.81,0,-.483,.895,2)
      s(.787,0,.438,.133)
      break
    }
    case 24:{
      wing(0,-.183,1.428,1.062,2,'#9dc3d7',2,3,.06,pearl,slate)
      pitch(0,T(2),-.183,1.428,1.062,.664,copper)
      wing(-.241,.277,.782,.491,2,'#bae3dc',-1,2)
      pitch(-.241,T(2),.277,.782,.491,.637,cobalt,true,mint)
      c(-.241,1.413,.535,.116,.116,.04,glass,10,R)
      ring(g,-.241,1.413,.571,.105,.019,milk)
      for(let i=0;i<3;i++)b(-.24+i*.152-.152,.658,.546,.099,.104,.044,copper)
      chimney(.452,1.721,-.341)
      garden(.474,false)
      break
    }
    case 25:{
      paving(0,-.12,1.769,1.431,cork)
      b(0,.633,-.144,1.211,1.118,1.045,glass)
      for(let i=0;i<6;i++)b(-.6+.24*i,.63,.384,.038,1.123,.046,cork)
      for(let i=0;i<5;i++)b(.612,.63,-.631+.241*i,.037,1.123,.039,cork)
      for(let i=0;i<3;i++)b(0,T(i),-.145,1.406,.076,1.301,dark)
      pitch(0,T(2),-.144,1.214,1.041,.371,slate,true,glass,cork)
      deck(0,T(1),.396,1.355,.201,cork,dark)
      door(g,0,.081,.389,.315,.478,0,dark)
      t(-.739,0,.362,1.385,1)
      t(.737,0,-.682,1.665,1)
      garden(0,false,false)
      break
    }
    case 26:{
      c(0,.441,-.134,.39,.574,.882,'#ffdda7',14)
      a(0,1.084,-.134,.824,.556,.822,cherry,1)
      c(0,.871,-.134,.777,.63,.091,milk,20)
      for(let i=0;i<9;i++){
        let u=i*2*Math.PI/9,r=i%2 ? .616 : .439
        a(Math.cos(u)*r,1.084+.554*Math.sqrt(1-(r/.824)**2),Math.sin(u)*r-.134,.105,.067,.102,pearl)
      }
      door(g,0,.017,.381,.325,.495,0,dark)
      for(const i of signs){
        const x=.369*i
        p(x,.398,.198,.257,.266,i*.804,cork,ice)
        s(.453*i,0,.227,.149)
        a(.636*i,.253,.388,.18,.133,.184,i===1?orange:rose)
        c(.636*i,.127,.388,.074,.096,.241,milk)
      }
      c(.501,.451,-.182,.127,.127,.055,ice,12,0,R)
      garden(0,false,false)
      break
    }
    case 27:{
      wing(-.239,-.226,.947,1.175,2,'#ae4336',0,2,.06,milk,cork)
      wing(.531,-.203,.545,1.091,1,'#eb8352',-1,1)
      pitch(.531,T(1),-.203,.545,1.091,.269,copper,true)
      b(-.241,1.321,-.226,.947,.452,1.175,'#ae4336',0,0,.225)
      b(-.241,1.583,-.226,1.17,.1,1.334,slate,0,0,.225)
      b(-.241,1.367,.367,.797,.134,.042,ice)
      chimney(.024,1.718,-.462,slate)
      deck(-.204,T(1),.363,1.119,.253,milk,cork)
      for(let i=0;i<2;i++)b(-.719+i*1.091,.328,.595,.081,.605,.075,cork)
      garden(-.473,false,false)
      t(.731,0,.533,.799,1)
      break
    }
    case 28:{
      for(let i=0;i<3;i++){
        const x=-.776+i*.776,n=i+2
        wing(x,-.279,.786,1.107,n,[lemon,rose,mint][i],i===1?0:-1,2)
        b(x,T(n),-.279,.863,.071,1.159,pearl)
        for(let j=1;j<n;j++){
          b(x,T(j),.373,.8,.047,.229,pearl)
          b(x,T(j)+.081,.472,.763,.15,.047,copper)
        }
      }
      portico(-.043,.272,1.272,.551,.314,copper)
      garden(-.177,false)
      break
    }
    case 29:{
      wing(0,-.175,1.345,1.161,5,'#6998bc',1,3,.06,milk)
      for(const i of signs){
        b(.647*i,1.474,.414,.073,2.858,.071,milk)
        b(i*.54,2.938,-.274,.245,.253,.495,slate)
      }
      for(let j=1;j<5;j++)deck(0,T(j),.404,.43,.177,pearl,slate)
      b(0,T(5),-.175,1.493,.091,1.277,milk)
      b(0,T(5)+.055,-.175,1.365,.042,1.149,slate)
      garden(0,false)
      break
    }
    case 30:{
      wing(-.328,-.217,1.735,1.054,4,'#f17f67',1,3)
      wing(.896,-.103,.713,1.294,3,milk,-1,2)
      for(let j=1;j<4;j++){
        b(-.328,T(j),.472,1.928,.074,.36,milk)
        b(-.328,T(j)+.104,.629,1.871,.18,.056,milk)
        planter(-.799,T(j)+.134,.696,.545,lemon)
      }
      b(-.328,T(4),-.087,1.939,.123,1.447,pearl)
      b(.896,T(3),-.103,.796,.086,1.376,slate)
      t(.924,T(3)+.029,.116,.649,3)
      garden(-.328,false)
      break
    }
    case 31:{
      for(let i=0;i<3;i++){
        const w=2.466-i*.506,d=2.073-i*.351,z=-.122-i*.195,y=T(i*2)
        b(0,y+H,z,w,1.139,d,'#477699')
        for(let j=0;j<=6;j++)b(w*(j/6-.5),y+H,z+d/2,.061,1.139,.066,cork)
        for(let j=0;j<=4;j++)b(w/2,y+H,z+d*(j/4-.5),.062,1.139,.063,sand)
        b(0,y+H,z,w+.082,.09,d+.093,milk)
        b(0,y+2*H,z,w+.164,.117,d+.173,pearl)
        for(let j=0;j<7;j++)s(w*(j/7-.42),y+1.18,z+d/2-.063,.136)
        t(w/2-.094,y+1.17,z+d/2-.188,.58,i%2?2:3)
      }
      door(g,0,.042,.926,.421,.511)
      garden(0,false,false)
      break
    }
    case 32:{
      for(let i=0;i<2;i++){
        const x=i===0?-.578:.578,z=i===0?.191:-.402,n=i===0?5:7,r=.713
        c(x,T(n)/2,z,r,r,T(n),i===0?'#4789ad':'#39789a',18)
        for(let j=1;j<=n;j++){
          c(x,T(j),z,.787,.787,.093,milk,18)
          c(x,T(j)-.141,z,.742,.742,.107,ice,18)
        }
        for(let j=0;j<12;j++){
          const angle=j*Math.PI/6
          b(x+r*Math.sin(angle),T(n)*.5,z+r*Math.cos(angle),.045,T(n),.062,sand,angle)
        }
        c(x,T(n)+.16,z,.419,.451,.334,pearl,18)
        c(x,T(n)+.361,z,.473,.473,.086,copper,18)
      }
      b(.006,.343,.429,1.168,.617,.867,milk)
      b(.006,.686,.429,1.391,.104,.927,copper)
      door(g,0,.042,.872,.431,.512)
      paving(0,1.123,.629,.671)
      t(1.081,0,.653,1.134,2)
      t(.794,0,.759,.695,2)
      s(-.694,0,1.184,.191)
      break
    }
  }
}
