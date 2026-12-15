// Public buildings. Lots face the street at +Z.
const entries = [
  ['hall','市政厅',3,3], ['school','向阳小学',3,3],
  ['fire','消防站',3,2], ['police','警察局',2,2],
  ['hospital','海湾医院',3,3], ['clinic','家庭诊所',2,2],
  ['library','红砖图书馆',3,2], ['post','邮政局',2,2],
  ['kindergarten','彩虹幼儿园',3,2], ['college','常青藤学院',4,3],
  ['museum','自然博物馆',3,3], ['gallery','现代美术馆',3,2],
  ['theater','皇家剧院',3,2], ['cinema','星光影院',2,2],
  ['music','音乐教室',2,2], ['station','中央火车站',4,3],
  ['bus','公交总站',3,2], ['court','地方法院',3,2],
  ['bank','小镇银行',2,2], ['bath','温泉浴场',3,2],
  ['pool','露天泳池',3,3], ['gym','体育馆',3,2],
  ['waterworks','供水站',2,2], ['recycle','资源回收站',3,2],
  ['power','太阳能电站',3,2], ['radio','广播电台',2,2],
]
const ivory='#fff4d9', snow='#fffdf6', brass='#ffb73c', copper='#258aa0', 
  navy='#344766', slate='#456782', dark='#344156', roof='#ec5641', 
  auburn='#b33932', berry='#b43354', clay='#ca674e', cream='#ffd08a',
  glass='#2f6082', sky='#74cddd', pale='#b8eced', aqua='#22969b', 
  stone='#d7c6ad', terra='#c89678', wood='#8e4932', sage='#7ca770',
  leaf='#59ae65', yellow='#ffcf42', black='#233449'

import {box, ball, cyl, roof as gable, hip, beam, group, tree, bush, flower, pane, door, path, ring} from './kit.js'

const Q=Math.PI/2, sides=[-1,1]
export const civic=entries.map(([id,name,w,d])=>({id,name,w,d,build(g){construct(g,id,w,d)}}))

