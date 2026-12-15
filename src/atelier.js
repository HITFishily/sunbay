// A second set of architectural parts, shared by the four new collections.
// Everything is in town grid units. The visitor approaches from positive Z.
import {bulb,box as b,cyl as c,ball as a,group as G,hip,roof,beam as bar,pane,door,tree,bush,flower,ring,spin} from './kit.js'
export {b,c,a,G,hip,roof,bar,pane,door,tree,bush,flower,ring,spin}
export const P=Math.PI,H=P/2,S=[-1,1],sin=Math.sin,cos=Math.cos
export const milk='#fffae6',sand='#f8ce93',snow='#fffdf9',ink='#253c5a',slate='#476689',bay='#197a9b',blue='#2671c3',lake='#38bcd5',glass='#417c93',light='#79f4fc',red='#cf3549',tomato='#f75a35',peach='#ffb08c',pink='#f67594',lemon='#ffdf64',gold='#ffac29',copper='#c97138',oak='#995434',wood='#683c34',mint='#92dec4',jade='#128889',pine='#206560',leaf='#78b943',lilac='#ac97e3',violet='#664899',brick='#c3573e'
export const line=(n,step,f)=>{for(let i=0;i<n;i++)f((i-(n-1)*.5)*step,i)}
export const circle=(n,r,f,start=0)=>{for(let i=0;i<n;i++){const q=start+i*2*P/n;f(r*sin(q),r*cos(q),q,i)}}
export const rad=(g,x,y,z,r,h,col,n=20)=>c(g,x,y+h/2,z,r,r,h,col,n)
export const bead=(g,x,y,z,r,col)=>a(g,x,y,z,r,r,r,col)
export const disc=(g,x,y,z,r,col,h=.045)=>c(g,x,y,z,r,r,h,col,24,H)
export function motion(g,kind,speed,amount,phase=0){
 g.userData.spin={kind,speed,amount,phase}
 return g
}
export function lot(store,id,name,w,d,ground,fn,secret){
 store.push({id:'bay_'+id,name,w,d,fresh:true,secret,build(root){
  const slab=ground||'#edce9e'
  b(root,0,.018,0,w-.034,.04,d-.034,ground?'#bf956f':'#a46545')
  b(root,0,.042,0,w-.055,.033,d-.055,slab)
  const g=G(root,0,.058,0)
  fn(g,w,d)
 }})
}
export const lawn='#a4ce60',stone='#ead6b0',pier='#d6945f',tile='#f7e2ca',plaza='#b9c9d1'
export function entry(g,x,z,w=.48,n=3,col=tile){
 for(let i=0;i<n;i++)b(g,x,.012+i*.006,z-i*.112,w,.024+i*.012,.101,col)
}
export function pot(g,x,y,z,r=.11,col=pink){
 c(g,x,y+r*.55,z,r,r*.74,r*1.1,copper,9)
 rad(g,x,y+r*.87,z,r*1.08,r*.27,sand,9)
 bush(g,x,y+1.07*r,z,r*1.18)
 flower(g,x,y+r*2,z,col,r*.65)
}
export function border(g,w,d,style=0){
 const dx=w/2-.23,dz=d/2-.20
 for(const s of S){
  if(style===1)pot(g,s*dx,0,dz,.106,s>0?red:lemon)
  else{
   bush(g,s*dx,0,dz,.16)
   flower(g,s*(dx-.18),.013,dz,s>0?red:lemon,.074)
  }
  if(style===0)tree(g,s*dx,0,-d/2+.23,.84,2)
 }
}
export function lamp(g,x,y,z,r=.86){
 const p=G(g,x,y,z);p.scale.setScalar(r)
 rad(p,0,0,0,.082,.115,ink,8);rad(p,0,.09,0,.033,.64,pine,8)
 bulb(c(p,0,.8,0,.114,.073,.205,'#fff193',6),'#ffd587',.65,1.72,.34)
 c(p,0,.955,0,.02,.142,.117,ink,6)
 bead(p,0,1.03,0,.032,gold)
}
export function rail(g,x,y,z,w,col=milk,yaw=0,h=.19){
 const t=G(g,x,y,z,yaw)
 for(const v of [.032,h])b(t,0,v,0,w,.031,.041,col)
 const n=Math.ceil(w/.14)
 line(n+1,w/n,u=>b(t,u,h/2,0,.023,h,.026,col))
}
export function canopy(g,x,y,z,w,col=red,depth=.28,n=9){
 line(n,w/n,(u,i)=>{
  const k=i%2?milk:col
  b(g,x+u,y,z+depth*.45,w/n+.001,.047,depth,k,0,.29)
  b(g,x+u,y-depth*.16-.036,z+depth*.9,w/n,.095,.045,k)
  c(g,x+u,y-depth*.16-.081,z+depth*.9,w/n*.498,w/n*.498,.046,k,10,H)
 })
}
export function roundel(g,x,y,z,r=.12,trim=milk,fill=glass){
 disc(g,x,y,z,r,fill)
 ring(g,x,y,z+.023,r,.022,trim,16)
 for(const v of [0,H])b(g,x,y,z+.029,r*1.9,.016,.017,trim,0,0,v)
}
export function arch(g,x,y,z,w,h,trim=milk,fill=glass,ry=0){
 const t=G(g,x,y,z,ry)
 const r=w/2,top=h-r
 disc(t,0,top,0,r,trim)
 disc(t,0,top,.018,r*.79,fill)
 b(t,0,top/2,0,w,top,.05,trim)
 b(t,0,top/2,.023,w*.79,top,.04,fill)
 b(t,0,top,.051,w,.025,.023,trim)
 b(t,0,h/2,.048,.023,h,.021,trim)
 b(t,0,0,.02,w+.044,.046,.085,trim)
}
export function steps(g,x,y,z,w,n=3,col=milk){
 for(let j=0;j<n;j++)b(g,x,y+.026+j*.046,z-j*.10,w-j*.058,.052+j*.092,.113,col)
}
export function gable(g,x,y,z,w,d,h,col,wall=milk){
 roof(g,x,y,z,w,h,d,wall)
 const len=Math.hypot(w/2,h),angle=Math.atan2(h,w/2)
 for(const s of S){
  b(g,x+s*w*.25,y+h/2,z,len+.076,.072,d+.124,col,0,0,-s*angle)
  for(const v of S)b(g,x+s*w*.25,y+h/2-.015,z+v*(d/2+.058),len+.09,.055,.041,milk,0,0,-s*angle)
  for(const t of [.23,.52,.82])b(g,x+s*w*.5*t,y+h*(1-t)+.042,z,.022,.028,d+.098,col,0,0,-s*angle)
 }
 b(g,x,y+h+.025,z,.087,.078,d+.152,col)
 if(h>.31)roundel(g,x,y+h*.345,z+d/2+.015,Math.min(.116,h*.205),col)
}
export function cap(g,x,y,z,w,d,h,col,style='hip'){
 b(g,x,y,z,w+.09,.065,d+.09,milk)
 if(style==='flat'){
  b(g,x,y+.033,z,w+.122,.061,d+.122,col)
  b(g,x,y+.066,z,w-.08,.024,d-.08,'#cfdfdc')
  return
 }
 if(style==='gable'){gable(g,x,y,z,w,d,h,col);return}
 if(style==='east'){
  hip(g,x,y,z,w+.26,h*.48,d+.26,col,w*.77,d*.62)
  hip(g,x,y+h*.44,z,w*.83,h*.69,d*.73,col,w*.62,.015)
  for(const s of S){
   b(g,x,y+h*1.12,z,w*.74,.062,.072,gold)
   for(const t of S)bar(g,x+s*w*.31,y+.036,z+t*(d/2+.066),x+s*(w/2+.15),y+.096,z+t*(d/2+.128),.075,col)
  }
  return
 }
 hip(g,x,y+.022,z,w+.14,h,d+.14,col,w*.69,d*.37)
 b(g,x,y+h+.035,z,w*.69+.02,.044,d*.37+.014,col)
 if(style==='mansard')line(Math.max(1,Math.floor(w/.55)),.51,u=>{
  const q=G(g,x+u,y+.015,z+d*.356)
  b(q,0,.102,0,.25,.21,.20,sand)
  pane(q,0,.107,.1,.2,.17)
  roof(q,0,.207,0,.309,.133,.26,ink)
 })
}
export function chimney(g,x,y,z,col=brick){
 b(g,x,y+.205,z,.15,.44,.175,col)
 b(g,x,y+.414,z,.192,.076,.21,milk)
 b(g,x,y+.468,z,.143,.053,.169,ink)
}
export function dome(g,x,y,z,r,col=jade,scale=1){
 rad(g,x,y,z,r*1.06,.082,milk,24)
 let last=0
 for(let j=1;j<=6;j++){
  const t=j*H/6,dy=(sin(t)-sin(last))*r*scale
  c(g,x,y+.07+sin(last)*r*scale+dy/2,z,r*cos(t),r*cos(last),dy,j===1?gold:col,24)
  last=t
 }
 bead(g,x,y+.079+r*scale,z,r*.107,gold)
}
export function spire(g,x,y,z,r,h,col,n=12){
 c(g,x,y+h*.10,z,r*.74,r,h*.2,col,n)
 c(g,x,y+h*.573,z,.02,r*.77,h*.76,col,n)
 rad(g,x,y+h*.19,z,r*.78,.035,gold,n)
 rad(g,x,y+h*.88,z,.023,.218,gold,8)
 bead(g,x,y+h+.104,z,.058,gold)
}
export function drum(g,x,y,z,r,h,col,trim=milk,windows=8){
 rad(g,x,y,z,r,h,col,Math.max(windows*2,16))
 for(const t of [0,h-.081])rad(g,x,y+t,z,r+.04,.081,trim)
 if(windows)circle(windows,r,(dx,dz,q)=>arch(g,x+dx,y+h*.18,z+dz,Math.min(.28,4*r/windows,h*.41),Math.min(.53,h*.66),trim,glass,q))
}
export function balcony(g,x,y,z,w,col=milk,plants=false){
 b(g,x,y,z+.115,w,.066,.27,col)
 rail(g,x,y,z+.24,w,col)
 for(const s of S)b(g,x+s*w*.482,y+.109,z+.134,.033,.19,.213,col)
 if(plants)line(3,.116,(v,i)=>flower(g,x+v,y+.15,z+.257,i%2?pink:red,.057))
}
// The face can have shuttered casements, tall arches, ribbon glass or timber lattice.
export function wing(g,x,z,w,d,floors,wall,roofCol,style='gable',face='plain',base=0,front=true,rise=.62){
 const y=base+rise*floors,frontZ=z+d/2,frame=face==='timber'?wood:milk
 b(g,x,(y+base)/2,z,w,y-base,d,wall)
 b(g,x,base+.057,z,w+.039,.114,d+.039,face==='glass'?ink:sand)
 for(let i=0;i<floors;i++){
  const bottom=base+rise*i
  if(i>0)b(g,x,bottom,z,w+.056,.055,d+.056,frame)
  for(let k=0;k<4;k++){
   const wide=k%2?d:w,offset=(k%2?w:d)*.5
   const t=G(g,x+offset*sin(k*H),bottom,z+offset*cos(k*H),k*H)
   let n=Math.max(1,Math.floor(wide/(face==='shutter'?.6:.47)))
   if(!k&&front&&i===0&&n%2===0)n+=wide<1.19?-1:1
   if(face==='glass'){
    b(t,0,rise*.56,.007,wide-.09,rise*.676,.022,glass)
    line(n+1,(wide-.09)/n,u=>b(t,u,rise*.56,.024,.032,rise*.68,.032,frame))
    b(t,0,rise*.63,.027,wide-.09,.024,.022,lake)
    if(!k&&front&&!i)door(t,0,0,.034,.345,rise*.87,0,roofCol)
   }else line(n,wide/n,(u,j)=>{
    if(!k&&front&&!i&&j===(n-1)/2){door(t,u,0,.015,Math.min(.358,wide/n*.85),rise*.865,0,roofCol,frame);return}
    const ww=Math.min(wide/n*.64,.315)
    if(face==='arch')arch(t,u,.108,.006,ww,rise*.685,frame)
    else {
     pane(t,u,rise*.54,.008,ww,rise*.51,0,frame,glass,k<2)
     if(face==='shutter')for(const s of S)b(t,u+s*(ww/2+.044),rise*.54,.025,.08,rise*.51,.031,roofCol)
    }
   })
   if(face==='timber'){
    line(n+1,(wide-.048)/n,v=>b(t,v,rise/2,.014,.043,rise,.041,wood))
    b(t,0,rise*.85,.019,wide,.044,.038,wood)
   }
  }
 }
 if(style!=='open')cap(g,x,y,z,w,d,style==='flat'?0:style==='gable'?Math.min(.62,.373*w):.385,roofCol,style)
 return y
}
export function parasol(g,x,y,z,r,col){
 rad(g,x,y,z,.024,.57,wood,8)
 c(g,x,y+.61,z,.02,r,.18,col,12)
 circle(6,r*.79,(dx,dz,q)=>bar(g,x,y+.71,z,x+dx*1.21,y+.52,z+dz*1.21,.022,milk))
 bead(g,x,y+.72,z,.039,gold)
}
export function pennant(g,x,y,z,col=red){
 rad(g,x,y,z,.017,.43,wood,7)
 b(g,x+.115,y+.336,z,.24,.14,.025,col)
 bead(g,x,y+.442,z,.034,gold)
}
export function star(g,x,y,z,r,col=lemon){
 const t=G(g,x,y,z)
 circle(5,r,(u,v,q)=>{const m=G(t,0,0,0,0,0,-q);hip(m,0,r*.17,0,r*.79,r*.856,r*.35,col)})
 disc(t,0,0,0,r*.395,col,r*.36)
 return t
}
export function cat(g,x,y,z,s=1){
 const t=G(g,x,y,z);t.scale.setScalar(s)
 a(t,0,.115,0,.115,.14,.104,milk)
 a(t,0,.259,.01,.144,.123,.129,milk)
 for(const k of S){
  c(t,k*.089,.356,.012,0,.066,.139,tomato,4)
  bead(t,k*.057,.26,.118,.017,ink)
  a(t,k*.051,.034,.073,.052,.037,.046,milk)
 }
 disc(t,0,.233,.134,.014,pink,.012)
 b(t,0,.157,.094,.158,.028,.03,red)
 bead(t,0,.146,.116,.027,gold)
 const paw=motion(G(t,.096,.13,.067),'sway',4.3,.42)
 a(paw,.036,.075,0,.042,.101,.046,milk);bead(paw,.046,.16,0,.047,milk)
}

