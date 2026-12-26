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
(()=>{var Fa="sunbay.";function l3(){let t=[];function e(n,i,r,a=0){t.push({id:n,x:i,z:r,r:a})}for(let n=-11;n<=6;n++)e("avenue",6,n),e("starlane",12,n),e("brickwalk",0,n);for(let n of[-11,3])for(let i=-11;i<=16;i++)i!==0&&i!==6&&i!==12&&e("mosaic",i,n);for(let[n,i]of["gaslamp","palacelamp","moonlamp","pearls","swan","lilylamp","seaglass","lamp"].entries()){let r=2-n*1.5;e(i,n%2?7:5,Math.round(r),n===4?1:0),e(i,n%2?11:13,Math.round(r),0),e(i,n%2?1:-1,Math.round(r),0)}for(let n of[5,7,11,13,-1,1])for(let i of[-10,-7,-4,-1,2])if(!t.some(r=>r.x===n&&r.z===i)){if(n===7&&i===-1){e("hydrangea",n,i);continue}if(n===7&&i===-4){e("gingko",n,i);continue}e(["jacaranda","redmaple","hydrangea","gingko","willow","sunflowers"][(i+10)/3],n,i)}for(let[n,i]of["icecream","toys","bakery","sweets","books","pizzeria"].entries())e(i,8,1-2*n,3),e(["florist","fruit","tea","boutique","bikes","musicshop"][n],3,1-2*n,1),e(i,14,1-2*n,3),e(["books","icecream","tea","fruit","toys","surf"][n],-3,1-2*n,1);for(let n of[1,3,8,13])e("glowbrook",n,4),e("cocopair",n,6),n!==8&&e("lavender",n,7);for(let n=0;n<6;n++)e("wisteria",2,-9+n*2,1);for(let n=0;n<6;n++)e("lavender",10,-9+n*2,1);for(let n of[5,7,11])e(n===5?"gaslamp":n===7?"palacelamp":"moonlamp",n,4),e("sunflowers",n,5);for(let n of[0,6,12])n===6&&e("willow",n+1,6),e("seaglass",n,7);return{hour:22,minute:0,light:"fixed",name:"\u661F\u5149\u82B1\u8857",list:t,sound:!1,view:{x:6,z:1,angle:.5,pitch:.7,span:8.2}}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var k3=0,ep=1,F3=2;var tp=1,B3=2,Ps=3,ho=0,Hr=1,Rs=2,_o=0,Ul=1,dd=2,np=3,ip=4,H3=5,zo=100,N3=101,V3=102,O3=103,$3=104,z3=200,X3=201,G3=202,Y3=203,Fu=204,Bu=205,W3=206,J3=207,Q3=208,q3=209,Z3=210,j3=211,K3=212,e4=213,t4=214,o0=0,Jf=1,l0=2,po=3,f0=4,c0=5,d0=6,u0=7,rp=0,n4=1,i4=2,Mo=0,r4=1,a4=2,s4=3,o4=4,l4=5,f4=6,c4=7;var ap=300,$l=301,zl=302,h0=303,p0=304,ud=306,Xo=1e3,$o=1001,Hu=1002,ea=1003,d4=1004;var hd=1005;var Zi=1006,m0=1007;var Ls=1008;var Is=1009,sp=1010,op=1011,Qf=1012,x0=1013,Us=1014,ds=1015,qf=1016,b0=1017,_0=1018,Xl=1020,lp=35902,fp=1021,cp=1022,na=1023,dp=1024,up=1025,Il=1026,kl=1027,Zf=1028,M0=1029,hp=1030,g0=1031;var y0=1033,pd=33776,md=33777,xd=33778,bd=33779,v0=35840,S0=35841,T0=35842,A0=35843,w0=36196,D0=37492,E0=37496,C0=37808,P0=37809,R0=37810,L0=37811,I0=37812,U0=37813,k0=37814,F0=37815,B0=37816,H0=37817,N0=37818,V0=37819,O0=37820,$0=37821,_d=36492,z0=36494,X0=36495,pp=36283,G0=36284,Y0=36285,W0=36286;var Yc=2300,Nu=2301,ku=2302,W1=2400,J1=2401,Q1=2402;var u4=3200,h4=3201;var p4=0,m4=1,go="",ya="srgb",Fl="srgb-linear",Wc="linear",Un="srgb";var Ll=7680;var q1=519,x4=512,b4=513,_4=514,Md=515,M4=516,g4=517,y4=518,v4=519,Z1=35044,J0=35048;var mp="300 es",Ds=2e3,Jc=2001;var mo=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(n);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},_r=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],f3=1234567,Vf=Math.PI/180,$f=180/Math.PI;function jf(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_r[t&255]+_r[t>>8&255]+_r[t>>16&255]+_r[t>>24&255]+"-"+_r[e&255]+_r[e>>8&255]+"-"+_r[e>>16&15|64]+_r[e>>24&255]+"-"+_r[n&63|128]+_r[n>>8&255]+"-"+_r[n>>16&255]+_r[n>>24&255]+_r[i&255]+_r[i>>8&255]+_r[i>>16&255]+_r[i>>24&255]).toLowerCase()}function ln(t,e,n){return Math.max(e,Math.min(n,t))}function xp(t,e){return(t%e+e)%e}function C6(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)}function P6(t,e,n){return t!==e?(n-t)/(e-t):0}function Gc(t,e,n){return(1-n)*t+n*e}function R6(t,e,n,i){return Gc(t,e,1-Math.exp(-n*i))}function L6(t,e=1){return e-Math.abs(xp(t,e*2)-e)}function I6(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function U6(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function k6(t,e){return t+Math.floor(Math.random()*(e-t+1))}function F6(t,e){return t+Math.random()*(e-t)}function B6(t){return t*(.5-Math.random())}function H6(t){t!==void 0&&(f3=t);let e=f3+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function N6(t){return t*Vf}function V6(t){return t*$f}function O6(t){return(t&t-1)===0&&t!==0}function $6(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function z6(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function X6(t,e,n,i,r){let a=Math.cos,s=Math.sin,o=a(n/2),l=s(n/2),f=a((e+i)/2),u=s((e+i)/2),h=a((e-i)/2),p=s((e-i)/2),m=a((i-e)/2),_=s((i-e)/2);switch(r){case"XYX":t.set(o*u,l*h,l*p,o*f);break;case"YZY":t.set(l*p,o*u,l*h,o*f);break;case"ZXZ":t.set(l*h,l*p,o*u,o*f);break;case"XZX":t.set(o*u,l*_,l*m,o*f);break;case"YXY":t.set(l*m,o*u,l*_,o*f);break;case"ZYZ":t.set(l*_,l*m,o*u,o*f);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Nf(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function kr(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var bp={DEG2RAD:Vf,RAD2DEG:$f,generateUUID:jf,clamp:ln,euclideanModulo:xp,mapLinear:C6,inverseLerp:P6,lerp:Gc,damp:R6,pingpong:L6,smoothstep:I6,smootherstep:U6,randInt:k6,randFloat:F6,randFloatSpread:B6,seededRandom:H6,degToRad:N6,radToDeg:V6,isPowerOfTwo:O6,ceilPowerOfTwo:$6,floorPowerOfTwo:z6,setQuaternionFromProperEuler:X6,normalize:kr,denormalize:Nf},cn=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=ln(this.x,e.x,n.x),this.y=ln(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=ln(this.x,e,n),this.y=ln(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ln(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(ln(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),r=Math.sin(n),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},It=class t{constructor(e,n,i,r,a,s,o,l,f){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,a,s,o,l,f)}set(e,n,i,r,a,s,o,l,f){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=n,u[4]=a,u[5]=l,u[6]=i,u[7]=s,u[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,a=this.elements,s=i[0],o=i[3],l=i[6],f=i[1],u=i[4],h=i[7],p=i[2],m=i[5],_=i[8],g=r[0],b=r[3],x=r[6],v=r[1],D=r[4],A=r[7],B=r[2],R=r[5],F=r[8];return a[0]=s*g+o*v+l*B,a[3]=s*b+o*D+l*R,a[6]=s*x+o*A+l*F,a[1]=f*g+u*v+h*B,a[4]=f*b+u*D+h*R,a[7]=f*x+u*A+h*F,a[2]=p*g+m*v+_*B,a[5]=p*b+m*D+_*R,a[8]=p*x+m*A+_*F,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],f=e[7],u=e[8];return n*s*u-n*o*f-i*a*u+i*o*l+r*a*f-r*s*l}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],f=e[7],u=e[8],h=u*s-o*f,p=o*l-u*a,m=f*a-s*l,_=n*h+i*p+r*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/_;return e[0]=h*g,e[1]=(r*f-u*i)*g,e[2]=(o*i-r*s)*g,e[3]=p*g,e[4]=(u*n-r*l)*g,e[5]=(r*a-o*n)*g,e[6]=m*g,e[7]=(i*l-f*n)*g,e[8]=(s*n-i*a)*g,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,a,s,o){let l=Math.cos(a),f=Math.sin(a);return this.set(i*l,i*f,-i*(l*s+f*o)+s+e,-r*f,r*l,-r*(-f*s+l*o)+o+n,0,0,1),this}scale(e,n){return this.premultiply(A1.makeScale(e,n)),this}rotate(e){return this.premultiply(A1.makeRotation(-e)),this}translate(e,n){return this.premultiply(A1.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},A1=new It;function _p(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Qc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function S4(){let t=Qc("canvas");return t.style.display="block",t}var c3={};function qo(t){t in c3||(c3[t]=!0,console.warn(t))}function T4(t,e,n){return new Promise(function(i,r){function a(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}function A4(t){let e=t.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function w4(t){let e=t.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var d3=new It().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),u3=new It().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function G6(){let t={enabled:!0,workingColorSpace:Fl,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===Un&&(r.r=uo(r.r),r.g=uo(r.g),r.b=uo(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Un&&(r.r=Of(r.r),r.g=Of(r.g),r.b=Of(r.b))),r},fromWorkingColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},toWorkingColorSpace:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===go?Wc:this.spaces[r].transfer},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Fl]:{primaries:e,whitePoint:i,transfer:Wc,toXYZ:d3,fromXYZ:u3,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ya},outputColorSpaceConfig:{drawingBufferColorSpace:ya}},[ya]:{primaries:e,whitePoint:i,transfer:Un,toXYZ:d3,fromXYZ:u3,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ya}}}),t}var bn=G6();function uo(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Of(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var wf,Vu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wf===void 0&&(wf=Qc("canvas")),wf.width=e.width,wf.height=e.height;let i=wf.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=wf}return n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=Qc("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=uo(a[s]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(uo(n[i]/255)*255):n[i]=uo(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Y6=0,zf=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Y6++}),this.uuid=jf(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(w1(r[s].image)):a.push(w1(r[s]))}else a=w1(r);i.url=a}return n||(e.images[this.uuid]=i),i}};function w1(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Vu.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var W6=0,Fr=class t extends mo{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=$o,r=$o,a=Zi,s=Ls,o=na,l=Is,f=t.DEFAULT_ANISOTROPY,u=go){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:W6++}),this.uuid=jf(),this.name="",this.source=new zf(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=o,this.internalFormat=null,this.type=l,this.offset=new cn(0,0),this.repeat=new cn(1,1),this.center=new cn(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new It,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ap)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xo:e.x=e.x-Math.floor(e.x);break;case $o:e.x=e.x<0?0:1;break;case Hu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xo:e.y=e.y-Math.floor(e.y);break;case $o:e.y=e.y<0?0:1;break;case Hu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Fr.DEFAULT_IMAGE=null;Fr.DEFAULT_MAPPING=ap;Fr.DEFAULT_ANISOTROPY=1;var Ii=class t{constructor(e=0,n=0,i=0,r=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*n+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*n+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*n+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,a,l=e.elements,f=l[0],u=l[4],h=l[8],p=l[1],m=l[5],_=l[9],g=l[2],b=l[6],x=l[10];if(Math.abs(u-p)<.01&&Math.abs(h-g)<.01&&Math.abs(_-b)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+g)<.1&&Math.abs(_+b)<.1&&Math.abs(f+m+x-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let D=(f+1)/2,A=(m+1)/2,B=(x+1)/2,R=(u+p)/4,F=(h+g)/4,V=(_+b)/4;return D>A&&D>B?D<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(D),r=R/i,a=F/i):A>B?A<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(A),i=R/r,a=V/r):B<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(B),i=F/a,r=V/a),this.set(i,r,a,n),this}let v=Math.sqrt((b-_)*(b-_)+(h-g)*(h-g)+(p-u)*(p-u));return Math.abs(v)<.001&&(v=1),this.x=(b-_)/v,this.y=(h-g)/v,this.z=(p-u)/v,this.w=Math.acos((f+m+x-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=ln(this.x,e.x,n.x),this.y=ln(this.y,e.y,n.y),this.z=ln(this.z,e.z,n.z),this.w=ln(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=ln(this.x,e,n),this.y=ln(this.y,e,n),this.z=ln(this.z,e,n),this.w=ln(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ln(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ou=class extends mo{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new Ii(0,0,e,n),this.scissorTest=!1,this.viewport=new Ii(0,0,e,n);let r={width:e,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let a=new Fr(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let r=Object.assign({},e.textures[n].image);this.textures[n].source=new zf(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ha=class extends Ou{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},qc=class extends Fr{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=ea,this.minFilter=ea,this.wrapR=$o,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $u=class extends Fr{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=ea,this.minFilter=ea,this.wrapR=$o,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xo=class{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,a,s,o){let l=i[r+0],f=i[r+1],u=i[r+2],h=i[r+3],p=a[s+0],m=a[s+1],_=a[s+2],g=a[s+3];if(o===0){e[n+0]=l,e[n+1]=f,e[n+2]=u,e[n+3]=h;return}if(o===1){e[n+0]=p,e[n+1]=m,e[n+2]=_,e[n+3]=g;return}if(h!==g||l!==p||f!==m||u!==_){let b=1-o,x=l*p+f*m+u*_+h*g,v=x>=0?1:-1,D=1-x*x;if(D>Number.EPSILON){let B=Math.sqrt(D),R=Math.atan2(B,x*v);b=Math.sin(b*R)/B,o=Math.sin(o*R)/B}let A=o*v;if(l=l*b+p*A,f=f*b+m*A,u=u*b+_*A,h=h*b+g*A,b===1-o){let B=1/Math.sqrt(l*l+f*f+u*u+h*h);l*=B,f*=B,u*=B,h*=B}}e[n]=l,e[n+1]=f,e[n+2]=u,e[n+3]=h}static multiplyQuaternionsFlat(e,n,i,r,a,s){let o=i[r],l=i[r+1],f=i[r+2],u=i[r+3],h=a[s],p=a[s+1],m=a[s+2],_=a[s+3];return e[n]=o*_+u*h+l*m-f*p,e[n+1]=l*_+u*p+f*h-o*m,e[n+2]=f*_+u*m+o*p-l*h,e[n+3]=u*_-o*h-l*p-f*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,f=o(i/2),u=o(r/2),h=o(a/2),p=l(i/2),m=l(r/2),_=l(a/2);switch(s){case"XYZ":this._x=p*u*h+f*m*_,this._y=f*m*h-p*u*_,this._z=f*u*_+p*m*h,this._w=f*u*h-p*m*_;break;case"YXZ":this._x=p*u*h+f*m*_,this._y=f*m*h-p*u*_,this._z=f*u*_-p*m*h,this._w=f*u*h+p*m*_;break;case"ZXY":this._x=p*u*h-f*m*_,this._y=f*m*h+p*u*_,this._z=f*u*_+p*m*h,this._w=f*u*h-p*m*_;break;case"ZYX":this._x=p*u*h-f*m*_,this._y=f*m*h+p*u*_,this._z=f*u*_-p*m*h,this._w=f*u*h+p*m*_;break;case"YZX":this._x=p*u*h+f*m*_,this._y=f*m*h+p*u*_,this._z=f*u*_-p*m*h,this._w=f*u*h-p*m*_;break;case"XZY":this._x=p*u*h-f*m*_,this._y=f*m*h-p*u*_,this._z=f*u*_+p*m*h,this._w=f*u*h+p*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],r=n[4],a=n[8],s=n[1],o=n[5],l=n[9],f=n[2],u=n[6],h=n[10],p=i+o+h;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(u-l)*m,this._y=(a-f)*m,this._z=(s-r)*m}else if(i>o&&i>h){let m=2*Math.sqrt(1+i-o-h);this._w=(u-l)/m,this._x=.25*m,this._y=(r+s)/m,this._z=(a+f)/m}else if(o>h){let m=2*Math.sqrt(1+o-i-h);this._w=(a-f)/m,this._x=(r+s)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+h-i-o);this._w=(s-r)/m,this._x=(a+f)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ln(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,r=e._y,a=e._z,s=e._w,o=n._x,l=n._y,f=n._z,u=n._w;return this._x=i*u+s*o+r*f-a*l,this._y=r*u+s*l+a*o-i*f,this._z=a*u+s*f+i*l-r*o,this._w=s*u-i*o-r*l-a*f,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+i*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-n;return this._w=m*s+n*this._w,this._x=m*i+n*this._x,this._y=m*r+n*this._y,this._z=m*a+n*this._z,this.normalize(),this}let f=Math.sqrt(l),u=Math.atan2(f,o),h=Math.sin((1-n)*u)/f,p=Math.sin(n*u)/f;return this._w=s*h+this._w*p,this._x=i*h+this._x*p,this._y=r*h+this._y*p,this._z=a*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(n),a*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(h3.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(h3.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*n+a[3]*i+a[6]*r,this.y=a[1]*n+a[4]*i+a[7]*r,this.z=a[2]*n+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*n+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*n+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*n+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*n+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let n=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,f=2*(s*r-o*i),u=2*(o*n-a*r),h=2*(a*i-s*n);return this.x=n+l*f+s*h-o*u,this.y=i+l*u+o*f-a*h,this.z=r+l*h+a*u-s*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r,this.y=a[1]*n+a[5]*i+a[9]*r,this.z=a[2]*n+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=ln(this.x,e.x,n.x),this.y=ln(this.y,e.y,n.y),this.z=ln(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=ln(this.x,e,n),this.y=ln(this.y,e,n),this.z=ln(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ln(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,r=e.y,a=e.z,s=n.x,o=n.y,l=n.z;return this.x=r*l-a*o,this.y=a*s-i*l,this.z=i*o-r*s,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return D1.copy(this).projectOnVector(e),this.sub(D1)}reflect(e){return this.sub(D1.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(ln(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},D1=new j,h3=new xo,cs=class{constructor(e=new j(1/0,1/0,1/0),n=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(os.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(os.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=os.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(n===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,os):os.fromBufferAttribute(a,s),os.applyMatrix4(e.matrixWorld),this.expandByPoint(os);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),du.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),du.copy(i.boundingBox)),du.applyMatrix4(e.matrixWorld),this.union(du)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,os),os.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hc),uu.subVectors(this.max,Hc),Df.subVectors(e.a,Hc),Ef.subVectors(e.b,Hc),Cf.subVectors(e.c,Hc),Fo.subVectors(Ef,Df),Bo.subVectors(Cf,Ef),El.subVectors(Df,Cf);let n=[0,-Fo.z,Fo.y,0,-Bo.z,Bo.y,0,-El.z,El.y,Fo.z,0,-Fo.x,Bo.z,0,-Bo.x,El.z,0,-El.x,-Fo.y,Fo.x,0,-Bo.y,Bo.x,0,-El.y,El.x,0];return!E1(n,Df,Ef,Cf,uu)||(n=[1,0,0,0,1,0,0,0,1],!E1(n,Df,Ef,Cf,uu))?!1:(hu.crossVectors(Fo,Bo),n=[hu.x,hu.y,hu.z],E1(n,Df,Ef,Cf,uu))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,os).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(os).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ao[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ao[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ao[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ao[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ao[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ao[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ao[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ao[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ao),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ao=[new j,new j,new j,new j,new j,new j,new j,new j],os=new j,du=new cs,Df=new j,Ef=new j,Cf=new j,Fo=new j,Bo=new j,El=new j,Hc=new j,uu=new j,hu=new j,Cl=new j;function E1(t,e,n,i,r){for(let a=0,s=t.length-3;a<=s;a+=3){Cl.fromArray(t,a);let o=r.x*Math.abs(Cl.x)+r.y*Math.abs(Cl.y)+r.z*Math.abs(Cl.z),l=e.dot(Cl),f=n.dot(Cl),u=i.dot(Cl);if(Math.max(-Math.max(l,f,u),Math.min(l,f,u))>o)return!1}return!0}var J6=new cs,Nc=new j,C1=new j,bo=class{constructor(e=new j,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):J6.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Nc.subVectors(e,this.center);let n=Nc.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Nc,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(C1.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Nc.copy(e.center).add(C1)),this.expandByPoint(Nc.copy(e.center).sub(C1))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},so=new j,P1=new j,pu=new j,Ho=new j,R1=new j,mu=new j,L1=new j,Xf=class{constructor(e=new j,n=new j(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,so)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=so.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(so.copy(this.origin).addScaledVector(this.direction,n),so.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){P1.copy(e).add(n).multiplyScalar(.5),pu.copy(n).sub(e).normalize(),Ho.copy(this.origin).sub(P1);let a=e.distanceTo(n)*.5,s=-this.direction.dot(pu),o=Ho.dot(this.direction),l=-Ho.dot(pu),f=Ho.lengthSq(),u=Math.abs(1-s*s),h,p,m,_;if(u>0)if(h=s*l-o,p=s*o-l,_=a*u,h>=0)if(p>=-_)if(p<=_){let g=1/u;h*=g,p*=g,m=h*(h+s*p+2*o)+p*(s*h+p+2*l)+f}else p=a,h=Math.max(0,-(s*p+o)),m=-h*h+p*(p+2*l)+f;else p=-a,h=Math.max(0,-(s*p+o)),m=-h*h+p*(p+2*l)+f;else p<=-_?(h=Math.max(0,-(-s*a+o)),p=h>0?-a:Math.min(Math.max(-a,-l),a),m=-h*h+p*(p+2*l)+f):p<=_?(h=0,p=Math.min(Math.max(-a,-l),a),m=p*(p+2*l)+f):(h=Math.max(0,-(s*a+o)),p=h>0?a:Math.min(Math.max(-a,-l),a),m=-h*h+p*(p+2*l)+f);else p=s>0?-a:a,h=Math.max(0,-(s*p+o)),m=-h*h+p*(p+2*l)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(P1).addScaledVector(pu,p),m}intersectSphere(e,n){so.subVectors(e.center,this.origin);let i=so.dot(this.direction),r=so.dot(so)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,a,s,o,l,f=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return f>=0?(i=(e.min.x-p.x)*f,r=(e.max.x-p.x)*f):(i=(e.max.x-p.x)*f,r=(e.min.x-p.x)*f),u>=0?(a=(e.min.y-p.y)*u,s=(e.max.y-p.y)*u):(a=(e.max.y-p.y)*u,s=(e.min.y-p.y)*u),i>s||a>r||((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),h>=0?(o=(e.min.z-p.z)*h,l=(e.max.z-p.z)*h):(o=(e.max.z-p.z)*h,l=(e.min.z-p.z)*h),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,so)!==null}intersectTriangle(e,n,i,r,a){R1.subVectors(n,e),mu.subVectors(i,e),L1.crossVectors(R1,mu);let s=this.direction.dot(L1),o;if(s>0){if(r)return null;o=1}else if(s<0)o=-1,s=-s;else return null;Ho.subVectors(this.origin,e);let l=o*this.direction.dot(mu.crossVectors(Ho,mu));if(l<0)return null;let f=o*this.direction.dot(R1.cross(Ho));if(f<0||l+f>s)return null;let u=-o*Ho.dot(L1);return u<0?null:this.at(u/s,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tn=class t{constructor(e,n,i,r,a,s,o,l,f,u,h,p,m,_,g,b){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,a,s,o,l,f,u,h,p,m,_,g,b)}set(e,n,i,r,a,s,o,l,f,u,h,p,m,_,g,b){let x=this.elements;return x[0]=e,x[4]=n,x[8]=i,x[12]=r,x[1]=a,x[5]=s,x[9]=o,x[13]=l,x[2]=f,x[6]=u,x[10]=h,x[14]=p,x[3]=m,x[7]=_,x[11]=g,x[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,r=1/Pf.setFromMatrixColumn(e,0).length(),a=1/Pf.setFromMatrixColumn(e,1).length(),s=1/Pf.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*a,n[5]=i[5]*a,n[6]=i[6]*a,n[7]=0,n[8]=i[8]*s,n[9]=i[9]*s,n[10]=i[10]*s,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(r),f=Math.sin(r),u=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){let p=s*u,m=s*h,_=o*u,g=o*h;n[0]=l*u,n[4]=-l*h,n[8]=f,n[1]=m+_*f,n[5]=p-g*f,n[9]=-o*l,n[2]=g-p*f,n[6]=_+m*f,n[10]=s*l}else if(e.order==="YXZ"){let p=l*u,m=l*h,_=f*u,g=f*h;n[0]=p+g*o,n[4]=_*o-m,n[8]=s*f,n[1]=s*h,n[5]=s*u,n[9]=-o,n[2]=m*o-_,n[6]=g+p*o,n[10]=s*l}else if(e.order==="ZXY"){let p=l*u,m=l*h,_=f*u,g=f*h;n[0]=p-g*o,n[4]=-s*h,n[8]=_+m*o,n[1]=m+_*o,n[5]=s*u,n[9]=g-p*o,n[2]=-s*f,n[6]=o,n[10]=s*l}else if(e.order==="ZYX"){let p=s*u,m=s*h,_=o*u,g=o*h;n[0]=l*u,n[4]=_*f-m,n[8]=p*f+g,n[1]=l*h,n[5]=g*f+p,n[9]=m*f-_,n[2]=-f,n[6]=o*l,n[10]=s*l}else if(e.order==="YZX"){let p=s*l,m=s*f,_=o*l,g=o*f;n[0]=l*u,n[4]=g-p*h,n[8]=_*h+m,n[1]=h,n[5]=s*u,n[9]=-o*u,n[2]=-f*u,n[6]=m*h+_,n[10]=p-g*h}else if(e.order==="XZY"){let p=s*l,m=s*f,_=o*l,g=o*f;n[0]=l*u,n[4]=-h,n[8]=f*u,n[1]=p*h+g,n[5]=s*u,n[9]=m*h-_,n[2]=_*h-m,n[6]=o*u,n[10]=g*h+p}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Q6,e,q6)}lookAt(e,n,i){let r=this.elements;return Ma.subVectors(e,n),Ma.lengthSq()===0&&(Ma.z=1),Ma.normalize(),No.crossVectors(i,Ma),No.lengthSq()===0&&(Math.abs(i.z)===1?Ma.x+=1e-4:Ma.z+=1e-4,Ma.normalize(),No.crossVectors(i,Ma)),No.normalize(),xu.crossVectors(Ma,No),r[0]=No.x,r[4]=xu.x,r[8]=Ma.x,r[1]=No.y,r[5]=xu.y,r[9]=Ma.y,r[2]=No.z,r[6]=xu.z,r[10]=Ma.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,a=this.elements,s=i[0],o=i[4],l=i[8],f=i[12],u=i[1],h=i[5],p=i[9],m=i[13],_=i[2],g=i[6],b=i[10],x=i[14],v=i[3],D=i[7],A=i[11],B=i[15],R=r[0],F=r[4],V=r[8],w=r[12],c=r[1],M=r[5],S=r[9],y=r[13],I=r[2],N=r[6],z=r[10],ee=r[14],W=r[3],ye=r[7],we=r[11],Pe=r[15];return a[0]=s*R+o*c+l*I+f*W,a[4]=s*F+o*M+l*N+f*ye,a[8]=s*V+o*S+l*z+f*we,a[12]=s*w+o*y+l*ee+f*Pe,a[1]=u*R+h*c+p*I+m*W,a[5]=u*F+h*M+p*N+m*ye,a[9]=u*V+h*S+p*z+m*we,a[13]=u*w+h*y+p*ee+m*Pe,a[2]=_*R+g*c+b*I+x*W,a[6]=_*F+g*M+b*N+x*ye,a[10]=_*V+g*S+b*z+x*we,a[14]=_*w+g*y+b*ee+x*Pe,a[3]=v*R+D*c+A*I+B*W,a[7]=v*F+D*M+A*N+B*ye,a[11]=v*V+D*S+A*z+B*we,a[15]=v*w+D*y+A*ee+B*Pe,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],f=e[13],u=e[2],h=e[6],p=e[10],m=e[14],_=e[3],g=e[7],b=e[11],x=e[15];return _*(+a*l*h-r*f*h-a*o*p+i*f*p+r*o*m-i*l*m)+g*(+n*l*m-n*f*p+a*s*p-r*s*m+r*f*u-a*l*u)+b*(+n*f*h-n*o*m-a*s*h+i*s*m+a*o*u-i*f*u)+x*(-r*o*u-n*l*h+n*o*p+r*s*h-i*s*p+i*l*u)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],f=e[7],u=e[8],h=e[9],p=e[10],m=e[11],_=e[12],g=e[13],b=e[14],x=e[15],v=h*b*f-g*p*f+g*l*m-o*b*m-h*l*x+o*p*x,D=_*p*f-u*b*f-_*l*m+s*b*m+u*l*x-s*p*x,A=u*g*f-_*h*f+_*o*m-s*g*m-u*o*x+s*h*x,B=_*h*l-u*g*l-_*o*p+s*g*p+u*o*b-s*h*b,R=n*v+i*D+r*A+a*B;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/R;return e[0]=v*F,e[1]=(g*p*a-h*b*a-g*r*m+i*b*m+h*r*x-i*p*x)*F,e[2]=(o*b*a-g*l*a+g*r*f-i*b*f-o*r*x+i*l*x)*F,e[3]=(h*l*a-o*p*a-h*r*f+i*p*f+o*r*m-i*l*m)*F,e[4]=D*F,e[5]=(u*b*a-_*p*a+_*r*m-n*b*m-u*r*x+n*p*x)*F,e[6]=(_*l*a-s*b*a-_*r*f+n*b*f+s*r*x-n*l*x)*F,e[7]=(s*p*a-u*l*a+u*r*f-n*p*f-s*r*m+n*l*m)*F,e[8]=A*F,e[9]=(_*h*a-u*g*a-_*i*m+n*g*m+u*i*x-n*h*x)*F,e[10]=(s*g*a-_*o*a+_*i*f-n*g*f-s*i*x+n*o*x)*F,e[11]=(u*o*a-s*h*a-u*i*f+n*h*f+s*i*m-n*o*m)*F,e[12]=B*F,e[13]=(u*g*r-_*h*r+_*i*p-n*g*p-u*i*b+n*h*b)*F,e[14]=(_*o*r-s*g*r-_*i*l+n*g*l+s*i*b-n*o*b)*F,e[15]=(s*h*r-u*o*r+u*i*l-n*h*l-s*i*p+n*o*p)*F,this}scale(e){let n=this.elements,i=e.x,r=e.y,a=e.z;return n[0]*=i,n[4]*=r,n[8]*=a,n[1]*=i,n[5]*=r,n[9]*=a,n[2]*=i,n[6]*=r,n[10]*=a,n[3]*=i,n[7]*=r,n[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),r=Math.sin(n),a=1-i,s=e.x,o=e.y,l=e.z,f=a*s,u=a*o;return this.set(f*s+i,f*o-r*l,f*l+r*o,0,f*o+r*l,u*o+i,u*l-r*s,0,f*l-r*o,u*l+r*s,a*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){let r=this.elements,a=n._x,s=n._y,o=n._z,l=n._w,f=a+a,u=s+s,h=o+o,p=a*f,m=a*u,_=a*h,g=s*u,b=s*h,x=o*h,v=l*f,D=l*u,A=l*h,B=i.x,R=i.y,F=i.z;return r[0]=(1-(g+x))*B,r[1]=(m+A)*B,r[2]=(_-D)*B,r[3]=0,r[4]=(m-A)*R,r[5]=(1-(p+x))*R,r[6]=(b+v)*R,r[7]=0,r[8]=(_+D)*F,r[9]=(b-v)*F,r[10]=(1-(p+g))*F,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){let r=this.elements,a=Pf.set(r[0],r[1],r[2]).length(),s=Pf.set(r[4],r[5],r[6]).length(),o=Pf.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],ls.copy(this);let f=1/a,u=1/s,h=1/o;return ls.elements[0]*=f,ls.elements[1]*=f,ls.elements[2]*=f,ls.elements[4]*=u,ls.elements[5]*=u,ls.elements[6]*=u,ls.elements[8]*=h,ls.elements[9]*=h,ls.elements[10]*=h,n.setFromRotationMatrix(ls),i.x=a,i.y=s,i.z=o,this}makePerspective(e,n,i,r,a,s,o=Ds){let l=this.elements,f=2*a/(n-e),u=2*a/(i-r),h=(n+e)/(n-e),p=(i+r)/(i-r),m,_;if(o===Ds)m=-(s+a)/(s-a),_=-2*s*a/(s-a);else if(o===Jc)m=-s/(s-a),_=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,r,a,s,o=Ds){let l=this.elements,f=1/(n-e),u=1/(i-r),h=1/(s-a),p=(n+e)*f,m=(i+r)*u,_,g;if(o===Ds)_=(s+a)*h,g=-2*h;else if(o===Jc)_=a*h,g=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*f,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=g,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},Pf=new j,ls=new Tn,Q6=new j(0,0,0),q6=new j(1,1,1),No=new j,xu=new j,Ma=new j,p3=new Tn,m3=new xo,Es=class t{constructor(e=0,n=0,i=0,r=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],f=r[5],u=r[9],h=r[2],p=r[6],m=r[10];switch(n){case"XYZ":this._y=Math.asin(ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(p,f),this._z=0);break;case"YXZ":this._x=Math.asin(-ln(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,f)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(ln(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-s,f)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ln(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,f));break;case"YZX":this._z=Math.asin(ln(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,f),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ln(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(p,f),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return p3.makeRotationFromQuaternion(e),this.setFromRotationMatrix(p3,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return m3.setFromEuler(this),this.setFromQuaternion(m3,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Es.DEFAULT_ORDER="XYZ";var Gf=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Z6=0,x3=new j,Rf=new xo,oo=new Tn,bu=new j,Vc=new j,j6=new j,K6=new xo,b3=new j(1,0,0),_3=new j(0,1,0),M3=new j(0,0,1),g3={type:"added"},eb={type:"removed"},Lf={type:"childadded",child:null},I1={type:"childremoved",child:null},Br=class t extends mo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Z6++}),this.uuid=jf(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new j,n=new Es,i=new xo,r=new j(1,1,1);function a(){i.setFromEuler(n,!1)}function s(){n.setFromQuaternion(i,void 0,!1)}n._onChange(a),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Tn},normalMatrix:{value:new It}}),this.matrix=new Tn,this.matrixWorld=new Tn,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Rf.setFromAxisAngle(e,n),this.quaternion.multiply(Rf),this}rotateOnWorldAxis(e,n){return Rf.setFromAxisAngle(e,n),this.quaternion.premultiply(Rf),this}rotateX(e){return this.rotateOnAxis(b3,e)}rotateY(e){return this.rotateOnAxis(_3,e)}rotateZ(e){return this.rotateOnAxis(M3,e)}translateOnAxis(e,n){return x3.copy(e).applyQuaternion(this.quaternion),this.position.add(x3.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(b3,e)}translateY(e){return this.translateOnAxis(_3,e)}translateZ(e){return this.translateOnAxis(M3,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oo.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?bu.copy(e):bu.set(e,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Vc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oo.lookAt(Vc,bu,this.up):oo.lookAt(bu,Vc,this.up),this.quaternion.setFromRotationMatrix(oo),r&&(oo.extractRotation(r.matrixWorld),Rf.setFromRotationMatrix(oo),this.quaternion.premultiply(Rf.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(g3),Lf.child=e,this.dispatchEvent(Lf),Lf.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(eb),I1.child=e,this.dispatchEvent(I1),I1.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oo.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oo.multiply(e.parent.matrixWorld)),e.applyMatrix4(oo),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(g3),Lf.child=e,this.dispatchEvent(Lf),Lf.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,n);if(s!==void 0)return s}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vc,e,j6),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vc,K6,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let f=0,u=l.length;f<u;f++){let h=l[f];a(e.shapes,h)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,f=this.material.length;l<f;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(n){let o=s(e.geometries),l=s(e.materials),f=s(e.textures),u=s(e.images),h=s(e.shapes),p=s(e.skeletons),m=s(e.animations),_=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),f.length>0&&(i.textures=f),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),p.length>0&&(i.skeletons=p),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=r,i;function s(o){let l=[];for(let f in o){let u=o[f];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Br.DEFAULT_UP=new j(0,1,0);Br.DEFAULT_MATRIX_AUTO_UPDATE=!0;Br.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fs=new j,lo=new j,U1=new j,fo=new j,If=new j,Uf=new j,y3=new j,k1=new j,F1=new j,B1=new j,H1=new Ii,N1=new Ii,V1=new Ii,co=class t{constructor(e=new j,n=new j,i=new j){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),fs.subVectors(e,n),r.cross(fs);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,n,i,r,a){fs.subVectors(r,n),lo.subVectors(i,n),U1.subVectors(e,n);let s=fs.dot(fs),o=fs.dot(lo),l=fs.dot(U1),f=lo.dot(lo),u=lo.dot(U1),h=s*f-o*o;if(h===0)return a.set(0,0,0),null;let p=1/h,m=(f*l-o*u)*p,_=(s*u-o*l)*p;return a.set(1-m-_,_,m)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,fo)===null?!1:fo.x>=0&&fo.y>=0&&fo.x+fo.y<=1}static getInterpolation(e,n,i,r,a,s,o,l){return this.getBarycoord(e,n,i,r,fo)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,fo.x),l.addScaledVector(s,fo.y),l.addScaledVector(o,fo.z),l)}static getInterpolatedAttribute(e,n,i,r,a,s){return H1.setScalar(0),N1.setScalar(0),V1.setScalar(0),H1.fromBufferAttribute(e,n),N1.fromBufferAttribute(e,i),V1.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(H1,a.x),s.addScaledVector(N1,a.y),s.addScaledVector(V1,a.z),s}static isFrontFacing(e,n,i,r){return fs.subVectors(i,n),lo.subVectors(e,n),fs.cross(lo).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fs.subVectors(this.c,this.b),lo.subVectors(this.a,this.b),fs.cross(lo).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,a){return t.getInterpolation(e,this.a,this.b,this.c,n,i,r,a)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,r=this.b,a=this.c,s,o;If.subVectors(r,i),Uf.subVectors(a,i),k1.subVectors(e,i);let l=If.dot(k1),f=Uf.dot(k1);if(l<=0&&f<=0)return n.copy(i);F1.subVectors(e,r);let u=If.dot(F1),h=Uf.dot(F1);if(u>=0&&h<=u)return n.copy(r);let p=l*h-u*f;if(p<=0&&l>=0&&u<=0)return s=l/(l-u),n.copy(i).addScaledVector(If,s);B1.subVectors(e,a);let m=If.dot(B1),_=Uf.dot(B1);if(_>=0&&m<=_)return n.copy(a);let g=m*f-l*_;if(g<=0&&f>=0&&_<=0)return o=f/(f-_),n.copy(i).addScaledVector(Uf,o);let b=u*_-m*h;if(b<=0&&h-u>=0&&m-_>=0)return y3.subVectors(a,r),o=(h-u)/(h-u+(m-_)),n.copy(r).addScaledVector(y3,o);let x=1/(b+g+p);return s=g*x,o=p*x,n.copy(i).addScaledVector(If,s).addScaledVector(Uf,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},D4={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vo={h:0,s:0,l:0},_u={h:0,s:0,l:0};function O1(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var Kt=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=ya){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bn.toWorkingColorSpace(this,n),this}setRGB(e,n,i,r=bn.workingColorSpace){return this.r=e,this.g=n,this.b=i,bn.toWorkingColorSpace(this,r),this}setHSL(e,n,i,r=bn.workingColorSpace){if(e=xp(e,1),n=ln(n,0,1),i=ln(i,0,1),n===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+n):i+n-i*n,s=2*i-a;this.r=O1(s,a,e+1/3),this.g=O1(s,a,e),this.b=O1(s,a,e-1/3)}return bn.toWorkingColorSpace(this,r),this}setStyle(e,n=ya){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,n);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);if(s===6)return this.setHex(parseInt(a,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=ya){let i=D4[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=uo(e.r),this.g=uo(e.g),this.b=uo(e.b),this}copyLinearToSRGB(e){return this.r=Of(e.r),this.g=Of(e.g),this.b=Of(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ya){return bn.fromWorkingColorSpace(Mr.copy(this),e),Math.round(ln(Mr.r*255,0,255))*65536+Math.round(ln(Mr.g*255,0,255))*256+Math.round(ln(Mr.b*255,0,255))}getHexString(e=ya){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=bn.workingColorSpace){bn.fromWorkingColorSpace(Mr.copy(this),n);let i=Mr.r,r=Mr.g,a=Mr.b,s=Math.max(i,r,a),o=Math.min(i,r,a),l,f,u=(o+s)/2;if(o===s)l=0,f=0;else{let h=s-o;switch(f=u<=.5?h/(s+o):h/(2-s-o),s){case i:l=(r-a)/h+(r<a?6:0);break;case r:l=(a-i)/h+2;break;case a:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=f,e.l=u,e}getRGB(e,n=bn.workingColorSpace){return bn.fromWorkingColorSpace(Mr.copy(this),n),e.r=Mr.r,e.g=Mr.g,e.b=Mr.b,e}getStyle(e=ya){bn.fromWorkingColorSpace(Mr.copy(this),e);let n=Mr.r,i=Mr.g,r=Mr.b;return e!==ya?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Vo),this.setHSL(Vo.h+e,Vo.s+n,Vo.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Vo),e.getHSL(_u);let i=Gc(Vo.h,_u.h,n),r=Gc(Vo.s,_u.s,n),a=Gc(Vo.l,_u.l,n);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*n+a[3]*i+a[6]*r,this.g=a[1]*n+a[4]*i+a[7]*r,this.b=a[2]*n+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mr=new Kt;Kt.NAMES=D4;var tb=0,Go=class extends mo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tb++}),this.uuid=jf(),this.name="",this.type="Material",this.blending=Ul,this.side=ho,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fu,this.blendDst=Bu,this.blendEquation=zo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=po,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=q1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ll,this.stencilZFail=Ll,this.stencilZPass=Ll,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ul&&(i.blending=this.blending),this.side!==ho&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Fu&&(i.blendSrc=this.blendSrc),this.blendDst!==Bu&&(i.blendDst=this.blendDst),this.blendEquation!==zo&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==po&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==q1&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ll&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ll&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ll&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(n){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let r=n.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=n[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ta=class extends Go{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Es,this.combine=rp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var $i=new j,Mu=new cn,nb=0,Hi=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nb++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Z1,this.updateRanges=[],this.gpuType=ds,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Mu.fromBufferAttribute(this,n),Mu.applyMatrix3(e),this.setXY(n,Mu.x,Mu.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)$i.fromBufferAttribute(this,n),$i.applyMatrix3(e),this.setXYZ(n,$i.x,$i.y,$i.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)$i.fromBufferAttribute(this,n),$i.applyMatrix4(e),this.setXYZ(n,$i.x,$i.y,$i.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)$i.fromBufferAttribute(this,n),$i.applyNormalMatrix(e),this.setXYZ(n,$i.x,$i.y,$i.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)$i.fromBufferAttribute(this,n),$i.transformDirection(e),this.setXYZ(n,$i.x,$i.y,$i.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=Nf(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=kr(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Nf(n,this.array)),n}setX(e,n){return this.normalized&&(n=kr(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Nf(n,this.array)),n}setY(e,n){return this.normalized&&(n=kr(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Nf(n,this.array)),n}setZ(e,n){return this.normalized&&(n=kr(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Nf(n,this.array)),n}setW(e,n){return this.normalized&&(n=kr(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=kr(n,this.array),i=kr(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=kr(n,this.array),i=kr(i,this.array),r=kr(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,a){return e*=this.itemSize,this.normalized&&(n=kr(n,this.array),i=kr(i,this.array),r=kr(r,this.array),a=kr(a,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Z1&&(e.usage=this.usage),e}};var Zc=class extends Hi{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var jc=class extends Hi{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var yn=class extends Hi{constructor(e,n,i){super(new Float32Array(e),n,i)}},ib=0,Ba=new Tn,$1=new Br,kf=new j,ga=new cs,Oc=new cs,rr=new j,Ni=class t extends mo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ib++}),this.uuid=jf(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_p(e)?jc:Zc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new It().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ba.makeRotationFromQuaternion(e),this.applyMatrix4(Ba),this}rotateX(e){return Ba.makeRotationX(e),this.applyMatrix4(Ba),this}rotateY(e){return Ba.makeRotationY(e),this.applyMatrix4(Ba),this}rotateZ(e){return Ba.makeRotationZ(e),this.applyMatrix4(Ba),this}translate(e,n,i){return Ba.makeTranslation(e,n,i),this.applyMatrix4(Ba),this}scale(e,n,i){return Ba.makeScale(e,n,i),this.applyMatrix4(Ba),this}lookAt(e){return $1.lookAt(e),$1.updateMatrix(),this.applyMatrix4($1.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(kf).negate(),this.translate(kf.x,kf.y,kf.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new yn(i,3))}else{let i=Math.min(e.length,n.count);for(let r=0;r<i;r++){let a=e[r];n.setXYZ(r,a.x,a.y,a.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cs);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){let a=n[i];ga.setFromBufferAttribute(a),this.morphTargetsRelative?(rr.addVectors(this.boundingBox.min,ga.min),this.boundingBox.expandByPoint(rr),rr.addVectors(this.boundingBox.max,ga.max),this.boundingBox.expandByPoint(rr)):(this.boundingBox.expandByPoint(ga.min),this.boundingBox.expandByPoint(ga.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bo);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){let i=this.boundingSphere.center;if(ga.setFromBufferAttribute(e),n)for(let a=0,s=n.length;a<s;a++){let o=n[a];Oc.setFromBufferAttribute(o),this.morphTargetsRelative?(rr.addVectors(ga.min,Oc.min),ga.expandByPoint(rr),rr.addVectors(ga.max,Oc.max),ga.expandByPoint(rr)):(ga.expandByPoint(Oc.min),ga.expandByPoint(Oc.max))}ga.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)rr.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(rr));if(n)for(let a=0,s=n.length;a<s;a++){let o=n[a],l=this.morphTargetsRelative;for(let f=0,u=o.count;f<u;f++)rr.fromBufferAttribute(o,f),l&&(kf.fromBufferAttribute(e,f),rr.add(kf)),r=Math.max(r,i.distanceToSquared(rr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,r=n.normal,a=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Hi(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let V=0;V<i.count;V++)o[V]=new j,l[V]=new j;let f=new j,u=new j,h=new j,p=new cn,m=new cn,_=new cn,g=new j,b=new j;function x(V,w,c){f.fromBufferAttribute(i,V),u.fromBufferAttribute(i,w),h.fromBufferAttribute(i,c),p.fromBufferAttribute(a,V),m.fromBufferAttribute(a,w),_.fromBufferAttribute(a,c),u.sub(f),h.sub(f),m.sub(p),_.sub(p);let M=1/(m.x*_.y-_.x*m.y);isFinite(M)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(h,-m.y).multiplyScalar(M),b.copy(h).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(M),o[V].add(g),o[w].add(g),o[c].add(g),l[V].add(b),l[w].add(b),l[c].add(b))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let V=0,w=v.length;V<w;++V){let c=v[V],M=c.start,S=c.count;for(let y=M,I=M+S;y<I;y+=3)x(e.getX(y+0),e.getX(y+1),e.getX(y+2))}let D=new j,A=new j,B=new j,R=new j;function F(V){B.fromBufferAttribute(r,V),R.copy(B);let w=o[V];D.copy(w),D.sub(B.multiplyScalar(B.dot(w))).normalize(),A.crossVectors(R,w);let M=A.dot(l[V])<0?-1:1;s.setXYZW(V,D.x,D.y,D.z,M)}for(let V=0,w=v.length;V<w;++V){let c=v[V],M=c.start,S=c.count;for(let y=M,I=M+S;y<I;y+=3)F(e.getX(y+0)),F(e.getX(y+1)),F(e.getX(y+2))}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Hi(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let p=0,m=i.count;p<m;p++)i.setXYZ(p,0,0,0);let r=new j,a=new j,s=new j,o=new j,l=new j,f=new j,u=new j,h=new j;if(e)for(let p=0,m=e.count;p<m;p+=3){let _=e.getX(p+0),g=e.getX(p+1),b=e.getX(p+2);r.fromBufferAttribute(n,_),a.fromBufferAttribute(n,g),s.fromBufferAttribute(n,b),u.subVectors(s,a),h.subVectors(r,a),u.cross(h),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),f.fromBufferAttribute(i,b),o.add(u),l.add(u),f.add(u),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(b,f.x,f.y,f.z)}else for(let p=0,m=n.count;p<m;p+=3)r.fromBufferAttribute(n,p+0),a.fromBufferAttribute(n,p+1),s.fromBufferAttribute(n,p+2),u.subVectors(s,a),h.subVectors(r,a),u.cross(h),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)rr.fromBufferAttribute(e,n),rr.normalize(),e.setXYZ(n,rr.x,rr.y,rr.z)}toNonIndexed(){function e(o,l){let f=o.array,u=o.itemSize,h=o.normalized,p=new f.constructor(l.length*u),m=0,_=0;for(let g=0,b=l.length;g<b;g++){o.isInterleavedBufferAttribute?m=l[g]*o.data.stride+o.offset:m=l[g]*u;for(let x=0;x<u;x++)p[_++]=f[m++]}return new Hi(p,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],f=e(l,i);n.setAttribute(o,f)}let a=this.morphAttributes;for(let o in a){let l=[],f=a[o];for(let u=0,h=f.length;u<h;u++){let p=f[u],m=e(p,i);l.push(m)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let f=s[o];n.addGroup(f.start,f.count,f.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let f in l)l[f]!==void 0&&(e[f]=l[f]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let f=i[l];e.data.attributes[l]=f.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let f=this.morphAttributes[l],u=[];for(let h=0,p=f.length;h<p;h++){let m=f[h];u.push(m.toJSON(e.data))}u.length>0&&(r[l]=u,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(n));let r=e.attributes;for(let f in r){let u=r[f];this.setAttribute(f,u.clone(n))}let a=e.morphAttributes;for(let f in a){let u=[],h=a[f];for(let p=0,m=h.length;p<m;p++)u.push(h[p].clone(n));this.morphAttributes[f]=u}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let f=0,u=s.length;f<u;f++){let h=s[f];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},v3=new Tn,Pl=new Xf,gu=new bo,S3=new j,yu=new j,vu=new j,Su=new j,z1=new j,Tu=new j,T3=new j,Au=new j,An=class extends Br{constructor(e=new Ni,n=new ta){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,n){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){Tu.set(0,0,0);for(let l=0,f=a.length;l<f;l++){let u=o[l],h=a[l];u!==0&&(z1.fromBufferAttribute(h,e),s?Tu.addScaledVector(z1,u):Tu.addScaledVector(z1.sub(n),u))}n.add(Tu)}return n}raycast(e,n){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),gu.copy(i.boundingSphere),gu.applyMatrix4(a),Pl.copy(e.ray).recast(e.near),!(gu.containsPoint(Pl.origin)===!1&&(Pl.intersectSphere(gu,S3)===null||Pl.origin.distanceToSquared(S3)>(e.far-e.near)**2))&&(v3.copy(a).invert(),Pl.copy(e.ray).applyMatrix4(v3),!(i.boundingBox!==null&&Pl.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Pl)))}_computeIntersections(e,n,i){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,f=a.attributes.uv,u=a.attributes.uv1,h=a.attributes.normal,p=a.groups,m=a.drawRange;if(o!==null)if(Array.isArray(s))for(let _=0,g=p.length;_<g;_++){let b=p[_],x=s[b.materialIndex],v=Math.max(b.start,m.start),D=Math.min(o.count,Math.min(b.start+b.count,m.start+m.count));for(let A=v,B=D;A<B;A+=3){let R=o.getX(A),F=o.getX(A+1),V=o.getX(A+2);r=wu(this,x,e,i,f,u,h,R,F,V),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=b.materialIndex,n.push(r))}}else{let _=Math.max(0,m.start),g=Math.min(o.count,m.start+m.count);for(let b=_,x=g;b<x;b+=3){let v=o.getX(b),D=o.getX(b+1),A=o.getX(b+2);r=wu(this,s,e,i,f,u,h,v,D,A),r&&(r.faceIndex=Math.floor(b/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(s))for(let _=0,g=p.length;_<g;_++){let b=p[_],x=s[b.materialIndex],v=Math.max(b.start,m.start),D=Math.min(l.count,Math.min(b.start+b.count,m.start+m.count));for(let A=v,B=D;A<B;A+=3){let R=A,F=A+1,V=A+2;r=wu(this,x,e,i,f,u,h,R,F,V),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=b.materialIndex,n.push(r))}}else{let _=Math.max(0,m.start),g=Math.min(l.count,m.start+m.count);for(let b=_,x=g;b<x;b+=3){let v=b,D=b+1,A=b+2;r=wu(this,s,e,i,f,u,h,v,D,A),r&&(r.faceIndex=Math.floor(b/3),n.push(r))}}}};function rb(t,e,n,i,r,a,s,o){let l;if(e.side===Hr?l=i.intersectTriangle(s,a,r,!0,o):l=i.intersectTriangle(r,a,s,e.side===ho,o),l===null)return null;Au.copy(o),Au.applyMatrix4(t.matrixWorld);let f=n.ray.origin.distanceTo(Au);return f<n.near||f>n.far?null:{distance:f,point:Au.clone(),object:t}}function wu(t,e,n,i,r,a,s,o,l,f){t.getVertexPosition(o,yu),t.getVertexPosition(l,vu),t.getVertexPosition(f,Su);let u=rb(t,e,n,i,yu,vu,Su,T3);if(u){let h=new j;co.getBarycoord(T3,yu,vu,Su,h),r&&(u.uv=co.getInterpolatedAttribute(r,o,l,f,h,new cn)),a&&(u.uv1=co.getInterpolatedAttribute(a,o,l,f,h,new cn)),s&&(u.normal=co.getInterpolatedAttribute(s,o,l,f,h,new j),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let p={a:o,b:l,c:f,normal:new j,materialIndex:0};co.getNormal(yu,vu,Su,p.normal),u.face=p,u.barycoord=h}return u}var Yo=class t extends Ni{constructor(e=1,n=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],f=[],u=[],h=[],p=0,m=0;_("z","y","x",-1,-1,i,n,e,s,a,0),_("z","y","x",1,-1,i,n,-e,s,a,1),_("x","z","y",1,1,e,i,n,r,s,2),_("x","z","y",1,-1,e,i,-n,r,s,3),_("x","y","z",1,-1,e,n,i,r,a,4),_("x","y","z",-1,-1,e,n,-i,r,a,5),this.setIndex(l),this.setAttribute("position",new yn(f,3)),this.setAttribute("normal",new yn(u,3)),this.setAttribute("uv",new yn(h,2));function _(g,b,x,v,D,A,B,R,F,V,w){let c=A/F,M=B/V,S=A/2,y=B/2,I=R/2,N=F+1,z=V+1,ee=0,W=0,ye=new j;for(let we=0;we<z;we++){let Pe=we*M-y;for(let it=0;it<N;it++){let Ot=it*c-S;ye[g]=Ot*v,ye[b]=Pe*D,ye[x]=I,f.push(ye.x,ye.y,ye.z),ye[g]=0,ye[b]=0,ye[x]=R>0?1:-1,u.push(ye.x,ye.y,ye.z),h.push(it/F),h.push(1-we/V),ee+=1}}for(let we=0;we<V;we++)for(let Pe=0;Pe<F;Pe++){let it=p+Pe+N*we,Ot=p+Pe+N*(we+1),te=p+(Pe+1)+N*(we+1),ve=p+(Pe+1)+N*we;l.push(it,Ot,ve),l.push(Ot,te,ve),W+=6}o.addGroup(m,W,w),m+=W,p+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Gl(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function yr(t){let e={};for(let n=0;n<t.length;n++){let i=Gl(t[n]);for(let r in i)e[r]=i[r]}return e}function ab(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Mp(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bn.workingColorSpace}var E4={clone:Gl,merge:yr},sb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ob=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,oi=class extends Go{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sb,this.fragmentShader=ob,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gl(e.uniforms),this.uniformsGroups=ab(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?n.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?n.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?n.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?n.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?n.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?n.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?n.uniforms[r]={type:"m4",value:s.toArray()}:n.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},Bl=class extends Br{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tn,this.projectionMatrix=new Tn,this.projectionMatrixInverse=new Tn,this.coordinateSystem=Ds}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Oo=new j,A3=new cn,w3=new cn,gr=class extends Bl{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=$f*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $f*2*Math.atan(Math.tan(Vf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Oo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oo.x,Oo.y).multiplyScalar(-e/Oo.z),Oo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Oo.x,Oo.y).multiplyScalar(-e/Oo.z)}getViewSize(e,n){return this.getViewBounds(e,A3,w3),n.subVectors(w3,A3)}setViewOffset(e,n,i,r,a,s){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(Vf*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,f=s.fullHeight;a+=s.offsetX*r/l,n-=s.offsetY*i/f,r*=s.width/l,i*=s.height/f}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Ff=-90,Bf=1,zu=class extends Br{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new gr(Ff,Bf,e,n);r.layers=this.layers,this.add(r);let a=new gr(Ff,Bf,e,n);a.layers=this.layers,this.add(a);let s=new gr(Ff,Bf,e,n);s.layers=this.layers,this.add(s);let o=new gr(Ff,Bf,e,n);o.layers=this.layers,this.add(o);let l=new gr(Ff,Bf,e,n);l.layers=this.layers,this.add(l);let f=new gr(Ff,Bf,e,n);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,r,a,s,o,l]=n;for(let f of n)this.remove(f);if(e===Ds)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Jc)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let f of n)this.add(f),f.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,f,u]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,a),e.setRenderTarget(i,1,r),e.render(n,s),e.setRenderTarget(i,2,r),e.render(n,o),e.setRenderTarget(i,3,r),e.render(n,l),e.setRenderTarget(i,4,r),e.render(n,f),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(n,u),e.setRenderTarget(h,p,m),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},Kc=class extends Fr{constructor(e,n,i,r,a,s,o,l,f,u){e=e!==void 0?e:[],n=n!==void 0?n:$l,super(e,n,i,r,a,s,o,l,f,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xu=class extends Ha{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Kc(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Zi}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Yo(5,5,5),a=new oi({name:"CubemapFromEquirect",uniforms:Gl(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Hr,blending:_o});a.uniforms.tEquirect.value=n;let s=new An(r,a),o=n.minFilter;return n.minFilter===Ls&&(n.minFilter=Zi),new zu(1,10,this).update(e,s),n.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,n,i,r){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(n,i,r);e.setRenderTarget(a)}},vi=class extends Br{constructor(){super(),this.isGroup=!0,this.type="Group"}},lb={type:"move"},Yf=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,f=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(f&&e.hand){s=!0;for(let g of e.hand.values()){let b=n.getJointPose(g,i),x=this._getHandJoint(f,g);b!==null&&(x.matrix.fromArray(b.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=b.radius),x.visible=b!==null}let u=f.joints["index-finger-tip"],h=f.joints["thumb-tip"],p=u.position.distanceTo(h.position),m=.02,_=.005;f.inputState.pinching&&p>m+_?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&p<=m-_&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=n.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lb)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),f!==null&&(f.visible=s!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new vi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}};var va=class extends Br{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Es,this.environmentIntensity=1,this.environmentRotation=new Es,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}};var Wo=class extends Fr{constructor(e=null,n=1,i=1,r,a,s,o,l,f=ea,u=ea,h,p){super(null,s,o,l,f,u,r,a,h,p),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cs=class extends Hi{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Hf=new Tn,D3=new Tn,Du=[],E3=new cs,fb=new Tn,$c=new An,zc=new bo,Hl=class extends An{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new Cs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,fb)}computeBoundingBox(){let e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new cs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Hf),E3.copy(e.boundingBox).applyMatrix4(Hf),this.boundingBox.union(E3)}computeBoundingSphere(){let e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new bo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Hf),zc.copy(e.boundingSphere).applyMatrix4(Hf),this.boundingSphere.union(zc)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){let i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,s=e*a+1;for(let o=0;o<i.length;o++)i[o]=r[s+o]}raycast(e,n){let i=this.matrixWorld,r=this.count;if($c.geometry=this.geometry,$c.material=this.material,$c.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zc.copy(this.boundingSphere),zc.applyMatrix4(i),e.ray.intersectsSphere(zc)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Hf),D3.multiplyMatrices(i,Hf),$c.matrixWorld=D3,$c.raycast(e,Du);for(let s=0,o=Du.length;s<o;s++){let l=Du[s];l.instanceId=a,l.object=this,n.push(l)}Du.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new Cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,n){let i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Wo(new Float32Array(r*this.count),r,this.count,Zf,ds));let a=this.morphTexture.source.data.data,s=0;for(let f=0;f<i.length;f++)s+=i[f];let o=this.geometry.morphTargetsRelative?1:1-s,l=r*e;a[l]=o,a.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},X1=new j,cb=new j,db=new It,ws=class{constructor(e=new j(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let r=X1.subVectors(i,n).cross(cb.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){let i=e.delta(X1),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:n.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||db.getNormalMatrix(e),r=this.coplanarPoint(X1).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Rl=new bo,Eu=new j,ed=class{constructor(e=new ws,n=new ws,i=new ws,r=new ws,a=new ws,s=new ws){this.planes=[e,n,i,r,a,s]}set(e,n,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Ds){let i=this.planes,r=e.elements,a=r[0],s=r[1],o=r[2],l=r[3],f=r[4],u=r[5],h=r[6],p=r[7],m=r[8],_=r[9],g=r[10],b=r[11],x=r[12],v=r[13],D=r[14],A=r[15];if(i[0].setComponents(l-a,p-f,b-m,A-x).normalize(),i[1].setComponents(l+a,p+f,b+m,A+x).normalize(),i[2].setComponents(l+s,p+u,b+_,A+v).normalize(),i[3].setComponents(l-s,p-u,b-_,A-v).normalize(),i[4].setComponents(l-o,p-h,b-g,A-D).normalize(),n===Ds)i[5].setComponents(l+o,p+h,b+g,A+D).normalize();else if(n===Jc)i[5].setComponents(o,h,g,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Rl.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rl)}intersectsSprite(e){return Rl.center.set(0,0,0),Rl.radius=.7071067811865476,Rl.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rl)}intersectsSphere(e){let n=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let r=n[i];if(Eu.x=r.normal.x>0?e.max.x:e.min.x,Eu.y=r.normal.y>0?e.max.y:e.min.y,Eu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Eu)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Wf=class extends Go{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Gu=new j,Yu=new j,C3=new Tn,Xc=new Xf,Cu=new bo,G1=new j,P3=new j,Wu=class extends Br{constructor(e=new Ni,n=new Wf){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let n=e.attributes.position,i=[0];for(let r=1,a=n.count;r<a;r++)Gu.fromBufferAttribute(n,r-1),Yu.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=Gu.distanceTo(Yu);e.setAttribute("lineDistance",new yn(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Cu.copy(i.boundingSphere),Cu.applyMatrix4(r),Cu.radius+=a,e.ray.intersectsSphere(Cu)===!1)return;C3.copy(r).invert(),Xc.copy(e.ray).applyMatrix4(C3);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,f=this.isLineSegments?2:1,u=i.index,p=i.attributes.position;if(u!==null){let m=Math.max(0,s.start),_=Math.min(u.count,s.start+s.count);for(let g=m,b=_-1;g<b;g+=f){let x=u.getX(g),v=u.getX(g+1),D=Pu(this,e,Xc,l,x,v,g);D&&n.push(D)}if(this.isLineLoop){let g=u.getX(_-1),b=u.getX(m),x=Pu(this,e,Xc,l,g,b,_-1);x&&n.push(x)}}else{let m=Math.max(0,s.start),_=Math.min(p.count,s.start+s.count);for(let g=m,b=_-1;g<b;g+=f){let x=Pu(this,e,Xc,l,g,g+1,g);x&&n.push(x)}if(this.isLineLoop){let g=Pu(this,e,Xc,l,_-1,m,_-1);g&&n.push(g)}}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function Pu(t,e,n,i,r,a,s){let o=t.geometry.attributes.position;if(Gu.fromBufferAttribute(o,r),Yu.fromBufferAttribute(o,a),n.distanceSqToSegment(Gu,Yu,G1,P3)>i)return;G1.applyMatrix4(t.matrixWorld);let f=e.ray.origin.distanceTo(G1);if(!(f<e.near||f>e.far))return{distance:f,point:P3.clone().applyMatrix4(t.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:t}}var R3=new j,L3=new j,td=class extends Wu{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let n=e.attributes.position,i=[];for(let r=0,a=n.count;r<a;r+=2)R3.fromBufferAttribute(n,r),L3.fromBufferAttribute(n,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+R3.distanceTo(L3);e.setAttribute("lineDistance",new yn(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var nd=class extends Fr{constructor(e,n,i,r,a,s,o,l,f){super(e,n,i,r,a,s,o,l,f),this.isCanvasTexture=!0,this.needsUpdate=!0}},Nl=class extends Fr{constructor(e,n,i,r,a,s,o,l,f,u=Il){if(u!==Il&&u!==kl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Il&&(i=Us),i===void 0&&u===kl&&(i=Xl),super(null,r,a,s,o,l,u,i,f),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=o!==void 0?o:ea,this.minFilter=l!==void 0?l:ea,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}};var id=class t extends Ni{constructor(e=1,n=1,i=1,r=32,a=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let f=this;r=Math.floor(r),a=Math.floor(a);let u=[],h=[],p=[],m=[],_=0,g=[],b=i/2,x=0;v(),s===!1&&(e>0&&D(!0),n>0&&D(!1)),this.setIndex(u),this.setAttribute("position",new yn(h,3)),this.setAttribute("normal",new yn(p,3)),this.setAttribute("uv",new yn(m,2));function v(){let A=new j,B=new j,R=0,F=(n-e)/i;for(let V=0;V<=a;V++){let w=[],c=V/a,M=c*(n-e)+e;for(let S=0;S<=r;S++){let y=S/r,I=y*l+o,N=Math.sin(I),z=Math.cos(I);B.x=M*N,B.y=-c*i+b,B.z=M*z,h.push(B.x,B.y,B.z),A.set(N,F,z).normalize(),p.push(A.x,A.y,A.z),m.push(y,1-c),w.push(_++)}g.push(w)}for(let V=0;V<r;V++)for(let w=0;w<a;w++){let c=g[w][V],M=g[w+1][V],S=g[w+1][V+1],y=g[w][V+1];(e>0||w!==0)&&(u.push(c,M,y),R+=3),(n>0||w!==a-1)&&(u.push(M,S,y),R+=3)}f.addGroup(x,R,0),x+=R}function D(A){let B=_,R=new cn,F=new j,V=0,w=A===!0?e:n,c=A===!0?1:-1;for(let S=1;S<=r;S++)h.push(0,b*c,0),p.push(0,c,0),m.push(.5,.5),_++;let M=_;for(let S=0;S<=r;S++){let I=S/r*l+o,N=Math.cos(I),z=Math.sin(I);F.x=w*z,F.y=b*c,F.z=w*N,h.push(F.x,F.y,F.z),p.push(0,c,0),R.x=N*.5+.5,R.y=z*.5*c+.5,m.push(R.x,R.y),_++}for(let S=0;S<r;S++){let y=B+S,I=M+S;A===!0?u.push(I,I+1,y):u.push(I+1,I,y),V+=3}f.addGroup(x,V,A===!0?1:2),x+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ju=class t extends Ni{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};let a=[],s=[];o(r),f(i),u(),this.setAttribute("position",new yn(a,3)),this.setAttribute("normal",new yn(a.slice(),3)),this.setAttribute("uv",new yn(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let D=new j,A=new j,B=new j;for(let R=0;R<n.length;R+=3)m(n[R+0],D),m(n[R+1],A),m(n[R+2],B),l(D,A,B,v)}function l(v,D,A,B){let R=B+1,F=[];for(let V=0;V<=R;V++){F[V]=[];let w=v.clone().lerp(A,V/R),c=D.clone().lerp(A,V/R),M=R-V;for(let S=0;S<=M;S++)S===0&&V===R?F[V][S]=w:F[V][S]=w.clone().lerp(c,S/M)}for(let V=0;V<R;V++)for(let w=0;w<2*(R-V)-1;w++){let c=Math.floor(w/2);w%2===0?(p(F[V][c+1]),p(F[V+1][c]),p(F[V][c])):(p(F[V][c+1]),p(F[V+1][c+1]),p(F[V+1][c]))}}function f(v){let D=new j;for(let A=0;A<a.length;A+=3)D.x=a[A+0],D.y=a[A+1],D.z=a[A+2],D.normalize().multiplyScalar(v),a[A+0]=D.x,a[A+1]=D.y,a[A+2]=D.z}function u(){let v=new j;for(let D=0;D<a.length;D+=3){v.x=a[D+0],v.y=a[D+1],v.z=a[D+2];let A=b(v)/2/Math.PI+.5,B=x(v)/Math.PI+.5;s.push(A,1-B)}_(),h()}function h(){for(let v=0;v<s.length;v+=6){let D=s[v+0],A=s[v+2],B=s[v+4],R=Math.max(D,A,B),F=Math.min(D,A,B);R>.9&&F<.1&&(D<.2&&(s[v+0]+=1),A<.2&&(s[v+2]+=1),B<.2&&(s[v+4]+=1))}}function p(v){a.push(v.x,v.y,v.z)}function m(v,D){let A=v*3;D.x=e[A+0],D.y=e[A+1],D.z=e[A+2]}function _(){let v=new j,D=new j,A=new j,B=new j,R=new cn,F=new cn,V=new cn;for(let w=0,c=0;w<a.length;w+=9,c+=6){v.set(a[w+0],a[w+1],a[w+2]),D.set(a[w+3],a[w+4],a[w+5]),A.set(a[w+6],a[w+7],a[w+8]),R.set(s[c+0],s[c+1]),F.set(s[c+2],s[c+3]),V.set(s[c+4],s[c+5]),B.copy(v).add(D).add(A).divideScalar(3);let M=b(B);g(R,c+0,v,M),g(F,c+2,D,M),g(V,c+4,A,M)}}function g(v,D,A,B){B<0&&v.x===1&&(s[D]=v.x-1),A.x===0&&A.z===0&&(s[D]=B/2/Math.PI+.5)}function b(v){return Math.atan2(v.z,-v.x)}function x(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.vertices,e.indices,e.radius,e.details)}},rd=class t extends Ju{constructor(e=1,n=0){let i=(1+Math.sqrt(5))/2,r=1/i,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],s=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,s,e,n),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new t(e.radius,e.detail)}},Ru=new j,Lu=new j,Y1=new j,Iu=new co,ad=class extends Ni{constructor(e=null,n=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:n},e!==null){let r=Math.pow(10,4),a=Math.cos(Vf*n),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,f=[0,0,0],u=["a","b","c"],h=new Array(3),p={},m=[];for(let _=0;_<l;_+=3){s?(f[0]=s.getX(_),f[1]=s.getX(_+1),f[2]=s.getX(_+2)):(f[0]=_,f[1]=_+1,f[2]=_+2);let{a:g,b,c:x}=Iu;if(g.fromBufferAttribute(o,f[0]),b.fromBufferAttribute(o,f[1]),x.fromBufferAttribute(o,f[2]),Iu.getNormal(Y1),h[0]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,h[1]=`${Math.round(b.x*r)},${Math.round(b.y*r)},${Math.round(b.z*r)}`,h[2]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let v=0;v<3;v++){let D=(v+1)%3,A=h[v],B=h[D],R=Iu[u[v]],F=Iu[u[D]],V=`${A}_${B}`,w=`${B}_${A}`;w in p&&p[w]?(Y1.dot(p[w].normal)<=a&&(m.push(R.x,R.y,R.z),m.push(F.x,F.y,F.z)),p[w]=null):V in p||(p[V]={index0:f[v],index1:f[D],normal:Y1.clone()})}}for(let _ in p)if(p[_]){let{index0:g,index1:b}=p[_];Ru.fromBufferAttribute(o,g),Lu.fromBufferAttribute(o,b),m.push(Ru.x,Ru.y,Ru.z),m.push(Lu.x,Lu.y,Lu.z)}this.setAttribute("position",new yn(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var zi=class t extends Ni{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};let a=e/2,s=n/2,o=Math.floor(i),l=Math.floor(r),f=o+1,u=l+1,h=e/o,p=n/l,m=[],_=[],g=[],b=[];for(let x=0;x<u;x++){let v=x*p-s;for(let D=0;D<f;D++){let A=D*h-a;_.push(A,-v,0),g.push(0,0,1),b.push(D/o),b.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<o;v++){let D=v+f*x,A=v+f*(x+1),B=v+1+f*(x+1),R=v+1+f*x;m.push(D,A,R),m.push(A,B,R)}this.setIndex(m),this.setAttribute("position",new yn(_,3)),this.setAttribute("normal",new yn(g,3)),this.setAttribute("uv",new yn(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}},sd=class t extends Ni{constructor(e=.5,n=1,i=32,r=1,a=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i),r=Math.max(1,r);let o=[],l=[],f=[],u=[],h=e,p=(n-e)/r,m=new j,_=new cn;for(let g=0;g<=r;g++){for(let b=0;b<=i;b++){let x=a+b/i*s;m.x=h*Math.cos(x),m.y=h*Math.sin(x),l.push(m.x,m.y,m.z),f.push(0,0,1),_.x=(m.x/n+1)/2,_.y=(m.y/n+1)/2,u.push(_.x,_.y)}h+=p}for(let g=0;g<r;g++){let b=g*(i+1);for(let x=0;x<i;x++){let v=x+b,D=v,A=v+i+1,B=v+i+2,R=v+1;o.push(D,A,R),o.push(A,B,R)}}this.setIndex(o),this.setAttribute("position",new yn(l,3)),this.setAttribute("normal",new yn(f,3)),this.setAttribute("uv",new yn(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var od=class t extends Ni{constructor(e=1,n=.4,i=12,r=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);let s=[],o=[],l=[],f=[],u=new j,h=new j,p=new j;for(let m=0;m<=i;m++)for(let _=0;_<=r;_++){let g=_/r*a,b=m/i*Math.PI*2;h.x=(e+n*Math.cos(b))*Math.cos(g),h.y=(e+n*Math.cos(b))*Math.sin(g),h.z=n*Math.sin(b),o.push(h.x,h.y,h.z),u.x=e*Math.cos(g),u.y=e*Math.sin(g),p.subVectors(h,u).normalize(),l.push(p.x,p.y,p.z),f.push(_/r),f.push(m/i)}for(let m=1;m<=i;m++)for(let _=1;_<=r;_++){let g=(r+1)*m+_-1,b=(r+1)*(m-1)+_-1,x=(r+1)*(m-1)+_,v=(r+1)*m+_;s.push(g,b,v),s.push(b,x,v)}this.setIndex(s),this.setAttribute("position",new yn(o,3)),this.setAttribute("normal",new yn(l,3)),this.setAttribute("uv",new yn(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Qu=class extends Go{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=u4,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},qu=class extends Go{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Uu(t,e,n){return!t||!n&&t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function ub(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var Vl=class{constructor(e,n,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],a=n[i-1];n:{e:{let s;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=n[++i],e<r)break e}s=n.length;break t}if(!(e>=a)){let o=n[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=a,a=n[--i-1],e>=a)break e}s=i,i=0;break t}break n}for(;i<s;){let o=i+s>>>1;e<n[o]?s=o:i=o+1}if(r=n[i],a=n[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)n[s]=i[a+s];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Zu=class extends Vl{constructor(e,n,i,r){super(e,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:W1,endingEnd:W1}}intervalChanged_(e,n,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case J1:a=e,o=2*n-i;break;case Q1:a=r.length-2,o=n+r[a]-r[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case J1:s=e,l=2*i-n;break;case Q1:s=1,l=i+r[1]-r[0];break;default:s=e-1,l=n}let f=(i-n)*.5,u=this.valueSize;this._weightPrev=f/(n-o),this._weightNext=f/(l-i),this._offsetPrev=a*u,this._offsetNext=s*u}interpolate_(e,n,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,f=l-o,u=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,m=this._weightNext,_=(i-n)/(r-n),g=_*_,b=g*_,x=-p*b+2*p*g-p*_,v=(1+p)*b+(-1.5-2*p)*g+(-.5+p)*_+1,D=(-1-m)*b+(1.5+m)*g+.5*_,A=m*b-m*g;for(let B=0;B!==o;++B)a[B]=x*s[u+B]+v*s[f+B]+D*s[l+B]+A*s[h+B];return a}},ju=class extends Vl{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,f=l-o,u=(i-n)/(r-n),h=1-u;for(let p=0;p!==o;++p)a[p]=s[f+p]*h+s[l+p]*u;return a}},Ku=class extends Vl{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Na=class{constructor(e,n,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Uu(n,this.TimeBufferType),this.values=Uu(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:Uu(e.times,Array),values:Uu(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ku(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ju(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case Yc:n=this.InterpolantFactoryMethodDiscrete;break;case Nu:n=this.InterpolantFactoryMethodLinear;break;case ku:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yc;case this.InterpolantFactoryMethodLinear:return Nu;case this.InterpolantFactoryMethodSmooth:return ku}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=e}return this}trim(e,n){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>n;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&ub(r))for(let o=0,l=r.length;o!==l;++o){let f=r[o];if(isNaN(f)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,f),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===ku,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,f=e[o],u=e[o+1];if(f!==u&&(o!==1||f!==e[0]))if(r)l=!0;else{let h=o*i,p=h-i,m=h+i;for(let _=0;_!==i;++_){let g=n[h+_];if(g!==n[p+_]||g!==n[m+_]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let h=o*i,p=s*i;for(let m=0;m!==i;++m)n[p+m]=n[h+m]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,l=s*i,f=0;f!==i;++f)n[l+f]=n[o+f];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=n.slice(0,s*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,r=new i(this.name,e,n);return r.createInterpolant=this.createInterpolant,r}};Na.prototype.TimeBufferType=Float32Array;Na.prototype.ValueBufferType=Float32Array;Na.prototype.DefaultInterpolation=Nu;var Jo=class extends Na{constructor(e,n,i){super(e,n,i)}};Jo.prototype.ValueTypeName="bool";Jo.prototype.ValueBufferType=Array;Jo.prototype.DefaultInterpolation=Yc;Jo.prototype.InterpolantFactoryMethodLinear=void 0;Jo.prototype.InterpolantFactoryMethodSmooth=void 0;var e0=class extends Na{};e0.prototype.ValueTypeName="color";var t0=class extends Na{};t0.prototype.ValueTypeName="number";var n0=class extends Vl{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(i-n)/(r-n),f=e*o;for(let u=f+o;f!==u;f+=4)xo.slerpFlat(a,0,s,f-o,s,f,l);return a}},ld=class extends Na{InterpolantFactoryMethodLinear(e){return new n0(this.times,this.values,this.getValueSize(),e)}};ld.prototype.ValueTypeName="quaternion";ld.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends Na{constructor(e,n,i){super(e,n,i)}};Qo.prototype.ValueTypeName="string";Qo.prototype.ValueBufferType=Array;Qo.prototype.DefaultInterpolation=Yc;Qo.prototype.InterpolantFactoryMethodLinear=void 0;Qo.prototype.InterpolantFactoryMethodSmooth=void 0;var i0=class extends Na{};i0.prototype.ValueTypeName="vector";var r0=class{constructor(e,n,i){let r=this,a=!1,s=0,o=0,l,f=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this.itemStart=function(u){o++,a===!1&&r.onStart!==void 0&&r.onStart(u,s,o),a=!0},this.itemEnd=function(u){s++,r.onProgress!==void 0&&r.onProgress(u,s,o),s===o&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return f.push(u,h),this},this.removeHandler=function(u){let h=f.indexOf(u);return h!==-1&&f.splice(h,2),this},this.getHandler=function(u){for(let h=0,p=f.length;h<p;h+=2){let m=f[h],_=f[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return _}return null}}},C4=new r0,a0=class{constructor(e){this.manager=e!==void 0?e:C4,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise(function(r,a){i.load(e,r,n,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};a0.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ol=class extends Bl{constructor(e=-1,n=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=f*this.view.offsetX,s=a+f*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}};var fd=class extends Ni{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var s0=class extends gr{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var gp="\\[\\]\\.:\\/",hb=new RegExp("["+gp+"]","g"),yp="[^"+gp+"]",pb="[^"+gp.replace("\\.","")+"]",mb=/((?:WC+[\/:])*)/.source.replace("WC",yp),xb=/(WCOD+)?/.source.replace("WCOD",pb),bb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yp),_b=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yp),Mb=new RegExp("^"+mb+xb+bb+_b+"$"),gb=["material","materials","bones","map"],j1=class{constructor(e,n,i){let r=i||si.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,r)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},si=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hb,"")}static parseTrackName(e){let n=Mb.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);gb.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[n++]=i[r]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,a=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let f=n.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===f){f=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(f!==void 0){if(e[f]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[f]}}let s=e[r];if(s===void 0){let f=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+f+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};si.Composite=j1;si.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};si.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};si.prototype.GetterByBindingType=[si.prototype._getValue_direct,si.prototype._getValue_array,si.prototype._getValue_arrayElement,si.prototype._getValue_toArray];si.prototype.SetterByBindingTypeAndVersioning=[[si.prototype._setValue_direct,si.prototype._setValue_direct_setNeedsUpdate,si.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[si.prototype._setValue_array,si.prototype._setValue_array_setNeedsUpdate,si.prototype._setValue_array_setMatrixWorldNeedsUpdate],[si.prototype._setValue_arrayElement,si.prototype._setValue_arrayElement_setNeedsUpdate,si.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[si.prototype._setValue_fromArray,si.prototype._setValue_fromArray_setNeedsUpdate,si.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tv=new Float32Array(1);var I3=new Tn,cd=class{constructor(e,n,i=0,r=1/0){this.ray=new Xf(e,n),this.near=i,this.far=r,this.camera=null,this.layers=new Gf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return I3.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(I3),this}intersectObject(e,n=!0,i=[]){return K1(e,this,i,n),i.sort(U3),i}intersectObjects(e,n=!0,i=[]){for(let r=0,a=e.length;r<a;r++)K1(e[r],this,i,n);return i.sort(U3),i}};function U3(t,e){return t.distance-e.distance}function K1(t,e,n,i){let r=!0;if(t.layers.test(e.layers)&&t.raycast(e,n)===!1&&(r=!1),r===!0&&i===!0){let a=t.children;for(let s=0,o=a.length;s<o;s++)K1(a[s],e,n,!0)}}function vp(t,e,n,i){let r=yb(i);switch(n){case fp:return t*e;case dp:return t*e;case up:return t*e*2;case Zf:return t*e/r.components*r.byteLength;case M0:return t*e/r.components*r.byteLength;case hp:return t*e*2/r.components*r.byteLength;case g0:return t*e*2/r.components*r.byteLength;case cp:return t*e*3/r.components*r.byteLength;case na:return t*e*4/r.components*r.byteLength;case y0:return t*e*4/r.components*r.byteLength;case pd:case md:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case xd:case bd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case S0:case A0:return Math.max(t,16)*Math.max(e,8)/4;case v0:case T0:return Math.max(t,8)*Math.max(e,8)/2;case w0:case D0:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case E0:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case C0:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case P0:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case R0:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case L0:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case I0:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case U0:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case k0:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case F0:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case B0:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case H0:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case N0:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case V0:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case O0:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case $0:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case _d:case z0:case X0:return Math.ceil(t/4)*Math.ceil(e/4)*16;case pp:case G0:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Y0:case W0:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function yb(t){switch(t){case Is:case sp:return{byteLength:1,components:1};case Qf:case op:case qf:return{byteLength:2,components:1};case b0:case _0:return{byteLength:2,components:4};case Us:case x0:case ds:return{byteLength:4,components:1};case lp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"174"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="174");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function K4(){let t=null,e=!1,n=null,i=null;function r(a,s){n(a,s),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){n=a},setContext:function(a){t=a}}}function Sb(t){let e=new WeakMap;function n(o,l){let f=o.array,u=o.usage,h=f.byteLength,p=t.createBuffer();t.bindBuffer(l,p),t.bufferData(l,f,u),o.onUploadCallback();let m;if(f instanceof Float32Array)m=t.FLOAT;else if(f instanceof Uint16Array)o.isFloat16BufferAttribute?m=t.HALF_FLOAT:m=t.UNSIGNED_SHORT;else if(f instanceof Int16Array)m=t.SHORT;else if(f instanceof Uint32Array)m=t.UNSIGNED_INT;else if(f instanceof Int32Array)m=t.INT;else if(f instanceof Int8Array)m=t.BYTE;else if(f instanceof Uint8Array)m=t.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)m=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,f){let u=l.array,h=l.updateRanges;if(t.bindBuffer(f,o),h.length===0)t.bufferSubData(f,0,u);else{h.sort((m,_)=>m.start-_.start);let p=0;for(let m=1;m<h.length;m++){let _=h[p],g=h[m];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++p,h[p]=g)}h.length=p+1;for(let m=0,_=h.length;m<_;m++){let g=h[m];t.bufferSubData(f,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let f=e.get(o);if(f===void 0)e.set(o,n(o,l));else if(f.version<o.version){if(f.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,o,l),f.version=o.version}}return{get:r,remove:a,update:s}}var Tb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ab=`#ifdef USE_ALPHAHASH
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
#endif`,wb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Db=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Eb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pb=`#ifdef USE_AOMAP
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
#endif`,Rb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lb=`#ifdef USE_BATCHING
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
#endif`,Ib=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ub=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bb=`#ifdef USE_IRIDESCENCE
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
#endif`,Hb=`#ifdef USE_BUMPMAP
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
#endif`,Nb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ob=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$b=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yb=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Wb=`#define PI 3.141592653589793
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
} // validated`,Jb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Qb=`vec3 transformedNormal = objectNormal;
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
#endif`,qb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,e_="gl_FragColor = linearToOutputTexel( gl_FragColor );",t_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,n_=`#ifdef USE_ENVMAP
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
#endif`,i_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,r_=`#ifdef USE_ENVMAP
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
#endif`,a_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,s_=`#ifdef USE_ENVMAP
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
#endif`,o_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,l_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,f_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,d_=`#ifdef USE_GRADIENTMAP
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
}`,u_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,h_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,p_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,m_=`uniform bool receiveShadow;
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
#endif`,x_=`#ifdef USE_ENVMAP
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
#endif`,b_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,__=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,M_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,g_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,y_=`PhysicalMaterial material;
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
#endif`,v_=`struct PhysicalMaterial {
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
}`,S_=`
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
#endif`,T_=`#if defined( RE_IndirectDiffuse )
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
#endif`,A_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,D_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,P_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,R_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,I_=`#if defined( USE_POINTS_UV )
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
#endif`,U_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,k_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,F_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,B_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,H_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N_=`#ifdef USE_MORPHTARGETS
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
#endif`,V_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,z_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Y_=`#ifdef USE_NORMALMAP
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
#endif`,W_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,J_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Q_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,q_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,j_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e8=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t8=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n8=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i8=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r8=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a8=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s8=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o8=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l8=`float getShadowMask() {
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
}`,f8=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c8=`#ifdef USE_SKINNING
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
#endif`,d8=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,u8=`#ifdef USE_SKINNING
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
#endif`,h8=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p8=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m8=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x8=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,b8=`#ifdef USE_TRANSMISSION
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
#endif`,_8=`#ifdef USE_TRANSMISSION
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
#endif`,M8=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g8=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y8=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v8=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,S8=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,T8=`uniform sampler2D t2D;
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
}`,A8=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w8=`#ifdef ENVMAP_TYPE_CUBE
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
}`,D8=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E8=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C8=`#include <common>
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
}`,P8=`#if DEPTH_PACKING == 3200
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
}`,R8=`#define DISTANCE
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
}`,L8=`#define DISTANCE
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
}`,I8=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,U8=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k8=`uniform float scale;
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
}`,F8=`uniform vec3 diffuse;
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
}`,B8=`#include <common>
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
}`,H8=`uniform vec3 diffuse;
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
}`,N8=`#define LAMBERT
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
}`,V8=`#define LAMBERT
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
}`,O8=`#define MATCAP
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
}`,$8=`#define MATCAP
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
}`,z8=`#define NORMAL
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
}`,X8=`#define NORMAL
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
}`,G8=`#define PHONG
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
}`,Y8=`#define PHONG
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
}`,W8=`#define STANDARD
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
}`,J8=`#define STANDARD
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
}`,Q8=`#define TOON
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
}`,q8=`#define TOON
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
}`,Z8=`uniform float size;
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
}`,j8=`uniform vec3 diffuse;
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
}`,K8=`#include <common>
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
}`,eM=`uniform vec3 color;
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
}`,tM=`uniform float rotation;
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
}`,nM=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Tb,alphahash_pars_fragment:Ab,alphamap_fragment:wb,alphamap_pars_fragment:Db,alphatest_fragment:Eb,alphatest_pars_fragment:Cb,aomap_fragment:Pb,aomap_pars_fragment:Rb,batching_pars_vertex:Lb,batching_vertex:Ib,begin_vertex:Ub,beginnormal_vertex:kb,bsdfs:Fb,iridescence_fragment:Bb,bumpmap_pars_fragment:Hb,clipping_planes_fragment:Nb,clipping_planes_pars_fragment:Vb,clipping_planes_pars_vertex:Ob,clipping_planes_vertex:$b,color_fragment:zb,color_pars_fragment:Xb,color_pars_vertex:Gb,color_vertex:Yb,common:Wb,cube_uv_reflection_fragment:Jb,defaultnormal_vertex:Qb,displacementmap_pars_vertex:qb,displacementmap_vertex:Zb,emissivemap_fragment:jb,emissivemap_pars_fragment:Kb,colorspace_fragment:e_,colorspace_pars_fragment:t_,envmap_fragment:n_,envmap_common_pars_fragment:i_,envmap_pars_fragment:r_,envmap_pars_vertex:a_,envmap_physical_pars_fragment:x_,envmap_vertex:s_,fog_vertex:o_,fog_pars_vertex:l_,fog_fragment:f_,fog_pars_fragment:c_,gradientmap_pars_fragment:d_,lightmap_pars_fragment:u_,lights_lambert_fragment:h_,lights_lambert_pars_fragment:p_,lights_pars_begin:m_,lights_toon_fragment:b_,lights_toon_pars_fragment:__,lights_phong_fragment:M_,lights_phong_pars_fragment:g_,lights_physical_fragment:y_,lights_physical_pars_fragment:v_,lights_fragment_begin:S_,lights_fragment_maps:T_,lights_fragment_end:A_,logdepthbuf_fragment:w_,logdepthbuf_pars_fragment:D_,logdepthbuf_pars_vertex:E_,logdepthbuf_vertex:C_,map_fragment:P_,map_pars_fragment:R_,map_particle_fragment:L_,map_particle_pars_fragment:I_,metalnessmap_fragment:U_,metalnessmap_pars_fragment:k_,morphinstance_vertex:F_,morphcolor_vertex:B_,morphnormal_vertex:H_,morphtarget_pars_vertex:N_,morphtarget_vertex:V_,normal_fragment_begin:O_,normal_fragment_maps:$_,normal_pars_fragment:z_,normal_pars_vertex:X_,normal_vertex:G_,normalmap_pars_fragment:Y_,clearcoat_normal_fragment_begin:W_,clearcoat_normal_fragment_maps:J_,clearcoat_pars_fragment:Q_,iridescence_pars_fragment:q_,opaque_fragment:Z_,packing:j_,premultiplied_alpha_fragment:K_,project_vertex:e8,dithering_fragment:t8,dithering_pars_fragment:n8,roughnessmap_fragment:i8,roughnessmap_pars_fragment:r8,shadowmap_pars_fragment:a8,shadowmap_pars_vertex:s8,shadowmap_vertex:o8,shadowmask_pars_fragment:l8,skinbase_vertex:f8,skinning_pars_vertex:c8,skinning_vertex:d8,skinnormal_vertex:u8,specularmap_fragment:h8,specularmap_pars_fragment:p8,tonemapping_fragment:m8,tonemapping_pars_fragment:x8,transmission_fragment:b8,transmission_pars_fragment:_8,uv_pars_fragment:M8,uv_pars_vertex:g8,uv_vertex:y8,worldpos_vertex:v8,background_vert:S8,background_frag:T8,backgroundCube_vert:A8,backgroundCube_frag:w8,cube_vert:D8,cube_frag:E8,depth_vert:C8,depth_frag:P8,distanceRGBA_vert:R8,distanceRGBA_frag:L8,equirect_vert:I8,equirect_frag:U8,linedashed_vert:k8,linedashed_frag:F8,meshbasic_vert:B8,meshbasic_frag:H8,meshlambert_vert:N8,meshlambert_frag:V8,meshmatcap_vert:O8,meshmatcap_frag:$8,meshnormal_vert:z8,meshnormal_frag:X8,meshphong_vert:G8,meshphong_frag:Y8,meshphysical_vert:W8,meshphysical_frag:J8,meshtoon_vert:Q8,meshtoon_frag:q8,points_vert:Z8,points_frag:j8,shadow_vert:K8,shadow_frag:eM,sprite_vert:tM,sprite_frag:nM},Ue={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new It}},envmap:{envMap:{value:null},envMapRotation:{value:new It},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new It}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new It}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new It},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new It},normalScale:{value:new cn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new It},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new It}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new It}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new It}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0},uvTransform:{value:new It}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new cn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}}},ks={basic:{uniforms:yr([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:yr([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Kt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:yr([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:yr([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:yr([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new Kt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:yr([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:yr([Ue.points,Ue.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:yr([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:yr([Ue.common,Ue.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:yr([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:yr([Ue.sprite,Ue.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new It},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new It}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:yr([Ue.common,Ue.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:yr([Ue.lights,Ue.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};ks.physical={uniforms:yr([ks.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new It},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new It},clearcoatNormalScale:{value:new cn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new It},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new It},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new It},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new It},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new It},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new It},transmissionSamplerSize:{value:new cn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new It},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new It},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new It},anisotropyVector:{value:new cn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new It}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Q0={r:0,b:0,g:0},Yl=new Es,iM=new Tn;function rM(t,e,n,i,r,a,s){let o=new Kt(0),l=a===!0?0:1,f,u,h=null,p=0,m=null;function _(D){let A=D.isScene===!0?D.background:null;return A&&A.isTexture&&(A=(D.backgroundBlurriness>0?n:e).get(A)),A}function g(D){let A=!1,B=_(D);B===null?x(o,l):B&&B.isColor&&(x(B,1),A=!0);let R=t.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,s):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(t.autoClear||A)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function b(D,A){let B=_(A);B&&(B.isCubeTexture||B.mapping===ud)?(u===void 0&&(u=new An(new Yo(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:Gl(ks.backgroundCube.uniforms),vertexShader:ks.backgroundCube.vertexShader,fragmentShader:ks.backgroundCube.fragmentShader,side:Hr,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,F,V){this.matrixWorld.copyPosition(V.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Yl.copy(A.backgroundRotation),Yl.x*=-1,Yl.y*=-1,Yl.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(Yl.y*=-1,Yl.z*=-1),u.material.uniforms.envMap.value=B,u.material.uniforms.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(iM.makeRotationFromEuler(Yl)),u.material.toneMapped=bn.getTransfer(B.colorSpace)!==Un,(h!==B||p!==B.version||m!==t.toneMapping)&&(u.material.needsUpdate=!0,h=B,p=B.version,m=t.toneMapping),u.layers.enableAll(),D.unshift(u,u.geometry,u.material,0,0,null)):B&&B.isTexture&&(f===void 0&&(f=new An(new zi(2,2),new oi({name:"BackgroundMaterial",uniforms:Gl(ks.background.uniforms),vertexShader:ks.background.vertexShader,fragmentShader:ks.background.fragmentShader,side:ho,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(f)),f.material.uniforms.t2D.value=B,f.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,f.material.toneMapped=bn.getTransfer(B.colorSpace)!==Un,B.matrixAutoUpdate===!0&&B.updateMatrix(),f.material.uniforms.uvTransform.value.copy(B.matrix),(h!==B||p!==B.version||m!==t.toneMapping)&&(f.material.needsUpdate=!0,h=B,p=B.version,m=t.toneMapping),f.layers.enableAll(),D.unshift(f,f.geometry,f.material,0,0,null))}function x(D,A){D.getRGB(Q0,Mp(t)),i.buffers.color.setClear(Q0.r,Q0.g,Q0.b,A,s)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return o},setClearColor:function(D,A=1){o.set(D),l=A,x(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(D){l=D,x(o,l)},render:g,addToRenderList:b,dispose:v}}function aM(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=p(null),a=r,s=!1;function o(c,M,S,y,I){let N=!1,z=h(y,S,M);a!==z&&(a=z,f(a.object)),N=m(c,y,S,I),N&&_(c,y,S,I),I!==null&&e.update(I,t.ELEMENT_ARRAY_BUFFER),(N||s)&&(s=!1,A(c,M,S,y),I!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return t.createVertexArray()}function f(c){return t.bindVertexArray(c)}function u(c){return t.deleteVertexArray(c)}function h(c,M,S){let y=S.wireframe===!0,I=i[c.id];I===void 0&&(I={},i[c.id]=I);let N=I[M.id];N===void 0&&(N={},I[M.id]=N);let z=N[y];return z===void 0&&(z=p(l()),N[y]=z),z}function p(c){let M=[],S=[],y=[];for(let I=0;I<n;I++)M[I]=0,S[I]=0,y[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:S,attributeDivisors:y,object:c,attributes:{},index:null}}function m(c,M,S,y){let I=a.attributes,N=M.attributes,z=0,ee=S.getAttributes();for(let W in ee)if(ee[W].location>=0){let we=I[W],Pe=N[W];if(Pe===void 0&&(W==="instanceMatrix"&&c.instanceMatrix&&(Pe=c.instanceMatrix),W==="instanceColor"&&c.instanceColor&&(Pe=c.instanceColor)),we===void 0||we.attribute!==Pe||Pe&&we.data!==Pe.data)return!0;z++}return a.attributesNum!==z||a.index!==y}function _(c,M,S,y){let I={},N=M.attributes,z=0,ee=S.getAttributes();for(let W in ee)if(ee[W].location>=0){let we=N[W];we===void 0&&(W==="instanceMatrix"&&c.instanceMatrix&&(we=c.instanceMatrix),W==="instanceColor"&&c.instanceColor&&(we=c.instanceColor));let Pe={};Pe.attribute=we,we&&we.data&&(Pe.data=we.data),I[W]=Pe,z++}a.attributes=I,a.attributesNum=z,a.index=y}function g(){let c=a.newAttributes;for(let M=0,S=c.length;M<S;M++)c[M]=0}function b(c){x(c,0)}function x(c,M){let S=a.newAttributes,y=a.enabledAttributes,I=a.attributeDivisors;S[c]=1,y[c]===0&&(t.enableVertexAttribArray(c),y[c]=1),I[c]!==M&&(t.vertexAttribDivisor(c,M),I[c]=M)}function v(){let c=a.newAttributes,M=a.enabledAttributes;for(let S=0,y=M.length;S<y;S++)M[S]!==c[S]&&(t.disableVertexAttribArray(S),M[S]=0)}function D(c,M,S,y,I,N,z){z===!0?t.vertexAttribIPointer(c,M,S,I,N):t.vertexAttribPointer(c,M,S,y,I,N)}function A(c,M,S,y){g();let I=y.attributes,N=S.getAttributes(),z=M.defaultAttributeValues;for(let ee in N){let W=N[ee];if(W.location>=0){let ye=I[ee];if(ye===void 0&&(ee==="instanceMatrix"&&c.instanceMatrix&&(ye=c.instanceMatrix),ee==="instanceColor"&&c.instanceColor&&(ye=c.instanceColor)),ye!==void 0){let we=ye.normalized,Pe=ye.itemSize,it=e.get(ye);if(it===void 0)continue;let Ot=it.buffer,te=it.type,ve=it.bytesPerElement,Fe=te===t.INT||te===t.UNSIGNED_INT||ye.gpuType===x0;if(ye.isInterleavedBufferAttribute){let Re=ye.data,ot=Re.stride,gt=ye.offset;if(Re.isInstancedInterleavedBuffer){for(let lt=0;lt<W.locationSize;lt++)x(W.location+lt,Re.meshPerAttribute);c.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=Re.meshPerAttribute*Re.count)}else for(let lt=0;lt<W.locationSize;lt++)b(W.location+lt);t.bindBuffer(t.ARRAY_BUFFER,Ot);for(let lt=0;lt<W.locationSize;lt++)D(W.location+lt,Pe/W.locationSize,te,we,ot*ve,(gt+Pe/W.locationSize*lt)*ve,Fe)}else{if(ye.isInstancedBufferAttribute){for(let Re=0;Re<W.locationSize;Re++)x(W.location+Re,ye.meshPerAttribute);c.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Re=0;Re<W.locationSize;Re++)b(W.location+Re);t.bindBuffer(t.ARRAY_BUFFER,Ot);for(let Re=0;Re<W.locationSize;Re++)D(W.location+Re,Pe/W.locationSize,te,we,Pe*ve,Pe/W.locationSize*Re*ve,Fe)}}else if(z!==void 0){let we=z[ee];if(we!==void 0)switch(we.length){case 2:t.vertexAttrib2fv(W.location,we);break;case 3:t.vertexAttrib3fv(W.location,we);break;case 4:t.vertexAttrib4fv(W.location,we);break;default:t.vertexAttrib1fv(W.location,we)}}}}v()}function B(){V();for(let c in i){let M=i[c];for(let S in M){let y=M[S];for(let I in y)u(y[I].object),delete y[I];delete M[S]}delete i[c]}}function R(c){if(i[c.id]===void 0)return;let M=i[c.id];for(let S in M){let y=M[S];for(let I in y)u(y[I].object),delete y[I];delete M[S]}delete i[c.id]}function F(c){for(let M in i){let S=i[M];if(S[c.id]===void 0)continue;let y=S[c.id];for(let I in y)u(y[I].object),delete y[I];delete S[c.id]}}function V(){w(),s=!0,a!==r&&(a=r,f(a.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:V,resetDefaultState:w,dispose:B,releaseStatesOfGeometry:R,releaseStatesOfProgram:F,initAttributes:g,enableAttribute:b,disableUnusedAttributes:v}}function sM(t,e,n){let i;function r(f){i=f}function a(f,u){t.drawArrays(i,f,u),n.update(u,i,1)}function s(f,u,h){h!==0&&(t.drawArraysInstanced(i,f,u,h),n.update(u,i,h))}function o(f,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,f,0,u,0,h);let m=0;for(let _=0;_<h;_++)m+=u[_];n.update(m,i,1)}function l(f,u,h,p){if(h===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<f.length;_++)s(f[_],u[_],p[_]);else{m.multiDrawArraysInstancedWEBGL(i,f,0,u,0,p,0,h);let _=0;for(let g=0;g<h;g++)_+=u[g]*p[g];n.update(_,i,1)}}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function oM(t,e,n,i){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let F=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(F){return!(F!==na&&i.convert(F)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(F){let V=F===qf&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(F!==Is&&i.convert(F)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==ds&&!V)}function l(F){if(F==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=n.precision!==void 0?n.precision:"highp",u=l(f);u!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",u,"instead."),f=u);let h=n.logarithmicDepthBuffer===!0,p=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_TEXTURE_SIZE),b=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),x=t.getParameter(t.MAX_VERTEX_ATTRIBS),v=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),D=t.getParameter(t.MAX_VARYING_VECTORS),A=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),B=_>0,R=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:f,logarithmicDepthBuffer:h,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:b,maxAttributes:x,maxVertexUniforms:v,maxVaryings:D,maxFragmentUniforms:A,vertexTextures:B,maxSamples:R}}function lM(t){let e=this,n=null,i=0,r=!1,a=!1,s=new ws,o=new It,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let m=h.length!==0||p||i!==0||r;return r=p,i=h.length,m},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,p){n=u(h,p,0)},this.setState=function(h,p,m){let _=h.clippingPlanes,g=h.clipIntersection,b=h.clipShadows,x=t.get(h);if(!r||_===null||_.length===0||a&&!b)a?u(null):f();else{let v=a?0:i,D=v*4,A=x.clippingState||null;l.value=A,A=u(_,p,D,m);for(let B=0;B!==D;++B)A[B]=n[B];x.clippingState=A,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function f(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,p,m,_){let g=h!==null?h.length:0,b=null;if(g!==0){if(b=l.value,_!==!0||b===null){let x=m+g*4,v=p.matrixWorldInverse;o.getNormalMatrix(v),(b===null||b.length<x)&&(b=new Float32Array(x));for(let D=0,A=m;D!==g;++D,A+=4)s.copy(h[D]).applyMatrix4(v,o),s.normal.toArray(b,A),b[A+3]=s.constant}l.value=b,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,b}}function fM(t){let e=new WeakMap;function n(s,o){return o===h0?s.mapping=$l:o===p0&&(s.mapping=zl),s}function i(s){if(s&&s.isTexture){let o=s.mapping;if(o===h0||o===p0)if(e.has(s)){let l=e.get(s).texture;return n(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let f=new Xu(l.height);return f.fromEquirectangularTexture(t,s),e.set(s,f),s.addEventListener("dispose",r),n(f.texture,s.mapping)}else return null}}return s}function r(s){let o=s.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function a(){e=new WeakMap}return{get:i,dispose:a}}var ec=4,P4=[.125,.215,.35,.446,.526,.582],Ql=20,Sp=new Ol,R4=new Kt,Tp=null,Ap=0,wp=0,Dp=!1,Jl=(1+Math.sqrt(5))/2,Kf=1/Jl,L4=[new j(-Jl,Kf,0),new j(Jl,Kf,0),new j(-Kf,0,Jl),new j(Kf,0,Jl),new j(0,Jl,-Kf),new j(0,Jl,Kf),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)],cM=new j,j0=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100,a={}){let{size:s=256,position:o=cM}=a;Tp=this._renderer.getRenderTarget(),Ap=this._renderer.getActiveCubeFace(),wp=this._renderer.getActiveMipmapLevel(),Dp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,o),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=k4(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=U4(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Tp,Ap,wp),this._renderer.xr.enabled=Dp,e.scissorTest=!1,q0(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===$l||e.mapping===zl?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Tp=this._renderer.getRenderTarget(),Ap=this._renderer.getActiveCubeFace(),wp=this._renderer.getActiveMipmapLevel(),Dp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Zi,minFilter:Zi,generateMipmaps:!1,type:qf,format:na,colorSpace:Fl,depthBuffer:!1},r=I4(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=I4(e,n,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dM(a)),this._blurMaterial=uM(a,e,n)}return r}_compileMaterial(e){let n=new An(this._lodPlanes[0],e);this._renderer.compile(n,Sp)}_sceneToCubeUV(e,n,i,r,a){let l=new gr(90,1,n,i),f=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,m=h.toneMapping;h.getClearColor(R4),h.toneMapping=Mo,h.autoClear=!1;let _=new ta({name:"PMREM.Background",side:Hr,depthWrite:!1,depthTest:!1}),g=new An(new Yo,_),b=!1,x=e.background;x?x.isColor&&(_.color.copy(x),e.background=null,b=!0):(_.color.copy(R4),b=!0);for(let v=0;v<6;v++){let D=v%3;D===0?(l.up.set(0,f[v],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+u[v],a.y,a.z)):D===1?(l.up.set(0,0,f[v]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+u[v],a.z)):(l.up.set(0,f[v],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+u[v]));let A=this._cubeSize;q0(r,D*A,v>2?A:0,A,A),h.setRenderTarget(r),b&&h.render(g,l),h.render(e,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=m,h.autoClear=p,e.background=x}_textureToCubeUV(e,n){let i=this._renderer,r=e.mapping===$l||e.mapping===zl;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=k4()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=U4());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new An(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;let l=this._cubeSize;q0(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(s,Sp)}_applyPMREM(e){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=L4[(r-a-1)%L4.length];this._blur(e,a-1,a,s,o)}n.autoClear=i}_blur(e,n,i,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,n,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,n,i,r,a,s,o){let l=this._renderer,f=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new An(this._lodPlanes[r],f),p=f.uniforms,m=this._sizeLods[i]-1,_=isFinite(a)?Math.PI/(2*m):2*Math.PI/(2*Ql-1),g=a/_,b=isFinite(a)?1+Math.floor(u*g):Ql;b>Ql&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${b} samples when the maximum is set to ${Ql}`);let x=[],v=0;for(let F=0;F<Ql;++F){let V=F/g,w=Math.exp(-V*V/2);x.push(w),F===0?v+=w:F<b&&(v+=2*w)}for(let F=0;F<x.length;F++)x[F]=x[F]/v;p.envMap.value=e.texture,p.samples.value=b,p.weights.value=x,p.latitudinal.value=s==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:D}=this;p.dTheta.value=_,p.mipInt.value=D-i;let A=this._sizeLods[r],B=3*A*(r>D-ec?r-D+ec:0),R=4*(this._cubeSize-A);q0(n,B,R,3*A,2*A),l.setRenderTarget(n),l.render(h,Sp)}};function dM(t){let e=[],n=[],i=[],r=t,a=t-ec+1+P4.length;for(let s=0;s<a;s++){let o=Math.pow(2,r);n.push(o);let l=1/o;s>t-ec?l=P4[s-t+ec-1]:s===0&&(l=0),i.push(l);let f=1/(o-2),u=-f,h=1+f,p=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,_=6,g=3,b=2,x=1,v=new Float32Array(g*_*m),D=new Float32Array(b*_*m),A=new Float32Array(x*_*m);for(let R=0;R<m;R++){let F=R%3*2/3-1,V=R>2?0:-1,w=[F,V,0,F+2/3,V,0,F+2/3,V+1,0,F,V,0,F+2/3,V+1,0,F,V+1,0];v.set(w,g*_*R),D.set(p,b*_*R);let c=[R,R,R,R,R,R];A.set(c,x*_*R)}let B=new Ni;B.setAttribute("position",new Hi(v,g)),B.setAttribute("uv",new Hi(D,b)),B.setAttribute("faceIndex",new Hi(A,x)),e.push(B),r>ec&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function I4(t,e,n){let i=new Ha(t,e,n);return i.texture.mapping=ud,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function q0(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function uM(t,e,n){let i=new Float32Array(Ql),r=new j(0,1,0);return new oi({name:"SphericalGaussianBlur",defines:{n:Ql,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Bp(),fragmentShader:`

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
		`,blending:_o,depthTest:!1,depthWrite:!1})}function U4(){return new oi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bp(),fragmentShader:`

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
		`,blending:_o,depthTest:!1,depthWrite:!1})}function k4(){return new oi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_o,depthTest:!1,depthWrite:!1})}function Bp(){return`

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
	`}function hM(t){let e=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,f=l===h0||l===p0,u=l===$l||l===zl;if(f||u){let h=e.get(o),p=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return n===null&&(n=new j0(t)),h=f?n.fromEquirectangular(o,h):n.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let m=o.image;return f&&m&&m.height>0||u&&m&&r(m)?(n===null&&(n=new j0(t)),h=f?n.fromEquirectangular(o):n.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",a),h.texture):null}}}return o}function r(o){let l=0,f=6;for(let u=0;u<f;u++)o[u]!==void 0&&l++;return l===f}function a(o){let l=o.target;l.removeEventListener("dispose",a);let f=e.get(l);f!==void 0&&(e.delete(l),f.dispose())}function s(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:s}}function pM(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let r=n(i);return r===null&&qo("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function mM(t,e,n,i){let r={},a=new WeakMap;function s(h){let p=h.target;p.index!==null&&e.remove(p.index);for(let _ in p.attributes)e.remove(p.attributes[_]);p.removeEventListener("dispose",s),delete r[p.id];let m=a.get(p);m&&(e.remove(m),a.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,n.memory.geometries--}function o(h,p){return r[p.id]===!0||(p.addEventListener("dispose",s),r[p.id]=!0,n.memory.geometries++),p}function l(h){let p=h.attributes;for(let m in p)e.update(p[m],t.ARRAY_BUFFER)}function f(h){let p=[],m=h.index,_=h.attributes.position,g=0;if(m!==null){let v=m.array;g=m.version;for(let D=0,A=v.length;D<A;D+=3){let B=v[D+0],R=v[D+1],F=v[D+2];p.push(B,R,R,F,F,B)}}else if(_!==void 0){let v=_.array;g=_.version;for(let D=0,A=v.length/3-1;D<A;D+=3){let B=D+0,R=D+1,F=D+2;p.push(B,R,R,F,F,B)}}else return;let b=new(_p(p)?jc:Zc)(p,1);b.version=g;let x=a.get(h);x&&e.remove(x),a.set(h,b)}function u(h){let p=a.get(h);if(p){let m=h.index;m!==null&&p.version<m.version&&f(h)}else f(h);return a.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function xM(t,e,n){let i;function r(p){i=p}let a,s;function o(p){a=p.type,s=p.bytesPerElement}function l(p,m){t.drawElements(i,m,a,p*s),n.update(m,i,1)}function f(p,m,_){_!==0&&(t.drawElementsInstanced(i,m,a,p*s,_),n.update(m,i,_))}function u(p,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,a,p,0,_);let b=0;for(let x=0;x<_;x++)b+=m[x];n.update(b,i,1)}function h(p,m,_,g){if(_===0)return;let b=e.get("WEBGL_multi_draw");if(b===null)for(let x=0;x<p.length;x++)f(p[x]/s,m[x],g[x]);else{b.multiDrawElementsInstancedWEBGL(i,m,0,a,p,0,g,0,_);let x=0;for(let v=0;v<_;v++)x+=m[v]*g[v];n.update(x,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=f,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function bM(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,s,o){switch(n.calls++,s){case t.TRIANGLES:n.triangles+=o*(a/3);break;case t.LINES:n.lines+=o*(a/2);break;case t.LINE_STRIP:n.lines+=o*(a-1);break;case t.LINE_LOOP:n.lines+=o*a;break;case t.POINTS:n.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function _M(t,e,n){let i=new WeakMap,r=new Ii;function a(s,o,l){let f=s.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,p=i.get(o);if(p===void 0||p.count!==h){let w=function(){F.dispose(),i.delete(o),o.removeEventListener("dispose",w)};p!==void 0&&p.texture.dispose();let m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,b=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],D=0;m===!0&&(D=1),_===!0&&(D=2),g===!0&&(D=3);let A=o.attributes.position.count*D,B=1;A>e.maxTextureSize&&(B=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let R=new Float32Array(A*B*4*h),F=new qc(R,A,B,h);F.type=ds,F.needsUpdate=!0;let V=D*4;for(let c=0;c<h;c++){let M=b[c],S=x[c],y=v[c],I=A*B*4*c;for(let N=0;N<M.count;N++){let z=N*V;m===!0&&(r.fromBufferAttribute(M,N),R[I+z+0]=r.x,R[I+z+1]=r.y,R[I+z+2]=r.z,R[I+z+3]=0),_===!0&&(r.fromBufferAttribute(S,N),R[I+z+4]=r.x,R[I+z+5]=r.y,R[I+z+6]=r.z,R[I+z+7]=0),g===!0&&(r.fromBufferAttribute(y,N),R[I+z+8]=r.x,R[I+z+9]=r.y,R[I+z+10]=r.z,R[I+z+11]=y.itemSize===4?r.w:1)}}p={count:h,texture:F,size:new cn(A,B)},i.set(o,p),o.addEventListener("dispose",w)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",s.morphTexture,n);else{let m=0;for(let g=0;g<f.length;g++)m+=f[g];let _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(t,"morphTargetBaseInfluence",_),l.getUniforms().setValue(t,"morphTargetInfluences",f)}l.getUniforms().setValue(t,"morphTargetsTexture",p.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",p.size)}return{update:a}}function MM(t,e,n,i){let r=new WeakMap;function a(l){let f=i.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==f&&(e.update(h),r.set(h,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==f&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==f&&(p.update(),r.set(p,f))}return h}function s(){r=new WeakMap}function o(l){let f=l.target;f.removeEventListener("dispose",o),n.remove(f.instanceMatrix),f.instanceColor!==null&&n.remove(f.instanceColor)}return{update:a,dispose:s}}var ex=new Fr,F4=new Nl(1,1),tx=new qc,nx=new $u,ix=new Kc,B4=[],H4=[],N4=new Float32Array(16),V4=new Float32Array(9),O4=new Float32Array(4);function nc(t,e,n){let i=t[0];if(i<=0||i>0)return t;let r=e*n,a=B4[r];if(a===void 0&&(a=new Float32Array(r),B4[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=n,t[s].toArray(a,o)}return a}function ji(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Ki(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function eh(t,e){let n=H4[e];n===void 0&&(n=new Int32Array(e),H4[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function gM(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function yM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ji(n,e))return;t.uniform2fv(this.addr,e),Ki(n,e)}}function vM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(ji(n,e))return;t.uniform3fv(this.addr,e),Ki(n,e)}}function SM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ji(n,e))return;t.uniform4fv(this.addr,e),Ki(n,e)}}function TM(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(ji(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Ki(n,e)}else{if(ji(n,i))return;O4.set(i),t.uniformMatrix2fv(this.addr,!1,O4),Ki(n,i)}}function AM(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(ji(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Ki(n,e)}else{if(ji(n,i))return;V4.set(i),t.uniformMatrix3fv(this.addr,!1,V4),Ki(n,i)}}function wM(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(ji(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Ki(n,e)}else{if(ji(n,i))return;N4.set(i),t.uniformMatrix4fv(this.addr,!1,N4),Ki(n,i)}}function DM(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function EM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ji(n,e))return;t.uniform2iv(this.addr,e),Ki(n,e)}}function CM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(ji(n,e))return;t.uniform3iv(this.addr,e),Ki(n,e)}}function PM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ji(n,e))return;t.uniform4iv(this.addr,e),Ki(n,e)}}function RM(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function LM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ji(n,e))return;t.uniform2uiv(this.addr,e),Ki(n,e)}}function IM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(ji(n,e))return;t.uniform3uiv(this.addr,e),Ki(n,e)}}function UM(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ji(n,e))return;t.uniform4uiv(this.addr,e),Ki(n,e)}}function kM(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let a;this.type===t.SAMPLER_2D_SHADOW?(F4.compareFunction=Md,a=F4):a=ex,n.setTexture2D(e||a,r)}function FM(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||nx,r)}function BM(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||ix,r)}function HM(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||tx,r)}function NM(t){switch(t){case 5126:return gM;case 35664:return yM;case 35665:return vM;case 35666:return SM;case 35674:return TM;case 35675:return AM;case 35676:return wM;case 5124:case 35670:return DM;case 35667:case 35671:return EM;case 35668:case 35672:return CM;case 35669:case 35673:return PM;case 5125:return RM;case 36294:return LM;case 36295:return IM;case 36296:return UM;case 35678:case 36198:case 36298:case 36306:case 35682:return kM;case 35679:case 36299:case 36307:return FM;case 35680:case 36300:case 36308:case 36293:return BM;case 36289:case 36303:case 36311:case 36292:return HM}}function VM(t,e){t.uniform1fv(this.addr,e)}function OM(t,e){let n=nc(e,this.size,2);t.uniform2fv(this.addr,n)}function $M(t,e){let n=nc(e,this.size,3);t.uniform3fv(this.addr,n)}function zM(t,e){let n=nc(e,this.size,4);t.uniform4fv(this.addr,n)}function XM(t,e){let n=nc(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function GM(t,e){let n=nc(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function YM(t,e){let n=nc(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function WM(t,e){t.uniform1iv(this.addr,e)}function JM(t,e){t.uniform2iv(this.addr,e)}function QM(t,e){t.uniform3iv(this.addr,e)}function qM(t,e){t.uniform4iv(this.addr,e)}function ZM(t,e){t.uniform1uiv(this.addr,e)}function jM(t,e){t.uniform2uiv(this.addr,e)}function KM(t,e){t.uniform3uiv(this.addr,e)}function eg(t,e){t.uniform4uiv(this.addr,e)}function tg(t,e,n){let i=this.cache,r=e.length,a=eh(n,r);ji(i,a)||(t.uniform1iv(this.addr,a),Ki(i,a));for(let s=0;s!==r;++s)n.setTexture2D(e[s]||ex,a[s])}function ng(t,e,n){let i=this.cache,r=e.length,a=eh(n,r);ji(i,a)||(t.uniform1iv(this.addr,a),Ki(i,a));for(let s=0;s!==r;++s)n.setTexture3D(e[s]||nx,a[s])}function ig(t,e,n){let i=this.cache,r=e.length,a=eh(n,r);ji(i,a)||(t.uniform1iv(this.addr,a),Ki(i,a));for(let s=0;s!==r;++s)n.setTextureCube(e[s]||ix,a[s])}function rg(t,e,n){let i=this.cache,r=e.length,a=eh(n,r);ji(i,a)||(t.uniform1iv(this.addr,a),Ki(i,a));for(let s=0;s!==r;++s)n.setTexture2DArray(e[s]||tx,a[s])}function ag(t){switch(t){case 5126:return VM;case 35664:return OM;case 35665:return $M;case 35666:return zM;case 35674:return XM;case 35675:return GM;case 35676:return YM;case 5124:case 35670:return WM;case 35667:case 35671:return JM;case 35668:case 35672:return QM;case 35669:case 35673:return qM;case 5125:return ZM;case 36294:return jM;case 36295:return KM;case 36296:return eg;case 35678:case 36198:case 36298:case 36306:case 35682:return tg;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return ig;case 36289:case 36303:case 36311:case 36292:return rg}}var Cp=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=NM(n.type)}},Pp=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=ag(n.type)}},Rp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,n[o.id],i)}}},Ep=/(\w+)(\])?(\[|\.)?/g;function $4(t,e){t.seq.push(e),t.map[e.id]=e}function sg(t,e,n){let i=t.name,r=i.length;for(Ep.lastIndex=0;;){let a=Ep.exec(i),s=Ep.lastIndex,o=a[1],l=a[2]==="]",f=a[3];if(l&&(o=o|0),f===void 0||f==="["&&s+2===r){$4(n,f===void 0?new Cp(o,t,e):new Pp(o,t,e));break}else{let h=n.map[o];h===void 0&&(h=new Rp(o),$4(n,h)),n=h}}}var tc=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(n,r),s=e.getUniformLocation(n,a.name);sg(a,s,this)}}setValue(e,n,i,r){let a=this.map[n];a!==void 0&&a.setValue(e,i,r)}setOptional(e,n,i){let r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let a=0,s=n.length;a!==s;++a){let o=n[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in n&&i.push(s)}return i}};function z4(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var og=37297,lg=0;function fg(t,e){let n=t.split(`
`),i=[],r=Math.max(e-6,0),a=Math.min(e+6,n.length);for(let s=r;s<a;s++){let o=s+1;i.push(`${o===e?">":" "} ${o}: ${n[s]}`)}return i.join(`
`)}var X4=new It;function cg(t){bn._getMatrix(X4,bn.workingColorSpace,t);let e=`mat3( ${X4.elements.map(n=>n.toFixed(4))} )`;switch(bn.getTransfer(t)){case Wc:return[e,"LinearTransferOETF"];case Un:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function G4(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=t.getShaderInfoLog(e).trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+fg(t.getShaderSource(e),s)}else return r}function dg(t,e){let n=cg(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function ug(t,e){let n;switch(e){case r4:n="Linear";break;case a4:n="Reinhard";break;case s4:n="Cineon";break;case o4:n="ACESFilmic";break;case f4:n="AgX";break;case c4:n="Neutral";break;case l4:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Z0=new j;function hg(){bn.getLuminanceCoefficients(Z0);let t=Z0.x.toFixed(4),e=Z0.y.toFixed(4),n=Z0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pg(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gd).join(`
`)}function mg(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function xg(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let a=t.getActiveAttrib(e,r),s=a.name,o=1;a.type===t.FLOAT_MAT2&&(o=2),a.type===t.FLOAT_MAT3&&(o=3),a.type===t.FLOAT_MAT4&&(o=4),n[s]={type:a.type,location:t.getAttribLocation(e,s),locationSize:o}}return n}function gd(t){return t!==""}function Y4(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function W4(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var bg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lp(t){return t.replace(bg,Mg)}var _g=new Map;function Mg(t,e){let n=Jt[e];if(n===void 0){let i=_g.get(e);if(i!==void 0)n=Jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Lp(n)}var gg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function J4(t){return t.replace(gg,yg)}function yg(t,e,n,i){let r="";for(let a=parseInt(e);a<parseInt(n);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Q4(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}function vg(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===tp?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===B3?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Ps&&(e="SHADOWMAP_TYPE_VSM"),e}function Sg(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case $l:case zl:e="ENVMAP_TYPE_CUBE";break;case ud:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Tg(t){let e="ENVMAP_MODE_REFLECTION";return t.envMap&&t.envMapMode===zl&&(e="ENVMAP_MODE_REFRACTION"),e}function Ag(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case rp:e="ENVMAP_BLENDING_MULTIPLY";break;case n4:e="ENVMAP_BLENDING_MIX";break;case i4:e="ENVMAP_BLENDING_ADD";break}return e}function wg(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function Dg(t,e,n,i){let r=t.getContext(),a=n.defines,s=n.vertexShader,o=n.fragmentShader,l=vg(n),f=Sg(n),u=Tg(n),h=Ag(n),p=wg(n),m=pg(n),_=mg(a),g=r.createProgram(),b,x,v=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(b=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(gd).join(`
`),b.length>0&&(b+=`
`),x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(gd).join(`
`),x.length>0&&(x+=`
`)):(b=[Q4(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gd).join(`
`),x=[Q4(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.envMap?"#define "+u:"",n.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Mo?"#define TONE_MAPPING":"",n.toneMapping!==Mo?Jt.tonemapping_pars_fragment:"",n.toneMapping!==Mo?ug("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,dg("linearToOutputTexel",n.outputColorSpace),hg(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(gd).join(`
`)),s=Lp(s),s=Y4(s,n),s=W4(s,n),o=Lp(o),o=Y4(o,n),o=W4(o,n),s=J4(s),o=J4(o),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,b=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,x=["#define varying in",n.glslVersion===mp?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===mp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let D=v+b+s,A=v+x+o,B=z4(r,r.VERTEX_SHADER,D),R=z4(r,r.FRAGMENT_SHADER,A);r.attachShader(g,B),r.attachShader(g,R),n.index0AttributeName!==void 0?r.bindAttribLocation(g,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function F(M){if(t.debug.checkShaderErrors){let S=r.getProgramInfoLog(g).trim(),y=r.getShaderInfoLog(B).trim(),I=r.getShaderInfoLog(R).trim(),N=!0,z=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(N=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,g,B,R);else{let ee=G4(r,B,"vertex"),W=G4(r,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+S+`
`+ee+`
`+W)}else S!==""?console.warn("THREE.WebGLProgram: Program Info Log:",S):(y===""||I==="")&&(z=!1);z&&(M.diagnostics={runnable:N,programLog:S,vertexShader:{log:y,prefix:b},fragmentShader:{log:I,prefix:x}})}r.deleteShader(B),r.deleteShader(R),V=new tc(r,g),w=xg(r,g)}let V;this.getUniforms=function(){return V===void 0&&F(this),V};let w;this.getAttributes=function(){return w===void 0&&F(this),w};let c=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return c===!1&&(c=r.getProgramParameter(g,og)),c},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=lg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=B,this.fragmentShader=R,this}var Eg=0,Ip=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new Up(e),n.set(e,i)),i}},Up=class{constructor(e){this.id=Eg++,this.code=e,this.usedTimes=0}};function Cg(t,e,n,i,r,a,s){let o=new Gf,l=new Ip,f=new Set,u=[],h=r.logarithmicDepthBuffer,p=r.vertexTextures,m=r.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return f.add(w),w===0?"uv":`uv${w}`}function b(w,c,M,S,y){let I=S.fog,N=y.geometry,z=w.isMeshStandardMaterial?S.environment:null,ee=(w.isMeshStandardMaterial?n:e).get(w.envMap||z),W=ee&&ee.mapping===ud?ee.image.height:null,ye=_[w.type];w.precision!==null&&(m=r.getMaxPrecision(w.precision),m!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",m,"instead."));let we=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Pe=we!==void 0?we.length:0,it=0;N.morphAttributes.position!==void 0&&(it=1),N.morphAttributes.normal!==void 0&&(it=2),N.morphAttributes.color!==void 0&&(it=3);let Ot,te,ve,Fe;if(ye){let In=ks[ye];Ot=In.vertexShader,te=In.fragmentShader}else Ot=w.vertexShader,te=w.fragmentShader,l.update(w),ve=l.getVertexShaderID(w),Fe=l.getFragmentShaderID(w);let Re=t.getRenderTarget(),ot=t.state.buffers.depth.getReversed(),gt=y.isInstancedMesh===!0,lt=y.isBatchedMesh===!0,Vn=!!w.map,Yn=!!w.matcap,on=!!ee,X=!!w.aoMap,Ir=!!w.lightMap,Q=!!w.bumpMap,le=!!w.normalMap,he=!!w.displacementMap,Ee=!!w.emissiveMap,Se=!!w.metalnessMap,U=!!w.roughnessMap,T=w.anisotropy>0,K=w.clearcoat>0,de=w.dispersion>0,ge=w.iridescence>0,ue=w.sheen>0,rt=w.transmission>0,ze=T&&!!w.anisotropyMap,Je=K&&!!w.clearcoatMap,mn=K&&!!w.clearcoatNormalMap,De=K&&!!w.clearcoatRoughnessMap,Ze=ge&&!!w.iridescenceMap,St=ge&&!!w.iridescenceThicknessMap,Dt=ue&&!!w.sheenColorMap,je=ue&&!!w.sheenRoughnessMap,dn=!!w.specularMap,Wt=!!w.specularColorMap,Wn=!!w.specularIntensityMap,J=rt&&!!w.transmissionMap,Ne=rt&&!!w.thicknessMap,fe=!!w.gradientMap,_e=!!w.alphaMap,Ge=w.alphaTest>0,Xe=!!w.alphaHash,zt=!!w.extensions,Ri=Mo;w.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(Ri=t.toneMapping);let br={shaderID:ye,shaderType:w.type,shaderName:w.name,vertexShader:Ot,fragmentShader:te,defines:w.defines,customVertexShaderID:ve,customFragmentShaderID:Fe,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:m,batching:lt,batchingColor:lt&&y._colorsTexture!==null,instancing:gt,instancingColor:gt&&y.instanceColor!==null,instancingMorph:gt&&y.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Re===null?t.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:Fl,alphaToCoverage:!!w.alphaToCoverage,map:Vn,matcap:Yn,envMap:on,envMapMode:on&&ee.mapping,envMapCubeUVHeight:W,aoMap:X,lightMap:Ir,bumpMap:Q,normalMap:le,displacementMap:p&&he,emissiveMap:Ee,normalMapObjectSpace:le&&w.normalMapType===m4,normalMapTangentSpace:le&&w.normalMapType===p4,metalnessMap:Se,roughnessMap:U,anisotropy:T,anisotropyMap:ze,clearcoat:K,clearcoatMap:Je,clearcoatNormalMap:mn,clearcoatRoughnessMap:De,dispersion:de,iridescence:ge,iridescenceMap:Ze,iridescenceThicknessMap:St,sheen:ue,sheenColorMap:Dt,sheenRoughnessMap:je,specularMap:dn,specularColorMap:Wt,specularIntensityMap:Wn,transmission:rt,transmissionMap:J,thicknessMap:Ne,gradientMap:fe,opaque:w.transparent===!1&&w.blending===Ul&&w.alphaToCoverage===!1,alphaMap:_e,alphaTest:Ge,alphaHash:Xe,combine:w.combine,mapUv:Vn&&g(w.map.channel),aoMapUv:X&&g(w.aoMap.channel),lightMapUv:Ir&&g(w.lightMap.channel),bumpMapUv:Q&&g(w.bumpMap.channel),normalMapUv:le&&g(w.normalMap.channel),displacementMapUv:he&&g(w.displacementMap.channel),emissiveMapUv:Ee&&g(w.emissiveMap.channel),metalnessMapUv:Se&&g(w.metalnessMap.channel),roughnessMapUv:U&&g(w.roughnessMap.channel),anisotropyMapUv:ze&&g(w.anisotropyMap.channel),clearcoatMapUv:Je&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:mn&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ze&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:St&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:je&&g(w.sheenRoughnessMap.channel),specularMapUv:dn&&g(w.specularMap.channel),specularColorMapUv:Wt&&g(w.specularColorMap.channel),specularIntensityMapUv:Wn&&g(w.specularIntensityMap.channel),transmissionMapUv:J&&g(w.transmissionMap.channel),thicknessMapUv:Ne&&g(w.thicknessMap.channel),alphaMapUv:_e&&g(w.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(le||T),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!N.attributes.uv&&(Vn||_e),fog:!!I,useFog:w.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ot,skinning:y.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Pe,morphTextureStride:it,numDirLights:c.directional.length,numPointLights:c.point.length,numSpotLights:c.spot.length,numSpotLightMaps:c.spotLightMap.length,numRectAreaLights:c.rectArea.length,numHemiLights:c.hemi.length,numDirLightShadows:c.directionalShadowMap.length,numPointLightShadows:c.pointShadowMap.length,numSpotLightShadows:c.spotShadowMap.length,numSpotLightShadowsWithMaps:c.numSpotLightShadowsWithMaps,numLightProbes:c.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:w.dithering,shadowMapEnabled:t.shadowMap.enabled&&M.length>0,shadowMapType:t.shadowMap.type,toneMapping:Ri,decodeVideoTexture:Vn&&w.map.isVideoTexture===!0&&bn.getTransfer(w.map.colorSpace)===Un,decodeVideoTextureEmissive:Ee&&w.emissiveMap.isVideoTexture===!0&&bn.getTransfer(w.emissiveMap.colorSpace)===Un,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Rs,flipSided:w.side===Hr,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:zt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&w.extensions.multiDraw===!0||lt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return br.vertexUv1s=f.has(1),br.vertexUv2s=f.has(2),br.vertexUv3s=f.has(3),f.clear(),br}function x(w){let c=[];if(w.shaderID?c.push(w.shaderID):(c.push(w.customVertexShaderID),c.push(w.customFragmentShaderID)),w.defines!==void 0)for(let M in w.defines)c.push(M),c.push(w.defines[M]);return w.isRawShaderMaterial===!1&&(v(c,w),D(c,w),c.push(t.outputColorSpace)),c.push(w.customProgramCacheKey),c.join()}function v(w,c){w.push(c.precision),w.push(c.outputColorSpace),w.push(c.envMapMode),w.push(c.envMapCubeUVHeight),w.push(c.mapUv),w.push(c.alphaMapUv),w.push(c.lightMapUv),w.push(c.aoMapUv),w.push(c.bumpMapUv),w.push(c.normalMapUv),w.push(c.displacementMapUv),w.push(c.emissiveMapUv),w.push(c.metalnessMapUv),w.push(c.roughnessMapUv),w.push(c.anisotropyMapUv),w.push(c.clearcoatMapUv),w.push(c.clearcoatNormalMapUv),w.push(c.clearcoatRoughnessMapUv),w.push(c.iridescenceMapUv),w.push(c.iridescenceThicknessMapUv),w.push(c.sheenColorMapUv),w.push(c.sheenRoughnessMapUv),w.push(c.specularMapUv),w.push(c.specularColorMapUv),w.push(c.specularIntensityMapUv),w.push(c.transmissionMapUv),w.push(c.thicknessMapUv),w.push(c.combine),w.push(c.fogExp2),w.push(c.sizeAttenuation),w.push(c.morphTargetsCount),w.push(c.morphAttributeCount),w.push(c.numDirLights),w.push(c.numPointLights),w.push(c.numSpotLights),w.push(c.numSpotLightMaps),w.push(c.numHemiLights),w.push(c.numRectAreaLights),w.push(c.numDirLightShadows),w.push(c.numPointLightShadows),w.push(c.numSpotLightShadows),w.push(c.numSpotLightShadowsWithMaps),w.push(c.numLightProbes),w.push(c.shadowMapType),w.push(c.toneMapping),w.push(c.numClippingPlanes),w.push(c.numClipIntersection),w.push(c.depthPacking)}function D(w,c){o.disableAll(),c.supportsVertexTextures&&o.enable(0),c.instancing&&o.enable(1),c.instancingColor&&o.enable(2),c.instancingMorph&&o.enable(3),c.matcap&&o.enable(4),c.envMap&&o.enable(5),c.normalMapObjectSpace&&o.enable(6),c.normalMapTangentSpace&&o.enable(7),c.clearcoat&&o.enable(8),c.iridescence&&o.enable(9),c.alphaTest&&o.enable(10),c.vertexColors&&o.enable(11),c.vertexAlphas&&o.enable(12),c.vertexUv1s&&o.enable(13),c.vertexUv2s&&o.enable(14),c.vertexUv3s&&o.enable(15),c.vertexTangents&&o.enable(16),c.anisotropy&&o.enable(17),c.alphaHash&&o.enable(18),c.batching&&o.enable(19),c.dispersion&&o.enable(20),c.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),c.fog&&o.enable(0),c.useFog&&o.enable(1),c.flatShading&&o.enable(2),c.logarithmicDepthBuffer&&o.enable(3),c.reverseDepthBuffer&&o.enable(4),c.skinning&&o.enable(5),c.morphTargets&&o.enable(6),c.morphNormals&&o.enable(7),c.morphColors&&o.enable(8),c.premultipliedAlpha&&o.enable(9),c.shadowMapEnabled&&o.enable(10),c.doubleSided&&o.enable(11),c.flipSided&&o.enable(12),c.useDepthPacking&&o.enable(13),c.dithering&&o.enable(14),c.transmission&&o.enable(15),c.sheen&&o.enable(16),c.opaque&&o.enable(17),c.pointsUvs&&o.enable(18),c.decodeVideoTexture&&o.enable(19),c.decodeVideoTextureEmissive&&o.enable(20),c.alphaToCoverage&&o.enable(21),w.push(o.mask)}function A(w){let c=_[w.type],M;if(c){let S=ks[c];M=E4.clone(S.uniforms)}else M=w.uniforms;return M}function B(w,c){let M;for(let S=0,y=u.length;S<y;S++){let I=u[S];if(I.cacheKey===c){M=I,++M.usedTimes;break}}return M===void 0&&(M=new Dg(t,c,w,a),u.push(M)),M}function R(w){if(--w.usedTimes===0){let c=u.indexOf(w);u[c]=u[u.length-1],u.pop(),w.destroy()}}function F(w){l.remove(w)}function V(){l.dispose()}return{getParameters:b,getProgramCacheKey:x,getUniforms:A,acquireProgram:B,releaseProgram:R,releaseShaderCache:F,programs:u,dispose:V}}function Pg(){let t=new WeakMap;function e(s){return t.has(s)}function n(s){let o=t.get(s);return o===void 0&&(o={},t.set(s,o)),o}function i(s){t.delete(s)}function r(s,o,l){t.get(s)[o]=l}function a(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:a}}function Rg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function q4(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Z4(){let t=[],e=0,n=[],i=[],r=[];function a(){e=0,n.length=0,i.length=0,r.length=0}function s(h,p,m,_,g,b){let x=t[e];return x===void 0?(x={id:h.id,object:h,geometry:p,material:m,groupOrder:_,renderOrder:h.renderOrder,z:g,group:b},t[e]=x):(x.id=h.id,x.object=h,x.geometry=p,x.material=m,x.groupOrder=_,x.renderOrder=h.renderOrder,x.z=g,x.group=b),e++,x}function o(h,p,m,_,g,b){let x=s(h,p,m,_,g,b);m.transmission>0?i.push(x):m.transparent===!0?r.push(x):n.push(x)}function l(h,p,m,_,g,b){let x=s(h,p,m,_,g,b);m.transmission>0?i.unshift(x):m.transparent===!0?r.unshift(x):n.unshift(x)}function f(h,p){n.length>1&&n.sort(h||Rg),i.length>1&&i.sort(p||q4),r.length>1&&r.sort(p||q4)}function u(){for(let h=e,p=t.length;h<p;h++){let m=t[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:r,init:a,push:o,unshift:l,finish:u,sort:f}}function Lg(){let t=new WeakMap;function e(i,r){let a=t.get(i),s;return a===void 0?(s=new Z4,t.set(i,[s])):r>=a.length?(s=new Z4,a.push(s)):s=a[r],s}function n(){t=new WeakMap}return{get:e,dispose:n}}function Ig(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new j,color:new Kt};break;case"SpotLight":n={position:new j,direction:new j,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new j,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new j,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":n={color:new Kt,position:new j,halfWidth:new j,halfHeight:new j};break}return t[e.id]=n,n}}}function Ug(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new cn};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new cn};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new cn,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var kg=0;function Fg(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Bg(t){let e=new Ig,n=Ug(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)i.probe.push(new j);let r=new j,a=new Tn,s=new Tn;function o(f){let u=0,h=0,p=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let m=0,_=0,g=0,b=0,x=0,v=0,D=0,A=0,B=0,R=0,F=0;f.sort(Fg);for(let w=0,c=f.length;w<c;w++){let M=f[w],S=M.color,y=M.intensity,I=M.distance,N=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)u+=S.r*y,h+=S.g*y,p+=S.b*y;else if(M.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(M.sh.coefficients[z],y);F++}else if(M.isDirectionalLight){let z=e.get(M);if(z.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let ee=M.shadow,W=n.get(M);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,i.directionalShadow[m]=W,i.directionalShadowMap[m]=N,i.directionalShadowMatrix[m]=M.shadow.matrix,v++}i.directional[m]=z,m++}else if(M.isSpotLight){let z=e.get(M);z.position.setFromMatrixPosition(M.matrixWorld),z.color.copy(S).multiplyScalar(y),z.distance=I,z.coneCos=Math.cos(M.angle),z.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),z.decay=M.decay,i.spot[g]=z;let ee=M.shadow;if(M.map&&(i.spotLightMap[B]=M.map,B++,ee.updateMatrices(M),M.castShadow&&R++),i.spotLightMatrix[g]=ee.matrix,M.castShadow){let W=n.get(M);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,i.spotShadow[g]=W,i.spotShadowMap[g]=N,A++}g++}else if(M.isRectAreaLight){let z=e.get(M);z.color.copy(S).multiplyScalar(y),z.halfWidth.set(M.width*.5,0,0),z.halfHeight.set(0,M.height*.5,0),i.rectArea[b]=z,b++}else if(M.isPointLight){let z=e.get(M);if(z.color.copy(M.color).multiplyScalar(M.intensity),z.distance=M.distance,z.decay=M.decay,M.castShadow){let ee=M.shadow,W=n.get(M);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,W.shadowCameraNear=ee.camera.near,W.shadowCameraFar=ee.camera.far,i.pointShadow[_]=W,i.pointShadowMap[_]=N,i.pointShadowMatrix[_]=M.shadow.matrix,D++}i.point[_]=z,_++}else if(M.isHemisphereLight){let z=e.get(M);z.skyColor.copy(M.color).multiplyScalar(y),z.groundColor.copy(M.groundColor).multiplyScalar(y),i.hemi[x]=z,x++}}b>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ue.LTC_FLOAT_1,i.rectAreaLTC2=Ue.LTC_FLOAT_2):(i.rectAreaLTC1=Ue.LTC_HALF_1,i.rectAreaLTC2=Ue.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=p;let V=i.hash;(V.directionalLength!==m||V.pointLength!==_||V.spotLength!==g||V.rectAreaLength!==b||V.hemiLength!==x||V.numDirectionalShadows!==v||V.numPointShadows!==D||V.numSpotShadows!==A||V.numSpotMaps!==B||V.numLightProbes!==F)&&(i.directional.length=m,i.spot.length=g,i.rectArea.length=b,i.point.length=_,i.hemi.length=x,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=D,i.pointShadowMap.length=D,i.spotShadow.length=A,i.spotShadowMap.length=A,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=D,i.spotLightMatrix.length=A+B-R,i.spotLightMap.length=B,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=F,V.directionalLength=m,V.pointLength=_,V.spotLength=g,V.rectAreaLength=b,V.hemiLength=x,V.numDirectionalShadows=v,V.numPointShadows=D,V.numSpotShadows=A,V.numSpotMaps=B,V.numLightProbes=F,i.version=kg++)}function l(f,u){let h=0,p=0,m=0,_=0,g=0,b=u.matrixWorldInverse;for(let x=0,v=f.length;x<v;x++){let D=f[x];if(D.isDirectionalLight){let A=i.directional[h];A.direction.setFromMatrixPosition(D.matrixWorld),r.setFromMatrixPosition(D.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(b),h++}else if(D.isSpotLight){let A=i.spot[m];A.position.setFromMatrixPosition(D.matrixWorld),A.position.applyMatrix4(b),A.direction.setFromMatrixPosition(D.matrixWorld),r.setFromMatrixPosition(D.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(b),m++}else if(D.isRectAreaLight){let A=i.rectArea[_];A.position.setFromMatrixPosition(D.matrixWorld),A.position.applyMatrix4(b),s.identity(),a.copy(D.matrixWorld),a.premultiply(b),s.extractRotation(a),A.halfWidth.set(D.width*.5,0,0),A.halfHeight.set(0,D.height*.5,0),A.halfWidth.applyMatrix4(s),A.halfHeight.applyMatrix4(s),_++}else if(D.isPointLight){let A=i.point[p];A.position.setFromMatrixPosition(D.matrixWorld),A.position.applyMatrix4(b),p++}else if(D.isHemisphereLight){let A=i.hemi[g];A.direction.setFromMatrixPosition(D.matrixWorld),A.direction.transformDirection(b),g++}}}return{setup:o,setupView:l,state:i}}function j4(t){let e=new Bg(t),n=[],i=[];function r(u){f.camera=u,n.length=0,i.length=0}function a(u){n.push(u)}function s(u){i.push(u)}function o(){e.setup(n)}function l(u){e.setupView(n,u)}let f={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:f,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:s}}function Hg(t){let e=new WeakMap;function n(r,a=0){let s=e.get(r),o;return s===void 0?(o=new j4(t),e.set(r,[o])):a>=s.length?(o=new j4(t),s.push(o)):o=s[a],o}function i(){e=new WeakMap}return{get:n,dispose:i}}var Ng=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vg=`uniform sampler2D shadow_pass;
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
}`;function Og(t,e,n){let i=new ed,r=new cn,a=new cn,s=new Ii,o=new Qu({depthPacking:h4}),l=new qu,f={},u=n.maxTextureSize,h={[ho]:Hr,[Hr]:ho,[Rs]:Rs},p=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new cn},radius:{value:4}},vertexShader:Ng,fragmentShader:Vg}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let _=new Ni;_.setAttribute("position",new Hi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new An(_,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tp;let x=this.type;this.render=function(R,F,V){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||R.length===0)return;let w=t.getRenderTarget(),c=t.getActiveCubeFace(),M=t.getActiveMipmapLevel(),S=t.state;S.setBlending(_o),S.buffers.color.setClear(1,1,1,1),S.buffers.depth.setTest(!0),S.setScissorTest(!1);let y=x!==Ps&&this.type===Ps,I=x===Ps&&this.type!==Ps;for(let N=0,z=R.length;N<z;N++){let ee=R[N],W=ee.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);let ye=W.getFrameExtents();if(r.multiply(ye),a.copy(W.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(a.x=Math.floor(u/ye.x),r.x=a.x*ye.x,W.mapSize.x=a.x),r.y>u&&(a.y=Math.floor(u/ye.y),r.y=a.y*ye.y,W.mapSize.y=a.y)),W.map===null||y===!0||I===!0){let Pe=this.type!==Ps?{minFilter:ea,magFilter:ea}:{};W.map!==null&&W.map.dispose(),W.map=new Ha(r.x,r.y,Pe),W.map.texture.name=ee.name+".shadowMap",W.camera.updateProjectionMatrix()}t.setRenderTarget(W.map),t.clear();let we=W.getViewportCount();for(let Pe=0;Pe<we;Pe++){let it=W.getViewport(Pe);s.set(a.x*it.x,a.y*it.y,a.x*it.z,a.y*it.w),S.viewport(s),W.updateMatrices(ee,Pe),i=W.getFrustum(),A(F,V,W.camera,ee,this.type)}W.isPointLightShadow!==!0&&this.type===Ps&&v(W,V),W.needsUpdate=!1}x=this.type,b.needsUpdate=!1,t.setRenderTarget(w,c,M)};function v(R,F){let V=e.update(g);p.defines.VSM_SAMPLES!==R.blurSamples&&(p.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Ha(r.x,r.y)),p.uniforms.shadow_pass.value=R.map.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,t.setRenderTarget(R.mapPass),t.clear(),t.renderBufferDirect(F,null,V,p,g,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,t.setRenderTarget(R.map),t.clear(),t.renderBufferDirect(F,null,V,m,g,null)}function D(R,F,V,w){let c=null,M=V.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(M!==void 0)c=M;else if(c=V.isPointLight===!0?l:o,t.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0){let S=c.uuid,y=F.uuid,I=f[S];I===void 0&&(I={},f[S]=I);let N=I[y];N===void 0&&(N=c.clone(),I[y]=N,F.addEventListener("dispose",B)),c=N}if(c.visible=F.visible,c.wireframe=F.wireframe,w===Ps?c.side=F.shadowSide!==null?F.shadowSide:F.side:c.side=F.shadowSide!==null?F.shadowSide:h[F.side],c.alphaMap=F.alphaMap,c.alphaTest=F.alphaTest,c.map=F.map,c.clipShadows=F.clipShadows,c.clippingPlanes=F.clippingPlanes,c.clipIntersection=F.clipIntersection,c.displacementMap=F.displacementMap,c.displacementScale=F.displacementScale,c.displacementBias=F.displacementBias,c.wireframeLinewidth=F.wireframeLinewidth,c.linewidth=F.linewidth,V.isPointLight===!0&&c.isMeshDistanceMaterial===!0){let S=t.properties.get(c);S.light=V}return c}function A(R,F,V,w,c){if(R.visible===!1)return;if(R.layers.test(F.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&c===Ps)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,R.matrixWorld);let y=e.update(R),I=R.material;if(Array.isArray(I)){let N=y.groups;for(let z=0,ee=N.length;z<ee;z++){let W=N[z],ye=I[W.materialIndex];if(ye&&ye.visible){let we=D(R,ye,w,c);R.onBeforeShadow(t,R,F,V,y,we,W),t.renderBufferDirect(V,null,y,we,R,W),R.onAfterShadow(t,R,F,V,y,we,W)}}}else if(I.visible){let N=D(R,I,w,c);R.onBeforeShadow(t,R,F,V,y,N,null),t.renderBufferDirect(V,null,y,N,R,null),R.onAfterShadow(t,R,F,V,y,N,null)}}let S=R.children;for(let y=0,I=S.length;y<I;y++)A(S[y],F,V,w,c)}function B(R){R.target.removeEventListener("dispose",B);for(let V in f){let w=f[V],c=R.target.uuid;c in w&&(w[c].dispose(),delete w[c])}}}var $g={[o0]:Jf,[l0]:d0,[f0]:u0,[po]:c0,[Jf]:o0,[d0]:l0,[u0]:f0,[c0]:po};function zg(t,e){function n(){let J=!1,Ne=new Ii,fe=null,_e=new Ii(0,0,0,0);return{setMask:function(Ge){fe!==Ge&&!J&&(t.colorMask(Ge,Ge,Ge,Ge),fe=Ge)},setLocked:function(Ge){J=Ge},setClear:function(Ge,Xe,zt,Ri,br){br===!0&&(Ge*=Ri,Xe*=Ri,zt*=Ri),Ne.set(Ge,Xe,zt,Ri),_e.equals(Ne)===!1&&(t.clearColor(Ge,Xe,zt,Ri),_e.copy(Ne))},reset:function(){J=!1,fe=null,_e.set(-1,0,0,0)}}}function i(){let J=!1,Ne=!1,fe=null,_e=null,Ge=null;return{setReversed:function(Xe){if(Ne!==Xe){let zt=e.get("EXT_clip_control");Ne?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT);let Ri=Ge;Ge=null,this.setClear(Ri)}Ne=Xe},getReversed:function(){return Ne},setTest:function(Xe){Xe?Re(t.DEPTH_TEST):ot(t.DEPTH_TEST)},setMask:function(Xe){fe!==Xe&&!J&&(t.depthMask(Xe),fe=Xe)},setFunc:function(Xe){if(Ne&&(Xe=$g[Xe]),_e!==Xe){switch(Xe){case o0:t.depthFunc(t.NEVER);break;case Jf:t.depthFunc(t.ALWAYS);break;case l0:t.depthFunc(t.LESS);break;case po:t.depthFunc(t.LEQUAL);break;case f0:t.depthFunc(t.EQUAL);break;case c0:t.depthFunc(t.GEQUAL);break;case d0:t.depthFunc(t.GREATER);break;case u0:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}_e=Xe}},setLocked:function(Xe){J=Xe},setClear:function(Xe){Ge!==Xe&&(Ne&&(Xe=1-Xe),t.clearDepth(Xe),Ge=Xe)},reset:function(){J=!1,fe=null,_e=null,Ge=null,Ne=!1}}}function r(){let J=!1,Ne=null,fe=null,_e=null,Ge=null,Xe=null,zt=null,Ri=null,br=null;return{setTest:function(In){J||(In?Re(t.STENCIL_TEST):ot(t.STENCIL_TEST))},setMask:function(In){Ne!==In&&!J&&(t.stencilMask(In),Ne=In)},setFunc:function(In,as,ro){(fe!==In||_e!==as||Ge!==ro)&&(t.stencilFunc(In,as,ro),fe=In,_e=as,Ge=ro)},setOp:function(In,as,ro){(Xe!==In||zt!==as||Ri!==ro)&&(t.stencilOp(In,as,ro),Xe=In,zt=as,Ri=ro)},setLocked:function(In){J=In},setClear:function(In){br!==In&&(t.clearStencil(In),br=In)},reset:function(){J=!1,Ne=null,fe=null,_e=null,Ge=null,Xe=null,zt=null,Ri=null,br=null}}}let a=new n,s=new i,o=new r,l=new WeakMap,f=new WeakMap,u={},h={},p=new WeakMap,m=[],_=null,g=!1,b=null,x=null,v=null,D=null,A=null,B=null,R=null,F=new Kt(0,0,0),V=0,w=!1,c=null,M=null,S=null,y=null,I=null,N=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,ee=0,W=t.getParameter(t.VERSION);W.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=ee>=1):W.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=ee>=2);let ye=null,we={},Pe=t.getParameter(t.SCISSOR_BOX),it=t.getParameter(t.VIEWPORT),Ot=new Ii().fromArray(Pe),te=new Ii().fromArray(it);function ve(J,Ne,fe,_e){let Ge=new Uint8Array(4),Xe=t.createTexture();t.bindTexture(J,Xe),t.texParameteri(J,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(J,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let zt=0;zt<fe;zt++)J===t.TEXTURE_3D||J===t.TEXTURE_2D_ARRAY?t.texImage3D(Ne,0,t.RGBA,1,1,_e,0,t.RGBA,t.UNSIGNED_BYTE,Ge):t.texImage2D(Ne+zt,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Ge);return Xe}let Fe={};Fe[t.TEXTURE_2D]=ve(t.TEXTURE_2D,t.TEXTURE_2D,1),Fe[t.TEXTURE_CUBE_MAP]=ve(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[t.TEXTURE_2D_ARRAY]=ve(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Fe[t.TEXTURE_3D]=ve(t.TEXTURE_3D,t.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),Re(t.DEPTH_TEST),s.setFunc(po),Q(!1),le(ep),Re(t.CULL_FACE),X(_o);function Re(J){u[J]!==!0&&(t.enable(J),u[J]=!0)}function ot(J){u[J]!==!1&&(t.disable(J),u[J]=!1)}function gt(J,Ne){return h[J]!==Ne?(t.bindFramebuffer(J,Ne),h[J]=Ne,J===t.DRAW_FRAMEBUFFER&&(h[t.FRAMEBUFFER]=Ne),J===t.FRAMEBUFFER&&(h[t.DRAW_FRAMEBUFFER]=Ne),!0):!1}function lt(J,Ne){let fe=m,_e=!1;if(J){fe=p.get(Ne),fe===void 0&&(fe=[],p.set(Ne,fe));let Ge=J.textures;if(fe.length!==Ge.length||fe[0]!==t.COLOR_ATTACHMENT0){for(let Xe=0,zt=Ge.length;Xe<zt;Xe++)fe[Xe]=t.COLOR_ATTACHMENT0+Xe;fe.length=Ge.length,_e=!0}}else fe[0]!==t.BACK&&(fe[0]=t.BACK,_e=!0);_e&&t.drawBuffers(fe)}function Vn(J){return _!==J?(t.useProgram(J),_=J,!0):!1}let Yn={[zo]:t.FUNC_ADD,[N3]:t.FUNC_SUBTRACT,[V3]:t.FUNC_REVERSE_SUBTRACT};Yn[O3]=t.MIN,Yn[$3]=t.MAX;let on={[z3]:t.ZERO,[X3]:t.ONE,[G3]:t.SRC_COLOR,[Fu]:t.SRC_ALPHA,[Z3]:t.SRC_ALPHA_SATURATE,[Q3]:t.DST_COLOR,[W3]:t.DST_ALPHA,[Y3]:t.ONE_MINUS_SRC_COLOR,[Bu]:t.ONE_MINUS_SRC_ALPHA,[q3]:t.ONE_MINUS_DST_COLOR,[J3]:t.ONE_MINUS_DST_ALPHA,[j3]:t.CONSTANT_COLOR,[K3]:t.ONE_MINUS_CONSTANT_COLOR,[e4]:t.CONSTANT_ALPHA,[t4]:t.ONE_MINUS_CONSTANT_ALPHA};function X(J,Ne,fe,_e,Ge,Xe,zt,Ri,br,In){if(J===_o){g===!0&&(ot(t.BLEND),g=!1);return}if(g===!1&&(Re(t.BLEND),g=!0),J!==H3){if(J!==b||In!==w){if((x!==zo||A!==zo)&&(t.blendEquation(t.FUNC_ADD),x=zo,A=zo),In)switch(J){case Ul:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case dd:t.blendFunc(t.ONE,t.ONE);break;case np:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case ip:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}else switch(J){case Ul:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case dd:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case np:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case ip:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}v=null,D=null,B=null,R=null,F.set(0,0,0),V=0,b=J,w=In}return}Ge=Ge||Ne,Xe=Xe||fe,zt=zt||_e,(Ne!==x||Ge!==A)&&(t.blendEquationSeparate(Yn[Ne],Yn[Ge]),x=Ne,A=Ge),(fe!==v||_e!==D||Xe!==B||zt!==R)&&(t.blendFuncSeparate(on[fe],on[_e],on[Xe],on[zt]),v=fe,D=_e,B=Xe,R=zt),(Ri.equals(F)===!1||br!==V)&&(t.blendColor(Ri.r,Ri.g,Ri.b,br),F.copy(Ri),V=br),b=J,w=!1}function Ir(J,Ne){J.side===Rs?ot(t.CULL_FACE):Re(t.CULL_FACE);let fe=J.side===Hr;Ne&&(fe=!fe),Q(fe),J.blending===Ul&&J.transparent===!1?X(_o):X(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),s.setFunc(J.depthFunc),s.setTest(J.depthTest),s.setMask(J.depthWrite),a.setMask(J.colorWrite);let _e=J.stencilWrite;o.setTest(_e),_e&&(o.setMask(J.stencilWriteMask),o.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),o.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),Ee(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?Re(t.SAMPLE_ALPHA_TO_COVERAGE):ot(t.SAMPLE_ALPHA_TO_COVERAGE)}function Q(J){c!==J&&(J?t.frontFace(t.CW):t.frontFace(t.CCW),c=J)}function le(J){J!==k3?(Re(t.CULL_FACE),J!==M&&(J===ep?t.cullFace(t.BACK):J===F3?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):ot(t.CULL_FACE),M=J}function he(J){J!==S&&(z&&t.lineWidth(J),S=J)}function Ee(J,Ne,fe){J?(Re(t.POLYGON_OFFSET_FILL),(y!==Ne||I!==fe)&&(t.polygonOffset(Ne,fe),y=Ne,I=fe)):ot(t.POLYGON_OFFSET_FILL)}function Se(J){J?Re(t.SCISSOR_TEST):ot(t.SCISSOR_TEST)}function U(J){J===void 0&&(J=t.TEXTURE0+N-1),ye!==J&&(t.activeTexture(J),ye=J)}function T(J,Ne,fe){fe===void 0&&(ye===null?fe=t.TEXTURE0+N-1:fe=ye);let _e=we[fe];_e===void 0&&(_e={type:void 0,texture:void 0},we[fe]=_e),(_e.type!==J||_e.texture!==Ne)&&(ye!==fe&&(t.activeTexture(fe),ye=fe),t.bindTexture(J,Ne||Fe[J]),_e.type=J,_e.texture=Ne)}function K(){let J=we[ye];J!==void 0&&J.type!==void 0&&(t.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function de(){try{t.compressedTexImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ge(){try{t.compressedTexImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ue(){try{t.texSubImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function rt(){try{t.texSubImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ze(){try{t.compressedTexSubImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Je(){try{t.compressedTexSubImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function mn(){try{t.texStorage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function De(){try{t.texStorage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Ze(){try{t.texImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function St(){try{t.texImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Dt(J){Ot.equals(J)===!1&&(t.scissor(J.x,J.y,J.z,J.w),Ot.copy(J))}function je(J){te.equals(J)===!1&&(t.viewport(J.x,J.y,J.z,J.w),te.copy(J))}function dn(J,Ne){let fe=f.get(Ne);fe===void 0&&(fe=new WeakMap,f.set(Ne,fe));let _e=fe.get(J);_e===void 0&&(_e=t.getUniformBlockIndex(Ne,J.name),fe.set(J,_e))}function Wt(J,Ne){let _e=f.get(Ne).get(J);l.get(Ne)!==_e&&(t.uniformBlockBinding(Ne,_e,J.__bindingPointIndex),l.set(Ne,_e))}function Wn(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),s.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),u={},ye=null,we={},h={},p=new WeakMap,m=[],_=null,g=!1,b=null,x=null,v=null,D=null,A=null,B=null,R=null,F=new Kt(0,0,0),V=0,w=!1,c=null,M=null,S=null,y=null,I=null,Ot.set(0,0,t.canvas.width,t.canvas.height),te.set(0,0,t.canvas.width,t.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:Re,disable:ot,bindFramebuffer:gt,drawBuffers:lt,useProgram:Vn,setBlending:X,setMaterial:Ir,setFlipSided:Q,setCullFace:le,setLineWidth:he,setPolygonOffset:Ee,setScissorTest:Se,activeTexture:U,bindTexture:T,unbindTexture:K,compressedTexImage2D:de,compressedTexImage3D:ge,texImage2D:Ze,texImage3D:St,updateUBOMapping:dn,uniformBlockBinding:Wt,texStorage2D:mn,texStorage3D:De,texSubImage2D:ue,texSubImage3D:rt,compressedTexSubImage2D:ze,compressedTexSubImage3D:Je,scissor:Dt,viewport:je,reset:Wn}}function Xg(t,e,n,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new cn,u=new WeakMap,h,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(U,T){return m?new OffscreenCanvas(U,T):Qc("canvas")}function g(U,T,K){let de=1,ge=Se(U);if((ge.width>K||ge.height>K)&&(de=K/Math.max(ge.width,ge.height)),de<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let ue=Math.floor(de*ge.width),rt=Math.floor(de*ge.height);h===void 0&&(h=_(ue,rt));let ze=T?_(ue,rt):h;return ze.width=ue,ze.height=rt,ze.getContext("2d").drawImage(U,0,0,ue,rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+ue+"x"+rt+")."),ze}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),U;return U}function b(U){return U.generateMipmaps}function x(U){t.generateMipmap(U)}function v(U){return U.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?t.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function D(U,T,K,de,ge=!1){if(U!==null){if(t[U]!==void 0)return t[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ue=T;if(T===t.RED&&(K===t.FLOAT&&(ue=t.R32F),K===t.HALF_FLOAT&&(ue=t.R16F),K===t.UNSIGNED_BYTE&&(ue=t.R8)),T===t.RED_INTEGER&&(K===t.UNSIGNED_BYTE&&(ue=t.R8UI),K===t.UNSIGNED_SHORT&&(ue=t.R16UI),K===t.UNSIGNED_INT&&(ue=t.R32UI),K===t.BYTE&&(ue=t.R8I),K===t.SHORT&&(ue=t.R16I),K===t.INT&&(ue=t.R32I)),T===t.RG&&(K===t.FLOAT&&(ue=t.RG32F),K===t.HALF_FLOAT&&(ue=t.RG16F),K===t.UNSIGNED_BYTE&&(ue=t.RG8)),T===t.RG_INTEGER&&(K===t.UNSIGNED_BYTE&&(ue=t.RG8UI),K===t.UNSIGNED_SHORT&&(ue=t.RG16UI),K===t.UNSIGNED_INT&&(ue=t.RG32UI),K===t.BYTE&&(ue=t.RG8I),K===t.SHORT&&(ue=t.RG16I),K===t.INT&&(ue=t.RG32I)),T===t.RGB_INTEGER&&(K===t.UNSIGNED_BYTE&&(ue=t.RGB8UI),K===t.UNSIGNED_SHORT&&(ue=t.RGB16UI),K===t.UNSIGNED_INT&&(ue=t.RGB32UI),K===t.BYTE&&(ue=t.RGB8I),K===t.SHORT&&(ue=t.RGB16I),K===t.INT&&(ue=t.RGB32I)),T===t.RGBA_INTEGER&&(K===t.UNSIGNED_BYTE&&(ue=t.RGBA8UI),K===t.UNSIGNED_SHORT&&(ue=t.RGBA16UI),K===t.UNSIGNED_INT&&(ue=t.RGBA32UI),K===t.BYTE&&(ue=t.RGBA8I),K===t.SHORT&&(ue=t.RGBA16I),K===t.INT&&(ue=t.RGBA32I)),T===t.RGB&&K===t.UNSIGNED_INT_5_9_9_9_REV&&(ue=t.RGB9_E5),T===t.RGBA){let rt=ge?Wc:bn.getTransfer(de);K===t.FLOAT&&(ue=t.RGBA32F),K===t.HALF_FLOAT&&(ue=t.RGBA16F),K===t.UNSIGNED_BYTE&&(ue=rt===Un?t.SRGB8_ALPHA8:t.RGBA8),K===t.UNSIGNED_SHORT_4_4_4_4&&(ue=t.RGBA4),K===t.UNSIGNED_SHORT_5_5_5_1&&(ue=t.RGB5_A1)}return(ue===t.R16F||ue===t.R32F||ue===t.RG16F||ue===t.RG32F||ue===t.RGBA16F||ue===t.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function A(U,T){let K;return U?T===null||T===Us||T===Xl?K=t.DEPTH24_STENCIL8:T===ds?K=t.DEPTH32F_STENCIL8:T===Qf&&(K=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Us||T===Xl?K=t.DEPTH_COMPONENT24:T===ds?K=t.DEPTH_COMPONENT32F:T===Qf&&(K=t.DEPTH_COMPONENT16),K}function B(U,T){return b(U)===!0||U.isFramebufferTexture&&U.minFilter!==ea&&U.minFilter!==Zi?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function R(U){let T=U.target;T.removeEventListener("dispose",R),V(T),T.isVideoTexture&&u.delete(T)}function F(U){let T=U.target;T.removeEventListener("dispose",F),c(T)}function V(U){let T=i.get(U);if(T.__webglInit===void 0)return;let K=U.source,de=p.get(K);if(de){let ge=de[T.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&w(U),Object.keys(de).length===0&&p.delete(K)}i.remove(U)}function w(U){let T=i.get(U);t.deleteTexture(T.__webglTexture);let K=U.source,de=p.get(K);delete de[T.__cacheKey],s.memory.textures--}function c(U){let T=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(T.__webglFramebuffer[de]))for(let ge=0;ge<T.__webglFramebuffer[de].length;ge++)t.deleteFramebuffer(T.__webglFramebuffer[de][ge]);else t.deleteFramebuffer(T.__webglFramebuffer[de]);T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer[de])}else{if(Array.isArray(T.__webglFramebuffer))for(let de=0;de<T.__webglFramebuffer.length;de++)t.deleteFramebuffer(T.__webglFramebuffer[de]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&t.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let de=0;de<T.__webglColorRenderbuffer.length;de++)T.__webglColorRenderbuffer[de]&&t.deleteRenderbuffer(T.__webglColorRenderbuffer[de]);T.__webglDepthRenderbuffer&&t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let K=U.textures;for(let de=0,ge=K.length;de<ge;de++){let ue=i.get(K[de]);ue.__webglTexture&&(t.deleteTexture(ue.__webglTexture),s.memory.textures--),i.remove(K[de])}i.remove(U)}let M=0;function S(){M=0}function y(){let U=M;return U>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+r.maxTextures),M+=1,U}function I(U){let T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function N(U,T){let K=i.get(U);if(U.isVideoTexture&&he(U),U.isRenderTargetTexture===!1&&U.version>0&&K.__version!==U.version){let de=U.image;if(de===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(K,U,T);return}}n.bindTexture(t.TEXTURE_2D,K.__webglTexture,t.TEXTURE0+T)}function z(U,T){let K=i.get(U);if(U.version>0&&K.__version!==U.version){te(K,U,T);return}n.bindTexture(t.TEXTURE_2D_ARRAY,K.__webglTexture,t.TEXTURE0+T)}function ee(U,T){let K=i.get(U);if(U.version>0&&K.__version!==U.version){te(K,U,T);return}n.bindTexture(t.TEXTURE_3D,K.__webglTexture,t.TEXTURE0+T)}function W(U,T){let K=i.get(U);if(U.version>0&&K.__version!==U.version){ve(K,U,T);return}n.bindTexture(t.TEXTURE_CUBE_MAP,K.__webglTexture,t.TEXTURE0+T)}let ye={[Xo]:t.REPEAT,[$o]:t.CLAMP_TO_EDGE,[Hu]:t.MIRRORED_REPEAT},we={[ea]:t.NEAREST,[d4]:t.NEAREST_MIPMAP_NEAREST,[hd]:t.NEAREST_MIPMAP_LINEAR,[Zi]:t.LINEAR,[m0]:t.LINEAR_MIPMAP_NEAREST,[Ls]:t.LINEAR_MIPMAP_LINEAR},Pe={[x4]:t.NEVER,[v4]:t.ALWAYS,[b4]:t.LESS,[Md]:t.LEQUAL,[_4]:t.EQUAL,[y4]:t.GEQUAL,[M4]:t.GREATER,[g4]:t.NOTEQUAL};function it(U,T){if(T.type===ds&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Zi||T.magFilter===m0||T.magFilter===hd||T.magFilter===Ls||T.minFilter===Zi||T.minFilter===m0||T.minFilter===hd||T.minFilter===Ls)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(U,t.TEXTURE_WRAP_S,ye[T.wrapS]),t.texParameteri(U,t.TEXTURE_WRAP_T,ye[T.wrapT]),(U===t.TEXTURE_3D||U===t.TEXTURE_2D_ARRAY)&&t.texParameteri(U,t.TEXTURE_WRAP_R,ye[T.wrapR]),t.texParameteri(U,t.TEXTURE_MAG_FILTER,we[T.magFilter]),t.texParameteri(U,t.TEXTURE_MIN_FILTER,we[T.minFilter]),T.compareFunction&&(t.texParameteri(U,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(U,t.TEXTURE_COMPARE_FUNC,Pe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ea||T.minFilter!==hd&&T.minFilter!==Ls||T.type===ds&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");t.texParameterf(U,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ot(U,T){let K=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",R));let de=T.source,ge=p.get(de);ge===void 0&&(ge={},p.set(de,ge));let ue=I(T);if(ue!==U.__cacheKey){ge[ue]===void 0&&(ge[ue]={texture:t.createTexture(),usedTimes:0},s.memory.textures++,K=!0),ge[ue].usedTimes++;let rt=ge[U.__cacheKey];rt!==void 0&&(ge[U.__cacheKey].usedTimes--,rt.usedTimes===0&&w(T)),U.__cacheKey=ue,U.__webglTexture=ge[ue].texture}return K}function te(U,T,K){let de=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(de=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(de=t.TEXTURE_3D);let ge=Ot(U,T),ue=T.source;n.bindTexture(de,U.__webglTexture,t.TEXTURE0+K);let rt=i.get(ue);if(ue.version!==rt.__version||ge===!0){n.activeTexture(t.TEXTURE0+K);let ze=bn.getPrimaries(bn.workingColorSpace),Je=T.colorSpace===go?null:bn.getPrimaries(T.colorSpace),mn=T.colorSpace===go||ze===Je?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,mn);let De=g(T.image,!1,r.maxTextureSize);De=Ee(T,De);let Ze=a.convert(T.format,T.colorSpace),St=a.convert(T.type),Dt=D(T.internalFormat,Ze,St,T.colorSpace,T.isVideoTexture);it(de,T);let je,dn=T.mipmaps,Wt=T.isVideoTexture!==!0,Wn=rt.__version===void 0||ge===!0,J=ue.dataReady,Ne=B(T,De);if(T.isDepthTexture)Dt=A(T.format===kl,T.type),Wn&&(Wt?n.texStorage2D(t.TEXTURE_2D,1,Dt,De.width,De.height):n.texImage2D(t.TEXTURE_2D,0,Dt,De.width,De.height,0,Ze,St,null));else if(T.isDataTexture)if(dn.length>0){Wt&&Wn&&n.texStorage2D(t.TEXTURE_2D,Ne,Dt,dn[0].width,dn[0].height);for(let fe=0,_e=dn.length;fe<_e;fe++)je=dn[fe],Wt?J&&n.texSubImage2D(t.TEXTURE_2D,fe,0,0,je.width,je.height,Ze,St,je.data):n.texImage2D(t.TEXTURE_2D,fe,Dt,je.width,je.height,0,Ze,St,je.data);T.generateMipmaps=!1}else Wt?(Wn&&n.texStorage2D(t.TEXTURE_2D,Ne,Dt,De.width,De.height),J&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,De.width,De.height,Ze,St,De.data)):n.texImage2D(t.TEXTURE_2D,0,Dt,De.width,De.height,0,Ze,St,De.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Wt&&Wn&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ne,Dt,dn[0].width,dn[0].height,De.depth);for(let fe=0,_e=dn.length;fe<_e;fe++)if(je=dn[fe],T.format!==na)if(Ze!==null)if(Wt){if(J)if(T.layerUpdates.size>0){let Ge=vp(je.width,je.height,T.format,T.type);for(let Xe of T.layerUpdates){let zt=je.data.subarray(Xe*Ge/je.data.BYTES_PER_ELEMENT,(Xe+1)*Ge/je.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,fe,0,0,Xe,je.width,je.height,1,Ze,zt)}T.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,fe,0,0,0,je.width,je.height,De.depth,Ze,je.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,fe,Dt,je.width,je.height,De.depth,0,je.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?J&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,fe,0,0,0,je.width,je.height,De.depth,Ze,St,je.data):n.texImage3D(t.TEXTURE_2D_ARRAY,fe,Dt,je.width,je.height,De.depth,0,Ze,St,je.data)}else{Wt&&Wn&&n.texStorage2D(t.TEXTURE_2D,Ne,Dt,dn[0].width,dn[0].height);for(let fe=0,_e=dn.length;fe<_e;fe++)je=dn[fe],T.format!==na?Ze!==null?Wt?J&&n.compressedTexSubImage2D(t.TEXTURE_2D,fe,0,0,je.width,je.height,Ze,je.data):n.compressedTexImage2D(t.TEXTURE_2D,fe,Dt,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?J&&n.texSubImage2D(t.TEXTURE_2D,fe,0,0,je.width,je.height,Ze,St,je.data):n.texImage2D(t.TEXTURE_2D,fe,Dt,je.width,je.height,0,Ze,St,je.data)}else if(T.isDataArrayTexture)if(Wt){if(Wn&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ne,Dt,De.width,De.height,De.depth),J)if(T.layerUpdates.size>0){let fe=vp(De.width,De.height,T.format,T.type);for(let _e of T.layerUpdates){let Ge=De.data.subarray(_e*fe/De.data.BYTES_PER_ELEMENT,(_e+1)*fe/De.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,_e,De.width,De.height,1,Ze,St,Ge)}T.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,De.width,De.height,De.depth,Ze,St,De.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,Dt,De.width,De.height,De.depth,0,Ze,St,De.data);else if(T.isData3DTexture)Wt?(Wn&&n.texStorage3D(t.TEXTURE_3D,Ne,Dt,De.width,De.height,De.depth),J&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,De.width,De.height,De.depth,Ze,St,De.data)):n.texImage3D(t.TEXTURE_3D,0,Dt,De.width,De.height,De.depth,0,Ze,St,De.data);else if(T.isFramebufferTexture){if(Wn)if(Wt)n.texStorage2D(t.TEXTURE_2D,Ne,Dt,De.width,De.height);else{let fe=De.width,_e=De.height;for(let Ge=0;Ge<Ne;Ge++)n.texImage2D(t.TEXTURE_2D,Ge,Dt,fe,_e,0,Ze,St,null),fe>>=1,_e>>=1}}else if(dn.length>0){if(Wt&&Wn){let fe=Se(dn[0]);n.texStorage2D(t.TEXTURE_2D,Ne,Dt,fe.width,fe.height)}for(let fe=0,_e=dn.length;fe<_e;fe++)je=dn[fe],Wt?J&&n.texSubImage2D(t.TEXTURE_2D,fe,0,0,Ze,St,je):n.texImage2D(t.TEXTURE_2D,fe,Dt,Ze,St,je);T.generateMipmaps=!1}else if(Wt){if(Wn){let fe=Se(De);n.texStorage2D(t.TEXTURE_2D,Ne,Dt,fe.width,fe.height)}J&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,Ze,St,De)}else n.texImage2D(t.TEXTURE_2D,0,Dt,Ze,St,De);b(T)&&x(de),rt.__version=ue.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function ve(U,T,K){if(T.image.length!==6)return;let de=Ot(U,T),ge=T.source;n.bindTexture(t.TEXTURE_CUBE_MAP,U.__webglTexture,t.TEXTURE0+K);let ue=i.get(ge);if(ge.version!==ue.__version||de===!0){n.activeTexture(t.TEXTURE0+K);let rt=bn.getPrimaries(bn.workingColorSpace),ze=T.colorSpace===go?null:bn.getPrimaries(T.colorSpace),Je=T.colorSpace===go||rt===ze?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je);let mn=T.isCompressedTexture||T.image[0].isCompressedTexture,De=T.image[0]&&T.image[0].isDataTexture,Ze=[];for(let _e=0;_e<6;_e++)!mn&&!De?Ze[_e]=g(T.image[_e],!0,r.maxCubemapSize):Ze[_e]=De?T.image[_e].image:T.image[_e],Ze[_e]=Ee(T,Ze[_e]);let St=Ze[0],Dt=a.convert(T.format,T.colorSpace),je=a.convert(T.type),dn=D(T.internalFormat,Dt,je,T.colorSpace),Wt=T.isVideoTexture!==!0,Wn=ue.__version===void 0||de===!0,J=ge.dataReady,Ne=B(T,St);it(t.TEXTURE_CUBE_MAP,T);let fe;if(mn){Wt&&Wn&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Ne,dn,St.width,St.height);for(let _e=0;_e<6;_e++){fe=Ze[_e].mipmaps;for(let Ge=0;Ge<fe.length;Ge++){let Xe=fe[Ge];T.format!==na?Dt!==null?Wt?J&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ge,0,0,Xe.width,Xe.height,Dt,Xe.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ge,dn,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?J&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ge,0,0,Xe.width,Xe.height,Dt,je,Xe.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ge,dn,Xe.width,Xe.height,0,Dt,je,Xe.data)}}}else{if(fe=T.mipmaps,Wt&&Wn){fe.length>0&&Ne++;let _e=Se(Ze[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Ne,dn,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(De){Wt?J&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Ze[_e].width,Ze[_e].height,Dt,je,Ze[_e].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,dn,Ze[_e].width,Ze[_e].height,0,Dt,je,Ze[_e].data);for(let Ge=0;Ge<fe.length;Ge++){let zt=fe[Ge].image[_e].image;Wt?J&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ge+1,0,0,zt.width,zt.height,Dt,je,zt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ge+1,dn,zt.width,zt.height,0,Dt,je,zt.data)}}else{Wt?J&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Dt,je,Ze[_e]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,dn,Dt,je,Ze[_e]);for(let Ge=0;Ge<fe.length;Ge++){let Xe=fe[Ge];Wt?J&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ge+1,0,0,Dt,je,Xe.image[_e]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ge+1,dn,Dt,je,Xe.image[_e])}}}b(T)&&x(t.TEXTURE_CUBE_MAP),ue.__version=ge.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function Fe(U,T,K,de,ge,ue){let rt=a.convert(K.format,K.colorSpace),ze=a.convert(K.type),Je=D(K.internalFormat,rt,ze,K.colorSpace),mn=i.get(T),De=i.get(K);if(De.__renderTarget=T,!mn.__hasExternalTextures){let Ze=Math.max(1,T.width>>ue),St=Math.max(1,T.height>>ue);ge===t.TEXTURE_3D||ge===t.TEXTURE_2D_ARRAY?n.texImage3D(ge,ue,Je,Ze,St,T.depth,0,rt,ze,null):n.texImage2D(ge,ue,Je,Ze,St,0,rt,ze,null)}n.bindFramebuffer(t.FRAMEBUFFER,U),le(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,de,ge,De.__webglTexture,0,Q(T)):(ge===t.TEXTURE_2D||ge>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,de,ge,De.__webglTexture,ue),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Re(U,T,K){if(t.bindRenderbuffer(t.RENDERBUFFER,U),T.depthBuffer){let de=T.depthTexture,ge=de&&de.isDepthTexture?de.type:null,ue=A(T.stencilBuffer,ge),rt=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ze=Q(T);le(T)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ze,ue,T.width,T.height):K?t.renderbufferStorageMultisample(t.RENDERBUFFER,ze,ue,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,ue,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,rt,t.RENDERBUFFER,U)}else{let de=T.textures;for(let ge=0;ge<de.length;ge++){let ue=de[ge],rt=a.convert(ue.format,ue.colorSpace),ze=a.convert(ue.type),Je=D(ue.internalFormat,rt,ze,ue.colorSpace),mn=Q(T);K&&le(T)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,mn,Je,T.width,T.height):le(T)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,mn,Je,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,Je,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ot(U,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let de=i.get(T.depthTexture);de.__renderTarget=T,(!de.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),N(T.depthTexture,0);let ge=de.__webglTexture,ue=Q(T);if(T.depthTexture.format===Il)le(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ge,0,ue):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ge,0);else if(T.depthTexture.format===kl)le(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ge,0,ue):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function gt(U){let T=i.get(U),K=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){let de=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),de){let ge=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,de.removeEventListener("dispose",ge)};de.addEventListener("dispose",ge),T.__depthDisposeCallback=ge}T.__boundDepthTexture=de}if(U.depthTexture&&!T.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");ot(T.__webglFramebuffer,U)}else if(K){T.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[de]),T.__webglDepthbuffer[de]===void 0)T.__webglDepthbuffer[de]=t.createRenderbuffer(),Re(T.__webglDepthbuffer[de],U,!1);else{let ge=U.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ue=T.__webglDepthbuffer[de];t.bindRenderbuffer(t.RENDERBUFFER,ue),t.framebufferRenderbuffer(t.FRAMEBUFFER,ge,t.RENDERBUFFER,ue)}}else if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),Re(T.__webglDepthbuffer,U,!1);else{let de=U.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ge=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ge),t.framebufferRenderbuffer(t.FRAMEBUFFER,de,t.RENDERBUFFER,ge)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function lt(U,T,K){let de=i.get(U);T!==void 0&&Fe(de.__webglFramebuffer,U,U.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),K!==void 0&&gt(U)}function Vn(U){let T=U.texture,K=i.get(U),de=i.get(T);U.addEventListener("dispose",F);let ge=U.textures,ue=U.isWebGLCubeRenderTarget===!0,rt=ge.length>1;if(rt||(de.__webglTexture===void 0&&(de.__webglTexture=t.createTexture()),de.__version=T.version,s.memory.textures++),ue){K.__webglFramebuffer=[];for(let ze=0;ze<6;ze++)if(T.mipmaps&&T.mipmaps.length>0){K.__webglFramebuffer[ze]=[];for(let Je=0;Je<T.mipmaps.length;Je++)K.__webglFramebuffer[ze][Je]=t.createFramebuffer()}else K.__webglFramebuffer[ze]=t.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){K.__webglFramebuffer=[];for(let ze=0;ze<T.mipmaps.length;ze++)K.__webglFramebuffer[ze]=t.createFramebuffer()}else K.__webglFramebuffer=t.createFramebuffer();if(rt)for(let ze=0,Je=ge.length;ze<Je;ze++){let mn=i.get(ge[ze]);mn.__webglTexture===void 0&&(mn.__webglTexture=t.createTexture(),s.memory.textures++)}if(U.samples>0&&le(U)===!1){K.__webglMultisampledFramebuffer=t.createFramebuffer(),K.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ze=0;ze<ge.length;ze++){let Je=ge[ze];K.__webglColorRenderbuffer[ze]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,K.__webglColorRenderbuffer[ze]);let mn=a.convert(Je.format,Je.colorSpace),De=a.convert(Je.type),Ze=D(Je.internalFormat,mn,De,Je.colorSpace,U.isXRRenderTarget===!0),St=Q(U);t.renderbufferStorageMultisample(t.RENDERBUFFER,St,Ze,U.width,U.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ze,t.RENDERBUFFER,K.__webglColorRenderbuffer[ze])}t.bindRenderbuffer(t.RENDERBUFFER,null),U.depthBuffer&&(K.__webglDepthRenderbuffer=t.createRenderbuffer(),Re(K.__webglDepthRenderbuffer,U,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ue){n.bindTexture(t.TEXTURE_CUBE_MAP,de.__webglTexture),it(t.TEXTURE_CUBE_MAP,T);for(let ze=0;ze<6;ze++)if(T.mipmaps&&T.mipmaps.length>0)for(let Je=0;Je<T.mipmaps.length;Je++)Fe(K.__webglFramebuffer[ze][Je],U,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Je);else Fe(K.__webglFramebuffer[ze],U,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0);b(T)&&x(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(rt){for(let ze=0,Je=ge.length;ze<Je;ze++){let mn=ge[ze],De=i.get(mn);n.bindTexture(t.TEXTURE_2D,De.__webglTexture),it(t.TEXTURE_2D,mn),Fe(K.__webglFramebuffer,U,mn,t.COLOR_ATTACHMENT0+ze,t.TEXTURE_2D,0),b(mn)&&x(t.TEXTURE_2D)}n.unbindTexture()}else{let ze=t.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ze=U.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ze,de.__webglTexture),it(ze,T),T.mipmaps&&T.mipmaps.length>0)for(let Je=0;Je<T.mipmaps.length;Je++)Fe(K.__webglFramebuffer[Je],U,T,t.COLOR_ATTACHMENT0,ze,Je);else Fe(K.__webglFramebuffer,U,T,t.COLOR_ATTACHMENT0,ze,0);b(T)&&x(ze),n.unbindTexture()}U.depthBuffer&&gt(U)}function Yn(U){let T=U.textures;for(let K=0,de=T.length;K<de;K++){let ge=T[K];if(b(ge)){let ue=v(U),rt=i.get(ge).__webglTexture;n.bindTexture(ue,rt),x(ue),n.unbindTexture()}}}let on=[],X=[];function Ir(U){if(U.samples>0){if(le(U)===!1){let T=U.textures,K=U.width,de=U.height,ge=t.COLOR_BUFFER_BIT,ue=U.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,rt=i.get(U),ze=T.length>1;if(ze)for(let Je=0;Je<T.length;Je++)n.bindFramebuffer(t.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Je,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,rt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Je,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,rt.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let Je=0;Je<T.length;Je++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ge|=t.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ge|=t.STENCIL_BUFFER_BIT)),ze){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,rt.__webglColorRenderbuffer[Je]);let mn=i.get(T[Je]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,mn,0)}t.blitFramebuffer(0,0,K,de,0,0,K,de,ge,t.NEAREST),l===!0&&(on.length=0,X.length=0,on.push(t.COLOR_ATTACHMENT0+Je),U.depthBuffer&&U.resolveDepthBuffer===!1&&(on.push(ue),X.push(ue),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,X)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,on))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ze)for(let Je=0;Je<T.length;Je++){n.bindFramebuffer(t.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Je,t.RENDERBUFFER,rt.__webglColorRenderbuffer[Je]);let mn=i.get(T[Je]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,rt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Je,t.TEXTURE_2D,mn,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,rt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){let T=U.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function Q(U){return Math.min(r.maxSamples,U.samples)}function le(U){let T=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function he(U){let T=s.render.frame;u.get(U)!==T&&(u.set(U,T),U.update())}function Ee(U,T){let K=U.colorSpace,de=U.format,ge=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||K!==Fl&&K!==go&&(bn.getTransfer(K)===Un?(de!==na||ge!==Is)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),T}function Se(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(f.width=U.naturalWidth||U.width,f.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(f.width=U.displayWidth,f.height=U.displayHeight):(f.width=U.width,f.height=U.height),f}this.allocateTextureUnit=y,this.resetTextureUnits=S,this.setTexture2D=N,this.setTexture2DArray=z,this.setTexture3D=ee,this.setTextureCube=W,this.rebindTextures=lt,this.setupRenderTarget=Vn,this.updateRenderTargetMipmap=Yn,this.updateMultisampleRenderTarget=Ir,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=Fe,this.useMultisampledRTT=le}function Gg(t,e){function n(i,r=go){let a,s=bn.getTransfer(r);if(i===Is)return t.UNSIGNED_BYTE;if(i===b0)return t.UNSIGNED_SHORT_4_4_4_4;if(i===_0)return t.UNSIGNED_SHORT_5_5_5_1;if(i===lp)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===sp)return t.BYTE;if(i===op)return t.SHORT;if(i===Qf)return t.UNSIGNED_SHORT;if(i===x0)return t.INT;if(i===Us)return t.UNSIGNED_INT;if(i===ds)return t.FLOAT;if(i===qf)return t.HALF_FLOAT;if(i===fp)return t.ALPHA;if(i===cp)return t.RGB;if(i===na)return t.RGBA;if(i===dp)return t.LUMINANCE;if(i===up)return t.LUMINANCE_ALPHA;if(i===Il)return t.DEPTH_COMPONENT;if(i===kl)return t.DEPTH_STENCIL;if(i===Zf)return t.RED;if(i===M0)return t.RED_INTEGER;if(i===hp)return t.RG;if(i===g0)return t.RG_INTEGER;if(i===y0)return t.RGBA_INTEGER;if(i===pd||i===md||i===xd||i===bd)if(s===Un)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===pd)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===md)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xd)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===bd)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===pd)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===md)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xd)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===bd)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===v0||i===S0||i===T0||i===A0)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===v0)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===S0)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===T0)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===A0)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===w0||i===D0||i===E0)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===w0||i===D0)return s===Un?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===E0)return s===Un?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===C0||i===P0||i===R0||i===L0||i===I0||i===U0||i===k0||i===F0||i===B0||i===H0||i===N0||i===V0||i===O0||i===$0)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===C0)return s===Un?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===P0)return s===Un?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===R0)return s===Un?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===L0)return s===Un?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===I0)return s===Un?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===U0)return s===Un?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===k0)return s===Un?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===F0)return s===Un?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===B0)return s===Un?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===H0)return s===Un?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===N0)return s===Un?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===V0)return s===Un?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===O0)return s===Un?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$0)return s===Un?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_d||i===z0||i===X0)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===_d)return s===Un?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===z0)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===X0)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===pp||i===G0||i===Y0||i===W0)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===_d)return a.COMPRESSED_RED_RGTC1_EXT;if(i===G0)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Y0)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===W0)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xl?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}var Yg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wg=`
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

}`,kp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,i){if(this.texture===null){let r=new Fr,a=e.properties.get(r);a.__webglTexture=n.texture,(n.depthNear!==i.depthNear||n.depthFar!==i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new oi({vertexShader:Yg,fragmentShader:Wg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new An(new zi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fp=class extends mo{constructor(e,n){super();let i=this,r=null,a=1,s=null,o="local-floor",l=1,f=null,u=null,h=null,p=null,m=null,_=null,g=new kp,b=n.getContextAttributes(),x=null,v=null,D=[],A=[],B=new cn,R=null,F=new gr;F.viewport=new Ii;let V=new gr;V.viewport=new Ii;let w=[F,V],c=new s0,M=null,S=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let ve=D[te];return ve===void 0&&(ve=new Yf,D[te]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(te){let ve=D[te];return ve===void 0&&(ve=new Yf,D[te]=ve),ve.getGripSpace()},this.getHand=function(te){let ve=D[te];return ve===void 0&&(ve=new Yf,D[te]=ve),ve.getHandSpace()};function y(te){let ve=A.indexOf(te.inputSource);if(ve===-1)return;let Fe=D[ve];Fe!==void 0&&(Fe.update(te.inputSource,te.frame,f||s),Fe.dispatchEvent({type:te.type,data:te.inputSource}))}function I(){r.removeEventListener("select",y),r.removeEventListener("selectstart",y),r.removeEventListener("selectend",y),r.removeEventListener("squeeze",y),r.removeEventListener("squeezestart",y),r.removeEventListener("squeezeend",y),r.removeEventListener("end",I),r.removeEventListener("inputsourceschange",N);for(let te=0;te<D.length;te++){let ve=A[te];ve!==null&&(A[te]=null,D[te].disconnect(ve))}M=null,S=null,g.reset(),e.setRenderTarget(x),m=null,p=null,h=null,r=null,v=null,Ot.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(B.width,B.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){a=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){o=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||s},this.setReferenceSpace=function(te){f=te},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return h},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(te){if(r=te,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",y),r.addEventListener("selectstart",y),r.addEventListener("selectend",y),r.addEventListener("squeeze",y),r.addEventListener("squeezestart",y),r.addEventListener("squeezeend",y),r.addEventListener("end",I),r.addEventListener("inputsourceschange",N),b.xrCompatible!==!0&&await n.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(B),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Fe=null,Re=null,ot=null;b.depth&&(ot=b.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Fe=b.stencil?kl:Il,Re=b.stencil?Xl:Us);let gt={colorFormat:n.RGBA8,depthFormat:ot,scaleFactor:a};h=new XRWebGLBinding(r,n),p=h.createProjectionLayer(gt),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),v=new Ha(p.textureWidth,p.textureHeight,{format:na,type:Is,depthTexture:new Nl(p.textureWidth,p.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,Fe),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let Fe={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(r,n,Fe),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new Ha(m.framebufferWidth,m.framebufferHeight,{format:na,type:Is,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),f=null,s=await r.requestReferenceSpace(o),Ot.setContext(r),Ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function N(te){for(let ve=0;ve<te.removed.length;ve++){let Fe=te.removed[ve],Re=A.indexOf(Fe);Re>=0&&(A[Re]=null,D[Re].disconnect(Fe))}for(let ve=0;ve<te.added.length;ve++){let Fe=te.added[ve],Re=A.indexOf(Fe);if(Re===-1){for(let gt=0;gt<D.length;gt++)if(gt>=A.length){A.push(Fe),Re=gt;break}else if(A[gt]===null){A[gt]=Fe,Re=gt;break}if(Re===-1)break}let ot=D[Re];ot&&ot.connect(Fe)}}let z=new j,ee=new j;function W(te,ve,Fe){z.setFromMatrixPosition(ve.matrixWorld),ee.setFromMatrixPosition(Fe.matrixWorld);let Re=z.distanceTo(ee),ot=ve.projectionMatrix.elements,gt=Fe.projectionMatrix.elements,lt=ot[14]/(ot[10]-1),Vn=ot[14]/(ot[10]+1),Yn=(ot[9]+1)/ot[5],on=(ot[9]-1)/ot[5],X=(ot[8]-1)/ot[0],Ir=(gt[8]+1)/gt[0],Q=lt*X,le=lt*Ir,he=Re/(-X+Ir),Ee=he*-X;if(ve.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(Ee),te.translateZ(he),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),ot[10]===-1)te.projectionMatrix.copy(ve.projectionMatrix),te.projectionMatrixInverse.copy(ve.projectionMatrixInverse);else{let Se=lt+he,U=Vn+he,T=Q-Ee,K=le+(Re-Ee),de=Yn*Vn/U*Se,ge=on*Vn/U*Se;te.projectionMatrix.makePerspective(T,K,de,ge,Se,U),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function ye(te,ve){ve===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(ve.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(r===null)return;let ve=te.near,Fe=te.far;g.texture!==null&&(g.depthNear>0&&(ve=g.depthNear),g.depthFar>0&&(Fe=g.depthFar)),c.near=V.near=F.near=ve,c.far=V.far=F.far=Fe,(M!==c.near||S!==c.far)&&(r.updateRenderState({depthNear:c.near,depthFar:c.far}),M=c.near,S=c.far),F.layers.mask=te.layers.mask|2,V.layers.mask=te.layers.mask|4,c.layers.mask=F.layers.mask|V.layers.mask;let Re=te.parent,ot=c.cameras;ye(c,Re);for(let gt=0;gt<ot.length;gt++)ye(ot[gt],Re);ot.length===2?W(c,F,V):c.projectionMatrix.copy(F.projectionMatrix),we(te,c,Re)};function we(te,ve,Fe){Fe===null?te.matrix.copy(ve.matrixWorld):(te.matrix.copy(Fe.matrixWorld),te.matrix.invert(),te.matrix.multiply(ve.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(ve.projectionMatrix),te.projectionMatrixInverse.copy(ve.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=$f*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return c},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(te){l=te,p!==null&&(p.fixedFoveation=te),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=te)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(c)};let Pe=null;function it(te,ve){if(u=ve.getViewerPose(f||s),_=ve,u!==null){let Fe=u.views;m!==null&&(e.setRenderTargetFramebuffer(v,m.framebuffer),e.setRenderTarget(v));let Re=!1;Fe.length!==c.cameras.length&&(c.cameras.length=0,Re=!0);for(let lt=0;lt<Fe.length;lt++){let Vn=Fe[lt],Yn=null;if(m!==null)Yn=m.getViewport(Vn);else{let X=h.getViewSubImage(p,Vn);Yn=X.viewport,lt===0&&(e.setRenderTargetTextures(v,X.colorTexture,p.ignoreDepthValues?void 0:X.depthStencilTexture),e.setRenderTarget(v))}let on=w[lt];on===void 0&&(on=new gr,on.layers.enable(lt),on.viewport=new Ii,w[lt]=on),on.matrix.fromArray(Vn.transform.matrix),on.matrix.decompose(on.position,on.quaternion,on.scale),on.projectionMatrix.fromArray(Vn.projectionMatrix),on.projectionMatrixInverse.copy(on.projectionMatrix).invert(),on.viewport.set(Yn.x,Yn.y,Yn.width,Yn.height),lt===0&&(c.matrix.copy(on.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale)),Re===!0&&c.cameras.push(on)}let ot=r.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&h){let lt=h.getDepthInformation(Fe[0]);lt&&lt.isValid&&lt.texture&&g.init(e,lt,r.renderState)}}for(let Fe=0;Fe<D.length;Fe++){let Re=A[Fe],ot=D[Fe];Re!==null&&ot!==void 0&&ot.update(Re,ve,f||s)}Pe&&Pe(te,ve),ve.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ve}),_=null}let Ot=new K4;Ot.setAnimationLoop(it),this.setAnimationLoop=function(te){Pe=te},this.dispose=function(){}}},Wl=new Es,Jg=new Tn;function Qg(t,e){function n(b,x){b.matrixAutoUpdate===!0&&b.updateMatrix(),x.value.copy(b.matrix)}function i(b,x){x.color.getRGB(b.fogColor.value,Mp(t)),x.isFog?(b.fogNear.value=x.near,b.fogFar.value=x.far):x.isFogExp2&&(b.fogDensity.value=x.density)}function r(b,x,v,D,A){x.isMeshBasicMaterial||x.isMeshLambertMaterial?a(b,x):x.isMeshToonMaterial?(a(b,x),h(b,x)):x.isMeshPhongMaterial?(a(b,x),u(b,x)):x.isMeshStandardMaterial?(a(b,x),p(b,x),x.isMeshPhysicalMaterial&&m(b,x,A)):x.isMeshMatcapMaterial?(a(b,x),_(b,x)):x.isMeshDepthMaterial?a(b,x):x.isMeshDistanceMaterial?(a(b,x),g(b,x)):x.isMeshNormalMaterial?a(b,x):x.isLineBasicMaterial?(s(b,x),x.isLineDashedMaterial&&o(b,x)):x.isPointsMaterial?l(b,x,v,D):x.isSpriteMaterial?f(b,x):x.isShadowMaterial?(b.color.value.copy(x.color),b.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function a(b,x){b.opacity.value=x.opacity,x.color&&b.diffuse.value.copy(x.color),x.emissive&&b.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(b.map.value=x.map,n(x.map,b.mapTransform)),x.alphaMap&&(b.alphaMap.value=x.alphaMap,n(x.alphaMap,b.alphaMapTransform)),x.bumpMap&&(b.bumpMap.value=x.bumpMap,n(x.bumpMap,b.bumpMapTransform),b.bumpScale.value=x.bumpScale,x.side===Hr&&(b.bumpScale.value*=-1)),x.normalMap&&(b.normalMap.value=x.normalMap,n(x.normalMap,b.normalMapTransform),b.normalScale.value.copy(x.normalScale),x.side===Hr&&b.normalScale.value.negate()),x.displacementMap&&(b.displacementMap.value=x.displacementMap,n(x.displacementMap,b.displacementMapTransform),b.displacementScale.value=x.displacementScale,b.displacementBias.value=x.displacementBias),x.emissiveMap&&(b.emissiveMap.value=x.emissiveMap,n(x.emissiveMap,b.emissiveMapTransform)),x.specularMap&&(b.specularMap.value=x.specularMap,n(x.specularMap,b.specularMapTransform)),x.alphaTest>0&&(b.alphaTest.value=x.alphaTest);let v=e.get(x),D=v.envMap,A=v.envMapRotation;D&&(b.envMap.value=D,Wl.copy(A),Wl.x*=-1,Wl.y*=-1,Wl.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(Wl.y*=-1,Wl.z*=-1),b.envMapRotation.value.setFromMatrix4(Jg.makeRotationFromEuler(Wl)),b.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,b.reflectivity.value=x.reflectivity,b.ior.value=x.ior,b.refractionRatio.value=x.refractionRatio),x.lightMap&&(b.lightMap.value=x.lightMap,b.lightMapIntensity.value=x.lightMapIntensity,n(x.lightMap,b.lightMapTransform)),x.aoMap&&(b.aoMap.value=x.aoMap,b.aoMapIntensity.value=x.aoMapIntensity,n(x.aoMap,b.aoMapTransform))}function s(b,x){b.diffuse.value.copy(x.color),b.opacity.value=x.opacity,x.map&&(b.map.value=x.map,n(x.map,b.mapTransform))}function o(b,x){b.dashSize.value=x.dashSize,b.totalSize.value=x.dashSize+x.gapSize,b.scale.value=x.scale}function l(b,x,v,D){b.diffuse.value.copy(x.color),b.opacity.value=x.opacity,b.size.value=x.size*v,b.scale.value=D*.5,x.map&&(b.map.value=x.map,n(x.map,b.uvTransform)),x.alphaMap&&(b.alphaMap.value=x.alphaMap,n(x.alphaMap,b.alphaMapTransform)),x.alphaTest>0&&(b.alphaTest.value=x.alphaTest)}function f(b,x){b.diffuse.value.copy(x.color),b.opacity.value=x.opacity,b.rotation.value=x.rotation,x.map&&(b.map.value=x.map,n(x.map,b.mapTransform)),x.alphaMap&&(b.alphaMap.value=x.alphaMap,n(x.alphaMap,b.alphaMapTransform)),x.alphaTest>0&&(b.alphaTest.value=x.alphaTest)}function u(b,x){b.specular.value.copy(x.specular),b.shininess.value=Math.max(x.shininess,1e-4)}function h(b,x){x.gradientMap&&(b.gradientMap.value=x.gradientMap)}function p(b,x){b.metalness.value=x.metalness,x.metalnessMap&&(b.metalnessMap.value=x.metalnessMap,n(x.metalnessMap,b.metalnessMapTransform)),b.roughness.value=x.roughness,x.roughnessMap&&(b.roughnessMap.value=x.roughnessMap,n(x.roughnessMap,b.roughnessMapTransform)),x.envMap&&(b.envMapIntensity.value=x.envMapIntensity)}function m(b,x,v){b.ior.value=x.ior,x.sheen>0&&(b.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),b.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(b.sheenColorMap.value=x.sheenColorMap,n(x.sheenColorMap,b.sheenColorMapTransform)),x.sheenRoughnessMap&&(b.sheenRoughnessMap.value=x.sheenRoughnessMap,n(x.sheenRoughnessMap,b.sheenRoughnessMapTransform))),x.clearcoat>0&&(b.clearcoat.value=x.clearcoat,b.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(b.clearcoatMap.value=x.clearcoatMap,n(x.clearcoatMap,b.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,n(x.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(b.clearcoatNormalMap.value=x.clearcoatNormalMap,n(x.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Hr&&b.clearcoatNormalScale.value.negate())),x.dispersion>0&&(b.dispersion.value=x.dispersion),x.iridescence>0&&(b.iridescence.value=x.iridescence,b.iridescenceIOR.value=x.iridescenceIOR,b.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],b.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(b.iridescenceMap.value=x.iridescenceMap,n(x.iridescenceMap,b.iridescenceMapTransform)),x.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=x.iridescenceThicknessMap,n(x.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),x.transmission>0&&(b.transmission.value=x.transmission,b.transmissionSamplerMap.value=v.texture,b.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(b.transmissionMap.value=x.transmissionMap,n(x.transmissionMap,b.transmissionMapTransform)),b.thickness.value=x.thickness,x.thicknessMap&&(b.thicknessMap.value=x.thicknessMap,n(x.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=x.attenuationDistance,b.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(b.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(b.anisotropyMap.value=x.anisotropyMap,n(x.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=x.specularIntensity,b.specularColor.value.copy(x.specularColor),x.specularColorMap&&(b.specularColorMap.value=x.specularColorMap,n(x.specularColorMap,b.specularColorMapTransform)),x.specularIntensityMap&&(b.specularIntensityMap.value=x.specularIntensityMap,n(x.specularIntensityMap,b.specularIntensityMapTransform))}function _(b,x){x.matcap&&(b.matcap.value=x.matcap)}function g(b,x){let v=e.get(x).light;b.referencePosition.value.setFromMatrixPosition(v.matrixWorld),b.nearDistance.value=v.shadow.camera.near,b.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function qg(t,e,n,i){let r={},a={},s=[],o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,D){let A=D.program;i.uniformBlockBinding(v,A)}function f(v,D){let A=r[v.id];A===void 0&&(_(v),A=u(v),r[v.id]=A,v.addEventListener("dispose",b));let B=D.program;i.updateUBOMapping(v,B);let R=e.render.frame;a[v.id]!==R&&(p(v),a[v.id]=R)}function u(v){let D=h();v.__bindingPointIndex=D;let A=t.createBuffer(),B=v.__size,R=v.usage;return t.bindBuffer(t.UNIFORM_BUFFER,A),t.bufferData(t.UNIFORM_BUFFER,B,R),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,D,A),A}function h(){for(let v=0;v<o;v++)if(s.indexOf(v)===-1)return s.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(v){let D=r[v.id],A=v.uniforms,B=v.__cache;t.bindBuffer(t.UNIFORM_BUFFER,D);for(let R=0,F=A.length;R<F;R++){let V=Array.isArray(A[R])?A[R]:[A[R]];for(let w=0,c=V.length;w<c;w++){let M=V[w];if(m(M,R,w,B)===!0){let S=M.__offset,y=Array.isArray(M.value)?M.value:[M.value],I=0;for(let N=0;N<y.length;N++){let z=y[N],ee=g(z);typeof z=="number"||typeof z=="boolean"?(M.__data[0]=z,t.bufferSubData(t.UNIFORM_BUFFER,S+I,M.__data)):z.isMatrix3?(M.__data[0]=z.elements[0],M.__data[1]=z.elements[1],M.__data[2]=z.elements[2],M.__data[3]=0,M.__data[4]=z.elements[3],M.__data[5]=z.elements[4],M.__data[6]=z.elements[5],M.__data[7]=0,M.__data[8]=z.elements[6],M.__data[9]=z.elements[7],M.__data[10]=z.elements[8],M.__data[11]=0):(z.toArray(M.__data,I),I+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,S,M.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function m(v,D,A,B){let R=v.value,F=D+"_"+A;if(B[F]===void 0)return typeof R=="number"||typeof R=="boolean"?B[F]=R:B[F]=R.clone(),!0;{let V=B[F];if(typeof R=="number"||typeof R=="boolean"){if(V!==R)return B[F]=R,!0}else if(V.equals(R)===!1)return V.copy(R),!0}return!1}function _(v){let D=v.uniforms,A=0,B=16;for(let F=0,V=D.length;F<V;F++){let w=Array.isArray(D[F])?D[F]:[D[F]];for(let c=0,M=w.length;c<M;c++){let S=w[c],y=Array.isArray(S.value)?S.value:[S.value];for(let I=0,N=y.length;I<N;I++){let z=y[I],ee=g(z),W=A%B,ye=W%ee.boundary,we=W+ye;A+=ye,we!==0&&B-we<ee.storage&&(A+=B-we),S.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),S.__offset=A,A+=ee.storage}}}let R=A%B;return R>0&&(A+=B-R),v.__size=A,v.__cache={},this}function g(v){let D={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(D.boundary=4,D.storage=4):v.isVector2?(D.boundary=8,D.storage=8):v.isVector3||v.isColor?(D.boundary=16,D.storage=12):v.isVector4?(D.boundary=16,D.storage=16):v.isMatrix3?(D.boundary=48,D.storage=48):v.isMatrix4?(D.boundary=64,D.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),D}function b(v){let D=v.target;D.removeEventListener("dispose",b);let A=s.indexOf(D.__bindingPointIndex);s.splice(A,1),t.deleteBuffer(r[D.id]),delete r[D.id],delete a[D.id]}function x(){for(let v in r)t.deleteBuffer(r[v]);s=[],r={},a={}}return{bind:l,update:f,dispose:x}}var K0=class{constructor(e={}){let{canvas:n=S4(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:f=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=s;let _=new Uint32Array(4),g=new Int32Array(4),b=null,x=null,v=[],D=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ya,this.toneMapping=Mo,this.toneMappingExposure=1;let A=this,B=!1,R=0,F=0,V=null,w=-1,c=null,M=new Ii,S=new Ii,y=null,I=new Kt(0),N=0,z=n.width,ee=n.height,W=1,ye=null,we=null,Pe=new Ii(0,0,z,ee),it=new Ii(0,0,z,ee),Ot=!1,te=new ed,ve=!1,Fe=!1;this.transmissionResolutionScale=1;let Re=new Tn,ot=new Tn,gt=new j,lt=new Ii,Vn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yn=!1;function on(){return V===null?W:1}let X=i;function Ir(P,q){return n.getContext(P,q)}try{let P={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:f,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"174"}`),n.addEventListener("webglcontextlost",_e,!1),n.addEventListener("webglcontextrestored",Ge,!1),n.addEventListener("webglcontextcreationerror",Xe,!1),X===null){let q="webgl2";if(X=Ir(q,P),X===null)throw Ir(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Q,le,he,Ee,Se,U,T,K,de,ge,ue,rt,ze,Je,mn,De,Ze,St,Dt,je,dn,Wt,Wn,J;function Ne(){Q=new pM(X),Q.init(),Wt=new Gg(X,Q),le=new oM(X,Q,e,Wt),he=new zg(X,Q),le.reverseDepthBuffer&&p&&he.buffers.depth.setReversed(!0),Ee=new bM(X),Se=new Pg,U=new Xg(X,Q,he,Se,le,Wt,Ee),T=new fM(A),K=new hM(A),de=new Sb(X),Wn=new aM(X,de),ge=new mM(X,de,Ee,Wn),ue=new MM(X,ge,de,Ee),Dt=new _M(X,le,U),De=new lM(Se),rt=new Cg(A,T,K,Q,le,Wn,De),ze=new Qg(A,Se),Je=new Lg,mn=new Hg(Q),St=new rM(A,T,K,he,ue,m,l),Ze=new Og(A,ue,le),J=new qg(X,Ee,le,he),je=new sM(X,Q,Ee),dn=new xM(X,Q,Ee),Ee.programs=rt.programs,A.capabilities=le,A.extensions=Q,A.properties=Se,A.renderLists=Je,A.shadowMap=Ze,A.state=he,A.info=Ee}Ne();let fe=new Fp(A,X);this.xr=fe,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let P=Q.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Q.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(P){P!==void 0&&(W=P,this.setSize(z,ee,!1))},this.getSize=function(P){return P.set(z,ee)},this.setSize=function(P,q,ie=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=P,ee=q,n.width=Math.floor(P*W),n.height=Math.floor(q*W),ie===!0&&(n.style.width=P+"px",n.style.height=q+"px"),this.setViewport(0,0,P,q)},this.getDrawingBufferSize=function(P){return P.set(z*W,ee*W).floor()},this.setDrawingBufferSize=function(P,q,ie){z=P,ee=q,W=ie,n.width=Math.floor(P*ie),n.height=Math.floor(q*ie),this.setViewport(0,0,P,q)},this.getCurrentViewport=function(P){return P.copy(M)},this.getViewport=function(P){return P.copy(Pe)},this.setViewport=function(P,q,ie,ae){P.isVector4?Pe.set(P.x,P.y,P.z,P.w):Pe.set(P,q,ie,ae),he.viewport(M.copy(Pe).multiplyScalar(W).round())},this.getScissor=function(P){return P.copy(it)},this.setScissor=function(P,q,ie,ae){P.isVector4?it.set(P.x,P.y,P.z,P.w):it.set(P,q,ie,ae),he.scissor(S.copy(it).multiplyScalar(W).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(P){he.setScissorTest(Ot=P)},this.setOpaqueSort=function(P){ye=P},this.setTransparentSort=function(P){we=P},this.getClearColor=function(P){return P.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(P=!0,q=!0,ie=!0){let ae=0;if(P){let Z=!1;if(V!==null){let Te=V.texture.format;Z=Te===y0||Te===g0||Te===M0}if(Z){let Te=V.texture.type,Ve=Te===Is||Te===Us||Te===Qf||Te===Xl||Te===b0||Te===_0,Ye=St.getClearColor(),Ke=St.getClearAlpha(),Et=Ye.r,Lt=Ye.g,mt=Ye.b;Ve?(_[0]=Et,_[1]=Lt,_[2]=mt,_[3]=Ke,X.clearBufferuiv(X.COLOR,0,_)):(g[0]=Et,g[1]=Lt,g[2]=mt,g[3]=Ke,X.clearBufferiv(X.COLOR,0,g))}else ae|=X.COLOR_BUFFER_BIT}q&&(ae|=X.DEPTH_BUFFER_BIT),ie&&(ae|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",_e,!1),n.removeEventListener("webglcontextrestored",Ge,!1),n.removeEventListener("webglcontextcreationerror",Xe,!1),St.dispose(),Je.dispose(),mn.dispose(),Se.dispose(),T.dispose(),K.dispose(),ue.dispose(),Wn.dispose(),J.dispose(),rt.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",t3),fe.removeEventListener("sessionend",n3),wl.stop()};function _e(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function Ge(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;let P=Ee.autoReset,q=Ze.enabled,ie=Ze.autoUpdate,ae=Ze.needsUpdate,Z=Ze.type;Ne(),Ee.autoReset=P,Ze.enabled=q,Ze.autoUpdate=ie,Ze.needsUpdate=ae,Ze.type=Z}function Xe(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function zt(P){let q=P.target;q.removeEventListener("dispose",zt),Ri(q)}function Ri(P){br(P),Se.remove(P)}function br(P){let q=Se.get(P).programs;q!==void 0&&(q.forEach(function(ie){rt.releaseProgram(ie)}),P.isShaderMaterial&&rt.releaseShaderCache(P))}this.renderBufferDirect=function(P,q,ie,ae,Z,Te){q===null&&(q=Vn);let Ve=Z.isMesh&&Z.matrixWorld.determinant()<0,Ye=S6(P,q,ie,ae,Z);he.setMaterial(ae,Ve);let Ke=ie.index,Et=1;if(ae.wireframe===!0){if(Ke=ge.getWireframeAttribute(ie),Ke===void 0)return;Et=2}let Lt=ie.drawRange,mt=ie.attributes.position,xn=Lt.start*Et,En=(Lt.start+Lt.count)*Et;Te!==null&&(xn=Math.max(xn,Te.start*Et),En=Math.min(En,(Te.start+Te.count)*Et)),Ke!==null?(xn=Math.max(xn,0),En=Math.min(En,Ke.count)):mt!=null&&(xn=Math.max(xn,0),En=Math.min(En,mt.count));let Oi=En-xn;if(Oi<0||Oi===1/0)return;Wn.setup(Z,ae,Ye,ie,Ke);let Li,gn=je;if(Ke!==null&&(Li=de.get(Ke),gn=dn,gn.setIndex(Li)),Z.isMesh)ae.wireframe===!0?(he.setLineWidth(ae.wireframeLinewidth*on()),gn.setMode(X.LINES)):gn.setMode(X.TRIANGLES);else if(Z.isLine){let bt=ae.linewidth;bt===void 0&&(bt=1),he.setLineWidth(bt*on()),Z.isLineSegments?gn.setMode(X.LINES):Z.isLineLoop?gn.setMode(X.LINE_LOOP):gn.setMode(X.LINE_STRIP)}else Z.isPoints?gn.setMode(X.POINTS):Z.isSprite&&gn.setMode(X.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)qo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gn.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))gn.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let bt=Z._multiDrawStarts,ur=Z._multiDrawCounts,Cn=Z._multiDrawCount,ss=Ke?de.get(Ke).bytesPerElement:1,Af=Se.get(ae).currentProgram.getUniforms();for(let _a=0;_a<Cn;_a++)Af.setValue(X,"_gl_DrawID",_a),gn.render(bt[_a]/ss,ur[_a])}else if(Z.isInstancedMesh)gn.renderInstances(xn,Oi,Z.count);else if(ie.isInstancedBufferGeometry){let bt=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,ur=Math.min(ie.instanceCount,bt);gn.renderInstances(xn,Oi,ur)}else gn.render(xn,Oi)};function In(P,q,ie){P.transparent===!0&&P.side===Rs&&P.forceSinglePass===!1?(P.side=Hr,P.needsUpdate=!0,cu(P,q,ie),P.side=ho,P.needsUpdate=!0,cu(P,q,ie),P.side=Rs):cu(P,q,ie)}this.compile=function(P,q,ie=null){ie===null&&(ie=P),x=mn.get(ie),x.init(q),D.push(x),ie.traverseVisible(function(Z){Z.isLight&&Z.layers.test(q.layers)&&(x.pushLight(Z),Z.castShadow&&x.pushShadow(Z))}),P!==ie&&P.traverseVisible(function(Z){Z.isLight&&Z.layers.test(q.layers)&&(x.pushLight(Z),Z.castShadow&&x.pushShadow(Z))}),x.setupLights();let ae=new Set;return P.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Te=Z.material;if(Te)if(Array.isArray(Te))for(let Ve=0;Ve<Te.length;Ve++){let Ye=Te[Ve];In(Ye,ie,Z),ae.add(Ye)}else In(Te,ie,Z),ae.add(Te)}),x=D.pop(),ae},this.compileAsync=function(P,q,ie=null){let ae=this.compile(P,q,ie);return new Promise(Z=>{function Te(){if(ae.forEach(function(Ve){Se.get(Ve).currentProgram.isReady()&&ae.delete(Ve)}),ae.size===0){Z(P);return}setTimeout(Te,10)}Q.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let as=null;function ro(P){as&&as(P)}function t3(){wl.stop()}function n3(){wl.start()}let wl=new K4;wl.setAnimationLoop(ro),typeof self<"u"&&wl.setContext(self),this.setAnimationLoop=function(P){as=P,fe.setAnimationLoop(P),P===null?wl.stop():wl.start()},fe.addEventListener("sessionstart",t3),fe.addEventListener("sessionend",n3),this.render=function(P,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(q),q=fe.getCamera()),P.isScene===!0&&P.onBeforeRender(A,P,q,V),x=mn.get(P,D.length),x.init(q),D.push(x),ot.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),te.setFromProjectionMatrix(ot),Fe=this.localClippingEnabled,ve=De.init(this.clippingPlanes,Fe),b=Je.get(P,v.length),b.init(),v.push(b),fe.enabled===!0&&fe.isPresenting===!0){let Te=A.xr.getDepthSensingMesh();Te!==null&&S1(Te,q,-1/0,A.sortObjects)}S1(P,q,0,A.sortObjects),b.finish(),A.sortObjects===!0&&b.sort(ye,we),Yn=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,Yn&&St.addToRenderList(b,P),this.info.render.frame++,ve===!0&&De.beginShadows();let ie=x.state.shadowsArray;Ze.render(ie,P,q),ve===!0&&De.endShadows(),this.info.autoReset===!0&&this.info.reset();let ae=b.opaque,Z=b.transmissive;if(x.setupLights(),q.isArrayCamera){let Te=q.cameras;if(Z.length>0)for(let Ve=0,Ye=Te.length;Ve<Ye;Ve++){let Ke=Te[Ve];r3(ae,Z,P,Ke)}Yn&&St.render(P);for(let Ve=0,Ye=Te.length;Ve<Ye;Ve++){let Ke=Te[Ve];i3(b,P,Ke,Ke.viewport)}}else Z.length>0&&r3(ae,Z,P,q),Yn&&St.render(P),i3(b,P,q);V!==null&&F===0&&(U.updateMultisampleRenderTarget(V),U.updateRenderTargetMipmap(V)),P.isScene===!0&&P.onAfterRender(A,P,q),Wn.resetDefaultState(),w=-1,c=null,D.pop(),D.length>0?(x=D[D.length-1],ve===!0&&De.setGlobalState(A.clippingPlanes,x.state.camera)):x=null,v.pop(),v.length>0?b=v[v.length-1]:b=null};function S1(P,q,ie,ae){if(P.visible===!1)return;if(P.layers.test(q.layers)){if(P.isGroup)ie=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(q);else if(P.isLight)x.pushLight(P),P.castShadow&&x.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||te.intersectsSprite(P)){ae&&lt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(ot);let Ve=ue.update(P),Ye=P.material;Ye.visible&&b.push(P,Ve,Ye,ie,lt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||te.intersectsObject(P))){let Ve=ue.update(P),Ye=P.material;if(ae&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),lt.copy(P.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),lt.copy(Ve.boundingSphere.center)),lt.applyMatrix4(P.matrixWorld).applyMatrix4(ot)),Array.isArray(Ye)){let Ke=Ve.groups;for(let Et=0,Lt=Ke.length;Et<Lt;Et++){let mt=Ke[Et],xn=Ye[mt.materialIndex];xn&&xn.visible&&b.push(P,Ve,xn,ie,lt.z,mt)}}else Ye.visible&&b.push(P,Ve,Ye,ie,lt.z,null)}}let Te=P.children;for(let Ve=0,Ye=Te.length;Ve<Ye;Ve++)S1(Te[Ve],q,ie,ae)}function i3(P,q,ie,ae){let Z=P.opaque,Te=P.transmissive,Ve=P.transparent;x.setupLightsView(ie),ve===!0&&De.setGlobalState(A.clippingPlanes,ie),ae&&he.viewport(M.copy(ae)),Z.length>0&&fu(Z,q,ie),Te.length>0&&fu(Te,q,ie),Ve.length>0&&fu(Ve,q,ie),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function r3(P,q,ie,ae){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[ae.id]===void 0&&(x.state.transmissionRenderTarget[ae.id]=new Ha(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?qf:Is,minFilter:Ls,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:bn.workingColorSpace}));let Te=x.state.transmissionRenderTarget[ae.id],Ve=ae.viewport||M;Te.setSize(Ve.z*A.transmissionResolutionScale,Ve.w*A.transmissionResolutionScale);let Ye=A.getRenderTarget();A.setRenderTarget(Te),A.getClearColor(I),N=A.getClearAlpha(),N<1&&A.setClearColor(16777215,.5),A.clear(),Yn&&St.render(ie);let Ke=A.toneMapping;A.toneMapping=Mo;let Et=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),x.setupLightsView(ae),ve===!0&&De.setGlobalState(A.clippingPlanes,ae),fu(P,ie,ae),U.updateMultisampleRenderTarget(Te),U.updateRenderTargetMipmap(Te),Q.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let mt=0,xn=q.length;mt<xn;mt++){let En=q[mt],Oi=En.object,Li=En.geometry,gn=En.material,bt=En.group;if(gn.side===Rs&&Oi.layers.test(ae.layers)){let ur=gn.side;gn.side=Hr,gn.needsUpdate=!0,a3(Oi,ie,ae,Li,gn,bt),gn.side=ur,gn.needsUpdate=!0,Lt=!0}}Lt===!0&&(U.updateMultisampleRenderTarget(Te),U.updateRenderTargetMipmap(Te))}A.setRenderTarget(Ye),A.setClearColor(I,N),Et!==void 0&&(ae.viewport=Et),A.toneMapping=Ke}function fu(P,q,ie){let ae=q.isScene===!0?q.overrideMaterial:null;for(let Z=0,Te=P.length;Z<Te;Z++){let Ve=P[Z],Ye=Ve.object,Ke=Ve.geometry,Et=ae===null?Ve.material:ae,Lt=Ve.group;Ye.layers.test(ie.layers)&&a3(Ye,q,ie,Ke,Et,Lt)}}function a3(P,q,ie,ae,Z,Te){P.onBeforeRender(A,q,ie,ae,Z,Te),P.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Z.onBeforeRender(A,q,ie,ae,P,Te),Z.transparent===!0&&Z.side===Rs&&Z.forceSinglePass===!1?(Z.side=Hr,Z.needsUpdate=!0,A.renderBufferDirect(ie,q,ae,Z,P,Te),Z.side=ho,Z.needsUpdate=!0,A.renderBufferDirect(ie,q,ae,Z,P,Te),Z.side=Rs):A.renderBufferDirect(ie,q,ae,Z,P,Te),P.onAfterRender(A,q,ie,ae,Z,Te)}function cu(P,q,ie){q.isScene!==!0&&(q=Vn);let ae=Se.get(P),Z=x.state.lights,Te=x.state.shadowsArray,Ve=Z.state.version,Ye=rt.getParameters(P,Z.state,Te,q,ie),Ke=rt.getProgramCacheKey(Ye),Et=ae.programs;ae.environment=P.isMeshStandardMaterial?q.environment:null,ae.fog=q.fog,ae.envMap=(P.isMeshStandardMaterial?K:T).get(P.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&P.envMap===null?q.environmentRotation:P.envMapRotation,Et===void 0&&(P.addEventListener("dispose",zt),Et=new Map,ae.programs=Et);let Lt=Et.get(Ke);if(Lt!==void 0){if(ae.currentProgram===Lt&&ae.lightsStateVersion===Ve)return o3(P,Ye),Lt}else Ye.uniforms=rt.getUniforms(P),P.onBeforeCompile(Ye,A),Lt=rt.acquireProgram(Ye,Ke),Et.set(Ke,Lt),ae.uniforms=Ye.uniforms;let mt=ae.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(mt.clippingPlanes=De.uniform),o3(P,Ye),ae.needsLights=A6(P),ae.lightsStateVersion=Ve,ae.needsLights&&(mt.ambientLightColor.value=Z.state.ambient,mt.lightProbe.value=Z.state.probe,mt.directionalLights.value=Z.state.directional,mt.directionalLightShadows.value=Z.state.directionalShadow,mt.spotLights.value=Z.state.spot,mt.spotLightShadows.value=Z.state.spotShadow,mt.rectAreaLights.value=Z.state.rectArea,mt.ltc_1.value=Z.state.rectAreaLTC1,mt.ltc_2.value=Z.state.rectAreaLTC2,mt.pointLights.value=Z.state.point,mt.pointLightShadows.value=Z.state.pointShadow,mt.hemisphereLights.value=Z.state.hemi,mt.directionalShadowMap.value=Z.state.directionalShadowMap,mt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,mt.spotShadowMap.value=Z.state.spotShadowMap,mt.spotLightMatrix.value=Z.state.spotLightMatrix,mt.spotLightMap.value=Z.state.spotLightMap,mt.pointShadowMap.value=Z.state.pointShadowMap,mt.pointShadowMatrix.value=Z.state.pointShadowMatrix),ae.currentProgram=Lt,ae.uniformsList=null,Lt}function s3(P){if(P.uniformsList===null){let q=P.currentProgram.getUniforms();P.uniformsList=tc.seqWithValue(q.seq,P.uniforms)}return P.uniformsList}function o3(P,q){let ie=Se.get(P);ie.outputColorSpace=q.outputColorSpace,ie.batching=q.batching,ie.batchingColor=q.batchingColor,ie.instancing=q.instancing,ie.instancingColor=q.instancingColor,ie.instancingMorph=q.instancingMorph,ie.skinning=q.skinning,ie.morphTargets=q.morphTargets,ie.morphNormals=q.morphNormals,ie.morphColors=q.morphColors,ie.morphTargetsCount=q.morphTargetsCount,ie.numClippingPlanes=q.numClippingPlanes,ie.numIntersection=q.numClipIntersection,ie.vertexAlphas=q.vertexAlphas,ie.vertexTangents=q.vertexTangents,ie.toneMapping=q.toneMapping}function S6(P,q,ie,ae,Z){q.isScene!==!0&&(q=Vn),U.resetTextureUnits();let Te=q.fog,Ve=ae.isMeshStandardMaterial?q.environment:null,Ye=V===null?A.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Fl,Ke=(ae.isMeshStandardMaterial?K:T).get(ae.envMap||Ve),Et=ae.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,Lt=!!ie.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),mt=!!ie.morphAttributes.position,xn=!!ie.morphAttributes.normal,En=!!ie.morphAttributes.color,Oi=Mo;ae.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Oi=A.toneMapping);let Li=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,gn=Li!==void 0?Li.length:0,bt=Se.get(ae),ur=x.state.lights;if(ve===!0&&(Fe===!0||P!==c)){let Ur=P===c&&ae.id===w;De.setState(ae,P,Ur)}let Cn=!1;ae.version===bt.__version?(bt.needsLights&&bt.lightsStateVersion!==ur.state.version||bt.outputColorSpace!==Ye||Z.isBatchedMesh&&bt.batching===!1||!Z.isBatchedMesh&&bt.batching===!0||Z.isBatchedMesh&&bt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&bt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&bt.instancing===!1||!Z.isInstancedMesh&&bt.instancing===!0||Z.isSkinnedMesh&&bt.skinning===!1||!Z.isSkinnedMesh&&bt.skinning===!0||Z.isInstancedMesh&&bt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&bt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&bt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&bt.instancingMorph===!1&&Z.morphTexture!==null||bt.envMap!==Ke||ae.fog===!0&&bt.fog!==Te||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==De.numPlanes||bt.numIntersection!==De.numIntersection)||bt.vertexAlphas!==Et||bt.vertexTangents!==Lt||bt.morphTargets!==mt||bt.morphNormals!==xn||bt.morphColors!==En||bt.toneMapping!==Oi||bt.morphTargetsCount!==gn)&&(Cn=!0):(Cn=!0,bt.__version=ae.version);let ss=bt.currentProgram;Cn===!0&&(ss=cu(ae,q,Z));let Af=!1,_a=!1,Bc=!1,yi=ss.getUniforms(),Ua=bt.uniforms;if(he.useProgram(ss.program)&&(Af=!0,_a=!0,Bc=!0),ae.id!==w&&(w=ae.id,_a=!0),Af||c!==P){he.buffers.depth.getReversed()?(Re.copy(P.projectionMatrix),A4(Re),w4(Re),yi.setValue(X,"projectionMatrix",Re)):yi.setValue(X,"projectionMatrix",P.projectionMatrix),yi.setValue(X,"viewMatrix",P.matrixWorldInverse);let Kr=yi.map.cameraPosition;Kr!==void 0&&Kr.setValue(X,gt.setFromMatrixPosition(P.matrixWorld)),le.logarithmicDepthBuffer&&yi.setValue(X,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&yi.setValue(X,"isOrthographic",P.isOrthographicCamera===!0),c!==P&&(c=P,_a=!0,Bc=!0)}if(Z.isSkinnedMesh){yi.setOptional(X,Z,"bindMatrix"),yi.setOptional(X,Z,"bindMatrixInverse");let Ur=Z.skeleton;Ur&&(Ur.boneTexture===null&&Ur.computeBoneTexture(),yi.setValue(X,"boneTexture",Ur.boneTexture,U))}Z.isBatchedMesh&&(yi.setOptional(X,Z,"batchingTexture"),yi.setValue(X,"batchingTexture",Z._matricesTexture,U),yi.setOptional(X,Z,"batchingIdTexture"),yi.setValue(X,"batchingIdTexture",Z._indirectTexture,U),yi.setOptional(X,Z,"batchingColorTexture"),Z._colorsTexture!==null&&yi.setValue(X,"batchingColorTexture",Z._colorsTexture,U));let ka=ie.morphAttributes;if((ka.position!==void 0||ka.normal!==void 0||ka.color!==void 0)&&Dt.update(Z,ie,ss),(_a||bt.receiveShadow!==Z.receiveShadow)&&(bt.receiveShadow=Z.receiveShadow,yi.setValue(X,"receiveShadow",Z.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(Ua.envMap.value=Ke,Ua.flipEnvMap.value=Ke.isCubeTexture&&Ke.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&q.environment!==null&&(Ua.envMapIntensity.value=q.environmentIntensity),_a&&(yi.setValue(X,"toneMappingExposure",A.toneMappingExposure),bt.needsLights&&T6(Ua,Bc),Te&&ae.fog===!0&&ze.refreshFogUniforms(Ua,Te),ze.refreshMaterialUniforms(Ua,ae,W,ee,x.state.transmissionRenderTarget[P.id]),tc.upload(X,s3(bt),Ua,U)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(tc.upload(X,s3(bt),Ua,U),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&yi.setValue(X,"center",Z.center),yi.setValue(X,"modelViewMatrix",Z.modelViewMatrix),yi.setValue(X,"normalMatrix",Z.normalMatrix),yi.setValue(X,"modelMatrix",Z.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){let Ur=ae.uniformsGroups;for(let Kr=0,T1=Ur.length;Kr<T1;Kr++){let Dl=Ur[Kr];J.update(Dl,ss),J.bind(Dl,ss)}}return ss}function T6(P,q){P.ambientLightColor.needsUpdate=q,P.lightProbe.needsUpdate=q,P.directionalLights.needsUpdate=q,P.directionalLightShadows.needsUpdate=q,P.pointLights.needsUpdate=q,P.pointLightShadows.needsUpdate=q,P.spotLights.needsUpdate=q,P.spotLightShadows.needsUpdate=q,P.rectAreaLights.needsUpdate=q,P.hemisphereLights.needsUpdate=q}function A6(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(P,q,ie){Se.get(P.texture).__webglTexture=q,Se.get(P.depthTexture).__webglTexture=ie;let ae=Se.get(P);ae.__hasExternalTextures=!0,ae.__autoAllocateDepthBuffer=ie===void 0,ae.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ae.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,q){let ie=Se.get(P);ie.__webglFramebuffer=q,ie.__useDefaultFramebuffer=q===void 0};let w6=X.createFramebuffer();this.setRenderTarget=function(P,q=0,ie=0){V=P,R=q,F=ie;let ae=!0,Z=null,Te=!1,Ve=!1;if(P){let Ke=Se.get(P);if(Ke.__useDefaultFramebuffer!==void 0)he.bindFramebuffer(X.FRAMEBUFFER,null),ae=!1;else if(Ke.__webglFramebuffer===void 0)U.setupRenderTarget(P);else if(Ke.__hasExternalTextures)U.rebindTextures(P,Se.get(P.texture).__webglTexture,Se.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let mt=P.depthTexture;if(Ke.__boundDepthTexture!==mt){if(mt!==null&&Se.has(mt)&&(P.width!==mt.image.width||P.height!==mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(P)}}let Et=P.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(Ve=!0);let Lt=Se.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Lt[q])?Z=Lt[q][ie]:Z=Lt[q],Te=!0):P.samples>0&&U.useMultisampledRTT(P)===!1?Z=Se.get(P).__webglMultisampledFramebuffer:Array.isArray(Lt)?Z=Lt[ie]:Z=Lt,M.copy(P.viewport),S.copy(P.scissor),y=P.scissorTest}else M.copy(Pe).multiplyScalar(W).floor(),S.copy(it).multiplyScalar(W).floor(),y=Ot;if(ie!==0&&(Z=w6),he.bindFramebuffer(X.FRAMEBUFFER,Z)&&ae&&he.drawBuffers(P,Z),he.viewport(M),he.scissor(S),he.setScissorTest(y),Te){let Ke=Se.get(P.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ke.__webglTexture,ie)}else if(Ve){let Ke=Se.get(P.texture),Et=q;X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ke.__webglTexture,ie,Et)}else if(P!==null&&ie!==0){let Ke=Se.get(P.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ke.__webglTexture,ie)}w=-1},this.readRenderTargetPixels=function(P,q,ie,ae,Z,Te,Ve){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=Se.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ve!==void 0&&(Ye=Ye[Ve]),Ye){he.bindFramebuffer(X.FRAMEBUFFER,Ye);try{let Ke=P.texture,Et=Ke.format,Lt=Ke.type;if(!le.textureFormatReadable(Et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!le.textureTypeReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=P.width-ae&&ie>=0&&ie<=P.height-Z&&X.readPixels(q,ie,ae,Z,Wt.convert(Et),Wt.convert(Lt),Te)}finally{let Ke=V!==null?Se.get(V).__webglFramebuffer:null;he.bindFramebuffer(X.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(P,q,ie,ae,Z,Te,Ve){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=Se.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ve!==void 0&&(Ye=Ye[Ve]),Ye){let Ke=P.texture,Et=Ke.format,Lt=Ke.type;if(!le.textureFormatReadable(Et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=P.width-ae&&ie>=0&&ie<=P.height-Z){he.bindFramebuffer(X.FRAMEBUFFER,Ye);let mt=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,mt),X.bufferData(X.PIXEL_PACK_BUFFER,Te.byteLength,X.STREAM_READ),X.readPixels(q,ie,ae,Z,Wt.convert(Et),Wt.convert(Lt),0);let xn=V!==null?Se.get(V).__webglFramebuffer:null;he.bindFramebuffer(X.FRAMEBUFFER,xn);let En=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await T4(X,En,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,mt),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Te),X.deleteBuffer(mt),X.deleteSync(En),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,q=null,ie=0){P.isTexture!==!0&&(qo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,P=arguments[1]);let ae=Math.pow(2,-ie),Z=Math.floor(P.image.width*ae),Te=Math.floor(P.image.height*ae),Ve=q!==null?q.x:0,Ye=q!==null?q.y:0;U.setTexture2D(P,0),X.copyTexSubImage2D(X.TEXTURE_2D,ie,0,0,Ve,Ye,Z,Te),he.unbindTexture()};let D6=X.createFramebuffer(),E6=X.createFramebuffer();this.copyTextureToTexture=function(P,q,ie=null,ae=null,Z=0,Te=null){P.isTexture!==!0&&(qo("WebGLRenderer: copyTextureToTexture function signature has changed."),ae=arguments[0]||null,P=arguments[1],q=arguments[2],Te=arguments[3]||0,ie=null),Te===null&&(Z!==0?(qo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Te=Z,Z=0):Te=0);let Ve,Ye,Ke,Et,Lt,mt,xn,En,Oi,Li=P.isCompressedTexture?P.mipmaps[Te]:P.image;if(ie!==null)Ve=ie.max.x-ie.min.x,Ye=ie.max.y-ie.min.y,Ke=ie.isBox3?ie.max.z-ie.min.z:1,Et=ie.min.x,Lt=ie.min.y,mt=ie.isBox3?ie.min.z:0;else{let ka=Math.pow(2,-Z);Ve=Math.floor(Li.width*ka),Ye=Math.floor(Li.height*ka),P.isDataArrayTexture?Ke=Li.depth:P.isData3DTexture?Ke=Math.floor(Li.depth*ka):Ke=1,Et=0,Lt=0,mt=0}ae!==null?(xn=ae.x,En=ae.y,Oi=ae.z):(xn=0,En=0,Oi=0);let gn=Wt.convert(q.format),bt=Wt.convert(q.type),ur;q.isData3DTexture?(U.setTexture3D(q,0),ur=X.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(U.setTexture2DArray(q,0),ur=X.TEXTURE_2D_ARRAY):(U.setTexture2D(q,0),ur=X.TEXTURE_2D),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,q.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,q.unpackAlignment);let Cn=X.getParameter(X.UNPACK_ROW_LENGTH),ss=X.getParameter(X.UNPACK_IMAGE_HEIGHT),Af=X.getParameter(X.UNPACK_SKIP_PIXELS),_a=X.getParameter(X.UNPACK_SKIP_ROWS),Bc=X.getParameter(X.UNPACK_SKIP_IMAGES);X.pixelStorei(X.UNPACK_ROW_LENGTH,Li.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Li.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,Et),X.pixelStorei(X.UNPACK_SKIP_ROWS,Lt),X.pixelStorei(X.UNPACK_SKIP_IMAGES,mt);let yi=P.isDataArrayTexture||P.isData3DTexture,Ua=q.isDataArrayTexture||q.isData3DTexture;if(P.isDepthTexture){let ka=Se.get(P),Ur=Se.get(q),Kr=Se.get(ka.__renderTarget),T1=Se.get(Ur.__renderTarget);he.bindFramebuffer(X.READ_FRAMEBUFFER,Kr.__webglFramebuffer),he.bindFramebuffer(X.DRAW_FRAMEBUFFER,T1.__webglFramebuffer);for(let Dl=0;Dl<Ke;Dl++)yi&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Se.get(P).__webglTexture,Z,mt+Dl),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Se.get(q).__webglTexture,Te,Oi+Dl)),X.blitFramebuffer(Et,Lt,Ve,Ye,xn,En,Ve,Ye,X.DEPTH_BUFFER_BIT,X.NEAREST);he.bindFramebuffer(X.READ_FRAMEBUFFER,null),he.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(Z!==0||P.isRenderTargetTexture||Se.has(P)){let ka=Se.get(P),Ur=Se.get(q);he.bindFramebuffer(X.READ_FRAMEBUFFER,D6),he.bindFramebuffer(X.DRAW_FRAMEBUFFER,E6);for(let Kr=0;Kr<Ke;Kr++)yi?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ka.__webglTexture,Z,mt+Kr):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,ka.__webglTexture,Z),Ua?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ur.__webglTexture,Te,Oi+Kr):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ur.__webglTexture,Te),Z!==0?X.blitFramebuffer(Et,Lt,Ve,Ye,xn,En,Ve,Ye,X.COLOR_BUFFER_BIT,X.NEAREST):Ua?X.copyTexSubImage3D(ur,Te,xn,En,Oi+Kr,Et,Lt,Ve,Ye):X.copyTexSubImage2D(ur,Te,xn,En,Et,Lt,Ve,Ye);he.bindFramebuffer(X.READ_FRAMEBUFFER,null),he.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Ua?P.isDataTexture||P.isData3DTexture?X.texSubImage3D(ur,Te,xn,En,Oi,Ve,Ye,Ke,gn,bt,Li.data):q.isCompressedArrayTexture?X.compressedTexSubImage3D(ur,Te,xn,En,Oi,Ve,Ye,Ke,gn,Li.data):X.texSubImage3D(ur,Te,xn,En,Oi,Ve,Ye,Ke,gn,bt,Li):P.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Te,xn,En,Ve,Ye,gn,bt,Li.data):P.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Te,xn,En,Li.width,Li.height,gn,Li.data):X.texSubImage2D(X.TEXTURE_2D,Te,xn,En,Ve,Ye,gn,bt,Li);X.pixelStorei(X.UNPACK_ROW_LENGTH,Cn),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,ss),X.pixelStorei(X.UNPACK_SKIP_PIXELS,Af),X.pixelStorei(X.UNPACK_SKIP_ROWS,_a),X.pixelStorei(X.UNPACK_SKIP_IMAGES,Bc),Te===0&&q.generateMipmaps&&X.generateMipmap(ur),he.unbindTexture()},this.copyTextureToTexture3D=function(P,q,ie=null,ae=null,Z=0){return P.isTexture!==!0&&(qo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ie=arguments[0]||null,ae=arguments[1]||null,P=arguments[2],q=arguments[3],Z=arguments[4]||0),qo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,q,ie,ae,Z)},this.initRenderTarget=function(P){Se.get(P).__webglFramebuffer===void 0&&U.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?U.setTextureCube(P,0):P.isData3DTexture?U.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?U.setTexture2DArray(P,0):U.setTexture2D(P,0),he.unbindTexture()},this.resetState=function(){R=0,F=0,V=null,he.reset(),Wn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ds}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorspace=bn._getDrawingBufferColorSpace(e),n.unpackColorSpace=bn._getUnpackColorSpace()}};var Hp=new Map,Np=new Map,th=(t,e)=>(Hp.has(t)||Hp.set(t,e()),Hp.get(t)),rx=0;function ax(t){rx=t|0}function us(){let t=rx+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}var yd=t=>t[Math.floor(us()*t.length)];function sx(t,e,n,i,r,a,s,o){return e.position.set(n,i,r),e.rotation.set(s||0,a||0,o||0,"YXZ"),t.add(e),e}function C(t,e=0,n=0,i=0,r=0,a=0,s=0){return sx(t,new vi,e,n,i,r,a,s)}function Be(t,e,n){return t.userData.spin={axis:e,speed:n},t}function vd(t,e,n,i,r,a,s,o,l,f,u,h){Np.has(o)||Np.set(o,new ta({color:o}));let p=new An(l,Np.get(o));return p.scale.set(r||1e-5,a||1e-5,s||1e-5),sx(t,p,e,n,i,f,u,h)}var Zg=new Yo(1,1,1);function d(t,e,n,i,r,a,s,o,l,f,u){return vd(t,e,n,i,r,a,s,o,Zg,l,f,u)}function H(t,e,n,i,r,a,s,o,l=0){return vd(t,e,n,i,r,a,s,o,th("b"+l,()=>new rd(1,l)))}function k(t,e,n,i,r,a,s,o,l=12,f=0,u=0,h=0){let p=Math.max(r,a,1e-4);return vd(t,e,n,i,p,s,p,o,th("c"+l+"_"+(r/p).toFixed(4)+"_"+(a/p).toFixed(4),()=>new id(r/p,a/p,1,l,1)),h,f,u)}function re(t,e,n,i,r,a,s,o=24,l=0,f=0,u=0){return vd(t,e,n,i,r,r,r,s,th("t"+o+"_"+(a/r).toFixed(4),()=>new od(1,a/r,6,o)),f,l,u)}function un(t,e,n,i,r,a,s,o,l=0){return Ie(t,e,n,i,r,a,s,o,0,s,l)}function Ie(t,e,n,i,r,a,s,o,l=0,f=0,u=0){let h=th("h"+(l/r).toFixed(4)+"_"+(f/s).toFixed(4),()=>{let p=[],m=[];for(let b=0;b<8;b++){let x=b%4,v=b>3;p.push([(x===0||x===3?-.5:.5)*(v?l/r:1),v?1:0,(x<2?-.5:.5)*(v?f/s:1)])}function _(b,x,v){m.push(...p[b],...p[x],...p[v])}for(let b=0;b<4;b++){let x=(b+1)%4;_(b,b+4,x),_(x,b+4,x+4)}_(0,1,2),_(0,2,3),_(4,6,5),_(4,7,6);let g=new Ni;return g.setAttribute("position",new yn(m,3)),g.computeVertexNormals(),g});return vd(t,e,n,i,r,a,s,o,h,u)}var jg=new j(0,1,0);function G(t,e,n,i,r,a,s,o,l,f=o){let u=new j(r-e,a-n,s-i),h=d(t,(e+r)/2,(n+a)/2,(i+s)/2,o,u.length(),f,l);return h.quaternion.setFromUnitVectors(jg,u.normalize()),h}function xt(t,e,n,i,r,a="#eddbb9",s=.02){return d(t,e,s*.5,n,i,s,r,a)}function At(t,e,n,i,r=.27,a=.32,s=0,o="#fff5de",l="#487798",f=!0){let u=C(t,e,n,i,s),h=Math.min(r,a)*.091;return d(u,0,0,.009,r,a,.034,o),d(u,0,0,.026,r-h*2,a-h*2,.012,l),d(u,0,-a*.48,.029,r+h*2,h*1.5,.061,o),f&&(d(u,0,0,.035,h*.61,a-.02,.01,o),d(u,0,a*.108,.036,r-.02,h*.62,.012,o)),u}function Qe(t,e,n,i,r=.3,a=.48,s=0,o="#925132",l="#ffefcf"){let f=C(t,e,n,i,s);return d(f,0,a*.5,.017,r,a,.048,l),d(f,0,a*.469,.041,r*.82,a*.938,.024,o),d(f,0,a*.664,.055,r*.59,a*.31,.013,"#3f6076"),d(f,0,a*.916,.06,r*1.08,a*.07,.096,l),H(f,r*.262,a*.39,.069,.024,.023,.024,"#ffbc41"),f}var Kg=[["#569332","#7bb83a","#b5d74c"],["#348958","#53ac54","#88ce58"],["#518d32","#84b831","#c2d749"],["#368f47","#62b342","#94d447"],["#237c55","#42a655","#72ca5b"]];function Ae(t,e,n,i,r=1,a=0){let s=C(t,e,n,i,us()*6);s.scale.setScalar(r);let o=yd(a===3?[["#d86575","#f58f96","#ffb6ae"],["#ed7a93","#fc9db3","#ffcdca"]]:Kg);if(k(s,0,.265,0,.037,.065,.53,"#835238",7),a===1){let l=yd([["#1d7053","#248457","#38a259"],["#29734c","#3a9259","#64b34e"],["#236a60","#2c8a69","#40a875"]]);for(let f=0;f<3;f++)k(s,0,.42+f*.19,0,.018,.3-f*.052,.437,l[f],9,0,0,f*.14)}else if(a===2)H(s,0,.557,0,.18,.478,.18,"#258052"),H(s,.012,.73,.002,.137,.327,.144,"#50a94b");else{G(s,-.004,.276,0,.186,.51,.04,.047,"#77442e"),G(s,.003,.365,0,-.173,.535,.04,.05,"#77442e");let l=.87+us()*.24;H(s,0,.62,0,.362*l,.36,.334*l,o[0]),H(s,-.035,.693,.006,.338*l,.321,.323*l,o[1]);for(let f=0;f<4;f++){let u=1.57*f+.23,h=.59+us()*.22,p=.142+us()*.065;H(s,Math.cos(u)*.235*l,h,Math.sin(u)*.221*l,p*l,p*1.09,p*l,o[h>.73?2:1])}H(s,-.042,.87,-.02,.217,.181,.221,o[2])}return s}function wt(t,e,n,i,r=.15,a=yd(["#87bd39","#52a64a","#389648","#76bc40","#99c640"])){let s=H(t,e,n+r*.62,i,r,r*.93,r,a);return s.rotation.y=us()*6,s}function Qt(t,e,n,i,r="#ff7956",a=.065){H(t,e,n+a*.38,i,a*1.37,a*.79,a,"#61a139");for(let s=0;s<3;s++)H(t,e+(s-1)*a*.76,n+a*(s===1?1.29:1.02),i+a*(s===1?-.4:.4),a*.55,a*.58,a*.55,s===1?"#fff8d4":r)}function Fs(t,e,n,i,r=.13,a=yd(["#a7abb2","#909eaa","#c7c6bd","#a7acaf"])){let s=H(t,e,n+r*.247,i,r,r*(.39+us()*.43),r*(.6+us()*.4),a);return s.rotation.y=6*us(),s}function ia(t,e,n,i,r){return t.userData.lamp={tint:e,power:n,reach:i,halo:r},t}var wn=Math.PI,Me=wn/2,E=[-1,1],Tt=Math.sin,Ut=Math.cos,L="#fffae6",ct="#f8ce93",li="#fffdf9",ne="#253c5a",_t="#476689",hn="#197a9b",ke="#2671c3",Bt="#38bcd5",Jn="#417c93",Oe="#79f4fc",Y="#cf3549",et="#f75a35",Ai="#ffb08c",Mt="#f67594",nt="#ffdf64",$="#ffac29",wi="#c97138",kt="#995434",se="#683c34",Nn="#92dec4",ce="#128889",Xt="#206560",yt="#78b943",Nr="#ac97e3",kn="#664899",ar="#c3573e",oe=(t,e,n)=>{for(let i=0;i<t;i++)n((i-(t-1)*.5)*e,i)},pe=(t,e,n,i=0)=>{for(let r=0;r<t;r++){let a=i+r*2*wn/t;n(e*Tt(a),e*Ut(a),a,r)}},O=(t,e,n,i,r,a,s,o=20)=>k(t,e,n+a/2,i,r,r,a,s,o),xe=(t,e,n,i,r,a)=>H(t,e,n,i,r,r,r,a),Le=(t,e,n,i,r,a,s=.045)=>k(t,e,n,i,r,r,s,a,24,Me);function at(t,e,n,i,r=0){return t.userData.spin={kind:e,speed:n,amount:i,phase:r},t}function Zo(t,e,n,i,r,a,s,o){t.push({id:"bay_"+e,name:n,w:i,d:r,fresh:!0,secret:o,build(l){let f=a||"#edce9e";d(l,0,.018,0,i-.034,.04,r-.034,a?"#bf956f":"#a46545"),d(l,0,.042,0,i-.055,.033,r-.055,f);let u=C(l,0,.058,0);s(u,i,r)}})}var Di="#a4ce60",sr="#ead6b0",Va="#d6945f",fi="#f7e2ca",ra="#b9c9d1";function or(t,e,n,i=.48,r=3,a=fi){for(let s=0;s<r;s++)d(t,e,.012+s*.006,n-s*.112,i,.024+s*.012,.101,a)}function aa(t,e,n,i,r=.11,a=Mt){k(t,e,n+r*.55,i,r,r*.74,r*1.1,wi,9),O(t,e,n+r*.87,i,r*1.08,r*.27,ct,9),wt(t,e,n+1.07*r,i,r*1.18),Qt(t,e,n+r*2,i,a,r*.65)}function On(t,e,n,i=0){let r=e/2-.23,a=n/2-.2;for(let s of E)i===1?aa(t,s*r,0,a,.106,s>0?Y:nt):(wt(t,s*r,0,a,.16),Qt(t,s*(r-.18),.013,a,s>0?Y:nt,.074)),i===0&&Ae(t,s*r,0,-n/2+.23,.84,2)}function hr(t,e,n,i,r=.86){let a=C(t,e,n,i);a.scale.setScalar(r),O(a,0,0,0,.082,.115,ne,8),O(a,0,.09,0,.033,.64,Xt,8),ia(k(a,0,.8,0,.114,.073,.205,"#fff193",6),"#ffd587",.65,1.72,.34),k(a,0,.955,0,.02,.142,.117,ne,6),xe(a,0,1.03,0,.032,$)}function pn(t,e,n,i,r,a=L,s=0,o=.19){let l=C(t,e,n,i,s);for(let u of[.032,o])d(l,0,u,0,r,.031,.041,a);let f=Math.ceil(r/.14);oe(f+1,r/f,u=>d(l,u,o/2,0,.023,o,.026,a))}function Qn(t,e,n,i,r,a=Y,s=.28,o=9){oe(o,r/o,(l,f)=>{let u=f%2?L:a;d(t,e+l,n,i+s*.45,r/o+.001,.047,s,u,0,.29),d(t,e+l,n-s*.16-.036,i+s*.9,r/o,.095,.045,u),k(t,e+l,n-s*.16-.081,i+s*.9,r/o*.498,r/o*.498,.046,u,10,Me)})}function Vr(t,e,n,i,r=.12,a=L,s=Jn){Le(t,e,n,i,r,s),re(t,e,n,i+.023,r,.022,a,16);for(let o of[0,Me])d(t,e,n,i+.029,r*1.9,.016,.017,a,0,0,o)}function er(t,e,n,i,r,a,s=L,o=Jn,l=0){let f=C(t,e,n,i,l),u=r/2,h=a-u;Le(f,0,h,0,u,s),Le(f,0,h,.018,u*.79,o),d(f,0,h/2,0,r,h,.05,s),d(f,0,h/2,.023,r*.79,h,.04,o),d(f,0,h,.051,r,.025,.023,s),d(f,0,a/2,.048,.023,a,.021,s),d(f,0,0,.02,r+.044,.046,.085,s)}function Fn(t,e,n,i,r,a=3,s=L){for(let o=0;o<a;o++)d(t,e,n+.026+o*.046,i-o*.1,r-o*.058,.052+o*.092,.113,s)}function Sa(t,e,n,i,r,a,s,o,l=L){un(t,e,n,i,r,s,a,l);let f=Math.hypot(r/2,s),u=Math.atan2(s,r/2);for(let h of E){d(t,e+h*r*.25,n+s/2,i,f+.076,.072,a+.124,o,0,0,-h*u);for(let p of E)d(t,e+h*r*.25,n+s/2-.015,i+p*(a/2+.058),f+.09,.055,.041,L,0,0,-h*u);for(let p of[.23,.52,.82])d(t,e+h*r*.5*p,n+s*(1-p)+.042,i,.022,.028,a+.098,o,0,0,-h*u)}d(t,e,n+s+.025,i,.087,.078,a+.152,o),s>.31&&Vr(t,e,n+s*.345,i+a/2+.015,Math.min(.116,s*.205),o)}function vr(t,e,n,i,r,a,s,o,l="hip"){if(d(t,e,n,i,r+.09,.065,a+.09,L),l==="flat"){d(t,e,n+.033,i,r+.122,.061,a+.122,o),d(t,e,n+.066,i,r-.08,.024,a-.08,"#cfdfdc");return}if(l==="gable"){Sa(t,e,n,i,r,a,s,o);return}if(l==="east"){Ie(t,e,n,i,r+.26,s*.48,a+.26,o,r*.77,a*.62),Ie(t,e,n+s*.44,i,r*.83,s*.69,a*.73,o,r*.62,.015);for(let f of E){d(t,e,n+s*1.12,i,r*.74,.062,.072,$);for(let u of E)G(t,e+f*r*.31,n+.036,i+u*(a/2+.066),e+f*(r/2+.15),n+.096,i+u*(a/2+.128),.075,o)}return}Ie(t,e,n+.022,i,r+.14,s,a+.14,o,r*.69,a*.37),d(t,e,n+s+.035,i,r*.69+.02,.044,a*.37+.014,o),l==="mansard"&&oe(Math.max(1,Math.floor(r/.55)),.51,f=>{let u=C(t,e+f,n+.015,i+a*.356);d(u,0,.102,0,.25,.21,.2,ct),At(u,0,.107,.1,.2,.17),un(u,0,.207,0,.309,.133,.26,ne)})}function nh(t,e,n,i,r=ar){d(t,e,n+.205,i,.15,.44,.175,r),d(t,e,n+.414,i,.192,.076,.21,L),d(t,e,n+.468,i,.143,.053,.169,ne)}function qt(t,e,n,i,r,a=ce,s=1){O(t,e,n,i,r*1.06,.082,L,24);let o=0;for(let l=1;l<=6;l++){let f=l*Me/6,u=(Tt(f)-Tt(o))*r*s;k(t,e,n+.07+Tt(o)*r*s+u/2,i,r*Ut(f),r*Ut(o),u,l===1?$:a,24),o=f}xe(t,e,n+.079+r*s,i,r*.107,$)}function Ta(t,e,n,i,r,a,s,o=12){k(t,e,n+a*.1,i,r*.74,r,a*.2,s,o),k(t,e,n+a*.573,i,.02,r*.77,a*.76,s,o),O(t,e,n+a*.19,i,r*.78,.035,$,o),O(t,e,n+a*.88,i,.023,.218,$,8),xe(t,e,n+a+.104,i,.058,$)}function en(t,e,n,i,r,a,s,o=L,l=8){O(t,e,n,i,r,a,s,Math.max(l*2,16));for(let f of[0,a-.081])O(t,e,n+f,i,r+.04,.081,o);l&&pe(l,r,(f,u,h)=>er(t,e+f,n+a*.18,i+u,Math.min(.28,4*r/l,a*.41),Math.min(.53,a*.66),o,Jn,h))}function ql(t,e,n,i,r,a=L,s=!1){d(t,e,n,i+.115,r,.066,.27,a),pn(t,e,n,i+.24,r,a);for(let o of E)d(t,e+o*r*.482,n+.109,i+.134,.033,.19,.213,a);s&&oe(3,.116,(o,l)=>Qt(t,e+o,n+.15,i+.257,l%2?Mt:Y,.057))}function be(t,e,n,i,r,a,s,o,l="gable",f="plain",u=0,h=!0,p=.62){let m=u+p*a,_=n+r/2,g=f==="timber"?se:L;d(t,e,(m+u)/2,n,i,m-u,r,s),d(t,e,u+.057,n,i+.039,.114,r+.039,f==="glass"?ne:ct);for(let b=0;b<a;b++){let x=u+p*b;b>0&&d(t,e,x,n,i+.056,.055,r+.056,g);for(let v=0;v<4;v++){let D=v%2?r:i,A=(v%2?i:r)*.5,B=C(t,e+A*Tt(v*Me),x,n+A*Ut(v*Me),v*Me),R=Math.max(1,Math.floor(D/(f==="shutter"?.6:.47)));!v&&h&&b===0&&R%2===0&&(R+=D<1.19?-1:1),f==="glass"?(d(B,0,p*.56,.007,D-.09,p*.676,.022,Jn),oe(R+1,(D-.09)/R,F=>d(B,F,p*.56,.024,.032,p*.68,.032,g)),d(B,0,p*.63,.027,D-.09,.024,.022,Bt),!v&&h&&!b&&Qe(B,0,0,.034,.345,p*.87,0,o)):oe(R,D/R,(F,V)=>{if(!v&&h&&!b&&V===(R-1)/2){Qe(B,F,0,.015,Math.min(.358,D/R*.85),p*.865,0,o,g);return}let w=Math.min(D/R*.64,.315);if(f==="arch")er(B,F,.108,.006,w,p*.685,g);else if(At(B,F,p*.54,.008,w,p*.51,0,g,Jn,v<2),f==="shutter")for(let c of E)d(B,F+c*(w/2+.044),p*.54,.025,.08,p*.51,.031,o)}),f==="timber"&&(oe(R+1,(D-.048)/R,F=>d(B,F,p/2,.014,.043,p,.041,se)),d(B,0,p*.85,.019,D,.044,.038,se))}}return l!=="open"&&vr(t,e,m,n,i,r,l==="flat"?0:l==="gable"?Math.min(.62,.373*i):.385,o,l),m}function Bs(t,e,n,i,r,a){O(t,e,n,i,.024,.57,se,8),k(t,e,n+.61,i,.02,r,.18,a,12),pe(6,r*.79,(s,o,l)=>G(t,e,n+.71,i,e+s*1.21,n+.52,i+o*1.21,.022,L)),xe(t,e,n+.72,i,.039,$)}function Ei(t,e,n,i,r=Y){O(t,e,n,i,.017,.43,se,7),d(t,e+.115,n+.336,i,.24,.14,.025,r),xe(t,e,n+.442,i,.034,$)}function Dn(t,e,n,i,r,a=nt){let s=C(t,e,n,i);return pe(5,r,(o,l,f)=>{let u=C(s,0,0,0,0,0,-f);Ie(u,0,r*.17,0,r*.79,r*.856,r*.35,a)}),Le(s,0,0,0,r*.395,a,r*.36),s}function ih(t,e,n,i,r=1){let a=C(t,e,n,i);a.scale.setScalar(r),H(a,0,.115,0,.115,.14,.104,L),H(a,0,.259,.01,.144,.123,.129,L);for(let o of E)k(a,o*.089,.356,.012,0,.066,.139,et,4),xe(a,o*.057,.26,.118,.017,ne),H(a,o*.051,.034,.073,.052,.037,.046,L);Le(a,0,.233,.134,.014,Mt,.012),d(a,0,.157,.094,.158,.028,.03,Y),xe(a,0,.146,.116,.027,$);let s=at(C(a,.096,.13,.067),"sway",4.3,.42);H(s,.036,.075,0,.042,.101,.046,L),xe(s,.046,.16,0,.047,L)}var Vp=[[1,0],[0,1],[-1,0],[0,-1]],ox=(t,e)=>t+","+e,Op=(t,e,n)=>Math.max(e,Math.min(n,t)),Sd=(t,e)=>(t%e+e)%e,e9=[0,.155,.32,.56],$p=[0,50,104,184];function rh(t){return t=Math.imul(t^t>>>16,2146121005),t=Math.imul(t^t>>>15,2221713035),((t^t>>>16)>>>0)/4294967296}function lx(t,e){return Math.min(t.offset,e.offset)}function t9(t,e){if(t.straight)return e;for(let n of[1,0,3,2]){let i=(e+n)%4;if(t.links[i])return i}}function n9(t,e){let n=t9(t,e),i=t.links[(e+2)%4],r=t.links[n],[a,s]=Vp[e],[o,l]=Vp[n],f=lx(i,t),u=lx(t,r),h=t.x-.5*a-f*s,p=t.z-.5*s+f*a,m=t.x+.5*o-u*l,_=t.z+.5*l+u*o,g=Sd(n-e,4),b=g===1?1:-1,x=g===2?1.02:g===0?.34:g===3&&t.drive?.85:.63,v=g%2?(.5-b*u)*x:x,D=g%2?(.5-b*f)*x:x,A=[],B=0,R=g===2?18:g===0&&u===f?1:10;for(let F=0;F<=R;F++){let V=F/R,w=1-V,c=3*V*w*w,M=3*V*V*w,S=(w*w*w+c)*h+c*a*v+(V*V*V+M)*m-M*o*D,y=(w*w*w+c)*p+c*s*v+(V*V*V+M)*_-M*l*D;F&&(B+=Math.hypot(S-A[F-1].x,y-A[F-1].z)),A.push({x:S,z:y,d:B})}return{pts:A,length:B,to:r,exit:n,key:t.key+"/"+e,at:t}}function i9(t){let e=new Map,n=[],i=new Map;for(let r of t){let{x:a,z:s,drive:o,bridge:l,id:f}=r,u=ox(a,s);e.set(u,{...r,key:u,offset:l?o?.306:.238:o?f==="avenue"?.408:.396:f==="deck"?.204:.229})}for(let r of e.values())r.links=Vp.map(([a,s])=>e.get(ox(r.x+a,r.z+s))),r.straight=r.links.every(Boolean)&&(!r.drive||r.links.some(a=>!a.drive));for(let r of e.values())for(let a=0;a<4;a++){if(!r.links[(a+2)%4]||i.has(r.key+"/"+a))continue;let s={parts:[],length:0,weight:0},o=r,l=a;do{let f=n9(o,l);f.start=s.length,f.loop=s,i.set(f.key,f),s.parts.push(f),s.length+=f.length,s.weight+=f.length*o.weight,l=f.exit,o=f.to}while(o!==r||l!==a);s.length>=1.32&&n.push(s)}return{loops:n,byKey:i}}function fx(t){let{loop:e}=t;t.s=Sd(t.s,e.length);let n=t.index||0;for((n>=e.parts.length||e.parts[n].start>t.s)&&(n=0);n+1<e.parts.length&&e.parts[n+1].start<=t.s;)n++;t.index=n;let i=e.parts[n],r=i.pts,a=t.s-i.start,s=1;for(;s<r.length-1&&r[s].d<a;)s++;let o=r[s-1],l=r[s],f=Op((a-o.d)/(l.d-o.d),0,1);t.x=o.x+(l.x-o.x)*f,t.z=o.z+(l.z-o.z)*f,t.heading=Math.atan2(l.x-o.x,l.z-o.z),t.y=i.at.height,t.key=i.key,t.fraction=a/i.length}function r9(t,e){let n=0;for(let r of t)r.count=0,r.demand=r.weight*e9[e],n+=r.demand;let i=Math.min($p[e],Math.max(t.length?1:0,Math.round(n)));for(let r=0;r<i;r++){let a=null,s=0;for(let o of t){if(o.count>=Math.floor(o.length/.58))continue;let l=o.demand/(o.count+.55);l>s&&(a=o,s=l)}if(!a)break;a.count++}}function a9(t,e,n){let i=t.count;if(!i)return[];let r=e.slice(0,i).sort((s,o)=>s.s-o.s),a=t.length/i;if(r.length)for(;r.length<i;){let s=0,o=0;for(let u=0;u<r.length;u++){let h=(r[u+1]?.s??r[0].s+t.length)-r[u].s;h>o&&(o=h,s=u)}let l=r[s].s+o*.5,f=l>=t.length?0:s+1;r.splice(f,0,n(t,Sd(l,t.length)))}else{let s=t.parts[0].at,o=rh(75*s.x+s.z+418)*a;for(let l=0;l<i;l++)r.push(n(t,o+l*a))}for(let s=0;s<i;s++)r[s].leader=i===1?null:r[(s+1)%i];return r}function cx(){let t=[],e=0,n="",i=2;function r(s,o){let l=s.map(p=>p.x+","+p.z+":"+p.id+":"+p.weight).join("|");if(l===n&&o===i)return!1;if(n=l,i=o,!o||s.length<2)return t=[],!0;let{loops:f,byKey:u}=i9(s);r9(f,i);for(let p of f)p.retained=[];for(let p of t){let m=u.get(p.key);!m||!m.loop.count||(p.loop=m.loop,p.index=0,p.s=m.start+p.fraction*m.length,m.loop.retained.push(p))}let h=(p,m)=>{let _=++e,g=(_*7+2)%10;return{id:_,variant:g,loop:p,s:m,phase:rh(17*_)*Math.PI*2,height:g===1?.73:.848+.147*rh(_+332),speed:.305+rh(_)*.086}};t=f.flatMap(p=>a9(p,p.retained,h));for(let p of f)p.retained=null;for(let p of t)fx(p),p.yaw=p.heading;return!0}function a(s){for(;s>0;){let o=Math.min(.083,s);for(let l of t){let f=l.leader?Sd(l.leader.s-l.s,l.loop.length):1/0;l.stride=Op((f-.24)/.18,0,1);let u=l.loop.length/l.loop.count,h=l.leader?Op((f-u)*.16,-.063,.063):0,p=l.stride*(l.speed+h)*o;l.phase+=p*31,l.s+=p;let m=l.y;fx(l),l.y=m+(l.y-m)*Math.min(1,12*o);let _=Sd(l.heading-l.yaw+Math.PI,Math.PI*2)-Math.PI;l.yaw+=_*Math.min(1,15*o)}s-=o}}return{refresh:r,step:a,get agents(){return t}}}var ah="#fff3c5",dx="#302c41",zp="#eca92a",ux="#15294b",Xp="#69342a",s9=["#ef5747","#ffd249","#2f97a3","#eb89b1","#6682d3","#ef8c42","#fff1d8","#734685","#31966b","#216899"];function o9(t,e){let n=new vi;n.userData.articulated=!0;let i=["#ffce95","#ffc58d","#bc7651","#ffdda9","#eaab7c"][t%5],r=s9[t],a=[dx,"#653933","#352336","#9a5637"][t%4],s=C(n,0,.274,.008);H(s,0,0,0,.081,.084,.082,i),H(s,0,.034,-.016,.087,.073,.087,a);let o=t===6?"#677342":ux;for(let l of[-1,1]){H(s,.025*l,-.003,.072,.008,.011,.008,dx),H(s,.075*l,.011,.009,.017,.031,.033,a),H(s,.045*l,-.022,.062,.011,.006,.007,"#ee957c");let f=C(n);d(f,.059*l,.164,.003,.031,.092,.063,r,0,0,l*.145),H(f,.064*l,.12,.004,.014,.022,.022,i);let u=C(n,l*.026,.097,0);d(u,0,-.036,0,.034,.089,.036,o),d(u,0,-.08,.013,.04,.033,.055,Xp),d(u,0,-.091,.013,.041,.009,.056,ah);for(let h of u.children)h.userData.motion=[.097,l*.54];if(t!==1||l<0)for(let h of f.children)h.userData.motion=[.204,-l*.36]}return H(s,0,-.03,.073,.011,.005,.004,Xp),t%3===1?(k(s,0,.075,0,.086,.116,.027,ah,12),k(s,0,.096,0,.062,.072,.05,zp,12),k(s,0,.086,0,.074,.074,.014,r,12)):t%3===0&&(H(s,.057,.091,-.044,.038,.043,.035,a),H(s,.074,.068,-.013,.024,.016,.023,r)),k(n,0,.157,0,.048,.063,.125,r,8),d(n,0,.157,0,.108,.033,.114,t%2?ux:ah),t%3===0?d(n,0,.157,-.066,.092,.061,.037,zp):(d(n,0,.176,-.061,.092,.077,.042,Xp),d(n,0,.167,-.085,.065,.033,.013,"#d38c44"),d(n,0,.175,-.093,.012,.017,.006,zp)),t===1&&(G(n,.064,.12,.012,.098,.44,0,.003,ah),H(n,.098,.482,0,.064,.081,.066,"#ff3a47"),H(n,.084,.515,.046,.014,.012,.011,"#ffafa2")),e(n).geometry}var l9=`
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
 }`;function hx(t,e=!1){return new oi({uniforms:t.uniforms,defines:{...t.defines,...e?{WALKING_PERSON:1}:{}},vertexShader:l9,fragmentShader:t.fragmentShader,transparent:e})}function f9(){let t=new zi(.282,.209).rotateX(-Math.PI/2),e=new oi({transparent:!0,depthWrite:!1,vertexShader:`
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
   }`});return mx(t,e)}var px=Math.max(...$p);function mx(t,e){let n=new Hl(t,e,px);return n.frustumCulled=!1,n.instanceMatrix.setUsage(J0),n.count=0,n}function xx(t,e,n){let i=cx(),r=new va,a=new Map,s=hx(e),o=hx(n,!0),l=f9(),f=new Br;l.renderOrder=-1,r.add(l);function u(p){let m=o9(p,t);m.setAttribute("gait",new Cs(new Float32Array(px),1).setUsage(J0));let _=mx(m,s);return r.add(_),a.set(p,_),_}function h(p){if(i.agents.length){i.step(p),l.count=0;for(let m of a.values())m.count=0;for(let m of i.agents){let _=a.get(m.variant)||u(m.variant),g=Math.sin(m.phase)*(m.stride??1);f.position.set(m.x,m.y+.009,m.z),f.scale.setScalar(m.height),f.rotation.y=m.yaw,f.updateMatrix(),l.setMatrixAt(l.count++,f.matrix),f.position.y=m.y+.006*g*g,f.updateMatrix(),_.geometry.attributes.gait.setX(_.count,g),_.setMatrixAt(_.count++,f.matrix)}l.instanceMatrix.needsUpdate=!0;for(let m of a.values())m.visible=m.count>0,m.visible&&(m.instanceMatrix.needsUpdate=!0,m.geometry.attributes.gait.needsUpdate=!0)}}return{update:h,get count(){return i.agents.length},crossing(p,m,_,g){for(let b of i.agents){let x=b.x-p,v=b.z-m,D=x*_+v*g;if(D<.15||D>.72)continue;let A=x*g-v*_;if(Math.abs(A)>.32)continue;let B=Math.sin(b.heading)*g-Math.cos(b.heading)*_;if(Math.abs(B)>.52&&Math.abs(A+.11*B)<.225)return!0}return!1},sync(p,m){i.refresh(p,m)&&h(0)},draw(p,m){if(i.agents.length){for(let _ of a.values())_.material=m.isPerspectiveCamera?o:s;p.render(r,m)}}}}var el=768,Gp=el/64,Ko=new Uint8Array(el*el*4),Td=new Wo(Ko,el,el,na);Td.magFilter=Td.minFilter=Zi;Td.needsUpdate=!0;var sh={lampMap:{value:Td},hasLamps:{value:0},lampPower:{value:1.25}},_x=`
 uniform sampler2D lampMap;
 uniform float lampPower,hasLamps;
 vec3 lightStreets(vec3 c,vec3 p,vec3 n,vec3 pos,float power){
   if(power<=0. || hasLamps<.5 || pos.y>1.86 || pos.y<-.16)return c;
   vec3 radiance=texture2D(lampMap,pos.xz/64.+.5).rgb;
   float elevation=(1.-smoothstep(.36,1.86,pos.y))*(.76+.24*n.y);
   vec3 bounce=(1.-exp(-radiance*power*2.4))*elevation;
   return c+(vec3(1.)-min(vec3(1.),c))*bounce*(.43+.55*p);
 }`,Yp=new va,Mx=new oi({transparent:!0,depthWrite:!1,depthTest:!0,blending:dd,uniforms:{strength:{value:0}},vertexShader:`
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
  }`}),jo=null,bx="";function c9(t,e,n,i,r){let a=(t+32)*Gp-.5,s=(e+32)*Gp-.5,o=n*Gp,l=Math.max(0,Math.ceil(a-o)),f=Math.min(el-1,Math.floor(a+o)),u=Math.max(0,Math.ceil(s-o)),h=Math.min(el-1,Math.floor(s+o)),[p,m,_]=r.map(g=>Math.pow(g,2.08)*i*123);for(let g=u;g<=h;g++)for(let b=l;b<=f;b++){let x=(g*el+b)*4,v=((a-b)**2+(s-g)**2)/(o*o);if(v>1)continue;let D=(1-v)**2.85;Ko[x]=Math.min(255,Ko[x]+Math.round(p*D)),Ko[x+1]=Math.min(255,Ko[x+1]+Math.round(m*D)),Ko[x+2]=Math.min(255,Ko[x+2]+Math.round(_*D))}}function gx(t){let e=[],n="";for(let s of t.values()){let o=s.geometry.userData.sources;if(o?.length){s.updateMatrix();for(let l of o){let f=l.local.clone().applyMatrix4(s.matrix);e.push({src:l,pos:f}),n+=f.toArray()+"|"+l.tint+","+l.power+","+l.reach+","+l.halo+";"}}}if(bx===n||(bx=n,jo&&(Yp.remove(jo),jo.geometry.dispose(),jo=null),sh.hasLamps.value=e.length?1:0,!e.length))return;Ko.fill(0);let i=[],r=[];for(let{src:s,pos:o}of e){let l=new Kt(s.tint).convertLinearToSRGB().toArray();c9(o.x,o.z,s.reach,s.power,l),i.push(o.x,o.y,o.z,s.halo),r.push(...l,Math.sqrt(s.power))}Td.needsUpdate=!0;let a=new fd().copy(new zi(2,2));a.setAttribute("origin",new Cs(new Float32Array(i),4)),a.setAttribute("glow",new Cs(new Float32Array(r),4)),a.instanceCount=e.length,jo=new An(a,Mx),jo.frustumCulled=!1,Yp.add(jo)}function Wp(t,e,n){let i=sh.lampPower.value;!jo||n<=.08||i<=0||(Mx.uniforms.strength.value=i*bp.smoothstep(n,.08,.91),t.render(Yp,e))}function yx(){let t=document.createElement("canvas"),e=3072,n=512;t.width=e,t.height=n;let i=t.getContext("2d"),r=50918,a=()=>(r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296);function s(f,u,h,p,m){let _=i.createLinearGradient(0,u-p,0,u+p),g=b=>"rgb("+Math.round(b*255)+",255,255)";_.addColorStop(0,g(m)),_.addColorStop(.33,g(m*.97)),_.addColorStop(.84,g(.3*m)),_.addColorStop(1,g(.19)),i.fillStyle=_,i.beginPath(),i.ellipse(f,u,h,p,0,0,Math.PI*2),i.fill()}function o(f,u,h){let p=n-u;s(f,p,h*1.42,h*.15,.68);for(let m=0;m<7;m++){let _=(m-3)/3,g=(1-.66*Math.abs(_))*(.65+.42*a());s(f+h*_,p-.24*h*g,h*.66*g,h*g*.62,1)}for(let m=0;m<3;m++){let _=a();s(f+h*(_*3.9-1.95),p+h*(.22*a()+.16),h*(.18+a()*.38),h*(.017+a()*.033),.71)}}for(let f=0;f<22;f++)o(99+f*134+a()*69,24+a()*39,16+a()*39);for(let f=0;f<11;f++)o(148+f*262+a()*71,90+a()*72,34+a()*46);for(let f=0;f<7;f++)o(215+f*422+a()*90,197+a()*127,48+a()*61);let l=new nd(t);return l.wrapS=Xo,l}var vx=`
float sunsetFactor(){
 return smoothstep(.40,.97,fill.r*5.4+fill.b*.55);
}
vec3 horizon(){
 float warm=sunsetFactor();
 vec3 haze=mix(vec3(.79,.943,.992),vec3(1.,.724,.48),warm);
 return mix(haze,vec3(.155,.226,.421)+vec3(.48,.12,.08)*warm,night);
}
`,Sx=vx,Tx=vx+`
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
}`;var{sin:vo,cos:Ax}=Math,Jp=(t,e,n)=>Math.min(n,Math.max(e,t));function d9(t){return-8.23-.52*vo(t*.64)-1.1*vo(t*.26)}function oh(t,e){let n=d9(e),i=1.75+.24*vo(e*.77)+Math.max(e-2,0)*.435,r=10.5+1.96*vo(t*.529)+1.12*vo(t*.28+1.81);return Math.min(Math.abs(t-n)-i,r-e,23.5+vo(e*.6)*1.25-Math.abs(t),e+24+vo(t*.47)*1.6)}function ic(t,e){return oh(t,e)<.51}function wx(t){let e=new vi,n=6,i=["#259fde","#26afe0","#28c5e0","#52dfdc","#99e7d5","#ffe9b9","#efda96","#a7d35a"].map(o=>new Kt(o).convertLinearToSRGB());for(let o=-5;o<5;o++)for(let l=-5;l<5;l++){let f=[],u=[],h=[],p=[],m=[];for(let x=0;x<=36;x++)for(let v=0;v<=36;v++){let D=(v/36+o)*n,A=(x/36+l)*n,B=oh(D,A)+.033*vo(D*5+A*4)+.023*Ax(D*7-A*5),R=Jp((B-.28)*.55,-.185,-.003),F=B<-.16?Jp(3.52+B*.965+.1*vo(A*7+D*5)+.13*Ax(D*6-A*2),0,3):Jp((B+.16)*7.7+3.25,3.5,6.99),V=Math.floor(F),w=i[V].clone().lerp(i[V+1],F-V);f.push(D,R,A),h.push(w.r,w.g,w.b),p.push(0,1,0),m.push(-1);let c=x*37+v;x<36&&v<36&&u.push(c,c+36+1,c+1,c+1,c+36+1,c+36+2)}let g=new Ni;for(let[x,v]of[["position",f],["pigment",h],["normal",p]])g.setAttribute(x,new yn(v,3));g.setAttribute("emissive",new yn(m,1)),g.setIndex(u);let b=new An(g,t);b.layers.set(1),b.renderOrder=100,e.add(b)}let r=new zi(600,600).rotateX(-Math.PI/2),a=i[0].toArray();r.setAttribute("pigment",new yn([...a,...a,...a,...a],3)),r.setAttribute("emissive",new yn([-1,-1,-1,-1],1));let s=new An(r,t);return s.layers.set(1),s.position.y=-.187,s.renderOrder=101,e.add(s),e}var wa=j,Vs=Math.PI/2,sa=new va,oa=new va,Zl=new va,Or=new Ol(-8,8,5,-5,.1,160);Or.layers.enable(1);var rn={x:0,z:.54,angle:.641,pitch:.69,span:13.3},fh=new wa(-.56,1,.64).normalize(),So=new Ol(-20,20,20,-20,.1,160),Aa={...sh,sun:{value:fh},plane:{value:new Tn},atlas:{value:null},night:{value:0},grid:{value:0},preview:{value:0},ambient:{value:new wa(.65,.716,.798)},direct:{value:new wa(.46,.384,.234)},fill:{value:new wa(.052,.031,.029)}},dh=`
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
 }`,em=_x+`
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
 }`,uh=new oi({uniforms:Aa,vertexShader:dh,fragmentShader:em+`
 varying float isLit;
 varying vec3 paint,coords,N;
 void main(){
  vec3 c=lightSurface(paint,normalize(N),coords,isLit,gl_FragCoord.z);
  gl_FragColor=vec4(c,1.);
 }`});function u9(){let e=new Uint8Array(262144),n=8403,i=()=>(n=Math.imul(1664525,n)+1013904223|0,(n>>>0)/4294967296),r=Float32Array.from({length:16384},()=>i()-.5),a=l=>l*l*(3-2*l);function s(l,f,u){let h=l*u/512,p=f*u/512,m=Math.floor(h),_=Math.floor(p),g=a(h-m),b=a(p-_),x=v=>(1-g)*r[v%u*128+m]+g*r[v%u*128+(m+1)%u];return x(_)*(1-b)+x(_+1)*b}for(let l=0;l<512;l++)for(let f=0;f<512;f++){let u=s(f,l,5)*.68+s(f,l,13)*.38,h=s(f,l,40)*.17+s(f,l,116)*.1,p=.51+u*.66+h*1.1+(i()-.5)*.125;e[f+l*512]=Math.round(255*Math.min(1,Math.max(0,p)))}let o=new Wo(e,512,512,Zf);return o.wrapS=o.wrapT=Xo,o.minFilter=Ls,o.magFilter=Zi,o.generateMipmaps=!0,o.needsUpdate=!0,o}var Cx=u9(),Px=`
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
 }`,h9=wx(uh);sa.add(h9);var p9=new oi({uniforms:{grass:{value:Cx}},vertexShader:dh,fragmentShader:Px+`
 layout(location=1) out highp vec4 surface;
 varying float isLit;
 varying vec3 paint,coords,N;
 void main(){
  vec3 p=paint;
  if(isLit<-.5)p=landPaint(p,coords);
  surface=vec4(normalize(N)*.5+.5,clamp((isLit+1.)/5.,0.,1.));
  gl_FragColor=vec4(p,1.);
 }`}),m9=new ta,x9=new Set([3104898,3302538,3630466,4153462,5149613,4749208,4688301,4683417,3766426,4291731,16774563,16775855,16768885,16773275,16773523]);function b9(t){var b;t.updateMatrixWorld(!0);let e=[],n=0,i=0;t.traverse(x=>{if(!x.isMesh)return;let v=x.geometry;n+=v.attributes.position.count,i+=v.index?.count||v.attributes.position.count,e.push(x)});let r=new Ni,a=t.userData.articulated?new Float32Array(n*2):null,s=new Uint8Array(n),o=new Float32Array(n*3),l=new Int8Array(n*3),f=new Uint8Array(n*3),u=n>65534?new Uint32Array(i):new Uint16Array(i),h=0,p=0,m=new wa,_=new It,g=new Kt;for(let x of e){let v=x.geometry.attributes,D=x.geometry.index;_.getNormalMatrix(x.matrixWorld),g.copy(x.material.color).convertLinearToSRGB();let A=Math.round(g.r*255),B=Math.round(g.g*255),R=Math.round(g.b*255),F=h/3,V=x.material.color.getHex();if((x9.has(V)||V===16773277||V===16773825)&&s.fill(1,F,F+v.position.count),[2472404,3725535,7992572,11337715].includes(V)&&s.fill(2,F,F+v.position.count),x.userData.inlay&&s.fill(4,F,F+v.position.count),x.userData.lampGlass&&s.fill(3,F,F+v.position.count),x.userData.lamp&&(s.fill(3,F,F+v.position.count),(b=r.userData).sources??(b.sources=[]),r.userData.sources.push({...x.userData.lamp,local:new wa().setFromMatrixPosition(x.matrixWorld)})),D)for(let w=0;w<D.count;w++)u[p++]=F+D.array[w];for(let w=0;w<v.position.count;w++,h+=3)D||(u[p++]=h/3),m.fromBufferAttribute(v.position,w).applyMatrix4(x.matrixWorld).toArray(o,h),m.fromBufferAttribute(v.normal,w).applyNormalMatrix(_).multiplyScalar(127).round().toArray(l,h),a&&x.userData.motion&&a.set(x.userData.motion,(F+w)*2),f[h]=A,f[h+1]=B,f[h+2]=R}return r.setAttribute("position",new Hi(o,3)),a&&r.setAttribute("joint",new Hi(a,2)),r.setAttribute("emissive",new Hi(s,1)),r.setAttribute("normal",new Hi(l,3,!0)),r.setAttribute("pigment",new Hi(f,3,!0)),r.setIndex(new Hi(u,1)),r.computeBoundingBox(),new An(r,uh)}function Kl(t){let e=[];function n(r){for(let a of[...r.children])if(a.userData.spin){a.updateWorldMatrix(!0,!1);let s=a.matrixWorld.clone();r.remove(a);let o=new vi;s.decompose(o.position,o.quaternion,o.scale),a.rotation.set(0,0,0),a.position.set(0,0,0),a.scale.set(1,1,1);let l=Kl(a);l.userData.spin=a.userData.spin,o.add(l),e.push(o)}else a.children.length&&n(a)}n(t);let i=b9(t);return e.length&&i.add(...e),i}var Qp=new Map;function hh(t,e=0){let n=t.id+":"+e;if(!Qp.has(n)){let i=new vi;ax(t.id.split("").reduce((r,a)=>r*13+a.charCodeAt(0),0)),t.build(i,e),Qp.set(n,Kl(i))}return Qp.get(n).clone()}var jl=!0,rc=!0,Ad=!0,wd=-1/0,To=!0;function tm(t){To=t,wd=-1/0}var Kp=document.querySelector("#game");function _9(){try{return new K0({canvas:Kp,alpha:!1,antialias:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"})}catch(t){let e=document.getElementById("bootmsg");throw e&&(e.textContent="\u5F53\u524D\u8BBE\u5907\u65E0\u6CD5\u542F\u52A8 3D \u753B\u9762\u3002\u8BF7\u4F7F\u7528\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\uFF0C\u5E76\u5F00\u542F\u786C\u4EF6\u52A0\u901F\u540E\u91CD\u65B0\u52A0\u8F7D\u3002"),t}}var vn=_9();vn.autoClear=!1;var qp=vn.getContext(),Oa=/SwiftShader|llvmpipe|software/i.test(qp.getParameter(qp.getExtension("WEBGL_debug_renderer_info")?.UNMASKED_RENDERER_WEBGL||qp.RENDERER));function ac(t,e,n=!0,i=1){return new Ha(t,e,{count:i,depthBuffer:n,depthTexture:n?new Nl(t,e,Us):null,minFilter:Zi,magFilter:Zi})}var Pd=ac(Oa?1280:2048,Oa?1280:2048),nl=ac(32,32,!0,2),nm=ac(32,32,!1),im=ac(32,32,!1);Pd.depthTexture.compareFunction=Md;Pd.depthTexture.minFilter=Zi;Pd.depthTexture.magFilter=Zi;Aa.atlas.value=Pd.depthTexture;var Dd=new Bl,tl={...Aa,bare:{value:0},dep:{value:nl.depthTexture},base:{value:nl.texture},surfaceData:{value:nl.textures[1]},baked:{value:nm.texture},litFrame:{value:im.texture},scale:{value:1},filtering:{value:1},fromClip:{value:new Tn}};function ph(t){let e=new An(new zi(2,2),new oi({uniforms:tl,defines:Oa?{COMPACT_SHADOW:1}:{},vertexShader:`varying vec2 st;
    void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:t,depthFunc:Jf,depthWrite:!0}));e.frustumCulled=!1;let n=new va;return n.add(e),n}var M9=ph(`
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
 }`),g9=ph(em+`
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
 }`),y9=ph(`
 uniform sampler2D litFrame,dep;
 varying vec2 st;
 void main(){
   gl_FragDepth=texture2D(dep,st).r;
   gl_FragColor=texture2D(litFrame,st);
 }`),Hs=!0,Zp=null;function rm(t){Aa.lampPower.value=t/100,Hs=!0}function am(t){let e=Oa?.003:65e-5;if(Zp&&t.every((i,r)=>Math.abs(Zp[r]-i)<(r<3?e*2:e)))return;Zp=t;let n=new wa().fromArray(t).normalize();n.distanceToSquared(fh)>625e-8&&(fh.copy(n),rc=!0),Aa.ambient.value.fromArray(t,3),Aa.direct.value.fromArray(t,6),Aa.fill.value.fromArray(t,9),Aa.night.value=t[12],Hs=!0}function mh(t=!1){jl=!0,t&&(rc=!0)}function Rx(t){Aa.grid.value=t,Hs=!0}function v9(t,e,n,i,r,a,s,o,l){let f=e*.5,u=f*n/i;Object.assign(t,{left:-u,right:u,top:f,bottom:-f}),t.position.set(r+80*Math.sin(o)*Math.cos(l),a+80*Math.sin(l),s+80*Math.cos(o)*Math.cos(l)),t.lookAt(r,a,s),t.updateProjectionMatrix(),t.updateMatrixWorld()}function xh(t=!1){t&&!To&&(wd=performance.now()),v9(Or,rn.span,innerWidth,innerHeight,rn.x,0,rn.z,rn.angle,rn.pitch),mh()}function Ao(t,e,n=0){let i=new wa(t/innerWidth*2-1,1-e/innerHeight*2,0).unproject(Or),r=(i.y-n)/Or.position.y;return i.x-=r*(Or.position.x-rn.x),i.z-=r*(Or.position.z-rn.z),i.y=n,i}var Dx=new wa(999,0,0),jp=0;function S9(t){let e=Math.min(t?.72:2,t?Oa?.6:1:Math.sqrt((Oa?216e4:56e5)/(innerWidth*innerHeight))),n=Math.round(innerWidth*e),i=Math.round(innerHeight*e);if(nl.width!==n||nl.height!==i){nl.setSize(n,i),nm.setSize(n,i);let r=Oa?Math.min(1,Math.sqrt(12e5/(n*i))):1;im.setSize(Math.round(n*r),Math.round(i*r))}Lx()}function Lx(){let t=Math.min(devicePixelRatio,2);(Kp.width!==Math.round(innerWidth*t)||Kp.height!==Math.round(innerHeight*t))&&vn.setSize(Math.round(innerWidth*t),Math.round(innerHeight*t),!1)}function T9(t){S9(t),tl.fromClip.value.multiplyMatrices(Or.matrixWorld,Or.projectionMatrixInverse),sa.overrideMaterial=p9,vn.setRenderTarget(nl),vn.clear(),vn.render(sa,Or),sa.overrideMaterial=null,tl.scale.value=nl.height/rn.span,tl.bare.value=sa.children.length===1?1:0,tl.filtering.value=t||sa.children.length===1?0:1,vn.setRenderTarget(nm),vn.clear(),vn.render(M9,Dd),jl=!1,Ad=t,Hs=!0}function Ix(t,e,n=!1){(n||!tl.bare.value||jp===0)&&(rc||Dx.distanceTo(t)>e*.1||Math.abs(e-jp)>e*.2)&&(Dx.copy(t),jp=e,So.position.copy(fh).multiplyScalar(80).add(t),So.lookAt(t),Object.assign(So,{left:-e/2,right:e/2,top:e/2,bottom:-e/2}),So.updateProjectionMatrix(),So.updateMatrixWorld(),Aa.plane.value.multiplyMatrices(So.projectionMatrix,So.matrixWorldInverse),sa.overrideMaterial=m9,So.layers.set(0),vn.setRenderTarget(Pd),vn.clear(),vn.render(sa,So),sa.overrideMaterial=null,rc=!1)}function A9(){Ix(new wa(rn.x,0,rn.z),Math.max(25,rn.span*Math.max(1.45,innerWidth/innerHeight)*1.35)),vn.setRenderTarget(im),vn.clear(),vn.render(g9,Dd),Hs=!1}var Ci=new gr(70,1,.014,120);Ci.layers.enable(1);var ch=ac(32,32,!0),Ed={...Aa,cloudsTex:{value:null},grass:{value:Cx},eyePos:{value:Ci.position},rays:{value:new Tn}},Cd=new oi({uniforms:Ed,vertexShader:dh,defines:Oa?{COMPACT_SHADOW:1}:{},fragmentShader:em+Px+Sx+`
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
 }`}),Ns=xx(Kl,uh,Cd),w9=new oi({uniforms:Ed,defines:Cd.defines,transparent:!0,vertexShader:"varying float show;"+dh.replace("paint=pigment;",`
   show=smoothstep(.39,.8,distance(cameraPosition,modelMatrix[3].xyz));
   paint=pigment;`),fragmentShader:"varying float show;"+Cd.fragmentShader.replace("horizon(),fog),1.);","horizon(),fog),show);")});function Ux(t){if(Zl.children.length){for(let e of Zl.children)e.material=t===Ci?w9:uh;vn.render(Zl,t)}}var kx=new va,Fx=new An(new zi(2,2),new oi({uniforms:Ed,depthWrite:!1,depthTest:!1,vertexShader:`
  uniform mat4 rays;
  varying vec3 vRay;
  void main(){
    vRay=(rays*vec4(position.xy,1.,1.)).xyz;
    gl_Position=vec4(position.xy,1.,1.);
  }`,fragmentShader:`
  uniform vec3 sun,fill;
  uniform float night;
  uniform sampler2D cloudsTex;
  varying vec3 vRay;`+Tx+`
  void main(){gl_FragColor=vec4(sky(normalize(vRay)),1.);}`}));Fx.frustumCulled=!1;kx.add(Fx);var lh=!1;function sm(t,e=!1){var n;if(!t){lh=!1,rc=!0,wd=-1/0,xh();return}lh||(lh=!0,rc=!0,(n=Ed.cloudsTex).value??(n.value=yx())),e&&!To&&(wd=performance.now()),Ci.position.set(t.x,.364,t.z),Ci.rotation.set(t.pitch,t.yaw,0,"YXZ"),Ci.fov=t.fov,Ci.aspect=innerWidth/innerHeight,Ci.updateProjectionMatrix(),Ci.updateMatrixWorld(),Ed.rays.value.copy(Ci.matrixWorld).setPosition(0,0,0).multiply(Ci.projectionMatrixInverse),jl=!0}var D9=ph(`
 uniform sampler2D streetColor,streetDepth;
 varying vec2 st;
 void main(){
  gl_FragColor=texture2D(streetColor,st);
  gl_FragDepth=texture2D(streetDepth,st).r;
 }`);tl.streetColor={value:ch.texture};tl.streetDepth={value:ch.depthTexture};function E9(t){let e=Ns.count>0||Zl.children.length>0||oa.children.some(n=>n.isMesh||n.children.length>0);if(!(!jl&&!Hs&&!e&&!Ad)){if(jl||Hs||!t&&Ad){let n=t?.72:Math.min(Oa?1.25:2,Math.sqrt((Oa?164e4:54e5)/(innerWidth*innerHeight)));ch.setSize(Math.round(innerWidth*n),Math.round(innerHeight*n)),Lx(),Ix(new wa(Ci.position.x,0,Ci.position.z),27,!0),vn.setRenderTarget(ch),vn.clear(),vn.render(kx,Dd),sa.overrideMaterial=Cd,vn.render(sa,Ci),sa.overrideMaterial=null,jl=!1,Hs=!1,Ad=t}vn.setRenderTarget(null),vn.clear(),vn.render(D9,Dd),oa.overrideMaterial=Cd,vn.render(oa,Ci),oa.overrideMaterial=null,Ux(Ci),Ns.draw(vn,Ci),Wp(vn,Ci,Aa.night.value)}}var Ex=!1;function om(){let t=!To&&performance.now()-wd<180;if(lh){E9(t);return}(jl||!t&&Ad)&&T9(t);let e=Ns.count>0||Zl.children.length>0||oa.children.some(n=>n.isMesh||n.children.length>0);!Hs&&!e&&!Ex||(Ex=e,Hs&&A9(),vn.setRenderTarget(null),vn.clear(),vn.render(y9,Dd),Ux(Or),vn.render(oa,Or),Ns.draw(vn,Or),Wp(vn,Or,Aa.night.value))}var LT=ac(336,336);function Bx(t,e){let n=new wa(t/innerWidth*2-1,1-e/innerHeight*2,.5).unproject(Ci).sub(Ci.position);return n.y>=0?null:n.multiplyScalar((.044-Ci.position.y)/n.y).add(Ci.position)}function Hx(t,e){let n=new wa(t,.07,e).project(Ci);return n.z<0||n.z>1||Math.abs(n.x)>.85||n.y<-.8||n.y>.9?null:[(1+n.x)*innerWidth/2,(1-n.y)*innerHeight/2]}var Nx={link_realm_white:["stars",4.72],link_realm_moon:["bubbles",1.57],link_realm_haven:["notes",3.82],link_shinobi_ramen:["bubbles",1.13],link_shinobi_healer:["hearts",1.89],link_shinobi_leaf:["stars",4.18],link_nba_la:["stars",2.04],link_nba_boston:["notes",2.04],link_nba_bay:["stars",2.11],link_wild_clinic:["hearts",2.02],link_wild_tidal:["bubbles",2.12],link_wild_league:["stars",4.2],link_ki_wish:["stars",3.94],link_ki_noodle:["bubbles",1.37],link_ki_bell:["notes",3.53],link_hero_arc:["stars",5.45],link_hero_quantum:["bubbles",2.48],link_hero_press:["notes",4.14],link_orbit_ring:["stars",3.48],link_orbit_moon:["stars",3.68],link_orbit_cantina:["notes",1.86],bay_windchime:["notes",1.5],bay_lemonsoda:["bubbles",1.89],bay_tidalorrery:["stars",3.2],bay_catloft:["hearts",1.62],bay_pet:["hearts",1.96],bay_musicbox:["notes",2.04],bay_organ:["notes",2.12],bay_luna:["stars",1.98],bay_book:["stars",2.08],bay_reef:["bubbles",2.35]},lm=new Map,wo=new vi,bh=0,Rd="";function C9(t,e){let n=e%3,i=t+n;if(!lm.has(i)){let r=new vi;if(t==="hearts")for(let a of[-1,1])H(r,.052*a,.01,0,.061,.122,.055,[Y,Mt,"#ff3652"][n]).rotation.z=-.71*a;else if(t==="stars")Dn(r,0,0,0,.173,[nt,"#fff193",$][n]);else if(t==="bubbles")re(r,0,0,0,.12,.018,Oe,16),Le(r,-.044,.052,0,.031,L,.024);else{let a=[ce,Y,ke][n];H(r,-.03,-.073,0,.084,.062,.05,a),d(r,.038,.046,0,.034,.239,.044,a),d(r,.088,.143,0,.115,.071,.039,a,0,0,-.399)}lm.set(i,Kl(r))}return lm.get(i).clone()}function _h(){wo.removeFromParent(),wo.clear()}function Vx(t,e,n){if(!Nx[t]||!e)return;_h();let[i,r]=Nx[t];Rd=i,wo.position.copy(e.position),wo.position.y=r;for(let a=0;a<10;a++)wo.add(C9(Rd,a));bh=0,fm(0),oa.add(wo),Rd==="notes"&&n(t==="bay_musicbox"?4:5),Rd==="stars"&&n(3)}function fm(t){if(wo.children.length){if(bh+=t,bh>2.88){_h();return}wo.rotation.y=rn.angle,wo.children.forEach((e,n)=>{let i=Math.min(1,Math.max(0,(bh-n*.128)/1.718));if(e.visible=i>0&&i<1,!e.visible)return;let r=Math.sin(n*3.9),a=Rd==="stars";e.position.set(r*(.19+1.02*i),a?2.82*i-1.82*i*i:i*1.39+.106*Math.sin(n+6*i),.445+.086*Math.cos(i*5+n)),e.rotation.set(-rn.pitch,0,a?i*4:.328*Math.cos(i*4+n)),e.scale.setScalar(Math.sin(Math.PI*i)**.54*(1.057+.246*Math.sin(n)))})}}var Ox=Fa+"catalog.v1",sc={};try{let t=JSON.parse(localStorage.getItem(Ox));t&&typeof t=="object"&&!Array.isArray(t)&&(sc=t)}catch{}function P9(){try{localStorage.setItem(Ox,JSON.stringify(sc))}catch{}}var Mh=t=>innerWidth<520?3:innerWidth<770?5:t==="lamps"?8:7;function gh(t,e){return Math.floor(Math.max(0,e.findIndex(n=>n.id===sc[t]?.anchor))/Mh(t))}function cm(t,e,n=!1){e&&(sc[t]={anchor:e.id,pick:n?e.id:sc[t]?.pick},P9())}var $x=t=>sc[t]?.pick;var Id=Math.PI/2,oc=[-1,1];function R9(t,e,n){let i=!!(e&16),r=e&15,a=r||5,s=n===1,o=n===2,l=Xx[n-3],f=l?l.edge:i?"#e8bd86":s?"#cba587":"#e8dcc2",u=l?l.surface:o?"#cf915b":s?"#f4dab1":"#84899a";d(t,0,.004,0,1,.042,1,f),i&&d(t,0,-.057,0,.98,.144,.98,"#99775d");let h=l?l.width:o?.59:.724;d(t,0,.028,0,h,.012,h,u),!l&&!s&&!o&&(a===5||a===10)&&d(t,0,.036,0,a===10?.269:.028,.01,a===10?.028:.269,"#fff6cf");let p=[7,11,13,14,15].includes(r);for(let m=0;m<4;m++){let _=C(t,0,0,0,Id*m);if(a&1<<m){if(d(_,0,.028,.25+h/4,h,.012,.5001-h/2,u),l)l.end(_,p);else if(p&&!s&&!o)for(let g=-2;g<=2;g++)d(_,g*.127,.036,.37,.071,.01,.18,"#fff9df");else!s&&!o&&d(_,0,.036,.44,.028,.009,.12,"#fff6d2");if(!l&&!s&&!o)for(let g of[-1,1])d(_,g*.324,.036,.415,.014,.007,.17,"#fff8e9")}else if(l?l.side(_):o||(d(_,0,.038,.385,.764,.03,.043,s?"#d8966e":"#fff1dc"),d(_,0,.035,.455,.764,.022,.09,f),s||d(_,0,.035,.324,.665,.007,.014,"#fff8e9")),i){for(let g of[-.433,0,.433])d(_,g,.019,.428,.093,.51,.094,"#8d5535"),d(_,g,.277,.428,.12,.056,.12,"#ffcf85");for(let g of[.108,.216])d(_,0,g,.428,1,.048,.056,"#f4a956")}}if(l&&l.center(t,a),s)for(let m=-2;m<=2;m++)d(t,0,.035,m*.155,.704,.005,.011,"#d5b896");if(o)for(let m=-2;m<=2;m++)d(t,a===10?m*.15:0,.036,a===10?0:m*.15,.57,.006,.012,"#995030",a===10?Id:0)}var ef=(t,e,n,i,r,a,s=0)=>d(t,e,.037,n,i,.005,r,a,s);function zx(t,e,n,i){d(t,0,.035,.425,.999,.022,.15,i);for(let r=-2;r<=2;r++)d(t,r*.2,.047,.43,.193,.014,.135,n);d(t,0,.034,e/2+.012,e+.04,.035,.03,n)}function lc(t,e,n,i,r,a){let s=d(t,e,.056,n,i,.006,r,a);s.userData.inlay=!0}function Ld(t,e,n,i,r){return d(t,e,.042,n,i,.009,i,r,Math.PI/4)}var Xx=[{id:"avenue",name:"\u91D1\u7EBF\u5927\u9053",drive:!0,width:.8,edge:"#c2c4c6",surface:"#435368",end(t,e){if(e)for(let n=-3;n<=3;n++)ef(t,n*.104,.382,.061,.153,"#fff9e6");else for(let n of oc)ef(t,n*.035,.444,.026,.113,"#ffc436");for(let n of oc)ef(t,n*.361,.448,.018,.104,"#fffdf6")},side(t){d(t,0,.035,.447,1,.024,.094,"#d6e1db"),ef(t,0,.364,.719,.019,"#fffdf6");for(let e of[-.41,0,.41])lc(t,e,.45,.059,.038,"#ffe8a6")},center(t,e){if(e===5||e===10){let n=C(t,0,0,0,e===10?Id:0);for(let i of oc)ef(n,i*.035,0,.026,.785,"#ffc436")}}},{id:"brickwalk",name:"\u8D64\u9676\u7816\u9053",width:.736,edge:"#e3b580",surface:"#9c5645",end(t){for(let e=-2;e<=2;e++)d(t,e*.145,.038,.432,.135,.009,.13,e%2?"#df7049":"#ef9267")},side(t){zx(t,.738,"#ffda9f","#ab6d49")},center(t,e){let n=C(t,0,0,0,e===10?Id:0);for(let i=-3;i<=3;i++){let r=i%2===0?3:4;for(let a=0;a<r;a++){let s=Math.max(-.364,(a-r*.5)*.244),o=Math.min(.364,(a+1-r*.5)*.244);d(n,(s+o)/2,.038,i*.104,o-s-.01,.009,.095,["#eb8156","#e16d48","#d5593d","#f19363"][(a*3+i+6)%4])}}}},{id:"mosaic",name:"\u9752\u77F3\u82B1\u8857",width:.744,edge:"#7499a2",surface:"#5a7982",end(t){for(let e=-1;e<=1;e++)d(t,e*.245,.037,.436,.231,.008,.11,"#c1d7cd")},side(t){zx(t,.742,"#a9c2bb","#56797d");for(let e=-2;e<=2;e++)Ld(t,e*.2,.427,.061,"#487381").position.y=.057},center(t){for(let e of[-1,0,1])for(let n of[-1,0,1])d(t,n*.245,.037,e*.245,.234,.009,.234,(n+e)%2?"#c6ded5":"#95b5b4");Ld(t,0,0,.388,"#f9edca");for(let e of oc)for(let n of oc)Ld(t,e*.085,n*.085,.099,"#277d88").position.y=.049;Ld(t,0,0,.085,"#e5aa48").position.y=.051}},{id:"starlane",name:"\u661F\u5149\u6B65\u9053",width:.716,edge:"#39537b",surface:"#566692",end(t){ef(t,0,.457,.698,.073,"#687f9f");for(let e of oc)lc(t,e*.308,.43,.027,.133,"#9bfff1")},side(t){d(t,0,.038,.424,.991,.024,.13,"#394770"),lc(t,0,.336,.66,.029,"#9bfff1");for(let e=-1;e<=1;e++)lc(t,e*.304,.431,.071,.034,"#ffde8f")},center(t){for(let n=-2;n<=2;n++)ef(t,0,n*.131,.608,.011,"#40517d");k(t,0,.043,0,.193,.193,.008,"#304574",12);for(let n=0;n<4;n++){let i=C(t,0,0,0,n*Id);lc(i,0,.103,.044,.15,"#ffe79a"),lc(i,0,.231,.026,.029,"#aefcff")}let e=Ld(t,0,0,.112,"#fff8cc");e.userData.inlay=!0,e.position.y=.055}}],Gx=[{id:"street",name:"\u67CF\u6CB9\u516C\u8DEF",drive:!0},{id:"lane",name:"\u77F3\u677F\u8857"},{id:"deck",name:"\u6728\u6808\u9053"},...Xx].map(({id:t,name:e,drive:n},i)=>({id:t,name:e,w:1,d:1,drive:!!n,fresh:i>2,build:(r,a=5)=>R9(r,a,i)}));var dm=[],qn=(t,e,n,i,r,a=Di)=>Zo(dm,t,e,n,i,a,r);qn("spruce","\u96EA\u5CAD\u4E09\u89D2\u5C4B",2,2,t=>{d(t,0,.056,.016,1.68,.11,1.51,kt),Sa(t,0,.11,-.115,1.55,1.17,1.59,Xt,wi),un(t,0,.124,.48,1.41,1.48,.033,Jn);for(let e of E)G(t,e*.71,.117,.51,0,1.637,.51,.052,L),d(t,e*.29,.539,.515,.04,.837,.04,L),Ae(t,e*.79,0,.56,.53,1);d(t,0,.813,.532,.823,.042,.045,L),Qe(t,0,.113,.512,.376,.583,0,Y),nh(t,-.24,1.054,-.401);for(let e of E)oe(4,.213,n=>G(t,e*.759,.141,n-.098,e*.061,1.611,n-.098,.024,ce));or(t,0,.93);for(let e of E)aa(t,.51*e,.11,.645,.092,nt)});qn("lichen","\u82D4\u539F\u70DF\u56F1\u5C4B",3,2,t=>{be(t,-.32,-.18,1.61,1.15,1,kt,yt,"gable","timber"),be(t,.825,-.05,.78,1.01,1,ct,Xt,"gable","shutter"),oe(6,.18,(n,i)=>{wt(t,-.3+n,1.12-Math.abs(n)*.67,-.26,.136),Qt(t,-.3+n,1.24-Math.abs(n)*.67,-.25,nt,.044)}),nh(t,-.64,.945,-.47);let e=at(C(t,-.64,1.64,-.47),"float",1.75,.074);for(let n=0;n<3;n++)xe(e,n*.103,n*.115,0,.065+n*.019,["#f9d9b3",L,li][n]);On(t,3,2,2),or(t,-.32,.918,.412,5),Ae(t,1.25,0,-.46,.7,1)});qn("fjords","\u5CE1\u6E7E\u5F69\u5C4B",3,2,t=>{oe(3,.893,(e,n)=>{let i=[Y,nt,ce][n],r=n===1?-.242:-.115;be(t,e,r,.815,1.11,n===1?3:2,i,ne,"gable","plain"),or(t,e,.93,.337,5),n!==1&&ql(t,e,.607,r+.555,.725,L,!0)}),On(t,3,2,1)});qn("log","\u677E\u6797\u77AD\u671B\u5C45",2,3,t=>{for(let e of E)for(let n of E)d(t,e*.43,.522,n*.435-.15,.107,1.042,.105,kt),G(t,e*.42,.041,n*.43-.15,-e*.42,.947,n*.43-.15,.05,se);d(t,0,1,-.09,1.58,.112,1.42,wi),be(t,0,-.234,1.223,1.058,1,ct,Y,"hip","glass",1.061),pn(t,0,1.064,.591,1.47,se);for(let e of E)pn(t,e*.757,1.064,-.103,1.347,se,Me);for(let e=0;e<9;e++)d(t,0,.059*(e+1),1.29-.093*e,.49,.118*(e+1),.101,kt);Ae(t,-.52,0,-.99,1.39,1),Ae(t,.61,0,1,1.07,1),Ei(t,0,2.07,-.21)});qn("stilts","\u6F6E\u6C50\u9AD8\u811A\u5C4B",3,2,t=>{d(t,0,.02,0,2.85,.041,1.84,"#32bdc5");for(let e of[-1,0,1])for(let n of[-.67,.447])O(t,e,0,n,.074,.447,se);d(t,0,.449,-.125,2.45,.103,1.516,Va),be(t,-.371,-.2,1.382,.921,1,Ai,hn,"hip","shutter",.506),pn(t,-.772,.502,.587,.802,L),pn(t,.79,.502,.587,.73,L),Bs(t,.768,.513,-.16,.396,Y),re(t,.75,.623,.62,.133,.038,et,18),Fn(t,0,.025,.937,.719,4,kt);for(let e of E)O(t,.39*e,.019,.856,.057,.485,se)});qn("hutong","\u69D0\u9999\u56DB\u5408\u9662",3,3,t=>{be(t,0,-.841,2.41,.808,1,L,_t,"east","timber");for(let e of E){let n=C(t,e*.981,0,.31,-e*Me);be(n,0,0,1.42,.626,1,L,_t,"east","timber"),d(t,e*.893,.205,1.163,.957,.408,.145,L),d(t,e*.893,.436,1.163,.99,.053,.202,_t),H(t,e*.345,.409,1.235,.083,.12,.083,Y)}Qe(t,0,0,1.144,.54,.6,0,Y,se),vr(t,0,.614,1.165,.589,.225,.25,_t,"east"),Ae(t,-.314,0,.236,.905,3),or(t,0,1.393,.583,2)},sr);qn("lanterns","\u706F\u7B3C\u753A\u5C4B",2,2,t=>{be(t,0,-.175,1.493,1.216,2,ct,Xt,"east","timber"),vr(t,0,.636,.403,1.51,.302,.208,Xt,"hip"),oe(10,.14,e=>d(t,e,.907,.49,.021,.427,.025,se));for(let e of E)H(t,e*.578,.444,.633,.081,.125,.082,Y),d(t,e*.578,.337,.633,.069,.061,.071,$),aa(t,e*.74,0,.74);or(t,0,.93,.457)},Va);qn("crane","\u767D\u9E64\u6C34\u69AD",3,3,t=>{d(t,0,.019,0,2.826,.042,2.85,"#48bcac"),d(t,-.277,.108,-.377,1.983,.168,1.853,fi),en(t,-.289,.192,-.426,.68,.842,L,se),vr(t,-.289,1.049,-.426,1.279,1.287,.517,_t,"east"),vr(t,-.289,1.541,-.426,.834,.65,.434,Xt,"east");for(let e of E)pn(t,-.292+.44*e,.203,.48,.518,Y);oe(9,.127,(e,n)=>d(t,-.285,.145-.059*Ut(wn*n/4),.785+e,.538,.1,.13,kt));for(let e=0;e<5;e++)O(t,.617+.231*Tt(e*1.82),.043,.55+.163*e,.127,.02,Xt,10);Ae(t,1.02,.078,-.814,.896,3),wt(t,.984,.037,-.77,.371)},fi);qn("bamboo","\u7AF9\u5F71\u957F\u5ECA",3,2,t=>{be(t,-.337,-.18,1.68,1.118,1,L,se,"hip","timber"),be(t,.835,-.213,.742,1.099,2,Ai,_t,"east","arch"),d(t,-.325,.064,.561,1.86,.112,.559,wi),oe(6,.311,e=>d(t,e-.349,.41,.703,.039,.622,.039,se)),d(t,-.337,.722,.624,1.958,.065,.555,_t,0,.17),oe(5,.078,(e,n)=>{let i=.643+.138*(n%3);O(t,1.05+e,0,.617,i*.032,i,Xt,7),H(t,1.08+e,i,.617,.058,.156,.071,yt)})});qn("sloped","\u5C71\u8336\u5761\u5C4B",3,3,t=>{for(let e=0;e<3;e++){let n=(e-1)*.811,i=.478-e*.489;d(t,n,.159*e,i,.882,.316*e+.01,1.234,_t),be(t,n,i,.795,1.267,1,L,[et,Y,se][e],"gable","shutter",e*.32),aa(t,n+.232,e*.321,i+.761)}Fn(t,.76,0,1.347,.771,13),Ae(t,-.848,0,-.77,1.13,3),On(t,3,3,2)});qn("aegean","\u7231\u7434\u84DD\u9876\u5C4B",3,2,t=>{be(t,.43,-.227,1.401,1.08,1,li,ke,"flat","arch"),be(t,-.647,-.151,.97,1.227,2,li,ke,"flat","shutter"),qt(t,-.647,1.304,-.134,.482,ke);for(let e=0;e<8;e++)d(t,-.084+e*.139,.043*(8-e),.51,.142,.086*(8-e),.336,L);aa(t,.921,.7,-.368),pn(t,.565,.699,.311,.948,ke),On(t,3,2,1)},fi);qn("cliff","\u84DD\u6E7E\u6CF3\u6C60\u5885",3,3,t=>{be(t,-.43,-.44,1.751,1.382,1,L,kt,"flat","glass"),be(t,-.727,-.61,1.037,.913,1,li,Xt,"flat","glass",.703),d(t,.562,.099,.071,1.17,.203,2.481,fi),d(t,.613,.205,.207,.884,.025,1.91,"#25b9d4"),oe(3,.22,(e,n)=>d(t,.632+e,.221,.11+n*.177,.168,.009,.026,li)),Bs(t,-.874,0,.862,.455,et);for(let e of E)d(t,-.833+.179*e,.137,.781,.177,.082,.526,L);Ae(t,1.24,0,-1.077,1,2)},Va);qn("riad","\u6A59\u82B1\u5EAD\u90B8",3,3,t=>{be(t,0,-.77,2.327,1.081,2,Ai,Y,"flat","arch");for(let e of E)en(t,e*.889,0,.216,.403,.948,ct,L,7),qt(t,e*.889,.95,.216,.449,ce),Ae(t,e*.999,0,1,.854,2);O(t,0,.003,.712,.41,.149,L,8),O(t,0,.145,.712,.343,.011,Bt,8),O(t,0,.145,.712,.066,.17,ct),xe(t,0,.361,.712,.087,Oe),Qn(t,0,.566,-.208,.776,ce)},fi);qn("trulli","\u77F3\u5E3D\u5C0F\u9662",3,2,t=>{oe(3,.823,(e,n)=>{let i=n===1?.533:.412,r=n===1?.936:.614,a=n===1?-.214:.023;en(t,e,0,a,i,r,L,ct,6);for(let s=0;s<5;s++)k(t,e,r+(s+.5)*.157,a,(i+.06)*(.8-.2*s),(i+.06)*(1-.2*s)+.019,.165,s%2?ne:_t,14);xe(t,e,r+.813,a,.078,L),n===1&&Qe(t,0,0,a+i+.063,.424,.62,0,Xt)}),or(t,0,.907,.405,4),On(t,3,2,2)});qn("hacienda","\u7EA2\u74E6\u62F1\u5ECA\u5B85",3,2,t=>{be(t,.31,-.31,1.748,.912,1,"#ffdc86",et,"hip","shutter"),be(t,-.921,-.113,.719,1.24,2,L,ar,"hip","arch"),oe(5,.426,e=>O(t,e+.31,0,.472,.036,.534,L,10)),vr(t,.31,.559,.352,1.853,.385,.177,ar),ql(t,-.921,.648,.517,.717,ne,!0),On(t,3,2,1)},sr);qn("deco","\u7FE1\u7FE0\u6469\u767B\u697C",2,2,t=>{for(let[e,n,i,r]of[[1.517,1.21,0,2],[1.21,1.014,1.21,2],[.86,.815,2.42,1]]){be(t,0,-.094,e,n,r,Nn,Xt,"flat","glass",i,i===0,.571);for(let a of E)d(t,a*(e/2-.111),i+.56*r/2,-.09+n/2,.078,.62*r,.108,L)}for(let e=-2;e<=2;e++)d(t,e*.129,3.097,-.155,.11,.63-.15*Math.abs(e),.454,e%2?Xt:$);Qn(t,0,.522,.511,.769,Xt),On(t,2,2,1)},ra);qn("helix","\u98CE\u65CB\u516C\u5BD3",3,3,t=>{for(let e=0;e<8;e++){let n=C(t,0,e*.459,-.031,.191*e);d(n,0,.218,0,1.49,.451,1.127,Jn),d(n,0,.438,0,1.779,.075,1.451,e%3===1?Nn:li);for(let i of E)oe(7,.232,r=>d(n,r,.225,.564*i,.024,.399,.021,ne)),oe(4,.308,r=>d(n,.746*i,.225,r,.021,.399,.025,L)),d(n,i*.716,.202,i*.495,.074,.41,.151,L)}Qe(t,0,0,.575,.444,.429,0,ce),O(t,0,3.69,0,.392,.292,Xt),O(t,0,3.94,0,.442,.068,li);for(let e of E)Ae(t,e*1.181,0,.871,1.061,2);On(t,3,3,1)},fi);qn("skywalk","\u4E91\u7AEF\u8FDE\u5ECA\u5B85",3,2,t=>{for(let e of E){be(t,e*.849,-.106,.811,1.2,e>0?5:4,e>0?Nr:Ai,_t,"flat","glass");for(let n=1;n<4;n++)ql(t,.849*e,.62*n,.481,.746,L,n%2);Ae(t,e*1.271,0,.546,.622,2)}d(t,0,1.814,-.076,1,.4,.52,Jn);for(let e of[1.598,2.031])d(t,0,e,-.076,1,.08,.63,L);oe(5,.166,e=>d(t,e,1.805,.196,.026,.414,.024,L))},sr);qn("terrace","\u6A44\u6984\u9636\u5EAD",3,3,t=>{for(let e=0;e<4;e++){let n=2.29-.339*e,i=-.041-e*.19,r=2.06-e*.386;be(t,-.061*e,i,n,r,1,e%2?L:ct,Xt,"flat","glass",e*.687,!e),e&&oe(6,.234,(a,s)=>wt(t,a-.077*e,.685*e+.014,i+r/2+.176,.116,s%2?yt:"#30a364")),e===3&&Bs(t,-.07,2.755,-.581,.343,$)}On(t,3,3,2)});qn("capsule","\u79EF\u6728\u80F6\u56CA\u697C",2,2,t=>{d(t,0,1.431,0,.831,2.862,.862,_t);for(let e=0;e<5;e++)for(let n=0;n<4;n++){let i=C(t,0,e*.55,0,n*Me),r=e%2?.141:-.141;d(i,r,.256,.541,.623,.503,.655,[L,Ai,nt,Nn][(n+e)%4]),Vr(i,r,.257,.88,.17,ne)}Qe(t,0,0,.89,.319,.469,0,Y),O(t,0,2.856,0,.394,.157,ne),xe(t,0,3.119,0,.15,Oe)},ra);qn("acorn","\u6A61\u679C\u7CBE\u7075\u5C4B",2,2,t=>{H(t,0,.561,-.134,.681,.617,.671,ct,1),O(t,0,0,-.134,.568,.57,ct,14),d(t,0,.295,.425,.376,.589,.191,ct),k(t,0,1.072,-.134,.537,.817,.428,kt,16),H(t,0,1.237,-.134,.603,.259,.608,wi),G(t,0,1.357,-.134,.116,1.681,-.134,.105,se),H(t,-.126,1.578,-.134,.224,.066,.112,yt).rotation.z=-.316,pe(14,.732,(e,n,i,r)=>xe(t,e,.936,n-.134,.091,r%2?wi:se));for(let e of E)Vr(t,.399*e,.641,.416,.115,se);Qe(t,0,.002,.507,.328,.54,0,ce),or(t,0,.919),On(t,2,2,2)});qn("treeloft","\u6995\u6811\u4E0A\u7684\u5BB6",3,3,t=>{k(t,0,.858,-.25,.199,.344,1.764,se,9);for(let e of E)G(t,0,.428,-.25,.676*e,1.249,-.092,.155,kt),H(t,.697*e,1.725,-.659,.649,.698,.638,Xt),H(t,.678*e,2.087,-.564,.554,.487,.594,yt),H(t,.527*e,2.336,-.447,.373,.326,.357,"#94c942");d(t,0,1.131,.09,1.98,.123,1.434,wi),be(t,0,-.044,1.268,1.108,1,ct,Y,"gable","timber",1.19);for(let e of E)pn(t,e*.609,1.189,.76,.681,L),G(t,e*.167,.04,1.24,e*.167,1.143,.784,.039,kt);for(let e=0;e<8;e++)d(t,0,.126+e*.14,1.2-e*.057,.363,.037,.056,ct);On(t,3,3,2)});qn("honey","\u8702\u5DE2\u522B\u9986",2,2,t=>{for(let n=0;n<7;n++){let i=.734-.033*(n-2.1)**2;k(t,0,.106+n*.194,-.067,i-.034,i,.201,n%2?$:nt,12)}for(let n of E)Vr(t,.385*n,.733,.508,.14,se),aa(t,.669*n,0,.615);Qe(t,0,0,.659,.359,.554,0,Y);let e=Be(C(t,0,1.298,-.01),"y",1.51);H(e,.742,0,0,.082,.076,.146,$),H(e,.742,0,.007,.084,.077,.049,se);for(let n of E)H(e,.742+n*.084,.066,0,.098,.028,.066,L)});qn("catloft","\u732B\u54AA\u9601\u697C",2,2,t=>{be(t,0,-.173,1.41,1.156,2,"#ffdaa7",kn,"gable","shutter");for(let e of E)k(t,.486*e,1.603,-.063,.01,.237,.578,kn,4),Vr(t,.368*e,1.047,.463,.117,ne);ql(t,0,.603,.419,1.243,L,!0),ih(t,0,.656,.526,1.14),or(t,0,.917,.431,4),On(t,2,2,1)});qn("shoe","\u5C0F\u77EE\u4EBA\u9774\u5C4B",3,2,t=>{H(t,.301,.395,.003,.972,.423,.651,Y,1),d(t,.186,.106,0,2.206,.194,1.241,se),en(t,-.531,.104,0,.608,1.261,et,ct,7),O(t,-.531,1.326,0,.708,.214,nt),Ta(t,-.531,1.493,0,.802,.803,Xt);for(let e=0;e<3;e++)d(t,.125,.776+e*.17,0,.151,.057,.823,L);Qe(t,-.529,0,.683,.419,.627,0,Xt),Vr(t,.738,.442,.578,.13,L),On(t,3,2,2)});qn("windchime","\u98CE\u94C3\u5C0F\u5C4B",2,2,t=>{d(t,0,.39,-.13,1.44,.78,1.16,Ai),Sa(t,0,.78,-.13,1.62,1.23,.68,ce,L),Vr(t,0,1.02,.49,.146,kt),nh(t,.46,.95,-.38),d(t,0,.046,.62,1.58,.092,.36,kt),Qe(t,0,.092,.45,.31,.54,0,se);for(let e of E){At(t,e*.47,.42,.45,.32,.36),At(t,e*.72,.42,-.16,.45,.36,e*Me),aa(t,e*.77,0,.82,.115,Mt),d(t,e*.65,.72,.57,.03,.03,.28,se);let n=at(C(t,e*.65,.72,.7),"sway",2.6,.24,e);k(n,0,-.07,0,.035,.078,.115,$,10),xe(n,0,-.14,0,.027,et),d(n,0,-.225,0,.046,.15,.014,ce)}});var um=[],Zn=(t,e,n,i,r,a=fi)=>Zo(um,t,e,n,i,a,r);function Da(t,e,n,i,r,a,s,o=0,l="flat",f=!0){let u=n+r/2,h=.784;d(t,e,h/2,n,i,h,r,a),d(t,e,.088,n,i+.059,.176,r+.048,s);for(let p of E){let m=e+p*i*.309;At(t,m,.415,u,i*.293,.43,0,L,Jn,!1),d(t,m,.187,u+.064,i*.309,.055,.154,s),oe(3,i*.071,(_,g)=>d(t,m+_,.263,u+.064,i*.053,.087+g*.03,.062,[$,Y,Nn][g])),oe(Math.max(1,Math.floor(r/.444)),.425,_=>er(t,e+p*i/2,.181,n+_,.293,.43,L,Jn,p*Me)),d(t,e+p*(i/2-.027),.387,u,.077,.773,.085,s)}return Qe(t,e,0,u,.373,.635,0,s),f&&Qn(t,e,.667,u,i*.976,s,.244,11),d(t,e,.717,n,i+.066,.097,r+.064,L),o?be(t,e,n,i,r,o,a,s,l,"arch",h,!1):(vr(t,e,h,n,i,r,.401,s,l),h)}function yh(t,e,n,i,r,a,s=$){d(t,e,n,i,r,.252,.081,s),d(t,e,n,i+.039,r-.049,.189,.036,a),oe(5,r*.144,(o,l)=>d(t,e+o,n,i+.061,r*.076,.082+.039*(l%2),.015,L));for(let o of E)xe(t,e+o*(r*.5-.054),n,i+.059,.025,nt)}function Ud(t,e,n,i=Y){O(t,e,0,n,.039,.197,ne),O(t,e,.17,n,.097,.061,i)}function Yx(t,e,n,i,r){d(t,e,.207,n,i,.375,.538,kt),d(t,e,.41,n,i+.067,.059,.617,ct);for(let a of E)d(t,e+a*i*.451,.511,n,.047,1,.057,se);Sa(t,e,.91,n,i+.038,.611,.299,r,L),Qn(t,e,.878,n+.224,i,r,.222,7),oe(4,i*.227,(a,s)=>{d(t,e+a,.473,n+.134,i*.202,.066,.262,wi);for(let o of E)xe(t,e+a+.033*o,.543,n+.136+.043*o,.062,[Y,$,yt,Mt][s])})}function L9(t,e,n,i,r,a){let s=C(t,e,n,i);return s.scale.setScalar(r),k(s,0,.432,0,.979,.492,.858,a,20),O(s,0,.813,0,1,.112,L),O(s,0,.925,0,.862,.023,wi),s}Zn("ramen","\u62DB\u798F\u62C9\u9762\u9986",2,2,t=>{Da(t,0,-.194,1.491,1.118,ct,se,0,"east",!1),oe(5,.235,(n,i)=>d(t,n,.577,.47,.227,.229,.036,i===2?L:Y));for(let n of E)H(t,.68*n,.445,.544,.084,.134,.081,Y),Ud(t,.639*n,.8),G(t,.137*n,1.452,-.1,.302*n,1.997,-.191,.031,se);let e=L9(t,0,1.236,-.14,.407,Y);oe(4,.314,(n,i)=>xe(e,n,.97,.348,.152,[yt,nt,Ai,L][i]))},Va);Zn("boba","\u73CD\u73E0\u5976\u8336\u94FA",2,2,t=>{en(t,0,0,-.056,.693,.73,Ai,L,9),k(t,0,1.118,-.056,.759,.667,.81,"#e69a5b",24),O(t,0,1.484,-.056,.802,.122,L),qt(t,0,1.556,-.056,.664,Mt,.462),G(t,.038,1.792,-.086,.29,2.244,-.199,.123,Y),pe(15,.687,(e,n,i,r)=>xe(t,e,.892+.165*(r%2),n-.056,.096,se)),Qe(t,0,0,.679,.401,.577,0,ce),On(t,2,2,1)});Zn("sushi","\u9CA4\u9C7C\u5BFF\u53F8\u5C4B",3,2,t=>{Da(t,-.313,-.207,1.728,1.203,L,ne,1,"east",!1),oe(6,.239,n=>d(t,n-.309,.625,.492,.22,.204,.05,hn)),Yx(t,.876,-.122,.733,et);for(let n of E)H(t,-.313+n*.778,.532,.514,.078,.14,.078,et);let e=at(C(t,-.322,1.438,.638),"sway",1.7,.106);H(e,0,0,0,.366,.167,.081,et),k(e,-.37,0,0,.031,.154,.211,Y,4,0,-Me),xe(e,.206,.031,.072,.028,ne);for(let n of[-1,0,1])d(e,-.052+n*.115,0,.078,.031,.217,.019,L,0,0,-.31)},sr);Zn("tapas","\u756A\u8304\u5C0F\u9152\u9986",3,2,t=>{Da(t,.344,-.254,1.591,1.17,Ai,Y,1,"mansard"),ql(t,.349,.804,.336,1.409,Xt,!0),Bs(t,-.828,0,-.054,.55,et),O(t,-.828,.249,-.054,.292,.06,L);for(let e of E)Ud(t,-.824+e*.318,.158,ce),aa(t,1.247*e,0,.735);yh(t,.305,.756,.452,.711,se)},sr);Zn("diner","\u6D41\u661F\u9910\u8F66\u7AD9",3,2,t=>{let e=C(t,-.254,.174,-.107);d(e,0,.446,0,1.954,.847,1.012,et),d(e,0,.68,0,1.99,.344,1.051,L),d(e,0,.887,0,2.061,.12,1.105,ce),d(e,0,.924,0,1.953,.109,.979,li),At(e,-.27,.565,.543,1.177,.389,0,ne),d(e,-.279,.34,.644,1.216,.057,.25,L),Qe(e,.647,.027,.541,.361,.734,0,Y),Qn(e,-.254,.82,.535,1.33,ce);for(let n of E){At(e,n*1.004,.688,0,.754,.242,n*Me);for(let i of E)Le(e,n*.677,0,i*.489,.152,ne,.141),Le(e,n*.677,0,i*.568,.075,L)}O(t,1.037,0,-.259,.043,1.34,ce),Dn(t,1.037,1.412,-.259,.356,$);for(let n of E)Ud(t,.907+n*.216,.428,ce);O(t,.91,0,.453,.031,.296,ne),O(t,.91,.284,.453,.156,.061,et),Ei(t,-.968,1.108,-.219)});Zn("glaze","\u7CD6\u73AF\u751C\u751C\u5708",2,2,t=>{Da(t,0,-.201,1.426,1.14,Nn,Mt);let e=Be(C(t,0,1.405,-.15),"y",.673);re(e,0,0,0,.387,.184,wi,28);for(let n of E)re(e,0,0,.062*n,.39,.157,Mt,28),pe(15,.408,(i,r,a,s)=>d(e,i,r,n*.219,.079,.027,.02,[nt,L,Oe][s%3],0,0,a*1.41));On(t,2,2,1)});Zn("macaron","\u9A6C\u5361\u9F99\u6C99\u9F99",2,2,t=>{en(t,0,0,-.113,.733,.747,Mt,L,9);for(let e=0;e<3;e++){let n=.741+e*.306,i=.76-.119*e;for(let r of[0,.19])O(t,0,n+r,-.113,i,.121,[Nn,nt,Mt][e]);O(t,0,n+.115,-.113,i*.951,.085,L)}for(let e of E)xe(t,.085*e,1.767,-.113,.12,Y);Qn(t,0,.625,.639,.715,Y,.215,7),Qe(t,0,0,.643,.337,.522,0,Y),On(t,2,2,1)});Zn("cacao","\u53EF\u53EF\u5236\u7CD6\u5382",3,2,t=>{be(t,-.277,-.215,1.942,1.121,1,ar,se,"mansard","arch"),d(t,-.289,.973,-.292,1.59,.092,.704,se);for(let e of E)oe(5,.288,n=>Ie(t,n-.293,1.013,-.277+e*.162,.26,.101,.283,kt,.198,.201));en(t,.962,0,-.151,.343,1.286,ct,se,6),qt(t,.962,1.297,-.151,.382,wi);for(let e=0;e<2;e++)O(t,-1.029+e*.286,.651,-.495,.102,.807+e*.339,kt),O(t,-1.029+e*.286,1.421+e*.339,-.495,.136,.093,ct);yh(t,-.231,.683,.435,.911,se),On(t,3,2,1)},sr);Zn("crepe","\u8702\u7CD6\u53EF\u4E3D\u997C",2,2,t=>{Da(t,0,-.191,1.347,1.147,nt,et,0,"gable");let e=C(t,0,1.318,.373,0,0,-.28);k(e,0,0,0,.266,.022,.724,wi,10),k(e,0,.165,0,.232,.142,.249,nt,10),oe(4,.103,(n,i)=>xe(e,n,.35,0,.108,i%2?Y:L)),aa(t,.743,0,.664),Ud(t,-.659,.741)});Zn("melon","\u897F\u74DC\u51B0\u996E\u4EAD",2,2,t=>{en(t,0,0,0,.582,.628,Nn,Xt,8),qt(t,0,.618,0,.755,yt,.828),pe(10,.471,(n,i,r)=>G(t,n*.33,1.301,i*.33,n*1.528,.81,i*1.528,.038,Xt));let e=C(t,0,.964,.673,0,0,wn);Le(e,0,0,0,.346,Xt),Le(e,0,0,.027,.317,L),Le(e,0,0,.051,.287,Y),pe(8,.193,(n,i)=>xe(e,n,i,.079,.016,ne)),Qe(t,0,0,.638,.319,.554,0,ce);for(let n of E)Ud(t,n*.569,.711,ce)},Va);Zn("cuckoo","\u5E03\u8C37\u949F\u8868\u5E97",2,2,t=>{Da(t,0,-.203,1.346,1.076,ct,se,1,"gable"),Le(t,0,1.206,.401,.281,L,.1),re(t,0,1.206,.46,.275,.031,$),pe(12,.215,(n,i)=>xe(t,n,1.206+i,.464,.017,se));for(let n of[0,1]){let i=Be(C(t,0,1.207,.486+n*.018),"z",n?-.77:-.064);d(i,0,.07-n*-.026,0,.024,.139+n*.056,.019,ne)}let e=at(C(t,0,1.011,.636),"sway",3.5,.389);d(e,0,-.218,0,.025,.436,.025,$),Le(e,0,-.441,0,.083,$),On(t,2,2,1)});Zn("pottery","\u9676\u571F\u7A91\u574A",3,2,t=>{be(t,-.601,-.187,1.326,1.153,1,ct,ce,"gable","timber"),k(t,.629,.459,-.201,.319,.604,.917,ar,14);for(let e=0;e<5;e++)O(t,.629,.136+e*.152,-.201,.585-e*.046,.034,kt,14);O(t,.629,.896,-.201,.169,.403,ar),O(t,.629,1.288,-.201,.214,.064,se),er(t,.629,.055,.346,.432,.479,ct,ne),d(t,-.301,.24,.64,1.346,.065,.301,kt);for(let e of E)d(t,-.301+e*.574,.134,.641,.06,.268,.194,se);oe(5,.243,(e,n)=>{let i=[Y,ce,ct,ke,L][n];H(t,e-.304,.369,.64,.091,.101,.091,i),O(t,e-.304,.432,.64,.058,.063+n*.012,i)})},sr);Zn("perfume","\u9E22\u5C3E\u9999\u6C34\u5C4B",2,2,t=>{Da(t,0,-.174,1.396,1.117,Nr,kn,0,"flat");let e=C(t,0,.875,-.119);H(e,0,.337,0,.493,.426,.343,Mt,1),d(e,0,.348,.327,.393,.276,.042,L),Dn(e,0,.355,.371,.114,$),O(e,0,.716,0,.115,.177,$),k(e,0,.952,0,.147,.223,.157,Bt,8),k(e,0,1.081,0,.081,.146,.104,Oe,8);for(let n of E)Ae(t,n*.694,0,.64,.811,2)});Zn("camera","\u94F6\u76D0\u7167\u76F8\u9986",3,2,t=>{Da(t,0,-.196,2.354,1.173,L,ne,0,"flat",!1),d(t,0,1.135,-.195,1.778,.597,.831,ne),d(t,0,1.442,-.195,1.797,.079,.846,_t),Ie(t,0,1.484,-.191,.62,.17,.614,ne,.417,.534);for(let e=0;e<4;e++)Le(t,0,1.192,.307+e*.119,.392-e*.044,[_t,ne,$,hn][e],.128);Le(t,0,1.192,.739,.178,ne),xe(t,.071,1.253,.774,.045,Oe),d(t,.608,1.266,.246,.284,.162,.032,"#fff193"),O(t,-.644,1.481,-.192,.107,.067,Y),On(t,3,2,1)},ra);Zn("looms","\u5F69\u7EBF\u7EC7\u574A",2,2,t=>{Da(t,0,-.179,1.467,1.146,Ai,ce,0,"flat"),oe(3,.439,(e,n)=>{let i=n===1?.781:.526;for(let r of[.879,.879+i])O(t,e,r,-.116,.217,.066,kt);for(let r=0;r<7;r++)O(t,e,.928+r*i/7,-.116,.176+r%2*.014,i/7,[Mt,nt,Bt][n])}),or(t,0,.921,.523),On(t,2,2,1)});Zn("musicbox","\u516B\u97F3\u76D2\u7434\u884C",3,2,t=>{be(t,0,-.191,2.322,1.166,2,L,ne,"flat","glass"),oe(15,.149,(n,i)=>{d(t,n,.671,.567,.144,.076,.348,L),i%7!==2&&i%7!==6&&i<14&&d(t,n+.073,.733,.522,.079,.064,.25,ne)});let e=Be(C(t,0,1.309,-.166),"y",.887);O(e,0,0,0,.541,.104,Y);for(let n of E)d(e,n*.197,.454,0,.045,.679,.047,ne),H(e,n*.197-.083,.187,0,.125,.077,.066,ne);d(e,0,.782,0,.438,.122,.061,ne,0,0,.12);for(let n of E)hr(t,1.268*n,0,.753,.743)});Zn("barber","\u7EC5\u58EB\u7406\u53D1\u5385",2,2,t=>{Da(t,0,-.187,1.429,1.168,Nn,hn,1,"mansard",!1);for(let e of E){let n=.579*e,i=Be(C(t,n,.283,.567),"y",e*2.1);O(i,0,0,0,.077,.537,L,16);for(let r=0;r<21;r++){let a=r*.49;d(i,.075*Tt(a),r*.025,.075*Ut(a),.076,.036,.014,r<10?et:ke,a)}for(let r of[.257,.823])O(t,n,r,.567,.099,.062,$)}yh(t,0,.771,.479,.765,Y)});Zn("pet","\u5C0F\u722A\u5BA0\u7269\u5C4B",2,2,t=>{Da(t,0,-.204,1.445,1.148,nt,et);let e=C(t,0,.902,-.126);e.scale.setScalar(2.7),ih(e,0,0,0);for(let n of E)aa(t,.723*n,0,.721)},Di);Zn("kite","\u98CE\u7B5D\u6742\u8D27\u94FA",2,2,t=>{Da(t,0,-.19,1.422,1.101,Ai,ce,0,"east"),G(t,0,.636,-.3,.28,1.937,-.224,.026,kt);let e=at(C(t,.28,1.901,-.224),"sway",1.74,.27);d(e,0,0,0,.546,.546,.056,$,0,0,wn/4);for(let n of E)d(e,n*.159,0,.035,.164,.164,.022,Y,0,0,wn/4),d(e,0,n*.159,.035,.164,.164,.022,hn,0,0,wn/4);for(let n=0;n<5;n++)d(e,.066*Tt(n),-.431-.094*n,0,.079,.152,.047,n%2?Mt:Bt,0,0,.509*Ut(n));On(t,2,2,2)},Di);Zn("lanes","\u9713\u8679\u4FDD\u9F84\u9986",3,2,t=>{Da(t,0,-.231,2.395,1.059,Nr,kn,0,"flat",!1),oe(4,.302,(e,n)=>{let i=C(t,e-.25,.889,-.276);i.rotation.z=(n-1.5)*.158,H(i,0,.24,0,.146,.273,.146,L),O(i,0,.403,0,.072,.174,Y),xe(i,0,.629,0,.105,L)}),xe(t,.68,1.192,.023,.36,hn);for(let e of[-1,0,1])xe(t,.69+e*.086,1.316+(e===0?.074:0),.346,.039,ne);oe(9,.247,(e,n)=>xe(t,e,.823,.456,.051,n%2?Oe:"#fff193"))},ra);Zn("spice","\u9999\u6599\u62F1\u5ECA\u5E02\u96C6",4,2,t=>{oe(3,1.163,(e,n)=>{Yx(t,e,.186,1.069,[Y,hn,$][n]),en(t,e,0,-.524,.376,.913,Ai,ct,6),qt(t,e,.923,-.524,.417,[ce,et,ce][n])});for(let e of E)hr(t,e*1.771,0,.726,1)},sr);Zn("boatshop","\u767D\u5E06\u8239\u575E",3,3,t=>{be(t,-.672,-.492,1.219,1.651,1,Y,hn,"gable","timber",0,!0,.889),d(t,.601,.026,0,1.274,.057,2.784,Bt);let e=at(C(t,.615,.165,.036),"float",1.948,.046);Ie(e,0,0,0,.534,.234,1.284,L,.719,1.74),d(e,0,.242,0,.675,.039,1.568,wi),O(e,0,.225,-.021,.025,1.555,se);let n=C(e,0,.296,.147,-.8);Ie(n,.148,0,0,.596,1.381,.045,li,.018,.044),Ie(n,-.212,.021,0,.227,.854,.05,nt,.019,.047),Ei(e,0,1.591,-.021,et);for(let i of E)for(let r of[-1,0,1])O(t,.61+i*.574,0,r*1.091,.068,.432,se);re(t,-.668,.514,.838,.215,.06,Y),d(t,-.668,.232,.646,.547,.457,.373,L),hr(t,-1.176,0,1.102);for(let i=0;i<5;i++)d(t,-.632,.012,1.041+.094*i,1.374,.016,.017,kt)},Va);Zn("bloom","\u8774\u8776\u5170\u82B1\u623F",3,3,t=>{for(let n of E){let i=C(t,n*.57,0,-.283);be(i,0,0,1.1,1.86,1,Nn,ce,"open","glass"),Sa(i,0,.609,0,1.09,1.86,.534,Bt,L),oe(4,.425,r=>{for(let a of E)G(i,a*.59,.622,r,0,1.212,r,.038,L)}),oe(4,.249,r=>aa(t,n*.679+r,0,.983,.109,n===1?Mt:Nr))}let e=Be(C(t,0,1.412,0),"y",1.016);for(let n of E)for(let i of E)H(e,1.09+n*.081,i*.072,.044,.081,.091,.022,i===1?Mt:nt).rotation.z=-n*i*.544},Di);Zn("camp","\u8424\u706B\u9732\u8425\u5730",3,3,t=>{let e=(n,i,r,a)=>{k(t,n,.597,i,.05,r,1.213,a,12),k(t,n,.309,i,r*.592,r*1.02,.605,L,12),un(t,n,.009,i+r*.656,.527,.641,r*.71,se);for(let s of E)G(t,n+s*.281,.003,i+r*1.022,n,.687,i+r*.714,.04,kt);Ei(t,n,1.131,i,a)};e(-.456,-.529,.723,et),e(.769,.219,.543,ce),Ae(t,-1.123,0,.282,.971,1),Ae(t,.913,0,-.892,1.084,1),pe(9,.201,(n,i)=>xe(t,n-.472,.059,i+.763,.069,_t));for(let n=0;n<3;n++){let i=at(C(t,-.548+.079*n,.184,.765),"float",5,.034,n*1.8);k(i,0,0,0,.004,.074,.222+n%2*.158,n%2?nt:et,6)}hr(t,1.145,0,1.051,.638)},Di);Zn("bathhotel","\u6A31\u6C64\u65C5\u820D",4,3,t=>{be(t,0,-.612,3.141,1.064,2,L,Xt,"east","timber");for(let e of E)be(t,e*1.152,.415,.97,1.062,1,Ai,ne,"east","timber"),Ae(t,e*1.549,0,1.136,.604,3),H(t,.413*e,.441,.066,.084,.141,.084,Y);O(t,0,.001,.813,.52,.151,_t),O(t,0,.152,.813,.446,.009,"#38d8df");for(let e of E){let n=at(C(t,e*.155,.343,.831),"float",1.515,.09,e);H(n,0,0,0,.107,.058,.074,L),xe(n,.055,.14,0,.048,li)}yh(t,0,.732,.022,.791,se)},Va);Zn("lemonsoda","\u67E0\u6AAC\u6C7D\u6C34\u94FA",2,2,t=>{d(t,0,.42,-.12,1.5,.84,1.14,Nn),d(t,0,.84,-.12,1.68,.105,1.32,ce),Qe(t,-.46,0,.45,.32,.61,0,ce),At(t,.21,.46,.45,.77,.38),d(t,.21,.268,.55,.89,.06,.24,kt);for(let e of E)At(t,e*.75,.43,-.12,.65,.42,e*Me);Qn(t,0,.775,.46,1.56,nt,.32);for(let e=0;e<3;e++)k(t,.05+e*.16,.37,.61,.052,.038,.14,[et,nt,Bt][e],10);k(t,0,1.2,-.12,.31,.23,.62,Bt,24),O(t,0,1.48,-.12,.34,.075,L),d(t,.14,1.69,-.12,.063,.42,.063,et,0,0,-.35),Le(t,0,1.23,.17,.225,L),Le(t,0,1.23,.2,.196,nt);for(let e=0;e<3;e++)d(t,0,1.23,.226,.387,.014,.012,L,0,0,e*wn/3);for(let e of E)xe(at(C(t,e*.46,1.27,.04),"float",2,.14,e),0,0,0,.086,Oe);aa(t,.75,0,.78)});var hm=[],jn=(t,e,n,i,r,a=ra)=>Zo(hm,t,e,n,i,a,r);function vh(t,e,n,i,r=L){O(t,e,0,n,.108,.091,_t),O(t,e,.058,n,.061,i,r),O(t,e,i-.079,n,.097,.118,ct)}function pm(t,e,n){for(let i of E)hr(t,i*(e/2-.19),0,n/2-.18,.85)}function mm(t,e,n,i,r,a,s,o=L,l=.46){let f=C(t,e,n,i);for(let u=0;u<12;u++){let h=wn*u/12,p=wn*(u+1)/12;G(f,r*.5*Ut(h),l*Tt(h),0,r*.5*Ut(p),l*Tt(p),0,.046,s,a);for(let m of E)G(f,r*.5*Ut(h),l*Tt(h),m*a/2,r*.5*Ut(p),l*Tt(p),m*a/2,.062,o)}for(let u of E)k(f,0,0,u*(a/2-.029),r/2,r/2,.027,Jn,24,Me).scale.z=l}function Wx(t,e,n,i,r,a=L){k(t,e,i/2,n,.057,.118,i,L),d(t,e,i,n,.199,.181,.367,a);let s=Be(C(t,e,i,n+.22),"z",1.5);pe(3,0,(o,l,f)=>{let u=C(s,0,0,0,0,0,f);Ie(u,0,.043,0,.13,r-.041,.046,a,.042,.032),d(u,0,r-.074,0,.062,.115,.044,et)}),xe(s,0,0,.037,.103,Y)}function xm(t,e,n,i,r,a){for(let s of[0,Me])d(t,e,n,i,r,r*.31,.045,a,0,0,s)}jn("cable","\u677E\u5CF0\u7F06\u8F66\u7AD9",3,3,t=>{be(t,0,-.727,2.142,1.007,2,kt,Xt,"gable","timber");let e=C(t,.079,0,.943);for(let n of E)d(e,n*.608,.806,0,.107,1.589,.121,Y);d(e,0,1.601,0,1.734,.087,.134,Y);for(let n of E){G(t,n*.361,1.469,-.401,n*.361,1.646,1.238,.029,ne);let i=at(C(t,n*.361,1.568,.456+n*.237),"sway",1.812,.09,n);d(i,0,-.146,0,.038,.341,.046,ne),d(i,0,-.531,0,.5,.443,.509,n>0?et:nt),d(i,0,-.457,0,.514,.221,.521,Jn);for(let r of E)d(i,r*.165,-.457,.263,.03,.241,.034,L);d(i,0,-.318,0,.568,.057,.57,L)}for(let n of E)Ae(t,n*1.152,0,.09,.987,1)},Di);jn("airport","\u6D77\u5C9B\u822A\u7AD9\u697C",4,3,t=>{be(t,.398,-.587,2.547,1.123,1,L,ke,"flat","glass",0,!0,.848),mm(t,.39,.913,-.576,2.608,1.235,hn,L,.362),k(t,-1.353,1.046,-.55,.221,.339,2.087,ct,10);for(let n of[1.696,2.264])O(t,-1.353,n,-.55,.499,.102,L,10);k(t,-1.353,2.023,-.55,.476,.373,.452,Jn,10),O(t,-1.353,2.366,-.55,.272,.087,ke),Ei(t,-1.353,2.441,-.55);let e=C(t,.04,.263,.717,.169);H(e,0,0,0,1.064,.149,.138,L,1),d(e,0,-.019,0,.347,.049,1.021,ke),d(e,-.714,.057,0,.203,.041,.532,Y),H(e,.794,.068,0,.187,.057,.096,ne),d(e,-.789,.124,0,.231,.313,.06,et,0,0,.37);for(let n of E)k(e,.043,-.088,.341*n,.096,.09,.261,ne,12,0,Me),oe(7,.136,i=>xe(e,i,.058,.127*n,.032,_t)),Le(e,-.38,-.146,n*.129,.083,ne);pm(t,4,3)});jn("tram","\u6D77\u68E0\u7535\u8F66\u5E93",4,2,t=>{be(t,-.792,-.138,1.667,1.284,1,ar,_t,"open","arch",0,!0,.836),mm(t,-.792,.827,-.138,1.831,1.437,ce);for(let n of E)d(t,.886,.029,n*.215,.035,.058,2.072,ne,Me);let e=C(t,.744,.156,.025);d(e,0,.282,0,1.918,.471,.625,ce),d(e,0,.537,0,1.905,.377,.617,nt),d(e,0,.756,0,1.996,.082,.725,L);for(let n of E){oe(6,.296,i=>At(e,i,.531,n*.309,.259,.261,n>0?0:wn,se,Jn,!1)),At(e,n*.951,.556,0,.469,.261,n*Me,se),Le(e,.713*n,.014,.245,.127,ne,.203);for(let i of E)G(e,0,.79,0,i*.259,1.006,0,.027,ne)}d(e,0,1.012,0,.602,.036,.067,ne)});jn("metro","\u5730\u94C1\u82B1\u56ED\u7AD9",3,2,t=>{for(let e of E)oe(3,.517,n=>vh(t,.764*e,n,.824,Xt)),pn(t,.757*e,.037,0,1.549,Xt,Me,.333);mm(t,0,.83,-.076,1.746,1.464,Bt,L,.46),d(t,0,.027,-.07,1.345,.047,1.168,ne),oe(5,.128,(e,n)=>d(t,0,.096-.013*n,e+.454,1.143,.104,.111,_t)),Le(t,0,1.104,.705,.227,ke);for(let e of E)d(t,e*.074,1.104,.746,.054,.239,.049,L),G(t,e*.076,1.219,.746,0,1.084,.746,.043,L),Ae(t,e*1.152,0,-.453,1.012,2),hr(t,e*1.149,0,.672)},fi);jn("charge","\u7535\u80FD\u8865\u7ED9\u7AD9",3,2,t=>{be(t,-.827,-.058,.87,1.139,1,Nn,Xt,"flat","glass"),oe(3,.496,e=>{d(t,e+.526,.302,-.204,.248,.61,.235,L),d(t,e+.526,.419,-.069,.175,.177,.045,ce),re(t,e+.609,.271,.02,.138,.021,ne),d(t,e+.526,.027,.551,.406,.023,.531,"#68b399"),d(t,e+.526,.042,.597,.151,.009,.208,L)});for(let e of E)vh(t,.562+e*.677,-.447,.988);d(t,.493,.991,-.16,1.729,.11,1.329,ce,0,.134),oe(6,.26,e=>d(t,e+.494,1.058,-.16,.238,.032,1.151,_t,0,.134))});jn("animal","\u5C0F\u52A8\u7269\u6551\u52A9\u7AD9",3,2,t=>{be(t,-.326,-.204,1.582,1.132,1,Ai,et,"gable","shutter"),d(t,.847,.241,-.155,.626,.476,.763,L),Sa(t,.847,.481,-.155,.691,.811,.354,Y),er(t,.847,.031,.247,.324,.411,kt,ne);let e=at(C(t,.847,.121,.369),"peek",1.551,.086);H(e,0,0,0,.128,.111,.11,wi);for(let n of E)H(e,.113*n,0,0,.047,.126,.066,se),xe(e,n*.057,.027,.094,.016,ne);xe(e,0,-.008,.115,.026,ne);for(let n of E)pn(t,.889+n*.388,.028,.429,.798,L,Me);pn(t,.894,.029,.837,.78,L),Le(t,-.316,.753,.443,.209,L),xm(t,-.316,.75,.491,.302,Y),On(t,3,2,2)},Di);jn("dentist","\u8584\u8377\u7259\u79D1",2,2,t=>{be(t,0,-.174,1.429,1.153,2,li,ce,"flat","glass");let e=C(t,0,1.542,-.176);for(let n of E)H(e,n*.119,.167,0,.237,.203,.232,L),k(e,n*.163,-.066,0,.154,.045,.336,L,9,0,n*.216);xm(t,.494,1.013,.456,.279,L),Qn(t,0,.609,.429,.782,ce),On(t,2,2,1)},fi);jn("artschool","\u8C03\u8272\u76D8\u827A\u6821",3,3,t=>{for(let n of E)be(t,.754*n,-.472,.989,1.044,n>0?2:1,n>0?nt:Nn,n>0?et:ce,"gable","plain");be(t,0,.039,1.012,1.279,1,L,ke,"flat","glass");let e=C(t,-.034,1.037,.679,0,0,.469);H(e,0,0,0,.47,.323,.093,ct,1),pe(6,.298,(n,i,r,a)=>Le(e,n,i*.676,.087,.063,[Y,et,$,ce,ke,kn][a])),G(t,.288,.791,.427,.753,1.625,.427,.065,se),H(t,.776,1.69,.427,.069,.135,.066,Y);for(let n of E)Ae(t,.982*n,0,.852,.826,3);or(t,0,1.373,.72,6)},Di);jn("robots","\u661F\u706B\u5B9E\u9A8C\u5BA4",3,2,t=>{be(t,0,-.193,2.268,1.17,2,L,_t,"flat","glass");for(let n of E)d(t,n*.99,.642,.427,.16,1.31,.136,nt),d(t,n*.89,1.429,-.112,.452,.201,.615,ke);let e=at(C(t,0,1.371,-.169),"sweep",1.62,.839);d(e,0,.339,0,.757,.566,.596,Nn),d(e,0,.353,.292,.647,.325,.067,ne);for(let n of E)Le(e,n*.153,.364,.339,.079,Oe),d(e,n*.409,.329,0,.074,.334,.31,$);O(e,0,.619,0,.022,.167,_t),xe(e,0,.821,0,.063,Y),or(t,0,.929,.444,4)});jn("seaschool","\u822A\u6D77\u5B66\u9662",4,3,t=>{for(let n of E)be(t,1.119*n,-.087,1.125,1.646,2,ct,ke,"mansard","arch"),Ei(t,n*1.092,1.671,-.111),Ae(t,n*1.713,0,.791,.831,2);be(t,0,-.523,1.3,1.294,3,L,hn,"gable","arch");let e=Be(C(t,0,1.659,.256),"z",.26);re(e,0,0,0,.311,.045,kt),pe(8,.404,(n,i)=>G(e,0,0,0,n,i,0,.041,kt)),Le(e,0,0,.052,.082,$),Fn(t,0,.001,.543,.977,4);for(let n of E)vh(t,.407*n,.349,.894);vr(t,0,.876,.297,.932,.418,.219,ke),pm(t,4,3)},sr);jn("tennis","\u9752\u67E0\u7F51\u7403\u793E",4,3,t=>{be(t,0,-1.004,2.443,.624,1,L,ce,"hip","plain"),d(t,0,.014,.344,3.285,.044,1.798,hn);for(let e of E){for(let n of[.61,.846])d(t,0,.043,.344+e*n,3.088,.011,.026,li);for(let n of[.838,1.534])d(t,n*e,.042,.344,.024,.009,1.71,li);d(t,e*.771,.046,.344,1.363,.013,.023,li),hr(t,e*1.712,0,.847)}for(let e=0;e<5;e++)d(t,0,.071+e*.047,.344,.019,.016,1.841,e===4?L:ne);oe(15,.131,e=>d(t,0,.158,e+.344,.018,.232,.014,ne)),xe(t,.79,.074,.843,.048,nt)},Di);jn("rinks","\u6781\u5149\u51B0\u573A",3,3,t=>{d(t,0,.068,.191,2.656,.138,2.103,ke),d(t,0,.139,.191,2.519,.021,1.941,"#a1e6f5"),re(t,0,.154,.218,.382,.017,li,24,Me);for(let n of E)d(t,0,.157,.185+n*.477,2.514,.009,.031,et),pn(t,1.262*n,.156,.193,1.936,L,Me),Ae(t,1.081*n,.063,-.962,.743,1);be(t,0,-.892,1.426,.804,1,Nn,ke,"gable","plain");let e=Be(C(t,0,.199,.219),"y",.88);for(let n of E)H(e,.686*n,.097,0,.084,.121,.086,ne),H(e,.686*n,.083,.062,.064,.086,.04,L),xe(e,.686*n,.219,0,.076,ne),xe(e,.686*n,.211,.078,.031,$)},fi);jn("boulder","\u5F69\u5CA9\u6500\u767B\u9986",3,2,t=>{be(t,-.775,-.173,.899,1.146,1,nt,ce,"flat","glass");for(let e=0;e<4;e++){let n=.49+(e-1.5)*.386,i=[1.22,1.791,1.624,1.051][e],r=C(t,n,0,.154,0,-.242);d(r,0,i/2,-.164,.379,i,.355,[ne,_t,hn,ce][e]);for(let a=0;a<i/.163;a++)H(r,.112*Tt(6*e+a*2.37),.083+a*.156,.043,.059,.041,.048,[nt,et,L,Mt][(e+a)%4]);Ei(r,0,i,-.142)}d(t,.49,.048,.631,1.604,.096,.559,et)},Di);jn("dive","\u84DD\u9CB8\u8DF3\u6C34\u9986",3,3,t=>{be(t,0,-.943,2.321,.711,1,L,Bt,"flat","glass"),d(t,0,.072,.407,2.624,.149,1.819,li),d(t,0,.149,.406,2.394,.022,1.604,"#25b9d4");for(let e of E)d(t,.031,.163,.389+e*.341,2.289,.012,.026,L),d(t,-.878,.736,.374+e*.269,.09,1.436,.082,ke);for(let e=0;e<2;e++)d(t,-.655,.72+e*.636,.382,.712,.083,.658,_t),d(t,-.28,.791+e*.631,.375,.674,.042,.181,nt);for(let e=0;e<10;e++)d(t,-1.069,.256+.136*e,.398,.063,.045,.346,ne);Bs(t,.768,.165,-.491,.34,Y)},sr);jn("dojo","\u677E\u6D9B\u6B66\u9053\u9986",3,3,t=>{be(t,0,-.372,2.227,1.657,1,L,ne,"east","timber",.145,!0,.786),d(t,0,.077,-.311,2.512,.156,2.077,kt),Fn(t,0,.002,1.004,.828,3);for(let e of E)d(t,.873*e,.613,.607,.089,.907,.084,Y),Ae(t,1.11*e,0,.981,.782,1);vr(t,0,1.267,-.372,1.31,1.022,.343,_t,"east"),Le(t,0,.913,.609,.173,Y)},Di);jn("wind","\u5CAC\u89D2\u98CE\u7535\u573A",4,3,t=>{Wx(t,-.695,-.507,2.053,1.087),Wx(t,.98,.468,1.47,.717),be(t,-.713,.669,1.166,.721,1,L,Xt,"flat","glass",0,!0,.52);for(let e of E)for(let n=0;n<4;n++)d(t,e*1.59,.147,-.952+.379*n,.324,.043,.327,ke,0,.373);On(t,4,3,2)},Di);jn("tidal","\u6F6E\u6C50\u53D1\u7535\u6240",3,3,t=>{d(t,0,.023,0,2.853,.053,2.887,"#25b9d4"),be(t,0,-.722,2.51,1.046,1,Ai,hn,"hip","arch",.212,!0,.856),d(t,0,.126,-.725,2.635,.22,1.194,_t);for(let e of E){d(t,e*.998,.207,.516,.316,.402,1.704,L),pn(t,e*.998,.392,.548,1.516,et,Me);let n=Be(C(t,.414*e,.491,.564),"x",.841);for(let i of E)re(n,i*.291,0,0,.452,.041,se,20,0,Me);pe(10,.447,(i,r,a)=>{d(n,0,i,r,.608,.069,.168,wi,0,-a),G(n,0,0,0,0,i,r,.043,kt)})}k(t,0,.491,.564,.063,.063,2.242,_t,12,0,Me)},sr);jn("link","\u6DF1\u7A7A\u901A\u4FE1\u7AD9",3,3,t=>{be(t,0,-.25,2.212,1.615,1,L,_t,"flat","glass"),en(t,0,.704,-.191,.382,.479,ke,li,6);let e=at(C(t,0,1.422,-.193),"sweep",.44,1.473),n=C(e,0,0,0,0,.766);k(n,0,.164,0,.892,.156,.397,L,24),k(n,0,.368,0,.849,.816,.024,"#9bc6d4",24),re(n,0,.371,0,.866,.035,ke,28,Me),pe(4,.743,(i,r)=>G(n,i,.387,r,0,1.021,0,.023,_t)),xe(n,0,1.024,0,.102,Y);for(let i of E)Ae(t,i*1.078,0,.913,.892,2);or(t,0,1.362,.492,7)},Di);jn("desalt","\u6D77\u6C34\u6DE1\u5316\u5382",3,3,t=>{be(t,-.737,.106,.823,1.937,2,Nn,Xt,"flat","glass");for(let e of E){let n=e*.663;O(t,.559,0,n,.621,.344,L),O(t,.559,.344,n,.551,.014,Bt);let i=Be(C(t,.559,.383,n),"y",e*.724);d(i,0,0,0,1.117,.044,.083,li),O(i,0,0,0,.081,.088,ce),G(t,-.793,1.422,n,.056,1.422,n,.087,ke),d(t,.061,.896,n,.092,1.112,.091,ke)}pn(t,-.731,1.314,1.061,.797,ce),hr(t,1.215,0,1.228,.716)});jn("sorting","\u5C0F\u9547\u5206\u62E3\u4E2D\u5FC3",3,2,t=>{be(t,.588,-.312,1.428,1.04,1,ct,Y,"flat","glass",0,!0,.912),d(t,-.602,.478,-.286,1.241,.951,1.036,ar);for(let e=0;e<3;e++)Sa(t,-.989+e*.395,.944,-.286,.398,1.023,.243,_t);d(t,-.299,.216,.528,1.935,.195,.307,ne);for(let e=0;e<15;e++)k(t,-1.194+e*.129,.31,.529,.055,.055,.307,_t,9,Me);for(let e=0;e<4;e++){let n=-.931+.396*e;d(t,n,.481,.541,.267,.222,.224,e%2?wi:ct),d(t,n,.487,.541,.053,.229,.234,L)}vh(t,1.19,.647,.826,Y),Le(t,1.19,.913,.661,.116,$)},sr);jn("shadow","\u76AE\u5F71\u620F\u697C",3,2,t=>{be(t,0,-.26,2.327,.978,1,Y,ne,"east","timber",0,!0,.994),d(t,0,.582,.274,1.626,.655,.091,"#fff2c1"),d(t,0,.191,.332,2.388,.165,.649,se);for(let e of E){d(t,e*1.044,.621,.431,.087,.951,.089,Y),H(t,.949*e,.843,.527,.094,.151,.096,$);let n=at(C(t,.339*e,.342,.341),"sway",2,.185,e);Ie(n,0,0,0,.215,.298,.046,ne,.119,.042),Le(n,0,.376,0,.086,ne),G(n,0,.214,0,-e*.182,.352,0,.031,ne)}vr(t,0,1.335,-.253,1.27,.662,.363,ce,"east")},fi);jn("reef","\u73CA\u745A\u6C34\u65CF\u9986",3,3,t=>{en(t,0,0,-.132,1.108,1.184,hn,L,14),qt(t,0,1.159,-.132,1.185,Bt,.61);let e=Be(C(t,0,2.145,-.153),"y",.463);O(t,0,1.85,-.153,.057,.244,L),H(e,0,0,0,.467,.221,.226,ke),H(e,.123,-.078,0,.318,.144,.195,L);for(let n of E)H(e,-.474,.082,.095*n,.153,.06,.142,hn),xe(e,.279,.047,.163*n,.041,ne);Qe(t,0,.012,1.022,.491,.694,0,ke),Qn(t,0,.74,1.063,.88,ce),pm(t,3,3)},fi);jn("weather","\u94F6\u4E91\u6C14\u8C61\u53F0",2,2,t=>{be(t,0,-.177,1.322,1.081,1,L,Xt,"flat","glass"),O(t,-.201,.689,-.246,.417,.131,ke),H(t,-.201,1.141,-.246,.423,.436,.423,li,1),O(t,.456,.672,.181,.027,1.105,_t);let e=Be(C(t,.456,1.739,.181),"y",2.765);pe(3,.251,(n,i,r)=>{G(e,0,0,0,n,0,i,.017,_t),H(e,n,0,i,.086,.057,.069,Y)}),oe(4,.284,n=>d(t,n,.087,.737,.187,.167,.19,_t))},Di);jn("rescue","\u5C71\u8C37\u6551\u63F4\u7AD9",3,3,t=>{be(t,-.116,-.716,2.087,.975,2,ct,et,"gable","timber"),xm(t,-.114,1.442,-.191,.295,Y),O(t,0,.019,.679,.696,.064,_t),re(t,0,.091,.679,.561,.024,L,24,Me);let e=C(t,0,.341,.701,.183);H(e,.151,0,0,.386,.195,.175,et),H(e,.328,.044,0,.224,.145,.173,Jn),d(e,-.309,.029,0,.752,.074,.066,Y),d(e,-.634,.092,0,.103,.286,.048,L,0,0,.294);for(let i of E)G(e,.096,-.098,0,.096,-.228,.132*i,.032,ne),d(e,.096,-.228,i*.132,.519,.035,.032,ne);O(e,0,.098,0,.028,.187,_t);let n=Be(C(e,0,.289,0),"y",3.912);for(let i of[0,Me])d(n,0,0,0,1.114,.021,.064,ne,i);for(let i of E)Ae(t,i*1.202,0,.316,.793,1)},Di);jn("nursery","\u5E02\u6C11\u80B2\u82D7\u5703",3,3,t=>{be(t,0,-.815,2.258,.806,1,L,yt,"gable","glass");for(let e of E){let n=.708*e;d(t,n,.088,.48,.827,.169,1.468,kt),d(t,n,.166,.48,.731,.019,1.366,se);for(let i=0;i<4;i++)oe(3,.217,(r,a)=>Qt(t,n+r,.176,-.03+i*.319,[Mt,Y,nt][a],.089));Ae(t,1.238*e,0,-.482,.697,2)}or(t,0,1.334,.375,11)},Di);jn("gullpost","\u6D77\u9E25\u90AE\u5C40",3,2,t=>{d(t,0,.48,-.14,2.48,.96,1.12,L),Ie(t,0,.96,-.14,2.72,.44,1.36,Y,1.92,.48),d(t,0,.52,.46,.84,1.04,.24,ar),Sa(t,0,1.04,.45,.96,.48,.37,Y),Qe(t,0,0,.58,.46,.7,0,hn),d(t,0,.879,.6,.49,.258,.044,L);for(let n of E)d(t,n*.11,.9,.63,.27,.024,.02,Y,0,0,n*.61),er(t,n*.81,.2,.42,.49,.61,hn),At(t,n*1.24,.49,-.14,.53,.45,n*Me,hn);hr(t,-1.19,0,.74),O(t,1.13,0,.72,.14,.49,Y),qt(t,1.13,.47,.72,.14,Y,.65),d(t,1.13,.39,.86,.17,.05,.021,ne);let e=at(C(t,0,1.68,-.12),"float",2,.07);H(e,0,0,0,.1,.085,.2,li),xe(e,0,.081,.15,.087,li),d(e,0,.075,.253,.063,.045,.096,$);for(let n of E)xe(e,n*.059,.1,.206,.013,ne),d(e,n*.217,.072,0,.36,.044,.137,li,0,0,n*.35),d(e,n*.45,.11,0,.16,.035,.11,_t,0,0,-n*.32)});var bm=[],Kn=(t,e,n,i,r,a=sr)=>Zo(bm,t,e,n,i,a,r);function hs(t,e,n,i=20){for(let r=0;r<3;r++)O(t,0,e+r*.081,0,n-r*.09,.085,r===1?ct:L,i)}function Jx(t,e,n,i,r,a){en(t,e,0,n,.309,i,r,ct,6),Ta(t,e,i,n,.424,.794,a,8)}function _m(t,e,n,i,r,a,s){O(t,e,n,i,r+.045,.087,$,16),k(t,e,n+a*.247,i,r*.84,r,a*.47,s,16),k(t,e,n+a*.682,i,.03,r*.852,a*.61,s,16),xe(t,e,n+a,i,.076,$)}function I9(t,e,n,i,r,a,s){pe(a,r,(o,l,f,u)=>{let h=C(t,e+o,n,i+l,f);d(h,0,0,0,r*2*wn/a*.967,.131,.056,u%2?$:s),xe(h,0,-.049,.036,.046,"#fff193")})}function Sh(t,e,n){for(let i of E)for(let r of E)hr(t,i*(e/2-.206),0,r*(n/2-.216),.872)}function U9(t,e,n,i,r,a,s){en(t,e,0,n,i,r,a,L,6),qt(t,e,r,n,i+.028,s,1.421),O(t,e,r+i*1.38,n,.023,.25,$,7)}Kn("riverhall","\u70DF\u96E8\u671B\u6C5F\u697C",4,3,t=>{d(t,0,.102,-.048,3.231,.207,2.199,L);for(let e=0;e<3;e++){let n=.213+e*.847,i=2.671-e*.529,r=1.659-e*.352;be(t,0,-.075,i,r,1,Y,Xt,"open","timber",n,e===0,.688),vr(t,0,n+.682,-.075,i+.192,r+.106,.433,Xt,"east");for(let a of E)e>0&&pn(t,0,n+.084,-.075+a*(r/2+.118),i+.231,$),oe(4,i/4,s=>H(t,s,n+.531,-.075+a*(r/2+.13),.064,.102,.064,et))}Fn(t,0,0,1.371,1.087,4);for(let e of E)Ae(t,e*1.583,.01,.846,.834,3),hr(t,1.122*e,.207,.957,.772)},Di);Kn("drumgate","\u6731\u96C0\u9F13\u697C\u95E8",4,2,t=>{for(let e of E){d(t,e*1.117,.503,0,1.163,1.001,1.058,_t),d(t,e*1.117,.083,0,1.224,.163,1.129,ct);for(let n=0;n<3;n++)d(t,e*1.117,.284+n*.213,.536,1.138,.019,.031,ne);er(t,e*1.126,.213,.54,.378,.576,ct,se),Ei(t,e*1.493,1.381,0)}for(let e=0;e<13;e++){let n=wn*(e+.5)/13;d(t,.603*Ut(n),.445+.603*Tt(n),0,.234,.16,1.138,L,0,0,n)}d(t,0,1.089,0,3.527,.181,1.263,ar);for(let e of E)pn(t,0,1.18,.592*e,3.459,L);be(t,0,0,2.08,.784,1,Y,ce,"east","timber",1.182,!1),Le(t,0,1.487,.426,.187,$),Le(t,0,1.487,.452,.143,Y),vr(t,0,2.116,0,1.567,.617,.392,Xt,"east")});Kn("lotus","\u91D1\u83B2\u6D6E\u5C60",3,3,t=>{O(t,0,0,0,1.402,.094,Bt,32),hs(t,.091,1.151,12),en(t,0,.331,0,.707,.591,L,$,10);for(let e=0;e<3;e++)pe(12,.681-e*.103,(n,i,r,a)=>{let s=C(t,n,.848+e*.216,i,r),o=C(s,0,0,.112,0,.876-e*.258);H(o,0,.269,0,.215,.371,.146,e===0?Mt:e===1?Ai:L),k(o,0,.583,0,.009,.118,.214,e===0?Mt:e===1?Ai:L,7)},e*wn/12);for(let e=0;e<7;e++)k(t,0,1.617+e*.144,0,.377-.059*e,.49-.061*e,.146,$,14);Ta(t,0,2.654,0,.128,.571,$)},fi);Kn("palms","\u5B54\u96C0\u84DD\u5BAB\u6BBF",4,3,t=>{be(t,0,-.366,2.579,1.384,2,L,ce,"flat","arch"),qt(t,0,1.324,-.338,.827,hn,1.151),Ta(t,0,2.291,-.338,.09,.387,$);for(let e of E)for(let n of E)U9(t,1.444*e,.862*n,.298,n===-1?1.821:1.311,L,ce);er(t,0,.093,.367,.922,1.213,$,Xt),Qe(t,0,0,.409,.468,.687,0,kt),d(t,0,.044,.938,.84,.082,.927,L),d(t,0,.086,.938,.636,.019,.898,"#25b9d4"),oe(4,.564,e=>Ae(t,e*1.093,0,.696,.448,2))});Kn("copperhall","\u7425\u73C0\u5927\u793C\u5802",4,3,t=>{be(t,0,-.453,3.21,1.473,2,ar,ce,"mansard","arch"),en(t,0,1.473,-.457,.684,.684,ct,L,10),qt(t,0,2.161,-.457,.728,ce),Ta(t,0,2.91,-.457,.08,.372,$),Fn(t,0,0,1.351,2.236,6),oe(6,.342,e=>{O(t,e,.259,.761,.073,1.094,L);for(let n of[.261,1.248])O(t,e,n,.761,.107,.104,ct)}),d(t,0,1.4,.523,2.121,.151,.908,L),Sa(t,0,1.459,.49,2.222,.804,.556,ce,ct);for(let e of E)hr(t,e*1.466,0,.916)},fi);Kn("aqua","\u53E4\u57CE\u5F15\u6C34\u6865",4,2,t=>{d(t,0,.029,0,3.9,.059,.747,Bt);for(let e=0;e<2;e++){let n=e===0?4:8,i=1.763/n,r=e?1.083:0,a=e?.436:.597;oe(n+1,i*2,s=>{d(t,s,r+a/2,0,.131,a+.061,.493,ct),d(t,s,r+a,0,.186,.08,.568,L),d(t,s,r+.069,0,.201,.142,.582,ar)}),oe(n,i*2,s=>{for(let o=0;o<9;o++){let l=wn*(o+.5)/9;d(t,s+i*Ut(l),r+a+i*Tt(l),0,.104,i*.396,.5,o%2?Ai:ct,0,0,l)}}),d(t,0,r+a+i,0,3.814,.133,.584,L)}for(let e of E)d(t,0,1.875,e*.257,3.809,.113,.056,ar);d(t,0,1.831,0,3.77,.061,.413,Bt);for(let e of E)for(let n of E)wt(t,1.498*e,0,.719*n,.208)},Di);Kn("chairs","\u98DE\u6905\u82B1\u51A0\u5854",3,3,t=>{hs(t,0,1.307),O(t,0,.229,0,.247,1.994,et);for(let n=0;n<7;n++)O(t,0,.347+n*.23,0,.259,.082,L);let e=Be(C(t,0,2.006,0),"y",.91);O(e,0,0,0,1.083,.143,Mt,24),_m(e,0,.129,0,1.098,.684,Y),I9(e,0,.011,0,1.082,24,hn),pe(10,.854,(n,i,r,a)=>{let s=C(e,n,0,i,r);for(let o of E)G(s,o*.106,0,0,o*.106,-.931,.318,.018,_t);d(s,0,-.946,.335,.298,.079,.25,a%2?ke:$),d(s,-.126,-.839,.335,.055,.21,.25,a%2?ke:$)}),Dn(e,0,1.043,0,.223)},fi);Kn("galleon","\u6447\u6446\u63A2\u9669\u8239",4,3,t=>{d(t,0,.043,0,3.719,.086,2.327,Bt);for(let n of E){for(let i of E)G(t,i*1.106,.09,.671*n,0,1.932,.671*n,.114,hn);d(t,0,.147,n*.672,2.663,.18,.361,L),Le(t,0,1.929,n*.724,.185,$,.176),Le(t,0,1.929,n*.59,.091,ne,.235)}k(t,0,1.929,0,.066,.066,1.45,se,12,Me);let e=at(C(t,0,1.933,0),"sway",1.476,.709);for(let n of E)for(let i of E)G(e,i*.998,-1.141,.342*n,0,0,.342*n,.041,kt);Ie(e,0,-1.575,0,1.736,.425,.489,kt,2.43,.77),d(e,0,-1.139,0,2.481,.083,.81,$),oe(6,.353,n=>{d(e,n,-1.009,0,.075,.216,.726,Y),Le(e,n,-1.279,.364,.068,L)}),Ei(e,1.009,-1.103,0,et),Sh(t,4,3)},Va);Kn("cups","\u8336\u676F\u65CB\u821E\u573A",3,3,t=>{hs(t,0,1.379,24);let e=Be(C(t,0,.251,0),"y",.704);O(e,0,0,0,1.201,.089,Nn,24),en(e,0,.078,0,.237,.863,Mt,L,5),Ta(e,0,.94,0,.468,.563,Y),pe(6,.795,(n,i,r,a)=>{let s=Be(C(e,n,.079,i,r),"y",-1.53);O(s,0,0,0,.317,.066,L),k(s,0,.179,0,.293,.193,.261,[ke,Y,ce][a%3],14),re(s,.28,.196,0,.093,.032,$),O(s,0,.301,0,.288,.039,L),O(s,0,.335,0,.253,.012,kt)})},Di);Kn("circus","\u661F\u7CD6\u9A6C\u620F\u56E2",3,3,t=>{O(t,0,0,0,1.157,.926,Y,24),pe(24,1.145,(e,n,i,r)=>{d(t,e,.458,n,.293,.89,.061,r%2?L:Y,i),xe(t,e,.819,n,.048,$)});for(let e=0;e<2;e++){let n=1.327-e*.506;k(t,0,1.104+e*.383,0,n-.589,n,.496,e?et:Y,24),pe(12,n,(i,r,a)=>G(t,i,.873+e*.382,r,i*(1-.589/n),1.364+e*.382,r*(1-.589/n),.043,L))}O(t,0,1.732,0,.251,.098,nt),Ta(t,0,1.831,0,.314,.342,hn),Ei(t,0,2.261,0),er(t,0,.019,1.193,.746,.852,$,ne),Qn(t,0,.839,1.184,.885,hn,.221);for(let e of E)Dn(t,.758*e,.608,.929,.186,$)});Kn("drop","\u4E91\u68AF\u89C2\u5149\u5854",3,3,t=>{hs(t,0,1.251),en(t,0,.224,0,.823,.687,L,ke,9);for(let n of E)for(let i of E)d(t,n*.305,2.403,i*.305,.124,3.203,.121,i===1?Y:ke);for(let n=0;n<6;n++)for(let i of E)G(t,-.305,1+n*.486,i*.305,.305,1.468+n*.486,i*.305,.046,_t),G(t,i*.305,1+n*.486,.305,i*.305,1.465+n*.486,-.305,.046,$);let e=at(C(t,0,2.369,0),"float",1.107,1.123);O(e,0,0,0,.752,.127,$),pe(12,.595,(n,i,r)=>d(e,n,.259,i,.231,.225,.222,et,r)),pn(e,0,.139,.703,.427,L),_m(t,0,3.937,0,.709,.697,ke),Ei(t,0,4.731,0)},fi);Kn("airship","\u4E91\u9CB8\u98DE\u8247\u6E2F",4,3,t=>{be(t,0,-.467,2.694,1.123,2,L,ke,"flat","glass"),d(t,0,1.369,-.183,3.341,.121,1.666,_t),oe(10,.302,n=>d(t,n,1.448,.503,.164,.031,.078,nt));for(let n of E)d(t,1.427*n,.686,-.071,.149,1.376,.692,ne),pn(t,n*1.377,1.443,-.181,.981,L,Me);let e=at(C(t,-.047,2.673,0),"float",.926,.147);H(e,0,0,0,1.633,.612,.615,nt,1),H(e,0,-.176,0,1.501,.489,.561,et,1);for(let n=-2;n<=2;n++)re(e,n*.455,0,0,.606*Math.sqrt(1-(n*.455/1.615)**2),.026,L,28,0,Me);d(e,-1.266,.244,0,.501,.758,.103,Y,0,0,.331),d(e,-1.268,.024,0,.547,.064,1.322,Y),d(e,0,-.716,0,.769,.273,.396,kt);for(let n of E)oe(4,.174,i=>At(e,i,-.674,.201*n,.135,.119,n>0?0:wn,L,Jn,!1));for(let n of E){k(e,-.309,-.498,n*.491,.122,.122,.317,ne,10,0,Me);let i=Be(C(e,-.482,-.496,.491*n),"x",5.41);d(i,0,0,0,.048,.507,.076,wi)}Fn(t,0,0,.531,1.028,4),Sh(t,4,3)},ra);Kn("orbit","\u661F\u8F68\u822A\u5929\u9986",3,3,t=>{hs(t,0,1.282),en(t,0,.23,0,.987,.871,L,ne,12),k(t,0,1.352,0,.367,1.052,.567,ke,20),O(t,0,1.611,0,.41,.163,$);let e=at(C(t,0,1.886,0),"float",1.9,.106);O(e,0,.21,0,.386,1.154,L,16),_m(e,0,1.357,0,.393,.742,Y);for(let i of E)Le(e,0,.964,i*.367,.196,hn,.066),re(e,0,.964,i*.404,.188,.036,$),d(e,.376*i,.337,0,.296,.698,.098,et,0,0,i*.411);O(e,0,.041,0,.237,.229,ne);let n=Be(C(t,0,2.223,0,0,0,.164),"y",.82);re(n,0,0,0,1.023,.023,Oe,36,Me);for(let i of E)xe(n,1.023*i,0,0,i>0?.183:.127,i>0?Mt:Bt)},fi);Kn("atlas","\u7ECF\u7EAC\u5730\u7403\u9986",3,3,t=>{hs(t,0,1.33),en(t,0,.242,0,1.037,.751,ct,_t,12),k(t,0,1.183,0,.498,1.141,.409,Xt,24);let e=C(t,0,2.337,0,0,0,-.344);re(e,0,0,0,1.07,.058,$,32),d(e,0,0,0,.074,2.321,.068,$);let n=Be(C(e),"y",.403);H(n,0,0,0,.899,.899,.899,hn,2);for(let i of[-2,-1,0,1,2])re(n,0,i*.292,0,Math.sqrt(.812-(i*.292)**2),.014,Oe,32,Me);for(let i=0;i<5;i++)re(n,0,0,0,.902,.013,Oe,32,0,i*wn/5);for(let[i,r,a]of[[0,.18,.25],[.17,-.19,.224],[.44,.396,.34],[.913,.25,.264],[1.161,-.602,.171],[3,.288,.344],[3.176,-.284,.237],[4.292,.355,.301],[4.525,-.035,.29]]){let s=C(n,0,0,0,i,r);H(s,0,0,.877,a,a*1.13,.093,yt)}});Kn("pearl","\u73CD\u73E0\u65CB\u8F6C\u9910\u5385",3,3,t=>{hs(t,0,1.251);for(let n of E)for(let i of E)G(t,.812*n,.299,.812*i,.21*n,2.576,.21*i,.141,L);k(t,0,1.608,0,.253,.451,2.916,_t,12);for(let n of[.687,2.317])O(t,0,n,0,.49,.173,Y);let e=Be(C(t,0,2.696,0),"y",.349);k(e,0,.214,0,1.132,.426,.518,ce,24),O(e,0,.417,0,1.172,.126,ct),O(e,0,.542,0,1.03,.49,Jn,24),pe(24,1.033,(n,i,r,a)=>d(e,n,.788,i,.047,.487,.05,a%4?L:$,r)),O(e,0,1.005,0,1.17,.091,et),qt(e,0,1.087,0,.967,L,.386),O(t,0,4.187,0,.054,.593,Y),xe(t,0,4.811,0,.094,Oe),Sh(t,3,3)},ra);Kn("crown","\u91D1\u7A57\u5927\u53A6",3,3,t=>{for(let e=0;e<5;e++){let n=2.142-e*.309,i=1.122,r=.976*e;d(t,0,r+.519,0,n,i,n*.779,ne);for(let a=0;a<4;a++){let s=C(t,0,r,0,a*Me),o=a%2?n*.779:n,l=a%2?n/2:n*.39;d(s,0,.534,l,o-.084,.863,.024,Jn),oe(8,(o-.091)/7,(f,u)=>d(s,f,.556,l+.024,.034,1.126,.037,u%3===0?$:ct));for(let f of[.321,.679])d(s,0,f,l+.014,o,.039,.023,_t)}d(t,0,r+1.079,0,n+.039,.095,n*.785,$)}Ie(t,0,5.011,0,.902,.694,.749,wi,.271,.232),O(t,0,5.703,0,.042,.462,$),xe(t,0,6.181,0,.074,"#fff193"),Qe(t,0,.037,.892,.513,.747,0,$),Qn(t,0,.788,.886,.904,Xt),Sh(t,3,3)},ra);Kn("halo","\u65E5\u6677\u4E4B\u73AF",3,2,t=>{d(t,0,.127,0,2.641,.246,1.321,L),d(t,0,.289,0,2.431,.127,1.078,hn);for(let n=0;n<24;n++){let i=n*wn/12,r=C(t,0,1.475,0,0,0,-i);d(r,0,1.072,0,.245,.41,.687,Jn);for(let a of E)d(r,0,1.074,.367*a,.236,.311,.059,n%4?ce:$);d(r,0,1.285,0,.344,.054,.838,L),d(r,0,.862,0,.224,.045,.791,L)}let e=Be(C(t,0,1.475,0),"z",-.238);re(e,0,0,0,.734,.026,$,32),Dn(e,0,.709,0,.163,nt),Dn(e,0,-.709,0,.095,L),Fn(t,0,.002,.931,1.139,4)},fi);Kn("sails","\u4E09\u6845\u5E06\u8239\u697C",4,3,t=>{for(let e=0;e<3;e++){let n=(e-1)*1.079,i=[2.353,3.613,1.814][e],r=[6,9,5][e],a=C(t,n,0,-.106+e*.078);d(a,-.421,i*.559,-.162,.121,i*1.119,.659,L);for(let s=0;s<r;s++){let o=.979-.766*(s/r)**2,l=1.396-.879*(s/r);d(a,o/2-.431,(s+.5)*i/r,0,o,i/r,l,e%2?hn:Jn),d(a,o/2-.431,(s+1)*i/r,0,o+.056,.063,l+.075,L),d(a,o-.469,(s+.5)*i/r,0,.066,i/r,l+.087,Oe)}Ei(a,-.429,i*1.115,-.222)}d(t,0,.123,.863,3.606,.231,.482,ct),pn(t,0,.232,1.087,3.476,L);for(let e of E)Bs(t,e*1.181,.233,.839,.29,Y)},"#50c7d7");Kn("glacier","\u6781\u5149\u51B0\u5BAB",4,3,t=>{hs(t,0,1.229,8),be(t,0,-.227,1.498,1.273,2,"#b4ebff",ke,"gable","arch",.245);for(let e of E)Jx(t,1.26*e,-.386,1.854,Nn,ke),Jx(t,.939*e,.761,1.084,"#baeaff",ce);en(t,0,1.837,-.491,.41,.763,L,hn,8),Ta(t,0,2.544,-.491,.597,1.211,Bt,8);for(let e of[-2,-1,0,1,2]){let n=C(t,e*.346,1.43,.604,0,0,-e*.296);k(n,0,.191,0,0,.102,.526,Oe,6)}Fn(t,0,0,1.314,.819,5),Ae(t,1.639,0,.676,.832,1),Ae(t,-1.639,0,.831,.712,1)},"#dbe9ed");Kn("organ","\u6D41\u5149\u7BA1\u98CE\u7434\u5385",4,2,t=>{be(t,0,-.083,3.332,1.116,1,se,Y,"flat","arch"),oe(17,.182,(e,n)=>{let i=1.078+.548*Ut(n*.778)+.399*Ut(n*.191);O(t,e,.694,-.104,.082,i,$,9),O(t,e,i+.667,-.104,.089,.089,ct,9),O(t,e,i+.756,-.104,.069,.012,ne,9),d(t,e,.856,-.02,.079,.108,.022,kt);let r=at(C(t,e,.726,.591),"hop",2,.081,n*.649);d(r,0,0,0,.174,.064,.488,L),n%7!==2&&n%7!==6&&n!==16&&d(r,.091,.088,-.106,.073,.091,.229,ne)});for(let e of E)hr(t,1.744*e,0,.689)},fi);Kn("book","\u7FFB\u9875\u6545\u4E8B\u9986",3,3,t=>{be(t,0,-.117,2.354,1.554,2,ct,Y,"flat","arch");for(let e of E){let n=C(t,0,1.364,-.147,0,0,.294*e);d(n,e*.694,0,0,1.389,.124,1.965,Y),d(n,e*.675,.144,0,1.324,.192,1.828,L),oe(7,.186,i=>d(n,e*.67,.249,i,.893,.016,.027,wi)),Ae(t,1.17*e,0,1.051,.751,2)}for(let e=0;e<3;e++){let n=at(C(t,(e-1)*.497,2.029+.239*(e%2),-.27),"float",1.841,.118,e*1.371);Dn(n,0,0,0,.144,e===1?et:$)}Qn(t,0,.662,.706,.837,Y),or(t,0,1.404,.787,5)});Kn("canal","\u62F1\u6865\u5546\u8857",4,2,t=>{d(t,0,.027,0,3.902,.047,1.871,"#36b9d2");for(let e of E)d(t,e*1.394,.297,0,.983,.573,1.776,ct),Fn(t,e*1.446,.579,.914,.644,5);for(let e=0;e<19;e++){let n=wn*(e+.5)/19;d(t,.968*Ut(n),.064+.959*Tt(n),0,.183,.216,1.348,L,0,0,n)}oe(5,.69,(e,n)=>{let i=[.804,1.016,1.118,1.016,.804][n];d(t,e,i*.5+.261,0,.699,i-.488,.886,ar),be(t,e,-.113,.646,.863,1,[ct,Ai,Nn,Mt,nt][n],n%2?Xt:et,"gable","plain",i,!0,.573),d(t,e,i,.523,.69,.067,.427,kt),pn(t,e,i+.04,.722,.671,L)})},Va);Kn("bridge","\u8D64\u971E\u60AC\u7D22\u6865",4,2,t=>{d(t,0,.031,0,3.889,.064,1.857,Bt),d(t,0,.474,0,3.882,.131,.803,_t);for(let e of E){for(let i of E)d(t,e*1.067,.937,.447*i,.137,1.833,.129,Y),d(t,e*1.067,.201,.447*i,.262,.397,.264,L),d(t,1.067*e,1.862,.447*i,.161,.119,.146,$);for(let i of[1.323,1.728])d(t,1.067*e,i,0,.129,.118,.848,Y);let n;oe(27,.142,i=>{let r=Math.abs(i)<1.088?.829+.862*i*i:1.855-1.512*(Math.abs(i)-1.066);n&&G(t,n[0],n[1],.442*e,i,r,.442*e,.036,Y),d(t,i,(r+.541)/2,.445*e,.016,r-.54,.017,L),n=[i,r]})}oe(13,.282,e=>d(t,e,.547,0,.167,.015,.024,nt))},sr);Kn("luna","\u6708\u5154\u8BB8\u613F\u53F0",3,3,t=>{hs(t,0,1.261),en(t,0,.245,0,.965,.523,Nr,L,10),k(t,0,.862,0,1.104,.884,.224,kn,20);let e=C(t,0,1.851,-.194,0,0,-.461);for(let i=0;i<17;i++){let r=(i-8)*.245,a=.053+.194*Ut((i-8)*.191);xe(e,.912*Tt(r),-.912*Ut(r),0,a,$)}let n=at(C(t,.127,.98,.238),"hop",1.728,.194);H(n,0,.246,0,.241,.327,.201,L),xe(n,0,.615,0,.293,L);for(let i of E)H(n,i*.135,.986,0,.094,.281,.097,L).rotation.z=-.19*i,H(n,i*.135,.986,.075,.045,.206,.043,Mt).rotation.z=-.19*i,xe(n,i*.103,.625,.247,.029,ne),H(n,i*.126,.069,.106,.103,.065,.132,L);xe(n,0,.568,.267,.031,Mt),pe(10,.963,(i,r,a,s)=>xe(t,i,.997,r,.085,s%2?Oe:"#fff193"))},fi);Kn("lotuslight","\u66D9\u5149\u6C34\u6676\u6BBF",3,3,t=>{hs(t,0,1.336,8),en(t,0,.231,0,.874,.874,_t,$,12),pe(8,1.003,(n,i,r,a)=>{let s=C(t,n,.245,i,r);k(s,0,.695,0,.144,.226,1.379,Nn,6),k(s,0,1.937,0,.006,.264,.726,a%2?Bt:ke,6),O(s,0,1.381,0,.195,.196,$,6)},wn/8);let e=Be(C(t,0,1.136,0),"y",.617);k(e,0,.513,0,.704,.303,1.013,hn,8),k(e,0,1.357,0,.026,.711,.7,Bt,8),pe(8,.693,(n,i)=>G(e,n,1.008,i,0,1.712,0,.034,$)),re(e,0,.988,0,.741,.032,Oe,24,Me),Dn(e,0,1.893,0,.192,$)},ra);Kn("tidalorrery","\u6F6E\u6C50\u661F\u4EEA",3,3,t=>{hs(t,0,1.28,32),en(t,0,.24,0,.84,.51,hn,$,12),O(t,0,.75,0,.97,.092,ne,32),pe(12,.87,(n,i)=>xe(t,n,.852,i,.044,Oe)),k(t,0,.99,0,.1,.37,.32,$),re(t,0,1.97,0,.875,.046,$,48),xe(t,0,1.97,0,.34,Bt),re(t,0,1.97,0,.345,.016,L,32,Me);let e=Be(C(t,0,1.97,0),"y",.57);for(let n of E){let i=C(e,0,0,0,0,Me+n*.52);re(i,0,0,0,.68,.022,n>0?$:Nn,40),xe(i,n*.68,0,0,.116,n>0?et:nt)}Dn(t,0,2.99,0,.17,nt);for(let n of E)hr(t,n*1.12,0,1.08,.72)},ra);function Qx(t,e){let{axis:n,speed:i,kind:r,amount:a,phase:s}=t.userData.spin,o=e*i+(s||0);r==="sway"?t.rotation.z=a*Math.sin(o):r==="sweep"?t.rotation.y=a*Math.sin(o):r==="float"?t.position.y=a*Math.sin(o):r==="hop"?t.position.y=a*Math.pow(Math.max(0,Math.sin(o)),3):r==="peek"?t.position.y=a*Math.min(1,Math.max(0,Math.sin(o)*3-1.5)):t.rotation[n]=o}var k9=[["\u6696\u9633\u5C0F\u5C4B"],["\u84DD\u8393\u5C0F\u7B51"],["\u98CE\u94C3\u6728\u5C4B"],["\u8584\u8377\u6D0B\u623F"],["\u6A31\u6843\u82B1\u820D"],["\u7267\u573A\u519C\u820D"],["\u8D1D\u58F3\u767D\u5C4B"],["\u6797\u95F4\u5C0F\u5C4B"],["\u9E45\u9EC4\u522B\u5885"],["\u7EA2\u7816\u6392\u5C4B"],["\u8FD0\u6CB3\u7A84\u697C"],["\u5976\u6CB9\u516C\u5BD3"],["\u67E0\u6AAC\u5EAD\u9662",3],["\u53CC\u751F\u5C0F\u9662",3],["\u73AB\u7470\u5E84\u56ED",3,3],["\u5C71\u9E93\u6728\u5C4B",3],["\u6A58\u5B50\u5927\u5B85",3],["\u5782\u85E4\u522B\u5885",3,3],["\u674F\u82B1\u4EBA\u5BB6",3],["\u98CE\u7434\u516C\u5BD3",3],["\u5915\u9633\u516C\u9986"],["\u6708\u5149\u9732\u53F0"],["\u6E14\u4EBA\u5C0F\u820D"],["\u661F\u5149\u9601\u697C"],["\u68EE\u6797\u73BB\u7483\u5C4B"],["\u7AE5\u8BDD\u8611\u83C7\u5C4B"],["\u6E56\u7554\u6728\u5C4B"],["\u9633\u5149\u53E0\u5885",3],["\u96FE\u84DD\u516C\u5BD3"],["\u73CA\u745A\u516C\u5BD3",3],["\u7A7A\u4E2D\u82B1\u56ED",3,3],["\u661F\u6D77\u534E\u5EAD",3,3]],tt="#fff5da",jt="#fffdf1",la="#f2d29c",$n="#b66a43",ci="#794439",Sr="#32648a",il="#76cae8",ps="#ea5530",lr="#c33037",fc="#fe8136",Mm="#ffbf43",$r="#4074ba",Si="#3b5478",tr="#238f92",rl="#ffcf66",ms="#f78584",cc="#84dbc2",kd="#386657",F9="#9eca53",tf=Math.PI/2,$a=.57,Ti=[-1,1],He=t=>.06+$a*t,qx=k9.map(([t,e=2,n=2],i)=>({id:"h"+String(i+1).padStart(2,"0"),name:t,w:e,d:n,build:r=>B9(r,i+1,e,n)}));function B9(t,e,n,i){let r=(...c)=>d(t,...c),a=(...c)=>k(t,...c),s=(...c)=>At(t,...c),o=(...c)=>Qt(t,...c),l=(...c)=>wt(t,...c),f=(...c)=>H(t,...c),u=(...c)=>G(t,...c),h=(...c)=>Ie(t,...c),p=(...c)=>xt(t,...c),m=n/2,_=i/2;function g(c,M,S,y,I){let N=Ae(t,c,M,S,y,I),z=I===1?.302:I===2?.183:.503,ee=Math.min(y,(m-Math.abs(c)-.005)/z,(_-Math.abs(S)-.005)/z);N.scale.set(ee,y,ee)}function b(c=0,M=!0,S=!0){let y=.32;for(let I=_-.09;I>y;I-=.19)p(c,I,.36,.168,"#f6e5bc",.025);for(let I of Ti){let N=Math.abs(I*(m-.08)-c)-.23;if(N<.14)continue;let z=c+I*(.23+N/2);if(M){r(z,.145,_-.066,N,.05,.038,tt);let ee=Math.ceil(N/.132);for(let W=0;W<=ee;W++)r(z-N/2+W*N/ee,.116,_-.06,.069,W===0||W===ee?.29:.222,.056,jt)}l(z,0,_-.23,.125,I>0?"#63b74b":"#74c932"),o(Math.min(z+.08,m-.125),.072,_-.202,e%2?ms:Mm,.082),N>.48&&(o(z-.13,.03,_-.225,I>0?lr:tt,.084),l(z+I*(N/2-.09),0,_-.225,.128))}S&&g(-m+(e%3===1?.163:.252),0,_-.362,.77,e%3===1?2:e%3===0?1:3)}function x(c,M,S,y,I,N,z,ee=!1,W=tt,ye=tt){let we=C(t,c,M,S,ee?0:tf);ee||([y,I]=[I,y]);let Pe=y*.5+.085,it=I*.5+.073,Ot=Math.hypot(Pe,N);un(we,0,-.003,0,Pe*2,N,I+.002,W);for(let te of Ti){d(we,te*Pe/2,N/2+.018,0,Ot+.014,.06,it*2,z,0,0,-te*Math.atan2(N,Pe)),d(we,te*Pe,-.019,0,.047,.044,2*it,ye);for(let ve=1;ve<Math.ceil(Ot/.195);ve++){let Fe=ve/Math.ceil(Ot/.195);d(we,te*Pe*Fe,N*(1-Fe)+.055,0,.028,.021,it*2,z)}for(let ve of Ti)G(we,0,N,ve*it,te*Pe,-.012,ve*it,.056,ye,.046)}d(we,0,N+.05,0,.083,.064,it*2+.04,z)}function v(c,M,S,y="#c6583a",I=.56){r(c,M,S,.167,I,.163,y),r(c,M+I/2-.03,S,.227,.08,.227,tt),r(c,M+I/2+.025,S,.187,.04,.187,y),r(c,M+I/2+.046,S,.102,.01,.105,ci)}function D(c,M,S,y=.34,I=lr){r(c,M,S,y,.085,.101,$n),r(c,M+.056,S,y+.011,.064,.113,F9);for(let N=-1;N<=1;N++)f(c+N*y/3,M+.094,S+.026,.051,.043,.045,N===0?jt:I)}function A(c,M,S,y,I,N=tt){r(c,M+.143,S,y,.29,.314,N),s(c,M+.166,S+.157,y*.66,.223,0,jt,Sr,!1),x(c,M+.287,S,y,.314,.168,I,!0,N)}function B(c,M,S,y,I,N=tt,z=Si){r(c,M,S+I/2,y,.059,I,N),r(c,M+.207,S+I,y,.037,.039,z);for(let ee=0;ee<=Math.floor(y/.107);ee++)r(c-y/2+y*ee/Math.floor(y/.107),M+.11,S+I,.023,.193,.023,z);for(let ee of Ti)r(c+ee*y/2,M+.207,S+I/2,.029,.034,I,z)}function R(c,M,S,y,I,N,z=1,ee=3,W=.06,ye=jt,we=null){let Pe=W+I*$a,it=M+y/2,Ot=S/ee,te=Math.min(.292,Ot*.606);r(c,W+I*$a/2,M,S,I*$a,y,N),r(c,W-.017,M,S+.042,.085,y+.043,"#d6b492"),r(c,Pe-.033,M,S+.055,.068,y+.037,ye);for(let ve=0;ve<I;ve++){let Fe=W+$a*ve,Re=Fe+.28;ve&&r(c,Fe,M,S+.032,.039,y+.03,ye);for(let gt=0;gt<ee;gt++){let lt=c+(gt-(ee-1)/2)*Ot;if(!ve&&gt===z)Qe(t,lt,Fe,it,Math.min(Ot*.81,.331),.461,0,we||$n,ye),r(lt,Fe-.016,it+.068,.374,.052,.176,la);else if(s(lt,Re,it,te,.326,0,ye,Sr,I<=3),we&&Ot>.44)for(let Vn of Ti)r(lt+Vn*(te/2+.031),Re,it+.018,.061,.315,.029,we);gt%2===0&&r(lt,Re,M-y/2,te*.84,.29,.028,Sr)}let ot=Math.max(1,Math.round(y/.566));for(let gt=0;gt<ot;gt++){let lt=M+y*((gt+.5)/ot-.5);s(c+S/2,Re,lt,.261,.294,tf,ye,Sr,!1),r(c-S/2,Re,lt,.021,.285,.225,Sr)}}return Pe}function F(c,M,S,y,I,N,z=tt){r(c,y,M+I/2,S,.056,I,z),Ie(t,c,y+.023,M+I/2,S+.069,.145,I+.074,N,S*.73,.042);for(let ee of Ti)r(c+ee*(S/2-.063),y/2,M+I-.068,.065,y,.069,z),r(c+ee*(S/2-.063),.09,M+I-.068,.097,.176,.098,la)}function V(c,M,S,y,I,N,z,ee=.54,W=8){a(c,S+I/2,M,y,y,I,N,W,0,0,Math.PI/W),a(c,S+I-.037,M,y+.033,y+.025,.085,tt,W),a(c,S+I+ee/2,M,.018,y+.084,ee,z,W),f(c,S+I+ee+.016,M,.047,.055,.047,Mm);for(let ye=0;ye<Math.floor(I/$a+.12);ye++){let we=S+I-$a*ye-.31;for(let Pe of[0,Math.PI*2/W,-Math.PI*2/W])s(c+Math.sin(Pe)*y*.925,we,M+Math.cos(Pe)*y*.925,.169,.298,Pe,tt,Sr,!1)}}function w(c,M,S,y,I,N,z=.41){r(c,S,M,y+.13,.07,I+.14,tt),h(c,S+.035,M,y+.173,z,I+.184,N,Math.max(.045,y-I),Math.max(.065,I-y)),r(c,S+z+.046,M,Math.max(.073,y-I),.05,Math.max(.07,I-y),N)}switch(e){case 1:{let c=R(0,-.145,1.45,1.124,1,rl,1,3,.06,tt,tr);x(0,c,-.145,1.45,1.124,.488,fc),A(0,c+.024,.237,.43,ps,rl);for(let M of Ti)D(M*.484,.18,.475,.293);v(-.502,c+.368,-.273),b();break}case 2:{let c=R(-.05,-.14,1.26,1.07,2,tt,0,2,.06,jt,$r);x(-.05,c,-.14,1.26,1.07,.62,$r,!0,tt,$r),V(.373,.317,0,.283,1.219,jt,Si,.367),a(-.05,c+.197,.405,.117,.117,.045,Sr,12,tf),re(t,-.05,c+.197,.436,.105,.022,jt,16),v(-.51,c+.28,-.442,Si),F(-.36,.39,.53,.539,.226,$r),b(-.365);break}case 3:{r(0,.065,-.05,1.53,.12,1.45,$n),x(0,.112,-.14,1.425,1.2,1.495,Si,!0,$n,la);for(let c=0;c<8;c++)r(0,.177+c*.145,.464,1.454-c*.159,.031,.025,ci);Qe(t,0,.125,.469,.332,.545,0,lr),s(0,1.006,.467,.302,.349,0,tt,il);for(let c of Ti)s(.373*c,.409,.471,.19,.34,0,tt,Sr,!1);v(.462,.986,-.34,"#b88962",.86),b(0,!1,!1),g(-.782,0,.477,.99,1),g(.812,0,-.62,.791,1);break}case 4:{let c=R(0,-.165,1.471,1.105,2,cc,1,3,.06,jt,tr);w(0,-.165,c,1.471,1.105,ps,.478),F(0,.379,1.559,.578,.286,ps);for(let M of Ti)r(M*.741,.625,.393,.078,1.21,.086,jt),D(M*.493,.751,.451,.314,ms);v(.421,c+.27,-.39),b(0,!1);break}case 5:{R(0,-.148,1.468,1.121,1,ms,2,3,.06,tt,lr),x(0,He(1),-.148,1.468,1.121,.496,lr),R(-.242,.283,.683,.472,1,"#ffb0a4",-1,1),x(-.242,He(1),.283,.683,.472,.457,ps,!0,ms),a(-.242,.816,.532,.086,.086,.057,Sr,12,tf),D(-.242,.176,.565,.425),v(.474,.998,-.317);for(let c=0;c<5;c++)l(-.675,c*.137,.432,.121),o(-.655,c*.137+.063,.52,c%2?lr:jt,.067);b(.493,!1);break}case 6:{R(-.229,-.13,.971,1.182,2,tt,1,2,.06,jt,kd),x(-.229,He(2),-.13,.971,1.182,.473,tr,!0,tt,kd),R(.507,-.229,.582,.954,1,la,-1,1),x(.507,He(1),-.229,.582,.954,.294,kd,!0),v(-.514,He(2)+.299,-.377,$n),F(-.229,.459,1.023,.575,.257,tr);for(let c of Ti)r(-.229+c*.471,.63,.462,.066,1.148,.055,$n);b(0,!1,!1),g(.747,0,.492,.85,3);break}case 7:{R(-.185,-.146,1.067,1.125,1,jt,0,2,.06,tt,$r),R(-.244,-.281,.877,.721,1,jt,-1,2,He(1),tt,$r),B(-.22,He(1),.09,1.025,.344,jt,$r),V(.393,-.187,.037,.388,1.339,jt,$r,.102,12),f(.393,1.469,-.187,.411,.395,.416,$r,1),a(.393,1.42,-.187,.428,.435,.091,jt,16),f(.393,1.89,-.187,.045,.055,.045,tt),F(-.451,.411,.511,.531,.232,$r),b(-.451,!1),g(.746,0,.391,.879,2);break}case 8:{R(0,-.143,1.328,1.101,1,la,1,3,.06,tt,kd),x(0,He(1),-.143,1.328,1.101,.702,kd,!0,tt,ci);for(let c of Ti){for(let M=0;M<2;M++)r(c*(.224+M*.426),.355,.413,.052,.583,.054,ci);u(c*.224,.655,.416,c*.439,.903,.416,.051,ci),r(c*.656,.339,-.138,.056,.612,.068,ci)}r(0,.616,.421,1.391,.083,.061,ci),r(0,.967,.412,.046,.697,.04,ci),s(0,.897,.436,.306,.351,0,ci,il),v(.461,1.075,-.301,$n,.773),b(0,!0,!1),g(-.772,0,.348,.975,1),g(.773,0,-.559,1.116,1);break}case 9:{R(-.12,-.192,1.198,1.056,2,rl,1,2,.06,tt,ps),w(-.12,-.192,He(2),1.198,1.056,ps),V(.518,.18,.019,.331,1.68,rl,lr,.618),F(-.108,.332,.795,.558,.302,ps),B(-.388,.642,.352,.52,.17,tt,Si),b(.1,!1);break}case 10:case 11:{for(let c of Ti){let M=.383*c,S=e===10?2:c===1?3:2,y=e===10?c===1?"#be5542":"#dc704b":c===1?"#318caa":"#fcad59";if(R(M,-.118,.734,1.164,S,y,c>0?1:0,2),e===10)x(M,He(S),-.118,.75,1.164,.421,Si),A(M,He(S),.279,.318,Si,y),v(M+c*.215,He(S)+.374,-.238);else{x(M,He(S),-.118,.595,1.164,.45,lr,!0,y);for(let I=0;I<4;I++)r(M,He(S)+I*.115+.05,.484,.731-.149*I,.127,.12,y),r(M,He(S)+I*.115+.106,.484,.752-.149*I,.031,.151,tt);s(M,He(S)+.166,.547,.183,.223)}D(M-c*.183,.738,.534,.29),p(c*.566,.757,.301,.484),l(c*.16,0,.746,.203),o(c*.149,.124,.839,e===11?fc:ms,.1)}break}case 12:{let c=R(0,-.158,1.437,1.168,3,"#ffe4ae");h(0,c,-.158,1.584,.497,1.281,Si,1.142,.848),r(0,c+.494,-.158,1.184,.06,.892,$r);for(let M of Ti)A(M*.395,c+.035,.358,.331,Si),r(M*.686,.876,.429,.078,1.731,.061,tt);B(0,He(1),.429,1.498,.178),F(0,.427,.492,.528,.232,$r),b(0,!1);break}case 13:{R(.31,-.366,1.791,.896,2,rl,1,3,.06,tt,tr),w(.31,-.366,He(2),1.791,.896,ps),R(-.917,-.065,.812,1.479,1,la,-1,2),w(-.917,-.065,He(1),.812,1.479,fc),F(.31,.076,1.852,.518,.35,ps);for(let c=0;c<4;c++)r(-.534+c*.563,.268,.353,.078,.529,.076,jt);B(.304,He(1),.086,1.739,.276,tt,tr),p(.382,.535,1.859,.892,"#ebd4a7"),a(-.147,.101,.634,.303,.289,.18,jt,12),a(-.147,.193,.634,.24,.24,.016,il),a(-.147,.309,.634,.05,.071,.24,tt),a(-.147,.44,.634,.125,.062,.062,jt),f(-.147,.499,.634,.056,.072,.056,il),g(1.147,0,.62,1.217,2),l(.862,.03,.672,.159),o(.903,.11,.799,ms),l(-.937,0,.785,.157);break}case 14:{R(0,-.27,1.047,.838,1,tt,0,1),w(0,-.27,He(1),1.047,.838,Si,.26);for(let c of Ti)R(c*.823,-.115,.91,1.187,2,c>0?ms:cc,-1,2),x(.823*c,He(2),-.115,.91,1.187,.455,c>0?lr:tr,!0,c>0?ms:cc),a(.823*c,He(2)+.163,.495,.094,.094,.053,Sr,12,tf),B(.823*c,He(1),.479,.827,.179,jt,c>0?lr:tr),g(c*1.292,0,.664,.94,2);p(0,.557,.363,.862),b(0,!0,!1);break}case 15:{R(0,-.328,2.097,1.489,2,"#ffd2bc",1,3,.06,tt,lr),h(0,He(2),-.328,2.22,.656,1.607,Si,1.571,.86),r(0,1.851,-.328,1.592,.072,.904,$r);for(let c of Ti)V(.954*c,.248,.038,.406,1.735,"#ffc5ad",Si,.875),A(c*.393,He(2)+.084,.245,.382,$r),v(c*.708,1.779,-.72,$n,.752),g(c*1.15,0,-.95,.971,2),l(c*.481,0,.765,.163);F(0,.416,1.058,.565,.422,tt),B(0,.733,.416,.99,.372,tt,lr),b(),g(1.263,0,1.072,.877,2);break}case 16:{R(0,-.14,2.097,1.179,2,$n,1,3,.06,la,ci),x(0,He(2),-.14,2.36,1.367,.642,ci,!0,$n,la);for(let c of Ti){s(.269*c,1.372,.556,.285,.291,0,la),r(c*1.074,.718,.504,.116,1.044,.137,ci),D(.668*c,.831,.768,.542),g(c*1.28,0,-.452,1.14,1);for(let M=0;M<5;M++)r(c*1.057,.646+M*.126,-.149,.06,.036,1.187,ci)}B(0,He(1),.457,2.249,.264,ci,la),v(.676,1.681,-.421,ci,.829),b(0,!1,!1);break}case 17:{R(0,-.202,2.442,1.122,1,jt,2,5),R(-.279,-.202,1.895,1.122,1,"#ffae5e",-1,3,He(1)),R(-.526,-.311,1.402,.899,1,jt,-1,3,He(2));for(let c=0;c<3;c++)r(-.254*c,He(c+1),-.203,2.556-c*.503,.084,1.226,tt);B(-.307,He(1),.358,1.982,.209,tt,$n),r(-.928,1.077,.432,.313,2.041,.204,fc);for(let c=0;c<4;c++)r(-.928,1.435-.166*c,.552,.231,.071,.037,Sr);for(let c=0;c<3;c++)l(.997,He(1),.238-c*.296,.153);b(0,!1);break}case 18:{p(0,0,2.742,2.747,"#f4d9ac"),R(-.722,-.084,.943,2.276,1,jt,0,2),R(.494,-.618,1.467,1.188,1,tt,0,3),r(.239,.895,-.576,2.207,.51,1.091,Sr);for(let c=0;c<11;c++)r(-.852+c*.22,.889,-.015,.04,.528,.05,$n);for(let c=0;c<6;c++)r(1.348,.889,-1.082+c*.206,.035,.528,.035,$n);for(let c=0;c<2;c++)r(.239,He(c+1),-.576,2.32,.104,1.289,jt);B(.216,He(1),-.013,2.269,.269,tt,Si);for(let c=0;c<6;c++)l(.062+c*.207,He(2)+.019,-.113,.127);for(let c=0;c<4;c++)l(1.309,He(2)-c*.133,-.088,.125);r(.627,.048,.797,1.287,.078,.841,tt),r(.627,.097,.797,1.142,.034,.712,"#3cd6da");for(let c=0;c<3;c++)r(.416+c*.131,.117,.642+c*.076,.212,.008,.024,"#b9ffff");g(-1.113,0,-.774,1.36,2),g(-.208,0,1.117,.858,3);break}case 19:{R(0,-.334,2.272,.824,1,tt,2,5,.06,ci,lr),h(0,.628,-.334,2.711,.419,1.141,Si,2.181,.03),r(0,1.047,-.334,2.411,.089,.087,ci);for(let c of Ti){R(.863*c,.14,.641,.75,1,tt,-1,1,.06,ci,lr),x(.863*c,He(1),.14,.697,.855,.31,Si,!0,tt,ci);for(let M of Ti)r(.863*c+.291*M,.337,.536,.056,.584,.055,ci);u(1.131*c,1.055,-.334,1.347*c,1.157,-.334,.062,ci),a(c*.366,.431,.124,.109,.109,.21,lr,10);for(let M of Ti)a(c*.366,.431+.117*M,.124,.067,.067,.043,Mm)}p(0,.521,.411,.958);for(let c=0;c<3;c++)l(-1.097+c*.196,0,.713,.161);g(1.153,0,.552,1.199,3);break}case 20:{for(let c=0;c<4;c++){let M=-.91+.609*c,S=[2,4,3,2][c],y=[fc,cc,ms,rl][c];R(M,-.195,.601,1.105,S,y,c===1?0:-1,1),r(M,He(S),-.195,.647,.081,1.19,tt);for(let I=1;I<S;I++)r(M,He(I)+.063,.43,.417,.149,.169,jt)}a(.043,1.004,-.651,.291,.291,1.992,la),a(.043,2.028,-.651,.329,.329,.091,jt),b(-.301,!1);break}case 21:{R(-.089,-.175,1.291,1.093,3,"#ef9e64",0,2,.06,tt,lr),V(.406,.198,.024,.386,1.927,"#ffd09c",tr,.606),h(-.089,He(3),-.175,1.442,.416,1.244,tr,1.022,.755),A(-.38,He(3)+.057,.294,.391,tr,la);for(let c of[1,2])B(-.393,He(c),.371,.571,.169);F(-.403,.373,.593,.546,.222,tr),b(-.391,!1);break}case 22:{R(-.118,-.286,1.259,.918,4,"#c2e4dc",0,2);for(let c=0;c<4;c++){let M=He(c);a(.237,M+.282,.179,.404,.404,.564,Sr,16);for(let S=0;S<7;S++){let y=S*Math.PI/7-.646;r(.237+Math.sin(y)*.398,M+.274,.179+Math.cos(y)*.398,.039,.563,.043,tt)}a(.237,M+.086,.179,.49,.49,.177,jt,16),a(.237,M+.561,.179,.484,.484,.081,jt,16)}r(-.118,He(4),-.286,1.355,.12,1.034,tt),b(-.432,!1);break}case 23:{for(let c of Ti)for(let M of Ti)a(.616*c,.22,.604*M,.078,.084,.457,$n,8);r(0,.413,0,1.513,.089,1.471,$n),R(0,-.146,1.231,.942,1,"#6cb7ca",1,3,.46,jt,ps),x(0,1.03,-.146,1.231,.942,.429,ps),B(0,.463,.369,1.453,.316,$n,tt);for(let c=0;c<5;c++)r(-.58,.084+c*.086,.939-c*.112,.361,.077,.113,$n);re(t,.416,.647,.716,.136,.043,lr,18);for(let c of Ti)r(.416+c*.133,.647,.716,.092,.049,.092,jt),r(.416,.647+c*.133,.716,.049,.092,.092,jt);v(-.429,1.311,-.264,Si),g(.81,0,-.483,.895,2),l(.787,0,.438,.133);break}case 24:{R(0,-.183,1.428,1.062,2,"#9dc3d7",2,3,.06,jt,Si),x(0,He(2),-.183,1.428,1.062,.664,tr),R(-.241,.277,.782,.491,2,"#bae3dc",-1,2),x(-.241,He(2),.277,.782,.491,.637,$r,!0,cc),a(-.241,1.413,.535,.116,.116,.04,Sr,10,tf),re(t,-.241,1.413,.571,.105,.019,tt);for(let c=0;c<3;c++)r(-.24+c*.152-.152,.658,.546,.099,.104,.044,tr);v(.452,1.721,-.341),b(.474,!1);break}case 25:{p(0,-.12,1.769,1.431,$n),r(0,.633,-.144,1.211,1.118,1.045,Sr);for(let c=0;c<6;c++)r(-.6+.24*c,.63,.384,.038,1.123,.046,$n);for(let c=0;c<5;c++)r(.612,.63,-.631+.241*c,.037,1.123,.039,$n);for(let c=0;c<3;c++)r(0,He(c),-.145,1.406,.076,1.301,ci);x(0,He(2),-.144,1.214,1.041,.371,Si,!0,Sr,$n),B(0,He(1),.396,1.355,.201,$n,ci),Qe(t,0,.081,.389,.315,.478,0,ci),g(-.739,0,.362,1.385,1),g(.737,0,-.682,1.665,1),b(0,!1,!1);break}case 26:{a(0,.441,-.134,.39,.574,.882,"#ffdda7",14),f(0,1.084,-.134,.824,.556,.822,lr,1),a(0,.871,-.134,.777,.63,.091,tt,20);for(let c=0;c<9;c++){let M=c*2*Math.PI/9,S=c%2?.616:.439;f(Math.cos(M)*S,1.084+.554*Math.sqrt(1-(S/.824)**2),Math.sin(M)*S-.134,.105,.067,.102,jt)}Qe(t,0,.017,.381,.325,.495,0,ci);for(let c of Ti){let M=.369*c;s(M,.398,.198,.257,.266,c*.804,$n,il),l(.453*c,0,.227,.149),f(.636*c,.253,.388,.18,.133,.184,c===1?fc:ms),a(.636*c,.127,.388,.074,.096,.241,tt)}a(.501,.451,-.182,.127,.127,.055,il,12,0,tf),b(0,!1,!1);break}case 27:{R(-.239,-.226,.947,1.175,2,"#ae4336",0,2,.06,tt,$n),R(.531,-.203,.545,1.091,1,"#eb8352",-1,1),x(.531,He(1),-.203,.545,1.091,.269,tr,!0),r(-.241,1.321,-.226,.947,.452,1.175,"#ae4336",0,0,.225),r(-.241,1.583,-.226,1.17,.1,1.334,Si,0,0,.225),r(-.241,1.367,.367,.797,.134,.042,il),v(.024,1.718,-.462,Si),B(-.204,He(1),.363,1.119,.253,tt,$n);for(let c=0;c<2;c++)r(-.719+c*1.091,.328,.595,.081,.605,.075,$n);b(-.473,!1,!1),g(.731,0,.533,.799,1);break}case 28:{for(let c=0;c<3;c++){let M=-.776+c*.776,S=c+2;R(M,-.279,.786,1.107,S,[rl,ms,cc][c],c===1?0:-1,2),r(M,He(S),-.279,.863,.071,1.159,jt);for(let y=1;y<S;y++)r(M,He(y),.373,.8,.047,.229,jt),r(M,He(y)+.081,.472,.763,.15,.047,tr)}F(-.043,.272,1.272,.551,.314,tr),b(-.177,!1);break}case 29:{R(0,-.175,1.345,1.161,5,"#6998bc",1,3,.06,tt);for(let c of Ti)r(.647*c,1.474,.414,.073,2.858,.071,tt),r(c*.54,2.938,-.274,.245,.253,.495,Si);for(let c=1;c<5;c++)B(0,He(c),.404,.43,.177,jt,Si);r(0,He(5),-.175,1.493,.091,1.277,tt),r(0,He(5)+.055,-.175,1.365,.042,1.149,Si),b(0,!1);break}case 30:{R(-.328,-.217,1.735,1.054,4,"#f17f67",1,3),R(.896,-.103,.713,1.294,3,tt,-1,2);for(let c=1;c<4;c++)r(-.328,He(c),.472,1.928,.074,.36,tt),r(-.328,He(c)+.104,.629,1.871,.18,.056,tt),D(-.799,He(c)+.134,.696,.545,rl);r(-.328,He(4),-.087,1.939,.123,1.447,jt),r(.896,He(3),-.103,.796,.086,1.376,Si),g(.924,He(3)+.029,.116,.649,3),b(-.328,!1);break}case 31:{for(let c=0;c<3;c++){let M=2.466-c*.506,S=2.073-c*.351,y=-.122-c*.195,I=He(c*2);r(0,I+$a,y,M,1.139,S,"#477699");for(let N=0;N<=6;N++)r(M*(N/6-.5),I+$a,y+S/2,.061,1.139,.066,$n);for(let N=0;N<=4;N++)r(M/2,I+$a,y+S*(N/4-.5),.062,1.139,.063,la);r(0,I+$a,y,M+.082,.09,S+.093,tt),r(0,I+2*$a,y,M+.164,.117,S+.173,jt);for(let N=0;N<7;N++)l(M*(N/7-.42),I+1.18,y+S/2-.063,.136);g(M/2-.094,I+1.17,y+S/2-.188,.58,c%2?2:3)}Qe(t,0,.042,.926,.421,.511),b(0,!1,!1);break}case 32:{for(let c=0;c<2;c++){let M=c===0?-.578:.578,S=c===0?.191:-.402,y=c===0?5:7,I=.713;a(M,He(y)/2,S,I,I,He(y),c===0?"#4789ad":"#39789a",18);for(let N=1;N<=y;N++)a(M,He(N),S,.787,.787,.093,tt,18),a(M,He(N)-.141,S,.742,.742,.107,il,18);for(let N=0;N<12;N++){let z=N*Math.PI/6;r(M+I*Math.sin(z),He(y)*.5,S+I*Math.cos(z),.045,He(y),.062,la,z)}a(M,He(y)+.16,S,.419,.451,.334,jt,18),a(M,He(y)+.361,S,.473,.473,.086,tr,18)}r(.006,.343,.429,1.168,.617,.867,tt),r(.006,.686,.429,1.391,.104,.927,tr),Qe(t,0,.042,.872,.431,.512),p(0,1.123,.629,.671),g(1.081,0,.653,1.134,2),g(.794,0,.759,.695,2),l(-.694,0,1.184,.191);break}}}var gm=[],nf=Math.PI,Yi=nf/2,Ct="#fff4d9",mr="#ffe1ac",Gi="#fffdf5",Ht="#ffb438",dc="#dc7627",$s="#ba4230",tn="#ed4b37",xs="#cd3159",pr="#ff8ca3",Ah="#ffd1c7",Th="#865692",za="#415575",fa="#387ca3",bs="#87dbe7",Ui="#129b99",Os="#82d9b4",al="#95ce43",Ea="#4c993b",fn="#98532e",ca="#cc8750",Ca="#59373a",Tr="#273c54",Fd="#4e93ad",uc="#b2c6cd",$t=[-1,1],dt=(t,e)=>{for(let n=0;n<t;n++)e(n-(t-1)/2,n)};function ei(t,e,n,i,r){gm.push({id:t,name:e,w:n,d:i,build:r})}function fr(t,e=2,n=2,i="#f1d5ad"){xt(t,0,0,e-.04,n-.04,i,.035),d(t,0,.04,n/2-.09,e-.06,.012,.1,Ct)}function zr(t,e,n,i,r,a,s=.24,o=9,l=Ct){dt(o,(f,u)=>{let h=u%2?l:a;d(t,e+f*r/o,n-.057,i+s*.49,r/o,.055,s+.027,h,0,.37),k(t,e+f*r/o,n-.12,i+s*.97,r/o*.494,r/o*.494,.052,h,10,Yi)})}function zs(t,e,n,i=tn,r=.04){k(t,e,r+.08,n,.115,.077,.16,$s,8),k(t,e,r+.15,n,.125,.125,.046,ca,8),wt(t,e,r+.14,n,.13,Ea),Qt(t,e,r+.25,n,i,.069)}function hc(t,e,n,i,r=$s){d(t,e,n,i,.16,.52,.17,r),d(t,e,n+.24,i,.215,.074,.225,Ct),d(t,e,n+.283,i,.12,.018,.125,Ca)}function Ar(t,e,n,i,r,a,s,o){d(t,e,a/2,n-r/2,i,a,r,s),d(t,e,.109,n-r/2,i+.032,.137,r+.036,o),d(t,e,.664,n-r/2,i+.05,.083,r+.05,o),d(t,e,.721,n-r/2,i+.075,.045,r+.07,Ct),Qe(t,e+i*.285,.048,n,.285,.505,0,o),At(t,e-i*.15,.374,n,i*.542,.36,0,Ct,Fd,!1);for(let l of $t)d(t,e-i*.15+l*i*.09,.369,n+.032,.022,.344,.02,Ct),d(t,e+l*(i/2-.035),.36,n+.014,.084,.53,.048,o),At(t,e+l*i/2,.371,n-r*.49,r*.51,.36,l*Yi,Ct,Fd);d(t,e+i*.28,.051,n+.097,.43,.04,.192,Gi)}function rf(t,e,n,i,r,a,s,o=Ct){dt(s,l=>At(t,e+l*(r/s),n,i,Math.min(r/s*.65,.31),.329,0,o));for(let l of $t)dt(2,f=>At(t,e+l*r/2,n,i-a/2+f*a*.45,.267,.329,l*Yi,o))}function Xi(t,e,n,i,r,a,s=.055,o=16){k(t,e,n,i,r,r,s,a,o,Yi)}function Bd(t,e,n,i,r=.045){d(t,e,r+.058,n,.37,.112,.238,ca),d(t,e,r+.106,n,.386,.035,.254,fn);for(let a of $t)dt(3,s=>H(t,e+s*.114,r+.155,n+a*.055,.066,.066,.066,i))}function jx(t,e,n,i){k(t,e,.283,n,.22,.22,.038,Ct),k(t,e,.162,n,.038,.07,.218,fn),k(t,e,.46,n,.018,.018,.832,fn),k(t,e,.914,n,.04,.433,.16,i),k(t,e,.819,n,.431,.436,.042,Ct),H(t,e,1.01,n,.042,.044,.042,Ht);for(let r of $t)k(t,e,.113,n+r*.315,.055,.074,.14,fn,8),k(t,e,.197,n+r*.315,.112,.112,.042,i,8),d(t,e,.272,n+r*.414,.182,.19,.032,fn)}function Dh(t,e,n){let i=C(t,e,.04,n,-.2);d(i,0,.165,-.08,.225,.36,.043,fn,0,.4),d(i,0,.165,.033,.225,.36,.043,ca,0,-.25),d(i,0,.183,.056,.184,.272,.012,Tr,0,-.25),dt(3,r=>d(i,0,.208+r*.051,.059-r*.013,.114+r*.018,.013,.012,Ct))}ei("bakery","\u9EA6\u7A57\u9762\u5305\u623F",2,2,t=>{fr(t),Ar(t,0,.392,1.54,1.18,1.065,"#ffcf77",fn),un(t,0,1.057,-.198,1.56,.621,1.203,mr);for(let n of $t)d(t,n*.415,1.376,-.198,1.106,.107,1.398,$s,0,0,-n*.66),d(t,n*.415,1.412,-.198,1.109,.072,1.431,tn,0,0,-n*.66),d(t,n*.415,1.378,.534,1.105,.067,.047,Ct,0,0,-n*.66),dt(5,i=>d(t,n*.435,1.432,-.19+i*.257,1.095,.052,.029,"#ff7b45",0,0,-n*.66));hc(t,.505,1.51,-.53),zr(t,-.05,.781,.419,1.625,$s,.268,11);let e=C(t,0,1.088,.515);dt(7,n=>{let i=C(e,n*.119,-n*n*.023,-n*n*.005,0,0,-n*.316),r=.175-Math.abs(n)*.033;k(i,0,0,0,r+n*.009,r-n*.009,.148,Ht,10,0,Yi),k(i,0,0,0,r+.005,r+.005,.075,"#ef9135",10,0,Yi)}),d(t,-.359,.154,.73,.735,.196,.275,ca);for(let n of $t)d(t,-.359,.252,.73+n*.123,.75,.051,.033,fn);dt(5,n=>H(t,-.359+n*.139,.268,.73,.079,.08,.151,Ht)),zs(t,.817,.688)});ei("icecream","\u5F69\u8679\u51B0\u6DC7\u6DCB\u5C4B",2,2,t=>{fr(t,2,2,"#ffe3ca"),Ar(t,0,.285,1.48,1.015,.78,Ah,xs),d(t,0,.812,-.225,1.71,.129,1.23,pr),d(t,0,.886,-.225,1.627,.064,1.14,Gi),k(t,-.056,1.121,-.18,.267,.101,.473,dc);for(let e=0;e<4;e++)k(t,-.056,1+e*.104,-.18,.166+e*.036,.156+e*.036,.051,Ht);k(t,-.056,1.358,-.18,.297,.297,.085,Ht),H(t,-.195,1.521,-.116,.266,.245,.267,pr,1),H(t,.103,1.513,-.25,.26,.231,.262,Os,1),H(t,-.055,1.771,-.195,.267,.239,.268,Ct,1),H(t,.01,1.996,-.189,.104,.098,.105,tn),G(t,.01,2.041,-.189,.077,2.218,-.189,.024,Ea),zr(t,0,.73,.309,1.714,pr,.297,11),d(t,-.245,.19,.533,.973,.307,.33,Os),d(t,-.245,.351,.533,1.012,.058,.389,Gi),dt(4,(e,n)=>H(t,-.244+e*.211,.424,.523,.106,.092,.122,[pr,Ht,Th,Os][n])),Dh(t,.762,.65)});ei("cafe","\u9633\u5149\u9732\u53F0\u5496\u5561\u9986",3,2,t=>{fr(t,3),Ar(t,-.545,.239,1.498,1.018,1.297,mr,Ui),rf(t,-.545,1.003,.239,1.498,1.018,3),Ie(t,-.545,1.29,-.27,1.717,.409,1.227,za,1.356,.639),d(t,-.545,1.7,-.27,1.376,.056,.662,fa),hc(t,-1.013,1.794,-.442),zr(t,-.545,.731,.272,1.64,Ui,.293,11),d(t,-.538,1.288,.313,.388,.183,.105,fn),k(t,-.55,1.414,.371,.218,.15,.251,Gi),k(t,-.55,1.541,.371,.191,.191,.012,Ca),re(t,-.34,1.427,.373,.083,.029,Gi,12),k(t,-.55,1.295,.371,.271,.268,.038,Gi),d(t,.831,.068,-.023,1.099,.067,1.724,ca),dt(10,e=>d(t,.831,.108,-.023+e*.165,1.091,.022,.15,"#e6a972"));for(let e of $t)jx(t,.817,e*.452,e>0?Ht:Ui),d(t,1.395,.22,e*.492,.045,.325,.694,fn),d(t,1.395,.388,e*.492,.069,.034,.725,mr);Dh(t,-.675,.746),zs(t,-1.185,.673,xs)});ei("florist","\u94C3\u5170\u82B1\u94FA",2,2,t=>{fr(t),Ar(t,-.219,.214,1.163,.968,.814,Ah,Ui),Ie(t,-.219,.812,-.27,1.32,.527,1.131,pr,.594,.411),d(t,.621,.318,-.22,.511,.58,1.057,bs),un(t,.621,.604,-.22,.549,.225,1.108,Ui);for(let e of $t)d(t,.624+e*.216,.341,.322,.036,.593,.037,Gi);zr(t,-.228,.664,.247,1.316,Os,.209,7),dt(8,e=>{let n=e*nf/4;H(t,-.216+.193*Math.cos(n),1.053+.193*Math.sin(n),.279,.133,.128,.091,Gi)}),H(t,-.216,1.054,.36,.131,.129,.093,Ht),dt(5,(e,n)=>zs(t,e*.392,.74,[pr,Ht,tn,pr,xs][n]));for(let e of $t)zs(t,.614+e*.165,.469,Ht)});ei("books","\u65E7\u5DF7\u4E66\u5C40",2,2,t=>{fr(t),Ar(t,-.129,.4,1.289,1.207,1.95,"#db7c4d",za);for(let e of[1.027,1.611])rf(t,-.129,e,.4,1.289,1.207,3),d(t,-.129,e+.257,-.2,1.352,.071,1.26,mr);un(t,-.129,1.915,-.2,1.439,.534,1.366,za),Xi(t,-.129,2.081,.495,.135,mr),Xi(t,-.129,2.081,.528,.097,Fd),zr(t,-.13,.712,.425,1.377,za),d(t,.645,1.723,.318,.467,.052,.054,fn),dt(4,(e,n)=>{d(t,.746,1.324+e*.15,.32,.327,.142,.232,[tn,Ui,Ht,xs][n]),d(t,.748,1.324+e*.15,.435,.278,.093,.016,Ct)}),d(t,-.37,.256,.752,.722,.337,.174,fn),dt(9,(e,n)=>d(t,-.369+e*.073,.44,.75,.064,.194+n%3*.025,.16,[Ui,Ht,xs,za][n%4])),zs(t,.761,.693,Ht)});ei("pizzeria","\u67F4\u706B\u62AB\u8428\u5E97",2,2,t=>{fr(t),Ar(t,0,.173,1.616,.914,.95,mr,Ea),Ie(t,0,.937,-.287,1.818,.317,1.114,$s,1.078,.028),hc(t,.516,1.296,-.43),zr(t,0,.685,.2,1.756,tn,.21,11),Xi(t,0,1.07,.268,.335,dc,.076),Xi(t,0,1.07,.318,.289,"#ffdc63"),dt(6,e=>{let n=e*nf/3;Xi(t,.205*Math.cos(n),1.07+.201*Math.sin(n),.354,.062,tn,.019,8)}),Xi(t,0,1.07,.357,.063,$s,.018,8),jx(t,-.511,.548,tn),zs(t,.789,.614)});ei("diner","\u6D77\u98CE\u6C49\u5821\u5C4B",2,2,t=>{fr(t),Ar(t,0,.316,1.61,1.047,.769,Ct,tn);for(let e of $t)k(t,e*.623,.453,.318,.192,.192,.668,bs);dt(3,(e,n)=>d(t,0,.769+e*.083,-.146,1.905,.083,1.497,n===1?Gi:tn)),k(t,0,.95,-.126,.441,.402,.123,Ht),k(t,0,1.063,-.126,.456,.472,.117,Ca),d(t,0,1.126,-.126,.747,.05,.745,Ht,.184),k(t,0,1.175,-.126,.471,.471,.061,al,9),k(t,0,1.244,-.126,.435,.435,.096,tn),H(t,0,1.346,-.126,.509,.254,.504,Ht,1),dt(7,e=>H(t,.313*Math.sin(e*.931),1.541,-.126+.186*Math.cos(e*1.254),.033,.021,.058,Ct)),dt(4,e=>{k(t,e*.307,.187,.686,.035,.064,.289,uc),k(t,e*.307,.342,.686,.123,.123,.075,tn)})});ei("fishmarket","\u6E14\u4EBA\u9C9C\u5E02",3,2,t=>{fr(t,3,2,"#d7d8ca"),Ar(t,-.755,.229,1.225,1.04,.774,Os,fa),un(t,-.755,.759,-.29,1.381,.565,1.231,fa);for(let e of $t)G(t,-.755,1.346,.359,-.755+e*.682,.765,.359,.073,Ct);d(t,.645,.691,-.25,1.626,.085,1.31,za),dt(9,(e,n)=>d(t,.647+e*.171,.785,-.257,.168,.054,1.434,n%2?Ct:fa,0,.155));for(let e of $t)d(t,1.315,.349,-.24+e*.535,.084,.677,.084,fn);dt(3,e=>{d(t,.64+e*.477,.187,.441,.46,.293,.436,ca),d(t,.64+e*.477,.333,.441,.432,.053,.403,bs),dt(3,(n,i)=>H(t,.64+e*.477+n*.124,.397,.45,.056,.045,.17,i%2?uc:Fd))}),H(t,-.77,1.013,.396,.329,.165,.073,bs),k(t,-1.124,1.027,.398,.15,.017,.184,bs,3,0,Yi),Xi(t,-.61,1.034,.461,.034,Tr,.031,8),dt(2,e=>Bd(t,-.779+e*.421,.628,tn))});ei("boutique","\u73AB\u7470\u88C1\u7F1D\u94FA",2,2,t=>{fr(t),Ar(t,0,.324,1.558,1.101,1.429,Ah,xs),rf(t,0,1.059,.324,1.558,1.101,3),d(t,0,1.372,-.226,1.713,.091,1.247,Ct),Ie(t,0,1.418,-.226,1.768,.609,1.291,za,1.313,.751),d(t,0,2.038,-.226,1.358,.067,.801,Tr);for(let e of $t)d(t,e*.428,1.584,.313,.389,.364,.239,Ct),At(t,e*.428,1.585,.432,.234,.226),un(t,e*.428,1.758,.319,.459,.166,.335,xs),zs(t,e*.754,.673,pr);zr(t,0,.741,.36,1.799,pr,.262,13),d(t,-.249,.836,.386,.689,.214,.074,xs);for(let e of $t)k(t,-.25+e*.11,.85,.456,.115,.028,.191,Ah,6,0,e===1?-Yi:Yi);H(t,-.25,.851,.466,.079,.081,.05,Ht)});ei("fruit","\u9C9C\u679C\u5546\u5E97",2,2,t=>{fr(t),Ar(t,0,.13,1.59,.969,.829,"#fff09b",Ea),Ie(t,0,.809,-.354,1.788,.285,1.19,Ea,1.038,.64),zr(t,0,.733,.17,1.765,al,.321,11),H(t,0,1.256,-.163,.417,.405,.42,"#ff951c",1),G(t,0,1.598,-.162,.061,1.793,-.162,.048,fn),H(t,.197,1.711,-.167,.221,.066,.104,Ea),dt(4,(e,n)=>{d(t,e*.419,.12,.506,.4,.181,.369,fn),Bd(t,e*.419,.49,[tn,al,Ht,xs][n],.212)}),Bd(t,-.571,.797,Ht)});ei("musicshop","\u7559\u58F0\u5531\u7247\u884C",2,2,t=>{fr(t),Ar(t,0,.304,1.482,1.059,1.29,"#e5a88c",Tr),rf(t,0,1.002,.304,1.482,1.059,3,mr),d(t,0,1.324,-.227,1.675,.16,1.274,Tr),d(t,0,1.407,-.227,1.72,.062,1.29,Ht),d(t,-.104,1.535,-.174,.826,.21,.677,fn),k(t,-.104,1.662,-.17,.295,.295,.036,Tr,24),k(t,-.104,1.691,-.17,.094,.094,.029,tn),G(t,-.364,1.66,-.415,-.364,2.005,-.415,.089,Ht);let e=C(t,-.36,1.993,-.404,.871,.94);k(e,0,.152,0,.111,.047,.34,dc),k(e,0,.463,0,.381,.104,.39,Ht),k(e,0,.664,0,.323,.321,.015,dc),k(e,0,.677,0,.142,.142,.015,Ca),zr(t,0,.761,.336,1.683,Tr,.268);for(let n of $t)Xi(t,n*.565,.837,.377,.147,Tr),Xi(t,n*.565,.837,.415,.051,tn),zs(t,n*.781,.684,Ht)});function Zx(t,e,n,i,r,a){let s=C(t,e,n,i);s.scale.setScalar(a);for(let o of $t)re(s,o*1.62,0,0,1,.169,Tr,16),Xi(s,o*1.62,0,0,.19,uc,.16,8),G(s,o*1.62,0,0,o*.617,1.56,0,.18,r),G(s,0,.097,0,o*.617,1.56,0,.18,r);d(s,0,1.49,0,1.32,.186,.18,r),d(s,-.82,.066,0,1.67,.166,.17,r),d(s,-.679,1.637,0,.983,.3,.31,Tr),d(s,.671,1.852,0,.234,.606,.19,r),d(s,.734,2.17,0,.795,.195,.18,Tr)}ei("bikes","\u5355\u8F66\u5DE5\u574A",2,2,t=>{fr(t),d(t,0,.451,-.251,1.67,.87,1.107,"#eebf7e"),d(t,0,.941,-.252,1.82,.174,1.302,Ui,0,.141),d(t,0,1.002,-.252,1.842,.052,1.318,Os,0,.141),At(t,.835,.424,-.243,.589,.326,Yi),Qe(t,.526,.043,.302,.344,.596,0,Ui),d(t,-.231,.411,.312,.961,.746,.066,Ct),d(t,-.231,.391,.353,.898,.69,.034,Tr),dt(3,e=>d(t,-.231,.637+e*.055,.393,.929,.048,.038,uc)),Zx(t,-.211,.22,.731,Ht,.151),d(t,0,1.149,.012,1.183,.241,.119,fn),Zx(t,0,1.319,.079,tn,.206),Dh(t,.761,.728)});ei("sweets","\u7CD6\u971C\u5C0F\u5C4B",2,2,t=>{fr(t),Ar(t,0,.271,1.374,.958,.817,ca,xs),un(t,0,.812,-.208,1.425,.849,.987,fn);for(let e of $t)d(t,e*.394,1.231,-.219,1.237,.159,1.253,pr,0,0,-e*.875),dt(6,n=>H(t,e*.805,.799,-.216+n*.216,.11,.125,.126,Gi)),dt(6,(n,i)=>H(t,e*(.423+n*.152),1.303-n*.18,.429,.121,.126,.085,i%2?Gi:tn)),k(t,e*.741,.403,.683,.029,.029,.737,fn,8),Xi(t,e*.741,.86,.683,.174,Os),Xi(t,e*.741,.86,.717,.108,Gi),Xi(t,e*.741,.86,.749,.055,pr);zr(t,0,.727,.3,1.303,pr),Xi(t,0,1.178,.361,.211,Gi),Xi(t,0,1.178,.41,.159,bs),dt(5,(e,n)=>H(t,0,1.692,-.228+e*.234,.132,.138,.123,[Ht,Os,pr,xs,Os][n]))});ei("tea","\u9752\u7AF9\u8336\u5BEE",2,2,t=>{fr(t,2,2,"#e0d3b5"),Ar(t,0,.382,1.43,1.117,1.255,Ct,fn),rf(t,0,1.016,.382,1.43,1.117,3,fn);for(let e of $t)d(t,e*.665,.719,.421,.085,1.356,.102,fn),k(t,e*.519,.539,.622,.111,.111,.214,tn,8),k(t,e*.519,.549,.622,.063,.063,.368,Ht,8),k(t,e*.519,.359,.622,.022,.021,.151,tn,8),zs(t,e*.767,.782);for(let e of[.684,1.279])Ie(t,0,e,-.082,1.885,.134,1.792,za,1.412,1.202),d(t,0,e+.015,-.082,1.873,.043,1.785,Ui),dt(11,n=>G(t,n*.154,e+.021,.797,n*.128,e+.16,.516,.036,fa));Ie(t,0,1.389,-.082,1.509,.273,1.301,Ui,.931,.014),d(t,0,1.667,-.082,1.277,.077,.089,za),d(t,0,.782,.732,.451,.205,.047,fn),H(t,0,.795,.768,.129,.053,.036,al)});ei("toys","\u79EF\u6728\u73A9\u5177\u57CE",2,2,t=>{fr(t),Ar(t,0,.274,1.567,1.079,.872,Ht,tn),d(t,0,.891,-.247,1.761,.093,1.231,fa);for(let e of $t)k(t,e*.55,1.162,.073,.257,.257,.473,e===1?pr:fa,8),k(t,e*.55,1.611,.073,.019,.334,.493,tn,8),H(t,e*.55,1.887,.073,.063,.067,.063,Ht),k(t,e*.551,.135,.687,.132,.132,.22,fa,8),d(t,e*.551,.285,.687,.123,.115,.192,tn);d(t,0,1.115,-.3,1.155,.446,.634,mr),dt(4,(e,n)=>d(t,e*.318,1.396,-.3,.197,.172,.633,n%2?tn:Ht)),H(t,0,1.589,-.163,.376,.36,.323,"#b6683d",1);for(let e of $t)H(t,e*.269,1.852,-.203,.133,.131,.118,ca),H(t,e*.133,1.621,.106,.043,.06,.051,Tr);H(t,0,1.481,.15,.165,.124,.092,mr),H(t,0,1.513,.232,.066,.044,.057,Ca),zr(t,0,.762,.301,1.622,fa)});ei("surf","\u6D6A\u82B1\u51B2\u6D6A\u5C4B",2,2,t=>{fr(t,2,2,"#ebc38b"),Ar(t,-.171,.214,1.198,.947,.947,Os,fa),d(t,-.183,.978,-.268,1.449,.122,1.191,Ht,0,-.207),dt(9,e=>d(t,-.187+e*.165,1.037,-.265,.038,.039,1.218,Ct,0,-.207)),dt(3,(e,n)=>{let i=C(t,.629+e*.151,.712,.021+e*.381,.665,-.123,-.115);H(i,0,0,0,.184,.713,.048,[tn,Ht,Ui][n],1),d(i,0,0,.049,.039,1.029,.012,Gi),d(i,0,-.298,.047,.294,.094,.016,Gi)}),re(t,-.407,.865,.273,.178,.057,tn,16),dt(4,e=>d(t,-.407+.178*Math.sin(e*Yi),.865+.178*Math.cos(e*Yi),.279,.119,.129,.119,Ct)),Dh(t,-.61,.672)});ei("hotel","\u851A\u84DD\u6E7E\u5927\u9152\u5E97",3,2,t=>{fr(t,3),Ar(t,0,.253,2.567,1.031,2.707,"#ffdea4",Ui);for(let e of[1.017,1.631,2.245])rf(t,0,e,.253,2.567,1.031,5),d(t,0,e+.253,-.262,2.644,.09,1.101,Ct),dt(3,n=>{d(t,n*.956,e-.219,.38,.555,.072,.267,Ct),d(t,n*.956,e-.057,.491,.541,.066,.042,Ui),dt(4,i=>d(t,n*.956+i*.133,e-.133,.486,.033,.123,.036,Ct))});Ie(t,0,2.615,-.262,2.832,.543,1.292,fa,2.234,.704),d(t,0,3.155,-.262,2.29,.058,.765,Ui),dt(3,e=>{d(t,e*.697,2.805,.311,.412,.321,.257,Ct),At(t,e*.697,2.793,.447,.29,.213),un(t,e*.697,2.946,.301,.49,.188,.337,Ui)}),d(t,.73,.669,.528,.899,.121,.519,Ui),d(t,.73,.617,.528,.927,.043,.548,Ht);for(let e of $t)k(t,.73+e*.377,.34,.738,.038,.038,.569,Ht,8),zs(t,e*1.273,.623,pr);k(t,0,3.534,-.231,.019,.019,.779,Ht,8),d(t,.26,3.767,-.231,.519,.226,.033,tn),zr(t,-.55,.713,.279,1.493,Ui)});ei("market","\u5F69\u7BF7\u5927\u96C6\u5E02",3,3,t=>{fr(t,3,3),d(t,0,.642,-.568,2.554,1.226,1.34,mr);for(let e of $t){let n=e*.63;un(t,n,1.248,-.57,1.397,.459,1.546,bs);for(let i of $t)dt(6,r=>G(t,n,1.739,-.57+r*.296,n+i*.714,1.243,-.57+r*.296,.062,Ui)),d(t,n+i*.549,.688,.14,.131,1.27,.169,Ui);d(t,n,.671,.103,.982,1.156,.066,Tr),Xi(t,n,1.404,.241,.121,Ht),At(t,e*1.279,.762,-.592,.976,.641,Yi*e,Ui)}d(t,0,1.236,-.57,2.789,.093,1.556,Ui),dt(3,(e,n)=>{let i=e*.933,r=[tn,Ea,Ht][n];zr(t,i,.848,.419,.873,r,.616,7);for(let a of $t)d(t,i+a*.378,.419,.924,.053,.771,.052,fn);d(t,i,.212,1.007,.855,.352,.379,ca),d(t,i,.359,1.007,.905,.064,.419,r);for(let a of $t)Bd(t,i+a*.206,1.024,a===1?r:al,.397)}),dt(6,(e,n)=>d(t,e*.44,1.179,.288,.128,.308,.055,[tn,al,Ht][n%3]))});ei("lodge","\u96EA\u677E\u65C5\u9986",3,2,t=>{xt(t,-.31,.633,.524,.716),d(t,-.311,.719,-.205,1.895,1.398,1.146,fn),dt(9,e=>d(t,-.311,.691+e*.146,-.205,1.916,.092,1.164,ca)),rf(t,-.311,1.067,.389,1.897,1.139,3),Qe(t,-.311,.027,.382,.346,.629,0,Ca),un(t,-.311,1.378,-.205,1.928,.67,1.169,mr);for(let e of $t)d(t,-.311+e*.534,1.696,-.205,1.373,.156,1.522,$s,0,0,-e*.601),d(t,-.311+e*.534,1.789,-.205,1.371,.062,1.495,tn,0,0,-e*.601),At(t,-.311+e*.591,.416,.397,.369,.363),G(t,-.311,2.054,.395,-.311+e*.77,1.428,.395,.076,fn),Ae(t,1.039,0,e*.412,e===1?1.064:1.283,1),wt(t,-.31+e*.821,0,.717,.186);d(t,-.311,.794,.532,1.931,.103,.301,mr),dt(12,e=>d(t,-.311+e*.159,.918,.666,.085,.237,.048,fn)),d(t,-.311,1.029,.666,1.933,.055,.083,Ca),hc(t,-.873,1.891,-.545,uc)});function Hd(t,e,n,i,r,a,s,o=.812){d(t,e,o*.5,n,i,o,r,a),d(t,e,.095,n,i+.041,.167,r+.041,mr),un(t,e,o-.018,n,i+.131,.483,r+.164,s),Qe(t,e,.028,n+r*.5,.324,.522,0,fn);for(let l of $t)At(t,e+l*i*.31,o*.512,n+r*.5,.235,.272),At(t,e+l*i*.5,o*.512,n,.333,.297,Yi*l),d(t,e+l*(i*.5-.027),o*.502,n+r*.5,.08,o,.069,Ct),G(t,e,o+.488,n+r*.5+.086,e+l*(i*.5+.095),o-.042,n+r*.5+.086,.051,Ct);Xi(t,e,o+.171,n+r*.5+.091,.119,Ct),Xi(t,e,o+.171,n+r*.5+.121,.085,Fd),xt(t,e,.5*(1+n+r*.5),.472,1-n-r*.5)}function wh(t,e,n,i){dt(5,r=>d(t,e+r*i/4,.161,n,.074,.322,.074,Ct));for(let r of[.112,.266])d(t,e,r,n,i,.059,.051,mr)}ei("farmglass","\u6668\u9732\u6E29\u5BA4",2,2,t=>{xt(t,0,0,1.779,1.825);for(let e of $t){let n=e*.412;d(t,n,.351,-.23,.787,.635,1.13,bs),d(t,n,.119,-.23,.814,.188,1.16,Ea),un(t,n,.651,-.23,.845,.345,1.172,"#b5efeb");for(let i of $t)dt(5,r=>{let a=-.229+r*.291;d(t,n+i*.411,.423,a,.045,.548,.045,Ct),G(t,n+i*.417,.675,a,n,1.026,a,.047,Ct)}),At(t,n+i*.173,.439,.356,.283,.439,0,Ct,bs,!1);d(t,n,1.018,-.23,.051,.059,1.229,Ea),d(t,n,.084,.666,.695,.137,.432,ca);for(let i of $t)dt(3,(r,a)=>Qt(t,n+r*.202,.149,.66+i*.088,[tn,Ht,pr][a],.109))}});ei("barn","\u7EA2\u5C4B\u9876\u8C37\u4ED3",3,2,t=>{xt(t,-.34,.627,1.214,.746);let e=C(t,-.348,0,-.237);d(e,0,.496,0,1.608,.992,1.167,$s),Ie(e,0,.976,0,1.611,.584,1.169,tn,.985,1.169),un(e,0,1.541,0,.994,.271,1.171,tn),dt(12,n=>d(e,n*.132,.51,.585,.026,.968,.019,tn)),d(e,0,.409,.62,.907,.808,.059,Ct),d(e,0,.392,.654,.827,.781,.032,tn);for(let n of $t){let i=n*.21;for(let r of $t)G(e,i-r*.183,.036,.68,i+r*.183,.75,.68,.045,Ct);d(e,n*.765,.497,.573,.103,1.009,.113,Ct),d(e,n*.667,1.267,0,.754,.091,1.411,za,0,0,-n*1.063),d(e,n*.241,1.709,0,.647,.099,1.426,za,0,0,-n*.486),G(e,n*.844,.953,.722,n*.503,1.577,.722,.067,Ct),G(e,n*.503,1.577,.722,0,1.839,.722,.067,Ct),dt(2,r=>At(e,n*.809,.568,r*.538,.321,.337,n*Yi))}d(e,0,.405,.683,.046,.804,.038,Ct),d(e,0,.973,.607,1.697,.083,.078,Ct),At(e,0,1.283,.593,.391,.369),k(t,.909,.981,-.332,.407,.407,1.962,mr,16),dt(5,n=>k(t,.909,.996+n*.452,-.332,.425,.425,.057,$s,16)),H(t,.909,1.957,-.332,.449,.383,.447,fa,1),k(t,.909,1.97,-.332,.444,.444,.098,za,16);for(let n of $t)Xi(t,.879+n*.202,.2,.543,.201,Ht,.431,10);Xi(t,.879,.536,.543,.201,"#ffcf57",.425,10),wh(t,.977,.873,.849)});ei("dairy","\u767D\u4E91\u5976\u725B\u573A",3,2,t=>{Hd(t,-.575,-.237,1.414,1.074,Ct,fa,.929);for(let n of $t){let i=-.369+n*.284;k(t,.52,.462,i,.268,.268,.852,Gi),k(t,.52,.916,i,.126,.268,.139,Gi),k(t,.52,1.042,i,.136,.136,.125,fa),k(t,.52,.654,i,.274,.274,.189,bs)}wh(t,.66,.826,1.447);let e=C(t,.721,.023,.346,-.281);d(e,0,.242,0,.512,.281,.258,Gi);for(let n of $t){for(let i of $t)d(e,n*.183,.089,i*.081,.088,.176,.09,Ca);H(e,n*.116,.284,.128,.091,.101,.025,Tr),d(e,.253,.425,n*.15,.108,.065,.111,Ca)}d(e,.262,.368,0,.214,.24,.241,Ct),d(e,.364,.343,0,.098,.12,.222,pr),H(e,.333,.419,.117,.021,.023,.026,Tr),Ae(t,1.112,0,-.545,.901),wt(t,-1.145,0,.579,.233)});ei("orchard","\u7EA2\u82F9\u679C\u679C\u56ED",3,3,t=>{Hd(t,-.647,-.771,1.237,.943,"#ffc875",tn),xt(t,-.633,1.151,.482,.673),zr(t,-.647,.713,-.269,1.176,Ea,.285,7);let e=(n,i,r)=>{k(t,n,r*.346,i,.058,.081,r*.691,fn,8),H(t,n,r*.753,i,.396,.42,.41,Ea),H(t,n-.091,r*.912,i-.065,.318,.262,.308,al),dt(7,a=>H(t,n+.361*Math.sin(a*1.87),r*.79+Math.sin(a*4)*.191,i+.361*Math.cos(a*1.87),.07,.075,.069,tn))};dt(3,(n,i)=>e(.978,n*.923,1.131+i%2*.215)),e(.189,-.951,1.472),e(.191,.14,1.172),e(-1.065,.636,1.03),dt(2,n=>Bd(t,.169,.738+n*.299,tn)),wh(t,.63,1.377,1.387),wh(t,-1.104,1.377,.543)});ei("millhouse","\u6EAA\u6D41\u78E8\u574A",3,2,t=>{Hd(t,-.494,-.193,1.511,1.089,mr,$s,1.154),hc(t,-.856,1.528,-.467),d(t,-.494,.81,.376,1.521,.094,.073,fn),xt(t,.808,0,1.008,1.966,bs,.043);for(let n of $t)d(t,.817+n*.507,.088,0,.086,.169,1.962,uc);k(t,.567,.659,.02,.081,.081,.781,Ca,10,0,Yi);let e=Be(C(t,.779,.659,.022),"x",.394);for(let n of $t)re(e,n*.156,0,0,.544,.046,fn,24,0,Yi),dt(5,i=>d(e,n*.156,0,0,.045,1.107,.063,ca,0,i*nf/5));dt(16,n=>d(e,0,.559*Math.sin(n*nf/8),.559*Math.cos(n*nf/8),.45,.054,.113,fn,0,-n*nf/8)),k(e,.212,0,0,.12,.12,.078,Ht,8,0,Yi),wt(t,-1.067,0,.673,.229)});ei("vineyard","\u5C71\u9E93\u8461\u8404\u5E84\u56ED",3,3,t=>{Hd(t,-.607,-.824,1.347,.939,mr,Th,1.208),xt(t,-.607,1.218,.497,.531),zr(t,-.607,.831,-.328,1.418,Th),hc(t,-.977,1.591,-.923);for(let e of[.287,1.038])xt(t,e,.234,.556,2.332,"#a76f42"),d(t,e,.43,.111,.092,.083,2.436,fn),dt(5,(n,i)=>{let r=.14+n*.503;d(t,e,.266,r,.088,.538,.079,fn),H(t,e,.522,r,.269,.201,.353,i%2?Ea:al);for(let a of $t)H(t,e+a*.14,.398,r+.178,.105,.152,.093,Th)});dt(3,e=>{let n=.57+e*.465;k(t,-1.103,.241,n,.202,.202,.464,ca,10);for(let i of $t)k(t,-1.103,.244+i*.15,n,.211,.211,.046,Ca,10)})});ei("apiary","\u91D1\u871C\u8702\u573A",3,2,t=>{Hd(t,-.673,-.263,1.213,.965,"#ffd25e",dc),dt(5,(e,n)=>Qt(t,-1.21+e*.05,.026,.539+e*.149,n%2?Ht:Gi,.132));for(let e of $t)dt(2,(n,i)=>{let r=.735+n*.723,a=e*.416;d(t,r,.103,a,.52,.199,.472,fn),dt(3,(s,o)=>d(t,r,.386+s*.151,a,.496,.132,.452,o%2?Ct:Ht)),Ie(t,r,.59,a,.639,.19,.582,i?dc:Ea,.203,.161),d(t,r,.251,a+.228,.207,.055,.084,Ca),d(t,r,.217,a+.281,.278,.034,.184,ca)});d(t,-.681,.936,.304,.069,.19,.231,fn);for(let e of $t)H(t,-.681+e*.115,1.097,.37,.131,.151,.049,Gi);k(t,-.68,.967,.409,.134,.134,.295,Ht,10,0,Yi),k(t,-.68,.967,.41,.14,.14,.081,Ca,10,0,Yi)});var H9=[["hall","\u5E02\u653F\u5385",3,3],["school","\u5411\u9633\u5C0F\u5B66",3,3],["fire","\u6D88\u9632\u7AD9",3,2],["police","\u8B66\u5BDF\u5C40",2,2],["hospital","\u6D77\u6E7E\u533B\u9662",3,3],["clinic","\u5BB6\u5EAD\u8BCA\u6240",2,2],["library","\u7EA2\u7816\u56FE\u4E66\u9986",3,2],["post","\u90AE\u653F\u5C40",2,2],["kindergarten","\u5F69\u8679\u5E7C\u513F\u56ED",3,2],["college","\u5E38\u9752\u85E4\u5B66\u9662",4,3],["museum","\u81EA\u7136\u535A\u7269\u9986",3,3],["gallery","\u73B0\u4EE3\u7F8E\u672F\u9986",3,2],["theater","\u7687\u5BB6\u5267\u9662",3,2],["cinema","\u661F\u5149\u5F71\u9662",2,2],["music","\u97F3\u4E50\u6559\u5BA4",2,2],["station","\u4E2D\u592E\u706B\u8F66\u7AD9",4,3],["bus","\u516C\u4EA4\u603B\u7AD9",3,2],["court","\u5730\u65B9\u6CD5\u9662",3,2],["bank","\u5C0F\u9547\u94F6\u884C",2,2],["bath","\u6E29\u6CC9\u6D74\u573A",3,2],["pool","\u9732\u5929\u6CF3\u6C60",3,3],["gym","\u4F53\u80B2\u9986",3,2],["waterworks","\u4F9B\u6C34\u7AD9",2,2],["recycle","\u8D44\u6E90\u56DE\u6536\u7AD9",3,2],["power","\u592A\u9633\u80FD\u7535\u7AD9",3,2],["radio","\u5E7F\u64AD\u7535\u53F0",2,2]],me="#fff4d9",Wi="#fffdf6",Zt="#ffb73c",ti="#258aa0",Gt="#344766",nr="#456782",N9="#344156",di="#ec5641",pc="#b33932",Pa="#b43354",wr="#ca674e",da="#ffd08a",ua="#2f6082",sl="#74cddd",Kx="#b8eced",_s="#22969b",Xr="#d7c6ad",ol="#c89678",Vi="#8e4932",V9="#7ca770",ll="#59ae65",Do="#ffcf42",e5="#233449",ht=Math.PI/2,Nt=[-1,1],t5=H9.map(([t,e,n,i])=>({id:t,name:e,w:n,d:i,build(r){O9(r,t,n,i)}}));function O9(t,e,n,i){let r=(...c)=>d(t,...c),a=(...c)=>k(t,...c),s=(...c)=>G(t,...c),o=(c,M,S,y,I,N=16)=>a(c,M,S,y,y,.035,I,N,ht),l=(c,M,S,y,I)=>H(t,c,M,S,y,y,y,I),f=(c="#ead6b8")=>xt(t,0,0,n-.09,i-.09,c,.032),u=c=>Nt.forEach(c),h=(c,M,S)=>{for(let y=0;y<c;y++)S((y-(c-1)*.5)*M,y)};function p(c,M,S,y=.36,I=.165,N=3){for(let z=0;z<N;z++)r(c,.034+(z+.5)*I/N,M+y*(N-z)/(N*2),S-.074*z,I/N,y*(N-z)/N,z===N-1?me:Xr)}function m(c,M,S,y,I,N,z=me,ee=Xr){r(c,.02+I/2,M,S,I,y,N),r(c,.075,M,S+.044,.116,y+.044,ee),r(c,I-.036,M,S+.085,.09,y+.085,z)}function _(c,M,S,y,I,N,z,ee=y*.52,W=.05){r(c,M+.022,S,y,.058,I,Gt),Ie(t,c,M+.048,S,y,N,I,z,ee,W),r(c,M+.054+N,S,ee+.028,.04,W+.028,z)}function g(c,M,S,y,I,N=.225,z=.32,ee=0,W=me,ye=ua,we=!0){h(y,I,Pe=>At(t,c+Pe*Math.cos(ee),M,S-Pe*Math.sin(ee),N,z,ee,W,ye,we))}function b(c,M,S,y,I,N=1){let z=S/I,ee=y/N;for(let W=0;W<N;W++)h(I,z,ye=>{let we=ee*(W+.54),Pe=z*.6,it=Math.min(.61,ee*.49);r(c+ye,we,M-.01,Pe+.044,it+.06,.032,me),r(c+ye,we,M-.027,Pe,it,.022,ua),r(c+ye,we-it*.5,M-.036,Pe+.082,.042,.07,me)})}function x(c,M,S,y,I,N=5,z=0,ee=me){let W=C(t,c,M,S,z);d(W,0,0,.008,y,I,.03,ua),d(W,0,-I*.13,.024,y,I*.69,.015,sl),d(W,0,-I*.53,.028,y+.045,.036,.07,ee);for(let ye=0;ye<=N;ye++)d(W,y*(ye/N-.5),0,.039,.036,I,.034,ee)}function v(c,M,S,y=.25,I=.43,N=me,z=ua,ee=0){let W=C(t,c,M,S,ee);k(W,0,I-y/2,0,y/2,y/2,.046,N,12,ht),d(W,0,(I-y/2)/2,0,y,I-y/2,.046,N),k(W,0,I-y/2,.012,y/2-.03,y/2-.03,.04,z,12,ht),d(W,0,(I-y/2)/2+.012,.013,y-.06,I-y/2-.018,.04,z),d(W,0,I-y/2,.035,y,.023,.021,N),d(W,0,I/2,.036,.021,I-.03,.021,N),d(W,0,.012,.027,y+.03,.034,.066,N)}function D(c,M,S,y,I=0){let N=C(t,c,M,S,I);[Gt,Zt,"#fff2c1"].forEach((z,ee)=>k(N,0,0,.018*ee,y*(1-ee*.1),y*(1-ee*.1),.04,z,24,ht));for(let z=0;z<12;z++){let ee=z*Math.PI/6;d(N,.67*y*Math.sin(ee),.67*y*Math.cos(ee),.061,.087*y,(z%3?.12:.19)*y,.016,Gt,0,0,-ee)}G(N,0,0,.07,.45*y,.39*y,.07,y*.103,Gt),G(N,0,0,.07,-.38*y,.1*y,.07,y*.123,Gt),k(N,0,0,.084,.1*y,.1*y,.02,Zt,10,ht)}function A(c,M,S,y,I,N=4,z=.056,ee=me){h(N,y/(N-1),W=>{a(c+W,M+I/2,S,z*.84,z,I,ee,10);for(let ye of[!1,!0])r(c+W,M+(ye?I-.035:.035),S,z*2.6,.07,z*2.6,ee),a(c+W,M+(ye?I-.09:.09),S,z*1.13,z*1.13,.044,ee,10)})}function B(c,M,S,y,I,N,z=da,ee=ti){un(t,c,M,S,y,I,N,z),r(c,M,S,y+.05,.069,N+.05,me);for(let W of Nt)s(c+W*(y/2+.025),M,S,c,M+I+.023,S,.053,ee,N+.075)}function R(c,M,S,y=.72,I=di){a(c,M+y*.5,S,.013,.021,y,me,8),l(c,M+y,S,.036,Zt),r(c+y*.147,M+y*.843,S,y*.29,y*.195,.025,I,-.16),r(c+y*.36,M+y*.793,S,y*.155,y*.17,.022,I,.3)}function F(c,M,S,y=.155){r(c,M,S,y*2,y*.67,.062,di),r(c,M,S,y*.67,y*2,.061,di)}function V(c,M,S=1,y=2){r(c,.067,M,.31,.092,.31,me),r(c,.118,M,.265,.024,.265,Vi),Ae(t,c,.121,M,S,y)}function w(c,M,S=.54){r(c,.085,M,S,.115,.23,Xr),h(3,S*.28,(y,I)=>{wt(t,c+y,.12,M,.113,I%2?ll:V9),Qt(t,c+y,.227,M+.037,I%2?Do:di,.067)})}switch(e){case"hall":{f("#eedab6"),xt(t,0,1.273,1.29,.428,"#dcad86",.041),xt(t,0,1.273,1.16,.401,me,.047),m(0,-.27,2.51,1.29,1.27,da,me,ol),b(0,-.915,.967,1.27,3,2),r(0,.694,-.27,2.57,.076,1.354,me),_(0,1.27,-.27,1.463,1.37,.393,ti,.965,.107),u(c=>{let M=.909*c;m(M,-.2,.79,1.61,1.36,"#ffcf86",me,ol),b(M,-1.005,.724,1.36,2,2),_(M,1.36,-.2,.916,1.72,.418,"#197d91",.203,1.03),r(M,.704,-.2,.835,.084,1.655,me);for(let S of Nt)r(M+S*.343,.72,.605,.078,1.18,.072,me);for(let S of[.18,.778])h(2,.29,y=>v(M+y,S,.606,.23,.426)),g(c*1.304,S+.217,-.2,4,.389,.226,.377,c*ht);r(M,1.617,.422,.259,.212,.171,me),At(t,M,1.614,.508,.168,.161,0,me,ua,!1),B(M,1.72,.422,.291,.113,.214,me,Gt),r(M,1.796,-.653,.15,.473,.174,wr),r(M,2.037,-.653,.199,.063,.217,me),r(M,2.074,-.653,.131,.015,.149,Gt),V(c*1.195,.954,1.055),w(c*.834,1.292,.548),a(c*.735,.446,.89,.018,.033,.803,Gt,8),a(c*.735,.834,.89,.076,.036,.066,Zt,8),l(c*.735,.924,.89,.091,"#fff09d")}),p(0,.61,1.39,.537,.205,4),r(0,.129,.485,1.27,.21,.399,Xr),r(0,.811,.466,.934,1.197,.27,me),v(0,.234,.604,.503,.715,Zt,Vi),g(0,1.148,.604,3,.251,.19,.243),A(0,.22,.822,1.047,1.173,4,.061),r(0,1.365,.704,1.294,.126,.473,ol),r(0,1.376,.711,1.303,.083,.497,me),B(0,1.441,.641,1.332,.333,.708,da,ti),o(0,1.565,1.012,.106,me),o(0,1.565,1.04,.078,Zt,8),r(0,1.988,-.048,.765,.983,.765,"#ffda97"),r(0,1.784,-.048,.857,.107,.857,me);for(let c of Nt)for(let M of Nt)r(c*.361,2.132,-.048+M*.361,.079,.651,.079,me);for(let c=0;c<4;c++)D(.387*Math.sin(ht*c),2.122,-.048+.387*Math.cos(ht*c),.271,ht*c);r(0,2.435,-.048,.842,.088,.842,me),r(0,2.502,-.048,.896,.065,.896,Zt),_(0,2.517,-.048,.929,.929,.358,ti,.471,.471),a(0,2.959,-.048,.274,.285,.074,Zt,8),a(0,3.098,-.048,.211,.221,.226,Gt,8);for(let c=0;c<8;c++)a(.207*Math.cos(c*ht/2),3.098,-.048+.207*Math.sin(c*ht/2),.027,.029,.25,me,6);a(0,3.229,-.048,.273,.27,.056,me,8),a(0,3.423,-.048,.046,.316,.342,ti,8),l(0,3.62,-.048,.072,Zt),R(0,3.627,-.048,.578);break}case"school":{f("#ead7ae"),m(0,-.467,2.611,1.111,1.282,"#ffdc92",me,wr),b(0,-1.023,2.494,1.28,6,2),r(0,.701,-.467,2.649,.076,1.156,wr),_(0,1.28,-.467,2.803,1.269,.422,di,1.885,.034),u(c=>{for(let M of[.408,.992])g(.885*c,M,.089,3,.278,.215,.346),g(1.306*c,M,-.467,3,.313,.209,.346,c*ht);r(c*1.243,.661,.087,.101,1.232,.102,wr),Ae(t,c*1.077,.032,.534,.857,0),w(c*1.097,1.192,.641)}),m(0,.084,.857,.684,1.575,wr),B(0,1.561,.04,1.035,.377,.962,me,pc),D(0,1.311,.428,.227),x(0,.849,.428,.68,.195,4),Qe(t,0,.166,.427,.4,.495,0,_s),r(0,.692,.541,.729,.092,.36,me),p(0,.438,.923,.335,.132),R(0,1.952,.022,.707);for(let c=0;c<3;c++)r(0,.046,.913+.235*c,.657,.036,.201,me);u(c=>h(6,.119,(M,S)=>{let y=c*(.862+M);r(y,.193,1.393,.067,.322,.064,me),a(y,.388,1.393,0,.05,.08,S%2?di:Do,4),S||r(c*.863,.221,1.371,.724,.05,.05,wr)}));break}case"fire":{f(),m(-.36,-.202,1.902,1.306,1.305,di,me,Gt),b(-.36,-.855,1.781,1.289,4,2),b(.925,-.854,.71,2.091,2,3);for(let c of[.451,1.074])g(-1.313,c,-.202,3,.368,.231,.329,-ht);r(-.36,.884,-.202,1.963,.061,1.371,me),_(-.36,1.305,-.202,2.03,1.431,.213,pc,1.639,.992),h(3,.592,(c,M)=>{let S=c-.36;r(S,.438,.46,.529,.76,.062,me),r(S,.42,.484,.46,.745,.042,Gt);for(let y=0;y<7;y++)r(S,.113+y*.094,.506,.411,.082,.032,y===4?ua:"#d74937");h(3,.136,y=>r(S+y,.489,.532,.115,.079,.02,sl)),r(S,.046,.75,.092,.032,.283,Do),g(S,1.079,.451,2,.236,.193,.231)}),m(.925,-.193,.79,1.322,2.125,wr);for(let c=0;c<3;c++)g(1.32,.383+c*.53,-.184,3,.404,.218,.323,ht),c>0&&g(.925,.383+c*.53,.469,2,.309,.213,.321);Qe(t,.925,.09,.469,.335,.497,0,Gt),r(.925,.649,.529,.704,.084,.271,me),r(.925,1.731,-.193,.932,.104,1.448,me),x(.925,1.924,.473,.699,.208,4),x(1.326,1.924,-.192,1.246,.208,6,ht),_(.925,2.121,-.193,.974,1.467,.326,di,.11,.696),a(.925,2.553,.062,.087,.097,.119,Zt,10),l(.925,2.633,.062,.085,di);for(let c of[-.134,.091])r(-.36,1.665,c,1.546,.047,.046,me);h(10,.153,c=>r(c-.36,1.662,-.021,.031,.028,.22,Xr));break}case"police":{f("#becbd0"),m(0,-.18,1.64,1.26,1.38,"#c3dee5",Gt),b(0,-.81,1.537,1.343,4,2);for(let c of[.39,1])g(.82,c,-.18,3,.352,.22,.311,ht,me),g(-.82,c,-.18,3,.352,.22,.311,-ht,me);x(0,.998,.451,1.5,.32,7),r(0,.693,-.18,1.7,.094,1.316,Gt),r(-.43,.8,.49,.527,1.53,.299,Gt),r(-.43,1.57,.49,.589,.086,.338,me),o(-.43,1.19,.643,.201,Zt,6),o(-.43,1.19,.659,.135,Gt,6),o(-.43,1.19,.675,.088,Do,6),x(.33,.355,.456,.79,.524,4),r(.323,.695,.607,1,.104,.427,"#2367bf"),p(.311,.463,.892,.376,.068,2),r(0,1.457,-.191,1.347,.139,.937,nr);for(let c of Nt)a(-.43+c*.132,1.842,-.29,.012,.024,c<0?.989:.713,Gt,6);w(-.578,.801);break}case"hospital":{f("#d7e2de");for(let[c,M,S,y,I]of[[-.413,-.469,1.798,1.439,4],[.751,.073,1.097,1.813,3]]){m(c,M,S,y,.555*I,Wi,me,_s);for(let N=0;N<I;N++){x(c,.322+N*.555,M+y*.5,S-.133,.285,Math.round(S*4),0,Wi),x(c,.322+N*.555,M-y*.5,S-.133,.285,Math.round(S*4),2*ht,Wi);for(let z of Nt)x(c+z*S/2,.322+N*.555,M,y-.137,.284,6,z*ht,Wi)}r(c,.555*I+.02,M,S+.098,.088,y+.085,_s),r(c,.555*I+.08,M,S-.055,.066,y-.054,"#dfeced")}a(-.46,2.357,-.463,.611,.611,.081,nr,24),re(t,-.46,2.401,-.463,.462,.028,Wi,24,ht);for(let c of Nt)r(-.46+.156*c,2.407,-.463,.077,.026,.484,Wi);r(-.46,2.409,-.463,.329,.026,.066,Wi),m(-.125,.221,.606,.678,2.355,Wi,_s),F(-.127,1.961,.575,.227),x(-.129,1.199,.56,.453,.689,3),x(-.127,.342,.564,.524,.531,3),r(-.235,.714,.696,1.448,.094,.916,Wi),r(-.235,.719,1.133,1.455,.082,.088,_s);for(let c of Nt)a(-.235+c*.636,.36,1.036,.035,.042,.69,Wi);w(.843,1.274,.741),V(-1.199,1.064),V(-1.199,.51,.764);break}case"clinic":{xt(t,0,.643,.743,.68),m(0,-.186,1.598,1.131,.813,"#89d7c7"),b(0,-.752,1.44,.812,3),_(0,.813,-.186,1.793,1.292,.435,ti);for(let c of Nt)At(t,c*.581,.439,.381,.293,.376),g(c*.799,.426,-.185,2,.432,.29,.31,c*ht),wt(t,c*.635,.01,.651,.204),Qt(t,c*.576,.131,.761,Do,.117);m(0,.315,.724,.524,.85,Wi),B(0,.88,.243,.919,.512,.844,me,_s),F(0,1.056,.684,.129),Qe(t,0,.126,.578,.339,.554,0,ti),p(0,.59,.756,.291,.094);break}case"library":{f(),m(0,-.198,2.647,1.237,1.391,wr,me,ol),b(0,-.817,2.504,1.308,6);for(let c of Nt)h(2,.361,M=>v(.855*c+M,.243,.425,.299,.941)),h(3,.372,M=>v(c*1.324,.243,M-.199,.296,.937,me,ua,c*ht)),w(c*.914,.709,.782);_(0,1.39,-.198,2.792,1.381,.314,nr,2.141,.472),r(0,.809,.466,.952,1.409,.308,me),v(0,.153,.623,.481,.746,ol,Vi),p(0,.622,.971,.309,.127),B(0,1.508,.262,1.107,.367,.827,da,nr);for(let c of Nt)r(.157*c,1.23,.667,.337,.065,.132,Vi,0,0,c*.3),r(.156*c,1.314,.667,.302,.121,.121,Xr,0,0,c*.3),r(.156*c,1.377,.667,.302,.028,.121,Wi,0,0,c*.3);break}case"post":{f(),m(0,-.161,1.591,1.258,1.073,"#ffbf40",me,wr),b(0,-.79,1.483,1.061,3),g(-.797,.489,-.161,3,.364,.237,.482,-ht),_(0,1.067,-.157,1.774,1.39,.534,di,.998,.064),g(.797,.489,-.161,3,.364,.237,.482,ht),Qe(t,-.345,.103,.471,.335,.558,0,Vi),p(-.345,.467,.653,.355,.076,2),x(.333,.442,.471,.632,.398,3),r(.009,.725,.523,1.557,.067,.191,pc),r(-.313,1.031,.52,.634,.438,.117,wr),r(-.313,1.031,.581,.541,.351,.042,me);for(let c of Nt)s(-.313+c*.264,1.18,.621,-.313,.979,.623,.032,pc);a(.493,.263,.722,.143,.143,.439,di),a(.493,.48,.722,.164,.161,.058,pc),r(.493,.39,.863,.168,.061,.021,N9),r(.522,1.481,-.346,.18,.535,.198,wr),r(.522,1.778,-.346,.209,.077,.223,me);break}case"kindergarten":{f("#f6db98");let c=[di,Zt,ll,ti,Pa];h(3,.852,(M,S)=>{let y=[.751,1.003,.811][S],I=c[S];m(M,-.166,.824,1.134,y,[da,me,Kx][S]),b(M,-.733,.705,.808,2),B(M,y,-.166,.806,.406,1.315,me,I),o(M,y+.129,.506,.089,I),S!==1?g(M,.392,.406,2,.331,.274,.358,0,I,ua):(Qe(t,M,.116,.406,.367,.556,0,di,Zt),p(M,.409,.881,.37,.09),o(M,.831,.42,.108,Do));for(let N of Nt){let z=S===1?.884:.692;a(M+.338*N,z*.5,.48,.074,.074,z,c[S+1+N],8),a(M+.338*N,z+.086,.48,0,.079,.176,da,8)}});for(let M of Nt)g(1.264*M,.418,-.143,3,.331,.228,.294,ht*M),h(7,.118,(S,y)=>r(M*.927+S,.184,.861,.093,.241+.038*(y%2),.066,c[y%5])),r(M*.927,.194,.824,.819,.041,.045,me);break}case"college":{f(),m(0,-.495,3.558,1.37,1.643,wr),b(0,-1.18,3.41,1.65,8,2),_(0,1.643,-.495,3.686,1.491,.46,Gt,3.13,.1),r(0,.844,-.495,3.609,.065,1.423,me);for(let c of Nt){for(let S of[.153,.924])h(2,.291,y=>v(.825*c+y,S,.192,.252,.557)),g(1.779*c,S+.287,-.491,4,.326,.205,.459,c*ht);let M=1.452*c;m(M,.132,.779,.844,2.111,wr);for(let S of[.191,.822,1.459])h(2,.282,y=>v(M+y,S,.556,.221,.476)),g(M+.39*c,S+.239,.137,2,.328,.219,.418,ht*c);_(M,2.113,.131,.917,.978,.746,Gt,.052,.052),l(M,2.954,.132,.074,Zt),Ae(t,M,.03,1.026,1.133,2),w(c*.968,1.236,.508)}m(0,.126,1.049,1.113,1.987,"#be5c44"),B(0,1.98,.098,1.229,.608,1.377,me,Gt),v(0,.228,.687,.689,1.102,me,Vi),g(0,1.601,.687,3,.264,.212,.396),o(0,2.184,.788,.163,Zt,6),o(0,2.184,.802,.118,Gt,6),R(0,2.597,.231,.823,Pa),p(0,.694,1.231,.529,.201,4);break}case"museum":case"court":{let c=e==="museum",M=c?-.34:-.217,S=c?1.569:1.213,y=M+S/2;f("#e3d8c4"),m(0,M,2.618,S,1.332,c?"#e5b295":Xr,me,ol),b(0,M-S*.5,2.499,1.346,6),_(0,1.332,M,2.736,S+.118,.298,c?ti:nr,2.254,S-.345),r(0,.285,M,2.684,.122,S+.067,me);for(let I of Nt)h(2,.309,N=>v(N+.969*I,.395,y,.239,.716)),h(4,S/4.32,N=>v(I*1.311,.395,M+N,.24,.716,me,ua,I*ht)),w(1.089*I,y+.375,.539);if(r(0,.707,y+.027,1.206,.941,.106,me),Qe(t,0,.245,y+.084,.454,.703,0,Vi,Xr),A(0,.224,y+.248,1.334,.967,6,.068),r(0,.135,y+.182,1.558,.205,.451,me),r(0,1.214,y+.187,1.612,.155,.484,me),B(0,1.315,y+.081,1.74,.487,.824,c?da:ol,me),o(0,1.49,y+.504,.119,Zt,10),p(0,y+.363,1.796,c?.557:.212,.217,4),c){a(0,1.73,M,.564,.637,.384,me,20);for(let I=0;I<16;I++)r(.567*Math.sin(I*Math.PI/8),1.767,M+.567*Math.cos(I*Math.PI/8),.084,.181,.041,ua,I*Math.PI/8);a(0,1.917,M,.666,.666,.09,Zt,24),H(t,0,1.944,M,.672,.566,.672,ti,1),a(0,2.524,M,.078,.16,.19,me,12),l(0,2.682,M,.081,Zt)}else r(0,1.685,M,1.624,.11,.784,me),r(0,1.786,M,1.459,.087,.619,nr),R(0,1.799,M,.952);break}case"gallery":{f("#ced5cc"),m(-.571,-.123,1.529,1.367,.798,nr,Wi),x(-.571,.41,-.807,1.314,.441,5,2*ht),x(.674,.558,-.843,1.066,.528,4,2*ht),x(-1.336,.42,-.122,1.238,.516,5,-ht),x(-.573,.414,.56,1.36,.562,6),r(-.529,1.127,-.146,1.643,.709,1.5,Wi,-.079),r(-.529,1.479,-.146,1.462,.027,1.313,Xr,-.079),h(4,.269,c=>r(c-.498,1.512,-.136,.163,.073,1.023,sl,-.079)),m(.674,-.396,1.214,.895,1.029,ti,Wi),x(1.282,.558,-.396,.756,.708,4,ht),x(.707,.558,.052,.934,.708,5),r(.654,1.177,-.396,1.369,.352,1.063,Wi),r(-.587,.789,.581,1.519,.064,.413,"#ef7954"),a(.793,.113,.493,.403,.423,.157,me,10),re(t,.746,.59,.503,.393,.087,di,16,0,-.605,-.661),re(t,.897,.887,.424,.311,.074,Zt,16,0,.65,-.912),l(.787,.877,.436,.119,Gt),V(-1.208,.771,.741);break}case"theater":{f("#efc49b"),m(0,-.219,2.559,1.16,1.436,"#dd7559"),b(0,-.799,2.465,1.397,6),_(0,1.431,-.219,2.698,1.21,.561,Pa,2.211,.417);for(let c of Nt){let M=c*1.024;a(M,.806,.343,.376,.376,1.505,da);for(let S=-1;S<=2;S++){let y=S*.684*c;v(M+.368*Math.sin(y),.453,.343+.368*Math.cos(y),.214,.767,me,Pa,y)}a(M,1.428,.343,.423,.421,.102,me),a(M,1.569,.343,.319,.449,.224,Pa,12),a(M,1.816,.343,.08,.329,.284,pc),l(M,2.027,.343,.082,Zt),g(1.279*c,.744,-.391,2,.397,.241,.526,c*ht)}h(3,.358,c=>v(c,.107,.367,.326,.523,me,Vi)),r(0,.742,.509,1.426,.08,.542,Zt),r(0,.803,.509,1.372,.084,.498,Pa),h(11,.123,c=>l(c,.801,.779,.033,me)),A(0,.841,.492,1.169,.584,6,.044),r(0,1.429,.468,1.465,.163,.281,me),B(0,1.542,.102,1.476,.459,1.104,da,Zt),o(0,1.703,.679,.128,Pa),xt(t,0,.697,.531,.57,Pa,.047);break}case"cinema":{f(),m(0,-.166,1.653,1.298,1.305,"#378e9e",me),b(0,-.815,1.481,1.221,4),x(0,.416,.489,1.158,.483,5);for(let c of Nt)r(.704*c,.833,.476,.148,1.41,.15,Zt),r(.716*c,.854,.537,.052,1.478,.059,me),h(3,.369,(M,S)=>{r(.839*c,.712,M-.132,.052,.616,.29,me),r(.864*c,.709,M-.132,.043,.561,.233,[Pa,Gt,Zt][S]),l(.887*c,.741,M-.123,.089,me)});for(let c=0;c<3;c++)r(0,1.385+c*.143,.404,1.313-c*.239,.181,.257,c%2?Zt:_s);r(0,1.463,.535,.537,1.103,.161,Pa);for(let c of Nt)r(.203*c,1.461,.628,.036,1.033,.026,Zt);o(0,1.513,.64,.153,Do,5),o(0,1.513,.66,.072,me,5),r(0,.771,.628,1.756,.25,.594,di),r(0,.771,.881,1.736,.14,.124,me);for(let c of Nt)h(15,.108,M=>l(M,.77+c*.106,.933,.028,Do));xt(t,0,.654,.841,.596,Pa,.047);break}case"music":{f(),m(0,-.166,1.61,1.27,1.218,"#d99ab9",me,Pa),b(0,-.801,1.494,1.238,4),B(0,1.223,-.161,1.782,.592,1.458,"#f4dba1",Pa);for(let c of Nt)h(3,.351,M=>v(.806*c,.299,M-.173,.293,.663,me,Gt,c*ht)),v(.534*c,.243,.477,.291,.638),wt(t,c*.654,0,.725,.165);v(0,.114,.477,.428,.629,me,Vi),p(0,.481,.716,.377,.093),h(13,.11,c=>r(c,.993,.523,.102,.243,.085,Wi)),h(12,.11,(c,M)=>{[2,6,9].includes(M)||r(c,1.046,.582,.053,.137,.065,e5)});for(let c of Nt)H(t,.127*c-.047,1.349+c*.042,.616,.093,.069,.032,Gt),r(.127*c+.011,1.489+c*.042,.608,.043,.31,.037,Gt);s(-.134,1.582,.606,.154,1.668,.606,.067,Gt);break}case"station":{f("#dec6a4"),h(2,.548,c=>{h(17,.229,M=>r(M,.053,c-.897,.084,.04,.439,Vi));for(let M of Nt)r(0,.092,c-.897+M*.143,3.976,.043,.047,nr)}),h(7,.486,c=>{for(let M of Nt)a(c,.57,-.909+M*.483,.033,.043,1.078,_s,8)});for(let c=0;c<12;c++){let M=ht*((c+.5)/6-1);r(0,1.075+.526*Math.cos(M),-.906+.526*Math.sin(M),3.651,.036,.144,sl,0,M)}b(0,-.395,3.364,1.021,8),h(9,.441,c=>{for(let M=0;M<12;M++){let S=ht*((M+.5)/6-1);r(c,1.074+.542*Math.cos(S),-.906+.542*Math.sin(S),.069,.052,.154,ti,0,S)}});for(let c of Nt)r(0,1.09,-.906+c*.511,3.712,.072,.072,me);m(0,.097,3.513,.983,1.055,wr),_(0,1.056,.093,3.681,1.09,.343,ti,3.071,.132);for(let c of Nt){h(3,.363,M=>v(1.166*c+M,.177,.592,.294,.651)),v(1.761*c,.197,.106,.423,.638,me,ua,c*ht),r(1.183*c,.917,.823,1.258,.1,.557,ll);for(let M of Nt)a(1.182*c+M*.506,.469,1.043,.024,.031,.886,_s);w(1.497*c,1.261,.691)}m(0,.218,1.19,1.036,1.668,da),B(0,1.667,.186,1.319,.491,1.243,me,ti),D(0,1.596,.809,.288),h(3,.321,c=>v(c,.097,.737,.277,.868)),r(0,1.077,.791,1.346,.093,.438,me),p(0,.749,1.354,.452,.063,2);break}case"bus":{f("#bcc6c5"),r(0,.053,.501,2.868,.038,.849,nr),h(9,.293,c=>r(c,.078,.863,.163,.02,.032,me)),m(-.806,-.441,.958,.801,.746,me,ti),b(-.806,-.842,.889,.751,2),x(.531,.428,-.76,1.668,.559,6,2*ht),x(-.814,.392,-.036,.789,.433,4),r(.024,.843,-.399,2.751,.161,1.048,Zt),r(.024,.937,-.399,2.634,.038,.941,me),x(.53,.449,-.749,1.671,.637,6);for(let c of[-.212,1.161])a(c,.423,-.165,.037,.047,.781,ti,8),s(c,.431,-.169,c,.846,.083,.049,ti);r(.492,.219,-.489,1.077,.085,.249,wr);for(let c of Nt)r(.492+.42*c,.135,-.487,.069,.221,.236,Vi);a(-1.139,.425,.249,.019,.029,.817,Gt),o(-1.139,.834,.249,.157,di),o(-1.139,.835,.264,.103,me),r(.269,.377,.459,1.368,.439,.458,Zt),r(.269,.599,.459,1.363,.072,.457,me),r(.269,.466,.461,1.396,.206,.422,ua),h(6,.215,c=>r(c+.261,.465,.46,.167,.191,.484,ua)),r(.143,.671,.459,.473,.094,.329,Xr);for(let c of Nt){for(let M of Nt)a(.279+c*.486,.199,.459+.228*M,.123,.123,.079,e5,12,ht),o(.279+c*.486,.199,.459+.269*M,.059,Xr);r(.96,.271,.459+.146*c,.021,.083,.081,me)}break}case"bank":{f("#cdc7bc"),m(0,-.178,1.643,1.236,1.527,Xr,me),b(0,-.796,1.54,1.528,4),r(0,1.587,-.178,1.753,.086,1.347,Gt),r(0,1.702,-.185,1.459,.166,.994,me),r(0,1.814,-.185,1.292,.068,.841,Gt);for(let c of Nt)g(.824*c,.885,-.143,3,.354,.247,.784,c*ht,me,Gt),r(.677*c,.751,.485,.165,1.398,.184,me),v(.432*c,.36,.442,.228,.616);p(0,.447,1.326,.487,.243,4),Qe(t,0,.28,.457,.411,.653,0,Gt),r(0,1.1,.512,1.743,.092,.438,me),o(0,1.47,.463,.323,Gt),o(0,1.47,.512,.259,Zt),o(0,1.47,.531,.213,Do),r(0,1.47,.558,.149,.149,.038,Zt,0,0,.785);break}case"bath":{f(),m(-.298,-.21,1.944,1.202,.731,da,Vi),b(-.298,-.811,1.773,.724,4),_(-.298,.733,-.21,2.187,1.382,.381,nr,1.354,.081);for(let c of Nt)g(-.298+c*.651,.411,.392,2,.239,.208,.358,0,Vi,me),r(-.298+.813*c,.45,.413,.052,.668,.087,Vi),g(-.298+c*.973,.416,-.184,3,.342,.23,.352,ht*c,Vi,me),a(-.298+c*.322,.332,.749,.034,.044,.637,Vi,8);Qe(t,-.298,.129,.395,.442,.471,0,Vi),p(-.298,.422,.902,.426,.108),B(-.298,.661,.504,.973,.37,.771,me,nr),h(3,.189,c=>r(-.298+c,.474,.757,.168,.301,.034,ti)),o(-.298,.841,.894,.092,di),a(1.052,.899,-.449,.124,.261,1.754,wr,14),a(1.052,1.775,-.449,.173,.173,.111,ol),a(1.052,1.832,-.449,.111,.111,.037,Gt),a(.959,.182,.477,.427,.408,.308,Vi,12),a(.959,.341,.477,.362,.362,.029,sl,12),re(t,.959,.242,.477,.416,.032,Gt,12,ht);break}case"pool":{f("#efd5a4"),m(0,-.968,2.593,.769,.726,me,ti),x(0,.395,-1.353,2.373,.292,9,2*ht),x(0,.374,-.581,2.38,.572,10),r(0,.782,-.949,2.776,.112,.958,_s,0,.13),r(0,.107,.448,2.266,.168,1.511,Wi),r(0,.191,.448,2.12,.047,1.377,"#22c5db"),h(3,.332,(c,M)=>{r(0,.233,.448+c,2.053,.028,.026,Kx),h(8,.253,S=>r(S,.239,.448+c,.126,.037,.033,M===1?Zt:di))}),h(4,.332,c=>{r(-1.126,.224,.448+c,.081,.239,.083,nr),r(-1.11,.352,.448+c,.216,.052,.189,me)});for(let c of Nt)s(1.302,.056,-.069+c*.102,1.268,.716,-.069+c*.102,.036,Wi),s(1.225,.043,-.069+c*.102,1.181,.691,-.069+c*.102,.029,Wi),re(t,.87*c,.239,1.042,.107,.036,c>0?di:Zt,12,ht);r(1.137,.693,-.066,.607,.056,.226,Zt),V(-1.221,-.368,.755),V(1.219,1.214,.977);break}case"gym":{f(),m(0,-.207,2.61,1.221,1.099,Xr,ti),x(0,.617,-.825,2.39,.448,9,2*ht);for(let c=-6;c<=6;c++){let M=.144*c,S=1.61*Math.sin(M),y=.163+1.61*Math.cos(M);r(S,y,-.211,.237,.072,1.396,Math.abs(c)<2?sl:me,0,0,-M),r(S,(y+.94)/2,-.209,.237*Math.cos(M),y-.938,1.231,Math.abs(c)<5?ti:Xr);for(let I of Nt)r(S,y,-.211+I*.701,.241,.091,.056,nr,0,0,-M)}for(let c of Nt)x(1.309*c,.626,-.21,1,.351,5,c*ht),x(.871*c,.648,.408,.638,.326,3),w(c*1.051,.714,.561);r(0,.592,.461,1.115,1.124,.183,di),x(0,.42,.555,.883,.628,4),r(0,.822,.671,1.216,.081,.437,me),p(0,.55,1.121,.363,.084),o(0,1.302,.432,.249,Zt),re(t,0,1.302,.458,.238,.021,Vi,18),r(0,1.302,.458,.038,.465,.034,Vi),r(0,1.302,.458,.465,.038,.034,Vi);break}case"waterworks":{f("#d2d3b4");for(let c of Nt)for(let M of Nt)s(.418+.397*c,.044,-.152+.416*M,.418+.252*c,1.239,-.152+.254*M,.073,Gt),s(.418+.34*c,.152,-.152+.383*M,.418-.261*c,1.136,-.152+.258*M,.044,nr);a(.418,1.284,-.152,.518,.387,.23,nr),a(.418,1.685,-.152,.508,.508,.638,sl);for(let c of[1.418,1.695,1.948])a(.418,c,-.152,.532,.532,.061,me);a(.418,2.143,-.152,.049,.575,.296,di),l(.418,2.324,-.152,.064,Zt),m(-.454,-.156,.813,1.306,.882,"#8cd4c8"),b(-.454,-.809,.734,.879,2),B(-.454,.878,-.156,.969,.402,1.486,da,ti),Qe(t,-.454,.125,.501,.389,.571,0,Gt),p(-.454,.512,.736,.33,.096),g(-.861,.437,-.143,3,.373,.262,.331,-ht);for(let c of Nt)a(.418+c*.17,.211,.586,.083,.082,.341,ti),a(.418+c*.17,.422,.284,.081,.081,.639,ti,12,ht),l(.418+c*.17,.408,.586,.096,ti);break}case"recycle":{f("#b8c1b7"),m(-.357,-.188,1.984,1.318,.961,"#a5c986",ll),b(-.357,-.847,1.887,.973,5),b(.991,-.852,.647,1.342,2,2),g(-1.35,.479,-.18,3,.365,.231,.329,-ht),h(3,.639,(c,M)=>{let S=c-.357;r(S,1.056,-.188,.617,.266,1.315,me),r(S,1.242,-.188,.701,.066,1.465,"#38936b",0,0,.299),r(S,.512,.478,.542,.797,.062,ua);for(let y=0;y<5;y++)r(S,.799-y*.08,.516,.497,.066,.025,Xr);r(S,.239,.64,.379,.395,.398,[Zt,ti,ll][M]),r(S,.464,.639,.428,.082,.451,nr),r(S,.309,.848,.171,.095,.03,me)}),m(.991,-.296,.704,1.111,1.359,da),r(.991,1.372,-.296,.841,.096,1.233,ll),Qe(t,.991,.124,.26,.332,.538,0,ll),p(.991,.272,.758,.336,.111),g(1.344,.938,-.292,3,.317,.222,.354,ht),g(1.344,.411,-.292,3,.317,.222,.354,ht),o(.991,1.005,.283,.252,me);for(let c=0;c<3;c++){let M=c*Math.PI*2/3;r(.991+.117*Math.sin(M),1.005+.117*Math.cos(M),.311,.208,.063,.042,ll,0,0,-M-.21)}break}case"power":{f("#cbd1c5"),m(-.927,-.193,.776,1.234,.938,me,Zt),b(-.927,-.81,.687,.968,2),Qe(t,-.929,.12,.426,.313,.502,0,nr),p(-.927,.458,.685,.361,.104),g(-1.315,.508,-.161,3,.321,.21,.346,-ht);for(let c of Nt)a(-.928+c*.194,1.163,-.121,.126,.144,.475,nr);for(let c=0;c<4;c++)for(let M of Nt)a(-.928+M*.194,1.081+c*.082,-.121,.154,.154,.034,sl);o(-.928,.885,.455,.207,Gt),s(-.881,1.039,.484,-1.009,.859,.484,.058,Zt),s(-1.005,.863,.484,-.838,.908,.484,.055,Zt),s(-.846,.929,.484,-.968,.738,.484,.063,Zt),h(3,.588,c=>h(2,.827,M=>{a(.467+c,.318,M,.043,.065,.546,nr,8);let S=C(t,.467+c,.563,M,0,.412);d(S,0,0,0,.568,.081,.862,me),h(2,.266,y=>h(3,.274,I=>d(S,y,.041,I,.251,.024,.261,"#3463a7")))}));break}case"radio":{f("#d0ceb8"),m(-.412,-.098,.867,1.327,.846,da,di),b(-.412,-.762,.814,.855,2),Qe(t,-.412,.125,.567,.313,.524,0,_s),p(-.412,.568,.753,.335,.094),g(-.846,.439,-.092,3,.331,.247,.33,-ht),a(-.408,1.066,-.177,.055,.061,.382,Gt),a(-.408,1.29,-.177,.408,.103,.229,me,14,.77,.24),a(-.45,1.436,-.034,.026,.026,.566,Gt,7,.77,.24),l(-.509,1.629,.152,.086,di);for(let c=0;c<5;c++){let M=.097+.418*c,S=.369-.058*c,y=S-.058,I=c%2?me:di;r(.469,M,-.062,S*2+.053,.053,S*2+.053,I);for(let N of Nt)for(let z of Nt)s(.469+S*N,M,-.062+S*z,.469+y*N,M+.418,-.062+y*z,.051,I),s(.469+S*N,M,-.062+S*z,.469-y*N,M+.418,-.062+y*z,.032,I)}a(.469,2.401,-.062,.052,.117,.516,me,8),a(.469,2.847,-.062,.013,.042,.498,Gt,8),l(.469,3.126,-.062,.068,di),w(.446,.742,.674);break}}}var cl=Math.PI,Xa=cl/2,$9=2*cl,ut="#fff2cc",st="#fffbee",Pn="#e5c89c",fl="#be8255",Dr="#7a4337",vt="#2e4765",Ph="#29374d",pt="#f8b444",of="#ffdf75",Fi="#e6403c",Gr="#259d9b",af="#245d9e",Eo="#7cdae3",Eh="#ff8a74",z9="#549848",ym=["#f45650","#ffb532","#38bfc3","#f88da5","#74bd57","#458bd1"],Yt=t=>{t(-1),t(1)},Bn=(t,e,n)=>{for(let i=0;i<t;i++)n((i-(t-1)*.5)*e,i)};function Rn(t,e,n,i=0){for(let r=0;r<t;r++){let a=i+r*$9/t;n(Math.sin(a)*e,Math.cos(a)*e,a,r)}}var Ce=(t,e,n,i,r,a,s,o=16)=>k(t,e,n,i,r,r,a,s,o),Ji=(t,e,n,i,r,a,s,o=16)=>k(t,e,n,i,r,r,a,s,o,Xa),ki=(t,e,n,i,r)=>({id:t,name:e,w:n,d:i,build:r});function Ch(t,e,n,i,r=1,a=Fi){Ce(t,e,n+.23*r,i,.018*r,r*.49,Dr,6),H(t,e,n+.5*r,i,.045*r,.045*r,.045*r,pt),d(t,e+.147*r,n+.368*r,i,.29*r,.15*r,.022*r,a),d(t,e+.33*r,n+.34*r,i,.09*r,.1*r,.025*r,a)}function X9(t,e,n,i,r){Ji(t,e,n,i,r,.06,pt,24),Ji(t,e,n,i+.04,r*.89,.033,st,24),Rn(12,r*.72,(a,s,o)=>d(t,e+a,n+s,i+.064,.065*r,.17*r,.02,vt,0,0,-o)),G(t,e,n,i+.08,e-.43*r,n+.25*r,i+.08,.117*r,Ph,.022),G(t,e,n,i+.08,e+.42*r,n+.51*r,i+.08,.088*r,Ph,.022),Ji(t,e,n,i+.095,.11*r,.024,Fi,8)}function ha(t,e,n,i,r,a,s,o=0){let l=C(t,e,n,i,o);d(l,0,(a-r/2)*.5,0,r,a-r/2,.04,s),Ji(l,0,a-r/2,0,r/2,.042,s,12)}function vm(t,e,n,i=.03){Ce(t,e,i+.28,n,.026,.56,vt,8),Ce(t,e,i+.045,n,.06,.09,vt,8),Ce(t,e,i+.535,n,.09,.038,vt,8),k(t,e,i+.634,n,.078,.054,.16,of,6),k(t,e,i+.745,n,.018,.114,.075,vt,6),H(t,e,i+.792,n,.03,.03,.03,pt)}function Xs(t,e,n,i=3){for(let r=0;r<i;r++)d(t,0,.025*(r+1),e-r*.097,n-r*.04,.05*(r+1),.12,ut)}function sf(t,e,n){xt(t,0,0,e-.05,n-.05,"#e2cfb5",.025),Yt(i=>{d(t,i*(e/2-.14),.062,0,.18,.102,n-.29,st),d(t,i*(e/2-.14),.16,0,.16,.11,n-.36,z9),Ae(t,i*(e/2-.24),.02,-n/2+.31,.99,2),vm(t,i*(e/2-.3),n/2-.22)})}var n5=[ki("lighthouse","\u6F6E\u6C50\u706F\u5854",2,2,t=>{let e=C(t,-.145,0,-.137);k(e,0,.095,0,.62,.744,.19,"#738091",16),Ce(e,0,.19,0,.652,.078,ut);for(let n=0;n<5;n++){let i=.228+n*.384,r=.55-.042*n;k(e,0,i+.192,0,r-.042,r,.384,n%2===0?st:Fi,20),n>0&&Rn(4,r-.022,(a,s,o)=>{let l=C(e,a,i+.18,s,o);Ji(l,0,0,0,.099,.048,n%2?st:vt,12),Ji(l,0,0,.026,.066,.02,"#376582",12),d(l,0,.02,.041,.07,.016,.013,Eo)},n%2?cl/4:0)}Qe(e,0,.225,.535,.26,.4,0,Gr,ut),d(e,0,.659,.55,.39,.068,.19,vt,0,-.146),Xs(e,.931,.527,4),k(e,0,2.147,0,.512,.345,.145,ut,20),Ce(e,0,2.233,0,.545,.074,vt,24),re(e,0,2.458,0,.502,.023,vt,24,Xa),Rn(16,.5,(n,i)=>Ce(e,n,2.357,i,.014,.2,vt,6)),Ce(e,0,2.366,0,.342,.226,Fi),Ce(e,0,2.488,0,.359,.065,vt),Ce(e,0,2.686,0,.311,.337,"#ffdb5c",12),Ce(e,0,2.665,0,.314,.155,"#fffaaf",12),Rn(8,.316,(n,i)=>Ce(e,n,2.68,i,.021,.356,vt,6)),Ce(e,0,2.867,0,.405,.074,vt),k(e,0,3.017,0,.093,.426,.245,Fi,16),Ce(e,0,3.188,0,.036,.147,vt),H(e,0,3.265,0,.067,.067,.067,pt),d(t,.637,.259,-.27,.483,.502,.761,ut),un(t,.637,.495,-.27,.604,.303,.861,"#d84831"),Qe(t,.637,.02,.11,.252,.384,0,vt),At(t,.879,.263,-.28,.264,.27,Xa),Bn(3,.24,(n,i)=>{Fs(t,.53+n,0,.51+i*.12,i===1?.19:.145),Fs(t,-.775,0,.28+n,.134+i*.034),wt(t,-.6+n,0,-.76,.16-i*.024)}),wt(t,.817,0,.37,.147),Qt(t,.468,0,.65,st),Qt(t,-.58,0,.64,pt),Yt(n=>{let i=n*.47-.145;Bn(3,.15,r=>d(t,i,.135,.765+r,.049,.27,.049,st)),d(t,i,.169,.765,.038,.05,.36,st)})}),ki("ferris","\u6D77\u98CE\u6469\u5929\u8F6E",4,3,t=>{xt(t,0,0,3.96,2.96,"#d6c7aa");let e=C(t,0,0,-.138,.212);d(e,0,.119,0,3.354,.194,1.568,"#e6a56a"),d(e,0,.224,0,3.439,.081,1.62,ut);let n=1.99,i=1.334;Yt(a=>{Yt(s=>{d(e,s*.838,.326,a*.589,.292,.134,.246,Gr),G(e,s*.838,.39,a*.589,0,n,a*.347,.135,"#207b93"),G(e,s*.838,.39,a*.66,0,n,a*.417,.063,"#7fe3e2")}),G(e,-.614,.782,a*.523,.614,.782,a*.523,.082,Gr),Ji(e,0,n,a*.392,.185,.127,ut),Ji(e,0,n,a*.473,.132,.074,Fi),Ji(e,0,n,a*.522,.064,.048,of)}),Ji(e,0,n,0,.123,.823,vt);let r=C(e,0,n,0);Be(r,"z",.119),Yt(a=>{let s=a*.188;re(r,0,0,s,i,.052,ut,48),re(r,0,0,s,i-.156,.025,"#ec8055",36),Rn(48,i-.155,(o,l,f,u)=>H(r,o,l,s+a*.022,.026,.026,.026,u%2?"#fff09d":"#acfff3")),re(r,0,0,s,.457,.052,pt,24),Rn(12,i,(o,l,f,u)=>{if(G(r,0,0,s,o,l,s,.036,u%2?Fi:st),G(r,o,l,s,.459*Math.sin(f+cl/6),.459*Math.cos(f+cl/6),s,.021,ut),a===1){H(r,o,l,s+.045,.057,.057,.057,of),Ji(r,o,l,0,.037,.404,vt,8);let h=C(r,o,l,0);Be(h,"z",-.119);let p=ym[u%6];Ce(h,0,-.046,0,.167,.057,p,10),k(h,0,-.153,0,.125,.143,.169,"#376582",10),d(h,0,-.126,.125,.136,.054,.02,Eo),Yt(m=>d(h,m*.113,-.15,.074,.028,.186,.033,ut)),k(h,0,-.277,0,.17,.126,.105,p,10),Ce(h,0,-.229,0,.171,.026,ut,10)}})}),Xs(e,.999,1.36,4),Yt(a=>{Bn(4,.422,s=>wt(t,1.759*a,.04,s,.152)),vm(t,1.623*a,1.223),d(e,a*1.094,.429,.768,.733,.052,.043,Gr),Bn(4,.222,s=>d(e,a*1.094+s,.337,.768,.038,.211,.036,Gr))}),d(t,-1.169,.336,.989,.502,.627,.43,Eh),d(t,-1.169,.699,.989,.572,.112,.53,Fi),At(t,-1.169,.421,1.204,.334,.279),Bn(5,.112,(a,s)=>d(t,a-1.169,.602,1.237,.113,.044,.212,s%2?ut:Fi,0,.371))}),ki("windmill","\u90C1\u91D1\u9999\u98CE\u8F66",3,3,t=>{let e=C(t,0,0,-.202,.087);k(e,0,.475,0,.602,.753,.95,"#d9ac70",12),k(e,0,1.476,0,.447,.597,1.092,st,12),Ce(e,0,.085,0,.769,.17,"#955236",12),Ce(e,0,.941,0,.812,.119,Dr,16),Ce(e,0,.996,0,.834,.036,ut,16),re(e,0,1.208,0,.789,.022,Dr,16,Xa),Rn(16,.789,(i,r)=>{d(e,i,1.103,r,.036,.222,.039,Dr),G(e,i*.796,.506,r*.796,i,.925,r,.048,Dr)}),Rn(8,.687,(i,r,a,s)=>{s&&At(e,i,.482,r,.217,.293,a,ut,vt,!1);let o=C(e,Math.sin(a)*.501,1.544,Math.cos(a)*.501,a);d(o,0,0,0,.199,.313,.052,Gr),d(o,0,.032,.026,.132,.152,.031,vt),d(o,0,-.137,.043,.216,.027,.051,ut)}),Qe(e,0,.015,.722,.357,.569,0,Gr),d(e,0,.622,.722,.456,.061,.201,Dr,0,.108),Ce(e,0,2.005,0,.492,.09,Dr,12),k(e,0,2.151,0,.375,.59,.251,"#c23e25",12),k(e,0,2.37,0,.076,.41,.235,"#ee6137",12),Ch(e,0,2.46,0,.664,Gr),Ji(e,0,1.79,.691,.099,.538,Ph);let n=C(e,0,1.79,.986);Be(n,"z",-.58),Rn(4,0,(i,r,a)=>{let s=C(n,0,0,0,0,0,a+.601);d(s,0,.672,0,.072,1.344,.069,Dr),d(s,.133,.833,0,.221,1.006,.043,st),d(s,.254,.833,0,.036,1.044,.053,fl),Bn(6,.2,(o,l)=>d(s,.138,.833+o,.026,.269,.034,.044,l===0||l===5?Dr:fl)),d(s,.137,1.239,.041,.212,.094,.027,Fi)}),Ji(n,0,0,.067,.168,.135,Gr),Ji(n,0,0,.148,.103,.051,pt),xt(t,-.025,1.019,.528,.934),Yt(i=>{Ae(t,i*1.08,0,-1.069,i>0?1.36:.979,2),Bn(4,.257,r=>{let a=i*.832+r;Bn(3,.203,(s,o)=>Qt(t,a,.01,.961+s,[Fi,pt,Eh][o],.089)),d(t,a,.131,1.364,.056,.262,.053,ut)}),d(t,i*.832,.151,1.364,.917,.064,.039,ut),Yt(r=>wt(t,1.227*i,0,.16+r*.277,.19))})}),ki("castle","\u661F\u8F89\u57CE\u5821",4,4,t=>{xt(t,0,0,3.54,3.54,"#dac39d"),xt(t,0,1.675,.852,.64,ut);function e(n,i,r,a,s=af){let o=C(t,n,0,i);Ce(o,0,a/2,0,r,a,"#ffe5b4",12),Ce(o,0,a*.54,0,r+.027,.074,st,12),Ce(o,0,.157,0,r+.051,.312,Pn,12),Rn(6,r-.008,(l,f,u)=>ha(o,l,a-.508,f,r*.41,.325,vt,u)),k(o,0,a-.074,0,r+.069,r,.13,st),Ce(o,0,a+.031,0,r+.087,.093,s),k(o,0,a+r*1.51,0,.023,r+.116,3*r,s),k(o,0,a+r*1.02,0,r*.67,r*.836,.074,"#579ad6"),H(o,0,a+3*r,0,.065,.087,.065,pt),Ch(o,0,a+3*r,0,.91,Fi)}Yt(n=>{d(t,n*1.336,.478,0,.227,.914,2.74,Pn),d(t,n*.943,.486,1.32,.866,.926,.216,ut),Bn(10,.264,i=>d(t,n*1.336,1,i,.26,.191,.148,st)),Bn(3,.226,i=>d(t,n*.944+i,1,1.321,.138,.222,.226,st)),e(n*1.335,-1.27,.365,2.285),e(n*1.335,1.325,.327,1.655),Ae(t,n*1.74,0,.18,1.172,2),Ae(t,n*.828,0,1.684,.915,2)}),d(t,0,.536,-1.313,2.787,1.04,.224,ut),d(t,0,1.138,-.198,1.67,2.253,1.59,ut),Ie(t,0,2.233,-.198,1.966,.914,1.821,af,.922,.731),e(0,-.296,.526,3.296),Yt(n=>{e(n*.803,.459,.273,2.62,"#316fb8"),At(t,n*.279,1.821,.599,.232,.424)}),d(t,0,.69,1.19,1.033,1.351,.597,"#ffe2b5"),Ie(t,0,1.352,1.19,1.246,.571,.769,af,.753,.303),ha(t,0,.021,1.498,.814,1.087,Pn),ha(t,0,.021,1.522,.638,1.002,Dr),Bn(5,.113,n=>d(t,n,.421,1.548,.014,.791,.024,fl)),Yt(n=>d(t,n*.403,.646,1.567,.119,.619,.058,Fi)),Ji(t,0,1.206,1.501,.119,.07,pt,6)}),ki("cathedral","\u8537\u8587\u5927\u6559\u5802",3,4,t=>{sf(t,3,4);let e="#356985";d(t,0,.831,-.142,1.627,1.623,2.925,"#ffd396"),un(t,0,1.629,-.142,1.808,1.075,3.085,e),un(t,0,1.6,1.344,1.571,1.013,.124,ut),un(t,0,2.533,1.344,.322,.176,.124,pt),d(t,0,2.762,1.344,.062,.35,.062,pt),d(t,0,2.795,1.344,.239,.052,.068,pt),ha(t,0,.02,1.332,.803,1.115,ut),ha(t,0,.02,1.377,.644,.972,Dr),d(t,0,.441,1.399,.024,.802,.024,pt),Ji(t,0,1.743,1.418,.438,.064,pt,24),Ji(t,0,1.743,1.459,.371,.038,vt,24),Rn(8,.224,(n,i,r,a)=>Ji(t,n,1.743+i,1.488,.078,.031,a%2?Eo:Eh,8)),Ji(t,0,1.743,1.488,.117,.036,pt,8),Yt(n=>{let i=n*.857;d(t,i,1.202,1.141,.538,2.351,.654,ut),d(t,i,1.885,1.141,.616,.091,.716,Pn),d(t,i,2.411,1.141,.632,.15,.743,st),Ie(t,i,2.486,1.141,.735,1.181,.829,e),H(t,i,3.691,1.141,.074,.097,.074,pt);for(let r of[.633,1.358,1.983])ha(t,i,r,1.477,.226,r===.633?.536:.35,vt),ha(t,i+n*.269,r,1.141,.233,.349,vt,Xa*n);d(t,n*.963,.469,-.333,.376,.901,2.545,Pn),un(t,n*.963,.912,-.333,.568,.381,2.651,e),Bn(5,.478,r=>{ha(t,n*1.153,.238,r-.341,.197,.539,vt,n*Xa),d(t,n*1.183,.523,r-.561,.147,1.004,.121,ut),Ie(t,n*1.183,1.021,r-.561,.154,.213,.129,pt)})})}),ki("colosseum","\u65E5\u6656\u6597\u517D\u573A",4,3,t=>{let e=C(t);e.scale.z=.739,Ce(e,0,.076,0,1.874,.149,Pn,32),Ce(e,0,.159,0,1.385,.112,"#d79a62",32);for(let n=0;n<3;n++){let i=.21+n*.457;Rn(24,1.56,(r,a,s,o)=>{if(n===2&&(o<6||o>21))return;let l=C(e,r,i,a,s);d(l,-.196,.177,0,.119,.392,.365,"#ffe2aa"),d(l,0,.401,0,.47,.123,.444,ut),d(l,-.194,.281,.185,.135,.071,.073,Pn),Yt(f=>d(l,.128*f,.309,0,.131,.087,.33,"#ffe2aa",0,0,f*-.68))}),Ce(e,0,.237+n*.121,0,1.481-.159*n,.166,Pn,32)}Ce(e,0,.557,0,.983,.044,"#c38b59",32),Yt(n=>Ae(t,n*1.684,0,1.129,.963,2))}),ki("eiffel","\u6668\u5149\u94C1\u5854",3,3,t=>{sf(t,3,3);let e="#ab613e",n="#834540",i=[.061,1.001];for(let[r,a]of[[.617,.787],[1.183,.544],[1.963,.367],[2.573,.252],[3.197,.146],[4.188,.108]]){let[s,o]=i;Rn(4,0,(l,f,u)=>{let h=C(t,0,0,0,u);G(h,o,s,o,a,r,a,o*.14+.053,e),s>.2?(G(h,o,s,o,-a,r,a,.041,n),G(h,-o,s,o,a,r,a,.041,n),d(h,0,r,a,2*a+.086,.057,.074,fl)):(d(h,o,.096,o,.334,.146,.334,Pn),Yt(p=>G(h,p*.819,.428,.819,p*.274,1.14,.543,.092,n)))}),i=[r,a]}for(let[r,a]of[[1.163,1.458],[2.563,.798],[4.206,.498]])d(t,0,r,0,a,.122,a,n),d(t,0,r+.081,0,a+.028,.057,a+.028,pt),d(t,0,r+.202,0,a*.722,.174,a*.722,vt),d(t,0,r+.29,0,a*.829,.044,a*.829,e);k(t,0,4.725,0,.018,.098,.651,e,8),H(t,0,5.07,0,.055,.055,.055,pt)}),ki("pagoda","\u4E91\u677E\u5B9D\u5854",3,3,t=>{sf(t,3,3),Ce(t,0,.117,0,1.063,.176,ut,8),Xs(t,1.276,.856,4);let e="#b33622",n="#217769";for(let i=0;i<5;i++){let r=1.197-i*.117,a=.2+i*.641;d(t,0,a+.224,0,r*1.21,.451,r*1.21,e),Rn(4,0,(s,o,l)=>{let f=C(t,0,a,0,l);Bn(3,.362*r,u=>{d(f,u,.22,.606*r,.224*r,.297,.019,i===0?Dr:of),d(f,u,.22,.622*r,.028,.326,.029,e)}),d(f,.632*r,.216,.632*r,.094,.472,.094,e),G(f,.863*r,.444,.863*r,r,.558,r,.068,n),H(f,.971*r,.391,.971*r,.047,.068,.047,pt)}),Ie(t,0,a+.379,0,2*r,.288,2*r,pt,r,r),Ie(t,0,a+.403,0,2.035*r,.269,2.035*r,n,i===4?.228:r,i===4?.228:r)}k(t,0,3.692,0,.01,.105,.581,pt,8),Bn(3,.114,i=>H(t,0,3.642+i,0,.116,.072,.116,pt))}),ki("carousel","\u6728\u9A6C\u5706\u821E\u66F2",3,3,t=>{Ce(t,0,.126,0,1.317,.241,Eh,24),Ce(t,0,.235,0,1.341,.066,pt,24);let e=C(t,0,.262,0);Be(e,"y",.313),Ce(e,0,.036,0,1.312,.086,ut,24),Ce(e,0,.725,0,.424,1.353,Fi,16),Rn(8,.411,(n,i,r)=>d(e,n,.721,i,.195,.826,.048,pt,r)),Rn(8,.942,(n,i,r,a)=>{let s=C(e,n,.496+a%2*.18,i,r);Ce(e,n,.726,i,.033,1.352,pt,8);let o=ym[a%6];H(s,0,0,0,.255,.132,.121,st),d(s,.164,.111,0,.124,.291,.148,st,0,0,-.221),H(s,.228,.237,0,.124,.08,.084,st),d(s,.098,.178,0,.055,.176,.113,o,0,0,-.22),d(s,-.043,.052,0,.184,.106,.246,o),Yt(l=>{d(s,.172*l,-.132,0,.063,.173,.095,ut,0,0,l*.483),H(s,.203,.261,l*.075,.018,.018,.018,Ph)})}),Ce(e,0,1.385,0,1.307,.208,Fi,24),Ce(e,0,1.298,0,1.334,.067,pt,24),Rn(24,1.303,(n,i,r,a)=>H(e,n,1.396,i,.053,.053,.053,a%2?st:of)),k(e,0,1.818,0,.086,1.414,.726,st,24),Rn(12,1.392,(n,i)=>G(e,n,1.494,i,0,2.239,0,.118,Fi,.129)),Ch(e,0,2.159,0,1.017,Gr),H(e,0,2.187,0,.143,.135,.143,pt)}),ki("observatory","\u94F6\u6CB3\u5929\u6587\u53F0",3,3,t=>{sf(t,3,3),Ce(t,0,.142,0,1.125,.231,Pn,24),Ce(t,0,.636,0,1.022,.896,st,24),Rn(12,1,(i,r,a,s)=>{s?At(t,i,.679,r,.278,.401,a,Pn,vt,!1):Qe(t,i,.239,r,.429,.604,0,Gr)}),Xs(t,1.397,.728,5),Ce(t,0,1.126,0,1.118,.169,vt,24),Ce(t,0,1.227,0,1.133,.043,pt,24),H(t,0,1.188,0,1.051,1.062,1.051,af,1);let e=C(t,0,1.212,0,.337);Yt(i=>re(e,.216*i,0,0,1.017,.041,Gr,32,0,Xa));let n=C(e,0,0,0,0,.899);Ce(n,0,1.218,0,.251,.756,st),Ce(n,0,1.124,0,.289,.166,pt),Ce(n,0,1.573,0,.309,.204,vt),Ce(n,0,1.683,0,.226,.023,Eo),Yt(i=>Ae(t,i*.974,0,.744,.841,2))}),ki("clocktower","\u91D1\u949F\u62A5\u65F6\u5854",2,2,t=>{xt(t,0,0,1.868,1.891,Pn),d(t,0,.112,0,1.344,.204,1.344,fl),d(t,0,1.486,0,1.023,2.617,1.023,"#dc9a50"),Rn(4,0,(e,n,i)=>{let r=C(t,0,0,0,i);Bn(3,.24,a=>{ha(r,a,.942,.516,.142,1.175,vt),d(r,a+.093,1.488,.539,.057,1.316,.071,ut)}),d(r,.506,1.394,.506,.133,2.436,.133,Pn),X9(r,0,2.785,.594,.492),Ie(r,.658,3.507,.658,.174,.393,.174,pt),ha(r,0,.211,.514,.416,.631,Dr)}),d(t,0,2.806,0,1.178,1.19,1.178,vt);for(let e of[.841,2.204,3.416])d(t,0,e,0,1.374,.148,1.374,pt);Ie(t,0,3.478,0,1.352,.716,1.352,"#285667",.583,.583),d(t,0,4.294,0,.6,.266,.6,pt),Ie(t,0,4.418,0,.678,.916,.678,vt),H(t,0,5.354,0,.071,.146,.071,pt),Xs(t,.893,.742,4)}),ki("triumph","\u51EF\u65CB\u4E4B\u95E8",3,2,t=>{xt(t,0,0,2.913,1.954,"#d5c6b8");let e="#f6d097";Yt(n=>{let i=n*.858;d(t,i,.111,0,.823,.202,1.317,Pn),d(t,i,.821,0,.736,1.391,1.147,ut),d(t,i,1.257,0,.881,.126,1.247,e),Yt(r=>{d(t,i,.768,r*.571,.424,.722,.047,fl),H(t,i,.963,r*.611,.137,.137,.066,Pn),Ie(t,i,.452,r*.611,.297,.407,.154,Pn,.139,.117),Yt(a=>{Ce(t,i+a*.307,.699,r*.553,.082,1.048,st,8),Ce(t,i+a*.307,1.153,r*.553,.104,.085,Pn,8)})}),Ae(t,1.311*n,0,.759,.844,2),Ae(t,1.311*n,0,-.759,.844,2)});for(let n=-5;n<=5;n++){let i=n*.281;d(t,.709*Math.sin(i),1.116+.709*Math.cos(i),0,.206,.453,1.143,e,0,0,-i)}d(t,0,1.749,0,2.467,.329,1.162,ut),d(t,0,1.945,0,2.623,.135,1.307,Pn),d(t,0,2.126,0,2.362,.272,1.086,st),Yt(n=>{Bn(9,.234,i=>d(t,i,2.133,n*.556,.148,.139,.023,Pn)),H(t,n*.313,2.584,0,.369,.109,.081,pt).rotation.z=n*.534,H(t,n*.244,2.488,0,.286,.079,.063,fl).rotation.z=n*.337}),H(t,0,2.437,0,.166,.236,.143,pt),H(t,0,2.716,0,.101,.103,.093,pt)}),ki("pyramid","\u6C34\u6676\u91D1\u5B57\u5854",3,3,t=>{xt(t,0,0,2.893,2.893,ut,.084),d(t,0,.09,0,2.653,.031,2.653,"#3fa2be");function e(n,i,r){let a=C(t,n,.096,i);a.scale.setScalar(r),Ie(a,0,0,0,2,1.621,2,"#53b8d1"),Rn(4,0,(s,o,l)=>{let f=C(a,0,0,0,l);G(f,1,0,1,0,1.638,0,.061,st);for(let u=1;u<6;u++){let h=u/6;Yt(p=>G(f,(2*h-1)*p,0,1,p*h,1.62*(1-h),h,.023,Eo))}d(f,0,.04,1,2,.098,.053,vt)}),H(a,0,1.617,0,.092,.091,.092,pt)}e(0,-.329,.943),Yt(n=>e(.923*n,.922,.379)),xt(t,0,.982,.796,1.025,st,.129),d(t,0,.243,.589,.517,.31,.181,vt),Ie(t,0,.393,.589,.635,.255,.272,pt),Yt(n=>d(t,n*.116,.244,.696,.197,.27,.035,Eo))}),ki("temple","\u6668\u66E6\u795E\u6BBF",3,3,t=>{sf(t,3,3);for(let n=0;n<3;n++)d(t,0,.067+n*.089,0,2.561-n*.164,.089,2.708-n*.155,Pn);d(t,0,.887,0,1.456,1.18,1.544,"#deb377"),Qe(t,0,.294,.772,.653,.972,0,Dr);function e(n,i){Ce(t,n,.377,i,.146,.156,ut,8),k(t,n,.901,i,.092,.119,.939,st,10),Ce(t,n,1.39,i,.146,.144,ut,10),d(t,n,1.506,i,.298,.102,.287,st)}Yt(n=>{Bn(6,.354,i=>e(i,n*1.08)),Bn(4,.431,i=>e(n*.886,i))}),d(t,0,1.626,0,2.277,.137,2.597,Pn),d(t,0,1.747,0,2.398,.117,2.713,st),un(t,0,1.799,0,2.441,.637,2.719,"#ce5d35"),Yt(n=>{un(t,0,1.801,n*1.36,2.238,.564,.046,ut),un(t,0,1.824,n*1.384,1.947,.466,.036,Pn),Ji(t,0,2.032,n*1.408,.143,.049,pt),d(t,n*.569,2.115,0,1.399,.092,2.864,st,0,0,-n*.477)})}),ki("palace","\u84DD\u6E7E\u7687\u5BAB",4,3,t=>{let e="#159194";xt(t,0,0,3.916,2.927,Pn),d(t,0,.141,-.289,3.612,.227,1.958,ut),d(t,0,.838,-.329,3.116,1.228,1.516,"#ffa870"),d(t,0,1.465,-.329,3.259,.167,1.645,st);function n(i,r,a,s){Ce(t,i,a,r,s*.991,s*.43,ut),H(t,i,a+.673*s,r,s,1.025*s,s,e,1),Ce(t,i,a+.289*s,r,s*1.038,.062,pt),k(t,i,a+1.658*s,r,.026,.528*s,.743*s,e),H(t,i,a+2.042*s,r,.102*s,.223*s,.102*s,pt)}n(0,-.228,1.576,.741),Yt(i=>{Ce(t,i*1.339,.99,.237,.378,1.473,ut,12),Rn(8,.369,(r,a,s)=>ha(t,r+i*1.339,1.064,a+.237,.141,.473,vt,s)),n(i*1.339,.237,1.742,.416),Bn(4,.306,r=>At(t,i*1.556,.896,r-.348,.193,.562,i*Xa)),ha(t,.713*i,.36,.436,.255,.798,vt),Yt(r=>Ae(t,i*(1.349+.226*r),0,1.063,1.091,2))}),d(t,0,.912,.429,.997,1.431,.47,ut),ha(t,0,.249,.681,.772,1.207,e),ha(t,0,.249,.711,.554,1.03,vt),Ie(t,0,1.614,.432,1.176,.26,.655,e,.65,.313),Xs(t,1.147,1.326,5)}),ki("greenhouse","\u851A\u84DD\u6C34\u6676\u5BAB",4,3,t=>{sf(t,4,3);let e="#6ccac8";d(t,0,.427,-.136,3.323,.796,1.612,e),d(t,0,.179,-.136,3.401,.302,1.649,Pn),k(t,0,.824,-.136,.797,.797,3.336,e,24,0,Xa),Bn(11,.335,n=>{re(t,n,.821,-.136,.812,.042,st,24,0,Xa),Yt(i=>d(t,n,.557,-.135+i*.818,.063,.526,.076,ut))}),Yt(n=>{d(t,0,.821,-.136+n*.819,3.428,.068,.055,ut),Bn(5,.361,i=>d(t,n*1.669,.579,i-.122,.072,.99,.056,st)),Bn(4,.332,i=>Qt(t,n*1.12+i,.024,.968,n>0?Fi:pt,.136))}),Ce(t,0,.844,-.134,.934,1.642,Gr,16),H(t,0,1.552,-.134,.932,.916,.932,Eo,1),Rn(8,0,(n,i,r,a)=>{a<4&&re(t,0,1.548,-.134,.94,.035,st,24,0,r)}),Rn(12,.926,(n,i)=>Ce(t,n,.886,i-.134,.047,1.472,ut,8)),Ce(t,0,1.628,-.134,.998,.116,st,24),Ce(t,0,2.438,-.134,.253,.115,st),H(t,0,2.509,-.134,.19,.18,.19,pt),d(t,0,.539,.783,.893,1.023,.533,ut),un(t,0,1.039,.783,1.083,.452,.648,Gr),Qe(t,0,.099,1.053,.539,.826,0,vt),Xs(t,1.24,.946,2)}),ki("opera","\u8D1D\u58F3\u6B4C\u5267\u9662",4,3,t=>{xt(t,0,0,3.969,2.945,"#d6c3ab"),d(t,0,.156,-.194,3.526,.277,2.023,Pn),d(t,0,.571,-.299,3.053,.535,1.674,vt),d(t,0,.844,-.299,3.269,.106,1.846,ut),Bn(12,.26,n=>d(t,n,.57,.544,.059,.552,.054,pt)),Xs(t,1.356,2.727,6),Yt(n=>{Bn(6,.272,i=>d(t,1.528*n,.573,i-.279,.069,.527,.061,Pn)),vm(t,n*1.704,1.137)});function e(n,i,r,a,s,o){let l=C(t,n,.89,i,r),f=17;for(let u=0;u<f;u++){let h=u/(f-1)*2-1,p=Math.sqrt(1-h*h),m=s*(.174+.826*p),_=o*(.121+.442*p);G(l,h*a*.627,0,-o*.57,h*a,m,_,a*.169,u%2?ut:st,.155),d(l,h*a,m*.498,_-.043,a*.136,m,.091,u%3?vt:"#417c93"),G(l,h*a,0,_+.009,h*a,m,_+.009,.028,"#bf884e")}}e(-.694,-.433,-.208,.694,1.312,1.238),e(.739,-.498,.173,.614,.998,1.174),e(0,-.225,0,.627,1.883,1.586),e(-1.066,.211,-.122,.542,.817,.831),e(.942,.13,.236,.565,.679,.911)}),ki("arena","\u5F69\u8679\u4F53\u80B2\u573A",4,4,t=>{let e=C(t);e.scale.set(.953,1,.823),Ce(e,0,.15,0,1.952,.281,vt,32),Ce(e,0,.309,0,1.824,.087,"#ed7d54",32),Rn(28,1.842,(n,i,r,a)=>{let s=C(e,n,0,i,r);d(s,0,.495,0,.426,.467,.206,a%2?af:vt),d(s,0,.585,.114,.111,.608,.131,st,0,.198),d(s,0,.889,.034,.433,.121,.237,a%2?ut:pt);for(let o=0;o<3;o++)d(s,0,.411+o*.139,-.348+o*.124,.346+o*.031,.228,.153,ym[(a>>2)%6])}),d(t,0,.362,0,2.384,.032,1.35,"#45ae66"),Bn(6,.396,n=>d(t,n+.097,.379,0,.195,.011,1.346,"#55bd6e")),re(t,0,.389,0,.257,.015,st,16,Xa),d(t,0,.39,0,.029,.011,1.225,st),Yt(n=>{d(t,0,.39,n*.604,2.244,.018,.031,st),d(t,n*1.118,.39,0,.031,.018,1.228,st),d(t,n*.841,.39,0,.026,.018,.678,st),Yt(i=>{d(t,n*.98,.39,i*.339,.287,.018,.032,st),d(t,n*1.122,.496,i*.216,.032,.219,.034,st);let r=C(t,n*1.437,0,i*1.206,n*i*.718);Ce(r,0,.771,0,.047,1.497,vt,8),d(r,0,1.546,0,.633,.368,.122,vt),Bn(4,.143,a=>d(r,a,1.556,.065,.117,.269,.043,of))}),d(t,n*1.122,.602,0,.032,.031,.474,st)}),d(t,0,.371,1.581,1.241,.692,.354,af),d(t,0,.758,1.577,1.422,.142,.46,ut),Bn(4,.272,n=>d(t,n,.288,1.758,.21,.553,.049,vt))}),ki("globe","\u661F\u73AF\u7EAA\u5FF5\u9986",2,2,t=>{Ce(t,0,.109,0,.929,.2,Pn,24),k(t,0,.376,0,.601,.771,.389,af,24),Rn(16,.68,(i,r,a)=>d(t,i,.364,r,.056,.412,.102,ut,a,-.369)),Ce(t,0,.573,0,.747,.1,pt,24),Ce(t,0,.687,0,.323,.187,vt);let e=C(t,0,1.563,0,.353,0,-.339);re(e,0,0,0,.901,.047,pt,36),Ce(e,0,0,0,.037,1.919,pt);let n=C(e);Be(n,"y",.185),H(n,0,0,0,.738,.738,.738,"#297fc3",1),Bn(5,.225,i=>re(n,0,i,0,Math.sqrt(.74**2-i*i),.013,Eo,24,Xa)),Rn(8,0,(i,r,a)=>re(n,0,0,0,.74,.013,Eo,24,0,a*.5));for(let[i,r,a,s]of[[0,.589,.302,.198],[.38,.293,.226,.188],[.266,-.072,.171,.306],[1.911,.264,.24,.206],[2.031,-.072,.176,.199],[-1.234,.245,.179,.276],[-.917,-.24,.207,.256],[-.798,-.538,.139,.207],[2.646,-.533,.189,.167]]){let o=C(n,0,0,0,i,-r);H(o,0,0,.727,a,s,.076,"#8bd14c")}Yt(i=>Ae(t,i*.756,0,.734,.793,2))}),ki("balloon","\u70ED\u6C14\u7403\u9A7F\u7AD9",2,2,t=>{xt(t,0,0,1.89,1.92,Pn),Ce(t,0,.118,0,.813,.211,fl),Ce(t,0,.233,0,.832,.057,ut),Xs(t,.918,.67,3),d(t,0,.498,0,.711,.523,.711,"#a15b31"),Bn(3,.18,n=>d(t,0,.532+n,0,.763,.062,.763,pt)),Rn(4,.462,(n,i,r)=>{G(t,n,.732,i,n*.569,1.552,i*.569,.038,Dr),d(t,n,.522,i,.079,.429,.079,ut)},cl/4),Ce(t,0,1.337,0,.116,.323,vt),H(t,0,1.503,0,.096,.201,.096,of);let e=C(t,0,2.518,0);Be(e,"y",.119),k(e,0,-.624,0,.765,.214,.809,Fi,16),Ce(e,0,-.993,0,.267,.145,Fi),Rn(12,.452,(n,i,r,a)=>{let s=C(e,n,0,i,r),o=a%2?Fi:pt;H(s,0,0,0,.281,.938,.466,o,1),k(s,0,-.637,-.153,.233,.064,.739,o,8,.287),H(s,0,-.094,.429,.233,.131,.069,st)}),Ce(e,0,.567,0,.424,.679,Fi),H(e,0,.837,0,.373,.142,.369,pt),Yt(n=>wt(t,n*.765,0,.756,.151))}),ki("leaning","\u767D\u77F3\u659C\u5854",2,2,t=>{Ce(t,0,.063,0,.948,.124,Pn,24);let e=C(t,-.194,.123,0,0,0,-.124);Ce(e,0,1.35,0,.458,2.7,"#b57951",24),Ce(e,0,2.961,0,.294,.409,Dr,16);for(let n=0;n<7;n++){let i=n*.45,r=n===6?.394:.573;Ce(e,0,i+.043,0,r+.09,.113,st,24),Ce(e,0,i+.126,0,r+.037,.057,Pn,24),Rn(13,r,(a,s,o)=>{Ce(e,a,i+.284,s,.047,.373,ut,8),d(e,a,i+.411,s,.133,.076,.124,st,o)})}Ce(e,0,2.761,0,.661,.113,st,24),Ce(e,0,3.193,0,.521,.123,ut,24),Ch(e,0,3.244,0,1.225,Fi),Yt(n=>Ae(t,n*.776,0,-.735,.991,2))}),ki("sailtower","\u5E06\u5F71\u9152\u5E97",3,3,t=>{sf(t,3,3);let e="#2787b4";Ce(t,0,.173,0,1.182,.288,ut,24),Ce(t,0,.409,0,1.051,.21,vt,24),Ce(t,0,.597,0,1.172,.173,st,24),Xs(t,1.429,1.05,6);let n=C(t,0,0,0,.174);Ce(n,-.688,2.509,0,.157,4.57,st),k(n,-.688,5.101,0,.018,.069,.867,vt,8);for(let i=0;i<18;i++){let r=i/18,a=.749+.212*i,s=1.441*(1-r)+.817*Math.sin(r*cl),o=.931*(1-r*.756),l=s*.5-.68;d(n,l,a,0,s,.211,o,i%3===0?Gr:e),d(n,l,a+.099,0,s+.112,.041,o+.112,st),i%3===0&&Yt(f=>{let u=r+.1667;G(n,s-.68,a-.091,o*.501*f,1.441*(1-u)+.817*Math.sin(u*cl)-.68,a+.541,.466*(1-u*.756)*f,.094,st)})}Yt(i=>{G(n,-.668,.581,i*.61,-.689,4.769,i*.167,.128,st),G(n,.768,.591,i*.695,-.689,4.769,i*.167,.109,ut)}),Ce(n,-.902,3.948,.043,.457,.171,st,24),Ce(n,-.902,4.047,.043,.403,.052,"#4e977b",24),Yt(i=>d(n,-.902+i*.092,4.079,.043,.056,.017,.278,st)),d(n,-.902,4.079,.043,.158,.017,.048,st)})];var Pt="#202b48",ft="#95afbe",We="#fff0c9",ni="#fff09d",pa="#acfff3",dl="#25b9d4";function ma(t,e,n,i){let r=[];function a(s,o,l,f){r.push({id:"link_"+t+"_"+s,theme:t,name:o,w:l,d:l,build(u){let h=l/3;d(u,0,.023,0,l-.036,.049,l-.036,i),d(u,0,.053,0,l-.055,.024,l-.055,e);let p=C(u,0,.065,0);p.scale.setScalar(h);for(let m of E){d(p,m*1.417,.008,0,.028,.016,2.84,n),d(p,0,.008,m*1.417,2.84,.016,.028,n);for(let b of E)d(p,m*1.395,.018,b*1.395,.085,.028,.085,i,Me/2);let _=m*1.19;if(t==="wild")for(let b of E)d(p,m*1.298,.046,b*.73,.15,.092,.574,i),oe(4,.128,(x,v)=>Qt(p,m*1.298,.089,b*.73+x,v%2?"#f58099":ni,.074));else t==="ki"?(d(p,m*1.327,.081,-.329,.089,.16,1.885,i),d(p,m*1.327,.166,-.329,.114,.055,1.916,ne),oe(4,.614,b=>{d(p,m*1.327,.13,b-.329,.125,.264,.128,i),d(p,m*1.327,.271,b-.329,.147,.059,.146,n)})):(d(p,m*1.334,.011,0,.087,.021,2.391,i),oe(4,.586,b=>{d(p,m*1.334,.024,b,.044,.014,.297,t==="hero"?Oe:ni),oe(4,.038,x=>d(p,m*1.334,.024,b+x+.293,.083,.016,.017,ft))}));t==="wild"||t==="ki"?(wt(p,_,.01,1.18,.168),Qt(p,_-.145*m,.014,1.22,t==="wild"?"#ff688d":"#ffae28",.085)):(d(p,m*.95,.015,1.28,.67,.03,.12,i),oe(5,.1,b=>d(p,m*.95+b,.035,1.28,.045,.012,.092,n,-.35)));let g=C(p,m*.536,0,1.255);O(g,0,0,0,.075,.085,i,8),O(g,0,.084,0,.046,.165,ne,8),ia(O(g,0,.235,0,.061,.084,t==="hero"?Oe:ni,8),t==="hero"?"#87e8ff":"#ffe197",.48,1.26,.21),O(g,0,.319,0,.071,.026,i,8)}for(let m=0;m<6;m++)d(p,0,.011,1.33-m*.169,.83,.021,.154,n);f(C(p,0,.021,-.065))}})}return[r,a]}function Ga(t,e,n,i,r,a,s=.48){let o=Be(C(t,e,n,i),"y",.68),l=C(o,0,0,0,0,Me+s);re(l,0,0,0,r,.023,a,48);for(let f of E)xe(l,f*r,0,0,r*.105,f<0?Oe:$)}function ii(t,e,n,i,r,a,s,o=0){let l=C(t,e,n,i,0,0,o);k(l,0,a*.19,0,r,.01,a*.38,s,6),k(l,0,a*.605,0,r*.79,r,a*.45,s,6),k(l,0,a*.915,0,0,r*.79,a*.17,pa,6)}function Qi(t,e,n,i,r,a){let s=at(C(t,e,n,i),"float",1.7,.066);ii(s,0,-r,0,r*.68,2*r,a),Ga(t,e,n,i,r*1.23,$)}function an(t,e,n,i,r,a,s,o=L,l=16,f=dl){let u=C(t,e,n,i);O(u,0,0,0,r,a,s,2*l),O(u,0,a*.29,0,r+.013,a*.52,f,2*l);for(let h of[.03,.83])O(u,0,a*h,0,r+.045,.058,o,2*l);return pe(l,r+.014,(h,p,m,_)=>{if(d(u,h,a*.56,p,.035,a*.57,.036,o,m),_%3===1){let g=C(u,h,0,p,m);d(g,r*2.3/l,a*.648,0,r*3/l,.038,.023,Oe)}}),n+a}function Sn(t,e,n,i,r,a,s=L){let o=C(t,e,n,i);d(o,0,.288,0,r,.576,.15,s);for(let l of E)d(o,l*r*.208,.249,.081,r*.39,.484,.028,Jn),d(o,l*r*.208,.383,.101,r*.39,.037,.016,Oe),d(o,l*.044,.226,.115,.018,.105,.026,$);d(o,0,.56,.06,r+.18,.075,.27,a),d(o,0,.53,.198,r+.12,.028,.014,ni),d(o,0,.018,.16,r+.135,.036,.24,s)}function _n(t,e,n,i,r,a=ne){k(t,e,n+r*.48,i,.014,.045,r*.96,a,10);for(let s of[.18,.29,.75])O(t,e,n+r*s,i,.054,.035,ft,10);xe(t,e,n+r,i,.041,ni)}function Er(t,e,n,i,r,a,s=!1){let o=C(t,e,n,i,0,s?0:-Me);Le(o,0,0,0,r,Pt,.09),re(o,0,0,.046,r,.031,a,36);let l=Be(C(o,0,0,.068),"z",1.45);pe(9,0,(f,u,h)=>{let p=C(l,0,0,0,0,0,h);d(p,.025,r*.51,0,r*.195,r*.73,.028,ft,0,.06,.24)}),Le(o,0,0,.092,r*.24,a)}function Ms(t,e,n,i,r,a,s=$){let o=C(t,e,n,i);re(o,0,0,0,r,.104,a,48),re(o,0,0,.091,r,.023,s,48),pe(16,r,(l,f,u)=>d(o,l,f,0,.067,.242,.215,s,0,0,-u))}var[i5,ui]=ma("realm","#91b563","#ece0ba","#776352");var Rh="#588136",Gs="#9195a7",Ya="#393448",mc="#95324a",Sm="#be7438";function Ra(t,e,n,i,r,a,s){let o=C(t,e,0,n),l=Math.ceil(r/.93);for(let f=0;f<l;f++)en(o,0,f*r/l,0,i,r/l,a,a===Ya?ne:We,8);pe(8,i,(f,u,h)=>{d(o,f,r*.49,u,.064,r,.075,a,h),d(o,f,r+.079,u,i*.388,.171,.126,a,h)}),s?Ta(o,0,r+.066,0,i*1.23,i*2.43,s):Ei(o,0,r,0,a===Ya?Y:ce)}function Tm(t,e,n,i,r,a,s){let o=Be(C(t,e,n,i),"z",.64);re(o,0,0,0,r*.78,.034,se,32),pe(a,0,(l,f,u)=>{let h=C(o,0,0,0,0,0,u);d(h,0,r/2,0,.042,r,.04,se),d(h,.053,r*.74,0,a>6?.119:.185,r*.48,.062,s)}),Le(o,0,0,.036,.093,$,.108)}function Am(t,e,n,i,r){let a=C(t,e,0,n);for(let s=0;s<8;s++)k(a,0,.055+s*.11,0,i*Math.sqrt(1-((s+1)/8)**2),i*Math.sqrt(1-(s/8)**2),.11,Rh,28).scale.z*=.91/i;d(a,0,.31,.523,i*1.48,.62,.39,We),Ie(a,0,.591,.506,i*1.72,.148,.55,yt,i*1.21,.39),Le(a,0,.344,.735,.325,r),re(a,0,.344,.762,.327,.042,se),Le(a,0,.344,.802,.049,$);for(let s of E)Vr(a,s*i*.557,.357,.754,.128,se,ni);oe(7,i*.189,(s,o)=>Qt(a,s,.713,.627,o%2?Y:L,.063)),d(a,-i*.377,.852,-.158,.163,.519,.172,Sm),d(a,-i*.377,1.11,-.158,.214,.084,.214,se)}function Lh(t,e=yt){for(let n of E){let i=C(t,n*.849,0,-.322);k(i,0,.744,0,.061,.197,1.49,se,8),pe(6,.284,(r,a,s,o)=>{let l=1.33+o%3*.237;G(i,0,.601,0,r,l,a,.078,se),H(i,r,l,a,.289,.357,.296,o%2?e:Rh,1)}),H(i,0,1.956,0,.388,.365,.421,e,1)}}function Ih(t,e,n=Gs){for(let i=-3;i<=3;i++){let r=e*(1-Math.abs(i)*.181);k(t,i*.341,r/2,-.46,.175,.423,r,n,7),k(t,i*.341,r+.179,-.46,.019,.181,.367,L,7)}}function Uh(t,e,n,i){let r=at(C(t,e,n,i),"float",3,.043);pe(6,.113,(a,s,o,l)=>ii(r,a,0,s,.074,l%2?.331:.211,l%2?$:Y)),k(t,e,n-.087,i,.297,.099,.226,Ya,10)}ui("shire","\u590F\u5C14\u5706\u95E8\u5C45",2,t=>{Am(t,0,0,1.17,ce),Ae(t,.93,0,-.635,.964)});ui("orchard","\u888B\u5E95\u679C\u5E84",3,t=>{Lh(t,$),Am(t,0,.203,1.053,mc);for(let e of E)pn(t,e*.831,0,1.14,.674,se)});ui("mill","\u7EFF\u4E18\u98CE\u78E8\u574A",3,t=>{Am(t,.304,.14,.921,se),Ra(t,-.575,-.239,.408,1.565,We,mc),Tm(t,-.575,1.227,.328,.804,4,We)});ui("inn","\u8DC3\u9A6C\u65C5\u820D",3,t=>{be(t,-.28,-.17,1.448,1.39,2,We,mc,"gable","timber"),be(t,.709,.268,.789,1.104,1,We,se,"gable","timber"),Ei(t,-.259,1.836,0,mc)});ui("brew","\u9EA6\u6EAA\u917F\u9152\u574A",2,t=>{be(t,0,-.273,1.941,1.284,1,We,Rh,"gable","timber"),Tm(t,.539,.661,.648,.573,12,Sm);for(let e of[-.858,-.46])en(t,e,0,.801,.157,.436,se,ne,0)});ui("haven","\u5E7D\u8C37\u957F\u5ECA",4,t=>{Lh(t,$),be(t,0,.32,2.024,.847,2,L,ce,"hip","arch"),Ra(t,-.464,-.473,.376,1.94,L,ce),Fn(t,0,0,1.095,1.31)});ui("goldwood","\u91D1\u53F6\u6811\u5BAB",4,t=>{Lh(t,$),O(t,0,0,0,.225,1.817,se),en(t,0,1.141,0,.694,.685,We,$,12),Ta(t,0,1.816,0,.835,.86,ce);for(let e=0;e<20;e++)d(t,.65*Math.sin(e*.279),.055+e*.055,.65*Math.cos(e*.279),.247,.062,.4,se,e*.279)});ui("swan","\u5929\u9E45\u767D\u6E2F",3,t=>{en(t,0,0,0,.755,.894,L,$,12);for(let e of E)for(let n=0;n<5;n++)ii(t,e*(.49+n*.151),.48,.32-n*.221,.173,.716+n*.261,L,-e*.119);Qi(t,0,1.465,0,.433,Oe)});ui("moon","\u6708\u6CC9\u5723\u5802",3,t=>{Ra(t,0,-.546,.535,1.617,L,ce),O(t,0,0,.566,.62,.196,Oe),re(t,0,.184,.566,.61,.061,We,36,Me),re(t,0,1.028,.563,.49,.073,$),Qi(t,0,1.025,.563,.246,ce)});ui("grey","\u7070\u6E2F\u5F15\u822A\u5854",3,t=>{Ra(t,0,-.24,.59,2.638,Gs),Uh(t,0,2.841,-.24);for(let e of E)be(t,e*.715,.402,.716,.817,1,We,ce,"hip","arch")});ui("white","\u767D\u57CE\u4E03\u91CD\u53F0",4,t=>{for(let e=0;e<7;e++){let n=1.212-e*.132;O(t,0,e*.294,-e*.024,n,.291,L,36),pe(24,n,(i,r,a)=>d(t,i,e*.294+.177,r-e*.024,.052,.116,.021,ne,a)),O(t,0,e*.294+.261,-e*.024,n+.031,.049,ft,36)}Ra(t,0,-.166,.297,2.806,L,ne),er(t,0,0,1.241,.447,.544,$,se)});ui("mark","\u91D1\u9B03\u738B\u5385",3,t=>{be(t,0,0,1.859,1.5,2,se,$,"gable","timber");for(let e of E)G(t,e*.875,1.361,.831,-e*.262,2.123,.831,.082,se),Ei(t,e*.994,0,.895,ce);Fn(t,0,0,1.104,1.05)});ui("fort","\u5723\u76D4\u5C71\u5821",4,t=>{Ih(t,1.653);for(let e of E)Ra(t,e*.851,.332,.384,1.329,Gs);d(t,0,.46,.407,1.57,.926,.534,Gs),er(t,0,0,.704,.696,.815,We,se),oe(7,.159,e=>d(t,e,.986,.593,.094,.139,.14,Gs))});ui("watch","\u98CE\u4E91\u5C97\u54E8",2,t=>{Ra(t,-.15,-.135,.669,1.483,Gs);for(let e=0;e<5;e++)d(t,.905*Math.sin(e*.46),.192+e*.094,.905*Math.cos(e*.46),.24,.385+e*.188,.241,Gs,e*.46)});ui("fire","\u7FA4\u5C71\u70FD\u706B\u53F0",3,t=>{Ih(t,1.327),Ra(t,0,.317,.511,1.195,Gs),Uh(t,0,1.393,.317);for(let e of E)Ae(t,e*.867,0,.596,.917,1)});ui("gate","\u661F\u7EB9\u77FF\u95E8",3,t=>{Ih(t,1.797,Ya),er(t,0,0,.075,1.206,1.47,ft,ne),re(t,0,1.48,.126,.325,.037,Oe);for(let e of E)ii(t,e*.687,0,.492,.2,1.301,Oe)});ui("forge","\u5B64\u5C71\u953B\u9020\u7089",3,t=>{be(t,0,0,1.46,1.385,1,Gs,Ya,"hip","arch");for(let e of E)Ra(t,e*.873,-.26,.342,e<0?1.425:1.793,Ya),Uh(t,e*.873,e<0?1.65:2.01,-.26);Tm(t,0,.767,.863,.428,8,$)});ui("treasure","\u5C71\u8179\u5B9D\u5E93",3,t=>{Ih(t,1.176),en(t,0,0,.203,.887,.848,Ya,Sm,10),pe(9,.581,(e,n,i,r)=>ii(t,e,.85,n+.203,.193,.395+r*.062,$)),Qi(t,0,1.889,.109,.427,Oe)});ui("lake","\u957F\u6E56\u6C34\u69AD",3,t=>{O(t,0,0,0,1.301,.044,Oe);for(let e of E){for(let n of E)O(t,e*.724,0,n*.432,.079,.396,se);be(t,e*.511,-.159,.953,1.166,e<0?2:1,We,e<0?mc:ce,"gable","timber",.383)}d(t,0,.366,0,2.363,.081,1.994,se),Fn(t,0,0,1.232,.692,6)});ui("isengard","\u9ED1\u66DC\u56DB\u68F1\u5854",4,t=>{Ra(t,0,0,.516,2.694,Ya);for(let e of E)for(let n of E)Ie(t,e*.471,0,n*.471,.564,3.642,.564,Ya,.036,.036);Qi(t,0,3.216,0,.294,Y)});ui("crater","\u672B\u65E5\u706B\u5C71\u6BBF",4,t=>{for(let e=0;e<7;e++)k(t,0,.152+e*.29,0,1.071-e*.12,1.279-e*.12,.321,e%2?Ya:"#60353b",10);re(t,0,2.055,0,.382,.081,Y,28,Me),Uh(t,0,2.244,0),er(t,0,0,1.13,.663,.688,ne,Y)});ui("veil","\u6697\u5F71\u53CC\u5821",3,t=>{for(let e of E)Ra(t,e*.697,0,.453,e<0?2.014:1.463,Ya,mc);d(t,0,1.117,0,1.202,.418,.566,Ya),oe(5,.182,e=>d(t,e,1.126,.299,.048,.191,.035,Y))});ui("ranger","\u6E38\u4FA0\u6797\u5C4B",2,t=>{Lh(t),be(t,0,.269,1.269,1.082,1,We,Rh,"gable","timber"),pn(t,.755,0,1.036,.693,se)});ui("rune","\u79D8\u94F6\u523B\u5370\u9662",3,t=>{en(t,0,0,0,.989,1.063,Gs,ft,12);let e=Be(C(t,0,1.671,0),"y",.49);pe(8,.76,(n,i,r)=>ii(e,n,-.468,i,.171,.899,ft)),re(e,0,0,0,.774,.051,Oe,32,Me),Qi(t,0,1.81,0,.377,ce)});ui("crown","\u661F\u51A0\u8BAE\u4E8B\u5385",4,t=>{pe(5,.811,(e,n,i)=>Ra(t,e,n,.266,1.08-n*.591,L,ce),Math.PI),Ra(t,0,0,.462,2.389,We,$),Fn(t,0,0,1.051,.897,5)});var[r5,hi]=ma("shinobi","#dbc292","#fff1be","#934429");var Cr="#d9502f",Wa="#364b61",kh="#79519c",xc="#df9d50";function a5(t,e,n,i,r){Ie(t,0,e,0,n,.219,i,r,n*.754,i*.625),Ie(t,0,e+.207,0,n*.77,.236,i*.644,r,n*.526,.043);for(let a of E){d(t,0,e,a*i*.495,n,.063,.069,se),oe(15,n/15,s=>G(t,s,e+.026,a*i*.501,s*.534,e+.444,0,.034,r));for(let s of E)G(t,a*n*.406,e,s*i*.414,a*n*.509,e+.139,s*i*.502,.075,r),xe(t,a*n*.512,e+.139,s*i*.502,.042,$)}d(t,0,e+.448,0,n*.626,.081,.091,r)}function s5(t,e,n,i,r=Y){let a=at(C(t,e,n,i),"sway",2.311,.159,e);O(a,0,-.23,0,.012,.23,se),H(a,0,-.224,0,.108,.142,.108,r,1);for(let s of[-.366,-.225,-.103])O(a,0,s,0,s===-.225?.111:.068,.024,ne);xe(a,0,-.406,0,.046,ni)}function ul(t,e,n,i,r,a){Le(t,e,n,i,r,We),re(t,e,n,i+.022,r,.024,a);for(let s=0;s<32;s++){let o=s*.297,l=r*(.065+s*.021);xe(t,e+l*Math.sin(o),n+l*Math.cos(o),i+.043,r*.091,a)}}function Yr(t,e,n,i,r,a,s,o=We){let l=C(t,e,0,n);be(l,0,0,i,r,a,o,s,"open","timber"),a5(l,a*.62,i+.334,r+.358,s);for(let f of E)s5(l,f*i*.436,a*.613,r/2+.129)}function wm(t,e,n,i,r,a,s){O(t,e,n,i,r,a,We);for(let o of[0,.829])O(t,e,n+a*o,i,r+.017,a*.171,s);for(let o of[.194,.771])O(t,e,n+a*o,i,r+.012,.034,$);O(t,e,n+a,i,r*.539,.099,se),ul(t,e,n+a*.495,i+r,r*.648,ne)}function Fh(t,e,n,i,r){let a=Be(C(t,e,n,i),"z",1.13);pe(4,0,(s,o,l)=>{let f=C(a,0,0,0,0,0,l);Ie(f,0,0,0,r*.727,r,r*.176,Wa),G(f,-r*.323,0,.048,0,r,.024,.043,ft)}),Le(a,0,0,0,r*.31,$,.125),Le(a,0,0,.082,r*.166,ne)}function Ys(t,e,n,i,r,a){let s=C(t,e,0,n);for(let o=0;o<r;o++){let l=i*(1-o*.104);en(s,0,o*.69,0,l,.69,We,a,10),k(s,0,o*.69+.69,0,l*.789,l*1.239,.181,a,24)}qt(s,0,r*.69,0,i*.738,a,.58)}function Dm(t){for(let e of E)Ae(t,e*.962,0,-.664,1.384,1)}hi("leaf","\u6728\u53F6\u8BAE\u4E8B\u697C",4,t=>{Ys(t,0,-.176,.887,3,Cr);for(let e of E)Ys(t,e*.876,.215,.389,2,Cr);Qe(t,0,0,.723,.413,.598,0,se),ul(t,0,1.614,.663,.362,Cr),_n(t,0,2.512,-.165,.821)});hi("gate","\u68EE\u9690\u6751\u95E8",3,t=>{for(let e of E)d(t,e*.891,.696,0,.629,1.391,.649,ce),oe(5,.116,n=>d(t,n+e*.891,.677,.337,.048,1.344,.046,se)),s5(t,e*.514,1.223,.231);d(t,0,1.354,0,2.294,.254,.576,Cr),a5(t,1.484,2.569,.933,Wa),ul(t,0,1.379,.336,.262,Y)});hi("ramen","\u9E23\u6F6E\u62C9\u9762\u9986",2,t=>{Yr(t,0,-.268,1.938,1.111,1,Cr),Qn(t,0,.64,.346,2.01,Y,.302,11),d(t,0,.321,.659,1.893,.074,.216,se),oe(5,.343,e=>{O(t,e,0,.973,.044,.175,ne),O(t,e,.174,.973,.114,.056,Cr)}),k(t,0,1.254,0,.474,.24,.335,L,32),O(t,0,1.422,0,.414,.024,xc);for(let e=0;e<5;e++)re(t,0,1.456,0,.127+e*.052,.019,We,24,Me);for(let e of E)G(t,.134+e*.061,1.444,0,.604+e*.086,1.99,0,.031,se);ul(t,0,1.288,.4,.129,Y)});hi("academy","\u5FCD\u672F\u5B66\u5802",3,t=>{Yr(t,-.307,-.158,1.576,1.348,2,ce),Ys(t,.806,.179,.369,2,Wa),pn(t,-.321,.621,.742,1.53,se),d(t,-.321,.618,.636,1.63,.054,.284,se),ul(t,-.333,1.36,.764,.211,Y)});hi("scroll","\u5C01\u5370\u5377\u8F74\u9986",3,t=>{Yr(t,0,-.29,1.164,1.213,2,Wa);for(let e of E)wm(t,e*.927,0,.253,.301,e>0?1.685:1.259,e>0?Y:ce);wm(t,0,1.662,-.29,.298,.843,Y)});hi("smith","\u624B\u91CC\u5251\u5DE5\u623F",3,t=>{Yr(t,0,0,1.83,1.204,1,Wa,"#b5744e");for(let e of E)O(t,e*.746,0,-.44,.172,1.504,ne,9);Fh(t,0,1.338,.597,.708)});hi("exam","\u4E2D\u5FCD\u8BD5\u70BC\u573A",4,t=>{en(t,0,0,0,1.111,.81,xc,se,20),O(t,0,.817,0,1.051,.027,We,40);for(let e of[.417,.843,1.09])re(t,0,.845,0,e,.022,Cr,36,Me);pe(12,1.062,(e,n,i,r)=>{let a=C(t,e,.825,n,i);d(a,0,.086,0,.499,.143,.236,r%2?Cr:ce),n<.01&&(O(a,0,0,0,.042,.536,se),d(a,0,.561,0,.628,.061,.496,Wa,0,-.26))}),Qe(t,0,0,1.126,.466,.591)});hi("target","\u82E6\u65E0\u7EC3\u4E60\u573A",2,t=>{Dm(t),Yr(t,0,-.479,1.189,.782,1,se);for(let e of[-1,0,1]){O(t,e*.68,0,.656,.061,.839,se);let n=at(C(t,e*.68,.763,.656),"sweep",2,.379,e);for(let i=0;i<4;i++)Le(n,0,0,i*.032,.293-i*.073,i%2?Y:We)}});hi("sand","\u7802\u9690\u98CE\u5854",3,t=>{for(let e of E)Ys(t,e*.853,.183,.386,2,xc);k(t,0,1.019,-.16,.419,.768,2.038,xc,12);for(let e=0;e<6;e++)O(t,0,.298+e*.281,-.16,.768-e*.048,.069,se,12);Er(t,0,2.131,-.16,.634,Cr,!0),Qe(t,0,0,.604)});hi("mist","\u96FE\u6E2F\u6C34\u5F71\u9601",3,t=>{O(t,0,0,0,1.308,.046,Oe,36),Ys(t,0,-.335,.75,3,ce);for(let e of E)pn(t,e*.391,.091,.913,.917,se,Me),d(t,e*.229,.081,.921,.451,.093,.906,se)});hi("cloud","\u96F7\u4E91\u5C71\u5BE8",4,t=>{for(let e of[-1,0,1]){let n=1.234+e*.577;k(t,e*.786,n/2,0,.351,.554,n,ft,7);let i=C(t,e*.786,n,0);Ys(i,0,0,.346,e?1:2,$),_n(i,0,e?.91:1.587,0,.617)}});hi("stone","\u5CA9\u9690\u8981\u585E",3,t=>{for(let e=-2;e<=2;e++){let n=1.934-Math.abs(e)*.484;k(t,e*.49,n/2,-.286,.263,.386,n,xc,6),O(t,e*.49,n,-.286,.311,.142,Cr,6)}Yr(t,0,.485,1.462,.683,1,Cr)});hi("rain","\u96E8\u57CE\u7BA1\u5854",3,t=>{Ys(t,-.193,0,.563,3,Wa);for(let e of E)oe(4,.329,(n,i)=>{let r=e*.891,a=1.818-n*1.645;O(t,r,0,n,.115,a,ft);for(let s=.215;s<a;s+=.348)O(t,r,s,n,.139,.052,ne);O(t,r,a,n,.146,.085,i%2?Y:ne)});Fh(t,-.193,1.378,.694,.397)});hi("healer","\u6A31\u82B1\u533B\u7597\u9662",3,t=>{Yr(t,0,0,1.546,1.16,2,ce,L);for(let e of E)Ae(t,e*1.021,0,.628,.885,3);Le(t,0,1.287,.826,.277,L);for(let e of[0,Me])d(t,0,1.287,.863,.117,.383,.042,Y,0,0,e)});hi("tea","\u56E2\u5B50\u8336\u5BEE",2,t=>{Yr(t,0,-.266,1.667,1.18,1,ce),Qn(t,0,.607,.394,1.71,ce);let e=C(t,0,1.056,0,0,0,-.712);O(e,0,-.256,0,.031,1.356,se);for(let n=0;n<3;n++)xe(e,0,.123+n*.346,0,.205,[yt,We,"#f68ca4"][n]);d(t,0,.159,.864,1.571,.142,.189,Cr)});hi("bath","\u6C64\u9690\u6E29\u6CC9",3,t=>{Yr(t,0,-.565,1.993,1.02,1,Wa),O(t,0,0,.603,.638,.138,Oe),pe(14,.651,(e,n,i,r)=>H(t,e,.12,n+.603,.19,.16,.172,r%2?ft:ne));for(let e of E){Ae(t,e*1.08,0,.163,.796,3);let n=at(C(t,e*.217,.41,.556),"float",1.501,.135,e);for(let i=0;i<3;i++)xe(n,i*.031,i*.195,0,.111-i*.021,L)}});hi("fan","\u7130\u6247\u5B97\u7960",3,t=>{Yr(t,0,0,1.804,1.208,1,ne);let e=at(C(t,0,.96,0),"sway",1.05,.13);for(let n=-5;n<=5;n++){let i=C(e,0,0,0,0,0,n*.202);d(i,0,.69,0,.031,1.38,.056,se),d(i,0,1.041,0,.212,.615,.054,n%2?Cr:Y),d(i,0,1.324,0,.276,.07,.057,$)}});hi("moon","\u6708\u8F6E\u7ED3\u754C\u53F0",3,t=>{en(t,0,0,0,.897,.741,ne,kh,12);let e=Be(C(t,0,1.548,0),"z",.427);for(let n of[.552,.76])re(e,0,0,0,n,.048,kh,36);pe(6,.656,(n,i)=>ul(e,n,i,0,.127,Y)),Qi(t,0,1.548,0,.304,Oe)});hi("summon","\u901A\u7075\u5951\u7EA6\u6BBF",4,t=>{Dm(t),Yr(t,0,-.226,1.491,1.211,2,kh);for(let e of E)wm(t,e*.923,0,.693,.226,1.294,Wa);ul(t,0,1.322,.654,.358,kh),re(t,0,.041,.865,.457,.033,$,28,Me)});hi("anbu","\u6697\u90E8\u5BC6\u9601",2,t=>{Yr(t,0,0,1.389,1.184,2,ne,Wa);for(let e of E)G(t,e*.759,.679,.713,-e*.744,1.928,.713,.067,ft);Fh(t,0,1.387,.798,.366)});hi("bamboo","\u7AF9\u6797\u9053\u573A",3,t=>{Yr(t,0,.1,1.553,1.277,1,ce);for(let e of E)oe(6,.283,(n,i)=>{let r=1.543-n*.879;O(t,e*1.111,0,n-.28,.064,r,ce,8);for(let a=.25;a<r;a+=.298)O(t,e*1.111,a,n-.28,.075,.035,yt,8);H(t,e*1.111,r,n-.28,.211,.378,.167,yt).rotation.z=e*.471})});hi("signal","\u70FD\u70DF\u4F20\u4EE4\u7AD9",2,t=>{Ys(t,0,0,.677,2,Cr),_n(t,0,1.734,0,1.239);for(let e=0;e<3;e++)d(at(C(t,0,2.013+e*.324,0),"sweep",2,.632,e),.334,0,0,.671,.212,.034,[ce,Y,$][e])});hi("forest","\u5BC6\u6797\u8BD5\u70BC\u5854",3,t=>{Dm(t),Ys(t,0,.371,.538,4,Wa);for(let e of E)Ae(t,e*.967,0,.534,1.023,1)});hi("puppet","\u5080\u5121\u673A\u5173\u574A",3,t=>{Yr(t,0,-.134,1.699,1.119,2,Cr);for(let e of E){let n=Be(C(t,e*.526,1.42+e*.212,.784),"z",e*.732);re(n,0,0,0,.412,.068,se),pe(12,.458,(i,r,a)=>d(n,i,r,0,.091,.153,.108,$,0,0,-a)),Fh(n,0,0,.084,.326)}});hi("kage","\u4E94\u5F71\u4F1A\u76DF\u697C",4,t=>{pe(5,.895,(e,n,i,r)=>Ys(t,e,n,.32,2,[ce,Cr,ft,xc,Wa][r]),Math.PI),Yr(t,0,0,1.041,.991,3,Y),ul(t,0,2.033,.664,.236,$)});var[o5,G9]=ma("nba","#63788b","#fff9c8","#243048");function Y9(t,e,n){let i=C(t,0,.132,0);d(i,0,-.061,0,1.956,.122,1.184,e),oe(14,.067,(r,a)=>d(i,0,.004,r,1.73,.012,.067,a%2?"#e69a48":"#f5b969")),d(i,0,.014,0,.014,.008,.934,L);for(let r of E){d(i,0,.014,r*.464,1.731,.008,.014,L),d(i,r*.86,.014,0,.013,.008,.939,L),d(i,r*.692,.015,0,.316,.008,.296,e),re(i,r*.531,.022,0,.117,.008,L,24,Me);for(let a=-9;a<9;a++){let s=a*wn/18;G(i,r*(.78-.402*Ut(s)),.022,.402*Tt(s),r*(.78-.402*Ut(s+wn/18)),.022,.402*Tt(s+wn/18),.014,L)}d(i,r*.931,.139,0,.062,.278,.081,Pt),d(i,r*.859,.262,0,.184,.03,.036,ft),d(i,r*.784,.259,0,.024,.136,.223,L),d(i,r*.767,.259,0,.014,.083,.125,ne),re(i,r*.711,.234,0,.049,.011,Y,16,Me),pe(8,.044,(a,s)=>G(i,r*.711+a,.23,s,r*.711+a*.64,.155,s*.64,.004,L))}O(i,0,.018,0,.149,.01,e,32),Dn(C(i,0,.035,0,0,-Me),0,0,0,.113,n)}function Nd(t,e,n,i,r){let a=Be(C(t,e,n,i),"y",.89);H(a,0,0,0,r,r,r,"#f8802b",2);for(let s of[0,Me])re(a,0,0,0,r,.009,Pt,32,0,s);re(a,0,0,0,r,.009,Pt,32,Me);for(let s of E)re(a,0,s*r*.728,0,r*.684,.008,Pt,24,Me)}function l5(t,e,n,i,r){for(let a=-10;a<10;a++){let s=a*.126;G(t,s,n+i*(1-s*s/1.588),e,s+.126,n+i*(1-(s+.126)**2/1.588),e,.057,r)}}function pi(t,e,n,i,r,a){G9(t,e,4,s=>{Y9(s,n,i);let o=[16,24,12,32,20][r],l=[.69,.89,.535,1,.73][r];function f(u,h){let p=wn*2*u/o,m=_=>Math.sign(_)*Math.abs(_)**l;return[(1.022+h*.067)*m(Tt(p)),(.641+h*.103)*m(Ut(p))]}for(let u=0;u<5;u++)for(let h=0;h<o;h++){let[p,m]=f(h-.5,u),[_,g]=f(h+.5,u),b=Math.hypot(p-_,m-g),x=Math.atan2(m-g,_-p),v=C(s,(p+_)/2,0,(m+g)/2,x),D=.222+u*.101+(r===2?.106:0)*Math.abs(Tt(x));if(d(v,0,D/2,0,b+.026,D,.144,u===4?Pt:u%2?n:i),u!==4){oe(5,b*.181,(A,B)=>d(v,A,D+.028,0,b*.148,.065,.072,B===0?ft:(h+u)%4===1?i:n));continue}d(v,0,.343,.077,b,.276,.033,"#396586"),d(v,0,.479,.095,b,.027,.026,Oe),oe(3,b*.299,A=>d(v,A,.343,.103,.019,.265,.029,ft)),d(v,0,D,.012,b+.052,.117,.212,n),d(v,0,D+.059,.016,b+.062,.027,.215,i),d(v,0,.112,.084,b,.152,.044,n),(r===2||r===0)&&G(v,-b*.43,.043,.101,b*.43,.561,.101,.039,i),(r===1||r===4)&&d(v,-b*.415,.346,.12,.049,.655,.071,i)}Sn(s,0,0,1.19,.632,n,i);for(let u of E)d(s,u*.551,.313,1.123,.143,.628,.194,n),oe(4,.084,h=>d(s,u*.551,.356+h,1.226,.106,.041,.029,ni));a(s,n,i)})}function Em(t,e,n,i,r,a){let s=C(t,e,n,i);d(s,0,0,0,r,.345,.109,a),d(s,0,0,.064,r-.043,.29,.033,Pt);for(let o of E)oe(4,.049,l=>d(s,o*r*.305,l,.091,r*.218,.023,.021,o>0?Oe:$));Dn(s,0,0,.101,.115,L)}function Bh(t,e,n,i){pe(n,1,(r,a,s,o)=>{let l=C(t,1.16*r,.69,.953*a,s);Ie(l,0,0,0,.25,o%2?i:i*.618,.154,e,.028,.026),xe(l,0,o%2?i:i*.618,0,.028,ni)})}function Vd(t,e,n=1.113){for(let i of E)for(let r of E){let a=C(t,i*.928,0,r*.715,i*r*.667);O(a,0,0,0,.033,n,ft),d(a,0,n,0,.419,.227,.067,e);for(let s of[-.05,.05])oe(4,.092,o=>Le(a,o,n+s,.049,.04,ni))}}function bc(t,e,n,i=1.163){let r=C(t,0,e,0);r.scale.z=.813,re(r,0,0,0,i,.079,n,48,Me)}function Hh(t,e,n){for(let i of E)for(let r=-6;r<=6;r++){let a=r*.154,s=n*(1-a*a);G(t,a,.648,i*.981,a,.684+s,i*.731,.152,e,.051),G(t,a,.651,i*1.106,a,.684+s,i*.731,.021,L)}}function Od(t,e,n){for(let i of E)l5(t,i*.821,.562,n,e),oe(9,.234,r=>G(t,r,.643,i*.821,r,.562+n*(1-r*r/1.588),i*.821,.021,ft))}function $d(t,e){for(let n of E)O(t,n*.417,.615,-.962,.037,.679,ft);Em(t,0,1.236,-.962,1.041,e)}function f5(t,e,n){bc(t,.995,e),pe(16,1,(i,r,a,s)=>d(t,i*1.16,.826,r*.953,.092,.366,.079,s%2?n:e,a))}var Cm="#54238e",W9="#08805b",Nh="#ff7722",_c="#1a54bf";var Pm="#25bbd6";pi("la","\u6D1B\u57CE\u7D2B\u91D1\u9986",Cm,$,1,(t,e,n)=>{Bh(t,n,16,.548),Nd(t,0,1.081,1.069,.277)});pi("boston","\u6CE2\u57CE\u7EFF\u836B\u9986",W9,L,0,(t,e,n)=>{Od(t,e,.644),$d(t,n);for(let i of E)Dn(t,i*.529,.894,.863,.114,$)});pi("ny","\u7EBD\u7EA6\u82B1\u56ED\u9986",_c,Nh,3,(t,e,n)=>{f5(t,e,n),bc(t,1.104,n),Nd(t,0,1.358,-.929,.291)});pi("bay","\u91D1\u6E7E\u5927\u6865\u9986",_c,$,4,(t,e,n)=>{for(let i of E)d(t,i*.792,.762,.82,.106,1.512,.137,n),oe(8,.174,r=>G(t,i*.792,1.473,.82,r,.69,.932,.014,n));Em(t,0,.829,1.137,.831,e)});pi("chicago","\u829D\u57CE\u7EA2\u89D2\u9986",Y,Pt,2,(t,e,n)=>{Hh(t,e,.407);for(let i of E)G(t,i*.861,.665,.824,i*1.312,1.457,.344,.149,L)});pi("miami","\u8FC8\u57CE\u9713\u8679\u9986","#e84497",Pm,1,(t,e,n)=>{bc(t,.716,n),bc(t,.881,e,1.059),Vd(t,n,1.222)});pi("dallas","\u8FBE\u62C9\u65AF\u661F\u9986",Pt,ft,0,(t,e,n)=>{Hh(t,n,.636),Dn(t,0,1.068,.926,.349,_c)});pi("houston","\u4F11\u57CE\u5347\u7A7A\u9986",Y,L,4,(t,e,n)=>{for(let i of E)O(t,i*1.18,.51,0,.161,.67,L),k(t,i*1.18,1.358,0,.012,.16,.356,e,12);Od(t,e,.447)});pi("denver","\u4E39\u4F5B\u96EA\u5CF0\u9986",Pt,$,2,(t,e,n)=>{Bh(t,L,12,.768),Em(t,0,.861,1.106,.855,n)});pi("phoenix","\u51E4\u51F0\u57CE\u65E5\u5195\u9986",Cm,Nh,3,(t,e,n)=>{let i=Be(C(t,0,1.095,-.894),"z",.46);Le(i,0,0,0,.357,n),pe(14,.443,(r,a,s)=>d(i,r,a,0,.072,.214,.053,$,0,0,-s)),bc(t,.721,n)});pi("toronto","\u591A\u4F26\u591A\u67AB\u706B\u9986",Y,ft,0,(t,e,n)=>{$d(t,e);for(let i of E)_n(t,i*1.194,.625,0,1.36,n),O(t,i*1.194,1.584,0,.207,.139,e)});pi("brooklyn","\u5E03\u57CE\u9ED1\u94A2\u9986",Pt,L,2,(t,e,n)=>{Od(t,e,.833);for(let i of E)G(t,i*1.169,.581,.812,-i*.566,1.209,.812,.046,n)});pi("philly","\u8D39\u57CE\u949F\u697C\u9986",_c,Y,4,(t,e,n)=>{Vd(t,e),k(t,0,1.088,1.121,.141,.271,.362,$,16),xe(t,0,.893,1.121,.078,n),l5(t,1.132,.553,.817,e)});pi("atlanta","\u4E9A\u57CE\u7EA2\u7FFC\u9986",Y,$,1,(t,e,n)=>{for(let i of E)for(let r=0;r<6;r++)G(t,i*.607,.648,.633-r*.202,i*1.25,1.363-r*.119,.397-r*.198,.144,r%2?n:e)});pi("milwaukee","\u5BC6\u57CE\u68EE\u6797\u9986","#165749",We,0,(t,e,n)=>{Hh(t,e,.34),Vd(t,e,1.379),$d(t,n)});pi("portland","\u6CE2\u7279\u5170\u73AB\u7470\u9986",Pt,Y,3,(t,e,n)=>{pe(16,1,(i,r,a)=>H(t,i*1.14,.878,r*.913,.22,.262,.114,n,1).rotation.set(-.462,a,0,"YXZ")),Nd(t,0,.93,1.186,.184)});pi("sac","\u56FD\u738B\u5149\u675F\u9986",Cm,ft,2,(t,e,n)=>{Bh(t,e,10,.446);for(let i of E)G(t,i*.74,.673,-.837,0,2.051,-.837,.06,Oe),_n(t,i*.74,.653,-.837,1.06,n)});pi("indy","\u5370\u57CE\u8D5B\u9053\u9986",$,Pt,4,(t,e,n)=>{f5(t,n,e);for(let i=-5;i<=5;i++)for(let r of E)d(t,i*.111,.922+r*.056,1.042,.11,.11,.041,(i+r/2+.5)%2?L:Pt)});pi("memphis","\u5B5F\u57CE\u84DD\u8C03\u9986",Pm,Pt,0,(t,e,n)=>{Od(t,e,.394);for(let i=-4;i<=4;i++)O(t,i*.211,.643,-.784,.085,.655+.318*Ut(i*1.66),i%2?n:ft)});pi("orlando","\u5965\u5170\u591A\u9B54\u661F\u9986",_c,ft,3,(t,e,n)=>{Vd(t,e);let i=Be(C(t,0,1.238,-.814),"z",.537);Dn(i,0,0,0,.549,$),re(i,0,0,0,.55,.047,n)});pi("minn","\u660E\u5DDE\u51B0\u6E56\u9986","#23508c","#83dcce",1,(t,e,n)=>{Bh(t,n,20,.513),bc(t,.953,L,1.019),$d(t,e)});pi("okc","\u96F7\u9706\u7A79\u9876\u9986",Pm,Nh,2,(t,e,n)=>{Hh(t,e,.584);for(let i of E)G(t,i*1.161,.71,.354,i*.159,1.265,-.889,.095,n)});pi("spurs","\u94F6\u57CE\u9A6C\u523A\u9986",Pt,ft,0,(t,e,n)=>{Vd(t,e),Od(t,n,.503),Nd(t,0,1.378,-.829,.279)});pi("utah","\u76D0\u6E56\u5CE1\u8C37\u9986","#573888",$,4,(t,e,n)=>{for(let i of E)oe(11,.191,(r,a)=>d(t,r,.836,i*.874,.167,.433+.383*Tt(a*1.432),.179,a%2?n:Nh));$d(t,e)});pi("pacific","\u592A\u5E73\u6D0B\u5E06\u5F71\u9986",Y,_c,1,(t,e,n)=>{for(let i of E){_n(t,i*.573,.64,i*.883,1.039);for(let r=0;r<11;r++)G(t,i*.573,1.573-r*.083,i*.883,i*(.379-r*.143),.686,i*.883,.093,r%3?L:n)}Nd(t,0,.922,1.148,.216)});var[c5,mi]=ma("wild","#afd86c","#ffe4ad","#498569");function Rm(t,e,n,i,r,a){let s=C(t,e,n,i);pe(8,r*.62,(o,l,f,u)=>{let h=C(s,o,u%2*.04,l,f,-.26);H(h,0,0,0,r*.28,r*.196,r*.5,a,1),d(h,0,r*.176,0,.022,.024,r*.48,We)}),H(s,0,.085,0,r*.42,r*.29,r*.42,$,1),pe(9,r*.277,(o,l)=>xe(s,o,r*.25+.074,l,.046,nt))}function Vh(t,e,n,i,r){let a=C(t,0,e,n);if(Le(a,0,0,0,.241,L,.083),re(a,0,0,.045,.228,.024,i),r==="heal")for(let s of[0,Me])d(a,0,0,.062,.1,.316,.04,Y,0,0,s);else if(r==="bolt"){for(let s of E)d(a,-s*.033,s*.068,.078,.09,.199,.033,$,0,0,-.58);d(a,0,0,.078,.179,.054,.03,$)}else Dn(a,0,0,.064,.16,i)}function lf(t,e,n=.91){an(t,0,0,0,n,.79,L,e),Sn(t,0,0,n,.51,e),O(t,0,.764,0,n+.12,.108,e,40),O(t,0,.865,0,n+.06,.06,L,40)}function Lm(t,e=yt){for(let n of E)Ae(t,n*1.086,0,-.91,.765,e===Mt?3:0),oe(3,.2,i=>Qt(t,n*1.21,.014,i+.57,e,.105))}mi("clinic","\u82B1\u51A0\u7CBE\u7075\u4E2D\u5FC3",3,t=>{for(let e of E)an(t,e*.791,0,-.08,.47,.72,We,Y),qt(t,e*.791,.7,-.08,.5,et,.76),Rm(t,e*.935,.285,.786,.284,Mt);an(t,0,0,0,.673,1.14,L,Y),qt(t,0,1.1,0,.771,Y,.6),pe(10,.68,(e,n,i)=>d(t,e,1.325,n,.048,.038,.17,L,i,-.65)),Sn(t,0,0,.706,.62,Y),Vh(t,.963,.729,Y,"heal"),Rm(t,0,1.69,0,.396,Mt)});mi("meadow","\u82BD\u53F6\u9053\u9986",3,t=>{Lm(t,Mt),lf(t,ce,.812);for(let e of E){let n=C(t,e*.508,1.24,0,0,0,-e*.74);H(n,0,.17,0,.36,.815,.28,yt,1),G(n,0,-.36,.251,0,.84,.115,.04,We)}Rm(t,0,1.677,0,.722,Mt)});mi("tidal","\u6F6E\u65CB\u9053\u9986",3,t=>{lf(t,ke);for(let e=0;e<3;e++){let n=C(t,0,.998+e*.236,0,0,.18*(e-1));re(n,0,0,0,.836-e*.173,.137,e%2?L:Bt,48,Me)}H(t,0,1.405,0,.532,.715,.532,ke,2),Ga(t,0,1.69,0,.734,pa,.66),Vh(t,.81,.985,Bt)});mi("surge","\u96F7\u9E23\u9053\u9986",3,t=>{be(t,0,0,1.5,1.49,2,nt,ne,"flat","glass");for(let e of E){an(t,e*.957,0,-.08,.312,1.378,ne,$,10);for(let n=0;n<4;n++)O(t,e*.957,1.39+n*.119,-.08,.32-n*.043,.082,n%2?ne:$);_n(t,e*.957,1.84,-.08,.574)}Er(t,0,1.33,0,.58,$),Vh(t,1.09,.832,ne,"bolt")});mi("ember","\u7194\u5CA9\u9053\u9986",3,t=>{lf(t,et,.842);for(let e=0;e<4;e++)k(t,0,1.05+e*.202,0,.808-e*.129,.994-e*.129,.258,e%2?"#803948":"#ad4937",10);re(t,0,1.81,0,.442,.07,$,30,Me),pe(7,.264,(e,n,i,r)=>ii(t,e,1.8,n,.145,.41+r*.044,r%2?$:et));for(let e of E)ii(t,e*1.02,0,.25,.275,1.048,et,-e*.225)});mi("glacier","\u6781\u5149\u51B0\u9986",3,t=>{lf(t,Bt,.74);for(let e=-3;e<=3;e++)ii(t,e*.322,.15,-.527,.292,2.32-Math.abs(e)*.355,e%2?Oe:ke,-e*.095);Qi(t,0,1.416,.245,.38,pa);for(let e of E)ii(t,e*.827,0,.731,.225,.74,dl)});mi("dream","\u5FF5\u529B\u661F\u9986",3,t=>{lf(t,kn,.77),H(t,0,1.103,0,.856,.321,.856,Nr,1),Ms(t,0,1.749,-.11,.811,kn,$),Qi(t,0,1.827,0,.465,Mt),pe(8,1.069,(e,n,i)=>{n<.72&&O(t,e,0,n,.093,1.054,Nr,8)})});mi("stone","\u5316\u77F3\u7814\u7A76\u6240",3,t=>{be(t,0,-.14,1.838,1.36,2,We,"#ae6941","gable","arch");for(let e of E){J9(t,e*.92,.652,.307);for(let n=0;n<4;n++)G(t,e*.43,.1,-.62+n*.348,e*1.25,1.094,-.62+n*.348,.092,We)}Le(t,0,1.419,.655,.243,se);for(let e=0;e<27;e++){let n=e*.345,i=.212-e*.007;xe(t,Math.sin(n)*i,1.419+Math.cos(n)*i,.693,.038,We)}});function J9(t,e,n,i){k(t,e,.36,n,i*.7,i,.72,"#c68855",7),ii(t,e,.692,n,.158,.495,$)}mi("nest","\u98DE\u884C\u9A7F\u7AD9",3,t=>{an(t,0,0,0,.53,1.206,We,ke),Sn(t,0,0,.522,.465,ke),O(t,0,1.2,0,1.04,.158,L,36),qt(t,0,1.36,0,.571,Bt);for(let e of E)for(let n=0;n<5;n++){let i=C(t,e*(.783+n*.099),1.473+n*.102,0,0,0,e*.47);H(i,0,0,0,.124,.363,.377,n%2?Oe:L,1)}Ga(t,0,1.84,0,.48,$)});mi("shade","\u6708\u5F71\u9053\u9986",3,t=>{be(t,0,0,1.369,1.177,2,Nr,kn,"gable","arch");for(let e of E){let n=e<0?1.56:.963;an(t,e*.848,0,-.21,.322,n,ne,kn,9),k(t,e*.848,n+.392,-.21,.014,.44,.794,kn,10),xe(t,e*.848,n+.827,-.21,.087,$)}re(t,0,1.76,.153,.364,.082,nt),Dn(t,0,1.72,.193,.18,Mt)});mi("orchard","\u6811\u679C\u57F9\u80B2\u5C4B",2,t=>{be(t,0,-.12,1.577,1.37,1,We,Y,"gable","shutter"),Qn(t,0,.588,.566,1.56,ce),pe(5,.341,(e,n,i,r)=>H(t,e,1.303,n,.329,.349,.329,r%2?et:Y,1));for(let e of E)H(t,.175*e,1.739,0,.163,.377,.176,yt).rotation.z=-e*.93,Ae(t,1.062*e,0,.2,.775),oe(3,.146,n=>xe(t,e*1.048+n,.136,.911,.094,et))});mi("egg","\u5F69\u6591\u5B75\u80B2\u56ED",2,t=>{Lm(t),lf(t,yt,.852);let e=at(C(t,0,.94,0),"sway",1.9,.105);H(e,0,.587,0,.616,.83,.616,We,2),pe(7,.566,(n,i,r,a)=>H(e,n,.47+a%2*.29,i,.139,.158,.1,a%2?yt:ce,1).rotation.y=r),re(t,0,.977,0,.565,.118,$,36,Me)});mi("lab","\u56FE\u9274\u5B9E\u9A8C\u5BA4",3,t=>{be(t,-.296,-.196,1.53,1.573,2,L,ce,"flat","glass"),an(t,.714,0,.258,.524,1.65,We,ce),qt(t,.714,1.634,.258,.563,Bt);let e=at(C(t,-.391,1.743,-.229),"sweep",.813,.77);O(t,-.391,1.25,-.229,.122,.53,ne),k(e,0,0,0,.32,.19,.925,L,24,1.047),Le(e,0,.231,.41,.299,ke).rotation.x=1.047,_n(t,-.89,1.328,.274,.739)});mi("mart","\u84DD\u9876\u8865\u7ED9\u5E97",2,t=>{be(t,0,-.107,2.12,1.478,1,L,ke,"flat","glass"),Qn(t,0,.649,.634,2.223,Bt,.344,13),Ie(t,0,.697,-.1,2.296,.437,1.668,ke,1.947,1.163);let e=C(t,0,1.131,0,.32);d(e,0,.285,0,.731,.57,.515,nt),d(e,0,.491,0,.78,.092,.56,et);for(let n of E)d(e,n*.189,.299,0,.082,.6,.576,L)});mi("dojo","\u683C\u6597\u8BAD\u7EC3\u573A",3,t=>{be(t,0,-.361,1.963,1.296,1,We,Y,"east","timber"),O(t,0,0,.623,.644,.087,se,32),re(t,0,.095,.623,.493,.027,L,32,Me);for(let e of E){G(t,e*.924,0,.535,e*.924,1.062,.535,.083,se),d(t,e*.924,1.062,.535,.53,.068,.081,se);let n=at(C(t,e*.887,1.051,.535),"sway",2,.19,e);O(n,0,-.805,0,.145,.592,Y),O(n,0,-.231,0,.02,.24,ne)}});mi("park","\u6355\u866B\u5927\u4F1A\u9986",3,t=>{Lm(t),be(t,0,0,1.28,1.136,1,nt,ce,"hip","timber");for(let e of E){let n=at(C(t,0,.946,0),"sweep",2,.23,e);for(let i of[0,1]){let r=C(n,e*(.64-i*.158),1.041-i*.689,0,0,0,-e*(.66+i*1.37));H(r,0,0,0,.396,.7,.117,i?$:ce,1),H(r,0,.038,.077,.321,.52,.075,i?nt:Nn,1),Le(r,0,.148,.145,.144,ne)}}O(t,0,.909,.062,.117,1.238,se)});mi("coral","\u73CA\u745A\u6F5C\u6C34\u793E",2,t=>{be(t,0,-.08,1.89,1.334,1,L,Bt,"flat","glass"),H(t,0,.798,-.114,1.036,.487,.743,ke,1);for(let n of E){re(t,n*.678,.439,.641,.17,.046,et);for(let i=0;i<3;i++)ii(t,n*(.866+i*.134),0,-.66,.14,1.101-i*.17,Mt,-n*.13)}let e=at(C(t,0,1.25,0),"float",1.4,.085);for(let n=0;n<3;n++)re(e,n*.225-.226,.178+n*.194,0,.184-n*.037,.033,Oe)});mi("rally","\u5F69\u8679\u7ADE\u6280\u573A",4,t=>{lf(t,Y,1.082),k(t,0,1.007,0,1.298,1.044,.367,L,48),O(t,0,1.191,0,1.195,.024,ce,48);for(let e of[.36,.825,1.169])re(t,0,1.222,0,e,.027,L,48,Me);pe(24,1.188,(e,n,i,r)=>{let a=C(t,e,1.21,n,i);d(a,0,.102,0,.29,.126,.216,[Y,Bt,$,ce][r%4],0,-.25),r%3===0&&Ei(a,-.103,.16,0,r%2?Y:ke)}),Vh(t,.96,1.246,$)});mi("safari","\u539F\u91CE\u5DE1\u62A4\u7AD9",3,t=>{be(t,-.49,-.022,1.099,1.28,2,We,yt,"hip","timber"),pn(t,-.49,.635,.829,1.133,se),d(t,-.49,.616,.735,1.223,.065,.323,se);for(let e of E)Ae(t,.815,0,e*.519,1.165,1);_n(t,-.493,1.612,0,.595),Vr(t,-.49,1.024,.683,.187,$)});mi("breeze","\u98CE\u8F66\u7267\u573A",3,t=>{be(t,0,-.23,2.223,1.187,1,L,Y,"gable","shutter"),an(t,-.47,0,.346,.433,1.732,We,Y,10),qt(t,-.47,1.73,.346,.487,Y);let e=Be(C(t,-.47,1.506,.88),"z",.91);pe(4,0,(n,i,r)=>{let a=C(e,0,0,0,0,0,r);d(a,0,.408,0,.042,.836,.062,se),d(a,.091,.515,0,.179,.571,.042,nt)}),Le(e,0,0,.023,.124,Y,.12),pn(t,.693,0,.912,.773)});mi("spring","\u5CA9\u6D74\u7597\u517B\u9662",3,t=>{be(t,0,-.586,1.877,1.088,1,We,ce,"east","timber"),O(t,0,0,.645,.587,.14,Bt,36),pe(13,.604,(e,n,i,r)=>H(t,e,.135,n+.645,.184,.169,.174,r%2?"#86959c":"#b3bfae"));for(let e of E){Ae(t,e*1.066,0,.59,.851,3);let n=at(C(t,e*.159,.612,.62),"float",1.59,.131,e);for(let i=0;i<3;i++)xe(n,.062*Math.sin(i*3),i*.183,0,.102-i*.018,pa)}});mi("express","\u78C1\u6D6E\u5217\u8F66\u7AD9",3,t=>{be(t,0,-.579,2.373,.974,2,L,ke,"gable","glass");let e=C(t,0,.331,.561);d(e,0,0,0,1.807,.552,.591,L);for(let n of E)H(e,n*.899,0,0,.386,.281,.296,Bt,1);d(e,0,-.143,0,1.944,.096,.618,Y),oe(7,.247,n=>d(e,n,.068,0,.198,.19,.6,ne));for(let n of[.414,.718])d(t,0,.053,n,2.682,.092,.066,ne);Vr(t,0,1.36,-.02,.183,$)});mi("aura","\u6CE2\u5BFC\u706F\u5854",2,t=>{an(t,0,0,0,.76,.699,L,Bt),Sn(t,0,0,.745,.44,ke),k(t,0,1.261,0,.342,.575,1.202,L,24);for(let e=0;e<3;e++)O(t,0,.949+e*.365,0,.55-e*.073,.117,ke);O(t,0,1.849,0,.588,.122,$),Qi(t,0,2.43,0,.38,Bt)});mi("festival","\u7F0E\u5E26\u5267\u9662",3,t=>{be(t,0,0,1.975,1.39,2,L,Mt,"hip","arch"),Qn(t,0,.643,.688,1.273,Mt);for(let e of E){let n=C(t,e*.389,1.814,0,0,0,e*.566);re(n,0,0,0,.379,.092,Y).scale.x*=1.24,G(t,0,1.687,.105,e*.683,1.164,.838,.155,Mt,.049)}Dn(t,0,1.698,.227,.292,$)});mi("league","\u51A0\u519B\u6BBF\u5802",4,t=>{for(let e of E)an(t,e*.864,0,-.218,.385,1.777,L,ke,12),qt(t,e*.864,1.764,-.218,.454,$),Ei(t,e*.864,2.263,-.218,Y);be(t,0,-.08,1.199,1.56,3,We,ke,"hip","arch"),Fn(t,0,0,1.131,1.169,4);for(let e of E)d(t,e*.497,.908,.757,.117,1.723,.136,$);k(t,0,2.528,0,.51,.19,.566,$,24);for(let e of E)re(t,e*.457,2.622,0,.189,.052,$);Dn(t,0,2.639,.466,.187,Y),Ga(t,0,2.963,0,.626,nt)});var[h5,xi]=ma("ki","#eac794","#fff1c8","#9b492e");var gs="#cc3724",xa="#197a64",gc="#f5811d",zd="#409ee5";function Q9(t,e,n,i){let r=at(C(t,e,n,i),"sway",1.8,.119,e*2);O(r,0,-.138,0,.013,.139,se),H(r,0,-.212,0,.098,.131,.098,gs,1);for(let a of[-.322,-.239,-.181,-.111])O(r,0,a,0,a<-.3||a>-.13?.063:.099,.024,$,12);xe(r,0,-.369,0,.039,ni)}function Im(t,e,n,i,r,a){let s=C(t,0,e,0);d(s,0,0,0,n*.917,.102,i*.91,gs),Ie(s,0,.031,0,n,r*.449,i,a,n*.702,i*.622),Ie(s,0,r*.46,0,n*.706,r*.61,i*.63,a,n*.514,.024),d(s,0,r*1.08,0,n*.59,.085,.09,$);for(let o of E){oe(13,n/14,l=>xe(s,l,.046,o*i*.504,.036,$)),d(s,0,.03,o*i*.499,n,.043,.058,$),d(s,o*n*.499,.03,0,.058,.043,i,$),oe(13,n/14,l=>G(s,l,.055,o*i*.5,l*.68,r*.46+.023,o*i*.313,.026,a));for(let l of E)G(s,o*n*.26,r*1.085,0,o*n*.36,r*.476,l*i*.317,.049,$),G(s,o*n*.36,r*.476,l*i*.317,o*n*.496,.068,l*i*.496,.05,$),G(s,o*n*.419,.037,l*i*.434,o*n*.516,.159,l*i*.516,.063,a),xe(s,o*n*.516,.16,l*i*.516,.049,$)}}function Ja(t,e,n,i,r,a,s,o,l=We){let f=C(t,e,n,i);d(f,0,s*.5,0,r,s,a,l);for(let u=0;u<4;u++){let h=C(f,0,0,0,u*Me),p=u%2?a:r,m=(u%2?r:a)*.5,_=Math.max(2,Math.round(p/.37));oe(_,p/_,g=>{d(h,g,s*.55,m,p/_*.811,s*.62,.027,u===0?se:ne),oe(4,p/_*.16,b=>d(h,g+b,s*.65,m+.019,p/_*.119,s*.32,.021,ni))}),oe(_+1,p/_,g=>{O(h,g,0,m,.044,s,gs,8),O(h,g,.02,m,.057,.081,$,8)}),d(h,0,s*.913,m,p+.082,.067,.097,se)}if(Im(f,s,r+.363,a+.37,.227+r*.118,o),s>.61){Qe(f,0,0,a/2+.049,.381,.54,0,gs,$);for(let u of E)Q9(f,u*r*.409,s,a/2+.136)}}function Gd(t,e,n,i,r,a){let s=C(t,e,0,n);for(let l=0;l<r;l++){let f=i*(1-.393*l/r);Ja(s,0,l*.68,0,f,f,l?.449:.659,a)}let o=(r-1)*.68+.784;_n(s,0,o,0,.609,$);for(let l=0;l<4;l++)O(s,0,o+.094*l,0,.136-l*.023,.048,$)}function Mc(t,e,n,i,r,a=1){let s=at(C(t,e,n,i),"float",1.64,.059,e);H(s,0,0,0,r,r,r,gc,2),H(s,-r*.325,r*.546,r*.738,r*.253,r*.132,r*.105,nt,1),pe(a,a===1?0:r*.47,(o,l)=>Dn(s,o,l,r*.964,r*(a===1?.43:.215),Y))}function Xd(t,e,n,i,r){pe(6,r*.53,(a,s,o,l)=>H(t,e+a,n+.041*(l%2),i+s,r*.499,r*.308,r*.449,nt,1)),H(t,e,n+.039,i,r*.62,r*.352,r*.651,We,1)}function d5(t,e,n,i){let r=C(t,e,0,n);r.scale.setScalar(i);for(let a=0;a<9;a++)k(r,0,a*.112+.056,0,.042,.065,.119,a%2?se:"#a46434",8);pe(9,0,(a,s,o,l)=>{let f=C(r,0,1,0,o);H(f,0,.046,.213,.105,.05,.29,l%2?yt:xa,1).rotation.x=l%2?.29:-.34,l%3===1&&xe(f,0,-.053,.093,.072,se)})}function p5(t,e,n){k(t,0,e*.42,0,n*.678,.236,e*.84,"#ba6943",9),k(t,0,e*.88,0,n,n*.676,e*.24,"#de9259",9),O(t,0,e-.02,0,n,.056,yt,24);for(let i of E)Xd(t,i*n*.729,e*.57,.124,n*.494)}function Ws(t,e,n,i,r,a,s){an(t,e,n,i,r,a,L,s,16,ne),qt(t,e,n+a,i,r,s,.771),pe(8,r*.917,(o,l,f)=>d(t,e+o,n+a*.913,i+l,.093,.15,.111,L,f))}xi("tourney","\u5929\u4E0B\u6B66\u9053\u4F1A\u9986",4,t=>{Ja(t,0,0,-.4,2.146,1.225,1.148,gc),d(t,0,.086,.747,1.633,.17,.983,se);for(let e=0;e<7;e++)oe(4,.226,n=>d(t,(e-3)*.221,.19,.747+n,.212,.051,.218,We));for(let e of E)O(t,e*1.012,0,.823,.058,1.348,gs),d(t,e*1.012,1.023,.823,.281,.603,.047,Y),u5(t,e*1.012,1.079,.88,.096);u5(t,0,1.106,.411,.261)});function u5(t,e,n,i,r){Le(t,e,n,i,r,We),re(t,e,n,i+.025,r,.024,$);for(let a of[0,.83,-.83])d(t,e,n,i+.037,r*.216,r*1.48,.03,ne,0,0,a)}xi("summit","\u4E03\u66DC\u795E\u575B",3,t=>{Gd(t,0,-.377,1.135,3,xa),O(t,0,0,.821,.499,.215,gs),re(t,0,.211,.821,.45,.044,$,32,Me),Mc(t,0,.676,.821,.301,4),pe(6,.962,(e,n,i,r)=>{O(t,e,0,n,.123,.447,se,8),Mc(t,e,.687,n,.16,r+1)},.51)});xi("turtle","\u6D77\u5C9B\u4FEE\u884C\u5C4B",2,t=>{O(t,0,0,0,1.322,.059,Bt,48),O(t,0,.059,0,1.081,.053,We,36),be(t,0,0,1.142,1.038,1,Mt,Y,"gable","shutter",.112),Qn(t,0,.619,.54,.603,Y,.218,5),d5(t,-.795,-.409,1.178),d5(t,.883,-.315,.862),re(t,.449,.378,.601,.136,.036,L),oe(3,.156,e=>d(t,0,.121,.931+e,.416,.034,.129,se))});xi("sacred","\u4E91\u5DC5\u795E\u6BBF",4,t=>{p5(t,.917,1.133),Ws(t,0,.945,-.274,.523,.621,$),Sn(t,0,.945,.253,.403,gs),pe(12,.946,(e,n,i)=>{n<.724&&(O(t,e,.953,n,.049,.607,L),O(t,e,1.553,n,.082,.084,$))}),re(t,0,1.653,0,.955,.072,L,48,Me),Fn(t,0,.913,.75,.633),Ga(t,0,2.053,-.284,.49,$)});xi("pillar","\u5929\u9636\u8BD5\u70BC\u5854",3,t=>{O(t,0,0,0,.811,.196,xa),k(t,0,1.239,0,.207,.401,2.173,We,16);for(let e=0;e<8;e++)O(t,0,.252+e*.25,0,.421-e*.021,.035,$);k(t,0,2.406,0,1.021,.203,.456,Y,24),an(t,0,2.62,0,.769,.566,L,$),qt(t,0,3.14,0,.941,xa,.599),Xd(t,.491,1.446,0,.638)});xi("cloud","\u7B4B\u6597\u4E91\u9A7F\u7AD9",2,t=>{Xd(t,0,.298,0,1.127),Ja(t,0,.507,0,1.395,1.034,.735,Y);for(let e=0;e<3;e++)Xd(t,-.846+e*.194,1.812+e*.179,-.227,.276+e*.105);Fn(t,0,.023,1.041,.814,6)});xi("bamboo","\u7AF9\u6797\u62F3\u820D",2,t=>{Ja(t,0,0,.166,1.537,1.147,.841,xa);for(let e of E)oe(4,.32,(n,i)=>{let r=1.768-n*1.174;O(t,e*1.069,0,n-.36,.055,r,xa,8);for(let a=0;a<r-.07;a+=.289)O(t,e*1.069,a,n-.36,.07,.039,yt,8);H(t,e*1.069,r,n-.36,.281,.311,.227,yt).rotation.z=e*.64})});xi("flame","\u706B\u7130\u5C71\u6B66\u9986",3,t=>{p5(t,.651,1.105),Ja(t,0,.686,-.162,1.53,1.101,.703,gs,nt);for(let e of E)for(let n=0;n<3;n++)ii(t,e*(.913+n*.111),.145,-.769+n*.538,.243,1.943-n*.467,n%2?et:$);Mc(t,0,2.064,-.162,.287,3)});xi("gate","\u754C\u57DF\u5357\u5929\u95E8",3,t=>{for(let e of E)Gd(t,e*.88,-.361,.599,2,ke);Ms(t,0,.814,.092,.753,gs,$),d(t,0,1.604,.091,2.464,.141,.513,se),Im(t,1.68,2.394,.841,.538,xa),Fn(t,0,0,.822,1.245,5)});xi("bell","\u7834\u6653\u949F\u697C",3,t=>{Gd(t,-.357,-.211,1.035,4,gs),Ae(t,.903,0,-.606,1.032,3);let e=C(t,.789,0,.626);for(let i of E)O(e,i*.335,0,0,.045,.972,se);Im(e,.951,.966,.608,.245,xa);let n=at(C(e,0,.899,0),"sway",2,.18);k(n,0,-.237,0,.158,.25,.445,$,12),xe(n,0,-.489,0,.079,se)});xi("serpent","\u76D8\u9F99\u85CF\u7ECF\u9601",3,t=>{Gd(t,0,0,1.144,3,ke);for(let e=0;e<62;e++){let n=e*.197;xe(t,1.012*Tt(n),.364+e*.039,1.012*Ut(n),.14,e%5?xa:$)}Mc(t,0,3.043,0,.335,6)});xi("noodle","\u6B66\u9053\u62C9\u9762\u94FA",2,t=>{Ja(t,0,0,0,1.825,1.12,.763,gs),Qn(t,0,.677,.732,1.747,Y),k(t,0,1.382,0,.608,.322,.439,L,36),O(t,0,1.607,0,.55,.029,gc,36);for(let e=0;e<6;e++)re(t,0,1.653,0,.182+e*.058,.026,nt,32,Me);for(let e of E)G(t,.102+e*.067,1.636,0,.641+e*.126,2.332,.056,.041,se)});xi("hour","\u65F6\u5149\u4FEE\u70BC\u5BA4",3,t=>{for(let e of E)Ws(t,e*.843,0,-.216,.403,1.033,$);Ja(t,0,0,.151,1.078,1.146,1.321,L),Le(t,0,1.216,.944,.379,We),re(t,0,1.216,.971,.379,.041,$),pe(12,.306,(e,n,i)=>d(t,e,1.216+n,1,.035,.06,.033,ne,0,0,-i)),d(t,-.078,1.242,1.018,.211,.037,.043,ne,0,0,-.356),d(Be(C(t,0,1.216,1.053),"z",-.52),0,.123,0,.032,.266,.028,Y)});xi("west","\u897F\u90FD\u80F6\u56CA\u603B\u90E8",4,t=>{Ws(t,0,0,-.208,.929,1.156,ke),Ws(t,-.792,0,.415,.411,.699,zd),Ws(t,.811,0,.332,.415,.846,$),Sn(t,0,0,.745,.515,ke);let e=Be(C(t,0,2.686,-.206),"y",.67);e.rotation.z=-.63;for(let n of E)H(e,0,n*.248,0,.333,.349,.333,n<0?L:ke,2);O(e,0,-.221,0,.333,.446,We),re(e,0,0,0,.337,.028,ne,32,Me)});xi("gravity","\u91CD\u529B\u8BAD\u7EC3\u8231",3,t=>{O(t,0,0,0,1.119,.222,ne),H(t,0,1.106,0,1,1,1,Y,2);for(let e of[-.35,.35])re(t,0,1.106,e,.94,.074,We,48);re(t,0,1.106,0,1.016,.063,ne,48,Me),Sn(t,0,0,1,.448,ne),Er(t,0,1.147,1.008,.342,$,!0)});xi("dome","\u7A79\u9876\u53D1\u660E\u9986",3,t=>{Ws(t,-.318,0,-.295,.832,.781,zd),Ws(t,.554,0,.535,.566,.575,gc),Sn(t,-.318,0,.563,.431,ke),_n(t,-.318,1.461,-.295,.773);for(let e of E)re(t,-.318,1.952+e*.078,-.295,.213,.033,$,32,Me)});xi("shuttle","\u661F\u9645\u4FEE\u884C\u6E2F",4,t=>{an(t,0,0,0,1.123,.48,ne,gc);let e=at(C(t,0,.777,0),"float",1.33,.08);H(e,0,.64,0,.626,.954,.626,L,2),re(e,0,.611,0,.632,.061,zd,36,Me),Vr(e,0,.932,.597,.199,ne,Oe),pe(4,.621,(n,i,r)=>{let a=C(e,n,0,i,r);k(a,0,.176,0,.081,.233,.712,et,8),O(a,0,-.224,0,.182,.167,ne)},.78)});xi("radar","\u5BFB\u73E0\u96F7\u8FBE\u7AD9",2,t=>{Ws(t,0,0,0,.853,.769,ce),Sn(t,0,0,.864,.434,ce);let e=C(t,0,1.77,0,0,-.279);Le(e,0,0,0,.653,xa,.202),re(e,0,0,.115,.609,.061,L,40);for(let n of[.183,.374,.528])re(e,0,0,.111,n,.012,Nn);pe(7,.361,(n,i,r)=>xe(e,n,.788*i,.132,.054,$)),d(Be(C(e,0,0,.181),"z",1.45),0,.273,0,.033,.551,.022,Oe)});xi("monorail","\u897F\u90FD\u7A7A\u8F68\u7AD9",3,t=>{be(t,0,-.327,1.449,1.225,2,We,zd,"flat","glass");for(let n of E)O(t,n*.979,0,.466,.098,1.408,ne);d(t,0,1.411,.466,2.771,.105,.494,$);let e=at(C(t,0,1.73,.462),"float",1.49,.051);H(e,0,0,0,1.191,.344,.39,zd,2),oe(6,.281,n=>Le(e,n,.016,.374-.14*n*n,.099,ne)),_n(t,0,1.317,-.624,.684)});xi("senzu","\u4ED9\u8C46\u836F\u5E90",2,t=>{Ja(t,0,0,0,1.453,1.271,.719,xa),k(t,0,1.401,0,.439,.267,.399,"#c98246",12);for(let e of E)H(t,e*.19,1.911,0,.205,.47,.195,yt,1).rotation.z=-e*.73;m5(t)});function m5(t){for(let e of E)Ae(t,e*1.013,0,-.724,.89,3)}xi("fruit","\u795E\u6811\u679C\u56ED",3,t=>{Ja(t,0,0,.416,1.171,1.021,.719,gc),O(t,0,0,-.295,.231,1.804,se),pe(8,.642,(e,n,i,r)=>{let a=1.63+r%3*.214;G(t,0,.633,-.295,e,a,n-.295,.139,se),H(t,e,a,n-.295,.552,.6,.461,r%2?yt:xa,1),xe(t,e,a-.22,n+.089,.157,Y)}),H(t,0,2.427,-.295,.71,.459,.632,yt,1)});xi("arena","\u754C\u738B\u661F\u8BAD\u7EC3\u8425",3,t=>{Xd(t,0,.369,0,1.175),H(t,0,1.122,0,.904,.904,.904,yt,2),re(t,0,1.122,0,.916,.083,We,48,Me+.331),Ws(t,0,1.934,0,.411,.414,$),Ga(t,0,1.122,0,1.207,ke,.627)});xi("desert","\u6C99\u6F20\u53D8\u5F62\u8F66\u5E93",3,t=>{be(t,0,-.289,1.939,1.379,1,nt,Y,"flat","glass");for(let e of E)k(t,e*.884,.8,-.223,.338,.338,1.52,et,24,Me),Er(t,e*.884,.8,.573,.296,We,!0);Ws(t,0,.683,-.311,.565,.451,$),pn(t,0,.687,.461,1.062,ne)});xi("jade","\u78A7\u6CC9\u9690\u5C45\u5BAB",3,t=>{m5(t),Ja(t,0,0,-.273,1.369,1.178,.861,xa),Ja(t,0,1.105,-.273,.791,.775,.538,ce),O(t,0,0,.872,.456,.065,Bt),q9(t)});function q9(t){pe(9,.197,(e,n,i)=>H(t,e,.201,.874+n,.077,.092,.199,Mt,1).rotation.set(-.69,i,0,"YXZ")),xe(t,0,.243,.874,.118,$)}xi("wish","\u4E03\u661F\u7948\u613F\u5BAB",4,t=>{for(let n of E)Gd(t,n*.91,-.384,.517,3,xa);Ja(t,0,0,.174,1.05,1.126,1.061,Y);let e=Be(C(t,0,2.418,0),"y",.458);pe(7,.935,(n,i,r,a)=>Mc(e,n,.115*Math.sin(2*r),i,.209,a+1)),Mc(t,0,2.501,0,.488,4),re(t,0,2.418,0,.941,.028,$,48,Me)});var[x5,bi]=ma("hero","#879ca9","#ffcc56","#33415a");var Pi="#ba2035",vc="#3c5871",Sc="#21549e",yc="#272340",Bi="#e39d38",Um="#38d8df";function Wr(t,e,n,i,r,a,s,o,l,f="#31698c",u=0){let h=C(t,e,n,i);for(let p=0;p<s;p++){let m=C(h,0,p*.367,0,p*u);d(m,0,.164,0,r,.328,a,f),d(m,0,.334,0,r+.077,.068,a+.077,o),d(m,0,.288,0,r+.023,.027,a+.023,p%3?l:Um);for(let _ of E){for(let g of E)d(m,_*r/2,.18,g*a/2,.074,.369,.074,l);oe(Math.floor(r/.233),.217,(g,b)=>{d(m,g,.153,_*a/2,.027,.306,.028,o),(p+b)%3===0&&d(m,g+.065,.161,_*a/2,.076,.149,.014,Oe)}),oe(Math.floor(a/.216),.208,g=>d(m,_*r/2,.15,g,.032,.3,.026,o))}}return n+s*.367}function km(t,e,n,i,r,a=Oe){let s=C(t,e,n,i);Le(s,0,0,0,r,Pt,.12),re(s,0,0,.061,r,.035,ft,36),re(s,0,0,.072,r*.746,.036,a,36);let o=Be(C(s,0,0,.096),"z",.664);pe(12,r*.76,(l,f,u,h)=>d(o,l,f,0,r*.112,r*.452,.064,h%3?L:$,0,0,-u)),Le(s,0,0,.08,r*.475,a,.086),Le(s,0,0,.133,r*.304,L)}function Yd(t,e,n,i,r,a=$){O(t,e,n,i,r,.073,vc,32),re(t,e,n+.08,i,r*.83,.024,a,36,Me);for(let s of E)d(t,e+s*r*.225,n+.078,i,.077,.02,r*.722,L);d(t,e,n+.079,i,r*.491,.021,.081,L),pe(8,r*.962,(s,o)=>xe(t,e+s,n+.096,i+o,.031,ni))}function b5(t,e,n,i,r,a,s){for(let o of E){for(let l of E)G(t,e+o*i*.582,0,n+l*r*.542,e+o*i*.455,a,n+l*r*.457,.105,s);G(t,e-i*.47,.241,n+o*r*.548,e+i*.47,a-.145,n+o*r*.548,.06,s)}}function Tc(t,e,n=1.684,i=1.36){Wr(t,0,0,0,n,i,2,ne,e),Sn(t,0,0,i/2,.544,e)}function _5(t,e,n,i,r,a,s){pe(a,i,(o,l,f,u)=>{let h=C(t,e+o,0,n+l,f);Ie(h,0,0,0,.146,r*(u%2?1:.819),.327,s,.046,.041),d(h,0,r*.397,.085,.04,r*.746,.021,u%2?$:Oe,0,-.109)})}bi("arc","\u65B9\u821F\u80FD\u6E90\u5854",4,t=>{Tc(t,Pi,2.11),Wr(t,-.2,.734,-.124,1.25,1.046,6,Pi,Bi),Wr(t,-.376,2.936,-.235,.827,.81,3,Pi,Bi);for(let e of E)G(t,-.192+e*.923,.37,.59,-.371+e*.46,3.891,.159,.143,Pi);Yd(t,.577,2.875,.318,.713),km(t,-.212,2.061,.546,.409),_n(t,-.538,4.029,-.2,.817,Bi)});bi("web","\u86DB\u7F51\u901A\u8BAF\u697C",3,t=>{Wr(t,0,0,0,1.326,1.207,7,Sc,Pi),Sn(t,0,0,.62,.479,Pi);for(let n of E)for(let i of E)G(t,n*1.218,.065,i*.927,n*.48,2.613,i*.521,.094,Pi),G(t,n*.674,.694,i*.655,n*1.061,.751,i*.857,.07,Pi);let e=C(t,0,1.672,.722);for(let n=1;n<5;n++)re(e,0,0,0,n*.136,.012,L,8);pe(8,.536,(n,i)=>G(e,0,0,0,n,i,0,.019,L)),_n(t,0,2.569,0,.834,Pi)});bi("sanctum","\u79D8\u672F\u73AF\u7A97\u9601",3,t=>{be(t,0,-.07,1.93,1.48,3,"#a45642",Pt,"hip","arch"),qt(t,0,2.071,-.07,.62,ce);let e=C(t,0,1.925,.76);Le(e,0,0,0,.502,Pt,.108),re(e,0,0,.074,.506,.058,Bi,40);for(let n of E)for(let i of E)G(e,n*.385,i*.308,.079,-n*.122,0,.079,.039,$);re(e,0,0,.086,.161,.028,ni);for(let n of E)Ae(t,n*1.067,0,.937,.6,2)});bi("shield","\u661F\u76FE\u7EAA\u5FF5\u9986",3,t=>{Tc(t,Sc,2.17);for(let n of E)oe(3,.256,i=>O(t,n*.761+i,0,.812,.072,.873,L));let e=C(t,0,1.461,0,0,-.294);for(let n=0;n<4;n++)Le(e,0,0,n*.069,.911-n*.171,[Pi,L,Pi,Sc][n],.115);Dn(e,0,0,.312,.369,L),Fn(t,0,0,1.099,.941,3)});bi("gamma","\u4F3D\u9A6C\u53CD\u5E94\u7AD9",3,t=>{let e="#a2e139";for(let n of E)an(t,n*.884,0,-.296,.386,1.301,kn,Pt,12,e),Er(t,n*.884,1.342,-.296,.329,ft);an(t,0,0,.338,.638,1.856,Pt,kn,16,e),Sn(t,0,0,.994,.482,kn);for(let n=0;n<3;n++)O(t,0,1.808+n*.109,.338,.698-n*.072,.091,n%2?e:Pt);Qi(t,0,2.499,.338,.362,e)});bi("bifrost","\u8679\u6865\u5B88\u671B\u53F0",3,t=>{an(t,0,0,0,1.012,.677,Bi,We),qt(t,0,.651,0,.963,$,.637);for(let e=0;e<5;e++)re(t,0,1.548,-.616+e*.215,1.04-e*.09,.052,[Y,$,ce,ke,kn][e],48);Sn(t,0,0,1.016,.485,Bi);for(let e of E)ii(t,e*1.083,0,.278,.169,2.359,Bi)});bi("palace","\u91D1\u7A79\u5929\u5BAB",4,t=>{an(t,0,0,0,.855,1.533,L,Bi),qt(t,0,1.482,0,.847,$,1.36),_5(t,0,0,1.103,2.795,14,Bi),Sn(t,0,0,1.126,.691,Bi),_n(t,0,2.675,0,.569,Bi)});bi("storm","\u98CE\u66B4\u953B\u9020\u6240",3,t=>{Tc(t,Pt);for(let n of E)an(t,n*.884,0,-.41,.334,1.575,vc,ft),ii(t,n*.884,1.592,-.41,.247,.747,pa);Ms(t,0,1.477,.052,.714,vc,Oe);let e=at(C(t,0,1.422,.012),"float",1.543,.078);O(e,0,-.516,0,.069,.725,se),d(e,0,.202,0,.751,.385,.37,ft);for(let n of E)d(e,n*.333,.202,0,.079,.435,.429,Pt)});bi("panther","\u632F\u91D1\u738B\u5EAD",4,t=>{an(t,0,0,0,.941,.691,yc,Bi,20,kn),an(t,0,.688,0,.603,1.488,yc,Nr,15,kn),qt(t,0,2.151,0,.659,yc);for(let e of E)for(let n=0;n<4;n++){let i=e*(.643+n*.133),r=-.713+n*.412;ii(t,i,0,r,.214,3.146-n*.536,yc),G(t,i,.365,r+.176,i,2.525-n*.451,r+.161,.033,$)}Sn(t,0,0,.94,.621,kn),Qi(t,0,3.119,0,.318,Nr)});bi("quantum","\u91CF\u5B50\u8DC3\u8FC1\u95E8",3,t=>{for(let e of E)Wr(t,e*.981,0,0,.524,1.017,3,ne,ft);for(let e=0;e<3;e++){let n=Be(C(t,0,1.312,-.384+e*.374),"z",e%2?.405:-.285);Ms(n,0,0,0,1.046-e*.116,e%2?Pi:ft,Oe)}Yd(t,0,.077,.596,.625,Oe),Qi(t,0,1.324,0,.365,Y)});bi("academy","\u53D8\u79CD\u5B66\u9662",4,t=>{be(t,0,-.427,2.353,1.238,2,"#b95339",Pt,"hip","arch");for(let n of E)be(t,n*.904,.439,.674,1.013,2,We,Pt,"gable","arch");let e=C(t,0,0,.218);Wr(e,0,0,0,.659,.709,5,Bi,se),Ie(e,0,1.844,0,.864,.549,.851,Pt,.135,.132),Sn(e,0,0,.366,.416,se),Le(e,0,1.449,.396,.241,ne);for(let n of E)d(e,0,1.449,.439,.369,.062,.039,$,0,0,n*.736)});bi("optic","\u7EA2\u675F\u89C2\u6D4B\u6240",2,t=>{an(t,0,0,0,.823,1.017,Pt,$),Sn(t,0,0,.855,.525,Y);let e=at(C(t,0,1.567,0),"sweep",1.227,.685);H(e,0,0,0,1.04,.607,.619,Sc,2),d(e,0,0,.522,1.803,.316,.304,$),d(e,0,0,.686,1.561,.16,.045,Pi),d(e,0,0,.713,1.439,.041,.013,ni)});bi("claw","\u5408\u91D1\u94F8\u9020\u5382",3,t=>{be(t,0,0,2.048,1.34,2,"#e99c0d",Pt,"flat","glass");for(let e of E)for(let n=0;n<3;n++){let i=e*(.477+n*.197);G(t,i,.311,.793,i,1.479,.397,.092,Pt),ii(t,i,1.335,.431,.138,1.314-.21*n,ft,-e*.15)}Er(t,0,1.363,-.168,.423,ne)});bi("portal","\u955C\u754C\u56FE\u4E66\u9986",3,t=>{for(let n=0;n<6;n++){let i=C(t,0,n*.389,0,n*.168);Wr(i,0,0,0,1.702-n*.101,1.248,1,yc,Bi,kn)}Sn(t,0,0,.645,.48,Bi);let e=Be(C(t,0,2.832,0),"y",.631);for(let n of[0,Me])re(e,0,0,0,.539,.038,$,8,0,n);ii(e,0,-.352,0,.225,.704,ce)});bi("hovertower","\u795E\u76FE\u6307\u6325\u8230\u575E",4,t=>{Tc(t,ne,1.267),Wr(t,0,.734,0,.944,.868,2,vc,ft),d(t,0,1.457,0,1.237,.236,2.446,Pt);for(let e of E){d(t,e*.826,1.468,0,.661,.14,1.636,ft);for(let n of E)Er(t,e*.93,1.552,n*.752,.424,ne);d(t,e*.421,1.585,0,.034,.02,2.239,ni)}Wr(t,-.133,1.594,-.58,.746,.752,2,Pt,ft),_n(t,0,2.33,-.58,.593),Yd(t,0,1.594,.638,.435)});bi("orbit","\u94F6\u6CB3\u62A4\u536B\u6E2F",3,t=>{an(t,0,0,0,.819,.792,Bi,Pt),Sn(t,0,0,.84,.504,Bi);let e=at(C(t,0,1.564,0),"float",1.273,.091);H(e,0,0,0,.398,.313,.978,vc,2),H(e,0,.161,.431,.209,.214,.348,Oe,1);for(let n of E)G(e,n*.182,0,.494,n*1.197,.246,-.491,.244,Bi,.338),G(e,n*1.195,.246,-.491,n*.829,.457,-.932,.175,Sc),k(e,n*.661,.122,-.421,.184,.146,.823,ne,16,Me),Le(e,n*.661,.122,.012,.126,Oe)});bi("rescue","\u7EA2\u7FFC\u6551\u63F4\u7AD9",3,t=>{Tc(t,Pi,1.343),Wr(t,0,.734,0,.741,.822,3,Pi,We);for(let e of E)for(let n=0;n<5;n++)G(t,e*.334,.57+n*.157,.067,e*(.66+n*.139),.705+n*.362,-.181,.143,n%2?Pi:L,.439);km(t,0,1.397,.473,.257),Yd(t,0,1.85,0,.607,Y)});bi("wasp","\u8702\u5DE2\u5FAE\u7F29\u6240",3,t=>{pe(6,.84,(e,n,i,r)=>{let a=.687+(3-Math.abs(r-3))*.41;k(t,e,a/2,n,.439,.439,a,ne,6);for(let s=.088;s<a;s+=.314)k(t,e,s,n,.452,.452,.083,Bi,6);k(t,e,a,n,.385,.385,.079,Um,6)}),Sn(t,0,0,1.222,.398,$),Qi(t,0,2.014,0,.386,$)});bi("sea","\u6DF1\u6D77\u738B\u5EA7",3,t=>{an(t,0,0,0,.771,1.039,ce,Bi),qt(t,0,1.029,0,.848,dl),_5(t,0,0,1.047,1.506,11,ce);for(let e of[-1,0,1])G(t,0,1.763,0,e*.437,2.093,0,.076,$),ii(t,e*.437,2.031,0,.104,e?.577:.939,$);Sn(t,0,0,1.156,.503,ce)});bi("press","\u53F7\u89D2\u65E5\u62A5\u5927\u697C",3,t=>{be(t,0,0,1.602,1.373,4,"#b7664d",We,"flat","arch"),Wr(t,0,2.563,0,1.061,.946,2,se,We);let e=C(t,0,3.688,0,.766,-.226);k(e,0,0,0,.389,.082,.931,$,24,Me),Le(e,0,0,.478,.327,Pi),re(e,0,0,.509,.361,.038,Bi);for(let n of E)Ae(t,n*1.01,0,.863,.733)});bi("gauntlet","\u65E0\u9650\u6676\u77F3\u9986",3,t=>{Tc(t,Bi,1.768),qt(t,0,.724,0,.905,kn);let e=Be(C(t,0,1.865,0),"y",.382);pe(6,.878,(n,i,r,a)=>{let s=C(e,n,.163*Math.cos(r*2),i,r);re(s,0,0,0,.248,.042,$,8),ii(s,0,-.213,0,.171,.421,[dl,Y,"#7cee59",$,kn,"#ff7519"][a])}),Qi(t,0,1.983,0,.383,pa)});bi("redroom","\u7EA2\u5E55\u8C0D\u62A5\u5C40",2,t=>{Wr(t,0,0,0,1.438,1.422,5,yc,Pi,"#563154"),b5(t,0,0,1.438,1.426,1.849,Y),Sn(t,0,0,.859,.488,Pi),Ie(t,0,1.859,0,1.671,.517,1.671,Pi,.495,.495);for(let e of E)G(t,e*.824,1.862,.824,e*.247,2.398,.247,.046,Pt);_n(t,0,2.384,0,.721)});bi("pump","\u7EB3\u7C73\u52A8\u529B\u7AD9",3,t=>{Wr(t,0,0,-.43,1.343,.899,4,ft,Pt);for(let e of E)an(t,e*.748,0,.344,.481,1.047,Pi,ft),Er(t,e*.748,1.08,.344,.398,vc),re(t,e*.752,1.304,-.167,.574,.075,Y,28,0,Me);Sn(t,0,0,.219,.414,Y),km(t,0,1.413,.032,.357)});bi("signal","\u8857\u533A\u5B88\u671B\u697C",2,t=>{be(t,0,-.153,1.921,1.371,3,"#a23b33",ne,"flat","glass");for(let e=0;e<3;e++){d(t,0,.113+e*.591,.76,1.313,.063,.404,ne);for(let n of E)G(t,n*.638,.134+e*.591,.935,-n*.638,.648+e*.591,.935,.031,ft)}an(t,-.383,1.961,-.199,.393,.664,se,Pt,8,se),k(t,-.383,2.707,-.199,.04,.457,.206,Pi,12),_n(t,.605,1.951,.13,1.26)});bi("assemble","\u82F1\u96C4\u96C6\u7ED3\u4E2D\u5FC3",4,t=>{for(let e of E){let n=e>0?6:9,i=Wr(t,e*.661,0,-.153,.895,1.094,n,Sc,ft);b5(t,e*.661,-.153,.886,1.094,i,ft),_n(t,e*.661,i,-.153,.593)}Wr(t,0,1.488,.182,1.446,.755,2,Pi,ft),Ms(t,0,1.849,.678,.501,Pt,Um),Dn(t,0,1.849,.75,.332,$),Yd(t,0,.018,.629,.51)});var[M5,_i]=ma("orbit","#b5a698","#fad587","#52546a");var La="#eee0bb",Qa="#d19c67",qa="#b5522c",$h="#ffd090",cr="#b9c6cd",zn="#566880",pl="#272938",zh="#ff652e";function ml(t,e,n,i,r,a=La){k(t,e,r/2,n,i*.91,i,r,a,24),qt(t,e,r,n,i*.926,a,.724),pe(12,i*.957,(s,o,l,f)=>{let u=C(t,e+s,0,n+o,l);d(u,0,r*.663,0,i*.245,.104,.072,ne),f%2&&d(u,0,r*.273,.019,.088,r*.548,.145,Qa)})}function Js(t,e,n,i=qa){er(t,e,.026,n,.507,.578,i,pl);for(let r of E)d(t,e+r*.271,.297,n+.039,.054,.606,.146,i);d(t,e,.543,n+.072,.679,.052,.225,i),d(t,e,.517,n+.19,.435,.026,.026,ni)}function Oh(t,e,n,i){let r=C(t,e,0,n);O(r,0,0,0,.092,i,cr,12);for(let[a,s]of[[.064,.186],[.236,.131],[.677,.169],[.724,.187],[.882,.133]])O(r,0,i*a,0,s,.065,La,12);pe(4,.109,(a,s)=>O(r,a,i*.367,s,.019,i*.63,zn,6)),_n(r,0,i,0,.324)}function ff(t,e,n,i,r,a=cr){let s=at(C(t,e,n,i),"sweep",.694,.944,e);O(s,0,0,0,.071,r,zn);let o=C(s,0,r,0,0,-.711);k(o,0,0,0,r,r*.266,r*.441,a,32,Me),Le(o,0,0,r*.227,r*.824,zn),re(o,0,0,r*.247,r*.926,.038,a,36),pe(4,r*.837,(l,f)=>G(o,l,f,r*.235,0,0,r*.91,.021,ft)),xe(o,0,0,r*.926,.069,zh)}function Za(t,e,n,i,r,a,s,o,l=zn){let f=C(t,e,n,i);Ie(f,0,0,0,r,s,a,o,r*.846,a*.862),d(f,0,s*.883,0,r*.934,.132,a*.954,l),d(f,0,s-.014,0,r*.824,.061,a*.822,o);for(let u=0;u<4;u++){let h=C(f,0,0,0,u*Me),p=u%2?a:r,m=u%2?r:a,_=Math.max(3,Math.floor(p/.243));for(let g of E){let b=C(h,g*p*.254,s*.313,m*.489,0,-.069*m/s);d(b,0,0,0,p*.157,s*.257,.044,l),oe(4,s*.049,x=>d(b,0,x,.024,p*.122,.019,.017,zn))}oe(_,p*.851/_,(g,b)=>{d(h,g,s*.682,m*.452,p*.717/_,.13,.048,pl),d(h,g,s*.68,m*.452+.027,p*.513/_,.039,.02,b%4?Oe:ni),(b===0||b===_-1)&&d(h,g,s*.29,m*.492,.085,s*.577,.102,l,0,-.135)})}}function Fm(t,e,n){Za(t,0,0,-.192,e,1.658,.916,n),d(t,0,.314,.696,e*.676,.622,.054,Pt),oe(6,.083,i=>d(t,0,.308+i,.73,e*.589,.057,.026,zn));for(let i of E)d(t,i*e*.335,.334,.74,.117,.682,.121,zh);d(t,0,.665,.753,e*.758,.049,.105,Oe)}function Wd(t,e,n,i,r,a=ft){O(t,e,0,n,i,r,a,16);for(let s of[.02,.217,.835,.973])O(t,e,r*s,n,i+.027,.044,zn,16);O(t,e,r+.022,n,i*.658,.049,pl,16)}function hl(t,e,n,i,r,a){k(t,e,r*.487,n,i*.623,i,r*.974,a,16);for(let s=0;s<6;s++){let o=i*(1.002-s*.071);O(t,e,r*(.114+s*.141),n,o,.062,zn,24),O(t,e,r*(.114+s*.141)+.061,n,o,.02,Oe,24)}an(t,e,r*.88,n,i*.872,.439,zn,a,12,ne),k(t,e,r*.88+.547,n,.086,i*.783,.216,a,16),_n(t,e,r*.88+.657,n,i*1.527)}function Xh(t,e,n,i){O(t,e,0,n,i,.083,zn,36),re(t,e,.083,n,i*.783,.036,$,36,Me),pe(12,i*.957,(r,a,s)=>d(t,e+r,.095,n+a,.098,.043,.076,ni,s))}_i("twin","\u53CC\u65E5\u65C5\u5E97",2,t=>{ml(t,-.363,-.21,.774,.667),ml(t,.678,.139,.514,.526,$h),Js(t,-.362,.544),Oh(t,.849,-.699,1.373),oe(3,.141,e=>O(t,e+.773,0,.878,.056,.244,Qa))});_i("market","\u6C99\u6D77\u96C6\u5E02",3,t=>{ml(t,-.548,-.446,.638,.856,$h),Za(t,.552,0,-.39,1.032,1.287,.859,La,Qa);for(let e of E){let n=C(t,e*.587,0,.626);for(let i of E)O(n,i*.524,0,.379,.028,.859,se,8);oe(9,.126,(i,r)=>d(n,i,.851,0,.126,.033,.986,r%2?We:e>0?qa:ce,0,.192)),d(n,0,.241,.256,.962,.353,.316,Qa),oe(6,.129,(i,r)=>xe(n,i,.443,.258,.08,r%2?$:Y))}});_i("moisture","\u6C34\u6C7D\u519C\u573A",3,t=>{ml(t,0,0,.676,.536),Js(t,0,.681);for(let e of E)Oh(t,e*.952,-.743,1.739),Oh(t,e*1.071,.469,1.082),G(t,e*1.061,.348,.466,e*.949,.349,-.733,.096,Qa);ff(t,0,1.02,0,.416,La)});_i("cantina","\u8FB9\u5883\u5C0F\u9152\u9986",3,t=>{Za(t,0,0,-.139,2.078,1.346,.885,Qa,qa),ml(t,-.659,-.182,.567,1.012),ml(t,.644,-.127,.51,.956,$h),Js(t,0,.559);for(let e of E)d(t,e*.749,.735,.676,.632,.041,.449,qa,0,.19),oe(3,.183,n=>O(t,n+e*.746,0,.814,.055,.659,se));_n(t,0,.873,0,1.089)});_i("pit","\u98DE\u68AD\u7EF4\u4FEE\u68DA",3,t=>{Fm(t,1.969,Qa);for(let e of E){let n=C(t,e*.798,1.161,-.041);k(n,0,0,0,.26,.272,1.633,La,16,Me),Er(n,0,0,.823,.251,qa,!0);for(let i of[-.51,.56])re(n,0,0,i,.271,.036,qa)}G(t,-.52,1.183,0,.52,1.183,0,.053,Oe)});_i("junker","\u5E9F\u94C1\u56DE\u6536\u7AD9",3,t=>{Za(t,-.327,0,-.156,1.412,1.356,1.113,qa),Js(t,-.319,.545);for(let n of E)Wd(t,.849,n*.466,.365,n>0?.787:1.561,Qa);let e=at(C(t,-.569,1.131,-.138),"sweep",.75,.413);O(e,0,0,0,.116,.858,zn),G(e,0,.821,0,1.27,1.032,0,.134,$),G(e,0,.232,0,.893,.941,0,.058,ne),O(e,1.206,.53,0,.021,.485,Pt),O(e,1.206,.426,0,.199,.136,qa)});_i("mesa","\u7EA2\u5CE1\u77AD\u671B\u53F0",3,t=>{for(let e of E)for(let n=0;n<5;n++)k(t,e*.887,.167+n*.322,-.163,.412-n*.036,.461-n*.044,.343,n%2?qa:Qa,7);Za(t,0,1.527,-.158,2.442,1.031,.58,La),ml(t,0,-.14,.49,.579),Js(t,0,.346),ff(t,0,2.144,-.172,.558)});_i("canopy","\u6811\u6D77\u8BAE\u4E8B\u5385",3,t=>{for(let e of E)Ae(t,e*.744,0,-.522,1.319,1),k(t,e*.531,.753,.097,.124,.27,1.506,se,8);an(t,0,1.298,.124,.873,.693,se,Qa,16,ce),k(t,0,2.219,.124,.139,1.102,.568,ce,14),re(t,0,1.343,.124,1.026,.084,se,32,Me);for(let e=0;e<12;e++)d(t,.91*Math.sin(.22*e),.09+e*.108,.12+.91*Math.cos(.22*e),.269,.068,.424,Qa,.22*e)});_i("council","\u661F\u7A79\u8BAE\u4F1A\u5385",4,t=>{an(t,0,0,0,.851,1.018,ft,zn,22,ne),Sn(t,0,0,.879,.599,ft),k(t,0,1.236,0,1.333,.841,.547,cr,48),O(t,0,1.505,0,1.341,.139,Pt,48),qt(t,0,1.617,0,1.21,cr,.498),pe(32,1.336,(e,n,i,r)=>d(t,e,1.576,n,.146,.048,.021,r%4?pa:$,i)),ff(t,0,2.283,0,.355)});_i("order","\u6668\u8F89\u5723\u6BBF",4,t=>{Za(t,0,0,0,2.139,2.022,.842,La,Qa);for(let e of E)for(let n of E)hl(t,e*.836,n*.744,.241,1.863,La);hl(t,0,0,.415,2.949,$h),Fn(t,0,0,1.241,.889,4),Js(t,0,1.008)});_i("kyber","\u6676\u77FF\u6D1E\u7A9F",3,t=>{Ms(t,0,.834,0,.761,ft,pa);for(let e of E)for(let n=0;n<4;n++){let i=e*(.887+n*.074);ii(t,i,0,n*.477-.817,.245,2.491-n*.558,[ke,dl,pa,kn][n],-e*.044)}Qi(t,0,.835,0,.375,Oe),Xh(t,0,.785,.506)});_i("imperial","\u9ED1\u66DC\u6307\u6325\u5854",3,t=>{Ie(t,0,0,0,2.166,2.287,1.832,pl,1.047,.91);for(let e of E)for(let n of E)G(t,e*1.066,.03,n*.914,e*.506,2.356,n*.443,.111,zn);Za(t,0,2.266,0,1.891,1.487,.673,zn,pl),_n(t,0,2.951,0,.894);for(let e=0;e<7;e++)d(t,0,.796+e*.176,.797-e*.035,.084,.136,.044,zh);Js(t,0,.902,ft)});_i("cloud","\u4E91\u57CE\u505C\u6CCA\u53F0",3,t=>{k(t,0,.771,0,.219,.401,1.542,zn,24),k(t,0,1.411,0,1.194,.225,.499,qa,40),an(t,0,1.645,0,1.193,.424,cr,We,26,ne);for(let e of E)for(let n of E)hl(t,e*.438,n*.441,.199,2.097+.225*e,La);hl(t,0,0,.286,2.763,La)});_i("tundra","\u51B0\u539F\u96F7\u8FBE\u8425",3,t=>{Fm(t,2.255,L);for(let e of E)ml(t,e*.704,-.282,.482,.922,L),Oh(t,e*1.159,.729,1.32);ff(t,0,.968,.173,.745)});_i("droid","\u673A\u4FEE\u5DE5\u574A",2,t=>{an(t,0,0,0,.858,.998,cr,ke),Sn(t,0,0,.854,.474,ke),Er(t,0,1.092,0,.648,ke);for(let e of E)Wd(t,e*1.041,-.184,.226,1.439),_n(t,e*1.042,1.489,-.181,.611),G(t,e*1.032,.84,-.173,e*.526,1.489,-.282,.085,$)});_i("fleet","\u8230\u961F\u8239\u575E",4,t=>{Xh(t,0,0,1.252);for(let n of E)Za(t,n*.989,0,0,.543,1.848,1.113,cr),G(t,n*1.161,.681,-.696,n*.752,2.091,-.48,.182,zn),_n(t,n*.769,2.111,-.487,.593);let e=at(C(t,0,1.422,0),"float",1.427,.114);H(e,0,0,0,.399,.284,1.108,cr,2),d(e,0,0,-.188,1.756,.114,.416,qa);for(let n of E)k(e,n*.586,0,-.16,.198,.212,1.259,cr,16,Me),Le(e,n*.586,0,.477,.153,Pt),Le(e,n*.586,0,.514,.088,Oe);H(e,0,.21,.407,.229,.161,.357,zn,1)});_i("signal","\u8FDC\u661F\u4FE1\u6807",2,t=>{hl(t,0,0,.699,2.178,ft);for(let e of E)G(t,e*.551,1.273,0,e*1.113,.079,0,.191,La),Wd(t,e*1.079,.024,.183,.524);Ga(t,0,2.627,0,.877,pa)});_i("relay","\u6DF1\u7A7A\u4E2D\u7EE7\u7AD9",3,t=>{Za(t,0,0,0,1.515,1.295,.801,zn),Js(t,0,.638,cr),ff(t,-.18,.811,-.12,.942);for(let e of E)Wd(t,e*1.031,.063,.198,.661),_n(t,e*1.036,.721,.065,.963)});_i("reactor","\u79BB\u5B50\u51B7\u5374\u5382",3,t=>{for(let e of E){k(t,e*.636,.584,-.364,.345,.58,1.168,cr,24),k(t,e*.636,1.441,-.364,.536,.348,.556,zn,24),Er(t,e*.636,1.744,-.364,.474,ft);for(let n=0;n<3;n++)re(t,e*.636,1.173+n*.131,-.364,.351+n*.047,.035,Oe,32,Me)}Za(t,0,0,.636,1.646,.825,.798,cr),Js(t,0,1.046,ke)});_i("moon","\u6708\u8F68\u9632\u5FA1\u7AD9",4,t=>{Xh(t,0,0,1.114),an(t,0,.091,0,.746,.52,zn,ft);let e=Be(C(t,0,1.684,0),"y",.272);H(e,0,0,0,.904,.904,.904,zn,3);for(let n=-3;n<=3;n++){let i=n*.21;re(e,0,i,0,Math.sqrt(.904**2-i*i),n?.016:.041,n?cr:pl,48,Me)}for(let n=0;n<4;n++)re(e,0,0,0,.907,.018,ft,48,0,n*.785);for(let n of E)Le(e,n*.37,.185,.803,.213,pl,.096);Ga(t,0,1.685,0,1.203,zh)});_i("prism","\u53CC\u5203\u8BAD\u7EC3\u5385",3,t=>{Fm(t,2.056,zn);for(let e of E){let n=C(t,e*.709,.884,.296,0,0,e*.718);O(n,0,0,0,.113,.621,pl,12);for(let i=0;i<4;i++)O(n,0,.139*i,0,.124,.053,cr);O(n,0,.62,0,.074,1.533,e>0?Y:Oe),O(n,0,.613,0,.085,.084,ni)}});_i("ring","\u8DC3\u8FC1\u73AF\u6E2F",4,t=>{Xh(t,0,0,1.103);for(let n of E)Za(t,n*.928,0,0,.673,.966,.821,zn);let e=Be(C(t,0,1.391,0),"z",.397);Ms(e,0,0,0,1.129,cr,Pt),re(e,0,0,0,.984,.038,Oe,52),pe(8,1.119,(n,i,r)=>{let a=C(e,n,i,0,0,0,-r);d(a,0,0,0,.319,.376,.432,zn),d(a,0,0,.223,.246,.051,.04,pa)}),ff(t,-.916,.836,.474,.298)});_i("outpost","\u4E1B\u6797\u524D\u54E8",3,t=>{for(let e of E)Ae(t,e*.946,0,-.857,1.082,1);Za(t,0,0,-.124,2.051,1.303,.736,"#657d52"),Js(t,0,.519,cr),an(t,-.321,.729,-.28,.591,.896,"#82946a",zn),ff(t,-.321,1.619,-.281,.38),Wd(t,.88,.937,.227,.481,qa)});_i("royal","\u6E56\u7554\u738B\u5BAB",4,t=>{be(t,0,-.279,2.221,1.273,2,La,ce,"flat","arch");for(let e of E)an(t,e*.882,0,.33,.349,1.804,La,We),qt(t,e*.882,1.8,.33,.396,ce,1.241),_n(t,e*.882,2.339,.33,.358,$);qt(t,0,1.292,-.24,.727,ce),Fn(t,0,0,.926,1.211,6);for(let e of E)Ae(t,e*.872,0,.975,.905,2)});_i("capital","\u5343\u5C42\u9996\u90FD\u5854",4,t=>{for(let e of E)hl(t,e*.821,-.419,.398,2.376+e*.237,cr),hl(t,e*.773,.597,.343,1.18+e*.296,zn);hl(t,0,0,.491,3.462,cr);for(let e of[1.085,2.252])d(t,0,e,-.427,1.62,.183,.376,ft);Sn(t,0,0,.492,.485,zn),Ga(t,0,3.611,0,.768,Oe)});var Gh={wild:"\u5B9D\u53EF\u68A6",ki:"\u9F99\u73E0",hero:"\u6F2B\u5A01",orbit:"\u661F\u7403\u5927\u6218",realm:"\u4E2D\u571F\u4E16\u754C",shinobi:"\u706B\u5F71\u5FCD\u8005",nba:"NBA\u7403\u9986"},g5=[...c5,...h5,...x5,...M5,...i5,...r5,...o5];var Nm=[],cf=(t,e,n)=>Nm.push({id:t,name:e,w:1,d:1,build:n,lamp:!0,fresh:!0}),Co="#25404e",bl="#d99431",y5="#ffe196",v5="#b6f6ff",Z9="#ffc0d2";function Ac(t,e,n=Co,i=bl){for(let[r,a,s,o]of[[0,.173,.044,"#e1c89e"],[.044,.132,.054,n],[.096,.093,.091,n],[.183,.084,.025,i],[.207,.062,.08,n]])O(t,0,r,0,a,s,o,10);k(t,0,(e+.252)/2,0,.026,.048,e-.252,n,10);for(let r of[.306,e-.04])O(t,0,r,0,.051,.033,i,10)}function Vm(t,e=Y){for(let n of E)wt(t,.151*n,.001,-.075,.111),Qt(t,.167*n,.013,.062,e,.052)}function Bm(t,e,n,i,r,a,s,o=2.21){let l=H(t,e,n,i,r,r,r,a,1);ia(l,a,s,o,r*3.65)}cf("gaslamp","\u8537\u8587\u53CC\u706F",t=>{Ac(t,1.143);for(let e of E){let n=e*.269;G(t,0,.703,0,n,.965,0,.032,Co),d(t,n*.5,.963,0,.286,.044,.059,Co),re(t,e*.088,.923,0,.075,.012,bl,14),k(t,n,1,0,.094,.039,.069,Co,6),ia(k(t,n,1.145,0,.122,.083,.234,y5,6),y5,.69,2.39,.48),pe(6,.125,(i,r)=>G(t,n+.633*i,1.027,r*.633,n+i,1.263,r,.014,Co)),k(t,n,1.316,0,.033,.157,.116,Co,6),xe(t,n,1.399,0,.036,$)}xe(t,0,1.174,0,.048,$),Vm(t,Mt)});cf("swan","\u767D\u9E6D\u5F2F\u81C2\u706F",t=>{let e=C(t,0,0,-.227);Ac(e,1.203,"#57788f",L);let n=[0,1.18];for(let i=1;i<=8;i++){let r=Me*i/8,a=.312*(1-Ut(r)),s=1.18+.312*Tt(r);G(e,0,n[1],n[0],0,s,a,.066,"#57788f"),n=[a,s]}d(e,0,1.489,.459,.191,.062,.401,ne),d(e,0,1.531,.46,.16,.033,.308,ce),ia(d(e,0,1.445,.481,.169,.052,.338,"#d9f7ff"),"#b1e4ff",1.49,2.87,.57);for(let i of E)for(let r=0;r<3;r++)d(e,i*.068,1.56,.373+r*.086,.012,.026,.034,L);d(e,0,.102,0,.229,.184,.215,"#88a3ad"),oe(4,.053,i=>d(e,i,.107,.11,.026,.079,.009,ne))});cf("palacelamp","\u957F\u5B89\u5BAB\u706F",t=>{Ac(t,1.016,"#9e3030",$),d(t,0,.953,0,.714,.053,.061,se);for(let e of E){G(t,e*.041,.781,0,e*.227,.947,0,.037,se);let n=C(t,e*.274,.899,0);O(n,0,-.046,0,.025,.095,$),ia(H(n,0,-.174,0,.123,.154,.119,"#ff683a",1),"#ff813b",.74,2.15,.468);for(let i of E)O(n,0,-.189+i*.139,0,.075,.035,$,8);for(let i of[-1,0,1])d(n,.022*i,-.391,0,.015,.146,.018,Y);xe(n,0,-.314,0,.03,bl)}ia(k(t,0,1.159,0,.159,.149,.321,"#ffd77c",8),"#ffbc66",.826,2.44,.582);for(let e of E)for(let n of E)d(t,e*.112,1.157,.111*n,.025,.336,.024,se);Ie(t,0,1.31,0,.468,.146,.466,Co,.148,.143);for(let e of E)for(let n of E)G(t,e*.146,1.363,n*.152,e*.267,1.398,n*.267,.036,Co);xe(t,0,1.502,0,.056,$),Vm(t)});cf("pearls","\u73CD\u73E0\u7403\u706F",t=>{Ac(t,1.215,ce,L);for(let e of E)G(t,0,.763,0,.235*e,.987,0,.043,ce),O(t,.235*e,.96,0,.071,.054,$),Bm(t,.235*e,1.104,0,.136,"#fff5c3",.461);O(t,0,1.213,0,.087,.057,ce),Bm(t,0,1.418,0,.177,"#fff3c7",.79,2.496),re(t,0,1.418,0,.177,.013,bl,24,Me),Vm(t,"#b799fb")});cf("moonlamp","\u661F\u6708\u8DEF\u706F",t=>{Ac(t,.937,"#394478",$),re(t,0,1.239,0,.324,.026,bl,26);for(let n=0;n<11;n++){let i=-1.844+n*.31,r=.036+.051*Tt(n*wn/10),a=xe(t,Tt(i)*.258,1.254-Ut(i)*.258,0,r,"#ffd25b");a.userData.lampGlass=!0}d(t,.078,1.483,0,.014,.134,.016,bl),Dn(t,.078,1.322,.002,.143,"#fff19d").traverse(n=>{n.isMesh&&(n.userData.lampGlass=!0)}),ia(xe(t,.078,1.316,.021,.066,"#ffe380"),"#ffe380",1.28,2.244,.62),xe(t,0,1.591,0,.034,"#ffa938");for(let n of E)Qt(t,.186*n,.01,.014,"#ffce4e",.092)});cf("lilylamp","\u90C1\u91D1\u9999\u82B1\u706F",t=>{Ac(t,.892,"#307966",$);for(let e of[-1,0,1]){let n=e*.253,i=e===0?1.142:e>0?.914:.736,r=e===0?-.065:.057;G(t,0,.305,0,n,i-.132,r,.033,ce);let a=C(t,n,i,r),s=[Z9,"#fff5a0","#ffafdb"][e+1];Bm(a,0,.01,0,.121,s,.578),pe(5,.087,(o,l,f,u)=>{let h=C(a,o,0,l,f),p=H(h,0,-.021,0,.076,.149,.047,u%2?Mt:s);p.rotation.x=.246,p.userData.lampGlass=!0}),H(t,n*.535,.545,r,.067,.199,.048,yt).rotation.z=e*-.692}pe(7,.136,(e,n,i,r)=>{let a=C(t,e,.137,n,i);H(a,0,0,.027,.081,.203,.065,r%2?yt:"#439445").rotation.x=.825})});cf("seaglass","\u6D77\u84DD\u5F15\u822A\u706F",t=>{O(t,0,.004,0,.231,.058,"#eaca97"),k(t,0,.375,0,.119,.176,.631,L,12);for(let e=0;e<3;e++)k(t,0,.14+e*.216,0,.17-.019*e,.177-.019*e,.093,ce,12);O(t,0,.687,0,.206,.075,ne),ia(k(t,0,.961,0,.133,.141,.403,v5,12),v5,1.361,2.47,.592),pe(6,.161,(e,n)=>O(t,e,.758,n,.014,.404,Co,7));for(let e of[.815,1.062])O(t,0,e,0,.168,.019,bl);k(t,0,1.25,0,.06,.233,.186,ce,12),re(t,0,1.397,0,.081,.019,bl,16),re(t,0,.442,.172,.136,.034,"#ff6245",18);for(let e of E)d(t,0,.439+e*.133,.172,.052,.067,.075,L)});var Om=[],Qs=(t,e,n,i,r)=>Om.push({id:t,name:e,w:n,d:i,build:r,fresh:!0}),xl="#7d4836",ja="#268453",Hm="#98c73d";function $m(t,e){k(t,0,e/2,0,.037,.091,e,xl,8),pe(5,.167,(n,i,r,a)=>G(t,0,.162,0,n,.018,i,.049,xl))}function zm(t,e){for(let n=1;n<28;n++){let i=n*2.4,r=.103+n*.011;H(t,r*Tt(i),.013,r*Ut(i),.039,.014,.024,e[n%e.length]).rotation.y=i}}Qs("gingko","\u91D1\u79CB\u94F6\u674F",1,1,t=>{let e=["#eca420","#ffbe0b","#ffda3e","#ffe775"];$m(t,1.18);for(let n=0;n<18;n++){let i=n*2.4,r=.277-n*.012,a=C(t,0,.494+n*.051,0,i);G(a,0,0,0,0,.272,r,.033,xl),H(a,0,.253,r,.206-n*.004,.229,.178,e[Math.floor(n/5)]).rotation.x=.47,H(a,.034,.384,r+.064,.107,.151,.089,e[Math.min(3,1+Math.floor(n/6))]).rotation.x=.52}zm(t,e)});Qs("redmaple","\u4E39\u67AB\u6811",1,1,t=>{let e=["#b22432","#e23b28","#ff5833","#ff8c31"];G(t,.056,.013,0,-.077,.523,0,.118,xl),G(t,-.077,.523,0,.072,1.035,-.053,.08,xl);for(let n=0;n<9;n++){let i=n*2.4,r=.265-n*.019,a=.662+n*.064,s=Tt(i)*r,o=Ut(i)*r;G(t,-.072+n*.016,a-.252,0,s,a,o,.048,xl);let l=C(t,s,a,o,i);H(l,0,0,0,.224,.115,.211,e[n<6?0:1]),pe(5,.122,(f,u,h,p)=>H(l,f,.061+.022*Tt(p*n),u,.127,.087,.115,e[1+(n+p)%2])),H(l,0,.103,.014,.165,.093,.15,e[n>6?3:2])}zm(t,e)});Qs("jacaranda","\u84DD\u82B1\u6979",1,1,t=>{$m(t,.816),pe(8,.241,(e,n,i,r)=>{let a=.874+.086*Tt(3*i);G(t,0,.393,0,e,a,n,.047,xl);let s=C(t,e,a,n,i);H(s,0,0,0,.171,.169,.193,"#7957bc"),pe(5,.105,(o,l,f,u)=>xe(s,o,.072+.063*Ut(u*3.2),l,.102,["#955dde","#a891ff","#bb91ff"][(r+u)%3]));for(let o of E)xe(s,o*.069,.16,.052,.066,"#dac0ff")}),H(t,0,1.163,0,.287,.239,.271,"#a281eb"),pe(6,.157,(e,n,i,r)=>xe(t,e,1.261+.044*Ut(3*i),n,.118,r%2?"#c0a2ff":"#dcc8ff")),zm(t,["#c4a5ff","#b886fb"])});Qs("cocopair","\u6D77\u98CE\u6930\u6797",2,1,t=>{for(let e of E){let n=C(t,.247*e,.015,-.044*e);n.scale.setScalar(e>0?.814:1);let i=C(n,0,0,0,0,0,-e*.161);for(let a=0;a<11;a++)k(i,0,.055+a*.109,0,.065,.093-a*.002,.119,a%2?"#ad6239":"#cc8643",8);let r=C(i,0,1.206,0,0,0,e*.161);pe(9,0,(a,s,o,l)=>{let f=l%2?.085:.191,u=C(r,0,0,0,o);H(u,0,f*.49,.124,.106,.05,.177,l%2?"#34a05d":Hm).rotation.x=-f*3.4,H(u,0,f-.055,.318,.089,.042,.156,l%2?ja:yt).rotation.x=.58;for(let h of E)H(u,h*.067,f-.048,.276,.041,.037,.122,yt).rotation.y=.417*h}),pe(4,.106,(a,s,o,l)=>xe(r,a,-.063,s,.083,l%2?"#97512a":"#c07730")),wt(n,0,.003,.156,.154,yt),Qt(n,.183,.014,.066,"#ff6062",.086)}Fs(t,-.025,.032,-.192,.156)});Qs("willow","\u5782\u4E1D\u67F3",1,1,t=>{$m(t,1.06),H(t,0,1.087,0,.351,.227,.332,ja),pe(13,.297,(e,n,i,r)=>{G(t,0,.682,0,e,1.126,n,.042,xl);let a=C(t,e,1.131,n,i),s=["#48aa5c","#7ac744","#b2d947"][r%3];H(a,0,0,-.039,.158,.134,.204,s);for(let o of E){let l=.416+.195*Ut(r*4.7+o)+.226;H(a,o*.042,-l*.413,.089,.096,l*.524,.075,s).rotation.x=-.117,k(a,o*.042,-l*.833,.124,.061,.006,l*.441,o===1?Hm:s,6)}}),H(t,0,1.227,0,.279,.159,.271,Hm),wt(t,-.156,.037,0,.133,ja),Qt(t,.043,.018,.168,L,.071)});Qs("sunflowers","\u5411\u65E5\u8475\u82B1\u7530",1,1,t=>{oe(3,.321,(e,n)=>oe(3,.287,(i,r)=>{let a=.822-.188*r+.072*Tt(2*n+3*r);O(t,e,0,i,.017,a,ja,7);for(let o of E)H(t,e+o*.057,a*.474+o*.069,i,.051,.096,.057,o<0?yt:ja).rotation.z=-o*.805;let s=C(t,e,a,i,.43*(n-1)+.172,-.39);pe(10,.098,(o,l,f,u)=>{let h=C(s,o,l,0,0,0,-f);H(h,0,0,0,.035,.058,.025,u%2?"#ffe141":"#ffb21c")}),k(s,0,0,.013,.079,.077,.054,"#884528",12,Me),pe(6,.046,(o,l)=>xe(s,o,l,.043,.012,"#d48037"))}))});Qs("lavender","\u85B0\u8863\u8349\u5784",2,1,t=>{d(t,0,.021,0,1.947,.044,.93,"#99b94e");for(let e of E)d(t,0,.074,.436*e,1.943,.098,.061,"#d49d60"),oe(4,.612,n=>d(t,n,.106,.429*e,.071,.208,.079,ct));oe(7,.266,(e,n)=>oe(3,.251,(i,r)=>{wt(t,e,.067,i,.138,ja),pe(4,.068,(a,s,o,l)=>{let f=.334+.077*Ut(4*n+r+l*5),u=C(t,e+a,f,i+s,o,.168);O(u,0,-.207,0,.012,.207,yt,6),k(u,0,.013,0,.034,.052,.142,["#794cc1","#bf8af6","#975ee6"][(l+n+r)%3],7),H(u,0,.103,0,.038,.065,.039,l%2?"#daacff":"#b997fb")})}))});Qs("hydrangea","\u7EE3\u7403\u82B1\u7BF1",1,1,t=>{pe(9,.3,(n,i,r,a)=>{let s=C(t,n,.136,i,r);H(s,0,0,0,.152,.146,.188,a%2?ja:yt),H(s,0,.085,.078,.088,.176,.068,a%2?"#42af74":ja).rotation.x=.643});let e=["#65a7ff","#ffa0c2","#9473e4","#68ddf7"];for(let n=0;n<8;n++){let i=C(t,n?Tt(n*.8976)*.289:0,n?.344+.041*Ut(3*n):.476,n?Ut(n*.8976)*.289:0);xe(i,0,0,0,.16,e[n%4]);for(let r=0;r<19;r++){let a=.127-r*.01,s=Math.sqrt(.0196-a*a),o=r*2.4;xe(i,s*Tt(o),a,s*Ut(o),.054,r%5?e[n%4]:L)}}});Qs("wisteria","\u7D2B\u85E4\u82B1\u5ECA",2,1,t=>{oe(7,.256,(e,n)=>d(t,e,.02,0,.233,.041,.868,n%2?"#efdab1":"#efc396"));for(let e of E){d(t,0,1.139,e*.328,1.907,.086,.068,se);for(let n of E){let i=C(t,.752*n,0,.331*e);d(i,0,.565,0,.089,1.113,.089,kt),d(i,0,.128,0,.151,.254,.151,ct),G(i,0,.772,0,-.297*n,1.113,0,.061,se);for(let r=0;r<8;r++)H(i,.048*Tt(r*1.42),.289+r*.109,.043*Ut(r*1.42),.073,.111,.067,r%2?ja:yt)}}oe(9,.216,(e,n)=>{d(t,e,1.201,0,.086,.084,.967,kt),oe(3,.295,(i,r)=>{if(H(t,e,1.246+.033*Tt(n*r),i,.145,.104,.188,(n+r)%2?ja:yt),r===1)return;let a=1.249,s=.213+.086*Ut(n*5.16+r),o=C(t,e,a,Math.sign(i)*.376);for(let l=0;l<5;l++){let f=.096-l*.014;H(o,.019*Tt(l*3),-.021-s*l/3,.025,f,f*1.43,f,["#8358cb","#a475f4","#b590ff","#cdabff","#e1baff"][l])}})})});Qs("glowbrook","\u6D41\u8424\u6D45\u6EAA",2,2,t=>{d(t,0,.021,0,1.96,.043,1.96,"#8dbc56");for(let e=-4;e<=4;e++){let n=e*.216,i=Tt(3*n)*.293;d(t,n,.046,i,.217,.017,.775,"#67dbd1"),d(t,n,.058,i,.217,.01,.509,"#2dadba"),d(t,n,.065,i+.11*Ut(e),.122,.012,.035,"#a7f2f1");for(let r of E)Fs(t,n,.084,i+.428*r,.113),wt(t,n,.067,i+.519*r,.106,e%2?ja:yt)}for(let e of E){let n=C(t,.505*e,.045,-.651*e);for(let i=-1;i<=1;i++)wt(n,i*.259,0,0,.172),Qt(n,i*.259,.069,.173*e,e>0?$:Mt,.082),oe(3,.066,(r,a)=>{let s=.474+.094*Tt(i+2*a);O(n,i*.238+r,0,-.099*e,.015,s,ja,6),H(n,i*.238+r,s,-.099*e,.041,.11,.04,a===1?$:kt)})}for(let e=-2;e<=2;e++)k(t,.062*Tt(e*2),.115,e*.271,.145,.123,.124,e%2?"#c3af93":"#fff4cf",7);for(let e=0;e<3;e++){let n=C(t,0,.25+e*.115,0);pe(5,.323+e*.209,(i,r,a,s)=>{let o=.089*Tt(a*3);xe(n,i,o,r,.031,"#fff48d").userData.inlay=!0;for(let l of E)H(n,i+l*.024,o+.019,r,.016,.019,.038,L).rotation.z=l*-.63},e),Be(n,"y",e===1?-.58:.367+e*.189)}});var hf=Math.PI,df=hf*.5,j9=2*hf,Xn="#fff2cd",nn="#fffbeb",Ia="#e4c798",Zh="#b67439",Ka="#ffb32b",Mi="#ffdc53",Ln="#f44754",ba="#ff93a8",K9="#bc3549",ey="#a47ae6",uf="#ff8e36",Xm="#208ed0",Wh="#38d8df",Jh="#acfff3",Qh="#208a8b",qh="#205e5d",qs="#429449",S5="#86bf38",jh="#297955",Pr="#324f60",_l="#bb673c",Po="#e99b50",Gm="#804735",Jr=(t,e,n)=>{for(let i=0;i<t;i++)n((i-(t-1)/2)*e,i)},qi=(t,e,n,i=0)=>{for(let r=0;r<t;r++){let a=i+r*j9/t;n(e*Math.sin(a),e*Math.cos(a),a,r)}},Rt=(t,e,n,i,r,a=24)=>k(t,0,e+i*.5,0,n,n,i,r,a),ri=(t,e,n,i,r,a)=>H(t,e,n,i,r,r*.77,r,a);function Dc(t,e,n,i,r,a,s){let o=Ae(t,e,n,i,r,a);o.scale.x=o.scale.z=s}function ir(t,e,n,i,r,a=0){ri(t,e,a+i*.56,n,i,qs),qi(5,i*.62,(s,o,l,f)=>{let u=i*(f%2?.32:.28);H(t,e+s,a+i*1.12,n+o,u,u*.87,u,f===0?nn:r)},3*e+2*n),ri(t,e,a+i*1.36,n,i*.36,r===nn?Mi:r)}function Kh(t,e,n,i=0,r=0){let a=C(t,e,r,n,i);for(let s of[-1,1]){let o=s*.212;for(let l of[-.071,.071])d(a,o,.065,l,.032,.13,.032,Pr);d(a,o,.12,0,.037,.024,.22,Pr),G(a,o,.105,-.072,o,.316,-.115,.031,Pr),d(a,o,.2,.067,.022,.145,.022,Pr),d(a,o,.25,-.01,.032,.022,.195,Pr)}Jr(3,.067,s=>d(a,0,.15,s,.578,.034,.058,Po)),Jr(2,.071,s=>d(a,0,.26+s,-.088-s*.23,.582,.061,.032,_l,0,-.2))}function T5(t,e,n,i){k(t,e,n+.075,i,.056,.081,.15,Pr,8),k(t,e,n+.356,i,.023,.039,.53,Pr,8);for(let r of[.15,.51,.59])k(t,e,n+r,i,.05,.05,.025,Ka,8);k(t,e,n+.625,i,.095,.05,.065,Pr,8),ia(k(t,e,n+.733,i,.098,.075,.168,"#fff5a3",6),"#ffcf70",1.24,2.36,.46),qi(6,.09,(r,a)=>G(t,e+.78*r,n+.65,i+.78*a,e+r,n+.82,i+a,.011,Pr)),k(t,e,n+.854,i,.039,.135,.096,Pr,6),ri(t,e,n+.915,i,.041,Ka)}function A5(t,e,n,i,r,a){d(t,e,.072,n,i,.12,r,_l),d(t,e,.137,n,i+.035,.041,r+.035,Po),d(t,e,.159,n,i-.025,.016,r-.025,Gm);let s=Math.round(i/(r*.77));Jr(s,i/s,(o,l)=>ir(t,e+o,n,.54*r,l%2?a:nn,.147))}function ty(t){xt(t,0,0,2,2,"#dab88a",.018),xt(t,0,0,1.88,1.88,"#f5dfb4",.024);for(let r of[-1,1])for(let a of[-1,1]){let s=r*.782,o=a*.782;k(t,s,.055,o,.216,.216,.062,Xn,8),k(t,s,.091,o,.176,.176,.03,jh,8),ir(t,s,o,.177,r===a?Ln:ba,.1)}qi(16,.873,(r,a,s)=>d(t,r,.027,a,.127,.009,.048,Ia,s)),Rt(t,.026,.835,.045,Ia,24),Rt(t,.071,.792,.044,nn,24),Rt(t,.115,.741,.1,"#cd9467"),Rt(t,.215,.776,.042,Xn),Rt(t,.257,.75,.016,nn),Rt(t,.273,.673,.012,"#25b9d4"),Rt(t,.285,.608,.01,Wh),Rt(t,.29,.248,.053,Xn,12),k(t,0,.424,0,.114,.197,.168,Ia,12),Rt(t,.492,.17,.04,Ka,12),k(t,0,.587,0,.386,.156,.134,Xn,20),Rt(t,.632,.4,.036,nn,20),Rt(t,.668,.352,.015,Wh,20),k(t,0,.755,0,.071,.108,.171,Xn,12),Rt(t,.814,.105,.032,Ka,12),k(t,0,.894,0,.229,.076,.099,Xn,16),Rt(t,.923,.244,.035,nn,16),Rt(t,.958,.204,.015,Wh,16);let e=(r,a,s,o,l,f,u,h)=>{qi(r,s,(p,m,_,g)=>{let b=C(t,p,a,m,_),x=0,v=0;for(let D=1;D<=5;D++){let A=D/5,B=A*o,R=4*l*A*(1-A)-f*A*A;G(b,0,v,x,0,R,B,h*(D===5?.8:1),D<3?Jh:"#79f4fc"),v=R,x=B}ri(b,0,-f+.004,o,h*1.55,nn),ri(b,.038,-f+.048,o-.014,h*.52,Jh)},u)};e(8,.683,.318,.255,.131,.389,0,.043),e(5,.97,.174,.142,.074,.289,.2,.028),k(t,0,1.046,0,.027,.092,.157,Ka,10);let n=C(t,0,1.25,0,.58);k(n,0,0,0,.108,.108,.057,Ka,5,df),qi(5,0,(r,a,s)=>{let o=C(n,0,0,0,0,0,s);Ie(o,0,.067,0,.139,.141,.065,Mi)}),H(n,0,0,0,.087,.087,.05,Mi);let i=C(t);qi(17,.46,(r,a,s,o)=>{let l=C(i,0,0,0,s);if(o%3===0){let f=.46+.08*Math.cos(s*5);d(l,0,f,.54,.083,.015,.015,nn),d(l,0,f,.54,.015,.097,.015,nn)}else{let f=.02+o%3*.004;H(l,0,.706+.142*Math.sin(s*3),.43+.04*Math.cos(o*2),f,f*1.3,f,Jh)}}),Be(i,"y",.68)}function ny(t){xt(t,0,0,3,.41,"#f2d39b"),xt(t,0,0,.43,2,"#efcd95",.021),Rt(t,.021,.443,.019,"#cf9d71",12),Rt(t,.04,.393,.014,Xn,12),Rt(t,.054,.316,.014,"#e7b97e",12),Rt(t,.068,.18,.014,Xn,12);for(let e of[-1,1])Kh(t,.724*e,-.387),T5(t,1.205*e,0,.355),Dc(t,1.055*e,0,-.589,1.14,e<0?3:0,.83),Ae(t,.419*e,0,.682,.869,2),wt(t,.567*e,0,-.741,.193),ir(t,1.306*e,-.433,.175,e<0?Mi:Ln),ir(t,.684*e,.536,.19,e<0?Ln:ey),A5(t,1.026*e,.764,.718,.207,Ln)}function iy(t){xt(t,0,0,2,2,"#f7dfb1");for(let e of[-1,1])for(let n of[-1,1]){let i=C(t,0,0,0,(e<0?hf:0)+(n<0?df:0));d(i,.493,.034,.493,.705,.05,.705,Ia),d(i,.493,.065,.493,.66,.022,.66,jh),d(i,.493,.14,.763,.662,.175,.117,qs),d(i,.763,.14,.442,.117,.175,.524,qs),Ae(i,.715,.08,.715,.827,2);let r=e<0?K9:Ln;for(let a of[.281,.526])for(let s of[.281,.526])ir(i,a,s,.148,a===s?r:Mi,.064)}Rt(t,.021,.207,.107,Ia,10),Rt(t,.128,.175,.04,Xn,10),k(t,0,.224,0,.172,.118,.124,Zh,10),Rt(t,.282,.192,.04,Xn,10),ri(t,0,.419,0,.201,qs),ri(t,0,.626,0,.121,S5)}function ry(t){xt(t,0,0,2,1,"#f2deb5",.014),xt(t,0,-.18,1.92,.529,"#98c953",.023);for(let e of[-1,1])Dc(t,e*.64,.024,-.124,1.075,0,.73),ir(t,e*.813,.094,.138,e<0?Ln:ba,.022),wt(t,e*.448,.023,-.116,.114);Kh(t,0,.126)}function Yh(t){return e=>{t===2?(Ae(e,-.127,0,-.113,1.396,2),Ae(e,.148,0,.127,1.01,2)):t===1?Ae(e,0,0,-.043,1.355,t):Dc(e,0,0,0,1.226,t,1.02),wt(e,.214,0,-.21,.147),wt(e,-.238,0,.109,.123),t===1?(Fs(e,-.154,0,.2,.133),Fs(e,.124,0,.218,.073)):(Qt(e,-.158,0,.186,t===3?nn:Mi,.079),Qt(e,.183,0,.219,t===3?ba:Ln,.069)),t===3&&qi(15,.363,(n,i,r,a)=>{let s=.72+.28*Math.cos(a*3);H(e,n*s,.009,i*s,.034,.01,.022,a%3?ba:"#ffd4df")})}}function ay(t){Rt(t,0,.455,.046,Ia,12),Rt(t,.046,.418,.036,nn,12),Rt(t,.082,.389,.019,Gm,12),qi(10,.283,(e,n,i,r)=>ir(t,e,n,.108,r%2?Ln:ba,.089)),qi(5,.142,(e,n,i,r)=>ir(t,e,n,.103,Mi,.115)),ir(t,0,0,.137,nn,.138)}function sy(t){d(t,0,.13,0,1,.26,.324,jh),d(t,0,.275,0,1,.167,.359,qs),Jr(6,.147,(e,n)=>{ri(t,e,.349,0,.136,n%2?"#6db745":"#7dc747");for(let i of[-1,1])ri(t,e,.337,i*.12,.098,qs);n%2?ri(t,e,.37,.18,.047,ba):ri(t,e,.34,.187,.034,nn)})}function oy(t){Rt(t,0,.19,.055,Ia,8),T5(t,0,.054,0);for(let e of[-1,1])k(t,e*.152,.586,0,.081,.059,.119,_l,8),G(t,0,.834,0,e*.148,.834,0,.024,Pr),G(t,e*.148,.834,0,e*.148,.625,0,.012,Pr),ir(t,e*.152,0,.125,e<0?Ln:ba,.605)}function ly(t){xt(t,0,0,1,1,"#ecd8ad"),Kh(t,0,.047,0,.022),A5(t,0,-.259,.798,.204,Ln)}function fy(t){xt(t,0,0,.521,1);for(let e of[-1,1]){let n=.334*e;for(let i of[-.157,.157])d(t,n,.405,i,.053,.81,.053,Xn),d(t,n,.087,i,.083,.172,.083,Ia),G(t,n,.791,i,.2*e,.934,i,.049,Xn),G(t,.2*e,.934,i,0,1.004,i,.046,Xn);for(let i=0;i<4;i++){let r=.219+i*.167;d(t,n,r,0,.035,.031,.335,nn),G(t,n,r,-.151,n,r+.152,.151,.018,nn),G(t,n,r,.151,n,r+.152,-.151,.018,nn)}for(let i=0;i<6;i++){let r=.179+i*.126,a=.115+Math.cos(i*1.861)*.113;ri(t,n,r,a,.1,qs),ri(t,n+.03*e,r+.04,a+.072,.054,i%2?Ln:ba)}ir(t,n,.29,.126,Ln),wt(t,n,0,-.189,.13)}Jr(7,.112,(e,n)=>{let i=.962-1.52*e*e;d(t,e,i,0,.038,.041,.432,Xn),ri(t,e,i+.055,-.073,.124,qs),ir(t,e,.121,.109,[ba,nn,Ln][n%3],i+.006)})}function cy(t){Rt(t,0,.355,.057,Ia,8),k(t,0,.175,0,.302,.208,.268,_l,10),Rt(t,.244,.319,.062,Po,10),Rt(t,.238,.295,.024,Xn,10),Rt(t,.306,.275,.016,Gm,10),k(t,0,.556,0,.066,.104,.48,Zh,8);for(let e=0;e<4;e++)k(t,0,.409+e*.096,0,.092,.079,.036,Po,8);qi(10,0,(e,n,i,r)=>{let a=C(t,0,.787,0,i),s=r%2?.338:.264,o=r%2?.092:.252,l=r%3?qs:S5;G(a,0,0,0,0,o,s*.643,.095,l,.047),G(a,0,o,s*.643,0,o-.059,s,.141,l,.056),G(a,0,o-.059,s,0,o-.183,s*1.16,.074,l,.041)}),qi(6,.179,(e,n,i,r)=>ir(t,e,n,.095,r%2?Ln:Mi,.306))}function dy(t){xt(t,0,0,1.93,1.93,"#bd7749",.034),xt(t,0,0,1.83,1.83,"#f6d994",.048);let e=C(t,-.5,0,-.231);for(let a of[-1,1]){for(let s of[-1,1])k(e,.207*a,.542,.207*s,.026,.026,.986,Qh,8);d(e,.757*a*.27,.776,0,.036,.047,.4,uf);for(let s of[-.11,0,.11])d(e,a*.201,.683,s,.035,.162,.061,Mi);G(e,a*.162,.063,-.531,a*.162,.567,-.21,.044,Ln)}Jr(5,.093,(a,s)=>d(e,0,.307+a,-.371+a*.653,.303,.027,.053,Mi)),d(e,0,.556,0,.477,.068,.459,Ln),Ie(e,0,1.021,0,.606,.296,.606,Ln,.061,.061),d(e,0,1.01,0,.62,.059,.62,Mi),k(e,0,1.391,0,.014,.014,.178,nn,7),d(e,.088,1.438,0,.161,.093,.022,Xm);for(let[a,s,o,l]of[[.584,.226,.545,.419],[.545,.419,.137,.812],[.137,.812,.104,1.021]]){G(e,0,a,s,0,o,l,.264,Mi,.049);for(let f of[-.148,.148])G(e,f,a+.027,s,f,o+.027,l,.038,uf,.114)}let n=C(t,.438,0,-.41);for(let a of[-1,1]){for(let o of[-1,1])G(n,a*.388,.047,o*.291,a*.388,.817,0,.049,Xm);d(n,a*.388,.325,0,.041,.042,.41,Mi);let s=.18*a;d(n,s,.229,.093*a,.241,.041,.127,Ln);for(let o of[-1,1])G(n,s+o*.087,.232,.097*a,s+o*.087,.819,0,.016,Pr)}d(n,0,.822,0,.938,.061,.054,uf);let i=C(t,.436,.041,.476);Rt(i,0,.067,.083,Pr),Rt(i,.08,.355,.063,Qh),Rt(i,.143,.326,.025,Wh),Rt(i,.168,.041,.216,Ln,10);let r=C(i);qi(4,.241,(a,s,o,l)=>{let f=C(r,a,0,s,o);d(f,0,.197,0,.161,.057,.087,l%2?Mi:Ln),d(f,0,.252,.047,.161,.08,.029,l%2?Mi:Ln),G(f,0,.366,-.24,0,.31,-.061,.025,nn),d(f,0,.308,-.061,.134,.021,.019,nn)}),ri(r,0,.401,0,.071,Mi),Be(r,"y",.28)}function uy(t){xt(t,0,.707,.53,.584,"#f3dcaa");for(let n of[-1,1])Ae(t,.695*n,0,-.697,1.144,2),ir(t,.684*n,.52,.172,ba),ir(t,.448*n,.731,.133,Ln),wt(t,.769*n,0,-.192,.184);let e=C(t,0,0,0,hf/8);Rt(e,0,.68,.071,Ia,8),Rt(e,.07,.62,.062,Xn,8),Rt(e,.13,.567,.059,Po,8),qi(8,.513,(n,i,r,a)=>{let s=C(e,n,0,i,r);d(s,0,.608,0,.064,.884,.064,nn),d(s,0,.306,0,.098,.24,.098,Xn),d(s,0,.925,0,.094,.072,.094,Xn),d(s,0,.959,0,.135,.042,.135,nn);let o=C(s,0,0,0,hf/8);a!==7&&(d(o,.197,.43,0,.398,.045,.053,nn),Jr(4,.075,l=>d(o,.197+l,.302,0,.024,.211,.024,Xn))),G(o,0,.801,0,.148,.962,0,.033,Xn),G(o,.393,.801,0,.245,.962,0,.033,Xn),ri(o,.196,.918,0,.047,Mi)}),Rt(e,.98,.705,.063,nn,8),Rt(e,1.043,.708,.044,qh,8),k(e,0,1.266,0,.102,.697,.373,Qh,8),qi(8,.692,(n,i)=>G(e,n,1.081,i,n*.141,1.444,i*.141,.031,"#54b3a5")),Rt(e,1.426,.129,.042,Zh,8),k(e,0,1.526,0,.022,.084,.132,Ka,8),ri(e,0,1.616,0,.072,Mi)}function hy(t){xt(t,0,0,2,2,"#e5cc9e"),xt(t,0,0,1.85,1.85,"#fff0c9",.028),qi(4,.96,(a,s)=>{wt(t,a,.031,s,.216),ir(t,a,s+.139,.13,Ln,.031)},hf/4),Rt(t,.028,.734,.067,"#b7a181",8),Rt(t,.095,.648,.071,Ia,8),Rt(t,.166,.561,.064,Xn,8),Ie(t,0,.23,0,.663,.466,.663,"#da9361",.517,.517),d(t,0,.248,0,.691,.055,.691,nn),d(t,0,.691,0,.655,.074,.655,nn),d(t,0,.753,0,.597,.064,.597,Ia),qi(4,.312,(a,s,o)=>{let l=C(t,a,.474,s,o);d(l,0,0,0,.313,.207,.027,Ka),d(l,0,0,.014,.26,.168,.009,qh),Jr(3,.034,(f,u)=>d(l,0,f,.022,u===0?.103:.172,.012,.008,Xn))});let e=C(t,0,0,0,-.53);for(let a of[-1,1]){let s=H(e,-.124*a,.969,0,.136,.309,.223,Qh);s.rotation.z=-a*.489,ri(e,.202*a,1.169,0,.128,"#49c7b1"),ri(e,.252*a,1.242,.08,.069,Jh)}let n=C(e,0,1.547,0,0,0,.406);H(n,.086,0,0,.397,.194,.185,Ka,1),H(n,.412,-.048,0,.193,.061,.079,Mi);let i=H(n,-.266,-.093,0,.261,.109,.131,Ka);i.rotation.z=.588;let r=H(n,-.064,.146,0,.073,.164,.047,Ka);r.rotation.z=.492;for(let a of[-1,1]){H(n,.053,-.094,a*.177,.087,.052,.189,Ka).rotation.set(.394*a,-.728*a,.063);let o=H(n,-.432,-.199,a*.104,.075,.055,.165,Mi);o.rotation.y=-a*.403,ri(n,.257,.031,a*.16,.029,qh)}}function wc(t,e,n,i,r,a){k(t,e,i,n,r,r,.013,qs,9),qi(5,r*.347,(s,o,l)=>H(t,e+s,i+.035,n+o,.034,.024,.044,a).rotation.y=l),ri(t,e,i+.06,n,.032,Mi)}function py(t){Rt(t,0,.842,.052,jh),Rt(t,.052,.788,.022,"#179b9d"),Rt(t,.074,.653,.016,"#33c6c5"),qi(19,.8,(n,i,r,a)=>{Fs(t,n,.059,i,.143+.044*Math.sin(a*1.5)),a%3===1&&wt(t,n,.063,i,.133)}),Ae(t,.615,0,-.597,1.176,2),Dc(t,-.61,0,-.554,1.021,3,.79),ir(t,-.556,.685,.169,Ln),ir(t,.51,.633,.149,nn),wc(t,.315,.267,.092,.131,ba),wc(t,.483,.042,.092,.1,nn),wc(t,-.469,.259,.092,.133,"#ff5d94");let e=C(t,0,.091,-.152);for(let n=0;n<2;n++){let i=C(e,-.214+n*.342,0,-.062+n*.143,n===1?1.455:.857);H(i,0,.046,0,.084,.067,.139,n?nn:"#a87652"),ri(i,0,.142,.095,.078,n?nn:qh),d(i,0,.126,.177,.069,.031,.061,uf);for(let r of[-1,1])H(i,.065*r,.161,.127,.012,.014,.013,Pr),H(i,.062*r,.06,-.024,.042,.051,.095,n?Xn:"#74574a")}Be(e,"y",.265)}function my(t){xt(t,0,0,1.94,1.94,"#a76934",.04),Jr(8,.204,(e,n)=>{d(t,e,.073,0,.17,.091,1.748,"#d18832"),Jr(9,.187,(i,r)=>{if(n>4&&r>5)return;let a=n*9+r,s=.313+.06*Math.sin(35*a),o=[Mi,"#ffd052","#ffed74","#ffc436"][a%4];d(t,e,s*.5,i,.179,s,.142,"#eca632",Math.cos(a*4)*.092),d(t,e,s+.034,i,.164,.124,.131,o,0,.137,.128),a%3===1&&d(t,e+.04,s+.106,i,.069,.122,.054,o,0,.106,.082)})});for(let e of[-1,1]){let n=C(t,0,0,.911*e);Jr(6,.361,i=>d(n,i,.14,0,.067,.29,.067,_l));for(let i of[.091,.219])d(n,0,i,.018,1.914,.045,.039,Po)}for(let[e,n,i]of[[.362,.519,.192],[.693,.529,.192],[.526,.513,.471]]){k(t,e,i,n,.161,.161,.418,"#f2b752",12,df);for(let r of[-1,1])k(t,e,i,n+.127*r,.167,.167,.028,Zh,12,df);k(t,e,i,n,.111,.111,.421,"#dc8e3a",12,df),k(t,e,i,n,.072,.072,.424,"#ffd369",12,df)}}function xy(t){Dc(t,-.923,0,-.421,1.324,0,1.17),Dc(t,1.008,0,-.527,1.021,3,.96);for(let n of[-1,1])wt(t,1.241*n,0,-.186,.174),ir(t,1.039*n,.243,.162,Mi),Qt(t,.75*n,0,.549,Ln);let e=C(t,0,0,.016,.203);xt(e,0,0,1.361,1.216,nn),Jr(8,.169,(n,i)=>Jr(7,.172,(r,a)=>{(i%2||a%2)&&d(e,n,.021,r,.169,.007,.172,i%2&&a%2?Ln:"#ffb8a7")}));for(let n of[-1,1]){for(let i of[-.193,.193])G(e,.339*n,.021,i*1.6,.339*n,.322,-i,.041,_l);d(e,.339*n,.144,0,.041,.049,.76,_l),d(e,0,.196,.341*n,.986,.056,.141,Po)}Jr(4,.1,n=>d(e,0,.346,n,1.045,.047,.093,Po));for(let n of[-1,1])k(e,.283*n,.388,0,.098,.089,.025,nn,12),ri(e,.296*n,.434,0,.054,n<0?Ln:Mi),k(e,.13*n,.426,.096*n,.032,.027,.103,Xm,9);k(e,0,.634,0,.018,.021,1.227,nn,8),k(e,0,1.149,0,.057,.612,.215,Ln,12),qi(12,.601,(n,i,r,a)=>{G(e,0,1.259,0,n,1.041,i,.028,nn);let s=C(e,0,1.034,0,r+hf/12);d(s,0,-.026,.586,.316,.088,.032,a%2?nn:Ln)}),ri(e,0,1.299,0,.063,Mi)}function by(t){xt(t,0,0,1.88,1.88,Ia,.085),xt(t,0,0,1.717,1.717,"#218f9f",.092),xt(t,0,0,1.588,1.588,"#44c2c5",.095);for(let n of[-1,1])d(t,.898*n,.117,0,.115,.086,1.916,Xn),d(t,0,.117,.898*n,1.684,.086,.117,Xn);Jr(8,.121,n=>d(t,n-.371,.2,-.47,.11,.051,.743,Po));for(let n of[-1,1])for(let i of[-.776,.078])k(t,i,.189,-.471+n*.315,.046,.051,.361,_l,9),k(t,i,.354,-.471+n*.315,.052,.052,.044,Xn,9);Kh(t,-.368,-.487,0,.226);for(let n of[-1,0,1])wt(t,.544+.175*n,.103,-.576,.179),Qt(t,.539+.175*n,.103,-.432,ba);wc(t,-.54,.48,.103,.123,ba),wc(t,-.324,.601,.103,.1,nn),wc(t,.636,.17,.103,.111,ba);let e=C(t,.127,.117,.254);qi(3,.29,(n,i,r,a)=>{let s=C(e,n,0,i,r+df);H(s,0,0,0,.056,.028,.128,a?nn:uf),ri(s,0,.009,.048,.044,Ln),ri(s,0,.003,-.034,.041,a===1?Pr:uf);for(let o of[-1,1])H(s,.022*o,0,-.129,.021,.018,.056,uf).rotation.y=-o*.536}),Be(e,"y",.57)}var w5=[["oak","\u7FE0\u53F6\u6A61\u6811",1,1,Yh(0)],["pine","\u9752\u677E",1,1,Yh(1)],["cypress","\u610F\u5F0F\u4E1D\u67CF",1,1,Yh(2)],["cherry","\u6A31\u82B1\u6811",1,1,Yh(3)],["flowers","\u7F24\u7EB7\u82B1\u575B",1,1,ay],["hedge","\u73AB\u7470\u7EFF\u7BF1",1,1,sy],["lamp","\u82B1\u7BEE\u8DEF\u706F",1,1,oy],["bench","\u8857\u89D2\u957F\u6905",1,1,ly],["arch","\u8537\u8587\u82B1\u95E8",1,1,fy],["planter","\u68D5\u6988\u76C6\u666F",1,1,cy],["row","\u6797\u836B\u5C0F\u9053",2,1,ry],["fountain","\u661F\u613F\u55B7\u6CC9",2,2,ty],["park","\u8857\u5FC3\u516C\u56ED",3,2,ny],["garden","\u51E0\u4F55\u82B1\u56ED",2,2,iy],["playground","\u7AE5\u8DA3\u4E50\u56ED",2,2,dy],["gazebo","\u7FE1\u7FE0\u51C9\u4EAD",2,2,uy],["statue","\u91D1\u6D77\u8C5A\u96D5\u50CF",2,2,hy],["pond","\u7761\u83B2\u6C60",2,2,py],["wheat","\u91D1\u8272\u9EA6\u7530",2,2,my],["picnic","\u91CE\u9910\u8349\u576A",3,2,xy],["piergarden","\u9526\u9CA4\u6C34\u69AD",2,2,by]].map(([t,e,n,i,r])=>({id:t,name:e,w:n,d:i,build:r,lamp:t==="lamp"})).concat(Om,Nm);var r1=[[0,1],[1,0],[0,-1],[-1,0]],Ec={road:"\u9053\u8DEF",home:"\u4F4F\u5B85",shop:"\u5546\u4E1A",civic:"\u516C\u5171",green:"\u7EFF\u5316",landmark:"\u5730\u6807",crossover:"\u8054\u52A8",bulldoze:"\u62C6\u9664"},Cc={road:Gx,home:[...qx,...dm],shop:[...gm,...um],civic:[...t5,...hm],green:w5,landmark:[...n5,...bm],crossover:g5},Gn={};for(let[t,e]of Object.entries(Cc))for(let n of e)n.cat=t,Gn[n.id]=n;var Qr=(t,e)=>`${t},${e}`,Ro=(t,e=0)=>e%2?[t.d,t.w]:[t.w,t.d],a1=(t,e)=>{let[n,i]=Ro(Gn[t.id],t.r);for(let r=0;r<n;r++)for(let a=0;a<i;a++)e(t.x+r,t.z+a)};function D5(t,e){return Number.isSafeInteger(t)&&Number.isSafeInteger(e)&&Math.abs(t)<=24&&e>=-25&&e<=13}function gl(t,e,n=null){if(!t||!Object.hasOwn(Gn,t.id)||!D5(t.x,t.z))return"\u8D85\u51FA\u5C0F\u9547\u8FB9\u754C";let i=Gn[t.id].cat==="road",r="";return a1(t,(a,s)=>{if(!D5(a,s)){r="\u8D85\u51FA\u5C0F\u9547\u8FB9\u754C";return}if(!i&&ic(a,s)){r="\u8BF7\u5728\u9646\u5730\u4E0A\u5EFA\u9020";return}let o=e.get(Qr(a,s));o&&o!==n&&(!i||Gn[o.id].cat!=="road")&&(r="\u8FD9\u91CC\u5DF2\u6709\u5EFA\u7B51")}),r}function C5(t){let e=new Map;for(let n of t)a1(n,(i,r)=>e.set(Qr(i,r),n));return e}function Wm(){return{list:[],name:"\u6674\u6E7E\u5C0F\u9547",hour:9,minute:0,light:"auto",sound:!0}}var Ml=new Map,e1=[],Jm=Ml;function t1(t){t?.removeFromParent()}function Qm(t,e,n){let i=new Set(t);for(let[r,a]of Ml)(!i.has(r)||n===r)&&(t1(a),Ml.delete(r));for(let r of e1)t1(r.root);e1.length=0;for(let r of t){if(n===r)continue;let a=Gn[r.id],s=0;if(a.cat==="road")for(let l=0;l<4;l++){let f=e.get(Qr(r.x+r1[l][0],r.z+r1[l][1]));f&&f!==n&&Gn[f.id].cat==="road"&&(s|=1<<l)}a.cat==="road"&&ic(r.x,r.z)&&(s|=16);let o=Ml.get(r);if(!o||o.userData.mask!==s){t1(o),o=hh(a,s);let[l,f]=Ro(a,r.r);o.position.set(r.x+(l-1)*.5,0,r.z+(f-1)*.5),o.rotation.y=r.r*Vs,o.userData={mask:s,p:r},Ml.set(r,o),sa.add(o),o.userData.dyn=o.children.splice(0);for(let u of o.userData.dyn)u.parent=null}for(let l of o.userData.dyn){let f=new vi;f.position.copy(o.position),f.rotation.copy(o.rotation),f.add(l);let u=[];f.traverse(h=>{h.userData.spin&&u.push(h)}),e1.push({root:f,parts:u}),oa.add(f)}}gx(Ml),vy(t,e,n),_y(t,e,n),mh(!0)}var n1=[],pf=2;function qm(t){!Number.isInteger(t)||t<0||t>3||(pf=t,Ns.sync(n1,pf),mh())}function _y(t,e,n){n1=[];for(let i of t){if(i===n||Gn[i.id].cat!=="road")continue;let r=Gn[i.id].drive?.81:1.18;for(let[s,o]of r1){let l=e.get(Qr(i.x+s,i.z+o));if(!l||l===n)continue;let f=Gn[l.id].cat;(f==="shop"||f==="landmark"||f==="crossover")&&(r+=.46),(f==="civic"||f==="green")&&(r+=.13)}let a={street:.053,lane:.04,deck:.04,avenue:.05,brickwalk:.043,mosaic:.042,starlane:.04}[i.id];n1.push({x:i.x,z:i.z,id:i.id,drive:Gn[i.id].drive,bridge:ic(i.x,i.z),height:a,weight:r})}Ns.sync(n1,pf)}function My(t,e){let n=new vi,i="#253756",r="#fff2ce",a=e%4===1;d(n,0,.104,0,.217,.108,.407,t),d(n,0,.105,.206,.093,.037,.012,i),d(n,0,.103,.213,.052,.016,.007,"#f2e6bc"),d(n,0,.092,-.21,.058,.026,.008,"#f5dd9a"),d(n,0,.055,.21,.219,.018,.016,"#43526a"),d(n,0,.055,-.21,.219,.018,.016,"#43526a"),d(n,0,.065,0,.208,.044,.414,r),d(n,0,.178,a?.105:-.026,.188,.087,a?.106:.227,i),d(n,0,.231,a?.105:-.026,.194,.036,a?.125:.234,t);for(let l of[-1,1]){a||d(n,l*.092,.172,-.03,.012,.097,.016,t),d(n,l*.092,.183,a?.154:.082,.017,.092,.017,t),d(n,l*.092,.183,a?.058:-.134,.017,.092,.017,t),d(n,l*.111,.165,a?.13:.075,.032,.022,.025,t),d(n,l*.071,.122,.204,.065,.045,.014,"#644937"),d(n,l*.071,.122,.211,.052,.031,.014,"#fff193"),d(n,l*.07,.105,-.207,.044,.032,.015,"#f54a39");for(let f of[-1,1])k(n,l*.099,.064,.128*f,.05,.05,.054,i,10,0,Vs),k(n,l*.129,.064,.128*f,.022,.022,.01,r,8,0,Vs)}a&&(d(n,0,.202,-.078,.228,.177,.26,r),d(n,0,.205,-.078,.233,.053,.264,t),d(n,0,.206,-.211,.008,.156,.005,"#b19c82"));let s=Kl(n),o=new An(gy,yy);return o.position.y=.016,s.add(o),s}var gy=new zi(.384,.61).rotateX(-Math.PI/2),yy=new oi({transparent:!0,depthWrite:!1,vertexShader:`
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
 }`}),Ym=[],i1=[];function vy(t,e,n){for(let o of i1)t1(o.m);i1=[];let i=t.filter(o=>o!==n&&Gn[o.id].drive);function r(o){return r1.map(([l,f])=>e.get(Qr(o.x+l,o.z+f))).filter(l=>l&&l!==n&&Gn[l.id].drive)}let a=i.filter(o=>r(o).length>1),s=Math.min(19,Math.ceil(a.length/7));for(let o=0;o<s;o++){let l=a[Math.floor((o+.62)*a.length/s)];Ym[o]||(Ym[o]=My(["#ff604c","#ffb900","#5ecbeb","#e64e3d","#fff2b7","#43b59e","#fb9e24","#c65269","#3e94ef"][o%9],o));let f=Ym[o];Zl.add(f);let u=r(l)[o%2];i1.push({m:f,p:l,next:u,f:o*.28%1,speed:.55+o%5*.08,connections:r})}}function E5(t){return Ml.get(t.p)?.userData.mask&16||Ml.get(t.next)?.userData.mask&16?.128:.156}function P5(t,e){Ns.update(e);for(let{parts:n}of e1)for(let i of n)Qx(i,t);for(let n of i1){let i=n.next.x-n.p.x,r=n.next.z-n.p.z,a=E5(n),s=Ns.count&&Ns.crossing(n.p.x+n.f*i-a*r,n.p.z+n.f*r+a*i,i,r);if(n.f+=s?0:e*n.speed,n.f>1){n.f-=1;let u=n.connections(n.next).filter(p=>p!==n.p),h=n.p;n.p=n.next,n.next=u[Math.floor(us()*u.length)]||h}let o=n.next.x-n.p.x,l=n.next.z-n.p.z,f=E5(n);n.m.position.set(n.p.x+n.f*o-f*l,.028,n.p.z+n.f*l+f*o),n.m.rotation.y=Math.atan2(o,l)}}/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Zm=[["path",{d:"M12 5v16"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var jm=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Km=[["path",{d:"M20 6 9 17l-5-5"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var e2=[["path",{d:"m15 18-6-6 6-6"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var t2=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Jd=[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Qd=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var n2=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6h4"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var i2=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var r2=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var a2=[["path",{d:"m15 15 6 6"}],["path",{d:"m15 9 6-6"}],["path",{d:"M21 16v5h-5"}],["path",{d:"M21 8V3h-5"}],["path",{d:"M3 16v5h5"}],["path",{d:"m3 21 6-6"}],["path",{d:"M3 8V3h5"}],["path",{d:"M9 9 3 3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var s2=[["path",{d:"M12 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 12 18z"}],["path",{d:"M2 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 2 18z"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var s1=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var o2=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var l2=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var f2=[["path",{d:"M5 12h14"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var c2=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var d2=[["path",{d:"M12 2v20"}],["path",{d:"m15 19-3 3-3-3"}],["path",{d:"m19 9 3 3-3 3"}],["path",{d:"M2 12h20"}],["path",{d:"m5 9-3 3 3 3"}],["path",{d:"m9 5 3-3 3 3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var u2=[["path",{d:"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var h2=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var p2=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var m2=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var x2=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var b2=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5 5.5 5.5 0 0 0 9.5 20H13"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var _2=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var M2=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var qd=[["path",{d:"M21 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6"}],["path",{d:"m21 3-9 9"}],["path",{d:"M15 3h6v6"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var g2=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var y2=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var v2=[["path",{d:"M12 3v6"}],["path",{d:"M16 17a4 4 0 0 0-8 0"}],["path",{d:"m19.07 9.93-1.41 1.41"}],["path",{d:"M2 17h2"}],["path",{d:"M20 17h2"}],["path",{d:"M22 21H2"}],["path",{d:"m4.93 9.93 1.41 1.41"}],["path",{d:"m9 6 3-3 3 3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var o1=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var S2=[["path",{d:"m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7z"}],["path",{d:"M12 22v-3"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var T2=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var A2=[["path",{d:"M12 3v12"}],["path",{d:"m17 8-5-5-5 5"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var w2=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var D2=[["path",{d:"M16 9a5 5 0 0 1 .95 2.293"}],["path",{d:"M19.364 5.636a9 9 0 0 1 1.889 9.96"}],["path",{d:"m2 2 20 20"}],["path",{d:"m7 7-.587.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298V11"}],["path",{d:"M9.828 4.172A.686.686 0 0 1 11 4.657v.686"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var E2=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v1.91.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Sy=0,L5={cream:["fffdea","ffedaf","edb16c"],ivory:["ffffff","fff9dc","f4cd9d"],side:["be7c49","eaa158","ffc271"],wood:["ffa646","b15b2e","824632"],brick:["ff9e67","f95036","ca382b"],tile:["ffb45b","ff5937","dc312b"],mint:["c2fff2","65d3b8","18a397"],glass:["27739c","55c7e3","9ff6ee"],ruby:["ffadc4","ff5071","cb2850"],blush:["ff9c85","ff6373","db3948"],brass:["fff997","ffc02c","f48113"],gold:["ffe95e","ffb81c","f77f16"],rubber:["686b7e","49495c","29283c"],steel:["e7f0ea","9fb0be","67748c"],shade:["74617b","524462","3b3054"],tar:["b7c3ce","8e97a7","687286"],sea:["8df1ff","409ee9","2356ab"],lake:["8df2e9","21bacb","2678b5"],violet:["b4affe","8071eb","5341aa"],twilight:["9dbeff","5169e3","443299"],lawn:["d5f871","9bdb40","72b936"],leaf:["@effb62","8ad734","3fa32f","218353"],deep:["@a9ed49","42c859","1d9355","197264"],sun:["@fff98a","ffd12b","fa8713"],pearl:["@fffde6","ffcbbc","ed6177"],dome:["@a4faff","3eb8f2","296dcc","3a4d9b"],cone:["@ece6ff","aeb2ff","7670e6","5138af"]},R5=t=>t?Object.hasOwn(L5,t)?"url(#@"+t+")":"#"+t:"none",P2=(t,e,n=1.6)=>' fill="'+R5(t)+'"'+(e?' stroke="'+R5(e)+'" stroke-width="'+n+'"':""),$e=(t,...e)=>'<path d="'+t+'"'+P2(...e)+"/>",dr=(t,e,n,i,...r)=>'<ellipse cx="'+t+'" cy="'+e+'" rx="'+n+'" ry="'+i+'"'+P2(...r)+"/>",gi=(t,e,n,i,r,...a)=>'<rect x="'+t+'" y="'+e+'" width="'+n+'" height="'+i+'" rx="'+r+'"'+P2(...a)+"/>",Rr=(t,e)=>'<g transform="'+t+'">'+e+"</g>",Ft=(t,e="fffbe5",n=1.6)=>$e(t,null,e,n),C2=(t,e)=>Array.from({length:t},(n,i)=>e(i)).join(""),es="8a502e",Zd="437833",jd="fffef1",Pc='<ellipse cx="40" cy="66" rx="33" ry="8" fill="#71370f" opacity=".18"/>',R2=Pc+$e("M5 57L31 49 75 55V61Q75 64 71 66L50 74Q46 76 40 75L8 67Q4 66 4 63Z","629331",Zd)+$e("M4 59Q4 57 10 55L32 48 71 53Q79 55 72 60L50 70Q46 72 40 71L8 64Q3 63 4 59Z","lawn",Zd,1.2)+Ft("M7 60Q8 62 15 63L36 68","e6ff90"),xr=(t,e,n=1)=>Rr("translate("+t+" "+e+") scale("+n+")",$e("M-8 3Q-12-2-7-5Q-5-11 1-8Q5-8 6-4Q12-1 8 4Q6 7-2 6Q-7 6-8 3Z","leaf",Zd,1.3)+Ft("M-5-4Q-4-7-1-6","eaff87",2)+dr(3,-3,1.2,1,"ecff83")),Zs=(t,e,n=1)=>Rr("translate("+t+" "+e+") scale("+n+")",$e("M-4 0Q-6-3-2-3Q0-7 2-3Q6-3 4 0Q5 4 1 3Q-2 6-3 2Q-6 2-4 0Z","ruby","c64152",.9)+dr(0,0,1.8,1.8,"fff37e"));function Ty(){return Pc+$e("M4 58Q9 40 29 38L17 28Q12 9 40 9L70 24Q80 30 73 44Z","lawn",Zd)+xr(64,27,1.18)+xr(55,28,.79)+xr(15,48,1.25)+xr(24,46,.84)+$e("M4 57L23 50Q39 46 33 43C20 38-8 26 41 7L67 13V18C56 22 46 25 47 28C77 37 98 57 44 77L4 63Z","556077","484459",1.9)+$e("M4 57C10 53 48 47 33 41C16 34-7 23 41 7L67 13C33 25 48 25 60 31C82 42 83 56 44 72Z","tar","464661",1.7)+Ft("M9 56C43 48 48 44 31 38C5 27 13 20 45 9M60 14C29 25 49 28 60 34C81 46 70 56 39 69","fff9e8",2)+'<path d="M22 63L34 60M40 58L49 54M54 50Q58 46 54 42M48 39L39 35M33 33Q28 31 26 28M27 23Q30 20 33 19M40 16L48 13" fill="none" stroke="#ffdc53" stroke-width="3.4" stroke-linecap="butt"/>'+Ft("M7 59L43 72","c8d2d8",1.4)+Zs(16,45,.67)+Zs(70,27,.54)}function Ay(){return R2+$e("M49 22L70 28 70 56 48 66 12 58 12 33 28 17Z","side",es)+$e("M11 35L28 15 49 36V65L11 58Z","cream",es)+$e("M50 36L69 31V39L50 47Z","c27a41")+$e("M12 38L28 18 48 41V46L28 25 12 43Z","efb565")+$e("M29 10L49 6Q52 5 54 8L75 30 50 41Z","tile","952a29",2)+Ft("M35 16L55 11M41 23L61 18M47 31L68 25","dc4233",1.7)+Ft("M37 14L50 11M45 22L55 19M51 29L61 26","ffad66",1.6)+$e("M52 22V8L59 7 64 9V23L60 26Z","brick","a13b28")+$e("M60 10L64 9V23L60 25Z","b73424")+gi(50,6,16,6,2,"cream",es,1.4)+$e("M5 35L24 11Q28 6 33 12L55 37 75 29V34L54 44 28 18 8 41Z","b63328","923128",1.8)+$e("M4 35L24 10Q28 6 33 11L55 36Q57 39 51 41L28 16 8 40Q3 40 4 35Z","brick","a72e29",1.7)+Ft("M7 34L26 12Q28 10 30 12L41 24","ffd084",2.2)+Ft("M56 37L72 31","ff9064",2)+dr(28,32,5,5.7,"wood",es,1.1)+dr(28,32,3.5,4,"glass")+Ft("M25 32L31 32M28 29V35","fff7db",1.1)+Rr("matrix(1 .18 0 1 0 0)",gi(15,38,14,12,1.6,"glass","b36331",1.7)+Ft("M22 39V48M16 44H28","fffcec",1.4)+gi(14,49,16,2.8,.8,"wood",es,1)+$e("M32 56V41C32 31 46 31 46 41V56Z","wood",es)+$e("M35 44V41C35 35 43 35 43 41V44Z","glass","ffda77",1.1)+dr(43,49,1.4,1.4,"sun")+gi(30,55,17,3,1,"ivory","a47353",1.2))+Rr("matrix(1 -.45 0 1 0 0)",gi(54,69,11,13,1,"glass",es)+Ft("M59.5 70V81M55 75H64",jd,1.4))+xr(12,59,.98)+xr(22,62,.72)+xr(65,59,1.05)+xr(57,63,.72)+Zs(10,57,.83)+Zs(21,61,.67)+Zs(66,57,.68)}function wy(){let t="166a6a";return R2+$e("M11 23L29 16 70 21V58L52 66 11 59Z","mint",t,2)+$e("M51 30L70 25V58L51 66Z","1b9d93",t)+$e("M12 29L51 32V65L12 59Z","mint",t)+$e("M12 35L51 39L68 33V41L51 49 12 43Z","267f80")+Rr("matrix(1 .15 0 1 0 0)",gi(15,38,18,15,1.5,"glass","fff2bf",2.1)+Ft("M17 50L25 39M24 51L31 41","adf9ff",1.7)+Ft("M24 39V52","fff6cb",1.7)+gi(14,53,21,3,1,"brass",es,1)+gi(37,36,11,20,1.5,"glass","fff2bf",2.1)+Ft("M39 49L46 39","adf9ff",1.8)+dr(45,48,1,1,"fff485"))+Rr("matrix(1 -.41 0 1 0 0)",gi(55,68,11,11,1,"glass","ffe4a5",1.7)+Ft("M60 69V78","fff6cb",1.2))+$e("M8 17L27 10 71 15 71 23 50 31 9 27Z","mint",t,2)+$e("M10 17L28 10 71 15 52 22Z","a4fae0",t,1.5)+$e("M50 22L71 15V24L50 35Z","339799",t)+Rr("rotate(6 32 18)",gi(18,6,31,22,7,"wood","934326",1.8)+gi(20,8,27,18,5,"cream","ffd474",1.2)+$e("M23 18C23 10 43 8 43 17Q44 21 40 21H26Q23 21 23 18Z","gold","b45523",1.2)+Ft("M28 14L30 17M33 13L35 16M38 13L40 16","fff9d1",1.7))+$e("M50 26L71 20 76 31V36L55 45 43 41Z","ruby","9c3740",1.8)+$e("M57 25L63 23 69 34V38L63 41V36Z","ffdfb2")+Ft("M56 40L75 32","bf3043",1.3)+Rr("matrix(1 .125 0 1 0 0)",$e("M4 33L10 20H51L58 33V37Q54 43 49 38Q45 43 40 38Q36 43 31 38Q27 43 22 38Q17 43 13 38Q9 43 4 37Z","blush","9a3b43",1.7)+C2(3,e=>$e("M"+(13+9*e*2)+" 33L"+(16.83+e*13.67)+" 20.8h6.84L"+(22+e*18)+" 33V37Q"+(17.5+18*e)+" 42 "+(13+18*e)+" 37Z","ivory"))+Ft("M6 33H56","ffdab6",1.5)+Ft("M11 22H50","ffe4c0",1.3))+xr(11,59,.79)+xr(66,58,.8)+Zs(11,58,.64)}function Dy(){let t="355483",e="925d40",n=gi(-3.5,0,7,21,.5,"cream",e,1)+Ft("M-1 2V17",jd,1.6)+gi(-4.5,-2,9,4,1.3,"ivory",e,1)+gi(-4.5,17,9,4,1,"ivory",e,1);return Pc+$e("M9 59L55 51 75 57V65L50 76 5 68V62Z","steel",t)+$e("M5 62L31 54 75 56 49 70Z","ivory",e,1.3)+Ft("M8 65L49 73 72 63","fdfbf5",1.6)+$e("M12 32L43 27 70 36V57L49 67 12 61Z","side",e,1.7)+Rr("matrix(1 -.43 0 1 0 0)",C2(2,i=>$e("M"+(53+i*9)+" 81V70a3 3 0 0 1 6 0V81Z","sea","ffe6a4",1.7)))+$e("M8 30L28 24 72 28V38L48 48 8 41Z","cream",e)+$e("M33 16V9H44V16Z","glass",t)+dr(38.5,8,6,3.3,"brass",es,1.5)+dr(38.5,4.8,1.9,2.5,"sun",es,1)+$e("M17 29C19 3 58 6 60 30L47 36Z","dome",t,1.8)+Ft("M25 30Q25 16 37 12M46 31Q46 15 40 12M55 30Q53 18 44 14","2669b4",1.5)+Ft("M23 22L26 18M32 19L35 16","cbfaff",2.1)+$e("M12 28L50 32 71 26V32L50 39 12 35Z","brass",e,1.4)+Rr("matrix(1 .16 0 1 0 0)",gi(11,36,34,23,1,"wood",e)+$e("M25 58V47a4.1 4.1 0 0 1 8.2 0V58Z","sea",e,1)+C2(4,i=>Rr("translate("+(10+12*i)+" 38)",n))+gi(5,57,46,4,1,"ivory",e,1.4)+gi(4,61,48,3,1,"cream",e,1.3)+$e("M4 34L27 19Q28 18 30 19L53 34V38H4Z","ivory",e,1.8)+$e("M11 34L28 23 46 34Z","sea",t,1.3)+dr(28,30,3,3,"sun","fff4b7",1)+Ft("M7 36H50","fffdf3",1.7))}function Ey(){let t="773f2a";return Pc+dr(39,65,33.7,9.8,"lawn",Zd)+Ft("M10 66Q13 69 20 70","ebff81",2)+xr(23,59,1.3)+$e("M50 66Q56 56 50 45L66 43Q58 52 62 65L57 64Z","wood",t)+$e("M44 45C32 32 44 18 54 18C65 11 76 25 74 32C82 46 65 53 59 50C56 53 47 52 44 45Z","deep","20715a",1.7)+Ft("M59 22Q66 21 68 29","b9f874",2.8)+xr(65,60,1)+$e("M18 67Q24 64 24 46L13 32 26 38 31 22 36 40 49 34 35 51Q34 58 39 66L31 65 27 69 26 65Z","wood",t,2)+Ft("M27 56L26 62","ffb665",2.3)+$e("M8 40C-2 36 2 21 9 19Q12 9 21 10C25 1 42 1 46 10Q57 11 57 24C67 31 58 48 49 46C41 55 29 52 25 48Q11 51 8 40Z","leaf","337336",2)+$e("M7 34Q8 27 15 27Q17 18 28 20Q35 14 41 21Q48 20 49 28Q56 28 56 36Q53 32 48 34Q45 43 37 39Q32 45 23 41Q16 43 13 37Z","leaf")+Ft("M16 16Q18 13 24 13Q27 7 34 8M10 26L12 23","eefe87",3.2)+Ft("M23 27Q25 24 29 25M43 13L46 16","d6f970",2.5)+dr(37,31,2.2,1.7,"eafb82")+xr(11,60,.92)+xr(45,62,.86)+xr(55,65,.72)+Zs(10,58,1.15)+Zs(18,64,.83)+Zs(47,62,1.18)+Zs(57,66,.88)+Ft("M35 71L33 68M38 71L40 67","438d3b",1.8)}function Cy(){let t="80513b",e="50397e",n=(i,r,a)=>Rr("translate("+i+" "+r+") scale("+a+")",gi(-8,17,16,28,3,"cream",t)+$e("M-7 22H7V40L4 42V27L-7 25Z","dda16b")+$e("M-4 34V29a2.5 2.5 0 0 1 5 0V34Z","sea",e,1.3)+$e("M-11 20Q-5 14 0 0Q5 14 11 20V23Q0 26-11 23Z","cone",e,1.8)+$e("M1 6Q5 15 10 20Q6 21 4 20Z","5242ae")+Ft("M-9 21Q-4 22 3 21","c6b7ff",1.9)+Ft("M-1 9L-5 17","fffaff",1.7)+dr(0,1,2.2,2.2,"sun","a86234",1));return R2+$e("M14 44L25 31 57 33 69 53 52 68 15 60Z","side",t)+n(60,14,.75)+n(21,16,.78)+Ft("M38 16V4",es,2)+$e("M38 4Q46 2 52 8L47 9 49 14Q43 10 38 12Z","blush","a82c46",1.5)+n(38,13,1.31)+n(14,20,.96)+n(65,22,.97)+$e("M14 48L20 49V53L27 54V50L34 51V55L41 56V52L48 53V57L55 58V54L62 55V65L49 72 14 65Z","cream",t,1.5)+$e("M22 53L39 42 53 56V69L22 65Z","ivory",t)+$e("M18 52L35 40Q38 38 41 41L55 54 52 58 38 45 21 56Z","twilight",e,1.5)+$e("M29 67V59Q29 54 37 51Q45 56 45 60V69Z","wood",t,1.6)+Ft("M34 66V59M39 67V59","ffb247",1.7)+Ft("M31 62L43 64","ffc953",1.7)+dr(38,44,2.8,2.8,"sun",es,.9)+xr(13,63,.8)+xr(61,65,.9)}function Py(){let t="8c471e",e="484056",n=(i,r,a)=>Rr("translate("+i+" "+r+") scale("+a+")",dr(0,0,6,6,"steel","333047",1.2)+dr(0,0,3.1,3.1,"gold",t,1.1)+dr(-.8,-1,1,1,jd));return Pc+gi(29,40,39,19,8,"rubber",e)+gi(6,29,15,14,3,"gold",t)+gi(8,21,4,13,1,"steel",e)+$e("M13 41L16 13 39 16 46 36 46 46Z","gold",t,2)+$e("M17 33L19 16 33 18 34 35Z","glass",e,1.7)+Ft("M20 29L27 18M26 30L31 22","a7f4fa",2)+$e("M38 18L51 15 57 34 42 39Z","glass",e,2)+Ft("M43 28L49 19M47 30L52 23","9df3f9",2)+$e("M11 10L28 6 50 9Q53 9 54 15L39 20 11 16Z","gold",t,1.9)+$e("M13 10L27 7 50 10 38 14Z","ffea7d")+Ft("M14 14L37 17","ffeb7f",2)+$e("M38 15L51 11 53 15 39 19Z","f38a17")+$e("M10 36L37 40 56 32 65 35 65 48 38 57 7 50 7 39Z","gold",t,2)+$e("M40 43L64 35V49L40 55Z","d96b17",t,1)+gi(54,22,4,13,1,"steel",e,1.6)+gi(52,20,8,4,1,"rubber",e,1.2)+Rr("matrix(1 .16 0 1 0 0)",gi(4,42,42,19,9.4,"rubber",e,1.7)+n(14,51.5,1.06)+n(25,51.5,.64)+n(36,51.5,1.06)+Ft("M12 44H38","a5aebb",1.5)+gi(3,38,38,4,1.8,"brass",t,1.4))+$e("M29 39H41L48 48 46 51 37 45 27 44Z","gold",t,1.6)+dr(31,42,1.7,1.7,"ivory",t,.9)+$e("M45 49L69 40 72 42Q71 53 77 60L76 65 52 75 44 68Q40 56 43 50Z","gold",t,1.8)+$e("M47 52L71 43Q70 54 76 61L53 70Q47 65 47 52Z","brass",t,1.3)+Ft("M50 54L68 47","fff58d",2.1)+$e("M52 69L77 59 78 64 53 75Z","steel",e,1.4)+Ft("M56 69L75 61",jd,1.3)}function Ry(){let t=(e,n,i)=>Rr("translate("+e+" "+n+") scale("+i+")",$e("M0 -9L2 -2 8 0 2 2 0 9 -2 2 -8 0 -2 -2Z","sun","995220",1.4));return Pc+dr(39,41,28,28,"cone","4a378a",2.4)+Ft("M17 34Q20 21 34 18","fffefa",3)+$e("M13 40C-17 80 81 42 70 24L65 23 61 18Q76 15 76 26C77 50 -13 86 6 47Z","gold","9a481f",1.8)+Ft("M11 58Q29 61 58 41","fffbd3",2)+Rr("translate(40 36) rotate(12)",$e("M0 -22L6 -8 22 -7 11 4 14 19 0 12 -14 19 -11 4 -22 -7 -6 -8Z","sun","9f501f",2)+Ft("M-15 -5L-4 -6 0 -16",jd,2.6))+t(15,15,.95)+t(60,9,.67)+t(66,59,1)}var Ly={road:Ty,home:Ay,shop:wy,civic:Dy,green:Ey,landmark:Cy,crossover:Ry,bulldoze:Py};function L2(t){let e=Ly[t](),n="town-paint-"+ ++Sy+"-";return'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width="100%" height="100%" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round"><defs>'+Object.entries(L5).map(([r,a])=>{if(!e.includes("#@"+r+")"))return"";let s=a[0].startsWith("@"),o=s?"radialGradient":"linearGradient",l=s?'cx="34%" cy="22%" r="80%"':'x1="36%" y1="0%" x2="53%" y2="100%"',f=a.map((u,h)=>'<stop offset="'+h/(a.length-1)+'" stop-color="#'+u.replace("@","")+'"/>').join("");return"<"+o+' id="'+n+r+'" '+l+">"+f+"</"+o+">"}).join("")+"</defs>"+e.replaceAll("#@","#"+n)+"</svg>"}var qe=t=>document.querySelector(t),Iy={Settings:M2,Camera:jm,Move:d2,RotateCw:_2,House:s1,Undo2:T2,Redo2:b2,X:E2,ChevronRight:t2,ChevronLeft:e2,Check:Km,Plus:x2,Minus:f2,Copy:i2,Download:r2,Upload:A2,Volume2:w2,VolumeOff:D2,Pause:h2,Play:m2,FastForward:s2,Pencil:p2,Trash2:o1,MapPin:l2,HelpCircle:Qd,BookOpen:Zm,Sunrise:v2,Sun:y2,Moon:c2,Clock3:n2,Expand:a2,SquareArrowOutUpRight:qd,Navigation:u2,TreePine:S2,CircleAlert:Jd,Lightbulb:o2,Star:g2},Mn=(t,e=22,n=2.7)=>'<svg width="'+e+'" height="'+e+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+n+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+Iy[t].map(([i,r])=>"<"+i+" "+Object.entries(r).map(([a,s])=>a+'="'+s+'"').join(" ")+"/>").join("")+"</svg>",l1=t=>Math.floor(t).toLocaleString("en-US"),sn=(t,e,n,i="round")=>`<button class="${i}" data-act="${t}" title="${n}" aria-label="${n}">${e}</button>`,f1=sn("close",Mn("X",21,3.4),"\u5173\u95ED","close"),I5=(t,e="")=>'<svg class="'+e+'" width="100%" height="100%" viewBox="0 0 64 64" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+t+"</svg>",Uy=I5('<path d="M8 24H19L25 14H40L46 24H56" fill="#526481" stroke="#2d415e" stroke-width="3"/><rect x="11" y="17" width="9" height="6" rx="2" fill="#f66a4b"/><rect x="5" y="22" width="54" height="33" rx="7" fill="#5cbbe6" stroke="#345372" stroke-width="3"/><path d="M8 32H56V41H8" stroke="#fff" stroke-width="8"/><circle cx="32" cy="38" r="15" stroke="#fff9e9" stroke-width="3" fill="#313f63"/><circle cx="32" cy="38" r="9" fill="url(#ocean)"/><circle cx="29" cy="34" r="3" fill="#fff"/><path d="M49 27H53" stroke="#fff" stroke-width="3"/>'),ky=I5('<path d="M26 5H38L40 13L46 16L54 13L60 24L53 30V36L59 42L53 52L45 49L39 52L38 59H25L24 51L18 48L10 51L4 40L11 34V28L5 22L11 12L19 15L25 12Z" fill="url(#silver)" stroke="#5b6071" stroke-width="3"/><circle cx="32" cy="32" r="11" fill="#657286" stroke="white" stroke-width="2"/><circle cx="32" cy="32" r="7.5" fill="#fff6dc"/>');function U5(){qe("#ui").innerHTML=`
 <svg style="position:absolute" width="0" height="0"><defs>
 ${[["gold","#fff594","#ffcb20","#ff9a08"],["ocean","#97efff","#39bafa","#218bea"],["rose","#ffb7a6","#ff6676","#f44261"],["silver","#f0f7fe","#a5b7cc","#8094ac"]].map(([t,e,n,i])=>`<linearGradient id="${t}" x1="30%" x2="56%" y2="0%" gradientUnits="objectBoundingBox" y1="9%"><stop stop-color="${e}"/><stop offset=".54" stop-color="${n}"/><stop offset="1" stop-color="${i}"/></linearGradient>`.replace('y2="0%"','y2="95%"')).join("")}
 </defs></svg>
 <div id="hud">
 <div class="top">
  ${sn("town",`<span class="badge">${L2("home")}</span><div class="towninfo"><div><b id="townname"></b>${Mn("Pencil",14,3)}</div><small class="creative"><strong>\u221E</strong> \u65E0\u9650\u5EFA\u9020</small></div>`,"\u5C0F\u9547\u4FE1\u606F\u4E0E\u6539\u540D","cream town")}
  <div class="tools">
   ${sn("clock",'<span class="sun"></span><div><small id="day"></small><b id="time"></b></div>',"\u65F6\u95F4\u4E0E\u5149\u7167","cream clock")}
   ${sn("photo",Uy,"\u76F8\u673A\u6A21\u5F0F","round photo")}
   ${sn("settings",ky,"\u8BBE\u7F6E","round gear")}
  </div>
 </div>
 <div id="skybox"></div>
 <div class="right rail">
 ${sn("orbit",Mn("RotateCw",27,3),"\u65CB\u8F6C\u89C6\u89D2 Q / E")}
 <div class="cream zoom">${sn("plus",Mn("Plus",28,3),"\u653E\u5927","")}${sn("minus",Mn("Minus",28,3),"\u7F29\u5C0F","")}</div>
 ${sn("origin",Mn("House",25,2.8),"\u56DE\u5230\u8D77\u70B9")}
 </div>
 <div id="history"></div>
 <section id="bottom">
  <div id="tray"></div>
  <nav class="cream">${Object.entries(Ec).map(([t,e])=>sn(t,"<span>"+L2(t)+"</span><b>"+e+"</b>",e,"category "+t)).join("")}</nav>
 </section>
 </div>
 <div id="capture" hidden>${sn("shot",Mn("Camera")+" \u4FDD\u5B58\u7167\u7247","\u4FDD\u5B58\u7167\u7247","primary")}${sn("photoexit",Mn("X"),"\u9000\u51FA\u76F8\u673A")}</div>
 <div id="modal"></div>
 <div id="toast" hidden></div>
 <input type="file" accept=".json,application/json" hidden id="file">
 `}var Fy=[["514aa4 a184da ffa8b8 ffe5a9","e9b1ef ffdac8","a77ca7 705f9b","ffbeab 8777c0","8480a0 49527d","644e85 3e3865","fac6a8 bd8296","a8496d","ffe978",61,67,11,"fff0bf"],["789cde ffb89d ffd472 fff6b4","fff1ca ffa891","df987c 998596","ffe392 f88165","f4ce51 9a913b","a89539 745140","fff3ad eba253","de5430","fffba4",70,50,15,"ffffde"],["2eaaea 61d5fc 93ecff fbf7be","ffffff d5f6ff","87d4bf 4eaea2","c3ffef 40bbec","cef359 7abb31","8ccb3b 2d8d4a","fffbd9 f6c988","ed5032","3372ab",66,28,13,"ffec64"],["1668d5 289beb 5acffa c1f8ff","ffffff cceaff","6cced2 39a2b2","98f8fa 0da9ef","bde94d 51b535","6bce3a 18834d","fffce1 e9b06b","fa4a26","2267a0",83,20,12,"ffffbd"],["479ee9 80cef3 ffdc9a fff299","fff9d5 ffc997","abc6a9 6ca39c","ffe6b3 42b4df","f9ea55 80b236","b0c339 447f42","fff6bf f4ac6c","ed4521","4e7793",101,32,15,"ffdf55"],["b342a4 fa6173 ff9838 ffe775","ffc486 ff7b65","d56769 8f4466","ffbe47 f4534c","f18836 8c3e4b","a34347 552944","ffbf6f dd7254","912846","ffed74",101,54,16,"fff6a2"],["252576 6642c2 ba64d1 ffa68b","9e73df f6a1d4","8653ad 533689","fb99cb 514acc","7353a3 3f337a","562d82 292151","c594d7 735597","57234d","ffdd66",119,25,8,"fff6c1"],["07133e 122775 2543ab 416bd0","294998 4962ae","3051a7 172e72","4e7fe3 233fa0","204587 112760","1b316c 101641","8185b2 495089","361e4f","ffd764",101,28,16,"fff7c1"]],By=0;function I2(t){let[e,n,i,r,a,s,o,l,f,u,h,p,m]=Fy[t],_="sunbay-sky-"+ ++By+"-",g=N=>"url(#"+_+N+")",b=Object.entries({sky:e,cloud:n,hills:i,water:r,grass:a,trees:s,wall:o}).map(([N,z])=>{let ee=z.split(" ");return'<linearGradient id="'+_+N+'" x2="0%" y2="100%">'+ee.map((W,ye)=>'<stop offset="'+ye/(ee.length-1)+'" stop-color="#'+W+'"/>').join("")+"</linearGradient>"}).join("")+'<radialGradient id="'+_+'glow"><stop stop-color="#'+m+'"/><stop offset="1" stop-color="#'+m+'" stop-opacity="0"/></radialGradient>',x=(N,z,ee=1)=>'<path d="'+N+'" fill="'+z+'" opacity="'+ee+'"/>',v=(N,z,ee,W,ye=1)=>'<circle cx="'+N+'" cy="'+z+'" r="'+ee+'" fill="'+W+'" opacity="'+ye+'"/>',D=(N,z,ee,W)=>'<g transform="translate('+N+" "+z+") scale("+ee+')">'+W+"</g>",A=(N,z,ee,W)=>D(N,z,ee,x("M-30 0Q-30-4-20-5Q-18-13-9-11C-5-26 15-24 16-9Q26-9 27-4Q36-4 37 0Z",g("cloud"),W)),B=[[15,12],[46,8],[72,21],[97,9],[143,18],[129,36],[35,26],[8,38],[63,6],[54,39],[84,44],[122,11],[145,46],[22,47],[81,12]],R="M0-5L1-1 4 0 1 1 0 5-1 1-4 0-1-1Z",F=t>=6,V=F||t===0?B.slice(0,t===7?15:t===6?8:5).map(([N,z],ee)=>ee%4===0?D(N,z,.8,x(R,"#fffde1")):v(N,z,ee%2?1.25:1.6,"#fff8e6",.82)).join(""):"",w=v(u,h,F?42:51,g("glow"),F?.44:.8)+(F?D(u,h,p/16,x("M-1-16A16 16 0 1 0 15 4A14 14 0 0 1-1-16Z","#"+m)):v(u,h,p+5,"#fff5b1",.24)+v(u,h,p,"#"+m)+(t>=2&&t<=4?Array.from({length:10},(N,z)=>'<path transform="translate('+u+" "+h+") rotate("+z*36+')" d="M0 '+(p+5)+'v4" stroke="#fff9c9" stroke-width="2.5" stroke-linecap="round"/>').join(""):"")),c=A(9+t*3,36-t%3*6,.85,F?.42:.94)+A(148+t,46-t%4*5,.95,F?.5:.85)+A(F?72:128,16+t%3*6,.43,F?.29:.74)+A(36,48,.4,.64)+(t>0&&!F?D(t<4?111:48,t===4?39:34,.87,x("M-12 0Q-6-2-3 2Q0-2 6-2Q0 0-3 6Q-7 1-12 0M5-7Q9-8 12-5Q15-9 19-8Q15-6 12-2Q9-6 5-7","#41436b",.8)):""),M=x("M0 44Q15 40 29 50Q46 44 61 56Q71 55 82 61Q91 55 99 58Q117 49 131 52Q148 40 160 40V76H0Z",g("hills"))+x("M0 54Q40 49 77 66Q96 68 126 55Q145 48 160 51V75H0Z",g("trees"),.42)+x("M0 65H160V100H0Z",g("water"))+D(u,65,1,x("M-16 0H17L6 2H-11ZM-7 4H11V6H-7ZM-14 8H4V10H-14ZM-5 12H11L7 14H-5ZM-8 16H2V18H-8Z","#"+m,t===0?.3:.88))+x("M21 69H47V70H21ZM56 73H64V74H56ZM116 71H130V72H116ZM81 87H99V88H81Z","#fffde1",.54),S=(N,z,ee)=>D(N,z,ee,x("M-2 0V-5H-10L-4-15H-8L-3-23H-6L0-36 6-23H3L8-15H4L10-5H2V0Z",g("trees"))),y=x("M0 70Q25 62 65 78Q83 82 91 87Q127 69 160 67V100H0Z",g("grass"))+S(15,75,1)+S(59,80,.64)+S(148,78,.89)+S(136,80,.58)+x("M0 85Q40 76 81 91Q115 79 160 78V100H0Z",g("trees"),.68),I=x("M23 65L34 54H48L54 65V79H23Z",g("wall"))+x("M40 65H54V79H40Z","#573047",.29)+x("M45 56V48H49V57Z","#"+l)+x("M18 66L31 52H48L58 66H40L32 58 25 66Z","#"+l)+x("M30 78V71A3 3 0 0 1 36 71V78ZM43 69H47V74H43ZM49 69H52V74H49Z","#"+f)+v(32,64,2,"#"+f)+x("M0 81Q24 71 59 82Q88 94 108 100H0Z",g("grass"))+x("M160 79Q125 81 88 100H160Z",g("grass"))+x("M29 78Q53 80 37 85Q27 90 66 100H80Q32 87 44 85Q54 79 35 78Z",F?"#9388d4":"#fff2ac",.62);return'<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>'+b+'</defs><rect width="160" height="69" fill="'+g("sky")+'"/>'+V+w+c+M+y+I+"</svg>"}var F5=Fa+"graphics.lamp",yl=125;try{let t=Number(localStorage.getItem(F5)??125);Number.isFinite(t)&&t>=0&&t<=200&&(yl=t)}catch{}rm(yl);var B5=[["\u9ECE\u660E",300],["\u65E5\u51FA",390],["\u4E0A\u5348",540],["\u6B63\u5348",720],["\u5348\u540E",930],["\u65E5\u843D",1065],["\u66AE\u8272",1140],["\u6DF1\u591C",1320]],U2={fixed:"\u56FA\u5B9A",auto:"\u81EA\u52A8",fast:"\u5FEB\u8FDB"},Hy=t=>t<246||t>=1230?7:t<350?0:t<458?1:t<660?2:t<810?3:t<1020?4:t<1100?5:6,Kd=t=>String(Math.floor(t/60)).padStart(2,"0")+":"+String(Math.floor(t%60)).padStart(2,"0"),eu=t=>t.hour*60+t.minute,k2=t=>Kd(eu(t)),Ny=(t,e,n)=>t.map((i,r)=>i+(e[r]-i)*n),Lo=[[0,.56,.95,-.41,.265,.321,.536,.109,.14,.202,.033,.031,.121,1],[228,.15,.82,-.67,.279,.337,.555,.099,.13,.223,.043,.038,.125,1],[300,-.78,.58,-.28,.424,.455,.664,.245,.166,.186,.115,.064,.132,.86],[350,-1.15,.46,.05,.531,.523,.668,.478,.227,.131,.149,.082,.105,.54],[390,-1.24,.53,.29,.635,.612,.697,.704,.392,.16,.122,.079,.059,.19],[460,-.98,.78,.58,.661,.702,.748,.584,.392,.21,.08,.041,.038,0],[540,-.56,1,.64,.651,.716,.798,.46,.384,.234,.052,.031,.029,0],[720,-.04,1.35,.5,.673,.736,.807,.392,.351,.258,.043,.033,.031,0],[930,.71,.96,.68,.697,.68,.738,.492,.385,.208,.06,.036,.03,0],[1010,1.09,.67,.39,.681,.596,.627,.639,.366,.144,.11,.048,.034,.03],[1065,1.24,.47,.18,.605,.485,.576,.802,.365,.142,.178,.069,.063,.31],[1100,1.08,.44,-.07,.545,.428,.615,.519,.236,.154,.159,.071,.145,.71],[1140,.89,.57,-.43,.392,.381,.637,.233,.174,.294,.086,.047,.163,.94],[1200,.74,.78,-.55,.283,.337,.569,.153,.165,.263,.044,.034,.132,1],[1320,.645,.92,-.5,.259,.319,.543,.127,.152,.235,.031,.03,.118,1]];function H5(t){let e=Lo.findLastIndex(l=>t>=l[0]),n=Lo[e],i=Lo[(e+1)%Lo.length],r=(t-n[0])/((i[0]||1440)-n[0]),a=Lo[(e+Lo.length-1)%Lo.length],s=Lo[(e+2)%Lo.length],o=(l,f)=>(f[0]-l[0]+1440)%1440;return n.slice(1).map((l,f)=>{let u=f+1,h=i[u],p=o(n,i),m=(_,g,b)=>(b[u]-g[u])*(g[u]-_[u])<=0?0:p*(b[u]-_[u])/o(_,b);return l+(h-l)*r*r*(3-2*r)+r*(1-r)*((1-r)*m(a,n,i)-r*m(n,i,s))})}var Rc=null,Io=null,mf=0,k5=-1;function F2(t){mf=0,Io=null,Rc=H5(eu(t)),am(Rc),xf(t)}function xf(t){let e=eu(t),n=Hy(e);k5!==n&&(qe(".sun").innerHTML=I2(n),k5=n),qe("#day").textContent=B5[n][0]+" \xB7 "+U2[t.light],qe("#time").textContent=Kd(e);let i=qe("#sunTime");if(i){i.value=e,i.setAttribute("aria-valuetext",Kd(e)),qe("#skyStamp").textContent=Kd(e);for(let r of document.querySelectorAll(".sky-choice"))r.setAttribute("aria-pressed",String(+r.dataset.when===e));for(let r of document.querySelectorAll(".sky-mode"))r.setAttribute("aria-pressed",String(r.dataset.act==="cycle-"+t.light))}}function B2(t,e,n=!1){t.light="fixed",t.hour=Math.floor(e/60),t.minute=e%60,mf=0,Io={from:Rc,elapsed:0,duration:n?.32:1.75},xf(t)}function N5(t,e,n){if(t.light!=="fixed"&&(mf+=e*(t.light==="fast"?12:1),mf>=1)){let r=Math.floor(mf),a=eu(t)+r;mf-=r,t.hour=Math.floor(a/60)%24,t.minute=a%60,xf(t),t.minute<r&&n()}if(!Io&&t.light==="fixed")return;let i=H5(eu(t)+mf);if(Io){Io.elapsed+=Math.min(e,.13);let r=Math.min(1,Io.elapsed/Io.duration);Rc=Ny(Io.from,i,r*r*(3-2*r)),r===1&&(Io=null)}else Rc=i;am(Rc)}function js(){qe("#skybox").innerHTML="",qe(".clock").setAttribute("aria-expanded","false")}function V5(t,e){let n=qe("#skybox");if(n.firstChild){js();return}qe(".clock").setAttribute("aria-expanded","true"),n.innerHTML=`<section class="sky-panel cream" role="dialog" aria-label="\u65F6\u95F4\u4E0E\u5149\u7167">
 <div class="heading">\u65F6\u95F4\u4E0E\u5149\u7167 <b id="skyStamp"></b>${sn("exitClock",Mn("X",19,3.3),"\u6536\u8D77\u5149\u7167\u9762\u677F","close")}</div>
 <div class="skies">${B5.map(([a,s],o)=>`<button class="sky-choice" data-act="time-${s}" data-when="${s}" title="${a} ${Kd(s)}"><span>${I2(o)}</span><b>${a}</b></button>`).join("")}</div>
 <input id="sunTime" type="range" min="0" max="1439" step="1" aria-label="\u5149\u7167\u65F6\u95F4">
 <div class="ticks"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>24:00</span></div>
 <div class="sky-modes">${Object.keys(U2).map((a,s)=>sn("cycle-"+a,Mn(["Pause","Play","FastForward"][s],15)+U2[a]+(s===2?" \xD712":""),["\u56FA\u5B9A\u5F53\u524D\u65F6\u95F4","\u81EA\u52A8 1 \u500D\u901F","\u5FEB\u8FDB 12 \u500D\u901F"][s],"sky-mode")).join("")}</div>
 <label class="lamp-level">${Mn("Lightbulb",17)}\u8DEF\u706F\u4EAE\u5EA6
 <input id="lampLevel" type="range" aria-label="\u8DEF\u706F\u4EAE\u5EA6" min="0" max="200" step="5" value="${yl}">
 <output for="lampLevel" id="lampPct">${yl}%</output></label>
 </section>`,xf(t);let i=qe("#sunTime");i.oninput=()=>B2(t,i.valueAsNumber,!0),i.onchange=e;let r=qe("#lampLevel");r.oninput=()=>{yl=r.valueAsNumber,qe("#lampPct").value=yl+"%",rm(yl);try{localStorage.setItem(F5,String(yl))}catch{}}}var H2=(t,e,n)=>Math.max(e,Math.min(t,n)),N2=[[0,-1],[1,0],[0,1],[-1,0]],O5=(t,e)=>Math.atan2(t.x-e.x,t.z-e.z),$5=t=>Math.atan2(Math.sin(t),Math.cos(t)),z5=`<svg viewBox="0 0 64 76" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">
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
 </g></svg>`;function X5({canvas:t,getTown:e,getBoard:n,prepare:i,say:r,openRoads:a}){let s=document.createElement("button");s.id="walker",s.className="round",s.title="\u62D6\u5230\u9053\u8DEF\u4E0A\u8FDB\u5165\u8857\u666F",s.setAttribute("aria-label","\u8857\u666F \xB7 \u62D6\u52A8\u5C0F\u4EBA\u5230\u9053\u8DEF"),s.innerHTML=z5+"<b>\u8857\u666F</b>",qe(".right").prepend(s);let o=document.createElement("section");o.id="walking",o.innerHTML=`
  ${sn("returnMap",Mn("ChevronLeft",21,3.4)+"\u9000\u51FA\u8857\u666F","\u9000\u51FA\u8857\u666F","cream map-return")}
  <div id="walkmap" class="cream"><canvas id="minimap" width="348" height="260" aria-label="\u9644\u8FD1\u7684\u9053\u8DEF\uFF0C\u70B9\u51FB\u53EF\u6CBF\u8DEF\u524D\u5F80" title="\u70B9\u9009\u5730\u56FE\u4E0A\u7684\u9053\u8DEF\uFF0C\u6CBF\u8DEF\u524D\u5F80"></canvas><span id="streetLabel"></span></div>
  <div id="walkkeys">${[["w",0,"\u524D\u8FDB"],["left",-90,"\u5DE6\u8F6C"],["s",180,"\u540E\u9000"],["right",90,"\u53F3\u8F6C"]].map(([Q,le,he])=>`<button class="round" data-move="${Q}" title="${he}" aria-label="${he}"><span style="transform:rotate(${le}deg)">${Mn("ChevronRight",26,3.4)}</span></button>`).join("")}</div>
  <div id="streetArrows"></div>
 `,qe("#hud").append(o);let l=document.createElement("div");l.id="dropPerson",l.innerHTML=z5,l.hidden=!0,qe("#ui").append(l);let f=document.createElement("div");f.id="pickRoad",f.innerHTML="\u628A\u5C0F\u4EBA\u653E\u5230\u84DD\u8272\u9053\u8DEF\u4E0A"+sn("cancelWalk",Mn("X",17),"\u53D6\u6D88\u8857\u666F\u9009\u70B9","close"),f.hidden=!0,qe("#hud").append(f);let u={x:0,z:0,yaw:0,pitch:.105,fov:70},h=new Set,p=new Map,m=new Map,_=(Q,le)=>{let he=n().get(Qr(Q,le));return he&&Gn[he.id].cat==="road"?he:null},g=()=>_(Math.round(u.x),Math.round(u.z)),b=Q=>Q?N2.map(([le,he])=>_(Q.x+le,Q.z+he)).filter(Boolean):[],x=!1,v=!1,D=null,A=null,B=null,R=[],F=null,V="",w=!1,c=new zi(.96,.96).rotateX(-Math.PI/2),M=new ta({color:40188,transparent:!0,opacity:.66,depthTest:!1,depthWrite:!1}),S=new An(new sd(.32,.45,36).rotateX(-Math.PI/2),new ta({color:16772443,transparent:!0,opacity:1,depthTest:!1,depthWrite:!1}));S.renderOrder=21;function y(){i();let Q=e().list.filter(he=>Gn[he.id].cat==="road");if(!Q.length)return r("\u5148\u94FA\u4E00\u6BB5\u9053\u8DEF\uFF0C\u518D\u628A\u5C0F\u4EBA\u62D6\u5230\u8DEF\u4E0A",2300),a(),!1;x=!0,document.body.classList.add("picking"),f.hidden=!1,s.setAttribute("aria-pressed","true"),F=new Hl(c,M,Q.length);let le=new Tn;return Q.forEach((he,Ee)=>F.setMatrixAt(Ee,le.makeTranslation(he.x,.05,he.z))),F.renderOrder=20,oa.add(F,S),S.visible=!1,!0}function I(){x&&(x=!1,D=null,A=null,document.body.classList.remove("picking"),l.hidden=f.hidden=!0,s.setAttribute("aria-pressed","false"),F?.removeFromParent(),F?.dispose(),F=null,S.removeFromParent())}function N(Q,le){let he=Ao(Q,le,.05);l.hidden=!1,l.style.transform="translate("+Q+"px,"+le+"px)";let Ee=Math.round(he.x),Se=Math.round(he.z);if(D=_(Ee,Se),!D){let U=.67;for(let[T,K]of N2){let de=_(Ee+T,Se+K);if(!de)continue;let ge=Math.hypot(de.x-he.x,de.z-he.z);ge<U&&(D=de,U=ge)}}l.classList.toggle("valid",!!D),S.visible=!!D,D&&S.position.set(D.x,.055,D.z)}function z(Q){if(I(),js(),!Q)return;let le=rn.angle,he=-1/0;for(let[Ee,Se]of N2){let U=0;for(;_(Q.x+Ee*(U+1),Q.z+Se*(U+1));)U++;if(!U)continue;let T=Math.atan2(-Ee,-Se),K=Math.min(8,U)+.34*Math.cos(rn.angle-T);K>he&&(le=T,he=K)}v=!0,R=[],w=!1,V="",document.body.classList.add("walking"),Object.assign(u,{x:Q.x,z:Q.z,yaw:le,pitch:.106,fov:innerWidth<innerHeight?83:69}),gt(),r(matchMedia("(pointer: coarse)").matches?"\u62D6\u52A8\u753B\u9762\u73AF\u987E\uFF0C\u70B9\u7BAD\u5934\u6CBF\u8857\u8D70":"\u62D6\u52A8\u73AF\u987E \xB7 \u70B9\u8DEF\u9762\u6216\u7528 WASD \u884C\u8D70 \xB7 Esc \u8FD4\u56DE",2600)}function ee(){v&&(js(),Yn(),v=!1,document.body.classList.remove("walking"),qe("#toast").hidden=!0,sm(null))}function W(Q,le){N(Q,le),D?z(D):(I(),r("\u8BF7\u9009\u62E9\u4E00\u683C\u9053\u8DEF\u6216\u6865\u9762"))}function ye(Q){if(Q.button!==0)return;Q.preventDefault();let le=x;!x&&!y()||(A={id:Q.pointerId,x:Q.clientX,y:Q.clientY,moved:!1,was:le},s.setPointerCapture(Q.pointerId))}s.onpointerdown=ye,s.onpointermove=Q=>{!A||A.id!==Q.pointerId||(Math.hypot(Q.clientX-A.x,Q.clientY-A.y)>5&&(A.moved=!0),A.moved&&N(Q.clientX,Q.clientY))},s.onpointerup=Q=>{if(!A||A.id!==Q.pointerId)return;let{moved:le,was:he}=A;A=null,le?W(Q.clientX,Q.clientY):he&&I()},s.onpointercancel=I,s.onclick=Q=>{Q.stopPropagation(),Q.detail===0&&Q.pointerType!=="touch"&&!Q.pointerType&&(x?I():y())},f.querySelector("button").onclick=I,o.querySelector(".map-return").onclick=ee;function we(Q){if(!Q)return;let le=g();if(!le)return;if(Q===le){R=[],ot(),it();return}let he=[le],Ee=new Map([[le,null]]);for(let U=0;U<he.length&&!Ee.has(Q);U++)for(let T of b(he[U]))Ee.has(T)||(he.push(T),Ee.set(T,he[U]));if(!Ee.has(Q)){r("\u4E24\u6BB5\u8DEF\u8FD8\u6CA1\u6709\u8FDE\u901A");return}let Se=[];for(let U=Q;U!==le;U=Ee.get(U))Se.push(U);Math.hypot(le.x-u.x,le.z-u.z)>.07&&Se.push(le),R=Se.reverse(),ot(),it()}let Pe=qe("#streetArrows");function it(){let Q=g();if(!Q)return;let le=Qr(Q.x,Q.z);if(V!==le){V=le,Pe.replaceChildren(),qe("#streetLabel").textContent=(ic(Q.x,Q.z)?"\u6865\u9762":Gn[Q.id].name)+"  \xB7  "+Q.x+", "+Q.z;for(let he of b(Q)){let Ee=document.createElement("button");Ee.innerHTML=Mn("ChevronRight",28,3.8),Ee.className="step",Ee.setAttribute("aria-label","\u6CBF\u9053\u8DEF\u524D\u8FDB"),Ee.destination=he,Ee.onclick=()=>we(he),Pe.append(Ee)}}for(let he of Pe.children){let Ee=he.destination,Se=Hx(Ee.x,Ee.z);he.hidden=!Se||R.length>0||!!B,he.hidden||(he.style.left=Se[0]+"px",he.style.top=Se[1]+"px",he.firstChild.style.transform="rotate("+(-Math.PI/2-$5(O5(u,Ee)-u.yaw))+"rad)")}}let Ot=qe("#minimap"),te=Ot.getContext("2d"),ve=25,Fe;function Re(){Fe=document.createElement("canvas"),Fe.width=Fe.height=640;let Q=Fe.getContext("2d"),le=Q.createImageData(640,640),he=[[85,175,221],[96,208,216],[250,224,153],[176,213,136]];for(let Ee=0;Ee<640*640;Ee++){let Se=oh((Ee%640-320)/10,(Math.floor(Ee/640)-320)/10),U=he[Se<-.6?0:Se<.04?1:Se<.31?2:3];le.data[4*Ee]=U[0],le.data[4*Ee+1]=U[1],le.data[4*Ee+2]=U[2],le.data[4*Ee+3]=255}Q.putImageData(le,0,0)}Ot.onclick=Q=>{let le=Ot.getBoundingClientRect(),he=Math.round(u.x+((Q.clientX-le.left)/le.width-.5)*Ot.width/ve),Ee=Math.round(u.z+((Q.clientY-le.top)/le.height-.5)*Ot.height/ve),Se=_(he,Ee);Se?we(Se):r("\u70B9\u9009\u5C0F\u5730\u56FE\u4E0A\u7684\u9053\u8DEF\uFF0C\u6CBF\u8DEF\u524D\u5F80")};function ot(){te.save(),te.translate(174,130),te.scale(ve,ve),Fe||Re(),te.translate(-u.x,-u.z),te.drawImage(Fe,-32,-32,64,64);for(let Q of e().list){if(Math.abs(Q.x-u.x)>11||Math.abs(Q.z-u.z)>10)continue;let le=Gn[Q.id],[he,Ee]=Ro(le,Q.r);te.fillStyle={road:"#fffaf0",home:"#ef9468",civic:"#65a5cd",green:"#50a866",landmark:"#ac87ca",crossover:"#e36aaa",shop:"#efb44e"}[le.cat];let Se=le.cat==="road"?-.021:.06;te.fillRect(Q.x-.5+Se,Q.z-.5+Se,he-2*Se,Ee-2*Se)}if(R.length){te.beginPath(),te.moveTo(u.x,u.z);for(let le of R)te.lineTo(le.x,le.z);te.lineWidth=.28,te.strokeStyle="#0f9aea",te.lineJoin="round",te.lineCap="round",te.stroke();let Q=R[R.length-1];te.beginPath(),te.arc(Q.x,Q.z,.36,0,Math.PI*2),te.fillStyle="#f26334",te.fill()}te.translate(u.x,u.z),te.rotate(-u.yaw),te.beginPath(),te.moveTo(0,0),te.arc(0,0,2.1,-2.24,-.9),te.fillStyle="#1185d75a",te.fill(),te.beginPath(),te.moveTo(0,-.64),te.lineTo(.45,.4),te.lineTo(0,.21),te.lineTo(-.45,.4),te.closePath(),te.fillStyle="#1787cb",te.fill(),te.strokeStyle="white",te.lineWidth=.12,te.stroke(),te.restore()}function gt(Q=!1){u.pitch=H2(u.pitch,-1.29,1.43),sm(u,Q),ot(),it()}function lt(Q,le){function he(Se,U){for(let T of[-.075,.075])for(let K of[-.075,.075])if(!_(Math.round(Se+T),Math.round(U+K)))return!1;return!0}let Ee=Math.ceil(Math.max(Math.abs(Q),Math.abs(le))/.13);for(let Se=0;Se<Ee;Se++)he(u.x+Q/Ee,u.z)&&(u.x+=Q/Ee),he(u.x,u.z+le/Ee)&&(u.z+=le/Ee)}function Vn(Q){if(!v)return;let le=T=>h.has(T)||[...p.values()].includes(T),he=+le("w")-le("s"),Ee=+le("d")-le("a"),Se=+le("left")-le("right"),U=Math.min(Q,.24);if(he||Ee||Se){R=[],u.yaw+=Se*U*1.93;let T=U*(le("shift")?2.1:1.09)/Math.max(1,Math.hypot(he,Ee)),K=Math.cos(u.yaw),de=Math.sin(u.yaw);lt((Ee*K-he*de)*T,(-he*K-Ee*de)*T),gt(!0)}else if(R.length){let T=R[0],K=T.x-u.x,de=T.z-u.z,ge=Math.hypot(K,de),ue=Math.min(1,U*1.62/Math.max(ge,.001));if(ge>.13){let rt=$5(O5(u,T)-u.yaw);u.yaw+=rt*(1-Math.exp(-U*6))}u.x+=K*ue,u.z+=de*ue,ue===1&&R.shift(),gt(!0)}}function Yn(){h.clear(),p.clear(),m.clear(),B=null,R=[],v&&(ot(),it())}function on(Q){let le=Q.clientX,he=Q.clientY;if(x){if(Q.preventDefault(),Q.stopImmediatePropagation(),Q.type==="pointerdown"&&Q.button===2){I();return}Q.type==="pointerup"?W(le,he):Q.type==="pointercancel"?I():N(le,he);return}if(v){if(Q.preventDefault(),Q.stopImmediatePropagation(),Q.type==="pointerdown")js(),R.length&&(R=[],ot()),t.setPointerCapture(Q.pointerId),m.set(Q.pointerId,{x:le,y:he}),R=[],B={x:le,y:he,id:Q.pointerId,turned:!1},w=!1,m.size===2&&(B.distance=X());else if(Q.type==="pointermove"&&B&&m.has(Q.pointerId)){if(m.set(Q.pointerId,{x:le,y:he}),m.size>=2){let T=X();u.fov=H2(u.fov*(B.distance||T)/T,43,96),B.distance=T,w=!0,gt(!0);return}if(B.id!==Q.pointerId)return;let Ee=le-B.x,Se=he-B.y;if(!w&&Math.hypot(Ee,Se)<4)return;w=!0;let U=u.fov*Math.PI/180/Math.min(innerHeight,innerWidth*1.12);u.yaw+=Ee*U*1.22,u.pitch+=Se*U,B.x=le,B.y=he,gt(!0)}else if(Q.type==="pointerup"||Q.type==="pointercancel"){if(m.delete(Q.pointerId),!m.size&&B&&Q.type==="pointerup"&&!w){let Ee=Bx(le,he);Ee&&we(_(Math.round(Ee.x),Math.round(Ee.z)))}B=null,it()}}}function X(){let[Q,le]=m.values();return Math.max(3,Math.hypot(Q.x-le.x,Q.y-le.y))}for(let Q of["pointerdown","pointermove","pointerup","pointercancel"])t.addEventListener(Q,on,{capture:!0});t.addEventListener("wheel",Q=>{v&&(Q.stopImmediatePropagation(),Q.preventDefault(),u.fov=H2(u.fov+Q.deltaY*.035,43,96),gt(!0))},{capture:!0,passive:!1});function Ir(Q){if(!v&&!x)return;if(Q.key==="Escape"){if(Q.type!=="keydown"||Q.repeat||qe("#skybox").firstChild||qe("#hud").hidden)return;Q.stopImmediatePropagation(),v?ee():I();return}if(x){["Tab","Enter"," "].includes(Q.key)||Q.stopImmediatePropagation();return}if(Q.target.type==="range"&&Q.type==="keydown"&&!["a","s","d","w","q","e"].includes(Q.key.toLowerCase())||(Q.altKey||Q.ctrlKey||Q.metaKey)&&Q.type==="keydown")return;let le=Q.key.toLowerCase();if(le={arrowup:"w",arrowdown:"s",arrowleft:"left",arrowright:"right",q:"left",e:"right"}[le]||le,!["w","s","a","d","left","right","shift"].includes(le)){["+","-","=","h","r"].includes(le)&&Q.stopImmediatePropagation();return}Q.stopImmediatePropagation(),Q.preventDefault(),Q.type==="keydown"?h.add(le):h.delete(le)}return window.addEventListener("keydown",Ir,!0),window.addEventListener("keyup",Ir,!0),window.addEventListener("blur",()=>{Yn(),I()}),window.addEventListener("resize",()=>{v&&gt()}),o.querySelectorAll("[data-move]").forEach(Q=>{Q.onpointerdown=le=>{le.preventDefault(),Q.setPointerCapture(le.pointerId),p.set(le.pointerId,Q.dataset.move),Vn(.065)},Q.onpointerup=Q.onpointercancel=Q.onlostpointercapture=le=>p.delete(le.pointerId),Q.onclick=le=>{le.detail===0&&!le.pointerType&&(p.set(-1,Q.dataset.move),Vn(.15),p.clear())}}),{tick:Vn,cancel:I,startAt:(Q,le)=>z(_(Q,le)),get active(){return v},get picking(){return x}}}var V2=Fa+"island.v2",Vy=Fa+"local.v1";function c1(t){if(!t||typeof t.name!="string"||t.name.length>30||!Array.isArray(t.list)||![t.hour,t.minute].every(Number.isSafeInteger)||t.hour<0||t.hour>=24||t.minute<0||t.minute>=60)throw Error();let e=new Map,n=t.list.map(l=>{if(typeof l.id!="string"||!Object.hasOwn(Gn,l.id)||!Number.isInteger(l.r)||l.r<0||l.r>=4||gl(l,e)||e.has(Qr(l.x,l.z)))throw Error();let f={id:l.id,x:l.x,z:l.z,r:l.r};return a1(f,(u,h)=>e.set(Qr(u,h),f)),f}),{hour:i,minute:r}=t,a=["auto","fast","fixed"].includes(t.light)?t.light:t.light==="moon"||t.light==="sun"?"fixed":"auto";(t.light==="moon"||t.light==="sun")&&(i=t.light==="moon"?22:12,r=0);let s={list:n,hour:i,minute:r,light:a,name:t.name||"\u6674\u6E7E\u5C0F\u9547",sound:t.sound!==!1},o=t.view;return o&&[o.x,o.z,o.angle,o.pitch,o.span].every(Number.isFinite)&&Math.abs(o.x)<Number.MAX_SAFE_INTEGER&&Math.abs(o.z)<Number.MAX_SAFE_INTEGER&&o.pitch>=.42&&o.pitch<=1.27&&o.span>=4&&o.span<=39&&(s.view={x:o.x,z:o.z,angle:o.angle,pitch:o.pitch,span:o.span}),s}function G5(t){try{let e=localStorage.getItem(t);if(e)return c1(JSON.parse(e))}catch(e){console.warn("\u672A\u80FD\u8BFB\u53D6\u672C\u5730\u5B58\u6863",e)}return null}var Y5=()=>G5(V2)||null,d1=()=>G5(Vy);function W5(t,e){let n=[],i=t.x,r=t.z,a=()=>{for(;i!==e.x;)i+=Math.sign(e.x-i),n.push({x:i,z:r})},s=()=>{for(;r!==e.z;)r+=Math.sign(e.z-r),n.push({x:i,z:r})};return n.push({x:i,z:r}),Math.abs(e.x-t.x)>=Math.abs(e.z-t.z)?(a(),s()):(s(),a()),n}var O2={street:"./assets/icons/street.webp",lane:"./assets/icons/lane.webp",deck:"./assets/icons/deck.webp",h01:"./assets/icons/h01.webp",h02:"./assets/icons/h02.webp",h03:"./assets/icons/h03.webp",h04:"./assets/icons/h04.webp",h05:"./assets/icons/h05.webp",h06:"./assets/icons/h06.webp",h07:"./assets/icons/h07.webp",h08:"./assets/icons/h08.webp",h09:"./assets/icons/h09.webp",h10:"./assets/icons/h10.webp",h11:"./assets/icons/h11.webp",h12:"./assets/icons/h12.webp",h13:"./assets/icons/h13.webp",h14:"./assets/icons/h14.webp",h15:"./assets/icons/h15.webp",h16:"./assets/icons/h16.webp",h17:"./assets/icons/h17.webp",h18:"./assets/icons/h18.webp",h19:"./assets/icons/h19.webp",h20:"./assets/icons/h20.webp",h21:"./assets/icons/h21.webp",h22:"./assets/icons/h22.webp",h23:"./assets/icons/h23.webp",h24:"./assets/icons/h24.webp",h25:"./assets/icons/h25.webp",h26:"./assets/icons/h26.webp",h27:"./assets/icons/h27.webp",h28:"./assets/icons/h28.webp",h29:"./assets/icons/h29.webp",h30:"./assets/icons/h30.webp",h31:"./assets/icons/h31.webp",h32:"./assets/icons/h32.webp",bakery:"./assets/icons/bakery.webp",icecream:"./assets/icons/icecream.webp",cafe:"./assets/icons/cafe.webp",florist:"./assets/icons/florist.webp",books:"./assets/icons/books.webp",pizzeria:"./assets/icons/pizzeria.webp",diner:"./assets/icons/diner.webp",fishmarket:"./assets/icons/fishmarket.webp",boutique:"./assets/icons/boutique.webp",fruit:"./assets/icons/fruit.webp",musicshop:"./assets/icons/musicshop.webp",bikes:"./assets/icons/bikes.webp",sweets:"./assets/icons/sweets.webp",tea:"./assets/icons/tea.webp",toys:"./assets/icons/toys.webp",surf:"./assets/icons/surf.webp",hotel:"./assets/icons/hotel.webp",market:"./assets/icons/market.webp",lodge:"./assets/icons/lodge.webp",farmglass:"./assets/icons/farmglass.webp",barn:"./assets/icons/barn.webp",dairy:"./assets/icons/dairy.webp",orchard:"./assets/icons/orchard.webp",millhouse:"./assets/icons/millhouse.webp",vineyard:"./assets/icons/vineyard.webp",apiary:"./assets/icons/apiary.webp",hall:"./assets/icons/hall.webp",school:"./assets/icons/school.webp",fire:"./assets/icons/fire.webp",police:"./assets/icons/police.webp",hospital:"./assets/icons/hospital.webp",clinic:"./assets/icons/clinic.webp",library:"./assets/icons/library.webp",post:"./assets/icons/post.webp",kindergarten:"./assets/icons/kindergarten.webp",college:"./assets/icons/college.webp",museum:"./assets/icons/museum.webp",gallery:"./assets/icons/gallery.webp",theater:"./assets/icons/theater.webp",cinema:"./assets/icons/cinema.webp",music:"./assets/icons/music.webp",station:"./assets/icons/station.webp",bus:"./assets/icons/bus.webp",court:"./assets/icons/court.webp",bank:"./assets/icons/bank.webp",bath:"./assets/icons/bath.webp",pool:"./assets/icons/pool.webp",gym:"./assets/icons/gym.webp",waterworks:"./assets/icons/waterworks.webp",recycle:"./assets/icons/recycle.webp",power:"./assets/icons/power.webp",radio:"./assets/icons/radio.webp",oak:"./assets/icons/oak.webp",pine:"./assets/icons/pine.webp",cypress:"./assets/icons/cypress.webp",cherry:"./assets/icons/cherry.webp",flowers:"./assets/icons/flowers.webp",hedge:"./assets/icons/hedge.webp",lamp:"./assets/icons/lamp.webp",bench:"./assets/icons/bench.webp",arch:"./assets/icons/arch.webp",planter:"./assets/icons/planter.webp",row:"./assets/icons/row.webp",fountain:"./assets/icons/fountain.webp",park:"./assets/icons/park.webp",garden:"./assets/icons/garden.webp",playground:"./assets/icons/playground.webp",gazebo:"./assets/icons/gazebo.webp",statue:"./assets/icons/statue.webp",pond:"./assets/icons/pond.webp",wheat:"./assets/icons/wheat.webp",picnic:"./assets/icons/picnic.webp",piergarden:"./assets/icons/piergarden.webp",lighthouse:"./assets/icons/lighthouse.webp",ferris:"./assets/icons/ferris.webp",windmill:"./assets/icons/windmill.webp",castle:"./assets/icons/castle.webp",cathedral:"./assets/icons/cathedral.webp",colosseum:"./assets/icons/colosseum.webp",eiffel:"./assets/icons/eiffel.webp",pagoda:"./assets/icons/pagoda.webp",carousel:"./assets/icons/carousel.webp",observatory:"./assets/icons/observatory.webp",clocktower:"./assets/icons/clocktower.webp",triumph:"./assets/icons/triumph.webp",pyramid:"./assets/icons/pyramid.webp",temple:"./assets/icons/temple.webp",palace:"./assets/icons/palace.webp",greenhouse:"./assets/icons/greenhouse.webp",opera:"./assets/icons/opera.webp",arena:"./assets/icons/arena.webp",globe:"./assets/icons/globe.webp",balloon:"./assets/icons/balloon.webp",leaning:"./assets/icons/leaning.webp",sailtower:"./assets/icons/sailtower.webp",bay_spruce:"./assets/icons/bay_spruce.webp",bay_lichen:"./assets/icons/bay_lichen.webp",bay_fjords:"./assets/icons/bay_fjords.webp",bay_log:"./assets/icons/bay_log.webp",bay_stilts:"./assets/icons/bay_stilts.webp",bay_hutong:"./assets/icons/bay_hutong.webp",bay_lanterns:"./assets/icons/bay_lanterns.webp",bay_crane:"./assets/icons/bay_crane.webp",bay_bamboo:"./assets/icons/bay_bamboo.webp",bay_sloped:"./assets/icons/bay_sloped.webp",bay_aegean:"./assets/icons/bay_aegean.webp",bay_cliff:"./assets/icons/bay_cliff.webp",bay_riad:"./assets/icons/bay_riad.webp",bay_trulli:"./assets/icons/bay_trulli.webp",bay_hacienda:"./assets/icons/bay_hacienda.webp",bay_deco:"./assets/icons/bay_deco.webp",bay_helix:"./assets/icons/bay_helix.webp",bay_skywalk:"./assets/icons/bay_skywalk.webp",bay_terrace:"./assets/icons/bay_terrace.webp",bay_capsule:"./assets/icons/bay_capsule.webp",bay_acorn:"./assets/icons/bay_acorn.webp",bay_treeloft:"./assets/icons/bay_treeloft.webp",bay_honey:"./assets/icons/bay_honey.webp",bay_catloft:"./assets/icons/bay_catloft.webp",bay_shoe:"./assets/icons/bay_shoe.webp",bay_ramen:"./assets/icons/bay_ramen.webp",bay_boba:"./assets/icons/bay_boba.webp",bay_sushi:"./assets/icons/bay_sushi.webp",bay_tapas:"./assets/icons/bay_tapas.webp",bay_diner:"./assets/icons/bay_diner.webp",bay_glaze:"./assets/icons/bay_glaze.webp",bay_macaron:"./assets/icons/bay_macaron.webp",bay_cacao:"./assets/icons/bay_cacao.webp",bay_crepe:"./assets/icons/bay_crepe.webp",bay_melon:"./assets/icons/bay_melon.webp",bay_cuckoo:"./assets/icons/bay_cuckoo.webp",bay_pottery:"./assets/icons/bay_pottery.webp",bay_perfume:"./assets/icons/bay_perfume.webp",bay_camera:"./assets/icons/bay_camera.webp",bay_looms:"./assets/icons/bay_looms.webp",bay_musicbox:"./assets/icons/bay_musicbox.webp",bay_barber:"./assets/icons/bay_barber.webp",bay_pet:"./assets/icons/bay_pet.webp",bay_kite:"./assets/icons/bay_kite.webp",bay_lanes:"./assets/icons/bay_lanes.webp",bay_spice:"./assets/icons/bay_spice.webp",bay_boatshop:"./assets/icons/bay_boatshop.webp",bay_bloom:"./assets/icons/bay_bloom.webp",bay_camp:"./assets/icons/bay_camp.webp",bay_bathhotel:"./assets/icons/bay_bathhotel.webp",bay_cable:"./assets/icons/bay_cable.webp",bay_airport:"./assets/icons/bay_airport.webp",bay_tram:"./assets/icons/bay_tram.webp",bay_metro:"./assets/icons/bay_metro.webp",bay_charge:"./assets/icons/bay_charge.webp",bay_animal:"./assets/icons/bay_animal.webp",bay_dentist:"./assets/icons/bay_dentist.webp",bay_artschool:"./assets/icons/bay_artschool.webp",bay_robots:"./assets/icons/bay_robots.webp",bay_seaschool:"./assets/icons/bay_seaschool.webp",bay_tennis:"./assets/icons/bay_tennis.webp",bay_rinks:"./assets/icons/bay_rinks.webp",bay_boulder:"./assets/icons/bay_boulder.webp",bay_dive:"./assets/icons/bay_dive.webp",bay_dojo:"./assets/icons/bay_dojo.webp",bay_wind:"./assets/icons/bay_wind.webp",bay_tidal:"./assets/icons/bay_tidal.webp",bay_link:"./assets/icons/bay_link.webp",bay_desalt:"./assets/icons/bay_desalt.webp",bay_sorting:"./assets/icons/bay_sorting.webp",bay_shadow:"./assets/icons/bay_shadow.webp",bay_reef:"./assets/icons/bay_reef.webp",bay_weather:"./assets/icons/bay_weather.webp",bay_rescue:"./assets/icons/bay_rescue.webp",bay_nursery:"./assets/icons/bay_nursery.webp",bay_riverhall:"./assets/icons/bay_riverhall.webp",bay_drumgate:"./assets/icons/bay_drumgate.webp",bay_lotus:"./assets/icons/bay_lotus.webp",bay_palms:"./assets/icons/bay_palms.webp",bay_copperhall:"./assets/icons/bay_copperhall.webp",bay_aqua:"./assets/icons/bay_aqua.webp",bay_chairs:"./assets/icons/bay_chairs.webp",bay_galleon:"./assets/icons/bay_galleon.webp",bay_cups:"./assets/icons/bay_cups.webp",bay_circus:"./assets/icons/bay_circus.webp",bay_drop:"./assets/icons/bay_drop.webp",bay_airship:"./assets/icons/bay_airship.webp",bay_orbit:"./assets/icons/bay_orbit.webp",bay_atlas:"./assets/icons/bay_atlas.webp",bay_pearl:"./assets/icons/bay_pearl.webp",bay_crown:"./assets/icons/bay_crown.webp",bay_halo:"./assets/icons/bay_halo.webp",bay_sails:"./assets/icons/bay_sails.webp",bay_glacier:"./assets/icons/bay_glacier.webp",bay_organ:"./assets/icons/bay_organ.webp",bay_book:"./assets/icons/bay_book.webp",bay_canal:"./assets/icons/bay_canal.webp",bay_bridge:"./assets/icons/bay_bridge.webp",bay_luna:"./assets/icons/bay_luna.webp",bay_lotuslight:"./assets/icons/bay_lotuslight.webp",avenue:"./assets/icons/avenue.webp",brickwalk:"./assets/icons/brickwalk.webp",mosaic:"./assets/icons/mosaic.webp",starlane:"./assets/icons/starlane.webp",gingko:"./assets/icons/gingko.webp",redmaple:"./assets/icons/redmaple.webp",jacaranda:"./assets/icons/jacaranda.webp",cocopair:"./assets/icons/cocopair.webp",willow:"./assets/icons/willow.webp",sunflowers:"./assets/icons/sunflowers.webp",lavender:"./assets/icons/lavender.webp",hydrangea:"./assets/icons/hydrangea.webp",wisteria:"./assets/icons/wisteria.webp",glowbrook:"./assets/icons/glowbrook.webp",gaslamp:"./assets/icons/gaslamp.webp",swan:"./assets/icons/swan.webp",palacelamp:"./assets/icons/palacelamp.webp",pearls:"./assets/icons/pearls.webp",moonlamp:"./assets/icons/moonlamp.webp",lilylamp:"./assets/icons/lilylamp.webp",seaglass:"./assets/icons/seaglass.webp",bay_windchime:"./assets/icons/bay_windchime.webp",bay_lemonsoda:"./assets/icons/bay_lemonsoda.webp",bay_gullpost:"./assets/icons/bay_gullpost.webp",bay_tidalorrery:"./assets/icons/bay_tidalorrery.webp",link_wild_clinic:"./assets/icons/link_wild_clinic.webp",link_wild_meadow:"./assets/icons/link_wild_meadow.webp",link_wild_tidal:"./assets/icons/link_wild_tidal.webp",link_wild_surge:"./assets/icons/link_wild_surge.webp",link_wild_ember:"./assets/icons/link_wild_ember.webp",link_wild_glacier:"./assets/icons/link_wild_glacier.webp",link_wild_dream:"./assets/icons/link_wild_dream.webp",link_wild_stone:"./assets/icons/link_wild_stone.webp",link_wild_nest:"./assets/icons/link_wild_nest.webp",link_wild_shade:"./assets/icons/link_wild_shade.webp",link_wild_orchard:"./assets/icons/link_wild_orchard.webp",link_wild_egg:"./assets/icons/link_wild_egg.webp",link_wild_lab:"./assets/icons/link_wild_lab.webp",link_wild_mart:"./assets/icons/link_wild_mart.webp",link_wild_dojo:"./assets/icons/link_wild_dojo.webp",link_wild_park:"./assets/icons/link_wild_park.webp",link_wild_coral:"./assets/icons/link_wild_coral.webp",link_wild_rally:"./assets/icons/link_wild_rally.webp",link_wild_safari:"./assets/icons/link_wild_safari.webp",link_wild_breeze:"./assets/icons/link_wild_breeze.webp",link_wild_spring:"./assets/icons/link_wild_spring.webp",link_wild_express:"./assets/icons/link_wild_express.webp",link_wild_aura:"./assets/icons/link_wild_aura.webp",link_wild_festival:"./assets/icons/link_wild_festival.webp",link_wild_league:"./assets/icons/link_wild_league.webp",link_ki_tourney:"./assets/icons/link_ki_tourney.webp",link_ki_summit:"./assets/icons/link_ki_summit.webp",link_ki_turtle:"./assets/icons/link_ki_turtle.webp",link_ki_sacred:"./assets/icons/link_ki_sacred.webp",link_ki_pillar:"./assets/icons/link_ki_pillar.webp",link_ki_cloud:"./assets/icons/link_ki_cloud.webp",link_ki_bamboo:"./assets/icons/link_ki_bamboo.webp",link_ki_flame:"./assets/icons/link_ki_flame.webp",link_ki_gate:"./assets/icons/link_ki_gate.webp",link_ki_bell:"./assets/icons/link_ki_bell.webp",link_ki_serpent:"./assets/icons/link_ki_serpent.webp",link_ki_noodle:"./assets/icons/link_ki_noodle.webp",link_ki_hour:"./assets/icons/link_ki_hour.webp",link_ki_west:"./assets/icons/link_ki_west.webp",link_ki_gravity:"./assets/icons/link_ki_gravity.webp",link_ki_dome:"./assets/icons/link_ki_dome.webp",link_ki_shuttle:"./assets/icons/link_ki_shuttle.webp",link_ki_radar:"./assets/icons/link_ki_radar.webp",link_ki_monorail:"./assets/icons/link_ki_monorail.webp",link_ki_senzu:"./assets/icons/link_ki_senzu.webp",link_ki_fruit:"./assets/icons/link_ki_fruit.webp",link_ki_arena:"./assets/icons/link_ki_arena.webp",link_ki_desert:"./assets/icons/link_ki_desert.webp",link_ki_jade:"./assets/icons/link_ki_jade.webp",link_ki_wish:"./assets/icons/link_ki_wish.webp",link_hero_arc:"./assets/icons/link_hero_arc.webp",link_hero_web:"./assets/icons/link_hero_web.webp",link_hero_sanctum:"./assets/icons/link_hero_sanctum.webp",link_hero_shield:"./assets/icons/link_hero_shield.webp",link_hero_gamma:"./assets/icons/link_hero_gamma.webp",link_hero_bifrost:"./assets/icons/link_hero_bifrost.webp",link_hero_palace:"./assets/icons/link_hero_palace.webp",link_hero_storm:"./assets/icons/link_hero_storm.webp",link_hero_panther:"./assets/icons/link_hero_panther.webp",link_hero_quantum:"./assets/icons/link_hero_quantum.webp",link_hero_academy:"./assets/icons/link_hero_academy.webp",link_hero_optic:"./assets/icons/link_hero_optic.webp",link_hero_claw:"./assets/icons/link_hero_claw.webp",link_hero_portal:"./assets/icons/link_hero_portal.webp",link_hero_hovertower:"./assets/icons/link_hero_hovertower.webp",link_hero_orbit:"./assets/icons/link_hero_orbit.webp",link_hero_rescue:"./assets/icons/link_hero_rescue.webp",link_hero_wasp:"./assets/icons/link_hero_wasp.webp",link_hero_sea:"./assets/icons/link_hero_sea.webp",link_hero_press:"./assets/icons/link_hero_press.webp",link_hero_gauntlet:"./assets/icons/link_hero_gauntlet.webp",link_hero_redroom:"./assets/icons/link_hero_redroom.webp",link_hero_pump:"./assets/icons/link_hero_pump.webp",link_hero_signal:"./assets/icons/link_hero_signal.webp",link_hero_assemble:"./assets/icons/link_hero_assemble.webp",link_orbit_twin:"./assets/icons/link_orbit_twin.webp",link_orbit_market:"./assets/icons/link_orbit_market.webp",link_orbit_moisture:"./assets/icons/link_orbit_moisture.webp",link_orbit_cantina:"./assets/icons/link_orbit_cantina.webp",link_orbit_pit:"./assets/icons/link_orbit_pit.webp",link_orbit_junker:"./assets/icons/link_orbit_junker.webp",link_orbit_mesa:"./assets/icons/link_orbit_mesa.webp",link_orbit_canopy:"./assets/icons/link_orbit_canopy.webp",link_orbit_council:"./assets/icons/link_orbit_council.webp",link_orbit_order:"./assets/icons/link_orbit_order.webp",link_orbit_kyber:"./assets/icons/link_orbit_kyber.webp",link_orbit_imperial:"./assets/icons/link_orbit_imperial.webp",link_orbit_cloud:"./assets/icons/link_orbit_cloud.webp",link_orbit_tundra:"./assets/icons/link_orbit_tundra.webp",link_orbit_droid:"./assets/icons/link_orbit_droid.webp",link_orbit_fleet:"./assets/icons/link_orbit_fleet.webp",link_orbit_signal:"./assets/icons/link_orbit_signal.webp",link_orbit_relay:"./assets/icons/link_orbit_relay.webp",link_orbit_reactor:"./assets/icons/link_orbit_reactor.webp",link_orbit_moon:"./assets/icons/link_orbit_moon.webp",link_orbit_prism:"./assets/icons/link_orbit_prism.webp",link_orbit_ring:"./assets/icons/link_orbit_ring.webp",link_orbit_outpost:"./assets/icons/link_orbit_outpost.webp",link_orbit_royal:"./assets/icons/link_orbit_royal.webp",link_orbit_capital:"./assets/icons/link_orbit_capital.webp",link_realm_shire:"./assets/icons/link_realm_shire.webp",link_realm_orchard:"./assets/icons/link_realm_orchard.webp",link_realm_mill:"./assets/icons/link_realm_mill.webp",link_realm_inn:"./assets/icons/link_realm_inn.webp",link_realm_brew:"./assets/icons/link_realm_brew.webp",link_realm_haven:"./assets/icons/link_realm_haven.webp",link_realm_goldwood:"./assets/icons/link_realm_goldwood.webp",link_realm_swan:"./assets/icons/link_realm_swan.webp",link_realm_moon:"./assets/icons/link_realm_moon.webp",link_realm_grey:"./assets/icons/link_realm_grey.webp",link_realm_white:"./assets/icons/link_realm_white.webp",link_realm_mark:"./assets/icons/link_realm_mark.webp",link_realm_fort:"./assets/icons/link_realm_fort.webp",link_realm_watch:"./assets/icons/link_realm_watch.webp",link_realm_fire:"./assets/icons/link_realm_fire.webp",link_realm_gate:"./assets/icons/link_realm_gate.webp",link_realm_forge:"./assets/icons/link_realm_forge.webp",link_realm_treasure:"./assets/icons/link_realm_treasure.webp",link_realm_lake:"./assets/icons/link_realm_lake.webp",link_realm_isengard:"./assets/icons/link_realm_isengard.webp",link_realm_crater:"./assets/icons/link_realm_crater.webp",link_realm_veil:"./assets/icons/link_realm_veil.webp",link_realm_ranger:"./assets/icons/link_realm_ranger.webp",link_realm_rune:"./assets/icons/link_realm_rune.webp",link_realm_crown:"./assets/icons/link_realm_crown.webp",link_shinobi_leaf:"./assets/icons/link_shinobi_leaf.webp",link_shinobi_gate:"./assets/icons/link_shinobi_gate.webp",link_shinobi_ramen:"./assets/icons/link_shinobi_ramen.webp",link_shinobi_academy:"./assets/icons/link_shinobi_academy.webp",link_shinobi_scroll:"./assets/icons/link_shinobi_scroll.webp",link_shinobi_smith:"./assets/icons/link_shinobi_smith.webp",link_shinobi_exam:"./assets/icons/link_shinobi_exam.webp",link_shinobi_target:"./assets/icons/link_shinobi_target.webp",link_shinobi_sand:"./assets/icons/link_shinobi_sand.webp",link_shinobi_mist:"./assets/icons/link_shinobi_mist.webp",link_shinobi_cloud:"./assets/icons/link_shinobi_cloud.webp",link_shinobi_stone:"./assets/icons/link_shinobi_stone.webp",link_shinobi_rain:"./assets/icons/link_shinobi_rain.webp",link_shinobi_healer:"./assets/icons/link_shinobi_healer.webp",link_shinobi_tea:"./assets/icons/link_shinobi_tea.webp",link_shinobi_bath:"./assets/icons/link_shinobi_bath.webp",link_shinobi_fan:"./assets/icons/link_shinobi_fan.webp",link_shinobi_moon:"./assets/icons/link_shinobi_moon.webp",link_shinobi_summon:"./assets/icons/link_shinobi_summon.webp",link_shinobi_anbu:"./assets/icons/link_shinobi_anbu.webp",link_shinobi_bamboo:"./assets/icons/link_shinobi_bamboo.webp",link_shinobi_signal:"./assets/icons/link_shinobi_signal.webp",link_shinobi_forest:"./assets/icons/link_shinobi_forest.webp",link_shinobi_puppet:"./assets/icons/link_shinobi_puppet.webp",link_shinobi_kage:"./assets/icons/link_shinobi_kage.webp",link_nba_la:"./assets/icons/link_nba_la.webp",link_nba_boston:"./assets/icons/link_nba_boston.webp",link_nba_ny:"./assets/icons/link_nba_ny.webp",link_nba_bay:"./assets/icons/link_nba_bay.webp",link_nba_chicago:"./assets/icons/link_nba_chicago.webp",link_nba_miami:"./assets/icons/link_nba_miami.webp",link_nba_dallas:"./assets/icons/link_nba_dallas.webp",link_nba_houston:"./assets/icons/link_nba_houston.webp",link_nba_denver:"./assets/icons/link_nba_denver.webp",link_nba_phoenix:"./assets/icons/link_nba_phoenix.webp",link_nba_toronto:"./assets/icons/link_nba_toronto.webp",link_nba_brooklyn:"./assets/icons/link_nba_brooklyn.webp",link_nba_philly:"./assets/icons/link_nba_philly.webp",link_nba_atlanta:"./assets/icons/link_nba_atlanta.webp",link_nba_milwaukee:"./assets/icons/link_nba_milwaukee.webp",link_nba_portland:"./assets/icons/link_nba_portland.webp",link_nba_sac:"./assets/icons/link_nba_sac.webp",link_nba_indy:"./assets/icons/link_nba_indy.webp",link_nba_memphis:"./assets/icons/link_nba_memphis.webp",link_nba_orlando:"./assets/icons/link_nba_orlando.webp",link_nba_minn:"./assets/icons/link_nba_minn.webp",link_nba_okc:"./assets/icons/link_nba_okc.webp",link_nba_spurs:"./assets/icons/link_nba_spurs.webp",link_nba_utah:"./assets/icons/link_nba_utah.webp",link_nba_pacific:"./assets/icons/link_nba_pacific.webp"};var J5="./assets/cover.webp";var Q5="./assets/sunbay.mp3";var q5="sunbay.music.volume",bf=new Audio;bf.loop=!0;var Z5=!1,vl=30;try{let t=Number(localStorage.getItem(q5)??30);Number.isInteger(t)&&t>=0&&t<=100&&(vl=t)}catch{}function u1(){if(Z5=!0,bf.volume=vl/100,!vl||document.hidden){bf.pause();return}bf.src||(bf.src=Q5),bf.paused&&bf.play().catch(()=>{})}document.addEventListener("visibilitychange",()=>{Z5&&u1()});function j5(){return`<label class="musicLevel">\u80CC\u666F\u97F3\u4E50<input aria-label="\u80CC\u666F\u97F3\u4E50\u97F3\u91CF" type="range" min="0" max="100" value="${vl}"><output>${vl}%</output></label>`}function K5(){qe("#ui").addEventListener("input",t=>{if(t.target.matches(".musicLevel input")){vl=t.target.valueAsNumber,t.target.nextElementSibling.value=vl+"%";try{localStorage.setItem(q5,String(vl))}catch{}u1()}})}function e6(){qe("#hud").hidden=!0;let t=document.createElement("section");t.id="launch",t.setAttribute("aria-label","\u6674\u6E7E\u5C0F\u9547"),t.innerHTML=`<img alt="\u6674\u6E7E\u5C0F\u9547" src="${J5}">
 <div class="launchOptions">
 ${sn("new",Mn("Plus",26)+"\u65B0\u7684\u6E38\u620F","\u65B0\u7684\u6E38\u620F","begin")}
 ${sn("load",Mn("BookOpen",24)+"\u8F7D\u5165\u5B58\u6863","\u8F7D\u5165\u5B58\u6863","resume")}
 ${sn("settings",Mn("Settings",19)+"\u8BBE\u7F6E","\u8BBE\u7F6E","")}
 ${sn("help",Mn("HelpCircle",19)+"\u64CD\u4F5C\u6307\u5357","\u64CD\u4F5C\u6307\u5357","")}
 </div>`,qe("#modal").before(t)}var ts=qe("#game"),Ts=!!1,Vt=Y5(),_1=!!Vt;Vt??(Vt=Wm());var is,ai="",Zr="",ns=0,jr=null,Ks=0,rs=null,Hn=null,As=null,M1=!1,yf=[],ru=[],t6,p1=!0,a6=Fa+"graphics.pedestrians";try{qm(Number(localStorage.getItem(a6)??2))}catch{}var s6=Fa+"graphics.keepSharp";try{tm(localStorage.getItem(s6)!=="false")}catch{}var vf=(t,e,n)=>Math.max(e,Math.min(n,t)),Lr=(t,e=1550)=>{let n=qe("#toast");n.textContent=t,n.hidden=!1,clearTimeout(t6),t6=setTimeout(()=>n.hidden=!0,e)},Sl;function Uc(t=0){if(!(Vt.sound===!1||!window.AudioContext))try{Sl??(Sl=new AudioContext),Sl.state==="suspended"&&Sl.resume();for(let[e,n]of[[520],[590,790,990],[303,216],[784,988,1174,1568],[659,784,988,1175,988,784,880,988],[523,659,784,1047,1175,1047,784,659,523]][t].entries()){let i=Sl.createOscillator(),r=Sl.createGain(),a=Sl.currentTime+e*(t>=4?.154:.073);i.frequency.value=n,i.type="sine",r.gain.setValueAtTime(1e-4,a),r.gain.exponentialRampToValueAtTime(.042,a+.009),r.gain.exponentialRampToValueAtTime(1e-4,a+(t?.24:.113)),i.connect(r).connect(Sl.destination),i.start(a),i.stop(a+.3)}}catch{}}function Uo(){if(!Ts){Vt.view={...rn};try{localStorage.setItem(V2,JSON.stringify(Vt)),p1=!0}catch{p1&&Lr("\u6D4F\u89C8\u5668\u65E0\u6CD5\u5B58\u6863\uFF0C\u8BF7\u5728\u8BBE\u7F6E\u4E2D\u5BFC\u51FA\u8FDB\u5EA6",3200),p1=!1}}}function q2(){is=C5(Vt.list),Qm(Vt.list,is,ai==="move"?rs:null),o6(),Uo()}function o6(){qe("#townname").textContent=Vt.name,xf(Vt)}function Z2(t=[],e=[]){let n={add:t,remove:e};l6(n),yf.push(n),yf.length>70&&yf.shift(),ru=[],j2()}function l6(t,e=!1){let n=e?t.remove:t.add,i=new Set(e?t.add:t.remove);Vt.list=Vt.list.filter(r=>!i.has(r)).concat(n),q2()}function X2(t=!1){let e=t?ru:yf,n=t?yf:ru;if(!e.length)return;let i=e[e.length-1];to(),l6(i,!t),n.push(e.pop()),j2(),Lr(t?"\u5DF2\u91CD\u505A":"\u5DF2\u64A4\u9500")}function j2(){qe("#history").innerHTML=(yf.length?sn("undo",Mn("Undo2"),"\u64A4\u9500"):"")+(ru.length?sn("redo",Mn("Redo2"),"\u91CD\u505A"):"")}function Mf(t="",e=null,n=null){_h();let i=ai==="move";ai=t,jr=e,rs=n,Ks=n?.r||0,As=null,Zr=e?.cat||(ai==="erase"?"bulldoze":""),ts.classList.toggle("build",["erase","build","move"].includes(ai)),ko(),(i||t==="move")&&Qm(Vt.list,is,t==="move"?n:null),h1!==ts.classList.contains("build")&&(h1=!h1,Rx(+h1)),io()}var h1=!1;function to(){js(),Mf(),qe("#modal").innerHTML=""}var Ss=()=>jr?.cat==="road",f6=Cc.green.filter(t=>t.lamp),c6=Fa+"catalog.onlyLamps",Sf=!1,iu=!1;try{iu=localStorage.getItem(c6)==="true"}catch{}var d6=Fa+"catalog.crossover",v1={all:Cc.crossover};for(let t of Object.keys(Gh))v1[t]=Cc.crossover.filter(e=>e.theme===t);var kc="all";try{let t=localStorage.getItem(d6);Object.hasOwn(v1,t)&&(kc=t)}catch{}function no(){return Zr==="crossover"?"crossover."+kc:Zr==="green"&&iu?"lamps":Zr}function ou(){return Zr==="crossover"?v1[kc]:no()==="lamps"?f6:Cc[Zr]}function Xy(){return'<div class="themes" role="group" aria-label="\u8054\u52A8\u4E3B\u9898">'+Object.entries({all:"\u5168\u90E8",...Gh}).map(([e,n])=>`<button data-act="theme-${e}" aria-pressed="${kc===e}">${n}</button>`).join("")+"</div>"}function G2(t){Mf("shop"),Zr=t,Sf=!1,ns=gh(no(),ou()),io()}function $2(t){let e=ou(),n=Mh(no()),i=Math.ceil(e.length/n);ns=(t+i)%i,cm(no(),e[ns*n]),Sf=!1,io()}function io(){let t=qe("#tray");for(let e of document.querySelectorAll(".category"))e.classList.toggle("active",e.dataset.act===Zr);if(ai==="shop"&&Zr){let e=ou(),n=Mh(no()),i=Math.ceil(e.length/n);ns=vf(ns,0,i-1);let r=Array.from({length:n},(p,m)=>e[ns*n+m]);e.length<n&&(r=r.slice(0,e.length));let a=no()==="lamps",s=Zr==="green"?sn("lamps",a?"\u5168\u90E8\u7EFF\u5316":Mn("Lightbulb",15)+"\u8DEF\u706F "+f6.length,a?"\u67E5\u770B\u5168\u90E8\u7EFF\u5316":"\u53EA\u770B\u8DEF\u706F","lamps-btn"):"",o=i>1?sn("pages",ns+1+" / "+i,"\u9009\u62E9\u9875\u7801","count"):'<span class="count"></span>',l=Sf?'<div class="sheetpages">'+Array.from({length:i},(p,m)=>sn("sheet-"+m,m+1,"\u7B2C "+(m+1)+" \u9875",m===ns?"active":"")).join("")+"</div>":"",f=r.map(p=>p?`<button class="pick${p.id===$x(no())?" recent":""}" data-act="pick-${p.id}" title="${p.name} \xB7 ${p.w}\xD7${p.d}"><img draggable="false" alt="" src="${O2[p.id]}"><small class="footprint">${p.w}\xD7${p.d}</small><b>${p.name}</b></button>`:"<div></div>").join(""),u=sn("prev",Mn("ChevronLeft",28,3),"\u4E0A\u4E00\u9875","pagebtn"),h=sn("next",Mn("ChevronRight",28,3),"\u4E0B\u4E00\u9875","pagebtn");t.innerHTML=`<div class="tray"><div class="heading">${a?"\u8DEF\u706F":Ec[Zr]}<small>\u5171 ${e.length} \u79CD</small>${s}${Zr==="crossover"?Xy():""}${o}${f1}</div>${l}<div class="picker" ${Sf?"hidden":""}>${i>1?u:""}<div class="page">${f}</div>${i>1?h:""}</div></div>`}else if(ai==="erase")t.innerHTML='<div class="tabrow"><div class="label"><b>\u62C6\u9664\u6A21\u5F0F</b><span>\u70B9\u51FB\u5EFA\u7B51\u3001\u9053\u8DEF\u6216\u7EFF\u5316\u5373\u53EF\u79FB\u9664</span></div>'+sn("done","\u5B8C\u6210","\u9000\u51FA\u62C6\u9664","primary")+"</div>";else if(jr){let e=jr,[n,i]=Ro(e,Ks),r=ai==="inspect",a=ai==="move",s=r?(Gh[e.theme]||Ec[e.cat])+" \xB7 "+n+"\xD7"+i:a?"\u9009\u62E9\u65B0\u4F4D\u7F6E \xB7 "+n+"\xD7"+i:Ss()?"\u6309\u4F4F\u62D6\u52A8\u94FA\u8DEF\uFF0C\u8DE8\u6C34\u81EA\u52A8\u67B6\u6865":"\u9009\u62E9\u7A7A\u5730 \xB7 "+n+"\xD7"+i,o=Ss()?"":sn("turn",Mn("RotateCw",19)+"<em>\u65CB\u8F6C</em>","\u65CB\u8F6C R","action"),l=r?sn("move",Mn("Move",18)+"<em>\u642C\u8FC1</em>","\u642C\u8FC1","action")+sn("delete",Mn("Trash2",18)+"<em>\u62C6\u9664</em>","\u62C6\u9664","danger"):"",f=As&&!r&&!Ss()?sn("solid",Mn("Check",20)+"\u653E\u7F6E","\u786E\u8BA4\u653E\u7F6E","primary"):"";t.innerHTML=`<div class="tabrow"><img src="${O2[e.id]}" alt=""><div class="label"><b>${a?"\u642C\u8FC1 \xB7 ":""}${e.name}</b><span>${s}</span></div>${o+l+f+f1}</div>`}else t.innerHTML=""}var au=new vi;oa.add(au);var u6=new zi(1,1).rotateX(-Vs),Gy=new ad(u6),h6=["#62fd98","#ff6750","#ffe25b"].map((t,e)=>new ta({color:t,transparent:!0,opacity:e===2?.26:.52,depthTest:!1,depthWrite:!1})),Yy=h6.map(t=>new Wf({color:t.color,transparent:!0,depthTest:!1,depthWrite:!1})),Tl=null,Y2="",z2=new Map;function Wy(t){if(!z2.has(t)){let e=t.clone();e.uniforms=t.uniforms,e.depthTest=!0,e.depthFunc=po,e.uniforms={...t.uniforms,preview:{value:1}},e.vertexShader=e.vertexShader.replace("gl_Position=projectionMatrix*viewMatrix*p;","gl_Position=projectionMatrix*viewMatrix*p; gl_Position.z-=.085;"),e.fragmentShader=e.fragmentShader.replace("gl_FragColor=vec4(c,1.);","gl_FragColor=vec4(mix(c,vec3(.89,1.,.89),.12),1.);"),z2.set(t,e)}return z2.get(t)}function ko(){Y2="",au.clear()}function m1(t,e){let[n,i]=Ro(Gn[t.id],t.r),r=new An(u6,h6[e]);r.position.set(t.x+(n-1)/2,.043,t.z+(i-1)/2),r.scale.set(n*.995,1,i*.995),r.renderOrder=6,au.add(r);let a=new td(Gy,Yy[e]);a.position.copy(r.position),a.scale.copy(r.scale),a.renderOrder=7,au.add(a)}function W2(t,e){let n=new cd;n.setFromCamera(new cn(t/innerWidth*2-1,1-e/innerHeight*2),Or);let r=n.intersectObjects(Array.from(Jm.values()),!1)[0]?.object.userData.p;if(!r){let a=Ao(t,e);r=is.get(Qr(Math.round(a.x),Math.round(a.z)))}return r}function K2(t,e){let n=Ao(t,e),[i,r]=jr?Ro(jr,Ks):[1,1];return{x:Math.round(n.x-(i-1)*.5),z:Math.round(n.z-(r-1)*.5),id:jr?.id,r:Ks}}function p6(t){return(Hn?.road?W5(Hn.p,t):[t]).map(({x:e,z:n})=>({x:e,z:n,r:0,id:jr.id}))}function su(t,e){if(ai==="erase"){let r=W2(t,e);ko(),r&&m1(r,1);return}if(!["build","move"].includes(ai))return;let n=K2(t,e),i=[n.x,n.z,n.id,n.r,Hn?.p.x,Hn?.p.z].join(".");if(i!==Y2)if(ko(),Y2=i,Ss()&&ai==="build")for(let r of p6(n))m1(r,gl(r,is)?1:0);else{let r=gl(n,is,rs);m1(n,r?1:0),(!Tl||Tl.userData.id!==jr.id)&&(Tl=hh(jr,Ss()?5:0),Tl.userData.id=jr.id,Tl.traverse(o=>{o.isMesh&&(o.material=Wy(o.material))}));let[a,s]=Ro(jr,Ks);Tl.position.set(n.x+(a-1)/2,.08,n.z+(s-1)/2),Tl.rotation.y=Vs*Ks,r||au.add(Tl)}}function m6(t){Mf("inspect",Gn[t.id],t),m1(t,2),Vx(t.id,Jm.get(t),Uc)}function x6(t){t&&(ai!=="erase"&&to(),Z2([],[t]),ko(),Uc(2),Lr("\u5DF2\u62C6\u9664 "+Gn[t.id].name))}function J2(t,e){let n=ai==="move",i=K2(t,e),r=[],a=[];if(Ss()&&!n){for(let s of p6(i)){let o=gl(s,is);if(o){Lr(o+"\uFF0C\u8BF7\u6362\u4E00\u6761\u8DEF\u7EBF");return}let l=is.get(Qr(s.x,s.z));l?.id!==s.id&&(l&&a.push(l),r.push(s))}if(!r.length){Lr("\u8FD9\u91CC\u5DF2\u94FA\u597D\u9053\u8DEF");return}}else{let s=gl(i,is,rs);if(s){Lr(s);return}let o=is.get(Qr(i.x,i.z));if(n&&o&&o!==rs&&Ss()){Lr("\u8FD9\u91CC\u5DF2\u6709\u9053\u8DEF");return}n&&a.push(rs),r.push(i)}Z2(r,a),ko(),Uc(1),Lr((n?"\u5DF2\u642C\u8FC1 ":Ss()?"\u5DF2\u94FA\u8BBE "+r.length+" \u683C":"\u5DF2\u5EFA\u9020 ")+jr.name),n?to():As&&(As=null,io())}function b6(){if(!(!jr||Ss()))if(Ks=(Ks+1)%4,ai==="inspect"){let t={...rs,r:Ks};if(gl(t,is,rs)){Ks=rs.r,Lr("\u65CB\u8F6C\u7A7A\u95F4\u4E0D\u8DB3\uFF0C\u8BF7\u5148\u642C\u8FC1");return}Z2([t],[rs]),m6(t),Uc(1)}else io(),ko(),g1&&su(...g1)}var qr=(t,e,n,i="action")=>sn(t,(n?Mn(n,18):"")+e,e,i),eo=(...t)=>'<div class="row">'+t.join("")+"</div>",ys=(t,e)=>'<div class="stat"><span>'+t+"</span><b>"+e+"</b></div>",vs=t=>"<p>"+t+"</p>";function lu(t,e){qe("#modal").innerHTML=`<div class="panel" role="dialog" aria-label="${t}"><div class="heading">${t}${f1}</div>${e}</div>`}function Jy(){lu("\u8F7D\u5165\u5B58\u6863",(_1?'<p id="savedTown"></p>'+eo(qr("continue","\u7EE7\u7EED\u6E38\u620F","Play","primary")):vs("\u5F53\u524D\u6D4F\u89C8\u5668\u8FD8\u6CA1\u6709\u81EA\u52A8\u5B58\u6863\u3002"))+eo(qr("import","\u4ECE JSON \u6587\u4EF6\u8F7D\u5165","Upload","subtle"))+(d1()?eo(qr("previous","\u8F7D\u5165\u65E7\u7248\u5E03\u5C40","RotateCw","subtle")):"")),_1&&(qe("#savedTown").textContent=Vt.name+" \xB7 "+k2(Vt)+" \xB7 "+Vt.list.length+" \u4E2A\u653E\u7F6E\u9879")}function n6(){lu("\u5C0F\u9547\u8BBE\u7F6E",j5()+eo(qr("help","\u64CD\u4F5C\u6307\u5357","HelpCircle","subtle"),qr("audio",Vt.sound===!1?"\u97F3\u6548\u5DF2\u5173":"\u97F3\u6548\u5DF2\u5F00",Vt.sound===!1?"VolumeOff":"Volume2","subtle"))+(Ts?"":eo(qr("clock","\u65F6\u95F4\u4E0E\u5149\u7167","Sun"),qr("blank","\u65B0\u5EFA\u7A7A\u5730","TreePine","subtle")))+`<button class="clarity" data-act="clarity" role="switch" aria-checked="${To}" aria-label="\u62D6\u52A8\u65F6\u4FDD\u6301\u9AD8\u6E05" aria-describedby="clarityTip">
   <span>\u62D6\u52A8\u65F6\u4FDD\u6301\u9AD8\u6E05<small id="clarityTip">\u5E73\u79FB\u3001\u7F29\u653E\u548C\u65CB\u8F6C\u65F6\u4FDD\u6301\u539F\u753B\u8D28\u3002\u82E5\u6709\u5361\u987F\uFF0C\u53EF\u5173\u95ED\u6B64\u9879\u3002</small></span>
   <span class="track" aria-hidden="true"><span>\u5F00</span><span>\u5173</span></span>
 </button><section class="crowd" role="group" aria-label="\u52A8\u6001\u884C\u4EBA">
   <b>\u52A8\u6001\u884C\u4EBA</b><small id="crowdTip">\u94FA\u4E24\u683C\u76F8\u8FDE\u7684\u9053\u8DEF\uFF0C\u884C\u4EBA\u5C31\u4F1A\u51FA\u73B0\u3002</small>
   <div>${["\u5173\u95ED","\u7A00\u758F","\u6807\u51C6","\u70ED\u95F9"].map((t,e)=>'<button aria-pressed="'+(e===pf)+'" data-act="crowd-'+e+'">'+t+"</button>").join("")}</div>
 </section>`+(Ts?"":"<hr>"+ys("\u5C0F\u9547\u5B58\u6863",p1?"\u5DF2\u5728\u672C\u673A\u81EA\u52A8\u4FDD\u5B58":"\u81EA\u52A8\u4FDD\u5B58\u4E0D\u53EF\u7528")+eo(qr("export","\u5BFC\u51FA\u5B58\u6863","Download","subtle"),qr("import","\u5BFC\u5165\u5B58\u6863","Upload","subtle"))+(d1()?eo(qr("previous","\u8F7D\u5165\u65E7\u7248\u5E03\u5C40","RotateCw","subtle")):"")+vs("\u81EA\u52A8\u5B58\u6863\u53EA\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u4E2D\u3002\u66F4\u6362\u8BBE\u5907\u6216\u6D4F\u89C8\u5668\u524D\uFF0C\u8BF7\u5148\u5BFC\u51FA\u5B58\u6863\u3002")))}function Qy(){lu("\u64CD\u4F5C\u6307\u5357",ys("\u79FB\u52A8\u89C6\u89D2","\u62D6\u52A8\u5730\u56FE / WASD")+ys("\u7F29\u653E","\u6EDA\u8F6E / \u53CC\u6307\u7F29\u653E")+ys("\u65CB\u8F6C\u89C6\u89D2","Q\u3001E / \u53F3\u952E\u62D6\u52A8")+ys("\u5EFA\u7B51\u64CD\u4F5C","\u70B9\u51FB\u5DF2\u5EFA\u9020\u7684\u5EFA\u7B51")+ys("\u65CB\u8F6C\u5EFA\u7B51","\u6309 R \u6216\u70B9\u51FB\u65CB\u8F6C")+ys("\u64A4\u9500\u64CD\u4F5C","Ctrl + Z")+ys("\u53D6\u6D88\u9009\u62E9","Esc / \u53F3\u952E")+vs("\u5C06\u53F3\u4FA7\u5C0F\u4EBA\u62D6\u5230\u9AD8\u4EAE\u7684\u9053\u8DEF\u6216\u6865\u9762\u4E0A\uFF0C\u6216\u5148\u70B9\u5C0F\u4EBA\u518D\u70B9\u9053\u8DEF\u3002\u8FDB\u5165\u8857\u666F\u540E\u62D6\u52A8\u73AF\u987E\uFF0C\u70B9\u51FB\u8DEF\u9762\u6216\u5C0F\u5730\u56FE\u4E0A\u7684\u9053\u8DEF\u81EA\u52A8\u884C\u8D70\uFF0C\u4E5F\u53EF\u4EE5\u7528 WASD \u79FB\u52A8\uFF0C\u65B9\u5411\u952E\u5DE6\u53F3\u8F6C\u8EAB\u3002\u6309 Esc \u6216\u70B9\u5DE6\u4E0A\u89D2\u8FD4\u56DE\u3002")+vs("\u300C\u8054\u52A8\u300D\u6536\u5F55 175 \u680B\u4E3B\u9898\u5EFA\u7B51\uFF0C\u70B9\u4E3B\u9898\u540D\u53EF\u5355\u72EC\u6D4F\u89C8\u3002\u5404\u5206\u7C7B\u5206\u522B\u8BB0\u4F4F\u4E0A\u6B21\u6D4F\u89C8\u7684\u9875\u7801\u3002\u70B9\u9875\u7801\u53EF\u4EE5\u76F4\u63A5\u8DF3\u9875\u3002\u8BD5\u7740\u70B9\u4E00\u4E0B\u5EFA\u597D\u7684\u516B\u97F3\u76D2\u7434\u884C\uFF0C\u542C\u542C\u5B83\u7684\u56DE\u5E94\u3002")+vs("\u70B9\u51FB\u5E95\u90E8\u5206\u7C7B\u6311\u9009\u5EFA\u7B51\u3002\u7EFF\u8272\u533A\u57DF\u53EF\u4EE5\u653E\u7F6E\uFF0C\u7EA2\u8272\u533A\u57DF\u5DF2\u88AB\u5360\u7528\u6216\u8D85\u51FA\u9646\u5730\u3002\u624B\u673A\u4E0A\u5148\u70B9\u9009\u5730\u5757\uFF0C\u518D\u70B9\u300C\u653E\u7F6E\u300D\u3002")+vs("\u884C\u4EBA\u4F1A\u6CBF\u76F8\u8FDE\u7684\u9053\u8DEF\u548C\u6865\u9762\u6563\u6B65\u3002\u6253\u5F00\u8BBE\u7F6E\u53EF\u8C03\u8282\u4EBA\u6D41\u5BC6\u5EA6\uFF0C\u9009\u62E9\u300C\u5173\u95ED\u300D\u53EF\u9690\u85CF\u884C\u4EBA\u3002")+vs("\u5728\u300C\u7EFF\u5316\u300D\u91CC\u70B9\u300C\u8DEF\u706F\u300D\u53EF\u67E5\u770B 8 \u79CD\u706F\u3002\u65E5\u843D\u540E\u8DEF\u706F\u4F1A\u9010\u6E10\u4EAE\u8D77\u3002\u70B9\u53F3\u4E0A\u89D2\u65F6\u949F\uFF0C\u62D6\u52A8\u300C\u8DEF\u706F\u4EAE\u5EA6\u300D\u8C03\u8282\u591C\u666F\u3002")+vs("\u9009\u62E9\u9053\u8DEF\u540E\u6309\u4F4F\u62D6\u52A8\uFF0C\u53EF\u4EE5\u4E00\u6B21\u94FA\u597D\u591A\u683C\uFF0C\u7ECF\u8FC7\u6CB3\u6D41\u4F1A\u81EA\u52A8\u5EFA\u6865\u3002\u4FEE\u8DEF\u65F6\u53EF\u7528\u53F3\u952E\u6216\u53CC\u6307\u79FB\u52A8\u5730\u56FE\u3002")+eo(Ts?qr("close","\u8FD4\u56DE\u4E3B\u83DC\u5355","ChevronLeft"):qr("settings","\u8FD4\u56DE\u8BBE\u7F6E","ChevronLeft")))}function _6(t,e){let n=document.createElement("a");n.download=e,n.href=t,document.body.append(n),n.click(),n.remove()}function qy(t,e,n){let i=URL.createObjectURL(new Blob([t],{type:e}));_6(i,n),setTimeout(()=>URL.revokeObjectURL(i),5e3)}var gf=null;function x1(t){if(t==="imported"&&Ts&&!_1){b1(gf);return}lu(t==="imported"?"\u5BFC\u5165\u5C0F\u9547":"\u521B\u5EFA\u7A7A\u767D\u5C0F\u9547",vs(t==="imported"?"\u8F7D\u5165\u9009\u4E2D\u7684\u5B58\u6863\u5C06\u8986\u76D6\u73B0\u5728\u7684\u5C0F\u9547\u3002":"\u65B0\u5EFA\u7A7A\u5730\u5C06\u6E05\u7A7A\u5F53\u524D\u5E03\u5C40\u3002\u6B64\u64CD\u4F5C\u65E0\u6CD5\u64A4\u9500\u3002")+vs("\u60F3\u4FDD\u7559\u73B0\u5728\u7684\u5C0F\u9547\uFF0C\u53EF\u4EE5\u5148\u5BFC\u51FA\u4E00\u4EFD\u5B58\u6863\u3002")+eo(qr("export","\u5148\u5BFC\u51FA\u5B58\u6863","Download","subtle"),qr("confirm-"+t,"\u786E\u8BA4\u66FF\u6362","Check","danger")))}function b1(t){Ts&&(Ts=!1,qe("#launch").remove(),qe("#hud").hidden=!1),gf=null,to(),Vt=t,yf=[],ru=[],j2(),M6(),F2(Vt),q2(),Lr("\u5C0F\u9547\u5DF2\u51C6\u5907\u597D")}function tu(t){if(!t||(Fc.picking&&Fc.cancel(),!["clock","exitClock","time","cycle"].includes(t.split("-")[0])&&qe("#skybox").firstChild&&js(),Ts&&qe("#modal").firstChild&&["new","load"].includes(t)))return;if(u1(),t!=="audio"&&Uc(),Object.hasOwn(Ec,t)){if(Zr===t&&["shop","erase"].includes(ai)){to();return}t==="bulldoze"?Mf("erase"):G2(t);return}let[e,n]=t.split("-");switch(e){case"close":case"done":qe("#modal").innerHTML?(qe("#modal").innerHTML="",gf=null):to();break;case"pick":cm(no(),Gn[n],!0),Mf("build",Gn[n]);break;case"turn":b6();break;case"prev":$2(ns-1);break;case"next":$2(ns+1);break;case"theme":if(Zr!=="crossover"||!Object.hasOwn(v1,n))return;kc=n;try{localStorage.setItem(d6,kc)}catch{}G2("crossover");break;case"lamps":iu=!iu;try{localStorage.setItem(c6,String(iu))}catch{}Sf=!1,ns=gh(no(),ou()),io();break;case"pages":Sf=!Sf,io();break;case"sheet":$2(Number(n));break;case"move":Mf("move",jr,rs);break;case"delete":x6(rs);break;case"solid":As&&J2(...As);break;case"undo":X2();break;case"redo":X2(!0);break;case"orbit":g6(Vs);break;case"origin":e3();break;case"plus":Ic(.8);break;case"minus":Ic(1.25);break;case"clock":qe("#modal").innerHTML&&(qe("#modal").innerHTML=""),qe("#skybox").firstChild||Mf(),V5(Vt,Uo);break;case"exitClock":js();break;case"time":B2(Vt,Number(n)),Uo();break;case"cycle":Vt.light=n,xf(Vt),Uo();break;case"new":_1?x1("blank"):b1(Vt);break;case"load":Jy();break;case"continue":b1(Vt);break;case"settings":n6();break;case"crowd":qm(Number(n)),document.querySelectorAll(".crowd button").forEach((i,r)=>i.setAttribute("aria-pressed",String(r===pf)));try{localStorage.setItem(a6,String(pf))}catch{Lr("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u4FDD\u5B58\u884C\u4EBA\u8BBE\u7F6E\uFF0C\u672C\u6B21\u6E38\u73A9\u4ECD\u7136\u6709\u6548")}break;case"clarity":tm(!To),qe(".clarity").setAttribute("aria-checked",String(To));try{localStorage.setItem(s6,String(To))}catch{Lr("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u4FDD\u5B58\u753B\u8D28\u8BBE\u7F6E\uFF0C\u672C\u6B21\u6E38\u73A9\u4ECD\u7136\u6709\u6548")}break;case"town":{let i={road:0,green:0,build:0};for(let r of Vt.list){let a=Gn[r.id].cat;i[a==="road"||a==="green"?a:"build"]++}lu("\u5C0F\u9547\u4FE1\u606F",ys("\u5EFA\u7B51",l1(i.build)+" \u680B")+ys("\u7EFF\u5316\u4E0E\u666F\u89C2",l1(i.green)+" \u5904")+ys("\u9053\u8DEF",l1(i.road)+" \u683C")+vs("\u5C0F\u9547\u540D\u79F0")+'<input id="name" maxlength="10" aria-label="\u5C0F\u9547\u540D\u79F0">'+eo(qr("rename","\u4FDD\u5B58\u540D\u79F0","Check","primary"))),qe("#name").value=Vt.name,qe("#name").select();break}case"rename":{let i=qe("#name").value.trim();if(!i){Lr("\u8BF7\u8F93\u5165\u5C0F\u9547\u540D\u79F0");return}Vt.name=i,Uo(),o6(),tu("close");break}case"audio":Vt.sound=Vt.sound===!1,Uc(),Uo(),n6();break;case"help":Qy();break;case"photo":to(),M1=!0,qe("#hud").hidden=!0,qe("#capture").hidden=!1;break;case"photoexit":M1=!1,qe("#hud").hidden=!1,qe("#capture").hidden=!0;break;case"shot":om(),_6(ts.toDataURL("image/png"),Vt.name+"-"+k2(Vt).replace(":","-")+".png");break;case"export":qy(JSON.stringify(Vt),"application/json",Vt.name+"-\u5B58\u6863.json");break;case"import":qe("#file").click();break;case"blank":x1(e);break;case"previous":gf=d1(),gf?x1("imported"):Lr("\u627E\u4E0D\u5230\u65E7\u7248\u5B58\u6863");break;case"confirm":b1(n==="imported"?gf:{...Wm(),sound:Vt.sound});break}}function M6(){Vt.view?(Object.assign(rn,Vt.view),Tf()):e3()}function e3(){let t=Vt.list[0],e=t&&!Vt.list.some(n=>Math.abs(n.x)<7&&Math.abs(n.z)<7)?t:{x:0,z:0};Object.assign(rn,{x:e.x,z:e.z+.54,angle:.641,pitch:.69,span:innerWidth<innerHeight?Math.min(19,11.8*innerHeight/innerWidth):13.3}),Tf()}function Tf(t=!1){rn.x=vf(rn.x,-24,24),rn.z=vf(rn.z,-25,13),rn.span=vf(rn.span,4,39),xh(t),As&&(As=null,io()),ai!=="inspect"&&ko()}function Ic(t,e=innerWidth/2,n=innerHeight/2,i=!1){let r=Ao(e,n);rn.span=vf(rn.span*t,4,39),xh(i);let a=Ao(e,n);rn.x+=r.x-a.x,rn.z+=r.z-a.z,Tf(i)}function g6(t){rn.angle+=t,Tf()}var g1=null,Al=new Map,_f=null,y1=!1;function Zy(t){if(qe("#skybox").firstChild&&js(),t.button>2)return;Al.size||(y1=!1),ts.setPointerCapture(t.pointerId);let e=t.clientX,n=t.clientY;if(Al.set(t.pointerId,{x:e,y:n}),Al.size>1){Hn=null,y1=!0,_f=y6();return}let i=t.button===0&&ai==="build"&&Ss();Hn={x:e,y:n,oldX:e,oldY:n,road:i,p:K2(e,n),moved:!1,button:t.button,mode:ai},i&&su(e,n)}function y6(){let[t,e]=Al.values();return{d:Math.max(3,Math.hypot(t.x-e.x,t.y-e.y)),x:(t.x+e.x)/2,y:(t.y+e.y)/2}}function Q2(t,e,n,i){let r=Ao(n,i),a=Ao(t,e);rn.x+=r.x-a.x,rn.z+=r.z-a.z,Tf(!0)}function jy(t){let e=t.clientX,n=t.clientY;if(g1=[e,n],Al.has(t.pointerId)&&Al.set(t.pointerId,{x:e,y:n}),Al.size>=2){let i=y6();_f&&(Ic(_f.d/i.d,i.x,i.y,!0),Q2(i.x,i.y,_f.x,_f.y)),_f=i;return}if(!Hn){t.pointerType!=="touch"&&!y1&&su(e,n);return}if(Math.hypot(e-Hn.x,n-Hn.y)>5&&(Hn.moved=!0),Hn.road){su(e,n);return}Hn.moved&&(Hn.button===2&&ai!=="build"?(rn.angle-=(e-Hn.oldX)*.007,rn.pitch=vf(rn.pitch+(n-Hn.oldY)*.005,.42,1.27),Tf(!0)):Q2(e,n,Hn.oldX,Hn.oldY),Hn.oldX=e,Hn.oldY=n)}function i6(t){if(Al.delete(t.pointerId),y1||t.type==="pointercancel"||!Hn||Hn.mode!==ai){Hn=null,_f=null;return}let{clientX:e,clientY:n}=t;if(Hn.button===2&&!Hn.moved)to();else if(Hn.button===0&&!M1){if(Hn.road)J2(e,n),ko();else if(!Hn.moved)if(ai==="erase")x6(W2(e,n));else if(ai==="move"||ai==="build")t.pointerType==="touch"&&!Ss()?(As=[e,n],g1=As,su(e,n),io()):J2(e,n);else{let i=W2(e,n);i?m6(i):to()}}Hn=null}function Ky(){qe("#ui").addEventListener("click",t=>{let e=t.target.closest("button[data-act]");e?tu(e.dataset.act):t.target===qe("#modal")&&tu("close")}),qe("#file").onchange=async t=>{let e=t.target.files[0];if(e){try{gf=c1(JSON.parse(await e.text())),x1("imported")}catch{Lr("\u65E0\u6CD5\u8BFB\u53D6\u8FD9\u4EFD\u5B58\u6863\uFF0C\u8BF7\u68C0\u67E5\u6587\u4EF6")}t.target.value=""}},ts.oncontextmenu=t=>t.preventDefault(),ts.addEventListener("pointerdown",Zy),ts.addEventListener("pointermove",jy),ts.addEventListener("pointerup",i6),ts.addEventListener("pointercancel",i6),ts.addEventListener("pointerleave",()=>{!Hn&&!As&&ai!=="inspect"&&ko()}),ts.addEventListener("wheel",t=>{t.preventDefault(),Ic(Math.exp(vf(t.deltaY,-180,180)*.00113),t.clientX,t.clientY,!0)},{passive:!1}),window.addEventListener("resize",()=>{ai==="shop"&&Zr&&(ns=gh(no(),ou())),io(),Tf()}),window.addEventListener("keydown",t=>{if(t.key==="Escape"){tu(M1?"photoexit":qe("#skybox").firstChild?"exitClock":"close");return}if(Ts||t.target.type==="range"||Fc.active||Fc.picking)return;if(qe("#modal").innerHTML){t.key==="Enter"&&qe("#name")&&!t.isComposing&&tu("rename");return}let e=t.key.toLowerCase();if((t.ctrlKey||t.metaKey)&&e==="z"){t.preventDefault(),X2(t.shiftKey);return}if(!(t.ctrlKey||t.metaKey||t.altKey)&&(e==="r"&&b6(),(e==="q"||e==="e")&&g6(e==="q"?-Vs:Vs),(e==="+"||e==="=")&&Ic(.86),e==="-"&&Ic(1.17),e==="h"&&e3(),["a","d","s","w"].includes(e))){let n=innerHeight*.09;Q2(e==="a"?n:e==="d"?-n:0,e==="w"?n:e==="s"?-n:0,0,0)}}),window.addEventListener("pagehide",Uo),document.addEventListener("visibilitychange",()=>{document.hidden&&Uo(),nu=0})}var nu=0,r6=3.8;function v6(t){if(requestAnimationFrame(v6),Ts||document.hidden||t-nu<(Oa?50:15))return;let e=nu?Math.min(.5,(t-nu)/1e3):0;nu=t,r6+=e,N5(Vt,e,Uo),P5(r6,e),fm(e),Fc.tick(e),om()}U5();qe("#boot")?.remove();var Fc=X5({canvas:ts,getTown:()=>Vt,getBoard:()=>is,prepare:to,say:Lr,openRoads:()=>G2("road")});Ky();Ts?(K5(),e6()):(M6(),F2(Vt),q2());!1;requestAnimationFrame(v6);})();
