(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(o){if(o.ep)return;o.ep=!0;const s=e(o);fetch(o.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Wl="172",qo={ROTATE:0,DOLLY:1,PAN:2},Ho={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Od=0,hc=1,Bd=2,kh=1,Wh=2,bi=3,Li=0,Mn=1,Re=2,Ai=0,Zo=1,Vi=2,dc=3,uc=4,zd=5,lo=100,kd=101,Wd=102,Gd=103,Hd=104,Vd=200,Xd=201,Yd=202,qd=203,Ka=204,Ja=205,Zd=206,jd=207,$d=208,Kd=209,Jd=210,Qd=211,tu=212,eu=213,nu=214,Qa=0,tl=1,el=2,ts=3,nl=4,il=5,ol=6,sl=7,Gh=0,iu=1,ou=2,Hi=0,Hh=1,Vh=2,Xh=3,Gl=4,su=5,Yh=6,qh=7,Zh=300,es=301,ns=302,rl=303,al=304,Yr=306,Ii=1e3,rn=1001,ll=1002,Ln=1003,ru=1004,Xs=1005,hi=1006,ea=1007,ho=1008,fi=1009,jh=1010,$h=1011,Bs=1012,Hl=1013,uo=1014,di=1015,ui=1016,Vl=1017,Xl=1018,is=1020,Kh=35902,Jh=1021,Qh=1022,Qn=1023,td=1024,ed=1025,jo=1026,os=1027,Yl=1028,ql=1029,nd=1030,Zl=1031,jl=1033,br=33776,Er=33777,Tr=33778,Cr=33779,cl=35840,hl=35841,dl=35842,ul=35843,fl=36196,pl=37492,ml=37496,gl=37808,_l=37809,vl=37810,xl=37811,Sl=37812,yl=37813,wl=37814,Ml=37815,bl=37816,El=37817,Tl=37818,Cl=37819,Al=37820,Rl=37821,Ar=36492,Pl=36494,Dl=36495,id=36283,Ll=36284,Il=36285,Ul=36286,au=3200,lu=3201,$l=0,cu=1,Jn="",sn="srgb",ss="srgb-linear",Ir="linear",Ie="srgb",yo=7680,fc=519,hu=512,du=513,uu=514,od=515,fu=516,pu=517,mu=518,gu=519,Fl=35044,pc="300 es",Ci=2e3,Ur=2001;class po{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const o=this._listeners[t];if(o!==void 0){const s=o.indexOf(e);s!==-1&&o.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const o=n.slice(0);for(let s=0,r=o.length;s<r;s++)o[s].call(this,t);t.target=null}}}const yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let mc=1234567;const $o=Math.PI/180,zs=180/Math.PI;function Ri(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[e&63|128]+yn[e>>8&255]+"-"+yn[e>>16&255]+yn[e>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function _e(i,t,e){return Math.max(t,Math.min(e,i))}function Kl(i,t){return(i%t+t)%t}function _u(i,t,e,n,o){return n+(i-t)*(o-n)/(e-t)}function vu(i,t,e){return i!==t?(e-i)/(t-i):0}function Us(i,t,e){return(1-e)*i+e*t}function xu(i,t,e,n){return Us(i,t,1-Math.exp(-e*n))}function Su(i,t=1){return t-Math.abs(Kl(i,t*2)-t)}function yu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function wu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Mu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function bu(i,t){return i+Math.random()*(t-i)}function Eu(i){return i*(.5-Math.random())}function Tu(i){i!==void 0&&(mc=i);let t=mc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Cu(i){return i*$o}function Au(i){return i*zs}function Ru(i){return(i&i-1)===0&&i!==0}function Pu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Du(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Lu(i,t,e,n,o){const s=Math.cos,r=Math.sin,a=s(e/2),l=r(e/2),c=s((t+n)/2),d=r((t+n)/2),h=s((t-n)/2),f=r((t-n)/2),p=s((n-t)/2),g=r((n-t)/2);switch(o){case"XYX":i.set(a*d,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*d,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*d,a*c);break;case"XZX":i.set(a*d,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*d,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*d,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function ai(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ue(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ko={DEG2RAD:$o,RAD2DEG:zs,generateUUID:Ri,clamp:_e,euclideanModulo:Kl,mapLinear:_u,inverseLerp:vu,lerp:Us,damp:xu,pingpong:Su,smoothstep:yu,smootherstep:wu,randInt:Mu,randFloat:bu,randFloatSpread:Eu,seededRandom:Tu,degToRad:Cu,radToDeg:Au,isPowerOfTwo:Ru,ceilPowerOfTwo:Pu,floorPowerOfTwo:Du,setQuaternionFromProperEuler:Lu,normalize:Ue,denormalize:ai};class pt{constructor(t=0,e=0){pt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6],this.y=o[1]*e+o[4]*n+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),o=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*o+t.x,this.y=s*o+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ge{constructor(t,e,n,o,s,r,a,l,c){ge.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,o,s,r,a,l,c)}set(t,e,n,o,s,r,a,l,c){const d=this.elements;return d[0]=t,d[1]=o,d[2]=a,d[3]=e,d[4]=s,d[5]=l,d[6]=n,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,o=e.elements,s=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],d=n[4],h=n[7],f=n[2],p=n[5],g=n[8],_=o[0],m=o[3],u=o[6],S=o[1],v=o[4],y=o[7],E=o[2],b=o[5],R=o[8];return s[0]=r*_+a*S+l*E,s[3]=r*m+a*v+l*b,s[6]=r*u+a*y+l*R,s[1]=c*_+d*S+h*E,s[4]=c*m+d*v+h*b,s[7]=c*u+d*y+h*R,s[2]=f*_+p*S+g*E,s[5]=f*m+p*v+g*b,s[8]=f*u+p*y+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],d=t[8];return e*r*d-e*a*c-n*s*d+n*a*l+o*s*c-o*r*l}invert(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],d=t[8],h=d*r-a*c,f=a*l-d*s,p=c*s-r*l,g=e*h+n*f+o*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(o*c-d*n)*_,t[2]=(a*n-o*r)*_,t[3]=f*_,t[4]=(d*e-o*l)*_,t[5]=(o*s-a*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(r*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,o,s,r,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-o*c,o*l,-o*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(na.makeScale(t,e)),this}rotate(t){return this.premultiply(na.makeRotation(-t)),this}translate(t,e){return this.premultiply(na.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let o=0;o<9;o++)if(e[o]!==n[o])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const na=new ge;function sd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Iu(){const i=Fr("canvas");return i.style.display="block",i}const gc={};function ko(i){i in gc||(gc[i]=!0,console.warn(i))}function Uu(i,t,e){return new Promise(function(n,o){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:o();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Fu(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Nu(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const _c=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vc=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ou(){const i={enabled:!0,workingColorSpace:ss,spaces:{},convert:function(o,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Ie&&(o.r=Pi(o.r),o.g=Pi(o.g),o.b=Pi(o.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(o.applyMatrix3(this.spaces[s].toXYZ),o.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ie&&(o.r=Jo(o.r),o.g=Jo(o.g),o.b=Jo(o.b))),o},fromWorkingColorSpace:function(o,s){return this.convert(o,this.workingColorSpace,s)},toWorkingColorSpace:function(o,s){return this.convert(o,s,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Jn?Ir:this.spaces[o].transfer},getLuminanceCoefficients:function(o,s=this.workingColorSpace){return o.fromArray(this.spaces[s].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,s,r){return o.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ss]:{primaries:t,whitePoint:n,transfer:Ir,toXYZ:_c,fromXYZ:vc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:n,transfer:Ie,toXYZ:_c,fromXYZ:vc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}const Te=Ou();function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Jo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let wo;class Bu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{wo===void 0&&(wo=Fr("canvas")),wo.width=t.width,wo.height=t.height;const n=wo.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=wo}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Fr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const o=n.getImageData(0,0,t.width,t.height),s=o.data;for(let r=0;r<s.length;r++)s[r]=Pi(s[r]/255)*255;return n.putImageData(o,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pi(e[n]/255)*255):e[n]=Pi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let zu=0;class rd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=Ri(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},o=this.data;if(o!==null){let s;if(Array.isArray(o)){s=[];for(let r=0,a=o.length;r<a;r++)o[r].isDataTexture?s.push(ia(o[r].image)):s.push(ia(o[r]))}else s=ia(o);n.url=s}return e||(t.images[this.uuid]=n),n}}function ia(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ku=0;class bn extends po{constructor(t=bn.DEFAULT_IMAGE,e=bn.DEFAULT_MAPPING,n=rn,o=rn,s=hi,r=ho,a=Qn,l=fi,c=bn.DEFAULT_ANISOTROPY,d=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=Ri(),this.name="",this.source=new rd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=o,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ii:t.x=t.x-Math.floor(t.x);break;case rn:t.x=t.x<0?0:1;break;case ll:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ii:t.y=t.y-Math.floor(t.y);break;case rn:t.y=t.y<0?0:1;break;case ll:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Zh;bn.DEFAULT_ANISOTROPY=1;class Le{constructor(t=0,e=0,n=0,o=1){Le.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,o){return this.x=t,this.y=e,this.z=n,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,o=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*o+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*o+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*o+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*o+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,o,s;const l=t.elements,c=l[0],d=l[4],h=l[8],f=l[1],p=l[5],g=l[9],_=l[2],m=l[6],u=l[10];if(Math.abs(d-f)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+f)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(c+1)/2,y=(p+1)/2,E=(u+1)/2,b=(d+f)/4,R=(h+_)/4,C=(g+m)/4;return v>y&&v>E?v<.01?(n=0,o=.707106781,s=.707106781):(n=Math.sqrt(v),o=b/n,s=R/n):y>E?y<.01?(n=.707106781,o=0,s=.707106781):(o=Math.sqrt(y),n=b/o,s=C/o):E<.01?(n=.707106781,o=.707106781,s=0):(s=Math.sqrt(E),n=R/s,o=C/s),this.set(n,o,s,e),this}let S=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(f-d)*(f-d));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(h-_)/S,this.z=(f-d)/S,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Wu extends po{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e);const o={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new bn(o,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let o=0,s=this.textures.length;o<s;o++)this.textures[o].image.width=t,this.textures[o].image.height=e,this.textures[o].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,o=t.textures.length;n<o;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new rd(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ti extends Wu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ad extends bn{constructor(t=null,e=1,n=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:o},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Gu extends bn{constructor(t=null,e=1,n=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:o},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pi{constructor(t=0,e=0,n=0,o=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=o}static slerpFlat(t,e,n,o,s,r,a){let l=n[o+0],c=n[o+1],d=n[o+2],h=n[o+3];const f=s[r+0],p=s[r+1],g=s[r+2],_=s[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(h!==_||l!==f||c!==p||d!==g){let m=1-a;const u=l*f+c*p+d*g+h*_,S=u>=0?1:-1,v=1-u*u;if(v>Number.EPSILON){const E=Math.sqrt(v),b=Math.atan2(E,u*S);m=Math.sin(m*b)/E,a=Math.sin(a*b)/E}const y=a*S;if(l=l*m+f*y,c=c*m+p*y,d=d*m+g*y,h=h*m+_*y,m===1-a){const E=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=E,c*=E,d*=E,h*=E}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,o,s,r){const a=n[o],l=n[o+1],c=n[o+2],d=n[o+3],h=s[r],f=s[r+1],p=s[r+2],g=s[r+3];return t[e]=a*g+d*h+l*p-c*f,t[e+1]=l*g+d*f+c*h-a*p,t[e+2]=c*g+d*p+a*f-l*h,t[e+3]=d*g-a*h-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,o){return this._x=t,this._y=e,this._z=n,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,o=t._y,s=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),d=a(o/2),h=a(s/2),f=l(n/2),p=l(o/2),g=l(s/2);switch(r){case"XYZ":this._x=f*d*h+c*p*g,this._y=c*p*h-f*d*g,this._z=c*d*g+f*p*h,this._w=c*d*h-f*p*g;break;case"YXZ":this._x=f*d*h+c*p*g,this._y=c*p*h-f*d*g,this._z=c*d*g-f*p*h,this._w=c*d*h+f*p*g;break;case"ZXY":this._x=f*d*h-c*p*g,this._y=c*p*h+f*d*g,this._z=c*d*g+f*p*h,this._w=c*d*h-f*p*g;break;case"ZYX":this._x=f*d*h-c*p*g,this._y=c*p*h+f*d*g,this._z=c*d*g-f*p*h,this._w=c*d*h+f*p*g;break;case"YZX":this._x=f*d*h+c*p*g,this._y=c*p*h+f*d*g,this._z=c*d*g-f*p*h,this._w=c*d*h-f*p*g;break;case"XZY":this._x=f*d*h-c*p*g,this._y=c*p*h-f*d*g,this._z=c*d*g+f*p*h,this._w=c*d*h+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,o=Math.sin(n);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],o=e[4],s=e[8],r=e[1],a=e[5],l=e[9],c=e[2],d=e[6],h=e[10],f=n+a+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(d-l)*p,this._y=(s-c)*p,this._z=(r-o)*p}else if(n>a&&n>h){const p=2*Math.sqrt(1+n-a-h);this._w=(d-l)/p,this._x=.25*p,this._y=(o+r)/p,this._z=(s+c)/p}else if(a>h){const p=2*Math.sqrt(1+a-n-h);this._w=(s-c)/p,this._x=(o+r)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+h-n-a);this._w=(r-o)/p,this._x=(s+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const o=Math.min(1,e/n);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,o=t._y,s=t._z,r=t._w,a=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+r*a+o*c-s*l,this._y=o*d+r*l+s*a-n*c,this._z=s*d+r*c+n*l-o*a,this._w=r*d-n*a-o*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,o=this._y,s=this._z,r=this._w;let a=r*t._w+n*t._x+o*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=o,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-e;return this._w=p*r+e*this._w,this._x=p*n+e*this._x,this._y=p*o+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,a),h=Math.sin((1-e)*d)/c,f=Math.sin(e*d)/c;return this._w=r*h+this._w*f,this._x=n*h+this._x*f,this._y=o*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),o=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(o*Math.sin(t),o*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*o,this.y=s[1]*e+s[4]*n+s[7]*o,this.z=s[2]*e+s[5]*n+s[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,o=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*o+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*o+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*o+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*o+s[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,o=this.z,s=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*o-a*n),d=2*(a*e-s*o),h=2*(s*n-r*e);return this.x=e+l*c+r*h-a*d,this.y=n+l*d+a*c-s*h,this.z=o+l*h+s*d-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*o,this.y=s[1]*e+s[5]*n+s[9]*o,this.z=s[2]*e+s[6]*n+s[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,o=t.y,s=t.z,r=e.x,a=e.y,l=e.z;return this.x=o*l-s*a,this.y=s*r-n*l,this.z=n*a-o*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return oa.copy(this).projectOnVector(t),this.sub(oa)}reflect(t){return this.sub(oa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,o=this.z-t.z;return e*e+n*n+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const o=Math.sin(e)*t;return this.x=o*Math.sin(n),this.y=Math.cos(e)*t,this.z=o*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=o,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const oa=new L,xc=new pi;class mo{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,oi):oi.fromBufferAttribute(s,r),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ys.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ys.copy(n.boundingBox)),Ys.applyMatrix4(t.matrixWorld),this.union(Ys)}const o=t.children;for(let s=0,r=o.length;s<r;s++)this.expandByObject(o[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(gs),qs.subVectors(this.max,gs),Mo.subVectors(t.a,gs),bo.subVectors(t.b,gs),Eo.subVectors(t.c,gs),Oi.subVectors(bo,Mo),Bi.subVectors(Eo,bo),Qi.subVectors(Mo,Eo);let e=[0,-Oi.z,Oi.y,0,-Bi.z,Bi.y,0,-Qi.z,Qi.y,Oi.z,0,-Oi.x,Bi.z,0,-Bi.x,Qi.z,0,-Qi.x,-Oi.y,Oi.x,0,-Bi.y,Bi.x,0,-Qi.y,Qi.x,0];return!sa(e,Mo,bo,Eo,qs)||(e=[1,0,0,0,1,0,0,0,1],!sa(e,Mo,bo,Eo,qs))?!1:(Zs.crossVectors(Oi,Bi),e=[Zs.x,Zs.y,Zs.z],sa(e,Mo,bo,Eo,qs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const xi=[new L,new L,new L,new L,new L,new L,new L,new L],oi=new L,Ys=new mo,Mo=new L,bo=new L,Eo=new L,Oi=new L,Bi=new L,Qi=new L,gs=new L,qs=new L,Zs=new L,to=new L;function sa(i,t,e,n,o){for(let s=0,r=i.length-3;s<=r;s+=3){to.fromArray(i,s);const a=o.x*Math.abs(to.x)+o.y*Math.abs(to.y)+o.z*Math.abs(to.z),l=t.dot(to),c=e.dot(to),d=n.dot(to);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const Hu=new mo,_s=new L,ra=new L;class hs{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Hu.setFromPoints(t).getCenter(n);let o=0;for(let s=0,r=t.length;s<r;s++)o=Math.max(o,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_s.subVectors(t,this.center);const e=_s.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),o=(n-this.radius)*.5;this.center.addScaledVector(_s,o/n),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ra.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_s.copy(t.center).add(ra)),this.expandByPoint(_s.copy(t.center).sub(ra))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Si=new L,aa=new L,js=new L,zi=new L,la=new L,$s=new L,ca=new L;class Jl{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Si.copy(this.origin).addScaledVector(this.direction,e),Si.distanceToSquared(t))}distanceSqToSegment(t,e,n,o){aa.copy(t).add(e).multiplyScalar(.5),js.copy(e).sub(t).normalize(),zi.copy(this.origin).sub(aa);const s=t.distanceTo(e)*.5,r=-this.direction.dot(js),a=zi.dot(this.direction),l=-zi.dot(js),c=zi.lengthSq(),d=Math.abs(1-r*r);let h,f,p,g;if(d>0)if(h=r*l-a,f=r*a-l,g=s*d,h>=0)if(f>=-g)if(f<=g){const _=1/d;h*=_,f*=_,p=h*(h+r*f+2*a)+f*(r*h+f+2*l)+c}else f=s,h=Math.max(0,-(r*f+a)),p=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(r*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-r*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(h=Math.max(0,-(r*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+c);else f=r>0?-s:s,h=Math.max(0,-(r*f+a)),p=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),o&&o.copy(aa).addScaledVector(js,f),p}intersectSphere(t,e){Si.subVectors(t.center,this.origin);const n=Si.dot(this.direction),o=Si.dot(Si)-n*n,s=t.radius*t.radius;if(o>s)return null;const r=Math.sqrt(s-o),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,o,s,r,a,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,o=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,o=(t.min.x-f.x)*c),d>=0?(s=(t.min.y-f.y)*d,r=(t.max.y-f.y)*d):(s=(t.max.y-f.y)*d,r=(t.min.y-f.y)*d),n>r||s>o||((s>n||isNaN(n))&&(n=s),(r<o||isNaN(o))&&(o=r),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||a>o)||((a>n||n!==n)&&(n=a),(l<o||o!==o)&&(o=l),o<0)?null:this.at(n>=0?n:o,e)}intersectsBox(t){return this.intersectBox(t,Si)!==null}intersectTriangle(t,e,n,o,s){la.subVectors(e,t),$s.subVectors(n,t),ca.crossVectors(la,$s);let r=this.direction.dot(ca),a;if(r>0){if(o)return null;a=1}else if(r<0)a=-1,r=-r;else return null;zi.subVectors(this.origin,t);const l=a*this.direction.dot($s.crossVectors(zi,$s));if(l<0)return null;const c=a*this.direction.dot(la.cross(zi));if(c<0||l+c>r)return null;const d=-a*zi.dot(ca);return d<0?null:this.at(d/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ce{constructor(t,e,n,o,s,r,a,l,c,d,h,f,p,g,_,m){Ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,o,s,r,a,l,c,d,h,f,p,g,_,m)}set(t,e,n,o,s,r,a,l,c,d,h,f,p,g,_,m){const u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=o,u[1]=s,u[5]=r,u[9]=a,u[13]=l,u[2]=c,u[6]=d,u[10]=h,u[14]=f,u[3]=p,u[7]=g,u[11]=_,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ce().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,o=1/To.setFromMatrixColumn(t,0).length(),s=1/To.setFromMatrixColumn(t,1).length(),r=1/To.setFromMatrixColumn(t,2).length();return e[0]=n[0]*o,e[1]=n[1]*o,e[2]=n[2]*o,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,o=t.y,s=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(o),c=Math.sin(o),d=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const f=r*d,p=r*h,g=a*d,_=a*h;e[0]=l*d,e[4]=-l*h,e[8]=c,e[1]=p+g*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=g+p*c,e[10]=r*l}else if(t.order==="YXZ"){const f=l*d,p=l*h,g=c*d,_=c*h;e[0]=f+_*a,e[4]=g*a-p,e[8]=r*c,e[1]=r*h,e[5]=r*d,e[9]=-a,e[2]=p*a-g,e[6]=_+f*a,e[10]=r*l}else if(t.order==="ZXY"){const f=l*d,p=l*h,g=c*d,_=c*h;e[0]=f-_*a,e[4]=-r*h,e[8]=g+p*a,e[1]=p+g*a,e[5]=r*d,e[9]=_-f*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const f=r*d,p=r*h,g=a*d,_=a*h;e[0]=l*d,e[4]=g*c-p,e[8]=f*c+_,e[1]=l*h,e[5]=_*c+f,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const f=r*l,p=r*c,g=a*l,_=a*c;e[0]=l*d,e[4]=_-f*h,e[8]=g*h+p,e[1]=h,e[5]=r*d,e[9]=-a*d,e[2]=-c*d,e[6]=p*h+g,e[10]=f-_*h}else if(t.order==="XZY"){const f=r*l,p=r*c,g=a*l,_=a*c;e[0]=l*d,e[4]=-h,e[8]=c*d,e[1]=f*h+_,e[5]=r*d,e[9]=p*h-g,e[2]=g*h-p,e[6]=a*d,e[10]=_*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vu,t,Xu)}lookAt(t,e,n){const o=this.elements;return Hn.subVectors(t,e),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),ki.crossVectors(n,Hn),ki.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),ki.crossVectors(n,Hn)),ki.normalize(),Ks.crossVectors(Hn,ki),o[0]=ki.x,o[4]=Ks.x,o[8]=Hn.x,o[1]=ki.y,o[5]=Ks.y,o[9]=Hn.y,o[2]=ki.z,o[6]=Ks.z,o[10]=Hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,o=e.elements,s=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],d=n[1],h=n[5],f=n[9],p=n[13],g=n[2],_=n[6],m=n[10],u=n[14],S=n[3],v=n[7],y=n[11],E=n[15],b=o[0],R=o[4],C=o[8],M=o[12],w=o[1],I=o[5],B=o[9],O=o[13],U=o[2],j=o[6],$=o[10],rt=o[14],H=o[3],_t=o[7],Tt=o[11],mt=o[15];return s[0]=r*b+a*w+l*U+c*H,s[4]=r*R+a*I+l*j+c*_t,s[8]=r*C+a*B+l*$+c*Tt,s[12]=r*M+a*O+l*rt+c*mt,s[1]=d*b+h*w+f*U+p*H,s[5]=d*R+h*I+f*j+p*_t,s[9]=d*C+h*B+f*$+p*Tt,s[13]=d*M+h*O+f*rt+p*mt,s[2]=g*b+_*w+m*U+u*H,s[6]=g*R+_*I+m*j+u*_t,s[10]=g*C+_*B+m*$+u*Tt,s[14]=g*M+_*O+m*rt+u*mt,s[3]=S*b+v*w+y*U+E*H,s[7]=S*R+v*I+y*j+E*_t,s[11]=S*C+v*B+y*$+E*Tt,s[15]=S*M+v*O+y*rt+E*mt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],o=t[8],s=t[12],r=t[1],a=t[5],l=t[9],c=t[13],d=t[2],h=t[6],f=t[10],p=t[14],g=t[3],_=t[7],m=t[11],u=t[15];return g*(+s*l*h-o*c*h-s*a*f+n*c*f+o*a*p-n*l*p)+_*(+e*l*p-e*c*f+s*r*f-o*r*p+o*c*d-s*l*d)+m*(+e*c*h-e*a*p-s*r*h+n*r*p+s*a*d-n*c*d)+u*(-o*a*d-e*l*h+e*a*f+o*r*h-n*r*f+n*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=e,o[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],l=t[6],c=t[7],d=t[8],h=t[9],f=t[10],p=t[11],g=t[12],_=t[13],m=t[14],u=t[15],S=h*m*c-_*f*c+_*l*p-a*m*p-h*l*u+a*f*u,v=g*f*c-d*m*c-g*l*p+r*m*p+d*l*u-r*f*u,y=d*_*c-g*h*c+g*a*p-r*_*p-d*a*u+r*h*u,E=g*h*l-d*_*l-g*a*f+r*_*f+d*a*m-r*h*m,b=e*S+n*v+o*y+s*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/b;return t[0]=S*R,t[1]=(_*f*s-h*m*s-_*o*p+n*m*p+h*o*u-n*f*u)*R,t[2]=(a*m*s-_*l*s+_*o*c-n*m*c-a*o*u+n*l*u)*R,t[3]=(h*l*s-a*f*s-h*o*c+n*f*c+a*o*p-n*l*p)*R,t[4]=v*R,t[5]=(d*m*s-g*f*s+g*o*p-e*m*p-d*o*u+e*f*u)*R,t[6]=(g*l*s-r*m*s-g*o*c+e*m*c+r*o*u-e*l*u)*R,t[7]=(r*f*s-d*l*s+d*o*c-e*f*c-r*o*p+e*l*p)*R,t[8]=y*R,t[9]=(g*h*s-d*_*s-g*n*p+e*_*p+d*n*u-e*h*u)*R,t[10]=(r*_*s-g*a*s+g*n*c-e*_*c-r*n*u+e*a*u)*R,t[11]=(d*a*s-r*h*s-d*n*c+e*h*c+r*n*p-e*a*p)*R,t[12]=E*R,t[13]=(d*_*o-g*h*o+g*n*f-e*_*f-d*n*m+e*h*m)*R,t[14]=(g*a*o-r*_*o-g*n*l+e*_*l+r*n*m-e*a*m)*R,t[15]=(r*h*o-d*a*o+d*n*l-e*h*l-r*n*f+e*a*f)*R,this}scale(t){const e=this.elements,n=t.x,o=t.y,s=t.z;return e[0]*=n,e[4]*=o,e[8]*=s,e[1]*=n,e[5]*=o,e[9]*=s,e[2]*=n,e[6]*=o,e[10]*=s,e[3]*=n,e[7]*=o,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,o))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),o=Math.sin(e),s=1-n,r=t.x,a=t.y,l=t.z,c=s*r,d=s*a;return this.set(c*r+n,c*a-o*l,c*l+o*a,0,c*a+o*l,d*a+n,d*l-o*r,0,c*l-o*a,d*l+o*r,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,o,s,r){return this.set(1,n,s,0,t,1,r,0,e,o,1,0,0,0,0,1),this}compose(t,e,n){const o=this.elements,s=e._x,r=e._y,a=e._z,l=e._w,c=s+s,d=r+r,h=a+a,f=s*c,p=s*d,g=s*h,_=r*d,m=r*h,u=a*h,S=l*c,v=l*d,y=l*h,E=n.x,b=n.y,R=n.z;return o[0]=(1-(_+u))*E,o[1]=(p+y)*E,o[2]=(g-v)*E,o[3]=0,o[4]=(p-y)*b,o[5]=(1-(f+u))*b,o[6]=(m+S)*b,o[7]=0,o[8]=(g+v)*R,o[9]=(m-S)*R,o[10]=(1-(f+_))*R,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,e,n){const o=this.elements;let s=To.set(o[0],o[1],o[2]).length();const r=To.set(o[4],o[5],o[6]).length(),a=To.set(o[8],o[9],o[10]).length();this.determinant()<0&&(s=-s),t.x=o[12],t.y=o[13],t.z=o[14],si.copy(this);const c=1/s,d=1/r,h=1/a;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=d,si.elements[5]*=d,si.elements[6]*=d,si.elements[8]*=h,si.elements[9]*=h,si.elements[10]*=h,e.setFromRotationMatrix(si),n.x=s,n.y=r,n.z=a,this}makePerspective(t,e,n,o,s,r,a=Ci){const l=this.elements,c=2*s/(e-t),d=2*s/(n-o),h=(e+t)/(e-t),f=(n+o)/(n-o);let p,g;if(a===Ci)p=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(a===Ur)p=-r/(r-s),g=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,o,s,r,a=Ci){const l=this.elements,c=1/(e-t),d=1/(n-o),h=1/(r-s),f=(e+t)*c,p=(n+o)*d;let g,_;if(a===Ci)g=(r+s)*h,_=-2*h;else if(a===Ur)g=s*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let o=0;o<16;o++)if(e[o]!==n[o])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const To=new L,si=new Ce,Vu=new L(0,0,0),Xu=new L(1,1,1),ki=new L,Ks=new L,Hn=new L,Sc=new Ce,yc=new pi;class mi{constructor(t=0,e=0,n=0,o=mi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,o=this._order){return this._x=t,this._y=e,this._z=n,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const o=t.elements,s=o[0],r=o[4],a=o[8],l=o[1],c=o[5],d=o[9],h=o[2],f=o[6],p=o[10];switch(e){case"XYZ":this._y=Math.asin(_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(_e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-_e(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Sc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yc.setFromEuler(this),this.setFromQuaternion(yc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mi.DEFAULT_ORDER="XYZ";class ld{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Yu=0;const wc=new L,Co=new pi,yi=new Ce,Js=new L,vs=new L,qu=new L,Zu=new pi,Mc=new L(1,0,0),bc=new L(0,1,0),Ec=new L(0,0,1),Tc={type:"added"},ju={type:"removed"},Ao={type:"childadded",child:null},ha={type:"childremoved",child:null};class Ke extends po{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ke.DEFAULT_UP.clone();const t=new L,e=new mi,n=new pi,o=new L(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Ce},normalMatrix:{value:new ge}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=Ke.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ld,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Co.setFromAxisAngle(t,e),this.quaternion.multiply(Co),this}rotateOnWorldAxis(t,e){return Co.setFromAxisAngle(t,e),this.quaternion.premultiply(Co),this}rotateX(t){return this.rotateOnAxis(Mc,t)}rotateY(t){return this.rotateOnAxis(bc,t)}rotateZ(t){return this.rotateOnAxis(Ec,t)}translateOnAxis(t,e){return wc.copy(t).applyQuaternion(this.quaternion),this.position.add(wc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Mc,t)}translateY(t){return this.translateOnAxis(bc,t)}translateZ(t){return this.translateOnAxis(Ec,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Js.copy(t):Js.set(t,e,n);const o=this.parent;this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(vs,Js,this.up):yi.lookAt(Js,vs,this.up),this.quaternion.setFromRotationMatrix(yi),o&&(yi.extractRotation(o.matrixWorld),Co.setFromRotationMatrix(yi),this.quaternion.premultiply(Co.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tc),Ao.child=t,this.dispatchEvent(Ao),Ao.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ju),ha.child=t,this.dispatchEvent(ha),ha.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tc),Ao.child=t,this.dispatchEvent(Ao),Ao.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,o=this.children.length;n<o;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,t,qu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,Zu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));o.material=a}else o.material=s(t.materials,this.material);if(this.children.length>0){o.children=[];for(let a=0;a<this.children.length;a++)o.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];o.animations.push(s(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),d=r(t.images),h=r(t.shapes),f=r(t.skeletons),p=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=o,n;function r(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const o=t.children[n];this.add(o.clone())}return this}}Ke.DEFAULT_UP=new L(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ri=new L,wi=new L,da=new L,Mi=new L,Ro=new L,Po=new L,Cc=new L,ua=new L,fa=new L,pa=new L,ma=new Le,ga=new Le,_a=new Le;class Yn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,o){o.subVectors(n,e),ri.subVectors(t,e),o.cross(ri);const s=o.lengthSq();return s>0?o.multiplyScalar(1/Math.sqrt(s)):o.set(0,0,0)}static getBarycoord(t,e,n,o,s){ri.subVectors(o,e),wi.subVectors(n,e),da.subVectors(t,e);const r=ri.dot(ri),a=ri.dot(wi),l=ri.dot(da),c=wi.dot(wi),d=wi.dot(da),h=r*c-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,p=(c*l-a*d)*f,g=(r*d-a*l)*f;return s.set(1-p-g,g,p)}static containsPoint(t,e,n,o){return this.getBarycoord(t,e,n,o,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(t,e,n,o,s,r,a,l){return this.getBarycoord(t,e,n,o,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Mi.x),l.addScaledVector(r,Mi.y),l.addScaledVector(a,Mi.z),l)}static getInterpolatedAttribute(t,e,n,o,s,r){return ma.setScalar(0),ga.setScalar(0),_a.setScalar(0),ma.fromBufferAttribute(t,e),ga.fromBufferAttribute(t,n),_a.fromBufferAttribute(t,o),r.setScalar(0),r.addScaledVector(ma,s.x),r.addScaledVector(ga,s.y),r.addScaledVector(_a,s.z),r}static isFrontFacing(t,e,n,o){return ri.subVectors(n,e),wi.subVectors(t,e),ri.cross(wi).dot(o)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,o){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,e,n,o){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ri.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),ri.cross(wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Yn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Yn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,o,s){return Yn.getInterpolation(t,this.a,this.b,this.c,e,n,o,s)}containsPoint(t){return Yn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Yn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,o=this.b,s=this.c;let r,a;Ro.subVectors(o,n),Po.subVectors(s,n),ua.subVectors(t,n);const l=Ro.dot(ua),c=Po.dot(ua);if(l<=0&&c<=0)return e.copy(n);fa.subVectors(t,o);const d=Ro.dot(fa),h=Po.dot(fa);if(d>=0&&h<=d)return e.copy(o);const f=l*h-d*c;if(f<=0&&l>=0&&d<=0)return r=l/(l-d),e.copy(n).addScaledVector(Ro,r);pa.subVectors(t,s);const p=Ro.dot(pa),g=Po.dot(pa);if(g>=0&&p<=g)return e.copy(s);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Po,a);const m=d*g-p*h;if(m<=0&&h-d>=0&&p-g>=0)return Cc.subVectors(s,o),a=(h-d)/(h-d+(p-g)),e.copy(o).addScaledVector(Cc,a);const u=1/(m+_+f);return r=_*u,a=f*u,e.copy(n).addScaledVector(Ro,r).addScaledVector(Po,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},Qs={h:0,s:0,l:0};function va(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ee{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,o=Te.workingColorSpace){return this.r=t,this.g=e,this.b=n,Te.toWorkingColorSpace(this,o),this}setHSL(t,e,n,o=Te.workingColorSpace){if(t=Kl(t,1),e=_e(e,0,1),n=_e(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=va(r,s,t+1/3),this.g=va(r,s,t),this.b=va(r,s,t-1/3)}return Te.toWorkingColorSpace(this,o),this}setStyle(t,e=sn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=o[1],a=o[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=o[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){const n=cd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}copyLinearToSRGB(t){return this.r=Jo(t.r),this.g=Jo(t.g),this.b=Jo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return Te.fromWorkingColorSpace(wn.copy(this),t),Math.round(_e(wn.r*255,0,255))*65536+Math.round(_e(wn.g*255,0,255))*256+Math.round(_e(wn.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.fromWorkingColorSpace(wn.copy(this),e);const n=wn.r,o=wn.g,s=wn.b,r=Math.max(n,o,s),a=Math.min(n,o,s);let l,c;const d=(a+r)/2;if(a===r)l=0,c=0;else{const h=r-a;switch(c=d<=.5?h/(r+a):h/(2-r-a),r){case n:l=(o-s)/h+(o<s?6:0);break;case o:l=(s-n)/h+2;break;case s:l=(n-o)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=Te.workingColorSpace){return Te.fromWorkingColorSpace(wn.copy(this),e),t.r=wn.r,t.g=wn.g,t.b=wn.b,t}getStyle(t=sn){Te.fromWorkingColorSpace(wn.copy(this),t);const e=wn.r,n=wn.g,o=wn.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(o*255)})`}offsetHSL(t,e,n){return this.getHSL(Wi),this.setHSL(Wi.h+t,Wi.s+e,Wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wi),t.getHSL(Qs);const n=Us(Wi.h,Qs.h,e),o=Us(Wi.s,Qs.s,e),s=Us(Wi.l,Qs.l,e);return this.setHSL(n,o,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,o=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*o,this.g=s[1]*e+s[4]*n+s[7]*o,this.b=s[2]*e+s[5]*n+s[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const wn=new ee;ee.NAMES=cd;let $u=0;class Xi extends po{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=Zo,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ka,this.blendDst=Ja,this.blendEquation=lo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yo,this.stencilZFail=yo,this.stencilZPass=yo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const o=this[e];if(o===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(n):o&&o.isVector3&&n&&n.isVector3?o.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zo&&(n.blending=this.blending),this.side!==Li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ka&&(n.blendSrc=this.blendSrc),this.blendDst!==Ja&&(n.blendDst=this.blendDst),this.blendEquation!==lo&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ts&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==yo&&(n.stencilFail=this.stencilFail),this.stencilZFail!==yo&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==yo&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function o(s){const r=[];for(const a in s){const l=s[a];delete l.metadata,r.push(l)}return r}if(e){const s=o(t.textures),r=o(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const o=e.length;n=new Array(o);for(let s=0;s!==o;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class dn extends Xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=Gh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const on=new L,tr=new pt;class He{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Fl,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let o=0,s=this.itemSize;o<s;o++)this.array[t+o]=e.array[n+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)tr.fromBufferAttribute(this,e),tr.applyMatrix3(t),this.setXY(e,tr.x,tr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix3(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ai(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ai(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ai(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ai(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ai(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,o){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),o=Ue(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=o,this}setXYZW(t,e,n,o,s){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),o=Ue(o,this.array),s=Ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=o,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Fl&&(t.usage=this.usage),t}}class hd extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class dd extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class de extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Ku=0;const $n=new Ce,xa=new Ke,Do=new L,Vn=new mo,xs=new mo,_n=new L;class ze extends po{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sd(t)?dd:hd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new ge().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return $n.makeRotationFromQuaternion(t),this.applyMatrix4($n),this}rotateX(t){return $n.makeRotationX(t),this.applyMatrix4($n),this}rotateY(t){return $n.makeRotationY(t),this.applyMatrix4($n),this}rotateZ(t){return $n.makeRotationZ(t),this.applyMatrix4($n),this}translate(t,e,n){return $n.makeTranslation(t,e,n),this.applyMatrix4($n),this}scale(t,e,n){return $n.makeScale(t,e,n),this.applyMatrix4($n),this}lookAt(t){return xa.lookAt(t),xa.updateMatrix(),this.applyMatrix4(xa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Do).negate(),this.translate(Do.x,Do.y,Do.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let o=0,s=t.length;o<s;o++){const r=t[o];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new de(n,3))}else{const n=Math.min(t.length,e.count);for(let o=0;o<n;o++){const s=t[o];e.setXYZ(o,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,o=e.length;n<o;n++){const s=e[n];Vn.setFromBufferAttribute(s),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const a=e[s];xs.setFromBufferAttribute(a),this.morphTargetsRelative?(_n.addVectors(Vn.min,xs.min),Vn.expandByPoint(_n),_n.addVectors(Vn.max,xs.max),Vn.expandByPoint(_n)):(Vn.expandByPoint(xs.min),Vn.expandByPoint(xs.max))}Vn.getCenter(n);let o=0;for(let s=0,r=t.count;s<r;s++)_n.fromBufferAttribute(t,s),o=Math.max(o,n.distanceToSquared(_n));if(e)for(let s=0,r=e.length;s<r;s++){const a=e[s],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)_n.fromBufferAttribute(a,c),l&&(Do.fromBufferAttribute(t,c),_n.add(Do)),o=Math.max(o,n.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,o=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new He(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new L,l[C]=new L;const c=new L,d=new L,h=new L,f=new pt,p=new pt,g=new pt,_=new L,m=new L;function u(C,M,w){c.fromBufferAttribute(n,C),d.fromBufferAttribute(n,M),h.fromBufferAttribute(n,w),f.fromBufferAttribute(s,C),p.fromBufferAttribute(s,M),g.fromBufferAttribute(s,w),d.sub(c),h.sub(c),p.sub(f),g.sub(f);const I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(_.copy(d).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(I),m.copy(h).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(I),a[C].add(_),a[M].add(_),a[w].add(_),l[C].add(m),l[M].add(m),l[w].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,M=S.length;C<M;++C){const w=S[C],I=w.start,B=w.count;for(let O=I,U=I+B;O<U;O+=3)u(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const v=new L,y=new L,E=new L,b=new L;function R(C){E.fromBufferAttribute(o,C),b.copy(E);const M=a[C];v.copy(M),v.sub(E.multiplyScalar(E.dot(M))).normalize(),y.crossVectors(b,M);const I=y.dot(l[C])<0?-1:1;r.setXYZW(C,v.x,v.y,v.z,I)}for(let C=0,M=S.length;C<M;++C){const w=S[C],I=w.start,B=w.count;for(let O=I,U=I+B;O<U;O+=3)R(t.getX(O+0)),R(t.getX(O+1)),R(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const o=new L,s=new L,r=new L,a=new L,l=new L,c=new L,d=new L,h=new L;if(t)for(let f=0,p=t.count;f<p;f+=3){const g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);o.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,m),d.subVectors(r,s),h.subVectors(o,s),d.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(d),l.add(d),c.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)o.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),d.subVectors(r,s),h.subVectors(o,s),d.cross(h),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)_n.fromBufferAttribute(t,e),_n.normalize(),t.setXYZ(e,_n.x,_n.y,_n.z)}toNonIndexed(){function t(a,l){const c=a.array,d=a.itemSize,h=a.normalized,f=new c.constructor(l.length*d);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*d;for(let u=0;u<d;u++)f[g++]=c[p++]}return new He(f,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ze,n=this.index.array,o=this.attributes;for(const a in o){const l=o[a],c=t(l,n);e.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let d=0,h=c.length;d<h;d++){const f=c[d],p=t(f,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const o={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,f=c.length;h<f;h++){const p=c[h];d.push(p.toJSON(t.data))}d.length>0&&(o[l]=d,s=!0)}s&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const o=t.attributes;for(const c in o){const d=o[c];this.setAttribute(c,d.clone(e))}const s=t.morphAttributes;for(const c in s){const d=[],h=s[c];for(let f=0,p=h.length;f<p;f++)d.push(h[f].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,d=r.length;c<d;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ac=new Ce,eo=new Jl,er=new hs,Rc=new L,nr=new L,ir=new L,or=new L,Sa=new L,sr=new L,Pc=new L,rr=new L;class T extends Ke{constructor(t=new ze,e=new dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const o=e[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,o=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(o,t);const a=this.morphTargetInfluences;if(s&&a){sr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const d=a[l],h=s[l];d!==0&&(Sa.fromBufferAttribute(h,t),r?sr.addScaledVector(Sa,d):sr.addScaledVector(Sa.sub(e),d))}e.add(sr)}return e}raycast(t,e){const n=this.geometry,o=this.material,s=this.matrixWorld;o!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),er.copy(n.boundingSphere),er.applyMatrix4(s),eo.copy(t.ray).recast(t.near),!(er.containsPoint(eo.origin)===!1&&(eo.intersectSphere(er,Rc)===null||eo.origin.distanceToSquared(Rc)>(t.far-t.near)**2))&&(Ac.copy(s).invert(),eo.copy(t.ray).applyMatrix4(Ac),!(n.boundingBox!==null&&eo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,eo)))}_computeIntersections(t,e,n){let o;const s=this.geometry,r=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,h=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,_=f.length;g<_;g++){const m=f[g],u=r[m.materialIndex],S=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=S,E=v;y<E;y+=3){const b=a.getX(y),R=a.getX(y+1),C=a.getX(y+2);o=ar(this,u,t,n,c,d,h,b,R,C),o&&(o.faceIndex=Math.floor(y/3),o.face.materialIndex=m.materialIndex,e.push(o))}}else{const g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,u=_;m<u;m+=3){const S=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);o=ar(this,r,t,n,c,d,h,S,v,y),o&&(o.faceIndex=Math.floor(m/3),e.push(o))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,_=f.length;g<_;g++){const m=f[g],u=r[m.materialIndex],S=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=S,E=v;y<E;y+=3){const b=y,R=y+1,C=y+2;o=ar(this,u,t,n,c,d,h,b,R,C),o&&(o.faceIndex=Math.floor(y/3),o.face.materialIndex=m.materialIndex,e.push(o))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,u=_;m<u;m+=3){const S=m,v=m+1,y=m+2;o=ar(this,r,t,n,c,d,h,S,v,y),o&&(o.faceIndex=Math.floor(m/3),e.push(o))}}}}function Ju(i,t,e,n,o,s,r,a){let l;if(t.side===Mn?l=n.intersectTriangle(r,s,o,!0,a):l=n.intersectTriangle(o,s,r,t.side===Li,a),l===null)return null;rr.copy(a),rr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(rr);return c<e.near||c>e.far?null:{distance:c,point:rr.clone(),object:i}}function ar(i,t,e,n,o,s,r,a,l,c){i.getVertexPosition(a,nr),i.getVertexPosition(l,ir),i.getVertexPosition(c,or);const d=Ju(i,t,e,n,nr,ir,or,Pc);if(d){const h=new L;Yn.getBarycoord(Pc,nr,ir,or,h),o&&(d.uv=Yn.getInterpolatedAttribute(o,a,l,c,h,new pt)),s&&(d.uv1=Yn.getInterpolatedAttribute(s,a,l,c,h,new pt)),r&&(d.normal=Yn.getInterpolatedAttribute(r,a,l,c,h,new L),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new L,materialIndex:0};Yn.getNormal(nr,ir,or,f.normal),d.face=f,d.barycoord=h}return d}class ft extends ze{constructor(t=1,e=1,n=1,o=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:o,heightSegments:s,depthSegments:r};const a=this;o=Math.floor(o),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],d=[],h=[];let f=0,p=0;g("z","y","x",-1,-1,n,e,t,r,s,0),g("z","y","x",1,-1,n,e,-t,r,s,1),g("x","z","y",1,1,t,n,e,o,r,2),g("x","z","y",1,-1,t,n,-e,o,r,3),g("x","y","z",1,-1,t,e,n,o,s,4),g("x","y","z",-1,-1,t,e,-n,o,s,5),this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(d,3)),this.setAttribute("uv",new de(h,2));function g(_,m,u,S,v,y,E,b,R,C,M){const w=y/R,I=E/C,B=y/2,O=E/2,U=b/2,j=R+1,$=C+1;let rt=0,H=0;const _t=new L;for(let Tt=0;Tt<$;Tt++){const mt=Tt*I-O;for(let Lt=0;Lt<j;Lt++){const qt=Lt*w-B;_t[_]=qt*S,_t[m]=mt*v,_t[u]=U,c.push(_t.x,_t.y,_t.z),_t[_]=0,_t[m]=0,_t[u]=b>0?1:-1,d.push(_t.x,_t.y,_t.z),h.push(Lt/R),h.push(1-Tt/C),rt+=1}}for(let Tt=0;Tt<C;Tt++)for(let mt=0;mt<R;mt++){const Lt=f+mt+j*Tt,qt=f+mt+j*(Tt+1),et=f+(mt+1)+j*(Tt+1),Q=f+(mt+1)+j*Tt;l.push(Lt,qt,Q),l.push(qt,et,Q),H+=6}a.addGroup(p,H,M),p+=H,f+=rt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ft(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function rs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const o=i[e][n];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=o.clone():Array.isArray(o)?t[e][n]=o.slice():t[e][n]=o}}return t}function Dn(i){const t={};for(let e=0;e<i.length;e++){const n=rs(i[e]);for(const o in n)t[o]=n[o]}return t}function Qu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ud(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Te.workingColorSpace}const as={clone:rs,merge:Dn};var tf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ef=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $e extends Xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tf,this.fragmentShader=ef,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=Qu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const o in this.uniforms){const r=this.uniforms[o].value;r&&r.isTexture?e.uniforms[o]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[o]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[o]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[o]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[o]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[o]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[o]={type:"m4",value:r.toArray()}:e.uniforms[o]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const o in this.extensions)this.extensions[o]===!0&&(n[o]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class fd extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=Ci}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Gi=new L,Dc=new pt,Lc=new pt;class On extends fd{constructor(t=50,e=1,n=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=o,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=zs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan($o*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zs*2*Math.atan(Math.tan($o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z)}getViewSize(t,e){return this.getViewBounds(t,Dc,Lc),e.subVectors(Lc,Dc)}setViewOffset(t,e,n,o,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan($o*.5*this.fov)/this.zoom,n=2*e,o=this.aspect*n,s=-.5*o;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*o/l,e-=r.offsetY*n/c,o*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+o,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Lo=-90,Io=1;class nf extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new On(Lo,Io,t,e);o.layers=this.layers,this.add(o);const s=new On(Lo,Io,t,e);s.layers=this.layers,this.add(s);const r=new On(Lo,Io,t,e);r.layers=this.layers,this.add(r);const a=new On(Lo,Io,t,e);a.layers=this.layers,this.add(a);const l=new On(Lo,Io,t,e);l.layers=this.layers,this.add(l);const c=new On(Lo,Io,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,o,s,r,a,l]=e;for(const c of e)this.remove(c);if(t===Ci)n.up.set(0,1,0),n.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,l,c,d]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,o),t.render(e,s),t.setRenderTarget(n,1,o),t.render(e,r),t.setRenderTarget(n,2,o),t.render(e,a),t.setRenderTarget(n,3,o),t.render(e,l),t.setRenderTarget(n,4,o),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,o),t.render(e,d),t.setRenderTarget(h,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class pd extends bn{constructor(t,e,n,o,s,r,a,l,c,d){t=t!==void 0?t:[],e=e!==void 0?e:es,super(t,e,n,o,s,r,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class of extends ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},o=[n,n,n,n,n,n];this.texture=new pd(o,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:hi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new ft(5,5,5),s=new $e({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:Ai});s.uniforms.tEquirect.value=e;const r=new T(o,s),a=e.minFilter;return e.minFilter===ho&&(e.minFilter=hi),new nf(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,o){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,o);t.setRenderTarget(s)}}class sf extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class rf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Fl,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let o=0,s=this.stride;o<s;o++)this.array[t+o]=e.array[n+o];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Rn=new L;class Nr{constructor(t,e,n,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=o}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.applyMatrix4(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.applyNormalMatrix(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.transformDirection(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ai(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ai(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ai(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ai(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ai(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),o=Ue(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=o,this}setXYZW(t,e,n,o,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),o=Ue(o,this.array),s=Ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=o,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const o=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[o+s])}return new He(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Nr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const o=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[o+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ql extends Xi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Uo;const Ss=new L,Fo=new L,No=new L,Oo=new pt,ys=new pt,md=new Ce,lr=new L,ws=new L,cr=new L,Ic=new pt,ya=new pt,Uc=new pt;class gd extends Ke{constructor(t=new Ql){if(super(),this.isSprite=!0,this.type="Sprite",Uo===void 0){Uo=new ze;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new rf(e,5);Uo.setIndex([0,1,2,0,2,3]),Uo.setAttribute("position",new Nr(n,3,0,!1)),Uo.setAttribute("uv",new Nr(n,2,3,!1))}this.geometry=Uo,this.material=t,this.center=new pt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fo.setFromMatrixScale(this.matrixWorld),md.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),No.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fo.multiplyScalar(-No.z);const n=this.material.rotation;let o,s;n!==0&&(s=Math.cos(n),o=Math.sin(n));const r=this.center;hr(lr.set(-.5,-.5,0),No,r,Fo,o,s),hr(ws.set(.5,-.5,0),No,r,Fo,o,s),hr(cr.set(.5,.5,0),No,r,Fo,o,s),Ic.set(0,0),ya.set(1,0),Uc.set(1,1);let a=t.ray.intersectTriangle(lr,ws,cr,!1,Ss);if(a===null&&(hr(ws.set(-.5,.5,0),No,r,Fo,o,s),ya.set(0,1),a=t.ray.intersectTriangle(lr,cr,ws,!1,Ss),a===null))return;const l=t.ray.origin.distanceTo(Ss);l<t.near||l>t.far||e.push({distance:l,point:Ss.clone(),uv:Yn.getInterpolation(Ss,lr,ws,cr,Ic,ya,Uc,new pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function hr(i,t,e,n,o,s){Oo.subVectors(i,e).addScalar(.5).multiply(n),o!==void 0?(ys.x=s*Oo.x-o*Oo.y,ys.y=o*Oo.x+s*Oo.y):ys.copy(Oo),i.copy(t),i.x+=ys.x,i.y+=ys.y,i.applyMatrix4(md)}class _d extends bn{constructor(t=null,e=1,n=1,o,s,r,a,l,c=Ln,d=Ln,h,f){super(null,r,a,l,c,d,o,s,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Nl extends He{constructor(t,e,n,o=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Bo=new Ce,Fc=new Ce,dr=[],Nc=new mo,af=new Ce,Ms=new T,bs=new hs;class ls extends T{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Nl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<n;o++)this.setMatrixAt(o,af)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mo),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bo),Nc.copy(t.boundingBox).applyMatrix4(Bo),this.boundingBox.union(Nc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bo),bs.copy(t.boundingSphere).applyMatrix4(Bo),this.boundingSphere.union(bs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,o=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let a=0;a<n.length;a++)n[a]=o[r+a]}raycast(t,e){const n=this.matrixWorld,o=this.count;if(Ms.geometry=this.geometry,Ms.material=this.material,Ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bs.copy(this.boundingSphere),bs.applyMatrix4(n),t.ray.intersectsSphere(bs)!==!1))for(let s=0;s<o;s++){this.getMatrixAt(s,Bo),Fc.multiplyMatrices(n,Bo),Ms.matrixWorld=Fc,Ms.raycast(t,dr);for(let r=0,a=dr.length;r<a;r++){const l=dr[r];l.instanceId=s,l.object=this,e.push(l)}dr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Nl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,o=n.length+1;this.morphTexture===null&&(this.morphTexture=new _d(new Float32Array(o*this.count),o,this.count,Yl,di));const s=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=o*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const wa=new L,lf=new L,cf=new ge;class Ei{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,o){return this.normal.set(t,e,n),this.constant=o,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const o=wa.subVectors(n,e).cross(lf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(wa),o=this.normal.dot(n);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/o;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||cf.getNormalMatrix(t),o=this.coplanarPoint(wa).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-o.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const no=new hs,ur=new L;class tc{constructor(t=new Ei,e=new Ei,n=new Ei,o=new Ei,s=new Ei,r=new Ei){this.planes=[t,e,n,o,s,r]}set(t,e,n,o,s,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(o),a[4].copy(s),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ci){const n=this.planes,o=t.elements,s=o[0],r=o[1],a=o[2],l=o[3],c=o[4],d=o[5],h=o[6],f=o[7],p=o[8],g=o[9],_=o[10],m=o[11],u=o[12],S=o[13],v=o[14],y=o[15];if(n[0].setComponents(l-s,f-c,m-p,y-u).normalize(),n[1].setComponents(l+s,f+c,m+p,y+u).normalize(),n[2].setComponents(l+r,f+d,m+g,y+S).normalize(),n[3].setComponents(l-r,f-d,m-g,y-S).normalize(),n[4].setComponents(l-a,f-h,m-_,y-v).normalize(),e===Ci)n[5].setComponents(l+a,f+h,m+_,y+v).normalize();else if(e===Ur)n[5].setComponents(a,h,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),no.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),no.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(no)}intersectsSprite(t){return no.center.set(0,0,0),no.radius=.7071067811865476,no.applyMatrix4(t.matrixWorld),this.intersectsSphere(no)}intersectsSphere(t){const e=this.planes,n=t.center,o=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<o)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const o=e[n];if(ur.x=o.normal.x>0?t.max.x:t.min.x,ur.y=o.normal.y>0?t.max.y:t.min.y,ur.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(ur)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class vd extends Xi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Or=new L,Br=new L,Oc=new Ce,Es=new Jl,fr=new hs,Ma=new L,Bc=new L;class hf extends Ke{constructor(t=new ze,e=new vd){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let o=1,s=e.count;o<s;o++)Or.fromBufferAttribute(e,o-1),Br.fromBufferAttribute(e,o),n[o]=n[o-1],n[o]+=Or.distanceTo(Br);t.setAttribute("lineDistance",new de(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,o=this.matrixWorld,s=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fr.copy(n.boundingSphere),fr.applyMatrix4(o),fr.radius+=s,t.ray.intersectsSphere(fr)===!1)return;Oc.copy(o).invert(),Es.copy(t.ray).applyMatrix4(Oc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=n.index,f=n.attributes.position;if(d!==null){const p=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let _=p,m=g-1;_<m;_+=c){const u=d.getX(_),S=d.getX(_+1),v=pr(this,t,Es,l,u,S);v&&e.push(v)}if(this.isLineLoop){const _=d.getX(g-1),m=d.getX(p),u=pr(this,t,Es,l,_,m);u&&e.push(u)}}else{const p=Math.max(0,r.start),g=Math.min(f.count,r.start+r.count);for(let _=p,m=g-1;_<m;_+=c){const u=pr(this,t,Es,l,_,_+1);u&&e.push(u)}if(this.isLineLoop){const _=pr(this,t,Es,l,g-1,p);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const o=e[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function pr(i,t,e,n,o,s){const r=i.geometry.attributes.position;if(Or.fromBufferAttribute(r,o),Br.fromBufferAttribute(r,s),e.distanceSqToSegment(Or,Br,Ma,Bc)>n)return;Ma.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Ma);if(!(l<t.near||l>t.far))return{distance:l,point:Bc.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const zc=new L,kc=new L;class df extends hf{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let o=0,s=e.count;o<s;o+=2)zc.fromBufferAttribute(e,o),kc.fromBufferAttribute(e,o+1),n[o]=o===0?0:n[o-1],n[o+1]=n[o]+zc.distanceTo(kc);t.setAttribute("lineDistance",new de(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class lt extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Yi extends bn{constructor(t,e,n,o,s,r,a,l,c){super(t,e,n,o,s,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class xd extends bn{constructor(t,e,n,o,s,r,a,l,c,d=jo){if(d!==jo&&d!==os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===jo&&(n=uo),n===void 0&&d===os&&(n=is),super(null,o,s,r,a,l,d,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ln,this.minFilter=l!==void 0?l:Ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Ui{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,o=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(o),e.push(s),o=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let o=0;const s=n.length;let r;e?r=e:r=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(o=Math.floor(a+(l-a)/2),c=n[o]-r,c<0)a=o+1;else if(c>0)l=o-1;else{l=o;break}if(o=l,n[o]===r)return o/(s-1);const d=n[o],f=n[o+1]-d,p=(r-d)/f;return(o+p)/(s-1)}getTangent(t,e){let o=t-1e-4,s=t+1e-4;o<0&&(o=0),s>1&&(s=1);const r=this.getPoint(o),a=this.getPoint(s),l=e||(r.isVector2?new pt:new L);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new L,o=[],s=[],r=[],a=new L,l=new Ce;for(let p=0;p<=t;p++){const g=p/t;o[p]=this.getTangentAt(g,new L)}s[0]=new L,r[0]=new L;let c=Number.MAX_VALUE;const d=Math.abs(o[0].x),h=Math.abs(o[0].y),f=Math.abs(o[0].z);d<=c&&(c=d,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(o[0],n).normalize(),s[0].crossVectors(o[0],a),r[0].crossVectors(o[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),r[p]=r[p-1].clone(),a.crossVectors(o[p-1],o[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(_e(o[p-1].dot(o[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,g))}r[p].crossVectors(o[p],s[p])}if(e===!0){let p=Math.acos(_e(s[0].dot(s[t]),-1,1));p/=t,o[0].dot(a.crossVectors(s[0],s[t]))>0&&(p=-p);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(o[g],p*g)),r[g].crossVectors(o[g],s[g])}return{tangents:o,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Sd extends Ui{constructor(t=0,e=0,n=1,o=1,s=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=o,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new pt){const n=e,o=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=o;for(;s>o;)s-=o;s<Number.EPSILON&&(r?s=0:s=o),this.aClockwise===!0&&!r&&(s===o?s=-o:s=s-o);const a=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*d-p*h+this.aX,c=f*h+p*d+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class uf extends Sd{constructor(t,e,n,o,s,r){super(t,e,n,n,o,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function ec(){let i=0,t=0,e=0,n=0;function o(s,r,a,l){i=s,t=a,e=-3*s+3*r-2*a-l,n=2*s-2*r+a+l}return{initCatmullRom:function(s,r,a,l,c){o(r,a,c*(a-s),c*(l-r))},initNonuniformCatmullRom:function(s,r,a,l,c,d,h){let f=(r-s)/c-(a-s)/(c+d)+(a-r)/d,p=(a-r)/d-(l-r)/(d+h)+(l-a)/h;f*=d,p*=d,o(r,a,f,p)},calc:function(s){const r=s*s,a=r*s;return i+t*s+e*r+n*a}}}const mr=new L,ba=new ec,Ea=new ec,Ta=new ec;class Wo extends Ui{constructor(t=[],e=!1,n="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=o}getPoint(t,e=new L){const n=e,o=this.points,s=o.length,r=(s-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,d;this.closed||a>0?c=o[(a-1)%s]:(mr.subVectors(o[0],o[1]).add(o[0]),c=mr);const h=o[a%s],f=o[(a+1)%s];if(this.closed||a+2<s?d=o[(a+2)%s]:(mr.subVectors(o[s-1],o[s-2]).add(o[s-1]),d=mr),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),p),_=Math.pow(h.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(d),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),ba.initNonuniformCatmullRom(c.x,h.x,f.x,d.x,g,_,m),Ea.initNonuniformCatmullRom(c.y,h.y,f.y,d.y,g,_,m),Ta.initNonuniformCatmullRom(c.z,h.z,f.z,d.z,g,_,m)}else this.curveType==="catmullrom"&&(ba.initCatmullRom(c.x,h.x,f.x,d.x,this.tension),Ea.initCatmullRom(c.y,h.y,f.y,d.y,this.tension),Ta.initCatmullRom(c.z,h.z,f.z,d.z,this.tension));return n.set(ba.calc(l),Ea.calc(l),Ta.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const o=this.points[e];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(new L().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Wc(i,t,e,n,o){const s=(n-t)*.5,r=(o-e)*.5,a=i*i,l=i*a;return(2*e-2*n+s+r)*l+(-3*e+3*n-2*s-r)*a+s*i+e}function ff(i,t){const e=1-i;return e*e*t}function pf(i,t){return 2*(1-i)*i*t}function mf(i,t){return i*i*t}function Fs(i,t,e,n){return ff(i,t)+pf(i,e)+mf(i,n)}function gf(i,t){const e=1-i;return e*e*e*t}function _f(i,t){const e=1-i;return 3*e*e*i*t}function vf(i,t){return 3*(1-i)*i*i*t}function xf(i,t){return i*i*i*t}function Ns(i,t,e,n,o){return gf(i,t)+_f(i,e)+vf(i,n)+xf(i,o)}class Sf extends Ui{constructor(t=new pt,e=new pt,n=new pt,o=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=o}getPoint(t,e=new pt){const n=e,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Ns(t,o.x,s.x,r.x,a.x),Ns(t,o.y,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class yf extends Ui{constructor(t=new L,e=new L,n=new L,o=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=o}getPoint(t,e=new L){const n=e,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Ns(t,o.x,s.x,r.x,a.x),Ns(t,o.y,s.y,r.y,a.y),Ns(t,o.z,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class wf extends Ui{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Mf extends Ui{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bf extends Ui{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){const n=e,o=this.v0,s=this.v1,r=this.v2;return n.set(Fs(t,o.x,s.x,r.x),Fs(t,o.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yd extends Ui{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,o=this.v0,s=this.v1,r=this.v2;return n.set(Fs(t,o.x,s.x,r.x),Fs(t,o.y,s.y,r.y),Fs(t,o.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ef extends Ui{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){const n=e,o=this.points,s=(o.length-1)*t,r=Math.floor(s),a=s-r,l=o[r===0?r:r-1],c=o[r],d=o[r>o.length-2?o.length-1:r+1],h=o[r>o.length-3?o.length-1:r+2];return n.set(Wc(a,l.x,c.x,d.x,h.x),Wc(a,l.y,c.y,d.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const o=this.points[e];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(new pt().fromArray(o))}return this}}var Tf=Object.freeze({__proto__:null,ArcCurve:uf,CatmullRomCurve3:Wo,CubicBezierCurve:Sf,CubicBezierCurve3:yf,EllipseCurve:Sd,LineCurve:wf,LineCurve3:Mf,QuadraticBezierCurve:bf,QuadraticBezierCurve3:yd,SplineCurve:Ef});class Di extends ze{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,n=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:o},e=Math.floor(e),o=_e(o,0,Math.PI*2);const s=[],r=[],a=[],l=[],c=[],d=1/e,h=new L,f=new pt,p=new L,g=new L,_=new L;let m=0,u=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:m=t[S+1].x-t[S].x,u=t[S+1].y-t[S].y,p.x=u*1,p.y=-m,p.z=u*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[S+1].x-t[S].x,u=t[S+1].y-t[S].y,p.x=u*1,p.y=-m,p.z=u*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(g)}for(let S=0;S<=e;S++){const v=n+S*d*o,y=Math.sin(v),E=Math.cos(v);for(let b=0;b<=t.length-1;b++){h.x=t[b].x*y,h.y=t[b].y,h.z=t[b].x*E,r.push(h.x,h.y,h.z),f.x=S/e,f.y=b/(t.length-1),a.push(f.x,f.y);const R=l[3*b+0]*y,C=l[3*b+1],M=l[3*b+0]*E;c.push(R,C,M)}}for(let S=0;S<e;S++)for(let v=0;v<t.length-1;v++){const y=v+S*t.length,E=y,b=y+t.length,R=y+t.length+1,C=y+1;s.push(E,b,C),s.push(R,C,b)}this.setIndex(s),this.setAttribute("position",new de(r,3)),this.setAttribute("uv",new de(a,2)),this.setAttribute("normal",new de(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Di(t.points,t.segments,t.phiStart,t.phiLength)}}class li extends ze{constructor(t=1,e=32,n=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:o},e=Math.max(3,e);const s=[],r=[],a=[],l=[],c=new L,d=new pt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){const p=n+h/e*o;c.x=t*Math.cos(p),c.y=t*Math.sin(p),r.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(r[f]/t+1)/2,d.y=(r[f+1]/t+1)/2,l.push(d.x,d.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(a,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new li(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Rt extends ze{constructor(t=1,e=1,n=1,o=32,s=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:o,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l};const c=this;o=Math.floor(o),s=Math.floor(s);const d=[],h=[],f=[],p=[];let g=0;const _=[],m=n/2;let u=0;S(),r===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(d),this.setAttribute("position",new de(h,3)),this.setAttribute("normal",new de(f,3)),this.setAttribute("uv",new de(p,2));function S(){const y=new L,E=new L;let b=0;const R=(e-t)/n;for(let C=0;C<=s;C++){const M=[],w=C/s,I=w*(e-t)+t;for(let B=0;B<=o;B++){const O=B/o,U=O*l+a,j=Math.sin(U),$=Math.cos(U);E.x=I*j,E.y=-w*n+m,E.z=I*$,h.push(E.x,E.y,E.z),y.set(j,R,$).normalize(),f.push(y.x,y.y,y.z),p.push(O,1-w),M.push(g++)}_.push(M)}for(let C=0;C<o;C++)for(let M=0;M<s;M++){const w=_[M][C],I=_[M+1][C],B=_[M+1][C+1],O=_[M][C+1];(t>0||M!==0)&&(d.push(w,I,O),b+=3),(e>0||M!==s-1)&&(d.push(I,B,O),b+=3)}c.addGroup(u,b,0),u+=b}function v(y){const E=g,b=new pt,R=new L;let C=0;const M=y===!0?t:e,w=y===!0?1:-1;for(let B=1;B<=o;B++)h.push(0,m*w,0),f.push(0,w,0),p.push(.5,.5),g++;const I=g;for(let B=0;B<=o;B++){const U=B/o*l+a,j=Math.cos(U),$=Math.sin(U);R.x=M*$,R.y=m*w,R.z=M*j,h.push(R.x,R.y,R.z),f.push(0,w,0),b.x=j*.5+.5,b.y=$*.5*w+.5,p.push(b.x,b.y),g++}for(let B=0;B<o;B++){const O=E+B,U=I+B;y===!0?d.push(U,U+1,O):d.push(U+1,U,O),C+=3}c.addGroup(u,C,y===!0?1:2),u+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Kn extends Rt{constructor(t=1,e=1,n=32,o=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,n,o,s,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:o,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Kn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class qr extends ze{constructor(t=[],e=[],n=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:o};const s=[],r=[];a(o),c(n),d(),this.setAttribute("position",new de(s,3)),this.setAttribute("normal",new de(s.slice(),3)),this.setAttribute("uv",new de(r,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const v=new L,y=new L,E=new L;for(let b=0;b<e.length;b+=3)p(e[b+0],v),p(e[b+1],y),p(e[b+2],E),l(v,y,E,S)}function l(S,v,y,E){const b=E+1,R=[];for(let C=0;C<=b;C++){R[C]=[];const M=S.clone().lerp(y,C/b),w=v.clone().lerp(y,C/b),I=b-C;for(let B=0;B<=I;B++)B===0&&C===b?R[C][B]=M:R[C][B]=M.clone().lerp(w,B/I)}for(let C=0;C<b;C++)for(let M=0;M<2*(b-C)-1;M++){const w=Math.floor(M/2);M%2===0?(f(R[C][w+1]),f(R[C+1][w]),f(R[C][w])):(f(R[C][w+1]),f(R[C+1][w+1]),f(R[C+1][w]))}}function c(S){const v=new L;for(let y=0;y<s.length;y+=3)v.x=s[y+0],v.y=s[y+1],v.z=s[y+2],v.normalize().multiplyScalar(S),s[y+0]=v.x,s[y+1]=v.y,s[y+2]=v.z}function d(){const S=new L;for(let v=0;v<s.length;v+=3){S.x=s[v+0],S.y=s[v+1],S.z=s[v+2];const y=m(S)/2/Math.PI+.5,E=u(S)/Math.PI+.5;r.push(y,1-E)}g(),h()}function h(){for(let S=0;S<r.length;S+=6){const v=r[S+0],y=r[S+2],E=r[S+4],b=Math.max(v,y,E),R=Math.min(v,y,E);b>.9&&R<.1&&(v<.2&&(r[S+0]+=1),y<.2&&(r[S+2]+=1),E<.2&&(r[S+4]+=1))}}function f(S){s.push(S.x,S.y,S.z)}function p(S,v){const y=S*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function g(){const S=new L,v=new L,y=new L,E=new L,b=new pt,R=new pt,C=new pt;for(let M=0,w=0;M<s.length;M+=9,w+=6){S.set(s[M+0],s[M+1],s[M+2]),v.set(s[M+3],s[M+4],s[M+5]),y.set(s[M+6],s[M+7],s[M+8]),b.set(r[w+0],r[w+1]),R.set(r[w+2],r[w+3]),C.set(r[w+4],r[w+5]),E.copy(S).add(v).add(y).divideScalar(3);const I=m(E);_(b,w+0,S,I),_(R,w+2,v,I),_(C,w+4,y,I)}}function _(S,v,y,E){E<0&&S.x===1&&(r[v]=S.x-1),y.x===0&&y.z===0&&(r[v]=E/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function u(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qr(t.vertices,t.indices,t.radius,t.details)}}class fo extends qr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,o=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-o,-n,0,-o,n,0,o,-n,0,o,n,-o,-n,0,-o,n,0,o,-n,0,o,n,0,-n,0,-o,n,0,-o,-n,0,o,n,0,o],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new fo(t.radius,t.detail)}}const gr=new L,_r=new L,Ca=new L,vr=new Yn;class Cf extends ze{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const o=Math.pow(10,4),s=Math.cos($o*e),r=t.getIndex(),a=t.getAttribute("position"),l=r?r.count:a.count,c=[0,0,0],d=["a","b","c"],h=new Array(3),f={},p=[];for(let g=0;g<l;g+=3){r?(c[0]=r.getX(g),c[1]=r.getX(g+1),c[2]=r.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:_,b:m,c:u}=vr;if(_.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),u.fromBufferAttribute(a,c[2]),vr.getNormal(Ca),h[0]=`${Math.round(_.x*o)},${Math.round(_.y*o)},${Math.round(_.z*o)}`,h[1]=`${Math.round(m.x*o)},${Math.round(m.y*o)},${Math.round(m.z*o)}`,h[2]=`${Math.round(u.x*o)},${Math.round(u.y*o)},${Math.round(u.z*o)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let S=0;S<3;S++){const v=(S+1)%3,y=h[S],E=h[v],b=vr[d[S]],R=vr[d[v]],C=`${y}_${E}`,M=`${E}_${y}`;M in f&&f[M]?(Ca.dot(f[M].normal)<=s&&(p.push(b.x,b.y,b.z),p.push(R.x,R.y,R.z)),f[M]=null):C in f||(f[C]={index0:c[S],index1:c[v],normal:Ca.clone()})}}for(const g in f)if(f[g]){const{index0:_,index1:m}=f[g];gr.fromBufferAttribute(a,_),_r.fromBufferAttribute(a,m),p.push(gr.x,gr.y,gr.z),p.push(_r.x,_r.y,_r.z)}this.setAttribute("position",new de(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class nc extends qr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,o=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new nc(t.radius,t.detail)}}class fe extends ze{constructor(t=1,e=1,n=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:o};const s=t/2,r=e/2,a=Math.floor(n),l=Math.floor(o),c=a+1,d=l+1,h=t/a,f=e/l,p=[],g=[],_=[],m=[];for(let u=0;u<d;u++){const S=u*f-r;for(let v=0;v<c;v++){const y=v*h-s;g.push(y,-S,0),_.push(0,0,1),m.push(v/a),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let S=0;S<a;S++){const v=S+c*u,y=S+c*(u+1),E=S+1+c*(u+1),b=S+1+c*u;p.push(v,y,b),p.push(y,E,b)}this.setIndex(p),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(_,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fe(t.width,t.height,t.widthSegments,t.heightSegments)}}class qi extends ze{constructor(t=.5,e=1,n=32,o=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:o,thetaStart:s,thetaLength:r},n=Math.max(3,n),o=Math.max(1,o);const a=[],l=[],c=[],d=[];let h=t;const f=(e-t)/o,p=new L,g=new pt;for(let _=0;_<=o;_++){for(let m=0;m<=n;m++){const u=s+m/n*r;p.x=h*Math.cos(u),p.y=h*Math.sin(u),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,d.push(g.x,g.y)}h+=f}for(let _=0;_<o;_++){const m=_*(n+1);for(let u=0;u<n;u++){const S=u+m,v=S,y=S+n+1,E=S+n+2,b=S+1;a.push(v,y,b),a.push(y,E,b)}}this.setIndex(a),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(c,3)),this.setAttribute("uv",new de(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qi(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Fe extends ze{constructor(t=1,e=32,n=16,o=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:o,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const d=[],h=new L,f=new L,p=[],g=[],_=[],m=[];for(let u=0;u<=n;u++){const S=[],v=u/n;let y=0;u===0&&r===0?y=.5/e:u===n&&l===Math.PI&&(y=-.5/e);for(let E=0;E<=e;E++){const b=E/e;h.x=-t*Math.cos(o+b*s)*Math.sin(r+v*a),h.y=t*Math.cos(r+v*a),h.z=t*Math.sin(o+b*s)*Math.sin(r+v*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),m.push(b+y,1-v),S.push(c++)}d.push(S)}for(let u=0;u<n;u++)for(let S=0;S<e;S++){const v=d[u][S+1],y=d[u][S],E=d[u+1][S],b=d[u+1][S+1];(u!==0||r>0)&&p.push(v,y,b),(u!==n-1||l<Math.PI)&&p.push(y,E,b)}this.setIndex(p),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(_,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class We extends ze{constructor(t=1,e=.4,n=12,o=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:o,arc:s},n=Math.floor(n),o=Math.floor(o);const r=[],a=[],l=[],c=[],d=new L,h=new L,f=new L;for(let p=0;p<=n;p++)for(let g=0;g<=o;g++){const _=g/o*s,m=p/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(_),h.y=(t+e*Math.cos(m))*Math.sin(_),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),f.subVectors(h,d).normalize(),l.push(f.x,f.y,f.z),c.push(g/o),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=o;g++){const _=(o+1)*p+g-1,m=(o+1)*(p-1)+g-1,u=(o+1)*(p-1)+g,S=(o+1)*p+g;r.push(_,m,S),r.push(m,u,S)}this.setIndex(r),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(l,3)),this.setAttribute("uv",new de(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new We(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class zr extends ze{constructor(t=new yd(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,o=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:o,closed:s};const r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new L,l=new L,c=new pt;let d=new L;const h=[],f=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new de(h,3)),this.setAttribute("normal",new de(f,3)),this.setAttribute("uv",new de(p,2));function _(){for(let v=0;v<e;v++)m(v);m(s===!1?e:0),S(),u()}function m(v){d=t.getPointAt(v/e,d);const y=r.normals[v],E=r.binormals[v];for(let b=0;b<=o;b++){const R=b/o*Math.PI*2,C=Math.sin(R),M=-Math.cos(R);l.x=M*y.x+C*E.x,l.y=M*y.y+C*E.y,l.z=M*y.z+C*E.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=d.x+n*l.x,a.y=d.y+n*l.y,a.z=d.z+n*l.z,h.push(a.x,a.y,a.z)}}function u(){for(let v=1;v<=e;v++)for(let y=1;y<=o;y++){const E=(o+1)*(v-1)+(y-1),b=(o+1)*v+(y-1),R=(o+1)*v+y,C=(o+1)*(v-1)+y;g.push(E,b,C),g.push(b,R,C)}}function S(){for(let v=0;v<=e;v++)for(let y=0;y<=o;y++)c.x=v/e,c.y=y/o,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new zr(new Tf[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Af extends $e{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Aa extends Xi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Rf extends Xi{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new ee(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}class Pf extends Xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=au,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Df extends Xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class ic extends Ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Lf extends ic{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ra=new Ce,Gc=new L,Hc=new L;class wd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tc,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Gc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gc),Hc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hc),e.updateMatrixWorld(),Ra.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ra),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ra)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Vc=new Ce,Ts=new L,Pa=new L;class If extends wd{constructor(){super(new On(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pt(4,2),this._viewportCount=6,this._viewports=[new Le(2,1,1,1),new Le(0,1,1,1),new Le(3,1,1,1),new Le(1,1,1,1),new Le(3,0,1,1),new Le(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,o=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ts.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ts),Pa.copy(n.position),Pa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Pa),n.updateMatrixWorld(),o.makeTranslation(-Ts.x,-Ts.y,-Ts.z),Vc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vc)}}class io extends ic{constructor(t,e,n=0,o=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=o,this.shadow=new If}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class oc extends fd{constructor(t=-1,e=1,n=1,o=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=o,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,o,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let s=n-t,r=n+t,a=o+e,l=o-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Uf extends wd{constructor(){super(new oc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Xc extends ic{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new Uf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ff extends On{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Nf{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Yc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Yc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Yc(){return performance.now()}class qc{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=_e(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(_e(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Of extends po{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Zc(i,t,e,n){const o=Bf(n);switch(e){case Jh:return i*t;case td:return i*t;case ed:return i*t*2;case Yl:return i*t/o.components*o.byteLength;case ql:return i*t/o.components*o.byteLength;case nd:return i*t*2/o.components*o.byteLength;case Zl:return i*t*2/o.components*o.byteLength;case Qh:return i*t*3/o.components*o.byteLength;case Qn:return i*t*4/o.components*o.byteLength;case jl:return i*t*4/o.components*o.byteLength;case br:case Er:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tr:case Cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hl:case ul:return Math.max(i,16)*Math.max(t,8)/4;case cl:case dl:return Math.max(i,8)*Math.max(t,8)/2;case fl:case pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case vl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case yl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case bl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Al:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ar:case Pl:case Dl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case id:case Ll:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Il:case Ul:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bf(i){switch(i){case fi:case jh:return{byteLength:1,components:1};case Bs:case $h:case ui:return{byteLength:2,components:1};case Vl:case Xl:return{byteLength:2,components:4};case uo:case Hl:case di:return{byteLength:4,components:1};case Kh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wl);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Md(){let i=null,t=!1,e=null,n=null;function o(s,r){e(s,r),n=i.requestAnimationFrame(o)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(o),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function zf(i){const t=new WeakMap;function e(a,l){const c=a.array,d=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,d),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const d=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,d);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){const g=h[f],_=h[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,h[f]=_)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){const _=h[p];i.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function o(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:o,remove:s,update:r}}var kf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wf=`#ifdef USE_ALPHAHASH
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
#endif`,Gf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yf=`#ifdef USE_AOMAP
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
#endif`,qf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zf=`#ifdef USE_BATCHING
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
#endif`,jf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$f=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qf=`#ifdef USE_IRIDESCENCE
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
#endif`,t0=`#ifdef USE_BUMPMAP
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
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,s0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,r0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,c0=`#define PI 3.141592653589793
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
} // validated`,h0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,d0=`vec3 transformedNormal = objectNormal;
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
#endif`,u0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,f0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,p0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,m0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,g0="gl_FragColor = linearToOutputTexel( gl_FragColor );",_0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,v0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,S0=`#ifdef USE_ENVMAP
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
#endif`,y0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,w0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,b0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,E0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,T0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,C0=`#ifdef USE_GRADIENTMAP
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
}`,A0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,D0=`uniform bool receiveShadow;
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
#endif`,L0=`#ifdef USE_ENVMAP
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
#endif`,I0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,U0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,F0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,N0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,O0=`PhysicalMaterial material;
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
#endif`,B0=`struct PhysicalMaterial {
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
}`,z0=`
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
#endif`,k0=`#if defined( RE_IndirectDiffuse )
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
#endif`,W0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,G0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,H0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,q0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Z0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,j0=`#if defined( USE_POINTS_UV )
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
#endif`,$0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,K0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,J0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Q0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ep=`#ifdef USE_MORPHTARGETS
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
#endif`,np=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ip=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,op=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ap=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lp=`#ifdef USE_NORMALMAP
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
#endif`,cp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,up=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_p=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bp=`float getShadowMask() {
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
}`,Ep=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tp=`#ifdef USE_SKINNING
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
#endif`,Cp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ap=`#ifdef USE_SKINNING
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
#endif`,Rp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ip=`#ifdef USE_TRANSMISSION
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
#endif`,Up=`#ifdef USE_TRANSMISSION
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
#endif`,Fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kp=`uniform sampler2D t2D;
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
}`,Wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xp=`#include <common>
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
}`,Yp=`#if DEPTH_PACKING == 3200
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
}`,qp=`#define DISTANCE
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
}`,Zp=`#define DISTANCE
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
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$p=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kp=`uniform float scale;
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
}`,Jp=`uniform vec3 diffuse;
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
}`,Qp=`#include <common>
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
}`,tm=`uniform vec3 diffuse;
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
}`,em=`#define LAMBERT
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
}`,nm=`#define LAMBERT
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
}`,im=`#define MATCAP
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
}`,om=`#define MATCAP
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
}`,sm=`#define NORMAL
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
}`,rm=`#define NORMAL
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
}`,am=`#define PHONG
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
}`,lm=`#define PHONG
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
}`,cm=`#define STANDARD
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
}`,hm=`#define STANDARD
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
}`,dm=`#define TOON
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
}`,um=`#define TOON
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
}`,fm=`uniform float size;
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
}`,pm=`uniform vec3 diffuse;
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
}`,mm=`#include <common>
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
}`,gm=`uniform vec3 color;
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
}`,_m=`uniform float rotation;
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
}`,vm=`uniform vec3 diffuse;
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
}`,ve={alphahash_fragment:kf,alphahash_pars_fragment:Wf,alphamap_fragment:Gf,alphamap_pars_fragment:Hf,alphatest_fragment:Vf,alphatest_pars_fragment:Xf,aomap_fragment:Yf,aomap_pars_fragment:qf,batching_pars_vertex:Zf,batching_vertex:jf,begin_vertex:$f,beginnormal_vertex:Kf,bsdfs:Jf,iridescence_fragment:Qf,bumpmap_pars_fragment:t0,clipping_planes_fragment:e0,clipping_planes_pars_fragment:n0,clipping_planes_pars_vertex:i0,clipping_planes_vertex:o0,color_fragment:s0,color_pars_fragment:r0,color_pars_vertex:a0,color_vertex:l0,common:c0,cube_uv_reflection_fragment:h0,defaultnormal_vertex:d0,displacementmap_pars_vertex:u0,displacementmap_vertex:f0,emissivemap_fragment:p0,emissivemap_pars_fragment:m0,colorspace_fragment:g0,colorspace_pars_fragment:_0,envmap_fragment:v0,envmap_common_pars_fragment:x0,envmap_pars_fragment:S0,envmap_pars_vertex:y0,envmap_physical_pars_fragment:L0,envmap_vertex:w0,fog_vertex:M0,fog_pars_vertex:b0,fog_fragment:E0,fog_pars_fragment:T0,gradientmap_pars_fragment:C0,lightmap_pars_fragment:A0,lights_lambert_fragment:R0,lights_lambert_pars_fragment:P0,lights_pars_begin:D0,lights_toon_fragment:I0,lights_toon_pars_fragment:U0,lights_phong_fragment:F0,lights_phong_pars_fragment:N0,lights_physical_fragment:O0,lights_physical_pars_fragment:B0,lights_fragment_begin:z0,lights_fragment_maps:k0,lights_fragment_end:W0,logdepthbuf_fragment:G0,logdepthbuf_pars_fragment:H0,logdepthbuf_pars_vertex:V0,logdepthbuf_vertex:X0,map_fragment:Y0,map_pars_fragment:q0,map_particle_fragment:Z0,map_particle_pars_fragment:j0,metalnessmap_fragment:$0,metalnessmap_pars_fragment:K0,morphinstance_vertex:J0,morphcolor_vertex:Q0,morphnormal_vertex:tp,morphtarget_pars_vertex:ep,morphtarget_vertex:np,normal_fragment_begin:ip,normal_fragment_maps:op,normal_pars_fragment:sp,normal_pars_vertex:rp,normal_vertex:ap,normalmap_pars_fragment:lp,clearcoat_normal_fragment_begin:cp,clearcoat_normal_fragment_maps:hp,clearcoat_pars_fragment:dp,iridescence_pars_fragment:up,opaque_fragment:fp,packing:pp,premultiplied_alpha_fragment:mp,project_vertex:gp,dithering_fragment:_p,dithering_pars_fragment:vp,roughnessmap_fragment:xp,roughnessmap_pars_fragment:Sp,shadowmap_pars_fragment:yp,shadowmap_pars_vertex:wp,shadowmap_vertex:Mp,shadowmask_pars_fragment:bp,skinbase_vertex:Ep,skinning_pars_vertex:Tp,skinning_vertex:Cp,skinnormal_vertex:Ap,specularmap_fragment:Rp,specularmap_pars_fragment:Pp,tonemapping_fragment:Dp,tonemapping_pars_fragment:Lp,transmission_fragment:Ip,transmission_pars_fragment:Up,uv_pars_fragment:Fp,uv_pars_vertex:Np,uv_vertex:Op,worldpos_vertex:Bp,background_vert:zp,background_frag:kp,backgroundCube_vert:Wp,backgroundCube_frag:Gp,cube_vert:Hp,cube_frag:Vp,depth_vert:Xp,depth_frag:Yp,distanceRGBA_vert:qp,distanceRGBA_frag:Zp,equirect_vert:jp,equirect_frag:$p,linedashed_vert:Kp,linedashed_frag:Jp,meshbasic_vert:Qp,meshbasic_frag:tm,meshlambert_vert:em,meshlambert_frag:nm,meshmatcap_vert:im,meshmatcap_frag:om,meshnormal_vert:sm,meshnormal_frag:rm,meshphong_vert:am,meshphong_frag:lm,meshphysical_vert:cm,meshphysical_frag:hm,meshtoon_vert:dm,meshtoon_frag:um,points_vert:fm,points_frag:pm,shadow_vert:mm,shadow_frag:gm,sprite_vert:_m,sprite_frag:vm},Gt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},ci={basic:{uniforms:Dn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:Dn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new ee(0)}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:Dn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:Dn([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:Dn([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new ee(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:Dn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:Dn([Gt.points,Gt.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:Dn([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:Dn([Gt.common,Gt.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:Dn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:Dn([Gt.sprite,Gt.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distanceRGBA:{uniforms:Dn([Gt.common,Gt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distanceRGBA_vert,fragmentShader:ve.distanceRGBA_frag},shadow:{uniforms:Dn([Gt.lights,Gt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};ci.physical={uniforms:Dn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};const xr={r:0,b:0,g:0},oo=new mi,xm=new Ce;function Sm(i,t,e,n,o,s,r){const a=new ee(0);let l=s===!0?0:1,c,d,h=null,f=0,p=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function _(v){let y=!1;const E=g(v);E===null?u(a,l):E&&E.isColor&&(u(E,1),y=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,y){const E=g(y);E&&(E.isCubeTexture||E.mapping===Yr)?(d===void 0&&(d=new T(new ft(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:rs(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(b,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(d)),oo.copy(y.backgroundRotation),oo.x*=-1,oo.y*=-1,oo.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(oo.y*=-1,oo.z*=-1),d.material.uniforms.envMap.value=E,d.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(xm.makeRotationFromEuler(oo)),d.material.toneMapped=Te.getTransfer(E.colorSpace)!==Ie,(h!==E||f!==E.version||p!==i.toneMapping)&&(d.material.needsUpdate=!0,h=E,f=E.version,p=i.toneMapping),d.layers.enableAll(),v.unshift(d,d.geometry,d.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new T(new fe(2,2),new $e({name:"BackgroundMaterial",uniforms:rs(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Te.getTransfer(E.colorSpace)!==Ie,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||f!==E.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=E,f=E.version,p=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function u(v,y){v.getRGB(xr,ud(i)),n.buffers.color.setClear(xr.r,xr.g,xr.b,y,r)}function S(){d!==void 0&&(d.geometry.dispose(),d.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,u(a,l)},render:_,addToRenderList:m,dispose:S}}function ym(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},o=f(null);let s=o,r=!1;function a(w,I,B,O,U){let j=!1;const $=h(O,B,I);s!==$&&(s=$,c(s.object)),j=p(w,O,B,U),j&&g(w,O,B,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(j||r)&&(r=!1,y(w,I,B,O),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function d(w){return i.deleteVertexArray(w)}function h(w,I,B){const O=B.wireframe===!0;let U=n[w.id];U===void 0&&(U={},n[w.id]=U);let j=U[I.id];j===void 0&&(j={},U[I.id]=j);let $=j[O];return $===void 0&&($=f(l()),j[O]=$),$}function f(w){const I=[],B=[],O=[];for(let U=0;U<e;U++)I[U]=0,B[U]=0,O[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:B,attributeDivisors:O,object:w,attributes:{},index:null}}function p(w,I,B,O){const U=s.attributes,j=I.attributes;let $=0;const rt=B.getAttributes();for(const H in rt)if(rt[H].location>=0){const Tt=U[H];let mt=j[H];if(mt===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(mt=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(mt=w.instanceColor)),Tt===void 0||Tt.attribute!==mt||mt&&Tt.data!==mt.data)return!0;$++}return s.attributesNum!==$||s.index!==O}function g(w,I,B,O){const U={},j=I.attributes;let $=0;const rt=B.getAttributes();for(const H in rt)if(rt[H].location>=0){let Tt=j[H];Tt===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(Tt=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(Tt=w.instanceColor));const mt={};mt.attribute=Tt,Tt&&Tt.data&&(mt.data=Tt.data),U[H]=mt,$++}s.attributes=U,s.attributesNum=$,s.index=O}function _(){const w=s.newAttributes;for(let I=0,B=w.length;I<B;I++)w[I]=0}function m(w){u(w,0)}function u(w,I){const B=s.newAttributes,O=s.enabledAttributes,U=s.attributeDivisors;B[w]=1,O[w]===0&&(i.enableVertexAttribArray(w),O[w]=1),U[w]!==I&&(i.vertexAttribDivisor(w,I),U[w]=I)}function S(){const w=s.newAttributes,I=s.enabledAttributes;for(let B=0,O=I.length;B<O;B++)I[B]!==w[B]&&(i.disableVertexAttribArray(B),I[B]=0)}function v(w,I,B,O,U,j,$){$===!0?i.vertexAttribIPointer(w,I,B,U,j):i.vertexAttribPointer(w,I,B,O,U,j)}function y(w,I,B,O){_();const U=O.attributes,j=B.getAttributes(),$=I.defaultAttributeValues;for(const rt in j){const H=j[rt];if(H.location>=0){let _t=U[rt];if(_t===void 0&&(rt==="instanceMatrix"&&w.instanceMatrix&&(_t=w.instanceMatrix),rt==="instanceColor"&&w.instanceColor&&(_t=w.instanceColor)),_t!==void 0){const Tt=_t.normalized,mt=_t.itemSize,Lt=t.get(_t);if(Lt===void 0)continue;const qt=Lt.buffer,et=Lt.type,Q=Lt.bytesPerElement,bt=et===i.INT||et===i.UNSIGNED_INT||_t.gpuType===Hl;if(_t.isInterleavedBufferAttribute){const Ft=_t.data,z=Ft.stride,st=_t.offset;if(Ft.isInstancedInterleavedBuffer){for(let G=0;G<H.locationSize;G++)u(H.location+G,Ft.meshPerAttribute);w.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Ft.meshPerAttribute*Ft.count)}else for(let G=0;G<H.locationSize;G++)m(H.location+G);i.bindBuffer(i.ARRAY_BUFFER,qt);for(let G=0;G<H.locationSize;G++)v(H.location+G,mt/H.locationSize,et,Tt,z*Q,(st+mt/H.locationSize*G)*Q,bt)}else{if(_t.isInstancedBufferAttribute){for(let Ft=0;Ft<H.locationSize;Ft++)u(H.location+Ft,_t.meshPerAttribute);w.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Ft=0;Ft<H.locationSize;Ft++)m(H.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,qt);for(let Ft=0;Ft<H.locationSize;Ft++)v(H.location+Ft,mt/H.locationSize,et,Tt,mt*Q,mt/H.locationSize*Ft*Q,bt)}}else if($!==void 0){const Tt=$[rt];if(Tt!==void 0)switch(Tt.length){case 2:i.vertexAttrib2fv(H.location,Tt);break;case 3:i.vertexAttrib3fv(H.location,Tt);break;case 4:i.vertexAttrib4fv(H.location,Tt);break;default:i.vertexAttrib1fv(H.location,Tt)}}}}S()}function E(){C();for(const w in n){const I=n[w];for(const B in I){const O=I[B];for(const U in O)d(O[U].object),delete O[U];delete I[B]}delete n[w]}}function b(w){if(n[w.id]===void 0)return;const I=n[w.id];for(const B in I){const O=I[B];for(const U in O)d(O[U].object),delete O[U];delete I[B]}delete n[w.id]}function R(w){for(const I in n){const B=n[I];if(B[w.id]===void 0)continue;const O=B[w.id];for(const U in O)d(O[U].object),delete O[U];delete B[w.id]}}function C(){M(),r=!0,s!==o&&(s=o,c(s.object))}function M(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:a,reset:C,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function wm(i,t,e){let n;function o(c){n=c}function s(c,d){i.drawArrays(n,c,d),e.update(d,n,1)}function r(c,d,h){h!==0&&(i.drawArraysInstanced(n,c,d,h),e.update(d,n,h))}function a(c,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,h);let p=0;for(let g=0;g<h;g++)p+=d[g];e.update(p,n,1)}function l(c,d,h,f){if(h===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)r(c[g],d[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,d,0,f,0,h);let g=0;for(let _=0;_<h;_++)g+=d[_]*f[_];e.update(g,n,1)}}this.setMode=o,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Mm(i,t,e,n){let o;function s(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");o=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function r(R){return!(R!==Qn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const C=R===ui&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==fi&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==di&&!C)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:S,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:E,maxSamples:b}}function bm(i){const t=this;let e=null,n=0,o=!1,s=!1;const r=new Ei,a=new ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||n!==0||o;return o=f,n=h.length,p},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){e=d(h,f,0)},this.setState=function(h,f,p){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,u=i.get(h);if(!o||g===null||g.length===0||s&&!m)s?d(null):c();else{const S=s?0:n,v=S*4;let y=u.clippingState||null;l.value=y,y=d(g,f,v,p);for(let E=0;E!==v;++E)y[E]=e[E];u.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(h,f,p,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const u=p+_*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<u)&&(m=new Float32Array(u));for(let v=0,y=p;v!==_;++v,y+=4)r.copy(h[v]).applyMatrix4(S,a),r.normal.toArray(m,y),m[y+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Em(i){let t=new WeakMap;function e(r,a){return a===rl?r.mapping=es:a===al&&(r.mapping=ns),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===rl||a===al)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new of(l.height);return c.fromEquirectangularTexture(i,r),t.set(r,c),r.addEventListener("dispose",o),e(c.texture,r.mapping)}else return null}}return r}function o(r){const a=r.target;a.removeEventListener("dispose",o);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Vo=4,jc=[.125,.215,.35,.446,.526,.582],co=20,Da=new oc,$c=new ee;let La=null,Ia=0,Ua=0,Fa=!1;const ro=(1+Math.sqrt(5))/2,zo=1/ro,Kc=[new L(-ro,zo,0),new L(ro,zo,0),new L(-zo,0,ro),new L(zo,0,ro),new L(0,ro,-zo),new L(0,ro,zo),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class Jc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,o=100){La=this._renderer.getRenderTarget(),Ia=this._renderer.getActiveCubeFace(),Ua=this._renderer.getActiveMipmapLevel(),Fa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,o,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=th(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(La,Ia,Ua),this._renderer.xr.enabled=Fa,t.scissorTest=!1,Sr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===es||t.mapping===ns?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),La=this._renderer.getRenderTarget(),Ia=this._renderer.getActiveCubeFace(),Ua=this._renderer.getActiveMipmapLevel(),Fa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:hi,minFilter:hi,generateMipmaps:!1,type:ui,format:Qn,colorSpace:ss,depthBuffer:!1},o=Qc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Tm(s)),this._blurMaterial=Cm(s,t,e)}return o}_compileMaterial(t){const e=new T(this._lodPlanes[0],t);this._renderer.compile(e,Da)}_sceneToCubeUV(t,e,n,o){const a=new On(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor($c),d.toneMapping=Hi,d.autoClear=!1;const p=new dn({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),g=new T(new ft,p);let _=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,_=!0):(p.color.copy($c),_=!0);for(let u=0;u<6;u++){const S=u%3;S===0?(a.up.set(0,l[u],0),a.lookAt(c[u],0,0)):S===1?(a.up.set(0,0,l[u]),a.lookAt(0,c[u],0)):(a.up.set(0,l[u],0),a.lookAt(0,0,c[u]));const v=this._cubeSize;Sr(o,S*v,u>2?v:0,v,v),d.setRenderTarget(o),_&&d.render(g,a),d.render(t,a)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=f,d.autoClear=h,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,o=t.mapping===es||t.mapping===ns;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=eh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=th());const s=o?this._cubemapMaterial:this._equirectMaterial,r=new T(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;Sr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Da)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const o=this._lodPlanes.length;for(let s=1;s<o;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Kc[(o-s-1)%Kc.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,o,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,o,"latitudinal",s),this._halfBlur(r,t,n,n,o,"longitudinal",s)}_halfBlur(t,e,n,o,s,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new T(this._lodPlanes[o],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*co-1),_=s/g,m=isFinite(s)?1+Math.floor(d*_):co;m>co&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${co}`);const u=[];let S=0;for(let R=0;R<co;++R){const C=R/_,M=Math.exp(-C*C/2);u.push(M),R===0?S+=M:R<m&&(S+=2*M)}for(let R=0;R<u.length;R++)u[R]=u[R]/S;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=u,f.latitudinal.value=r==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;const y=this._sizeLods[o],E=3*y*(o>v-Vo?o-v+Vo:0),b=4*(this._cubeSize-y);Sr(e,E,b,3*y,2*y),l.setRenderTarget(e),l.render(h,Da)}}function Tm(i){const t=[],e=[],n=[];let o=i;const s=i-Vo+1+jc.length;for(let r=0;r<s;r++){const a=Math.pow(2,o);e.push(a);let l=1/a;r>i-Vo?l=jc[r-i+Vo-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),d=-c,h=1+c,f=[d,d,h,d,h,h,d,d,h,h,d,h],p=6,g=6,_=3,m=2,u=1,S=new Float32Array(_*g*p),v=new Float32Array(m*g*p),y=new Float32Array(u*g*p);for(let b=0;b<p;b++){const R=b%3*2/3-1,C=b>2?0:-1,M=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];S.set(M,_*g*b),v.set(f,m*g*b);const w=[b,b,b,b,b,b];y.set(w,u*g*b)}const E=new ze;E.setAttribute("position",new He(S,_)),E.setAttribute("uv",new He(v,m)),E.setAttribute("faceIndex",new He(y,u)),t.push(E),o>Vo&&o--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Qc(i,t,e){const n=new ti(i,t,e);return n.texture.mapping=Yr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Sr(i,t,e,n,o){i.viewport.set(t,e,n,o),i.scissor.set(t,e,n,o)}function Cm(i,t,e){const n=new Float32Array(co),o=new L(0,1,0);return new $e({name:"SphericalGaussianBlur",defines:{n:co,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:sc(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function th(){return new $e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sc(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function eh(){return new $e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function sc(){return`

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
	`}function Am(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===rl||l===al,d=l===es||l===ns;if(c||d){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Jc(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const p=a.image;return c&&p&&p.height>0||d&&p&&o(p)?(e===null&&(e=new Jc(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function o(a){let l=0;const c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Rm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let o;switch(n){case"WEBGL_depth_texture":o=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=i.getExtension(n)}return t[n]=o,o}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const o=e(n);return o===null&&ko("THREE.WebGLRenderer: "+n+" extension not supported."),o}}}function Pm(i,t,e,n){const o={},s=new WeakMap;function r(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",r),delete o[f.id];const p=s.get(f);p&&(t.remove(p),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return o[f.id]===!0||(f.addEventListener("dispose",r),o[f.id]=!0,e.memory.geometries++),f}function l(h){const f=h.attributes;for(const p in f)t.update(f[p],i.ARRAY_BUFFER)}function c(h){const f=[],p=h.index,g=h.attributes.position;let _=0;if(p!==null){const S=p.array;_=p.version;for(let v=0,y=S.length;v<y;v+=3){const E=S[v+0],b=S[v+1],R=S[v+2];f.push(E,b,b,R,R,E)}}else if(g!==void 0){const S=g.array;_=g.version;for(let v=0,y=S.length/3-1;v<y;v+=3){const E=v+0,b=v+1,R=v+2;f.push(E,b,b,R,R,E)}}else return;const m=new(sd(f)?dd:hd)(f,1);m.version=_;const u=s.get(h);u&&t.remove(u),s.set(h,m)}function d(h){const f=s.get(h);if(f){const p=h.index;p!==null&&f.version<p.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:d}}function Dm(i,t,e){let n;function o(f){n=f}let s,r;function a(f){s=f.type,r=f.bytesPerElement}function l(f,p){i.drawElements(n,p,s,f*r),e.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,f*r,g),e.update(p,n,g))}function d(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,f,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];e.update(m,n,1)}function h(f,p,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<f.length;u++)c(f[u]/r,p[u],_[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,f,0,_,0,g);let u=0;for(let S=0;S<g;S++)u+=p[S]*_[S];e.update(u,n,1)}}this.setMode=o,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function Lm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function o(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:o,update:n}}function Im(i,t,e){const n=new WeakMap,o=new Le;function s(r,a,l){const c=r.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let w=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",w)};var p=w;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let y=0;g===!0&&(y=1),_===!0&&(y=2),m===!0&&(y=3);let E=a.attributes.position.count*y,b=1;E>t.maxTextureSize&&(b=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const R=new Float32Array(E*b*4*h),C=new ad(R,E,b,h);C.type=di,C.needsUpdate=!0;const M=y*4;for(let I=0;I<h;I++){const B=u[I],O=S[I],U=v[I],j=E*b*4*I;for(let $=0;$<B.count;$++){const rt=$*M;g===!0&&(o.fromBufferAttribute(B,$),R[j+rt+0]=o.x,R[j+rt+1]=o.y,R[j+rt+2]=o.z,R[j+rt+3]=0),_===!0&&(o.fromBufferAttribute(O,$),R[j+rt+4]=o.x,R[j+rt+5]=o.y,R[j+rt+6]=o.z,R[j+rt+7]=0),m===!0&&(o.fromBufferAttribute(U,$),R[j+rt+8]=o.x,R[j+rt+9]=o.y,R[j+rt+10]=o.z,R[j+rt+11]=U.itemSize===4?o.w:1)}}f={count:h,texture:C,size:new pt(E,b)},n.set(a,f),a.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Um(i,t,e,n){let o=new WeakMap;function s(l){const c=n.render.frame,d=l.geometry,h=t.get(l,d);if(o.get(h)!==c&&(t.update(h),o.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),o.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),o.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;o.get(f)!==c&&(f.update(),o.set(f,c))}return h}function r(){o=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:r}}const bd=new bn,nh=new xd(1,1),Ed=new ad,Td=new Gu,Cd=new pd,ih=[],oh=[],sh=new Float32Array(16),rh=new Float32Array(9),ah=new Float32Array(4);function ds(i,t,e){const n=i[0];if(n<=0||n>0)return i;const o=t*e;let s=ih[o];if(s===void 0&&(s=new Float32Array(o),ih[o]=s),t!==0){n.toArray(s,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(s,a)}return s}function un(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function fn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Zr(i,t){let e=oh[t];e===void 0&&(e=new Int32Array(t),oh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Fm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Nm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2fv(this.addr,t),fn(e,t)}}function Om(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(un(e,t))return;i.uniform3fv(this.addr,t),fn(e,t)}}function Bm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4fv(this.addr,t),fn(e,t)}}function zm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;ah.set(n),i.uniformMatrix2fv(this.addr,!1,ah),fn(e,n)}}function km(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;rh.set(n),i.uniformMatrix3fv(this.addr,!1,rh),fn(e,n)}}function Wm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;sh.set(n),i.uniformMatrix4fv(this.addr,!1,sh),fn(e,n)}}function Gm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Hm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2iv(this.addr,t),fn(e,t)}}function Vm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;i.uniform3iv(this.addr,t),fn(e,t)}}function Xm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4iv(this.addr,t),fn(e,t)}}function Ym(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function qm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2uiv(this.addr,t),fn(e,t)}}function Zm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;i.uniform3uiv(this.addr,t),fn(e,t)}}function jm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4uiv(this.addr,t),fn(e,t)}}function $m(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o);let s;this.type===i.SAMPLER_2D_SHADOW?(nh.compareFunction=od,s=nh):s=bd,e.setTexture2D(t||s,o)}function Km(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTexture3D(t||Td,o)}function Jm(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTextureCube(t||Cd,o)}function Qm(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTexture2DArray(t||Ed,o)}function tg(i){switch(i){case 5126:return Fm;case 35664:return Nm;case 35665:return Om;case 35666:return Bm;case 35674:return zm;case 35675:return km;case 35676:return Wm;case 5124:case 35670:return Gm;case 35667:case 35671:return Hm;case 35668:case 35672:return Vm;case 35669:case 35673:return Xm;case 5125:return Ym;case 36294:return qm;case 36295:return Zm;case 36296:return jm;case 35678:case 36198:case 36298:case 36306:case 35682:return $m;case 35679:case 36299:case 36307:return Km;case 35680:case 36300:case 36308:case 36293:return Jm;case 36289:case 36303:case 36311:case 36292:return Qm}}function eg(i,t){i.uniform1fv(this.addr,t)}function ng(i,t){const e=ds(t,this.size,2);i.uniform2fv(this.addr,e)}function ig(i,t){const e=ds(t,this.size,3);i.uniform3fv(this.addr,e)}function og(i,t){const e=ds(t,this.size,4);i.uniform4fv(this.addr,e)}function sg(i,t){const e=ds(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function rg(i,t){const e=ds(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ag(i,t){const e=ds(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function lg(i,t){i.uniform1iv(this.addr,t)}function cg(i,t){i.uniform2iv(this.addr,t)}function hg(i,t){i.uniform3iv(this.addr,t)}function dg(i,t){i.uniform4iv(this.addr,t)}function ug(i,t){i.uniform1uiv(this.addr,t)}function fg(i,t){i.uniform2uiv(this.addr,t)}function pg(i,t){i.uniform3uiv(this.addr,t)}function mg(i,t){i.uniform4uiv(this.addr,t)}function gg(i,t,e){const n=this.cache,o=t.length,s=Zr(e,o);un(n,s)||(i.uniform1iv(this.addr,s),fn(n,s));for(let r=0;r!==o;++r)e.setTexture2D(t[r]||bd,s[r])}function _g(i,t,e){const n=this.cache,o=t.length,s=Zr(e,o);un(n,s)||(i.uniform1iv(this.addr,s),fn(n,s));for(let r=0;r!==o;++r)e.setTexture3D(t[r]||Td,s[r])}function vg(i,t,e){const n=this.cache,o=t.length,s=Zr(e,o);un(n,s)||(i.uniform1iv(this.addr,s),fn(n,s));for(let r=0;r!==o;++r)e.setTextureCube(t[r]||Cd,s[r])}function xg(i,t,e){const n=this.cache,o=t.length,s=Zr(e,o);un(n,s)||(i.uniform1iv(this.addr,s),fn(n,s));for(let r=0;r!==o;++r)e.setTexture2DArray(t[r]||Ed,s[r])}function Sg(i){switch(i){case 5126:return eg;case 35664:return ng;case 35665:return ig;case 35666:return og;case 35674:return sg;case 35675:return rg;case 35676:return ag;case 5124:case 35670:return lg;case 35667:case 35671:return cg;case 35668:case 35672:return hg;case 35669:case 35673:return dg;case 5125:return ug;case 36294:return fg;case 36295:return pg;case 36296:return mg;case 35678:case 36198:case 36298:case 36306:case 35682:return gg;case 35679:case 36299:case 36307:return _g;case 35680:case 36300:case 36308:case 36293:return vg;case 36289:case 36303:case 36311:case 36292:return xg}}class yg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=tg(e.type)}}class wg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sg(e.type)}}class Mg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const o=this.seq;for(let s=0,r=o.length;s!==r;++s){const a=o[s];a.setValue(t,e[a.id],n)}}}const Na=/(\w+)(\])?(\[|\.)?/g;function lh(i,t){i.seq.push(t),i.map[t.id]=t}function bg(i,t,e){const n=i.name,o=n.length;for(Na.lastIndex=0;;){const s=Na.exec(n),r=Na.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===o){lh(e,c===void 0?new yg(a,i,t):new wg(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Mg(a),lh(e,h)),e=h}}}class Rr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const s=t.getActiveUniform(e,o),r=t.getUniformLocation(e,s.name);bg(s,r,this)}}setValue(t,e,n,o){const s=this.map[e];s!==void 0&&s.setValue(t,n,o)}setOptional(t,e,n){const o=e[n];o!==void 0&&this.setValue(t,n,o)}static upload(t,e,n,o){for(let s=0,r=e.length;s!==r;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,o)}}static seqWithValue(t,e){const n=[];for(let o=0,s=t.length;o!==s;++o){const r=t[o];r.id in e&&n.push(r)}return n}}function ch(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Eg=37297;let Tg=0;function Cg(i,t){const e=i.split(`
`),n=[],o=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=o;r<s;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const hh=new ge;function Ag(i){Te._getMatrix(hh,Te.workingColorSpace,i);const t=`mat3( ${hh.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(i)){case Ir:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function dh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),o=i.getShaderInfoLog(t).trim();if(n&&o==="")return"";const s=/ERROR: 0:(\d+)/.exec(o);if(s){const r=parseInt(s[1]);return e.toUpperCase()+`

`+o+`

`+Cg(i.getShaderSource(t),r)}else return o}function Rg(i,t){const e=Ag(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Pg(i,t){let e;switch(t){case Hh:e="Linear";break;case Vh:e="Reinhard";break;case Xh:e="Cineon";break;case Gl:e="ACESFilmic";break;case Yh:e="AgX";break;case qh:e="Neutral";break;case su:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const yr=new L;function Dg(){Te.getLuminanceCoefficients(yr);const i=yr.x.toFixed(4),t=yr.y.toFixed(4),e=yr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ls).join(`
`)}function Ig(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ug(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let o=0;o<n;o++){const s=i.getActiveAttrib(t,o),r=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[r]={type:s.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function Ls(i){return i!==""}function uh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function fh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Fg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ol(i){return i.replace(Fg,Og)}const Ng=new Map;function Og(i,t){let e=ve[t];if(e===void 0){const n=Ng.get(t);if(n!==void 0)e=ve[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ol(e)}const Bg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ph(i){return i.replace(Bg,zg)}function zg(i,t,e,n){let o="";for(let s=parseInt(t);s<parseInt(e);s++)o+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return o}function mh(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function kg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===kh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Wh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bi&&(t="SHADOWMAP_TYPE_VSM"),t}function Wg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case es:case ns:t="ENVMAP_TYPE_CUBE";break;case Yr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Gg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ns:t="ENVMAP_MODE_REFRACTION";break}return t}function Hg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Gh:t="ENVMAP_BLENDING_MULTIPLY";break;case iu:t="ENVMAP_BLENDING_MIX";break;case ou:t="ENVMAP_BLENDING_ADD";break}return t}function Vg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Xg(i,t,e,n){const o=i.getContext(),s=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=kg(e),c=Wg(e),d=Gg(e),h=Hg(e),f=Vg(e),p=Lg(e),g=Ig(s),_=o.createProgram();let m,u,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ls).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ls).join(`
`),u.length>0&&(u+=`
`)):(m=[mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ls).join(`
`),u=[mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hi?"#define TONE_MAPPING":"",e.toneMapping!==Hi?ve.tonemapping_pars_fragment:"",e.toneMapping!==Hi?Pg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,Rg("linearToOutputTexel",e.outputColorSpace),Dg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ls).join(`
`)),r=Ol(r),r=uh(r,e),r=fh(r,e),a=Ol(a),a=uh(a,e),a=fh(a,e),r=ph(r),a=ph(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const v=S+m+r,y=S+u+a,E=ch(o,o.VERTEX_SHADER,v),b=ch(o,o.FRAGMENT_SHADER,y);o.attachShader(_,E),o.attachShader(_,b),e.index0AttributeName!==void 0?o.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&o.bindAttribLocation(_,0,"position"),o.linkProgram(_);function R(I){if(i.debug.checkShaderErrors){const B=o.getProgramInfoLog(_).trim(),O=o.getShaderInfoLog(E).trim(),U=o.getShaderInfoLog(b).trim();let j=!0,$=!0;if(o.getProgramParameter(_,o.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(o,_,E,b);else{const rt=dh(o,E,"vertex"),H=dh(o,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(_,o.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+B+`
`+rt+`
`+H)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(O===""||U==="")&&($=!1);$&&(I.diagnostics={runnable:j,programLog:B,vertexShader:{log:O,prefix:m},fragmentShader:{log:U,prefix:u}})}o.deleteShader(E),o.deleteShader(b),C=new Rr(o,_),M=Ug(o,_)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=o.getProgramParameter(_,Eg)),w},this.destroy=function(){n.releaseStatesOfProgram(this),o.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Tg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=b,this}let Yg=0;class qg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,o=this._getShaderStage(e),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(o)===!1&&(r.add(o),o.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Zg(t),e.set(t,n)),n}}class Zg{constructor(t){this.id=Yg++,this.code=t,this.usedTimes=0}}function jg(i,t,e,n,o,s,r){const a=new ld,l=new qg,c=new Set,d=[],h=o.logarithmicDepthBuffer,f=o.vertexTextures;let p=o.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,w,I,B,O){const U=B.fog,j=O.geometry,$=M.isMeshStandardMaterial?B.environment:null,rt=(M.isMeshStandardMaterial?e:t).get(M.envMap||$),H=rt&&rt.mapping===Yr?rt.image.height:null,_t=g[M.type];M.precision!==null&&(p=o.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));const Tt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,mt=Tt!==void 0?Tt.length:0;let Lt=0;j.morphAttributes.position!==void 0&&(Lt=1),j.morphAttributes.normal!==void 0&&(Lt=2),j.morphAttributes.color!==void 0&&(Lt=3);let qt,et,Q,bt;if(_t){const ye=ci[_t];qt=ye.vertexShader,et=ye.fragmentShader}else qt=M.vertexShader,et=M.fragmentShader,l.update(M),Q=l.getVertexShaderID(M),bt=l.getFragmentShaderID(M);const Ft=i.getRenderTarget(),z=i.state.buffers.depth.getReversed(),st=O.isInstancedMesh===!0,G=O.isBatchedMesh===!0,at=!!M.map,ht=!!M.matcap,ut=!!rt,D=!!M.aoMap,wt=!!M.lightMap,q=!!M.bumpMap,tt=!!M.normalMap,J=!!M.displacementMap,St=!!M.emissiveMap,W=!!M.metalnessMap,A=!!M.roughnessMap,x=M.anisotropy>0,N=M.clearcoat>0,V=M.dispersion>0,K=M.iridescence>0,Z=M.sheen>0,xt=M.transmission>0,yt=x&&!!M.anisotropyMap,Ct=N&&!!M.clearcoatMap,Kt=N&&!!M.clearcoatNormalMap,it=N&&!!M.clearcoatRoughnessMap,ct=K&&!!M.iridescenceMap,It=K&&!!M.iridescenceThicknessMap,Ut=Z&&!!M.sheenColorMap,Pt=Z&&!!M.sheenRoughnessMap,Zt=!!M.specularMap,se=!!M.specularColorMap,pe=!!M.specularIntensityMap,k=xt&&!!M.transmissionMap,Nt=xt&&!!M.thicknessMap,dt=!!M.gradientMap,vt=!!M.alphaMap,zt=M.alphaTest>0,Ot=!!M.alphaHash,re=!!M.extensions;let Me=Hi;M.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(Me=i.toneMapping);const Ge={shaderID:_t,shaderType:M.type,shaderName:M.name,vertexShader:qt,fragmentShader:et,defines:M.defines,customVertexShaderID:Q,customFragmentShaderID:bt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:G,batchingColor:G&&O._colorsTexture!==null,instancing:st,instancingColor:st&&O.instanceColor!==null,instancingMorph:st&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Ft===null?i.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:ss,alphaToCoverage:!!M.alphaToCoverage,map:at,matcap:ht,envMap:ut,envMapMode:ut&&rt.mapping,envMapCubeUVHeight:H,aoMap:D,lightMap:wt,bumpMap:q,normalMap:tt,displacementMap:f&&J,emissiveMap:St,normalMapObjectSpace:tt&&M.normalMapType===cu,normalMapTangentSpace:tt&&M.normalMapType===$l,metalnessMap:W,roughnessMap:A,anisotropy:x,anisotropyMap:yt,clearcoat:N,clearcoatMap:Ct,clearcoatNormalMap:Kt,clearcoatRoughnessMap:it,dispersion:V,iridescence:K,iridescenceMap:ct,iridescenceThicknessMap:It,sheen:Z,sheenColorMap:Ut,sheenRoughnessMap:Pt,specularMap:Zt,specularColorMap:se,specularIntensityMap:pe,transmission:xt,transmissionMap:k,thicknessMap:Nt,gradientMap:dt,opaque:M.transparent===!1&&M.blending===Zo&&M.alphaToCoverage===!1,alphaMap:vt,alphaTest:zt,alphaHash:Ot,combine:M.combine,mapUv:at&&_(M.map.channel),aoMapUv:D&&_(M.aoMap.channel),lightMapUv:wt&&_(M.lightMap.channel),bumpMapUv:q&&_(M.bumpMap.channel),normalMapUv:tt&&_(M.normalMap.channel),displacementMapUv:J&&_(M.displacementMap.channel),emissiveMapUv:St&&_(M.emissiveMap.channel),metalnessMapUv:W&&_(M.metalnessMap.channel),roughnessMapUv:A&&_(M.roughnessMap.channel),anisotropyMapUv:yt&&_(M.anisotropyMap.channel),clearcoatMapUv:Ct&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ct&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:It&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&_(M.sheenRoughnessMap.channel),specularMapUv:Zt&&_(M.specularMap.channel),specularColorMapUv:se&&_(M.specularColorMap.channel),specularIntensityMapUv:pe&&_(M.specularIntensityMap.channel),transmissionMapUv:k&&_(M.transmissionMap.channel),thicknessMapUv:Nt&&_(M.thicknessMap.channel),alphaMapUv:vt&&_(M.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(tt||x),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!j.attributes.uv&&(at||vt),fog:!!U,useFog:M.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:z,skinning:O.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:Lt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:at&&M.map.isVideoTexture===!0&&Te.getTransfer(M.map.colorSpace)===Ie,decodeVideoTextureEmissive:St&&M.emissiveMap.isVideoTexture===!0&&Te.getTransfer(M.emissiveMap.colorSpace)===Ie,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Re,flipSided:M.side===Mn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:re&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&M.extensions.multiDraw===!0||G)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ge.vertexUv1s=c.has(1),Ge.vertexUv2s=c.has(2),Ge.vertexUv3s=c.has(3),c.clear(),Ge}function u(M){const w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(const I in M.defines)w.push(I),w.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(S(w,M),v(w,M),w.push(i.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function S(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function v(M,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){const w=g[M.type];let I;if(w){const B=ci[w];I=as.clone(B.uniforms)}else I=M.uniforms;return I}function E(M,w){let I;for(let B=0,O=d.length;B<O;B++){const U=d[B];if(U.cacheKey===w){I=U,++I.usedTimes;break}}return I===void 0&&(I=new Xg(i,w,M,s),d.push(I)),I}function b(M){if(--M.usedTimes===0){const w=d.indexOf(M);d[w]=d[d.length-1],d.pop(),M.destroy()}}function R(M){l.remove(M)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:y,acquireProgram:E,releaseProgram:b,releaseShaderCache:R,programs:d,dispose:C}}function $g(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function o(r,a,l){i.get(r)[a]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:o,dispose:s}}function Kg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function gh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function _h(){const i=[];let t=0;const e=[],n=[],o=[];function s(){t=0,e.length=0,n.length=0,o.length=0}function r(h,f,p,g,_,m){let u=i[t];return u===void 0?(u={id:h.id,object:h,geometry:f,material:p,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},i[t]=u):(u.id=h.id,u.object=h,u.geometry=f,u.material=p,u.groupOrder=g,u.renderOrder=h.renderOrder,u.z=_,u.group=m),t++,u}function a(h,f,p,g,_,m){const u=r(h,f,p,g,_,m);p.transmission>0?n.push(u):p.transparent===!0?o.push(u):e.push(u)}function l(h,f,p,g,_,m){const u=r(h,f,p,g,_,m);p.transmission>0?n.unshift(u):p.transparent===!0?o.unshift(u):e.unshift(u)}function c(h,f){e.length>1&&e.sort(h||Kg),n.length>1&&n.sort(f||gh),o.length>1&&o.sort(f||gh)}function d(){for(let h=t,f=i.length;h<f;h++){const p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:o,init:s,push:a,unshift:l,finish:d,sort:c}}function Jg(){let i=new WeakMap;function t(n,o){const s=i.get(n);let r;return s===void 0?(r=new _h,i.set(n,[r])):o>=s.length?(r=new _h,s.push(r)):r=s[o],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Qg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new ee};break;case"SpotLight":e={position:new L,direction:new L,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function t_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let e_=0;function n_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function i_(i){const t=new Qg,e=t_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const o=new L,s=new Ce,r=new Ce;function a(c){let d=0,h=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,g=0,_=0,m=0,u=0,S=0,v=0,y=0,E=0,b=0,R=0;c.sort(n_);for(let M=0,w=c.length;M<w;M++){const I=c[M],B=I.color,O=I.intensity,U=I.distance,j=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)d+=B.r*O,h+=B.g*O,f+=B.b*O;else if(I.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(I.sh.coefficients[$],O);R++}else if(I.isDirectionalLight){const $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const rt=I.shadow,H=e.get(I);H.shadowIntensity=rt.intensity,H.shadowBias=rt.bias,H.shadowNormalBias=rt.normalBias,H.shadowRadius=rt.radius,H.shadowMapSize=rt.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=j,n.directionalShadowMatrix[p]=I.shadow.matrix,S++}n.directional[p]=$,p++}else if(I.isSpotLight){const $=t.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(B).multiplyScalar(O),$.distance=U,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,n.spot[_]=$;const rt=I.shadow;if(I.map&&(n.spotLightMap[E]=I.map,E++,rt.updateMatrices(I),I.castShadow&&b++),n.spotLightMatrix[_]=rt.matrix,I.castShadow){const H=e.get(I);H.shadowIntensity=rt.intensity,H.shadowBias=rt.bias,H.shadowNormalBias=rt.normalBias,H.shadowRadius=rt.radius,H.shadowMapSize=rt.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=j,y++}_++}else if(I.isRectAreaLight){const $=t.get(I);$.color.copy(B).multiplyScalar(O),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=$,m++}else if(I.isPointLight){const $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),$.distance=I.distance,$.decay=I.decay,I.castShadow){const rt=I.shadow,H=e.get(I);H.shadowIntensity=rt.intensity,H.shadowBias=rt.bias,H.shadowNormalBias=rt.normalBias,H.shadowRadius=rt.radius,H.shadowMapSize=rt.mapSize,H.shadowCameraNear=rt.camera.near,H.shadowCameraFar=rt.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=I.shadow.matrix,v++}n.point[g]=$,g++}else if(I.isHemisphereLight){const $=t.get(I);$.skyColor.copy(I.color).multiplyScalar(O),$.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[u]=$,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Gt.LTC_FLOAT_1,n.rectAreaLTC2=Gt.LTC_FLOAT_2):(n.rectAreaLTC1=Gt.LTC_HALF_1,n.rectAreaLTC2=Gt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==u||C.numDirectionalShadows!==S||C.numPointShadows!==v||C.numSpotShadows!==y||C.numSpotMaps!==E||C.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+E-b,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=R,C.directionalLength=p,C.pointLength=g,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=u,C.numDirectionalShadows=S,C.numPointShadows=v,C.numSpotShadows=y,C.numSpotMaps=E,C.numLightProbes=R,n.version=e_++)}function l(c,d){let h=0,f=0,p=0,g=0,_=0;const m=d.matrixWorldInverse;for(let u=0,S=c.length;u<S;u++){const v=c[u];if(v.isDirectionalLight){const y=n.directional[h];y.direction.setFromMatrixPosition(v.matrixWorld),o.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(o),y.direction.transformDirection(m),h++}else if(v.isSpotLight){const y=n.spot[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),o.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(o),y.direction.transformDirection(m),p++}else if(v.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),r.identity(),s.copy(v.matrixWorld),s.premultiply(m),r.extractRotation(s),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),g++}else if(v.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){const y=n.hemi[_];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function vh(i){const t=new i_(i),e=[],n=[];function o(d){c.camera=d,e.length=0,n.length=0}function s(d){e.push(d)}function r(d){n.push(d)}function a(){t.setup(e)}function l(d){t.setupView(e,d)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:r}}function o_(i){let t=new WeakMap;function e(o,s=0){const r=t.get(o);let a;return r===void 0?(a=new vh(i),t.set(o,[a])):s>=r.length?(a=new vh(i),r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const s_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r_=`uniform sampler2D shadow_pass;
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
}`;function a_(i,t,e){let n=new tc;const o=new pt,s=new pt,r=new Le,a=new Pf({depthPacking:lu}),l=new Df,c={},d=e.maxTextureSize,h={[Li]:Mn,[Mn]:Li,[Re]:Re},f=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:s_,fragmentShader:r_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new ze;g.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new T(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kh;let u=this.type;this.render=function(b,R,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const M=i.getRenderTarget(),w=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Ai),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const O=u!==bi&&this.type===bi,U=u===bi&&this.type!==bi;for(let j=0,$=b.length;j<$;j++){const rt=b[j],H=rt.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;o.copy(H.mapSize);const _t=H.getFrameExtents();if(o.multiply(_t),s.copy(H.mapSize),(o.x>d||o.y>d)&&(o.x>d&&(s.x=Math.floor(d/_t.x),o.x=s.x*_t.x,H.mapSize.x=s.x),o.y>d&&(s.y=Math.floor(d/_t.y),o.y=s.y*_t.y,H.mapSize.y=s.y)),H.map===null||O===!0||U===!0){const mt=this.type!==bi?{minFilter:Ln,magFilter:Ln}:{};H.map!==null&&H.map.dispose(),H.map=new ti(o.x,o.y,mt),H.map.texture.name=rt.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();const Tt=H.getViewportCount();for(let mt=0;mt<Tt;mt++){const Lt=H.getViewport(mt);r.set(s.x*Lt.x,s.y*Lt.y,s.x*Lt.z,s.y*Lt.w),B.viewport(r),H.updateMatrices(rt,mt),n=H.getFrustum(),y(R,C,H.camera,rt,this.type)}H.isPointLightShadow!==!0&&this.type===bi&&S(H,C),H.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(M,w,I)};function S(b,R){const C=t.update(_);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new ti(o.x,o.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(R,null,C,f,_,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(R,null,C,p,_,null)}function v(b,R,C,M){let w=null;const I=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)w=I;else if(w=C.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const B=w.uuid,O=R.uuid;let U=c[B];U===void 0&&(U={},c[B]=U);let j=U[O];j===void 0&&(j=w.clone(),U[O]=j,R.addEventListener("dispose",E)),w=j}if(w.visible=R.visible,w.wireframe=R.wireframe,M===bi?w.side=R.shadowSide!==null?R.shadowSide:R.side:w.side=R.shadowSide!==null?R.shadowSide:h[R.side],w.alphaMap=R.alphaMap,w.alphaTest=R.alphaTest,w.map=R.map,w.clipShadows=R.clipShadows,w.clippingPlanes=R.clippingPlanes,w.clipIntersection=R.clipIntersection,w.displacementMap=R.displacementMap,w.displacementScale=R.displacementScale,w.displacementBias=R.displacementBias,w.wireframeLinewidth=R.wireframeLinewidth,w.linewidth=R.linewidth,C.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const B=i.properties.get(w);B.light=C}return w}function y(b,R,C,M,w){if(b.visible===!1)return;if(b.layers.test(R.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&w===bi)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);const O=t.update(b),U=b.material;if(Array.isArray(U)){const j=O.groups;for(let $=0,rt=j.length;$<rt;$++){const H=j[$],_t=U[H.materialIndex];if(_t&&_t.visible){const Tt=v(b,_t,M,w);b.onBeforeShadow(i,b,R,C,O,Tt,H),i.renderBufferDirect(C,null,O,Tt,b,H),b.onAfterShadow(i,b,R,C,O,Tt,H)}}}else if(U.visible){const j=v(b,U,M,w);b.onBeforeShadow(i,b,R,C,O,j,null),i.renderBufferDirect(C,null,O,j,b,null),b.onAfterShadow(i,b,R,C,O,j,null)}}const B=b.children;for(let O=0,U=B.length;O<U;O++)y(B[O],R,C,M,w)}function E(b){b.target.removeEventListener("dispose",E);for(const C in c){const M=c[C],w=b.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}const l_={[Qa]:tl,[el]:ol,[nl]:sl,[ts]:il,[tl]:Qa,[ol]:el,[sl]:nl,[il]:ts};function c_(i,t){function e(){let k=!1;const Nt=new Le;let dt=null;const vt=new Le(0,0,0,0);return{setMask:function(zt){dt!==zt&&!k&&(i.colorMask(zt,zt,zt,zt),dt=zt)},setLocked:function(zt){k=zt},setClear:function(zt,Ot,re,Me,Ge){Ge===!0&&(zt*=Me,Ot*=Me,re*=Me),Nt.set(zt,Ot,re,Me),vt.equals(Nt)===!1&&(i.clearColor(zt,Ot,re,Me),vt.copy(Nt))},reset:function(){k=!1,dt=null,vt.set(-1,0,0,0)}}}function n(){let k=!1,Nt=!1,dt=null,vt=null,zt=null;return{setReversed:function(Ot){if(Nt!==Ot){const re=t.get("EXT_clip_control");Nt?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT);const Me=zt;zt=null,this.setClear(Me)}Nt=Ot},getReversed:function(){return Nt},setTest:function(Ot){Ot?Ft(i.DEPTH_TEST):z(i.DEPTH_TEST)},setMask:function(Ot){dt!==Ot&&!k&&(i.depthMask(Ot),dt=Ot)},setFunc:function(Ot){if(Nt&&(Ot=l_[Ot]),vt!==Ot){switch(Ot){case Qa:i.depthFunc(i.NEVER);break;case tl:i.depthFunc(i.ALWAYS);break;case el:i.depthFunc(i.LESS);break;case ts:i.depthFunc(i.LEQUAL);break;case nl:i.depthFunc(i.EQUAL);break;case il:i.depthFunc(i.GEQUAL);break;case ol:i.depthFunc(i.GREATER);break;case sl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=Ot}},setLocked:function(Ot){k=Ot},setClear:function(Ot){zt!==Ot&&(Nt&&(Ot=1-Ot),i.clearDepth(Ot),zt=Ot)},reset:function(){k=!1,dt=null,vt=null,zt=null,Nt=!1}}}function o(){let k=!1,Nt=null,dt=null,vt=null,zt=null,Ot=null,re=null,Me=null,Ge=null;return{setTest:function(ye){k||(ye?Ft(i.STENCIL_TEST):z(i.STENCIL_TEST))},setMask:function(ye){Nt!==ye&&!k&&(i.stencilMask(ye),Nt=ye)},setFunc:function(ye,xn,Sn){(dt!==ye||vt!==xn||zt!==Sn)&&(i.stencilFunc(ye,xn,Sn),dt=ye,vt=xn,zt=Sn)},setOp:function(ye,xn,Sn){(Ot!==ye||re!==xn||Me!==Sn)&&(i.stencilOp(ye,xn,Sn),Ot=ye,re=xn,Me=Sn)},setLocked:function(ye){k=ye},setClear:function(ye){Ge!==ye&&(i.clearStencil(ye),Ge=ye)},reset:function(){k=!1,Nt=null,dt=null,vt=null,zt=null,Ot=null,re=null,Me=null,Ge=null}}}const s=new e,r=new n,a=new o,l=new WeakMap,c=new WeakMap;let d={},h={},f=new WeakMap,p=[],g=null,_=!1,m=null,u=null,S=null,v=null,y=null,E=null,b=null,R=new ee(0,0,0),C=0,M=!1,w=null,I=null,B=null,O=null,U=null;const j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,rt=0;const H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(H)[1]),$=rt>=1):H.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),$=rt>=2);let _t=null,Tt={};const mt=i.getParameter(i.SCISSOR_BOX),Lt=i.getParameter(i.VIEWPORT),qt=new Le().fromArray(mt),et=new Le().fromArray(Lt);function Q(k,Nt,dt,vt){const zt=new Uint8Array(4),Ot=i.createTexture();i.bindTexture(k,Ot),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let re=0;re<dt;re++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(Nt,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,zt):i.texImage2D(Nt+re,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,zt);return Ot}const bt={};bt[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),bt[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),bt[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Ft(i.DEPTH_TEST),r.setFunc(ts),q(!1),tt(hc),Ft(i.CULL_FACE),D(Ai);function Ft(k){d[k]!==!0&&(i.enable(k),d[k]=!0)}function z(k){d[k]!==!1&&(i.disable(k),d[k]=!1)}function st(k,Nt){return h[k]!==Nt?(i.bindFramebuffer(k,Nt),h[k]=Nt,k===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Nt),k===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Nt),!0):!1}function G(k,Nt){let dt=p,vt=!1;if(k){dt=f.get(Nt),dt===void 0&&(dt=[],f.set(Nt,dt));const zt=k.textures;if(dt.length!==zt.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let Ot=0,re=zt.length;Ot<re;Ot++)dt[Ot]=i.COLOR_ATTACHMENT0+Ot;dt.length=zt.length,vt=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,vt=!0);vt&&i.drawBuffers(dt)}function at(k){return g!==k?(i.useProgram(k),g=k,!0):!1}const ht={[lo]:i.FUNC_ADD,[kd]:i.FUNC_SUBTRACT,[Wd]:i.FUNC_REVERSE_SUBTRACT};ht[Gd]=i.MIN,ht[Hd]=i.MAX;const ut={[Vd]:i.ZERO,[Xd]:i.ONE,[Yd]:i.SRC_COLOR,[Ka]:i.SRC_ALPHA,[Jd]:i.SRC_ALPHA_SATURATE,[$d]:i.DST_COLOR,[Zd]:i.DST_ALPHA,[qd]:i.ONE_MINUS_SRC_COLOR,[Ja]:i.ONE_MINUS_SRC_ALPHA,[Kd]:i.ONE_MINUS_DST_COLOR,[jd]:i.ONE_MINUS_DST_ALPHA,[Qd]:i.CONSTANT_COLOR,[tu]:i.ONE_MINUS_CONSTANT_COLOR,[eu]:i.CONSTANT_ALPHA,[nu]:i.ONE_MINUS_CONSTANT_ALPHA};function D(k,Nt,dt,vt,zt,Ot,re,Me,Ge,ye){if(k===Ai){_===!0&&(z(i.BLEND),_=!1);return}if(_===!1&&(Ft(i.BLEND),_=!0),k!==zd){if(k!==m||ye!==M){if((u!==lo||y!==lo)&&(i.blendEquation(i.FUNC_ADD),u=lo,y=lo),ye)switch(k){case Zo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vi:i.blendFunc(i.ONE,i.ONE);break;case dc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Zo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case dc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}S=null,v=null,E=null,b=null,R.set(0,0,0),C=0,m=k,M=ye}return}zt=zt||Nt,Ot=Ot||dt,re=re||vt,(Nt!==u||zt!==y)&&(i.blendEquationSeparate(ht[Nt],ht[zt]),u=Nt,y=zt),(dt!==S||vt!==v||Ot!==E||re!==b)&&(i.blendFuncSeparate(ut[dt],ut[vt],ut[Ot],ut[re]),S=dt,v=vt,E=Ot,b=re),(Me.equals(R)===!1||Ge!==C)&&(i.blendColor(Me.r,Me.g,Me.b,Ge),R.copy(Me),C=Ge),m=k,M=!1}function wt(k,Nt){k.side===Re?z(i.CULL_FACE):Ft(i.CULL_FACE);let dt=k.side===Mn;Nt&&(dt=!dt),q(dt),k.blending===Zo&&k.transparent===!1?D(Ai):D(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),r.setFunc(k.depthFunc),r.setTest(k.depthTest),r.setMask(k.depthWrite),s.setMask(k.colorWrite);const vt=k.stencilWrite;a.setTest(vt),vt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),St(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Ft(i.SAMPLE_ALPHA_TO_COVERAGE):z(i.SAMPLE_ALPHA_TO_COVERAGE)}function q(k){w!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),w=k)}function tt(k){k!==Od?(Ft(i.CULL_FACE),k!==I&&(k===hc?i.cullFace(i.BACK):k===Bd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):z(i.CULL_FACE),I=k}function J(k){k!==B&&($&&i.lineWidth(k),B=k)}function St(k,Nt,dt){k?(Ft(i.POLYGON_OFFSET_FILL),(O!==Nt||U!==dt)&&(i.polygonOffset(Nt,dt),O=Nt,U=dt)):z(i.POLYGON_OFFSET_FILL)}function W(k){k?Ft(i.SCISSOR_TEST):z(i.SCISSOR_TEST)}function A(k){k===void 0&&(k=i.TEXTURE0+j-1),_t!==k&&(i.activeTexture(k),_t=k)}function x(k,Nt,dt){dt===void 0&&(_t===null?dt=i.TEXTURE0+j-1:dt=_t);let vt=Tt[dt];vt===void 0&&(vt={type:void 0,texture:void 0},Tt[dt]=vt),(vt.type!==k||vt.texture!==Nt)&&(_t!==dt&&(i.activeTexture(dt),_t=dt),i.bindTexture(k,Nt||bt[k]),vt.type=k,vt.texture=Nt)}function N(){const k=Tt[_t];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function V(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function K(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xt(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function yt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ct(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Kt(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function it(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ct(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function It(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ut(k){qt.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),qt.copy(k))}function Pt(k){et.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),et.copy(k))}function Zt(k,Nt){let dt=c.get(Nt);dt===void 0&&(dt=new WeakMap,c.set(Nt,dt));let vt=dt.get(k);vt===void 0&&(vt=i.getUniformBlockIndex(Nt,k.name),dt.set(k,vt))}function se(k,Nt){const vt=c.get(Nt).get(k);l.get(Nt)!==vt&&(i.uniformBlockBinding(Nt,vt,k.__bindingPointIndex),l.set(Nt,vt))}function pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},_t=null,Tt={},h={},f=new WeakMap,p=[],g=null,_=!1,m=null,u=null,S=null,v=null,y=null,E=null,b=null,R=new ee(0,0,0),C=0,M=!1,w=null,I=null,B=null,O=null,U=null,qt.set(0,0,i.canvas.width,i.canvas.height),et.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:Ft,disable:z,bindFramebuffer:st,drawBuffers:G,useProgram:at,setBlending:D,setMaterial:wt,setFlipSided:q,setCullFace:tt,setLineWidth:J,setPolygonOffset:St,setScissorTest:W,activeTexture:A,bindTexture:x,unbindTexture:N,compressedTexImage2D:V,compressedTexImage3D:K,texImage2D:ct,texImage3D:It,updateUBOMapping:Zt,uniformBlockBinding:se,texStorage2D:Kt,texStorage3D:it,texSubImage2D:Z,texSubImage3D:xt,compressedTexSubImage2D:yt,compressedTexSubImage3D:Ct,scissor:Ut,viewport:Pt,reset:pe}}function h_(i,t,e,n,o,s,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,d=new WeakMap;let h;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,x){return p?new OffscreenCanvas(A,x):Fr("canvas")}function _(A,x,N){let V=1;const K=W(A);if((K.width>N||K.height>N)&&(V=N/Math.max(K.width,K.height)),V<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const Z=Math.floor(V*K.width),xt=Math.floor(V*K.height);h===void 0&&(h=g(Z,xt));const yt=x?g(Z,xt):h;return yt.width=Z,yt.height=xt,yt.getContext("2d").drawImage(A,0,0,Z,xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+Z+"x"+xt+")."),yt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),A;return A}function m(A){return A.generateMipmaps}function u(A){i.generateMipmap(A)}function S(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(A,x,N,V,K=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Z=x;if(x===i.RED&&(N===i.FLOAT&&(Z=i.R32F),N===i.HALF_FLOAT&&(Z=i.R16F),N===i.UNSIGNED_BYTE&&(Z=i.R8)),x===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(Z=i.R8UI),N===i.UNSIGNED_SHORT&&(Z=i.R16UI),N===i.UNSIGNED_INT&&(Z=i.R32UI),N===i.BYTE&&(Z=i.R8I),N===i.SHORT&&(Z=i.R16I),N===i.INT&&(Z=i.R32I)),x===i.RG&&(N===i.FLOAT&&(Z=i.RG32F),N===i.HALF_FLOAT&&(Z=i.RG16F),N===i.UNSIGNED_BYTE&&(Z=i.RG8)),x===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(Z=i.RG8UI),N===i.UNSIGNED_SHORT&&(Z=i.RG16UI),N===i.UNSIGNED_INT&&(Z=i.RG32UI),N===i.BYTE&&(Z=i.RG8I),N===i.SHORT&&(Z=i.RG16I),N===i.INT&&(Z=i.RG32I)),x===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),N===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),N===i.UNSIGNED_INT&&(Z=i.RGB32UI),N===i.BYTE&&(Z=i.RGB8I),N===i.SHORT&&(Z=i.RGB16I),N===i.INT&&(Z=i.RGB32I)),x===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),N===i.UNSIGNED_INT&&(Z=i.RGBA32UI),N===i.BYTE&&(Z=i.RGBA8I),N===i.SHORT&&(Z=i.RGBA16I),N===i.INT&&(Z=i.RGBA32I)),x===i.RGB&&N===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),x===i.RGBA){const xt=K?Ir:Te.getTransfer(V);N===i.FLOAT&&(Z=i.RGBA32F),N===i.HALF_FLOAT&&(Z=i.RGBA16F),N===i.UNSIGNED_BYTE&&(Z=xt===Ie?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function y(A,x){let N;return A?x===null||x===uo||x===is?N=i.DEPTH24_STENCIL8:x===di?N=i.DEPTH32F_STENCIL8:x===Bs&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===uo||x===is?N=i.DEPTH_COMPONENT24:x===di?N=i.DEPTH_COMPONENT32F:x===Bs&&(N=i.DEPTH_COMPONENT16),N}function E(A,x){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ln&&A.minFilter!==hi?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function b(A){const x=A.target;x.removeEventListener("dispose",b),C(x),x.isVideoTexture&&d.delete(x)}function R(A){const x=A.target;x.removeEventListener("dispose",R),w(x)}function C(A){const x=n.get(A);if(x.__webglInit===void 0)return;const N=A.source,V=f.get(N);if(V){const K=V[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&M(A),Object.keys(V).length===0&&f.delete(N)}n.remove(A)}function M(A){const x=n.get(A);i.deleteTexture(x.__webglTexture);const N=A.source,V=f.get(N);delete V[x.__cacheKey],r.memory.textures--}function w(A){const x=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(x.__webglFramebuffer[V]))for(let K=0;K<x.__webglFramebuffer[V].length;K++)i.deleteFramebuffer(x.__webglFramebuffer[V][K]);else i.deleteFramebuffer(x.__webglFramebuffer[V]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[V])}else{if(Array.isArray(x.__webglFramebuffer))for(let V=0;V<x.__webglFramebuffer.length;V++)i.deleteFramebuffer(x.__webglFramebuffer[V]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let V=0;V<x.__webglColorRenderbuffer.length;V++)x.__webglColorRenderbuffer[V]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[V]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const N=A.textures;for(let V=0,K=N.length;V<K;V++){const Z=n.get(N[V]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),r.memory.textures--),n.remove(N[V])}n.remove(A)}let I=0;function B(){I=0}function O(){const A=I;return A>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+o.maxTextures),I+=1,A}function U(A){const x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function j(A,x){const N=n.get(A);if(A.isVideoTexture&&J(A),A.isRenderTargetTexture===!1&&A.version>0&&N.__version!==A.version){const V=A.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(N,A,x);return}}e.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+x)}function $(A,x){const N=n.get(A);if(A.version>0&&N.__version!==A.version){et(N,A,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+x)}function rt(A,x){const N=n.get(A);if(A.version>0&&N.__version!==A.version){et(N,A,x);return}e.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+x)}function H(A,x){const N=n.get(A);if(A.version>0&&N.__version!==A.version){Q(N,A,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+x)}const _t={[Ii]:i.REPEAT,[rn]:i.CLAMP_TO_EDGE,[ll]:i.MIRRORED_REPEAT},Tt={[Ln]:i.NEAREST,[ru]:i.NEAREST_MIPMAP_NEAREST,[Xs]:i.NEAREST_MIPMAP_LINEAR,[hi]:i.LINEAR,[ea]:i.LINEAR_MIPMAP_NEAREST,[ho]:i.LINEAR_MIPMAP_LINEAR},mt={[hu]:i.NEVER,[gu]:i.ALWAYS,[du]:i.LESS,[od]:i.LEQUAL,[uu]:i.EQUAL,[mu]:i.GEQUAL,[fu]:i.GREATER,[pu]:i.NOTEQUAL};function Lt(A,x){if(x.type===di&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===hi||x.magFilter===ea||x.magFilter===Xs||x.magFilter===ho||x.minFilter===hi||x.minFilter===ea||x.minFilter===Xs||x.minFilter===ho)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,_t[x.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,_t[x.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,_t[x.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Tt[x.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Tt[x.minFilter]),x.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,mt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ln||x.minFilter!==Xs&&x.minFilter!==ho||x.type===di&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const N=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,o.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function qt(A,x){let N=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",b));const V=x.source;let K=f.get(V);K===void 0&&(K={},f.set(V,K));const Z=U(x);if(Z!==A.__cacheKey){K[Z]===void 0&&(K[Z]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,N=!0),K[Z].usedTimes++;const xt=K[A.__cacheKey];xt!==void 0&&(K[A.__cacheKey].usedTimes--,xt.usedTimes===0&&M(x)),A.__cacheKey=Z,A.__webglTexture=K[Z].texture}return N}function et(A,x,N){let V=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(V=i.TEXTURE_3D);const K=qt(A,x),Z=x.source;e.bindTexture(V,A.__webglTexture,i.TEXTURE0+N);const xt=n.get(Z);if(Z.version!==xt.__version||K===!0){e.activeTexture(i.TEXTURE0+N);const yt=Te.getPrimaries(Te.workingColorSpace),Ct=x.colorSpace===Jn?null:Te.getPrimaries(x.colorSpace),Kt=x.colorSpace===Jn||yt===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let it=_(x.image,!1,o.maxTextureSize);it=St(x,it);const ct=s.convert(x.format,x.colorSpace),It=s.convert(x.type);let Ut=v(x.internalFormat,ct,It,x.colorSpace,x.isVideoTexture);Lt(V,x);let Pt;const Zt=x.mipmaps,se=x.isVideoTexture!==!0,pe=xt.__version===void 0||K===!0,k=Z.dataReady,Nt=E(x,it);if(x.isDepthTexture)Ut=y(x.format===os,x.type),pe&&(se?e.texStorage2D(i.TEXTURE_2D,1,Ut,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,Ut,it.width,it.height,0,ct,It,null));else if(x.isDataTexture)if(Zt.length>0){se&&pe&&e.texStorage2D(i.TEXTURE_2D,Nt,Ut,Zt[0].width,Zt[0].height);for(let dt=0,vt=Zt.length;dt<vt;dt++)Pt=Zt[dt],se?k&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Pt.width,Pt.height,ct,It,Pt.data):e.texImage2D(i.TEXTURE_2D,dt,Ut,Pt.width,Pt.height,0,ct,It,Pt.data);x.generateMipmaps=!1}else se?(pe&&e.texStorage2D(i.TEXTURE_2D,Nt,Ut,it.width,it.height),k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,it.width,it.height,ct,It,it.data)):e.texImage2D(i.TEXTURE_2D,0,Ut,it.width,it.height,0,ct,It,it.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){se&&pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,Ut,Zt[0].width,Zt[0].height,it.depth);for(let dt=0,vt=Zt.length;dt<vt;dt++)if(Pt=Zt[dt],x.format!==Qn)if(ct!==null)if(se){if(k)if(x.layerUpdates.size>0){const zt=Zc(Pt.width,Pt.height,x.format,x.type);for(const Ot of x.layerUpdates){const re=Pt.data.subarray(Ot*zt/Pt.data.BYTES_PER_ELEMENT,(Ot+1)*zt/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,Ot,Pt.width,Pt.height,1,ct,re)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,Pt.width,Pt.height,it.depth,ct,Pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,Ut,Pt.width,Pt.height,it.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?k&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,Pt.width,Pt.height,it.depth,ct,It,Pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,Ut,Pt.width,Pt.height,it.depth,0,ct,It,Pt.data)}else{se&&pe&&e.texStorage2D(i.TEXTURE_2D,Nt,Ut,Zt[0].width,Zt[0].height);for(let dt=0,vt=Zt.length;dt<vt;dt++)Pt=Zt[dt],x.format!==Qn?ct!==null?se?k&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,Pt.width,Pt.height,ct,Pt.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,Ut,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?k&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Pt.width,Pt.height,ct,It,Pt.data):e.texImage2D(i.TEXTURE_2D,dt,Ut,Pt.width,Pt.height,0,ct,It,Pt.data)}else if(x.isDataArrayTexture)if(se){if(pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,Ut,it.width,it.height,it.depth),k)if(x.layerUpdates.size>0){const dt=Zc(it.width,it.height,x.format,x.type);for(const vt of x.layerUpdates){const zt=it.data.subarray(vt*dt/it.data.BYTES_PER_ELEMENT,(vt+1)*dt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,vt,it.width,it.height,1,ct,It,zt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ct,It,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ut,it.width,it.height,it.depth,0,ct,It,it.data);else if(x.isData3DTexture)se?(pe&&e.texStorage3D(i.TEXTURE_3D,Nt,Ut,it.width,it.height,it.depth),k&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ct,It,it.data)):e.texImage3D(i.TEXTURE_3D,0,Ut,it.width,it.height,it.depth,0,ct,It,it.data);else if(x.isFramebufferTexture){if(pe)if(se)e.texStorage2D(i.TEXTURE_2D,Nt,Ut,it.width,it.height);else{let dt=it.width,vt=it.height;for(let zt=0;zt<Nt;zt++)e.texImage2D(i.TEXTURE_2D,zt,Ut,dt,vt,0,ct,It,null),dt>>=1,vt>>=1}}else if(Zt.length>0){if(se&&pe){const dt=W(Zt[0]);e.texStorage2D(i.TEXTURE_2D,Nt,Ut,dt.width,dt.height)}for(let dt=0,vt=Zt.length;dt<vt;dt++)Pt=Zt[dt],se?k&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,ct,It,Pt):e.texImage2D(i.TEXTURE_2D,dt,Ut,ct,It,Pt);x.generateMipmaps=!1}else if(se){if(pe){const dt=W(it);e.texStorage2D(i.TEXTURE_2D,Nt,Ut,dt.width,dt.height)}k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,It,it)}else e.texImage2D(i.TEXTURE_2D,0,Ut,ct,It,it);m(x)&&u(V),xt.__version=Z.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function Q(A,x,N){if(x.image.length!==6)return;const V=qt(A,x),K=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+N);const Z=n.get(K);if(K.version!==Z.__version||V===!0){e.activeTexture(i.TEXTURE0+N);const xt=Te.getPrimaries(Te.workingColorSpace),yt=x.colorSpace===Jn?null:Te.getPrimaries(x.colorSpace),Ct=x.colorSpace===Jn||xt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);const Kt=x.isCompressedTexture||x.image[0].isCompressedTexture,it=x.image[0]&&x.image[0].isDataTexture,ct=[];for(let vt=0;vt<6;vt++)!Kt&&!it?ct[vt]=_(x.image[vt],!0,o.maxCubemapSize):ct[vt]=it?x.image[vt].image:x.image[vt],ct[vt]=St(x,ct[vt]);const It=ct[0],Ut=s.convert(x.format,x.colorSpace),Pt=s.convert(x.type),Zt=v(x.internalFormat,Ut,Pt,x.colorSpace),se=x.isVideoTexture!==!0,pe=Z.__version===void 0||V===!0,k=K.dataReady;let Nt=E(x,It);Lt(i.TEXTURE_CUBE_MAP,x);let dt;if(Kt){se&&pe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Nt,Zt,It.width,It.height);for(let vt=0;vt<6;vt++){dt=ct[vt].mipmaps;for(let zt=0;zt<dt.length;zt++){const Ot=dt[zt];x.format!==Qn?Ut!==null?se?k&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,zt,0,0,Ot.width,Ot.height,Ut,Ot.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,zt,Zt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):se?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,zt,0,0,Ot.width,Ot.height,Ut,Pt,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,zt,Zt,Ot.width,Ot.height,0,Ut,Pt,Ot.data)}}}else{if(dt=x.mipmaps,se&&pe){dt.length>0&&Nt++;const vt=W(ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Nt,Zt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(it){se?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,ct[vt].width,ct[vt].height,Ut,Pt,ct[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Zt,ct[vt].width,ct[vt].height,0,Ut,Pt,ct[vt].data);for(let zt=0;zt<dt.length;zt++){const re=dt[zt].image[vt].image;se?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,zt+1,0,0,re.width,re.height,Ut,Pt,re.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,zt+1,Zt,re.width,re.height,0,Ut,Pt,re.data)}}else{se?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Ut,Pt,ct[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,Zt,Ut,Pt,ct[vt]);for(let zt=0;zt<dt.length;zt++){const Ot=dt[zt];se?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,zt+1,0,0,Ut,Pt,Ot.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,zt+1,Zt,Ut,Pt,Ot.image[vt])}}}m(x)&&u(i.TEXTURE_CUBE_MAP),Z.__version=K.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function bt(A,x,N,V,K,Z){const xt=s.convert(N.format,N.colorSpace),yt=s.convert(N.type),Ct=v(N.internalFormat,xt,yt,N.colorSpace),Kt=n.get(x),it=n.get(N);if(it.__renderTarget=x,!Kt.__hasExternalTextures){const ct=Math.max(1,x.width>>Z),It=Math.max(1,x.height>>Z);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,Z,Ct,ct,It,x.depth,0,xt,yt,null):e.texImage2D(K,Z,Ct,ct,It,0,xt,yt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),tt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,K,it.__webglTexture,0,q(x)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,K,it.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(A,x,N){if(i.bindRenderbuffer(i.RENDERBUFFER,A),x.depthBuffer){const V=x.depthTexture,K=V&&V.isDepthTexture?V.type:null,Z=y(x.stencilBuffer,K),xt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=q(x);tt(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,Z,x.width,x.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,Z,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Z,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,A)}else{const V=x.textures;for(let K=0;K<V.length;K++){const Z=V[K],xt=s.convert(Z.format,Z.colorSpace),yt=s.convert(Z.type),Ct=v(Z.internalFormat,xt,yt,Z.colorSpace),Kt=q(x);N&&tt(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,Ct,x.width,x.height):tt(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt,Ct,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function z(A,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const V=n.get(x.depthTexture);V.__renderTarget=x,(!V.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),j(x.depthTexture,0);const K=V.__webglTexture,Z=q(x);if(x.depthTexture.format===jo)tt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(x.depthTexture.format===os)tt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function st(A){const x=n.get(A),N=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){const V=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),V){const K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,V.removeEventListener("dispose",K)};V.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=V}if(A.depthTexture&&!x.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");z(x.__webglFramebuffer,A)}else if(N){x.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[V]),x.__webglDepthbuffer[V]===void 0)x.__webglDepthbuffer[V]=i.createRenderbuffer(),Ft(x.__webglDepthbuffer[V],A,!1);else{const K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=x.__webglDepthbuffer[V];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Ft(x.__webglDepthbuffer,A,!1);else{const V=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,K)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function G(A,x,N){const V=n.get(A);x!==void 0&&bt(V.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&st(A)}function at(A){const x=A.texture,N=n.get(A),V=n.get(x);A.addEventListener("dispose",R);const K=A.textures,Z=A.isWebGLCubeRenderTarget===!0,xt=K.length>1;if(xt||(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=x.version,r.memory.textures++),Z){N.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer[yt]=[];for(let Ct=0;Ct<x.mipmaps.length;Ct++)N.__webglFramebuffer[yt][Ct]=i.createFramebuffer()}else N.__webglFramebuffer[yt]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer=[];for(let yt=0;yt<x.mipmaps.length;yt++)N.__webglFramebuffer[yt]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(xt)for(let yt=0,Ct=K.length;yt<Ct;yt++){const Kt=n.get(K[yt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),r.memory.textures++)}if(A.samples>0&&tt(A)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let yt=0;yt<K.length;yt++){const Ct=K[yt];N.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[yt]);const Kt=s.convert(Ct.format,Ct.colorSpace),it=s.convert(Ct.type),ct=v(Ct.internalFormat,Kt,it,Ct.colorSpace,A.isXRRenderTarget===!0),It=q(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,It,ct,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,N.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),Ft(N.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),Lt(i.TEXTURE_CUBE_MAP,x);for(let yt=0;yt<6;yt++)if(x.mipmaps&&x.mipmaps.length>0)for(let Ct=0;Ct<x.mipmaps.length;Ct++)bt(N.__webglFramebuffer[yt][Ct],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ct);else bt(N.__webglFramebuffer[yt],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);m(x)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(xt){for(let yt=0,Ct=K.length;yt<Ct;yt++){const Kt=K[yt],it=n.get(Kt);e.bindTexture(i.TEXTURE_2D,it.__webglTexture),Lt(i.TEXTURE_2D,Kt),bt(N.__webglFramebuffer,A,Kt,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,0),m(Kt)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let yt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(yt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,V.__webglTexture),Lt(yt,x),x.mipmaps&&x.mipmaps.length>0)for(let Ct=0;Ct<x.mipmaps.length;Ct++)bt(N.__webglFramebuffer[Ct],A,x,i.COLOR_ATTACHMENT0,yt,Ct);else bt(N.__webglFramebuffer,A,x,i.COLOR_ATTACHMENT0,yt,0);m(x)&&u(yt),e.unbindTexture()}A.depthBuffer&&st(A)}function ht(A){const x=A.textures;for(let N=0,V=x.length;N<V;N++){const K=x[N];if(m(K)){const Z=S(A),xt=n.get(K).__webglTexture;e.bindTexture(Z,xt),u(Z),e.unbindTexture()}}}const ut=[],D=[];function wt(A){if(A.samples>0){if(tt(A)===!1){const x=A.textures,N=A.width,V=A.height;let K=i.COLOR_BUFFER_BIT;const Z=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=n.get(A),yt=x.length>1;if(yt)for(let Ct=0;Ct<x.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let Ct=0;Ct<x.length;Ct++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),yt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xt.__webglColorRenderbuffer[Ct]);const Kt=n.get(x[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Kt,0)}i.blitFramebuffer(0,0,N,V,0,0,N,V,K,i.NEAREST),l===!0&&(ut.length=0,D.length=0,ut.push(i.COLOR_ATTACHMENT0+Ct),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ut.push(Z),D.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ut))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let Ct=0;Ct<x.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,xt.__webglColorRenderbuffer[Ct]);const Kt=n.get(x[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,Kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const x=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function q(A){return Math.min(o.maxSamples,A.samples)}function tt(A){const x=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function J(A){const x=r.render.frame;d.get(A)!==x&&(d.set(A,x),A.update())}function St(A,x){const N=A.colorSpace,V=A.format,K=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||N!==ss&&N!==Jn&&(Te.getTransfer(N)===Ie?(V!==Qn||K!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),x}function W(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=B,this.setTexture2D=j,this.setTexture2DArray=$,this.setTexture3D=rt,this.setTextureCube=H,this.rebindTextures=G,this.setupRenderTarget=at,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=tt}function d_(i,t){function e(n,o=Jn){let s;const r=Te.getTransfer(o);if(n===fi)return i.UNSIGNED_BYTE;if(n===Vl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jh)return i.BYTE;if(n===$h)return i.SHORT;if(n===Bs)return i.UNSIGNED_SHORT;if(n===Hl)return i.INT;if(n===uo)return i.UNSIGNED_INT;if(n===di)return i.FLOAT;if(n===ui)return i.HALF_FLOAT;if(n===Jh)return i.ALPHA;if(n===Qh)return i.RGB;if(n===Qn)return i.RGBA;if(n===td)return i.LUMINANCE;if(n===ed)return i.LUMINANCE_ALPHA;if(n===jo)return i.DEPTH_COMPONENT;if(n===os)return i.DEPTH_STENCIL;if(n===Yl)return i.RED;if(n===ql)return i.RED_INTEGER;if(n===nd)return i.RG;if(n===Zl)return i.RG_INTEGER;if(n===jl)return i.RGBA_INTEGER;if(n===br||n===Er||n===Tr||n===Cr)if(r===Ie)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===br)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Er)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Tr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Cr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===br)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Er)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Tr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Cr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cl||n===hl||n===dl||n===ul)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===cl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ul)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fl||n===pl||n===ml)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===fl||n===pl)return r===Ie?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ml)return r===Ie?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===gl||n===_l||n===vl||n===xl||n===Sl||n===yl||n===wl||n===Ml||n===bl||n===El||n===Tl||n===Cl||n===Al||n===Rl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===gl)return r===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_l)return r===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vl)return r===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xl)return r===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sl)return r===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yl)return r===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wl)return r===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ml)return r===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bl)return r===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===El)return r===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tl)return r===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cl)return r===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Al)return r===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rl)return r===Ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ar||n===Pl||n===Dl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Ar)return r===Ie?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===id||n===Ll||n===Il||n===Ul)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ar)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ll)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Il)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ul)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const u_={type:"move"};class Oa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let o=null,s=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),u=this._getHandJoint(c,_);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=d.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(o=e.getPose(t.targetRaySpace,n),o===null&&s!==null&&(o=s),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(u_)))}return a!==null&&(a.visible=o!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new lt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const f_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p_=`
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

}`;class m_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const o=new bn,s=t.properties.get(o);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=o}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new $e({vertexShader:f_,fragmentShader:p_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new T(new fe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class g_ extends po{constructor(t,e){super();const n=this;let o=null,s=1,r=null,a="local-floor",l=1,c=null,d=null,h=null,f=null,p=null,g=null;const _=new m_,m=e.getContextAttributes();let u=null,S=null;const v=[],y=[],E=new pt;let b=null;const R=new On;R.viewport=new Le;const C=new On;C.viewport=new Le;const M=[R,C],w=new Ff;let I=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let Q=v[et];return Q===void 0&&(Q=new Oa,v[et]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(et){let Q=v[et];return Q===void 0&&(Q=new Oa,v[et]=Q),Q.getGripSpace()},this.getHand=function(et){let Q=v[et];return Q===void 0&&(Q=new Oa,v[et]=Q),Q.getHandSpace()};function O(et){const Q=y.indexOf(et.inputSource);if(Q===-1)return;const bt=v[Q];bt!==void 0&&(bt.update(et.inputSource,et.frame,c||r),bt.dispatchEvent({type:et.type,data:et.inputSource}))}function U(){o.removeEventListener("select",O),o.removeEventListener("selectstart",O),o.removeEventListener("selectend",O),o.removeEventListener("squeeze",O),o.removeEventListener("squeezestart",O),o.removeEventListener("squeezeend",O),o.removeEventListener("end",U),o.removeEventListener("inputsourceschange",j);for(let et=0;et<v.length;et++){const Q=y[et];Q!==null&&(y[et]=null,v[et].disconnect(Q))}I=null,B=null,_.reset(),t.setRenderTarget(u),p=null,f=null,h=null,o=null,S=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){s=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return o},this.setSession=async function(et){if(o=et,o!==null){if(u=t.getRenderTarget(),o.addEventListener("select",O),o.addEventListener("selectstart",O),o.addEventListener("selectend",O),o.addEventListener("squeeze",O),o.addEventListener("squeezestart",O),o.addEventListener("squeezeend",O),o.addEventListener("end",U),o.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(E),o.enabledFeatures!==void 0&&o.enabledFeatures.includes("layers")){let bt=null,Ft=null,z=null;m.depth&&(z=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=m.stencil?os:jo,Ft=m.stencil?is:uo);const st={colorFormat:e.RGBA8,depthFormat:z,scaleFactor:s};h=new XRWebGLBinding(o,e),f=h.createProjectionLayer(st),o.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new ti(f.textureWidth,f.textureHeight,{format:Qn,type:fi,depthTexture:new xd(f.textureWidth,f.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}else{const bt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(o,e,bt),o.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new ti(p.framebufferWidth,p.framebufferHeight,{format:Qn,type:fi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await o.requestReferenceSpace(a),qt.setContext(o),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function j(et){for(let Q=0;Q<et.removed.length;Q++){const bt=et.removed[Q],Ft=y.indexOf(bt);Ft>=0&&(y[Ft]=null,v[Ft].disconnect(bt))}for(let Q=0;Q<et.added.length;Q++){const bt=et.added[Q];let Ft=y.indexOf(bt);if(Ft===-1){for(let st=0;st<v.length;st++)if(st>=y.length){y.push(bt),Ft=st;break}else if(y[st]===null){y[st]=bt,Ft=st;break}if(Ft===-1)break}const z=v[Ft];z&&z.connect(bt)}}const $=new L,rt=new L;function H(et,Q,bt){$.setFromMatrixPosition(Q.matrixWorld),rt.setFromMatrixPosition(bt.matrixWorld);const Ft=$.distanceTo(rt),z=Q.projectionMatrix.elements,st=bt.projectionMatrix.elements,G=z[14]/(z[10]-1),at=z[14]/(z[10]+1),ht=(z[9]+1)/z[5],ut=(z[9]-1)/z[5],D=(z[8]-1)/z[0],wt=(st[8]+1)/st[0],q=G*D,tt=G*wt,J=Ft/(-D+wt),St=J*-D;if(Q.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(St),et.translateZ(J),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),z[10]===-1)et.projectionMatrix.copy(Q.projectionMatrix),et.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const W=G+J,A=at+J,x=q-St,N=tt+(Ft-St),V=ht*at/A*W,K=ut*at/A*W;et.projectionMatrix.makePerspective(x,N,V,K,W,A),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function _t(et,Q){Q===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(Q.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(o===null)return;let Q=et.near,bt=et.far;_.texture!==null&&(_.depthNear>0&&(Q=_.depthNear),_.depthFar>0&&(bt=_.depthFar)),w.near=C.near=R.near=Q,w.far=C.far=R.far=bt,(I!==w.near||B!==w.far)&&(o.updateRenderState({depthNear:w.near,depthFar:w.far}),I=w.near,B=w.far),R.layers.mask=et.layers.mask|2,C.layers.mask=et.layers.mask|4,w.layers.mask=R.layers.mask|C.layers.mask;const Ft=et.parent,z=w.cameras;_t(w,Ft);for(let st=0;st<z.length;st++)_t(z[st],Ft);z.length===2?H(w,R,C):w.projectionMatrix.copy(R.projectionMatrix),Tt(et,w,Ft)};function Tt(et,Q,bt){bt===null?et.matrix.copy(Q.matrixWorld):(et.matrix.copy(bt.matrixWorld),et.matrix.invert(),et.matrix.multiply(Q.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(Q.projectionMatrix),et.projectionMatrixInverse.copy(Q.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=zs*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(et){l=et,f!==null&&(f.fixedFoveation=et),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=et)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(w)};let mt=null;function Lt(et,Q){if(d=Q.getViewerPose(c||r),g=Q,d!==null){const bt=d.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let Ft=!1;bt.length!==w.cameras.length&&(w.cameras.length=0,Ft=!0);for(let st=0;st<bt.length;st++){const G=bt[st];let at=null;if(p!==null)at=p.getViewport(G);else{const ut=h.getViewSubImage(f,G);at=ut.viewport,st===0&&(t.setRenderTargetTextures(S,ut.colorTexture,f.ignoreDepthValues?void 0:ut.depthStencilTexture),t.setRenderTarget(S))}let ht=M[st];ht===void 0&&(ht=new On,ht.layers.enable(st),ht.viewport=new Le,M[st]=ht),ht.matrix.fromArray(G.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(G.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(at.x,at.y,at.width,at.height),st===0&&(w.matrix.copy(ht.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Ft===!0&&w.cameras.push(ht)}const z=o.enabledFeatures;if(z&&z.includes("depth-sensing")){const st=h.getDepthInformation(bt[0]);st&&st.isValid&&st.texture&&_.init(t,st,o.renderState)}}for(let bt=0;bt<v.length;bt++){const Ft=y[bt],z=v[bt];Ft!==null&&z!==void 0&&z.update(Ft,Q,c||r)}mt&&mt(et,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}const qt=new Md;qt.setAnimationLoop(Lt),this.setAnimationLoop=function(et){mt=et},this.dispose=function(){}}}const so=new mi,__=new Ce;function v_(i,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,ud(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function o(m,u,S,v,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(m,u):u.isMeshToonMaterial?(s(m,u),h(m,u)):u.isMeshPhongMaterial?(s(m,u),d(m,u)):u.isMeshStandardMaterial?(s(m,u),f(m,u),u.isMeshPhysicalMaterial&&p(m,u,y)):u.isMeshMatcapMaterial?(s(m,u),g(m,u)):u.isMeshDepthMaterial?s(m,u):u.isMeshDistanceMaterial?(s(m,u),_(m,u)):u.isMeshNormalMaterial?s(m,u):u.isLineBasicMaterial?(r(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?l(m,u,S,v):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Mn&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Mn&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);const S=t.get(u),v=S.envMap,y=S.envMapRotation;v&&(m.envMap.value=v,so.copy(y),so.x*=-1,so.y*=-1,so.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(so.y*=-1,so.z*=-1),m.envMapRotation.value.setFromMatrix4(__.makeRotationFromEuler(so)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function r(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,S,v){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*S,m.scale.value=v*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function d(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function h(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,S){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Mn&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function _(m,u){const S=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:o}}function x_(i,t,e,n){let o={},s={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,v){const y=v.program;n.uniformBlockBinding(S,y)}function c(S,v){let y=o[S.id];y===void 0&&(g(S),y=d(S),o[S.id]=y,S.addEventListener("dispose",m));const E=v.program;n.updateUBOMapping(S,E);const b=t.render.frame;s[S.id]!==b&&(f(S),s[S.id]=b)}function d(S){const v=h();S.__bindingPointIndex=v;const y=i.createBuffer(),E=S.__size,b=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,E,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function h(){for(let S=0;S<a;S++)if(r.indexOf(S)===-1)return r.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const v=o[S.id],y=S.uniforms,E=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let b=0,R=y.length;b<R;b++){const C=Array.isArray(y[b])?y[b]:[y[b]];for(let M=0,w=C.length;M<w;M++){const I=C[M];if(p(I,b,M,E)===!0){const B=I.__offset,O=Array.isArray(I.value)?I.value:[I.value];let U=0;for(let j=0;j<O.length;j++){const $=O[j],rt=_($);typeof $=="number"||typeof $=="boolean"?(I.__data[0]=$,i.bufferSubData(i.UNIFORM_BUFFER,B+U,I.__data)):$.isMatrix3?(I.__data[0]=$.elements[0],I.__data[1]=$.elements[1],I.__data[2]=$.elements[2],I.__data[3]=0,I.__data[4]=$.elements[3],I.__data[5]=$.elements[4],I.__data[6]=$.elements[5],I.__data[7]=0,I.__data[8]=$.elements[6],I.__data[9]=$.elements[7],I.__data[10]=$.elements[8],I.__data[11]=0):($.toArray(I.__data,U),U+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(S,v,y,E){const b=S.value,R=v+"_"+y;if(E[R]===void 0)return typeof b=="number"||typeof b=="boolean"?E[R]=b:E[R]=b.clone(),!0;{const C=E[R];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return E[R]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function g(S){const v=S.uniforms;let y=0;const E=16;for(let R=0,C=v.length;R<C;R++){const M=Array.isArray(v[R])?v[R]:[v[R]];for(let w=0,I=M.length;w<I;w++){const B=M[w],O=Array.isArray(B.value)?B.value:[B.value];for(let U=0,j=O.length;U<j;U++){const $=O[U],rt=_($),H=y%E,_t=H%rt.boundary,Tt=H+_t;y+=_t,Tt!==0&&E-Tt<rt.storage&&(y+=E-Tt),B.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=y,y+=rt.storage}}}const b=y%E;return b>0&&(y+=E-b),S.__size=y,S.__cache={},this}function _(S){const v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=48,v.storage=48):S.isMatrix4?(v.boundary=64,v.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),v}function m(S){const v=S.target;v.removeEventListener("dispose",m);const y=r.indexOf(v.__bindingPointIndex);r.splice(y,1),i.deleteBuffer(o[v.id]),delete o[v.id],delete s[v.id]}function u(){for(const S in o)i.deleteBuffer(o[S]);r=[],o={},s={}}return{bind:l,update:c,dispose:u}}class S_{constructor(t={}){const{canvas:e=Iu(),context:n=null,depth:o=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,u=null;const S=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=sn,this.toneMapping=Hi,this.toneMappingExposure=1;const y=this;let E=!1,b=0,R=0,C=null,M=-1,w=null;const I=new Le,B=new Le;let O=null;const U=new ee(0);let j=0,$=e.width,rt=e.height,H=1,_t=null,Tt=null;const mt=new Le(0,0,$,rt),Lt=new Le(0,0,$,rt);let qt=!1;const et=new tc;let Q=!1,bt=!1;this.transmissionResolutionScale=1;const Ft=new Ce,z=new Ce,st=new L,G=new Le,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ht=!1;function ut(){return C===null?H:1}let D=n;function wt(P,X){return e.getContext(P,X)}try{const P={alpha:!0,depth:o,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Wl}`),e.addEventListener("webglcontextlost",vt,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",Ot,!1),D===null){const X="webgl2";if(D=wt(X,P),D===null)throw wt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let q,tt,J,St,W,A,x,N,V,K,Z,xt,yt,Ct,Kt,it,ct,It,Ut,Pt,Zt,se,pe,k;function Nt(){q=new Rm(D),q.init(),se=new d_(D,q),tt=new Mm(D,q,t,se),J=new c_(D,q),tt.reverseDepthBuffer&&f&&J.buffers.depth.setReversed(!0),St=new Lm(D),W=new $g,A=new h_(D,q,J,W,tt,se,St),x=new Em(y),N=new Am(y),V=new zf(D),pe=new ym(D,V),K=new Pm(D,V,St,pe),Z=new Um(D,K,V,St),Ut=new Im(D,tt,A),it=new bm(W),xt=new jg(y,x,N,q,tt,pe,it),yt=new v_(y,W),Ct=new Jg,Kt=new o_(q),It=new Sm(y,x,N,J,Z,p,l),ct=new a_(y,Z,tt),k=new x_(D,St,tt,J),Pt=new wm(D,q,St),Zt=new Dm(D,q,St),St.programs=xt.programs,y.capabilities=tt,y.extensions=q,y.properties=W,y.renderLists=Ct,y.shadowMap=ct,y.state=J,y.info=St}Nt();const dt=new g_(y,D);this.xr=dt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const P=q.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=q.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(P){P!==void 0&&(H=P,this.setSize($,rt,!1))},this.getSize=function(P){return P.set($,rt)},this.setSize=function(P,X,nt=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=P,rt=X,e.width=Math.floor(P*H),e.height=Math.floor(X*H),nt===!0&&(e.style.width=P+"px",e.style.height=X+"px"),this.setViewport(0,0,P,X)},this.getDrawingBufferSize=function(P){return P.set($*H,rt*H).floor()},this.setDrawingBufferSize=function(P,X,nt){$=P,rt=X,H=nt,e.width=Math.floor(P*nt),e.height=Math.floor(X*nt),this.setViewport(0,0,P,X)},this.getCurrentViewport=function(P){return P.copy(I)},this.getViewport=function(P){return P.copy(mt)},this.setViewport=function(P,X,nt,ot){P.isVector4?mt.set(P.x,P.y,P.z,P.w):mt.set(P,X,nt,ot),J.viewport(I.copy(mt).multiplyScalar(H).round())},this.getScissor=function(P){return P.copy(Lt)},this.setScissor=function(P,X,nt,ot){P.isVector4?Lt.set(P.x,P.y,P.z,P.w):Lt.set(P,X,nt,ot),J.scissor(B.copy(Lt).multiplyScalar(H).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(P){J.setScissorTest(qt=P)},this.setOpaqueSort=function(P){_t=P},this.setTransparentSort=function(P){Tt=P},this.getClearColor=function(P){return P.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor.apply(It,arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha.apply(It,arguments)},this.clear=function(P=!0,X=!0,nt=!0){let ot=0;if(P){let Y=!1;if(C!==null){const At=C.texture.format;Y=At===jl||At===Zl||At===ql}if(Y){const At=C.texture.type,kt=At===fi||At===uo||At===Bs||At===is||At===Vl||At===Xl,Vt=It.getClearColor(),Xt=It.getClearAlpha(),Qt=Vt.r,ne=Vt.g,jt=Vt.b;kt?(g[0]=Qt,g[1]=ne,g[2]=jt,g[3]=Xt,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=Qt,_[1]=ne,_[2]=jt,_[3]=Xt,D.clearBufferiv(D.COLOR,0,_))}else ot|=D.COLOR_BUFFER_BIT}X&&(ot|=D.DEPTH_BUFFER_BIT),nt&&(ot|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",vt,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),It.dispose(),Ct.dispose(),Kt.dispose(),W.dispose(),x.dispose(),N.dispose(),Z.dispose(),pe.dispose(),k.dispose(),xt.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Je),dt.removeEventListener("sessionend",an),Cn.stop()};function vt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function zt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const P=St.autoReset,X=ct.enabled,nt=ct.autoUpdate,ot=ct.needsUpdate,Y=ct.type;Nt(),St.autoReset=P,ct.enabled=X,ct.autoUpdate=nt,ct.needsUpdate=ot,ct.type=Y}function Ot(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function re(P){const X=P.target;X.removeEventListener("dispose",re),Me(X)}function Me(P){Ge(P),W.remove(P)}function Ge(P){const X=W.get(P).programs;X!==void 0&&(X.forEach(function(nt){xt.releaseProgram(nt)}),P.isShaderMaterial&&xt.releaseShaderCache(P))}this.renderBufferDirect=function(P,X,nt,ot,Y,At){X===null&&(X=at);const kt=Y.isMesh&&Y.matrixWorld.determinant()<0,Vt=Wn(P,X,nt,ot,Y);J.setMaterial(ot,kt);let Xt=nt.index,Qt=1;if(ot.wireframe===!0){if(Xt=K.getWireframeAttribute(nt),Xt===void 0)return;Qt=2}const ne=nt.drawRange,jt=nt.attributes.position;let le=ne.start*Qt,xe=(ne.start+ne.count)*Qt;At!==null&&(le=Math.max(le,At.start*Qt),xe=Math.min(xe,(At.start+At.count)*Qt)),Xt!==null?(le=Math.max(le,0),xe=Math.min(xe,Xt.count)):jt!=null&&(le=Math.max(le,0),xe=Math.min(xe,jt.count));const Ae=xe-le;if(Ae<0||Ae===1/0)return;pe.setup(Y,ot,Vt,nt,Xt);let be,ce=Pt;if(Xt!==null&&(be=V.get(Xt),ce=Zt,ce.setIndex(be)),Y.isMesh)ot.wireframe===!0?(J.setLineWidth(ot.wireframeLinewidth*ut()),ce.setMode(D.LINES)):ce.setMode(D.TRIANGLES);else if(Y.isLine){let ie=ot.linewidth;ie===void 0&&(ie=1),J.setLineWidth(ie*ut()),Y.isLineSegments?ce.setMode(D.LINES):Y.isLineLoop?ce.setMode(D.LINE_LOOP):ce.setMode(D.LINE_STRIP)}else Y.isPoints?ce.setMode(D.POINTS):Y.isSprite&&ce.setMode(D.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)ce.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(q.get("WEBGL_multi_draw"))ce.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const ie=Y._multiDrawStarts,qe=Y._multiDrawCounts,Se=Y._multiDrawCount,mn=Xt?V.get(Xt).bytesPerElement:1,Gn=W.get(ot).currentProgram.getUniforms();for(let tn=0;tn<Se;tn++)Gn.setValue(D,"_gl_DrawID",tn),ce.render(ie[tn]/mn,qe[tn])}else if(Y.isInstancedMesh)ce.renderInstances(le,Ae,Y.count);else if(nt.isInstancedBufferGeometry){const ie=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,qe=Math.min(nt.instanceCount,ie);ce.renderInstances(le,Ae,qe)}else ce.render(le,Ae)};function ye(P,X,nt){P.transparent===!0&&P.side===Re&&P.forceSinglePass===!1?(P.side=Mn,P.needsUpdate=!0,Ve(P,X,nt),P.side=Li,P.needsUpdate=!0,Ve(P,X,nt),P.side=Re):Ve(P,X,nt)}this.compile=function(P,X,nt=null){nt===null&&(nt=P),u=Kt.get(nt),u.init(X),v.push(u),nt.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(u.pushLight(Y),Y.castShadow&&u.pushShadow(Y))}),P!==nt&&P.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(u.pushLight(Y),Y.castShadow&&u.pushShadow(Y))}),u.setupLights();const ot=new Set;return P.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const At=Y.material;if(At)if(Array.isArray(At))for(let kt=0;kt<At.length;kt++){const Vt=At[kt];ye(Vt,nt,Y),ot.add(Vt)}else ye(At,nt,Y),ot.add(At)}),v.pop(),u=null,ot},this.compileAsync=function(P,X,nt=null){const ot=this.compile(P,X,nt);return new Promise(Y=>{function At(){if(ot.forEach(function(kt){W.get(kt).currentProgram.isReady()&&ot.delete(kt)}),ot.size===0){Y(P);return}setTimeout(At,10)}q.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let xn=null;function Sn(P){xn&&xn(P)}function Je(){Cn.stop()}function an(){Cn.start()}const Cn=new Md;Cn.setAnimationLoop(Sn),typeof self<"u"&&Cn.setContext(self),this.setAnimationLoop=function(P){xn=P,dt.setAnimationLoop(P),P===null?Cn.stop():Cn.start()},dt.addEventListener("sessionstart",Je),dt.addEventListener("sessionend",an),this.render=function(P,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(X),X=dt.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,X,C),u=Kt.get(P,v.length),u.init(X),v.push(u),z.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),et.setFromProjectionMatrix(z),bt=this.localClippingEnabled,Q=it.init(this.clippingPlanes,bt),m=Ct.get(P,S.length),m.init(),S.push(m),dt.enabled===!0&&dt.isPresenting===!0){const At=y.xr.getDepthSensingMesh();At!==null&&Bn(At,X,-1/0,y.sortObjects)}Bn(P,X,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(_t,Tt),ht=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,ht&&It.addToRenderList(m,P),this.info.render.frame++,Q===!0&&it.beginShadows();const nt=u.state.shadowsArray;ct.render(nt,P,X),Q===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();const ot=m.opaque,Y=m.transmissive;if(u.setupLights(),X.isArrayCamera){const At=X.cameras;if(Y.length>0)for(let kt=0,Vt=At.length;kt<Vt;kt++){const Xt=At[kt];qn(ot,Y,P,Xt)}ht&&It.render(P);for(let kt=0,Vt=At.length;kt<Vt;kt++){const Xt=At[kt];ke(m,P,Xt,Xt.viewport)}}else Y.length>0&&qn(ot,Y,P,X),ht&&It.render(P),ke(m,P,X);C!==null&&R===0&&(A.updateMultisampleRenderTarget(C),A.updateRenderTargetMipmap(C)),P.isScene===!0&&P.onAfterRender(y,P,X),pe.resetDefaultState(),M=-1,w=null,v.pop(),v.length>0?(u=v[v.length-1],Q===!0&&it.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Bn(P,X,nt,ot){if(P.visible===!1)return;if(P.layers.test(X.layers)){if(P.isGroup)nt=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(X);else if(P.isLight)u.pushLight(P),P.castShadow&&u.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||et.intersectsSprite(P)){ot&&G.setFromMatrixPosition(P.matrixWorld).applyMatrix4(z);const kt=Z.update(P),Vt=P.material;Vt.visible&&m.push(P,kt,Vt,nt,G.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||et.intersectsObject(P))){const kt=Z.update(P),Vt=P.material;if(ot&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),G.copy(P.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),G.copy(kt.boundingSphere.center)),G.applyMatrix4(P.matrixWorld).applyMatrix4(z)),Array.isArray(Vt)){const Xt=kt.groups;for(let Qt=0,ne=Xt.length;Qt<ne;Qt++){const jt=Xt[Qt],le=Vt[jt.materialIndex];le&&le.visible&&m.push(P,kt,le,nt,G.z,jt)}}else Vt.visible&&m.push(P,kt,Vt,nt,G.z,null)}}const At=P.children;for(let kt=0,Vt=At.length;kt<Vt;kt++)Bn(At[kt],X,nt,ot)}function ke(P,X,nt,ot){const Y=P.opaque,At=P.transmissive,kt=P.transparent;u.setupLightsView(nt),Q===!0&&it.setGlobalState(y.clippingPlanes,nt),ot&&J.viewport(I.copy(ot)),Y.length>0&&zn(Y,X,nt),At.length>0&&zn(At,X,nt),kt.length>0&&zn(kt,X,nt),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function qn(P,X,nt,ot){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[ot.id]===void 0&&(u.state.transmissionRenderTarget[ot.id]=new ti(1,1,{generateMipmaps:!0,type:q.has("EXT_color_buffer_half_float")||q.has("EXT_color_buffer_float")?ui:fi,minFilter:ho,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Te.workingColorSpace}));const At=u.state.transmissionRenderTarget[ot.id],kt=ot.viewport||I;At.setSize(kt.z*y.transmissionResolutionScale,kt.w*y.transmissionResolutionScale);const Vt=y.getRenderTarget();y.setRenderTarget(At),y.getClearColor(U),j=y.getClearAlpha(),j<1&&y.setClearColor(16777215,.5),y.clear(),ht&&It.render(nt);const Xt=y.toneMapping;y.toneMapping=Hi;const Qt=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),u.setupLightsView(ot),Q===!0&&it.setGlobalState(y.clippingPlanes,ot),zn(P,nt,ot),A.updateMultisampleRenderTarget(At),A.updateRenderTargetMipmap(At),q.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let jt=0,le=X.length;jt<le;jt++){const xe=X[jt],Ae=xe.object,be=xe.geometry,ce=xe.material,ie=xe.group;if(ce.side===Re&&Ae.layers.test(ot.layers)){const qe=ce.side;ce.side=Mn,ce.needsUpdate=!0,kn(Ae,nt,ot,be,ce,ie),ce.side=qe,ce.needsUpdate=!0,ne=!0}}ne===!0&&(A.updateMultisampleRenderTarget(At),A.updateRenderTargetMipmap(At))}y.setRenderTarget(Vt),y.setClearColor(U,j),Qt!==void 0&&(ot.viewport=Qt),y.toneMapping=Xt}function zn(P,X,nt){const ot=X.isScene===!0?X.overrideMaterial:null;for(let Y=0,At=P.length;Y<At;Y++){const kt=P[Y],Vt=kt.object,Xt=kt.geometry,Qt=ot===null?kt.material:ot,ne=kt.group;Vt.layers.test(nt.layers)&&kn(Vt,X,nt,Xt,Qt,ne)}}function kn(P,X,nt,ot,Y,At){P.onBeforeRender(y,X,nt,ot,Y,At),P.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Y.onBeforeRender(y,X,nt,ot,P,At),Y.transparent===!0&&Y.side===Re&&Y.forceSinglePass===!1?(Y.side=Mn,Y.needsUpdate=!0,y.renderBufferDirect(nt,X,ot,Y,P,At),Y.side=Li,Y.needsUpdate=!0,y.renderBufferDirect(nt,X,ot,Y,P,At),Y.side=Re):y.renderBufferDirect(nt,X,ot,Y,P,At),P.onAfterRender(y,X,nt,ot,Y,At)}function Ve(P,X,nt){X.isScene!==!0&&(X=at);const ot=W.get(P),Y=u.state.lights,At=u.state.shadowsArray,kt=Y.state.version,Vt=xt.getParameters(P,Y.state,At,X,nt),Xt=xt.getProgramCacheKey(Vt);let Qt=ot.programs;ot.environment=P.isMeshStandardMaterial?X.environment:null,ot.fog=X.fog,ot.envMap=(P.isMeshStandardMaterial?N:x).get(P.envMap||ot.environment),ot.envMapRotation=ot.environment!==null&&P.envMap===null?X.environmentRotation:P.envMapRotation,Qt===void 0&&(P.addEventListener("dispose",re),Qt=new Map,ot.programs=Qt);let ne=Qt.get(Xt);if(ne!==void 0){if(ot.currentProgram===ne&&ot.lightsStateVersion===kt)return me(P,Vt),ne}else Vt.uniforms=xt.getUniforms(P),P.onBeforeCompile(Vt,y),ne=xt.acquireProgram(Vt,Xt),Qt.set(Xt,ne),ot.uniforms=Vt.uniforms;const jt=ot.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(jt.clippingPlanes=it.uniform),me(P,Vt),ot.needsLights=pn(P),ot.lightsStateVersion=kt,ot.needsLights&&(jt.ambientLightColor.value=Y.state.ambient,jt.lightProbe.value=Y.state.probe,jt.directionalLights.value=Y.state.directional,jt.directionalLightShadows.value=Y.state.directionalShadow,jt.spotLights.value=Y.state.spot,jt.spotLightShadows.value=Y.state.spotShadow,jt.rectAreaLights.value=Y.state.rectArea,jt.ltc_1.value=Y.state.rectAreaLTC1,jt.ltc_2.value=Y.state.rectAreaLTC2,jt.pointLights.value=Y.state.point,jt.pointLightShadows.value=Y.state.pointShadow,jt.hemisphereLights.value=Y.state.hemi,jt.directionalShadowMap.value=Y.state.directionalShadowMap,jt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,jt.spotShadowMap.value=Y.state.spotShadowMap,jt.spotLightMatrix.value=Y.state.spotLightMatrix,jt.spotLightMap.value=Y.state.spotLightMap,jt.pointShadowMap.value=Y.state.pointShadowMap,jt.pointShadowMatrix.value=Y.state.pointShadowMatrix),ot.currentProgram=ne,ot.uniformsList=null,ne}function Qe(P){if(P.uniformsList===null){const X=P.currentProgram.getUniforms();P.uniformsList=Rr.seqWithValue(X.seq,P.uniforms)}return P.uniformsList}function me(P,X){const nt=W.get(P);nt.outputColorSpace=X.outputColorSpace,nt.batching=X.batching,nt.batchingColor=X.batchingColor,nt.instancing=X.instancing,nt.instancingColor=X.instancingColor,nt.instancingMorph=X.instancingMorph,nt.skinning=X.skinning,nt.morphTargets=X.morphTargets,nt.morphNormals=X.morphNormals,nt.morphColors=X.morphColors,nt.morphTargetsCount=X.morphTargetsCount,nt.numClippingPlanes=X.numClippingPlanes,nt.numIntersection=X.numClipIntersection,nt.vertexAlphas=X.vertexAlphas,nt.vertexTangents=X.vertexTangents,nt.toneMapping=X.toneMapping}function Wn(P,X,nt,ot,Y){X.isScene!==!0&&(X=at),A.resetTextureUnits();const At=X.fog,kt=ot.isMeshStandardMaterial?X.environment:null,Vt=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ss,Xt=(ot.isMeshStandardMaterial?N:x).get(ot.envMap||kt),Qt=ot.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,ne=!!nt.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),jt=!!nt.morphAttributes.position,le=!!nt.morphAttributes.normal,xe=!!nt.morphAttributes.color;let Ae=Hi;ot.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ae=y.toneMapping);const be=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,ce=be!==void 0?be.length:0,ie=W.get(ot),qe=u.state.lights;if(Q===!0&&(bt===!0||P!==w)){const je=P===w&&ot.id===M;it.setState(ot,P,je)}let Se=!1;ot.version===ie.__version?(ie.needsLights&&ie.lightsStateVersion!==qe.state.version||ie.outputColorSpace!==Vt||Y.isBatchedMesh&&ie.batching===!1||!Y.isBatchedMesh&&ie.batching===!0||Y.isBatchedMesh&&ie.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&ie.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&ie.instancing===!1||!Y.isInstancedMesh&&ie.instancing===!0||Y.isSkinnedMesh&&ie.skinning===!1||!Y.isSkinnedMesh&&ie.skinning===!0||Y.isInstancedMesh&&ie.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&ie.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&ie.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&ie.instancingMorph===!1&&Y.morphTexture!==null||ie.envMap!==Xt||ot.fog===!0&&ie.fog!==At||ie.numClippingPlanes!==void 0&&(ie.numClippingPlanes!==it.numPlanes||ie.numIntersection!==it.numIntersection)||ie.vertexAlphas!==Qt||ie.vertexTangents!==ne||ie.morphTargets!==jt||ie.morphNormals!==le||ie.morphColors!==xe||ie.toneMapping!==Ae||ie.morphTargetsCount!==ce)&&(Se=!0):(Se=!0,ie.__version=ot.version);let mn=ie.currentProgram;Se===!0&&(mn=Ve(ot,X,Y));let Gn=!1,tn=!1,Xe=!1;const De=mn.getUniforms(),Ze=ie.uniforms;if(J.useProgram(mn.program)&&(Gn=!0,tn=!0,Xe=!0),ot.id!==M&&(M=ot.id,tn=!0),Gn||w!==P){J.buffers.depth.getReversed()?(Ft.copy(P.projectionMatrix),Fu(Ft),Nu(Ft),De.setValue(D,"projectionMatrix",Ft)):De.setValue(D,"projectionMatrix",P.projectionMatrix),De.setValue(D,"viewMatrix",P.matrixWorldInverse);const en=De.map.cameraPosition;en!==void 0&&en.setValue(D,st.setFromMatrixPosition(P.matrixWorld)),tt.logarithmicDepthBuffer&&De.setValue(D,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&De.setValue(D,"isOrthographic",P.isOrthographicCamera===!0),w!==P&&(w=P,tn=!0,Xe=!0)}if(Y.isSkinnedMesh){De.setOptional(D,Y,"bindMatrix"),De.setOptional(D,Y,"bindMatrixInverse");const je=Y.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),De.setValue(D,"boneTexture",je.boneTexture,A))}Y.isBatchedMesh&&(De.setOptional(D,Y,"batchingTexture"),De.setValue(D,"batchingTexture",Y._matricesTexture,A),De.setOptional(D,Y,"batchingIdTexture"),De.setValue(D,"batchingIdTexture",Y._indirectTexture,A),De.setOptional(D,Y,"batchingColorTexture"),Y._colorsTexture!==null&&De.setValue(D,"batchingColorTexture",Y._colorsTexture,A));const gn=nt.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&Ut.update(Y,nt,mn),(tn||ie.receiveShadow!==Y.receiveShadow)&&(ie.receiveShadow=Y.receiveShadow,De.setValue(D,"receiveShadow",Y.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(Ze.envMap.value=Xt,Ze.flipEnvMap.value=Xt.isCubeTexture&&Xt.isRenderTargetTexture===!1?-1:1),ot.isMeshStandardMaterial&&ot.envMap===null&&X.environment!==null&&(Ze.envMapIntensity.value=X.environmentIntensity),tn&&(De.setValue(D,"toneMappingExposure",y.toneMappingExposure),ie.needsLights&&Ye(Ze,Xe),At&&ot.fog===!0&&yt.refreshFogUniforms(Ze,At),yt.refreshMaterialUniforms(Ze,ot,H,rt,u.state.transmissionRenderTarget[P.id]),Rr.upload(D,Qe(ie),Ze,A)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(Rr.upload(D,Qe(ie),Ze,A),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&De.setValue(D,"center",Y.center),De.setValue(D,"modelViewMatrix",Y.modelViewMatrix),De.setValue(D,"normalMatrix",Y.normalMatrix),De.setValue(D,"modelMatrix",Y.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){const je=ot.uniformsGroups;for(let en=0,ei=je.length;en<ei;en++){const In=je[en];k.update(In,mn),k.bind(In,mn)}}return mn}function Ye(P,X){P.ambientLightColor.needsUpdate=X,P.lightProbe.needsUpdate=X,P.directionalLights.needsUpdate=X,P.directionalLightShadows.needsUpdate=X,P.pointLights.needsUpdate=X,P.pointLightShadows.needsUpdate=X,P.spotLights.needsUpdate=X,P.spotLightShadows.needsUpdate=X,P.rectAreaLights.needsUpdate=X,P.hemisphereLights.needsUpdate=X}function pn(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(P,X,nt){W.get(P.texture).__webglTexture=X,W.get(P.depthTexture).__webglTexture=nt;const ot=W.get(P);ot.__hasExternalTextures=!0,ot.__autoAllocateDepthBuffer=nt===void 0,ot.__autoAllocateDepthBuffer||q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ot.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,X){const nt=W.get(P);nt.__webglFramebuffer=X,nt.__useDefaultFramebuffer=X===void 0};const Zn=D.createFramebuffer();this.setRenderTarget=function(P,X=0,nt=0){C=P,b=X,R=nt;let ot=!0,Y=null,At=!1,kt=!1;if(P){const Xt=W.get(P);if(Xt.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(D.FRAMEBUFFER,null),ot=!1;else if(Xt.__webglFramebuffer===void 0)A.setupRenderTarget(P);else if(Xt.__hasExternalTextures)A.rebindTextures(P,W.get(P.texture).__webglTexture,W.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const jt=P.depthTexture;if(Xt.__boundDepthTexture!==jt){if(jt!==null&&W.has(jt)&&(P.width!==jt.image.width||P.height!==jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(P)}}const Qt=P.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(kt=!0);const ne=W.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ne[X])?Y=ne[X][nt]:Y=ne[X],At=!0):P.samples>0&&A.useMultisampledRTT(P)===!1?Y=W.get(P).__webglMultisampledFramebuffer:Array.isArray(ne)?Y=ne[nt]:Y=ne,I.copy(P.viewport),B.copy(P.scissor),O=P.scissorTest}else I.copy(mt).multiplyScalar(H).floor(),B.copy(Lt).multiplyScalar(H).floor(),O=qt;if(nt!==0&&(Y=Zn),J.bindFramebuffer(D.FRAMEBUFFER,Y)&&ot&&J.drawBuffers(P,Y),J.viewport(I),J.scissor(B),J.setScissorTest(O),At){const Xt=W.get(P.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+X,Xt.__webglTexture,nt)}else if(kt){const Xt=W.get(P.texture),Qt=X;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Xt.__webglTexture,nt,Qt)}else if(P!==null&&nt!==0){const Xt=W.get(P.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Xt.__webglTexture,nt)}M=-1},this.readRenderTargetPixels=function(P,X,nt,ot,Y,At,kt){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=W.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&kt!==void 0&&(Vt=Vt[kt]),Vt){J.bindFramebuffer(D.FRAMEBUFFER,Vt);try{const Xt=P.texture,Qt=Xt.format,ne=Xt.type;if(!tt.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=P.width-ot&&nt>=0&&nt<=P.height-Y&&D.readPixels(X,nt,ot,Y,se.convert(Qt),se.convert(ne),At)}finally{const Xt=C!==null?W.get(C).__webglFramebuffer:null;J.bindFramebuffer(D.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(P,X,nt,ot,Y,At,kt){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=W.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&kt!==void 0&&(Vt=Vt[kt]),Vt){const Xt=P.texture,Qt=Xt.format,ne=Xt.type;if(!tt.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=P.width-ot&&nt>=0&&nt<=P.height-Y){J.bindFramebuffer(D.FRAMEBUFFER,Vt);const jt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,jt),D.bufferData(D.PIXEL_PACK_BUFFER,At.byteLength,D.STREAM_READ),D.readPixels(X,nt,ot,Y,se.convert(Qt),se.convert(ne),0);const le=C!==null?W.get(C).__webglFramebuffer:null;J.bindFramebuffer(D.FRAMEBUFFER,le);const xe=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Uu(D,xe,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,jt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,At),D.deleteBuffer(jt),D.deleteSync(xe),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,X=null,nt=0){P.isTexture!==!0&&(ko("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,P=arguments[1]);const ot=Math.pow(2,-nt),Y=Math.floor(P.image.width*ot),At=Math.floor(P.image.height*ot),kt=X!==null?X.x:0,Vt=X!==null?X.y:0;A.setTexture2D(P,0),D.copyTexSubImage2D(D.TEXTURE_2D,nt,0,0,kt,Vt,Y,At),J.unbindTexture()};const jn=D.createFramebuffer(),gi=D.createFramebuffer();this.copyTextureToTexture=function(P,X,nt=null,ot=null,Y=0,At=null){P.isTexture!==!0&&(ko("WebGLRenderer: copyTextureToTexture function signature has changed."),ot=arguments[0]||null,P=arguments[1],X=arguments[2],At=arguments[3]||0,nt=null),At===null&&(Y!==0?(ko("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),At=Y,Y=0):At=0);let kt,Vt,Xt,Qt,ne,jt,le,xe,Ae;const be=P.isCompressedTexture?P.mipmaps[At]:P.image;if(nt!==null)kt=nt.max.x-nt.min.x,Vt=nt.max.y-nt.min.y,Xt=nt.isBox3?nt.max.z-nt.min.z:1,Qt=nt.min.x,ne=nt.min.y,jt=nt.isBox3?nt.min.z:0;else{const gn=Math.pow(2,-Y);kt=Math.floor(be.width*gn),Vt=Math.floor(be.height*gn),P.isDataArrayTexture?Xt=be.depth:P.isData3DTexture?Xt=Math.floor(be.depth*gn):Xt=1,Qt=0,ne=0,jt=0}ot!==null?(le=ot.x,xe=ot.y,Ae=ot.z):(le=0,xe=0,Ae=0);const ce=se.convert(X.format),ie=se.convert(X.type);let qe;X.isData3DTexture?(A.setTexture3D(X,0),qe=D.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(A.setTexture2DArray(X,0),qe=D.TEXTURE_2D_ARRAY):(A.setTexture2D(X,0),qe=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,X.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,X.unpackAlignment);const Se=D.getParameter(D.UNPACK_ROW_LENGTH),mn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Gn=D.getParameter(D.UNPACK_SKIP_PIXELS),tn=D.getParameter(D.UNPACK_SKIP_ROWS),Xe=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,be.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,be.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Qt),D.pixelStorei(D.UNPACK_SKIP_ROWS,ne),D.pixelStorei(D.UNPACK_SKIP_IMAGES,jt);const De=P.isDataArrayTexture||P.isData3DTexture,Ze=X.isDataArrayTexture||X.isData3DTexture;if(P.isDepthTexture){const gn=W.get(P),je=W.get(X),en=W.get(gn.__renderTarget),ei=W.get(je.__renderTarget);J.bindFramebuffer(D.READ_FRAMEBUFFER,en.__webglFramebuffer),J.bindFramebuffer(D.DRAW_FRAMEBUFFER,ei.__webglFramebuffer);for(let In=0;In<Xt;In++)De&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,W.get(P).__webglTexture,Y,jt+In),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,W.get(X).__webglTexture,At,Ae+In)),D.blitFramebuffer(Qt,ne,kt,Vt,le,xe,kt,Vt,D.DEPTH_BUFFER_BIT,D.NEAREST);J.bindFramebuffer(D.READ_FRAMEBUFFER,null),J.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(Y!==0||P.isRenderTargetTexture||W.has(P)){const gn=W.get(P),je=W.get(X);J.bindFramebuffer(D.READ_FRAMEBUFFER,jn),J.bindFramebuffer(D.DRAW_FRAMEBUFFER,gi);for(let en=0;en<Xt;en++)De?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,gn.__webglTexture,Y,jt+en):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,gn.__webglTexture,Y),Ze?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,je.__webglTexture,At,Ae+en):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,je.__webglTexture,At),Y!==0?D.blitFramebuffer(Qt,ne,kt,Vt,le,xe,kt,Vt,D.COLOR_BUFFER_BIT,D.NEAREST):Ze?D.copyTexSubImage3D(qe,At,le,xe,Ae+en,Qt,ne,kt,Vt):D.copyTexSubImage2D(qe,At,le,xe,Qt,ne,kt,Vt);J.bindFramebuffer(D.READ_FRAMEBUFFER,null),J.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Ze?P.isDataTexture||P.isData3DTexture?D.texSubImage3D(qe,At,le,xe,Ae,kt,Vt,Xt,ce,ie,be.data):X.isCompressedArrayTexture?D.compressedTexSubImage3D(qe,At,le,xe,Ae,kt,Vt,Xt,ce,be.data):D.texSubImage3D(qe,At,le,xe,Ae,kt,Vt,Xt,ce,ie,be):P.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,At,le,xe,kt,Vt,ce,ie,be.data):P.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,At,le,xe,be.width,be.height,ce,be.data):D.texSubImage2D(D.TEXTURE_2D,At,le,xe,kt,Vt,ce,ie,be);D.pixelStorei(D.UNPACK_ROW_LENGTH,Se),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,mn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Gn),D.pixelStorei(D.UNPACK_SKIP_ROWS,tn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Xe),At===0&&X.generateMipmaps&&D.generateMipmap(qe),J.unbindTexture()},this.copyTextureToTexture3D=function(P,X,nt=null,ot=null,Y=0){return P.isTexture!==!0&&(ko("WebGLRenderer: copyTextureToTexture3D function signature has changed."),nt=arguments[0]||null,ot=arguments[1]||null,P=arguments[2],X=arguments[3],Y=arguments[4]||0),ko('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,X,nt,ot,Y)},this.initRenderTarget=function(P){W.get(P).__webglFramebuffer===void 0&&A.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?A.setTextureCube(P,0):P.isData3DTexture?A.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?A.setTexture2DArray(P,0):A.setTexture2D(P,0),J.unbindTexture()},this.resetState=function(){b=0,R=0,C=null,J.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Te._getDrawingBufferColorSpace(t),e.unpackColorSpace=Te._getUnpackColorSpace()}}const xh={type:"change"},rc={type:"start"},Ad={type:"end"},wr=new Jl,Sh=new Ei,y_=Math.cos(70*Ko.DEG2RAD),cn=new L,Un=2*Math.PI,Ne={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ba=1e-6;class w_ extends Of{constructor(t,e=null){super(t,e),this.state=Ne.NONE,this.enabled=!0,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:qo.ROTATE,MIDDLE:qo.DOLLY,RIGHT:qo.PAN},this.touches={ONE:Ho.ROTATE,TWO:Ho.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new pi,this._lastTargetPosition=new L,this._quat=new pi().setFromUnitVectors(t.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new qc,this._sphericalDelta=new qc,this._scale=1,this._panOffset=new L,this._rotateStart=new pt,this._rotateEnd=new pt,this._rotateDelta=new pt,this._panStart=new pt,this._panEnd=new pt,this._panDelta=new pt,this._dollyStart=new pt,this._dollyEnd=new pt,this._dollyDelta=new pt,this._dollyDirection=new L,this._mouse=new pt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=b_.bind(this),this._onPointerDown=M_.bind(this),this._onPointerUp=E_.bind(this),this._onContextMenu=L_.bind(this),this._onMouseWheel=A_.bind(this),this._onKeyDown=R_.bind(this),this._onTouchStart=P_.bind(this),this._onTouchMove=D_.bind(this),this._onMouseDown=T_.bind(this),this._onMouseMove=C_.bind(this),this._interceptControlDown=I_.bind(this),this._interceptControlUp=U_.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(xh),this.update(),this.state=Ne.NONE}update(t=null){const e=this.object.position;cn.copy(e).sub(this.target),cn.applyQuaternion(this._quat),this._spherical.setFromVector3(cn),this.autoRotate&&this.state===Ne.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(n)&&isFinite(o)&&(n<-Math.PI?n+=Un:n>Math.PI&&(n-=Un),o<-Math.PI?o+=Un:o>Math.PI&&(o-=Un),n<=o?this._spherical.theta=Math.max(n,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+o)/2?Math.max(n,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(cn.setFromSpherical(this._spherical),cn.applyQuaternion(this._quatInverse),e.copy(this.target).add(cn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const a=cn.length();r=this._clampDistance(a*this._scale);const l=a-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new L(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),r=cn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(wr.origin.copy(this.object.position),wr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(wr.direction))<y_?this.object.lookAt(this.target):(Sh.setFromNormalAndCoplanarPoint(this.object.up,this.target),wr.intersectPlane(Sh,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Ba||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ba||this._lastTargetPosition.distanceToSquared(this.target)>Ba?(this.dispatchEvent(xh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Un/60*this.autoRotateSpeed*t:Un/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){cn.setFromMatrixColumn(e,0),cn.multiplyScalar(-t),this._panOffset.add(cn)}_panUp(t,e){this.screenSpacePanning===!0?cn.setFromMatrixColumn(e,1):(cn.setFromMatrixColumn(e,0),cn.crossVectors(this.object.up,cn)),cn.multiplyScalar(t),this._panOffset.add(cn)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;cn.copy(o).sub(this.target);let s=cn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),o=t-n.left,s=e-n.top,r=n.width,a=n.height;this._mouse.x=o/r*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Un*this._rotateDelta.x/e.clientHeight),this._rotateUp(Un*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._rotateStart.set(n,o)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._panStart.set(n,o)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,o=t.pageY-e.y,s=Math.sqrt(n*n+o*o);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),o=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(o,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Un*this._rotateDelta.x/e.clientHeight),this._rotateUp(Un*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._panEnd.set(n,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,o=t.pageY-e.y,s=Math.sqrt(n*n+o*o);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new pt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function M_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function b_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function E_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ad),this.state=Ne.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function T_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case qo.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ne.DOLLY;break;case qo.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ne.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ne.ROTATE}break;case qo.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ne.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ne.PAN}break;default:this.state=Ne.NONE}this.state!==Ne.NONE&&this.dispatchEvent(rc)}function C_(i){switch(this.state){case Ne.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ne.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ne.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function A_(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ne.NONE||(i.preventDefault(),this.dispatchEvent(rc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Ad))}function R_(i){this.enabled!==!1&&this._handleKeyDown(i)}function P_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ho.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Ne.TOUCH_ROTATE;break;case Ho.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Ne.TOUCH_PAN;break;default:this.state=Ne.NONE}break;case 2:switch(this.touches.TWO){case Ho.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ne.TOUCH_DOLLY_PAN;break;case Ho.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ne.TOUCH_DOLLY_ROTATE;break;default:this.state=Ne.NONE}break;default:this.state=Ne.NONE}this.state!==Ne.NONE&&this.dispatchEvent(rc)}function D_(i){switch(this._trackPointer(i),this.state){case Ne.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ne.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ne.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ne.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ne.NONE}}function L_(i){this.enabled!==!1&&i.preventDefault()}function I_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function U_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Rd={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class us{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const F_=new oc(-1,1,1,-1,0,1);class N_ extends ze{constructor(){super(),this.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new de([0,2,0,0,2,0],2))}}const O_=new N_;class ac{constructor(t){this._mesh=new T(O_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,F_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class B_ extends us{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof $e?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=as.clone(t.uniforms),this.material=new $e({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new ac(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class yh extends us{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const o=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),s.buffers.stencil.setFunc(o.ALWAYS,r,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(o.EQUAL,1,4294967295),s.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),s.buffers.stencil.setLocked(!0)}}class z_ extends us{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class k_{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new pt);this._width=n.width,this._height=n.height,e=new ti(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ui}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new B_(Rd),this.copyPass.material.blending=Ai,this.clock=new Nf}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let o=0,s=this.passes.length;o<s;o++){const r=this.passes[o];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}yh!==void 0&&(r instanceof yh?n=!0:r instanceof z_&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new pt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(n,o),this.renderTarget2.setSize(n,o);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,o)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class W_ extends us{constructor(t,e,n=null,o=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=o,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ee}render(t,e,n){const o=t.autoClear;t.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=o}}const G_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ee(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class cs extends us{constructor(t,e,n,o){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=o,this.resolution=t!==void 0?new pt(t.x,t.y):new pt(256,256),this.clearColor=new ee(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new ti(s,r,{type:ui}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const f=new ti(s,r,{type:ui});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const p=new ti(s,r,{type:ui});p.texture.name="UnrealBloomPass.v"+h,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),s=Math.round(s/2),r=Math.round(r/2)}const a=G_;this.highPassUniforms=as.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new $e({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new pt(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const d=Rd;this.copyUniforms=as.clone(d.uniforms),this.blendMaterial=new $e({uniforms:this.copyUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader,blending:Vi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ee,this.oldClearAlpha=1,this.basic=new dn,this.fsQuad=new ac(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),o=Math.round(e/2);this.renderTargetBright.setSize(n,o);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,o),this.renderTargetsVertical[s].setSize(n,o),this.separableBlurMaterials[s].uniforms.invSize.value=new pt(1/n,1/o),n=Math.round(n/2),o=Math.round(o/2)}render(t,e,n,o,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=cs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=cs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new $e({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new pt(.5,.5)},direction:{value:new pt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new $e({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}cs.BlurDirectionX=new pt(1,0);cs.BlurDirectionY=new pt(0,1);const H_={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class V_ extends us{constructor(){super();const t=H_;this.uniforms=as.clone(t.uniforms),this.material=new Af({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new ac(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Te.getTransfer(this._outputColorSpace)===Ie&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Hh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Vh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Xh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Gl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Yh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===qh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Be=Object.freeze({SOLID:0,RAIN:1}),vn=Object.freeze({size:16,halfSize:8,minX:-8,maxX:8,minZ:-8,maxZ:8,bottomY:-.55,height:.55,copperTrimY:-.43,copperTrimHeight:.04}),Bt=Object.freeze({baseBottom:-.55,copperTrim:-.43,gutterBottom:-.05,gutterWater:-.02,street:0,streetReflect:.003,courtyard:.14,courtyardReflect:.143,interiorFloor:.36}),Jt=Object.freeze({mainHall:Object.freeze({minX:-6.4,maxX:1.6,minZ:-6.8,maxZ:-1.6,width:8,depth:5.2,centerX:-2.4,centerZ:-4.2,floorY:Bt.interiorFloor,eaveY:3.18,ridgeY:5.15,matouWallMaxY:5.35}),eastWing:Object.freeze({minX:1.2,maxX:4.8,minZ:-5.8,maxZ:3,width:3.6,depth:8.8,centerX:3,centerZ:-1.4,floorY:Bt.interiorFloor,eaveY:2.96,ridgeY:4.65}),courtyard:Object.freeze({minX:-6.2,maxX:1.2,minZ:-1.6,maxZ:4.3,width:7.4,depth:5.9,centerX:-2.5,centerZ:1.35,floorY:Bt.courtyard,reflectY:Bt.courtyardReflect}),southWall:Object.freeze({z:4.4,thickness:.28,westLowWall:Object.freeze({minX:-6.4,maxX:-1.3,width:5.1,height:1.35,baseY:Bt.courtyard,topY:Bt.courtyard+1.35}),gatehouse:Object.freeze({minX:-1.3,maxX:1.5,width:2.8,centerX:.1,z:4.4,eaveY:2.28,ridgeY:3.12})}),southStreet:Object.freeze({minX:-8,maxX:8,minZ:4.5,maxZ:8,width:16,depth:3.5,centerX:0,centerZ:6.25,floorY:Bt.street,reflectY:Bt.streetReflect}),eastAlley:Object.freeze({minX:4.9,maxX:8,minZ:-8,maxZ:4.5,width:3.1,depth:12.5,centerX:6.45,centerZ:-1.75,floorY:Bt.street,reflectY:Bt.streetReflect}),westGarden:Object.freeze({minX:-8,maxX:-6.4,minZ:-8,maxZ:4.5,width:1.6,depth:12.5,centerX:-7.2,centerZ:-1.75,floorY:Bt.street})}),Ht=Object.freeze({stoneBasin:Object.freeze({x:.3,y:Bt.courtyard,z:1.5}),courtyardVat:Object.freeze({x:-2.6,y:Bt.courtyard,z:2.2}),gatehouseCenter:Object.freeze({x:.1,y:Bt.street,z:4.4}),holoAlleySign:Object.freeze({x:2.1,y:2.65,z:4.6}),vendingMachine:Object.freeze({x:3.9,y:Bt.street,z:4.7}),frontUtilityPole:Object.freeze({x:6.05,y:Bt.street,z:5.2}),rearUtilityPole:Object.freeze({x:6.15,y:Bt.street,z:-4.6}),ancientPine:Object.freeze({x:-5.6,y:Bt.courtyard,z:2.9}),plaqueTingYu:Object.freeze({x:-2.4,y:2.68,z:-1.5}),umbrellaTable:Object.freeze({x:-4.55,y:Bt.courtyard,z:2.75}),streetBench:Object.freeze({x:-3.2,y:Bt.street,z:5.05}),manholeCover:Object.freeze({x:3.1,y:Bt.street+.008,z:6.15}),alleyHoloScreen:Object.freeze({x:5.15,y:Bt.street,z:2.45}),gutterZ:4.68}),ks=Object.freeze([Object.freeze({id:"basin_center",x:.3,startY:2.92,targetY:.56,z:1.5,target:"stoneBasin",rippleRadius:.42}),Object.freeze({id:"vat_center",x:-2.6,startY:2.75,targetY:.72,z:2.2,target:"courtyardVat",rippleRadius:.34}),Object.freeze({id:"main_eave_west",x:-4.5,startY:3.14,targetY:Bt.courtyardReflect,z:-1.05,target:"courtyard",rippleRadius:.28}),Object.freeze({id:"main_eave_mid",x:-2.1,startY:3.14,targetY:Bt.courtyardReflect,z:-1.05,target:"courtyard",rippleRadius:.3}),Object.freeze({id:"main_eave_east",x:.15,startY:3.14,targetY:Bt.courtyardReflect,z:-1.05,target:"courtyard",rippleRadius:.28}),Object.freeze({id:"east_wing_eave_north",x:.75,startY:2.94,targetY:Bt.courtyardReflect,z:-.35,target:"courtyard",rippleRadius:.26}),Object.freeze({id:"gatehouse_eave_west",x:-1.15,startY:2.26,targetY:Bt.streetReflect,z:5.05,target:"street",rippleRadius:.32}),Object.freeze({id:"gatehouse_eave_east",x:1.35,startY:2.26,targetY:Bt.streetReflect,z:5.05,target:"street",rippleRadius:.32}),Object.freeze({id:"east_wing_alley_eave",x:5.25,startY:2.94,targetY:Bt.streetReflect,z:1.4,target:"alley",rippleRadius:.28})]),F=Object.freeze({bgBottom:"#232A38",bgTop:"#343D4E",bgBottomHex:2304568,bgTopHex:3423566,roofMain:3111064,roofMid:5744840,roofDeep:1258574,roofHighlight:10215669,wetStone:3819353,wetStoneDark:2502976,wetStoneLight:5399416,plasterWall:11451078,plasterDamp:7438480,greyBrick:5201004,warmWood:8012322,darkWood:4662291,lightWood:10969653,copperTrim:12088132,warmGold:16753210,warmAmber:16759907,warmCream:16770232,lanternRed:16734770,lanternGlow:16744773,neonCyan:3729663,neonMagenta:12865023,neonViolet:8084735,vendingBlue:2386854,pineNeedle:3894883,pineLight:6593676,bambooGreen:6065248,umbrellaRed:12079689,ceramicVat:7030061,outlineInk:1054502,coolShade:1715012,warmShade:4006425,foliageShade:1518891,wetSpecCool:12381439,wetSpecWarm:16766366}),za=Object.freeze({hero:Object.freeze({position:[-14.4,12.2,21.2],target:[.2,.35,.9],fov:35}),courtyard_tea:Object.freeze({position:[-2.35,2.2,2.65],target:[-3.1,1.15,-3.6],fov:44}),street_corner_cyber:Object.freeze({position:[8.6,4,9.4],target:[2.6,1.6,2],fov:40}),alley_depth:Object.freeze({position:[9.2,2.7,-5.2],target:[5.4,1.5,1.5],fov:42}),water_and_eaves:Object.freeze({position:[-1.4,2.2,6.8],target:[.1,.85,2.5],fov:38}),top_audit:Object.freeze({position:[0,110,.01],target:[0,0,0],fov:9.2})});function Fi(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function En(i,t){const e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d");return{canvas:e,ctx:n}}function Tn(i,{repeat:t=!1,repeatX:e=1,repeatY:n=1,srgb:o=!0,anisotropy:s=4}={}){const r=new Yi(i);return r.wrapS=t?Ii:rn,r.wrapT=t?Ii:rn,t&&r.repeat.set(e,n),r.colorSpace=o?sn:Jn,r.anisotropy=s,r.needsUpdate=!0,r}function kr(i=3){const t=i>=4?[58,128,198,255]:[74,168,255],e=new Uint8Array(t.length*4);for(let o=0;o<t.length;o++){const s=t[o];e[o*4+0]=s,e[o*4+1]=s,e[o*4+2]=s,e[o*4+3]=255}const n=new _d(e,t.length,1,Qn,fi);return n.minFilter=Ln,n.magFilter=Ln,n.generateMipmaps=!1,n.wrapS=rn,n.wrapT=rn,n.colorSpace=Jn,n.needsUpdate=!0,n}function X_(){const{canvas:e,ctx:n}=En(512,512),o=Fi(10421);n.fillStyle="#1D4D68",n.fillRect(0,0,512,512);const s=16,r=14,a=512/s,l=512/r;for(let c=0;c<r;c++){const d=c*l;for(let h=0;h<s;h++){const f=h*a,p=(o()-.5)*14,g=n.createLinearGradient(f,d,f+a,d);g.addColorStop(0,"#163D56"),g.addColorStop(.28,"#286A89"),g.addColorStop(.58,"#3B89AB"),g.addColorStop(.84,"#296A88"),g.addColorStop(1,"#153850"),n.fillStyle=g,n.fillRect(f,d,a,l),n.fillStyle=p>0?`rgba(155, 224, 245, ${(p/85).toFixed(3)})`:`rgba(14, 34, 52, ${(-p/95).toFixed(3)})`,n.fillRect(f+2,d+2,a-4,l-3),n.fillStyle="rgba(13, 33, 50, 0.64)",n.fillRect(f,d+l-5,a,5),n.fillStyle="rgba(155, 224, 245, 0.34)",n.fillRect(f+a*.34,d+3,a*.26,l-9);const _=a*.36,m=n.createLinearGradient(f,d,f+_,d);m.addColorStop(0,"#18425C"),m.addColorStop(.35,"#3F8FAF"),m.addColorStop(.62,"#9BE0F5"),m.addColorStop(1,"#1E506C"),n.fillStyle=m,n.fillRect(f,d,_,l),n.strokeStyle="rgba(16, 36, 54, 0.72)",n.lineWidth=1.4,n.beginPath(),n.moveTo(f,d+l-1),n.lineTo(f+a,d+l-1),n.stroke()}}for(let c=0;c<42;c++){const d=o()*512,h=o()*512,f=36+o()*96;n.strokeStyle=`rgba(175, 234, 252, ${(.09+o()*.11).toFixed(3)})`,n.lineWidth=1+o()*1.4,n.beginPath(),n.moveTo(d,h),n.lineTo(d,Math.min(512,h+f)),n.stroke()}return Tn(e,{repeat:!0,srgb:!0,anisotropy:8})}function Y_(){const{canvas:e,ctx:n}=En(512,512),o=Fi(20881);n.fillStyle="#18202C",n.fillRect(0,0,512,512);const s=8,r=512/s;for(let a=0;a<s;a++){const l=a*r,c=a%2===0?4:5,d=a%2===0?0:-512/(c*2),h=512/c;for(let f=-1;f<=c;f++){const p=f*h+d,g=3.5,_=52+Math.floor((o()-.5)*18),m=66+Math.floor((o()-.5)*20),u=84+Math.floor((o()-.5)*22),S=n.createLinearGradient(p,l,p+h,l+r);S.addColorStop(0,`rgb(${_+10}, ${m+12}, ${u+15})`),S.addColorStop(.6,`rgb(${_}, ${m}, ${u})`),S.addColorStop(1,`rgb(${_-10}, ${m-10}, ${u-8})`),n.fillStyle=S,n.fillRect(p+g,l+g,h-g*2,r-g*2),n.strokeStyle="rgba(138, 174, 206, 0.25)",n.lineWidth=1.5,n.beginPath(),n.moveTo(p+g,l+r-g),n.lineTo(p+g,l+g),n.lineTo(p+h-g,l+g),n.stroke(),n.strokeStyle="rgba(16, 23, 38, 0.55)",n.lineWidth=1.6,n.beginPath(),n.moveTo(p+h-g,l+g),n.lineTo(p+h-g,l+r-g),n.lineTo(p+g,l+r-g),n.stroke();for(let v=0;v<14;v++){const y=p+g+o()*(h-g*2),E=l+g+o()*(r-g*2),b=1+o()*2.5;n.fillStyle=o()>.5?"rgba(170, 200, 224, 0.08)":"rgba(14, 20, 30, 0.14)",n.fillRect(y,E,b,b)}}}return Tn(e,{repeat:!0,srgb:!0,anisotropy:8})}function wh(i,t,e,n){const{canvas:r,ctx:a}=En(512,512),l=Fi(i);a.fillStyle="rgb(46, 46, 46)",a.fillRect(0,0,512,512);const c=512/e,d=512/n;for(let h=0;h<n;h++){const f=h%2===0?0:-c*.5;for(let p=-1;p<=e;p++){const g=Math.round(40+l()*16);a.fillStyle=`rgb(${g}, ${g}, ${g})`,a.fillRect(p*c+f+2,h*d+2,c-4,d-4)}}for(const h of t){const f=h.x*512,p=h.y*512,g=h.rx*512,_=h.ry*512,m=Math.round((h.peak??.82)*255);a.save(),a.translate(f,p),a.rotate(h.rot??0),a.scale(1,_/g);const u=a.createRadialGradient(0,0,g*.12,0,0,g);u.addColorStop(0,`rgba(${m}, ${m}, ${m}, 1.0)`),u.addColorStop(.52,`rgba(${Math.round(m*.94)}, ${Math.round(m*.94)}, ${Math.round(m*.94)}, 0.92)`),u.addColorStop(.82,`rgba(${Math.round(m*.55)}, ${Math.round(m*.55)}, ${Math.round(m*.55)}, 0.45)`),u.addColorStop(1,"rgba(46, 46, 46, 0.0)"),a.fillStyle=u,a.beginPath(),a.arc(0,0,g,0,Math.PI*2),a.fill(),a.restore()}a.strokeStyle="rgba(8, 8, 8, 0.88)",a.lineWidth=3;for(let h=0;h<=n;h++){const f=h*d;a.beginPath(),a.moveTo(0,f),a.lineTo(512,f),a.stroke();const p=h%2===0?0:c*.5;for(let g=0;g<=e;g++){const _=g*c+p;a.beginPath(),a.moveTo(_,f),a.lineTo(_,f+d),a.stroke()}}return Tn(r,{repeat:!1,srgb:!1,anisotropy:4})}function q_(){const{canvas:e,ctx:n}=En(512,512),o=Fi(30912),s=n.createLinearGradient(0,0,0,512);s.addColorStop(0,"#BAC6D2"),s.addColorStop(.58,"#AEBAC6"),s.addColorStop(.84,"#8A98A8"),s.addColorStop(1,"#627180"),n.fillStyle=s,n.fillRect(0,0,512,512);for(let a=0;a<180;a++){const l=o()*512,c=o()*512,d=14+o()*44,h=o()>.45;n.fillStyle=h?`rgba(218, 228, 236, ${(.04+o()*.06).toFixed(3)})`:`rgba(88, 102, 118, ${(.05+o()*.08).toFixed(3)})`,n.beginPath(),n.arc(l,c,d,0,Math.PI*2),n.fill()}for(let a=0;a<34;a++){const l=o()*512,c=80+o()*210,d=n.createLinearGradient(l,0,l,c);d.addColorStop(0,"rgba(72, 86, 102, 0.24)"),d.addColorStop(1,"rgba(72, 86, 102, 0.0)"),n.strokeStyle=d,n.lineWidth=3+o()*6,n.beginPath(),n.moveTo(l,0),n.lineTo(l+(o()-.5)*6,c),n.stroke()}for(let a=0;a<75;a++){const l=o()*512,c=512-o()*95,d=10+o()*34,h=n.createRadialGradient(l,c,2,l,c,d);h.addColorStop(0,"rgba(54, 84, 72, 0.46)"),h.addColorStop(.6,"rgba(66, 94, 82, 0.20)"),h.addColorStop(1,"rgba(66, 94, 82, 0.0)"),n.fillStyle=h,n.beginPath(),n.arc(l,c,d,0,Math.PI*2),n.fill()}n.strokeStyle="rgba(42, 54, 68, 0.32)",n.lineWidth=1.2;for(let a=0;a<6;a++){let l=o()*512,c=60+o()*372;n.beginPath(),n.moveTo(l,c);for(let d=0;d<5;d++)l+=(o()-.5)*28,c+=10+o()*20,n.lineTo(l,c);n.stroke()}const r=Tn(e,{repeat:!0,srgb:!0,anisotropy:4});return r.wrapT=rn,r}function Z_(){const{canvas:e,ctx:n}=En(512,512),o=Fi(40519);n.fillStyle="#2A3340",n.fillRect(0,0,512,512);const s=16,r=8,a=512/s,l=512/r;for(let c=0;c<s;c++){const d=c*a,h=c%2===0?0:l*.5;for(let f=-1;f<=r;f++){const p=f*l+h,g=Math.floor((o()-.5)*24),_=74+g,m=88+g,u=104+g;n.fillStyle=`rgb(${_}, ${m}, ${u})`,n.fillRect(p+2,d+2,l-4,a-4),n.fillStyle="rgba(170, 195, 218, 0.10)",n.fillRect(p+2,d+2,l-4,3),n.fillStyle="rgba(16, 22, 34, 0.25)",n.fillRect(p+2,d+a-5,l-4,3)}}return Tn(e,{repeat:!0,srgb:!0,anisotropy:4})}function j_(){const{canvas:e,ctx:n}=En(512,512),o=Fi(51923);n.fillStyle="#7A4222",n.fillRect(0,0,512,512);const s=6,r=512/s;for(let a=0;a<s;a++){const l=a*r,c=Math.floor((o()-.5)*22);n.fillStyle=`rgb(${122+c}, ${66+Math.floor(c*.65)}, ${34+Math.floor(c*.45)})`,n.fillRect(l,0,r,512);for(let d=0;d<28;d++){const h=l+o()*r;n.strokeStyle=o()>.45?`rgba(54, 24, 10, ${(.14+o()*.22).toFixed(3)})`:`rgba(182, 114, 62, ${(.12+o()*.16).toFixed(3)})`,n.lineWidth=1+o()*2.2,n.beginPath(),n.moveTo(h,0),n.bezierCurveTo(h+(o()-.5)*8,512*.33,h+(o()-.5)*8,512*.66,h,512),n.stroke()}n.fillStyle="rgba(32, 14, 8, 0.72)",n.fillRect(l,0,2.5,512),n.fillStyle="rgba(205, 134, 78, 0.22)",n.fillRect(l+2.5,0,1.5,512)}return Tn(e,{repeat:!0,srgb:!0,anisotropy:4})}function $_(){const{canvas:e,ctx:n}=En(512,192),o=n.createLinearGradient(0,0,0,192);o.addColorStop(0,"#1B161C"),o.addColorStop(.5,"#120E14"),o.addColorStop(1,"#1E1618"),n.fillStyle=o,n.fillRect(0,0,512,192),n.strokeStyle="#E6B24E",n.lineWidth=8,n.strokeRect(10,10,492,172),n.strokeStyle="#FFE08A",n.lineWidth=2.5,n.strokeRect(22,22,468,148);const s=[[22,22,1,1],[490,22,-1,1],[22,170,1,-1],[490,170,-1,-1]];n.strokeStyle="#E6B24E",n.lineWidth=3;for(const[r,a,l,c]of s)n.beginPath(),n.moveTo(r,a+c*24),n.lineTo(r+l*16,a+c*24),n.lineTo(r+l*16,a+c*12),n.lineTo(r+l*8,a+c*12),n.lineTo(r+l*8,a+c*18),n.stroke();return n.save(),n.font='bold 78px "Noto Serif SC", "Songti SC", "STSong", "SimSun", serif',n.textAlign="center",n.textBaseline="middle",n.shadowColor="#FFA23A",n.shadowBlur=18,n.fillStyle="#FFD980",n.fillText("听 雨 茶 寮",512*.52,192*.53),n.shadowBlur=4,n.fillStyle="#FFF0BE",n.fillText("听 雨 茶 寮",512*.52,192*.53),n.restore(),n.fillStyle="#C83A28",n.fillRect(42,192*.5-20,26,40),n.strokeStyle="#FFD980",n.lineWidth=1.5,n.strokeRect(45,192*.5-17,20,34),Tn(e,{repeat:!1,srgb:!0,anisotropy:4})}function K_(){const{canvas:e,ctx:n}=En(256,512),o=n.createLinearGradient(0,0,256,512);o.addColorStop(0,"rgba(26, 20, 68, 0.88)"),o.addColorStop(.45,"rgba(66, 32, 122, 0.82)"),o.addColorStop(1,"rgba(18, 56, 92, 0.88)"),n.fillStyle=o,n.fillRect(0,0,256,512),n.strokeStyle="rgba(56, 232, 255, 0.14)",n.lineWidth=1;for(let r=16;r<512;r+=16)n.beginPath(),n.moveTo(14,r),n.lineTo(242,r),n.stroke();n.save(),n.shadowColor="#38E8FF",n.shadowBlur=14,n.strokeStyle="#38E8FF",n.lineWidth=5,n.strokeRect(12,12,232,488),n.restore(),n.strokeStyle="#C44DFF",n.lineWidth=2.5,n.strokeRect(24,24,208,464),n.fillStyle="#38E8FF",n.font="bold 16px monospace",n.textAlign="center",n.fillText("SECTOR // 09-R",256/2,52),n.fillStyle="#C44DFF",n.fillRect(46,62,164,3);const s=["听","雨","巷"];n.font='bold 94px "Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif',n.textAlign="center",n.textBaseline="middle",s.forEach((r,a)=>{const l=142+a*110;n.save(),n.shadowColor=a===1?"#38E8FF":"#C44DFF",n.shadowBlur=22,n.fillStyle="#E8FCFF",n.fillText(r,256/2,l),n.lineWidth=2,n.strokeStyle=a===1?"#38E8FF":"#DF96FF",n.strokeText(r,256/2,l),n.restore()}),n.fillStyle="rgba(56, 232, 255, 0.85)",n.font="bold 15px monospace",n.fillText("TINGYU ALLEY 2088",256/2,458);for(let r=0;r<8;r++)n.fillStyle=r%2===0?"#38E8FF":"#C44DFF",n.fillRect(46+r*21,474,14,6);return Tn(e,{repeat:!1,srgb:!0,anisotropy:4})}function J_(){const{canvas:e,ctx:n}=En(512,512);n.fillStyle="rgba(12, 28, 48, 0.72)",n.fillRect(0,0,512,512),n.strokeStyle="rgba(56, 232, 255, 0.12)",n.lineWidth=1;for(let c=0;c<512;c+=32)n.beginPath(),n.moveTo(c,0),n.lineTo(c,512),n.stroke(),n.beginPath(),n.moveTo(0,c),n.lineTo(512,c),n.stroke();n.strokeStyle="#38E8FF",n.lineWidth=4,n.strokeRect(14,14,484,484),n.fillStyle="rgba(56, 232, 255, 0.22)",n.fillRect(24,24,464,56),n.fillStyle="#B8F7FF",n.font='bold 30px "Noto Sans SC", "Microsoft YaHei", sans-serif',n.textAlign="left",n.textBaseline="middle",n.fillText("听雨茶寮  全息茶单",40,54),n.fillStyle="#FFA23A",n.font="bold 18px monospace",n.textAlign="right",n.fillText("LIVE // 88°C",474,54),[["明前龙井","LONGJING GREEN","¥48",.9],["安溪铁观音","TIEGUANYIN OOLONG","¥52",.78],["桂花乌龙","OSMANTHUS OOLONG","¥42",.84],["冷萃碧螺春","COLD BREW BILUO","¥38",.94],["雨夜陈普","AGED PU-ERH","¥56",.72]].forEach(([c,d,h,f],p)=>{const g=116+p*56;n.fillStyle=p%2===0?"rgba(56, 232, 255, 0.08)":"rgba(196, 77, 255, 0.08)",n.fillRect(28,g-20,310,44),n.fillStyle="#E8FCFF",n.font='bold 24px "Noto Sans SC", "Microsoft YaHei", sans-serif',n.textAlign="left",n.fillText(c,40,g-3),n.fillStyle="#7CEEFF",n.font="12px monospace",n.fillText(d,40,g+14),n.fillStyle="#FFBC63",n.font="bold 22px monospace",n.textAlign="right",n.fillText(h,326,g+2),n.fillStyle="rgba(56, 232, 255, 0.18)",n.fillRect(352,g-6,126,12),n.fillStyle=p%2===0?"#38E8FF":"#C44DFF",n.fillRect(352,g-6,126*f,12)});const s=118,r=432,a=46;n.strokeStyle="rgba(56, 232, 255, 0.55)",n.lineWidth=1.6;for(let c=1;c<=3;c++){n.beginPath();for(let d=0;d<=6;d++){const h=d/6*Math.PI*2-Math.PI/2,f=s+Math.cos(h)*(a*c/3),p=r+Math.sin(h)*(a*c/3);d===0?n.moveTo(f,p):n.lineTo(f,p)}n.stroke()}n.fillStyle="rgba(196, 77, 255, 0.42)",n.strokeStyle="#C44DFF",n.beginPath(),[.9,.65,.8,.72,.95,.75].forEach((c,d)=>{const h=d/6*Math.PI*2-Math.PI/2,f=s+Math.cos(h)*a*c,p=r+Math.sin(h)*a*c;d===0?n.moveTo(f,p):n.lineTo(f,p)}),n.closePath(),n.fill(),n.stroke(),n.strokeStyle="#38E8FF",n.lineWidth=2,n.strokeRect(200,392,278,80),n.beginPath();for(let c=0;c<=260;c+=6){const d=432+Math.sin(c*.08)*18+Math.cos(c*.19)*8;c===0?n.moveTo(209+c,d):n.lineTo(209+c,d)}return n.strokeStyle="#FFA23A",n.lineWidth=2.5,n.stroke(),Tn(e,{repeat:!1,srgb:!0,anisotropy:4})}function Q_(){const{canvas:e,ctx:n}=En(512,512);n.clearRect(0,0,512,512);const o=n.createLinearGradient(0,0,0,512);o.addColorStop(0,"rgba(56, 232, 255, 0.22)"),o.addColorStop(.5,"rgba(123, 92, 255, 0.16)"),o.addColorStop(1,"rgba(196, 77, 255, 0.24)"),n.fillStyle=o,n.fillRect(0,0,512,512),n.strokeStyle="rgba(56, 232, 255, 0.26)",n.lineWidth=1.4;const s=28,r=s*1.5,a=s*Math.sqrt(3);for(let c=-1;c<512/a+2;c++)for(let d=-1;d<512/r+2;d++){const h=d*r,f=c*a+(d%2===0?0:a*.5);n.beginPath();for(let p=0;p<6;p++){const g=p*Math.PI/3,_=h+Math.cos(g)*s,m=f+Math.sin(g)*s;p===0?n.moveTo(_,m):n.lineTo(_,m)}n.closePath(),n.stroke()}n.strokeStyle="#38E8FF",n.lineWidth=6,n.strokeRect(18,18,476,476),n.strokeStyle="#C44DFF",n.lineWidth=2,n.strokeRect(32,32,448,448);const l=(c,d,h,f)=>{n.save(),n.translate(c,d),n.scale(h,h),n.strokeStyle=f,n.lineWidth=4,n.beginPath(),n.arc(-34,6,18,Math.PI*.5,Math.PI*1.75),n.arc(-8,-8,24,Math.PI*1,Math.PI*1.95),n.arc(24,4,18,Math.PI*1.15,Math.PI*.5),n.lineTo(-34,24),n.stroke(),n.restore()};return l(136,130,.9,"#38E8FF"),l(374,382,.95,"#C44DFF"),l(360,146,.65,"#7B5CFF"),n.save(),n.strokeStyle="#38E8FF",n.shadowColor="#38E8FF",n.shadowBlur=16,n.lineWidth=4,n.beginPath(),n.arc(512/2,512/2,114,0,Math.PI*2),n.stroke(),n.font='bold 84px "Noto Serif SC", "Songti SC", serif',n.textAlign="center",n.textBaseline="middle",n.fillStyle="#E8FCFF",n.fillText("听",512/2,512/2-42),n.fillText("雨",512/2,512/2+46),n.restore(),Tn(e,{repeat:!1,srgb:!0,anisotropy:4})}function t1(){const{canvas:e,ctx:n}=En(256,384),o=n.createLinearGradient(0,0,0,384);o.addColorStop(0,"#1A2438"),o.addColorStop(.65,"#2A1B32"),o.addColorStop(1,"#121826"),n.fillStyle=o,n.fillRect(0,0,256,384),n.fillStyle="#FF5A32",n.beginPath(),n.arc(256/2,152,74,0,Math.PI*2),n.fill(),n.fillStyle="#1E2034";for(let s=165;s<226;s+=12)n.fillRect(46,s,164,4);n.fillStyle="#38E8FF",n.fillRect(88,176,80,44),n.fillRect(78,224,100,8),n.strokeStyle="#FFA23A",n.lineWidth=6,n.strokeRect(10,10,236,364),n.fillStyle="#FFE4B8",n.font='bold 34px "Noto Sans SC", "Microsoft YaHei", sans-serif',n.textAlign="center",n.fillText("雨夜特调",256/2,58),n.fillStyle="#38E8FF",n.font='bold 28px "Noto Sans SC", "Microsoft YaHei", sans-serif',n.fillText("新茶上市",256/2,286),n.fillStyle="#FFBC63",n.font="bold 14px monospace",n.fillText("CYBER TEA // NIGHT 09",256/2,320);for(let s=0;s<24;s++)n.fillStyle=s%3===0?"#FFE4B8":"#38E8FF",n.fillRect(34+s*8,336,s%2===0?4:2,24);return Tn(e,{repeat:!1,srgb:!0,anisotropy:4})}function e1(){const{canvas:e,ctx:n}=En(256,384),o=n.createLinearGradient(0,0,256,384);o.addColorStop(0,"#1B133A"),o.addColorStop(.55,"#3A195E"),o.addColorStop(1,"#0F304A"),n.fillStyle=o,n.fillRect(0,0,256,384),n.fillStyle="rgba(56, 232, 255, 0.25)",n.beginPath(),n.moveTo(0,120),n.lineTo(256,60),n.lineTo(256,125),n.lineTo(0,185),n.closePath(),n.fill(),n.strokeStyle="#C44DFF",n.lineWidth=5,n.strokeRect(12,12,232,360),n.fillStyle="#38E8FF",n.font='bold 36px "Noto Sans SC", "Microsoft YaHei", sans-serif',n.textAlign="center",n.fillText("霓虹茶会",256/2,74),n.fillStyle="#FFFFFF",n.font="bold 24px monospace",n.fillText("2088 // LIVE",256/2,118),n.strokeStyle="#FF5A32",n.lineWidth=3;for(let s=0;s<4;s++)n.beginPath(),n.arc(256/2,224,24+s*16,0,Math.PI*2),n.stroke();return n.fillStyle="#FFE08A",n.font='bold 26px "Noto Sans SC", "Microsoft YaHei", sans-serif',n.fillText("电音古筝",256/2,326),n.fillStyle="#38E8FF",n.font="13px monospace",n.fillText("EAST ALLEY STAGE",256/2,354),Tn(e,{repeat:!1,srgb:!0,anisotropy:4})}function n1(){const{canvas:e,ctx:n}=En(512,768),o=Fi(62411),s=n.createLinearGradient(0,0,512,768);s.addColorStop(0,"#2A76B5"),s.addColorStop(.55,"#1D598E"),s.addColorStop(1,"#133C63"),n.fillStyle=s,n.fillRect(0,0,512,768),n.fillStyle="#0D2640",n.fillRect(24,22,464,56),n.strokeStyle="#38E8FF",n.lineWidth=3,n.strokeRect(24,22,464,56),n.fillStyle="#C9F9FF",n.font='bold 28px "Noto Sans SC", "Microsoft YaHei", sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText("听雨自贩 // COLD & HOT",512/2,51);const r=30,a=96,l=452,c=342,d=n.createLinearGradient(r,a,r,a+c);d.addColorStop(0,"#E8FBFF"),d.addColorStop(.5,"#C8EEFA"),d.addColorStop(1,"#A6D7EA"),n.fillStyle=d,n.fillRect(r,a,l,c);const h=["#32B67A","#F2A83B","#E85242","#38B8E8","#9E5AE8","#E8D458","#4AC49A","#FF7C44"];for(let f=0;f<3;f++){const p=a+18+f*108,g=8,_=(l-24)/g;for(let m=0;m<g;m++){const u=r+12+m*_+5,S=_-10,v=f===0?64:56,y=p+(72-v),E=h[(f*3+m)%h.length];n.fillStyle=E,n.fillRect(u,y,S,v),n.fillStyle="rgba(255, 255, 255, 0.82)",n.fillRect(u+2,y+v*.34,S-4,v*.28),n.fillStyle="#1D293B",n.fillRect(u+S*.25,y-7,S*.5,7),n.fillStyle="rgba(255, 255, 255, 0.45)",n.fillRect(u+3,y+2,5,v-4)}n.fillStyle="#203247",n.fillRect(r,p+74,l,24);for(let m=0;m<g;m++){const u=r+18+m*_;n.fillStyle=f===2&&m>=4?"#FF5A32":"#38E8FF",n.fillRect(u,p+81,_-18,10)}}n.strokeStyle="#101D2E",n.lineWidth=6,n.strokeRect(r,a,l,c),n.fillStyle="rgba(255, 255, 255, 0.14)",n.beginPath(),n.moveTo(r,a+90),n.lineTo(r+160,a),n.lineTo(r+240,a),n.lineTo(r,a+170),n.closePath(),n.fill(),n.fillStyle="#11253B",n.fillRect(30,458,452,102),n.strokeStyle="#38E8FF",n.lineWidth=2,n.strokeRect(30,458,452,102),n.fillStyle="#07131F",n.fillRect(54,478,146,46),n.fillStyle="#38E8FF",n.font="bold 28px monospace",n.textAlign="center",n.fillText("¥05.00",127,504),n.fillStyle="#1E4C78",n.fillRect(224,478,92,62),n.strokeStyle="#C44DFF",n.lineWidth=2.5,n.strokeRect(224,478,92,62),n.fillStyle="#E4C2FF",n.font="bold 16px monospace",n.fillText("TAP",270,511),n.fillStyle="#8AA4BC",n.fillRect(352,482,24,54),n.fillStyle="#081018",n.fillRect(361,492,6,30),n.fillStyle="#FFA23A",n.fillRect(408,488,46,42),n.fillStyle="#0C1A2A",n.fillRect(54,594,404,122),n.strokeStyle="#3A74A8",n.lineWidth=4,n.strokeRect(54,594,404,122),n.fillStyle="#18304A",n.fillRect(68,608,376,48),n.fillStyle="rgba(180, 224, 255, 0.35)";for(let f=0;f<6;f++)n.beginPath(),n.arc(38+o()*436,742,3,0,Math.PI*2),n.fill();return Tn(e,{repeat:!1,srgb:!0,anisotropy:4})}function i1(){const{canvas:e,ctx:n}=En(512,256);return n.fillStyle="#101829",n.fillRect(0,0,512,256),n.save(),n.shadowColor="#38E8FF",n.shadowBlur=14,n.strokeStyle="#38E8FF",n.lineWidth=5,n.strokeRect(12,12,488,232),n.restore(),n.strokeStyle="#FFA23A",n.lineWidth=2,n.strokeRect(24,24,464,208),n.fillStyle="#FFBC63",n.font='bold 30px "Noto Sans SC", "Microsoft YaHei", sans-serif',n.textAlign="center",n.fillText("听雨茶铺 · 现泡茶饮",512/2,62),[["热茶手冲","¥28","冷萃青茶","¥32"],["桂花乌龙","¥36","雨夜茶点","¥18"],["老树普洱","¥42","限定茶罐","¥68"]].forEach(([s,r,a,l],c)=>{const d=114+c*44;n.fillStyle="#E0FAFF",n.font='bold 22px "Noto Sans SC", "Microsoft YaHei", sans-serif',n.textAlign="left",n.fillText(s,44,d),n.fillText(a,276,d),n.fillStyle="#38E8FF",n.font="bold 22px monospace",n.textAlign="right",n.fillText(r,232,d),n.fillStyle="#C44DFF",n.fillText(l,468,d)}),Tn(e,{repeat:!1,srgb:!0,anisotropy:4})}function o1(){const{canvas:e,ctx:n}=En(512,512),o=Fi(73219);n.clearRect(0,0,512,512);for(let r=0;r<28;r++){let a=Math.floor(o()*16)*32+16,l=Math.floor(o()*16)*32+16;const d=o()>.35?"#38E8FF":"#C44DFF";n.save(),n.strokeStyle=d,n.shadowColor=d,n.shadowBlur=10,n.lineWidth=3,n.beginPath(),n.moveTo(a,l);const h=3+Math.floor(o()*4);for(let f=0;f<h;f++){const p=Math.floor(o()*4),g=(1+Math.floor(o()*3))*32;p===0?a+=g:p===1?a-=g:p===2?l+=g:l-=g,a=Math.max(16,Math.min(496,a)),l=Math.max(16,Math.min(496,l)),n.lineTo(a,l)}n.stroke(),n.fillStyle="#E8FCFF",n.beginPath(),n.arc(a,l,5,0,Math.PI*2),n.fill(),n.restore()}const s=["雨","茶","雷","水","云","静","道","润"];n.font='bold 34px "Noto Serif SC", "Songti SC", serif',n.textAlign="center",n.textBaseline="middle";for(let r=0;r<s.length;r++){const a=64+r%4*128,l=120+Math.floor(r/4)*256,c=r%2===0?"#38E8FF":"#C44DFF";n.save(),n.strokeStyle=c,n.shadowColor=c,n.shadowBlur=12,n.lineWidth=2.5,n.strokeRect(a-28,l-28,56,56),n.fillStyle="#E8FCFF",n.fillText(s[r],a,l+2),n.restore()}return Tn(e,{repeat:!0,srgb:!0,anisotropy:4})}function s1(){const{canvas:e,ctx:n}=En(256,512),o=Fi(84107),s=n.createLinearGradient(0,0,0,512);s.addColorStop(0,"#2B3654"),s.addColorStop(.5,"#3A3E68"),s.addColorStop(1,"#262E4A"),n.fillStyle=s,n.fillRect(0,0,256,512);for(let r=0;r<512;r+=4)n.fillStyle=`rgba(255, 255, 255, ${(.015+o()*.025).toFixed(3)})`,n.fillRect(0,r,256,1);return n.strokeStyle="#E8C688",n.lineWidth=6,n.strokeRect(16,18,224,476),n.strokeStyle="#38E8FF",n.lineWidth=2,n.strokeRect(26,28,204,456),n.save(),n.font='bold 138px "Noto Serif SC", "Songti SC", serif',n.textAlign="center",n.textBaseline="middle",n.shadowColor="#FFA23A",n.shadowBlur=12,n.fillStyle="#FFF1D2",n.fillText("茶",256/2,186),n.shadowBlur=6,n.font='bold 52px "Noto Serif SC", "Songti SC", serif',n.fillStyle="#9CEEFF",n.fillText("茗",256/2,330),n.fillText("香",256/2,398),n.restore(),n.fillStyle="#C93A2B",n.fillRect(256/2-18,434,36,36),n.strokeStyle="#FFE4B8",n.lineWidth=1.5,n.strokeRect(256/2-15,437,30,30),Tn(e,{repeat:!1,srgb:!0,anisotropy:4})}function r1(){const i=[{x:.5,y:.42,rx:.16,ry:.14,rot:.2,peak:.84},{x:.72,y:.52,rx:.18,ry:.12,rot:-.15,peak:.85},{x:.28,y:.62,rx:.15,ry:.11,rot:.35,peak:.8},{x:.86,y:.32,rx:.12,ry:.16,rot:.1,peak:.79},{x:.16,y:.36,rx:.11,ry:.1,rot:-.25,peak:.76},{x:.62,y:.76,rx:.14,ry:.09,rot:.08,peak:.82},{x:.4,y:.78,rx:.11,ry:.08,rot:-.12,peak:.78}],t=[{x:.76,y:.54,rx:.17,ry:.15,rot:.15,peak:.84},{x:.48,y:.62,rx:.16,ry:.14,rot:-.2,peak:.82},{x:.6,y:.28,rx:.14,ry:.12,rot:.3,peak:.78},{x:.32,y:.4,rx:.13,ry:.11,rot:-.1,peak:.76},{x:.7,y:.82,rx:.14,ry:.1,rot:.05,peak:.81}],e={roofTile:X_(),stonePaving:Y_(),streetWetMask:wh(91011,i,10,6),courtyardWetMask:wh(91029,t,8,7),plasterWall:q_(),greyBrick:Z_(),warmWood:j_(),plaqueTingYu:$_(),holoAlleySign:K_(),holoTeaMenu:J_(),holoScreen:Q_(),cyberPosterA:t1(),cyberPosterB:e1(),vendingFront:n1(),neonPriceBoard:i1(),circuitRunes:o1(),teaBanner:s1(),toonGradient3:kr(3),toonGradient4:kr(4)};return e.dispose=()=>{for(const[n,o]of Object.entries(e))n!=="dispose"&&o&&typeof o.dispose=="function"&&o.dispose()},e}let ka=null,Wa=null;const Mh=new Map,bh=new Map;function a1(i){return i>=4?(Wa||(Wa=kr(4)),Wa):(ka||(ka=kr(3)),ka)}function l1(i,t){const e=new ee(i).getHex(),n=`${e}_${t.toFixed(3)}`;let o=Mh.get(n);return o||(o=new vd({color:e,transparent:t<1,opacity:t,depthWrite:!1}),Mh.set(n,o)),o}function c1(i){const t=new ee(i).getHex();let e=bh.get(t);return e||(e=new dn({color:t,side:Mn,depthWrite:!0}),bh.set(t,e)),e}function Wr(i){var n;let t=i;for(;t;){if(t.userData&&(t.userData.noOutline||t.userData.isOutline))return!0;t=t.parent}if(i.isReflector||i.isLine||i.isLineSegments||i.isPoints||i.isSprite||!i.isMesh||i.isInstancedMesh||!i.geometry||!((n=i.geometry.attributes)!=null&&n.position))return!0;const e=Array.isArray(i.material)?i.material:[i.material];for(const o of e)if(o&&(o.isShaderMaterial||o.depthWrite===!1||o.transparent&&(o.opacity??1)<.92))return!0;return!1}function gt({color:i=16777215,map:t=null,gradientSteps:e=3,gradientMap:n=null,shadeColor:o=F.coolShade,shadeStrength:s=.62,wetness:r=.15,wetSpecColor:a=F.wetSpecCool,emissive:l=0,emissiveMap:c=null,emissiveIntensity:d=1,transparent:h=!1,opacity:f=1,side:p=Li,roughness:g=.55,depthWrite:_=void 0,alphaTest:m=0,polygonOffset:u=!1,polygonOffsetFactor:S=0,polygonOffsetUnits:v=0}={}){const y={color:i,gradientMap:n||a1(e),emissive:l,emissiveIntensity:d,transparent:h,opacity:f,side:p,depthWrite:_!==void 0?_:!h,alphaTest:m,polygonOffset:u,polygonOffsetFactor:S,polygonOffsetUnits:v};t&&(y.map=t),c&&(y.emissiveMap=c);const E=new Rf(y),b=Math.max(0,Math.min(1,r)),C=18+(1-Math.max(.05,Math.min(1,g)))*54+b*34,M={uShadeColor:{value:new ee(o)},uShadeStrength:{value:Math.max(0,Math.min(1,s))},uWetness:{value:b},uWetSpecColor:{value:new ee(a)},uSpecPower:{value:C}};return E.userData.toonUniforms=M,E.customProgramCacheKey=()=>"neon-rain-toon-wet-shade-r172-v1",E.onBeforeCompile=w=>{w.uniforms.uShadeColor=M.uShadeColor,w.uniforms.uShadeStrength=M.uShadeStrength,w.uniforms.uWetness=M.uWetness,w.uniforms.uWetSpecColor=M.uWetSpecColor,w.uniforms.uSpecPower=M.uSpecPower,w.fragmentShader=w.fragmentShader.replace("#include <common>",`
      #include <common>
      uniform vec3 uShadeColor;
      uniform float uShadeStrength;
      uniform float uWetness;
      uniform vec3 uWetSpecColor;
      uniform float uSpecPower;
      `),w.fragmentShader=w.fragmentShader.replace("#include <lights_toon_pars_fragment>",`
      varying vec3 vViewPosition;

      struct ToonMaterial {
        vec3 diffuseColor;
      };

      void RE_Direct_Toon(
        const in IncidentLight directLight,
        const in vec3 geometryPosition,
        const in vec3 geometryNormal,
        const in vec3 geometryViewDir,
        const in vec3 geometryClearcoatNormal,
        const in ToonMaterial material,
        inout ReflectedLight reflectedLight
      ) {
        vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
        reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

        if ( uWetness > 0.001 ) {
          vec3 halfDir = normalize( directLight.direction + geometryViewDir );
          float ndh = max( dot( geometryNormal, halfDir ), 0.0 );
          float specRaw = pow( ndh, uSpecPower );
          float specBand = smoothstep( 0.38, 0.46, specRaw ) * 0.65
                         + smoothstep( 0.78, 0.85, specRaw ) * 0.35;
          reflectedLight.directSpecular += specBand * uWetness * 0.52 * uWetSpecColor * directLight.color;
        }
      }

      void RE_IndirectDiffuse_Toon(
        const in vec3 irradiance,
        const in vec3 geometryPosition,
        const in vec3 geometryNormal,
        const in vec3 geometryViewDir,
        const in vec3 geometryClearcoatNormal,
        const in ToonMaterial material,
        inout ReflectedLight reflectedLight
      ) {
        reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
      }

      #define RE_Direct RE_Direct_Toon
      #define RE_IndirectDiffuse RE_IndirectDiffuse_Toon
      `),w.fragmentShader=w.fragmentShader.replace("vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;",`
      vec3 totalDiffuseToon = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
      float directLuma = dot( reflectedLight.directDiffuse, vec3( 0.299, 0.587, 0.114 ) );
      float shadowMask = 1.0 - smoothstep( 0.03, 0.34, directLuma );
      vec3 tintedShadow = totalDiffuseToon * mix( vec3( 1.0 ), uShadeColor * 1.45, 0.68 )
                        + diffuseColor.rgb * uShadeColor * 0.10;
      vec3 finalDiffuseToon = mix( totalDiffuseToon, tintedShadow, shadowMask * uShadeStrength );

      vec3 toonViewDir = normalize( vViewPosition );
      float wetRimBand = smoothstep( 0.62, 0.80, 1.0 - max( dot( normalize( normal ), toonViewDir ), 0.0 ) );
      vec3 wetRimLight = wetRimBand * uWetness * 0.16 * uWetSpecColor;

      vec3 outgoingLight = finalDiffuseToon + reflectedLight.directSpecular + wetRimLight + totalEmissiveRadiance;
      `)},E}function Oe(i,{threshold:t=28,color:e=F.outlineInk,opacity:n=.76}={}){const o=[];i.isMesh?Wr(i)||o.push(i):i&&typeof i.traverse=="function"&&i.traverse(a=>{a.isMesh&&!Wr(a)&&o.push(a)});const s=l1(e,n),r=[];for(const a of o){const l=new Cf(a.geometry,t),c=new df(l,s);c.name=`${a.name||"mesh"}_edgeOutline`,c.userData.isOutline=!0,c.userData.noOutline=!0,c.castShadow=!1,c.receiveShadow=!1,c.renderOrder=1,a.add(c),r.push(c)}return r}function Nn(i,{scale:t=1.035,color:e=F.outlineInk}={}){const n=[];i&&i.isMesh?Wr(i)||n.push(i):i&&typeof i.traverse=="function"&&i.traverse(r=>{r.isMesh&&!Wr(r)&&n.push(r)});const o=c1(e),s=[];for(const r of n){const a=new T(r.geometry,o);a.name=`${r.name||"mesh"}_hullOutline`,a.scale.setScalar(t),a.userData.isOutline=!0,a.userData.noOutline=!0,a.castShadow=!1,a.receiveShadow=!1,r.add(a),s.push(a)}return i!=null&&i.isMesh?s[0]||null:s}function Qo({map:i=null,color:t=F.neonCyan,accentColor:e=F.neonMagenta,opacity:n=.82}={}){return new $e({transparent:!0,depthWrite:!1,side:Re,uniforms:{uTime:{value:0},uGlitch:{value:.18},uMap:{value:i},uHasMap:{value:i?1:0},uColor:{value:new ee(t)},uAccentColor:{value:new ee(e)},uOpacity:{value:n}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewPos;

      void main() {
        vUv = uv;
        vec4 mvPosition = modelViewMatrix * vec4( position, 1.0 );
        vNormalView = normalize( normalMatrix * normal );
        vViewPos = -mvPosition.xyz;
        gl_Position = projectionMatrix * mvPosition;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uGlitch;
      uniform sampler2D uMap;
      uniform float uHasMap;
      uniform vec3 uColor;
      uniform vec3 uAccentColor;
      uniform float uOpacity;

      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewPos;

      float hash11( float p ) {
        p = fract( p * 0.1031 );
        p *= p + 33.33;
        p *= p + p;
        return fract( p );
      }

      void main() {
        vec2 uv = vUv;

        // Horizontal glitch band offset
        float glitchClock = floor( uTime * 6.0 );
        float glitchTrigger = step( 0.78, hash11( glitchClock ) );
        float bandIndex = floor( uv.y * 18.0 );
        float bandNoise = hash11( bandIndex + glitchClock * 7.13 );
        float glitchShift = ( bandNoise - 0.5 ) * 0.075 * uGlitch * glitchTrigger * step( 0.72, bandNoise );
        uv.x = clamp( uv.x + glitchShift, 0.0, 1.0 );

        // Crisp scanlines + drifting beam
        float scanline = 0.84 + 0.16 * sin( vUv.y * 185.0 - uTime * 7.0 );
        float sweep = smoothstep( 0.85, 1.0, sin( vUv.y * 5.0 - uTime * 2.2 ) ) * 0.28;

        // Fresnel edge boost
        vec3 n = normalize( vNormalView );
        vec3 v = normalize( vViewPos );
        float fresnel = pow( 1.0 - abs( dot( n, v ) ), 2.2 );

        // Gentle breathing
        float pulse = 0.92 + 0.08 * sin( uTime * 2.6 );

        vec3 baseCol = mix( uColor, uAccentColor, vUv.y * 0.45 + fresnel * 0.45 );
        float alpha = uOpacity;

        if ( uHasMap > 0.5 ) {
          vec4 texMain = texture2D( uMap, uv );
          vec4 texR = texture2D( uMap, vec2( clamp( uv.x + 0.004 * uGlitch, 0.0, 1.0 ), uv.y ) );
          vec4 texB = texture2D( uMap, vec2( clamp( uv.x - 0.004 * uGlitch, 0.0, 1.0 ), uv.y ) );
          vec3 mapRgb = vec3( texR.r, texMain.g, texB.b );
          float mapLuma = dot( mapRgb, vec3( 0.299, 0.587, 0.114 ) );

          baseCol = mix( baseCol * 0.65, mapRgb * 1.18, clamp( mapLuma * 1.35 + 0.25, 0.0, 1.0 ) );
          baseCol += mix( uColor, uAccentColor, fresnel ) * ( fresnel * 0.65 + sweep );
          alpha = clamp( ( texMain.a * ( 0.35 + mapLuma * 0.85 ) + fresnel * 0.38 ) * uOpacity, 0.0, 0.96 );
        } else {
          baseCol += uColor * ( fresnel * 0.75 + sweep );
          alpha = clamp( ( 0.42 + fresnel * 0.52 ) * uOpacity, 0.0, 0.92 );
        }

        baseCol *= scanline * pulse;
        gl_FragColor = vec4( baseCol, alpha );

        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function Eh(i,{rippleStrength:t=.018,tint:e=10405350,reflectionOpacity:n=.92}={}){return{name:"WetPuddleReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uWetMask:{value:i},uTime:{value:0},uRippleStrength:{value:t},uTint:{value:new ee(e)},uReflectionOpacity:{value:n}},vertexShader:`
      uniform mat4 textureMatrix;
      varying vec4 vReflectUv;
      varying vec2 vMaskUv;
      varying vec3 vWorldPos;

      #include <common>
      #include <logdepthbuf_pars_vertex>

      void main() {
        vReflectUv = textureMatrix * vec4( position, 1.0 );
        vMaskUv = uv;
        vWorldPos = ( modelMatrix * vec4( position, 1.0 ) ).xyz;

        gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

        #include <logdepthbuf_vertex>
      }
    `,fragmentShader:`
      uniform vec3 color;
      uniform sampler2D tDiffuse;
      uniform sampler2D uWetMask;
      uniform float uTime;
      uniform float uRippleStrength;
      uniform vec3 uTint;
      uniform float uReflectionOpacity;

      varying vec4 vReflectUv;
      varying vec2 vMaskUv;
      varying vec3 vWorldPos;

      #include <logdepthbuf_pars_fragment>

      vec2 hash22( vec2 p ) {
        vec3 p3 = fract( vec3( p.xyx ) * vec3( 0.1031, 0.1030, 0.0973 ) );
        p3 += dot( p3, p3.yzx + 33.33 );
        return fract( ( p3.xx + p3.yz ) * p3.zy );
      }

      // Multi-cell expanding raindrop rings returning (dx, dy, ringHighlight)
      vec3 rainRipples( vec2 worldXZ, float time ) {
        vec2 p = worldXZ * 1.15;
        vec2 cellId = floor( p );
        vec2 cellUv = fract( p );

        vec2 gradAccum = vec2( 0.0 );
        float crestAccum = 0.0;

        for ( int j = -1; j <= 1; j++ ) {
          for ( int i = -1; i <= 1; i++ ) {
            vec2 neighbor = vec2( float( i ), float( j ) );
            vec2 id = cellId + neighbor;
            vec2 rnd = hash22( id );

            float cycle = fract( time * ( 0.42 + rnd.x * 0.28 ) + rnd.y * 6.2831 );
            vec2 dropCenter = neighbor + 0.18 + 0.64 * hash22( id + floor( time * 0.42 + rnd.y ) );
            vec2 diff = cellUv - dropCenter;
            float dist = length( diff );

            float radius = cycle * 0.68;
            float ringDist = dist - radius;
            float fade = ( 1.0 - cycle ) * ( 1.0 - cycle );

            float wave = exp( -abs( ringDist ) * 26.0 ) * sin( ringDist * 38.0 ) * fade;
            vec2 dir = dist > 0.0001 ? diff / dist : vec2( 0.0 );
            gradAccum += dir * wave;

            float crispRing = exp( -pow( ringDist * 34.0, 2.0 ) ) * fade;
            crestAccum += crispRing;
          }
        }

        return vec3( gradAccum, clamp( crestAccum, 0.0, 1.0 ) );
      }

      void main() {
        #include <logdepthbuf_fragment>

        float mask = texture2D( uWetMask, vMaskUv ).r;
        if ( mask < 0.02 ) discard;

        vec3 rip = rainRipples( vWorldPos.xz, uTime );
        float puddleWeight = smoothstep( 0.12, 0.78, mask );

        vec4 projUv = vReflectUv;
        projUv.xy += rip.xy * uRippleStrength * ( 0.35 + 0.65 * puddleWeight ) * projUv.w;

        vec4 refl = texture2DProj( tDiffuse, projUv );
        vec3 colorScale = mix( vec3( 0.88 ), clamp( color * 2.1, vec3( 0.55 ), vec3( 1.25 ) ), 0.45 );
        vec3 tintedRefl = refl.rgb * mix( vec3( 0.86 ), uTint, 0.32 ) * colorScale;

        // Crisp stylized anime raindrop ring glints inside puddles
        vec3 rippleGlint = vec3( 0.62, 0.88, 1.0 ) * rip.z * puddleWeight * 0.42;
        vec3 finalRgb = tintedRefl + rippleGlint;

        float alpha = clamp( mask * uReflectionOpacity + rip.z * puddleWeight * 0.12, 0.0, 0.90 );
        gl_FragColor = vec4( finalRgb, alpha );

        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}}function Gr({color:i=1720923,glowColor:t=6217983,opacity:e=.84,flowSpeed:n=.45,isStream:o=!1}={}){return new $e({transparent:!0,depthWrite:!1,side:Re,uniforms:{uTime:{value:0},uColor:{value:new ee(i)},uGlowColor:{value:new ee(t)},uOpacity:{value:e},uFlowSpeed:{value:n},uIsStream:{value:o?1:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uColor;
      uniform vec3 uGlowColor;
      uniform float uOpacity;
      uniform float uFlowSpeed;
      uniform float uIsStream;

      varying vec2 vUv;

      void main() {
        vec3 col = uColor;
        float highlight = 0.0;

        if ( uIsStream > 0.5 ) {
          // Flowing gutter stream with fine current ribbons + rain ticks
          float flow1 = sin( ( vUv.x * 18.0 - uTime * uFlowSpeed * 5.0 ) + sin( vUv.y * 8.0 ) * 1.4 );
          float flow2 = sin( ( vUv.x * 32.0 - uTime * uFlowSpeed * 8.0 ) - vUv.y * 5.0 );
          float ribbon = smoothstep( 0.55, 0.88, flow1 * 0.6 + flow2 * 0.4 );
          float edgeFoam = smoothstep( 0.36, 0.5, abs( vUv.y - 0.5 ) );
          highlight = ribbon * 0.55 + edgeFoam * 0.25;
        } else {
          // Concentric drip impact ripples centered at (0.5, 0.5)
          vec2 d = vUv - vec2( 0.5 );
          float r = length( d ) * 2.0;

          float waveA = sin( r * 22.0 - uTime * 4.8 );
          float waveB = sin( r * 14.0 - uTime * 3.1 + 1.4 );
          float atten = smoothstep( 1.05, 0.05, r );

          float ring1 = smoothstep( 0.68, 0.88, waveA ) * atten;
          float ring2 = smoothstep( 0.78, 0.94, waveB ) * atten * 0.5;
          float centerSplash = smoothstep( 0.14, 0.02, r ) * ( 0.55 + 0.45 * sin( uTime * 7.5 ) );

          highlight = clamp( ring1 * 0.75 + ring2 + centerSplash, 0.0, 1.0 );
        }

        // Stylized cel-stepped highlight blend
        float celRing = smoothstep( 0.28, 0.36, highlight ) * 0.55 + smoothstep( 0.68, 0.76, highlight ) * 0.45;
        col = mix( uColor, uGlowColor, celRing * 0.78 );
        float alpha = clamp( uOpacity + celRing * 0.12, 0.0, 0.96 );

        gl_FragColor = vec4( col, alpha );

        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function h1({color:i=11592447,opacity:t=.46,speed:e=.85}={}){return new $e({transparent:!0,depthWrite:!1,side:Re,uniforms:{uTime:{value:0},uColor:{value:new ee(i)},uOpacity:{value:t},uSpeed:{value:e}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform float uSpeed;

      varying vec2 vUv;

      float hash11( float n ) {
        return fract( sin( n * 127.1 ) * 43758.5453123 );
      }

      void main() {
        float cols = 14.0;
        float colIdx = floor( vUv.x * cols );
        float colLocalX = fract( vUv.x * cols ) - 0.5;
        float seed = hash11( colIdx + 3.17 );

        float dropPhase = fract( 1.0 - vUv.y + uTime * uSpeed * ( 0.45 + seed * 0.55 ) + seed );
        float bead = exp( -pow( colLocalX * 8.5, 2.0 ) ) * smoothstep( 0.08, 0.0, abs( dropPhase - 0.14 ) );
        float tail = exp( -pow( colLocalX * 13.0, 2.0 ) ) * smoothstep( 0.14, 0.52, dropPhase ) * smoothstep( 0.72, 0.16, dropPhase );

        float mask = clamp( bead * 1.15 + tail * 0.55, 0.0, 1.0 );
        float verticalFade = smoothstep( 0.0, 0.08, vUv.y ) * smoothstep( 1.0, 0.90, vUv.y );
        float alpha = mask * verticalFade * uOpacity;

        if ( alpha < 0.015 ) discard;
        gl_FragColor = vec4( uColor * ( 0.9 + bead * 0.45 ), alpha );

        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function Pd(){const i=document.createElement("canvas");i.width=64,i.height=512;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,512);e.addColorStop(0,"#202735"),e.addColorStop(.32,F.bgTop),e.addColorStop(.68,"#2C3445"),e.addColorStop(1,F.bgBottom),t.fillStyle=e,t.fillRect(0,0,64,512);const n=new Yi(i);return n.colorSpace=sn,n.wrapS=rn,n.wrapT=rn,n.needsUpdate=!0,n}function d1({radius:i=120,bottomColor:t=F.bgBottomHex,topColor:e=F.bgTopHex}={}){const n=new Fe(i,32,24),o=new $e({side:Mn,depthWrite:!1,fog:!1,uniforms:{uBottomColor:{value:new ee(t)},uTopColor:{value:new ee(e)},uZenithColor:{value:new ee(1909810)}},vertexShader:`
      varying vec3 vLocalDir;
      void main() {
        vLocalDir = normalize( position );
        gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
      }
    `,fragmentShader:`
      uniform vec3 uBottomColor;
      uniform vec3 uTopColor;
      uniform vec3 uZenithColor;
      varying vec3 vLocalDir;

      void main() {
        float h = clamp( vLocalDir.y * 0.5 + 0.5, 0.0, 1.0 );
        vec3 col = mix( uBottomColor, uTopColor, smoothstep( 0.25, 0.68, h ) );
        col = mix( col, uZenithColor, smoothstep( 0.72, 1.0, h ) * 0.55 );
        gl_FragColor = vec4( col, 1.0 );

        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),s=new T(n,o);return s.name="SkyBackdrop",s.renderOrder=-100,s.frustumCulled=!1,s.userData.noOutline=!0,s.userData.backgroundTexture=Pd(),s}class Ws extends T{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new On;const n=this,o=e.color!==void 0?new ee(e.color):new ee(8355711),s=e.textureWidth||512,r=e.textureHeight||512,a=e.clipBias||0,l=e.shader||Ws.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,d=new Ei,h=new L,f=new L,p=new L,g=new Ce,_=new L(0,0,-1),m=new Le,u=new L,S=new L,v=new Le,y=new Ce,E=this.camera,b=new ti(s,r,{samples:c,type:ui}),R=new $e({name:l.name!==void 0?l.name:"unspecified",uniforms:as.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});R.uniforms.tDiffuse.value=b.texture,R.uniforms.color.value=o,R.uniforms.textureMatrix.value=y,this.material=R,this.onBeforeRender=function(C,M,w){if(f.setFromMatrixPosition(n.matrixWorld),p.setFromMatrixPosition(w.matrixWorld),g.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),u.subVectors(f,p),u.dot(h)>0)return;u.reflect(h).negate(),u.add(f),g.extractRotation(w.matrixWorld),_.set(0,0,-1),_.applyMatrix4(g),_.add(p),S.subVectors(f,_),S.reflect(h).negate(),S.add(f),E.position.copy(u),E.up.set(0,1,0),E.up.applyMatrix4(g),E.up.reflect(h),E.lookAt(S),E.far=w.far,E.updateMatrixWorld(),E.projectionMatrix.copy(w.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(E.projectionMatrix),y.multiply(E.matrixWorldInverse),y.multiply(n.matrixWorld),d.setFromNormalAndCoplanarPoint(h,f),d.applyMatrix4(E.matrixWorldInverse),m.set(d.normal.x,d.normal.y,d.normal.z,d.constant);const I=E.projectionMatrix;v.x=(Math.sign(m.x)+I.elements[8])/I.elements[0],v.y=(Math.sign(m.y)+I.elements[9])/I.elements[5],v.z=-1,v.w=(1+I.elements[10])/I.elements[14],m.multiplyScalar(2/m.dot(v)),I.elements[2]=m.x,I.elements[6]=m.y,I.elements[10]=m.z+1-a,I.elements[14]=m.w,n.visible=!1;const B=C.getRenderTarget(),O=C.xr.enabled,U=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(b),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(M,E),C.xr.enabled=O,C.shadowMap.autoUpdate=U,C.setRenderTarget(B);const j=w.viewport;j!==void 0&&C.state.viewport(j),n.visible=!0},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),n.material.dispose()}}}Ws.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const Th=3.4;function Dd(i,t,e){if(!i)return null;const n=i.clone();return n.wrapS=Ii,n.wrapT=Ii,n.repeat.set(t,e),n.needsUpdate=!0,n}function Dt(i,t,e,n,o,s,r,a,{castShadow:l=!0,receiveShadow:c=!0,noOutline:d=!1}={}){const h=new ft(t,e,n),f=new T(h,o);return f.name=i,f.position.set(s,r,a),f.castShadow=l,f.receiveShadow=c,f.layers.set(Be.SOLID),d&&(f.userData.noOutline=!0),f}function Pn(i,t,e,n,o,s,r,a,{color:l=10137796,wetness:c=.65,shadeColor:d=F.coolShade,shadeStrength:h=.62,castShadow:f=!1,receiveShadow:p=!0,noOutline:g=!1,sideMaterial:_=null}={}){const m=e-t,u=o-n,S=r-s,v=(t+e)*.5,y=(n+o)*.5,E=(s+r)*.5,b=Dd(a,Math.max(.5,m/Th),Math.max(.5,u/Th)),R=gt({color:l,map:b,wetness:c,shadeColor:d,shadeStrength:h,wetSpecColor:F.wetSpecCool,roughness:.36});let C=R;return _&&(C=[_,_,R,_,_,_]),Dt(i,m,S,u,C,v,E,y,{castShadow:f,receiveShadow:p,noOutline:g})}function u1(i){const t=new lt;t.name="DioramaBasePlinth";const e=vn.size,n=vn.halfSize,o=.1,s=Dt("BaseLowerMetalCore",e,o,e,i.baseMetal,0,vn.bottomY+o*.5,0,{castShadow:!0,receiveShadow:!0});t.add(s);const r=Dt("BaseCopperTrim",e-.04,vn.copperTrimHeight,e-.04,i.copperTrim,0,vn.copperTrimY,0,{castShadow:!1,receiveShadow:!0});t.add(r);const a=.72,l=.025,c=n-a*.5-.02,d=n-l*.5-.005;[[-c,d,a,l],[c,d,a,l],[-c,-d,a,l],[c,-d,a,l],[d,c,l,a],[d,-c,l,a],[-d,c,l,a],[-d,-c,l,a]].forEach(([O,U,j,$],rt)=>{t.add(Dt(`BaseCopperAccent_${rt}`,j,vn.copperTrimHeight+.008,$,i.copperTrimBright,O,vn.copperTrimY,U,{castShadow:!1,receiveShadow:!0,noOutline:!0}))});const f=.15;t.add(Dt("BaseMidReveal",e-.1,f,e-.1,i.baseReveal,0,-.41+f*.5,0,{castShadow:!0,receiveShadow:!0}));const p=.21;t.add(Dt("BaseUpperStoneCore",e-.08,p,e-.08,i.stoneDark,0,-.26+p*.5,0,{castShadow:!0,receiveShadow:!0}));const g=.18,_=.16,m=-.26+_*.5,u=e-.02,S=n-.01-g*.5;t.add(Dt("BaseApronNorth",u,_,g,i.stoneTrim,0,m,-S),Dt("BaseApronSouth",u,_,g,i.stoneTrim,0,m,S),Dt("BaseApronWest",g,_,u-g*2,i.stoneTrim,-S,m,0),Dt("BaseApronEast",g,_,u-g*2,i.stoneTrim,S,m,0));const v=.17,y=.088,E=-.1+y*.5,b=n-v*.5;t.add(Dt("BaseCopingNorth",e,y,v,i.stoneCurb,0,E,-b),Dt("BaseCopingSouth",e,y,v,i.stoneCurb,0,E,b),Dt("BaseCopingWest",v,y,e-v*2,i.stoneCurb,-b,E,0),Dt("BaseCopingEast",v,y,e-v*2,i.stoneCurb,b,E,0));const R=e-.03,C=.145,M=.012,w=-M*.5,I=n-.015-C*.5;t.add(Dt("BaseBevelCapNorth",R,M,C,i.stoneLight,0,w,-I,{castShadow:!1,receiveShadow:!0}),Dt("BaseBevelCapSouth",R,M,C,i.stoneLight,0,w,I,{castShadow:!1,receiveShadow:!0}),Dt("BaseBevelCapWest",C,M,R-C*2,i.stoneLight,-I,w,0,{castShadow:!1,receiveShadow:!0}),Dt("BaseBevelCapEast",C,M,R-C*2,i.stoneLight,I,w,0,{castShadow:!1,receiveShadow:!0}));const B=i.stoneDark;for(let O=-7;O<=7;O+=2)t.add(Dt(`CopingJointS_${O}`,.024,.092,.025,B,O,-.056,n-.014,{castShadow:!1,receiveShadow:!1,noOutline:!0}),Dt(`CopingJointE_${O}`,.025,.092,.024,B,n-.014,-.056,O,{castShadow:!1,receiveShadow:!1,noOutline:!0}),Dt(`CopingJointW_${O}`,.025,.092,.024,B,-n+.014,-.056,O,{castShadow:!1,receiveShadow:!1,noOutline:!0}));return Oe(t,{threshold:26,color:F.outlineInk,opacity:.78}),t}function f1(i,t){const e=new lt;e.name="StonePavingAndPlinths";const n=Bt.street,o=Bt.courtyard,s=Bt.interiorFloor-.004,r=Bt.gutterBottom,a=Ht.gutterZ,l=.12,c=a-l,d=a+l,h=(t==null?void 0:t.stonePaving)||null,f=new lt;f.name="StreetAndCourtyardSlabs",f.add(Pn("SouthStreetMainSlab",-7.84,7.84,d,7.84,r,n,h,{color:10795728,wetness:.65,sideMaterial:i.stoneDark,noOutline:!0})),f.add(Pn("SouthStreetWestApron",-7.84,-6.35,4.46,d,r,n,h,{color:10466504,wetness:.65,sideMaterial:i.stoneDark,noOutline:!0}),Pn("GatehouseEntrySubSlab",-1.45,1.65,4.46,d,r,n,h,{color:10795728,wetness:.65,sideMaterial:i.stoneDark,noOutline:!0}),Pn("SouthStreetEastApron",3.35,7.84,4.46,d,r,n,h,{color:10795728,wetness:.65,sideMaterial:i.stoneDark,noOutline:!0}),Pn("SouthGutterNorthLipWest",-6.35,-1.45,4.46,c,r,n,h,{color:9874368,wetness:.65,sideMaterial:i.stoneDark,noOutline:!0}),Pn("SouthGutterNorthLipEast",1.65,3.35,4.46,c,r,n,h,{color:9874368,wetness:.65,sideMaterial:i.stoneDark,noOutline:!0})),f.add(Pn("EastAlleySlab",4.84,7.84,-7.84,4.46,r,n,h,{color:10335177,wetness:.68,sideMaterial:i.stoneDark,noOutline:!0})),f.add(Pn("WestAndNorthBackingSlab",-7.84,4.84,-7.84,4.46,r,n,h,{color:9348024,wetness:.62,sideMaterial:i.stoneDark,noOutline:!0})),f.add(Pn("CourtyardMainSlab",-6.34,.96,-1.6,4.34,n,o,h,{color:11453142,wetness:.65,sideMaterial:i.stoneCurb,castShadow:!0}),Pn("EastShopForecourtSlab",1.16,4.82,3,4.44,n,o,h,{color:10926800,wetness:.65,sideMaterial:i.stoneCurb,castShadow:!0}),Pn("CourtyardGutterBridgeUnderSteps",.96,1.18,-.76,.36,n,o,h,{color:10926800,wetness:.65,sideMaterial:i.stoneCurb,noOutline:!0}),Pn("CourtyardGutterSouthCap",.96,1.16,3.88,4.34,n,o,h,{color:10926800,wetness:.65,sideMaterial:i.stoneCurb,noOutline:!0})),e.add(f);const p=new lt;p.name="CurbsAndAccentStones",p.add(Dt("WestLowWallCurb",5.14,.045,.11,i.stoneCurb,(Jt.southWall.westLowWall.minX+Jt.southWall.westLowWall.maxX)*.5,n+.0225,4.5,{castShadow:!0,receiveShadow:!0}),Dt("EastForecourtFrontCurb",3.32,.145,.11,i.stoneCurb,3.16,n+.0725,4.46,{castShadow:!0,receiveShadow:!0}),Dt("EastAlleyWestCurb",.12,.042,10.3,i.stoneCurb,4.88,n+.021,-.68,{castShadow:!0,receiveShadow:!0}),Dt("WestGardenCurb",.12,.05,11.24,i.stoneCurb,-6.44,n+.025,-1.18,{castShadow:!0,receiveShadow:!0}));const g=[{name:"StreetAccent_0",x:-5.55,z:6.15,w:1.38,d:.56,y:n,h:.002,mat:i.stoneLight,noOutline:!0},{name:"StreetAccent_1",x:-3.45,z:6.72,w:1.52,d:.52,y:n,h:.002,mat:i.stoneMid,noOutline:!0},{name:"StreetAccent_2",x:-.75,z:6.42,w:1.26,d:.54,y:n,h:.002,mat:i.stoneLight,noOutline:!0},{name:"StreetAccent_3",x:1.48,z:6.95,w:1.44,d:.5,y:n,h:.002,mat:i.stoneMid,noOutline:!0},{name:"StreetAccent_4",x:5.05,z:6.62,w:1.36,d:.54,y:n,h:.002,mat:i.stoneLight,noOutline:!0},{name:"AlleyAccent_0",x:6.35,z:2.95,w:.62,d:1.28,y:n,h:.002,mat:i.stoneMid,noOutline:!0},{name:"AlleyAccent_1",x:6.52,z:.45,w:.58,d:1.34,y:n,h:.002,mat:i.stoneLight,noOutline:!0},{name:"AlleyAccent_2",x:6.24,z:-2.35,w:.62,d:1.22,y:n,h:.002,mat:i.stoneMid,noOutline:!0},{name:"WestStepStone_0",x:-7.18,z:3.1,w:.72,d:.48,y:n,h:.022,mat:i.stoneLight},{name:"WestStepStone_1",x:-7.12,z:1.75,w:.68,d:.46,y:n,h:.022,mat:i.stoneMid},{name:"WestStepStone_2",x:-7.22,z:.35,w:.74,d:.48,y:n,h:.022,mat:i.stoneLight},{name:"WestStepStone_3",x:-7.14,z:-1.1,w:.68,d:.46,y:n,h:.022,mat:i.stoneMid},{name:"WestStepStone_4",x:-7.2,z:-2.55,w:.72,d:.48,y:n,h:.022,mat:i.stoneLight},{name:"CourtyardPath_0",x:-.95,z:3.25,w:1.15,d:.56,y:o,h:.011,mat:i.stoneLight},{name:"CourtyardPath_1",x:-1.45,z:1.2,w:1.12,d:.54,y:o,h:.011,mat:i.stoneLight},{name:"CourtyardPath_2",x:-2.15,z:-.22,w:1.22,d:.56,y:o,h:.011,mat:i.stoneLight}];for(const v of g)p.add(Dt(v.name,v.w,v.h,v.d,v.mat,v.x,v.y+v.h*.5,v.z,{castShadow:!1,receiveShadow:!0,noOutline:!!v.noOutline}));const _=new lt;_.name="GatehouseStoneSteps";const m=Ht.gatehouseCenter.x;_.add(Dt("GateStepLower",2.26,.07,.34,i.stoneStep,m,.035,4.71),Dt("GateStepLowerLip",2.28,.018,.03,i.stoneLight,m,.061,4.88,{castShadow:!1,receiveShadow:!0,noOutline:!0}),Dt("GateStepUpper",2.18,.14,.36,i.stoneStep,m,.07,4.42),Dt("GateStepUpperLip",2.2,.018,.03,i.stoneLight,m,.131,4.6,{castShadow:!1,receiveShadow:!0,noOutline:!0}),Dt("GateStepCheekWest",.14,.16,.5,i.stoneCurb,m-1.16,.08,4.61),Dt("GateStepCheekEast",.14,.16,.5,i.stoneCurb,m+1.16,.08,4.61)),p.add(_);const u=new lt;u.name="BuildingPlinthsAndSteps",u.add(Pn("MainHallPlinthCore",Jt.mainHall.minX-.04,Jt.mainHall.maxX,Jt.mainHall.minZ-.04,Jt.mainHall.maxZ+.04,n,s,h,{color:10466763,wetness:.58,sideMaterial:i.stonePlinthSide,castShadow:!0}),Dt("MainHallPlinthCorniceS",7.64,.048,.1,i.stoneStep,-2.66,s-.022,-1.54),Dt("MainHallPlinthCorniceW",.1,.048,5.36,i.stoneStep,-6.46,s-.022,-4.2),Dt("MainHallDripApronS",7.42,.022,.28,i.stoneCurb,-2.55,o+.011,-1.42,{castShadow:!1,receiveShadow:!0}));const S=Ht.plaqueTingYu.x;return u.add(Dt("MainHallStepLower",1.84,.11,.46,i.stoneStep,S,o+.055,-1.31),Dt("MainHallStepUpper",1.8,s-o,.24,i.stoneStep,S,o+(s-o)*.5,-1.44),Dt("MainHallStepCheekW",.14,.24,.48,i.stoneCurb,S-.99,o+.12,-1.32),Dt("MainHallStepCheekE",.14,.24,.48,i.stoneCurb,S+.99,o+.12,-1.32)),u.add(Pn("EastWingPlinthNorth",Jt.mainHall.maxX,Jt.eastWing.maxX+.04,Jt.eastWing.minZ-.04,Jt.mainHall.maxZ+.04,n,s,h,{color:10466763,wetness:.58,sideMaterial:i.stonePlinthSide,castShadow:!0}),Pn("EastWingPlinthSouth",Jt.eastWing.minX-.02,Jt.eastWing.maxX+.04,Jt.mainHall.maxZ+.04,Jt.eastWing.maxZ+.04,n,s,h,{color:10466763,wetness:.58,sideMaterial:i.stonePlinthSide,castShadow:!0}),Dt("EastWingPlinthCorniceW",.1,.048,4.64,i.stoneStep,1.16,s-.022,.74),Dt("EastWingPlinthCorniceS",3.74,.048,.1,i.stoneStep,3.01,s-.022,3.05),Dt("EastWingPlinthCorniceE",.1,.048,8.94,i.stoneStep,4.86,s-.022,-1.4),Dt("EastWingAlleyApron",.24,.032,8.96,i.stoneCurb,4.96,n+.016,-1.4,{castShadow:!1,receiveShadow:!0})),u.add(Dt("EastWingCourtStepLower",.38,.11,1.04,i.stoneStep,.99,o+.055,-.2),Dt("EastWingCourtStepUpper",.2,s-o,1.02,i.stoneStep,1.08,o+(s-o)*.5,-.2),Dt("EastWingShopStepLower",1.32,.11,.4,i.stoneStep,2.9,o+.055,3.24),Dt("EastWingShopStepUpper",1.28,s-o,.22,i.stoneStep,2.9,o+(s-o)*.5,3.15)),Oe(p,{threshold:28,color:F.outlineInk,opacity:.62}),Oe(u,{threshold:28,color:F.outlineInk,opacity:.72}),e.add(p,u),e}function p1(i){const t=new lt;t.name="DrainageAndManhole";const e=[],n=[],o=Bt.street,s=Bt.gutterBottom,r=Bt.gutterWater,a=Ht.gutterZ,l=.24,c=(C,M,w)=>{const I=new lt;I.name=C;const B=w-M,O=(M+w)*.5,U=o-s,j=s+U*.5;I.add(Dt(`${C}_Bottom`,B,.02,l,i.stoneDark,O,s-.01,a,{castShadow:!1,receiveShadow:!0,noOutline:!0}),Dt(`${C}_WallN`,B,U,.024,i.stoneDark,O,j,a-l*.5+.012,{castShadow:!1,receiveShadow:!0}),Dt(`${C}_WallS`,B,U,.024,i.stoneDark,O,j,a+l*.5-.012,{castShadow:!1,receiveShadow:!0}),Dt(`${C}_RailN`,B,.012,.018,i.castIron,O,o-.006,a-l*.5+.032,{castShadow:!1,receiveShadow:!0}),Dt(`${C}_RailS`,B,.012,.018,i.castIron,O,o-.006,a+l*.5-.032,{castShadow:!1,receiveShadow:!0}));const $=Gr({color:1192777,glowColor:6022143,opacity:.88,flowSpeed:.58,isStream:!0});e.push($);const rt=new fe(B-.02,l-.048),H=new T(rt,$);H.name=`${C}_Water`,H.rotation.x=-Math.PI/2,H.position.set(O,r,a),H.layers.set(Be.SOLID),H.userData.noOutline=!0,H.renderOrder=2,I.add(H);const _t=.085,Tt=Math.floor((B-.08)/_t),mt=M+.04+(B-.08-Tt*_t)*.5;for(let Lt=0;Lt<=Tt;Lt++){const qt=mt+Lt*_t;n.push({pos:[qt,o-.004,a],rotY:0,scale:[.022,.01,l-.056]})}t.add(I)};c("SouthGutterWest",-6.35,-1.45),c("SouthGutterEast",1.65,3.35);const d=Bt.courtyard,h=1.06,f=.2,p=.068,g=.106,_=(C,M,w)=>{const I=new lt;I.name=C;const B=w-M,O=(M+w)*.5,U=d-p,j=p+U*.5;I.add(Dt(`${C}_Bottom`,f,.02,B,i.stoneDark,h,p-.01,O,{castShadow:!1,receiveShadow:!0,noOutline:!0}),Dt(`${C}_WallW`,.022,U,B,i.stoneDark,h-f*.5+.011,j,O,{castShadow:!1,receiveShadow:!0}),Dt(`${C}_WallE`,.022,U,B,i.stoneDark,h+f*.5-.011,j,O,{castShadow:!1,receiveShadow:!0}),Dt(`${C}_RailW`,.016,.011,B,i.castIron,h-f*.5+.028,d-.008,O,{castShadow:!1,receiveShadow:!0}),Dt(`${C}_RailE`,.016,.011,B,i.castIron,h+f*.5-.028,d-.008,O,{castShadow:!1,receiveShadow:!0}));const $=Gr({color:1391444,glowColor:6481663,opacity:.86,flowSpeed:.44,isStream:!0});e.push($);const rt=new fe(B-.02,f-.044),H=new T(rt,$);H.name=`${C}_Water`,H.rotation.order="YXZ",H.rotation.x=-Math.PI/2,H.rotation.y=-Math.PI/2,H.position.set(h,g,O),H.layers.set(Be.SOLID),H.userData.noOutline=!0,H.renderOrder=2,I.add(H);const _t=.088,Tt=Math.floor((B-.06)/_t),mt=M+.03+(B-.06-Tt*_t)*.5;for(let Lt=0;Lt<=Tt;Lt++){const qt=mt+Lt*_t;n.push({pos:[h,d-.006,qt],rotY:Math.PI/2,scale:[.02,.009,f-.05]})}t.add(I)};_("CourtyardGutterNorth",-1.56,-.76),_("CourtyardGutterSouth",.36,3.88);const m=new ft(1,1,1),u=new ls(m,i.castIron,n.length);u.name="DrainageGrateBarsInstanced",u.castShadow=!1,u.receiveShadow=!0,u.layers.set(Be.SOLID),u.userData.noOutline=!0;const S=new Ke;n.forEach((C,M)=>{S.position.set(C.pos[0],C.pos[1],C.pos[2]),S.rotation.set(0,C.rotY,0),S.scale.set(C.scale[0],C.scale[1],C.scale[2]),S.updateMatrix(),u.setMatrixAt(M,S.matrix)}),u.instanceMatrix.needsUpdate=!0,t.add(u);const v=new lt;v.name="StreetManholeCover",v.position.set(Ht.manholeCover.x,Bt.street,Ht.manholeCover.z);const y=new Rt(.4,.43,.016,28),E=new T(y,i.stoneDark);E.name="ManholeOuterCollar",E.position.y=.008,E.receiveShadow=!0,E.layers.set(Be.SOLID),v.add(E);const b=new Rt(.34,.345,.014,28),R=new T(b,i.castIronWet);R.name="ManholeCastIronLid",R.position.y=.013,R.castShadow=!0,R.receiveShadow=!0,R.layers.set(Be.SOLID),v.add(R),[.29,.19,.09].forEach((C,M)=>{const w=new We(C,.008,6,28),I=new T(w,i.castIronHighlight);I.name=`ManholeRing_${M}`,I.rotation.x=Math.PI/2,I.position.y=.021,I.layers.set(Be.SOLID),I.userData.noOutline=!0,v.add(I)});for(let C=0;C<8;C++){const M=C/8*Math.PI*2,w=Dt(`ManholeRib_${C}`,.19,.006,.016,i.castIronHighlight,Math.cos(M)*.19,.021,Math.sin(M)*.19,{castShadow:!1,receiveShadow:!0,noOutline:!0});w.rotation.y=-M,v.add(w)}return[-.14,.14].forEach((C,M)=>{v.add(Dt(`ManholeKeyhole_${M}`,.042,.005,.016,i.baseMetal,C,.0215,0,{castShadow:!1,receiveShadow:!1,noOutline:!0}))}),Oe(t,{threshold:30,color:F.outlineInk,opacity:.64}),Oe(v,{threshold:28,color:F.outlineInk,opacity:.72}),t.add(v),{group:t,streamMaterials:e,grateBarCount:n.length}}function m1(){const i=new Float32Array([-7.84,-7.84,0,7.84,-7.84,0,7.84,-4.82,0,-7.84,-4.82,0,4.96,-4.82,0,7.84,-4.82,0,7.84,7.84,0,4.96,7.84,0]),t=new Float32Array([0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1]),e=new Float32Array([0,0,1,0,1,1,0,1,0,0,0,1,1,1,1,0]),n=[0,1,2,0,2,3,4,5,6,4,6,7],o=new ze;return o.setAttribute("position",new He(i,3)),o.setAttribute("normal",new He(t,3)),o.setAttribute("uv",new He(e,2)),o.setIndex(n),o.computeBoundingSphere(),o}function g1(i){const t=new lt;t.name="WetPuddleReflectors";const e=m1(),n=new Ws(e,{clipBias:.003,textureWidth:1024,textureHeight:1024,color:8428987,shader:Eh((i==null?void 0:i.streetWetMask)||null,{rippleStrength:.019,tint:10405350,reflectionOpacity:.9})});n.name="StreetWetReflector",n.rotation.x=-Math.PI/2,n.position.set(0,Bt.streetReflect,0),n.material.transparent=!0,n.material.depthWrite=!1,n.material.polygonOffset=!0,n.material.polygonOffsetFactor=-1,n.material.polygonOffsetUnits=-1,n.userData.noOutline=!0,n.layers.set(Be.SOLID),n.camera.layers.set(Be.SOLID),n.renderOrder=3;const o=new fe(7.1,5.76),s=new Ws(o,{clipBias:.003,textureWidth:1024,textureHeight:1024,color:8297400,shader:Eh((i==null?void 0:i.courtyardWetMask)||null,{rippleStrength:.017,tint:10405350,reflectionOpacity:.86})});s.name="CourtyardWetReflector",s.rotation.x=-Math.PI/2,s.position.set(-2.61,Bt.courtyardReflect,1.36),s.material.transparent=!0,s.material.depthWrite=!1,s.material.polygonOffset=!0,s.material.polygonOffsetFactor=-1,s.material.polygonOffsetUnits=-1,s.userData.noOutline=!0,s.layers.set(Be.SOLID),s.camera.layers.set(Be.SOLID),s.renderOrder=3;const r=(a,l)=>{const c=a.onBeforeRender,d=a.onAfterRender;let h=!0,f=!1;a.onBeforeRender=function(p,g,_,m,u,S){h=l.visible,l.visible=!1,f=!0;try{c.call(this,p,g,_,m,u,S)}catch(v){throw l.visible=h,f=!1,v}},a.onAfterRender=function(p,g,_,m,u,S){f&&(l.visible=h,f=!1),typeof d=="function"&&d.call(this,p,g,_,m,u,S)}};return r(n,s),r(s,n),t.add(n,s),{group:t,streetReflector:n,courtyardReflector:s}}function Ch(i,t,e,n,o,s,r,{height:a=.44,bays:l=2}={}){const c=new lt;c.name=i;const d=n-t,h=o-e,f=Math.hypot(d,h),p=Math.atan2(d,h);c.position.set(t,s,e),c.rotation.y=p,c.add(Dt(`${i}_Sill`,.14,.06,f+.06,r.stoneCurb,0,.03,f*.5));const g=l+1,_=f/l;for(let m=0;m<g;m++){const u=m*_,S=a+.05;c.add(Dt(`${i}_Post_${m}`,.115,S,.115,r.stoneStep,0,S*.5,u),Dt(`${i}_PostCollar_${m}`,.145,.032,.145,r.stoneLight,0,S+.016,u),Dt(`${i}_PostFinial_${m}`,.095,.055,.095,r.stoneStep,0,S+.058,u))}for(let m=0;m<l;m++){const u=(m+.5)*_,S=_-.115;c.add(Dt(`${i}_TopRail_${m}`,.088,.052,S+.02,r.stoneLight,0,a-.026,u),Dt(`${i}_Panel_${m}`,.048,a-.14,S,r.stoneMid,0,.06+(a-.14)*.5,u),Dt(`${i}_PanelRelief_${m}`,.068,(a-.14)*.52,S*.56,r.stoneStep,0,.06+(a-.14)*.5,u))}return Oe(c,{threshold:28,color:F.outlineInk,opacity:.72}),c}function _1(i){const t=new lt;t.name="StoneBasinAndBalustrades";const e=Ht.stoneBasin,n=ks.find(mt=>mt.target==="stoneBasin")||ks[0],o=n?n.targetY:.56,s=e.y,r=o-s,a=.48,l=new lt;l.name="CourtyardStoneBasin",l.position.set(e.x,s,e.z);const c=1.12,d=.98,h=.11,f=c-h*2,p=d-h*2;l.add(Dt("BasinFootLower",c+.1,.048,d+.1,i.stoneDark,0,.024,0),Dt("BasinFootWaist",c-.06,.032,d-.06,i.stoneCurb,0,.064,0),Dt("BasinFootUpper",c+.03,.024,d+.03,i.stoneMid,0,.092,0)),[[-c*.46,.022,d*.46,.24,.042,.18],[c*.44,.02,d*.44,.22,.036,.16],[-c*.45,.02,-d*.45,.2,.038,.16],[c*.45,.022,-d*.44,.22,.04,.18],[.08,.018,d*.51,.26,.03,.09]].forEach(([mt,Lt,qt,et,Q,bt],Ft)=>{l.add(Dt(`BasinMoss_${Ft}`,et,Q,bt,i.moss,mt,Lt,qt,{castShadow:!1,receiveShadow:!0,noOutline:!0}))}),l.add(Dt("BasinInnerFloor",f+.02,.05,p+.02,i.stoneDark,0,.125,0,{castShadow:!1,receiveShadow:!0,noOutline:!0}));const _=.34,m=.1+_*.5;l.add(Dt("BasinWallNorth",c,_,h,i.stoneMid,0,m,-.87*.5),Dt("BasinWallSouth",c,_,h,i.stoneMid,0,m,(d-h)*.5),Dt("BasinWallWest",h,_,p,i.stoneMid,-1.01*.5,m,0),Dt("BasinWallEast",h,_,p,i.stoneMid,(c-h)*.5,m,0));const u=.022,S=(mt,Lt,qt)=>{const et=Lt+qt*(u*.5);l.add(Dt(`${mt}_TopBar`,c-.16,.032,u,i.stoneLight,0,.4,et),Dt(`${mt}_BotBar`,c-.16,.032,u,i.stoneLight,0,.14,et),Dt(`${mt}_LeftBar`,.036,.24,u,i.stoneLight,-.4600000000000001,.27,et),Dt(`${mt}_RightBar`,.036,.24,u,i.stoneLight,c*.5-.1,.27,et),Dt(`${mt}_CenterMotif`,c*.44,.11,u*1.1,i.stoneStep,0,.27,et))};S("BasinReliefS",d*.5,1),S("BasinReliefN",-d*.5,-1);const v=(mt,Lt,qt)=>{const et=Lt+qt*(u*.5);l.add(Dt(`${mt}_TopBar`,u,.032,d-.16,i.stoneLight,et,.4,0),Dt(`${mt}_BotBar`,u,.032,d-.16,i.stoneLight,et,.14,0),Dt(`${mt}_FrontBar`,u,.24,.036,i.stoneLight,et,.27,d*.5-.1),Dt(`${mt}_BackBar`,u,.24,.036,i.stoneLight,et,.27,-.39),Dt(`${mt}_CenterMotif`,u*1.1,.11,d*.44,i.stoneStep,et,.27,0))};v("BasinReliefE",c*.5,1),v("BasinReliefW",-c*.5,-1);const y=.04,E=a-y*.5,b=.03,R=c+b*2,C=d+b*2,M=h+b+.01;l.add(Dt("BasinRimNorth",R,y,M,i.stoneLight,0,E,-.89*.5),Dt("BasinRimSouth",R,y,M,i.stoneLight,0,E,(C-M)*.5),Dt("BasinRimWest",M,y,p-.02,i.stoneLight,-1.0300000000000002*.5,E,0),Dt("BasinRimEast",M,y,p-.02,i.stoneLight,(R-M)*.5,E,0)),Oe(l,{threshold:28,color:F.outlineInk,opacity:.76});const w=Gr({color:1391958,glowColor:7006975,opacity:.87,flowSpeed:.35,isStream:!1}),I=new fe(f,p),B=new T(I,w);B.name="StoneBasinWaterSurface",B.rotation.x=-Math.PI/2,B.position.set(0,r,0),B.layers.set(Be.SOLID),B.userData.noOutline=!0,B.renderOrder=3,l.add(B);const O=[],U=3,j=Math.min(p*.46,n?n.rippleRadius:.42);for(let mt=0;mt<U;mt++){const Lt=new qi(.84,1,36),qt=new dn({color:mt===0?12515327:6022911,transparent:!0,opacity:.72,side:Re,depthWrite:!1,blending:Vi}),et=new T(Lt,qt);et.name=`BasinRippleRing_${mt}`,et.rotation.x=-Math.PI/2,et.position.set(0,r+.004+mt*.001,0),et.layers.set(Be.SOLID),et.userData.noOutline=!0,et.renderOrder=4,l.add(et),O.push({mesh:et,material:qt,phaseOffset:mt/U,maxRadius:j})}const $=new li(.032,16),rt=new dn({color:14679039,transparent:!0,opacity:.75,depthWrite:!1,blending:Vi}),H=new T($,rt);H.name="BasinDripSplashGlint",H.rotation.x=-Math.PI/2,H.position.set(0,r+.007,0),H.layers.set(Be.SOLID),H.userData.noOutline=!0,H.renderOrder=5,l.add(H),t.add(l);const _t=Ch("CourtyardSEBalustrade",1.24,3.12,1.24,4.02,Bt.courtyard,i,{height:.44,bays:2}),Tt=Ch("EastForecourtBalustrade",4.74,3.18,4.74,4.22,Bt.courtyard,i,{height:.44,bays:2});return t.add(_t,Tt),{group:t,basinWaterMat:w,rippleRings:O,splashMesh:H,splashMat:rt,basinInfo:{anchor:{...e},rimTopY:s+a,waterY:o,dripTargetId:n?n.id:"basin_center"}}}function v1({textures:i}={}){const t=new lt;t.name="BaseAndWater";const e={baseMetal:gt({color:2629924,shadeColor:1380632,shadeStrength:.7,wetness:.28,wetSpecColor:F.wetSpecWarm,roughness:.42}),baseReveal:gt({color:1974827,shadeColor:1053983,shadeStrength:.72,wetness:.22,roughness:.55}),copperTrim:gt({color:F.copperTrim,shadeColor:F.warmShade,shadeStrength:.58,wetness:.52,wetSpecColor:F.wetSpecWarm,roughness:.3}),copperTrimBright:gt({color:13732439,shadeColor:F.warmShade,shadeStrength:.48,wetness:.58,wetSpecColor:F.wetSpecWarm,roughness:.25}),stoneDark:gt({color:F.wetStoneDark,shadeColor:F.coolShade,shadeStrength:.68,wetness:.64,wetSpecColor:F.wetSpecCool,roughness:.42}),stoneTrim:gt({color:3359059,shadeColor:F.coolShade,shadeStrength:.64,wetness:.56,wetSpecColor:F.wetSpecCool,roughness:.44}),stoneMid:gt({color:F.wetStone,shadeColor:F.coolShade,shadeStrength:.62,wetness:.62,wetSpecColor:F.wetSpecCool,roughness:.4}),stoneCurb:gt({color:4543848,shadeColor:F.coolShade,shadeStrength:.6,wetness:.6,wetSpecColor:F.wetSpecCool,roughness:.38}),stoneLight:gt({color:F.wetStoneLight,shadeColor:F.coolShade,shadeStrength:.56,wetness:.66,wetSpecColor:F.wetSpecCool,roughness:.35}),stoneStep:gt({color:6057602,shadeColor:F.coolShade,shadeStrength:.55,wetness:.64,wetSpecColor:F.wetSpecCool,roughness:.36}),stonePlinthSide:gt({color:4938606,map:Dd((i==null?void 0:i.greyBrick)||null,2.5,.6),shadeColor:F.coolShade,shadeStrength:.62,wetness:.55,wetSpecColor:F.wetSpecCool,roughness:.46}),castIron:gt({color:2502974,shadeColor:1120550,shadeStrength:.72,wetness:.62,wetSpecColor:F.wetSpecCool,roughness:.36}),castIronWet:gt({color:3095885,shadeColor:1252652,shadeStrength:.68,wetness:.76,wetSpecColor:F.wetSpecCool,roughness:.28}),castIronHighlight:gt({color:4478570,shadeColor:1582390,shadeStrength:.6,wetness:.78,wetSpecColor:F.wetSpecCool,roughness:.24}),moss:gt({color:F.pineNeedle,shadeColor:F.foliageShade,shadeStrength:.66,wetness:.48,wetSpecColor:F.wetSpecCool,roughness:.62})},n=u1(e),o=f1(e,i),s=p1(e),r=g1(i),a=_1(e);t.add(n,o,s.group,r.group,a.group);const l=1.85;function c(p,g){var v,y,E,b;const _=Number.isFinite(p)?p:0;(y=(v=r.streetReflector.material)==null?void 0:v.uniforms)!=null&&y.uTime&&(r.streetReflector.material.uniforms.uTime.value=_),(b=(E=r.courtyardReflector.material)==null?void 0:E.uniforms)!=null&&b.uTime&&(r.courtyardReflector.material.uniforms.uTime.value=_);for(let R=0;R<s.streamMaterials.length;R++)s.streamMaterials[R].uniforms.uTime.value=_;a.basinWaterMat.uniforms.uTime.value=_;for(let R=0;R<a.rippleRings.length;R++){const C=a.rippleRings[R],M=(_/l+C.phaseOffset)%1,I=.035+(1-Math.pow(1-M,2.1))*(C.maxRadius-.035);C.mesh.scale.set(I,I,1);const B=Math.min(1,M/.09),O=Math.pow(Math.max(0,1-M),1.55);C.material.opacity=B*O*.82}const m=_/l%1,u=Math.exp(-m*14),S=.65+u*1.15;a.splashMesh.scale.set(S,S,1),a.splashMat.opacity=.16+u*.72}c(0);let d=0,h=0;t.traverse(p=>{var g;p.isMesh&&(d+=1),(g=p.userData)!=null&&g.isOutline&&(h+=1)});const f={module:"baseAndWater",baseBounds:{minX:vn.minX,maxX:vn.maxX,minZ:vn.minZ,maxZ:vn.maxZ,bottomY:vn.bottomY,topY:Bt.street,copperTrimY:vn.copperTrimY},reflectors:{street:{y:Bt.streetReflect,resolution:1024,cameraLayer:Be.SOLID},courtyard:{y:Bt.courtyardReflect,resolution:1024,cameraLayer:Be.SOLID}},waterSurfaces:{streamCount:s.streamMaterials.length,basinRipples:a.rippleRings.length,grateBarCount:s.grateBarCount},basin:a.basinInfo,manholeCover:{...Ht.manholeCover},meshCount:d,outlineCount:h};return{group:t,update:c,diagnostics:f}}function x1(i,t,e){return Math.max(t,Math.min(e,i))}function Ti(i,t,e){return i+(t-i)*e}function Hr(i,t,e){const n=x1((e-i)/(t-i),0,1);return n*n*(3-2*n)}function Ah(i){return .26*i+.74*(1-Math.pow(1-i,1.68))}function Rh(i,t){const e=Hr(.46,1,i),n=Hr(.3,1,t);return Math.pow(e,1.7)*Math.pow(n,1.55)}function Xo(i,t,e,{expectedUpY:n=1,uvScaleU:o=1,uvScaleV:s=1}={}){const r=i+1,a=t+1,l=new Float32Array(r*a*3),c=new Float32Array(r*a*2);let d=0,h=0;for(let j=0;j<a;j++){const $=j/t;for(let rt=0;rt<r;rt++){const H=rt/i*2-1,_t=e(H,$);l[d++]=_t[0],l[d++]=_t[1],l[d++]=_t[2],c[h++]=rt/i*o,c[h++]=$*s}}const f=Math.floor(i/2),p=Math.floor(t/2),g=p*r+f,_=(p+1)*r+f,m=(p+1)*r+(f+1),u=l[g*3];l[g*3+1];const S=l[g*3+2],v=l[_*3];l[_*3+1];const y=l[_*3+2],E=l[m*3];l[m*3+1];const b=l[m*3+2],R=v-u,C=y-S,M=E-u,w=b-S,B=(C*M-R*w)*n<0,O=[];for(let j=0;j<t;j++)for(let $=0;$<i;$++){const rt=j*r+$,H=(j+1)*r+$,_t=(j+1)*r+($+1),Tt=j*r+($+1);B?O.push(rt,_t,H,rt,Tt,_t):O.push(rt,H,_t,rt,_t,Tt)}const U=new ze;return U.setAttribute("position",new He(l,3)),U.setAttribute("uv",new He(c,2)),U.setIndex(O),U.computeVertexNormals(),U}function Go(i){let t=0,e=0;const n=i.map(h=>{const f=h.attributes.position;h.attributes.normal||h.computeVertexNormals();const p=h.index;return t+=f.count,e+=p?p.count:f.count,h}),o=new Float32Array(t*3),s=new Float32Array(t*3),r=new Float32Array(t*2),a=new Uint32Array(e);let l=0,c=0;for(const h of n){const f=h.attributes.position,p=h.attributes.normal,g=h.attributes.uv,_=f.count;if(o.set(f.array,l*3),s.set(p.array,l*3),g&&r.set(g.array,l*2),h.index){const m=h.index.array;for(let u=0;u<m.length;u++)a[c++]=m[u]+l}else for(let m=0;m<_;m++)a[c++]=l+m;l+=_,h.dispose()}const d=new ze;return d.setAttribute("position",new He(o,3)),d.setAttribute("normal",new He(s,3)),d.setAttribute("uv",new He(r,2)),d.setIndex(new He(a,1)),d}function Pr(i,{halfWidth:t=.042,height:e=.048,profileSteps:n=4}={}){const o=i.length,s=n+1,r=new Float32Array(o*s*3),a=new Float32Array(o*s*2),l=[],c=new L,d=new L(0,1,0),h=new L,f=new L,p=new L;for(let _=0;_<o;_++){const m=i[Math.max(0,_-1)],u=i[Math.min(o-1,_+1)];c.set(u[0]-m[0],u[1]-m[1],u[2]-m[2]).normalize(),h.crossVectors(d,c),h.lengthSq()<1e-6?h.set(1,0,0):h.normalize(),f.crossVectors(c,h).normalize(),f.y<0&&(f.negate(),h.negate());const S=_/(o-1);for(let v=0;v<s;v++){const y=v/n,E=Math.PI*(1-y),b=Math.cos(E)*t,R=Math.sin(E)*e;p.set(i[_][0],i[_][1],i[_][2]).addScaledVector(h,b).addScaledVector(f,R);const C=_*s+v;r[C*3]=p.x,r[C*3+1]=p.y,r[C*3+2]=p.z,a[C*2]=y,a[C*2+1]=S}}for(let _=0;_<o-1;_++)for(let m=0;m<n;m++){const u=_*s+m,S=(_+1)*s+m,v=(_+1)*s+(m+1),y=_*s+(m+1);l.push(u,S,v,u,v,y)}const g=new ze;return g.setAttribute("position",new He(r,3)),g.setAttribute("uv",new He(a,2)),g.setIndex(l),g.computeVertexNormals(),g}function Ph(i,t){const e=i.length,n=new Float32Array(e*2*3),o=new Float32Array(e*2*2),s=[];for(let a=0;a<e;a++){const[l,c,d]=i[a],h=a/(e-1),f=a*2,p=a*2+1;n[f*3]=l,n[f*3+1]=c,n[f*3+2]=d,o[f*2]=h,o[f*2+1]=1,n[p*3]=l,n[p*3+1]=c-t,n[p*3+2]=d,o[p*2]=h,o[p*2+1]=0}for(let a=0;a<e-1;a++){const l=a*2,c=a*2+1,d=(a+1)*2+1,h=(a+1)*2;s.push(l,c,d,l,d,h)}const r=new ze;return r.setAttribute("position",new He(n,3)),r.setAttribute("uv",new He(o,2)),r.setIndex(s),r.computeVertexNormals(),r}function Mt(i,t,e,n,{name:o="",uvScale:s=null,clampV:r=!1,castShadow:a=!0,receiveShadow:l=!0}={}){const c=new ft(i,t,e);if(s){const h=c.attributes.uv,f=c.attributes.normal;for(let p=0;p<h.count;p++){const g=Math.abs(f.getX(p)),_=Math.abs(f.getY(p)),m=h.getX(p),u=h.getY(p);g>.5?h.setXY(p,m*(e/s),r?u:u*(t/s)):_>.5?h.setXY(p,m*(i/s),r?u:u*(e/s)):h.setXY(p,m*(i/s),r?u:u*(t/s))}h.needsUpdate=!0}const d=new T(c,n);return o&&(d.name=o),d.castShadow=a,d.receiveShadow=l,d}function Ga({name:i="ChineseRoof",ridgeHalfXNeg:t,ridgeHalfXPos:e,eaveHalfXNeg:n,eaveHalfXPos:o,eaveHalfZPos:s,eaveHalfZNeg:r,eaveY:a,ridgeY:l,uplift:c=.34,cornerFlare:d=.24,deckThickness:h=.085,tileSpacing:f=.24,rafterSpacing:p=.44,includeDougong:g=!0,dougongCountX:_=5,posZMaxV:m=null,negZMaxV:u=null,materials:S}){const v=new lt;v.name=i;const y=l-a,E=22,b=12,R=14,C=(G,at,ht)=>{const ut=G>0?m:u,D=ut?ht*ut(at):ht,wt=Math.abs(at),q=Rh(wt,D),tt=-Ti(t,n,D)-d*Math.pow(D,2.1),J=Ti(e,o,D)+d*Math.pow(D,2.1),St=Ti(tt,J,(at+1)*.5),W=G>0?s:r,A=D*W+d*.62*Math.pow(wt,2.1)*Math.pow(D,2),x=G*A,N=l-y*Ah(D)+c*q;return[St,N,x]},M=(G,at,ht)=>{const ut=at>=0?m:u,D=ut?ut(G):1,wt=ht*Ti(1,D,Hr(.15,.95,Math.abs(at))),q=Math.abs(at),tt=Rh(q,wt),J=G<0?t:e,St=G<0?n:o,W=Ti(J,St,wt)+d*Math.pow(q,2.1)*Math.pow(wt,2.1),A=G*W,x=at>=0?s:r,N=at*(wt*x+d*.62*Math.pow(wt,2)),V=l-y*Ah(wt)+c*tt;return[A,V,N]},w=[],I=[],B=[],O=[],U=[],j=n+o,$=r+s;for(const G of[1,-1]){const at=G>0?s:r,ht=Math.max(2,Math.round(j/1.45)),ut=Math.max(1.5,at/1.35);w.push(Xo(E,b,(q,tt)=>C(G,q,tt),{expectedUpY:1,uvScaleU:ht,uvScaleV:ut})),I.push(Xo(E,b,(q,tt)=>{const J=C(G,q,tt);return[J[0],J[1]-h,J[2]]},{expectedUpY:-1,uvScaleU:ht,uvScaleV:ut}));const D=[];for(let q=0;q<=E;q++){const tt=q/E*2-1;D.push(C(G,tt,1))}B.push(Ph(D,h));const wt=Math.max(8,Math.round(j/f));for(let q=1;q<wt;q++){const tt=q/wt*2-1,J=[],St=8;for(let A=0;A<=St;A++){const x=A/St,N=C(G,tt,x);J.push([N[0],N[1]+.008,N[2]])}O.push(Pr(J,{halfWidth:.036,height:.044,profileSteps:3}));const W=G>0?m:u;if(!W||W(tt)>.96){const A=J[J.length-1];U.push({pos:A,rotY:G>0?0:Math.PI})}}}for(const G of[-1,1]){const at=G<0?t:e,ht=G<0?n:o;if(ht-at<.08)continue;const ut=Math.max(2,Math.round($/1.45)),D=Math.max(1.2,(ht-at)/1.35);w.push(Xo(R,b,(tt,J)=>M(G,tt,J),{expectedUpY:1,uvScaleU:ut,uvScaleV:D})),I.push(Xo(R,b,(tt,J)=>{const St=M(G,tt,J);return[St[0],St[1]-h,St[2]]},{expectedUpY:-1,uvScaleU:ut,uvScaleV:D}));const wt=[];for(let tt=0;tt<=R;tt++){const J=tt/R*2-1;wt.push(M(G,J,1))}B.push(Ph(wt,h));const q=Math.max(5,Math.round($/(f*1.15)));for(let tt=1;tt<q;tt++){const J=tt/q*2-1,St=[],W=7;for(let x=0;x<=W;x++){const N=x/W,V=M(G,J,N);St.push([V[0],V[1]+.008,V[2]])}O.push(Pr(St,{halfWidth:.034,height:.042,profileSteps:3}));const A=St[St.length-1];U.push({pos:A,rotY:G>0?Math.PI*.5:-Math.PI*.5})}}const rt=new T(Go(w),S.roofDeck);rt.name=`${i}_deck`,rt.castShadow=!0,rt.receiveShadow=!0,v.add(rt);const H=new T(Go(I),S.roofSoffit);H.name=`${i}_soffit`,H.castShadow=!1,H.receiveShadow=!0,v.add(H);const _t=new T(Go(B),S.roofFascia);_t.name=`${i}_fascia`,_t.castShadow=!0,_t.receiveShadow=!0,v.add(_t);const Tt=new T(Go(O),S.roofRibs);if(Tt.name=`${i}_tileRibs`,Tt.castShadow=!0,Tt.receiveShadow=!0,Tt.userData.noOutline=!0,v.add(Tt),U.length>0){const G=new Rt(.042,.042,.03,7);G.rotateX(Math.PI*.5);const at=new ls(G,S.roofTrim,U.length);at.name=`${i}_wadang`,at.userData.noOutline=!0;const ht=new Ke;for(let ut=0;ut<U.length;ut++){const{pos:D,rotY:wt}=U[ut];ht.position.set(D[0],D[1]-.012,D[2]),ht.rotation.set(0,wt,0),ht.updateMatrix(),at.setMatrixAt(ut,ht.matrix)}at.instanceMatrix.needsUpdate=!0,v.add(at)}const mt=t+e+.14,Lt=(e-t)*.5,qt=new lt;qt.name=`${i}_ridges`;const et=Mt(mt,.15,.17,S.roofRidge,{name:`${i}_mainRidge`});et.position.set(Lt,l+.06,0),qt.add(et);const Q=Mt(mt+.06,.055,.21,S.roofTrim,{name:`${i}_mainRidgeCap`});Q.position.set(Lt,l+.155,0),qt.add(Q);for(const G of[-1,1]){const at=G<0?-t:e,ht=new lt;ht.name=`${i}_finial_${G<0?"neg":"pos"}`,ht.position.set(at,l+.14,0);const ut=Mt(.16,.22,.16,S.roofRidge);ut.position.set(G*.04,.08,0),ut.rotation.z=-G*.18,ht.add(ut);const D=Mt(.11,.18,.11,S.roofTrim);D.position.set(G*.11,.22,0),D.rotation.z=-G*.52,ht.add(D);const wt=Mt(.06,.11,.08,S.roofTrim);wt.position.set(G*.15,.31,0),wt.rotation.z=-G*.85,ht.add(wt),qt.add(ht)}const bt=[];for(const G of[1,-1])for(const at of[-1,1]){const ht=G>0?m:u,ut=ht?ht(at):1,D=[],wt=12;for(let q=0;q<=wt;q++){const tt=q/wt*ut,J=C(G,at,tt);D.push([J[0],J[1]+.032,J[2]])}if(bt.push(Pr(D,{halfWidth:.068,height:.078,profileSteps:4})),ut>.95){const q=D[D.length-1],tt=D[D.length-2],J=q[0]-tt[0],St=q[2]-tt[2],W=Math.atan2(J,St),A=new lt;A.position.set(q[0],q[1]+.03,q[2]),A.rotation.y=W;const x=Mt(.075,.14,.12,S.roofRidge);x.position.set(0,.06,.03),x.rotation.x=-.58,A.add(x);const N=Mt(.048,.11,.065,S.roofTrim);N.position.set(0,.16,.08),N.rotation.x=-.35,A.add(N),qt.add(A)}}const Ft=new T(Go(bt),S.roofRidge);Ft.name=`${i}_hipRidges`,Ft.castShadow=!0,Ft.receiveShadow=!0,qt.add(Ft),v.add(qt);const z=new lt;z.name=`${i}_eaveWoodwork`;const st=[];for(const G of[1,-1]){const at=G>0?m:u,ht=Math.max(6,Math.round(j/p));for(let ut=1;ut<ht;ut++){const D=ut/ht*2-1;if(at&&at(D)<.92)continue;const wt=C(G,D,.72),q=C(G,D,.99),tt=new L((wt[0]+q[0])*.5,(wt[1]+q[1])*.5-h-.032,(wt[2]+q[2])*.5),J=new L(q[0]-wt[0],q[1]-wt[1],q[2]-wt[2]),St=J.length(),W=new pi().setFromUnitVectors(new L(0,0,1),J.clone().normalize());st.push({pos:tt,quat:W,len:St})}}if(st.length>0){const G=new ft(.052,.055,1),at=new ls(G,S.darkWood,st.length);at.name=`${i}_rafters`,at.userData.noOutline=!0;const ht=new Ce,ut=new L;for(let D=0;D<st.length;D++){const wt=st[D];ut.set(1,1,wt.len),ht.compose(wt.pos,wt.quat,ut),at.setMatrixAt(D,ht)}at.instanceMatrix.needsUpdate=!0,z.add(at)}if(g&&_>=2)for(const G of[1,-1]){const at=G>0?m:u;for(let ht=0;ht<_;ht++){const ut=Ti(-.76,.76,ht/(_-1));if(at&&at(ut)<.92)continue;const D=C(G,ut,.8),wt=new lt;wt.position.set(D[0],a-.14,D[2]-G*.04);const q=Mt(.18,.075,.18,S.warmWood);wt.add(q);const tt=Mt(.32,.06,.12,S.darkWood);tt.position.set(0,.06,G*.05),wt.add(tt);const J=Mt(.42,.055,.14,S.warmWood);J.position.set(0,.115,G*.12),wt.add(J);const St=Mt(.1,.06,.34,S.darkWood);St.position.set(0,.085,G*.11),wt.add(St),z.add(wt)}}return v.add(z),v}function Mr({width:i,height:t,thickness:e=.07,woodMat:n,accentWoodMat:o,glassMat:s,rainStreakMat:r=null,rainStreakOffsetZ:a=.045}){const l=new lt,c=.065,d=Mt(i,c,e,n);d.position.set(0,t*.5-c*.5,0),l.add(d);const h=Mt(i,c,e,n);h.position.set(0,-t*.5+c*.5,0),l.add(h);const f=Mt(c,t-c*2,e,n);f.position.set(-i*.5+c*.5,0,0),l.add(f);const p=Mt(c,t-c*2,e,n);p.position.set(i*.5-c*.5,0,0),l.add(p);const g=.18,_=.028,m=i-c*2,u=t-c*2;for(const v of[-1,1]){const y=v*(m*.5-g),E=Mt(_,u,e*.62,o);E.position.set(y,0,0),l.add(E)}for(const v of[-1,1]){const y=v*(u*.5-g),E=Mt(m,_,e*.62,o);E.position.set(0,y,0),l.add(E)}for(const v of[-1,1])for(const y of[-1,1]){const E=v*(m*.5-g*.5),b=y*(u*.5-g*.5),R=Mt(g*.72,_*.85,e*.55,o);R.position.set(E,b,0),l.add(R);const C=Mt(_*.85,g*.72,e*.55,o);C.position.set(E,b,0),l.add(C)}const S=new T(new fe(m,u),s);if(S.name="WindowGlass",S.userData.noOutline=!0,S.castShadow=!1,S.receiveShadow=!1,l.add(S),r){const v=new T(new fe(m*.96,u*.96),r);v.name="WindowRainStreaks",v.position.z=a,v.userData.noOutline=!0,v.castShadow=!1,v.receiveShadow=!1,v.renderOrder=2,l.add(v)}return l}function Dh({width:i,height:t,depth:e=.28,style:n="octagon",stoneMat:o,woodMat:s}){const r=new lt,a=.055,l=e+.03,c=Mt(i+.06,a,l,o);c.position.set(0,t*.5-a*.35,0),r.add(c);const d=Mt(i+.06,a,l,o);d.position.set(0,-t*.5+a*.35,0),r.add(d);for(const g of[-1,1]){const _=Mt(a,t,l,o);_.position.set(g*(i*.5-a*.35),0,0),r.add(_)}const h=Math.min(i,t)*.34;for(const g of[-1,1])for(const _ of[-1,1]){const m=Mt(h,.045,e*.72,o);m.position.set(g*(i*.5-h*.42),_*(t*.5-h*.42),0),m.rotation.z=-g*_*(Math.PI*.25),r.add(m)}const f=.024,p=.045;if(n==="begonia"){const g=Mt(i-.1,f,p,s);r.add(g);const _=Mt(f,t-.1,p,s);r.add(_);const m=i*.28,u=t*.3,S=Math.hypot(m,u),v=Math.atan2(u,m),y=[[m*.5,u*.5,-v],[-m*.5,u*.5,v],[-m*.5,-u*.5,-v],[m*.5,-u*.5,v]];for(const[E,b,R]of y){const C=Mt(S,f,p,s);C.position.set(E,b,0),C.rotation.z=R,r.add(C)}}else{const g=Math.min(i,t)*.27;for(let _=0;_<8;_++){const m=_/8*Math.PI*2+Math.PI/8,u=(_+1)/8*Math.PI*2+Math.PI/8,S=Math.cos(m)*g*1.18,v=Math.sin(m)*g,y=Math.cos(u)*g*1.18,E=Math.sin(u)*g,b=Math.hypot(y-S,E-v)+.015,R=Mt(b,f,p,s);R.position.set((S+y)*.5,(v+E)*.5,0),R.rotation.z=Math.atan2(E-v,y-S),r.add(R)}for(const _ of[0,Math.PI*.5,Math.PI,Math.PI*1.5]){const m=Math.abs(Math.cos(_))>.5,u=m?i*.5-g*1.15-.04:t*.5-g-.04,S=(m?g*1.15:g)+u*.5,v=Mt(m?u:f,m?f:u,p,s);v.position.set(Math.cos(_)*S,Math.sin(_)*S,0),r.add(v)}}return r}function Cs(i,t,e){const n=new lt,o=Mt(.34,.075,.075,t);o.position.set(i*.17,-.038,0),n.add(o);const s=Mt(.22,.065,.062,e);s.position.set(i*.11,-.105,0),n.add(s);const r=Mt(.11,.065,.055,t);return r.position.set(i*.055,-.165,0),n.add(r),n}function As(i,t,e,n){const o=new lt,s=new T(new Rt(t*1.38,t*1.58,.12,8),n);s.position.y=.06,s.castShadow=!0,s.receiveShadow=!0,o.add(s);const r=i-.12,a=new T(new Rt(t*.94,t,r,10),e);return a.position.y=.12+r*.5,a.castShadow=!0,a.receiveShadow=!0,o.add(a),o}function Lh({width:i,dropHeight:t=.52,bambooMat:e,cordMat:n}){const o=new lt;o.name="BambooBlindPivot",o.rotation.order="YXZ";const s=new T(new Rt(.018,.018,i+.06,8),n);s.rotation.z=Math.PI*.5,o.add(s);const r=Math.max(8,Math.round(t/.036)),a=new Rt(.008,.008,i,6);a.rotateZ(Math.PI*.5);const l=new ls(a,e,r);l.userData.noOutline=!0;const c=new Ke;for(let h=0;h<r;h++){const f=-.024-h/(r-1)*(t-.06);c.position.set(0,f,0),c.updateMatrix(),l.setMatrixAt(h,c.matrix)}l.instanceMatrix.needsUpdate=!0,o.add(l);const d=new T(new Rt(.046,.046,i+.02,12),e);d.rotation.z=Math.PI*.5,d.position.set(0,-t,.018),d.castShadow=!0,d.receiveShadow=!0,o.add(d);for(const h of[-1,1]){const f=h*i*.34,p=Mt(.018,t+.04,.024,n);p.position.set(f,-t*.5,.015),o.add(p);const g=new T(new We(.052,.009,6,12),n);g.rotation.y=Math.PI*.5,g.position.set(f,-t,.018),g.userData.noOutline=!0,o.add(g)}return o}function Ih({width:i,depth:t,dropY:e=.34,roofMat:n,trimMat:o,woodMat:s,darkWoodMat:r}){const a=new lt;a.name="ShopAwning";const l=10,c=5,d=(E,b)=>{const R=E*(i*.5),C=b*t,M=.32*b+.68*(1-Math.pow(1-b,1.55)),w=-e*M;return[R,w,C]},h=Xo(l,c,d,{expectedUpY:1,uvScaleU:Math.max(1.5,i/1.2),uvScaleV:Math.max(.8,t/1)}),f=new T(h,n);f.castShadow=!0,f.receiveShadow=!0,a.add(f);const p=Xo(l,c,(E,b)=>{const R=d(E,b);return[R[0],R[1]-.048,R[2]]},{expectedUpY:-1}),g=new T(p,r);a.add(g);const _=[],m=Math.max(5,Math.round(i/.24));for(let E=1;E<m;E++){const b=E/m*2-1,R=[];for(let C=0;C<=5;C++){const M=d(b,C/5);R.push([M[0],M[1]+.005,M[2]])}_.push(Pr(R,{halfWidth:.028,height:.032,profileSteps:3}))}const u=new T(Go(_),o);u.userData.noOutline=!0,a.add(u);const S=Mt(i+.06,.075,.07,r);S.position.set(0,-.02,.02),a.add(S);const v=Mt(i+.04,.065,.055,s);v.position.set(0,-e-.025,t),a.add(v);const y=i>2.8?[-i*.42,0,i*.42]:[-i*.38,i*.38];for(const E of y){const b=Mt(.06,.06,t*.88,s);b.position.set(E,-e-.04,t*.44),a.add(b);const R=Math.hypot(t*.72,.48),C=Mt(.055,.055,R,r);C.position.set(E,-e-.27,t*.36),C.rotation.x=Math.atan2(.48,t*.72),a.add(C)}return a}function Rs(i,t,e,n,o){const s=new lt;s.name="MossCluster",s.userData.noOutline=!0;let r=i>>>0;const a=()=>{r=r+1831565813>>>0;let c=Math.imul(r^r>>>15,1|r);return c=c+Math.imul(c^c>>>7,61|c)^c,((c^c>>>14)>>>0)/4294967296},l=new fo(.11,0);for(let c=0;c<t;c++){const d=o[c%o.length],h=new T(l,d),f=.75+a()*.95,p=.32+a()*.38,g=.65+a()*.85;h.scale.set(f,p,g),h.position.set((a()-.5)*e,.03+p*.045,(a()-.5)*n),h.rotation.set(a()*.3,a()*Math.PI*2,a()*.3),h.castShadow=!1,h.receiveShadow=!0,h.userData.noOutline=!0,s.add(h)}return s}function Ps(i,t,e,n){const o=new lt,s=t+.22,r=Mt(i+.08,.055,t+.09,n);r.position.y=.028,o.add(r);const a=s*.54;for(const c of[-1,1]){const d=Mt(i+.1,.055,a,e,{uvScale:.9});d.position.set(0,.088,c*(s*.24)),d.rotation.x=c*.34,o.add(d)}const l=Mt(i+.12,.068,.095,n);return l.position.y=.145,o.add(l),o}function S1({textures:i={}}={}){const t=new lt;t.name="ArchitectureRoot";const e={roofDeck:gt({color:16777215,map:i.roofTile||null,gradientSteps:4,shadeColor:F.roofDeep,shadeStrength:.72,wetness:.85,wetSpecColor:F.wetSpecCool,roughness:.22}),roofRibs:gt({color:F.roofMain,gradientSteps:3,shadeColor:F.roofDeep,shadeStrength:.75,wetness:.88,wetSpecColor:F.wetSpecCool,roughness:.18}),roofRidge:gt({color:F.roofMid,gradientSteps:3,shadeColor:F.roofDeep,shadeStrength:.76,wetness:.78,wetSpecColor:F.wetSpecCool,roughness:.28}),roofTrim:gt({color:F.roofHighlight,gradientSteps:3,shadeColor:F.roofMid,shadeStrength:.65,wetness:.82,wetSpecColor:F.wetSpecCool,roughness:.24}),roofSoffit:gt({color:F.darkWood,gradientSteps:3,shadeColor:F.warmShade,shadeStrength:.7,wetness:.12,wetSpecColor:F.wetSpecWarm,roughness:.75}),roofFascia:gt({color:F.roofDeep,gradientSteps:3,shadeColor:F.outlineInk,shadeStrength:.72,wetness:.65,wetSpecColor:F.wetSpecCool,side:Re}),plaster:gt({color:16777215,map:i.plasterWall||null,gradientSteps:3,shadeColor:F.coolShade,shadeStrength:.64,wetness:.34,wetSpecColor:F.wetSpecCool,roughness:.62}),greyBrick:gt({color:16777215,map:i.greyBrick||null,gradientSteps:3,shadeColor:F.coolShade,shadeStrength:.68,wetness:.45,wetSpecColor:F.wetSpecCool,roughness:.56}),wetStone:gt({color:F.wetStone,map:i.stonePaving||null,gradientSteps:3,shadeColor:F.coolShade,shadeStrength:.66,wetness:.62,wetSpecColor:F.wetSpecCool,roughness:.38}),warmWood:gt({color:16777215,map:i.warmWood||null,gradientSteps:3,shadeColor:F.warmShade,shadeStrength:.6,wetness:.24,wetSpecColor:F.wetSpecWarm,roughness:.52}),warmWoodFloor:gt({color:F.lightWood,map:i.warmWood||null,gradientSteps:3,shadeColor:F.warmShade,shadeStrength:.52,wetness:.28,wetSpecColor:F.wetSpecWarm,roughness:.44}),darkWood:gt({color:F.darkWood,gradientSteps:3,shadeColor:F.warmShade,shadeStrength:.72,wetness:.36,wetSpecColor:F.wetSpecWarm,roughness:.55}),lacquerRed:gt({color:8006434,gradientSteps:3,shadeColor:F.warmShade,shadeStrength:.68,wetness:.52,wetSpecColor:F.wetSpecWarm,roughness:.32}),copper:gt({color:F.copperTrim,gradientSteps:3,shadeColor:F.warmShade,shadeStrength:.55,wetness:.74,wetSpecColor:F.wetSpecWarm,roughness:.22}),goldTrim:gt({color:F.warmGold,emissive:F.warmGold,emissiveIntensity:.24,gradientSteps:3,shadeColor:F.warmShade,shadeStrength:.45,wetness:.68,wetSpecColor:F.wetSpecWarm}),plaqueFace:gt({color:16777215,map:i.plaqueTingYu||null,emissive:16762478,emissiveMap:i.plaqueTingYu||null,emissiveIntensity:.75,gradientSteps:3,shadeColor:F.warmShade,shadeStrength:.35,wetness:.48,wetSpecColor:F.wetSpecWarm}),bamboo:gt({color:10190926,gradientSteps:3,shadeColor:F.warmShade,shadeStrength:.6,wetness:.28,wetSpecColor:F.wetSpecWarm,roughness:.58}),windowGlass:gt({color:10475760,emissive:F.warmAmber,emissiveIntensity:.08,transparent:!0,opacity:.16,depthWrite:!1,side:Re,wetness:.85,wetSpecColor:F.wetSpecCool,roughness:.12}),mossDark:gt({color:F.pineNeedle,gradientSteps:3,shadeColor:F.foliageShade,shadeStrength:.7,wetness:.42,wetSpecColor:F.wetSpecCool}),mossLight:gt({color:F.bambooGreen,gradientSteps:3,shadeColor:F.foliageShade,shadeStrength:.66,wetness:.38,wetSpecColor:F.wetSpecCool})},n=[],o=(Yt={})=>{const Wt=h1(Yt);return n.push(Wt),Wt},s=o({color:12774655,opacity:.42,speed:.78}),r=o({color:11198463,opacity:.36,speed:1.05}),a=[],l=Jt.mainHall,c=new lt;c.name="MainHall_TingYuChaLiao";const d=Mt(l.width+.08,.32,l.depth+.08,e.greyBrick,{name:"MainHall_Plinth",uvScale:1.5});d.position.set(l.centerX,.16,l.centerZ),c.add(d);const h=Mt(l.width-.04,.08,l.depth-.04,e.warmWoodFloor,{name:"MainHall_Floor",uvScale:1.6});h.position.set(l.centerX,l.floorY-.04,l.centerZ),c.add(h);const f=Mt(3.15,.11,.44,e.wetStone,{name:"MainHall_StepLower",uvScale:1.2});f.position.set(l.centerX,Bt.courtyard+.055,l.maxZ+.22),c.add(f);const p=Mt(3.05,.11,.24,e.wetStone,{name:"MainHall_StepUpper",uvScale:1.2});p.position.set(l.centerX,Bt.courtyard+.165,l.maxZ+.11),c.add(p);const g=Mt(l.width-.12,.82,.22,e.greyBrick,{name:"MainHall_BackDado",uvScale:1.4});g.position.set(l.centerX,l.floorY+.41,l.minZ+.11),c.add(g);const _=Mt(l.width-.12,2.04,.2,e.plaster,{name:"MainHall_BackPlaster",uvScale:2.2,clampV:!0});_.position.set(l.centerX,l.floorY+.82+1.02,l.minZ+.11),c.add(_);const m=Mt(l.width-.36,.78,.05,e.warmWood,{name:"MainHall_InteriorBackPanel",uvScale:1.5});m.position.set(l.centerX,l.floorY+.39,l.minZ+.235),c.add(m);const u=new lt;u.name="MainHall_MatouWall";const S=l.minX-.04,v=.26,y=Mt(v+.04,.72,l.depth+.46,e.greyBrick,{name:"Matou_BrickBase",uvScale:1.4});y.position.set(S,.36,l.centerZ),u.add(y);const E=[["CenterTier",-5.18,-3.22,l.matouWallMaxY-.16],["NorthMidTier",-6.12,-5.16,4.54],["SouthMidTier",-3.24,-2.28,4.54],["NorthOuterTier",-6.96,-6.1,3.84],["SouthOuterTier",-2.3,-1.44,3.84]];for(const[Yt,Wt,te,he]of E){const Ee=te-Wt,we=(Wt+te)*.5,An=he-.72,ii=Mt(v,An,Ee,e.plaster,{name:`Matou_${Yt}`,uvScale:2,clampV:!0});ii.position.set(S,.72+An*.5,we),u.add(ii);const $i=Ps(Ee+.06,v+.06,e.roofDeck,e.roofRidge);$i.rotation.y=Math.PI*.5,$i.position.set(S,he-.01,we),u.add($i);for(const vi of[-1,1]){const Ki=vi>0?te:Wt,Ji=Mt(.1,.11,.14,e.roofTrim);Ji.position.set(S,he+.16,Ki+vi*.04),Ji.rotation.x=vi*.48,u.add(Ji)}}const b=Rs(101,12,.24,5.2,[e.mossDark,e.mossLight]);b.position.set(S-.16,0,l.centerZ),u.add(b),c.add(u);const R=l.maxZ-.06,C=[-6.22,-3.95,-.85,1.46],M=l.eaveY-l.floorY;for(let Yt=0;Yt<C.length;Yt++){const Wt=C[Yt],te=As(M,.092,e.darkWood,e.wetStone);if(te.name=`MainHall_FrontCol_${Yt}`,te.position.set(Wt,l.floorY,R),c.add(te),Yt<C.length-1){const we=Cs(1,e.warmWood,e.darkWood);we.position.set(Wt+.08,l.eaveY-.36,R),c.add(we)}if(Yt>0){const we=Cs(-1,e.warmWood,e.darkWood);we.position.set(Wt-.08,l.eaveY-.36,R),c.add(we)}const he=As(M,.088,e.darkWood,e.wetStone);he.name=`MainHall_BackCol_${Yt}`,he.position.set(Wt,l.floorY,l.minZ+.26),c.add(he);const Ee=Mt(.14,.18,l.depth-.42,e.darkWood);Ee.position.set(Wt,l.eaveY-.16,l.centerZ),c.add(Ee)}const w=Mt(l.width-.26,.16,.16,e.darkWood,{name:"MainHall_FrontEaveBeam"});w.position.set(l.centerX,l.eaveY-.09,R),c.add(w);const I=Mt(l.width-.26,.09,.12,e.warmWood,{name:"MainHall_FrontTransomBeam"});I.position.set(l.centerX,l.eaveY-.4,R),c.add(I);for(let Yt=0;Yt<3;Yt++){const Wt=C[Yt]+.11,te=C[Yt+1]-.11,he=te-Wt,Ee=Math.max(5,Math.round(he/.26));for(let we=1;we<Ee;we++){const An=Ti(Wt,te,we/Ee),ii=Mt(.026,.21,.045,e.warmWood);ii.position.set(An,l.eaveY-.25,R),c.add(ii)}}const B=Mt(2.96,.045,.16,e.darkWood);B.position.set(l.centerX,l.floorY+.022,R),c.add(B);const O=[{name:"WestBay",x0:C[0]+.09,x1:C[1]-.09},{name:"EastBay",x0:C[2]+.09,x1:C[3]-.09}];for(const Yt of O){const Wt=Yt.x1-Yt.x0,te=(Yt.x0+Yt.x1)*.5,he=.52,Ee=Mt(Wt,he*.55,.16,e.greyBrick,{uvScale:1.2});Ee.position.set(te,l.floorY+he*.275,R),c.add(Ee);const we=Mt(Wt,he*.45,.17,e.warmWood,{uvScale:1.2});we.position.set(te,l.floorY+he*.775,R),c.add(we);const An=Mt(Wt+.04,.05,.22,e.darkWood);An.position.set(te,l.floorY+he+.025,R),c.add(An);const ii=l.floorY+he+.05,vi=l.eaveY-.45-ii,Ki=Mr({width:Wt-.02,height:vi,thickness:.075,woodMat:e.darkWood,accentWoodMat:e.warmWood,glassMat:e.windowGlass,rainStreakMat:s,rainStreakOffsetZ:.048});Ki.name=`MainHall_${Yt.name}_Window`,Ki.position.set(te,ii+vi*.5,R),c.add(Ki)}const U=new lt;U.name="Plaque_TingYuChaLiao",U.position.set(Ht.plaqueTingYu.x,Ht.plaqueTingYu.y,Ht.plaqueTingYu.z),U.rotation.x=.13;const j=1.82,$=.5,rt=.08,H=Mt(j,$,rt,e.darkWood,{name:"Plaque_BackBoard"});U.add(H);const _t=.045,Tt=Mt(j+.06,_t,rt+.03,e.goldTrim);Tt.position.set(0,$*.5,.01),U.add(Tt);const mt=Mt(j+.06,_t,rt+.03,e.goldTrim);mt.position.set(0,-$*.5,.01),U.add(mt);for(const Yt of[-1,1]){const Wt=Mt(_t,$+.04,rt+.03,e.goldTrim);Wt.position.set(Yt*(j*.5),0,.01),U.add(Wt)}const Lt=new T(new fe(j-.08,$-.08),e.plaqueFace);Lt.name="Plaque_CalligraphyFace",Lt.position.z=rt*.5+.008,Lt.userData.noOutline=!0,U.add(Lt);for(const Yt of[-1,1]){const Wt=Mt(.05,.05,.22,e.darkWood);Wt.position.set(Yt*.62,.04,-.14),U.add(Wt)}c.add(U);const qt=Ga({name:"MainHall_Roof",ridgeHalfXNeg:3.74,ridgeHalfXPos:3.7,eaveHalfXNeg:3.92,eaveHalfXPos:4.72,eaveHalfZPos:3.22,eaveHalfZNeg:2.92,eaveY:l.eaveY,ridgeY:l.ridgeY,uplift:.38,cornerFlare:.26,deckThickness:.09,tileSpacing:.25,rafterSpacing:.44,includeDougong:!0,dougongCountX:6,materials:e});qt.position.set(l.centerX,0,l.centerZ),c.add(qt);const et=new T(new fe(7.9,.46),r);et.name="MainHall_EaveRainStreaks",et.position.set(-2.25,l.eaveY-.24,l.maxZ+.62),et.userData.noOutline=!0,et.renderOrder=2,c.add(et),t.add(c);const Q=Jt.eastWing,bt=new lt;bt.name="EastWing_TeaShop";const Ft=Mt(Q.width+.08,.32,Q.depth+.08,e.greyBrick,{name:"EastWing_Plinth",uvScale:1.5});Ft.position.set(Q.centerX,.16,Q.centerZ),bt.add(Ft);const z=Mt(Q.width-.04,.08,Q.depth-.04,e.warmWoodFloor,{name:"EastWing_Floor",uvScale:1.6});z.position.set(Q.centerX,Q.floorY-.04,Q.centerZ),bt.add(z);const st=Mt(.38,.12,2.05,e.wetStone,{name:"EastWing_CourtyardStep",uvScale:1.1});st.position.set(Q.minX-.19,Bt.courtyard+.06,1.82),bt.add(st);const G=Mt(Q.width-.1,.84,.22,e.greyBrick,{uvScale:1.4});G.position.set(Q.centerX,Q.floorY+.42,Q.minZ+.11),bt.add(G);const at=Mt(Q.width-.1,1.8,.2,e.plaster,{uvScale:2,clampV:!0});at.position.set(Q.centerX,Q.floorY+.84+.9,Q.minZ+.11),bt.add(at);const ht=Q.eaveY-Q.floorY,ut=Q.minX+.08,D=Q.maxX-.08,wt=[-5.66,-1.66,.72,2.9];for(let Yt=0;Yt<wt.length;Yt++){const Wt=wt[Yt];if(Wt>=-1.7){const Ee=As(ht,.088,e.darkWood,e.wetStone);Ee.name=`EastWing_WestCol_${Yt}`,Ee.position.set(ut,Q.floorY,Wt),bt.add(Ee)}const te=As(ht,.088,e.darkWood,e.wetStone);te.name=`EastWing_EastCol_${Yt}`,te.position.set(D,Q.floorY,Wt),bt.add(te);const he=Mt(Q.width-.18,.16,.13,e.darkWood);he.position.set(Q.centerX,Q.eaveY-.14,Wt),bt.add(he)}const q=Mt(.14,.15,4.72,e.darkWood);q.position.set(ut,Q.eaveY-.08,.62),bt.add(q);const tt=Mt(.1,.08,4.58,e.warmWood);tt.position.set(ut,Q.eaveY-.36,.62),bt.add(tt);const J=16;for(let Yt=1;Yt<J;Yt++){const Wt=Ti(-1.55,2.8,Yt/J);if(Math.abs(Wt-.72)<.16)continue;const te=Mt(.04,.19,.026,e.warmWood);te.position.set(ut,Q.eaveY-.22,Wt),bt.add(te)}for(const[Yt,Wt]of[[-1.56,1],[.62,-1],[.82,1],[2.8,-1]]){const te=Cs(Wt,e.warmWood,e.darkWood);te.rotation.y=Math.PI*.5,te.position.set(ut,Q.eaveY-.32,Yt),bt.add(te)}const St=ut+.03,W=Mt(.11,.055,2.38,e.darkWood);W.position.set(St,Q.eaveY-.41,-.45),bt.add(W);const A=Mt(.11,.04,2.38,e.darkWood);A.position.set(St,Q.floorY+.02,-.45),bt.add(A);const x=Q.eaveY-.44-(Q.floorY+.04),N=Mr({width:.8,height:x,thickness:.052,woodMat:e.darkWood,accentWoodMat:e.warmWood,glassMat:e.windowGlass,rainStreakMat:s,rainStreakOffsetZ:.038});N.name="EastWing_FixedLatticePanel",N.rotation.y=-Math.PI*.5,N.position.set(St-.02,Q.floorY+.04+x*.5,-1.16),bt.add(N);const V=-.22,K=new lt;K.name="EastWing_SlidingLatticeDoor",K.position.set(St+.03,Q.floorY+.04+x*.5,V);const Z=1.06,xt=.52,yt=x-xt,Ct=Mt(.055,xt,Z,e.warmWood,{uvScale:1});Ct.position.set(0,-x*.5+xt*.5,0),K.add(Ct);const Kt=Mr({width:Z,height:yt,thickness:.055,woodMat:e.darkWood,accentWoodMat:e.warmWood,glassMat:e.windowGlass,rainStreakMat:s,rainStreakOffsetZ:.038});Kt.rotation.y=-Math.PI*.5,Kt.position.set(0,-x*.5+xt+yt*.5,0),K.add(Kt);const it=Mt(.085,.24,.045,e.copper);it.position.set(0,-.06,Z*.5-.11),K.add(it),bt.add(K);const ct=Q.maxZ-.08,It=D-ut-.16,Ut=Mt(It,.48,.2,e.greyBrick,{uvScale:1.3});Ut.position.set(Q.centerX,.24,ct),bt.add(Ut);const Pt=Mt(It,.56,.18,e.warmWood,{uvScale:1.3});Pt.position.set(Q.centerX,.48+.28,ct),bt.add(Pt);const Zt=Mt(It+.08,.075,.38,e.darkWood,{name:"EastWing_SouthCounter"});Zt.position.set(Q.centerX,1.075,ct+.07),bt.add(Zt);const se=Mt(Q.width-.1,.16,.16,e.darkWood);se.position.set(Q.centerX,Q.eaveY-.08,ct),bt.add(se);const pe=Mt(It,.09,.12,e.warmWood);pe.position.set(Q.centerX,Q.eaveY-.38,ct),bt.add(pe);const k=Lh({width:It-.16,dropHeight:.48,bambooMat:e.bamboo,cordMat:e.darkWood});k.position.set(Q.centerX,Q.eaveY-.42,ct+.08),bt.add(k),a.push({pivot:k,axis:"x",phase:.4});const Nt=Ih({width:It+.14,depth:.56,dropY:.28,roofMat:e.roofDeck,trimMat:e.roofRibs,woodMat:e.warmWood,darkWoodMat:e.darkWood});Nt.position.set(Q.centerX,Q.eaveY-.26,ct+.06),bt.add(Nt);const dt=3.98,vt=(-5.7+-1.72)*.5,zt=Mt(.22,.88,dt,e.greyBrick,{uvScale:1.4});zt.position.set(D,.44,vt),bt.add(zt);const Ot=Mt(.2,2.08,dt,e.plaster,{uvScale:2,clampV:!0});Ot.position.set(D,.88+1.04,vt),bt.add(Ot);const re=Mr({width:1.35,height:.62,thickness:.08,woodMat:e.darkWood,accentWoodMat:e.warmWood,glassMat:e.windowGlass,rainStreakMat:s,rainStreakOffsetZ:.048});re.rotation.y=Math.PI*.5,re.position.set(D+.08,2.15,-3.72),bt.add(re);const Me=4.4,Ge=(-1.58+2.82)*.5,ye=Mt(.2,.48,Me,e.greyBrick,{uvScale:1.3});ye.position.set(D,.24,Ge),bt.add(ye);const xn=Mt(.18,.56,Me,e.warmWood,{uvScale:1.3});xn.position.set(D,.48+.28,Ge),bt.add(xn);const Sn=Mt(.4,.075,Me+.06,e.darkWood,{name:"EastWing_AlleyCounter"});Sn.position.set(D+.08,1.075,Ge),bt.add(Sn);const Je=Mt(.16,.16,Q.depth-.12,e.darkWood);Je.position.set(D,Q.eaveY-.08,Q.centerZ),bt.add(Je);const an=Mt(.12,.09,Me,e.warmWood);an.position.set(D,Q.eaveY-.38,Ge),bt.add(an);const Cn=Ih({width:Me+.24,depth:.72,dropY:.34,roofMat:e.roofDeck,trimMat:e.roofRibs,woodMat:e.warmWood,darkWoodMat:e.darkWood});Cn.rotation.y=Math.PI*.5,Cn.position.set(D+.06,Q.eaveY-.26,Ge),bt.add(Cn);const Bn=Lh({width:Me-.18,dropHeight:.52,bambooMat:e.bamboo,cordMat:e.darkWood});Bn.rotation.y=Math.PI*.5,Bn.position.set(D+.08,Q.eaveY-.42,Ge),bt.add(Bn),a.push({pivot:Bn,axis:"z",phase:1.9});const ke=Ga({name:"EastWing_Roof",ridgeHalfXNeg:3.55,ridgeHalfXPos:3.45,eaveHalfXNeg:4.92,eaveHalfXPos:4.88,eaveHalfZPos:2.28,eaveHalfZNeg:2.28,eaveY:Q.eaveY,ridgeY:Q.ridgeY,uplift:.36,cornerFlare:.24,deckThickness:.085,tileSpacing:.25,rafterSpacing:.46,includeDougong:!0,dougongCountX:6,negZMaxV:Yt=>{const Wt=Hr(-.3,.18,Yt);return Ti(1,.6,Wt)},materials:e});ke.position.set(Q.centerX,0,Q.centerZ),ke.rotation.y=Math.PI*.5,bt.add(ke);const qn=new T(new fe(4.45,.44),r);qn.name="EastWing_WestEaveRain",qn.rotation.y=Math.PI*.5,qn.position.set(.74,Q.eaveY-.22,1.25),qn.userData.noOutline=!0,qn.renderOrder=2,bt.add(qn);const zn=new T(new fe(4.35,.44),r);zn.name="EastWing_SouthEaveRain",zn.position.set(Q.centerX,Q.eaveY-.22,3.52),zn.userData.noOutline=!0,zn.renderOrder=2,bt.add(zn);const kn=new T(new fe(9.2,.44),r);kn.name="EastWing_EastEaveRain",kn.rotation.y=Math.PI*.5,kn.position.set(5.26,Q.eaveY-.22,Q.centerZ),kn.userData.noOutline=!0,kn.renderOrder=2,bt.add(kn),t.add(bt);const Ve=Jt.southWall,Qe=Ve.westLowWall,me=Ve.gatehouse,Wn=new lt;Wn.name="SouthWall_And_Gatehouse";const Ye=Ve.thickness,pn=Qe.topY,Zn=.64,jn=1.24,gi=jn-Zn,P=new lt;P.name="SouthWest_LowWall";const X=Mt(Qe.width+.06,.44,Ye+.05,e.greyBrick,{uvScale:1.2});X.position.set((Qe.minX+Qe.maxX)*.5,.22,Ve.z),P.add(X);const nt={x0:-5.34,x1:-4.48,style:"octagon"},ot={x0:-3.2,x1:-2.3,style:"begonia"},Y=[[Qe.minX,nt.x0],[nt.x1,ot.x0],[ot.x1,Qe.maxX]];for(let Yt=0;Yt<Y.length;Yt++){const[Wt,te]=Y[Yt],he=te-Wt,Ee=(Wt+te)*.5,we=pn-.44,An=Mt(he,we,Ye,e.plaster,{uvScale:1.8,clampV:!0});An.position.set(Ee,.44+we*.5,Ve.z),P.add(An)}for(const Yt of[nt,ot]){const Wt=Yt.x1-Yt.x0,te=(Yt.x0+Yt.x1)*.5,he=Mt(Wt,Zn-.44,Ye,e.plaster,{uvScale:1.8,clampV:!0});he.position.set(te,.44+(Zn-.44)*.5,Ve.z),P.add(he);const Ee=Mt(Wt,pn-jn,Ye,e.plaster,{uvScale:1.8,clampV:!0});Ee.position.set(te,jn+(pn-jn)*.5,Ve.z),P.add(Ee);const we=Dh({width:Wt,height:gi,depth:Ye,style:Yt.style,stoneMat:e.greyBrick,woodMat:e.darkWood});we.name=`SouthWall_LeakWindow_${Yt.style}`,we.position.set(te,Zn+gi*.5,Ve.z),P.add(we)}const At=Ps(Qe.width+.08,Ye,e.roofDeck,e.roofRidge);At.position.set((Qe.minX+Qe.maxX)*.5,pn-.01,Ve.z),P.add(At);const kt=Mt(.38,pn+.06,.38,e.greyBrick,{uvScale:1.2});kt.position.set(Qe.minX+.04,(pn+.06)*.5,Ve.z),P.add(kt);const Vt=Rs(202,14,4.6,.22,[e.mossDark,e.mossLight]);Vt.position.set((Qe.minX+Qe.maxX)*.5,0,Ve.z+Ye*.5+.08),P.add(Vt);const Xt=Rs(203,10,4.4,.22,[e.mossDark,e.mossLight]);Xt.position.set((Qe.minX+Qe.maxX)*.5,Bt.courtyard,Ve.z-Ye*.5-.08),P.add(Xt),Wn.add(P);const Qt=new lt;Qt.name="WestCourtyard_LowWall";const ne=Qe.minX+.04,jt=l.maxZ,le=Ve.z,xe=le-jt,Ae=Mt(Ye+.05,.44,xe,e.greyBrick,{uvScale:1.2});Ae.position.set(ne,.22,(jt+le)*.5),Qt.add(Ae);const be=.15,ce=1.05,ie=[[jt,be],[ce,le]];for(const[Yt,Wt]of ie){const te=Wt-Yt,he=pn-.44,Ee=Mt(Ye,he,te,e.plaster,{uvScale:1.8,clampV:!0});Ee.position.set(ne,.44+he*.5,(Yt+Wt)*.5),Qt.add(Ee)}const qe=Mt(Ye,Zn-.44,ce-be,e.plaster,{uvScale:1.8,clampV:!0});qe.position.set(ne,.44+(Zn-.44)*.5,(be+ce)*.5),Qt.add(qe);const Se=Mt(Ye,pn-jn,ce-be,e.plaster,{uvScale:1.8,clampV:!0});Se.position.set(ne,jn+(pn-jn)*.5,(be+ce)*.5),Qt.add(Se);const mn=Dh({width:ce-be,height:gi,depth:Ye,style:"octagon",stoneMat:e.greyBrick,woodMat:e.darkWood});mn.rotation.y=Math.PI*.5,mn.position.set(ne,Zn+gi*.5,(be+ce)*.5),Qt.add(mn);const Gn=Ps(xe+.04,Ye,e.roofDeck,e.roofRidge);Gn.rotation.y=Math.PI*.5,Gn.position.set(ne,pn-.01,(jt+le)*.5),Qt.add(Gn);const tn=Rs(204,12,.22,5.2,[e.mossDark,e.mossLight]);tn.position.set(ne-Ye*.5-.08,0,(jt+le)*.5),Qt.add(tn),Wn.add(Qt);const Xe=new lt;Xe.name="South_Gatehouse";const De=Mt(me.width-.12,.16,.56,e.wetStone,{name:"Gatehouse_Threshold",uvScale:1.1});De.position.set(me.centerX,.08,me.z),Xe.add(De);const Ze=Mt(me.width-.24,.075,.26,e.wetStone,{uvScale:1.1});Ze.position.set(me.centerX,.0375,me.z+.36),Xe.add(Ze);const gn=me.minX+.18,je=me.maxX-.18,en=me.eaveY;for(const[Yt,Wt]of[gn,je].entries()){const te=As(en,.095,e.lacquerRed,e.wetStone);te.name=`Gatehouse_Pillar_${Yt}`,te.position.set(Wt,0,me.z),Xe.add(te);const he=Mt(.24,.42,.36,e.wetStone,{uvScale:.9});he.position.set(Wt+(Yt===0?-.14:.14),.21,me.z+.12),Xe.add(he)}const ei=Mt(me.width+.1,.18,.22,e.darkWood,{name:"Gatehouse_Lintel"});ei.position.set(me.centerX,me.eaveY-.1,me.z),Xe.add(ei);const In=Mt(me.width-.24,.1,.16,e.warmWood);In.position.set(me.centerX,me.eaveY-.3,me.z),Xe.add(In);const go=new Rt(.048,.048,.12,6);go.rotateX(Math.PI*.5);for(const Yt of[-.72,-.24,.24,.72]){const Wt=new T(go,e.copper);Wt.position.set(me.centerX+Yt,me.eaveY-.24,me.z+.12),Wt.castShadow=!0,Xe.add(Wt)}const fs=Cs(1,e.warmWood,e.darkWood);fs.position.set(gn+.08,me.eaveY-.31,me.z),Xe.add(fs);const Gs=Cs(-1,e.warmWood,e.darkWood);Gs.position.set(je-.08,me.eaveY-.31,me.z),Xe.add(Gs);const Zi=Yt=>{const Wt=-Yt,te=1.08,he=1.8,Ee=.068,we=new lt;we.name=`Gatehouse_DoorLeaf_${Yt<0?"Left":"Right"}`;const An=Mt(te,he,Ee,e.lacquerRed);An.position.set(Wt*te*.5,he*.5,0),we.add(An);const ii=Mt(te+.02,.08,Ee+.018,e.darkWood);ii.position.set(Wt*te*.5,he-.04,0),we.add(ii);const $i=Mt(te+.02,.1,Ee+.018,e.darkWood);$i.position.set(Wt*te*.5,.05,0),we.add($i);const vi=Mt(te,.07,Ee+.016,e.darkWood);vi.position.set(Wt*te*.5,he*.44,0),we.add(vi);const Ki=new Fe(.018,7,5);for(const Ji of[-1,1]){for(let Jr=0;Jr<3;Jr++){const Fd=1.18+Jr*.22;for(let Qr=0;Qr<4;Qr++){const Nd=Wt*(.18+Qr*.24),ta=new T(Ki,e.copper);ta.position.set(Nd,Fd,Ji*(Ee*.5+.008)),ta.userData.noOutline=!0,we.add(ta)}}const lc=Wt*(te-.24),cc=.96,Vs=new T(new Rt(.068,.068,.018,8),e.copper);Vs.rotation.x=Math.PI*.5,Vs.position.set(lc,cc,Ji*(Ee*.5+.01)),Vs.userData.noOutline=!0,we.add(Vs);const Kr=new T(new We(.052,.011,7,14),e.goldTrim);Kr.position.set(lc,cc-.055,Ji*(Ee*.5+.028)),Kr.userData.noOutline=!0,we.add(Kr)}return we},ji=86*Math.PI/180,_o=Zi(-1);_o.position.set(gn+.09,Bt.courtyard+.02,me.z-.02),_o.rotation.y=+ji,Xe.add(_o);const vo=Zi(1);vo.position.set(je-.09,Bt.courtyard+.02,me.z-.02),vo.rotation.y=-ji,Xe.add(vo);const ps=Ga({name:"Gatehouse_Roof",ridgeHalfXNeg:1.05,ridgeHalfXPos:1.05,eaveHalfXNeg:1.88,eaveHalfXPos:1.88,eaveHalfZPos:.65,eaveHalfZNeg:.65,eaveY:me.eaveY,ridgeY:me.ridgeY,uplift:.22,cornerFlare:.16,deckThickness:.068,tileSpacing:.22,rafterSpacing:.36,includeDougong:!0,dougongCountX:4,materials:e});ps.position.set(me.centerX,0,me.z),Xe.add(ps);const Ni=new T(new fe(3.45,.38),r);Ni.name="Gatehouse_EaveRain",Ni.position.set(me.centerX,me.eaveY-.19,me.z+.65),Ni.userData.noOutline=!0,Ni.renderOrder=2,Xe.add(Ni),Wn.add(Xe);const xo=.48,oe=me.maxX+xo*.5-.04,ae=new lt;ae.name="Gatehouse_EastStubWall";const ue=Mt(xo,.44,Ye+.04,e.greyBrick,{uvScale:1.2});ue.position.set(oe,.22,Ve.z),ae.add(ue);const ln=Mt(xo,pn-.44,Ye,e.plaster,{uvScale:1.8,clampV:!0});ln.position.set(oe,.44+(pn-.44)*.5,Ve.z),ae.add(ln);const ni=Ps(xo+.06,Ye,e.roofDeck,e.roofRidge);ni.position.set(oe,pn-.01,Ve.z),ae.add(ni),Wn.add(ae);const Pe=new lt;Pe.name="EastAlley_CornerBrickPier";const $t=Mt(.48,.34,.64,e.wetStone,{uvScale:1});$t.position.set(4.92,.17,2.96),Pe.add($t);const nn=Mt(.4,1.26,.56,e.greyBrick,{uvScale:1.1});nn.position.set(4.92,.34+.63,2.96),Pe.add(nn);const _i=Mt(.32,1.38,.3,e.greyBrick,{uvScale:1.1});_i.position.set(5.16,.69,2.86),Pe.add(_i);const So=Ps(.62,.44,e.roofDeck,e.roofRidge);So.rotation.y=Math.PI*.5,So.position.set(4.94,1.59,2.96),Pe.add(So);const ms=Rs(305,6,.42,.48,[e.mossDark,e.mossLight]);ms.position.set(5.12,0,3.16),Pe.add(ms),Wn.add(Pe),t.add(Wn),Oe(c,{threshold:28,color:F.outlineInk,opacity:.74}),Oe(bt,{threshold:28,color:F.outlineInk,opacity:.74}),Oe(Wn,{threshold:28,color:F.outlineInk,opacity:.76});for(const Yt of[b,Vt,Xt,tn,ms])for(const Wt of Yt.children)Wt.isMesh&&(Wt.userData.noOutline=!1,Nn(Wt,{scale:1.07,color:F.foliageShade}),Wt.userData.noOutline=!0);const Hs={slidingDoorOffset:0,rainStreakCount:n.length,bambooBlindCount:a.length},jr=14,$r=.42;function Id(Yt){const Wt=(Yt%jr+jr)%jr;if(Wt<1.5)return 0;if(Wt<6.5){const te=(Wt-1.5)/5;return $r*(te*te*(3-2*te))}if(Wt<8.5)return $r;if(Wt<13.5){const te=(Wt-8.5)/5;return $r*(1-te*te*(3-2*te))}return 0}function Ud(Yt=0,Wt=0){const te=Id(Yt);K.position.z=V+te,Hs.slidingDoorOffset=te;for(let he=0;he<n.length;he++)n[he].uniforms.uTime.value=Yt;for(let he=0;he<a.length;he++){const{pivot:Ee,phase:we}=a[he],An=.014+Math.sin(Yt*1.15+we)*.026+Math.sin(Yt*2.35+we*1.7)*.01;Ee.rotation.x=-An}}return{group:t,update:Ud,diagnostics:Hs}}const Ha=Bt.interiorFloor;function y1(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Et(i){return i.userData.noOutline=!0,i}function w1(i,t=!0,e=!0){return i.isMesh?(i.castShadow=t,i.receiveShadow=e):typeof i.traverse=="function"&&i.traverse(n=>{n.isMesh&&!n.userData.isOutline&&(n.castShadow=t,n.receiveShadow=e)}),i}function Ds(i,t,e,{repeat:n=!1,srgb:o=!0}={}){if(typeof document>"u")return null;const s=document.createElement("canvas");s.width=i,s.height=t;const r=s.getContext("2d");e(r,i,t);const a=new Yi(s);return a.wrapS=n?Ii:rn,a.wrapT=n?Ii:rn,a.colorSpace=o?sn:Jn,a.anisotropy=4,a.needsUpdate=!0,a}function M1(){const i=Ds(256,256,(s,r,a)=>{s.fillStyle="#C9A56B",s.fillRect(0,0,r,a);for(let l=0;l<a;l+=6){const c=l/6%2===0?"#D4B278":"#B99259";s.fillStyle=c,s.fillRect(0,l,r,5),s.fillStyle="rgba(72, 42, 16, 0.35)",s.fillRect(0,l+5,r,1)}for(let l=22;l<r;l+=42){s.fillStyle="#4B2E19",s.fillRect(l,0,5,a),s.fillStyle="#E8CE9A";for(let c=0;c<a;c+=12)s.fillRect(l+1,c+2,3,4)}s.strokeStyle="#33455C",s.lineWidth=14,s.strokeRect(7,7,r-14,a-14),s.strokeStyle="#E3C07A",s.lineWidth=2,s.strokeRect(15,15,r-30,a-30)}),t=Ds(128,256,(s,r,a)=>{s.clearRect(0,0,r,a);const l=[{x:.5,y:.78,rx:.24,ry:.16,a:.44},{x:.42,y:.58,rx:.28,ry:.19,a:.36},{x:.58,y:.4,rx:.3,ry:.2,a:.28},{x:.48,y:.22,rx:.26,ry:.17,a:.18}];for(const c of l){s.save(),s.translate(c.x*r,c.y*a),s.scale(1,c.ry/c.rx);const d=c.rx*r,h=s.createRadialGradient(0,0,d*.1,0,0,d);h.addColorStop(0,`rgba(255, 246, 232, ${c.a})`),h.addColorStop(.55,`rgba(232, 240, 248, ${(c.a*.45).toFixed(3)})`),h.addColorStop(1,"rgba(232, 240, 248, 0.0)"),s.fillStyle=h,s.beginPath(),s.arc(0,0,d,0,Math.PI*2),s.fill(),s.restore()}}),e=Ds(256,160,(s,r,a)=>{s.fillStyle="rgba(10, 28, 46, 0.76)",s.fillRect(0,0,r,a),s.strokeStyle="#38E8FF",s.lineWidth=3,s.strokeRect(6,6,r-12,a-12),s.fillStyle="rgba(56, 232, 255, 0.24)",s.fillRect(12,12,r-24,24),s.fillStyle="#D8FAFF",s.font="bold 13px monospace",s.textAlign="left",s.textBaseline="middle",s.fillText("BREW OS // 88.5°C",18,24),s.fillStyle="#FFA23A",s.textAlign="right",s.fillText("ORDER #14",r-18,24),s.strokeStyle="#38E8FF",s.lineWidth=3,s.beginPath(),s.arc(58,96,32,0,Math.PI*2),s.stroke(),s.strokeStyle="#FFA23A",s.lineWidth=4,s.beginPath(),s.arc(58,96,25,-Math.PI*.8,Math.PI*.45),s.stroke(),s.fillStyle="#FFE4B8",s.font="bold 16px monospace",s.textAlign="center",s.fillText("88°",58,98),["冲泡","控温","茶单","出杯"].forEach((c,d)=>{const h=d%2,f=Math.floor(d/2),p=112+h*66,g=50+f*48;s.fillStyle=d===0?"rgba(56, 232, 255, 0.30)":"rgba(196, 77, 255, 0.18)",s.fillRect(p,g,58,38),s.strokeStyle=d===0?"#38E8FF":"#C44DFF",s.lineWidth=1.6,s.strokeRect(p,g,58,38),s.fillStyle="#E8FCFF",s.font='bold 15px "Noto Sans SC", "Microsoft YaHei", sans-serif',s.fillText(c,p+29,g+20)})}),n=Ds(256,192,(s,r,a)=>{const l=s.createLinearGradient(0,0,r,a);l.addColorStop(0,"#0D2A42"),l.addColorStop(.5,"#17486B"),l.addColorStop(1,"#1A2D56"),s.fillStyle=l,s.fillRect(0,0,r,a),s.strokeStyle="#5AEFFF",s.lineWidth=5,s.strokeRect(10,10,r-20,a-20),s.strokeStyle="rgba(196, 77, 255, 0.75)",s.lineWidth=2,s.strokeRect(18,18,r-36,a-36),s.strokeStyle="rgba(128, 238, 255, 0.45)",s.lineWidth=2,s.beginPath(),s.arc(r/2,74,34,0,Math.PI*2),s.stroke(),s.fillStyle="#E6FCFF",s.font='bold 34px "Noto Serif SC", "Songti SC", serif',s.textAlign="center",s.textBaseline="middle",s.fillText("静听夜雨",r/2,78),s.fillStyle="#7CEEFF",s.font="bold 13px monospace",s.fillText("RAIN TEA LAB // 2088",r/2,134);for(let c=0;c<6;c++)s.fillStyle=c%2===0?"#38E8FF":"#C44DFF",s.fillRect(54+c*26,152,18,6)}),o=Ds(128,64,(s,r,a)=>{s.fillStyle="#E8EEF2",s.fillRect(0,0,r,a),s.fillStyle="#2A558C",s.fillRect(0,4,r,4),s.fillRect(0,a-8,r,3),s.strokeStyle="#2B5B96",s.lineWidth=2.5,s.beginPath();for(let l=0;l<=r;l+=4){const c=a*.5+Math.sin(l/r*Math.PI*6)*9;l===0?s.moveTo(l,c):s.lineTo(l,c)}s.stroke();for(let l=10;l<r;l+=21)s.fillStyle="#3266A8",s.beginPath(),s.arc(l,a*.5,4.5,0,Math.PI*2),s.fill()});return{bambooMat:i,steamWisp:t,touchPanel:e,coolLightbox:n,blueWhitePorcelain:o}}function b1(i,t){const e=gt({color:9063720,map:(i==null?void 0:i.warmWood)||null,shadeColor:F.warmShade,shadeStrength:.58,wetness:.08,wetSpecColor:F.wetSpecWarm,roughness:.62}),n=gt({color:5056533,map:(i==null?void 0:i.warmWood)||null,shadeColor:2494988,shadeStrength:.65,wetness:.1,wetSpecColor:F.wetSpecWarm,roughness:.55}),o=gt({color:11956800,map:(i==null?void 0:i.warmWood)||null,shadeColor:F.warmShade,shadeStrength:.52,wetness:.06,wetSpecColor:F.wetSpecWarm,roughness:.65}),s=gt({color:16049346,map:t.bambooMat||null,shadeColor:F.warmShade,shadeStrength:.45,wetness:.04,roughness:.78}),r=gt({color:12751700,shadeColor:F.warmShade,shadeStrength:.55,wetness:.05,roughness:.78}),a=gt({color:13670990,shadeColor:4861718,shadeStrength:.5,wetness:.35,wetSpecColor:F.wetSpecWarm,roughness:.32}),l=gt({color:2830394,shadeColor:F.coolShade,shadeStrength:.62,wetness:.25,roughness:.42}),c=gt({color:2630952,shadeColor:1446938,shadeStrength:.65,wetness:.22,wetSpecColor:F.wetSpecWarm,roughness:.48}),d=gt({color:15659764,shadeColor:7307156,shadeStrength:.45,wetness:.36,wetSpecColor:16777215,roughness:.22}),h=gt({color:16777215,map:t.blueWhitePorcelain||null,shadeColor:5137280,shadeStrength:.46,wetness:.36,wetSpecColor:16777215,roughness:.22}),f=gt({color:8172966,shadeColor:2774098,shadeStrength:.54,wetness:.38,wetSpecColor:F.wetSpecCool,roughness:.24}),p=gt({color:10767667,shadeColor:4857108,shadeStrength:.58,wetness:.22,wetSpecColor:F.wetSpecWarm,roughness:.42}),g=gt({color:2907279,shadeColor:1189702,shadeStrength:.58,wetness:.38,wetSpecColor:F.wetSpecCool,roughness:.22}),_=gt({color:13208380,shadeColor:6043156,shadeStrength:.56,wetness:.32,wetSpecColor:F.wetSpecWarm,roughness:.26}),m=gt({color:7879244,shadeColor:3348004,shadeStrength:.58,wetness:.34,wetSpecColor:F.wetSpecWarm,roughness:.26}),u=gt({color:13187884,shadeColor:5772818,shadeStrength:.5,wetness:.05,roughness:.72}),S=gt({color:15127733,shadeColor:7230523,shadeStrength:.48,wetness:.02,roughness:.85,side:Re}),y=[10241597,4152942,12092486,5795156].map(O=>gt({color:O,shadeColor:F.warmShade,shadeStrength:.54,wetness:.02,roughness:.88})),E=gt({color:4949860,shadeColor:F.foliageShade,shadeStrength:.62,wetness:.14,roughness:.62,side:Re}),b=gt({color:7120502,shadeColor:F.foliageShade,shadeStrength:.55,wetness:.14,roughness:.6,side:Re}),R=gt({color:15785918,shadeColor:8149560,shadeStrength:.45,wetness:.02,roughness:.85}),C=gt({color:13139240,emissive:4465160,emissiveIntensity:.25,shadeColor:4990984,wetness:.55,roughness:.12}),M=gt({color:16744488,emissive:16734740,emissiveIntensity:1.4,shadeColor:7019784,wetness:0}),w=new dn({color:F.neonCyan});w.color.multiplyScalar(1.32);const I=new dn({color:F.neonMagenta});I.color.multiplyScalar(1.25);const B=new dn({color:16757591});return B.color.multiplyScalar(1.15),{warmWood:e,darkWood:n,lightWood:o,bambooMat:s,bambooWeave:r,brassMetal:a,darkIron:l,blackClay:c,porcelainWhite:d,blueWhitePorcelain:h,celadon:f,terracottaClay:p,cobaltGlaze:g,ochreGlaze:_,plumGlaze:m,redLabel:u,creamFabric:S,cushions:y,foliage:E,foliageBright:b,paperWarm:R,teaLiquid:C,emberGlow:M,cyanStrip:w,magentaStrip:I,warmGlowBackdrop:B,jarPalette:[f,g,_,p,m,d]}}function hn(i,t,e,n,{withLabel:o=!0}={}){const s=new lt,r=[new pt(i*.62,0),new pt(i*.86,t*.2),new pt(i*1,t*.52),new pt(i*.88,t*.78),new pt(i*.52,t*.88),new pt(i*.58,t*.96)],a=new T(new Di(r,12),e);s.add(a);const l=new T(new Rt(i*.48,i*.56,t*.09,10),n.darkWood);l.position.y=t*.96,s.add(l);const c=new T(new Fe(i*.14,8,6),n.brassMetal);if(c.position.y=t*1.03,Et(c),s.add(c),o){const d=new T(new fe(i*.72,t*.34),n.redLabel);d.position.set(0,t*.52,i*.99),Et(d),s.add(d)}return s}function Vr(i,t,e){const n=new lt,o=.082*i,s=.115*i,r=[new pt(o*.65,0),new pt(o*1.02,s*.35),new pt(o*.96,s*.7),new pt(o*.62,s*.9),new pt(o*.58,s*.98)],a=new T(new Di(r,12),t);n.add(a);const l=new T(new Rt(o*.52,o*.58,s*.14,10),t);l.position.y=s*.98,n.add(l);const c=new T(new Fe(o*.18,8,6),t);c.position.y=s*1.12,Et(c),n.add(c);const d=new T(new Rt(o*.12,o*.24,o*1.1,8),t);d.position.set(o*1.02,s*.58,0),d.rotation.z=-.78,Et(d),n.add(d);const h=new T(new We(o*.52,o*.11,6,12,Math.PI*1.35),t);return h.position.set(-o*.85,s*.54,0),h.rotation.z=Math.PI*.32,Et(h),n.add(h),n}function Xr(i,t=i.porcelainWhite){const e=new lt,n=new T(new Rt(.032,.022,.042,10),t);n.position.y=.021,Et(n),e.add(n);const o=new T(new li(.027,10),i.teaLiquid);return o.rotation.x=-Math.PI/2,o.position.y=.036,Et(o),e.add(o),e}function E1(i){const t=new lt,e=new T(new Rt(.044,.052,.088,10),i.porcelainWhite);e.position.y=.044,Et(e),t.add(e);const n=new T(new li(.039,10),i.teaLiquid);n.rotation.x=-Math.PI/2,n.position.y=.072,Et(n),t.add(n);const o=new T(new We(.028,.007,6,10,Math.PI*1.2),i.porcelainWhite);return o.position.set(-.045,.048,0),o.rotation.z=Math.PI*.4,Et(o),t.add(o),t}function Os(i,t,e){const n=new lt,o=new T(new ft(i,.016,t),e.darkWood);o.position.y=.008,n.add(o);const s=.028,r=.016,a=new T(new ft(i,s,r),e.warmWood);a.position.set(0,s/2+.004,-t/2+r/2);const l=a.clone();l.position.z=t/2-r/2;const c=new T(new ft(r,s,t),e.warmWood);c.position.set(-i/2+r/2,s/2+.004,0);const d=c.clone();return d.position.x=i/2-r/2,n.add(a,l,c,d),n}function T1(i,t=1){const e=new lt,n=new T(new Rt(.075*t,.056*t,.064*t,8),i.celadon);n.position.y=.032*t,e.add(n);const o=new T(new li(.068*t,8),i.darkWood);o.rotation.x=-Math.PI/2,o.position.y=.062*t,Et(o),e.add(o);const s=new T(new Rt(.012*t,.018*t,.095*t,6),i.darkWood);s.position.set(-.01*t,.1*t,0),s.rotation.z=.28,Et(s),e.add(s);const r=new T(new Rt(.009*t,.013*t,.075*t,6),i.darkWood);return r.position.set(.018*t,.155*t,.006*t),r.rotation.z=-.35,Et(r),e.add(r),[[-.036,.145,.012,.055],[.032,.195,-.008,.062],[.002,.228,.014,.048]].forEach(([l,c,d,h],f)=>{const p=new T(new fo(h*t,0),f%2===0?i.foliage:i.foliageBright);p.scale.set(1.25,.56,1.15),p.position.set(l*t,c*t,d*t),Et(p),e.add(p)}),e}function Uh(i,t=0){const e=new lt,n=i.cushions[t%i.cushions.length],o=new T(new Rt(.255,.27,.078,16),n);o.position.y=.039,e.add(o);const s=new T(new Fe(.255,16,8,0,Math.PI*2,0,Math.PI*.45),n);s.scale.set(1,.24,1),s.position.y=.066,Et(s),e.add(s);const r=new T(new We(.256,.011,6,18),i.creamFabric);r.rotation.x=Math.PI/2,r.position.y=.072,Et(r),e.add(r);const a=new T(new Rt(.022,.022,.014,10),i.creamFabric);return a.position.y=.118,Et(a),e.add(a),e}function Fh(i,t,e,n,{hasSmallHolo:o=!1,holoTexture:s=null,holograms:r=null}={}){const a=new lt,l=.048,c=new T(new ft(i,l,t),n.warmWood);c.position.y=e-l/2,a.add(c);const d=.078,h=new T(new ft(i-.1,d,t-.1),n.darkWood);h.position.y=e-l-d/2,a.add(h);const f=.065,p=e-l,g=i/2-.085,_=t/2-.085,m=[[-g,-_],[g,-_],[-g,_],[g,_]];for(const[M,w]of m){const I=new T(new ft(f,p,f),n.darkWood);I.position.set(M,p/2,w),a.add(I)}const u=new T(new ft(.036,.036,t-.17),n.warmWood);u.position.set(-g,.11,0);const S=u.clone();S.position.x=g,a.add(u,S);const v=new T(new ft(i*.78,.008,t*.68),n.bambooMat);v.position.y=e+.004,Et(v),a.add(v);const y=Os(.46,.3,n);y.position.set(-i*.14,e+.008,.02),a.add(y);const E=Vr(1.05,n.terracottaClay);E.position.set(-i*.21,e+.024,-.02),E.rotation.y=.45,a.add(E);const b=E1(n);b.position.set(-i*.05,e+.024,.04),b.rotation.y=-.6,a.add(b),[[.14,.11],[.24,.03],[.16,-.1],[-.06,.22]].forEach(([M,w],I)=>{const B=Xr(n,I%2===0?n.blueWhitePorcelain:n.porcelainWhite);B.position.set(M,e+.008,w),a.add(B)});const C=T1(n,.92);if(C.position.set(i*.33,e+.006,-t*.2),a.add(C),o&&r){const M=new T(new Rt(.055,.068,.022,12),n.darkIron);M.position.set(i*.32,e+.011,t*.22),a.add(M);const w=new T(new qi(.026,.044,16),n.cyanStrip);w.rotation.x=-Math.PI/2,w.position.set(i*.32,e+.024,t*.22),Et(w),a.add(w);const I=Qo({map:s||null,color:F.neonCyan,accentColor:F.neonMagenta,opacity:.84}),B=new T(new fe(.32,.32),I),O=e+.26;B.position.set(i*.32,O,t*.22),B.rotation.y=-.35,Et(B),a.add(B),r.push({mesh:B,material:I,baseY:O,amp:.022,speed:1.85,rotSpeed:.28,baseRotY:-.35,oscillateRot:!0,phase:.6})}return a}function C1(i,t,e){const n=new lt,o=.72,s=.56,r=.46,a=new T(new ft(o,.04,s),i.warmWood);a.position.y=r-.02,n.add(a);const l=new T(new ft(o-.08,.028,s-.08),i.darkWood);l.position.y=.14,n.add(l);const c=[[-o/2+.045,-s/2+.045],[o/2-.045,-s/2+.045],[-o/2+.045,s/2-.045],[o/2-.045,s/2-.045]];for(const[w,I]of c){const B=new T(new ft(.052,r-.04,.052),i.darkWood);B.position.set(w,(r-.04)/2,I),n.add(B)}const d=new T(new Rt(.11,.09,.11,10),i.bambooWeave);d.position.set(-.14,.205,0),n.add(d);const h=r,f=new T(new Rt(.145,.16,.19,14),i.darkIron);f.position.set(-.08,h+.095,.02),n.add(f);const p=new T(new We(.145,.012,8,16),i.brassMetal);p.rotation.x=Math.PI/2,p.position.set(-.08,h+.19,.02),Et(p),n.add(p);const g=new T(new ft(.11,.075,.04),i.emberGlow);g.position.set(-.08,h+.085,.158),Et(g),n.add(g);const _=new T(new Rt(.115,.115,.025,12),i.emberGlow);_.position.set(-.08,h+.182,.02),Et(_),n.add(_);const m=new lt;m.position.set(-.08,h+.195,.02);const u=[new pt(.088,0),new pt(.122,.045),new pt(.115,.115),new pt(.068,.155),new pt(.062,.168)],S=new T(new Di(u,14),i.blackClay);Nn(S,{scale:1.032}),m.add(S);const v=new T(new Rt(.056,.064,.022,12),i.blackClay);v.position.y=.172,m.add(v);const y=new T(new Fe(.016,8,6),i.brassMetal);y.position.y=.194,Et(y),m.add(y);const E=new T(new We(.105,.008,6,16,Math.PI),i.brassMetal);E.position.y=.14,Et(E),m.add(E);const b=new T(new Rt(.014,.026,.105,8),i.blackClay);b.position.set(.115,.11,0),b.rotation.z=-.82,Et(b),m.add(b),n.add(m);const R=new L(-.08+.155,h+.345,.02);for(let w=0;w<3;w++){const I=new dn({map:t.steamWisp||null,color:16774114,transparent:!0,opacity:.36,depthWrite:!1,side:Re}),B=new T(new fe(.22,.38),I);B.position.copy(R),B.rotation.y=w/3*Math.PI+.35,Et(B),n.add(B),e.push({mesh:B,material:I,originY:R.y,originX:R.x,originZ:R.z,phase:w/3,riseHeight:.56,speed:.32+w*.03})}const C=hn(.068,.14,i.celadon,i,{withLabel:!0});C.position.set(.21,r,-.1),n.add(C);const M=Xr(i,i.porcelainWhite);return M.position.set(.2,r,.12),n.add(M),n}function A1(i){const t=new lt,e=.54,n=1.78,o=.036;function s(){const h=new lt,f=new T(new ft(.042,n,o),i.darkWood);f.position.set(-e/2+.021,n/2,0);const p=f.clone();p.position.x=e/2-.021,h.add(f,p);const g=new T(new ft(e,.046,o),i.darkWood);g.position.y=n-.023;const _=new T(new ft(e,.04,o),i.darkWood);_.position.y=.54;const m=new T(new ft(e,.046,o),i.darkWood);m.position.y=.045,h.add(g,_,m);const u=new T(new ft(e-.084,.45,o*.55),i.warmWood);u.position.y=.295,h.add(u);const S=.56,y=n-.05-S;for(let b=-1;b<=1;b++){const R=new T(new ft(.018,y,o*.45),i.lightWood);R.position.set(b*.115,S+y/2,0),Et(R),h.add(R)}for(let b=1;b<=5;b++){const R=S+y/6*b,C=new T(new ft(e-.084,.018,o*.45),i.lightWood);C.position.set(0,R,0),Et(C),h.add(C)}const E=new T(new ft(.18,.22,o*.65),i.warmWood);return E.position.set(0,1.18,0),Et(E),h.add(E),h}const r=s();t.add(r);const a=new lt;a.position.set(-e/2,0,0),a.rotation.y=.46;const l=s();l.position.x=-e/2,a.add(l),t.add(a);const c=new lt;c.position.set(e/2,0,0),c.rotation.y=-.42;const d=s();return d.position.x=e/2,c.add(d),t.add(c),t}function R1(i,t){const e=new lt,n=2.4,o=2.34,s=.46,r=new T(new ft(n,o,.036),i.darkWood);r.position.set(0,o/2,-s/2+.018),e.add(r);const a=new T(new ft(n+.04,.14,s+.02),i.darkWood);a.position.set(0,.07,0),e.add(a);const l=new T(new ft(n+.08,.07,s+.05),i.darkWood);l.position.set(0,o-.035,.01),e.add(l);const c=[-n/2+.03,-n/6,n/6,n/2-.03];for(const u of c){const S=new T(new ft(.052,o-.14,s),i.warmWood);S.position.set(u,.14+(o-.14)/2,0),e.add(S)}const d=[.58,1.04,1.48,1.9];for(const u of d){const S=new T(new ft(n-.06,.036,s-.03),i.warmWood);S.position.set(0,u,.01),e.add(S)}for(let u=0;u<3;u++){const S=-n/3+u*(n/3),v=new T(new ft(n/3-.08,.4,.028),i.darkWood);v.position.set(S,.36,s/2-.018),e.add(v);const y=new T(new Fe(.016,8,6),i.brassMetal);y.position.set(S+.05,.36,s/2+.008),Et(y),e.add(y)}const h=new T(new ft(.016,o-.72,.016),i.cyanStrip);h.position.set(-n/2+.062,1.42,s/2-.022),Et(h);const f=h.clone();f.position.x=n/2-.062;const p=new T(new ft(n-.12,.016,.016),i.cyanStrip);p.position.set(0,o-.082,s/2-.022),Et(p);const g=new T(new ft(n-.12,.012,.014),i.cyanStrip);g.position.set(0,1.462,s/2-.024),Et(g),e.add(h,f,p,g);const _=[-n/3,0,n/3];_.forEach((u,S)=>{for(let v=-1;v<=1;v++){const y=i.jarPalette[(S*2+v+4)%i.jarPalette.length],E=hn(.085+t()*.02,.24+t()*.08,y,i,{withLabel:!0});E.position.set(u+v*.22,.598,.03),e.add(E)}});const m=[2507622,7024426,3889224,5061212];for(let u=0;u<3;u++){const S=_[u];if(u!==1){for(let y=0;y<5;y++){const E=gt({color:m[(u+y)%m.length],shadeColor:F.coolShade,shadeStrength:.55,wetness:.04}),b=new T(new ft(.24,.036,.18),E);b.position.set(S-.14+(t()-.5)*.02,1.076+y*.038,.04),b.rotation.y=(t()-.5)*.12,Et(b),e.add(b)}const v=hn(.072,.27,u===0?i.celadon:i.cobaltGlaze,i,{withLabel:!1});v.position.set(S+.18,1.058,.04),e.add(v)}else{const v=new T(new Rt(.088,.082,.22,12),i.darkWood);v.position.set(S-.12,1.168,.04),e.add(v);for(let E=0;E<4;E++){const b=new T(new Rt(.02,.02,.34,8),E%2===0?i.paperWarm:i.creamFabric);b.position.set(S-.12+(E-1.5)*.026,1.24,.04+(E%2-.5)*.03),b.rotation.z=(E-1.5)*.11,Et(b),e.add(b)}const y=Vr(1.15,i.celadon);y.position.set(S+.16,1.058,.04),e.add(y)}}return _.forEach((u,S)=>{if(S===0){for(let y=0;y<6;y++){const E=gt({color:m[y%m.length],shadeColor:F.coolShade,wetness:.04}),b=new T(new ft(.042,.24+y%2*.03,.18),E);b.position.set(u-.22+y*.052,1.62,.04),Et(b),e.add(b)}const v=hn(.064,.17,i.ochreGlaze,i);v.position.set(u+.2,1.498,.04),e.add(v)}else if(S===1){const v=hn(.082,.31,i.celadon,i,{withLabel:!1});v.position.set(u,1.498,.03),e.add(v);const y=hn(.058,.16,i.plumGlaze,i,{withLabel:!0});y.position.set(u-.21,1.498,.04);const E=hn(.058,.18,i.terracottaClay,i,{withLabel:!0});E.position.set(u+.21,1.498,.04),e.add(y,E)}else{for(let y=0;y<3;y++){const E=new T(new Rt(.028,.028,.3,8),y===1?i.redLabel:i.paperWarm);E.rotation.z=Math.PI/2,E.position.set(u-.08,1.526+(y===2?.048:0),.02+y%2*.06),Et(E),e.add(E)}const v=hn(.065,.22,i.cobaltGlaze,i);v.position.set(u+.2,1.498,.03),e.add(v)}}),_.forEach((u,S)=>{const v=hn(.076,.25,i.jarPalette[(S+1)%i.jarPalette.length],i);v.position.set(u-.16,1.918,.03);const y=hn(.068,.21,i.jarPalette[(S+3)%i.jarPalette.length],i);y.position.set(u+.16,1.918,.03),e.add(v,y)}),e}function P1(i){const t=new lt,e=new T(new Rt(.16,.135,.56,12),i.warmWood);e.position.y=.28,t.add(e);const n=new T(new We(.158,.012,6,14),i.darkWood);n.rotation.x=Math.PI/2,n.position.y=.555,Et(n),t.add(n);for(const s of[.16,.42]){const r=new T(new Rt(.148+s*.04,.146+s*.04,.026,12,1,!0),i.brassMetal);r.position.y=s,Et(r),t.add(r)}const o=[{color:F.umbrellaRed,accent:15911275,ox:-.04,oz:.02,rx:.14,rz:.18},{color:3107978,accent:15128240,ox:.045,oz:-.02,rx:-.12,rz:-.16}];for(const s of o){const r=new lt;r.position.set(s.ox,.26,s.oz),r.rotation.set(s.rx,0,s.rz);const a=gt({color:s.color,shadeColor:F.warmShade,wetness:.16}),l=gt({color:s.accent,shadeColor:F.warmShade,wetness:.1}),c=new T(new Kn(.046,.62,10),a);c.position.y=.36,c.rotation.x=Math.PI,Et(c),r.add(c);const d=new T(new Rt(.036,.03,.08,10),l);d.position.y=.46,Et(d),r.add(d);const h=new T(new Rt(.011,.011,.28,8),i.lightWood);h.position.y=.72,Et(h),r.add(h);const f=new T(new We(.028,.01,6,10,Math.PI),i.darkWood);f.position.set(.028,.85,0),Et(f),r.add(f),t.add(r)}return t}function Nh(i,t=1){const e=new lt,n=new T(new Rt(.21*t,.15*t,.34*t,10),i.celadon);n.position.y=.17*t,e.add(n);const o=new T(new We(.205*t,.018*t,6,12),i.celadon);o.rotation.x=Math.PI/2,o.position.y=.34*t,Et(o),e.add(o);const s=new T(new li(.19*t,10),i.darkWood);s.rotation.x=-Math.PI/2,s.position.y=.33*t,Et(s),e.add(s);const r=5;for(let a=0;a<r;a++){const l=a/r*Math.PI*2+.3,c=(.58+a%3*.16)*t,d=new T(new Rt(.011*t,.016*t,c,6),i.foliage);d.position.set(Math.cos(l)*.05*t,.32*t+c/2,Math.sin(l)*.05*t),d.rotation.z=-Math.cos(l)*.18,d.rotation.x=Math.sin(l)*.18,Et(d),e.add(d);for(let h=0;h<3;h++){const f=l+(h-1)*.72,p=new T(new Kn(.068*t,.3*t,4),h%2===0?i.foliageBright:i.foliage);p.scale.set(1,1,.22),p.position.set(Math.cos(f)*.14*t,.34*t+c*(.68+h*.12),Math.sin(f)*.14*t),p.rotation.y=-f,p.rotation.z=-.82-h*.12,Et(p),e.add(p)}}return e}function Va(i,t,e,n=0){const o=new lt,s=new T(new Rt(.008,.008,i,6),t.darkIron);s.position.y=-i/2,Et(s),o.add(s);const r=-i-.17,a=new T(new Rt(.088,.105,.04,12),t.darkWood);a.position.y=r+.175,o.add(a);const l=new T(new Rt(.092,.075,.036,12),t.darkWood);l.position.y=r-.175,o.add(l);const c=gt({color:16765312,emissive:16751416,emissiveIntensity:1.35,shadeColor:9389590,shadeStrength:.35,wetness:0}),d=new T(new Fe(.18,14,10),c);d.scale.set(.92,1.05,.92),d.position.y=r,Et(d),o.add(d);for(const f of[-.07,0,.07]){const p=f===0?.168:.154,g=new T(new We(p,.006,5,14),t.darkWood);g.rotation.x=Math.PI/2,g.position.y=r+f,Et(g),o.add(g)}const h=new T(new Rt(.012,.022,.13,8),t.redLabel);return h.position.y=r-.255,Et(h),o.add(h),e.push({pivot:o,glowMat:c,baseIntensity:1.35,phase:n,swayAmp:.032}),o}function D1(i,t,e){const n=new lt,o=new T(new Rt(.01,.01,i,6),t.brassMetal);o.position.y=-i/2,Et(o),n.add(o);const s=-i-.23,r=new T(new Kn(.32,.11,6),t.darkWood);r.position.y=s+.21,n.add(r);const a=new T(new Fe(.028,8,6),t.brassMetal);a.position.y=s+.275,Et(a),n.add(a);const l=new T(new Rt(.22,.16,.06,6),t.darkWood);l.position.y=s-.2,n.add(l);const c=gt({color:16769182,emissive:16753724,emissiveIntensity:1.35,shadeColor:9061653,shadeStrength:.3,wetness:0}),d=new T(new Rt(.21,.175,.34,6),c);d.position.y=s,Et(d),n.add(d);for(let f=0;f<6;f++){const p=f/6*Math.PI*2+Math.PI/6,g=new T(new ft(.022,.36,.022),t.darkWood);g.position.set(Math.cos(p)*.205,s,Math.sin(p)*.205),g.rotation.y=-p,Et(g),n.add(g);const _=new T(new Kn(.016,.055,5),t.brassMetal);_.position.set(Math.cos(p)*.29,s+.175,Math.sin(p)*.29),_.rotation.z=-Math.cos(p)*.6,_.rotation.x=Math.sin(p)*.6,Et(_),n.add(_)}const h=new T(new Rt(.016,.032,.18,8),t.redLabel);return h.position.y=s-.31,Et(h),n.add(h),e.push({pivot:n,glowMat:c,baseIntensity:1.35,phase:1.9,swayAmp:.024}),n}function L1(i,t){const e=new lt,n=new T(new ft(.24,.22,.34),i.darkIron);n.position.y=.11,e.add(n);const o=new T(new ft(.246,.012,.346),i.cyanStrip);o.position.y=.214,Et(o),e.add(o);const s=new T(new We(.054,.01,6,14),i.brassMetal);s.rotation.y=Math.PI/2,s.position.set(-.123,.105,-.065),Et(s),e.add(s);const r=new T(new We(.028,.007,6,12),i.cyanStrip);r.rotation.y=Math.PI/2,r.position.set(-.123,.145,.085),Et(r),e.add(r);const a=[F.neonCyan,F.neonCyan,5699026,8099583,F.neonViolet,F.neonMagenta,F.warmGold,F.neonCyan],l=8;for(let c=0;c<l;c++){const d=new dn({color:a[c]});d.color.multiplyScalar(1.3);const h=new ft(.008,.072,.013);h.translate(0,.036,0);const f=new T(h,d);f.position.set(-.124,.026,-.02+c*.021),Et(f),e.add(f),t.push({mesh:f,freq:2.8+c*.75,phase:c*.92,minScale:.22,maxScale:1.05})}return e}function ao(i,t,e,n,o){const s=new lt,r=new T(new Rt(i,i*.78,t,12),n.bambooWeave);r.position.y=t/2,s.add(r);const a=new T(new We(i,.011,6,14),n.warmWood);a.rotation.x=Math.PI/2,a.position.y=t,Et(a),s.add(a);const l=gt({color:e,shadeColor:F.warmShade,shadeStrength:.52,wetness:.06}),c=new T(new Fe(i*.88,10,8,0,Math.PI*2,0,Math.PI*.52),l);c.scale.set(1,.52,1),c.position.y=t*.88,Et(c),s.add(c);const d=gt({color:new ee(e).offsetHSL(.03,.08,.1),shadeColor:F.warmShade,wetness:.05});for(let h=0;h<6;h++){const f=h/6*Math.PI*2+o()*.4,p=i*(.2+o()*.45),g=new T(new fo(i*.18,0),d);g.position.set(Math.cos(f)*p,t+i*(.14+(1-p/i)*.24),Math.sin(f)*p),g.rotation.set(o()*3,o()*3,o()*3),Et(g),s.add(g)}return s}function Is(i,t){const e=new lt;for(let n=0;n<i;n++){const o=new T(new Rt(.068,.04,.048,12),t.blueWhitePorcelain);o.position.y=.024+n*.032,Et(o),e.add(o)}return e}function Bl(i,t){const e=new lt,n=gt({color:t,shadeColor:F.warmShade,wetness:.08});for(let o=0;o<3;o++){const s=new T(new ft(.15,.042,.1),n);s.position.set(o%2*.01-.005,.021+o*.043,0),s.rotation.y=(o-1)*.06,Et(s),e.add(s);const r=new T(new ft(.032,.044,.104),i.brassMetal);r.position.copy(s.position),r.rotation.copy(s.rotation),Et(r),e.add(r)}return e}function zl(i){const t=new lt,e=new T(new ft(.07,.016,.05),i.darkWood);e.position.y=.008,Et(e),t.add(e);const n=new T(new ft(.068,.11,.012),i.lightWood);n.position.set(0,.068,0),n.rotation.x=-.18,Et(n),t.add(n);const o=new T(new fe(.048,.082),i.paperWarm);return o.position.set(0,.068,.008),o.rotation.x=-.18,Et(o),t.add(o),t}function Oh(i,t,e,n,o,s=0){const r=new lt,a=new T(new Rt(.014,.014,i+.08,8),n.darkWood);a.rotation.z=Math.PI/2,Et(a),r.add(a);for(const S of[-i*.36,i*.36]){const v=new T(new Rt(.005,.005,.18,5),n.darkIron);v.position.set(S,.09,0),Et(v),r.add(v)}const l=gt({color:16777215,map:e||null,emissive:1912132,emissiveIntensity:.25,shadeColor:F.coolShade,shadeStrength:.42,wetness:.06,side:Re}),c=new lt;c.position.y=-.012,r.add(c);const d=new fe(i,t*.52);d.translate(0,-t*.26,0);const h=d.attributes.uv;for(let S=0;S<h.count;S++)h.setY(S,.48+h.getY(S)*.52);const f=new T(d,l);Et(f),c.add(f);const p=new lt;p.position.y=-t*.52,c.add(p);const g=new fe(i,t*.48);g.translate(0,-t*.24,0);const _=g.attributes.uv;for(let S=0;S<_.count;S++)_.setY(S,_.getY(S)*.48);const m=new T(g,l);Et(m),p.add(m);const u=new T(new Rt(.007,.007,i,6),n.warmWood);return u.rotation.z=Math.PI/2,u.position.y=-t*.48,Et(u),p.add(u),o.push({upperPivot:c,lowerPivot:p,phase:s}),r}function I1(i,t){const e=new lt,n=new T(new Rt(.072,.088,.026,14),i.darkIron);n.position.y=.013,e.add(n);const o=new T(new qi(.036,.058,18),i.cyanStrip);o.rotation.x=-Math.PI/2,o.position.y=.028,Et(o),e.add(o);const s=Qo({map:null,color:F.neonCyan,accentColor:F.neonMagenta,opacity:.8}),r=new lt,a=.24;r.position.y=a,Et(r),e.add(r);const l=new T(new Rt(.115,.068,.018,16),s);l.position.y=-.04,Et(l),r.add(l);const c=[new pt(.045,-.03),new pt(.074,.015),new pt(.084,.068),new pt(.076,.072),new pt(.066,.022)],d=new T(new Di(c,16),s);Et(d),r.add(d);const h=new T(new We(.125,.007,6,20),s);return h.rotation.x=Math.PI*.42,h.position.y=.04,Et(h),r.add(h),t.push({mesh:r,material:s,baseY:a,amp:.032,speed:2.1,rotSpeed:.65,baseRotY:0,oscillateRot:!1,phase:2.2}),e}function Xa(i,t,e,n,o,{includeCyanStrip:s=!0}={}){const r=new lt,a=t/2-.028,l=i/2-.032,c=[-l,0,l];for(const _ of c)for(const m of[-a,a]){const u=new T(new ft(.046,e,.046),n.darkWood);u.position.set(m,e/2,_),r.add(u)}const d=[{y:.16,w:t},{y:.6,w:t*.96},{y:1.04,w:t*.9},{y:1.46,w:t*.84}];for(const _ of d){const m=new T(new ft(_.w,.032,i-.04),n.warmWood);m.position.y=_.y,r.add(m)}const h=new T(new ft(t*.86,.044,i+.04),n.darkWood);if(h.position.y=e-.022,r.add(h),s){const _=new T(new ft(.012,.012,i-.14),n.cyanStrip);_.position.set(-t/2+.015,1.022,0),Et(_),r.add(_)}const f=[5016143,14197304,12076600,7576664,13136956],p=[12075830,3897960,3429762,12880693],g=Math.max(4,Math.floor(i/.42));for(let _=0;_<d.length;_++){const m=d[_].y+.016;for(let u=0;u<g;u++){const S=-i*.42+u/(g-1)*(i*.84),v=(o()-.5)*.06,y=(_*3+u)%5;if(y===0){const E=n.jarPalette[(_+u)%n.jarPalette.length],b=hn(.072+o()*.026,.19+o()*.1,E,n,{withLabel:!0});b.position.set(v,m,S),r.add(b)}else if(y===1){const E=ao(.115,.1,f[(_+u)%f.length],n,o);E.position.set(v,m,S),r.add(E)}else if(y===2){const E=Bl(n,p[(_+u)%p.length]);E.position.set(v,m,S),E.rotation.y=Math.PI/2+(o()-.5)*.2,r.add(E)}else if(y===3){const E=Is(3+u%2,n);E.position.set(v,m,S),r.add(E)}else{const E=Os(.24,.28,n);E.position.set(v,m,S),r.add(E);const b=hn(.056,.145,n.jarPalette[(u+2)%n.jarPalette.length],n);b.position.set(v,m+.016,S-.05),r.add(b);const R=zl(n);R.position.set(v,m+.016,S+.07),R.rotation.y=Math.PI/2,r.add(R)}}}return r}function U1({textures:i={}}={}){const t=y1(20261128),e=M1(),n=b1(i,e),o=new lt;o.name="InteriorTeaHouse";const s=[],r=[],a=[],l=[],c=[],d=[],h=new lt;h.name="MainHallInterior",h.position.y=Ha,o.add(h);const f=Fh(1.38,.86,.42,n,{hasSmallHolo:!0,holoTexture:i.holoTeaMenu||null,holograms:a});f.name="MainTeaTablePrimary",f.position.set(-3.36,0,-3.28),h.add(f);const p=[[-3.78,-2.52,0],[-2.92,-2.52,1],[-3.36,-4.04,2]];for(const[oe,ae,ue]of p){const ln=Uh(n,ue);ln.position.set(oe,0,ae),h.add(ln)}const g=Fh(1.2,.78,.4,n);g.name="MainTeaTableSecondary",g.position.set(-1.46,0,-3.38),h.add(g);const _=[[-1.68,-2.66,3],[-1.12,-2.68,0],[-1.46,-4.1,1]];for(const[oe,ae,ue]of _){const ln=Uh(n,ue);ln.position.set(oe,0,ae),h.add(ln)}const m=C1(n,e,c);m.name="TeaBrewingStoveStation",m.position.set(-4.68,0,-3.02),m.rotation.y=.22,h.add(m);const u=A1(n);u.name="FoldingLatticeScreen",u.position.set(-5.36,0,-4.62),u.rotation.y=Math.PI*.36,h.add(u);const S=R1(n,t);S.name="BoguCurioBookcase",S.position.set(-3.84,0,-5.92),h.add(S);const v=new lt;v.name="BackStorageCabinet",v.position.set(-1.56,0,-5.94);const y=new T(new ft(1.6,.92,.46),n.darkWood);y.position.y=.46,v.add(y);const E=new T(new ft(1.66,.045,.5),n.warmWood);E.position.y=.94,v.add(E);for(let oe=-1;oe<=1;oe++){const ae=new T(new ft(.47,.72,.025),n.warmWood);ae.position.set(oe*.51,.48,.232),v.add(ae);const ue=new T(new We(.022,.005,6,10),n.brassMetal);ue.position.set(oe*.51+.14,.5,.252),Et(ue),v.add(ue)}const b=hn(.095,.26,n.celadon,n);b.position.set(-.52,.962,.02);const R=hn(.082,.22,n.cobaltGlaze,n);R.position.set(-.26,.962,-.02);const C=Os(.42,.26,n);C.position.set(.28,.962,.02);const M=Vr(1,n.ochreGlaze);M.position.set(.22,.978,.01);const w=Xr(n,n.blueWhitePorcelain);w.position.set(.38,.978,.04),v.add(b,R,C,M,w),h.add(v);const I=new lt;I.name="WallGlowingTeaMenuScreen",I.position.set(-1.56,1.72,-6.22);const B=new T(new ft(1.66,.86,.06),n.darkIron);I.add(B);const O=new Aa({color:16777215,map:i.holoTeaMenu||null,emissive:6482175,emissiveMap:i.holoTeaMenu||null,emissiveIntensity:1.28,roughness:.25,metalness:.05}),U=new T(new fe(1.56,.76),O);U.position.z=.034,Et(U),I.add(U);const j=new T(new ft(1.66,.018,.07),n.cyanStrip);j.position.y=.43;const $=j.clone();$.position.y=-.43,Et(j),Et($),I.add(j,$),h.add(I),r.push({material:O,baseIntensity:1.28,phase:.4});const rt=new lt;rt.name="WallCoolLightbox",rt.position.set(-5.54,1.72,-6.22);const H=new T(new ft(.84,.62,.075),n.darkIron);rt.add(H);const _t=new Aa({color:16777215,map:e.coolLightbox||null,emissive:5825279,emissiveMap:e.coolLightbox||null,emissiveIntensity:1.32,roughness:.22}),Tt=new T(new fe(.76,.54),_t);Tt.position.z=.041,Et(Tt),rt.add(Tt),h.add(rt),r.push({material:_t,baseIntensity:1.32,phase:2.7});const mt=new lt;mt.name="WarmLatticePartition",mt.position.set(-.48,0,-4.92);const Lt=1.46,qt=2.34,et=new T(new ft(.07,qt,.07),n.darkWood);et.position.set(0,qt/2,-Lt/2);const Q=et.clone();Q.position.z=Lt/2,mt.add(et,Q);const bt=new T(new ft(.065,.06,Lt),n.darkWood);bt.position.y=qt-.03;const Ft=new T(new ft(.06,.045,Lt),n.darkWood);Ft.position.y=.68;const z=new T(new ft(.042,.64,Lt-.08),n.warmWood);z.position.y=.34,mt.add(bt,Ft,z);for(let oe=-3;oe<=3;oe++){const ae=new T(new ft(.024,qt-.74,.022),n.lightWood);ae.position.set(0,.7+(qt-.74)/2,oe*.18),Et(ae),mt.add(ae)}for(let oe=1;oe<=5;oe++){const ae=new T(new ft(.024,.022,Lt-.08),n.lightWood);ae.position.set(0,.68+oe*.27,0),Et(ae),mt.add(ae)}h.add(mt);const st=new lt;st.name="BackroomHalfAjarDoor",st.position.set(.36,0,-6.22);const G=.96,at=2.12,ht=new T(new ft(.08,at,.1),n.darkWood);ht.position.set(-G/2,at/2,0);const ut=ht.clone();ut.position.x=G/2;const D=new T(new ft(G+.12,.09,.11),n.darkWood);D.position.set(0,at+.045,0),st.add(ht,ut,D);const wt=new T(new fe(G-.08,at-.04),n.warmGlowBackdrop);wt.position.set(0,at/2,-.042),Et(wt),st.add(wt);const q=new lt;q.position.set(-G/2+.04,0,.02),q.rotation.y=-.44;const tt=new T(new ft(G-.08,at-.04,.042),n.warmWood);tt.position.set((G-.08)/2,(at-.04)/2,0),q.add(tt);const J=new T(new ft(G-.26,.72,.052),n.paperWarm);J.position.set((G-.08)/2,1.48,0),Et(J),q.add(J);const St=new T(new Fe(.026,8,6),n.brassMetal);St.position.set(G-.22,1.02,.04),Et(St),q.add(St),st.add(q),h.add(st);const W=new lt;W.name="CyberTeaBarCounter",W.position.set(.48,0,-3.45);const A=.72,x=2.02,N=.86,V=new T(new ft(A-.06,N-.05,x-.06),n.warmWood);V.position.y=(N-.05)/2,W.add(V);const K=new T(new ft(A,.052,x),n.darkWood);K.position.y=N-.026,W.add(K);for(let oe=-5;oe<=5;oe++){const ae=new T(new ft(.022,N-.14,.052),n.darkWood);ae.position.set(-A/2+.02,(N-.06)/2,oe*.165),Et(ae),W.add(ae)}const Z=new T(new ft(.016,.016,x-.1),n.cyanStrip);Z.position.set(-A/2+.01,N-.062,0),Et(Z),W.add(Z);const xt=new T(new ft(.28,.018,.42),n.darkIron);xt.position.set(-.08,N+.022,.42),xt.rotation.z=.24,W.add(xt);const yt=new dn({map:e.touchPanel||null,color:16777215,transparent:!0,opacity:.92}),Ct=new T(new fe(.38,.24),yt);Ct.position.set(-.088,N+.036,.42),Ct.rotation.order="YXZ",Ct.rotation.y=-Math.PI/2,Ct.rotation.x=-Math.PI/2+.24,Et(Ct),W.add(Ct);const Kt=new T(new Rt(.085,.1,.026,14),n.darkIron);Kt.position.set(-.02,N+.013,-.14),W.add(Kt);const it=new T(new qi(.042,.068,16),n.cyanStrip);it.rotation.x=-Math.PI/2,it.position.set(-.02,N+.028,-.14),Et(it),W.add(it);const ct=Qo({map:i.holoTeaMenu||null,color:F.neonCyan,accentColor:F.neonMagenta,opacity:.86}),It=new T(new fe(.56,.56),ct),Ut=N+.28;It.position.set(-.02,Ut,-.14),It.rotation.y=-Math.PI*.28,Et(It),W.add(It),a.push({mesh:It,material:ct,baseY:Ut,amp:.035,speed:1.55,rotSpeed:.22,baseRotY:-Math.PI*.28,oscillateRot:!0,phase:0});const Pt=L1(n,l);Pt.position.set(.08,N,-.72),W.add(Pt);const Zt=new lt;Zt.position.set(-.12,N,.8);const se=new T(new ft(.1,.02,.18),n.darkIron);se.position.y=.01;const pe=new T(new ft(.024,.16,.16),n.darkIron);pe.position.set(0,.09,0),pe.rotation.z=.18;const k=new T(new fe(.13,.12),n.cyanStrip);k.position.set(-.016,.09,0),k.rotation.y=-Math.PI/2,Et(k),Zt.add(se,pe,k),W.add(Zt);const Nt=hn(.072,.18,n.celadon,n);Nt.position.set(.16,N,.16);const dt=Is(3,n);dt.position.set(.16,N,.66),W.add(Nt,dt),h.add(W);const vt=P1(n);vt.name="OilPaperUmbrellaStand",vt.position.set(-5.62,0,-2.26),h.add(vt);const zt=Nh(n,1.05);zt.name="IndoorPlantWest",zt.position.set(-5.58,0,-3.68),h.add(zt);const Ot=Nh(n,.86);Ot.name="IndoorPlantEast",Ot.position.set(.96,0,-2.18),h.add(Ot);const re=new lt;re.name="WarmLintelShortCurtain",re.position.set(-2.4,2.28,-1.98);const Me=new T(new Rt(.016,.016,2.24,8),n.darkWood);Me.rotation.z=Math.PI/2,Et(Me),re.add(Me);const Ge=4;for(let oe=0;oe<Ge;oe++){const ae=-.81+oe*.54,ue=new T(new ft(.49,.44,.016),n.creamFabric);ue.position.set(ae,-.23,0),Et(ue),re.add(ue);const ln=new T(new ft(.49,.032,.02),n.warmWood);ln.position.set(ae,-.43,0),Et(ln),re.add(ln)}h.add(re);const ye=2.58,xn=[[-4.42,-3.08,.56,.2],[-2.42,-2.42,.5,1.4],[.42,-3.38,.54,2.6]];for(const[oe,ae,ue,ln]of xn){const ni=Va(ue,n,s,ln);ni.position.set(oe,ye,ae),h.add(ni)}const Sn=D1(.54,n,s);Sn.name="HexagonalPalaceLantern",Sn.position.set(-2.35,ye,-4.38),h.add(Sn);const Je=new lt;Je.name="EastWingTeaShop",Je.position.y=Ha,o.add(Je);const an=new lt;an.name="StreetFacingShopCounter",an.position.set(3,0,2);const Cn=2.28,Bn=.78,ke=.82,qn=new T(new ft(Cn-.06,ke-.05,Bn-.06),n.warmWood);qn.position.y=(ke-.05)/2,an.add(qn);const zn=new T(new ft(Cn,.052,Bn),n.darkWood);zn.position.y=ke-.026,an.add(zn);for(let oe=-1;oe<=1;oe++){const ae=new T(new ft(.62,.56,.024),n.darkWood);ae.position.set(oe*.7,.4,Bn/2-.022),an.add(ae)}const kn=new T(new ft(Cn-.14,.016,.016),n.cyanStrip);kn.position.set(0,ke-.062,Bn/2-.01),Et(kn),an.add(kn);const Ve=new T(new ft(1.42,.11,.52),n.warmWood);Ve.position.set(-.34,ke+.055,-.06);const Qe=new T(new ft(1.36,.11,.28),n.lightWood);Qe.position.set(-.34,ke+.165,-.18),an.add(Ve,Qe);const me=[[-.86,.075,.21,n.celadon],[-.6,.088,.25,n.cobaltGlaze],[-.32,.072,.19,n.ochreGlaze],[-.04,.085,.24,n.terracottaClay],[.2,.068,.18,n.plumGlaze]];for(const[oe,ae,ue,ln]of me){const ni=hn(ae,ue,ln,n,{withLabel:!0});ni.position.set(oe,ke+.22,-.18),an.add(ni)}const Wn=ao(.125,.1,4951890,n,t);Wn.position.set(-.82,ke+.11,.08);const Ye=ao(.125,.1,14460988,n,t);Ye.position.set(-.5,ke+.11,.08);const pn=ao(.12,.095,12732475,n,t);pn.position.set(-.18,ke+.11,.08),an.add(Wn,Ye,pn);const Zn=Bl(n,3108195);Zn.position.set(.16,ke+.11,.08),an.add(Zn);const jn=Is(4,n);jn.position.set(-.78,ke,.28);const gi=Is(3,n);gi.position.set(-.58,ke,.29);const P=Os(.34,.22,n);P.position.set(-.18,ke,.26);const X=Vr(.9,n.porcelainWhite);X.position.set(-.24,ke+.016,.26);const nt=Xr(n,n.blueWhitePorcelain);nt.position.set(-.08,ke+.016,.28);const ot=zl(n);ot.position.set(-.34,ke+.11,.2);const Y=zl(n);Y.position.set(.32,ke,.28),an.add(jn,gi,P,X,nt,ot,Y);const At=I1(n,a);At.name="FloatingHoloTeacup",At.position.set(.76,ke,.02),an.add(At),Je.add(an);const kt=ao(.17,.22,5672276,n,t);kt.position.set(1.94,0,1.32);const Vt=ao(.15,.19,13933374,n,t);Vt.position.set(4.12,0,1.28),Je.add(kt,Vt);const Xt=Xa(2.8,.54,1.72,n,t,{includeCyanStrip:!0});Xt.name="CourtyardFacingDisplayRack",Xt.position.set(1.92,0,-.35),Je.add(Xt);const Qt=Xa(3.04,.58,1.68,n,t,{includeCyanStrip:!0});Qt.name="AlleyFacingDisplayRack",Qt.position.set(4.06,0,-.62),Qt.rotation.y=Math.PI,Je.add(Qt);const ne=Xa(2.44,.5,2.08,n,t,{includeCyanStrip:!0});ne.name="EastWingRearCabinet",ne.position.set(3,0,-4.96),ne.rotation.y=-Math.PI/2,Je.add(ne);const jt=new lt;jt.name="ShopPrepTable",jt.position.set(3.04,0,-3.38);const le=1.32,xe=.72,Ae=.76,be=new T(new ft(le,.046,xe),n.warmWood);be.position.y=Ae-.023,jt.add(be);const ce=new T(new ft(le-.1,.03,xe-.1),n.darkWood);ce.position.y=.22,jt.add(ce);for(const oe of[-le/2+.055,le/2-.055])for(const ae of[-xe/2+.055,xe/2-.055]){const ue=new T(new ft(.055,Ae-.04,.055),n.darkWood);ue.position.set(oe,(Ae-.04)/2,ae),jt.add(ue)}const ie=Os(.46,.32,n);ie.position.set(-.26,Ae,0);const qe=hn(.088,.24,n.celadon,n);qe.position.set(.32,Ae,-.1);const Se=hn(.078,.2,n.ochreGlaze,n);Se.position.set(.48,Ae,.12);const mn=Is(4,n);mn.position.set(-.28,Ae+.016,-.02);const Gn=Bl(n,12075830);Gn.position.set(.06,Ae,.1);const tn=ao(.16,.18,5147734,n,t);tn.position.set(-.26,.235,0);const Xe=hn(.12,.28,n.terracottaClay,n);Xe.position.set(.26,.235,0),jt.add(ie,qe,Se,mn,Gn,tn,Xe),Je.add(jt);const De=2.4,Ze=new lt;Ze.name="NeonPriceBoard",Ze.position.set(2.98,1.5,1.98);for(const oe of[-.56,.56]){const ae=new T(new Rt(.009,.009,.56,6),n.darkIron);ae.position.set(oe,.62,0),Et(ae),Ze.add(ae)}const gn=new T(new ft(1.48,.72,.065),n.darkIron);Ze.add(gn);const je=new Aa({color:16777215,map:i.neonPriceBoard||null,emissive:6482175,emissiveMap:i.neonPriceBoard||null,emissiveIntensity:1.36,roughness:.2}),en=new T(new fe(1.4,.64),je);en.position.z=.036,Et(en);const ei=new T(new fe(1.4,.64),je);ei.position.z=-.036,ei.rotation.y=Math.PI,Et(ei),Ze.add(en,ei);const In=new T(new ft(1.5,.02,.075),n.cyanStrip);In.position.y=.36;const go=new T(new ft(1.5,.02,.075),n.magentaStrip);go.position.y=-.36,Et(In),Et(go),Ze.add(In,go),Je.add(Ze),r.push({material:je,baseIntensity:1.36,phase:4.3});const fs=new dn({map:i.circuitRunes||null,color:F.neonCyan,transparent:!0,opacity:.88,side:Re});fs.color.multiplyScalar(1.25);const Gs=[{pos:[1.62,1.88,-2.55],rotY:-Math.PI/2,w:.38,h:.38},{pos:[4.38,1.86,-2.68],rotY:Math.PI/2,w:.4,h:.4},{pos:[3,2.22,-5.22],rotY:0,w:.56,h:.32}];for(const oe of Gs){const ae=new T(new fe(oe.w,oe.h),fs);ae.position.set(oe.pos[0],oe.pos[1],oe.pos[2]),ae.rotation.y=oe.rotY,Et(ae),Je.add(ae)}const Zi=Oh(.34,.78,i.teaBanner||null,n,d,0);Zi.name="TeaClothBannerSW",Zi.position.set(1.74,2.16,2.44),Zi.rotation.y=.28,Je.add(Zi);const ji=Oh(.34,.74,i.teaBanner||null,n,d,1.7);ji.name="TeaClothBannerSE",ji.position.set(4.24,2.12,2.38),ji.rotation.y=-.32,Je.add(ji);const _o=Va(.46,n,s,3.8);_o.position.set(2.98,De,-.45);const vo=Va(.48,n,s,5.1);vo.position.set(2.98,De,-3.35),Je.add(_o,vo),w1(o,!0,!0),Oe(h,{threshold:35,color:F.outlineInk,opacity:.68}),Oe(Je,{threshold:36,color:F.outlineInk,opacity:.66});function ps(oe,ae){var ln,ni;const ue=Number.isFinite(oe)?oe:0;for(let Pe=0;Pe<s.length;Pe++){const $t=s[Pe];$t.pivot.rotation.z=Math.sin(ue*1.15+$t.phase)*$t.swayAmp,$t.pivot.rotation.x=Math.cos(ue*.85+$t.phase*1.3)*($t.swayAmp*.65);const nn=.94+.08*Math.sin(ue*2.4+$t.phase)+.03*Math.sin(ue*6.7+$t.phase);$t.glowMat.emissiveIntensity=$t.baseIntensity*nn}for(let Pe=0;Pe<r.length;Pe++){const $t=r[Pe],nn=Math.sin(ue*.72+$t.phase)*Math.sin(ue*1.93+$t.phase*1.7);let _i=1;nn>.88&&(_i=Math.sin(ue*42+$t.phase)>.2?.66:.96),$t.material.emissiveIntensity=$t.baseIntensity*_i}for(let Pe=0;Pe<a.length;Pe++){const $t=a[Pe];(ni=(ln=$t.material)==null?void 0:ln.uniforms)!=null&&ni.uTime&&($t.material.uniforms.uTime.value=ue),$t.mesh.position.y=$t.baseY+Math.sin(ue*$t.speed+$t.phase)*$t.amp,$t.oscillateRot?$t.mesh.rotation.y=$t.baseRotY+Math.sin(ue*.7+$t.phase)*.16:$t.mesh.rotation.y=$t.baseRotY+ue*$t.rotSpeed}for(let Pe=0;Pe<l.length;Pe++){const $t=l[Pe],nn=.5+.32*Math.sin(ue*$t.freq+$t.phase)+.18*Math.cos(ue*($t.freq*1.7)-$t.phase),_i=$t.minScale+Math.max(0,Math.min(1,nn))*($t.maxScale-$t.minScale);$t.mesh.scale.y=_i}for(let Pe=0;Pe<c.length;Pe++){const $t=c[Pe],nn=(ue*$t.speed+$t.phase)%1;$t.mesh.position.y=$t.originY+nn*$t.riseHeight,$t.mesh.position.x=$t.originX+Math.sin(ue*1.6+$t.phase*6.28)*(.02+nn*.045),$t.mesh.position.z=$t.originZ+Math.cos(ue*1.3+$t.phase*6.28)*(.015+nn*.03);const _i=.65+nn*.85,So=.72+nn*.55;$t.mesh.scale.set(_i,So,1);const ms=Math.min(1,nn/.22),Hs=Math.max(0,(1-nn)/.55);$t.material.opacity=Math.min(ms,Hs)*.42}for(let Pe=0;Pe<d.length;Pe++){const $t=d[Pe],nn=.65+.35*Math.sin(ue*.65+$t.phase);$t.upperPivot.rotation.x=(.07+Math.sin(ue*1.9+$t.phase)*.085)*nn,$t.upperPivot.rotation.z=Math.cos(ue*1.35+$t.phase)*.035*nn,$t.lowerPivot.rotation.x=(.05+Math.sin(ue*2.6+$t.phase-.7)*.11)*nn}}ps(0);let Ni=0;o.traverse(oe=>{oe.isMesh&&!oe.userData.isOutline&&(Ni+=1)});const xo={module:"interiorTeaHouse",floorY:Ha,meshCount:Ni,lanternCount:s.length,hologramCount:a.length,flickerPanelCount:r.length,spectrumBarCount:l.length,steamPlaneCount:c.length,clothBannerCount:d.length,boundsContract:{mainHall:{minX:-6.1,maxX:1.3,minZ:-6.4,maxZ:-1.9},eastWing:{minX:1.5,maxX:4.5,minZ:-5.4,maxZ:2.7}}};return{group:o,update:ps,diagnostics:xo}}function F1(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Fn(i,t=!0,e=!0){return i.traverse(n=>{var o;n.isMesh&&!((o=n.userData)!=null&&o.isOutline)&&(n.castShadow=t,n.receiveShadow=e)}),i}function Ya(i,t,e,n,o=8){const s=i.computeFrenetFrames(t,!1),r=[],a=[],l=[],c=[],d=new L,h=new L;for(let g=0;g<=t;g++){const _=g/t,m=i.getPointAt(_),u=s.normals[g],S=s.binormals[g],v=1+Math.sin(_*Math.PI*5)*.06,y=Ko.lerp(e,n,Math.pow(_,.85))*v;for(let E=0;E<=o;E++){const b=E/o*Math.PI*2,R=Math.sin(b),C=-Math.cos(b);h.x=C*u.x+R*S.x,h.y=C*u.y+R*S.y,h.z=C*u.z+R*S.z,h.normalize(),d.x=m.x+y*h.x,d.y=m.y+y*h.y,d.z=m.z+y*h.z,r.push(d.x,d.y,d.z),a.push(h.x,h.y,h.z),l.push(E/o,_)}}const f=o+1;for(let g=0;g<t;g++)for(let _=0;_<o;_++){const m=g*f+_,u=(g+1)*f+_,S=(g+1)*f+(_+1),v=g*f+(_+1);c.push(m,u,v),c.push(u,S,v)}const p=new ze;return p.setAttribute("position",new de(r,3)),p.setAttribute("normal",new de(a,3)),p.setAttribute("uv",new de(l,2)),p.setIndex(c),p}function qa(i=1.15,t=.42,e=.32){const s=[],r=[],a=[];for(let d=0;d<=12;d++){const h=d/12,f=h<.12?Ko.lerp(.08,.42,h/.12):Math.sin(Math.pow((h-.06)/.94,.72)*Math.PI),p=Math.max(.014,f*t*.5),g=h*i,_=Math.sin(h*Math.PI*.85)*e-Math.pow(h,2.4)*(e*.95);for(let m=0;m<=6;m++){const u=m/6,S=(u-.5)*2,v=Math.abs(S)*.045*f-Math.pow(Math.abs(S),2.4)*.032,y=S*p,E=_+v;s.push(y,E,g),r.push(u,h)}}const l=7;for(let d=0;d<12;d++)for(let h=0;h<6;h++){const f=d*l+h,p=(d+1)*l+h,g=(d+1)*l+(h+1),_=d*l+(h+1);a.push(f,_,p),a.push(p,_,g)}const c=new ze;return c.setAttribute("position",new de(s,3)),c.setAttribute("uv",new de(r,2)),c.setIndex(a),c.computeVertexNormals(),c}function N1(i=.28,t=.046){const e=[0,0,0,-t*.5,.008,i*.36,t*.5,.008,i*.36,-t*.34,.002,i*.72,t*.34,.002,i*.72,0,-.022,i],n=[.5,0,0,.36,1,.36,.15,.72,.85,.72,.5,1],o=[0,2,1,1,2,3,2,4,3,3,4,5],s=new ze;return s.setAttribute("position",new de(e,3)),s.setAttribute("uv",new de(n,2)),s.setIndex(o),s.computeVertexNormals(),s}function O1(){if(typeof document>"u")return null;const i=512,t=document.createElement("canvas");t.width=i,t.height=i;const e=t.getContext("2d");if(!e)return null;const n=i*.5,o=i*.5,s=i*.49,r=e.createRadialGradient(n,o,12,n,o,s);r.addColorStop(0,"#6B241A"),r.addColorStop(.14,"#D95E3E"),r.addColorStop(.48,"#C84B3C"),r.addColorStop(.82,"#B54035"),r.addColorStop(.94,"#8A2820"),r.addColorStop(1,"#5A1B16"),e.fillStyle=r,e.fillRect(0,0,i,i),e.strokeStyle="rgba(255, 224, 172, 0.55)",e.lineWidth=5,e.beginPath(),e.arc(n,o,s*.76,0,Math.PI*2),e.stroke(),e.strokeStyle="rgba(255, 186, 98, 0.48)",e.lineWidth=3,e.beginPath(),e.arc(n,o,s*.68,0,Math.PI*2),e.stroke();for(let l=0;l<16;l++){const c=l/16*Math.PI*2+.1,d=n+Math.cos(c)*s*.54,h=o+Math.sin(c)*s*.54;e.fillStyle=l%2===0?"rgba(255, 232, 194, 0.62)":"rgba(255, 198, 124, 0.52)",e.beginPath(),e.arc(d,h,9,0,Math.PI*2),e.fill(),e.beginPath(),e.arc(d+Math.cos(c+.5)*14,h+Math.sin(c+.5)*14,5,0,Math.PI*2),e.fill()}e.strokeStyle="rgba(54, 18, 14, 0.55)",e.lineWidth=2.4;for(let l=0;l<24;l++){const c=l/24*Math.PI*2;e.beginPath(),e.moveTo(n,o),e.lineTo(n+Math.cos(c)*s,o+Math.sin(c)*s),e.stroke()}const a=new Yi(t);return a.colorSpace=sn,a.anisotropy=4,a.needsUpdate=!0,a}function Za(i,t,e="#38E8FF"){if(typeof document>"u")return null;const n=256,o=128,s=document.createElement("canvas");s.width=n,s.height=o;const r=s.getContext("2d");if(!r)return null;r.fillStyle="#0D1829",r.fillRect(0,0,n,o),r.strokeStyle=e,r.lineWidth=5,r.strokeRect(8,8,n-16,o-16),r.fillStyle=e,r.fillRect(18,18,10,o-36),r.fillStyle="#E8FCFF",r.font='bold 34px "Noto Sans SC", "Microsoft YaHei", sans-serif',r.textAlign="left",r.textBaseline="middle",r.fillText(i,42,48),r.fillStyle="#FFBC63",r.font="bold 18px monospace",r.fillText(t,42,90);const a=new Yi(s);return a.colorSpace=sn,a.needsUpdate=!0,kl=a,a}let kl=null;function B1(){if(kl)return kl;if(typeof document>"u")return null;const i=128,t=document.createElement("canvas");t.width=i,t.height=i;const e=t.getContext("2d");if(!e)return null;const n=i*.5,o=e.createRadialGradient(n,n,4,n,n,n);o.addColorStop(0,"rgba(255, 168, 96, 0.78)"),o.addColorStop(.28,"rgba(255, 118, 56, 0.42)"),o.addColorStop(.62,"rgba(255, 86, 40, 0.12)"),o.addColorStop(1,"rgba(255, 70, 32, 0.0)"),e.fillStyle=o,e.fillRect(0,0,i,i);const s=new Yi(t);return s.colorSpace=sn,s.needsUpdate=!0,s}function ja({color:i=9169151,opacity:t=.05}={}){return new $e({transparent:!0,depthWrite:!1,blending:Vi,side:Re,uniforms:{uColor:{value:new ee(i)},uOpacity:{value:t}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;

      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4( position, 1.0 );
        vNormalView = normalize( normalMatrix * normal );
        vViewDir = normalize( -mvPos.xyz );
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uOpacity;

      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;

      void main() {
        // Vertical attenuation: soft near bottom open rim (vUv.y = 0) and feathered near apex (vUv.y = 1)
        float verticalFade = smoothstep( 0.0, 0.46, vUv.y ) * smoothstep( 1.0, 0.80, vUv.y );
        // Fresnel edge fade: bright along center axis, zero at silhouette edges
        float ndv = abs( dot( normalize( vNormalView ), normalize( vViewDir ) ) );
        float edgeFade = pow( ndv, 1.85 );

        float alpha = verticalFade * edgeFade * uOpacity;
        if ( alpha < 0.001 ) discard;
        gl_FragColor = vec4( uColor, alpha );
      }
    `})}function z1({textures:i={}}={}){const t=F1(208809),e=new lt;e.name="StreetCyberAndFoliage";const n=[],o=[],s=[],r=[],a=[],l=[],c=[],d=[],h=[],f=gt({color:2766149,shadeColor:F.coolShade,wetness:.42,roughness:.4}),p=gt({color:6123138,shadeColor:F.coolShade,wetness:.5,roughness:.35}),g=gt({color:10906178,map:i.warmWood||null,shadeColor:F.warmShade,wetness:.45,roughness:.45}),_=gt({color:7554346,map:i.warmWood||null,shadeColor:F.warmShade,wetness:.48,roughness:.5}),m=gt({color:F.darkWood,shadeColor:F.warmShade,wetness:.35,roughness:.55}),u=gt({color:7307153,shadeColor:F.coolShade,wetness:.46,roughness:.48}),S=gt({color:F.wetStoneDark,shadeColor:F.coolShade,wetness:.52,roughness:.42}),v=new dn({color:13956351,transparent:!0,opacity:.82,depthWrite:!1}),y=new Fe(.015,7,6);function E(z,st,G,at,ht=1){const ut=new T(y,v);return ut.position.set(st,G,at),ut.scale.set(ht,ht*.72,ht*1.15),ut.userData.noOutline=!0,z.add(ut),ut}function b(z,st,G,at,ht){n.push({pivot:z,baseRotX:z.rotation.x,baseRotZ:z.rotation.z,ampX:st,ampZ:G,speed:at,phase:ht})}const R=new lt;R.name="GardenFoliage",e.add(R);{const z=new lt;z.name="AncientPine",z.position.set(Ht.ancientPine.x,Ht.ancientPine.y,Ht.ancientPine.z),R.add(z);const st=gt({color:4928294,shadeColor:F.warmShade,wetness:.34,roughness:.65}),G=gt({color:2246722,shadeColor:F.foliageShade,wetness:.42,roughness:.5}),at=gt({color:F.pineNeedle,shadeColor:F.foliageShade,wetness:.55,roughness:.42}),ht=gt({color:F.pineLight,shadeColor:F.foliageShade,wetness:.68,wetSpecColor:F.wetSpecCool,roughness:.34}),ut=new T(new Rt(.46,.62,.22,12),G);ut.position.y=.08,z.add(ut);for(let W=0;W<8;W++){const A=W/8*Math.PI*2+.18,x=new T(new fo(.14+W%3*.03,0),S);x.position.set(Math.cos(A)*.56,.09,Math.sin(A)*.56),x.scale.set(1.2,.72,1),x.rotation.set(W*.4,A,W*.2),z.add(x)}const D=[[new L(0,.36,0),new L(-.28,.14,.24),new L(-.52,.02,.44)],[new L(0,.32,0),new L(.24,.14,.22),new L(.46,.02,.34)],[new L(0,.32,0),new L(-.22,.12,-.26),new L(-.44,.02,-.42)]];for(const W of D){const A=new T(Ya(new Wo(W),8,.11,.035,6),st);z.add(A),Nn(A,{scale:1.04})}const wt=new Wo([new L(0,.1,0),new L(-.38,.9,.4),new L(-.54,1.8,.26),new L(-.18,2.7,-.05),new L(-.48,3.66,-.2),new L(-.14,4.52,-.16)]),q=new T(Ya(wt,26,.22,.065,9),st);q.name="AncientPineTrunk",z.add(q),Nn(q,{scale:1.04});const tt=[{pts:[new L(-.46,1.56,.3),new L(-.6,1.98,1.15),new L(-.5,2.38,1.98)],r0:.115,r1:.042},{pts:[new L(-.52,1.96,.22),new L(-.8,2.26,.44),new L(-.96,2.4,.66)],r0:.095,r1:.036},{pts:[new L(-.22,2.64,-.02),new L(.32,2.86,.38),new L(.88,2.98,.56)],r0:.092,r1:.035},{pts:[new L(-.44,3.48,-.16),new L(-.74,3.72,-.08),new L(-.94,3.84,.06)],r0:.082,r1:.032},{pts:[new L(-.38,3.86,-.2),new L(.28,4.08,-.32),new L(.92,4.18,-.3)],r0:.078,r1:.03},{pts:[new L(-.3,4.12,-.18),new L(-.24,4.32,.38),new L(-.14,4.44,.82)],r0:.068,r1:.028}];for(const W of tt){const A=new T(Ya(new Wo(W.pts),14,W.r0,W.r1,7),st);z.add(A),Nn(A,{scale:1.045})}const J=[{pos:[-.5,2.46,2.02],rx:.7,ry:.24,rz:.6},{pos:[-.16,2.28,1.56],rx:.56,ry:.2,rz:.48},{pos:[-.94,2.5,.7],rx:.64,ry:.23,rz:.54},{pos:[.92,3.06,.58],rx:.74,ry:.25,rz:.6},{pos:[.22,3.22,.74],rx:.62,ry:.22,rz:.52},{pos:[-.92,3.92,.06],rx:.66,ry:.24,rz:.56},{pos:[.95,4.26,-.3],rx:.76,ry:.26,rz:.6},{pos:[-.14,4.52,.82],rx:.68,ry:.24,rz:.56},{pos:[-.18,4.74,-.16],rx:.9,ry:.3,rz:.72},{pos:[.34,4.56,.26],rx:.64,ry:.24,rz:.54}],St=new nc(1,1);J.forEach((W,A)=>{const x=new lt;x.position.set(W.pos[0],W.pos[1],W.pos[2]),z.add(x);const N=new T(St,G);N.scale.set(W.rx*.92,W.ry*.68,W.rz*.92),N.position.set(0,-W.ry*.35,0),x.add(N);const V=new T(St,at);V.scale.set(W.rx,W.ry,W.rz),V.rotation.y=A*.7,x.add(V),Nn(V,{scale:1.036});const K=5;for(let xt=0;xt<K;xt++){const yt=xt/K*Math.PI*2+A*.45,Ct=.38+t()*.22,Kt=new T(St,xt%2===0?ht:at);Kt.scale.set(W.rx*(.42+t()*.16),W.ry*(.58+t()*.18),W.rz*(.42+t()*.16)),Kt.position.set(Math.cos(yt)*W.rx*Ct,W.ry*(.14+xt%2*.18),Math.sin(yt)*W.rz*Ct),Kt.rotation.set(t()*.2,yt,t()*.2),x.add(Kt)}const Z=new T(St,ht);Z.scale.set(W.rx*.56,W.ry*.52,W.rz*.54),Z.position.set(-W.rx*.08,W.ry*.46,W.rz*.06),x.add(Z),b(x,.022,.028,1.35+A%3*.18,A*.85)}),Fn(z,!0,!0)}{const z=new lt;z.name="BambooGroves",R.add(z);const st=gt({color:F.bambooGreen,shadeColor:F.foliageShade,wetness:.58,roughness:.32}),G=gt({color:8235128,shadeColor:F.foliageShade,wetness:.5,roughness:.38}),at=gt({color:5210968,shadeColor:F.foliageShade,wetness:.64,roughness:.3,side:Re}),ht=gt({color:7250284,shadeColor:F.foliageShade,wetness:.68,roughness:.28,side:Re}),ut=N1(.32,.052),D=new We(1,.2,6,10);D.rotateX(Math.PI*.5),[{x:-6.82,y:Bt.street,z:-4.45,h:3.9,r:.036,leanX:.04,leanZ:.03},{x:-6.66,y:Bt.street,z:-4.15,h:3.35,r:.032,leanX:-.02,leanZ:.02},{x:-6.86,y:Bt.street,z:-3.65,h:4.15,r:.038,leanX:.04,leanZ:-.04},{x:-6.74,y:Bt.street,z:-2.35,h:3.65,r:.034,leanX:-.01,leanZ:.04},{x:-6.84,y:Bt.street,z:-1.85,h:3.05,r:.03,leanX:.05,leanZ:-.02},{x:-6.64,y:Bt.street,z:-1.2,h:3.85,r:.036,leanX:-.01,leanZ:.03},{x:-6.82,y:Bt.street,z:-.15,h:3.5,r:.034,leanX:.04,leanZ:.05},{x:-6.65,y:Bt.street,z:.42,h:2.95,r:.03,leanX:-.02,leanZ:-.03},{x:-6.84,y:Bt.street,z:.98,h:3.4,r:.033,leanX:.04,leanZ:.04},{x:-6.62,y:Bt.street,z:1.38,h:2.75,r:.028,leanX:-.01,leanZ:.04},{x:-5.92,y:Bt.courtyard,z:-1.18,h:2.95,r:.032,leanX:.05,leanZ:.04},{x:-5.68,y:Bt.courtyard,z:-.92,h:2.45,r:.028,leanX:.03,leanZ:.05},{x:-6.02,y:Bt.courtyard,z:-.58,h:3.2,r:.033,leanX:.06,leanZ:-.02},{x:-4.98,y:Bt.courtyard,z:3.38,h:2.75,r:.032,leanX:.03,leanZ:-.03},{x:-4.74,y:Bt.courtyard,z:3.62,h:2.42,r:.028,leanX:-.03,leanZ:-.02},{x:-4.55,y:Bt.courtyard,z:3.3,h:2.92,r:.031,leanX:.04,leanZ:.03},{x:-4.82,y:Bt.courtyard,z:2.95,h:2.28,r:.027,leanX:-.02,leanZ:.04}].forEach((q,tt)=>{const J=new lt;J.position.set(q.x,q.y,q.z),J.rotation.set(q.leanZ,t()*Math.PI*2,q.leanX),z.add(J);const St=5,W=q.h/St;for(let x=0;x<3;x++){const N=q.r*(1-x*.08),V=q.r*(1-(x+1)*.08),K=new T(new Rt(V,N,W,7),st);K.position.y=(x+.5)*W,J.add(K);const Z=new T(D,G);Z.position.y=(x+1)*W,Z.scale.setScalar(V*1.16),Z.userData.noOutline=!0,J.add(Z)}const A=new lt;A.position.y=3*W,J.add(A);for(let x=3;x<St;x++){const N=x-3,V=q.r*(1-x*.08),K=q.r*(1-(x+1)*.09),Z=new T(new Rt(K,V,W,7),st);Z.position.y=(N+.5)*W,A.add(Z);const xt=new T(D,G);xt.position.y=(N+1)*W,xt.scale.setScalar(K*1.18),xt.userData.noOutline=!0,A.add(xt);const yt=x===St-1?5:3;for(let Ct=0;Ct<yt;Ct++){const Kt=Ct/yt*Math.PI*2+tt*.9+x*.6,it=new lt;it.position.y=(N+.65+Ct%2*.25)*W,it.rotation.y=Kt,A.add(it);const ct=4;for(let It=0;It<ct;It++){const Ut=new T(ut,(It+tt)%2===0?at:ht);Ut.position.set(0,.02*It,.03),Ut.rotation.set(.22+(It-1.5)*.14,(It-1.5)*.42,(t()-.5)*.22);const Pt=.85+t()*.35;Ut.scale.setScalar(Pt),Ut.userData.noOutline=!0,it.add(Ut)}}}b(A,.048,.056,1.75+tt%4*.22,tt*.67)}),Fn(z,!0,!0)}{const z=new lt;z.name="BananaPlants",R.add(z);const st=gt({color:3892801,shadeColor:F.foliageShade,wetness:.6,roughness:.35}),G=gt({color:4554834,shadeColor:F.foliageShade,wetness:.72,wetSpecColor:F.wetSpecCool,roughness:.24,side:Re}),at=gt({color:6069348,shadeColor:F.foliageShade,wetness:.74,wetSpecColor:F.wetSpecCool,roughness:.22,side:Re}),ht=gt({color:4152157,shadeColor:F.coolShade,wetness:.58,roughness:.38}),ut=qa(1.18,.4,.3),D=qa(.88,.32,.24);[{x:4.92,y:Bt.street,z:4.32,scale:1.04,withPot:!0,leafCount:7},{x:5.26,y:Bt.street,z:3.55,scale:.84,withPot:!1,leafCount:6},{x:.78,y:Bt.courtyard,z:2.82,scale:.86,withPot:!0,leafCount:6}].forEach((q,tt)=>{const J=new lt;J.position.set(q.x,q.y,q.z),J.scale.setScalar(q.scale),z.add(J);let St=0;if(q.withPot){const W=new T(new Rt(.27,.21,.38,12),ht);W.position.y=.19,J.add(W),Nn(W,{scale:1.04});const A=new T(new We(.27,.032,7,14),ht);A.rotation.x=Math.PI*.5,A.position.y=.38,J.add(A),St=.32}else{const W=new T(new Rt(.24,.34,.14,10),S);W.position.y=.07,J.add(W),St=.1}for(let W=0;W<3;W++){const A=W/3*Math.PI*2+tt,x=new T(new Rt(.055,.075,.55+W*.08,8),st);x.position.set(Math.cos(A)*.045,St+.25+W*.04,Math.sin(A)*.045),x.rotation.set(Math.sin(A)*.08,0,-Math.cos(A)*.08),J.add(x)}for(let W=0;W<q.leafCount;W++){const A=W/q.leafCount*Math.PI*2+tt*.8+(t()-.5)*.25,x=W%2===0,N=new lt;N.position.set(0,St+(x?.58:.46),0),N.rotation.set(x?-.46:-.18,A,0),J.add(N);const V=new T(x?ut:D,W%3===0?at:G);V.userData.noOutline=!0,N.add(V);const K=x?1.18:.88;E(N,.04,.16,K*.42,1.1),E(N,-.05,.14,K*.68,.95),E(N,.01,-.01,K*.96,1.25),b(N,.055,.042,1.45+W%3*.22,tt*2.1+W*.9)}}),Fn(z,!0,!0)}{const z=new lt;z.name="CornerPlanterBox",z.position.set(-5.22,Bt.street,5.88),R.add(z);const st=gt({color:2826782,shadeColor:F.warmShade,wetness:.45}),G=gt({color:2842188,shadeColor:F.foliageShade,wetness:.62,roughness:.35}),at=gt({color:5213286,shadeColor:F.foliageShade,wetness:.68,roughness:.3}),ht=gt({color:14246480,shadeColor:F.warmShade,wetness:.5,emissive:4331536,emissiveIntensity:.25}),ut=new T(new ft(1.06,.38,.5),_);ut.position.y=.21,z.add(ut);const D=[-.26,.26];for(const K of D)for(const Z of[.11,.24,.35]){const xt=new T(new ft(1.12,.085,.025),g);xt.position.set(0,Z,K),z.add(xt)}for(const K of[-.54,.54])for(const Z of[-.25,.25]){const xt=new T(new ft(.065,.44,.065),m);xt.position.set(K,.22,Z),z.add(xt)}Oe(z,{threshold:28,opacity:.72});const wt=new T(new ft(.98,.06,.44),st);wt.position.y=.38,wt.userData.noOutline=!0,z.add(wt);const q=new lt;q.position.y=.4,z.add(q);const tt=new fo(.16,1);[[-.34,.14,-.04,1.05],[-.1,.2,.06,1.18],[.18,.16,-.06,1.1],[.36,.13,.05,.92],[.02,.14,-.1,.95]].forEach(([K,Z,xt,yt],Ct)=>{const Kt=new T(tt,Ct%2===0?G:at);Kt.position.set(K,Z,xt),Kt.scale.set(yt*1.1,yt*.86,yt),q.add(Kt)});const St=qa(.42,.11,.12);for(let K=0;K<10;K++){const Z=K/10*Math.PI*2+.2,xt=new T(St,at);xt.position.set(Math.cos(Z)*.24,.08,Math.sin(Z)*.11),xt.rotation.set(-.22,Z,0),xt.userData.noOutline=!0,q.add(xt),E(q,Math.cos(Z)*.56,.14,Math.sin(Z)*.42,.95)}const W=[[-.24,.29,.08],[-.08,.35,-.02],[.14,.3,.06],[.28,.25,-.04],[-.36,.24,-.06]],A=new Fe(.036,7,6);for(const[K,Z,xt]of W){const yt=new T(A,ht);yt.position.set(K,Z,xt),yt.userData.noOutline=!0,q.add(yt)}b(q,.032,.036,1.85,1.4);const x=new lt;x.position.set(-.28,0,-.68),z.add(x);const N=new T(new Rt(.2,.15,.28,10),gt({color:3893104,shadeColor:F.coolShade,wetness:.56}));N.position.y=.14,x.add(N),Nn(N,{scale:1.04});const V=new lt;V.position.y=.28,x.add(V);for(let K=0;K<4;K++){const Z=K/4*Math.PI*2,xt=new T(tt,K%2===0?at:G);xt.position.set(Math.cos(Z)*.08,.1+K%2*.06,Math.sin(Z)*.08),xt.scale.setScalar(.72),V.add(xt)}E(V,.09,.24,.05,1),b(V,.036,.032,2,2.6),Fn(z,!0,!0)}const C=new lt;C.name="TraditionalProps",e.add(C);{const z=new lt;z.name="UmbrellaAndTeaTable",z.position.set(Ht.umbrellaTable.x,Ht.umbrellaTable.y,Ht.umbrellaTable.z),C.add(z);const st=new lt;z.add(st);const G=new T(new Rt(.48,.46,.055,18),g);G.position.y=.66,st.add(G);const at=new T(new Rt(.36,.36,.06,14),_);at.position.y=.605,st.add(at);for(let Ut=0;Ut<4;Ut++){const Pt=Ut/4*Math.PI*2+Math.PI*.25,Zt=new T(new Rt(.028,.024,.64,7),_);Zt.position.set(Math.cos(Pt)*.28,.32,Math.sin(Pt)*.28),Zt.rotation.set(Math.sin(Pt)*.08,0,-Math.cos(Pt)*.08),st.add(Zt)}const ht=new T(new ft(.56,.03,.035),m);ht.position.y=.2,st.add(ht);const ut=new T(new ft(.035,.03,.56),m);ut.position.y=.2,st.add(ut),Oe(st,{threshold:26,opacity:.72});const D=gt({color:8010278,shadeColor:F.warmShade,wetness:.6}),wt=gt({color:14476524,shadeColor:F.coolShade,wetness:.7}),q=new T(new Rt(.18,.17,.018,12),m);q.position.set(.02,.695,-.02),z.add(q);const tt=new T(new Fe(.068,12,10),D);tt.scale.set(1,.82,1),tt.position.set(0,.75,-.02),z.add(tt);const J=new T(new Fe(.02,8,6),D);J.position.set(0,.81,-.02),z.add(J);for(const[Ut,Pt]of[[.11,.06],[-.09,.08]]){const Zt=new T(new Rt(.026,.02,.042,10),wt);Zt.position.set(Ut,.725,Pt),z.add(Zt)}const St=[[-.58,.02],[.05,.6]];for(const[Ut,Pt]of St){const Zt=new lt;Zt.position.set(Ut,0,Pt);const se=new T(new Rt(.17,.16,.045,12),g);se.position.y=.42,Zt.add(se);for(let pe=0;pe<3;pe++){const k=pe/3*Math.PI*2,Nt=new T(new Rt(.02,.018,.41,6),_);Nt.position.set(Math.cos(k)*.1,.205,Math.sin(k)*.1),Zt.add(Nt)}Oe(Zt,{threshold:28,opacity:.68}),z.add(Zt)}const W=new lt;W.position.set(-.34,0,-.22),z.add(W);const A=new T(new Rt(.16,.22,.18,10),S);A.position.y=.09,W.add(A),Oe(A,{threshold:26,opacity:.7});const x=new lt;x.position.y=.16,x.rotation.set(.08,0,-.14),W.add(x);const N=new T(new Rt(.024,.028,1.8,8),m);N.position.y=.9,x.add(N);const V=new T(new Rt(.046,.046,.09,10),g);V.position.y=1.32,x.add(V);for(let Ut=0;Ut<12;Ut++){const Pt=Ut/12*Math.PI*2,Zt=new T(new Rt(.006,.006,.48,5),g);Zt.position.set(Math.cos(Pt)*.2,1.46,Math.sin(Pt)*.2),Zt.rotation.set(0,-Pt,Math.PI*.34),Zt.userData.noOutline=!0,x.add(Zt)}const K=[new pt(.94,0),new pt(.8,.1),new pt(.54,.22),new pt(.24,.31),new pt(0,.34)],Z=new Di(K,24),xt=Z.attributes.position,yt=Z.attributes.uv;for(let Ut=0;Ut<xt.count;Ut++){const Pt=xt.getX(Ut),Zt=xt.getZ(Ut);yt.setXY(Ut,.5+Pt/.94*.48,.5+Zt/.94*.48)}yt.needsUpdate=!0;const Ct=O1(),Kt=gt({color:Ct?16777215:F.umbrellaRed,map:Ct,shadeColor:F.warmShade,emissive:6036754,emissiveIntensity:.28,wetness:.75,wetSpecColor:F.wetSpecWarm,roughness:.2,side:Re}),it=new T(Z,Kt);it.name="OilPaperUmbrellaCanopy",it.position.y=1.48,it.userData.noOutline=!0,x.add(it);const ct=new T(new We(.94,.012,8,32),m);ct.rotation.x=Math.PI*.5,ct.userData.noOutline=!0,it.add(ct);const It=new T(new Kn(.055,.11,10),m);It.position.y=1.86,x.add(It),Fn(z,!0,!0)}{let q=function(x,N){const V=new lt,K=[new pt(x*.84,0),new pt(x,N*.48),new pt(x*.86,N)],Z=new T(new Di(K,14),_);V.add(Z);const xt=new T(new li(x*.83,14),m);xt.rotation.x=-Math.PI*.5,xt.position.y=N-.025,V.add(xt);for(const yt of[.22,.78]){const Ct=x*(.93+(yt===.22?.02:.01)),Kt=new T(new We(Ct,.015,6,16),f);Kt.rotation.x=Math.PI*.5,Kt.position.y=N*yt,V.add(Kt)}return Oe(V,{threshold:30,opacity:.7}),Fn(V,!0,!0)};var qt=q;const z=new lt;z.name="CourtyardCeramicVat",z.position.set(Ht.courtyardVat.x,Ht.courtyardVat.y,Ht.courtyardVat.z),C.add(z);const st=[new pt(0,0),new pt(.25,0),new pt(.35,.16),new pt(.41,.36),new pt(.37,.55),new pt(.4,.61),new pt(.39,.64),new pt(.34,.64),new pt(.325,.56),new pt(.33,.22),new pt(.2,.08),new pt(0,.08)],G=new Di(st,24),at=gt({color:F.ceramicVat,shadeColor:F.warmShade,wetness:.64,wetSpecColor:F.wetSpecWarm,roughness:.28}),ht=new T(G,at);z.add(ht),Nn(ht,{scale:1.032});const ut=Gr({color:1457492,glowColor:7137535,opacity:.88,isStream:!1}),D=new T(new li(.332,28),ut);D.rotation.x=-Math.PI*.5,D.position.y=.72-Ht.courtyardVat.y,D.userData.noOutline=!0,z.add(D),c.push(ut);const wt=new T(new Rt(.012,.012,.42,6),g);wt.rotation.set(0,.45,Math.PI*.46),wt.position.set(.16,.66,-.18),z.add(wt),Fn(z,!0,!0);const tt=q(.24,.54);tt.name="CourtyardOldBarrel",tt.position.set(-2.92,Bt.courtyard,1.32),C.add(tt);const J=q(.19,.38);J.name="StreetCornerBucket",J.position.set(2.86,Bt.street,4.22),C.add(J);const St=new lt;St.name="LowWoodFence",St.position.set(-5.78,Bt.courtyard,.42),C.add(St);const W=2.65,A=12;for(let x=0;x<A;x++){const N=-W*.5+x/(A-1)*W,V=new T(new ft(.05,.54+x%2*.04,.09),_);V.position.set(0,.27,N),St.add(V)}for(const x of[.16,.42]){const N=new T(new ft(.04,.055,W+.08),m);N.position.set(.03,x,0),St.add(N)}Oe(St,{threshold:28,opacity:.7}),Fn(St,!0,!0)}{let z=function(at=1){const ht=new lt,ut=new T(new ft(.46,.14,.5),u);ut.position.y=.07,ht.add(ut);const D=new T(new ft(.38,.12,.42),S);D.position.y=.2,ht.add(D);const wt=new T(new ft(.44,.08,.48),u);wt.position.y=.3,ht.add(wt),Oe(ht,{threshold:28,opacity:.72});const q=new lt;q.position.y=.34,ht.add(q);const tt=new T(new Fe(.14,12,10),u);tt.scale.set(1,.9,1.25),tt.position.set(0,.12,-.05),q.add(tt);const J=new T(new Fe(.145,12,10),u);J.scale.set(1.02,1.15,.96),J.position.set(0,.25,.05),q.add(J);const St=new T(new Fe(.125,12,10),u);St.position.set(0,.44,.08),q.add(St);const W=new T(new ft(.13,.08,.1),u);W.position.set(0,.41,.18),q.add(W);const A=new Fe(.038,8,6);for(let V=0;V<8;V++){const K=V/8*Math.PI*2,Z=new T(A,u);Z.position.set(Math.cos(K)*.115,.44+Math.sin(K)*.105,.04),q.add(Z)}for(const V of[-1,1]){const K=new T(new Rt(.04,.045,.24,8),u);K.position.set(V*.095,.12,.11),q.add(K)}const x=new T(new Fe(.055,10,8),S);x.position.set(at*.08,.055,.16),q.add(x);const N=new T(new We(.075,.026,6,10,Math.PI*1.3),u);return N.position.set(0,.2,-.17),N.rotation.y=Math.PI*.5,q.add(N),Nn(q,{scale:1.04}),Fn(ht,!0,!0)};var et=z;const st=z(1);st.name="GatehouseLionWest",st.position.set(Ht.gatehouseCenter.x-1.18,Bt.street,Ht.gatehouseCenter.z+.48),C.add(st);const G=z(-1);G.name="GatehouseLionEast",G.position.set(Ht.gatehouseCenter.x+1.18,Bt.street,Ht.gatehouseCenter.z+.48),C.add(G)}{const z=new lt;z.name="StreetWoodenBench",z.position.set(Ht.streetBench.x,Ht.streetBench.y,Ht.streetBench.z),C.add(z);for(const G of[-.13,0,.13]){const at=new T(new ft(1.62,.05,.115),g);at.position.set(0,.43,G),z.add(at)}const st=new T(new ft(1.38,.065,.22),m);st.position.y=.37,z.add(st);for(const G of[-.64,.64]){for(const ht of[-.14,.14]){const ut=new T(new ft(.065,.42,.065),_);ut.position.set(G,.21,ht),ut.rotation.x=ht>0?-.1:.1,z.add(ut)}const at=new T(new ft(.055,.05,.32),m);at.position.set(G,.16,0),z.add(at)}Oe(z,{threshold:26,opacity:.74}),Fn(z,!0,!0)}{const z=new lt;z.name="RedLanterns",C.add(z);const st=gt({color:14262587,shadeColor:F.warmShade,wetness:.55,emissive:4532230,emissiveIntensity:.3}),G=gt({color:13380383,shadeColor:F.warmShade,wetness:.3}),at=gt({color:1906460,shadeColor:F.coolShade}),ht=[{name:"LanternGateWest",x:-.92,y:Jt.southWall.gatehouse.eaveY-.02,z:4.64,scale:.86},{name:"LanternGateEast",x:1.12,y:Jt.southWall.gatehouse.eaveY-.02,z:4.64,scale:.86},{name:"LanternMainWest",x:-3.95,y:Jt.mainHall.eaveY-.04,z:-1.42,scale:1.05},{name:"LanternMainEast",x:.22,y:Jt.mainHall.eaveY-.04,z:-1.42,scale:1.14},{name:"LanternEastSouth",x:2.38,y:Jt.eastWing.eaveY-.04,z:3.16,scale:.98},{name:"LanternEastCorner",x:4.92,y:Jt.eastWing.eaveY-.04,z:2.86,scale:1.06}],ut=new Fe(.18,14,12);ht.forEach((D,wt)=>{const q=new lt;q.name=D.name,q.position.set(D.x,D.y,D.z),q.scale.setScalar(D.scale),z.add(q);const tt=new T(new Rt(.009,.009,.24,6),at);tt.position.y=-.12,tt.userData.noOutline=!0,q.add(tt);const J=new T(new Rt(.085,.115,.05,12),st);J.position.y=-.25,q.add(J);const St=new T(new Rt(.105,.075,.048,12),st);St.position.y=-.57,q.add(St);const W=gt({color:F.lanternRed,shadeColor:F.warmShade,emissive:F.lanternGlow,emissiveIntensity:1.4,wetness:.35}),A=new T(ut,W);A.scale.set(1,.94,1),A.position.y=-.41,q.add(A),Nn(A,{scale:1.04});for(let xt=0;xt<6;xt++){const yt=new T(new We(.175,.007,5,16),m);yt.position.y=-.41,yt.rotation.y=xt/6*Math.PI,yt.scale.set(1,.95,1),yt.userData.noOutline=!0,q.add(yt)}const x=B1(),N=new Ql({map:x,color:F.lanternGlow,transparent:!0,opacity:.42,depthWrite:!1,blending:Vi}),V=new gd(N);V.position.y=-.41,V.scale.set(.76,.76,1),V.userData.noOutline=!0,q.add(V);const K=new T(new Fe(.025,8,6),st);K.position.y=-.61,q.add(K);const Z=new T(new Kn(.036,.18,8),G);Z.position.y=-.71,Z.userData.noOutline=!0,q.add(Z),r.push({pivot:q,bodyMat:W,glowMat:N,baseEmissive:1.4,phase:wt*1.15,speed:1.35+wt%3*.22})})}const M=new lt;M.name="CyberpunkFacilities",e.add(M);{let st=function(St,W,A,x=.019,N=0){const V=new L(...St),Z=new L(...W).clone().sub(V),xt=Z.length();if(xt<.01)return;const yt=gt({color:A,emissive:A,emissiveIntensity:1.35,wetness:0}),Ct=new T(new Rt(x,x,xt,6),yt);Ct.position.copy(V).addScaledVector(Z,.5),Ct.quaternion.setFromUnitVectors(new L(0,1,0),Z.normalize()),Ct.userData.noOutline=!0,Ct.castShadow=!1,Ct.receiveShadow=!1,z.add(Ct),o.push({material:yt,baseIntensity:1.35,phase:N,speed:1.55+o.length%4*.28})};var Q=st;const z=new lt;z.name="ArchitecturalNeonStrips",M.add(z);const G=Jt.mainHall.eaveY-.02;st([-6.15,G,-1.26],[-4.45,G,-1.26],F.neonViolet,.018,.2),st([-4.35,G,-1.26],[.25,G,-1.26],F.neonCyan,.021,.9),st([.35,G,-1.26],[1.45,G,-1.26],F.neonMagenta,.018,1.7);const at=Jt.eastWing.eaveY-.02;st([.98,at,-1.15],[.98,at,2.88],F.neonCyan,.019,2.3),st([1.12,at,3.12],[3.15,at,3.12],F.neonMagenta,.021,3.1),st([3.25,at,3.12],[4.98,at,3.12],F.neonCyan,.021,3.8),st([5.02,at,2.98],[5.02,at,-1.65],F.neonCyan,.019,4.4),st([5.02,at,-1.78],[5.02,at,-5.55],F.neonViolet,.018,5.1);const ht=Jt.southWall.westLowWall.topY+.02;st([-6.28,ht,4.54],[-1.36,ht,4.54],F.neonCyan,.014,1.3);const ut=-3.72,D=-2.68,wt=.64,q=1.18,tt=4.56;st([ut,q,tt],[D,q,tt],F.neonCyan,.012,2.7),st([ut,wt,tt],[D,wt,tt],F.neonViolet,.012,3);const J=Jt.southWall.gatehouse.eaveY-.02;st([-1.25,J,4.78],[1.45,J,4.78],F.neonCyan,.017,.6),st([-.84,.34,4.56],[-.84,1.92,4.56],F.neonViolet,.013,2),st([1.04,.34,4.56],[1.04,1.92,4.56],F.neonViolet,.013,2.4),st([-.88,.07,4.16],[-.88,.07,4.72],F.neonCyan,.012,4),st([1.08,.07,4.16],[1.08,.07,4.72],F.neonCyan,.012,4.5)}{const z=new lt;z.name="HoloAlleySign",z.position.set(Ht.holoAlleySign.x,Bt.street,Ht.holoAlleySign.z),M.add(z);const st=new T(new Rt(.18,.24,.14,8),f);st.position.y=.07,z.add(st);const G=new T(new Rt(.042,.052,3.06,8),f);G.position.set(-.42,1.53,0),z.add(G);const at=new T(new ft(.88,.06,.09),p);at.position.set(0,2.98,0),z.add(at);const ht=new T(new ft(.84,.055,.08),p);ht.position.set(-.02,1.24,0),z.add(ht),Oe(z,{threshold:26,opacity:.72});const ut=new lt;ut.position.set(.02,2.12,0),ut.rotation.y=.22,z.add(ut);const D=Qo({map:i.holoAlleySign||null,color:F.neonCyan,accentColor:F.neonMagenta,opacity:.9});s.push(D);const wt=new T(new fe(.76,1.54),D);wt.userData.noOutline=!0,ut.add(wt);const q=gt({color:F.neonCyan,emissive:F.neonCyan,emissiveIntensity:1.4,wetness:0}),tt=gt({color:F.neonMagenta,emissive:F.neonMagenta,emissiveIntensity:1.35,wetness:0});o.push({material:q,baseIntensity:1.4,phase:.4,speed:1.8},{material:tt,baseIntensity:1.35,phase:2.2,speed:2});const J=new ft(.022,1.58,.022);for(const N of[-.4,.4]){const V=new T(J,q);V.position.x=N,V.userData.noOutline=!0,ut.add(V)}const St=new ft(.82,.022,.022);for(const N of[-.79,.79]){const V=new T(St,tt);V.position.y=N,V.userData.noOutline=!0,ut.add(V)}const W=Za("茶寮入口","SECTOR 09 // RAIN","#C44DFF"),A=Qo({map:W,color:F.neonMagenta,accentColor:F.neonCyan,opacity:.78});s.push(A);const x=new T(new fe(.46,.2),A);x.position.set(.62,-.56,.14),x.userData.noOutline=!0,ut.add(x),d.push({mesh:x,baseY:-.56,amp:.035,speed:2.1,phase:.5})}{const z=new lt;z.name="AlleyHoloScreen",z.position.set(Ht.alleyHoloScreen.x,Ht.alleyHoloScreen.y,Ht.alleyHoloScreen.z),z.rotation.y=Math.PI*.36,M.add(z);const st=new T(new ft(1.24,.18,.28),f);st.position.y=.09,z.add(st);for(const q of[-.56,.56]){const tt=new T(new ft(.1,.24,.32),p);tt.position.set(q,.12,0),z.add(tt)}Oe(z,{threshold:26,opacity:.72});const G=gt({color:F.neonCyan,emissive:F.neonCyan,emissiveIntensity:1.5,wetness:0}),at=new T(new ft(1.06,.03,.08),G);at.position.y=.19,at.userData.noOutline=!0,z.add(at),o.push({material:G,baseIntensity:1.5,phase:1.6,speed:1.9});const ht=Qo({map:i.holoScreen||null,color:F.neonCyan,accentColor:F.neonViolet,opacity:.8});s.push(ht);const ut=new T(new fe(1.2,1.84),ht);ut.position.y=1.2,ut.userData.noOutline=!0,z.add(ut);const D=new dn({color:F.neonCyan,transparent:!0,opacity:.12,depthWrite:!1,side:Re}),wt=new T(new fe(1.08,.24),D);wt.position.y=.29,wt.userData.noOutline=!0,z.add(wt),Fn(z,!0,!0)}{const z=new lt;z.name="StreetVendingMachine",z.position.set(Ht.vendingMachine.x,Ht.vendingMachine.y,Ht.vendingMachine.z),M.add(z);const st=1.06,G=1.84,at=.66,ht=gt({color:F.vendingBlue,shadeColor:F.coolShade,wetness:.58,roughness:.3}),ut=new T(new ft(st,G,at),ht);ut.position.y=G*.5+.06,z.add(ut);for(const x of[-.44,.44])for(const N of[-.24,.24]){const V=new T(new Rt(.045,.05,.06,8),f);V.position.set(x,.03,N),z.add(V)}const D=new T(new ft(st+.06,.05,at+.08),f);D.position.set(0,G+.085,.02),z.add(D),Oe(z,{threshold:26,opacity:.76});const wt=gt({color:16777215,map:i.vendingFront||null,emissive:14677759,emissiveMap:i.vendingFront||null,emissiveIntensity:1.25,wetness:.45,roughness:.2}),q=new T(new fe(st-.04,G-.04),wt);q.position.set(0,G*.5+.06,at*.5+.008),q.userData.noOutline=!0,z.add(q);const tt=[{x:st*.5+.006,y:1.32,z:.05,w:.34,h:.48,rotY:Math.PI*.5,tex:i.cyberPosterA},{x:st*.5+.006,y:.78,z:-.06,w:.24,h:.16,rotY:Math.PI*.5,tex:i.neonPriceBoard},{x:-st*.5-.006,y:1.24,z:.02,w:.32,h:.46,rotY:-Math.PI*.5,tex:i.cyberPosterB}];for(const x of tt){if(!x.tex)continue;const N=gt({color:16777215,map:x.tex,emissive:8960216,emissiveMap:x.tex,emissiveIntensity:.35,wetness:.45}),V=new T(new fe(x.w,x.h),N);V.position.set(x.x,x.y,x.z),V.rotation.y=x.rotY,V.userData.noOutline=!0,z.add(V)}const J=gt({color:F.neonCyan,emissive:F.neonCyan,emissiveIntensity:1.6,wetness:0}),St=gt({color:F.warmGold,emissive:F.warmGold,emissiveIntensity:1.5,wetness:0}),W=new T(new ft(.14,.032,.03),J);W.position.set(-.34,G+.125,at*.5-.02),W.userData.noOutline=!0,z.add(W);const A=new T(new ft(.06,.032,.03),St);A.position.set(-.18,G+.125,at*.5-.02),A.userData.noOutline=!0,z.add(A),o.push({material:J,baseIntensity:1.6,phase:.8,speed:2.2}),l.push({material:St,phase:1.2,speed:1.9,min:.45,max:1.75}),Fn(z,!0,!0)}{const z=new lt;z.name="WallCyberDecals",M.add(z);const st=Jt.eastWing.maxX+.022;if(i.circuitRunes){const tt=gt({color:16777215,map:i.circuitRunes,emissive:16777215,emissiveMap:i.circuitRunes,emissiveIntensity:1.2,transparent:!0,depthWrite:!1,wetness:0});o.push({material:tt,baseIntensity:1.2,phase:2.8,speed:1.4});for(const[St,W,A,x]of[[.15,1.55,1.55,1.55],[-2.75,1.65,1.75,1.6]]){const N=new T(new fe(A,x),tt);N.position.set(st,W,St),N.rotation.y=Math.PI*.5,N.userData.noOutline=!0,z.add(N)}const J=new T(new fe(.68,.68),tt);J.position.set(1.72,.92,Jt.southWall.z+.16),J.userData.noOutline=!0,z.add(J)}const G=[{x:st+.012,y:1.52,z:-1.18,w:.66,h:.98,rotY:Math.PI*.5,tex:i.cyberPosterA},{x:st+.012,y:1.6,z:-4.25,w:.64,h:.96,rotY:Math.PI*.5,tex:i.cyberPosterB},{x:-1.78,y:.9,z:Jt.southWall.z+.165,w:.36,h:.52,rotY:0,tex:i.cyberPosterA}];for(const tt of G){if(!tt.tex)continue;const J=new T(new ft(tt.w+.04,tt.h+.04,.02),f);J.position.set(tt.x,tt.y,tt.z),J.rotation.y=tt.rotY,z.add(J);const St=gt({color:16777215,map:tt.tex,emissive:10078440,emissiveMap:tt.tex,emissiveIntensity:.42,wetness:.4}),W=new T(new fe(tt.w,tt.h),St);W.position.set(tt.x+(tt.rotY?.014:0),tt.y,tt.z+(tt.rotY?0:.014)),W.rotation.y=tt.rotY,W.userData.noOutline=!0,z.add(W)}const at=new lt;at.position.set(st+.08,2.34,.95),z.add(at);const ht=new T(new ft(.1,.54,1.06),f);at.add(ht),Oe(ht,{threshold:26,opacity:.72});const ut=gt({color:16777215,map:i.neonPriceBoard||Za("东巷茶市","ALLEY -> 24H","#38E8FF"),emissive:16777215,emissiveMap:i.neonPriceBoard||null,emissiveIntensity:1.15,wetness:.35}),D=new T(new fe(.98,.46),ut);D.position.x=.056,D.rotation.y=Math.PI*.5,D.userData.noOutline=!0,at.add(D),o.push({material:ut,baseIntensity:1.15,phase:3.5,speed:1.6});const wt=new T(new ft(.18,.46,.34),p);wt.position.set(st+.08,1.05,-.35),z.add(wt),Oe(wt,{threshold:26,opacity:.72});const q=new T(new ft(.02,.06,.14),gt({color:F.neonCyan,emissive:F.neonCyan,emissiveIntensity:1.45}));q.position.set(st+.175,1.16,-.35),q.userData.noOutline=!0,z.add(q)}let w=0;{let ut=function(tt,J,St,W,A){const x=new lt;x.name=tt,x.position.set(J.x,J.y,J.z),z.add(x);const N=new T(new Rt(.15,.19,.38,10),u);N.position.y=.19,x.add(N);const V=new T(new Rt(.072,.115,5.02,10),st);V.position.y=2.51,x.add(V);const K=new T(new Rt(.17,.17,.56,12),f);K.position.set(-.22,3.25,.06),x.add(K);const Z=new T(new ft(.24,.42,.2),p);Z.position.set(0,1.55,.16),x.add(Z);const xt=gt({color:16777215,map:ht,emissive:9169151,emissiveMap:ht,emissiveIntensity:1.1,wetness:.4}),yt=new T(new fe(.28,.14),xt);yt.position.set(0,2.28,.115),yt.userData.noOutline=!0,x.add(yt);const Ct=[];for(const dt of[4.46,4.82]){const vt=new T(new ft(1.02,.065,.065),f);vt.position.y=dt,x.add(vt);for(const zt of[-.26,.26]){const Ot=new T(new ft(.38,.028,.028),f);Ot.position.set(zt,dt-.15,0),Ot.rotation.z=zt>0?.65:-.65,x.add(Ot)}for(const zt of[-.4,-.18,.18,.4]){const Ot=new T(new Rt(.026,.032,.08,8),G);Ot.position.set(zt,dt+.06,0),x.add(Ot),Ct.push(new L(J.x+zt,J.y+dt+.09,J.z))}}const Kt=Math.atan2(St,W),it=new lt;it.position.y=3.86,it.rotation.y=Kt,x.add(it);const ct=new Wo([new L(0,0,0),new L(0,.18,.34),new L(0,.22,.68)]),It=new T(new zr(ct,10,.024,6,!1),f);it.add(It);const Ut=new T(new Kn(.24,.13,12),f);Ut.position.set(0,.16,.68),it.add(Ut),Oe(x,{threshold:28,opacity:.72});const Pt=gt({color:14678015,emissive:8185599,emissiveIntensity:1.65,wetness:0}),Zt=new T(new Fe(.085,10,8),Pt);Zt.scale.set(1,.58,1),Zt.position.set(0,.09,.68),Zt.userData.noOutline=!0,it.add(Zt);const se=ja({color:9169151,opacity:.05}),pe=new T(new Kn(.95,2.35,16,1,!0),se);pe.position.set(0,-1.08,.68),pe.userData.noOutline=!0,it.add(pe),a.push({bulbMat:Pt,coneMat:se,baseEmissive:1.65,baseOpacity:.05,phase:A*2.1});const k=gt({color:16726578,emissive:16720924,emissiveIntensity:1.7,wetness:0}),Nt=new T(new Fe(.052,10,8),k);return Nt.position.y=5.08,Nt.userData.noOutline=!0,x.add(Nt),l.push({material:k,phase:A*1.9,speed:1.4,min:.25,max:1.95}),Fn(x,!0,!0),{poleGroup:x,insulators:Ct}},q=function(tt,J,St,W=.015){const A=new L().lerpVectors(tt,J,.28),x=new L().lerpVectors(tt,J,.5),N=new L().lerpVectors(tt,J,.72);A.y-=St*.78,x.y-=St,N.y-=St*.78;const V=new Wo([tt,A,x,N,J]),K=new T(new zr(V,24,W,6,!1),at);K.userData.noOutline=!0,K.castShadow=!1,z.add(K),w++};var bt=ut,Ft=q;const z=new lt;z.name="UtilityPolesAndWires",M.add(z);const st=gt({color:4931388,shadeColor:F.coolShade,wetness:.45,roughness:.48}),G=gt({color:13624046,shadeColor:F.coolShade,wetness:.65}),at=gt({color:1383464,shadeColor:F.coolShade,wetness:.35}),ht=Za("听雨区","GRID // 09-E","#38E8FF"),D=ut("FrontUtilityPole",Ht.frontUtilityPole,-.75,-.35,0),wt=ut("RearUtilityPole",Ht.rearUtilityPole,-.85,.25,1);q(D.insulators[7],wt.insulators[7],.72,.016),q(D.insulators[4],wt.insulators[4],.62,.015),q(D.insulators[0],wt.insulators[0],.82,.015),q(D.insulators[1],new L(4.78,Jt.eastWing.eaveY+.08,2.86),.34,.013),q(wt.insulators[1],new L(4.78,Jt.eastWing.eaveY+.1,-4.35),.3,.013)}const I=new lt;let B=null;{const z=new lt;z.name="EaveSecurityCamera",z.position.set(4.86,Jt.eastWing.eaveY-.12,3.04),M.add(z);const st=new T(new ft(.18,.05,.05),f);st.position.set(.06,.04,0),z.add(st),I.position.set(.14,-.02,.02),I.rotation.set(.32,.65,0),z.add(I);const G=new T(new ft(.13,.11,.24),p);I.add(G),Oe(G,{threshold:26,opacity:.72});const at=new T(new Rt(.042,.046,.04,10),f);at.rotation.x=Math.PI*.5,at.position.z=.13,I.add(at);const ht=new T(new li(.032,10),gt({color:F.neonCyan,emissive:F.neonCyan,emissiveIntensity:1.8}));ht.position.z=.152,ht.userData.noOutline=!0,I.add(ht),B=ja({color:F.neonCyan,opacity:.05});const ut=new T(new Kn(.42,1.35,16,1,!0),B);ut.rotation.x=-Math.PI*.5,ut.position.z=.82,ut.userData.noOutline=!0,I.add(ut)}const O=new L(6,2.85,.6),U=new lt;U.name="AlleyMicroDrone",U.position.copy(O),M.add(U);let j=null;{const z=gt({color:3556439,shadeColor:F.coolShade,wetness:.55,roughness:.3}),st=gt({color:F.neonCyan,emissive:F.neonCyan,emissiveIntensity:1.45,wetness:0}),G=gt({color:12741688,shadeColor:F.warmShade,wetness:.4}),at=new T(new Rt(.14,.16,.085,8),z);U.add(at),Nn(at,{scale:1.055});const ht=new T(new Fe(.1,10,8,0,Math.PI*2,0,Math.PI*.55),p);ht.position.y=.03,U.add(ht),Nn(ht,{scale:1.05});const ut=new T(new ft(.15,.1,.15),G);ut.position.y=-.09,U.add(ut),Nn(ut,{scale:1.05});const D=new T(new ft(.12,.032,.04),st);D.position.set(0,.005,.15),D.userData.noOutline=!0,U.add(D);const wt=new dn({color:11464447,transparent:!0,opacity:.42,side:Re,depthWrite:!1});for(let tt=0;tt<4;tt++){const J=tt/4*Math.PI*2+Math.PI*.25,St=Math.cos(J),W=Math.sin(J),A=new T(new ft(.24,.022,.028),f);A.position.set(St*.18,.01,W*.18),A.rotation.y=-J,U.add(A);const x=new T(new We(.085,.011,6,14),f);x.rotation.x=Math.PI*.5,x.position.set(St*.28,.025,W*.28),U.add(x);const N=new lt;N.position.set(St*.28,.032,W*.28),U.add(N);const V=new T(new ft(.145,.006,.02),p),K=new T(new ft(.02,.006,.145),p);V.userData.noOutline=!0,K.userData.noOutline=!0,N.add(V,K);const Z=new T(new li(.078,12),wt);Z.rotation.x=-Math.PI*.5,Z.userData.noOutline=!0,N.add(Z),h.push({pivot:N,dir:tt%2===0?1:-1})}j=ja({color:F.neonCyan,opacity:.05});const q=new T(new Kn(.46,1.45,16,1,!0),j);q.position.y=-.84,q.userData.noOutline=!0,U.add(q),Fn(U,!0,!1)}const $={dronePos:{x:O.x,y:O.y,z:O.z},glitchActive:!1,neonPulse:1.35,counts:{windSwayItems:n.length,lanterns:r.length,neonStrips:o.length,holograms:s.length,overheadWires:w}},rt=.12;let H=0,_t=5.4,Tt=-1;function mt(z){return 5.1+Math.abs(Math.sin(z*12.9898+4.1414)*43758.5453)%1*1.8}function Lt(z=0,st=.016){var V,K,Z,xt,yt,Ct,Kt;const G=Number.isFinite(z)?z:0,at=Number.isFinite(st)?Math.min(Math.max(st,0),.1):.016;G<Tt&&(H=0,_t=5.4),Tt=G;for(let it=0;it<n.length;it++){const ct=n[it],It=Math.sin(G*ct.speed+ct.phase),Ut=Math.sin(G*(ct.speed*1.83)+ct.phase*1.7)*.35;ct.pivot.rotation.x=ct.baseRotX+(It+Ut)*ct.ampX,ct.pivot.rotation.z=ct.baseRotZ+(Math.cos(G*ct.speed*.92+ct.phase)+Ut)*ct.ampZ}let ht=0;for(let it=0;it<o.length;it++){const ct=o[it],It=.84+.18*Math.sin(G*ct.speed+ct.phase),Ut=ct.baseIntensity*It;ct.material.emissiveIntensity=Ut,ht+=Ut}for($.neonPulse=o.length>0?Number((ht/o.length).toFixed(3)):1.35;G>=_t+rt;)H++,_t+=mt(H);const ut=G>=_t&&G<_t+rt;$.glitchActive=ut;const D=ut?1.68:.15;for(let it=0;it<s.length;it++){const ct=s[it];(V=ct.uniforms)!=null&&V.uTime&&(ct.uniforms.uTime.value=G),(K=ct.uniforms)!=null&&K.uGlitch&&(ct.uniforms.uGlitch.value=D)}for(let it=0;it<d.length;it++){const ct=d[it];ct.mesh.position.y=ct.baseY+Math.sin(G*ct.speed+ct.phase)*ct.amp}const wt=.52,q=Math.sin(G*wt)*.36,tt=Math.sin(G*wt*2)*.56,J=Math.sin(G*1.75)*.11,St=Ko.clamp(O.x+q,vn.minX+.8,vn.maxX-.8),W=O.y+J,A=Ko.clamp(O.z+tt,vn.minZ+.8,vn.maxZ-.8);U.position.set(St,W,A);const x=Math.cos(G*wt)*.36*wt,N=Math.cos(G*wt*2)*.56*wt*2;U.rotation.y=Math.atan2(x,N)*.35,U.rotation.z=-x*.28,U.rotation.x=N*.14;for(let it=0;it<h.length;it++)h[it].pivot.rotation.y+=at*28*h[it].dir;(Z=j==null?void 0:j.uniforms)!=null&&Z.uOpacity&&(j.uniforms.uOpacity.value=.042+.008*Math.sin(G*2.8)),$.dronePos.x=Number(St.toFixed(3)),$.dronePos.y=Number(W.toFixed(3)),$.dronePos.z=Number(A.toFixed(3)),I.rotation.y=.65+Math.sin(G*.62)*.62,(xt=B==null?void 0:B.uniforms)!=null&&xt.uOpacity&&(B.uniforms.uOpacity.value=.04+.01*Math.sin(G*2.1));for(let it=0;it<a.length;it++){const ct=a[it],It=.94+.05*Math.sin(G*2.4+ct.phase)+.025*Math.sin(G*11.7+ct.phase*2);ct.bulbMat.emissiveIntensity=ct.baseEmissive*It,(Ct=(yt=ct.coneMat)==null?void 0:yt.uniforms)!=null&&Ct.uOpacity&&(ct.coneMat.uniforms.uOpacity.value=ct.baseOpacity*It)}for(let it=0;it<l.length;it++){const ct=l[it],It=.5+.5*Math.sin(G*ct.speed+ct.phase),Ut=Math.pow(It,1.8);ct.material.emissiveIntensity=Ko.lerp(ct.min,ct.max,Ut)}for(let it=0;it<r.length;it++){const ct=r[it];ct.pivot.rotation.z=Math.sin(G*ct.speed+ct.phase)*.055,ct.pivot.rotation.x=Math.cos(G*ct.speed*.82+ct.phase)*.036;const It=.92+.1*Math.sin(G*1.9+ct.phase);ct.bodyMat.emissiveIntensity=ct.baseEmissive*It,ct.glowMat.opacity=.34+.12*It}for(let it=0;it<c.length;it++){const ct=c[it];(Kt=ct.uniforms)!=null&&Kt.uTime&&(ct.uniforms.uTime.value=G)}}return{group:e,update:Lt,diagnostics:$}}const Ld=9.8,Dr=520,Lr=36,Xn=Object.freeze({minX:-6.8,maxX:6.8,minZ:-6.8,maxZ:6.8,minY:.1,maxY:6.8}),Yo=Object.freeze({x:-.55,y:-11.5,z:.35});function k1(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Bh(i,t,e){const n=e-t;return((i-t)%n+n)%n+t}function W1(i=128){if(typeof document>"u")return null;const t=document.createElement("canvas");t.width=i,t.height=i;const e=t.getContext("2d"),n=i*.5,o=e.createRadialGradient(n,n,0,n,n,n);o.addColorStop(0,"rgba(255, 255, 255, 1.0)"),o.addColorStop(.24,"rgba(255, 255, 255, 0.62)"),o.addColorStop(.52,"rgba(255, 255, 255, 0.22)"),o.addColorStop(.78,"rgba(255, 255, 255, 0.045)"),o.addColorStop(1,"rgba(255, 255, 255, 0.0)"),e.fillStyle=o,e.fillRect(0,0,i,i);const s=new Yi(t);return s.colorSpace=sn,s.wrapS=rn,s.wrapT=rn,s.needsUpdate=!0,s}function G1(i=16,t=64){if(typeof document>"u")return null;const e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d"),o=n.createLinearGradient(0,0,0,t);o.addColorStop(0,"rgba(255, 255, 255, 0.0)"),o.addColorStop(.22,"rgba(255, 255, 255, 0.42)"),o.addColorStop(.74,"rgba(255, 255, 255, 0.92)"),o.addColorStop(.9,"rgba(255, 255, 255, 1.0)"),o.addColorStop(1,"rgba(255, 255, 255, 0.0)"),n.fillStyle=o,n.fillRect(0,0,i,t);const s=new Yi(e);return s.colorSpace=Jn,s.wrapS=rn,s.wrapT=rn,s.needsUpdate=!0,s}function H1(){const i=new lt;i.name="RainNightLightingRig",i.userData.noOutline=!0;const t=new Lf(5930918,1910328,.85);t.name="RainNightHemiLight",t.position.set(0,14,0),i.add(t);const e=new Xc(8169176,1.35);e.name="MoonlightKeyLight",e.position.set(-11,16,9),e.target.position.set(0,0,0),e.castShadow=!0,e.shadow.mapSize.set(2048,2048),e.shadow.camera.left=-10.5,e.shadow.camera.right=10.5,e.shadow.camera.top=10.5,e.shadow.camera.bottom=-10.5,e.shadow.camera.near=2,e.shadow.camera.far=42,e.shadow.bias=-5e-4,e.shadow.normalBias=.02,e.shadow.camera.updateProjectionMatrix(),e.shadow.autoUpdate=!1,e.shadow.needsUpdate=!0,i.add(e,e.target);const n=new Xc(8963327,.62);n.name="WetRoofRimLight",n.position.set(10.5,10.5,-11),n.target.position.set(0,1.5,0),n.castShadow=!1,i.add(n,n.target);const o=Jt.mainHall.floorY+1.85,s=Jt.mainHall.maxZ-1.35,r=new io(F.warmGold,5.2,8.5,1.6);r.name="MainHallWarmLightWest",r.position.set(Jt.mainHall.centerX-1.75,o,s),r.castShadow=!1;const a=new io(F.warmGold,5.2,8.5,1.6);a.name="MainHallWarmLightEast",a.position.set(Jt.mainHall.centerX+1.75,o,s),a.castShadow=!1;const l=new io(F.warmAmber,4.4,7.2,1.6);l.name="EastWingTeaShopWarmLight",l.position.set(Jt.eastWing.centerX-.15,Jt.eastWing.floorY+1.75,Jt.eastWing.maxZ-2.35),l.castShadow=!1;const c=new io(F.lanternRed,2.8,5.2,1.8);c.name="GatehouseLanternLight",c.position.set(Ht.gatehouseCenter.x,Jt.southWall.gatehouse.eaveY-.56,Ht.gatehouseCenter.z+.18),c.castShadow=!1;const d=new io(F.neonCyan,2.4,5.5,1.8);d.name="HoloAlleySignNeonLight",d.position.set(Ht.holoAlleySign.x+.12,Ht.holoAlleySign.y-.55,Ht.holoAlleySign.z+.35),d.castShadow=!1;const h=new io(F.vendingBlue,2.2,4.8,1.8);h.name="VendingMachineBlueLight",h.position.set(Ht.vendingMachine.x,Ht.vendingMachine.y+1.15,Ht.vendingMachine.z+.72),h.castShadow=!1;const f=new io(F.neonMagenta,2,5.2,1.8);return f.name="AlleyHoloScreenMagentaLight",f.position.set(Ht.alleyHoloScreen.x+.55,Ht.alleyHoloScreen.y+1.45,Ht.alleyHoloScreen.z),f.castShadow=!1,i.add(r,a,l,c,d,h,f),{group:i,animatedLights:{warm:[{light:r,base:5.2,f1:3.1,f2:7.7,a1:.045,a2:.028,p1:.4,p2:1.1},{light:a,base:5.2,f1:2.8,f2:8.3,a1:.045,a2:.028,p1:2.1,p2:.6},{light:l,base:4.4,f1:3.4,f2:7.1,a1:.042,a2:.025,p1:1.3,p2:2.4},{light:c,base:2.8,f1:4.2,f2:10.6,a1:.075,a2:.045,p1:.2,p2:1.7}],neon:[{light:d,base:2.4,f1:2.1,f2:5.7,a1:.075,a2:.03,p1:0,p2:.8},{light:h,base:2.2,f1:1.6,f2:4.3,a1:.055,a2:.02,p1:1.2,p2:2},{light:f,base:2,f1:2.5,f2:6.4,a1:.085,a2:.032,p1:2.3,p2:.5}]},refs:{hemiLight:t,moonKeyLight:e,backRimLight:n,mainHallWarmWest:r,mainHallWarmEast:a,eastWingWarm:l,gatehouseLantern:c,holoSignNeon:d,vendingNeon:h,alleyScreenNeon:f},lightCount:10}}function V1(i){const t=new lt;t.name="RainParticleSystem",t.layers.set(Be.RAIN),t.userData.noOutline=!0;const e=new Rt(.002,.0045,.56,3,1,!0),n=G1(16,64),o=new dn({color:12048887,transparent:!0,opacity:.22,alphaMap:n,depthWrite:!1,side:Re}),s=new ls(e,o,Dr);s.name="RainStreaksInstanced",s.layers.set(Be.RAIN),s.userData.noOutline=!0,s.castShadow=!1,s.receiveShadow=!1,s.frustumCulled=!1,s.renderOrder=2;const r=new L(Yo.x,Yo.y,Yo.z).normalize(),a=new L(0,1,0),l=new pi().setFromUnitVectors(a,r.clone().negate()),c=Xn.maxX-Xn.minX,d=Xn.maxZ-Xn.minZ,h=Xn.maxY-Xn.minY,f=new Array(Dr);for(let b=0;b<Dr;b++){const R=.86+i()*.3,C=Math.abs(Yo.y)*R,M=h/C,w=.78+i()*.44,I=.85+i()*.35;f[b]={baseX:Xn.minX+i()*c,baseZ:Xn.minZ+i()*d,speedMult:R,fallSpeed:C,cycleDuration:M,phaseOffset:b===0?M*.18:i()*M,lengthScale:w,widthScale:I}}t.add(s);const p=new qi(.68,1,20);p.rotateX(-Math.PI/2);const g=new Float32Array(Lr),_=new Nl(g,1);p.setAttribute("aAlpha",_);const m=new $e({transparent:!0,depthWrite:!1,side:Re,uniforms:{uColor:{value:new ee(13430527)},uOpacity:{value:.62}},vertexShader:`
      attribute float aAlpha;
      varying float vAlpha;

      void main() {
        vAlpha = aAlpha;
        vec4 localPos = vec4( position, 1.0 );
        #ifdef USE_INSTANCING
          localPos = instanceMatrix * localPos;
        #endif
        gl_Position = projectionMatrix * modelViewMatrix * localPos;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uOpacity;
      varying float vAlpha;

      void main() {
        float a = clamp( vAlpha * uOpacity, 0.0, 0.9 );
        if ( a < 0.01 ) discard;
        gl_FragColor = vec4( uColor, a );

        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),u=new ls(p,m,Lr);u.name="GroundRainSplashRings",u.layers.set(Be.RAIN),u.userData.noOutline=!0,u.castShadow=!1,u.receiveShadow=!1,u.frustumCulled=!1,u.renderOrder=2;const S=[],v=(b,R)=>!(Math.hypot(b-Ht.umbrellaTable.x,R-Ht.umbrellaTable.z)<1.15||Math.hypot(b-Ht.stoneBasin.x,R-Ht.stoneBasin.z)<.72||Math.hypot(b-Ht.courtyardVat.x,R-Ht.courtyardVat.z)<.58||Math.hypot(b-Ht.ancientPine.x,R-Ht.ancientPine.z)<.95);for(let b=0;b<16;b++)S.push({x:Jt.southStreet.minX+.7+i()*(Jt.southStreet.width-1.4),y:Bt.street+.03,z:Jt.southStreet.minZ+.45+i()*(Jt.southStreet.depth-.9),maxRadius:.13+i()*.07,period:1.25+i()*1.15,activeDuration:.36+i()*.14,phaseOffset:i()*2.4});for(let b=0;b<8;b++)S.push({x:Jt.eastAlley.minX+.35+i()*(Jt.eastAlley.width-.85),y:Bt.street+.03,z:Jt.eastAlley.minZ+1+i()*(Jt.eastAlley.depth-1.4),maxRadius:.12+i()*.06,period:1.3+i()*1.1,activeDuration:.35+i()*.14,phaseOffset:i()*2.4});let y=0,E=0;for(;y<12&&E<120;){E+=1;const b=Jt.courtyard.minX+.55+i()*(Jt.courtyard.width-1),R=Jt.courtyard.minZ+.45+i()*(Jt.courtyard.depth-.85);v(b,R)&&(S.push({x:b,y:Bt.courtyard+.03,z:R,maxRadius:.12+i()*.06,period:1.3+i()*1.15,activeDuration:.36+i()*.14,phaseOffset:i()*2.4}),y+=1)}for(;S.length<Lr;)S.push({x:Jt.courtyard.centerX+(i()-.5)*2.4,y:Bt.courtyard+.03,z:Jt.courtyard.centerZ+(i()-.5)*2,maxRadius:.14,period:1.5,activeDuration:.4,phaseOffset:i()*2});return t.add(u),{group:t,rainMesh:s,rainData:f,rainQuat:l,splashMesh:u,splashData:S,splashAlphas:g,splashAlphaAttr:_}}function X1(i){const t=new lt;t.name="EaveDripSystem",t.layers.set(Be.RAIN),t.userData.noOutline=!0;const e=new Fe(.022,8,8);e.scale(.82,1.85,.82);const n=new dn({color:14677503,transparent:!0,opacity:.9,depthWrite:!1}),o=new Fe(.02,6,6),s=new qi(.55,1,14);s.rotateX(-Math.PI/2);const r=[],a=3;for(let l=0;l<ks.length;l++){const c=ks[l],d=Math.max(.2,c.startY-c.targetY),h=Math.sqrt(2*d/Ld),f=.32,p=.24,g=c.target==="stoneBasin"?1.85:Math.max(1.85,f+h+p+.55+i()*.35),_=l===0?f+h*.32:i()*g;for(let m=0;m<a;m++){const u=new T(e,n);u.name=`EaveDrop_${c.id}_${m}`,u.layers.set(Be.RAIN),u.userData.noOutline=!0,u.castShadow=!1,u.receiveShadow=!1,u.renderOrder=2;const S=new dn({color:16055295,transparent:!0,opacity:0,depthWrite:!1,side:Re}),v=new T(s,S);v.name=`EaveSplashRing_${c.id}_${m}`,v.position.set(c.x,c.targetY+.012,c.z),v.layers.set(Be.RAIN),v.userData.noOutline=!0,v.castShadow=!1,v.receiveShadow=!1,v.renderOrder=3,v.visible=!1;const y=new T(o,S);y.name=`EaveSplashBead_${c.id}_${m}`,y.position.set(c.x,c.targetY+.02,c.z),y.layers.set(Be.RAIN),y.userData.noOutline=!0,y.castShadow=!1,y.receiveShadow=!1,y.renderOrder=3,y.visible=!1,t.add(u,v,y);const E=m/a*g,b=(_+E)%g;r.push({id:`${c.id}_${m}`,x:c.x,z:c.z,startY:c.startY,targetY:c.targetY,rippleRadius:c.rippleRadius||.28,hangTime:f,fallTime:h,splashDuration:p,cyclePeriod:g,phaseOffset:b,dropMesh:u,splashRing:v,splashBead:y,splashMat:S})}}return{group:t,drops:r}}function Y1(){const i=new lt;i.name="HolographicRainMist",i.userData.noOutline=!0;const t=W1(128),e=[{name:"HoloAlleySignMistCyan",pos:[Ht.holoAlleySign.x+.04,Ht.holoAlleySign.y-.58,Ht.holoAlleySign.z+.18],color:F.neonCyan,scale:[1.55,1.85],baseOpacity:.17,speed:2.1,phase:.2},{name:"HoloAlleySignMistViolet",pos:[Ht.holoAlleySign.x+.08,Ht.holoAlleySign.y-.85,Ht.holoAlleySign.z+.16],color:F.neonViolet,scale:[1.22,1.42],baseOpacity:.14,speed:2.5,phase:1.5},{name:"AlleyHoloScreenMistMagenta",pos:[Ht.alleyHoloScreen.x+.24,Ht.alleyHoloScreen.y+1.42,Ht.alleyHoloScreen.z],color:F.neonMagenta,scale:[1.72,1.85],baseOpacity:.17,speed:2.4,phase:2.2},{name:"AlleyHoloScreenMistCyan",pos:[Ht.alleyHoloScreen.x+.28,Ht.alleyHoloScreen.y+1.72,Ht.alleyHoloScreen.z],color:F.neonCyan,scale:[1.25,1.25],baseOpacity:.14,speed:1.9,phase:.9},{name:"VendingMachineMistBlue",pos:[Ht.vendingMachine.x,Ht.vendingMachine.y+1.18,Ht.vendingMachine.z+.48],color:F.vendingBlue,scale:[1.45,1.65],baseOpacity:.18,speed:1.6,phase:1.1},{name:"MainHallWindowMistWest",pos:[Jt.mainHall.centerX-1.75,Jt.mainHall.floorY+1.52,Jt.mainHall.maxZ+.22],color:F.warmGold,scale:[2.05,1.5],baseOpacity:.16,speed:1.8,phase:.4},{name:"MainHallWindowMistEast",pos:[Jt.mainHall.centerX+1.75,Jt.mainHall.floorY+1.52,Jt.mainHall.maxZ+.22],color:F.warmAmber,scale:[2.05,1.5],baseOpacity:.15,speed:1.7,phase:2},{name:"GatehouseLanternMist",pos:[Ht.gatehouseCenter.x,Jt.southWall.gatehouse.eaveY-.52,Ht.gatehouseCenter.z+.16],color:F.lanternGlow,scale:[1.15,1],baseOpacity:.14,speed:2.8,phase:.7}],n=[];for(const o of e){const s=new Ql({map:t,color:o.color,transparent:!0,opacity:o.baseOpacity,blending:Vi,depthWrite:!1}),r=new gd(s);r.name=o.name,r.position.set(o.pos[0],o.pos[1],o.pos[2]),r.scale.set(o.scale[0],o.scale[1],1),r.userData.noOutline=!0,r.renderOrder=3,i.add(r),n.push({sprite:r,material:s,baseScaleX:o.scale[0],baseScaleY:o.scale[1],baseOpacity:o.baseOpacity,speed:o.speed,phase:o.phase})}return{group:i,mistItems:n}}function q1({scene:i,textures:t}={}){const e=new lt;e.name="AtmosphereAndVfx";const n=k1(20261128),o=H1(),s=V1(n),r=X1(n),a=Y1();e.add(o.group,s.group,r.group,a.group);const l=new Ce,c=new L,d=new L,h=new pi,f={module:"atmosphereAndVfx",rainCount:Dr,rainLayer:Be.RAIN,splashCount:Lr,eaveDripSourceCount:ks.length,eaveDripDropCount:r.drops.length,mistHaloCount:a.mistItems.length,lightCount:o.lightCount,shadowMapSize:2048,shadowCameraBounds:10.5,elapsed:0,rainSampleY:0,dripSampleY:0,warmLightIntensity:o.refs.mainHallWarmWest.intensity,lanternLightIntensity:o.refs.gatehouseLantern.intensity,neonCyanLightIntensity:o.refs.holoSignNeon.intensity};function p(g,_){const m=Number.isFinite(g)?g:0;f.elapsed=m;const{rainMesh:u,rainData:S,rainQuat:v}=s;for(let O=0;O<S.length;O++){const U=S[O],j=((m+U.phaseOffset)%U.cycleDuration+U.cycleDuration)%U.cycleDuration,$=Xn.maxY-U.fallSpeed*j,rt=Bh(U.baseX+Yo.x*U.speedMult*j,Xn.minX,Xn.maxX),H=Bh(U.baseZ+Yo.z*U.speedMult*j,Xn.minZ,Xn.maxZ);c.set(rt,$,H),d.set(U.widthScale,U.lengthScale,U.widthScale),l.compose(c,v,d),u.setMatrixAt(O,l),O===0&&(f.rainSampleY=$)}u.instanceMatrix.needsUpdate=!0;const{splashMesh:y,splashData:E,splashAlphas:b,splashAlphaAttr:R}=s;for(let O=0;O<E.length;O++){const U=E[O],j=((m+U.phaseOffset)%U.period+U.period)%U.period;if(j<U.activeDuration){const $=j/U.activeDuration,H=.022+(1-Math.pow(1-$,2))*(U.maxRadius-.022),_t=Math.min(1,$/.14),Tt=Math.pow(Math.max(0,1-$),1.45);c.set(U.x,U.y,U.z),d.set(H,1,H),l.compose(c,h,d),y.setMatrixAt(O,l),b[O]=_t*Tt}else c.set(U.x,U.y,U.z),d.set(1e-4,1e-4,1e-4),l.compose(c,h,d),y.setMatrixAt(O,l),b[O]=0}y.instanceMatrix.needsUpdate=!0,R.needsUpdate=!0;const{drops:C}=r;let M=null;for(let O=0;O<C.length;O++){const U=C[O],j=((m+U.phaseOffset)%U.cyclePeriod+U.cyclePeriod)%U.cyclePeriod,$=U.hangTime+U.fallTime,rt=$+U.splashDuration;if(j<U.hangTime){const H=.32+.68*(j/U.hangTime);U.dropMesh.visible=!0,U.dropMesh.position.set(U.x,U.startY-.02*H,U.z),U.dropMesh.scale.set(H*.95,H*.85,H*.95),U.splashRing.visible=!1,U.splashBead.visible=!1,U.splashMat.opacity=0}else if(j<$){const H=j-U.hangTime,_t=Math.max(U.targetY,U.startY-.5*Ld*H*H),Tt=Math.min(1,H/U.fallTime);U.dropMesh.visible=!0,U.dropMesh.position.set(U.x,_t,U.z),U.dropMesh.scale.set(1-Tt*.16,1+Tt*.5,1-Tt*.16),U.splashRing.visible=!1,U.splashBead.visible=!1,U.splashMat.opacity=0,O<3&&M===null&&(M=_t)}else if(j<rt){const H=(j-$)/U.splashDuration,_t=.024+(1-Math.pow(1-H,2))*(U.rippleRadius*.28),Tt=U.targetY+.015+Math.sin(H*Math.PI)*.085,mt=Math.pow(1-H,1.35)*.88;U.dropMesh.visible=!1,U.splashRing.visible=!0,U.splashRing.scale.set(_t,1,_t),U.splashBead.visible=H<.72,U.splashBead.position.set(U.x,Tt,U.z);const Lt=Math.max(.2,(1-H)*.95);U.splashBead.scale.set(Lt,Lt*1.25,Lt),U.splashMat.opacity=mt}else U.dropMesh.visible=!1,U.splashRing.visible=!1,U.splashBead.visible=!1,U.splashMat.opacity=0}f.dripSampleY=M!==null?M:C[0].dropMesh.position.y;const{warm:w,neon:I}=o.animatedLights;for(let O=0;O<w.length;O++){const U=w[O],j=1+U.a1*Math.sin(m*U.f1+U.p1)+U.a2*Math.sin(m*U.f2+U.p2);U.light.intensity=U.base*j}for(let O=0;O<I.length;O++){const U=I[O],j=1+U.a1*Math.sin(m*U.f1+U.p1)+U.a2*Math.sin(m*U.f2+U.p2);U.light.intensity=U.base*j}const{mistItems:B}=a;for(let O=0;O<B.length;O++){const U=B[O],j=Math.sin(m*U.speed+U.phase);U.material.opacity=U.baseOpacity*(.9+.1*j);const $=1+.035*Math.sin(m*U.speed*.8+U.phase);U.sprite.scale.set(U.baseScaleX*$,U.baseScaleY*$,1)}f.warmLightIntensity=o.refs.mainHallWarmWest.intensity,f.lanternLightIntensity=o.refs.gatehouseLantern.intensity,f.neonCyanLightIntensity=o.refs.holoSignNeon.intensity}return p(0),{group:e,update:p,diagnostics:f}}const $a=8.5,Z1=115;function zh(){return{width:Math.max(1,window.innerWidth||1280),height:Math.max(1,window.innerHeight||720)}}function j1(){let i=0;const t=document.body?document.body.querySelectorAll("*"):[];for(let e=0;e<t.length;e++){const n=t[e],o=n.tagName;n.id==="app"||o==="CANVAS"||o==="SCRIPT"||o==="STYLE"||(i+=1)}return i}function $1(){const i=document.getElementById("app")||document.body,{width:t,height:e}=zh(),n=new S_({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0});n.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),n.setSize(t,e),n.outputColorSpace=sn,n.toneMapping=Gl,n.toneMappingExposure=1.05,n.shadowMap.enabled=!0,n.shadowMap.type=Wh,n.info.autoReset=!1,i.appendChild(n.domElement);const o=new sf;o.background=Pd();const s=d1({radius:150});s.layers.set(Be.SOLID),o.add(s);const r=za.hero,a=new On(r.fov??35,t/e,.2,240);a.layers.enable(Be.SOLID),a.layers.enable(Be.RAIN),a.position.set(...r.position);const l=new w_(a,n.domElement);l.enableDamping=!0,l.dampingFactor=.06,l.maxPolarAngle=Math.PI*.48,l.minDistance=$a,l.maxDistance=Z1,l.enablePan=!0,l.target.set(...r.target),l.update();const c=r1(),d=v1({textures:c}),h=S1({textures:c}),f=U1({textures:c}),p=z1({textures:c}),g=q1({scene:o,textures:c}),_={baseAndWater:d,architecture:h,interiorTeaHouse:f,streetCyberAndFoliage:p,atmosphereAndVfx:g},m=[d,h,f,p,g];for(let mt=0;mt<m.length;mt++)o.add(m[mt].group);const u=new k_(n),S=new W_(o,a),v=new cs(new pt(t,e),.42,.52,.82),y=new V_;u.addPass(S),u.addPass(v),u.addPass(y);let E=0,b=!1,R="hero",C=performance.now(),M=0,w=!1;l.addEventListener("change",()=>{w=!0});function I(mt,Lt){for(let qt=0;qt<m.length;qt++)m[qt].update(mt,Lt)}function B(){n.info.reset(),u.render()}function O(){const mt=zh();a.aspect=mt.width/mt.height,a.updateProjectionMatrix(),n.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),n.setSize(mt.width,mt.height),u.setSize(mt.width,mt.height),v.resolution.set(mt.width,mt.height),B()}window.addEventListener("resize",O);const U=new L,j=new L;function $(mt){const Lt=za[mt];if(!Lt)throw new Error(`Unknown camera preset "${mt}". Available: ${Object.keys(za).join(", ")}`);typeof Lt.fov=="number"&&(a.fov=Lt.fov,a.updateProjectionMatrix()),U.set(...Lt.position),j.set(...Lt.target);const qt=U.distanceTo(j);l.minDistance=qt<$a?Math.max(1.5,qt-.5):$a,a.position.copy(U),l.target.copy(j);const et=l.enableDamping;return l.enableDamping=!1,l.update(),l.enableDamping=et,R=mt,B(),{name:mt,position:a.position.toArray(),target:l.target.toArray(),fov:a.fov}}function rt(mt){return b=!!mt,b?w=!1:(C=performance.now(),w=!0),b}function H(mt=16.6667){const Lt=Math.max(0,Number(mt)||0)/1e3;return E+=Lt,I(E,Lt),l.update(),B(),E}function _t(){return{elapsed:E,paused:b,activePreset:R,modules:{baseAndWater:_.baseAndWater.diagnostics,architecture:_.architecture.diagnostics,interiorTeaHouse:_.interiorTeaHouse.diagnostics,streetCyberAndFoliage:_.streetCyberAndFoliage.diagnostics,atmosphereAndVfx:_.atmosphereAndVfx.diagnostics},renderInfo:{...n.info.render},memory:{...n.info.memory},canvas:{width:n.domElement.width,height:n.domElement.height},domUiElementCount:j1()}}window.__DIORAMA__={setCameraPreset:$,setPaused:rt,step:H,getDiagnostics:_t},I(0,0),B();function Tt(mt){M=window.requestAnimationFrame(Tt);const Lt=Math.max(0,(mt-C)/1e3);if(C=mt,!b){const et=Math.min(Lt,.1);E+=et,I(E,et),l.update(),B(),w=!1;return}(l.update()||w)&&(B(),w=!1)}M=window.requestAnimationFrame(Tt),window.addEventListener("beforeunload",()=>{window.cancelAnimationFrame(M),window.removeEventListener("resize",O),l.dispose(),u.dispose(),c.dispose(),n.dispose()})}$1();
