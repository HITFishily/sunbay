export function actuate(m,time){
  let {axis,speed,kind,amount,phase}=m.userData.spin
  const t=time*speed+(phase||0)
  if(kind==='sway')m.rotation.z=amount*Math.sin(t)
  else if(kind==='sweep')m.rotation.y=amount*Math.sin(t)
  else if(kind==='float')m.position.y=amount*Math.sin(t)
  else if(kind==='hop')m.position.y=amount*Math.pow(Math.max(0,Math.sin(t)),3)
  else if(kind==='peek')m.position.y=amount*Math.min(1,Math.max(0,Math.sin(t)*3-1.5))
  else m.rotation[axis]=t
}
