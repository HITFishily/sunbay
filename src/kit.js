import * as T from 'three'
const shapes=new Map(), inks=new Map()
const cache=(k,make)=>{if(!shapes.has(k))shapes.set(k,make());return shapes.get(k)}
let rng=0
export function seed(s){rng=s|0}
export function rnd(){let t=rng+=0x6D2B79F5;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296}
const pick=a=>a[Math.floor(rnd()*a.length)]
function place(g,m,x,y,z,ry,rx,rz){
 m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,rz||0,'YXZ');g.add(m);return m
}
export function group(g,x=0,y=0,z=0,ry=0,rx=0,rz=0){
 return place(g,new T.Group(),x,y,z,ry,rx,rz)
}
export function spin(g,axis,speed){g.userData.spin={axis,speed};return g}
function solid(g,x,y,z,w,h,d,c,geo,ry,rx,rz){
 if(!inks.has(c))inks.set(c,new T.MeshBasicMaterial({color:c}))
 let m=new T.Mesh(geo,inks.get(c));m.scale.set(w||0.00001,h||0.00001,d||0.00001)
 return place(g,m,x,y,z,ry,rx,rz)
}
const cube=new T.BoxGeometry(1,1,1)
export function box(g,x,y,z,w,h,d,c,ry,rx,rz){
 return solid(g,x,y,z,w,h,d,c,cube,ry,rx,rz)
}
export function ball(g,x,y,z,rx,ry,rz,c,detail=0){
 return solid(g,x,y,z,rx,ry,rz,c,cache('b'+detail,()=>new T.DodecahedronGeometry(1,detail)))
}
export function cyl(g,x,y,z,a,b,h,c,n=12,rx=0,rz=0,ry=0){
 let r=Math.max(a,b,.0001)
 return solid(g,x,y,z,r,h,r,c,cache('c'+n+'_'+(a/r).toFixed(4)+'_'+(b/r).toFixed(4),()=>new T.CylinderGeometry(a/r,b/r,1,n,1)),ry,rx,rz)
}
export function ring(g,x,y,z,r,tube,c,n=24,rx=0,ry=0,rz=0){
 return solid(g,x,y,z,r,r,r,c,cache('t'+n+'_'+(tube/r).toFixed(4),()=>new T.TorusGeometry(1,tube/r,6,n)),ry,rx,rz)
}
export function roof(g,x,y,z,w,h,d,c,ry=0){return hip(g,x,y,z,w,h,d,c,0,d,ry)}
export function hip(g,x,y,z,w,h,d,c,tw=0,td=0,ry=0){
 let geo=cache('h'+(tw/w).toFixed(4)+'_'+(td/d).toFixed(4),()=>{
   let coords=[],p=[]
   for(let i=0;i<8;i++){
     let f=i%4,up=i>3
     coords.push([(f===0||f===3?-.5:.5)*(up?tw/w:1),up?1:0,(f<2?-.5:.5)*(up?td/d:1)])
   }
   function tri(a,b,c){p.push(...coords[a],...coords[b],...coords[c])}
   for(let i=0;i<4;i++){
    let j=(i+1)%4;tri(i,i+4,j);tri(j,i+4,j+4)
   }
   tri(0,1,2);tri(0,2,3);tri(4,6,5);tri(4,7,6)
   let gg=new T.BufferGeometry()
   gg.setAttribute('position',new T.Float32BufferAttribute(p,3));gg.computeVertexNormals();return gg
 })
 return solid(g,x,y,z,w,h,d,c,geo,ry)
}
const up=new T.Vector3(0,1,0)
export function beam(g,x,y,z,x2,y2,z2,w,c,d=w){
 let v=new T.Vector3(x2-x,y2-y,z2-z)
 let m=box(g,(x+x2)/2,(y+y2)/2,(z+z2)/2,w,v.length(),d,c)
 m.quaternion.setFromUnitVectors(up,v.normalize());return m
}
export function path(g,x,z,w,d,c='#eddbb9',h=.02){return box(g,x,h*.5,z,w,h,d,c)}
export function pane(g,x,y,z,w=.27,h=.32,ry=0,frame='#fff5de',glass='#487798',mullion=true){
 let a=group(g,x,y,z,ry),s=Math.min(w,h)*.091
 box(a,0,0,.009,w,h,.034,frame)
 box(a,0,0,.026,w-s*2,h-s*2,.012,glass)
 box(a,0,-h*.48,.029,w+s*2,s*1.5,.061,frame)
 if(mullion){
  box(a,0,0,.035,s*.61,h-.02,.01,frame)
  box(a,0,h*.108,.036,w-.02,s*.62,.012,frame)
 }
 return a
}
export function door(g,x,y,z,w=.30,h=.48,ry=0,c='#925132',frame='#ffefcf'){
 let a=group(g,x,y,z,ry)
 box(a,0,h*.5,.017,w,h,.048,frame)
 box(a,0,h*.469,.041,w*.82,h*.938,.024,c)
 box(a,0,h*.664,.055,w*.59,h*.31,.013,'#3f6076')
 box(a,0,h*.916,.06,w*1.08,h*.07,.096,frame)
 ball(a,w*.262,h*.39,.069,.024,.023,.024,'#ffbc41')
 return a
}
const foliage=[['#569332','#7bb83a','#b5d74c'],['#348958','#53ac54','#88ce58'],['#518d32','#84b831','#c2d749'],['#368f47','#62b342','#94d447'],['#237c55','#42a655','#72ca5b']]
export function tree(g,x,y,z,h=1,type=0){
 let a=group(g,x,y,z,rnd()*6);a.scale.setScalar(h)
 const c=type===3?pick([['#d86575','#f58f96','#ffb6ae'],['#ed7a93','#fc9db3','#ffcdca']]):pick(foliage)
 cyl(a,0,.265,0,.037,.065,.53,'#835238',7)
 if(type===1){
   let p=pick([['#1d7053','#248457','#38a259'],['#29734c','#3a9259','#64b34e'],['#236a60','#2c8a69','#40a875']])
   for(let i=0;i<3;i++)cyl(a,0,.42+i*.19,0,.018,.30-i*.052,.437,p[i],9,0,0,i*.14)
 }else if(type===2){
   ball(a,0,.557,0,.18,.478,.18,'#258052')
   ball(a,.012,.73,.002,.137,.327,.144,'#50a94b')
 }else{
   beam(a,-.004,.276,0,.186,.51,.04,.047,'#77442e')
   beam(a,.003,.365,0,-.173,.535,.04,.05,'#77442e')
   let s=.87+rnd()*.24
   ball(a,0,.62,0,.362*s,.36,.334*s,c[0])
   ball(a,-.035,.693,.006,.338*s,.321,.323*s,c[1])
   for(let i=0;i<4;i++){
    let u=1.57*i+.23,b=.59+rnd()*.22,r=.142+rnd()*.065
    ball(a,Math.cos(u)*.235*s,b,Math.sin(u)*.221*s,r*s,r*1.09,r*s,c[(b>.73)?2:1])
   }
   ball(a,-.042,.87,-.02,.217,.181,.221,c[2])
 }
 return a
}
export function bush(g,x,y,z,r=.15,c=pick(['#87bd39','#52a64a','#389648','#76bc40','#99c640'])){
 let m=ball(g,x,y+r*.62,z,r,r*.93,r,c)
 m.rotation.y=rnd()*6;return m
}
export function flower(g,x,y,z,c='#ff7956',s=.065){
 ball(g,x,y+s*.38,z,s*1.37,s*.79,s,'#61a139')
 for(let i=0;i<3;i++)ball(g,x+(i-1)*s*.76,y+s*(i===1?1.29:1.02),z+s*(i===1?-.4:.4),s*.55,s*.58,s*.55,i===1?'#fff8d4':c)
}
export function rock(g,x,y,z,r=.13,c=pick(['#a7abb2','#909eaa','#c7c6bd','#a7acaf'])){
 let m=ball(g,x,y+r*.247,z,r,r*(.39+rnd()*.43),r*(.6+rnd()*.4),c);m.rotation.y=6*rnd();return m
}

// The geometry compiler keeps these emitters in model-local space.
export function bulb(mesh,tint,power,reach,halo){
 mesh.userData.lamp={tint,power,reach,halo}
 return mesh
}