function construct(g,id,w,d){
  const b=(...v)=>box(g,...v), c=(...v)=>cyl(g,...v), l=(...v)=>beam(g,...v),
    disc=(x,y,z,r,color,n=16)=>c(x,y,z,r,r,.035,color,n,Q),
    orb=(x,y,z,r,color)=>ball(g,x,y,z,r,r,r,color),
    yard=(col='#ead6b8')=>path(g,0,0,w-.09,d-.09,col,.032),
    symmetrical=(fn)=>sides.forEach(fn),
    repeat=(n,delta,fn)=>{for(let i=0;i<n;i++)fn((i-(n-1)*.5)*delta,i)}
  function porch(x,z,width,depth=.36,h=.165,n=3){
    for(let i=0;i<n;i++)b(x,.034+(i+.5)*h/n,z+depth*(n-i)/(n*2),width-.074*i,h/n,depth*(n-i)/n,i===n-1?ivory:stone)
  }
  function wall(x,z,W,D,H,col,trim=ivory,base=stone){
    b(x,.02+H/2,z,W,H,D,col)
    b(x,.075,z,W+.044,.116,D+.044,base)
    b(x,H-.036,z,W+.085,.09,D+.085,trim)
  }
  function bonnet(x,y,z,W,D,H,col,tw=W*.52,td=.05){
    b(x,y+.022,z,W,.058,D,navy)
    hip(g,x,y+.048,z,W,H,D,col,tw,td)
    b(x,y+.054+H,z,tw+.028,.04,td+.028,col)
  }
  function row(x,y,z,n,step,W=.225,H=.32,rot=0,col=ivory,tint=glass,bars=true){
    repeat(n,step,t=>pane(g,x+t*Math.cos(rot),y,z-t*Math.sin(rot),W,H,rot,col,tint,bars))
  }
  function rear(x,z,W,H,n,levels=1){
    const step=W/n,pitch=H/levels
    for(let i=0;i<levels;i++)repeat(n,step,t=>{
      const y=pitch*(i+.54),ww=step*.60,hh=Math.min(.61,pitch*.49)
      b(x+t,y,z-.01,ww+.044,hh+.06,.032,ivory)
      b(x+t,y,z-.027,ww,hh,.022,glass)
      b(x+t,y-hh*.5,z-.036,ww+.082,.042,.07,ivory)
    })
  }
  function ribbon(x,y,z,W,H,n=5,rot=0,col=ivory){
    const u=group(g,x,y,z,rot)
    box(u,0,0,.008,W,H,.03,glass)
    box(u,0,-H*.13,.024,W,H*.69,.015,sky)
    box(u,0,-H*.53,.028,W+.045,.036,.07,col)
    for(let i=0;i<=n;i++)box(u,W*(i/n-.5),0,.039,.036,H,.034,col)
  }
  function arch(x,y,z,W=.25,H=.43,col=ivory,gl=glass,rot=0){
    const u=group(g,x,y,z,rot)
    cyl(u,0,H-W/2,0,W/2,W/2,.046,col,12,Q)
    box(u,0,(H-W/2)/2,0,W,H-W/2,.046,col)
    cyl(u,0,H-W/2,.012,W/2-.03,W/2-.03,.04,gl,12,Q)
    box(u,0,(H-W/2)/2+.012,.013,W-.06,H-W/2-.018,.04,gl)
    box(u,0,H-W/2,.035,W,.023,.021,col)
    box(u,0,H/2,.036,.021,H-.03,.021,col)
    box(u,0,.012,.027,W+.03,.034,.066,col)
  }
  function clock(x,y,z,r,angle=0){
    const u=group(g,x,y,z,angle)
    ;[navy,brass,'#fff2c1'].forEach((color,i)=>cyl(u,0,0,.018*i,r*(1-i*.10),r*(1-i*.10),.04,color,24,Q))
    for(let i=0;i<12;i++){
      const a=i*Math.PI/6
      box(u,.67*r*Math.sin(a),.67*r*Math.cos(a),.061,.087*r,(i%3?.12:.19)*r,.016,navy,0,0,-a)
    }
    beam(u,0,0,.07,.45*r,.39*r,.07,r*.103,navy)
    beam(u,0,0,.07,-.38*r,.1*r,.07,r*.123,navy)
    cyl(u,0,0,.084,.10*r,.10*r,.02,brass,10,Q)
  }
  function colonnade(x,y,z,W,H,n=4,size=.056,col=ivory){
    repeat(n,W/(n-1),t=>{
      c(x+t,y+H/2,z,size*.84,size,H,col,10)
      for (const top of [false,true]){
        b(x+t,y+(top?H-.035:.035),z,size*2.6,.07,size*2.6,col)
        c(x+t,y+(top?H-.09:.09),z,size*1.13,size*1.13,.044,col,10)
      }
    })
  }
  function pediment(x,y,z,W,H,D,col=cream,tile=copper){
    gable(g,x,y,z,W,H,D,col)
    b(x,y,z,W+.05,.069,D+.05,ivory)
    for(const t of sides)l(x+t*(W/2+.025),y,z,x,y+H+.023,z,.053,tile,D+.075)
  }
  function flag(x,y,z,h=.72,col=roof){
    c(x,y+h*.5,z,.013,.021,h,ivory,8)
    orb(x,y+h,z,.036,brass)
    b(x+h*.147,y+h*.843,z,h*.29,h*.195,.025,col,-.16)
    b(x+h*.36,y+h*.793,z,h*.155,h*.17,.022,col,.3)
  }
  function cross(x,y,z,r=.155){
    b(x,y,z,r*2,r*.67,.062,roof)
    b(x,y,z,r*.67,r*2,.061,roof)
  }
  function plant(x,z,sz=1,type=2){
    b(x,.067,z,.31,.092,.31,ivory)
    b(x,.118,z,.265,.024,.265,wood)
    tree(g,x,.121,z,sz,type)
  }
  function beds(x,z,W=.54){
    b(x,.085,z,W,.115,.23,stone)
    repeat(3,W*.28,(t,i)=>{
      bush(g,x+t,.12,z,.113,i%2?leaf:sage)
      flower(g,x+t,.227,z+.037,i%2?yellow:roof,.067)
    })
  }

  switch(id){
    case 'hall': {
      yard('#eedab6')
      path(g,0,1.273,1.29,.428,'#dcad86',.041)
      path(g,0,1.273,1.16,.401,ivory,.047)
      wall(0,-.27,2.51,1.29,1.27,cream,ivory,terra)
      rear(0,-.915,.967,1.27,3,2)
      b(0,.694,-.27,2.57,.076,1.354,ivory)
      bonnet(0,1.27,-.27,1.463,1.37,.393,copper,.965,.107)
      // Projecting pavilions with rusticated corners.
      symmetrical(s=>{
        const x=.909*s
        wall(x,-.20,.79,1.61,1.36,'#ffcf86',ivory,terra)
        rear(x,-1.005,.724,1.36,2,2)
        bonnet(x,1.36,-.20,.916,1.72,.418,'#197d91',.203,1.03)
        b(x,.704,-.2,.835,.084,1.655,ivory)
        for(const t of sides)b(x+t*.343,.72,.605,.078,1.18,.072,ivory)
        for(const y of [.18,.778]){
          repeat(2,.29,t=>arch(x+t,y,.606,.23,.426))
          row(s*1.304,y+.217,-.2,4,.389,.226,.377,s*Q)
        }
        // Roof lantern
        b(x,1.617,.422,.259,.212,.171,ivory)
        pane(g,x,1.614,.508,.168,.161,0,ivory,glass,false)
        pediment(x,1.72,.422,.291,.113,.214,ivory,navy)
        b(x,1.796,-.653,.15,.473,.174,clay)
        b(x,2.037,-.653,.199,.063,.217,ivory)
        b(x,2.074,-.653,.131,.015,.149,navy)
        plant(s*1.195,.954,1.055)
        beds(s*.834,1.292,.548)
        // Two globe lamps flanking the steps.
        c(s*.735,.446,.89,.018,.033,.803,navy,8)
        c(s*.735,.834,.89,.076,.036,.066,brass,8)
        orb(s*.735,.924,.89,.091,'#fff09d')
      })
      porch(0,.61,1.39,.537,.205,4)
      b(0,.129,.485,1.27,.21,.399,stone)
      b(0,.811,.466,.934,1.197,.27,ivory)
      arch(0,.234,.604,.503,.715,brass,wood)
      row(0,1.148,.604,3,.251,.19,.243)
      colonnade(0,.22,.822,1.047,1.173,4,.061)
      b(0,1.365,.704,1.294,.126,.473,terra)
      b(0,1.376,.711,1.303,.083,.497,ivory)
      pediment(0,1.441,.641,1.332,.333,.708,cream,copper)
      disc(0,1.565,1.012,.106,ivory)
      disc(0,1.565,1.04,.078,brass,8)
      // Square clock tower, four clock faces and a patinated copper lantern.
      b(0,1.988,-.048,.765,.983,.765,'#ffda97')
      b(0,1.784,-.048,.857,.107,.857,ivory)
      for(const x of sides)for(const z of sides)b(x*.361,2.132,-.048+z*.361,.079,.651,.079,ivory)
      for(let i=0;i<4;i++)clock(.387*Math.sin(Q*i),2.122,-.048+.387*Math.cos(Q*i),.271,Q*i)
      b(0,2.435,-.048,.842,.088,.842,ivory)
      b(0,2.502,-.048,.896,.065,.896,brass)
      bonnet(0,2.517,-.048,.929,.929,.358,copper,.471,.471)
      c(0,2.959,-.048,.274,.285,.074,brass,8)
      c(0,3.098,-.048,.211,.221,.226,navy,8)
      for(let i=0;i<8;i++)c(.207*Math.cos(i*Q/2),3.098,-.048+.207*Math.sin(i*Q/2),.027,.029,.25,ivory,6)
      c(0,3.229,-.048,.273,.27,.056,ivory,8)
      c(0,3.423,-.048,.046,.316,.342,copper,8)
      orb(0,3.62,-.048,.072,brass)
      flag(0,3.627,-.048,.578)
      break
    }
    case 'school': {
      yard('#ead7ae')
      wall(0,-.467,2.611,1.111,1.282,'#ffdc92',ivory,clay)
      rear(0,-1.023,2.494,1.28,6,2)
      b(0,.701,-.467,2.649,.076,1.156,clay)
      bonnet(0,1.28,-.467,2.803,1.269,.422,roof,1.885,.034)
      symmetrical(s=>{
        for(const y of [.408,.992]){
          row(.885*s,y,.089,3,.278,.215,.346)
          row(1.306*s,y,-.467,3,.313,.209,.346,s*Q)
        }
        b(s*1.243,.661,.087,.101,1.232,.102,clay)
        tree(g,s*1.077,.032,.534,.857,0)
        beds(s*1.097,1.192,.641)
      })
      wall(0,.084,.857,.684,1.575,clay)
      pediment(0,1.561,.04,1.035,.377,.962,ivory,auburn)
      clock(0,1.311,.428,.227)
      ribbon(0,.849,.428,.68,.195,4)
      door(g,0,.166,.427,.4,.495,0,aqua)
      b(0,.692,.541,.729,.092,.36,ivory)
      porch(0,.438,.923,.335,.132)
      flag(0,1.952,.022,.707)
      for(let i=0;i<3;i++)b(0,.046,.913+.235*i,.657,.036,.201,ivory)
      // Yellow pencil fence.
      symmetrical(s=>repeat(6,.119,(u,i)=>{
        const x=s*(.862+u)
        b(x,.193,1.393,.067,.322,.064,ivory)
        c(x,.388,1.393,0,.05,.08,i%2?roof:yellow,4)
        if(!i)b(s*.863,.221,1.371,.724,.05,.05,clay)
      }))
      break
    }
    case 'fire': {
      yard()
      wall(-.36,-.202,1.902,1.306,1.305,roof,ivory,navy)
      rear(-.36,-.855,1.781,1.289,4,2)
      rear(.925,-.854,.71,2.091,2,3)
      for(const y of [.451,1.074])row(-1.313,y,-.202,3,.368,.231,.329,-Q)
      b(-.36,.884,-.202,1.963,.061,1.371,ivory)
      bonnet(-.36,1.305,-.202,2.03,1.431,.213,auburn,1.639,.992)
      repeat(3,.592,(t,i)=>{
        const x=t-.36
        b(x,.438,.46,.529,.76,.062,ivory)
        b(x,.42,.484,.46,.745,.042,navy)
        for(let j=0;j<7;j++)b(x,.113+j*.094,.506,.411,.082,.032,j===4?glass:'#d74937')
        repeat(3,.136,t=>b(x+t,.489,.532,.115,.079,.02,sky))
        b(x,.046,.75,.092,.032,.283,yellow)
        row(x,1.079,.451,2,.236,.193,.231)
      })
      wall(.925,-.193,.79,1.322,2.125,clay)
      for(let j=0;j<3;j++){
        row(1.32,.383+j*.53,-.184,3,.404,.218,.323,Q)
        if(j>0)row(.925,.383+j*.53,.469,2,.309,.213,.321)
      }
      door(g,.925,.09,.469,.335,.497,0,navy)
      b(.925,.649,.529,.704,.084,.271,ivory)
      b(.925,1.731,-.193,.932,.104,1.448,ivory)
      ribbon(.925,1.924,.473,.699,.208,4)
      ribbon(1.326,1.924,-.192,1.246,.208,6,Q)
      bonnet(.925,2.121,-.193,.974,1.467,.326,roof,.11,.696)
      c(.925,2.553,.062,.087,.097,.119,brass,10)
      orb(.925,2.633,.062,.085,roof)
      // A ladder clipped to the roof
      for(const z of [-.134,.091])b(-.36,1.665,z,1.546,.047,.046,ivory)
      repeat(10,.153,t=>b(t-.36,1.662,-.021,.031,.028,.22,stone))
      break
    }
    case 'police': {
      yard('#becbd0')
      wall(0,-.18,1.64,1.26,1.38,'#c3dee5',navy)
      rear(0,-.81,1.537,1.343,4,2)
      for(const y of [.39,1]){
        row(.82,y,-.18,3,.352,.22,.311,Q,ivory)
        row(-.82,y,-.18,3,.352,.22,.311,-Q,ivory)
      }
      ribbon(0,.998,.451,1.5,.32,7)
      b(0,.693,-.18,1.7,.094,1.316,navy)
      b(-.43,.8,.49,.527,1.53,.299,navy)
      b(-.43,1.57,.49,.589,.086,.338,ivory)
      disc(-.43,1.19,.643,.201,brass,6)
      disc(-.43,1.19,.659,.135,navy,6)
      disc(-.43,1.19,.675,.088,yellow,6)
      ribbon(.33,.355,.456,.79,.524,4)
      b(.323,.695,.607,1.00,.104,.427,'#2367bf')
      porch(.311,.463,.892,.376,.068,2)
      b(0,1.457,-.191,1.347,.139,.937,slate)
      for(const t of sides)c(-.43+t*.132,1.842,-.29,.012,.024,t<0?.989:.713,navy,6)
      beds(-.578,.801)
      break
    }
    case 'hospital': {
      yard('#d7e2de')
      for(const [x,z,W,D,N] of [[-.413,-.469,1.798,1.439,4],[.751,.073,1.097,1.813,3]]){
        wall(x,z,W,D,.555*N,snow,ivory,aqua)
        for(let i=0;i<N;i++){
          ribbon(x,.322+i*.555,z+D*.5,W-.133,.285,Math.round(W*4),0,snow)
          ribbon(x,.322+i*.555,z-D*.5,W-.133,.285,Math.round(W*4),2*Q,snow)
          for(const s of sides)ribbon(x+s*W/2,.322+i*.555,z,D-.137,.284,6,s*Q,snow)
        }
        b(x,.555*N+.02,z,W+.098,.088,D+.085,aqua)
        b(x,.555*N+.08,z,W-.055,.066,D-.054,'#dfeced')
      }
      c(-.46,2.357,-.463,.611,.611,.081,slate,24)
      ring(g,-.46,2.401,-.463,.462,.028,snow,24,Q)
      for(const s of sides)b(-.46+.156*s,2.407,-.463,.077,.026,.484,snow)
      b(-.46,2.409,-.463,.329,.026,.066,snow)
      wall(-.125,.221,.606,.678,2.355,snow,aqua)
      cross(-.127,1.961,.575,.227)
      ribbon(-.129,1.199,.56,.453,.689,3)
      ribbon(-.127,.342,.564,.524,.531,3)
      b(-.235,.714,.696,1.448,.094,.916,snow)
      b(-.235,.719,1.133,1.455,.082,.088,aqua)
      for(const s of sides)c(-.235+s*.636,.36,1.036,.035,.042,.69,snow)
      beds(.843,1.274,.741)
      plant(-1.199,1.064)
      plant(-1.199,.51,.764)
      break
    }
    case 'clinic': {
      path(g,0,.643,.743,.68)
      wall(0,-.186,1.598,1.131,.813,'#89d7c7')
      rear(0,-.752,1.44,.812,3)
      bonnet(0,.813,-.186,1.793,1.292,.435,copper)
      for(const t of sides){
        pane(g,t*.581,.439,.381,.293,.376)
        row(t*.799,.426,-.185,2,.432,.29,.31,t*Q)
        bush(g,t*.635,.01,.651,.204)
        flower(g,t*.576,.131,.761,yellow,.117)
      }
      wall(0,.315,.724,.524,.85,snow)
      pediment(0,.88,.243,.919,.512,.844,ivory,aqua)
      cross(0,1.056,.684,.129)
      door(g,0,.126,.578,.339,.554,0,copper)
      porch(0,.59,.756,.291,.094)
      break
    }
    case 'library': {
      yard()
      wall(0,-.198,2.647,1.237,1.391,clay,ivory,terra)
      rear(0,-.817,2.504,1.308,6)
      for(const t of sides){
        repeat(2,.361,u=>arch(.855*t+u,.243,.425,.299,.941))
        repeat(3,.372,u=>arch(t*1.324,.243,u-.199,.296,.937,ivory,glass,t*Q))
        beds(t*.914,.709,.782)
      }
      bonnet(0,1.39,-.198,2.792,1.381,.314,slate,2.141,.472)
      b(0,.809,.466,.952,1.409,.308,ivory)
      arch(0,.153,.623,.481,.746,terra,wood)
      porch(0,.622,.971,.309,.127)
      pediment(0,1.508,.262,1.107,.367,.827,cream,slate)
      for(const s of sides){
        b(.157*s,1.23,.667,.337,.065,.132,wood,0,0,s*.3)
        b(.156*s,1.314,.667,.302,.121,.121,stone,0,0,s*.3)
        b(.156*s,1.377,.667,.302,.028,.121,snow,0,0,s*.3)
      }
      break
    }
    case 'post': {
      yard()
      wall(0,-.161,1.591,1.258,1.073,'#ffbf40',ivory,clay)
      rear(0,-.79,1.483,1.061,3)
      row(-.797,.489,-.161,3,.364,.237,.482,-Q)
      bonnet(0,1.067,-.157,1.774,1.39,.534,roof,.998,.064)
      row(.797,.489,-.161,3,.364,.237,.482,Q)
      door(g,-.345,.103,.471,.335,.558,0,wood)
      porch(-.345,.467,.653,.355,.076,2)
      ribbon(.333,.442,.471,.632,.398,3)
      b(.009,.725,.523,1.557,.067,.191,auburn)
      b(-.313,1.031,.52,.634,.438,.117,clay)
      b(-.313,1.031,.581,.541,.351,.042,ivory)
      for(const s of sides)l(-.313+s*.264,1.18,.621,-.313,.979,.623,.032,auburn)
      c(.493,.263,.722,.143,.143,.439,roof)
      c(.493,.48,.722,.164,.161,.058,auburn)
      b(.493,.39,.863,.168,.061,.021,dark)
      b(.522,1.481,-.346,.18,.535,.198,clay)
      b(.522,1.778,-.346,.209,.077,.223,ivory)
      break
    }
    case 'kindergarten': {
      yard('#f6db98')
      const colors=[roof,brass,leaf,copper,berry]
      repeat(3,.852,(x,i)=>{
        const H=[.751,1.003,.811][i],col=colors[i]
        wall(x,-.166,.824,1.134,H,[cream,ivory,pale][i])
        rear(x,-.733,.705,.808,2)
        pediment(x,H,-.166,.806,.406,1.315,ivory,col)
        disc(x,H+.129,.506,.089,col)
        if(i!==1)row(x,.392,.406,2,.331,.274,.358,0,col,glass)
        else{
          door(g,x,.116,.406,.367,.556,0,roof,brass)
          porch(x,.409,.881,.37,.09)
          disc(x,.831,.42,.108,yellow)
        }
        for(const t of sides){
          const h=i===1?.884:.692
          c(x+.338*t,h*.5,.48,.074,.074,h,colors[i+1+t],8)
          c(x+.338*t,h+.086,.48,0,.079,.176,cream,8)
        }
      })
      for(const s of sides){
        row(1.264*s,.418,-.143,3,.331,.228,.294,Q*s)
        repeat(7,.118,(u,i)=>b(s*.927+u,.184,.861,.093,.241+.038*(i%2),.066,colors[i%5]))
        b(s*.927,.194,.824,.819,.041,.045,ivory)
      }
      break
    }
    case 'college': {
      yard()
      wall(0,-.495,3.558,1.37,1.643,clay)
      rear(0,-1.18,3.41,1.65,8,2)
      bonnet(0,1.643,-.495,3.686,1.491,.46,navy,3.13,.1)
      b(0,.844,-.495,3.609,.065,1.423,ivory)
      for(const s of sides){
        for(const y of [.153,.924]){
          repeat(2,.291,u=>arch(.825*s+u,y,.192,.252,.557))
          row(1.779*s,y+.287,-.491,4,.326,.205,.459,s*Q)
        }
        const x=1.452*s
        wall(x,.132,.779,.844,2.111,clay)
        for(const y of [.191,.822,1.459]){
          repeat(2,.282,t=>arch(x+t,y,.556,.221,.476))
          row(x+.39*s,y+.239,.137,2,.328,.219,.418,Q*s)
        }
        bonnet(x,2.113,.131,.917,.978,.746,navy,.052,.052)
        orb(x,2.954,.132,.074,brass)
        tree(g,x,.03,1.026,1.133,2)
        beds(s*.968,1.236,.508)
      }
      wall(0,.126,1.049,1.113,1.987,'#be5c44')
      pediment(0,1.98,.098,1.229,.608,1.377,ivory,navy)
      arch(0,.228,.687,.689,1.102,ivory,wood)
      row(0,1.601,.687,3,.264,.212,.396)
      disc(0,2.184,.788,.163,brass,6)
      disc(0,2.184,.802,.118,navy,6)
      flag(0,2.597,.231,.823,berry)
      porch(0,.694,1.231,.529,.201,4)
      break
    }
    case 'museum':
    case 'court': {
      const domed=id==='museum',z=domed?-.34:-.217,D=domed?1.569:1.213,F=z+D/2
      yard('#e3d8c4')
      wall(0,z,2.618,D,1.332,domed?'#e5b295':stone,ivory,terra)
      rear(0,z-D*.5,2.499,1.346,6)
      bonnet(0,1.332,z,2.736,D+.118,.298,domed?copper:slate,2.254,D-.345)
      b(0,.285,z,2.684,.122,D+.067,ivory)
      for(const s of sides){
        repeat(2,.309,t=>arch(t+.969*s,.395,F,.239,.716))
        repeat(4,D/4.32,t=>arch(s*1.311,.395,z+t,.24,.716,ivory,glass,s*Q))
        beds(1.089*s,F+.375,.539)
      }
      b(0,.707,F+.027,1.206,.941,.106,ivory)
      door(g,0,.245,F+.084,.454,.703,0,wood,stone)
      colonnade(0,.224,F+.248,1.334,.967,6,.068)
      b(0,.135,F+.182,1.558,.205,.451,ivory)
      b(0,1.214,F+.187,1.612,.155,.484,ivory)
      pediment(0,1.315,F+.081,1.74,.487,.824,domed?cream:terra,ivory)
      disc(0,1.49,F+.504,.119,brass,10)
      porch(0,F+.363,1.796,domed?.557:.212,.217,4)
      if(domed){
        c(0,1.73,z,.564,.637,.384,ivory,20)
        for(let i=0;i<16;i++)b(.567*Math.sin(i*Math.PI/8),1.767,z+.567*Math.cos(i*Math.PI/8),.084,.181,.041,glass,i*Math.PI/8)
        c(0,1.917,z,.666,.666,.09,brass,24)
        ball(g,0,1.944,z,.672,.566,.672,copper,1)
        c(0,2.524,z,.078,.16,.19,ivory,12)
        orb(0,2.682,z,.081,brass)
      }else{
        b(0,1.685,z,1.624,.11,.784,ivory)
        b(0,1.786,z,1.459,.087,.619,slate)
        flag(0,1.799,z,.952)
      }
      break
    }
    case 'gallery': {
      yard('#ced5cc')
      wall(-.571,-.123,1.529,1.367,.798,slate,snow)
      ribbon(-.571,.41,-.807,1.314,.441,5,2*Q)
      ribbon(.674,.558,-.843,1.066,.528,4,2*Q)
      ribbon(-1.336,.42,-.122,1.238,.516,5,-Q)
      ribbon(-.573,.414,.56,1.36,.562,6)
      b(-.529,1.127,-.146,1.643,.709,1.5,snow,-.079)
      b(-.529,1.479,-.146,1.462,.027,1.313,stone,-.079)
      repeat(4,.269,t=>b(t-.498,1.512,-.136,.163,.073,1.023,sky,-.079))
      wall(.674,-.396,1.214,.895,1.029,copper,snow)
      ribbon(1.282,.558,-.396,.756,.708,4,Q)
      ribbon(.707,.558,.052,.934,.708,5)
      b(.654,1.177,-.396,1.369,.352,1.063,snow)
      b(-.587,.789,.581,1.519,.064,.413,'#ef7954')
      c(.793,.113,.493,.403,.423,.157,ivory,10)
      ring(g,.746,.59,.503,.393,.087,roof,16,0,-.605,-.661)
      ring(g,.897,.887,.424,.311,.074,brass,16,0,.65,-.912)
      orb(.787,.877,.436,.119,navy)
      plant(-1.208,.771,.741)
      break
    }
    case 'theater': {
      yard('#efc49b')
      wall(0,-.219,2.559,1.16,1.436,'#dd7559')
      rear(0,-.799,2.465,1.397,6)
      bonnet(0,1.431,-.219,2.698,1.21,.561,berry,2.211,.417)
      for(const s of sides){
        const x=s*1.024
        c(x,.806,.343,.376,.376,1.505,cream)
        for(let i=-1;i<=2;i++){
          let a=i*.684*s
          arch(x+.368*Math.sin(a),.453,.343+.368*Math.cos(a),.214,.767,ivory,berry,a)
        }
        c(x,1.428,.343,.423,.421,.102,ivory)
        c(x,1.569,.343,.319,.449,.224,berry,12)
        c(x,1.816,.343,.08,.329,.284,auburn)
        orb(x,2.027,.343,.082,brass)
        row(1.279*s,.744,-.391,2,.397,.241,.526,s*Q)
      }
      repeat(3,.358,t=>arch(t,.107,.367,.326,.523,ivory,wood))
      b(0,.742,.509,1.426,.08,.542,brass)
      b(0,.803,.509,1.372,.084,.498,berry)
      repeat(11,.123,t=>orb(t,.801,.779,.033,ivory))
      colonnade(0,.841,.492,1.169,.584,6,.044)
      b(0,1.429,.468,1.465,.163,.281,ivory)
      pediment(0,1.542,.102,1.476,.459,1.104,cream,brass)
      disc(0,1.703,.679,.128,berry)
      path(g,0,.697,.531,.57,berry,.047)
      break
    }
    case 'cinema': {
      yard()
      wall(0,-.166,1.653,1.298,1.305,'#378e9e',ivory)
      rear(0,-.815,1.481,1.221,4)
      ribbon(0,.416,.489,1.158,.483,5)
      for(const t of sides){
        b(.704*t,.833,.476,.148,1.41,.15,brass)
        b(.716*t,.854,.537,.052,1.478,.059,ivory)
        repeat(3,.369,(z,i)=>{
          b(.839*t,.712,z-.132,.052,.616,.29,ivory)
          b(.864*t,.709,z-.132,.043,.561,.233,[berry,navy,brass][i])
          orb(.887*t,.741,z-.123,.089,ivory)
        })
      }
      for(let i=0;i<3;i++)b(0,1.385+i*.143,.404,1.313-i*.239,.181,.257,i%2?brass:aqua)
      b(0,1.463,.535,.537,1.103,.161,berry)
      for(const s of sides)b(.203*s,1.461,.628,.036,1.033,.026,brass)
      disc(0,1.513,.64,.153,yellow,5)
      disc(0,1.513,.66,.072,ivory,5)
      b(0,.771,.628,1.756,.25,.594,roof)
      b(0,.771,.881,1.736,.14,.124,ivory)
      for(const s of sides)repeat(15,.108,t=>orb(t,.77+s*.106,.933,.028,yellow))
      path(g,0,.654,.841,.596,berry,.047)
      break
    }
    case 'music': {
      yard()
      wall(0,-.166,1.61,1.27,1.218,'#d99ab9',ivory,berry)
      rear(0,-.801,1.494,1.238,4)
      pediment(0,1.223,-.161,1.782,.592,1.458,'#f4dba1',berry)
      for(const t of sides){
        repeat(3,.351,v=>arch(.806*t,.299,v-.173,.293,.663,ivory,navy,t*Q))
        arch(.534*t,.243,.477,.291,.638)
        bush(g,t*.654,0,.725,.165)
      }
      arch(0,.114,.477,.428,.629,ivory,wood)
      porch(0,.481,.716,.377,.093)
      // Stylized piano lintel and a pair of eighth notes.
      repeat(13,.11,x=>b(x,.993,.523,.102,.243,.085,snow))
      repeat(12,.11,(x,i)=>{if(![2,6,9].includes(i))b(x,1.046,.582,.053,.137,.065,black)})
      for(const t of sides){
        ball(g,.127*t-.047,1.349+t*.042,.616,.093,.069,.032,navy)
        b(.127*t+.011,1.489+t*.042,.608,.043,.31,.037,navy)
      }
      l(-.134,1.582,.606,.154,1.668,.606,.067,navy)
      break
    }
    case 'station': {
      yard('#dec6a4')
      // Sleeper ties, rails and capped glass concourse.
      repeat(2,.548,z=>{
        repeat(17,.229,x=>b(x,.053,z-.897,.084,.04,.439,wood))
        for(const s of sides)b(0,.092,z-.897+s*.143,3.976,.043,.047,slate)
      })
      repeat(7,.486,x=>{
        for(const s of sides)c(x,.57,-.909+s*.483,.033,.043,1.078,aqua,8)
      })
      for(let i=0;i<12;i++){
        const a=Q*((i+.5)/6-1)
        b(0,1.075+.526*Math.cos(a),-.906+.526*Math.sin(a),3.651,.036,.144,sky,0,a)
      }
      rear(0,-.395,3.364,1.021,8)
      repeat(9,.441,x=>{
        for(let i=0;i<12;i++){
          const a=Q*((i+.5)/6-1)
          b(x,1.074+.542*Math.cos(a),-.906+.542*Math.sin(a),.069,.052,.154,copper,0,a)
        }
      })
      for(const s of sides)b(0,1.09,-.906+s*.511,3.712,.072,.072,ivory)
      wall(0,.097,3.513,.983,1.055,clay)
      bonnet(0,1.056,.093,3.681,1.09,.343,copper,3.071,.132)
      for(const s of sides){
        repeat(3,.363,t=>arch(1.166*s+t,.177,.592,.294,.651))
        arch(1.761*s,.197,.106,.423,.638,ivory,glass,s*Q)
        b(1.183*s,.917,.823,1.258,.1,.557,leaf)
        for(const t of sides)c(1.182*s+t*.506,.469,1.043,.024,.031,.886,aqua)
        beds(1.497*s,1.261,.691)
      }
      wall(0,.218,1.19,1.036,1.668,cream)
      pediment(0,1.667,.186,1.319,.491,1.243,ivory,copper)
      clock(0,1.596,.809,.288)
      repeat(3,.321,t=>arch(t,.097,.737,.277,.868))
      b(0,1.077,.791,1.346,.093,.438,ivory)
      porch(0,.749,1.354,.452,.063,2)
      break
    }
    case 'bus': {
      yard('#bcc6c5')
      b(0,.053,.501,2.868,.038,.849,slate)
      repeat(9,.293,x=>b(x,.078,.863,.163,.02,.032,ivory))
      wall(-.806,-.441,.958,.801,.746,ivory,copper)
      rear(-.806,-.842,.889,.751,2)
      ribbon(.531,.428,-.76,1.668,.559,6,2*Q)
      ribbon(-.814,.392,-.036,.789,.433,4)
      b(.024,.843,-.399,2.751,.161,1.048,brass)
      b(.024,.937,-.399,2.634,.038,.941,ivory)
      ribbon(.53,.449,-.749,1.671,.637,6)
      for(const x of [-.212,1.161]){
        c(x,.423,-.165,.037,.047,.781,copper,8)
        l(x,.431,-.169,x,.846,.083,.049,copper)
      }
      b(.492,.219,-.489,1.077,.085,.249,clay)
      for(const t of sides)b(.492+.42*t,.135,-.487,.069,.221,.236,wood)
      c(-1.139,.425,.249,.019,.029,.817,navy)
      disc(-1.139,.834,.249,.157,roof)
      disc(-1.139,.835,.264,.103,ivory)
      // Miniature single deck city bus parked in front.
      b(.269,.377,.459,1.368,.439,.458,brass)
      b(.269,.599,.459,1.363,.072,.457,ivory)
      b(.269,.466,.461,1.396,.206,.422,glass)
      repeat(6,.215,x=>b(x+.261,.465,.46,.167,.191,.484,glass))
      b(.143,.671,.459,.473,.094,.329,stone)
      for(const t of sides){
        for(const s of sides){
          c(.279+t*.486,.199,.459+.228*s,.123,.123,.079,black,12,Q)
          disc(.279+t*.486,.199,.459+.269*s,.059,stone)
        }
        b(.96,.271,.459+.146*t,.021,.083,.081,ivory)
      }
      break
    }
    case 'bank': {
      yard('#cdc7bc')
      wall(0,-.178,1.643,1.236,1.527,stone,ivory)
      rear(0,-.796,1.54,1.528,4)
      b(0,1.587,-.178,1.753,.086,1.347,navy)
      b(0,1.702,-.185,1.459,.166,.994,ivory)
      b(0,1.814,-.185,1.292,.068,.841,navy)
      for(const s of sides){
        row(.824*s,.885,-.143,3,.354,.247,.784,s*Q,ivory,navy)
        b(.677*s,.751,.485,.165,1.398,.184,ivory)
        arch(.432*s,.36,.442,.228,.616)
      }
      porch(0,.447,1.326,.487,.243,4)
      door(g,0,.28,.457,.411,.653,0,navy)
      b(0,1.1,.512,1.743,.092,.438,ivory)
      disc(0,1.47,.463,.323,navy)
      disc(0,1.47,.512,.259,brass)
      disc(0,1.47,.531,.213,yellow)
      b(0,1.47,.558,.149,.149,.038,brass,0,0,.785)
      break
    }
    case 'bath': {
      yard()
      wall(-.298,-.21,1.944,1.202,.731,cream,wood)
      rear(-.298,-.811,1.773,.724,4)
      bonnet(-.298,.733,-.21,2.187,1.382,.381,slate,1.354,.081)
      for(const s of sides){
        row(-.298+s*.651,.411,.392,2,.239,.208,.358,0,wood,ivory)
        b(-.298+.813*s,.45,.413,.052,.668,.087,wood)
        row(-.298+s*.973,.416,-.184,3,.342,.23,.352,Q*s,wood,ivory)
        c(-.298+s*.322,.332,.749,.034,.044,.637,wood,8)
      }
      door(g,-.298,.129,.395,.442,.471,0,wood)
      porch(-.298,.422,.902,.426,.108)
      pediment(-.298,.661,.504,.973,.37,.771,ivory,slate)
      repeat(3,.189,t=>b(-.298+t,.474,.757,.168,.301,.034,copper))
      disc(-.298,.841,.894,.092,roof)
      c(1.052,.899,-.449,.124,.261,1.754,clay,14)
      c(1.052,1.775,-.449,.173,.173,.111,terra)
      c(1.052,1.832,-.449,.111,.111,.037,navy)
      c(.959,.182,.477,.427,.408,.308,wood,12)
      c(.959,.341,.477,.362,.362,.029,sky,12)
      ring(g,.959,.242,.477,.416,.032,navy,12,Q)
      break
    }
    case 'pool': {
      yard('#efd5a4')
      wall(0,-.968,2.593,.769,.726,ivory,copper)
      ribbon(0,.395,-1.353,2.373,.292,9,2*Q)
      ribbon(0,.374,-.581,2.38,.572,10)
      b(0,.782,-.949,2.776,.112,.958,aqua,0,.13)
      b(0,.107,.448,2.266,.168,1.511,snow)
      b(0,.191,.448,2.12,.047,1.377,'#22c5db')
      repeat(3,.332,(z,i)=>{
        b(0,.233,.448+z,2.053,.028,.026,pale)
        repeat(8,.253,x=>b(x,.239,.448+z,.126,.037,.033,i===1?brass:roof))
      })
      repeat(4,.332,t=>{
        b(-1.126,.224,.448+t,.081,.239,.083,slate)
        b(-1.11,.352,.448+t,.216,.052,.189,ivory)
      })
      // Diving platform with ladder and a tall lifeguard chair.
      for(const s of sides){
        l(1.302,.056,-.069+s*.102,1.268,.716,-.069+s*.102,.036,snow)
        l(1.225,.043,-.069+s*.102,1.181,.691,-.069+s*.102,.029,snow)
        ring(g,.87*s,.239,1.042,.107,.036,s>0?roof:brass,12,Q)
      }
      b(1.137,.693,-.066,.607,.056,.226,brass)
      plant(-1.221,-.368,.755)
      plant(1.219,1.214,.977)
      break
    }
    case 'gym': {
      yard()
      wall(0,-.207,2.61,1.221,1.099,stone,copper)
      ribbon(0,.617,-.825,2.39,.448,9,2*Q)
      // Segmented clear span barrel vault with a raised centre skylight.
      for(let i=-6;i<=6;i++){
        const a=.144*i
        const x=1.61*Math.sin(a),y=.163+1.61*Math.cos(a)
        b(x,y,-.211,.237,.072,1.396,Math.abs(i)<2?sky:ivory,0,0,-a)
        b(x,(y+.94)/2,-.209,.237*Math.cos(a),y-.938,1.231,Math.abs(i)<5?copper:stone)
        for(const s of sides)b(x,y,-.211+s*.701,.241,.091,.056,slate,0,0,-a)
      }
      for(const t of sides){
        ribbon(1.309*t,.626,-.21,1,.351,5,t*Q)
        ribbon(.871*t,.648,.408,.638,.326,3)
        beds(t*1.051,.714,.561)
      }
      b(0,.592,.461,1.115,1.124,.183,roof)
      ribbon(0,.42,.555,.883,.628,4)
      b(0,.822,.671,1.216,.081,.437,ivory)
      porch(0,.55,1.121,.363,.084)
      disc(0,1.302,.432,.249,brass)
      ring(g,0,1.302,.458,.238,.021,wood,18)
      b(0,1.302,.458,.038,.465,.034,wood)
      b(0,1.302,.458,.465,.038,.034,wood)
      break
    }
    case 'waterworks': {
      yard('#d2d3b4')
      for(const s of sides)for(const t of sides){
        l(.418+.397*s,.044,-.152+.416*t,.418+.252*s,1.239,-.152+.254*t,.073,navy)
        l(.418+.34*s,.152,-.152+.383*t,.418-.261*s,1.136,-.152+.258*t,.044,slate)
      }
      c(.418,1.284,-.152,.518,.387,.23,slate)
      c(.418,1.685,-.152,.508,.508,.638,sky)
      for(const y of [1.418,1.695,1.948])c(.418,y,-.152,.532,.532,.061,ivory)
      c(.418,2.143,-.152,.049,.575,.296,roof)
      orb(.418,2.324,-.152,.064,brass)
      wall(-.454,-.156,.813,1.306,.882,'#8cd4c8')
      rear(-.454,-.809,.734,.879,2)
      pediment(-.454,.878,-.156,.969,.402,1.486,cream,copper)
      door(g,-.454,.125,.501,.389,.571,0,navy)
      porch(-.454,.512,.736,.33,.096)
      row(-.861,.437,-.143,3,.373,.262,.331,-Q)
      for(const s of sides){
        c(.418+s*.17,.211,.586,.083,.082,.341,copper)
        c(.418+s*.17,.422,.284,.081,.081,.639,copper,12,Q)
        orb(.418+s*.17,.408,.586,.096,copper)
      }
      break
    }
    case 'recycle': {
      yard('#b8c1b7')
      wall(-.357,-.188,1.984,1.318,.961,'#a5c986',leaf)
      rear(-.357,-.847,1.887,.973,5)
      rear(.991,-.852,.647,1.342,2,2)
      row(-1.35,.479,-.18,3,.365,.231,.329,-Q)
      repeat(3,.639,(t,i)=>{
        const x=t-.357
        b(x,1.056,-.188,.617,.266,1.315,ivory)
        b(x,1.242,-.188,.701,.066,1.465,'#38936b',0,0,.299)
        b(x,.512,.478,.542,.797,.062,glass)
        for(let j=0;j<5;j++)b(x,.799-j*.08,.516,.497,.066,.025,stone)
        b(x,.239,.64,.379,.395,.398,[brass,copper,leaf][i])
        b(x,.464,.639,.428,.082,.451,slate)
        b(x,.309,.848,.171,.095,.03,ivory)
      })
      wall(.991,-.296,.704,1.111,1.359,cream)
      b(.991,1.372,-.296,.841,.096,1.233,leaf)
      door(g,.991,.124,.26,.332,.538,0,leaf)
      porch(.991,.272,.758,.336,.111)
      row(1.344,.938,-.292,3,.317,.222,.354,Q)
      row(1.344,.411,-.292,3,.317,.222,.354,Q)
      disc(.991,1.005,.283,.252,ivory)
      for(let i=0;i<3;i++){
        const a=i*Math.PI*2/3
        b(.991+.117*Math.sin(a),1.005+.117*Math.cos(a),.311,.208,.063,.042,leaf,0,0,-a-.21)
      }
      break
    }
    case 'power': {
      yard('#cbd1c5')
      wall(-.927,-.193,.776,1.234,.938,ivory,brass)
      rear(-.927,-.81,.687,.968,2)
      door(g,-.929,.12,.426,.313,.502,0,slate)
      porch(-.927,.458,.685,.361,.104)
      row(-1.315,.508,-.161,3,.321,.21,.346,-Q)
      for(const t of sides)c(-.928+t*.194,1.163,-.121,.126,.144,.475,slate)
      for(let i=0;i<4;i++)for(const t of sides)c(-.928+t*.194,1.081+i*.082,-.121,.154,.154,.034,sky)
      disc(-.928,.885,.455,.207,navy)
      l(-.881,1.039,.484,-1.009,.859,.484,.058,brass)
      l(-1.005,.863,.484,-.838,.908,.484,.055,brass)
      l(-.846,.929,.484,-.968,.738,.484,.063,brass)
      repeat(3,.588,x=>repeat(2,.827,z=>{
        c(.467+x,.318,z,.043,.065,.546,slate,8)
        const u=group(g,.467+x,.563,z,0,.412)
        box(u,0,0,0,.568,.081,.862,ivory)
        repeat(2,.266,tx=>repeat(3,.274,tz=>box(u,tx,.041,tz,.251,.024,.261,'#3463a7')))
      }))
      break
    }
    case 'radio': {
      yard('#d0ceb8')
      wall(-.412,-.098,.867,1.327,.846,cream,roof)
      rear(-.412,-.762,.814,.855,2)
      door(g,-.412,.125,.567,.313,.524,0,aqua)
      porch(-.412,.568,.753,.335,.094)
      row(-.846,.439,-.092,3,.331,.247,.33,-Q)
      c(-.408,1.066,-.177,.055,.061,.382,navy)
      c(-.408,1.29,-.177,.408,.103,.229,ivory,14,.77,.24)
      c(-.45,1.436,-.034,.026,.026,.566,navy,7,.77,.24)
      orb(-.509,1.629,.152,.086,roof)
      for(let i=0;i<5;i++){
        let y=.097+.418*i,r=.369-.058*i,rs=r-.058,col=i%2?ivory:roof
        b(.469,y,-.062,r*2+.053,.053,r*2+.053,col)
        for(const t of sides)for(const s of sides){
          l(.469+r*t,y,-.062+r*s,.469+rs*t,y+.418,-.062+rs*s,.051,col)
          l(.469+r*t,y,-.062+r*s,.469-rs*t,y+.418,-.062+rs*s,.032,col)
        }
      }
      c(.469,2.401,-.062,.052,.117,.516,ivory,8)
      c(.469,2.847,-.062,.013,.042,.498,navy,8)
      orb(.469,3.126,-.062,.068,roof)
      beds(.446,.742,.674)
      break
    }
  }
}
