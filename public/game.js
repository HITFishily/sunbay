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
(()=>{var Ba="sunbay.";function f3(){let t=[];function e(n,i,r,a=0){t.push({id:n,x:i,z:r,r:a})}for(let n=-11;n<=6;n++)e("avenue",6,n),e("starlane",12,n),e("brickwalk",0,n);for(let n of[-11,3])for(let i=-11;i<=16;i++)i!==0&&i!==6&&i!==12&&e("mosaic",i,n);for(let[n,i]of["gaslamp","palacelamp","moonlamp","pearls","swan","lilylamp","seaglass","lamp"].entries()){let r=2-n*1.5;e(i,n%2?7:5,Math.round(r),n===4?1:0),e(i,n%2?11:13,Math.round(r),0),e(i,n%2?1:-1,Math.round(r),0)}for(let n of[5,7,11,13,-1,1])for(let i of[-10,-7,-4,-1,2])if(!t.some(r=>r.x===n&&r.z===i)){if(n===7&&i===-1){e("hydrangea",n,i);continue}if(n===7&&i===-4){e("gingko",n,i);continue}e(["jacaranda","redmaple","hydrangea","gingko","willow","sunflowers"][(i+10)/3],n,i)}for(let[n,i]of["icecream","toys","bakery","sweets","books","pizzeria"].entries())e(i,8,1-2*n,3),e(["florist","fruit","tea","boutique","bikes","musicshop"][n],3,1-2*n,1),e(i,14,1-2*n,3),e(["books","icecream","tea","fruit","toys","surf"][n],-3,1-2*n,1);for(let n of[1,3,8,13])e("glowbrook",n,4),e("cocopair",n,6),n!==8&&e("lavender",n,7);for(let n=0;n<6;n++)e("wisteria",2,-9+n*2,1);for(let n=0;n<6;n++)e("lavender",10,-9+n*2,1);for(let n of[5,7,11])e(n===5?"gaslamp":n===7?"palacelamp":"moonlamp",n,4),e("sunflowers",n,5);for(let n of[0,6,12])n===6&&e("willow",n+1,6),e("seaglass",n,7);return{hour:22,minute:0,light:"fixed",name:"\u661F\u5149\u82B1\u8857",list:t,sound:!1,view:{x:6,z:1,angle:.5,pitch:.7,span:8.2}}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var F3=0,ip=1,B3=2;var rp=1,H3=2,Ls=3,ho=0,Br=1,Is=2,_o=0,kl=1,dd=2,ap=3,sp=4,N3=5,zo=100,V3=101,O3=102,$3=103,z3=104,X3=200,G3=201,Y3=202,W3=203,Bu=204,Hu=205,J3=206,Q3=207,q3=208,Z3=209,j3=210,K3=211,e4=212,t4=213,n4=214,l0=0,Qf=1,f0=2,po=3,c0=4,d0=5,u0=6,h0=7,op=0,i4=1,r4=2,Mo=0,a4=1,s4=2,o4=3,l4=4,f4=5,c4=6,d4=7;var lp=300,zl=301,Xl=302,p0=303,m0=304,ud=306,Xo=1e3,$o=1001,Nu=1002,ea=1003,u4=1004;var hd=1005;var Zi=1006,x0=1007;var Us=1008;var ks=1009,fp=1010,cp=1011,qf=1012,b0=1013,Fs=1014,us=1015,Zf=1016,_0=1017,M0=1018,Gl=1020,dp=35902,up=1021,hp=1022,na=1023,pp=1024,mp=1025,Ul=1026,Fl=1027,jf=1028,g0=1029,xp=1030,y0=1031;var v0=1033,pd=33776,md=33777,xd=33778,bd=33779,S0=35840,T0=35841,A0=35842,w0=35843,D0=36196,E0=37492,C0=37496,P0=37808,R0=37809,L0=37810,I0=37811,U0=37812,k0=37813,F0=37814,B0=37815,H0=37816,N0=37817,V0=37818,O0=37819,$0=37820,z0=37821,_d=36492,X0=36494,G0=36495,bp=36283,Y0=36284,W0=36285,J0=36286;var Yc=2300,Vu=2301,Fu=2302,q1=2400,Z1=2401,j1=2402;var h4=3200,p4=3201;var m4=0,x4=1,go="",ya="srgb",Bl="srgb-linear",Wc="linear",kn="srgb";var Il=7680;var K1=519,b4=512,_4=513,M4=514,Md=515,g4=516,y4=517,v4=518,S4=519,ep=35044,Q0=35048;var _p="300 es",Cs=2e3,Jc=2001;var mo=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(n);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},_r=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],c3=1234567,Of=Math.PI/180,zf=180/Math.PI;function Kf(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_r[t&255]+_r[t>>8&255]+_r[t>>16&255]+_r[t>>24&255]+"-"+_r[e&255]+_r[e>>8&255]+"-"+_r[e>>16&15|64]+_r[e>>24&255]+"-"+_r[n&63|128]+_r[n>>8&255]+"-"+_r[n>>16&255]+_r[n>>24&255]+_r[i&255]+_r[i>>8&255]+_r[i>>16&255]+_r[i>>24&255]).toLowerCase()}function ln(t,e,n){return Math.max(e,Math.min(n,t))}function Mp(t,e){return(t%e+e)%e}function R6(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)}function L6(t,e,n){return t!==e?(n-t)/(e-t):0}function Gc(t,e,n){return(1-n)*t+n*e}function I6(t,e,n,i){return Gc(t,e,1-Math.exp(-n*i))}function U6(t,e=1){return e-Math.abs(Mp(t,e*2)-e)}function k6(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function F6(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function B6(t,e){return t+Math.floor(Math.random()*(e-t+1))}function H6(t,e){return t+Math.random()*(e-t)}function N6(t){return t*(.5-Math.random())}function V6(t){t!==void 0&&(c3=t);let e=c3+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function O6(t){return t*Of}function $6(t){return t*zf}function z6(t){return(t&t-1)===0&&t!==0}function X6(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function G6(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Y6(t,e,n,i,r){let a=Math.cos,s=Math.sin,o=a(n/2),l=s(n/2),f=a((e+i)/2),u=s((e+i)/2),h=a((e-i)/2),p=s((e-i)/2),m=a((i-e)/2),_=s((i-e)/2);switch(r){case"XYX":t.set(o*u,l*h,l*p,o*f);break;case"YZY":t.set(l*p,o*u,l*h,o*f);break;case"ZXZ":t.set(l*h,l*p,o*u,o*f);break;case"XZX":t.set(o*u,l*_,l*m,o*f);break;case"YXY":t.set(l*m,o*u,l*_,o*f);break;case"ZYZ":t.set(l*_,l*m,o*u,o*f);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Vf(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Ur(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var gp={DEG2RAD:Of,RAD2DEG:zf,generateUUID:Kf,clamp:ln,euclideanModulo:Mp,mapLinear:R6,inverseLerp:L6,lerp:Gc,damp:I6,pingpong:U6,smoothstep:k6,smootherstep:F6,randInt:B6,randFloat:H6,randFloatSpread:N6,seededRandom:V6,degToRad:O6,radToDeg:$6,isPowerOfTwo:z6,ceilPowerOfTwo:X6,floorPowerOfTwo:G6,setQuaternionFromProperEuler:Y6,normalize:Ur,denormalize:Vf},cn=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=ln(this.x,e.x,n.x),this.y=ln(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=ln(this.x,e,n),this.y=ln(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ln(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(ln(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),r=Math.sin(n),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Lt=class t{constructor(e,n,i,r,a,s,o,l,f){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,a,s,o,l,f)}set(e,n,i,r,a,s,o,l,f){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=n,u[4]=a,u[5]=l,u[6]=i,u[7]=s,u[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,a=this.elements,s=i[0],o=i[3],l=i[6],f=i[1],u=i[4],h=i[7],p=i[2],m=i[5],_=i[8],M=r[0],b=r[3],x=r[6],v=r[1],E=r[4],A=r[7],F=r[2],R=r[5],U=r[8];return a[0]=s*M+o*v+l*F,a[3]=s*b+o*E+l*R,a[6]=s*x+o*A+l*U,a[1]=f*M+u*v+h*F,a[4]=f*b+u*E+h*R,a[7]=f*x+u*A+h*U,a[2]=p*M+m*v+_*F,a[5]=p*b+m*E+_*R,a[8]=p*x+m*A+_*U,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],f=e[7],u=e[8];return n*s*u-n*o*f-i*a*u+i*o*l+r*a*f-r*s*l}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],f=e[7],u=e[8],h=u*s-o*f,p=o*l-u*a,m=f*a-s*l,_=n*h+i*p+r*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return e[0]=h*M,e[1]=(r*f-u*i)*M,e[2]=(o*i-r*s)*M,e[3]=p*M,e[4]=(u*n-r*l)*M,e[5]=(r*a-o*n)*M,e[6]=m*M,e[7]=(i*l-f*n)*M,e[8]=(s*n-i*a)*M,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,a,s,o){let l=Math.cos(a),f=Math.sin(a);return this.set(i*l,i*f,-i*(l*s+f*o)+s+e,-r*f,r*l,-r*(-f*s+l*o)+o+n,0,0,1),this}scale(e,n){return this.premultiply(E1.makeScale(e,n)),this}rotate(e){return this.premultiply(E1.makeRotation(-e)),this}translate(e,n){return this.premultiply(E1.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},E1=new Lt;function yp(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Qc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function T4(){let t=Qc("canvas");return t.style.display="block",t}var d3={};function qo(t){t in d3||(d3[t]=!0,console.warn(t))}function A4(t,e,n){return new Promise(function(i,r){function a(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}function w4(t){let e=t.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function D4(t){let e=t.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var u3=new Lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),h3=new Lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function W6(){let t={enabled:!0,workingColorSpace:Bl,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===kn&&(r.r=uo(r.r),r.g=uo(r.g),r.b=uo(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===kn&&(r.r=$f(r.r),r.g=$f(r.g),r.b=$f(r.b))),r},fromWorkingColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},toWorkingColorSpace:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===go?Wc:this.spaces[r].transfer},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Bl]:{primaries:e,whitePoint:i,transfer:Wc,toXYZ:u3,fromXYZ:h3,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ya},outputColorSpaceConfig:{drawingBufferColorSpace:ya}},[ya]:{primaries:e,whitePoint:i,transfer:kn,toXYZ:u3,fromXYZ:h3,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ya}}}),t}var bn=W6();function uo(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function $f(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Df,Ou=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Df===void 0&&(Df=Qc("canvas")),Df.width=e.width,Df.height=e.height;let i=Df.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Df}return n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=Qc("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=uo(a[s]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(uo(n[i]/255)*255):n[i]=uo(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},J6=0,Xf=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:J6++}),this.uuid=Kf(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(C1(r[s].image)):a.push(C1(r[s]))}else a=C1(r);i.url=a}return n||(e.images[this.uuid]=i),i}};function C1(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Ou.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Q6=0,kr=class t extends mo{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=$o,r=$o,a=Zi,s=Us,o=na,l=ks,f=t.DEFAULT_ANISOTROPY,u=go){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Q6++}),this.uuid=Kf(),this.name="",this.source=new Xf(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=o,this.internalFormat=null,this.type=l,this.offset=new cn(0,0),this.repeat=new cn(1,1),this.center=new cn(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xo:e.x=e.x-Math.floor(e.x);break;case $o:e.x=e.x<0?0:1;break;case Nu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xo:e.y=e.y-Math.floor(e.y);break;case $o:e.y=e.y<0?0:1;break;case Nu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kr.DEFAULT_IMAGE=null;kr.DEFAULT_MAPPING=lp;kr.DEFAULT_ANISOTROPY=1;var Ii=class t{constructor(e=0,n=0,i=0,r=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*n+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*n+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*n+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,a,l=e.elements,f=l[0],u=l[4],h=l[8],p=l[1],m=l[5],_=l[9],M=l[2],b=l[6],x=l[10];if(Math.abs(u-p)<.01&&Math.abs(h-M)<.01&&Math.abs(_-b)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+M)<.1&&Math.abs(_+b)<.1&&Math.abs(f+m+x-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let E=(f+1)/2,A=(m+1)/2,F=(x+1)/2,R=(u+p)/4,U=(h+M)/4,V=(_+b)/4;return E>A&&E>F?E<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(E),r=R/i,a=U/i):A>F?A<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(A),i=R/r,a=V/r):F<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(F),i=U/a,r=V/a),this.set(i,r,a,n),this}let v=Math.sqrt((b-_)*(b-_)+(h-M)*(h-M)+(p-u)*(p-u));return Math.abs(v)<.001&&(v=1),this.x=(b-_)/v,this.y=(h-M)/v,this.z=(p-u)/v,this.w=Math.acos((f+m+x-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=ln(this.x,e.x,n.x),this.y=ln(this.y,e.y,n.y),this.z=ln(this.z,e.z,n.z),this.w=ln(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=ln(this.x,e,n),this.y=ln(this.y,e,n),this.z=ln(this.z,e,n),this.w=ln(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ln(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$u=class extends mo{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new Ii(0,0,e,n),this.scissorTest=!1,this.viewport=new Ii(0,0,e,n);let r={width:e,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let a=new kr(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let r=Object.assign({},e.textures[n].image);this.textures[n].source=new Xf(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Na=class extends $u{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},qc=class extends kr{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=ea,this.minFilter=ea,this.wrapR=$o,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var zu=class extends kr{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=ea,this.minFilter=ea,this.wrapR=$o,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xo=class{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,a,s,o){let l=i[r+0],f=i[r+1],u=i[r+2],h=i[r+3],p=a[s+0],m=a[s+1],_=a[s+2],M=a[s+3];if(o===0){e[n+0]=l,e[n+1]=f,e[n+2]=u,e[n+3]=h;return}if(o===1){e[n+0]=p,e[n+1]=m,e[n+2]=_,e[n+3]=M;return}if(h!==M||l!==p||f!==m||u!==_){let b=1-o,x=l*p+f*m+u*_+h*M,v=x>=0?1:-1,E=1-x*x;if(E>Number.EPSILON){let F=Math.sqrt(E),R=Math.atan2(F,x*v);b=Math.sin(b*R)/F,o=Math.sin(o*R)/F}let A=o*v;if(l=l*b+p*A,f=f*b+m*A,u=u*b+_*A,h=h*b+M*A,b===1-o){let F=1/Math.sqrt(l*l+f*f+u*u+h*h);l*=F,f*=F,u*=F,h*=F}}e[n]=l,e[n+1]=f,e[n+2]=u,e[n+3]=h}static multiplyQuaternionsFlat(e,n,i,r,a,s){let o=i[r],l=i[r+1],f=i[r+2],u=i[r+3],h=a[s],p=a[s+1],m=a[s+2],_=a[s+3];return e[n]=o*_+u*h+l*m-f*p,e[n+1]=l*_+u*p+f*h-o*m,e[n+2]=f*_+u*m+o*p-l*h,e[n+3]=u*_-o*h-l*p-f*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,f=o(i/2),u=o(r/2),h=o(a/2),p=l(i/2),m=l(r/2),_=l(a/2);switch(s){case"XYZ":this._x=p*u*h+f*m*_,this._y=f*m*h-p*u*_,this._z=f*u*_+p*m*h,this._w=f*u*h-p*m*_;break;case"YXZ":this._x=p*u*h+f*m*_,this._y=f*m*h-p*u*_,this._z=f*u*_-p*m*h,this._w=f*u*h+p*m*_;break;case"ZXY":this._x=p*u*h-f*m*_,this._y=f*m*h+p*u*_,this._z=f*u*_+p*m*h,this._w=f*u*h-p*m*_;break;case"ZYX":this._x=p*u*h-f*m*_,this._y=f*m*h+p*u*_,this._z=f*u*_-p*m*h,this._w=f*u*h+p*m*_;break;case"YZX":this._x=p*u*h+f*m*_,this._y=f*m*h+p*u*_,this._z=f*u*_-p*m*h,this._w=f*u*h-p*m*_;break;case"XZY":this._x=p*u*h-f*m*_,this._y=f*m*h-p*u*_,this._z=f*u*_+p*m*h,this._w=f*u*h+p*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],r=n[4],a=n[8],s=n[1],o=n[5],l=n[9],f=n[2],u=n[6],h=n[10],p=i+o+h;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(u-l)*m,this._y=(a-f)*m,this._z=(s-r)*m}else if(i>o&&i>h){let m=2*Math.sqrt(1+i-o-h);this._w=(u-l)/m,this._x=.25*m,this._y=(r+s)/m,this._z=(a+f)/m}else if(o>h){let m=2*Math.sqrt(1+o-i-h);this._w=(a-f)/m,this._x=(r+s)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+h-i-o);this._w=(s-r)/m,this._x=(a+f)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ln(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,r=e._y,a=e._z,s=e._w,o=n._x,l=n._y,f=n._z,u=n._w;return this._x=i*u+s*o+r*f-a*l,this._y=r*u+s*l+a*o-i*f,this._z=a*u+s*f+i*l-r*o,this._w=s*u-i*o-r*l-a*f,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+i*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-n;return this._w=m*s+n*this._w,this._x=m*i+n*this._x,this._y=m*r+n*this._y,this._z=m*a+n*this._z,this.normalize(),this}let f=Math.sqrt(l),u=Math.atan2(f,o),h=Math.sin((1-n)*u)/f,p=Math.sin(n*u)/f;return this._w=s*h+this._w*p,this._x=i*h+this._x*p,this._y=r*h+this._y*p,this._z=a*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(n),a*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},te=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(p3.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(p3.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*n+a[3]*i+a[6]*r,this.y=a[1]*n+a[4]*i+a[7]*r,this.z=a[2]*n+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*n+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*n+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*n+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*n+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let n=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,f=2*(s*r-o*i),u=2*(o*n-a*r),h=2*(a*i-s*n);return this.x=n+l*f+s*h-o*u,this.y=i+l*u+o*f-a*h,this.z=r+l*h+a*u-s*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r,this.y=a[1]*n+a[5]*i+a[9]*r,this.z=a[2]*n+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=ln(this.x,e.x,n.x),this.y=ln(this.y,e.y,n.y),this.z=ln(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=ln(this.x,e,n),this.y=ln(this.y,e,n),this.z=ln(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ln(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,r=e.y,a=e.z,s=n.x,o=n.y,l=n.z;return this.x=r*l-a*o,this.y=a*s-i*l,this.z=i*o-r*s,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return P1.copy(this).projectOnVector(e),this.sub(P1)}reflect(e){return this.sub(P1.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(ln(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},P1=new te,p3=new xo,va=class{constructor(e=new te(1/0,1/0,1/0),n=new te(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(fs.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(fs.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=fs.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(n===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,fs):fs.fromBufferAttribute(a,s),fs.applyMatrix4(e.matrixWorld),this.expandByPoint(fs);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),uu.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),uu.copy(i.boundingBox)),uu.applyMatrix4(e.matrixWorld),this.union(uu)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fs),fs.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hc),hu.subVectors(this.max,Hc),Ef.subVectors(e.a,Hc),Cf.subVectors(e.b,Hc),Pf.subVectors(e.c,Hc),Fo.subVectors(Cf,Ef),Bo.subVectors(Pf,Cf),Cl.subVectors(Ef,Pf);let n=[0,-Fo.z,Fo.y,0,-Bo.z,Bo.y,0,-Cl.z,Cl.y,Fo.z,0,-Fo.x,Bo.z,0,-Bo.x,Cl.z,0,-Cl.x,-Fo.y,Fo.x,0,-Bo.y,Bo.x,0,-Cl.y,Cl.x,0];return!R1(n,Ef,Cf,Pf,hu)||(n=[1,0,0,0,1,0,0,0,1],!R1(n,Ef,Cf,Pf,hu))?!1:(pu.crossVectors(Fo,Bo),n=[pu.x,pu.y,pu.z],R1(n,Ef,Cf,Pf,hu))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ao[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ao[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ao[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ao[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ao[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ao[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ao[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ao[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ao),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ao=[new te,new te,new te,new te,new te,new te,new te,new te],fs=new te,uu=new va,Ef=new te,Cf=new te,Pf=new te,Fo=new te,Bo=new te,Cl=new te,Hc=new te,hu=new te,pu=new te,Pl=new te;function R1(t,e,n,i,r){for(let a=0,s=t.length-3;a<=s;a+=3){Pl.fromArray(t,a);let o=r.x*Math.abs(Pl.x)+r.y*Math.abs(Pl.y)+r.z*Math.abs(Pl.z),l=e.dot(Pl),f=n.dot(Pl),u=i.dot(Pl);if(Math.max(-Math.max(l,f,u),Math.min(l,f,u))>o)return!1}return!0}var q6=new va,Nc=new te,L1=new te,bo=class{constructor(e=new te,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):q6.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Nc.subVectors(e,this.center);let n=Nc.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Nc,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(L1.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Nc.copy(e.center).add(L1)),this.expandByPoint(Nc.copy(e.center).sub(L1))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},so=new te,I1=new te,mu=new te,Ho=new te,U1=new te,xu=new te,k1=new te,Gf=class{constructor(e=new te,n=new te(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,so)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=so.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(so.copy(this.origin).addScaledVector(this.direction,n),so.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){I1.copy(e).add(n).multiplyScalar(.5),mu.copy(n).sub(e).normalize(),Ho.copy(this.origin).sub(I1);let a=e.distanceTo(n)*.5,s=-this.direction.dot(mu),o=Ho.dot(this.direction),l=-Ho.dot(mu),f=Ho.lengthSq(),u=Math.abs(1-s*s),h,p,m,_;if(u>0)if(h=s*l-o,p=s*o-l,_=a*u,h>=0)if(p>=-_)if(p<=_){let M=1/u;h*=M,p*=M,m=h*(h+s*p+2*o)+p*(s*h+p+2*l)+f}else p=a,h=Math.max(0,-(s*p+o)),m=-h*h+p*(p+2*l)+f;else p=-a,h=Math.max(0,-(s*p+o)),m=-h*h+p*(p+2*l)+f;else p<=-_?(h=Math.max(0,-(-s*a+o)),p=h>0?-a:Math.min(Math.max(-a,-l),a),m=-h*h+p*(p+2*l)+f):p<=_?(h=0,p=Math.min(Math.max(-a,-l),a),m=p*(p+2*l)+f):(h=Math.max(0,-(s*a+o)),p=h>0?a:Math.min(Math.max(-a,-l),a),m=-h*h+p*(p+2*l)+f);else p=s>0?-a:a,h=Math.max(0,-(s*p+o)),m=-h*h+p*(p+2*l)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(I1).addScaledVector(mu,p),m}intersectSphere(e,n){so.subVectors(e.center,this.origin);let i=so.dot(this.direction),r=so.dot(so)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,a,s,o,l,f=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return f>=0?(i=(e.min.x-p.x)*f,r=(e.max.x-p.x)*f):(i=(e.max.x-p.x)*f,r=(e.min.x-p.x)*f),u>=0?(a=(e.min.y-p.y)*u,s=(e.max.y-p.y)*u):(a=(e.max.y-p.y)*u,s=(e.min.y-p.y)*u),i>s||a>r||((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),h>=0?(o=(e.min.z-p.z)*h,l=(e.max.z-p.z)*h):(o=(e.max.z-p.z)*h,l=(e.min.z-p.z)*h),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,so)!==null}intersectTriangle(e,n,i,r,a){U1.subVectors(n,e),xu.subVectors(i,e),k1.crossVectors(U1,xu);let s=this.direction.dot(k1),o;if(s>0){if(r)return null;o=1}else if(s<0)o=-1,s=-s;else return null;Ho.subVectors(this.origin,e);let l=o*this.direction.dot(xu.crossVectors(Ho,xu));if(l<0)return null;let f=o*this.direction.dot(U1.cross(Ho));if(f<0||l+f>s)return null;let u=-o*Ho.dot(k1);return u<0?null:this.at(u/s,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Sn=class t{constructor(e,n,i,r,a,s,o,l,f,u,h,p,m,_,M,b){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,a,s,o,l,f,u,h,p,m,_,M,b)}set(e,n,i,r,a,s,o,l,f,u,h,p,m,_,M,b){let x=this.elements;return x[0]=e,x[4]=n,x[8]=i,x[12]=r,x[1]=a,x[5]=s,x[9]=o,x[13]=l,x[2]=f,x[6]=u,x[10]=h,x[14]=p,x[3]=m,x[7]=_,x[11]=M,x[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,r=1/Rf.setFromMatrixColumn(e,0).length(),a=1/Rf.setFromMatrixColumn(e,1).length(),s=1/Rf.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*a,n[5]=i[5]*a,n[6]=i[6]*a,n[7]=0,n[8]=i[8]*s,n[9]=i[9]*s,n[10]=i[10]*s,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(r),f=Math.sin(r),u=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){let p=s*u,m=s*h,_=o*u,M=o*h;n[0]=l*u,n[4]=-l*h,n[8]=f,n[1]=m+_*f,n[5]=p-M*f,n[9]=-o*l,n[2]=M-p*f,n[6]=_+m*f,n[10]=s*l}else if(e.order==="YXZ"){let p=l*u,m=l*h,_=f*u,M=f*h;n[0]=p+M*o,n[4]=_*o-m,n[8]=s*f,n[1]=s*h,n[5]=s*u,n[9]=-o,n[2]=m*o-_,n[6]=M+p*o,n[10]=s*l}else if(e.order==="ZXY"){let p=l*u,m=l*h,_=f*u,M=f*h;n[0]=p-M*o,n[4]=-s*h,n[8]=_+m*o,n[1]=m+_*o,n[5]=s*u,n[9]=M-p*o,n[2]=-s*f,n[6]=o,n[10]=s*l}else if(e.order==="ZYX"){let p=s*u,m=s*h,_=o*u,M=o*h;n[0]=l*u,n[4]=_*f-m,n[8]=p*f+M,n[1]=l*h,n[5]=M*f+p,n[9]=m*f-_,n[2]=-f,n[6]=o*l,n[10]=s*l}else if(e.order==="YZX"){let p=s*l,m=s*f,_=o*l,M=o*f;n[0]=l*u,n[4]=M-p*h,n[8]=_*h+m,n[1]=h,n[5]=s*u,n[9]=-o*u,n[2]=-f*u,n[6]=m*h+_,n[10]=p-M*h}else if(e.order==="XZY"){let p=s*l,m=s*f,_=o*l,M=o*f;n[0]=l*u,n[4]=-h,n[8]=f*u,n[1]=p*h+M,n[5]=s*u,n[9]=m*h-_,n[2]=_*h-m,n[6]=o*u,n[10]=M*h+p}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Z6,e,j6)}lookAt(e,n,i){let r=this.elements;return Ma.subVectors(e,n),Ma.lengthSq()===0&&(Ma.z=1),Ma.normalize(),No.crossVectors(i,Ma),No.lengthSq()===0&&(Math.abs(i.z)===1?Ma.x+=1e-4:Ma.z+=1e-4,Ma.normalize(),No.crossVectors(i,Ma)),No.normalize(),bu.crossVectors(Ma,No),r[0]=No.x,r[4]=bu.x,r[8]=Ma.x,r[1]=No.y,r[5]=bu.y,r[9]=Ma.y,r[2]=No.z,r[6]=bu.z,r[10]=Ma.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,a=this.elements,s=i[0],o=i[4],l=i[8],f=i[12],u=i[1],h=i[5],p=i[9],m=i[13],_=i[2],M=i[6],b=i[10],x=i[14],v=i[3],E=i[7],A=i[11],F=i[15],R=r[0],U=r[4],V=r[8],T=r[12],c=r[1],g=r[5],S=r[9],y=r[13],I=r[2],O=r[6],X=r[10],Z=r[14],J=r[3],me=r[7],Ee=r[11],we=r[15];return a[0]=s*R+o*c+l*I+f*J,a[4]=s*U+o*g+l*O+f*me,a[8]=s*V+o*S+l*X+f*Ee,a[12]=s*T+o*y+l*Z+f*we,a[1]=u*R+h*c+p*I+m*J,a[5]=u*U+h*g+p*O+m*me,a[9]=u*V+h*S+p*X+m*Ee,a[13]=u*T+h*y+p*Z+m*we,a[2]=_*R+M*c+b*I+x*J,a[6]=_*U+M*g+b*O+x*me,a[10]=_*V+M*S+b*X+x*Ee,a[14]=_*T+M*y+b*Z+x*we,a[3]=v*R+E*c+A*I+F*J,a[7]=v*U+E*g+A*O+F*me,a[11]=v*V+E*S+A*X+F*Ee,a[15]=v*T+E*y+A*Z+F*we,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],f=e[13],u=e[2],h=e[6],p=e[10],m=e[14],_=e[3],M=e[7],b=e[11],x=e[15];return _*(+a*l*h-r*f*h-a*o*p+i*f*p+r*o*m-i*l*m)+M*(+n*l*m-n*f*p+a*s*p-r*s*m+r*f*u-a*l*u)+b*(+n*f*h-n*o*m-a*s*h+i*s*m+a*o*u-i*f*u)+x*(-r*o*u-n*l*h+n*o*p+r*s*h-i*s*p+i*l*u)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],f=e[7],u=e[8],h=e[9],p=e[10],m=e[11],_=e[12],M=e[13],b=e[14],x=e[15],v=h*b*f-M*p*f+M*l*m-o*b*m-h*l*x+o*p*x,E=_*p*f-u*b*f-_*l*m+s*b*m+u*l*x-s*p*x,A=u*M*f-_*h*f+_*o*m-s*M*m-u*o*x+s*h*x,F=_*h*l-u*M*l-_*o*p+s*M*p+u*o*b-s*h*b,R=n*v+i*E+r*A+a*F;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/R;return e[0]=v*U,e[1]=(M*p*a-h*b*a-M*r*m+i*b*m+h*r*x-i*p*x)*U,e[2]=(o*b*a-M*l*a+M*r*f-i*b*f-o*r*x+i*l*x)*U,e[3]=(h*l*a-o*p*a-h*r*f+i*p*f+o*r*m-i*l*m)*U,e[4]=E*U,e[5]=(u*b*a-_*p*a+_*r*m-n*b*m-u*r*x+n*p*x)*U,e[6]=(_*l*a-s*b*a-_*r*f+n*b*f+s*r*x-n*l*x)*U,e[7]=(s*p*a-u*l*a+u*r*f-n*p*f-s*r*m+n*l*m)*U,e[8]=A*U,e[9]=(_*h*a-u*M*a-_*i*m+n*M*m+u*i*x-n*h*x)*U,e[10]=(s*M*a-_*o*a+_*i*f-n*M*f-s*i*x+n*o*x)*U,e[11]=(u*o*a-s*h*a-u*i*f+n*h*f+s*i*m-n*o*m)*U,e[12]=F*U,e[13]=(u*M*r-_*h*r+_*i*p-n*M*p-u*i*b+n*h*b)*U,e[14]=(_*o*r-s*M*r-_*i*l+n*M*l+s*i*b-n*o*b)*U,e[15]=(s*h*r-u*o*r+u*i*l-n*h*l-s*i*p+n*o*p)*U,this}scale(e){let n=this.elements,i=e.x,r=e.y,a=e.z;return n[0]*=i,n[4]*=r,n[8]*=a,n[1]*=i,n[5]*=r,n[9]*=a,n[2]*=i,n[6]*=r,n[10]*=a,n[3]*=i,n[7]*=r,n[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),r=Math.sin(n),a=1-i,s=e.x,o=e.y,l=e.z,f=a*s,u=a*o;return this.set(f*s+i,f*o-r*l,f*l+r*o,0,f*o+r*l,u*o+i,u*l-r*s,0,f*l-r*o,u*l+r*s,a*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){let r=this.elements,a=n._x,s=n._y,o=n._z,l=n._w,f=a+a,u=s+s,h=o+o,p=a*f,m=a*u,_=a*h,M=s*u,b=s*h,x=o*h,v=l*f,E=l*u,A=l*h,F=i.x,R=i.y,U=i.z;return r[0]=(1-(M+x))*F,r[1]=(m+A)*F,r[2]=(_-E)*F,r[3]=0,r[4]=(m-A)*R,r[5]=(1-(p+x))*R,r[6]=(b+v)*R,r[7]=0,r[8]=(_+E)*U,r[9]=(b-v)*U,r[10]=(1-(p+M))*U,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){let r=this.elements,a=Rf.set(r[0],r[1],r[2]).length(),s=Rf.set(r[4],r[5],r[6]).length(),o=Rf.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],cs.copy(this);let f=1/a,u=1/s,h=1/o;return cs.elements[0]*=f,cs.elements[1]*=f,cs.elements[2]*=f,cs.elements[4]*=u,cs.elements[5]*=u,cs.elements[6]*=u,cs.elements[8]*=h,cs.elements[9]*=h,cs.elements[10]*=h,n.setFromRotationMatrix(cs),i.x=a,i.y=s,i.z=o,this}makePerspective(e,n,i,r,a,s,o=Cs){let l=this.elements,f=2*a/(n-e),u=2*a/(i-r),h=(n+e)/(n-e),p=(i+r)/(i-r),m,_;if(o===Cs)m=-(s+a)/(s-a),_=-2*s*a/(s-a);else if(o===Jc)m=-s/(s-a),_=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,r,a,s,o=Cs){let l=this.elements,f=1/(n-e),u=1/(i-r),h=1/(s-a),p=(n+e)*f,m=(i+r)*u,_,M;if(o===Cs)_=(s+a)*h,M=-2*h;else if(o===Jc)_=a*h,M=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*f,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=M,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},Rf=new te,cs=new Sn,Z6=new te(0,0,0),j6=new te(1,1,1),No=new te,bu=new te,Ma=new te,m3=new Sn,x3=new xo,Ps=class t{constructor(e=0,n=0,i=0,r=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],f=r[5],u=r[9],h=r[2],p=r[6],m=r[10];switch(n){case"XYZ":this._y=Math.asin(ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(p,f),this._z=0);break;case"YXZ":this._x=Math.asin(-ln(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,f)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(ln(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-s,f)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ln(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,f));break;case"YZX":this._z=Math.asin(ln(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,f),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ln(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(p,f),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return m3.makeRotationFromQuaternion(e),this.setFromRotationMatrix(m3,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return x3.setFromEuler(this),this.setFromQuaternion(x3,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ps.DEFAULT_ORDER="XYZ";var Yf=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},K6=0,b3=new te,Lf=new xo,oo=new Sn,_u=new te,Vc=new te,eb=new te,tb=new xo,_3=new te(1,0,0),M3=new te(0,1,0),g3=new te(0,0,1),y3={type:"added"},nb={type:"removed"},If={type:"childadded",child:null},F1={type:"childremoved",child:null},Fr=class t extends mo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:K6++}),this.uuid=Kf(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new te,n=new Ps,i=new xo,r=new te(1,1,1);function a(){i.setFromEuler(n,!1)}function s(){n.setFromQuaternion(i,void 0,!1)}n._onChange(a),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Sn},normalMatrix:{value:new Lt}}),this.matrix=new Sn,this.matrixWorld=new Sn,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Lf.setFromAxisAngle(e,n),this.quaternion.multiply(Lf),this}rotateOnWorldAxis(e,n){return Lf.setFromAxisAngle(e,n),this.quaternion.premultiply(Lf),this}rotateX(e){return this.rotateOnAxis(_3,e)}rotateY(e){return this.rotateOnAxis(M3,e)}rotateZ(e){return this.rotateOnAxis(g3,e)}translateOnAxis(e,n){return b3.copy(e).applyQuaternion(this.quaternion),this.position.add(b3.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(_3,e)}translateY(e){return this.translateOnAxis(M3,e)}translateZ(e){return this.translateOnAxis(g3,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oo.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?_u.copy(e):_u.set(e,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Vc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oo.lookAt(Vc,_u,this.up):oo.lookAt(_u,Vc,this.up),this.quaternion.setFromRotationMatrix(oo),r&&(oo.extractRotation(r.matrixWorld),Lf.setFromRotationMatrix(oo),this.quaternion.premultiply(Lf.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(y3),If.child=e,this.dispatchEvent(If),If.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(nb),F1.child=e,this.dispatchEvent(F1),F1.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oo.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oo.multiply(e.parent.matrixWorld)),e.applyMatrix4(oo),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(y3),If.child=e,this.dispatchEvent(If),If.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,n);if(s!==void 0)return s}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vc,e,eb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vc,tb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let f=0,u=l.length;f<u;f++){let h=l[f];a(e.shapes,h)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,f=this.material.length;l<f;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(n){let o=s(e.geometries),l=s(e.materials),f=s(e.textures),u=s(e.images),h=s(e.shapes),p=s(e.skeletons),m=s(e.animations),_=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),f.length>0&&(i.textures=f),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),p.length>0&&(i.skeletons=p),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=r,i;function s(o){let l=[];for(let f in o){let u=o[f];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Fr.DEFAULT_UP=new te(0,1,0);Fr.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ds=new te,lo=new te,B1=new te,fo=new te,Uf=new te,kf=new te,v3=new te,H1=new te,N1=new te,V1=new te,O1=new Ii,$1=new Ii,z1=new Ii,co=class t{constructor(e=new te,n=new te,i=new te){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),ds.subVectors(e,n),r.cross(ds);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,n,i,r,a){ds.subVectors(r,n),lo.subVectors(i,n),B1.subVectors(e,n);let s=ds.dot(ds),o=ds.dot(lo),l=ds.dot(B1),f=lo.dot(lo),u=lo.dot(B1),h=s*f-o*o;if(h===0)return a.set(0,0,0),null;let p=1/h,m=(f*l-o*u)*p,_=(s*u-o*l)*p;return a.set(1-m-_,_,m)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,fo)===null?!1:fo.x>=0&&fo.y>=0&&fo.x+fo.y<=1}static getInterpolation(e,n,i,r,a,s,o,l){return this.getBarycoord(e,n,i,r,fo)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,fo.x),l.addScaledVector(s,fo.y),l.addScaledVector(o,fo.z),l)}static getInterpolatedAttribute(e,n,i,r,a,s){return O1.setScalar(0),$1.setScalar(0),z1.setScalar(0),O1.fromBufferAttribute(e,n),$1.fromBufferAttribute(e,i),z1.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(O1,a.x),s.addScaledVector($1,a.y),s.addScaledVector(z1,a.z),s}static isFrontFacing(e,n,i,r){return ds.subVectors(i,n),lo.subVectors(e,n),ds.cross(lo).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ds.subVectors(this.c,this.b),lo.subVectors(this.a,this.b),ds.cross(lo).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,a){return t.getInterpolation(e,this.a,this.b,this.c,n,i,r,a)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,r=this.b,a=this.c,s,o;Uf.subVectors(r,i),kf.subVectors(a,i),H1.subVectors(e,i);let l=Uf.dot(H1),f=kf.dot(H1);if(l<=0&&f<=0)return n.copy(i);N1.subVectors(e,r);let u=Uf.dot(N1),h=kf.dot(N1);if(u>=0&&h<=u)return n.copy(r);let p=l*h-u*f;if(p<=0&&l>=0&&u<=0)return s=l/(l-u),n.copy(i).addScaledVector(Uf,s);V1.subVectors(e,a);let m=Uf.dot(V1),_=kf.dot(V1);if(_>=0&&m<=_)return n.copy(a);let M=m*f-l*_;if(M<=0&&f>=0&&_<=0)return o=f/(f-_),n.copy(i).addScaledVector(kf,o);let b=u*_-m*h;if(b<=0&&h-u>=0&&m-_>=0)return v3.subVectors(a,r),o=(h-u)/(h-u+(m-_)),n.copy(r).addScaledVector(v3,o);let x=1/(b+M+p);return s=M*x,o=p*x,n.copy(i).addScaledVector(Uf,s).addScaledVector(kf,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},E4={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vo={h:0,s:0,l:0},Mu={h:0,s:0,l:0};function X1(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var en=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=ya){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bn.toWorkingColorSpace(this,n),this}setRGB(e,n,i,r=bn.workingColorSpace){return this.r=e,this.g=n,this.b=i,bn.toWorkingColorSpace(this,r),this}setHSL(e,n,i,r=bn.workingColorSpace){if(e=Mp(e,1),n=ln(n,0,1),i=ln(i,0,1),n===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+n):i+n-i*n,s=2*i-a;this.r=X1(s,a,e+1/3),this.g=X1(s,a,e),this.b=X1(s,a,e-1/3)}return bn.toWorkingColorSpace(this,r),this}setStyle(e,n=ya){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,n);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);if(s===6)return this.setHex(parseInt(a,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=ya){let i=E4[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=uo(e.r),this.g=uo(e.g),this.b=uo(e.b),this}copyLinearToSRGB(e){return this.r=$f(e.r),this.g=$f(e.g),this.b=$f(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ya){return bn.fromWorkingColorSpace(Mr.copy(this),e),Math.round(ln(Mr.r*255,0,255))*65536+Math.round(ln(Mr.g*255,0,255))*256+Math.round(ln(Mr.b*255,0,255))}getHexString(e=ya){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=bn.workingColorSpace){bn.fromWorkingColorSpace(Mr.copy(this),n);let i=Mr.r,r=Mr.g,a=Mr.b,s=Math.max(i,r,a),o=Math.min(i,r,a),l,f,u=(o+s)/2;if(o===s)l=0,f=0;else{let h=s-o;switch(f=u<=.5?h/(s+o):h/(2-s-o),s){case i:l=(r-a)/h+(r<a?6:0);break;case r:l=(a-i)/h+2;break;case a:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=f,e.l=u,e}getRGB(e,n=bn.workingColorSpace){return bn.fromWorkingColorSpace(Mr.copy(this),n),e.r=Mr.r,e.g=Mr.g,e.b=Mr.b,e}getStyle(e=ya){bn.fromWorkingColorSpace(Mr.copy(this),e);let n=Mr.r,i=Mr.g,r=Mr.b;return e!==ya?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Vo),this.setHSL(Vo.h+e,Vo.s+n,Vo.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Vo),e.getHSL(Mu);let i=Gc(Vo.h,Mu.h,n),r=Gc(Vo.s,Mu.s,n),a=Gc(Vo.l,Mu.l,n);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*n+a[3]*i+a[6]*r,this.g=a[1]*n+a[4]*i+a[7]*r,this.b=a[2]*n+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mr=new en;en.NAMES=E4;var ib=0,Go=class extends mo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ib++}),this.uuid=Kf(),this.name="",this.type="Material",this.blending=kl,this.side=ho,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bu,this.blendDst=Hu,this.blendEquation=zo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new en(0,0,0),this.blendAlpha=0,this.depthFunc=po,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=K1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Il,this.stencilZFail=Il,this.stencilZPass=Il,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==kl&&(i.blending=this.blending),this.side!==ho&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Bu&&(i.blendSrc=this.blendSrc),this.blendDst!==Hu&&(i.blendDst=this.blendDst),this.blendEquation!==zo&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==po&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==K1&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Il&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Il&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Il&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(n){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let r=n.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=n[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ta=class extends Go{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new en(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ps,this.combine=op,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var $i=new te,gu=new cn,rb=0,Hi=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rb++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=ep,this.updateRanges=[],this.gpuType=us,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)gu.fromBufferAttribute(this,n),gu.applyMatrix3(e),this.setXY(n,gu.x,gu.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)$i.fromBufferAttribute(this,n),$i.applyMatrix3(e),this.setXYZ(n,$i.x,$i.y,$i.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)$i.fromBufferAttribute(this,n),$i.applyMatrix4(e),this.setXYZ(n,$i.x,$i.y,$i.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)$i.fromBufferAttribute(this,n),$i.applyNormalMatrix(e),this.setXYZ(n,$i.x,$i.y,$i.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)$i.fromBufferAttribute(this,n),$i.transformDirection(e),this.setXYZ(n,$i.x,$i.y,$i.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=Vf(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Ur(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Vf(n,this.array)),n}setX(e,n){return this.normalized&&(n=Ur(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Vf(n,this.array)),n}setY(e,n){return this.normalized&&(n=Ur(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Vf(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Ur(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Vf(n,this.array)),n}setW(e,n){return this.normalized&&(n=Ur(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=Ur(n,this.array),i=Ur(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=Ur(n,this.array),i=Ur(i,this.array),r=Ur(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,a){return e*=this.itemSize,this.normalized&&(n=Ur(n,this.array),i=Ur(i,this.array),r=Ur(r,this.array),a=Ur(a,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ep&&(e.usage=this.usage),e}};var Zc=class extends Hi{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var jc=class extends Hi{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var gn=class extends Hi{constructor(e,n,i){super(new Float32Array(e),n,i)}},ab=0,Ha=new Sn,G1=new Fr,Ff=new te,ga=new va,Oc=new va,rr=new te,Ni=class t extends mo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ab++}),this.uuid=Kf(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yp(e)?jc:Zc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Lt().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ha.makeRotationFromQuaternion(e),this.applyMatrix4(Ha),this}rotateX(e){return Ha.makeRotationX(e),this.applyMatrix4(Ha),this}rotateY(e){return Ha.makeRotationY(e),this.applyMatrix4(Ha),this}rotateZ(e){return Ha.makeRotationZ(e),this.applyMatrix4(Ha),this}translate(e,n,i){return Ha.makeTranslation(e,n,i),this.applyMatrix4(Ha),this}scale(e,n,i){return Ha.makeScale(e,n,i),this.applyMatrix4(Ha),this}lookAt(e){return G1.lookAt(e),G1.updateMatrix(),this.applyMatrix4(G1.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ff).negate(),this.translate(Ff.x,Ff.y,Ff.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new gn(i,3))}else{let i=Math.min(e.length,n.count);for(let r=0;r<i;r++){let a=e[r];n.setXYZ(r,a.x,a.y,a.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new va);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new te(-1/0,-1/0,-1/0),new te(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){let a=n[i];ga.setFromBufferAttribute(a),this.morphTargetsRelative?(rr.addVectors(this.boundingBox.min,ga.min),this.boundingBox.expandByPoint(rr),rr.addVectors(this.boundingBox.max,ga.max),this.boundingBox.expandByPoint(rr)):(this.boundingBox.expandByPoint(ga.min),this.boundingBox.expandByPoint(ga.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bo);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new te,1/0);return}if(e){let i=this.boundingSphere.center;if(ga.setFromBufferAttribute(e),n)for(let a=0,s=n.length;a<s;a++){let o=n[a];Oc.setFromBufferAttribute(o),this.morphTargetsRelative?(rr.addVectors(ga.min,Oc.min),ga.expandByPoint(rr),rr.addVectors(ga.max,Oc.max),ga.expandByPoint(rr)):(ga.expandByPoint(Oc.min),ga.expandByPoint(Oc.max))}ga.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)rr.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(rr));if(n)for(let a=0,s=n.length;a<s;a++){let o=n[a],l=this.morphTargetsRelative;for(let f=0,u=o.count;f<u;f++)rr.fromBufferAttribute(o,f),l&&(Ff.fromBufferAttribute(e,f),rr.add(Ff)),r=Math.max(r,i.distanceToSquared(rr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,r=n.normal,a=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Hi(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let V=0;V<i.count;V++)o[V]=new te,l[V]=new te;let f=new te,u=new te,h=new te,p=new cn,m=new cn,_=new cn,M=new te,b=new te;function x(V,T,c){f.fromBufferAttribute(i,V),u.fromBufferAttribute(i,T),h.fromBufferAttribute(i,c),p.fromBufferAttribute(a,V),m.fromBufferAttribute(a,T),_.fromBufferAttribute(a,c),u.sub(f),h.sub(f),m.sub(p),_.sub(p);let g=1/(m.x*_.y-_.x*m.y);isFinite(g)&&(M.copy(u).multiplyScalar(_.y).addScaledVector(h,-m.y).multiplyScalar(g),b.copy(h).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(g),o[V].add(M),o[T].add(M),o[c].add(M),l[V].add(b),l[T].add(b),l[c].add(b))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let V=0,T=v.length;V<T;++V){let c=v[V],g=c.start,S=c.count;for(let y=g,I=g+S;y<I;y+=3)x(e.getX(y+0),e.getX(y+1),e.getX(y+2))}let E=new te,A=new te,F=new te,R=new te;function U(V){F.fromBufferAttribute(r,V),R.copy(F);let T=o[V];E.copy(T),E.sub(F.multiplyScalar(F.dot(T))).normalize(),A.crossVectors(R,T);let g=A.dot(l[V])<0?-1:1;s.setXYZW(V,E.x,E.y,E.z,g)}for(let V=0,T=v.length;V<T;++V){let c=v[V],g=c.start,S=c.count;for(let y=g,I=g+S;y<I;y+=3)U(e.getX(y+0)),U(e.getX(y+1)),U(e.getX(y+2))}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Hi(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let p=0,m=i.count;p<m;p++)i.setXYZ(p,0,0,0);let r=new te,a=new te,s=new te,o=new te,l=new te,f=new te,u=new te,h=new te;if(e)for(let p=0,m=e.count;p<m;p+=3){let _=e.getX(p+0),M=e.getX(p+1),b=e.getX(p+2);r.fromBufferAttribute(n,_),a.fromBufferAttribute(n,M),s.fromBufferAttribute(n,b),u.subVectors(s,a),h.subVectors(r,a),u.cross(h),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,M),f.fromBufferAttribute(i,b),o.add(u),l.add(u),f.add(u),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(b,f.x,f.y,f.z)}else for(let p=0,m=n.count;p<m;p+=3)r.fromBufferAttribute(n,p+0),a.fromBufferAttribute(n,p+1),s.fromBufferAttribute(n,p+2),u.subVectors(s,a),h.subVectors(r,a),u.cross(h),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)rr.fromBufferAttribute(e,n),rr.normalize(),e.setXYZ(n,rr.x,rr.y,rr.z)}toNonIndexed(){function e(o,l){let f=o.array,u=o.itemSize,h=o.normalized,p=new f.constructor(l.length*u),m=0,_=0;for(let M=0,b=l.length;M<b;M++){o.isInterleavedBufferAttribute?m=l[M]*o.data.stride+o.offset:m=l[M]*u;for(let x=0;x<u;x++)p[_++]=f[m++]}return new Hi(p,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],f=e(l,i);n.setAttribute(o,f)}let a=this.morphAttributes;for(let o in a){let l=[],f=a[o];for(let u=0,h=f.length;u<h;u++){let p=f[u],m=e(p,i);l.push(m)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let f=s[o];n.addGroup(f.start,f.count,f.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let f in l)l[f]!==void 0&&(e[f]=l[f]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let f=i[l];e.data.attributes[l]=f.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let f=this.morphAttributes[l],u=[];for(let h=0,p=f.length;h<p;h++){let m=f[h];u.push(m.toJSON(e.data))}u.length>0&&(r[l]=u,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(n));let r=e.attributes;for(let f in r){let u=r[f];this.setAttribute(f,u.clone(n))}let a=e.morphAttributes;for(let f in a){let u=[],h=a[f];for(let p=0,m=h.length;p<m;p++)u.push(h[p].clone(n));this.morphAttributes[f]=u}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let f=0,u=s.length;f<u;f++){let h=s[f];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},S3=new Sn,Rl=new Gf,yu=new bo,T3=new te,vu=new te,Su=new te,Tu=new te,Y1=new te,Au=new te,A3=new te,wu=new te,Tn=class extends Fr{constructor(e=new Ni,n=new ta){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,n){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){Au.set(0,0,0);for(let l=0,f=a.length;l<f;l++){let u=o[l],h=a[l];u!==0&&(Y1.fromBufferAttribute(h,e),s?Au.addScaledVector(Y1,u):Au.addScaledVector(Y1.sub(n),u))}n.add(Au)}return n}raycast(e,n){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yu.copy(i.boundingSphere),yu.applyMatrix4(a),Rl.copy(e.ray).recast(e.near),!(yu.containsPoint(Rl.origin)===!1&&(Rl.intersectSphere(yu,T3)===null||Rl.origin.distanceToSquared(T3)>(e.far-e.near)**2))&&(S3.copy(a).invert(),Rl.copy(e.ray).applyMatrix4(S3),!(i.boundingBox!==null&&Rl.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Rl)))}_computeIntersections(e,n,i){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,f=a.attributes.uv,u=a.attributes.uv1,h=a.attributes.normal,p=a.groups,m=a.drawRange;if(o!==null)if(Array.isArray(s))for(let _=0,M=p.length;_<M;_++){let b=p[_],x=s[b.materialIndex],v=Math.max(b.start,m.start),E=Math.min(o.count,Math.min(b.start+b.count,m.start+m.count));for(let A=v,F=E;A<F;A+=3){let R=o.getX(A),U=o.getX(A+1),V=o.getX(A+2);r=Du(this,x,e,i,f,u,h,R,U,V),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=b.materialIndex,n.push(r))}}else{let _=Math.max(0,m.start),M=Math.min(o.count,m.start+m.count);for(let b=_,x=M;b<x;b+=3){let v=o.getX(b),E=o.getX(b+1),A=o.getX(b+2);r=Du(this,s,e,i,f,u,h,v,E,A),r&&(r.faceIndex=Math.floor(b/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(s))for(let _=0,M=p.length;_<M;_++){let b=p[_],x=s[b.materialIndex],v=Math.max(b.start,m.start),E=Math.min(l.count,Math.min(b.start+b.count,m.start+m.count));for(let A=v,F=E;A<F;A+=3){let R=A,U=A+1,V=A+2;r=Du(this,x,e,i,f,u,h,R,U,V),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=b.materialIndex,n.push(r))}}else{let _=Math.max(0,m.start),M=Math.min(l.count,m.start+m.count);for(let b=_,x=M;b<x;b+=3){let v=b,E=b+1,A=b+2;r=Du(this,s,e,i,f,u,h,v,E,A),r&&(r.faceIndex=Math.floor(b/3),n.push(r))}}}};function sb(t,e,n,i,r,a,s,o){let l;if(e.side===Br?l=i.intersectTriangle(s,a,r,!0,o):l=i.intersectTriangle(r,a,s,e.side===ho,o),l===null)return null;wu.copy(o),wu.applyMatrix4(t.matrixWorld);let f=n.ray.origin.distanceTo(wu);return f<n.near||f>n.far?null:{distance:f,point:wu.clone(),object:t}}function Du(t,e,n,i,r,a,s,o,l,f){t.getVertexPosition(o,vu),t.getVertexPosition(l,Su),t.getVertexPosition(f,Tu);let u=sb(t,e,n,i,vu,Su,Tu,A3);if(u){let h=new te;co.getBarycoord(A3,vu,Su,Tu,h),r&&(u.uv=co.getInterpolatedAttribute(r,o,l,f,h,new cn)),a&&(u.uv1=co.getInterpolatedAttribute(a,o,l,f,h,new cn)),s&&(u.normal=co.getInterpolatedAttribute(s,o,l,f,h,new te),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let p={a:o,b:l,c:f,normal:new te,materialIndex:0};co.getNormal(vu,Su,Tu,p.normal),u.face=p,u.barycoord=h}return u}var Yo=class t extends Ni{constructor(e=1,n=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],f=[],u=[],h=[],p=0,m=0;_("z","y","x",-1,-1,i,n,e,s,a,0),_("z","y","x",1,-1,i,n,-e,s,a,1),_("x","z","y",1,1,e,i,n,r,s,2),_("x","z","y",1,-1,e,i,-n,r,s,3),_("x","y","z",1,-1,e,n,i,r,a,4),_("x","y","z",-1,-1,e,n,-i,r,a,5),this.setIndex(l),this.setAttribute("position",new gn(f,3)),this.setAttribute("normal",new gn(u,3)),this.setAttribute("uv",new gn(h,2));function _(M,b,x,v,E,A,F,R,U,V,T){let c=A/U,g=F/V,S=A/2,y=F/2,I=R/2,O=U+1,X=V+1,Z=0,J=0,me=new te;for(let Ee=0;Ee<X;Ee++){let we=Ee*g-y;for(let ye=0;ye<O;ye++){let Kt=ye*c-S;me[M]=Kt*v,me[b]=we*E,me[x]=I,f.push(me.x,me.y,me.z),me[M]=0,me[b]=0,me[x]=R>0?1:-1,u.push(me.x,me.y,me.z),h.push(ye/U),h.push(1-Ee/V),Z+=1}}for(let Ee=0;Ee<V;Ee++)for(let we=0;we<U;we++){let ye=p+we+O*Ee,Kt=p+we+O*(Ee+1),ce=p+(we+1)+O*(Ee+1),Te=p+(we+1)+O*Ee;l.push(ye,Kt,Te),l.push(Kt,ce,Te),J+=6}o.addGroup(m,J,T),m+=J,p+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Yl(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function yr(t){let e={};for(let n=0;n<t.length;n++){let i=Yl(t[n]);for(let r in i)e[r]=i[r]}return e}function ob(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function vp(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bn.workingColorSpace}var C4={clone:Yl,merge:yr},lb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,oi=class extends Go{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lb,this.fragmentShader=fb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yl(e.uniforms),this.uniformsGroups=ob(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?n.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?n.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?n.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?n.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?n.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?n.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?n.uniforms[r]={type:"m4",value:s.toArray()}:n.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},Hl=class extends Fr{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Sn,this.projectionMatrix=new Sn,this.projectionMatrixInverse=new Sn,this.coordinateSystem=Cs}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Oo=new te,w3=new cn,D3=new cn,gr=class extends Hl{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=zf*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Of*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zf*2*Math.atan(Math.tan(Of*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Oo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oo.x,Oo.y).multiplyScalar(-e/Oo.z),Oo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Oo.x,Oo.y).multiplyScalar(-e/Oo.z)}getViewSize(e,n){return this.getViewBounds(e,w3,D3),n.subVectors(D3,w3)}setViewOffset(e,n,i,r,a,s){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(Of*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,f=s.fullHeight;a+=s.offsetX*r/l,n-=s.offsetY*i/f,r*=s.width/l,i*=s.height/f}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Bf=-90,Hf=1,Xu=class extends Fr{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new gr(Bf,Hf,e,n);r.layers=this.layers,this.add(r);let a=new gr(Bf,Hf,e,n);a.layers=this.layers,this.add(a);let s=new gr(Bf,Hf,e,n);s.layers=this.layers,this.add(s);let o=new gr(Bf,Hf,e,n);o.layers=this.layers,this.add(o);let l=new gr(Bf,Hf,e,n);l.layers=this.layers,this.add(l);let f=new gr(Bf,Hf,e,n);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,r,a,s,o,l]=n;for(let f of n)this.remove(f);if(e===Cs)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Jc)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let f of n)this.add(f),f.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,f,u]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let M=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,a),e.setRenderTarget(i,1,r),e.render(n,s),e.setRenderTarget(i,2,r),e.render(n,o),e.setRenderTarget(i,3,r),e.render(n,l),e.setRenderTarget(i,4,r),e.render(n,f),i.texture.generateMipmaps=M,e.setRenderTarget(i,5,r),e.render(n,u),e.setRenderTarget(h,p,m),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},Kc=class extends kr{constructor(e,n,i,r,a,s,o,l,f,u){e=e!==void 0?e:[],n=n!==void 0?n:zl,super(e,n,i,r,a,s,o,l,f,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gu=class extends Na{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Kc(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Zi}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Yo(5,5,5),a=new oi({name:"CubemapFromEquirect",uniforms:Yl(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Br,blending:_o});a.uniforms.tEquirect.value=n;let s=new Tn(r,a),o=n.minFilter;return n.minFilter===Us&&(n.minFilter=Zi),new Xu(1,10,this).update(e,s),n.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,n,i,r){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(n,i,r);e.setRenderTarget(a)}},vi=class extends Fr{constructor(){super(),this.isGroup=!0,this.type="Group"}},cb={type:"move"},Wf=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new te,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new te),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new te,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new te),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,f=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(f&&e.hand){s=!0;for(let M of e.hand.values()){let b=n.getJointPose(M,i),x=this._getHandJoint(f,M);b!==null&&(x.matrix.fromArray(b.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=b.radius),x.visible=b!==null}let u=f.joints["index-finger-tip"],h=f.joints["thumb-tip"],p=u.position.distanceTo(h.position),m=.02,_=.005;f.inputState.pinching&&p>m+_?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&p<=m-_&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=n.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cb)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),f!==null&&(f.visible=s!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new vi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}};var Sa=class extends Fr{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ps,this.environmentIntensity=1,this.environmentRotation=new Ps,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}};var Wo=class extends kr{constructor(e=null,n=1,i=1,r,a,s,o,l,f=ea,u=ea,h,p){super(null,s,o,l,f,u,r,a,h,p),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rs=class extends Hi{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Nf=new Sn,E3=new Sn,Eu=[],C3=new va,db=new Sn,$c=new Tn,zc=new bo,Nl=class extends Tn{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new Rs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,db)}computeBoundingBox(){let e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new va),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Nf),C3.copy(e.boundingBox).applyMatrix4(Nf),this.boundingBox.union(C3)}computeBoundingSphere(){let e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new bo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Nf),zc.copy(e.boundingSphere).applyMatrix4(Nf),this.boundingSphere.union(zc)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){let i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,s=e*a+1;for(let o=0;o<i.length;o++)i[o]=r[s+o]}raycast(e,n){let i=this.matrixWorld,r=this.count;if($c.geometry=this.geometry,$c.material=this.material,$c.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zc.copy(this.boundingSphere),zc.applyMatrix4(i),e.ray.intersectsSphere(zc)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Nf),E3.multiplyMatrices(i,Nf),$c.matrixWorld=E3,$c.raycast(e,Eu);for(let s=0,o=Eu.length;s<o;s++){let l=Eu[s];l.instanceId=a,l.object=this,n.push(l)}Eu.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new Rs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,n){let i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Wo(new Float32Array(r*this.count),r,this.count,jf,us));let a=this.morphTexture.source.data.data,s=0;for(let f=0;f<i.length;f++)s+=i[f];let o=this.geometry.morphTargetsRelative?1:1-s,l=r*e;a[l]=o,a.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},W1=new te,ub=new te,hb=new Lt,Es=class{constructor(e=new te(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let r=W1.subVectors(i,n).cross(ub.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){let i=e.delta(W1),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:n.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||hb.getNormalMatrix(e),r=this.coplanarPoint(W1).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ll=new bo,Cu=new te,ed=class{constructor(e=new Es,n=new Es,i=new Es,r=new Es,a=new Es,s=new Es){this.planes=[e,n,i,r,a,s]}set(e,n,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Cs){let i=this.planes,r=e.elements,a=r[0],s=r[1],o=r[2],l=r[3],f=r[4],u=r[5],h=r[6],p=r[7],m=r[8],_=r[9],M=r[10],b=r[11],x=r[12],v=r[13],E=r[14],A=r[15];if(i[0].setComponents(l-a,p-f,b-m,A-x).normalize(),i[1].setComponents(l+a,p+f,b+m,A+x).normalize(),i[2].setComponents(l+s,p+u,b+_,A+v).normalize(),i[3].setComponents(l-s,p-u,b-_,A-v).normalize(),i[4].setComponents(l-o,p-h,b-M,A-E).normalize(),n===Cs)i[5].setComponents(l+o,p+h,b+M,A+E).normalize();else if(n===Jc)i[5].setComponents(o,h,M,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ll.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Ll.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ll)}intersectsSprite(e){return Ll.center.set(0,0,0),Ll.radius=.7071067811865476,Ll.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ll)}intersectsSphere(e){let n=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let r=n[i];if(Cu.x=r.normal.x>0?e.max.x:e.min.x,Cu.y=r.normal.y>0?e.max.y:e.min.y,Cu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Cu)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Jf=class extends Go{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new en(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Yu=new te,Wu=new te,P3=new Sn,Xc=new Gf,Pu=new bo,J1=new te,R3=new te,Ju=class extends Fr{constructor(e=new Ni,n=new Jf){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let n=e.attributes.position,i=[0];for(let r=1,a=n.count;r<a;r++)Yu.fromBufferAttribute(n,r-1),Wu.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=Yu.distanceTo(Wu);e.setAttribute("lineDistance",new gn(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pu.copy(i.boundingSphere),Pu.applyMatrix4(r),Pu.radius+=a,e.ray.intersectsSphere(Pu)===!1)return;P3.copy(r).invert(),Xc.copy(e.ray).applyMatrix4(P3);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,f=this.isLineSegments?2:1,u=i.index,p=i.attributes.position;if(u!==null){let m=Math.max(0,s.start),_=Math.min(u.count,s.start+s.count);for(let M=m,b=_-1;M<b;M+=f){let x=u.getX(M),v=u.getX(M+1),E=Ru(this,e,Xc,l,x,v,M);E&&n.push(E)}if(this.isLineLoop){let M=u.getX(_-1),b=u.getX(m),x=Ru(this,e,Xc,l,M,b,_-1);x&&n.push(x)}}else{let m=Math.max(0,s.start),_=Math.min(p.count,s.start+s.count);for(let M=m,b=_-1;M<b;M+=f){let x=Ru(this,e,Xc,l,M,M+1,M);x&&n.push(x)}if(this.isLineLoop){let M=Ru(this,e,Xc,l,_-1,m,_-1);M&&n.push(M)}}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function Ru(t,e,n,i,r,a,s){let o=t.geometry.attributes.position;if(Yu.fromBufferAttribute(o,r),Wu.fromBufferAttribute(o,a),n.distanceSqToSegment(Yu,Wu,J1,R3)>i)return;J1.applyMatrix4(t.matrixWorld);let f=e.ray.origin.distanceTo(J1);if(!(f<e.near||f>e.far))return{distance:f,point:R3.clone().applyMatrix4(t.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:t}}var L3=new te,I3=new te,td=class extends Ju{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let n=e.attributes.position,i=[];for(let r=0,a=n.count;r<a;r+=2)L3.fromBufferAttribute(n,r),I3.fromBufferAttribute(n,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+L3.distanceTo(I3);e.setAttribute("lineDistance",new gn(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var nd=class extends kr{constructor(e,n,i,r,a,s,o,l,f){super(e,n,i,r,a,s,o,l,f),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vl=class extends kr{constructor(e,n,i,r,a,s,o,l,f,u=Ul){if(u!==Ul&&u!==Fl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Ul&&(i=Fs),i===void 0&&u===Fl&&(i=Gl),super(null,r,a,s,o,l,u,i,f),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=o!==void 0?o:ea,this.minFilter=l!==void 0?l:ea,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}};var id=class t extends Ni{constructor(e=1,n=1,i=1,r=32,a=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let f=this;r=Math.floor(r),a=Math.floor(a);let u=[],h=[],p=[],m=[],_=0,M=[],b=i/2,x=0;v(),s===!1&&(e>0&&E(!0),n>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new gn(h,3)),this.setAttribute("normal",new gn(p,3)),this.setAttribute("uv",new gn(m,2));function v(){let A=new te,F=new te,R=0,U=(n-e)/i;for(let V=0;V<=a;V++){let T=[],c=V/a,g=c*(n-e)+e;for(let S=0;S<=r;S++){let y=S/r,I=y*l+o,O=Math.sin(I),X=Math.cos(I);F.x=g*O,F.y=-c*i+b,F.z=g*X,h.push(F.x,F.y,F.z),A.set(O,U,X).normalize(),p.push(A.x,A.y,A.z),m.push(y,1-c),T.push(_++)}M.push(T)}for(let V=0;V<r;V++)for(let T=0;T<a;T++){let c=M[T][V],g=M[T+1][V],S=M[T+1][V+1],y=M[T][V+1];(e>0||T!==0)&&(u.push(c,g,y),R+=3),(n>0||T!==a-1)&&(u.push(g,S,y),R+=3)}f.addGroup(x,R,0),x+=R}function E(A){let F=_,R=new cn,U=new te,V=0,T=A===!0?e:n,c=A===!0?1:-1;for(let S=1;S<=r;S++)h.push(0,b*c,0),p.push(0,c,0),m.push(.5,.5),_++;let g=_;for(let S=0;S<=r;S++){let I=S/r*l+o,O=Math.cos(I),X=Math.sin(I);U.x=T*X,U.y=b*c,U.z=T*O,h.push(U.x,U.y,U.z),p.push(0,c,0),R.x=O*.5+.5,R.y=X*.5*c+.5,m.push(R.x,R.y),_++}for(let S=0;S<r;S++){let y=F+S,I=g+S;A===!0?u.push(I,I+1,y):u.push(I+1,I,y),V+=3}f.addGroup(x,V,A===!0?1:2),x+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Qu=class t extends Ni{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};let a=[],s=[];o(r),f(i),u(),this.setAttribute("position",new gn(a,3)),this.setAttribute("normal",new gn(a.slice(),3)),this.setAttribute("uv",new gn(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let E=new te,A=new te,F=new te;for(let R=0;R<n.length;R+=3)m(n[R+0],E),m(n[R+1],A),m(n[R+2],F),l(E,A,F,v)}function l(v,E,A,F){let R=F+1,U=[];for(let V=0;V<=R;V++){U[V]=[];let T=v.clone().lerp(A,V/R),c=E.clone().lerp(A,V/R),g=R-V;for(let S=0;S<=g;S++)S===0&&V===R?U[V][S]=T:U[V][S]=T.clone().lerp(c,S/g)}for(let V=0;V<R;V++)for(let T=0;T<2*(R-V)-1;T++){let c=Math.floor(T/2);T%2===0?(p(U[V][c+1]),p(U[V+1][c]),p(U[V][c])):(p(U[V][c+1]),p(U[V+1][c+1]),p(U[V+1][c]))}}function f(v){let E=new te;for(let A=0;A<a.length;A+=3)E.x=a[A+0],E.y=a[A+1],E.z=a[A+2],E.normalize().multiplyScalar(v),a[A+0]=E.x,a[A+1]=E.y,a[A+2]=E.z}function u(){let v=new te;for(let E=0;E<a.length;E+=3){v.x=a[E+0],v.y=a[E+1],v.z=a[E+2];let A=b(v)/2/Math.PI+.5,F=x(v)/Math.PI+.5;s.push(A,1-F)}_(),h()}function h(){for(let v=0;v<s.length;v+=6){let E=s[v+0],A=s[v+2],F=s[v+4],R=Math.max(E,A,F),U=Math.min(E,A,F);R>.9&&U<.1&&(E<.2&&(s[v+0]+=1),A<.2&&(s[v+2]+=1),F<.2&&(s[v+4]+=1))}}function p(v){a.push(v.x,v.y,v.z)}function m(v,E){let A=v*3;E.x=e[A+0],E.y=e[A+1],E.z=e[A+2]}function _(){let v=new te,E=new te,A=new te,F=new te,R=new cn,U=new cn,V=new cn;for(let T=0,c=0;T<a.length;T+=9,c+=6){v.set(a[T+0],a[T+1],a[T+2]),E.set(a[T+3],a[T+4],a[T+5]),A.set(a[T+6],a[T+7],a[T+8]),R.set(s[c+0],s[c+1]),U.set(s[c+2],s[c+3]),V.set(s[c+4],s[c+5]),F.copy(v).add(E).add(A).divideScalar(3);let g=b(F);M(R,c+0,v,g),M(U,c+2,E,g),M(V,c+4,A,g)}}function M(v,E,A,F){F<0&&v.x===1&&(s[E]=v.x-1),A.x===0&&A.z===0&&(s[E]=F/2/Math.PI+.5)}function b(v){return Math.atan2(v.z,-v.x)}function x(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.vertices,e.indices,e.radius,e.details)}},rd=class t extends Qu{constructor(e=1,n=0){let i=(1+Math.sqrt(5))/2,r=1/i,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],s=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,s,e,n),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new t(e.radius,e.detail)}},Lu=new te,Iu=new te,Q1=new te,Uu=new co,ad=class extends Ni{constructor(e=null,n=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:n},e!==null){let r=Math.pow(10,4),a=Math.cos(Of*n),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,f=[0,0,0],u=["a","b","c"],h=new Array(3),p={},m=[];for(let _=0;_<l;_+=3){s?(f[0]=s.getX(_),f[1]=s.getX(_+1),f[2]=s.getX(_+2)):(f[0]=_,f[1]=_+1,f[2]=_+2);let{a:M,b,c:x}=Uu;if(M.fromBufferAttribute(o,f[0]),b.fromBufferAttribute(o,f[1]),x.fromBufferAttribute(o,f[2]),Uu.getNormal(Q1),h[0]=`${Math.round(M.x*r)},${Math.round(M.y*r)},${Math.round(M.z*r)}`,h[1]=`${Math.round(b.x*r)},${Math.round(b.y*r)},${Math.round(b.z*r)}`,h[2]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let v=0;v<3;v++){let E=(v+1)%3,A=h[v],F=h[E],R=Uu[u[v]],U=Uu[u[E]],V=`${A}_${F}`,T=`${F}_${A}`;T in p&&p[T]?(Q1.dot(p[T].normal)<=a&&(m.push(R.x,R.y,R.z),m.push(U.x,U.y,U.z)),p[T]=null):V in p||(p[V]={index0:f[v],index1:f[E],normal:Q1.clone()})}}for(let _ in p)if(p[_]){let{index0:M,index1:b}=p[_];Lu.fromBufferAttribute(o,M),Iu.fromBufferAttribute(o,b),m.push(Lu.x,Lu.y,Lu.z),m.push(Iu.x,Iu.y,Iu.z)}this.setAttribute("position",new gn(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var zi=class t extends Ni{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};let a=e/2,s=n/2,o=Math.floor(i),l=Math.floor(r),f=o+1,u=l+1,h=e/o,p=n/l,m=[],_=[],M=[],b=[];for(let x=0;x<u;x++){let v=x*p-s;for(let E=0;E<f;E++){let A=E*h-a;_.push(A,-v,0),M.push(0,0,1),b.push(E/o),b.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<o;v++){let E=v+f*x,A=v+f*(x+1),F=v+1+f*(x+1),R=v+1+f*x;m.push(E,A,R),m.push(A,F,R)}this.setIndex(m),this.setAttribute("position",new gn(_,3)),this.setAttribute("normal",new gn(M,3)),this.setAttribute("uv",new gn(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}},sd=class t extends Ni{constructor(e=.5,n=1,i=32,r=1,a=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i),r=Math.max(1,r);let o=[],l=[],f=[],u=[],h=e,p=(n-e)/r,m=new te,_=new cn;for(let M=0;M<=r;M++){for(let b=0;b<=i;b++){let x=a+b/i*s;m.x=h*Math.cos(x),m.y=h*Math.sin(x),l.push(m.x,m.y,m.z),f.push(0,0,1),_.x=(m.x/n+1)/2,_.y=(m.y/n+1)/2,u.push(_.x,_.y)}h+=p}for(let M=0;M<r;M++){let b=M*(i+1);for(let x=0;x<i;x++){let v=x+b,E=v,A=v+i+1,F=v+i+2,R=v+1;o.push(E,A,R),o.push(A,F,R)}}this.setIndex(o),this.setAttribute("position",new gn(l,3)),this.setAttribute("normal",new gn(f,3)),this.setAttribute("uv",new gn(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var od=class t extends Ni{constructor(e=1,n=.4,i=12,r=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);let s=[],o=[],l=[],f=[],u=new te,h=new te,p=new te;for(let m=0;m<=i;m++)for(let _=0;_<=r;_++){let M=_/r*a,b=m/i*Math.PI*2;h.x=(e+n*Math.cos(b))*Math.cos(M),h.y=(e+n*Math.cos(b))*Math.sin(M),h.z=n*Math.sin(b),o.push(h.x,h.y,h.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),p.subVectors(h,u).normalize(),l.push(p.x,p.y,p.z),f.push(_/r),f.push(m/i)}for(let m=1;m<=i;m++)for(let _=1;_<=r;_++){let M=(r+1)*m+_-1,b=(r+1)*(m-1)+_-1,x=(r+1)*(m-1)+_,v=(r+1)*m+_;s.push(M,b,v),s.push(b,x,v)}this.setIndex(s),this.setAttribute("position",new gn(o,3)),this.setAttribute("normal",new gn(l,3)),this.setAttribute("uv",new gn(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var qu=class extends Go{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=h4,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Zu=class extends Go{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ku(t,e,n){return!t||!n&&t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function pb(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var Ol=class{constructor(e,n,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],a=n[i-1];n:{e:{let s;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=n[++i],e<r)break e}s=n.length;break t}if(!(e>=a)){let o=n[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=a,a=n[--i-1],e>=a)break e}s=i,i=0;break t}break n}for(;i<s;){let o=i+s>>>1;e<n[o]?s=o:i=o+1}if(r=n[i],a=n[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)n[s]=i[a+s];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ju=class extends Ol{constructor(e,n,i,r){super(e,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:q1,endingEnd:q1}}intervalChanged_(e,n,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case Z1:a=e,o=2*n-i;break;case j1:a=r.length-2,o=n+r[a]-r[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Z1:s=e,l=2*i-n;break;case j1:s=1,l=i+r[1]-r[0];break;default:s=e-1,l=n}let f=(i-n)*.5,u=this.valueSize;this._weightPrev=f/(n-o),this._weightNext=f/(l-i),this._offsetPrev=a*u,this._offsetNext=s*u}interpolate_(e,n,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,f=l-o,u=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,m=this._weightNext,_=(i-n)/(r-n),M=_*_,b=M*_,x=-p*b+2*p*M-p*_,v=(1+p)*b+(-1.5-2*p)*M+(-.5+p)*_+1,E=(-1-m)*b+(1.5+m)*M+.5*_,A=m*b-m*M;for(let F=0;F!==o;++F)a[F]=x*s[u+F]+v*s[f+F]+E*s[l+F]+A*s[h+F];return a}},Ku=class extends Ol{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,f=l-o,u=(i-n)/(r-n),h=1-u;for(let p=0;p!==o;++p)a[p]=s[f+p]*h+s[l+p]*u;return a}},e0=class extends Ol{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Va=class{constructor(e,n,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ku(n,this.TimeBufferType),this.values=ku(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:ku(e.times,Array),values:ku(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new e0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ku(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ju(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case Yc:n=this.InterpolantFactoryMethodDiscrete;break;case Vu:n=this.InterpolantFactoryMethodLinear;break;case Fu:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yc;case this.InterpolantFactoryMethodLinear:return Vu;case this.InterpolantFactoryMethodSmooth:return Fu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=e}return this}trim(e,n){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>n;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&pb(r))for(let o=0,l=r.length;o!==l;++o){let f=r[o];if(isNaN(f)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,f),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Fu,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,f=e[o],u=e[o+1];if(f!==u&&(o!==1||f!==e[0]))if(r)l=!0;else{let h=o*i,p=h-i,m=h+i;for(let _=0;_!==i;++_){let M=n[h+_];if(M!==n[p+_]||M!==n[m+_]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let h=o*i,p=s*i;for(let m=0;m!==i;++m)n[p+m]=n[h+m]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,l=s*i,f=0;f!==i;++f)n[l+f]=n[o+f];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=n.slice(0,s*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,r=new i(this.name,e,n);return r.createInterpolant=this.createInterpolant,r}};Va.prototype.TimeBufferType=Float32Array;Va.prototype.ValueBufferType=Float32Array;Va.prototype.DefaultInterpolation=Vu;var Jo=class extends Va{constructor(e,n,i){super(e,n,i)}};Jo.prototype.ValueTypeName="bool";Jo.prototype.ValueBufferType=Array;Jo.prototype.DefaultInterpolation=Yc;Jo.prototype.InterpolantFactoryMethodLinear=void 0;Jo.prototype.InterpolantFactoryMethodSmooth=void 0;var t0=class extends Va{};t0.prototype.ValueTypeName="color";var n0=class extends Va{};n0.prototype.ValueTypeName="number";var i0=class extends Ol{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(i-n)/(r-n),f=e*o;for(let u=f+o;f!==u;f+=4)xo.slerpFlat(a,0,s,f-o,s,f,l);return a}},ld=class extends Va{InterpolantFactoryMethodLinear(e){return new i0(this.times,this.values,this.getValueSize(),e)}};ld.prototype.ValueTypeName="quaternion";ld.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends Va{constructor(e,n,i){super(e,n,i)}};Qo.prototype.ValueTypeName="string";Qo.prototype.ValueBufferType=Array;Qo.prototype.DefaultInterpolation=Yc;Qo.prototype.InterpolantFactoryMethodLinear=void 0;Qo.prototype.InterpolantFactoryMethodSmooth=void 0;var r0=class extends Va{};r0.prototype.ValueTypeName="vector";var a0=class{constructor(e,n,i){let r=this,a=!1,s=0,o=0,l,f=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this.itemStart=function(u){o++,a===!1&&r.onStart!==void 0&&r.onStart(u,s,o),a=!0},this.itemEnd=function(u){s++,r.onProgress!==void 0&&r.onProgress(u,s,o),s===o&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return f.push(u,h),this},this.removeHandler=function(u){let h=f.indexOf(u);return h!==-1&&f.splice(h,2),this},this.getHandler=function(u){for(let h=0,p=f.length;h<p;h+=2){let m=f[h],_=f[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return _}return null}}},P4=new a0,s0=class{constructor(e){this.manager=e!==void 0?e:P4,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise(function(r,a){i.load(e,r,n,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};s0.DEFAULT_MATERIAL_NAME="__DEFAULT";var $l=class extends Hl{constructor(e=-1,n=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=f*this.view.offsetX,s=a+f*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}};var fd=class extends Ni{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var o0=class extends gr{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var Sp="\\[\\]\\.:\\/",mb=new RegExp("["+Sp+"]","g"),Tp="[^"+Sp+"]",xb="[^"+Sp.replace("\\.","")+"]",bb=/((?:WC+[\/:])*)/.source.replace("WC",Tp),_b=/(WCOD+)?/.source.replace("WCOD",xb),Mb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tp),gb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tp),yb=new RegExp("^"+bb+_b+Mb+gb+"$"),vb=["material","materials","bones","map"],tp=class{constructor(e,n,i){let r=i||si.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,r)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},si=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(mb,"")}static parseTrackName(e){let n=yb.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);vb.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[n++]=i[r]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,a=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let f=n.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===f){f=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(f!==void 0){if(e[f]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[f]}}let s=e[r];if(s===void 0){let f=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+f+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};si.Composite=tp;si.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};si.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};si.prototype.GetterByBindingType=[si.prototype._getValue_direct,si.prototype._getValue_array,si.prototype._getValue_arrayElement,si.prototype._getValue_toArray];si.prototype.SetterByBindingTypeAndVersioning=[[si.prototype._setValue_direct,si.prototype._setValue_direct_setNeedsUpdate,si.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[si.prototype._setValue_array,si.prototype._setValue_array_setNeedsUpdate,si.prototype._setValue_array_setMatrixWorldNeedsUpdate],[si.prototype._setValue_arrayElement,si.prototype._setValue_arrayElement_setNeedsUpdate,si.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[si.prototype._setValue_fromArray,si.prototype._setValue_fromArray_setNeedsUpdate,si.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rv=new Float32Array(1);var U3=new Sn,cd=class{constructor(e,n,i=0,r=1/0){this.ray=new Gf(e,n),this.near=i,this.far=r,this.camera=null,this.layers=new Yf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return U3.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(U3),this}intersectObject(e,n=!0,i=[]){return np(e,this,i,n),i.sort(k3),i}intersectObjects(e,n=!0,i=[]){for(let r=0,a=e.length;r<a;r++)np(e[r],this,i,n);return i.sort(k3),i}};function k3(t,e){return t.distance-e.distance}function np(t,e,n,i){let r=!0;if(t.layers.test(e.layers)&&t.raycast(e,n)===!1&&(r=!1),r===!0&&i===!0){let a=t.children;for(let s=0,o=a.length;s<o;s++)np(a[s],e,n,!0)}}function Ap(t,e,n,i){let r=Sb(i);switch(n){case up:return t*e;case pp:return t*e;case mp:return t*e*2;case jf:return t*e/r.components*r.byteLength;case g0:return t*e/r.components*r.byteLength;case xp:return t*e*2/r.components*r.byteLength;case y0:return t*e*2/r.components*r.byteLength;case hp:return t*e*3/r.components*r.byteLength;case na:return t*e*4/r.components*r.byteLength;case v0:return t*e*4/r.components*r.byteLength;case pd:case md:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case xd:case bd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case T0:case w0:return Math.max(t,16)*Math.max(e,8)/4;case S0:case A0:return Math.max(t,8)*Math.max(e,8)/2;case D0:case E0:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case C0:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case P0:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case R0:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case L0:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case I0:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case U0:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case k0:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case F0:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case B0:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case H0:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case N0:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case V0:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case O0:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case $0:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case z0:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case _d:case X0:case G0:return Math.ceil(t/4)*Math.ceil(e/4)*16;case bp:case Y0:return Math.ceil(t/4)*Math.ceil(e/4)*8;case W0:case J0:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Sb(t){switch(t){case ks:case fp:return{byteLength:1,components:1};case qf:case cp:case Zf:return{byteLength:2,components:1};case _0:case M0:return{byteLength:2,components:4};case Fs:case b0:case us:return{byteLength:4,components:1};case dp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"174"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="174");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ex(){let t=null,e=!1,n=null,i=null;function r(a,s){n(a,s),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){n=a},setContext:function(a){t=a}}}function Ab(t){let e=new WeakMap;function n(o,l){let f=o.array,u=o.usage,h=f.byteLength,p=t.createBuffer();t.bindBuffer(l,p),t.bufferData(l,f,u),o.onUploadCallback();let m;if(f instanceof Float32Array)m=t.FLOAT;else if(f instanceof Uint16Array)o.isFloat16BufferAttribute?m=t.HALF_FLOAT:m=t.UNSIGNED_SHORT;else if(f instanceof Int16Array)m=t.SHORT;else if(f instanceof Uint32Array)m=t.UNSIGNED_INT;else if(f instanceof Int32Array)m=t.INT;else if(f instanceof Int8Array)m=t.BYTE;else if(f instanceof Uint8Array)m=t.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)m=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,f){let u=l.array,h=l.updateRanges;if(t.bindBuffer(f,o),h.length===0)t.bufferSubData(f,0,u);else{h.sort((m,_)=>m.start-_.start);let p=0;for(let m=1;m<h.length;m++){let _=h[p],M=h[m];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++p,h[p]=M)}h.length=p+1;for(let m=0,_=h.length;m<_;m++){let M=h[m];t.bufferSubData(f,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let f=e.get(o);if(f===void 0)e.set(o,n(o,l));else if(f.version<o.version){if(f.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,o,l),f.version=o.version}}return{get:r,remove:a,update:s}}var wb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Db=`#ifdef USE_ALPHAHASH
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
#endif`,Eb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lb=`#ifdef USE_AOMAP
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
#endif`,Ib=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ub=`#ifdef USE_BATCHING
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
#endif`,kb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nb=`#ifdef USE_IRIDESCENCE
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
#endif`,Vb=`#ifdef USE_BUMPMAP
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
#endif`,Ob=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$b=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Jb=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Qb=`#define PI 3.141592653589793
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
} // validated`,qb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zb=`vec3 transformedNormal = objectNormal;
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
#endif`,jb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,e_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,n_="gl_FragColor = linearToOutputTexel( gl_FragColor );",i_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,r_=`#ifdef USE_ENVMAP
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
#endif`,a_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,s_=`#ifdef USE_ENVMAP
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
#endif`,o_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l_=`#ifdef USE_ENVMAP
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
#endif`,f_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,d_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,u_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,h_=`#ifdef USE_GRADIENTMAP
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
}`,p_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,m_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,x_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,b_=`uniform bool receiveShadow;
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
#endif`,__=`#ifdef USE_ENVMAP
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
#endif`,M_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,S_=`PhysicalMaterial material;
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
#endif`,T_=`struct PhysicalMaterial {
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
}`,A_=`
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
#endif`,w_=`#if defined( RE_IndirectDiffuse )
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
#endif`,D_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,C_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,L_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,I_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,U_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,k_=`#if defined( USE_POINTS_UV )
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
#endif`,F_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,B_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,H_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,N_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,V_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O_=`#ifdef USE_MORPHTARGETS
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
#endif`,$_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,X_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,G_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,J_=`#ifdef USE_NORMALMAP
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
#endif`,Q_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,q_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Z_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e8=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,t8=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n8=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i8=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,r8=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,a8=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,s8=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o8=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l8=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f8=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,c8=`float getShadowMask() {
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
}`,d8=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u8=`#ifdef USE_SKINNING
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
#endif`,h8=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p8=`#ifdef USE_SKINNING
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
#endif`,m8=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,x8=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b8=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_8=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,M8=`#ifdef USE_TRANSMISSION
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
#endif`,g8=`#ifdef USE_TRANSMISSION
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
#endif`,y8=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v8=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S8=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T8=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,A8=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w8=`uniform sampler2D t2D;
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
}`,D8=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E8=`#ifdef ENVMAP_TYPE_CUBE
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
}`,C8=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P8=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R8=`#include <common>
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
}`,L8=`#if DEPTH_PACKING == 3200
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
}`,I8=`#define DISTANCE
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
}`,U8=`#define DISTANCE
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
}`,k8=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F8=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B8=`uniform float scale;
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
}`,H8=`uniform vec3 diffuse;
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
}`,N8=`#include <common>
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
}`,V8=`uniform vec3 diffuse;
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
}`,O8=`#define LAMBERT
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
}`,$8=`#define LAMBERT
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
}`,z8=`#define MATCAP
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
}`,X8=`#define MATCAP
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
}`,G8=`#define NORMAL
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
}`,Y8=`#define NORMAL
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
}`,W8=`#define PHONG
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
}`,J8=`#define PHONG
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
}`,Q8=`#define STANDARD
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
}`,q8=`#define STANDARD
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
}`,Z8=`#define TOON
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
}`,j8=`#define TOON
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
}`,K8=`uniform float size;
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
}`,eM=`uniform vec3 diffuse;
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
}`,tM=`#include <common>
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
}`,nM=`uniform vec3 color;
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
}`,iM=`uniform float rotation;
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
}`,rM=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:wb,alphahash_pars_fragment:Db,alphamap_fragment:Eb,alphamap_pars_fragment:Cb,alphatest_fragment:Pb,alphatest_pars_fragment:Rb,aomap_fragment:Lb,aomap_pars_fragment:Ib,batching_pars_vertex:Ub,batching_vertex:kb,begin_vertex:Fb,beginnormal_vertex:Bb,bsdfs:Hb,iridescence_fragment:Nb,bumpmap_pars_fragment:Vb,clipping_planes_fragment:Ob,clipping_planes_pars_fragment:$b,clipping_planes_pars_vertex:zb,clipping_planes_vertex:Xb,color_fragment:Gb,color_pars_fragment:Yb,color_pars_vertex:Wb,color_vertex:Jb,common:Qb,cube_uv_reflection_fragment:qb,defaultnormal_vertex:Zb,displacementmap_pars_vertex:jb,displacementmap_vertex:Kb,emissivemap_fragment:e_,emissivemap_pars_fragment:t_,colorspace_fragment:n_,colorspace_pars_fragment:i_,envmap_fragment:r_,envmap_common_pars_fragment:a_,envmap_pars_fragment:s_,envmap_pars_vertex:o_,envmap_physical_pars_fragment:__,envmap_vertex:l_,fog_vertex:f_,fog_pars_vertex:c_,fog_fragment:d_,fog_pars_fragment:u_,gradientmap_pars_fragment:h_,lightmap_pars_fragment:p_,lights_lambert_fragment:m_,lights_lambert_pars_fragment:x_,lights_pars_begin:b_,lights_toon_fragment:M_,lights_toon_pars_fragment:g_,lights_phong_fragment:y_,lights_phong_pars_fragment:v_,lights_physical_fragment:S_,lights_physical_pars_fragment:T_,lights_fragment_begin:A_,lights_fragment_maps:w_,lights_fragment_end:D_,logdepthbuf_fragment:E_,logdepthbuf_pars_fragment:C_,logdepthbuf_pars_vertex:P_,logdepthbuf_vertex:R_,map_fragment:L_,map_pars_fragment:I_,map_particle_fragment:U_,map_particle_pars_fragment:k_,metalnessmap_fragment:F_,metalnessmap_pars_fragment:B_,morphinstance_vertex:H_,morphcolor_vertex:N_,morphnormal_vertex:V_,morphtarget_pars_vertex:O_,morphtarget_vertex:$_,normal_fragment_begin:z_,normal_fragment_maps:X_,normal_pars_fragment:G_,normal_pars_vertex:Y_,normal_vertex:W_,normalmap_pars_fragment:J_,clearcoat_normal_fragment_begin:Q_,clearcoat_normal_fragment_maps:q_,clearcoat_pars_fragment:Z_,iridescence_pars_fragment:j_,opaque_fragment:K_,packing:e8,premultiplied_alpha_fragment:t8,project_vertex:n8,dithering_fragment:i8,dithering_pars_fragment:r8,roughnessmap_fragment:a8,roughnessmap_pars_fragment:s8,shadowmap_pars_fragment:o8,shadowmap_pars_vertex:l8,shadowmap_vertex:f8,shadowmask_pars_fragment:c8,skinbase_vertex:d8,skinning_pars_vertex:u8,skinning_vertex:h8,skinnormal_vertex:p8,specularmap_fragment:m8,specularmap_pars_fragment:x8,tonemapping_fragment:b8,tonemapping_pars_fragment:_8,transmission_fragment:M8,transmission_pars_fragment:g8,uv_pars_fragment:y8,uv_pars_vertex:v8,uv_vertex:S8,worldpos_vertex:T8,background_vert:A8,background_frag:w8,backgroundCube_vert:D8,backgroundCube_frag:E8,cube_vert:C8,cube_frag:P8,depth_vert:R8,depth_frag:L8,distanceRGBA_vert:I8,distanceRGBA_frag:U8,equirect_vert:k8,equirect_frag:F8,linedashed_vert:B8,linedashed_frag:H8,meshbasic_vert:N8,meshbasic_frag:V8,meshlambert_vert:O8,meshlambert_frag:$8,meshmatcap_vert:z8,meshmatcap_frag:X8,meshnormal_vert:G8,meshnormal_frag:Y8,meshphong_vert:W8,meshphong_frag:J8,meshphysical_vert:Q8,meshphysical_frag:q8,meshtoon_vert:Z8,meshtoon_frag:j8,points_vert:K8,points_frag:eM,shadow_vert:tM,shadow_frag:nM,sprite_vert:iM,sprite_frag:rM},Ie={common:{diffuse:{value:new en(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Lt}},envmap:{envMap:{value:null},envMapRotation:{value:new Lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Lt},normalScale:{value:new cn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new en(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new en(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0},uvTransform:{value:new Lt}},sprite:{diffuse:{value:new en(16777215)},opacity:{value:1},center:{value:new cn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}}},Bs={basic:{uniforms:yr([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:yr([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new en(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:yr([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new en(0)},specular:{value:new en(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:yr([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new en(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:yr([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new en(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:yr([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:yr([Ie.points,Ie.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:yr([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:yr([Ie.common,Ie.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:yr([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:yr([Ie.sprite,Ie.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Lt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:yr([Ie.common,Ie.displacementmap,{referencePosition:{value:new te},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:yr([Ie.lights,Ie.fog,{color:{value:new en(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};Bs.physical={uniforms:yr([Bs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Lt},clearcoatNormalScale:{value:new cn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Lt},sheen:{value:0},sheenColor:{value:new en(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Lt},transmissionSamplerSize:{value:new cn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Lt},attenuationDistance:{value:0},attenuationColor:{value:new en(0)},specularColor:{value:new en(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Lt},anisotropyVector:{value:new cn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Lt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var q0={r:0,b:0,g:0},Wl=new Ps,aM=new Sn;function sM(t,e,n,i,r,a,s){let o=new en(0),l=a===!0?0:1,f,u,h=null,p=0,m=null;function _(E){let A=E.isScene===!0?E.background:null;return A&&A.isTexture&&(A=(E.backgroundBlurriness>0?n:e).get(A)),A}function M(E){let A=!1,F=_(E);F===null?x(o,l):F&&F.isColor&&(x(F,1),A=!0);let R=t.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,s):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(t.autoClear||A)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function b(E,A){let F=_(A);F&&(F.isCubeTexture||F.mapping===ud)?(u===void 0&&(u=new Tn(new Yo(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:Yl(Bs.backgroundCube.uniforms),vertexShader:Bs.backgroundCube.vertexShader,fragmentShader:Bs.backgroundCube.fragmentShader,side:Br,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,U,V){this.matrixWorld.copyPosition(V.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Wl.copy(A.backgroundRotation),Wl.x*=-1,Wl.y*=-1,Wl.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(Wl.y*=-1,Wl.z*=-1),u.material.uniforms.envMap.value=F,u.material.uniforms.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(aM.makeRotationFromEuler(Wl)),u.material.toneMapped=bn.getTransfer(F.colorSpace)!==kn,(h!==F||p!==F.version||m!==t.toneMapping)&&(u.material.needsUpdate=!0,h=F,p=F.version,m=t.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):F&&F.isTexture&&(f===void 0&&(f=new Tn(new zi(2,2),new oi({name:"BackgroundMaterial",uniforms:Yl(Bs.background.uniforms),vertexShader:Bs.background.vertexShader,fragmentShader:Bs.background.fragmentShader,side:ho,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(f)),f.material.uniforms.t2D.value=F,f.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,f.material.toneMapped=bn.getTransfer(F.colorSpace)!==kn,F.matrixAutoUpdate===!0&&F.updateMatrix(),f.material.uniforms.uvTransform.value.copy(F.matrix),(h!==F||p!==F.version||m!==t.toneMapping)&&(f.material.needsUpdate=!0,h=F,p=F.version,m=t.toneMapping),f.layers.enableAll(),E.unshift(f,f.geometry,f.material,0,0,null))}function x(E,A){E.getRGB(q0,vp(t)),i.buffers.color.setClear(q0.r,q0.g,q0.b,A,s)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,A=1){o.set(E),l=A,x(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,x(o,l)},render:M,addToRenderList:b,dispose:v}}function oM(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=p(null),a=r,s=!1;function o(c,g,S,y,I){let O=!1,X=h(y,S,g);a!==X&&(a=X,f(a.object)),O=m(c,y,S,I),O&&_(c,y,S,I),I!==null&&e.update(I,t.ELEMENT_ARRAY_BUFFER),(O||s)&&(s=!1,A(c,g,S,y),I!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return t.createVertexArray()}function f(c){return t.bindVertexArray(c)}function u(c){return t.deleteVertexArray(c)}function h(c,g,S){let y=S.wireframe===!0,I=i[c.id];I===void 0&&(I={},i[c.id]=I);let O=I[g.id];O===void 0&&(O={},I[g.id]=O);let X=O[y];return X===void 0&&(X=p(l()),O[y]=X),X}function p(c){let g=[],S=[],y=[];for(let I=0;I<n;I++)g[I]=0,S[I]=0,y[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:g,enabledAttributes:S,attributeDivisors:y,object:c,attributes:{},index:null}}function m(c,g,S,y){let I=a.attributes,O=g.attributes,X=0,Z=S.getAttributes();for(let J in Z)if(Z[J].location>=0){let Ee=I[J],we=O[J];if(we===void 0&&(J==="instanceMatrix"&&c.instanceMatrix&&(we=c.instanceMatrix),J==="instanceColor"&&c.instanceColor&&(we=c.instanceColor)),Ee===void 0||Ee.attribute!==we||we&&Ee.data!==we.data)return!0;X++}return a.attributesNum!==X||a.index!==y}function _(c,g,S,y){let I={},O=g.attributes,X=0,Z=S.getAttributes();for(let J in Z)if(Z[J].location>=0){let Ee=O[J];Ee===void 0&&(J==="instanceMatrix"&&c.instanceMatrix&&(Ee=c.instanceMatrix),J==="instanceColor"&&c.instanceColor&&(Ee=c.instanceColor));let we={};we.attribute=Ee,Ee&&Ee.data&&(we.data=Ee.data),I[J]=we,X++}a.attributes=I,a.attributesNum=X,a.index=y}function M(){let c=a.newAttributes;for(let g=0,S=c.length;g<S;g++)c[g]=0}function b(c){x(c,0)}function x(c,g){let S=a.newAttributes,y=a.enabledAttributes,I=a.attributeDivisors;S[c]=1,y[c]===0&&(t.enableVertexAttribArray(c),y[c]=1),I[c]!==g&&(t.vertexAttribDivisor(c,g),I[c]=g)}function v(){let c=a.newAttributes,g=a.enabledAttributes;for(let S=0,y=g.length;S<y;S++)g[S]!==c[S]&&(t.disableVertexAttribArray(S),g[S]=0)}function E(c,g,S,y,I,O,X){X===!0?t.vertexAttribIPointer(c,g,S,I,O):t.vertexAttribPointer(c,g,S,y,I,O)}function A(c,g,S,y){M();let I=y.attributes,O=S.getAttributes(),X=g.defaultAttributeValues;for(let Z in O){let J=O[Z];if(J.location>=0){let me=I[Z];if(me===void 0&&(Z==="instanceMatrix"&&c.instanceMatrix&&(me=c.instanceMatrix),Z==="instanceColor"&&c.instanceColor&&(me=c.instanceColor)),me!==void 0){let Ee=me.normalized,we=me.itemSize,ye=e.get(me);if(ye===void 0)continue;let Kt=ye.buffer,ce=ye.type,Te=ye.bytesPerElement,ze=ce===t.INT||ce===t.UNSIGNED_INT||me.gpuType===b0;if(me.isInterleavedBufferAttribute){let Pe=me.data,ct=Pe.stride,At=me.offset;if(Pe.isInstancedInterleavedBuffer){for(let et=0;et<J.locationSize;et++)x(J.location+et,Pe.meshPerAttribute);c.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=Pe.meshPerAttribute*Pe.count)}else for(let et=0;et<J.locationSize;et++)b(J.location+et);t.bindBuffer(t.ARRAY_BUFFER,Kt);for(let et=0;et<J.locationSize;et++)E(J.location+et,we/J.locationSize,ce,Ee,ct*Te,(At+we/J.locationSize*et)*Te,ze)}else{if(me.isInstancedBufferAttribute){for(let Pe=0;Pe<J.locationSize;Pe++)x(J.location+Pe,me.meshPerAttribute);c.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Pe=0;Pe<J.locationSize;Pe++)b(J.location+Pe);t.bindBuffer(t.ARRAY_BUFFER,Kt);for(let Pe=0;Pe<J.locationSize;Pe++)E(J.location+Pe,we/J.locationSize,ce,Ee,we*Te,we/J.locationSize*Pe*Te,ze)}}else if(X!==void 0){let Ee=X[Z];if(Ee!==void 0)switch(Ee.length){case 2:t.vertexAttrib2fv(J.location,Ee);break;case 3:t.vertexAttrib3fv(J.location,Ee);break;case 4:t.vertexAttrib4fv(J.location,Ee);break;default:t.vertexAttrib1fv(J.location,Ee)}}}}v()}function F(){V();for(let c in i){let g=i[c];for(let S in g){let y=g[S];for(let I in y)u(y[I].object),delete y[I];delete g[S]}delete i[c]}}function R(c){if(i[c.id]===void 0)return;let g=i[c.id];for(let S in g){let y=g[S];for(let I in y)u(y[I].object),delete y[I];delete g[S]}delete i[c.id]}function U(c){for(let g in i){let S=i[g];if(S[c.id]===void 0)continue;let y=S[c.id];for(let I in y)u(y[I].object),delete y[I];delete S[c.id]}}function V(){T(),s=!0,a!==r&&(a=r,f(a.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:V,resetDefaultState:T,dispose:F,releaseStatesOfGeometry:R,releaseStatesOfProgram:U,initAttributes:M,enableAttribute:b,disableUnusedAttributes:v}}function lM(t,e,n){let i;function r(f){i=f}function a(f,u){t.drawArrays(i,f,u),n.update(u,i,1)}function s(f,u,h){h!==0&&(t.drawArraysInstanced(i,f,u,h),n.update(u,i,h))}function o(f,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,f,0,u,0,h);let m=0;for(let _=0;_<h;_++)m+=u[_];n.update(m,i,1)}function l(f,u,h,p){if(h===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<f.length;_++)s(f[_],u[_],p[_]);else{m.multiDrawArraysInstancedWEBGL(i,f,0,u,0,p,0,h);let _=0;for(let M=0;M<h;M++)_+=u[M]*p[M];n.update(_,i,1)}}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function fM(t,e,n,i){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let U=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(U){return!(U!==na&&i.convert(U)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(U){let V=U===Zf&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==ks&&i.convert(U)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==us&&!V)}function l(U){if(U==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=n.precision!==void 0?n.precision:"highp",u=l(f);u!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",u,"instead."),f=u);let h=n.logarithmicDepthBuffer===!0,p=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=t.getParameter(t.MAX_TEXTURE_SIZE),b=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),x=t.getParameter(t.MAX_VERTEX_ATTRIBS),v=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),E=t.getParameter(t.MAX_VARYING_VECTORS),A=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),F=_>0,R=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:f,logarithmicDepthBuffer:h,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:b,maxAttributes:x,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:A,vertexTextures:F,maxSamples:R}}function cM(t){let e=this,n=null,i=0,r=!1,a=!1,s=new Es,o=new Lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let m=h.length!==0||p||i!==0||r;return r=p,i=h.length,m},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,p){n=u(h,p,0)},this.setState=function(h,p,m){let _=h.clippingPlanes,M=h.clipIntersection,b=h.clipShadows,x=t.get(h);if(!r||_===null||_.length===0||a&&!b)a?u(null):f();else{let v=a?0:i,E=v*4,A=x.clippingState||null;l.value=A,A=u(_,p,E,m);for(let F=0;F!==E;++F)A[F]=n[F];x.clippingState=A,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function f(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,p,m,_){let M=h!==null?h.length:0,b=null;if(M!==0){if(b=l.value,_!==!0||b===null){let x=m+M*4,v=p.matrixWorldInverse;o.getNormalMatrix(v),(b===null||b.length<x)&&(b=new Float32Array(x));for(let E=0,A=m;E!==M;++E,A+=4)s.copy(h[E]).applyMatrix4(v,o),s.normal.toArray(b,A),b[A+3]=s.constant}l.value=b,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,b}}function dM(t){let e=new WeakMap;function n(s,o){return o===p0?s.mapping=zl:o===m0&&(s.mapping=Xl),s}function i(s){if(s&&s.isTexture){let o=s.mapping;if(o===p0||o===m0)if(e.has(s)){let l=e.get(s).texture;return n(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let f=new Gu(l.height);return f.fromEquirectangularTexture(t,s),e.set(s,f),s.addEventListener("dispose",r),n(f.texture,s.mapping)}else return null}}return s}function r(s){let o=s.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function a(){e=new WeakMap}return{get:i,dispose:a}}var tc=4,R4=[.125,.215,.35,.446,.526,.582],ql=20,wp=new $l,L4=new en,Dp=null,Ep=0,Cp=0,Pp=!1,Ql=(1+Math.sqrt(5))/2,ec=1/Ql,I4=[new te(-Ql,ec,0),new te(Ql,ec,0),new te(-ec,0,Ql),new te(ec,0,Ql),new te(0,Ql,-ec),new te(0,Ql,ec),new te(-1,1,-1),new te(1,1,-1),new te(-1,1,1),new te(1,1,1)],uM=new te,K0=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100,a={}){let{size:s=256,position:o=uM}=a;Dp=this._renderer.getRenderTarget(),Ep=this._renderer.getActiveCubeFace(),Cp=this._renderer.getActiveMipmapLevel(),Pp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,o),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=F4(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=k4(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Dp,Ep,Cp),this._renderer.xr.enabled=Pp,e.scissorTest=!1,Z0(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===zl||e.mapping===Xl?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dp=this._renderer.getRenderTarget(),Ep=this._renderer.getActiveCubeFace(),Cp=this._renderer.getActiveMipmapLevel(),Pp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Zi,minFilter:Zi,generateMipmaps:!1,type:Zf,format:na,colorSpace:Bl,depthBuffer:!1},r=U4(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=U4(e,n,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hM(a)),this._blurMaterial=pM(a,e,n)}return r}_compileMaterial(e){let n=new Tn(this._lodPlanes[0],e);this._renderer.compile(n,wp)}_sceneToCubeUV(e,n,i,r,a){let l=new gr(90,1,n,i),f=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,m=h.toneMapping;h.getClearColor(L4),h.toneMapping=Mo,h.autoClear=!1;let _=new ta({name:"PMREM.Background",side:Br,depthWrite:!1,depthTest:!1}),M=new Tn(new Yo,_),b=!1,x=e.background;x?x.isColor&&(_.color.copy(x),e.background=null,b=!0):(_.color.copy(L4),b=!0);for(let v=0;v<6;v++){let E=v%3;E===0?(l.up.set(0,f[v],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+u[v],a.y,a.z)):E===1?(l.up.set(0,0,f[v]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+u[v],a.z)):(l.up.set(0,f[v],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+u[v]));let A=this._cubeSize;Z0(r,E*A,v>2?A:0,A,A),h.setRenderTarget(r),b&&h.render(M,l),h.render(e,l)}M.geometry.dispose(),M.material.dispose(),h.toneMapping=m,h.autoClear=p,e.background=x}_textureToCubeUV(e,n){let i=this._renderer,r=e.mapping===zl||e.mapping===Xl;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=F4()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=k4());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new Tn(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;let l=this._cubeSize;Z0(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(s,wp)}_applyPMREM(e){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=I4[(r-a-1)%I4.length];this._blur(e,a-1,a,s,o)}n.autoClear=i}_blur(e,n,i,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,n,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,n,i,r,a,s,o){let l=this._renderer,f=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Tn(this._lodPlanes[r],f),p=f.uniforms,m=this._sizeLods[i]-1,_=isFinite(a)?Math.PI/(2*m):2*Math.PI/(2*ql-1),M=a/_,b=isFinite(a)?1+Math.floor(u*M):ql;b>ql&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${b} samples when the maximum is set to ${ql}`);let x=[],v=0;for(let U=0;U<ql;++U){let V=U/M,T=Math.exp(-V*V/2);x.push(T),U===0?v+=T:U<b&&(v+=2*T)}for(let U=0;U<x.length;U++)x[U]=x[U]/v;p.envMap.value=e.texture,p.samples.value=b,p.weights.value=x,p.latitudinal.value=s==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:E}=this;p.dTheta.value=_,p.mipInt.value=E-i;let A=this._sizeLods[r],F=3*A*(r>E-tc?r-E+tc:0),R=4*(this._cubeSize-A);Z0(n,F,R,3*A,2*A),l.setRenderTarget(n),l.render(h,wp)}};function hM(t){let e=[],n=[],i=[],r=t,a=t-tc+1+R4.length;for(let s=0;s<a;s++){let o=Math.pow(2,r);n.push(o);let l=1/o;s>t-tc?l=R4[s-t+tc-1]:s===0&&(l=0),i.push(l);let f=1/(o-2),u=-f,h=1+f,p=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,_=6,M=3,b=2,x=1,v=new Float32Array(M*_*m),E=new Float32Array(b*_*m),A=new Float32Array(x*_*m);for(let R=0;R<m;R++){let U=R%3*2/3-1,V=R>2?0:-1,T=[U,V,0,U+2/3,V,0,U+2/3,V+1,0,U,V,0,U+2/3,V+1,0,U,V+1,0];v.set(T,M*_*R),E.set(p,b*_*R);let c=[R,R,R,R,R,R];A.set(c,x*_*R)}let F=new Ni;F.setAttribute("position",new Hi(v,M)),F.setAttribute("uv",new Hi(E,b)),F.setAttribute("faceIndex",new Hi(A,x)),e.push(F),r>tc&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function U4(t,e,n){let i=new Na(t,e,n);return i.texture.mapping=ud,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Z0(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function pM(t,e,n){let i=new Float32Array(ql),r=new te(0,1,0);return new oi({name:"SphericalGaussianBlur",defines:{n:ql,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Vp(),fragmentShader:`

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
		`,blending:_o,depthTest:!1,depthWrite:!1})}function k4(){return new oi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vp(),fragmentShader:`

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
		`,blending:_o,depthTest:!1,depthWrite:!1})}function F4(){return new oi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_o,depthTest:!1,depthWrite:!1})}function Vp(){return`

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
	`}function mM(t){let e=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,f=l===p0||l===m0,u=l===zl||l===Xl;if(f||u){let h=e.get(o),p=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return n===null&&(n=new K0(t)),h=f?n.fromEquirectangular(o,h):n.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let m=o.image;return f&&m&&m.height>0||u&&m&&r(m)?(n===null&&(n=new K0(t)),h=f?n.fromEquirectangular(o):n.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",a),h.texture):null}}}return o}function r(o){let l=0,f=6;for(let u=0;u<f;u++)o[u]!==void 0&&l++;return l===f}function a(o){let l=o.target;l.removeEventListener("dispose",a);let f=e.get(l);f!==void 0&&(e.delete(l),f.dispose())}function s(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:s}}function xM(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let r=n(i);return r===null&&qo("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function bM(t,e,n,i){let r={},a=new WeakMap;function s(h){let p=h.target;p.index!==null&&e.remove(p.index);for(let _ in p.attributes)e.remove(p.attributes[_]);p.removeEventListener("dispose",s),delete r[p.id];let m=a.get(p);m&&(e.remove(m),a.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,n.memory.geometries--}function o(h,p){return r[p.id]===!0||(p.addEventListener("dispose",s),r[p.id]=!0,n.memory.geometries++),p}function l(h){let p=h.attributes;for(let m in p)e.update(p[m],t.ARRAY_BUFFER)}function f(h){let p=[],m=h.index,_=h.attributes.position,M=0;if(m!==null){let v=m.array;M=m.version;for(let E=0,A=v.length;E<A;E+=3){let F=v[E+0],R=v[E+1],U=v[E+2];p.push(F,R,R,U,U,F)}}else if(_!==void 0){let v=_.array;M=_.version;for(let E=0,A=v.length/3-1;E<A;E+=3){let F=E+0,R=E+1,U=E+2;p.push(F,R,R,U,U,F)}}else return;let b=new(yp(p)?jc:Zc)(p,1);b.version=M;let x=a.get(h);x&&e.remove(x),a.set(h,b)}function u(h){let p=a.get(h);if(p){let m=h.index;m!==null&&p.version<m.version&&f(h)}else f(h);return a.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function _M(t,e,n){let i;function r(p){i=p}let a,s;function o(p){a=p.type,s=p.bytesPerElement}function l(p,m){t.drawElements(i,m,a,p*s),n.update(m,i,1)}function f(p,m,_){_!==0&&(t.drawElementsInstanced(i,m,a,p*s,_),n.update(m,i,_))}function u(p,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,a,p,0,_);let b=0;for(let x=0;x<_;x++)b+=m[x];n.update(b,i,1)}function h(p,m,_,M){if(_===0)return;let b=e.get("WEBGL_multi_draw");if(b===null)for(let x=0;x<p.length;x++)f(p[x]/s,m[x],M[x]);else{b.multiDrawElementsInstancedWEBGL(i,m,0,a,p,0,M,0,_);let x=0;for(let v=0;v<_;v++)x+=m[v]*M[v];n.update(x,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=f,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function MM(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,s,o){switch(n.calls++,s){case t.TRIANGLES:n.triangles+=o*(a/3);break;case t.LINES:n.lines+=o*(a/2);break;case t.LINE_STRIP:n.lines+=o*(a-1);break;case t.LINE_LOOP:n.lines+=o*a;break;case t.POINTS:n.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function gM(t,e,n){let i=new WeakMap,r=new Ii;function a(s,o,l){let f=s.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,p=i.get(o);if(p===void 0||p.count!==h){let T=function(){U.dispose(),i.delete(o),o.removeEventListener("dispose",T)};p!==void 0&&p.texture.dispose();let m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,b=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],E=0;m===!0&&(E=1),_===!0&&(E=2),M===!0&&(E=3);let A=o.attributes.position.count*E,F=1;A>e.maxTextureSize&&(F=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let R=new Float32Array(A*F*4*h),U=new qc(R,A,F,h);U.type=us,U.needsUpdate=!0;let V=E*4;for(let c=0;c<h;c++){let g=b[c],S=x[c],y=v[c],I=A*F*4*c;for(let O=0;O<g.count;O++){let X=O*V;m===!0&&(r.fromBufferAttribute(g,O),R[I+X+0]=r.x,R[I+X+1]=r.y,R[I+X+2]=r.z,R[I+X+3]=0),_===!0&&(r.fromBufferAttribute(S,O),R[I+X+4]=r.x,R[I+X+5]=r.y,R[I+X+6]=r.z,R[I+X+7]=0),M===!0&&(r.fromBufferAttribute(y,O),R[I+X+8]=r.x,R[I+X+9]=r.y,R[I+X+10]=r.z,R[I+X+11]=y.itemSize===4?r.w:1)}}p={count:h,texture:U,size:new cn(A,F)},i.set(o,p),o.addEventListener("dispose",T)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",s.morphTexture,n);else{let m=0;for(let M=0;M<f.length;M++)m+=f[M];let _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(t,"morphTargetBaseInfluence",_),l.getUniforms().setValue(t,"morphTargetInfluences",f)}l.getUniforms().setValue(t,"morphTargetsTexture",p.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",p.size)}return{update:a}}function yM(t,e,n,i){let r=new WeakMap;function a(l){let f=i.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==f&&(e.update(h),r.set(h,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==f&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==f&&(p.update(),r.set(p,f))}return h}function s(){r=new WeakMap}function o(l){let f=l.target;f.removeEventListener("dispose",o),n.remove(f.instanceMatrix),f.instanceColor!==null&&n.remove(f.instanceColor)}return{update:a,dispose:s}}var tx=new kr,B4=new Vl(1,1),nx=new qc,ix=new zu,rx=new Kc,H4=[],N4=[],V4=new Float32Array(16),O4=new Float32Array(9),$4=new Float32Array(4);function ic(t,e,n){let i=t[0];if(i<=0||i>0)return t;let r=e*n,a=H4[r];if(a===void 0&&(a=new Float32Array(r),H4[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=n,t[s].toArray(a,o)}return a}function ji(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Ki(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function th(t,e){let n=N4[e];n===void 0&&(n=new Int32Array(e),N4[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function vM(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function SM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ji(n,e))return;t.uniform2fv(this.addr,e),Ki(n,e)}}function TM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(ji(n,e))return;t.uniform3fv(this.addr,e),Ki(n,e)}}function AM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ji(n,e))return;t.uniform4fv(this.addr,e),Ki(n,e)}}function wM(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(ji(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Ki(n,e)}else{if(ji(n,i))return;$4.set(i),t.uniformMatrix2fv(this.addr,!1,$4),Ki(n,i)}}function DM(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(ji(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Ki(n,e)}else{if(ji(n,i))return;O4.set(i),t.uniformMatrix3fv(this.addr,!1,O4),Ki(n,i)}}function EM(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(ji(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Ki(n,e)}else{if(ji(n,i))return;V4.set(i),t.uniformMatrix4fv(this.addr,!1,V4),Ki(n,i)}}function CM(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function PM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ji(n,e))return;t.uniform2iv(this.addr,e),Ki(n,e)}}function RM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(ji(n,e))return;t.uniform3iv(this.addr,e),Ki(n,e)}}function LM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ji(n,e))return;t.uniform4iv(this.addr,e),Ki(n,e)}}function IM(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function UM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ji(n,e))return;t.uniform2uiv(this.addr,e),Ki(n,e)}}function kM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(ji(n,e))return;t.uniform3uiv(this.addr,e),Ki(n,e)}}function FM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ji(n,e))return;t.uniform4uiv(this.addr,e),Ki(n,e)}}function BM(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let a;this.type===t.SAMPLER_2D_SHADOW?(B4.compareFunction=Md,a=B4):a=tx,n.setTexture2D(e||a,r)}function HM(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||ix,r)}function NM(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||rx,r)}function VM(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||nx,r)}function OM(t){switch(t){case 5126:return vM;case 35664:return SM;case 35665:return TM;case 35666:return AM;case 35674:return wM;case 35675:return DM;case 35676:return EM;case 5124:case 35670:return CM;case 35667:case 35671:return PM;case 35668:case 35672:return RM;case 35669:case 35673:return LM;case 5125:return IM;case 36294:return UM;case 36295:return kM;case 36296:return FM;case 35678:case 36198:case 36298:case 36306:case 35682:return BM;case 35679:case 36299:case 36307:return HM;case 35680:case 36300:case 36308:case 36293:return NM;case 36289:case 36303:case 36311:case 36292:return VM}}function $M(t,e){t.uniform1fv(this.addr,e)}function zM(t,e){let n=ic(e,this.size,2);t.uniform2fv(this.addr,n)}function XM(t,e){let n=ic(e,this.size,3);t.uniform3fv(this.addr,n)}function GM(t,e){let n=ic(e,this.size,4);t.uniform4fv(this.addr,n)}function YM(t,e){let n=ic(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function WM(t,e){let n=ic(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function JM(t,e){let n=ic(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function QM(t,e){t.uniform1iv(this.addr,e)}function qM(t,e){t.uniform2iv(this.addr,e)}function ZM(t,e){t.uniform3iv(this.addr,e)}function jM(t,e){t.uniform4iv(this.addr,e)}function KM(t,e){t.uniform1uiv(this.addr,e)}function eg(t,e){t.uniform2uiv(this.addr,e)}function tg(t,e){t.uniform3uiv(this.addr,e)}function ng(t,e){t.uniform4uiv(this.addr,e)}function ig(t,e,n){let i=this.cache,r=e.length,a=th(n,r);ji(i,a)||(t.uniform1iv(this.addr,a),Ki(i,a));for(let s=0;s!==r;++s)n.setTexture2D(e[s]||tx,a[s])}function rg(t,e,n){let i=this.cache,r=e.length,a=th(n,r);ji(i,a)||(t.uniform1iv(this.addr,a),Ki(i,a));for(let s=0;s!==r;++s)n.setTexture3D(e[s]||ix,a[s])}function ag(t,e,n){let i=this.cache,r=e.length,a=th(n,r);ji(i,a)||(t.uniform1iv(this.addr,a),Ki(i,a));for(let s=0;s!==r;++s)n.setTextureCube(e[s]||rx,a[s])}function sg(t,e,n){let i=this.cache,r=e.length,a=th(n,r);ji(i,a)||(t.uniform1iv(this.addr,a),Ki(i,a));for(let s=0;s!==r;++s)n.setTexture2DArray(e[s]||nx,a[s])}function og(t){switch(t){case 5126:return $M;case 35664:return zM;case 35665:return XM;case 35666:return GM;case 35674:return YM;case 35675:return WM;case 35676:return JM;case 5124:case 35670:return QM;case 35667:case 35671:return qM;case 35668:case 35672:return ZM;case 35669:case 35673:return jM;case 5125:return KM;case 36294:return eg;case 36295:return tg;case 36296:return ng;case 35678:case 36198:case 36298:case 36306:case 35682:return ig;case 35679:case 36299:case 36307:return rg;case 35680:case 36300:case 36308:case 36293:return ag;case 36289:case 36303:case 36311:case 36292:return sg}}var Lp=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=OM(n.type)}},Ip=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=og(n.type)}},Up=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,n[o.id],i)}}},Rp=/(\w+)(\])?(\[|\.)?/g;function z4(t,e){t.seq.push(e),t.map[e.id]=e}function lg(t,e,n){let i=t.name,r=i.length;for(Rp.lastIndex=0;;){let a=Rp.exec(i),s=Rp.lastIndex,o=a[1],l=a[2]==="]",f=a[3];if(l&&(o=o|0),f===void 0||f==="["&&s+2===r){z4(n,f===void 0?new Lp(o,t,e):new Ip(o,t,e));break}else{let h=n.map[o];h===void 0&&(h=new Up(o),z4(n,h)),n=h}}}var nc=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(n,r),s=e.getUniformLocation(n,a.name);lg(a,s,this)}}setValue(e,n,i,r){let a=this.map[n];a!==void 0&&a.setValue(e,i,r)}setOptional(e,n,i){let r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let a=0,s=n.length;a!==s;++a){let o=n[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in n&&i.push(s)}return i}};function X4(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var fg=37297,cg=0;function dg(t,e){let n=t.split(`
`),i=[],r=Math.max(e-6,0),a=Math.min(e+6,n.length);for(let s=r;s<a;s++){let o=s+1;i.push(`${o===e?">":" "} ${o}: ${n[s]}`)}return i.join(`
`)}var G4=new Lt;function ug(t){bn._getMatrix(G4,bn.workingColorSpace,t);let e=`mat3( ${G4.elements.map(n=>n.toFixed(4))} )`;switch(bn.getTransfer(t)){case Wc:return[e,"LinearTransferOETF"];case kn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Y4(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=t.getShaderInfoLog(e).trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+dg(t.getShaderSource(e),s)}else return r}function hg(t,e){let n=ug(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function pg(t,e){let n;switch(e){case a4:n="Linear";break;case s4:n="Reinhard";break;case o4:n="Cineon";break;case l4:n="ACESFilmic";break;case c4:n="AgX";break;case d4:n="Neutral";break;case f4:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var j0=new te;function mg(){bn.getLuminanceCoefficients(j0);let t=j0.x.toFixed(4),e=j0.y.toFixed(4),n=j0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xg(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gd).join(`
`)}function bg(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function _g(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let a=t.getActiveAttrib(e,r),s=a.name,o=1;a.type===t.FLOAT_MAT2&&(o=2),a.type===t.FLOAT_MAT3&&(o=3),a.type===t.FLOAT_MAT4&&(o=4),n[s]={type:a.type,location:t.getAttribLocation(e,s),locationSize:o}}return n}function gd(t){return t!==""}function W4(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function J4(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Mg=/^[ \t]*#include +<([\w\d./]+)>/gm;function kp(t){return t.replace(Mg,yg)}var gg=new Map;function yg(t,e){let n=Wt[e];if(n===void 0){let i=gg.get(e);if(i!==void 0)n=Wt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return kp(n)}var vg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Q4(t){return t.replace(vg,Sg)}function Sg(t,e,n,i){let r="";for(let a=parseInt(e);a<parseInt(n);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function q4(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Tg(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===rp?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===H3?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Ls&&(e="SHADOWMAP_TYPE_VSM"),e}function Ag(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case zl:case Xl:e="ENVMAP_TYPE_CUBE";break;case ud:e="ENVMAP_TYPE_CUBE_UV";break}return e}function wg(t){let e="ENVMAP_MODE_REFLECTION";return t.envMap&&t.envMapMode===Xl&&(e="ENVMAP_MODE_REFRACTION"),e}function Dg(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case op:e="ENVMAP_BLENDING_MULTIPLY";break;case i4:e="ENVMAP_BLENDING_MIX";break;case r4:e="ENVMAP_BLENDING_ADD";break}return e}function Eg(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function Cg(t,e,n,i){let r=t.getContext(),a=n.defines,s=n.vertexShader,o=n.fragmentShader,l=Tg(n),f=Ag(n),u=wg(n),h=Dg(n),p=Eg(n),m=xg(n),_=bg(a),M=r.createProgram(),b,x,v=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(b=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(gd).join(`
`),b.length>0&&(b+=`
`),x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(gd).join(`
`),x.length>0&&(x+=`
`)):(b=[q4(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gd).join(`
`),x=[q4(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.envMap?"#define "+u:"",n.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Mo?"#define TONE_MAPPING":"",n.toneMapping!==Mo?Wt.tonemapping_pars_fragment:"",n.toneMapping!==Mo?pg("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,hg("linearToOutputTexel",n.outputColorSpace),mg(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(gd).join(`
`)),s=kp(s),s=W4(s,n),s=J4(s,n),o=kp(o),o=W4(o,n),o=J4(o,n),s=Q4(s),o=Q4(o),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,b=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,x=["#define varying in",n.glslVersion===_p?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===_p?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let E=v+b+s,A=v+x+o,F=X4(r,r.VERTEX_SHADER,E),R=X4(r,r.FRAGMENT_SHADER,A);r.attachShader(M,F),r.attachShader(M,R),n.index0AttributeName!==void 0?r.bindAttribLocation(M,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(M,0,"position"),r.linkProgram(M);function U(g){if(t.debug.checkShaderErrors){let S=r.getProgramInfoLog(M).trim(),y=r.getShaderInfoLog(F).trim(),I=r.getShaderInfoLog(R).trim(),O=!0,X=!0;if(r.getProgramParameter(M,r.LINK_STATUS)===!1)if(O=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,M,F,R);else{let Z=Y4(r,F,"vertex"),J=Y4(r,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(M,r.VALIDATE_STATUS)+`

Material Name: `+g.name+`
Material Type: `+g.type+`

Program Info Log: `+S+`
`+Z+`
`+J)}else S!==""?console.warn("THREE.WebGLProgram: Program Info Log:",S):(y===""||I==="")&&(X=!1);X&&(g.diagnostics={runnable:O,programLog:S,vertexShader:{log:y,prefix:b},fragmentShader:{log:I,prefix:x}})}r.deleteShader(F),r.deleteShader(R),V=new nc(r,M),T=_g(r,M)}let V;this.getUniforms=function(){return V===void 0&&U(this),V};let T;this.getAttributes=function(){return T===void 0&&U(this),T};let c=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return c===!1&&(c=r.getProgramParameter(M,fg)),c},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(M),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=cg++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=F,this.fragmentShader=R,this}var Pg=0,Fp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new Bp(e),n.set(e,i)),i}},Bp=class{constructor(e){this.id=Pg++,this.code=e,this.usedTimes=0}};function Rg(t,e,n,i,r,a,s){let o=new Yf,l=new Fp,f=new Set,u=[],h=r.logarithmicDepthBuffer,p=r.vertexTextures,m=r.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(T){return f.add(T),T===0?"uv":`uv${T}`}function b(T,c,g,S,y){let I=S.fog,O=y.geometry,X=T.isMeshStandardMaterial?S.environment:null,Z=(T.isMeshStandardMaterial?n:e).get(T.envMap||X),J=Z&&Z.mapping===ud?Z.image.height:null,me=_[T.type];T.precision!==null&&(m=r.getMaxPrecision(T.precision),m!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",m,"instead."));let Ee=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,we=Ee!==void 0?Ee.length:0,ye=0;O.morphAttributes.position!==void 0&&(ye=1),O.morphAttributes.normal!==void 0&&(ye=2),O.morphAttributes.color!==void 0&&(ye=3);let Kt,ce,Te,ze;if(me){let Un=Bs[me];Kt=Un.vertexShader,ce=Un.fragmentShader}else Kt=T.vertexShader,ce=T.fragmentShader,l.update(T),Te=l.getVertexShaderID(T),ze=l.getFragmentShaderID(T);let Pe=t.getRenderTarget(),ct=t.state.buffers.depth.getReversed(),At=y.isInstancedMesh===!0,et=y.isBatchedMesh===!0,Ln=!!T.map,On=!!T.matcap,Zt=!!Z,G=!!T.aoMap,jr=!!T.lightMap,Gt=!!T.bumpMap,Pt=!!T.normalMap,lt=!!T.displacementMap,In=!!T.emissiveMap,tt=!!T.metalnessMap,H=!!T.roughnessMap,w=T.anisotropy>0,ie=T.clearcoat>0,N=T.dispersion>0,Y=T.iridescence>0,j=T.sheen>0,pe=T.transmission>0,_e=w&&!!T.anisotropyMap,Se=ie&&!!T.clearcoatMap,nt=ie&&!!T.clearcoatNormalMap,ve=ie&&!!T.clearcoatRoughnessMap,ke=Y&&!!T.iridescenceMap,dt=Y&&!!T.iridescenceThicknessMap,Mt=j&&!!T.sheenColorMap,Ye=j&&!!T.sheenRoughnessMap,dn=!!T.specularMap,Yt=!!T.specularColorMap,Jn=!!T.specularIntensityMap,q=pe&&!!T.transmissionMap,He=pe&&!!T.thicknessMap,fe=!!T.gradientMap,Me=!!T.alphaMap,Ge=T.alphaTest>0,Xe=!!T.alphaHash,Ot=!!T.extensions,Ri=Mo;T.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(Ri=t.toneMapping);let br={shaderID:me,shaderType:T.type,shaderName:T.name,vertexShader:Kt,fragmentShader:ce,defines:T.defines,customVertexShaderID:Te,customFragmentShaderID:ze,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:m,batching:et,batchingColor:et&&y._colorsTexture!==null,instancing:At,instancingColor:At&&y.instanceColor!==null,instancingMorph:At&&y.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Pe===null?t.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:Bl,alphaToCoverage:!!T.alphaToCoverage,map:Ln,matcap:On,envMap:Zt,envMapMode:Zt&&Z.mapping,envMapCubeUVHeight:J,aoMap:G,lightMap:jr,bumpMap:Gt,normalMap:Pt,displacementMap:p&&lt,emissiveMap:In,normalMapObjectSpace:Pt&&T.normalMapType===x4,normalMapTangentSpace:Pt&&T.normalMapType===m4,metalnessMap:tt,roughnessMap:H,anisotropy:w,anisotropyMap:_e,clearcoat:ie,clearcoatMap:Se,clearcoatNormalMap:nt,clearcoatRoughnessMap:ve,dispersion:N,iridescence:Y,iridescenceMap:ke,iridescenceThicknessMap:dt,sheen:j,sheenColorMap:Mt,sheenRoughnessMap:Ye,specularMap:dn,specularColorMap:Yt,specularIntensityMap:Jn,transmission:pe,transmissionMap:q,thicknessMap:He,gradientMap:fe,opaque:T.transparent===!1&&T.blending===kl&&T.alphaToCoverage===!1,alphaMap:Me,alphaTest:Ge,alphaHash:Xe,combine:T.combine,mapUv:Ln&&M(T.map.channel),aoMapUv:G&&M(T.aoMap.channel),lightMapUv:jr&&M(T.lightMap.channel),bumpMapUv:Gt&&M(T.bumpMap.channel),normalMapUv:Pt&&M(T.normalMap.channel),displacementMapUv:lt&&M(T.displacementMap.channel),emissiveMapUv:In&&M(T.emissiveMap.channel),metalnessMapUv:tt&&M(T.metalnessMap.channel),roughnessMapUv:H&&M(T.roughnessMap.channel),anisotropyMapUv:_e&&M(T.anisotropyMap.channel),clearcoatMapUv:Se&&M(T.clearcoatMap.channel),clearcoatNormalMapUv:nt&&M(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&M(T.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&M(T.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&M(T.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&M(T.sheenColorMap.channel),sheenRoughnessMapUv:Ye&&M(T.sheenRoughnessMap.channel),specularMapUv:dn&&M(T.specularMap.channel),specularColorMapUv:Yt&&M(T.specularColorMap.channel),specularIntensityMapUv:Jn&&M(T.specularIntensityMap.channel),transmissionMapUv:q&&M(T.transmissionMap.channel),thicknessMapUv:He&&M(T.thicknessMap.channel),alphaMapUv:Me&&M(T.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Pt||w),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!O.attributes.uv&&(Ln||Me),fog:!!I,useFog:T.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ct,skinning:y.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:ye,numDirLights:c.directional.length,numPointLights:c.point.length,numSpotLights:c.spot.length,numSpotLightMaps:c.spotLightMap.length,numRectAreaLights:c.rectArea.length,numHemiLights:c.hemi.length,numDirLightShadows:c.directionalShadowMap.length,numPointLightShadows:c.pointShadowMap.length,numSpotLightShadows:c.spotShadowMap.length,numSpotLightShadowsWithMaps:c.numSpotLightShadowsWithMaps,numLightProbes:c.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:T.dithering,shadowMapEnabled:t.shadowMap.enabled&&g.length>0,shadowMapType:t.shadowMap.type,toneMapping:Ri,decodeVideoTexture:Ln&&T.map.isVideoTexture===!0&&bn.getTransfer(T.map.colorSpace)===kn,decodeVideoTextureEmissive:In&&T.emissiveMap.isVideoTexture===!0&&bn.getTransfer(T.emissiveMap.colorSpace)===kn,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Is,flipSided:T.side===Br,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ot&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&T.extensions.multiDraw===!0||et)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return br.vertexUv1s=f.has(1),br.vertexUv2s=f.has(2),br.vertexUv3s=f.has(3),f.clear(),br}function x(T){let c=[];if(T.shaderID?c.push(T.shaderID):(c.push(T.customVertexShaderID),c.push(T.customFragmentShaderID)),T.defines!==void 0)for(let g in T.defines)c.push(g),c.push(T.defines[g]);return T.isRawShaderMaterial===!1&&(v(c,T),E(c,T),c.push(t.outputColorSpace)),c.push(T.customProgramCacheKey),c.join()}function v(T,c){T.push(c.precision),T.push(c.outputColorSpace),T.push(c.envMapMode),T.push(c.envMapCubeUVHeight),T.push(c.mapUv),T.push(c.alphaMapUv),T.push(c.lightMapUv),T.push(c.aoMapUv),T.push(c.bumpMapUv),T.push(c.normalMapUv),T.push(c.displacementMapUv),T.push(c.emissiveMapUv),T.push(c.metalnessMapUv),T.push(c.roughnessMapUv),T.push(c.anisotropyMapUv),T.push(c.clearcoatMapUv),T.push(c.clearcoatNormalMapUv),T.push(c.clearcoatRoughnessMapUv),T.push(c.iridescenceMapUv),T.push(c.iridescenceThicknessMapUv),T.push(c.sheenColorMapUv),T.push(c.sheenRoughnessMapUv),T.push(c.specularMapUv),T.push(c.specularColorMapUv),T.push(c.specularIntensityMapUv),T.push(c.transmissionMapUv),T.push(c.thicknessMapUv),T.push(c.combine),T.push(c.fogExp2),T.push(c.sizeAttenuation),T.push(c.morphTargetsCount),T.push(c.morphAttributeCount),T.push(c.numDirLights),T.push(c.numPointLights),T.push(c.numSpotLights),T.push(c.numSpotLightMaps),T.push(c.numHemiLights),T.push(c.numRectAreaLights),T.push(c.numDirLightShadows),T.push(c.numPointLightShadows),T.push(c.numSpotLightShadows),T.push(c.numSpotLightShadowsWithMaps),T.push(c.numLightProbes),T.push(c.shadowMapType),T.push(c.toneMapping),T.push(c.numClippingPlanes),T.push(c.numClipIntersection),T.push(c.depthPacking)}function E(T,c){o.disableAll(),c.supportsVertexTextures&&o.enable(0),c.instancing&&o.enable(1),c.instancingColor&&o.enable(2),c.instancingMorph&&o.enable(3),c.matcap&&o.enable(4),c.envMap&&o.enable(5),c.normalMapObjectSpace&&o.enable(6),c.normalMapTangentSpace&&o.enable(7),c.clearcoat&&o.enable(8),c.iridescence&&o.enable(9),c.alphaTest&&o.enable(10),c.vertexColors&&o.enable(11),c.vertexAlphas&&o.enable(12),c.vertexUv1s&&o.enable(13),c.vertexUv2s&&o.enable(14),c.vertexUv3s&&o.enable(15),c.vertexTangents&&o.enable(16),c.anisotropy&&o.enable(17),c.alphaHash&&o.enable(18),c.batching&&o.enable(19),c.dispersion&&o.enable(20),c.batchingColor&&o.enable(21),T.push(o.mask),o.disableAll(),c.fog&&o.enable(0),c.useFog&&o.enable(1),c.flatShading&&o.enable(2),c.logarithmicDepthBuffer&&o.enable(3),c.reverseDepthBuffer&&o.enable(4),c.skinning&&o.enable(5),c.morphTargets&&o.enable(6),c.morphNormals&&o.enable(7),c.morphColors&&o.enable(8),c.premultipliedAlpha&&o.enable(9),c.shadowMapEnabled&&o.enable(10),c.doubleSided&&o.enable(11),c.flipSided&&o.enable(12),c.useDepthPacking&&o.enable(13),c.dithering&&o.enable(14),c.transmission&&o.enable(15),c.sheen&&o.enable(16),c.opaque&&o.enable(17),c.pointsUvs&&o.enable(18),c.decodeVideoTexture&&o.enable(19),c.decodeVideoTextureEmissive&&o.enable(20),c.alphaToCoverage&&o.enable(21),T.push(o.mask)}function A(T){let c=_[T.type],g;if(c){let S=Bs[c];g=C4.clone(S.uniforms)}else g=T.uniforms;return g}function F(T,c){let g;for(let S=0,y=u.length;S<y;S++){let I=u[S];if(I.cacheKey===c){g=I,++g.usedTimes;break}}return g===void 0&&(g=new Cg(t,c,T,a),u.push(g)),g}function R(T){if(--T.usedTimes===0){let c=u.indexOf(T);u[c]=u[u.length-1],u.pop(),T.destroy()}}function U(T){l.remove(T)}function V(){l.dispose()}return{getParameters:b,getProgramCacheKey:x,getUniforms:A,acquireProgram:F,releaseProgram:R,releaseShaderCache:U,programs:u,dispose:V}}function Lg(){let t=new WeakMap;function e(s){return t.has(s)}function n(s){let o=t.get(s);return o===void 0&&(o={},t.set(s,o)),o}function i(s){t.delete(s)}function r(s,o,l){t.get(s)[o]=l}function a(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:a}}function Ig(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Z4(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function j4(){let t=[],e=0,n=[],i=[],r=[];function a(){e=0,n.length=0,i.length=0,r.length=0}function s(h,p,m,_,M,b){let x=t[e];return x===void 0?(x={id:h.id,object:h,geometry:p,material:m,groupOrder:_,renderOrder:h.renderOrder,z:M,group:b},t[e]=x):(x.id=h.id,x.object=h,x.geometry=p,x.material=m,x.groupOrder=_,x.renderOrder=h.renderOrder,x.z=M,x.group=b),e++,x}function o(h,p,m,_,M,b){let x=s(h,p,m,_,M,b);m.transmission>0?i.push(x):m.transparent===!0?r.push(x):n.push(x)}function l(h,p,m,_,M,b){let x=s(h,p,m,_,M,b);m.transmission>0?i.unshift(x):m.transparent===!0?r.unshift(x):n.unshift(x)}function f(h,p){n.length>1&&n.sort(h||Ig),i.length>1&&i.sort(p||Z4),r.length>1&&r.sort(p||Z4)}function u(){for(let h=e,p=t.length;h<p;h++){let m=t[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:r,init:a,push:o,unshift:l,finish:u,sort:f}}function Ug(){let t=new WeakMap;function e(i,r){let a=t.get(i),s;return a===void 0?(s=new j4,t.set(i,[s])):r>=a.length?(s=new j4,a.push(s)):s=a[r],s}function n(){t=new WeakMap}return{get:e,dispose:n}}function kg(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new te,color:new en};break;case"SpotLight":n={position:new te,direction:new te,color:new en,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new te,color:new en,distance:0,decay:0};break;case"HemisphereLight":n={direction:new te,skyColor:new en,groundColor:new en};break;case"RectAreaLight":n={color:new en,position:new te,halfWidth:new te,halfHeight:new te};break}return t[e.id]=n,n}}}function Fg(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new cn};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new cn};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new cn,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var Bg=0;function Hg(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Ng(t){let e=new kg,n=Fg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)i.probe.push(new te);let r=new te,a=new Sn,s=new Sn;function o(f){let u=0,h=0,p=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let m=0,_=0,M=0,b=0,x=0,v=0,E=0,A=0,F=0,R=0,U=0;f.sort(Hg);for(let T=0,c=f.length;T<c;T++){let g=f[T],S=g.color,y=g.intensity,I=g.distance,O=g.shadow&&g.shadow.map?g.shadow.map.texture:null;if(g.isAmbientLight)u+=S.r*y,h+=S.g*y,p+=S.b*y;else if(g.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(g.sh.coefficients[X],y);U++}else if(g.isDirectionalLight){let X=e.get(g);if(X.color.copy(g.color).multiplyScalar(g.intensity),g.castShadow){let Z=g.shadow,J=n.get(g);J.shadowIntensity=Z.intensity,J.shadowBias=Z.bias,J.shadowNormalBias=Z.normalBias,J.shadowRadius=Z.radius,J.shadowMapSize=Z.mapSize,i.directionalShadow[m]=J,i.directionalShadowMap[m]=O,i.directionalShadowMatrix[m]=g.shadow.matrix,v++}i.directional[m]=X,m++}else if(g.isSpotLight){let X=e.get(g);X.position.setFromMatrixPosition(g.matrixWorld),X.color.copy(S).multiplyScalar(y),X.distance=I,X.coneCos=Math.cos(g.angle),X.penumbraCos=Math.cos(g.angle*(1-g.penumbra)),X.decay=g.decay,i.spot[M]=X;let Z=g.shadow;if(g.map&&(i.spotLightMap[F]=g.map,F++,Z.updateMatrices(g),g.castShadow&&R++),i.spotLightMatrix[M]=Z.matrix,g.castShadow){let J=n.get(g);J.shadowIntensity=Z.intensity,J.shadowBias=Z.bias,J.shadowNormalBias=Z.normalBias,J.shadowRadius=Z.radius,J.shadowMapSize=Z.mapSize,i.spotShadow[M]=J,i.spotShadowMap[M]=O,A++}M++}else if(g.isRectAreaLight){let X=e.get(g);X.color.copy(S).multiplyScalar(y),X.halfWidth.set(g.width*.5,0,0),X.halfHeight.set(0,g.height*.5,0),i.rectArea[b]=X,b++}else if(g.isPointLight){let X=e.get(g);if(X.color.copy(g.color).multiplyScalar(g.intensity),X.distance=g.distance,X.decay=g.decay,g.castShadow){let Z=g.shadow,J=n.get(g);J.shadowIntensity=Z.intensity,J.shadowBias=Z.bias,J.shadowNormalBias=Z.normalBias,J.shadowRadius=Z.radius,J.shadowMapSize=Z.mapSize,J.shadowCameraNear=Z.camera.near,J.shadowCameraFar=Z.camera.far,i.pointShadow[_]=J,i.pointShadowMap[_]=O,i.pointShadowMatrix[_]=g.shadow.matrix,E++}i.point[_]=X,_++}else if(g.isHemisphereLight){let X=e.get(g);X.skyColor.copy(g.color).multiplyScalar(y),X.groundColor.copy(g.groundColor).multiplyScalar(y),i.hemi[x]=X,x++}}b>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ie.LTC_FLOAT_1,i.rectAreaLTC2=Ie.LTC_FLOAT_2):(i.rectAreaLTC1=Ie.LTC_HALF_1,i.rectAreaLTC2=Ie.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=p;let V=i.hash;(V.directionalLength!==m||V.pointLength!==_||V.spotLength!==M||V.rectAreaLength!==b||V.hemiLength!==x||V.numDirectionalShadows!==v||V.numPointShadows!==E||V.numSpotShadows!==A||V.numSpotMaps!==F||V.numLightProbes!==U)&&(i.directional.length=m,i.spot.length=M,i.rectArea.length=b,i.point.length=_,i.hemi.length=x,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=A,i.spotShadowMap.length=A,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=A+F-R,i.spotLightMap.length=F,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=U,V.directionalLength=m,V.pointLength=_,V.spotLength=M,V.rectAreaLength=b,V.hemiLength=x,V.numDirectionalShadows=v,V.numPointShadows=E,V.numSpotShadows=A,V.numSpotMaps=F,V.numLightProbes=U,i.version=Bg++)}function l(f,u){let h=0,p=0,m=0,_=0,M=0,b=u.matrixWorldInverse;for(let x=0,v=f.length;x<v;x++){let E=f[x];if(E.isDirectionalLight){let A=i.directional[h];A.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(b),h++}else if(E.isSpotLight){let A=i.spot[m];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(b),A.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(b),m++}else if(E.isRectAreaLight){let A=i.rectArea[_];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(b),s.identity(),a.copy(E.matrixWorld),a.premultiply(b),s.extractRotation(a),A.halfWidth.set(E.width*.5,0,0),A.halfHeight.set(0,E.height*.5,0),A.halfWidth.applyMatrix4(s),A.halfHeight.applyMatrix4(s),_++}else if(E.isPointLight){let A=i.point[p];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(b),p++}else if(E.isHemisphereLight){let A=i.hemi[M];A.direction.setFromMatrixPosition(E.matrixWorld),A.direction.transformDirection(b),M++}}}return{setup:o,setupView:l,state:i}}function K4(t){let e=new Ng(t),n=[],i=[];function r(u){f.camera=u,n.length=0,i.length=0}function a(u){n.push(u)}function s(u){i.push(u)}function o(){e.setup(n)}function l(u){e.setupView(n,u)}let f={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:f,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:s}}function Vg(t){let e=new WeakMap;function n(r,a=0){let s=e.get(r),o;return s===void 0?(o=new K4(t),e.set(r,[o])):a>=s.length?(o=new K4(t),s.push(o)):o=s[a],o}function i(){e=new WeakMap}return{get:n,dispose:i}}var Og=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$g=`uniform sampler2D shadow_pass;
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
}`;function zg(t,e,n){let i=new ed,r=new cn,a=new cn,s=new Ii,o=new qu({depthPacking:p4}),l=new Zu,f={},u=n.maxTextureSize,h={[ho]:Br,[Br]:ho,[Is]:Is},p=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new cn},radius:{value:4}},vertexShader:Og,fragmentShader:$g}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let _=new Ni;_.setAttribute("position",new Hi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Tn(_,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rp;let x=this.type;this.render=function(R,U,V){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||R.length===0)return;let T=t.getRenderTarget(),c=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),S=t.state;S.setBlending(_o),S.buffers.color.setClear(1,1,1,1),S.buffers.depth.setTest(!0),S.setScissorTest(!1);let y=x!==Ls&&this.type===Ls,I=x===Ls&&this.type!==Ls;for(let O=0,X=R.length;O<X;O++){let Z=R[O],J=Z.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;r.copy(J.mapSize);let me=J.getFrameExtents();if(r.multiply(me),a.copy(J.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(a.x=Math.floor(u/me.x),r.x=a.x*me.x,J.mapSize.x=a.x),r.y>u&&(a.y=Math.floor(u/me.y),r.y=a.y*me.y,J.mapSize.y=a.y)),J.map===null||y===!0||I===!0){let we=this.type!==Ls?{minFilter:ea,magFilter:ea}:{};J.map!==null&&J.map.dispose(),J.map=new Na(r.x,r.y,we),J.map.texture.name=Z.name+".shadowMap",J.camera.updateProjectionMatrix()}t.setRenderTarget(J.map),t.clear();let Ee=J.getViewportCount();for(let we=0;we<Ee;we++){let ye=J.getViewport(we);s.set(a.x*ye.x,a.y*ye.y,a.x*ye.z,a.y*ye.w),S.viewport(s),J.updateMatrices(Z,we),i=J.getFrustum(),A(U,V,J.camera,Z,this.type)}J.isPointLightShadow!==!0&&this.type===Ls&&v(J,V),J.needsUpdate=!1}x=this.type,b.needsUpdate=!1,t.setRenderTarget(T,c,g)};function v(R,U){let V=e.update(M);p.defines.VSM_SAMPLES!==R.blurSamples&&(p.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Na(r.x,r.y)),p.uniforms.shadow_pass.value=R.map.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,t.setRenderTarget(R.mapPass),t.clear(),t.renderBufferDirect(U,null,V,p,M,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,t.setRenderTarget(R.map),t.clear(),t.renderBufferDirect(U,null,V,m,M,null)}function E(R,U,V,T){let c=null,g=V.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(g!==void 0)c=g;else if(c=V.isPointLight===!0?l:o,t.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){let S=c.uuid,y=U.uuid,I=f[S];I===void 0&&(I={},f[S]=I);let O=I[y];O===void 0&&(O=c.clone(),I[y]=O,U.addEventListener("dispose",F)),c=O}if(c.visible=U.visible,c.wireframe=U.wireframe,T===Ls?c.side=U.shadowSide!==null?U.shadowSide:U.side:c.side=U.shadowSide!==null?U.shadowSide:h[U.side],c.alphaMap=U.alphaMap,c.alphaTest=U.alphaTest,c.map=U.map,c.clipShadows=U.clipShadows,c.clippingPlanes=U.clippingPlanes,c.clipIntersection=U.clipIntersection,c.displacementMap=U.displacementMap,c.displacementScale=U.displacementScale,c.displacementBias=U.displacementBias,c.wireframeLinewidth=U.wireframeLinewidth,c.linewidth=U.linewidth,V.isPointLight===!0&&c.isMeshDistanceMaterial===!0){let S=t.properties.get(c);S.light=V}return c}function A(R,U,V,T,c){if(R.visible===!1)return;if(R.layers.test(U.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&c===Ls)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,R.matrixWorld);let y=e.update(R),I=R.material;if(Array.isArray(I)){let O=y.groups;for(let X=0,Z=O.length;X<Z;X++){let J=O[X],me=I[J.materialIndex];if(me&&me.visible){let Ee=E(R,me,T,c);R.onBeforeShadow(t,R,U,V,y,Ee,J),t.renderBufferDirect(V,null,y,Ee,R,J),R.onAfterShadow(t,R,U,V,y,Ee,J)}}}else if(I.visible){let O=E(R,I,T,c);R.onBeforeShadow(t,R,U,V,y,O,null),t.renderBufferDirect(V,null,y,O,R,null),R.onAfterShadow(t,R,U,V,y,O,null)}}let S=R.children;for(let y=0,I=S.length;y<I;y++)A(S[y],U,V,T,c)}function F(R){R.target.removeEventListener("dispose",F);for(let V in f){let T=f[V],c=R.target.uuid;c in T&&(T[c].dispose(),delete T[c])}}}var Xg={[l0]:Qf,[f0]:u0,[c0]:h0,[po]:d0,[Qf]:l0,[u0]:f0,[h0]:c0,[d0]:po};function Gg(t,e){function n(){let q=!1,He=new Ii,fe=null,Me=new Ii(0,0,0,0);return{setMask:function(Ge){fe!==Ge&&!q&&(t.colorMask(Ge,Ge,Ge,Ge),fe=Ge)},setLocked:function(Ge){q=Ge},setClear:function(Ge,Xe,Ot,Ri,br){br===!0&&(Ge*=Ri,Xe*=Ri,Ot*=Ri),He.set(Ge,Xe,Ot,Ri),Me.equals(He)===!1&&(t.clearColor(Ge,Xe,Ot,Ri),Me.copy(He))},reset:function(){q=!1,fe=null,Me.set(-1,0,0,0)}}}function i(){let q=!1,He=!1,fe=null,Me=null,Ge=null;return{setReversed:function(Xe){if(He!==Xe){let Ot=e.get("EXT_clip_control");He?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT);let Ri=Ge;Ge=null,this.setClear(Ri)}He=Xe},getReversed:function(){return He},setTest:function(Xe){Xe?Pe(t.DEPTH_TEST):ct(t.DEPTH_TEST)},setMask:function(Xe){fe!==Xe&&!q&&(t.depthMask(Xe),fe=Xe)},setFunc:function(Xe){if(He&&(Xe=Xg[Xe]),Me!==Xe){switch(Xe){case l0:t.depthFunc(t.NEVER);break;case Qf:t.depthFunc(t.ALWAYS);break;case f0:t.depthFunc(t.LESS);break;case po:t.depthFunc(t.LEQUAL);break;case c0:t.depthFunc(t.EQUAL);break;case d0:t.depthFunc(t.GEQUAL);break;case u0:t.depthFunc(t.GREATER);break;case h0:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Me=Xe}},setLocked:function(Xe){q=Xe},setClear:function(Xe){Ge!==Xe&&(He&&(Xe=1-Xe),t.clearDepth(Xe),Ge=Xe)},reset:function(){q=!1,fe=null,Me=null,Ge=null,He=!1}}}function r(){let q=!1,He=null,fe=null,Me=null,Ge=null,Xe=null,Ot=null,Ri=null,br=null;return{setTest:function(Un){q||(Un?Pe(t.STENCIL_TEST):ct(t.STENCIL_TEST))},setMask:function(Un){He!==Un&&!q&&(t.stencilMask(Un),He=Un)},setFunc:function(Un,os,ro){(fe!==Un||Me!==os||Ge!==ro)&&(t.stencilFunc(Un,os,ro),fe=Un,Me=os,Ge=ro)},setOp:function(Un,os,ro){(Xe!==Un||Ot!==os||Ri!==ro)&&(t.stencilOp(Un,os,ro),Xe=Un,Ot=os,Ri=ro)},setLocked:function(Un){q=Un},setClear:function(Un){br!==Un&&(t.clearStencil(Un),br=Un)},reset:function(){q=!1,He=null,fe=null,Me=null,Ge=null,Xe=null,Ot=null,Ri=null,br=null}}}let a=new n,s=new i,o=new r,l=new WeakMap,f=new WeakMap,u={},h={},p=new WeakMap,m=[],_=null,M=!1,b=null,x=null,v=null,E=null,A=null,F=null,R=null,U=new en(0,0,0),V=0,T=!1,c=null,g=null,S=null,y=null,I=null,O=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,Z=0,J=t.getParameter(t.VERSION);J.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(J)[1]),X=Z>=1):J.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),X=Z>=2);let me=null,Ee={},we=t.getParameter(t.SCISSOR_BOX),ye=t.getParameter(t.VIEWPORT),Kt=new Ii().fromArray(we),ce=new Ii().fromArray(ye);function Te(q,He,fe,Me){let Ge=new Uint8Array(4),Xe=t.createTexture();t.bindTexture(q,Xe),t.texParameteri(q,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(q,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ot=0;Ot<fe;Ot++)q===t.TEXTURE_3D||q===t.TEXTURE_2D_ARRAY?t.texImage3D(He,0,t.RGBA,1,1,Me,0,t.RGBA,t.UNSIGNED_BYTE,Ge):t.texImage2D(He+Ot,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Ge);return Xe}let ze={};ze[t.TEXTURE_2D]=Te(t.TEXTURE_2D,t.TEXTURE_2D,1),ze[t.TEXTURE_CUBE_MAP]=Te(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ze[t.TEXTURE_2D_ARRAY]=Te(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ze[t.TEXTURE_3D]=Te(t.TEXTURE_3D,t.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),Pe(t.DEPTH_TEST),s.setFunc(po),Gt(!1),Pt(ip),Pe(t.CULL_FACE),G(_o);function Pe(q){u[q]!==!0&&(t.enable(q),u[q]=!0)}function ct(q){u[q]!==!1&&(t.disable(q),u[q]=!1)}function At(q,He){return h[q]!==He?(t.bindFramebuffer(q,He),h[q]=He,q===t.DRAW_FRAMEBUFFER&&(h[t.FRAMEBUFFER]=He),q===t.FRAMEBUFFER&&(h[t.DRAW_FRAMEBUFFER]=He),!0):!1}function et(q,He){let fe=m,Me=!1;if(q){fe=p.get(He),fe===void 0&&(fe=[],p.set(He,fe));let Ge=q.textures;if(fe.length!==Ge.length||fe[0]!==t.COLOR_ATTACHMENT0){for(let Xe=0,Ot=Ge.length;Xe<Ot;Xe++)fe[Xe]=t.COLOR_ATTACHMENT0+Xe;fe.length=Ge.length,Me=!0}}else fe[0]!==t.BACK&&(fe[0]=t.BACK,Me=!0);Me&&t.drawBuffers(fe)}function Ln(q){return _!==q?(t.useProgram(q),_=q,!0):!1}let On={[zo]:t.FUNC_ADD,[V3]:t.FUNC_SUBTRACT,[O3]:t.FUNC_REVERSE_SUBTRACT};On[$3]=t.MIN,On[z3]=t.MAX;let Zt={[X3]:t.ZERO,[G3]:t.ONE,[Y3]:t.SRC_COLOR,[Bu]:t.SRC_ALPHA,[j3]:t.SRC_ALPHA_SATURATE,[q3]:t.DST_COLOR,[J3]:t.DST_ALPHA,[W3]:t.ONE_MINUS_SRC_COLOR,[Hu]:t.ONE_MINUS_SRC_ALPHA,[Z3]:t.ONE_MINUS_DST_COLOR,[Q3]:t.ONE_MINUS_DST_ALPHA,[K3]:t.CONSTANT_COLOR,[e4]:t.ONE_MINUS_CONSTANT_COLOR,[t4]:t.CONSTANT_ALPHA,[n4]:t.ONE_MINUS_CONSTANT_ALPHA};function G(q,He,fe,Me,Ge,Xe,Ot,Ri,br,Un){if(q===_o){M===!0&&(ct(t.BLEND),M=!1);return}if(M===!1&&(Pe(t.BLEND),M=!0),q!==N3){if(q!==b||Un!==T){if((x!==zo||A!==zo)&&(t.blendEquation(t.FUNC_ADD),x=zo,A=zo),Un)switch(q){case kl:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case dd:t.blendFunc(t.ONE,t.ONE);break;case ap:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case sp:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case kl:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case dd:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case ap:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case sp:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}v=null,E=null,F=null,R=null,U.set(0,0,0),V=0,b=q,T=Un}return}Ge=Ge||He,Xe=Xe||fe,Ot=Ot||Me,(He!==x||Ge!==A)&&(t.blendEquationSeparate(On[He],On[Ge]),x=He,A=Ge),(fe!==v||Me!==E||Xe!==F||Ot!==R)&&(t.blendFuncSeparate(Zt[fe],Zt[Me],Zt[Xe],Zt[Ot]),v=fe,E=Me,F=Xe,R=Ot),(Ri.equals(U)===!1||br!==V)&&(t.blendColor(Ri.r,Ri.g,Ri.b,br),U.copy(Ri),V=br),b=q,T=!1}function jr(q,He){q.side===Is?ct(t.CULL_FACE):Pe(t.CULL_FACE);let fe=q.side===Br;He&&(fe=!fe),Gt(fe),q.blending===kl&&q.transparent===!1?G(_o):G(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),s.setFunc(q.depthFunc),s.setTest(q.depthTest),s.setMask(q.depthWrite),a.setMask(q.colorWrite);let Me=q.stencilWrite;o.setTest(Me),Me&&(o.setMask(q.stencilWriteMask),o.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),o.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),In(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?Pe(t.SAMPLE_ALPHA_TO_COVERAGE):ct(t.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(q){c!==q&&(q?t.frontFace(t.CW):t.frontFace(t.CCW),c=q)}function Pt(q){q!==F3?(Pe(t.CULL_FACE),q!==g&&(q===ip?t.cullFace(t.BACK):q===B3?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):ct(t.CULL_FACE),g=q}function lt(q){q!==S&&(X&&t.lineWidth(q),S=q)}function In(q,He,fe){q?(Pe(t.POLYGON_OFFSET_FILL),(y!==He||I!==fe)&&(t.polygonOffset(He,fe),y=He,I=fe)):ct(t.POLYGON_OFFSET_FILL)}function tt(q){q?Pe(t.SCISSOR_TEST):ct(t.SCISSOR_TEST)}function H(q){q===void 0&&(q=t.TEXTURE0+O-1),me!==q&&(t.activeTexture(q),me=q)}function w(q,He,fe){fe===void 0&&(me===null?fe=t.TEXTURE0+O-1:fe=me);let Me=Ee[fe];Me===void 0&&(Me={type:void 0,texture:void 0},Ee[fe]=Me),(Me.type!==q||Me.texture!==He)&&(me!==fe&&(t.activeTexture(fe),me=fe),t.bindTexture(q,He||ze[q]),Me.type=q,Me.texture=He)}function ie(){let q=Ee[me];q!==void 0&&q.type!==void 0&&(t.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function N(){try{t.compressedTexImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Y(){try{t.compressedTexImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function j(){try{t.texSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function pe(){try{t.texSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function _e(){try{t.compressedTexSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Se(){try{t.compressedTexSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function nt(){try{t.texStorage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ve(){try{t.texStorage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ke(){try{t.texImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function dt(){try{t.texImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Mt(q){Kt.equals(q)===!1&&(t.scissor(q.x,q.y,q.z,q.w),Kt.copy(q))}function Ye(q){ce.equals(q)===!1&&(t.viewport(q.x,q.y,q.z,q.w),ce.copy(q))}function dn(q,He){let fe=f.get(He);fe===void 0&&(fe=new WeakMap,f.set(He,fe));let Me=fe.get(q);Me===void 0&&(Me=t.getUniformBlockIndex(He,q.name),fe.set(q,Me))}function Yt(q,He){let Me=f.get(He).get(q);l.get(He)!==Me&&(t.uniformBlockBinding(He,Me,q.__bindingPointIndex),l.set(He,Me))}function Jn(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),s.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),u={},me=null,Ee={},h={},p=new WeakMap,m=[],_=null,M=!1,b=null,x=null,v=null,E=null,A=null,F=null,R=null,U=new en(0,0,0),V=0,T=!1,c=null,g=null,S=null,y=null,I=null,Kt.set(0,0,t.canvas.width,t.canvas.height),ce.set(0,0,t.canvas.width,t.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:Pe,disable:ct,bindFramebuffer:At,drawBuffers:et,useProgram:Ln,setBlending:G,setMaterial:jr,setFlipSided:Gt,setCullFace:Pt,setLineWidth:lt,setPolygonOffset:In,setScissorTest:tt,activeTexture:H,bindTexture:w,unbindTexture:ie,compressedTexImage2D:N,compressedTexImage3D:Y,texImage2D:ke,texImage3D:dt,updateUBOMapping:dn,uniformBlockBinding:Yt,texStorage2D:nt,texStorage3D:ve,texSubImage2D:j,texSubImage3D:pe,compressedTexSubImage2D:_e,compressedTexSubImage3D:Se,scissor:Mt,viewport:Ye,reset:Jn}}function Yg(t,e,n,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new cn,u=new WeakMap,h,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(H,w){return m?new OffscreenCanvas(H,w):Qc("canvas")}function M(H,w,ie){let N=1,Y=tt(H);if((Y.width>ie||Y.height>ie)&&(N=ie/Math.max(Y.width,Y.height)),N<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let j=Math.floor(N*Y.width),pe=Math.floor(N*Y.height);h===void 0&&(h=_(j,pe));let _e=w?_(j,pe):h;return _e.width=j,_e.height=pe,_e.getContext("2d").drawImage(H,0,0,j,pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+j+"x"+pe+")."),_e}else return"data"in H&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),H;return H}function b(H){return H.generateMipmaps}function x(H){t.generateMipmap(H)}function v(H){return H.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?t.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function E(H,w,ie,N,Y=!1){if(H!==null){if(t[H]!==void 0)return t[H];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let j=w;if(w===t.RED&&(ie===t.FLOAT&&(j=t.R32F),ie===t.HALF_FLOAT&&(j=t.R16F),ie===t.UNSIGNED_BYTE&&(j=t.R8)),w===t.RED_INTEGER&&(ie===t.UNSIGNED_BYTE&&(j=t.R8UI),ie===t.UNSIGNED_SHORT&&(j=t.R16UI),ie===t.UNSIGNED_INT&&(j=t.R32UI),ie===t.BYTE&&(j=t.R8I),ie===t.SHORT&&(j=t.R16I),ie===t.INT&&(j=t.R32I)),w===t.RG&&(ie===t.FLOAT&&(j=t.RG32F),ie===t.HALF_FLOAT&&(j=t.RG16F),ie===t.UNSIGNED_BYTE&&(j=t.RG8)),w===t.RG_INTEGER&&(ie===t.UNSIGNED_BYTE&&(j=t.RG8UI),ie===t.UNSIGNED_SHORT&&(j=t.RG16UI),ie===t.UNSIGNED_INT&&(j=t.RG32UI),ie===t.BYTE&&(j=t.RG8I),ie===t.SHORT&&(j=t.RG16I),ie===t.INT&&(j=t.RG32I)),w===t.RGB_INTEGER&&(ie===t.UNSIGNED_BYTE&&(j=t.RGB8UI),ie===t.UNSIGNED_SHORT&&(j=t.RGB16UI),ie===t.UNSIGNED_INT&&(j=t.RGB32UI),ie===t.BYTE&&(j=t.RGB8I),ie===t.SHORT&&(j=t.RGB16I),ie===t.INT&&(j=t.RGB32I)),w===t.RGBA_INTEGER&&(ie===t.UNSIGNED_BYTE&&(j=t.RGBA8UI),ie===t.UNSIGNED_SHORT&&(j=t.RGBA16UI),ie===t.UNSIGNED_INT&&(j=t.RGBA32UI),ie===t.BYTE&&(j=t.RGBA8I),ie===t.SHORT&&(j=t.RGBA16I),ie===t.INT&&(j=t.RGBA32I)),w===t.RGB&&ie===t.UNSIGNED_INT_5_9_9_9_REV&&(j=t.RGB9_E5),w===t.RGBA){let pe=Y?Wc:bn.getTransfer(N);ie===t.FLOAT&&(j=t.RGBA32F),ie===t.HALF_FLOAT&&(j=t.RGBA16F),ie===t.UNSIGNED_BYTE&&(j=pe===kn?t.SRGB8_ALPHA8:t.RGBA8),ie===t.UNSIGNED_SHORT_4_4_4_4&&(j=t.RGBA4),ie===t.UNSIGNED_SHORT_5_5_5_1&&(j=t.RGB5_A1)}return(j===t.R16F||j===t.R32F||j===t.RG16F||j===t.RG32F||j===t.RGBA16F||j===t.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function A(H,w){let ie;return H?w===null||w===Fs||w===Gl?ie=t.DEPTH24_STENCIL8:w===us?ie=t.DEPTH32F_STENCIL8:w===qf&&(ie=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Fs||w===Gl?ie=t.DEPTH_COMPONENT24:w===us?ie=t.DEPTH_COMPONENT32F:w===qf&&(ie=t.DEPTH_COMPONENT16),ie}function F(H,w){return b(H)===!0||H.isFramebufferTexture&&H.minFilter!==ea&&H.minFilter!==Zi?Math.log2(Math.max(w.width,w.height))+1:H.mipmaps!==void 0&&H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?w.mipmaps.length:1}function R(H){let w=H.target;w.removeEventListener("dispose",R),V(w),w.isVideoTexture&&u.delete(w)}function U(H){let w=H.target;w.removeEventListener("dispose",U),c(w)}function V(H){let w=i.get(H);if(w.__webglInit===void 0)return;let ie=H.source,N=p.get(ie);if(N){let Y=N[w.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&T(H),Object.keys(N).length===0&&p.delete(ie)}i.remove(H)}function T(H){let w=i.get(H);t.deleteTexture(w.__webglTexture);let ie=H.source,N=p.get(ie);delete N[w.__cacheKey],s.memory.textures--}function c(H){let w=i.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),i.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(w.__webglFramebuffer[N]))for(let Y=0;Y<w.__webglFramebuffer[N].length;Y++)t.deleteFramebuffer(w.__webglFramebuffer[N][Y]);else t.deleteFramebuffer(w.__webglFramebuffer[N]);w.__webglDepthbuffer&&t.deleteRenderbuffer(w.__webglDepthbuffer[N])}else{if(Array.isArray(w.__webglFramebuffer))for(let N=0;N<w.__webglFramebuffer.length;N++)t.deleteFramebuffer(w.__webglFramebuffer[N]);else t.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&t.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&t.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let N=0;N<w.__webglColorRenderbuffer.length;N++)w.__webglColorRenderbuffer[N]&&t.deleteRenderbuffer(w.__webglColorRenderbuffer[N]);w.__webglDepthRenderbuffer&&t.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ie=H.textures;for(let N=0,Y=ie.length;N<Y;N++){let j=i.get(ie[N]);j.__webglTexture&&(t.deleteTexture(j.__webglTexture),s.memory.textures--),i.remove(ie[N])}i.remove(H)}let g=0;function S(){g=0}function y(){let H=g;return H>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+H+" texture units while this GPU supports only "+r.maxTextures),g+=1,H}function I(H){let w=[];return w.push(H.wrapS),w.push(H.wrapT),w.push(H.wrapR||0),w.push(H.magFilter),w.push(H.minFilter),w.push(H.anisotropy),w.push(H.internalFormat),w.push(H.format),w.push(H.type),w.push(H.generateMipmaps),w.push(H.premultiplyAlpha),w.push(H.flipY),w.push(H.unpackAlignment),w.push(H.colorSpace),w.join()}function O(H,w){let ie=i.get(H);if(H.isVideoTexture&&lt(H),H.isRenderTargetTexture===!1&&H.version>0&&ie.__version!==H.version){let N=H.image;if(N===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(N.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ce(ie,H,w);return}}n.bindTexture(t.TEXTURE_2D,ie.__webglTexture,t.TEXTURE0+w)}function X(H,w){let ie=i.get(H);if(H.version>0&&ie.__version!==H.version){ce(ie,H,w);return}n.bindTexture(t.TEXTURE_2D_ARRAY,ie.__webglTexture,t.TEXTURE0+w)}function Z(H,w){let ie=i.get(H);if(H.version>0&&ie.__version!==H.version){ce(ie,H,w);return}n.bindTexture(t.TEXTURE_3D,ie.__webglTexture,t.TEXTURE0+w)}function J(H,w){let ie=i.get(H);if(H.version>0&&ie.__version!==H.version){Te(ie,H,w);return}n.bindTexture(t.TEXTURE_CUBE_MAP,ie.__webglTexture,t.TEXTURE0+w)}let me={[Xo]:t.REPEAT,[$o]:t.CLAMP_TO_EDGE,[Nu]:t.MIRRORED_REPEAT},Ee={[ea]:t.NEAREST,[u4]:t.NEAREST_MIPMAP_NEAREST,[hd]:t.NEAREST_MIPMAP_LINEAR,[Zi]:t.LINEAR,[x0]:t.LINEAR_MIPMAP_NEAREST,[Us]:t.LINEAR_MIPMAP_LINEAR},we={[b4]:t.NEVER,[S4]:t.ALWAYS,[_4]:t.LESS,[Md]:t.LEQUAL,[M4]:t.EQUAL,[v4]:t.GEQUAL,[g4]:t.GREATER,[y4]:t.NOTEQUAL};function ye(H,w){if(w.type===us&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Zi||w.magFilter===x0||w.magFilter===hd||w.magFilter===Us||w.minFilter===Zi||w.minFilter===x0||w.minFilter===hd||w.minFilter===Us)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(H,t.TEXTURE_WRAP_S,me[w.wrapS]),t.texParameteri(H,t.TEXTURE_WRAP_T,me[w.wrapT]),(H===t.TEXTURE_3D||H===t.TEXTURE_2D_ARRAY)&&t.texParameteri(H,t.TEXTURE_WRAP_R,me[w.wrapR]),t.texParameteri(H,t.TEXTURE_MAG_FILTER,Ee[w.magFilter]),t.texParameteri(H,t.TEXTURE_MIN_FILTER,Ee[w.minFilter]),w.compareFunction&&(t.texParameteri(H,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(H,t.TEXTURE_COMPARE_FUNC,we[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ea||w.minFilter!==hd&&w.minFilter!==Us||w.type===us&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");t.texParameterf(H,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Kt(H,w){let ie=!1;H.__webglInit===void 0&&(H.__webglInit=!0,w.addEventListener("dispose",R));let N=w.source,Y=p.get(N);Y===void 0&&(Y={},p.set(N,Y));let j=I(w);if(j!==H.__cacheKey){Y[j]===void 0&&(Y[j]={texture:t.createTexture(),usedTimes:0},s.memory.textures++,ie=!0),Y[j].usedTimes++;let pe=Y[H.__cacheKey];pe!==void 0&&(Y[H.__cacheKey].usedTimes--,pe.usedTimes===0&&T(w)),H.__cacheKey=j,H.__webglTexture=Y[j].texture}return ie}function ce(H,w,ie){let N=t.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(N=t.TEXTURE_2D_ARRAY),w.isData3DTexture&&(N=t.TEXTURE_3D);let Y=Kt(H,w),j=w.source;n.bindTexture(N,H.__webglTexture,t.TEXTURE0+ie);let pe=i.get(j);if(j.version!==pe.__version||Y===!0){n.activeTexture(t.TEXTURE0+ie);let _e=bn.getPrimaries(bn.workingColorSpace),Se=w.colorSpace===go?null:bn.getPrimaries(w.colorSpace),nt=w.colorSpace===go||_e===Se?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let ve=M(w.image,!1,r.maxTextureSize);ve=In(w,ve);let ke=a.convert(w.format,w.colorSpace),dt=a.convert(w.type),Mt=E(w.internalFormat,ke,dt,w.colorSpace,w.isVideoTexture);ye(N,w);let Ye,dn=w.mipmaps,Yt=w.isVideoTexture!==!0,Jn=pe.__version===void 0||Y===!0,q=j.dataReady,He=F(w,ve);if(w.isDepthTexture)Mt=A(w.format===Fl,w.type),Jn&&(Yt?n.texStorage2D(t.TEXTURE_2D,1,Mt,ve.width,ve.height):n.texImage2D(t.TEXTURE_2D,0,Mt,ve.width,ve.height,0,ke,dt,null));else if(w.isDataTexture)if(dn.length>0){Yt&&Jn&&n.texStorage2D(t.TEXTURE_2D,He,Mt,dn[0].width,dn[0].height);for(let fe=0,Me=dn.length;fe<Me;fe++)Ye=dn[fe],Yt?q&&n.texSubImage2D(t.TEXTURE_2D,fe,0,0,Ye.width,Ye.height,ke,dt,Ye.data):n.texImage2D(t.TEXTURE_2D,fe,Mt,Ye.width,Ye.height,0,ke,dt,Ye.data);w.generateMipmaps=!1}else Yt?(Jn&&n.texStorage2D(t.TEXTURE_2D,He,Mt,ve.width,ve.height),q&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ve.width,ve.height,ke,dt,ve.data)):n.texImage2D(t.TEXTURE_2D,0,Mt,ve.width,ve.height,0,ke,dt,ve.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Yt&&Jn&&n.texStorage3D(t.TEXTURE_2D_ARRAY,He,Mt,dn[0].width,dn[0].height,ve.depth);for(let fe=0,Me=dn.length;fe<Me;fe++)if(Ye=dn[fe],w.format!==na)if(ke!==null)if(Yt){if(q)if(w.layerUpdates.size>0){let Ge=Ap(Ye.width,Ye.height,w.format,w.type);for(let Xe of w.layerUpdates){let Ot=Ye.data.subarray(Xe*Ge/Ye.data.BYTES_PER_ELEMENT,(Xe+1)*Ge/Ye.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,fe,0,0,Xe,Ye.width,Ye.height,1,ke,Ot)}w.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,fe,0,0,0,Ye.width,Ye.height,ve.depth,ke,Ye.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,fe,Mt,Ye.width,Ye.height,ve.depth,0,Ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?q&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,fe,0,0,0,Ye.width,Ye.height,ve.depth,ke,dt,Ye.data):n.texImage3D(t.TEXTURE_2D_ARRAY,fe,Mt,Ye.width,Ye.height,ve.depth,0,ke,dt,Ye.data)}else{Yt&&Jn&&n.texStorage2D(t.TEXTURE_2D,He,Mt,dn[0].width,dn[0].height);for(let fe=0,Me=dn.length;fe<Me;fe++)Ye=dn[fe],w.format!==na?ke!==null?Yt?q&&n.compressedTexSubImage2D(t.TEXTURE_2D,fe,0,0,Ye.width,Ye.height,ke,Ye.data):n.compressedTexImage2D(t.TEXTURE_2D,fe,Mt,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?q&&n.texSubImage2D(t.TEXTURE_2D,fe,0,0,Ye.width,Ye.height,ke,dt,Ye.data):n.texImage2D(t.TEXTURE_2D,fe,Mt,Ye.width,Ye.height,0,ke,dt,Ye.data)}else if(w.isDataArrayTexture)if(Yt){if(Jn&&n.texStorage3D(t.TEXTURE_2D_ARRAY,He,Mt,ve.width,ve.height,ve.depth),q)if(w.layerUpdates.size>0){let fe=Ap(ve.width,ve.height,w.format,w.type);for(let Me of w.layerUpdates){let Ge=ve.data.subarray(Me*fe/ve.data.BYTES_PER_ELEMENT,(Me+1)*fe/ve.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Me,ve.width,ve.height,1,ke,dt,Ge)}w.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,ke,dt,ve.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,Mt,ve.width,ve.height,ve.depth,0,ke,dt,ve.data);else if(w.isData3DTexture)Yt?(Jn&&n.texStorage3D(t.TEXTURE_3D,He,Mt,ve.width,ve.height,ve.depth),q&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,ke,dt,ve.data)):n.texImage3D(t.TEXTURE_3D,0,Mt,ve.width,ve.height,ve.depth,0,ke,dt,ve.data);else if(w.isFramebufferTexture){if(Jn)if(Yt)n.texStorage2D(t.TEXTURE_2D,He,Mt,ve.width,ve.height);else{let fe=ve.width,Me=ve.height;for(let Ge=0;Ge<He;Ge++)n.texImage2D(t.TEXTURE_2D,Ge,Mt,fe,Me,0,ke,dt,null),fe>>=1,Me>>=1}}else if(dn.length>0){if(Yt&&Jn){let fe=tt(dn[0]);n.texStorage2D(t.TEXTURE_2D,He,Mt,fe.width,fe.height)}for(let fe=0,Me=dn.length;fe<Me;fe++)Ye=dn[fe],Yt?q&&n.texSubImage2D(t.TEXTURE_2D,fe,0,0,ke,dt,Ye):n.texImage2D(t.TEXTURE_2D,fe,Mt,ke,dt,Ye);w.generateMipmaps=!1}else if(Yt){if(Jn){let fe=tt(ve);n.texStorage2D(t.TEXTURE_2D,He,Mt,fe.width,fe.height)}q&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ke,dt,ve)}else n.texImage2D(t.TEXTURE_2D,0,Mt,ke,dt,ve);b(w)&&x(N),pe.__version=j.version,w.onUpdate&&w.onUpdate(w)}H.__version=w.version}function Te(H,w,ie){if(w.image.length!==6)return;let N=Kt(H,w),Y=w.source;n.bindTexture(t.TEXTURE_CUBE_MAP,H.__webglTexture,t.TEXTURE0+ie);let j=i.get(Y);if(Y.version!==j.__version||N===!0){n.activeTexture(t.TEXTURE0+ie);let pe=bn.getPrimaries(bn.workingColorSpace),_e=w.colorSpace===go?null:bn.getPrimaries(w.colorSpace),Se=w.colorSpace===go||pe===_e?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let nt=w.isCompressedTexture||w.image[0].isCompressedTexture,ve=w.image[0]&&w.image[0].isDataTexture,ke=[];for(let Me=0;Me<6;Me++)!nt&&!ve?ke[Me]=M(w.image[Me],!0,r.maxCubemapSize):ke[Me]=ve?w.image[Me].image:w.image[Me],ke[Me]=In(w,ke[Me]);let dt=ke[0],Mt=a.convert(w.format,w.colorSpace),Ye=a.convert(w.type),dn=E(w.internalFormat,Mt,Ye,w.colorSpace),Yt=w.isVideoTexture!==!0,Jn=j.__version===void 0||N===!0,q=Y.dataReady,He=F(w,dt);ye(t.TEXTURE_CUBE_MAP,w);let fe;if(nt){Yt&&Jn&&n.texStorage2D(t.TEXTURE_CUBE_MAP,He,dn,dt.width,dt.height);for(let Me=0;Me<6;Me++){fe=ke[Me].mipmaps;for(let Ge=0;Ge<fe.length;Ge++){let Xe=fe[Ge];w.format!==na?Mt!==null?Yt?q&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ge,0,0,Xe.width,Xe.height,Mt,Xe.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ge,dn,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?q&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ge,0,0,Xe.width,Xe.height,Mt,Ye,Xe.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ge,dn,Xe.width,Xe.height,0,Mt,Ye,Xe.data)}}}else{if(fe=w.mipmaps,Yt&&Jn){fe.length>0&&He++;let Me=tt(ke[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,He,dn,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(ve){Yt?q&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,ke[Me].width,ke[Me].height,Mt,Ye,ke[Me].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,dn,ke[Me].width,ke[Me].height,0,Mt,Ye,ke[Me].data);for(let Ge=0;Ge<fe.length;Ge++){let Ot=fe[Ge].image[Me].image;Yt?q&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ge+1,0,0,Ot.width,Ot.height,Mt,Ye,Ot.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ge+1,dn,Ot.width,Ot.height,0,Mt,Ye,Ot.data)}}else{Yt?q&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,Mt,Ye,ke[Me]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,dn,Mt,Ye,ke[Me]);for(let Ge=0;Ge<fe.length;Ge++){let Xe=fe[Ge];Yt?q&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ge+1,0,0,Mt,Ye,Xe.image[Me]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ge+1,dn,Mt,Ye,Xe.image[Me])}}}b(w)&&x(t.TEXTURE_CUBE_MAP),j.__version=Y.version,w.onUpdate&&w.onUpdate(w)}H.__version=w.version}function ze(H,w,ie,N,Y,j){let pe=a.convert(ie.format,ie.colorSpace),_e=a.convert(ie.type),Se=E(ie.internalFormat,pe,_e,ie.colorSpace),nt=i.get(w),ve=i.get(ie);if(ve.__renderTarget=w,!nt.__hasExternalTextures){let ke=Math.max(1,w.width>>j),dt=Math.max(1,w.height>>j);Y===t.TEXTURE_3D||Y===t.TEXTURE_2D_ARRAY?n.texImage3D(Y,j,Se,ke,dt,w.depth,0,pe,_e,null):n.texImage2D(Y,j,Se,ke,dt,0,pe,_e,null)}n.bindFramebuffer(t.FRAMEBUFFER,H),Pt(w)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,N,Y,ve.__webglTexture,0,Gt(w)):(Y===t.TEXTURE_2D||Y>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,N,Y,ve.__webglTexture,j),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Pe(H,w,ie){if(t.bindRenderbuffer(t.RENDERBUFFER,H),w.depthBuffer){let N=w.depthTexture,Y=N&&N.isDepthTexture?N.type:null,j=A(w.stencilBuffer,Y),pe=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,_e=Gt(w);Pt(w)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,_e,j,w.width,w.height):ie?t.renderbufferStorageMultisample(t.RENDERBUFFER,_e,j,w.width,w.height):t.renderbufferStorage(t.RENDERBUFFER,j,w.width,w.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,pe,t.RENDERBUFFER,H)}else{let N=w.textures;for(let Y=0;Y<N.length;Y++){let j=N[Y],pe=a.convert(j.format,j.colorSpace),_e=a.convert(j.type),Se=E(j.internalFormat,pe,_e,j.colorSpace),nt=Gt(w);ie&&Pt(w)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,nt,Se,w.width,w.height):Pt(w)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,nt,Se,w.width,w.height):t.renderbufferStorage(t.RENDERBUFFER,Se,w.width,w.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ct(H,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,H),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let N=i.get(w.depthTexture);N.__renderTarget=w,(!N.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),O(w.depthTexture,0);let Y=N.__webglTexture,j=Gt(w);if(w.depthTexture.format===Ul)Pt(w)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,Y,0,j):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,Y,0);else if(w.depthTexture.format===Fl)Pt(w)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,Y,0,j):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,Y,0);else throw new Error("Unknown depthTexture format")}function At(H){let w=i.get(H),ie=H.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==H.depthTexture){let N=H.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),N){let Y=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,N.removeEventListener("dispose",Y)};N.addEventListener("dispose",Y),w.__depthDisposeCallback=Y}w.__boundDepthTexture=N}if(H.depthTexture&&!w.__autoAllocateDepthBuffer){if(ie)throw new Error("target.depthTexture not supported in Cube render targets");ct(w.__webglFramebuffer,H)}else if(ie){w.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer[N]),w.__webglDepthbuffer[N]===void 0)w.__webglDepthbuffer[N]=t.createRenderbuffer(),Pe(w.__webglDepthbuffer[N],H,!1);else{let Y=H.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,j=w.__webglDepthbuffer[N];t.bindRenderbuffer(t.RENDERBUFFER,j),t.framebufferRenderbuffer(t.FRAMEBUFFER,Y,t.RENDERBUFFER,j)}}else if(n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=t.createRenderbuffer(),Pe(w.__webglDepthbuffer,H,!1);else{let N=H.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Y=w.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,Y),t.framebufferRenderbuffer(t.FRAMEBUFFER,N,t.RENDERBUFFER,Y)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function et(H,w,ie){let N=i.get(H);w!==void 0&&ze(N.__webglFramebuffer,H,H.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),ie!==void 0&&At(H)}function Ln(H){let w=H.texture,ie=i.get(H),N=i.get(w);H.addEventListener("dispose",U);let Y=H.textures,j=H.isWebGLCubeRenderTarget===!0,pe=Y.length>1;if(pe||(N.__webglTexture===void 0&&(N.__webglTexture=t.createTexture()),N.__version=w.version,s.memory.textures++),j){ie.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(w.mipmaps&&w.mipmaps.length>0){ie.__webglFramebuffer[_e]=[];for(let Se=0;Se<w.mipmaps.length;Se++)ie.__webglFramebuffer[_e][Se]=t.createFramebuffer()}else ie.__webglFramebuffer[_e]=t.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){ie.__webglFramebuffer=[];for(let _e=0;_e<w.mipmaps.length;_e++)ie.__webglFramebuffer[_e]=t.createFramebuffer()}else ie.__webglFramebuffer=t.createFramebuffer();if(pe)for(let _e=0,Se=Y.length;_e<Se;_e++){let nt=i.get(Y[_e]);nt.__webglTexture===void 0&&(nt.__webglTexture=t.createTexture(),s.memory.textures++)}if(H.samples>0&&Pt(H)===!1){ie.__webglMultisampledFramebuffer=t.createFramebuffer(),ie.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let _e=0;_e<Y.length;_e++){let Se=Y[_e];ie.__webglColorRenderbuffer[_e]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,ie.__webglColorRenderbuffer[_e]);let nt=a.convert(Se.format,Se.colorSpace),ve=a.convert(Se.type),ke=E(Se.internalFormat,nt,ve,Se.colorSpace,H.isXRRenderTarget===!0),dt=Gt(H);t.renderbufferStorageMultisample(t.RENDERBUFFER,dt,ke,H.width,H.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.RENDERBUFFER,ie.__webglColorRenderbuffer[_e])}t.bindRenderbuffer(t.RENDERBUFFER,null),H.depthBuffer&&(ie.__webglDepthRenderbuffer=t.createRenderbuffer(),Pe(ie.__webglDepthRenderbuffer,H,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(j){n.bindTexture(t.TEXTURE_CUBE_MAP,N.__webglTexture),ye(t.TEXTURE_CUBE_MAP,w);for(let _e=0;_e<6;_e++)if(w.mipmaps&&w.mipmaps.length>0)for(let Se=0;Se<w.mipmaps.length;Se++)ze(ie.__webglFramebuffer[_e][Se],H,w,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Se);else ze(ie.__webglFramebuffer[_e],H,w,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);b(w)&&x(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(pe){for(let _e=0,Se=Y.length;_e<Se;_e++){let nt=Y[_e],ve=i.get(nt);n.bindTexture(t.TEXTURE_2D,ve.__webglTexture),ye(t.TEXTURE_2D,nt),ze(ie.__webglFramebuffer,H,nt,t.COLOR_ATTACHMENT0+_e,t.TEXTURE_2D,0),b(nt)&&x(t.TEXTURE_2D)}n.unbindTexture()}else{let _e=t.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(_e=H.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(_e,N.__webglTexture),ye(_e,w),w.mipmaps&&w.mipmaps.length>0)for(let Se=0;Se<w.mipmaps.length;Se++)ze(ie.__webglFramebuffer[Se],H,w,t.COLOR_ATTACHMENT0,_e,Se);else ze(ie.__webglFramebuffer,H,w,t.COLOR_ATTACHMENT0,_e,0);b(w)&&x(_e),n.unbindTexture()}H.depthBuffer&&At(H)}function On(H){let w=H.textures;for(let ie=0,N=w.length;ie<N;ie++){let Y=w[ie];if(b(Y)){let j=v(H),pe=i.get(Y).__webglTexture;n.bindTexture(j,pe),x(j),n.unbindTexture()}}}let Zt=[],G=[];function jr(H){if(H.samples>0){if(Pt(H)===!1){let w=H.textures,ie=H.width,N=H.height,Y=t.COLOR_BUFFER_BIT,j=H.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,pe=i.get(H),_e=w.length>1;if(_e)for(let Se=0;Se<w.length;Se++)n.bindFramebuffer(t.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Se,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,pe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Se,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let Se=0;Se<w.length;Se++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(Y|=t.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(Y|=t.STENCIL_BUFFER_BIT)),_e){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,pe.__webglColorRenderbuffer[Se]);let nt=i.get(w[Se]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,nt,0)}t.blitFramebuffer(0,0,ie,N,0,0,ie,N,Y,t.NEAREST),l===!0&&(Zt.length=0,G.length=0,Zt.push(t.COLOR_ATTACHMENT0+Se),H.depthBuffer&&H.resolveDepthBuffer===!1&&(Zt.push(j),G.push(j),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,G)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Zt))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),_e)for(let Se=0;Se<w.length;Se++){n.bindFramebuffer(t.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Se,t.RENDERBUFFER,pe.__webglColorRenderbuffer[Se]);let nt=i.get(w[Se]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,pe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Se,t.TEXTURE_2D,nt,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.resolveDepthBuffer===!1&&l){let w=H.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[w])}}}function Gt(H){return Math.min(r.maxSamples,H.samples)}function Pt(H){let w=i.get(H);return H.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function lt(H){let w=s.render.frame;u.get(H)!==w&&(u.set(H,w),H.update())}function In(H,w){let ie=H.colorSpace,N=H.format,Y=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||ie!==Bl&&ie!==go&&(bn.getTransfer(ie)===kn?(N!==na||Y!==ks)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ie)),w}function tt(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(f.width=H.naturalWidth||H.width,f.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(f.width=H.displayWidth,f.height=H.displayHeight):(f.width=H.width,f.height=H.height),f}this.allocateTextureUnit=y,this.resetTextureUnits=S,this.setTexture2D=O,this.setTexture2DArray=X,this.setTexture3D=Z,this.setTextureCube=J,this.rebindTextures=et,this.setupRenderTarget=Ln,this.updateRenderTargetMipmap=On,this.updateMultisampleRenderTarget=jr,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=ze,this.useMultisampledRTT=Pt}function Wg(t,e){function n(i,r=go){let a,s=bn.getTransfer(r);if(i===ks)return t.UNSIGNED_BYTE;if(i===_0)return t.UNSIGNED_SHORT_4_4_4_4;if(i===M0)return t.UNSIGNED_SHORT_5_5_5_1;if(i===dp)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===fp)return t.BYTE;if(i===cp)return t.SHORT;if(i===qf)return t.UNSIGNED_SHORT;if(i===b0)return t.INT;if(i===Fs)return t.UNSIGNED_INT;if(i===us)return t.FLOAT;if(i===Zf)return t.HALF_FLOAT;if(i===up)return t.ALPHA;if(i===hp)return t.RGB;if(i===na)return t.RGBA;if(i===pp)return t.LUMINANCE;if(i===mp)return t.LUMINANCE_ALPHA;if(i===Ul)return t.DEPTH_COMPONENT;if(i===Fl)return t.DEPTH_STENCIL;if(i===jf)return t.RED;if(i===g0)return t.RED_INTEGER;if(i===xp)return t.RG;if(i===y0)return t.RG_INTEGER;if(i===v0)return t.RGBA_INTEGER;if(i===pd||i===md||i===xd||i===bd)if(s===kn)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===pd)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===md)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xd)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===bd)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===pd)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===md)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xd)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===bd)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===S0||i===T0||i===A0||i===w0)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===S0)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===T0)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===A0)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===w0)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===D0||i===E0||i===C0)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===D0||i===E0)return s===kn?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===C0)return s===kn?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===P0||i===R0||i===L0||i===I0||i===U0||i===k0||i===F0||i===B0||i===H0||i===N0||i===V0||i===O0||i===$0||i===z0)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===P0)return s===kn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===R0)return s===kn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===L0)return s===kn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===I0)return s===kn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===U0)return s===kn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===k0)return s===kn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===F0)return s===kn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===B0)return s===kn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===H0)return s===kn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===N0)return s===kn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===V0)return s===kn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===O0)return s===kn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$0)return s===kn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===z0)return s===kn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_d||i===X0||i===G0)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===_d)return s===kn?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===X0)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===G0)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bp||i===Y0||i===W0||i===J0)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===_d)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Y0)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===W0)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===J0)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gl?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}var Jg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qg=`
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

}`,Hp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,i){if(this.texture===null){let r=new kr,a=e.properties.get(r);a.__webglTexture=n.texture,(n.depthNear!==i.depthNear||n.depthFar!==i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new oi({vertexShader:Jg,fragmentShader:Qg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Tn(new zi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Np=class extends mo{constructor(e,n){super();let i=this,r=null,a=1,s=null,o="local-floor",l=1,f=null,u=null,h=null,p=null,m=null,_=null,M=new Hp,b=n.getContextAttributes(),x=null,v=null,E=[],A=[],F=new cn,R=null,U=new gr;U.viewport=new Ii;let V=new gr;V.viewport=new Ii;let T=[U,V],c=new o0,g=null,S=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ce){let Te=E[ce];return Te===void 0&&(Te=new Wf,E[ce]=Te),Te.getTargetRaySpace()},this.getControllerGrip=function(ce){let Te=E[ce];return Te===void 0&&(Te=new Wf,E[ce]=Te),Te.getGripSpace()},this.getHand=function(ce){let Te=E[ce];return Te===void 0&&(Te=new Wf,E[ce]=Te),Te.getHandSpace()};function y(ce){let Te=A.indexOf(ce.inputSource);if(Te===-1)return;let ze=E[Te];ze!==void 0&&(ze.update(ce.inputSource,ce.frame,f||s),ze.dispatchEvent({type:ce.type,data:ce.inputSource}))}function I(){r.removeEventListener("select",y),r.removeEventListener("selectstart",y),r.removeEventListener("selectend",y),r.removeEventListener("squeeze",y),r.removeEventListener("squeezestart",y),r.removeEventListener("squeezeend",y),r.removeEventListener("end",I),r.removeEventListener("inputsourceschange",O);for(let ce=0;ce<E.length;ce++){let Te=A[ce];Te!==null&&(A[ce]=null,E[ce].disconnect(Te))}g=null,S=null,M.reset(),e.setRenderTarget(x),m=null,p=null,h=null,r=null,v=null,Kt.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(F.width,F.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ce){a=ce,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ce){o=ce,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||s},this.setReferenceSpace=function(ce){f=ce},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return h},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(ce){if(r=ce,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",y),r.addEventListener("selectstart",y),r.addEventListener("selectend",y),r.addEventListener("squeeze",y),r.addEventListener("squeezestart",y),r.addEventListener("squeezeend",y),r.addEventListener("end",I),r.addEventListener("inputsourceschange",O),b.xrCompatible!==!0&&await n.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(F),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ze=null,Pe=null,ct=null;b.depth&&(ct=b.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ze=b.stencil?Fl:Ul,Pe=b.stencil?Gl:Fs);let At={colorFormat:n.RGBA8,depthFormat:ct,scaleFactor:a};h=new XRWebGLBinding(r,n),p=h.createProjectionLayer(At),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),v=new Na(p.textureWidth,p.textureHeight,{format:na,type:ks,depthTexture:new Vl(p.textureWidth,p.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,ze),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let ze={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(r,n,ze),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new Na(m.framebufferWidth,m.framebufferHeight,{format:na,type:ks,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),f=null,s=await r.requestReferenceSpace(o),Kt.setContext(r),Kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function O(ce){for(let Te=0;Te<ce.removed.length;Te++){let ze=ce.removed[Te],Pe=A.indexOf(ze);Pe>=0&&(A[Pe]=null,E[Pe].disconnect(ze))}for(let Te=0;Te<ce.added.length;Te++){let ze=ce.added[Te],Pe=A.indexOf(ze);if(Pe===-1){for(let At=0;At<E.length;At++)if(At>=A.length){A.push(ze),Pe=At;break}else if(A[At]===null){A[At]=ze,Pe=At;break}if(Pe===-1)break}let ct=E[Pe];ct&&ct.connect(ze)}}let X=new te,Z=new te;function J(ce,Te,ze){X.setFromMatrixPosition(Te.matrixWorld),Z.setFromMatrixPosition(ze.matrixWorld);let Pe=X.distanceTo(Z),ct=Te.projectionMatrix.elements,At=ze.projectionMatrix.elements,et=ct[14]/(ct[10]-1),Ln=ct[14]/(ct[10]+1),On=(ct[9]+1)/ct[5],Zt=(ct[9]-1)/ct[5],G=(ct[8]-1)/ct[0],jr=(At[8]+1)/At[0],Gt=et*G,Pt=et*jr,lt=Pe/(-G+jr),In=lt*-G;if(Te.matrixWorld.decompose(ce.position,ce.quaternion,ce.scale),ce.translateX(In),ce.translateZ(lt),ce.matrixWorld.compose(ce.position,ce.quaternion,ce.scale),ce.matrixWorldInverse.copy(ce.matrixWorld).invert(),ct[10]===-1)ce.projectionMatrix.copy(Te.projectionMatrix),ce.projectionMatrixInverse.copy(Te.projectionMatrixInverse);else{let tt=et+lt,H=Ln+lt,w=Gt-In,ie=Pt+(Pe-In),N=On*Ln/H*tt,Y=Zt*Ln/H*tt;ce.projectionMatrix.makePerspective(w,ie,N,Y,tt,H),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert()}}function me(ce,Te){Te===null?ce.matrixWorld.copy(ce.matrix):ce.matrixWorld.multiplyMatrices(Te.matrixWorld,ce.matrix),ce.matrixWorldInverse.copy(ce.matrixWorld).invert()}this.updateCamera=function(ce){if(r===null)return;let Te=ce.near,ze=ce.far;M.texture!==null&&(M.depthNear>0&&(Te=M.depthNear),M.depthFar>0&&(ze=M.depthFar)),c.near=V.near=U.near=Te,c.far=V.far=U.far=ze,(g!==c.near||S!==c.far)&&(r.updateRenderState({depthNear:c.near,depthFar:c.far}),g=c.near,S=c.far),U.layers.mask=ce.layers.mask|2,V.layers.mask=ce.layers.mask|4,c.layers.mask=U.layers.mask|V.layers.mask;let Pe=ce.parent,ct=c.cameras;me(c,Pe);for(let At=0;At<ct.length;At++)me(ct[At],Pe);ct.length===2?J(c,U,V):c.projectionMatrix.copy(U.projectionMatrix),Ee(ce,c,Pe)};function Ee(ce,Te,ze){ze===null?ce.matrix.copy(Te.matrixWorld):(ce.matrix.copy(ze.matrixWorld),ce.matrix.invert(),ce.matrix.multiply(Te.matrixWorld)),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.updateMatrixWorld(!0),ce.projectionMatrix.copy(Te.projectionMatrix),ce.projectionMatrixInverse.copy(Te.projectionMatrixInverse),ce.isPerspectiveCamera&&(ce.fov=zf*2*Math.atan(1/ce.projectionMatrix.elements[5]),ce.zoom=1)}this.getCamera=function(){return c},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(ce){l=ce,p!==null&&(p.fixedFoveation=ce),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ce)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(c)};let we=null;function ye(ce,Te){if(u=Te.getViewerPose(f||s),_=Te,u!==null){let ze=u.views;m!==null&&(e.setRenderTargetFramebuffer(v,m.framebuffer),e.setRenderTarget(v));let Pe=!1;ze.length!==c.cameras.length&&(c.cameras.length=0,Pe=!0);for(let et=0;et<ze.length;et++){let Ln=ze[et],On=null;if(m!==null)On=m.getViewport(Ln);else{let G=h.getViewSubImage(p,Ln);On=G.viewport,et===0&&(e.setRenderTargetTextures(v,G.colorTexture,p.ignoreDepthValues?void 0:G.depthStencilTexture),e.setRenderTarget(v))}let Zt=T[et];Zt===void 0&&(Zt=new gr,Zt.layers.enable(et),Zt.viewport=new Ii,T[et]=Zt),Zt.matrix.fromArray(Ln.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(Ln.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(On.x,On.y,On.width,On.height),et===0&&(c.matrix.copy(Zt.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale)),Pe===!0&&c.cameras.push(Zt)}let ct=r.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&h){let et=h.getDepthInformation(ze[0]);et&&et.isValid&&et.texture&&M.init(e,et,r.renderState)}}for(let ze=0;ze<E.length;ze++){let Pe=A[ze],ct=E[ze];Pe!==null&&ct!==void 0&&ct.update(Pe,Te,f||s)}we&&we(ce,Te),Te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Te}),_=null}let Kt=new ex;Kt.setAnimationLoop(ye),this.setAnimationLoop=function(ce){we=ce},this.dispose=function(){}}},Jl=new Ps,qg=new Sn;function Zg(t,e){function n(b,x){b.matrixAutoUpdate===!0&&b.updateMatrix(),x.value.copy(b.matrix)}function i(b,x){x.color.getRGB(b.fogColor.value,vp(t)),x.isFog?(b.fogNear.value=x.near,b.fogFar.value=x.far):x.isFogExp2&&(b.fogDensity.value=x.density)}function r(b,x,v,E,A){x.isMeshBasicMaterial||x.isMeshLambertMaterial?a(b,x):x.isMeshToonMaterial?(a(b,x),h(b,x)):x.isMeshPhongMaterial?(a(b,x),u(b,x)):x.isMeshStandardMaterial?(a(b,x),p(b,x),x.isMeshPhysicalMaterial&&m(b,x,A)):x.isMeshMatcapMaterial?(a(b,x),_(b,x)):x.isMeshDepthMaterial?a(b,x):x.isMeshDistanceMaterial?(a(b,x),M(b,x)):x.isMeshNormalMaterial?a(b,x):x.isLineBasicMaterial?(s(b,x),x.isLineDashedMaterial&&o(b,x)):x.isPointsMaterial?l(b,x,v,E):x.isSpriteMaterial?f(b,x):x.isShadowMaterial?(b.color.value.copy(x.color),b.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function a(b,x){b.opacity.value=x.opacity,x.color&&b.diffuse.value.copy(x.color),x.emissive&&b.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(b.map.value=x.map,n(x.map,b.mapTransform)),x.alphaMap&&(b.alphaMap.value=x.alphaMap,n(x.alphaMap,b.alphaMapTransform)),x.bumpMap&&(b.bumpMap.value=x.bumpMap,n(x.bumpMap,b.bumpMapTransform),b.bumpScale.value=x.bumpScale,x.side===Br&&(b.bumpScale.value*=-1)),x.normalMap&&(b.normalMap.value=x.normalMap,n(x.normalMap,b.normalMapTransform),b.normalScale.value.copy(x.normalScale),x.side===Br&&b.normalScale.value.negate()),x.displacementMap&&(b.displacementMap.value=x.displacementMap,n(x.displacementMap,b.displacementMapTransform),b.displacementScale.value=x.displacementScale,b.displacementBias.value=x.displacementBias),x.emissiveMap&&(b.emissiveMap.value=x.emissiveMap,n(x.emissiveMap,b.emissiveMapTransform)),x.specularMap&&(b.specularMap.value=x.specularMap,n(x.specularMap,b.specularMapTransform)),x.alphaTest>0&&(b.alphaTest.value=x.alphaTest);let v=e.get(x),E=v.envMap,A=v.envMapRotation;E&&(b.envMap.value=E,Jl.copy(A),Jl.x*=-1,Jl.y*=-1,Jl.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Jl.y*=-1,Jl.z*=-1),b.envMapRotation.value.setFromMatrix4(qg.makeRotationFromEuler(Jl)),b.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,b.reflectivity.value=x.reflectivity,b.ior.value=x.ior,b.refractionRatio.value=x.refractionRatio),x.lightMap&&(b.lightMap.value=x.lightMap,b.lightMapIntensity.value=x.lightMapIntensity,n(x.lightMap,b.lightMapTransform)),x.aoMap&&(b.aoMap.value=x.aoMap,b.aoMapIntensity.value=x.aoMapIntensity,n(x.aoMap,b.aoMapTransform))}function s(b,x){b.diffuse.value.copy(x.color),b.opacity.value=x.opacity,x.map&&(b.map.value=x.map,n(x.map,b.mapTransform))}function o(b,x){b.dashSize.value=x.dashSize,b.totalSize.value=x.dashSize+x.gapSize,b.scale.value=x.scale}function l(b,x,v,E){b.diffuse.value.copy(x.color),b.opacity.value=x.opacity,b.size.value=x.size*v,b.scale.value=E*.5,x.map&&(b.map.value=x.map,n(x.map,b.uvTransform)),x.alphaMap&&(b.alphaMap.value=x.alphaMap,n(x.alphaMap,b.alphaMapTransform)),x.alphaTest>0&&(b.alphaTest.value=x.alphaTest)}function f(b,x){b.diffuse.value.copy(x.color),b.opacity.value=x.opacity,b.rotation.value=x.rotation,x.map&&(b.map.value=x.map,n(x.map,b.mapTransform)),x.alphaMap&&(b.alphaMap.value=x.alphaMap,n(x.alphaMap,b.alphaMapTransform)),x.alphaTest>0&&(b.alphaTest.value=x.alphaTest)}function u(b,x){b.specular.value.copy(x.specular),b.shininess.value=Math.max(x.shininess,1e-4)}function h(b,x){x.gradientMap&&(b.gradientMap.value=x.gradientMap)}function p(b,x){b.metalness.value=x.metalness,x.metalnessMap&&(b.metalnessMap.value=x.metalnessMap,n(x.metalnessMap,b.metalnessMapTransform)),b.roughness.value=x.roughness,x.roughnessMap&&(b.roughnessMap.value=x.roughnessMap,n(x.roughnessMap,b.roughnessMapTransform)),x.envMap&&(b.envMapIntensity.value=x.envMapIntensity)}function m(b,x,v){b.ior.value=x.ior,x.sheen>0&&(b.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),b.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(b.sheenColorMap.value=x.sheenColorMap,n(x.sheenColorMap,b.sheenColorMapTransform)),x.sheenRoughnessMap&&(b.sheenRoughnessMap.value=x.sheenRoughnessMap,n(x.sheenRoughnessMap,b.sheenRoughnessMapTransform))),x.clearcoat>0&&(b.clearcoat.value=x.clearcoat,b.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(b.clearcoatMap.value=x.clearcoatMap,n(x.clearcoatMap,b.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,n(x.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(b.clearcoatNormalMap.value=x.clearcoatNormalMap,n(x.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Br&&b.clearcoatNormalScale.value.negate())),x.dispersion>0&&(b.dispersion.value=x.dispersion),x.iridescence>0&&(b.iridescence.value=x.iridescence,b.iridescenceIOR.value=x.iridescenceIOR,b.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],b.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(b.iridescenceMap.value=x.iridescenceMap,n(x.iridescenceMap,b.iridescenceMapTransform)),x.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=x.iridescenceThicknessMap,n(x.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),x.transmission>0&&(b.transmission.value=x.transmission,b.transmissionSamplerMap.value=v.texture,b.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(b.transmissionMap.value=x.transmissionMap,n(x.transmissionMap,b.transmissionMapTransform)),b.thickness.value=x.thickness,x.thicknessMap&&(b.thicknessMap.value=x.thicknessMap,n(x.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=x.attenuationDistance,b.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(b.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(b.anisotropyMap.value=x.anisotropyMap,n(x.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=x.specularIntensity,b.specularColor.value.copy(x.specularColor),x.specularColorMap&&(b.specularColorMap.value=x.specularColorMap,n(x.specularColorMap,b.specularColorMapTransform)),x.specularIntensityMap&&(b.specularIntensityMap.value=x.specularIntensityMap,n(x.specularIntensityMap,b.specularIntensityMapTransform))}function _(b,x){x.matcap&&(b.matcap.value=x.matcap)}function M(b,x){let v=e.get(x).light;b.referencePosition.value.setFromMatrixPosition(v.matrixWorld),b.nearDistance.value=v.shadow.camera.near,b.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function jg(t,e,n,i){let r={},a={},s=[],o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,E){let A=E.program;i.uniformBlockBinding(v,A)}function f(v,E){let A=r[v.id];A===void 0&&(_(v),A=u(v),r[v.id]=A,v.addEventListener("dispose",b));let F=E.program;i.updateUBOMapping(v,F);let R=e.render.frame;a[v.id]!==R&&(p(v),a[v.id]=R)}function u(v){let E=h();v.__bindingPointIndex=E;let A=t.createBuffer(),F=v.__size,R=v.usage;return t.bindBuffer(t.UNIFORM_BUFFER,A),t.bufferData(t.UNIFORM_BUFFER,F,R),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,E,A),A}function h(){for(let v=0;v<o;v++)if(s.indexOf(v)===-1)return s.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(v){let E=r[v.id],A=v.uniforms,F=v.__cache;t.bindBuffer(t.UNIFORM_BUFFER,E);for(let R=0,U=A.length;R<U;R++){let V=Array.isArray(A[R])?A[R]:[A[R]];for(let T=0,c=V.length;T<c;T++){let g=V[T];if(m(g,R,T,F)===!0){let S=g.__offset,y=Array.isArray(g.value)?g.value:[g.value],I=0;for(let O=0;O<y.length;O++){let X=y[O],Z=M(X);typeof X=="number"||typeof X=="boolean"?(g.__data[0]=X,t.bufferSubData(t.UNIFORM_BUFFER,S+I,g.__data)):X.isMatrix3?(g.__data[0]=X.elements[0],g.__data[1]=X.elements[1],g.__data[2]=X.elements[2],g.__data[3]=0,g.__data[4]=X.elements[3],g.__data[5]=X.elements[4],g.__data[6]=X.elements[5],g.__data[7]=0,g.__data[8]=X.elements[6],g.__data[9]=X.elements[7],g.__data[10]=X.elements[8],g.__data[11]=0):(X.toArray(g.__data,I),I+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,S,g.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function m(v,E,A,F){let R=v.value,U=E+"_"+A;if(F[U]===void 0)return typeof R=="number"||typeof R=="boolean"?F[U]=R:F[U]=R.clone(),!0;{let V=F[U];if(typeof R=="number"||typeof R=="boolean"){if(V!==R)return F[U]=R,!0}else if(V.equals(R)===!1)return V.copy(R),!0}return!1}function _(v){let E=v.uniforms,A=0,F=16;for(let U=0,V=E.length;U<V;U++){let T=Array.isArray(E[U])?E[U]:[E[U]];for(let c=0,g=T.length;c<g;c++){let S=T[c],y=Array.isArray(S.value)?S.value:[S.value];for(let I=0,O=y.length;I<O;I++){let X=y[I],Z=M(X),J=A%F,me=J%Z.boundary,Ee=J+me;A+=me,Ee!==0&&F-Ee<Z.storage&&(A+=F-Ee),S.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),S.__offset=A,A+=Z.storage}}}let R=A%F;return R>0&&(A+=F-R),v.__size=A,v.__cache={},this}function M(v){let E={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(E.boundary=4,E.storage=4):v.isVector2?(E.boundary=8,E.storage=8):v.isVector3||v.isColor?(E.boundary=16,E.storage=12):v.isVector4?(E.boundary=16,E.storage=16):v.isMatrix3?(E.boundary=48,E.storage=48):v.isMatrix4?(E.boundary=64,E.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),E}function b(v){let E=v.target;E.removeEventListener("dispose",b);let A=s.indexOf(E.__bindingPointIndex);s.splice(A,1),t.deleteBuffer(r[E.id]),delete r[E.id],delete a[E.id]}function x(){for(let v in r)t.deleteBuffer(r[v]);s=[],r={},a={}}return{bind:l,update:f,dispose:x}}var eh=class{constructor(e={}){let{canvas:n=T4(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:f=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=s;let _=new Uint32Array(4),M=new Int32Array(4),b=null,x=null,v=[],E=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ya,this.toneMapping=Mo,this.toneMappingExposure=1;let A=this,F=!1,R=0,U=0,V=null,T=-1,c=null,g=new Ii,S=new Ii,y=null,I=new en(0),O=0,X=n.width,Z=n.height,J=1,me=null,Ee=null,we=new Ii(0,0,X,Z),ye=new Ii(0,0,X,Z),Kt=!1,ce=new ed,Te=!1,ze=!1;this.transmissionResolutionScale=1;let Pe=new Sn,ct=new Sn,At=new te,et=new Ii,Ln={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},On=!1;function Zt(){return V===null?J:1}let G=i;function jr(P,K){return n.getContext(P,K)}try{let P={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:f,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"174"}`),n.addEventListener("webglcontextlost",Me,!1),n.addEventListener("webglcontextrestored",Ge,!1),n.addEventListener("webglcontextcreationerror",Xe,!1),G===null){let K="webgl2";if(G=jr(K,P),G===null)throw jr(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Gt,Pt,lt,In,tt,H,w,ie,N,Y,j,pe,_e,Se,nt,ve,ke,dt,Mt,Ye,dn,Yt,Jn,q;function He(){Gt=new xM(G),Gt.init(),Yt=new Wg(G,Gt),Pt=new fM(G,Gt,e,Yt),lt=new Gg(G,Gt),Pt.reverseDepthBuffer&&p&&lt.buffers.depth.setReversed(!0),In=new MM(G),tt=new Lg,H=new Yg(G,Gt,lt,tt,Pt,Yt,In),w=new dM(A),ie=new mM(A),N=new Ab(G),Jn=new oM(G,N),Y=new bM(G,N,In,Jn),j=new yM(G,Y,N,In),Mt=new gM(G,Pt,H),ve=new cM(tt),pe=new Rg(A,w,ie,Gt,Pt,Jn,ve),_e=new Zg(A,tt),Se=new Ug,nt=new Vg(Gt),dt=new sM(A,w,ie,lt,j,m,l),ke=new zg(A,j,Pt),q=new jg(G,In,Pt,lt),Ye=new lM(G,Gt,In),dn=new _M(G,Gt,In),In.programs=pe.programs,A.capabilities=Pt,A.extensions=Gt,A.properties=tt,A.renderLists=Se,A.shadowMap=ke,A.state=lt,A.info=In}He();let fe=new Np(A,G);this.xr=fe,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let P=Gt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Gt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(P){P!==void 0&&(J=P,this.setSize(X,Z,!1))},this.getSize=function(P){return P.set(X,Z)},this.setSize=function(P,K,re=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=P,Z=K,n.width=Math.floor(P*J),n.height=Math.floor(K*J),re===!0&&(n.style.width=P+"px",n.style.height=K+"px"),this.setViewport(0,0,P,K)},this.getDrawingBufferSize=function(P){return P.set(X*J,Z*J).floor()},this.setDrawingBufferSize=function(P,K,re){X=P,Z=K,J=re,n.width=Math.floor(P*re),n.height=Math.floor(K*re),this.setViewport(0,0,P,K)},this.getCurrentViewport=function(P){return P.copy(g)},this.getViewport=function(P){return P.copy(we)},this.setViewport=function(P,K,re,se){P.isVector4?we.set(P.x,P.y,P.z,P.w):we.set(P,K,re,se),lt.viewport(g.copy(we).multiplyScalar(J).round())},this.getScissor=function(P){return P.copy(ye)},this.setScissor=function(P,K,re,se){P.isVector4?ye.set(P.x,P.y,P.z,P.w):ye.set(P,K,re,se),lt.scissor(S.copy(ye).multiplyScalar(J).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(P){lt.setScissorTest(Kt=P)},this.setOpaqueSort=function(P){me=P},this.setTransparentSort=function(P){Ee=P},this.getClearColor=function(P){return P.copy(dt.getClearColor())},this.setClearColor=function(){dt.setClearColor(...arguments)},this.getClearAlpha=function(){return dt.getClearAlpha()},this.setClearAlpha=function(){dt.setClearAlpha(...arguments)},this.clear=function(P=!0,K=!0,re=!0){let se=0;if(P){let ee=!1;if(V!==null){let Ae=V.texture.format;ee=Ae===v0||Ae===y0||Ae===g0}if(ee){let Ae=V.texture.type,Ne=Ae===ks||Ae===Fs||Ae===qf||Ae===Gl||Ae===_0||Ae===M0,We=dt.getClearColor(),qe=dt.getClearAlpha(),wt=We.r,Rt=We.g,pt=We.b;Ne?(_[0]=wt,_[1]=Rt,_[2]=pt,_[3]=qe,G.clearBufferuiv(G.COLOR,0,_)):(M[0]=wt,M[1]=Rt,M[2]=pt,M[3]=qe,G.clearBufferiv(G.COLOR,0,M))}else se|=G.COLOR_BUFFER_BIT}K&&(se|=G.DEPTH_BUFFER_BIT),re&&(se|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",Me,!1),n.removeEventListener("webglcontextrestored",Ge,!1),n.removeEventListener("webglcontextcreationerror",Xe,!1),dt.dispose(),Se.dispose(),nt.dispose(),tt.dispose(),w.dispose(),ie.dispose(),j.dispose(),Jn.dispose(),q.dispose(),pe.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",n3),fe.removeEventListener("sessionend",i3),Dl.stop()};function Me(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function Ge(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;let P=In.autoReset,K=ke.enabled,re=ke.autoUpdate,se=ke.needsUpdate,ee=ke.type;He(),In.autoReset=P,ke.enabled=K,ke.autoUpdate=re,ke.needsUpdate=se,ke.type=ee}function Xe(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Ot(P){let K=P.target;K.removeEventListener("dispose",Ot),Ri(K)}function Ri(P){br(P),tt.remove(P)}function br(P){let K=tt.get(P).programs;K!==void 0&&(K.forEach(function(re){pe.releaseProgram(re)}),P.isShaderMaterial&&pe.releaseShaderCache(P))}this.renderBufferDirect=function(P,K,re,se,ee,Ae){K===null&&(K=Ln);let Ne=ee.isMesh&&ee.matrixWorld.determinant()<0,We=A6(P,K,re,se,ee);lt.setMaterial(se,Ne);let qe=re.index,wt=1;if(se.wireframe===!0){if(qe=Y.getWireframeAttribute(re),qe===void 0)return;wt=2}let Rt=re.drawRange,pt=re.attributes.position,xn=Rt.start*wt,Dn=(Rt.start+Rt.count)*wt;Ae!==null&&(xn=Math.max(xn,Ae.start*wt),Dn=Math.min(Dn,(Ae.start+Ae.count)*wt)),qe!==null?(xn=Math.max(xn,0),Dn=Math.min(Dn,qe.count)):pt!=null&&(xn=Math.max(xn,0),Dn=Math.min(Dn,pt.count));let Oi=Dn-xn;if(Oi<0||Oi===1/0)return;Jn.setup(ee,se,We,re,qe);let Li,Mn=Ye;if(qe!==null&&(Li=N.get(qe),Mn=dn,Mn.setIndex(Li)),ee.isMesh)se.wireframe===!0?(lt.setLineWidth(se.wireframeLinewidth*Zt()),Mn.setMode(G.LINES)):Mn.setMode(G.TRIANGLES);else if(ee.isLine){let xt=se.linewidth;xt===void 0&&(xt=1),lt.setLineWidth(xt*Zt()),ee.isLineSegments?Mn.setMode(G.LINES):ee.isLineLoop?Mn.setMode(G.LINE_LOOP):Mn.setMode(G.LINE_STRIP)}else ee.isPoints?Mn.setMode(G.POINTS):ee.isSprite&&Mn.setMode(G.TRIANGLES);if(ee.isBatchedMesh)if(ee._multiDrawInstances!==null)qo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Mn.renderMultiDrawInstances(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount,ee._multiDrawInstances);else if(Gt.get("WEBGL_multi_draw"))Mn.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let xt=ee._multiDrawStarts,ur=ee._multiDrawCounts,En=ee._multiDrawCount,ls=qe?N.get(qe).bytesPerElement:1,wf=tt.get(se).currentProgram.getUniforms();for(let _a=0;_a<En;_a++)wf.setValue(G,"_gl_DrawID",_a),Mn.render(xt[_a]/ls,ur[_a])}else if(ee.isInstancedMesh)Mn.renderInstances(xn,Oi,ee.count);else if(re.isInstancedBufferGeometry){let xt=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,ur=Math.min(re.instanceCount,xt);Mn.renderInstances(xn,Oi,ur)}else Mn.render(xn,Oi)};function Un(P,K,re){P.transparent===!0&&P.side===Is&&P.forceSinglePass===!1?(P.side=Br,P.needsUpdate=!0,du(P,K,re),P.side=ho,P.needsUpdate=!0,du(P,K,re),P.side=Is):du(P,K,re)}this.compile=function(P,K,re=null){re===null&&(re=P),x=nt.get(re),x.init(K),E.push(x),re.traverseVisible(function(ee){ee.isLight&&ee.layers.test(K.layers)&&(x.pushLight(ee),ee.castShadow&&x.pushShadow(ee))}),P!==re&&P.traverseVisible(function(ee){ee.isLight&&ee.layers.test(K.layers)&&(x.pushLight(ee),ee.castShadow&&x.pushShadow(ee))}),x.setupLights();let se=new Set;return P.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Ae=ee.material;if(Ae)if(Array.isArray(Ae))for(let Ne=0;Ne<Ae.length;Ne++){let We=Ae[Ne];Un(We,re,ee),se.add(We)}else Un(Ae,re,ee),se.add(Ae)}),x=E.pop(),se},this.compileAsync=function(P,K,re=null){let se=this.compile(P,K,re);return new Promise(ee=>{function Ae(){if(se.forEach(function(Ne){tt.get(Ne).currentProgram.isReady()&&se.delete(Ne)}),se.size===0){ee(P);return}setTimeout(Ae,10)}Gt.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let os=null;function ro(P){os&&os(P)}function n3(){Dl.stop()}function i3(){Dl.start()}let Dl=new ex;Dl.setAnimationLoop(ro),typeof self<"u"&&Dl.setContext(self),this.setAnimationLoop=function(P){os=P,fe.setAnimationLoop(P),P===null?Dl.stop():Dl.start()},fe.addEventListener("sessionstart",n3),fe.addEventListener("sessionend",i3),this.render=function(P,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(K),K=fe.getCamera()),P.isScene===!0&&P.onBeforeRender(A,P,K,V),x=nt.get(P,E.length),x.init(K),E.push(x),ct.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),ce.setFromProjectionMatrix(ct),ze=this.localClippingEnabled,Te=ve.init(this.clippingPlanes,ze),b=Se.get(P,v.length),b.init(),v.push(b),fe.enabled===!0&&fe.isPresenting===!0){let Ae=A.xr.getDepthSensingMesh();Ae!==null&&w1(Ae,K,-1/0,A.sortObjects)}w1(P,K,0,A.sortObjects),b.finish(),A.sortObjects===!0&&b.sort(me,Ee),On=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,On&&dt.addToRenderList(b,P),this.info.render.frame++,Te===!0&&ve.beginShadows();let re=x.state.shadowsArray;ke.render(re,P,K),Te===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset();let se=b.opaque,ee=b.transmissive;if(x.setupLights(),K.isArrayCamera){let Ae=K.cameras;if(ee.length>0)for(let Ne=0,We=Ae.length;Ne<We;Ne++){let qe=Ae[Ne];a3(se,ee,P,qe)}On&&dt.render(P);for(let Ne=0,We=Ae.length;Ne<We;Ne++){let qe=Ae[Ne];r3(b,P,qe,qe.viewport)}}else ee.length>0&&a3(se,ee,P,K),On&&dt.render(P),r3(b,P,K);V!==null&&U===0&&(H.updateMultisampleRenderTarget(V),H.updateRenderTargetMipmap(V)),P.isScene===!0&&P.onAfterRender(A,P,K),Jn.resetDefaultState(),T=-1,c=null,E.pop(),E.length>0?(x=E[E.length-1],Te===!0&&ve.setGlobalState(A.clippingPlanes,x.state.camera)):x=null,v.pop(),v.length>0?b=v[v.length-1]:b=null};function w1(P,K,re,se){if(P.visible===!1)return;if(P.layers.test(K.layers)){if(P.isGroup)re=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(K);else if(P.isLight)x.pushLight(P),P.castShadow&&x.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||ce.intersectsSprite(P)){se&&et.setFromMatrixPosition(P.matrixWorld).applyMatrix4(ct);let Ne=j.update(P),We=P.material;We.visible&&b.push(P,Ne,We,re,et.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||ce.intersectsObject(P))){let Ne=j.update(P),We=P.material;if(se&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),et.copy(P.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),et.copy(Ne.boundingSphere.center)),et.applyMatrix4(P.matrixWorld).applyMatrix4(ct)),Array.isArray(We)){let qe=Ne.groups;for(let wt=0,Rt=qe.length;wt<Rt;wt++){let pt=qe[wt],xn=We[pt.materialIndex];xn&&xn.visible&&b.push(P,Ne,xn,re,et.z,pt)}}else We.visible&&b.push(P,Ne,We,re,et.z,null)}}let Ae=P.children;for(let Ne=0,We=Ae.length;Ne<We;Ne++)w1(Ae[Ne],K,re,se)}function r3(P,K,re,se){let ee=P.opaque,Ae=P.transmissive,Ne=P.transparent;x.setupLightsView(re),Te===!0&&ve.setGlobalState(A.clippingPlanes,re),se&&lt.viewport(g.copy(se)),ee.length>0&&cu(ee,K,re),Ae.length>0&&cu(Ae,K,re),Ne.length>0&&cu(Ne,K,re),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function a3(P,K,re,se){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[se.id]===void 0&&(x.state.transmissionRenderTarget[se.id]=new Na(1,1,{generateMipmaps:!0,type:Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float")?Zf:ks,minFilter:Us,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:bn.workingColorSpace}));let Ae=x.state.transmissionRenderTarget[se.id],Ne=se.viewport||g;Ae.setSize(Ne.z*A.transmissionResolutionScale,Ne.w*A.transmissionResolutionScale);let We=A.getRenderTarget();A.setRenderTarget(Ae),A.getClearColor(I),O=A.getClearAlpha(),O<1&&A.setClearColor(16777215,.5),A.clear(),On&&dt.render(re);let qe=A.toneMapping;A.toneMapping=Mo;let wt=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),x.setupLightsView(se),Te===!0&&ve.setGlobalState(A.clippingPlanes,se),cu(P,re,se),H.updateMultisampleRenderTarget(Ae),H.updateRenderTargetMipmap(Ae),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let pt=0,xn=K.length;pt<xn;pt++){let Dn=K[pt],Oi=Dn.object,Li=Dn.geometry,Mn=Dn.material,xt=Dn.group;if(Mn.side===Is&&Oi.layers.test(se.layers)){let ur=Mn.side;Mn.side=Br,Mn.needsUpdate=!0,s3(Oi,re,se,Li,Mn,xt),Mn.side=ur,Mn.needsUpdate=!0,Rt=!0}}Rt===!0&&(H.updateMultisampleRenderTarget(Ae),H.updateRenderTargetMipmap(Ae))}A.setRenderTarget(We),A.setClearColor(I,O),wt!==void 0&&(se.viewport=wt),A.toneMapping=qe}function cu(P,K,re){let se=K.isScene===!0?K.overrideMaterial:null;for(let ee=0,Ae=P.length;ee<Ae;ee++){let Ne=P[ee],We=Ne.object,qe=Ne.geometry,wt=se===null?Ne.material:se,Rt=Ne.group;We.layers.test(re.layers)&&s3(We,K,re,qe,wt,Rt)}}function s3(P,K,re,se,ee,Ae){P.onBeforeRender(A,K,re,se,ee,Ae),P.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),ee.onBeforeRender(A,K,re,se,P,Ae),ee.transparent===!0&&ee.side===Is&&ee.forceSinglePass===!1?(ee.side=Br,ee.needsUpdate=!0,A.renderBufferDirect(re,K,se,ee,P,Ae),ee.side=ho,ee.needsUpdate=!0,A.renderBufferDirect(re,K,se,ee,P,Ae),ee.side=Is):A.renderBufferDirect(re,K,se,ee,P,Ae),P.onAfterRender(A,K,re,se,ee,Ae)}function du(P,K,re){K.isScene!==!0&&(K=Ln);let se=tt.get(P),ee=x.state.lights,Ae=x.state.shadowsArray,Ne=ee.state.version,We=pe.getParameters(P,ee.state,Ae,K,re),qe=pe.getProgramCacheKey(We),wt=se.programs;se.environment=P.isMeshStandardMaterial?K.environment:null,se.fog=K.fog,se.envMap=(P.isMeshStandardMaterial?ie:w).get(P.envMap||se.environment),se.envMapRotation=se.environment!==null&&P.envMap===null?K.environmentRotation:P.envMapRotation,wt===void 0&&(P.addEventListener("dispose",Ot),wt=new Map,se.programs=wt);let Rt=wt.get(qe);if(Rt!==void 0){if(se.currentProgram===Rt&&se.lightsStateVersion===Ne)return l3(P,We),Rt}else We.uniforms=pe.getUniforms(P),P.onBeforeCompile(We,A),Rt=pe.acquireProgram(We,qe),wt.set(qe,Rt),se.uniforms=We.uniforms;let pt=se.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(pt.clippingPlanes=ve.uniform),l3(P,We),se.needsLights=D6(P),se.lightsStateVersion=Ne,se.needsLights&&(pt.ambientLightColor.value=ee.state.ambient,pt.lightProbe.value=ee.state.probe,pt.directionalLights.value=ee.state.directional,pt.directionalLightShadows.value=ee.state.directionalShadow,pt.spotLights.value=ee.state.spot,pt.spotLightShadows.value=ee.state.spotShadow,pt.rectAreaLights.value=ee.state.rectArea,pt.ltc_1.value=ee.state.rectAreaLTC1,pt.ltc_2.value=ee.state.rectAreaLTC2,pt.pointLights.value=ee.state.point,pt.pointLightShadows.value=ee.state.pointShadow,pt.hemisphereLights.value=ee.state.hemi,pt.directionalShadowMap.value=ee.state.directionalShadowMap,pt.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,pt.spotShadowMap.value=ee.state.spotShadowMap,pt.spotLightMatrix.value=ee.state.spotLightMatrix,pt.spotLightMap.value=ee.state.spotLightMap,pt.pointShadowMap.value=ee.state.pointShadowMap,pt.pointShadowMatrix.value=ee.state.pointShadowMatrix),se.currentProgram=Rt,se.uniformsList=null,Rt}function o3(P){if(P.uniformsList===null){let K=P.currentProgram.getUniforms();P.uniformsList=nc.seqWithValue(K.seq,P.uniforms)}return P.uniformsList}function l3(P,K){let re=tt.get(P);re.outputColorSpace=K.outputColorSpace,re.batching=K.batching,re.batchingColor=K.batchingColor,re.instancing=K.instancing,re.instancingColor=K.instancingColor,re.instancingMorph=K.instancingMorph,re.skinning=K.skinning,re.morphTargets=K.morphTargets,re.morphNormals=K.morphNormals,re.morphColors=K.morphColors,re.morphTargetsCount=K.morphTargetsCount,re.numClippingPlanes=K.numClippingPlanes,re.numIntersection=K.numClipIntersection,re.vertexAlphas=K.vertexAlphas,re.vertexTangents=K.vertexTangents,re.toneMapping=K.toneMapping}function A6(P,K,re,se,ee){K.isScene!==!0&&(K=Ln),H.resetTextureUnits();let Ae=K.fog,Ne=se.isMeshStandardMaterial?K.environment:null,We=V===null?A.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Bl,qe=(se.isMeshStandardMaterial?ie:w).get(se.envMap||Ne),wt=se.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,Rt=!!re.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),pt=!!re.morphAttributes.position,xn=!!re.morphAttributes.normal,Dn=!!re.morphAttributes.color,Oi=Mo;se.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Oi=A.toneMapping);let Li=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Mn=Li!==void 0?Li.length:0,xt=tt.get(se),ur=x.state.lights;if(Te===!0&&(ze===!0||P!==c)){let Ir=P===c&&se.id===T;ve.setState(se,P,Ir)}let En=!1;se.version===xt.__version?(xt.needsLights&&xt.lightsStateVersion!==ur.state.version||xt.outputColorSpace!==We||ee.isBatchedMesh&&xt.batching===!1||!ee.isBatchedMesh&&xt.batching===!0||ee.isBatchedMesh&&xt.batchingColor===!0&&ee.colorTexture===null||ee.isBatchedMesh&&xt.batchingColor===!1&&ee.colorTexture!==null||ee.isInstancedMesh&&xt.instancing===!1||!ee.isInstancedMesh&&xt.instancing===!0||ee.isSkinnedMesh&&xt.skinning===!1||!ee.isSkinnedMesh&&xt.skinning===!0||ee.isInstancedMesh&&xt.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&xt.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&xt.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&xt.instancingMorph===!1&&ee.morphTexture!==null||xt.envMap!==qe||se.fog===!0&&xt.fog!==Ae||xt.numClippingPlanes!==void 0&&(xt.numClippingPlanes!==ve.numPlanes||xt.numIntersection!==ve.numIntersection)||xt.vertexAlphas!==wt||xt.vertexTangents!==Rt||xt.morphTargets!==pt||xt.morphNormals!==xn||xt.morphColors!==Dn||xt.toneMapping!==Oi||xt.morphTargetsCount!==Mn)&&(En=!0):(En=!0,xt.__version=se.version);let ls=xt.currentProgram;En===!0&&(ls=du(se,K,ee));let wf=!1,_a=!1,Bc=!1,yi=ls.getUniforms(),ka=xt.uniforms;if(lt.useProgram(ls.program)&&(wf=!0,_a=!0,Bc=!0),se.id!==T&&(T=se.id,_a=!0),wf||c!==P){lt.buffers.depth.getReversed()?(Pe.copy(P.projectionMatrix),w4(Pe),D4(Pe),yi.setValue(G,"projectionMatrix",Pe)):yi.setValue(G,"projectionMatrix",P.projectionMatrix),yi.setValue(G,"viewMatrix",P.matrixWorldInverse);let Kr=yi.map.cameraPosition;Kr!==void 0&&Kr.setValue(G,At.setFromMatrixPosition(P.matrixWorld)),Pt.logarithmicDepthBuffer&&yi.setValue(G,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&yi.setValue(G,"isOrthographic",P.isOrthographicCamera===!0),c!==P&&(c=P,_a=!0,Bc=!0)}if(ee.isSkinnedMesh){yi.setOptional(G,ee,"bindMatrix"),yi.setOptional(G,ee,"bindMatrixInverse");let Ir=ee.skeleton;Ir&&(Ir.boneTexture===null&&Ir.computeBoneTexture(),yi.setValue(G,"boneTexture",Ir.boneTexture,H))}ee.isBatchedMesh&&(yi.setOptional(G,ee,"batchingTexture"),yi.setValue(G,"batchingTexture",ee._matricesTexture,H),yi.setOptional(G,ee,"batchingIdTexture"),yi.setValue(G,"batchingIdTexture",ee._indirectTexture,H),yi.setOptional(G,ee,"batchingColorTexture"),ee._colorsTexture!==null&&yi.setValue(G,"batchingColorTexture",ee._colorsTexture,H));let Fa=re.morphAttributes;if((Fa.position!==void 0||Fa.normal!==void 0||Fa.color!==void 0)&&Mt.update(ee,re,ls),(_a||xt.receiveShadow!==ee.receiveShadow)&&(xt.receiveShadow=ee.receiveShadow,yi.setValue(G,"receiveShadow",ee.receiveShadow)),se.isMeshGouraudMaterial&&se.envMap!==null&&(ka.envMap.value=qe,ka.flipEnvMap.value=qe.isCubeTexture&&qe.isRenderTargetTexture===!1?-1:1),se.isMeshStandardMaterial&&se.envMap===null&&K.environment!==null&&(ka.envMapIntensity.value=K.environmentIntensity),_a&&(yi.setValue(G,"toneMappingExposure",A.toneMappingExposure),xt.needsLights&&w6(ka,Bc),Ae&&se.fog===!0&&_e.refreshFogUniforms(ka,Ae),_e.refreshMaterialUniforms(ka,se,J,Z,x.state.transmissionRenderTarget[P.id]),nc.upload(G,o3(xt),ka,H)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(nc.upload(G,o3(xt),ka,H),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&yi.setValue(G,"center",ee.center),yi.setValue(G,"modelViewMatrix",ee.modelViewMatrix),yi.setValue(G,"normalMatrix",ee.normalMatrix),yi.setValue(G,"modelMatrix",ee.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){let Ir=se.uniformsGroups;for(let Kr=0,D1=Ir.length;Kr<D1;Kr++){let El=Ir[Kr];q.update(El,ls),q.bind(El,ls)}}return ls}function w6(P,K){P.ambientLightColor.needsUpdate=K,P.lightProbe.needsUpdate=K,P.directionalLights.needsUpdate=K,P.directionalLightShadows.needsUpdate=K,P.pointLights.needsUpdate=K,P.pointLightShadows.needsUpdate=K,P.spotLights.needsUpdate=K,P.spotLightShadows.needsUpdate=K,P.rectAreaLights.needsUpdate=K,P.hemisphereLights.needsUpdate=K}function D6(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(P,K,re){tt.get(P.texture).__webglTexture=K,tt.get(P.depthTexture).__webglTexture=re;let se=tt.get(P);se.__hasExternalTextures=!0,se.__autoAllocateDepthBuffer=re===void 0,se.__autoAllocateDepthBuffer||Gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),se.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,K){let re=tt.get(P);re.__webglFramebuffer=K,re.__useDefaultFramebuffer=K===void 0};let E6=G.createFramebuffer();this.setRenderTarget=function(P,K=0,re=0){V=P,R=K,U=re;let se=!0,ee=null,Ae=!1,Ne=!1;if(P){let qe=tt.get(P);if(qe.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(G.FRAMEBUFFER,null),se=!1;else if(qe.__webglFramebuffer===void 0)H.setupRenderTarget(P);else if(qe.__hasExternalTextures)H.rebindTextures(P,tt.get(P.texture).__webglTexture,tt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let pt=P.depthTexture;if(qe.__boundDepthTexture!==pt){if(pt!==null&&tt.has(pt)&&(P.width!==pt.image.width||P.height!==pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");H.setupDepthRenderbuffer(P)}}let wt=P.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(Ne=!0);let Rt=tt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Rt[K])?ee=Rt[K][re]:ee=Rt[K],Ae=!0):P.samples>0&&H.useMultisampledRTT(P)===!1?ee=tt.get(P).__webglMultisampledFramebuffer:Array.isArray(Rt)?ee=Rt[re]:ee=Rt,g.copy(P.viewport),S.copy(P.scissor),y=P.scissorTest}else g.copy(we).multiplyScalar(J).floor(),S.copy(ye).multiplyScalar(J).floor(),y=Kt;if(re!==0&&(ee=E6),lt.bindFramebuffer(G.FRAMEBUFFER,ee)&&se&&lt.drawBuffers(P,ee),lt.viewport(g),lt.scissor(S),lt.setScissorTest(y),Ae){let qe=tt.get(P.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+K,qe.__webglTexture,re)}else if(Ne){let qe=tt.get(P.texture),wt=K;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,qe.__webglTexture,re,wt)}else if(P!==null&&re!==0){let qe=tt.get(P.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,qe.__webglTexture,re)}T=-1},this.readRenderTargetPixels=function(P,K,re,se,ee,Ae,Ne){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=tt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ne!==void 0&&(We=We[Ne]),We){lt.bindFramebuffer(G.FRAMEBUFFER,We);try{let qe=P.texture,wt=qe.format,Rt=qe.type;if(!Pt.textureFormatReadable(wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pt.textureTypeReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=P.width-se&&re>=0&&re<=P.height-ee&&G.readPixels(K,re,se,ee,Yt.convert(wt),Yt.convert(Rt),Ae)}finally{let qe=V!==null?tt.get(V).__webglFramebuffer:null;lt.bindFramebuffer(G.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(P,K,re,se,ee,Ae,Ne){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=tt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ne!==void 0&&(We=We[Ne]),We){let qe=P.texture,wt=qe.format,Rt=qe.type;if(!Pt.textureFormatReadable(wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pt.textureTypeReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=P.width-se&&re>=0&&re<=P.height-ee){lt.bindFramebuffer(G.FRAMEBUFFER,We);let pt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,pt),G.bufferData(G.PIXEL_PACK_BUFFER,Ae.byteLength,G.STREAM_READ),G.readPixels(K,re,se,ee,Yt.convert(wt),Yt.convert(Rt),0);let xn=V!==null?tt.get(V).__webglFramebuffer:null;lt.bindFramebuffer(G.FRAMEBUFFER,xn);let Dn=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await A4(G,Dn,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,pt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Ae),G.deleteBuffer(pt),G.deleteSync(Dn),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,K=null,re=0){P.isTexture!==!0&&(qo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,P=arguments[1]);let se=Math.pow(2,-re),ee=Math.floor(P.image.width*se),Ae=Math.floor(P.image.height*se),Ne=K!==null?K.x:0,We=K!==null?K.y:0;H.setTexture2D(P,0),G.copyTexSubImage2D(G.TEXTURE_2D,re,0,0,Ne,We,ee,Ae),lt.unbindTexture()};let C6=G.createFramebuffer(),P6=G.createFramebuffer();this.copyTextureToTexture=function(P,K,re=null,se=null,ee=0,Ae=null){P.isTexture!==!0&&(qo("WebGLRenderer: copyTextureToTexture function signature has changed."),se=arguments[0]||null,P=arguments[1],K=arguments[2],Ae=arguments[3]||0,re=null),Ae===null&&(ee!==0?(qo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ae=ee,ee=0):Ae=0);let Ne,We,qe,wt,Rt,pt,xn,Dn,Oi,Li=P.isCompressedTexture?P.mipmaps[Ae]:P.image;if(re!==null)Ne=re.max.x-re.min.x,We=re.max.y-re.min.y,qe=re.isBox3?re.max.z-re.min.z:1,wt=re.min.x,Rt=re.min.y,pt=re.isBox3?re.min.z:0;else{let Fa=Math.pow(2,-ee);Ne=Math.floor(Li.width*Fa),We=Math.floor(Li.height*Fa),P.isDataArrayTexture?qe=Li.depth:P.isData3DTexture?qe=Math.floor(Li.depth*Fa):qe=1,wt=0,Rt=0,pt=0}se!==null?(xn=se.x,Dn=se.y,Oi=se.z):(xn=0,Dn=0,Oi=0);let Mn=Yt.convert(K.format),xt=Yt.convert(K.type),ur;K.isData3DTexture?(H.setTexture3D(K,0),ur=G.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(H.setTexture2DArray(K,0),ur=G.TEXTURE_2D_ARRAY):(H.setTexture2D(K,0),ur=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,K.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,K.unpackAlignment);let En=G.getParameter(G.UNPACK_ROW_LENGTH),ls=G.getParameter(G.UNPACK_IMAGE_HEIGHT),wf=G.getParameter(G.UNPACK_SKIP_PIXELS),_a=G.getParameter(G.UNPACK_SKIP_ROWS),Bc=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Li.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Li.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,wt),G.pixelStorei(G.UNPACK_SKIP_ROWS,Rt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,pt);let yi=P.isDataArrayTexture||P.isData3DTexture,ka=K.isDataArrayTexture||K.isData3DTexture;if(P.isDepthTexture){let Fa=tt.get(P),Ir=tt.get(K),Kr=tt.get(Fa.__renderTarget),D1=tt.get(Ir.__renderTarget);lt.bindFramebuffer(G.READ_FRAMEBUFFER,Kr.__webglFramebuffer),lt.bindFramebuffer(G.DRAW_FRAMEBUFFER,D1.__webglFramebuffer);for(let El=0;El<qe;El++)yi&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,tt.get(P).__webglTexture,ee,pt+El),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,tt.get(K).__webglTexture,Ae,Oi+El)),G.blitFramebuffer(wt,Rt,Ne,We,xn,Dn,Ne,We,G.DEPTH_BUFFER_BIT,G.NEAREST);lt.bindFramebuffer(G.READ_FRAMEBUFFER,null),lt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(ee!==0||P.isRenderTargetTexture||tt.has(P)){let Fa=tt.get(P),Ir=tt.get(K);lt.bindFramebuffer(G.READ_FRAMEBUFFER,C6),lt.bindFramebuffer(G.DRAW_FRAMEBUFFER,P6);for(let Kr=0;Kr<qe;Kr++)yi?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Fa.__webglTexture,ee,pt+Kr):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Fa.__webglTexture,ee),ka?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ir.__webglTexture,Ae,Oi+Kr):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ir.__webglTexture,Ae),ee!==0?G.blitFramebuffer(wt,Rt,Ne,We,xn,Dn,Ne,We,G.COLOR_BUFFER_BIT,G.NEAREST):ka?G.copyTexSubImage3D(ur,Ae,xn,Dn,Oi+Kr,wt,Rt,Ne,We):G.copyTexSubImage2D(ur,Ae,xn,Dn,wt,Rt,Ne,We);lt.bindFramebuffer(G.READ_FRAMEBUFFER,null),lt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else ka?P.isDataTexture||P.isData3DTexture?G.texSubImage3D(ur,Ae,xn,Dn,Oi,Ne,We,qe,Mn,xt,Li.data):K.isCompressedArrayTexture?G.compressedTexSubImage3D(ur,Ae,xn,Dn,Oi,Ne,We,qe,Mn,Li.data):G.texSubImage3D(ur,Ae,xn,Dn,Oi,Ne,We,qe,Mn,xt,Li):P.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Ae,xn,Dn,Ne,We,Mn,xt,Li.data):P.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Ae,xn,Dn,Li.width,Li.height,Mn,Li.data):G.texSubImage2D(G.TEXTURE_2D,Ae,xn,Dn,Ne,We,Mn,xt,Li);G.pixelStorei(G.UNPACK_ROW_LENGTH,En),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ls),G.pixelStorei(G.UNPACK_SKIP_PIXELS,wf),G.pixelStorei(G.UNPACK_SKIP_ROWS,_a),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Bc),Ae===0&&K.generateMipmaps&&G.generateMipmap(ur),lt.unbindTexture()},this.copyTextureToTexture3D=function(P,K,re=null,se=null,ee=0){return P.isTexture!==!0&&(qo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),re=arguments[0]||null,se=arguments[1]||null,P=arguments[2],K=arguments[3],ee=arguments[4]||0),qo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,K,re,se,ee)},this.initRenderTarget=function(P){tt.get(P).__webglFramebuffer===void 0&&H.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?H.setTextureCube(P,0):P.isData3DTexture?H.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?H.setTexture2DArray(P,0):H.setTexture2D(P,0),lt.unbindTexture()},this.resetState=function(){R=0,U=0,V=null,lt.reset(),Jn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorspace=bn._getDrawingBufferColorSpace(e),n.unpackColorSpace=bn._getUnpackColorSpace()}};var Op=new Map,$p=new Map,nh=(t,e)=>(Op.has(t)||Op.set(t,e()),Op.get(t)),ax=0;function sx(t){ax=t|0}function hs(){let t=ax+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}var yd=t=>t[Math.floor(hs()*t.length)];function ox(t,e,n,i,r,a,s,o){return e.position.set(n,i,r),e.rotation.set(s||0,a||0,o||0,"YXZ"),t.add(e),e}function C(t,e=0,n=0,i=0,r=0,a=0,s=0){return ox(t,new vi,e,n,i,r,a,s)}function Fe(t,e,n){return t.userData.spin={axis:e,speed:n},t}function vd(t,e,n,i,r,a,s,o,l,f,u,h){$p.has(o)||$p.set(o,new ta({color:o}));let p=new Tn(l,$p.get(o));return p.scale.set(r||1e-5,a||1e-5,s||1e-5),ox(t,p,e,n,i,f,u,h)}var Kg=new Yo(1,1,1);function d(t,e,n,i,r,a,s,o,l,f,u){return vd(t,e,n,i,r,a,s,o,Kg,l,f,u)}function B(t,e,n,i,r,a,s,o,l=0){return vd(t,e,n,i,r,a,s,o,nh("b"+l,()=>new rd(1,l)))}function k(t,e,n,i,r,a,s,o,l=12,f=0,u=0,h=0){let p=Math.max(r,a,1e-4);return vd(t,e,n,i,p,s,p,o,nh("c"+l+"_"+(r/p).toFixed(4)+"_"+(a/p).toFixed(4),()=>new id(r/p,a/p,1,l,1)),h,f,u)}function ae(t,e,n,i,r,a,s,o=24,l=0,f=0,u=0){return vd(t,e,n,i,r,r,r,s,nh("t"+o+"_"+(a/r).toFixed(4),()=>new od(1,a/r,6,o)),f,l,u)}function un(t,e,n,i,r,a,s,o,l=0){return Le(t,e,n,i,r,a,s,o,0,s,l)}function Le(t,e,n,i,r,a,s,o,l=0,f=0,u=0){let h=nh("h"+(l/r).toFixed(4)+"_"+(f/s).toFixed(4),()=>{let p=[],m=[];for(let b=0;b<8;b++){let x=b%4,v=b>3;p.push([(x===0||x===3?-.5:.5)*(v?l/r:1),v?1:0,(x<2?-.5:.5)*(v?f/s:1)])}function _(b,x,v){m.push(...p[b],...p[x],...p[v])}for(let b=0;b<4;b++){let x=(b+1)%4;_(b,b+4,x),_(x,b+4,x+4)}_(0,1,2),_(0,2,3),_(4,6,5),_(4,7,6);let M=new Ni;return M.setAttribute("position",new gn(m,3)),M.computeVertexNormals(),M});return vd(t,e,n,i,r,a,s,o,h,u)}var e9=new te(0,1,0);function W(t,e,n,i,r,a,s,o,l,f=o){let u=new te(r-e,a-n,s-i),h=d(t,(e+r)/2,(n+a)/2,(i+s)/2,o,u.length(),f,l);return h.quaternion.setFromUnitVectors(e9,u.normalize()),h}function mt(t,e,n,i,r,a="#eddbb9",s=.02){return d(t,e,s*.5,n,i,s,r,a)}function St(t,e,n,i,r=.27,a=.32,s=0,o="#fff5de",l="#487798",f=!0){let u=C(t,e,n,i,s),h=Math.min(r,a)*.091;return d(u,0,0,.009,r,a,.034,o),d(u,0,0,.026,r-h*2,a-h*2,.012,l),d(u,0,-a*.48,.029,r+h*2,h*1.5,.061,o),f&&(d(u,0,0,.035,h*.61,a-.02,.01,o),d(u,0,a*.108,.036,r-.02,h*.62,.012,o)),u}function Qe(t,e,n,i,r=.3,a=.48,s=0,o="#925132",l="#ffefcf"){let f=C(t,e,n,i,s);return d(f,0,a*.5,.017,r,a,.048,l),d(f,0,a*.469,.041,r*.82,a*.938,.024,o),d(f,0,a*.664,.055,r*.59,a*.31,.013,"#3f6076"),d(f,0,a*.916,.06,r*1.08,a*.07,.096,l),B(f,r*.262,a*.39,.069,.024,.023,.024,"#ffbc41"),f}var t9=[["#569332","#7bb83a","#b5d74c"],["#348958","#53ac54","#88ce58"],["#518d32","#84b831","#c2d749"],["#368f47","#62b342","#94d447"],["#237c55","#42a655","#72ca5b"]];function De(t,e,n,i,r=1,a=0){let s=C(t,e,n,i,hs()*6);s.scale.setScalar(r);let o=yd(a===3?[["#d86575","#f58f96","#ffb6ae"],["#ed7a93","#fc9db3","#ffcdca"]]:t9);if(k(s,0,.265,0,.037,.065,.53,"#835238",7),a===1){let l=yd([["#1d7053","#248457","#38a259"],["#29734c","#3a9259","#64b34e"],["#236a60","#2c8a69","#40a875"]]);for(let f=0;f<3;f++)k(s,0,.42+f*.19,0,.018,.3-f*.052,.437,l[f],9,0,0,f*.14)}else if(a===2)B(s,0,.557,0,.18,.478,.18,"#258052"),B(s,.012,.73,.002,.137,.327,.144,"#50a94b");else{W(s,-.004,.276,0,.186,.51,.04,.047,"#77442e"),W(s,.003,.365,0,-.173,.535,.04,.05,"#77442e");let l=.87+hs()*.24;B(s,0,.62,0,.362*l,.36,.334*l,o[0]),B(s,-.035,.693,.006,.338*l,.321,.323*l,o[1]);for(let f=0;f<4;f++){let u=1.57*f+.23,h=.59+hs()*.22,p=.142+hs()*.065;B(s,Math.cos(u)*.235*l,h,Math.sin(u)*.221*l,p*l,p*1.09,p*l,o[h>.73?2:1])}B(s,-.042,.87,-.02,.217,.181,.221,o[2])}return s}function Tt(t,e,n,i,r=.15,a=yd(["#87bd39","#52a64a","#389648","#76bc40","#99c640"])){let s=B(t,e,n+r*.62,i,r,r*.93,r,a);return s.rotation.y=hs()*6,s}function Jt(t,e,n,i,r="#ff7956",a=.065){B(t,e,n+a*.38,i,a*1.37,a*.79,a,"#61a139");for(let s=0;s<3;s++)B(t,e+(s-1)*a*.76,n+a*(s===1?1.29:1.02),i+a*(s===1?-.4:.4),a*.55,a*.58,a*.55,s===1?"#fff8d4":r)}function Hs(t,e,n,i,r=.13,a=yd(["#a7abb2","#909eaa","#c7c6bd","#a7acaf"])){let s=B(t,e,n+r*.247,i,r,r*(.39+hs()*.43),r*(.6+hs()*.4),a);return s.rotation.y=6*hs(),s}function ia(t,e,n,i,r){return t.userData.lamp={tint:e,power:n,reach:i,halo:r},t}var An=Math.PI,ge=An/2,D=[-1,1],vt=Math.sin,It=Math.cos,L="#fffae6",st="#f8ce93",li="#fffdf9",ne="#253c5a",bt="#476689",hn="#197a9b",Ue="#2671c3",Ft="#38bcd5",Qn="#417c93",Ve="#79f4fc",Q="#cf3549",Ze="#f75a35",wi="#ffb08c",_t="#f67594",Ke="#ffdf64",z="#ffac29",Di="#c97138",Ut="#995434",oe="#683c34",$n="#92dec4",de="#128889",$t="#206560",gt="#78b943",Hr="#ac97e3",Fn="#664899",ar="#c3573e",le=(t,e,n)=>{for(let i=0;i<t;i++)n((i-(t-1)*.5)*e,i)},ue=(t,e,n,i=0)=>{for(let r=0;r<t;r++){let a=i+r*2*An/t;n(e*vt(a),e*It(a),a,r)}},$=(t,e,n,i,r,a,s,o=20)=>k(t,e,n+a/2,i,r,r,a,s,o),xe=(t,e,n,i,r,a)=>B(t,e,n,i,r,r,r,a),Re=(t,e,n,i,r,a,s=.045)=>k(t,e,n,i,r,r,s,a,24,ge);function it(t,e,n,i,r=0){return t.userData.spin={kind:e,speed:n,amount:i,phase:r},t}function Zo(t,e,n,i,r,a,s,o){t.push({id:"bay_"+e,name:n,w:i,d:r,fresh:!0,secret:o,build(l){let f=a||"#edce9e";d(l,0,.018,0,i-.034,.04,r-.034,a?"#bf956f":"#a46545"),d(l,0,.042,0,i-.055,.033,r-.055,f);let u=C(l,0,.058,0);s(u,i,r)}})}var Ei="#a4ce60",sr="#ead6b0",Oa="#d6945f",fi="#f7e2ca",ra="#b9c9d1";function or(t,e,n,i=.48,r=3,a=fi){for(let s=0;s<r;s++)d(t,e,.012+s*.006,n-s*.112,i,.024+s*.012,.101,a)}function aa(t,e,n,i,r=.11,a=_t){k(t,e,n+r*.55,i,r,r*.74,r*1.1,Di,9),$(t,e,n+r*.87,i,r*1.08,r*.27,st,9),Tt(t,e,n+1.07*r,i,r*1.18),Jt(t,e,n+r*2,i,a,r*.65)}function Xn(t,e,n,i=0){let r=e/2-.23,a=n/2-.2;for(let s of D)i===1?aa(t,s*r,0,a,.106,s>0?Q:Ke):(Tt(t,s*r,0,a,.16),Jt(t,s*(r-.18),.013,a,s>0?Q:Ke,.074)),i===0&&De(t,s*r,0,-n/2+.23,.84,2)}function hr(t,e,n,i,r=.86){let a=C(t,e,n,i);a.scale.setScalar(r),$(a,0,0,0,.082,.115,ne,8),$(a,0,.09,0,.033,.64,$t,8),ia(k(a,0,.8,0,.114,.073,.205,"#fff193",6),"#ffd587",.65,1.72,.34),k(a,0,.955,0,.02,.142,.117,ne,6),xe(a,0,1.03,0,.032,z)}function pn(t,e,n,i,r,a=L,s=0,o=.19){let l=C(t,e,n,i,s);for(let u of[.032,o])d(l,0,u,0,r,.031,.041,a);let f=Math.ceil(r/.14);le(f+1,r/f,u=>d(l,u,o/2,0,.023,o,.026,a))}function qn(t,e,n,i,r,a=Q,s=.28,o=9){le(o,r/o,(l,f)=>{let u=f%2?L:a;d(t,e+l,n,i+s*.45,r/o+.001,.047,s,u,0,.29),d(t,e+l,n-s*.16-.036,i+s*.9,r/o,.095,.045,u),k(t,e+l,n-s*.16-.081,i+s*.9,r/o*.498,r/o*.498,.046,u,10,ge)})}function Nr(t,e,n,i,r=.12,a=L,s=Qn){Re(t,e,n,i,r,s),ae(t,e,n,i+.023,r,.022,a,16);for(let o of[0,ge])d(t,e,n,i+.029,r*1.9,.016,.017,a,0,0,o)}function er(t,e,n,i,r,a,s=L,o=Qn,l=0){let f=C(t,e,n,i,l),u=r/2,h=a-u;Re(f,0,h,0,u,s),Re(f,0,h,.018,u*.79,o),d(f,0,h/2,0,r,h,.05,s),d(f,0,h/2,.023,r*.79,h,.04,o),d(f,0,h,.051,r,.025,.023,s),d(f,0,a/2,.048,.023,a,.021,s),d(f,0,0,.02,r+.044,.046,.085,s)}function Bn(t,e,n,i,r,a=3,s=L){for(let o=0;o<a;o++)d(t,e,n+.026+o*.046,i-o*.1,r-o*.058,.052+o*.092,.113,s)}function Ta(t,e,n,i,r,a,s,o,l=L){un(t,e,n,i,r,s,a,l);let f=Math.hypot(r/2,s),u=Math.atan2(s,r/2);for(let h of D){d(t,e+h*r*.25,n+s/2,i,f+.076,.072,a+.124,o,0,0,-h*u);for(let p of D)d(t,e+h*r*.25,n+s/2-.015,i+p*(a/2+.058),f+.09,.055,.041,L,0,0,-h*u);for(let p of[.23,.52,.82])d(t,e+h*r*.5*p,n+s*(1-p)+.042,i,.022,.028,a+.098,o,0,0,-h*u)}d(t,e,n+s+.025,i,.087,.078,a+.152,o),s>.31&&Nr(t,e,n+s*.345,i+a/2+.015,Math.min(.116,s*.205),o)}function vr(t,e,n,i,r,a,s,o,l="hip"){if(d(t,e,n,i,r+.09,.065,a+.09,L),l==="flat"){d(t,e,n+.033,i,r+.122,.061,a+.122,o),d(t,e,n+.066,i,r-.08,.024,a-.08,"#cfdfdc");return}if(l==="gable"){Ta(t,e,n,i,r,a,s,o);return}if(l==="east"){Le(t,e,n,i,r+.26,s*.48,a+.26,o,r*.77,a*.62),Le(t,e,n+s*.44,i,r*.83,s*.69,a*.73,o,r*.62,.015);for(let f of D){d(t,e,n+s*1.12,i,r*.74,.062,.072,z);for(let u of D)W(t,e+f*r*.31,n+.036,i+u*(a/2+.066),e+f*(r/2+.15),n+.096,i+u*(a/2+.128),.075,o)}return}Le(t,e,n+.022,i,r+.14,s,a+.14,o,r*.69,a*.37),d(t,e,n+s+.035,i,r*.69+.02,.044,a*.37+.014,o),l==="mansard"&&le(Math.max(1,Math.floor(r/.55)),.51,f=>{let u=C(t,e+f,n+.015,i+a*.356);d(u,0,.102,0,.25,.21,.2,st),St(u,0,.107,.1,.2,.17),un(u,0,.207,0,.309,.133,.26,ne)})}function ih(t,e,n,i,r=ar){d(t,e,n+.205,i,.15,.44,.175,r),d(t,e,n+.414,i,.192,.076,.21,L),d(t,e,n+.468,i,.143,.053,.169,ne)}function Qt(t,e,n,i,r,a=de,s=1){$(t,e,n,i,r*1.06,.082,L,24);let o=0;for(let l=1;l<=6;l++){let f=l*ge/6,u=(vt(f)-vt(o))*r*s;k(t,e,n+.07+vt(o)*r*s+u/2,i,r*It(f),r*It(o),u,l===1?z:a,24),o=f}xe(t,e,n+.079+r*s,i,r*.107,z)}function Aa(t,e,n,i,r,a,s,o=12){k(t,e,n+a*.1,i,r*.74,r,a*.2,s,o),k(t,e,n+a*.573,i,.02,r*.77,a*.76,s,o),$(t,e,n+a*.19,i,r*.78,.035,z,o),$(t,e,n+a*.88,i,.023,.218,z,8),xe(t,e,n+a+.104,i,.058,z)}function tn(t,e,n,i,r,a,s,o=L,l=8){$(t,e,n,i,r,a,s,Math.max(l*2,16));for(let f of[0,a-.081])$(t,e,n+f,i,r+.04,.081,o);l&&ue(l,r,(f,u,h)=>er(t,e+f,n+a*.18,i+u,Math.min(.28,4*r/l,a*.41),Math.min(.53,a*.66),o,Qn,h))}function Zl(t,e,n,i,r,a=L,s=!1){d(t,e,n,i+.115,r,.066,.27,a),pn(t,e,n,i+.24,r,a);for(let o of D)d(t,e+o*r*.482,n+.109,i+.134,.033,.19,.213,a);s&&le(3,.116,(o,l)=>Jt(t,e+o,n+.15,i+.257,l%2?_t:Q,.057))}function be(t,e,n,i,r,a,s,o,l="gable",f="plain",u=0,h=!0,p=.62){let m=u+p*a,_=n+r/2,M=f==="timber"?oe:L;d(t,e,(m+u)/2,n,i,m-u,r,s),d(t,e,u+.057,n,i+.039,.114,r+.039,f==="glass"?ne:st);for(let b=0;b<a;b++){let x=u+p*b;b>0&&d(t,e,x,n,i+.056,.055,r+.056,M);for(let v=0;v<4;v++){let E=v%2?r:i,A=(v%2?i:r)*.5,F=C(t,e+A*vt(v*ge),x,n+A*It(v*ge),v*ge),R=Math.max(1,Math.floor(E/(f==="shutter"?.6:.47)));!v&&h&&b===0&&R%2===0&&(R+=E<1.19?-1:1),f==="glass"?(d(F,0,p*.56,.007,E-.09,p*.676,.022,Qn),le(R+1,(E-.09)/R,U=>d(F,U,p*.56,.024,.032,p*.68,.032,M)),d(F,0,p*.63,.027,E-.09,.024,.022,Ft),!v&&h&&!b&&Qe(F,0,0,.034,.345,p*.87,0,o)):le(R,E/R,(U,V)=>{if(!v&&h&&!b&&V===(R-1)/2){Qe(F,U,0,.015,Math.min(.358,E/R*.85),p*.865,0,o,M);return}let T=Math.min(E/R*.64,.315);if(f==="arch")er(F,U,.108,.006,T,p*.685,M);else if(St(F,U,p*.54,.008,T,p*.51,0,M,Qn,v<2),f==="shutter")for(let c of D)d(F,U+c*(T/2+.044),p*.54,.025,.08,p*.51,.031,o)}),f==="timber"&&(le(R+1,(E-.048)/R,U=>d(F,U,p/2,.014,.043,p,.041,oe)),d(F,0,p*.85,.019,E,.044,.038,oe))}}return l!=="open"&&vr(t,e,m,n,i,r,l==="flat"?0:l==="gable"?Math.min(.62,.373*i):.385,o,l),m}function Ns(t,e,n,i,r,a){$(t,e,n,i,.024,.57,oe,8),k(t,e,n+.61,i,.02,r,.18,a,12),ue(6,r*.79,(s,o,l)=>W(t,e,n+.71,i,e+s*1.21,n+.52,i+o*1.21,.022,L)),xe(t,e,n+.72,i,.039,z)}function Ci(t,e,n,i,r=Q){$(t,e,n,i,.017,.43,oe,7),d(t,e+.115,n+.336,i,.24,.14,.025,r),xe(t,e,n+.442,i,.034,z)}function wn(t,e,n,i,r,a=Ke){let s=C(t,e,n,i);return ue(5,r,(o,l,f)=>{let u=C(s,0,0,0,0,0,-f);Le(u,0,r*.17,0,r*.79,r*.856,r*.35,a)}),Re(s,0,0,0,r*.395,a,r*.36),s}function rh(t,e,n,i,r=1){let a=C(t,e,n,i);a.scale.setScalar(r),B(a,0,.115,0,.115,.14,.104,L),B(a,0,.259,.01,.144,.123,.129,L);for(let o of D)k(a,o*.089,.356,.012,0,.066,.139,Ze,4),xe(a,o*.057,.26,.118,.017,ne),B(a,o*.051,.034,.073,.052,.037,.046,L);Re(a,0,.233,.134,.014,_t,.012),d(a,0,.157,.094,.158,.028,.03,Q),xe(a,0,.146,.116,.027,z);let s=it(C(a,.096,.13,.067),"sway",4.3,.42);B(s,.036,.075,0,.042,.101,.046,L),xe(s,.046,.16,0,.047,L)}var zp=[[1,0],[0,1],[-1,0],[0,-1]],lx=(t,e)=>t+","+e,Xp=(t,e,n)=>Math.max(e,Math.min(n,t)),Sd=(t,e)=>(t%e+e)%e,n9=[0,.155,.32,.56],Gp=[0,50,104,184];function ah(t){return t=Math.imul(t^t>>>16,2146121005),t=Math.imul(t^t>>>15,2221713035),((t^t>>>16)>>>0)/4294967296}function fx(t,e){return Math.min(t.offset,e.offset)}function i9(t,e){if(t.straight)return e;for(let n of[1,0,3,2]){let i=(e+n)%4;if(t.links[i])return i}}function r9(t,e){let n=i9(t,e),i=t.links[(e+2)%4],r=t.links[n],[a,s]=zp[e],[o,l]=zp[n],f=fx(i,t),u=fx(t,r),h=t.x-.5*a-f*s,p=t.z-.5*s+f*a,m=t.x+.5*o-u*l,_=t.z+.5*l+u*o,M=Sd(n-e,4),b=M===1?1:-1,x=M===2?1.02:M===0?.34:M===3&&t.drive?.85:.63,v=M%2?(.5-b*u)*x:x,E=M%2?(.5-b*f)*x:x,A=[],F=0,R=M===2?18:M===0&&u===f?1:10;for(let U=0;U<=R;U++){let V=U/R,T=1-V,c=3*V*T*T,g=3*V*V*T,S=(T*T*T+c)*h+c*a*v+(V*V*V+g)*m-g*o*E,y=(T*T*T+c)*p+c*s*v+(V*V*V+g)*_-g*l*E;U&&(F+=Math.hypot(S-A[U-1].x,y-A[U-1].z)),A.push({x:S,z:y,d:F})}return{pts:A,length:F,to:r,exit:n,key:t.key+"/"+e,at:t}}function a9(t){let e=new Map,n=[],i=new Map;for(let r of t){let{x:a,z:s,drive:o,bridge:l,id:f}=r,u=lx(a,s);e.set(u,{...r,key:u,offset:l?o?.306:.238:o?f==="avenue"?.408:.396:f==="deck"?.204:.229})}for(let r of e.values())r.links=zp.map(([a,s])=>e.get(lx(r.x+a,r.z+s))),r.straight=r.links.every(Boolean)&&(!r.drive||r.links.some(a=>!a.drive));for(let r of e.values())for(let a=0;a<4;a++){if(!r.links[(a+2)%4]||i.has(r.key+"/"+a))continue;let s={parts:[],length:0,weight:0},o=r,l=a;do{let f=r9(o,l);f.start=s.length,f.loop=s,i.set(f.key,f),s.parts.push(f),s.length+=f.length,s.weight+=f.length*o.weight,l=f.exit,o=f.to}while(o!==r||l!==a);s.length>=1.32&&n.push(s)}return{loops:n,byKey:i}}function cx(t){let{loop:e}=t;t.s=Sd(t.s,e.length);let n=t.index||0;for((n>=e.parts.length||e.parts[n].start>t.s)&&(n=0);n+1<e.parts.length&&e.parts[n+1].start<=t.s;)n++;t.index=n;let i=e.parts[n],r=i.pts,a=t.s-i.start,s=1;for(;s<r.length-1&&r[s].d<a;)s++;let o=r[s-1],l=r[s],f=Xp((a-o.d)/(l.d-o.d),0,1);t.x=o.x+(l.x-o.x)*f,t.z=o.z+(l.z-o.z)*f,t.heading=Math.atan2(l.x-o.x,l.z-o.z),t.y=i.at.height,t.key=i.key,t.fraction=a/i.length}function s9(t,e){let n=0;for(let r of t)r.count=0,r.demand=r.weight*n9[e],n+=r.demand;let i=Math.min(Gp[e],Math.max(t.length?1:0,Math.round(n)));for(let r=0;r<i;r++){let a=null,s=0;for(let o of t){if(o.count>=Math.floor(o.length/.58))continue;let l=o.demand/(o.count+.55);l>s&&(a=o,s=l)}if(!a)break;a.count++}}function o9(t,e,n){let i=t.count;if(!i)return[];let r=e.slice(0,i).sort((s,o)=>s.s-o.s),a=t.length/i;if(r.length)for(;r.length<i;){let s=0,o=0;for(let u=0;u<r.length;u++){let h=(r[u+1]?.s??r[0].s+t.length)-r[u].s;h>o&&(o=h,s=u)}let l=r[s].s+o*.5,f=l>=t.length?0:s+1;r.splice(f,0,n(t,Sd(l,t.length)))}else{let s=t.parts[0].at,o=ah(75*s.x+s.z+418)*a;for(let l=0;l<i;l++)r.push(n(t,o+l*a))}for(let s=0;s<i;s++)r[s].leader=i===1?null:r[(s+1)%i];return r}function dx(){let t=[],e=0,n="",i=2;function r(s,o){let l=s.map(p=>p.x+","+p.z+":"+p.id+":"+p.weight).join("|");if(l===n&&o===i)return!1;if(n=l,i=o,!o||s.length<2)return t=[],!0;let{loops:f,byKey:u}=a9(s);s9(f,i);for(let p of f)p.retained=[];for(let p of t){let m=u.get(p.key);!m||!m.loop.count||(p.loop=m.loop,p.index=0,p.s=m.start+p.fraction*m.length,m.loop.retained.push(p))}let h=(p,m)=>{let _=++e,M=(_*7+2)%10;return{id:_,variant:M,loop:p,s:m,phase:ah(17*_)*Math.PI*2,height:M===1?.73:.848+.147*ah(_+332),speed:.305+ah(_)*.086}};t=f.flatMap(p=>o9(p,p.retained,h));for(let p of f)p.retained=null;for(let p of t)cx(p),p.yaw=p.heading;return!0}function a(s){for(;s>0;){let o=Math.min(.083,s);for(let l of t){let f=l.leader?Sd(l.leader.s-l.s,l.loop.length):1/0;l.stride=Xp((f-.24)/.18,0,1);let u=l.loop.length/l.loop.count,h=l.leader?Xp((f-u)*.16,-.063,.063):0,p=l.stride*(l.speed+h)*o;l.phase+=p*31,l.s+=p;let m=l.y;cx(l),l.y=m+(l.y-m)*Math.min(1,12*o);let _=Sd(l.heading-l.yaw+Math.PI,Math.PI*2)-Math.PI;l.yaw+=_*Math.min(1,15*o)}s-=o}}return{refresh:r,step:a,get agents(){return t}}}var sh="#fff3c5",ux="#302c41",Yp="#eca92a",hx="#15294b",Wp="#69342a",l9=["#ef5747","#ffd249","#2f97a3","#eb89b1","#6682d3","#ef8c42","#fff1d8","#734685","#31966b","#216899"];function f9(t,e){let n=new vi;n.userData.articulated=!0;let i=["#ffce95","#ffc58d","#bc7651","#ffdda9","#eaab7c"][t%5],r=l9[t],a=[ux,"#653933","#352336","#9a5637"][t%4],s=C(n,0,.274,.008);B(s,0,0,0,.081,.084,.082,i),B(s,0,.034,-.016,.087,.073,.087,a);let o=t===6?"#677342":hx;for(let l of[-1,1]){B(s,.025*l,-.003,.072,.008,.011,.008,ux),B(s,.075*l,.011,.009,.017,.031,.033,a),B(s,.045*l,-.022,.062,.011,.006,.007,"#ee957c");let f=C(n);d(f,.059*l,.164,.003,.031,.092,.063,r,0,0,l*.145),B(f,.064*l,.12,.004,.014,.022,.022,i);let u=C(n,l*.026,.097,0);d(u,0,-.036,0,.034,.089,.036,o),d(u,0,-.08,.013,.04,.033,.055,Wp),d(u,0,-.091,.013,.041,.009,.056,sh);for(let h of u.children)h.userData.motion=[.097,l*.54];if(t!==1||l<0)for(let h of f.children)h.userData.motion=[.204,-l*.36]}return B(s,0,-.03,.073,.011,.005,.004,Wp),t%3===1?(k(s,0,.075,0,.086,.116,.027,sh,12),k(s,0,.096,0,.062,.072,.05,Yp,12),k(s,0,.086,0,.074,.074,.014,r,12)):t%3===0&&(B(s,.057,.091,-.044,.038,.043,.035,a),B(s,.074,.068,-.013,.024,.016,.023,r)),k(n,0,.157,0,.048,.063,.125,r,8),d(n,0,.157,0,.108,.033,.114,t%2?hx:sh),t%3===0?d(n,0,.157,-.066,.092,.061,.037,Yp):(d(n,0,.176,-.061,.092,.077,.042,Wp),d(n,0,.167,-.085,.065,.033,.013,"#d38c44"),d(n,0,.175,-.093,.012,.017,.006,Yp)),t===1&&(W(n,.064,.12,.012,.098,.44,0,.003,sh),B(n,.098,.482,0,.064,.081,.066,"#ff3a47"),B(n,.084,.515,.046,.014,.012,.011,"#ffafa2")),e(n).geometry}var c9=`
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
 }`;function px(t,e=!1){return new oi({uniforms:t.uniforms,defines:{...t.defines,...e?{WALKING_PERSON:1}:{}},vertexShader:c9,fragmentShader:t.fragmentShader,transparent:e})}function d9(){let t=new zi(.282,.209).rotateX(-Math.PI/2),e=new oi({transparent:!0,depthWrite:!1,vertexShader:`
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
   }`});return xx(t,e)}var mx=Math.max(...Gp);function xx(t,e){let n=new Nl(t,e,mx);return n.frustumCulled=!1,n.instanceMatrix.setUsage(Q0),n.count=0,n}function bx(t,e,n){let i=dx(),r=new Sa,a=new Map,s=px(e),o=px(n,!0),l=d9(),f=new Fr;l.renderOrder=-1,r.add(l);function u(p){let m=f9(p,t);m.setAttribute("gait",new Rs(new Float32Array(mx),1).setUsage(Q0));let _=xx(m,s);return r.add(_),a.set(p,_),_}function h(p){if(i.agents.length){i.step(p),l.count=0;for(let m of a.values())m.count=0;for(let m of i.agents){let _=a.get(m.variant)||u(m.variant),M=Math.sin(m.phase)*(m.stride??1);f.position.set(m.x,m.y+.009,m.z),f.scale.setScalar(m.height),f.rotation.y=m.yaw,f.updateMatrix(),l.setMatrixAt(l.count++,f.matrix),f.position.y=m.y+.006*M*M,f.updateMatrix(),_.geometry.attributes.gait.setX(_.count,M),_.setMatrixAt(_.count++,f.matrix)}l.instanceMatrix.needsUpdate=!0;for(let m of a.values())m.visible=m.count>0,m.visible&&(m.instanceMatrix.needsUpdate=!0,m.geometry.attributes.gait.needsUpdate=!0)}}return{update:h,get count(){return i.agents.length},crossing(p,m,_,M){for(let b of i.agents){let x=b.x-p,v=b.z-m,E=x*_+v*M;if(E<.15||E>.72)continue;let A=x*M-v*_;if(Math.abs(A)>.32)continue;let F=Math.sin(b.heading)*M-Math.cos(b.heading)*_;if(Math.abs(F)>.52&&Math.abs(A+.11*F)<.225)return!0}return!1},sync(p,m){i.refresh(p,m)&&h(0)},draw(p,m){if(i.agents.length){for(let _ of a.values())_.material=m.isPerspectiveCamera?o:s;p.render(r,m)}}}}var el=768,Jp=el/64,Ko=new Uint8Array(el*el*4),Td=new Wo(Ko,el,el,na);Td.magFilter=Td.minFilter=Zi;Td.needsUpdate=!0;var oh={lampMap:{value:Td},hasLamps:{value:0},lampPower:{value:1.25}},Mx=`
 uniform sampler2D lampMap;
 uniform float lampPower,hasLamps;
 vec3 lightStreets(vec3 c,vec3 p,vec3 n,vec3 pos,float power){
   if(power<=0. || hasLamps<.5 || pos.y>1.86 || pos.y<-.16)return c;
   vec3 radiance=texture2D(lampMap,pos.xz/64.+.5).rgb;
   float elevation=(1.-smoothstep(.36,1.86,pos.y))*(.76+.24*n.y);
   vec3 bounce=(1.-exp(-radiance*power*2.4))*elevation;
   return c+(vec3(1.)-min(vec3(1.),c))*bounce*(.43+.55*p);
 }`,Qp=new Sa,gx=new oi({transparent:!0,depthWrite:!1,depthTest:!0,blending:dd,uniforms:{strength:{value:0}},vertexShader:`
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
  }`}),jo=null,_x="";function u9(t,e,n,i,r){let a=(t+32)*Jp-.5,s=(e+32)*Jp-.5,o=n*Jp,l=Math.max(0,Math.ceil(a-o)),f=Math.min(el-1,Math.floor(a+o)),u=Math.max(0,Math.ceil(s-o)),h=Math.min(el-1,Math.floor(s+o)),[p,m,_]=r.map(M=>Math.pow(M,2.08)*i*123);for(let M=u;M<=h;M++)for(let b=l;b<=f;b++){let x=(M*el+b)*4,v=((a-b)**2+(s-M)**2)/(o*o);if(v>1)continue;let E=(1-v)**2.85;Ko[x]=Math.min(255,Ko[x]+Math.round(p*E)),Ko[x+1]=Math.min(255,Ko[x+1]+Math.round(m*E)),Ko[x+2]=Math.min(255,Ko[x+2]+Math.round(_*E))}}function yx(t){let e=[],n="";for(let s of t.values()){let o=s.geometry.userData.sources;if(o?.length){s.updateMatrix();for(let l of o){let f=l.local.clone().applyMatrix4(s.matrix);e.push({src:l,pos:f}),n+=f.toArray()+"|"+l.tint+","+l.power+","+l.reach+","+l.halo+";"}}}if(_x===n||(_x=n,jo&&(Qp.remove(jo),jo.geometry.dispose(),jo=null),oh.hasLamps.value=e.length?1:0,!e.length))return;Ko.fill(0);let i=[],r=[];for(let{src:s,pos:o}of e){let l=new en(s.tint).convertLinearToSRGB().toArray();u9(o.x,o.z,s.reach,s.power,l),i.push(o.x,o.y,o.z,s.halo),r.push(...l,Math.sqrt(s.power))}Td.needsUpdate=!0;let a=new fd().copy(new zi(2,2));a.setAttribute("origin",new Rs(new Float32Array(i),4)),a.setAttribute("glow",new Rs(new Float32Array(r),4)),a.instanceCount=e.length,jo=new Tn(a,gx),jo.frustumCulled=!1,Qp.add(jo)}function qp(t,e,n){let i=oh.lampPower.value;!jo||n<=.08||i<=0||(gx.uniforms.strength.value=i*gp.smoothstep(n,.08,.91),t.render(Qp,e))}function vx(){let t=document.createElement("canvas"),e=3072,n=512;t.width=e,t.height=n;let i=t.getContext("2d"),r=50918,a=()=>(r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296);function s(f,u,h,p,m){let _=i.createLinearGradient(0,u-p,0,u+p),M=b=>"rgb("+Math.round(b*255)+",255,255)";_.addColorStop(0,M(m)),_.addColorStop(.33,M(m*.97)),_.addColorStop(.84,M(.3*m)),_.addColorStop(1,M(.19)),i.fillStyle=_,i.beginPath(),i.ellipse(f,u,h,p,0,0,Math.PI*2),i.fill()}function o(f,u,h){let p=n-u;s(f,p,h*1.42,h*.15,.68);for(let m=0;m<7;m++){let _=(m-3)/3,M=(1-.66*Math.abs(_))*(.65+.42*a());s(f+h*_,p-.24*h*M,h*.66*M,h*M*.62,1)}for(let m=0;m<3;m++){let _=a();s(f+h*(_*3.9-1.95),p+h*(.22*a()+.16),h*(.18+a()*.38),h*(.017+a()*.033),.71)}}for(let f=0;f<22;f++)o(99+f*134+a()*69,24+a()*39,16+a()*39);for(let f=0;f<11;f++)o(148+f*262+a()*71,90+a()*72,34+a()*46);for(let f=0;f<7;f++)o(215+f*422+a()*90,197+a()*127,48+a()*61);let l=new nd(t);return l.wrapS=Xo,l}var Sx=`
float sunsetFactor(){
 return smoothstep(.40,.97,fill.r*5.4+fill.b*.55);
}
vec3 horizon(){
 float warm=sunsetFactor();
 vec3 haze=mix(vec3(.79,.943,.992),vec3(1.,.724,.48),warm);
 return mix(haze,vec3(.155,.226,.421)+vec3(.48,.12,.08)*warm,night);
}
`,Tx=Sx,Ax=Sx+`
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
}`;var{sin:vo,cos:wx}=Math,Zp=(t,e,n)=>Math.min(n,Math.max(e,t));function h9(t){return-8.23-.52*vo(t*.64)-1.1*vo(t*.26)}function lh(t,e){let n=h9(e),i=1.75+.24*vo(e*.77)+Math.max(e-2,0)*.435,r=10.5+1.96*vo(t*.529)+1.12*vo(t*.28+1.81);return Math.min(Math.abs(t-n)-i,r-e,23.5+vo(e*.6)*1.25-Math.abs(t),e+24+vo(t*.47)*1.6)}function rc(t,e){return lh(t,e)<.51}function Dx(t){let e=new vi,n=6,i=36,r=5,a=-.185,s=["#259fde","#26afe0","#28c5e0","#52dfdc","#99e7d5","#ffe9b9","#efda96","#a7d35a"].map(M=>new en(M).convertLinearToSRGB());for(let M=-r;M<r;M++)for(let b=-r;b<r;b++){let x=[],v=[],E=[],A=[],F=[];for(let V=0;V<=i;V++)for(let T=0;T<=i;T++){let c=(T/i+M)*n,g=(V/i+b)*n,S=lh(c,g)+.033*vo(c*5+g*4)+.023*wx(c*7-g*5),y=Zp((S-.28)*.55,a,-.003),I=S<-.16?Zp(3.52+S*.965+.1*vo(g*7+c*5)+.13*wx(c*6-g*2),0,3):Zp((S+.16)*7.7+3.25,3.5,6.99),O=Math.floor(I),X=s[O].clone().lerp(s[O+1],I-O);x.push(c,y,g),E.push(X.r,X.g,X.b),A.push(0,1,0),F.push(-1);let Z=V*(i+1)+T;V<i&&T<i&&v.push(Z,Z+i+1,Z+1,Z+1,Z+i+1,Z+i+2)}let R=new Ni;for(let[V,T]of[["position",x],["pigment",E],["normal",A]])R.setAttribute(V,new gn(T,3));R.setAttribute("emissive",new gn(F,1)),R.setIndex(v);let U=new Tn(R,t);U.layers.set(1),U.renderOrder=100,e.add(U)}let o=r*n,l=2*r*i,f=new zi(1,1,l*4,1),u=f.attributes.position,h=[],p=[],m=s[0].toArray();for(let M=0;M<=l*4;M++){let b=(M%l/i-r)*n,[x,v]=[[b,-o],[o,b],[-b,o],[-o,-b]][Math.floor(M/l)%4];u.setXYZ(M+l*4+1,x,a,v),u.setXYZ(M,x*10,a,v*10),h.push(...m,...m),p.push(-1,-1)}f.computeVertexNormals(),f.setAttribute("pigment",new gn(h,3)),f.setAttribute("emissive",new gn(p,1));let _=new Tn(f,t);return _.layers.set(1),_.renderOrder=101,e.add(_),e}var Da=te,To=Math.PI/2,sa=new Sa,oa=new Sa,jl=new Sa,Vr=new $l(-8,8,5,-5,.1,160);Vr.layers.enable(1);var nn={x:0,z:.54,angle:.641,pitch:.69,span:13.3},ch=new Da(-.56,1,.64).normalize(),So=new $l(-20,20,20,-20,.1,160),wa={...oh,sun:{value:ch},plane:{value:new Sn},atlas:{value:null},night:{value:0},grid:{value:0},preview:{value:0},ambient:{value:new Da(.65,.716,.798)},direct:{value:new Da(.46,.384,.234)},fill:{value:new Da(.052,.031,.029)}},uh=`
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
 }`,im=Mx+`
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
 }`,hh=new oi({uniforms:wa,vertexShader:uh,fragmentShader:im+`
 varying float isLit;
 varying vec3 paint,coords,N;
 void main(){
  vec3 c=lightSurface(paint,normalize(N),coords,isLit,gl_FragCoord.z);
  gl_FragColor=vec4(c,1.);
 }`});function p9(){let e=new Uint8Array(262144),n=8403,i=()=>(n=Math.imul(1664525,n)+1013904223|0,(n>>>0)/4294967296),r=Float32Array.from({length:16384},()=>i()-.5),a=l=>l*l*(3-2*l);function s(l,f,u){let h=l*u/512,p=f*u/512,m=Math.floor(h),_=Math.floor(p),M=a(h-m),b=a(p-_),x=v=>(1-M)*r[v%u*128+m]+M*r[v%u*128+(m+1)%u];return x(_)*(1-b)+x(_+1)*b}for(let l=0;l<512;l++)for(let f=0;f<512;f++){let u=s(f,l,5)*.68+s(f,l,13)*.38,h=s(f,l,40)*.17+s(f,l,116)*.1,p=.51+u*.66+h*1.1+(i()-.5)*.125;e[f+l*512]=Math.round(255*Math.min(1,Math.max(0,p)))}let o=new Wo(e,512,512,jf);return o.wrapS=o.wrapT=Xo,o.minFilter=Us,o.magFilter=Zi,o.generateMipmaps=!0,o.needsUpdate=!0,o}var Px=p9(),Rx=`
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
 }`,m9=Dx(hh);sa.add(m9);var x9=new oi({uniforms:{grass:{value:Px}},vertexShader:uh,fragmentShader:Rx+`
 layout(location=1) out highp vec4 surface;
 varying float isLit;
 varying vec3 paint,coords,N;
 void main(){
  vec3 p=paint;
  if(isLit<-.5)p=landPaint(p,coords);
  surface=vec4(normalize(N)*.5+.5,clamp((isLit+1.)/5.,0.,1.));
  gl_FragColor=vec4(p,1.);
 }`}),b9=new ta,_9=new Set([3104898,3302538,3630466,4153462,5149613,4749208,4688301,4683417,3766426,4291731,16774563,16775855,16768885,16773275,16773523]);function M9(t){var b;t.updateMatrixWorld(!0);let e=[],n=0,i=0;t.traverse(x=>{if(!x.isMesh)return;let v=x.geometry;n+=v.attributes.position.count,i+=v.index?.count||v.attributes.position.count,e.push(x)});let r=new Ni,a=t.userData.articulated?new Float32Array(n*2):null,s=new Uint8Array(n),o=new Float32Array(n*3),l=new Int8Array(n*3),f=new Uint8Array(n*3),u=n>65534?new Uint32Array(i):new Uint16Array(i),h=0,p=0,m=new Da,_=new Lt,M=new en;for(let x of e){let v=x.geometry.attributes,E=x.geometry.index;_.getNormalMatrix(x.matrixWorld),M.copy(x.material.color).convertLinearToSRGB();let A=Math.round(M.r*255),F=Math.round(M.g*255),R=Math.round(M.b*255),U=h/3,V=x.material.color.getHex();if((_9.has(V)||V===16773277||V===16773825)&&s.fill(1,U,U+v.position.count),[2472404,3725535,7992572,11337715].includes(V)&&s.fill(2,U,U+v.position.count),x.userData.inlay&&s.fill(4,U,U+v.position.count),x.userData.lampGlass&&s.fill(3,U,U+v.position.count),x.userData.lamp&&(s.fill(3,U,U+v.position.count),(b=r.userData).sources??(b.sources=[]),r.userData.sources.push({...x.userData.lamp,local:new Da().setFromMatrixPosition(x.matrixWorld)})),E)for(let T=0;T<E.count;T++)u[p++]=U+E.array[T];for(let T=0;T<v.position.count;T++,h+=3)E||(u[p++]=h/3),m.fromBufferAttribute(v.position,T).applyMatrix4(x.matrixWorld).toArray(o,h),m.fromBufferAttribute(v.normal,T).applyNormalMatrix(_).multiplyScalar(127).round().toArray(l,h),a&&x.userData.motion&&a.set(x.userData.motion,(U+T)*2),f[h]=A,f[h+1]=F,f[h+2]=R}return r.setAttribute("position",new Hi(o,3)),a&&r.setAttribute("joint",new Hi(a,2)),r.setAttribute("emissive",new Hi(s,1)),r.setAttribute("normal",new Hi(l,3,!0)),r.setAttribute("pigment",new Hi(f,3,!0)),r.setIndex(new Hi(u,1)),r.computeBoundingBox(),new Tn(r,hh)}function ef(t){let e=[];function n(r){for(let a of[...r.children])if(a.userData.spin){a.updateWorldMatrix(!0,!1);let s=a.matrixWorld.clone();r.remove(a);let o=new vi;s.decompose(o.position,o.quaternion,o.scale),a.rotation.set(0,0,0),a.position.set(0,0,0),a.scale.set(1,1,1);let l=ef(a);l.userData.spin=a.userData.spin,o.add(l),e.push(o)}else a.children.length&&n(a)}n(t);let i=M9(t);return e.length&&i.add(...e),i}var jp=new Map;function ph(t,e=0){let n=t.id+":"+e;if(!jp.has(n)){let i=new vi;sx(t.id.split("").reduce((r,a)=>r*13+a.charCodeAt(0),0)),t.build(i,e),jp.set(n,ef(i))}return jp.get(n).clone()}var Kl=!0,ac=!0,Ad=!0,wd=-1/0,Ao=!0;function rm(t){Ao=t,wd=-1/0}var nm=document.querySelector("#game");function g9(){try{return new eh({canvas:nm,alpha:!1,antialias:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"})}catch(t){let e=document.getElementById("bootmsg");throw e&&(e.textContent="\u5F53\u524D\u8BBE\u5907\u65E0\u6CD5\u542F\u52A8 3D \u753B\u9762\u3002\u8BF7\u4F7F\u7528\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\uFF0C\u5E76\u5F00\u542F\u786C\u4EF6\u52A0\u901F\u540E\u91CD\u65B0\u52A0\u8F7D\u3002"),t}}var yn=g9();yn.autoClear=!1;var Kp=yn.getContext(),$a=/SwiftShader|llvmpipe|software/i.test(Kp.getParameter(Kp.getExtension("WEBGL_debug_renderer_info")?.UNMASKED_RENDERER_WEBGL||Kp.RENDERER));function sc(t,e,n=!0,i=1){return new Na(t,e,{count:i,depthBuffer:n,depthTexture:n?new Vl(t,e,Fs):null,minFilter:Zi,magFilter:Zi})}var Pd=sc($a?1280:2048,$a?1280:2048),nl=sc(32,32,!0,2),am=sc(32,32,!1),sm=sc(32,32,!1);Pd.depthTexture.compareFunction=Md;Pd.depthTexture.minFilter=Zi;Pd.depthTexture.magFilter=Zi;wa.atlas.value=Pd.depthTexture;var Dd=new Hl,tl={...wa,bare:{value:0},dep:{value:nl.depthTexture},base:{value:nl.texture},surfaceData:{value:nl.textures[1]},baked:{value:am.texture},litFrame:{value:sm.texture},scale:{value:1},filtering:{value:1},fromClip:{value:new Sn}};function mh(t){let e=new Tn(new zi(2,2),new oi({uniforms:tl,defines:$a?{COMPACT_SHADOW:1}:{},vertexShader:`varying vec2 st;
    void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:t,depthFunc:Qf,depthWrite:!0}));e.frustumCulled=!1;let n=new Sa;return n.add(e),n}var y9=mh(`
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
 }`),v9=mh(im+`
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
 }`),S9=mh(`
 uniform sampler2D litFrame,dep;
 varying vec2 st;
 void main(){
   gl_FragDepth=texture2D(dep,st).r;
   gl_FragColor=texture2D(litFrame,st);
 }`),Vs=!0,em=null;function om(t){wa.lampPower.value=t/100,Vs=!0}function lm(t){let e=$a?.003:65e-5;if(em&&t.every((i,r)=>Math.abs(em[r]-i)<(r<3?e*2:e)))return;em=t;let n=new Da().fromArray(t).normalize();n.distanceToSquared(ch)>625e-8&&(ch.copy(n),ac=!0),wa.ambient.value.fromArray(t,3),wa.direct.value.fromArray(t,6),wa.fill.value.fromArray(t,9),wa.night.value=t[12],Vs=!0}function xh(t=!1){Kl=!0,t&&(ac=!0)}function Lx(t){wa.grid.value=t,Vs=!0}function T9(t,e,n,i,r,a,s,o,l){let f=e*.5,u=f*n/i;Object.assign(t,{left:-u,right:u,top:f,bottom:-f}),t.position.set(r+80*Math.sin(o)*Math.cos(l),a+80*Math.sin(l),s+80*Math.cos(o)*Math.cos(l)),t.lookAt(r,a,s),t.updateProjectionMatrix(),t.updateMatrixWorld()}function bh(t=!1){t&&!Ao&&(wd=performance.now()),T9(Vr,nn.span,innerWidth,innerHeight,nn.x,0,nn.z,nn.angle,nn.pitch),xh()}function wo(t,e,n=0){let i=new Da(t/innerWidth*2-1,1-e/innerHeight*2,0).unproject(Vr),r=(i.y-n)/Vr.position.y;return i.x-=r*(Vr.position.x-nn.x),i.z-=r*(Vr.position.z-nn.z),i.y=n,i}var Ex=new Da(999,0,0),tm=0;function A9(t){let e=Math.min(t?.72:2,t?$a?.6:1:Math.sqrt(($a?216e4:56e5)/(innerWidth*innerHeight))),n=Math.round(innerWidth*e),i=Math.round(innerHeight*e);if(nl.width!==n||nl.height!==i){nl.setSize(n,i),am.setSize(n,i);let r=$a?Math.min(1,Math.sqrt(12e5/(n*i))):1;sm.setSize(Math.round(n*r),Math.round(i*r))}Ix()}function Ix(){let t=Math.min(devicePixelRatio,2);(nm.width!==Math.round(innerWidth*t)||nm.height!==Math.round(innerHeight*t))&&yn.setSize(Math.round(innerWidth*t),Math.round(innerHeight*t),!1)}function w9(t){A9(t),tl.fromClip.value.multiplyMatrices(Vr.matrixWorld,Vr.projectionMatrixInverse),sa.overrideMaterial=x9,yn.setRenderTarget(nl),yn.clear(),yn.render(sa,Vr),sa.overrideMaterial=null,tl.scale.value=nl.height/nn.span,tl.bare.value=sa.children.length===1?1:0,tl.filtering.value=t||sa.children.length===1?0:1,yn.setRenderTarget(am),yn.clear(),yn.render(y9,Dd),Kl=!1,Ad=t,Vs=!0}function Ux(t,e,n=!1){(n||!tl.bare.value||tm===0)&&(ac||Ex.distanceTo(t)>e*.1||Math.abs(e-tm)>e*.2)&&(Ex.copy(t),tm=e,So.position.copy(ch).multiplyScalar(80).add(t),So.lookAt(t),Object.assign(So,{left:-e/2,right:e/2,top:e/2,bottom:-e/2}),So.updateProjectionMatrix(),So.updateMatrixWorld(),wa.plane.value.multiplyMatrices(So.projectionMatrix,So.matrixWorldInverse),sa.overrideMaterial=b9,So.layers.set(0),yn.setRenderTarget(Pd),yn.clear(),yn.render(sa,So),sa.overrideMaterial=null,ac=!1)}function D9(){Ux(new Da(nn.x,0,nn.z),Math.max(25,nn.span*Math.max(1.45,innerWidth/innerHeight)*1.35)),yn.setRenderTarget(sm),yn.clear(),yn.render(v9,Dd),Vs=!1}var Si=new gr(70,1,.014,120);Si.layers.enable(1);var dh=sc(32,32,!0),Ed={...wa,cloudsTex:{value:null},grass:{value:Px},eyePos:{value:Si.position},rays:{value:new Sn}},Cd=new oi({uniforms:Ed,vertexShader:uh,defines:$a?{COMPACT_SHADOW:1}:{},fragmentShader:im+Rx+Tx+`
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
   // Thin the ground haze overhead, retaining a soft sea horizon.
   float depth=d/mix(1.,2.6,smoothstep(.4,12.,eyePos.y));
   float fog=max(1.-exp(-.013*depth-.00069*depth*depth),smoothstep(63.,103.,d));
   gl_FragColor=vec4(mix(c,horizon(),fog),1.);
   #ifdef WALKING_PERSON
   if(visitorFade<.01)discard;
   gl_FragColor.a=visitorFade;
   #endif
 }`}),Os=bx(ef,hh,Cd),E9=new oi({uniforms:Ed,defines:Cd.defines,transparent:!0,vertexShader:"varying float show;"+uh.replace("paint=pigment;",`
   show=smoothstep(.39,.8,distance(cameraPosition,modelMatrix[3].xyz));
   paint=pigment;`),fragmentShader:"varying float show;"+Cd.fragmentShader.replace("horizon(),fog),1.);","horizon(),fog),show);")});function kx(t){if(jl.children.length){for(let e of jl.children)e.material=t===Si?E9:hh;yn.render(jl,t)}}var Fx=new Sa,Bx=new Tn(new zi(2,2),new oi({uniforms:Ed,depthWrite:!1,depthTest:!1,vertexShader:`
  uniform mat4 rays;
  varying vec3 vRay;
  void main(){
    vRay=(rays*vec4(position.xy,1.,1.)).xyz;
    gl_Position=vec4(position.xy,1.,1.);
  }`,fragmentShader:`
  uniform vec3 sun,fill;
  uniform float night;
  uniform sampler2D cloudsTex;
  varying vec3 vRay;`+Ax+`
  void main(){gl_FragColor=vec4(sky(normalize(vRay)),1.);}`}));Bx.frustumCulled=!1;Fx.add(Bx);var fh=!1;function fm(t,e=!1){var n;if(!t){fh=!1,ac=!0,wd=-1/0,bh();return}fh||(fh=!0,ac=!0,(n=Ed.cloudsTex).value??(n.value=vx())),e&&!Ao&&(wd=performance.now()),Si.position.set(t.x,t.y??.364,t.z),Si.rotation.set(t.pitch,t.yaw,0,"YXZ"),Si.fov=t.fov,Si.aspect=innerWidth/innerHeight,Si.updateProjectionMatrix(),Si.updateMatrixWorld(),Ed.rays.value.copy(Si.matrixWorld).setPosition(0,0,0).multiply(Si.projectionMatrixInverse),Kl=!0}var C9=mh(`
 uniform sampler2D streetColor,streetDepth;
 varying vec2 st;
 void main(){
  gl_FragColor=texture2D(streetColor,st);
  gl_FragDepth=texture2D(streetDepth,st).r;
 }`);tl.streetColor={value:dh.texture};tl.streetDepth={value:dh.depthTexture};function P9(t){let e=Os.count>0||jl.children.length>0||oa.children.some(n=>n.isMesh||n.children.length>0);if(!(!Kl&&!Vs&&!e&&!Ad)){if(Kl||Vs||!t&&Ad){let n=t?.72:Math.min($a?1.25:2,Math.sqrt(($a?164e4:54e5)/(innerWidth*innerHeight)));dh.setSize(Math.round(innerWidth*n),Math.round(innerHeight*n)),Ix(),Ux(new Da(Si.position.x,0,Si.position.z),Math.max(27,Si.position.y*3),!0),yn.setRenderTarget(dh),yn.clear(),yn.render(Fx,Dd),sa.overrideMaterial=Cd,yn.render(sa,Si),sa.overrideMaterial=null,Kl=!1,Vs=!1,Ad=t}yn.setRenderTarget(null),yn.clear(),yn.render(C9,Dd),oa.overrideMaterial=Cd,yn.render(oa,Si),oa.overrideMaterial=null,kx(Si),Os.draw(yn,Si),qp(yn,Si,wa.night.value)}}var Cx=!1;function cm(){let t=!Ao&&performance.now()-wd<180;if(fh){P9(t);return}(Kl||!t&&Ad)&&w9(t);let e=Os.count>0||jl.children.length>0||oa.children.some(n=>n.isMesh||n.children.length>0);!Vs&&!e&&!Cx||(Cx=e,Vs&&D9(),yn.setRenderTarget(null),yn.clear(),yn.render(S9,Dd),kx(Vr),yn.render(oa,Vr),Os.draw(yn,Vr),qp(yn,Vr,wa.night.value))}var kT=sc(336,336);function Hx(t,e){let n=new Da(t/innerWidth*2-1,1-e/innerHeight*2,.5).unproject(Si).sub(Si.position);return n.y>=0?null:n.multiplyScalar((.044-Si.position.y)/n.y).add(Si.position)}function Nx(t,e){let n=new Da(t,.07,e).project(Si);return n.z<0||n.z>1||Math.abs(n.x)>.85||n.y<-.8||n.y>.9?null:[(1+n.x)*innerWidth/2,(1-n.y)*innerHeight/2]}var Vx={link_realm_white:["stars",4.72],link_realm_moon:["bubbles",1.57],link_realm_haven:["notes",3.82],link_shinobi_ramen:["bubbles",1.13],link_shinobi_healer:["hearts",1.89],link_shinobi_leaf:["stars",4.18],link_nba_la:["stars",2.04],link_nba_boston:["notes",2.04],link_nba_bay:["stars",2.11],link_wild_clinic:["hearts",2.02],link_wild_tidal:["bubbles",2.12],link_wild_league:["stars",4.2],link_ki_wish:["stars",3.94],link_ki_noodle:["bubbles",1.37],link_ki_bell:["notes",3.53],link_hero_arc:["stars",5.45],link_hero_quantum:["bubbles",2.48],link_hero_press:["notes",4.14],link_orbit_ring:["stars",3.48],link_orbit_moon:["stars",3.68],link_orbit_cantina:["notes",1.86],bay_windchime:["notes",1.5],bay_lemonsoda:["bubbles",1.89],bay_tidalorrery:["stars",3.2],bay_catloft:["hearts",1.62],bay_pet:["hearts",1.96],bay_musicbox:["notes",2.04],bay_organ:["notes",2.12],bay_luna:["stars",1.98],bay_book:["stars",2.08],bay_reef:["bubbles",2.35]},dm=new Map,Do=new vi,_h=0,Rd="";function R9(t,e){let n=e%3,i=t+n;if(!dm.has(i)){let r=new vi;if(t==="hearts")for(let a of[-1,1])B(r,.052*a,.01,0,.061,.122,.055,[Q,_t,"#ff3652"][n]).rotation.z=-.71*a;else if(t==="stars")wn(r,0,0,0,.173,[Ke,"#fff193",z][n]);else if(t==="bubbles")ae(r,0,0,0,.12,.018,Ve,16),Re(r,-.044,.052,0,.031,L,.024);else{let a=[de,Q,Ue][n];B(r,-.03,-.073,0,.084,.062,.05,a),d(r,.038,.046,0,.034,.239,.044,a),d(r,.088,.143,0,.115,.071,.039,a,0,0,-.399)}dm.set(i,ef(r))}return dm.get(i).clone()}function Mh(){Do.removeFromParent(),Do.clear()}function Ox(t,e,n){if(!Vx[t]||!e)return;Mh();let[i,r]=Vx[t];Rd=i,Do.position.copy(e.position),Do.position.y=r;for(let a=0;a<10;a++)Do.add(R9(Rd,a));_h=0,um(0),oa.add(Do),Rd==="notes"&&n(t==="bay_musicbox"?4:5),Rd==="stars"&&n(3)}function um(t){if(Do.children.length){if(_h+=t,_h>2.88){Mh();return}Do.rotation.y=nn.angle,Do.children.forEach((e,n)=>{let i=Math.min(1,Math.max(0,(_h-n*.128)/1.718));if(e.visible=i>0&&i<1,!e.visible)return;let r=Math.sin(n*3.9),a=Rd==="stars";e.position.set(r*(.19+1.02*i),a?2.82*i-1.82*i*i:i*1.39+.106*Math.sin(n+6*i),.445+.086*Math.cos(i*5+n)),e.rotation.set(-nn.pitch,0,a?i*4:.328*Math.cos(i*4+n)),e.scale.setScalar(Math.sin(Math.PI*i)**.54*(1.057+.246*Math.sin(n)))})}}var $x=Ba+"catalog.v1",oc={};try{let t=JSON.parse(localStorage.getItem($x));t&&typeof t=="object"&&!Array.isArray(t)&&(oc=t)}catch{}function L9(){try{localStorage.setItem($x,JSON.stringify(oc))}catch{}}var gh=t=>innerWidth<520?3:innerWidth<770?5:t==="lamps"?8:7;function yh(t,e){return Math.floor(Math.max(0,e.findIndex(n=>n.id===oc[t]?.anchor))/gh(t))}function hm(t,e,n=!1){e&&(oc[t]={anchor:e.id,pick:n?e.id:oc[t]?.pick},L9())}var zx=t=>oc[t]?.pick;var Id=Math.PI/2,lc=[-1,1];function I9(t,e,n){let i=!!(e&16),r=e&15,a=r||5,s=n===1,o=n===2,l=Gx[n-3],f=l?l.edge:i?"#e8bd86":s?"#cba587":"#e8dcc2",u=l?l.surface:o?"#cf915b":s?"#f4dab1":"#84899a";d(t,0,.004,0,1,.042,1,f),i&&d(t,0,-.057,0,.98,.144,.98,"#99775d");let h=l?l.width:o?.59:.724;d(t,0,.028,0,h,.012,h,u),!l&&!s&&!o&&(a===5||a===10)&&d(t,0,.036,0,a===10?.269:.028,.01,a===10?.028:.269,"#fff6cf");let p=[7,11,13,14,15].includes(r);for(let m=0;m<4;m++){let _=C(t,0,0,0,Id*m);if(a&1<<m){if(d(_,0,.028,.25+h/4,h,.012,.5001-h/2,u),l)l.end(_,p);else if(p&&!s&&!o)for(let M=-2;M<=2;M++)d(_,M*.127,.036,.37,.071,.01,.18,"#fff9df");else!s&&!o&&d(_,0,.036,.44,.028,.009,.12,"#fff6d2");if(!l&&!s&&!o)for(let M of[-1,1])d(_,M*.324,.036,.415,.014,.007,.17,"#fff8e9")}else if(l?l.side(_):o||(d(_,0,.038,.385,.764,.03,.043,s?"#d8966e":"#fff1dc"),d(_,0,.035,.455,.764,.022,.09,f),s||d(_,0,.035,.324,.665,.007,.014,"#fff8e9")),i){for(let M of[-.433,0,.433])d(_,M,.019,.428,.093,.51,.094,"#8d5535"),d(_,M,.277,.428,.12,.056,.12,"#ffcf85");for(let M of[.108,.216])d(_,0,M,.428,1,.048,.056,"#f4a956")}}if(l&&l.center(t,a),s)for(let m=-2;m<=2;m++)d(t,0,.035,m*.155,.704,.005,.011,"#d5b896");if(o)for(let m=-2;m<=2;m++)d(t,a===10?m*.15:0,.036,a===10?0:m*.15,.57,.006,.012,"#995030",a===10?Id:0)}var tf=(t,e,n,i,r,a,s=0)=>d(t,e,.037,n,i,.005,r,a,s);function Xx(t,e,n,i){d(t,0,.035,.425,.999,.022,.15,i);for(let r=-2;r<=2;r++)d(t,r*.2,.047,.43,.193,.014,.135,n);d(t,0,.034,e/2+.012,e+.04,.035,.03,n)}function fc(t,e,n,i,r,a){let s=d(t,e,.056,n,i,.006,r,a);s.userData.inlay=!0}function Ld(t,e,n,i,r){return d(t,e,.042,n,i,.009,i,r,Math.PI/4)}var Gx=[{id:"avenue",name:"\u91D1\u7EBF\u5927\u9053",drive:!0,width:.8,edge:"#c2c4c6",surface:"#435368",end(t,e){if(e)for(let n=-3;n<=3;n++)tf(t,n*.104,.382,.061,.153,"#fff9e6");else for(let n of lc)tf(t,n*.035,.444,.026,.113,"#ffc436");for(let n of lc)tf(t,n*.361,.448,.018,.104,"#fffdf6")},side(t){d(t,0,.035,.447,1,.024,.094,"#d6e1db"),tf(t,0,.364,.719,.019,"#fffdf6");for(let e of[-.41,0,.41])fc(t,e,.45,.059,.038,"#ffe8a6")},center(t,e){if(e===5||e===10){let n=C(t,0,0,0,e===10?Id:0);for(let i of lc)tf(n,i*.035,0,.026,.785,"#ffc436")}}},{id:"brickwalk",name:"\u8D64\u9676\u7816\u9053",width:.736,edge:"#e3b580",surface:"#9c5645",end(t){for(let e=-2;e<=2;e++)d(t,e*.145,.038,.432,.135,.009,.13,e%2?"#df7049":"#ef9267")},side(t){Xx(t,.738,"#ffda9f","#ab6d49")},center(t,e){let n=C(t,0,0,0,e===10?Id:0);for(let i=-3;i<=3;i++){let r=i%2===0?3:4;for(let a=0;a<r;a++){let s=Math.max(-.364,(a-r*.5)*.244),o=Math.min(.364,(a+1-r*.5)*.244);d(n,(s+o)/2,.038,i*.104,o-s-.01,.009,.095,["#eb8156","#e16d48","#d5593d","#f19363"][(a*3+i+6)%4])}}}},{id:"mosaic",name:"\u9752\u77F3\u82B1\u8857",width:.744,edge:"#7499a2",surface:"#5a7982",end(t){for(let e=-1;e<=1;e++)d(t,e*.245,.037,.436,.231,.008,.11,"#c1d7cd")},side(t){Xx(t,.742,"#a9c2bb","#56797d");for(let e=-2;e<=2;e++)Ld(t,e*.2,.427,.061,"#487381").position.y=.057},center(t){for(let e of[-1,0,1])for(let n of[-1,0,1])d(t,n*.245,.037,e*.245,.234,.009,.234,(n+e)%2?"#c6ded5":"#95b5b4");Ld(t,0,0,.388,"#f9edca");for(let e of lc)for(let n of lc)Ld(t,e*.085,n*.085,.099,"#277d88").position.y=.049;Ld(t,0,0,.085,"#e5aa48").position.y=.051}},{id:"starlane",name:"\u661F\u5149\u6B65\u9053",width:.716,edge:"#39537b",surface:"#566692",end(t){tf(t,0,.457,.698,.073,"#687f9f");for(let e of lc)fc(t,e*.308,.43,.027,.133,"#9bfff1")},side(t){d(t,0,.038,.424,.991,.024,.13,"#394770"),fc(t,0,.336,.66,.029,"#9bfff1");for(let e=-1;e<=1;e++)fc(t,e*.304,.431,.071,.034,"#ffde8f")},center(t){for(let n=-2;n<=2;n++)tf(t,0,n*.131,.608,.011,"#40517d");k(t,0,.043,0,.193,.193,.008,"#304574",12);for(let n=0;n<4;n++){let i=C(t,0,0,0,n*Id);fc(i,0,.103,.044,.15,"#ffe79a"),fc(i,0,.231,.026,.029,"#aefcff")}let e=Ld(t,0,0,.112,"#fff8cc");e.userData.inlay=!0,e.position.y=.055}}],Yx=[{id:"street",name:"\u67CF\u6CB9\u516C\u8DEF",drive:!0},{id:"lane",name:"\u77F3\u677F\u8857"},{id:"deck",name:"\u6728\u6808\u9053"},...Gx].map(({id:t,name:e,drive:n},i)=>({id:t,name:e,w:1,d:1,drive:!!n,fresh:i>2,build:(r,a=5)=>I9(r,a,i)}));var pm=[],Zn=(t,e,n,i,r,a=Ei)=>Zo(pm,t,e,n,i,a,r);Zn("spruce","\u96EA\u5CAD\u4E09\u89D2\u5C4B",2,2,t=>{d(t,0,.056,.016,1.68,.11,1.51,Ut),Ta(t,0,.11,-.115,1.55,1.17,1.59,$t,Di),un(t,0,.124,.48,1.41,1.48,.033,Qn);for(let e of D)W(t,e*.71,.117,.51,0,1.637,.51,.052,L),d(t,e*.29,.539,.515,.04,.837,.04,L),De(t,e*.79,0,.56,.53,1);d(t,0,.813,.532,.823,.042,.045,L),Qe(t,0,.113,.512,.376,.583,0,Q),ih(t,-.24,1.054,-.401);for(let e of D)le(4,.213,n=>W(t,e*.759,.141,n-.098,e*.061,1.611,n-.098,.024,de));or(t,0,.93);for(let e of D)aa(t,.51*e,.11,.645,.092,Ke)});Zn("lichen","\u82D4\u539F\u70DF\u56F1\u5C4B",3,2,t=>{be(t,-.32,-.18,1.61,1.15,1,Ut,gt,"gable","timber"),be(t,.825,-.05,.78,1.01,1,st,$t,"gable","shutter"),le(6,.18,(n,i)=>{Tt(t,-.3+n,1.12-Math.abs(n)*.67,-.26,.136),Jt(t,-.3+n,1.24-Math.abs(n)*.67,-.25,Ke,.044)}),ih(t,-.64,.945,-.47);let e=it(C(t,-.64,1.64,-.47),"float",1.75,.074);for(let n=0;n<3;n++)xe(e,n*.103,n*.115,0,.065+n*.019,["#f9d9b3",L,li][n]);Xn(t,3,2,2),or(t,-.32,.918,.412,5),De(t,1.25,0,-.46,.7,1)});Zn("fjords","\u5CE1\u6E7E\u5F69\u5C4B",3,2,t=>{le(3,.893,(e,n)=>{let i=[Q,Ke,de][n],r=n===1?-.242:-.115;be(t,e,r,.815,1.11,n===1?3:2,i,ne,"gable","plain"),or(t,e,.93,.337,5),n!==1&&Zl(t,e,.607,r+.555,.725,L,!0)}),Xn(t,3,2,1)});Zn("log","\u677E\u6797\u77AD\u671B\u5C45",2,3,t=>{for(let e of D)for(let n of D)d(t,e*.43,.522,n*.435-.15,.107,1.042,.105,Ut),W(t,e*.42,.041,n*.43-.15,-e*.42,.947,n*.43-.15,.05,oe);d(t,0,1,-.09,1.58,.112,1.42,Di),be(t,0,-.234,1.223,1.058,1,st,Q,"hip","glass",1.061),pn(t,0,1.064,.591,1.47,oe);for(let e of D)pn(t,e*.757,1.064,-.103,1.347,oe,ge);for(let e=0;e<9;e++)d(t,0,.059*(e+1),1.29-.093*e,.49,.118*(e+1),.101,Ut);De(t,-.52,0,-.99,1.39,1),De(t,.61,0,1,1.07,1),Ci(t,0,2.07,-.21)});Zn("stilts","\u6F6E\u6C50\u9AD8\u811A\u5C4B",3,2,t=>{d(t,0,.02,0,2.85,.041,1.84,"#32bdc5");for(let e of[-1,0,1])for(let n of[-.67,.447])$(t,e,0,n,.074,.447,oe);d(t,0,.449,-.125,2.45,.103,1.516,Oa),be(t,-.371,-.2,1.382,.921,1,wi,hn,"hip","shutter",.506),pn(t,-.772,.502,.587,.802,L),pn(t,.79,.502,.587,.73,L),Ns(t,.768,.513,-.16,.396,Q),ae(t,.75,.623,.62,.133,.038,Ze,18),Bn(t,0,.025,.937,.719,4,Ut);for(let e of D)$(t,.39*e,.019,.856,.057,.485,oe)});Zn("hutong","\u69D0\u9999\u56DB\u5408\u9662",3,3,t=>{be(t,0,-.841,2.41,.808,1,L,bt,"east","timber");for(let e of D){let n=C(t,e*.981,0,.31,-e*ge);be(n,0,0,1.42,.626,1,L,bt,"east","timber"),d(t,e*.893,.205,1.163,.957,.408,.145,L),d(t,e*.893,.436,1.163,.99,.053,.202,bt),B(t,e*.345,.409,1.235,.083,.12,.083,Q)}Qe(t,0,0,1.144,.54,.6,0,Q,oe),vr(t,0,.614,1.165,.589,.225,.25,bt,"east"),De(t,-.314,0,.236,.905,3),or(t,0,1.393,.583,2)},sr);Zn("lanterns","\u706F\u7B3C\u753A\u5C4B",2,2,t=>{be(t,0,-.175,1.493,1.216,2,st,$t,"east","timber"),vr(t,0,.636,.403,1.51,.302,.208,$t,"hip"),le(10,.14,e=>d(t,e,.907,.49,.021,.427,.025,oe));for(let e of D)B(t,e*.578,.444,.633,.081,.125,.082,Q),d(t,e*.578,.337,.633,.069,.061,.071,z),aa(t,e*.74,0,.74);or(t,0,.93,.457)},Oa);Zn("crane","\u767D\u9E64\u6C34\u69AD",3,3,t=>{d(t,0,.019,0,2.826,.042,2.85,"#48bcac"),d(t,-.277,.108,-.377,1.983,.168,1.853,fi),tn(t,-.289,.192,-.426,.68,.842,L,oe),vr(t,-.289,1.049,-.426,1.279,1.287,.517,bt,"east"),vr(t,-.289,1.541,-.426,.834,.65,.434,$t,"east");for(let e of D)pn(t,-.292+.44*e,.203,.48,.518,Q);le(9,.127,(e,n)=>d(t,-.285,.145-.059*It(An*n/4),.785+e,.538,.1,.13,Ut));for(let e=0;e<5;e++)$(t,.617+.231*vt(e*1.82),.043,.55+.163*e,.127,.02,$t,10);De(t,1.02,.078,-.814,.896,3),Tt(t,.984,.037,-.77,.371)},fi);Zn("bamboo","\u7AF9\u5F71\u957F\u5ECA",3,2,t=>{be(t,-.337,-.18,1.68,1.118,1,L,oe,"hip","timber"),be(t,.835,-.213,.742,1.099,2,wi,bt,"east","arch"),d(t,-.325,.064,.561,1.86,.112,.559,Di),le(6,.311,e=>d(t,e-.349,.41,.703,.039,.622,.039,oe)),d(t,-.337,.722,.624,1.958,.065,.555,bt,0,.17),le(5,.078,(e,n)=>{let i=.643+.138*(n%3);$(t,1.05+e,0,.617,i*.032,i,$t,7),B(t,1.08+e,i,.617,.058,.156,.071,gt)})});Zn("sloped","\u5C71\u8336\u5761\u5C4B",3,3,t=>{for(let e=0;e<3;e++){let n=(e-1)*.811,i=.478-e*.489;d(t,n,.159*e,i,.882,.316*e+.01,1.234,bt),be(t,n,i,.795,1.267,1,L,[Ze,Q,oe][e],"gable","shutter",e*.32),aa(t,n+.232,e*.321,i+.761)}Bn(t,.76,0,1.347,.771,13),De(t,-.848,0,-.77,1.13,3),Xn(t,3,3,2)});Zn("aegean","\u7231\u7434\u84DD\u9876\u5C4B",3,2,t=>{be(t,.43,-.227,1.401,1.08,1,li,Ue,"flat","arch"),be(t,-.647,-.151,.97,1.227,2,li,Ue,"flat","shutter"),Qt(t,-.647,1.304,-.134,.482,Ue);for(let e=0;e<8;e++)d(t,-.084+e*.139,.043*(8-e),.51,.142,.086*(8-e),.336,L);aa(t,.921,.7,-.368),pn(t,.565,.699,.311,.948,Ue),Xn(t,3,2,1)},fi);Zn("cliff","\u84DD\u6E7E\u6CF3\u6C60\u5885",3,3,t=>{be(t,-.43,-.44,1.751,1.382,1,L,Ut,"flat","glass"),be(t,-.727,-.61,1.037,.913,1,li,$t,"flat","glass",.703),d(t,.562,.099,.071,1.17,.203,2.481,fi),d(t,.613,.205,.207,.884,.025,1.91,"#25b9d4"),le(3,.22,(e,n)=>d(t,.632+e,.221,.11+n*.177,.168,.009,.026,li)),Ns(t,-.874,0,.862,.455,Ze);for(let e of D)d(t,-.833+.179*e,.137,.781,.177,.082,.526,L);De(t,1.24,0,-1.077,1,2)},Oa);Zn("riad","\u6A59\u82B1\u5EAD\u90B8",3,3,t=>{be(t,0,-.77,2.327,1.081,2,wi,Q,"flat","arch");for(let e of D)tn(t,e*.889,0,.216,.403,.948,st,L,7),Qt(t,e*.889,.95,.216,.449,de),De(t,e*.999,0,1,.854,2);$(t,0,.003,.712,.41,.149,L,8),$(t,0,.145,.712,.343,.011,Ft,8),$(t,0,.145,.712,.066,.17,st),xe(t,0,.361,.712,.087,Ve),qn(t,0,.566,-.208,.776,de)},fi);Zn("trulli","\u77F3\u5E3D\u5C0F\u9662",3,2,t=>{le(3,.823,(e,n)=>{let i=n===1?.533:.412,r=n===1?.936:.614,a=n===1?-.214:.023;tn(t,e,0,a,i,r,L,st,6);for(let s=0;s<5;s++)k(t,e,r+(s+.5)*.157,a,(i+.06)*(.8-.2*s),(i+.06)*(1-.2*s)+.019,.165,s%2?ne:bt,14);xe(t,e,r+.813,a,.078,L),n===1&&Qe(t,0,0,a+i+.063,.424,.62,0,$t)}),or(t,0,.907,.405,4),Xn(t,3,2,2)});Zn("hacienda","\u7EA2\u74E6\u62F1\u5ECA\u5B85",3,2,t=>{be(t,.31,-.31,1.748,.912,1,"#ffdc86",Ze,"hip","shutter"),be(t,-.921,-.113,.719,1.24,2,L,ar,"hip","arch"),le(5,.426,e=>$(t,e+.31,0,.472,.036,.534,L,10)),vr(t,.31,.559,.352,1.853,.385,.177,ar),Zl(t,-.921,.648,.517,.717,ne,!0),Xn(t,3,2,1)},sr);Zn("deco","\u7FE1\u7FE0\u6469\u767B\u697C",2,2,t=>{for(let[e,n,i,r]of[[1.517,1.21,0,2],[1.21,1.014,1.21,2],[.86,.815,2.42,1]]){be(t,0,-.094,e,n,r,$n,$t,"flat","glass",i,i===0,.571);for(let a of D)d(t,a*(e/2-.111),i+.56*r/2,-.09+n/2,.078,.62*r,.108,L)}for(let e=-2;e<=2;e++)d(t,e*.129,3.097,-.155,.11,.63-.15*Math.abs(e),.454,e%2?$t:z);qn(t,0,.522,.511,.769,$t),Xn(t,2,2,1)},ra);Zn("helix","\u98CE\u65CB\u516C\u5BD3",3,3,t=>{for(let e=0;e<8;e++){let n=C(t,0,e*.459,-.031,.191*e);d(n,0,.218,0,1.49,.451,1.127,Qn),d(n,0,.438,0,1.779,.075,1.451,e%3===1?$n:li);for(let i of D)le(7,.232,r=>d(n,r,.225,.564*i,.024,.399,.021,ne)),le(4,.308,r=>d(n,.746*i,.225,r,.021,.399,.025,L)),d(n,i*.716,.202,i*.495,.074,.41,.151,L)}Qe(t,0,0,.575,.444,.429,0,de),$(t,0,3.69,0,.392,.292,$t),$(t,0,3.94,0,.442,.068,li);for(let e of D)De(t,e*1.181,0,.871,1.061,2);Xn(t,3,3,1)},fi);Zn("skywalk","\u4E91\u7AEF\u8FDE\u5ECA\u5B85",3,2,t=>{for(let e of D){be(t,e*.849,-.106,.811,1.2,e>0?5:4,e>0?Hr:wi,bt,"flat","glass");for(let n=1;n<4;n++)Zl(t,.849*e,.62*n,.481,.746,L,n%2);De(t,e*1.271,0,.546,.622,2)}d(t,0,1.814,-.076,1,.4,.52,Qn);for(let e of[1.598,2.031])d(t,0,e,-.076,1,.08,.63,L);le(5,.166,e=>d(t,e,1.805,.196,.026,.414,.024,L))},sr);Zn("terrace","\u6A44\u6984\u9636\u5EAD",3,3,t=>{for(let e=0;e<4;e++){let n=2.29-.339*e,i=-.041-e*.19,r=2.06-e*.386;be(t,-.061*e,i,n,r,1,e%2?L:st,$t,"flat","glass",e*.687,!e),e&&le(6,.234,(a,s)=>Tt(t,a-.077*e,.685*e+.014,i+r/2+.176,.116,s%2?gt:"#30a364")),e===3&&Ns(t,-.07,2.755,-.581,.343,z)}Xn(t,3,3,2)});Zn("capsule","\u79EF\u6728\u80F6\u56CA\u697C",2,2,t=>{d(t,0,1.431,0,.831,2.862,.862,bt);for(let e=0;e<5;e++)for(let n=0;n<4;n++){let i=C(t,0,e*.55,0,n*ge),r=e%2?.141:-.141;d(i,r,.256,.541,.623,.503,.655,[L,wi,Ke,$n][(n+e)%4]),Nr(i,r,.257,.88,.17,ne)}Qe(t,0,0,.89,.319,.469,0,Q),$(t,0,2.856,0,.394,.157,ne),xe(t,0,3.119,0,.15,Ve)},ra);Zn("acorn","\u6A61\u679C\u7CBE\u7075\u5C4B",2,2,t=>{B(t,0,.561,-.134,.681,.617,.671,st,1),$(t,0,0,-.134,.568,.57,st,14),d(t,0,.295,.425,.376,.589,.191,st),k(t,0,1.072,-.134,.537,.817,.428,Ut,16),B(t,0,1.237,-.134,.603,.259,.608,Di),W(t,0,1.357,-.134,.116,1.681,-.134,.105,oe),B(t,-.126,1.578,-.134,.224,.066,.112,gt).rotation.z=-.316,ue(14,.732,(e,n,i,r)=>xe(t,e,.936,n-.134,.091,r%2?Di:oe));for(let e of D)Nr(t,.399*e,.641,.416,.115,oe);Qe(t,0,.002,.507,.328,.54,0,de),or(t,0,.919),Xn(t,2,2,2)});Zn("treeloft","\u6995\u6811\u4E0A\u7684\u5BB6",3,3,t=>{k(t,0,.858,-.25,.199,.344,1.764,oe,9);for(let e of D)W(t,0,.428,-.25,.676*e,1.249,-.092,.155,Ut),B(t,.697*e,1.725,-.659,.649,.698,.638,$t),B(t,.678*e,2.087,-.564,.554,.487,.594,gt),B(t,.527*e,2.336,-.447,.373,.326,.357,"#94c942");d(t,0,1.131,.09,1.98,.123,1.434,Di),be(t,0,-.044,1.268,1.108,1,st,Q,"gable","timber",1.19);for(let e of D)pn(t,e*.609,1.189,.76,.681,L),W(t,e*.167,.04,1.24,e*.167,1.143,.784,.039,Ut);for(let e=0;e<8;e++)d(t,0,.126+e*.14,1.2-e*.057,.363,.037,.056,st);Xn(t,3,3,2)});Zn("honey","\u8702\u5DE2\u522B\u9986",2,2,t=>{for(let n=0;n<7;n++){let i=.734-.033*(n-2.1)**2;k(t,0,.106+n*.194,-.067,i-.034,i,.201,n%2?z:Ke,12)}for(let n of D)Nr(t,.385*n,.733,.508,.14,oe),aa(t,.669*n,0,.615);Qe(t,0,0,.659,.359,.554,0,Q);let e=Fe(C(t,0,1.298,-.01),"y",1.51);B(e,.742,0,0,.082,.076,.146,z),B(e,.742,0,.007,.084,.077,.049,oe);for(let n of D)B(e,.742+n*.084,.066,0,.098,.028,.066,L)});Zn("catloft","\u732B\u54AA\u9601\u697C",2,2,t=>{be(t,0,-.173,1.41,1.156,2,"#ffdaa7",Fn,"gable","shutter");for(let e of D)k(t,.486*e,1.603,-.063,.01,.237,.578,Fn,4),Nr(t,.368*e,1.047,.463,.117,ne);Zl(t,0,.603,.419,1.243,L,!0),rh(t,0,.656,.526,1.14),or(t,0,.917,.431,4),Xn(t,2,2,1)});Zn("shoe","\u5C0F\u77EE\u4EBA\u9774\u5C4B",3,2,t=>{B(t,.301,.395,.003,.972,.423,.651,Q,1),d(t,.186,.106,0,2.206,.194,1.241,oe),tn(t,-.531,.104,0,.608,1.261,Ze,st,7),$(t,-.531,1.326,0,.708,.214,Ke),Aa(t,-.531,1.493,0,.802,.803,$t);for(let e=0;e<3;e++)d(t,.125,.776+e*.17,0,.151,.057,.823,L);Qe(t,-.529,0,.683,.419,.627,0,$t),Nr(t,.738,.442,.578,.13,L),Xn(t,3,2,2)});Zn("windchime","\u98CE\u94C3\u5C0F\u5C4B",2,2,t=>{d(t,0,.39,-.13,1.44,.78,1.16,wi),Ta(t,0,.78,-.13,1.62,1.23,.68,de,L),Nr(t,0,1.02,.49,.146,Ut),ih(t,.46,.95,-.38),d(t,0,.046,.62,1.58,.092,.36,Ut),Qe(t,0,.092,.45,.31,.54,0,oe);for(let e of D){St(t,e*.47,.42,.45,.32,.36),St(t,e*.72,.42,-.16,.45,.36,e*ge),aa(t,e*.77,0,.82,.115,_t),d(t,e*.65,.72,.57,.03,.03,.28,oe);let n=it(C(t,e*.65,.72,.7),"sway",2.6,.24,e);k(n,0,-.07,0,.035,.078,.115,z,10),xe(n,0,-.14,0,.027,Ze),d(n,0,-.225,0,.046,.15,.014,de)}});var mm=[],jn=(t,e,n,i,r,a=fi)=>Zo(mm,t,e,n,i,a,r);function Ea(t,e,n,i,r,a,s,o=0,l="flat",f=!0){let u=n+r/2,h=.784;d(t,e,h/2,n,i,h,r,a),d(t,e,.088,n,i+.059,.176,r+.048,s);for(let p of D){let m=e+p*i*.309;St(t,m,.415,u,i*.293,.43,0,L,Qn,!1),d(t,m,.187,u+.064,i*.309,.055,.154,s),le(3,i*.071,(_,M)=>d(t,m+_,.263,u+.064,i*.053,.087+M*.03,.062,[z,Q,$n][M])),le(Math.max(1,Math.floor(r/.444)),.425,_=>er(t,e+p*i/2,.181,n+_,.293,.43,L,Qn,p*ge)),d(t,e+p*(i/2-.027),.387,u,.077,.773,.085,s)}return Qe(t,e,0,u,.373,.635,0,s),f&&qn(t,e,.667,u,i*.976,s,.244,11),d(t,e,.717,n,i+.066,.097,r+.064,L),o?be(t,e,n,i,r,o,a,s,l,"arch",h,!1):(vr(t,e,h,n,i,r,.401,s,l),h)}function vh(t,e,n,i,r,a,s=z){d(t,e,n,i,r,.252,.081,s),d(t,e,n,i+.039,r-.049,.189,.036,a),le(5,r*.144,(o,l)=>d(t,e+o,n,i+.061,r*.076,.082+.039*(l%2),.015,L));for(let o of D)xe(t,e+o*(r*.5-.054),n,i+.059,.025,Ke)}function Ud(t,e,n,i=Q){$(t,e,0,n,.039,.197,ne),$(t,e,.17,n,.097,.061,i)}function Wx(t,e,n,i,r){d(t,e,.207,n,i,.375,.538,Ut),d(t,e,.41,n,i+.067,.059,.617,st);for(let a of D)d(t,e+a*i*.451,.511,n,.047,1,.057,oe);Ta(t,e,.91,n,i+.038,.611,.299,r,L),qn(t,e,.878,n+.224,i,r,.222,7),le(4,i*.227,(a,s)=>{d(t,e+a,.473,n+.134,i*.202,.066,.262,Di);for(let o of D)xe(t,e+a+.033*o,.543,n+.136+.043*o,.062,[Q,z,gt,_t][s])})}function U9(t,e,n,i,r,a){let s=C(t,e,n,i);return s.scale.setScalar(r),k(s,0,.432,0,.979,.492,.858,a,20),$(s,0,.813,0,1,.112,L),$(s,0,.925,0,.862,.023,Di),s}jn("ramen","\u62DB\u798F\u62C9\u9762\u9986",2,2,t=>{Ea(t,0,-.194,1.491,1.118,st,oe,0,"east",!1),le(5,.235,(n,i)=>d(t,n,.577,.47,.227,.229,.036,i===2?L:Q));for(let n of D)B(t,.68*n,.445,.544,.084,.134,.081,Q),Ud(t,.639*n,.8),W(t,.137*n,1.452,-.1,.302*n,1.997,-.191,.031,oe);let e=U9(t,0,1.236,-.14,.407,Q);le(4,.314,(n,i)=>xe(e,n,.97,.348,.152,[gt,Ke,wi,L][i]))},Oa);jn("boba","\u73CD\u73E0\u5976\u8336\u94FA",2,2,t=>{tn(t,0,0,-.056,.693,.73,wi,L,9),k(t,0,1.118,-.056,.759,.667,.81,"#e69a5b",24),$(t,0,1.484,-.056,.802,.122,L),Qt(t,0,1.556,-.056,.664,_t,.462),W(t,.038,1.792,-.086,.29,2.244,-.199,.123,Q),ue(15,.687,(e,n,i,r)=>xe(t,e,.892+.165*(r%2),n-.056,.096,oe)),Qe(t,0,0,.679,.401,.577,0,de),Xn(t,2,2,1)});jn("sushi","\u9CA4\u9C7C\u5BFF\u53F8\u5C4B",3,2,t=>{Ea(t,-.313,-.207,1.728,1.203,L,ne,1,"east",!1),le(6,.239,n=>d(t,n-.309,.625,.492,.22,.204,.05,hn)),Wx(t,.876,-.122,.733,Ze);for(let n of D)B(t,-.313+n*.778,.532,.514,.078,.14,.078,Ze);let e=it(C(t,-.322,1.438,.638),"sway",1.7,.106);B(e,0,0,0,.366,.167,.081,Ze),k(e,-.37,0,0,.031,.154,.211,Q,4,0,-ge),xe(e,.206,.031,.072,.028,ne);for(let n of[-1,0,1])d(e,-.052+n*.115,0,.078,.031,.217,.019,L,0,0,-.31)},sr);jn("tapas","\u756A\u8304\u5C0F\u9152\u9986",3,2,t=>{Ea(t,.344,-.254,1.591,1.17,wi,Q,1,"mansard"),Zl(t,.349,.804,.336,1.409,$t,!0),Ns(t,-.828,0,-.054,.55,Ze),$(t,-.828,.249,-.054,.292,.06,L);for(let e of D)Ud(t,-.824+e*.318,.158,de),aa(t,1.247*e,0,.735);vh(t,.305,.756,.452,.711,oe)},sr);jn("diner","\u6D41\u661F\u9910\u8F66\u7AD9",3,2,t=>{let e=C(t,-.254,.174,-.107);d(e,0,.446,0,1.954,.847,1.012,Ze),d(e,0,.68,0,1.99,.344,1.051,L),d(e,0,.887,0,2.061,.12,1.105,de),d(e,0,.924,0,1.953,.109,.979,li),St(e,-.27,.565,.543,1.177,.389,0,ne),d(e,-.279,.34,.644,1.216,.057,.25,L),Qe(e,.647,.027,.541,.361,.734,0,Q),qn(e,-.254,.82,.535,1.33,de);for(let n of D){St(e,n*1.004,.688,0,.754,.242,n*ge);for(let i of D)Re(e,n*.677,0,i*.489,.152,ne,.141),Re(e,n*.677,0,i*.568,.075,L)}$(t,1.037,0,-.259,.043,1.34,de),wn(t,1.037,1.412,-.259,.356,z);for(let n of D)Ud(t,.907+n*.216,.428,de);$(t,.91,0,.453,.031,.296,ne),$(t,.91,.284,.453,.156,.061,Ze),Ci(t,-.968,1.108,-.219)});jn("glaze","\u7CD6\u73AF\u751C\u751C\u5708",2,2,t=>{Ea(t,0,-.201,1.426,1.14,$n,_t);let e=Fe(C(t,0,1.405,-.15),"y",.673);ae(e,0,0,0,.387,.184,Di,28);for(let n of D)ae(e,0,0,.062*n,.39,.157,_t,28),ue(15,.408,(i,r,a,s)=>d(e,i,r,n*.219,.079,.027,.02,[Ke,L,Ve][s%3],0,0,a*1.41));Xn(t,2,2,1)});jn("macaron","\u9A6C\u5361\u9F99\u6C99\u9F99",2,2,t=>{tn(t,0,0,-.113,.733,.747,_t,L,9);for(let e=0;e<3;e++){let n=.741+e*.306,i=.76-.119*e;for(let r of[0,.19])$(t,0,n+r,-.113,i,.121,[$n,Ke,_t][e]);$(t,0,n+.115,-.113,i*.951,.085,L)}for(let e of D)xe(t,.085*e,1.767,-.113,.12,Q);qn(t,0,.625,.639,.715,Q,.215,7),Qe(t,0,0,.643,.337,.522,0,Q),Xn(t,2,2,1)});jn("cacao","\u53EF\u53EF\u5236\u7CD6\u5382",3,2,t=>{be(t,-.277,-.215,1.942,1.121,1,ar,oe,"mansard","arch"),d(t,-.289,.973,-.292,1.59,.092,.704,oe);for(let e of D)le(5,.288,n=>Le(t,n-.293,1.013,-.277+e*.162,.26,.101,.283,Ut,.198,.201));tn(t,.962,0,-.151,.343,1.286,st,oe,6),Qt(t,.962,1.297,-.151,.382,Di);for(let e=0;e<2;e++)$(t,-1.029+e*.286,.651,-.495,.102,.807+e*.339,Ut),$(t,-1.029+e*.286,1.421+e*.339,-.495,.136,.093,st);vh(t,-.231,.683,.435,.911,oe),Xn(t,3,2,1)},sr);jn("crepe","\u8702\u7CD6\u53EF\u4E3D\u997C",2,2,t=>{Ea(t,0,-.191,1.347,1.147,Ke,Ze,0,"gable");let e=C(t,0,1.318,.373,0,0,-.28);k(e,0,0,0,.266,.022,.724,Di,10),k(e,0,.165,0,.232,.142,.249,Ke,10),le(4,.103,(n,i)=>xe(e,n,.35,0,.108,i%2?Q:L)),aa(t,.743,0,.664),Ud(t,-.659,.741)});jn("melon","\u897F\u74DC\u51B0\u996E\u4EAD",2,2,t=>{tn(t,0,0,0,.582,.628,$n,$t,8),Qt(t,0,.618,0,.755,gt,.828),ue(10,.471,(n,i,r)=>W(t,n*.33,1.301,i*.33,n*1.528,.81,i*1.528,.038,$t));let e=C(t,0,.964,.673,0,0,An);Re(e,0,0,0,.346,$t),Re(e,0,0,.027,.317,L),Re(e,0,0,.051,.287,Q),ue(8,.193,(n,i)=>xe(e,n,i,.079,.016,ne)),Qe(t,0,0,.638,.319,.554,0,de);for(let n of D)Ud(t,n*.569,.711,de)},Oa);jn("cuckoo","\u5E03\u8C37\u949F\u8868\u5E97",2,2,t=>{Ea(t,0,-.203,1.346,1.076,st,oe,1,"gable"),Re(t,0,1.206,.401,.281,L,.1),ae(t,0,1.206,.46,.275,.031,z),ue(12,.215,(n,i)=>xe(t,n,1.206+i,.464,.017,oe));for(let n of[0,1]){let i=Fe(C(t,0,1.207,.486+n*.018),"z",n?-.77:-.064);d(i,0,.07-n*-.026,0,.024,.139+n*.056,.019,ne)}let e=it(C(t,0,1.011,.636),"sway",3.5,.389);d(e,0,-.218,0,.025,.436,.025,z),Re(e,0,-.441,0,.083,z),Xn(t,2,2,1)});jn("pottery","\u9676\u571F\u7A91\u574A",3,2,t=>{be(t,-.601,-.187,1.326,1.153,1,st,de,"gable","timber"),k(t,.629,.459,-.201,.319,.604,.917,ar,14);for(let e=0;e<5;e++)$(t,.629,.136+e*.152,-.201,.585-e*.046,.034,Ut,14);$(t,.629,.896,-.201,.169,.403,ar),$(t,.629,1.288,-.201,.214,.064,oe),er(t,.629,.055,.346,.432,.479,st,ne),d(t,-.301,.24,.64,1.346,.065,.301,Ut);for(let e of D)d(t,-.301+e*.574,.134,.641,.06,.268,.194,oe);le(5,.243,(e,n)=>{let i=[Q,de,st,Ue,L][n];B(t,e-.304,.369,.64,.091,.101,.091,i),$(t,e-.304,.432,.64,.058,.063+n*.012,i)})},sr);jn("perfume","\u9E22\u5C3E\u9999\u6C34\u5C4B",2,2,t=>{Ea(t,0,-.174,1.396,1.117,Hr,Fn,0,"flat");let e=C(t,0,.875,-.119);B(e,0,.337,0,.493,.426,.343,_t,1),d(e,0,.348,.327,.393,.276,.042,L),wn(e,0,.355,.371,.114,z),$(e,0,.716,0,.115,.177,z),k(e,0,.952,0,.147,.223,.157,Ft,8),k(e,0,1.081,0,.081,.146,.104,Ve,8);for(let n of D)De(t,n*.694,0,.64,.811,2)});jn("camera","\u94F6\u76D0\u7167\u76F8\u9986",3,2,t=>{Ea(t,0,-.196,2.354,1.173,L,ne,0,"flat",!1),d(t,0,1.135,-.195,1.778,.597,.831,ne),d(t,0,1.442,-.195,1.797,.079,.846,bt),Le(t,0,1.484,-.191,.62,.17,.614,ne,.417,.534);for(let e=0;e<4;e++)Re(t,0,1.192,.307+e*.119,.392-e*.044,[bt,ne,z,hn][e],.128);Re(t,0,1.192,.739,.178,ne),xe(t,.071,1.253,.774,.045,Ve),d(t,.608,1.266,.246,.284,.162,.032,"#fff193"),$(t,-.644,1.481,-.192,.107,.067,Q),Xn(t,3,2,1)},ra);jn("looms","\u5F69\u7EBF\u7EC7\u574A",2,2,t=>{Ea(t,0,-.179,1.467,1.146,wi,de,0,"flat"),le(3,.439,(e,n)=>{let i=n===1?.781:.526;for(let r of[.879,.879+i])$(t,e,r,-.116,.217,.066,Ut);for(let r=0;r<7;r++)$(t,e,.928+r*i/7,-.116,.176+r%2*.014,i/7,[_t,Ke,Ft][n])}),or(t,0,.921,.523),Xn(t,2,2,1)});jn("musicbox","\u516B\u97F3\u76D2\u7434\u884C",3,2,t=>{be(t,0,-.191,2.322,1.166,2,L,ne,"flat","glass"),le(15,.149,(n,i)=>{d(t,n,.671,.567,.144,.076,.348,L),i%7!==2&&i%7!==6&&i<14&&d(t,n+.073,.733,.522,.079,.064,.25,ne)});let e=Fe(C(t,0,1.309,-.166),"y",.887);$(e,0,0,0,.541,.104,Q);for(let n of D)d(e,n*.197,.454,0,.045,.679,.047,ne),B(e,n*.197-.083,.187,0,.125,.077,.066,ne);d(e,0,.782,0,.438,.122,.061,ne,0,0,.12);for(let n of D)hr(t,1.268*n,0,.753,.743)});jn("barber","\u7EC5\u58EB\u7406\u53D1\u5385",2,2,t=>{Ea(t,0,-.187,1.429,1.168,$n,hn,1,"mansard",!1);for(let e of D){let n=.579*e,i=Fe(C(t,n,.283,.567),"y",e*2.1);$(i,0,0,0,.077,.537,L,16);for(let r=0;r<21;r++){let a=r*.49;d(i,.075*vt(a),r*.025,.075*It(a),.076,.036,.014,r<10?Ze:Ue,a)}for(let r of[.257,.823])$(t,n,r,.567,.099,.062,z)}vh(t,0,.771,.479,.765,Q)});jn("pet","\u5C0F\u722A\u5BA0\u7269\u5C4B",2,2,t=>{Ea(t,0,-.204,1.445,1.148,Ke,Ze);let e=C(t,0,.902,-.126);e.scale.setScalar(2.7),rh(e,0,0,0);for(let n of D)aa(t,.723*n,0,.721)},Ei);jn("kite","\u98CE\u7B5D\u6742\u8D27\u94FA",2,2,t=>{Ea(t,0,-.19,1.422,1.101,wi,de,0,"east"),W(t,0,.636,-.3,.28,1.937,-.224,.026,Ut);let e=it(C(t,.28,1.901,-.224),"sway",1.74,.27);d(e,0,0,0,.546,.546,.056,z,0,0,An/4);for(let n of D)d(e,n*.159,0,.035,.164,.164,.022,Q,0,0,An/4),d(e,0,n*.159,.035,.164,.164,.022,hn,0,0,An/4);for(let n=0;n<5;n++)d(e,.066*vt(n),-.431-.094*n,0,.079,.152,.047,n%2?_t:Ft,0,0,.509*It(n));Xn(t,2,2,2)},Ei);jn("lanes","\u9713\u8679\u4FDD\u9F84\u9986",3,2,t=>{Ea(t,0,-.231,2.395,1.059,Hr,Fn,0,"flat",!1),le(4,.302,(e,n)=>{let i=C(t,e-.25,.889,-.276);i.rotation.z=(n-1.5)*.158,B(i,0,.24,0,.146,.273,.146,L),$(i,0,.403,0,.072,.174,Q),xe(i,0,.629,0,.105,L)}),xe(t,.68,1.192,.023,.36,hn);for(let e of[-1,0,1])xe(t,.69+e*.086,1.316+(e===0?.074:0),.346,.039,ne);le(9,.247,(e,n)=>xe(t,e,.823,.456,.051,n%2?Ve:"#fff193"))},ra);jn("spice","\u9999\u6599\u62F1\u5ECA\u5E02\u96C6",4,2,t=>{le(3,1.163,(e,n)=>{Wx(t,e,.186,1.069,[Q,hn,z][n]),tn(t,e,0,-.524,.376,.913,wi,st,6),Qt(t,e,.923,-.524,.417,[de,Ze,de][n])});for(let e of D)hr(t,e*1.771,0,.726,1)},sr);jn("boatshop","\u767D\u5E06\u8239\u575E",3,3,t=>{be(t,-.672,-.492,1.219,1.651,1,Q,hn,"gable","timber",0,!0,.889),d(t,.601,.026,0,1.274,.057,2.784,Ft);let e=it(C(t,.615,.165,.036),"float",1.948,.046);Le(e,0,0,0,.534,.234,1.284,L,.719,1.74),d(e,0,.242,0,.675,.039,1.568,Di),$(e,0,.225,-.021,.025,1.555,oe);let n=C(e,0,.296,.147,-.8);Le(n,.148,0,0,.596,1.381,.045,li,.018,.044),Le(n,-.212,.021,0,.227,.854,.05,Ke,.019,.047),Ci(e,0,1.591,-.021,Ze);for(let i of D)for(let r of[-1,0,1])$(t,.61+i*.574,0,r*1.091,.068,.432,oe);ae(t,-.668,.514,.838,.215,.06,Q),d(t,-.668,.232,.646,.547,.457,.373,L),hr(t,-1.176,0,1.102);for(let i=0;i<5;i++)d(t,-.632,.012,1.041+.094*i,1.374,.016,.017,Ut)},Oa);jn("bloom","\u8774\u8776\u5170\u82B1\u623F",3,3,t=>{for(let n of D){let i=C(t,n*.57,0,-.283);be(i,0,0,1.1,1.86,1,$n,de,"open","glass"),Ta(i,0,.609,0,1.09,1.86,.534,Ft,L),le(4,.425,r=>{for(let a of D)W(i,a*.59,.622,r,0,1.212,r,.038,L)}),le(4,.249,r=>aa(t,n*.679+r,0,.983,.109,n===1?_t:Hr))}let e=Fe(C(t,0,1.412,0),"y",1.016);for(let n of D)for(let i of D)B(e,1.09+n*.081,i*.072,.044,.081,.091,.022,i===1?_t:Ke).rotation.z=-n*i*.544},Ei);jn("camp","\u8424\u706B\u9732\u8425\u5730",3,3,t=>{let e=(n,i,r,a)=>{k(t,n,.597,i,.05,r,1.213,a,12),k(t,n,.309,i,r*.592,r*1.02,.605,L,12),un(t,n,.009,i+r*.656,.527,.641,r*.71,oe);for(let s of D)W(t,n+s*.281,.003,i+r*1.022,n,.687,i+r*.714,.04,Ut);Ci(t,n,1.131,i,a)};e(-.456,-.529,.723,Ze),e(.769,.219,.543,de),De(t,-1.123,0,.282,.971,1),De(t,.913,0,-.892,1.084,1),ue(9,.201,(n,i)=>xe(t,n-.472,.059,i+.763,.069,bt));for(let n=0;n<3;n++){let i=it(C(t,-.548+.079*n,.184,.765),"float",5,.034,n*1.8);k(i,0,0,0,.004,.074,.222+n%2*.158,n%2?Ke:Ze,6)}hr(t,1.145,0,1.051,.638)},Ei);jn("bathhotel","\u6A31\u6C64\u65C5\u820D",4,3,t=>{be(t,0,-.612,3.141,1.064,2,L,$t,"east","timber");for(let e of D)be(t,e*1.152,.415,.97,1.062,1,wi,ne,"east","timber"),De(t,e*1.549,0,1.136,.604,3),B(t,.413*e,.441,.066,.084,.141,.084,Q);$(t,0,.001,.813,.52,.151,bt),$(t,0,.152,.813,.446,.009,"#38d8df");for(let e of D){let n=it(C(t,e*.155,.343,.831),"float",1.515,.09,e);B(n,0,0,0,.107,.058,.074,L),xe(n,.055,.14,0,.048,li)}vh(t,0,.732,.022,.791,oe)},Oa);jn("lemonsoda","\u67E0\u6AAC\u6C7D\u6C34\u94FA",2,2,t=>{d(t,0,.42,-.12,1.5,.84,1.14,$n),d(t,0,.84,-.12,1.68,.105,1.32,de),Qe(t,-.46,0,.45,.32,.61,0,de),St(t,.21,.46,.45,.77,.38),d(t,.21,.268,.55,.89,.06,.24,Ut);for(let e of D)St(t,e*.75,.43,-.12,.65,.42,e*ge);qn(t,0,.775,.46,1.56,Ke,.32);for(let e=0;e<3;e++)k(t,.05+e*.16,.37,.61,.052,.038,.14,[Ze,Ke,Ft][e],10);k(t,0,1.2,-.12,.31,.23,.62,Ft,24),$(t,0,1.48,-.12,.34,.075,L),d(t,.14,1.69,-.12,.063,.42,.063,Ze,0,0,-.35),Re(t,0,1.23,.17,.225,L),Re(t,0,1.23,.2,.196,Ke);for(let e=0;e<3;e++)d(t,0,1.23,.226,.387,.014,.012,L,0,0,e*An/3);for(let e of D)xe(it(C(t,e*.46,1.27,.04),"float",2,.14,e),0,0,0,.086,Ve);aa(t,.75,0,.78)});var xm=[],Kn=(t,e,n,i,r,a=ra)=>Zo(xm,t,e,n,i,a,r);function Sh(t,e,n,i,r=L){$(t,e,0,n,.108,.091,bt),$(t,e,.058,n,.061,i,r),$(t,e,i-.079,n,.097,.118,st)}function bm(t,e,n){for(let i of D)hr(t,i*(e/2-.19),0,n/2-.18,.85)}function _m(t,e,n,i,r,a,s,o=L,l=.46){let f=C(t,e,n,i);for(let u=0;u<12;u++){let h=An*u/12,p=An*(u+1)/12;W(f,r*.5*It(h),l*vt(h),0,r*.5*It(p),l*vt(p),0,.046,s,a);for(let m of D)W(f,r*.5*It(h),l*vt(h),m*a/2,r*.5*It(p),l*vt(p),m*a/2,.062,o)}for(let u of D)k(f,0,0,u*(a/2-.029),r/2,r/2,.027,Qn,24,ge).scale.z=l}function Jx(t,e,n,i,r,a=L){k(t,e,i/2,n,.057,.118,i,L),d(t,e,i,n,.199,.181,.367,a);let s=Fe(C(t,e,i,n+.22),"z",1.5);ue(3,0,(o,l,f)=>{let u=C(s,0,0,0,0,0,f);Le(u,0,.043,0,.13,r-.041,.046,a,.042,.032),d(u,0,r-.074,0,.062,.115,.044,Ze)}),xe(s,0,0,.037,.103,Q)}function Mm(t,e,n,i,r,a){for(let s of[0,ge])d(t,e,n,i,r,r*.31,.045,a,0,0,s)}Kn("cable","\u677E\u5CF0\u7F06\u8F66\u7AD9",3,3,t=>{be(t,0,-.727,2.142,1.007,2,Ut,$t,"gable","timber");let e=C(t,.079,0,.943);for(let n of D)d(e,n*.608,.806,0,.107,1.589,.121,Q);d(e,0,1.601,0,1.734,.087,.134,Q);for(let n of D){W(t,n*.361,1.469,-.401,n*.361,1.646,1.238,.029,ne);let i=it(C(t,n*.361,1.568,.456+n*.237),"sway",1.812,.09,n);d(i,0,-.146,0,.038,.341,.046,ne),d(i,0,-.531,0,.5,.443,.509,n>0?Ze:Ke),d(i,0,-.457,0,.514,.221,.521,Qn);for(let r of D)d(i,r*.165,-.457,.263,.03,.241,.034,L);d(i,0,-.318,0,.568,.057,.57,L)}for(let n of D)De(t,n*1.152,0,.09,.987,1)},Ei);Kn("airport","\u6D77\u5C9B\u822A\u7AD9\u697C",4,3,t=>{be(t,.398,-.587,2.547,1.123,1,L,Ue,"flat","glass",0,!0,.848),_m(t,.39,.913,-.576,2.608,1.235,hn,L,.362),k(t,-1.353,1.046,-.55,.221,.339,2.087,st,10);for(let n of[1.696,2.264])$(t,-1.353,n,-.55,.499,.102,L,10);k(t,-1.353,2.023,-.55,.476,.373,.452,Qn,10),$(t,-1.353,2.366,-.55,.272,.087,Ue),Ci(t,-1.353,2.441,-.55);let e=C(t,.04,.263,.717,.169);B(e,0,0,0,1.064,.149,.138,L,1),d(e,0,-.019,0,.347,.049,1.021,Ue),d(e,-.714,.057,0,.203,.041,.532,Q),B(e,.794,.068,0,.187,.057,.096,ne),d(e,-.789,.124,0,.231,.313,.06,Ze,0,0,.37);for(let n of D)k(e,.043,-.088,.341*n,.096,.09,.261,ne,12,0,ge),le(7,.136,i=>xe(e,i,.058,.127*n,.032,bt)),Re(e,-.38,-.146,n*.129,.083,ne);bm(t,4,3)});Kn("tram","\u6D77\u68E0\u7535\u8F66\u5E93",4,2,t=>{be(t,-.792,-.138,1.667,1.284,1,ar,bt,"open","arch",0,!0,.836),_m(t,-.792,.827,-.138,1.831,1.437,de);for(let n of D)d(t,.886,.029,n*.215,.035,.058,2.072,ne,ge);let e=C(t,.744,.156,.025);d(e,0,.282,0,1.918,.471,.625,de),d(e,0,.537,0,1.905,.377,.617,Ke),d(e,0,.756,0,1.996,.082,.725,L);for(let n of D){le(6,.296,i=>St(e,i,.531,n*.309,.259,.261,n>0?0:An,oe,Qn,!1)),St(e,n*.951,.556,0,.469,.261,n*ge,oe),Re(e,.713*n,.014,.245,.127,ne,.203);for(let i of D)W(e,0,.79,0,i*.259,1.006,0,.027,ne)}d(e,0,1.012,0,.602,.036,.067,ne)});Kn("metro","\u5730\u94C1\u82B1\u56ED\u7AD9",3,2,t=>{for(let e of D)le(3,.517,n=>Sh(t,.764*e,n,.824,$t)),pn(t,.757*e,.037,0,1.549,$t,ge,.333);_m(t,0,.83,-.076,1.746,1.464,Ft,L,.46),d(t,0,.027,-.07,1.345,.047,1.168,ne),le(5,.128,(e,n)=>d(t,0,.096-.013*n,e+.454,1.143,.104,.111,bt)),Re(t,0,1.104,.705,.227,Ue);for(let e of D)d(t,e*.074,1.104,.746,.054,.239,.049,L),W(t,e*.076,1.219,.746,0,1.084,.746,.043,L),De(t,e*1.152,0,-.453,1.012,2),hr(t,e*1.149,0,.672)},fi);Kn("charge","\u7535\u80FD\u8865\u7ED9\u7AD9",3,2,t=>{be(t,-.827,-.058,.87,1.139,1,$n,$t,"flat","glass"),le(3,.496,e=>{d(t,e+.526,.302,-.204,.248,.61,.235,L),d(t,e+.526,.419,-.069,.175,.177,.045,de),ae(t,e+.609,.271,.02,.138,.021,ne),d(t,e+.526,.027,.551,.406,.023,.531,"#68b399"),d(t,e+.526,.042,.597,.151,.009,.208,L)});for(let e of D)Sh(t,.562+e*.677,-.447,.988);d(t,.493,.991,-.16,1.729,.11,1.329,de,0,.134),le(6,.26,e=>d(t,e+.494,1.058,-.16,.238,.032,1.151,bt,0,.134))});Kn("animal","\u5C0F\u52A8\u7269\u6551\u52A9\u7AD9",3,2,t=>{be(t,-.326,-.204,1.582,1.132,1,wi,Ze,"gable","shutter"),d(t,.847,.241,-.155,.626,.476,.763,L),Ta(t,.847,.481,-.155,.691,.811,.354,Q),er(t,.847,.031,.247,.324,.411,Ut,ne);let e=it(C(t,.847,.121,.369),"peek",1.551,.086);B(e,0,0,0,.128,.111,.11,Di);for(let n of D)B(e,.113*n,0,0,.047,.126,.066,oe),xe(e,n*.057,.027,.094,.016,ne);xe(e,0,-.008,.115,.026,ne);for(let n of D)pn(t,.889+n*.388,.028,.429,.798,L,ge);pn(t,.894,.029,.837,.78,L),Re(t,-.316,.753,.443,.209,L),Mm(t,-.316,.75,.491,.302,Q),Xn(t,3,2,2)},Ei);Kn("dentist","\u8584\u8377\u7259\u79D1",2,2,t=>{be(t,0,-.174,1.429,1.153,2,li,de,"flat","glass");let e=C(t,0,1.542,-.176);for(let n of D)B(e,n*.119,.167,0,.237,.203,.232,L),k(e,n*.163,-.066,0,.154,.045,.336,L,9,0,n*.216);Mm(t,.494,1.013,.456,.279,L),qn(t,0,.609,.429,.782,de),Xn(t,2,2,1)},fi);Kn("artschool","\u8C03\u8272\u76D8\u827A\u6821",3,3,t=>{for(let n of D)be(t,.754*n,-.472,.989,1.044,n>0?2:1,n>0?Ke:$n,n>0?Ze:de,"gable","plain");be(t,0,.039,1.012,1.279,1,L,Ue,"flat","glass");let e=C(t,-.034,1.037,.679,0,0,.469);B(e,0,0,0,.47,.323,.093,st,1),ue(6,.298,(n,i,r,a)=>Re(e,n,i*.676,.087,.063,[Q,Ze,z,de,Ue,Fn][a])),W(t,.288,.791,.427,.753,1.625,.427,.065,oe),B(t,.776,1.69,.427,.069,.135,.066,Q);for(let n of D)De(t,.982*n,0,.852,.826,3);or(t,0,1.373,.72,6)},Ei);Kn("robots","\u661F\u706B\u5B9E\u9A8C\u5BA4",3,2,t=>{be(t,0,-.193,2.268,1.17,2,L,bt,"flat","glass");for(let n of D)d(t,n*.99,.642,.427,.16,1.31,.136,Ke),d(t,n*.89,1.429,-.112,.452,.201,.615,Ue);let e=it(C(t,0,1.371,-.169),"sweep",1.62,.839);d(e,0,.339,0,.757,.566,.596,$n),d(e,0,.353,.292,.647,.325,.067,ne);for(let n of D)Re(e,n*.153,.364,.339,.079,Ve),d(e,n*.409,.329,0,.074,.334,.31,z);$(e,0,.619,0,.022,.167,bt),xe(e,0,.821,0,.063,Q),or(t,0,.929,.444,4)});Kn("seaschool","\u822A\u6D77\u5B66\u9662",4,3,t=>{for(let n of D)be(t,1.119*n,-.087,1.125,1.646,2,st,Ue,"mansard","arch"),Ci(t,n*1.092,1.671,-.111),De(t,n*1.713,0,.791,.831,2);be(t,0,-.523,1.3,1.294,3,L,hn,"gable","arch");let e=Fe(C(t,0,1.659,.256),"z",.26);ae(e,0,0,0,.311,.045,Ut),ue(8,.404,(n,i)=>W(e,0,0,0,n,i,0,.041,Ut)),Re(e,0,0,.052,.082,z),Bn(t,0,.001,.543,.977,4);for(let n of D)Sh(t,.407*n,.349,.894);vr(t,0,.876,.297,.932,.418,.219,Ue),bm(t,4,3)},sr);Kn("tennis","\u9752\u67E0\u7F51\u7403\u793E",4,3,t=>{be(t,0,-1.004,2.443,.624,1,L,de,"hip","plain"),d(t,0,.014,.344,3.285,.044,1.798,hn);for(let e of D){for(let n of[.61,.846])d(t,0,.043,.344+e*n,3.088,.011,.026,li);for(let n of[.838,1.534])d(t,n*e,.042,.344,.024,.009,1.71,li);d(t,e*.771,.046,.344,1.363,.013,.023,li),hr(t,e*1.712,0,.847)}for(let e=0;e<5;e++)d(t,0,.071+e*.047,.344,.019,.016,1.841,e===4?L:ne);le(15,.131,e=>d(t,0,.158,e+.344,.018,.232,.014,ne)),xe(t,.79,.074,.843,.048,Ke)},Ei);Kn("rinks","\u6781\u5149\u51B0\u573A",3,3,t=>{d(t,0,.068,.191,2.656,.138,2.103,Ue),d(t,0,.139,.191,2.519,.021,1.941,"#a1e6f5"),ae(t,0,.154,.218,.382,.017,li,24,ge);for(let n of D)d(t,0,.157,.185+n*.477,2.514,.009,.031,Ze),pn(t,1.262*n,.156,.193,1.936,L,ge),De(t,1.081*n,.063,-.962,.743,1);be(t,0,-.892,1.426,.804,1,$n,Ue,"gable","plain");let e=Fe(C(t,0,.199,.219),"y",.88);for(let n of D)B(e,.686*n,.097,0,.084,.121,.086,ne),B(e,.686*n,.083,.062,.064,.086,.04,L),xe(e,.686*n,.219,0,.076,ne),xe(e,.686*n,.211,.078,.031,z)},fi);Kn("boulder","\u5F69\u5CA9\u6500\u767B\u9986",3,2,t=>{be(t,-.775,-.173,.899,1.146,1,Ke,de,"flat","glass");for(let e=0;e<4;e++){let n=.49+(e-1.5)*.386,i=[1.22,1.791,1.624,1.051][e],r=C(t,n,0,.154,0,-.242);d(r,0,i/2,-.164,.379,i,.355,[ne,bt,hn,de][e]);for(let a=0;a<i/.163;a++)B(r,.112*vt(6*e+a*2.37),.083+a*.156,.043,.059,.041,.048,[Ke,Ze,L,_t][(e+a)%4]);Ci(r,0,i,-.142)}d(t,.49,.048,.631,1.604,.096,.559,Ze)},Ei);Kn("dive","\u84DD\u9CB8\u8DF3\u6C34\u9986",3,3,t=>{be(t,0,-.943,2.321,.711,1,L,Ft,"flat","glass"),d(t,0,.072,.407,2.624,.149,1.819,li),d(t,0,.149,.406,2.394,.022,1.604,"#25b9d4");for(let e of D)d(t,.031,.163,.389+e*.341,2.289,.012,.026,L),d(t,-.878,.736,.374+e*.269,.09,1.436,.082,Ue);for(let e=0;e<2;e++)d(t,-.655,.72+e*.636,.382,.712,.083,.658,bt),d(t,-.28,.791+e*.631,.375,.674,.042,.181,Ke);for(let e=0;e<10;e++)d(t,-1.069,.256+.136*e,.398,.063,.045,.346,ne);Ns(t,.768,.165,-.491,.34,Q)},sr);Kn("dojo","\u677E\u6D9B\u6B66\u9053\u9986",3,3,t=>{be(t,0,-.372,2.227,1.657,1,L,ne,"east","timber",.145,!0,.786),d(t,0,.077,-.311,2.512,.156,2.077,Ut),Bn(t,0,.002,1.004,.828,3);for(let e of D)d(t,.873*e,.613,.607,.089,.907,.084,Q),De(t,1.11*e,0,.981,.782,1);vr(t,0,1.267,-.372,1.31,1.022,.343,bt,"east"),Re(t,0,.913,.609,.173,Q)},Ei);Kn("wind","\u5CAC\u89D2\u98CE\u7535\u573A",4,3,t=>{Jx(t,-.695,-.507,2.053,1.087),Jx(t,.98,.468,1.47,.717),be(t,-.713,.669,1.166,.721,1,L,$t,"flat","glass",0,!0,.52);for(let e of D)for(let n=0;n<4;n++)d(t,e*1.59,.147,-.952+.379*n,.324,.043,.327,Ue,0,.373);Xn(t,4,3,2)},Ei);Kn("tidal","\u6F6E\u6C50\u53D1\u7535\u6240",3,3,t=>{d(t,0,.023,0,2.853,.053,2.887,"#25b9d4"),be(t,0,-.722,2.51,1.046,1,wi,hn,"hip","arch",.212,!0,.856),d(t,0,.126,-.725,2.635,.22,1.194,bt);for(let e of D){d(t,e*.998,.207,.516,.316,.402,1.704,L),pn(t,e*.998,.392,.548,1.516,Ze,ge);let n=Fe(C(t,.414*e,.491,.564),"x",.841);for(let i of D)ae(n,i*.291,0,0,.452,.041,oe,20,0,ge);ue(10,.447,(i,r,a)=>{d(n,0,i,r,.608,.069,.168,Di,0,-a),W(n,0,0,0,0,i,r,.043,Ut)})}k(t,0,.491,.564,.063,.063,2.242,bt,12,0,ge)},sr);Kn("link","\u6DF1\u7A7A\u901A\u4FE1\u7AD9",3,3,t=>{be(t,0,-.25,2.212,1.615,1,L,bt,"flat","glass"),tn(t,0,.704,-.191,.382,.479,Ue,li,6);let e=it(C(t,0,1.422,-.193),"sweep",.44,1.473),n=C(e,0,0,0,0,.766);k(n,0,.164,0,.892,.156,.397,L,24),k(n,0,.368,0,.849,.816,.024,"#9bc6d4",24),ae(n,0,.371,0,.866,.035,Ue,28,ge),ue(4,.743,(i,r)=>W(n,i,.387,r,0,1.021,0,.023,bt)),xe(n,0,1.024,0,.102,Q);for(let i of D)De(t,i*1.078,0,.913,.892,2);or(t,0,1.362,.492,7)},Ei);Kn("desalt","\u6D77\u6C34\u6DE1\u5316\u5382",3,3,t=>{be(t,-.737,.106,.823,1.937,2,$n,$t,"flat","glass");for(let e of D){let n=e*.663;$(t,.559,0,n,.621,.344,L),$(t,.559,.344,n,.551,.014,Ft);let i=Fe(C(t,.559,.383,n),"y",e*.724);d(i,0,0,0,1.117,.044,.083,li),$(i,0,0,0,.081,.088,de),W(t,-.793,1.422,n,.056,1.422,n,.087,Ue),d(t,.061,.896,n,.092,1.112,.091,Ue)}pn(t,-.731,1.314,1.061,.797,de),hr(t,1.215,0,1.228,.716)});Kn("sorting","\u5C0F\u9547\u5206\u62E3\u4E2D\u5FC3",3,2,t=>{be(t,.588,-.312,1.428,1.04,1,st,Q,"flat","glass",0,!0,.912),d(t,-.602,.478,-.286,1.241,.951,1.036,ar);for(let e=0;e<3;e++)Ta(t,-.989+e*.395,.944,-.286,.398,1.023,.243,bt);d(t,-.299,.216,.528,1.935,.195,.307,ne);for(let e=0;e<15;e++)k(t,-1.194+e*.129,.31,.529,.055,.055,.307,bt,9,ge);for(let e=0;e<4;e++){let n=-.931+.396*e;d(t,n,.481,.541,.267,.222,.224,e%2?Di:st),d(t,n,.487,.541,.053,.229,.234,L)}Sh(t,1.19,.647,.826,Q),Re(t,1.19,.913,.661,.116,z)},sr);Kn("shadow","\u76AE\u5F71\u620F\u697C",3,2,t=>{be(t,0,-.26,2.327,.978,1,Q,ne,"east","timber",0,!0,.994),d(t,0,.582,.274,1.626,.655,.091,"#fff2c1"),d(t,0,.191,.332,2.388,.165,.649,oe);for(let e of D){d(t,e*1.044,.621,.431,.087,.951,.089,Q),B(t,.949*e,.843,.527,.094,.151,.096,z);let n=it(C(t,.339*e,.342,.341),"sway",2,.185,e);Le(n,0,0,0,.215,.298,.046,ne,.119,.042),Re(n,0,.376,0,.086,ne),W(n,0,.214,0,-e*.182,.352,0,.031,ne)}vr(t,0,1.335,-.253,1.27,.662,.363,de,"east")},fi);Kn("reef","\u73CA\u745A\u6C34\u65CF\u9986",3,3,t=>{tn(t,0,0,-.132,1.108,1.184,hn,L,14),Qt(t,0,1.159,-.132,1.185,Ft,.61);let e=Fe(C(t,0,2.145,-.153),"y",.463);$(t,0,1.85,-.153,.057,.244,L),B(e,0,0,0,.467,.221,.226,Ue),B(e,.123,-.078,0,.318,.144,.195,L);for(let n of D)B(e,-.474,.082,.095*n,.153,.06,.142,hn),xe(e,.279,.047,.163*n,.041,ne);Qe(t,0,.012,1.022,.491,.694,0,Ue),qn(t,0,.74,1.063,.88,de),bm(t,3,3)},fi);Kn("weather","\u94F6\u4E91\u6C14\u8C61\u53F0",2,2,t=>{be(t,0,-.177,1.322,1.081,1,L,$t,"flat","glass"),$(t,-.201,.689,-.246,.417,.131,Ue),B(t,-.201,1.141,-.246,.423,.436,.423,li,1),$(t,.456,.672,.181,.027,1.105,bt);let e=Fe(C(t,.456,1.739,.181),"y",2.765);ue(3,.251,(n,i,r)=>{W(e,0,0,0,n,0,i,.017,bt),B(e,n,0,i,.086,.057,.069,Q)}),le(4,.284,n=>d(t,n,.087,.737,.187,.167,.19,bt))},Ei);Kn("rescue","\u5C71\u8C37\u6551\u63F4\u7AD9",3,3,t=>{be(t,-.116,-.716,2.087,.975,2,st,Ze,"gable","timber"),Mm(t,-.114,1.442,-.191,.295,Q),$(t,0,.019,.679,.696,.064,bt),ae(t,0,.091,.679,.561,.024,L,24,ge);let e=C(t,0,.341,.701,.183);B(e,.151,0,0,.386,.195,.175,Ze),B(e,.328,.044,0,.224,.145,.173,Qn),d(e,-.309,.029,0,.752,.074,.066,Q),d(e,-.634,.092,0,.103,.286,.048,L,0,0,.294);for(let i of D)W(e,.096,-.098,0,.096,-.228,.132*i,.032,ne),d(e,.096,-.228,i*.132,.519,.035,.032,ne);$(e,0,.098,0,.028,.187,bt);let n=Fe(C(e,0,.289,0),"y",3.912);for(let i of[0,ge])d(n,0,0,0,1.114,.021,.064,ne,i);for(let i of D)De(t,i*1.202,0,.316,.793,1)},Ei);Kn("nursery","\u5E02\u6C11\u80B2\u82D7\u5703",3,3,t=>{be(t,0,-.815,2.258,.806,1,L,gt,"gable","glass");for(let e of D){let n=.708*e;d(t,n,.088,.48,.827,.169,1.468,Ut),d(t,n,.166,.48,.731,.019,1.366,oe);for(let i=0;i<4;i++)le(3,.217,(r,a)=>Jt(t,n+r,.176,-.03+i*.319,[_t,Q,Ke][a],.089));De(t,1.238*e,0,-.482,.697,2)}or(t,0,1.334,.375,11)},Ei);Kn("gullpost","\u6D77\u9E25\u90AE\u5C40",3,2,t=>{d(t,0,.48,-.14,2.48,.96,1.12,L),Le(t,0,.96,-.14,2.72,.44,1.36,Q,1.92,.48),d(t,0,.52,.46,.84,1.04,.24,ar),Ta(t,0,1.04,.45,.96,.48,.37,Q),Qe(t,0,0,.58,.46,.7,0,hn),d(t,0,.879,.6,.49,.258,.044,L);for(let n of D)d(t,n*.11,.9,.63,.27,.024,.02,Q,0,0,n*.61),er(t,n*.81,.2,.42,.49,.61,hn),St(t,n*1.24,.49,-.14,.53,.45,n*ge,hn);hr(t,-1.19,0,.74),$(t,1.13,0,.72,.14,.49,Q),Qt(t,1.13,.47,.72,.14,Q,.65),d(t,1.13,.39,.86,.17,.05,.021,ne);let e=it(C(t,0,1.68,-.12),"float",2,.07);B(e,0,0,0,.1,.085,.2,li),xe(e,0,.081,.15,.087,li),d(e,0,.075,.253,.063,.045,.096,z);for(let n of D)xe(e,n*.059,.1,.206,.013,ne),d(e,n*.217,.072,0,.36,.044,.137,li,0,0,n*.35),d(e,n*.45,.11,0,.16,.035,.11,bt,0,0,-n*.32)});var gm=[],ei=(t,e,n,i,r,a=sr)=>Zo(gm,t,e,n,i,a,r);function ps(t,e,n,i=20){for(let r=0;r<3;r++)$(t,0,e+r*.081,0,n-r*.09,.085,r===1?st:L,i)}function Qx(t,e,n,i,r,a){tn(t,e,0,n,.309,i,r,st,6),Aa(t,e,i,n,.424,.794,a,8)}function ym(t,e,n,i,r,a,s){$(t,e,n,i,r+.045,.087,z,16),k(t,e,n+a*.247,i,r*.84,r,a*.47,s,16),k(t,e,n+a*.682,i,.03,r*.852,a*.61,s,16),xe(t,e,n+a,i,.076,z)}function k9(t,e,n,i,r,a,s){ue(a,r,(o,l,f,u)=>{let h=C(t,e+o,n,i+l,f);d(h,0,0,0,r*2*An/a*.967,.131,.056,u%2?z:s),xe(h,0,-.049,.036,.046,"#fff193")})}function Th(t,e,n){for(let i of D)for(let r of D)hr(t,i*(e/2-.206),0,r*(n/2-.216),.872)}function F9(t,e,n,i,r,a,s){tn(t,e,0,n,i,r,a,L,6),Qt(t,e,r,n,i+.028,s,1.421),$(t,e,r+i*1.38,n,.023,.25,z,7)}ei("riverhall","\u70DF\u96E8\u671B\u6C5F\u697C",4,3,t=>{d(t,0,.102,-.048,3.231,.207,2.199,L);for(let e=0;e<3;e++){let n=.213+e*.847,i=2.671-e*.529,r=1.659-e*.352;be(t,0,-.075,i,r,1,Q,$t,"open","timber",n,e===0,.688),vr(t,0,n+.682,-.075,i+.192,r+.106,.433,$t,"east");for(let a of D)e>0&&pn(t,0,n+.084,-.075+a*(r/2+.118),i+.231,z),le(4,i/4,s=>B(t,s,n+.531,-.075+a*(r/2+.13),.064,.102,.064,Ze))}Bn(t,0,0,1.371,1.087,4);for(let e of D)De(t,e*1.583,.01,.846,.834,3),hr(t,1.122*e,.207,.957,.772)},Ei);ei("drumgate","\u6731\u96C0\u9F13\u697C\u95E8",4,2,t=>{for(let e of D){d(t,e*1.117,.503,0,1.163,1.001,1.058,bt),d(t,e*1.117,.083,0,1.224,.163,1.129,st);for(let n=0;n<3;n++)d(t,e*1.117,.284+n*.213,.536,1.138,.019,.031,ne);er(t,e*1.126,.213,.54,.378,.576,st,oe),Ci(t,e*1.493,1.381,0)}for(let e=0;e<13;e++){let n=An*(e+.5)/13;d(t,.603*It(n),.445+.603*vt(n),0,.234,.16,1.138,L,0,0,n)}d(t,0,1.089,0,3.527,.181,1.263,ar);for(let e of D)pn(t,0,1.18,.592*e,3.459,L);be(t,0,0,2.08,.784,1,Q,de,"east","timber",1.182,!1),Re(t,0,1.487,.426,.187,z),Re(t,0,1.487,.452,.143,Q),vr(t,0,2.116,0,1.567,.617,.392,$t,"east")});ei("lotus","\u91D1\u83B2\u6D6E\u5C60",3,3,t=>{$(t,0,0,0,1.402,.094,Ft,32),ps(t,.091,1.151,12),tn(t,0,.331,0,.707,.591,L,z,10);for(let e=0;e<3;e++)ue(12,.681-e*.103,(n,i,r,a)=>{let s=C(t,n,.848+e*.216,i,r),o=C(s,0,0,.112,0,.876-e*.258);B(o,0,.269,0,.215,.371,.146,e===0?_t:e===1?wi:L),k(o,0,.583,0,.009,.118,.214,e===0?_t:e===1?wi:L,7)},e*An/12);for(let e=0;e<7;e++)k(t,0,1.617+e*.144,0,.377-.059*e,.49-.061*e,.146,z,14);Aa(t,0,2.654,0,.128,.571,z)},fi);ei("palms","\u5B54\u96C0\u84DD\u5BAB\u6BBF",4,3,t=>{be(t,0,-.366,2.579,1.384,2,L,de,"flat","arch"),Qt(t,0,1.324,-.338,.827,hn,1.151),Aa(t,0,2.291,-.338,.09,.387,z);for(let e of D)for(let n of D)F9(t,1.444*e,.862*n,.298,n===-1?1.821:1.311,L,de);er(t,0,.093,.367,.922,1.213,z,$t),Qe(t,0,0,.409,.468,.687,0,Ut),d(t,0,.044,.938,.84,.082,.927,L),d(t,0,.086,.938,.636,.019,.898,"#25b9d4"),le(4,.564,e=>De(t,e*1.093,0,.696,.448,2))});ei("copperhall","\u7425\u73C0\u5927\u793C\u5802",4,3,t=>{be(t,0,-.453,3.21,1.473,2,ar,de,"mansard","arch"),tn(t,0,1.473,-.457,.684,.684,st,L,10),Qt(t,0,2.161,-.457,.728,de),Aa(t,0,2.91,-.457,.08,.372,z),Bn(t,0,0,1.351,2.236,6),le(6,.342,e=>{$(t,e,.259,.761,.073,1.094,L);for(let n of[.261,1.248])$(t,e,n,.761,.107,.104,st)}),d(t,0,1.4,.523,2.121,.151,.908,L),Ta(t,0,1.459,.49,2.222,.804,.556,de,st);for(let e of D)hr(t,e*1.466,0,.916)},fi);ei("aqua","\u53E4\u57CE\u5F15\u6C34\u6865",4,2,t=>{d(t,0,.029,0,3.9,.059,.747,Ft);for(let e=0;e<2;e++){let n=e===0?4:8,i=1.763/n,r=e?1.083:0,a=e?.436:.597;le(n+1,i*2,s=>{d(t,s,r+a/2,0,.131,a+.061,.493,st),d(t,s,r+a,0,.186,.08,.568,L),d(t,s,r+.069,0,.201,.142,.582,ar)}),le(n,i*2,s=>{for(let o=0;o<9;o++){let l=An*(o+.5)/9;d(t,s+i*It(l),r+a+i*vt(l),0,.104,i*.396,.5,o%2?wi:st,0,0,l)}}),d(t,0,r+a+i,0,3.814,.133,.584,L)}for(let e of D)d(t,0,1.875,e*.257,3.809,.113,.056,ar);d(t,0,1.831,0,3.77,.061,.413,Ft);for(let e of D)for(let n of D)Tt(t,1.498*e,0,.719*n,.208)},Ei);ei("chairs","\u98DE\u6905\u82B1\u51A0\u5854",3,3,t=>{ps(t,0,1.307),$(t,0,.229,0,.247,1.994,Ze);for(let n=0;n<7;n++)$(t,0,.347+n*.23,0,.259,.082,L);let e=Fe(C(t,0,2.006,0),"y",.91);$(e,0,0,0,1.083,.143,_t,24),ym(e,0,.129,0,1.098,.684,Q),k9(e,0,.011,0,1.082,24,hn),ue(10,.854,(n,i,r,a)=>{let s=C(e,n,0,i,r);for(let o of D)W(s,o*.106,0,0,o*.106,-.931,.318,.018,bt);d(s,0,-.946,.335,.298,.079,.25,a%2?Ue:z),d(s,-.126,-.839,.335,.055,.21,.25,a%2?Ue:z)}),wn(e,0,1.043,0,.223)},fi);ei("galleon","\u6447\u6446\u63A2\u9669\u8239",4,3,t=>{d(t,0,.043,0,3.719,.086,2.327,Ft);for(let n of D){for(let i of D)W(t,i*1.106,.09,.671*n,0,1.932,.671*n,.114,hn);d(t,0,.147,n*.672,2.663,.18,.361,L),Re(t,0,1.929,n*.724,.185,z,.176),Re(t,0,1.929,n*.59,.091,ne,.235)}k(t,0,1.929,0,.066,.066,1.45,oe,12,ge);let e=it(C(t,0,1.933,0),"sway",1.476,.709);for(let n of D)for(let i of D)W(e,i*.998,-1.141,.342*n,0,0,.342*n,.041,Ut);Le(e,0,-1.575,0,1.736,.425,.489,Ut,2.43,.77),d(e,0,-1.139,0,2.481,.083,.81,z),le(6,.353,n=>{d(e,n,-1.009,0,.075,.216,.726,Q),Re(e,n,-1.279,.364,.068,L)}),Ci(e,1.009,-1.103,0,Ze),Th(t,4,3)},Oa);ei("cups","\u8336\u676F\u65CB\u821E\u573A",3,3,t=>{ps(t,0,1.379,24);let e=Fe(C(t,0,.251,0),"y",.704);$(e,0,0,0,1.201,.089,$n,24),tn(e,0,.078,0,.237,.863,_t,L,5),Aa(e,0,.94,0,.468,.563,Q),ue(6,.795,(n,i,r,a)=>{let s=Fe(C(e,n,.079,i,r),"y",-1.53);$(s,0,0,0,.317,.066,L),k(s,0,.179,0,.293,.193,.261,[Ue,Q,de][a%3],14),ae(s,.28,.196,0,.093,.032,z),$(s,0,.301,0,.288,.039,L),$(s,0,.335,0,.253,.012,Ut)})},Ei);ei("circus","\u661F\u7CD6\u9A6C\u620F\u56E2",3,3,t=>{$(t,0,0,0,1.157,.926,Q,24),ue(24,1.145,(e,n,i,r)=>{d(t,e,.458,n,.293,.89,.061,r%2?L:Q,i),xe(t,e,.819,n,.048,z)});for(let e=0;e<2;e++){let n=1.327-e*.506;k(t,0,1.104+e*.383,0,n-.589,n,.496,e?Ze:Q,24),ue(12,n,(i,r,a)=>W(t,i,.873+e*.382,r,i*(1-.589/n),1.364+e*.382,r*(1-.589/n),.043,L))}$(t,0,1.732,0,.251,.098,Ke),Aa(t,0,1.831,0,.314,.342,hn),Ci(t,0,2.261,0),er(t,0,.019,1.193,.746,.852,z,ne),qn(t,0,.839,1.184,.885,hn,.221);for(let e of D)wn(t,.758*e,.608,.929,.186,z)});ei("drop","\u4E91\u68AF\u89C2\u5149\u5854",3,3,t=>{ps(t,0,1.251),tn(t,0,.224,0,.823,.687,L,Ue,9);for(let n of D)for(let i of D)d(t,n*.305,2.403,i*.305,.124,3.203,.121,i===1?Q:Ue);for(let n=0;n<6;n++)for(let i of D)W(t,-.305,1+n*.486,i*.305,.305,1.468+n*.486,i*.305,.046,bt),W(t,i*.305,1+n*.486,.305,i*.305,1.465+n*.486,-.305,.046,z);let e=it(C(t,0,2.369,0),"float",1.107,1.123);$(e,0,0,0,.752,.127,z),ue(12,.595,(n,i,r)=>d(e,n,.259,i,.231,.225,.222,Ze,r)),pn(e,0,.139,.703,.427,L),ym(t,0,3.937,0,.709,.697,Ue),Ci(t,0,4.731,0)},fi);ei("airship","\u4E91\u9CB8\u98DE\u8247\u6E2F",4,3,t=>{be(t,0,-.467,2.694,1.123,2,L,Ue,"flat","glass"),d(t,0,1.369,-.183,3.341,.121,1.666,bt),le(10,.302,n=>d(t,n,1.448,.503,.164,.031,.078,Ke));for(let n of D)d(t,1.427*n,.686,-.071,.149,1.376,.692,ne),pn(t,n*1.377,1.443,-.181,.981,L,ge);let e=it(C(t,-.047,2.673,0),"float",.926,.147);B(e,0,0,0,1.633,.612,.615,Ke,1),B(e,0,-.176,0,1.501,.489,.561,Ze,1);for(let n=-2;n<=2;n++)ae(e,n*.455,0,0,.606*Math.sqrt(1-(n*.455/1.615)**2),.026,L,28,0,ge);d(e,-1.266,.244,0,.501,.758,.103,Q,0,0,.331),d(e,-1.268,.024,0,.547,.064,1.322,Q),d(e,0,-.716,0,.769,.273,.396,Ut);for(let n of D)le(4,.174,i=>St(e,i,-.674,.201*n,.135,.119,n>0?0:An,L,Qn,!1));for(let n of D){k(e,-.309,-.498,n*.491,.122,.122,.317,ne,10,0,ge);let i=Fe(C(e,-.482,-.496,.491*n),"x",5.41);d(i,0,0,0,.048,.507,.076,Di)}Bn(t,0,0,.531,1.028,4),Th(t,4,3)},ra);ei("orbit","\u661F\u8F68\u822A\u5929\u9986",3,3,t=>{ps(t,0,1.282),tn(t,0,.23,0,.987,.871,L,ne,12),k(t,0,1.352,0,.367,1.052,.567,Ue,20),$(t,0,1.611,0,.41,.163,z);let e=it(C(t,0,1.886,0),"float",1.9,.106);$(e,0,.21,0,.386,1.154,L,16),ym(e,0,1.357,0,.393,.742,Q);for(let i of D)Re(e,0,.964,i*.367,.196,hn,.066),ae(e,0,.964,i*.404,.188,.036,z),d(e,.376*i,.337,0,.296,.698,.098,Ze,0,0,i*.411);$(e,0,.041,0,.237,.229,ne);let n=Fe(C(t,0,2.223,0,0,0,.164),"y",.82);ae(n,0,0,0,1.023,.023,Ve,36,ge);for(let i of D)xe(n,1.023*i,0,0,i>0?.183:.127,i>0?_t:Ft)},fi);ei("atlas","\u7ECF\u7EAC\u5730\u7403\u9986",3,3,t=>{ps(t,0,1.33),tn(t,0,.242,0,1.037,.751,st,bt,12),k(t,0,1.183,0,.498,1.141,.409,$t,24);let e=C(t,0,2.337,0,0,0,-.344);ae(e,0,0,0,1.07,.058,z,32),d(e,0,0,0,.074,2.321,.068,z);let n=Fe(C(e),"y",.403);B(n,0,0,0,.899,.899,.899,hn,2);for(let i of[-2,-1,0,1,2])ae(n,0,i*.292,0,Math.sqrt(.812-(i*.292)**2),.014,Ve,32,ge);for(let i=0;i<5;i++)ae(n,0,0,0,.902,.013,Ve,32,0,i*An/5);for(let[i,r,a]of[[0,.18,.25],[.17,-.19,.224],[.44,.396,.34],[.913,.25,.264],[1.161,-.602,.171],[3,.288,.344],[3.176,-.284,.237],[4.292,.355,.301],[4.525,-.035,.29]]){let s=C(n,0,0,0,i,r);B(s,0,0,.877,a,a*1.13,.093,gt)}});ei("pearl","\u73CD\u73E0\u65CB\u8F6C\u9910\u5385",3,3,t=>{ps(t,0,1.251);for(let n of D)for(let i of D)W(t,.812*n,.299,.812*i,.21*n,2.576,.21*i,.141,L);k(t,0,1.608,0,.253,.451,2.916,bt,12);for(let n of[.687,2.317])$(t,0,n,0,.49,.173,Q);let e=Fe(C(t,0,2.696,0),"y",.349);k(e,0,.214,0,1.132,.426,.518,de,24),$(e,0,.417,0,1.172,.126,st),$(e,0,.542,0,1.03,.49,Qn,24),ue(24,1.033,(n,i,r,a)=>d(e,n,.788,i,.047,.487,.05,a%4?L:z,r)),$(e,0,1.005,0,1.17,.091,Ze),Qt(e,0,1.087,0,.967,L,.386),$(t,0,4.187,0,.054,.593,Q),xe(t,0,4.811,0,.094,Ve),Th(t,3,3)},ra);ei("crown","\u91D1\u7A57\u5927\u53A6",3,3,t=>{for(let e=0;e<5;e++){let n=2.142-e*.309,i=1.122,r=.976*e;d(t,0,r+.519,0,n,i,n*.779,ne);for(let a=0;a<4;a++){let s=C(t,0,r,0,a*ge),o=a%2?n*.779:n,l=a%2?n/2:n*.39;d(s,0,.534,l,o-.084,.863,.024,Qn),le(8,(o-.091)/7,(f,u)=>d(s,f,.556,l+.024,.034,1.126,.037,u%3===0?z:st));for(let f of[.321,.679])d(s,0,f,l+.014,o,.039,.023,bt)}d(t,0,r+1.079,0,n+.039,.095,n*.785,z)}Le(t,0,5.011,0,.902,.694,.749,Di,.271,.232),$(t,0,5.703,0,.042,.462,z),xe(t,0,6.181,0,.074,"#fff193"),Qe(t,0,.037,.892,.513,.747,0,z),qn(t,0,.788,.886,.904,$t),Th(t,3,3)},ra);ei("halo","\u65E5\u6677\u4E4B\u73AF",3,2,t=>{d(t,0,.127,0,2.641,.246,1.321,L),d(t,0,.289,0,2.431,.127,1.078,hn);for(let n=0;n<24;n++){let i=n*An/12,r=C(t,0,1.475,0,0,0,-i);d(r,0,1.072,0,.245,.41,.687,Qn);for(let a of D)d(r,0,1.074,.367*a,.236,.311,.059,n%4?de:z);d(r,0,1.285,0,.344,.054,.838,L),d(r,0,.862,0,.224,.045,.791,L)}let e=Fe(C(t,0,1.475,0),"z",-.238);ae(e,0,0,0,.734,.026,z,32),wn(e,0,.709,0,.163,Ke),wn(e,0,-.709,0,.095,L),Bn(t,0,.002,.931,1.139,4)},fi);ei("sails","\u4E09\u6845\u5E06\u8239\u697C",4,3,t=>{for(let e=0;e<3;e++){let n=(e-1)*1.079,i=[2.353,3.613,1.814][e],r=[6,9,5][e],a=C(t,n,0,-.106+e*.078);d(a,-.421,i*.559,-.162,.121,i*1.119,.659,L);for(let s=0;s<r;s++){let o=.979-.766*(s/r)**2,l=1.396-.879*(s/r);d(a,o/2-.431,(s+.5)*i/r,0,o,i/r,l,e%2?hn:Qn),d(a,o/2-.431,(s+1)*i/r,0,o+.056,.063,l+.075,L),d(a,o-.469,(s+.5)*i/r,0,.066,i/r,l+.087,Ve)}Ci(a,-.429,i*1.115,-.222)}d(t,0,.123,.863,3.606,.231,.482,st),pn(t,0,.232,1.087,3.476,L);for(let e of D)Ns(t,e*1.181,.233,.839,.29,Q)},"#50c7d7");ei("glacier","\u6781\u5149\u51B0\u5BAB",4,3,t=>{ps(t,0,1.229,8),be(t,0,-.227,1.498,1.273,2,"#b4ebff",Ue,"gable","arch",.245);for(let e of D)Qx(t,1.26*e,-.386,1.854,$n,Ue),Qx(t,.939*e,.761,1.084,"#baeaff",de);tn(t,0,1.837,-.491,.41,.763,L,hn,8),Aa(t,0,2.544,-.491,.597,1.211,Ft,8);for(let e of[-2,-1,0,1,2]){let n=C(t,e*.346,1.43,.604,0,0,-e*.296);k(n,0,.191,0,0,.102,.526,Ve,6)}Bn(t,0,0,1.314,.819,5),De(t,1.639,0,.676,.832,1),De(t,-1.639,0,.831,.712,1)},"#dbe9ed");ei("organ","\u6D41\u5149\u7BA1\u98CE\u7434\u5385",4,2,t=>{be(t,0,-.083,3.332,1.116,1,oe,Q,"flat","arch"),le(17,.182,(e,n)=>{let i=1.078+.548*It(n*.778)+.399*It(n*.191);$(t,e,.694,-.104,.082,i,z,9),$(t,e,i+.667,-.104,.089,.089,st,9),$(t,e,i+.756,-.104,.069,.012,ne,9),d(t,e,.856,-.02,.079,.108,.022,Ut);let r=it(C(t,e,.726,.591),"hop",2,.081,n*.649);d(r,0,0,0,.174,.064,.488,L),n%7!==2&&n%7!==6&&n!==16&&d(r,.091,.088,-.106,.073,.091,.229,ne)});for(let e of D)hr(t,1.744*e,0,.689)},fi);ei("book","\u7FFB\u9875\u6545\u4E8B\u9986",3,3,t=>{be(t,0,-.117,2.354,1.554,2,st,Q,"flat","arch");for(let e of D){let n=C(t,0,1.364,-.147,0,0,.294*e);d(n,e*.694,0,0,1.389,.124,1.965,Q),d(n,e*.675,.144,0,1.324,.192,1.828,L),le(7,.186,i=>d(n,e*.67,.249,i,.893,.016,.027,Di)),De(t,1.17*e,0,1.051,.751,2)}for(let e=0;e<3;e++){let n=it(C(t,(e-1)*.497,2.029+.239*(e%2),-.27),"float",1.841,.118,e*1.371);wn(n,0,0,0,.144,e===1?Ze:z)}qn(t,0,.662,.706,.837,Q),or(t,0,1.404,.787,5)});ei("canal","\u62F1\u6865\u5546\u8857",4,2,t=>{d(t,0,.027,0,3.902,.047,1.871,"#36b9d2");for(let e of D)d(t,e*1.394,.297,0,.983,.573,1.776,st),Bn(t,e*1.446,.579,.914,.644,5);for(let e=0;e<19;e++){let n=An*(e+.5)/19;d(t,.968*It(n),.064+.959*vt(n),0,.183,.216,1.348,L,0,0,n)}le(5,.69,(e,n)=>{let i=[.804,1.016,1.118,1.016,.804][n];d(t,e,i*.5+.261,0,.699,i-.488,.886,ar),be(t,e,-.113,.646,.863,1,[st,wi,$n,_t,Ke][n],n%2?$t:Ze,"gable","plain",i,!0,.573),d(t,e,i,.523,.69,.067,.427,Ut),pn(t,e,i+.04,.722,.671,L)})},Oa);ei("bridge","\u8D64\u971E\u60AC\u7D22\u6865",4,2,t=>{d(t,0,.031,0,3.889,.064,1.857,Ft),d(t,0,.474,0,3.882,.131,.803,bt);for(let e of D){for(let i of D)d(t,e*1.067,.937,.447*i,.137,1.833,.129,Q),d(t,e*1.067,.201,.447*i,.262,.397,.264,L),d(t,1.067*e,1.862,.447*i,.161,.119,.146,z);for(let i of[1.323,1.728])d(t,1.067*e,i,0,.129,.118,.848,Q);let n;le(27,.142,i=>{let r=Math.abs(i)<1.088?.829+.862*i*i:1.855-1.512*(Math.abs(i)-1.066);n&&W(t,n[0],n[1],.442*e,i,r,.442*e,.036,Q),d(t,i,(r+.541)/2,.445*e,.016,r-.54,.017,L),n=[i,r]})}le(13,.282,e=>d(t,e,.547,0,.167,.015,.024,Ke))},sr);ei("luna","\u6708\u5154\u8BB8\u613F\u53F0",3,3,t=>{ps(t,0,1.261),tn(t,0,.245,0,.965,.523,Hr,L,10),k(t,0,.862,0,1.104,.884,.224,Fn,20);let e=C(t,0,1.851,-.194,0,0,-.461);for(let i=0;i<17;i++){let r=(i-8)*.245,a=.053+.194*It((i-8)*.191);xe(e,.912*vt(r),-.912*It(r),0,a,z)}let n=it(C(t,.127,.98,.238),"hop",1.728,.194);B(n,0,.246,0,.241,.327,.201,L),xe(n,0,.615,0,.293,L);for(let i of D)B(n,i*.135,.986,0,.094,.281,.097,L).rotation.z=-.19*i,B(n,i*.135,.986,.075,.045,.206,.043,_t).rotation.z=-.19*i,xe(n,i*.103,.625,.247,.029,ne),B(n,i*.126,.069,.106,.103,.065,.132,L);xe(n,0,.568,.267,.031,_t),ue(10,.963,(i,r,a,s)=>xe(t,i,.997,r,.085,s%2?Ve:"#fff193"))},fi);ei("lotuslight","\u66D9\u5149\u6C34\u6676\u6BBF",3,3,t=>{ps(t,0,1.336,8),tn(t,0,.231,0,.874,.874,bt,z,12),ue(8,1.003,(n,i,r,a)=>{let s=C(t,n,.245,i,r);k(s,0,.695,0,.144,.226,1.379,$n,6),k(s,0,1.937,0,.006,.264,.726,a%2?Ft:Ue,6),$(s,0,1.381,0,.195,.196,z,6)},An/8);let e=Fe(C(t,0,1.136,0),"y",.617);k(e,0,.513,0,.704,.303,1.013,hn,8),k(e,0,1.357,0,.026,.711,.7,Ft,8),ue(8,.693,(n,i)=>W(e,n,1.008,i,0,1.712,0,.034,z)),ae(e,0,.988,0,.741,.032,Ve,24,ge),wn(e,0,1.893,0,.192,z)},ra);ei("tidalorrery","\u6F6E\u6C50\u661F\u4EEA",3,3,t=>{ps(t,0,1.28,32),tn(t,0,.24,0,.84,.51,hn,z,12),$(t,0,.75,0,.97,.092,ne,32),ue(12,.87,(n,i)=>xe(t,n,.852,i,.044,Ve)),k(t,0,.99,0,.1,.37,.32,z),ae(t,0,1.97,0,.875,.046,z,48),xe(t,0,1.97,0,.34,Ft),ae(t,0,1.97,0,.345,.016,L,32,ge);let e=Fe(C(t,0,1.97,0),"y",.57);for(let n of D){let i=C(e,0,0,0,0,ge+n*.52);ae(i,0,0,0,.68,.022,n>0?z:$n,40),xe(i,n*.68,0,0,.116,n>0?Ze:Ke)}wn(t,0,2.99,0,.17,Ke);for(let n of D)hr(t,n*1.12,0,1.08,.72)},ra);function qx(t,e){let{axis:n,speed:i,kind:r,amount:a,phase:s}=t.userData.spin,o=e*i+(s||0);r==="sway"?t.rotation.z=a*Math.sin(o):r==="sweep"?t.rotation.y=a*Math.sin(o):r==="float"?t.position.y=a*Math.sin(o):r==="hop"?t.position.y=a*Math.pow(Math.max(0,Math.sin(o)),3):r==="peek"?t.position.y=a*Math.min(1,Math.max(0,Math.sin(o)*3-1.5)):t.rotation[n]=o}var B9=[["\u6696\u9633\u5C0F\u5C4B"],["\u84DD\u8393\u5C0F\u7B51"],["\u98CE\u94C3\u6728\u5C4B"],["\u8584\u8377\u6D0B\u623F"],["\u6A31\u6843\u82B1\u820D"],["\u7267\u573A\u519C\u820D"],["\u8D1D\u58F3\u767D\u5C4B"],["\u6797\u95F4\u5C0F\u5C4B"],["\u9E45\u9EC4\u522B\u5885"],["\u7EA2\u7816\u6392\u5C4B"],["\u8FD0\u6CB3\u7A84\u697C"],["\u5976\u6CB9\u516C\u5BD3"],["\u67E0\u6AAC\u5EAD\u9662",3],["\u53CC\u751F\u5C0F\u9662",3],["\u73AB\u7470\u5E84\u56ED",3,3],["\u5C71\u9E93\u6728\u5C4B",3],["\u6A58\u5B50\u5927\u5B85",3],["\u5782\u85E4\u522B\u5885",3,3],["\u674F\u82B1\u4EBA\u5BB6",3],["\u98CE\u7434\u516C\u5BD3",3],["\u5915\u9633\u516C\u9986"],["\u6708\u5149\u9732\u53F0"],["\u6E14\u4EBA\u5C0F\u820D"],["\u661F\u5149\u9601\u697C"],["\u68EE\u6797\u73BB\u7483\u5C4B"],["\u7AE5\u8BDD\u8611\u83C7\u5C4B"],["\u6E56\u7554\u6728\u5C4B"],["\u9633\u5149\u53E0\u5885",3],["\u96FE\u84DD\u516C\u5BD3"],["\u73CA\u745A\u516C\u5BD3",3],["\u7A7A\u4E2D\u82B1\u56ED",3,3],["\u661F\u6D77\u534E\u5EAD",3,3]],je="#fff5da",jt="#fffdf1",la="#f2d29c",Gn="#b66a43",ci="#794439",Sr="#32648a",il="#76cae8",ms="#ea5530",lr="#c33037",cc="#fe8136",vm="#ffbf43",Or="#4074ba",Ti="#3b5478",tr="#238f92",rl="#ffcf66",xs="#f78584",dc="#84dbc2",kd="#386657",H9="#9eca53",nf=Math.PI/2,za=.57,Ai=[-1,1],Be=t=>.06+za*t,Zx=B9.map(([t,e=2,n=2],i)=>({id:"h"+String(i+1).padStart(2,"0"),name:t,w:e,d:n,build:r=>N9(r,i+1,e,n)}));function N9(t,e,n,i){let r=(...c)=>d(t,...c),a=(...c)=>k(t,...c),s=(...c)=>St(t,...c),o=(...c)=>Jt(t,...c),l=(...c)=>Tt(t,...c),f=(...c)=>B(t,...c),u=(...c)=>W(t,...c),h=(...c)=>Le(t,...c),p=(...c)=>mt(t,...c),m=n/2,_=i/2;function M(c,g,S,y,I){let O=De(t,c,g,S,y,I),X=I===1?.302:I===2?.183:.503,Z=Math.min(y,(m-Math.abs(c)-.005)/X,(_-Math.abs(S)-.005)/X);O.scale.set(Z,y,Z)}function b(c=0,g=!0,S=!0){let y=.32;for(let I=_-.09;I>y;I-=.19)p(c,I,.36,.168,"#f6e5bc",.025);for(let I of Ai){let O=Math.abs(I*(m-.08)-c)-.23;if(O<.14)continue;let X=c+I*(.23+O/2);if(g){r(X,.145,_-.066,O,.05,.038,je);let Z=Math.ceil(O/.132);for(let J=0;J<=Z;J++)r(X-O/2+J*O/Z,.116,_-.06,.069,J===0||J===Z?.29:.222,.056,jt)}l(X,0,_-.23,.125,I>0?"#63b74b":"#74c932"),o(Math.min(X+.08,m-.125),.072,_-.202,e%2?xs:vm,.082),O>.48&&(o(X-.13,.03,_-.225,I>0?lr:je,.084),l(X+I*(O/2-.09),0,_-.225,.128))}S&&M(-m+(e%3===1?.163:.252),0,_-.362,.77,e%3===1?2:e%3===0?1:3)}function x(c,g,S,y,I,O,X,Z=!1,J=je,me=je){let Ee=C(t,c,g,S,Z?0:nf);Z||([y,I]=[I,y]);let we=y*.5+.085,ye=I*.5+.073,Kt=Math.hypot(we,O);un(Ee,0,-.003,0,we*2,O,I+.002,J);for(let ce of Ai){d(Ee,ce*we/2,O/2+.018,0,Kt+.014,.06,ye*2,X,0,0,-ce*Math.atan2(O,we)),d(Ee,ce*we,-.019,0,.047,.044,2*ye,me);for(let Te=1;Te<Math.ceil(Kt/.195);Te++){let ze=Te/Math.ceil(Kt/.195);d(Ee,ce*we*ze,O*(1-ze)+.055,0,.028,.021,ye*2,X)}for(let Te of Ai)W(Ee,0,O,Te*ye,ce*we,-.012,Te*ye,.056,me,.046)}d(Ee,0,O+.05,0,.083,.064,ye*2+.04,X)}function v(c,g,S,y="#c6583a",I=.56){r(c,g,S,.167,I,.163,y),r(c,g+I/2-.03,S,.227,.08,.227,je),r(c,g+I/2+.025,S,.187,.04,.187,y),r(c,g+I/2+.046,S,.102,.01,.105,ci)}function E(c,g,S,y=.34,I=lr){r(c,g,S,y,.085,.101,Gn),r(c,g+.056,S,y+.011,.064,.113,H9);for(let O=-1;O<=1;O++)f(c+O*y/3,g+.094,S+.026,.051,.043,.045,O===0?jt:I)}function A(c,g,S,y,I,O=je){r(c,g+.143,S,y,.29,.314,O),s(c,g+.166,S+.157,y*.66,.223,0,jt,Sr,!1),x(c,g+.287,S,y,.314,.168,I,!0,O)}function F(c,g,S,y,I,O=je,X=Ti){r(c,g,S+I/2,y,.059,I,O),r(c,g+.207,S+I,y,.037,.039,X);for(let Z=0;Z<=Math.floor(y/.107);Z++)r(c-y/2+y*Z/Math.floor(y/.107),g+.11,S+I,.023,.193,.023,X);for(let Z of Ai)r(c+Z*y/2,g+.207,S+I/2,.029,.034,I,X)}function R(c,g,S,y,I,O,X=1,Z=3,J=.06,me=jt,Ee=null){let we=J+I*za,ye=g+y/2,Kt=S/Z,ce=Math.min(.292,Kt*.606);r(c,J+I*za/2,g,S,I*za,y,O),r(c,J-.017,g,S+.042,.085,y+.043,"#d6b492"),r(c,we-.033,g,S+.055,.068,y+.037,me);for(let Te=0;Te<I;Te++){let ze=J+za*Te,Pe=ze+.28;Te&&r(c,ze,g,S+.032,.039,y+.03,me);for(let At=0;At<Z;At++){let et=c+(At-(Z-1)/2)*Kt;if(!Te&&At===X)Qe(t,et,ze,ye,Math.min(Kt*.81,.331),.461,0,Ee||Gn,me),r(et,ze-.016,ye+.068,.374,.052,.176,la);else if(s(et,Pe,ye,ce,.326,0,me,Sr,I<=3),Ee&&Kt>.44)for(let Ln of Ai)r(et+Ln*(ce/2+.031),Pe,ye+.018,.061,.315,.029,Ee);At%2===0&&r(et,Pe,g-y/2,ce*.84,.29,.028,Sr)}let ct=Math.max(1,Math.round(y/.566));for(let At=0;At<ct;At++){let et=g+y*((At+.5)/ct-.5);s(c+S/2,Pe,et,.261,.294,nf,me,Sr,!1),r(c-S/2,Pe,et,.021,.285,.225,Sr)}}return we}function U(c,g,S,y,I,O,X=je){r(c,y,g+I/2,S,.056,I,X),Le(t,c,y+.023,g+I/2,S+.069,.145,I+.074,O,S*.73,.042);for(let Z of Ai)r(c+Z*(S/2-.063),y/2,g+I-.068,.065,y,.069,X),r(c+Z*(S/2-.063),.09,g+I-.068,.097,.176,.098,la)}function V(c,g,S,y,I,O,X,Z=.54,J=8){a(c,S+I/2,g,y,y,I,O,J,0,0,Math.PI/J),a(c,S+I-.037,g,y+.033,y+.025,.085,je,J),a(c,S+I+Z/2,g,.018,y+.084,Z,X,J),f(c,S+I+Z+.016,g,.047,.055,.047,vm);for(let me=0;me<Math.floor(I/za+.12);me++){let Ee=S+I-za*me-.31;for(let we of[0,Math.PI*2/J,-Math.PI*2/J])s(c+Math.sin(we)*y*.925,Ee,g+Math.cos(we)*y*.925,.169,.298,we,je,Sr,!1)}}function T(c,g,S,y,I,O,X=.41){r(c,S,g,y+.13,.07,I+.14,je),h(c,S+.035,g,y+.173,X,I+.184,O,Math.max(.045,y-I),Math.max(.065,I-y)),r(c,S+X+.046,g,Math.max(.073,y-I),.05,Math.max(.07,I-y),O)}switch(e){case 1:{let c=R(0,-.145,1.45,1.124,1,rl,1,3,.06,je,tr);x(0,c,-.145,1.45,1.124,.488,cc),A(0,c+.024,.237,.43,ms,rl);for(let g of Ai)E(g*.484,.18,.475,.293);v(-.502,c+.368,-.273),b();break}case 2:{let c=R(-.05,-.14,1.26,1.07,2,je,0,2,.06,jt,Or);x(-.05,c,-.14,1.26,1.07,.62,Or,!0,je,Or),V(.373,.317,0,.283,1.219,jt,Ti,.367),a(-.05,c+.197,.405,.117,.117,.045,Sr,12,nf),ae(t,-.05,c+.197,.436,.105,.022,jt,16),v(-.51,c+.28,-.442,Ti),U(-.36,.39,.53,.539,.226,Or),b(-.365);break}case 3:{r(0,.065,-.05,1.53,.12,1.45,Gn),x(0,.112,-.14,1.425,1.2,1.495,Ti,!0,Gn,la);for(let c=0;c<8;c++)r(0,.177+c*.145,.464,1.454-c*.159,.031,.025,ci);Qe(t,0,.125,.469,.332,.545,0,lr),s(0,1.006,.467,.302,.349,0,je,il);for(let c of Ai)s(.373*c,.409,.471,.19,.34,0,je,Sr,!1);v(.462,.986,-.34,"#b88962",.86),b(0,!1,!1),M(-.782,0,.477,.99,1),M(.812,0,-.62,.791,1);break}case 4:{let c=R(0,-.165,1.471,1.105,2,dc,1,3,.06,jt,tr);T(0,-.165,c,1.471,1.105,ms,.478),U(0,.379,1.559,.578,.286,ms);for(let g of Ai)r(g*.741,.625,.393,.078,1.21,.086,jt),E(g*.493,.751,.451,.314,xs);v(.421,c+.27,-.39),b(0,!1);break}case 5:{R(0,-.148,1.468,1.121,1,xs,2,3,.06,je,lr),x(0,Be(1),-.148,1.468,1.121,.496,lr),R(-.242,.283,.683,.472,1,"#ffb0a4",-1,1),x(-.242,Be(1),.283,.683,.472,.457,ms,!0,xs),a(-.242,.816,.532,.086,.086,.057,Sr,12,nf),E(-.242,.176,.565,.425),v(.474,.998,-.317);for(let c=0;c<5;c++)l(-.675,c*.137,.432,.121),o(-.655,c*.137+.063,.52,c%2?lr:jt,.067);b(.493,!1);break}case 6:{R(-.229,-.13,.971,1.182,2,je,1,2,.06,jt,kd),x(-.229,Be(2),-.13,.971,1.182,.473,tr,!0,je,kd),R(.507,-.229,.582,.954,1,la,-1,1),x(.507,Be(1),-.229,.582,.954,.294,kd,!0),v(-.514,Be(2)+.299,-.377,Gn),U(-.229,.459,1.023,.575,.257,tr);for(let c of Ai)r(-.229+c*.471,.63,.462,.066,1.148,.055,Gn);b(0,!1,!1),M(.747,0,.492,.85,3);break}case 7:{R(-.185,-.146,1.067,1.125,1,jt,0,2,.06,je,Or),R(-.244,-.281,.877,.721,1,jt,-1,2,Be(1),je,Or),F(-.22,Be(1),.09,1.025,.344,jt,Or),V(.393,-.187,.037,.388,1.339,jt,Or,.102,12),f(.393,1.469,-.187,.411,.395,.416,Or,1),a(.393,1.42,-.187,.428,.435,.091,jt,16),f(.393,1.89,-.187,.045,.055,.045,je),U(-.451,.411,.511,.531,.232,Or),b(-.451,!1),M(.746,0,.391,.879,2);break}case 8:{R(0,-.143,1.328,1.101,1,la,1,3,.06,je,kd),x(0,Be(1),-.143,1.328,1.101,.702,kd,!0,je,ci);for(let c of Ai){for(let g=0;g<2;g++)r(c*(.224+g*.426),.355,.413,.052,.583,.054,ci);u(c*.224,.655,.416,c*.439,.903,.416,.051,ci),r(c*.656,.339,-.138,.056,.612,.068,ci)}r(0,.616,.421,1.391,.083,.061,ci),r(0,.967,.412,.046,.697,.04,ci),s(0,.897,.436,.306,.351,0,ci,il),v(.461,1.075,-.301,Gn,.773),b(0,!0,!1),M(-.772,0,.348,.975,1),M(.773,0,-.559,1.116,1);break}case 9:{R(-.12,-.192,1.198,1.056,2,rl,1,2,.06,je,ms),T(-.12,-.192,Be(2),1.198,1.056,ms),V(.518,.18,.019,.331,1.68,rl,lr,.618),U(-.108,.332,.795,.558,.302,ms),F(-.388,.642,.352,.52,.17,je,Ti),b(.1,!1);break}case 10:case 11:{for(let c of Ai){let g=.383*c,S=e===10?2:c===1?3:2,y=e===10?c===1?"#be5542":"#dc704b":c===1?"#318caa":"#fcad59";if(R(g,-.118,.734,1.164,S,y,c>0?1:0,2),e===10)x(g,Be(S),-.118,.75,1.164,.421,Ti),A(g,Be(S),.279,.318,Ti,y),v(g+c*.215,Be(S)+.374,-.238);else{x(g,Be(S),-.118,.595,1.164,.45,lr,!0,y);for(let I=0;I<4;I++)r(g,Be(S)+I*.115+.05,.484,.731-.149*I,.127,.12,y),r(g,Be(S)+I*.115+.106,.484,.752-.149*I,.031,.151,je);s(g,Be(S)+.166,.547,.183,.223)}E(g-c*.183,.738,.534,.29),p(c*.566,.757,.301,.484),l(c*.16,0,.746,.203),o(c*.149,.124,.839,e===11?cc:xs,.1)}break}case 12:{let c=R(0,-.158,1.437,1.168,3,"#ffe4ae");h(0,c,-.158,1.584,.497,1.281,Ti,1.142,.848),r(0,c+.494,-.158,1.184,.06,.892,Or);for(let g of Ai)A(g*.395,c+.035,.358,.331,Ti),r(g*.686,.876,.429,.078,1.731,.061,je);F(0,Be(1),.429,1.498,.178),U(0,.427,.492,.528,.232,Or),b(0,!1);break}case 13:{R(.31,-.366,1.791,.896,2,rl,1,3,.06,je,tr),T(.31,-.366,Be(2),1.791,.896,ms),R(-.917,-.065,.812,1.479,1,la,-1,2),T(-.917,-.065,Be(1),.812,1.479,cc),U(.31,.076,1.852,.518,.35,ms);for(let c=0;c<4;c++)r(-.534+c*.563,.268,.353,.078,.529,.076,jt);F(.304,Be(1),.086,1.739,.276,je,tr),p(.382,.535,1.859,.892,"#ebd4a7"),a(-.147,.101,.634,.303,.289,.18,jt,12),a(-.147,.193,.634,.24,.24,.016,il),a(-.147,.309,.634,.05,.071,.24,je),a(-.147,.44,.634,.125,.062,.062,jt),f(-.147,.499,.634,.056,.072,.056,il),M(1.147,0,.62,1.217,2),l(.862,.03,.672,.159),o(.903,.11,.799,xs),l(-.937,0,.785,.157);break}case 14:{R(0,-.27,1.047,.838,1,je,0,1),T(0,-.27,Be(1),1.047,.838,Ti,.26);for(let c of Ai)R(c*.823,-.115,.91,1.187,2,c>0?xs:dc,-1,2),x(.823*c,Be(2),-.115,.91,1.187,.455,c>0?lr:tr,!0,c>0?xs:dc),a(.823*c,Be(2)+.163,.495,.094,.094,.053,Sr,12,nf),F(.823*c,Be(1),.479,.827,.179,jt,c>0?lr:tr),M(c*1.292,0,.664,.94,2);p(0,.557,.363,.862),b(0,!0,!1);break}case 15:{R(0,-.328,2.097,1.489,2,"#ffd2bc",1,3,.06,je,lr),h(0,Be(2),-.328,2.22,.656,1.607,Ti,1.571,.86),r(0,1.851,-.328,1.592,.072,.904,Or);for(let c of Ai)V(.954*c,.248,.038,.406,1.735,"#ffc5ad",Ti,.875),A(c*.393,Be(2)+.084,.245,.382,Or),v(c*.708,1.779,-.72,Gn,.752),M(c*1.15,0,-.95,.971,2),l(c*.481,0,.765,.163);U(0,.416,1.058,.565,.422,je),F(0,.733,.416,.99,.372,je,lr),b(),M(1.263,0,1.072,.877,2);break}case 16:{R(0,-.14,2.097,1.179,2,Gn,1,3,.06,la,ci),x(0,Be(2),-.14,2.36,1.367,.642,ci,!0,Gn,la);for(let c of Ai){s(.269*c,1.372,.556,.285,.291,0,la),r(c*1.074,.718,.504,.116,1.044,.137,ci),E(.668*c,.831,.768,.542),M(c*1.28,0,-.452,1.14,1);for(let g=0;g<5;g++)r(c*1.057,.646+g*.126,-.149,.06,.036,1.187,ci)}F(0,Be(1),.457,2.249,.264,ci,la),v(.676,1.681,-.421,ci,.829),b(0,!1,!1);break}case 17:{R(0,-.202,2.442,1.122,1,jt,2,5),R(-.279,-.202,1.895,1.122,1,"#ffae5e",-1,3,Be(1)),R(-.526,-.311,1.402,.899,1,jt,-1,3,Be(2));for(let c=0;c<3;c++)r(-.254*c,Be(c+1),-.203,2.556-c*.503,.084,1.226,je);F(-.307,Be(1),.358,1.982,.209,je,Gn),r(-.928,1.077,.432,.313,2.041,.204,cc);for(let c=0;c<4;c++)r(-.928,1.435-.166*c,.552,.231,.071,.037,Sr);for(let c=0;c<3;c++)l(.997,Be(1),.238-c*.296,.153);b(0,!1);break}case 18:{p(0,0,2.742,2.747,"#f4d9ac"),R(-.722,-.084,.943,2.276,1,jt,0,2),R(.494,-.618,1.467,1.188,1,je,0,3),r(.239,.895,-.576,2.207,.51,1.091,Sr);for(let c=0;c<11;c++)r(-.852+c*.22,.889,-.015,.04,.528,.05,Gn);for(let c=0;c<6;c++)r(1.348,.889,-1.082+c*.206,.035,.528,.035,Gn);for(let c=0;c<2;c++)r(.239,Be(c+1),-.576,2.32,.104,1.289,jt);F(.216,Be(1),-.013,2.269,.269,je,Ti);for(let c=0;c<6;c++)l(.062+c*.207,Be(2)+.019,-.113,.127);for(let c=0;c<4;c++)l(1.309,Be(2)-c*.133,-.088,.125);r(.627,.048,.797,1.287,.078,.841,je),r(.627,.097,.797,1.142,.034,.712,"#3cd6da");for(let c=0;c<3;c++)r(.416+c*.131,.117,.642+c*.076,.212,.008,.024,"#b9ffff");M(-1.113,0,-.774,1.36,2),M(-.208,0,1.117,.858,3);break}case 19:{R(0,-.334,2.272,.824,1,je,2,5,.06,ci,lr),h(0,.628,-.334,2.711,.419,1.141,Ti,2.181,.03),r(0,1.047,-.334,2.411,.089,.087,ci);for(let c of Ai){R(.863*c,.14,.641,.75,1,je,-1,1,.06,ci,lr),x(.863*c,Be(1),.14,.697,.855,.31,Ti,!0,je,ci);for(let g of Ai)r(.863*c+.291*g,.337,.536,.056,.584,.055,ci);u(1.131*c,1.055,-.334,1.347*c,1.157,-.334,.062,ci),a(c*.366,.431,.124,.109,.109,.21,lr,10);for(let g of Ai)a(c*.366,.431+.117*g,.124,.067,.067,.043,vm)}p(0,.521,.411,.958);for(let c=0;c<3;c++)l(-1.097+c*.196,0,.713,.161);M(1.153,0,.552,1.199,3);break}case 20:{for(let c=0;c<4;c++){let g=-.91+.609*c,S=[2,4,3,2][c],y=[cc,dc,xs,rl][c];R(g,-.195,.601,1.105,S,y,c===1?0:-1,1),r(g,Be(S),-.195,.647,.081,1.19,je);for(let I=1;I<S;I++)r(g,Be(I)+.063,.43,.417,.149,.169,jt)}a(.043,1.004,-.651,.291,.291,1.992,la),a(.043,2.028,-.651,.329,.329,.091,jt),b(-.301,!1);break}case 21:{R(-.089,-.175,1.291,1.093,3,"#ef9e64",0,2,.06,je,lr),V(.406,.198,.024,.386,1.927,"#ffd09c",tr,.606),h(-.089,Be(3),-.175,1.442,.416,1.244,tr,1.022,.755),A(-.38,Be(3)+.057,.294,.391,tr,la);for(let c of[1,2])F(-.393,Be(c),.371,.571,.169);U(-.403,.373,.593,.546,.222,tr),b(-.391,!1);break}case 22:{R(-.118,-.286,1.259,.918,4,"#c2e4dc",0,2);for(let c=0;c<4;c++){let g=Be(c);a(.237,g+.282,.179,.404,.404,.564,Sr,16);for(let S=0;S<7;S++){let y=S*Math.PI/7-.646;r(.237+Math.sin(y)*.398,g+.274,.179+Math.cos(y)*.398,.039,.563,.043,je)}a(.237,g+.086,.179,.49,.49,.177,jt,16),a(.237,g+.561,.179,.484,.484,.081,jt,16)}r(-.118,Be(4),-.286,1.355,.12,1.034,je),b(-.432,!1);break}case 23:{for(let c of Ai)for(let g of Ai)a(.616*c,.22,.604*g,.078,.084,.457,Gn,8);r(0,.413,0,1.513,.089,1.471,Gn),R(0,-.146,1.231,.942,1,"#6cb7ca",1,3,.46,jt,ms),x(0,1.03,-.146,1.231,.942,.429,ms),F(0,.463,.369,1.453,.316,Gn,je);for(let c=0;c<5;c++)r(-.58,.084+c*.086,.939-c*.112,.361,.077,.113,Gn);ae(t,.416,.647,.716,.136,.043,lr,18);for(let c of Ai)r(.416+c*.133,.647,.716,.092,.049,.092,jt),r(.416,.647+c*.133,.716,.049,.092,.092,jt);v(-.429,1.311,-.264,Ti),M(.81,0,-.483,.895,2),l(.787,0,.438,.133);break}case 24:{R(0,-.183,1.428,1.062,2,"#9dc3d7",2,3,.06,jt,Ti),x(0,Be(2),-.183,1.428,1.062,.664,tr),R(-.241,.277,.782,.491,2,"#bae3dc",-1,2),x(-.241,Be(2),.277,.782,.491,.637,Or,!0,dc),a(-.241,1.413,.535,.116,.116,.04,Sr,10,nf),ae(t,-.241,1.413,.571,.105,.019,je);for(let c=0;c<3;c++)r(-.24+c*.152-.152,.658,.546,.099,.104,.044,tr);v(.452,1.721,-.341),b(.474,!1);break}case 25:{p(0,-.12,1.769,1.431,Gn),r(0,.633,-.144,1.211,1.118,1.045,Sr);for(let c=0;c<6;c++)r(-.6+.24*c,.63,.384,.038,1.123,.046,Gn);for(let c=0;c<5;c++)r(.612,.63,-.631+.241*c,.037,1.123,.039,Gn);for(let c=0;c<3;c++)r(0,Be(c),-.145,1.406,.076,1.301,ci);x(0,Be(2),-.144,1.214,1.041,.371,Ti,!0,Sr,Gn),F(0,Be(1),.396,1.355,.201,Gn,ci),Qe(t,0,.081,.389,.315,.478,0,ci),M(-.739,0,.362,1.385,1),M(.737,0,-.682,1.665,1),b(0,!1,!1);break}case 26:{a(0,.441,-.134,.39,.574,.882,"#ffdda7",14),f(0,1.084,-.134,.824,.556,.822,lr,1),a(0,.871,-.134,.777,.63,.091,je,20);for(let c=0;c<9;c++){let g=c*2*Math.PI/9,S=c%2?.616:.439;f(Math.cos(g)*S,1.084+.554*Math.sqrt(1-(S/.824)**2),Math.sin(g)*S-.134,.105,.067,.102,jt)}Qe(t,0,.017,.381,.325,.495,0,ci);for(let c of Ai){let g=.369*c;s(g,.398,.198,.257,.266,c*.804,Gn,il),l(.453*c,0,.227,.149),f(.636*c,.253,.388,.18,.133,.184,c===1?cc:xs),a(.636*c,.127,.388,.074,.096,.241,je)}a(.501,.451,-.182,.127,.127,.055,il,12,0,nf),b(0,!1,!1);break}case 27:{R(-.239,-.226,.947,1.175,2,"#ae4336",0,2,.06,je,Gn),R(.531,-.203,.545,1.091,1,"#eb8352",-1,1),x(.531,Be(1),-.203,.545,1.091,.269,tr,!0),r(-.241,1.321,-.226,.947,.452,1.175,"#ae4336",0,0,.225),r(-.241,1.583,-.226,1.17,.1,1.334,Ti,0,0,.225),r(-.241,1.367,.367,.797,.134,.042,il),v(.024,1.718,-.462,Ti),F(-.204,Be(1),.363,1.119,.253,je,Gn);for(let c=0;c<2;c++)r(-.719+c*1.091,.328,.595,.081,.605,.075,Gn);b(-.473,!1,!1),M(.731,0,.533,.799,1);break}case 28:{for(let c=0;c<3;c++){let g=-.776+c*.776,S=c+2;R(g,-.279,.786,1.107,S,[rl,xs,dc][c],c===1?0:-1,2),r(g,Be(S),-.279,.863,.071,1.159,jt);for(let y=1;y<S;y++)r(g,Be(y),.373,.8,.047,.229,jt),r(g,Be(y)+.081,.472,.763,.15,.047,tr)}U(-.043,.272,1.272,.551,.314,tr),b(-.177,!1);break}case 29:{R(0,-.175,1.345,1.161,5,"#6998bc",1,3,.06,je);for(let c of Ai)r(.647*c,1.474,.414,.073,2.858,.071,je),r(c*.54,2.938,-.274,.245,.253,.495,Ti);for(let c=1;c<5;c++)F(0,Be(c),.404,.43,.177,jt,Ti);r(0,Be(5),-.175,1.493,.091,1.277,je),r(0,Be(5)+.055,-.175,1.365,.042,1.149,Ti),b(0,!1);break}case 30:{R(-.328,-.217,1.735,1.054,4,"#f17f67",1,3),R(.896,-.103,.713,1.294,3,je,-1,2);for(let c=1;c<4;c++)r(-.328,Be(c),.472,1.928,.074,.36,je),r(-.328,Be(c)+.104,.629,1.871,.18,.056,je),E(-.799,Be(c)+.134,.696,.545,rl);r(-.328,Be(4),-.087,1.939,.123,1.447,jt),r(.896,Be(3),-.103,.796,.086,1.376,Ti),M(.924,Be(3)+.029,.116,.649,3),b(-.328,!1);break}case 31:{for(let c=0;c<3;c++){let g=2.466-c*.506,S=2.073-c*.351,y=-.122-c*.195,I=Be(c*2);r(0,I+za,y,g,1.139,S,"#477699");for(let O=0;O<=6;O++)r(g*(O/6-.5),I+za,y+S/2,.061,1.139,.066,Gn);for(let O=0;O<=4;O++)r(g/2,I+za,y+S*(O/4-.5),.062,1.139,.063,la);r(0,I+za,y,g+.082,.09,S+.093,je),r(0,I+2*za,y,g+.164,.117,S+.173,jt);for(let O=0;O<7;O++)l(g*(O/7-.42),I+1.18,y+S/2-.063,.136);M(g/2-.094,I+1.17,y+S/2-.188,.58,c%2?2:3)}Qe(t,0,.042,.926,.421,.511),b(0,!1,!1);break}case 32:{for(let c=0;c<2;c++){let g=c===0?-.578:.578,S=c===0?.191:-.402,y=c===0?5:7,I=.713;a(g,Be(y)/2,S,I,I,Be(y),c===0?"#4789ad":"#39789a",18);for(let O=1;O<=y;O++)a(g,Be(O),S,.787,.787,.093,je,18),a(g,Be(O)-.141,S,.742,.742,.107,il,18);for(let O=0;O<12;O++){let X=O*Math.PI/6;r(g+I*Math.sin(X),Be(y)*.5,S+I*Math.cos(X),.045,Be(y),.062,la,X)}a(g,Be(y)+.16,S,.419,.451,.334,jt,18),a(g,Be(y)+.361,S,.473,.473,.086,tr,18)}r(.006,.343,.429,1.168,.617,.867,je),r(.006,.686,.429,1.391,.104,.927,tr),Qe(t,0,.042,.872,.431,.512),p(0,1.123,.629,.671),M(1.081,0,.653,1.134,2),M(.794,0,.759,.695,2),l(-.694,0,1.184,.191);break}}}var Sm=[],rf=Math.PI,Yi=rf/2,Dt="#fff4d9",mr="#ffe1ac",Gi="#fffdf5",Bt="#ffb438",uc="#dc7627",zs="#ba4230",rn="#ed4b37",bs="#cd3159",pr="#ff8ca3",wh="#ffd1c7",Ah="#865692",Xa="#415575",fa="#387ca3",_s="#87dbe7",Ui="#129b99",$s="#82d9b4",al="#95ce43",Ca="#4c993b",fn="#98532e",ca="#cc8750",Pa="#59373a",Tr="#273c54",Fd="#4e93ad",hc="#b2c6cd",Vt=[-1,1],ot=(t,e)=>{for(let n=0;n<t;n++)e(n-(t-1)/2,n)};function ti(t,e,n,i,r){Sm.push({id:t,name:e,w:n,d:i,build:r})}function fr(t,e=2,n=2,i="#f1d5ad"){mt(t,0,0,e-.04,n-.04,i,.035),d(t,0,.04,n/2-.09,e-.06,.012,.1,Dt)}function $r(t,e,n,i,r,a,s=.24,o=9,l=Dt){ot(o,(f,u)=>{let h=u%2?l:a;d(t,e+f*r/o,n-.057,i+s*.49,r/o,.055,s+.027,h,0,.37),k(t,e+f*r/o,n-.12,i+s*.97,r/o*.494,r/o*.494,.052,h,10,Yi)})}function Xs(t,e,n,i=rn,r=.04){k(t,e,r+.08,n,.115,.077,.16,zs,8),k(t,e,r+.15,n,.125,.125,.046,ca,8),Tt(t,e,r+.14,n,.13,Ca),Jt(t,e,r+.25,n,i,.069)}function pc(t,e,n,i,r=zs){d(t,e,n,i,.16,.52,.17,r),d(t,e,n+.24,i,.215,.074,.225,Dt),d(t,e,n+.283,i,.12,.018,.125,Pa)}function Ar(t,e,n,i,r,a,s,o){d(t,e,a/2,n-r/2,i,a,r,s),d(t,e,.109,n-r/2,i+.032,.137,r+.036,o),d(t,e,.664,n-r/2,i+.05,.083,r+.05,o),d(t,e,.721,n-r/2,i+.075,.045,r+.07,Dt),Qe(t,e+i*.285,.048,n,.285,.505,0,o),St(t,e-i*.15,.374,n,i*.542,.36,0,Dt,Fd,!1);for(let l of Vt)d(t,e-i*.15+l*i*.09,.369,n+.032,.022,.344,.02,Dt),d(t,e+l*(i/2-.035),.36,n+.014,.084,.53,.048,o),St(t,e+l*i/2,.371,n-r*.49,r*.51,.36,l*Yi,Dt,Fd);d(t,e+i*.28,.051,n+.097,.43,.04,.192,Gi)}function af(t,e,n,i,r,a,s,o=Dt){ot(s,l=>St(t,e+l*(r/s),n,i,Math.min(r/s*.65,.31),.329,0,o));for(let l of Vt)ot(2,f=>St(t,e+l*r/2,n,i-a/2+f*a*.45,.267,.329,l*Yi,o))}function Xi(t,e,n,i,r,a,s=.055,o=16){k(t,e,n,i,r,r,s,a,o,Yi)}function Bd(t,e,n,i,r=.045){d(t,e,r+.058,n,.37,.112,.238,ca),d(t,e,r+.106,n,.386,.035,.254,fn);for(let a of Vt)ot(3,s=>B(t,e+s*.114,r+.155,n+a*.055,.066,.066,.066,i))}function Kx(t,e,n,i){k(t,e,.283,n,.22,.22,.038,Dt),k(t,e,.162,n,.038,.07,.218,fn),k(t,e,.46,n,.018,.018,.832,fn),k(t,e,.914,n,.04,.433,.16,i),k(t,e,.819,n,.431,.436,.042,Dt),B(t,e,1.01,n,.042,.044,.042,Bt);for(let r of Vt)k(t,e,.113,n+r*.315,.055,.074,.14,fn,8),k(t,e,.197,n+r*.315,.112,.112,.042,i,8),d(t,e,.272,n+r*.414,.182,.19,.032,fn)}function Eh(t,e,n){let i=C(t,e,.04,n,-.2);d(i,0,.165,-.08,.225,.36,.043,fn,0,.4),d(i,0,.165,.033,.225,.36,.043,ca,0,-.25),d(i,0,.183,.056,.184,.272,.012,Tr,0,-.25),ot(3,r=>d(i,0,.208+r*.051,.059-r*.013,.114+r*.018,.013,.012,Dt))}ti("bakery","\u9EA6\u7A57\u9762\u5305\u623F",2,2,t=>{fr(t),Ar(t,0,.392,1.54,1.18,1.065,"#ffcf77",fn),un(t,0,1.057,-.198,1.56,.621,1.203,mr);for(let n of Vt)d(t,n*.415,1.376,-.198,1.106,.107,1.398,zs,0,0,-n*.66),d(t,n*.415,1.412,-.198,1.109,.072,1.431,rn,0,0,-n*.66),d(t,n*.415,1.378,.534,1.105,.067,.047,Dt,0,0,-n*.66),ot(5,i=>d(t,n*.435,1.432,-.19+i*.257,1.095,.052,.029,"#ff7b45",0,0,-n*.66));pc(t,.505,1.51,-.53),$r(t,-.05,.781,.419,1.625,zs,.268,11);let e=C(t,0,1.088,.515);ot(7,n=>{let i=C(e,n*.119,-n*n*.023,-n*n*.005,0,0,-n*.316),r=.175-Math.abs(n)*.033;k(i,0,0,0,r+n*.009,r-n*.009,.148,Bt,10,0,Yi),k(i,0,0,0,r+.005,r+.005,.075,"#ef9135",10,0,Yi)}),d(t,-.359,.154,.73,.735,.196,.275,ca);for(let n of Vt)d(t,-.359,.252,.73+n*.123,.75,.051,.033,fn);ot(5,n=>B(t,-.359+n*.139,.268,.73,.079,.08,.151,Bt)),Xs(t,.817,.688)});ti("icecream","\u5F69\u8679\u51B0\u6DC7\u6DCB\u5C4B",2,2,t=>{fr(t,2,2,"#ffe3ca"),Ar(t,0,.285,1.48,1.015,.78,wh,bs),d(t,0,.812,-.225,1.71,.129,1.23,pr),d(t,0,.886,-.225,1.627,.064,1.14,Gi),k(t,-.056,1.121,-.18,.267,.101,.473,uc);for(let e=0;e<4;e++)k(t,-.056,1+e*.104,-.18,.166+e*.036,.156+e*.036,.051,Bt);k(t,-.056,1.358,-.18,.297,.297,.085,Bt),B(t,-.195,1.521,-.116,.266,.245,.267,pr,1),B(t,.103,1.513,-.25,.26,.231,.262,$s,1),B(t,-.055,1.771,-.195,.267,.239,.268,Dt,1),B(t,.01,1.996,-.189,.104,.098,.105,rn),W(t,.01,2.041,-.189,.077,2.218,-.189,.024,Ca),$r(t,0,.73,.309,1.714,pr,.297,11),d(t,-.245,.19,.533,.973,.307,.33,$s),d(t,-.245,.351,.533,1.012,.058,.389,Gi),ot(4,(e,n)=>B(t,-.244+e*.211,.424,.523,.106,.092,.122,[pr,Bt,Ah,$s][n])),Eh(t,.762,.65)});ti("cafe","\u9633\u5149\u9732\u53F0\u5496\u5561\u9986",3,2,t=>{fr(t,3),Ar(t,-.545,.239,1.498,1.018,1.297,mr,Ui),af(t,-.545,1.003,.239,1.498,1.018,3),Le(t,-.545,1.29,-.27,1.717,.409,1.227,Xa,1.356,.639),d(t,-.545,1.7,-.27,1.376,.056,.662,fa),pc(t,-1.013,1.794,-.442),$r(t,-.545,.731,.272,1.64,Ui,.293,11),d(t,-.538,1.288,.313,.388,.183,.105,fn),k(t,-.55,1.414,.371,.218,.15,.251,Gi),k(t,-.55,1.541,.371,.191,.191,.012,Pa),ae(t,-.34,1.427,.373,.083,.029,Gi,12),k(t,-.55,1.295,.371,.271,.268,.038,Gi),d(t,.831,.068,-.023,1.099,.067,1.724,ca),ot(10,e=>d(t,.831,.108,-.023+e*.165,1.091,.022,.15,"#e6a972"));for(let e of Vt)Kx(t,.817,e*.452,e>0?Bt:Ui),d(t,1.395,.22,e*.492,.045,.325,.694,fn),d(t,1.395,.388,e*.492,.069,.034,.725,mr);Eh(t,-.675,.746),Xs(t,-1.185,.673,bs)});ti("florist","\u94C3\u5170\u82B1\u94FA",2,2,t=>{fr(t),Ar(t,-.219,.214,1.163,.968,.814,wh,Ui),Le(t,-.219,.812,-.27,1.32,.527,1.131,pr,.594,.411),d(t,.621,.318,-.22,.511,.58,1.057,_s),un(t,.621,.604,-.22,.549,.225,1.108,Ui);for(let e of Vt)d(t,.624+e*.216,.341,.322,.036,.593,.037,Gi);$r(t,-.228,.664,.247,1.316,$s,.209,7),ot(8,e=>{let n=e*rf/4;B(t,-.216+.193*Math.cos(n),1.053+.193*Math.sin(n),.279,.133,.128,.091,Gi)}),B(t,-.216,1.054,.36,.131,.129,.093,Bt),ot(5,(e,n)=>Xs(t,e*.392,.74,[pr,Bt,rn,pr,bs][n]));for(let e of Vt)Xs(t,.614+e*.165,.469,Bt)});ti("books","\u65E7\u5DF7\u4E66\u5C40",2,2,t=>{fr(t),Ar(t,-.129,.4,1.289,1.207,1.95,"#db7c4d",Xa);for(let e of[1.027,1.611])af(t,-.129,e,.4,1.289,1.207,3),d(t,-.129,e+.257,-.2,1.352,.071,1.26,mr);un(t,-.129,1.915,-.2,1.439,.534,1.366,Xa),Xi(t,-.129,2.081,.495,.135,mr),Xi(t,-.129,2.081,.528,.097,Fd),$r(t,-.13,.712,.425,1.377,Xa),d(t,.645,1.723,.318,.467,.052,.054,fn),ot(4,(e,n)=>{d(t,.746,1.324+e*.15,.32,.327,.142,.232,[rn,Ui,Bt,bs][n]),d(t,.748,1.324+e*.15,.435,.278,.093,.016,Dt)}),d(t,-.37,.256,.752,.722,.337,.174,fn),ot(9,(e,n)=>d(t,-.369+e*.073,.44,.75,.064,.194+n%3*.025,.16,[Ui,Bt,bs,Xa][n%4])),Xs(t,.761,.693,Bt)});ti("pizzeria","\u67F4\u706B\u62AB\u8428\u5E97",2,2,t=>{fr(t),Ar(t,0,.173,1.616,.914,.95,mr,Ca),Le(t,0,.937,-.287,1.818,.317,1.114,zs,1.078,.028),pc(t,.516,1.296,-.43),$r(t,0,.685,.2,1.756,rn,.21,11),Xi(t,0,1.07,.268,.335,uc,.076),Xi(t,0,1.07,.318,.289,"#ffdc63"),ot(6,e=>{let n=e*rf/3;Xi(t,.205*Math.cos(n),1.07+.201*Math.sin(n),.354,.062,rn,.019,8)}),Xi(t,0,1.07,.357,.063,zs,.018,8),Kx(t,-.511,.548,rn),Xs(t,.789,.614)});ti("diner","\u6D77\u98CE\u6C49\u5821\u5C4B",2,2,t=>{fr(t),Ar(t,0,.316,1.61,1.047,.769,Dt,rn);for(let e of Vt)k(t,e*.623,.453,.318,.192,.192,.668,_s);ot(3,(e,n)=>d(t,0,.769+e*.083,-.146,1.905,.083,1.497,n===1?Gi:rn)),k(t,0,.95,-.126,.441,.402,.123,Bt),k(t,0,1.063,-.126,.456,.472,.117,Pa),d(t,0,1.126,-.126,.747,.05,.745,Bt,.184),k(t,0,1.175,-.126,.471,.471,.061,al,9),k(t,0,1.244,-.126,.435,.435,.096,rn),B(t,0,1.346,-.126,.509,.254,.504,Bt,1),ot(7,e=>B(t,.313*Math.sin(e*.931),1.541,-.126+.186*Math.cos(e*1.254),.033,.021,.058,Dt)),ot(4,e=>{k(t,e*.307,.187,.686,.035,.064,.289,hc),k(t,e*.307,.342,.686,.123,.123,.075,rn)})});ti("fishmarket","\u6E14\u4EBA\u9C9C\u5E02",3,2,t=>{fr(t,3,2,"#d7d8ca"),Ar(t,-.755,.229,1.225,1.04,.774,$s,fa),un(t,-.755,.759,-.29,1.381,.565,1.231,fa);for(let e of Vt)W(t,-.755,1.346,.359,-.755+e*.682,.765,.359,.073,Dt);d(t,.645,.691,-.25,1.626,.085,1.31,Xa),ot(9,(e,n)=>d(t,.647+e*.171,.785,-.257,.168,.054,1.434,n%2?Dt:fa,0,.155));for(let e of Vt)d(t,1.315,.349,-.24+e*.535,.084,.677,.084,fn);ot(3,e=>{d(t,.64+e*.477,.187,.441,.46,.293,.436,ca),d(t,.64+e*.477,.333,.441,.432,.053,.403,_s),ot(3,(n,i)=>B(t,.64+e*.477+n*.124,.397,.45,.056,.045,.17,i%2?hc:Fd))}),B(t,-.77,1.013,.396,.329,.165,.073,_s),k(t,-1.124,1.027,.398,.15,.017,.184,_s,3,0,Yi),Xi(t,-.61,1.034,.461,.034,Tr,.031,8),ot(2,e=>Bd(t,-.779+e*.421,.628,rn))});ti("boutique","\u73AB\u7470\u88C1\u7F1D\u94FA",2,2,t=>{fr(t),Ar(t,0,.324,1.558,1.101,1.429,wh,bs),af(t,0,1.059,.324,1.558,1.101,3),d(t,0,1.372,-.226,1.713,.091,1.247,Dt),Le(t,0,1.418,-.226,1.768,.609,1.291,Xa,1.313,.751),d(t,0,2.038,-.226,1.358,.067,.801,Tr);for(let e of Vt)d(t,e*.428,1.584,.313,.389,.364,.239,Dt),St(t,e*.428,1.585,.432,.234,.226),un(t,e*.428,1.758,.319,.459,.166,.335,bs),Xs(t,e*.754,.673,pr);$r(t,0,.741,.36,1.799,pr,.262,13),d(t,-.249,.836,.386,.689,.214,.074,bs);for(let e of Vt)k(t,-.25+e*.11,.85,.456,.115,.028,.191,wh,6,0,e===1?-Yi:Yi);B(t,-.25,.851,.466,.079,.081,.05,Bt)});ti("fruit","\u9C9C\u679C\u5546\u5E97",2,2,t=>{fr(t),Ar(t,0,.13,1.59,.969,.829,"#fff09b",Ca),Le(t,0,.809,-.354,1.788,.285,1.19,Ca,1.038,.64),$r(t,0,.733,.17,1.765,al,.321,11),B(t,0,1.256,-.163,.417,.405,.42,"#ff951c",1),W(t,0,1.598,-.162,.061,1.793,-.162,.048,fn),B(t,.197,1.711,-.167,.221,.066,.104,Ca),ot(4,(e,n)=>{d(t,e*.419,.12,.506,.4,.181,.369,fn),Bd(t,e*.419,.49,[rn,al,Bt,bs][n],.212)}),Bd(t,-.571,.797,Bt)});ti("musicshop","\u7559\u58F0\u5531\u7247\u884C",2,2,t=>{fr(t),Ar(t,0,.304,1.482,1.059,1.29,"#e5a88c",Tr),af(t,0,1.002,.304,1.482,1.059,3,mr),d(t,0,1.324,-.227,1.675,.16,1.274,Tr),d(t,0,1.407,-.227,1.72,.062,1.29,Bt),d(t,-.104,1.535,-.174,.826,.21,.677,fn),k(t,-.104,1.662,-.17,.295,.295,.036,Tr,24),k(t,-.104,1.691,-.17,.094,.094,.029,rn),W(t,-.364,1.66,-.415,-.364,2.005,-.415,.089,Bt);let e=C(t,-.36,1.993,-.404,.871,.94);k(e,0,.152,0,.111,.047,.34,uc),k(e,0,.463,0,.381,.104,.39,Bt),k(e,0,.664,0,.323,.321,.015,uc),k(e,0,.677,0,.142,.142,.015,Pa),$r(t,0,.761,.336,1.683,Tr,.268);for(let n of Vt)Xi(t,n*.565,.837,.377,.147,Tr),Xi(t,n*.565,.837,.415,.051,rn),Xs(t,n*.781,.684,Bt)});function jx(t,e,n,i,r,a){let s=C(t,e,n,i);s.scale.setScalar(a);for(let o of Vt)ae(s,o*1.62,0,0,1,.169,Tr,16),Xi(s,o*1.62,0,0,.19,hc,.16,8),W(s,o*1.62,0,0,o*.617,1.56,0,.18,r),W(s,0,.097,0,o*.617,1.56,0,.18,r);d(s,0,1.49,0,1.32,.186,.18,r),d(s,-.82,.066,0,1.67,.166,.17,r),d(s,-.679,1.637,0,.983,.3,.31,Tr),d(s,.671,1.852,0,.234,.606,.19,r),d(s,.734,2.17,0,.795,.195,.18,Tr)}ti("bikes","\u5355\u8F66\u5DE5\u574A",2,2,t=>{fr(t),d(t,0,.451,-.251,1.67,.87,1.107,"#eebf7e"),d(t,0,.941,-.252,1.82,.174,1.302,Ui,0,.141),d(t,0,1.002,-.252,1.842,.052,1.318,$s,0,.141),St(t,.835,.424,-.243,.589,.326,Yi),Qe(t,.526,.043,.302,.344,.596,0,Ui),d(t,-.231,.411,.312,.961,.746,.066,Dt),d(t,-.231,.391,.353,.898,.69,.034,Tr),ot(3,e=>d(t,-.231,.637+e*.055,.393,.929,.048,.038,hc)),jx(t,-.211,.22,.731,Bt,.151),d(t,0,1.149,.012,1.183,.241,.119,fn),jx(t,0,1.319,.079,rn,.206),Eh(t,.761,.728)});ti("sweets","\u7CD6\u971C\u5C0F\u5C4B",2,2,t=>{fr(t),Ar(t,0,.271,1.374,.958,.817,ca,bs),un(t,0,.812,-.208,1.425,.849,.987,fn);for(let e of Vt)d(t,e*.394,1.231,-.219,1.237,.159,1.253,pr,0,0,-e*.875),ot(6,n=>B(t,e*.805,.799,-.216+n*.216,.11,.125,.126,Gi)),ot(6,(n,i)=>B(t,e*(.423+n*.152),1.303-n*.18,.429,.121,.126,.085,i%2?Gi:rn)),k(t,e*.741,.403,.683,.029,.029,.737,fn,8),Xi(t,e*.741,.86,.683,.174,$s),Xi(t,e*.741,.86,.717,.108,Gi),Xi(t,e*.741,.86,.749,.055,pr);$r(t,0,.727,.3,1.303,pr),Xi(t,0,1.178,.361,.211,Gi),Xi(t,0,1.178,.41,.159,_s),ot(5,(e,n)=>B(t,0,1.692,-.228+e*.234,.132,.138,.123,[Bt,$s,pr,bs,$s][n]))});ti("tea","\u9752\u7AF9\u8336\u5BEE",2,2,t=>{fr(t,2,2,"#e0d3b5"),Ar(t,0,.382,1.43,1.117,1.255,Dt,fn),af(t,0,1.016,.382,1.43,1.117,3,fn);for(let e of Vt)d(t,e*.665,.719,.421,.085,1.356,.102,fn),k(t,e*.519,.539,.622,.111,.111,.214,rn,8),k(t,e*.519,.549,.622,.063,.063,.368,Bt,8),k(t,e*.519,.359,.622,.022,.021,.151,rn,8),Xs(t,e*.767,.782);for(let e of[.684,1.279])Le(t,0,e,-.082,1.885,.134,1.792,Xa,1.412,1.202),d(t,0,e+.015,-.082,1.873,.043,1.785,Ui),ot(11,n=>W(t,n*.154,e+.021,.797,n*.128,e+.16,.516,.036,fa));Le(t,0,1.389,-.082,1.509,.273,1.301,Ui,.931,.014),d(t,0,1.667,-.082,1.277,.077,.089,Xa),d(t,0,.782,.732,.451,.205,.047,fn),B(t,0,.795,.768,.129,.053,.036,al)});ti("toys","\u79EF\u6728\u73A9\u5177\u57CE",2,2,t=>{fr(t),Ar(t,0,.274,1.567,1.079,.872,Bt,rn),d(t,0,.891,-.247,1.761,.093,1.231,fa);for(let e of Vt)k(t,e*.55,1.162,.073,.257,.257,.473,e===1?pr:fa,8),k(t,e*.55,1.611,.073,.019,.334,.493,rn,8),B(t,e*.55,1.887,.073,.063,.067,.063,Bt),k(t,e*.551,.135,.687,.132,.132,.22,fa,8),d(t,e*.551,.285,.687,.123,.115,.192,rn);d(t,0,1.115,-.3,1.155,.446,.634,mr),ot(4,(e,n)=>d(t,e*.318,1.396,-.3,.197,.172,.633,n%2?rn:Bt)),B(t,0,1.589,-.163,.376,.36,.323,"#b6683d",1);for(let e of Vt)B(t,e*.269,1.852,-.203,.133,.131,.118,ca),B(t,e*.133,1.621,.106,.043,.06,.051,Tr);B(t,0,1.481,.15,.165,.124,.092,mr),B(t,0,1.513,.232,.066,.044,.057,Pa),$r(t,0,.762,.301,1.622,fa)});ti("surf","\u6D6A\u82B1\u51B2\u6D6A\u5C4B",2,2,t=>{fr(t,2,2,"#ebc38b"),Ar(t,-.171,.214,1.198,.947,.947,$s,fa),d(t,-.183,.978,-.268,1.449,.122,1.191,Bt,0,-.207),ot(9,e=>d(t,-.187+e*.165,1.037,-.265,.038,.039,1.218,Dt,0,-.207)),ot(3,(e,n)=>{let i=C(t,.629+e*.151,.712,.021+e*.381,.665,-.123,-.115);B(i,0,0,0,.184,.713,.048,[rn,Bt,Ui][n],1),d(i,0,0,.049,.039,1.029,.012,Gi),d(i,0,-.298,.047,.294,.094,.016,Gi)}),ae(t,-.407,.865,.273,.178,.057,rn,16),ot(4,e=>d(t,-.407+.178*Math.sin(e*Yi),.865+.178*Math.cos(e*Yi),.279,.119,.129,.119,Dt)),Eh(t,-.61,.672)});ti("hotel","\u851A\u84DD\u6E7E\u5927\u9152\u5E97",3,2,t=>{fr(t,3),Ar(t,0,.253,2.567,1.031,2.707,"#ffdea4",Ui);for(let e of[1.017,1.631,2.245])af(t,0,e,.253,2.567,1.031,5),d(t,0,e+.253,-.262,2.644,.09,1.101,Dt),ot(3,n=>{d(t,n*.956,e-.219,.38,.555,.072,.267,Dt),d(t,n*.956,e-.057,.491,.541,.066,.042,Ui),ot(4,i=>d(t,n*.956+i*.133,e-.133,.486,.033,.123,.036,Dt))});Le(t,0,2.615,-.262,2.832,.543,1.292,fa,2.234,.704),d(t,0,3.155,-.262,2.29,.058,.765,Ui),ot(3,e=>{d(t,e*.697,2.805,.311,.412,.321,.257,Dt),St(t,e*.697,2.793,.447,.29,.213),un(t,e*.697,2.946,.301,.49,.188,.337,Ui)}),d(t,.73,.669,.528,.899,.121,.519,Ui),d(t,.73,.617,.528,.927,.043,.548,Bt);for(let e of Vt)k(t,.73+e*.377,.34,.738,.038,.038,.569,Bt,8),Xs(t,e*1.273,.623,pr);k(t,0,3.534,-.231,.019,.019,.779,Bt,8),d(t,.26,3.767,-.231,.519,.226,.033,rn),$r(t,-.55,.713,.279,1.493,Ui)});ti("market","\u5F69\u7BF7\u5927\u96C6\u5E02",3,3,t=>{fr(t,3,3),d(t,0,.642,-.568,2.554,1.226,1.34,mr);for(let e of Vt){let n=e*.63;un(t,n,1.248,-.57,1.397,.459,1.546,_s);for(let i of Vt)ot(6,r=>W(t,n,1.739,-.57+r*.296,n+i*.714,1.243,-.57+r*.296,.062,Ui)),d(t,n+i*.549,.688,.14,.131,1.27,.169,Ui);d(t,n,.671,.103,.982,1.156,.066,Tr),Xi(t,n,1.404,.241,.121,Bt),St(t,e*1.279,.762,-.592,.976,.641,Yi*e,Ui)}d(t,0,1.236,-.57,2.789,.093,1.556,Ui),ot(3,(e,n)=>{let i=e*.933,r=[rn,Ca,Bt][n];$r(t,i,.848,.419,.873,r,.616,7);for(let a of Vt)d(t,i+a*.378,.419,.924,.053,.771,.052,fn);d(t,i,.212,1.007,.855,.352,.379,ca),d(t,i,.359,1.007,.905,.064,.419,r);for(let a of Vt)Bd(t,i+a*.206,1.024,a===1?r:al,.397)}),ot(6,(e,n)=>d(t,e*.44,1.179,.288,.128,.308,.055,[rn,al,Bt][n%3]))});ti("lodge","\u96EA\u677E\u65C5\u9986",3,2,t=>{mt(t,-.31,.633,.524,.716),d(t,-.311,.719,-.205,1.895,1.398,1.146,fn),ot(9,e=>d(t,-.311,.691+e*.146,-.205,1.916,.092,1.164,ca)),af(t,-.311,1.067,.389,1.897,1.139,3),Qe(t,-.311,.027,.382,.346,.629,0,Pa),un(t,-.311,1.378,-.205,1.928,.67,1.169,mr);for(let e of Vt)d(t,-.311+e*.534,1.696,-.205,1.373,.156,1.522,zs,0,0,-e*.601),d(t,-.311+e*.534,1.789,-.205,1.371,.062,1.495,rn,0,0,-e*.601),St(t,-.311+e*.591,.416,.397,.369,.363),W(t,-.311,2.054,.395,-.311+e*.77,1.428,.395,.076,fn),De(t,1.039,0,e*.412,e===1?1.064:1.283,1),Tt(t,-.31+e*.821,0,.717,.186);d(t,-.311,.794,.532,1.931,.103,.301,mr),ot(12,e=>d(t,-.311+e*.159,.918,.666,.085,.237,.048,fn)),d(t,-.311,1.029,.666,1.933,.055,.083,Pa),pc(t,-.873,1.891,-.545,hc)});function Hd(t,e,n,i,r,a,s,o=.812){d(t,e,o*.5,n,i,o,r,a),d(t,e,.095,n,i+.041,.167,r+.041,mr),un(t,e,o-.018,n,i+.131,.483,r+.164,s),Qe(t,e,.028,n+r*.5,.324,.522,0,fn);for(let l of Vt)St(t,e+l*i*.31,o*.512,n+r*.5,.235,.272),St(t,e+l*i*.5,o*.512,n,.333,.297,Yi*l),d(t,e+l*(i*.5-.027),o*.502,n+r*.5,.08,o,.069,Dt),W(t,e,o+.488,n+r*.5+.086,e+l*(i*.5+.095),o-.042,n+r*.5+.086,.051,Dt);Xi(t,e,o+.171,n+r*.5+.091,.119,Dt),Xi(t,e,o+.171,n+r*.5+.121,.085,Fd),mt(t,e,.5*(1+n+r*.5),.472,1-n-r*.5)}function Dh(t,e,n,i){ot(5,r=>d(t,e+r*i/4,.161,n,.074,.322,.074,Dt));for(let r of[.112,.266])d(t,e,r,n,i,.059,.051,mr)}ti("farmglass","\u6668\u9732\u6E29\u5BA4",2,2,t=>{mt(t,0,0,1.779,1.825);for(let e of Vt){let n=e*.412;d(t,n,.351,-.23,.787,.635,1.13,_s),d(t,n,.119,-.23,.814,.188,1.16,Ca),un(t,n,.651,-.23,.845,.345,1.172,"#b5efeb");for(let i of Vt)ot(5,r=>{let a=-.229+r*.291;d(t,n+i*.411,.423,a,.045,.548,.045,Dt),W(t,n+i*.417,.675,a,n,1.026,a,.047,Dt)}),St(t,n+i*.173,.439,.356,.283,.439,0,Dt,_s,!1);d(t,n,1.018,-.23,.051,.059,1.229,Ca),d(t,n,.084,.666,.695,.137,.432,ca);for(let i of Vt)ot(3,(r,a)=>Jt(t,n+r*.202,.149,.66+i*.088,[rn,Bt,pr][a],.109))}});ti("barn","\u7EA2\u5C4B\u9876\u8C37\u4ED3",3,2,t=>{mt(t,-.34,.627,1.214,.746);let e=C(t,-.348,0,-.237);d(e,0,.496,0,1.608,.992,1.167,zs),Le(e,0,.976,0,1.611,.584,1.169,rn,.985,1.169),un(e,0,1.541,0,.994,.271,1.171,rn),ot(12,n=>d(e,n*.132,.51,.585,.026,.968,.019,rn)),d(e,0,.409,.62,.907,.808,.059,Dt),d(e,0,.392,.654,.827,.781,.032,rn);for(let n of Vt){let i=n*.21;for(let r of Vt)W(e,i-r*.183,.036,.68,i+r*.183,.75,.68,.045,Dt);d(e,n*.765,.497,.573,.103,1.009,.113,Dt),d(e,n*.667,1.267,0,.754,.091,1.411,Xa,0,0,-n*1.063),d(e,n*.241,1.709,0,.647,.099,1.426,Xa,0,0,-n*.486),W(e,n*.844,.953,.722,n*.503,1.577,.722,.067,Dt),W(e,n*.503,1.577,.722,0,1.839,.722,.067,Dt),ot(2,r=>St(e,n*.809,.568,r*.538,.321,.337,n*Yi))}d(e,0,.405,.683,.046,.804,.038,Dt),d(e,0,.973,.607,1.697,.083,.078,Dt),St(e,0,1.283,.593,.391,.369),k(t,.909,.981,-.332,.407,.407,1.962,mr,16),ot(5,n=>k(t,.909,.996+n*.452,-.332,.425,.425,.057,zs,16)),B(t,.909,1.957,-.332,.449,.383,.447,fa,1),k(t,.909,1.97,-.332,.444,.444,.098,Xa,16);for(let n of Vt)Xi(t,.879+n*.202,.2,.543,.201,Bt,.431,10);Xi(t,.879,.536,.543,.201,"#ffcf57",.425,10),Dh(t,.977,.873,.849)});ti("dairy","\u767D\u4E91\u5976\u725B\u573A",3,2,t=>{Hd(t,-.575,-.237,1.414,1.074,Dt,fa,.929);for(let n of Vt){let i=-.369+n*.284;k(t,.52,.462,i,.268,.268,.852,Gi),k(t,.52,.916,i,.126,.268,.139,Gi),k(t,.52,1.042,i,.136,.136,.125,fa),k(t,.52,.654,i,.274,.274,.189,_s)}Dh(t,.66,.826,1.447);let e=C(t,.721,.023,.346,-.281);d(e,0,.242,0,.512,.281,.258,Gi);for(let n of Vt){for(let i of Vt)d(e,n*.183,.089,i*.081,.088,.176,.09,Pa);B(e,n*.116,.284,.128,.091,.101,.025,Tr),d(e,.253,.425,n*.15,.108,.065,.111,Pa)}d(e,.262,.368,0,.214,.24,.241,Dt),d(e,.364,.343,0,.098,.12,.222,pr),B(e,.333,.419,.117,.021,.023,.026,Tr),De(t,1.112,0,-.545,.901),Tt(t,-1.145,0,.579,.233)});ti("orchard","\u7EA2\u82F9\u679C\u679C\u56ED",3,3,t=>{Hd(t,-.647,-.771,1.237,.943,"#ffc875",rn),mt(t,-.633,1.151,.482,.673),$r(t,-.647,.713,-.269,1.176,Ca,.285,7);let e=(n,i,r)=>{k(t,n,r*.346,i,.058,.081,r*.691,fn,8),B(t,n,r*.753,i,.396,.42,.41,Ca),B(t,n-.091,r*.912,i-.065,.318,.262,.308,al),ot(7,a=>B(t,n+.361*Math.sin(a*1.87),r*.79+Math.sin(a*4)*.191,i+.361*Math.cos(a*1.87),.07,.075,.069,rn))};ot(3,(n,i)=>e(.978,n*.923,1.131+i%2*.215)),e(.189,-.951,1.472),e(.191,.14,1.172),e(-1.065,.636,1.03),ot(2,n=>Bd(t,.169,.738+n*.299,rn)),Dh(t,.63,1.377,1.387),Dh(t,-1.104,1.377,.543)});ti("millhouse","\u6EAA\u6D41\u78E8\u574A",3,2,t=>{Hd(t,-.494,-.193,1.511,1.089,mr,zs,1.154),pc(t,-.856,1.528,-.467),d(t,-.494,.81,.376,1.521,.094,.073,fn),mt(t,.808,0,1.008,1.966,_s,.043);for(let n of Vt)d(t,.817+n*.507,.088,0,.086,.169,1.962,hc);k(t,.567,.659,.02,.081,.081,.781,Pa,10,0,Yi);let e=Fe(C(t,.779,.659,.022),"x",.394);for(let n of Vt)ae(e,n*.156,0,0,.544,.046,fn,24,0,Yi),ot(5,i=>d(e,n*.156,0,0,.045,1.107,.063,ca,0,i*rf/5));ot(16,n=>d(e,0,.559*Math.sin(n*rf/8),.559*Math.cos(n*rf/8),.45,.054,.113,fn,0,-n*rf/8)),k(e,.212,0,0,.12,.12,.078,Bt,8,0,Yi),Tt(t,-1.067,0,.673,.229)});ti("vineyard","\u5C71\u9E93\u8461\u8404\u5E84\u56ED",3,3,t=>{Hd(t,-.607,-.824,1.347,.939,mr,Ah,1.208),mt(t,-.607,1.218,.497,.531),$r(t,-.607,.831,-.328,1.418,Ah),pc(t,-.977,1.591,-.923);for(let e of[.287,1.038])mt(t,e,.234,.556,2.332,"#a76f42"),d(t,e,.43,.111,.092,.083,2.436,fn),ot(5,(n,i)=>{let r=.14+n*.503;d(t,e,.266,r,.088,.538,.079,fn),B(t,e,.522,r,.269,.201,.353,i%2?Ca:al);for(let a of Vt)B(t,e+a*.14,.398,r+.178,.105,.152,.093,Ah)});ot(3,e=>{let n=.57+e*.465;k(t,-1.103,.241,n,.202,.202,.464,ca,10);for(let i of Vt)k(t,-1.103,.244+i*.15,n,.211,.211,.046,Pa,10)})});ti("apiary","\u91D1\u871C\u8702\u573A",3,2,t=>{Hd(t,-.673,-.263,1.213,.965,"#ffd25e",uc),ot(5,(e,n)=>Jt(t,-1.21+e*.05,.026,.539+e*.149,n%2?Bt:Gi,.132));for(let e of Vt)ot(2,(n,i)=>{let r=.735+n*.723,a=e*.416;d(t,r,.103,a,.52,.199,.472,fn),ot(3,(s,o)=>d(t,r,.386+s*.151,a,.496,.132,.452,o%2?Dt:Bt)),Le(t,r,.59,a,.639,.19,.582,i?uc:Ca,.203,.161),d(t,r,.251,a+.228,.207,.055,.084,Pa),d(t,r,.217,a+.281,.278,.034,.184,ca)});d(t,-.681,.936,.304,.069,.19,.231,fn);for(let e of Vt)B(t,-.681+e*.115,1.097,.37,.131,.151,.049,Gi);k(t,-.68,.967,.409,.134,.134,.295,Bt,10,0,Yi),k(t,-.68,.967,.41,.14,.14,.081,Pa,10,0,Yi)});var V9=[["hall","\u5E02\u653F\u5385",3,3],["school","\u5411\u9633\u5C0F\u5B66",3,3],["fire","\u6D88\u9632\u7AD9",3,2],["police","\u8B66\u5BDF\u5C40",2,2],["hospital","\u6D77\u6E7E\u533B\u9662",3,3],["clinic","\u5BB6\u5EAD\u8BCA\u6240",2,2],["library","\u7EA2\u7816\u56FE\u4E66\u9986",3,2],["post","\u90AE\u653F\u5C40",2,2],["kindergarten","\u5F69\u8679\u5E7C\u513F\u56ED",3,2],["college","\u5E38\u9752\u85E4\u5B66\u9662",4,3],["museum","\u81EA\u7136\u535A\u7269\u9986",3,3],["gallery","\u73B0\u4EE3\u7F8E\u672F\u9986",3,2],["theater","\u7687\u5BB6\u5267\u9662",3,2],["cinema","\u661F\u5149\u5F71\u9662",2,2],["music","\u97F3\u4E50\u6559\u5BA4",2,2],["station","\u4E2D\u592E\u706B\u8F66\u7AD9",4,3],["bus","\u516C\u4EA4\u603B\u7AD9",3,2],["court","\u5730\u65B9\u6CD5\u9662",3,2],["bank","\u5C0F\u9547\u94F6\u884C",2,2],["bath","\u6E29\u6CC9\u6D74\u573A",3,2],["pool","\u9732\u5929\u6CF3\u6C60",3,3],["gym","\u4F53\u80B2\u9986",3,2],["waterworks","\u4F9B\u6C34\u7AD9",2,2],["recycle","\u8D44\u6E90\u56DE\u6536\u7AD9",3,2],["power","\u592A\u9633\u80FD\u7535\u7AD9",3,2],["radio","\u5E7F\u64AD\u7535\u53F0",2,2]],he="#fff4d9",Wi="#fffdf6",qt="#ffb73c",ni="#258aa0",zt="#344766",nr="#456782",O9="#344156",di="#ec5641",mc="#b33932",Ra="#b43354",wr="#ca674e",da="#ffd08a",ua="#2f6082",sl="#74cddd",e5="#b8eced",Ms="#22969b",zr="#d7c6ad",ol="#c89678",Vi="#8e4932",$9="#7ca770",ll="#59ae65",Eo="#ffcf42",t5="#233449",ut=Math.PI/2,Ht=[-1,1],n5=V9.map(([t,e,n,i])=>({id:t,name:e,w:n,d:i,build(r){z9(r,t,n,i)}}));function z9(t,e,n,i){let r=(...c)=>d(t,...c),a=(...c)=>k(t,...c),s=(...c)=>W(t,...c),o=(c,g,S,y,I,O=16)=>a(c,g,S,y,y,.035,I,O,ut),l=(c,g,S,y,I)=>B(t,c,g,S,y,y,y,I),f=(c="#ead6b8")=>mt(t,0,0,n-.09,i-.09,c,.032),u=c=>Ht.forEach(c),h=(c,g,S)=>{for(let y=0;y<c;y++)S((y-(c-1)*.5)*g,y)};function p(c,g,S,y=.36,I=.165,O=3){for(let X=0;X<O;X++)r(c,.034+(X+.5)*I/O,g+y*(O-X)/(O*2),S-.074*X,I/O,y*(O-X)/O,X===O-1?he:zr)}function m(c,g,S,y,I,O,X=he,Z=zr){r(c,.02+I/2,g,S,I,y,O),r(c,.075,g,S+.044,.116,y+.044,Z),r(c,I-.036,g,S+.085,.09,y+.085,X)}function _(c,g,S,y,I,O,X,Z=y*.52,J=.05){r(c,g+.022,S,y,.058,I,zt),Le(t,c,g+.048,S,y,O,I,X,Z,J),r(c,g+.054+O,S,Z+.028,.04,J+.028,X)}function M(c,g,S,y,I,O=.225,X=.32,Z=0,J=he,me=ua,Ee=!0){h(y,I,we=>St(t,c+we*Math.cos(Z),g,S-we*Math.sin(Z),O,X,Z,J,me,Ee))}function b(c,g,S,y,I,O=1){let X=S/I,Z=y/O;for(let J=0;J<O;J++)h(I,X,me=>{let Ee=Z*(J+.54),we=X*.6,ye=Math.min(.61,Z*.49);r(c+me,Ee,g-.01,we+.044,ye+.06,.032,he),r(c+me,Ee,g-.027,we,ye,.022,ua),r(c+me,Ee-ye*.5,g-.036,we+.082,.042,.07,he)})}function x(c,g,S,y,I,O=5,X=0,Z=he){let J=C(t,c,g,S,X);d(J,0,0,.008,y,I,.03,ua),d(J,0,-I*.13,.024,y,I*.69,.015,sl),d(J,0,-I*.53,.028,y+.045,.036,.07,Z);for(let me=0;me<=O;me++)d(J,y*(me/O-.5),0,.039,.036,I,.034,Z)}function v(c,g,S,y=.25,I=.43,O=he,X=ua,Z=0){let J=C(t,c,g,S,Z);k(J,0,I-y/2,0,y/2,y/2,.046,O,12,ut),d(J,0,(I-y/2)/2,0,y,I-y/2,.046,O),k(J,0,I-y/2,.012,y/2-.03,y/2-.03,.04,X,12,ut),d(J,0,(I-y/2)/2+.012,.013,y-.06,I-y/2-.018,.04,X),d(J,0,I-y/2,.035,y,.023,.021,O),d(J,0,I/2,.036,.021,I-.03,.021,O),d(J,0,.012,.027,y+.03,.034,.066,O)}function E(c,g,S,y,I=0){let O=C(t,c,g,S,I);[zt,qt,"#fff2c1"].forEach((X,Z)=>k(O,0,0,.018*Z,y*(1-Z*.1),y*(1-Z*.1),.04,X,24,ut));for(let X=0;X<12;X++){let Z=X*Math.PI/6;d(O,.67*y*Math.sin(Z),.67*y*Math.cos(Z),.061,.087*y,(X%3?.12:.19)*y,.016,zt,0,0,-Z)}W(O,0,0,.07,.45*y,.39*y,.07,y*.103,zt),W(O,0,0,.07,-.38*y,.1*y,.07,y*.123,zt),k(O,0,0,.084,.1*y,.1*y,.02,qt,10,ut)}function A(c,g,S,y,I,O=4,X=.056,Z=he){h(O,y/(O-1),J=>{a(c+J,g+I/2,S,X*.84,X,I,Z,10);for(let me of[!1,!0])r(c+J,g+(me?I-.035:.035),S,X*2.6,.07,X*2.6,Z),a(c+J,g+(me?I-.09:.09),S,X*1.13,X*1.13,.044,Z,10)})}function F(c,g,S,y,I,O,X=da,Z=ni){un(t,c,g,S,y,I,O,X),r(c,g,S,y+.05,.069,O+.05,he);for(let J of Ht)s(c+J*(y/2+.025),g,S,c,g+I+.023,S,.053,Z,O+.075)}function R(c,g,S,y=.72,I=di){a(c,g+y*.5,S,.013,.021,y,he,8),l(c,g+y,S,.036,qt),r(c+y*.147,g+y*.843,S,y*.29,y*.195,.025,I,-.16),r(c+y*.36,g+y*.793,S,y*.155,y*.17,.022,I,.3)}function U(c,g,S,y=.155){r(c,g,S,y*2,y*.67,.062,di),r(c,g,S,y*.67,y*2,.061,di)}function V(c,g,S=1,y=2){r(c,.067,g,.31,.092,.31,he),r(c,.118,g,.265,.024,.265,Vi),De(t,c,.121,g,S,y)}function T(c,g,S=.54){r(c,.085,g,S,.115,.23,zr),h(3,S*.28,(y,I)=>{Tt(t,c+y,.12,g,.113,I%2?ll:$9),Jt(t,c+y,.227,g+.037,I%2?Eo:di,.067)})}switch(e){case"hall":{f("#eedab6"),mt(t,0,1.273,1.29,.428,"#dcad86",.041),mt(t,0,1.273,1.16,.401,he,.047),m(0,-.27,2.51,1.29,1.27,da,he,ol),b(0,-.915,.967,1.27,3,2),r(0,.694,-.27,2.57,.076,1.354,he),_(0,1.27,-.27,1.463,1.37,.393,ni,.965,.107),u(c=>{let g=.909*c;m(g,-.2,.79,1.61,1.36,"#ffcf86",he,ol),b(g,-1.005,.724,1.36,2,2),_(g,1.36,-.2,.916,1.72,.418,"#197d91",.203,1.03),r(g,.704,-.2,.835,.084,1.655,he);for(let S of Ht)r(g+S*.343,.72,.605,.078,1.18,.072,he);for(let S of[.18,.778])h(2,.29,y=>v(g+y,S,.606,.23,.426)),M(c*1.304,S+.217,-.2,4,.389,.226,.377,c*ut);r(g,1.617,.422,.259,.212,.171,he),St(t,g,1.614,.508,.168,.161,0,he,ua,!1),F(g,1.72,.422,.291,.113,.214,he,zt),r(g,1.796,-.653,.15,.473,.174,wr),r(g,2.037,-.653,.199,.063,.217,he),r(g,2.074,-.653,.131,.015,.149,zt),V(c*1.195,.954,1.055),T(c*.834,1.292,.548),a(c*.735,.446,.89,.018,.033,.803,zt,8),a(c*.735,.834,.89,.076,.036,.066,qt,8),l(c*.735,.924,.89,.091,"#fff09d")}),p(0,.61,1.39,.537,.205,4),r(0,.129,.485,1.27,.21,.399,zr),r(0,.811,.466,.934,1.197,.27,he),v(0,.234,.604,.503,.715,qt,Vi),M(0,1.148,.604,3,.251,.19,.243),A(0,.22,.822,1.047,1.173,4,.061),r(0,1.365,.704,1.294,.126,.473,ol),r(0,1.376,.711,1.303,.083,.497,he),F(0,1.441,.641,1.332,.333,.708,da,ni),o(0,1.565,1.012,.106,he),o(0,1.565,1.04,.078,qt,8),r(0,1.988,-.048,.765,.983,.765,"#ffda97"),r(0,1.784,-.048,.857,.107,.857,he);for(let c of Ht)for(let g of Ht)r(c*.361,2.132,-.048+g*.361,.079,.651,.079,he);for(let c=0;c<4;c++)E(.387*Math.sin(ut*c),2.122,-.048+.387*Math.cos(ut*c),.271,ut*c);r(0,2.435,-.048,.842,.088,.842,he),r(0,2.502,-.048,.896,.065,.896,qt),_(0,2.517,-.048,.929,.929,.358,ni,.471,.471),a(0,2.959,-.048,.274,.285,.074,qt,8),a(0,3.098,-.048,.211,.221,.226,zt,8);for(let c=0;c<8;c++)a(.207*Math.cos(c*ut/2),3.098,-.048+.207*Math.sin(c*ut/2),.027,.029,.25,he,6);a(0,3.229,-.048,.273,.27,.056,he,8),a(0,3.423,-.048,.046,.316,.342,ni,8),l(0,3.62,-.048,.072,qt),R(0,3.627,-.048,.578);break}case"school":{f("#ead7ae"),m(0,-.467,2.611,1.111,1.282,"#ffdc92",he,wr),b(0,-1.023,2.494,1.28,6,2),r(0,.701,-.467,2.649,.076,1.156,wr),_(0,1.28,-.467,2.803,1.269,.422,di,1.885,.034),u(c=>{for(let g of[.408,.992])M(.885*c,g,.089,3,.278,.215,.346),M(1.306*c,g,-.467,3,.313,.209,.346,c*ut);r(c*1.243,.661,.087,.101,1.232,.102,wr),De(t,c*1.077,.032,.534,.857,0),T(c*1.097,1.192,.641)}),m(0,.084,.857,.684,1.575,wr),F(0,1.561,.04,1.035,.377,.962,he,mc),E(0,1.311,.428,.227),x(0,.849,.428,.68,.195,4),Qe(t,0,.166,.427,.4,.495,0,Ms),r(0,.692,.541,.729,.092,.36,he),p(0,.438,.923,.335,.132),R(0,1.952,.022,.707);for(let c=0;c<3;c++)r(0,.046,.913+.235*c,.657,.036,.201,he);u(c=>h(6,.119,(g,S)=>{let y=c*(.862+g);r(y,.193,1.393,.067,.322,.064,he),a(y,.388,1.393,0,.05,.08,S%2?di:Eo,4),S||r(c*.863,.221,1.371,.724,.05,.05,wr)}));break}case"fire":{f(),m(-.36,-.202,1.902,1.306,1.305,di,he,zt),b(-.36,-.855,1.781,1.289,4,2),b(.925,-.854,.71,2.091,2,3);for(let c of[.451,1.074])M(-1.313,c,-.202,3,.368,.231,.329,-ut);r(-.36,.884,-.202,1.963,.061,1.371,he),_(-.36,1.305,-.202,2.03,1.431,.213,mc,1.639,.992),h(3,.592,(c,g)=>{let S=c-.36;r(S,.438,.46,.529,.76,.062,he),r(S,.42,.484,.46,.745,.042,zt);for(let y=0;y<7;y++)r(S,.113+y*.094,.506,.411,.082,.032,y===4?ua:"#d74937");h(3,.136,y=>r(S+y,.489,.532,.115,.079,.02,sl)),r(S,.046,.75,.092,.032,.283,Eo),M(S,1.079,.451,2,.236,.193,.231)}),m(.925,-.193,.79,1.322,2.125,wr);for(let c=0;c<3;c++)M(1.32,.383+c*.53,-.184,3,.404,.218,.323,ut),c>0&&M(.925,.383+c*.53,.469,2,.309,.213,.321);Qe(t,.925,.09,.469,.335,.497,0,zt),r(.925,.649,.529,.704,.084,.271,he),r(.925,1.731,-.193,.932,.104,1.448,he),x(.925,1.924,.473,.699,.208,4),x(1.326,1.924,-.192,1.246,.208,6,ut),_(.925,2.121,-.193,.974,1.467,.326,di,.11,.696),a(.925,2.553,.062,.087,.097,.119,qt,10),l(.925,2.633,.062,.085,di);for(let c of[-.134,.091])r(-.36,1.665,c,1.546,.047,.046,he);h(10,.153,c=>r(c-.36,1.662,-.021,.031,.028,.22,zr));break}case"police":{f("#becbd0"),m(0,-.18,1.64,1.26,1.38,"#c3dee5",zt),b(0,-.81,1.537,1.343,4,2);for(let c of[.39,1])M(.82,c,-.18,3,.352,.22,.311,ut,he),M(-.82,c,-.18,3,.352,.22,.311,-ut,he);x(0,.998,.451,1.5,.32,7),r(0,.693,-.18,1.7,.094,1.316,zt),r(-.43,.8,.49,.527,1.53,.299,zt),r(-.43,1.57,.49,.589,.086,.338,he),o(-.43,1.19,.643,.201,qt,6),o(-.43,1.19,.659,.135,zt,6),o(-.43,1.19,.675,.088,Eo,6),x(.33,.355,.456,.79,.524,4),r(.323,.695,.607,1,.104,.427,"#2367bf"),p(.311,.463,.892,.376,.068,2),r(0,1.457,-.191,1.347,.139,.937,nr);for(let c of Ht)a(-.43+c*.132,1.842,-.29,.012,.024,c<0?.989:.713,zt,6);T(-.578,.801);break}case"hospital":{f("#d7e2de");for(let[c,g,S,y,I]of[[-.413,-.469,1.798,1.439,4],[.751,.073,1.097,1.813,3]]){m(c,g,S,y,.555*I,Wi,he,Ms);for(let O=0;O<I;O++){x(c,.322+O*.555,g+y*.5,S-.133,.285,Math.round(S*4),0,Wi),x(c,.322+O*.555,g-y*.5,S-.133,.285,Math.round(S*4),2*ut,Wi);for(let X of Ht)x(c+X*S/2,.322+O*.555,g,y-.137,.284,6,X*ut,Wi)}r(c,.555*I+.02,g,S+.098,.088,y+.085,Ms),r(c,.555*I+.08,g,S-.055,.066,y-.054,"#dfeced")}a(-.46,2.357,-.463,.611,.611,.081,nr,24),ae(t,-.46,2.401,-.463,.462,.028,Wi,24,ut);for(let c of Ht)r(-.46+.156*c,2.407,-.463,.077,.026,.484,Wi);r(-.46,2.409,-.463,.329,.026,.066,Wi),m(-.125,.221,.606,.678,2.355,Wi,Ms),U(-.127,1.961,.575,.227),x(-.129,1.199,.56,.453,.689,3),x(-.127,.342,.564,.524,.531,3),r(-.235,.714,.696,1.448,.094,.916,Wi),r(-.235,.719,1.133,1.455,.082,.088,Ms);for(let c of Ht)a(-.235+c*.636,.36,1.036,.035,.042,.69,Wi);T(.843,1.274,.741),V(-1.199,1.064),V(-1.199,.51,.764);break}case"clinic":{mt(t,0,.643,.743,.68),m(0,-.186,1.598,1.131,.813,"#89d7c7"),b(0,-.752,1.44,.812,3),_(0,.813,-.186,1.793,1.292,.435,ni);for(let c of Ht)St(t,c*.581,.439,.381,.293,.376),M(c*.799,.426,-.185,2,.432,.29,.31,c*ut),Tt(t,c*.635,.01,.651,.204),Jt(t,c*.576,.131,.761,Eo,.117);m(0,.315,.724,.524,.85,Wi),F(0,.88,.243,.919,.512,.844,he,Ms),U(0,1.056,.684,.129),Qe(t,0,.126,.578,.339,.554,0,ni),p(0,.59,.756,.291,.094);break}case"library":{f(),m(0,-.198,2.647,1.237,1.391,wr,he,ol),b(0,-.817,2.504,1.308,6);for(let c of Ht)h(2,.361,g=>v(.855*c+g,.243,.425,.299,.941)),h(3,.372,g=>v(c*1.324,.243,g-.199,.296,.937,he,ua,c*ut)),T(c*.914,.709,.782);_(0,1.39,-.198,2.792,1.381,.314,nr,2.141,.472),r(0,.809,.466,.952,1.409,.308,he),v(0,.153,.623,.481,.746,ol,Vi),p(0,.622,.971,.309,.127),F(0,1.508,.262,1.107,.367,.827,da,nr);for(let c of Ht)r(.157*c,1.23,.667,.337,.065,.132,Vi,0,0,c*.3),r(.156*c,1.314,.667,.302,.121,.121,zr,0,0,c*.3),r(.156*c,1.377,.667,.302,.028,.121,Wi,0,0,c*.3);break}case"post":{f(),m(0,-.161,1.591,1.258,1.073,"#ffbf40",he,wr),b(0,-.79,1.483,1.061,3),M(-.797,.489,-.161,3,.364,.237,.482,-ut),_(0,1.067,-.157,1.774,1.39,.534,di,.998,.064),M(.797,.489,-.161,3,.364,.237,.482,ut),Qe(t,-.345,.103,.471,.335,.558,0,Vi),p(-.345,.467,.653,.355,.076,2),x(.333,.442,.471,.632,.398,3),r(.009,.725,.523,1.557,.067,.191,mc),r(-.313,1.031,.52,.634,.438,.117,wr),r(-.313,1.031,.581,.541,.351,.042,he);for(let c of Ht)s(-.313+c*.264,1.18,.621,-.313,.979,.623,.032,mc);a(.493,.263,.722,.143,.143,.439,di),a(.493,.48,.722,.164,.161,.058,mc),r(.493,.39,.863,.168,.061,.021,O9),r(.522,1.481,-.346,.18,.535,.198,wr),r(.522,1.778,-.346,.209,.077,.223,he);break}case"kindergarten":{f("#f6db98");let c=[di,qt,ll,ni,Ra];h(3,.852,(g,S)=>{let y=[.751,1.003,.811][S],I=c[S];m(g,-.166,.824,1.134,y,[da,he,e5][S]),b(g,-.733,.705,.808,2),F(g,y,-.166,.806,.406,1.315,he,I),o(g,y+.129,.506,.089,I),S!==1?M(g,.392,.406,2,.331,.274,.358,0,I,ua):(Qe(t,g,.116,.406,.367,.556,0,di,qt),p(g,.409,.881,.37,.09),o(g,.831,.42,.108,Eo));for(let O of Ht){let X=S===1?.884:.692;a(g+.338*O,X*.5,.48,.074,.074,X,c[S+1+O],8),a(g+.338*O,X+.086,.48,0,.079,.176,da,8)}});for(let g of Ht)M(1.264*g,.418,-.143,3,.331,.228,.294,ut*g),h(7,.118,(S,y)=>r(g*.927+S,.184,.861,.093,.241+.038*(y%2),.066,c[y%5])),r(g*.927,.194,.824,.819,.041,.045,he);break}case"college":{f(),m(0,-.495,3.558,1.37,1.643,wr),b(0,-1.18,3.41,1.65,8,2),_(0,1.643,-.495,3.686,1.491,.46,zt,3.13,.1),r(0,.844,-.495,3.609,.065,1.423,he);for(let c of Ht){for(let S of[.153,.924])h(2,.291,y=>v(.825*c+y,S,.192,.252,.557)),M(1.779*c,S+.287,-.491,4,.326,.205,.459,c*ut);let g=1.452*c;m(g,.132,.779,.844,2.111,wr);for(let S of[.191,.822,1.459])h(2,.282,y=>v(g+y,S,.556,.221,.476)),M(g+.39*c,S+.239,.137,2,.328,.219,.418,ut*c);_(g,2.113,.131,.917,.978,.746,zt,.052,.052),l(g,2.954,.132,.074,qt),De(t,g,.03,1.026,1.133,2),T(c*.968,1.236,.508)}m(0,.126,1.049,1.113,1.987,"#be5c44"),F(0,1.98,.098,1.229,.608,1.377,he,zt),v(0,.228,.687,.689,1.102,he,Vi),M(0,1.601,.687,3,.264,.212,.396),o(0,2.184,.788,.163,qt,6),o(0,2.184,.802,.118,zt,6),R(0,2.597,.231,.823,Ra),p(0,.694,1.231,.529,.201,4);break}case"museum":case"court":{let c=e==="museum",g=c?-.34:-.217,S=c?1.569:1.213,y=g+S/2;f("#e3d8c4"),m(0,g,2.618,S,1.332,c?"#e5b295":zr,he,ol),b(0,g-S*.5,2.499,1.346,6),_(0,1.332,g,2.736,S+.118,.298,c?ni:nr,2.254,S-.345),r(0,.285,g,2.684,.122,S+.067,he);for(let I of Ht)h(2,.309,O=>v(O+.969*I,.395,y,.239,.716)),h(4,S/4.32,O=>v(I*1.311,.395,g+O,.24,.716,he,ua,I*ut)),T(1.089*I,y+.375,.539);if(r(0,.707,y+.027,1.206,.941,.106,he),Qe(t,0,.245,y+.084,.454,.703,0,Vi,zr),A(0,.224,y+.248,1.334,.967,6,.068),r(0,.135,y+.182,1.558,.205,.451,he),r(0,1.214,y+.187,1.612,.155,.484,he),F(0,1.315,y+.081,1.74,.487,.824,c?da:ol,he),o(0,1.49,y+.504,.119,qt,10),p(0,y+.363,1.796,c?.557:.212,.217,4),c){a(0,1.73,g,.564,.637,.384,he,20);for(let I=0;I<16;I++)r(.567*Math.sin(I*Math.PI/8),1.767,g+.567*Math.cos(I*Math.PI/8),.084,.181,.041,ua,I*Math.PI/8);a(0,1.917,g,.666,.666,.09,qt,24),B(t,0,1.944,g,.672,.566,.672,ni,1),a(0,2.524,g,.078,.16,.19,he,12),l(0,2.682,g,.081,qt)}else r(0,1.685,g,1.624,.11,.784,he),r(0,1.786,g,1.459,.087,.619,nr),R(0,1.799,g,.952);break}case"gallery":{f("#ced5cc"),m(-.571,-.123,1.529,1.367,.798,nr,Wi),x(-.571,.41,-.807,1.314,.441,5,2*ut),x(.674,.558,-.843,1.066,.528,4,2*ut),x(-1.336,.42,-.122,1.238,.516,5,-ut),x(-.573,.414,.56,1.36,.562,6),r(-.529,1.127,-.146,1.643,.709,1.5,Wi,-.079),r(-.529,1.479,-.146,1.462,.027,1.313,zr,-.079),h(4,.269,c=>r(c-.498,1.512,-.136,.163,.073,1.023,sl,-.079)),m(.674,-.396,1.214,.895,1.029,ni,Wi),x(1.282,.558,-.396,.756,.708,4,ut),x(.707,.558,.052,.934,.708,5),r(.654,1.177,-.396,1.369,.352,1.063,Wi),r(-.587,.789,.581,1.519,.064,.413,"#ef7954"),a(.793,.113,.493,.403,.423,.157,he,10),ae(t,.746,.59,.503,.393,.087,di,16,0,-.605,-.661),ae(t,.897,.887,.424,.311,.074,qt,16,0,.65,-.912),l(.787,.877,.436,.119,zt),V(-1.208,.771,.741);break}case"theater":{f("#efc49b"),m(0,-.219,2.559,1.16,1.436,"#dd7559"),b(0,-.799,2.465,1.397,6),_(0,1.431,-.219,2.698,1.21,.561,Ra,2.211,.417);for(let c of Ht){let g=c*1.024;a(g,.806,.343,.376,.376,1.505,da);for(let S=-1;S<=2;S++){let y=S*.684*c;v(g+.368*Math.sin(y),.453,.343+.368*Math.cos(y),.214,.767,he,Ra,y)}a(g,1.428,.343,.423,.421,.102,he),a(g,1.569,.343,.319,.449,.224,Ra,12),a(g,1.816,.343,.08,.329,.284,mc),l(g,2.027,.343,.082,qt),M(1.279*c,.744,-.391,2,.397,.241,.526,c*ut)}h(3,.358,c=>v(c,.107,.367,.326,.523,he,Vi)),r(0,.742,.509,1.426,.08,.542,qt),r(0,.803,.509,1.372,.084,.498,Ra),h(11,.123,c=>l(c,.801,.779,.033,he)),A(0,.841,.492,1.169,.584,6,.044),r(0,1.429,.468,1.465,.163,.281,he),F(0,1.542,.102,1.476,.459,1.104,da,qt),o(0,1.703,.679,.128,Ra),mt(t,0,.697,.531,.57,Ra,.047);break}case"cinema":{f(),m(0,-.166,1.653,1.298,1.305,"#378e9e",he),b(0,-.815,1.481,1.221,4),x(0,.416,.489,1.158,.483,5);for(let c of Ht)r(.704*c,.833,.476,.148,1.41,.15,qt),r(.716*c,.854,.537,.052,1.478,.059,he),h(3,.369,(g,S)=>{r(.839*c,.712,g-.132,.052,.616,.29,he),r(.864*c,.709,g-.132,.043,.561,.233,[Ra,zt,qt][S]),l(.887*c,.741,g-.123,.089,he)});for(let c=0;c<3;c++)r(0,1.385+c*.143,.404,1.313-c*.239,.181,.257,c%2?qt:Ms);r(0,1.463,.535,.537,1.103,.161,Ra);for(let c of Ht)r(.203*c,1.461,.628,.036,1.033,.026,qt);o(0,1.513,.64,.153,Eo,5),o(0,1.513,.66,.072,he,5),r(0,.771,.628,1.756,.25,.594,di),r(0,.771,.881,1.736,.14,.124,he);for(let c of Ht)h(15,.108,g=>l(g,.77+c*.106,.933,.028,Eo));mt(t,0,.654,.841,.596,Ra,.047);break}case"music":{f(),m(0,-.166,1.61,1.27,1.218,"#d99ab9",he,Ra),b(0,-.801,1.494,1.238,4),F(0,1.223,-.161,1.782,.592,1.458,"#f4dba1",Ra);for(let c of Ht)h(3,.351,g=>v(.806*c,.299,g-.173,.293,.663,he,zt,c*ut)),v(.534*c,.243,.477,.291,.638),Tt(t,c*.654,0,.725,.165);v(0,.114,.477,.428,.629,he,Vi),p(0,.481,.716,.377,.093),h(13,.11,c=>r(c,.993,.523,.102,.243,.085,Wi)),h(12,.11,(c,g)=>{[2,6,9].includes(g)||r(c,1.046,.582,.053,.137,.065,t5)});for(let c of Ht)B(t,.127*c-.047,1.349+c*.042,.616,.093,.069,.032,zt),r(.127*c+.011,1.489+c*.042,.608,.043,.31,.037,zt);s(-.134,1.582,.606,.154,1.668,.606,.067,zt);break}case"station":{f("#dec6a4"),h(2,.548,c=>{h(17,.229,g=>r(g,.053,c-.897,.084,.04,.439,Vi));for(let g of Ht)r(0,.092,c-.897+g*.143,3.976,.043,.047,nr)}),h(7,.486,c=>{for(let g of Ht)a(c,.57,-.909+g*.483,.033,.043,1.078,Ms,8)});for(let c=0;c<12;c++){let g=ut*((c+.5)/6-1);r(0,1.075+.526*Math.cos(g),-.906+.526*Math.sin(g),3.651,.036,.144,sl,0,g)}b(0,-.395,3.364,1.021,8),h(9,.441,c=>{for(let g=0;g<12;g++){let S=ut*((g+.5)/6-1);r(c,1.074+.542*Math.cos(S),-.906+.542*Math.sin(S),.069,.052,.154,ni,0,S)}});for(let c of Ht)r(0,1.09,-.906+c*.511,3.712,.072,.072,he);m(0,.097,3.513,.983,1.055,wr),_(0,1.056,.093,3.681,1.09,.343,ni,3.071,.132);for(let c of Ht){h(3,.363,g=>v(1.166*c+g,.177,.592,.294,.651)),v(1.761*c,.197,.106,.423,.638,he,ua,c*ut),r(1.183*c,.917,.823,1.258,.1,.557,ll);for(let g of Ht)a(1.182*c+g*.506,.469,1.043,.024,.031,.886,Ms);T(1.497*c,1.261,.691)}m(0,.218,1.19,1.036,1.668,da),F(0,1.667,.186,1.319,.491,1.243,he,ni),E(0,1.596,.809,.288),h(3,.321,c=>v(c,.097,.737,.277,.868)),r(0,1.077,.791,1.346,.093,.438,he),p(0,.749,1.354,.452,.063,2);break}case"bus":{f("#bcc6c5"),r(0,.053,.501,2.868,.038,.849,nr),h(9,.293,c=>r(c,.078,.863,.163,.02,.032,he)),m(-.806,-.441,.958,.801,.746,he,ni),b(-.806,-.842,.889,.751,2),x(.531,.428,-.76,1.668,.559,6,2*ut),x(-.814,.392,-.036,.789,.433,4),r(.024,.843,-.399,2.751,.161,1.048,qt),r(.024,.937,-.399,2.634,.038,.941,he),x(.53,.449,-.749,1.671,.637,6);for(let c of[-.212,1.161])a(c,.423,-.165,.037,.047,.781,ni,8),s(c,.431,-.169,c,.846,.083,.049,ni);r(.492,.219,-.489,1.077,.085,.249,wr);for(let c of Ht)r(.492+.42*c,.135,-.487,.069,.221,.236,Vi);a(-1.139,.425,.249,.019,.029,.817,zt),o(-1.139,.834,.249,.157,di),o(-1.139,.835,.264,.103,he),r(.269,.377,.459,1.368,.439,.458,qt),r(.269,.599,.459,1.363,.072,.457,he),r(.269,.466,.461,1.396,.206,.422,ua),h(6,.215,c=>r(c+.261,.465,.46,.167,.191,.484,ua)),r(.143,.671,.459,.473,.094,.329,zr);for(let c of Ht){for(let g of Ht)a(.279+c*.486,.199,.459+.228*g,.123,.123,.079,t5,12,ut),o(.279+c*.486,.199,.459+.269*g,.059,zr);r(.96,.271,.459+.146*c,.021,.083,.081,he)}break}case"bank":{f("#cdc7bc"),m(0,-.178,1.643,1.236,1.527,zr,he),b(0,-.796,1.54,1.528,4),r(0,1.587,-.178,1.753,.086,1.347,zt),r(0,1.702,-.185,1.459,.166,.994,he),r(0,1.814,-.185,1.292,.068,.841,zt);for(let c of Ht)M(.824*c,.885,-.143,3,.354,.247,.784,c*ut,he,zt),r(.677*c,.751,.485,.165,1.398,.184,he),v(.432*c,.36,.442,.228,.616);p(0,.447,1.326,.487,.243,4),Qe(t,0,.28,.457,.411,.653,0,zt),r(0,1.1,.512,1.743,.092,.438,he),o(0,1.47,.463,.323,zt),o(0,1.47,.512,.259,qt),o(0,1.47,.531,.213,Eo),r(0,1.47,.558,.149,.149,.038,qt,0,0,.785);break}case"bath":{f(),m(-.298,-.21,1.944,1.202,.731,da,Vi),b(-.298,-.811,1.773,.724,4),_(-.298,.733,-.21,2.187,1.382,.381,nr,1.354,.081);for(let c of Ht)M(-.298+c*.651,.411,.392,2,.239,.208,.358,0,Vi,he),r(-.298+.813*c,.45,.413,.052,.668,.087,Vi),M(-.298+c*.973,.416,-.184,3,.342,.23,.352,ut*c,Vi,he),a(-.298+c*.322,.332,.749,.034,.044,.637,Vi,8);Qe(t,-.298,.129,.395,.442,.471,0,Vi),p(-.298,.422,.902,.426,.108),F(-.298,.661,.504,.973,.37,.771,he,nr),h(3,.189,c=>r(-.298+c,.474,.757,.168,.301,.034,ni)),o(-.298,.841,.894,.092,di),a(1.052,.899,-.449,.124,.261,1.754,wr,14),a(1.052,1.775,-.449,.173,.173,.111,ol),a(1.052,1.832,-.449,.111,.111,.037,zt),a(.959,.182,.477,.427,.408,.308,Vi,12),a(.959,.341,.477,.362,.362,.029,sl,12),ae(t,.959,.242,.477,.416,.032,zt,12,ut);break}case"pool":{f("#efd5a4"),m(0,-.968,2.593,.769,.726,he,ni),x(0,.395,-1.353,2.373,.292,9,2*ut),x(0,.374,-.581,2.38,.572,10),r(0,.782,-.949,2.776,.112,.958,Ms,0,.13),r(0,.107,.448,2.266,.168,1.511,Wi),r(0,.191,.448,2.12,.047,1.377,"#22c5db"),h(3,.332,(c,g)=>{r(0,.233,.448+c,2.053,.028,.026,e5),h(8,.253,S=>r(S,.239,.448+c,.126,.037,.033,g===1?qt:di))}),h(4,.332,c=>{r(-1.126,.224,.448+c,.081,.239,.083,nr),r(-1.11,.352,.448+c,.216,.052,.189,he)});for(let c of Ht)s(1.302,.056,-.069+c*.102,1.268,.716,-.069+c*.102,.036,Wi),s(1.225,.043,-.069+c*.102,1.181,.691,-.069+c*.102,.029,Wi),ae(t,.87*c,.239,1.042,.107,.036,c>0?di:qt,12,ut);r(1.137,.693,-.066,.607,.056,.226,qt),V(-1.221,-.368,.755),V(1.219,1.214,.977);break}case"gym":{f(),m(0,-.207,2.61,1.221,1.099,zr,ni),x(0,.617,-.825,2.39,.448,9,2*ut);for(let c=-6;c<=6;c++){let g=.144*c,S=1.61*Math.sin(g),y=.163+1.61*Math.cos(g);r(S,y,-.211,.237,.072,1.396,Math.abs(c)<2?sl:he,0,0,-g),r(S,(y+.94)/2,-.209,.237*Math.cos(g),y-.938,1.231,Math.abs(c)<5?ni:zr);for(let I of Ht)r(S,y,-.211+I*.701,.241,.091,.056,nr,0,0,-g)}for(let c of Ht)x(1.309*c,.626,-.21,1,.351,5,c*ut),x(.871*c,.648,.408,.638,.326,3),T(c*1.051,.714,.561);r(0,.592,.461,1.115,1.124,.183,di),x(0,.42,.555,.883,.628,4),r(0,.822,.671,1.216,.081,.437,he),p(0,.55,1.121,.363,.084),o(0,1.302,.432,.249,qt),ae(t,0,1.302,.458,.238,.021,Vi,18),r(0,1.302,.458,.038,.465,.034,Vi),r(0,1.302,.458,.465,.038,.034,Vi);break}case"waterworks":{f("#d2d3b4");for(let c of Ht)for(let g of Ht)s(.418+.397*c,.044,-.152+.416*g,.418+.252*c,1.239,-.152+.254*g,.073,zt),s(.418+.34*c,.152,-.152+.383*g,.418-.261*c,1.136,-.152+.258*g,.044,nr);a(.418,1.284,-.152,.518,.387,.23,nr),a(.418,1.685,-.152,.508,.508,.638,sl);for(let c of[1.418,1.695,1.948])a(.418,c,-.152,.532,.532,.061,he);a(.418,2.143,-.152,.049,.575,.296,di),l(.418,2.324,-.152,.064,qt),m(-.454,-.156,.813,1.306,.882,"#8cd4c8"),b(-.454,-.809,.734,.879,2),F(-.454,.878,-.156,.969,.402,1.486,da,ni),Qe(t,-.454,.125,.501,.389,.571,0,zt),p(-.454,.512,.736,.33,.096),M(-.861,.437,-.143,3,.373,.262,.331,-ut);for(let c of Ht)a(.418+c*.17,.211,.586,.083,.082,.341,ni),a(.418+c*.17,.422,.284,.081,.081,.639,ni,12,ut),l(.418+c*.17,.408,.586,.096,ni);break}case"recycle":{f("#b8c1b7"),m(-.357,-.188,1.984,1.318,.961,"#a5c986",ll),b(-.357,-.847,1.887,.973,5),b(.991,-.852,.647,1.342,2,2),M(-1.35,.479,-.18,3,.365,.231,.329,-ut),h(3,.639,(c,g)=>{let S=c-.357;r(S,1.056,-.188,.617,.266,1.315,he),r(S,1.242,-.188,.701,.066,1.465,"#38936b",0,0,.299),r(S,.512,.478,.542,.797,.062,ua);for(let y=0;y<5;y++)r(S,.799-y*.08,.516,.497,.066,.025,zr);r(S,.239,.64,.379,.395,.398,[qt,ni,ll][g]),r(S,.464,.639,.428,.082,.451,nr),r(S,.309,.848,.171,.095,.03,he)}),m(.991,-.296,.704,1.111,1.359,da),r(.991,1.372,-.296,.841,.096,1.233,ll),Qe(t,.991,.124,.26,.332,.538,0,ll),p(.991,.272,.758,.336,.111),M(1.344,.938,-.292,3,.317,.222,.354,ut),M(1.344,.411,-.292,3,.317,.222,.354,ut),o(.991,1.005,.283,.252,he);for(let c=0;c<3;c++){let g=c*Math.PI*2/3;r(.991+.117*Math.sin(g),1.005+.117*Math.cos(g),.311,.208,.063,.042,ll,0,0,-g-.21)}break}case"power":{f("#cbd1c5"),m(-.927,-.193,.776,1.234,.938,he,qt),b(-.927,-.81,.687,.968,2),Qe(t,-.929,.12,.426,.313,.502,0,nr),p(-.927,.458,.685,.361,.104),M(-1.315,.508,-.161,3,.321,.21,.346,-ut);for(let c of Ht)a(-.928+c*.194,1.163,-.121,.126,.144,.475,nr);for(let c=0;c<4;c++)for(let g of Ht)a(-.928+g*.194,1.081+c*.082,-.121,.154,.154,.034,sl);o(-.928,.885,.455,.207,zt),s(-.881,1.039,.484,-1.009,.859,.484,.058,qt),s(-1.005,.863,.484,-.838,.908,.484,.055,qt),s(-.846,.929,.484,-.968,.738,.484,.063,qt),h(3,.588,c=>h(2,.827,g=>{a(.467+c,.318,g,.043,.065,.546,nr,8);let S=C(t,.467+c,.563,g,0,.412);d(S,0,0,0,.568,.081,.862,he),h(2,.266,y=>h(3,.274,I=>d(S,y,.041,I,.251,.024,.261,"#3463a7")))}));break}case"radio":{f("#d0ceb8"),m(-.412,-.098,.867,1.327,.846,da,di),b(-.412,-.762,.814,.855,2),Qe(t,-.412,.125,.567,.313,.524,0,Ms),p(-.412,.568,.753,.335,.094),M(-.846,.439,-.092,3,.331,.247,.33,-ut),a(-.408,1.066,-.177,.055,.061,.382,zt),a(-.408,1.29,-.177,.408,.103,.229,he,14,.77,.24),a(-.45,1.436,-.034,.026,.026,.566,zt,7,.77,.24),l(-.509,1.629,.152,.086,di);for(let c=0;c<5;c++){let g=.097+.418*c,S=.369-.058*c,y=S-.058,I=c%2?he:di;r(.469,g,-.062,S*2+.053,.053,S*2+.053,I);for(let O of Ht)for(let X of Ht)s(.469+S*O,g,-.062+S*X,.469+y*O,g+.418,-.062+y*X,.051,I),s(.469+S*O,g,-.062+S*X,.469-y*O,g+.418,-.062+y*X,.032,I)}a(.469,2.401,-.062,.052,.117,.516,he,8),a(.469,2.847,-.062,.013,.042,.498,zt,8),l(.469,3.126,-.062,.068,di),T(.446,.742,.674);break}}}var cl=Math.PI,Ga=cl/2,X9=2*cl,ft="#fff2cc",rt="#fffbee",Cn="#e5c89c",fl="#be8255",Dr="#7a4337",yt="#2e4765",Rh="#29374d",ht="#f8b444",lf="#ffdf75",Fi="#e6403c",Xr="#259d9b",sf="#245d9e",Co="#7cdae3",Ch="#ff8a74",G9="#549848",Tm=["#f45650","#ffb532","#38bfc3","#f88da5","#74bd57","#458bd1"],Xt=t=>{t(-1),t(1)},Hn=(t,e,n)=>{for(let i=0;i<t;i++)n((i-(t-1)*.5)*e,i)};function Pn(t,e,n,i=0){for(let r=0;r<t;r++){let a=i+r*X9/t;n(Math.sin(a)*e,Math.cos(a)*e,a,r)}}var Ce=(t,e,n,i,r,a,s,o=16)=>k(t,e,n,i,r,r,a,s,o),Ji=(t,e,n,i,r,a,s,o=16)=>k(t,e,n,i,r,r,a,s,o,Ga),ki=(t,e,n,i,r)=>({id:t,name:e,w:n,d:i,build:r});function Ph(t,e,n,i,r=1,a=Fi){Ce(t,e,n+.23*r,i,.018*r,r*.49,Dr,6),B(t,e,n+.5*r,i,.045*r,.045*r,.045*r,ht),d(t,e+.147*r,n+.368*r,i,.29*r,.15*r,.022*r,a),d(t,e+.33*r,n+.34*r,i,.09*r,.1*r,.025*r,a)}function Y9(t,e,n,i,r){Ji(t,e,n,i,r,.06,ht,24),Ji(t,e,n,i+.04,r*.89,.033,rt,24),Pn(12,r*.72,(a,s,o)=>d(t,e+a,n+s,i+.064,.065*r,.17*r,.02,yt,0,0,-o)),W(t,e,n,i+.08,e-.43*r,n+.25*r,i+.08,.117*r,Rh,.022),W(t,e,n,i+.08,e+.42*r,n+.51*r,i+.08,.088*r,Rh,.022),Ji(t,e,n,i+.095,.11*r,.024,Fi,8)}function ha(t,e,n,i,r,a,s,o=0){let l=C(t,e,n,i,o);d(l,0,(a-r/2)*.5,0,r,a-r/2,.04,s),Ji(l,0,a-r/2,0,r/2,.042,s,12)}function Am(t,e,n,i=.03){Ce(t,e,i+.28,n,.026,.56,yt,8),Ce(t,e,i+.045,n,.06,.09,yt,8),Ce(t,e,i+.535,n,.09,.038,yt,8),k(t,e,i+.634,n,.078,.054,.16,lf,6),k(t,e,i+.745,n,.018,.114,.075,yt,6),B(t,e,i+.792,n,.03,.03,.03,ht)}function Gs(t,e,n,i=3){for(let r=0;r<i;r++)d(t,0,.025*(r+1),e-r*.097,n-r*.04,.05*(r+1),.12,ft)}function of(t,e,n){mt(t,0,0,e-.05,n-.05,"#e2cfb5",.025),Xt(i=>{d(t,i*(e/2-.14),.062,0,.18,.102,n-.29,rt),d(t,i*(e/2-.14),.16,0,.16,.11,n-.36,G9),De(t,i*(e/2-.24),.02,-n/2+.31,.99,2),Am(t,i*(e/2-.3),n/2-.22)})}var i5=[ki("lighthouse","\u6F6E\u6C50\u706F\u5854",2,2,t=>{let e=C(t,-.145,0,-.137);k(e,0,.095,0,.62,.744,.19,"#738091",16),Ce(e,0,.19,0,.652,.078,ft);for(let n=0;n<5;n++){let i=.228+n*.384,r=.55-.042*n;k(e,0,i+.192,0,r-.042,r,.384,n%2===0?rt:Fi,20),n>0&&Pn(4,r-.022,(a,s,o)=>{let l=C(e,a,i+.18,s,o);Ji(l,0,0,0,.099,.048,n%2?rt:yt,12),Ji(l,0,0,.026,.066,.02,"#376582",12),d(l,0,.02,.041,.07,.016,.013,Co)},n%2?cl/4:0)}Qe(e,0,.225,.535,.26,.4,0,Xr,ft),d(e,0,.659,.55,.39,.068,.19,yt,0,-.146),Gs(e,.931,.527,4),k(e,0,2.147,0,.512,.345,.145,ft,20),Ce(e,0,2.233,0,.545,.074,yt,24),ae(e,0,2.458,0,.502,.023,yt,24,Ga),Pn(16,.5,(n,i)=>Ce(e,n,2.357,i,.014,.2,yt,6)),Ce(e,0,2.366,0,.342,.226,Fi),Ce(e,0,2.488,0,.359,.065,yt),Ce(e,0,2.686,0,.311,.337,"#ffdb5c",12),Ce(e,0,2.665,0,.314,.155,"#fffaaf",12),Pn(8,.316,(n,i)=>Ce(e,n,2.68,i,.021,.356,yt,6)),Ce(e,0,2.867,0,.405,.074,yt),k(e,0,3.017,0,.093,.426,.245,Fi,16),Ce(e,0,3.188,0,.036,.147,yt),B(e,0,3.265,0,.067,.067,.067,ht),d(t,.637,.259,-.27,.483,.502,.761,ft),un(t,.637,.495,-.27,.604,.303,.861,"#d84831"),Qe(t,.637,.02,.11,.252,.384,0,yt),St(t,.879,.263,-.28,.264,.27,Ga),Hn(3,.24,(n,i)=>{Hs(t,.53+n,0,.51+i*.12,i===1?.19:.145),Hs(t,-.775,0,.28+n,.134+i*.034),Tt(t,-.6+n,0,-.76,.16-i*.024)}),Tt(t,.817,0,.37,.147),Jt(t,.468,0,.65,rt),Jt(t,-.58,0,.64,ht),Xt(n=>{let i=n*.47-.145;Hn(3,.15,r=>d(t,i,.135,.765+r,.049,.27,.049,rt)),d(t,i,.169,.765,.038,.05,.36,rt)})}),ki("ferris","\u6D77\u98CE\u6469\u5929\u8F6E",4,3,t=>{mt(t,0,0,3.96,2.96,"#d6c7aa");let e=C(t,0,0,-.138,.212);d(e,0,.119,0,3.354,.194,1.568,"#e6a56a"),d(e,0,.224,0,3.439,.081,1.62,ft);let n=1.99,i=1.334;Xt(a=>{Xt(s=>{d(e,s*.838,.326,a*.589,.292,.134,.246,Xr),W(e,s*.838,.39,a*.589,0,n,a*.347,.135,"#207b93"),W(e,s*.838,.39,a*.66,0,n,a*.417,.063,"#7fe3e2")}),W(e,-.614,.782,a*.523,.614,.782,a*.523,.082,Xr),Ji(e,0,n,a*.392,.185,.127,ft),Ji(e,0,n,a*.473,.132,.074,Fi),Ji(e,0,n,a*.522,.064,.048,lf)}),Ji(e,0,n,0,.123,.823,yt);let r=C(e,0,n,0);Fe(r,"z",.119),Xt(a=>{let s=a*.188;ae(r,0,0,s,i,.052,ft,48),ae(r,0,0,s,i-.156,.025,"#ec8055",36),Pn(48,i-.155,(o,l,f,u)=>B(r,o,l,s+a*.022,.026,.026,.026,u%2?"#fff09d":"#acfff3")),ae(r,0,0,s,.457,.052,ht,24),Pn(12,i,(o,l,f,u)=>{if(W(r,0,0,s,o,l,s,.036,u%2?Fi:rt),W(r,o,l,s,.459*Math.sin(f+cl/6),.459*Math.cos(f+cl/6),s,.021,ft),a===1){B(r,o,l,s+.045,.057,.057,.057,lf),Ji(r,o,l,0,.037,.404,yt,8);let h=C(r,o,l,0);Fe(h,"z",-.119);let p=Tm[u%6];Ce(h,0,-.046,0,.167,.057,p,10),k(h,0,-.153,0,.125,.143,.169,"#376582",10),d(h,0,-.126,.125,.136,.054,.02,Co),Xt(m=>d(h,m*.113,-.15,.074,.028,.186,.033,ft)),k(h,0,-.277,0,.17,.126,.105,p,10),Ce(h,0,-.229,0,.171,.026,ft,10)}})}),Gs(e,.999,1.36,4),Xt(a=>{Hn(4,.422,s=>Tt(t,1.759*a,.04,s,.152)),Am(t,1.623*a,1.223),d(e,a*1.094,.429,.768,.733,.052,.043,Xr),Hn(4,.222,s=>d(e,a*1.094+s,.337,.768,.038,.211,.036,Xr))}),d(t,-1.169,.336,.989,.502,.627,.43,Ch),d(t,-1.169,.699,.989,.572,.112,.53,Fi),St(t,-1.169,.421,1.204,.334,.279),Hn(5,.112,(a,s)=>d(t,a-1.169,.602,1.237,.113,.044,.212,s%2?ft:Fi,0,.371))}),ki("windmill","\u90C1\u91D1\u9999\u98CE\u8F66",3,3,t=>{let e=C(t,0,0,-.202,.087);k(e,0,.475,0,.602,.753,.95,"#d9ac70",12),k(e,0,1.476,0,.447,.597,1.092,rt,12),Ce(e,0,.085,0,.769,.17,"#955236",12),Ce(e,0,.941,0,.812,.119,Dr,16),Ce(e,0,.996,0,.834,.036,ft,16),ae(e,0,1.208,0,.789,.022,Dr,16,Ga),Pn(16,.789,(i,r)=>{d(e,i,1.103,r,.036,.222,.039,Dr),W(e,i*.796,.506,r*.796,i,.925,r,.048,Dr)}),Pn(8,.687,(i,r,a,s)=>{s&&St(e,i,.482,r,.217,.293,a,ft,yt,!1);let o=C(e,Math.sin(a)*.501,1.544,Math.cos(a)*.501,a);d(o,0,0,0,.199,.313,.052,Xr),d(o,0,.032,.026,.132,.152,.031,yt),d(o,0,-.137,.043,.216,.027,.051,ft)}),Qe(e,0,.015,.722,.357,.569,0,Xr),d(e,0,.622,.722,.456,.061,.201,Dr,0,.108),Ce(e,0,2.005,0,.492,.09,Dr,12),k(e,0,2.151,0,.375,.59,.251,"#c23e25",12),k(e,0,2.37,0,.076,.41,.235,"#ee6137",12),Ph(e,0,2.46,0,.664,Xr),Ji(e,0,1.79,.691,.099,.538,Rh);let n=C(e,0,1.79,.986);Fe(n,"z",-.58),Pn(4,0,(i,r,a)=>{let s=C(n,0,0,0,0,0,a+.601);d(s,0,.672,0,.072,1.344,.069,Dr),d(s,.133,.833,0,.221,1.006,.043,rt),d(s,.254,.833,0,.036,1.044,.053,fl),Hn(6,.2,(o,l)=>d(s,.138,.833+o,.026,.269,.034,.044,l===0||l===5?Dr:fl)),d(s,.137,1.239,.041,.212,.094,.027,Fi)}),Ji(n,0,0,.067,.168,.135,Xr),Ji(n,0,0,.148,.103,.051,ht),mt(t,-.025,1.019,.528,.934),Xt(i=>{De(t,i*1.08,0,-1.069,i>0?1.36:.979,2),Hn(4,.257,r=>{let a=i*.832+r;Hn(3,.203,(s,o)=>Jt(t,a,.01,.961+s,[Fi,ht,Ch][o],.089)),d(t,a,.131,1.364,.056,.262,.053,ft)}),d(t,i*.832,.151,1.364,.917,.064,.039,ft),Xt(r=>Tt(t,1.227*i,0,.16+r*.277,.19))})}),ki("castle","\u661F\u8F89\u57CE\u5821",4,4,t=>{mt(t,0,0,3.54,3.54,"#dac39d"),mt(t,0,1.675,.852,.64,ft);function e(n,i,r,a,s=sf){let o=C(t,n,0,i);Ce(o,0,a/2,0,r,a,"#ffe5b4",12),Ce(o,0,a*.54,0,r+.027,.074,rt,12),Ce(o,0,.157,0,r+.051,.312,Cn,12),Pn(6,r-.008,(l,f,u)=>ha(o,l,a-.508,f,r*.41,.325,yt,u)),k(o,0,a-.074,0,r+.069,r,.13,rt),Ce(o,0,a+.031,0,r+.087,.093,s),k(o,0,a+r*1.51,0,.023,r+.116,3*r,s),k(o,0,a+r*1.02,0,r*.67,r*.836,.074,"#579ad6"),B(o,0,a+3*r,0,.065,.087,.065,ht),Ph(o,0,a+3*r,0,.91,Fi)}Xt(n=>{d(t,n*1.336,.478,0,.227,.914,2.74,Cn),d(t,n*.943,.486,1.32,.866,.926,.216,ft),Hn(10,.264,i=>d(t,n*1.336,1,i,.26,.191,.148,rt)),Hn(3,.226,i=>d(t,n*.944+i,1,1.321,.138,.222,.226,rt)),e(n*1.335,-1.27,.365,2.285),e(n*1.335,1.325,.327,1.655),De(t,n*1.74,0,.18,1.172,2),De(t,n*.828,0,1.684,.915,2)}),d(t,0,.536,-1.313,2.787,1.04,.224,ft),d(t,0,1.138,-.198,1.67,2.253,1.59,ft),Le(t,0,2.233,-.198,1.966,.914,1.821,sf,.922,.731),e(0,-.296,.526,3.296),Xt(n=>{e(n*.803,.459,.273,2.62,"#316fb8"),St(t,n*.279,1.821,.599,.232,.424)}),d(t,0,.69,1.19,1.033,1.351,.597,"#ffe2b5"),Le(t,0,1.352,1.19,1.246,.571,.769,sf,.753,.303),ha(t,0,.021,1.498,.814,1.087,Cn),ha(t,0,.021,1.522,.638,1.002,Dr),Hn(5,.113,n=>d(t,n,.421,1.548,.014,.791,.024,fl)),Xt(n=>d(t,n*.403,.646,1.567,.119,.619,.058,Fi)),Ji(t,0,1.206,1.501,.119,.07,ht,6)}),ki("cathedral","\u8537\u8587\u5927\u6559\u5802",3,4,t=>{of(t,3,4);let e="#356985";d(t,0,.831,-.142,1.627,1.623,2.925,"#ffd396"),un(t,0,1.629,-.142,1.808,1.075,3.085,e),un(t,0,1.6,1.344,1.571,1.013,.124,ft),un(t,0,2.533,1.344,.322,.176,.124,ht),d(t,0,2.762,1.344,.062,.35,.062,ht),d(t,0,2.795,1.344,.239,.052,.068,ht),ha(t,0,.02,1.332,.803,1.115,ft),ha(t,0,.02,1.377,.644,.972,Dr),d(t,0,.441,1.399,.024,.802,.024,ht),Ji(t,0,1.743,1.418,.438,.064,ht,24),Ji(t,0,1.743,1.459,.371,.038,yt,24),Pn(8,.224,(n,i,r,a)=>Ji(t,n,1.743+i,1.488,.078,.031,a%2?Co:Ch,8)),Ji(t,0,1.743,1.488,.117,.036,ht,8),Xt(n=>{let i=n*.857;d(t,i,1.202,1.141,.538,2.351,.654,ft),d(t,i,1.885,1.141,.616,.091,.716,Cn),d(t,i,2.411,1.141,.632,.15,.743,rt),Le(t,i,2.486,1.141,.735,1.181,.829,e),B(t,i,3.691,1.141,.074,.097,.074,ht);for(let r of[.633,1.358,1.983])ha(t,i,r,1.477,.226,r===.633?.536:.35,yt),ha(t,i+n*.269,r,1.141,.233,.349,yt,Ga*n);d(t,n*.963,.469,-.333,.376,.901,2.545,Cn),un(t,n*.963,.912,-.333,.568,.381,2.651,e),Hn(5,.478,r=>{ha(t,n*1.153,.238,r-.341,.197,.539,yt,n*Ga),d(t,n*1.183,.523,r-.561,.147,1.004,.121,ft),Le(t,n*1.183,1.021,r-.561,.154,.213,.129,ht)})})}),ki("colosseum","\u65E5\u6656\u6597\u517D\u573A",4,3,t=>{let e=C(t);e.scale.z=.739,Ce(e,0,.076,0,1.874,.149,Cn,32),Ce(e,0,.159,0,1.385,.112,"#d79a62",32);for(let n=0;n<3;n++){let i=.21+n*.457;Pn(24,1.56,(r,a,s,o)=>{if(n===2&&(o<6||o>21))return;let l=C(e,r,i,a,s);d(l,-.196,.177,0,.119,.392,.365,"#ffe2aa"),d(l,0,.401,0,.47,.123,.444,ft),d(l,-.194,.281,.185,.135,.071,.073,Cn),Xt(f=>d(l,.128*f,.309,0,.131,.087,.33,"#ffe2aa",0,0,f*-.68))}),Ce(e,0,.237+n*.121,0,1.481-.159*n,.166,Cn,32)}Ce(e,0,.557,0,.983,.044,"#c38b59",32),Xt(n=>De(t,n*1.684,0,1.129,.963,2))}),ki("eiffel","\u6668\u5149\u94C1\u5854",3,3,t=>{of(t,3,3);let e="#ab613e",n="#834540",i=[.061,1.001];for(let[r,a]of[[.617,.787],[1.183,.544],[1.963,.367],[2.573,.252],[3.197,.146],[4.188,.108]]){let[s,o]=i;Pn(4,0,(l,f,u)=>{let h=C(t,0,0,0,u);W(h,o,s,o,a,r,a,o*.14+.053,e),s>.2?(W(h,o,s,o,-a,r,a,.041,n),W(h,-o,s,o,a,r,a,.041,n),d(h,0,r,a,2*a+.086,.057,.074,fl)):(d(h,o,.096,o,.334,.146,.334,Cn),Xt(p=>W(h,p*.819,.428,.819,p*.274,1.14,.543,.092,n)))}),i=[r,a]}for(let[r,a]of[[1.163,1.458],[2.563,.798],[4.206,.498]])d(t,0,r,0,a,.122,a,n),d(t,0,r+.081,0,a+.028,.057,a+.028,ht),d(t,0,r+.202,0,a*.722,.174,a*.722,yt),d(t,0,r+.29,0,a*.829,.044,a*.829,e);k(t,0,4.725,0,.018,.098,.651,e,8),B(t,0,5.07,0,.055,.055,.055,ht)}),ki("pagoda","\u4E91\u677E\u5B9D\u5854",3,3,t=>{of(t,3,3),Ce(t,0,.117,0,1.063,.176,ft,8),Gs(t,1.276,.856,4);let e="#b33622",n="#217769";for(let i=0;i<5;i++){let r=1.197-i*.117,a=.2+i*.641;d(t,0,a+.224,0,r*1.21,.451,r*1.21,e),Pn(4,0,(s,o,l)=>{let f=C(t,0,a,0,l);Hn(3,.362*r,u=>{d(f,u,.22,.606*r,.224*r,.297,.019,i===0?Dr:lf),d(f,u,.22,.622*r,.028,.326,.029,e)}),d(f,.632*r,.216,.632*r,.094,.472,.094,e),W(f,.863*r,.444,.863*r,r,.558,r,.068,n),B(f,.971*r,.391,.971*r,.047,.068,.047,ht)}),Le(t,0,a+.379,0,2*r,.288,2*r,ht,r,r),Le(t,0,a+.403,0,2.035*r,.269,2.035*r,n,i===4?.228:r,i===4?.228:r)}k(t,0,3.692,0,.01,.105,.581,ht,8),Hn(3,.114,i=>B(t,0,3.642+i,0,.116,.072,.116,ht))}),ki("carousel","\u6728\u9A6C\u5706\u821E\u66F2",3,3,t=>{Ce(t,0,.126,0,1.317,.241,Ch,24),Ce(t,0,.235,0,1.341,.066,ht,24);let e=C(t,0,.262,0);Fe(e,"y",.313),Ce(e,0,.036,0,1.312,.086,ft,24),Ce(e,0,.725,0,.424,1.353,Fi,16),Pn(8,.411,(n,i,r)=>d(e,n,.721,i,.195,.826,.048,ht,r)),Pn(8,.942,(n,i,r,a)=>{let s=C(e,n,.496+a%2*.18,i,r);Ce(e,n,.726,i,.033,1.352,ht,8);let o=Tm[a%6];B(s,0,0,0,.255,.132,.121,rt),d(s,.164,.111,0,.124,.291,.148,rt,0,0,-.221),B(s,.228,.237,0,.124,.08,.084,rt),d(s,.098,.178,0,.055,.176,.113,o,0,0,-.22),d(s,-.043,.052,0,.184,.106,.246,o),Xt(l=>{d(s,.172*l,-.132,0,.063,.173,.095,ft,0,0,l*.483),B(s,.203,.261,l*.075,.018,.018,.018,Rh)})}),Ce(e,0,1.385,0,1.307,.208,Fi,24),Ce(e,0,1.298,0,1.334,.067,ht,24),Pn(24,1.303,(n,i,r,a)=>B(e,n,1.396,i,.053,.053,.053,a%2?rt:lf)),k(e,0,1.818,0,.086,1.414,.726,rt,24),Pn(12,1.392,(n,i)=>W(e,n,1.494,i,0,2.239,0,.118,Fi,.129)),Ph(e,0,2.159,0,1.017,Xr),B(e,0,2.187,0,.143,.135,.143,ht)}),ki("observatory","\u94F6\u6CB3\u5929\u6587\u53F0",3,3,t=>{of(t,3,3),Ce(t,0,.142,0,1.125,.231,Cn,24),Ce(t,0,.636,0,1.022,.896,rt,24),Pn(12,1,(i,r,a,s)=>{s?St(t,i,.679,r,.278,.401,a,Cn,yt,!1):Qe(t,i,.239,r,.429,.604,0,Xr)}),Gs(t,1.397,.728,5),Ce(t,0,1.126,0,1.118,.169,yt,24),Ce(t,0,1.227,0,1.133,.043,ht,24),B(t,0,1.188,0,1.051,1.062,1.051,sf,1);let e=C(t,0,1.212,0,.337);Xt(i=>ae(e,.216*i,0,0,1.017,.041,Xr,32,0,Ga));let n=C(e,0,0,0,0,.899);Ce(n,0,1.218,0,.251,.756,rt),Ce(n,0,1.124,0,.289,.166,ht),Ce(n,0,1.573,0,.309,.204,yt),Ce(n,0,1.683,0,.226,.023,Co),Xt(i=>De(t,i*.974,0,.744,.841,2))}),ki("clocktower","\u91D1\u949F\u62A5\u65F6\u5854",2,2,t=>{mt(t,0,0,1.868,1.891,Cn),d(t,0,.112,0,1.344,.204,1.344,fl),d(t,0,1.486,0,1.023,2.617,1.023,"#dc9a50"),Pn(4,0,(e,n,i)=>{let r=C(t,0,0,0,i);Hn(3,.24,a=>{ha(r,a,.942,.516,.142,1.175,yt),d(r,a+.093,1.488,.539,.057,1.316,.071,ft)}),d(r,.506,1.394,.506,.133,2.436,.133,Cn),Y9(r,0,2.785,.594,.492),Le(r,.658,3.507,.658,.174,.393,.174,ht),ha(r,0,.211,.514,.416,.631,Dr)}),d(t,0,2.806,0,1.178,1.19,1.178,yt);for(let e of[.841,2.204,3.416])d(t,0,e,0,1.374,.148,1.374,ht);Le(t,0,3.478,0,1.352,.716,1.352,"#285667",.583,.583),d(t,0,4.294,0,.6,.266,.6,ht),Le(t,0,4.418,0,.678,.916,.678,yt),B(t,0,5.354,0,.071,.146,.071,ht),Gs(t,.893,.742,4)}),ki("triumph","\u51EF\u65CB\u4E4B\u95E8",3,2,t=>{mt(t,0,0,2.913,1.954,"#d5c6b8");let e="#f6d097";Xt(n=>{let i=n*.858;d(t,i,.111,0,.823,.202,1.317,Cn),d(t,i,.821,0,.736,1.391,1.147,ft),d(t,i,1.257,0,.881,.126,1.247,e),Xt(r=>{d(t,i,.768,r*.571,.424,.722,.047,fl),B(t,i,.963,r*.611,.137,.137,.066,Cn),Le(t,i,.452,r*.611,.297,.407,.154,Cn,.139,.117),Xt(a=>{Ce(t,i+a*.307,.699,r*.553,.082,1.048,rt,8),Ce(t,i+a*.307,1.153,r*.553,.104,.085,Cn,8)})}),De(t,1.311*n,0,.759,.844,2),De(t,1.311*n,0,-.759,.844,2)});for(let n=-5;n<=5;n++){let i=n*.281;d(t,.709*Math.sin(i),1.116+.709*Math.cos(i),0,.206,.453,1.143,e,0,0,-i)}d(t,0,1.749,0,2.467,.329,1.162,ft),d(t,0,1.945,0,2.623,.135,1.307,Cn),d(t,0,2.126,0,2.362,.272,1.086,rt),Xt(n=>{Hn(9,.234,i=>d(t,i,2.133,n*.556,.148,.139,.023,Cn)),B(t,n*.313,2.584,0,.369,.109,.081,ht).rotation.z=n*.534,B(t,n*.244,2.488,0,.286,.079,.063,fl).rotation.z=n*.337}),B(t,0,2.437,0,.166,.236,.143,ht),B(t,0,2.716,0,.101,.103,.093,ht)}),ki("pyramid","\u6C34\u6676\u91D1\u5B57\u5854",3,3,t=>{mt(t,0,0,2.893,2.893,ft,.084),d(t,0,.09,0,2.653,.031,2.653,"#3fa2be");function e(n,i,r){let a=C(t,n,.096,i);a.scale.setScalar(r),Le(a,0,0,0,2,1.621,2,"#53b8d1"),Pn(4,0,(s,o,l)=>{let f=C(a,0,0,0,l);W(f,1,0,1,0,1.638,0,.061,rt);for(let u=1;u<6;u++){let h=u/6;Xt(p=>W(f,(2*h-1)*p,0,1,p*h,1.62*(1-h),h,.023,Co))}d(f,0,.04,1,2,.098,.053,yt)}),B(a,0,1.617,0,.092,.091,.092,ht)}e(0,-.329,.943),Xt(n=>e(.923*n,.922,.379)),mt(t,0,.982,.796,1.025,rt,.129),d(t,0,.243,.589,.517,.31,.181,yt),Le(t,0,.393,.589,.635,.255,.272,ht),Xt(n=>d(t,n*.116,.244,.696,.197,.27,.035,Co))}),ki("temple","\u6668\u66E6\u795E\u6BBF",3,3,t=>{of(t,3,3);for(let n=0;n<3;n++)d(t,0,.067+n*.089,0,2.561-n*.164,.089,2.708-n*.155,Cn);d(t,0,.887,0,1.456,1.18,1.544,"#deb377"),Qe(t,0,.294,.772,.653,.972,0,Dr);function e(n,i){Ce(t,n,.377,i,.146,.156,ft,8),k(t,n,.901,i,.092,.119,.939,rt,10),Ce(t,n,1.39,i,.146,.144,ft,10),d(t,n,1.506,i,.298,.102,.287,rt)}Xt(n=>{Hn(6,.354,i=>e(i,n*1.08)),Hn(4,.431,i=>e(n*.886,i))}),d(t,0,1.626,0,2.277,.137,2.597,Cn),d(t,0,1.747,0,2.398,.117,2.713,rt),un(t,0,1.799,0,2.441,.637,2.719,"#ce5d35"),Xt(n=>{un(t,0,1.801,n*1.36,2.238,.564,.046,ft),un(t,0,1.824,n*1.384,1.947,.466,.036,Cn),Ji(t,0,2.032,n*1.408,.143,.049,ht),d(t,n*.569,2.115,0,1.399,.092,2.864,rt,0,0,-n*.477)})}),ki("palace","\u84DD\u6E7E\u7687\u5BAB",4,3,t=>{let e="#159194";mt(t,0,0,3.916,2.927,Cn),d(t,0,.141,-.289,3.612,.227,1.958,ft),d(t,0,.838,-.329,3.116,1.228,1.516,"#ffa870"),d(t,0,1.465,-.329,3.259,.167,1.645,rt);function n(i,r,a,s){Ce(t,i,a,r,s*.991,s*.43,ft),B(t,i,a+.673*s,r,s,1.025*s,s,e,1),Ce(t,i,a+.289*s,r,s*1.038,.062,ht),k(t,i,a+1.658*s,r,.026,.528*s,.743*s,e),B(t,i,a+2.042*s,r,.102*s,.223*s,.102*s,ht)}n(0,-.228,1.576,.741),Xt(i=>{Ce(t,i*1.339,.99,.237,.378,1.473,ft,12),Pn(8,.369,(r,a,s)=>ha(t,r+i*1.339,1.064,a+.237,.141,.473,yt,s)),n(i*1.339,.237,1.742,.416),Hn(4,.306,r=>St(t,i*1.556,.896,r-.348,.193,.562,i*Ga)),ha(t,.713*i,.36,.436,.255,.798,yt),Xt(r=>De(t,i*(1.349+.226*r),0,1.063,1.091,2))}),d(t,0,.912,.429,.997,1.431,.47,ft),ha(t,0,.249,.681,.772,1.207,e),ha(t,0,.249,.711,.554,1.03,yt),Le(t,0,1.614,.432,1.176,.26,.655,e,.65,.313),Gs(t,1.147,1.326,5)}),ki("greenhouse","\u851A\u84DD\u6C34\u6676\u5BAB",4,3,t=>{of(t,4,3);let e="#6ccac8";d(t,0,.427,-.136,3.323,.796,1.612,e),d(t,0,.179,-.136,3.401,.302,1.649,Cn),k(t,0,.824,-.136,.797,.797,3.336,e,24,0,Ga),Hn(11,.335,n=>{ae(t,n,.821,-.136,.812,.042,rt,24,0,Ga),Xt(i=>d(t,n,.557,-.135+i*.818,.063,.526,.076,ft))}),Xt(n=>{d(t,0,.821,-.136+n*.819,3.428,.068,.055,ft),Hn(5,.361,i=>d(t,n*1.669,.579,i-.122,.072,.99,.056,rt)),Hn(4,.332,i=>Jt(t,n*1.12+i,.024,.968,n>0?Fi:ht,.136))}),Ce(t,0,.844,-.134,.934,1.642,Xr,16),B(t,0,1.552,-.134,.932,.916,.932,Co,1),Pn(8,0,(n,i,r,a)=>{a<4&&ae(t,0,1.548,-.134,.94,.035,rt,24,0,r)}),Pn(12,.926,(n,i)=>Ce(t,n,.886,i-.134,.047,1.472,ft,8)),Ce(t,0,1.628,-.134,.998,.116,rt,24),Ce(t,0,2.438,-.134,.253,.115,rt),B(t,0,2.509,-.134,.19,.18,.19,ht),d(t,0,.539,.783,.893,1.023,.533,ft),un(t,0,1.039,.783,1.083,.452,.648,Xr),Qe(t,0,.099,1.053,.539,.826,0,yt),Gs(t,1.24,.946,2)}),ki("opera","\u8D1D\u58F3\u6B4C\u5267\u9662",4,3,t=>{mt(t,0,0,3.969,2.945,"#d6c3ab"),d(t,0,.156,-.194,3.526,.277,2.023,Cn),d(t,0,.571,-.299,3.053,.535,1.674,yt),d(t,0,.844,-.299,3.269,.106,1.846,ft),Hn(12,.26,n=>d(t,n,.57,.544,.059,.552,.054,ht)),Gs(t,1.356,2.727,6),Xt(n=>{Hn(6,.272,i=>d(t,1.528*n,.573,i-.279,.069,.527,.061,Cn)),Am(t,n*1.704,1.137)});function e(n,i,r,a,s,o){let l=C(t,n,.89,i,r),f=17;for(let u=0;u<f;u++){let h=u/(f-1)*2-1,p=Math.sqrt(1-h*h),m=s*(.174+.826*p),_=o*(.121+.442*p);W(l,h*a*.627,0,-o*.57,h*a,m,_,a*.169,u%2?ft:rt,.155),d(l,h*a,m*.498,_-.043,a*.136,m,.091,u%3?yt:"#417c93"),W(l,h*a,0,_+.009,h*a,m,_+.009,.028,"#bf884e")}}e(-.694,-.433,-.208,.694,1.312,1.238),e(.739,-.498,.173,.614,.998,1.174),e(0,-.225,0,.627,1.883,1.586),e(-1.066,.211,-.122,.542,.817,.831),e(.942,.13,.236,.565,.679,.911)}),ki("arena","\u5F69\u8679\u4F53\u80B2\u573A",4,4,t=>{let e=C(t);e.scale.set(.953,1,.823),Ce(e,0,.15,0,1.952,.281,yt,32),Ce(e,0,.309,0,1.824,.087,"#ed7d54",32),Pn(28,1.842,(n,i,r,a)=>{let s=C(e,n,0,i,r);d(s,0,.495,0,.426,.467,.206,a%2?sf:yt),d(s,0,.585,.114,.111,.608,.131,rt,0,.198),d(s,0,.889,.034,.433,.121,.237,a%2?ft:ht);for(let o=0;o<3;o++)d(s,0,.411+o*.139,-.348+o*.124,.346+o*.031,.228,.153,Tm[(a>>2)%6])}),d(t,0,.362,0,2.384,.032,1.35,"#45ae66"),Hn(6,.396,n=>d(t,n+.097,.379,0,.195,.011,1.346,"#55bd6e")),ae(t,0,.389,0,.257,.015,rt,16,Ga),d(t,0,.39,0,.029,.011,1.225,rt),Xt(n=>{d(t,0,.39,n*.604,2.244,.018,.031,rt),d(t,n*1.118,.39,0,.031,.018,1.228,rt),d(t,n*.841,.39,0,.026,.018,.678,rt),Xt(i=>{d(t,n*.98,.39,i*.339,.287,.018,.032,rt),d(t,n*1.122,.496,i*.216,.032,.219,.034,rt);let r=C(t,n*1.437,0,i*1.206,n*i*.718);Ce(r,0,.771,0,.047,1.497,yt,8),d(r,0,1.546,0,.633,.368,.122,yt),Hn(4,.143,a=>d(r,a,1.556,.065,.117,.269,.043,lf))}),d(t,n*1.122,.602,0,.032,.031,.474,rt)}),d(t,0,.371,1.581,1.241,.692,.354,sf),d(t,0,.758,1.577,1.422,.142,.46,ft),Hn(4,.272,n=>d(t,n,.288,1.758,.21,.553,.049,yt))}),ki("globe","\u661F\u73AF\u7EAA\u5FF5\u9986",2,2,t=>{Ce(t,0,.109,0,.929,.2,Cn,24),k(t,0,.376,0,.601,.771,.389,sf,24),Pn(16,.68,(i,r,a)=>d(t,i,.364,r,.056,.412,.102,ft,a,-.369)),Ce(t,0,.573,0,.747,.1,ht,24),Ce(t,0,.687,0,.323,.187,yt);let e=C(t,0,1.563,0,.353,0,-.339);ae(e,0,0,0,.901,.047,ht,36),Ce(e,0,0,0,.037,1.919,ht);let n=C(e);Fe(n,"y",.185),B(n,0,0,0,.738,.738,.738,"#297fc3",1),Hn(5,.225,i=>ae(n,0,i,0,Math.sqrt(.74**2-i*i),.013,Co,24,Ga)),Pn(8,0,(i,r,a)=>ae(n,0,0,0,.74,.013,Co,24,0,a*.5));for(let[i,r,a,s]of[[0,.589,.302,.198],[.38,.293,.226,.188],[.266,-.072,.171,.306],[1.911,.264,.24,.206],[2.031,-.072,.176,.199],[-1.234,.245,.179,.276],[-.917,-.24,.207,.256],[-.798,-.538,.139,.207],[2.646,-.533,.189,.167]]){let o=C(n,0,0,0,i,-r);B(o,0,0,.727,a,s,.076,"#8bd14c")}Xt(i=>De(t,i*.756,0,.734,.793,2))}),ki("balloon","\u70ED\u6C14\u7403\u9A7F\u7AD9",2,2,t=>{mt(t,0,0,1.89,1.92,Cn),Ce(t,0,.118,0,.813,.211,fl),Ce(t,0,.233,0,.832,.057,ft),Gs(t,.918,.67,3),d(t,0,.498,0,.711,.523,.711,"#a15b31"),Hn(3,.18,n=>d(t,0,.532+n,0,.763,.062,.763,ht)),Pn(4,.462,(n,i,r)=>{W(t,n,.732,i,n*.569,1.552,i*.569,.038,Dr),d(t,n,.522,i,.079,.429,.079,ft)},cl/4),Ce(t,0,1.337,0,.116,.323,yt),B(t,0,1.503,0,.096,.201,.096,lf);let e=C(t,0,2.518,0);Fe(e,"y",.119),k(e,0,-.624,0,.765,.214,.809,Fi,16),Ce(e,0,-.993,0,.267,.145,Fi),Pn(12,.452,(n,i,r,a)=>{let s=C(e,n,0,i,r),o=a%2?Fi:ht;B(s,0,0,0,.281,.938,.466,o,1),k(s,0,-.637,-.153,.233,.064,.739,o,8,.287),B(s,0,-.094,.429,.233,.131,.069,rt)}),Ce(e,0,.567,0,.424,.679,Fi),B(e,0,.837,0,.373,.142,.369,ht),Xt(n=>Tt(t,n*.765,0,.756,.151))}),ki("leaning","\u767D\u77F3\u659C\u5854",2,2,t=>{Ce(t,0,.063,0,.948,.124,Cn,24);let e=C(t,-.194,.123,0,0,0,-.124);Ce(e,0,1.35,0,.458,2.7,"#b57951",24),Ce(e,0,2.961,0,.294,.409,Dr,16);for(let n=0;n<7;n++){let i=n*.45,r=n===6?.394:.573;Ce(e,0,i+.043,0,r+.09,.113,rt,24),Ce(e,0,i+.126,0,r+.037,.057,Cn,24),Pn(13,r,(a,s,o)=>{Ce(e,a,i+.284,s,.047,.373,ft,8),d(e,a,i+.411,s,.133,.076,.124,rt,o)})}Ce(e,0,2.761,0,.661,.113,rt,24),Ce(e,0,3.193,0,.521,.123,ft,24),Ph(e,0,3.244,0,1.225,Fi),Xt(n=>De(t,n*.776,0,-.735,.991,2))}),ki("sailtower","\u5E06\u5F71\u9152\u5E97",3,3,t=>{of(t,3,3);let e="#2787b4";Ce(t,0,.173,0,1.182,.288,ft,24),Ce(t,0,.409,0,1.051,.21,yt,24),Ce(t,0,.597,0,1.172,.173,rt,24),Gs(t,1.429,1.05,6);let n=C(t,0,0,0,.174);Ce(n,-.688,2.509,0,.157,4.57,rt),k(n,-.688,5.101,0,.018,.069,.867,yt,8);for(let i=0;i<18;i++){let r=i/18,a=.749+.212*i,s=1.441*(1-r)+.817*Math.sin(r*cl),o=.931*(1-r*.756),l=s*.5-.68;d(n,l,a,0,s,.211,o,i%3===0?Xr:e),d(n,l,a+.099,0,s+.112,.041,o+.112,rt),i%3===0&&Xt(f=>{let u=r+.1667;W(n,s-.68,a-.091,o*.501*f,1.441*(1-u)+.817*Math.sin(u*cl)-.68,a+.541,.466*(1-u*.756)*f,.094,rt)})}Xt(i=>{W(n,-.668,.581,i*.61,-.689,4.769,i*.167,.128,rt),W(n,.768,.591,i*.695,-.689,4.769,i*.167,.109,ft)}),Ce(n,-.902,3.948,.043,.457,.171,rt,24),Ce(n,-.902,4.047,.043,.403,.052,"#4e977b",24),Xt(i=>d(n,-.902+i*.092,4.079,.043,.056,.017,.278,rt)),d(n,-.902,4.079,.043,.158,.017,.048,rt)})];var Et="#202b48",at="#95afbe",Je="#fff0c9",ii="#fff09d",pa="#acfff3",dl="#25b9d4";function ma(t,e,n,i){let r=[];function a(s,o,l,f){r.push({id:"link_"+t+"_"+s,theme:t,name:o,w:l,d:l,build(u){let h=l/3;d(u,0,.023,0,l-.036,.049,l-.036,i),d(u,0,.053,0,l-.055,.024,l-.055,e);let p=C(u,0,.065,0);p.scale.setScalar(h);for(let m of D){d(p,m*1.417,.008,0,.028,.016,2.84,n),d(p,0,.008,m*1.417,2.84,.016,.028,n);for(let b of D)d(p,m*1.395,.018,b*1.395,.085,.028,.085,i,ge/2);let _=m*1.19;if(t==="wild")for(let b of D)d(p,m*1.298,.046,b*.73,.15,.092,.574,i),le(4,.128,(x,v)=>Jt(p,m*1.298,.089,b*.73+x,v%2?"#f58099":ii,.074));else t==="ki"?(d(p,m*1.327,.081,-.329,.089,.16,1.885,i),d(p,m*1.327,.166,-.329,.114,.055,1.916,ne),le(4,.614,b=>{d(p,m*1.327,.13,b-.329,.125,.264,.128,i),d(p,m*1.327,.271,b-.329,.147,.059,.146,n)})):(d(p,m*1.334,.011,0,.087,.021,2.391,i),le(4,.586,b=>{d(p,m*1.334,.024,b,.044,.014,.297,t==="hero"?Ve:ii),le(4,.038,x=>d(p,m*1.334,.024,b+x+.293,.083,.016,.017,at))}));t==="wild"||t==="ki"?(Tt(p,_,.01,1.18,.168),Jt(p,_-.145*m,.014,1.22,t==="wild"?"#ff688d":"#ffae28",.085)):(d(p,m*.95,.015,1.28,.67,.03,.12,i),le(5,.1,b=>d(p,m*.95+b,.035,1.28,.045,.012,.092,n,-.35)));let M=C(p,m*.536,0,1.255);$(M,0,0,0,.075,.085,i,8),$(M,0,.084,0,.046,.165,ne,8),ia($(M,0,.235,0,.061,.084,t==="hero"?Ve:ii,8),t==="hero"?"#87e8ff":"#ffe197",.48,1.26,.21),$(M,0,.319,0,.071,.026,i,8)}for(let m=0;m<6;m++)d(p,0,.011,1.33-m*.169,.83,.021,.154,n);f(C(p,0,.021,-.065))}})}return[r,a]}function Ya(t,e,n,i,r,a,s=.48){let o=Fe(C(t,e,n,i),"y",.68),l=C(o,0,0,0,0,ge+s);ae(l,0,0,0,r,.023,a,48);for(let f of D)xe(l,f*r,0,0,r*.105,f<0?Ve:z)}function ri(t,e,n,i,r,a,s,o=0){let l=C(t,e,n,i,0,0,o);k(l,0,a*.19,0,r,.01,a*.38,s,6),k(l,0,a*.605,0,r*.79,r,a*.45,s,6),k(l,0,a*.915,0,0,r*.79,a*.17,pa,6)}function Qi(t,e,n,i,r,a){let s=it(C(t,e,n,i),"float",1.7,.066);ri(s,0,-r,0,r*.68,2*r,a),Ya(t,e,n,i,r*1.23,z)}function sn(t,e,n,i,r,a,s,o=L,l=16,f=dl){let u=C(t,e,n,i);$(u,0,0,0,r,a,s,2*l),$(u,0,a*.29,0,r+.013,a*.52,f,2*l);for(let h of[.03,.83])$(u,0,a*h,0,r+.045,.058,o,2*l);return ue(l,r+.014,(h,p,m,_)=>{if(d(u,h,a*.56,p,.035,a*.57,.036,o,m),_%3===1){let M=C(u,h,0,p,m);d(M,r*2.3/l,a*.648,0,r*3/l,.038,.023,Ve)}}),n+a}function vn(t,e,n,i,r,a,s=L){let o=C(t,e,n,i);d(o,0,.288,0,r,.576,.15,s);for(let l of D)d(o,l*r*.208,.249,.081,r*.39,.484,.028,Qn),d(o,l*r*.208,.383,.101,r*.39,.037,.016,Ve),d(o,l*.044,.226,.115,.018,.105,.026,z);d(o,0,.56,.06,r+.18,.075,.27,a),d(o,0,.53,.198,r+.12,.028,.014,ii),d(o,0,.018,.16,r+.135,.036,.24,s)}function _n(t,e,n,i,r,a=ne){k(t,e,n+r*.48,i,.014,.045,r*.96,a,10);for(let s of[.18,.29,.75])$(t,e,n+r*s,i,.054,.035,at,10);xe(t,e,n+r,i,.041,ii)}function Er(t,e,n,i,r,a,s=!1){let o=C(t,e,n,i,0,s?0:-ge);Re(o,0,0,0,r,Et,.09),ae(o,0,0,.046,r,.031,a,36);let l=Fe(C(o,0,0,.068),"z",1.45);ue(9,0,(f,u,h)=>{let p=C(l,0,0,0,0,0,h);d(p,.025,r*.51,0,r*.195,r*.73,.028,at,0,.06,.24)}),Re(o,0,0,.092,r*.24,a)}function gs(t,e,n,i,r,a,s=z){let o=C(t,e,n,i);ae(o,0,0,0,r,.104,a,48),ae(o,0,0,.091,r,.023,s,48),ue(16,r,(l,f,u)=>d(o,l,f,0,.067,.242,.215,s,0,0,-u))}var[r5,ui]=ma("realm","#91b563","#ece0ba","#776352");var Lh="#588136",Ys="#9195a7",Wa="#393448",xc="#95324a",wm="#be7438";function La(t,e,n,i,r,a,s){let o=C(t,e,0,n),l=Math.ceil(r/.93);for(let f=0;f<l;f++)tn(o,0,f*r/l,0,i,r/l,a,a===Wa?ne:Je,8);ue(8,i,(f,u,h)=>{d(o,f,r*.49,u,.064,r,.075,a,h),d(o,f,r+.079,u,i*.388,.171,.126,a,h)}),s?Aa(o,0,r+.066,0,i*1.23,i*2.43,s):Ci(o,0,r,0,a===Wa?Q:de)}function Dm(t,e,n,i,r,a,s){let o=Fe(C(t,e,n,i),"z",.64);ae(o,0,0,0,r*.78,.034,oe,32),ue(a,0,(l,f,u)=>{let h=C(o,0,0,0,0,0,u);d(h,0,r/2,0,.042,r,.04,oe),d(h,.053,r*.74,0,a>6?.119:.185,r*.48,.062,s)}),Re(o,0,0,.036,.093,z,.108)}function Em(t,e,n,i,r){let a=C(t,e,0,n);for(let s=0;s<8;s++)k(a,0,.055+s*.11,0,i*Math.sqrt(1-((s+1)/8)**2),i*Math.sqrt(1-(s/8)**2),.11,Lh,28).scale.z*=.91/i;d(a,0,.31,.523,i*1.48,.62,.39,Je),Le(a,0,.591,.506,i*1.72,.148,.55,gt,i*1.21,.39),Re(a,0,.344,.735,.325,r),ae(a,0,.344,.762,.327,.042,oe),Re(a,0,.344,.802,.049,z);for(let s of D)Nr(a,s*i*.557,.357,.754,.128,oe,ii);le(7,i*.189,(s,o)=>Jt(a,s,.713,.627,o%2?Q:L,.063)),d(a,-i*.377,.852,-.158,.163,.519,.172,wm),d(a,-i*.377,1.11,-.158,.214,.084,.214,oe)}function Ih(t,e=gt){for(let n of D){let i=C(t,n*.849,0,-.322);k(i,0,.744,0,.061,.197,1.49,oe,8),ue(6,.284,(r,a,s,o)=>{let l=1.33+o%3*.237;W(i,0,.601,0,r,l,a,.078,oe),B(i,r,l,a,.289,.357,.296,o%2?e:Lh,1)}),B(i,0,1.956,0,.388,.365,.421,e,1)}}function Uh(t,e,n=Ys){for(let i=-3;i<=3;i++){let r=e*(1-Math.abs(i)*.181);k(t,i*.341,r/2,-.46,.175,.423,r,n,7),k(t,i*.341,r+.179,-.46,.019,.181,.367,L,7)}}function kh(t,e,n,i){let r=it(C(t,e,n,i),"float",3,.043);ue(6,.113,(a,s,o,l)=>ri(r,a,0,s,.074,l%2?.331:.211,l%2?z:Q)),k(t,e,n-.087,i,.297,.099,.226,Wa,10)}ui("shire","\u590F\u5C14\u5706\u95E8\u5C45",2,t=>{Em(t,0,0,1.17,de),De(t,.93,0,-.635,.964)});ui("orchard","\u888B\u5E95\u679C\u5E84",3,t=>{Ih(t,z),Em(t,0,.203,1.053,xc);for(let e of D)pn(t,e*.831,0,1.14,.674,oe)});ui("mill","\u7EFF\u4E18\u98CE\u78E8\u574A",3,t=>{Em(t,.304,.14,.921,oe),La(t,-.575,-.239,.408,1.565,Je,xc),Dm(t,-.575,1.227,.328,.804,4,Je)});ui("inn","\u8DC3\u9A6C\u65C5\u820D",3,t=>{be(t,-.28,-.17,1.448,1.39,2,Je,xc,"gable","timber"),be(t,.709,.268,.789,1.104,1,Je,oe,"gable","timber"),Ci(t,-.259,1.836,0,xc)});ui("brew","\u9EA6\u6EAA\u917F\u9152\u574A",2,t=>{be(t,0,-.273,1.941,1.284,1,Je,Lh,"gable","timber"),Dm(t,.539,.661,.648,.573,12,wm);for(let e of[-.858,-.46])tn(t,e,0,.801,.157,.436,oe,ne,0)});ui("haven","\u5E7D\u8C37\u957F\u5ECA",4,t=>{Ih(t,z),be(t,0,.32,2.024,.847,2,L,de,"hip","arch"),La(t,-.464,-.473,.376,1.94,L,de),Bn(t,0,0,1.095,1.31)});ui("goldwood","\u91D1\u53F6\u6811\u5BAB",4,t=>{Ih(t,z),$(t,0,0,0,.225,1.817,oe),tn(t,0,1.141,0,.694,.685,Je,z,12),Aa(t,0,1.816,0,.835,.86,de);for(let e=0;e<20;e++)d(t,.65*Math.sin(e*.279),.055+e*.055,.65*Math.cos(e*.279),.247,.062,.4,oe,e*.279)});ui("swan","\u5929\u9E45\u767D\u6E2F",3,t=>{tn(t,0,0,0,.755,.894,L,z,12);for(let e of D)for(let n=0;n<5;n++)ri(t,e*(.49+n*.151),.48,.32-n*.221,.173,.716+n*.261,L,-e*.119);Qi(t,0,1.465,0,.433,Ve)});ui("moon","\u6708\u6CC9\u5723\u5802",3,t=>{La(t,0,-.546,.535,1.617,L,de),$(t,0,0,.566,.62,.196,Ve),ae(t,0,.184,.566,.61,.061,Je,36,ge),ae(t,0,1.028,.563,.49,.073,z),Qi(t,0,1.025,.563,.246,de)});ui("grey","\u7070\u6E2F\u5F15\u822A\u5854",3,t=>{La(t,0,-.24,.59,2.638,Ys),kh(t,0,2.841,-.24);for(let e of D)be(t,e*.715,.402,.716,.817,1,Je,de,"hip","arch")});ui("white","\u767D\u57CE\u4E03\u91CD\u53F0",4,t=>{for(let e=0;e<7;e++){let n=1.212-e*.132;$(t,0,e*.294,-e*.024,n,.291,L,36),ue(24,n,(i,r,a)=>d(t,i,e*.294+.177,r-e*.024,.052,.116,.021,ne,a)),$(t,0,e*.294+.261,-e*.024,n+.031,.049,at,36)}La(t,0,-.166,.297,2.806,L,ne),er(t,0,0,1.241,.447,.544,z,oe)});ui("mark","\u91D1\u9B03\u738B\u5385",3,t=>{be(t,0,0,1.859,1.5,2,oe,z,"gable","timber");for(let e of D)W(t,e*.875,1.361,.831,-e*.262,2.123,.831,.082,oe),Ci(t,e*.994,0,.895,de);Bn(t,0,0,1.104,1.05)});ui("fort","\u5723\u76D4\u5C71\u5821",4,t=>{Uh(t,1.653);for(let e of D)La(t,e*.851,.332,.384,1.329,Ys);d(t,0,.46,.407,1.57,.926,.534,Ys),er(t,0,0,.704,.696,.815,Je,oe),le(7,.159,e=>d(t,e,.986,.593,.094,.139,.14,Ys))});ui("watch","\u98CE\u4E91\u5C97\u54E8",2,t=>{La(t,-.15,-.135,.669,1.483,Ys);for(let e=0;e<5;e++)d(t,.905*Math.sin(e*.46),.192+e*.094,.905*Math.cos(e*.46),.24,.385+e*.188,.241,Ys,e*.46)});ui("fire","\u7FA4\u5C71\u70FD\u706B\u53F0",3,t=>{Uh(t,1.327),La(t,0,.317,.511,1.195,Ys),kh(t,0,1.393,.317);for(let e of D)De(t,e*.867,0,.596,.917,1)});ui("gate","\u661F\u7EB9\u77FF\u95E8",3,t=>{Uh(t,1.797,Wa),er(t,0,0,.075,1.206,1.47,at,ne),ae(t,0,1.48,.126,.325,.037,Ve);for(let e of D)ri(t,e*.687,0,.492,.2,1.301,Ve)});ui("forge","\u5B64\u5C71\u953B\u9020\u7089",3,t=>{be(t,0,0,1.46,1.385,1,Ys,Wa,"hip","arch");for(let e of D)La(t,e*.873,-.26,.342,e<0?1.425:1.793,Wa),kh(t,e*.873,e<0?1.65:2.01,-.26);Dm(t,0,.767,.863,.428,8,z)});ui("treasure","\u5C71\u8179\u5B9D\u5E93",3,t=>{Uh(t,1.176),tn(t,0,0,.203,.887,.848,Wa,wm,10),ue(9,.581,(e,n,i,r)=>ri(t,e,.85,n+.203,.193,.395+r*.062,z)),Qi(t,0,1.889,.109,.427,Ve)});ui("lake","\u957F\u6E56\u6C34\u69AD",3,t=>{$(t,0,0,0,1.301,.044,Ve);for(let e of D){for(let n of D)$(t,e*.724,0,n*.432,.079,.396,oe);be(t,e*.511,-.159,.953,1.166,e<0?2:1,Je,e<0?xc:de,"gable","timber",.383)}d(t,0,.366,0,2.363,.081,1.994,oe),Bn(t,0,0,1.232,.692,6)});ui("isengard","\u9ED1\u66DC\u56DB\u68F1\u5854",4,t=>{La(t,0,0,.516,2.694,Wa);for(let e of D)for(let n of D)Le(t,e*.471,0,n*.471,.564,3.642,.564,Wa,.036,.036);Qi(t,0,3.216,0,.294,Q)});ui("crater","\u672B\u65E5\u706B\u5C71\u6BBF",4,t=>{for(let e=0;e<7;e++)k(t,0,.152+e*.29,0,1.071-e*.12,1.279-e*.12,.321,e%2?Wa:"#60353b",10);ae(t,0,2.055,0,.382,.081,Q,28,ge),kh(t,0,2.244,0),er(t,0,0,1.13,.663,.688,ne,Q)});ui("veil","\u6697\u5F71\u53CC\u5821",3,t=>{for(let e of D)La(t,e*.697,0,.453,e<0?2.014:1.463,Wa,xc);d(t,0,1.117,0,1.202,.418,.566,Wa),le(5,.182,e=>d(t,e,1.126,.299,.048,.191,.035,Q))});ui("ranger","\u6E38\u4FA0\u6797\u5C4B",2,t=>{Ih(t),be(t,0,.269,1.269,1.082,1,Je,Lh,"gable","timber"),pn(t,.755,0,1.036,.693,oe)});ui("rune","\u79D8\u94F6\u523B\u5370\u9662",3,t=>{tn(t,0,0,0,.989,1.063,Ys,at,12);let e=Fe(C(t,0,1.671,0),"y",.49);ue(8,.76,(n,i,r)=>ri(e,n,-.468,i,.171,.899,at)),ae(e,0,0,0,.774,.051,Ve,32,ge),Qi(t,0,1.81,0,.377,de)});ui("crown","\u661F\u51A0\u8BAE\u4E8B\u5385",4,t=>{ue(5,.811,(e,n,i)=>La(t,e,n,.266,1.08-n*.591,L,de),Math.PI),La(t,0,0,.462,2.389,Je,z),Bn(t,0,0,1.051,.897,5)});var[a5,hi]=ma("shinobi","#dbc292","#fff1be","#934429");var Cr="#d9502f",Ja="#364b61",Fh="#79519c",bc="#df9d50";function s5(t,e,n,i,r){Le(t,0,e,0,n,.219,i,r,n*.754,i*.625),Le(t,0,e+.207,0,n*.77,.236,i*.644,r,n*.526,.043);for(let a of D){d(t,0,e,a*i*.495,n,.063,.069,oe),le(15,n/15,s=>W(t,s,e+.026,a*i*.501,s*.534,e+.444,0,.034,r));for(let s of D)W(t,a*n*.406,e,s*i*.414,a*n*.509,e+.139,s*i*.502,.075,r),xe(t,a*n*.512,e+.139,s*i*.502,.042,z)}d(t,0,e+.448,0,n*.626,.081,.091,r)}function o5(t,e,n,i,r=Q){let a=it(C(t,e,n,i),"sway",2.311,.159,e);$(a,0,-.23,0,.012,.23,oe),B(a,0,-.224,0,.108,.142,.108,r,1);for(let s of[-.366,-.225,-.103])$(a,0,s,0,s===-.225?.111:.068,.024,ne);xe(a,0,-.406,0,.046,ii)}function ul(t,e,n,i,r,a){Re(t,e,n,i,r,Je),ae(t,e,n,i+.022,r,.024,a);for(let s=0;s<32;s++){let o=s*.297,l=r*(.065+s*.021);xe(t,e+l*Math.sin(o),n+l*Math.cos(o),i+.043,r*.091,a)}}function Gr(t,e,n,i,r,a,s,o=Je){let l=C(t,e,0,n);be(l,0,0,i,r,a,o,s,"open","timber"),s5(l,a*.62,i+.334,r+.358,s);for(let f of D)o5(l,f*i*.436,a*.613,r/2+.129)}function Cm(t,e,n,i,r,a,s){$(t,e,n,i,r,a,Je);for(let o of[0,.829])$(t,e,n+a*o,i,r+.017,a*.171,s);for(let o of[.194,.771])$(t,e,n+a*o,i,r+.012,.034,z);$(t,e,n+a,i,r*.539,.099,oe),ul(t,e,n+a*.495,i+r,r*.648,ne)}function Bh(t,e,n,i,r){let a=Fe(C(t,e,n,i),"z",1.13);ue(4,0,(s,o,l)=>{let f=C(a,0,0,0,0,0,l);Le(f,0,0,0,r*.727,r,r*.176,Ja),W(f,-r*.323,0,.048,0,r,.024,.043,at)}),Re(a,0,0,0,r*.31,z,.125),Re(a,0,0,.082,r*.166,ne)}function Ws(t,e,n,i,r,a){let s=C(t,e,0,n);for(let o=0;o<r;o++){let l=i*(1-o*.104);tn(s,0,o*.69,0,l,.69,Je,a,10),k(s,0,o*.69+.69,0,l*.789,l*1.239,.181,a,24)}Qt(s,0,r*.69,0,i*.738,a,.58)}function Pm(t){for(let e of D)De(t,e*.962,0,-.664,1.384,1)}hi("leaf","\u6728\u53F6\u8BAE\u4E8B\u697C",4,t=>{Ws(t,0,-.176,.887,3,Cr);for(let e of D)Ws(t,e*.876,.215,.389,2,Cr);Qe(t,0,0,.723,.413,.598,0,oe),ul(t,0,1.614,.663,.362,Cr),_n(t,0,2.512,-.165,.821)});hi("gate","\u68EE\u9690\u6751\u95E8",3,t=>{for(let e of D)d(t,e*.891,.696,0,.629,1.391,.649,de),le(5,.116,n=>d(t,n+e*.891,.677,.337,.048,1.344,.046,oe)),o5(t,e*.514,1.223,.231);d(t,0,1.354,0,2.294,.254,.576,Cr),s5(t,1.484,2.569,.933,Ja),ul(t,0,1.379,.336,.262,Q)});hi("ramen","\u9E23\u6F6E\u62C9\u9762\u9986",2,t=>{Gr(t,0,-.268,1.938,1.111,1,Cr),qn(t,0,.64,.346,2.01,Q,.302,11),d(t,0,.321,.659,1.893,.074,.216,oe),le(5,.343,e=>{$(t,e,0,.973,.044,.175,ne),$(t,e,.174,.973,.114,.056,Cr)}),k(t,0,1.254,0,.474,.24,.335,L,32),$(t,0,1.422,0,.414,.024,bc);for(let e=0;e<5;e++)ae(t,0,1.456,0,.127+e*.052,.019,Je,24,ge);for(let e of D)W(t,.134+e*.061,1.444,0,.604+e*.086,1.99,0,.031,oe);ul(t,0,1.288,.4,.129,Q)});hi("academy","\u5FCD\u672F\u5B66\u5802",3,t=>{Gr(t,-.307,-.158,1.576,1.348,2,de),Ws(t,.806,.179,.369,2,Ja),pn(t,-.321,.621,.742,1.53,oe),d(t,-.321,.618,.636,1.63,.054,.284,oe),ul(t,-.333,1.36,.764,.211,Q)});hi("scroll","\u5C01\u5370\u5377\u8F74\u9986",3,t=>{Gr(t,0,-.29,1.164,1.213,2,Ja);for(let e of D)Cm(t,e*.927,0,.253,.301,e>0?1.685:1.259,e>0?Q:de);Cm(t,0,1.662,-.29,.298,.843,Q)});hi("smith","\u624B\u91CC\u5251\u5DE5\u623F",3,t=>{Gr(t,0,0,1.83,1.204,1,Ja,"#b5744e");for(let e of D)$(t,e*.746,0,-.44,.172,1.504,ne,9);Bh(t,0,1.338,.597,.708)});hi("exam","\u4E2D\u5FCD\u8BD5\u70BC\u573A",4,t=>{tn(t,0,0,0,1.111,.81,bc,oe,20),$(t,0,.817,0,1.051,.027,Je,40);for(let e of[.417,.843,1.09])ae(t,0,.845,0,e,.022,Cr,36,ge);ue(12,1.062,(e,n,i,r)=>{let a=C(t,e,.825,n,i);d(a,0,.086,0,.499,.143,.236,r%2?Cr:de),n<.01&&($(a,0,0,0,.042,.536,oe),d(a,0,.561,0,.628,.061,.496,Ja,0,-.26))}),Qe(t,0,0,1.126,.466,.591)});hi("target","\u82E6\u65E0\u7EC3\u4E60\u573A",2,t=>{Pm(t),Gr(t,0,-.479,1.189,.782,1,oe);for(let e of[-1,0,1]){$(t,e*.68,0,.656,.061,.839,oe);let n=it(C(t,e*.68,.763,.656),"sweep",2,.379,e);for(let i=0;i<4;i++)Re(n,0,0,i*.032,.293-i*.073,i%2?Q:Je)}});hi("sand","\u7802\u9690\u98CE\u5854",3,t=>{for(let e of D)Ws(t,e*.853,.183,.386,2,bc);k(t,0,1.019,-.16,.419,.768,2.038,bc,12);for(let e=0;e<6;e++)$(t,0,.298+e*.281,-.16,.768-e*.048,.069,oe,12);Er(t,0,2.131,-.16,.634,Cr,!0),Qe(t,0,0,.604)});hi("mist","\u96FE\u6E2F\u6C34\u5F71\u9601",3,t=>{$(t,0,0,0,1.308,.046,Ve,36),Ws(t,0,-.335,.75,3,de);for(let e of D)pn(t,e*.391,.091,.913,.917,oe,ge),d(t,e*.229,.081,.921,.451,.093,.906,oe)});hi("cloud","\u96F7\u4E91\u5C71\u5BE8",4,t=>{for(let e of[-1,0,1]){let n=1.234+e*.577;k(t,e*.786,n/2,0,.351,.554,n,at,7);let i=C(t,e*.786,n,0);Ws(i,0,0,.346,e?1:2,z),_n(i,0,e?.91:1.587,0,.617)}});hi("stone","\u5CA9\u9690\u8981\u585E",3,t=>{for(let e=-2;e<=2;e++){let n=1.934-Math.abs(e)*.484;k(t,e*.49,n/2,-.286,.263,.386,n,bc,6),$(t,e*.49,n,-.286,.311,.142,Cr,6)}Gr(t,0,.485,1.462,.683,1,Cr)});hi("rain","\u96E8\u57CE\u7BA1\u5854",3,t=>{Ws(t,-.193,0,.563,3,Ja);for(let e of D)le(4,.329,(n,i)=>{let r=e*.891,a=1.818-n*1.645;$(t,r,0,n,.115,a,at);for(let s=.215;s<a;s+=.348)$(t,r,s,n,.139,.052,ne);$(t,r,a,n,.146,.085,i%2?Q:ne)});Bh(t,-.193,1.378,.694,.397)});hi("healer","\u6A31\u82B1\u533B\u7597\u9662",3,t=>{Gr(t,0,0,1.546,1.16,2,de,L);for(let e of D)De(t,e*1.021,0,.628,.885,3);Re(t,0,1.287,.826,.277,L);for(let e of[0,ge])d(t,0,1.287,.863,.117,.383,.042,Q,0,0,e)});hi("tea","\u56E2\u5B50\u8336\u5BEE",2,t=>{Gr(t,0,-.266,1.667,1.18,1,de),qn(t,0,.607,.394,1.71,de);let e=C(t,0,1.056,0,0,0,-.712);$(e,0,-.256,0,.031,1.356,oe);for(let n=0;n<3;n++)xe(e,0,.123+n*.346,0,.205,[gt,Je,"#f68ca4"][n]);d(t,0,.159,.864,1.571,.142,.189,Cr)});hi("bath","\u6C64\u9690\u6E29\u6CC9",3,t=>{Gr(t,0,-.565,1.993,1.02,1,Ja),$(t,0,0,.603,.638,.138,Ve),ue(14,.651,(e,n,i,r)=>B(t,e,.12,n+.603,.19,.16,.172,r%2?at:ne));for(let e of D){De(t,e*1.08,0,.163,.796,3);let n=it(C(t,e*.217,.41,.556),"float",1.501,.135,e);for(let i=0;i<3;i++)xe(n,i*.031,i*.195,0,.111-i*.021,L)}});hi("fan","\u7130\u6247\u5B97\u7960",3,t=>{Gr(t,0,0,1.804,1.208,1,ne);let e=it(C(t,0,.96,0),"sway",1.05,.13);for(let n=-5;n<=5;n++){let i=C(e,0,0,0,0,0,n*.202);d(i,0,.69,0,.031,1.38,.056,oe),d(i,0,1.041,0,.212,.615,.054,n%2?Cr:Q),d(i,0,1.324,0,.276,.07,.057,z)}});hi("moon","\u6708\u8F6E\u7ED3\u754C\u53F0",3,t=>{tn(t,0,0,0,.897,.741,ne,Fh,12);let e=Fe(C(t,0,1.548,0),"z",.427);for(let n of[.552,.76])ae(e,0,0,0,n,.048,Fh,36);ue(6,.656,(n,i)=>ul(e,n,i,0,.127,Q)),Qi(t,0,1.548,0,.304,Ve)});hi("summon","\u901A\u7075\u5951\u7EA6\u6BBF",4,t=>{Pm(t),Gr(t,0,-.226,1.491,1.211,2,Fh);for(let e of D)Cm(t,e*.923,0,.693,.226,1.294,Ja);ul(t,0,1.322,.654,.358,Fh),ae(t,0,.041,.865,.457,.033,z,28,ge)});hi("anbu","\u6697\u90E8\u5BC6\u9601",2,t=>{Gr(t,0,0,1.389,1.184,2,ne,Ja);for(let e of D)W(t,e*.759,.679,.713,-e*.744,1.928,.713,.067,at);Bh(t,0,1.387,.798,.366)});hi("bamboo","\u7AF9\u6797\u9053\u573A",3,t=>{Gr(t,0,.1,1.553,1.277,1,de);for(let e of D)le(6,.283,(n,i)=>{let r=1.543-n*.879;$(t,e*1.111,0,n-.28,.064,r,de,8);for(let a=.25;a<r;a+=.298)$(t,e*1.111,a,n-.28,.075,.035,gt,8);B(t,e*1.111,r,n-.28,.211,.378,.167,gt).rotation.z=e*.471})});hi("signal","\u70FD\u70DF\u4F20\u4EE4\u7AD9",2,t=>{Ws(t,0,0,.677,2,Cr),_n(t,0,1.734,0,1.239);for(let e=0;e<3;e++)d(it(C(t,0,2.013+e*.324,0),"sweep",2,.632,e),.334,0,0,.671,.212,.034,[de,Q,z][e])});hi("forest","\u5BC6\u6797\u8BD5\u70BC\u5854",3,t=>{Pm(t),Ws(t,0,.371,.538,4,Ja);for(let e of D)De(t,e*.967,0,.534,1.023,1)});hi("puppet","\u5080\u5121\u673A\u5173\u574A",3,t=>{Gr(t,0,-.134,1.699,1.119,2,Cr);for(let e of D){let n=Fe(C(t,e*.526,1.42+e*.212,.784),"z",e*.732);ae(n,0,0,0,.412,.068,oe),ue(12,.458,(i,r,a)=>d(n,i,r,0,.091,.153,.108,z,0,0,-a)),Bh(n,0,0,.084,.326)}});hi("kage","\u4E94\u5F71\u4F1A\u76DF\u697C",4,t=>{ue(5,.895,(e,n,i,r)=>Ws(t,e,n,.32,2,[de,Cr,at,bc,Ja][r]),Math.PI),Gr(t,0,0,1.041,.991,3,Q),ul(t,0,2.033,.664,.236,z)});var[l5,W9]=ma("nba","#63788b","#fff9c8","#243048");function J9(t,e,n){let i=C(t,0,.132,0);d(i,0,-.061,0,1.956,.122,1.184,e),le(14,.067,(r,a)=>d(i,0,.004,r,1.73,.012,.067,a%2?"#e69a48":"#f5b969")),d(i,0,.014,0,.014,.008,.934,L);for(let r of D){d(i,0,.014,r*.464,1.731,.008,.014,L),d(i,r*.86,.014,0,.013,.008,.939,L),d(i,r*.692,.015,0,.316,.008,.296,e),ae(i,r*.531,.022,0,.117,.008,L,24,ge);for(let a=-9;a<9;a++){let s=a*An/18;W(i,r*(.78-.402*It(s)),.022,.402*vt(s),r*(.78-.402*It(s+An/18)),.022,.402*vt(s+An/18),.014,L)}d(i,r*.931,.139,0,.062,.278,.081,Et),d(i,r*.859,.262,0,.184,.03,.036,at),d(i,r*.784,.259,0,.024,.136,.223,L),d(i,r*.767,.259,0,.014,.083,.125,ne),ae(i,r*.711,.234,0,.049,.011,Q,16,ge),ue(8,.044,(a,s)=>W(i,r*.711+a,.23,s,r*.711+a*.64,.155,s*.64,.004,L))}$(i,0,.018,0,.149,.01,e,32),wn(C(i,0,.035,0,0,-ge),0,0,0,.113,n)}function Nd(t,e,n,i,r){let a=Fe(C(t,e,n,i),"y",.89);B(a,0,0,0,r,r,r,"#f8802b",2);for(let s of[0,ge])ae(a,0,0,0,r,.009,Et,32,0,s);ae(a,0,0,0,r,.009,Et,32,ge);for(let s of D)ae(a,0,s*r*.728,0,r*.684,.008,Et,24,ge)}function f5(t,e,n,i,r){for(let a=-10;a<10;a++){let s=a*.126;W(t,s,n+i*(1-s*s/1.588),e,s+.126,n+i*(1-(s+.126)**2/1.588),e,.057,r)}}function pi(t,e,n,i,r,a){W9(t,e,4,s=>{J9(s,n,i);let o=[16,24,12,32,20][r],l=[.69,.89,.535,1,.73][r];function f(u,h){let p=An*2*u/o,m=_=>Math.sign(_)*Math.abs(_)**l;return[(1.022+h*.067)*m(vt(p)),(.641+h*.103)*m(It(p))]}for(let u=0;u<5;u++)for(let h=0;h<o;h++){let[p,m]=f(h-.5,u),[_,M]=f(h+.5,u),b=Math.hypot(p-_,m-M),x=Math.atan2(m-M,_-p),v=C(s,(p+_)/2,0,(m+M)/2,x),E=.222+u*.101+(r===2?.106:0)*Math.abs(vt(x));if(d(v,0,E/2,0,b+.026,E,.144,u===4?Et:u%2?n:i),u!==4){le(5,b*.181,(A,F)=>d(v,A,E+.028,0,b*.148,.065,.072,F===0?at:(h+u)%4===1?i:n));continue}d(v,0,.343,.077,b,.276,.033,"#396586"),d(v,0,.479,.095,b,.027,.026,Ve),le(3,b*.299,A=>d(v,A,.343,.103,.019,.265,.029,at)),d(v,0,E,.012,b+.052,.117,.212,n),d(v,0,E+.059,.016,b+.062,.027,.215,i),d(v,0,.112,.084,b,.152,.044,n),(r===2||r===0)&&W(v,-b*.43,.043,.101,b*.43,.561,.101,.039,i),(r===1||r===4)&&d(v,-b*.415,.346,.12,.049,.655,.071,i)}vn(s,0,0,1.19,.632,n,i);for(let u of D)d(s,u*.551,.313,1.123,.143,.628,.194,n),le(4,.084,h=>d(s,u*.551,.356+h,1.226,.106,.041,.029,ii));a(s,n,i)})}function Rm(t,e,n,i,r,a){let s=C(t,e,n,i);d(s,0,0,0,r,.345,.109,a),d(s,0,0,.064,r-.043,.29,.033,Et);for(let o of D)le(4,.049,l=>d(s,o*r*.305,l,.091,r*.218,.023,.021,o>0?Ve:z));wn(s,0,0,.101,.115,L)}function Hh(t,e,n,i){ue(n,1,(r,a,s,o)=>{let l=C(t,1.16*r,.69,.953*a,s);Le(l,0,0,0,.25,o%2?i:i*.618,.154,e,.028,.026),xe(l,0,o%2?i:i*.618,0,.028,ii)})}function Vd(t,e,n=1.113){for(let i of D)for(let r of D){let a=C(t,i*.928,0,r*.715,i*r*.667);$(a,0,0,0,.033,n,at),d(a,0,n,0,.419,.227,.067,e);for(let s of[-.05,.05])le(4,.092,o=>Re(a,o,n+s,.049,.04,ii))}}function _c(t,e,n,i=1.163){let r=C(t,0,e,0);r.scale.z=.813,ae(r,0,0,0,i,.079,n,48,ge)}function Nh(t,e,n){for(let i of D)for(let r=-6;r<=6;r++){let a=r*.154,s=n*(1-a*a);W(t,a,.648,i*.981,a,.684+s,i*.731,.152,e,.051),W(t,a,.651,i*1.106,a,.684+s,i*.731,.021,L)}}function Od(t,e,n){for(let i of D)f5(t,i*.821,.562,n,e),le(9,.234,r=>W(t,r,.643,i*.821,r,.562+n*(1-r*r/1.588),i*.821,.021,at))}function $d(t,e){for(let n of D)$(t,n*.417,.615,-.962,.037,.679,at);Rm(t,0,1.236,-.962,1.041,e)}function c5(t,e,n){_c(t,.995,e),ue(16,1,(i,r,a,s)=>d(t,i*1.16,.826,r*.953,.092,.366,.079,s%2?n:e,a))}var Lm="#54238e",Q9="#08805b",Vh="#ff7722",Mc="#1a54bf";var Im="#25bbd6";pi("la","\u6D1B\u57CE\u7D2B\u91D1\u9986",Lm,z,1,(t,e,n)=>{Hh(t,n,16,.548),Nd(t,0,1.081,1.069,.277)});pi("boston","\u6CE2\u57CE\u7EFF\u836B\u9986",Q9,L,0,(t,e,n)=>{Od(t,e,.644),$d(t,n);for(let i of D)wn(t,i*.529,.894,.863,.114,z)});pi("ny","\u7EBD\u7EA6\u82B1\u56ED\u9986",Mc,Vh,3,(t,e,n)=>{c5(t,e,n),_c(t,1.104,n),Nd(t,0,1.358,-.929,.291)});pi("bay","\u91D1\u6E7E\u5927\u6865\u9986",Mc,z,4,(t,e,n)=>{for(let i of D)d(t,i*.792,.762,.82,.106,1.512,.137,n),le(8,.174,r=>W(t,i*.792,1.473,.82,r,.69,.932,.014,n));Rm(t,0,.829,1.137,.831,e)});pi("chicago","\u829D\u57CE\u7EA2\u89D2\u9986",Q,Et,2,(t,e,n)=>{Nh(t,e,.407);for(let i of D)W(t,i*.861,.665,.824,i*1.312,1.457,.344,.149,L)});pi("miami","\u8FC8\u57CE\u9713\u8679\u9986","#e84497",Im,1,(t,e,n)=>{_c(t,.716,n),_c(t,.881,e,1.059),Vd(t,n,1.222)});pi("dallas","\u8FBE\u62C9\u65AF\u661F\u9986",Et,at,0,(t,e,n)=>{Nh(t,n,.636),wn(t,0,1.068,.926,.349,Mc)});pi("houston","\u4F11\u57CE\u5347\u7A7A\u9986",Q,L,4,(t,e,n)=>{for(let i of D)$(t,i*1.18,.51,0,.161,.67,L),k(t,i*1.18,1.358,0,.012,.16,.356,e,12);Od(t,e,.447)});pi("denver","\u4E39\u4F5B\u96EA\u5CF0\u9986",Et,z,2,(t,e,n)=>{Hh(t,L,12,.768),Rm(t,0,.861,1.106,.855,n)});pi("phoenix","\u51E4\u51F0\u57CE\u65E5\u5195\u9986",Lm,Vh,3,(t,e,n)=>{let i=Fe(C(t,0,1.095,-.894),"z",.46);Re(i,0,0,0,.357,n),ue(14,.443,(r,a,s)=>d(i,r,a,0,.072,.214,.053,z,0,0,-s)),_c(t,.721,n)});pi("toronto","\u591A\u4F26\u591A\u67AB\u706B\u9986",Q,at,0,(t,e,n)=>{$d(t,e);for(let i of D)_n(t,i*1.194,.625,0,1.36,n),$(t,i*1.194,1.584,0,.207,.139,e)});pi("brooklyn","\u5E03\u57CE\u9ED1\u94A2\u9986",Et,L,2,(t,e,n)=>{Od(t,e,.833);for(let i of D)W(t,i*1.169,.581,.812,-i*.566,1.209,.812,.046,n)});pi("philly","\u8D39\u57CE\u949F\u697C\u9986",Mc,Q,4,(t,e,n)=>{Vd(t,e),k(t,0,1.088,1.121,.141,.271,.362,z,16),xe(t,0,.893,1.121,.078,n),f5(t,1.132,.553,.817,e)});pi("atlanta","\u4E9A\u57CE\u7EA2\u7FFC\u9986",Q,z,1,(t,e,n)=>{for(let i of D)for(let r=0;r<6;r++)W(t,i*.607,.648,.633-r*.202,i*1.25,1.363-r*.119,.397-r*.198,.144,r%2?n:e)});pi("milwaukee","\u5BC6\u57CE\u68EE\u6797\u9986","#165749",Je,0,(t,e,n)=>{Nh(t,e,.34),Vd(t,e,1.379),$d(t,n)});pi("portland","\u6CE2\u7279\u5170\u73AB\u7470\u9986",Et,Q,3,(t,e,n)=>{ue(16,1,(i,r,a)=>B(t,i*1.14,.878,r*.913,.22,.262,.114,n,1).rotation.set(-.462,a,0,"YXZ")),Nd(t,0,.93,1.186,.184)});pi("sac","\u56FD\u738B\u5149\u675F\u9986",Lm,at,2,(t,e,n)=>{Hh(t,e,10,.446);for(let i of D)W(t,i*.74,.673,-.837,0,2.051,-.837,.06,Ve),_n(t,i*.74,.653,-.837,1.06,n)});pi("indy","\u5370\u57CE\u8D5B\u9053\u9986",z,Et,4,(t,e,n)=>{c5(t,n,e);for(let i=-5;i<=5;i++)for(let r of D)d(t,i*.111,.922+r*.056,1.042,.11,.11,.041,(i+r/2+.5)%2?L:Et)});pi("memphis","\u5B5F\u57CE\u84DD\u8C03\u9986",Im,Et,0,(t,e,n)=>{Od(t,e,.394);for(let i=-4;i<=4;i++)$(t,i*.211,.643,-.784,.085,.655+.318*It(i*1.66),i%2?n:at)});pi("orlando","\u5965\u5170\u591A\u9B54\u661F\u9986",Mc,at,3,(t,e,n)=>{Vd(t,e);let i=Fe(C(t,0,1.238,-.814),"z",.537);wn(i,0,0,0,.549,z),ae(i,0,0,0,.55,.047,n)});pi("minn","\u660E\u5DDE\u51B0\u6E56\u9986","#23508c","#83dcce",1,(t,e,n)=>{Hh(t,n,20,.513),_c(t,.953,L,1.019),$d(t,e)});pi("okc","\u96F7\u9706\u7A79\u9876\u9986",Im,Vh,2,(t,e,n)=>{Nh(t,e,.584);for(let i of D)W(t,i*1.161,.71,.354,i*.159,1.265,-.889,.095,n)});pi("spurs","\u94F6\u57CE\u9A6C\u523A\u9986",Et,at,0,(t,e,n)=>{Vd(t,e),Od(t,n,.503),Nd(t,0,1.378,-.829,.279)});pi("utah","\u76D0\u6E56\u5CE1\u8C37\u9986","#573888",z,4,(t,e,n)=>{for(let i of D)le(11,.191,(r,a)=>d(t,r,.836,i*.874,.167,.433+.383*vt(a*1.432),.179,a%2?n:Vh));$d(t,e)});pi("pacific","\u592A\u5E73\u6D0B\u5E06\u5F71\u9986",Q,Mc,1,(t,e,n)=>{for(let i of D){_n(t,i*.573,.64,i*.883,1.039);for(let r=0;r<11;r++)W(t,i*.573,1.573-r*.083,i*.883,i*(.379-r*.143),.686,i*.883,.093,r%3?L:n)}Nd(t,0,.922,1.148,.216)});var[d5,mi]=ma("wild","#afd86c","#ffe4ad","#498569");function Um(t,e,n,i,r,a){let s=C(t,e,n,i);ue(8,r*.62,(o,l,f,u)=>{let h=C(s,o,u%2*.04,l,f,-.26);B(h,0,0,0,r*.28,r*.196,r*.5,a,1),d(h,0,r*.176,0,.022,.024,r*.48,Je)}),B(s,0,.085,0,r*.42,r*.29,r*.42,z,1),ue(9,r*.277,(o,l)=>xe(s,o,r*.25+.074,l,.046,Ke))}function Oh(t,e,n,i,r){let a=C(t,0,e,n);if(Re(a,0,0,0,.241,L,.083),ae(a,0,0,.045,.228,.024,i),r==="heal")for(let s of[0,ge])d(a,0,0,.062,.1,.316,.04,Q,0,0,s);else if(r==="bolt"){for(let s of D)d(a,-s*.033,s*.068,.078,.09,.199,.033,z,0,0,-.58);d(a,0,0,.078,.179,.054,.03,z)}else wn(a,0,0,.064,.16,i)}function ff(t,e,n=.91){sn(t,0,0,0,n,.79,L,e),vn(t,0,0,n,.51,e),$(t,0,.764,0,n+.12,.108,e,40),$(t,0,.865,0,n+.06,.06,L,40)}function km(t,e=gt){for(let n of D)De(t,n*1.086,0,-.91,.765,e===_t?3:0),le(3,.2,i=>Jt(t,n*1.21,.014,i+.57,e,.105))}mi("clinic","\u82B1\u51A0\u7CBE\u7075\u4E2D\u5FC3",3,t=>{for(let e of D)sn(t,e*.791,0,-.08,.47,.72,Je,Q),Qt(t,e*.791,.7,-.08,.5,Ze,.76),Um(t,e*.935,.285,.786,.284,_t);sn(t,0,0,0,.673,1.14,L,Q),Qt(t,0,1.1,0,.771,Q,.6),ue(10,.68,(e,n,i)=>d(t,e,1.325,n,.048,.038,.17,L,i,-.65)),vn(t,0,0,.706,.62,Q),Oh(t,.963,.729,Q,"heal"),Um(t,0,1.69,0,.396,_t)});mi("meadow","\u82BD\u53F6\u9053\u9986",3,t=>{km(t,_t),ff(t,de,.812);for(let e of D){let n=C(t,e*.508,1.24,0,0,0,-e*.74);B(n,0,.17,0,.36,.815,.28,gt,1),W(n,0,-.36,.251,0,.84,.115,.04,Je)}Um(t,0,1.677,0,.722,_t)});mi("tidal","\u6F6E\u65CB\u9053\u9986",3,t=>{ff(t,Ue);for(let e=0;e<3;e++){let n=C(t,0,.998+e*.236,0,0,.18*(e-1));ae(n,0,0,0,.836-e*.173,.137,e%2?L:Ft,48,ge)}B(t,0,1.405,0,.532,.715,.532,Ue,2),Ya(t,0,1.69,0,.734,pa,.66),Oh(t,.81,.985,Ft)});mi("surge","\u96F7\u9E23\u9053\u9986",3,t=>{be(t,0,0,1.5,1.49,2,Ke,ne,"flat","glass");for(let e of D){sn(t,e*.957,0,-.08,.312,1.378,ne,z,10);for(let n=0;n<4;n++)$(t,e*.957,1.39+n*.119,-.08,.32-n*.043,.082,n%2?ne:z);_n(t,e*.957,1.84,-.08,.574)}Er(t,0,1.33,0,.58,z),Oh(t,1.09,.832,ne,"bolt")});mi("ember","\u7194\u5CA9\u9053\u9986",3,t=>{ff(t,Ze,.842);for(let e=0;e<4;e++)k(t,0,1.05+e*.202,0,.808-e*.129,.994-e*.129,.258,e%2?"#803948":"#ad4937",10);ae(t,0,1.81,0,.442,.07,z,30,ge),ue(7,.264,(e,n,i,r)=>ri(t,e,1.8,n,.145,.41+r*.044,r%2?z:Ze));for(let e of D)ri(t,e*1.02,0,.25,.275,1.048,Ze,-e*.225)});mi("glacier","\u6781\u5149\u51B0\u9986",3,t=>{ff(t,Ft,.74);for(let e=-3;e<=3;e++)ri(t,e*.322,.15,-.527,.292,2.32-Math.abs(e)*.355,e%2?Ve:Ue,-e*.095);Qi(t,0,1.416,.245,.38,pa);for(let e of D)ri(t,e*.827,0,.731,.225,.74,dl)});mi("dream","\u5FF5\u529B\u661F\u9986",3,t=>{ff(t,Fn,.77),B(t,0,1.103,0,.856,.321,.856,Hr,1),gs(t,0,1.749,-.11,.811,Fn,z),Qi(t,0,1.827,0,.465,_t),ue(8,1.069,(e,n,i)=>{n<.72&&$(t,e,0,n,.093,1.054,Hr,8)})});mi("stone","\u5316\u77F3\u7814\u7A76\u6240",3,t=>{be(t,0,-.14,1.838,1.36,2,Je,"#ae6941","gable","arch");for(let e of D){q9(t,e*.92,.652,.307);for(let n=0;n<4;n++)W(t,e*.43,.1,-.62+n*.348,e*1.25,1.094,-.62+n*.348,.092,Je)}Re(t,0,1.419,.655,.243,oe);for(let e=0;e<27;e++){let n=e*.345,i=.212-e*.007;xe(t,Math.sin(n)*i,1.419+Math.cos(n)*i,.693,.038,Je)}});function q9(t,e,n,i){k(t,e,.36,n,i*.7,i,.72,"#c68855",7),ri(t,e,.692,n,.158,.495,z)}mi("nest","\u98DE\u884C\u9A7F\u7AD9",3,t=>{sn(t,0,0,0,.53,1.206,Je,Ue),vn(t,0,0,.522,.465,Ue),$(t,0,1.2,0,1.04,.158,L,36),Qt(t,0,1.36,0,.571,Ft);for(let e of D)for(let n=0;n<5;n++){let i=C(t,e*(.783+n*.099),1.473+n*.102,0,0,0,e*.47);B(i,0,0,0,.124,.363,.377,n%2?Ve:L,1)}Ya(t,0,1.84,0,.48,z)});mi("shade","\u6708\u5F71\u9053\u9986",3,t=>{be(t,0,0,1.369,1.177,2,Hr,Fn,"gable","arch");for(let e of D){let n=e<0?1.56:.963;sn(t,e*.848,0,-.21,.322,n,ne,Fn,9),k(t,e*.848,n+.392,-.21,.014,.44,.794,Fn,10),xe(t,e*.848,n+.827,-.21,.087,z)}ae(t,0,1.76,.153,.364,.082,Ke),wn(t,0,1.72,.193,.18,_t)});mi("orchard","\u6811\u679C\u57F9\u80B2\u5C4B",2,t=>{be(t,0,-.12,1.577,1.37,1,Je,Q,"gable","shutter"),qn(t,0,.588,.566,1.56,de),ue(5,.341,(e,n,i,r)=>B(t,e,1.303,n,.329,.349,.329,r%2?Ze:Q,1));for(let e of D)B(t,.175*e,1.739,0,.163,.377,.176,gt).rotation.z=-e*.93,De(t,1.062*e,0,.2,.775),le(3,.146,n=>xe(t,e*1.048+n,.136,.911,.094,Ze))});mi("egg","\u5F69\u6591\u5B75\u80B2\u56ED",2,t=>{km(t),ff(t,gt,.852);let e=it(C(t,0,.94,0),"sway",1.9,.105);B(e,0,.587,0,.616,.83,.616,Je,2),ue(7,.566,(n,i,r,a)=>B(e,n,.47+a%2*.29,i,.139,.158,.1,a%2?gt:de,1).rotation.y=r),ae(t,0,.977,0,.565,.118,z,36,ge)});mi("lab","\u56FE\u9274\u5B9E\u9A8C\u5BA4",3,t=>{be(t,-.296,-.196,1.53,1.573,2,L,de,"flat","glass"),sn(t,.714,0,.258,.524,1.65,Je,de),Qt(t,.714,1.634,.258,.563,Ft);let e=it(C(t,-.391,1.743,-.229),"sweep",.813,.77);$(t,-.391,1.25,-.229,.122,.53,ne),k(e,0,0,0,.32,.19,.925,L,24,1.047),Re(e,0,.231,.41,.299,Ue).rotation.x=1.047,_n(t,-.89,1.328,.274,.739)});mi("mart","\u84DD\u9876\u8865\u7ED9\u5E97",2,t=>{be(t,0,-.107,2.12,1.478,1,L,Ue,"flat","glass"),qn(t,0,.649,.634,2.223,Ft,.344,13),Le(t,0,.697,-.1,2.296,.437,1.668,Ue,1.947,1.163);let e=C(t,0,1.131,0,.32);d(e,0,.285,0,.731,.57,.515,Ke),d(e,0,.491,0,.78,.092,.56,Ze);for(let n of D)d(e,n*.189,.299,0,.082,.6,.576,L)});mi("dojo","\u683C\u6597\u8BAD\u7EC3\u573A",3,t=>{be(t,0,-.361,1.963,1.296,1,Je,Q,"east","timber"),$(t,0,0,.623,.644,.087,oe,32),ae(t,0,.095,.623,.493,.027,L,32,ge);for(let e of D){W(t,e*.924,0,.535,e*.924,1.062,.535,.083,oe),d(t,e*.924,1.062,.535,.53,.068,.081,oe);let n=it(C(t,e*.887,1.051,.535),"sway",2,.19,e);$(n,0,-.805,0,.145,.592,Q),$(n,0,-.231,0,.02,.24,ne)}});mi("park","\u6355\u866B\u5927\u4F1A\u9986",3,t=>{km(t),be(t,0,0,1.28,1.136,1,Ke,de,"hip","timber");for(let e of D){let n=it(C(t,0,.946,0),"sweep",2,.23,e);for(let i of[0,1]){let r=C(n,e*(.64-i*.158),1.041-i*.689,0,0,0,-e*(.66+i*1.37));B(r,0,0,0,.396,.7,.117,i?z:de,1),B(r,0,.038,.077,.321,.52,.075,i?Ke:$n,1),Re(r,0,.148,.145,.144,ne)}}$(t,0,.909,.062,.117,1.238,oe)});mi("coral","\u73CA\u745A\u6F5C\u6C34\u793E",2,t=>{be(t,0,-.08,1.89,1.334,1,L,Ft,"flat","glass"),B(t,0,.798,-.114,1.036,.487,.743,Ue,1);for(let n of D){ae(t,n*.678,.439,.641,.17,.046,Ze);for(let i=0;i<3;i++)ri(t,n*(.866+i*.134),0,-.66,.14,1.101-i*.17,_t,-n*.13)}let e=it(C(t,0,1.25,0),"float",1.4,.085);for(let n=0;n<3;n++)ae(e,n*.225-.226,.178+n*.194,0,.184-n*.037,.033,Ve)});mi("rally","\u5F69\u8679\u7ADE\u6280\u573A",4,t=>{ff(t,Q,1.082),k(t,0,1.007,0,1.298,1.044,.367,L,48),$(t,0,1.191,0,1.195,.024,de,48);for(let e of[.36,.825,1.169])ae(t,0,1.222,0,e,.027,L,48,ge);ue(24,1.188,(e,n,i,r)=>{let a=C(t,e,1.21,n,i);d(a,0,.102,0,.29,.126,.216,[Q,Ft,z,de][r%4],0,-.25),r%3===0&&Ci(a,-.103,.16,0,r%2?Q:Ue)}),Oh(t,.96,1.246,z)});mi("safari","\u539F\u91CE\u5DE1\u62A4\u7AD9",3,t=>{be(t,-.49,-.022,1.099,1.28,2,Je,gt,"hip","timber"),pn(t,-.49,.635,.829,1.133,oe),d(t,-.49,.616,.735,1.223,.065,.323,oe);for(let e of D)De(t,.815,0,e*.519,1.165,1);_n(t,-.493,1.612,0,.595),Nr(t,-.49,1.024,.683,.187,z)});mi("breeze","\u98CE\u8F66\u7267\u573A",3,t=>{be(t,0,-.23,2.223,1.187,1,L,Q,"gable","shutter"),sn(t,-.47,0,.346,.433,1.732,Je,Q,10),Qt(t,-.47,1.73,.346,.487,Q);let e=Fe(C(t,-.47,1.506,.88),"z",.91);ue(4,0,(n,i,r)=>{let a=C(e,0,0,0,0,0,r);d(a,0,.408,0,.042,.836,.062,oe),d(a,.091,.515,0,.179,.571,.042,Ke)}),Re(e,0,0,.023,.124,Q,.12),pn(t,.693,0,.912,.773)});mi("spring","\u5CA9\u6D74\u7597\u517B\u9662",3,t=>{be(t,0,-.586,1.877,1.088,1,Je,de,"east","timber"),$(t,0,0,.645,.587,.14,Ft,36),ue(13,.604,(e,n,i,r)=>B(t,e,.135,n+.645,.184,.169,.174,r%2?"#86959c":"#b3bfae"));for(let e of D){De(t,e*1.066,0,.59,.851,3);let n=it(C(t,e*.159,.612,.62),"float",1.59,.131,e);for(let i=0;i<3;i++)xe(n,.062*Math.sin(i*3),i*.183,0,.102-i*.018,pa)}});mi("express","\u78C1\u6D6E\u5217\u8F66\u7AD9",3,t=>{be(t,0,-.579,2.373,.974,2,L,Ue,"gable","glass");let e=C(t,0,.331,.561);d(e,0,0,0,1.807,.552,.591,L);for(let n of D)B(e,n*.899,0,0,.386,.281,.296,Ft,1);d(e,0,-.143,0,1.944,.096,.618,Q),le(7,.247,n=>d(e,n,.068,0,.198,.19,.6,ne));for(let n of[.414,.718])d(t,0,.053,n,2.682,.092,.066,ne);Nr(t,0,1.36,-.02,.183,z)});mi("aura","\u6CE2\u5BFC\u706F\u5854",2,t=>{sn(t,0,0,0,.76,.699,L,Ft),vn(t,0,0,.745,.44,Ue),k(t,0,1.261,0,.342,.575,1.202,L,24);for(let e=0;e<3;e++)$(t,0,.949+e*.365,0,.55-e*.073,.117,Ue);$(t,0,1.849,0,.588,.122,z),Qi(t,0,2.43,0,.38,Ft)});mi("festival","\u7F0E\u5E26\u5267\u9662",3,t=>{be(t,0,0,1.975,1.39,2,L,_t,"hip","arch"),qn(t,0,.643,.688,1.273,_t);for(let e of D){let n=C(t,e*.389,1.814,0,0,0,e*.566);ae(n,0,0,0,.379,.092,Q).scale.x*=1.24,W(t,0,1.687,.105,e*.683,1.164,.838,.155,_t,.049)}wn(t,0,1.698,.227,.292,z)});mi("league","\u51A0\u519B\u6BBF\u5802",4,t=>{for(let e of D)sn(t,e*.864,0,-.218,.385,1.777,L,Ue,12),Qt(t,e*.864,1.764,-.218,.454,z),Ci(t,e*.864,2.263,-.218,Q);be(t,0,-.08,1.199,1.56,3,Je,Ue,"hip","arch"),Bn(t,0,0,1.131,1.169,4);for(let e of D)d(t,e*.497,.908,.757,.117,1.723,.136,z);k(t,0,2.528,0,.51,.19,.566,z,24);for(let e of D)ae(t,e*.457,2.622,0,.189,.052,z);wn(t,0,2.639,.466,.187,Q),Ya(t,0,2.963,0,.626,Ke)});var[p5,xi]=ma("ki","#eac794","#fff1c8","#9b492e");var ys="#cc3724",xa="#197a64",yc="#f5811d",zd="#409ee5";function Z9(t,e,n,i){let r=it(C(t,e,n,i),"sway",1.8,.119,e*2);$(r,0,-.138,0,.013,.139,oe),B(r,0,-.212,0,.098,.131,.098,ys,1);for(let a of[-.322,-.239,-.181,-.111])$(r,0,a,0,a<-.3||a>-.13?.063:.099,.024,z,12);xe(r,0,-.369,0,.039,ii)}function Fm(t,e,n,i,r,a){let s=C(t,0,e,0);d(s,0,0,0,n*.917,.102,i*.91,ys),Le(s,0,.031,0,n,r*.449,i,a,n*.702,i*.622),Le(s,0,r*.46,0,n*.706,r*.61,i*.63,a,n*.514,.024),d(s,0,r*1.08,0,n*.59,.085,.09,z);for(let o of D){le(13,n/14,l=>xe(s,l,.046,o*i*.504,.036,z)),d(s,0,.03,o*i*.499,n,.043,.058,z),d(s,o*n*.499,.03,0,.058,.043,i,z),le(13,n/14,l=>W(s,l,.055,o*i*.5,l*.68,r*.46+.023,o*i*.313,.026,a));for(let l of D)W(s,o*n*.26,r*1.085,0,o*n*.36,r*.476,l*i*.317,.049,z),W(s,o*n*.36,r*.476,l*i*.317,o*n*.496,.068,l*i*.496,.05,z),W(s,o*n*.419,.037,l*i*.434,o*n*.516,.159,l*i*.516,.063,a),xe(s,o*n*.516,.16,l*i*.516,.049,z)}}function Qa(t,e,n,i,r,a,s,o,l=Je){let f=C(t,e,n,i);d(f,0,s*.5,0,r,s,a,l);for(let u=0;u<4;u++){let h=C(f,0,0,0,u*ge),p=u%2?a:r,m=(u%2?r:a)*.5,_=Math.max(2,Math.round(p/.37));le(_,p/_,M=>{d(h,M,s*.55,m,p/_*.811,s*.62,.027,u===0?oe:ne),le(4,p/_*.16,b=>d(h,M+b,s*.65,m+.019,p/_*.119,s*.32,.021,ii))}),le(_+1,p/_,M=>{$(h,M,0,m,.044,s,ys,8),$(h,M,.02,m,.057,.081,z,8)}),d(h,0,s*.913,m,p+.082,.067,.097,oe)}if(Fm(f,s,r+.363,a+.37,.227+r*.118,o),s>.61){Qe(f,0,0,a/2+.049,.381,.54,0,ys,z);for(let u of D)Z9(f,u*r*.409,s,a/2+.136)}}function Gd(t,e,n,i,r,a){let s=C(t,e,0,n);for(let l=0;l<r;l++){let f=i*(1-.393*l/r);Qa(s,0,l*.68,0,f,f,l?.449:.659,a)}let o=(r-1)*.68+.784;_n(s,0,o,0,.609,z);for(let l=0;l<4;l++)$(s,0,o+.094*l,0,.136-l*.023,.048,z)}function gc(t,e,n,i,r,a=1){let s=it(C(t,e,n,i),"float",1.64,.059,e);B(s,0,0,0,r,r,r,yc,2),B(s,-r*.325,r*.546,r*.738,r*.253,r*.132,r*.105,Ke,1),ue(a,a===1?0:r*.47,(o,l)=>wn(s,o,l,r*.964,r*(a===1?.43:.215),Q))}function Xd(t,e,n,i,r){ue(6,r*.53,(a,s,o,l)=>B(t,e+a,n+.041*(l%2),i+s,r*.499,r*.308,r*.449,Ke,1)),B(t,e,n+.039,i,r*.62,r*.352,r*.651,Je,1)}function u5(t,e,n,i){let r=C(t,e,0,n);r.scale.setScalar(i);for(let a=0;a<9;a++)k(r,0,a*.112+.056,0,.042,.065,.119,a%2?oe:"#a46434",8);ue(9,0,(a,s,o,l)=>{let f=C(r,0,1,0,o);B(f,0,.046,.213,.105,.05,.29,l%2?gt:xa,1).rotation.x=l%2?.29:-.34,l%3===1&&xe(f,0,-.053,.093,.072,oe)})}function m5(t,e,n){k(t,0,e*.42,0,n*.678,.236,e*.84,"#ba6943",9),k(t,0,e*.88,0,n,n*.676,e*.24,"#de9259",9),$(t,0,e-.02,0,n,.056,gt,24);for(let i of D)Xd(t,i*n*.729,e*.57,.124,n*.494)}function Js(t,e,n,i,r,a,s){sn(t,e,n,i,r,a,L,s,16,ne),Qt(t,e,n+a,i,r,s,.771),ue(8,r*.917,(o,l,f)=>d(t,e+o,n+a*.913,i+l,.093,.15,.111,L,f))}xi("tourney","\u5929\u4E0B\u6B66\u9053\u4F1A\u9986",4,t=>{Qa(t,0,0,-.4,2.146,1.225,1.148,yc),d(t,0,.086,.747,1.633,.17,.983,oe);for(let e=0;e<7;e++)le(4,.226,n=>d(t,(e-3)*.221,.19,.747+n,.212,.051,.218,Je));for(let e of D)$(t,e*1.012,0,.823,.058,1.348,ys),d(t,e*1.012,1.023,.823,.281,.603,.047,Q),h5(t,e*1.012,1.079,.88,.096);h5(t,0,1.106,.411,.261)});function h5(t,e,n,i,r){Re(t,e,n,i,r,Je),ae(t,e,n,i+.025,r,.024,z);for(let a of[0,.83,-.83])d(t,e,n,i+.037,r*.216,r*1.48,.03,ne,0,0,a)}xi("summit","\u4E03\u66DC\u795E\u575B",3,t=>{Gd(t,0,-.377,1.135,3,xa),$(t,0,0,.821,.499,.215,ys),ae(t,0,.211,.821,.45,.044,z,32,ge),gc(t,0,.676,.821,.301,4),ue(6,.962,(e,n,i,r)=>{$(t,e,0,n,.123,.447,oe,8),gc(t,e,.687,n,.16,r+1)},.51)});xi("turtle","\u6D77\u5C9B\u4FEE\u884C\u5C4B",2,t=>{$(t,0,0,0,1.322,.059,Ft,48),$(t,0,.059,0,1.081,.053,Je,36),be(t,0,0,1.142,1.038,1,_t,Q,"gable","shutter",.112),qn(t,0,.619,.54,.603,Q,.218,5),u5(t,-.795,-.409,1.178),u5(t,.883,-.315,.862),ae(t,.449,.378,.601,.136,.036,L),le(3,.156,e=>d(t,0,.121,.931+e,.416,.034,.129,oe))});xi("sacred","\u4E91\u5DC5\u795E\u6BBF",4,t=>{m5(t,.917,1.133),Js(t,0,.945,-.274,.523,.621,z),vn(t,0,.945,.253,.403,ys),ue(12,.946,(e,n,i)=>{n<.724&&($(t,e,.953,n,.049,.607,L),$(t,e,1.553,n,.082,.084,z))}),ae(t,0,1.653,0,.955,.072,L,48,ge),Bn(t,0,.913,.75,.633),Ya(t,0,2.053,-.284,.49,z)});xi("pillar","\u5929\u9636\u8BD5\u70BC\u5854",3,t=>{$(t,0,0,0,.811,.196,xa),k(t,0,1.239,0,.207,.401,2.173,Je,16);for(let e=0;e<8;e++)$(t,0,.252+e*.25,0,.421-e*.021,.035,z);k(t,0,2.406,0,1.021,.203,.456,Q,24),sn(t,0,2.62,0,.769,.566,L,z),Qt(t,0,3.14,0,.941,xa,.599),Xd(t,.491,1.446,0,.638)});xi("cloud","\u7B4B\u6597\u4E91\u9A7F\u7AD9",2,t=>{Xd(t,0,.298,0,1.127),Qa(t,0,.507,0,1.395,1.034,.735,Q);for(let e=0;e<3;e++)Xd(t,-.846+e*.194,1.812+e*.179,-.227,.276+e*.105);Bn(t,0,.023,1.041,.814,6)});xi("bamboo","\u7AF9\u6797\u62F3\u820D",2,t=>{Qa(t,0,0,.166,1.537,1.147,.841,xa);for(let e of D)le(4,.32,(n,i)=>{let r=1.768-n*1.174;$(t,e*1.069,0,n-.36,.055,r,xa,8);for(let a=0;a<r-.07;a+=.289)$(t,e*1.069,a,n-.36,.07,.039,gt,8);B(t,e*1.069,r,n-.36,.281,.311,.227,gt).rotation.z=e*.64})});xi("flame","\u706B\u7130\u5C71\u6B66\u9986",3,t=>{m5(t,.651,1.105),Qa(t,0,.686,-.162,1.53,1.101,.703,ys,Ke);for(let e of D)for(let n=0;n<3;n++)ri(t,e*(.913+n*.111),.145,-.769+n*.538,.243,1.943-n*.467,n%2?Ze:z);gc(t,0,2.064,-.162,.287,3)});xi("gate","\u754C\u57DF\u5357\u5929\u95E8",3,t=>{for(let e of D)Gd(t,e*.88,-.361,.599,2,Ue);gs(t,0,.814,.092,.753,ys,z),d(t,0,1.604,.091,2.464,.141,.513,oe),Fm(t,1.68,2.394,.841,.538,xa),Bn(t,0,0,.822,1.245,5)});xi("bell","\u7834\u6653\u949F\u697C",3,t=>{Gd(t,-.357,-.211,1.035,4,ys),De(t,.903,0,-.606,1.032,3);let e=C(t,.789,0,.626);for(let i of D)$(e,i*.335,0,0,.045,.972,oe);Fm(e,.951,.966,.608,.245,xa);let n=it(C(e,0,.899,0),"sway",2,.18);k(n,0,-.237,0,.158,.25,.445,z,12),xe(n,0,-.489,0,.079,oe)});xi("serpent","\u76D8\u9F99\u85CF\u7ECF\u9601",3,t=>{Gd(t,0,0,1.144,3,Ue);for(let e=0;e<62;e++){let n=e*.197;xe(t,1.012*vt(n),.364+e*.039,1.012*It(n),.14,e%5?xa:z)}gc(t,0,3.043,0,.335,6)});xi("noodle","\u6B66\u9053\u62C9\u9762\u94FA",2,t=>{Qa(t,0,0,0,1.825,1.12,.763,ys),qn(t,0,.677,.732,1.747,Q),k(t,0,1.382,0,.608,.322,.439,L,36),$(t,0,1.607,0,.55,.029,yc,36);for(let e=0;e<6;e++)ae(t,0,1.653,0,.182+e*.058,.026,Ke,32,ge);for(let e of D)W(t,.102+e*.067,1.636,0,.641+e*.126,2.332,.056,.041,oe)});xi("hour","\u65F6\u5149\u4FEE\u70BC\u5BA4",3,t=>{for(let e of D)Js(t,e*.843,0,-.216,.403,1.033,z);Qa(t,0,0,.151,1.078,1.146,1.321,L),Re(t,0,1.216,.944,.379,Je),ae(t,0,1.216,.971,.379,.041,z),ue(12,.306,(e,n,i)=>d(t,e,1.216+n,1,.035,.06,.033,ne,0,0,-i)),d(t,-.078,1.242,1.018,.211,.037,.043,ne,0,0,-.356),d(Fe(C(t,0,1.216,1.053),"z",-.52),0,.123,0,.032,.266,.028,Q)});xi("west","\u897F\u90FD\u80F6\u56CA\u603B\u90E8",4,t=>{Js(t,0,0,-.208,.929,1.156,Ue),Js(t,-.792,0,.415,.411,.699,zd),Js(t,.811,0,.332,.415,.846,z),vn(t,0,0,.745,.515,Ue);let e=Fe(C(t,0,2.686,-.206),"y",.67);e.rotation.z=-.63;for(let n of D)B(e,0,n*.248,0,.333,.349,.333,n<0?L:Ue,2);$(e,0,-.221,0,.333,.446,Je),ae(e,0,0,0,.337,.028,ne,32,ge)});xi("gravity","\u91CD\u529B\u8BAD\u7EC3\u8231",3,t=>{$(t,0,0,0,1.119,.222,ne),B(t,0,1.106,0,1,1,1,Q,2);for(let e of[-.35,.35])ae(t,0,1.106,e,.94,.074,Je,48);ae(t,0,1.106,0,1.016,.063,ne,48,ge),vn(t,0,0,1,.448,ne),Er(t,0,1.147,1.008,.342,z,!0)});xi("dome","\u7A79\u9876\u53D1\u660E\u9986",3,t=>{Js(t,-.318,0,-.295,.832,.781,zd),Js(t,.554,0,.535,.566,.575,yc),vn(t,-.318,0,.563,.431,Ue),_n(t,-.318,1.461,-.295,.773);for(let e of D)ae(t,-.318,1.952+e*.078,-.295,.213,.033,z,32,ge)});xi("shuttle","\u661F\u9645\u4FEE\u884C\u6E2F",4,t=>{sn(t,0,0,0,1.123,.48,ne,yc);let e=it(C(t,0,.777,0),"float",1.33,.08);B(e,0,.64,0,.626,.954,.626,L,2),ae(e,0,.611,0,.632,.061,zd,36,ge),Nr(e,0,.932,.597,.199,ne,Ve),ue(4,.621,(n,i,r)=>{let a=C(e,n,0,i,r);k(a,0,.176,0,.081,.233,.712,Ze,8),$(a,0,-.224,0,.182,.167,ne)},.78)});xi("radar","\u5BFB\u73E0\u96F7\u8FBE\u7AD9",2,t=>{Js(t,0,0,0,.853,.769,de),vn(t,0,0,.864,.434,de);let e=C(t,0,1.77,0,0,-.279);Re(e,0,0,0,.653,xa,.202),ae(e,0,0,.115,.609,.061,L,40);for(let n of[.183,.374,.528])ae(e,0,0,.111,n,.012,$n);ue(7,.361,(n,i,r)=>xe(e,n,.788*i,.132,.054,z)),d(Fe(C(e,0,0,.181),"z",1.45),0,.273,0,.033,.551,.022,Ve)});xi("monorail","\u897F\u90FD\u7A7A\u8F68\u7AD9",3,t=>{be(t,0,-.327,1.449,1.225,2,Je,zd,"flat","glass");for(let n of D)$(t,n*.979,0,.466,.098,1.408,ne);d(t,0,1.411,.466,2.771,.105,.494,z);let e=it(C(t,0,1.73,.462),"float",1.49,.051);B(e,0,0,0,1.191,.344,.39,zd,2),le(6,.281,n=>Re(e,n,.016,.374-.14*n*n,.099,ne)),_n(t,0,1.317,-.624,.684)});xi("senzu","\u4ED9\u8C46\u836F\u5E90",2,t=>{Qa(t,0,0,0,1.453,1.271,.719,xa),k(t,0,1.401,0,.439,.267,.399,"#c98246",12);for(let e of D)B(t,e*.19,1.911,0,.205,.47,.195,gt,1).rotation.z=-e*.73;x5(t)});function x5(t){for(let e of D)De(t,e*1.013,0,-.724,.89,3)}xi("fruit","\u795E\u6811\u679C\u56ED",3,t=>{Qa(t,0,0,.416,1.171,1.021,.719,yc),$(t,0,0,-.295,.231,1.804,oe),ue(8,.642,(e,n,i,r)=>{let a=1.63+r%3*.214;W(t,0,.633,-.295,e,a,n-.295,.139,oe),B(t,e,a,n-.295,.552,.6,.461,r%2?gt:xa,1),xe(t,e,a-.22,n+.089,.157,Q)}),B(t,0,2.427,-.295,.71,.459,.632,gt,1)});xi("arena","\u754C\u738B\u661F\u8BAD\u7EC3\u8425",3,t=>{Xd(t,0,.369,0,1.175),B(t,0,1.122,0,.904,.904,.904,gt,2),ae(t,0,1.122,0,.916,.083,Je,48,ge+.331),Js(t,0,1.934,0,.411,.414,z),Ya(t,0,1.122,0,1.207,Ue,.627)});xi("desert","\u6C99\u6F20\u53D8\u5F62\u8F66\u5E93",3,t=>{be(t,0,-.289,1.939,1.379,1,Ke,Q,"flat","glass");for(let e of D)k(t,e*.884,.8,-.223,.338,.338,1.52,Ze,24,ge),Er(t,e*.884,.8,.573,.296,Je,!0);Js(t,0,.683,-.311,.565,.451,z),pn(t,0,.687,.461,1.062,ne)});xi("jade","\u78A7\u6CC9\u9690\u5C45\u5BAB",3,t=>{x5(t),Qa(t,0,0,-.273,1.369,1.178,.861,xa),Qa(t,0,1.105,-.273,.791,.775,.538,de),$(t,0,0,.872,.456,.065,Ft),j9(t)});function j9(t){ue(9,.197,(e,n,i)=>B(t,e,.201,.874+n,.077,.092,.199,_t,1).rotation.set(-.69,i,0,"YXZ")),xe(t,0,.243,.874,.118,z)}xi("wish","\u4E03\u661F\u7948\u613F\u5BAB",4,t=>{for(let n of D)Gd(t,n*.91,-.384,.517,3,xa);Qa(t,0,0,.174,1.05,1.126,1.061,Q);let e=Fe(C(t,0,2.418,0),"y",.458);ue(7,.935,(n,i,r,a)=>gc(e,n,.115*Math.sin(2*r),i,.209,a+1)),gc(t,0,2.501,0,.488,4),ae(t,0,2.418,0,.941,.028,z,48,ge)});var[b5,bi]=ma("hero","#879ca9","#ffcc56","#33415a");var Pi="#ba2035",Sc="#3c5871",Tc="#21549e",vc="#272340",Bi="#e39d38",Bm="#38d8df";function Yr(t,e,n,i,r,a,s,o,l,f="#31698c",u=0){let h=C(t,e,n,i);for(let p=0;p<s;p++){let m=C(h,0,p*.367,0,p*u);d(m,0,.164,0,r,.328,a,f),d(m,0,.334,0,r+.077,.068,a+.077,o),d(m,0,.288,0,r+.023,.027,a+.023,p%3?l:Bm);for(let _ of D){for(let M of D)d(m,_*r/2,.18,M*a/2,.074,.369,.074,l);le(Math.floor(r/.233),.217,(M,b)=>{d(m,M,.153,_*a/2,.027,.306,.028,o),(p+b)%3===0&&d(m,M+.065,.161,_*a/2,.076,.149,.014,Ve)}),le(Math.floor(a/.216),.208,M=>d(m,_*r/2,.15,M,.032,.3,.026,o))}}return n+s*.367}function Hm(t,e,n,i,r,a=Ve){let s=C(t,e,n,i);Re(s,0,0,0,r,Et,.12),ae(s,0,0,.061,r,.035,at,36),ae(s,0,0,.072,r*.746,.036,a,36);let o=Fe(C(s,0,0,.096),"z",.664);ue(12,r*.76,(l,f,u,h)=>d(o,l,f,0,r*.112,r*.452,.064,h%3?L:z,0,0,-u)),Re(s,0,0,.08,r*.475,a,.086),Re(s,0,0,.133,r*.304,L)}function Yd(t,e,n,i,r,a=z){$(t,e,n,i,r,.073,Sc,32),ae(t,e,n+.08,i,r*.83,.024,a,36,ge);for(let s of D)d(t,e+s*r*.225,n+.078,i,.077,.02,r*.722,L);d(t,e,n+.079,i,r*.491,.021,.081,L),ue(8,r*.962,(s,o)=>xe(t,e+s,n+.096,i+o,.031,ii))}function _5(t,e,n,i,r,a,s){for(let o of D){for(let l of D)W(t,e+o*i*.582,0,n+l*r*.542,e+o*i*.455,a,n+l*r*.457,.105,s);W(t,e-i*.47,.241,n+o*r*.548,e+i*.47,a-.145,n+o*r*.548,.06,s)}}function Ac(t,e,n=1.684,i=1.36){Yr(t,0,0,0,n,i,2,ne,e),vn(t,0,0,i/2,.544,e)}function M5(t,e,n,i,r,a,s){ue(a,i,(o,l,f,u)=>{let h=C(t,e+o,0,n+l,f);Le(h,0,0,0,.146,r*(u%2?1:.819),.327,s,.046,.041),d(h,0,r*.397,.085,.04,r*.746,.021,u%2?z:Ve,0,-.109)})}bi("arc","\u65B9\u821F\u80FD\u6E90\u5854",4,t=>{Ac(t,Pi,2.11),Yr(t,-.2,.734,-.124,1.25,1.046,6,Pi,Bi),Yr(t,-.376,2.936,-.235,.827,.81,3,Pi,Bi);for(let e of D)W(t,-.192+e*.923,.37,.59,-.371+e*.46,3.891,.159,.143,Pi);Yd(t,.577,2.875,.318,.713),Hm(t,-.212,2.061,.546,.409),_n(t,-.538,4.029,-.2,.817,Bi)});bi("web","\u86DB\u7F51\u901A\u8BAF\u697C",3,t=>{Yr(t,0,0,0,1.326,1.207,7,Tc,Pi),vn(t,0,0,.62,.479,Pi);for(let n of D)for(let i of D)W(t,n*1.218,.065,i*.927,n*.48,2.613,i*.521,.094,Pi),W(t,n*.674,.694,i*.655,n*1.061,.751,i*.857,.07,Pi);let e=C(t,0,1.672,.722);for(let n=1;n<5;n++)ae(e,0,0,0,n*.136,.012,L,8);ue(8,.536,(n,i)=>W(e,0,0,0,n,i,0,.019,L)),_n(t,0,2.569,0,.834,Pi)});bi("sanctum","\u79D8\u672F\u73AF\u7A97\u9601",3,t=>{be(t,0,-.07,1.93,1.48,3,"#a45642",Et,"hip","arch"),Qt(t,0,2.071,-.07,.62,de);let e=C(t,0,1.925,.76);Re(e,0,0,0,.502,Et,.108),ae(e,0,0,.074,.506,.058,Bi,40);for(let n of D)for(let i of D)W(e,n*.385,i*.308,.079,-n*.122,0,.079,.039,z);ae(e,0,0,.086,.161,.028,ii);for(let n of D)De(t,n*1.067,0,.937,.6,2)});bi("shield","\u661F\u76FE\u7EAA\u5FF5\u9986",3,t=>{Ac(t,Tc,2.17);for(let n of D)le(3,.256,i=>$(t,n*.761+i,0,.812,.072,.873,L));let e=C(t,0,1.461,0,0,-.294);for(let n=0;n<4;n++)Re(e,0,0,n*.069,.911-n*.171,[Pi,L,Pi,Tc][n],.115);wn(e,0,0,.312,.369,L),Bn(t,0,0,1.099,.941,3)});bi("gamma","\u4F3D\u9A6C\u53CD\u5E94\u7AD9",3,t=>{let e="#a2e139";for(let n of D)sn(t,n*.884,0,-.296,.386,1.301,Fn,Et,12,e),Er(t,n*.884,1.342,-.296,.329,at);sn(t,0,0,.338,.638,1.856,Et,Fn,16,e),vn(t,0,0,.994,.482,Fn);for(let n=0;n<3;n++)$(t,0,1.808+n*.109,.338,.698-n*.072,.091,n%2?e:Et);Qi(t,0,2.499,.338,.362,e)});bi("bifrost","\u8679\u6865\u5B88\u671B\u53F0",3,t=>{sn(t,0,0,0,1.012,.677,Bi,Je),Qt(t,0,.651,0,.963,z,.637);for(let e=0;e<5;e++)ae(t,0,1.548,-.616+e*.215,1.04-e*.09,.052,[Q,z,de,Ue,Fn][e],48);vn(t,0,0,1.016,.485,Bi);for(let e of D)ri(t,e*1.083,0,.278,.169,2.359,Bi)});bi("palace","\u91D1\u7A79\u5929\u5BAB",4,t=>{sn(t,0,0,0,.855,1.533,L,Bi),Qt(t,0,1.482,0,.847,z,1.36),M5(t,0,0,1.103,2.795,14,Bi),vn(t,0,0,1.126,.691,Bi),_n(t,0,2.675,0,.569,Bi)});bi("storm","\u98CE\u66B4\u953B\u9020\u6240",3,t=>{Ac(t,Et);for(let n of D)sn(t,n*.884,0,-.41,.334,1.575,Sc,at),ri(t,n*.884,1.592,-.41,.247,.747,pa);gs(t,0,1.477,.052,.714,Sc,Ve);let e=it(C(t,0,1.422,.012),"float",1.543,.078);$(e,0,-.516,0,.069,.725,oe),d(e,0,.202,0,.751,.385,.37,at);for(let n of D)d(e,n*.333,.202,0,.079,.435,.429,Et)});bi("panther","\u632F\u91D1\u738B\u5EAD",4,t=>{sn(t,0,0,0,.941,.691,vc,Bi,20,Fn),sn(t,0,.688,0,.603,1.488,vc,Hr,15,Fn),Qt(t,0,2.151,0,.659,vc);for(let e of D)for(let n=0;n<4;n++){let i=e*(.643+n*.133),r=-.713+n*.412;ri(t,i,0,r,.214,3.146-n*.536,vc),W(t,i,.365,r+.176,i,2.525-n*.451,r+.161,.033,z)}vn(t,0,0,.94,.621,Fn),Qi(t,0,3.119,0,.318,Hr)});bi("quantum","\u91CF\u5B50\u8DC3\u8FC1\u95E8",3,t=>{for(let e of D)Yr(t,e*.981,0,0,.524,1.017,3,ne,at);for(let e=0;e<3;e++){let n=Fe(C(t,0,1.312,-.384+e*.374),"z",e%2?.405:-.285);gs(n,0,0,0,1.046-e*.116,e%2?Pi:at,Ve)}Yd(t,0,.077,.596,.625,Ve),Qi(t,0,1.324,0,.365,Q)});bi("academy","\u53D8\u79CD\u5B66\u9662",4,t=>{be(t,0,-.427,2.353,1.238,2,"#b95339",Et,"hip","arch");for(let n of D)be(t,n*.904,.439,.674,1.013,2,Je,Et,"gable","arch");let e=C(t,0,0,.218);Yr(e,0,0,0,.659,.709,5,Bi,oe),Le(e,0,1.844,0,.864,.549,.851,Et,.135,.132),vn(e,0,0,.366,.416,oe),Re(e,0,1.449,.396,.241,ne);for(let n of D)d(e,0,1.449,.439,.369,.062,.039,z,0,0,n*.736)});bi("optic","\u7EA2\u675F\u89C2\u6D4B\u6240",2,t=>{sn(t,0,0,0,.823,1.017,Et,z),vn(t,0,0,.855,.525,Q);let e=it(C(t,0,1.567,0),"sweep",1.227,.685);B(e,0,0,0,1.04,.607,.619,Tc,2),d(e,0,0,.522,1.803,.316,.304,z),d(e,0,0,.686,1.561,.16,.045,Pi),d(e,0,0,.713,1.439,.041,.013,ii)});bi("claw","\u5408\u91D1\u94F8\u9020\u5382",3,t=>{be(t,0,0,2.048,1.34,2,"#e99c0d",Et,"flat","glass");for(let e of D)for(let n=0;n<3;n++){let i=e*(.477+n*.197);W(t,i,.311,.793,i,1.479,.397,.092,Et),ri(t,i,1.335,.431,.138,1.314-.21*n,at,-e*.15)}Er(t,0,1.363,-.168,.423,ne)});bi("portal","\u955C\u754C\u56FE\u4E66\u9986",3,t=>{for(let n=0;n<6;n++){let i=C(t,0,n*.389,0,n*.168);Yr(i,0,0,0,1.702-n*.101,1.248,1,vc,Bi,Fn)}vn(t,0,0,.645,.48,Bi);let e=Fe(C(t,0,2.832,0),"y",.631);for(let n of[0,ge])ae(e,0,0,0,.539,.038,z,8,0,n);ri(e,0,-.352,0,.225,.704,de)});bi("hovertower","\u795E\u76FE\u6307\u6325\u8230\u575E",4,t=>{Ac(t,ne,1.267),Yr(t,0,.734,0,.944,.868,2,Sc,at),d(t,0,1.457,0,1.237,.236,2.446,Et);for(let e of D){d(t,e*.826,1.468,0,.661,.14,1.636,at);for(let n of D)Er(t,e*.93,1.552,n*.752,.424,ne);d(t,e*.421,1.585,0,.034,.02,2.239,ii)}Yr(t,-.133,1.594,-.58,.746,.752,2,Et,at),_n(t,0,2.33,-.58,.593),Yd(t,0,1.594,.638,.435)});bi("orbit","\u94F6\u6CB3\u62A4\u536B\u6E2F",3,t=>{sn(t,0,0,0,.819,.792,Bi,Et),vn(t,0,0,.84,.504,Bi);let e=it(C(t,0,1.564,0),"float",1.273,.091);B(e,0,0,0,.398,.313,.978,Sc,2),B(e,0,.161,.431,.209,.214,.348,Ve,1);for(let n of D)W(e,n*.182,0,.494,n*1.197,.246,-.491,.244,Bi,.338),W(e,n*1.195,.246,-.491,n*.829,.457,-.932,.175,Tc),k(e,n*.661,.122,-.421,.184,.146,.823,ne,16,ge),Re(e,n*.661,.122,.012,.126,Ve)});bi("rescue","\u7EA2\u7FFC\u6551\u63F4\u7AD9",3,t=>{Ac(t,Pi,1.343),Yr(t,0,.734,0,.741,.822,3,Pi,Je);for(let e of D)for(let n=0;n<5;n++)W(t,e*.334,.57+n*.157,.067,e*(.66+n*.139),.705+n*.362,-.181,.143,n%2?Pi:L,.439);Hm(t,0,1.397,.473,.257),Yd(t,0,1.85,0,.607,Q)});bi("wasp","\u8702\u5DE2\u5FAE\u7F29\u6240",3,t=>{ue(6,.84,(e,n,i,r)=>{let a=.687+(3-Math.abs(r-3))*.41;k(t,e,a/2,n,.439,.439,a,ne,6);for(let s=.088;s<a;s+=.314)k(t,e,s,n,.452,.452,.083,Bi,6);k(t,e,a,n,.385,.385,.079,Bm,6)}),vn(t,0,0,1.222,.398,z),Qi(t,0,2.014,0,.386,z)});bi("sea","\u6DF1\u6D77\u738B\u5EA7",3,t=>{sn(t,0,0,0,.771,1.039,de,Bi),Qt(t,0,1.029,0,.848,dl),M5(t,0,0,1.047,1.506,11,de);for(let e of[-1,0,1])W(t,0,1.763,0,e*.437,2.093,0,.076,z),ri(t,e*.437,2.031,0,.104,e?.577:.939,z);vn(t,0,0,1.156,.503,de)});bi("press","\u53F7\u89D2\u65E5\u62A5\u5927\u697C",3,t=>{be(t,0,0,1.602,1.373,4,"#b7664d",Je,"flat","arch"),Yr(t,0,2.563,0,1.061,.946,2,oe,Je);let e=C(t,0,3.688,0,.766,-.226);k(e,0,0,0,.389,.082,.931,z,24,ge),Re(e,0,0,.478,.327,Pi),ae(e,0,0,.509,.361,.038,Bi);for(let n of D)De(t,n*1.01,0,.863,.733)});bi("gauntlet","\u65E0\u9650\u6676\u77F3\u9986",3,t=>{Ac(t,Bi,1.768),Qt(t,0,.724,0,.905,Fn);let e=Fe(C(t,0,1.865,0),"y",.382);ue(6,.878,(n,i,r,a)=>{let s=C(e,n,.163*Math.cos(r*2),i,r);ae(s,0,0,0,.248,.042,z,8),ri(s,0,-.213,0,.171,.421,[dl,Q,"#7cee59",z,Fn,"#ff7519"][a])}),Qi(t,0,1.983,0,.383,pa)});bi("redroom","\u7EA2\u5E55\u8C0D\u62A5\u5C40",2,t=>{Yr(t,0,0,0,1.438,1.422,5,vc,Pi,"#563154"),_5(t,0,0,1.438,1.426,1.849,Q),vn(t,0,0,.859,.488,Pi),Le(t,0,1.859,0,1.671,.517,1.671,Pi,.495,.495);for(let e of D)W(t,e*.824,1.862,.824,e*.247,2.398,.247,.046,Et);_n(t,0,2.384,0,.721)});bi("pump","\u7EB3\u7C73\u52A8\u529B\u7AD9",3,t=>{Yr(t,0,0,-.43,1.343,.899,4,at,Et);for(let e of D)sn(t,e*.748,0,.344,.481,1.047,Pi,at),Er(t,e*.748,1.08,.344,.398,Sc),ae(t,e*.752,1.304,-.167,.574,.075,Q,28,0,ge);vn(t,0,0,.219,.414,Q),Hm(t,0,1.413,.032,.357)});bi("signal","\u8857\u533A\u5B88\u671B\u697C",2,t=>{be(t,0,-.153,1.921,1.371,3,"#a23b33",ne,"flat","glass");for(let e=0;e<3;e++){d(t,0,.113+e*.591,.76,1.313,.063,.404,ne);for(let n of D)W(t,n*.638,.134+e*.591,.935,-n*.638,.648+e*.591,.935,.031,at)}sn(t,-.383,1.961,-.199,.393,.664,oe,Et,8,oe),k(t,-.383,2.707,-.199,.04,.457,.206,Pi,12),_n(t,.605,1.951,.13,1.26)});bi("assemble","\u82F1\u96C4\u96C6\u7ED3\u4E2D\u5FC3",4,t=>{for(let e of D){let n=e>0?6:9,i=Yr(t,e*.661,0,-.153,.895,1.094,n,Tc,at);_5(t,e*.661,-.153,.886,1.094,i,at),_n(t,e*.661,i,-.153,.593)}Yr(t,0,1.488,.182,1.446,.755,2,Pi,at),gs(t,0,1.849,.678,.501,Et,Bm),wn(t,0,1.849,.75,.332,z),Yd(t,0,.018,.629,.51)});var[g5,_i]=ma("orbit","#b5a698","#fad587","#52546a");var Ia="#eee0bb",qa="#d19c67",Za="#b5522c",zh="#ffd090",cr="#b9c6cd",Yn="#566880",pl="#272938",Xh="#ff652e";function ml(t,e,n,i,r,a=Ia){k(t,e,r/2,n,i*.91,i,r,a,24),Qt(t,e,r,n,i*.926,a,.724),ue(12,i*.957,(s,o,l,f)=>{let u=C(t,e+s,0,n+o,l);d(u,0,r*.663,0,i*.245,.104,.072,ne),f%2&&d(u,0,r*.273,.019,.088,r*.548,.145,qa)})}function Qs(t,e,n,i=Za){er(t,e,.026,n,.507,.578,i,pl);for(let r of D)d(t,e+r*.271,.297,n+.039,.054,.606,.146,i);d(t,e,.543,n+.072,.679,.052,.225,i),d(t,e,.517,n+.19,.435,.026,.026,ii)}function $h(t,e,n,i){let r=C(t,e,0,n);$(r,0,0,0,.092,i,cr,12);for(let[a,s]of[[.064,.186],[.236,.131],[.677,.169],[.724,.187],[.882,.133]])$(r,0,i*a,0,s,.065,Ia,12);ue(4,.109,(a,s)=>$(r,a,i*.367,s,.019,i*.63,Yn,6)),_n(r,0,i,0,.324)}function cf(t,e,n,i,r,a=cr){let s=it(C(t,e,n,i),"sweep",.694,.944,e);$(s,0,0,0,.071,r,Yn);let o=C(s,0,r,0,0,-.711);k(o,0,0,0,r,r*.266,r*.441,a,32,ge),Re(o,0,0,r*.227,r*.824,Yn),ae(o,0,0,r*.247,r*.926,.038,a,36),ue(4,r*.837,(l,f)=>W(o,l,f,r*.235,0,0,r*.91,.021,at)),xe(o,0,0,r*.926,.069,Xh)}function ja(t,e,n,i,r,a,s,o,l=Yn){let f=C(t,e,n,i);Le(f,0,0,0,r,s,a,o,r*.846,a*.862),d(f,0,s*.883,0,r*.934,.132,a*.954,l),d(f,0,s-.014,0,r*.824,.061,a*.822,o);for(let u=0;u<4;u++){let h=C(f,0,0,0,u*ge),p=u%2?a:r,m=u%2?r:a,_=Math.max(3,Math.floor(p/.243));for(let M of D){let b=C(h,M*p*.254,s*.313,m*.489,0,-.069*m/s);d(b,0,0,0,p*.157,s*.257,.044,l),le(4,s*.049,x=>d(b,0,x,.024,p*.122,.019,.017,Yn))}le(_,p*.851/_,(M,b)=>{d(h,M,s*.682,m*.452,p*.717/_,.13,.048,pl),d(h,M,s*.68,m*.452+.027,p*.513/_,.039,.02,b%4?Ve:ii),(b===0||b===_-1)&&d(h,M,s*.29,m*.492,.085,s*.577,.102,l,0,-.135)})}}function Nm(t,e,n){ja(t,0,0,-.192,e,1.658,.916,n),d(t,0,.314,.696,e*.676,.622,.054,Et),le(6,.083,i=>d(t,0,.308+i,.73,e*.589,.057,.026,Yn));for(let i of D)d(t,i*e*.335,.334,.74,.117,.682,.121,Xh);d(t,0,.665,.753,e*.758,.049,.105,Ve)}function Wd(t,e,n,i,r,a=at){$(t,e,0,n,i,r,a,16);for(let s of[.02,.217,.835,.973])$(t,e,r*s,n,i+.027,.044,Yn,16);$(t,e,r+.022,n,i*.658,.049,pl,16)}function hl(t,e,n,i,r,a){k(t,e,r*.487,n,i*.623,i,r*.974,a,16);for(let s=0;s<6;s++){let o=i*(1.002-s*.071);$(t,e,r*(.114+s*.141),n,o,.062,Yn,24),$(t,e,r*(.114+s*.141)+.061,n,o,.02,Ve,24)}sn(t,e,r*.88,n,i*.872,.439,Yn,a,12,ne),k(t,e,r*.88+.547,n,.086,i*.783,.216,a,16),_n(t,e,r*.88+.657,n,i*1.527)}function Gh(t,e,n,i){$(t,e,0,n,i,.083,Yn,36),ae(t,e,.083,n,i*.783,.036,z,36,ge),ue(12,i*.957,(r,a,s)=>d(t,e+r,.095,n+a,.098,.043,.076,ii,s))}_i("twin","\u53CC\u65E5\u65C5\u5E97",2,t=>{ml(t,-.363,-.21,.774,.667),ml(t,.678,.139,.514,.526,zh),Qs(t,-.362,.544),$h(t,.849,-.699,1.373),le(3,.141,e=>$(t,e+.773,0,.878,.056,.244,qa))});_i("market","\u6C99\u6D77\u96C6\u5E02",3,t=>{ml(t,-.548,-.446,.638,.856,zh),ja(t,.552,0,-.39,1.032,1.287,.859,Ia,qa);for(let e of D){let n=C(t,e*.587,0,.626);for(let i of D)$(n,i*.524,0,.379,.028,.859,oe,8);le(9,.126,(i,r)=>d(n,i,.851,0,.126,.033,.986,r%2?Je:e>0?Za:de,0,.192)),d(n,0,.241,.256,.962,.353,.316,qa),le(6,.129,(i,r)=>xe(n,i,.443,.258,.08,r%2?z:Q))}});_i("moisture","\u6C34\u6C7D\u519C\u573A",3,t=>{ml(t,0,0,.676,.536),Qs(t,0,.681);for(let e of D)$h(t,e*.952,-.743,1.739),$h(t,e*1.071,.469,1.082),W(t,e*1.061,.348,.466,e*.949,.349,-.733,.096,qa);cf(t,0,1.02,0,.416,Ia)});_i("cantina","\u8FB9\u5883\u5C0F\u9152\u9986",3,t=>{ja(t,0,0,-.139,2.078,1.346,.885,qa,Za),ml(t,-.659,-.182,.567,1.012),ml(t,.644,-.127,.51,.956,zh),Qs(t,0,.559);for(let e of D)d(t,e*.749,.735,.676,.632,.041,.449,Za,0,.19),le(3,.183,n=>$(t,n+e*.746,0,.814,.055,.659,oe));_n(t,0,.873,0,1.089)});_i("pit","\u98DE\u68AD\u7EF4\u4FEE\u68DA",3,t=>{Nm(t,1.969,qa);for(let e of D){let n=C(t,e*.798,1.161,-.041);k(n,0,0,0,.26,.272,1.633,Ia,16,ge),Er(n,0,0,.823,.251,Za,!0);for(let i of[-.51,.56])ae(n,0,0,i,.271,.036,Za)}W(t,-.52,1.183,0,.52,1.183,0,.053,Ve)});_i("junker","\u5E9F\u94C1\u56DE\u6536\u7AD9",3,t=>{ja(t,-.327,0,-.156,1.412,1.356,1.113,Za),Qs(t,-.319,.545);for(let n of D)Wd(t,.849,n*.466,.365,n>0?.787:1.561,qa);let e=it(C(t,-.569,1.131,-.138),"sweep",.75,.413);$(e,0,0,0,.116,.858,Yn),W(e,0,.821,0,1.27,1.032,0,.134,z),W(e,0,.232,0,.893,.941,0,.058,ne),$(e,1.206,.53,0,.021,.485,Et),$(e,1.206,.426,0,.199,.136,Za)});_i("mesa","\u7EA2\u5CE1\u77AD\u671B\u53F0",3,t=>{for(let e of D)for(let n=0;n<5;n++)k(t,e*.887,.167+n*.322,-.163,.412-n*.036,.461-n*.044,.343,n%2?Za:qa,7);ja(t,0,1.527,-.158,2.442,1.031,.58,Ia),ml(t,0,-.14,.49,.579),Qs(t,0,.346),cf(t,0,2.144,-.172,.558)});_i("canopy","\u6811\u6D77\u8BAE\u4E8B\u5385",3,t=>{for(let e of D)De(t,e*.744,0,-.522,1.319,1),k(t,e*.531,.753,.097,.124,.27,1.506,oe,8);sn(t,0,1.298,.124,.873,.693,oe,qa,16,de),k(t,0,2.219,.124,.139,1.102,.568,de,14),ae(t,0,1.343,.124,1.026,.084,oe,32,ge);for(let e=0;e<12;e++)d(t,.91*Math.sin(.22*e),.09+e*.108,.12+.91*Math.cos(.22*e),.269,.068,.424,qa,.22*e)});_i("council","\u661F\u7A79\u8BAE\u4F1A\u5385",4,t=>{sn(t,0,0,0,.851,1.018,at,Yn,22,ne),vn(t,0,0,.879,.599,at),k(t,0,1.236,0,1.333,.841,.547,cr,48),$(t,0,1.505,0,1.341,.139,Et,48),Qt(t,0,1.617,0,1.21,cr,.498),ue(32,1.336,(e,n,i,r)=>d(t,e,1.576,n,.146,.048,.021,r%4?pa:z,i)),cf(t,0,2.283,0,.355)});_i("order","\u6668\u8F89\u5723\u6BBF",4,t=>{ja(t,0,0,0,2.139,2.022,.842,Ia,qa);for(let e of D)for(let n of D)hl(t,e*.836,n*.744,.241,1.863,Ia);hl(t,0,0,.415,2.949,zh),Bn(t,0,0,1.241,.889,4),Qs(t,0,1.008)});_i("kyber","\u6676\u77FF\u6D1E\u7A9F",3,t=>{gs(t,0,.834,0,.761,at,pa);for(let e of D)for(let n=0;n<4;n++){let i=e*(.887+n*.074);ri(t,i,0,n*.477-.817,.245,2.491-n*.558,[Ue,dl,pa,Fn][n],-e*.044)}Qi(t,0,.835,0,.375,Ve),Gh(t,0,.785,.506)});_i("imperial","\u9ED1\u66DC\u6307\u6325\u5854",3,t=>{Le(t,0,0,0,2.166,2.287,1.832,pl,1.047,.91);for(let e of D)for(let n of D)W(t,e*1.066,.03,n*.914,e*.506,2.356,n*.443,.111,Yn);ja(t,0,2.266,0,1.891,1.487,.673,Yn,pl),_n(t,0,2.951,0,.894);for(let e=0;e<7;e++)d(t,0,.796+e*.176,.797-e*.035,.084,.136,.044,Xh);Qs(t,0,.902,at)});_i("cloud","\u4E91\u57CE\u505C\u6CCA\u53F0",3,t=>{k(t,0,.771,0,.219,.401,1.542,Yn,24),k(t,0,1.411,0,1.194,.225,.499,Za,40),sn(t,0,1.645,0,1.193,.424,cr,Je,26,ne);for(let e of D)for(let n of D)hl(t,e*.438,n*.441,.199,2.097+.225*e,Ia);hl(t,0,0,.286,2.763,Ia)});_i("tundra","\u51B0\u539F\u96F7\u8FBE\u8425",3,t=>{Nm(t,2.255,L);for(let e of D)ml(t,e*.704,-.282,.482,.922,L),$h(t,e*1.159,.729,1.32);cf(t,0,.968,.173,.745)});_i("droid","\u673A\u4FEE\u5DE5\u574A",2,t=>{sn(t,0,0,0,.858,.998,cr,Ue),vn(t,0,0,.854,.474,Ue),Er(t,0,1.092,0,.648,Ue);for(let e of D)Wd(t,e*1.041,-.184,.226,1.439),_n(t,e*1.042,1.489,-.181,.611),W(t,e*1.032,.84,-.173,e*.526,1.489,-.282,.085,z)});_i("fleet","\u8230\u961F\u8239\u575E",4,t=>{Gh(t,0,0,1.252);for(let n of D)ja(t,n*.989,0,0,.543,1.848,1.113,cr),W(t,n*1.161,.681,-.696,n*.752,2.091,-.48,.182,Yn),_n(t,n*.769,2.111,-.487,.593);let e=it(C(t,0,1.422,0),"float",1.427,.114);B(e,0,0,0,.399,.284,1.108,cr,2),d(e,0,0,-.188,1.756,.114,.416,Za);for(let n of D)k(e,n*.586,0,-.16,.198,.212,1.259,cr,16,ge),Re(e,n*.586,0,.477,.153,Et),Re(e,n*.586,0,.514,.088,Ve);B(e,0,.21,.407,.229,.161,.357,Yn,1)});_i("signal","\u8FDC\u661F\u4FE1\u6807",2,t=>{hl(t,0,0,.699,2.178,at);for(let e of D)W(t,e*.551,1.273,0,e*1.113,.079,0,.191,Ia),Wd(t,e*1.079,.024,.183,.524);Ya(t,0,2.627,0,.877,pa)});_i("relay","\u6DF1\u7A7A\u4E2D\u7EE7\u7AD9",3,t=>{ja(t,0,0,0,1.515,1.295,.801,Yn),Qs(t,0,.638,cr),cf(t,-.18,.811,-.12,.942);for(let e of D)Wd(t,e*1.031,.063,.198,.661),_n(t,e*1.036,.721,.065,.963)});_i("reactor","\u79BB\u5B50\u51B7\u5374\u5382",3,t=>{for(let e of D){k(t,e*.636,.584,-.364,.345,.58,1.168,cr,24),k(t,e*.636,1.441,-.364,.536,.348,.556,Yn,24),Er(t,e*.636,1.744,-.364,.474,at);for(let n=0;n<3;n++)ae(t,e*.636,1.173+n*.131,-.364,.351+n*.047,.035,Ve,32,ge)}ja(t,0,0,.636,1.646,.825,.798,cr),Qs(t,0,1.046,Ue)});_i("moon","\u6708\u8F68\u9632\u5FA1\u7AD9",4,t=>{Gh(t,0,0,1.114),sn(t,0,.091,0,.746,.52,Yn,at);let e=Fe(C(t,0,1.684,0),"y",.272);B(e,0,0,0,.904,.904,.904,Yn,3);for(let n=-3;n<=3;n++){let i=n*.21;ae(e,0,i,0,Math.sqrt(.904**2-i*i),n?.016:.041,n?cr:pl,48,ge)}for(let n=0;n<4;n++)ae(e,0,0,0,.907,.018,at,48,0,n*.785);for(let n of D)Re(e,n*.37,.185,.803,.213,pl,.096);Ya(t,0,1.685,0,1.203,Xh)});_i("prism","\u53CC\u5203\u8BAD\u7EC3\u5385",3,t=>{Nm(t,2.056,Yn);for(let e of D){let n=C(t,e*.709,.884,.296,0,0,e*.718);$(n,0,0,0,.113,.621,pl,12);for(let i=0;i<4;i++)$(n,0,.139*i,0,.124,.053,cr);$(n,0,.62,0,.074,1.533,e>0?Q:Ve),$(n,0,.613,0,.085,.084,ii)}});_i("ring","\u8DC3\u8FC1\u73AF\u6E2F",4,t=>{Gh(t,0,0,1.103);for(let n of D)ja(t,n*.928,0,0,.673,.966,.821,Yn);let e=Fe(C(t,0,1.391,0),"z",.397);gs(e,0,0,0,1.129,cr,Et),ae(e,0,0,0,.984,.038,Ve,52),ue(8,1.119,(n,i,r)=>{let a=C(e,n,i,0,0,0,-r);d(a,0,0,0,.319,.376,.432,Yn),d(a,0,0,.223,.246,.051,.04,pa)}),cf(t,-.916,.836,.474,.298)});_i("outpost","\u4E1B\u6797\u524D\u54E8",3,t=>{for(let e of D)De(t,e*.946,0,-.857,1.082,1);ja(t,0,0,-.124,2.051,1.303,.736,"#657d52"),Qs(t,0,.519,cr),sn(t,-.321,.729,-.28,.591,.896,"#82946a",Yn),cf(t,-.321,1.619,-.281,.38),Wd(t,.88,.937,.227,.481,Za)});_i("royal","\u6E56\u7554\u738B\u5BAB",4,t=>{be(t,0,-.279,2.221,1.273,2,Ia,de,"flat","arch");for(let e of D)sn(t,e*.882,0,.33,.349,1.804,Ia,Je),Qt(t,e*.882,1.8,.33,.396,de,1.241),_n(t,e*.882,2.339,.33,.358,z);Qt(t,0,1.292,-.24,.727,de),Bn(t,0,0,.926,1.211,6);for(let e of D)De(t,e*.872,0,.975,.905,2)});_i("capital","\u5343\u5C42\u9996\u90FD\u5854",4,t=>{for(let e of D)hl(t,e*.821,-.419,.398,2.376+e*.237,cr),hl(t,e*.773,.597,.343,1.18+e*.296,Yn);hl(t,0,0,.491,3.462,cr);for(let e of[1.085,2.252])d(t,0,e,-.427,1.62,.183,.376,at);vn(t,0,0,.492,.485,Yn),Ya(t,0,3.611,0,.768,Ve)});var Yh={wild:"\u5B9D\u53EF\u68A6",ki:"\u9F99\u73E0",hero:"\u6F2B\u5A01",orbit:"\u661F\u7403\u5927\u6218",realm:"\u4E2D\u571F\u4E16\u754C",shinobi:"\u706B\u5F71\u5FCD\u8005",nba:"NBA\u7403\u9986"},y5=[...d5,...p5,...b5,...g5,...r5,...a5,...l5];var $m=[],df=(t,e,n)=>$m.push({id:t,name:e,w:1,d:1,build:n,lamp:!0,fresh:!0}),Po="#25404e",bl="#d99431",v5="#ffe196",S5="#b6f6ff",K9="#ffc0d2";function wc(t,e,n=Po,i=bl){for(let[r,a,s,o]of[[0,.173,.044,"#e1c89e"],[.044,.132,.054,n],[.096,.093,.091,n],[.183,.084,.025,i],[.207,.062,.08,n]])$(t,0,r,0,a,s,o,10);k(t,0,(e+.252)/2,0,.026,.048,e-.252,n,10);for(let r of[.306,e-.04])$(t,0,r,0,.051,.033,i,10)}function zm(t,e=Q){for(let n of D)Tt(t,.151*n,.001,-.075,.111),Jt(t,.167*n,.013,.062,e,.052)}function Vm(t,e,n,i,r,a,s,o=2.21){let l=B(t,e,n,i,r,r,r,a,1);ia(l,a,s,o,r*3.65)}df("gaslamp","\u8537\u8587\u53CC\u706F",t=>{wc(t,1.143);for(let e of D){let n=e*.269;W(t,0,.703,0,n,.965,0,.032,Po),d(t,n*.5,.963,0,.286,.044,.059,Po),ae(t,e*.088,.923,0,.075,.012,bl,14),k(t,n,1,0,.094,.039,.069,Po,6),ia(k(t,n,1.145,0,.122,.083,.234,v5,6),v5,.69,2.39,.48),ue(6,.125,(i,r)=>W(t,n+.633*i,1.027,r*.633,n+i,1.263,r,.014,Po)),k(t,n,1.316,0,.033,.157,.116,Po,6),xe(t,n,1.399,0,.036,z)}xe(t,0,1.174,0,.048,z),zm(t,_t)});df("swan","\u767D\u9E6D\u5F2F\u81C2\u706F",t=>{let e=C(t,0,0,-.227);wc(e,1.203,"#57788f",L);let n=[0,1.18];for(let i=1;i<=8;i++){let r=ge*i/8,a=.312*(1-It(r)),s=1.18+.312*vt(r);W(e,0,n[1],n[0],0,s,a,.066,"#57788f"),n=[a,s]}d(e,0,1.489,.459,.191,.062,.401,ne),d(e,0,1.531,.46,.16,.033,.308,de),ia(d(e,0,1.445,.481,.169,.052,.338,"#d9f7ff"),"#b1e4ff",1.49,2.87,.57);for(let i of D)for(let r=0;r<3;r++)d(e,i*.068,1.56,.373+r*.086,.012,.026,.034,L);d(e,0,.102,0,.229,.184,.215,"#88a3ad"),le(4,.053,i=>d(e,i,.107,.11,.026,.079,.009,ne))});df("palacelamp","\u957F\u5B89\u5BAB\u706F",t=>{wc(t,1.016,"#9e3030",z),d(t,0,.953,0,.714,.053,.061,oe);for(let e of D){W(t,e*.041,.781,0,e*.227,.947,0,.037,oe);let n=C(t,e*.274,.899,0);$(n,0,-.046,0,.025,.095,z),ia(B(n,0,-.174,0,.123,.154,.119,"#ff683a",1),"#ff813b",.74,2.15,.468);for(let i of D)$(n,0,-.189+i*.139,0,.075,.035,z,8);for(let i of[-1,0,1])d(n,.022*i,-.391,0,.015,.146,.018,Q);xe(n,0,-.314,0,.03,bl)}ia(k(t,0,1.159,0,.159,.149,.321,"#ffd77c",8),"#ffbc66",.826,2.44,.582);for(let e of D)for(let n of D)d(t,e*.112,1.157,.111*n,.025,.336,.024,oe);Le(t,0,1.31,0,.468,.146,.466,Po,.148,.143);for(let e of D)for(let n of D)W(t,e*.146,1.363,n*.152,e*.267,1.398,n*.267,.036,Po);xe(t,0,1.502,0,.056,z),zm(t)});df("pearls","\u73CD\u73E0\u7403\u706F",t=>{wc(t,1.215,de,L);for(let e of D)W(t,0,.763,0,.235*e,.987,0,.043,de),$(t,.235*e,.96,0,.071,.054,z),Vm(t,.235*e,1.104,0,.136,"#fff5c3",.461);$(t,0,1.213,0,.087,.057,de),Vm(t,0,1.418,0,.177,"#fff3c7",.79,2.496),ae(t,0,1.418,0,.177,.013,bl,24,ge),zm(t,"#b799fb")});df("moonlamp","\u661F\u6708\u8DEF\u706F",t=>{wc(t,.937,"#394478",z),ae(t,0,1.239,0,.324,.026,bl,26);for(let n=0;n<11;n++){let i=-1.844+n*.31,r=.036+.051*vt(n*An/10),a=xe(t,vt(i)*.258,1.254-It(i)*.258,0,r,"#ffd25b");a.userData.lampGlass=!0}d(t,.078,1.483,0,.014,.134,.016,bl),wn(t,.078,1.322,.002,.143,"#fff19d").traverse(n=>{n.isMesh&&(n.userData.lampGlass=!0)}),ia(xe(t,.078,1.316,.021,.066,"#ffe380"),"#ffe380",1.28,2.244,.62),xe(t,0,1.591,0,.034,"#ffa938");for(let n of D)Jt(t,.186*n,.01,.014,"#ffce4e",.092)});df("lilylamp","\u90C1\u91D1\u9999\u82B1\u706F",t=>{wc(t,.892,"#307966",z);for(let e of[-1,0,1]){let n=e*.253,i=e===0?1.142:e>0?.914:.736,r=e===0?-.065:.057;W(t,0,.305,0,n,i-.132,r,.033,de);let a=C(t,n,i,r),s=[K9,"#fff5a0","#ffafdb"][e+1];Vm(a,0,.01,0,.121,s,.578),ue(5,.087,(o,l,f,u)=>{let h=C(a,o,0,l,f),p=B(h,0,-.021,0,.076,.149,.047,u%2?_t:s);p.rotation.x=.246,p.userData.lampGlass=!0}),B(t,n*.535,.545,r,.067,.199,.048,gt).rotation.z=e*-.692}ue(7,.136,(e,n,i,r)=>{let a=C(t,e,.137,n,i);B(a,0,0,.027,.081,.203,.065,r%2?gt:"#439445").rotation.x=.825})});df("seaglass","\u6D77\u84DD\u5F15\u822A\u706F",t=>{$(t,0,.004,0,.231,.058,"#eaca97"),k(t,0,.375,0,.119,.176,.631,L,12);for(let e=0;e<3;e++)k(t,0,.14+e*.216,0,.17-.019*e,.177-.019*e,.093,de,12);$(t,0,.687,0,.206,.075,ne),ia(k(t,0,.961,0,.133,.141,.403,S5,12),S5,1.361,2.47,.592),ue(6,.161,(e,n)=>$(t,e,.758,n,.014,.404,Po,7));for(let e of[.815,1.062])$(t,0,e,0,.168,.019,bl);k(t,0,1.25,0,.06,.233,.186,de,12),ae(t,0,1.397,0,.081,.019,bl,16),ae(t,0,.442,.172,.136,.034,"#ff6245",18);for(let e of D)d(t,0,.439+e*.133,.172,.052,.067,.075,L)});var Xm=[],qs=(t,e,n,i,r)=>Xm.push({id:t,name:e,w:n,d:i,build:r,fresh:!0}),xl="#7d4836",Ka="#268453",Om="#98c73d";function Gm(t,e){k(t,0,e/2,0,.037,.091,e,xl,8),ue(5,.167,(n,i,r,a)=>W(t,0,.162,0,n,.018,i,.049,xl))}function Ym(t,e){for(let n=1;n<28;n++){let i=n*2.4,r=.103+n*.011;B(t,r*vt(i),.013,r*It(i),.039,.014,.024,e[n%e.length]).rotation.y=i}}qs("gingko","\u91D1\u79CB\u94F6\u674F",1,1,t=>{let e=["#eca420","#ffbe0b","#ffda3e","#ffe775"];Gm(t,1.18);for(let n=0;n<18;n++){let i=n*2.4,r=.277-n*.012,a=C(t,0,.494+n*.051,0,i);W(a,0,0,0,0,.272,r,.033,xl),B(a,0,.253,r,.206-n*.004,.229,.178,e[Math.floor(n/5)]).rotation.x=.47,B(a,.034,.384,r+.064,.107,.151,.089,e[Math.min(3,1+Math.floor(n/6))]).rotation.x=.52}Ym(t,e)});qs("redmaple","\u4E39\u67AB\u6811",1,1,t=>{let e=["#b22432","#e23b28","#ff5833","#ff8c31"];W(t,.056,.013,0,-.077,.523,0,.118,xl),W(t,-.077,.523,0,.072,1.035,-.053,.08,xl);for(let n=0;n<9;n++){let i=n*2.4,r=.265-n*.019,a=.662+n*.064,s=vt(i)*r,o=It(i)*r;W(t,-.072+n*.016,a-.252,0,s,a,o,.048,xl);let l=C(t,s,a,o,i);B(l,0,0,0,.224,.115,.211,e[n<6?0:1]),ue(5,.122,(f,u,h,p)=>B(l,f,.061+.022*vt(p*n),u,.127,.087,.115,e[1+(n+p)%2])),B(l,0,.103,.014,.165,.093,.15,e[n>6?3:2])}Ym(t,e)});qs("jacaranda","\u84DD\u82B1\u6979",1,1,t=>{Gm(t,.816),ue(8,.241,(e,n,i,r)=>{let a=.874+.086*vt(3*i);W(t,0,.393,0,e,a,n,.047,xl);let s=C(t,e,a,n,i);B(s,0,0,0,.171,.169,.193,"#7957bc"),ue(5,.105,(o,l,f,u)=>xe(s,o,.072+.063*It(u*3.2),l,.102,["#955dde","#a891ff","#bb91ff"][(r+u)%3]));for(let o of D)xe(s,o*.069,.16,.052,.066,"#dac0ff")}),B(t,0,1.163,0,.287,.239,.271,"#a281eb"),ue(6,.157,(e,n,i,r)=>xe(t,e,1.261+.044*It(3*i),n,.118,r%2?"#c0a2ff":"#dcc8ff")),Ym(t,["#c4a5ff","#b886fb"])});qs("cocopair","\u6D77\u98CE\u6930\u6797",2,1,t=>{for(let e of D){let n=C(t,.247*e,.015,-.044*e);n.scale.setScalar(e>0?.814:1);let i=C(n,0,0,0,0,0,-e*.161);for(let a=0;a<11;a++)k(i,0,.055+a*.109,0,.065,.093-a*.002,.119,a%2?"#ad6239":"#cc8643",8);let r=C(i,0,1.206,0,0,0,e*.161);ue(9,0,(a,s,o,l)=>{let f=l%2?.085:.191,u=C(r,0,0,0,o);B(u,0,f*.49,.124,.106,.05,.177,l%2?"#34a05d":Om).rotation.x=-f*3.4,B(u,0,f-.055,.318,.089,.042,.156,l%2?Ka:gt).rotation.x=.58;for(let h of D)B(u,h*.067,f-.048,.276,.041,.037,.122,gt).rotation.y=.417*h}),ue(4,.106,(a,s,o,l)=>xe(r,a,-.063,s,.083,l%2?"#97512a":"#c07730")),Tt(n,0,.003,.156,.154,gt),Jt(n,.183,.014,.066,"#ff6062",.086)}Hs(t,-.025,.032,-.192,.156)});qs("willow","\u5782\u4E1D\u67F3",1,1,t=>{Gm(t,1.06),B(t,0,1.087,0,.351,.227,.332,Ka),ue(13,.297,(e,n,i,r)=>{W(t,0,.682,0,e,1.126,n,.042,xl);let a=C(t,e,1.131,n,i),s=["#48aa5c","#7ac744","#b2d947"][r%3];B(a,0,0,-.039,.158,.134,.204,s);for(let o of D){let l=.416+.195*It(r*4.7+o)+.226;B(a,o*.042,-l*.413,.089,.096,l*.524,.075,s).rotation.x=-.117,k(a,o*.042,-l*.833,.124,.061,.006,l*.441,o===1?Om:s,6)}}),B(t,0,1.227,0,.279,.159,.271,Om),Tt(t,-.156,.037,0,.133,Ka),Jt(t,.043,.018,.168,L,.071)});qs("sunflowers","\u5411\u65E5\u8475\u82B1\u7530",1,1,t=>{le(3,.321,(e,n)=>le(3,.287,(i,r)=>{let a=.822-.188*r+.072*vt(2*n+3*r);$(t,e,0,i,.017,a,Ka,7);for(let o of D)B(t,e+o*.057,a*.474+o*.069,i,.051,.096,.057,o<0?gt:Ka).rotation.z=-o*.805;let s=C(t,e,a,i,.43*(n-1)+.172,-.39);ue(10,.098,(o,l,f,u)=>{let h=C(s,o,l,0,0,0,-f);B(h,0,0,0,.035,.058,.025,u%2?"#ffe141":"#ffb21c")}),k(s,0,0,.013,.079,.077,.054,"#884528",12,ge),ue(6,.046,(o,l)=>xe(s,o,l,.043,.012,"#d48037"))}))});qs("lavender","\u85B0\u8863\u8349\u5784",2,1,t=>{d(t,0,.021,0,1.947,.044,.93,"#99b94e");for(let e of D)d(t,0,.074,.436*e,1.943,.098,.061,"#d49d60"),le(4,.612,n=>d(t,n,.106,.429*e,.071,.208,.079,st));le(7,.266,(e,n)=>le(3,.251,(i,r)=>{Tt(t,e,.067,i,.138,Ka),ue(4,.068,(a,s,o,l)=>{let f=.334+.077*It(4*n+r+l*5),u=C(t,e+a,f,i+s,o,.168);$(u,0,-.207,0,.012,.207,gt,6),k(u,0,.013,0,.034,.052,.142,["#794cc1","#bf8af6","#975ee6"][(l+n+r)%3],7),B(u,0,.103,0,.038,.065,.039,l%2?"#daacff":"#b997fb")})}))});qs("hydrangea","\u7EE3\u7403\u82B1\u7BF1",1,1,t=>{ue(9,.3,(n,i,r,a)=>{let s=C(t,n,.136,i,r);B(s,0,0,0,.152,.146,.188,a%2?Ka:gt),B(s,0,.085,.078,.088,.176,.068,a%2?"#42af74":Ka).rotation.x=.643});let e=["#65a7ff","#ffa0c2","#9473e4","#68ddf7"];for(let n=0;n<8;n++){let i=C(t,n?vt(n*.8976)*.289:0,n?.344+.041*It(3*n):.476,n?It(n*.8976)*.289:0);xe(i,0,0,0,.16,e[n%4]);for(let r=0;r<19;r++){let a=.127-r*.01,s=Math.sqrt(.0196-a*a),o=r*2.4;xe(i,s*vt(o),a,s*It(o),.054,r%5?e[n%4]:L)}}});qs("wisteria","\u7D2B\u85E4\u82B1\u5ECA",2,1,t=>{le(7,.256,(e,n)=>d(t,e,.02,0,.233,.041,.868,n%2?"#efdab1":"#efc396"));for(let e of D){d(t,0,1.139,e*.328,1.907,.086,.068,oe);for(let n of D){let i=C(t,.752*n,0,.331*e);d(i,0,.565,0,.089,1.113,.089,Ut),d(i,0,.128,0,.151,.254,.151,st),W(i,0,.772,0,-.297*n,1.113,0,.061,oe);for(let r=0;r<8;r++)B(i,.048*vt(r*1.42),.289+r*.109,.043*It(r*1.42),.073,.111,.067,r%2?Ka:gt)}}le(9,.216,(e,n)=>{d(t,e,1.201,0,.086,.084,.967,Ut),le(3,.295,(i,r)=>{if(B(t,e,1.246+.033*vt(n*r),i,.145,.104,.188,(n+r)%2?Ka:gt),r===1)return;let a=1.249,s=.213+.086*It(n*5.16+r),o=C(t,e,a,Math.sign(i)*.376);for(let l=0;l<5;l++){let f=.096-l*.014;B(o,.019*vt(l*3),-.021-s*l/3,.025,f,f*1.43,f,["#8358cb","#a475f4","#b590ff","#cdabff","#e1baff"][l])}})})});qs("glowbrook","\u6D41\u8424\u6D45\u6EAA",2,2,t=>{d(t,0,.021,0,1.96,.043,1.96,"#8dbc56");for(let e=-4;e<=4;e++){let n=e*.216,i=vt(3*n)*.293;d(t,n,.046,i,.217,.017,.775,"#67dbd1"),d(t,n,.058,i,.217,.01,.509,"#2dadba"),d(t,n,.065,i+.11*It(e),.122,.012,.035,"#a7f2f1");for(let r of D)Hs(t,n,.084,i+.428*r,.113),Tt(t,n,.067,i+.519*r,.106,e%2?Ka:gt)}for(let e of D){let n=C(t,.505*e,.045,-.651*e);for(let i=-1;i<=1;i++)Tt(n,i*.259,0,0,.172),Jt(n,i*.259,.069,.173*e,e>0?z:_t,.082),le(3,.066,(r,a)=>{let s=.474+.094*vt(i+2*a);$(n,i*.238+r,0,-.099*e,.015,s,Ka,6),B(n,i*.238+r,s,-.099*e,.041,.11,.04,a===1?z:Ut)})}for(let e=-2;e<=2;e++)k(t,.062*vt(e*2),.115,e*.271,.145,.123,.124,e%2?"#c3af93":"#fff4cf",7);for(let e=0;e<3;e++){let n=C(t,0,.25+e*.115,0);ue(5,.323+e*.209,(i,r,a,s)=>{let o=.089*vt(a*3);xe(n,i,o,r,.031,"#fff48d").userData.inlay=!0;for(let l of D)B(n,i+l*.024,o+.019,r,.016,.019,.038,L).rotation.z=l*-.63},e),Fe(n,"y",e===1?-.58:.367+e*.189)}});var pf=Math.PI,uf=pf*.5,ey=2*pf,Wn="#fff2cd",an="#fffbeb",Ua="#e4c798",jh="#b67439",es="#ffb32b",Mi="#ffdc53",Rn="#f44754",ba="#ff93a8",ty="#bc3549",ny="#a47ae6",hf="#ff8e36",Wm="#208ed0",Jh="#38d8df",Qh="#acfff3",qh="#208a8b",Zh="#205e5d",Zs="#429449",T5="#86bf38",Kh="#297955",Pr="#324f60",_l="#bb673c",Ro="#e99b50",Jm="#804735",Wr=(t,e,n)=>{for(let i=0;i<t;i++)n((i-(t-1)/2)*e,i)},qi=(t,e,n,i=0)=>{for(let r=0;r<t;r++){let a=i+r*ey/t;n(e*Math.sin(a),e*Math.cos(a),a,r)}},Ct=(t,e,n,i,r,a=24)=>k(t,0,e+i*.5,0,n,n,i,r,a),ai=(t,e,n,i,r,a)=>B(t,e,n,i,r,r*.77,r,a);function Ec(t,e,n,i,r,a,s){let o=De(t,e,n,i,r,a);o.scale.x=o.scale.z=s}function ir(t,e,n,i,r,a=0){ai(t,e,a+i*.56,n,i,Zs),qi(5,i*.62,(s,o,l,f)=>{let u=i*(f%2?.32:.28);B(t,e+s,a+i*1.12,n+o,u,u*.87,u,f===0?an:r)},3*e+2*n),ai(t,e,a+i*1.36,n,i*.36,r===an?Mi:r)}function e1(t,e,n,i=0,r=0){let a=C(t,e,r,n,i);for(let s of[-1,1]){let o=s*.212;for(let l of[-.071,.071])d(a,o,.065,l,.032,.13,.032,Pr);d(a,o,.12,0,.037,.024,.22,Pr),W(a,o,.105,-.072,o,.316,-.115,.031,Pr),d(a,o,.2,.067,.022,.145,.022,Pr),d(a,o,.25,-.01,.032,.022,.195,Pr)}Wr(3,.067,s=>d(a,0,.15,s,.578,.034,.058,Ro)),Wr(2,.071,s=>d(a,0,.26+s,-.088-s*.23,.582,.061,.032,_l,0,-.2))}function A5(t,e,n,i){k(t,e,n+.075,i,.056,.081,.15,Pr,8),k(t,e,n+.356,i,.023,.039,.53,Pr,8);for(let r of[.15,.51,.59])k(t,e,n+r,i,.05,.05,.025,es,8);k(t,e,n+.625,i,.095,.05,.065,Pr,8),ia(k(t,e,n+.733,i,.098,.075,.168,"#fff5a3",6),"#ffcf70",1.24,2.36,.46),qi(6,.09,(r,a)=>W(t,e+.78*r,n+.65,i+.78*a,e+r,n+.82,i+a,.011,Pr)),k(t,e,n+.854,i,.039,.135,.096,Pr,6),ai(t,e,n+.915,i,.041,es)}function w5(t,e,n,i,r,a){d(t,e,.072,n,i,.12,r,_l),d(t,e,.137,n,i+.035,.041,r+.035,Ro),d(t,e,.159,n,i-.025,.016,r-.025,Jm);let s=Math.round(i/(r*.77));Wr(s,i/s,(o,l)=>ir(t,e+o,n,.54*r,l%2?a:an,.147))}function iy(t){mt(t,0,0,2,2,"#dab88a",.018),mt(t,0,0,1.88,1.88,"#f5dfb4",.024);for(let r of[-1,1])for(let a of[-1,1]){let s=r*.782,o=a*.782;k(t,s,.055,o,.216,.216,.062,Wn,8),k(t,s,.091,o,.176,.176,.03,Kh,8),ir(t,s,o,.177,r===a?Rn:ba,.1)}qi(16,.873,(r,a,s)=>d(t,r,.027,a,.127,.009,.048,Ua,s)),Ct(t,.026,.835,.045,Ua,24),Ct(t,.071,.792,.044,an,24),Ct(t,.115,.741,.1,"#cd9467"),Ct(t,.215,.776,.042,Wn),Ct(t,.257,.75,.016,an),Ct(t,.273,.673,.012,"#25b9d4"),Ct(t,.285,.608,.01,Jh),Ct(t,.29,.248,.053,Wn,12),k(t,0,.424,0,.114,.197,.168,Ua,12),Ct(t,.492,.17,.04,es,12),k(t,0,.587,0,.386,.156,.134,Wn,20),Ct(t,.632,.4,.036,an,20),Ct(t,.668,.352,.015,Jh,20),k(t,0,.755,0,.071,.108,.171,Wn,12),Ct(t,.814,.105,.032,es,12),k(t,0,.894,0,.229,.076,.099,Wn,16),Ct(t,.923,.244,.035,an,16),Ct(t,.958,.204,.015,Jh,16);let e=(r,a,s,o,l,f,u,h)=>{qi(r,s,(p,m,_,M)=>{let b=C(t,p,a,m,_),x=0,v=0;for(let E=1;E<=5;E++){let A=E/5,F=A*o,R=4*l*A*(1-A)-f*A*A;W(b,0,v,x,0,R,F,h*(E===5?.8:1),E<3?Qh:"#79f4fc"),v=R,x=F}ai(b,0,-f+.004,o,h*1.55,an),ai(b,.038,-f+.048,o-.014,h*.52,Qh)},u)};e(8,.683,.318,.255,.131,.389,0,.043),e(5,.97,.174,.142,.074,.289,.2,.028),k(t,0,1.046,0,.027,.092,.157,es,10);let n=C(t,0,1.25,0,.58);k(n,0,0,0,.108,.108,.057,es,5,uf),qi(5,0,(r,a,s)=>{let o=C(n,0,0,0,0,0,s);Le(o,0,.067,0,.139,.141,.065,Mi)}),B(n,0,0,0,.087,.087,.05,Mi);let i=C(t);qi(17,.46,(r,a,s,o)=>{let l=C(i,0,0,0,s);if(o%3===0){let f=.46+.08*Math.cos(s*5);d(l,0,f,.54,.083,.015,.015,an),d(l,0,f,.54,.015,.097,.015,an)}else{let f=.02+o%3*.004;B(l,0,.706+.142*Math.sin(s*3),.43+.04*Math.cos(o*2),f,f*1.3,f,Qh)}}),Fe(i,"y",.68)}function ry(t){mt(t,0,0,3,.41,"#f2d39b"),mt(t,0,0,.43,2,"#efcd95",.021),Ct(t,.021,.443,.019,"#cf9d71",12),Ct(t,.04,.393,.014,Wn,12),Ct(t,.054,.316,.014,"#e7b97e",12),Ct(t,.068,.18,.014,Wn,12);for(let e of[-1,1])e1(t,.724*e,-.387),A5(t,1.205*e,0,.355),Ec(t,1.055*e,0,-.589,1.14,e<0?3:0,.83),De(t,.419*e,0,.682,.869,2),Tt(t,.567*e,0,-.741,.193),ir(t,1.306*e,-.433,.175,e<0?Mi:Rn),ir(t,.684*e,.536,.19,e<0?Rn:ny),w5(t,1.026*e,.764,.718,.207,Rn)}function ay(t){mt(t,0,0,2,2,"#f7dfb1");for(let e of[-1,1])for(let n of[-1,1]){let i=C(t,0,0,0,(e<0?pf:0)+(n<0?uf:0));d(i,.493,.034,.493,.705,.05,.705,Ua),d(i,.493,.065,.493,.66,.022,.66,Kh),d(i,.493,.14,.763,.662,.175,.117,Zs),d(i,.763,.14,.442,.117,.175,.524,Zs),De(i,.715,.08,.715,.827,2);let r=e<0?ty:Rn;for(let a of[.281,.526])for(let s of[.281,.526])ir(i,a,s,.148,a===s?r:Mi,.064)}Ct(t,.021,.207,.107,Ua,10),Ct(t,.128,.175,.04,Wn,10),k(t,0,.224,0,.172,.118,.124,jh,10),Ct(t,.282,.192,.04,Wn,10),ai(t,0,.419,0,.201,Zs),ai(t,0,.626,0,.121,T5)}function sy(t){mt(t,0,0,2,1,"#f2deb5",.014),mt(t,0,-.18,1.92,.529,"#98c953",.023);for(let e of[-1,1])Ec(t,e*.64,.024,-.124,1.075,0,.73),ir(t,e*.813,.094,.138,e<0?Rn:ba,.022),Tt(t,e*.448,.023,-.116,.114);e1(t,0,.126)}function Wh(t){return e=>{t===2?(De(e,-.127,0,-.113,1.396,2),De(e,.148,0,.127,1.01,2)):t===1?De(e,0,0,-.043,1.355,t):Ec(e,0,0,0,1.226,t,1.02),Tt(e,.214,0,-.21,.147),Tt(e,-.238,0,.109,.123),t===1?(Hs(e,-.154,0,.2,.133),Hs(e,.124,0,.218,.073)):(Jt(e,-.158,0,.186,t===3?an:Mi,.079),Jt(e,.183,0,.219,t===3?ba:Rn,.069)),t===3&&qi(15,.363,(n,i,r,a)=>{let s=.72+.28*Math.cos(a*3);B(e,n*s,.009,i*s,.034,.01,.022,a%3?ba:"#ffd4df")})}}function oy(t){Ct(t,0,.455,.046,Ua,12),Ct(t,.046,.418,.036,an,12),Ct(t,.082,.389,.019,Jm,12),qi(10,.283,(e,n,i,r)=>ir(t,e,n,.108,r%2?Rn:ba,.089)),qi(5,.142,(e,n,i,r)=>ir(t,e,n,.103,Mi,.115)),ir(t,0,0,.137,an,.138)}function ly(t){d(t,0,.13,0,1,.26,.324,Kh),d(t,0,.275,0,1,.167,.359,Zs),Wr(6,.147,(e,n)=>{ai(t,e,.349,0,.136,n%2?"#6db745":"#7dc747");for(let i of[-1,1])ai(t,e,.337,i*.12,.098,Zs);n%2?ai(t,e,.37,.18,.047,ba):ai(t,e,.34,.187,.034,an)})}function fy(t){Ct(t,0,.19,.055,Ua,8),A5(t,0,.054,0);for(let e of[-1,1])k(t,e*.152,.586,0,.081,.059,.119,_l,8),W(t,0,.834,0,e*.148,.834,0,.024,Pr),W(t,e*.148,.834,0,e*.148,.625,0,.012,Pr),ir(t,e*.152,0,.125,e<0?Rn:ba,.605)}function cy(t){mt(t,0,0,1,1,"#ecd8ad"),e1(t,0,.047,0,.022),w5(t,0,-.259,.798,.204,Rn)}function dy(t){mt(t,0,0,.521,1);for(let e of[-1,1]){let n=.334*e;for(let i of[-.157,.157])d(t,n,.405,i,.053,.81,.053,Wn),d(t,n,.087,i,.083,.172,.083,Ua),W(t,n,.791,i,.2*e,.934,i,.049,Wn),W(t,.2*e,.934,i,0,1.004,i,.046,Wn);for(let i=0;i<4;i++){let r=.219+i*.167;d(t,n,r,0,.035,.031,.335,an),W(t,n,r,-.151,n,r+.152,.151,.018,an),W(t,n,r,.151,n,r+.152,-.151,.018,an)}for(let i=0;i<6;i++){let r=.179+i*.126,a=.115+Math.cos(i*1.861)*.113;ai(t,n,r,a,.1,Zs),ai(t,n+.03*e,r+.04,a+.072,.054,i%2?Rn:ba)}ir(t,n,.29,.126,Rn),Tt(t,n,0,-.189,.13)}Wr(7,.112,(e,n)=>{let i=.962-1.52*e*e;d(t,e,i,0,.038,.041,.432,Wn),ai(t,e,i+.055,-.073,.124,Zs),ir(t,e,.121,.109,[ba,an,Rn][n%3],i+.006)})}function uy(t){Ct(t,0,.355,.057,Ua,8),k(t,0,.175,0,.302,.208,.268,_l,10),Ct(t,.244,.319,.062,Ro,10),Ct(t,.238,.295,.024,Wn,10),Ct(t,.306,.275,.016,Jm,10),k(t,0,.556,0,.066,.104,.48,jh,8);for(let e=0;e<4;e++)k(t,0,.409+e*.096,0,.092,.079,.036,Ro,8);qi(10,0,(e,n,i,r)=>{let a=C(t,0,.787,0,i),s=r%2?.338:.264,o=r%2?.092:.252,l=r%3?Zs:T5;W(a,0,0,0,0,o,s*.643,.095,l,.047),W(a,0,o,s*.643,0,o-.059,s,.141,l,.056),W(a,0,o-.059,s,0,o-.183,s*1.16,.074,l,.041)}),qi(6,.179,(e,n,i,r)=>ir(t,e,n,.095,r%2?Rn:Mi,.306))}function hy(t){mt(t,0,0,1.93,1.93,"#bd7749",.034),mt(t,0,0,1.83,1.83,"#f6d994",.048);let e=C(t,-.5,0,-.231);for(let a of[-1,1]){for(let s of[-1,1])k(e,.207*a,.542,.207*s,.026,.026,.986,qh,8);d(e,.757*a*.27,.776,0,.036,.047,.4,hf);for(let s of[-.11,0,.11])d(e,a*.201,.683,s,.035,.162,.061,Mi);W(e,a*.162,.063,-.531,a*.162,.567,-.21,.044,Rn)}Wr(5,.093,(a,s)=>d(e,0,.307+a,-.371+a*.653,.303,.027,.053,Mi)),d(e,0,.556,0,.477,.068,.459,Rn),Le(e,0,1.021,0,.606,.296,.606,Rn,.061,.061),d(e,0,1.01,0,.62,.059,.62,Mi),k(e,0,1.391,0,.014,.014,.178,an,7),d(e,.088,1.438,0,.161,.093,.022,Wm);for(let[a,s,o,l]of[[.584,.226,.545,.419],[.545,.419,.137,.812],[.137,.812,.104,1.021]]){W(e,0,a,s,0,o,l,.264,Mi,.049);for(let f of[-.148,.148])W(e,f,a+.027,s,f,o+.027,l,.038,hf,.114)}let n=C(t,.438,0,-.41);for(let a of[-1,1]){for(let o of[-1,1])W(n,a*.388,.047,o*.291,a*.388,.817,0,.049,Wm);d(n,a*.388,.325,0,.041,.042,.41,Mi);let s=.18*a;d(n,s,.229,.093*a,.241,.041,.127,Rn);for(let o of[-1,1])W(n,s+o*.087,.232,.097*a,s+o*.087,.819,0,.016,Pr)}d(n,0,.822,0,.938,.061,.054,hf);let i=C(t,.436,.041,.476);Ct(i,0,.067,.083,Pr),Ct(i,.08,.355,.063,qh),Ct(i,.143,.326,.025,Jh),Ct(i,.168,.041,.216,Rn,10);let r=C(i);qi(4,.241,(a,s,o,l)=>{let f=C(r,a,0,s,o);d(f,0,.197,0,.161,.057,.087,l%2?Mi:Rn),d(f,0,.252,.047,.161,.08,.029,l%2?Mi:Rn),W(f,0,.366,-.24,0,.31,-.061,.025,an),d(f,0,.308,-.061,.134,.021,.019,an)}),ai(r,0,.401,0,.071,Mi),Fe(r,"y",.28)}function py(t){mt(t,0,.707,.53,.584,"#f3dcaa");for(let n of[-1,1])De(t,.695*n,0,-.697,1.144,2),ir(t,.684*n,.52,.172,ba),ir(t,.448*n,.731,.133,Rn),Tt(t,.769*n,0,-.192,.184);let e=C(t,0,0,0,pf/8);Ct(e,0,.68,.071,Ua,8),Ct(e,.07,.62,.062,Wn,8),Ct(e,.13,.567,.059,Ro,8),qi(8,.513,(n,i,r,a)=>{let s=C(e,n,0,i,r);d(s,0,.608,0,.064,.884,.064,an),d(s,0,.306,0,.098,.24,.098,Wn),d(s,0,.925,0,.094,.072,.094,Wn),d(s,0,.959,0,.135,.042,.135,an);let o=C(s,0,0,0,pf/8);a!==7&&(d(o,.197,.43,0,.398,.045,.053,an),Wr(4,.075,l=>d(o,.197+l,.302,0,.024,.211,.024,Wn))),W(o,0,.801,0,.148,.962,0,.033,Wn),W(o,.393,.801,0,.245,.962,0,.033,Wn),ai(o,.196,.918,0,.047,Mi)}),Ct(e,.98,.705,.063,an,8),Ct(e,1.043,.708,.044,Zh,8),k(e,0,1.266,0,.102,.697,.373,qh,8),qi(8,.692,(n,i)=>W(e,n,1.081,i,n*.141,1.444,i*.141,.031,"#54b3a5")),Ct(e,1.426,.129,.042,jh,8),k(e,0,1.526,0,.022,.084,.132,es,8),ai(e,0,1.616,0,.072,Mi)}function my(t){mt(t,0,0,2,2,"#e5cc9e"),mt(t,0,0,1.85,1.85,"#fff0c9",.028),qi(4,.96,(a,s)=>{Tt(t,a,.031,s,.216),ir(t,a,s+.139,.13,Rn,.031)},pf/4),Ct(t,.028,.734,.067,"#b7a181",8),Ct(t,.095,.648,.071,Ua,8),Ct(t,.166,.561,.064,Wn,8),Le(t,0,.23,0,.663,.466,.663,"#da9361",.517,.517),d(t,0,.248,0,.691,.055,.691,an),d(t,0,.691,0,.655,.074,.655,an),d(t,0,.753,0,.597,.064,.597,Ua),qi(4,.312,(a,s,o)=>{let l=C(t,a,.474,s,o);d(l,0,0,0,.313,.207,.027,es),d(l,0,0,.014,.26,.168,.009,Zh),Wr(3,.034,(f,u)=>d(l,0,f,.022,u===0?.103:.172,.012,.008,Wn))});let e=C(t,0,0,0,-.53);for(let a of[-1,1]){let s=B(e,-.124*a,.969,0,.136,.309,.223,qh);s.rotation.z=-a*.489,ai(e,.202*a,1.169,0,.128,"#49c7b1"),ai(e,.252*a,1.242,.08,.069,Qh)}let n=C(e,0,1.547,0,0,0,.406);B(n,.086,0,0,.397,.194,.185,es,1),B(n,.412,-.048,0,.193,.061,.079,Mi);let i=B(n,-.266,-.093,0,.261,.109,.131,es);i.rotation.z=.588;let r=B(n,-.064,.146,0,.073,.164,.047,es);r.rotation.z=.492;for(let a of[-1,1]){B(n,.053,-.094,a*.177,.087,.052,.189,es).rotation.set(.394*a,-.728*a,.063);let o=B(n,-.432,-.199,a*.104,.075,.055,.165,Mi);o.rotation.y=-a*.403,ai(n,.257,.031,a*.16,.029,Zh)}}function Dc(t,e,n,i,r,a){k(t,e,i,n,r,r,.013,Zs,9),qi(5,r*.347,(s,o,l)=>B(t,e+s,i+.035,n+o,.034,.024,.044,a).rotation.y=l),ai(t,e,i+.06,n,.032,Mi)}function xy(t){Ct(t,0,.842,.052,Kh),Ct(t,.052,.788,.022,"#179b9d"),Ct(t,.074,.653,.016,"#33c6c5"),qi(19,.8,(n,i,r,a)=>{Hs(t,n,.059,i,.143+.044*Math.sin(a*1.5)),a%3===1&&Tt(t,n,.063,i,.133)}),De(t,.615,0,-.597,1.176,2),Ec(t,-.61,0,-.554,1.021,3,.79),ir(t,-.556,.685,.169,Rn),ir(t,.51,.633,.149,an),Dc(t,.315,.267,.092,.131,ba),Dc(t,.483,.042,.092,.1,an),Dc(t,-.469,.259,.092,.133,"#ff5d94");let e=C(t,0,.091,-.152);for(let n=0;n<2;n++){let i=C(e,-.214+n*.342,0,-.062+n*.143,n===1?1.455:.857);B(i,0,.046,0,.084,.067,.139,n?an:"#a87652"),ai(i,0,.142,.095,.078,n?an:Zh),d(i,0,.126,.177,.069,.031,.061,hf);for(let r of[-1,1])B(i,.065*r,.161,.127,.012,.014,.013,Pr),B(i,.062*r,.06,-.024,.042,.051,.095,n?Wn:"#74574a")}Fe(e,"y",.265)}function by(t){mt(t,0,0,1.94,1.94,"#a76934",.04),Wr(8,.204,(e,n)=>{d(t,e,.073,0,.17,.091,1.748,"#d18832"),Wr(9,.187,(i,r)=>{if(n>4&&r>5)return;let a=n*9+r,s=.313+.06*Math.sin(35*a),o=[Mi,"#ffd052","#ffed74","#ffc436"][a%4];d(t,e,s*.5,i,.179,s,.142,"#eca632",Math.cos(a*4)*.092),d(t,e,s+.034,i,.164,.124,.131,o,0,.137,.128),a%3===1&&d(t,e+.04,s+.106,i,.069,.122,.054,o,0,.106,.082)})});for(let e of[-1,1]){let n=C(t,0,0,.911*e);Wr(6,.361,i=>d(n,i,.14,0,.067,.29,.067,_l));for(let i of[.091,.219])d(n,0,i,.018,1.914,.045,.039,Ro)}for(let[e,n,i]of[[.362,.519,.192],[.693,.529,.192],[.526,.513,.471]]){k(t,e,i,n,.161,.161,.418,"#f2b752",12,uf);for(let r of[-1,1])k(t,e,i,n+.127*r,.167,.167,.028,jh,12,uf);k(t,e,i,n,.111,.111,.421,"#dc8e3a",12,uf),k(t,e,i,n,.072,.072,.424,"#ffd369",12,uf)}}function _y(t){Ec(t,-.923,0,-.421,1.324,0,1.17),Ec(t,1.008,0,-.527,1.021,3,.96);for(let n of[-1,1])Tt(t,1.241*n,0,-.186,.174),ir(t,1.039*n,.243,.162,Mi),Jt(t,.75*n,0,.549,Rn);let e=C(t,0,0,.016,.203);mt(e,0,0,1.361,1.216,an),Wr(8,.169,(n,i)=>Wr(7,.172,(r,a)=>{(i%2||a%2)&&d(e,n,.021,r,.169,.007,.172,i%2&&a%2?Rn:"#ffb8a7")}));for(let n of[-1,1]){for(let i of[-.193,.193])W(e,.339*n,.021,i*1.6,.339*n,.322,-i,.041,_l);d(e,.339*n,.144,0,.041,.049,.76,_l),d(e,0,.196,.341*n,.986,.056,.141,Ro)}Wr(4,.1,n=>d(e,0,.346,n,1.045,.047,.093,Ro));for(let n of[-1,1])k(e,.283*n,.388,0,.098,.089,.025,an,12),ai(e,.296*n,.434,0,.054,n<0?Rn:Mi),k(e,.13*n,.426,.096*n,.032,.027,.103,Wm,9);k(e,0,.634,0,.018,.021,1.227,an,8),k(e,0,1.149,0,.057,.612,.215,Rn,12),qi(12,.601,(n,i,r,a)=>{W(e,0,1.259,0,n,1.041,i,.028,an);let s=C(e,0,1.034,0,r+pf/12);d(s,0,-.026,.586,.316,.088,.032,a%2?an:Rn)}),ai(e,0,1.299,0,.063,Mi)}function My(t){mt(t,0,0,1.88,1.88,Ua,.085),mt(t,0,0,1.717,1.717,"#218f9f",.092),mt(t,0,0,1.588,1.588,"#44c2c5",.095);for(let n of[-1,1])d(t,.898*n,.117,0,.115,.086,1.916,Wn),d(t,0,.117,.898*n,1.684,.086,.117,Wn);Wr(8,.121,n=>d(t,n-.371,.2,-.47,.11,.051,.743,Ro));for(let n of[-1,1])for(let i of[-.776,.078])k(t,i,.189,-.471+n*.315,.046,.051,.361,_l,9),k(t,i,.354,-.471+n*.315,.052,.052,.044,Wn,9);e1(t,-.368,-.487,0,.226);for(let n of[-1,0,1])Tt(t,.544+.175*n,.103,-.576,.179),Jt(t,.539+.175*n,.103,-.432,ba);Dc(t,-.54,.48,.103,.123,ba),Dc(t,-.324,.601,.103,.1,an),Dc(t,.636,.17,.103,.111,ba);let e=C(t,.127,.117,.254);qi(3,.29,(n,i,r,a)=>{let s=C(e,n,0,i,r+uf);B(s,0,0,0,.056,.028,.128,a?an:hf),ai(s,0,.009,.048,.044,Rn),ai(s,0,.003,-.034,.041,a===1?Pr:hf);for(let o of[-1,1])B(s,.022*o,0,-.129,.021,.018,.056,hf).rotation.y=-o*.536}),Fe(e,"y",.57)}var D5=[["oak","\u7FE0\u53F6\u6A61\u6811",1,1,Wh(0)],["pine","\u9752\u677E",1,1,Wh(1)],["cypress","\u610F\u5F0F\u4E1D\u67CF",1,1,Wh(2)],["cherry","\u6A31\u82B1\u6811",1,1,Wh(3)],["flowers","\u7F24\u7EB7\u82B1\u575B",1,1,oy],["hedge","\u73AB\u7470\u7EFF\u7BF1",1,1,ly],["lamp","\u82B1\u7BEE\u8DEF\u706F",1,1,fy],["bench","\u8857\u89D2\u957F\u6905",1,1,cy],["arch","\u8537\u8587\u82B1\u95E8",1,1,dy],["planter","\u68D5\u6988\u76C6\u666F",1,1,uy],["row","\u6797\u836B\u5C0F\u9053",2,1,sy],["fountain","\u661F\u613F\u55B7\u6CC9",2,2,iy],["park","\u8857\u5FC3\u516C\u56ED",3,2,ry],["garden","\u51E0\u4F55\u82B1\u56ED",2,2,ay],["playground","\u7AE5\u8DA3\u4E50\u56ED",2,2,hy],["gazebo","\u7FE1\u7FE0\u51C9\u4EAD",2,2,py],["statue","\u91D1\u6D77\u8C5A\u96D5\u50CF",2,2,my],["pond","\u7761\u83B2\u6C60",2,2,xy],["wheat","\u91D1\u8272\u9EA6\u7530",2,2,by],["picnic","\u91CE\u9910\u8349\u576A",3,2,_y],["piergarden","\u9526\u9CA4\u6C34\u69AD",2,2,My]].map(([t,e,n,i,r])=>({id:t,name:e,w:n,d:i,build:r,lamp:t==="lamp"})).concat(Xm,$m);var a1=[[0,1],[1,0],[0,-1],[-1,0]],Cc={road:"\u9053\u8DEF",home:"\u4F4F\u5B85",shop:"\u5546\u4E1A",civic:"\u516C\u5171",green:"\u7EFF\u5316",landmark:"\u5730\u6807",crossover:"\u8054\u52A8",bulldoze:"\u62C6\u9664"},Pc={road:Yx,home:[...Zx,...pm],shop:[...Sm,...mm],civic:[...n5,...xm],green:D5,landmark:[...i5,...gm],crossover:y5},Nn={};for(let[t,e]of Object.entries(Pc))for(let n of e)n.cat=t,Nn[n.id]=n;var Jr=(t,e)=>`${t},${e}`,vs=(t,e=0)=>e%2?[t.d,t.w]:[t.w,t.d],s1=(t,e)=>{let[n,i]=vs(Nn[t.id],t.r);for(let r=0;r<n;r++)for(let a=0;a<i;a++)e(t.x+r,t.z+a)};function E5(t,e){return Number.isSafeInteger(t)&&Number.isSafeInteger(e)&&Math.abs(t)<=24&&e>=-25&&e<=13}function gl(t,e,n=null){if(!t||!Object.hasOwn(Nn,t.id)||!E5(t.x,t.z))return"\u8D85\u51FA\u5C0F\u9547\u8FB9\u754C";let i=Nn[t.id].cat==="road",r="";return s1(t,(a,s)=>{if(!E5(a,s)){r="\u8D85\u51FA\u5C0F\u9547\u8FB9\u754C";return}if(!i&&rc(a,s)){r="\u8BF7\u5728\u9646\u5730\u4E0A\u5EFA\u9020";return}let o=e.get(Jr(a,s));o&&o!==n&&(!i||Nn[o.id].cat!=="road")&&(r="\u8FD9\u91CC\u5DF2\u6709\u5EFA\u7B51")}),r}function P5(t){let e=new Map;for(let n of t)s1(n,(i,r)=>e.set(Jr(i,r),n));return e}function qm(){return{list:[],name:"\u6674\u6E7E\u5C0F\u9547",hour:9,minute:0,light:"auto",sound:!0}}var Ml=new Map,t1=[],Jd=Ml;function n1(t){t?.removeFromParent()}function Zm(t,e,n){let i=new Set(t);for(let[r,a]of Ml)(!i.has(r)||n===r)&&(n1(a),Ml.delete(r));for(let r of t1)n1(r.root);t1.length=0;for(let r of t){if(n===r)continue;let a=Nn[r.id],s=0;if(a.cat==="road")for(let l=0;l<4;l++){let f=e.get(Jr(r.x+a1[l][0],r.z+a1[l][1]));f&&f!==n&&Nn[f.id].cat==="road"&&(s|=1<<l)}a.cat==="road"&&rc(r.x,r.z)&&(s|=16);let o=Ml.get(r);if(!o||o.userData.mask!==s){n1(o),o=ph(a,s);let[l,f]=vs(a,r.r);o.position.set(r.x+(l-1)*.5,0,r.z+(f-1)*.5),o.rotation.y=r.r*To,o.userData={mask:s,p:r},Ml.set(r,o),sa.add(o),o.userData.dyn=o.children.splice(0);for(let u of o.userData.dyn)u.parent=null}for(let l of o.userData.dyn){let f=new vi;f.position.copy(o.position),f.rotation.copy(o.rotation),f.add(l);let u=[];f.traverse(h=>{h.userData.spin&&u.push(h)}),t1.push({root:f,parts:u}),oa.add(f)}}yx(Ml),Ty(t,e,n),gy(t,e,n),xh(!0)}var i1=[],mf=2;function jm(t){!Number.isInteger(t)||t<0||t>3||(mf=t,Os.sync(i1,mf),xh())}function gy(t,e,n){i1=[];for(let i of t){if(i===n||Nn[i.id].cat!=="road")continue;let r=Nn[i.id].drive?.81:1.18;for(let[s,o]of a1){let l=e.get(Jr(i.x+s,i.z+o));if(!l||l===n)continue;let f=Nn[l.id].cat;(f==="shop"||f==="landmark"||f==="crossover")&&(r+=.46),(f==="civic"||f==="green")&&(r+=.13)}let a={street:.053,lane:.04,deck:.04,avenue:.05,brickwalk:.043,mosaic:.042,starlane:.04}[i.id];i1.push({x:i.x,z:i.z,id:i.id,drive:Nn[i.id].drive,bridge:rc(i.x,i.z),height:a,weight:r})}Os.sync(i1,mf)}function yy(t,e){let n=new vi,i="#253756",r="#fff2ce",a=e%4===1;d(n,0,.104,0,.217,.108,.407,t),d(n,0,.105,.206,.093,.037,.012,i),d(n,0,.103,.213,.052,.016,.007,"#f2e6bc"),d(n,0,.092,-.21,.058,.026,.008,"#f5dd9a"),d(n,0,.055,.21,.219,.018,.016,"#43526a"),d(n,0,.055,-.21,.219,.018,.016,"#43526a"),d(n,0,.065,0,.208,.044,.414,r),d(n,0,.178,a?.105:-.026,.188,.087,a?.106:.227,i),d(n,0,.231,a?.105:-.026,.194,.036,a?.125:.234,t);for(let l of[-1,1]){a||d(n,l*.092,.172,-.03,.012,.097,.016,t),d(n,l*.092,.183,a?.154:.082,.017,.092,.017,t),d(n,l*.092,.183,a?.058:-.134,.017,.092,.017,t),d(n,l*.111,.165,a?.13:.075,.032,.022,.025,t),d(n,l*.071,.122,.204,.065,.045,.014,"#644937"),d(n,l*.071,.122,.211,.052,.031,.014,"#fff193"),d(n,l*.07,.105,-.207,.044,.032,.015,"#f54a39");for(let f of[-1,1])k(n,l*.099,.064,.128*f,.05,.05,.054,i,10,0,To),k(n,l*.129,.064,.128*f,.022,.022,.01,r,8,0,To)}a&&(d(n,0,.202,-.078,.228,.177,.26,r),d(n,0,.205,-.078,.233,.053,.264,t),d(n,0,.206,-.211,.008,.156,.005,"#b19c82"));let s=ef(n),o=new Tn(vy,Sy);return o.position.y=.016,s.add(o),s}var vy=new zi(.384,.61).rotateX(-Math.PI/2),Sy=new oi({transparent:!0,depthWrite:!1,vertexShader:`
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
 }`}),Qm=[],r1=[];function Ty(t,e,n){for(let o of r1)n1(o.m);r1=[];let i=t.filter(o=>o!==n&&Nn[o.id].drive);function r(o){return a1.map(([l,f])=>e.get(Jr(o.x+l,o.z+f))).filter(l=>l&&l!==n&&Nn[l.id].drive)}let a=i.filter(o=>r(o).length>1),s=Math.min(19,Math.ceil(a.length/7));for(let o=0;o<s;o++){let l=a[Math.floor((o+.62)*a.length/s)];Qm[o]||(Qm[o]=yy(["#ff604c","#ffb900","#5ecbeb","#e64e3d","#fff2b7","#43b59e","#fb9e24","#c65269","#3e94ef"][o%9],o));let f=Qm[o];jl.add(f);let u=r(l)[o%2];r1.push({m:f,p:l,next:u,f:o*.28%1,speed:.55+o%5*.08,connections:r})}}function C5(t){return Ml.get(t.p)?.userData.mask&16||Ml.get(t.next)?.userData.mask&16?.128:.156}function R5(t,e){Os.update(e);for(let{parts:n}of t1)for(let i of n)qx(i,t);for(let n of r1){let i=n.next.x-n.p.x,r=n.next.z-n.p.z,a=C5(n),s=Os.count&&Os.crossing(n.p.x+n.f*i-a*r,n.p.z+n.f*r+a*i,i,r);if(n.f+=s?0:e*n.speed,n.f>1){n.f-=1;let u=n.connections(n.next).filter(p=>p!==n.p),h=n.p;n.p=n.next,n.next=u[Math.floor(hs()*u.length)]||h}let o=n.next.x-n.p.x,l=n.next.z-n.p.z,f=C5(n);n.m.position.set(n.p.x+n.f*o-f*l,.028,n.p.z+n.f*l+f*o),n.m.rotation.y=Math.atan2(o,l)}}var yl=(t,e,n)=>Math.min(n,Math.max(e,t)),L5=`<svg viewBox="0 0 64 64" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">
 <defs><linearGradient id="cape" x2="0" y2="1"><stop stop-color="#ff8a50"/><stop offset=".53" stop-color="#fa3b35"/><stop offset="1" stop-color="#ac173e"/></linearGradient></defs>
 <path fill="#fff7de" d="M2 42q-1-7 8-7 5-10 12-2l7 10zm37-8q3-9 9-7 7-13 12 0l4 7z"/>
 <path d="M3 53l16-8M17 60l14-10M6 28l11-5" stroke="#fff" stroke-width="3"/>
 <path d="M44 7q-17 2-24 18L4 48q10-6 19 1t18 2q-1-14 12-31z" fill="url(#cape)" stroke="#802137" stroke-width="2.5"/>
 <path d="M15 43l21-27-13 29M30 49l14-28q-11 15-10 29" fill="#aa1639"/>
 <path d="M48 3l3 10 10 4-10 3-4 11-4-11-10-4 10-3z" fill="#ffda41" stroke="#975016" stroke-width="2"/>
 <path d="M48 10l-2 5-5 1" stroke="#fff" stroke-width="2" fill="none"/>
</svg>`;function I5(t,e){let n=new Map,i=new va;for(let[m,_]of Jd){let M=Nn[m.id];if(M.cat==="road")continue;let[b,x]=vs(M,m.r),v=_.geometry.boundingBox.max.y;for(let E of _.userData.dyn)v=Math.max(v,i.setFromObject(E).max.y);for(let E=0;E<b;E++)for(let A=0;A<x;A++)n.set((m.x+E)*100+m.z+A,v)}function r(){let m=1.25;for(let _=Math.ceil(t.x-3);_<=t.x+3;_++)for(let M=Math.ceil(t.z-3);M<=t.z+3;M++){let b=n.get(_*100+M);if(!b)continue;let x=Math.max(0,Math.abs(_-t.x)-.65,Math.abs(M-t.z)-.65);m=Math.max(m,b+.68-x*2.8)}return m}let a=yl(e.span*.54,5,18),s=a*.98;Object.assign(t,{x:yl(e.x+s*Math.sin(e.angle),-29,29),z:yl(e.z+s*Math.cos(e.angle),-30,21),yaw:e.angle,pitch:-.79,fov:69}),t.y=Math.max(a,r());let o=0,l=0,f=null;function u(m){m>0&&(a=Math.max(t.y,a)),a=yl(a+m,1.25,32)}function h(){o=l=0,f=null}function p(m,_){let M=+_("w")-_("s"),b=+_("d")-_("a"),x=+_("left")-_("right"),v=+_("rise")-_("sink"),E=(3.4+t.y*.39)*(_("shift")?2.3:1),A=Math.min(m,.1);u(v*A*E),t.yaw+=x*A*1.83;let F=0,R=0;if(b||M){f=null;let T=Math.sin(t.yaw),c=Math.cos(t.yaw),g=E/Math.hypot(b,M);F=(b*c-M*T)*g,R=(-M*c-b*T)*g}else if(f){let T=f.x-t.x,c=f.z-t.z,g=Math.hypot(T,c);if(g<.08)return h(),!0;{let S=Math.min(3,E/g);F=T*S,R=c*S}}let U=1-Math.exp(-A*11);if(o+=(F-o)*U,l+=(R-l)*U,!f&&!x&&!v&&!F&&!R&&Math.abs(o)+Math.abs(l)<.005&&Math.abs(t.y-Math.max(a,r()))<.005)return!1;t.x=yl(t.x+o*A,-29,29),t.z=yl(t.z+l*A,-30,21);let V=r();return t.y=Math.max(V,t.y+(Math.max(V,a)-t.y)*U),!0}return{tick:p,lift:u,stop:h,get target(){return f},go(m,_){f={x:yl(m,-29,29),z:yl(_,-30,21)}}}}/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Km=[["path",{d:"M12 5v16"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var e2=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var t2=[["path",{d:"M20 6 9 17l-5-5"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var n2=[["path",{d:"m15 18-6-6 6-6"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var i2=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Qd=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var qd=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var r2=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6h4"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var a2=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var s2=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var o2=[["path",{d:"m15 15 6 6"}],["path",{d:"m15 9 6-6"}],["path",{d:"M21 16v5h-5"}],["path",{d:"M21 8V3h-5"}],["path",{d:"M3 16v5h5"}],["path",{d:"m3 21 6-6"}],["path",{d:"M3 8V3h5"}],["path",{d:"M9 9 3 3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var l2=[["path",{d:"M12 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 12 18z"}],["path",{d:"M2 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 2 18z"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var o1=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var f2=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var c2=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var d2=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var u2=[["path",{d:"M12 2v20"}],["path",{d:"m15 19-3 3-3-3"}],["path",{d:"m19 9 3 3-3 3"}],["path",{d:"M2 12h20"}],["path",{d:"m5 9-3 3 3 3"}],["path",{d:"m9 5 3-3 3 3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var h2=[["path",{d:"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var p2=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var m2=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var x2=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var b2=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var _2=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5 5.5 5.5 0 0 0 9.5 20H13"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var M2=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var g2=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Zd=[["path",{d:"M21 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6"}],["path",{d:"m21 3-9 9"}],["path",{d:"M15 3h6v6"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var y2=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var v2=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var S2=[["path",{d:"M12 3v6"}],["path",{d:"M16 17a4 4 0 0 0-8 0"}],["path",{d:"m19.07 9.93-1.41 1.41"}],["path",{d:"M2 17h2"}],["path",{d:"M20 17h2"}],["path",{d:"M22 21H2"}],["path",{d:"m4.93 9.93 1.41 1.41"}],["path",{d:"m9 6 3-3 3 3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var l1=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var T2=[["path",{d:"m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7z"}],["path",{d:"M12 22v-3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var A2=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var w2=[["path",{d:"M12 3v12"}],["path",{d:"m17 8-5-5-5 5"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var D2=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var E2=[["path",{d:"M16 9a5 5 0 0 1 .95 2.293"}],["path",{d:"M19.364 5.636a9 9 0 0 1 1.889 9.96"}],["path",{d:"m2 2 20 20"}],["path",{d:"m7 7-.587.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298V11"}],["path",{d:"M9.828 4.172A.686.686 0 0 1 11 4.657v.686"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var C2=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ay=0,k5={cream:["fffdea","ffedaf","edb16c"],ivory:["ffffff","fff9dc","f4cd9d"],side:["be7c49","eaa158","ffc271"],wood:["ffa646","b15b2e","824632"],brick:["ff9e67","f95036","ca382b"],tile:["ffb45b","ff5937","dc312b"],mint:["c2fff2","65d3b8","18a397"],glass:["27739c","55c7e3","9ff6ee"],ruby:["ffadc4","ff5071","cb2850"],blush:["ff9c85","ff6373","db3948"],brass:["fff997","ffc02c","f48113"],gold:["ffe95e","ffb81c","f77f16"],rubber:["686b7e","49495c","29283c"],steel:["e7f0ea","9fb0be","67748c"],shade:["74617b","524462","3b3054"],tar:["b7c3ce","8e97a7","687286"],sea:["8df1ff","409ee9","2356ab"],lake:["8df2e9","21bacb","2678b5"],violet:["b4affe","8071eb","5341aa"],twilight:["9dbeff","5169e3","443299"],lawn:["d5f871","9bdb40","72b936"],leaf:["@effb62","8ad734","3fa32f","218353"],deep:["@a9ed49","42c859","1d9355","197264"],sun:["@fff98a","ffd12b","fa8713"],pearl:["@fffde6","ffcbbc","ed6177"],dome:["@a4faff","3eb8f2","296dcc","3a4d9b"],cone:["@ece6ff","aeb2ff","7670e6","5138af"]},U5=t=>t?Object.hasOwn(k5,t)?"url(#@"+t+")":"#"+t:"none",R2=(t,e,n=1.6)=>' fill="'+U5(t)+'"'+(e?' stroke="'+U5(e)+'" stroke-width="'+n+'"':""),Oe=(t,...e)=>'<path d="'+t+'"'+R2(...e)+"/>",dr=(t,e,n,i,...r)=>'<ellipse cx="'+t+'" cy="'+e+'" rx="'+n+'" ry="'+i+'"'+R2(...r)+"/>",gi=(t,e,n,i,r,...a)=>'<rect x="'+t+'" y="'+e+'" width="'+n+'" height="'+i+'" rx="'+r+'"'+R2(...a)+"/>",Rr=(t,e)=>'<g transform="'+t+'">'+e+"</g>",kt=(t,e="fffbe5",n=1.6)=>Oe(t,null,e,n),P2=(t,e)=>Array.from({length:t},(n,i)=>e(i)).join(""),ts="8a502e",jd="437833",Kd="fffef1",Rc='<ellipse cx="40" cy="66" rx="33" ry="8" fill="#71370f" opacity=".18"/>',L2=Rc+Oe("M5 57L31 49 75 55V61Q75 64 71 66L50 74Q46 76 40 75L8 67Q4 66 4 63Z","629331",jd)+Oe("M4 59Q4 57 10 55L32 48 71 53Q79 55 72 60L50 70Q46 72 40 71L8 64Q3 63 4 59Z","lawn",jd,1.2)+kt("M7 60Q8 62 15 63L36 68","e6ff90"),xr=(t,e,n=1)=>Rr("translate("+t+" "+e+") scale("+n+")",Oe("M-8 3Q-12-2-7-5Q-5-11 1-8Q5-8 6-4Q12-1 8 4Q6 7-2 6Q-7 6-8 3Z","leaf",jd,1.3)+kt("M-5-4Q-4-7-1-6","eaff87",2)+dr(3,-3,1.2,1,"ecff83")),js=(t,e,n=1)=>Rr("translate("+t+" "+e+") scale("+n+")",Oe("M-4 0Q-6-3-2-3Q0-7 2-3Q6-3 4 0Q5 4 1 3Q-2 6-3 2Q-6 2-4 0Z","ruby","c64152",.9)+dr(0,0,1.8,1.8,"fff37e"));function wy(){return Rc+Oe("M4 58Q9 40 29 38L17 28Q12 9 40 9L70 24Q80 30 73 44Z","lawn",jd)+xr(64,27,1.18)+xr(55,28,.79)+xr(15,48,1.25)+xr(24,46,.84)+Oe("M4 57L23 50Q39 46 33 43C20 38-8 26 41 7L67 13V18C56 22 46 25 47 28C77 37 98 57 44 77L4 63Z","556077","484459",1.9)+Oe("M4 57C10 53 48 47 33 41C16 34-7 23 41 7L67 13C33 25 48 25 60 31C82 42 83 56 44 72Z","tar","464661",1.7)+kt("M9 56C43 48 48 44 31 38C5 27 13 20 45 9M60 14C29 25 49 28 60 34C81 46 70 56 39 69","fff9e8",2)+'<path d="M22 63L34 60M40 58L49 54M54 50Q58 46 54 42M48 39L39 35M33 33Q28 31 26 28M27 23Q30 20 33 19M40 16L48 13" fill="none" stroke="#ffdc53" stroke-width="3.4" stroke-linecap="butt"/>'+kt("M7 59L43 72","c8d2d8",1.4)+js(16,45,.67)+js(70,27,.54)}function Dy(){return L2+Oe("M49 22L70 28 70 56 48 66 12 58 12 33 28 17Z","side",ts)+Oe("M11 35L28 15 49 36V65L11 58Z","cream",ts)+Oe("M50 36L69 31V39L50 47Z","c27a41")+Oe("M12 38L28 18 48 41V46L28 25 12 43Z","efb565")+Oe("M29 10L49 6Q52 5 54 8L75 30 50 41Z","tile","952a29",2)+kt("M35 16L55 11M41 23L61 18M47 31L68 25","dc4233",1.7)+kt("M37 14L50 11M45 22L55 19M51 29L61 26","ffad66",1.6)+Oe("M52 22V8L59 7 64 9V23L60 26Z","brick","a13b28")+Oe("M60 10L64 9V23L60 25Z","b73424")+gi(50,6,16,6,2,"cream",ts,1.4)+Oe("M5 35L24 11Q28 6 33 12L55 37 75 29V34L54 44 28 18 8 41Z","b63328","923128",1.8)+Oe("M4 35L24 10Q28 6 33 11L55 36Q57 39 51 41L28 16 8 40Q3 40 4 35Z","brick","a72e29",1.7)+kt("M7 34L26 12Q28 10 30 12L41 24","ffd084",2.2)+kt("M56 37L72 31","ff9064",2)+dr(28,32,5,5.7,"wood",ts,1.1)+dr(28,32,3.5,4,"glass")+kt("M25 32L31 32M28 29V35","fff7db",1.1)+Rr("matrix(1 .18 0 1 0 0)",gi(15,38,14,12,1.6,"glass","b36331",1.7)+kt("M22 39V48M16 44H28","fffcec",1.4)+gi(14,49,16,2.8,.8,"wood",ts,1)+Oe("M32 56V41C32 31 46 31 46 41V56Z","wood",ts)+Oe("M35 44V41C35 35 43 35 43 41V44Z","glass","ffda77",1.1)+dr(43,49,1.4,1.4,"sun")+gi(30,55,17,3,1,"ivory","a47353",1.2))+Rr("matrix(1 -.45 0 1 0 0)",gi(54,69,11,13,1,"glass",ts)+kt("M59.5 70V81M55 75H64",Kd,1.4))+xr(12,59,.98)+xr(22,62,.72)+xr(65,59,1.05)+xr(57,63,.72)+js(10,57,.83)+js(21,61,.67)+js(66,57,.68)}function Ey(){let t="166a6a";return L2+Oe("M11 23L29 16 70 21V58L52 66 11 59Z","mint",t,2)+Oe("M51 30L70 25V58L51 66Z","1b9d93",t)+Oe("M12 29L51 32V65L12 59Z","mint",t)+Oe("M12 35L51 39L68 33V41L51 49 12 43Z","267f80")+Rr("matrix(1 .15 0 1 0 0)",gi(15,38,18,15,1.5,"glass","fff2bf",2.1)+kt("M17 50L25 39M24 51L31 41","adf9ff",1.7)+kt("M24 39V52","fff6cb",1.7)+gi(14,53,21,3,1,"brass",ts,1)+gi(37,36,11,20,1.5,"glass","fff2bf",2.1)+kt("M39 49L46 39","adf9ff",1.8)+dr(45,48,1,1,"fff485"))+Rr("matrix(1 -.41 0 1 0 0)",gi(55,68,11,11,1,"glass","ffe4a5",1.7)+kt("M60 69V78","fff6cb",1.2))+Oe("M8 17L27 10 71 15 71 23 50 31 9 27Z","mint",t,2)+Oe("M10 17L28 10 71 15 52 22Z","a4fae0",t,1.5)+Oe("M50 22L71 15V24L50 35Z","339799",t)+Rr("rotate(6 32 18)",gi(18,6,31,22,7,"wood","934326",1.8)+gi(20,8,27,18,5,"cream","ffd474",1.2)+Oe("M23 18C23 10 43 8 43 17Q44 21 40 21H26Q23 21 23 18Z","gold","b45523",1.2)+kt("M28 14L30 17M33 13L35 16M38 13L40 16","fff9d1",1.7))+Oe("M50 26L71 20 76 31V36L55 45 43 41Z","ruby","9c3740",1.8)+Oe("M57 25L63 23 69 34V38L63 41V36Z","ffdfb2")+kt("M56 40L75 32","bf3043",1.3)+Rr("matrix(1 .125 0 1 0 0)",Oe("M4 33L10 20H51L58 33V37Q54 43 49 38Q45 43 40 38Q36 43 31 38Q27 43 22 38Q17 43 13 38Q9 43 4 37Z","blush","9a3b43",1.7)+P2(3,e=>Oe("M"+(13+9*e*2)+" 33L"+(16.83+e*13.67)+" 20.8h6.84L"+(22+e*18)+" 33V37Q"+(17.5+18*e)+" 42 "+(13+18*e)+" 37Z","ivory"))+kt("M6 33H56","ffdab6",1.5)+kt("M11 22H50","ffe4c0",1.3))+xr(11,59,.79)+xr(66,58,.8)+js(11,58,.64)}function Cy(){let t="355483",e="925d40",n=gi(-3.5,0,7,21,.5,"cream",e,1)+kt("M-1 2V17",Kd,1.6)+gi(-4.5,-2,9,4,1.3,"ivory",e,1)+gi(-4.5,17,9,4,1,"ivory",e,1);return Rc+Oe("M9 59L55 51 75 57V65L50 76 5 68V62Z","steel",t)+Oe("M5 62L31 54 75 56 49 70Z","ivory",e,1.3)+kt("M8 65L49 73 72 63","fdfbf5",1.6)+Oe("M12 32L43 27 70 36V57L49 67 12 61Z","side",e,1.7)+Rr("matrix(1 -.43 0 1 0 0)",P2(2,i=>Oe("M"+(53+i*9)+" 81V70a3 3 0 0 1 6 0V81Z","sea","ffe6a4",1.7)))+Oe("M8 30L28 24 72 28V38L48 48 8 41Z","cream",e)+Oe("M33 16V9H44V16Z","glass",t)+dr(38.5,8,6,3.3,"brass",ts,1.5)+dr(38.5,4.8,1.9,2.5,"sun",ts,1)+Oe("M17 29C19 3 58 6 60 30L47 36Z","dome",t,1.8)+kt("M25 30Q25 16 37 12M46 31Q46 15 40 12M55 30Q53 18 44 14","2669b4",1.5)+kt("M23 22L26 18M32 19L35 16","cbfaff",2.1)+Oe("M12 28L50 32 71 26V32L50 39 12 35Z","brass",e,1.4)+Rr("matrix(1 .16 0 1 0 0)",gi(11,36,34,23,1,"wood",e)+Oe("M25 58V47a4.1 4.1 0 0 1 8.2 0V58Z","sea",e,1)+P2(4,i=>Rr("translate("+(10+12*i)+" 38)",n))+gi(5,57,46,4,1,"ivory",e,1.4)+gi(4,61,48,3,1,"cream",e,1.3)+Oe("M4 34L27 19Q28 18 30 19L53 34V38H4Z","ivory",e,1.8)+Oe("M11 34L28 23 46 34Z","sea",t,1.3)+dr(28,30,3,3,"sun","fff4b7",1)+kt("M7 36H50","fffdf3",1.7))}function Py(){let t="773f2a";return Rc+dr(39,65,33.7,9.8,"lawn",jd)+kt("M10 66Q13 69 20 70","ebff81",2)+xr(23,59,1.3)+Oe("M50 66Q56 56 50 45L66 43Q58 52 62 65L57 64Z","wood",t)+Oe("M44 45C32 32 44 18 54 18C65 11 76 25 74 32C82 46 65 53 59 50C56 53 47 52 44 45Z","deep","20715a",1.7)+kt("M59 22Q66 21 68 29","b9f874",2.8)+xr(65,60,1)+Oe("M18 67Q24 64 24 46L13 32 26 38 31 22 36 40 49 34 35 51Q34 58 39 66L31 65 27 69 26 65Z","wood",t,2)+kt("M27 56L26 62","ffb665",2.3)+Oe("M8 40C-2 36 2 21 9 19Q12 9 21 10C25 1 42 1 46 10Q57 11 57 24C67 31 58 48 49 46C41 55 29 52 25 48Q11 51 8 40Z","leaf","337336",2)+Oe("M7 34Q8 27 15 27Q17 18 28 20Q35 14 41 21Q48 20 49 28Q56 28 56 36Q53 32 48 34Q45 43 37 39Q32 45 23 41Q16 43 13 37Z","leaf")+kt("M16 16Q18 13 24 13Q27 7 34 8M10 26L12 23","eefe87",3.2)+kt("M23 27Q25 24 29 25M43 13L46 16","d6f970",2.5)+dr(37,31,2.2,1.7,"eafb82")+xr(11,60,.92)+xr(45,62,.86)+xr(55,65,.72)+js(10,58,1.15)+js(18,64,.83)+js(47,62,1.18)+js(57,66,.88)+kt("M35 71L33 68M38 71L40 67","438d3b",1.8)}function Ry(){let t="80513b",e="50397e",n=(i,r,a)=>Rr("translate("+i+" "+r+") scale("+a+")",gi(-8,17,16,28,3,"cream",t)+Oe("M-7 22H7V40L4 42V27L-7 25Z","dda16b")+Oe("M-4 34V29a2.5 2.5 0 0 1 5 0V34Z","sea",e,1.3)+Oe("M-11 20Q-5 14 0 0Q5 14 11 20V23Q0 26-11 23Z","cone",e,1.8)+Oe("M1 6Q5 15 10 20Q6 21 4 20Z","5242ae")+kt("M-9 21Q-4 22 3 21","c6b7ff",1.9)+kt("M-1 9L-5 17","fffaff",1.7)+dr(0,1,2.2,2.2,"sun","a86234",1));return L2+Oe("M14 44L25 31 57 33 69 53 52 68 15 60Z","side",t)+n(60,14,.75)+n(21,16,.78)+kt("M38 16V4",ts,2)+Oe("M38 4Q46 2 52 8L47 9 49 14Q43 10 38 12Z","blush","a82c46",1.5)+n(38,13,1.31)+n(14,20,.96)+n(65,22,.97)+Oe("M14 48L20 49V53L27 54V50L34 51V55L41 56V52L48 53V57L55 58V54L62 55V65L49 72 14 65Z","cream",t,1.5)+Oe("M22 53L39 42 53 56V69L22 65Z","ivory",t)+Oe("M18 52L35 40Q38 38 41 41L55 54 52 58 38 45 21 56Z","twilight",e,1.5)+Oe("M29 67V59Q29 54 37 51Q45 56 45 60V69Z","wood",t,1.6)+kt("M34 66V59M39 67V59","ffb247",1.7)+kt("M31 62L43 64","ffc953",1.7)+dr(38,44,2.8,2.8,"sun",ts,.9)+xr(13,63,.8)+xr(61,65,.9)}function Ly(){let t="8c471e",e="484056",n=(i,r,a)=>Rr("translate("+i+" "+r+") scale("+a+")",dr(0,0,6,6,"steel","333047",1.2)+dr(0,0,3.1,3.1,"gold",t,1.1)+dr(-.8,-1,1,1,Kd));return Rc+gi(29,40,39,19,8,"rubber",e)+gi(6,29,15,14,3,"gold",t)+gi(8,21,4,13,1,"steel",e)+Oe("M13 41L16 13 39 16 46 36 46 46Z","gold",t,2)+Oe("M17 33L19 16 33 18 34 35Z","glass",e,1.7)+kt("M20 29L27 18M26 30L31 22","a7f4fa",2)+Oe("M38 18L51 15 57 34 42 39Z","glass",e,2)+kt("M43 28L49 19M47 30L52 23","9df3f9",2)+Oe("M11 10L28 6 50 9Q53 9 54 15L39 20 11 16Z","gold",t,1.9)+Oe("M13 10L27 7 50 10 38 14Z","ffea7d")+kt("M14 14L37 17","ffeb7f",2)+Oe("M38 15L51 11 53 15 39 19Z","f38a17")+Oe("M10 36L37 40 56 32 65 35 65 48 38 57 7 50 7 39Z","gold",t,2)+Oe("M40 43L64 35V49L40 55Z","d96b17",t,1)+gi(54,22,4,13,1,"steel",e,1.6)+gi(52,20,8,4,1,"rubber",e,1.2)+Rr("matrix(1 .16 0 1 0 0)",gi(4,42,42,19,9.4,"rubber",e,1.7)+n(14,51.5,1.06)+n(25,51.5,.64)+n(36,51.5,1.06)+kt("M12 44H38","a5aebb",1.5)+gi(3,38,38,4,1.8,"brass",t,1.4))+Oe("M29 39H41L48 48 46 51 37 45 27 44Z","gold",t,1.6)+dr(31,42,1.7,1.7,"ivory",t,.9)+Oe("M45 49L69 40 72 42Q71 53 77 60L76 65 52 75 44 68Q40 56 43 50Z","gold",t,1.8)+Oe("M47 52L71 43Q70 54 76 61L53 70Q47 65 47 52Z","brass",t,1.3)+kt("M50 54L68 47","fff58d",2.1)+Oe("M52 69L77 59 78 64 53 75Z","steel",e,1.4)+kt("M56 69L75 61",Kd,1.3)}function Iy(){let t=(e,n,i)=>Rr("translate("+e+" "+n+") scale("+i+")",Oe("M0 -9L2 -2 8 0 2 2 0 9 -2 2 -8 0 -2 -2Z","sun","995220",1.4));return Rc+dr(39,41,28,28,"cone","4a378a",2.4)+kt("M17 34Q20 21 34 18","fffefa",3)+Oe("M13 40C-17 80 81 42 70 24L65 23 61 18Q76 15 76 26C77 50 -13 86 6 47Z","gold","9a481f",1.8)+kt("M11 58Q29 61 58 41","fffbd3",2)+Rr("translate(40 36) rotate(12)",Oe("M0 -22L6 -8 22 -7 11 4 14 19 0 12 -14 19 -11 4 -22 -7 -6 -8Z","sun","9f501f",2)+kt("M-15 -5L-4 -6 0 -16",Kd,2.6))+t(15,15,.95)+t(60,9,.67)+t(66,59,1)}var Uy={road:wy,home:Dy,shop:Ey,civic:Cy,green:Py,landmark:Ry,crossover:Iy,bulldoze:Ly};function I2(t){let e=Uy[t](),n="town-paint-"+ ++Ay+"-";return'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width="100%" height="100%" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round"><defs>'+Object.entries(k5).map(([r,a])=>{if(!e.includes("#@"+r+")"))return"";let s=a[0].startsWith("@"),o=s?"radialGradient":"linearGradient",l=s?'cx="34%" cy="22%" r="80%"':'x1="36%" y1="0%" x2="53%" y2="100%"',f=a.map((u,h)=>'<stop offset="'+h/(a.length-1)+'" stop-color="#'+u.replace("@","")+'"/>').join("");return"<"+o+' id="'+n+r+'" '+l+">"+f+"</"+o+">"}).join("")+"</defs>"+e.replaceAll("#@","#"+n)+"</svg>"}var $e=t=>document.querySelector(t),ky={Settings:g2,Camera:e2,Move:u2,RotateCw:M2,House:o1,Undo2:A2,Redo2:_2,X:C2,ChevronRight:i2,ChevronLeft:n2,Check:t2,Plus:b2,Copy:a2,Download:s2,Upload:w2,Volume2:D2,VolumeOff:E2,Pause:p2,Play:x2,FastForward:l2,Pencil:m2,Trash2:l1,MapPin:c2,HelpCircle:qd,BookOpen:Km,Sunrise:S2,Sun:v2,Moon:d2,Clock3:r2,Expand:o2,SquareArrowOutUpRight:Zd,Navigation:h2,TreePine:T2,CircleAlert:Qd,Lightbulb:f2,Star:y2},on=(t,e=22,n=2.7)=>'<svg width="'+e+'" height="'+e+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+n+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ky[t].map(([i,r])=>"<"+i+" "+Object.entries(r).map(([a,s])=>a+'="'+s+'"').join(" ")+"/>").join("")+"</svg>",f1=t=>Math.floor(t).toLocaleString("en-US"),mn=(t,e,n,i="round")=>`<button class="${i}" data-act="${t}" title="${n}" aria-label="${n}">${e}</button>`,c1=mn("close",on("X",21,3.4),"\u5173\u95ED","close"),F5=(t,e="")=>'<svg class="'+e+'" width="100%" height="100%" viewBox="0 0 64 64" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+t+"</svg>",Fy=F5('<path d="M8 24H19L25 14H40L46 24H56" fill="#526481" stroke="#2d415e" stroke-width="3"/><rect x="11" y="17" width="9" height="6" rx="2" fill="#f66a4b"/><rect x="5" y="22" width="54" height="33" rx="7" fill="#5cbbe6" stroke="#345372" stroke-width="3"/><path d="M8 32H56V41H8" stroke="#fff" stroke-width="8"/><circle cx="32" cy="38" r="15" stroke="#fff9e9" stroke-width="3" fill="#313f63"/><circle cx="32" cy="38" r="9" fill="url(#ocean)"/><circle cx="29" cy="34" r="3" fill="#fff"/><path d="M49 27H53" stroke="#fff" stroke-width="3"/>'),By=F5('<path d="M26 5H38L40 13L46 16L54 13L60 24L53 30V36L59 42L53 52L45 49L39 52L38 59H25L24 51L18 48L10 51L4 40L11 34V28L5 22L11 12L19 15L25 12Z" fill="url(#silver)" stroke="#5b6071" stroke-width="3"/><circle cx="32" cy="32" r="11" fill="#657286" stroke="white" stroke-width="2"/><circle cx="32" cy="32" r="7.5" fill="#fff6dc"/>');function B5(){$e("#ui").innerHTML=`
 <svg style="position:absolute" width="0" height="0"><defs>
 ${[["gold","#fff594","#ffcb20","#ff9a08"],["ocean","#97efff","#39bafa","#218bea"],["rose","#ffb7a6","#ff6676","#f44261"],["silver","#f0f7fe","#a5b7cc","#8094ac"]].map(([t,e,n,i])=>`<linearGradient id="${t}" x1="30%" x2="56%" y2="0%" gradientUnits="objectBoundingBox" y1="9%"><stop stop-color="${e}"/><stop offset=".54" stop-color="${n}"/><stop offset="1" stop-color="${i}"/></linearGradient>`.replace('y2="0%"','y2="95%"')).join("")}
 </defs></svg>
 <div id="hud">
 <aside class="sidebar" aria-label="\u5C0F\u9547\u5DE5\u5177">
  <button class="fold cream" data-act="sidebar" aria-controls="townTools" aria-expanded="true" aria-label="\u6536\u8D77\u4FA7\u8FB9\u680F" title="\u6536\u8D77\u4FA7\u8FB9\u680F">${on("ChevronLeft",20,3.5)}</button>
  <div class="cream" id="townTools">
   ${mn("town",`<span class="badge">${I2("home")}</span><div class="towninfo"><div><b id="townname"></b>${on("Pencil",14,3)}</div><small class="creative"><strong>\u221E</strong> \u65E0\u9650\u5EFA\u9020</small></div>`,"\u5C0F\u9547\u4FE1\u606F\u4E0E\u6539\u540D","town")}
   ${mn("clock",'<span class="sun"></span><div><small id="day"></small><b id="time"></b></div>',"\u65F6\u95F4\u4E0E\u5149\u7167","clock")}
   <div class="viewModes"></div>
   ${mn("origin",on("House",22)+"<span>\u5F52\u4F4D</span>","\u56DE\u5230\u8D77\u70B9 H","origin")}
   ${mn("photo",Fy+"<span>\u62CD\u7167</span>","\u76F8\u673A\u6A21\u5F0F","photo")}
   ${mn("settings",By+"<span>\u8BBE\u7F6E</span>","\u8BBE\u7F6E","gear")}
  </div>
 </aside>
 <div id="skybox"></div>
 <div id="history"></div>
 <section id="bottom">
  <button class="dockFold cream" data-act="dock" aria-controls="buildTools" aria-expanded="true" aria-label="\u6536\u8D77\u5EFA\u9020\u680F" title="\u6536\u8D77\u5EFA\u9020\u680F">${on("ChevronRight",20,3.5)}</button>
  <div id="buildTools">
   <div id="tray"></div>
   <nav class="cream" aria-label="\u5EFA\u9020\u5206\u7C7B">${Object.entries(Cc).map(([t,e])=>mn(t,"<span>"+I2(t)+"</span><b>"+e+"</b>",e,"category "+t)).join("")}</nav>
  </div>
 </section>
 </div>
 <div id="capture" hidden>${mn("shot",on("Camera")+" \u4FDD\u5B58\u7167\u7247","\u4FDD\u5B58\u7167\u7247","primary")}${mn("photoexit",on("X"),"\u9000\u51FA\u76F8\u673A")}</div>
 <div id="modal"></div>
 <div id="toast" hidden></div>
 <input type="file" accept=".json,application/json" hidden id="file">
 `}var Hy=[["514aa4 a184da ffa8b8 ffe5a9","e9b1ef ffdac8","a77ca7 705f9b","ffbeab 8777c0","8480a0 49527d","644e85 3e3865","fac6a8 bd8296","a8496d","ffe978",61,67,11,"fff0bf"],["789cde ffb89d ffd472 fff6b4","fff1ca ffa891","df987c 998596","ffe392 f88165","f4ce51 9a913b","a89539 745140","fff3ad eba253","de5430","fffba4",70,50,15,"ffffde"],["2eaaea 61d5fc 93ecff fbf7be","ffffff d5f6ff","87d4bf 4eaea2","c3ffef 40bbec","cef359 7abb31","8ccb3b 2d8d4a","fffbd9 f6c988","ed5032","3372ab",66,28,13,"ffec64"],["1668d5 289beb 5acffa c1f8ff","ffffff cceaff","6cced2 39a2b2","98f8fa 0da9ef","bde94d 51b535","6bce3a 18834d","fffce1 e9b06b","fa4a26","2267a0",83,20,12,"ffffbd"],["479ee9 80cef3 ffdc9a fff299","fff9d5 ffc997","abc6a9 6ca39c","ffe6b3 42b4df","f9ea55 80b236","b0c339 447f42","fff6bf f4ac6c","ed4521","4e7793",101,32,15,"ffdf55"],["b342a4 fa6173 ff9838 ffe775","ffc486 ff7b65","d56769 8f4466","ffbe47 f4534c","f18836 8c3e4b","a34347 552944","ffbf6f dd7254","912846","ffed74",101,54,16,"fff6a2"],["252576 6642c2 ba64d1 ffa68b","9e73df f6a1d4","8653ad 533689","fb99cb 514acc","7353a3 3f337a","562d82 292151","c594d7 735597","57234d","ffdd66",119,25,8,"fff6c1"],["07133e 122775 2543ab 416bd0","294998 4962ae","3051a7 172e72","4e7fe3 233fa0","204587 112760","1b316c 101641","8185b2 495089","361e4f","ffd764",101,28,16,"fff7c1"]],Ny=0;function U2(t){let[e,n,i,r,a,s,o,l,f,u,h,p,m]=Hy[t],_="sunbay-sky-"+ ++Ny+"-",M=O=>"url(#"+_+O+")",b=Object.entries({sky:e,cloud:n,hills:i,water:r,grass:a,trees:s,wall:o}).map(([O,X])=>{let Z=X.split(" ");return'<linearGradient id="'+_+O+'" x2="0%" y2="100%">'+Z.map((J,me)=>'<stop offset="'+me/(Z.length-1)+'" stop-color="#'+J+'"/>').join("")+"</linearGradient>"}).join("")+'<radialGradient id="'+_+'glow"><stop stop-color="#'+m+'"/><stop offset="1" stop-color="#'+m+'" stop-opacity="0"/></radialGradient>',x=(O,X,Z=1)=>'<path d="'+O+'" fill="'+X+'" opacity="'+Z+'"/>',v=(O,X,Z,J,me=1)=>'<circle cx="'+O+'" cy="'+X+'" r="'+Z+'" fill="'+J+'" opacity="'+me+'"/>',E=(O,X,Z,J)=>'<g transform="translate('+O+" "+X+") scale("+Z+')">'+J+"</g>",A=(O,X,Z,J)=>E(O,X,Z,x("M-30 0Q-30-4-20-5Q-18-13-9-11C-5-26 15-24 16-9Q26-9 27-4Q36-4 37 0Z",M("cloud"),J)),F=[[15,12],[46,8],[72,21],[97,9],[143,18],[129,36],[35,26],[8,38],[63,6],[54,39],[84,44],[122,11],[145,46],[22,47],[81,12]],R="M0-5L1-1 4 0 1 1 0 5-1 1-4 0-1-1Z",U=t>=6,V=U||t===0?F.slice(0,t===7?15:t===6?8:5).map(([O,X],Z)=>Z%4===0?E(O,X,.8,x(R,"#fffde1")):v(O,X,Z%2?1.25:1.6,"#fff8e6",.82)).join(""):"",T=v(u,h,U?42:51,M("glow"),U?.44:.8)+(U?E(u,h,p/16,x("M-1-16A16 16 0 1 0 15 4A14 14 0 0 1-1-16Z","#"+m)):v(u,h,p+5,"#fff5b1",.24)+v(u,h,p,"#"+m)+(t>=2&&t<=4?Array.from({length:10},(O,X)=>'<path transform="translate('+u+" "+h+") rotate("+X*36+')" d="M0 '+(p+5)+'v4" stroke="#fff9c9" stroke-width="2.5" stroke-linecap="round"/>').join(""):"")),c=A(9+t*3,36-t%3*6,.85,U?.42:.94)+A(148+t,46-t%4*5,.95,U?.5:.85)+A(U?72:128,16+t%3*6,.43,U?.29:.74)+A(36,48,.4,.64)+(t>0&&!U?E(t<4?111:48,t===4?39:34,.87,x("M-12 0Q-6-2-3 2Q0-2 6-2Q0 0-3 6Q-7 1-12 0M5-7Q9-8 12-5Q15-9 19-8Q15-6 12-2Q9-6 5-7","#41436b",.8)):""),g=x("M0 44Q15 40 29 50Q46 44 61 56Q71 55 82 61Q91 55 99 58Q117 49 131 52Q148 40 160 40V76H0Z",M("hills"))+x("M0 54Q40 49 77 66Q96 68 126 55Q145 48 160 51V75H0Z",M("trees"),.42)+x("M0 65H160V100H0Z",M("water"))+E(u,65,1,x("M-16 0H17L6 2H-11ZM-7 4H11V6H-7ZM-14 8H4V10H-14ZM-5 12H11L7 14H-5ZM-8 16H2V18H-8Z","#"+m,t===0?.3:.88))+x("M21 69H47V70H21ZM56 73H64V74H56ZM116 71H130V72H116ZM81 87H99V88H81Z","#fffde1",.54),S=(O,X,Z)=>E(O,X,Z,x("M-2 0V-5H-10L-4-15H-8L-3-23H-6L0-36 6-23H3L8-15H4L10-5H2V0Z",M("trees"))),y=x("M0 70Q25 62 65 78Q83 82 91 87Q127 69 160 67V100H0Z",M("grass"))+S(15,75,1)+S(59,80,.64)+S(148,78,.89)+S(136,80,.58)+x("M0 85Q40 76 81 91Q115 79 160 78V100H0Z",M("trees"),.68),I=x("M23 65L34 54H48L54 65V79H23Z",M("wall"))+x("M40 65H54V79H40Z","#573047",.29)+x("M45 56V48H49V57Z","#"+l)+x("M18 66L31 52H48L58 66H40L32 58 25 66Z","#"+l)+x("M30 78V71A3 3 0 0 1 36 71V78ZM43 69H47V74H43ZM49 69H52V74H49Z","#"+f)+v(32,64,2,"#"+f)+x("M0 81Q24 71 59 82Q88 94 108 100H0Z",M("grass"))+x("M160 79Q125 81 88 100H160Z",M("grass"))+x("M29 78Q53 80 37 85Q27 90 66 100H80Q32 87 44 85Q54 79 35 78Z",U?"#9388d4":"#fff2ac",.62);return'<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>'+b+'</defs><rect width="160" height="69" fill="'+M("sky")+'"/>'+V+T+c+g+y+I+"</svg>"}var N5=Ba+"graphics.lamp",vl=125;try{let t=Number(localStorage.getItem(N5)??125);Number.isFinite(t)&&t>=0&&t<=200&&(vl=t)}catch{}om(vl);var V5=[["\u9ECE\u660E",300],["\u65E5\u51FA",390],["\u4E0A\u5348",540],["\u6B63\u5348",720],["\u5348\u540E",930],["\u65E5\u843D",1065],["\u66AE\u8272",1140],["\u6DF1\u591C",1320]],k2={fixed:"\u56FA\u5B9A",auto:"\u81EA\u52A8",fast:"\u5FEB\u8FDB"},Vy=t=>t<246||t>=1230?7:t<350?0:t<458?1:t<660?2:t<810?3:t<1020?4:t<1100?5:6,eu=t=>String(Math.floor(t/60)).padStart(2,"0")+":"+String(Math.floor(t%60)).padStart(2,"0"),tu=t=>t.hour*60+t.minute,F2=t=>eu(tu(t)),Oy=(t,e,n)=>t.map((i,r)=>i+(e[r]-i)*n),Lo=[[0,.56,.95,-.41,.265,.321,.536,.109,.14,.202,.033,.031,.121,1],[228,.15,.82,-.67,.279,.337,.555,.099,.13,.223,.043,.038,.125,1],[300,-.78,.58,-.28,.424,.455,.664,.245,.166,.186,.115,.064,.132,.86],[350,-1.15,.46,.05,.531,.523,.668,.478,.227,.131,.149,.082,.105,.54],[390,-1.24,.53,.29,.635,.612,.697,.704,.392,.16,.122,.079,.059,.19],[460,-.98,.78,.58,.661,.702,.748,.584,.392,.21,.08,.041,.038,0],[540,-.56,1,.64,.651,.716,.798,.46,.384,.234,.052,.031,.029,0],[720,-.04,1.35,.5,.673,.736,.807,.392,.351,.258,.043,.033,.031,0],[930,.71,.96,.68,.697,.68,.738,.492,.385,.208,.06,.036,.03,0],[1010,1.09,.67,.39,.681,.596,.627,.639,.366,.144,.11,.048,.034,.03],[1065,1.24,.47,.18,.605,.485,.576,.802,.365,.142,.178,.069,.063,.31],[1100,1.08,.44,-.07,.545,.428,.615,.519,.236,.154,.159,.071,.145,.71],[1140,.89,.57,-.43,.392,.381,.637,.233,.174,.294,.086,.047,.163,.94],[1200,.74,.78,-.55,.283,.337,.569,.153,.165,.263,.044,.034,.132,1],[1320,.645,.92,-.5,.259,.319,.543,.127,.152,.235,.031,.03,.118,1]];function O5(t){let e=Lo.findLastIndex(l=>t>=l[0]),n=Lo[e],i=Lo[(e+1)%Lo.length],r=(t-n[0])/((i[0]||1440)-n[0]),a=Lo[(e+Lo.length-1)%Lo.length],s=Lo[(e+2)%Lo.length],o=(l,f)=>(f[0]-l[0]+1440)%1440;return n.slice(1).map((l,f)=>{let u=f+1,h=i[u],p=o(n,i),m=(_,M,b)=>(b[u]-M[u])*(M[u]-_[u])<=0?0:p*(b[u]-_[u])/o(_,b);return l+(h-l)*r*r*(3-2*r)+r*(1-r)*((1-r)*m(a,n,i)-r*m(n,i,s))})}var Lc=null,Io=null,xf=0,H5=-1;function B2(t){xf=0,Io=null,Lc=O5(tu(t)),lm(Lc),bf(t)}function bf(t){let e=tu(t),n=Vy(e);H5!==n&&($e(".sun").innerHTML=U2(n),H5=n),$e("#day").textContent=V5[n][0]+" \xB7 "+k2[t.light],$e("#time").textContent=eu(e);let i=$e("#sunTime");if(i){i.value=e,i.setAttribute("aria-valuetext",eu(e)),$e("#skyStamp").textContent=eu(e);for(let r of document.querySelectorAll(".sky-choice"))r.setAttribute("aria-pressed",String(+r.dataset.when===e));for(let r of document.querySelectorAll(".sky-mode"))r.setAttribute("aria-pressed",String(r.dataset.act==="cycle-"+t.light))}}function H2(t,e,n=!1){t.light="fixed",t.hour=Math.floor(e/60),t.minute=e%60,xf=0,Io={from:Lc,elapsed:0,duration:n?.32:1.75},bf(t)}function $5(t,e,n){if(t.light!=="fixed"&&(xf+=e*(t.light==="fast"?12:1),xf>=1)){let r=Math.floor(xf),a=tu(t)+r;xf-=r,t.hour=Math.floor(a/60)%24,t.minute=a%60,bf(t),t.minute<r&&n()}if(!Io&&t.light==="fixed")return;let i=O5(tu(t)+xf);if(Io){Io.elapsed+=Math.min(e,.13);let r=Math.min(1,Io.elapsed/Io.duration);Lc=Oy(Io.from,i,r*r*(3-2*r)),r===1&&(Io=null)}else Lc=i;lm(Lc)}function Ks(){$e("#skybox").innerHTML="",$e(".clock").setAttribute("aria-expanded","false")}function z5(t,e){let n=$e("#skybox");if(n.firstChild){Ks();return}$e(".clock").setAttribute("aria-expanded","true"),n.innerHTML=`<section class="sky-panel cream" role="dialog" aria-label="\u65F6\u95F4\u4E0E\u5149\u7167">
 <div class="heading">\u65F6\u95F4\u4E0E\u5149\u7167 <b id="skyStamp"></b>${mn("exitClock",on("X",19,3.3),"\u6536\u8D77\u5149\u7167\u9762\u677F","close")}</div>
 <div class="skies">${V5.map(([a,s],o)=>`<button class="sky-choice" data-act="time-${s}" data-when="${s}" title="${a} ${eu(s)}"><span>${U2(o)}</span><b>${a}</b></button>`).join("")}</div>
 <input id="sunTime" type="range" min="0" max="1439" step="1" aria-label="\u5149\u7167\u65F6\u95F4">
 <div class="ticks"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>24:00</span></div>
 <div class="sky-modes">${Object.keys(k2).map((a,s)=>mn("cycle-"+a,on(["Pause","Play","FastForward"][s],15)+k2[a]+(s===2?" \xD712":""),["\u56FA\u5B9A\u5F53\u524D\u65F6\u95F4","\u81EA\u52A8 1 \u500D\u901F","\u5FEB\u8FDB 12 \u500D\u901F"][s],"sky-mode")).join("")}</div>
 <label class="lamp-level">${on("Lightbulb",17)}\u8DEF\u706F\u4EAE\u5EA6
 <input id="lampLevel" type="range" aria-label="\u8DEF\u706F\u4EAE\u5EA6" min="0" max="200" step="5" value="${vl}">
 <output for="lampLevel" id="lampPct">${vl}%</output></label>
 </section>`,bf(t);let i=$e("#sunTime");i.oninput=()=>H2(t,i.valueAsNumber,!0),i.onchange=e;let r=$e("#lampLevel");r.oninput=()=>{vl=r.valueAsNumber,$e("#lampPct").value=vl+"%",om(vl);try{localStorage.setItem(N5,String(vl))}catch{}}}var d1=(t,e,n)=>Math.max(e,Math.min(t,n)),N2=[[0,-1],[1,0],[0,1],[-1,0]],X5=(t,e)=>Math.atan2(t.x-e.x,t.z-e.z),G5=t=>Math.atan2(Math.sin(t),Math.cos(t)),Y5=`<svg viewBox="0 0 64 76" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">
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
 </g></svg>`;function W5({canvas:t,getTown:e,getBoard:n,prepare:i,say:r,openRoads:a}){let s=$e(".viewModes");s.innerHTML=`
  <button id="flyer" title="\u7956\u56FD\u4EBA\u6A21\u5F0F">${L5}<b>\u7956\u56FD\u4EBA\u6A21\u5F0F</b>${on("ChevronRight",16)}</button>
  <button id="walker" title="\u62D6\u5230\u9053\u8DEF\u4E0A\u8FDB\u5165\u8857\u666F" aria-label="\u8857\u666F \xB7 \u62D6\u52A8\u5C0F\u4EBA\u5230\u9053\u8DEF">${Y5}<b>\u8857\u666F</b>${on("ChevronRight",16)}</button>`;let o=$e("#flyer"),l=$e("#walker"),f=null,u=document.createElement("section");u.id="walking",u.innerHTML=`
  ${mn("returnMap",on("ChevronLeft",21,3.4)+"\u9000\u51FA\u8857\u666F","\u9000\u51FA\u8857\u666F","cream map-return")}
  <div id="walkmap" class="cream"><canvas id="minimap" width="348" height="260" aria-label="\u9644\u8FD1\u7684\u9053\u8DEF\uFF0C\u70B9\u51FB\u53EF\u6CBF\u8DEF\u524D\u5F80" title="\u70B9\u9009\u5730\u56FE\u4E0A\u7684\u9053\u8DEF\uFF0C\u6CBF\u8DEF\u524D\u5F80"></canvas><span id="streetLabel"></span></div>
  <div id="walkkeys">${[["w",0,"\u524D\u8FDB"],["left",-90,"\u5DE6\u8F6C"],["s",180,"\u540E\u9000"],["right",90,"\u53F3\u8F6C"]].map(([N,Y,j])=>`<button class="round" data-move="${N}" title="${j}" aria-label="${j}"><span style="transform:rotate(${Y}deg)">${on("ChevronRight",26,3.4)}</span></button>`).join("")}</div>
  <div id="flightKeys">
   <button class="round" data-move="rise" aria-label="\u4E0A\u5347" title="\u4E0A\u5347 \xB7 \u7A7A\u683C">${on("ChevronRight",22)}\u4E0A\u5347</button>
   <button class="round" data-move="sink" aria-label="\u4E0B\u964D" title="\u4E0B\u964D \xB7 C">${on("ChevronRight",22)}\u4E0B\u964D</button>
   <button class="round" data-move="shift" title="\u6309\u4F4F\u52A0\u901F \xB7 Shift">\u52A0\u901F</button>
  </div>
  <div id="streetArrows"></div>
 `,$e("#hud").append(u);let h=document.createElement("div");h.id="dropPerson",h.innerHTML=Y5,h.hidden=!0,$e("#ui").append(h);let p=document.createElement("div");p.id="pickRoad",p.innerHTML="\u628A\u5C0F\u4EBA\u653E\u5230\u84DD\u8272\u9053\u8DEF\u4E0A"+mn("cancelWalk",on("X",17),"\u53D6\u6D88\u8857\u666F\u9009\u70B9","close"),p.hidden=!0,$e("#hud").append(p);let m={x:0,z:0,yaw:0,pitch:.105,fov:70},_=new Set,M=new Map,b=new Map,x=(N,Y)=>{let j=n().get(Jr(N,Y));return j&&Nn[j.id].cat==="road"?j:null},v=()=>x(Math.round(m.x),Math.round(m.z)),E=N=>N?N2.map(([Y,j])=>x(N.x+Y,N.z+j)).filter(Boolean):[],A=!1,F=!1,R=null,U=null,V=null,T=[],c=null,g="",S=!1,y=new zi(.96,.96).rotateX(-Math.PI/2),I=new ta({color:40188,transparent:!0,opacity:.66,depthTest:!1,depthWrite:!1}),O=new Tn(new sd(.32,.45,36).rotateX(-Math.PI/2),new ta({color:16772443,transparent:!0,opacity:1,depthTest:!1,depthWrite:!1}));O.renderOrder=21;function X(){i();let N=e().list.filter(j=>Nn[j.id].cat==="road");if(!N.length)return r("\u5148\u94FA\u4E00\u6BB5\u9053\u8DEF\uFF0C\u518D\u628A\u5C0F\u4EBA\u62D6\u5230\u8DEF\u4E0A",2300),a(),!1;A=!0,document.body.classList.add("picking"),p.hidden=!1,l.setAttribute("aria-pressed","true"),c=new Nl(y,I,N.length);let Y=new Sn;return N.forEach((j,pe)=>c.setMatrixAt(pe,Y.makeTranslation(j.x,.05,j.z))),c.renderOrder=20,oa.add(c,O),O.visible=!1,!0}function Z(){A&&(A=!1,R=null,U=null,document.body.classList.remove("picking"),h.hidden=p.hidden=!0,l.setAttribute("aria-pressed","false"),c?.removeFromParent(),c?.dispose(),c=null,O.removeFromParent())}function J(N,Y){let j=wo(N,Y,.05);h.hidden=!1,h.style.transform="translate("+N+"px,"+Y+"px)";let pe=Math.round(j.x),_e=Math.round(j.z);if(R=x(pe,_e),!R){let Se=.67;for(let[nt,ve]of N2){let ke=x(pe+nt,_e+ve);if(!ke)continue;let dt=Math.hypot(ke.x-j.x,ke.z-j.z);dt<Se&&(R=ke,Se=dt)}}h.classList.toggle("valid",!!R),O.visible=!!R,R&&O.position.set(R.x,.055,R.z)}let me=u.querySelector(".map-return"),Ee=me.innerHTML,we=$e("#minimap"),ye=we.getContext("2d"),Kt=we.title,ce=we.getAttribute("aria-label");o.onclick=()=>{Z(),i(),tt(),f=I5(m,nn),F=!0,document.body.classList.add("walking","flying"),me.innerHTML=on("ChevronLeft",21,3.4)+"\u9000\u51FA\u98DE\u884C",me.setAttribute("aria-label","\u9000\u51FA\u98DE\u884C"),me.title="\u9000\u51FA\u98DE\u884C",we.title="\u70B9\u51FB\u98DE\u5F80\u76EE\u6807\u4F4D\u7F6E",we.setAttribute("aria-label",we.title),et.replaceChildren(),Pt(),r(matchMedia("(pointer: coarse)").matches?"\u62D6\u52A8\u73AF\u987E \xB7 \u957F\u6309\u5347\u964D \xB7 \u70B9\u5C0F\u5730\u56FE\u98DE\u5F80\u76EE\u7684\u5730":"WASD \u98DE\u884C \xB7 \u7A7A\u683C\u4E0A\u5347 \xB7 C \u4E0B\u964D \xB7 Shift \u52A0\u901F \xB7 \u62D6\u52A8\u73AF\u987E",3800)};function Te(N){if(Z(),Ks(),!N)return;let Y=nn.angle,j=-1/0;for(let[pe,_e]of N2){let Se=0;for(;x(N.x+pe*(Se+1),N.z+_e*(Se+1));)Se++;if(!Se)continue;let nt=Math.atan2(-pe,-_e),ve=Math.min(8,Se)+.34*Math.cos(nn.angle-nt);ve>j&&(Y=nt,j=ve)}F=!0,T=[],S=!1,g="",document.body.classList.add("walking"),Object.assign(m,{x:N.x,z:N.z,yaw:Y,pitch:.106,fov:innerWidth<innerHeight?83:69}),Pt(),r(matchMedia("(pointer: coarse)").matches?"\u62D6\u52A8\u753B\u9762\u73AF\u987E\uFF0C\u70B9\u7BAD\u5934\u6CBF\u8857\u8D70":"\u62D6\u52A8\u73AF\u987E \xB7 \u70B9\u8DEF\u9762\u6216\u7528 WASD \u884C\u8D70 \xB7 Esc \u8FD4\u56DE",2600)}function ze(){F&&(Ks(),tt(),F=!1,document.body.classList.remove("walking","flying"),f&&(f=null,delete m.y,me.innerHTML=Ee,me.title="\u9000\u51FA\u8857\u666F",me.setAttribute("aria-label",me.title),we.title=Kt,we.setAttribute("aria-label",ce)),$e("#toast").hidden=!0,fm(null))}function Pe(N,Y){J(N,Y),R?Te(R):(Z(),r("\u8BF7\u9009\u62E9\u4E00\u683C\u9053\u8DEF\u6216\u6865\u9762"))}function ct(N){if(N.button!==0)return;N.preventDefault();let Y=A;!A&&!X()||(U={id:N.pointerId,x:N.clientX,y:N.clientY,moved:!1,was:Y},l.setPointerCapture(N.pointerId))}l.onpointerdown=ct,l.onpointermove=N=>{!U||U.id!==N.pointerId||(Math.hypot(N.clientX-U.x,N.clientY-U.y)>5&&(U.moved=!0),U.moved&&J(N.clientX,N.clientY))},l.onpointerup=N=>{if(!U||U.id!==N.pointerId)return;let{moved:Y,was:j}=U;U=null,Y?Pe(N.clientX,N.clientY):j&&Z()},l.onpointercancel=Z,l.onclick=N=>{N.stopPropagation(),N.detail===0&&N.pointerType!=="touch"&&!N.pointerType&&(A?Z():X())},p.querySelector("button").onclick=Z,u.querySelector(".map-return").onclick=ze;function At(N){if(!N)return;let Y=v();if(!Y)return;if(N===Y){T=[],Gt(),Ln();return}let j=[Y],pe=new Map([[Y,null]]);for(let Se=0;Se<j.length&&!pe.has(N);Se++)for(let nt of E(j[Se]))pe.has(nt)||(j.push(nt),pe.set(nt,j[Se]));if(!pe.has(N)){r("\u4E24\u6BB5\u8DEF\u8FD8\u6CA1\u6709\u8FDE\u901A");return}let _e=[];for(let Se=N;Se!==Y;Se=pe.get(Se))_e.push(Se);Math.hypot(Y.x-m.x,Y.z-m.z)>.07&&_e.push(Y),T=_e.reverse(),Gt(),Ln()}let et=$e("#streetArrows");function Ln(){if(f){let j="\u9AD8\u5EA6 "+m.y.toFixed(1)+" \u683C";$e("#streetLabel").textContent!==j&&($e("#streetLabel").textContent=j);return}let N=v();if(!N)return;let Y=Jr(N.x,N.z);if(g!==Y){g=Y,et.replaceChildren(),$e("#streetLabel").textContent=(rc(N.x,N.z)?"\u6865\u9762":Nn[N.id].name)+"  \xB7  "+N.x+", "+N.z;for(let j of E(N)){let pe=document.createElement("button");pe.innerHTML=on("ChevronRight",28,3.8),pe.className="step",pe.setAttribute("aria-label","\u6CBF\u9053\u8DEF\u524D\u8FDB"),pe.destination=j,pe.onclick=()=>At(j),et.append(pe)}}for(let j of et.children){let pe=j.destination,_e=Nx(pe.x,pe.z);j.hidden=!_e||T.length>0||!!V,j.hidden||(j.style.left=_e[0]+"px",j.style.top=_e[1]+"px",j.firstChild.style.transform="rotate("+(-Math.PI/2-G5(X5(m,pe)-m.yaw))+"rad)")}}let On=25,Zt=5,G;function jr(){G=document.createElement("canvas"),G.width=G.height=640;let N=G.getContext("2d"),Y=N.createImageData(640,640),j=[[85,175,221],[96,208,216],[250,224,153],[176,213,136]];for(let pe=0;pe<640*640;pe++){let _e=lh((pe%640-320)/10,(Math.floor(pe/640)-320)/10),Se=j[_e<-.6?0:_e<.04?1:_e<.31?2:3];Y.data[4*pe]=Se[0],Y.data[4*pe+1]=Se[1],Y.data[4*pe+2]=Se[2],Y.data[4*pe+3]=255}N.putImageData(Y,0,0)}we.onclick=N=>{let Y=we.getBoundingClientRect();if(f){f.go(((N.clientX-Y.left)/Y.width-.5)*we.width/Zt,((N.clientY-Y.top)/Y.height-.5)*we.height/Zt-5);return}let j=Math.round(m.x+((N.clientX-Y.left)/Y.width-.5)*we.width/On),pe=Math.round(m.z+((N.clientY-Y.top)/Y.height-.5)*we.height/On),_e=x(j,pe);_e?At(_e):r("\u70B9\u9009\u5C0F\u5730\u56FE\u4E0A\u7684\u9053\u8DEF\uFF0C\u6CBF\u8DEF\u524D\u5F80")};function Gt(){ye.save(),ye.translate(174,130),ye.scale(f?Zt:On,f?Zt:On),G||jr(),f?(ye.fillStyle="#55afdd",ye.fillRect(-35,-26,70,52),ye.translate(0,5)):ye.translate(-m.x,-m.z),ye.drawImage(G,-32,-32,64,64);for(let N of e().list){if(!f&&(Math.abs(N.x-m.x)>11||Math.abs(N.z-m.z)>10))continue;let Y=Nn[N.id],[j,pe]=vs(Y,N.r);ye.fillStyle={road:"#fffaf0",home:"#ef9468",civic:"#65a5cd",green:"#50a866",landmark:"#ac87ca",crossover:"#e36aaa",shop:"#efb44e"}[Y.cat];let _e=Y.cat==="road"?-.021:.06;ye.fillRect(N.x-.5+_e,N.z-.5+_e,j-2*_e,pe-2*_e)}if(T.length){ye.beginPath(),ye.moveTo(m.x,m.z);for(let Y of T)ye.lineTo(Y.x,Y.z);ye.lineWidth=.28,ye.strokeStyle="#0f9aea",ye.lineJoin="round",ye.lineCap="round",ye.stroke();let N=T[T.length-1];ye.beginPath(),ye.arc(N.x,N.z,.36,0,Math.PI*2),ye.fillStyle="#f26334",ye.fill()}if(f?.target){let{x:N,z:Y}=f.target;ye.beginPath(),ye.arc(N,Y,1.4,0,Math.PI*2),ye.fillStyle="#de3542",ye.fill()}ye.translate(m.x,m.z),ye.rotate(-m.yaw),f&&ye.scale(4,4),ye.beginPath(),ye.moveTo(0,0),ye.arc(0,0,2.1,-2.24,-.9),ye.fillStyle="#1185d75a",ye.fill(),ye.beginPath(),ye.moveTo(0,-.64),ye.lineTo(.45,.4),ye.lineTo(0,.21),ye.lineTo(-.45,.4),ye.closePath(),ye.fillStyle="#1787cb",ye.fill(),ye.strokeStyle="white",ye.lineWidth=.12,ye.stroke(),ye.restore()}function Pt(N=!1){m.pitch=d1(m.pitch,f?-Math.PI/2:-1.29,1.43),fm(m,N),Gt(),Ln()}function lt(N,Y){function j(_e,Se){for(let nt of[-.075,.075])for(let ve of[-.075,.075])if(!x(Math.round(_e+nt),Math.round(Se+ve)))return!1;return!0}let pe=Math.ceil(Math.max(Math.abs(N),Math.abs(Y))/.13);for(let _e=0;_e<pe;_e++)j(m.x+N/pe,m.z)&&(m.x+=N/pe),j(m.x,m.z+Y/pe)&&(m.z+=Y/pe)}function In(N){if(!F)return;let Y=nt=>_.has(nt)||[...M.values()].includes(nt);if(f){f.tick(N,Y)&&Pt(!0);return}let j=+Y("w")-Y("s"),pe=+Y("d")-Y("a"),_e=+Y("left")-Y("right"),Se=Math.min(N,.24);if(j||pe||_e){T=[],m.yaw+=_e*Se*1.93;let nt=Se*(Y("shift")?2.1:1.09)/Math.max(1,Math.hypot(j,pe)),ve=Math.cos(m.yaw),ke=Math.sin(m.yaw);lt((pe*ve-j*ke)*nt,(-j*ve-pe*ke)*nt),Pt(!0)}else if(T.length){let nt=T[0],ve=nt.x-m.x,ke=nt.z-m.z,dt=Math.hypot(ve,ke),Mt=Math.min(1,Se*1.62/Math.max(dt,.001));if(dt>.13){let Ye=G5(X5(m,nt)-m.yaw);m.yaw+=Ye*(1-Math.exp(-Se*6))}m.x+=ve*Mt,m.z+=ke*Mt,Mt===1&&T.shift(),Pt(!0)}}function tt(){f?.stop(),_.clear(),M.clear(),b.clear(),V=null,T=[],F&&(Gt(),Ln())}function H(N){let Y=N.clientX,j=N.clientY;if(A){if(N.preventDefault(),N.stopImmediatePropagation(),N.type==="pointerdown"&&N.button===2){Z();return}N.type==="pointerup"?Pe(Y,j):N.type==="pointercancel"?Z():J(Y,j);return}if(F){if(N.preventDefault(),N.stopImmediatePropagation(),N.type==="pointerdown")Ks(),T.length&&(T=[],Gt()),t.setPointerCapture(N.pointerId),b.set(N.pointerId,{x:Y,y:j}),T=[],V={x:Y,y:j,id:N.pointerId,turned:!1},S=!1,b.size===2&&(V.distance=w());else if(N.type==="pointermove"&&V&&b.has(N.pointerId)){if(b.set(N.pointerId,{x:Y,y:j}),b.size>=2){let nt=w();m.fov=d1(m.fov*(V.distance||nt)/nt,43,96),V.distance=nt,S=!0,Pt(!0);return}if(V.id!==N.pointerId)return;let pe=Y-V.x,_e=j-V.y;if(!S&&Math.hypot(pe,_e)<4)return;S=!0;let Se=m.fov*Math.PI/180/Math.min(innerHeight,innerWidth*1.12);m.yaw+=pe*Se*1.22,m.pitch+=_e*Se,V.x=Y,V.y=j,Pt(!0)}else if(N.type==="pointerup"||N.type==="pointercancel"){if(b.delete(N.pointerId),!f&&!b.size&&V&&N.type==="pointerup"&&!S){let pe=Hx(Y,j);pe&&At(x(Math.round(pe.x),Math.round(pe.z)))}V=null,Ln()}}}function w(){let[N,Y]=b.values();return Math.max(3,Math.hypot(N.x-Y.x,N.y-Y.y))}for(let N of["pointerdown","pointermove","pointerup","pointercancel"])t.addEventListener(N,H,{capture:!0});t.addEventListener("wheel",N=>{if(F){if(N.stopImmediatePropagation(),N.preventDefault(),f){f.lift(d1(-N.deltaY*.018,-4,4));return}m.fov=d1(m.fov+N.deltaY*.035,43,96),Pt(!0)}},{capture:!0,passive:!1});function ie(N){if(!F&&!A)return;if(N.key==="Escape"){if(N.type!=="keydown"||N.repeat||$e("#skybox").firstChild||$e("#hud").hidden)return;N.stopImmediatePropagation(),F?ze():Z();return}if(A){["Tab","Enter"," "].includes(N.key)||N.stopImmediatePropagation();return}if(N.target.type==="range"&&N.type==="keydown"&&!["a","s","d","w","q","e","c"," "].includes(N.key.toLowerCase())||(N.altKey||N.ctrlKey||N.metaKey)&&N.type==="keydown")return;let Y=N.key.toLowerCase();if(Y={arrowup:"w",arrowdown:"s",arrowleft:"left",arrowright:"right",q:"left",e:"right"}[Y]||Y,f&&(Y===" "&&(Y="rise"),Y==="c"&&(Y="sink")),!["w","s","a","d","left","right","shift","rise","sink"].includes(Y)){["+","-","=","h","r"].includes(Y)&&N.stopImmediatePropagation();return}N.stopImmediatePropagation(),N.preventDefault(),N.type==="keydown"?_.add(Y):_.delete(Y)}return window.addEventListener("keydown",ie,!0),window.addEventListener("keyup",ie,!0),window.addEventListener("blur",()=>{tt(),Z()}),window.addEventListener("resize",()=>{F&&Pt()}),u.querySelectorAll("[data-move]").forEach(N=>{N.onpointerdown=Y=>{Y.preventDefault(),N.setPointerCapture(Y.pointerId),M.set(Y.pointerId,N.dataset.move),In(.065)},N.onpointerup=N.onpointercancel=N.onlostpointercapture=Y=>M.delete(Y.pointerId),N.onclick=Y=>{Y.detail===0&&!Y.pointerType&&(M.set(-1,N.dataset.move),In(.15),M.clear())}}),{tick:In,cancel:Z,startAt:(N,Y)=>Te(x(N,Y)),get active(){return F},get picking(){return A}}}var V2=Ba+"island.v2",$y=Ba+"local.v1";function u1(t){if(!t||typeof t.name!="string"||t.name.length>30||!Array.isArray(t.list)||![t.hour,t.minute].every(Number.isSafeInteger)||t.hour<0||t.hour>=24||t.minute<0||t.minute>=60)throw Error();let e=new Map,n=t.list.map(l=>{if(typeof l.id!="string"||!Object.hasOwn(Nn,l.id)||!Number.isInteger(l.r)||l.r<0||l.r>=4||gl(l,e)||e.has(Jr(l.x,l.z)))throw Error();let f={id:l.id,x:l.x,z:l.z,r:l.r};return s1(f,(u,h)=>e.set(Jr(u,h),f)),f}),{hour:i,minute:r}=t,a=["auto","fast","fixed"].includes(t.light)?t.light:t.light==="moon"||t.light==="sun"?"fixed":"auto";(t.light==="moon"||t.light==="sun")&&(i=t.light==="moon"?22:12,r=0);let s={list:n,hour:i,minute:r,light:a,name:t.name||"\u6674\u6E7E\u5C0F\u9547",sound:t.sound!==!1},o=t.view;return o&&[o.x,o.z,o.angle,o.pitch,o.span].every(Number.isFinite)&&Math.abs(o.x)<Number.MAX_SAFE_INTEGER&&Math.abs(o.z)<Number.MAX_SAFE_INTEGER&&o.pitch>=.42&&o.pitch<=1.27&&o.span>=4&&o.span<=39&&(s.view={x:o.x,z:o.z,angle:o.angle,pitch:o.pitch,span:o.span}),s}function J5(t){try{let e=localStorage.getItem(t);if(e)return u1(JSON.parse(e))}catch(e){console.warn("\u672A\u80FD\u8BFB\u53D6\u672C\u5730\u5B58\u6863",e)}return null}var Q5=()=>J5(V2)||null,h1=()=>J5($y);function q5(t,e){let n=[],i=t.x,r=t.z,a=()=>{for(;i!==e.x;)i+=Math.sign(e.x-i),n.push({x:i,z:r})},s=()=>{for(;r!==e.z;)r+=Math.sign(e.z-r),n.push({x:i,z:r})};return n.push({x:i,z:r}),Math.abs(e.x-t.x)>=Math.abs(e.z-t.z)?(a(),s()):(s(),a()),n}var O2={street:"./assets/icons/street.webp",lane:"./assets/icons/lane.webp",deck:"./assets/icons/deck.webp",h01:"./assets/icons/h01.webp",h02:"./assets/icons/h02.webp",h03:"./assets/icons/h03.webp",h04:"./assets/icons/h04.webp",h05:"./assets/icons/h05.webp",h06:"./assets/icons/h06.webp",h07:"./assets/icons/h07.webp",h08:"./assets/icons/h08.webp",h09:"./assets/icons/h09.webp",h10:"./assets/icons/h10.webp",h11:"./assets/icons/h11.webp",h12:"./assets/icons/h12.webp",h13:"./assets/icons/h13.webp",h14:"./assets/icons/h14.webp",h15:"./assets/icons/h15.webp",h16:"./assets/icons/h16.webp",h17:"./assets/icons/h17.webp",h18:"./assets/icons/h18.webp",h19:"./assets/icons/h19.webp",h20:"./assets/icons/h20.webp",h21:"./assets/icons/h21.webp",h22:"./assets/icons/h22.webp",h23:"./assets/icons/h23.webp",h24:"./assets/icons/h24.webp",h25:"./assets/icons/h25.webp",h26:"./assets/icons/h26.webp",h27:"./assets/icons/h27.webp",h28:"./assets/icons/h28.webp",h29:"./assets/icons/h29.webp",h30:"./assets/icons/h30.webp",h31:"./assets/icons/h31.webp",h32:"./assets/icons/h32.webp",bakery:"./assets/icons/bakery.webp",icecream:"./assets/icons/icecream.webp",cafe:"./assets/icons/cafe.webp",florist:"./assets/icons/florist.webp",books:"./assets/icons/books.webp",pizzeria:"./assets/icons/pizzeria.webp",diner:"./assets/icons/diner.webp",fishmarket:"./assets/icons/fishmarket.webp",boutique:"./assets/icons/boutique.webp",fruit:"./assets/icons/fruit.webp",musicshop:"./assets/icons/musicshop.webp",bikes:"./assets/icons/bikes.webp",sweets:"./assets/icons/sweets.webp",tea:"./assets/icons/tea.webp",toys:"./assets/icons/toys.webp",surf:"./assets/icons/surf.webp",hotel:"./assets/icons/hotel.webp",market:"./assets/icons/market.webp",lodge:"./assets/icons/lodge.webp",farmglass:"./assets/icons/farmglass.webp",barn:"./assets/icons/barn.webp",dairy:"./assets/icons/dairy.webp",orchard:"./assets/icons/orchard.webp",millhouse:"./assets/icons/millhouse.webp",vineyard:"./assets/icons/vineyard.webp",apiary:"./assets/icons/apiary.webp",hall:"./assets/icons/hall.webp",school:"./assets/icons/school.webp",fire:"./assets/icons/fire.webp",police:"./assets/icons/police.webp",hospital:"./assets/icons/hospital.webp",clinic:"./assets/icons/clinic.webp",library:"./assets/icons/library.webp",post:"./assets/icons/post.webp",kindergarten:"./assets/icons/kindergarten.webp",college:"./assets/icons/college.webp",museum:"./assets/icons/museum.webp",gallery:"./assets/icons/gallery.webp",theater:"./assets/icons/theater.webp",cinema:"./assets/icons/cinema.webp",music:"./assets/icons/music.webp",station:"./assets/icons/station.webp",bus:"./assets/icons/bus.webp",court:"./assets/icons/court.webp",bank:"./assets/icons/bank.webp",bath:"./assets/icons/bath.webp",pool:"./assets/icons/pool.webp",gym:"./assets/icons/gym.webp",waterworks:"./assets/icons/waterworks.webp",recycle:"./assets/icons/recycle.webp",power:"./assets/icons/power.webp",radio:"./assets/icons/radio.webp",oak:"./assets/icons/oak.webp",pine:"./assets/icons/pine.webp",cypress:"./assets/icons/cypress.webp",cherry:"./assets/icons/cherry.webp",flowers:"./assets/icons/flowers.webp",hedge:"./assets/icons/hedge.webp",lamp:"./assets/icons/lamp.webp",bench:"./assets/icons/bench.webp",arch:"./assets/icons/arch.webp",planter:"./assets/icons/planter.webp",row:"./assets/icons/row.webp",fountain:"./assets/icons/fountain.webp",park:"./assets/icons/park.webp",garden:"./assets/icons/garden.webp",playground:"./assets/icons/playground.webp",gazebo:"./assets/icons/gazebo.webp",statue:"./assets/icons/statue.webp",pond:"./assets/icons/pond.webp",wheat:"./assets/icons/wheat.webp",picnic:"./assets/icons/picnic.webp",piergarden:"./assets/icons/piergarden.webp",lighthouse:"./assets/icons/lighthouse.webp",ferris:"./assets/icons/ferris.webp",windmill:"./assets/icons/windmill.webp",castle:"./assets/icons/castle.webp",cathedral:"./assets/icons/cathedral.webp",colosseum:"./assets/icons/colosseum.webp",eiffel:"./assets/icons/eiffel.webp",pagoda:"./assets/icons/pagoda.webp",carousel:"./assets/icons/carousel.webp",observatory:"./assets/icons/observatory.webp",clocktower:"./assets/icons/clocktower.webp",triumph:"./assets/icons/triumph.webp",pyramid:"./assets/icons/pyramid.webp",temple:"./assets/icons/temple.webp",palace:"./assets/icons/palace.webp",greenhouse:"./assets/icons/greenhouse.webp",opera:"./assets/icons/opera.webp",arena:"./assets/icons/arena.webp",globe:"./assets/icons/globe.webp",balloon:"./assets/icons/balloon.webp",leaning:"./assets/icons/leaning.webp",sailtower:"./assets/icons/sailtower.webp",bay_spruce:"./assets/icons/bay_spruce.webp",bay_lichen:"./assets/icons/bay_lichen.webp",bay_fjords:"./assets/icons/bay_fjords.webp",bay_log:"./assets/icons/bay_log.webp",bay_stilts:"./assets/icons/bay_stilts.webp",bay_hutong:"./assets/icons/bay_hutong.webp",bay_lanterns:"./assets/icons/bay_lanterns.webp",bay_crane:"./assets/icons/bay_crane.webp",bay_bamboo:"./assets/icons/bay_bamboo.webp",bay_sloped:"./assets/icons/bay_sloped.webp",bay_aegean:"./assets/icons/bay_aegean.webp",bay_cliff:"./assets/icons/bay_cliff.webp",bay_riad:"./assets/icons/bay_riad.webp",bay_trulli:"./assets/icons/bay_trulli.webp",bay_hacienda:"./assets/icons/bay_hacienda.webp",bay_deco:"./assets/icons/bay_deco.webp",bay_helix:"./assets/icons/bay_helix.webp",bay_skywalk:"./assets/icons/bay_skywalk.webp",bay_terrace:"./assets/icons/bay_terrace.webp",bay_capsule:"./assets/icons/bay_capsule.webp",bay_acorn:"./assets/icons/bay_acorn.webp",bay_treeloft:"./assets/icons/bay_treeloft.webp",bay_honey:"./assets/icons/bay_honey.webp",bay_catloft:"./assets/icons/bay_catloft.webp",bay_shoe:"./assets/icons/bay_shoe.webp",bay_ramen:"./assets/icons/bay_ramen.webp",bay_boba:"./assets/icons/bay_boba.webp",bay_sushi:"./assets/icons/bay_sushi.webp",bay_tapas:"./assets/icons/bay_tapas.webp",bay_diner:"./assets/icons/bay_diner.webp",bay_glaze:"./assets/icons/bay_glaze.webp",bay_macaron:"./assets/icons/bay_macaron.webp",bay_cacao:"./assets/icons/bay_cacao.webp",bay_crepe:"./assets/icons/bay_crepe.webp",bay_melon:"./assets/icons/bay_melon.webp",bay_cuckoo:"./assets/icons/bay_cuckoo.webp",bay_pottery:"./assets/icons/bay_pottery.webp",bay_perfume:"./assets/icons/bay_perfume.webp",bay_camera:"./assets/icons/bay_camera.webp",bay_looms:"./assets/icons/bay_looms.webp",bay_musicbox:"./assets/icons/bay_musicbox.webp",bay_barber:"./assets/icons/bay_barber.webp",bay_pet:"./assets/icons/bay_pet.webp",bay_kite:"./assets/icons/bay_kite.webp",bay_lanes:"./assets/icons/bay_lanes.webp",bay_spice:"./assets/icons/bay_spice.webp",bay_boatshop:"./assets/icons/bay_boatshop.webp",bay_bloom:"./assets/icons/bay_bloom.webp",bay_camp:"./assets/icons/bay_camp.webp",bay_bathhotel:"./assets/icons/bay_bathhotel.webp",bay_cable:"./assets/icons/bay_cable.webp",bay_airport:"./assets/icons/bay_airport.webp",bay_tram:"./assets/icons/bay_tram.webp",bay_metro:"./assets/icons/bay_metro.webp",bay_charge:"./assets/icons/bay_charge.webp",bay_animal:"./assets/icons/bay_animal.webp",bay_dentist:"./assets/icons/bay_dentist.webp",bay_artschool:"./assets/icons/bay_artschool.webp",bay_robots:"./assets/icons/bay_robots.webp",bay_seaschool:"./assets/icons/bay_seaschool.webp",bay_tennis:"./assets/icons/bay_tennis.webp",bay_rinks:"./assets/icons/bay_rinks.webp",bay_boulder:"./assets/icons/bay_boulder.webp",bay_dive:"./assets/icons/bay_dive.webp",bay_dojo:"./assets/icons/bay_dojo.webp",bay_wind:"./assets/icons/bay_wind.webp",bay_tidal:"./assets/icons/bay_tidal.webp",bay_link:"./assets/icons/bay_link.webp",bay_desalt:"./assets/icons/bay_desalt.webp",bay_sorting:"./assets/icons/bay_sorting.webp",bay_shadow:"./assets/icons/bay_shadow.webp",bay_reef:"./assets/icons/bay_reef.webp",bay_weather:"./assets/icons/bay_weather.webp",bay_rescue:"./assets/icons/bay_rescue.webp",bay_nursery:"./assets/icons/bay_nursery.webp",bay_riverhall:"./assets/icons/bay_riverhall.webp",bay_drumgate:"./assets/icons/bay_drumgate.webp",bay_lotus:"./assets/icons/bay_lotus.webp",bay_palms:"./assets/icons/bay_palms.webp",bay_copperhall:"./assets/icons/bay_copperhall.webp",bay_aqua:"./assets/icons/bay_aqua.webp",bay_chairs:"./assets/icons/bay_chairs.webp",bay_galleon:"./assets/icons/bay_galleon.webp",bay_cups:"./assets/icons/bay_cups.webp",bay_circus:"./assets/icons/bay_circus.webp",bay_drop:"./assets/icons/bay_drop.webp",bay_airship:"./assets/icons/bay_airship.webp",bay_orbit:"./assets/icons/bay_orbit.webp",bay_atlas:"./assets/icons/bay_atlas.webp",bay_pearl:"./assets/icons/bay_pearl.webp",bay_crown:"./assets/icons/bay_crown.webp",bay_halo:"./assets/icons/bay_halo.webp",bay_sails:"./assets/icons/bay_sails.webp",bay_glacier:"./assets/icons/bay_glacier.webp",bay_organ:"./assets/icons/bay_organ.webp",bay_book:"./assets/icons/bay_book.webp",bay_canal:"./assets/icons/bay_canal.webp",bay_bridge:"./assets/icons/bay_bridge.webp",bay_luna:"./assets/icons/bay_luna.webp",bay_lotuslight:"./assets/icons/bay_lotuslight.webp",avenue:"./assets/icons/avenue.webp",brickwalk:"./assets/icons/brickwalk.webp",mosaic:"./assets/icons/mosaic.webp",starlane:"./assets/icons/starlane.webp",gingko:"./assets/icons/gingko.webp",redmaple:"./assets/icons/redmaple.webp",jacaranda:"./assets/icons/jacaranda.webp",cocopair:"./assets/icons/cocopair.webp",willow:"./assets/icons/willow.webp",sunflowers:"./assets/icons/sunflowers.webp",lavender:"./assets/icons/lavender.webp",hydrangea:"./assets/icons/hydrangea.webp",wisteria:"./assets/icons/wisteria.webp",glowbrook:"./assets/icons/glowbrook.webp",gaslamp:"./assets/icons/gaslamp.webp",swan:"./assets/icons/swan.webp",palacelamp:"./assets/icons/palacelamp.webp",pearls:"./assets/icons/pearls.webp",moonlamp:"./assets/icons/moonlamp.webp",lilylamp:"./assets/icons/lilylamp.webp",seaglass:"./assets/icons/seaglass.webp",bay_windchime:"./assets/icons/bay_windchime.webp",bay_lemonsoda:"./assets/icons/bay_lemonsoda.webp",bay_gullpost:"./assets/icons/bay_gullpost.webp",bay_tidalorrery:"./assets/icons/bay_tidalorrery.webp",link_wild_clinic:"./assets/icons/link_wild_clinic.webp",link_wild_meadow:"./assets/icons/link_wild_meadow.webp",link_wild_tidal:"./assets/icons/link_wild_tidal.webp",link_wild_surge:"./assets/icons/link_wild_surge.webp",link_wild_ember:"./assets/icons/link_wild_ember.webp",link_wild_glacier:"./assets/icons/link_wild_glacier.webp",link_wild_dream:"./assets/icons/link_wild_dream.webp",link_wild_stone:"./assets/icons/link_wild_stone.webp",link_wild_nest:"./assets/icons/link_wild_nest.webp",link_wild_shade:"./assets/icons/link_wild_shade.webp",link_wild_orchard:"./assets/icons/link_wild_orchard.webp",link_wild_egg:"./assets/icons/link_wild_egg.webp",link_wild_lab:"./assets/icons/link_wild_lab.webp",link_wild_mart:"./assets/icons/link_wild_mart.webp",link_wild_dojo:"./assets/icons/link_wild_dojo.webp",link_wild_park:"./assets/icons/link_wild_park.webp",link_wild_coral:"./assets/icons/link_wild_coral.webp",link_wild_rally:"./assets/icons/link_wild_rally.webp",link_wild_safari:"./assets/icons/link_wild_safari.webp",link_wild_breeze:"./assets/icons/link_wild_breeze.webp",link_wild_spring:"./assets/icons/link_wild_spring.webp",link_wild_express:"./assets/icons/link_wild_express.webp",link_wild_aura:"./assets/icons/link_wild_aura.webp",link_wild_festival:"./assets/icons/link_wild_festival.webp",link_wild_league:"./assets/icons/link_wild_league.webp",link_ki_tourney:"./assets/icons/link_ki_tourney.webp",link_ki_summit:"./assets/icons/link_ki_summit.webp",link_ki_turtle:"./assets/icons/link_ki_turtle.webp",link_ki_sacred:"./assets/icons/link_ki_sacred.webp",link_ki_pillar:"./assets/icons/link_ki_pillar.webp",link_ki_cloud:"./assets/icons/link_ki_cloud.webp",link_ki_bamboo:"./assets/icons/link_ki_bamboo.webp",link_ki_flame:"./assets/icons/link_ki_flame.webp",link_ki_gate:"./assets/icons/link_ki_gate.webp",link_ki_bell:"./assets/icons/link_ki_bell.webp",link_ki_serpent:"./assets/icons/link_ki_serpent.webp",link_ki_noodle:"./assets/icons/link_ki_noodle.webp",link_ki_hour:"./assets/icons/link_ki_hour.webp",link_ki_west:"./assets/icons/link_ki_west.webp",link_ki_gravity:"./assets/icons/link_ki_gravity.webp",link_ki_dome:"./assets/icons/link_ki_dome.webp",link_ki_shuttle:"./assets/icons/link_ki_shuttle.webp",link_ki_radar:"./assets/icons/link_ki_radar.webp",link_ki_monorail:"./assets/icons/link_ki_monorail.webp",link_ki_senzu:"./assets/icons/link_ki_senzu.webp",link_ki_fruit:"./assets/icons/link_ki_fruit.webp",link_ki_arena:"./assets/icons/link_ki_arena.webp",link_ki_desert:"./assets/icons/link_ki_desert.webp",link_ki_jade:"./assets/icons/link_ki_jade.webp",link_ki_wish:"./assets/icons/link_ki_wish.webp",link_hero_arc:"./assets/icons/link_hero_arc.webp",link_hero_web:"./assets/icons/link_hero_web.webp",link_hero_sanctum:"./assets/icons/link_hero_sanctum.webp",link_hero_shield:"./assets/icons/link_hero_shield.webp",link_hero_gamma:"./assets/icons/link_hero_gamma.webp",link_hero_bifrost:"./assets/icons/link_hero_bifrost.webp",link_hero_palace:"./assets/icons/link_hero_palace.webp",link_hero_storm:"./assets/icons/link_hero_storm.webp",link_hero_panther:"./assets/icons/link_hero_panther.webp",link_hero_quantum:"./assets/icons/link_hero_quantum.webp",link_hero_academy:"./assets/icons/link_hero_academy.webp",link_hero_optic:"./assets/icons/link_hero_optic.webp",link_hero_claw:"./assets/icons/link_hero_claw.webp",link_hero_portal:"./assets/icons/link_hero_portal.webp",link_hero_hovertower:"./assets/icons/link_hero_hovertower.webp",link_hero_orbit:"./assets/icons/link_hero_orbit.webp",link_hero_rescue:"./assets/icons/link_hero_rescue.webp",link_hero_wasp:"./assets/icons/link_hero_wasp.webp",link_hero_sea:"./assets/icons/link_hero_sea.webp",link_hero_press:"./assets/icons/link_hero_press.webp",link_hero_gauntlet:"./assets/icons/link_hero_gauntlet.webp",link_hero_redroom:"./assets/icons/link_hero_redroom.webp",link_hero_pump:"./assets/icons/link_hero_pump.webp",link_hero_signal:"./assets/icons/link_hero_signal.webp",link_hero_assemble:"./assets/icons/link_hero_assemble.webp",link_orbit_twin:"./assets/icons/link_orbit_twin.webp",link_orbit_market:"./assets/icons/link_orbit_market.webp",link_orbit_moisture:"./assets/icons/link_orbit_moisture.webp",link_orbit_cantina:"./assets/icons/link_orbit_cantina.webp",link_orbit_pit:"./assets/icons/link_orbit_pit.webp",link_orbit_junker:"./assets/icons/link_orbit_junker.webp",link_orbit_mesa:"./assets/icons/link_orbit_mesa.webp",link_orbit_canopy:"./assets/icons/link_orbit_canopy.webp",link_orbit_council:"./assets/icons/link_orbit_council.webp",link_orbit_order:"./assets/icons/link_orbit_order.webp",link_orbit_kyber:"./assets/icons/link_orbit_kyber.webp",link_orbit_imperial:"./assets/icons/link_orbit_imperial.webp",link_orbit_cloud:"./assets/icons/link_orbit_cloud.webp",link_orbit_tundra:"./assets/icons/link_orbit_tundra.webp",link_orbit_droid:"./assets/icons/link_orbit_droid.webp",link_orbit_fleet:"./assets/icons/link_orbit_fleet.webp",link_orbit_signal:"./assets/icons/link_orbit_signal.webp",link_orbit_relay:"./assets/icons/link_orbit_relay.webp",link_orbit_reactor:"./assets/icons/link_orbit_reactor.webp",link_orbit_moon:"./assets/icons/link_orbit_moon.webp",link_orbit_prism:"./assets/icons/link_orbit_prism.webp",link_orbit_ring:"./assets/icons/link_orbit_ring.webp",link_orbit_outpost:"./assets/icons/link_orbit_outpost.webp",link_orbit_royal:"./assets/icons/link_orbit_royal.webp",link_orbit_capital:"./assets/icons/link_orbit_capital.webp",link_realm_shire:"./assets/icons/link_realm_shire.webp",link_realm_orchard:"./assets/icons/link_realm_orchard.webp",link_realm_mill:"./assets/icons/link_realm_mill.webp",link_realm_inn:"./assets/icons/link_realm_inn.webp",link_realm_brew:"./assets/icons/link_realm_brew.webp",link_realm_haven:"./assets/icons/link_realm_haven.webp",link_realm_goldwood:"./assets/icons/link_realm_goldwood.webp",link_realm_swan:"./assets/icons/link_realm_swan.webp",link_realm_moon:"./assets/icons/link_realm_moon.webp",link_realm_grey:"./assets/icons/link_realm_grey.webp",link_realm_white:"./assets/icons/link_realm_white.webp",link_realm_mark:"./assets/icons/link_realm_mark.webp",link_realm_fort:"./assets/icons/link_realm_fort.webp",link_realm_watch:"./assets/icons/link_realm_watch.webp",link_realm_fire:"./assets/icons/link_realm_fire.webp",link_realm_gate:"./assets/icons/link_realm_gate.webp",link_realm_forge:"./assets/icons/link_realm_forge.webp",link_realm_treasure:"./assets/icons/link_realm_treasure.webp",link_realm_lake:"./assets/icons/link_realm_lake.webp",link_realm_isengard:"./assets/icons/link_realm_isengard.webp",link_realm_crater:"./assets/icons/link_realm_crater.webp",link_realm_veil:"./assets/icons/link_realm_veil.webp",link_realm_ranger:"./assets/icons/link_realm_ranger.webp",link_realm_rune:"./assets/icons/link_realm_rune.webp",link_realm_crown:"./assets/icons/link_realm_crown.webp",link_shinobi_leaf:"./assets/icons/link_shinobi_leaf.webp",link_shinobi_gate:"./assets/icons/link_shinobi_gate.webp",link_shinobi_ramen:"./assets/icons/link_shinobi_ramen.webp",link_shinobi_academy:"./assets/icons/link_shinobi_academy.webp",link_shinobi_scroll:"./assets/icons/link_shinobi_scroll.webp",link_shinobi_smith:"./assets/icons/link_shinobi_smith.webp",link_shinobi_exam:"./assets/icons/link_shinobi_exam.webp",link_shinobi_target:"./assets/icons/link_shinobi_target.webp",link_shinobi_sand:"./assets/icons/link_shinobi_sand.webp",link_shinobi_mist:"./assets/icons/link_shinobi_mist.webp",link_shinobi_cloud:"./assets/icons/link_shinobi_cloud.webp",link_shinobi_stone:"./assets/icons/link_shinobi_stone.webp",link_shinobi_rain:"./assets/icons/link_shinobi_rain.webp",link_shinobi_healer:"./assets/icons/link_shinobi_healer.webp",link_shinobi_tea:"./assets/icons/link_shinobi_tea.webp",link_shinobi_bath:"./assets/icons/link_shinobi_bath.webp",link_shinobi_fan:"./assets/icons/link_shinobi_fan.webp",link_shinobi_moon:"./assets/icons/link_shinobi_moon.webp",link_shinobi_summon:"./assets/icons/link_shinobi_summon.webp",link_shinobi_anbu:"./assets/icons/link_shinobi_anbu.webp",link_shinobi_bamboo:"./assets/icons/link_shinobi_bamboo.webp",link_shinobi_signal:"./assets/icons/link_shinobi_signal.webp",link_shinobi_forest:"./assets/icons/link_shinobi_forest.webp",link_shinobi_puppet:"./assets/icons/link_shinobi_puppet.webp",link_shinobi_kage:"./assets/icons/link_shinobi_kage.webp",link_nba_la:"./assets/icons/link_nba_la.webp",link_nba_boston:"./assets/icons/link_nba_boston.webp",link_nba_ny:"./assets/icons/link_nba_ny.webp",link_nba_bay:"./assets/icons/link_nba_bay.webp",link_nba_chicago:"./assets/icons/link_nba_chicago.webp",link_nba_miami:"./assets/icons/link_nba_miami.webp",link_nba_dallas:"./assets/icons/link_nba_dallas.webp",link_nba_houston:"./assets/icons/link_nba_houston.webp",link_nba_denver:"./assets/icons/link_nba_denver.webp",link_nba_phoenix:"./assets/icons/link_nba_phoenix.webp",link_nba_toronto:"./assets/icons/link_nba_toronto.webp",link_nba_brooklyn:"./assets/icons/link_nba_brooklyn.webp",link_nba_philly:"./assets/icons/link_nba_philly.webp",link_nba_atlanta:"./assets/icons/link_nba_atlanta.webp",link_nba_milwaukee:"./assets/icons/link_nba_milwaukee.webp",link_nba_portland:"./assets/icons/link_nba_portland.webp",link_nba_sac:"./assets/icons/link_nba_sac.webp",link_nba_indy:"./assets/icons/link_nba_indy.webp",link_nba_memphis:"./assets/icons/link_nba_memphis.webp",link_nba_orlando:"./assets/icons/link_nba_orlando.webp",link_nba_minn:"./assets/icons/link_nba_minn.webp",link_nba_okc:"./assets/icons/link_nba_okc.webp",link_nba_spurs:"./assets/icons/link_nba_spurs.webp",link_nba_utah:"./assets/icons/link_nba_utah.webp",link_nba_pacific:"./assets/icons/link_nba_pacific.webp"};var Z5="./assets/cover.webp";var j5="./assets/sunbay.mp3";var K5="sunbay.music.volume",_f=new Audio;_f.loop=!0;var e6=!1,Sl=30;try{let t=Number(localStorage.getItem(K5)??30);Number.isInteger(t)&&t>=0&&t<=100&&(Sl=t)}catch{}function p1(){if(e6=!0,_f.volume=Sl/100,!Sl||document.hidden){_f.pause();return}_f.src||(_f.src=j5),_f.paused&&_f.play().catch(()=>{})}document.addEventListener("visibilitychange",()=>{e6&&p1()});function t6(){return`<label class="musicLevel">\u80CC\u666F\u97F3\u4E50<input aria-label="\u80CC\u666F\u97F3\u4E50\u97F3\u91CF" type="range" min="0" max="100" value="${Sl}"><output>${Sl}%</output></label>`}function n6(){$e("#ui").addEventListener("input",t=>{if(t.target.matches(".musicLevel input")){Sl=t.target.valueAsNumber,t.target.nextElementSibling.value=Sl+"%";try{localStorage.setItem(K5,String(Sl))}catch{}p1()}})}function i6(){$e("#hud").hidden=!0;let t=document.createElement("section");t.id="launch",t.setAttribute("aria-label","\u6674\u6E7E\u5C0F\u9547"),t.innerHTML=`<img alt="\u6674\u6E7E\u5C0F\u9547" src="${Z5}">
 <div class="launchOptions">
 ${mn("new",on("Plus",26)+"\u65B0\u7684\u6E38\u620F","\u65B0\u7684\u6E38\u620F","begin")}
 ${mn("load",on("BookOpen",24)+"\u8F7D\u5165\u5B58\u6863","\u8F7D\u5165\u5B58\u6863","resume")}
 ${mn("settings",on("Settings",19)+"\u8BBE\u7F6E","\u8BBE\u7F6E","")}
 ${mn("help",on("HelpCircle",19)+"\u64CD\u4F5C\u6307\u5357","\u64CD\u4F5C\u6307\u5357","")}
 </div>`,$e("#modal").before(t)}var ns=$e("#game"),ws=!!1,Nt=Q5(),y1=!!Nt;Nt??(Nt=qm());var as,zn="",qr="",rs=0,Zr=null,eo=0,ss=null,Vn=null,Ds=null,v1=!1,vf=[],au=[],r6,x1=!0,l6=Ba+"graphics.pedestrians";try{jm(Number(localStorage.getItem(l6)??2))}catch{}var f6=Ba+"graphics.keepSharp";try{rm(localStorage.getItem(f6)!=="false")}catch{}var Sf=(t,e,n)=>Math.max(e,Math.min(n,t)),Lr=(t,e=1550)=>{let n=$e("#toast");n.textContent=t,n.hidden=!1,clearTimeout(r6),r6=setTimeout(()=>n.hidden=!0,e)},Tl;function Uc(t=0){if(!(Nt.sound===!1||!window.AudioContext))try{Tl??(Tl=new AudioContext),Tl.state==="suspended"&&Tl.resume();for(let[e,n]of[[520],[590,790,990],[303,216],[784,988,1174,1568],[659,784,988,1175,988,784,880,988],[523,659,784,1047,1175,1047,784,659,523]][t].entries()){let i=Tl.createOscillator(),r=Tl.createGain(),a=Tl.currentTime+e*(t>=4?.154:.073);i.frequency.value=n,i.type="sine",r.gain.setValueAtTime(1e-4,a),r.gain.exponentialRampToValueAtTime(.042,a+.009),r.gain.exponentialRampToValueAtTime(1e-4,a+(t?.24:.113)),i.connect(r).connect(Tl.destination),i.start(a),i.stop(a+.3)}}catch{}}function Uo(){if(!ws){Nt.view={...nn};try{localStorage.setItem(V2,JSON.stringify(Nt)),x1=!0}catch{x1&&Lr("\u6D4F\u89C8\u5668\u65E0\u6CD5\u5B58\u6863\uFF0C\u8BF7\u5728\u8BBE\u7F6E\u4E2D\u5BFC\u51FA\u8FDB\u5EA6",3200),x1=!1}}}function Z2(){as=P5(Nt.list),Zm(Nt.list,as,zn==="move"?ss:null),c6(),Uo()}function c6(){$e("#townname").textContent=Nt.name,bf(Nt)}function j2(t=[],e=[]){let n={add:t,remove:e};d6(n),vf.push(n),vf.length>70&&vf.shift(),au=[],K2()}function d6(t,e=!1){let n=e?t.remove:t.add,i=new Set(e?t.add:t.remove);Nt.list=Nt.list.filter(r=>!i.has(r)).concat(n),Z2()}function X2(t=!1){let e=t?au:vf,n=t?vf:au;if(!e.length)return;let i=e[e.length-1];Ts(),d6(i,!t),n.push(e.pop()),K2(),Lr(t?"\u5DF2\u91CD\u505A":"\u5DF2\u64A4\u9500")}function K2(){$e("#history").innerHTML=(vf.length?mn("undo",on("Undo2"),"\u64A4\u9500"):"")+(au.length?mn("redo",on("Redo2"),"\u91CD\u505A"):"")}function G2(t,e){let n=$e('[data-act="'+t+'"]'),i=document.getElementById(n.getAttribute("aria-controls"));i.inert=e,n.setAttribute("aria-expanded",String(!e)),n.title=n.ariaLabel=(e?"\u5C55\u5F00":"\u6536\u8D77")+(t==="dock"?"\u5EFA\u9020\u680F":"\u4FA7\u8FB9\u680F")}function gf(t="",e=null,n=null){t&&$e("#buildTools").inert&&G2("dock",!1),Mh();let i=zn==="move";zn=t,Zr=e,ss=n,eo=n?.r||0,Ds=null,qr=e?.cat||(zn==="erase"?"bulldoze":""),ns.classList.toggle("build",["erase","build","move"].includes(zn)),ko(),(i||t==="move")&&Zm(Nt.list,as,t==="move"?n:null),m1!==ns.classList.contains("build")&&(m1=!m1,Lx(+m1)),io()}var m1=!1;function Ts(){Ks(),gf(),$e("#modal").innerHTML=""}var As=()=>Zr?.cat==="road",u6=Pc.green.filter(t=>t.lamp),h6=Ba+"catalog.onlyLamps",Tf=!1,ru=!1;try{ru=localStorage.getItem(h6)==="true"}catch{}var p6=Ba+"catalog.crossover",A1={all:Pc.crossover};for(let t of Object.keys(Yh))A1[t]=Pc.crossover.filter(e=>e.theme===t);var kc="all";try{let t=localStorage.getItem(p6);Object.hasOwn(A1,t)&&(kc=t)}catch{}function no(){return qr==="crossover"?"crossover."+kc:qr==="green"&&ru?"lamps":qr}function lu(){return qr==="crossover"?A1[kc]:no()==="lamps"?u6:Pc[qr]}function Yy(){return'<div class="themes" role="group" aria-label="\u8054\u52A8\u4E3B\u9898">'+Object.entries({all:"\u5168\u90E8",...Yh}).map(([e,n])=>`<button data-act="theme-${e}" aria-pressed="${kc===e}">${n}</button>`).join("")+"</div>"}function Y2(t){gf("shop"),qr=t,Tf=!1,rs=yh(no(),lu()),io()}function $2(t){let e=lu(),n=gh(no()),i=Math.ceil(e.length/n);rs=(t+i)%i,hm(no(),e[rs*n]),Tf=!1,io()}function io(){let t=$e("#tray");for(let e of document.querySelectorAll(".category"))e.classList.toggle("active",e.dataset.act===qr);if(zn==="shop"&&qr){let e=lu(),n=gh(no()),i=Math.ceil(e.length/n);rs=Sf(rs,0,i-1);let r=Array.from({length:n},(p,m)=>e[rs*n+m]);e.length<n&&(r=r.slice(0,e.length));let a=no()==="lamps",s=qr==="green"?mn("lamps",a?"\u5168\u90E8\u7EFF\u5316":on("Lightbulb",15)+"\u8DEF\u706F "+u6.length,a?"\u67E5\u770B\u5168\u90E8\u7EFF\u5316":"\u53EA\u770B\u8DEF\u706F","lamps-btn"):"",o=i>1?mn("pages",rs+1+" / "+i,"\u9009\u62E9\u9875\u7801","count"):'<span class="count"></span>',l=Tf?'<div class="sheetpages">'+Array.from({length:i},(p,m)=>mn("sheet-"+m,m+1,"\u7B2C "+(m+1)+" \u9875",m===rs?"active":"")).join("")+"</div>":"",f=r.map(p=>p?`<button class="pick${p.id===zx(no())?" recent":""}" data-act="pick-${p.id}" title="${p.name} \xB7 ${p.w}\xD7${p.d}"><img draggable="false" alt="" src="${O2[p.id]}"><small class="footprint">${p.w}\xD7${p.d}</small><b>${p.name}</b></button>`:"<div></div>").join(""),u=mn("prev",on("ChevronLeft",28,3),"\u4E0A\u4E00\u9875","pagebtn"),h=mn("next",on("ChevronRight",28,3),"\u4E0B\u4E00\u9875","pagebtn");t.innerHTML=`<div class="tray"><div class="heading">${a?"\u8DEF\u706F":Cc[qr]}<small>\u5171 ${e.length} \u79CD</small>${s}${qr==="crossover"?Yy():""}${o}${c1}</div>${l}<div class="picker" ${Tf?"hidden":""}>${i>1?u:""}<div class="page">${f}</div>${i>1?h:""}</div></div>`}else if(zn==="erase")t.innerHTML='<div class="tabrow"><div class="label"><b>\u62C6\u9664\u6A21\u5F0F</b><span>\u70B9\u51FB\u5EFA\u7B51\u3001\u9053\u8DEF\u6216\u7EFF\u5316\u5373\u53EF\u79FB\u9664</span></div>'+mn("done","\u5B8C\u6210","\u9000\u51FA\u62C6\u9664","primary")+"</div>";else if(Zr){let e=Zr,[n,i]=vs(e,eo),r=zn==="inspect",a=zn==="move",s=r?(Yh[e.theme]||Cc[e.cat])+" \xB7 "+n+"\xD7"+i:a?"\u9009\u62E9\u65B0\u4F4D\u7F6E \xB7 "+n+"\xD7"+i:As()?"\u6309\u4F4F\u62D6\u52A8\u94FA\u8DEF\uFF0C\u8DE8\u6C34\u81EA\u52A8\u67B6\u6865":"\u9009\u62E9\u7A7A\u5730 \xB7 "+n+"\xD7"+i,o=As()?"":mn("turn",on("RotateCw",19)+"<em>\u65CB\u8F6C</em>","\u65CB\u8F6C R","action"),l=r?mn("move",on("Move",18)+"<em>\u642C\u8FC1</em>","\u642C\u8FC1","action")+mn("delete",on("Trash2",18)+"<em>\u62C6\u9664</em>","\u62C6\u9664","danger"):"",f=Ds&&!r&&!As()?mn("solid",on("Check",20)+"\u653E\u7F6E","\u786E\u8BA4\u653E\u7F6E","primary"):"";t.innerHTML=`<div class="tabrow"><img src="${O2[e.id]}" alt=""><div class="label"><b>${a?"\u642C\u8FC1 \xB7 ":""}${e.name}</b><span>${s}</span></div>${o+l+f+c1}</div>`}else t.innerHTML=""}var su=new vi;oa.add(su);var m6=new zi(1,1).rotateX(-To),Wy=new ad(m6),x6=["#62fd98","#ff6750","#ffe25b"].map((t,e)=>new ta({color:t,transparent:!0,opacity:e===2?.26:.52,depthTest:!1,depthWrite:!1})),Jy=x6.map(t=>new Jf({color:t.color,transparent:!0,depthTest:!1,depthWrite:!1})),Al=null,W2="",z2=new Map;function Qy(t){if(!z2.has(t)){let e=t.clone();e.uniforms=t.uniforms,e.depthTest=!0,e.depthFunc=po,e.uniforms={...t.uniforms,preview:{value:1}},e.vertexShader=e.vertexShader.replace("gl_Position=projectionMatrix*viewMatrix*p;","gl_Position=projectionMatrix*viewMatrix*p; gl_Position.z-=.085;"),e.fragmentShader=e.fragmentShader.replace("gl_FragColor=vec4(c,1.);","gl_FragColor=vec4(mix(c,vec3(.89,1.,.89),.12),1.);"),z2.set(t,e)}return z2.get(t)}function ko(){W2="",su.clear()}function b1(t,e){let[n,i]=vs(Nn[t.id],t.r),r=new Tn(m6,x6[e]);r.position.set(t.x+(n-1)/2,.043,t.z+(i-1)/2),r.scale.set(n*.995,1,i*.995),r.renderOrder=6,su.add(r);let a=new td(Wy,Jy[e]);a.position.copy(r.position),a.scale.copy(r.scale),a.renderOrder=7,su.add(a)}function J2(t,e){let n=new cd;n.setFromCamera(new cn(t/innerWidth*2-1,1-e/innerHeight*2),Vr);let r=n.intersectObjects(Array.from(Jd.values()),!1)[0]?.object.userData.p;if(!r){let a=wo(t,e);r=as.get(Jr(Math.round(a.x),Math.round(a.z)))}return r}function e3(t,e){let n=wo(t,e),[i,r]=Zr?vs(Zr,eo):[1,1];return{x:Math.round(n.x-(i-1)*.5),z:Math.round(n.z-(r-1)*.5),id:Zr?.id,r:eo}}function b6(t){return(Vn?.road?q5(Vn.p,t):[t]).map(({x:e,z:n})=>({x:e,z:n,r:0,id:Zr.id}))}function ou(t,e){if(zn==="erase"){let r=J2(t,e);ko(),r&&b1(r,1);return}if(!["build","move"].includes(zn))return;let n=e3(t,e),i=[n.x,n.z,n.id,n.r,Vn?.p.x,Vn?.p.z].join(".");if(i!==W2)if(ko(),W2=i,As()&&zn==="build")for(let r of b6(n))b1(r,gl(r,as)?1:0);else{let r=gl(n,as,ss);b1(n,r?1:0),(!Al||Al.userData.id!==Zr.id)&&(Al=ph(Zr,As()?5:0),Al.userData.id=Zr.id,Al.traverse(o=>{o.isMesh&&(o.material=Qy(o.material))}));let[a,s]=vs(Zr,eo);Al.position.set(n.x+(a-1)/2,.08,n.z+(s-1)/2),Al.rotation.y=To*eo,r||su.add(Al)}}function _6(t){gf("inspect",Nn[t.id],t),b1(t,2),Ox(t.id,Jd.get(t),Uc)}function M6(t){t&&(zn!=="erase"&&Ts(),j2([],[t]),ko(),Uc(2),Lr("\u5DF2\u62C6\u9664 "+Nn[t.id].name))}function Q2(t,e){let n=zn==="move",i=e3(t,e),r=[],a=[];if(As()&&!n){for(let s of b6(i)){let o=gl(s,as);if(o){Lr(o+"\uFF0C\u8BF7\u6362\u4E00\u6761\u8DEF\u7EBF");return}let l=as.get(Jr(s.x,s.z));l?.id!==s.id&&(l&&a.push(l),r.push(s))}if(!r.length){Lr("\u8FD9\u91CC\u5DF2\u94FA\u597D\u9053\u8DEF");return}}else{let s=gl(i,as,ss);if(s){Lr(s);return}let o=as.get(Jr(i.x,i.z));if(n&&o&&o!==ss&&As()){Lr("\u8FD9\u91CC\u5DF2\u6709\u9053\u8DEF");return}n&&a.push(ss),r.push(i)}j2(r,a),ko(),Uc(1),Lr((n?"\u5DF2\u642C\u8FC1 ":As()?"\u5DF2\u94FA\u8BBE "+r.length+" \u683C":"\u5DF2\u5EFA\u9020 ")+Zr.name),n?Ts():Ds&&(Ds=null,io())}function g6(){if(!(!Zr||As()))if(eo=(eo+1)%4,zn==="inspect"){let t={...ss,r:eo};if(gl(t,as,ss)){eo=ss.r,Lr("\u65CB\u8F6C\u7A7A\u95F4\u4E0D\u8DB3\uFF0C\u8BF7\u5148\u642C\u8FC1");return}j2([t],[ss]),_6(t),Uc(1)}else io(),ko(),S1&&ou(...S1)}var Qr=(t,e,n,i="action")=>mn(t,(n?on(n,18):"")+e,e,i),to=(...t)=>'<div class="row">'+t.join("")+"</div>",Ss=(t,e)=>'<div class="stat"><span>'+t+"</span><b>"+e+"</b></div>",is=t=>"<p>"+t+"</p>";function fu(t,e){$e("#modal").innerHTML=`<div class="panel" role="dialog" aria-label="${t}"><div class="heading">${t}${c1}</div>${e}</div>`}function qy(){fu("\u8F7D\u5165\u5B58\u6863",(y1?'<p id="savedTown"></p>'+to(Qr("continue","\u7EE7\u7EED\u6E38\u620F","Play","primary")):is("\u5F53\u524D\u6D4F\u89C8\u5668\u8FD8\u6CA1\u6709\u81EA\u52A8\u5B58\u6863\u3002"))+to(Qr("import","\u4ECE JSON \u6587\u4EF6\u8F7D\u5165","Upload","subtle"))+(h1()?to(Qr("previous","\u8F7D\u5165\u65E7\u7248\u5E03\u5C40","RotateCw","subtle")):"")),y1&&($e("#savedTown").textContent=Nt.name+" \xB7 "+F2(Nt)+" \xB7 "+Nt.list.length+" \u4E2A\u653E\u7F6E\u9879")}function a6(){fu("\u5C0F\u9547\u8BBE\u7F6E",t6()+to(Qr("help","\u64CD\u4F5C\u6307\u5357","HelpCircle","subtle"),Qr("audio",Nt.sound===!1?"\u97F3\u6548\u5DF2\u5173":"\u97F3\u6548\u5DF2\u5F00",Nt.sound===!1?"VolumeOff":"Volume2","subtle"))+(ws?"":to(Qr("clock","\u65F6\u95F4\u4E0E\u5149\u7167","Sun"),Qr("blank","\u65B0\u5EFA\u7A7A\u5730","TreePine","subtle")))+`<button class="clarity" data-act="clarity" role="switch" aria-checked="${Ao}" aria-label="\u62D6\u52A8\u65F6\u4FDD\u6301\u9AD8\u6E05" aria-describedby="clarityTip">
   <span>\u62D6\u52A8\u65F6\u4FDD\u6301\u9AD8\u6E05<small id="clarityTip">\u5E73\u79FB\u3001\u7F29\u653E\u548C\u65CB\u8F6C\u65F6\u4FDD\u6301\u539F\u753B\u8D28\u3002\u82E5\u6709\u5361\u987F\uFF0C\u53EF\u5173\u95ED\u6B64\u9879\u3002</small></span>
   <span class="track" aria-hidden="true"><span>\u5F00</span><span>\u5173</span></span>
 </button><section class="crowd" role="group" aria-label="\u52A8\u6001\u884C\u4EBA">
   <b>\u52A8\u6001\u884C\u4EBA</b><small id="crowdTip">\u94FA\u4E24\u683C\u76F8\u8FDE\u7684\u9053\u8DEF\uFF0C\u884C\u4EBA\u5C31\u4F1A\u51FA\u73B0\u3002</small>
   <div>${["\u5173\u95ED","\u7A00\u758F","\u6807\u51C6","\u70ED\u95F9"].map((t,e)=>'<button aria-pressed="'+(e===mf)+'" data-act="crowd-'+e+'">'+t+"</button>").join("")}</div>
 </section>`+(ws?"":"<hr>"+Ss("\u5C0F\u9547\u5B58\u6863",x1?"\u5DF2\u5728\u672C\u673A\u81EA\u52A8\u4FDD\u5B58":"\u81EA\u52A8\u4FDD\u5B58\u4E0D\u53EF\u7528")+to(Qr("export","\u5BFC\u51FA\u5B58\u6863","Download","subtle"),Qr("import","\u5BFC\u5165\u5B58\u6863","Upload","subtle"))+(h1()?to(Qr("previous","\u8F7D\u5165\u65E7\u7248\u5E03\u5C40","RotateCw","subtle")):"")+is("\u81EA\u52A8\u5B58\u6863\u53EA\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u4E2D\u3002\u66F4\u6362\u8BBE\u5907\u6216\u6D4F\u89C8\u5668\u524D\uFF0C\u8BF7\u5148\u5BFC\u51FA\u5B58\u6863\u3002")))}function Zy(){fu("\u64CD\u4F5C\u6307\u5357",Ss("\u79FB\u52A8\u89C6\u89D2","\u62D6\u52A8\u5730\u56FE / WASD")+Ss("\u7F29\u653E","\u6EDA\u8F6E / \u53CC\u6307\u7F29\u653E")+Ss("\u65CB\u8F6C\u89C6\u89D2","Q\u3001E / \u53F3\u952E\u62D6\u52A8")+Ss("\u5EFA\u7B51\u64CD\u4F5C","\u70B9\u51FB\u5DF2\u5EFA\u9020\u7684\u5EFA\u7B51")+Ss("\u65CB\u8F6C\u5EFA\u7B51","\u6309 R \u6216\u70B9\u51FB\u65CB\u8F6C")+Ss("\u64A4\u9500\u64CD\u4F5C","Ctrl + Z")+Ss("\u53D6\u6D88\u9009\u62E9","Esc / \u53F3\u952E")+is("\u70B9\u8857\u666F\u4E0A\u65B9\u7684\u7EA2\u62AB\u98CE\u8FDB\u5165\u300C\u7956\u56FD\u4EBA\u6A21\u5F0F\u300D\u3002\u62D6\u52A8\u73AF\u987E\uFF0CWASD \u98DE\u884C\uFF0C\u7A7A\u683C\u4E0A\u5347\u3001C \u4E0B\u964D\u3001Shift \u52A0\u901F\u3002\u4E5F\u53EF\u4EE5\u957F\u6309\u5C4F\u5E55\u6309\u94AE\u6216\u70B9\u51FB\u5C0F\u5730\u56FE\u98DE\u5F80\u76EE\u6807\u3002\u6309 Esc \u8FD4\u56DE\u3002")+is("\u5C06\u53F3\u4FA7\u5C0F\u4EBA\u62D6\u5230\u9AD8\u4EAE\u7684\u9053\u8DEF\u6216\u6865\u9762\u4E0A\uFF0C\u6216\u5148\u70B9\u5C0F\u4EBA\u518D\u70B9\u9053\u8DEF\u3002\u8FDB\u5165\u8857\u666F\u540E\u62D6\u52A8\u73AF\u987E\uFF0C\u70B9\u51FB\u8DEF\u9762\u6216\u5C0F\u5730\u56FE\u4E0A\u7684\u9053\u8DEF\u81EA\u52A8\u884C\u8D70\uFF0C\u4E5F\u53EF\u4EE5\u7528 WASD \u79FB\u52A8\uFF0C\u65B9\u5411\u952E\u5DE6\u53F3\u8F6C\u8EAB\u3002\u6309 Esc \u6216\u70B9\u4E0B\u65B9\u7684\u300C\u9000\u51FA\u8857\u666F\u300D\u8FD4\u56DE\u3002")+is("\u300C\u8054\u52A8\u300D\u6536\u5F55 175 \u680B\u4E3B\u9898\u5EFA\u7B51\uFF0C\u70B9\u4E3B\u9898\u540D\u53EF\u5355\u72EC\u6D4F\u89C8\u3002\u5404\u5206\u7C7B\u5206\u522B\u8BB0\u4F4F\u4E0A\u6B21\u6D4F\u89C8\u7684\u9875\u7801\u3002\u70B9\u9875\u7801\u53EF\u4EE5\u76F4\u63A5\u8DF3\u9875\u3002\u8BD5\u7740\u70B9\u4E00\u4E0B\u5EFA\u597D\u7684\u516B\u97F3\u76D2\u7434\u884C\uFF0C\u542C\u542C\u5B83\u7684\u56DE\u5E94\u3002")+is("\u70B9\u51FB\u5E95\u90E8\u5206\u7C7B\u6311\u9009\u5EFA\u7B51\u3002\u7EFF\u8272\u533A\u57DF\u53EF\u4EE5\u653E\u7F6E\uFF0C\u7EA2\u8272\u533A\u57DF\u5DF2\u88AB\u5360\u7528\u6216\u8D85\u51FA\u9646\u5730\u3002\u624B\u673A\u4E0A\u5148\u70B9\u9009\u5730\u5757\uFF0C\u518D\u70B9\u300C\u653E\u7F6E\u300D\u3002")+is("\u884C\u4EBA\u4F1A\u6CBF\u76F8\u8FDE\u7684\u9053\u8DEF\u548C\u6865\u9762\u6563\u6B65\u3002\u6253\u5F00\u8BBE\u7F6E\u53EF\u8C03\u8282\u4EBA\u6D41\u5BC6\u5EA6\uFF0C\u9009\u62E9\u300C\u5173\u95ED\u300D\u53EF\u9690\u85CF\u884C\u4EBA\u3002")+is("\u5728\u300C\u7EFF\u5316\u300D\u91CC\u70B9\u300C\u8DEF\u706F\u300D\u53EF\u67E5\u770B 8 \u79CD\u706F\u3002\u65E5\u843D\u540E\u8DEF\u706F\u4F1A\u9010\u6E10\u4EAE\u8D77\u3002\u70B9\u4FA7\u8FB9\u680F\u91CC\u7684\u65F6\u949F\uFF0C\u62D6\u52A8\u300C\u8DEF\u706F\u4EAE\u5EA6\u300D\u8C03\u8282\u591C\u666F\u3002")+is("\u9009\u62E9\u9053\u8DEF\u540E\u6309\u4F4F\u62D6\u52A8\uFF0C\u53EF\u4EE5\u4E00\u6B21\u94FA\u597D\u591A\u683C\uFF0C\u7ECF\u8FC7\u6CB3\u6D41\u4F1A\u81EA\u52A8\u5EFA\u6865\u3002\u4FEE\u8DEF\u65F6\u53EF\u7528\u53F3\u952E\u6216\u53CC\u6307\u79FB\u52A8\u5730\u56FE\u3002")+to(ws?Qr("close","\u8FD4\u56DE\u4E3B\u83DC\u5355","ChevronLeft"):Qr("settings","\u8FD4\u56DE\u8BBE\u7F6E","ChevronLeft")))}function y6(t,e){let n=document.createElement("a");n.download=e,n.href=t,document.body.append(n),n.click(),n.remove()}function jy(t,e,n){let i=URL.createObjectURL(new Blob([t],{type:e}));y6(i,n),setTimeout(()=>URL.revokeObjectURL(i),5e3)}var yf=null;function _1(t){if(t==="imported"&&ws&&!y1){M1(yf);return}fu(t==="imported"?"\u5BFC\u5165\u5C0F\u9547":"\u521B\u5EFA\u7A7A\u767D\u5C0F\u9547",is(t==="imported"?"\u8F7D\u5165\u9009\u4E2D\u7684\u5B58\u6863\u5C06\u8986\u76D6\u73B0\u5728\u7684\u5C0F\u9547\u3002":"\u65B0\u5EFA\u7A7A\u5730\u5C06\u6E05\u7A7A\u5F53\u524D\u5E03\u5C40\u3002\u6B64\u64CD\u4F5C\u65E0\u6CD5\u64A4\u9500\u3002")+is("\u60F3\u4FDD\u7559\u73B0\u5728\u7684\u5C0F\u9547\uFF0C\u53EF\u4EE5\u5148\u5BFC\u51FA\u4E00\u4EFD\u5B58\u6863\u3002")+to(Qr("export","\u5148\u5BFC\u51FA\u5B58\u6863","Download","subtle"),Qr("confirm-"+t,"\u786E\u8BA4\u66FF\u6362","Check","danger")))}function M1(t){ws&&(ws=!1,$e("#launch").remove(),$e("#hud").hidden=!1),yf=null,Ts(),Nt=t,vf=[],au=[],K2(),v6(),B2(Nt),Z2(),Lr("\u5C0F\u9547\u5DF2\u51C6\u5907\u597D")}function nu(t){if(!t||(Fc.picking&&Fc.cancel(),!["clock","exitClock","time","cycle"].includes(t.split("-")[0])&&$e("#skybox").firstChild&&Ks(),ws&&$e("#modal").firstChild&&["new","load"].includes(t)))return;if(p1(),t!=="audio"&&Uc(),Object.hasOwn(Cc,t)){if(qr===t&&["shop","erase"].includes(zn)){Ts();return}t==="bulldoze"?gf("erase"):Y2(t);return}let[e,n]=t.split("-");switch(e){case"sidebar":G2("sidebar",!$e("#townTools").inert);break;case"dock":zn&&zn!=="shop"&&Ts(),G2("dock",!$e("#buildTools").inert);break;case"close":case"done":$e("#modal").innerHTML?($e("#modal").innerHTML="",yf=null):Ts();break;case"pick":hm(no(),Nn[n],!0),gf("build",Nn[n]);break;case"turn":g6();break;case"prev":$2(rs-1);break;case"next":$2(rs+1);break;case"theme":if(qr!=="crossover"||!Object.hasOwn(A1,n))return;kc=n;try{localStorage.setItem(p6,kc)}catch{}Y2("crossover");break;case"lamps":ru=!ru;try{localStorage.setItem(h6,String(ru))}catch{}Tf=!1,rs=yh(no(),lu()),io();break;case"pages":Tf=!Tf,io();break;case"sheet":$2(Number(n));break;case"move":gf("move",Zr,ss);break;case"delete":M6(ss);break;case"solid":Ds&&Q2(...Ds);break;case"undo":X2();break;case"redo":X2(!0);break;case"origin":t3();break;case"clock":$e("#modal").innerHTML&&($e("#modal").innerHTML=""),$e("#skybox").firstChild||gf(),z5(Nt,Uo);break;case"exitClock":Ks();break;case"time":H2(Nt,Number(n)),Uo();break;case"cycle":Nt.light=n,bf(Nt),Uo();break;case"new":y1?_1("blank"):M1(Nt);break;case"load":qy();break;case"continue":M1(Nt);break;case"settings":a6();break;case"crowd":jm(Number(n)),document.querySelectorAll(".crowd button").forEach((i,r)=>i.setAttribute("aria-pressed",String(r===mf)));try{localStorage.setItem(l6,String(mf))}catch{Lr("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u4FDD\u5B58\u884C\u4EBA\u8BBE\u7F6E\uFF0C\u672C\u6B21\u6E38\u73A9\u4ECD\u7136\u6709\u6548")}break;case"clarity":rm(!Ao),$e(".clarity").setAttribute("aria-checked",String(Ao));try{localStorage.setItem(f6,String(Ao))}catch{Lr("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u4FDD\u5B58\u753B\u8D28\u8BBE\u7F6E\uFF0C\u672C\u6B21\u6E38\u73A9\u4ECD\u7136\u6709\u6548")}break;case"town":{let i={road:0,green:0,build:0};for(let r of Nt.list){let a=Nn[r.id].cat;i[a==="road"||a==="green"?a:"build"]++}fu("\u5C0F\u9547\u4FE1\u606F",Ss("\u5EFA\u7B51",f1(i.build)+" \u680B")+Ss("\u7EFF\u5316\u4E0E\u666F\u89C2",f1(i.green)+" \u5904")+Ss("\u9053\u8DEF",f1(i.road)+" \u683C")+is("\u5C0F\u9547\u540D\u79F0")+'<input id="name" maxlength="10" aria-label="\u5C0F\u9547\u540D\u79F0">'+to(Qr("rename","\u4FDD\u5B58\u540D\u79F0","Check","primary"))),$e("#name").value=Nt.name,$e("#name").select();break}case"rename":{let i=$e("#name").value.trim();if(!i){Lr("\u8BF7\u8F93\u5165\u5C0F\u9547\u540D\u79F0");return}Nt.name=i,Uo(),c6(),nu("close");break}case"audio":Nt.sound=Nt.sound===!1,Uc(),Uo(),a6();break;case"help":Zy();break;case"photo":Ts(),v1=!0,$e("#hud").hidden=!0,$e("#capture").hidden=!1;break;case"photoexit":v1=!1,$e("#hud").hidden=!1,$e("#capture").hidden=!0;break;case"shot":cm(),y6(ns.toDataURL("image/png"),Nt.name+"-"+F2(Nt).replace(":","-")+".png");break;case"export":jy(JSON.stringify(Nt),"application/json",Nt.name+"-\u5B58\u6863.json");break;case"import":$e("#file").click();break;case"blank":_1(e);break;case"previous":yf=h1(),yf?_1("imported"):Lr("\u627E\u4E0D\u5230\u65E7\u7248\u5B58\u6863");break;case"confirm":M1(n==="imported"?yf:{...qm(),sound:Nt.sound});break}}function v6(){Nt.view?(Object.assign(nn,Nt.view),Af()):t3()}function t3(){let t=Nt.list[0],e=t&&!Nt.list.some(n=>Math.abs(n.x)<7&&Math.abs(n.z)<7)?t:{x:0,z:0};Object.assign(nn,{x:e.x,z:e.z+.54,angle:.641,pitch:.69,span:innerWidth<innerHeight?Math.min(19,11.8*innerHeight/innerWidth):13.3}),Af()}function Af(t=!1){nn.x=Sf(nn.x,-24,24),nn.z=Sf(nn.z,-25,13),nn.span=Sf(nn.span,4,39),bh(t),Ds&&(Ds=null,io()),zn!=="inspect"&&ko()}function g1(t,e=innerWidth/2,n=innerHeight/2,i=!1){let r=wo(e,n);nn.span=Sf(nn.span*t,4,39),bh(i);let a=wo(e,n);nn.x+=r.x-a.x,nn.z+=r.z-a.z,Af(i)}function Ky(t){nn.angle+=t,Af()}var S1=null,wl=new Map,Mf=null,T1=!1;function ev(t){if($e("#skybox").firstChild&&Ks(),t.button>2)return;wl.size||(T1=!1),ns.setPointerCapture(t.pointerId);let e=t.clientX,n=t.clientY;if(wl.set(t.pointerId,{x:e,y:n}),wl.size>1){Vn=null,T1=!0,Mf=S6();return}let i=t.button===0&&zn==="build"&&As();Vn={x:e,y:n,oldX:e,oldY:n,road:i,p:e3(e,n),moved:!1,button:t.button,mode:zn},i&&ou(e,n)}function S6(){let[t,e]=wl.values();return{d:Math.max(3,Math.hypot(t.x-e.x,t.y-e.y)),x:(t.x+e.x)/2,y:(t.y+e.y)/2}}function q2(t,e,n,i){let r=wo(n,i),a=wo(t,e);nn.x+=r.x-a.x,nn.z+=r.z-a.z,Af(!0)}function tv(t){let e=t.clientX,n=t.clientY;if(S1=[e,n],wl.has(t.pointerId)&&wl.set(t.pointerId,{x:e,y:n}),wl.size>=2){let i=S6();Mf&&(g1(Mf.d/i.d,i.x,i.y,!0),q2(i.x,i.y,Mf.x,Mf.y)),Mf=i;return}if(!Vn){t.pointerType!=="touch"&&!T1&&ou(e,n);return}if(Math.hypot(e-Vn.x,n-Vn.y)>5&&(Vn.moved=!0),Vn.road){ou(e,n);return}Vn.moved&&(Vn.button===2&&zn!=="build"?(nn.angle-=(e-Vn.oldX)*.007,nn.pitch=Sf(nn.pitch+(n-Vn.oldY)*.005,.42,1.27),Af(!0)):q2(e,n,Vn.oldX,Vn.oldY),Vn.oldX=e,Vn.oldY=n)}function s6(t){if(wl.delete(t.pointerId),T1||t.type==="pointercancel"||!Vn||Vn.mode!==zn){Vn=null,Mf=null;return}let{clientX:e,clientY:n}=t;if(Vn.button===2&&!Vn.moved)Ts();else if(Vn.button===0&&!v1){if(Vn.road)Q2(e,n),ko();else if(!Vn.moved)if(zn==="erase")M6(J2(e,n));else if(zn==="move"||zn==="build")t.pointerType==="touch"&&!As()?(Ds=[e,n],S1=Ds,ou(e,n),io()):Q2(e,n);else{let i=J2(e,n);i?_6(i):Ts()}}Vn=null}function nv(){$e("#ui").addEventListener("click",t=>{let e=t.target.closest("button[data-act]");e?nu(e.dataset.act):t.target===$e("#modal")&&nu("close")}),$e("#file").onchange=async t=>{let e=t.target.files[0];if(e){try{yf=u1(JSON.parse(await e.text())),_1("imported")}catch{Lr("\u65E0\u6CD5\u8BFB\u53D6\u8FD9\u4EFD\u5B58\u6863\uFF0C\u8BF7\u68C0\u67E5\u6587\u4EF6")}t.target.value=""}},ns.oncontextmenu=t=>t.preventDefault(),ns.addEventListener("pointerdown",ev),ns.addEventListener("pointermove",tv),ns.addEventListener("pointerup",s6),ns.addEventListener("pointercancel",s6),ns.addEventListener("pointerleave",()=>{!Vn&&!Ds&&zn!=="inspect"&&ko()}),ns.addEventListener("wheel",t=>{t.preventDefault(),g1(Math.exp(Sf(t.deltaY,-180,180)*.00113),t.clientX,t.clientY,!0)},{passive:!1}),window.addEventListener("resize",()=>{zn==="shop"&&qr&&(rs=yh(no(),lu())),io(),Af()}),window.addEventListener("keydown",t=>{if(t.key==="Escape"){nu(v1?"photoexit":$e("#skybox").firstChild?"exitClock":"close");return}if(ws||t.target.type==="range"||Fc.active||Fc.picking)return;if($e("#modal").innerHTML){t.key==="Enter"&&$e("#name")&&!t.isComposing&&nu("rename");return}let e=t.key.toLowerCase();if((t.ctrlKey||t.metaKey)&&e==="z"){t.preventDefault(),X2(t.shiftKey);return}if(!(t.ctrlKey||t.metaKey||t.altKey)&&(e==="r"&&g6(),(e==="q"||e==="e")&&Ky(e==="q"?-To:To),(e==="+"||e==="=")&&g1(.86),e==="-"&&g1(1.17),e==="h"&&t3(),["a","d","s","w"].includes(e))){let n=innerHeight*.09;q2(e==="a"?n:e==="d"?-n:0,e==="w"?n:e==="s"?-n:0,0,0)}}),window.addEventListener("pagehide",Uo),document.addEventListener("visibilitychange",()=>{document.hidden&&Uo(),iu=0})}var iu=0,o6=3.8;function T6(t){if(requestAnimationFrame(T6),ws||document.hidden||t-iu<($a?50:15))return;let e=iu?Math.min(.5,(t-iu)/1e3):0;iu=t,o6+=e,$5(Nt,e,Uo),R5(o6,e),um(e),Fc.tick(e),cm()}B5();$e("#boot")?.remove();var Fc=W5({canvas:ns,getTown:()=>Nt,getBoard:()=>as,prepare:Ts,say:Lr,openRoads:()=>Y2("road")});nv();ws?(n6(),i6()):(v6(),B2(Nt),Z2());!1;requestAnimationFrame(T6);})();
