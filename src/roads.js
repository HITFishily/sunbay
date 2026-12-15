import {box,cyl,group} from './kit.js'
const H=Math.PI/2, sides=[-1,1]
function road(g,mask,k){
 const bridge=!!(mask&16),conn=mask&15,flags=conn||5,stone=k===1,wood=k===2
 const design=styles[k-3]
 const sidewalk=design?design.edge:bridge?'#e8bd86':stone?'#cba587':'#e8dcc2',tar=design?design.surface:wood?'#cf915b':stone?'#f4dab1':'#84899a'
 box(g,0,.004,0,1,.042,1,sidewalk)
 if(bridge)box(g,0,-.057,0,.98,.144,.98,'#99775d')
 const wide=design?design.width:wood?.59:.724
 box(g,0,.028,0,wide,.012,wide,tar)
 if(!design&&!stone&&!wood&&(flags===5||flags===10))box(g,0,.036,0,flags===10?.269:.028,.01,flags===10?.028:.269,'#fff6cf')
 const junc=[7,11,13,14,15].includes(conn)
 for(let i=0;i<4;i++){
  const a=group(g,0,0,0,H*i)
  if(flags&(1<<i)){
   box(a,0,.028,.25+wide/4,wide,.012,.5001-wide/2,tar)
   if(design)design.end(a,junc)
   else if(junc&&!stone&&!wood){
    for(let j=-2;j<=2;j++)box(a,j*.127,.036,.37,.071,.01,.18,'#fff9df')
   }else if(!stone&&!wood)box(a,0,.036,.44,.028,.009,.12,'#fff6d2')
   if(!design&&!stone&&!wood)for(let s of [-1,1])box(a,s*.324,.036,.415,.014,.007,.17,'#fff8e9')
  }else{
   if(design)design.side(a)
   else if(!wood){
    box(a,0,.038,.385,.764,.03,.043,stone?'#d8966e':'#fff1dc')
    box(a,0,.035,.455,.764,.022,.09,sidewalk)
    if(!stone)box(a,0,.035,.324,.665,.007,.014,'#fff8e9')
   }
   if(bridge){
    for(let x of [-.433,0,.433]){
     box(a,x,.019,.428,.093,.51,.094,'#8d5535')
     box(a,x,.277,.428,.12,.056,.12,'#ffcf85')
    }
    for(let h of [.108,.216])box(a,0,h,.428,1,.048,.056,'#f4a956')
   }
  }
 }
 if(design)design.center(g,flags)
 if(stone)for(let i=-2;i<=2;i++)box(g,0,.035,i*.155,.704,.005,.011,'#d5b896')
 if(wood)for(let i=-2;i<=2;i++)box(g,flags===10?i*.15:0,.036,flags===10?0:i*.15,.57,.006,.012,'#995030',flags===10?H:0)
}
const stripe=(g,x,z,w,d,color,angle=0)=>box(g,x,.037,z,w,.005,d,color,angle)
function curb(g,width,pale,shadow){
 box(g,0,.035,.425,.999,.022,.15,shadow)
 for(let j=-2;j<=2;j++)box(g,j*.2,.047,.43,.193,.014,.135,pale)
 box(g,0,.034,width/2+.012,width+.04,.035,.03,pale)
}
function glow(g,x,z,w,d,col){
 const m=box(g,x,.056,z,w,.006,d,col)
 m.userData.inlay=true
}
function motif(g,x,z,r,col){
 return box(g,x,.042,z,r,.009,r,col,Math.PI/4)
}
// Each approach is drawn in its local frame to carry the design through turns.
const styles=[
 {id:'avenue',name:'金线大道',drive:true,width:.80,edge:'#c2c4c6',surface:'#435368',
  end(g,crossing){
   if(crossing){
    for(let j=-3;j<=3;j++)stripe(g,j*.104,.382,.061,.153,'#fff9e6')
   }else for(let s of sides)stripe(g,s*.035,.444,.026,.113,'#ffc436')
   for(let s of sides)stripe(g,s*.361,.448,.018,.104,'#fffdf6')
  },
  side(g){
   box(g,0,.035,.447,1,.024,.094,'#d6e1db')
   stripe(g,0,.364,.719,.019,'#fffdf6')
   for(let x of [-.41,0,.41])glow(g,x,.45,.059,.038,'#ffe8a6')
  },
  center(g,mask){
   if(mask===5||mask===10){
    const t=group(g,0,0,0,mask===10?H:0)
    for(let s of sides)stripe(t,s*.035,0,.026,.785,'#ffc436')
   }
  }},
 {id:'brickwalk',name:'赤陶砖道',width:.736,edge:'#e3b580',surface:'#9c5645',
  end(g){
   for(let j=-2;j<=2;j++)box(g,j*.145,.038,.432,.135,.009,.13,j%2?'#df7049':'#ef9267')
  },
  side(g){curb(g,.738,'#ffda9f','#ab6d49')},
  center(g,mask){
   const t=group(g,0,0,0,mask===10?H:0)
   for(let i=-3;i<=3;i++){
    const n=i%2===0?3:4
    for(let j=0;j<n;j++){
     const u=Math.max(-.364,(j-n*.5)*.244),v=Math.min(.364,(j+1-n*.5)*.244)
     box(t,(u+v)/2,.038,i*.104,v-u-.01,.009,.095,['#eb8156','#e16d48','#d5593d','#f19363'][(j*3+i+6)%4])
    }
   }
  }},
 {id:'mosaic',name:'青石花街',width:.744,edge:'#7499a2',surface:'#5a7982',
  end(g){for(let i=-1;i<=1;i++)box(g,i*.245,.037,.436,.231,.008,.11,'#c1d7cd')},
  side(g){
   curb(g,.742,'#a9c2bb','#56797d')
   for(let j=-2;j<=2;j++)motif(g,j*.2,.427,.061,'#487381').position.y=.057
  },
  center(g){
   for(let j of [-1,0,1])for(let i of [-1,0,1])
    box(g,i*.245,.037,j*.245,.234,.009,.234,(i+j)%2?'#c6ded5':'#95b5b4')
   motif(g,0,0,.388,'#f9edca')
   for(let s of sides){
    for(let v of sides)motif(g,s*.085,v*.085,.099,'#277d88').position.y=.049
   }
   motif(g,0,0,.085,'#e5aa48').position.y=.051
  }},
 {id:'starlane',name:'星光步道',width:.716,edge:'#39537b',surface:'#566692',
  end(g){
   stripe(g,0,.457,.698,.073,'#687f9f')
   for(let s of sides)glow(g,s*.308,.43,.027,.133,'#9bfff1')
  },
  side(g){
   box(g,0,.038,.424,.991,.024,.13,'#394770')
   glow(g,0,.336,.66,.029,'#9bfff1')
   for(let j=-1;j<=1;j++)glow(g,j*.304,.431,.071,.034,'#ffde8f')
  },
  center(g){
   for(let j=-2;j<=2;j++)stripe(g,0,j*.131,.608,.011,'#40517d')
   cyl(g,0,.043,0,.193,.193,.008,'#304574',12)
   for(let i=0;i<4;i++){
    const t=group(g,0,0,0,i*H)
    glow(t,0,.103,.044,.15,'#ffe79a')
    glow(t,0,.231,.026,.029,'#aefcff')
   }
   const m=motif(g,0,0,.112,'#fff8cc')
   m.userData.inlay=true;m.position.y=.055
  }}
]
export const roads=[{id:'street',name:'柏油公路',drive:true},{id:'lane',name:'石板街'},{id:'deck',name:'木栈道'},...styles]
 .map(({id,name,drive},k)=>({id,name,w:1,d:1,drive:!!drive,fresh:k>2,build:(g,mask=5)=>road(g,mask,k)}))
