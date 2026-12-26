// Draw in a 3-unit square with the street at +Z. Uniform scale preserves rotating parts.
import {bulb} from '../kit.js'
import {b,c,G,rad,ring,disc,bead,spin,motion,circle,line,H,S,ink,
 milk,light,gold,glass,flower,bush} from '../atelier.js'
export * from '../atelier.js'
export const navy='#202b48',metal='#95afbe',cream='#fff0c9',warm='#fff09d',ice='#acfff3',aqua='#25b9d4'
export function collection(theme,ground,paving,trim){
 const list=[]
 function add(id,name,size,build){
  list.push({id:'link_'+theme+'_'+id,theme,name,w:size,d:size,build(root){
   const s=size/3
   b(root,0,.023,0,size-.036,.049,size-.036,trim)
   b(root,0,.053,0,size-.055,.024,size-.055,ground)
   const g=G(root,0,.065,0)
   g.scale.setScalar(s)
   for(const side of S){
    b(g,side*1.417,.008,0,.028,.016,2.84,paving)
    b(g,0,.008,side*1.417,2.84,.016,.028,paving)
    for(const k of S)b(g,side*1.395,.018,k*1.395,.085,.028,.085,trim,H/2)
    const x=side*1.19
    // Street-level details: planter beds, stone garden walls, and recessed utility strips.
    if(theme==='wild'){
     for(const k of S){
      b(g,side*1.298,.046,k*.73,.15,.092,.574,trim)
      line(4,.128,(u,i)=>flower(g,side*1.298,.089,k*.73+u,i%2?'#f58099':warm,.074))
     }
    }else if(theme==='ki'){
     b(g,side*1.327,.081,-.329,.089,.16,1.885,trim)
     b(g,side*1.327,.166,-.329,.114,.055,1.916,ink)
     line(4,.614,u=>{
      b(g,side*1.327,.13,u-.329,.125,.264,.128,trim)
      b(g,side*1.327,.271,u-.329,.147,.059,.146,paving)
     })
    }else{
     b(g,side*1.334,.011,0,.087,.021,2.391,trim)
     line(4,.586,u=>{
      b(g,side*1.334,.024,u,.044,.014,.297,theme==='hero'?light:warm)
      line(4,.038,d=>b(g,side*1.334,.024,u+d+.293,.083,.016,.017,metal))
     })
    }
    if(theme==='wild'||theme==='ki'){
     bush(g,x,.01,1.18,.168)
     flower(g,x-.145*side,.014,1.22,theme==='wild'?'#ff688d':'#ffae28',.085)
    }else{
     b(g,side*.95,.015,1.28,.67,.03,.12,trim)
     line(5,.1,u=>b(g,side*.95+u,.035,1.28,.045,.012,.092,paving,-.35))
    }
    const post=G(g,side*.536,0,1.255)
    rad(post,0,0,0,.075,.085,trim,8)
    rad(post,0,.084,0,.046,.165,ink,8)
    bulb(rad(post,0,.235,0,.061,.084,theme==='hero'?light:warm,8),theme==='hero'?'#87e8ff':'#ffe197',.48,1.26,.21)
    rad(post,0,.319,0,.071,.026,trim,8)
   }
   for(let j=0;j<6;j++)b(g,0,.011,1.33-j*.169,.83,.021,.154,paving)
   build(G(g,0,.021,-.065))
  }})
 }
 return [list,add]
}
export function orbit(g,x,y,z,r,col,tilt=.48){
 const t=spin(G(g,x,y,z),'y',.68)
 const h=G(t,0,0,0,0,H+tilt)
 ring(h,0,0,0,r,.023,col,48)
 for(const s of S)bead(h,s*r,0,0,r*.105,s<0?light:gold)
}
export function shard(g,x,y,z,r,h,col,angle=0){
 const t=G(g,x,y,z,0,0,angle)
 c(t,0,h*.19,0,r,.01,h*.38,col,6)
 c(t,0,h*.605,0,r*.79,r,h*.45,col,6)
 c(t,0,h*.915,0,0,r*.79,h*.17,ice,6)
}
export function gem(g,x,y,z,r,col){
 const t=motion(G(g,x,y,z),'float',1.7,.066)
 shard(t,0,-r,0,r*.68,2*r,col)
 orbit(g,x,y,z,r*1.23,gold)
}
// Curved ribbon windows with separate metal reveals, spandrels and lit bays.
export function rotunda(g,x,y,z,r,h,wall,trim=milk,n=16,pane=aqua){
 const t=G(g,x,y,z)
 rad(t,0,0,0,r,h,wall,2*n)
 rad(t,0,h*.29,0,r+.013,h*.52,pane,2*n)
 for(const v of [.03,.83])rad(t,0,h*v,0,r+.045,.058,trim,2*n)
 circle(n,r+.014,(u,v,q,i)=>{
  b(t,u,h*.56,v,.035,h*.57,.036,trim,q)
  if(i%3===1){
   const p=G(t,u,0,v,q)
   b(p,r*2.3/n,h*.648,0,r*3/n,.038,.023,light)
  }
 })
 return y+h
}
export function portal(g,x,y,z,w,col,frame=milk){
 const t=G(g,x,y,z)
 b(t,0,.288,0,w,.576,.15,frame)
 for(const s of S){
  b(t,s*w*.208,.249,.081,w*.39,.484,.028,glass)
  b(t,s*w*.208,.383,.101,w*.39,.037,.016,light)
  b(t,s*.044,.226,.115,.018,.105,.026,gold)
 }
 b(t,0,.56,.06,w+.18,.075,.27,col)
 b(t,0,.53,.198,w+.12,.028,.014,warm)
 b(t,0,.018,.16,w+.135,.036,.24,frame)
}
export function mast(g,x,y,z,h,col=ink){
 c(g,x,y+h*.48,z,.014,.045,h*.96,col,10)
 for(const k of [.18,.29,.75])rad(g,x,y+h*k,z,.054,.035,metal,10)
 bead(g,x,y+h,z,.041,warm)
}
export function fan(g,x,y,z,r,col,vertical=false){
 const base=G(g,x,y,z,0,vertical?0:-H)
 disc(base,0,0,0,r,navy,.09)
 ring(base,0,0,.046,r,.031,col,36)
 const wheel=spin(G(base,0,0,.068),'z',1.45)
 circle(9,0,(u,v,q)=>{
  const t=G(wheel,0,0,0,0,0,q)
  b(t,.025,r*.51,0,r*.195,r*.73,.028,metal,0,.06,.24)
 })
 disc(base,0,0,.092,r*.24,col)
}
export function archway(g,x,y,z,r,col,edge=gold){
 const t=G(g,x,y,z)
 ring(t,0,0,0,r,.104,col,48)
 ring(t,0,0,.091,r,.023,edge,48)
 circle(16,r,(u,v,q)=>b(t,u,v,0,.067,.242,.215,edge,0,0,-q))
}
