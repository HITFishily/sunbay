/*The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The following Lucide icons are derived from the Feather project:

airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
(()=>{var ya="sunbay.";function gm(){let n=[];function e(t,i,r,a=0){n.push({id:t,x:i,z:r,r:a})}for(let t=-11;t<=6;t++)e("avenue",6,t),e("starlane",12,t),e("brickwalk",0,t);for(let t of[-11,3])for(let i=-11;i<=16;i++)i!==0&&i!==6&&i!==12&&e("mosaic",i,t);for(let[t,i]of["gaslamp","palacelamp","moonlamp","pearls","swan","lilylamp","seaglass","lamp"].entries()){let r=2-t*1.5;e(i,t%2?7:5,Math.round(r),t===4?1:0),e(i,t%2?11:13,Math.round(r),0),e(i,t%2?1:-1,Math.round(r),0)}for(let t of[5,7,11,13,-1,1])for(let i of[-10,-7,-4,-1,2])if(!n.some(r=>r.x===t&&r.z===i)){if(t===7&&i===-1){e("hydrangea",t,i);continue}if(t===7&&i===-4){e("gingko",t,i);continue}e(["jacaranda","redmaple","hydrangea","gingko","willow","sunflowers"][(i+10)/3],t,i)}for(let[t,i]of["icecream","toys","bakery","sweets","books","pizzeria"].entries())e(i,8,1-2*t,3),e(["florist","fruit","tea","boutique","bikes","musicshop"][t],3,1-2*t,1),e(i,14,1-2*t,3),e(["books","icecream","tea","fruit","toys","surf"][t],-3,1-2*t,1);for(let t of[1,3,8,13])e("glowbrook",t,4),e("cocopair",t,6),t!==8&&e("lavender",t,7);for(let t=0;t<6;t++)e("wisteria",2,-9+t*2,1);for(let t=0;t<6;t++)e("lavender",10,-9+t*2,1);for(let t of[5,7,11])e(t===5?"gaslamp":t===7?"palacelamp":"moonlamp",t,4),e("sunflowers",t,5);for(let t of[0,6,12])t===6&&e("willow",t+1,6),e("seaglass",t,7);return{day:1,hour:22,minute:0,light:"fixed",name:"\u661F\u5149\u82B1\u8857",list:n,sound:!1,view:{x:6,z:1,angle:.5,pitch:.7,span:8.2}}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Xm=0,A0=1,Gm=2;var D0=1,Ym=2,za=3,vs=0,ur=1,Xa=2,Es=0,Oo=1,rc=2,E0=3,w0=4,Wm=5,Ks=100,Jm=101,Qm=102,qm=103,Zm=104,Km=200,jm=201,e2=202,t2=203,bd=204,yd=205,n2=206,i2=207,r2=208,a2=209,s2=210,o2=211,l2=212,f2=213,c2=214,Xd=0,jl=1,Gd=2,Ss=3,Yd=4,Wd=5,Jd=6,Qd=7,C0=0,d2=1,u2=2,ws=0,h2=1,p2=2,m2=3,x2=4,g2=5,M2=6,b2=7;var P0=300,Qo=301,qo=302,qd=303,Zd=304,ac=306,js=1e3,Zs=1001,_d=1002,Sr=1003,y2=1004;var sc=1005;var Di=1006,Kd=1007;var Ga=1008;var Ya=1009,R0=1010,L0=1011,ef=1012,jd=1013,Wa=1014,Aa=1015,tf=1016,eu=1017,tu=1018,Zo=1020,I0=35902,U0=1021,F0=1022,Ar=1023,B0=1024,k0=1025,Vo=1026,$o=1027,nf=1028,nu=1029,H0=1030,iu=1031;var ru=1033,oc=33776,lc=33777,fc=33778,cc=33779,au=35840,su=35841,ou=35842,lu=35843,fu=36196,cu=37492,du=37496,uu=37808,hu=37809,pu=37810,mu=37811,xu=37812,gu=37813,Mu=37814,bu=37815,yu=37816,_u=37817,vu=37818,Su=37819,Tu=37820,Au=37821,dc=36492,Du=36494,Eu=36495,N0=36283,wu=36284,Cu=36285,Pu=36286;var Nf=2300,vd=2301,Md=2302,M0=2400,b0=2401,y0=2402;var _2=3200,v2=3201;var S2=0,T2=1,Cs="",Or="srgb",zo="srgb-linear",Vf="linear",bn="srgb";var No=7680;var _0=519,A2=512,D2=513,E2=514,uc=515,w2=516,C2=517,P2=518,R2=519,v0=35044,Ru=35048;var V0="300 es",Va=2e3,Of=2001;var Ts=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},Yi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mm=1234567,Gl=Math.PI/180,Wl=180/Math.PI;function rf(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Yi[n&255]+Yi[n>>8&255]+Yi[n>>16&255]+Yi[n>>24&255]+"-"+Yi[e&255]+Yi[e>>8&255]+"-"+Yi[e>>16&15|64]+Yi[e>>24&255]+"-"+Yi[t&63|128]+Yi[t>>8&255]+"-"+Yi[t>>16&255]+Yi[t>>24&255]+Yi[i&255]+Yi[i>>8&255]+Yi[i>>16&255]+Yi[i>>24&255]).toLowerCase()}function Qt(n,e,t){return Math.max(e,Math.min(t,n))}function O0(n,e){return(n%e+e)%e}function _x(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function vx(n,e,t){return n!==e?(t-n)/(e-n):0}function Hf(n,e,t){return(1-t)*n+t*e}function Sx(n,e,t,i){return Hf(n,e,1-Math.exp(-t*i))}function Tx(n,e=1){return e-Math.abs(O0(n,e*2)-e)}function Ax(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Dx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Ex(n,e){return n+Math.floor(Math.random()*(e-n+1))}function wx(n,e){return n+Math.random()*(e-n)}function Cx(n){return n*(.5-Math.random())}function Px(n){n!==void 0&&(Mm=n);let e=Mm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Rx(n){return n*Gl}function Lx(n){return n*Wl}function Ix(n){return(n&n-1)===0&&n!==0}function Ux(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Fx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Bx(n,e,t,i,r){let a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+i)/2),d=s((e+i)/2),h=a((e-i)/2),p=s((e-i)/2),x=a((i-e)/2),b=s((i-e)/2);switch(r){case"XYX":n.set(o*d,l*h,l*p,o*c);break;case"YZY":n.set(l*p,o*d,l*h,o*c);break;case"ZXZ":n.set(l*h,l*p,o*d,o*c);break;case"XZX":n.set(o*d,l*b,l*x,o*c);break;case"YXY":n.set(l*x,o*d,l*b,o*c);break;case"ZYZ":n.set(l*b,l*x,o*d,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Xl(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function fr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var $0={DEG2RAD:Gl,RAD2DEG:Wl,generateUUID:rf,clamp:Qt,euclideanModulo:O0,mapLinear:_x,inverseLerp:vx,lerp:Hf,damp:Sx,pingpong:Tx,smoothstep:Ax,smootherstep:Dx,randInt:Ex,randFloat:wx,randFloatSpread:Cx,seededRandom:Px,degToRad:Rx,radToDeg:Lx,isPowerOfTwo:Ix,ceilPowerOfTwo:Ux,floorPowerOfTwo:Fx,setQuaternionFromProperEuler:Bx,normalize:fr,denormalize:Xl},Zt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qt(this.x,e.x,t.x),this.y=Qt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qt(this.x,e,t),this.y=Qt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vt=class n{constructor(e,t,i,r,a,s,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c)}set(e,t,i,r,a,s,o,l,c){let d=this.elements;return d[0]=e,d[1]=r,d[2]=o,d[3]=t,d[4]=a,d[5]=l,d[6]=i,d[7]=s,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],d=i[4],h=i[7],p=i[2],x=i[5],b=i[8],y=r[0],g=r[3],m=r[6],v=r[1],E=r[4],A=r[7],I=r[2],C=r[5],L=r[8];return a[0]=s*y+o*v+l*I,a[3]=s*g+o*E+l*C,a[6]=s*m+o*A+l*L,a[1]=c*y+d*v+h*I,a[4]=c*g+d*E+h*C,a[7]=c*m+d*A+h*L,a[2]=p*y+x*v+b*I,a[5]=p*g+x*E+b*C,a[8]=p*m+x*A+b*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*s*d-t*o*c-i*a*d+i*o*l+r*a*c-r*s*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=d*s-o*c,p=o*l-d*a,x=c*a-s*l,b=t*h+i*p+r*x;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/b;return e[0]=h*y,e[1]=(r*c-d*i)*y,e[2]=(o*i-r*s)*y,e[3]=p*y,e[4]=(d*t-r*l)*y,e[5]=(r*a-o*t)*y,e[6]=x*y,e[7]=(i*l-c*t)*y,e[8]=(s*t-i*a)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(qh.makeScale(e,t)),this}rotate(e){return this.premultiply(qh.makeRotation(-e)),this}translate(e,t){return this.premultiply(qh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},qh=new vt;function z0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function $f(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function L2(){let n=$f("canvas");return n.style.display="block",n}var bm={};function ao(n){n in bm||(bm[n]=!0,console.warn(n))}function I2(n,e,t){return new Promise(function(i,r){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}function U2(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function F2(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ym=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_m=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kx(){let n={enabled:!0,workingColorSpace:zo,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===bn&&(r.r=_s(r.r),r.g=_s(r.g),r.b=_s(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===bn&&(r.r=Yl(r.r),r.g=Yl(r.g),r.b=Yl(r.b))),r},fromWorkingColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},toWorkingColorSpace:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Cs?Vf:this.spaces[r].transfer},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[zo]:{primaries:e,whitePoint:i,transfer:Vf,toXYZ:ym,fromXYZ:_m,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Or},outputColorSpaceConfig:{drawingBufferColorSpace:Or}},[Or]:{primaries:e,whitePoint:i,transfer:bn,toXYZ:ym,fromXYZ:_m,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Or}}}),n}var an=kx();function _s(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Yl(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Rl,Sd=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Rl===void 0&&(Rl=$f("canvas")),Rl.width=e.width,Rl.height=e.height;let i=Rl.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Rl}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$f("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=_s(a[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(_s(t[i]/255)*255):t[i]=_s(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Hx=0,Jl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hx++}),this.uuid=rf(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(Zh(r[s].image)):a.push(Zh(r[s]))}else a=Zh(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function Zh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Sd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Nx=0,cr=class n extends Ts{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Zs,r=Zs,a=Di,s=Ga,o=Ar,l=Ya,c=n.DEFAULT_ANISOTROPY,d=Cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nx++}),this.uuid=rf(),this.name="",this.source=new Jl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Zt(0,0),this.repeat=new Zt(1,1),this.center=new Zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==P0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case js:e.x=e.x-Math.floor(e.x);break;case Zs:e.x=e.x<0?0:1;break;case _d:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case js:e.y=e.y-Math.floor(e.y);break;case Zs:e.y=e.y<0?0:1;break;case _d:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cr.DEFAULT_IMAGE=null;cr.DEFAULT_MAPPING=P0;cr.DEFAULT_ANISOTROPY=1;var ci=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,l=e.elements,c=l[0],d=l[4],h=l[8],p=l[1],x=l[5],b=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(d-p)<.01&&Math.abs(h-y)<.01&&Math.abs(b-g)<.01){if(Math.abs(d+p)<.1&&Math.abs(h+y)<.1&&Math.abs(b+g)<.1&&Math.abs(c+x+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,A=(x+1)/2,I=(m+1)/2,C=(d+p)/4,L=(h+y)/4,F=(b+g)/4;return E>A&&E>I?E<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(E),r=C/i,a=L/i):A>I?A<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(A),i=C/r,a=F/r):I<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(I),i=L/a,r=F/a),this.set(i,r,a,t),this}let v=Math.sqrt((g-b)*(g-b)+(h-y)*(h-y)+(p-d)*(p-d));return Math.abs(v)<.001&&(v=1),this.x=(g-b)/v,this.y=(h-y)/v,this.z=(p-d)/v,this.w=Math.acos((c+x+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qt(this.x,e.x,t.x),this.y=Qt(this.y,e.y,t.y),this.z=Qt(this.z,e.z,t.z),this.w=Qt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qt(this.x,e,t),this.y=Qt(this.y,e,t),this.z=Qt(this.z,e,t),this.w=Qt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Td=class extends Ts{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ci(0,0,e,t),this.scissorTest=!1,this.viewport=new ci(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let a=new cr(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Jl(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ta=class extends Td{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},zf=class extends cr{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Sr,this.minFilter=Sr,this.wrapR=Zs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ad=class extends cr{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Sr,this.minFilter=Sr,this.wrapR=Zs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var As=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let l=i[r+0],c=i[r+1],d=i[r+2],h=i[r+3],p=a[s+0],x=a[s+1],b=a[s+2],y=a[s+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h;return}if(o===1){e[t+0]=p,e[t+1]=x,e[t+2]=b,e[t+3]=y;return}if(h!==y||l!==p||c!==x||d!==b){let g=1-o,m=l*p+c*x+d*b+h*y,v=m>=0?1:-1,E=1-m*m;if(E>Number.EPSILON){let I=Math.sqrt(E),C=Math.atan2(I,m*v);g=Math.sin(g*C)/I,o=Math.sin(o*C)/I}let A=o*v;if(l=l*g+p*A,c=c*g+x*A,d=d*g+b*A,h=h*g+y*A,g===1-o){let I=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=I,c*=I,d*=I,h*=I}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],l=i[r+1],c=i[r+2],d=i[r+3],h=a[s],p=a[s+1],x=a[s+2],b=a[s+3];return e[t]=o*b+d*h+l*x-c*p,e[t+1]=l*b+d*p+c*h-o*x,e[t+2]=c*b+d*x+o*p-l*h,e[t+3]=d*b-o*h-l*p-c*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(r/2),h=o(a/2),p=l(i/2),x=l(r/2),b=l(a/2);switch(s){case"XYZ":this._x=p*d*h+c*x*b,this._y=c*x*h-p*d*b,this._z=c*d*b+p*x*h,this._w=c*d*h-p*x*b;break;case"YXZ":this._x=p*d*h+c*x*b,this._y=c*x*h-p*d*b,this._z=c*d*b-p*x*h,this._w=c*d*h+p*x*b;break;case"ZXY":this._x=p*d*h-c*x*b,this._y=c*x*h+p*d*b,this._z=c*d*b+p*x*h,this._w=c*d*h-p*x*b;break;case"ZYX":this._x=p*d*h-c*x*b,this._y=c*x*h+p*d*b,this._z=c*d*b-p*x*h,this._w=c*d*h+p*x*b;break;case"YZX":this._x=p*d*h+c*x*b,this._y=c*x*h+p*d*b,this._z=c*d*b-p*x*h,this._w=c*d*h-p*x*b;break;case"XZY":this._x=p*d*h-c*x*b,this._y=c*x*h-p*d*b,this._z=c*d*b+p*x*h,this._w=c*d*h+p*x*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],d=t[6],h=t[10],p=i+o+h;if(p>0){let x=.5/Math.sqrt(p+1);this._w=.25/x,this._x=(d-l)*x,this._y=(a-c)*x,this._z=(s-r)*x}else if(i>o&&i>h){let x=2*Math.sqrt(1+i-o-h);this._w=(d-l)/x,this._x=.25*x,this._y=(r+s)/x,this._z=(a+c)/x}else if(o>h){let x=2*Math.sqrt(1+o-i-h);this._w=(a-c)/x,this._x=(r+s)/x,this._y=.25*x,this._z=(l+d)/x}else{let x=2*Math.sqrt(1+h-i-o);this._w=(s-r)/x,this._x=(a+c)/x,this._y=(l+d)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+s*o+r*c-a*l,this._y=r*d+s*l+a*o-i*c,this._z=a*d+s*c+i*l-r*o,this._w=s*d-i*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+i*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let x=1-t;return this._w=x*s+t*this._w,this._x=x*i+t*this._x,this._y=x*r+t*this._y,this._z=x*a+t*this._z,this.normalize(),this}let c=Math.sqrt(l),d=Math.atan2(c,o),h=Math.sin((1-t)*d)/c,p=Math.sin(t*d)/c;return this._w=s*h+this._w*p,this._x=i*h+this._x*p,this._y=r*h+this._y*p,this._z=a*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*i),d=2*(o*t-a*r),h=2*(a*i-s*t);return this.x=t+l*c+s*h-o*d,this.y=i+l*d+o*c-a*h,this.z=r+l*h+a*d-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qt(this.x,e.x,t.x),this.y=Qt(this.y,e.y,t.y),this.z=Qt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qt(this.x,e,t),this.y=Qt(this.y,e,t),this.z=Qt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-i*l,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Kh.copy(this).projectOnVector(e),this.sub(Kh)}reflect(e){return this.sub(Kh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kh=new J,vm=new As,Ta=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(_a.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(_a.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=_a.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,_a):_a.fromBufferAttribute(a,s),_a.applyMatrix4(e.matrixWorld),this.expandByPoint(_a);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Jc.copy(i.boundingBox)),Jc.applyMatrix4(e.matrixWorld),this.union(Jc)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_a),_a.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Rf),Qc.subVectors(this.max,Rf),Ll.subVectors(e.a,Rf),Il.subVectors(e.b,Rf),Ul.subVectors(e.c,Rf),Gs.subVectors(Il,Ll),Ys.subVectors(Ul,Il),Fo.subVectors(Ll,Ul);let t=[0,-Gs.z,Gs.y,0,-Ys.z,Ys.y,0,-Fo.z,Fo.y,Gs.z,0,-Gs.x,Ys.z,0,-Ys.x,Fo.z,0,-Fo.x,-Gs.y,Gs.x,0,-Ys.y,Ys.x,0,-Fo.y,Fo.x,0];return!jh(t,Ll,Il,Ul,Qc)||(t=[1,0,0,0,1,0,0,0,1],!jh(t,Ll,Il,Ul,Qc))?!1:(qc.crossVectors(Gs,Ys),t=[qc.x,qc.y,qc.z],jh(t,Ll,Il,Ul,Qc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_a).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_a).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ms),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ms=[new J,new J,new J,new J,new J,new J,new J,new J],_a=new J,Jc=new Ta,Ll=new J,Il=new J,Ul=new J,Gs=new J,Ys=new J,Fo=new J,Rf=new J,Qc=new J,qc=new J,Bo=new J;function jh(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){Bo.fromArray(n,a);let o=r.x*Math.abs(Bo.x)+r.y*Math.abs(Bo.y)+r.z*Math.abs(Bo.z),l=e.dot(Bo),c=t.dot(Bo),d=i.dot(Bo);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var Vx=new Ta,Lf=new J,e0=new J,Ds=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Vx.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Lf.subVectors(e,this.center);let t=Lf.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Lf,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(e0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Lf.copy(e.center).add(e0)),this.expandByPoint(Lf.copy(e.center).sub(e0))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},xs=new J,t0=new J,Zc=new J,Ws=new J,n0=new J,Kc=new J,i0=new J,Ql=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xs.copy(this.origin).addScaledVector(this.direction,t),xs.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){t0.copy(e).add(t).multiplyScalar(.5),Zc.copy(t).sub(e).normalize(),Ws.copy(this.origin).sub(t0);let a=e.distanceTo(t)*.5,s=-this.direction.dot(Zc),o=Ws.dot(this.direction),l=-Ws.dot(Zc),c=Ws.lengthSq(),d=Math.abs(1-s*s),h,p,x,b;if(d>0)if(h=s*l-o,p=s*o-l,b=a*d,h>=0)if(p>=-b)if(p<=b){let y=1/d;h*=y,p*=y,x=h*(h+s*p+2*o)+p*(s*h+p+2*l)+c}else p=a,h=Math.max(0,-(s*p+o)),x=-h*h+p*(p+2*l)+c;else p=-a,h=Math.max(0,-(s*p+o)),x=-h*h+p*(p+2*l)+c;else p<=-b?(h=Math.max(0,-(-s*a+o)),p=h>0?-a:Math.min(Math.max(-a,-l),a),x=-h*h+p*(p+2*l)+c):p<=b?(h=0,p=Math.min(Math.max(-a,-l),a),x=p*(p+2*l)+c):(h=Math.max(0,-(s*a+o)),p=h>0?a:Math.min(Math.max(-a,-l),a),x=-h*h+p*(p+2*l)+c);else p=s>0?-a:a,h=Math.max(0,-(s*p+o)),x=-h*h+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(t0).addScaledVector(Zc,p),x}intersectSphere(e,t){xs.subVectors(e.center,this.origin);let i=xs.dot(this.direction),r=xs.dot(xs)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,l,c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,r=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,r=(e.min.x-p.x)*c),d>=0?(a=(e.min.y-p.y)*d,s=(e.max.y-p.y)*d):(a=(e.max.y-p.y)*d,s=(e.min.y-p.y)*d),i>s||a>r||((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),h>=0?(o=(e.min.z-p.z)*h,l=(e.max.z-p.z)*h):(o=(e.max.z-p.z)*h,l=(e.min.z-p.z)*h),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,xs)!==null}intersectTriangle(e,t,i,r,a){n0.subVectors(t,e),Kc.subVectors(i,e),i0.crossVectors(n0,Kc);let s=this.direction.dot(i0),o;if(s>0){if(r)return null;o=1}else if(s<0)o=-1,s=-s;else return null;Ws.subVectors(this.origin,e);let l=o*this.direction.dot(Kc.crossVectors(Ws,Kc));if(l<0)return null;let c=o*this.direction.dot(n0.cross(Ws));if(c<0||l+c>s)return null;let d=-o*Ws.dot(i0);return d<0?null:this.at(d/s,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dn=class n{constructor(e,t,i,r,a,s,o,l,c,d,h,p,x,b,y,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c,d,h,p,x,b,y,g)}set(e,t,i,r,a,s,o,l,c,d,h,p,x,b,y,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=a,m[5]=s,m[9]=o,m[13]=l,m[2]=c,m[6]=d,m[10]=h,m[14]=p,m[3]=x,m[7]=b,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Fl.setFromMatrixColumn(e,0).length(),a=1/Fl.setFromMatrixColumn(e,1).length(),s=1/Fl.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),d=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){let p=s*d,x=s*h,b=o*d,y=o*h;t[0]=l*d,t[4]=-l*h,t[8]=c,t[1]=x+b*c,t[5]=p-y*c,t[9]=-o*l,t[2]=y-p*c,t[6]=b+x*c,t[10]=s*l}else if(e.order==="YXZ"){let p=l*d,x=l*h,b=c*d,y=c*h;t[0]=p+y*o,t[4]=b*o-x,t[8]=s*c,t[1]=s*h,t[5]=s*d,t[9]=-o,t[2]=x*o-b,t[6]=y+p*o,t[10]=s*l}else if(e.order==="ZXY"){let p=l*d,x=l*h,b=c*d,y=c*h;t[0]=p-y*o,t[4]=-s*h,t[8]=b+x*o,t[1]=x+b*o,t[5]=s*d,t[9]=y-p*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let p=s*d,x=s*h,b=o*d,y=o*h;t[0]=l*d,t[4]=b*c-x,t[8]=p*c+y,t[1]=l*h,t[5]=y*c+p,t[9]=x*c-b,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let p=s*l,x=s*c,b=o*l,y=o*c;t[0]=l*d,t[4]=y-p*h,t[8]=b*h+x,t[1]=h,t[5]=s*d,t[9]=-o*d,t[2]=-c*d,t[6]=x*h+b,t[10]=p-y*h}else if(e.order==="XZY"){let p=s*l,x=s*c,b=o*l,y=o*c;t[0]=l*d,t[4]=-h,t[8]=c*d,t[1]=p*h+y,t[5]=s*d,t[9]=x*h-b,t[2]=b*h-x,t[6]=o*d,t[10]=y*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ox,e,$x)}lookAt(e,t,i){let r=this.elements;return Nr.subVectors(e,t),Nr.lengthSq()===0&&(Nr.z=1),Nr.normalize(),Js.crossVectors(i,Nr),Js.lengthSq()===0&&(Math.abs(i.z)===1?Nr.x+=1e-4:Nr.z+=1e-4,Nr.normalize(),Js.crossVectors(i,Nr)),Js.normalize(),jc.crossVectors(Nr,Js),r[0]=Js.x,r[4]=jc.x,r[8]=Nr.x,r[1]=Js.y,r[5]=jc.y,r[9]=Nr.y,r[2]=Js.z,r[6]=jc.z,r[10]=Nr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],d=i[1],h=i[5],p=i[9],x=i[13],b=i[2],y=i[6],g=i[10],m=i[14],v=i[3],E=i[7],A=i[11],I=i[15],C=r[0],L=r[4],F=r[8],D=r[12],f=r[1],M=r[5],S=r[9],_=r[13],P=r[2],U=r[6],B=r[10],q=r[14],$=r[3],de=r[7],xe=r[11],_e=r[15];return a[0]=s*C+o*f+l*P+c*$,a[4]=s*L+o*M+l*U+c*de,a[8]=s*F+o*S+l*B+c*xe,a[12]=s*D+o*_+l*q+c*_e,a[1]=d*C+h*f+p*P+x*$,a[5]=d*L+h*M+p*U+x*de,a[9]=d*F+h*S+p*B+x*xe,a[13]=d*D+h*_+p*q+x*_e,a[2]=b*C+y*f+g*P+m*$,a[6]=b*L+y*M+g*U+m*de,a[10]=b*F+y*S+g*B+m*xe,a[14]=b*D+y*_+g*q+m*_e,a[3]=v*C+E*f+A*P+I*$,a[7]=v*L+E*M+A*U+I*de,a[11]=v*F+E*S+A*B+I*xe,a[15]=v*D+E*_+A*q+I*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],d=e[2],h=e[6],p=e[10],x=e[14],b=e[3],y=e[7],g=e[11],m=e[15];return b*(+a*l*h-r*c*h-a*o*p+i*c*p+r*o*x-i*l*x)+y*(+t*l*x-t*c*p+a*s*p-r*s*x+r*c*d-a*l*d)+g*(+t*c*h-t*o*x-a*s*h+i*s*x+a*o*d-i*c*d)+m*(-r*o*d-t*l*h+t*o*p+r*s*h-i*s*p+i*l*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=e[9],p=e[10],x=e[11],b=e[12],y=e[13],g=e[14],m=e[15],v=h*g*c-y*p*c+y*l*x-o*g*x-h*l*m+o*p*m,E=b*p*c-d*g*c-b*l*x+s*g*x+d*l*m-s*p*m,A=d*y*c-b*h*c+b*o*x-s*y*x-d*o*m+s*h*m,I=b*h*l-d*y*l-b*o*p+s*y*p+d*o*g-s*h*g,C=t*v+i*E+r*A+a*I;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/C;return e[0]=v*L,e[1]=(y*p*a-h*g*a-y*r*x+i*g*x+h*r*m-i*p*m)*L,e[2]=(o*g*a-y*l*a+y*r*c-i*g*c-o*r*m+i*l*m)*L,e[3]=(h*l*a-o*p*a-h*r*c+i*p*c+o*r*x-i*l*x)*L,e[4]=E*L,e[5]=(d*g*a-b*p*a+b*r*x-t*g*x-d*r*m+t*p*m)*L,e[6]=(b*l*a-s*g*a-b*r*c+t*g*c+s*r*m-t*l*m)*L,e[7]=(s*p*a-d*l*a+d*r*c-t*p*c-s*r*x+t*l*x)*L,e[8]=A*L,e[9]=(b*h*a-d*y*a-b*i*x+t*y*x+d*i*m-t*h*m)*L,e[10]=(s*y*a-b*o*a+b*i*c-t*y*c-s*i*m+t*o*m)*L,e[11]=(d*o*a-s*h*a-d*i*c+t*h*c+s*i*x-t*o*x)*L,e[12]=I*L,e[13]=(d*y*r-b*h*r+b*i*p-t*y*p-d*i*g+t*h*g)*L,e[14]=(b*o*r-s*y*r-b*i*l+t*y*l+s*i*g-t*o*g)*L,e[15]=(s*h*r-d*o*r+d*i*l-t*h*l-s*i*p+t*o*p)*L,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,l=e.z,c=a*s,d=a*o;return this.set(c*s+i,c*o-r*l,c*l+r*o,0,c*o+r*l,d*o+i,d*l-r*s,0,c*l-r*o,d*l+r*s,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,d=s+s,h=o+o,p=a*c,x=a*d,b=a*h,y=s*d,g=s*h,m=o*h,v=l*c,E=l*d,A=l*h,I=i.x,C=i.y,L=i.z;return r[0]=(1-(y+m))*I,r[1]=(x+A)*I,r[2]=(b-E)*I,r[3]=0,r[4]=(x-A)*C,r[5]=(1-(p+m))*C,r[6]=(g+v)*C,r[7]=0,r[8]=(b+E)*L,r[9]=(g-v)*L,r[10]=(1-(p+y))*L,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,a=Fl.set(r[0],r[1],r[2]).length(),s=Fl.set(r[4],r[5],r[6]).length(),o=Fl.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],va.copy(this);let c=1/a,d=1/s,h=1/o;return va.elements[0]*=c,va.elements[1]*=c,va.elements[2]*=c,va.elements[4]*=d,va.elements[5]*=d,va.elements[6]*=d,va.elements[8]*=h,va.elements[9]*=h,va.elements[10]*=h,t.setFromRotationMatrix(va),i.x=a,i.y=s,i.z=o,this}makePerspective(e,t,i,r,a,s,o=Va){let l=this.elements,c=2*a/(t-e),d=2*a/(i-r),h=(t+e)/(t-e),p=(i+r)/(i-r),x,b;if(o===Va)x=-(s+a)/(s-a),b=-2*s*a/(s-a);else if(o===Of)x=-s/(s-a),b=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=Va){let l=this.elements,c=1/(t-e),d=1/(i-r),h=1/(s-a),p=(t+e)*c,x=(i+r)*d,b,y;if(o===Va)b=(s+a)*h,y=-2*h;else if(o===Of)b=a*h,y=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-x,l[2]=0,l[6]=0,l[10]=y,l[14]=-b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Fl=new J,va=new dn,Ox=new J(0,0,0),$x=new J(1,1,1),Js=new J,jc=new J,Nr=new J,Sm=new dn,Tm=new As,Oa=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],d=r[9],h=r[2],p=r[6],x=r[10];switch(t){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,x),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,x),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,x),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-Qt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Sm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tm.setFromEuler(this),this.setFromQuaternion(Tm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oa.DEFAULT_ORDER="XYZ";var ql=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zx=0,Am=new J,Bl=new As,gs=new dn,ed=new J,If=new J,Xx=new J,Gx=new As,Dm=new J(1,0,0),Em=new J(0,1,0),wm=new J(0,0,1),Cm={type:"added"},Yx={type:"removed"},kl={type:"childadded",child:null},r0={type:"childremoved",child:null},dr=class n extends Ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=rf(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new J,t=new Oa,i=new As,r=new J(1,1,1);function a(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new dn},normalMatrix:{value:new vt}}),this.matrix=new dn,this.matrixWorld=new dn,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ql,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bl.setFromAxisAngle(e,t),this.quaternion.multiply(Bl),this}rotateOnWorldAxis(e,t){return Bl.setFromAxisAngle(e,t),this.quaternion.premultiply(Bl),this}rotateX(e){return this.rotateOnAxis(Dm,e)}rotateY(e){return this.rotateOnAxis(Em,e)}rotateZ(e){return this.rotateOnAxis(wm,e)}translateOnAxis(e,t){return Am.copy(e).applyQuaternion(this.quaternion),this.position.add(Am.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dm,e)}translateY(e){return this.translateOnAxis(Em,e)}translateZ(e){return this.translateOnAxis(wm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ed.copy(e):ed.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),If.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gs.lookAt(If,ed,this.up):gs.lookAt(ed,If,this.up),this.quaternion.setFromRotationMatrix(gs),r&&(gs.extractRotation(r.matrixWorld),Bl.setFromRotationMatrix(gs),this.quaternion.premultiply(Bl.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cm),kl.child=e,this.dispatchEvent(kl),kl.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Yx),r0.child=e,this.dispatchEvent(r0),r0.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gs.multiply(e.parent.matrixWorld)),e.applyMatrix4(gs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cm),kl.child=e,this.dispatchEvent(kl),kl.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(If,e,Xx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(If,Gx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let h=l[c];a(e.shapes,h)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),d=s(e.images),h=s(e.shapes),p=s(e.skeletons),x=s(e.animations),b=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),p.length>0&&(i.skeletons=p),x.length>0&&(i.animations=x),b.length>0&&(i.nodes=b)}return i.object=r,i;function s(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};dr.DEFAULT_UP=new J(0,1,0);dr.DEFAULT_MATRIX_AUTO_UPDATE=!0;dr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Sa=new J,Ms=new J,a0=new J,bs=new J,Hl=new J,Nl=new J,Pm=new J,s0=new J,o0=new J,l0=new J,f0=new ci,c0=new ci,d0=new ci,ys=class n{constructor(e=new J,t=new J,i=new J){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Sa.subVectors(e,t),r.cross(Sa);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){Sa.subVectors(r,t),Ms.subVectors(i,t),a0.subVectors(e,t);let s=Sa.dot(Sa),o=Sa.dot(Ms),l=Sa.dot(a0),c=Ms.dot(Ms),d=Ms.dot(a0),h=s*c-o*o;if(h===0)return a.set(0,0,0),null;let p=1/h,x=(c*l-o*d)*p,b=(s*d-o*l)*p;return a.set(1-x-b,b,x)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,bs)===null?!1:bs.x>=0&&bs.y>=0&&bs.x+bs.y<=1}static getInterpolation(e,t,i,r,a,s,o,l){return this.getBarycoord(e,t,i,r,bs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,bs.x),l.addScaledVector(s,bs.y),l.addScaledVector(o,bs.z),l)}static getInterpolatedAttribute(e,t,i,r,a,s){return f0.setScalar(0),c0.setScalar(0),d0.setScalar(0),f0.fromBufferAttribute(e,t),c0.fromBufferAttribute(e,i),d0.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(f0,a.x),s.addScaledVector(c0,a.y),s.addScaledVector(d0,a.z),s}static isFrontFacing(e,t,i,r){return Sa.subVectors(i,t),Ms.subVectors(e,t),Sa.cross(Ms).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Sa.subVectors(this.c,this.b),Ms.subVectors(this.a,this.b),Sa.cross(Ms).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;Hl.subVectors(r,i),Nl.subVectors(a,i),s0.subVectors(e,i);let l=Hl.dot(s0),c=Nl.dot(s0);if(l<=0&&c<=0)return t.copy(i);o0.subVectors(e,r);let d=Hl.dot(o0),h=Nl.dot(o0);if(d>=0&&h<=d)return t.copy(r);let p=l*h-d*c;if(p<=0&&l>=0&&d<=0)return s=l/(l-d),t.copy(i).addScaledVector(Hl,s);l0.subVectors(e,a);let x=Hl.dot(l0),b=Nl.dot(l0);if(b>=0&&x<=b)return t.copy(a);let y=x*c-l*b;if(y<=0&&c>=0&&b<=0)return o=c/(c-b),t.copy(i).addScaledVector(Nl,o);let g=d*b-x*h;if(g<=0&&h-d>=0&&x-b>=0)return Pm.subVectors(a,r),o=(h-d)/(h-d+(x-b)),t.copy(r).addScaledVector(Pm,o);let m=1/(g+y+p);return s=y*m,o=p*m,t.copy(i).addScaledVector(Hl,s).addScaledVector(Nl,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},B2={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qs={h:0,s:0,l:0},td={h:0,s:0,l:0};function u0(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ot=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Or){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,an.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=an.workingColorSpace){return this.r=e,this.g=t,this.b=i,an.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=an.workingColorSpace){if(e=O0(e,1),t=Qt(t,0,1),i=Qt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=u0(s,a,e+1/3),this.g=u0(s,a,e),this.b=u0(s,a,e-1/3)}return an.toWorkingColorSpace(this,r),this}setStyle(e,t=Or){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Or){let i=B2[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_s(e.r),this.g=_s(e.g),this.b=_s(e.b),this}copyLinearToSRGB(e){return this.r=Yl(e.r),this.g=Yl(e.g),this.b=Yl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Or){return an.fromWorkingColorSpace(Wi.copy(this),e),Math.round(Qt(Wi.r*255,0,255))*65536+Math.round(Qt(Wi.g*255,0,255))*256+Math.round(Qt(Wi.b*255,0,255))}getHexString(e=Or){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=an.workingColorSpace){an.fromWorkingColorSpace(Wi.copy(this),t);let i=Wi.r,r=Wi.g,a=Wi.b,s=Math.max(i,r,a),o=Math.min(i,r,a),l,c,d=(o+s)/2;if(o===s)l=0,c=0;else{let h=s-o;switch(c=d<=.5?h/(s+o):h/(2-s-o),s){case i:l=(r-a)/h+(r<a?6:0);break;case r:l=(a-i)/h+2;break;case a:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=an.workingColorSpace){return an.fromWorkingColorSpace(Wi.copy(this),t),e.r=Wi.r,e.g=Wi.g,e.b=Wi.b,e}getStyle(e=Or){an.fromWorkingColorSpace(Wi.copy(this),e);let t=Wi.r,i=Wi.g,r=Wi.b;return e!==Or?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Qs),this.setHSL(Qs.h+e,Qs.s+t,Qs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Qs),e.getHSL(td);let i=Hf(Qs.h,td.h,t),r=Hf(Qs.s,td.s,t),a=Hf(Qs.l,td.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wi=new Ot;Ot.NAMES=B2;var Wx=0,eo=class extends Ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wx++}),this.uuid=rf(),this.name="",this.type="Material",this.blending=Oo,this.side=vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bd,this.blendDst=yd,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=No,this.stencilZFail=No,this.stencilZPass=No,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Oo&&(i.blending=this.blending),this.side!==vs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==bd&&(i.blendSrc=this.blendSrc),this.blendDst!==yd&&(i.blendDst=this.blendDst),this.blendEquation!==Ks&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ss&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_0&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==No&&(i.stencilFail=this.stencilFail),this.stencilZFail!==No&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==No&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Tr=class extends eo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oa,this.combine=C0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Mi=new J,nd=new Zt,Jx=0,pi=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=v0,this.updateRanges=[],this.gpuType=Aa,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)nd.fromBufferAttribute(this,t),nd.applyMatrix3(e),this.setXY(t,nd.x,nd.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Mi.fromBufferAttribute(this,t),Mi.applyMatrix3(e),this.setXYZ(t,Mi.x,Mi.y,Mi.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Mi.fromBufferAttribute(this,t),Mi.applyMatrix4(e),this.setXYZ(t,Mi.x,Mi.y,Mi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mi.fromBufferAttribute(this,t),Mi.applyNormalMatrix(e),this.setXYZ(t,Mi.x,Mi.y,Mi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mi.fromBufferAttribute(this,t),Mi.transformDirection(e),this.setXYZ(t,Mi.x,Mi.y,Mi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Xl(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=fr(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Xl(t,this.array)),t}setX(e,t){return this.normalized&&(t=fr(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Xl(t,this.array)),t}setY(e,t){return this.normalized&&(t=fr(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Xl(t,this.array)),t}setZ(e,t){return this.normalized&&(t=fr(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Xl(t,this.array)),t}setW(e,t){return this.normalized&&(t=fr(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=fr(t,this.array),i=fr(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=fr(t,this.array),i=fr(i,this.array),r=fr(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=fr(t,this.array),i=fr(i,this.array),r=fr(r,this.array),a=fr(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==v0&&(e.usage=this.usage),e}};var Xf=class extends pi{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Gf=class extends pi{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var fn=class extends pi{constructor(e,t,i){super(new Float32Array(e),t,i)}},Qx=0,ea=new dn,h0=new dr,Vl=new J,Vr=new Ta,Uf=new Ta,Li=new J,mi=class n extends Ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qx++}),this.uuid=rf(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(z0(e)?Gf:Xf)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new vt().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ea.makeRotationFromQuaternion(e),this.applyMatrix4(ea),this}rotateX(e){return ea.makeRotationX(e),this.applyMatrix4(ea),this}rotateY(e){return ea.makeRotationY(e),this.applyMatrix4(ea),this}rotateZ(e){return ea.makeRotationZ(e),this.applyMatrix4(ea),this}translate(e,t,i){return ea.makeTranslation(e,t,i),this.applyMatrix4(ea),this}scale(e,t,i){return ea.makeScale(e,t,i),this.applyMatrix4(ea),this}lookAt(e){return h0.lookAt(e),h0.updateMatrix(),this.applyMatrix4(h0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vl).negate(),this.translate(Vl.x,Vl.y,Vl.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new fn(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ta);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];Vr.setFromBufferAttribute(a),this.morphTargetsRelative?(Li.addVectors(this.boundingBox.min,Vr.min),this.boundingBox.expandByPoint(Li),Li.addVectors(this.boundingBox.max,Vr.max),this.boundingBox.expandByPoint(Li)):(this.boundingBox.expandByPoint(Vr.min),this.boundingBox.expandByPoint(Vr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ds);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){let i=this.boundingSphere.center;if(Vr.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];Uf.setFromBufferAttribute(o),this.morphTargetsRelative?(Li.addVectors(Vr.min,Uf.min),Vr.expandByPoint(Li),Li.addVectors(Vr.max,Uf.max),Vr.expandByPoint(Li)):(Vr.expandByPoint(Uf.min),Vr.expandByPoint(Uf.max))}Vr.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)Li.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(Li));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Li.fromBufferAttribute(o,c),l&&(Vl.fromBufferAttribute(e,c),Li.add(Vl)),r=Math.max(r,i.distanceToSquared(Li))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pi(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let F=0;F<i.count;F++)o[F]=new J,l[F]=new J;let c=new J,d=new J,h=new J,p=new Zt,x=new Zt,b=new Zt,y=new J,g=new J;function m(F,D,f){c.fromBufferAttribute(i,F),d.fromBufferAttribute(i,D),h.fromBufferAttribute(i,f),p.fromBufferAttribute(a,F),x.fromBufferAttribute(a,D),b.fromBufferAttribute(a,f),d.sub(c),h.sub(c),x.sub(p),b.sub(p);let M=1/(x.x*b.y-b.x*x.y);isFinite(M)&&(y.copy(d).multiplyScalar(b.y).addScaledVector(h,-x.y).multiplyScalar(M),g.copy(h).multiplyScalar(x.x).addScaledVector(d,-b.x).multiplyScalar(M),o[F].add(y),o[D].add(y),o[f].add(y),l[F].add(g),l[D].add(g),l[f].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let F=0,D=v.length;F<D;++F){let f=v[F],M=f.start,S=f.count;for(let _=M,P=M+S;_<P;_+=3)m(e.getX(_+0),e.getX(_+1),e.getX(_+2))}let E=new J,A=new J,I=new J,C=new J;function L(F){I.fromBufferAttribute(r,F),C.copy(I);let D=o[F];E.copy(D),E.sub(I.multiplyScalar(I.dot(D))).normalize(),A.crossVectors(C,D);let M=A.dot(l[F])<0?-1:1;s.setXYZW(F,E.x,E.y,E.z,M)}for(let F=0,D=v.length;F<D;++F){let f=v[F],M=f.start,S=f.count;for(let _=M,P=M+S;_<P;_+=3)L(e.getX(_+0)),L(e.getX(_+1)),L(e.getX(_+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new pi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,x=i.count;p<x;p++)i.setXYZ(p,0,0,0);let r=new J,a=new J,s=new J,o=new J,l=new J,c=new J,d=new J,h=new J;if(e)for(let p=0,x=e.count;p<x;p+=3){let b=e.getX(p+0),y=e.getX(p+1),g=e.getX(p+2);r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,y),s.fromBufferAttribute(t,g),d.subVectors(s,a),h.subVectors(r,a),d.cross(h),o.fromBufferAttribute(i,b),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),o.add(d),l.add(d),c.add(d),i.setXYZ(b,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,x=t.count;p<x;p+=3)r.fromBufferAttribute(t,p+0),a.fromBufferAttribute(t,p+1),s.fromBufferAttribute(t,p+2),d.subVectors(s,a),h.subVectors(r,a),d.cross(h),i.setXYZ(p+0,d.x,d.y,d.z),i.setXYZ(p+1,d.x,d.y,d.z),i.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Li.fromBufferAttribute(e,t),Li.normalize(),e.setXYZ(t,Li.x,Li.y,Li.z)}toNonIndexed(){function e(o,l){let c=o.array,d=o.itemSize,h=o.normalized,p=new c.constructor(l.length*d),x=0,b=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?x=l[y]*o.data.stride+o.offset:x=l[y]*d;for(let m=0;m<d;m++)p[b++]=c[x++]}return new pi(p,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let d=0,h=c.length;d<h;d++){let p=c[d],x=e(p,i);l.push(x)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let h=0,p=c.length;h<p;h++){let x=c[h];d.push(x.toJSON(e.data))}d.length>0&&(r[l]=d,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let d=r[c];this.setAttribute(c,d.clone(t))}let a=e.morphAttributes;for(let c in a){let d=[],h=a[c];for(let p=0,x=h.length;p<x;p++)d.push(h[p].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,d=s.length;c<d;c++){let h=s[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rm=new dn,ko=new Ql,id=new Ds,Lm=new J,rd=new J,ad=new J,sd=new J,p0=new J,od=new J,Im=new J,ld=new J,un=class extends dr{constructor(e=new mi,t=new Tr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){od.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let d=o[l],h=a[l];d!==0&&(p0.fromBufferAttribute(h,e),s?od.addScaledVector(p0,d):od.addScaledVector(p0.sub(t),d))}t.add(od)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),id.copy(i.boundingSphere),id.applyMatrix4(a),ko.copy(e.ray).recast(e.near),!(id.containsPoint(ko.origin)===!1&&(ko.intersectSphere(id,Lm)===null||ko.origin.distanceToSquared(Lm)>(e.far-e.near)**2))&&(Rm.copy(a).invert(),ko.copy(e.ray).applyMatrix4(Rm),!(i.boundingBox!==null&&ko.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ko)))}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,d=a.attributes.uv1,h=a.attributes.normal,p=a.groups,x=a.drawRange;if(o!==null)if(Array.isArray(s))for(let b=0,y=p.length;b<y;b++){let g=p[b],m=s[g.materialIndex],v=Math.max(g.start,x.start),E=Math.min(o.count,Math.min(g.start+g.count,x.start+x.count));for(let A=v,I=E;A<I;A+=3){let C=o.getX(A),L=o.getX(A+1),F=o.getX(A+2);r=fd(this,m,e,i,c,d,h,C,L,F),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let b=Math.max(0,x.start),y=Math.min(o.count,x.start+x.count);for(let g=b,m=y;g<m;g+=3){let v=o.getX(g),E=o.getX(g+1),A=o.getX(g+2);r=fd(this,s,e,i,c,d,h,v,E,A),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(s))for(let b=0,y=p.length;b<y;b++){let g=p[b],m=s[g.materialIndex],v=Math.max(g.start,x.start),E=Math.min(l.count,Math.min(g.start+g.count,x.start+x.count));for(let A=v,I=E;A<I;A+=3){let C=A,L=A+1,F=A+2;r=fd(this,m,e,i,c,d,h,C,L,F),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let b=Math.max(0,x.start),y=Math.min(l.count,x.start+x.count);for(let g=b,m=y;g<m;g+=3){let v=g,E=g+1,A=g+2;r=fd(this,s,e,i,c,d,h,v,E,A),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function qx(n,e,t,i,r,a,s,o){let l;if(e.side===ur?l=i.intersectTriangle(s,a,r,!0,o):l=i.intersectTriangle(r,a,s,e.side===vs,o),l===null)return null;ld.copy(o),ld.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ld);return c<t.near||c>t.far?null:{distance:c,point:ld.clone(),object:n}}function fd(n,e,t,i,r,a,s,o,l,c){n.getVertexPosition(o,rd),n.getVertexPosition(l,ad),n.getVertexPosition(c,sd);let d=qx(n,e,t,i,rd,ad,sd,Im);if(d){let h=new J;ys.getBarycoord(Im,rd,ad,sd,h),r&&(d.uv=ys.getInterpolatedAttribute(r,o,l,c,h,new Zt)),a&&(d.uv1=ys.getInterpolatedAttribute(a,o,l,c,h,new Zt)),s&&(d.normal=ys.getInterpolatedAttribute(s,o,l,c,h,new J),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new J,materialIndex:0};ys.getNormal(rd,ad,sd,p.normal),d.face=p,d.barycoord=h}return d}var to=class n extends mi{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],d=[],h=[],p=0,x=0;b("z","y","x",-1,-1,i,t,e,s,a,0),b("z","y","x",1,-1,i,t,-e,s,a,1),b("x","z","y",1,1,e,i,t,r,s,2),b("x","z","y",1,-1,e,i,-t,r,s,3),b("x","y","z",1,-1,e,t,i,r,a,4),b("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(l),this.setAttribute("position",new fn(c,3)),this.setAttribute("normal",new fn(d,3)),this.setAttribute("uv",new fn(h,2));function b(y,g,m,v,E,A,I,C,L,F,D){let f=A/L,M=I/F,S=A/2,_=I/2,P=C/2,U=L+1,B=F+1,q=0,$=0,de=new J;for(let xe=0;xe<B;xe++){let _e=xe*M-_;for(let Ye=0;Ye<U;Ye++){let Ct=Ye*f-S;de[y]=Ct*v,de[g]=_e*E,de[m]=P,c.push(de.x,de.y,de.z),de[y]=0,de[g]=0,de[m]=C>0?1:-1,d.push(de.x,de.y,de.z),h.push(Ye/L),h.push(1-xe/F),q+=1}}for(let xe=0;xe<F;xe++)for(let _e=0;_e<L;_e++){let Ye=p+_e+U*xe,Ct=p+_e+U*(xe+1),Z=p+(_e+1)+U*(xe+1),he=p+(_e+1)+U*xe;l.push(Ye,Ct,he),l.push(Ct,Z,he),$+=6}o.addGroup(x,$,D),x+=$,p+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ko(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Qi(n){let e={};for(let t=0;t<n.length;t++){let i=Ko(n[t]);for(let r in i)e[r]=i[r]}return e}function Zx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function X0(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:an.workingColorSpace}var k2={clone:Ko,merge:Qi},Kx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zn=class extends eo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kx,this.fragmentShader=jx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ko(e.uniforms),this.uniformsGroups=Zx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Xo=class extends dr{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dn,this.projectionMatrix=new dn,this.projectionMatrixInverse=new dn,this.coordinateSystem=Va}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},qs=new J,Um=new Zt,Fm=new Zt,Ji=class extends Xo{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Wl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Gl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wl*2*Math.atan(Math.tan(Gl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){qs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qs.x,qs.y).multiplyScalar(-e/qs.z),qs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qs.x,qs.y).multiplyScalar(-e/qs.z)}getViewSize(e,t){return this.getViewBounds(e,Um,Fm),t.subVectors(Fm,Um)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Gl*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ol=-90,$l=1,Dd=class extends dr{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ji(Ol,$l,e,t);r.layers=this.layers,this.add(r);let a=new Ji(Ol,$l,e,t);a.layers=this.layers,this.add(a);let s=new Ji(Ol,$l,e,t);s.layers=this.layers,this.add(s);let o=new Ji(Ol,$l,e,t);o.layers=this.layers,this.add(o);let l=new Ji(Ol,$l,e,t);l.layers=this.layers,this.add(l);let c=new Ji(Ol,$l,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===Va)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Of)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,d]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,r),e.render(t,d),e.setRenderTarget(h,p,x),e.xr.enabled=b,i.texture.needsPMREMUpdate=!0}},Yf=class extends cr{constructor(e,t,i,r,a,s,o,l,c,d){e=e!==void 0?e:[],t=t!==void 0?t:Qo,super(e,t,i,r,a,s,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ed=class extends ta{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Yf(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Di}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new to(5,5,5),a=new zn({name:"CubemapFromEquirect",uniforms:Ko(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ur,blending:Es});a.uniforms.tEquirect.value=t;let s=new un(r,a),o=t.minFilter;return t.minFilter===Ga&&(t.minFilter=Di),new Dd(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,r){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}},Zn=class extends dr{constructor(){super(),this.isGroup=!0,this.type="Group"}},eg={type:"move"},Zl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,i),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],p=d.position.distanceTo(h.position),x=.02,b=.005;c.inputState.pinching&&p>x+b?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=x-b&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(eg)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Zn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var $r=class extends dr{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oa,this.environmentIntensity=1,this.environmentRotation=new Oa,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var no=class extends cr{constructor(e=null,t=1,i=1,r,a,s,o,l,c=Sr,d=Sr,h,p){super(null,s,o,l,c,d,r,a,h,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $a=class extends pi{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},zl=new dn,Bm=new dn,cd=[],km=new Ta,tg=new dn,Ff=new un,Bf=new Ds,Go=class extends un{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $a(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,tg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ta),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,zl),km.copy(e.boundingBox).applyMatrix4(zl),this.boundingBox.union(km)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ds),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,zl),Bf.copy(e.boundingSphere).applyMatrix4(zl),this.boundingSphere.union(Bf)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,s=e*a+1;for(let o=0;o<i.length;o++)i[o]=r[s+o]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Ff.geometry=this.geometry,Ff.material=this.material,Ff.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bf.copy(this.boundingSphere),Bf.applyMatrix4(i),e.ray.intersectsSphere(Bf)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,zl),Bm.multiplyMatrices(i,zl),Ff.matrixWorld=Bm,Ff.raycast(e,cd);for(let s=0,o=cd.length;s<o;s++){let l=cd[s];l.instanceId=a,l.object=this,t.push(l)}cd.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new $a(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new no(new Float32Array(r*this.count),r,this.count,nf,Aa));let a=this.morphTexture.source.data.data,s=0;for(let c=0;c<i.length;c++)s+=i[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=r*e;a[l]=o,a.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},m0=new J,ng=new J,ig=new vt,Na=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=m0.subVectors(i,t).cross(ng.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(m0),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ig.getNormalMatrix(e),r=this.coplanarPoint(m0).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ho=new Ds,dd=new J,Wf=class{constructor(e=new Na,t=new Na,i=new Na,r=new Na,a=new Na,s=new Na){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Va){let i=this.planes,r=e.elements,a=r[0],s=r[1],o=r[2],l=r[3],c=r[4],d=r[5],h=r[6],p=r[7],x=r[8],b=r[9],y=r[10],g=r[11],m=r[12],v=r[13],E=r[14],A=r[15];if(i[0].setComponents(l-a,p-c,g-x,A-m).normalize(),i[1].setComponents(l+a,p+c,g+x,A+m).normalize(),i[2].setComponents(l+s,p+d,g+b,A+v).normalize(),i[3].setComponents(l-s,p-d,g-b,A-v).normalize(),i[4].setComponents(l-o,p-h,g-y,A-E).normalize(),t===Va)i[5].setComponents(l+o,p+h,g+y,A+E).normalize();else if(t===Of)i[5].setComponents(o,h,y,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ho.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ho.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ho)}intersectsSprite(e){return Ho.center.set(0,0,0),Ho.radius=.7071067811865476,Ho.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ho)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(dd.x=r.normal.x>0?e.max.x:e.min.x,dd.y=r.normal.y>0?e.max.y:e.min.y,dd.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(dd)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Kl=class extends eo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},wd=new J,Cd=new J,Hm=new dn,kf=new Ql,ud=new Ds,x0=new J,Nm=new J,Pd=class extends dr{constructor(e=new mi,t=new Kl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)wd.fromBufferAttribute(t,r-1),Cd.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=wd.distanceTo(Cd);e.setAttribute("lineDistance",new fn(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ud.copy(i.boundingSphere),ud.applyMatrix4(r),ud.radius+=a,e.ray.intersectsSphere(ud)===!1)return;Hm.copy(r).invert(),kf.copy(e.ray).applyMatrix4(Hm);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,d=i.index,p=i.attributes.position;if(d!==null){let x=Math.max(0,s.start),b=Math.min(d.count,s.start+s.count);for(let y=x,g=b-1;y<g;y+=c){let m=d.getX(y),v=d.getX(y+1),E=hd(this,e,kf,l,m,v,y);E&&t.push(E)}if(this.isLineLoop){let y=d.getX(b-1),g=d.getX(x),m=hd(this,e,kf,l,y,g,b-1);m&&t.push(m)}}else{let x=Math.max(0,s.start),b=Math.min(p.count,s.start+s.count);for(let y=x,g=b-1;y<g;y+=c){let m=hd(this,e,kf,l,y,y+1,y);m&&t.push(m)}if(this.isLineLoop){let y=hd(this,e,kf,l,b-1,x,b-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function hd(n,e,t,i,r,a,s){let o=n.geometry.attributes.position;if(wd.fromBufferAttribute(o,r),Cd.fromBufferAttribute(o,a),t.distanceSqToSegment(wd,Cd,x0,Nm)>i)return;x0.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(x0);if(!(c<e.near||c>e.far))return{distance:c,point:Nm.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Vm=new J,Om=new J,Jf=class extends Pd{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)Vm.fromBufferAttribute(t,r),Om.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Vm.distanceTo(Om);e.setAttribute("lineDistance",new fn(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Qf=class extends cr{constructor(e,t,i,r,a,s,o,l,c){super(e,t,i,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Yo=class extends cr{constructor(e,t,i,r,a,s,o,l,c,d=Vo){if(d!==Vo&&d!==$o)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===Vo&&(i=Wa),i===void 0&&d===$o&&(i=Zo),super(null,r,a,s,o,l,d,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Sr,this.minFilter=l!==void 0?l:Sr,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Jl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var qf=class n extends mi{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(a);let d=[],h=[],p=[],x=[],b=0,y=[],g=i/2,m=0;v(),s===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(d),this.setAttribute("position",new fn(h,3)),this.setAttribute("normal",new fn(p,3)),this.setAttribute("uv",new fn(x,2));function v(){let A=new J,I=new J,C=0,L=(t-e)/i;for(let F=0;F<=a;F++){let D=[],f=F/a,M=f*(t-e)+e;for(let S=0;S<=r;S++){let _=S/r,P=_*l+o,U=Math.sin(P),B=Math.cos(P);I.x=M*U,I.y=-f*i+g,I.z=M*B,h.push(I.x,I.y,I.z),A.set(U,L,B).normalize(),p.push(A.x,A.y,A.z),x.push(_,1-f),D.push(b++)}y.push(D)}for(let F=0;F<r;F++)for(let D=0;D<a;D++){let f=y[D][F],M=y[D+1][F],S=y[D+1][F+1],_=y[D][F+1];(e>0||D!==0)&&(d.push(f,M,_),C+=3),(t>0||D!==a-1)&&(d.push(M,S,_),C+=3)}c.addGroup(m,C,0),m+=C}function E(A){let I=b,C=new Zt,L=new J,F=0,D=A===!0?e:t,f=A===!0?1:-1;for(let S=1;S<=r;S++)h.push(0,g*f,0),p.push(0,f,0),x.push(.5,.5),b++;let M=b;for(let S=0;S<=r;S++){let P=S/r*l+o,U=Math.cos(P),B=Math.sin(P);L.x=D*B,L.y=g*f,L.z=D*U,h.push(L.x,L.y,L.z),p.push(0,f,0),C.x=U*.5+.5,C.y=B*.5*f+.5,x.push(C.x,C.y),b++}for(let S=0;S<r;S++){let _=I+S,P=M+S;A===!0?d.push(P,P+1,_):d.push(P+1,P,_),F+=3}c.addGroup(m,F,A===!0?1:2),m+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Rd=class n extends mi{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];o(r),c(i),d(),this.setAttribute("position",new fn(a,3)),this.setAttribute("normal",new fn(a.slice(),3)),this.setAttribute("uv",new fn(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let E=new J,A=new J,I=new J;for(let C=0;C<t.length;C+=3)x(t[C+0],E),x(t[C+1],A),x(t[C+2],I),l(E,A,I,v)}function l(v,E,A,I){let C=I+1,L=[];for(let F=0;F<=C;F++){L[F]=[];let D=v.clone().lerp(A,F/C),f=E.clone().lerp(A,F/C),M=C-F;for(let S=0;S<=M;S++)S===0&&F===C?L[F][S]=D:L[F][S]=D.clone().lerp(f,S/M)}for(let F=0;F<C;F++)for(let D=0;D<2*(C-F)-1;D++){let f=Math.floor(D/2);D%2===0?(p(L[F][f+1]),p(L[F+1][f]),p(L[F][f])):(p(L[F][f+1]),p(L[F+1][f+1]),p(L[F+1][f]))}}function c(v){let E=new J;for(let A=0;A<a.length;A+=3)E.x=a[A+0],E.y=a[A+1],E.z=a[A+2],E.normalize().multiplyScalar(v),a[A+0]=E.x,a[A+1]=E.y,a[A+2]=E.z}function d(){let v=new J;for(let E=0;E<a.length;E+=3){v.x=a[E+0],v.y=a[E+1],v.z=a[E+2];let A=g(v)/2/Math.PI+.5,I=m(v)/Math.PI+.5;s.push(A,1-I)}b(),h()}function h(){for(let v=0;v<s.length;v+=6){let E=s[v+0],A=s[v+2],I=s[v+4],C=Math.max(E,A,I),L=Math.min(E,A,I);C>.9&&L<.1&&(E<.2&&(s[v+0]+=1),A<.2&&(s[v+2]+=1),I<.2&&(s[v+4]+=1))}}function p(v){a.push(v.x,v.y,v.z)}function x(v,E){let A=v*3;E.x=e[A+0],E.y=e[A+1],E.z=e[A+2]}function b(){let v=new J,E=new J,A=new J,I=new J,C=new Zt,L=new Zt,F=new Zt;for(let D=0,f=0;D<a.length;D+=9,f+=6){v.set(a[D+0],a[D+1],a[D+2]),E.set(a[D+3],a[D+4],a[D+5]),A.set(a[D+6],a[D+7],a[D+8]),C.set(s[f+0],s[f+1]),L.set(s[f+2],s[f+3]),F.set(s[f+4],s[f+5]),I.copy(v).add(E).add(A).divideScalar(3);let M=g(I);y(C,f+0,v,M),y(L,f+2,E,M),y(F,f+4,A,M)}}function y(v,E,A,I){I<0&&v.x===1&&(s[E]=v.x-1),A.x===0&&A.z===0&&(s[E]=I/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Zf=class n extends Rd{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],s=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,s,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},pd=new J,md=new J,g0=new J,xd=new ys,Kf=class extends mi{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(Gl*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],d=["a","b","c"],h=new Array(3),p={},x=[];for(let b=0;b<l;b+=3){s?(c[0]=s.getX(b),c[1]=s.getX(b+1),c[2]=s.getX(b+2)):(c[0]=b,c[1]=b+1,c[2]=b+2);let{a:y,b:g,c:m}=xd;if(y.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),xd.getNormal(g0),h[0]=`${Math.round(y.x*r)},${Math.round(y.y*r)},${Math.round(y.z*r)}`,h[1]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,h[2]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let v=0;v<3;v++){let E=(v+1)%3,A=h[v],I=h[E],C=xd[d[v]],L=xd[d[E]],F=`${A}_${I}`,D=`${I}_${A}`;D in p&&p[D]?(g0.dot(p[D].normal)<=a&&(x.push(C.x,C.y,C.z),x.push(L.x,L.y,L.z)),p[D]=null):F in p||(p[F]={index0:c[v],index1:c[E],normal:g0.clone()})}}for(let b in p)if(p[b]){let{index0:y,index1:g}=p[b];pd.fromBufferAttribute(o,y),md.fromBufferAttribute(o,g),x.push(pd.x,pd.y,pd.z),x.push(md.x,md.y,md.z)}this.setAttribute("position",new fn(x,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var bi=class n extends mi{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,d=l+1,h=e/o,p=t/l,x=[],b=[],y=[],g=[];for(let m=0;m<d;m++){let v=m*p-s;for(let E=0;E<c;E++){let A=E*h-a;b.push(A,-v,0),y.push(0,0,1),g.push(E/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let E=v+c*m,A=v+c*(m+1),I=v+1+c*(m+1),C=v+1+c*m;x.push(E,A,C),x.push(A,I,C)}this.setIndex(x),this.setAttribute("position",new fn(b,3)),this.setAttribute("normal",new fn(y,3)),this.setAttribute("uv",new fn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},jf=class n extends mi{constructor(e=.5,t=1,i=32,r=1,a=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i),r=Math.max(1,r);let o=[],l=[],c=[],d=[],h=e,p=(t-e)/r,x=new J,b=new Zt;for(let y=0;y<=r;y++){for(let g=0;g<=i;g++){let m=a+g/i*s;x.x=h*Math.cos(m),x.y=h*Math.sin(m),l.push(x.x,x.y,x.z),c.push(0,0,1),b.x=(x.x/t+1)/2,b.y=(x.y/t+1)/2,d.push(b.x,b.y)}h+=p}for(let y=0;y<r;y++){let g=y*(i+1);for(let m=0;m<i;m++){let v=m+g,E=v,A=v+i+1,I=v+i+2,C=v+1;o.push(E,A,C),o.push(A,I,C)}}this.setIndex(o),this.setAttribute("position",new fn(l,3)),this.setAttribute("normal",new fn(c,3)),this.setAttribute("uv",new fn(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ec=class n extends mi{constructor(e=1,t=.4,i=12,r=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);let s=[],o=[],l=[],c=[],d=new J,h=new J,p=new J;for(let x=0;x<=i;x++)for(let b=0;b<=r;b++){let y=b/r*a,g=x/i*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(y),h.y=(e+t*Math.cos(g))*Math.sin(y),h.z=t*Math.sin(g),o.push(h.x,h.y,h.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),p.subVectors(h,d).normalize(),l.push(p.x,p.y,p.z),c.push(b/r),c.push(x/i)}for(let x=1;x<=i;x++)for(let b=1;b<=r;b++){let y=(r+1)*x+b-1,g=(r+1)*(x-1)+b-1,m=(r+1)*(x-1)+b,v=(r+1)*x+b;s.push(y,g,v),s.push(g,m,v)}this.setIndex(s),this.setAttribute("position",new fn(o,3)),this.setAttribute("normal",new fn(l,3)),this.setAttribute("uv",new fn(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ld=class extends eo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Id=class extends eo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function gd(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function rg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Wo=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];n:{e:{let s;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0;break t}break n}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ud=class extends Wo{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:M0,endingEnd:M0}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case b0:a=e,o=2*t-i;break;case y0:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case b0:s=e,l=2*i-t;break;case y0:s=1,l=i+r[1]-r[0];break;default:s=e-1,l=t}let c=(i-t)*.5,d=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*d,this._offsetNext=s*d}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,x=this._weightNext,b=(i-t)/(r-t),y=b*b,g=y*b,m=-p*g+2*p*y-p*b,v=(1+p)*g+(-1.5-2*p)*y+(-.5+p)*b+1,E=(-1-x)*g+(1.5+x)*y+.5*b,A=x*g-x*y;for(let I=0;I!==o;++I)a[I]=m*s[d+I]+v*s[c+I]+E*s[l+I]+A*s[h+I];return a}},Fd=class extends Wo{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=(i-t)/(r-t),h=1-d;for(let p=0;p!==o;++p)a[p]=s[c+p]*h+s[l+p]*d;return a}},Bd=class extends Wo{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},na=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gd(t,this.TimeBufferType),this.values=gd(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:gd(e.times,Array),values:gd(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Bd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ud(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Nf:t=this.InterpolantFactoryMethodDiscrete;break;case vd:t=this.InterpolantFactoryMethodLinear;break;case Md:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Nf;case this.InterpolantFactoryMethodLinear:return vd;case this.InterpolantFactoryMethodSmooth:return Md}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&rg(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Md,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o],d=e[o+1];if(c!==d&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*i,p=h-i,x=h+i;for(let b=0;b!==i;++b){let y=t[h+b];if(y!==t[p+b]||y!==t[x+b]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let h=o*i,p=s*i;for(let x=0;x!==i;++x)t[p+x]=t[h+x]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,l=s*i,c=0;c!==i;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};na.prototype.TimeBufferType=Float32Array;na.prototype.ValueBufferType=Float32Array;na.prototype.DefaultInterpolation=vd;var io=class extends na{constructor(e,t,i){super(e,t,i)}};io.prototype.ValueTypeName="bool";io.prototype.ValueBufferType=Array;io.prototype.DefaultInterpolation=Nf;io.prototype.InterpolantFactoryMethodLinear=void 0;io.prototype.InterpolantFactoryMethodSmooth=void 0;var kd=class extends na{};kd.prototype.ValueTypeName="color";var Hd=class extends na{};Hd.prototype.ValueTypeName="number";var Nd=class extends Wo{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let d=c+o;c!==d;c+=4)As.slerpFlat(a,0,s,c-o,s,c,l);return a}},tc=class extends na{InterpolantFactoryMethodLinear(e){return new Nd(this.times,this.values,this.getValueSize(),e)}};tc.prototype.ValueTypeName="quaternion";tc.prototype.InterpolantFactoryMethodSmooth=void 0;var ro=class extends na{constructor(e,t,i){super(e,t,i)}};ro.prototype.ValueTypeName="string";ro.prototype.ValueBufferType=Array;ro.prototype.DefaultInterpolation=Nf;ro.prototype.InterpolantFactoryMethodLinear=void 0;ro.prototype.InterpolantFactoryMethodSmooth=void 0;var Vd=class extends na{};Vd.prototype.ValueTypeName="vector";var Od=class{constructor(e,t,i){let r=this,a=!1,s=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(d){o++,a===!1&&r.onStart!==void 0&&r.onStart(d,s,o),a=!0},this.itemEnd=function(d){s++,r.onProgress!==void 0&&r.onProgress(d,s,o),s===o&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){let h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,p=c.length;h<p;h+=2){let x=c[h],b=c[h+1];if(x.global&&(x.lastIndex=0),x.test(d))return b}return null}}},H2=new Od,$d=class{constructor(e){this.manager=e!==void 0?e:H2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};$d.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jo=class extends Xo{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var nc=class extends mi{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var zd=class extends Ji{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var G0="\\[\\]\\.:\\/",ag=new RegExp("["+G0+"]","g"),Y0="[^"+G0+"]",sg="[^"+G0.replace("\\.","")+"]",og=/((?:WC+[\/:])*)/.source.replace("WC",Y0),lg=/(WCOD+)?/.source.replace("WCOD",sg),fg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Y0),cg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Y0),dg=new RegExp("^"+og+lg+fg+cg+"$"),ug=["material","materials","bones","map"],S0=class{constructor(e,t,i){let r=i||$n.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},$n=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ag,"")}static parseTrackName(e){let t=dg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);ug.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let s=e[r];if(s===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$n.Composite=S0;$n.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$n.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$n.prototype.GetterByBindingType=[$n.prototype._getValue_direct,$n.prototype._getValue_array,$n.prototype._getValue_arrayElement,$n.prototype._getValue_toArray];$n.prototype.SetterByBindingTypeAndVersioning=[[$n.prototype._setValue_direct,$n.prototype._setValue_direct_setNeedsUpdate,$n.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$n.prototype._setValue_array,$n.prototype._setValue_array_setNeedsUpdate,$n.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$n.prototype._setValue_arrayElement,$n.prototype._setValue_arrayElement_setNeedsUpdate,$n.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$n.prototype._setValue_fromArray,$n.prototype._setValue_fromArray_setNeedsUpdate,$n.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Nv=new Float32Array(1);var $m=new dn,ic=class{constructor(e,t,i=0,r=1/0){this.ray=new Ql(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new ql,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return $m.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($m),this}intersectObject(e,t=!0,i=[]){return T0(e,this,i,t),i.sort(zm),i}intersectObjects(e,t=!0,i=[]){for(let r=0,a=e.length;r<a;r++)T0(e[r],this,i,t);return i.sort(zm),i}};function zm(n,e){return n.distance-e.distance}function T0(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let a=n.children;for(let s=0,o=a.length;s<o;s++)T0(a[s],e,t,!0)}}function W0(n,e,t,i){let r=hg(i);switch(t){case U0:return n*e;case B0:return n*e;case k0:return n*e*2;case nf:return n*e/r.components*r.byteLength;case nu:return n*e/r.components*r.byteLength;case H0:return n*e*2/r.components*r.byteLength;case iu:return n*e*2/r.components*r.byteLength;case F0:return n*e*3/r.components*r.byteLength;case Ar:return n*e*4/r.components*r.byteLength;case ru:return n*e*4/r.components*r.byteLength;case oc:case lc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fc:case cc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case su:case lu:return Math.max(n,16)*Math.max(e,8)/4;case au:case ou:return Math.max(n,8)*Math.max(e,8)/2;case fu:case cu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case du:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case uu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case pu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case mu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case xu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case gu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Mu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case bu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case yu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case _u:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case vu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Su:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Tu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Au:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case dc:case Du:case Eu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case N0:case wu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Cu:case Pu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hg(n){switch(n){case Ya:case R0:return{byteLength:1,components:1};case ef:case L0:case tf:return{byteLength:2,components:1};case eu:case tu:return{byteLength:2,components:4};case Wa:case jd:case Aa:return{byteLength:4,components:1};case I0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"174"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="174");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function l3(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function mg(n){let e=new WeakMap;function t(o,l){let c=o.array,d=o.usage,h=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,d),o.onUploadCallback();let x;if(c instanceof Float32Array)x=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?x=n.HALF_FLOAT:x=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)x=n.SHORT;else if(c instanceof Uint32Array)x=n.UNSIGNED_INT;else if(c instanceof Int32Array)x=n.INT;else if(c instanceof Int8Array)x=n.BYTE;else if(c instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:x,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){let d=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,d);else{h.sort((x,b)=>x.start-b.start);let p=0;for(let x=1;x<h.length;x++){let b=h[p],y=h[x];y.start<=b.start+b.count+1?b.count=Math.max(b.count,y.start+y.count-b.start):(++p,h[p]=y)}h.length=p+1;for(let x=0,b=h.length;x<b;x++){let y=h[x];n.bufferSubData(c,y.start*d.BYTES_PER_ELEMENT,d,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:a,update:s}}var xg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Mg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_g=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Sg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ag=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Eg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Cg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Pg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ng=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Vg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Og=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,$g=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Qg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Zg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,jg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,e5=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,t5=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n5=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,i5=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,r5=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a5=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s5=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,o5=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,l5=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,f5=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,c5=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d5=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u5=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h5=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,p5=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,m5=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,x5=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,g5=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M5=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b5=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y5=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_5=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v5=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S5=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,T5=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,A5=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,D5=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,E5=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w5=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,C5=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,P5=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R5=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,L5=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I5=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,U5=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,F5=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B5=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k5=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,H5=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,N5=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V5=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O5=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$5=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z5=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,X5=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,G5=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y5=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W5=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,J5=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q5=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q5=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z5=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,K5=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,j5=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,eM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,tM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nM=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,iM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rM=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,aM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,oM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lM=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,fM=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,cM=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,dM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,hM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,pM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xM=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,MM=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_M=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,vM=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,SM=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,TM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,AM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,DM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,EM=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wM=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,CM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,PM=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,RM=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,LM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,IM=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,UM=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,FM=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,BM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,kM=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,HM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,NM=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,VM=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,OM=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$M=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zM=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,XM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,GM=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,YM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,WM=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,JM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,kt={alphahash_fragment:xg,alphahash_pars_fragment:gg,alphamap_fragment:Mg,alphamap_pars_fragment:bg,alphatest_fragment:yg,alphatest_pars_fragment:_g,aomap_fragment:vg,aomap_pars_fragment:Sg,batching_pars_vertex:Tg,batching_vertex:Ag,begin_vertex:Dg,beginnormal_vertex:Eg,bsdfs:wg,iridescence_fragment:Cg,bumpmap_pars_fragment:Pg,clipping_planes_fragment:Rg,clipping_planes_pars_fragment:Lg,clipping_planes_pars_vertex:Ig,clipping_planes_vertex:Ug,color_fragment:Fg,color_pars_fragment:Bg,color_pars_vertex:kg,color_vertex:Hg,common:Ng,cube_uv_reflection_fragment:Vg,defaultnormal_vertex:Og,displacementmap_pars_vertex:$g,displacementmap_vertex:zg,emissivemap_fragment:Xg,emissivemap_pars_fragment:Gg,colorspace_fragment:Yg,colorspace_pars_fragment:Wg,envmap_fragment:Jg,envmap_common_pars_fragment:Qg,envmap_pars_fragment:qg,envmap_pars_vertex:Zg,envmap_physical_pars_fragment:l5,envmap_vertex:Kg,fog_vertex:jg,fog_pars_vertex:e5,fog_fragment:t5,fog_pars_fragment:n5,gradientmap_pars_fragment:i5,lightmap_pars_fragment:r5,lights_lambert_fragment:a5,lights_lambert_pars_fragment:s5,lights_pars_begin:o5,lights_toon_fragment:f5,lights_toon_pars_fragment:c5,lights_phong_fragment:d5,lights_phong_pars_fragment:u5,lights_physical_fragment:h5,lights_physical_pars_fragment:p5,lights_fragment_begin:m5,lights_fragment_maps:x5,lights_fragment_end:g5,logdepthbuf_fragment:M5,logdepthbuf_pars_fragment:b5,logdepthbuf_pars_vertex:y5,logdepthbuf_vertex:_5,map_fragment:v5,map_pars_fragment:S5,map_particle_fragment:T5,map_particle_pars_fragment:A5,metalnessmap_fragment:D5,metalnessmap_pars_fragment:E5,morphinstance_vertex:w5,morphcolor_vertex:C5,morphnormal_vertex:P5,morphtarget_pars_vertex:R5,morphtarget_vertex:L5,normal_fragment_begin:I5,normal_fragment_maps:U5,normal_pars_fragment:F5,normal_pars_vertex:B5,normal_vertex:k5,normalmap_pars_fragment:H5,clearcoat_normal_fragment_begin:N5,clearcoat_normal_fragment_maps:V5,clearcoat_pars_fragment:O5,iridescence_pars_fragment:$5,opaque_fragment:z5,packing:X5,premultiplied_alpha_fragment:G5,project_vertex:Y5,dithering_fragment:W5,dithering_pars_fragment:J5,roughnessmap_fragment:Q5,roughnessmap_pars_fragment:q5,shadowmap_pars_fragment:Z5,shadowmap_pars_vertex:K5,shadowmap_vertex:j5,shadowmask_pars_fragment:eM,skinbase_vertex:tM,skinning_pars_vertex:nM,skinning_vertex:iM,skinnormal_vertex:rM,specularmap_fragment:aM,specularmap_pars_fragment:sM,tonemapping_fragment:oM,tonemapping_pars_fragment:lM,transmission_fragment:fM,transmission_pars_fragment:cM,uv_pars_fragment:dM,uv_pars_vertex:uM,uv_vertex:hM,worldpos_vertex:pM,background_vert:mM,background_frag:xM,backgroundCube_vert:gM,backgroundCube_frag:MM,cube_vert:bM,cube_frag:yM,depth_vert:_M,depth_frag:vM,distanceRGBA_vert:SM,distanceRGBA_frag:TM,equirect_vert:AM,equirect_frag:DM,linedashed_vert:EM,linedashed_frag:wM,meshbasic_vert:CM,meshbasic_frag:PM,meshlambert_vert:RM,meshlambert_frag:LM,meshmatcap_vert:IM,meshmatcap_frag:UM,meshnormal_vert:FM,meshnormal_frag:BM,meshphong_vert:kM,meshphong_frag:HM,meshphysical_vert:NM,meshphysical_frag:VM,meshtoon_vert:OM,meshtoon_frag:$M,points_vert:zM,points_frag:XM,shadow_vert:GM,shadow_frag:YM,sprite_vert:WM,sprite_frag:JM},Ae={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new Zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},Ja={basic:{uniforms:Qi([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:Qi([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ot(0)}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:Qi([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:Qi([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:Qi([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Ot(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:Qi([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:Qi([Ae.points,Ae.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:Qi([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:Qi([Ae.common,Ae.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:Qi([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:Qi([Ae.sprite,Ae.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distanceRGBA:{uniforms:Qi([Ae.common,Ae.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distanceRGBA_vert,fragmentShader:kt.distanceRGBA_frag},shadow:{uniforms:Qi([Ae.lights,Ae.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};Ja.physical={uniforms:Qi([Ja.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new Zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new Zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new Zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};var Lu={r:0,b:0,g:0},jo=new Oa,QM=new dn;function qM(n,e,t,i,r,a,s){let o=new Ot(0),l=a===!0?0:1,c,d,h=null,p=0,x=null;function b(E){let A=E.isScene===!0?E.background:null;return A&&A.isTexture&&(A=(E.backgroundBlurriness>0?t:e).get(A)),A}function y(E){let A=!1,I=b(E);I===null?m(o,l):I&&I.isColor&&(m(I,1),A=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,s):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||A)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(E,A){let I=b(A);I&&(I.isCubeTexture||I.mapping===ac)?(d===void 0&&(d=new un(new to(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:Ko(Ja.backgroundCube.uniforms),vertexShader:Ja.backgroundCube.vertexShader,fragmentShader:Ja.backgroundCube.fragmentShader,side:ur,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(C,L,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),jo.copy(A.backgroundRotation),jo.x*=-1,jo.y*=-1,jo.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(jo.y*=-1,jo.z*=-1),d.material.uniforms.envMap.value=I,d.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(QM.makeRotationFromEuler(jo)),d.material.toneMapped=an.getTransfer(I.colorSpace)!==bn,(h!==I||p!==I.version||x!==n.toneMapping)&&(d.material.needsUpdate=!0,h=I,p=I.version,x=n.toneMapping),d.layers.enableAll(),E.unshift(d,d.geometry,d.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new un(new bi(2,2),new zn({name:"BackgroundMaterial",uniforms:Ko(Ja.background.uniforms),vertexShader:Ja.background.vertexShader,fragmentShader:Ja.background.fragmentShader,side:vs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=an.getTransfer(I.colorSpace)!==bn,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(h!==I||p!==I.version||x!==n.toneMapping)&&(c.material.needsUpdate=!0,h=I,p=I.version,x=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function m(E,A){E.getRGB(Lu,X0(n)),i.buffers.color.setClear(Lu.r,Lu.g,Lu.b,A,s)}function v(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,A=1){o.set(E),l=A,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,m(o,l)},render:y,addToRenderList:g,dispose:v}}function ZM(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=p(null),a=r,s=!1;function o(f,M,S,_,P){let U=!1,B=h(_,S,M);a!==B&&(a=B,c(a.object)),U=x(f,_,S,P),U&&b(f,_,S,P),P!==null&&e.update(P,n.ELEMENT_ARRAY_BUFFER),(U||s)&&(s=!1,A(f,M,S,_),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return n.createVertexArray()}function c(f){return n.bindVertexArray(f)}function d(f){return n.deleteVertexArray(f)}function h(f,M,S){let _=S.wireframe===!0,P=i[f.id];P===void 0&&(P={},i[f.id]=P);let U=P[M.id];U===void 0&&(U={},P[M.id]=U);let B=U[_];return B===void 0&&(B=p(l()),U[_]=B),B}function p(f){let M=[],S=[],_=[];for(let P=0;P<t;P++)M[P]=0,S[P]=0,_[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:S,attributeDivisors:_,object:f,attributes:{},index:null}}function x(f,M,S,_){let P=a.attributes,U=M.attributes,B=0,q=S.getAttributes();for(let $ in q)if(q[$].location>=0){let xe=P[$],_e=U[$];if(_e===void 0&&($==="instanceMatrix"&&f.instanceMatrix&&(_e=f.instanceMatrix),$==="instanceColor"&&f.instanceColor&&(_e=f.instanceColor)),xe===void 0||xe.attribute!==_e||_e&&xe.data!==_e.data)return!0;B++}return a.attributesNum!==B||a.index!==_}function b(f,M,S,_){let P={},U=M.attributes,B=0,q=S.getAttributes();for(let $ in q)if(q[$].location>=0){let xe=U[$];xe===void 0&&($==="instanceMatrix"&&f.instanceMatrix&&(xe=f.instanceMatrix),$==="instanceColor"&&f.instanceColor&&(xe=f.instanceColor));let _e={};_e.attribute=xe,xe&&xe.data&&(_e.data=xe.data),P[$]=_e,B++}a.attributes=P,a.attributesNum=B,a.index=_}function y(){let f=a.newAttributes;for(let M=0,S=f.length;M<S;M++)f[M]=0}function g(f){m(f,0)}function m(f,M){let S=a.newAttributes,_=a.enabledAttributes,P=a.attributeDivisors;S[f]=1,_[f]===0&&(n.enableVertexAttribArray(f),_[f]=1),P[f]!==M&&(n.vertexAttribDivisor(f,M),P[f]=M)}function v(){let f=a.newAttributes,M=a.enabledAttributes;for(let S=0,_=M.length;S<_;S++)M[S]!==f[S]&&(n.disableVertexAttribArray(S),M[S]=0)}function E(f,M,S,_,P,U,B){B===!0?n.vertexAttribIPointer(f,M,S,P,U):n.vertexAttribPointer(f,M,S,_,P,U)}function A(f,M,S,_){y();let P=_.attributes,U=S.getAttributes(),B=M.defaultAttributeValues;for(let q in U){let $=U[q];if($.location>=0){let de=P[q];if(de===void 0&&(q==="instanceMatrix"&&f.instanceMatrix&&(de=f.instanceMatrix),q==="instanceColor"&&f.instanceColor&&(de=f.instanceColor)),de!==void 0){let xe=de.normalized,_e=de.itemSize,Ye=e.get(de);if(Ye===void 0)continue;let Ct=Ye.buffer,Z=Ye.type,he=Ye.bytesPerElement,De=Z===n.INT||Z===n.UNSIGNED_INT||de.gpuType===jd;if(de.isInterleavedBufferAttribute){let ve=de.data,qe=ve.stride,ct=de.offset;if(ve.isInstancedInterleavedBuffer){for(let Ze=0;Ze<$.locationSize;Ze++)m($.location+Ze,ve.meshPerAttribute);f.isInstancedMesh!==!0&&_._maxInstanceCount===void 0&&(_._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Ze=0;Ze<$.locationSize;Ze++)g($.location+Ze);n.bindBuffer(n.ARRAY_BUFFER,Ct);for(let Ze=0;Ze<$.locationSize;Ze++)E($.location+Ze,_e/$.locationSize,Z,xe,qe*he,(ct+_e/$.locationSize*Ze)*he,De)}else{if(de.isInstancedBufferAttribute){for(let ve=0;ve<$.locationSize;ve++)m($.location+ve,de.meshPerAttribute);f.isInstancedMesh!==!0&&_._maxInstanceCount===void 0&&(_._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let ve=0;ve<$.locationSize;ve++)g($.location+ve);n.bindBuffer(n.ARRAY_BUFFER,Ct);for(let ve=0;ve<$.locationSize;ve++)E($.location+ve,_e/$.locationSize,Z,xe,_e*he,_e/$.locationSize*ve*he,De)}}else if(B!==void 0){let xe=B[q];if(xe!==void 0)switch(xe.length){case 2:n.vertexAttrib2fv($.location,xe);break;case 3:n.vertexAttrib3fv($.location,xe);break;case 4:n.vertexAttrib4fv($.location,xe);break;default:n.vertexAttrib1fv($.location,xe)}}}}v()}function I(){F();for(let f in i){let M=i[f];for(let S in M){let _=M[S];for(let P in _)d(_[P].object),delete _[P];delete M[S]}delete i[f]}}function C(f){if(i[f.id]===void 0)return;let M=i[f.id];for(let S in M){let _=M[S];for(let P in _)d(_[P].object),delete _[P];delete M[S]}delete i[f.id]}function L(f){for(let M in i){let S=i[M];if(S[f.id]===void 0)continue;let _=S[f.id];for(let P in _)d(_[P].object),delete _[P];delete S[f.id]}}function F(){D(),s=!0,a!==r&&(a=r,c(a.object))}function D(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:F,resetDefaultState:D,dispose:I,releaseStatesOfGeometry:C,releaseStatesOfProgram:L,initAttributes:y,enableAttribute:g,disableUnusedAttributes:v}}function KM(n,e,t){let i;function r(c){i=c}function a(c,d){n.drawArrays(i,c,d),t.update(d,i,1)}function s(c,d,h){h!==0&&(n.drawArraysInstanced(i,c,d,h),t.update(d,i,h))}function o(c,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,h);let x=0;for(let b=0;b<h;b++)x+=d[b];t.update(x,i,1)}function l(c,d,h,p){if(h===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let b=0;b<c.length;b++)s(c[b],d[b],p[b]);else{x.multiDrawArraysInstancedWEBGL(i,c,0,d,0,p,0,h);let b=0;for(let y=0;y<h;y++)b+=d[y]*p[y];t.update(b,i,1)}}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function jM(n,e,t,i){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(L){return!(L!==Ar&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){let F=L===tf&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==Ya&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Aa&&!F)}function l(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let h=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),A=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=b>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:p,maxTextures:x,maxVertexTextures:b,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:A,vertexTextures:I,maxSamples:C}}function eb(n){let e=this,t=null,i=0,r=!1,a=!1,s=new Na,o=new vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let x=h.length!==0||p||i!==0||r;return r=p,i=h.length,x},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,p){t=d(h,p,0)},this.setState=function(h,p,x){let b=h.clippingPlanes,y=h.clipIntersection,g=h.clipShadows,m=n.get(h);if(!r||b===null||b.length===0||a&&!g)a?d(null):c();else{let v=a?0:i,E=v*4,A=m.clippingState||null;l.value=A,A=d(b,p,E,x);for(let I=0;I!==E;++I)A[I]=t[I];m.clippingState=A,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(h,p,x,b){let y=h!==null?h.length:0,g=null;if(y!==0){if(g=l.value,b!==!0||g===null){let m=x+y*4,v=p.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let E=0,A=x;E!==y;++E,A+=4)s.copy(h[E]).applyMatrix4(v,o),s.normal.toArray(g,A),g[A+3]=s.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}function tb(n){let e=new WeakMap;function t(s,o){return o===qd?s.mapping=Qo:o===Zd&&(s.mapping=qo),s}function i(s){if(s&&s.isTexture){let o=s.mapping;if(o===qd||o===Zd)if(e.has(s)){let l=e.get(s).texture;return t(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let c=new Ed(l.height);return c.fromEquirectangularTexture(n,s),e.set(s,c),s.addEventListener("dispose",r),t(c.texture,s.mapping)}else return null}}return s}function r(s){let o=s.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function a(){e=new WeakMap}return{get:i,dispose:a}}var sf=4,N2=[.125,.215,.35,.446,.526,.582],nl=20,J0=new Jo,V2=new Ot,Q0=null,q0=0,Z0=0,K0=!1,tl=(1+Math.sqrt(5))/2,af=1/tl,O2=[new J(-tl,af,0),new J(tl,af,0),new J(-af,0,tl),new J(af,0,tl),new J(0,tl,-af),new J(0,tl,af),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)],nb=new J,Fu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,a={}){let{size:s=256,position:o=nb}=a;Q0=this._renderer.getRenderTarget(),q0=this._renderer.getActiveCubeFace(),Z0=this._renderer.getActiveMipmapLevel(),K0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=X2(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=z2(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Q0,q0,Z0),this._renderer.xr.enabled=K0,e.scissorTest=!1,Iu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qo||e.mapping===qo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Q0=this._renderer.getRenderTarget(),q0=this._renderer.getActiveCubeFace(),Z0=this._renderer.getActiveMipmapLevel(),K0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Di,minFilter:Di,generateMipmaps:!1,type:tf,format:Ar,colorSpace:zo,depthBuffer:!1},r=$2(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$2(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ib(a)),this._blurMaterial=rb(a,e,t)}return r}_compileMaterial(e){let t=new un(this._lodPlanes[0],e);this._renderer.compile(t,J0)}_sceneToCubeUV(e,t,i,r,a){let l=new Ji(90,1,t,i),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,x=h.toneMapping;h.getClearColor(V2),h.toneMapping=ws,h.autoClear=!1;let b=new Tr({name:"PMREM.Background",side:ur,depthWrite:!1,depthTest:!1}),y=new un(new to,b),g=!1,m=e.background;m?m.isColor&&(b.color.copy(m),e.background=null,g=!0):(b.color.copy(V2),g=!0);for(let v=0;v<6;v++){let E=v%3;E===0?(l.up.set(0,c[v],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+d[v],a.y,a.z)):E===1?(l.up.set(0,0,c[v]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+d[v],a.z)):(l.up.set(0,c[v],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+d[v]));let A=this._cubeSize;Iu(r,E*A,v>2?A:0,A,A),h.setRenderTarget(r),g&&h.render(y,l),h.render(e,l)}y.geometry.dispose(),y.material.dispose(),h.toneMapping=x,h.autoClear=p,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Qo||e.mapping===qo;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=X2()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=z2());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new un(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;let l=this._cubeSize;Iu(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(s,J0)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=O2[(r-a-1)%O2.length];this._blur(e,a-1,a,s,o)}t.autoClear=i}_blur(e,t,i,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,o){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,h=new un(this._lodPlanes[r],c),p=c.uniforms,x=this._sizeLods[i]-1,b=isFinite(a)?Math.PI/(2*x):2*Math.PI/(2*nl-1),y=a/b,g=isFinite(a)?1+Math.floor(d*y):nl;g>nl&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${nl}`);let m=[],v=0;for(let L=0;L<nl;++L){let F=L/y,D=Math.exp(-F*F/2);m.push(D),L===0?v+=D:L<g&&(v+=2*D)}for(let L=0;L<m.length;L++)m[L]=m[L]/v;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=m,p.latitudinal.value=s==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:E}=this;p.dTheta.value=b,p.mipInt.value=E-i;let A=this._sizeLods[r],I=3*A*(r>E-sf?r-E+sf:0),C=4*(this._cubeSize-A);Iu(t,I,C,3*A,2*A),l.setRenderTarget(t),l.render(h,J0)}};function ib(n){let e=[],t=[],i=[],r=n,a=n-sf+1+N2.length;for(let s=0;s<a;s++){let o=Math.pow(2,r);t.push(o);let l=1/o;s>n-sf?l=N2[s-n+sf-1]:s===0&&(l=0),i.push(l);let c=1/(o-2),d=-c,h=1+c,p=[d,d,h,d,h,h,d,d,h,h,d,h],x=6,b=6,y=3,g=2,m=1,v=new Float32Array(y*b*x),E=new Float32Array(g*b*x),A=new Float32Array(m*b*x);for(let C=0;C<x;C++){let L=C%3*2/3-1,F=C>2?0:-1,D=[L,F,0,L+2/3,F,0,L+2/3,F+1,0,L,F,0,L+2/3,F+1,0,L,F+1,0];v.set(D,y*b*C),E.set(p,g*b*C);let f=[C,C,C,C,C,C];A.set(f,m*b*C)}let I=new mi;I.setAttribute("position",new pi(v,y)),I.setAttribute("uv",new pi(E,g)),I.setAttribute("faceIndex",new pi(A,m)),e.push(I),r>sf&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function $2(n,e,t){let i=new ta(n,e,t);return i.texture.mapping=ac,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Iu(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function rb(n,e,t){let i=new Float32Array(nl),r=new J(0,1,0);return new zn({name:"SphericalGaussianBlur",defines:{n:nl,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:lp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Es,depthTest:!1,depthWrite:!1})}function z2(){return new zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Es,depthTest:!1,depthWrite:!1})}function X2(){return new zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Es,depthTest:!1,depthWrite:!1})}function lp(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function ab(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===qd||l===Zd,d=l===Qo||l===qo;if(c||d){let h=e.get(o),p=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new Fu(n)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let x=o.image;return c&&x&&x.height>0||d&&x&&r(x)?(t===null&&(t=new Fu(n)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",a),h.texture):null}}}return o}function r(o){let l=0,c=6;for(let d=0;d<c;d++)o[d]!==void 0&&l++;return l===c}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:s}}function sb(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&ao("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function ob(n,e,t,i){let r={},a=new WeakMap;function s(h){let p=h.target;p.index!==null&&e.remove(p.index);for(let b in p.attributes)e.remove(p.attributes[b]);p.removeEventListener("dispose",s),delete r[p.id];let x=a.get(p);x&&(e.remove(x),a.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(h,p){return r[p.id]===!0||(p.addEventListener("dispose",s),r[p.id]=!0,t.memory.geometries++),p}function l(h){let p=h.attributes;for(let x in p)e.update(p[x],n.ARRAY_BUFFER)}function c(h){let p=[],x=h.index,b=h.attributes.position,y=0;if(x!==null){let v=x.array;y=x.version;for(let E=0,A=v.length;E<A;E+=3){let I=v[E+0],C=v[E+1],L=v[E+2];p.push(I,C,C,L,L,I)}}else if(b!==void 0){let v=b.array;y=b.version;for(let E=0,A=v.length/3-1;E<A;E+=3){let I=E+0,C=E+1,L=E+2;p.push(I,C,C,L,L,I)}}else return;let g=new(z0(p)?Gf:Xf)(p,1);g.version=y;let m=a.get(h);m&&e.remove(m),a.set(h,g)}function d(h){let p=a.get(h);if(p){let x=h.index;x!==null&&p.version<x.version&&c(h)}else c(h);return a.get(h)}return{get:o,update:l,getWireframeAttribute:d}}function lb(n,e,t){let i;function r(p){i=p}let a,s;function o(p){a=p.type,s=p.bytesPerElement}function l(p,x){n.drawElements(i,x,a,p*s),t.update(x,i,1)}function c(p,x,b){b!==0&&(n.drawElementsInstanced(i,x,a,p*s,b),t.update(x,i,b))}function d(p,x,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,x,0,a,p,0,b);let g=0;for(let m=0;m<b;m++)g+=x[m];t.update(g,i,1)}function h(p,x,b,y){if(b===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<p.length;m++)c(p[m]/s,x[m],y[m]);else{g.multiDrawElementsInstancedWEBGL(i,x,0,a,p,0,y,0,b);let m=0;for(let v=0;v<b;v++)m+=x[v]*y[v];t.update(m,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function fb(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,s,o){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function cb(n,e,t){let i=new WeakMap,r=new ci;function a(s,o,l){let c=s.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0,p=i.get(o);if(p===void 0||p.count!==h){let D=function(){L.dispose(),i.delete(o),o.removeEventListener("dispose",D)};p!==void 0&&p.texture.dispose();let x=o.morphAttributes.position!==void 0,b=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],E=0;x===!0&&(E=1),b===!0&&(E=2),y===!0&&(E=3);let A=o.attributes.position.count*E,I=1;A>e.maxTextureSize&&(I=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let C=new Float32Array(A*I*4*h),L=new zf(C,A,I,h);L.type=Aa,L.needsUpdate=!0;let F=E*4;for(let f=0;f<h;f++){let M=g[f],S=m[f],_=v[f],P=A*I*4*f;for(let U=0;U<M.count;U++){let B=U*F;x===!0&&(r.fromBufferAttribute(M,U),C[P+B+0]=r.x,C[P+B+1]=r.y,C[P+B+2]=r.z,C[P+B+3]=0),b===!0&&(r.fromBufferAttribute(S,U),C[P+B+4]=r.x,C[P+B+5]=r.y,C[P+B+6]=r.z,C[P+B+7]=0),y===!0&&(r.fromBufferAttribute(_,U),C[P+B+8]=r.x,C[P+B+9]=r.y,C[P+B+10]=r.z,C[P+B+11]=_.itemSize===4?r.w:1)}}p={count:h,texture:L,size:new Zt(A,I)},i.set(o,p),o.addEventListener("dispose",D)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let x=0;for(let y=0;y<c.length;y++)x+=c[y];let b=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(n,"morphTargetBaseInfluence",b),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:a}}function db(n,e,t,i){let r=new WeakMap;function a(l){let c=i.render.frame,d=l.geometry,h=e.get(l,d);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return h}function s(){r=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:s}}var f3=new cr,G2=new Yo(1,1),c3=new zf,d3=new Ad,u3=new Yf,Y2=[],W2=[],J2=new Float32Array(16),Q2=new Float32Array(9),q2=new Float32Array(4);function lf(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=Y2[r];if(a===void 0&&(a=new Float32Array(r),Y2[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function Ei(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function wi(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ku(n,e){let t=W2[e];t===void 0&&(t=new Int32Array(e),W2[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ub(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function hb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ei(t,e))return;n.uniform2fv(this.addr,e),wi(t,e)}}function pb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ei(t,e))return;n.uniform3fv(this.addr,e),wi(t,e)}}function mb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ei(t,e))return;n.uniform4fv(this.addr,e),wi(t,e)}}function xb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ei(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),wi(t,e)}else{if(Ei(t,i))return;q2.set(i),n.uniformMatrix2fv(this.addr,!1,q2),wi(t,i)}}function gb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ei(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),wi(t,e)}else{if(Ei(t,i))return;Q2.set(i),n.uniformMatrix3fv(this.addr,!1,Q2),wi(t,i)}}function Mb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ei(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),wi(t,e)}else{if(Ei(t,i))return;J2.set(i),n.uniformMatrix4fv(this.addr,!1,J2),wi(t,i)}}function bb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function yb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ei(t,e))return;n.uniform2iv(this.addr,e),wi(t,e)}}function _b(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ei(t,e))return;n.uniform3iv(this.addr,e),wi(t,e)}}function vb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ei(t,e))return;n.uniform4iv(this.addr,e),wi(t,e)}}function Sb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Tb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ei(t,e))return;n.uniform2uiv(this.addr,e),wi(t,e)}}function Ab(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ei(t,e))return;n.uniform3uiv(this.addr,e),wi(t,e)}}function Db(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ei(t,e))return;n.uniform4uiv(this.addr,e),wi(t,e)}}function Eb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a;this.type===n.SAMPLER_2D_SHADOW?(G2.compareFunction=uc,a=G2):a=f3,t.setTexture2D(e||a,r)}function wb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||d3,r)}function Cb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||u3,r)}function Pb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||c3,r)}function Rb(n){switch(n){case 5126:return ub;case 35664:return hb;case 35665:return pb;case 35666:return mb;case 35674:return xb;case 35675:return gb;case 35676:return Mb;case 5124:case 35670:return bb;case 35667:case 35671:return yb;case 35668:case 35672:return _b;case 35669:case 35673:return vb;case 5125:return Sb;case 36294:return Tb;case 36295:return Ab;case 36296:return Db;case 35678:case 36198:case 36298:case 36306:case 35682:return Eb;case 35679:case 36299:case 36307:return wb;case 35680:case 36300:case 36308:case 36293:return Cb;case 36289:case 36303:case 36311:case 36292:return Pb}}function Lb(n,e){n.uniform1fv(this.addr,e)}function Ib(n,e){let t=lf(e,this.size,2);n.uniform2fv(this.addr,t)}function Ub(n,e){let t=lf(e,this.size,3);n.uniform3fv(this.addr,t)}function Fb(n,e){let t=lf(e,this.size,4);n.uniform4fv(this.addr,t)}function Bb(n,e){let t=lf(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function kb(n,e){let t=lf(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Hb(n,e){let t=lf(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Nb(n,e){n.uniform1iv(this.addr,e)}function Vb(n,e){n.uniform2iv(this.addr,e)}function Ob(n,e){n.uniform3iv(this.addr,e)}function $b(n,e){n.uniform4iv(this.addr,e)}function zb(n,e){n.uniform1uiv(this.addr,e)}function Xb(n,e){n.uniform2uiv(this.addr,e)}function Gb(n,e){n.uniform3uiv(this.addr,e)}function Yb(n,e){n.uniform4uiv(this.addr,e)}function Wb(n,e,t){let i=this.cache,r=e.length,a=ku(t,r);Ei(i,a)||(n.uniform1iv(this.addr,a),wi(i,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||f3,a[s])}function Jb(n,e,t){let i=this.cache,r=e.length,a=ku(t,r);Ei(i,a)||(n.uniform1iv(this.addr,a),wi(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||d3,a[s])}function Qb(n,e,t){let i=this.cache,r=e.length,a=ku(t,r);Ei(i,a)||(n.uniform1iv(this.addr,a),wi(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||u3,a[s])}function qb(n,e,t){let i=this.cache,r=e.length,a=ku(t,r);Ei(i,a)||(n.uniform1iv(this.addr,a),wi(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||c3,a[s])}function Zb(n){switch(n){case 5126:return Lb;case 35664:return Ib;case 35665:return Ub;case 35666:return Fb;case 35674:return Bb;case 35675:return kb;case 35676:return Hb;case 5124:case 35670:return Nb;case 35667:case 35671:return Vb;case 35668:case 35672:return Ob;case 35669:case 35673:return $b;case 5125:return zb;case 36294:return Xb;case 36295:return Gb;case 36296:return Yb;case 35678:case 36198:case 36298:case 36306:case 35682:return Wb;case 35679:case 36299:case 36307:return Jb;case 35680:case 36300:case 36308:case 36293:return Qb;case 36289:case 36303:case 36311:case 36292:return qb}}var ep=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Rb(t.type)}},tp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zb(t.type)}},np=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},j0=/(\w+)(\])?(\[|\.)?/g;function Z2(n,e){n.seq.push(e),n.map[e.id]=e}function Kb(n,e,t){let i=n.name,r=i.length;for(j0.lastIndex=0;;){let a=j0.exec(i),s=j0.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===r){Z2(t,c===void 0?new ep(o,n,e):new tp(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new np(o),Z2(t,h)),t=h}}}var of=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r),s=e.getUniformLocation(t,a.name);Kb(a,s,this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function K2(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var jb=37297,ey=0;function ty(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){let o=s+1;i.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return i.join(`
`)}var j2=new vt;function ny(n){an._getMatrix(j2,an.workingColorSpace,n);let e=`mat3( ${j2.elements.map(t=>t.toFixed(4))} )`;switch(an.getTransfer(n)){case Vf:return[e,"LinearTransferOETF"];case bn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function e3(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ty(n.getShaderSource(e),s)}else return r}function iy(n,e){let t=ny(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ry(n,e){let t;switch(e){case h2:t="Linear";break;case p2:t="Reinhard";break;case m2:t="Cineon";break;case x2:t="ACESFilmic";break;case M2:t="AgX";break;case b2:t="Neutral";break;case g2:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Uu=new J;function ay(){an.getLuminanceCoefficients(Uu);let n=Uu.x.toFixed(4),e=Uu.y.toFixed(4),t=Uu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hc).join(`
`)}function oy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ly(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let a=n.getActiveAttrib(e,r),s=a.name,o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:n.getAttribLocation(e,s),locationSize:o}}return t}function hc(n){return n!==""}function t3(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function n3(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var fy=/^[ \t]*#include +<([\w\d./]+)>/gm;function ip(n){return n.replace(fy,dy)}var cy=new Map;function dy(n,e){let t=kt[e];if(t===void 0){let i=cy.get(e);if(i!==void 0)t=kt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ip(t)}var uy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function i3(n){return n.replace(uy,hy)}function hy(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function r3(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function py(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===D0?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ym?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===za&&(e="SHADOWMAP_TYPE_VSM"),e}function my(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Qo:case qo:e="ENVMAP_TYPE_CUBE";break;case ac:e="ENVMAP_TYPE_CUBE_UV";break}return e}function xy(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===qo&&(e="ENVMAP_MODE_REFRACTION"),e}function gy(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case C0:e="ENVMAP_BLENDING_MULTIPLY";break;case d2:e="ENVMAP_BLENDING_MIX";break;case u2:e="ENVMAP_BLENDING_ADD";break}return e}function My(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function by(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=py(t),c=my(t),d=xy(t),h=gy(t),p=My(t),x=sy(t),b=oy(a),y=r.createProgram(),g,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(hc).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(hc).join(`
`),m.length>0&&(m+=`
`)):(g=[r3(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hc).join(`
`),m=[r3(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ws?"#define TONE_MAPPING":"",t.toneMapping!==ws?kt.tonemapping_pars_fragment:"",t.toneMapping!==ws?ry("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,iy("linearToOutputTexel",t.outputColorSpace),ay(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(hc).join(`
`)),s=ip(s),s=t3(s,t),s=n3(s,t),o=ip(o),o=t3(o,t),o=n3(o,t),s=i3(s),o=i3(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===V0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===V0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let E=v+g+s,A=v+m+o,I=K2(r,r.VERTEX_SHADER,E),C=K2(r,r.FRAGMENT_SHADER,A);r.attachShader(y,I),r.attachShader(y,C),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function L(M){if(n.debug.checkShaderErrors){let S=r.getProgramInfoLog(y).trim(),_=r.getShaderInfoLog(I).trim(),P=r.getShaderInfoLog(C).trim(),U=!0,B=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,y,I,C);else{let q=e3(r,I,"vertex"),$=e3(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+S+`
`+q+`
`+$)}else S!==""?console.warn("THREE.WebGLProgram: Program Info Log:",S):(_===""||P==="")&&(B=!1);B&&(M.diagnostics={runnable:U,programLog:S,vertexShader:{log:_,prefix:g},fragmentShader:{log:P,prefix:m}})}r.deleteShader(I),r.deleteShader(C),F=new of(r,y),D=ly(r,y)}let F;this.getUniforms=function(){return F===void 0&&L(this),F};let D;this.getAttributes=function(){return D===void 0&&L(this),D};let f=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return f===!1&&(f=r.getProgramParameter(y,jb)),f},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ey++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=I,this.fragmentShader=C,this}var yy=0,rp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ap(e),t.set(e,i)),i}},ap=class{constructor(e){this.id=yy++,this.code=e,this.usedTimes=0}};function _y(n,e,t,i,r,a,s){let o=new ql,l=new rp,c=new Set,d=[],h=r.logarithmicDepthBuffer,p=r.vertexTextures,x=r.precision,b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(D){return c.add(D),D===0?"uv":`uv${D}`}function g(D,f,M,S,_){let P=S.fog,U=_.geometry,B=D.isMeshStandardMaterial?S.environment:null,q=(D.isMeshStandardMaterial?t:e).get(D.envMap||B),$=q&&q.mapping===ac?q.image.height:null,de=b[D.type];D.precision!==null&&(x=r.getMaxPrecision(D.precision),x!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",x,"instead."));let xe=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,_e=xe!==void 0?xe.length:0,Ye=0;U.morphAttributes.position!==void 0&&(Ye=1),U.morphAttributes.normal!==void 0&&(Ye=2),U.morphAttributes.color!==void 0&&(Ye=3);let Ct,Z,he,De;if(de){let Mn=Ja[de];Ct=Mn.vertexShader,Z=Mn.fragmentShader}else Ct=D.vertexShader,Z=D.fragmentShader,l.update(D),he=l.getVertexShaderID(D),De=l.getFragmentShaderID(D);let ve=n.getRenderTarget(),qe=n.state.buffers.depth.getReversed(),ct=_.isInstancedMesh===!0,Ze=_.isBatchedMesh===!0,vn=!!D.map,Pn=!!D.matcap,Jt=!!q,O=!!D.aoMap,or=!!D.lightMap,X=!!D.bumpMap,te=!!D.normalMap,se=!!D.displacementMap,be=!!D.emissiveMap,pe=!!D.metalnessMap,R=!!D.roughnessMap,T=D.anisotropy>0,Q=D.clearcoat>0,ie=D.dispersion>0,ce=D.iridescence>0,re=D.sheen>0,We=D.transmission>0,Pe=T&&!!D.anisotropyMap,Ne=Q&&!!D.clearcoatMap,nn=Q&&!!D.clearcoatNormalMap,Me=Q&&!!D.clearcoatRoughnessMap,Oe=ce&&!!D.iridescenceMap,ht=ce&&!!D.iridescenceThicknessMap,xt=re&&!!D.sheenColorMap,$e=re&&!!D.sheenRoughnessMap,jt=!!D.specularMap,Bt=!!D.specularColorMap,Rn=!!D.specularIntensityMap,z=We&&!!D.transmissionMap,we=We&&!!D.thicknessMap,ne=!!D.gradientMap,le=!!D.alphaMap,Le=D.alphaTest>0,Re=!!D.alphaHash,Rt=!!D.extensions,li=ws;D.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(li=n.toneMapping);let Gi={shaderID:de,shaderType:D.type,shaderName:D.name,vertexShader:Ct,fragmentShader:Z,defines:D.defines,customVertexShaderID:he,customFragmentShaderID:De,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:x,batching:Ze,batchingColor:Ze&&_._colorsTexture!==null,instancing:ct,instancingColor:ct&&_.instanceColor!==null,instancingMorph:ct&&_.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ve===null?n.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:zo,alphaToCoverage:!!D.alphaToCoverage,map:vn,matcap:Pn,envMap:Jt,envMapMode:Jt&&q.mapping,envMapCubeUVHeight:$,aoMap:O,lightMap:or,bumpMap:X,normalMap:te,displacementMap:p&&se,emissiveMap:be,normalMapObjectSpace:te&&D.normalMapType===T2,normalMapTangentSpace:te&&D.normalMapType===S2,metalnessMap:pe,roughnessMap:R,anisotropy:T,anisotropyMap:Pe,clearcoat:Q,clearcoatMap:Ne,clearcoatNormalMap:nn,clearcoatRoughnessMap:Me,dispersion:ie,iridescence:ce,iridescenceMap:Oe,iridescenceThicknessMap:ht,sheen:re,sheenColorMap:xt,sheenRoughnessMap:$e,specularMap:jt,specularColorMap:Bt,specularIntensityMap:Rn,transmission:We,transmissionMap:z,thicknessMap:we,gradientMap:ne,opaque:D.transparent===!1&&D.blending===Oo&&D.alphaToCoverage===!1,alphaMap:le,alphaTest:Le,alphaHash:Re,combine:D.combine,mapUv:vn&&y(D.map.channel),aoMapUv:O&&y(D.aoMap.channel),lightMapUv:or&&y(D.lightMap.channel),bumpMapUv:X&&y(D.bumpMap.channel),normalMapUv:te&&y(D.normalMap.channel),displacementMapUv:se&&y(D.displacementMap.channel),emissiveMapUv:be&&y(D.emissiveMap.channel),metalnessMapUv:pe&&y(D.metalnessMap.channel),roughnessMapUv:R&&y(D.roughnessMap.channel),anisotropyMapUv:Pe&&y(D.anisotropyMap.channel),clearcoatMapUv:Ne&&y(D.clearcoatMap.channel),clearcoatNormalMapUv:nn&&y(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&y(D.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&y(D.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&y(D.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&y(D.sheenColorMap.channel),sheenRoughnessMapUv:$e&&y(D.sheenRoughnessMap.channel),specularMapUv:jt&&y(D.specularMap.channel),specularColorMapUv:Bt&&y(D.specularColorMap.channel),specularIntensityMapUv:Rn&&y(D.specularIntensityMap.channel),transmissionMapUv:z&&y(D.transmissionMap.channel),thicknessMapUv:we&&y(D.thicknessMap.channel),alphaMapUv:le&&y(D.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(te||T),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!U.attributes.uv&&(vn||le),fog:!!P,useFog:D.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:D.flatShading===!0,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:qe,skinning:_.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Ye,numDirLights:f.directional.length,numPointLights:f.point.length,numSpotLights:f.spot.length,numSpotLightMaps:f.spotLightMap.length,numRectAreaLights:f.rectArea.length,numHemiLights:f.hemi.length,numDirLightShadows:f.directionalShadowMap.length,numPointLightShadows:f.pointShadowMap.length,numSpotLightShadows:f.spotShadowMap.length,numSpotLightShadowsWithMaps:f.numSpotLightShadowsWithMaps,numLightProbes:f.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:D.dithering,shadowMapEnabled:n.shadowMap.enabled&&M.length>0,shadowMapType:n.shadowMap.type,toneMapping:li,decodeVideoTexture:vn&&D.map.isVideoTexture===!0&&an.getTransfer(D.map.colorSpace)===bn,decodeVideoTextureEmissive:be&&D.emissiveMap.isVideoTexture===!0&&an.getTransfer(D.emissiveMap.colorSpace)===bn,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===Xa,flipSided:D.side===ur,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:Rt&&D.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&D.extensions.multiDraw===!0||Ze)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return Gi.vertexUv1s=c.has(1),Gi.vertexUv2s=c.has(2),Gi.vertexUv3s=c.has(3),c.clear(),Gi}function m(D){let f=[];if(D.shaderID?f.push(D.shaderID):(f.push(D.customVertexShaderID),f.push(D.customFragmentShaderID)),D.defines!==void 0)for(let M in D.defines)f.push(M),f.push(D.defines[M]);return D.isRawShaderMaterial===!1&&(v(f,D),E(f,D),f.push(n.outputColorSpace)),f.push(D.customProgramCacheKey),f.join()}function v(D,f){D.push(f.precision),D.push(f.outputColorSpace),D.push(f.envMapMode),D.push(f.envMapCubeUVHeight),D.push(f.mapUv),D.push(f.alphaMapUv),D.push(f.lightMapUv),D.push(f.aoMapUv),D.push(f.bumpMapUv),D.push(f.normalMapUv),D.push(f.displacementMapUv),D.push(f.emissiveMapUv),D.push(f.metalnessMapUv),D.push(f.roughnessMapUv),D.push(f.anisotropyMapUv),D.push(f.clearcoatMapUv),D.push(f.clearcoatNormalMapUv),D.push(f.clearcoatRoughnessMapUv),D.push(f.iridescenceMapUv),D.push(f.iridescenceThicknessMapUv),D.push(f.sheenColorMapUv),D.push(f.sheenRoughnessMapUv),D.push(f.specularMapUv),D.push(f.specularColorMapUv),D.push(f.specularIntensityMapUv),D.push(f.transmissionMapUv),D.push(f.thicknessMapUv),D.push(f.combine),D.push(f.fogExp2),D.push(f.sizeAttenuation),D.push(f.morphTargetsCount),D.push(f.morphAttributeCount),D.push(f.numDirLights),D.push(f.numPointLights),D.push(f.numSpotLights),D.push(f.numSpotLightMaps),D.push(f.numHemiLights),D.push(f.numRectAreaLights),D.push(f.numDirLightShadows),D.push(f.numPointLightShadows),D.push(f.numSpotLightShadows),D.push(f.numSpotLightShadowsWithMaps),D.push(f.numLightProbes),D.push(f.shadowMapType),D.push(f.toneMapping),D.push(f.numClippingPlanes),D.push(f.numClipIntersection),D.push(f.depthPacking)}function E(D,f){o.disableAll(),f.supportsVertexTextures&&o.enable(0),f.instancing&&o.enable(1),f.instancingColor&&o.enable(2),f.instancingMorph&&o.enable(3),f.matcap&&o.enable(4),f.envMap&&o.enable(5),f.normalMapObjectSpace&&o.enable(6),f.normalMapTangentSpace&&o.enable(7),f.clearcoat&&o.enable(8),f.iridescence&&o.enable(9),f.alphaTest&&o.enable(10),f.vertexColors&&o.enable(11),f.vertexAlphas&&o.enable(12),f.vertexUv1s&&o.enable(13),f.vertexUv2s&&o.enable(14),f.vertexUv3s&&o.enable(15),f.vertexTangents&&o.enable(16),f.anisotropy&&o.enable(17),f.alphaHash&&o.enable(18),f.batching&&o.enable(19),f.dispersion&&o.enable(20),f.batchingColor&&o.enable(21),D.push(o.mask),o.disableAll(),f.fog&&o.enable(0),f.useFog&&o.enable(1),f.flatShading&&o.enable(2),f.logarithmicDepthBuffer&&o.enable(3),f.reverseDepthBuffer&&o.enable(4),f.skinning&&o.enable(5),f.morphTargets&&o.enable(6),f.morphNormals&&o.enable(7),f.morphColors&&o.enable(8),f.premultipliedAlpha&&o.enable(9),f.shadowMapEnabled&&o.enable(10),f.doubleSided&&o.enable(11),f.flipSided&&o.enable(12),f.useDepthPacking&&o.enable(13),f.dithering&&o.enable(14),f.transmission&&o.enable(15),f.sheen&&o.enable(16),f.opaque&&o.enable(17),f.pointsUvs&&o.enable(18),f.decodeVideoTexture&&o.enable(19),f.decodeVideoTextureEmissive&&o.enable(20),f.alphaToCoverage&&o.enable(21),D.push(o.mask)}function A(D){let f=b[D.type],M;if(f){let S=Ja[f];M=k2.clone(S.uniforms)}else M=D.uniforms;return M}function I(D,f){let M;for(let S=0,_=d.length;S<_;S++){let P=d[S];if(P.cacheKey===f){M=P,++M.usedTimes;break}}return M===void 0&&(M=new by(n,f,D,a),d.push(M)),M}function C(D){if(--D.usedTimes===0){let f=d.indexOf(D);d[f]=d[d.length-1],d.pop(),D.destroy()}}function L(D){l.remove(D)}function F(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:A,acquireProgram:I,releaseProgram:C,releaseShaderCache:L,programs:d,dispose:F}}function vy(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function i(s){n.delete(s)}function r(s,o,l){n.get(s)[o]=l}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:a}}function Sy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function a3(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function s3(){let n=[],e=0,t=[],i=[],r=[];function a(){e=0,t.length=0,i.length=0,r.length=0}function s(h,p,x,b,y,g){let m=n[e];return m===void 0?(m={id:h.id,object:h,geometry:p,material:x,groupOrder:b,renderOrder:h.renderOrder,z:y,group:g},n[e]=m):(m.id=h.id,m.object=h,m.geometry=p,m.material=x,m.groupOrder=b,m.renderOrder=h.renderOrder,m.z=y,m.group=g),e++,m}function o(h,p,x,b,y,g){let m=s(h,p,x,b,y,g);x.transmission>0?i.push(m):x.transparent===!0?r.push(m):t.push(m)}function l(h,p,x,b,y,g){let m=s(h,p,x,b,y,g);x.transmission>0?i.unshift(m):x.transparent===!0?r.unshift(m):t.unshift(m)}function c(h,p){t.length>1&&t.sort(h||Sy),i.length>1&&i.sort(p||a3),r.length>1&&r.sort(p||a3)}function d(){for(let h=e,p=n.length;h<p;h++){let x=n[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:r,init:a,push:o,unshift:l,finish:d,sort:c}}function Ty(){let n=new WeakMap;function e(i,r){let a=n.get(i),s;return a===void 0?(s=new s3,n.set(i,[s])):r>=a.length?(s=new s3,a.push(s)):s=a[r],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ay(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new J,color:new Ot};break;case"SpotLight":t={position:new J,direction:new J,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":t={color:new Ot,position:new J,halfWidth:new J,halfHeight:new J};break}return n[e.id]=t,t}}}function Dy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Ey=0;function wy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Cy(n){let e=new Ay,t=Dy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new J);let r=new J,a=new dn,s=new dn;function o(c){let d=0,h=0,p=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let x=0,b=0,y=0,g=0,m=0,v=0,E=0,A=0,I=0,C=0,L=0;c.sort(wy);for(let D=0,f=c.length;D<f;D++){let M=c[D],S=M.color,_=M.intensity,P=M.distance,U=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)d+=S.r*_,h+=S.g*_,p+=S.b*_;else if(M.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(M.sh.coefficients[B],_);L++}else if(M.isDirectionalLight){let B=e.get(M);if(B.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let q=M.shadow,$=t.get(M);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,i.directionalShadow[x]=$,i.directionalShadowMap[x]=U,i.directionalShadowMatrix[x]=M.shadow.matrix,v++}i.directional[x]=B,x++}else if(M.isSpotLight){let B=e.get(M);B.position.setFromMatrixPosition(M.matrixWorld),B.color.copy(S).multiplyScalar(_),B.distance=P,B.coneCos=Math.cos(M.angle),B.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),B.decay=M.decay,i.spot[y]=B;let q=M.shadow;if(M.map&&(i.spotLightMap[I]=M.map,I++,q.updateMatrices(M),M.castShadow&&C++),i.spotLightMatrix[y]=q.matrix,M.castShadow){let $=t.get(M);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,i.spotShadow[y]=$,i.spotShadowMap[y]=U,A++}y++}else if(M.isRectAreaLight){let B=e.get(M);B.color.copy(S).multiplyScalar(_),B.halfWidth.set(M.width*.5,0,0),B.halfHeight.set(0,M.height*.5,0),i.rectArea[g]=B,g++}else if(M.isPointLight){let B=e.get(M);if(B.color.copy(M.color).multiplyScalar(M.intensity),B.distance=M.distance,B.decay=M.decay,M.castShadow){let q=M.shadow,$=t.get(M);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,$.shadowCameraNear=q.camera.near,$.shadowCameraFar=q.camera.far,i.pointShadow[b]=$,i.pointShadowMap[b]=U,i.pointShadowMatrix[b]=M.shadow.matrix,E++}i.point[b]=B,b++}else if(M.isHemisphereLight){let B=e.get(M);B.skyColor.copy(M.color).multiplyScalar(_),B.groundColor.copy(M.groundColor).multiplyScalar(_),i.hemi[m]=B,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=p;let F=i.hash;(F.directionalLength!==x||F.pointLength!==b||F.spotLength!==y||F.rectAreaLength!==g||F.hemiLength!==m||F.numDirectionalShadows!==v||F.numPointShadows!==E||F.numSpotShadows!==A||F.numSpotMaps!==I||F.numLightProbes!==L)&&(i.directional.length=x,i.spot.length=y,i.rectArea.length=g,i.point.length=b,i.hemi.length=m,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=A,i.spotShadowMap.length=A,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=A+I-C,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=L,F.directionalLength=x,F.pointLength=b,F.spotLength=y,F.rectAreaLength=g,F.hemiLength=m,F.numDirectionalShadows=v,F.numPointShadows=E,F.numSpotShadows=A,F.numSpotMaps=I,F.numLightProbes=L,i.version=Ey++)}function l(c,d){let h=0,p=0,x=0,b=0,y=0,g=d.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){let E=c[m];if(E.isDirectionalLight){let A=i.directional[h];A.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(g),h++}else if(E.isSpotLight){let A=i.spot[x];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(g),x++}else if(E.isRectAreaLight){let A=i.rectArea[b];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(g),s.identity(),a.copy(E.matrixWorld),a.premultiply(g),s.extractRotation(a),A.halfWidth.set(E.width*.5,0,0),A.halfHeight.set(0,E.height*.5,0),A.halfWidth.applyMatrix4(s),A.halfHeight.applyMatrix4(s),b++}else if(E.isPointLight){let A=i.point[p];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(g),p++}else if(E.isHemisphereLight){let A=i.hemi[y];A.direction.setFromMatrixPosition(E.matrixWorld),A.direction.transformDirection(g),y++}}}return{setup:o,setupView:l,state:i}}function o3(n){let e=new Cy(n),t=[],i=[];function r(d){c.camera=d,t.length=0,i.length=0}function a(d){t.push(d)}function s(d){i.push(d)}function o(){e.setup(t)}function l(d){e.setupView(t,d)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:s}}function Py(n){let e=new WeakMap;function t(r,a=0){let s=e.get(r),o;return s===void 0?(o=new o3(n),e.set(r,[o])):a>=s.length?(o=new o3(n),s.push(o)):o=s[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Ry=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ly=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Iy(n,e,t){let i=new Wf,r=new Zt,a=new Zt,s=new ci,o=new Ld({depthPacking:v2}),l=new Id,c={},d=t.maxTextureSize,h={[vs]:ur,[ur]:vs,[Xa]:Xa},p=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Zt},radius:{value:4}},vertexShader:Ry,fragmentShader:Ly}),x=p.clone();x.defines.HORIZONTAL_PASS=1;let b=new mi;b.setAttribute("position",new pi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new un(b,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=D0;let m=this.type;this.render=function(C,L,F){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;let D=n.getRenderTarget(),f=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),S=n.state;S.setBlending(Es),S.buffers.color.setClear(1,1,1,1),S.buffers.depth.setTest(!0),S.setScissorTest(!1);let _=m!==za&&this.type===za,P=m===za&&this.type!==za;for(let U=0,B=C.length;U<B;U++){let q=C[U],$=q.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;r.copy($.mapSize);let de=$.getFrameExtents();if(r.multiply(de),a.copy($.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(a.x=Math.floor(d/de.x),r.x=a.x*de.x,$.mapSize.x=a.x),r.y>d&&(a.y=Math.floor(d/de.y),r.y=a.y*de.y,$.mapSize.y=a.y)),$.map===null||_===!0||P===!0){let _e=this.type!==za?{minFilter:Sr,magFilter:Sr}:{};$.map!==null&&$.map.dispose(),$.map=new ta(r.x,r.y,_e),$.map.texture.name=q.name+".shadowMap",$.camera.updateProjectionMatrix()}n.setRenderTarget($.map),n.clear();let xe=$.getViewportCount();for(let _e=0;_e<xe;_e++){let Ye=$.getViewport(_e);s.set(a.x*Ye.x,a.y*Ye.y,a.x*Ye.z,a.y*Ye.w),S.viewport(s),$.updateMatrices(q,_e),i=$.getFrustum(),A(L,F,$.camera,q,this.type)}$.isPointLightShadow!==!0&&this.type===za&&v($,F),$.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(D,f,M)};function v(C,L){let F=e.update(y);p.defines.VSM_SAMPLES!==C.blurSamples&&(p.defines.VSM_SAMPLES=C.blurSamples,x.defines.VSM_SAMPLES=C.blurSamples,p.needsUpdate=!0,x.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new ta(r.x,r.y)),p.uniforms.shadow_pass.value=C.map.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(L,null,F,p,y,null),x.uniforms.shadow_pass.value=C.mapPass.texture,x.uniforms.resolution.value=C.mapSize,x.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(L,null,F,x,y,null)}function E(C,L,F,D){let f=null,M=F.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(M!==void 0)f=M;else if(f=F.isPointLight===!0?l:o,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let S=f.uuid,_=L.uuid,P=c[S];P===void 0&&(P={},c[S]=P);let U=P[_];U===void 0&&(U=f.clone(),P[_]=U,L.addEventListener("dispose",I)),f=U}if(f.visible=L.visible,f.wireframe=L.wireframe,D===za?f.side=L.shadowSide!==null?L.shadowSide:L.side:f.side=L.shadowSide!==null?L.shadowSide:h[L.side],f.alphaMap=L.alphaMap,f.alphaTest=L.alphaTest,f.map=L.map,f.clipShadows=L.clipShadows,f.clippingPlanes=L.clippingPlanes,f.clipIntersection=L.clipIntersection,f.displacementMap=L.displacementMap,f.displacementScale=L.displacementScale,f.displacementBias=L.displacementBias,f.wireframeLinewidth=L.wireframeLinewidth,f.linewidth=L.linewidth,F.isPointLight===!0&&f.isMeshDistanceMaterial===!0){let S=n.properties.get(f);S.light=F}return f}function A(C,L,F,D,f){if(C.visible===!1)return;if(C.layers.test(L.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&f===za)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,C.matrixWorld);let _=e.update(C),P=C.material;if(Array.isArray(P)){let U=_.groups;for(let B=0,q=U.length;B<q;B++){let $=U[B],de=P[$.materialIndex];if(de&&de.visible){let xe=E(C,de,D,f);C.onBeforeShadow(n,C,L,F,_,xe,$),n.renderBufferDirect(F,null,_,xe,C,$),C.onAfterShadow(n,C,L,F,_,xe,$)}}}else if(P.visible){let U=E(C,P,D,f);C.onBeforeShadow(n,C,L,F,_,U,null),n.renderBufferDirect(F,null,_,U,C,null),C.onAfterShadow(n,C,L,F,_,U,null)}}let S=C.children;for(let _=0,P=S.length;_<P;_++)A(S[_],L,F,D,f)}function I(C){C.target.removeEventListener("dispose",I);for(let F in c){let D=c[F],f=C.target.uuid;f in D&&(D[f].dispose(),delete D[f])}}}var Uy={[Xd]:jl,[Gd]:Jd,[Yd]:Qd,[Ss]:Wd,[jl]:Xd,[Jd]:Gd,[Qd]:Yd,[Wd]:Ss};function Fy(n,e){function t(){let z=!1,we=new ci,ne=null,le=new ci(0,0,0,0);return{setMask:function(Le){ne!==Le&&!z&&(n.colorMask(Le,Le,Le,Le),ne=Le)},setLocked:function(Le){z=Le},setClear:function(Le,Re,Rt,li,Gi){Gi===!0&&(Le*=li,Re*=li,Rt*=li),we.set(Le,Re,Rt,li),le.equals(we)===!1&&(n.clearColor(Le,Re,Rt,li),le.copy(we))},reset:function(){z=!1,ne=null,le.set(-1,0,0,0)}}}function i(){let z=!1,we=!1,ne=null,le=null,Le=null;return{setReversed:function(Re){if(we!==Re){let Rt=e.get("EXT_clip_control");we?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT);let li=Le;Le=null,this.setClear(li)}we=Re},getReversed:function(){return we},setTest:function(Re){Re?ve(n.DEPTH_TEST):qe(n.DEPTH_TEST)},setMask:function(Re){ne!==Re&&!z&&(n.depthMask(Re),ne=Re)},setFunc:function(Re){if(we&&(Re=Uy[Re]),le!==Re){switch(Re){case Xd:n.depthFunc(n.NEVER);break;case jl:n.depthFunc(n.ALWAYS);break;case Gd:n.depthFunc(n.LESS);break;case Ss:n.depthFunc(n.LEQUAL);break;case Yd:n.depthFunc(n.EQUAL);break;case Wd:n.depthFunc(n.GEQUAL);break;case Jd:n.depthFunc(n.GREATER);break;case Qd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}le=Re}},setLocked:function(Re){z=Re},setClear:function(Re){Le!==Re&&(we&&(Re=1-Re),n.clearDepth(Re),Le=Re)},reset:function(){z=!1,ne=null,le=null,Le=null,we=!1}}}function r(){let z=!1,we=null,ne=null,le=null,Le=null,Re=null,Rt=null,li=null,Gi=null;return{setTest:function(Mn){z||(Mn?ve(n.STENCIL_TEST):qe(n.STENCIL_TEST))},setMask:function(Mn){we!==Mn&&!z&&(n.stencilMask(Mn),we=Mn)},setFunc:function(Mn,Ma,ps){(ne!==Mn||le!==Ma||Le!==ps)&&(n.stencilFunc(Mn,Ma,ps),ne=Mn,le=Ma,Le=ps)},setOp:function(Mn,Ma,ps){(Re!==Mn||Rt!==Ma||li!==ps)&&(n.stencilOp(Mn,Ma,ps),Re=Mn,Rt=Ma,li=ps)},setLocked:function(Mn){z=Mn},setClear:function(Mn){Gi!==Mn&&(n.clearStencil(Mn),Gi=Mn)},reset:function(){z=!1,we=null,ne=null,le=null,Le=null,Re=null,Rt=null,li=null,Gi=null}}}let a=new t,s=new i,o=new r,l=new WeakMap,c=new WeakMap,d={},h={},p=new WeakMap,x=[],b=null,y=!1,g=null,m=null,v=null,E=null,A=null,I=null,C=null,L=new Ot(0,0,0),F=0,D=!1,f=null,M=null,S=null,_=null,P=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,q=0,$=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec($)[1]),B=q>=1):$.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),B=q>=2);let de=null,xe={},_e=n.getParameter(n.SCISSOR_BOX),Ye=n.getParameter(n.VIEWPORT),Ct=new ci().fromArray(_e),Z=new ci().fromArray(Ye);function he(z,we,ne,le){let Le=new Uint8Array(4),Re=n.createTexture();n.bindTexture(z,Re),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Rt=0;Rt<ne;Rt++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(we,0,n.RGBA,1,1,le,0,n.RGBA,n.UNSIGNED_BYTE,Le):n.texImage2D(we+Rt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Le);return Re}let De={};De[n.TEXTURE_2D]=he(n.TEXTURE_2D,n.TEXTURE_2D,1),De[n.TEXTURE_CUBE_MAP]=he(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[n.TEXTURE_2D_ARRAY]=he(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),De[n.TEXTURE_3D]=he(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),ve(n.DEPTH_TEST),s.setFunc(Ss),X(!1),te(A0),ve(n.CULL_FACE),O(Es);function ve(z){d[z]!==!0&&(n.enable(z),d[z]=!0)}function qe(z){d[z]!==!1&&(n.disable(z),d[z]=!1)}function ct(z,we){return h[z]!==we?(n.bindFramebuffer(z,we),h[z]=we,z===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=we),z===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=we),!0):!1}function Ze(z,we){let ne=x,le=!1;if(z){ne=p.get(we),ne===void 0&&(ne=[],p.set(we,ne));let Le=z.textures;if(ne.length!==Le.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let Re=0,Rt=Le.length;Re<Rt;Re++)ne[Re]=n.COLOR_ATTACHMENT0+Re;ne.length=Le.length,le=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,le=!0);le&&n.drawBuffers(ne)}function vn(z){return b!==z?(n.useProgram(z),b=z,!0):!1}let Pn={[Ks]:n.FUNC_ADD,[Jm]:n.FUNC_SUBTRACT,[Qm]:n.FUNC_REVERSE_SUBTRACT};Pn[qm]=n.MIN,Pn[Zm]=n.MAX;let Jt={[Km]:n.ZERO,[jm]:n.ONE,[e2]:n.SRC_COLOR,[bd]:n.SRC_ALPHA,[s2]:n.SRC_ALPHA_SATURATE,[r2]:n.DST_COLOR,[n2]:n.DST_ALPHA,[t2]:n.ONE_MINUS_SRC_COLOR,[yd]:n.ONE_MINUS_SRC_ALPHA,[a2]:n.ONE_MINUS_DST_COLOR,[i2]:n.ONE_MINUS_DST_ALPHA,[o2]:n.CONSTANT_COLOR,[l2]:n.ONE_MINUS_CONSTANT_COLOR,[f2]:n.CONSTANT_ALPHA,[c2]:n.ONE_MINUS_CONSTANT_ALPHA};function O(z,we,ne,le,Le,Re,Rt,li,Gi,Mn){if(z===Es){y===!0&&(qe(n.BLEND),y=!1);return}if(y===!1&&(ve(n.BLEND),y=!0),z!==Wm){if(z!==g||Mn!==D){if((m!==Ks||A!==Ks)&&(n.blendEquation(n.FUNC_ADD),m=Ks,A=Ks),Mn)switch(z){case Oo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rc:n.blendFunc(n.ONE,n.ONE);break;case E0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case w0:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Oo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case E0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case w0:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}v=null,E=null,I=null,C=null,L.set(0,0,0),F=0,g=z,D=Mn}return}Le=Le||we,Re=Re||ne,Rt=Rt||le,(we!==m||Le!==A)&&(n.blendEquationSeparate(Pn[we],Pn[Le]),m=we,A=Le),(ne!==v||le!==E||Re!==I||Rt!==C)&&(n.blendFuncSeparate(Jt[ne],Jt[le],Jt[Re],Jt[Rt]),v=ne,E=le,I=Re,C=Rt),(li.equals(L)===!1||Gi!==F)&&(n.blendColor(li.r,li.g,li.b,Gi),L.copy(li),F=Gi),g=z,D=!1}function or(z,we){z.side===Xa?qe(n.CULL_FACE):ve(n.CULL_FACE);let ne=z.side===ur;we&&(ne=!ne),X(ne),z.blending===Oo&&z.transparent===!1?O(Es):O(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),s.setFunc(z.depthFunc),s.setTest(z.depthTest),s.setMask(z.depthWrite),a.setMask(z.colorWrite);let le=z.stencilWrite;o.setTest(le),le&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),be(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ve(n.SAMPLE_ALPHA_TO_COVERAGE):qe(n.SAMPLE_ALPHA_TO_COVERAGE)}function X(z){f!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),f=z)}function te(z){z!==Xm?(ve(n.CULL_FACE),z!==M&&(z===A0?n.cullFace(n.BACK):z===Gm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):qe(n.CULL_FACE),M=z}function se(z){z!==S&&(B&&n.lineWidth(z),S=z)}function be(z,we,ne){z?(ve(n.POLYGON_OFFSET_FILL),(_!==we||P!==ne)&&(n.polygonOffset(we,ne),_=we,P=ne)):qe(n.POLYGON_OFFSET_FILL)}function pe(z){z?ve(n.SCISSOR_TEST):qe(n.SCISSOR_TEST)}function R(z){z===void 0&&(z=n.TEXTURE0+U-1),de!==z&&(n.activeTexture(z),de=z)}function T(z,we,ne){ne===void 0&&(de===null?ne=n.TEXTURE0+U-1:ne=de);let le=xe[ne];le===void 0&&(le={type:void 0,texture:void 0},xe[ne]=le),(le.type!==z||le.texture!==we)&&(de!==ne&&(n.activeTexture(ne),de=ne),n.bindTexture(z,we||De[z]),le.type=z,le.texture=we)}function Q(){let z=xe[de];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ie(){try{n.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ce(){try{n.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function re(){try{n.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function We(){try{n.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pe(){try{n.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ne(){try{n.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function nn(){try{n.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Me(){try{n.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Oe(){try{n.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ht(){try{n.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xt(z){Ct.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),Ct.copy(z))}function $e(z){Z.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),Z.copy(z))}function jt(z,we){let ne=c.get(we);ne===void 0&&(ne=new WeakMap,c.set(we,ne));let le=ne.get(z);le===void 0&&(le=n.getUniformBlockIndex(we,z.name),ne.set(z,le))}function Bt(z,we){let le=c.get(we).get(z);l.get(we)!==le&&(n.uniformBlockBinding(we,le,z.__bindingPointIndex),l.set(we,le))}function Rn(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},de=null,xe={},h={},p=new WeakMap,x=[],b=null,y=!1,g=null,m=null,v=null,E=null,A=null,I=null,C=null,L=new Ot(0,0,0),F=0,D=!1,f=null,M=null,S=null,_=null,P=null,Ct.set(0,0,n.canvas.width,n.canvas.height),Z.set(0,0,n.canvas.width,n.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:ve,disable:qe,bindFramebuffer:ct,drawBuffers:Ze,useProgram:vn,setBlending:O,setMaterial:or,setFlipSided:X,setCullFace:te,setLineWidth:se,setPolygonOffset:be,setScissorTest:pe,activeTexture:R,bindTexture:T,unbindTexture:Q,compressedTexImage2D:ie,compressedTexImage3D:ce,texImage2D:Oe,texImage3D:ht,updateUBOMapping:jt,uniformBlockBinding:Bt,texStorage2D:nn,texStorage3D:Me,texSubImage2D:re,texSubImage3D:We,compressedTexSubImage2D:Pe,compressedTexSubImage3D:Ne,scissor:xt,viewport:$e,reset:Rn}}function By(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Zt,d=new WeakMap,h,p=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(R,T){return x?new OffscreenCanvas(R,T):$f("canvas")}function y(R,T,Q){let ie=1,ce=pe(R);if((ce.width>Q||ce.height>Q)&&(ie=Q/Math.max(ce.width,ce.height)),ie<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let re=Math.floor(ie*ce.width),We=Math.floor(ie*ce.height);h===void 0&&(h=b(re,We));let Pe=T?b(re,We):h;return Pe.width=re,Pe.height=We,Pe.getContext("2d").drawImage(R,0,0,re,We),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+re+"x"+We+")."),Pe}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),R;return R}function g(R){return R.generateMipmaps}function m(R){n.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(R,T,Q,ie,ce=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let re=T;if(T===n.RED&&(Q===n.FLOAT&&(re=n.R32F),Q===n.HALF_FLOAT&&(re=n.R16F),Q===n.UNSIGNED_BYTE&&(re=n.R8)),T===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(re=n.R8UI),Q===n.UNSIGNED_SHORT&&(re=n.R16UI),Q===n.UNSIGNED_INT&&(re=n.R32UI),Q===n.BYTE&&(re=n.R8I),Q===n.SHORT&&(re=n.R16I),Q===n.INT&&(re=n.R32I)),T===n.RG&&(Q===n.FLOAT&&(re=n.RG32F),Q===n.HALF_FLOAT&&(re=n.RG16F),Q===n.UNSIGNED_BYTE&&(re=n.RG8)),T===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(re=n.RG8UI),Q===n.UNSIGNED_SHORT&&(re=n.RG16UI),Q===n.UNSIGNED_INT&&(re=n.RG32UI),Q===n.BYTE&&(re=n.RG8I),Q===n.SHORT&&(re=n.RG16I),Q===n.INT&&(re=n.RG32I)),T===n.RGB_INTEGER&&(Q===n.UNSIGNED_BYTE&&(re=n.RGB8UI),Q===n.UNSIGNED_SHORT&&(re=n.RGB16UI),Q===n.UNSIGNED_INT&&(re=n.RGB32UI),Q===n.BYTE&&(re=n.RGB8I),Q===n.SHORT&&(re=n.RGB16I),Q===n.INT&&(re=n.RGB32I)),T===n.RGBA_INTEGER&&(Q===n.UNSIGNED_BYTE&&(re=n.RGBA8UI),Q===n.UNSIGNED_SHORT&&(re=n.RGBA16UI),Q===n.UNSIGNED_INT&&(re=n.RGBA32UI),Q===n.BYTE&&(re=n.RGBA8I),Q===n.SHORT&&(re=n.RGBA16I),Q===n.INT&&(re=n.RGBA32I)),T===n.RGB&&Q===n.UNSIGNED_INT_5_9_9_9_REV&&(re=n.RGB9_E5),T===n.RGBA){let We=ce?Vf:an.getTransfer(ie);Q===n.FLOAT&&(re=n.RGBA32F),Q===n.HALF_FLOAT&&(re=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(re=We===bn?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT_4_4_4_4&&(re=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(re=n.RGB5_A1)}return(re===n.R16F||re===n.R32F||re===n.RG16F||re===n.RG32F||re===n.RGBA16F||re===n.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function A(R,T){let Q;return R?T===null||T===Wa||T===Zo?Q=n.DEPTH24_STENCIL8:T===Aa?Q=n.DEPTH32F_STENCIL8:T===ef&&(Q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Wa||T===Zo?Q=n.DEPTH_COMPONENT24:T===Aa?Q=n.DEPTH_COMPONENT32F:T===ef&&(Q=n.DEPTH_COMPONENT16),Q}function I(R,T){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Sr&&R.minFilter!==Di?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function C(R){let T=R.target;T.removeEventListener("dispose",C),F(T),T.isVideoTexture&&d.delete(T)}function L(R){let T=R.target;T.removeEventListener("dispose",L),f(T)}function F(R){let T=i.get(R);if(T.__webglInit===void 0)return;let Q=R.source,ie=p.get(Q);if(ie){let ce=ie[T.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&D(R),Object.keys(ie).length===0&&p.delete(Q)}i.remove(R)}function D(R){let T=i.get(R);n.deleteTexture(T.__webglTexture);let Q=R.source,ie=p.get(Q);delete ie[T.__cacheKey],s.memory.textures--}function f(R){let T=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(T.__webglFramebuffer[ie]))for(let ce=0;ce<T.__webglFramebuffer[ie].length;ce++)n.deleteFramebuffer(T.__webglFramebuffer[ie][ce]);else n.deleteFramebuffer(T.__webglFramebuffer[ie]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ie])}else{if(Array.isArray(T.__webglFramebuffer))for(let ie=0;ie<T.__webglFramebuffer.length;ie++)n.deleteFramebuffer(T.__webglFramebuffer[ie]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ie=0;ie<T.__webglColorRenderbuffer.length;ie++)T.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ie]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Q=R.textures;for(let ie=0,ce=Q.length;ie<ce;ie++){let re=i.get(Q[ie]);re.__webglTexture&&(n.deleteTexture(re.__webglTexture),s.memory.textures--),i.remove(Q[ie])}i.remove(R)}let M=0;function S(){M=0}function _(){let R=M;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),M+=1,R}function P(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function U(R,T){let Q=i.get(R);if(R.isVideoTexture&&se(R),R.isRenderTargetTexture===!1&&R.version>0&&Q.__version!==R.version){let ie=R.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(Q,R,T);return}}t.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+T)}function B(R,T){let Q=i.get(R);if(R.version>0&&Q.__version!==R.version){Z(Q,R,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+T)}function q(R,T){let Q=i.get(R);if(R.version>0&&Q.__version!==R.version){Z(Q,R,T);return}t.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+T)}function $(R,T){let Q=i.get(R);if(R.version>0&&Q.__version!==R.version){he(Q,R,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+T)}let de={[js]:n.REPEAT,[Zs]:n.CLAMP_TO_EDGE,[_d]:n.MIRRORED_REPEAT},xe={[Sr]:n.NEAREST,[y2]:n.NEAREST_MIPMAP_NEAREST,[sc]:n.NEAREST_MIPMAP_LINEAR,[Di]:n.LINEAR,[Kd]:n.LINEAR_MIPMAP_NEAREST,[Ga]:n.LINEAR_MIPMAP_LINEAR},_e={[A2]:n.NEVER,[R2]:n.ALWAYS,[D2]:n.LESS,[uc]:n.LEQUAL,[E2]:n.EQUAL,[P2]:n.GEQUAL,[w2]:n.GREATER,[C2]:n.NOTEQUAL};function Ye(R,T){if(T.type===Aa&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Di||T.magFilter===Kd||T.magFilter===sc||T.magFilter===Ga||T.minFilter===Di||T.minFilter===Kd||T.minFilter===sc||T.minFilter===Ga)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,de[T.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,de[T.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,de[T.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,xe[T.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,xe[T.minFilter]),T.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,_e[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Sr||T.minFilter!==sc&&T.minFilter!==Ga||T.type===Aa&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ct(R,T){let Q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",C));let ie=T.source,ce=p.get(ie);ce===void 0&&(ce={},p.set(ie,ce));let re=P(T);if(re!==R.__cacheKey){ce[re]===void 0&&(ce[re]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,Q=!0),ce[re].usedTimes++;let We=ce[R.__cacheKey];We!==void 0&&(ce[R.__cacheKey].usedTimes--,We.usedTimes===0&&D(T)),R.__cacheKey=re,R.__webglTexture=ce[re].texture}return Q}function Z(R,T,Q){let ie=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ie=n.TEXTURE_3D);let ce=Ct(R,T),re=T.source;t.bindTexture(ie,R.__webglTexture,n.TEXTURE0+Q);let We=i.get(re);if(re.version!==We.__version||ce===!0){t.activeTexture(n.TEXTURE0+Q);let Pe=an.getPrimaries(an.workingColorSpace),Ne=T.colorSpace===Cs?null:an.getPrimaries(T.colorSpace),nn=T.colorSpace===Cs||Pe===Ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,nn);let Me=y(T.image,!1,r.maxTextureSize);Me=be(T,Me);let Oe=a.convert(T.format,T.colorSpace),ht=a.convert(T.type),xt=E(T.internalFormat,Oe,ht,T.colorSpace,T.isVideoTexture);Ye(ie,T);let $e,jt=T.mipmaps,Bt=T.isVideoTexture!==!0,Rn=We.__version===void 0||ce===!0,z=re.dataReady,we=I(T,Me);if(T.isDepthTexture)xt=A(T.format===$o,T.type),Rn&&(Bt?t.texStorage2D(n.TEXTURE_2D,1,xt,Me.width,Me.height):t.texImage2D(n.TEXTURE_2D,0,xt,Me.width,Me.height,0,Oe,ht,null));else if(T.isDataTexture)if(jt.length>0){Bt&&Rn&&t.texStorage2D(n.TEXTURE_2D,we,xt,jt[0].width,jt[0].height);for(let ne=0,le=jt.length;ne<le;ne++)$e=jt[ne],Bt?z&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,$e.width,$e.height,Oe,ht,$e.data):t.texImage2D(n.TEXTURE_2D,ne,xt,$e.width,$e.height,0,Oe,ht,$e.data);T.generateMipmaps=!1}else Bt?(Rn&&t.texStorage2D(n.TEXTURE_2D,we,xt,Me.width,Me.height),z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me.width,Me.height,Oe,ht,Me.data)):t.texImage2D(n.TEXTURE_2D,0,xt,Me.width,Me.height,0,Oe,ht,Me.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Bt&&Rn&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,xt,jt[0].width,jt[0].height,Me.depth);for(let ne=0,le=jt.length;ne<le;ne++)if($e=jt[ne],T.format!==Ar)if(Oe!==null)if(Bt){if(z)if(T.layerUpdates.size>0){let Le=W0($e.width,$e.height,T.format,T.type);for(let Re of T.layerUpdates){let Rt=$e.data.subarray(Re*Le/$e.data.BYTES_PER_ELEMENT,(Re+1)*Le/$e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,Re,$e.width,$e.height,1,Oe,Rt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,$e.width,$e.height,Me.depth,Oe,$e.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ne,xt,$e.width,$e.height,Me.depth,0,$e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?z&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,$e.width,$e.height,Me.depth,Oe,ht,$e.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ne,xt,$e.width,$e.height,Me.depth,0,Oe,ht,$e.data)}else{Bt&&Rn&&t.texStorage2D(n.TEXTURE_2D,we,xt,jt[0].width,jt[0].height);for(let ne=0,le=jt.length;ne<le;ne++)$e=jt[ne],T.format!==Ar?Oe!==null?Bt?z&&t.compressedTexSubImage2D(n.TEXTURE_2D,ne,0,0,$e.width,$e.height,Oe,$e.data):t.compressedTexImage2D(n.TEXTURE_2D,ne,xt,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?z&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,$e.width,$e.height,Oe,ht,$e.data):t.texImage2D(n.TEXTURE_2D,ne,xt,$e.width,$e.height,0,Oe,ht,$e.data)}else if(T.isDataArrayTexture)if(Bt){if(Rn&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,xt,Me.width,Me.height,Me.depth),z)if(T.layerUpdates.size>0){let ne=W0(Me.width,Me.height,T.format,T.type);for(let le of T.layerUpdates){let Le=Me.data.subarray(le*ne/Me.data.BYTES_PER_ELEMENT,(le+1)*ne/Me.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,le,Me.width,Me.height,1,Oe,ht,Le)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,Oe,ht,Me.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,xt,Me.width,Me.height,Me.depth,0,Oe,ht,Me.data);else if(T.isData3DTexture)Bt?(Rn&&t.texStorage3D(n.TEXTURE_3D,we,xt,Me.width,Me.height,Me.depth),z&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,Oe,ht,Me.data)):t.texImage3D(n.TEXTURE_3D,0,xt,Me.width,Me.height,Me.depth,0,Oe,ht,Me.data);else if(T.isFramebufferTexture){if(Rn)if(Bt)t.texStorage2D(n.TEXTURE_2D,we,xt,Me.width,Me.height);else{let ne=Me.width,le=Me.height;for(let Le=0;Le<we;Le++)t.texImage2D(n.TEXTURE_2D,Le,xt,ne,le,0,Oe,ht,null),ne>>=1,le>>=1}}else if(jt.length>0){if(Bt&&Rn){let ne=pe(jt[0]);t.texStorage2D(n.TEXTURE_2D,we,xt,ne.width,ne.height)}for(let ne=0,le=jt.length;ne<le;ne++)$e=jt[ne],Bt?z&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,Oe,ht,$e):t.texImage2D(n.TEXTURE_2D,ne,xt,Oe,ht,$e);T.generateMipmaps=!1}else if(Bt){if(Rn){let ne=pe(Me);t.texStorage2D(n.TEXTURE_2D,we,xt,ne.width,ne.height)}z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Oe,ht,Me)}else t.texImage2D(n.TEXTURE_2D,0,xt,Oe,ht,Me);g(T)&&m(ie),We.__version=re.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function he(R,T,Q){if(T.image.length!==6)return;let ie=Ct(R,T),ce=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+Q);let re=i.get(ce);if(ce.version!==re.__version||ie===!0){t.activeTexture(n.TEXTURE0+Q);let We=an.getPrimaries(an.workingColorSpace),Pe=T.colorSpace===Cs?null:an.getPrimaries(T.colorSpace),Ne=T.colorSpace===Cs||We===Pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let nn=T.isCompressedTexture||T.image[0].isCompressedTexture,Me=T.image[0]&&T.image[0].isDataTexture,Oe=[];for(let le=0;le<6;le++)!nn&&!Me?Oe[le]=y(T.image[le],!0,r.maxCubemapSize):Oe[le]=Me?T.image[le].image:T.image[le],Oe[le]=be(T,Oe[le]);let ht=Oe[0],xt=a.convert(T.format,T.colorSpace),$e=a.convert(T.type),jt=E(T.internalFormat,xt,$e,T.colorSpace),Bt=T.isVideoTexture!==!0,Rn=re.__version===void 0||ie===!0,z=ce.dataReady,we=I(T,ht);Ye(n.TEXTURE_CUBE_MAP,T);let ne;if(nn){Bt&&Rn&&t.texStorage2D(n.TEXTURE_CUBE_MAP,we,jt,ht.width,ht.height);for(let le=0;le<6;le++){ne=Oe[le].mipmaps;for(let Le=0;Le<ne.length;Le++){let Re=ne[Le];T.format!==Ar?xt!==null?Bt?z&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le,0,0,Re.width,Re.height,xt,Re.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le,jt,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le,0,0,Re.width,Re.height,xt,$e,Re.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le,jt,Re.width,Re.height,0,xt,$e,Re.data)}}}else{if(ne=T.mipmaps,Bt&&Rn){ne.length>0&&we++;let le=pe(Oe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,we,jt,le.width,le.height)}for(let le=0;le<6;le++)if(Me){Bt?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Oe[le].width,Oe[le].height,xt,$e,Oe[le].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,jt,Oe[le].width,Oe[le].height,0,xt,$e,Oe[le].data);for(let Le=0;Le<ne.length;Le++){let Rt=ne[Le].image[le].image;Bt?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le+1,0,0,Rt.width,Rt.height,xt,$e,Rt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le+1,jt,Rt.width,Rt.height,0,xt,$e,Rt.data)}}else{Bt?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,xt,$e,Oe[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,jt,xt,$e,Oe[le]);for(let Le=0;Le<ne.length;Le++){let Re=ne[Le];Bt?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le+1,0,0,xt,$e,Re.image[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le+1,jt,xt,$e,Re.image[le])}}}g(T)&&m(n.TEXTURE_CUBE_MAP),re.__version=ce.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function De(R,T,Q,ie,ce,re){let We=a.convert(Q.format,Q.colorSpace),Pe=a.convert(Q.type),Ne=E(Q.internalFormat,We,Pe,Q.colorSpace),nn=i.get(T),Me=i.get(Q);if(Me.__renderTarget=T,!nn.__hasExternalTextures){let Oe=Math.max(1,T.width>>re),ht=Math.max(1,T.height>>re);ce===n.TEXTURE_3D||ce===n.TEXTURE_2D_ARRAY?t.texImage3D(ce,re,Ne,Oe,ht,T.depth,0,We,Pe,null):t.texImage2D(ce,re,Ne,Oe,ht,0,We,Pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),te(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,ce,Me.__webglTexture,0,X(T)):(ce===n.TEXTURE_2D||ce>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,ce,Me.__webglTexture,re),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ve(R,T,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,R),T.depthBuffer){let ie=T.depthTexture,ce=ie&&ie.isDepthTexture?ie.type:null,re=A(T.stencilBuffer,ce),We=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=X(T);te(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe,re,T.width,T.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,re,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,re,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,We,n.RENDERBUFFER,R)}else{let ie=T.textures;for(let ce=0;ce<ie.length;ce++){let re=ie[ce],We=a.convert(re.format,re.colorSpace),Pe=a.convert(re.type),Ne=E(re.internalFormat,We,Pe,re.colorSpace),nn=X(T);Q&&te(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,nn,Ne,T.width,T.height):te(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nn,Ne,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Ne,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function qe(R,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ie=i.get(T.depthTexture);ie.__renderTarget=T,(!ie.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),U(T.depthTexture,0);let ce=ie.__webglTexture,re=X(T);if(T.depthTexture.format===Vo)te(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ce,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ce,0);else if(T.depthTexture.format===$o)te(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ce,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function ct(R){let T=i.get(R),Q=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let ie=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ie){let ce=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ie.removeEventListener("dispose",ce)};ie.addEventListener("dispose",ce),T.__depthDisposeCallback=ce}T.__boundDepthTexture=ie}if(R.depthTexture&&!T.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");qe(T.__webglFramebuffer,R)}else if(Q){T.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ie]),T.__webglDepthbuffer[ie]===void 0)T.__webglDepthbuffer[ie]=n.createRenderbuffer(),ve(T.__webglDepthbuffer[ie],R,!1);else{let ce=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=T.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,re)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ve(T.__webglDepthbuffer,R,!1);else{let ie=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ze(R,T,Q){let ie=i.get(R);T!==void 0&&De(ie.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&ct(R)}function vn(R){let T=R.texture,Q=i.get(R),ie=i.get(T);R.addEventListener("dispose",L);let ce=R.textures,re=R.isWebGLCubeRenderTarget===!0,We=ce.length>1;if(We||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=T.version,s.memory.textures++),re){Q.__webglFramebuffer=[];for(let Pe=0;Pe<6;Pe++)if(T.mipmaps&&T.mipmaps.length>0){Q.__webglFramebuffer[Pe]=[];for(let Ne=0;Ne<T.mipmaps.length;Ne++)Q.__webglFramebuffer[Pe][Ne]=n.createFramebuffer()}else Q.__webglFramebuffer[Pe]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Q.__webglFramebuffer=[];for(let Pe=0;Pe<T.mipmaps.length;Pe++)Q.__webglFramebuffer[Pe]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(We)for(let Pe=0,Ne=ce.length;Pe<Ne;Pe++){let nn=i.get(ce[Pe]);nn.__webglTexture===void 0&&(nn.__webglTexture=n.createTexture(),s.memory.textures++)}if(R.samples>0&&te(R)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let Pe=0;Pe<ce.length;Pe++){let Ne=ce[Pe];Q.__webglColorRenderbuffer[Pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[Pe]);let nn=a.convert(Ne.format,Ne.colorSpace),Me=a.convert(Ne.type),Oe=E(Ne.internalFormat,nn,Me,Ne.colorSpace,R.isXRRenderTarget===!0),ht=X(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,Oe,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,Q.__webglColorRenderbuffer[Pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),ve(Q.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(re){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),Ye(n.TEXTURE_CUBE_MAP,T);for(let Pe=0;Pe<6;Pe++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ne=0;Ne<T.mipmaps.length;Ne++)De(Q.__webglFramebuffer[Pe][Ne],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ne);else De(Q.__webglFramebuffer[Pe],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0);g(T)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(We){for(let Pe=0,Ne=ce.length;Pe<Ne;Pe++){let nn=ce[Pe],Me=i.get(nn);t.bindTexture(n.TEXTURE_2D,Me.__webglTexture),Ye(n.TEXTURE_2D,nn),De(Q.__webglFramebuffer,R,nn,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,0),g(nn)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let Pe=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Pe=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Pe,ie.__webglTexture),Ye(Pe,T),T.mipmaps&&T.mipmaps.length>0)for(let Ne=0;Ne<T.mipmaps.length;Ne++)De(Q.__webglFramebuffer[Ne],R,T,n.COLOR_ATTACHMENT0,Pe,Ne);else De(Q.__webglFramebuffer,R,T,n.COLOR_ATTACHMENT0,Pe,0);g(T)&&m(Pe),t.unbindTexture()}R.depthBuffer&&ct(R)}function Pn(R){let T=R.textures;for(let Q=0,ie=T.length;Q<ie;Q++){let ce=T[Q];if(g(ce)){let re=v(R),We=i.get(ce).__webglTexture;t.bindTexture(re,We),m(re),t.unbindTexture()}}}let Jt=[],O=[];function or(R){if(R.samples>0){if(te(R)===!1){let T=R.textures,Q=R.width,ie=R.height,ce=n.COLOR_BUFFER_BIT,re=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,We=i.get(R),Pe=T.length>1;if(Pe)for(let Ne=0;Ne<T.length;Ne++)t.bindFramebuffer(n.FRAMEBUFFER,We.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,We.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,We.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let Ne=0;Ne<T.length;Ne++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ce|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ce|=n.STENCIL_BUFFER_BIT)),Pe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,We.__webglColorRenderbuffer[Ne]);let nn=i.get(T[Ne]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,nn,0)}n.blitFramebuffer(0,0,Q,ie,0,0,Q,ie,ce,n.NEAREST),l===!0&&(Jt.length=0,O.length=0,Jt.push(n.COLOR_ATTACHMENT0+Ne),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Jt.push(re),O.push(re),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,O)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Jt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Pe)for(let Ne=0;Ne<T.length;Ne++){t.bindFramebuffer(n.FRAMEBUFFER,We.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.RENDERBUFFER,We.__webglColorRenderbuffer[Ne]);let nn=i.get(T[Ne]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,We.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.TEXTURE_2D,nn,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,We.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let T=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function X(R){return Math.min(r.maxSamples,R.samples)}function te(R){let T=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function se(R){let T=s.render.frame;d.get(R)!==T&&(d.set(R,T),R.update())}function be(R,T){let Q=R.colorSpace,ie=R.format,ce=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||Q!==zo&&Q!==Cs&&(an.getTransfer(Q)===bn?(ie!==Ar||ce!==Ya)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),T}function pe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=_,this.resetTextureUnits=S,this.setTexture2D=U,this.setTexture2DArray=B,this.setTexture3D=q,this.setTextureCube=$,this.rebindTextures=Ze,this.setupRenderTarget=vn,this.updateRenderTargetMipmap=Pn,this.updateMultisampleRenderTarget=or,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=De,this.useMultisampledRTT=te}function ky(n,e){function t(i,r=Cs){let a,s=an.getTransfer(r);if(i===Ya)return n.UNSIGNED_BYTE;if(i===eu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===tu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===I0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===R0)return n.BYTE;if(i===L0)return n.SHORT;if(i===ef)return n.UNSIGNED_SHORT;if(i===jd)return n.INT;if(i===Wa)return n.UNSIGNED_INT;if(i===Aa)return n.FLOAT;if(i===tf)return n.HALF_FLOAT;if(i===U0)return n.ALPHA;if(i===F0)return n.RGB;if(i===Ar)return n.RGBA;if(i===B0)return n.LUMINANCE;if(i===k0)return n.LUMINANCE_ALPHA;if(i===Vo)return n.DEPTH_COMPONENT;if(i===$o)return n.DEPTH_STENCIL;if(i===nf)return n.RED;if(i===nu)return n.RED_INTEGER;if(i===H0)return n.RG;if(i===iu)return n.RG_INTEGER;if(i===ru)return n.RGBA_INTEGER;if(i===oc||i===lc||i===fc||i===cc)if(s===bn)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===oc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===lc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===cc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===oc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===lc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===cc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===au||i===su||i===ou||i===lu)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===au)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===su)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ou)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===lu)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===fu||i===cu||i===du)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===fu||i===cu)return s===bn?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===du)return s===bn?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===uu||i===hu||i===pu||i===mu||i===xu||i===gu||i===Mu||i===bu||i===yu||i===_u||i===vu||i===Su||i===Tu||i===Au)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===uu)return s===bn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===hu)return s===bn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===pu)return s===bn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===mu)return s===bn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xu)return s===bn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gu)return s===bn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Mu)return s===bn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===bu)return s===bn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yu)return s===bn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_u)return s===bn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vu)return s===bn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Su)return s===bn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Tu)return s===bn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Au)return s===bn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===dc||i===Du||i===Eu)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===dc)return s===bn?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Du)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Eu)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===N0||i===wu||i===Cu||i===Pu)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===dc)return a.COMPRESSED_RED_RGTC1_EXT;if(i===wu)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Cu)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Pu)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Hy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ny=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,sp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new cr,a=e.properties.get(r);a.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new zn({vertexShader:Hy,fragmentShader:Ny,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new un(new bi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},op=class extends Ts{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",l=1,c=null,d=null,h=null,p=null,x=null,b=null,y=new sp,g=t.getContextAttributes(),m=null,v=null,E=[],A=[],I=new Zt,C=null,L=new Ji;L.viewport=new ci;let F=new Ji;F.viewport=new ci;let D=[L,F],f=new zd,M=null,S=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let he=E[Z];return he===void 0&&(he=new Zl,E[Z]=he),he.getTargetRaySpace()},this.getControllerGrip=function(Z){let he=E[Z];return he===void 0&&(he=new Zl,E[Z]=he),he.getGripSpace()},this.getHand=function(Z){let he=E[Z];return he===void 0&&(he=new Zl,E[Z]=he),he.getHandSpace()};function _(Z){let he=A.indexOf(Z.inputSource);if(he===-1)return;let De=E[he];De!==void 0&&(De.update(Z.inputSource,Z.frame,c||s),De.dispatchEvent({type:Z.type,data:Z.inputSource}))}function P(){r.removeEventListener("select",_),r.removeEventListener("selectstart",_),r.removeEventListener("selectend",_),r.removeEventListener("squeeze",_),r.removeEventListener("squeezestart",_),r.removeEventListener("squeezeend",_),r.removeEventListener("end",P),r.removeEventListener("inputsourceschange",U);for(let Z=0;Z<E.length;Z++){let he=A[Z];he!==null&&(A[Z]=null,E[Z].disconnect(he))}M=null,S=null,y.reset(),e.setRenderTarget(m),x=null,p=null,h=null,r=null,v=null,Ct.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return p!==null?p:x},this.getBinding=function(){return h},this.getFrame=function(){return b},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",_),r.addEventListener("selectstart",_),r.addEventListener("selectend",_),r.addEventListener("squeeze",_),r.addEventListener("squeezestart",_),r.addEventListener("squeezeend",_),r.addEventListener("end",P),r.addEventListener("inputsourceschange",U),g.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(I),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let De=null,ve=null,qe=null;g.depth&&(qe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,De=g.stencil?$o:Vo,ve=g.stencil?Zo:Wa);let ct={colorFormat:t.RGBA8,depthFormat:qe,scaleFactor:a};h=new XRWebGLBinding(r,t),p=h.createProjectionLayer(ct),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),v=new ta(p.textureWidth,p.textureHeight,{format:Ar,type:Ya,depthTexture:new Yo(p.textureWidth,p.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,De),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let De={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};x=new XRWebGLLayer(r,t,De),r.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),v=new ta(x.framebufferWidth,x.framebufferHeight,{format:Ar,type:Ya,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),Ct.setContext(r),Ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function U(Z){for(let he=0;he<Z.removed.length;he++){let De=Z.removed[he],ve=A.indexOf(De);ve>=0&&(A[ve]=null,E[ve].disconnect(De))}for(let he=0;he<Z.added.length;he++){let De=Z.added[he],ve=A.indexOf(De);if(ve===-1){for(let ct=0;ct<E.length;ct++)if(ct>=A.length){A.push(De),ve=ct;break}else if(A[ct]===null){A[ct]=De,ve=ct;break}if(ve===-1)break}let qe=E[ve];qe&&qe.connect(De)}}let B=new J,q=new J;function $(Z,he,De){B.setFromMatrixPosition(he.matrixWorld),q.setFromMatrixPosition(De.matrixWorld);let ve=B.distanceTo(q),qe=he.projectionMatrix.elements,ct=De.projectionMatrix.elements,Ze=qe[14]/(qe[10]-1),vn=qe[14]/(qe[10]+1),Pn=(qe[9]+1)/qe[5],Jt=(qe[9]-1)/qe[5],O=(qe[8]-1)/qe[0],or=(ct[8]+1)/ct[0],X=Ze*O,te=Ze*or,se=ve/(-O+or),be=se*-O;if(he.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(be),Z.translateZ(se),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),qe[10]===-1)Z.projectionMatrix.copy(he.projectionMatrix),Z.projectionMatrixInverse.copy(he.projectionMatrixInverse);else{let pe=Ze+se,R=vn+se,T=X-be,Q=te+(ve-be),ie=Pn*vn/R*pe,ce=Jt*vn/R*pe;Z.projectionMatrix.makePerspective(T,Q,ie,ce,pe,R),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function de(Z,he){he===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(he.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let he=Z.near,De=Z.far;y.texture!==null&&(y.depthNear>0&&(he=y.depthNear),y.depthFar>0&&(De=y.depthFar)),f.near=F.near=L.near=he,f.far=F.far=L.far=De,(M!==f.near||S!==f.far)&&(r.updateRenderState({depthNear:f.near,depthFar:f.far}),M=f.near,S=f.far),L.layers.mask=Z.layers.mask|2,F.layers.mask=Z.layers.mask|4,f.layers.mask=L.layers.mask|F.layers.mask;let ve=Z.parent,qe=f.cameras;de(f,ve);for(let ct=0;ct<qe.length;ct++)de(qe[ct],ve);qe.length===2?$(f,L,F):f.projectionMatrix.copy(L.projectionMatrix),xe(Z,f,ve)};function xe(Z,he,De){De===null?Z.matrix.copy(he.matrixWorld):(Z.matrix.copy(De.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(he.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(he.projectionMatrix),Z.projectionMatrixInverse.copy(he.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Wl*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return f},this.getFoveation=function(){if(!(p===null&&x===null))return l},this.setFoveation=function(Z){l=Z,p!==null&&(p.fixedFoveation=Z),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=Z)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(f)};let _e=null;function Ye(Z,he){if(d=he.getViewerPose(c||s),b=he,d!==null){let De=d.views;x!==null&&(e.setRenderTargetFramebuffer(v,x.framebuffer),e.setRenderTarget(v));let ve=!1;De.length!==f.cameras.length&&(f.cameras.length=0,ve=!0);for(let Ze=0;Ze<De.length;Ze++){let vn=De[Ze],Pn=null;if(x!==null)Pn=x.getViewport(vn);else{let O=h.getViewSubImage(p,vn);Pn=O.viewport,Ze===0&&(e.setRenderTargetTextures(v,O.colorTexture,p.ignoreDepthValues?void 0:O.depthStencilTexture),e.setRenderTarget(v))}let Jt=D[Ze];Jt===void 0&&(Jt=new Ji,Jt.layers.enable(Ze),Jt.viewport=new ci,D[Ze]=Jt),Jt.matrix.fromArray(vn.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(vn.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(Pn.x,Pn.y,Pn.width,Pn.height),Ze===0&&(f.matrix.copy(Jt.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale)),ve===!0&&f.cameras.push(Jt)}let qe=r.enabledFeatures;if(qe&&qe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&h){let Ze=h.getDepthInformation(De[0]);Ze&&Ze.isValid&&Ze.texture&&y.init(e,Ze,r.renderState)}}for(let De=0;De<E.length;De++){let ve=A[De],qe=E[De];ve!==null&&qe!==void 0&&qe.update(ve,he,c||s)}_e&&_e(Z,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),b=null}let Ct=new l3;Ct.setAnimationLoop(Ye),this.setAnimationLoop=function(Z){_e=Z},this.dispose=function(){}}},el=new Oa,Vy=new dn;function Oy(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,X0(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,v,E,A){m.isMeshBasicMaterial||m.isMeshLambertMaterial?a(g,m):m.isMeshToonMaterial?(a(g,m),h(g,m)):m.isMeshPhongMaterial?(a(g,m),d(g,m)):m.isMeshStandardMaterial?(a(g,m),p(g,m),m.isMeshPhysicalMaterial&&x(g,m,A)):m.isMeshMatcapMaterial?(a(g,m),b(g,m)):m.isMeshDepthMaterial?a(g,m):m.isMeshDistanceMaterial?(a(g,m),y(g,m)):m.isMeshNormalMaterial?a(g,m):m.isLineBasicMaterial?(s(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,E):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ur&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ur&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),E=v.envMap,A=v.envMapRotation;E&&(g.envMap.value=E,el.copy(A),el.x*=-1,el.y*=-1,el.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(el.y*=-1,el.z*=-1),g.envMapRotation.value.setFromMatrix4(Vy.makeRotationFromEuler(el)),g.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function s(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,E){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=E*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function d(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function p(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function x(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ur&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function b(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function $y(n,e,t,i){let r={},a={},s=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,E){let A=E.program;i.uniformBlockBinding(v,A)}function c(v,E){let A=r[v.id];A===void 0&&(b(v),A=d(v),r[v.id]=A,v.addEventListener("dispose",g));let I=E.program;i.updateUBOMapping(v,I);let C=e.render.frame;a[v.id]!==C&&(p(v),a[v.id]=C)}function d(v){let E=h();v.__bindingPointIndex=E;let A=n.createBuffer(),I=v.__size,C=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,I,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,A),A}function h(){for(let v=0;v<o;v++)if(s.indexOf(v)===-1)return s.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(v){let E=r[v.id],A=v.uniforms,I=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let C=0,L=A.length;C<L;C++){let F=Array.isArray(A[C])?A[C]:[A[C]];for(let D=0,f=F.length;D<f;D++){let M=F[D];if(x(M,C,D,I)===!0){let S=M.__offset,_=Array.isArray(M.value)?M.value:[M.value],P=0;for(let U=0;U<_.length;U++){let B=_[U],q=y(B);typeof B=="number"||typeof B=="boolean"?(M.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,S+P,M.__data)):B.isMatrix3?(M.__data[0]=B.elements[0],M.__data[1]=B.elements[1],M.__data[2]=B.elements[2],M.__data[3]=0,M.__data[4]=B.elements[3],M.__data[5]=B.elements[4],M.__data[6]=B.elements[5],M.__data[7]=0,M.__data[8]=B.elements[6],M.__data[9]=B.elements[7],M.__data[10]=B.elements[8],M.__data[11]=0):(B.toArray(M.__data,P),P+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,S,M.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function x(v,E,A,I){let C=v.value,L=E+"_"+A;if(I[L]===void 0)return typeof C=="number"||typeof C=="boolean"?I[L]=C:I[L]=C.clone(),!0;{let F=I[L];if(typeof C=="number"||typeof C=="boolean"){if(F!==C)return I[L]=C,!0}else if(F.equals(C)===!1)return F.copy(C),!0}return!1}function b(v){let E=v.uniforms,A=0,I=16;for(let L=0,F=E.length;L<F;L++){let D=Array.isArray(E[L])?E[L]:[E[L]];for(let f=0,M=D.length;f<M;f++){let S=D[f],_=Array.isArray(S.value)?S.value:[S.value];for(let P=0,U=_.length;P<U;P++){let B=_[P],q=y(B),$=A%I,de=$%q.boundary,xe=$+de;A+=de,xe!==0&&I-xe<q.storage&&(A+=I-xe),S.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),S.__offset=A,A+=q.storage}}}let C=A%I;return C>0&&(A+=I-C),v.__size=A,v.__cache={},this}function y(v){let E={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(E.boundary=4,E.storage=4):v.isVector2?(E.boundary=8,E.storage=8):v.isVector3||v.isColor?(E.boundary=16,E.storage=12):v.isVector4?(E.boundary=16,E.storage=16):v.isMatrix3?(E.boundary=48,E.storage=48):v.isMatrix4?(E.boundary=64,E.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),E}function g(v){let E=v.target;E.removeEventListener("dispose",g);let A=s.indexOf(E.__bindingPointIndex);s.splice(A,1),n.deleteBuffer(r[E.id]),delete r[E.id],delete a[E.id]}function m(){for(let v in r)n.deleteBuffer(r[v]);s=[],r={},a={}}return{bind:l,update:c,dispose:m}}var Bu=class{constructor(e={}){let{canvas:t=L2(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=s;let b=new Uint32Array(4),y=new Int32Array(4),g=null,m=null,v=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Or,this.toneMapping=ws,this.toneMappingExposure=1;let A=this,I=!1,C=0,L=0,F=null,D=-1,f=null,M=new ci,S=new ci,_=null,P=new Ot(0),U=0,B=t.width,q=t.height,$=1,de=null,xe=null,_e=new ci(0,0,B,q),Ye=new ci(0,0,B,q),Ct=!1,Z=new Wf,he=!1,De=!1;this.transmissionResolutionScale=1;let ve=new dn,qe=new dn,ct=new J,Ze=new ci,vn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pn=!1;function Jt(){return F===null?$:1}let O=i;function or(w,G){return t.getContext(w,G)}try{let w={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"174"}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",Re,!1),O===null){let G="webgl2";if(O=or(G,w),O===null)throw or(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let X,te,se,be,pe,R,T,Q,ie,ce,re,We,Pe,Ne,nn,Me,Oe,ht,xt,$e,jt,Bt,Rn,z;function we(){X=new sb(O),X.init(),Bt=new ky(O,X),te=new jM(O,X,e,Bt),se=new Fy(O,X),te.reverseDepthBuffer&&p&&se.buffers.depth.setReversed(!0),be=new fb(O),pe=new vy,R=new By(O,X,se,pe,te,Bt,be),T=new tb(A),Q=new ab(A),ie=new mg(O),Rn=new ZM(O,ie),ce=new ob(O,ie,be,Rn),re=new db(O,ce,ie,be),xt=new cb(O,te,R),Me=new eb(pe),We=new _y(A,T,Q,X,te,Rn,Me),Pe=new Oy(A,pe),Ne=new Ty,nn=new Py(X),ht=new qM(A,T,Q,se,re,x,l),Oe=new Iy(A,re,te),z=new $y(O,be,te,se),$e=new KM(O,X,be),jt=new lb(O,X,be),be.programs=We.programs,A.capabilities=te,A.extensions=X,A.properties=pe,A.renderLists=Ne,A.shadowMap=Oe,A.state=se,A.info=be}we();let ne=new op(A,O);this.xr=ne,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let w=X.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=X.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(w){w!==void 0&&($=w,this.setSize(B,q,!1))},this.getSize=function(w){return w.set(B,q)},this.setSize=function(w,G,K=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=w,q=G,t.width=Math.floor(w*$),t.height=Math.floor(G*$),K===!0&&(t.style.width=w+"px",t.style.height=G+"px"),this.setViewport(0,0,w,G)},this.getDrawingBufferSize=function(w){return w.set(B*$,q*$).floor()},this.setDrawingBufferSize=function(w,G,K){B=w,q=G,$=K,t.width=Math.floor(w*K),t.height=Math.floor(G*K),this.setViewport(0,0,w,G)},this.getCurrentViewport=function(w){return w.copy(M)},this.getViewport=function(w){return w.copy(_e)},this.setViewport=function(w,G,K,j){w.isVector4?_e.set(w.x,w.y,w.z,w.w):_e.set(w,G,K,j),se.viewport(M.copy(_e).multiplyScalar($).round())},this.getScissor=function(w){return w.copy(Ye)},this.setScissor=function(w,G,K,j){w.isVector4?Ye.set(w.x,w.y,w.z,w.w):Ye.set(w,G,K,j),se.scissor(S.copy(Ye).multiplyScalar($).round())},this.getScissorTest=function(){return Ct},this.setScissorTest=function(w){se.setScissorTest(Ct=w)},this.setOpaqueSort=function(w){de=w},this.setTransparentSort=function(w){xe=w},this.getClearColor=function(w){return w.copy(ht.getClearColor())},this.setClearColor=function(){ht.setClearColor(...arguments)},this.getClearAlpha=function(){return ht.getClearAlpha()},this.setClearAlpha=function(){ht.setClearAlpha(...arguments)},this.clear=function(w=!0,G=!0,K=!0){let j=0;if(w){let Y=!1;if(F!==null){let me=F.texture.format;Y=me===ru||me===iu||me===nu}if(Y){let me=F.texture.type,Ce=me===Ya||me===Wa||me===ef||me===Zo||me===eu||me===tu,ke=ht.getClearColor(),ze=ht.getClearAlpha(),gt=ke.r,_t=ke.g,rt=ke.b;Ce?(b[0]=gt,b[1]=_t,b[2]=rt,b[3]=ze,O.clearBufferuiv(O.COLOR,0,b)):(y[0]=gt,y[1]=_t,y[2]=rt,y[3]=ze,O.clearBufferiv(O.COLOR,0,y))}else j|=O.COLOR_BUFFER_BIT}G&&(j|=O.DEPTH_BUFFER_BIT),K&&(j|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),ht.dispose(),Ne.dispose(),nn.dispose(),pe.dispose(),T.dispose(),Q.dispose(),re.dispose(),Rn.dispose(),z.dispose(),We.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",cm),ne.removeEventListener("sessionend",dm),Io.stop()};function le(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let w=be.autoReset,G=Oe.enabled,K=Oe.autoUpdate,j=Oe.needsUpdate,Y=Oe.type;we(),be.autoReset=w,Oe.enabled=G,Oe.autoUpdate=K,Oe.needsUpdate=j,Oe.type=Y}function Re(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Rt(w){let G=w.target;G.removeEventListener("dispose",Rt),li(G)}function li(w){Gi(w),pe.remove(w)}function Gi(w){let G=pe.get(w).programs;G!==void 0&&(G.forEach(function(K){We.releaseProgram(K)}),w.isShaderMaterial&&We.releaseShaderCache(w))}this.renderBufferDirect=function(w,G,K,j,Y,me){G===null&&(G=vn);let Ce=Y.isMesh&&Y.matrixWorld.determinant()<0,ke=mx(w,G,K,j,Y);se.setMaterial(j,Ce);let ze=K.index,gt=1;if(j.wireframe===!0){if(ze=ce.getWireframeAttribute(K),ze===void 0)return;gt=2}let _t=K.drawRange,rt=K.attributes.position,rn=_t.start*gt,hn=(_t.start+_t.count)*gt;me!==null&&(rn=Math.max(rn,me.start*gt),hn=Math.min(hn,(me.start+me.count)*gt)),ze!==null?(rn=Math.max(rn,0),hn=Math.min(hn,ze.count)):rt!=null&&(rn=Math.max(rn,0),hn=Math.min(hn,rt.count));let gi=hn-rn;if(gi<0||gi===1/0)return;Rn.setup(Y,j,ke,K,ze);let fi,ln=$e;if(ze!==null&&(fi=ie.get(ze),ln=jt,ln.setIndex(fi)),Y.isMesh)j.wireframe===!0?(se.setLineWidth(j.wireframeLinewidth*Jt()),ln.setMode(O.LINES)):ln.setMode(O.TRIANGLES);else if(Y.isLine){let st=j.linewidth;st===void 0&&(st=1),se.setLineWidth(st*Jt()),Y.isLineSegments?ln.setMode(O.LINES):Y.isLineLoop?ln.setMode(O.LINE_LOOP):ln.setMode(O.LINE_STRIP)}else Y.isPoints?ln.setMode(O.POINTS):Y.isSprite&&ln.setMode(O.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)ao("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ln.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(X.get("WEBGL_multi_draw"))ln.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let st=Y._multiDrawStarts,Ni=Y._multiDrawCounts,pn=Y._multiDrawCount,ba=ze?ie.get(ze).bytesPerElement:1,Pl=pe.get(j).currentProgram.getUniforms();for(let Hr=0;Hr<pn;Hr++)Pl.setValue(O,"_gl_DrawID",Hr),ln.render(st[Hr]/ba,Ni[Hr])}else if(Y.isInstancedMesh)ln.renderInstances(rn,gi,Y.count);else if(K.isInstancedBufferGeometry){let st=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ni=Math.min(K.instanceCount,st);ln.renderInstances(rn,gi,Ni)}else ln.render(rn,gi)};function Mn(w,G,K){w.transparent===!0&&w.side===Xa&&w.forceSinglePass===!1?(w.side=ur,w.needsUpdate=!0,Wc(w,G,K),w.side=vs,w.needsUpdate=!0,Wc(w,G,K),w.side=Xa):Wc(w,G,K)}this.compile=function(w,G,K=null){K===null&&(K=w),m=nn.get(K),m.init(G),E.push(m),K.traverseVisible(function(Y){Y.isLight&&Y.layers.test(G.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),w!==K&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(G.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),m.setupLights();let j=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let me=Y.material;if(me)if(Array.isArray(me))for(let Ce=0;Ce<me.length;Ce++){let ke=me[Ce];Mn(ke,K,Y),j.add(ke)}else Mn(me,K,Y),j.add(me)}),m=E.pop(),j},this.compileAsync=function(w,G,K=null){let j=this.compile(w,G,K);return new Promise(Y=>{function me(){if(j.forEach(function(Ce){pe.get(Ce).currentProgram.isReady()&&j.delete(Ce)}),j.size===0){Y(w);return}setTimeout(me,10)}X.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Ma=null;function ps(w){Ma&&Ma(w)}function cm(){Io.stop()}function dm(){Io.start()}let Io=new l3;Io.setAnimationLoop(ps),typeof self<"u"&&Io.setContext(self),this.setAnimationLoop=function(w){Ma=w,ne.setAnimationLoop(w),w===null?Io.stop():Io.start()},ne.addEventListener("sessionstart",cm),ne.addEventListener("sessionend",dm),this.render=function(w,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(G),G=ne.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,G,F),m=nn.get(w,E.length),m.init(G),E.push(m),qe.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Z.setFromProjectionMatrix(qe),De=this.localClippingEnabled,he=Me.init(this.clippingPlanes,De),g=Ne.get(w,v.length),g.init(),v.push(g),ne.enabled===!0&&ne.isPresenting===!0){let me=A.xr.getDepthSensingMesh();me!==null&&Jh(me,G,-1/0,A.sortObjects)}Jh(w,G,0,A.sortObjects),g.finish(),A.sortObjects===!0&&g.sort(de,xe),Pn=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Pn&&ht.addToRenderList(g,w),this.info.render.frame++,he===!0&&Me.beginShadows();let K=m.state.shadowsArray;Oe.render(K,w,G),he===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=g.opaque,Y=g.transmissive;if(m.setupLights(),G.isArrayCamera){let me=G.cameras;if(Y.length>0)for(let Ce=0,ke=me.length;Ce<ke;Ce++){let ze=me[Ce];hm(j,Y,w,ze)}Pn&&ht.render(w);for(let Ce=0,ke=me.length;Ce<ke;Ce++){let ze=me[Ce];um(g,w,ze,ze.viewport)}}else Y.length>0&&hm(j,Y,w,G),Pn&&ht.render(w),um(g,w,G);F!==null&&L===0&&(R.updateMultisampleRenderTarget(F),R.updateRenderTargetMipmap(F)),w.isScene===!0&&w.onAfterRender(A,w,G),Rn.resetDefaultState(),D=-1,f=null,E.pop(),E.length>0?(m=E[E.length-1],he===!0&&Me.setGlobalState(A.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Jh(w,G,K,j){if(w.visible===!1)return;if(w.layers.test(G.layers)){if(w.isGroup)K=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(G);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Z.intersectsSprite(w)){j&&Ze.setFromMatrixPosition(w.matrixWorld).applyMatrix4(qe);let Ce=re.update(w),ke=w.material;ke.visible&&g.push(w,Ce,ke,K,Ze.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Z.intersectsObject(w))){let Ce=re.update(w),ke=w.material;if(j&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ze.copy(w.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Ze.copy(Ce.boundingSphere.center)),Ze.applyMatrix4(w.matrixWorld).applyMatrix4(qe)),Array.isArray(ke)){let ze=Ce.groups;for(let gt=0,_t=ze.length;gt<_t;gt++){let rt=ze[gt],rn=ke[rt.materialIndex];rn&&rn.visible&&g.push(w,Ce,rn,K,Ze.z,rt)}}else ke.visible&&g.push(w,Ce,ke,K,Ze.z,null)}}let me=w.children;for(let Ce=0,ke=me.length;Ce<ke;Ce++)Jh(me[Ce],G,K,j)}function um(w,G,K,j){let Y=w.opaque,me=w.transmissive,Ce=w.transparent;m.setupLightsView(K),he===!0&&Me.setGlobalState(A.clippingPlanes,K),j&&se.viewport(M.copy(j)),Y.length>0&&Yc(Y,G,K),me.length>0&&Yc(me,G,K),Ce.length>0&&Yc(Ce,G,K),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function hm(w,G,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[j.id]===void 0&&(m.state.transmissionRenderTarget[j.id]=new ta(1,1,{generateMipmaps:!0,type:X.has("EXT_color_buffer_half_float")||X.has("EXT_color_buffer_float")?tf:Ya,minFilter:Ga,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:an.workingColorSpace}));let me=m.state.transmissionRenderTarget[j.id],Ce=j.viewport||M;me.setSize(Ce.z*A.transmissionResolutionScale,Ce.w*A.transmissionResolutionScale);let ke=A.getRenderTarget();A.setRenderTarget(me),A.getClearColor(P),U=A.getClearAlpha(),U<1&&A.setClearColor(16777215,.5),A.clear(),Pn&&ht.render(K);let ze=A.toneMapping;A.toneMapping=ws;let gt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),m.setupLightsView(j),he===!0&&Me.setGlobalState(A.clippingPlanes,j),Yc(w,K,j),R.updateMultisampleRenderTarget(me),R.updateRenderTargetMipmap(me),X.has("WEBGL_multisampled_render_to_texture")===!1){let _t=!1;for(let rt=0,rn=G.length;rt<rn;rt++){let hn=G[rt],gi=hn.object,fi=hn.geometry,ln=hn.material,st=hn.group;if(ln.side===Xa&&gi.layers.test(j.layers)){let Ni=ln.side;ln.side=ur,ln.needsUpdate=!0,pm(gi,K,j,fi,ln,st),ln.side=Ni,ln.needsUpdate=!0,_t=!0}}_t===!0&&(R.updateMultisampleRenderTarget(me),R.updateRenderTargetMipmap(me))}A.setRenderTarget(ke),A.setClearColor(P,U),gt!==void 0&&(j.viewport=gt),A.toneMapping=ze}function Yc(w,G,K){let j=G.isScene===!0?G.overrideMaterial:null;for(let Y=0,me=w.length;Y<me;Y++){let Ce=w[Y],ke=Ce.object,ze=Ce.geometry,gt=j===null?Ce.material:j,_t=Ce.group;ke.layers.test(K.layers)&&pm(ke,G,K,ze,gt,_t)}}function pm(w,G,K,j,Y,me){w.onBeforeRender(A,G,K,j,Y,me),w.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(A,G,K,j,w,me),Y.transparent===!0&&Y.side===Xa&&Y.forceSinglePass===!1?(Y.side=ur,Y.needsUpdate=!0,A.renderBufferDirect(K,G,j,Y,w,me),Y.side=vs,Y.needsUpdate=!0,A.renderBufferDirect(K,G,j,Y,w,me),Y.side=Xa):A.renderBufferDirect(K,G,j,Y,w,me),w.onAfterRender(A,G,K,j,Y,me)}function Wc(w,G,K){G.isScene!==!0&&(G=vn);let j=pe.get(w),Y=m.state.lights,me=m.state.shadowsArray,Ce=Y.state.version,ke=We.getParameters(w,Y.state,me,G,K),ze=We.getProgramCacheKey(ke),gt=j.programs;j.environment=w.isMeshStandardMaterial?G.environment:null,j.fog=G.fog,j.envMap=(w.isMeshStandardMaterial?Q:T).get(w.envMap||j.environment),j.envMapRotation=j.environment!==null&&w.envMap===null?G.environmentRotation:w.envMapRotation,gt===void 0&&(w.addEventListener("dispose",Rt),gt=new Map,j.programs=gt);let _t=gt.get(ze);if(_t!==void 0){if(j.currentProgram===_t&&j.lightsStateVersion===Ce)return xm(w,ke),_t}else ke.uniforms=We.getUniforms(w),w.onBeforeCompile(ke,A),_t=We.acquireProgram(ke,ze),gt.set(ze,_t),j.uniforms=ke.uniforms;let rt=j.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(rt.clippingPlanes=Me.uniform),xm(w,ke),j.needsLights=gx(w),j.lightsStateVersion=Ce,j.needsLights&&(rt.ambientLightColor.value=Y.state.ambient,rt.lightProbe.value=Y.state.probe,rt.directionalLights.value=Y.state.directional,rt.directionalLightShadows.value=Y.state.directionalShadow,rt.spotLights.value=Y.state.spot,rt.spotLightShadows.value=Y.state.spotShadow,rt.rectAreaLights.value=Y.state.rectArea,rt.ltc_1.value=Y.state.rectAreaLTC1,rt.ltc_2.value=Y.state.rectAreaLTC2,rt.pointLights.value=Y.state.point,rt.pointLightShadows.value=Y.state.pointShadow,rt.hemisphereLights.value=Y.state.hemi,rt.directionalShadowMap.value=Y.state.directionalShadowMap,rt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,rt.spotShadowMap.value=Y.state.spotShadowMap,rt.spotLightMatrix.value=Y.state.spotLightMatrix,rt.spotLightMap.value=Y.state.spotLightMap,rt.pointShadowMap.value=Y.state.pointShadowMap,rt.pointShadowMatrix.value=Y.state.pointShadowMatrix),j.currentProgram=_t,j.uniformsList=null,_t}function mm(w){if(w.uniformsList===null){let G=w.currentProgram.getUniforms();w.uniformsList=of.seqWithValue(G.seq,w.uniforms)}return w.uniformsList}function xm(w,G){let K=pe.get(w);K.outputColorSpace=G.outputColorSpace,K.batching=G.batching,K.batchingColor=G.batchingColor,K.instancing=G.instancing,K.instancingColor=G.instancingColor,K.instancingMorph=G.instancingMorph,K.skinning=G.skinning,K.morphTargets=G.morphTargets,K.morphNormals=G.morphNormals,K.morphColors=G.morphColors,K.morphTargetsCount=G.morphTargetsCount,K.numClippingPlanes=G.numClippingPlanes,K.numIntersection=G.numClipIntersection,K.vertexAlphas=G.vertexAlphas,K.vertexTangents=G.vertexTangents,K.toneMapping=G.toneMapping}function mx(w,G,K,j,Y){G.isScene!==!0&&(G=vn),R.resetTextureUnits();let me=G.fog,Ce=j.isMeshStandardMaterial?G.environment:null,ke=F===null?A.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:zo,ze=(j.isMeshStandardMaterial?Q:T).get(j.envMap||Ce),gt=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,_t=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),rt=!!K.morphAttributes.position,rn=!!K.morphAttributes.normal,hn=!!K.morphAttributes.color,gi=ws;j.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(gi=A.toneMapping);let fi=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ln=fi!==void 0?fi.length:0,st=pe.get(j),Ni=m.state.lights;if(he===!0&&(De===!0||w!==f)){let lr=w===f&&j.id===D;Me.setState(j,w,lr)}let pn=!1;j.version===st.__version?(st.needsLights&&st.lightsStateVersion!==Ni.state.version||st.outputColorSpace!==ke||Y.isBatchedMesh&&st.batching===!1||!Y.isBatchedMesh&&st.batching===!0||Y.isBatchedMesh&&st.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&st.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&st.instancing===!1||!Y.isInstancedMesh&&st.instancing===!0||Y.isSkinnedMesh&&st.skinning===!1||!Y.isSkinnedMesh&&st.skinning===!0||Y.isInstancedMesh&&st.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&st.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&st.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&st.instancingMorph===!1&&Y.morphTexture!==null||st.envMap!==ze||j.fog===!0&&st.fog!==me||st.numClippingPlanes!==void 0&&(st.numClippingPlanes!==Me.numPlanes||st.numIntersection!==Me.numIntersection)||st.vertexAlphas!==gt||st.vertexTangents!==_t||st.morphTargets!==rt||st.morphNormals!==rn||st.morphColors!==hn||st.toneMapping!==gi||st.morphTargetsCount!==ln)&&(pn=!0):(pn=!0,st.__version=j.version);let ba=st.currentProgram;pn===!0&&(ba=Wc(j,G,Y));let Pl=!1,Hr=!1,Pf=!1,qn=ba.getUniforms(),Kr=st.uniforms;if(se.useProgram(ba.program)&&(Pl=!0,Hr=!0,Pf=!0),j.id!==D&&(D=j.id,Hr=!0),Pl||f!==w){se.buffers.depth.getReversed()?(ve.copy(w.projectionMatrix),U2(ve),F2(ve),qn.setValue(O,"projectionMatrix",ve)):qn.setValue(O,"projectionMatrix",w.projectionMatrix),qn.setValue(O,"viewMatrix",w.matrixWorldInverse);let vr=qn.map.cameraPosition;vr!==void 0&&vr.setValue(O,ct.setFromMatrixPosition(w.matrixWorld)),te.logarithmicDepthBuffer&&qn.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&qn.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),f!==w&&(f=w,Hr=!0,Pf=!0)}if(Y.isSkinnedMesh){qn.setOptional(O,Y,"bindMatrix"),qn.setOptional(O,Y,"bindMatrixInverse");let lr=Y.skeleton;lr&&(lr.boneTexture===null&&lr.computeBoneTexture(),qn.setValue(O,"boneTexture",lr.boneTexture,R))}Y.isBatchedMesh&&(qn.setOptional(O,Y,"batchingTexture"),qn.setValue(O,"batchingTexture",Y._matricesTexture,R),qn.setOptional(O,Y,"batchingIdTexture"),qn.setValue(O,"batchingIdTexture",Y._indirectTexture,R),qn.setOptional(O,Y,"batchingColorTexture"),Y._colorsTexture!==null&&qn.setValue(O,"batchingColorTexture",Y._colorsTexture,R));let jr=K.morphAttributes;if((jr.position!==void 0||jr.normal!==void 0||jr.color!==void 0)&&xt.update(Y,K,ba),(Hr||st.receiveShadow!==Y.receiveShadow)&&(st.receiveShadow=Y.receiveShadow,qn.setValue(O,"receiveShadow",Y.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Kr.envMap.value=ze,Kr.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&G.environment!==null&&(Kr.envMapIntensity.value=G.environmentIntensity),Hr&&(qn.setValue(O,"toneMappingExposure",A.toneMappingExposure),st.needsLights&&xx(Kr,Pf),me&&j.fog===!0&&Pe.refreshFogUniforms(Kr,me),Pe.refreshMaterialUniforms(Kr,j,$,q,m.state.transmissionRenderTarget[w.id]),of.upload(O,mm(st),Kr,R)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(of.upload(O,mm(st),Kr,R),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&qn.setValue(O,"center",Y.center),qn.setValue(O,"modelViewMatrix",Y.modelViewMatrix),qn.setValue(O,"normalMatrix",Y.normalMatrix),qn.setValue(O,"modelMatrix",Y.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let lr=j.uniformsGroups;for(let vr=0,Qh=lr.length;vr<Qh;vr++){let Uo=lr[vr];z.update(Uo,ba),z.bind(Uo,ba)}}return ba}function xx(w,G){w.ambientLightColor.needsUpdate=G,w.lightProbe.needsUpdate=G,w.directionalLights.needsUpdate=G,w.directionalLightShadows.needsUpdate=G,w.pointLights.needsUpdate=G,w.pointLightShadows.needsUpdate=G,w.spotLights.needsUpdate=G,w.spotLightShadows.needsUpdate=G,w.rectAreaLights.needsUpdate=G,w.hemisphereLights.needsUpdate=G}function gx(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(w,G,K){pe.get(w.texture).__webglTexture=G,pe.get(w.depthTexture).__webglTexture=K;let j=pe.get(w);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=K===void 0,j.__autoAllocateDepthBuffer||X.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,G){let K=pe.get(w);K.__webglFramebuffer=G,K.__useDefaultFramebuffer=G===void 0};let Mx=O.createFramebuffer();this.setRenderTarget=function(w,G=0,K=0){F=w,C=G,L=K;let j=!0,Y=null,me=!1,Ce=!1;if(w){let ze=pe.get(w);if(ze.__useDefaultFramebuffer!==void 0)se.bindFramebuffer(O.FRAMEBUFFER,null),j=!1;else if(ze.__webglFramebuffer===void 0)R.setupRenderTarget(w);else if(ze.__hasExternalTextures)R.rebindTextures(w,pe.get(w.texture).__webglTexture,pe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let rt=w.depthTexture;if(ze.__boundDepthTexture!==rt){if(rt!==null&&pe.has(rt)&&(w.width!==rt.image.width||w.height!==rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(w)}}let gt=w.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(Ce=!0);let _t=pe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(_t[G])?Y=_t[G][K]:Y=_t[G],me=!0):w.samples>0&&R.useMultisampledRTT(w)===!1?Y=pe.get(w).__webglMultisampledFramebuffer:Array.isArray(_t)?Y=_t[K]:Y=_t,M.copy(w.viewport),S.copy(w.scissor),_=w.scissorTest}else M.copy(_e).multiplyScalar($).floor(),S.copy(Ye).multiplyScalar($).floor(),_=Ct;if(K!==0&&(Y=Mx),se.bindFramebuffer(O.FRAMEBUFFER,Y)&&j&&se.drawBuffers(w,Y),se.viewport(M),se.scissor(S),se.setScissorTest(_),me){let ze=pe.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+G,ze.__webglTexture,K)}else if(Ce){let ze=pe.get(w.texture),gt=G;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,ze.__webglTexture,K,gt)}else if(w!==null&&K!==0){let ze=pe.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ze.__webglTexture,K)}D=-1},this.readRenderTargetPixels=function(w,G,K,j,Y,me,Ce){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=pe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ce!==void 0&&(ke=ke[Ce]),ke){se.bindFramebuffer(O.FRAMEBUFFER,ke);try{let ze=w.texture,gt=ze.format,_t=ze.type;if(!te.textureFormatReadable(gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(_t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=w.width-j&&K>=0&&K<=w.height-Y&&O.readPixels(G,K,j,Y,Bt.convert(gt),Bt.convert(_t),me)}finally{let ze=F!==null?pe.get(F).__webglFramebuffer:null;se.bindFramebuffer(O.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(w,G,K,j,Y,me,Ce){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=pe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ce!==void 0&&(ke=ke[Ce]),ke){let ze=w.texture,gt=ze.format,_t=ze.type;if(!te.textureFormatReadable(gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(_t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=w.width-j&&K>=0&&K<=w.height-Y){se.bindFramebuffer(O.FRAMEBUFFER,ke);let rt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,rt),O.bufferData(O.PIXEL_PACK_BUFFER,me.byteLength,O.STREAM_READ),O.readPixels(G,K,j,Y,Bt.convert(gt),Bt.convert(_t),0);let rn=F!==null?pe.get(F).__webglFramebuffer:null;se.bindFramebuffer(O.FRAMEBUFFER,rn);let hn=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await I2(O,hn,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,rt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,me),O.deleteBuffer(rt),O.deleteSync(hn),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,G=null,K=0){w.isTexture!==!0&&(ao("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,w=arguments[1]);let j=Math.pow(2,-K),Y=Math.floor(w.image.width*j),me=Math.floor(w.image.height*j),Ce=G!==null?G.x:0,ke=G!==null?G.y:0;R.setTexture2D(w,0),O.copyTexSubImage2D(O.TEXTURE_2D,K,0,0,Ce,ke,Y,me),se.unbindTexture()};let bx=O.createFramebuffer(),yx=O.createFramebuffer();this.copyTextureToTexture=function(w,G,K=null,j=null,Y=0,me=null){w.isTexture!==!0&&(ao("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,w=arguments[1],G=arguments[2],me=arguments[3]||0,K=null),me===null&&(Y!==0?(ao("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=Y,Y=0):me=0);let Ce,ke,ze,gt,_t,rt,rn,hn,gi,fi=w.isCompressedTexture?w.mipmaps[me]:w.image;if(K!==null)Ce=K.max.x-K.min.x,ke=K.max.y-K.min.y,ze=K.isBox3?K.max.z-K.min.z:1,gt=K.min.x,_t=K.min.y,rt=K.isBox3?K.min.z:0;else{let jr=Math.pow(2,-Y);Ce=Math.floor(fi.width*jr),ke=Math.floor(fi.height*jr),w.isDataArrayTexture?ze=fi.depth:w.isData3DTexture?ze=Math.floor(fi.depth*jr):ze=1,gt=0,_t=0,rt=0}j!==null?(rn=j.x,hn=j.y,gi=j.z):(rn=0,hn=0,gi=0);let ln=Bt.convert(G.format),st=Bt.convert(G.type),Ni;G.isData3DTexture?(R.setTexture3D(G,0),Ni=O.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(R.setTexture2DArray(G,0),Ni=O.TEXTURE_2D_ARRAY):(R.setTexture2D(G,0),Ni=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,G.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,G.unpackAlignment);let pn=O.getParameter(O.UNPACK_ROW_LENGTH),ba=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Pl=O.getParameter(O.UNPACK_SKIP_PIXELS),Hr=O.getParameter(O.UNPACK_SKIP_ROWS),Pf=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,fi.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,fi.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,gt),O.pixelStorei(O.UNPACK_SKIP_ROWS,_t),O.pixelStorei(O.UNPACK_SKIP_IMAGES,rt);let qn=w.isDataArrayTexture||w.isData3DTexture,Kr=G.isDataArrayTexture||G.isData3DTexture;if(w.isDepthTexture){let jr=pe.get(w),lr=pe.get(G),vr=pe.get(jr.__renderTarget),Qh=pe.get(lr.__renderTarget);se.bindFramebuffer(O.READ_FRAMEBUFFER,vr.__webglFramebuffer),se.bindFramebuffer(O.DRAW_FRAMEBUFFER,Qh.__webglFramebuffer);for(let Uo=0;Uo<ze;Uo++)qn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,pe.get(w).__webglTexture,Y,rt+Uo),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,pe.get(G).__webglTexture,me,gi+Uo)),O.blitFramebuffer(gt,_t,Ce,ke,rn,hn,Ce,ke,O.DEPTH_BUFFER_BIT,O.NEAREST);se.bindFramebuffer(O.READ_FRAMEBUFFER,null),se.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(Y!==0||w.isRenderTargetTexture||pe.has(w)){let jr=pe.get(w),lr=pe.get(G);se.bindFramebuffer(O.READ_FRAMEBUFFER,bx),se.bindFramebuffer(O.DRAW_FRAMEBUFFER,yx);for(let vr=0;vr<ze;vr++)qn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,jr.__webglTexture,Y,rt+vr):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,jr.__webglTexture,Y),Kr?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,lr.__webglTexture,me,gi+vr):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,lr.__webglTexture,me),Y!==0?O.blitFramebuffer(gt,_t,Ce,ke,rn,hn,Ce,ke,O.COLOR_BUFFER_BIT,O.NEAREST):Kr?O.copyTexSubImage3D(Ni,me,rn,hn,gi+vr,gt,_t,Ce,ke):O.copyTexSubImage2D(Ni,me,rn,hn,gt,_t,Ce,ke);se.bindFramebuffer(O.READ_FRAMEBUFFER,null),se.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Kr?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(Ni,me,rn,hn,gi,Ce,ke,ze,ln,st,fi.data):G.isCompressedArrayTexture?O.compressedTexSubImage3D(Ni,me,rn,hn,gi,Ce,ke,ze,ln,fi.data):O.texSubImage3D(Ni,me,rn,hn,gi,Ce,ke,ze,ln,st,fi):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,me,rn,hn,Ce,ke,ln,st,fi.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,me,rn,hn,fi.width,fi.height,ln,fi.data):O.texSubImage2D(O.TEXTURE_2D,me,rn,hn,Ce,ke,ln,st,fi);O.pixelStorei(O.UNPACK_ROW_LENGTH,pn),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ba),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Pl),O.pixelStorei(O.UNPACK_SKIP_ROWS,Hr),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Pf),me===0&&G.generateMipmaps&&O.generateMipmap(Ni),se.unbindTexture()},this.copyTextureToTexture3D=function(w,G,K=null,j=null,Y=0){return w.isTexture!==!0&&(ao("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,j=arguments[1]||null,w=arguments[2],G=arguments[3],Y=arguments[4]||0),ao('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,G,K,j,Y)},this.initRenderTarget=function(w){pe.get(w).__webglFramebuffer===void 0&&R.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?R.setTextureCube(w,0):w.isData3DTexture?R.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?R.setTexture2DArray(w,0):R.setTexture2D(w,0),se.unbindTexture()},this.resetState=function(){C=0,L=0,F=null,se.reset(),Rn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Va}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=an._getDrawingBufferColorSpace(e),t.unpackColorSpace=an._getUnpackColorSpace()}};var fp=new Map,cp=new Map,Hu=(n,e)=>(fp.has(n)||fp.set(n,e()),fp.get(n)),h3=0;function p3(n){h3=n|0}function Da(){let n=h3+=1831565813;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}var pc=n=>n[Math.floor(Da()*n.length)];function m3(n,e,t,i,r,a,s,o){return e.position.set(t,i,r),e.rotation.set(s||0,a||0,o||0,"YXZ"),n.add(e),e}function V(n,e=0,t=0,i=0,r=0,a=0,s=0){return m3(n,new Zn,e,t,i,r,a,s)}function Mt(n,e,t){return n.userData.spin={axis:e,speed:t},n}function mc(n,e,t,i,r,a,s,o,l,c,d,h){cp.has(o)||cp.set(o,new Tr({color:o}));let p=new un(l,cp.get(o));return p.scale.set(r||1e-5,a||1e-5,s||1e-5),m3(n,p,e,t,i,c,d,h)}var zy=new to(1,1,1);function u(n,e,t,i,r,a,s,o,l,c,d){return mc(n,e,t,i,r,a,s,o,zy,l,c,d)}function H(n,e,t,i,r,a,s,o,l=0){return mc(n,e,t,i,r,a,s,o,Hu("b"+l,()=>new Zf(1,l)))}function k(n,e,t,i,r,a,s,o,l=12,c=0,d=0,h=0){let p=Math.max(r,a,1e-4);return mc(n,e,t,i,p,s,p,o,Hu("c"+l+"_"+(r/p).toFixed(4)+"_"+(a/p).toFixed(4),()=>new qf(r/p,a/p,1,l,1)),h,c,d)}function Fe(n,e,t,i,r,a,s,o=24,l=0,c=0,d=0){return mc(n,e,t,i,r,r,r,s,Hu("t"+o+"_"+(a/r).toFixed(4),()=>new ec(1,a/r,6,o)),c,l,d)}function en(n,e,t,i,r,a,s,o,l=0){return et(n,e,t,i,r,a,s,o,0,s,l)}function et(n,e,t,i,r,a,s,o,l=0,c=0,d=0){let h=Hu("h"+(l/r).toFixed(4)+"_"+(c/s).toFixed(4),()=>{let p=[],x=[];for(let g=0;g<8;g++){let m=g%4,v=g>3;p.push([(m===0||m===3?-.5:.5)*(v?l/r:1),v?1:0,(m<2?-.5:.5)*(v?c/s:1)])}function b(g,m,v){x.push(...p[g],...p[m],...p[v])}for(let g=0;g<4;g++){let m=(g+1)%4;b(g,g+4,m),b(m,g+4,m+4)}b(0,1,2),b(0,2,3),b(4,6,5),b(4,7,6);let y=new mi;return y.setAttribute("position",new fn(x,3)),y.computeVertexNormals(),y});return mc(n,e,t,i,r,a,s,o,h,d)}var Xy=new J(0,1,0);function ee(n,e,t,i,r,a,s,o,l,c=o){let d=new J(r-e,a-t,s-i),h=u(n,(e+r)/2,(t+a)/2,(i+s)/2,o,d.length(),c,l);return h.quaternion.setFromUnitVectors(Xy,d.normalize()),h}function at(n,e,t,i,r,a="#eddbb9",s=.02){return u(n,e,s*.5,t,i,s,r,a)}function pt(n,e,t,i,r=.27,a=.32,s=0,o="#fff5de",l="#487798",c=!0){let d=V(n,e,t,i,s),h=Math.min(r,a)*.091;return u(d,0,0,.009,r,a,.034,o),u(d,0,0,.026,r-h*2,a-h*2,.012,l),u(d,0,-a*.48,.029,r+h*2,h*1.5,.061,o),c&&(u(d,0,0,.035,h*.61,a-.02,.01,o),u(d,0,a*.108,.036,r-.02,h*.62,.012,o)),d}function Je(n,e,t,i,r=.3,a=.48,s=0,o="#925132",l="#ffefcf"){let c=V(n,e,t,i,s);return u(c,0,a*.5,.017,r,a,.048,l),u(c,0,a*.469,.041,r*.82,a*.938,.024,o),u(c,0,a*.664,.055,r*.59,a*.31,.013,"#3f6076"),u(c,0,a*.916,.06,r*1.08,a*.07,.096,l),H(c,r*.262,a*.39,.069,.024,.023,.024,"#ffbc41"),c}var Gy=[["#569332","#7bb83a","#b5d74c"],["#348958","#53ac54","#88ce58"],["#518d32","#84b831","#c2d749"],["#368f47","#62b342","#94d447"],["#237c55","#42a655","#72ca5b"]];function He(n,e,t,i,r=1,a=0){let s=V(n,e,t,i,Da()*6);s.scale.setScalar(r);let o=pc(a===3?[["#d86575","#f58f96","#ffb6ae"],["#ed7a93","#fc9db3","#ffcdca"]]:Gy);if(k(s,0,.265,0,.037,.065,.53,"#835238",7),a===1){let l=pc([["#1d7053","#248457","#38a259"],["#29734c","#3a9259","#64b34e"],["#236a60","#2c8a69","#40a875"]]);for(let c=0;c<3;c++)k(s,0,.42+c*.19,0,.018,.3-c*.052,.437,l[c],9,0,0,c*.14)}else if(a===2)H(s,0,.557,0,.18,.478,.18,"#258052"),H(s,.012,.73,.002,.137,.327,.144,"#50a94b");else{ee(s,-.004,.276,0,.186,.51,.04,.047,"#77442e"),ee(s,.003,.365,0,-.173,.535,.04,.05,"#77442e");let l=.87+Da()*.24;H(s,0,.62,0,.362*l,.36,.334*l,o[0]),H(s,-.035,.693,.006,.338*l,.321,.323*l,o[1]);for(let c=0;c<4;c++){let d=1.57*c+.23,h=.59+Da()*.22,p=.142+Da()*.065;H(s,Math.cos(d)*.235*l,h,Math.sin(d)*.221*l,p*l,p*1.09,p*l,o[h>.73?2:1])}H(s,-.042,.87,-.02,.217,.181,.221,o[2])}return s}function St(n,e,t,i,r=.15,a=pc(["#87bd39","#52a64a","#389648","#76bc40","#99c640"])){let s=H(n,e,t+r*.62,i,r,r*.93,r,a);return s.rotation.y=Da()*6,s}function sn(n,e,t,i,r="#ff7956",a=.065){H(n,e,t+a*.38,i,a*1.37,a*.79,a,"#61a139");for(let s=0;s<3;s++)H(n,e+(s-1)*a*.76,t+a*(s===1?1.29:1.02),i+a*(s===1?-.4:.4),a*.55,a*.58,a*.55,s===1?"#fff8d4":r)}function Qa(n,e,t,i,r=.13,a=pc(["#a7abb2","#909eaa","#c7c6bd","#a7acaf"])){let s=H(n,e,t+r*.247,i,r,r*(.39+Da()*.43),r*(.6+Da()*.4),a);return s.rotation.y=6*Da(),s}function ia(n,e,t,i,r){return n.userData.lamp={tint:e,power:t,reach:i,halo:r},n}var Ln=Math.PI,ot=Ln/2,W=[-1,1],Nt=Math.sin,Gt=Math.cos,N="#fffae6",Ke="#f8ce93",Xn="#fffdf9",ge="#253c5a",lt="#476689",tn="#197a9b",At="#2671c3",Sn="#38bcd5",Kn="#417c93",ni="#79f4fc",fe="#cf3549",dt="#f75a35",ii="#ffb08c",Kt="#f67594",mt="#ffdf64",ue="#ffac29",ri="#c97138",Tt="#995434",Xe="#683c34",jn="#92dec4",Be="#128889",Lt="#206560",In="#78b943",so="#ac97e3",qa="#664899",Ii="#c3573e",Te=(n,e,t)=>{for(let i=0;i<n;i++)t((i-(n-1)*.5)*e,i)},ft=(n,e,t,i=0)=>{for(let r=0;r<n;r++){let a=i+r*2*Ln/n;t(e*Nt(a),e*Gt(a),a,r)}},ae=(n,e,t,i,r,a,s,o=20)=>k(n,e,t+a/2,i,r,r,a,s,o),Se=(n,e,t,i,r,a)=>H(n,e,t,i,r,r,r,a),Yt=(n,e,t,i,r,a,s=.045)=>k(n,e,t,i,r,r,s,a,24,ot);function Tn(n,e,t,i,r=0){return n.userData.spin={kind:e,speed:t,amount:i,phase:r},n}function oo(n,e,t,i,r,a,s,o){n.push({id:"bay_"+e,name:t,w:i,d:r,fresh:!0,secret:o,build(l){let c=a||"#edce9e";u(l,0,.018,0,i-.034,.04,r-.034,a?"#bf956f":"#a46545"),u(l,0,.042,0,i-.055,.033,r-.055,c);let d=V(l,0,.058,0);s(d,i,r)}})}var ai="#a4ce60",Ui="#ead6b0",ra="#d6945f",Gn="#f7e2ca",Dr="#b9c9d1";function Fi(n,e,t,i=.48,r=3,a=Gn){for(let s=0;s<r;s++)u(n,e,.012+s*.006,t-s*.112,i,.024+s*.012,.101,a)}function Er(n,e,t,i,r=.11,a=Kt){k(n,e,t+r*.55,i,r,r*.74,r*1.1,ri,9),ae(n,e,t+r*.87,i,r*1.08,r*.27,Ke,9),St(n,e,t+1.07*r,i,r*1.18),sn(n,e,t+r*2,i,a,r*.65)}function An(n,e,t,i=0){let r=e/2-.23,a=t/2-.2;for(let s of W)i===1?Er(n,s*r,0,a,.106,s>0?fe:mt):(St(n,s*r,0,a,.16),sn(n,s*(r-.18),.013,a,s>0?fe:mt,.074)),i===0&&He(n,s*r,0,-t/2+.23,.84,2)}function Vi(n,e,t,i,r=.86){let a=V(n,e,t,i);a.scale.setScalar(r),ae(a,0,0,0,.082,.115,ge,8),ae(a,0,.09,0,.033,.64,Lt,8),ia(k(a,0,.8,0,.114,.073,.205,"#fff193",6),"#ffd587",.65,1.72,.34),k(a,0,.955,0,.02,.142,.117,ge,6),Se(a,0,1.03,0,.032,ue)}function si(n,e,t,i,r,a=N,s=0,o=.19){let l=V(n,e,t,i,s);for(let d of[.032,o])u(l,0,d,0,r,.031,.041,a);let c=Math.ceil(r/.14);Te(c+1,r/c,d=>u(l,d,o/2,0,.023,o,.026,a))}function qi(n,e,t,i,r,a=fe,s=.28,o=9){Te(o,r/o,(l,c)=>{let d=c%2?N:a;u(n,e+l,t,i+s*.45,r/o+.001,.047,s,d,0,.29),u(n,e+l,t-s*.16-.036,i+s*.9,r/o,.095,.045,d),k(n,e+l,t-s*.16-.081,i+s*.9,r/o*.498,r/o*.498,.046,d,10,ot)})}function lo(n,e,t,i,r=.12,a=N,s=Kn){Yt(n,e,t,i,r,s),Fe(n,e,t,i+.023,r,.022,a,16);for(let o of[0,ot])u(n,e,t,i+.029,r*1.9,.016,.017,a,0,0,o)}function aa(n,e,t,i,r,a,s=N,o=Kn,l=0){let c=V(n,e,t,i,l),d=r/2,h=a-d;Yt(c,0,h,0,d,s),Yt(c,0,h,.018,d*.79,o),u(c,0,h/2,0,r,h,.05,s),u(c,0,h/2,.023,r*.79,h,.04,o),u(c,0,h,.051,r,.025,.023,s),u(c,0,a/2,.048,.023,a,.021,s),u(c,0,0,.02,r+.044,.046,.085,s)}function zr(n,e,t,i,r,a=3,s=N){for(let o=0;o<a;o++)u(n,e,t+.026+o*.046,i-o*.1,r-o*.058,.052+o*.092,.113,s)}function Xr(n,e,t,i,r,a,s,o,l=N){en(n,e,t,i,r,s,a,l);let c=Math.hypot(r/2,s),d=Math.atan2(s,r/2);for(let h of W){u(n,e+h*r*.25,t+s/2,i,c+.076,.072,a+.124,o,0,0,-h*d);for(let p of W)u(n,e+h*r*.25,t+s/2-.015,i+p*(a/2+.058),c+.09,.055,.041,N,0,0,-h*d);for(let p of[.23,.52,.82])u(n,e+h*r*.5*p,t+s*(1-p)+.042,i,.022,.028,a+.098,o,0,0,-h*d)}u(n,e,t+s+.025,i,.087,.078,a+.152,o),s>.31&&lo(n,e,t+s*.345,i+a/2+.015,Math.min(.116,s*.205),o)}function Zi(n,e,t,i,r,a,s,o,l="hip"){if(u(n,e,t,i,r+.09,.065,a+.09,N),l==="flat"){u(n,e,t+.033,i,r+.122,.061,a+.122,o),u(n,e,t+.066,i,r-.08,.024,a-.08,"#cfdfdc");return}if(l==="gable"){Xr(n,e,t,i,r,a,s,o);return}if(l==="east"){et(n,e,t,i,r+.26,s*.48,a+.26,o,r*.77,a*.62),et(n,e,t+s*.44,i,r*.83,s*.69,a*.73,o,r*.62,.015);for(let c of W){u(n,e,t+s*1.12,i,r*.74,.062,.072,ue);for(let d of W)ee(n,e+c*r*.31,t+.036,i+d*(a/2+.066),e+c*(r/2+.15),t+.096,i+d*(a/2+.128),.075,o)}return}et(n,e,t+.022,i,r+.14,s,a+.14,o,r*.69,a*.37),u(n,e,t+s+.035,i,r*.69+.02,.044,a*.37+.014,o),l==="mansard"&&Te(Math.max(1,Math.floor(r/.55)),.51,c=>{let d=V(n,e+c,t+.015,i+a*.356);u(d,0,.102,0,.25,.21,.2,Ke),pt(d,0,.107,.1,.2,.17),en(d,0,.207,0,.309,.133,.26,ge)})}function Nu(n,e,t,i,r=Ii){u(n,e,t+.205,i,.15,.44,.175,r),u(n,e,t+.414,i,.192,.076,.21,N),u(n,e,t+.468,i,.143,.053,.169,ge)}function Ki(n,e,t,i,r,a=Be,s=1){ae(n,e,t,i,r*1.06,.082,N,24);let o=0;for(let l=1;l<=6;l++){let c=l*ot/6,d=(Nt(c)-Nt(o))*r*s;k(n,e,t+.07+Nt(o)*r*s+d/2,i,r*Gt(c),r*Gt(o),d,l===1?ue:a,24),o=c}Se(n,e,t+.079+r*s,i,r*.107,ue)}function Za(n,e,t,i,r,a,s,o=12){k(n,e,t+a*.1,i,r*.74,r,a*.2,s,o),k(n,e,t+a*.573,i,.02,r*.77,a*.76,s,o),ae(n,e,t+a*.19,i,r*.78,.035,ue,o),ae(n,e,t+a*.88,i,.023,.218,ue,8),Se(n,e,t+a+.104,i,.058,ue)}function Dn(n,e,t,i,r,a,s,o=N,l=8){ae(n,e,t,i,r,a,s,Math.max(l*2,16));for(let c of[0,a-.081])ae(n,e,t+c,i,r+.04,.081,o);l&&ft(l,r,(c,d,h)=>aa(n,e+c,t+a*.18,i+d,Math.min(.28,4*r/l,a*.41),Math.min(.53,a*.66),o,Kn,h))}function il(n,e,t,i,r,a=N,s=!1){u(n,e,t,i+.115,r,.066,.27,a),si(n,e,t,i+.24,r,a);for(let o of W)u(n,e+o*r*.482,t+.109,i+.134,.033,.19,.213,a);s&&Te(3,.116,(o,l)=>sn(n,e+o,t+.15,i+.257,l%2?Kt:fe,.057))}function Ie(n,e,t,i,r,a,s,o,l="gable",c="plain",d=0,h=!0,p=.62){let x=d+p*a,b=t+r/2,y=c==="timber"?Xe:N;u(n,e,(x+d)/2,t,i,x-d,r,s),u(n,e,d+.057,t,i+.039,.114,r+.039,c==="glass"?ge:Ke);for(let g=0;g<a;g++){let m=d+p*g;g>0&&u(n,e,m,t,i+.056,.055,r+.056,y);for(let v=0;v<4;v++){let E=v%2?r:i,A=(v%2?i:r)*.5,I=V(n,e+A*Nt(v*ot),m,t+A*Gt(v*ot),v*ot),C=Math.max(1,Math.floor(E/(c==="shutter"?.6:.47)));!v&&h&&g===0&&C%2===0&&(C+=E<1.19?-1:1),c==="glass"?(u(I,0,p*.56,.007,E-.09,p*.676,.022,Kn),Te(C+1,(E-.09)/C,L=>u(I,L,p*.56,.024,.032,p*.68,.032,y)),u(I,0,p*.63,.027,E-.09,.024,.022,Sn),!v&&h&&!g&&Je(I,0,0,.034,.345,p*.87,0,o)):Te(C,E/C,(L,F)=>{if(!v&&h&&!g&&F===(C-1)/2){Je(I,L,0,.015,Math.min(.358,E/C*.85),p*.865,0,o,y);return}let D=Math.min(E/C*.64,.315);if(c==="arch")aa(I,L,.108,.006,D,p*.685,y);else if(pt(I,L,p*.54,.008,D,p*.51,0,y,Kn,v<2),c==="shutter")for(let f of W)u(I,L+f*(D/2+.044),p*.54,.025,.08,p*.51,.031,o)}),c==="timber"&&(Te(C+1,(E-.048)/C,L=>u(I,L,p/2,.014,.043,p,.041,Xe)),u(I,0,p*.85,.019,E,.044,.038,Xe))}}return l!=="open"&&Zi(n,e,x,t,i,r,l==="flat"?0:l==="gable"?Math.min(.62,.373*i):.385,o,l),x}function Ka(n,e,t,i,r,a){ae(n,e,t,i,.024,.57,Xe,8),k(n,e,t+.61,i,.02,r,.18,a,12),ft(6,r*.79,(s,o,l)=>ee(n,e,t+.71,i,e+s*1.21,t+.52,i+o*1.21,.022,N)),Se(n,e,t+.72,i,.039,ue)}function ji(n,e,t,i,r=fe){ae(n,e,t,i,.017,.43,Xe,7),u(n,e+.115,t+.336,i,.24,.14,.025,r),Se(n,e,t+.442,i,.034,ue)}function hr(n,e,t,i,r,a=mt){let s=V(n,e,t,i);return ft(5,r,(o,l,c)=>{let d=V(s,0,0,0,0,0,-c);et(d,0,r*.17,0,r*.79,r*.856,r*.35,a)}),Yt(s,0,0,0,r*.395,a,r*.36),s}function Vu(n,e,t,i,r=1){let a=V(n,e,t,i);a.scale.setScalar(r),H(a,0,.115,0,.115,.14,.104,N),H(a,0,.259,.01,.144,.123,.129,N);for(let o of W)k(a,o*.089,.356,.012,0,.066,.139,dt,4),Se(a,o*.057,.26,.118,.017,ge),H(a,o*.051,.034,.073,.052,.037,.046,N);Yt(a,0,.233,.134,.014,Kt,.012),u(a,0,.157,.094,.158,.028,.03,fe),Se(a,0,.146,.116,.027,ue);let s=Tn(V(a,.096,.13,.067),"sway",4.3,.42);H(s,.036,.075,0,.042,.101,.046,N),Se(s,.046,.16,0,.047,N)}var dp=[[1,0],[0,1],[-1,0],[0,-1]],x3=(n,e)=>n+","+e,up=(n,e,t)=>Math.max(e,Math.min(t,n)),xc=(n,e)=>(n%e+e)%e,Yy=[0,.155,.32,.56],hp=[0,50,104,184];function Ou(n){return n=Math.imul(n^n>>>16,2146121005),n=Math.imul(n^n>>>15,2221713035),((n^n>>>16)>>>0)/4294967296}function g3(n,e){return Math.min(n.offset,e.offset)}function Wy(n,e){if(n.straight)return e;for(let t of[1,0,3,2]){let i=(e+t)%4;if(n.links[i])return i}}function Jy(n,e){let t=Wy(n,e),i=n.links[(e+2)%4],r=n.links[t],[a,s]=dp[e],[o,l]=dp[t],c=g3(i,n),d=g3(n,r),h=n.x-.5*a-c*s,p=n.z-.5*s+c*a,x=n.x+.5*o-d*l,b=n.z+.5*l+d*o,y=xc(t-e,4),g=y===1?1:-1,m=y===2?1.02:y===0?.34:y===3&&n.drive?.85:.63,v=y%2?(.5-g*d)*m:m,E=y%2?(.5-g*c)*m:m,A=[],I=0,C=y===2?18:y===0&&d===c?1:10;for(let L=0;L<=C;L++){let F=L/C,D=1-F,f=3*F*D*D,M=3*F*F*D,S=(D*D*D+f)*h+f*a*v+(F*F*F+M)*x-M*o*E,_=(D*D*D+f)*p+f*s*v+(F*F*F+M)*b-M*l*E;L&&(I+=Math.hypot(S-A[L-1].x,_-A[L-1].z)),A.push({x:S,z:_,d:I})}return{pts:A,length:I,to:r,exit:t,key:n.key+"/"+e,at:n}}function Qy(n){let e=new Map,t=[],i=new Map;for(let r of n){let{x:a,z:s,drive:o,bridge:l,id:c}=r,d=x3(a,s);e.set(d,{...r,key:d,offset:l?o?.306:.238:o?c==="avenue"?.408:.396:c==="deck"?.204:.229})}for(let r of e.values())r.links=dp.map(([a,s])=>e.get(x3(r.x+a,r.z+s))),r.straight=r.links.every(Boolean)&&(!r.drive||r.links.some(a=>!a.drive));for(let r of e.values())for(let a=0;a<4;a++){if(!r.links[(a+2)%4]||i.has(r.key+"/"+a))continue;let s={parts:[],length:0,weight:0},o=r,l=a;do{let c=Jy(o,l);c.start=s.length,c.loop=s,i.set(c.key,c),s.parts.push(c),s.length+=c.length,s.weight+=c.length*o.weight,l=c.exit,o=c.to}while(o!==r||l!==a);s.length>=1.32&&t.push(s)}return{loops:t,byKey:i}}function M3(n){let{loop:e}=n;n.s=xc(n.s,e.length);let t=n.index||0;for((t>=e.parts.length||e.parts[t].start>n.s)&&(t=0);t+1<e.parts.length&&e.parts[t+1].start<=n.s;)t++;n.index=t;let i=e.parts[t],r=i.pts,a=n.s-i.start,s=1;for(;s<r.length-1&&r[s].d<a;)s++;let o=r[s-1],l=r[s],c=up((a-o.d)/(l.d-o.d),0,1);n.x=o.x+(l.x-o.x)*c,n.z=o.z+(l.z-o.z)*c,n.heading=Math.atan2(l.x-o.x,l.z-o.z),n.y=i.at.height,n.key=i.key,n.fraction=a/i.length}function qy(n,e){let t=0;for(let r of n)r.count=0,r.demand=r.weight*Yy[e],t+=r.demand;let i=Math.min(hp[e],Math.max(n.length?1:0,Math.round(t)));for(let r=0;r<i;r++){let a=null,s=0;for(let o of n){if(o.count>=Math.floor(o.length/.58))continue;let l=o.demand/(o.count+.55);l>s&&(a=o,s=l)}if(!a)break;a.count++}}function Zy(n,e,t){let i=n.count;if(!i)return[];let r=e.slice(0,i).sort((s,o)=>s.s-o.s),a=n.length/i;if(r.length)for(;r.length<i;){let s=0,o=0;for(let d=0;d<r.length;d++){let h=(r[d+1]?.s??r[0].s+n.length)-r[d].s;h>o&&(o=h,s=d)}let l=r[s].s+o*.5,c=l>=n.length?0:s+1;r.splice(c,0,t(n,xc(l,n.length)))}else{let s=n.parts[0].at,o=Ou(75*s.x+s.z+418)*a;for(let l=0;l<i;l++)r.push(t(n,o+l*a))}for(let s=0;s<i;s++)r[s].leader=i===1?null:r[(s+1)%i];return r}function b3(){let n=[],e=0,t="",i=2;function r(s,o){let l=s.map(p=>p.x+","+p.z+":"+p.id+":"+p.weight).join("|");if(l===t&&o===i)return!1;if(t=l,i=o,!o||s.length<2)return n=[],!0;let{loops:c,byKey:d}=Qy(s);qy(c,i);for(let p of c)p.retained=[];for(let p of n){let x=d.get(p.key);!x||!x.loop.count||(p.loop=x.loop,p.index=0,p.s=x.start+p.fraction*x.length,x.loop.retained.push(p))}let h=(p,x)=>{let b=++e,y=(b*7+2)%10;return{id:b,variant:y,loop:p,s:x,phase:Ou(17*b)*Math.PI*2,height:y===1?.73:.848+.147*Ou(b+332),speed:.305+Ou(b)*.086}};n=c.flatMap(p=>Zy(p,p.retained,h));for(let p of c)p.retained=null;for(let p of n)M3(p),p.yaw=p.heading;return!0}function a(s){for(;s>0;){let o=Math.min(.083,s);for(let l of n){let c=l.leader?xc(l.leader.s-l.s,l.loop.length):1/0;l.stride=up((c-.24)/.18,0,1);let d=l.loop.length/l.loop.count,h=l.leader?up((c-d)*.16,-.063,.063):0,p=l.stride*(l.speed+h)*o;l.phase+=p*31,l.s+=p;let x=l.y;M3(l),l.y=x+(l.y-x)*Math.min(1,12*o);let b=xc(l.heading-l.yaw+Math.PI,Math.PI*2)-Math.PI;l.yaw+=b*Math.min(1,15*o)}s-=o}}return{refresh:r,step:a,get agents(){return n}}}var $u="#fff3c5",y3="#302c41",pp="#eca92a",_3="#15294b",mp="#69342a",Ky=["#ef5747","#ffd249","#2f97a3","#eb89b1","#6682d3","#ef8c42","#fff1d8","#734685","#31966b","#216899"];function jy(n,e){let t=new Zn;t.userData.articulated=!0;let i=["#ffce95","#ffc58d","#bc7651","#ffdda9","#eaab7c"][n%5],r=Ky[n],a=[y3,"#653933","#352336","#9a5637"][n%4],s=V(t,0,.274,.008);H(s,0,0,0,.081,.084,.082,i),H(s,0,.034,-.016,.087,.073,.087,a);let o=n===6?"#677342":_3;for(let l of[-1,1]){H(s,.025*l,-.003,.072,.008,.011,.008,y3),H(s,.075*l,.011,.009,.017,.031,.033,a),H(s,.045*l,-.022,.062,.011,.006,.007,"#ee957c");let c=V(t);u(c,.059*l,.164,.003,.031,.092,.063,r,0,0,l*.145),H(c,.064*l,.12,.004,.014,.022,.022,i);let d=V(t,l*.026,.097,0);u(d,0,-.036,0,.034,.089,.036,o),u(d,0,-.08,.013,.04,.033,.055,mp),u(d,0,-.091,.013,.041,.009,.056,$u);for(let h of d.children)h.userData.motion=[.097,l*.54];if(n!==1||l<0)for(let h of c.children)h.userData.motion=[.204,-l*.36]}return H(s,0,-.03,.073,.011,.005,.004,mp),n%3===1?(k(s,0,.075,0,.086,.116,.027,$u,12),k(s,0,.096,0,.062,.072,.05,pp,12),k(s,0,.086,0,.074,.074,.014,r,12)):n%3===0&&(H(s,.057,.091,-.044,.038,.043,.035,a),H(s,.074,.068,-.013,.024,.016,.023,r)),k(t,0,.157,0,.048,.063,.125,r,8),u(t,0,.157,0,.108,.033,.114,n%2?_3:$u),n%3===0?u(t,0,.157,-.066,.092,.061,.037,pp):(u(t,0,.176,-.061,.092,.077,.042,mp),u(t,0,.167,-.085,.065,.033,.013,"#d38c44"),u(t,0,.175,-.093,.012,.017,.006,pp)),n===1&&(ee(t,.064,.12,.012,.098,.44,0,.003,$u),H(t,.098,.482,0,.064,.081,.066,"#ff3a47"),H(t,.084,.515,.046,.014,.012,.011,"#ffafa2")),e(t).geometry}var e_=`
 attribute vec3 pigment;
 attribute float emissive;
 attribute vec2 joint;
 attribute float gait;
 varying float isLit,visitorFade;
 varying vec3 paint,coords,N;
 void main(){
  float angle=gait*joint.y;
  float s=sin(angle),c=cos(angle);
  mat2 swing=mat2(c,s,-s,c);
  vec3 p=position,n=normal;
  p.y-=joint.x;p.yz=swing*p.yz;p.y+=joint.x;
  n.yz=swing*n.yz;
  paint=pigment;isLit=emissive;
  N=normalize(mat3(instanceMatrix)*n);
  coords=(instanceMatrix*vec4(p,1.)).xyz;
  visitorFade=smoothstep(.115,.355,distance(cameraPosition.xz,instanceMatrix[3].xz));
  gl_Position=projectionMatrix*viewMatrix*vec4(coords,1.);
 }`;function v3(n,e=!1){return new zn({uniforms:n.uniforms,defines:{...n.defines,...e?{WALKING_PERSON:1}:{}},vertexShader:e_,fragmentShader:n.fragmentShader,transparent:e})}function t_(){let n=new bi(.282,.209).rotateX(-Math.PI/2),e=new zn({transparent:!0,depthWrite:!1,vertexShader:`
   varying vec2 q;
   varying float alpha;
   void main(){
    q=uv*2.-1.;
    alpha=projectionMatrix[3][3]>.5?1.:smoothstep(.115,.355,distance(cameraPosition.xz,instanceMatrix[3].xz));
    gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);
   }`,fragmentShader:`
   varying vec2 q;
   varying float alpha;
   void main(){
    float v=1.-smoothstep(.0,1.,dot(q,q));
    gl_FragColor=vec4(.12,.065,.17,v*.34*alpha);
   }`});return T3(n,e)}var S3=Math.max(...hp);function T3(n,e){let t=new Go(n,e,S3);return t.frustumCulled=!1,t.instanceMatrix.setUsage(Ru),t.count=0,t}function A3(n,e,t){let i=b3(),r=new $r,a=new Map,s=v3(e),o=v3(t,!0),l=t_(),c=new dr;l.renderOrder=-1,r.add(l);function d(p){let x=jy(p,n);x.setAttribute("gait",new $a(new Float32Array(S3),1).setUsage(Ru));let b=T3(x,s);return r.add(b),a.set(p,b),b}function h(p){if(i.agents.length){i.step(p),l.count=0;for(let x of a.values())x.count=0;for(let x of i.agents){let b=a.get(x.variant)||d(x.variant),y=Math.sin(x.phase)*(x.stride??1);c.position.set(x.x,x.y+.009,x.z),c.scale.setScalar(x.height),c.rotation.y=x.yaw,c.updateMatrix(),l.setMatrixAt(l.count++,c.matrix),c.position.y=x.y+.006*y*y,c.updateMatrix(),b.geometry.attributes.gait.setX(b.count,y),b.setMatrixAt(b.count++,c.matrix)}l.instanceMatrix.needsUpdate=!0;for(let x of a.values())x.visible=x.count>0,x.visible&&(x.instanceMatrix.needsUpdate=!0,x.geometry.attributes.gait.needsUpdate=!0)}}return{update:h,get count(){return i.agents.length},crossing(p,x,b,y){for(let g of i.agents){let m=g.x-p,v=g.z-x,E=m*b+v*y;if(E<.15||E>.72)continue;let A=m*y-v*b;if(Math.abs(A)>.32)continue;let I=Math.sin(g.heading)*y-Math.cos(g.heading)*b;if(Math.abs(I)>.52&&Math.abs(A+.11*I)<.225)return!0}return!1},sync(p,x){i.refresh(p,x)&&h(0)},draw(p,x){if(i.agents.length){for(let b of a.values())b.material=x.isPerspectiveCamera?o:s;p.render(r,x)}}}}var uo=768,xp=uo/64,co=new Uint8Array(uo*uo*4),gc=new no(co,uo,uo,Ar);gc.magFilter=gc.minFilter=Di;gc.needsUpdate=!0;var zu={lampMap:{value:gc},hasLamps:{value:0},lampPower:{value:1.25}},E3=`
 uniform sampler2D lampMap;
 uniform float lampPower,hasLamps;
 vec3 lightStreets(vec3 c,vec3 p,vec3 n,vec3 pos,float power){
   if(power<=0. || hasLamps<.5 || pos.y>1.86 || pos.y<-.16)return c;
   vec3 radiance=texture2D(lampMap,pos.xz/64.+.5).rgb;
   float elevation=(1.-smoothstep(.36,1.86,pos.y))*(.76+.24*n.y);
   vec3 bounce=(1.-exp(-radiance*power*2.4))*elevation;
   return c+(vec3(1.)-min(vec3(1.),c))*bounce*(.43+.55*p);
 }`,gp=new $r,w3=new zn({transparent:!0,depthWrite:!1,depthTest:!0,blending:rc,uniforms:{strength:{value:0}},vertexShader:`
  attribute vec4 origin,glow;
  varying vec2 q;
  varying vec4 colorRadius;
  void main(){
   vec4 v=modelViewMatrix*vec4(origin.xyz,1.);
   v.xy+=position.xy*origin.w;
   v.z+=.056;
   q=position.xy;colorRadius=glow;
   gl_Position=projectionMatrix*v;
  }`,fragmentShader:`
  uniform float strength;
  varying vec2 q;
  varying vec4 colorRadius;
  void main(){
   float rr=dot(q,q);
   float a=(.46*exp(-rr*9.)+.235*exp(-rr*3.))*(1.-smoothstep(.56,1.,rr));
   gl_FragColor=vec4(colorRadius.rgb,clamp(a*strength*colorRadius.a,0.,1.));
  }`}),fo=null,D3="";function n_(n,e,t,i,r){let a=(n+32)*xp-.5,s=(e+32)*xp-.5,o=t*xp,l=Math.max(0,Math.ceil(a-o)),c=Math.min(uo-1,Math.floor(a+o)),d=Math.max(0,Math.ceil(s-o)),h=Math.min(uo-1,Math.floor(s+o)),[p,x,b]=r.map(y=>Math.pow(y,2.08)*i*123);for(let y=d;y<=h;y++)for(let g=l;g<=c;g++){let m=(y*uo+g)*4,v=((a-g)**2+(s-y)**2)/(o*o);if(v>1)continue;let E=(1-v)**2.85;co[m]=Math.min(255,co[m]+Math.round(p*E)),co[m+1]=Math.min(255,co[m+1]+Math.round(x*E)),co[m+2]=Math.min(255,co[m+2]+Math.round(b*E))}}function C3(n){let e=[],t="";for(let s of n.values()){let o=s.geometry.userData.sources;if(o?.length){s.updateMatrix();for(let l of o){let c=l.local.clone().applyMatrix4(s.matrix);e.push({src:l,pos:c}),t+=c.toArray()+"|"+l.tint+","+l.power+","+l.reach+","+l.halo+";"}}}if(D3===t||(D3=t,fo&&(gp.remove(fo),fo.geometry.dispose(),fo=null),zu.hasLamps.value=e.length?1:0,!e.length))return;co.fill(0);let i=[],r=[];for(let{src:s,pos:o}of e){let l=new Ot(s.tint).convertLinearToSRGB().toArray();n_(o.x,o.z,s.reach,s.power,l),i.push(o.x,o.y,o.z,s.halo),r.push(...l,Math.sqrt(s.power))}gc.needsUpdate=!0;let a=new nc().copy(new bi(2,2));a.setAttribute("origin",new $a(new Float32Array(i),4)),a.setAttribute("glow",new $a(new Float32Array(r),4)),a.instanceCount=e.length,fo=new un(a,w3),fo.frustumCulled=!1,gp.add(fo)}function Mp(n,e,t){let i=zu.lampPower.value;!fo||t<=.08||i<=0||(w3.uniforms.strength.value=i*$0.smoothstep(t,.08,.91),n.render(gp,e))}function P3(){let n=document.createElement("canvas"),e=3072,t=512;n.width=e,n.height=t;let i=n.getContext("2d"),r=50918,a=()=>(r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296);function s(c,d,h,p,x){let b=i.createLinearGradient(0,d-p,0,d+p),y=g=>"rgb("+Math.round(g*255)+",255,255)";b.addColorStop(0,y(x)),b.addColorStop(.33,y(x*.97)),b.addColorStop(.84,y(.3*x)),b.addColorStop(1,y(.19)),i.fillStyle=b,i.beginPath(),i.ellipse(c,d,h,p,0,0,Math.PI*2),i.fill()}function o(c,d,h){let p=t-d;s(c,p,h*1.42,h*.15,.68);for(let x=0;x<7;x++){let b=(x-3)/3,y=(1-.66*Math.abs(b))*(.65+.42*a());s(c+h*b,p-.24*h*y,h*.66*y,h*y*.62,1)}for(let x=0;x<3;x++){let b=a();s(c+h*(b*3.9-1.95),p+h*(.22*a()+.16),h*(.18+a()*.38),h*(.017+a()*.033),.71)}}for(let c=0;c<22;c++)o(99+c*134+a()*69,24+a()*39,16+a()*39);for(let c=0;c<11;c++)o(148+c*262+a()*71,90+a()*72,34+a()*46);for(let c=0;c<7;c++)o(215+c*422+a()*90,197+a()*127,48+a()*61);let l=new Qf(n);return l.wrapS=js,l}var R3=`
float sunsetFactor(){
 return smoothstep(.40,.97,fill.r*5.4+fill.b*.55);
}
vec3 horizon(){
 float warm=sunsetFactor();
 vec3 haze=mix(vec3(.79,.943,.992),vec3(1.,.724,.48),warm);
 return mix(haze,vec3(.155,.226,.421)+vec3(.48,.12,.08)*warm,night);
}
`,L3=R3,I3=R3+`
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
}`;var{sin:Rs,cos:U3}=Math,bp=(n,e,t)=>Math.min(t,Math.max(e,n));function i_(n){return-8.23-.52*Rs(n*.64)-1.1*Rs(n*.26)}function Xu(n,e){let t=i_(e),i=1.75+.24*Rs(e*.77)+Math.max(e-2,0)*.435,r=10.5+1.96*Rs(n*.529)+1.12*Rs(n*.28+1.81);return Math.min(Math.abs(n-t)-i,r-e,23.5+Rs(e*.6)*1.25-Math.abs(n),e+24+Rs(n*.47)*1.6)}function ff(n,e){return Xu(n,e)<.51}function F3(n){let e=new Zn,t=6,i=["#259fde","#26afe0","#28c5e0","#52dfdc","#99e7d5","#ffe9b9","#efda96","#a7d35a"].map(o=>new Ot(o).convertLinearToSRGB());for(let o=-5;o<5;o++)for(let l=-5;l<5;l++){let c=[],d=[],h=[],p=[],x=[];for(let m=0;m<=36;m++)for(let v=0;v<=36;v++){let E=(v/36+o)*t,A=(m/36+l)*t,I=Xu(E,A)+.033*Rs(E*5+A*4)+.023*U3(E*7-A*5),C=bp((I-.28)*.55,-.185,-.003),L=I<-.16?bp(3.52+I*.965+.1*Rs(A*7+E*5)+.13*U3(E*6-A*2),0,3):bp((I+.16)*7.7+3.25,3.5,6.99),F=Math.floor(L),D=i[F].clone().lerp(i[F+1],L-F);c.push(E,C,A),h.push(D.r,D.g,D.b),p.push(0,1,0),x.push(-1);let f=m*37+v;m<36&&v<36&&d.push(f,f+36+1,f+1,f+1,f+36+1,f+36+2)}let y=new mi;for(let[m,v]of[["position",c],["pigment",h],["normal",p]])y.setAttribute(m,new fn(v,3));y.setAttribute("emissive",new fn(x,1)),y.setIndex(d);let g=new un(y,n);g.layers.set(1),g.renderOrder=100,e.add(g)}let r=new bi(600,600).rotateX(-Math.PI/2),a=i[0].toArray();r.setAttribute("pigment",new fn([...a,...a,...a,...a],3)),r.setAttribute("emissive",new fn([-1,-1,-1,-1],1));let s=new un(r,n);return s.layers.set(1),s.position.y=-.187,s.renderOrder=101,e.add(s),e}var Yr=J,ts=Math.PI/2,wr=new $r,Cr=new $r,rl=new $r,pr=new Jo(-8,8,5,-5,.1,160);pr.layers.enable(1);var Wt={x:0,z:.54,angle:.641,pitch:.69,span:13.3},Yu=new Yr(-.56,1,.64).normalize(),Ls=new Jo(-20,20,20,-20,.1,160),Gr={...zu,sun:{value:Yu},plane:{value:new dn},atlas:{value:null},night:{value:0},grid:{value:0},preview:{value:0},ambient:{value:new Yr(.65,.716,.798)},direct:{value:new Yr(.46,.384,.234)},fill:{value:new Yr(.052,.031,.029)}},Ju=`
 attribute vec3 pigment;
 attribute float emissive;
 varying float isLit;
 varying vec3 paint,coords,N;
 void main(){
  paint=pigment;isLit=emissive;
  N=normalize(mat3(modelMatrix)*normal);
  vec4 p=modelMatrix*vec4(position,1.);
  coords=p.xyz;
  gl_Position=projectionMatrix*viewMatrix*p;
 }`,Ap=E3+`
 uniform vec3 sun,ambient,direct,fill;
 uniform mat4 plane;
 uniform highp sampler2DShadow atlas;
 uniform float night,grid,preview;
 float sunLight(vec3 n,vec3 coords){
   vec3 a=(plane*vec4(coords+.014*n,1.)).xyz*.5+.5;
   if(any(greaterThan(abs(a.xy-.5),vec2(.498))))return 1.;
   vec2 h=vec2(.68)/vec2(textureSize(atlas,0));
   float d=a.z-.000081;
   #ifdef COMPACT_SHADOW
   return texture(atlas,vec3(a.xy,d));
   #else
   return .25*(texture(atlas,vec3(a.xy+h,d))+texture(atlas,vec3(a.xy-h,d))+
      texture(atlas,vec3(a.xy+vec2(h.x,-h.y),d))+texture(atlas,vec3(a.xy+vec2(-h.x,h.y),d)));
   #endif
 }
 vec3 lightSurface(vec3 p,vec3 n,vec3 coords,float lit,float z){
  float light=preview>0.?1.:sunLight(n,coords);
  float sunlit=max(0.,dot(n,sun));
  vec3 c=p*(ambient*(1.+max(n.y,0.)*.09))+fill;
  c+=p*direct*light*sunlit;
  c+=vec3(.053,.024,.014)*max(0.,-n.y);
  float power=lampPower*smoothstep(.08,.91,night);
  if(preview==0.)c=lightStreets(c,p,n,coords,power);
  if(lit>3.5){
    c=mix(c,min(vec3(1.),p*1.08+vec3(.05)),smoothstep(.10,.8,night));
  }else if(lit>2.5){
    c=mix(c,min(vec3(1.),p*.79+vec3(.31)),clamp(power*1.35,0.,1.));
  }else if(lit>.5 && night>0. && coords.y>.075){
    float t=fract(sin(dot(floor(coords.xz*2.),vec2(4.47,9.57)))*1663.066);
    vec3 lightColor=lit>1.5?vec3(.21,.825,.96):vec3(1.,.748+t*.16,.34+t*.32);
    c=mix(c,lightColor,smoothstep(.02+.22*t,.86+.14*t,night)*(.92+.08*t));
  }
  if(coords.y<-.14)c=mix(c,p,.49-.46*night);
  float fog=smoothstep(12.,44.,(z-.5)*160.);
  if(preview==0.)c=mix(c,ambient*.93+fill,fog*.32);
  return c;
 }`,Qu=new zn({uniforms:Gr,vertexShader:Ju,fragmentShader:Ap+`
 varying float isLit;
 varying vec3 paint,coords,N;
 void main(){
  vec3 c=lightSurface(paint,normalize(N),coords,isLit,gl_FragCoord.z);
  gl_FragColor=vec4(c,1.);
 }`});function r_(){let e=new Uint8Array(262144),t=8403,i=()=>(t=Math.imul(1664525,t)+1013904223|0,(t>>>0)/4294967296),r=Float32Array.from({length:16384},()=>i()-.5),a=l=>l*l*(3-2*l);function s(l,c,d){let h=l*d/512,p=c*d/512,x=Math.floor(h),b=Math.floor(p),y=a(h-x),g=a(p-b),m=v=>(1-y)*r[v%d*128+x]+y*r[v%d*128+(x+1)%d];return m(b)*(1-g)+m(b+1)*g}for(let l=0;l<512;l++)for(let c=0;c<512;c++){let d=s(c,l,5)*.68+s(c,l,13)*.38,h=s(c,l,40)*.17+s(c,l,116)*.1,p=.51+d*.66+h*1.1+(i()-.5)*.125;e[c+l*512]=Math.round(255*Math.min(1,Math.max(0,p)))}let o=new no(e,512,512,nf);return o.wrapS=o.wrapT=js,o.minFilter=Ga,o.magFilter=Di,o.generateMipmaps=!0,o.needsUpdate=!0,o}var H3=r_(),N3=`
 uniform sampler2D grass;
 vec3 landPaint(vec3 p,vec3 point){
  if(point.y<-.15){
   vec2 coord=point.xz;
   float r=texture2D(grass,coord*vec2(.12,.92)+.07*sin(coord.yx)).r;
   float light=smoothstep(.74,.87,r);
   return mix(p,vec3(.83,.99,1.),light*.57);
  }
  float f=texture2D(grass,point.xz/13.).r*.8+texture2D(grass,point.zx/38.).r*.2;
  vec3 turf=mix(vec3(.386,.667,.255),vec3(.65,.835,.338),f);
  return mix(p,turf,smoothstep(-.085,-.006,point.y));
 }`,a_=F3(Qu);wr.add(a_);var s_=new zn({uniforms:{grass:{value:H3}},vertexShader:Ju,fragmentShader:N3+`
 layout(location=1) out highp vec4 surface;
 varying float isLit;
 varying vec3 paint,coords,N;
 void main(){
  vec3 p=paint;
  if(isLit<-.5)p=landPaint(p,coords);
  surface=vec4(normalize(N)*.5+.5,clamp((isLit+1.)/5.,0.,1.));
  gl_FragColor=vec4(p,1.);
 }`}),o_=new Tr,l_=new Set([3104898,3302538,3630466,4153462,5149613,4749208,4688301,4683417,3766426,4291731,16774563,16775855,16768885,16773275,16773523]);function f_(n){var g;n.updateMatrixWorld(!0);let e=[],t=0,i=0;n.traverse(m=>{if(!m.isMesh)return;let v=m.geometry;t+=v.attributes.position.count,i+=v.index?.count||v.attributes.position.count,e.push(m)});let r=new mi,a=n.userData.articulated?new Float32Array(t*2):null,s=new Uint8Array(t),o=new Float32Array(t*3),l=new Int8Array(t*3),c=new Uint8Array(t*3),d=t>65534?new Uint32Array(i):new Uint16Array(i),h=0,p=0,x=new Yr,b=new vt,y=new Ot;for(let m of e){let v=m.geometry.attributes,E=m.geometry.index;b.getNormalMatrix(m.matrixWorld),y.copy(m.material.color).convertLinearToSRGB();let A=Math.round(y.r*255),I=Math.round(y.g*255),C=Math.round(y.b*255),L=h/3,F=m.material.color.getHex();if((l_.has(F)||F===16773277||F===16773825)&&s.fill(1,L,L+v.position.count),[2472404,3725535,7992572,11337715].includes(F)&&s.fill(2,L,L+v.position.count),m.userData.inlay&&s.fill(4,L,L+v.position.count),m.userData.lampGlass&&s.fill(3,L,L+v.position.count),m.userData.lamp&&(s.fill(3,L,L+v.position.count),(g=r.userData).sources??(g.sources=[]),r.userData.sources.push({...m.userData.lamp,local:new Yr().setFromMatrixPosition(m.matrixWorld)})),E)for(let D=0;D<E.count;D++)d[p++]=L+E.array[D];for(let D=0;D<v.position.count;D++,h+=3)E||(d[p++]=h/3),x.fromBufferAttribute(v.position,D).applyMatrix4(m.matrixWorld).toArray(o,h),x.fromBufferAttribute(v.normal,D).applyNormalMatrix(b).multiplyScalar(127).round().toArray(l,h),a&&m.userData.motion&&a.set(m.userData.motion,(L+D)*2),c[h]=A,c[h+1]=I,c[h+2]=C}return r.setAttribute("position",new pi(o,3)),a&&r.setAttribute("joint",new pi(a,2)),r.setAttribute("emissive",new pi(s,1)),r.setAttribute("normal",new pi(l,3,!0)),r.setAttribute("pigment",new pi(c,3,!0)),r.setIndex(new pi(d,1)),r.computeBoundingBox(),new un(r,Qu)}function sl(n){let e=[];function t(r){for(let a of[...r.children])if(a.userData.spin){a.updateWorldMatrix(!0,!1);let s=a.matrixWorld.clone();r.remove(a);let o=new Zn;s.decompose(o.position,o.quaternion,o.scale),a.rotation.set(0,0,0),a.position.set(0,0,0),a.scale.set(1,1,1);let l=sl(a);l.userData.spin=a.userData.spin,o.add(l),e.push(o)}else a.children.length&&t(a)}t(n);let i=f_(n);return e.length&&i.add(...e),i}var yp=new Map;function qu(n,e=0){let t=n.id+":"+e;if(!yp.has(t)){let i=new Zn;p3(n.id.split("").reduce((r,a)=>r*13+a.charCodeAt(0),0)),n.build(i,e),yp.set(t,sl(i))}return yp.get(t).clone()}var al=!0,cf=!0,Mc=!0,bc=-1/0,Is=!0;function Dp(n){Is=n,bc=-1/0}var Tp=document.querySelector("#game");function c_(){try{return new Bu({canvas:Tp,alpha:!1,antialias:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"})}catch(n){let e=document.getElementById("bootmsg");throw e&&(e.textContent="\u5F53\u524D\u8BBE\u5907\u65E0\u6CD5\u542F\u52A8 3D \u753B\u9762\u3002\u8BF7\u4F7F\u7528\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\uFF0C\u5E76\u5F00\u542F\u786C\u4EF6\u52A0\u901F\u540E\u91CD\u65B0\u52A0\u8F7D\u3002"),n}}var cn=c_();cn.autoClear=!1;var _p=cn.getContext(),sa=/SwiftShader|llvmpipe|software/i.test(_p.getParameter(_p.getExtension("WEBGL_debug_renderer_info")?.UNMASKED_RENDERER_WEBGL||_p.RENDERER));function df(n,e,t=!0,i=1){return new ta(n,e,{count:i,depthBuffer:t,depthTexture:t?new Yo(n,e,Wa):null,minFilter:Di,magFilter:Di})}var Sc=df(sa?1280:2048,sa?1280:2048),po=df(32,32,!0,2),Ep=df(32,32,!1),wp=df(32,32,!1);Sc.depthTexture.compareFunction=uc;Sc.depthTexture.minFilter=Di;Sc.depthTexture.magFilter=Di;Gr.atlas.value=Sc.depthTexture;var yc=new Xo,ho={...Gr,bare:{value:0},dep:{value:po.depthTexture},base:{value:po.texture},surfaceData:{value:po.textures[1]},baked:{value:Ep.texture},litFrame:{value:wp.texture},scale:{value:1},filtering:{value:1},fromClip:{value:new dn}};function Zu(n){let e=new un(new bi(2,2),new zn({uniforms:ho,defines:sa?{COMPACT_SHADOW:1}:{},vertexShader:`varying vec2 st;
    void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:n,depthFunc:jl,depthWrite:!0}));e.frustumCulled=!1;let t=new $r;return t.add(e),t}var d_=Zu(`
 uniform sampler2D base,dep,surfaceData;
 uniform float scale,filtering;
 varying vec2 st;
 float dz(vec2 p,float z,float rad){
    float d=(z-texture2D(dep,p).r)*160.;
    return smoothstep(.0,rad*.6,d)* (1.-smoothstep(rad*.66,rad*3.,d));
 }
 void main(){
   vec3 c=texture2D(base,st).rgb;
   float z=texture2D(dep,st).r;
   vec2 res=vec2(textureSize(dep,0));
   float glow=0.;
   if(filtering>.5 && z<.9999){
     float occ=0.;
     vec2 a=vec2(.786,.618);
     for(int i=0;i<8;i++){
      float r=(.045+float(i)*.027);
      vec2 u=a*max(2.,scale*r*.61)/res;
      occ+=max(0.,dz(st+u,z,r)+dz(st-u,z,r)-.37);
      float kind=texture2D(surfaceData,st+u*1.46).a;
      glow+=step(.30,kind)*(1.-step(.70,kind))*.086;
      a=mat2(.362,.932,-.932,.362)*a;
     }
     c*=1.-min(.36,occ*.048);
   }
   gl_FragColor=vec4(c,glow);
 }`),u_=Zu(Ap+`
 uniform sampler2D baked,surfaceData,dep;
 uniform float bare;
 uniform mat4 fromClip;
 varying vec2 st;
 void main(){
  float z=texture2D(dep,st).r;
  vec3 coords=(fromClip*vec4(vec3(st,z)*2.-1.,1.)).xyz;
  vec4 p=texture2D(baked,st);
  vec4 n=texture2D(surfaceData,st);
  vec3 c;
  if(bare>.5){
    c=p.rgb*(ambient*1.09+direct*sun.y)+fill;
    if(coords.y<-.14)c=mix(c,p.rgb,.49-.46*night);
    c=mix(c,ambient*.93+fill,.32*smoothstep(12.,44.,(z-.5)*160.));
  }else{
    c=lightSurface(p.rgb,normalize(n.xyz*2.-1.),coords,5.*n.a-1.,z);
  }
  c+=night*p.a*vec3(.82,.54,.19);
  if(grid>.0&&n.a<.15&&coords.y>-.02){
    vec2 a=abs(fract(coords.xz)-.5)/max(fwidth(coords.xz),vec2(.00001));
    c=mix(c,vec3(.99,1.,.9),.47*grid*(1.-smoothstep(.2,1.3,min(a.x,a.y))));
  }
  c=mix(vec3(dot(c,vec3(.24,.59,.17))),c,1.06);
  gl_FragColor=vec4(c,1.);
 }`),h_=Zu(`
 uniform sampler2D litFrame,dep;
 varying vec2 st;
 void main(){
   gl_FragDepth=texture2D(dep,st).r;
   gl_FragColor=texture2D(litFrame,st);
 }`),ja=!0,vp=null;function Cp(n){Gr.lampPower.value=n/100,ja=!0}function Pp(n){let e=sa?.003:65e-5;if(vp&&n.every((i,r)=>Math.abs(vp[r]-i)<(r<3?e*2:e)))return;vp=n;let t=new Yr().fromArray(n).normalize();t.distanceToSquared(Yu)>625e-8&&(Yu.copy(t),cf=!0),Gr.ambient.value.fromArray(n,3),Gr.direct.value.fromArray(n,6),Gr.fill.value.fromArray(n,9),Gr.night.value=n[12],ja=!0}function Ku(n=!1){al=!0,n&&(cf=!0)}function V3(n){Gr.grid.value=n,ja=!0}function p_(n,e,t,i,r,a,s,o,l){let c=e*.5,d=c*t/i;Object.assign(n,{left:-d,right:d,top:c,bottom:-c}),n.position.set(r+80*Math.sin(o)*Math.cos(l),a+80*Math.sin(l),s+80*Math.cos(o)*Math.cos(l)),n.lookAt(r,a,s),n.updateProjectionMatrix(),n.updateMatrixWorld()}function ju(n=!1){n&&!Is&&(bc=performance.now()),p_(pr,Wt.span,innerWidth,innerHeight,Wt.x,0,Wt.z,Wt.angle,Wt.pitch),Ku()}function Us(n,e,t=0){let i=new Yr(n/innerWidth*2-1,1-e/innerHeight*2,0).unproject(pr),r=(i.y-t)/pr.position.y;return i.x-=r*(pr.position.x-Wt.x),i.z-=r*(pr.position.z-Wt.z),i.y=t,i}var B3=new Yr(999,0,0),Sp=0;function m_(n){let e=Math.min(n?.72:2,n?sa?.6:1:Math.sqrt((sa?216e4:56e5)/(innerWidth*innerHeight))),t=Math.round(innerWidth*e),i=Math.round(innerHeight*e);if(po.width!==t||po.height!==i){po.setSize(t,i),Ep.setSize(t,i);let r=sa?Math.min(1,Math.sqrt(12e5/(t*i))):1;wp.setSize(Math.round(t*r),Math.round(i*r))}O3()}function O3(){let n=Math.min(devicePixelRatio,2);(Tp.width!==Math.round(innerWidth*n)||Tp.height!==Math.round(innerHeight*n))&&cn.setSize(Math.round(innerWidth*n),Math.round(innerHeight*n),!1)}function x_(n){m_(n),ho.fromClip.value.multiplyMatrices(pr.matrixWorld,pr.projectionMatrixInverse),wr.overrideMaterial=s_,cn.setRenderTarget(po),cn.clear(),cn.render(wr,pr),wr.overrideMaterial=null,ho.scale.value=po.height/Wt.span,ho.bare.value=wr.children.length===1?1:0,ho.filtering.value=n||wr.children.length===1?0:1,cn.setRenderTarget(Ep),cn.clear(),cn.render(d_,yc),al=!1,Mc=n,ja=!0}function $3(n,e,t=!1){(t||!ho.bare.value||Sp===0)&&(cf||B3.distanceTo(n)>e*.1||Math.abs(e-Sp)>e*.2)&&(B3.copy(n),Sp=e,Ls.position.copy(Yu).multiplyScalar(80).add(n),Ls.lookAt(n),Object.assign(Ls,{left:-e/2,right:e/2,top:e/2,bottom:-e/2}),Ls.updateProjectionMatrix(),Ls.updateMatrixWorld(),Gr.plane.value.multiplyMatrices(Ls.projectionMatrix,Ls.matrixWorldInverse),wr.overrideMaterial=o_,Ls.layers.set(0),cn.setRenderTarget(Sc),cn.clear(),cn.render(wr,Ls),wr.overrideMaterial=null,cf=!1)}function g_(){$3(new Yr(Wt.x,0,Wt.z),Math.max(25,Wt.span*Math.max(1.45,innerWidth/innerHeight)*1.35)),cn.setRenderTarget(wp),cn.clear(),cn.render(u_,yc),ja=!1}var oi=new Ji(70,1,.014,120);oi.layers.enable(1);var Wu=df(32,32,!0),_c={...Gr,cloudsTex:{value:null},grass:{value:H3},eyePos:{value:oi.position},rays:{value:new dn}},vc=new zn({uniforms:_c,vertexShader:Ju,defines:sa?{COMPACT_SHADOW:1}:{},fragmentShader:Ap+N3+L3+`
 uniform vec3 eyePos;
 #ifdef WALKING_PERSON
 varying float visitorFade;
 #endif
 varying float isLit;
 varying vec3 paint,coords,N;
 void main(){
   vec3 n=normalize(N);
   float d=length(eyePos-coords);
   vec3 p=isLit<-.5?landPaint(paint,coords):paint;
   vec3 c=lightSurface(p,n,coords,isLit,.5);
   if(isLit>=0.){
    float foot=smoothstep(.0,.20,coords.y);
    c*=.92+.08*foot;
    c+=vec3(.033,.018,.009)*(.5-.5*n.y)*(1.-night);
   }
   c=mix(vec3(dot(c,vec3(.24,.59,.17))),c,1.06);
   float fog=1.-exp(-.013*d-.00069*d*d);
   gl_FragColor=vec4(mix(c,horizon(),fog),1.);
   #ifdef WALKING_PERSON
   if(visitorFade<.01)discard;
   gl_FragColor.a=visitorFade;
   #endif
 }`}),es=A3(sl,Qu,vc),M_=new zn({uniforms:_c,defines:vc.defines,transparent:!0,vertexShader:"varying float show;"+Ju.replace("paint=pigment;",`
   show=smoothstep(.39,.8,distance(cameraPosition,modelMatrix[3].xyz));
   paint=pigment;`),fragmentShader:"varying float show;"+vc.fragmentShader.replace("horizon(),fog),1.);","horizon(),fog),show);")});function z3(n){if(rl.children.length){for(let e of rl.children)e.material=n===oi?M_:Qu;cn.render(rl,n)}}var X3=new $r,G3=new un(new bi(2,2),new zn({uniforms:_c,depthWrite:!1,depthTest:!1,vertexShader:`
  uniform mat4 rays;
  varying vec3 vRay;
  void main(){
    vRay=(rays*vec4(position.xy,1.,1.)).xyz;
    gl_Position=vec4(position.xy,1.,1.);
  }`,fragmentShader:`
  uniform vec3 sun,fill;
  uniform float night;
  uniform sampler2D cloudsTex;
  varying vec3 vRay;`+I3+`
  void main(){gl_FragColor=vec4(sky(normalize(vRay)),1.);}`}));G3.frustumCulled=!1;X3.add(G3);var Gu=!1;function Rp(n,e=!1){var t;if(!n){Gu=!1,cf=!0,bc=-1/0,ju();return}Gu||(Gu=!0,cf=!0,(t=_c.cloudsTex).value??(t.value=P3())),e&&!Is&&(bc=performance.now()),oi.position.set(n.x,.364,n.z),oi.rotation.set(n.pitch,n.yaw,0,"YXZ"),oi.fov=n.fov,oi.aspect=innerWidth/innerHeight,oi.updateProjectionMatrix(),oi.updateMatrixWorld(),_c.rays.value.copy(oi.matrixWorld).setPosition(0,0,0).multiply(oi.projectionMatrixInverse),al=!0}var b_=Zu(`
 uniform sampler2D streetColor,streetDepth;
 varying vec2 st;
 void main(){
  gl_FragColor=texture2D(streetColor,st);
  gl_FragDepth=texture2D(streetDepth,st).r;
 }`);ho.streetColor={value:Wu.texture};ho.streetDepth={value:Wu.depthTexture};function y_(n){let e=es.count>0||rl.children.length>0||Cr.children.some(t=>t.isMesh||t.children.length>0);if(!(!al&&!ja&&!e&&!Mc)){if(al||ja||!n&&Mc){let t=n?.72:Math.min(sa?1.25:2,Math.sqrt((sa?164e4:54e5)/(innerWidth*innerHeight)));Wu.setSize(Math.round(innerWidth*t),Math.round(innerHeight*t)),O3(),$3(new Yr(oi.position.x,0,oi.position.z),27,!0),cn.setRenderTarget(Wu),cn.clear(),cn.render(X3,yc),wr.overrideMaterial=vc,cn.render(wr,oi),wr.overrideMaterial=null,al=!1,ja=!1,Mc=n}cn.setRenderTarget(null),cn.clear(),cn.render(b_,yc),Cr.overrideMaterial=vc,cn.render(Cr,oi),Cr.overrideMaterial=null,z3(oi),es.draw(cn,oi),Mp(cn,oi,Gr.night.value)}}var k3=!1;function Lp(){let n=!Is&&performance.now()-bc<180;if(Gu){y_(n);return}(al||!n&&Mc)&&x_(n);let e=es.count>0||rl.children.length>0||Cr.children.some(t=>t.isMesh||t.children.length>0);!ja&&!e&&!k3||(k3=e,ja&&g_(),cn.setRenderTarget(null),cn.clear(),cn.render(h_,yc),z3(pr),cn.render(Cr,pr),es.draw(cn,pr),Mp(cn,pr,Gr.night.value))}var x9=df(336,336);function Y3(n,e){let t=new Yr(n/innerWidth*2-1,1-e/innerHeight*2,.5).unproject(oi).sub(oi.position);return t.y>=0?null:t.multiplyScalar((.044-oi.position.y)/t.y).add(oi.position)}function W3(n,e){let t=new Yr(n,.07,e).project(oi);return t.z<0||t.z>1||Math.abs(t.x)>.85||t.y<-.8||t.y>.9?null:[(1+t.x)*innerWidth/2,(1-t.y)*innerHeight/2]}var J3={bay_windchime:["notes",1.5],bay_lemonsoda:["bubbles",1.89],bay_tidalorrery:["stars",3.2],bay_catloft:["hearts",1.62],bay_pet:["hearts",1.96],bay_musicbox:["notes",2.04],bay_organ:["notes",2.12],bay_luna:["stars",1.98],bay_book:["stars",2.08],bay_reef:["bubbles",2.35]},Ip=new Map,Fs=new Zn,eh=0,Tc="";function __(n,e){let t=e%3,i=n+t;if(!Ip.has(i)){let r=new Zn;if(n==="hearts")for(let a of[-1,1])H(r,.052*a,.01,0,.061,.122,.055,[fe,Kt,"#ff3652"][t]).rotation.z=-.71*a;else if(n==="stars")hr(r,0,0,0,.173,[mt,"#fff193",ue][t]);else if(n==="bubbles")Fe(r,0,0,0,.12,.018,ni,16),Yt(r,-.044,.052,0,.031,N,.024);else{let a=[Be,fe,At][t];H(r,-.03,-.073,0,.084,.062,.05,a),u(r,.038,.046,0,.034,.239,.044,a),u(r,.088,.143,0,.115,.071,.039,a,0,0,-.399)}Ip.set(i,sl(r))}return Ip.get(i).clone()}function th(){Fs.removeFromParent(),Fs.clear()}function Q3(n,e,t){if(!J3[n]||!e)return;th();let[i,r]=J3[n];Tc=i,Fs.position.copy(e.position),Fs.position.y=r;for(let a=0;a<10;a++)Fs.add(__(Tc,a));eh=0,Up(0),Cr.add(Fs),Tc==="notes"&&t(n==="bay_musicbox"?4:5),Tc==="stars"&&t(3)}function Up(n){if(Fs.children.length){if(eh+=n,eh>2.88){th();return}Fs.rotation.y=Wt.angle,Fs.children.forEach((e,t)=>{let i=Math.min(1,Math.max(0,(eh-t*.128)/1.718));if(e.visible=i>0&&i<1,!e.visible)return;let r=Math.sin(t*3.9),a=Tc==="stars";e.position.set(r*(.19+1.02*i),a?2.82*i-1.82*i*i:i*1.39+.106*Math.sin(t+6*i),.445+.086*Math.cos(i*5+t)),e.rotation.set(-Wt.pitch,0,a?i*4:.328*Math.cos(i*4+t)),e.scale.setScalar(Math.sin(Math.PI*i)**.54*(1.057+.246*Math.sin(t)))})}}var q3=ya+"catalog.v1",uf={};try{let n=JSON.parse(localStorage.getItem(q3));n&&typeof n=="object"&&!Array.isArray(n)&&(uf=n)}catch{}function v_(){try{localStorage.setItem(q3,JSON.stringify(uf))}catch{}}var Ac=n=>innerWidth<520?3:innerWidth<770?5:n==="lamps"?8:7;function nh(n,e){return Math.floor(Math.max(0,e.findIndex(t=>t.id===uf[n]?.anchor))/Ac(n))}function Fp(n,e,t=!1){e&&(uf[n]={anchor:e.id,pick:t?e.id:uf[n]?.pick},v_())}var Z3=n=>uf[n]?.pick;var Ec=Math.PI/2,hf=[-1,1];function S_(n,e,t){let i=!!(e&16),r=e&15,a=r||5,s=t===1,o=t===2,l=j3[t-3],c=l?l.edge:i?"#e8bd86":s?"#cba587":"#e8dcc2",d=l?l.surface:o?"#cf915b":s?"#f4dab1":"#84899a";u(n,0,.004,0,1,.042,1,c),i&&u(n,0,-.057,0,.98,.144,.98,"#99775d");let h=l?l.width:o?.59:.724;u(n,0,.028,0,h,.012,h,d),!l&&!s&&!o&&(a===5||a===10)&&u(n,0,.036,0,a===10?.269:.028,.01,a===10?.028:.269,"#fff6cf");let p=[7,11,13,14,15].includes(r);for(let x=0;x<4;x++){let b=V(n,0,0,0,Ec*x);if(a&1<<x){if(u(b,0,.028,.25+h/4,h,.012,.5001-h/2,d),l)l.end(b,p);else if(p&&!s&&!o)for(let y=-2;y<=2;y++)u(b,y*.127,.036,.37,.071,.01,.18,"#fff9df");else!s&&!o&&u(b,0,.036,.44,.028,.009,.12,"#fff6d2");if(!l&&!s&&!o)for(let y of[-1,1])u(b,y*.324,.036,.415,.014,.007,.17,"#fff8e9")}else if(l?l.side(b):o||(u(b,0,.038,.385,.764,.03,.043,s?"#d8966e":"#fff1dc"),u(b,0,.035,.455,.764,.022,.09,c),s||u(b,0,.035,.324,.665,.007,.014,"#fff8e9")),i){for(let y of[-.433,0,.433])u(b,y,.019,.428,.093,.51,.094,"#8d5535"),u(b,y,.277,.428,.12,.056,.12,"#ffcf85");for(let y of[.108,.216])u(b,0,y,.428,1,.048,.056,"#f4a956")}}if(l&&l.center(n,a),s)for(let x=-2;x<=2;x++)u(n,0,.035,x*.155,.704,.005,.011,"#d5b896");if(o)for(let x=-2;x<=2;x++)u(n,a===10?x*.15:0,.036,a===10?0:x*.15,.57,.006,.012,"#995030",a===10?Ec:0)}var ol=(n,e,t,i,r,a,s=0)=>u(n,e,.037,t,i,.005,r,a,s);function K3(n,e,t,i){u(n,0,.035,.425,.999,.022,.15,i);for(let r=-2;r<=2;r++)u(n,r*.2,.047,.43,.193,.014,.135,t);u(n,0,.034,e/2+.012,e+.04,.035,.03,t)}function pf(n,e,t,i,r,a){let s=u(n,e,.056,t,i,.006,r,a);s.userData.inlay=!0}function Dc(n,e,t,i,r){return u(n,e,.042,t,i,.009,i,r,Math.PI/4)}var j3=[{id:"avenue",name:"\u91D1\u7EBF\u5927\u9053",drive:!0,width:.8,edge:"#c2c4c6",surface:"#435368",end(n,e){if(e)for(let t=-3;t<=3;t++)ol(n,t*.104,.382,.061,.153,"#fff9e6");else for(let t of hf)ol(n,t*.035,.444,.026,.113,"#ffc436");for(let t of hf)ol(n,t*.361,.448,.018,.104,"#fffdf6")},side(n){u(n,0,.035,.447,1,.024,.094,"#d6e1db"),ol(n,0,.364,.719,.019,"#fffdf6");for(let e of[-.41,0,.41])pf(n,e,.45,.059,.038,"#ffe8a6")},center(n,e){if(e===5||e===10){let t=V(n,0,0,0,e===10?Ec:0);for(let i of hf)ol(t,i*.035,0,.026,.785,"#ffc436")}}},{id:"brickwalk",name:"\u8D64\u9676\u7816\u9053",width:.736,edge:"#e3b580",surface:"#9c5645",end(n){for(let e=-2;e<=2;e++)u(n,e*.145,.038,.432,.135,.009,.13,e%2?"#df7049":"#ef9267")},side(n){K3(n,.738,"#ffda9f","#ab6d49")},center(n,e){let t=V(n,0,0,0,e===10?Ec:0);for(let i=-3;i<=3;i++){let r=i%2===0?3:4;for(let a=0;a<r;a++){let s=Math.max(-.364,(a-r*.5)*.244),o=Math.min(.364,(a+1-r*.5)*.244);u(t,(s+o)/2,.038,i*.104,o-s-.01,.009,.095,["#eb8156","#e16d48","#d5593d","#f19363"][(a*3+i+6)%4])}}}},{id:"mosaic",name:"\u9752\u77F3\u82B1\u8857",width:.744,edge:"#7499a2",surface:"#5a7982",end(n){for(let e=-1;e<=1;e++)u(n,e*.245,.037,.436,.231,.008,.11,"#c1d7cd")},side(n){K3(n,.742,"#a9c2bb","#56797d");for(let e=-2;e<=2;e++)Dc(n,e*.2,.427,.061,"#487381").position.y=.057},center(n){for(let e of[-1,0,1])for(let t of[-1,0,1])u(n,t*.245,.037,e*.245,.234,.009,.234,(t+e)%2?"#c6ded5":"#95b5b4");Dc(n,0,0,.388,"#f9edca");for(let e of hf)for(let t of hf)Dc(n,e*.085,t*.085,.099,"#277d88").position.y=.049;Dc(n,0,0,.085,"#e5aa48").position.y=.051}},{id:"starlane",name:"\u661F\u5149\u6B65\u9053",width:.716,edge:"#39537b",surface:"#566692",end(n){ol(n,0,.457,.698,.073,"#687f9f");for(let e of hf)pf(n,e*.308,.43,.027,.133,"#9bfff1")},side(n){u(n,0,.038,.424,.991,.024,.13,"#394770"),pf(n,0,.336,.66,.029,"#9bfff1");for(let e=-1;e<=1;e++)pf(n,e*.304,.431,.071,.034,"#ffde8f")},center(n){for(let t=-2;t<=2;t++)ol(n,0,t*.131,.608,.011,"#40517d");k(n,0,.043,0,.193,.193,.008,"#304574",12);for(let t=0;t<4;t++){let i=V(n,0,0,0,t*Ec);pf(i,0,.103,.044,.15,"#ffe79a"),pf(i,0,.231,.026,.029,"#aefcff")}let e=Dc(n,0,0,.112,"#fff8cc");e.userData.inlay=!0,e.position.y=.055}}],e4=[{id:"street",name:"\u67CF\u6CB9\u516C\u8DEF",drive:!0},{id:"lane",name:"\u77F3\u677F\u8857"},{id:"deck",name:"\u6728\u6808\u9053"},...j3].map(({id:n,name:e,drive:t},i)=>({id:n,name:e,w:1,d:1,drive:!!t,fresh:i>2,build:(r,a=5)=>S_(r,a,i)}));var Bp=[],Un=(n,e,t,i,r,a=ai)=>oo(Bp,n,e,t,i,a,r);Un("spruce","\u96EA\u5CAD\u4E09\u89D2\u5C4B",2,2,n=>{u(n,0,.056,.016,1.68,.11,1.51,Tt),Xr(n,0,.11,-.115,1.55,1.17,1.59,Lt,ri),en(n,0,.124,.48,1.41,1.48,.033,Kn);for(let e of W)ee(n,e*.71,.117,.51,0,1.637,.51,.052,N),u(n,e*.29,.539,.515,.04,.837,.04,N),He(n,e*.79,0,.56,.53,1);u(n,0,.813,.532,.823,.042,.045,N),Je(n,0,.113,.512,.376,.583,0,fe),Nu(n,-.24,1.054,-.401);for(let e of W)Te(4,.213,t=>ee(n,e*.759,.141,t-.098,e*.061,1.611,t-.098,.024,Be));Fi(n,0,.93);for(let e of W)Er(n,.51*e,.11,.645,.092,mt)});Un("lichen","\u82D4\u539F\u70DF\u56F1\u5C4B",3,2,n=>{Ie(n,-.32,-.18,1.61,1.15,1,Tt,In,"gable","timber"),Ie(n,.825,-.05,.78,1.01,1,Ke,Lt,"gable","shutter"),Te(6,.18,(t,i)=>{St(n,-.3+t,1.12-Math.abs(t)*.67,-.26,.136),sn(n,-.3+t,1.24-Math.abs(t)*.67,-.25,mt,.044)}),Nu(n,-.64,.945,-.47);let e=Tn(V(n,-.64,1.64,-.47),"float",1.75,.074);for(let t=0;t<3;t++)Se(e,t*.103,t*.115,0,.065+t*.019,["#f9d9b3",N,Xn][t]);An(n,3,2,2),Fi(n,-.32,.918,.412,5),He(n,1.25,0,-.46,.7,1)});Un("fjords","\u5CE1\u6E7E\u5F69\u5C4B",3,2,n=>{Te(3,.893,(e,t)=>{let i=[fe,mt,Be][t],r=t===1?-.242:-.115;Ie(n,e,r,.815,1.11,t===1?3:2,i,ge,"gable","plain"),Fi(n,e,.93,.337,5),t!==1&&il(n,e,.607,r+.555,.725,N,!0)}),An(n,3,2,1)});Un("log","\u677E\u6797\u77AD\u671B\u5C45",2,3,n=>{for(let e of W)for(let t of W)u(n,e*.43,.522,t*.435-.15,.107,1.042,.105,Tt),ee(n,e*.42,.041,t*.43-.15,-e*.42,.947,t*.43-.15,.05,Xe);u(n,0,1,-.09,1.58,.112,1.42,ri),Ie(n,0,-.234,1.223,1.058,1,Ke,fe,"hip","glass",1.061),si(n,0,1.064,.591,1.47,Xe);for(let e of W)si(n,e*.757,1.064,-.103,1.347,Xe,ot);for(let e=0;e<9;e++)u(n,0,.059*(e+1),1.29-.093*e,.49,.118*(e+1),.101,Tt);He(n,-.52,0,-.99,1.39,1),He(n,.61,0,1,1.07,1),ji(n,0,2.07,-.21)});Un("stilts","\u6F6E\u6C50\u9AD8\u811A\u5C4B",3,2,n=>{u(n,0,.02,0,2.85,.041,1.84,"#32bdc5");for(let e of[-1,0,1])for(let t of[-.67,.447])ae(n,e,0,t,.074,.447,Xe);u(n,0,.449,-.125,2.45,.103,1.516,ra),Ie(n,-.371,-.2,1.382,.921,1,ii,tn,"hip","shutter",.506),si(n,-.772,.502,.587,.802,N),si(n,.79,.502,.587,.73,N),Ka(n,.768,.513,-.16,.396,fe),Fe(n,.75,.623,.62,.133,.038,dt,18),zr(n,0,.025,.937,.719,4,Tt);for(let e of W)ae(n,.39*e,.019,.856,.057,.485,Xe)});Un("hutong","\u69D0\u9999\u56DB\u5408\u9662",3,3,n=>{Ie(n,0,-.841,2.41,.808,1,N,lt,"east","timber");for(let e of W){let t=V(n,e*.981,0,.31,-e*ot);Ie(t,0,0,1.42,.626,1,N,lt,"east","timber"),u(n,e*.893,.205,1.163,.957,.408,.145,N),u(n,e*.893,.436,1.163,.99,.053,.202,lt),H(n,e*.345,.409,1.235,.083,.12,.083,fe)}Je(n,0,0,1.144,.54,.6,0,fe,Xe),Zi(n,0,.614,1.165,.589,.225,.25,lt,"east"),He(n,-.314,0,.236,.905,3),Fi(n,0,1.393,.583,2)},Ui);Un("lanterns","\u706F\u7B3C\u753A\u5C4B",2,2,n=>{Ie(n,0,-.175,1.493,1.216,2,Ke,Lt,"east","timber"),Zi(n,0,.636,.403,1.51,.302,.208,Lt,"hip"),Te(10,.14,e=>u(n,e,.907,.49,.021,.427,.025,Xe));for(let e of W)H(n,e*.578,.444,.633,.081,.125,.082,fe),u(n,e*.578,.337,.633,.069,.061,.071,ue),Er(n,e*.74,0,.74);Fi(n,0,.93,.457)},ra);Un("crane","\u767D\u9E64\u6C34\u69AD",3,3,n=>{u(n,0,.019,0,2.826,.042,2.85,"#48bcac"),u(n,-.277,.108,-.377,1.983,.168,1.853,Gn),Dn(n,-.289,.192,-.426,.68,.842,N,Xe),Zi(n,-.289,1.049,-.426,1.279,1.287,.517,lt,"east"),Zi(n,-.289,1.541,-.426,.834,.65,.434,Lt,"east");for(let e of W)si(n,-.292+.44*e,.203,.48,.518,fe);Te(9,.127,(e,t)=>u(n,-.285,.145-.059*Gt(Ln*t/4),.785+e,.538,.1,.13,Tt));for(let e=0;e<5;e++)ae(n,.617+.231*Nt(e*1.82),.043,.55+.163*e,.127,.02,Lt,10);He(n,1.02,.078,-.814,.896,3),St(n,.984,.037,-.77,.371)},Gn);Un("bamboo","\u7AF9\u5F71\u957F\u5ECA",3,2,n=>{Ie(n,-.337,-.18,1.68,1.118,1,N,Xe,"hip","timber"),Ie(n,.835,-.213,.742,1.099,2,ii,lt,"east","arch"),u(n,-.325,.064,.561,1.86,.112,.559,ri),Te(6,.311,e=>u(n,e-.349,.41,.703,.039,.622,.039,Xe)),u(n,-.337,.722,.624,1.958,.065,.555,lt,0,.17),Te(5,.078,(e,t)=>{let i=.643+.138*(t%3);ae(n,1.05+e,0,.617,i*.032,i,Lt,7),H(n,1.08+e,i,.617,.058,.156,.071,In)})});Un("sloped","\u5C71\u8336\u5761\u5C4B",3,3,n=>{for(let e=0;e<3;e++){let t=(e-1)*.811,i=.478-e*.489;u(n,t,.159*e,i,.882,.316*e+.01,1.234,lt),Ie(n,t,i,.795,1.267,1,N,[dt,fe,Xe][e],"gable","shutter",e*.32),Er(n,t+.232,e*.321,i+.761)}zr(n,.76,0,1.347,.771,13),He(n,-.848,0,-.77,1.13,3),An(n,3,3,2)});Un("aegean","\u7231\u7434\u84DD\u9876\u5C4B",3,2,n=>{Ie(n,.43,-.227,1.401,1.08,1,Xn,At,"flat","arch"),Ie(n,-.647,-.151,.97,1.227,2,Xn,At,"flat","shutter"),Ki(n,-.647,1.304,-.134,.482,At);for(let e=0;e<8;e++)u(n,-.084+e*.139,.043*(8-e),.51,.142,.086*(8-e),.336,N);Er(n,.921,.7,-.368),si(n,.565,.699,.311,.948,At),An(n,3,2,1)},Gn);Un("cliff","\u84DD\u6E7E\u6CF3\u6C60\u5885",3,3,n=>{Ie(n,-.43,-.44,1.751,1.382,1,N,Tt,"flat","glass"),Ie(n,-.727,-.61,1.037,.913,1,Xn,Lt,"flat","glass",.703),u(n,.562,.099,.071,1.17,.203,2.481,Gn),u(n,.613,.205,.207,.884,.025,1.91,"#25b9d4"),Te(3,.22,(e,t)=>u(n,.632+e,.221,.11+t*.177,.168,.009,.026,Xn)),Ka(n,-.874,0,.862,.455,dt);for(let e of W)u(n,-.833+.179*e,.137,.781,.177,.082,.526,N);He(n,1.24,0,-1.077,1,2)},ra);Un("riad","\u6A59\u82B1\u5EAD\u90B8",3,3,n=>{Ie(n,0,-.77,2.327,1.081,2,ii,fe,"flat","arch");for(let e of W)Dn(n,e*.889,0,.216,.403,.948,Ke,N,7),Ki(n,e*.889,.95,.216,.449,Be),He(n,e*.999,0,1,.854,2);ae(n,0,.003,.712,.41,.149,N,8),ae(n,0,.145,.712,.343,.011,Sn,8),ae(n,0,.145,.712,.066,.17,Ke),Se(n,0,.361,.712,.087,ni),qi(n,0,.566,-.208,.776,Be)},Gn);Un("trulli","\u77F3\u5E3D\u5C0F\u9662",3,2,n=>{Te(3,.823,(e,t)=>{let i=t===1?.533:.412,r=t===1?.936:.614,a=t===1?-.214:.023;Dn(n,e,0,a,i,r,N,Ke,6);for(let s=0;s<5;s++)k(n,e,r+(s+.5)*.157,a,(i+.06)*(.8-.2*s),(i+.06)*(1-.2*s)+.019,.165,s%2?ge:lt,14);Se(n,e,r+.813,a,.078,N),t===1&&Je(n,0,0,a+i+.063,.424,.62,0,Lt)}),Fi(n,0,.907,.405,4),An(n,3,2,2)});Un("hacienda","\u7EA2\u74E6\u62F1\u5ECA\u5B85",3,2,n=>{Ie(n,.31,-.31,1.748,.912,1,"#ffdc86",dt,"hip","shutter"),Ie(n,-.921,-.113,.719,1.24,2,N,Ii,"hip","arch"),Te(5,.426,e=>ae(n,e+.31,0,.472,.036,.534,N,10)),Zi(n,.31,.559,.352,1.853,.385,.177,Ii),il(n,-.921,.648,.517,.717,ge,!0),An(n,3,2,1)},Ui);Un("deco","\u7FE1\u7FE0\u6469\u767B\u697C",2,2,n=>{for(let[e,t,i,r]of[[1.517,1.21,0,2],[1.21,1.014,1.21,2],[.86,.815,2.42,1]]){Ie(n,0,-.094,e,t,r,jn,Lt,"flat","glass",i,i===0,.571);for(let a of W)u(n,a*(e/2-.111),i+.56*r/2,-.09+t/2,.078,.62*r,.108,N)}for(let e=-2;e<=2;e++)u(n,e*.129,3.097,-.155,.11,.63-.15*Math.abs(e),.454,e%2?Lt:ue);qi(n,0,.522,.511,.769,Lt),An(n,2,2,1)},Dr);Un("helix","\u98CE\u65CB\u516C\u5BD3",3,3,n=>{for(let e=0;e<8;e++){let t=V(n,0,e*.459,-.031,.191*e);u(t,0,.218,0,1.49,.451,1.127,Kn),u(t,0,.438,0,1.779,.075,1.451,e%3===1?jn:Xn);for(let i of W)Te(7,.232,r=>u(t,r,.225,.564*i,.024,.399,.021,ge)),Te(4,.308,r=>u(t,.746*i,.225,r,.021,.399,.025,N)),u(t,i*.716,.202,i*.495,.074,.41,.151,N)}Je(n,0,0,.575,.444,.429,0,Be),ae(n,0,3.69,0,.392,.292,Lt),ae(n,0,3.94,0,.442,.068,Xn);for(let e of W)He(n,e*1.181,0,.871,1.061,2);An(n,3,3,1)},Gn);Un("skywalk","\u4E91\u7AEF\u8FDE\u5ECA\u5B85",3,2,n=>{for(let e of W){Ie(n,e*.849,-.106,.811,1.2,e>0?5:4,e>0?so:ii,lt,"flat","glass");for(let t=1;t<4;t++)il(n,.849*e,.62*t,.481,.746,N,t%2);He(n,e*1.271,0,.546,.622,2)}u(n,0,1.814,-.076,1,.4,.52,Kn);for(let e of[1.598,2.031])u(n,0,e,-.076,1,.08,.63,N);Te(5,.166,e=>u(n,e,1.805,.196,.026,.414,.024,N))},Ui);Un("terrace","\u6A44\u6984\u9636\u5EAD",3,3,n=>{for(let e=0;e<4;e++){let t=2.29-.339*e,i=-.041-e*.19,r=2.06-e*.386;Ie(n,-.061*e,i,t,r,1,e%2?N:Ke,Lt,"flat","glass",e*.687,!e),e&&Te(6,.234,(a,s)=>St(n,a-.077*e,.685*e+.014,i+r/2+.176,.116,s%2?In:"#30a364")),e===3&&Ka(n,-.07,2.755,-.581,.343,ue)}An(n,3,3,2)});Un("capsule","\u79EF\u6728\u80F6\u56CA\u697C",2,2,n=>{u(n,0,1.431,0,.831,2.862,.862,lt);for(let e=0;e<5;e++)for(let t=0;t<4;t++){let i=V(n,0,e*.55,0,t*ot),r=e%2?.141:-.141;u(i,r,.256,.541,.623,.503,.655,[N,ii,mt,jn][(t+e)%4]),lo(i,r,.257,.88,.17,ge)}Je(n,0,0,.89,.319,.469,0,fe),ae(n,0,2.856,0,.394,.157,ge),Se(n,0,3.119,0,.15,ni)},Dr);Un("acorn","\u6A61\u679C\u7CBE\u7075\u5C4B",2,2,n=>{H(n,0,.561,-.134,.681,.617,.671,Ke,1),ae(n,0,0,-.134,.568,.57,Ke,14),u(n,0,.295,.425,.376,.589,.191,Ke),k(n,0,1.072,-.134,.537,.817,.428,Tt,16),H(n,0,1.237,-.134,.603,.259,.608,ri),ee(n,0,1.357,-.134,.116,1.681,-.134,.105,Xe),H(n,-.126,1.578,-.134,.224,.066,.112,In).rotation.z=-.316,ft(14,.732,(e,t,i,r)=>Se(n,e,.936,t-.134,.091,r%2?ri:Xe));for(let e of W)lo(n,.399*e,.641,.416,.115,Xe);Je(n,0,.002,.507,.328,.54,0,Be),Fi(n,0,.919),An(n,2,2,2)});Un("treeloft","\u6995\u6811\u4E0A\u7684\u5BB6",3,3,n=>{k(n,0,.858,-.25,.199,.344,1.764,Xe,9);for(let e of W)ee(n,0,.428,-.25,.676*e,1.249,-.092,.155,Tt),H(n,.697*e,1.725,-.659,.649,.698,.638,Lt),H(n,.678*e,2.087,-.564,.554,.487,.594,In),H(n,.527*e,2.336,-.447,.373,.326,.357,"#94c942");u(n,0,1.131,.09,1.98,.123,1.434,ri),Ie(n,0,-.044,1.268,1.108,1,Ke,fe,"gable","timber",1.19);for(let e of W)si(n,e*.609,1.189,.76,.681,N),ee(n,e*.167,.04,1.24,e*.167,1.143,.784,.039,Tt);for(let e=0;e<8;e++)u(n,0,.126+e*.14,1.2-e*.057,.363,.037,.056,Ke);An(n,3,3,2)});Un("honey","\u8702\u5DE2\u522B\u9986",2,2,n=>{for(let t=0;t<7;t++){let i=.734-.033*(t-2.1)**2;k(n,0,.106+t*.194,-.067,i-.034,i,.201,t%2?ue:mt,12)}for(let t of W)lo(n,.385*t,.733,.508,.14,Xe),Er(n,.669*t,0,.615);Je(n,0,0,.659,.359,.554,0,fe);let e=Mt(V(n,0,1.298,-.01),"y",1.51);H(e,.742,0,0,.082,.076,.146,ue),H(e,.742,0,.007,.084,.077,.049,Xe);for(let t of W)H(e,.742+t*.084,.066,0,.098,.028,.066,N)});Un("catloft","\u732B\u54AA\u9601\u697C",2,2,n=>{Ie(n,0,-.173,1.41,1.156,2,"#ffdaa7",qa,"gable","shutter");for(let e of W)k(n,.486*e,1.603,-.063,.01,.237,.578,qa,4),lo(n,.368*e,1.047,.463,.117,ge);il(n,0,.603,.419,1.243,N,!0),Vu(n,0,.656,.526,1.14),Fi(n,0,.917,.431,4),An(n,2,2,1)});Un("shoe","\u5C0F\u77EE\u4EBA\u9774\u5C4B",3,2,n=>{H(n,.301,.395,.003,.972,.423,.651,fe,1),u(n,.186,.106,0,2.206,.194,1.241,Xe),Dn(n,-.531,.104,0,.608,1.261,dt,Ke,7),ae(n,-.531,1.326,0,.708,.214,mt),Za(n,-.531,1.493,0,.802,.803,Lt);for(let e=0;e<3;e++)u(n,.125,.776+e*.17,0,.151,.057,.823,N);Je(n,-.529,0,.683,.419,.627,0,Lt),lo(n,.738,.442,.578,.13,N),An(n,3,2,2)});Un("windchime","\u98CE\u94C3\u5C0F\u5C4B",2,2,n=>{u(n,0,.39,-.13,1.44,.78,1.16,ii),Xr(n,0,.78,-.13,1.62,1.23,.68,Be,N),lo(n,0,1.02,.49,.146,Tt),Nu(n,.46,.95,-.38),u(n,0,.046,.62,1.58,.092,.36,Tt),Je(n,0,.092,.45,.31,.54,0,Xe);for(let e of W){pt(n,e*.47,.42,.45,.32,.36),pt(n,e*.72,.42,-.16,.45,.36,e*ot),Er(n,e*.77,0,.82,.115,Kt),u(n,e*.65,.72,.57,.03,.03,.28,Xe);let t=Tn(V(n,e*.65,.72,.7),"sway",2.6,.24,e);k(t,0,-.07,0,.035,.078,.115,ue,10),Se(t,0,-.14,0,.027,dt),u(t,0,-.225,0,.046,.15,.014,Be)}});var kp=[],Fn=(n,e,t,i,r,a=Gn)=>oo(kp,n,e,t,i,a,r);function Wr(n,e,t,i,r,a,s,o=0,l="flat",c=!0){let d=t+r/2,h=.784;u(n,e,h/2,t,i,h,r,a),u(n,e,.088,t,i+.059,.176,r+.048,s);for(let p of W){let x=e+p*i*.309;pt(n,x,.415,d,i*.293,.43,0,N,Kn,!1),u(n,x,.187,d+.064,i*.309,.055,.154,s),Te(3,i*.071,(b,y)=>u(n,x+b,.263,d+.064,i*.053,.087+y*.03,.062,[ue,fe,jn][y])),Te(Math.max(1,Math.floor(r/.444)),.425,b=>aa(n,e+p*i/2,.181,t+b,.293,.43,N,Kn,p*ot)),u(n,e+p*(i/2-.027),.387,d,.077,.773,.085,s)}return Je(n,e,0,d,.373,.635,0,s),c&&qi(n,e,.667,d,i*.976,s,.244,11),u(n,e,.717,t,i+.066,.097,r+.064,N),o?Ie(n,e,t,i,r,o,a,s,l,"arch",h,!1):(Zi(n,e,h,t,i,r,.401,s,l),h)}function ih(n,e,t,i,r,a,s=ue){u(n,e,t,i,r,.252,.081,s),u(n,e,t,i+.039,r-.049,.189,.036,a),Te(5,r*.144,(o,l)=>u(n,e+o,t,i+.061,r*.076,.082+.039*(l%2),.015,N));for(let o of W)Se(n,e+o*(r*.5-.054),t,i+.059,.025,mt)}function wc(n,e,t,i=fe){ae(n,e,0,t,.039,.197,ge),ae(n,e,.17,t,.097,.061,i)}function t4(n,e,t,i,r){u(n,e,.207,t,i,.375,.538,Tt),u(n,e,.41,t,i+.067,.059,.617,Ke);for(let a of W)u(n,e+a*i*.451,.511,t,.047,1,.057,Xe);Xr(n,e,.91,t,i+.038,.611,.299,r,N),qi(n,e,.878,t+.224,i,r,.222,7),Te(4,i*.227,(a,s)=>{u(n,e+a,.473,t+.134,i*.202,.066,.262,ri);for(let o of W)Se(n,e+a+.033*o,.543,t+.136+.043*o,.062,[fe,ue,In,Kt][s])})}function T_(n,e,t,i,r,a){let s=V(n,e,t,i);return s.scale.setScalar(r),k(s,0,.432,0,.979,.492,.858,a,20),ae(s,0,.813,0,1,.112,N),ae(s,0,.925,0,.862,.023,ri),s}Fn("ramen","\u62DB\u798F\u62C9\u9762\u9986",2,2,n=>{Wr(n,0,-.194,1.491,1.118,Ke,Xe,0,"east",!1),Te(5,.235,(t,i)=>u(n,t,.577,.47,.227,.229,.036,i===2?N:fe));for(let t of W)H(n,.68*t,.445,.544,.084,.134,.081,fe),wc(n,.639*t,.8),ee(n,.137*t,1.452,-.1,.302*t,1.997,-.191,.031,Xe);let e=T_(n,0,1.236,-.14,.407,fe);Te(4,.314,(t,i)=>Se(e,t,.97,.348,.152,[In,mt,ii,N][i]))},ra);Fn("boba","\u73CD\u73E0\u5976\u8336\u94FA",2,2,n=>{Dn(n,0,0,-.056,.693,.73,ii,N,9),k(n,0,1.118,-.056,.759,.667,.81,"#e69a5b",24),ae(n,0,1.484,-.056,.802,.122,N),Ki(n,0,1.556,-.056,.664,Kt,.462),ee(n,.038,1.792,-.086,.29,2.244,-.199,.123,fe),ft(15,.687,(e,t,i,r)=>Se(n,e,.892+.165*(r%2),t-.056,.096,Xe)),Je(n,0,0,.679,.401,.577,0,Be),An(n,2,2,1)});Fn("sushi","\u9CA4\u9C7C\u5BFF\u53F8\u5C4B",3,2,n=>{Wr(n,-.313,-.207,1.728,1.203,N,ge,1,"east",!1),Te(6,.239,t=>u(n,t-.309,.625,.492,.22,.204,.05,tn)),t4(n,.876,-.122,.733,dt);for(let t of W)H(n,-.313+t*.778,.532,.514,.078,.14,.078,dt);let e=Tn(V(n,-.322,1.438,.638),"sway",1.7,.106);H(e,0,0,0,.366,.167,.081,dt),k(e,-.37,0,0,.031,.154,.211,fe,4,0,-ot),Se(e,.206,.031,.072,.028,ge);for(let t of[-1,0,1])u(e,-.052+t*.115,0,.078,.031,.217,.019,N,0,0,-.31)},Ui);Fn("tapas","\u756A\u8304\u5C0F\u9152\u9986",3,2,n=>{Wr(n,.344,-.254,1.591,1.17,ii,fe,1,"mansard"),il(n,.349,.804,.336,1.409,Lt,!0),Ka(n,-.828,0,-.054,.55,dt),ae(n,-.828,.249,-.054,.292,.06,N);for(let e of W)wc(n,-.824+e*.318,.158,Be),Er(n,1.247*e,0,.735);ih(n,.305,.756,.452,.711,Xe)},Ui);Fn("diner","\u6D41\u661F\u9910\u8F66\u7AD9",3,2,n=>{let e=V(n,-.254,.174,-.107);u(e,0,.446,0,1.954,.847,1.012,dt),u(e,0,.68,0,1.99,.344,1.051,N),u(e,0,.887,0,2.061,.12,1.105,Be),u(e,0,.924,0,1.953,.109,.979,Xn),pt(e,-.27,.565,.543,1.177,.389,0,ge),u(e,-.279,.34,.644,1.216,.057,.25,N),Je(e,.647,.027,.541,.361,.734,0,fe),qi(e,-.254,.82,.535,1.33,Be);for(let t of W){pt(e,t*1.004,.688,0,.754,.242,t*ot);for(let i of W)Yt(e,t*.677,0,i*.489,.152,ge,.141),Yt(e,t*.677,0,i*.568,.075,N)}ae(n,1.037,0,-.259,.043,1.34,Be),hr(n,1.037,1.412,-.259,.356,ue);for(let t of W)wc(n,.907+t*.216,.428,Be);ae(n,.91,0,.453,.031,.296,ge),ae(n,.91,.284,.453,.156,.061,dt),ji(n,-.968,1.108,-.219)});Fn("glaze","\u7CD6\u73AF\u751C\u751C\u5708",2,2,n=>{Wr(n,0,-.201,1.426,1.14,jn,Kt);let e=Mt(V(n,0,1.405,-.15),"y",.673);Fe(e,0,0,0,.387,.184,ri,28);for(let t of W)Fe(e,0,0,.062*t,.39,.157,Kt,28),ft(15,.408,(i,r,a,s)=>u(e,i,r,t*.219,.079,.027,.02,[mt,N,ni][s%3],0,0,a*1.41));An(n,2,2,1)});Fn("macaron","\u9A6C\u5361\u9F99\u6C99\u9F99",2,2,n=>{Dn(n,0,0,-.113,.733,.747,Kt,N,9);for(let e=0;e<3;e++){let t=.741+e*.306,i=.76-.119*e;for(let r of[0,.19])ae(n,0,t+r,-.113,i,.121,[jn,mt,Kt][e]);ae(n,0,t+.115,-.113,i*.951,.085,N)}for(let e of W)Se(n,.085*e,1.767,-.113,.12,fe);qi(n,0,.625,.639,.715,fe,.215,7),Je(n,0,0,.643,.337,.522,0,fe),An(n,2,2,1)});Fn("cacao","\u53EF\u53EF\u5236\u7CD6\u5382",3,2,n=>{Ie(n,-.277,-.215,1.942,1.121,1,Ii,Xe,"mansard","arch"),u(n,-.289,.973,-.292,1.59,.092,.704,Xe);for(let e of W)Te(5,.288,t=>et(n,t-.293,1.013,-.277+e*.162,.26,.101,.283,Tt,.198,.201));Dn(n,.962,0,-.151,.343,1.286,Ke,Xe,6),Ki(n,.962,1.297,-.151,.382,ri);for(let e=0;e<2;e++)ae(n,-1.029+e*.286,.651,-.495,.102,.807+e*.339,Tt),ae(n,-1.029+e*.286,1.421+e*.339,-.495,.136,.093,Ke);ih(n,-.231,.683,.435,.911,Xe),An(n,3,2,1)},Ui);Fn("crepe","\u8702\u7CD6\u53EF\u4E3D\u997C",2,2,n=>{Wr(n,0,-.191,1.347,1.147,mt,dt,0,"gable");let e=V(n,0,1.318,.373,0,0,-.28);k(e,0,0,0,.266,.022,.724,ri,10),k(e,0,.165,0,.232,.142,.249,mt,10),Te(4,.103,(t,i)=>Se(e,t,.35,0,.108,i%2?fe:N)),Er(n,.743,0,.664),wc(n,-.659,.741)});Fn("melon","\u897F\u74DC\u51B0\u996E\u4EAD",2,2,n=>{Dn(n,0,0,0,.582,.628,jn,Lt,8),Ki(n,0,.618,0,.755,In,.828),ft(10,.471,(t,i,r)=>ee(n,t*.33,1.301,i*.33,t*1.528,.81,i*1.528,.038,Lt));let e=V(n,0,.964,.673,0,0,Ln);Yt(e,0,0,0,.346,Lt),Yt(e,0,0,.027,.317,N),Yt(e,0,0,.051,.287,fe),ft(8,.193,(t,i)=>Se(e,t,i,.079,.016,ge)),Je(n,0,0,.638,.319,.554,0,Be);for(let t of W)wc(n,t*.569,.711,Be)},ra);Fn("cuckoo","\u5E03\u8C37\u949F\u8868\u5E97",2,2,n=>{Wr(n,0,-.203,1.346,1.076,Ke,Xe,1,"gable"),Yt(n,0,1.206,.401,.281,N,.1),Fe(n,0,1.206,.46,.275,.031,ue),ft(12,.215,(t,i)=>Se(n,t,1.206+i,.464,.017,Xe));for(let t of[0,1]){let i=Mt(V(n,0,1.207,.486+t*.018),"z",t?-.77:-.064);u(i,0,.07-t*-.026,0,.024,.139+t*.056,.019,ge)}let e=Tn(V(n,0,1.011,.636),"sway",3.5,.389);u(e,0,-.218,0,.025,.436,.025,ue),Yt(e,0,-.441,0,.083,ue),An(n,2,2,1)});Fn("pottery","\u9676\u571F\u7A91\u574A",3,2,n=>{Ie(n,-.601,-.187,1.326,1.153,1,Ke,Be,"gable","timber"),k(n,.629,.459,-.201,.319,.604,.917,Ii,14);for(let e=0;e<5;e++)ae(n,.629,.136+e*.152,-.201,.585-e*.046,.034,Tt,14);ae(n,.629,.896,-.201,.169,.403,Ii),ae(n,.629,1.288,-.201,.214,.064,Xe),aa(n,.629,.055,.346,.432,.479,Ke,ge),u(n,-.301,.24,.64,1.346,.065,.301,Tt);for(let e of W)u(n,-.301+e*.574,.134,.641,.06,.268,.194,Xe);Te(5,.243,(e,t)=>{let i=[fe,Be,Ke,At,N][t];H(n,e-.304,.369,.64,.091,.101,.091,i),ae(n,e-.304,.432,.64,.058,.063+t*.012,i)})},Ui);Fn("perfume","\u9E22\u5C3E\u9999\u6C34\u5C4B",2,2,n=>{Wr(n,0,-.174,1.396,1.117,so,qa,0,"flat");let e=V(n,0,.875,-.119);H(e,0,.337,0,.493,.426,.343,Kt,1),u(e,0,.348,.327,.393,.276,.042,N),hr(e,0,.355,.371,.114,ue),ae(e,0,.716,0,.115,.177,ue),k(e,0,.952,0,.147,.223,.157,Sn,8),k(e,0,1.081,0,.081,.146,.104,ni,8);for(let t of W)He(n,t*.694,0,.64,.811,2)});Fn("camera","\u94F6\u76D0\u7167\u76F8\u9986",3,2,n=>{Wr(n,0,-.196,2.354,1.173,N,ge,0,"flat",!1),u(n,0,1.135,-.195,1.778,.597,.831,ge),u(n,0,1.442,-.195,1.797,.079,.846,lt),et(n,0,1.484,-.191,.62,.17,.614,ge,.417,.534);for(let e=0;e<4;e++)Yt(n,0,1.192,.307+e*.119,.392-e*.044,[lt,ge,ue,tn][e],.128);Yt(n,0,1.192,.739,.178,ge),Se(n,.071,1.253,.774,.045,ni),u(n,.608,1.266,.246,.284,.162,.032,"#fff193"),ae(n,-.644,1.481,-.192,.107,.067,fe),An(n,3,2,1)},Dr);Fn("looms","\u5F69\u7EBF\u7EC7\u574A",2,2,n=>{Wr(n,0,-.179,1.467,1.146,ii,Be,0,"flat"),Te(3,.439,(e,t)=>{let i=t===1?.781:.526;for(let r of[.879,.879+i])ae(n,e,r,-.116,.217,.066,Tt);for(let r=0;r<7;r++)ae(n,e,.928+r*i/7,-.116,.176+r%2*.014,i/7,[Kt,mt,Sn][t])}),Fi(n,0,.921,.523),An(n,2,2,1)});Fn("musicbox","\u516B\u97F3\u76D2\u7434\u884C",3,2,n=>{Ie(n,0,-.191,2.322,1.166,2,N,ge,"flat","glass"),Te(15,.149,(t,i)=>{u(n,t,.671,.567,.144,.076,.348,N),i%7!==2&&i%7!==6&&i<14&&u(n,t+.073,.733,.522,.079,.064,.25,ge)});let e=Mt(V(n,0,1.309,-.166),"y",.887);ae(e,0,0,0,.541,.104,fe);for(let t of W)u(e,t*.197,.454,0,.045,.679,.047,ge),H(e,t*.197-.083,.187,0,.125,.077,.066,ge);u(e,0,.782,0,.438,.122,.061,ge,0,0,.12);for(let t of W)Vi(n,1.268*t,0,.753,.743)});Fn("barber","\u7EC5\u58EB\u7406\u53D1\u5385",2,2,n=>{Wr(n,0,-.187,1.429,1.168,jn,tn,1,"mansard",!1);for(let e of W){let t=.579*e,i=Mt(V(n,t,.283,.567),"y",e*2.1);ae(i,0,0,0,.077,.537,N,16);for(let r=0;r<21;r++){let a=r*.49;u(i,.075*Nt(a),r*.025,.075*Gt(a),.076,.036,.014,r<10?dt:At,a)}for(let r of[.257,.823])ae(n,t,r,.567,.099,.062,ue)}ih(n,0,.771,.479,.765,fe)});Fn("pet","\u5C0F\u722A\u5BA0\u7269\u5C4B",2,2,n=>{Wr(n,0,-.204,1.445,1.148,mt,dt);let e=V(n,0,.902,-.126);e.scale.setScalar(2.7),Vu(e,0,0,0);for(let t of W)Er(n,.723*t,0,.721)},ai);Fn("kite","\u98CE\u7B5D\u6742\u8D27\u94FA",2,2,n=>{Wr(n,0,-.19,1.422,1.101,ii,Be,0,"east"),ee(n,0,.636,-.3,.28,1.937,-.224,.026,Tt);let e=Tn(V(n,.28,1.901,-.224),"sway",1.74,.27);u(e,0,0,0,.546,.546,.056,ue,0,0,Ln/4);for(let t of W)u(e,t*.159,0,.035,.164,.164,.022,fe,0,0,Ln/4),u(e,0,t*.159,.035,.164,.164,.022,tn,0,0,Ln/4);for(let t=0;t<5;t++)u(e,.066*Nt(t),-.431-.094*t,0,.079,.152,.047,t%2?Kt:Sn,0,0,.509*Gt(t));An(n,2,2,2)},ai);Fn("lanes","\u9713\u8679\u4FDD\u9F84\u9986",3,2,n=>{Wr(n,0,-.231,2.395,1.059,so,qa,0,"flat",!1),Te(4,.302,(e,t)=>{let i=V(n,e-.25,.889,-.276);i.rotation.z=(t-1.5)*.158,H(i,0,.24,0,.146,.273,.146,N),ae(i,0,.403,0,.072,.174,fe),Se(i,0,.629,0,.105,N)}),Se(n,.68,1.192,.023,.36,tn);for(let e of[-1,0,1])Se(n,.69+e*.086,1.316+(e===0?.074:0),.346,.039,ge);Te(9,.247,(e,t)=>Se(n,e,.823,.456,.051,t%2?ni:"#fff193"))},Dr);Fn("spice","\u9999\u6599\u62F1\u5ECA\u5E02\u96C6",4,2,n=>{Te(3,1.163,(e,t)=>{t4(n,e,.186,1.069,[fe,tn,ue][t]),Dn(n,e,0,-.524,.376,.913,ii,Ke,6),Ki(n,e,.923,-.524,.417,[Be,dt,Be][t])});for(let e of W)Vi(n,e*1.771,0,.726,1)},Ui);Fn("boatshop","\u767D\u5E06\u8239\u575E",3,3,n=>{Ie(n,-.672,-.492,1.219,1.651,1,fe,tn,"gable","timber",0,!0,.889),u(n,.601,.026,0,1.274,.057,2.784,Sn);let e=Tn(V(n,.615,.165,.036),"float",1.948,.046);et(e,0,0,0,.534,.234,1.284,N,.719,1.74),u(e,0,.242,0,.675,.039,1.568,ri),ae(e,0,.225,-.021,.025,1.555,Xe);let t=V(e,0,.296,.147,-.8);et(t,.148,0,0,.596,1.381,.045,Xn,.018,.044),et(t,-.212,.021,0,.227,.854,.05,mt,.019,.047),ji(e,0,1.591,-.021,dt);for(let i of W)for(let r of[-1,0,1])ae(n,.61+i*.574,0,r*1.091,.068,.432,Xe);Fe(n,-.668,.514,.838,.215,.06,fe),u(n,-.668,.232,.646,.547,.457,.373,N),Vi(n,-1.176,0,1.102);for(let i=0;i<5;i++)u(n,-.632,.012,1.041+.094*i,1.374,.016,.017,Tt)},ra);Fn("bloom","\u8774\u8776\u5170\u82B1\u623F",3,3,n=>{for(let t of W){let i=V(n,t*.57,0,-.283);Ie(i,0,0,1.1,1.86,1,jn,Be,"open","glass"),Xr(i,0,.609,0,1.09,1.86,.534,Sn,N),Te(4,.425,r=>{for(let a of W)ee(i,a*.59,.622,r,0,1.212,r,.038,N)}),Te(4,.249,r=>Er(n,t*.679+r,0,.983,.109,t===1?Kt:so))}let e=Mt(V(n,0,1.412,0),"y",1.016);for(let t of W)for(let i of W)H(e,1.09+t*.081,i*.072,.044,.081,.091,.022,i===1?Kt:mt).rotation.z=-t*i*.544},ai);Fn("camp","\u8424\u706B\u9732\u8425\u5730",3,3,n=>{let e=(t,i,r,a)=>{k(n,t,.597,i,.05,r,1.213,a,12),k(n,t,.309,i,r*.592,r*1.02,.605,N,12),en(n,t,.009,i+r*.656,.527,.641,r*.71,Xe);for(let s of W)ee(n,t+s*.281,.003,i+r*1.022,t,.687,i+r*.714,.04,Tt);ji(n,t,1.131,i,a)};e(-.456,-.529,.723,dt),e(.769,.219,.543,Be),He(n,-1.123,0,.282,.971,1),He(n,.913,0,-.892,1.084,1),ft(9,.201,(t,i)=>Se(n,t-.472,.059,i+.763,.069,lt));for(let t=0;t<3;t++){let i=Tn(V(n,-.548+.079*t,.184,.765),"float",5,.034,t*1.8);k(i,0,0,0,.004,.074,.222+t%2*.158,t%2?mt:dt,6)}Vi(n,1.145,0,1.051,.638)},ai);Fn("bathhotel","\u6A31\u6C64\u65C5\u820D",4,3,n=>{Ie(n,0,-.612,3.141,1.064,2,N,Lt,"east","timber");for(let e of W)Ie(n,e*1.152,.415,.97,1.062,1,ii,ge,"east","timber"),He(n,e*1.549,0,1.136,.604,3),H(n,.413*e,.441,.066,.084,.141,.084,fe);ae(n,0,.001,.813,.52,.151,lt),ae(n,0,.152,.813,.446,.009,"#38d8df");for(let e of W){let t=Tn(V(n,e*.155,.343,.831),"float",1.515,.09,e);H(t,0,0,0,.107,.058,.074,N),Se(t,.055,.14,0,.048,Xn)}ih(n,0,.732,.022,.791,Xe)},ra);Fn("lemonsoda","\u67E0\u6AAC\u6C7D\u6C34\u94FA",2,2,n=>{u(n,0,.42,-.12,1.5,.84,1.14,jn),u(n,0,.84,-.12,1.68,.105,1.32,Be),Je(n,-.46,0,.45,.32,.61,0,Be),pt(n,.21,.46,.45,.77,.38),u(n,.21,.268,.55,.89,.06,.24,Tt);for(let e of W)pt(n,e*.75,.43,-.12,.65,.42,e*ot);qi(n,0,.775,.46,1.56,mt,.32);for(let e=0;e<3;e++)k(n,.05+e*.16,.37,.61,.052,.038,.14,[dt,mt,Sn][e],10);k(n,0,1.2,-.12,.31,.23,.62,Sn,24),ae(n,0,1.48,-.12,.34,.075,N),u(n,.14,1.69,-.12,.063,.42,.063,dt,0,0,-.35),Yt(n,0,1.23,.17,.225,N),Yt(n,0,1.23,.2,.196,mt);for(let e=0;e<3;e++)u(n,0,1.23,.226,.387,.014,.012,N,0,0,e*Ln/3);for(let e of W)Se(Tn(V(n,e*.46,1.27,.04),"float",2,.14,e),0,0,0,.086,ni);Er(n,.75,0,.78)});var Hp=[],Bn=(n,e,t,i,r,a=Dr)=>oo(Hp,n,e,t,i,a,r);function rh(n,e,t,i,r=N){ae(n,e,0,t,.108,.091,lt),ae(n,e,.058,t,.061,i,r),ae(n,e,i-.079,t,.097,.118,Ke)}function Np(n,e,t){for(let i of W)Vi(n,i*(e/2-.19),0,t/2-.18,.85)}function Vp(n,e,t,i,r,a,s,o=N,l=.46){let c=V(n,e,t,i);for(let d=0;d<12;d++){let h=Ln*d/12,p=Ln*(d+1)/12;ee(c,r*.5*Gt(h),l*Nt(h),0,r*.5*Gt(p),l*Nt(p),0,.046,s,a);for(let x of W)ee(c,r*.5*Gt(h),l*Nt(h),x*a/2,r*.5*Gt(p),l*Nt(p),x*a/2,.062,o)}for(let d of W)k(c,0,0,d*(a/2-.029),r/2,r/2,.027,Kn,24,ot).scale.z=l}function n4(n,e,t,i,r,a=N){k(n,e,i/2,t,.057,.118,i,N),u(n,e,i,t,.199,.181,.367,a);let s=Mt(V(n,e,i,t+.22),"z",1.5);ft(3,0,(o,l,c)=>{let d=V(s,0,0,0,0,0,c);et(d,0,.043,0,.13,r-.041,.046,a,.042,.032),u(d,0,r-.074,0,.062,.115,.044,dt)}),Se(s,0,0,.037,.103,fe)}function Op(n,e,t,i,r,a){for(let s of[0,ot])u(n,e,t,i,r,r*.31,.045,a,0,0,s)}Bn("cable","\u677E\u5CF0\u7F06\u8F66\u7AD9",3,3,n=>{Ie(n,0,-.727,2.142,1.007,2,Tt,Lt,"gable","timber");let e=V(n,.079,0,.943);for(let t of W)u(e,t*.608,.806,0,.107,1.589,.121,fe);u(e,0,1.601,0,1.734,.087,.134,fe);for(let t of W){ee(n,t*.361,1.469,-.401,t*.361,1.646,1.238,.029,ge);let i=Tn(V(n,t*.361,1.568,.456+t*.237),"sway",1.812,.09,t);u(i,0,-.146,0,.038,.341,.046,ge),u(i,0,-.531,0,.5,.443,.509,t>0?dt:mt),u(i,0,-.457,0,.514,.221,.521,Kn);for(let r of W)u(i,r*.165,-.457,.263,.03,.241,.034,N);u(i,0,-.318,0,.568,.057,.57,N)}for(let t of W)He(n,t*1.152,0,.09,.987,1)},ai);Bn("airport","\u6D77\u5C9B\u822A\u7AD9\u697C",4,3,n=>{Ie(n,.398,-.587,2.547,1.123,1,N,At,"flat","glass",0,!0,.848),Vp(n,.39,.913,-.576,2.608,1.235,tn,N,.362),k(n,-1.353,1.046,-.55,.221,.339,2.087,Ke,10);for(let t of[1.696,2.264])ae(n,-1.353,t,-.55,.499,.102,N,10);k(n,-1.353,2.023,-.55,.476,.373,.452,Kn,10),ae(n,-1.353,2.366,-.55,.272,.087,At),ji(n,-1.353,2.441,-.55);let e=V(n,.04,.263,.717,.169);H(e,0,0,0,1.064,.149,.138,N,1),u(e,0,-.019,0,.347,.049,1.021,At),u(e,-.714,.057,0,.203,.041,.532,fe),H(e,.794,.068,0,.187,.057,.096,ge),u(e,-.789,.124,0,.231,.313,.06,dt,0,0,.37);for(let t of W)k(e,.043,-.088,.341*t,.096,.09,.261,ge,12,0,ot),Te(7,.136,i=>Se(e,i,.058,.127*t,.032,lt)),Yt(e,-.38,-.146,t*.129,.083,ge);Np(n,4,3)});Bn("tram","\u6D77\u68E0\u7535\u8F66\u5E93",4,2,n=>{Ie(n,-.792,-.138,1.667,1.284,1,Ii,lt,"open","arch",0,!0,.836),Vp(n,-.792,.827,-.138,1.831,1.437,Be);for(let t of W)u(n,.886,.029,t*.215,.035,.058,2.072,ge,ot);let e=V(n,.744,.156,.025);u(e,0,.282,0,1.918,.471,.625,Be),u(e,0,.537,0,1.905,.377,.617,mt),u(e,0,.756,0,1.996,.082,.725,N);for(let t of W){Te(6,.296,i=>pt(e,i,.531,t*.309,.259,.261,t>0?0:Ln,Xe,Kn,!1)),pt(e,t*.951,.556,0,.469,.261,t*ot,Xe),Yt(e,.713*t,.014,.245,.127,ge,.203);for(let i of W)ee(e,0,.79,0,i*.259,1.006,0,.027,ge)}u(e,0,1.012,0,.602,.036,.067,ge)});Bn("metro","\u5730\u94C1\u82B1\u56ED\u7AD9",3,2,n=>{for(let e of W)Te(3,.517,t=>rh(n,.764*e,t,.824,Lt)),si(n,.757*e,.037,0,1.549,Lt,ot,.333);Vp(n,0,.83,-.076,1.746,1.464,Sn,N,.46),u(n,0,.027,-.07,1.345,.047,1.168,ge),Te(5,.128,(e,t)=>u(n,0,.096-.013*t,e+.454,1.143,.104,.111,lt)),Yt(n,0,1.104,.705,.227,At);for(let e of W)u(n,e*.074,1.104,.746,.054,.239,.049,N),ee(n,e*.076,1.219,.746,0,1.084,.746,.043,N),He(n,e*1.152,0,-.453,1.012,2),Vi(n,e*1.149,0,.672)},Gn);Bn("charge","\u7535\u80FD\u8865\u7ED9\u7AD9",3,2,n=>{Ie(n,-.827,-.058,.87,1.139,1,jn,Lt,"flat","glass"),Te(3,.496,e=>{u(n,e+.526,.302,-.204,.248,.61,.235,N),u(n,e+.526,.419,-.069,.175,.177,.045,Be),Fe(n,e+.609,.271,.02,.138,.021,ge),u(n,e+.526,.027,.551,.406,.023,.531,"#68b399"),u(n,e+.526,.042,.597,.151,.009,.208,N)});for(let e of W)rh(n,.562+e*.677,-.447,.988);u(n,.493,.991,-.16,1.729,.11,1.329,Be,0,.134),Te(6,.26,e=>u(n,e+.494,1.058,-.16,.238,.032,1.151,lt,0,.134))});Bn("animal","\u5C0F\u52A8\u7269\u6551\u52A9\u7AD9",3,2,n=>{Ie(n,-.326,-.204,1.582,1.132,1,ii,dt,"gable","shutter"),u(n,.847,.241,-.155,.626,.476,.763,N),Xr(n,.847,.481,-.155,.691,.811,.354,fe),aa(n,.847,.031,.247,.324,.411,Tt,ge);let e=Tn(V(n,.847,.121,.369),"peek",1.551,.086);H(e,0,0,0,.128,.111,.11,ri);for(let t of W)H(e,.113*t,0,0,.047,.126,.066,Xe),Se(e,t*.057,.027,.094,.016,ge);Se(e,0,-.008,.115,.026,ge);for(let t of W)si(n,.889+t*.388,.028,.429,.798,N,ot);si(n,.894,.029,.837,.78,N),Yt(n,-.316,.753,.443,.209,N),Op(n,-.316,.75,.491,.302,fe),An(n,3,2,2)},ai);Bn("dentist","\u8584\u8377\u7259\u79D1",2,2,n=>{Ie(n,0,-.174,1.429,1.153,2,Xn,Be,"flat","glass");let e=V(n,0,1.542,-.176);for(let t of W)H(e,t*.119,.167,0,.237,.203,.232,N),k(e,t*.163,-.066,0,.154,.045,.336,N,9,0,t*.216);Op(n,.494,1.013,.456,.279,N),qi(n,0,.609,.429,.782,Be),An(n,2,2,1)},Gn);Bn("artschool","\u8C03\u8272\u76D8\u827A\u6821",3,3,n=>{for(let t of W)Ie(n,.754*t,-.472,.989,1.044,t>0?2:1,t>0?mt:jn,t>0?dt:Be,"gable","plain");Ie(n,0,.039,1.012,1.279,1,N,At,"flat","glass");let e=V(n,-.034,1.037,.679,0,0,.469);H(e,0,0,0,.47,.323,.093,Ke,1),ft(6,.298,(t,i,r,a)=>Yt(e,t,i*.676,.087,.063,[fe,dt,ue,Be,At,qa][a])),ee(n,.288,.791,.427,.753,1.625,.427,.065,Xe),H(n,.776,1.69,.427,.069,.135,.066,fe);for(let t of W)He(n,.982*t,0,.852,.826,3);Fi(n,0,1.373,.72,6)},ai);Bn("robots","\u661F\u706B\u5B9E\u9A8C\u5BA4",3,2,n=>{Ie(n,0,-.193,2.268,1.17,2,N,lt,"flat","glass");for(let t of W)u(n,t*.99,.642,.427,.16,1.31,.136,mt),u(n,t*.89,1.429,-.112,.452,.201,.615,At);let e=Tn(V(n,0,1.371,-.169),"sweep",1.62,.839);u(e,0,.339,0,.757,.566,.596,jn),u(e,0,.353,.292,.647,.325,.067,ge);for(let t of W)Yt(e,t*.153,.364,.339,.079,ni),u(e,t*.409,.329,0,.074,.334,.31,ue);ae(e,0,.619,0,.022,.167,lt),Se(e,0,.821,0,.063,fe),Fi(n,0,.929,.444,4)});Bn("seaschool","\u822A\u6D77\u5B66\u9662",4,3,n=>{for(let t of W)Ie(n,1.119*t,-.087,1.125,1.646,2,Ke,At,"mansard","arch"),ji(n,t*1.092,1.671,-.111),He(n,t*1.713,0,.791,.831,2);Ie(n,0,-.523,1.3,1.294,3,N,tn,"gable","arch");let e=Mt(V(n,0,1.659,.256),"z",.26);Fe(e,0,0,0,.311,.045,Tt),ft(8,.404,(t,i)=>ee(e,0,0,0,t,i,0,.041,Tt)),Yt(e,0,0,.052,.082,ue),zr(n,0,.001,.543,.977,4);for(let t of W)rh(n,.407*t,.349,.894);Zi(n,0,.876,.297,.932,.418,.219,At),Np(n,4,3)},Ui);Bn("tennis","\u9752\u67E0\u7F51\u7403\u793E",4,3,n=>{Ie(n,0,-1.004,2.443,.624,1,N,Be,"hip","plain"),u(n,0,.014,.344,3.285,.044,1.798,tn);for(let e of W){for(let t of[.61,.846])u(n,0,.043,.344+e*t,3.088,.011,.026,Xn);for(let t of[.838,1.534])u(n,t*e,.042,.344,.024,.009,1.71,Xn);u(n,e*.771,.046,.344,1.363,.013,.023,Xn),Vi(n,e*1.712,0,.847)}for(let e=0;e<5;e++)u(n,0,.071+e*.047,.344,.019,.016,1.841,e===4?N:ge);Te(15,.131,e=>u(n,0,.158,e+.344,.018,.232,.014,ge)),Se(n,.79,.074,.843,.048,mt)},ai);Bn("rinks","\u6781\u5149\u51B0\u573A",3,3,n=>{u(n,0,.068,.191,2.656,.138,2.103,At),u(n,0,.139,.191,2.519,.021,1.941,"#a1e6f5"),Fe(n,0,.154,.218,.382,.017,Xn,24,ot);for(let t of W)u(n,0,.157,.185+t*.477,2.514,.009,.031,dt),si(n,1.262*t,.156,.193,1.936,N,ot),He(n,1.081*t,.063,-.962,.743,1);Ie(n,0,-.892,1.426,.804,1,jn,At,"gable","plain");let e=Mt(V(n,0,.199,.219),"y",.88);for(let t of W)H(e,.686*t,.097,0,.084,.121,.086,ge),H(e,.686*t,.083,.062,.064,.086,.04,N),Se(e,.686*t,.219,0,.076,ge),Se(e,.686*t,.211,.078,.031,ue)},Gn);Bn("boulder","\u5F69\u5CA9\u6500\u767B\u9986",3,2,n=>{Ie(n,-.775,-.173,.899,1.146,1,mt,Be,"flat","glass");for(let e=0;e<4;e++){let t=.49+(e-1.5)*.386,i=[1.22,1.791,1.624,1.051][e],r=V(n,t,0,.154,0,-.242);u(r,0,i/2,-.164,.379,i,.355,[ge,lt,tn,Be][e]);for(let a=0;a<i/.163;a++)H(r,.112*Nt(6*e+a*2.37),.083+a*.156,.043,.059,.041,.048,[mt,dt,N,Kt][(e+a)%4]);ji(r,0,i,-.142)}u(n,.49,.048,.631,1.604,.096,.559,dt)},ai);Bn("dive","\u84DD\u9CB8\u8DF3\u6C34\u9986",3,3,n=>{Ie(n,0,-.943,2.321,.711,1,N,Sn,"flat","glass"),u(n,0,.072,.407,2.624,.149,1.819,Xn),u(n,0,.149,.406,2.394,.022,1.604,"#25b9d4");for(let e of W)u(n,.031,.163,.389+e*.341,2.289,.012,.026,N),u(n,-.878,.736,.374+e*.269,.09,1.436,.082,At);for(let e=0;e<2;e++)u(n,-.655,.72+e*.636,.382,.712,.083,.658,lt),u(n,-.28,.791+e*.631,.375,.674,.042,.181,mt);for(let e=0;e<10;e++)u(n,-1.069,.256+.136*e,.398,.063,.045,.346,ge);Ka(n,.768,.165,-.491,.34,fe)},Ui);Bn("dojo","\u677E\u6D9B\u6B66\u9053\u9986",3,3,n=>{Ie(n,0,-.372,2.227,1.657,1,N,ge,"east","timber",.145,!0,.786),u(n,0,.077,-.311,2.512,.156,2.077,Tt),zr(n,0,.002,1.004,.828,3);for(let e of W)u(n,.873*e,.613,.607,.089,.907,.084,fe),He(n,1.11*e,0,.981,.782,1);Zi(n,0,1.267,-.372,1.31,1.022,.343,lt,"east"),Yt(n,0,.913,.609,.173,fe)},ai);Bn("wind","\u5CAC\u89D2\u98CE\u7535\u573A",4,3,n=>{n4(n,-.695,-.507,2.053,1.087),n4(n,.98,.468,1.47,.717),Ie(n,-.713,.669,1.166,.721,1,N,Lt,"flat","glass",0,!0,.52);for(let e of W)for(let t=0;t<4;t++)u(n,e*1.59,.147,-.952+.379*t,.324,.043,.327,At,0,.373);An(n,4,3,2)},ai);Bn("tidal","\u6F6E\u6C50\u53D1\u7535\u6240",3,3,n=>{u(n,0,.023,0,2.853,.053,2.887,"#25b9d4"),Ie(n,0,-.722,2.51,1.046,1,ii,tn,"hip","arch",.212,!0,.856),u(n,0,.126,-.725,2.635,.22,1.194,lt);for(let e of W){u(n,e*.998,.207,.516,.316,.402,1.704,N),si(n,e*.998,.392,.548,1.516,dt,ot);let t=Mt(V(n,.414*e,.491,.564),"x",.841);for(let i of W)Fe(t,i*.291,0,0,.452,.041,Xe,20,0,ot);ft(10,.447,(i,r,a)=>{u(t,0,i,r,.608,.069,.168,ri,0,-a),ee(t,0,0,0,0,i,r,.043,Tt)})}k(n,0,.491,.564,.063,.063,2.242,lt,12,0,ot)},Ui);Bn("link","\u6DF1\u7A7A\u901A\u4FE1\u7AD9",3,3,n=>{Ie(n,0,-.25,2.212,1.615,1,N,lt,"flat","glass"),Dn(n,0,.704,-.191,.382,.479,At,Xn,6);let e=Tn(V(n,0,1.422,-.193),"sweep",.44,1.473),t=V(e,0,0,0,0,.766);k(t,0,.164,0,.892,.156,.397,N,24),k(t,0,.368,0,.849,.816,.024,"#9bc6d4",24),Fe(t,0,.371,0,.866,.035,At,28,ot),ft(4,.743,(i,r)=>ee(t,i,.387,r,0,1.021,0,.023,lt)),Se(t,0,1.024,0,.102,fe);for(let i of W)He(n,i*1.078,0,.913,.892,2);Fi(n,0,1.362,.492,7)},ai);Bn("desalt","\u6D77\u6C34\u6DE1\u5316\u5382",3,3,n=>{Ie(n,-.737,.106,.823,1.937,2,jn,Lt,"flat","glass");for(let e of W){let t=e*.663;ae(n,.559,0,t,.621,.344,N),ae(n,.559,.344,t,.551,.014,Sn);let i=Mt(V(n,.559,.383,t),"y",e*.724);u(i,0,0,0,1.117,.044,.083,Xn),ae(i,0,0,0,.081,.088,Be),ee(n,-.793,1.422,t,.056,1.422,t,.087,At),u(n,.061,.896,t,.092,1.112,.091,At)}si(n,-.731,1.314,1.061,.797,Be),Vi(n,1.215,0,1.228,.716)});Bn("sorting","\u5C0F\u9547\u5206\u62E3\u4E2D\u5FC3",3,2,n=>{Ie(n,.588,-.312,1.428,1.04,1,Ke,fe,"flat","glass",0,!0,.912),u(n,-.602,.478,-.286,1.241,.951,1.036,Ii);for(let e=0;e<3;e++)Xr(n,-.989+e*.395,.944,-.286,.398,1.023,.243,lt);u(n,-.299,.216,.528,1.935,.195,.307,ge);for(let e=0;e<15;e++)k(n,-1.194+e*.129,.31,.529,.055,.055,.307,lt,9,ot);for(let e=0;e<4;e++){let t=-.931+.396*e;u(n,t,.481,.541,.267,.222,.224,e%2?ri:Ke),u(n,t,.487,.541,.053,.229,.234,N)}rh(n,1.19,.647,.826,fe),Yt(n,1.19,.913,.661,.116,ue)},Ui);Bn("shadow","\u76AE\u5F71\u620F\u697C",3,2,n=>{Ie(n,0,-.26,2.327,.978,1,fe,ge,"east","timber",0,!0,.994),u(n,0,.582,.274,1.626,.655,.091,"#fff2c1"),u(n,0,.191,.332,2.388,.165,.649,Xe);for(let e of W){u(n,e*1.044,.621,.431,.087,.951,.089,fe),H(n,.949*e,.843,.527,.094,.151,.096,ue);let t=Tn(V(n,.339*e,.342,.341),"sway",2,.185,e);et(t,0,0,0,.215,.298,.046,ge,.119,.042),Yt(t,0,.376,0,.086,ge),ee(t,0,.214,0,-e*.182,.352,0,.031,ge)}Zi(n,0,1.335,-.253,1.27,.662,.363,Be,"east")},Gn);Bn("reef","\u73CA\u745A\u6C34\u65CF\u9986",3,3,n=>{Dn(n,0,0,-.132,1.108,1.184,tn,N,14),Ki(n,0,1.159,-.132,1.185,Sn,.61);let e=Mt(V(n,0,2.145,-.153),"y",.463);ae(n,0,1.85,-.153,.057,.244,N),H(e,0,0,0,.467,.221,.226,At),H(e,.123,-.078,0,.318,.144,.195,N);for(let t of W)H(e,-.474,.082,.095*t,.153,.06,.142,tn),Se(e,.279,.047,.163*t,.041,ge);Je(n,0,.012,1.022,.491,.694,0,At),qi(n,0,.74,1.063,.88,Be),Np(n,3,3)},Gn);Bn("weather","\u94F6\u4E91\u6C14\u8C61\u53F0",2,2,n=>{Ie(n,0,-.177,1.322,1.081,1,N,Lt,"flat","glass"),ae(n,-.201,.689,-.246,.417,.131,At),H(n,-.201,1.141,-.246,.423,.436,.423,Xn,1),ae(n,.456,.672,.181,.027,1.105,lt);let e=Mt(V(n,.456,1.739,.181),"y",2.765);ft(3,.251,(t,i,r)=>{ee(e,0,0,0,t,0,i,.017,lt),H(e,t,0,i,.086,.057,.069,fe)}),Te(4,.284,t=>u(n,t,.087,.737,.187,.167,.19,lt))},ai);Bn("rescue","\u5C71\u8C37\u6551\u63F4\u7AD9",3,3,n=>{Ie(n,-.116,-.716,2.087,.975,2,Ke,dt,"gable","timber"),Op(n,-.114,1.442,-.191,.295,fe),ae(n,0,.019,.679,.696,.064,lt),Fe(n,0,.091,.679,.561,.024,N,24,ot);let e=V(n,0,.341,.701,.183);H(e,.151,0,0,.386,.195,.175,dt),H(e,.328,.044,0,.224,.145,.173,Kn),u(e,-.309,.029,0,.752,.074,.066,fe),u(e,-.634,.092,0,.103,.286,.048,N,0,0,.294);for(let i of W)ee(e,.096,-.098,0,.096,-.228,.132*i,.032,ge),u(e,.096,-.228,i*.132,.519,.035,.032,ge);ae(e,0,.098,0,.028,.187,lt);let t=Mt(V(e,0,.289,0),"y",3.912);for(let i of[0,ot])u(t,0,0,0,1.114,.021,.064,ge,i);for(let i of W)He(n,i*1.202,0,.316,.793,1)},ai);Bn("nursery","\u5E02\u6C11\u80B2\u82D7\u5703",3,3,n=>{Ie(n,0,-.815,2.258,.806,1,N,In,"gable","glass");for(let e of W){let t=.708*e;u(n,t,.088,.48,.827,.169,1.468,Tt),u(n,t,.166,.48,.731,.019,1.366,Xe);for(let i=0;i<4;i++)Te(3,.217,(r,a)=>sn(n,t+r,.176,-.03+i*.319,[Kt,fe,mt][a],.089));He(n,1.238*e,0,-.482,.697,2)}Fi(n,0,1.334,.375,11)},ai);Bn("gullpost","\u6D77\u9E25\u90AE\u5C40",3,2,n=>{u(n,0,.48,-.14,2.48,.96,1.12,N),et(n,0,.96,-.14,2.72,.44,1.36,fe,1.92,.48),u(n,0,.52,.46,.84,1.04,.24,Ii),Xr(n,0,1.04,.45,.96,.48,.37,fe),Je(n,0,0,.58,.46,.7,0,tn),u(n,0,.879,.6,.49,.258,.044,N);for(let t of W)u(n,t*.11,.9,.63,.27,.024,.02,fe,0,0,t*.61),aa(n,t*.81,.2,.42,.49,.61,tn),pt(n,t*1.24,.49,-.14,.53,.45,t*ot,tn);Vi(n,-1.19,0,.74),ae(n,1.13,0,.72,.14,.49,fe),Ki(n,1.13,.47,.72,.14,fe,.65),u(n,1.13,.39,.86,.17,.05,.021,ge);let e=Tn(V(n,0,1.68,-.12),"float",2,.07);H(e,0,0,0,.1,.085,.2,Xn),Se(e,0,.081,.15,.087,Xn),u(e,0,.075,.253,.063,.045,.096,ue);for(let t of W)Se(e,t*.059,.1,.206,.013,ge),u(e,t*.217,.072,0,.36,.044,.137,Xn,0,0,t*.35),u(e,t*.45,.11,0,.16,.035,.11,lt,0,0,-t*.32)});var $p=[],kn=(n,e,t,i,r,a=Ui)=>oo($p,n,e,t,i,a,r);function Ea(n,e,t,i=20){for(let r=0;r<3;r++)ae(n,0,e+r*.081,0,t-r*.09,.085,r===1?Ke:N,i)}function i4(n,e,t,i,r,a){Dn(n,e,0,t,.309,i,r,Ke,6),Za(n,e,i,t,.424,.794,a,8)}function zp(n,e,t,i,r,a,s){ae(n,e,t,i,r+.045,.087,ue,16),k(n,e,t+a*.247,i,r*.84,r,a*.47,s,16),k(n,e,t+a*.682,i,.03,r*.852,a*.61,s,16),Se(n,e,t+a,i,.076,ue)}function A_(n,e,t,i,r,a,s){ft(a,r,(o,l,c,d)=>{let h=V(n,e+o,t,i+l,c);u(h,0,0,0,r*2*Ln/a*.967,.131,.056,d%2?ue:s),Se(h,0,-.049,.036,.046,"#fff193")})}function ah(n,e,t){for(let i of W)for(let r of W)Vi(n,i*(e/2-.206),0,r*(t/2-.216),.872)}function D_(n,e,t,i,r,a,s){Dn(n,e,0,t,i,r,a,N,6),Ki(n,e,r,t,i+.028,s,1.421),ae(n,e,r+i*1.38,t,.023,.25,ue,7)}kn("riverhall","\u70DF\u96E8\u671B\u6C5F\u697C",4,3,n=>{u(n,0,.102,-.048,3.231,.207,2.199,N);for(let e=0;e<3;e++){let t=.213+e*.847,i=2.671-e*.529,r=1.659-e*.352;Ie(n,0,-.075,i,r,1,fe,Lt,"open","timber",t,e===0,.688),Zi(n,0,t+.682,-.075,i+.192,r+.106,.433,Lt,"east");for(let a of W)e>0&&si(n,0,t+.084,-.075+a*(r/2+.118),i+.231,ue),Te(4,i/4,s=>H(n,s,t+.531,-.075+a*(r/2+.13),.064,.102,.064,dt))}zr(n,0,0,1.371,1.087,4);for(let e of W)He(n,e*1.583,.01,.846,.834,3),Vi(n,1.122*e,.207,.957,.772)},ai);kn("drumgate","\u6731\u96C0\u9F13\u697C\u95E8",4,2,n=>{for(let e of W){u(n,e*1.117,.503,0,1.163,1.001,1.058,lt),u(n,e*1.117,.083,0,1.224,.163,1.129,Ke);for(let t=0;t<3;t++)u(n,e*1.117,.284+t*.213,.536,1.138,.019,.031,ge);aa(n,e*1.126,.213,.54,.378,.576,Ke,Xe),ji(n,e*1.493,1.381,0)}for(let e=0;e<13;e++){let t=Ln*(e+.5)/13;u(n,.603*Gt(t),.445+.603*Nt(t),0,.234,.16,1.138,N,0,0,t)}u(n,0,1.089,0,3.527,.181,1.263,Ii);for(let e of W)si(n,0,1.18,.592*e,3.459,N);Ie(n,0,0,2.08,.784,1,fe,Be,"east","timber",1.182,!1),Yt(n,0,1.487,.426,.187,ue),Yt(n,0,1.487,.452,.143,fe),Zi(n,0,2.116,0,1.567,.617,.392,Lt,"east")});kn("lotus","\u91D1\u83B2\u6D6E\u5C60",3,3,n=>{ae(n,0,0,0,1.402,.094,Sn,32),Ea(n,.091,1.151,12),Dn(n,0,.331,0,.707,.591,N,ue,10);for(let e=0;e<3;e++)ft(12,.681-e*.103,(t,i,r,a)=>{let s=V(n,t,.848+e*.216,i,r),o=V(s,0,0,.112,0,.876-e*.258);H(o,0,.269,0,.215,.371,.146,e===0?Kt:e===1?ii:N),k(o,0,.583,0,.009,.118,.214,e===0?Kt:e===1?ii:N,7)},e*Ln/12);for(let e=0;e<7;e++)k(n,0,1.617+e*.144,0,.377-.059*e,.49-.061*e,.146,ue,14);Za(n,0,2.654,0,.128,.571,ue)},Gn);kn("palms","\u5B54\u96C0\u84DD\u5BAB\u6BBF",4,3,n=>{Ie(n,0,-.366,2.579,1.384,2,N,Be,"flat","arch"),Ki(n,0,1.324,-.338,.827,tn,1.151),Za(n,0,2.291,-.338,.09,.387,ue);for(let e of W)for(let t of W)D_(n,1.444*e,.862*t,.298,t===-1?1.821:1.311,N,Be);aa(n,0,.093,.367,.922,1.213,ue,Lt),Je(n,0,0,.409,.468,.687,0,Tt),u(n,0,.044,.938,.84,.082,.927,N),u(n,0,.086,.938,.636,.019,.898,"#25b9d4"),Te(4,.564,e=>He(n,e*1.093,0,.696,.448,2))});kn("copperhall","\u7425\u73C0\u5927\u793C\u5802",4,3,n=>{Ie(n,0,-.453,3.21,1.473,2,Ii,Be,"mansard","arch"),Dn(n,0,1.473,-.457,.684,.684,Ke,N,10),Ki(n,0,2.161,-.457,.728,Be),Za(n,0,2.91,-.457,.08,.372,ue),zr(n,0,0,1.351,2.236,6),Te(6,.342,e=>{ae(n,e,.259,.761,.073,1.094,N);for(let t of[.261,1.248])ae(n,e,t,.761,.107,.104,Ke)}),u(n,0,1.4,.523,2.121,.151,.908,N),Xr(n,0,1.459,.49,2.222,.804,.556,Be,Ke);for(let e of W)Vi(n,e*1.466,0,.916)},Gn);kn("aqua","\u53E4\u57CE\u5F15\u6C34\u6865",4,2,n=>{u(n,0,.029,0,3.9,.059,.747,Sn);for(let e=0;e<2;e++){let t=e===0?4:8,i=1.763/t,r=e?1.083:0,a=e?.436:.597;Te(t+1,i*2,s=>{u(n,s,r+a/2,0,.131,a+.061,.493,Ke),u(n,s,r+a,0,.186,.08,.568,N),u(n,s,r+.069,0,.201,.142,.582,Ii)}),Te(t,i*2,s=>{for(let o=0;o<9;o++){let l=Ln*(o+.5)/9;u(n,s+i*Gt(l),r+a+i*Nt(l),0,.104,i*.396,.5,o%2?ii:Ke,0,0,l)}}),u(n,0,r+a+i,0,3.814,.133,.584,N)}for(let e of W)u(n,0,1.875,e*.257,3.809,.113,.056,Ii);u(n,0,1.831,0,3.77,.061,.413,Sn);for(let e of W)for(let t of W)St(n,1.498*e,0,.719*t,.208)},ai);kn("chairs","\u98DE\u6905\u82B1\u51A0\u5854",3,3,n=>{Ea(n,0,1.307),ae(n,0,.229,0,.247,1.994,dt);for(let t=0;t<7;t++)ae(n,0,.347+t*.23,0,.259,.082,N);let e=Mt(V(n,0,2.006,0),"y",.91);ae(e,0,0,0,1.083,.143,Kt,24),zp(e,0,.129,0,1.098,.684,fe),A_(e,0,.011,0,1.082,24,tn),ft(10,.854,(t,i,r,a)=>{let s=V(e,t,0,i,r);for(let o of W)ee(s,o*.106,0,0,o*.106,-.931,.318,.018,lt);u(s,0,-.946,.335,.298,.079,.25,a%2?At:ue),u(s,-.126,-.839,.335,.055,.21,.25,a%2?At:ue)}),hr(e,0,1.043,0,.223)},Gn);kn("galleon","\u6447\u6446\u63A2\u9669\u8239",4,3,n=>{u(n,0,.043,0,3.719,.086,2.327,Sn);for(let t of W){for(let i of W)ee(n,i*1.106,.09,.671*t,0,1.932,.671*t,.114,tn);u(n,0,.147,t*.672,2.663,.18,.361,N),Yt(n,0,1.929,t*.724,.185,ue,.176),Yt(n,0,1.929,t*.59,.091,ge,.235)}k(n,0,1.929,0,.066,.066,1.45,Xe,12,ot);let e=Tn(V(n,0,1.933,0),"sway",1.476,.709);for(let t of W)for(let i of W)ee(e,i*.998,-1.141,.342*t,0,0,.342*t,.041,Tt);et(e,0,-1.575,0,1.736,.425,.489,Tt,2.43,.77),u(e,0,-1.139,0,2.481,.083,.81,ue),Te(6,.353,t=>{u(e,t,-1.009,0,.075,.216,.726,fe),Yt(e,t,-1.279,.364,.068,N)}),ji(e,1.009,-1.103,0,dt),ah(n,4,3)},ra);kn("cups","\u8336\u676F\u65CB\u821E\u573A",3,3,n=>{Ea(n,0,1.379,24);let e=Mt(V(n,0,.251,0),"y",.704);ae(e,0,0,0,1.201,.089,jn,24),Dn(e,0,.078,0,.237,.863,Kt,N,5),Za(e,0,.94,0,.468,.563,fe),ft(6,.795,(t,i,r,a)=>{let s=Mt(V(e,t,.079,i,r),"y",-1.53);ae(s,0,0,0,.317,.066,N),k(s,0,.179,0,.293,.193,.261,[At,fe,Be][a%3],14),Fe(s,.28,.196,0,.093,.032,ue),ae(s,0,.301,0,.288,.039,N),ae(s,0,.335,0,.253,.012,Tt)})},ai);kn("circus","\u661F\u7CD6\u9A6C\u620F\u56E2",3,3,n=>{ae(n,0,0,0,1.157,.926,fe,24),ft(24,1.145,(e,t,i,r)=>{u(n,e,.458,t,.293,.89,.061,r%2?N:fe,i),Se(n,e,.819,t,.048,ue)});for(let e=0;e<2;e++){let t=1.327-e*.506;k(n,0,1.104+e*.383,0,t-.589,t,.496,e?dt:fe,24),ft(12,t,(i,r,a)=>ee(n,i,.873+e*.382,r,i*(1-.589/t),1.364+e*.382,r*(1-.589/t),.043,N))}ae(n,0,1.732,0,.251,.098,mt),Za(n,0,1.831,0,.314,.342,tn),ji(n,0,2.261,0),aa(n,0,.019,1.193,.746,.852,ue,ge),qi(n,0,.839,1.184,.885,tn,.221);for(let e of W)hr(n,.758*e,.608,.929,.186,ue)});kn("drop","\u4E91\u68AF\u89C2\u5149\u5854",3,3,n=>{Ea(n,0,1.251),Dn(n,0,.224,0,.823,.687,N,At,9);for(let t of W)for(let i of W)u(n,t*.305,2.403,i*.305,.124,3.203,.121,i===1?fe:At);for(let t=0;t<6;t++)for(let i of W)ee(n,-.305,1+t*.486,i*.305,.305,1.468+t*.486,i*.305,.046,lt),ee(n,i*.305,1+t*.486,.305,i*.305,1.465+t*.486,-.305,.046,ue);let e=Tn(V(n,0,2.369,0),"float",1.107,1.123);ae(e,0,0,0,.752,.127,ue),ft(12,.595,(t,i,r)=>u(e,t,.259,i,.231,.225,.222,dt,r)),si(e,0,.139,.703,.427,N),zp(n,0,3.937,0,.709,.697,At),ji(n,0,4.731,0)},Gn);kn("airship","\u4E91\u9CB8\u98DE\u8247\u6E2F",4,3,n=>{Ie(n,0,-.467,2.694,1.123,2,N,At,"flat","glass"),u(n,0,1.369,-.183,3.341,.121,1.666,lt),Te(10,.302,t=>u(n,t,1.448,.503,.164,.031,.078,mt));for(let t of W)u(n,1.427*t,.686,-.071,.149,1.376,.692,ge),si(n,t*1.377,1.443,-.181,.981,N,ot);let e=Tn(V(n,-.047,2.673,0),"float",.926,.147);H(e,0,0,0,1.633,.612,.615,mt,1),H(e,0,-.176,0,1.501,.489,.561,dt,1);for(let t=-2;t<=2;t++)Fe(e,t*.455,0,0,.606*Math.sqrt(1-(t*.455/1.615)**2),.026,N,28,0,ot);u(e,-1.266,.244,0,.501,.758,.103,fe,0,0,.331),u(e,-1.268,.024,0,.547,.064,1.322,fe),u(e,0,-.716,0,.769,.273,.396,Tt);for(let t of W)Te(4,.174,i=>pt(e,i,-.674,.201*t,.135,.119,t>0?0:Ln,N,Kn,!1));for(let t of W){k(e,-.309,-.498,t*.491,.122,.122,.317,ge,10,0,ot);let i=Mt(V(e,-.482,-.496,.491*t),"x",5.41);u(i,0,0,0,.048,.507,.076,ri)}zr(n,0,0,.531,1.028,4),ah(n,4,3)},Dr);kn("orbit","\u661F\u8F68\u822A\u5929\u9986",3,3,n=>{Ea(n,0,1.282),Dn(n,0,.23,0,.987,.871,N,ge,12),k(n,0,1.352,0,.367,1.052,.567,At,20),ae(n,0,1.611,0,.41,.163,ue);let e=Tn(V(n,0,1.886,0),"float",1.9,.106);ae(e,0,.21,0,.386,1.154,N,16),zp(e,0,1.357,0,.393,.742,fe);for(let i of W)Yt(e,0,.964,i*.367,.196,tn,.066),Fe(e,0,.964,i*.404,.188,.036,ue),u(e,.376*i,.337,0,.296,.698,.098,dt,0,0,i*.411);ae(e,0,.041,0,.237,.229,ge);let t=Mt(V(n,0,2.223,0,0,0,.164),"y",.82);Fe(t,0,0,0,1.023,.023,ni,36,ot);for(let i of W)Se(t,1.023*i,0,0,i>0?.183:.127,i>0?Kt:Sn)},Gn);kn("atlas","\u7ECF\u7EAC\u5730\u7403\u9986",3,3,n=>{Ea(n,0,1.33),Dn(n,0,.242,0,1.037,.751,Ke,lt,12),k(n,0,1.183,0,.498,1.141,.409,Lt,24);let e=V(n,0,2.337,0,0,0,-.344);Fe(e,0,0,0,1.07,.058,ue,32),u(e,0,0,0,.074,2.321,.068,ue);let t=Mt(V(e),"y",.403);H(t,0,0,0,.899,.899,.899,tn,2);for(let i of[-2,-1,0,1,2])Fe(t,0,i*.292,0,Math.sqrt(.812-(i*.292)**2),.014,ni,32,ot);for(let i=0;i<5;i++)Fe(t,0,0,0,.902,.013,ni,32,0,i*Ln/5);for(let[i,r,a]of[[0,.18,.25],[.17,-.19,.224],[.44,.396,.34],[.913,.25,.264],[1.161,-.602,.171],[3,.288,.344],[3.176,-.284,.237],[4.292,.355,.301],[4.525,-.035,.29]]){let s=V(t,0,0,0,i,r);H(s,0,0,.877,a,a*1.13,.093,In)}});kn("pearl","\u73CD\u73E0\u65CB\u8F6C\u9910\u5385",3,3,n=>{Ea(n,0,1.251);for(let t of W)for(let i of W)ee(n,.812*t,.299,.812*i,.21*t,2.576,.21*i,.141,N);k(n,0,1.608,0,.253,.451,2.916,lt,12);for(let t of[.687,2.317])ae(n,0,t,0,.49,.173,fe);let e=Mt(V(n,0,2.696,0),"y",.349);k(e,0,.214,0,1.132,.426,.518,Be,24),ae(e,0,.417,0,1.172,.126,Ke),ae(e,0,.542,0,1.03,.49,Kn,24),ft(24,1.033,(t,i,r,a)=>u(e,t,.788,i,.047,.487,.05,a%4?N:ue,r)),ae(e,0,1.005,0,1.17,.091,dt),Ki(e,0,1.087,0,.967,N,.386),ae(n,0,4.187,0,.054,.593,fe),Se(n,0,4.811,0,.094,ni),ah(n,3,3)},Dr);kn("crown","\u91D1\u7A57\u5927\u53A6",3,3,n=>{for(let e=0;e<5;e++){let t=2.142-e*.309,i=1.122,r=.976*e;u(n,0,r+.519,0,t,i,t*.779,ge);for(let a=0;a<4;a++){let s=V(n,0,r,0,a*ot),o=a%2?t*.779:t,l=a%2?t/2:t*.39;u(s,0,.534,l,o-.084,.863,.024,Kn),Te(8,(o-.091)/7,(c,d)=>u(s,c,.556,l+.024,.034,1.126,.037,d%3===0?ue:Ke));for(let c of[.321,.679])u(s,0,c,l+.014,o,.039,.023,lt)}u(n,0,r+1.079,0,t+.039,.095,t*.785,ue)}et(n,0,5.011,0,.902,.694,.749,ri,.271,.232),ae(n,0,5.703,0,.042,.462,ue),Se(n,0,6.181,0,.074,"#fff193"),Je(n,0,.037,.892,.513,.747,0,ue),qi(n,0,.788,.886,.904,Lt),ah(n,3,3)},Dr);kn("halo","\u65E5\u6677\u4E4B\u73AF",3,2,n=>{u(n,0,.127,0,2.641,.246,1.321,N),u(n,0,.289,0,2.431,.127,1.078,tn);for(let t=0;t<24;t++){let i=t*Ln/12,r=V(n,0,1.475,0,0,0,-i);u(r,0,1.072,0,.245,.41,.687,Kn);for(let a of W)u(r,0,1.074,.367*a,.236,.311,.059,t%4?Be:ue);u(r,0,1.285,0,.344,.054,.838,N),u(r,0,.862,0,.224,.045,.791,N)}let e=Mt(V(n,0,1.475,0),"z",-.238);Fe(e,0,0,0,.734,.026,ue,32),hr(e,0,.709,0,.163,mt),hr(e,0,-.709,0,.095,N),zr(n,0,.002,.931,1.139,4)},Gn);kn("sails","\u4E09\u6845\u5E06\u8239\u697C",4,3,n=>{for(let e=0;e<3;e++){let t=(e-1)*1.079,i=[2.353,3.613,1.814][e],r=[6,9,5][e],a=V(n,t,0,-.106+e*.078);u(a,-.421,i*.559,-.162,.121,i*1.119,.659,N);for(let s=0;s<r;s++){let o=.979-.766*(s/r)**2,l=1.396-.879*(s/r);u(a,o/2-.431,(s+.5)*i/r,0,o,i/r,l,e%2?tn:Kn),u(a,o/2-.431,(s+1)*i/r,0,o+.056,.063,l+.075,N),u(a,o-.469,(s+.5)*i/r,0,.066,i/r,l+.087,ni)}ji(a,-.429,i*1.115,-.222)}u(n,0,.123,.863,3.606,.231,.482,Ke),si(n,0,.232,1.087,3.476,N);for(let e of W)Ka(n,e*1.181,.233,.839,.29,fe)},"#50c7d7");kn("glacier","\u6781\u5149\u51B0\u5BAB",4,3,n=>{Ea(n,0,1.229,8),Ie(n,0,-.227,1.498,1.273,2,"#b4ebff",At,"gable","arch",.245);for(let e of W)i4(n,1.26*e,-.386,1.854,jn,At),i4(n,.939*e,.761,1.084,"#baeaff",Be);Dn(n,0,1.837,-.491,.41,.763,N,tn,8),Za(n,0,2.544,-.491,.597,1.211,Sn,8);for(let e of[-2,-1,0,1,2]){let t=V(n,e*.346,1.43,.604,0,0,-e*.296);k(t,0,.191,0,0,.102,.526,ni,6)}zr(n,0,0,1.314,.819,5),He(n,1.639,0,.676,.832,1),He(n,-1.639,0,.831,.712,1)},"#dbe9ed");kn("organ","\u6D41\u5149\u7BA1\u98CE\u7434\u5385",4,2,n=>{Ie(n,0,-.083,3.332,1.116,1,Xe,fe,"flat","arch"),Te(17,.182,(e,t)=>{let i=1.078+.548*Gt(t*.778)+.399*Gt(t*.191);ae(n,e,.694,-.104,.082,i,ue,9),ae(n,e,i+.667,-.104,.089,.089,Ke,9),ae(n,e,i+.756,-.104,.069,.012,ge,9),u(n,e,.856,-.02,.079,.108,.022,Tt);let r=Tn(V(n,e,.726,.591),"hop",2,.081,t*.649);u(r,0,0,0,.174,.064,.488,N),t%7!==2&&t%7!==6&&t!==16&&u(r,.091,.088,-.106,.073,.091,.229,ge)});for(let e of W)Vi(n,1.744*e,0,.689)},Gn);kn("book","\u7FFB\u9875\u6545\u4E8B\u9986",3,3,n=>{Ie(n,0,-.117,2.354,1.554,2,Ke,fe,"flat","arch");for(let e of W){let t=V(n,0,1.364,-.147,0,0,.294*e);u(t,e*.694,0,0,1.389,.124,1.965,fe),u(t,e*.675,.144,0,1.324,.192,1.828,N),Te(7,.186,i=>u(t,e*.67,.249,i,.893,.016,.027,ri)),He(n,1.17*e,0,1.051,.751,2)}for(let e=0;e<3;e++){let t=Tn(V(n,(e-1)*.497,2.029+.239*(e%2),-.27),"float",1.841,.118,e*1.371);hr(t,0,0,0,.144,e===1?dt:ue)}qi(n,0,.662,.706,.837,fe),Fi(n,0,1.404,.787,5)});kn("canal","\u62F1\u6865\u5546\u8857",4,2,n=>{u(n,0,.027,0,3.902,.047,1.871,"#36b9d2");for(let e of W)u(n,e*1.394,.297,0,.983,.573,1.776,Ke),zr(n,e*1.446,.579,.914,.644,5);for(let e=0;e<19;e++){let t=Ln*(e+.5)/19;u(n,.968*Gt(t),.064+.959*Nt(t),0,.183,.216,1.348,N,0,0,t)}Te(5,.69,(e,t)=>{let i=[.804,1.016,1.118,1.016,.804][t];u(n,e,i*.5+.261,0,.699,i-.488,.886,Ii),Ie(n,e,-.113,.646,.863,1,[Ke,ii,jn,Kt,mt][t],t%2?Lt:dt,"gable","plain",i,!0,.573),u(n,e,i,.523,.69,.067,.427,Tt),si(n,e,i+.04,.722,.671,N)})},ra);kn("bridge","\u8D64\u971E\u60AC\u7D22\u6865",4,2,n=>{u(n,0,.031,0,3.889,.064,1.857,Sn),u(n,0,.474,0,3.882,.131,.803,lt);for(let e of W){for(let i of W)u(n,e*1.067,.937,.447*i,.137,1.833,.129,fe),u(n,e*1.067,.201,.447*i,.262,.397,.264,N),u(n,1.067*e,1.862,.447*i,.161,.119,.146,ue);for(let i of[1.323,1.728])u(n,1.067*e,i,0,.129,.118,.848,fe);let t;Te(27,.142,i=>{let r=Math.abs(i)<1.088?.829+.862*i*i:1.855-1.512*(Math.abs(i)-1.066);t&&ee(n,t[0],t[1],.442*e,i,r,.442*e,.036,fe),u(n,i,(r+.541)/2,.445*e,.016,r-.54,.017,N),t=[i,r]})}Te(13,.282,e=>u(n,e,.547,0,.167,.015,.024,mt))},Ui);kn("luna","\u6708\u5154\u8BB8\u613F\u53F0",3,3,n=>{Ea(n,0,1.261),Dn(n,0,.245,0,.965,.523,so,N,10),k(n,0,.862,0,1.104,.884,.224,qa,20);let e=V(n,0,1.851,-.194,0,0,-.461);for(let i=0;i<17;i++){let r=(i-8)*.245,a=.053+.194*Gt((i-8)*.191);Se(e,.912*Nt(r),-.912*Gt(r),0,a,ue)}let t=Tn(V(n,.127,.98,.238),"hop",1.728,.194);H(t,0,.246,0,.241,.327,.201,N),Se(t,0,.615,0,.293,N);for(let i of W)H(t,i*.135,.986,0,.094,.281,.097,N).rotation.z=-.19*i,H(t,i*.135,.986,.075,.045,.206,.043,Kt).rotation.z=-.19*i,Se(t,i*.103,.625,.247,.029,ge),H(t,i*.126,.069,.106,.103,.065,.132,N);Se(t,0,.568,.267,.031,Kt),ft(10,.963,(i,r,a,s)=>Se(n,i,.997,r,.085,s%2?ni:"#fff193"))},Gn);kn("lotuslight","\u66D9\u5149\u6C34\u6676\u6BBF",3,3,n=>{Ea(n,0,1.336,8),Dn(n,0,.231,0,.874,.874,lt,ue,12),ft(8,1.003,(t,i,r,a)=>{let s=V(n,t,.245,i,r);k(s,0,.695,0,.144,.226,1.379,jn,6),k(s,0,1.937,0,.006,.264,.726,a%2?Sn:At,6),ae(s,0,1.381,0,.195,.196,ue,6)},Ln/8);let e=Mt(V(n,0,1.136,0),"y",.617);k(e,0,.513,0,.704,.303,1.013,tn,8),k(e,0,1.357,0,.026,.711,.7,Sn,8),ft(8,.693,(t,i)=>ee(e,t,1.008,i,0,1.712,0,.034,ue)),Fe(e,0,.988,0,.741,.032,ni,24,ot),hr(e,0,1.893,0,.192,ue)},Dr);kn("tidalorrery","\u6F6E\u6C50\u661F\u4EEA",3,3,n=>{Ea(n,0,1.28,32),Dn(n,0,.24,0,.84,.51,tn,ue,12),ae(n,0,.75,0,.97,.092,ge,32),ft(12,.87,(t,i)=>Se(n,t,.852,i,.044,ni)),k(n,0,.99,0,.1,.37,.32,ue),Fe(n,0,1.97,0,.875,.046,ue,48),Se(n,0,1.97,0,.34,Sn),Fe(n,0,1.97,0,.345,.016,N,32,ot);let e=Mt(V(n,0,1.97,0),"y",.57);for(let t of W){let i=V(e,0,0,0,0,ot+t*.52);Fe(i,0,0,0,.68,.022,t>0?ue:jn,40),Se(i,t*.68,0,0,.116,t>0?dt:mt)}hr(n,0,2.99,0,.17,mt);for(let t of W)Vi(n,t*1.12,0,1.08,.72)},Dr);function r4(n,e){let{axis:t,speed:i,kind:r,amount:a,phase:s}=n.userData.spin,o=e*i+(s||0);r==="sway"?n.rotation.z=a*Math.sin(o):r==="sweep"?n.rotation.y=a*Math.sin(o):r==="float"?n.position.y=a*Math.sin(o):r==="hop"?n.position.y=a*Math.pow(Math.max(0,Math.sin(o)),3):r==="peek"?n.position.y=a*Math.min(1,Math.max(0,Math.sin(o)*3-1.5)):n.rotation[t]=o}var E_=[["\u6696\u9633\u5C0F\u5C4B"],["\u84DD\u8393\u5C0F\u7B51"],["\u98CE\u94C3\u6728\u5C4B"],["\u8584\u8377\u6D0B\u623F"],["\u6A31\u6843\u82B1\u820D"],["\u7267\u573A\u519C\u820D"],["\u8D1D\u58F3\u767D\u5C4B"],["\u6797\u95F4\u5C0F\u5C4B"],["\u9E45\u9EC4\u522B\u5885"],["\u7EA2\u7816\u6392\u5C4B"],["\u8FD0\u6CB3\u7A84\u697C"],["\u5976\u6CB9\u516C\u5BD3"],["\u67E0\u6AAC\u5EAD\u9662",3],["\u53CC\u751F\u5C0F\u9662",3],["\u73AB\u7470\u5E84\u56ED",3,3],["\u5C71\u9E93\u6728\u5C4B",3],["\u6A58\u5B50\u5927\u5B85",3],["\u5782\u85E4\u522B\u5885",3,3],["\u674F\u82B1\u4EBA\u5BB6",3],["\u98CE\u7434\u516C\u5BD3",3],["\u5915\u9633\u516C\u9986"],["\u6708\u5149\u9732\u53F0"],["\u6E14\u4EBA\u5C0F\u820D"],["\u661F\u5149\u9601\u697C"],["\u68EE\u6797\u73BB\u7483\u5C4B"],["\u7AE5\u8BDD\u8611\u83C7\u5C4B"],["\u6E56\u7554\u6728\u5C4B"],["\u9633\u5149\u53E0\u5885",3],["\u96FE\u84DD\u516C\u5BD3"],["\u73CA\u745A\u516C\u5BD3",3],["\u7A7A\u4E2D\u82B1\u56ED",3,3],["\u661F\u6D77\u534E\u5EAD",3,3]],Ge="#fff5da",Vt="#fffdf1",Pr="#f2d29c",En="#b66a43",Yn="#794439",er="#32648a",mo="#76cae8",wa="#ea5530",Bi="#c33037",mf="#fe8136",Xp="#ffbf43",mr="#4074ba",ei="#3b5478",Ci="#238f92",xo="#ffcf66",Ca="#f78584",xf="#84dbc2",Cc="#386657",w_="#9eca53",ll=Math.PI/2,oa=.57,ti=[-1,1],Ee=n=>.06+oa*n,a4=E_.map(([n,e=2,t=2],i)=>({id:"h"+String(i+1).padStart(2,"0"),name:n,w:e,d:t,build:r=>C_(r,i+1,e,t)}));function C_(n,e,t,i){let r=(...f)=>u(n,...f),a=(...f)=>k(n,...f),s=(...f)=>pt(n,...f),o=(...f)=>sn(n,...f),l=(...f)=>St(n,...f),c=(...f)=>H(n,...f),d=(...f)=>ee(n,...f),h=(...f)=>et(n,...f),p=(...f)=>at(n,...f),x=t/2,b=i/2;function y(f,M,S,_,P){let U=He(n,f,M,S,_,P),B=P===1?.302:P===2?.183:.503,q=Math.min(_,(x-Math.abs(f)-.005)/B,(b-Math.abs(S)-.005)/B);U.scale.set(q,_,q)}function g(f=0,M=!0,S=!0){let _=.32;for(let P=b-.09;P>_;P-=.19)p(f,P,.36,.168,"#f6e5bc",.025);for(let P of ti){let U=Math.abs(P*(x-.08)-f)-.23;if(U<.14)continue;let B=f+P*(.23+U/2);if(M){r(B,.145,b-.066,U,.05,.038,Ge);let q=Math.ceil(U/.132);for(let $=0;$<=q;$++)r(B-U/2+$*U/q,.116,b-.06,.069,$===0||$===q?.29:.222,.056,Vt)}l(B,0,b-.23,.125,P>0?"#63b74b":"#74c932"),o(Math.min(B+.08,x-.125),.072,b-.202,e%2?Ca:Xp,.082),U>.48&&(o(B-.13,.03,b-.225,P>0?Bi:Ge,.084),l(B+P*(U/2-.09),0,b-.225,.128))}S&&y(-x+(e%3===1?.163:.252),0,b-.362,.77,e%3===1?2:e%3===0?1:3)}function m(f,M,S,_,P,U,B,q=!1,$=Ge,de=Ge){let xe=V(n,f,M,S,q?0:ll);q||([_,P]=[P,_]);let _e=_*.5+.085,Ye=P*.5+.073,Ct=Math.hypot(_e,U);en(xe,0,-.003,0,_e*2,U,P+.002,$);for(let Z of ti){u(xe,Z*_e/2,U/2+.018,0,Ct+.014,.06,Ye*2,B,0,0,-Z*Math.atan2(U,_e)),u(xe,Z*_e,-.019,0,.047,.044,2*Ye,de);for(let he=1;he<Math.ceil(Ct/.195);he++){let De=he/Math.ceil(Ct/.195);u(xe,Z*_e*De,U*(1-De)+.055,0,.028,.021,Ye*2,B)}for(let he of ti)ee(xe,0,U,he*Ye,Z*_e,-.012,he*Ye,.056,de,.046)}u(xe,0,U+.05,0,.083,.064,Ye*2+.04,B)}function v(f,M,S,_="#c6583a",P=.56){r(f,M,S,.167,P,.163,_),r(f,M+P/2-.03,S,.227,.08,.227,Ge),r(f,M+P/2+.025,S,.187,.04,.187,_),r(f,M+P/2+.046,S,.102,.01,.105,Yn)}function E(f,M,S,_=.34,P=Bi){r(f,M,S,_,.085,.101,En),r(f,M+.056,S,_+.011,.064,.113,w_);for(let U=-1;U<=1;U++)c(f+U*_/3,M+.094,S+.026,.051,.043,.045,U===0?Vt:P)}function A(f,M,S,_,P,U=Ge){r(f,M+.143,S,_,.29,.314,U),s(f,M+.166,S+.157,_*.66,.223,0,Vt,er,!1),m(f,M+.287,S,_,.314,.168,P,!0,U)}function I(f,M,S,_,P,U=Ge,B=ei){r(f,M,S+P/2,_,.059,P,U),r(f,M+.207,S+P,_,.037,.039,B);for(let q=0;q<=Math.floor(_/.107);q++)r(f-_/2+_*q/Math.floor(_/.107),M+.11,S+P,.023,.193,.023,B);for(let q of ti)r(f+q*_/2,M+.207,S+P/2,.029,.034,P,B)}function C(f,M,S,_,P,U,B=1,q=3,$=.06,de=Vt,xe=null){let _e=$+P*oa,Ye=M+_/2,Ct=S/q,Z=Math.min(.292,Ct*.606);r(f,$+P*oa/2,M,S,P*oa,_,U),r(f,$-.017,M,S+.042,.085,_+.043,"#d6b492"),r(f,_e-.033,M,S+.055,.068,_+.037,de);for(let he=0;he<P;he++){let De=$+oa*he,ve=De+.28;he&&r(f,De,M,S+.032,.039,_+.03,de);for(let ct=0;ct<q;ct++){let Ze=f+(ct-(q-1)/2)*Ct;if(!he&&ct===B)Je(n,Ze,De,Ye,Math.min(Ct*.81,.331),.461,0,xe||En,de),r(Ze,De-.016,Ye+.068,.374,.052,.176,Pr);else if(s(Ze,ve,Ye,Z,.326,0,de,er,P<=3),xe&&Ct>.44)for(let vn of ti)r(Ze+vn*(Z/2+.031),ve,Ye+.018,.061,.315,.029,xe);ct%2===0&&r(Ze,ve,M-_/2,Z*.84,.29,.028,er)}let qe=Math.max(1,Math.round(_/.566));for(let ct=0;ct<qe;ct++){let Ze=M+_*((ct+.5)/qe-.5);s(f+S/2,ve,Ze,.261,.294,ll,de,er,!1),r(f-S/2,ve,Ze,.021,.285,.225,er)}}return _e}function L(f,M,S,_,P,U,B=Ge){r(f,_,M+P/2,S,.056,P,B),et(n,f,_+.023,M+P/2,S+.069,.145,P+.074,U,S*.73,.042);for(let q of ti)r(f+q*(S/2-.063),_/2,M+P-.068,.065,_,.069,B),r(f+q*(S/2-.063),.09,M+P-.068,.097,.176,.098,Pr)}function F(f,M,S,_,P,U,B,q=.54,$=8){a(f,S+P/2,M,_,_,P,U,$,0,0,Math.PI/$),a(f,S+P-.037,M,_+.033,_+.025,.085,Ge,$),a(f,S+P+q/2,M,.018,_+.084,q,B,$),c(f,S+P+q+.016,M,.047,.055,.047,Xp);for(let de=0;de<Math.floor(P/oa+.12);de++){let xe=S+P-oa*de-.31;for(let _e of[0,Math.PI*2/$,-Math.PI*2/$])s(f+Math.sin(_e)*_*.925,xe,M+Math.cos(_e)*_*.925,.169,.298,_e,Ge,er,!1)}}function D(f,M,S,_,P,U,B=.41){r(f,S,M,_+.13,.07,P+.14,Ge),h(f,S+.035,M,_+.173,B,P+.184,U,Math.max(.045,_-P),Math.max(.065,P-_)),r(f,S+B+.046,M,Math.max(.073,_-P),.05,Math.max(.07,P-_),U)}switch(e){case 1:{let f=C(0,-.145,1.45,1.124,1,xo,1,3,.06,Ge,Ci);m(0,f,-.145,1.45,1.124,.488,mf),A(0,f+.024,.237,.43,wa,xo);for(let M of ti)E(M*.484,.18,.475,.293);v(-.502,f+.368,-.273),g();break}case 2:{let f=C(-.05,-.14,1.26,1.07,2,Ge,0,2,.06,Vt,mr);m(-.05,f,-.14,1.26,1.07,.62,mr,!0,Ge,mr),F(.373,.317,0,.283,1.219,Vt,ei,.367),a(-.05,f+.197,.405,.117,.117,.045,er,12,ll),Fe(n,-.05,f+.197,.436,.105,.022,Vt,16),v(-.51,f+.28,-.442,ei),L(-.36,.39,.53,.539,.226,mr),g(-.365);break}case 3:{r(0,.065,-.05,1.53,.12,1.45,En),m(0,.112,-.14,1.425,1.2,1.495,ei,!0,En,Pr);for(let f=0;f<8;f++)r(0,.177+f*.145,.464,1.454-f*.159,.031,.025,Yn);Je(n,0,.125,.469,.332,.545,0,Bi),s(0,1.006,.467,.302,.349,0,Ge,mo);for(let f of ti)s(.373*f,.409,.471,.19,.34,0,Ge,er,!1);v(.462,.986,-.34,"#b88962",.86),g(0,!1,!1),y(-.782,0,.477,.99,1),y(.812,0,-.62,.791,1);break}case 4:{let f=C(0,-.165,1.471,1.105,2,xf,1,3,.06,Vt,Ci);D(0,-.165,f,1.471,1.105,wa,.478),L(0,.379,1.559,.578,.286,wa);for(let M of ti)r(M*.741,.625,.393,.078,1.21,.086,Vt),E(M*.493,.751,.451,.314,Ca);v(.421,f+.27,-.39),g(0,!1);break}case 5:{C(0,-.148,1.468,1.121,1,Ca,2,3,.06,Ge,Bi),m(0,Ee(1),-.148,1.468,1.121,.496,Bi),C(-.242,.283,.683,.472,1,"#ffb0a4",-1,1),m(-.242,Ee(1),.283,.683,.472,.457,wa,!0,Ca),a(-.242,.816,.532,.086,.086,.057,er,12,ll),E(-.242,.176,.565,.425),v(.474,.998,-.317);for(let f=0;f<5;f++)l(-.675,f*.137,.432,.121),o(-.655,f*.137+.063,.52,f%2?Bi:Vt,.067);g(.493,!1);break}case 6:{C(-.229,-.13,.971,1.182,2,Ge,1,2,.06,Vt,Cc),m(-.229,Ee(2),-.13,.971,1.182,.473,Ci,!0,Ge,Cc),C(.507,-.229,.582,.954,1,Pr,-1,1),m(.507,Ee(1),-.229,.582,.954,.294,Cc,!0),v(-.514,Ee(2)+.299,-.377,En),L(-.229,.459,1.023,.575,.257,Ci);for(let f of ti)r(-.229+f*.471,.63,.462,.066,1.148,.055,En);g(0,!1,!1),y(.747,0,.492,.85,3);break}case 7:{C(-.185,-.146,1.067,1.125,1,Vt,0,2,.06,Ge,mr),C(-.244,-.281,.877,.721,1,Vt,-1,2,Ee(1),Ge,mr),I(-.22,Ee(1),.09,1.025,.344,Vt,mr),F(.393,-.187,.037,.388,1.339,Vt,mr,.102,12),c(.393,1.469,-.187,.411,.395,.416,mr,1),a(.393,1.42,-.187,.428,.435,.091,Vt,16),c(.393,1.89,-.187,.045,.055,.045,Ge),L(-.451,.411,.511,.531,.232,mr),g(-.451,!1),y(.746,0,.391,.879,2);break}case 8:{C(0,-.143,1.328,1.101,1,Pr,1,3,.06,Ge,Cc),m(0,Ee(1),-.143,1.328,1.101,.702,Cc,!0,Ge,Yn);for(let f of ti){for(let M=0;M<2;M++)r(f*(.224+M*.426),.355,.413,.052,.583,.054,Yn);d(f*.224,.655,.416,f*.439,.903,.416,.051,Yn),r(f*.656,.339,-.138,.056,.612,.068,Yn)}r(0,.616,.421,1.391,.083,.061,Yn),r(0,.967,.412,.046,.697,.04,Yn),s(0,.897,.436,.306,.351,0,Yn,mo),v(.461,1.075,-.301,En,.773),g(0,!0,!1),y(-.772,0,.348,.975,1),y(.773,0,-.559,1.116,1);break}case 9:{C(-.12,-.192,1.198,1.056,2,xo,1,2,.06,Ge,wa),D(-.12,-.192,Ee(2),1.198,1.056,wa),F(.518,.18,.019,.331,1.68,xo,Bi,.618),L(-.108,.332,.795,.558,.302,wa),I(-.388,.642,.352,.52,.17,Ge,ei),g(.1,!1);break}case 10:case 11:{for(let f of ti){let M=.383*f,S=e===10?2:f===1?3:2,_=e===10?f===1?"#be5542":"#dc704b":f===1?"#318caa":"#fcad59";if(C(M,-.118,.734,1.164,S,_,f>0?1:0,2),e===10)m(M,Ee(S),-.118,.75,1.164,.421,ei),A(M,Ee(S),.279,.318,ei,_),v(M+f*.215,Ee(S)+.374,-.238);else{m(M,Ee(S),-.118,.595,1.164,.45,Bi,!0,_);for(let P=0;P<4;P++)r(M,Ee(S)+P*.115+.05,.484,.731-.149*P,.127,.12,_),r(M,Ee(S)+P*.115+.106,.484,.752-.149*P,.031,.151,Ge);s(M,Ee(S)+.166,.547,.183,.223)}E(M-f*.183,.738,.534,.29),p(f*.566,.757,.301,.484),l(f*.16,0,.746,.203),o(f*.149,.124,.839,e===11?mf:Ca,.1)}break}case 12:{let f=C(0,-.158,1.437,1.168,3,"#ffe4ae");h(0,f,-.158,1.584,.497,1.281,ei,1.142,.848),r(0,f+.494,-.158,1.184,.06,.892,mr);for(let M of ti)A(M*.395,f+.035,.358,.331,ei),r(M*.686,.876,.429,.078,1.731,.061,Ge);I(0,Ee(1),.429,1.498,.178),L(0,.427,.492,.528,.232,mr),g(0,!1);break}case 13:{C(.31,-.366,1.791,.896,2,xo,1,3,.06,Ge,Ci),D(.31,-.366,Ee(2),1.791,.896,wa),C(-.917,-.065,.812,1.479,1,Pr,-1,2),D(-.917,-.065,Ee(1),.812,1.479,mf),L(.31,.076,1.852,.518,.35,wa);for(let f=0;f<4;f++)r(-.534+f*.563,.268,.353,.078,.529,.076,Vt);I(.304,Ee(1),.086,1.739,.276,Ge,Ci),p(.382,.535,1.859,.892,"#ebd4a7"),a(-.147,.101,.634,.303,.289,.18,Vt,12),a(-.147,.193,.634,.24,.24,.016,mo),a(-.147,.309,.634,.05,.071,.24,Ge),a(-.147,.44,.634,.125,.062,.062,Vt),c(-.147,.499,.634,.056,.072,.056,mo),y(1.147,0,.62,1.217,2),l(.862,.03,.672,.159),o(.903,.11,.799,Ca),l(-.937,0,.785,.157);break}case 14:{C(0,-.27,1.047,.838,1,Ge,0,1),D(0,-.27,Ee(1),1.047,.838,ei,.26);for(let f of ti)C(f*.823,-.115,.91,1.187,2,f>0?Ca:xf,-1,2),m(.823*f,Ee(2),-.115,.91,1.187,.455,f>0?Bi:Ci,!0,f>0?Ca:xf),a(.823*f,Ee(2)+.163,.495,.094,.094,.053,er,12,ll),I(.823*f,Ee(1),.479,.827,.179,Vt,f>0?Bi:Ci),y(f*1.292,0,.664,.94,2);p(0,.557,.363,.862),g(0,!0,!1);break}case 15:{C(0,-.328,2.097,1.489,2,"#ffd2bc",1,3,.06,Ge,Bi),h(0,Ee(2),-.328,2.22,.656,1.607,ei,1.571,.86),r(0,1.851,-.328,1.592,.072,.904,mr);for(let f of ti)F(.954*f,.248,.038,.406,1.735,"#ffc5ad",ei,.875),A(f*.393,Ee(2)+.084,.245,.382,mr),v(f*.708,1.779,-.72,En,.752),y(f*1.15,0,-.95,.971,2),l(f*.481,0,.765,.163);L(0,.416,1.058,.565,.422,Ge),I(0,.733,.416,.99,.372,Ge,Bi),g(),y(1.263,0,1.072,.877,2);break}case 16:{C(0,-.14,2.097,1.179,2,En,1,3,.06,Pr,Yn),m(0,Ee(2),-.14,2.36,1.367,.642,Yn,!0,En,Pr);for(let f of ti){s(.269*f,1.372,.556,.285,.291,0,Pr),r(f*1.074,.718,.504,.116,1.044,.137,Yn),E(.668*f,.831,.768,.542),y(f*1.28,0,-.452,1.14,1);for(let M=0;M<5;M++)r(f*1.057,.646+M*.126,-.149,.06,.036,1.187,Yn)}I(0,Ee(1),.457,2.249,.264,Yn,Pr),v(.676,1.681,-.421,Yn,.829),g(0,!1,!1);break}case 17:{C(0,-.202,2.442,1.122,1,Vt,2,5),C(-.279,-.202,1.895,1.122,1,"#ffae5e",-1,3,Ee(1)),C(-.526,-.311,1.402,.899,1,Vt,-1,3,Ee(2));for(let f=0;f<3;f++)r(-.254*f,Ee(f+1),-.203,2.556-f*.503,.084,1.226,Ge);I(-.307,Ee(1),.358,1.982,.209,Ge,En),r(-.928,1.077,.432,.313,2.041,.204,mf);for(let f=0;f<4;f++)r(-.928,1.435-.166*f,.552,.231,.071,.037,er);for(let f=0;f<3;f++)l(.997,Ee(1),.238-f*.296,.153);g(0,!1);break}case 18:{p(0,0,2.742,2.747,"#f4d9ac"),C(-.722,-.084,.943,2.276,1,Vt,0,2),C(.494,-.618,1.467,1.188,1,Ge,0,3),r(.239,.895,-.576,2.207,.51,1.091,er);for(let f=0;f<11;f++)r(-.852+f*.22,.889,-.015,.04,.528,.05,En);for(let f=0;f<6;f++)r(1.348,.889,-1.082+f*.206,.035,.528,.035,En);for(let f=0;f<2;f++)r(.239,Ee(f+1),-.576,2.32,.104,1.289,Vt);I(.216,Ee(1),-.013,2.269,.269,Ge,ei);for(let f=0;f<6;f++)l(.062+f*.207,Ee(2)+.019,-.113,.127);for(let f=0;f<4;f++)l(1.309,Ee(2)-f*.133,-.088,.125);r(.627,.048,.797,1.287,.078,.841,Ge),r(.627,.097,.797,1.142,.034,.712,"#3cd6da");for(let f=0;f<3;f++)r(.416+f*.131,.117,.642+f*.076,.212,.008,.024,"#b9ffff");y(-1.113,0,-.774,1.36,2),y(-.208,0,1.117,.858,3);break}case 19:{C(0,-.334,2.272,.824,1,Ge,2,5,.06,Yn,Bi),h(0,.628,-.334,2.711,.419,1.141,ei,2.181,.03),r(0,1.047,-.334,2.411,.089,.087,Yn);for(let f of ti){C(.863*f,.14,.641,.75,1,Ge,-1,1,.06,Yn,Bi),m(.863*f,Ee(1),.14,.697,.855,.31,ei,!0,Ge,Yn);for(let M of ti)r(.863*f+.291*M,.337,.536,.056,.584,.055,Yn);d(1.131*f,1.055,-.334,1.347*f,1.157,-.334,.062,Yn),a(f*.366,.431,.124,.109,.109,.21,Bi,10);for(let M of ti)a(f*.366,.431+.117*M,.124,.067,.067,.043,Xp)}p(0,.521,.411,.958);for(let f=0;f<3;f++)l(-1.097+f*.196,0,.713,.161);y(1.153,0,.552,1.199,3);break}case 20:{for(let f=0;f<4;f++){let M=-.91+.609*f,S=[2,4,3,2][f],_=[mf,xf,Ca,xo][f];C(M,-.195,.601,1.105,S,_,f===1?0:-1,1),r(M,Ee(S),-.195,.647,.081,1.19,Ge);for(let P=1;P<S;P++)r(M,Ee(P)+.063,.43,.417,.149,.169,Vt)}a(.043,1.004,-.651,.291,.291,1.992,Pr),a(.043,2.028,-.651,.329,.329,.091,Vt),g(-.301,!1);break}case 21:{C(-.089,-.175,1.291,1.093,3,"#ef9e64",0,2,.06,Ge,Bi),F(.406,.198,.024,.386,1.927,"#ffd09c",Ci,.606),h(-.089,Ee(3),-.175,1.442,.416,1.244,Ci,1.022,.755),A(-.38,Ee(3)+.057,.294,.391,Ci,Pr);for(let f of[1,2])I(-.393,Ee(f),.371,.571,.169);L(-.403,.373,.593,.546,.222,Ci),g(-.391,!1);break}case 22:{C(-.118,-.286,1.259,.918,4,"#c2e4dc",0,2);for(let f=0;f<4;f++){let M=Ee(f);a(.237,M+.282,.179,.404,.404,.564,er,16);for(let S=0;S<7;S++){let _=S*Math.PI/7-.646;r(.237+Math.sin(_)*.398,M+.274,.179+Math.cos(_)*.398,.039,.563,.043,Ge)}a(.237,M+.086,.179,.49,.49,.177,Vt,16),a(.237,M+.561,.179,.484,.484,.081,Vt,16)}r(-.118,Ee(4),-.286,1.355,.12,1.034,Ge),g(-.432,!1);break}case 23:{for(let f of ti)for(let M of ti)a(.616*f,.22,.604*M,.078,.084,.457,En,8);r(0,.413,0,1.513,.089,1.471,En),C(0,-.146,1.231,.942,1,"#6cb7ca",1,3,.46,Vt,wa),m(0,1.03,-.146,1.231,.942,.429,wa),I(0,.463,.369,1.453,.316,En,Ge);for(let f=0;f<5;f++)r(-.58,.084+f*.086,.939-f*.112,.361,.077,.113,En);Fe(n,.416,.647,.716,.136,.043,Bi,18);for(let f of ti)r(.416+f*.133,.647,.716,.092,.049,.092,Vt),r(.416,.647+f*.133,.716,.049,.092,.092,Vt);v(-.429,1.311,-.264,ei),y(.81,0,-.483,.895,2),l(.787,0,.438,.133);break}case 24:{C(0,-.183,1.428,1.062,2,"#9dc3d7",2,3,.06,Vt,ei),m(0,Ee(2),-.183,1.428,1.062,.664,Ci),C(-.241,.277,.782,.491,2,"#bae3dc",-1,2),m(-.241,Ee(2),.277,.782,.491,.637,mr,!0,xf),a(-.241,1.413,.535,.116,.116,.04,er,10,ll),Fe(n,-.241,1.413,.571,.105,.019,Ge);for(let f=0;f<3;f++)r(-.24+f*.152-.152,.658,.546,.099,.104,.044,Ci);v(.452,1.721,-.341),g(.474,!1);break}case 25:{p(0,-.12,1.769,1.431,En),r(0,.633,-.144,1.211,1.118,1.045,er);for(let f=0;f<6;f++)r(-.6+.24*f,.63,.384,.038,1.123,.046,En);for(let f=0;f<5;f++)r(.612,.63,-.631+.241*f,.037,1.123,.039,En);for(let f=0;f<3;f++)r(0,Ee(f),-.145,1.406,.076,1.301,Yn);m(0,Ee(2),-.144,1.214,1.041,.371,ei,!0,er,En),I(0,Ee(1),.396,1.355,.201,En,Yn),Je(n,0,.081,.389,.315,.478,0,Yn),y(-.739,0,.362,1.385,1),y(.737,0,-.682,1.665,1),g(0,!1,!1);break}case 26:{a(0,.441,-.134,.39,.574,.882,"#ffdda7",14),c(0,1.084,-.134,.824,.556,.822,Bi,1),a(0,.871,-.134,.777,.63,.091,Ge,20);for(let f=0;f<9;f++){let M=f*2*Math.PI/9,S=f%2?.616:.439;c(Math.cos(M)*S,1.084+.554*Math.sqrt(1-(S/.824)**2),Math.sin(M)*S-.134,.105,.067,.102,Vt)}Je(n,0,.017,.381,.325,.495,0,Yn);for(let f of ti){let M=.369*f;s(M,.398,.198,.257,.266,f*.804,En,mo),l(.453*f,0,.227,.149),c(.636*f,.253,.388,.18,.133,.184,f===1?mf:Ca),a(.636*f,.127,.388,.074,.096,.241,Ge)}a(.501,.451,-.182,.127,.127,.055,mo,12,0,ll),g(0,!1,!1);break}case 27:{C(-.239,-.226,.947,1.175,2,"#ae4336",0,2,.06,Ge,En),C(.531,-.203,.545,1.091,1,"#eb8352",-1,1),m(.531,Ee(1),-.203,.545,1.091,.269,Ci,!0),r(-.241,1.321,-.226,.947,.452,1.175,"#ae4336",0,0,.225),r(-.241,1.583,-.226,1.17,.1,1.334,ei,0,0,.225),r(-.241,1.367,.367,.797,.134,.042,mo),v(.024,1.718,-.462,ei),I(-.204,Ee(1),.363,1.119,.253,Ge,En);for(let f=0;f<2;f++)r(-.719+f*1.091,.328,.595,.081,.605,.075,En);g(-.473,!1,!1),y(.731,0,.533,.799,1);break}case 28:{for(let f=0;f<3;f++){let M=-.776+f*.776,S=f+2;C(M,-.279,.786,1.107,S,[xo,Ca,xf][f],f===1?0:-1,2),r(M,Ee(S),-.279,.863,.071,1.159,Vt);for(let _=1;_<S;_++)r(M,Ee(_),.373,.8,.047,.229,Vt),r(M,Ee(_)+.081,.472,.763,.15,.047,Ci)}L(-.043,.272,1.272,.551,.314,Ci),g(-.177,!1);break}case 29:{C(0,-.175,1.345,1.161,5,"#6998bc",1,3,.06,Ge);for(let f of ti)r(.647*f,1.474,.414,.073,2.858,.071,Ge),r(f*.54,2.938,-.274,.245,.253,.495,ei);for(let f=1;f<5;f++)I(0,Ee(f),.404,.43,.177,Vt,ei);r(0,Ee(5),-.175,1.493,.091,1.277,Ge),r(0,Ee(5)+.055,-.175,1.365,.042,1.149,ei),g(0,!1);break}case 30:{C(-.328,-.217,1.735,1.054,4,"#f17f67",1,3),C(.896,-.103,.713,1.294,3,Ge,-1,2);for(let f=1;f<4;f++)r(-.328,Ee(f),.472,1.928,.074,.36,Ge),r(-.328,Ee(f)+.104,.629,1.871,.18,.056,Ge),E(-.799,Ee(f)+.134,.696,.545,xo);r(-.328,Ee(4),-.087,1.939,.123,1.447,Vt),r(.896,Ee(3),-.103,.796,.086,1.376,ei),y(.924,Ee(3)+.029,.116,.649,3),g(-.328,!1);break}case 31:{for(let f=0;f<3;f++){let M=2.466-f*.506,S=2.073-f*.351,_=-.122-f*.195,P=Ee(f*2);r(0,P+oa,_,M,1.139,S,"#477699");for(let U=0;U<=6;U++)r(M*(U/6-.5),P+oa,_+S/2,.061,1.139,.066,En);for(let U=0;U<=4;U++)r(M/2,P+oa,_+S*(U/4-.5),.062,1.139,.063,Pr);r(0,P+oa,_,M+.082,.09,S+.093,Ge),r(0,P+2*oa,_,M+.164,.117,S+.173,Vt);for(let U=0;U<7;U++)l(M*(U/7-.42),P+1.18,_+S/2-.063,.136);y(M/2-.094,P+1.17,_+S/2-.188,.58,f%2?2:3)}Je(n,0,.042,.926,.421,.511),g(0,!1,!1);break}case 32:{for(let f=0;f<2;f++){let M=f===0?-.578:.578,S=f===0?.191:-.402,_=f===0?5:7,P=.713;a(M,Ee(_)/2,S,P,P,Ee(_),f===0?"#4789ad":"#39789a",18);for(let U=1;U<=_;U++)a(M,Ee(U),S,.787,.787,.093,Ge,18),a(M,Ee(U)-.141,S,.742,.742,.107,mo,18);for(let U=0;U<12;U++){let B=U*Math.PI/6;r(M+P*Math.sin(B),Ee(_)*.5,S+P*Math.cos(B),.045,Ee(_),.062,Pr,B)}a(M,Ee(_)+.16,S,.419,.451,.334,Vt,18),a(M,Ee(_)+.361,S,.473,.473,.086,Ci,18)}r(.006,.343,.429,1.168,.617,.867,Ge),r(.006,.686,.429,1.391,.104,.927,Ci),Je(n,0,.042,.872,.431,.512),p(0,1.123,.629,.671),y(1.081,0,.653,1.134,2),y(.794,0,.759,.695,2),l(-.694,0,1.184,.191);break}}}var Gp=[],fl=Math.PI,vi=fl/2,bt="#fff4d9",$i="#ffe1ac",_i="#fffdf5",Dt="#ffb438",gf="#dc7627",is="#ba4230",$t="#ed4b37",Pa="#cd3159",Oi="#ff8ca3",oh="#ffd1c7",sh="#865692",la="#415575",Rr="#387ca3",Ra="#87dbe7",di="#129b99",ns="#82d9b4",go="#95ce43",Jr="#4c993b",qt="#98532e",Lr="#cc8750",Qr="#59373a",tr="#273c54",Pc="#4e93ad",Mf="#b2c6cd",Pt=[-1,1],je=(n,e)=>{for(let t=0;t<n;t++)e(t-(n-1)/2,t)};function Hn(n,e,t,i,r){Gp.push({id:n,name:e,w:t,d:i,build:r})}function ki(n,e=2,t=2,i="#f1d5ad"){at(n,0,0,e-.04,t-.04,i,.035),u(n,0,.04,t/2-.09,e-.06,.012,.1,bt)}function xr(n,e,t,i,r,a,s=.24,o=9,l=bt){je(o,(c,d)=>{let h=d%2?l:a;u(n,e+c*r/o,t-.057,i+s*.49,r/o,.055,s+.027,h,0,.37),k(n,e+c*r/o,t-.12,i+s*.97,r/o*.494,r/o*.494,.052,h,10,vi)})}function rs(n,e,t,i=$t,r=.04){k(n,e,r+.08,t,.115,.077,.16,is,8),k(n,e,r+.15,t,.125,.125,.046,Lr,8),St(n,e,r+.14,t,.13,Jr),sn(n,e,r+.25,t,i,.069)}function bf(n,e,t,i,r=is){u(n,e,t,i,.16,.52,.17,r),u(n,e,t+.24,i,.215,.074,.225,bt),u(n,e,t+.283,i,.12,.018,.125,Qr)}function nr(n,e,t,i,r,a,s,o){u(n,e,a/2,t-r/2,i,a,r,s),u(n,e,.109,t-r/2,i+.032,.137,r+.036,o),u(n,e,.664,t-r/2,i+.05,.083,r+.05,o),u(n,e,.721,t-r/2,i+.075,.045,r+.07,bt),Je(n,e+i*.285,.048,t,.285,.505,0,o),pt(n,e-i*.15,.374,t,i*.542,.36,0,bt,Pc,!1);for(let l of Pt)u(n,e-i*.15+l*i*.09,.369,t+.032,.022,.344,.02,bt),u(n,e+l*(i/2-.035),.36,t+.014,.084,.53,.048,o),pt(n,e+l*i/2,.371,t-r*.49,r*.51,.36,l*vi,bt,Pc);u(n,e+i*.28,.051,t+.097,.43,.04,.192,_i)}function cl(n,e,t,i,r,a,s,o=bt){je(s,l=>pt(n,e+l*(r/s),t,i,Math.min(r/s*.65,.31),.329,0,o));for(let l of Pt)je(2,c=>pt(n,e+l*r/2,t,i-a/2+c*a*.45,.267,.329,l*vi,o))}function yi(n,e,t,i,r,a,s=.055,o=16){k(n,e,t,i,r,r,s,a,o,vi)}function Rc(n,e,t,i,r=.045){u(n,e,r+.058,t,.37,.112,.238,Lr),u(n,e,r+.106,t,.386,.035,.254,qt);for(let a of Pt)je(3,s=>H(n,e+s*.114,r+.155,t+a*.055,.066,.066,.066,i))}function o4(n,e,t,i){k(n,e,.283,t,.22,.22,.038,bt),k(n,e,.162,t,.038,.07,.218,qt),k(n,e,.46,t,.018,.018,.832,qt),k(n,e,.914,t,.04,.433,.16,i),k(n,e,.819,t,.431,.436,.042,bt),H(n,e,1.01,t,.042,.044,.042,Dt);for(let r of Pt)k(n,e,.113,t+r*.315,.055,.074,.14,qt,8),k(n,e,.197,t+r*.315,.112,.112,.042,i,8),u(n,e,.272,t+r*.414,.182,.19,.032,qt)}function fh(n,e,t){let i=V(n,e,.04,t,-.2);u(i,0,.165,-.08,.225,.36,.043,qt,0,.4),u(i,0,.165,.033,.225,.36,.043,Lr,0,-.25),u(i,0,.183,.056,.184,.272,.012,tr,0,-.25),je(3,r=>u(i,0,.208+r*.051,.059-r*.013,.114+r*.018,.013,.012,bt))}Hn("bakery","\u9EA6\u7A57\u9762\u5305\u623F",2,2,n=>{ki(n),nr(n,0,.392,1.54,1.18,1.065,"#ffcf77",qt),en(n,0,1.057,-.198,1.56,.621,1.203,$i);for(let t of Pt)u(n,t*.415,1.376,-.198,1.106,.107,1.398,is,0,0,-t*.66),u(n,t*.415,1.412,-.198,1.109,.072,1.431,$t,0,0,-t*.66),u(n,t*.415,1.378,.534,1.105,.067,.047,bt,0,0,-t*.66),je(5,i=>u(n,t*.435,1.432,-.19+i*.257,1.095,.052,.029,"#ff7b45",0,0,-t*.66));bf(n,.505,1.51,-.53),xr(n,-.05,.781,.419,1.625,is,.268,11);let e=V(n,0,1.088,.515);je(7,t=>{let i=V(e,t*.119,-t*t*.023,-t*t*.005,0,0,-t*.316),r=.175-Math.abs(t)*.033;k(i,0,0,0,r+t*.009,r-t*.009,.148,Dt,10,0,vi),k(i,0,0,0,r+.005,r+.005,.075,"#ef9135",10,0,vi)}),u(n,-.359,.154,.73,.735,.196,.275,Lr);for(let t of Pt)u(n,-.359,.252,.73+t*.123,.75,.051,.033,qt);je(5,t=>H(n,-.359+t*.139,.268,.73,.079,.08,.151,Dt)),rs(n,.817,.688)});Hn("icecream","\u5F69\u8679\u51B0\u6DC7\u6DCB\u5C4B",2,2,n=>{ki(n,2,2,"#ffe3ca"),nr(n,0,.285,1.48,1.015,.78,oh,Pa),u(n,0,.812,-.225,1.71,.129,1.23,Oi),u(n,0,.886,-.225,1.627,.064,1.14,_i),k(n,-.056,1.121,-.18,.267,.101,.473,gf);for(let e=0;e<4;e++)k(n,-.056,1+e*.104,-.18,.166+e*.036,.156+e*.036,.051,Dt);k(n,-.056,1.358,-.18,.297,.297,.085,Dt),H(n,-.195,1.521,-.116,.266,.245,.267,Oi,1),H(n,.103,1.513,-.25,.26,.231,.262,ns,1),H(n,-.055,1.771,-.195,.267,.239,.268,bt,1),H(n,.01,1.996,-.189,.104,.098,.105,$t),ee(n,.01,2.041,-.189,.077,2.218,-.189,.024,Jr),xr(n,0,.73,.309,1.714,Oi,.297,11),u(n,-.245,.19,.533,.973,.307,.33,ns),u(n,-.245,.351,.533,1.012,.058,.389,_i),je(4,(e,t)=>H(n,-.244+e*.211,.424,.523,.106,.092,.122,[Oi,Dt,sh,ns][t])),fh(n,.762,.65)});Hn("cafe","\u9633\u5149\u9732\u53F0\u5496\u5561\u9986",3,2,n=>{ki(n,3),nr(n,-.545,.239,1.498,1.018,1.297,$i,di),cl(n,-.545,1.003,.239,1.498,1.018,3),et(n,-.545,1.29,-.27,1.717,.409,1.227,la,1.356,.639),u(n,-.545,1.7,-.27,1.376,.056,.662,Rr),bf(n,-1.013,1.794,-.442),xr(n,-.545,.731,.272,1.64,di,.293,11),u(n,-.538,1.288,.313,.388,.183,.105,qt),k(n,-.55,1.414,.371,.218,.15,.251,_i),k(n,-.55,1.541,.371,.191,.191,.012,Qr),Fe(n,-.34,1.427,.373,.083,.029,_i,12),k(n,-.55,1.295,.371,.271,.268,.038,_i),u(n,.831,.068,-.023,1.099,.067,1.724,Lr),je(10,e=>u(n,.831,.108,-.023+e*.165,1.091,.022,.15,"#e6a972"));for(let e of Pt)o4(n,.817,e*.452,e>0?Dt:di),u(n,1.395,.22,e*.492,.045,.325,.694,qt),u(n,1.395,.388,e*.492,.069,.034,.725,$i);fh(n,-.675,.746),rs(n,-1.185,.673,Pa)});Hn("florist","\u94C3\u5170\u82B1\u94FA",2,2,n=>{ki(n),nr(n,-.219,.214,1.163,.968,.814,oh,di),et(n,-.219,.812,-.27,1.32,.527,1.131,Oi,.594,.411),u(n,.621,.318,-.22,.511,.58,1.057,Ra),en(n,.621,.604,-.22,.549,.225,1.108,di);for(let e of Pt)u(n,.624+e*.216,.341,.322,.036,.593,.037,_i);xr(n,-.228,.664,.247,1.316,ns,.209,7),je(8,e=>{let t=e*fl/4;H(n,-.216+.193*Math.cos(t),1.053+.193*Math.sin(t),.279,.133,.128,.091,_i)}),H(n,-.216,1.054,.36,.131,.129,.093,Dt),je(5,(e,t)=>rs(n,e*.392,.74,[Oi,Dt,$t,Oi,Pa][t]));for(let e of Pt)rs(n,.614+e*.165,.469,Dt)});Hn("books","\u65E7\u5DF7\u4E66\u5C40",2,2,n=>{ki(n),nr(n,-.129,.4,1.289,1.207,1.95,"#db7c4d",la);for(let e of[1.027,1.611])cl(n,-.129,e,.4,1.289,1.207,3),u(n,-.129,e+.257,-.2,1.352,.071,1.26,$i);en(n,-.129,1.915,-.2,1.439,.534,1.366,la),yi(n,-.129,2.081,.495,.135,$i),yi(n,-.129,2.081,.528,.097,Pc),xr(n,-.13,.712,.425,1.377,la),u(n,.645,1.723,.318,.467,.052,.054,qt),je(4,(e,t)=>{u(n,.746,1.324+e*.15,.32,.327,.142,.232,[$t,di,Dt,Pa][t]),u(n,.748,1.324+e*.15,.435,.278,.093,.016,bt)}),u(n,-.37,.256,.752,.722,.337,.174,qt),je(9,(e,t)=>u(n,-.369+e*.073,.44,.75,.064,.194+t%3*.025,.16,[di,Dt,Pa,la][t%4])),rs(n,.761,.693,Dt)});Hn("pizzeria","\u67F4\u706B\u62AB\u8428\u5E97",2,2,n=>{ki(n),nr(n,0,.173,1.616,.914,.95,$i,Jr),et(n,0,.937,-.287,1.818,.317,1.114,is,1.078,.028),bf(n,.516,1.296,-.43),xr(n,0,.685,.2,1.756,$t,.21,11),yi(n,0,1.07,.268,.335,gf,.076),yi(n,0,1.07,.318,.289,"#ffdc63"),je(6,e=>{let t=e*fl/3;yi(n,.205*Math.cos(t),1.07+.201*Math.sin(t),.354,.062,$t,.019,8)}),yi(n,0,1.07,.357,.063,is,.018,8),o4(n,-.511,.548,$t),rs(n,.789,.614)});Hn("diner","\u6D77\u98CE\u6C49\u5821\u5C4B",2,2,n=>{ki(n),nr(n,0,.316,1.61,1.047,.769,bt,$t);for(let e of Pt)k(n,e*.623,.453,.318,.192,.192,.668,Ra);je(3,(e,t)=>u(n,0,.769+e*.083,-.146,1.905,.083,1.497,t===1?_i:$t)),k(n,0,.95,-.126,.441,.402,.123,Dt),k(n,0,1.063,-.126,.456,.472,.117,Qr),u(n,0,1.126,-.126,.747,.05,.745,Dt,.184),k(n,0,1.175,-.126,.471,.471,.061,go,9),k(n,0,1.244,-.126,.435,.435,.096,$t),H(n,0,1.346,-.126,.509,.254,.504,Dt,1),je(7,e=>H(n,.313*Math.sin(e*.931),1.541,-.126+.186*Math.cos(e*1.254),.033,.021,.058,bt)),je(4,e=>{k(n,e*.307,.187,.686,.035,.064,.289,Mf),k(n,e*.307,.342,.686,.123,.123,.075,$t)})});Hn("fishmarket","\u6E14\u4EBA\u9C9C\u5E02",3,2,n=>{ki(n,3,2,"#d7d8ca"),nr(n,-.755,.229,1.225,1.04,.774,ns,Rr),en(n,-.755,.759,-.29,1.381,.565,1.231,Rr);for(let e of Pt)ee(n,-.755,1.346,.359,-.755+e*.682,.765,.359,.073,bt);u(n,.645,.691,-.25,1.626,.085,1.31,la),je(9,(e,t)=>u(n,.647+e*.171,.785,-.257,.168,.054,1.434,t%2?bt:Rr,0,.155));for(let e of Pt)u(n,1.315,.349,-.24+e*.535,.084,.677,.084,qt);je(3,e=>{u(n,.64+e*.477,.187,.441,.46,.293,.436,Lr),u(n,.64+e*.477,.333,.441,.432,.053,.403,Ra),je(3,(t,i)=>H(n,.64+e*.477+t*.124,.397,.45,.056,.045,.17,i%2?Mf:Pc))}),H(n,-.77,1.013,.396,.329,.165,.073,Ra),k(n,-1.124,1.027,.398,.15,.017,.184,Ra,3,0,vi),yi(n,-.61,1.034,.461,.034,tr,.031,8),je(2,e=>Rc(n,-.779+e*.421,.628,$t))});Hn("boutique","\u73AB\u7470\u88C1\u7F1D\u94FA",2,2,n=>{ki(n),nr(n,0,.324,1.558,1.101,1.429,oh,Pa),cl(n,0,1.059,.324,1.558,1.101,3),u(n,0,1.372,-.226,1.713,.091,1.247,bt),et(n,0,1.418,-.226,1.768,.609,1.291,la,1.313,.751),u(n,0,2.038,-.226,1.358,.067,.801,tr);for(let e of Pt)u(n,e*.428,1.584,.313,.389,.364,.239,bt),pt(n,e*.428,1.585,.432,.234,.226),en(n,e*.428,1.758,.319,.459,.166,.335,Pa),rs(n,e*.754,.673,Oi);xr(n,0,.741,.36,1.799,Oi,.262,13),u(n,-.249,.836,.386,.689,.214,.074,Pa);for(let e of Pt)k(n,-.25+e*.11,.85,.456,.115,.028,.191,oh,6,0,e===1?-vi:vi);H(n,-.25,.851,.466,.079,.081,.05,Dt)});Hn("fruit","\u9C9C\u679C\u5546\u5E97",2,2,n=>{ki(n),nr(n,0,.13,1.59,.969,.829,"#fff09b",Jr),et(n,0,.809,-.354,1.788,.285,1.19,Jr,1.038,.64),xr(n,0,.733,.17,1.765,go,.321,11),H(n,0,1.256,-.163,.417,.405,.42,"#ff951c",1),ee(n,0,1.598,-.162,.061,1.793,-.162,.048,qt),H(n,.197,1.711,-.167,.221,.066,.104,Jr),je(4,(e,t)=>{u(n,e*.419,.12,.506,.4,.181,.369,qt),Rc(n,e*.419,.49,[$t,go,Dt,Pa][t],.212)}),Rc(n,-.571,.797,Dt)});Hn("musicshop","\u7559\u58F0\u5531\u7247\u884C",2,2,n=>{ki(n),nr(n,0,.304,1.482,1.059,1.29,"#e5a88c",tr),cl(n,0,1.002,.304,1.482,1.059,3,$i),u(n,0,1.324,-.227,1.675,.16,1.274,tr),u(n,0,1.407,-.227,1.72,.062,1.29,Dt),u(n,-.104,1.535,-.174,.826,.21,.677,qt),k(n,-.104,1.662,-.17,.295,.295,.036,tr,24),k(n,-.104,1.691,-.17,.094,.094,.029,$t),ee(n,-.364,1.66,-.415,-.364,2.005,-.415,.089,Dt);let e=V(n,-.36,1.993,-.404,.871,.94);k(e,0,.152,0,.111,.047,.34,gf),k(e,0,.463,0,.381,.104,.39,Dt),k(e,0,.664,0,.323,.321,.015,gf),k(e,0,.677,0,.142,.142,.015,Qr),xr(n,0,.761,.336,1.683,tr,.268);for(let t of Pt)yi(n,t*.565,.837,.377,.147,tr),yi(n,t*.565,.837,.415,.051,$t),rs(n,t*.781,.684,Dt)});function s4(n,e,t,i,r,a){let s=V(n,e,t,i);s.scale.setScalar(a);for(let o of Pt)Fe(s,o*1.62,0,0,1,.169,tr,16),yi(s,o*1.62,0,0,.19,Mf,.16,8),ee(s,o*1.62,0,0,o*.617,1.56,0,.18,r),ee(s,0,.097,0,o*.617,1.56,0,.18,r);u(s,0,1.49,0,1.32,.186,.18,r),u(s,-.82,.066,0,1.67,.166,.17,r),u(s,-.679,1.637,0,.983,.3,.31,tr),u(s,.671,1.852,0,.234,.606,.19,r),u(s,.734,2.17,0,.795,.195,.18,tr)}Hn("bikes","\u5355\u8F66\u5DE5\u574A",2,2,n=>{ki(n),u(n,0,.451,-.251,1.67,.87,1.107,"#eebf7e"),u(n,0,.941,-.252,1.82,.174,1.302,di,0,.141),u(n,0,1.002,-.252,1.842,.052,1.318,ns,0,.141),pt(n,.835,.424,-.243,.589,.326,vi),Je(n,.526,.043,.302,.344,.596,0,di),u(n,-.231,.411,.312,.961,.746,.066,bt),u(n,-.231,.391,.353,.898,.69,.034,tr),je(3,e=>u(n,-.231,.637+e*.055,.393,.929,.048,.038,Mf)),s4(n,-.211,.22,.731,Dt,.151),u(n,0,1.149,.012,1.183,.241,.119,qt),s4(n,0,1.319,.079,$t,.206),fh(n,.761,.728)});Hn("sweets","\u7CD6\u971C\u5C0F\u5C4B",2,2,n=>{ki(n),nr(n,0,.271,1.374,.958,.817,Lr,Pa),en(n,0,.812,-.208,1.425,.849,.987,qt);for(let e of Pt)u(n,e*.394,1.231,-.219,1.237,.159,1.253,Oi,0,0,-e*.875),je(6,t=>H(n,e*.805,.799,-.216+t*.216,.11,.125,.126,_i)),je(6,(t,i)=>H(n,e*(.423+t*.152),1.303-t*.18,.429,.121,.126,.085,i%2?_i:$t)),k(n,e*.741,.403,.683,.029,.029,.737,qt,8),yi(n,e*.741,.86,.683,.174,ns),yi(n,e*.741,.86,.717,.108,_i),yi(n,e*.741,.86,.749,.055,Oi);xr(n,0,.727,.3,1.303,Oi),yi(n,0,1.178,.361,.211,_i),yi(n,0,1.178,.41,.159,Ra),je(5,(e,t)=>H(n,0,1.692,-.228+e*.234,.132,.138,.123,[Dt,ns,Oi,Pa,ns][t]))});Hn("tea","\u9752\u7AF9\u8336\u5BEE",2,2,n=>{ki(n,2,2,"#e0d3b5"),nr(n,0,.382,1.43,1.117,1.255,bt,qt),cl(n,0,1.016,.382,1.43,1.117,3,qt);for(let e of Pt)u(n,e*.665,.719,.421,.085,1.356,.102,qt),k(n,e*.519,.539,.622,.111,.111,.214,$t,8),k(n,e*.519,.549,.622,.063,.063,.368,Dt,8),k(n,e*.519,.359,.622,.022,.021,.151,$t,8),rs(n,e*.767,.782);for(let e of[.684,1.279])et(n,0,e,-.082,1.885,.134,1.792,la,1.412,1.202),u(n,0,e+.015,-.082,1.873,.043,1.785,di),je(11,t=>ee(n,t*.154,e+.021,.797,t*.128,e+.16,.516,.036,Rr));et(n,0,1.389,-.082,1.509,.273,1.301,di,.931,.014),u(n,0,1.667,-.082,1.277,.077,.089,la),u(n,0,.782,.732,.451,.205,.047,qt),H(n,0,.795,.768,.129,.053,.036,go)});Hn("toys","\u79EF\u6728\u73A9\u5177\u57CE",2,2,n=>{ki(n),nr(n,0,.274,1.567,1.079,.872,Dt,$t),u(n,0,.891,-.247,1.761,.093,1.231,Rr);for(let e of Pt)k(n,e*.55,1.162,.073,.257,.257,.473,e===1?Oi:Rr,8),k(n,e*.55,1.611,.073,.019,.334,.493,$t,8),H(n,e*.55,1.887,.073,.063,.067,.063,Dt),k(n,e*.551,.135,.687,.132,.132,.22,Rr,8),u(n,e*.551,.285,.687,.123,.115,.192,$t);u(n,0,1.115,-.3,1.155,.446,.634,$i),je(4,(e,t)=>u(n,e*.318,1.396,-.3,.197,.172,.633,t%2?$t:Dt)),H(n,0,1.589,-.163,.376,.36,.323,"#b6683d",1);for(let e of Pt)H(n,e*.269,1.852,-.203,.133,.131,.118,Lr),H(n,e*.133,1.621,.106,.043,.06,.051,tr);H(n,0,1.481,.15,.165,.124,.092,$i),H(n,0,1.513,.232,.066,.044,.057,Qr),xr(n,0,.762,.301,1.622,Rr)});Hn("surf","\u6D6A\u82B1\u51B2\u6D6A\u5C4B",2,2,n=>{ki(n,2,2,"#ebc38b"),nr(n,-.171,.214,1.198,.947,.947,ns,Rr),u(n,-.183,.978,-.268,1.449,.122,1.191,Dt,0,-.207),je(9,e=>u(n,-.187+e*.165,1.037,-.265,.038,.039,1.218,bt,0,-.207)),je(3,(e,t)=>{let i=V(n,.629+e*.151,.712,.021+e*.381,.665,-.123,-.115);H(i,0,0,0,.184,.713,.048,[$t,Dt,di][t],1),u(i,0,0,.049,.039,1.029,.012,_i),u(i,0,-.298,.047,.294,.094,.016,_i)}),Fe(n,-.407,.865,.273,.178,.057,$t,16),je(4,e=>u(n,-.407+.178*Math.sin(e*vi),.865+.178*Math.cos(e*vi),.279,.119,.129,.119,bt)),fh(n,-.61,.672)});Hn("hotel","\u851A\u84DD\u6E7E\u5927\u9152\u5E97",3,2,n=>{ki(n,3),nr(n,0,.253,2.567,1.031,2.707,"#ffdea4",di);for(let e of[1.017,1.631,2.245])cl(n,0,e,.253,2.567,1.031,5),u(n,0,e+.253,-.262,2.644,.09,1.101,bt),je(3,t=>{u(n,t*.956,e-.219,.38,.555,.072,.267,bt),u(n,t*.956,e-.057,.491,.541,.066,.042,di),je(4,i=>u(n,t*.956+i*.133,e-.133,.486,.033,.123,.036,bt))});et(n,0,2.615,-.262,2.832,.543,1.292,Rr,2.234,.704),u(n,0,3.155,-.262,2.29,.058,.765,di),je(3,e=>{u(n,e*.697,2.805,.311,.412,.321,.257,bt),pt(n,e*.697,2.793,.447,.29,.213),en(n,e*.697,2.946,.301,.49,.188,.337,di)}),u(n,.73,.669,.528,.899,.121,.519,di),u(n,.73,.617,.528,.927,.043,.548,Dt);for(let e of Pt)k(n,.73+e*.377,.34,.738,.038,.038,.569,Dt,8),rs(n,e*1.273,.623,Oi);k(n,0,3.534,-.231,.019,.019,.779,Dt,8),u(n,.26,3.767,-.231,.519,.226,.033,$t),xr(n,-.55,.713,.279,1.493,di)});Hn("market","\u5F69\u7BF7\u5927\u96C6\u5E02",3,3,n=>{ki(n,3,3),u(n,0,.642,-.568,2.554,1.226,1.34,$i);for(let e of Pt){let t=e*.63;en(n,t,1.248,-.57,1.397,.459,1.546,Ra);for(let i of Pt)je(6,r=>ee(n,t,1.739,-.57+r*.296,t+i*.714,1.243,-.57+r*.296,.062,di)),u(n,t+i*.549,.688,.14,.131,1.27,.169,di);u(n,t,.671,.103,.982,1.156,.066,tr),yi(n,t,1.404,.241,.121,Dt),pt(n,e*1.279,.762,-.592,.976,.641,vi*e,di)}u(n,0,1.236,-.57,2.789,.093,1.556,di),je(3,(e,t)=>{let i=e*.933,r=[$t,Jr,Dt][t];xr(n,i,.848,.419,.873,r,.616,7);for(let a of Pt)u(n,i+a*.378,.419,.924,.053,.771,.052,qt);u(n,i,.212,1.007,.855,.352,.379,Lr),u(n,i,.359,1.007,.905,.064,.419,r);for(let a of Pt)Rc(n,i+a*.206,1.024,a===1?r:go,.397)}),je(6,(e,t)=>u(n,e*.44,1.179,.288,.128,.308,.055,[$t,go,Dt][t%3]))});Hn("lodge","\u96EA\u677E\u65C5\u9986",3,2,n=>{at(n,-.31,.633,.524,.716),u(n,-.311,.719,-.205,1.895,1.398,1.146,qt),je(9,e=>u(n,-.311,.691+e*.146,-.205,1.916,.092,1.164,Lr)),cl(n,-.311,1.067,.389,1.897,1.139,3),Je(n,-.311,.027,.382,.346,.629,0,Qr),en(n,-.311,1.378,-.205,1.928,.67,1.169,$i);for(let e of Pt)u(n,-.311+e*.534,1.696,-.205,1.373,.156,1.522,is,0,0,-e*.601),u(n,-.311+e*.534,1.789,-.205,1.371,.062,1.495,$t,0,0,-e*.601),pt(n,-.311+e*.591,.416,.397,.369,.363),ee(n,-.311,2.054,.395,-.311+e*.77,1.428,.395,.076,qt),He(n,1.039,0,e*.412,e===1?1.064:1.283,1),St(n,-.31+e*.821,0,.717,.186);u(n,-.311,.794,.532,1.931,.103,.301,$i),je(12,e=>u(n,-.311+e*.159,.918,.666,.085,.237,.048,qt)),u(n,-.311,1.029,.666,1.933,.055,.083,Qr),bf(n,-.873,1.891,-.545,Mf)});function Lc(n,e,t,i,r,a,s,o=.812){u(n,e,o*.5,t,i,o,r,a),u(n,e,.095,t,i+.041,.167,r+.041,$i),en(n,e,o-.018,t,i+.131,.483,r+.164,s),Je(n,e,.028,t+r*.5,.324,.522,0,qt);for(let l of Pt)pt(n,e+l*i*.31,o*.512,t+r*.5,.235,.272),pt(n,e+l*i*.5,o*.512,t,.333,.297,vi*l),u(n,e+l*(i*.5-.027),o*.502,t+r*.5,.08,o,.069,bt),ee(n,e,o+.488,t+r*.5+.086,e+l*(i*.5+.095),o-.042,t+r*.5+.086,.051,bt);yi(n,e,o+.171,t+r*.5+.091,.119,bt),yi(n,e,o+.171,t+r*.5+.121,.085,Pc),at(n,e,.5*(1+t+r*.5),.472,1-t-r*.5)}function lh(n,e,t,i){je(5,r=>u(n,e+r*i/4,.161,t,.074,.322,.074,bt));for(let r of[.112,.266])u(n,e,r,t,i,.059,.051,$i)}Hn("farmglass","\u6668\u9732\u6E29\u5BA4",2,2,n=>{at(n,0,0,1.779,1.825);for(let e of Pt){let t=e*.412;u(n,t,.351,-.23,.787,.635,1.13,Ra),u(n,t,.119,-.23,.814,.188,1.16,Jr),en(n,t,.651,-.23,.845,.345,1.172,"#b5efeb");for(let i of Pt)je(5,r=>{let a=-.229+r*.291;u(n,t+i*.411,.423,a,.045,.548,.045,bt),ee(n,t+i*.417,.675,a,t,1.026,a,.047,bt)}),pt(n,t+i*.173,.439,.356,.283,.439,0,bt,Ra,!1);u(n,t,1.018,-.23,.051,.059,1.229,Jr),u(n,t,.084,.666,.695,.137,.432,Lr);for(let i of Pt)je(3,(r,a)=>sn(n,t+r*.202,.149,.66+i*.088,[$t,Dt,Oi][a],.109))}});Hn("barn","\u7EA2\u5C4B\u9876\u8C37\u4ED3",3,2,n=>{at(n,-.34,.627,1.214,.746);let e=V(n,-.348,0,-.237);u(e,0,.496,0,1.608,.992,1.167,is),et(e,0,.976,0,1.611,.584,1.169,$t,.985,1.169),en(e,0,1.541,0,.994,.271,1.171,$t),je(12,t=>u(e,t*.132,.51,.585,.026,.968,.019,$t)),u(e,0,.409,.62,.907,.808,.059,bt),u(e,0,.392,.654,.827,.781,.032,$t);for(let t of Pt){let i=t*.21;for(let r of Pt)ee(e,i-r*.183,.036,.68,i+r*.183,.75,.68,.045,bt);u(e,t*.765,.497,.573,.103,1.009,.113,bt),u(e,t*.667,1.267,0,.754,.091,1.411,la,0,0,-t*1.063),u(e,t*.241,1.709,0,.647,.099,1.426,la,0,0,-t*.486),ee(e,t*.844,.953,.722,t*.503,1.577,.722,.067,bt),ee(e,t*.503,1.577,.722,0,1.839,.722,.067,bt),je(2,r=>pt(e,t*.809,.568,r*.538,.321,.337,t*vi))}u(e,0,.405,.683,.046,.804,.038,bt),u(e,0,.973,.607,1.697,.083,.078,bt),pt(e,0,1.283,.593,.391,.369),k(n,.909,.981,-.332,.407,.407,1.962,$i,16),je(5,t=>k(n,.909,.996+t*.452,-.332,.425,.425,.057,is,16)),H(n,.909,1.957,-.332,.449,.383,.447,Rr,1),k(n,.909,1.97,-.332,.444,.444,.098,la,16);for(let t of Pt)yi(n,.879+t*.202,.2,.543,.201,Dt,.431,10);yi(n,.879,.536,.543,.201,"#ffcf57",.425,10),lh(n,.977,.873,.849)});Hn("dairy","\u767D\u4E91\u5976\u725B\u573A",3,2,n=>{Lc(n,-.575,-.237,1.414,1.074,bt,Rr,.929);for(let t of Pt){let i=-.369+t*.284;k(n,.52,.462,i,.268,.268,.852,_i),k(n,.52,.916,i,.126,.268,.139,_i),k(n,.52,1.042,i,.136,.136,.125,Rr),k(n,.52,.654,i,.274,.274,.189,Ra)}lh(n,.66,.826,1.447);let e=V(n,.721,.023,.346,-.281);u(e,0,.242,0,.512,.281,.258,_i);for(let t of Pt){for(let i of Pt)u(e,t*.183,.089,i*.081,.088,.176,.09,Qr);H(e,t*.116,.284,.128,.091,.101,.025,tr),u(e,.253,.425,t*.15,.108,.065,.111,Qr)}u(e,.262,.368,0,.214,.24,.241,bt),u(e,.364,.343,0,.098,.12,.222,Oi),H(e,.333,.419,.117,.021,.023,.026,tr),He(n,1.112,0,-.545,.901),St(n,-1.145,0,.579,.233)});Hn("orchard","\u7EA2\u82F9\u679C\u679C\u56ED",3,3,n=>{Lc(n,-.647,-.771,1.237,.943,"#ffc875",$t),at(n,-.633,1.151,.482,.673),xr(n,-.647,.713,-.269,1.176,Jr,.285,7);let e=(t,i,r)=>{k(n,t,r*.346,i,.058,.081,r*.691,qt,8),H(n,t,r*.753,i,.396,.42,.41,Jr),H(n,t-.091,r*.912,i-.065,.318,.262,.308,go),je(7,a=>H(n,t+.361*Math.sin(a*1.87),r*.79+Math.sin(a*4)*.191,i+.361*Math.cos(a*1.87),.07,.075,.069,$t))};je(3,(t,i)=>e(.978,t*.923,1.131+i%2*.215)),e(.189,-.951,1.472),e(.191,.14,1.172),e(-1.065,.636,1.03),je(2,t=>Rc(n,.169,.738+t*.299,$t)),lh(n,.63,1.377,1.387),lh(n,-1.104,1.377,.543)});Hn("millhouse","\u6EAA\u6D41\u78E8\u574A",3,2,n=>{Lc(n,-.494,-.193,1.511,1.089,$i,is,1.154),bf(n,-.856,1.528,-.467),u(n,-.494,.81,.376,1.521,.094,.073,qt),at(n,.808,0,1.008,1.966,Ra,.043);for(let t of Pt)u(n,.817+t*.507,.088,0,.086,.169,1.962,Mf);k(n,.567,.659,.02,.081,.081,.781,Qr,10,0,vi);let e=Mt(V(n,.779,.659,.022),"x",.394);for(let t of Pt)Fe(e,t*.156,0,0,.544,.046,qt,24,0,vi),je(5,i=>u(e,t*.156,0,0,.045,1.107,.063,Lr,0,i*fl/5));je(16,t=>u(e,0,.559*Math.sin(t*fl/8),.559*Math.cos(t*fl/8),.45,.054,.113,qt,0,-t*fl/8)),k(e,.212,0,0,.12,.12,.078,Dt,8,0,vi),St(n,-1.067,0,.673,.229)});Hn("vineyard","\u5C71\u9E93\u8461\u8404\u5E84\u56ED",3,3,n=>{Lc(n,-.607,-.824,1.347,.939,$i,sh,1.208),at(n,-.607,1.218,.497,.531),xr(n,-.607,.831,-.328,1.418,sh),bf(n,-.977,1.591,-.923);for(let e of[.287,1.038])at(n,e,.234,.556,2.332,"#a76f42"),u(n,e,.43,.111,.092,.083,2.436,qt),je(5,(t,i)=>{let r=.14+t*.503;u(n,e,.266,r,.088,.538,.079,qt),H(n,e,.522,r,.269,.201,.353,i%2?Jr:go);for(let a of Pt)H(n,e+a*.14,.398,r+.178,.105,.152,.093,sh)});je(3,e=>{let t=.57+e*.465;k(n,-1.103,.241,t,.202,.202,.464,Lr,10);for(let i of Pt)k(n,-1.103,.244+i*.15,t,.211,.211,.046,Qr,10)})});Hn("apiary","\u91D1\u871C\u8702\u573A",3,2,n=>{Lc(n,-.673,-.263,1.213,.965,"#ffd25e",gf),je(5,(e,t)=>sn(n,-1.21+e*.05,.026,.539+e*.149,t%2?Dt:_i,.132));for(let e of Pt)je(2,(t,i)=>{let r=.735+t*.723,a=e*.416;u(n,r,.103,a,.52,.199,.472,qt),je(3,(s,o)=>u(n,r,.386+s*.151,a,.496,.132,.452,o%2?bt:Dt)),et(n,r,.59,a,.639,.19,.582,i?gf:Jr,.203,.161),u(n,r,.251,a+.228,.207,.055,.084,Qr),u(n,r,.217,a+.281,.278,.034,.184,Lr)});u(n,-.681,.936,.304,.069,.19,.231,qt);for(let e of Pt)H(n,-.681+e*.115,1.097,.37,.131,.151,.049,_i);k(n,-.68,.967,.409,.134,.134,.295,Dt,10,0,vi),k(n,-.68,.967,.41,.14,.14,.081,Qr,10,0,vi)});var P_=[["hall","\u5E02\u653F\u5385",3,3],["school","\u5411\u9633\u5C0F\u5B66",3,3],["fire","\u6D88\u9632\u7AD9",3,2],["police","\u8B66\u5BDF\u5C40",2,2],["hospital","\u6D77\u6E7E\u533B\u9662",3,3],["clinic","\u5BB6\u5EAD\u8BCA\u6240",2,2],["library","\u7EA2\u7816\u56FE\u4E66\u9986",3,2],["post","\u90AE\u653F\u5C40",2,2],["kindergarten","\u5F69\u8679\u5E7C\u513F\u56ED",3,2],["college","\u5E38\u9752\u85E4\u5B66\u9662",4,3],["museum","\u81EA\u7136\u535A\u7269\u9986",3,3],["gallery","\u73B0\u4EE3\u7F8E\u672F\u9986",3,2],["theater","\u7687\u5BB6\u5267\u9662",3,2],["cinema","\u661F\u5149\u5F71\u9662",2,2],["music","\u97F3\u4E50\u6559\u5BA4",2,2],["station","\u4E2D\u592E\u706B\u8F66\u7AD9",4,3],["bus","\u516C\u4EA4\u603B\u7AD9",3,2],["court","\u5730\u65B9\u6CD5\u9662",3,2],["bank","\u5C0F\u9547\u94F6\u884C",2,2],["bath","\u6E29\u6CC9\u6D74\u573A",3,2],["pool","\u9732\u5929\u6CF3\u6C60",3,3],["gym","\u4F53\u80B2\u9986",3,2],["waterworks","\u4F9B\u6C34\u7AD9",2,2],["recycle","\u8D44\u6E90\u56DE\u6536\u7AD9",3,2],["power","\u592A\u9633\u80FD\u7535\u7AD9",3,2],["radio","\u5E7F\u64AD\u7535\u53F0",2,2]],oe="#fff4d9",Si="#fffdf6",Ht="#ffb73c",Nn="#258aa0",It="#344766",Pi="#456782",R_="#344156",Wn="#ec5641",yf="#b33932",qr="#b43354",ir="#ca674e",Ir="#ffd08a",Ur="#2f6082",Mo="#74cddd",l4="#b8eced",La="#22969b",gr="#d7c6ad",bo="#c89678",xi="#8e4932",L_="#7ca770",yo="#59ae65",Bs="#ffcf42",f4="#233449",nt=Math.PI/2,Et=[-1,1],c4=P_.map(([n,e,t,i])=>({id:n,name:e,w:t,d:i,build(r){I_(r,n,t,i)}}));function I_(n,e,t,i){let r=(...f)=>u(n,...f),a=(...f)=>k(n,...f),s=(...f)=>ee(n,...f),o=(f,M,S,_,P,U=16)=>a(f,M,S,_,_,.035,P,U,nt),l=(f,M,S,_,P)=>H(n,f,M,S,_,_,_,P),c=(f="#ead6b8")=>at(n,0,0,t-.09,i-.09,f,.032),d=f=>Et.forEach(f),h=(f,M,S)=>{for(let _=0;_<f;_++)S((_-(f-1)*.5)*M,_)};function p(f,M,S,_=.36,P=.165,U=3){for(let B=0;B<U;B++)r(f,.034+(B+.5)*P/U,M+_*(U-B)/(U*2),S-.074*B,P/U,_*(U-B)/U,B===U-1?oe:gr)}function x(f,M,S,_,P,U,B=oe,q=gr){r(f,.02+P/2,M,S,P,_,U),r(f,.075,M,S+.044,.116,_+.044,q),r(f,P-.036,M,S+.085,.09,_+.085,B)}function b(f,M,S,_,P,U,B,q=_*.52,$=.05){r(f,M+.022,S,_,.058,P,It),et(n,f,M+.048,S,_,U,P,B,q,$),r(f,M+.054+U,S,q+.028,.04,$+.028,B)}function y(f,M,S,_,P,U=.225,B=.32,q=0,$=oe,de=Ur,xe=!0){h(_,P,_e=>pt(n,f+_e*Math.cos(q),M,S-_e*Math.sin(q),U,B,q,$,de,xe))}function g(f,M,S,_,P,U=1){let B=S/P,q=_/U;for(let $=0;$<U;$++)h(P,B,de=>{let xe=q*($+.54),_e=B*.6,Ye=Math.min(.61,q*.49);r(f+de,xe,M-.01,_e+.044,Ye+.06,.032,oe),r(f+de,xe,M-.027,_e,Ye,.022,Ur),r(f+de,xe-Ye*.5,M-.036,_e+.082,.042,.07,oe)})}function m(f,M,S,_,P,U=5,B=0,q=oe){let $=V(n,f,M,S,B);u($,0,0,.008,_,P,.03,Ur),u($,0,-P*.13,.024,_,P*.69,.015,Mo),u($,0,-P*.53,.028,_+.045,.036,.07,q);for(let de=0;de<=U;de++)u($,_*(de/U-.5),0,.039,.036,P,.034,q)}function v(f,M,S,_=.25,P=.43,U=oe,B=Ur,q=0){let $=V(n,f,M,S,q);k($,0,P-_/2,0,_/2,_/2,.046,U,12,nt),u($,0,(P-_/2)/2,0,_,P-_/2,.046,U),k($,0,P-_/2,.012,_/2-.03,_/2-.03,.04,B,12,nt),u($,0,(P-_/2)/2+.012,.013,_-.06,P-_/2-.018,.04,B),u($,0,P-_/2,.035,_,.023,.021,U),u($,0,P/2,.036,.021,P-.03,.021,U),u($,0,.012,.027,_+.03,.034,.066,U)}function E(f,M,S,_,P=0){let U=V(n,f,M,S,P);[It,Ht,"#fff2c1"].forEach((B,q)=>k(U,0,0,.018*q,_*(1-q*.1),_*(1-q*.1),.04,B,24,nt));for(let B=0;B<12;B++){let q=B*Math.PI/6;u(U,.67*_*Math.sin(q),.67*_*Math.cos(q),.061,.087*_,(B%3?.12:.19)*_,.016,It,0,0,-q)}ee(U,0,0,.07,.45*_,.39*_,.07,_*.103,It),ee(U,0,0,.07,-.38*_,.1*_,.07,_*.123,It),k(U,0,0,.084,.1*_,.1*_,.02,Ht,10,nt)}function A(f,M,S,_,P,U=4,B=.056,q=oe){h(U,_/(U-1),$=>{a(f+$,M+P/2,S,B*.84,B,P,q,10);for(let de of[!1,!0])r(f+$,M+(de?P-.035:.035),S,B*2.6,.07,B*2.6,q),a(f+$,M+(de?P-.09:.09),S,B*1.13,B*1.13,.044,q,10)})}function I(f,M,S,_,P,U,B=Ir,q=Nn){en(n,f,M,S,_,P,U,B),r(f,M,S,_+.05,.069,U+.05,oe);for(let $ of Et)s(f+$*(_/2+.025),M,S,f,M+P+.023,S,.053,q,U+.075)}function C(f,M,S,_=.72,P=Wn){a(f,M+_*.5,S,.013,.021,_,oe,8),l(f,M+_,S,.036,Ht),r(f+_*.147,M+_*.843,S,_*.29,_*.195,.025,P,-.16),r(f+_*.36,M+_*.793,S,_*.155,_*.17,.022,P,.3)}function L(f,M,S,_=.155){r(f,M,S,_*2,_*.67,.062,Wn),r(f,M,S,_*.67,_*2,.061,Wn)}function F(f,M,S=1,_=2){r(f,.067,M,.31,.092,.31,oe),r(f,.118,M,.265,.024,.265,xi),He(n,f,.121,M,S,_)}function D(f,M,S=.54){r(f,.085,M,S,.115,.23,gr),h(3,S*.28,(_,P)=>{St(n,f+_,.12,M,.113,P%2?yo:L_),sn(n,f+_,.227,M+.037,P%2?Bs:Wn,.067)})}switch(e){case"hall":{c("#eedab6"),at(n,0,1.273,1.29,.428,"#dcad86",.041),at(n,0,1.273,1.16,.401,oe,.047),x(0,-.27,2.51,1.29,1.27,Ir,oe,bo),g(0,-.915,.967,1.27,3,2),r(0,.694,-.27,2.57,.076,1.354,oe),b(0,1.27,-.27,1.463,1.37,.393,Nn,.965,.107),d(f=>{let M=.909*f;x(M,-.2,.79,1.61,1.36,"#ffcf86",oe,bo),g(M,-1.005,.724,1.36,2,2),b(M,1.36,-.2,.916,1.72,.418,"#197d91",.203,1.03),r(M,.704,-.2,.835,.084,1.655,oe);for(let S of Et)r(M+S*.343,.72,.605,.078,1.18,.072,oe);for(let S of[.18,.778])h(2,.29,_=>v(M+_,S,.606,.23,.426)),y(f*1.304,S+.217,-.2,4,.389,.226,.377,f*nt);r(M,1.617,.422,.259,.212,.171,oe),pt(n,M,1.614,.508,.168,.161,0,oe,Ur,!1),I(M,1.72,.422,.291,.113,.214,oe,It),r(M,1.796,-.653,.15,.473,.174,ir),r(M,2.037,-.653,.199,.063,.217,oe),r(M,2.074,-.653,.131,.015,.149,It),F(f*1.195,.954,1.055),D(f*.834,1.292,.548),a(f*.735,.446,.89,.018,.033,.803,It,8),a(f*.735,.834,.89,.076,.036,.066,Ht,8),l(f*.735,.924,.89,.091,"#fff09d")}),p(0,.61,1.39,.537,.205,4),r(0,.129,.485,1.27,.21,.399,gr),r(0,.811,.466,.934,1.197,.27,oe),v(0,.234,.604,.503,.715,Ht,xi),y(0,1.148,.604,3,.251,.19,.243),A(0,.22,.822,1.047,1.173,4,.061),r(0,1.365,.704,1.294,.126,.473,bo),r(0,1.376,.711,1.303,.083,.497,oe),I(0,1.441,.641,1.332,.333,.708,Ir,Nn),o(0,1.565,1.012,.106,oe),o(0,1.565,1.04,.078,Ht,8),r(0,1.988,-.048,.765,.983,.765,"#ffda97"),r(0,1.784,-.048,.857,.107,.857,oe);for(let f of Et)for(let M of Et)r(f*.361,2.132,-.048+M*.361,.079,.651,.079,oe);for(let f=0;f<4;f++)E(.387*Math.sin(nt*f),2.122,-.048+.387*Math.cos(nt*f),.271,nt*f);r(0,2.435,-.048,.842,.088,.842,oe),r(0,2.502,-.048,.896,.065,.896,Ht),b(0,2.517,-.048,.929,.929,.358,Nn,.471,.471),a(0,2.959,-.048,.274,.285,.074,Ht,8),a(0,3.098,-.048,.211,.221,.226,It,8);for(let f=0;f<8;f++)a(.207*Math.cos(f*nt/2),3.098,-.048+.207*Math.sin(f*nt/2),.027,.029,.25,oe,6);a(0,3.229,-.048,.273,.27,.056,oe,8),a(0,3.423,-.048,.046,.316,.342,Nn,8),l(0,3.62,-.048,.072,Ht),C(0,3.627,-.048,.578);break}case"school":{c("#ead7ae"),x(0,-.467,2.611,1.111,1.282,"#ffdc92",oe,ir),g(0,-1.023,2.494,1.28,6,2),r(0,.701,-.467,2.649,.076,1.156,ir),b(0,1.28,-.467,2.803,1.269,.422,Wn,1.885,.034),d(f=>{for(let M of[.408,.992])y(.885*f,M,.089,3,.278,.215,.346),y(1.306*f,M,-.467,3,.313,.209,.346,f*nt);r(f*1.243,.661,.087,.101,1.232,.102,ir),He(n,f*1.077,.032,.534,.857,0),D(f*1.097,1.192,.641)}),x(0,.084,.857,.684,1.575,ir),I(0,1.561,.04,1.035,.377,.962,oe,yf),E(0,1.311,.428,.227),m(0,.849,.428,.68,.195,4),Je(n,0,.166,.427,.4,.495,0,La),r(0,.692,.541,.729,.092,.36,oe),p(0,.438,.923,.335,.132),C(0,1.952,.022,.707);for(let f=0;f<3;f++)r(0,.046,.913+.235*f,.657,.036,.201,oe);d(f=>h(6,.119,(M,S)=>{let _=f*(.862+M);r(_,.193,1.393,.067,.322,.064,oe),a(_,.388,1.393,0,.05,.08,S%2?Wn:Bs,4),S||r(f*.863,.221,1.371,.724,.05,.05,ir)}));break}case"fire":{c(),x(-.36,-.202,1.902,1.306,1.305,Wn,oe,It),g(-.36,-.855,1.781,1.289,4,2),g(.925,-.854,.71,2.091,2,3);for(let f of[.451,1.074])y(-1.313,f,-.202,3,.368,.231,.329,-nt);r(-.36,.884,-.202,1.963,.061,1.371,oe),b(-.36,1.305,-.202,2.03,1.431,.213,yf,1.639,.992),h(3,.592,(f,M)=>{let S=f-.36;r(S,.438,.46,.529,.76,.062,oe),r(S,.42,.484,.46,.745,.042,It);for(let _=0;_<7;_++)r(S,.113+_*.094,.506,.411,.082,.032,_===4?Ur:"#d74937");h(3,.136,_=>r(S+_,.489,.532,.115,.079,.02,Mo)),r(S,.046,.75,.092,.032,.283,Bs),y(S,1.079,.451,2,.236,.193,.231)}),x(.925,-.193,.79,1.322,2.125,ir);for(let f=0;f<3;f++)y(1.32,.383+f*.53,-.184,3,.404,.218,.323,nt),f>0&&y(.925,.383+f*.53,.469,2,.309,.213,.321);Je(n,.925,.09,.469,.335,.497,0,It),r(.925,.649,.529,.704,.084,.271,oe),r(.925,1.731,-.193,.932,.104,1.448,oe),m(.925,1.924,.473,.699,.208,4),m(1.326,1.924,-.192,1.246,.208,6,nt),b(.925,2.121,-.193,.974,1.467,.326,Wn,.11,.696),a(.925,2.553,.062,.087,.097,.119,Ht,10),l(.925,2.633,.062,.085,Wn);for(let f of[-.134,.091])r(-.36,1.665,f,1.546,.047,.046,oe);h(10,.153,f=>r(f-.36,1.662,-.021,.031,.028,.22,gr));break}case"police":{c("#becbd0"),x(0,-.18,1.64,1.26,1.38,"#c3dee5",It),g(0,-.81,1.537,1.343,4,2);for(let f of[.39,1])y(.82,f,-.18,3,.352,.22,.311,nt,oe),y(-.82,f,-.18,3,.352,.22,.311,-nt,oe);m(0,.998,.451,1.5,.32,7),r(0,.693,-.18,1.7,.094,1.316,It),r(-.43,.8,.49,.527,1.53,.299,It),r(-.43,1.57,.49,.589,.086,.338,oe),o(-.43,1.19,.643,.201,Ht,6),o(-.43,1.19,.659,.135,It,6),o(-.43,1.19,.675,.088,Bs,6),m(.33,.355,.456,.79,.524,4),r(.323,.695,.607,1,.104,.427,"#2367bf"),p(.311,.463,.892,.376,.068,2),r(0,1.457,-.191,1.347,.139,.937,Pi);for(let f of Et)a(-.43+f*.132,1.842,-.29,.012,.024,f<0?.989:.713,It,6);D(-.578,.801);break}case"hospital":{c("#d7e2de");for(let[f,M,S,_,P]of[[-.413,-.469,1.798,1.439,4],[.751,.073,1.097,1.813,3]]){x(f,M,S,_,.555*P,Si,oe,La);for(let U=0;U<P;U++){m(f,.322+U*.555,M+_*.5,S-.133,.285,Math.round(S*4),0,Si),m(f,.322+U*.555,M-_*.5,S-.133,.285,Math.round(S*4),2*nt,Si);for(let B of Et)m(f+B*S/2,.322+U*.555,M,_-.137,.284,6,B*nt,Si)}r(f,.555*P+.02,M,S+.098,.088,_+.085,La),r(f,.555*P+.08,M,S-.055,.066,_-.054,"#dfeced")}a(-.46,2.357,-.463,.611,.611,.081,Pi,24),Fe(n,-.46,2.401,-.463,.462,.028,Si,24,nt);for(let f of Et)r(-.46+.156*f,2.407,-.463,.077,.026,.484,Si);r(-.46,2.409,-.463,.329,.026,.066,Si),x(-.125,.221,.606,.678,2.355,Si,La),L(-.127,1.961,.575,.227),m(-.129,1.199,.56,.453,.689,3),m(-.127,.342,.564,.524,.531,3),r(-.235,.714,.696,1.448,.094,.916,Si),r(-.235,.719,1.133,1.455,.082,.088,La);for(let f of Et)a(-.235+f*.636,.36,1.036,.035,.042,.69,Si);D(.843,1.274,.741),F(-1.199,1.064),F(-1.199,.51,.764);break}case"clinic":{at(n,0,.643,.743,.68),x(0,-.186,1.598,1.131,.813,"#89d7c7"),g(0,-.752,1.44,.812,3),b(0,.813,-.186,1.793,1.292,.435,Nn);for(let f of Et)pt(n,f*.581,.439,.381,.293,.376),y(f*.799,.426,-.185,2,.432,.29,.31,f*nt),St(n,f*.635,.01,.651,.204),sn(n,f*.576,.131,.761,Bs,.117);x(0,.315,.724,.524,.85,Si),I(0,.88,.243,.919,.512,.844,oe,La),L(0,1.056,.684,.129),Je(n,0,.126,.578,.339,.554,0,Nn),p(0,.59,.756,.291,.094);break}case"library":{c(),x(0,-.198,2.647,1.237,1.391,ir,oe,bo),g(0,-.817,2.504,1.308,6);for(let f of Et)h(2,.361,M=>v(.855*f+M,.243,.425,.299,.941)),h(3,.372,M=>v(f*1.324,.243,M-.199,.296,.937,oe,Ur,f*nt)),D(f*.914,.709,.782);b(0,1.39,-.198,2.792,1.381,.314,Pi,2.141,.472),r(0,.809,.466,.952,1.409,.308,oe),v(0,.153,.623,.481,.746,bo,xi),p(0,.622,.971,.309,.127),I(0,1.508,.262,1.107,.367,.827,Ir,Pi);for(let f of Et)r(.157*f,1.23,.667,.337,.065,.132,xi,0,0,f*.3),r(.156*f,1.314,.667,.302,.121,.121,gr,0,0,f*.3),r(.156*f,1.377,.667,.302,.028,.121,Si,0,0,f*.3);break}case"post":{c(),x(0,-.161,1.591,1.258,1.073,"#ffbf40",oe,ir),g(0,-.79,1.483,1.061,3),y(-.797,.489,-.161,3,.364,.237,.482,-nt),b(0,1.067,-.157,1.774,1.39,.534,Wn,.998,.064),y(.797,.489,-.161,3,.364,.237,.482,nt),Je(n,-.345,.103,.471,.335,.558,0,xi),p(-.345,.467,.653,.355,.076,2),m(.333,.442,.471,.632,.398,3),r(.009,.725,.523,1.557,.067,.191,yf),r(-.313,1.031,.52,.634,.438,.117,ir),r(-.313,1.031,.581,.541,.351,.042,oe);for(let f of Et)s(-.313+f*.264,1.18,.621,-.313,.979,.623,.032,yf);a(.493,.263,.722,.143,.143,.439,Wn),a(.493,.48,.722,.164,.161,.058,yf),r(.493,.39,.863,.168,.061,.021,R_),r(.522,1.481,-.346,.18,.535,.198,ir),r(.522,1.778,-.346,.209,.077,.223,oe);break}case"kindergarten":{c("#f6db98");let f=[Wn,Ht,yo,Nn,qr];h(3,.852,(M,S)=>{let _=[.751,1.003,.811][S],P=f[S];x(M,-.166,.824,1.134,_,[Ir,oe,l4][S]),g(M,-.733,.705,.808,2),I(M,_,-.166,.806,.406,1.315,oe,P),o(M,_+.129,.506,.089,P),S!==1?y(M,.392,.406,2,.331,.274,.358,0,P,Ur):(Je(n,M,.116,.406,.367,.556,0,Wn,Ht),p(M,.409,.881,.37,.09),o(M,.831,.42,.108,Bs));for(let U of Et){let B=S===1?.884:.692;a(M+.338*U,B*.5,.48,.074,.074,B,f[S+1+U],8),a(M+.338*U,B+.086,.48,0,.079,.176,Ir,8)}});for(let M of Et)y(1.264*M,.418,-.143,3,.331,.228,.294,nt*M),h(7,.118,(S,_)=>r(M*.927+S,.184,.861,.093,.241+.038*(_%2),.066,f[_%5])),r(M*.927,.194,.824,.819,.041,.045,oe);break}case"college":{c(),x(0,-.495,3.558,1.37,1.643,ir),g(0,-1.18,3.41,1.65,8,2),b(0,1.643,-.495,3.686,1.491,.46,It,3.13,.1),r(0,.844,-.495,3.609,.065,1.423,oe);for(let f of Et){for(let S of[.153,.924])h(2,.291,_=>v(.825*f+_,S,.192,.252,.557)),y(1.779*f,S+.287,-.491,4,.326,.205,.459,f*nt);let M=1.452*f;x(M,.132,.779,.844,2.111,ir);for(let S of[.191,.822,1.459])h(2,.282,_=>v(M+_,S,.556,.221,.476)),y(M+.39*f,S+.239,.137,2,.328,.219,.418,nt*f);b(M,2.113,.131,.917,.978,.746,It,.052,.052),l(M,2.954,.132,.074,Ht),He(n,M,.03,1.026,1.133,2),D(f*.968,1.236,.508)}x(0,.126,1.049,1.113,1.987,"#be5c44"),I(0,1.98,.098,1.229,.608,1.377,oe,It),v(0,.228,.687,.689,1.102,oe,xi),y(0,1.601,.687,3,.264,.212,.396),o(0,2.184,.788,.163,Ht,6),o(0,2.184,.802,.118,It,6),C(0,2.597,.231,.823,qr),p(0,.694,1.231,.529,.201,4);break}case"museum":case"court":{let f=e==="museum",M=f?-.34:-.217,S=f?1.569:1.213,_=M+S/2;c("#e3d8c4"),x(0,M,2.618,S,1.332,f?"#e5b295":gr,oe,bo),g(0,M-S*.5,2.499,1.346,6),b(0,1.332,M,2.736,S+.118,.298,f?Nn:Pi,2.254,S-.345),r(0,.285,M,2.684,.122,S+.067,oe);for(let P of Et)h(2,.309,U=>v(U+.969*P,.395,_,.239,.716)),h(4,S/4.32,U=>v(P*1.311,.395,M+U,.24,.716,oe,Ur,P*nt)),D(1.089*P,_+.375,.539);if(r(0,.707,_+.027,1.206,.941,.106,oe),Je(n,0,.245,_+.084,.454,.703,0,xi,gr),A(0,.224,_+.248,1.334,.967,6,.068),r(0,.135,_+.182,1.558,.205,.451,oe),r(0,1.214,_+.187,1.612,.155,.484,oe),I(0,1.315,_+.081,1.74,.487,.824,f?Ir:bo,oe),o(0,1.49,_+.504,.119,Ht,10),p(0,_+.363,1.796,f?.557:.212,.217,4),f){a(0,1.73,M,.564,.637,.384,oe,20);for(let P=0;P<16;P++)r(.567*Math.sin(P*Math.PI/8),1.767,M+.567*Math.cos(P*Math.PI/8),.084,.181,.041,Ur,P*Math.PI/8);a(0,1.917,M,.666,.666,.09,Ht,24),H(n,0,1.944,M,.672,.566,.672,Nn,1),a(0,2.524,M,.078,.16,.19,oe,12),l(0,2.682,M,.081,Ht)}else r(0,1.685,M,1.624,.11,.784,oe),r(0,1.786,M,1.459,.087,.619,Pi),C(0,1.799,M,.952);break}case"gallery":{c("#ced5cc"),x(-.571,-.123,1.529,1.367,.798,Pi,Si),m(-.571,.41,-.807,1.314,.441,5,2*nt),m(.674,.558,-.843,1.066,.528,4,2*nt),m(-1.336,.42,-.122,1.238,.516,5,-nt),m(-.573,.414,.56,1.36,.562,6),r(-.529,1.127,-.146,1.643,.709,1.5,Si,-.079),r(-.529,1.479,-.146,1.462,.027,1.313,gr,-.079),h(4,.269,f=>r(f-.498,1.512,-.136,.163,.073,1.023,Mo,-.079)),x(.674,-.396,1.214,.895,1.029,Nn,Si),m(1.282,.558,-.396,.756,.708,4,nt),m(.707,.558,.052,.934,.708,5),r(.654,1.177,-.396,1.369,.352,1.063,Si),r(-.587,.789,.581,1.519,.064,.413,"#ef7954"),a(.793,.113,.493,.403,.423,.157,oe,10),Fe(n,.746,.59,.503,.393,.087,Wn,16,0,-.605,-.661),Fe(n,.897,.887,.424,.311,.074,Ht,16,0,.65,-.912),l(.787,.877,.436,.119,It),F(-1.208,.771,.741);break}case"theater":{c("#efc49b"),x(0,-.219,2.559,1.16,1.436,"#dd7559"),g(0,-.799,2.465,1.397,6),b(0,1.431,-.219,2.698,1.21,.561,qr,2.211,.417);for(let f of Et){let M=f*1.024;a(M,.806,.343,.376,.376,1.505,Ir);for(let S=-1;S<=2;S++){let _=S*.684*f;v(M+.368*Math.sin(_),.453,.343+.368*Math.cos(_),.214,.767,oe,qr,_)}a(M,1.428,.343,.423,.421,.102,oe),a(M,1.569,.343,.319,.449,.224,qr,12),a(M,1.816,.343,.08,.329,.284,yf),l(M,2.027,.343,.082,Ht),y(1.279*f,.744,-.391,2,.397,.241,.526,f*nt)}h(3,.358,f=>v(f,.107,.367,.326,.523,oe,xi)),r(0,.742,.509,1.426,.08,.542,Ht),r(0,.803,.509,1.372,.084,.498,qr),h(11,.123,f=>l(f,.801,.779,.033,oe)),A(0,.841,.492,1.169,.584,6,.044),r(0,1.429,.468,1.465,.163,.281,oe),I(0,1.542,.102,1.476,.459,1.104,Ir,Ht),o(0,1.703,.679,.128,qr),at(n,0,.697,.531,.57,qr,.047);break}case"cinema":{c(),x(0,-.166,1.653,1.298,1.305,"#378e9e",oe),g(0,-.815,1.481,1.221,4),m(0,.416,.489,1.158,.483,5);for(let f of Et)r(.704*f,.833,.476,.148,1.41,.15,Ht),r(.716*f,.854,.537,.052,1.478,.059,oe),h(3,.369,(M,S)=>{r(.839*f,.712,M-.132,.052,.616,.29,oe),r(.864*f,.709,M-.132,.043,.561,.233,[qr,It,Ht][S]),l(.887*f,.741,M-.123,.089,oe)});for(let f=0;f<3;f++)r(0,1.385+f*.143,.404,1.313-f*.239,.181,.257,f%2?Ht:La);r(0,1.463,.535,.537,1.103,.161,qr);for(let f of Et)r(.203*f,1.461,.628,.036,1.033,.026,Ht);o(0,1.513,.64,.153,Bs,5),o(0,1.513,.66,.072,oe,5),r(0,.771,.628,1.756,.25,.594,Wn),r(0,.771,.881,1.736,.14,.124,oe);for(let f of Et)h(15,.108,M=>l(M,.77+f*.106,.933,.028,Bs));at(n,0,.654,.841,.596,qr,.047);break}case"music":{c(),x(0,-.166,1.61,1.27,1.218,"#d99ab9",oe,qr),g(0,-.801,1.494,1.238,4),I(0,1.223,-.161,1.782,.592,1.458,"#f4dba1",qr);for(let f of Et)h(3,.351,M=>v(.806*f,.299,M-.173,.293,.663,oe,It,f*nt)),v(.534*f,.243,.477,.291,.638),St(n,f*.654,0,.725,.165);v(0,.114,.477,.428,.629,oe,xi),p(0,.481,.716,.377,.093),h(13,.11,f=>r(f,.993,.523,.102,.243,.085,Si)),h(12,.11,(f,M)=>{[2,6,9].includes(M)||r(f,1.046,.582,.053,.137,.065,f4)});for(let f of Et)H(n,.127*f-.047,1.349+f*.042,.616,.093,.069,.032,It),r(.127*f+.011,1.489+f*.042,.608,.043,.31,.037,It);s(-.134,1.582,.606,.154,1.668,.606,.067,It);break}case"station":{c("#dec6a4"),h(2,.548,f=>{h(17,.229,M=>r(M,.053,f-.897,.084,.04,.439,xi));for(let M of Et)r(0,.092,f-.897+M*.143,3.976,.043,.047,Pi)}),h(7,.486,f=>{for(let M of Et)a(f,.57,-.909+M*.483,.033,.043,1.078,La,8)});for(let f=0;f<12;f++){let M=nt*((f+.5)/6-1);r(0,1.075+.526*Math.cos(M),-.906+.526*Math.sin(M),3.651,.036,.144,Mo,0,M)}g(0,-.395,3.364,1.021,8),h(9,.441,f=>{for(let M=0;M<12;M++){let S=nt*((M+.5)/6-1);r(f,1.074+.542*Math.cos(S),-.906+.542*Math.sin(S),.069,.052,.154,Nn,0,S)}});for(let f of Et)r(0,1.09,-.906+f*.511,3.712,.072,.072,oe);x(0,.097,3.513,.983,1.055,ir),b(0,1.056,.093,3.681,1.09,.343,Nn,3.071,.132);for(let f of Et){h(3,.363,M=>v(1.166*f+M,.177,.592,.294,.651)),v(1.761*f,.197,.106,.423,.638,oe,Ur,f*nt),r(1.183*f,.917,.823,1.258,.1,.557,yo);for(let M of Et)a(1.182*f+M*.506,.469,1.043,.024,.031,.886,La);D(1.497*f,1.261,.691)}x(0,.218,1.19,1.036,1.668,Ir),I(0,1.667,.186,1.319,.491,1.243,oe,Nn),E(0,1.596,.809,.288),h(3,.321,f=>v(f,.097,.737,.277,.868)),r(0,1.077,.791,1.346,.093,.438,oe),p(0,.749,1.354,.452,.063,2);break}case"bus":{c("#bcc6c5"),r(0,.053,.501,2.868,.038,.849,Pi),h(9,.293,f=>r(f,.078,.863,.163,.02,.032,oe)),x(-.806,-.441,.958,.801,.746,oe,Nn),g(-.806,-.842,.889,.751,2),m(.531,.428,-.76,1.668,.559,6,2*nt),m(-.814,.392,-.036,.789,.433,4),r(.024,.843,-.399,2.751,.161,1.048,Ht),r(.024,.937,-.399,2.634,.038,.941,oe),m(.53,.449,-.749,1.671,.637,6);for(let f of[-.212,1.161])a(f,.423,-.165,.037,.047,.781,Nn,8),s(f,.431,-.169,f,.846,.083,.049,Nn);r(.492,.219,-.489,1.077,.085,.249,ir);for(let f of Et)r(.492+.42*f,.135,-.487,.069,.221,.236,xi);a(-1.139,.425,.249,.019,.029,.817,It),o(-1.139,.834,.249,.157,Wn),o(-1.139,.835,.264,.103,oe),r(.269,.377,.459,1.368,.439,.458,Ht),r(.269,.599,.459,1.363,.072,.457,oe),r(.269,.466,.461,1.396,.206,.422,Ur),h(6,.215,f=>r(f+.261,.465,.46,.167,.191,.484,Ur)),r(.143,.671,.459,.473,.094,.329,gr);for(let f of Et){for(let M of Et)a(.279+f*.486,.199,.459+.228*M,.123,.123,.079,f4,12,nt),o(.279+f*.486,.199,.459+.269*M,.059,gr);r(.96,.271,.459+.146*f,.021,.083,.081,oe)}break}case"bank":{c("#cdc7bc"),x(0,-.178,1.643,1.236,1.527,gr,oe),g(0,-.796,1.54,1.528,4),r(0,1.587,-.178,1.753,.086,1.347,It),r(0,1.702,-.185,1.459,.166,.994,oe),r(0,1.814,-.185,1.292,.068,.841,It);for(let f of Et)y(.824*f,.885,-.143,3,.354,.247,.784,f*nt,oe,It),r(.677*f,.751,.485,.165,1.398,.184,oe),v(.432*f,.36,.442,.228,.616);p(0,.447,1.326,.487,.243,4),Je(n,0,.28,.457,.411,.653,0,It),r(0,1.1,.512,1.743,.092,.438,oe),o(0,1.47,.463,.323,It),o(0,1.47,.512,.259,Ht),o(0,1.47,.531,.213,Bs),r(0,1.47,.558,.149,.149,.038,Ht,0,0,.785);break}case"bath":{c(),x(-.298,-.21,1.944,1.202,.731,Ir,xi),g(-.298,-.811,1.773,.724,4),b(-.298,.733,-.21,2.187,1.382,.381,Pi,1.354,.081);for(let f of Et)y(-.298+f*.651,.411,.392,2,.239,.208,.358,0,xi,oe),r(-.298+.813*f,.45,.413,.052,.668,.087,xi),y(-.298+f*.973,.416,-.184,3,.342,.23,.352,nt*f,xi,oe),a(-.298+f*.322,.332,.749,.034,.044,.637,xi,8);Je(n,-.298,.129,.395,.442,.471,0,xi),p(-.298,.422,.902,.426,.108),I(-.298,.661,.504,.973,.37,.771,oe,Pi),h(3,.189,f=>r(-.298+f,.474,.757,.168,.301,.034,Nn)),o(-.298,.841,.894,.092,Wn),a(1.052,.899,-.449,.124,.261,1.754,ir,14),a(1.052,1.775,-.449,.173,.173,.111,bo),a(1.052,1.832,-.449,.111,.111,.037,It),a(.959,.182,.477,.427,.408,.308,xi,12),a(.959,.341,.477,.362,.362,.029,Mo,12),Fe(n,.959,.242,.477,.416,.032,It,12,nt);break}case"pool":{c("#efd5a4"),x(0,-.968,2.593,.769,.726,oe,Nn),m(0,.395,-1.353,2.373,.292,9,2*nt),m(0,.374,-.581,2.38,.572,10),r(0,.782,-.949,2.776,.112,.958,La,0,.13),r(0,.107,.448,2.266,.168,1.511,Si),r(0,.191,.448,2.12,.047,1.377,"#22c5db"),h(3,.332,(f,M)=>{r(0,.233,.448+f,2.053,.028,.026,l4),h(8,.253,S=>r(S,.239,.448+f,.126,.037,.033,M===1?Ht:Wn))}),h(4,.332,f=>{r(-1.126,.224,.448+f,.081,.239,.083,Pi),r(-1.11,.352,.448+f,.216,.052,.189,oe)});for(let f of Et)s(1.302,.056,-.069+f*.102,1.268,.716,-.069+f*.102,.036,Si),s(1.225,.043,-.069+f*.102,1.181,.691,-.069+f*.102,.029,Si),Fe(n,.87*f,.239,1.042,.107,.036,f>0?Wn:Ht,12,nt);r(1.137,.693,-.066,.607,.056,.226,Ht),F(-1.221,-.368,.755),F(1.219,1.214,.977);break}case"gym":{c(),x(0,-.207,2.61,1.221,1.099,gr,Nn),m(0,.617,-.825,2.39,.448,9,2*nt);for(let f=-6;f<=6;f++){let M=.144*f,S=1.61*Math.sin(M),_=.163+1.61*Math.cos(M);r(S,_,-.211,.237,.072,1.396,Math.abs(f)<2?Mo:oe,0,0,-M),r(S,(_+.94)/2,-.209,.237*Math.cos(M),_-.938,1.231,Math.abs(f)<5?Nn:gr);for(let P of Et)r(S,_,-.211+P*.701,.241,.091,.056,Pi,0,0,-M)}for(let f of Et)m(1.309*f,.626,-.21,1,.351,5,f*nt),m(.871*f,.648,.408,.638,.326,3),D(f*1.051,.714,.561);r(0,.592,.461,1.115,1.124,.183,Wn),m(0,.42,.555,.883,.628,4),r(0,.822,.671,1.216,.081,.437,oe),p(0,.55,1.121,.363,.084),o(0,1.302,.432,.249,Ht),Fe(n,0,1.302,.458,.238,.021,xi,18),r(0,1.302,.458,.038,.465,.034,xi),r(0,1.302,.458,.465,.038,.034,xi);break}case"waterworks":{c("#d2d3b4");for(let f of Et)for(let M of Et)s(.418+.397*f,.044,-.152+.416*M,.418+.252*f,1.239,-.152+.254*M,.073,It),s(.418+.34*f,.152,-.152+.383*M,.418-.261*f,1.136,-.152+.258*M,.044,Pi);a(.418,1.284,-.152,.518,.387,.23,Pi),a(.418,1.685,-.152,.508,.508,.638,Mo);for(let f of[1.418,1.695,1.948])a(.418,f,-.152,.532,.532,.061,oe);a(.418,2.143,-.152,.049,.575,.296,Wn),l(.418,2.324,-.152,.064,Ht),x(-.454,-.156,.813,1.306,.882,"#8cd4c8"),g(-.454,-.809,.734,.879,2),I(-.454,.878,-.156,.969,.402,1.486,Ir,Nn),Je(n,-.454,.125,.501,.389,.571,0,It),p(-.454,.512,.736,.33,.096),y(-.861,.437,-.143,3,.373,.262,.331,-nt);for(let f of Et)a(.418+f*.17,.211,.586,.083,.082,.341,Nn),a(.418+f*.17,.422,.284,.081,.081,.639,Nn,12,nt),l(.418+f*.17,.408,.586,.096,Nn);break}case"recycle":{c("#b8c1b7"),x(-.357,-.188,1.984,1.318,.961,"#a5c986",yo),g(-.357,-.847,1.887,.973,5),g(.991,-.852,.647,1.342,2,2),y(-1.35,.479,-.18,3,.365,.231,.329,-nt),h(3,.639,(f,M)=>{let S=f-.357;r(S,1.056,-.188,.617,.266,1.315,oe),r(S,1.242,-.188,.701,.066,1.465,"#38936b",0,0,.299),r(S,.512,.478,.542,.797,.062,Ur);for(let _=0;_<5;_++)r(S,.799-_*.08,.516,.497,.066,.025,gr);r(S,.239,.64,.379,.395,.398,[Ht,Nn,yo][M]),r(S,.464,.639,.428,.082,.451,Pi),r(S,.309,.848,.171,.095,.03,oe)}),x(.991,-.296,.704,1.111,1.359,Ir),r(.991,1.372,-.296,.841,.096,1.233,yo),Je(n,.991,.124,.26,.332,.538,0,yo),p(.991,.272,.758,.336,.111),y(1.344,.938,-.292,3,.317,.222,.354,nt),y(1.344,.411,-.292,3,.317,.222,.354,nt),o(.991,1.005,.283,.252,oe);for(let f=0;f<3;f++){let M=f*Math.PI*2/3;r(.991+.117*Math.sin(M),1.005+.117*Math.cos(M),.311,.208,.063,.042,yo,0,0,-M-.21)}break}case"power":{c("#cbd1c5"),x(-.927,-.193,.776,1.234,.938,oe,Ht),g(-.927,-.81,.687,.968,2),Je(n,-.929,.12,.426,.313,.502,0,Pi),p(-.927,.458,.685,.361,.104),y(-1.315,.508,-.161,3,.321,.21,.346,-nt);for(let f of Et)a(-.928+f*.194,1.163,-.121,.126,.144,.475,Pi);for(let f=0;f<4;f++)for(let M of Et)a(-.928+M*.194,1.081+f*.082,-.121,.154,.154,.034,Mo);o(-.928,.885,.455,.207,It),s(-.881,1.039,.484,-1.009,.859,.484,.058,Ht),s(-1.005,.863,.484,-.838,.908,.484,.055,Ht),s(-.846,.929,.484,-.968,.738,.484,.063,Ht),h(3,.588,f=>h(2,.827,M=>{a(.467+f,.318,M,.043,.065,.546,Pi,8);let S=V(n,.467+f,.563,M,0,.412);u(S,0,0,0,.568,.081,.862,oe),h(2,.266,_=>h(3,.274,P=>u(S,_,.041,P,.251,.024,.261,"#3463a7")))}));break}case"radio":{c("#d0ceb8"),x(-.412,-.098,.867,1.327,.846,Ir,Wn),g(-.412,-.762,.814,.855,2),Je(n,-.412,.125,.567,.313,.524,0,La),p(-.412,.568,.753,.335,.094),y(-.846,.439,-.092,3,.331,.247,.33,-nt),a(-.408,1.066,-.177,.055,.061,.382,It),a(-.408,1.29,-.177,.408,.103,.229,oe,14,.77,.24),a(-.45,1.436,-.034,.026,.026,.566,It,7,.77,.24),l(-.509,1.629,.152,.086,Wn);for(let f=0;f<5;f++){let M=.097+.418*f,S=.369-.058*f,_=S-.058,P=f%2?oe:Wn;r(.469,M,-.062,S*2+.053,.053,S*2+.053,P);for(let U of Et)for(let B of Et)s(.469+S*U,M,-.062+S*B,.469+_*U,M+.418,-.062+_*B,.051,P),s(.469+S*U,M,-.062+S*B,.469-_*U,M+.418,-.062+_*B,.032,P)}a(.469,2.401,-.062,.052,.117,.516,oe,8),a(.469,2.847,-.062,.013,.042,.498,It,8),l(.469,3.126,-.062,.068,Wn),D(.446,.742,.674);break}}}var vo=Math.PI,fa=vo/2,U_=2*vo,tt="#fff2cc",Qe="#fffbee",mn="#e5c89c",_o="#be8255",rr="#7a4337",ut="#2e4765",uh="#29374d",it="#f8b444",hl="#ffdf75",hi="#e6403c",Mr="#259d9b",dl="#245d9e",ks="#7cdae3",ch="#ff8a74",F_="#549848",Yp=["#f45650","#ffb532","#38bfc3","#f88da5","#74bd57","#458bd1"],Ut=n=>{n(-1),n(1)},yn=(n,e,t)=>{for(let i=0;i<n;i++)t((i-(n-1)*.5)*e,i)};function xn(n,e,t,i=0){for(let r=0;r<n;r++){let a=i+r*U_/n;t(Math.sin(a)*e,Math.cos(a)*e,a,r)}}var ye=(n,e,t,i,r,a,s,o=16)=>k(n,e,t,i,r,r,a,s,o),Ti=(n,e,t,i,r,a,s,o=16)=>k(n,e,t,i,r,r,a,s,o,fa),ui=(n,e,t,i,r)=>({id:n,name:e,w:t,d:i,build:r});function dh(n,e,t,i,r=1,a=hi){ye(n,e,t+.23*r,i,.018*r,r*.49,rr,6),H(n,e,t+.5*r,i,.045*r,.045*r,.045*r,it),u(n,e+.147*r,t+.368*r,i,.29*r,.15*r,.022*r,a),u(n,e+.33*r,t+.34*r,i,.09*r,.1*r,.025*r,a)}function B_(n,e,t,i,r){Ti(n,e,t,i,r,.06,it,24),Ti(n,e,t,i+.04,r*.89,.033,Qe,24),xn(12,r*.72,(a,s,o)=>u(n,e+a,t+s,i+.064,.065*r,.17*r,.02,ut,0,0,-o)),ee(n,e,t,i+.08,e-.43*r,t+.25*r,i+.08,.117*r,uh,.022),ee(n,e,t,i+.08,e+.42*r,t+.51*r,i+.08,.088*r,uh,.022),Ti(n,e,t,i+.095,.11*r,.024,hi,8)}function Fr(n,e,t,i,r,a,s,o=0){let l=V(n,e,t,i,o);u(l,0,(a-r/2)*.5,0,r,a-r/2,.04,s),Ti(l,0,a-r/2,0,r/2,.042,s,12)}function Wp(n,e,t,i=.03){ye(n,e,i+.28,t,.026,.56,ut,8),ye(n,e,i+.045,t,.06,.09,ut,8),ye(n,e,i+.535,t,.09,.038,ut,8),k(n,e,i+.634,t,.078,.054,.16,hl,6),k(n,e,i+.745,t,.018,.114,.075,ut,6),H(n,e,i+.792,t,.03,.03,.03,it)}function as(n,e,t,i=3){for(let r=0;r<i;r++)u(n,0,.025*(r+1),e-r*.097,t-r*.04,.05*(r+1),.12,tt)}function ul(n,e,t){at(n,0,0,e-.05,t-.05,"#e2cfb5",.025),Ut(i=>{u(n,i*(e/2-.14),.062,0,.18,.102,t-.29,Qe),u(n,i*(e/2-.14),.16,0,.16,.11,t-.36,F_),He(n,i*(e/2-.24),.02,-t/2+.31,.99,2),Wp(n,i*(e/2-.3),t/2-.22)})}var d4=[ui("lighthouse","\u6F6E\u6C50\u706F\u5854",2,2,n=>{let e=V(n,-.145,0,-.137);k(e,0,.095,0,.62,.744,.19,"#738091",16),ye(e,0,.19,0,.652,.078,tt);for(let t=0;t<5;t++){let i=.228+t*.384,r=.55-.042*t;k(e,0,i+.192,0,r-.042,r,.384,t%2===0?Qe:hi,20),t>0&&xn(4,r-.022,(a,s,o)=>{let l=V(e,a,i+.18,s,o);Ti(l,0,0,0,.099,.048,t%2?Qe:ut,12),Ti(l,0,0,.026,.066,.02,"#376582",12),u(l,0,.02,.041,.07,.016,.013,ks)},t%2?vo/4:0)}Je(e,0,.225,.535,.26,.4,0,Mr,tt),u(e,0,.659,.55,.39,.068,.19,ut,0,-.146),as(e,.931,.527,4),k(e,0,2.147,0,.512,.345,.145,tt,20),ye(e,0,2.233,0,.545,.074,ut,24),Fe(e,0,2.458,0,.502,.023,ut,24,fa),xn(16,.5,(t,i)=>ye(e,t,2.357,i,.014,.2,ut,6)),ye(e,0,2.366,0,.342,.226,hi),ye(e,0,2.488,0,.359,.065,ut),ye(e,0,2.686,0,.311,.337,"#ffdb5c",12),ye(e,0,2.665,0,.314,.155,"#fffaaf",12),xn(8,.316,(t,i)=>ye(e,t,2.68,i,.021,.356,ut,6)),ye(e,0,2.867,0,.405,.074,ut),k(e,0,3.017,0,.093,.426,.245,hi,16),ye(e,0,3.188,0,.036,.147,ut),H(e,0,3.265,0,.067,.067,.067,it),u(n,.637,.259,-.27,.483,.502,.761,tt),en(n,.637,.495,-.27,.604,.303,.861,"#d84831"),Je(n,.637,.02,.11,.252,.384,0,ut),pt(n,.879,.263,-.28,.264,.27,fa),yn(3,.24,(t,i)=>{Qa(n,.53+t,0,.51+i*.12,i===1?.19:.145),Qa(n,-.775,0,.28+t,.134+i*.034),St(n,-.6+t,0,-.76,.16-i*.024)}),St(n,.817,0,.37,.147),sn(n,.468,0,.65,Qe),sn(n,-.58,0,.64,it),Ut(t=>{let i=t*.47-.145;yn(3,.15,r=>u(n,i,.135,.765+r,.049,.27,.049,Qe)),u(n,i,.169,.765,.038,.05,.36,Qe)})}),ui("ferris","\u6D77\u98CE\u6469\u5929\u8F6E",4,3,n=>{at(n,0,0,3.96,2.96,"#d6c7aa");let e=V(n,0,0,-.138,.212);u(e,0,.119,0,3.354,.194,1.568,"#e6a56a"),u(e,0,.224,0,3.439,.081,1.62,tt);let t=1.99,i=1.334;Ut(a=>{Ut(s=>{u(e,s*.838,.326,a*.589,.292,.134,.246,Mr),ee(e,s*.838,.39,a*.589,0,t,a*.347,.135,"#207b93"),ee(e,s*.838,.39,a*.66,0,t,a*.417,.063,"#7fe3e2")}),ee(e,-.614,.782,a*.523,.614,.782,a*.523,.082,Mr),Ti(e,0,t,a*.392,.185,.127,tt),Ti(e,0,t,a*.473,.132,.074,hi),Ti(e,0,t,a*.522,.064,.048,hl)}),Ti(e,0,t,0,.123,.823,ut);let r=V(e,0,t,0);Mt(r,"z",.119),Ut(a=>{let s=a*.188;Fe(r,0,0,s,i,.052,tt,48),Fe(r,0,0,s,i-.156,.025,"#ec8055",36),xn(48,i-.155,(o,l,c,d)=>H(r,o,l,s+a*.022,.026,.026,.026,d%2?"#fff09d":"#acfff3")),Fe(r,0,0,s,.457,.052,it,24),xn(12,i,(o,l,c,d)=>{if(ee(r,0,0,s,o,l,s,.036,d%2?hi:Qe),ee(r,o,l,s,.459*Math.sin(c+vo/6),.459*Math.cos(c+vo/6),s,.021,tt),a===1){H(r,o,l,s+.045,.057,.057,.057,hl),Ti(r,o,l,0,.037,.404,ut,8);let h=V(r,o,l,0);Mt(h,"z",-.119);let p=Yp[d%6];ye(h,0,-.046,0,.167,.057,p,10),k(h,0,-.153,0,.125,.143,.169,"#376582",10),u(h,0,-.126,.125,.136,.054,.02,ks),Ut(x=>u(h,x*.113,-.15,.074,.028,.186,.033,tt)),k(h,0,-.277,0,.17,.126,.105,p,10),ye(h,0,-.229,0,.171,.026,tt,10)}})}),as(e,.999,1.36,4),Ut(a=>{yn(4,.422,s=>St(n,1.759*a,.04,s,.152)),Wp(n,1.623*a,1.223),u(e,a*1.094,.429,.768,.733,.052,.043,Mr),yn(4,.222,s=>u(e,a*1.094+s,.337,.768,.038,.211,.036,Mr))}),u(n,-1.169,.336,.989,.502,.627,.43,ch),u(n,-1.169,.699,.989,.572,.112,.53,hi),pt(n,-1.169,.421,1.204,.334,.279),yn(5,.112,(a,s)=>u(n,a-1.169,.602,1.237,.113,.044,.212,s%2?tt:hi,0,.371))}),ui("windmill","\u90C1\u91D1\u9999\u98CE\u8F66",3,3,n=>{let e=V(n,0,0,-.202,.087);k(e,0,.475,0,.602,.753,.95,"#d9ac70",12),k(e,0,1.476,0,.447,.597,1.092,Qe,12),ye(e,0,.085,0,.769,.17,"#955236",12),ye(e,0,.941,0,.812,.119,rr,16),ye(e,0,.996,0,.834,.036,tt,16),Fe(e,0,1.208,0,.789,.022,rr,16,fa),xn(16,.789,(i,r)=>{u(e,i,1.103,r,.036,.222,.039,rr),ee(e,i*.796,.506,r*.796,i,.925,r,.048,rr)}),xn(8,.687,(i,r,a,s)=>{s&&pt(e,i,.482,r,.217,.293,a,tt,ut,!1);let o=V(e,Math.sin(a)*.501,1.544,Math.cos(a)*.501,a);u(o,0,0,0,.199,.313,.052,Mr),u(o,0,.032,.026,.132,.152,.031,ut),u(o,0,-.137,.043,.216,.027,.051,tt)}),Je(e,0,.015,.722,.357,.569,0,Mr),u(e,0,.622,.722,.456,.061,.201,rr,0,.108),ye(e,0,2.005,0,.492,.09,rr,12),k(e,0,2.151,0,.375,.59,.251,"#c23e25",12),k(e,0,2.37,0,.076,.41,.235,"#ee6137",12),dh(e,0,2.46,0,.664,Mr),Ti(e,0,1.79,.691,.099,.538,uh);let t=V(e,0,1.79,.986);Mt(t,"z",-.58),xn(4,0,(i,r,a)=>{let s=V(t,0,0,0,0,0,a+.601);u(s,0,.672,0,.072,1.344,.069,rr),u(s,.133,.833,0,.221,1.006,.043,Qe),u(s,.254,.833,0,.036,1.044,.053,_o),yn(6,.2,(o,l)=>u(s,.138,.833+o,.026,.269,.034,.044,l===0||l===5?rr:_o)),u(s,.137,1.239,.041,.212,.094,.027,hi)}),Ti(t,0,0,.067,.168,.135,Mr),Ti(t,0,0,.148,.103,.051,it),at(n,-.025,1.019,.528,.934),Ut(i=>{He(n,i*1.08,0,-1.069,i>0?1.36:.979,2),yn(4,.257,r=>{let a=i*.832+r;yn(3,.203,(s,o)=>sn(n,a,.01,.961+s,[hi,it,ch][o],.089)),u(n,a,.131,1.364,.056,.262,.053,tt)}),u(n,i*.832,.151,1.364,.917,.064,.039,tt),Ut(r=>St(n,1.227*i,0,.16+r*.277,.19))})}),ui("castle","\u661F\u8F89\u57CE\u5821",4,4,n=>{at(n,0,0,3.54,3.54,"#dac39d"),at(n,0,1.675,.852,.64,tt);function e(t,i,r,a,s=dl){let o=V(n,t,0,i);ye(o,0,a/2,0,r,a,"#ffe5b4",12),ye(o,0,a*.54,0,r+.027,.074,Qe,12),ye(o,0,.157,0,r+.051,.312,mn,12),xn(6,r-.008,(l,c,d)=>Fr(o,l,a-.508,c,r*.41,.325,ut,d)),k(o,0,a-.074,0,r+.069,r,.13,Qe),ye(o,0,a+.031,0,r+.087,.093,s),k(o,0,a+r*1.51,0,.023,r+.116,3*r,s),k(o,0,a+r*1.02,0,r*.67,r*.836,.074,"#579ad6"),H(o,0,a+3*r,0,.065,.087,.065,it),dh(o,0,a+3*r,0,.91,hi)}Ut(t=>{u(n,t*1.336,.478,0,.227,.914,2.74,mn),u(n,t*.943,.486,1.32,.866,.926,.216,tt),yn(10,.264,i=>u(n,t*1.336,1,i,.26,.191,.148,Qe)),yn(3,.226,i=>u(n,t*.944+i,1,1.321,.138,.222,.226,Qe)),e(t*1.335,-1.27,.365,2.285),e(t*1.335,1.325,.327,1.655),He(n,t*1.74,0,.18,1.172,2),He(n,t*.828,0,1.684,.915,2)}),u(n,0,.536,-1.313,2.787,1.04,.224,tt),u(n,0,1.138,-.198,1.67,2.253,1.59,tt),et(n,0,2.233,-.198,1.966,.914,1.821,dl,.922,.731),e(0,-.296,.526,3.296),Ut(t=>{e(t*.803,.459,.273,2.62,"#316fb8"),pt(n,t*.279,1.821,.599,.232,.424)}),u(n,0,.69,1.19,1.033,1.351,.597,"#ffe2b5"),et(n,0,1.352,1.19,1.246,.571,.769,dl,.753,.303),Fr(n,0,.021,1.498,.814,1.087,mn),Fr(n,0,.021,1.522,.638,1.002,rr),yn(5,.113,t=>u(n,t,.421,1.548,.014,.791,.024,_o)),Ut(t=>u(n,t*.403,.646,1.567,.119,.619,.058,hi)),Ti(n,0,1.206,1.501,.119,.07,it,6)}),ui("cathedral","\u8537\u8587\u5927\u6559\u5802",3,4,n=>{ul(n,3,4);let e="#356985";u(n,0,.831,-.142,1.627,1.623,2.925,"#ffd396"),en(n,0,1.629,-.142,1.808,1.075,3.085,e),en(n,0,1.6,1.344,1.571,1.013,.124,tt),en(n,0,2.533,1.344,.322,.176,.124,it),u(n,0,2.762,1.344,.062,.35,.062,it),u(n,0,2.795,1.344,.239,.052,.068,it),Fr(n,0,.02,1.332,.803,1.115,tt),Fr(n,0,.02,1.377,.644,.972,rr),u(n,0,.441,1.399,.024,.802,.024,it),Ti(n,0,1.743,1.418,.438,.064,it,24),Ti(n,0,1.743,1.459,.371,.038,ut,24),xn(8,.224,(t,i,r,a)=>Ti(n,t,1.743+i,1.488,.078,.031,a%2?ks:ch,8)),Ti(n,0,1.743,1.488,.117,.036,it,8),Ut(t=>{let i=t*.857;u(n,i,1.202,1.141,.538,2.351,.654,tt),u(n,i,1.885,1.141,.616,.091,.716,mn),u(n,i,2.411,1.141,.632,.15,.743,Qe),et(n,i,2.486,1.141,.735,1.181,.829,e),H(n,i,3.691,1.141,.074,.097,.074,it);for(let r of[.633,1.358,1.983])Fr(n,i,r,1.477,.226,r===.633?.536:.35,ut),Fr(n,i+t*.269,r,1.141,.233,.349,ut,fa*t);u(n,t*.963,.469,-.333,.376,.901,2.545,mn),en(n,t*.963,.912,-.333,.568,.381,2.651,e),yn(5,.478,r=>{Fr(n,t*1.153,.238,r-.341,.197,.539,ut,t*fa),u(n,t*1.183,.523,r-.561,.147,1.004,.121,tt),et(n,t*1.183,1.021,r-.561,.154,.213,.129,it)})})}),ui("colosseum","\u65E5\u6656\u6597\u517D\u573A",4,3,n=>{let e=V(n);e.scale.z=.739,ye(e,0,.076,0,1.874,.149,mn,32),ye(e,0,.159,0,1.385,.112,"#d79a62",32);for(let t=0;t<3;t++){let i=.21+t*.457;xn(24,1.56,(r,a,s,o)=>{if(t===2&&(o<6||o>21))return;let l=V(e,r,i,a,s);u(l,-.196,.177,0,.119,.392,.365,"#ffe2aa"),u(l,0,.401,0,.47,.123,.444,tt),u(l,-.194,.281,.185,.135,.071,.073,mn),Ut(c=>u(l,.128*c,.309,0,.131,.087,.33,"#ffe2aa",0,0,c*-.68))}),ye(e,0,.237+t*.121,0,1.481-.159*t,.166,mn,32)}ye(e,0,.557,0,.983,.044,"#c38b59",32),Ut(t=>He(n,t*1.684,0,1.129,.963,2))}),ui("eiffel","\u6668\u5149\u94C1\u5854",3,3,n=>{ul(n,3,3);let e="#ab613e",t="#834540",i=[.061,1.001];for(let[r,a]of[[.617,.787],[1.183,.544],[1.963,.367],[2.573,.252],[3.197,.146],[4.188,.108]]){let[s,o]=i;xn(4,0,(l,c,d)=>{let h=V(n,0,0,0,d);ee(h,o,s,o,a,r,a,o*.14+.053,e),s>.2?(ee(h,o,s,o,-a,r,a,.041,t),ee(h,-o,s,o,a,r,a,.041,t),u(h,0,r,a,2*a+.086,.057,.074,_o)):(u(h,o,.096,o,.334,.146,.334,mn),Ut(p=>ee(h,p*.819,.428,.819,p*.274,1.14,.543,.092,t)))}),i=[r,a]}for(let[r,a]of[[1.163,1.458],[2.563,.798],[4.206,.498]])u(n,0,r,0,a,.122,a,t),u(n,0,r+.081,0,a+.028,.057,a+.028,it),u(n,0,r+.202,0,a*.722,.174,a*.722,ut),u(n,0,r+.29,0,a*.829,.044,a*.829,e);k(n,0,4.725,0,.018,.098,.651,e,8),H(n,0,5.07,0,.055,.055,.055,it)}),ui("pagoda","\u4E91\u677E\u5B9D\u5854",3,3,n=>{ul(n,3,3),ye(n,0,.117,0,1.063,.176,tt,8),as(n,1.276,.856,4);let e="#b33622",t="#217769";for(let i=0;i<5;i++){let r=1.197-i*.117,a=.2+i*.641;u(n,0,a+.224,0,r*1.21,.451,r*1.21,e),xn(4,0,(s,o,l)=>{let c=V(n,0,a,0,l);yn(3,.362*r,d=>{u(c,d,.22,.606*r,.224*r,.297,.019,i===0?rr:hl),u(c,d,.22,.622*r,.028,.326,.029,e)}),u(c,.632*r,.216,.632*r,.094,.472,.094,e),ee(c,.863*r,.444,.863*r,r,.558,r,.068,t),H(c,.971*r,.391,.971*r,.047,.068,.047,it)}),et(n,0,a+.379,0,2*r,.288,2*r,it,r,r),et(n,0,a+.403,0,2.035*r,.269,2.035*r,t,i===4?.228:r,i===4?.228:r)}k(n,0,3.692,0,.01,.105,.581,it,8),yn(3,.114,i=>H(n,0,3.642+i,0,.116,.072,.116,it))}),ui("carousel","\u6728\u9A6C\u5706\u821E\u66F2",3,3,n=>{ye(n,0,.126,0,1.317,.241,ch,24),ye(n,0,.235,0,1.341,.066,it,24);let e=V(n,0,.262,0);Mt(e,"y",.313),ye(e,0,.036,0,1.312,.086,tt,24),ye(e,0,.725,0,.424,1.353,hi,16),xn(8,.411,(t,i,r)=>u(e,t,.721,i,.195,.826,.048,it,r)),xn(8,.942,(t,i,r,a)=>{let s=V(e,t,.496+a%2*.18,i,r);ye(e,t,.726,i,.033,1.352,it,8);let o=Yp[a%6];H(s,0,0,0,.255,.132,.121,Qe),u(s,.164,.111,0,.124,.291,.148,Qe,0,0,-.221),H(s,.228,.237,0,.124,.08,.084,Qe),u(s,.098,.178,0,.055,.176,.113,o,0,0,-.22),u(s,-.043,.052,0,.184,.106,.246,o),Ut(l=>{u(s,.172*l,-.132,0,.063,.173,.095,tt,0,0,l*.483),H(s,.203,.261,l*.075,.018,.018,.018,uh)})}),ye(e,0,1.385,0,1.307,.208,hi,24),ye(e,0,1.298,0,1.334,.067,it,24),xn(24,1.303,(t,i,r,a)=>H(e,t,1.396,i,.053,.053,.053,a%2?Qe:hl)),k(e,0,1.818,0,.086,1.414,.726,Qe,24),xn(12,1.392,(t,i)=>ee(e,t,1.494,i,0,2.239,0,.118,hi,.129)),dh(e,0,2.159,0,1.017,Mr),H(e,0,2.187,0,.143,.135,.143,it)}),ui("observatory","\u94F6\u6CB3\u5929\u6587\u53F0",3,3,n=>{ul(n,3,3),ye(n,0,.142,0,1.125,.231,mn,24),ye(n,0,.636,0,1.022,.896,Qe,24),xn(12,1,(i,r,a,s)=>{s?pt(n,i,.679,r,.278,.401,a,mn,ut,!1):Je(n,i,.239,r,.429,.604,0,Mr)}),as(n,1.397,.728,5),ye(n,0,1.126,0,1.118,.169,ut,24),ye(n,0,1.227,0,1.133,.043,it,24),H(n,0,1.188,0,1.051,1.062,1.051,dl,1);let e=V(n,0,1.212,0,.337);Ut(i=>Fe(e,.216*i,0,0,1.017,.041,Mr,32,0,fa));let t=V(e,0,0,0,0,.899);ye(t,0,1.218,0,.251,.756,Qe),ye(t,0,1.124,0,.289,.166,it),ye(t,0,1.573,0,.309,.204,ut),ye(t,0,1.683,0,.226,.023,ks),Ut(i=>He(n,i*.974,0,.744,.841,2))}),ui("clocktower","\u91D1\u949F\u62A5\u65F6\u5854",2,2,n=>{at(n,0,0,1.868,1.891,mn),u(n,0,.112,0,1.344,.204,1.344,_o),u(n,0,1.486,0,1.023,2.617,1.023,"#dc9a50"),xn(4,0,(e,t,i)=>{let r=V(n,0,0,0,i);yn(3,.24,a=>{Fr(r,a,.942,.516,.142,1.175,ut),u(r,a+.093,1.488,.539,.057,1.316,.071,tt)}),u(r,.506,1.394,.506,.133,2.436,.133,mn),B_(r,0,2.785,.594,.492),et(r,.658,3.507,.658,.174,.393,.174,it),Fr(r,0,.211,.514,.416,.631,rr)}),u(n,0,2.806,0,1.178,1.19,1.178,ut);for(let e of[.841,2.204,3.416])u(n,0,e,0,1.374,.148,1.374,it);et(n,0,3.478,0,1.352,.716,1.352,"#285667",.583,.583),u(n,0,4.294,0,.6,.266,.6,it),et(n,0,4.418,0,.678,.916,.678,ut),H(n,0,5.354,0,.071,.146,.071,it),as(n,.893,.742,4)}),ui("triumph","\u51EF\u65CB\u4E4B\u95E8",3,2,n=>{at(n,0,0,2.913,1.954,"#d5c6b8");let e="#f6d097";Ut(t=>{let i=t*.858;u(n,i,.111,0,.823,.202,1.317,mn),u(n,i,.821,0,.736,1.391,1.147,tt),u(n,i,1.257,0,.881,.126,1.247,e),Ut(r=>{u(n,i,.768,r*.571,.424,.722,.047,_o),H(n,i,.963,r*.611,.137,.137,.066,mn),et(n,i,.452,r*.611,.297,.407,.154,mn,.139,.117),Ut(a=>{ye(n,i+a*.307,.699,r*.553,.082,1.048,Qe,8),ye(n,i+a*.307,1.153,r*.553,.104,.085,mn,8)})}),He(n,1.311*t,0,.759,.844,2),He(n,1.311*t,0,-.759,.844,2)});for(let t=-5;t<=5;t++){let i=t*.281;u(n,.709*Math.sin(i),1.116+.709*Math.cos(i),0,.206,.453,1.143,e,0,0,-i)}u(n,0,1.749,0,2.467,.329,1.162,tt),u(n,0,1.945,0,2.623,.135,1.307,mn),u(n,0,2.126,0,2.362,.272,1.086,Qe),Ut(t=>{yn(9,.234,i=>u(n,i,2.133,t*.556,.148,.139,.023,mn)),H(n,t*.313,2.584,0,.369,.109,.081,it).rotation.z=t*.534,H(n,t*.244,2.488,0,.286,.079,.063,_o).rotation.z=t*.337}),H(n,0,2.437,0,.166,.236,.143,it),H(n,0,2.716,0,.101,.103,.093,it)}),ui("pyramid","\u6C34\u6676\u91D1\u5B57\u5854",3,3,n=>{at(n,0,0,2.893,2.893,tt,.084),u(n,0,.09,0,2.653,.031,2.653,"#3fa2be");function e(t,i,r){let a=V(n,t,.096,i);a.scale.setScalar(r),et(a,0,0,0,2,1.621,2,"#53b8d1"),xn(4,0,(s,o,l)=>{let c=V(a,0,0,0,l);ee(c,1,0,1,0,1.638,0,.061,Qe);for(let d=1;d<6;d++){let h=d/6;Ut(p=>ee(c,(2*h-1)*p,0,1,p*h,1.62*(1-h),h,.023,ks))}u(c,0,.04,1,2,.098,.053,ut)}),H(a,0,1.617,0,.092,.091,.092,it)}e(0,-.329,.943),Ut(t=>e(.923*t,.922,.379)),at(n,0,.982,.796,1.025,Qe,.129),u(n,0,.243,.589,.517,.31,.181,ut),et(n,0,.393,.589,.635,.255,.272,it),Ut(t=>u(n,t*.116,.244,.696,.197,.27,.035,ks))}),ui("temple","\u6668\u66E6\u795E\u6BBF",3,3,n=>{ul(n,3,3);for(let t=0;t<3;t++)u(n,0,.067+t*.089,0,2.561-t*.164,.089,2.708-t*.155,mn);u(n,0,.887,0,1.456,1.18,1.544,"#deb377"),Je(n,0,.294,.772,.653,.972,0,rr);function e(t,i){ye(n,t,.377,i,.146,.156,tt,8),k(n,t,.901,i,.092,.119,.939,Qe,10),ye(n,t,1.39,i,.146,.144,tt,10),u(n,t,1.506,i,.298,.102,.287,Qe)}Ut(t=>{yn(6,.354,i=>e(i,t*1.08)),yn(4,.431,i=>e(t*.886,i))}),u(n,0,1.626,0,2.277,.137,2.597,mn),u(n,0,1.747,0,2.398,.117,2.713,Qe),en(n,0,1.799,0,2.441,.637,2.719,"#ce5d35"),Ut(t=>{en(n,0,1.801,t*1.36,2.238,.564,.046,tt),en(n,0,1.824,t*1.384,1.947,.466,.036,mn),Ti(n,0,2.032,t*1.408,.143,.049,it),u(n,t*.569,2.115,0,1.399,.092,2.864,Qe,0,0,-t*.477)})}),ui("palace","\u84DD\u6E7E\u7687\u5BAB",4,3,n=>{let e="#159194";at(n,0,0,3.916,2.927,mn),u(n,0,.141,-.289,3.612,.227,1.958,tt),u(n,0,.838,-.329,3.116,1.228,1.516,"#ffa870"),u(n,0,1.465,-.329,3.259,.167,1.645,Qe);function t(i,r,a,s){ye(n,i,a,r,s*.991,s*.43,tt),H(n,i,a+.673*s,r,s,1.025*s,s,e,1),ye(n,i,a+.289*s,r,s*1.038,.062,it),k(n,i,a+1.658*s,r,.026,.528*s,.743*s,e),H(n,i,a+2.042*s,r,.102*s,.223*s,.102*s,it)}t(0,-.228,1.576,.741),Ut(i=>{ye(n,i*1.339,.99,.237,.378,1.473,tt,12),xn(8,.369,(r,a,s)=>Fr(n,r+i*1.339,1.064,a+.237,.141,.473,ut,s)),t(i*1.339,.237,1.742,.416),yn(4,.306,r=>pt(n,i*1.556,.896,r-.348,.193,.562,i*fa)),Fr(n,.713*i,.36,.436,.255,.798,ut),Ut(r=>He(n,i*(1.349+.226*r),0,1.063,1.091,2))}),u(n,0,.912,.429,.997,1.431,.47,tt),Fr(n,0,.249,.681,.772,1.207,e),Fr(n,0,.249,.711,.554,1.03,ut),et(n,0,1.614,.432,1.176,.26,.655,e,.65,.313),as(n,1.147,1.326,5)}),ui("greenhouse","\u851A\u84DD\u6C34\u6676\u5BAB",4,3,n=>{ul(n,4,3);let e="#6ccac8";u(n,0,.427,-.136,3.323,.796,1.612,e),u(n,0,.179,-.136,3.401,.302,1.649,mn),k(n,0,.824,-.136,.797,.797,3.336,e,24,0,fa),yn(11,.335,t=>{Fe(n,t,.821,-.136,.812,.042,Qe,24,0,fa),Ut(i=>u(n,t,.557,-.135+i*.818,.063,.526,.076,tt))}),Ut(t=>{u(n,0,.821,-.136+t*.819,3.428,.068,.055,tt),yn(5,.361,i=>u(n,t*1.669,.579,i-.122,.072,.99,.056,Qe)),yn(4,.332,i=>sn(n,t*1.12+i,.024,.968,t>0?hi:it,.136))}),ye(n,0,.844,-.134,.934,1.642,Mr,16),H(n,0,1.552,-.134,.932,.916,.932,ks,1),xn(8,0,(t,i,r,a)=>{a<4&&Fe(n,0,1.548,-.134,.94,.035,Qe,24,0,r)}),xn(12,.926,(t,i)=>ye(n,t,.886,i-.134,.047,1.472,tt,8)),ye(n,0,1.628,-.134,.998,.116,Qe,24),ye(n,0,2.438,-.134,.253,.115,Qe),H(n,0,2.509,-.134,.19,.18,.19,it),u(n,0,.539,.783,.893,1.023,.533,tt),en(n,0,1.039,.783,1.083,.452,.648,Mr),Je(n,0,.099,1.053,.539,.826,0,ut),as(n,1.24,.946,2)}),ui("opera","\u8D1D\u58F3\u6B4C\u5267\u9662",4,3,n=>{at(n,0,0,3.969,2.945,"#d6c3ab"),u(n,0,.156,-.194,3.526,.277,2.023,mn),u(n,0,.571,-.299,3.053,.535,1.674,ut),u(n,0,.844,-.299,3.269,.106,1.846,tt),yn(12,.26,t=>u(n,t,.57,.544,.059,.552,.054,it)),as(n,1.356,2.727,6),Ut(t=>{yn(6,.272,i=>u(n,1.528*t,.573,i-.279,.069,.527,.061,mn)),Wp(n,t*1.704,1.137)});function e(t,i,r,a,s,o){let l=V(n,t,.89,i,r),c=17;for(let d=0;d<c;d++){let h=d/(c-1)*2-1,p=Math.sqrt(1-h*h),x=s*(.174+.826*p),b=o*(.121+.442*p);ee(l,h*a*.627,0,-o*.57,h*a,x,b,a*.169,d%2?tt:Qe,.155),u(l,h*a,x*.498,b-.043,a*.136,x,.091,d%3?ut:"#417c93"),ee(l,h*a,0,b+.009,h*a,x,b+.009,.028,"#bf884e")}}e(-.694,-.433,-.208,.694,1.312,1.238),e(.739,-.498,.173,.614,.998,1.174),e(0,-.225,0,.627,1.883,1.586),e(-1.066,.211,-.122,.542,.817,.831),e(.942,.13,.236,.565,.679,.911)}),ui("arena","\u5F69\u8679\u4F53\u80B2\u573A",4,4,n=>{let e=V(n);e.scale.set(.953,1,.823),ye(e,0,.15,0,1.952,.281,ut,32),ye(e,0,.309,0,1.824,.087,"#ed7d54",32),xn(28,1.842,(t,i,r,a)=>{let s=V(e,t,0,i,r);u(s,0,.495,0,.426,.467,.206,a%2?dl:ut),u(s,0,.585,.114,.111,.608,.131,Qe,0,.198),u(s,0,.889,.034,.433,.121,.237,a%2?tt:it);for(let o=0;o<3;o++)u(s,0,.411+o*.139,-.348+o*.124,.346+o*.031,.228,.153,Yp[(a>>2)%6])}),u(n,0,.362,0,2.384,.032,1.35,"#45ae66"),yn(6,.396,t=>u(n,t+.097,.379,0,.195,.011,1.346,"#55bd6e")),Fe(n,0,.389,0,.257,.015,Qe,16,fa),u(n,0,.39,0,.029,.011,1.225,Qe),Ut(t=>{u(n,0,.39,t*.604,2.244,.018,.031,Qe),u(n,t*1.118,.39,0,.031,.018,1.228,Qe),u(n,t*.841,.39,0,.026,.018,.678,Qe),Ut(i=>{u(n,t*.98,.39,i*.339,.287,.018,.032,Qe),u(n,t*1.122,.496,i*.216,.032,.219,.034,Qe);let r=V(n,t*1.437,0,i*1.206,t*i*.718);ye(r,0,.771,0,.047,1.497,ut,8),u(r,0,1.546,0,.633,.368,.122,ut),yn(4,.143,a=>u(r,a,1.556,.065,.117,.269,.043,hl))}),u(n,t*1.122,.602,0,.032,.031,.474,Qe)}),u(n,0,.371,1.581,1.241,.692,.354,dl),u(n,0,.758,1.577,1.422,.142,.46,tt),yn(4,.272,t=>u(n,t,.288,1.758,.21,.553,.049,ut))}),ui("globe","\u661F\u73AF\u7EAA\u5FF5\u9986",2,2,n=>{ye(n,0,.109,0,.929,.2,mn,24),k(n,0,.376,0,.601,.771,.389,dl,24),xn(16,.68,(i,r,a)=>u(n,i,.364,r,.056,.412,.102,tt,a,-.369)),ye(n,0,.573,0,.747,.1,it,24),ye(n,0,.687,0,.323,.187,ut);let e=V(n,0,1.563,0,.353,0,-.339);Fe(e,0,0,0,.901,.047,it,36),ye(e,0,0,0,.037,1.919,it);let t=V(e);Mt(t,"y",.185),H(t,0,0,0,.738,.738,.738,"#297fc3",1),yn(5,.225,i=>Fe(t,0,i,0,Math.sqrt(.74**2-i*i),.013,ks,24,fa)),xn(8,0,(i,r,a)=>Fe(t,0,0,0,.74,.013,ks,24,0,a*.5));for(let[i,r,a,s]of[[0,.589,.302,.198],[.38,.293,.226,.188],[.266,-.072,.171,.306],[1.911,.264,.24,.206],[2.031,-.072,.176,.199],[-1.234,.245,.179,.276],[-.917,-.24,.207,.256],[-.798,-.538,.139,.207],[2.646,-.533,.189,.167]]){let o=V(t,0,0,0,i,-r);H(o,0,0,.727,a,s,.076,"#8bd14c")}Ut(i=>He(n,i*.756,0,.734,.793,2))}),ui("balloon","\u70ED\u6C14\u7403\u9A7F\u7AD9",2,2,n=>{at(n,0,0,1.89,1.92,mn),ye(n,0,.118,0,.813,.211,_o),ye(n,0,.233,0,.832,.057,tt),as(n,.918,.67,3),u(n,0,.498,0,.711,.523,.711,"#a15b31"),yn(3,.18,t=>u(n,0,.532+t,0,.763,.062,.763,it)),xn(4,.462,(t,i,r)=>{ee(n,t,.732,i,t*.569,1.552,i*.569,.038,rr),u(n,t,.522,i,.079,.429,.079,tt)},vo/4),ye(n,0,1.337,0,.116,.323,ut),H(n,0,1.503,0,.096,.201,.096,hl);let e=V(n,0,2.518,0);Mt(e,"y",.119),k(e,0,-.624,0,.765,.214,.809,hi,16),ye(e,0,-.993,0,.267,.145,hi),xn(12,.452,(t,i,r,a)=>{let s=V(e,t,0,i,r),o=a%2?hi:it;H(s,0,0,0,.281,.938,.466,o,1),k(s,0,-.637,-.153,.233,.064,.739,o,8,.287),H(s,0,-.094,.429,.233,.131,.069,Qe)}),ye(e,0,.567,0,.424,.679,hi),H(e,0,.837,0,.373,.142,.369,it),Ut(t=>St(n,t*.765,0,.756,.151))}),ui("leaning","\u767D\u77F3\u659C\u5854",2,2,n=>{ye(n,0,.063,0,.948,.124,mn,24);let e=V(n,-.194,.123,0,0,0,-.124);ye(e,0,1.35,0,.458,2.7,"#b57951",24),ye(e,0,2.961,0,.294,.409,rr,16);for(let t=0;t<7;t++){let i=t*.45,r=t===6?.394:.573;ye(e,0,i+.043,0,r+.09,.113,Qe,24),ye(e,0,i+.126,0,r+.037,.057,mn,24),xn(13,r,(a,s,o)=>{ye(e,a,i+.284,s,.047,.373,tt,8),u(e,a,i+.411,s,.133,.076,.124,Qe,o)})}ye(e,0,2.761,0,.661,.113,Qe,24),ye(e,0,3.193,0,.521,.123,tt,24),dh(e,0,3.244,0,1.225,hi),Ut(t=>He(n,t*.776,0,-.735,.991,2))}),ui("sailtower","\u5E06\u5F71\u9152\u5E97",3,3,n=>{ul(n,3,3);let e="#2787b4";ye(n,0,.173,0,1.182,.288,tt,24),ye(n,0,.409,0,1.051,.21,ut,24),ye(n,0,.597,0,1.172,.173,Qe,24),as(n,1.429,1.05,6);let t=V(n,0,0,0,.174);ye(t,-.688,2.509,0,.157,4.57,Qe),k(t,-.688,5.101,0,.018,.069,.867,ut,8);for(let i=0;i<18;i++){let r=i/18,a=.749+.212*i,s=1.441*(1-r)+.817*Math.sin(r*vo),o=.931*(1-r*.756),l=s*.5-.68;u(t,l,a,0,s,.211,o,i%3===0?Mr:e),u(t,l,a+.099,0,s+.112,.041,o+.112,Qe),i%3===0&&Ut(c=>{let d=r+.1667;ee(t,s-.68,a-.091,o*.501*c,1.441*(1-d)+.817*Math.sin(d*vo)-.68,a+.541,.466*(1-d*.756)*c,.094,Qe)})}Ut(i=>{ee(t,-.668,.581,i*.61,-.689,4.769,i*.167,.128,Qe),ee(t,.768,.591,i*.695,-.689,4.769,i*.167,.109,tt)}),ye(t,-.902,3.948,.043,.457,.171,Qe,24),ye(t,-.902,4.047,.043,.403,.052,"#4e977b",24),Ut(i=>u(t,-.902+i*.092,4.079,.043,.056,.017,.278,Qe)),u(t,-.902,4.079,.043,.158,.017,.048,Qe)})];var qp=[],pl=(n,e,t)=>qp.push({id:n,name:e,w:1,d:1,build:t,lamp:!0,fresh:!0}),Hs="#25404e",To="#d99431",u4="#ffe196",h4="#b6f6ff",k_="#ffc0d2";function _f(n,e,t=Hs,i=To){for(let[r,a,s,o]of[[0,.173,.044,"#e1c89e"],[.044,.132,.054,t],[.096,.093,.091,t],[.183,.084,.025,i],[.207,.062,.08,t]])ae(n,0,r,0,a,s,o,10);k(n,0,(e+.252)/2,0,.026,.048,e-.252,t,10);for(let r of[.306,e-.04])ae(n,0,r,0,.051,.033,i,10)}function Zp(n,e=fe){for(let t of W)St(n,.151*t,.001,-.075,.111),sn(n,.167*t,.013,.062,e,.052)}function Jp(n,e,t,i,r,a,s,o=2.21){let l=H(n,e,t,i,r,r,r,a,1);ia(l,a,s,o,r*3.65)}pl("gaslamp","\u8537\u8587\u53CC\u706F",n=>{_f(n,1.143);for(let e of W){let t=e*.269;ee(n,0,.703,0,t,.965,0,.032,Hs),u(n,t*.5,.963,0,.286,.044,.059,Hs),Fe(n,e*.088,.923,0,.075,.012,To,14),k(n,t,1,0,.094,.039,.069,Hs,6),ia(k(n,t,1.145,0,.122,.083,.234,u4,6),u4,.69,2.39,.48),ft(6,.125,(i,r)=>ee(n,t+.633*i,1.027,r*.633,t+i,1.263,r,.014,Hs)),k(n,t,1.316,0,.033,.157,.116,Hs,6),Se(n,t,1.399,0,.036,ue)}Se(n,0,1.174,0,.048,ue),Zp(n,Kt)});pl("swan","\u767D\u9E6D\u5F2F\u81C2\u706F",n=>{let e=V(n,0,0,-.227);_f(e,1.203,"#57788f",N);let t=[0,1.18];for(let i=1;i<=8;i++){let r=ot*i/8,a=.312*(1-Gt(r)),s=1.18+.312*Nt(r);ee(e,0,t[1],t[0],0,s,a,.066,"#57788f"),t=[a,s]}u(e,0,1.489,.459,.191,.062,.401,ge),u(e,0,1.531,.46,.16,.033,.308,Be),ia(u(e,0,1.445,.481,.169,.052,.338,"#d9f7ff"),"#b1e4ff",1.49,2.87,.57);for(let i of W)for(let r=0;r<3;r++)u(e,i*.068,1.56,.373+r*.086,.012,.026,.034,N);u(e,0,.102,0,.229,.184,.215,"#88a3ad"),Te(4,.053,i=>u(e,i,.107,.11,.026,.079,.009,ge))});pl("palacelamp","\u957F\u5B89\u5BAB\u706F",n=>{_f(n,1.016,"#9e3030",ue),u(n,0,.953,0,.714,.053,.061,Xe);for(let e of W){ee(n,e*.041,.781,0,e*.227,.947,0,.037,Xe);let t=V(n,e*.274,.899,0);ae(t,0,-.046,0,.025,.095,ue),ia(H(t,0,-.174,0,.123,.154,.119,"#ff683a",1),"#ff813b",.74,2.15,.468);for(let i of W)ae(t,0,-.189+i*.139,0,.075,.035,ue,8);for(let i of[-1,0,1])u(t,.022*i,-.391,0,.015,.146,.018,fe);Se(t,0,-.314,0,.03,To)}ia(k(n,0,1.159,0,.159,.149,.321,"#ffd77c",8),"#ffbc66",.826,2.44,.582);for(let e of W)for(let t of W)u(n,e*.112,1.157,.111*t,.025,.336,.024,Xe);et(n,0,1.31,0,.468,.146,.466,Hs,.148,.143);for(let e of W)for(let t of W)ee(n,e*.146,1.363,t*.152,e*.267,1.398,t*.267,.036,Hs);Se(n,0,1.502,0,.056,ue),Zp(n)});pl("pearls","\u73CD\u73E0\u7403\u706F",n=>{_f(n,1.215,Be,N);for(let e of W)ee(n,0,.763,0,.235*e,.987,0,.043,Be),ae(n,.235*e,.96,0,.071,.054,ue),Jp(n,.235*e,1.104,0,.136,"#fff5c3",.461);ae(n,0,1.213,0,.087,.057,Be),Jp(n,0,1.418,0,.177,"#fff3c7",.79,2.496),Fe(n,0,1.418,0,.177,.013,To,24,ot),Zp(n,"#b799fb")});pl("moonlamp","\u661F\u6708\u8DEF\u706F",n=>{_f(n,.937,"#394478",ue),Fe(n,0,1.239,0,.324,.026,To,26);for(let t=0;t<11;t++){let i=-1.844+t*.31,r=.036+.051*Nt(t*Ln/10),a=Se(n,Nt(i)*.258,1.254-Gt(i)*.258,0,r,"#ffd25b");a.userData.lampGlass=!0}u(n,.078,1.483,0,.014,.134,.016,To),hr(n,.078,1.322,.002,.143,"#fff19d").traverse(t=>{t.isMesh&&(t.userData.lampGlass=!0)}),ia(Se(n,.078,1.316,.021,.066,"#ffe380"),"#ffe380",1.28,2.244,.62),Se(n,0,1.591,0,.034,"#ffa938");for(let t of W)sn(n,.186*t,.01,.014,"#ffce4e",.092)});pl("lilylamp","\u90C1\u91D1\u9999\u82B1\u706F",n=>{_f(n,.892,"#307966",ue);for(let e of[-1,0,1]){let t=e*.253,i=e===0?1.142:e>0?.914:.736,r=e===0?-.065:.057;ee(n,0,.305,0,t,i-.132,r,.033,Be);let a=V(n,t,i,r),s=[k_,"#fff5a0","#ffafdb"][e+1];Jp(a,0,.01,0,.121,s,.578),ft(5,.087,(o,l,c,d)=>{let h=V(a,o,0,l,c),p=H(h,0,-.021,0,.076,.149,.047,d%2?Kt:s);p.rotation.x=.246,p.userData.lampGlass=!0}),H(n,t*.535,.545,r,.067,.199,.048,In).rotation.z=e*-.692}ft(7,.136,(e,t,i,r)=>{let a=V(n,e,.137,t,i);H(a,0,0,.027,.081,.203,.065,r%2?In:"#439445").rotation.x=.825})});pl("seaglass","\u6D77\u84DD\u5F15\u822A\u706F",n=>{ae(n,0,.004,0,.231,.058,"#eaca97"),k(n,0,.375,0,.119,.176,.631,N,12);for(let e=0;e<3;e++)k(n,0,.14+e*.216,0,.17-.019*e,.177-.019*e,.093,Be,12);ae(n,0,.687,0,.206,.075,ge),ia(k(n,0,.961,0,.133,.141,.403,h4,12),h4,1.361,2.47,.592),ft(6,.161,(e,t)=>ae(n,e,.758,t,.014,.404,Hs,7));for(let e of[.815,1.062])ae(n,0,e,0,.168,.019,To);k(n,0,1.25,0,.06,.233,.186,Be,12),Fe(n,0,1.397,0,.081,.019,To,16),Fe(n,0,.442,.172,.136,.034,"#ff6245",18);for(let e of W)u(n,0,.439+e*.133,.172,.052,.067,.075,N)});var Kp=[],ss=(n,e,t,i,r)=>Kp.push({id:n,name:e,w:t,d:i,build:r,fresh:!0}),So="#7d4836",ca="#268453",Qp="#98c73d";function jp(n,e){k(n,0,e/2,0,.037,.091,e,So,8),ft(5,.167,(t,i,r,a)=>ee(n,0,.162,0,t,.018,i,.049,So))}function e1(n,e){for(let t=1;t<28;t++){let i=t*2.4,r=.103+t*.011;H(n,r*Nt(i),.013,r*Gt(i),.039,.014,.024,e[t%e.length]).rotation.y=i}}ss("gingko","\u91D1\u79CB\u94F6\u674F",1,1,n=>{let e=["#eca420","#ffbe0b","#ffda3e","#ffe775"];jp(n,1.18);for(let t=0;t<18;t++){let i=t*2.4,r=.277-t*.012,a=V(n,0,.494+t*.051,0,i);ee(a,0,0,0,0,.272,r,.033,So),H(a,0,.253,r,.206-t*.004,.229,.178,e[Math.floor(t/5)]).rotation.x=.47,H(a,.034,.384,r+.064,.107,.151,.089,e[Math.min(3,1+Math.floor(t/6))]).rotation.x=.52}e1(n,e)});ss("redmaple","\u4E39\u67AB\u6811",1,1,n=>{let e=["#b22432","#e23b28","#ff5833","#ff8c31"];ee(n,.056,.013,0,-.077,.523,0,.118,So),ee(n,-.077,.523,0,.072,1.035,-.053,.08,So);for(let t=0;t<9;t++){let i=t*2.4,r=.265-t*.019,a=.662+t*.064,s=Nt(i)*r,o=Gt(i)*r;ee(n,-.072+t*.016,a-.252,0,s,a,o,.048,So);let l=V(n,s,a,o,i);H(l,0,0,0,.224,.115,.211,e[t<6?0:1]),ft(5,.122,(c,d,h,p)=>H(l,c,.061+.022*Nt(p*t),d,.127,.087,.115,e[1+(t+p)%2])),H(l,0,.103,.014,.165,.093,.15,e[t>6?3:2])}e1(n,e)});ss("jacaranda","\u84DD\u82B1\u6979",1,1,n=>{jp(n,.816),ft(8,.241,(e,t,i,r)=>{let a=.874+.086*Nt(3*i);ee(n,0,.393,0,e,a,t,.047,So);let s=V(n,e,a,t,i);H(s,0,0,0,.171,.169,.193,"#7957bc"),ft(5,.105,(o,l,c,d)=>Se(s,o,.072+.063*Gt(d*3.2),l,.102,["#955dde","#a891ff","#bb91ff"][(r+d)%3]));for(let o of W)Se(s,o*.069,.16,.052,.066,"#dac0ff")}),H(n,0,1.163,0,.287,.239,.271,"#a281eb"),ft(6,.157,(e,t,i,r)=>Se(n,e,1.261+.044*Gt(3*i),t,.118,r%2?"#c0a2ff":"#dcc8ff")),e1(n,["#c4a5ff","#b886fb"])});ss("cocopair","\u6D77\u98CE\u6930\u6797",2,1,n=>{for(let e of W){let t=V(n,.247*e,.015,-.044*e);t.scale.setScalar(e>0?.814:1);let i=V(t,0,0,0,0,0,-e*.161);for(let a=0;a<11;a++)k(i,0,.055+a*.109,0,.065,.093-a*.002,.119,a%2?"#ad6239":"#cc8643",8);let r=V(i,0,1.206,0,0,0,e*.161);ft(9,0,(a,s,o,l)=>{let c=l%2?.085:.191,d=V(r,0,0,0,o);H(d,0,c*.49,.124,.106,.05,.177,l%2?"#34a05d":Qp).rotation.x=-c*3.4,H(d,0,c-.055,.318,.089,.042,.156,l%2?ca:In).rotation.x=.58;for(let h of W)H(d,h*.067,c-.048,.276,.041,.037,.122,In).rotation.y=.417*h}),ft(4,.106,(a,s,o,l)=>Se(r,a,-.063,s,.083,l%2?"#97512a":"#c07730")),St(t,0,.003,.156,.154,In),sn(t,.183,.014,.066,"#ff6062",.086)}Qa(n,-.025,.032,-.192,.156)});ss("willow","\u5782\u4E1D\u67F3",1,1,n=>{jp(n,1.06),H(n,0,1.087,0,.351,.227,.332,ca),ft(13,.297,(e,t,i,r)=>{ee(n,0,.682,0,e,1.126,t,.042,So);let a=V(n,e,1.131,t,i),s=["#48aa5c","#7ac744","#b2d947"][r%3];H(a,0,0,-.039,.158,.134,.204,s);for(let o of W){let l=.416+.195*Gt(r*4.7+o)+.226;H(a,o*.042,-l*.413,.089,.096,l*.524,.075,s).rotation.x=-.117,k(a,o*.042,-l*.833,.124,.061,.006,l*.441,o===1?Qp:s,6)}}),H(n,0,1.227,0,.279,.159,.271,Qp),St(n,-.156,.037,0,.133,ca),sn(n,.043,.018,.168,N,.071)});ss("sunflowers","\u5411\u65E5\u8475\u82B1\u7530",1,1,n=>{Te(3,.321,(e,t)=>Te(3,.287,(i,r)=>{let a=.822-.188*r+.072*Nt(2*t+3*r);ae(n,e,0,i,.017,a,ca,7);for(let o of W)H(n,e+o*.057,a*.474+o*.069,i,.051,.096,.057,o<0?In:ca).rotation.z=-o*.805;let s=V(n,e,a,i,.43*(t-1)+.172,-.39);ft(10,.098,(o,l,c,d)=>{let h=V(s,o,l,0,0,0,-c);H(h,0,0,0,.035,.058,.025,d%2?"#ffe141":"#ffb21c")}),k(s,0,0,.013,.079,.077,.054,"#884528",12,ot),ft(6,.046,(o,l)=>Se(s,o,l,.043,.012,"#d48037"))}))});ss("lavender","\u85B0\u8863\u8349\u5784",2,1,n=>{u(n,0,.021,0,1.947,.044,.93,"#99b94e");for(let e of W)u(n,0,.074,.436*e,1.943,.098,.061,"#d49d60"),Te(4,.612,t=>u(n,t,.106,.429*e,.071,.208,.079,Ke));Te(7,.266,(e,t)=>Te(3,.251,(i,r)=>{St(n,e,.067,i,.138,ca),ft(4,.068,(a,s,o,l)=>{let c=.334+.077*Gt(4*t+r+l*5),d=V(n,e+a,c,i+s,o,.168);ae(d,0,-.207,0,.012,.207,In,6),k(d,0,.013,0,.034,.052,.142,["#794cc1","#bf8af6","#975ee6"][(l+t+r)%3],7),H(d,0,.103,0,.038,.065,.039,l%2?"#daacff":"#b997fb")})}))});ss("hydrangea","\u7EE3\u7403\u82B1\u7BF1",1,1,n=>{ft(9,.3,(t,i,r,a)=>{let s=V(n,t,.136,i,r);H(s,0,0,0,.152,.146,.188,a%2?ca:In),H(s,0,.085,.078,.088,.176,.068,a%2?"#42af74":ca).rotation.x=.643});let e=["#65a7ff","#ffa0c2","#9473e4","#68ddf7"];for(let t=0;t<8;t++){let i=V(n,t?Nt(t*.8976)*.289:0,t?.344+.041*Gt(3*t):.476,t?Gt(t*.8976)*.289:0);Se(i,0,0,0,.16,e[t%4]);for(let r=0;r<19;r++){let a=.127-r*.01,s=Math.sqrt(.0196-a*a),o=r*2.4;Se(i,s*Nt(o),a,s*Gt(o),.054,r%5?e[t%4]:N)}}});ss("wisteria","\u7D2B\u85E4\u82B1\u5ECA",2,1,n=>{Te(7,.256,(e,t)=>u(n,e,.02,0,.233,.041,.868,t%2?"#efdab1":"#efc396"));for(let e of W){u(n,0,1.139,e*.328,1.907,.086,.068,Xe);for(let t of W){let i=V(n,.752*t,0,.331*e);u(i,0,.565,0,.089,1.113,.089,Tt),u(i,0,.128,0,.151,.254,.151,Ke),ee(i,0,.772,0,-.297*t,1.113,0,.061,Xe);for(let r=0;r<8;r++)H(i,.048*Nt(r*1.42),.289+r*.109,.043*Gt(r*1.42),.073,.111,.067,r%2?ca:In)}}Te(9,.216,(e,t)=>{u(n,e,1.201,0,.086,.084,.967,Tt),Te(3,.295,(i,r)=>{if(H(n,e,1.246+.033*Nt(t*r),i,.145,.104,.188,(t+r)%2?ca:In),r===1)return;let a=1.249,s=.213+.086*Gt(t*5.16+r),o=V(n,e,a,Math.sign(i)*.376);for(let l=0;l<5;l++){let c=.096-l*.014;H(o,.019*Nt(l*3),-.021-s*l/3,.025,c,c*1.43,c,["#8358cb","#a475f4","#b590ff","#cdabff","#e1baff"][l])}})})});ss("glowbrook","\u6D41\u8424\u6D45\u6EAA",2,2,n=>{u(n,0,.021,0,1.96,.043,1.96,"#8dbc56");for(let e=-4;e<=4;e++){let t=e*.216,i=Nt(3*t)*.293;u(n,t,.046,i,.217,.017,.775,"#67dbd1"),u(n,t,.058,i,.217,.01,.509,"#2dadba"),u(n,t,.065,i+.11*Gt(e),.122,.012,.035,"#a7f2f1");for(let r of W)Qa(n,t,.084,i+.428*r,.113),St(n,t,.067,i+.519*r,.106,e%2?ca:In)}for(let e of W){let t=V(n,.505*e,.045,-.651*e);for(let i=-1;i<=1;i++)St(t,i*.259,0,0,.172),sn(t,i*.259,.069,.173*e,e>0?ue:Kt,.082),Te(3,.066,(r,a)=>{let s=.474+.094*Nt(i+2*a);ae(t,i*.238+r,0,-.099*e,.015,s,ca,6),H(t,i*.238+r,s,-.099*e,.041,.11,.04,a===1?ue:Tt)})}for(let e=-2;e<=2;e++)k(n,.062*Nt(e*2),.115,e*.271,.145,.123,.124,e%2?"#c3af93":"#fff4cf",7);for(let e=0;e<3;e++){let t=V(n,0,.25+e*.115,0);ft(5,.323+e*.209,(i,r,a,s)=>{let o=.089*Nt(a*3);Se(t,i,o,r,.031,"#fff48d").userData.inlay=!0;for(let l of W)H(t,i+l*.024,o+.019,r,.016,.019,.038,N).rotation.z=l*-.63},e),Mt(t,"y",e===1?-.58:.367+e*.189)}});var gl=Math.PI,ml=gl*.5,H_=2*gl,wn="#fff2cd",zt="#fffbeb",Zr="#e4c798",Mh="#b67439",da="#ffb32b",Jn="#ffdc53",gn="#f44754",Br="#ff93a8",N_="#bc3549",V_="#a47ae6",xl="#ff8e36",t1="#208ed0",ph="#38d8df",mh="#acfff3",xh="#208a8b",gh="#205e5d",os="#429449",p4="#86bf38",bh="#297955",ar="#324f60",Ao="#bb673c",Ns="#e99b50",n1="#804735",br=(n,e,t)=>{for(let i=0;i<n;i++)t((i-(n-1)/2)*e,i)},Ai=(n,e,t,i=0)=>{for(let r=0;r<n;r++){let a=i+r*H_/n;t(e*Math.sin(a),e*Math.cos(a),a,r)}},yt=(n,e,t,i,r,a=24)=>k(n,0,e+i*.5,0,t,t,i,r,a),Vn=(n,e,t,i,r,a)=>H(n,e,t,i,r,r*.77,r,a);function Sf(n,e,t,i,r,a,s){let o=He(n,e,t,i,r,a);o.scale.x=o.scale.z=s}function Ri(n,e,t,i,r,a=0){Vn(n,e,a+i*.56,t,i,os),Ai(5,i*.62,(s,o,l,c)=>{let d=i*(c%2?.32:.28);H(n,e+s,a+i*1.12,t+o,d,d*.87,d,c===0?zt:r)},3*e+2*t),Vn(n,e,a+i*1.36,t,i*.36,r===zt?Jn:r)}function yh(n,e,t,i=0,r=0){let a=V(n,e,r,t,i);for(let s of[-1,1]){let o=s*.212;for(let l of[-.071,.071])u(a,o,.065,l,.032,.13,.032,ar);u(a,o,.12,0,.037,.024,.22,ar),ee(a,o,.105,-.072,o,.316,-.115,.031,ar),u(a,o,.2,.067,.022,.145,.022,ar),u(a,o,.25,-.01,.032,.022,.195,ar)}br(3,.067,s=>u(a,0,.15,s,.578,.034,.058,Ns)),br(2,.071,s=>u(a,0,.26+s,-.088-s*.23,.582,.061,.032,Ao,0,-.2))}function m4(n,e,t,i){k(n,e,t+.075,i,.056,.081,.15,ar,8),k(n,e,t+.356,i,.023,.039,.53,ar,8);for(let r of[.15,.51,.59])k(n,e,t+r,i,.05,.05,.025,da,8);k(n,e,t+.625,i,.095,.05,.065,ar,8),ia(k(n,e,t+.733,i,.098,.075,.168,"#fff5a3",6),"#ffcf70",1.24,2.36,.46),Ai(6,.09,(r,a)=>ee(n,e+.78*r,t+.65,i+.78*a,e+r,t+.82,i+a,.011,ar)),k(n,e,t+.854,i,.039,.135,.096,ar,6),Vn(n,e,t+.915,i,.041,da)}function x4(n,e,t,i,r,a){u(n,e,.072,t,i,.12,r,Ao),u(n,e,.137,t,i+.035,.041,r+.035,Ns),u(n,e,.159,t,i-.025,.016,r-.025,n1);let s=Math.round(i/(r*.77));br(s,i/s,(o,l)=>Ri(n,e+o,t,.54*r,l%2?a:zt,.147))}function O_(n){at(n,0,0,2,2,"#dab88a",.018),at(n,0,0,1.88,1.88,"#f5dfb4",.024);for(let r of[-1,1])for(let a of[-1,1]){let s=r*.782,o=a*.782;k(n,s,.055,o,.216,.216,.062,wn,8),k(n,s,.091,o,.176,.176,.03,bh,8),Ri(n,s,o,.177,r===a?gn:Br,.1)}Ai(16,.873,(r,a,s)=>u(n,r,.027,a,.127,.009,.048,Zr,s)),yt(n,.026,.835,.045,Zr,24),yt(n,.071,.792,.044,zt,24),yt(n,.115,.741,.1,"#cd9467"),yt(n,.215,.776,.042,wn),yt(n,.257,.75,.016,zt),yt(n,.273,.673,.012,"#25b9d4"),yt(n,.285,.608,.01,ph),yt(n,.29,.248,.053,wn,12),k(n,0,.424,0,.114,.197,.168,Zr,12),yt(n,.492,.17,.04,da,12),k(n,0,.587,0,.386,.156,.134,wn,20),yt(n,.632,.4,.036,zt,20),yt(n,.668,.352,.015,ph,20),k(n,0,.755,0,.071,.108,.171,wn,12),yt(n,.814,.105,.032,da,12),k(n,0,.894,0,.229,.076,.099,wn,16),yt(n,.923,.244,.035,zt,16),yt(n,.958,.204,.015,ph,16);let e=(r,a,s,o,l,c,d,h)=>{Ai(r,s,(p,x,b,y)=>{let g=V(n,p,a,x,b),m=0,v=0;for(let E=1;E<=5;E++){let A=E/5,I=A*o,C=4*l*A*(1-A)-c*A*A;ee(g,0,v,m,0,C,I,h*(E===5?.8:1),E<3?mh:"#79f4fc"),v=C,m=I}Vn(g,0,-c+.004,o,h*1.55,zt),Vn(g,.038,-c+.048,o-.014,h*.52,mh)},d)};e(8,.683,.318,.255,.131,.389,0,.043),e(5,.97,.174,.142,.074,.289,.2,.028),k(n,0,1.046,0,.027,.092,.157,da,10);let t=V(n,0,1.25,0,.58);k(t,0,0,0,.108,.108,.057,da,5,ml),Ai(5,0,(r,a,s)=>{let o=V(t,0,0,0,0,0,s);et(o,0,.067,0,.139,.141,.065,Jn)}),H(t,0,0,0,.087,.087,.05,Jn);let i=V(n);Ai(17,.46,(r,a,s,o)=>{let l=V(i,0,0,0,s);if(o%3===0){let c=.46+.08*Math.cos(s*5);u(l,0,c,.54,.083,.015,.015,zt),u(l,0,c,.54,.015,.097,.015,zt)}else{let c=.02+o%3*.004;H(l,0,.706+.142*Math.sin(s*3),.43+.04*Math.cos(o*2),c,c*1.3,c,mh)}}),Mt(i,"y",.68)}function $_(n){at(n,0,0,3,.41,"#f2d39b"),at(n,0,0,.43,2,"#efcd95",.021),yt(n,.021,.443,.019,"#cf9d71",12),yt(n,.04,.393,.014,wn,12),yt(n,.054,.316,.014,"#e7b97e",12),yt(n,.068,.18,.014,wn,12);for(let e of[-1,1])yh(n,.724*e,-.387),m4(n,1.205*e,0,.355),Sf(n,1.055*e,0,-.589,1.14,e<0?3:0,.83),He(n,.419*e,0,.682,.869,2),St(n,.567*e,0,-.741,.193),Ri(n,1.306*e,-.433,.175,e<0?Jn:gn),Ri(n,.684*e,.536,.19,e<0?gn:V_),x4(n,1.026*e,.764,.718,.207,gn)}function z_(n){at(n,0,0,2,2,"#f7dfb1");for(let e of[-1,1])for(let t of[-1,1]){let i=V(n,0,0,0,(e<0?gl:0)+(t<0?ml:0));u(i,.493,.034,.493,.705,.05,.705,Zr),u(i,.493,.065,.493,.66,.022,.66,bh),u(i,.493,.14,.763,.662,.175,.117,os),u(i,.763,.14,.442,.117,.175,.524,os),He(i,.715,.08,.715,.827,2);let r=e<0?N_:gn;for(let a of[.281,.526])for(let s of[.281,.526])Ri(i,a,s,.148,a===s?r:Jn,.064)}yt(n,.021,.207,.107,Zr,10),yt(n,.128,.175,.04,wn,10),k(n,0,.224,0,.172,.118,.124,Mh,10),yt(n,.282,.192,.04,wn,10),Vn(n,0,.419,0,.201,os),Vn(n,0,.626,0,.121,p4)}function X_(n){at(n,0,0,2,1,"#f2deb5",.014),at(n,0,-.18,1.92,.529,"#98c953",.023);for(let e of[-1,1])Sf(n,e*.64,.024,-.124,1.075,0,.73),Ri(n,e*.813,.094,.138,e<0?gn:Br,.022),St(n,e*.448,.023,-.116,.114);yh(n,0,.126)}function hh(n){return e=>{n===2?(He(e,-.127,0,-.113,1.396,2),He(e,.148,0,.127,1.01,2)):n===1?He(e,0,0,-.043,1.355,n):Sf(e,0,0,0,1.226,n,1.02),St(e,.214,0,-.21,.147),St(e,-.238,0,.109,.123),n===1?(Qa(e,-.154,0,.2,.133),Qa(e,.124,0,.218,.073)):(sn(e,-.158,0,.186,n===3?zt:Jn,.079),sn(e,.183,0,.219,n===3?Br:gn,.069)),n===3&&Ai(15,.363,(t,i,r,a)=>{let s=.72+.28*Math.cos(a*3);H(e,t*s,.009,i*s,.034,.01,.022,a%3?Br:"#ffd4df")})}}function G_(n){yt(n,0,.455,.046,Zr,12),yt(n,.046,.418,.036,zt,12),yt(n,.082,.389,.019,n1,12),Ai(10,.283,(e,t,i,r)=>Ri(n,e,t,.108,r%2?gn:Br,.089)),Ai(5,.142,(e,t,i,r)=>Ri(n,e,t,.103,Jn,.115)),Ri(n,0,0,.137,zt,.138)}function Y_(n){u(n,0,.13,0,1,.26,.324,bh),u(n,0,.275,0,1,.167,.359,os),br(6,.147,(e,t)=>{Vn(n,e,.349,0,.136,t%2?"#6db745":"#7dc747");for(let i of[-1,1])Vn(n,e,.337,i*.12,.098,os);t%2?Vn(n,e,.37,.18,.047,Br):Vn(n,e,.34,.187,.034,zt)})}function W_(n){yt(n,0,.19,.055,Zr,8),m4(n,0,.054,0);for(let e of[-1,1])k(n,e*.152,.586,0,.081,.059,.119,Ao,8),ee(n,0,.834,0,e*.148,.834,0,.024,ar),ee(n,e*.148,.834,0,e*.148,.625,0,.012,ar),Ri(n,e*.152,0,.125,e<0?gn:Br,.605)}function J_(n){at(n,0,0,1,1,"#ecd8ad"),yh(n,0,.047,0,.022),x4(n,0,-.259,.798,.204,gn)}function Q_(n){at(n,0,0,.521,1);for(let e of[-1,1]){let t=.334*e;for(let i of[-.157,.157])u(n,t,.405,i,.053,.81,.053,wn),u(n,t,.087,i,.083,.172,.083,Zr),ee(n,t,.791,i,.2*e,.934,i,.049,wn),ee(n,.2*e,.934,i,0,1.004,i,.046,wn);for(let i=0;i<4;i++){let r=.219+i*.167;u(n,t,r,0,.035,.031,.335,zt),ee(n,t,r,-.151,t,r+.152,.151,.018,zt),ee(n,t,r,.151,t,r+.152,-.151,.018,zt)}for(let i=0;i<6;i++){let r=.179+i*.126,a=.115+Math.cos(i*1.861)*.113;Vn(n,t,r,a,.1,os),Vn(n,t+.03*e,r+.04,a+.072,.054,i%2?gn:Br)}Ri(n,t,.29,.126,gn),St(n,t,0,-.189,.13)}br(7,.112,(e,t)=>{let i=.962-1.52*e*e;u(n,e,i,0,.038,.041,.432,wn),Vn(n,e,i+.055,-.073,.124,os),Ri(n,e,.121,.109,[Br,zt,gn][t%3],i+.006)})}function q_(n){yt(n,0,.355,.057,Zr,8),k(n,0,.175,0,.302,.208,.268,Ao,10),yt(n,.244,.319,.062,Ns,10),yt(n,.238,.295,.024,wn,10),yt(n,.306,.275,.016,n1,10),k(n,0,.556,0,.066,.104,.48,Mh,8);for(let e=0;e<4;e++)k(n,0,.409+e*.096,0,.092,.079,.036,Ns,8);Ai(10,0,(e,t,i,r)=>{let a=V(n,0,.787,0,i),s=r%2?.338:.264,o=r%2?.092:.252,l=r%3?os:p4;ee(a,0,0,0,0,o,s*.643,.095,l,.047),ee(a,0,o,s*.643,0,o-.059,s,.141,l,.056),ee(a,0,o-.059,s,0,o-.183,s*1.16,.074,l,.041)}),Ai(6,.179,(e,t,i,r)=>Ri(n,e,t,.095,r%2?gn:Jn,.306))}function Z_(n){at(n,0,0,1.93,1.93,"#bd7749",.034),at(n,0,0,1.83,1.83,"#f6d994",.048);let e=V(n,-.5,0,-.231);for(let a of[-1,1]){for(let s of[-1,1])k(e,.207*a,.542,.207*s,.026,.026,.986,xh,8);u(e,.757*a*.27,.776,0,.036,.047,.4,xl);for(let s of[-.11,0,.11])u(e,a*.201,.683,s,.035,.162,.061,Jn);ee(e,a*.162,.063,-.531,a*.162,.567,-.21,.044,gn)}br(5,.093,(a,s)=>u(e,0,.307+a,-.371+a*.653,.303,.027,.053,Jn)),u(e,0,.556,0,.477,.068,.459,gn),et(e,0,1.021,0,.606,.296,.606,gn,.061,.061),u(e,0,1.01,0,.62,.059,.62,Jn),k(e,0,1.391,0,.014,.014,.178,zt,7),u(e,.088,1.438,0,.161,.093,.022,t1);for(let[a,s,o,l]of[[.584,.226,.545,.419],[.545,.419,.137,.812],[.137,.812,.104,1.021]]){ee(e,0,a,s,0,o,l,.264,Jn,.049);for(let c of[-.148,.148])ee(e,c,a+.027,s,c,o+.027,l,.038,xl,.114)}let t=V(n,.438,0,-.41);for(let a of[-1,1]){for(let o of[-1,1])ee(t,a*.388,.047,o*.291,a*.388,.817,0,.049,t1);u(t,a*.388,.325,0,.041,.042,.41,Jn);let s=.18*a;u(t,s,.229,.093*a,.241,.041,.127,gn);for(let o of[-1,1])ee(t,s+o*.087,.232,.097*a,s+o*.087,.819,0,.016,ar)}u(t,0,.822,0,.938,.061,.054,xl);let i=V(n,.436,.041,.476);yt(i,0,.067,.083,ar),yt(i,.08,.355,.063,xh),yt(i,.143,.326,.025,ph),yt(i,.168,.041,.216,gn,10);let r=V(i);Ai(4,.241,(a,s,o,l)=>{let c=V(r,a,0,s,o);u(c,0,.197,0,.161,.057,.087,l%2?Jn:gn),u(c,0,.252,.047,.161,.08,.029,l%2?Jn:gn),ee(c,0,.366,-.24,0,.31,-.061,.025,zt),u(c,0,.308,-.061,.134,.021,.019,zt)}),Vn(r,0,.401,0,.071,Jn),Mt(r,"y",.28)}function K_(n){at(n,0,.707,.53,.584,"#f3dcaa");for(let t of[-1,1])He(n,.695*t,0,-.697,1.144,2),Ri(n,.684*t,.52,.172,Br),Ri(n,.448*t,.731,.133,gn),St(n,.769*t,0,-.192,.184);let e=V(n,0,0,0,gl/8);yt(e,0,.68,.071,Zr,8),yt(e,.07,.62,.062,wn,8),yt(e,.13,.567,.059,Ns,8),Ai(8,.513,(t,i,r,a)=>{let s=V(e,t,0,i,r);u(s,0,.608,0,.064,.884,.064,zt),u(s,0,.306,0,.098,.24,.098,wn),u(s,0,.925,0,.094,.072,.094,wn),u(s,0,.959,0,.135,.042,.135,zt);let o=V(s,0,0,0,gl/8);a!==7&&(u(o,.197,.43,0,.398,.045,.053,zt),br(4,.075,l=>u(o,.197+l,.302,0,.024,.211,.024,wn))),ee(o,0,.801,0,.148,.962,0,.033,wn),ee(o,.393,.801,0,.245,.962,0,.033,wn),Vn(o,.196,.918,0,.047,Jn)}),yt(e,.98,.705,.063,zt,8),yt(e,1.043,.708,.044,gh,8),k(e,0,1.266,0,.102,.697,.373,xh,8),Ai(8,.692,(t,i)=>ee(e,t,1.081,i,t*.141,1.444,i*.141,.031,"#54b3a5")),yt(e,1.426,.129,.042,Mh,8),k(e,0,1.526,0,.022,.084,.132,da,8),Vn(e,0,1.616,0,.072,Jn)}function j_(n){at(n,0,0,2,2,"#e5cc9e"),at(n,0,0,1.85,1.85,"#fff0c9",.028),Ai(4,.96,(a,s)=>{St(n,a,.031,s,.216),Ri(n,a,s+.139,.13,gn,.031)},gl/4),yt(n,.028,.734,.067,"#b7a181",8),yt(n,.095,.648,.071,Zr,8),yt(n,.166,.561,.064,wn,8),et(n,0,.23,0,.663,.466,.663,"#da9361",.517,.517),u(n,0,.248,0,.691,.055,.691,zt),u(n,0,.691,0,.655,.074,.655,zt),u(n,0,.753,0,.597,.064,.597,Zr),Ai(4,.312,(a,s,o)=>{let l=V(n,a,.474,s,o);u(l,0,0,0,.313,.207,.027,da),u(l,0,0,.014,.26,.168,.009,gh),br(3,.034,(c,d)=>u(l,0,c,.022,d===0?.103:.172,.012,.008,wn))});let e=V(n,0,0,0,-.53);for(let a of[-1,1]){let s=H(e,-.124*a,.969,0,.136,.309,.223,xh);s.rotation.z=-a*.489,Vn(e,.202*a,1.169,0,.128,"#49c7b1"),Vn(e,.252*a,1.242,.08,.069,mh)}let t=V(e,0,1.547,0,0,0,.406);H(t,.086,0,0,.397,.194,.185,da,1),H(t,.412,-.048,0,.193,.061,.079,Jn);let i=H(t,-.266,-.093,0,.261,.109,.131,da);i.rotation.z=.588;let r=H(t,-.064,.146,0,.073,.164,.047,da);r.rotation.z=.492;for(let a of[-1,1]){H(t,.053,-.094,a*.177,.087,.052,.189,da).rotation.set(.394*a,-.728*a,.063);let o=H(t,-.432,-.199,a*.104,.075,.055,.165,Jn);o.rotation.y=-a*.403,Vn(t,.257,.031,a*.16,.029,gh)}}function vf(n,e,t,i,r,a){k(n,e,i,t,r,r,.013,os,9),Ai(5,r*.347,(s,o,l)=>H(n,e+s,i+.035,t+o,.034,.024,.044,a).rotation.y=l),Vn(n,e,i+.06,t,.032,Jn)}function ev(n){yt(n,0,.842,.052,bh),yt(n,.052,.788,.022,"#179b9d"),yt(n,.074,.653,.016,"#33c6c5"),Ai(19,.8,(t,i,r,a)=>{Qa(n,t,.059,i,.143+.044*Math.sin(a*1.5)),a%3===1&&St(n,t,.063,i,.133)}),He(n,.615,0,-.597,1.176,2),Sf(n,-.61,0,-.554,1.021,3,.79),Ri(n,-.556,.685,.169,gn),Ri(n,.51,.633,.149,zt),vf(n,.315,.267,.092,.131,Br),vf(n,.483,.042,.092,.1,zt),vf(n,-.469,.259,.092,.133,"#ff5d94");let e=V(n,0,.091,-.152);for(let t=0;t<2;t++){let i=V(e,-.214+t*.342,0,-.062+t*.143,t===1?1.455:.857);H(i,0,.046,0,.084,.067,.139,t?zt:"#a87652"),Vn(i,0,.142,.095,.078,t?zt:gh),u(i,0,.126,.177,.069,.031,.061,xl);for(let r of[-1,1])H(i,.065*r,.161,.127,.012,.014,.013,ar),H(i,.062*r,.06,-.024,.042,.051,.095,t?wn:"#74574a")}Mt(e,"y",.265)}function tv(n){at(n,0,0,1.94,1.94,"#a76934",.04),br(8,.204,(e,t)=>{u(n,e,.073,0,.17,.091,1.748,"#d18832"),br(9,.187,(i,r)=>{if(t>4&&r>5)return;let a=t*9+r,s=.313+.06*Math.sin(35*a),o=[Jn,"#ffd052","#ffed74","#ffc436"][a%4];u(n,e,s*.5,i,.179,s,.142,"#eca632",Math.cos(a*4)*.092),u(n,e,s+.034,i,.164,.124,.131,o,0,.137,.128),a%3===1&&u(n,e+.04,s+.106,i,.069,.122,.054,o,0,.106,.082)})});for(let e of[-1,1]){let t=V(n,0,0,.911*e);br(6,.361,i=>u(t,i,.14,0,.067,.29,.067,Ao));for(let i of[.091,.219])u(t,0,i,.018,1.914,.045,.039,Ns)}for(let[e,t,i]of[[.362,.519,.192],[.693,.529,.192],[.526,.513,.471]]){k(n,e,i,t,.161,.161,.418,"#f2b752",12,ml);for(let r of[-1,1])k(n,e,i,t+.127*r,.167,.167,.028,Mh,12,ml);k(n,e,i,t,.111,.111,.421,"#dc8e3a",12,ml),k(n,e,i,t,.072,.072,.424,"#ffd369",12,ml)}}function nv(n){Sf(n,-.923,0,-.421,1.324,0,1.17),Sf(n,1.008,0,-.527,1.021,3,.96);for(let t of[-1,1])St(n,1.241*t,0,-.186,.174),Ri(n,1.039*t,.243,.162,Jn),sn(n,.75*t,0,.549,gn);let e=V(n,0,0,.016,.203);at(e,0,0,1.361,1.216,zt),br(8,.169,(t,i)=>br(7,.172,(r,a)=>{(i%2||a%2)&&u(e,t,.021,r,.169,.007,.172,i%2&&a%2?gn:"#ffb8a7")}));for(let t of[-1,1]){for(let i of[-.193,.193])ee(e,.339*t,.021,i*1.6,.339*t,.322,-i,.041,Ao);u(e,.339*t,.144,0,.041,.049,.76,Ao),u(e,0,.196,.341*t,.986,.056,.141,Ns)}br(4,.1,t=>u(e,0,.346,t,1.045,.047,.093,Ns));for(let t of[-1,1])k(e,.283*t,.388,0,.098,.089,.025,zt,12),Vn(e,.296*t,.434,0,.054,t<0?gn:Jn),k(e,.13*t,.426,.096*t,.032,.027,.103,t1,9);k(e,0,.634,0,.018,.021,1.227,zt,8),k(e,0,1.149,0,.057,.612,.215,gn,12),Ai(12,.601,(t,i,r,a)=>{ee(e,0,1.259,0,t,1.041,i,.028,zt);let s=V(e,0,1.034,0,r+gl/12);u(s,0,-.026,.586,.316,.088,.032,a%2?zt:gn)}),Vn(e,0,1.299,0,.063,Jn)}function iv(n){at(n,0,0,1.88,1.88,Zr,.085),at(n,0,0,1.717,1.717,"#218f9f",.092),at(n,0,0,1.588,1.588,"#44c2c5",.095);for(let t of[-1,1])u(n,.898*t,.117,0,.115,.086,1.916,wn),u(n,0,.117,.898*t,1.684,.086,.117,wn);br(8,.121,t=>u(n,t-.371,.2,-.47,.11,.051,.743,Ns));for(let t of[-1,1])for(let i of[-.776,.078])k(n,i,.189,-.471+t*.315,.046,.051,.361,Ao,9),k(n,i,.354,-.471+t*.315,.052,.052,.044,wn,9);yh(n,-.368,-.487,0,.226);for(let t of[-1,0,1])St(n,.544+.175*t,.103,-.576,.179),sn(n,.539+.175*t,.103,-.432,Br);vf(n,-.54,.48,.103,.123,Br),vf(n,-.324,.601,.103,.1,zt),vf(n,.636,.17,.103,.111,Br);let e=V(n,.127,.117,.254);Ai(3,.29,(t,i,r,a)=>{let s=V(e,t,0,i,r+ml);H(s,0,0,0,.056,.028,.128,a?zt:xl),Vn(s,0,.009,.048,.044,gn),Vn(s,0,.003,-.034,.041,a===1?ar:xl);for(let o of[-1,1])H(s,.022*o,0,-.129,.021,.018,.056,xl).rotation.y=-o*.536}),Mt(e,"y",.57)}var g4=[["oak","\u7FE0\u53F6\u6A61\u6811",1,1,hh(0)],["pine","\u9752\u677E",1,1,hh(1)],["cypress","\u610F\u5F0F\u4E1D\u67CF",1,1,hh(2)],["cherry","\u6A31\u82B1\u6811",1,1,hh(3)],["flowers","\u7F24\u7EB7\u82B1\u575B",1,1,G_],["hedge","\u73AB\u7470\u7EFF\u7BF1",1,1,Y_],["lamp","\u82B1\u7BEE\u8DEF\u706F",1,1,W_],["bench","\u8857\u89D2\u957F\u6905",1,1,J_],["arch","\u8537\u8587\u82B1\u95E8",1,1,Q_],["planter","\u68D5\u6988\u76C6\u666F",1,1,q_],["row","\u6797\u836B\u5C0F\u9053",2,1,X_],["fountain","\u661F\u613F\u55B7\u6CC9",2,2,O_],["park","\u8857\u5FC3\u516C\u56ED",3,2,$_],["garden","\u51E0\u4F55\u82B1\u56ED",2,2,z_],["playground","\u7AE5\u8DA3\u4E50\u56ED",2,2,Z_],["gazebo","\u7FE1\u7FE0\u51C9\u4EAD",2,2,K_],["statue","\u91D1\u6D77\u8C5A\u96D5\u50CF",2,2,j_],["pond","\u7761\u83B2\u6C60",2,2,ev],["wheat","\u91D1\u8272\u9EA6\u7530",2,2,tv],["picnic","\u91CE\u9910\u8349\u576A",3,2,nv],["piergarden","\u9526\u9CA4\u6C34\u69AD",2,2,iv]].map(([n,e,t,i,r])=>({id:n,name:e,w:t,d:i,build:r,lamp:n==="lamp"})).concat(Kp,qp);var Ah=[[0,1],[1,0],[0,-1],[-1,0]],bl={road:"\u9053\u8DEF",home:"\u4F4F\u5B85",shop:"\u5546\u4E1A",civic:"\u516C\u5171",green:"\u7EFF\u5316",landmark:"\u5730\u6807",bulldoze:"\u62C6\u9664"},Dh={road:e4,home:[...a4,...Bp],shop:[...Gp,...kp],civic:[...c4,...Hp],green:g4,landmark:[...d4,...$p]},Cn={};for(let[n,e]of Object.entries(Dh))for(let t of e)t.cat=n,Cn[t.id]=t;var yr=(n,e)=>`${n},${e}`,Vs=(n,e=0)=>e%2?[n.d,n.w]:[n.w,n.d],Eh=(n,e)=>{let[t,i]=Vs(Cn[n.id],n.r);for(let r=0;r<t;r++)for(let a=0;a<i;a++)e(n.x+r,n.z+a)};function M4(n,e){return Number.isSafeInteger(n)&&Number.isSafeInteger(e)&&Math.abs(n)<=24&&e>=-25&&e<=13}function Eo(n,e,t=null){if(!n||!Object.hasOwn(Cn,n.id)||!M4(n.x,n.z))return"\u8D85\u51FA\u5C0F\u9547\u8FB9\u754C";let i=Cn[n.id].cat==="road",r="";return Eh(n,(a,s)=>{if(!M4(a,s)){r="\u8D85\u51FA\u5C0F\u9547\u8FB9\u754C";return}if(!i&&ff(a,s)){r="\u8BF7\u5728\u9646\u5730\u4E0A\u5EFA\u9020";return}let o=e.get(yr(a,s));o&&o!==t&&(!i||Cn[o.id].cat!=="road")&&(r="\u8FD9\u91CC\u5DF2\u6709\u5EFA\u7B51")}),r}function y4(n){let e=new Map;for(let t of n)Eh(t,(i,r)=>e.set(yr(i,r),t));return e}function r1(){return{list:[],name:"\u6674\u6E7E\u5C0F\u9547",day:1,hour:9,minute:0,light:"auto",sound:!0}}var Do=new Map,_h=[],a1=Do;function vh(n){n?.removeFromParent()}function s1(n,e,t){let i=new Set(n);for(let[r,a]of Do)(!i.has(r)||t===r)&&(vh(a),Do.delete(r));for(let r of _h)vh(r.root);_h.length=0;for(let r of n){if(t===r)continue;let a=Cn[r.id],s=0;if(a.cat==="road")for(let l=0;l<4;l++){let c=e.get(yr(r.x+Ah[l][0],r.z+Ah[l][1]));c&&c!==t&&Cn[c.id].cat==="road"&&(s|=1<<l)}a.cat==="road"&&ff(r.x,r.z)&&(s|=16);let o=Do.get(r);if(!o||o.userData.mask!==s){vh(o),o=qu(a,s);let[l,c]=Vs(a,r.r);o.position.set(r.x+(l-1)*.5,0,r.z+(c-1)*.5),o.rotation.y=r.r*ts,o.userData={mask:s,p:r},Do.set(r,o),wr.add(o),o.userData.dyn=o.children.splice(0);for(let d of o.userData.dyn)d.parent=null}for(let l of o.userData.dyn){let c=new Zn;c.position.copy(o.position),c.rotation.copy(o.rotation),c.add(l);let d=[];c.traverse(h=>{h.userData.spin&&d.push(h)}),_h.push({root:c,parts:d}),Cr.add(c)}}C3(Do),lv(n,e,t),rv(n,e,t),Ku(!0)}var Sh=[],Ml=2;function o1(n){!Number.isInteger(n)||n<0||n>3||(Ml=n,es.sync(Sh,Ml),Ku())}function rv(n,e,t){Sh=[];for(let i of n){if(i===t||Cn[i.id].cat!=="road")continue;let r=Cn[i.id].drive?.81:1.18;for(let[s,o]of Ah){let l=e.get(yr(i.x+s,i.z+o));if(!l||l===t)continue;let c=Cn[l.id].cat;(c==="shop"||c==="landmark")&&(r+=.46),(c==="civic"||c==="green")&&(r+=.13)}let a={street:.053,lane:.04,deck:.04,avenue:.05,brickwalk:.043,mosaic:.042,starlane:.04}[i.id];Sh.push({x:i.x,z:i.z,id:i.id,drive:Cn[i.id].drive,bridge:ff(i.x,i.z),height:a,weight:r})}es.sync(Sh,Ml)}function av(n,e){let t=new Zn,i="#253756",r="#fff2ce",a=e%4===1;u(t,0,.104,0,.217,.108,.407,n),u(t,0,.105,.206,.093,.037,.012,i),u(t,0,.103,.213,.052,.016,.007,"#f2e6bc"),u(t,0,.092,-.21,.058,.026,.008,"#f5dd9a"),u(t,0,.055,.21,.219,.018,.016,"#43526a"),u(t,0,.055,-.21,.219,.018,.016,"#43526a"),u(t,0,.065,0,.208,.044,.414,r),u(t,0,.178,a?.105:-.026,.188,.087,a?.106:.227,i),u(t,0,.231,a?.105:-.026,.194,.036,a?.125:.234,n);for(let l of[-1,1]){a||u(t,l*.092,.172,-.03,.012,.097,.016,n),u(t,l*.092,.183,a?.154:.082,.017,.092,.017,n),u(t,l*.092,.183,a?.058:-.134,.017,.092,.017,n),u(t,l*.111,.165,a?.13:.075,.032,.022,.025,n),u(t,l*.071,.122,.204,.065,.045,.014,"#644937"),u(t,l*.071,.122,.211,.052,.031,.014,"#fff193"),u(t,l*.07,.105,-.207,.044,.032,.015,"#f54a39");for(let c of[-1,1])k(t,l*.099,.064,.128*c,.05,.05,.054,i,10,0,ts),k(t,l*.129,.064,.128*c,.022,.022,.01,r,8,0,ts)}a&&(u(t,0,.202,-.078,.228,.177,.26,r),u(t,0,.205,-.078,.233,.053,.264,n),u(t,0,.206,-.211,.008,.156,.005,"#b19c82"));let s=sl(t),o=new un(sv,ov);return o.position.y=.016,s.add(o),s}var sv=new bi(.384,.61).rotateX(-Math.PI/2),ov=new zn({transparent:!0,depthWrite:!1,vertexShader:`
 varying vec2 xy;
 varying float show;
 void main(){
   xy=uv*2.-1.;
   show=smoothstep(.39,.8,distance(cameraPosition,modelMatrix[3].xyz));
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,fragmentShader:`
 varying vec2 xy;
 varying float show;
 void main(){
   float r=length(max(abs(xy)-vec2(.16,.32),0.));
   gl_FragColor=vec4(.07,.07,.17,.48*show*(1.-smoothstep(.24,.69,r)));
 }`}),i1=[],Th=[];function lv(n,e,t){for(let o of Th)vh(o.m);Th=[];let i=n.filter(o=>o!==t&&Cn[o.id].drive);function r(o){return Ah.map(([l,c])=>e.get(yr(o.x+l,o.z+c))).filter(l=>l&&l!==t&&Cn[l.id].drive)}let a=i.filter(o=>r(o).length>1),s=Math.min(19,Math.ceil(a.length/7));for(let o=0;o<s;o++){let l=a[Math.floor((o+.62)*a.length/s)];i1[o]||(i1[o]=av(["#ff604c","#ffb900","#5ecbeb","#e64e3d","#fff2b7","#43b59e","#fb9e24","#c65269","#3e94ef"][o%9],o));let c=i1[o];rl.add(c);let d=r(l)[o%2];Th.push({m:c,p:l,next:d,f:o*.28%1,speed:.55+o%5*.08,connections:r})}}function b4(n){return Do.get(n.p)?.userData.mask&16||Do.get(n.next)?.userData.mask&16?.128:.156}function _4(n,e){es.update(e);for(let{parts:t}of _h)for(let i of t)r4(i,n);for(let t of Th){let i=t.next.x-t.p.x,r=t.next.z-t.p.z,a=b4(t),s=es.count&&es.crossing(t.p.x+t.f*i-a*r,t.p.z+t.f*r+a*i,i,r);if(t.f+=s?0:e*t.speed,t.f>1){t.f-=1;let d=t.connections(t.next).filter(p=>p!==t.p),h=t.p;t.p=t.next,t.next=d[Math.floor(Da()*d.length)]||h}let o=t.next.x-t.p.x,l=t.next.z-t.p.z,c=b4(t);t.m.position.set(t.p.x+t.f*o-c*l,.028,t.p.z+t.f*l+c*o),t.m.rotation.y=Math.atan2(o,l)}}/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var l1=[["path",{d:"M12 5v16"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var f1=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var c1=[["path",{d:"M20 6 9 17l-5-5"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var d1=[["path",{d:"m15 18-6-6 6-6"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var u1=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ic=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Uc=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var h1=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6h4"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var p1=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var m1=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var x1=[["path",{d:"m15 15 6 6"}],["path",{d:"m15 9 6-6"}],["path",{d:"M21 16v5h-5"}],["path",{d:"M21 8V3h-5"}],["path",{d:"M3 16v5h5"}],["path",{d:"m3 21 6-6"}],["path",{d:"M3 8V3h5"}],["path",{d:"M9 9 3 3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var g1=[["path",{d:"M12 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 12 18z"}],["path",{d:"M2 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 2 18z"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var wh=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var M1=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var b1=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var y1=[["path",{d:"M5 12h14"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var _1=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var v1=[["path",{d:"M12 2v20"}],["path",{d:"m15 19-3 3-3-3"}],["path",{d:"m19 9 3 3-3 3"}],["path",{d:"M2 12h20"}],["path",{d:"m5 9-3 3 3 3"}],["path",{d:"m9 5 3-3 3 3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var S1=[["path",{d:"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var T1=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var A1=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var D1=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var E1=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var w1=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5 5.5 5.5 0 0 0 9.5 20H13"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var C1=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var P1=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Fc=[["path",{d:"M21 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6"}],["path",{d:"m21 3-9 9"}],["path",{d:"M15 3h6v6"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var R1=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var L1=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var I1=[["path",{d:"M12 3v6"}],["path",{d:"M16 17a4 4 0 0 0-8 0"}],["path",{d:"m19.07 9.93-1.41 1.41"}],["path",{d:"M2 17h2"}],["path",{d:"M20 17h2"}],["path",{d:"M22 21H2"}],["path",{d:"m4.93 9.93 1.41 1.41"}],["path",{d:"m9 6 3-3 3 3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ch=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var U1=[["path",{d:"m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7z"}],["path",{d:"M12 22v-3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var F1=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var B1=[["path",{d:"M12 3v12"}],["path",{d:"m17 8-5-5-5 5"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var k1=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var H1=[["path",{d:"M16 9a5 5 0 0 1 .95 2.293"}],["path",{d:"M19.364 5.636a9 9 0 0 1 1.889 9.96"}],["path",{d:"m2 2 20 20"}],["path",{d:"m7 7-.587.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298V11"}],["path",{d:"M9.828 4.172A.686.686 0 0 1 11 4.657v.686"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var N1=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var fv=0,S4={cream:["fffdea","ffedaf","edb16c"],ivory:["ffffff","fff9dc","f4cd9d"],side:["be7c49","eaa158","ffc271"],wood:["ffa646","b15b2e","824632"],brick:["ff9e67","f95036","ca382b"],tile:["ffb45b","ff5937","dc312b"],mint:["c2fff2","65d3b8","18a397"],glass:["27739c","55c7e3","9ff6ee"],ruby:["ffadc4","ff5071","cb2850"],blush:["ff9c85","ff6373","db3948"],brass:["fff997","ffc02c","f48113"],gold:["ffe95e","ffb81c","f77f16"],rubber:["686b7e","49495c","29283c"],steel:["e7f0ea","9fb0be","67748c"],shade:["74617b","524462","3b3054"],tar:["b7c3ce","8e97a7","687286"],sea:["8df1ff","409ee9","2356ab"],lake:["8df2e9","21bacb","2678b5"],violet:["b4affe","8071eb","5341aa"],twilight:["9dbeff","5169e3","443299"],lawn:["d5f871","9bdb40","72b936"],leaf:["@effb62","8ad734","3fa32f","218353"],deep:["@a9ed49","42c859","1d9355","197264"],sun:["@fff98a","ffd12b","fa8713"],pearl:["@fffde6","ffcbbc","ed6177"],dome:["@a4faff","3eb8f2","296dcc","3a4d9b"],cone:["@ece6ff","aeb2ff","7670e6","5138af"]},v4=n=>n?Object.hasOwn(S4,n)?"url(#@"+n+")":"#"+n:"none",O1=(n,e,t=1.6)=>' fill="'+v4(n)+'"'+(e?' stroke="'+v4(e)+'" stroke-width="'+t+'"':""),Ue=(n,...e)=>'<path d="'+n+'"'+O1(...e)+"/>",Xi=(n,e,t,i,...r)=>'<ellipse cx="'+n+'" cy="'+e+'" rx="'+t+'" ry="'+i+'"'+O1(...r)+"/>",Qn=(n,e,t,i,r,...a)=>'<rect x="'+n+'" y="'+e+'" width="'+t+'" height="'+i+'" rx="'+r+'"'+O1(...a)+"/>",kr=(n,e)=>'<g transform="'+n+'">'+e+"</g>",Ft=(n,e="fffbe5",t=1.6)=>Ue(n,null,e,t),V1=(n,e)=>Array.from({length:n},(t,i)=>e(i)).join(""),ua="8a502e",Bc="437833",Ph="fffef1",kc='<ellipse cx="40" cy="66" rx="33" ry="8" fill="#71370f" opacity=".18"/>',$1=kc+Ue("M5 57L31 49 75 55V61Q75 64 71 66L50 74Q46 76 40 75L8 67Q4 66 4 63Z","629331",Bc)+Ue("M4 59Q4 57 10 55L32 48 71 53Q79 55 72 60L50 70Q46 72 40 71L8 64Q3 63 4 59Z","lawn",Bc,1.2)+Ft("M7 60Q8 62 15 63L36 68","e6ff90"),zi=(n,e,t=1)=>kr("translate("+n+" "+e+") scale("+t+")",Ue("M-8 3Q-12-2-7-5Q-5-11 1-8Q5-8 6-4Q12-1 8 4Q6 7-2 6Q-7 6-8 3Z","leaf",Bc,1.3)+Ft("M-5-4Q-4-7-1-6","eaff87",2)+Xi(3,-3,1.2,1,"ecff83")),ls=(n,e,t=1)=>kr("translate("+n+" "+e+") scale("+t+")",Ue("M-4 0Q-6-3-2-3Q0-7 2-3Q6-3 4 0Q5 4 1 3Q-2 6-3 2Q-6 2-4 0Z","ruby","c64152",.9)+Xi(0,0,1.8,1.8,"fff37e"));function cv(){return kc+Ue("M4 58Q9 40 29 38L17 28Q12 9 40 9L70 24Q80 30 73 44Z","lawn",Bc)+zi(64,27,1.18)+zi(55,28,.79)+zi(15,48,1.25)+zi(24,46,.84)+Ue("M4 57L23 50Q39 46 33 43C20 38-8 26 41 7L67 13V18C56 22 46 25 47 28C77 37 98 57 44 77L4 63Z","556077","484459",1.9)+Ue("M4 57C10 53 48 47 33 41C16 34-7 23 41 7L67 13C33 25 48 25 60 31C82 42 83 56 44 72Z","tar","464661",1.7)+Ft("M9 56C43 48 48 44 31 38C5 27 13 20 45 9M60 14C29 25 49 28 60 34C81 46 70 56 39 69","fff9e8",2)+'<path d="M22 63L34 60M40 58L49 54M54 50Q58 46 54 42M48 39L39 35M33 33Q28 31 26 28M27 23Q30 20 33 19M40 16L48 13" fill="none" stroke="#ffdc53" stroke-width="3.4" stroke-linecap="butt"/>'+Ft("M7 59L43 72","c8d2d8",1.4)+ls(16,45,.67)+ls(70,27,.54)}function dv(){return $1+Ue("M49 22L70 28 70 56 48 66 12 58 12 33 28 17Z","side",ua)+Ue("M11 35L28 15 49 36V65L11 58Z","cream",ua)+Ue("M50 36L69 31V39L50 47Z","c27a41")+Ue("M12 38L28 18 48 41V46L28 25 12 43Z","efb565")+Ue("M29 10L49 6Q52 5 54 8L75 30 50 41Z","tile","952a29",2)+Ft("M35 16L55 11M41 23L61 18M47 31L68 25","dc4233",1.7)+Ft("M37 14L50 11M45 22L55 19M51 29L61 26","ffad66",1.6)+Ue("M52 22V8L59 7 64 9V23L60 26Z","brick","a13b28")+Ue("M60 10L64 9V23L60 25Z","b73424")+Qn(50,6,16,6,2,"cream",ua,1.4)+Ue("M5 35L24 11Q28 6 33 12L55 37 75 29V34L54 44 28 18 8 41Z","b63328","923128",1.8)+Ue("M4 35L24 10Q28 6 33 11L55 36Q57 39 51 41L28 16 8 40Q3 40 4 35Z","brick","a72e29",1.7)+Ft("M7 34L26 12Q28 10 30 12L41 24","ffd084",2.2)+Ft("M56 37L72 31","ff9064",2)+Xi(28,32,5,5.7,"wood",ua,1.1)+Xi(28,32,3.5,4,"glass")+Ft("M25 32L31 32M28 29V35","fff7db",1.1)+kr("matrix(1 .18 0 1 0 0)",Qn(15,38,14,12,1.6,"glass","b36331",1.7)+Ft("M22 39V48M16 44H28","fffcec",1.4)+Qn(14,49,16,2.8,.8,"wood",ua,1)+Ue("M32 56V41C32 31 46 31 46 41V56Z","wood",ua)+Ue("M35 44V41C35 35 43 35 43 41V44Z","glass","ffda77",1.1)+Xi(43,49,1.4,1.4,"sun")+Qn(30,55,17,3,1,"ivory","a47353",1.2))+kr("matrix(1 -.45 0 1 0 0)",Qn(54,69,11,13,1,"glass",ua)+Ft("M59.5 70V81M55 75H64",Ph,1.4))+zi(12,59,.98)+zi(22,62,.72)+zi(65,59,1.05)+zi(57,63,.72)+ls(10,57,.83)+ls(21,61,.67)+ls(66,57,.68)}function uv(){let n="166a6a";return $1+Ue("M11 23L29 16 70 21V58L52 66 11 59Z","mint",n,2)+Ue("M51 30L70 25V58L51 66Z","1b9d93",n)+Ue("M12 29L51 32V65L12 59Z","mint",n)+Ue("M12 35L51 39L68 33V41L51 49 12 43Z","267f80")+kr("matrix(1 .15 0 1 0 0)",Qn(15,38,18,15,1.5,"glass","fff2bf",2.1)+Ft("M17 50L25 39M24 51L31 41","adf9ff",1.7)+Ft("M24 39V52","fff6cb",1.7)+Qn(14,53,21,3,1,"brass",ua,1)+Qn(37,36,11,20,1.5,"glass","fff2bf",2.1)+Ft("M39 49L46 39","adf9ff",1.8)+Xi(45,48,1,1,"fff485"))+kr("matrix(1 -.41 0 1 0 0)",Qn(55,68,11,11,1,"glass","ffe4a5",1.7)+Ft("M60 69V78","fff6cb",1.2))+Ue("M8 17L27 10 71 15 71 23 50 31 9 27Z","mint",n,2)+Ue("M10 17L28 10 71 15 52 22Z","a4fae0",n,1.5)+Ue("M50 22L71 15V24L50 35Z","339799",n)+kr("rotate(6 32 18)",Qn(18,6,31,22,7,"wood","934326",1.8)+Qn(20,8,27,18,5,"cream","ffd474",1.2)+Ue("M23 18C23 10 43 8 43 17Q44 21 40 21H26Q23 21 23 18Z","gold","b45523",1.2)+Ft("M28 14L30 17M33 13L35 16M38 13L40 16","fff9d1",1.7))+Ue("M50 26L71 20 76 31V36L55 45 43 41Z","ruby","9c3740",1.8)+Ue("M57 25L63 23 69 34V38L63 41V36Z","ffdfb2")+Ft("M56 40L75 32","bf3043",1.3)+kr("matrix(1 .125 0 1 0 0)",Ue("M4 33L10 20H51L58 33V37Q54 43 49 38Q45 43 40 38Q36 43 31 38Q27 43 22 38Q17 43 13 38Q9 43 4 37Z","blush","9a3b43",1.7)+V1(3,e=>Ue("M"+(13+9*e*2)+" 33L"+(16.83+e*13.67)+" 20.8h6.84L"+(22+e*18)+" 33V37Q"+(17.5+18*e)+" 42 "+(13+18*e)+" 37Z","ivory"))+Ft("M6 33H56","ffdab6",1.5)+Ft("M11 22H50","ffe4c0",1.3))+zi(11,59,.79)+zi(66,58,.8)+ls(11,58,.64)}function hv(){let n="355483",e="925d40",t=Qn(-3.5,0,7,21,.5,"cream",e,1)+Ft("M-1 2V17",Ph,1.6)+Qn(-4.5,-2,9,4,1.3,"ivory",e,1)+Qn(-4.5,17,9,4,1,"ivory",e,1);return kc+Ue("M9 59L55 51 75 57V65L50 76 5 68V62Z","steel",n)+Ue("M5 62L31 54 75 56 49 70Z","ivory",e,1.3)+Ft("M8 65L49 73 72 63","fdfbf5",1.6)+Ue("M12 32L43 27 70 36V57L49 67 12 61Z","side",e,1.7)+kr("matrix(1 -.43 0 1 0 0)",V1(2,i=>Ue("M"+(53+i*9)+" 81V70a3 3 0 0 1 6 0V81Z","sea","ffe6a4",1.7)))+Ue("M8 30L28 24 72 28V38L48 48 8 41Z","cream",e)+Ue("M33 16V9H44V16Z","glass",n)+Xi(38.5,8,6,3.3,"brass",ua,1.5)+Xi(38.5,4.8,1.9,2.5,"sun",ua,1)+Ue("M17 29C19 3 58 6 60 30L47 36Z","dome",n,1.8)+Ft("M25 30Q25 16 37 12M46 31Q46 15 40 12M55 30Q53 18 44 14","2669b4",1.5)+Ft("M23 22L26 18M32 19L35 16","cbfaff",2.1)+Ue("M12 28L50 32 71 26V32L50 39 12 35Z","brass",e,1.4)+kr("matrix(1 .16 0 1 0 0)",Qn(11,36,34,23,1,"wood",e)+Ue("M25 58V47a4.1 4.1 0 0 1 8.2 0V58Z","sea",e,1)+V1(4,i=>kr("translate("+(10+12*i)+" 38)",t))+Qn(5,57,46,4,1,"ivory",e,1.4)+Qn(4,61,48,3,1,"cream",e,1.3)+Ue("M4 34L27 19Q28 18 30 19L53 34V38H4Z","ivory",e,1.8)+Ue("M11 34L28 23 46 34Z","sea",n,1.3)+Xi(28,30,3,3,"sun","fff4b7",1)+Ft("M7 36H50","fffdf3",1.7))}function pv(){let n="773f2a";return kc+Xi(39,65,33.7,9.8,"lawn",Bc)+Ft("M10 66Q13 69 20 70","ebff81",2)+zi(23,59,1.3)+Ue("M50 66Q56 56 50 45L66 43Q58 52 62 65L57 64Z","wood",n)+Ue("M44 45C32 32 44 18 54 18C65 11 76 25 74 32C82 46 65 53 59 50C56 53 47 52 44 45Z","deep","20715a",1.7)+Ft("M59 22Q66 21 68 29","b9f874",2.8)+zi(65,60,1)+Ue("M18 67Q24 64 24 46L13 32 26 38 31 22 36 40 49 34 35 51Q34 58 39 66L31 65 27 69 26 65Z","wood",n,2)+Ft("M27 56L26 62","ffb665",2.3)+Ue("M8 40C-2 36 2 21 9 19Q12 9 21 10C25 1 42 1 46 10Q57 11 57 24C67 31 58 48 49 46C41 55 29 52 25 48Q11 51 8 40Z","leaf","337336",2)+Ue("M7 34Q8 27 15 27Q17 18 28 20Q35 14 41 21Q48 20 49 28Q56 28 56 36Q53 32 48 34Q45 43 37 39Q32 45 23 41Q16 43 13 37Z","leaf")+Ft("M16 16Q18 13 24 13Q27 7 34 8M10 26L12 23","eefe87",3.2)+Ft("M23 27Q25 24 29 25M43 13L46 16","d6f970",2.5)+Xi(37,31,2.2,1.7,"eafb82")+zi(11,60,.92)+zi(45,62,.86)+zi(55,65,.72)+ls(10,58,1.15)+ls(18,64,.83)+ls(47,62,1.18)+ls(57,66,.88)+Ft("M35 71L33 68M38 71L40 67","438d3b",1.8)}function mv(){let n="80513b",e="50397e",t=(i,r,a)=>kr("translate("+i+" "+r+") scale("+a+")",Qn(-8,17,16,28,3,"cream",n)+Ue("M-7 22H7V40L4 42V27L-7 25Z","dda16b")+Ue("M-4 34V29a2.5 2.5 0 0 1 5 0V34Z","sea",e,1.3)+Ue("M-11 20Q-5 14 0 0Q5 14 11 20V23Q0 26-11 23Z","cone",e,1.8)+Ue("M1 6Q5 15 10 20Q6 21 4 20Z","5242ae")+Ft("M-9 21Q-4 22 3 21","c6b7ff",1.9)+Ft("M-1 9L-5 17","fffaff",1.7)+Xi(0,1,2.2,2.2,"sun","a86234",1));return $1+Ue("M14 44L25 31 57 33 69 53 52 68 15 60Z","side",n)+t(60,14,.75)+t(21,16,.78)+Ft("M38 16V4",ua,2)+Ue("M38 4Q46 2 52 8L47 9 49 14Q43 10 38 12Z","blush","a82c46",1.5)+t(38,13,1.31)+t(14,20,.96)+t(65,22,.97)+Ue("M14 48L20 49V53L27 54V50L34 51V55L41 56V52L48 53V57L55 58V54L62 55V65L49 72 14 65Z","cream",n,1.5)+Ue("M22 53L39 42 53 56V69L22 65Z","ivory",n)+Ue("M18 52L35 40Q38 38 41 41L55 54 52 58 38 45 21 56Z","twilight",e,1.5)+Ue("M29 67V59Q29 54 37 51Q45 56 45 60V69Z","wood",n,1.6)+Ft("M34 66V59M39 67V59","ffb247",1.7)+Ft("M31 62L43 64","ffc953",1.7)+Xi(38,44,2.8,2.8,"sun",ua,.9)+zi(13,63,.8)+zi(61,65,.9)}function xv(){let n="8c471e",e="484056",t=(i,r,a)=>kr("translate("+i+" "+r+") scale("+a+")",Xi(0,0,6,6,"steel","333047",1.2)+Xi(0,0,3.1,3.1,"gold",n,1.1)+Xi(-.8,-1,1,1,Ph));return kc+Qn(29,40,39,19,8,"rubber",e)+Qn(6,29,15,14,3,"gold",n)+Qn(8,21,4,13,1,"steel",e)+Ue("M13 41L16 13 39 16 46 36 46 46Z","gold",n,2)+Ue("M17 33L19 16 33 18 34 35Z","glass",e,1.7)+Ft("M20 29L27 18M26 30L31 22","a7f4fa",2)+Ue("M38 18L51 15 57 34 42 39Z","glass",e,2)+Ft("M43 28L49 19M47 30L52 23","9df3f9",2)+Ue("M11 10L28 6 50 9Q53 9 54 15L39 20 11 16Z","gold",n,1.9)+Ue("M13 10L27 7 50 10 38 14Z","ffea7d")+Ft("M14 14L37 17","ffeb7f",2)+Ue("M38 15L51 11 53 15 39 19Z","f38a17")+Ue("M10 36L37 40 56 32 65 35 65 48 38 57 7 50 7 39Z","gold",n,2)+Ue("M40 43L64 35V49L40 55Z","d96b17",n,1)+Qn(54,22,4,13,1,"steel",e,1.6)+Qn(52,20,8,4,1,"rubber",e,1.2)+kr("matrix(1 .16 0 1 0 0)",Qn(4,42,42,19,9.4,"rubber",e,1.7)+t(14,51.5,1.06)+t(25,51.5,.64)+t(36,51.5,1.06)+Ft("M12 44H38","a5aebb",1.5)+Qn(3,38,38,4,1.8,"brass",n,1.4))+Ue("M29 39H41L48 48 46 51 37 45 27 44Z","gold",n,1.6)+Xi(31,42,1.7,1.7,"ivory",n,.9)+Ue("M45 49L69 40 72 42Q71 53 77 60L76 65 52 75 44 68Q40 56 43 50Z","gold",n,1.8)+Ue("M47 52L71 43Q70 54 76 61L53 70Q47 65 47 52Z","brass",n,1.3)+Ft("M50 54L68 47","fff58d",2.1)+Ue("M52 69L77 59 78 64 53 75Z","steel",e,1.4)+Ft("M56 69L75 61",Ph,1.3)}var gv={road:cv,home:dv,shop:uv,civic:hv,green:pv,landmark:mv,bulldoze:xv};function z1(n){let e=gv[n](),t="town-paint-"+ ++fv+"-";return'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width="100%" height="100%" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round"><defs>'+Object.entries(S4).map(([r,a])=>{if(!e.includes("#@"+r+")"))return"";let s=a[0].startsWith("@"),o=s?"radialGradient":"linearGradient",l=s?'cx="34%" cy="22%" r="80%"':'x1="36%" y1="0%" x2="53%" y2="100%"',c=a.map((d,h)=>'<stop offset="'+h/(a.length-1)+'" stop-color="#'+d.replace("@","")+'"/>').join("");return"<"+o+' id="'+t+r+'" '+l+">"+c+"</"+o+">"}).join("")+"</defs>"+e.replaceAll("#@","#"+t)+"</svg>"}var Ve=n=>document.querySelector(n),Mv={Settings:P1,Camera:f1,Move:v1,RotateCw:C1,House:wh,Undo2:F1,Redo2:w1,X:N1,ChevronRight:u1,ChevronLeft:d1,Check:c1,Plus:E1,Minus:y1,Copy:p1,Download:m1,Upload:B1,Volume2:k1,VolumeOff:H1,Pause:T1,Play:D1,FastForward:g1,Pencil:A1,Trash2:Ch,MapPin:b1,HelpCircle:Uc,BookOpen:l1,Sunrise:I1,Sun:L1,Moon:_1,Clock3:h1,Expand:x1,SquareArrowOutUpRight:Fc,Navigation:S1,TreePine:U1,CircleAlert:Ic,Lightbulb:M1,Star:R1},on=(n,e=22,t=2.7)=>'<svg width="'+e+'" height="'+e+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+t+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+Mv[n].map(([i,r])=>"<"+i+" "+Object.entries(r).map(([a,s])=>a+'="'+s+'"').join(" ")+"/>").join("")+"</svg>",Rh=n=>Math.floor(n).toLocaleString("en-US"),Xt=(n,e,t,i="round")=>`<button class="${i}" data-act="${n}" title="${t}" aria-label="${t}">${e}</button>`,Lh=Xt("close",on("X",21,3.4),"\u5173\u95ED","close"),T4=(n,e="")=>'<svg class="'+e+'" width="100%" height="100%" viewBox="0 0 64 64" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+n+"</svg>",bv=T4('<path d="M8 24H19L25 14H40L46 24H56" fill="#526481" stroke="#2d415e" stroke-width="3"/><rect x="11" y="17" width="9" height="6" rx="2" fill="#f66a4b"/><rect x="5" y="22" width="54" height="33" rx="7" fill="#5cbbe6" stroke="#345372" stroke-width="3"/><path d="M8 32H56V41H8" stroke="#fff" stroke-width="8"/><circle cx="32" cy="38" r="15" stroke="#fff9e9" stroke-width="3" fill="#313f63"/><circle cx="32" cy="38" r="9" fill="url(#ocean)"/><circle cx="29" cy="34" r="3" fill="#fff"/><path d="M49 27H53" stroke="#fff" stroke-width="3"/>'),yv=T4('<path d="M26 5H38L40 13L46 16L54 13L60 24L53 30V36L59 42L53 52L45 49L39 52L38 59H25L24 51L18 48L10 51L4 40L11 34V28L5 22L11 12L19 15L25 12Z" fill="url(#silver)" stroke="#5b6071" stroke-width="3"/><circle cx="32" cy="32" r="11" fill="#657286" stroke="white" stroke-width="2"/><circle cx="32" cy="32" r="7.5" fill="#fff6dc"/>');function A4(){Ve("#ui").innerHTML=`
 <svg style="position:absolute" width="0" height="0"><defs>
 ${[["gold","#fff594","#ffcb20","#ff9a08"],["ocean","#97efff","#39bafa","#218bea"],["rose","#ffb7a6","#ff6676","#f44261"],["silver","#f0f7fe","#a5b7cc","#8094ac"]].map(([n,e,t,i])=>`<linearGradient id="${n}" x1="30%" x2="56%" y2="0%" gradientUnits="objectBoundingBox" y1="9%"><stop stop-color="${e}"/><stop offset=".54" stop-color="${t}"/><stop offset="1" stop-color="${i}"/></linearGradient>`.replace('y2="0%"','y2="95%"')).join("")}
 </defs></svg>
 <div id="hud">
 <div class="top">
  ${Xt("town",`<span class="badge">${z1("home")}</span><div class="towninfo"><div><b id="townname"></b>${on("Pencil",14,3)}</div><small class="creative"><strong>\u221E</strong> \u65E0\u9650\u5EFA\u9020</small></div>`,"\u5C0F\u9547\u4FE1\u606F\u4E0E\u6539\u540D","cream town")}
  <div class="tools">
   ${Xt("clock",'<span class="sun"></span><div><small id="day"></small><b id="time"></b></div>',"\u65F6\u95F4\u4E0E\u5149\u7167","cream clock")}
   ${Xt("photo",bv,"\u76F8\u673A\u6A21\u5F0F","round photo")}
   ${Xt("settings",yv,"\u8BBE\u7F6E","round gear")}
  </div>
 </div>
 <div id="skybox"></div>
 <div class="right rail">
 ${Xt("orbit",on("RotateCw",27,3),"\u65CB\u8F6C\u89C6\u89D2 Q / E")}
 <div class="cream zoom">${Xt("plus",on("Plus",28,3),"\u653E\u5927","")}${Xt("minus",on("Minus",28,3),"\u7F29\u5C0F","")}</div>
 ${Xt("origin",on("House",25,2.8),"\u56DE\u5230\u8D77\u70B9")}
 </div>
 <div id="history"></div>
 <section id="bottom">
  <div id="tray"></div>
  <nav class="cream">${Object.entries(bl).map(([n,e])=>Xt(n,"<span>"+z1(n)+"</span><b>"+e+"</b>",e,"category "+n)).join("")}</nav>
 </section>
 </div>
 <div id="capture" hidden>${Xt("shot",on("Camera")+" \u4FDD\u5B58\u7167\u7247","\u4FDD\u5B58\u7167\u7247","primary")}${Xt("photoexit",on("X"),"\u9000\u51FA\u76F8\u673A")}</div>
 <div id="modal"></div>
 <div id="toast" hidden></div>
 <input type="file" accept=".json,application/json" hidden id="file">
 `}var _v=[["514aa4 a184da ffa8b8 ffe5a9","e9b1ef ffdac8","a77ca7 705f9b","ffbeab 8777c0","8480a0 49527d","644e85 3e3865","fac6a8 bd8296","a8496d","ffe978",61,67,11,"fff0bf"],["789cde ffb89d ffd472 fff6b4","fff1ca ffa891","df987c 998596","ffe392 f88165","f4ce51 9a913b","a89539 745140","fff3ad eba253","de5430","fffba4",70,50,15,"ffffde"],["2eaaea 61d5fc 93ecff fbf7be","ffffff d5f6ff","87d4bf 4eaea2","c3ffef 40bbec","cef359 7abb31","8ccb3b 2d8d4a","fffbd9 f6c988","ed5032","3372ab",66,28,13,"ffec64"],["1668d5 289beb 5acffa c1f8ff","ffffff cceaff","6cced2 39a2b2","98f8fa 0da9ef","bde94d 51b535","6bce3a 18834d","fffce1 e9b06b","fa4a26","2267a0",83,20,12,"ffffbd"],["479ee9 80cef3 ffdc9a fff299","fff9d5 ffc997","abc6a9 6ca39c","ffe6b3 42b4df","f9ea55 80b236","b0c339 447f42","fff6bf f4ac6c","ed4521","4e7793",101,32,15,"ffdf55"],["b342a4 fa6173 ff9838 ffe775","ffc486 ff7b65","d56769 8f4466","ffbe47 f4534c","f18836 8c3e4b","a34347 552944","ffbf6f dd7254","912846","ffed74",101,54,16,"fff6a2"],["252576 6642c2 ba64d1 ffa68b","9e73df f6a1d4","8653ad 533689","fb99cb 514acc","7353a3 3f337a","562d82 292151","c594d7 735597","57234d","ffdd66",119,25,8,"fff6c1"],["07133e 122775 2543ab 416bd0","294998 4962ae","3051a7 172e72","4e7fe3 233fa0","204587 112760","1b316c 101641","8185b2 495089","361e4f","ffd764",101,28,16,"fff7c1"]],vv=0;function X1(n){let[e,t,i,r,a,s,o,l,c,d,h,p,x]=_v[n],b="sunbay-sky-"+ ++vv+"-",y=U=>"url(#"+b+U+")",g=Object.entries({sky:e,cloud:t,hills:i,water:r,grass:a,trees:s,wall:o}).map(([U,B])=>{let q=B.split(" ");return'<linearGradient id="'+b+U+'" x2="0%" y2="100%">'+q.map(($,de)=>'<stop offset="'+de/(q.length-1)+'" stop-color="#'+$+'"/>').join("")+"</linearGradient>"}).join("")+'<radialGradient id="'+b+'glow"><stop stop-color="#'+x+'"/><stop offset="1" stop-color="#'+x+'" stop-opacity="0"/></radialGradient>',m=(U,B,q=1)=>'<path d="'+U+'" fill="'+B+'" opacity="'+q+'"/>',v=(U,B,q,$,de=1)=>'<circle cx="'+U+'" cy="'+B+'" r="'+q+'" fill="'+$+'" opacity="'+de+'"/>',E=(U,B,q,$)=>'<g transform="translate('+U+" "+B+") scale("+q+')">'+$+"</g>",A=(U,B,q,$)=>E(U,B,q,m("M-30 0Q-30-4-20-5Q-18-13-9-11C-5-26 15-24 16-9Q26-9 27-4Q36-4 37 0Z",y("cloud"),$)),I=[[15,12],[46,8],[72,21],[97,9],[143,18],[129,36],[35,26],[8,38],[63,6],[54,39],[84,44],[122,11],[145,46],[22,47],[81,12]],C="M0-5L1-1 4 0 1 1 0 5-1 1-4 0-1-1Z",L=n>=6,F=L||n===0?I.slice(0,n===7?15:n===6?8:5).map(([U,B],q)=>q%4===0?E(U,B,.8,m(C,"#fffde1")):v(U,B,q%2?1.25:1.6,"#fff8e6",.82)).join(""):"",D=v(d,h,L?42:51,y("glow"),L?.44:.8)+(L?E(d,h,p/16,m("M-1-16A16 16 0 1 0 15 4A14 14 0 0 1-1-16Z","#"+x)):v(d,h,p+5,"#fff5b1",.24)+v(d,h,p,"#"+x)+(n>=2&&n<=4?Array.from({length:10},(U,B)=>'<path transform="translate('+d+" "+h+") rotate("+B*36+')" d="M0 '+(p+5)+'v4" stroke="#fff9c9" stroke-width="2.5" stroke-linecap="round"/>').join(""):"")),f=A(9+n*3,36-n%3*6,.85,L?.42:.94)+A(148+n,46-n%4*5,.95,L?.5:.85)+A(L?72:128,16+n%3*6,.43,L?.29:.74)+A(36,48,.4,.64)+(n>0&&!L?E(n<4?111:48,n===4?39:34,.87,m("M-12 0Q-6-2-3 2Q0-2 6-2Q0 0-3 6Q-7 1-12 0M5-7Q9-8 12-5Q15-9 19-8Q15-6 12-2Q9-6 5-7","#41436b",.8)):""),M=m("M0 44Q15 40 29 50Q46 44 61 56Q71 55 82 61Q91 55 99 58Q117 49 131 52Q148 40 160 40V76H0Z",y("hills"))+m("M0 54Q40 49 77 66Q96 68 126 55Q145 48 160 51V75H0Z",y("trees"),.42)+m("M0 65H160V100H0Z",y("water"))+E(d,65,1,m("M-16 0H17L6 2H-11ZM-7 4H11V6H-7ZM-14 8H4V10H-14ZM-5 12H11L7 14H-5ZM-8 16H2V18H-8Z","#"+x,n===0?.3:.88))+m("M21 69H47V70H21ZM56 73H64V74H56ZM116 71H130V72H116ZM81 87H99V88H81Z","#fffde1",.54),S=(U,B,q)=>E(U,B,q,m("M-2 0V-5H-10L-4-15H-8L-3-23H-6L0-36 6-23H3L8-15H4L10-5H2V0Z",y("trees"))),_=m("M0 70Q25 62 65 78Q83 82 91 87Q127 69 160 67V100H0Z",y("grass"))+S(15,75,1)+S(59,80,.64)+S(148,78,.89)+S(136,80,.58)+m("M0 85Q40 76 81 91Q115 79 160 78V100H0Z",y("trees"),.68),P=m("M23 65L34 54H48L54 65V79H23Z",y("wall"))+m("M40 65H54V79H40Z","#573047",.29)+m("M45 56V48H49V57Z","#"+l)+m("M18 66L31 52H48L58 66H40L32 58 25 66Z","#"+l)+m("M30 78V71A3 3 0 0 1 36 71V78ZM43 69H47V74H43ZM49 69H52V74H49Z","#"+c)+v(32,64,2,"#"+c)+m("M0 81Q24 71 59 82Q88 94 108 100H0Z",y("grass"))+m("M160 79Q125 81 88 100H160Z",y("grass"))+m("M29 78Q53 80 37 85Q27 90 66 100H80Q32 87 44 85Q54 79 35 78Z",L?"#9388d4":"#fff2ac",.62);return'<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>'+g+'</defs><rect width="160" height="69" fill="'+y("sky")+'"/>'+F+D+f+M+_+P+"</svg>"}var E4=ya+"graphics.lamp",wo=125;try{let n=Number(localStorage.getItem(E4)??125);Number.isFinite(n)&&n>=0&&n<=200&&(wo=n)}catch{}Cp(wo);var w4=[["\u9ECE\u660E",300],["\u65E5\u51FA",390],["\u4E0A\u5348",540],["\u6B63\u5348",720],["\u5348\u540E",930],["\u65E5\u843D",1065],["\u66AE\u8272",1140],["\u6DF1\u591C",1320]],G1={fixed:"\u56FA\u5B9A",auto:"\u81EA\u52A8",fast:"\u5FEB\u8FDB"},Sv=n=>n<246||n>=1230?7:n<350?0:n<458?1:n<660?2:n<810?3:n<1020?4:n<1100?5:6,Ih=n=>String(Math.floor(n/60)).padStart(2,"0")+":"+String(Math.floor(n%60)).padStart(2,"0"),Uh=n=>n.hour*60+n.minute,Tv=(n,e,t)=>n.map((i,r)=>i+(e[r]-i)*t),Os=[[0,.56,.95,-.41,.265,.321,.536,.109,.14,.202,.033,.031,.121,1],[228,.15,.82,-.67,.279,.337,.555,.099,.13,.223,.043,.038,.125,1],[300,-.78,.58,-.28,.424,.455,.664,.245,.166,.186,.115,.064,.132,.86],[350,-1.15,.46,.05,.531,.523,.668,.478,.227,.131,.149,.082,.105,.54],[390,-1.24,.53,.29,.635,.612,.697,.704,.392,.16,.122,.079,.059,.19],[460,-.98,.78,.58,.661,.702,.748,.584,.392,.21,.08,.041,.038,0],[540,-.56,1,.64,.651,.716,.798,.46,.384,.234,.052,.031,.029,0],[720,-.04,1.35,.5,.673,.736,.807,.392,.351,.258,.043,.033,.031,0],[930,.71,.96,.68,.697,.68,.738,.492,.385,.208,.06,.036,.03,0],[1010,1.09,.67,.39,.681,.596,.627,.639,.366,.144,.11,.048,.034,.03],[1065,1.24,.47,.18,.605,.485,.576,.802,.365,.142,.178,.069,.063,.31],[1100,1.08,.44,-.07,.545,.428,.615,.519,.236,.154,.159,.071,.145,.71],[1140,.89,.57,-.43,.392,.381,.637,.233,.174,.294,.086,.047,.163,.94],[1200,.74,.78,-.55,.283,.337,.569,.153,.165,.263,.044,.034,.132,1],[1320,.645,.92,-.5,.259,.319,.543,.127,.152,.235,.031,.03,.118,1]];function C4(n){let e=Os.findLastIndex(l=>n>=l[0]),t=Os[e],i=Os[(e+1)%Os.length],r=(n-t[0])/((i[0]||1440)-t[0]),a=Os[(e+Os.length-1)%Os.length],s=Os[(e+2)%Os.length],o=(l,c)=>(c[0]-l[0]+1440)%1440;return t.slice(1).map((l,c)=>{let d=c+1,h=i[d],p=o(t,i),x=(b,y,g)=>(g[d]-y[d])*(y[d]-b[d])<=0?0:p*(g[d]-b[d])/o(b,g);return l+(h-l)*r*r*(3-2*r)+r*(1-r)*((1-r)*x(a,t,i)-r*x(t,i,s))})}var Tf=null,$s=null,yl=0,D4=-1;function Y1(n){yl=0,$s=null,Tf=C4(Uh(n)),Pp(Tf),_l(n)}function _l(n){let e=Uh(n),t=Sv(e);D4!==t&&(Ve(".sun").innerHTML=X1(t),D4=t),Ve("#day").textContent=w4[t][0]+" \xB7 "+G1[n.light],Ve("#time").textContent=Ih(e);let i=Ve("#sunTime");if(i){i.value=e,i.setAttribute("aria-valuetext",Ih(e)),Ve("#skyStamp").textContent=Ih(e);for(let r of document.querySelectorAll(".sky-choice"))r.setAttribute("aria-pressed",String(+r.dataset.when===e));for(let r of document.querySelectorAll(".sky-mode"))r.setAttribute("aria-pressed",String(r.dataset.act==="cycle-"+n.light))}}function W1(n,e,t=!1){n.light="fixed",n.hour=Math.floor(e/60),n.minute=e%60,yl=0,$s={from:Tf,elapsed:0,duration:t?.32:1.75},_l(n)}function P4(n,e,t){if(n.light!=="fixed"&&(yl+=e*(n.light==="fast"?12:1),yl>=1)){let r=Math.floor(yl),a=Uh(n)+r;yl-=r,a>=1440&&n.day++,n.hour=Math.floor(a/60)%24,n.minute=a%60,_l(n),n.minute<r&&t()}if(!$s&&n.light==="fixed")return;let i=C4(Uh(n)+yl);if($s){$s.elapsed+=Math.min(e,.13);let r=Math.min(1,$s.elapsed/$s.duration);Tf=Tv($s.from,i,r*r*(3-2*r)),r===1&&($s=null)}else Tf=i;Pp(Tf)}function fs(){Ve("#skybox").innerHTML="",Ve(".clock").setAttribute("aria-expanded","false")}function R4(n,e){let t=Ve("#skybox");if(t.firstChild){fs();return}Ve(".clock").setAttribute("aria-expanded","true"),t.innerHTML=`<section class="sky-panel cream" role="dialog" aria-label="\u65F6\u95F4\u4E0E\u5149\u7167">
 <div class="heading">\u65F6\u95F4\u4E0E\u5149\u7167 <b id="skyStamp"></b>${Xt("exitClock",on("X",19,3.3),"\u6536\u8D77\u5149\u7167\u9762\u677F","close")}</div>
 <div class="skies">${w4.map(([a,s],o)=>`<button class="sky-choice" data-act="time-${s}" data-when="${s}" title="${a} ${Ih(s)}"><span>${X1(o)}</span><b>${a}</b></button>`).join("")}</div>
 <input id="sunTime" type="range" min="0" max="1439" step="1" aria-label="\u5149\u7167\u65F6\u95F4">
 <div class="ticks"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>24:00</span></div>
 <div class="sky-modes">${Object.keys(G1).map((a,s)=>Xt("cycle-"+a,on(["Pause","Play","FastForward"][s],15)+G1[a]+(s===2?" \xD712":""),["\u56FA\u5B9A\u5F53\u524D\u65F6\u95F4","\u81EA\u52A8 1 \u500D\u901F","\u5FEB\u8FDB 12 \u500D\u901F"][s],"sky-mode")).join("")}</div>
 <label class="lamp-level">${on("Lightbulb",17)}\u8DEF\u706F\u4EAE\u5EA6
 <input id="lampLevel" type="range" aria-label="\u8DEF\u706F\u4EAE\u5EA6" min="0" max="200" step="5" value="${wo}">
 <output for="lampLevel" id="lampPct">${wo}%</output></label>
 </section>`,_l(n);let i=Ve("#sunTime");i.oninput=()=>W1(n,i.valueAsNumber,!0),i.onchange=e;let r=Ve("#lampLevel");r.oninput=()=>{wo=r.valueAsNumber,Ve("#lampPct").value=wo+"%",Cp(wo);try{localStorage.setItem(E4,String(wo))}catch{}}}var J1=(n,e,t)=>Math.max(e,Math.min(n,t)),Q1=[[0,-1],[1,0],[0,1],[-1,0]],L4=(n,e)=>Math.atan2(n.x-e.x,n.z-e.z),I4=n=>Math.atan2(Math.sin(n),Math.cos(n)),U4=`<svg viewBox="0 0 64 76" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">
 <ellipse cx="32" cy="70" rx="19" ry="4" fill="#9f591c" opacity=".22"/>
 <g stroke="#663f27" stroke-width="2.4">
 <path fill="#99502d" d="M20 59H30V70H14Q10 63 20 62ZM44 59H34V70H50Q54 63 44 62Z"/>
 <path fill="#ffc582" d="M20 38Q14 37 11 48L9 54Q10 61 17 56L23 45M44 38Q50 37 53 48L55 54Q54 61 47 56L41 45"/>
 <path fill="#f77625" d="M20 35H44L53 46 45 50 42 45 22 46 19 50 11 46Z"/>
 <path fill="#228cca" d="M19 43H23V37H27V44H37V37H41V43H45L44 62H34L32 55 30 62H20Z"/>
 <path fill="#84defa" stroke="#0f679a" d="M27 46H37V52Q32 55 27 52Z"/>
 <path fill="#ffca83" d="M11 22Q2 22 7 32L12 33Q15 44 32 44Q50 44 52 33Q59 33 59 27Q58 22 53 22L50 12H14Z"/>
 <path fill="#854b26" d="M11 20L13 29 19 21H46L51 29 54 20Z"/>
 <path fill="#ffb30e" d="M12 17Q13 4 32 4T52 17Q60 16 60 21Q60 25 32 25Q4 25 4 21Q4 16 12 17Z"/>
 <path d="M25 13L26 4Q32 1 38 4L39 13" fill="#ffe841"/>
 <path d="M10 19Q33 16 53 19M17 13L20 10" stroke="#fff7a4" fill="none" stroke-width="3"/>
 <path d="M22 28V31M42 28V31" stroke-width="3.6" stroke="#4b2818"/>
 <path d="M29 35Q32 38 36 35" fill="none"/>
 <path d="M17 34H20M44 34H47" stroke="#f18e58" stroke-width="3"/>
 </g></svg>`;function F4({canvas:n,getTown:e,getBoard:t,prepare:i,say:r,openRoads:a}){let s=document.createElement("button");s.id="walker",s.className="round",s.title="\u62D6\u5230\u9053\u8DEF\u4E0A\u8FDB\u5165\u8857\u666F",s.setAttribute("aria-label","\u8857\u666F \xB7 \u62D6\u52A8\u5C0F\u4EBA\u5230\u9053\u8DEF"),s.innerHTML=U4+"<b>\u8857\u666F</b>",Ve(".right").prepend(s);let o=document.createElement("section");o.id="walking",o.innerHTML=`
  ${Xt("returnMap",on("ChevronLeft",21,3.4)+"\u9000\u51FA\u8857\u666F","\u9000\u51FA\u8857\u666F","cream map-return")}
  <div id="walkmap" class="cream"><canvas id="minimap" width="348" height="260" aria-label="\u9644\u8FD1\u7684\u9053\u8DEF\uFF0C\u70B9\u51FB\u53EF\u6CBF\u8DEF\u524D\u5F80" title="\u70B9\u9009\u5730\u56FE\u4E0A\u7684\u9053\u8DEF\uFF0C\u6CBF\u8DEF\u524D\u5F80"></canvas><span id="streetLabel"></span></div>
  <div id="walkkeys">${[["w",0,"\u524D\u8FDB"],["left",-90,"\u5DE6\u8F6C"],["s",180,"\u540E\u9000"],["right",90,"\u53F3\u8F6C"]].map(([X,te,se])=>`<button class="round" data-move="${X}" title="${se}" aria-label="${se}"><span style="transform:rotate(${te}deg)">${on("ChevronRight",26,3.4)}</span></button>`).join("")}</div>
  <div id="streetArrows"></div>
 `,Ve("#hud").append(o);let l=document.createElement("div");l.id="dropPerson",l.innerHTML=U4,l.hidden=!0,Ve("#ui").append(l);let c=document.createElement("div");c.id="pickRoad",c.innerHTML="\u628A\u5C0F\u4EBA\u653E\u5230\u84DD\u8272\u9053\u8DEF\u4E0A"+Xt("cancelWalk",on("X",17),"\u53D6\u6D88\u8857\u666F\u9009\u70B9","close"),c.hidden=!0,Ve("#hud").append(c);let d={x:0,z:0,yaw:0,pitch:.105,fov:70},h=new Set,p=new Map,x=new Map,b=(X,te)=>{let se=t().get(yr(X,te));return se&&Cn[se.id].cat==="road"?se:null},y=()=>b(Math.round(d.x),Math.round(d.z)),g=X=>X?Q1.map(([te,se])=>b(X.x+te,X.z+se)).filter(Boolean):[],m=!1,v=!1,E=null,A=null,I=null,C=[],L=null,F="",D=!1,f=new bi(.96,.96).rotateX(-Math.PI/2),M=new Tr({color:40188,transparent:!0,opacity:.66,depthTest:!1,depthWrite:!1}),S=new un(new jf(.32,.45,36).rotateX(-Math.PI/2),new Tr({color:16772443,transparent:!0,opacity:1,depthTest:!1,depthWrite:!1}));S.renderOrder=21;function _(){i();let X=e().list.filter(se=>Cn[se.id].cat==="road");if(!X.length)return r("\u5148\u94FA\u4E00\u6BB5\u9053\u8DEF\uFF0C\u518D\u628A\u5C0F\u4EBA\u62D6\u5230\u8DEF\u4E0A",2300),a(),!1;m=!0,document.body.classList.add("picking"),c.hidden=!1,s.setAttribute("aria-pressed","true"),L=new Go(f,M,X.length);let te=new dn;return X.forEach((se,be)=>L.setMatrixAt(be,te.makeTranslation(se.x,.05,se.z))),L.renderOrder=20,Cr.add(L,S),S.visible=!1,!0}function P(){m&&(m=!1,E=null,A=null,document.body.classList.remove("picking"),l.hidden=c.hidden=!0,s.setAttribute("aria-pressed","false"),L?.removeFromParent(),L?.dispose(),L=null,S.removeFromParent())}function U(X,te){let se=Us(X,te,.05);l.hidden=!1,l.style.transform="translate("+X+"px,"+te+"px)";let be=Math.round(se.x),pe=Math.round(se.z);if(E=b(be,pe),!E){let R=.67;for(let[T,Q]of Q1){let ie=b(be+T,pe+Q);if(!ie)continue;let ce=Math.hypot(ie.x-se.x,ie.z-se.z);ce<R&&(E=ie,R=ce)}}l.classList.toggle("valid",!!E),S.visible=!!E,E&&S.position.set(E.x,.055,E.z)}function B(X){if(P(),fs(),!X)return;let te=Wt.angle,se=-1/0;for(let[be,pe]of Q1){let R=0;for(;b(X.x+be*(R+1),X.z+pe*(R+1));)R++;if(!R)continue;let T=Math.atan2(-be,-pe),Q=Math.min(8,R)+.34*Math.cos(Wt.angle-T);Q>se&&(te=T,se=Q)}v=!0,C=[],D=!1,F="",document.body.classList.add("walking"),Object.assign(d,{x:X.x,z:X.z,yaw:te,pitch:.106,fov:innerWidth<innerHeight?83:69}),ct(),r(matchMedia("(pointer: coarse)").matches?"\u62D6\u52A8\u753B\u9762\u73AF\u987E\uFF0C\u70B9\u7BAD\u5934\u6CBF\u8857\u8D70":"\u62D6\u52A8\u73AF\u987E \xB7 \u70B9\u8DEF\u9762\u6216\u7528 WASD \u884C\u8D70 \xB7 Esc \u8FD4\u56DE",2600)}function q(){v&&(fs(),Pn(),v=!1,document.body.classList.remove("walking"),Ve("#toast").hidden=!0,Rp(null))}function $(X,te){U(X,te),E?B(E):(P(),r("\u8BF7\u9009\u62E9\u4E00\u683C\u9053\u8DEF\u6216\u6865\u9762"))}function de(X){if(X.button!==0)return;X.preventDefault();let te=m;!m&&!_()||(A={id:X.pointerId,x:X.clientX,y:X.clientY,moved:!1,was:te},s.setPointerCapture(X.pointerId))}s.onpointerdown=de,s.onpointermove=X=>{!A||A.id!==X.pointerId||(Math.hypot(X.clientX-A.x,X.clientY-A.y)>5&&(A.moved=!0),A.moved&&U(X.clientX,X.clientY))},s.onpointerup=X=>{if(!A||A.id!==X.pointerId)return;let{moved:te,was:se}=A;A=null,te?$(X.clientX,X.clientY):se&&P()},s.onpointercancel=P,s.onclick=X=>{X.stopPropagation(),X.detail===0&&X.pointerType!=="touch"&&!X.pointerType&&(m?P():_())},c.querySelector("button").onclick=P,o.querySelector(".map-return").onclick=q;function xe(X){if(!X)return;let te=y();if(!te)return;if(X===te){C=[],qe(),Ye();return}let se=[te],be=new Map([[te,null]]);for(let R=0;R<se.length&&!be.has(X);R++)for(let T of g(se[R]))be.has(T)||(se.push(T),be.set(T,se[R]));if(!be.has(X)){r("\u4E24\u6BB5\u8DEF\u8FD8\u6CA1\u6709\u8FDE\u901A");return}let pe=[];for(let R=X;R!==te;R=be.get(R))pe.push(R);Math.hypot(te.x-d.x,te.z-d.z)>.07&&pe.push(te),C=pe.reverse(),qe(),Ye()}let _e=Ve("#streetArrows");function Ye(){let X=y();if(!X)return;let te=yr(X.x,X.z);if(F!==te){F=te,_e.replaceChildren(),Ve("#streetLabel").textContent=(ff(X.x,X.z)?"\u6865\u9762":Cn[X.id].name)+"  \xB7  "+X.x+", "+X.z;for(let se of g(X)){let be=document.createElement("button");be.innerHTML=on("ChevronRight",28,3.8),be.className="step",be.setAttribute("aria-label","\u6CBF\u9053\u8DEF\u524D\u8FDB"),be.destination=se,be.onclick=()=>xe(se),_e.append(be)}}for(let se of _e.children){let be=se.destination,pe=W3(be.x,be.z);se.hidden=!pe||C.length>0||!!I,se.hidden||(se.style.left=pe[0]+"px",se.style.top=pe[1]+"px",se.firstChild.style.transform="rotate("+(-Math.PI/2-I4(L4(d,be)-d.yaw))+"rad)")}}let Ct=Ve("#minimap"),Z=Ct.getContext("2d"),he=25,De;function ve(){De=document.createElement("canvas"),De.width=De.height=640;let X=De.getContext("2d"),te=X.createImageData(640,640),se=[[85,175,221],[96,208,216],[250,224,153],[176,213,136]];for(let be=0;be<640*640;be++){let pe=Xu((be%640-320)/10,(Math.floor(be/640)-320)/10),R=se[pe<-.6?0:pe<.04?1:pe<.31?2:3];te.data[4*be]=R[0],te.data[4*be+1]=R[1],te.data[4*be+2]=R[2],te.data[4*be+3]=255}X.putImageData(te,0,0)}Ct.onclick=X=>{let te=Ct.getBoundingClientRect(),se=Math.round(d.x+((X.clientX-te.left)/te.width-.5)*Ct.width/he),be=Math.round(d.z+((X.clientY-te.top)/te.height-.5)*Ct.height/he),pe=b(se,be);pe?xe(pe):r("\u70B9\u9009\u5C0F\u5730\u56FE\u4E0A\u7684\u9053\u8DEF\uFF0C\u6CBF\u8DEF\u524D\u5F80")};function qe(){Z.save(),Z.translate(174,130),Z.scale(he,he),De||ve(),Z.translate(-d.x,-d.z),Z.drawImage(De,-32,-32,64,64);for(let X of e().list){if(Math.abs(X.x-d.x)>11||Math.abs(X.z-d.z)>10)continue;let te=Cn[X.id],[se,be]=Vs(te,X.r);Z.fillStyle={road:"#fffaf0",home:"#ef9468",civic:"#65a5cd",green:"#50a866",landmark:"#ac87ca",shop:"#efb44e"}[te.cat];let pe=te.cat==="road"?-.021:.06;Z.fillRect(X.x-.5+pe,X.z-.5+pe,se-2*pe,be-2*pe)}if(C.length){Z.beginPath(),Z.moveTo(d.x,d.z);for(let te of C)Z.lineTo(te.x,te.z);Z.lineWidth=.28,Z.strokeStyle="#0f9aea",Z.lineJoin="round",Z.lineCap="round",Z.stroke();let X=C[C.length-1];Z.beginPath(),Z.arc(X.x,X.z,.36,0,Math.PI*2),Z.fillStyle="#f26334",Z.fill()}Z.translate(d.x,d.z),Z.rotate(-d.yaw),Z.beginPath(),Z.moveTo(0,0),Z.arc(0,0,2.1,-2.24,-.9),Z.fillStyle="#1185d75a",Z.fill(),Z.beginPath(),Z.moveTo(0,-.64),Z.lineTo(.45,.4),Z.lineTo(0,.21),Z.lineTo(-.45,.4),Z.closePath(),Z.fillStyle="#1787cb",Z.fill(),Z.strokeStyle="white",Z.lineWidth=.12,Z.stroke(),Z.restore()}function ct(X=!1){d.pitch=J1(d.pitch,-1.29,1.43),Rp(d,X),qe(),Ye()}function Ze(X,te){function se(pe,R){for(let T of[-.075,.075])for(let Q of[-.075,.075])if(!b(Math.round(pe+T),Math.round(R+Q)))return!1;return!0}let be=Math.ceil(Math.max(Math.abs(X),Math.abs(te))/.13);for(let pe=0;pe<be;pe++)se(d.x+X/be,d.z)&&(d.x+=X/be),se(d.x,d.z+te/be)&&(d.z+=te/be)}function vn(X){if(!v)return;let te=T=>h.has(T)||[...p.values()].includes(T),se=+te("w")-te("s"),be=+te("d")-te("a"),pe=+te("left")-te("right"),R=Math.min(X,.24);if(se||be||pe){C=[],d.yaw+=pe*R*1.93;let T=R*(te("shift")?2.1:1.09)/Math.max(1,Math.hypot(se,be)),Q=Math.cos(d.yaw),ie=Math.sin(d.yaw);Ze((be*Q-se*ie)*T,(-se*Q-be*ie)*T),ct(!0)}else if(C.length){let T=C[0],Q=T.x-d.x,ie=T.z-d.z,ce=Math.hypot(Q,ie),re=Math.min(1,R*1.62/Math.max(ce,.001));if(ce>.13){let We=I4(L4(d,T)-d.yaw);d.yaw+=We*(1-Math.exp(-R*6))}d.x+=Q*re,d.z+=ie*re,re===1&&C.shift(),ct(!0)}}function Pn(){h.clear(),p.clear(),x.clear(),I=null,C=[],v&&(qe(),Ye())}function Jt(X){let te=X.clientX,se=X.clientY;if(m){if(X.preventDefault(),X.stopImmediatePropagation(),X.type==="pointerdown"&&X.button===2){P();return}X.type==="pointerup"?$(te,se):X.type==="pointercancel"?P():U(te,se);return}if(v){if(X.preventDefault(),X.stopImmediatePropagation(),X.type==="pointerdown")fs(),C.length&&(C=[],qe()),n.setPointerCapture(X.pointerId),x.set(X.pointerId,{x:te,y:se}),C=[],I={x:te,y:se,id:X.pointerId,turned:!1},D=!1,x.size===2&&(I.distance=O());else if(X.type==="pointermove"&&I&&x.has(X.pointerId)){if(x.set(X.pointerId,{x:te,y:se}),x.size>=2){let T=O();d.fov=J1(d.fov*(I.distance||T)/T,43,96),I.distance=T,D=!0,ct(!0);return}if(I.id!==X.pointerId)return;let be=te-I.x,pe=se-I.y;if(!D&&Math.hypot(be,pe)<4)return;D=!0;let R=d.fov*Math.PI/180/Math.min(innerHeight,innerWidth*1.12);d.yaw+=be*R*1.22,d.pitch+=pe*R,I.x=te,I.y=se,ct(!0)}else if(X.type==="pointerup"||X.type==="pointercancel"){if(x.delete(X.pointerId),!x.size&&I&&X.type==="pointerup"&&!D){let be=Y3(te,se);be&&xe(b(Math.round(be.x),Math.round(be.z)))}I=null,Ye()}}}function O(){let[X,te]=x.values();return Math.max(3,Math.hypot(X.x-te.x,X.y-te.y))}for(let X of["pointerdown","pointermove","pointerup","pointercancel"])n.addEventListener(X,Jt,{capture:!0});n.addEventListener("wheel",X=>{v&&(X.stopImmediatePropagation(),X.preventDefault(),d.fov=J1(d.fov+X.deltaY*.035,43,96),ct(!0))},{capture:!0,passive:!1});function or(X){if(!v&&!m)return;if(X.key==="Escape"){if(X.type!=="keydown"||X.repeat||Ve("#skybox").firstChild||Ve("#hud").hidden)return;X.stopImmediatePropagation(),v?q():P();return}if(m){["Tab","Enter"," "].includes(X.key)||X.stopImmediatePropagation();return}if(X.target.type==="range"&&X.type==="keydown"&&!["a","s","d","w","q","e"].includes(X.key.toLowerCase())||(X.altKey||X.ctrlKey||X.metaKey)&&X.type==="keydown")return;let te=X.key.toLowerCase();if(te={arrowup:"w",arrowdown:"s",arrowleft:"left",arrowright:"right",q:"left",e:"right"}[te]||te,!["w","s","a","d","left","right","shift"].includes(te)){["+","-","=","h","r"].includes(te)&&X.stopImmediatePropagation();return}X.stopImmediatePropagation(),X.preventDefault(),X.type==="keydown"?h.add(te):h.delete(te)}return window.addEventListener("keydown",or,!0),window.addEventListener("keyup",or,!0),window.addEventListener("blur",()=>{Pn(),P()}),window.addEventListener("resize",()=>{v&&ct()}),o.querySelectorAll("[data-move]").forEach(X=>{X.onpointerdown=te=>{te.preventDefault(),X.setPointerCapture(te.pointerId),p.set(te.pointerId,X.dataset.move),vn(.065)},X.onpointerup=X.onpointercancel=X.onlostpointercapture=te=>p.delete(te.pointerId),X.onclick=te=>{te.detail===0&&!te.pointerType&&(p.set(-1,X.dataset.move),vn(.15),p.clear())}}),{tick:vn,cancel:P,startAt:(X,te)=>B(b(X,te)),get active(){return v},get picking(){return m}}}var q1=ya+"island.v2",Av=ya+"local.v1";function Fh(n){if(!n||typeof n.name!="string"||n.name.length>30||!Array.isArray(n.list)||![n.day,n.hour,n.minute].every(Number.isSafeInteger)||n.day<1||n.hour<0||n.hour>=24||n.minute<0||n.minute>=60)throw Error();let e=new Map,t=n.list.map(c=>{if(typeof c.id!="string"||!Object.hasOwn(Cn,c.id)||!Number.isInteger(c.r)||c.r<0||c.r>=4||Eo(c,e)||e.has(yr(c.x,c.z)))throw Error();let d={id:c.id,x:c.x,z:c.z,r:c.r};return Eh(d,(h,p)=>e.set(yr(h,p),d)),d}),{hour:i,minute:r,day:a}=n,s=["auto","fast","fixed"].includes(n.light)?n.light:n.light==="moon"||n.light==="sun"?"fixed":"auto";(n.light==="moon"||n.light==="sun")&&(i=n.light==="moon"?22:12,r=0);let o={list:t,day:a,hour:i,minute:r,light:s,name:n.name||"\u6674\u6E7E\u5C0F\u9547",sound:n.sound!==!1},l=n.view;return l&&[l.x,l.z,l.angle,l.pitch,l.span].every(Number.isFinite)&&Math.abs(l.x)<Number.MAX_SAFE_INTEGER&&Math.abs(l.z)<Number.MAX_SAFE_INTEGER&&l.pitch>=.42&&l.pitch<=1.27&&l.span>=4&&l.span<=39&&(o.view={x:l.x,z:l.z,angle:l.angle,pitch:l.pitch,span:l.span}),o}function B4(n){try{let e=localStorage.getItem(n);if(e)return Fh(JSON.parse(e))}catch(e){console.warn("\u672A\u80FD\u8BFB\u53D6\u672C\u5730\u5B58\u6863",e)}return null}var k4=()=>B4(q1)||null,Bh=()=>B4(Av);function H4(n,e){let t=[],i=n.x,r=n.z,a=()=>{for(;i!==e.x;)i+=Math.sign(e.x-i),t.push({x:i,z:r})},s=()=>{for(;r!==e.z;)r+=Math.sign(e.z-r),t.push({x:i,z:r})};return t.push({x:i,z:r}),Math.abs(e.x-n.x)>=Math.abs(e.z-n.z)?(a(),s()):(s(),a()),t}var Z1={street:"./assets/icons/street.webp",lane:"./assets/icons/lane.webp",deck:"./assets/icons/deck.webp",h01:"./assets/icons/h01.webp",h02:"./assets/icons/h02.webp",h03:"./assets/icons/h03.webp",h04:"./assets/icons/h04.webp",h05:"./assets/icons/h05.webp",h06:"./assets/icons/h06.webp",h07:"./assets/icons/h07.webp",h08:"./assets/icons/h08.webp",h09:"./assets/icons/h09.webp",h10:"./assets/icons/h10.webp",h11:"./assets/icons/h11.webp",h12:"./assets/icons/h12.webp",h13:"./assets/icons/h13.webp",h14:"./assets/icons/h14.webp",h15:"./assets/icons/h15.webp",h16:"./assets/icons/h16.webp",h17:"./assets/icons/h17.webp",h18:"./assets/icons/h18.webp",h19:"./assets/icons/h19.webp",h20:"./assets/icons/h20.webp",h21:"./assets/icons/h21.webp",h22:"./assets/icons/h22.webp",h23:"./assets/icons/h23.webp",h24:"./assets/icons/h24.webp",h25:"./assets/icons/h25.webp",h26:"./assets/icons/h26.webp",h27:"./assets/icons/h27.webp",h28:"./assets/icons/h28.webp",h29:"./assets/icons/h29.webp",h30:"./assets/icons/h30.webp",h31:"./assets/icons/h31.webp",h32:"./assets/icons/h32.webp",bakery:"./assets/icons/bakery.webp",icecream:"./assets/icons/icecream.webp",cafe:"./assets/icons/cafe.webp",florist:"./assets/icons/florist.webp",books:"./assets/icons/books.webp",pizzeria:"./assets/icons/pizzeria.webp",diner:"./assets/icons/diner.webp",fishmarket:"./assets/icons/fishmarket.webp",boutique:"./assets/icons/boutique.webp",fruit:"./assets/icons/fruit.webp",musicshop:"./assets/icons/musicshop.webp",bikes:"./assets/icons/bikes.webp",sweets:"./assets/icons/sweets.webp",tea:"./assets/icons/tea.webp",toys:"./assets/icons/toys.webp",surf:"./assets/icons/surf.webp",hotel:"./assets/icons/hotel.webp",market:"./assets/icons/market.webp",lodge:"./assets/icons/lodge.webp",farmglass:"./assets/icons/farmglass.webp",barn:"./assets/icons/barn.webp",dairy:"./assets/icons/dairy.webp",orchard:"./assets/icons/orchard.webp",millhouse:"./assets/icons/millhouse.webp",vineyard:"./assets/icons/vineyard.webp",apiary:"./assets/icons/apiary.webp",hall:"./assets/icons/hall.webp",school:"./assets/icons/school.webp",fire:"./assets/icons/fire.webp",police:"./assets/icons/police.webp",hospital:"./assets/icons/hospital.webp",clinic:"./assets/icons/clinic.webp",library:"./assets/icons/library.webp",post:"./assets/icons/post.webp",kindergarten:"./assets/icons/kindergarten.webp",college:"./assets/icons/college.webp",museum:"./assets/icons/museum.webp",gallery:"./assets/icons/gallery.webp",theater:"./assets/icons/theater.webp",cinema:"./assets/icons/cinema.webp",music:"./assets/icons/music.webp",station:"./assets/icons/station.webp",bus:"./assets/icons/bus.webp",court:"./assets/icons/court.webp",bank:"./assets/icons/bank.webp",bath:"./assets/icons/bath.webp",pool:"./assets/icons/pool.webp",gym:"./assets/icons/gym.webp",waterworks:"./assets/icons/waterworks.webp",recycle:"./assets/icons/recycle.webp",power:"./assets/icons/power.webp",radio:"./assets/icons/radio.webp",oak:"./assets/icons/oak.webp",pine:"./assets/icons/pine.webp",cypress:"./assets/icons/cypress.webp",cherry:"./assets/icons/cherry.webp",flowers:"./assets/icons/flowers.webp",hedge:"./assets/icons/hedge.webp",lamp:"./assets/icons/lamp.webp",bench:"./assets/icons/bench.webp",arch:"./assets/icons/arch.webp",planter:"./assets/icons/planter.webp",row:"./assets/icons/row.webp",fountain:"./assets/icons/fountain.webp",park:"./assets/icons/park.webp",garden:"./assets/icons/garden.webp",playground:"./assets/icons/playground.webp",gazebo:"./assets/icons/gazebo.webp",statue:"./assets/icons/statue.webp",pond:"./assets/icons/pond.webp",wheat:"./assets/icons/wheat.webp",picnic:"./assets/icons/picnic.webp",piergarden:"./assets/icons/piergarden.webp",lighthouse:"./assets/icons/lighthouse.webp",ferris:"./assets/icons/ferris.webp",windmill:"./assets/icons/windmill.webp",castle:"./assets/icons/castle.webp",cathedral:"./assets/icons/cathedral.webp",colosseum:"./assets/icons/colosseum.webp",eiffel:"./assets/icons/eiffel.webp",pagoda:"./assets/icons/pagoda.webp",carousel:"./assets/icons/carousel.webp",observatory:"./assets/icons/observatory.webp",clocktower:"./assets/icons/clocktower.webp",triumph:"./assets/icons/triumph.webp",pyramid:"./assets/icons/pyramid.webp",temple:"./assets/icons/temple.webp",palace:"./assets/icons/palace.webp",greenhouse:"./assets/icons/greenhouse.webp",opera:"./assets/icons/opera.webp",arena:"./assets/icons/arena.webp",globe:"./assets/icons/globe.webp",balloon:"./assets/icons/balloon.webp",leaning:"./assets/icons/leaning.webp",sailtower:"./assets/icons/sailtower.webp",bay_spruce:"./assets/icons/bay_spruce.webp",bay_lichen:"./assets/icons/bay_lichen.webp",bay_fjords:"./assets/icons/bay_fjords.webp",bay_log:"./assets/icons/bay_log.webp",bay_stilts:"./assets/icons/bay_stilts.webp",bay_hutong:"./assets/icons/bay_hutong.webp",bay_lanterns:"./assets/icons/bay_lanterns.webp",bay_crane:"./assets/icons/bay_crane.webp",bay_bamboo:"./assets/icons/bay_bamboo.webp",bay_sloped:"./assets/icons/bay_sloped.webp",bay_aegean:"./assets/icons/bay_aegean.webp",bay_cliff:"./assets/icons/bay_cliff.webp",bay_riad:"./assets/icons/bay_riad.webp",bay_trulli:"./assets/icons/bay_trulli.webp",bay_hacienda:"./assets/icons/bay_hacienda.webp",bay_deco:"./assets/icons/bay_deco.webp",bay_helix:"./assets/icons/bay_helix.webp",bay_skywalk:"./assets/icons/bay_skywalk.webp",bay_terrace:"./assets/icons/bay_terrace.webp",bay_capsule:"./assets/icons/bay_capsule.webp",bay_acorn:"./assets/icons/bay_acorn.webp",bay_treeloft:"./assets/icons/bay_treeloft.webp",bay_honey:"./assets/icons/bay_honey.webp",bay_catloft:"./assets/icons/bay_catloft.webp",bay_shoe:"./assets/icons/bay_shoe.webp",bay_ramen:"./assets/icons/bay_ramen.webp",bay_boba:"./assets/icons/bay_boba.webp",bay_sushi:"./assets/icons/bay_sushi.webp",bay_tapas:"./assets/icons/bay_tapas.webp",bay_diner:"./assets/icons/bay_diner.webp",bay_glaze:"./assets/icons/bay_glaze.webp",bay_macaron:"./assets/icons/bay_macaron.webp",bay_cacao:"./assets/icons/bay_cacao.webp",bay_crepe:"./assets/icons/bay_crepe.webp",bay_melon:"./assets/icons/bay_melon.webp",bay_cuckoo:"./assets/icons/bay_cuckoo.webp",bay_pottery:"./assets/icons/bay_pottery.webp",bay_perfume:"./assets/icons/bay_perfume.webp",bay_camera:"./assets/icons/bay_camera.webp",bay_looms:"./assets/icons/bay_looms.webp",bay_musicbox:"./assets/icons/bay_musicbox.webp",bay_barber:"./assets/icons/bay_barber.webp",bay_pet:"./assets/icons/bay_pet.webp",bay_kite:"./assets/icons/bay_kite.webp",bay_lanes:"./assets/icons/bay_lanes.webp",bay_spice:"./assets/icons/bay_spice.webp",bay_boatshop:"./assets/icons/bay_boatshop.webp",bay_bloom:"./assets/icons/bay_bloom.webp",bay_camp:"./assets/icons/bay_camp.webp",bay_bathhotel:"./assets/icons/bay_bathhotel.webp",bay_cable:"./assets/icons/bay_cable.webp",bay_airport:"./assets/icons/bay_airport.webp",bay_tram:"./assets/icons/bay_tram.webp",bay_metro:"./assets/icons/bay_metro.webp",bay_charge:"./assets/icons/bay_charge.webp",bay_animal:"./assets/icons/bay_animal.webp",bay_dentist:"./assets/icons/bay_dentist.webp",bay_artschool:"./assets/icons/bay_artschool.webp",bay_robots:"./assets/icons/bay_robots.webp",bay_seaschool:"./assets/icons/bay_seaschool.webp",bay_tennis:"./assets/icons/bay_tennis.webp",bay_rinks:"./assets/icons/bay_rinks.webp",bay_boulder:"./assets/icons/bay_boulder.webp",bay_dive:"./assets/icons/bay_dive.webp",bay_dojo:"./assets/icons/bay_dojo.webp",bay_wind:"./assets/icons/bay_wind.webp",bay_tidal:"./assets/icons/bay_tidal.webp",bay_link:"./assets/icons/bay_link.webp",bay_desalt:"./assets/icons/bay_desalt.webp",bay_sorting:"./assets/icons/bay_sorting.webp",bay_shadow:"./assets/icons/bay_shadow.webp",bay_reef:"./assets/icons/bay_reef.webp",bay_weather:"./assets/icons/bay_weather.webp",bay_rescue:"./assets/icons/bay_rescue.webp",bay_nursery:"./assets/icons/bay_nursery.webp",bay_riverhall:"./assets/icons/bay_riverhall.webp",bay_drumgate:"./assets/icons/bay_drumgate.webp",bay_lotus:"./assets/icons/bay_lotus.webp",bay_palms:"./assets/icons/bay_palms.webp",bay_copperhall:"./assets/icons/bay_copperhall.webp",bay_aqua:"./assets/icons/bay_aqua.webp",bay_chairs:"./assets/icons/bay_chairs.webp",bay_galleon:"./assets/icons/bay_galleon.webp",bay_cups:"./assets/icons/bay_cups.webp",bay_circus:"./assets/icons/bay_circus.webp",bay_drop:"./assets/icons/bay_drop.webp",bay_airship:"./assets/icons/bay_airship.webp",bay_orbit:"./assets/icons/bay_orbit.webp",bay_atlas:"./assets/icons/bay_atlas.webp",bay_pearl:"./assets/icons/bay_pearl.webp",bay_crown:"./assets/icons/bay_crown.webp",bay_halo:"./assets/icons/bay_halo.webp",bay_sails:"./assets/icons/bay_sails.webp",bay_glacier:"./assets/icons/bay_glacier.webp",bay_organ:"./assets/icons/bay_organ.webp",bay_book:"./assets/icons/bay_book.webp",bay_canal:"./assets/icons/bay_canal.webp",bay_bridge:"./assets/icons/bay_bridge.webp",bay_luna:"./assets/icons/bay_luna.webp",bay_lotuslight:"./assets/icons/bay_lotuslight.webp",avenue:"./assets/icons/avenue.webp",brickwalk:"./assets/icons/brickwalk.webp",mosaic:"./assets/icons/mosaic.webp",starlane:"./assets/icons/starlane.webp",gingko:"./assets/icons/gingko.webp",redmaple:"./assets/icons/redmaple.webp",jacaranda:"./assets/icons/jacaranda.webp",cocopair:"./assets/icons/cocopair.webp",willow:"./assets/icons/willow.webp",sunflowers:"./assets/icons/sunflowers.webp",lavender:"./assets/icons/lavender.webp",hydrangea:"./assets/icons/hydrangea.webp",wisteria:"./assets/icons/wisteria.webp",glowbrook:"./assets/icons/glowbrook.webp",gaslamp:"./assets/icons/gaslamp.webp",swan:"./assets/icons/swan.webp",palacelamp:"./assets/icons/palacelamp.webp",pearls:"./assets/icons/pearls.webp",moonlamp:"./assets/icons/moonlamp.webp",lilylamp:"./assets/icons/lilylamp.webp",seaglass:"./assets/icons/seaglass.webp",bay_windchime:"./assets/icons/bay_windchime.webp",bay_lemonsoda:"./assets/icons/bay_lemonsoda.webp",bay_gullpost:"./assets/icons/bay_gullpost.webp",bay_tidalorrery:"./assets/icons/bay_tidalorrery.webp"};var N4="./assets/cover.webp";var V4="./assets/sunbay.mp3";var O4="sunbay.music.volume",vl=new Audio;vl.loop=!0;var $4=!1,Co=30;try{let n=Number(localStorage.getItem(O4)??30);Number.isInteger(n)&&n>=0&&n<=100&&(Co=n)}catch{}function kh(){if($4=!0,vl.volume=Co/100,!Co||document.hidden){vl.pause();return}vl.src||(vl.src=V4),vl.paused&&vl.play().catch(()=>{})}document.addEventListener("visibilitychange",()=>{$4&&kh()});function z4(){return`<label class="musicLevel">\u80CC\u666F\u97F3\u4E50<input aria-label="\u80CC\u666F\u97F3\u4E50\u97F3\u91CF" type="range" min="0" max="100" value="${Co}"><output>${Co}%</output></label>`}function X4(){Ve("#ui").addEventListener("input",n=>{if(n.target.matches(".musicLevel input")){Co=n.target.valueAsNumber,n.target.nextElementSibling.value=Co+"%";try{localStorage.setItem(O4,String(Co))}catch{}kh()}})}function G4(){Ve("#hud").hidden=!0;let n=document.createElement("section");n.id="launch",n.setAttribute("aria-label","\u6674\u6E7E\u5C0F\u9547"),n.innerHTML=`<img alt="\u6674\u6E7E\u5C0F\u9547" src="${N4}">
 <div class="launchOptions">
 ${Xt("new",on("Plus",26)+"\u65B0\u7684\u6E38\u620F","\u65B0\u7684\u6E38\u620F","begin")}
 ${Xt("load",on("BookOpen",24)+"\u8F7D\u5165\u5B58\u6863","\u8F7D\u5165\u5B58\u6863","resume")}
 ${Xt("settings",on("Settings",19)+"\u8BBE\u7F6E","\u8BBE\u7F6E","")}
 ${Xt("help",on("HelpCircle",19)+"\u64CD\u4F5C\u6307\u5357","\u64CD\u4F5C\u6307\u5357","")}
 </div>`,Ve("#modal").before(n)}var ha=Ve("#game"),ka=!!1,wt=k4(),Xh=!!wt;wt??(wt=r1());var xa,On="",pa="",ma=0,_r=null,cs=0,ga=null,_n=null,Ha=null,Gh=!1,Dl=[],$c=[],Y4,Vh=!0,Z4=ya+"graphics.pedestrians";try{o1(Number(localStorage.getItem(Z4)??2))}catch{}var K4=ya+"graphics.keepSharp";try{Dp(localStorage.getItem(K4)!=="false")}catch{}var El=(n,e,t)=>Math.max(e,Math.min(t,n)),sr=(n,e=1550)=>{let t=Ve("#toast");t.textContent=n,t.hidden=!1,clearTimeout(Y4),Y4=setTimeout(()=>t.hidden=!0,e)},Po;function Ef(n=0){if(!(wt.sound===!1||!window.AudioContext))try{Po??(Po=new AudioContext),Po.state==="suspended"&&Po.resume();for(let[e,t]of[[520],[590,790,990],[303,216],[784,988,1174,1568],[659,784,988,1175,988,784,880,988],[523,659,784,1047,1175,1047,784,659,523]][n].entries()){let i=Po.createOscillator(),r=Po.createGain(),a=Po.currentTime+e*(n>=4?.154:.073);i.frequency.value=t,i.type="sine",r.gain.setValueAtTime(1e-4,a),r.gain.exponentialRampToValueAtTime(.042,a+.009),r.gain.exponentialRampToValueAtTime(1e-4,a+(n?.24:.113)),i.connect(r).connect(Po.destination),i.start(a),i.stop(a+.3)}}catch{}}function zs(){if(!ka){wt.view={...Wt};try{localStorage.setItem(q1,JSON.stringify(wt)),Vh=!0}catch{Vh&&sr("\u6D4F\u89C8\u5668\u65E0\u6CD5\u5B58\u6863\uFF0C\u8BF7\u5728\u8BBE\u7F6E\u4E2D\u5BFC\u51FA\u8FDB\u5EA6",3200),Vh=!1}}}function am(){xa=y4(wt.list),s1(wt.list,xa,On==="move"?ga:null),j4(),zs()}function j4(){Ve("#townname").textContent=wt.name,_l(wt)}function sm(n=[],e=[]){let t={add:n,remove:e};ex(t),Dl.push(t),Dl.length>70&&Dl.shift(),$c=[],om()}function ex(n,e=!1){let t=e?n.remove:n.add,i=new Set(e?n.add:n.remove);wt.list=wt.list.filter(r=>!i.has(r)).concat(t),am()}function j1(n=!1){let e=n?$c:Dl,t=n?Dl:$c;if(!e.length)return;let i=e[e.length-1];ds(),ex(i,!n),t.push(e.pop()),om(),sr(n?"\u5DF2\u91CD\u505A":"\u5DF2\u64A4\u9500")}function om(){Ve("#history").innerHTML=(Dl.length?Xt("undo",on("Undo2"),"\u64A4\u9500"):"")+($c.length?Xt("redo",on("Redo2"),"\u91CD\u505A"):"")}function Tl(n="",e=null,t=null){th();let i=On==="move";On=n,_r=e,ga=t,cs=t?.r||0,Ha=null,pa=e?.cat||(On==="erase"?"bulldoze":""),ha.classList.toggle("build",["erase","build","move"].includes(On)),Xs(),(i||n==="move")&&s1(wt.list,xa,n==="move"?t:null),Hh!==ha.classList.contains("build")&&(Hh=!Hh,V3(+Hh)),hs()}var Hh=!1;function ds(){fs(),Tl(),Ve("#modal").innerHTML=""}var us=()=>_r?.cat==="road",tx=Dh.green.filter(n=>n.lamp),nx=ya+"catalog.onlyLamps",wl=!1,Oc=!1;try{Oc=localStorage.getItem(nx)==="true"}catch{}function Ba(){return pa==="green"&&Oc?"lamps":pa}function wf(){return Ba()==="lamps"?tx:Dh[pa]}function ix(n){Tl("shop"),pa=n,wl=!1,ma=nh(Ba(),wf()),hs()}function Nh(n){let e=wf(),t=Ac(Ba()),i=Math.ceil(e.length/t);ma=(n+i)%i,Fp(Ba(),e[ma*t]),wl=!1,hs()}function hs(){let n=Ve("#tray");for(let e of document.querySelectorAll(".category"))e.classList.toggle("active",e.dataset.act===pa);if(On==="shop"&&pa){let e=wf(),t=Ac(Ba()),i=Math.ceil(e.length/t);ma=El(ma,0,i-1);let r=Array.from({length:t},(b,y)=>e[ma*t+y]);e.length<t&&(r=r.slice(0,e.length));let a=e.filter(b=>b.fresh).length,s=Ba()==="lamps",o=a&&!s?Xt("fresh","\u4E0A\u65B0 "+a,"\u8DF3\u5230\u65B0\u589E"+bl[pa],"fresh-btn"):"",l=pa==="green"?Xt("lamps",s?"\u5168\u90E8\u7EFF\u5316":on("Lightbulb",15)+"\u8DEF\u706F "+tx.length,s?"\u67E5\u770B\u5168\u90E8\u7EFF\u5316":"\u53EA\u770B\u8DEF\u706F","fresh-btn lamps-btn"):"",c=i>1?Xt("pages",ma+1+" / "+i,"\u9009\u62E9\u9875\u7801","count"):'<span class="count"></span>',d=wl?'<div class="sheetpages">'+Array.from({length:i},(b,y)=>Xt("sheet-"+y,y+1,"\u7B2C "+(y+1)+" \u9875",y===ma?"active":"")).join("")+"</div>":"",h=r.map(b=>b?`<button class="pick${b.id===Z3(Ba())?" recent":""}" data-act="pick-${b.id}" title="${b.name} \xB7 ${b.w}\xD7${b.d}"><img draggable="false" alt="" src="${Z1[b.id]}">${b.fresh?'<i class="isnew">\u65B0</i>':""}<small class="footprint">${b.w}\xD7${b.d}</small><b>${b.name}</b></button>`:"<div></div>").join(""),p=Xt("prev",on("ChevronLeft",28,3),"\u4E0A\u4E00\u9875","pagebtn"),x=Xt("next",on("ChevronRight",28,3),"\u4E0B\u4E00\u9875","pagebtn");n.innerHTML=`<div class="tray"><div class="heading">${s?"\u8DEF\u706F":bl[pa]}<small>\u5171 ${e.length} \u79CD</small>${o}${l}${c}${Lh}</div>${d}<div class="picker" ${wl?"hidden":""}>${i>1?p:""}<div class="page">${h}</div>${i>1?x:""}</div></div>`}else if(On==="erase")n.innerHTML='<div class="tabrow"><div class="label"><b>\u62C6\u9664\u6A21\u5F0F</b><span>\u70B9\u51FB\u5EFA\u7B51\u3001\u9053\u8DEF\u6216\u7EFF\u5316\u5373\u53EF\u79FB\u9664</span></div>'+Xt("done","\u5B8C\u6210","\u9000\u51FA\u62C6\u9664","primary")+"</div>";else if(_r){let e=_r,[t,i]=Vs(e,cs),r=On==="inspect",a=On==="move",s=r?bl[e.cat]+" \xB7 "+t+"\xD7"+i:a?"\u9009\u62E9\u65B0\u4F4D\u7F6E \xB7 "+t+"\xD7"+i:us()?"\u6309\u4F4F\u62D6\u52A8\u94FA\u8DEF\uFF0C\u8DE8\u6C34\u81EA\u52A8\u67B6\u6865":"\u9009\u62E9\u7A7A\u5730 \xB7 "+t+"\xD7"+i,o=us()?"":Xt("turn",on("RotateCw",19)+"<em>\u65CB\u8F6C</em>","\u65CB\u8F6C R","action"),l=r?Xt("move",on("Move",18)+"<em>\u642C\u8FC1</em>","\u642C\u8FC1","action")+Xt("delete",on("Trash2",18)+"<em>\u62C6\u9664</em>","\u62C6\u9664","danger"):"",c=Ha&&!r&&!us()?Xt("solid",on("Check",20)+"\u653E\u7F6E","\u786E\u8BA4\u653E\u7F6E","primary"):"";n.innerHTML=`<div class="tabrow"><img src="${Z1[e.id]}" alt=""><div class="label"><b>${a?"\u642C\u8FC1 \xB7 ":""}${e.name}</b><span>${s}</span></div>${o+l+c+Lh}</div>`}else n.innerHTML=""}var zc=new Zn;Cr.add(zc);var rx=new bi(1,1).rotateX(-ts),Cv=new Kf(rx),ax=["#62fd98","#ff6750","#ffe25b"].map((n,e)=>new Tr({color:n,transparent:!0,opacity:e===2?.26:.52,depthTest:!1,depthWrite:!1})),Pv=ax.map(n=>new Kl({color:n.color,transparent:!0,depthTest:!1,depthWrite:!1})),Ro=null,em="",K1=new Map;function Rv(n){if(!K1.has(n)){let e=n.clone();e.uniforms=n.uniforms,e.depthTest=!0,e.depthFunc=Ss,e.uniforms={...n.uniforms,preview:{value:1}},e.vertexShader=e.vertexShader.replace("gl_Position=projectionMatrix*viewMatrix*p;","gl_Position=projectionMatrix*viewMatrix*p; gl_Position.z-=.085;"),e.fragmentShader=e.fragmentShader.replace("gl_FragColor=vec4(c,1.);","gl_FragColor=vec4(mix(c,vec3(.89,1.,.89),.12),1.);"),K1.set(n,e)}return K1.get(n)}function Xs(){em="",zc.clear()}function Oh(n,e){let[t,i]=Vs(Cn[n.id],n.r),r=new un(rx,ax[e]);r.position.set(n.x+(t-1)/2,.043,n.z+(i-1)/2),r.scale.set(t*.995,1,i*.995),r.renderOrder=6,zc.add(r);let a=new Jf(Cv,Pv[e]);a.position.copy(r.position),a.scale.copy(r.scale),a.renderOrder=7,zc.add(a)}function tm(n,e){let t=new ic;t.setFromCamera(new Zt(n/innerWidth*2-1,1-e/innerHeight*2),pr);let r=t.intersectObjects(Array.from(a1.values()),!1)[0]?.object.userData.p;if(!r){let a=Us(n,e);r=xa.get(yr(Math.round(a.x),Math.round(a.z)))}return r}function lm(n,e){let t=Us(n,e),[i,r]=_r?Vs(_r,cs):[1,1];return{x:Math.round(t.x-(i-1)*.5),z:Math.round(t.z-(r-1)*.5),id:_r?.id,r:cs}}function sx(n){return(_n?.road?H4(_n.p,n):[n]).map(({x:e,z:t})=>({x:e,z:t,r:0,id:_r.id}))}function Xc(n,e){if(On==="erase"){let r=tm(n,e);Xs(),r&&Oh(r,1);return}if(!["build","move"].includes(On))return;let t=lm(n,e),i=[t.x,t.z,t.id,t.r,_n?.p.x,_n?.p.z].join(".");if(i!==em)if(Xs(),em=i,us()&&On==="build")for(let r of sx(t))Oh(r,Eo(r,xa)?1:0);else{let r=Eo(t,xa,ga);Oh(t,r?1:0),(!Ro||Ro.userData.id!==_r.id)&&(Ro=qu(_r,5),Ro.userData.id=_r.id,Ro.traverse(o=>{o.isMesh&&(o.material=Rv(o.material))}));let[a,s]=Vs(_r,cs);Ro.position.set(t.x+(a-1)/2,.08,t.z+(s-1)/2),Ro.rotation.y=ts*cs,r||zc.add(Ro)}}function ox(n){Tl("inspect",Cn[n.id],n),Oh(n,2),Q3(n.id,a1.get(n),Ef)}function lx(n){n&&(On!=="erase"&&ds(),sm([],[n]),Xs(),Ef(2),sr("\u5DF2\u62C6\u9664 "+Cn[n.id].name))}function nm(n,e){let t=On==="move",i=lm(n,e),r=[],a=[];if(us()&&!t){for(let s of sx(i)){let o=Eo(s,xa);if(o){sr(o+"\uFF0C\u8BF7\u6362\u4E00\u6761\u8DEF\u7EBF");return}let l=xa.get(yr(s.x,s.z));l?.id!==s.id&&(l&&a.push(l),r.push(s))}if(!r.length){sr("\u8FD9\u91CC\u5DF2\u94FA\u597D\u9053\u8DEF");return}}else{let s=Eo(i,xa,ga);if(s){sr(s);return}let o=xa.get(yr(i.x,i.z));if(t&&o&&o!==ga&&us()){sr("\u8FD9\u91CC\u5DF2\u6709\u9053\u8DEF");return}t&&a.push(ga),r.push(i)}sm(r,a),Xs(),Ef(1),sr((t?"\u5DF2\u642C\u8FC1 ":us()?"\u5DF2\u94FA\u8BBE "+r.length+" \u683C":"\u5DF2\u5EFA\u9020 ")+_r.name),t?ds():Ha&&(Ha=null,hs())}function fx(){if(!(!_r||us()))if(cs=(cs+1)%4,On==="inspect"){let n={...ga,r:cs};if(Eo(n,xa,ga)){cs=ga.r,sr("\u65CB\u8F6C\u7A7A\u95F4\u4E0D\u8DB3\uFF0C\u8BF7\u5148\u642C\u8FC1");return}sm([n],[ga]),ox(n),Ef(1)}else hs(),Xs(),Yh&&Xc(...Yh)}var Hi=(n,e,t,i="action")=>Xt(n,(t?on(t,18):"")+e,e,i),Fa=(...n)=>'<div class="row">'+n.join("")+"</div>",Ia=(n,e)=>'<div class="stat"><span>'+n+"</span><b>"+e+"</b></div>",Ua=n=>"<p>"+n+"</p>";function Gc(n,e){Ve("#modal").innerHTML=`<div class="panel" role="dialog" aria-label="${n}"><div class="heading">${n}${Lh}</div>${e}</div>`}function Lv(){Gc("\u8F7D\u5165\u5B58\u6863",(Xh?'<p id="savedTown"></p>'+Fa(Hi("continue","\u7EE7\u7EED\u6E38\u620F","Play","primary")):Ua("\u5F53\u524D\u6D4F\u89C8\u5668\u8FD8\u6CA1\u6709\u81EA\u52A8\u5B58\u6863\u3002"))+Fa(Hi("import","\u4ECE JSON \u6587\u4EF6\u8F7D\u5165","Upload","subtle"))+(Bh()?Fa(Hi("previous","\u8F7D\u5165\u65E7\u7248\u5E03\u5C40","RotateCw","subtle")):"")),Xh&&(Ve("#savedTown").textContent=wt.name+" \xB7 \u7B2C "+wt.day+" \u5929 \xB7 "+wt.list.length+" \u4E2A\u653E\u7F6E\u9879")}function W4(){Gc("\u5C0F\u9547\u8BBE\u7F6E",z4()+Fa(Hi("help","\u64CD\u4F5C\u6307\u5357","HelpCircle","subtle"),Hi("audio",wt.sound===!1?"\u97F3\u6548\u5DF2\u5173":"\u97F3\u6548\u5DF2\u5F00",wt.sound===!1?"VolumeOff":"Volume2","subtle"))+(ka?"":Fa(Hi("clock","\u65F6\u95F4\u4E0E\u5149\u7167","Sun"),Hi("blank","\u65B0\u5EFA\u7A7A\u5730","TreePine","subtle")))+`<button class="clarity" data-act="clarity" role="switch" aria-checked="${Is}" aria-label="\u62D6\u52A8\u65F6\u4FDD\u6301\u9AD8\u6E05" aria-describedby="clarityTip">
   <span>\u62D6\u52A8\u65F6\u4FDD\u6301\u9AD8\u6E05<small id="clarityTip">\u5E73\u79FB\u3001\u7F29\u653E\u548C\u65CB\u8F6C\u65F6\u4FDD\u6301\u539F\u753B\u8D28\u3002\u82E5\u6709\u5361\u987F\uFF0C\u53EF\u5173\u95ED\u6B64\u9879\u3002</small></span>
   <span class="track" aria-hidden="true"><span>\u5F00</span><span>\u5173</span></span>
 </button><section class="crowd" role="group" aria-label="\u52A8\u6001\u884C\u4EBA">
   <b>\u52A8\u6001\u884C\u4EBA</b><small id="crowdTip">\u94FA\u4E24\u683C\u76F8\u8FDE\u7684\u9053\u8DEF\uFF0C\u884C\u4EBA\u5C31\u4F1A\u51FA\u73B0\u3002</small>
   <div>${["\u5173\u95ED","\u7A00\u758F","\u6807\u51C6","\u70ED\u95F9"].map((n,e)=>'<button aria-pressed="'+(e===Ml)+'" data-act="crowd-'+e+'">'+n+"</button>").join("")}</div>
 </section>`+(ka?"":"<hr>"+Ia("\u5C0F\u9547\u5B58\u6863",Vh?"\u5DF2\u5728\u672C\u673A\u81EA\u52A8\u4FDD\u5B58":"\u81EA\u52A8\u4FDD\u5B58\u4E0D\u53EF\u7528")+Fa(Hi("export","\u5BFC\u51FA\u5B58\u6863","Download","subtle"),Hi("import","\u5BFC\u5165\u5B58\u6863","Upload","subtle"))+(Bh()?Fa(Hi("previous","\u8F7D\u5165\u65E7\u7248\u5E03\u5C40","RotateCw","subtle")):"")+Ua("\u81EA\u52A8\u5B58\u6863\u53EA\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u4E2D\u3002\u6362\u8BBE\u5907\u6216\u6253\u5F00\u79BB\u7EBF\u7248\u524D\uFF0C\u8BF7\u5148\u5BFC\u51FA\u5B58\u6863\u3002")+Fa(Hi("offline",px?"\u6253\u5F00\u79BB\u7EBF\u7248":"\u4E0B\u8F7D\u79BB\u7EBF\u6E38\u620F","Download","primary"),location.protocol.startsWith("http")?Hi("atlas","\u4E0B\u8F7D\u65B0\u5EFA\u7B51\u56FE\u9274","BookOpen","subtle")+Hi("code","\u9879\u76EE\u6E90\u7801","Download","subtle"):"")))}function Iv(){Gc("\u64CD\u4F5C\u6307\u5357",Ia("\u79FB\u52A8\u89C6\u89D2","\u62D6\u52A8\u5730\u56FE / WASD")+Ia("\u7F29\u653E","\u6EDA\u8F6E / \u53CC\u6307\u7F29\u653E")+Ia("\u65CB\u8F6C\u89C6\u89D2","Q\u3001E / \u53F3\u952E\u62D6\u52A8")+Ia("\u5EFA\u7B51\u64CD\u4F5C","\u70B9\u51FB\u5DF2\u5EFA\u9020\u7684\u5EFA\u7B51")+Ia("\u65CB\u8F6C\u5EFA\u7B51","\u6309 R \u6216\u70B9\u51FB\u65CB\u8F6C")+Ia("\u64A4\u9500\u64CD\u4F5C","Ctrl + Z")+Ia("\u53D6\u6D88\u9009\u62E9","Esc / \u53F3\u952E")+Ua("\u5C06\u53F3\u4FA7\u5C0F\u4EBA\u62D6\u5230\u9AD8\u4EAE\u7684\u9053\u8DEF\u6216\u6865\u9762\u4E0A\uFF0C\u6216\u5148\u70B9\u5C0F\u4EBA\u518D\u70B9\u9053\u8DEF\u3002\u8FDB\u5165\u8857\u666F\u540E\u62D6\u52A8\u73AF\u987E\uFF0C\u70B9\u51FB\u8DEF\u9762\u6216\u5C0F\u5730\u56FE\u4E0A\u7684\u9053\u8DEF\u81EA\u52A8\u884C\u8D70\uFF0C\u4E5F\u53EF\u4EE5\u7528 WASD \u79FB\u52A8\uFF0C\u65B9\u5411\u952E\u5DE6\u53F3\u8F6C\u8EAB\u3002\u6309 Esc \u6216\u70B9\u5DE6\u4E0A\u89D2\u8FD4\u56DE\u3002")+Ua("\u5404\u5206\u7C7B\u5206\u522B\u8BB0\u4F4F\u4E0A\u6B21\u6D4F\u89C8\u7684\u9875\u7801\u3002\u70B9\u9875\u7801\u76F4\u63A5\u8DF3\u9875\uFF0C\u70B9\u300C\u4E0A\u65B0\u300D\u627E\u5230\u65B0\u589E\u6A21\u578B\u3002\u8BD5\u7740\u70B9\u4E00\u4E0B\u5EFA\u597D\u7684\u516B\u97F3\u76D2\u7434\u884C\uFF0C\u542C\u542C\u5B83\u7684\u56DE\u5E94\u3002")+Ua("\u70B9\u51FB\u5E95\u90E8\u5206\u7C7B\u6311\u9009\u5EFA\u7B51\u3002\u7EFF\u8272\u533A\u57DF\u53EF\u4EE5\u653E\u7F6E\uFF0C\u7EA2\u8272\u533A\u57DF\u5DF2\u88AB\u5360\u7528\u6216\u8D85\u51FA\u9646\u5730\u3002\u624B\u673A\u4E0A\u5148\u70B9\u9009\u5730\u5757\uFF0C\u518D\u70B9\u300C\u653E\u7F6E\u300D\u3002")+Ua("\u884C\u4EBA\u4F1A\u6CBF\u76F8\u8FDE\u7684\u9053\u8DEF\u548C\u6865\u9762\u6563\u6B65\u3002\u6253\u5F00\u8BBE\u7F6E\u53EF\u8C03\u8282\u4EBA\u6D41\u5BC6\u5EA6\uFF0C\u9009\u62E9\u300C\u5173\u95ED\u300D\u53EF\u9690\u85CF\u884C\u4EBA\u3002")+Ua("\u5728\u300C\u7EFF\u5316\u300D\u91CC\u70B9\u300C\u8DEF\u706F\u300D\u53EF\u67E5\u770B 8 \u79CD\u706F\u3002\u65E5\u843D\u540E\u8DEF\u706F\u4F1A\u9010\u6E10\u4EAE\u8D77\u3002\u70B9\u53F3\u4E0A\u89D2\u65F6\u949F\uFF0C\u62D6\u52A8\u300C\u8DEF\u706F\u4EAE\u5EA6\u300D\u8C03\u8282\u591C\u666F\u3002")+Ua("\u9009\u62E9\u9053\u8DEF\u540E\u6309\u4F4F\u62D6\u52A8\uFF0C\u53EF\u4EE5\u4E00\u6B21\u94FA\u597D\u591A\u683C\uFF0C\u7ECF\u8FC7\u6CB3\u6D41\u4F1A\u81EA\u52A8\u5EFA\u6865\u3002\u4FEE\u8DEF\u65F6\u53EF\u7528\u53F3\u952E\u6216\u53CC\u6307\u79FB\u52A8\u5730\u56FE\u3002")+Fa(ka?Hi("close","\u8FD4\u56DE\u4E3B\u83DC\u5355","ChevronLeft"):Hi("settings","\u8FD4\u56DE\u8BBE\u7F6E","ChevronLeft")))}function Hc(n,e){let t=document.createElement("a");t.download=e,t.href=n,document.body.append(t),t.click(),t.remove()}function J4(n,e,t){let i=URL.createObjectURL(new Blob([n],{type:e}));Hc(i,t),setTimeout(()=>URL.revokeObjectURL(i),5e3)}var Al=null;function $h(n){if(n==="imported"&&ka&&!Xh){zh(Al);return}Gc(n==="imported"?"\u5BFC\u5165\u5C0F\u9547":"\u521B\u5EFA\u7A7A\u767D\u5C0F\u9547",Ua(n==="imported"?"\u8F7D\u5165\u9009\u4E2D\u7684\u5B58\u6863\u5C06\u8986\u76D6\u73B0\u5728\u7684\u5C0F\u9547\u3002":"\u65B0\u5EFA\u7A7A\u5730\u5C06\u6E05\u7A7A\u5F53\u524D\u5E03\u5C40\u3002\u6B64\u64CD\u4F5C\u65E0\u6CD5\u64A4\u9500\u3002")+Ua("\u60F3\u4FDD\u7559\u73B0\u5728\u7684\u5C0F\u9547\uFF0C\u53EF\u4EE5\u5148\u5BFC\u51FA\u4E00\u4EFD\u5B58\u6863\u3002")+Fa(Hi("export","\u5148\u5BFC\u51FA\u5B58\u6863","Download","subtle"),Hi("confirm-"+n,"\u786E\u8BA4\u66FF\u6362","Check","danger")))}function zh(n){ka&&(ka=!1,Ve("#launch").remove(),Ve("#hud").hidden=!1),Al=null,ds(),wt=n,Dl=[],$c=[],om(),cx(),Y1(wt),am(),sr("\u5C0F\u9547\u5DF2\u51C6\u5907\u597D")}function Nc(n){if(!n||(Cf.picking&&Cf.cancel(),!["clock","exitClock","time","cycle"].includes(n.split("-")[0])&&Ve("#skybox").firstChild&&fs(),ka&&Ve("#modal").firstChild&&["new","load"].includes(n)))return;if(kh(),n!=="audio"&&Ef(),Object.hasOwn(bl,n)){if(pa===n&&["shop","erase"].includes(On)){ds();return}n==="bulldoze"?Tl("erase"):ix(n);return}let[e,t]=n.split("-");switch(e){case"close":case"done":Ve("#modal").innerHTML?(Ve("#modal").innerHTML="",Al=null):ds();break;case"pick":Fp(Ba(),Cn[t],!0),Tl("build",Cn[t]);break;case"turn":fx();break;case"prev":Nh(ma-1);break;case"next":Nh(ma+1);break;case"lamps":Oc=!Oc;try{localStorage.setItem(nx,String(Oc))}catch{}wl=!1,ma=nh(Ba(),wf()),hs();break;case"fresh":Nh(Math.floor(wf().findIndex(i=>i.fresh)/Ac(Ba())));break;case"pages":wl=!wl,hs();break;case"sheet":Nh(Number(t));break;case"move":Tl("move",_r,ga);break;case"delete":lx(ga);break;case"solid":Ha&&nm(...Ha);break;case"undo":j1();break;case"redo":j1(!0);break;case"orbit":dx(ts);break;case"origin":fm();break;case"plus":Df(.8);break;case"minus":Df(1.25);break;case"clock":Ve("#modal").innerHTML&&(Ve("#modal").innerHTML=""),Ve("#skybox").firstChild||Tl(),R4(wt,zs);break;case"exitClock":fs();break;case"time":W1(wt,Number(t)),zs();break;case"cycle":wt.light=t,_l(wt),zs();break;case"new":Xh?$h("blank"):zh(wt);break;case"load":Lv();break;case"continue":zh(wt);break;case"settings":W4();break;case"crowd":o1(Number(t)),document.querySelectorAll(".crowd button").forEach((i,r)=>i.setAttribute("aria-pressed",String(r===Ml)));try{localStorage.setItem(Z4,String(Ml))}catch{sr("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u4FDD\u5B58\u884C\u4EBA\u8BBE\u7F6E\uFF0C\u672C\u6B21\u6E38\u73A9\u4ECD\u7136\u6709\u6548")}break;case"clarity":Dp(!Is),Ve(".clarity").setAttribute("aria-checked",String(Is));try{localStorage.setItem(K4,String(Is))}catch{sr("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u4FDD\u5B58\u753B\u8D28\u8BBE\u7F6E\uFF0C\u672C\u6B21\u6E38\u73A9\u4ECD\u7136\u6709\u6548")}break;case"town":{let i={road:0,green:0,build:0};for(let r of wt.list){let a=Cn[r.id].cat;i[a==="road"||a==="green"?a:"build"]++}Gc("\u5C0F\u9547\u4FE1\u606F",Ia("\u5EFA\u7B51",Rh(i.build)+" \u680B")+Ia("\u7EFF\u5316\u4E0E\u666F\u89C2",Rh(i.green)+" \u5904")+Ia("\u9053\u8DEF",Rh(i.road)+" \u683C")+Ua("\u5C0F\u9547\u540D\u79F0")+'<input id="name" maxlength="10" aria-label="\u5C0F\u9547\u540D\u79F0">'+Fa(Hi("rename","\u4FDD\u5B58\u540D\u79F0","Check","primary"))),Ve("#name").value=wt.name,Ve("#name").select();break}case"rename":{let i=Ve("#name").value.trim();if(!i){sr("\u8BF7\u8F93\u5165\u5C0F\u9547\u540D\u79F0");return}wt.name=i,zs(),j4(),Nc("close");break}case"audio":wt.sound=wt.sound===!1,Ef(),zs(),W4();break;case"help":Iv();break;case"photo":ds(),Gh=!0,Ve("#hud").hidden=!0,Ve("#capture").hidden=!1;break;case"photoexit":Gh=!1,Ve("#hud").hidden=!1,Ve("#capture").hidden=!0;break;case"shot":Lp(),Hc(ha.toDataURL("image/png"),wt.name+"-\u7B2C"+wt.day+"\u5929.png");break;case"export":J4(JSON.stringify(wt),"application/json",wt.name+"-\u5B58\u6863.json");break;case"atlas":Hc("./gallery.html","\u6674\u6E7E\u5C0F\u9547-\u65B0\u5EFA\u7B51\u56FE\u9274.html");break;case"code":Hc("./sunbay-source.zip","\u6674\u6E7E\u5C0F\u9547-\u6E90\u7801.zip");break;case"offline":rm?J4("<!DOCTYPE html>"+rm,"text/html;charset=UTF-8","\u6674\u6E7E\u5C0F\u9547.html"):px?window.open("./offline.html","_blank","noopener"):Hc("./offline.html","\u6674\u6E7E\u5C0F\u9547.html");break;case"import":Ve("#file").click();break;case"blank":$h(e);break;case"previous":Al=Bh(),Al?$h("imported"):sr("\u627E\u4E0D\u5230\u65E7\u7248\u5B58\u6863");break;case"confirm":zh(t==="imported"?Al:{...r1(),sound:wt.sound});break}}function cx(){wt.view?(Object.assign(Wt,wt.view),Cl()):fm()}function fm(){let n=wt.list[0],e=n&&!wt.list.some(t=>Math.abs(t.x)<7&&Math.abs(t.z)<7)?n:{x:0,z:0};Object.assign(Wt,{x:e.x,z:e.z+.54,angle:.641,pitch:.69,span:innerWidth<innerHeight?Math.min(19,11.8*innerHeight/innerWidth):13.3}),Cl()}function Cl(n=!1){Wt.x=El(Wt.x,-24,24),Wt.z=El(Wt.z,-25,13),Wt.span=El(Wt.span,4,39),ju(n),Ha&&(Ha=null,hs()),On!=="inspect"&&Xs()}function Df(n,e=innerWidth/2,t=innerHeight/2,i=!1){let r=Us(e,t);Wt.span=El(Wt.span*n,4,39),ju(i);let a=Us(e,t);Wt.x+=r.x-a.x,Wt.z+=r.z-a.z,Cl(i)}function dx(n){Wt.angle+=n,Cl()}var Yh=null,Lo=new Map,Sl=null,Wh=!1;function Uv(n){if(Ve("#skybox").firstChild&&fs(),n.button>2)return;Lo.size||(Wh=!1),ha.setPointerCapture(n.pointerId);let e=n.clientX,t=n.clientY;if(Lo.set(n.pointerId,{x:e,y:t}),Lo.size>1){_n=null,Wh=!0,Sl=ux();return}let i=n.button===0&&On==="build"&&us();_n={x:e,y:t,oldX:e,oldY:t,road:i,p:lm(e,t),moved:!1,button:n.button,mode:On},i&&Xc(e,t)}function ux(){let[n,e]=Lo.values();return{d:Math.max(3,Math.hypot(n.x-e.x,n.y-e.y)),x:(n.x+e.x)/2,y:(n.y+e.y)/2}}function im(n,e,t,i){let r=Us(t,i),a=Us(n,e);Wt.x+=r.x-a.x,Wt.z+=r.z-a.z,Cl(!0)}function Fv(n){let e=n.clientX,t=n.clientY;if(Yh=[e,t],Lo.has(n.pointerId)&&Lo.set(n.pointerId,{x:e,y:t}),Lo.size>=2){let i=ux();Sl&&(Df(Sl.d/i.d,i.x,i.y,!0),im(i.x,i.y,Sl.x,Sl.y)),Sl=i;return}if(!_n){n.pointerType!=="touch"&&!Wh&&Xc(e,t);return}if(Math.hypot(e-_n.x,t-_n.y)>5&&(_n.moved=!0),_n.road){Xc(e,t);return}_n.moved&&(_n.button===2&&On!=="build"?(Wt.angle-=(e-_n.oldX)*.007,Wt.pitch=El(Wt.pitch+(t-_n.oldY)*.005,.42,1.27),Cl(!0)):im(e,t,_n.oldX,_n.oldY),_n.oldX=e,_n.oldY=t)}function Q4(n){if(Lo.delete(n.pointerId),Wh||n.type==="pointercancel"||!_n||_n.mode!==On){_n=null,Sl=null;return}let{clientX:e,clientY:t}=n;if(_n.button===2&&!_n.moved)ds();else if(_n.button===0&&!Gh){if(_n.road)nm(e,t),Xs();else if(!_n.moved)if(On==="erase")lx(tm(e,t));else if(On==="move"||On==="build")n.pointerType==="touch"&&!us()?(Ha=[e,t],Yh=Ha,Xc(e,t),hs()):nm(e,t);else{let i=tm(e,t);i?ox(i):ds()}}_n=null}function Bv(){Ve("#ui").addEventListener("click",n=>{let e=n.target.closest("button[data-act]");e?Nc(e.dataset.act):n.target===Ve("#modal")&&Nc("close")}),Ve("#file").onchange=async n=>{let e=n.target.files[0];if(e){try{Al=Fh(JSON.parse(await e.text())),$h("imported")}catch{sr("\u65E0\u6CD5\u8BFB\u53D6\u8FD9\u4EFD\u5B58\u6863\uFF0C\u8BF7\u68C0\u67E5\u6587\u4EF6")}n.target.value=""}},ha.oncontextmenu=n=>n.preventDefault(),ha.addEventListener("pointerdown",Uv),ha.addEventListener("pointermove",Fv),ha.addEventListener("pointerup",Q4),ha.addEventListener("pointercancel",Q4),ha.addEventListener("pointerleave",()=>{!_n&&!Ha&&On!=="inspect"&&Xs()}),ha.addEventListener("wheel",n=>{n.preventDefault(),Df(Math.exp(El(n.deltaY,-180,180)*.00113),n.clientX,n.clientY,!0)},{passive:!1}),window.addEventListener("resize",()=>{On==="shop"&&pa&&(ma=nh(Ba(),wf())),hs(),Cl()}),window.addEventListener("keydown",n=>{if(n.key==="Escape"){Nc(Gh?"photoexit":Ve("#skybox").firstChild?"exitClock":"close");return}if(ka||n.target.type==="range"||Cf.active||Cf.picking)return;if(Ve("#modal").innerHTML){n.key==="Enter"&&Ve("#name")&&!n.isComposing&&Nc("rename");return}let e=n.key.toLowerCase();if((n.ctrlKey||n.metaKey)&&e==="z"){n.preventDefault(),j1(n.shiftKey);return}if(!(n.ctrlKey||n.metaKey||n.altKey)&&(e==="r"&&fx(),(e==="q"||e==="e")&&dx(e==="q"?-ts:ts),(e==="+"||e==="=")&&Df(.86),e==="-"&&Df(1.17),e==="h"&&fm(),["a","d","s","w"].includes(e))){let t=innerHeight*.09;im(e==="a"?t:e==="d"?-t:0,e==="w"?t:e==="s"?-t:0,0,0)}}),window.addEventListener("pagehide",zs),document.addEventListener("visibilitychange",()=>{document.hidden&&zs(),Vc=0})}var Vc=0,q4=3.8;function hx(n){if(requestAnimationFrame(hx),ka||document.hidden||n-Vc<(sa?50:15))return;let e=Vc?Math.min(.5,(n-Vc)/1e3):0;Vc=n,q4+=e,P4(wt,e,zs),_4(q4,e),Up(e),Cf.tick(e),Lp()}function kv(){let n=document.documentElement.cloneNode(!0);for(let t of n.querySelectorAll("script"))(t.src||!t.textContent.includes("three.js authors"))&&t.remove();let e=n.querySelector("canvas");return e&&(e.removeAttribute("style"),e.removeAttribute("width"),e.removeAttribute("height")),n.outerHTML}var rm=document.currentScript?.src?null:kv(),px=!rm&&location.protocol==="file:";A4();Ve("#boot")?.remove();var Cf=F4({canvas:ha,getTown:()=>wt,getBoard:()=>xa,prepare:ds,say:sr,openRoads:()=>ix("road")});Bv();ka?(X4(),G4()):(cx(),Y1(wt),am());!1;requestAnimationFrame(hx);})();
