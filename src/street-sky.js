import * as T from 'three'

// The cloud panorama wraps at the meridian. Shade the lower lobes separately
// so that even low evening light can color the underside of a cloud.
export function cloudsTexture(){
 const canvas=document.createElement('canvas'),w=3072,h=512
 canvas.width=w;canvas.height=h
 const ctx=canvas.getContext('2d')
 let seed=50918
 const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 function puff(x,y,rx,ry,tint){
  const grad=ctx.createLinearGradient(0,y-ry,0,y+ry)
  const tone=v=>'rgb('+Math.round(v*255)+',255,255)'
  grad.addColorStop(0,tone(tint));grad.addColorStop(.33,tone(tint*.97))
  grad.addColorStop(.84,tone(.3*tint));grad.addColorStop(1,tone(.19))
  ctx.fillStyle=grad
  ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fill()
 }
 function cloud(x,alt,r){
  const y=h-alt
  puff(x,y,r*1.42,r*.15,.68)
  for(let i=0;i<7;i++){
   const t=(i-3)/3
   const s=(1-.66*Math.abs(t))*(.65+.42*random())
   puff(x+r*t,y-.24*r*s,r*.66*s,r*s*.62,1)
  }
  for(let i=0;i<3;i++){
   const v=random()
   puff(x+r*(v*3.9-1.95),y+r*(.22*random()+.16),r*(.18+random()*.38),r*(.017+random()*.033),.71)
  }
 }
 for(let i=0;i<22;i++)cloud(99+i*134+random()*69,24+random()*39,16+random()*39)
 for(let i=0;i<11;i++)cloud(148+i*262+random()*71,90+random()*72,34+random()*46)
 for(let i=0;i<7;i++)cloud(215+i*422+random()*90,197+random()*127,48+random()*61)
 const tex=new T.CanvasTexture(canvas)
 tex.wrapS=T.RepeatWrapping
 return tex
}
// The sky and scene haze share a horizon color, so distant roads and sea meet softly.
const skyColors=`
float sunsetFactor(){
 return smoothstep(.40,.97,fill.r*5.4+fill.b*.55);
}
vec3 horizon(){
 float warm=sunsetFactor();
 vec3 haze=mix(vec3(.79,.943,.992),vec3(1.,.724,.48),warm);
 return mix(haze,vec3(.155,.226,.421)+vec3(.48,.12,.08)*warm,night);
}
`
export const streetFog=skyColors
export const skyGLSL=skyColors+`
float hashStar(vec3 v){
 v=fract(v*vec3(.103,.113,.137));
 v+=dot(v,v.yzx+33.3);
 return fract((v.x+v.y)*v.z);
}
vec3 sky(vec3 ray){
 float warm=sunsetFactor();
 vec3 zenith=mix(vec3(.158,.60,.952),vec3(.449,.344,.721),warm);
 zenith=mix(zenith,vec3(.015,.052,.19)+vec3(.24,.085,.18)*warm,night);
 float y=max(ray.y,0.);
 float a=pow(smoothstep(0.,.72,y),.41);
 vec3 c=mix(horizon(),zenith,a);
 vec3 celestial=normalize(vec3(sun.x,sun.y*(.35+sun.y*.42),sun.z));
 float dist=distance(ray,celestial);
 float disc=1.-smoothstep(.039,.043,dist);
 vec3 halo=mix(vec3(1.,.73,.34),vec3(.28,.46,.83),night);
 c+=halo*(.23*exp(-dist*3.)+.54*exp(-dist*16.));
 c=mix(c,mix(vec3(1.,1.,.83),vec3(.91,.965,1.),night),disc);
 if(night>.18){
   vec3 unit=ray*70.;
   vec3 cell=floor(unit);
   float h=hashStar(cell);
   float k=1.-smoothstep(.024,.152,length(fract(unit)-.5));
   c+=vec3(.8,.98,1.)*step(.78,h)*k*smoothstep(.18,.95,night)*smoothstep(.02,.34,y);
 }
 // Longitude wraps, altitude is in radians.
 vec2 uv=vec2(.5+atan(ray.x,-ray.z)/6.2831853,asin(clamp(y,0.,1.))*.955);
 vec4 lobes=texture2D(cloudsTex,uv);
 float clouds=lobes.a*smoothstep(.016,.095,y)*(1.-smoothstep(.75,.92,y));
 vec3 edge=mix(vec3(.768,.887,1.),vec3(.984,.47,.454),warm);
 vec3 cloud=mix(edge,mix(vec3(1.),vec3(1.,.938,.724),warm),lobes.r);
 cloud=mix(cloud,vec3(.18,.23,.42)+vec3(.41,.09,.11)*warm,night);
 return mix(c,cloud,clouds*(.9-.54*night));
}`
