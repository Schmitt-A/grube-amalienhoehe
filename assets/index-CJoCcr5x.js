var ar=Object.defineProperty,e=(e,t)=>{let n=Object.setPrototypeOf({},null);for(var r in e)ar(n,r,{get:e[r],enumerable:!0});return t&1||ar(n,Symbol.toStringTag,{value:`Module`}),t&2?n:Object.preventExtensions(n)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var Cl={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},wl={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},i=1e3,a=1001,o=1002,s=1003,c=1004,l=1005,u=1006,d=1007,f=1008,p=1009,m=1010,h=1011,g=1012,_=1013,v=1014,y=1015,b=1016,x=1017,S=1018,C=1020,w=35902,T=35899,E=1021,D=1022,O=1023,k=1026,A=1027,j=1028,M=1029,N=1030,P=1031,ee=1033,te=33776,ne=33777,re=33778,F=33779,ie=35840,I=35841,ae=35842,oe=35843,se=36196,ce=37492,le=37496,ue=37488,de=37489,fe=37490,pe=37491,me=37808,he=37809,ge=37810,_e=37811,ve=37812,ye=37813,be=37814,xe=37815,Se=37816,Ce=37817,we=37818,Te=37819,Ee=37820,et=37821,tt=36492,nt=36494,rt=36495,it=36283,at=36284,ot=36285,st=36286,ct=2300,L=2301,lt=2302,ut=2303,dt=2400,R=2401,ft=2402,z=3200,pt=`srgb`,B=`srgb-linear`,mt=`linear`,ht=`srgb`,gt=7680,_t=35044,vt=2e3;function yt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var bt={};function xt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function St(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=St(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function H(...e){e=St(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ct(...e){let t=e.join(` `);t in bt||(bt[t]=!0,V(...e))}var wt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Tt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Et=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),en=1234567,tn=Math.PI/180,nn=180/Math.PI;function rn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Et[e&255]+Et[e>>8&255]+Et[e>>16&255]+Et[e>>24&255]+`-`+Et[t&255]+Et[t>>8&255]+`-`+Et[t>>16&15|64]+Et[t>>24&255]+`-`+Et[n&63|128]+Et[n>>8&255]+`-`+Et[n>>16&255]+Et[n>>24&255]+Et[r&255]+Et[r>>8&255]+Et[r>>16&255]+Et[r>>24&255]).toLowerCase()}function U(e,t,n){return Math.max(t,Math.min(n,e))}function an(e,t){return(e%t+t)%t}function on(e,t,n){return(1-n)*e+n*t}function sn(e){return 2**Math.floor(Math.log2(e))}function cn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function ln(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=cn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function un(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=cn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var dn={DEG2RAD:tn,RAD2DEG:nn,generateUUID:rn,clamp:U,euclideanModulo:an,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:on,damp:function(e,t,n,r){return on(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(an(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(en=e);let t=en+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*tn},radToDeg:function(e){return e*nn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:sn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:V(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:un,denormalize:ln},W=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(U(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pn.copy(this).projectOnVector(e),this.sub(pn)}reflect(e){return this.sub(pn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pn=new G,mn=new fn,K=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ct(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(hn.makeScale(e,t)),this}rotate(e){return Ct(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(hn.makeRotation(-e)),this}translate(e,t){return Ct(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(hn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hn=new K,gn=new K().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_n=new K().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),q=function(){let e={enabled:!0,workingColorSpace:B,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=vn(e.r),e.g=vn(e.g),e.b=vn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=yn(e.r),e.g=yn(e.g),e.b=yn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?mt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[B]:{primaries:t,whitePoint:r,transfer:mt,toXYZ:gn,fromXYZ:_n,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:t,whitePoint:r,transfer:ht,toXYZ:gn,fromXYZ:_n,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),e}();function vn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function yn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var bn,xn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{bn===void 0&&(bn=yt(`canvas`)),bn.width=e.width,bn.height=e.height;let t=bn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=bn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=yt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=vn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(vn(t[e]/255)*255):t[e]=vn(t[e]);return{data:t,width:e.width,height:e.height}}return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Sn=0,Cn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sn++}),this.uuid=rn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(wn(r[t].image)):e.push(wn(r[t]))}else e=wn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function wn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?xn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var Tn=0,En=new G,er=class e extends Tt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=a,i=a,o=u,s=f,c=O,l=p,d=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tn++}),this.uuid=rn(),this.name=``,this.source=new Cn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=o,this.minFilter=s,this.anisotropy=d,this.format=c,this.internalFormat=null,this.type=l,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new K,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(En).x}get height(){return this.source.getSize(En).y}get depth(){return this.source.getSize(En).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case i:e.x-=Math.floor(e.x);break;case a:e.x=e.x<0?0:1;break;case o:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case i:e.y-=Math.floor(e.y);break;case a:e.y=e.y<0?0:1;break;case o:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};er.DEFAULT_IMAGE=null,er.DEFAULT_MAPPING=300,er.DEFAULT_ANISOTROPY=1;var tr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=U(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this.w=U(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this.w=U(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nr=class extends Tt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:u,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tr(0,0,e,t),this.scissorTest=!1,this.viewport=new tr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new er({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:u,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Cn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},rr=class extends nr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ir=class extends er{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=s,this.minFilter=s,this.wrapR=a,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},t=class extends er{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=s,this.minFilter=s,this.wrapR=a,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},or=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/sr.setFromMatrixColumn(e,0).length(),i=1/sr.setFromMatrixColumn(e,1).length(),a=1/sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lr,e,ur)}lookAt(e,t,n){let r=this.elements;return pr.subVectors(e,t),pr.lengthSq()===0&&(pr.z=1),pr.normalize(),dr.crossVectors(n,pr),dr.lengthSq()===0&&(Math.abs(n.z)===1?pr.x+=1e-4:pr.z+=1e-4,pr.normalize(),dr.crossVectors(n,pr)),dr.normalize(),fr.crossVectors(pr,dr),r[0]=dr.x,r[4]=fr.x,r[8]=pr.x,r[1]=dr.y,r[5]=fr.y,r[9]=pr.y,r[2]=dr.z,r[6]=fr.z,r[10]=pr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=sr.set(r[0],r[1],r[2]).length(),o=sr.set(r[4],r[5],r[6]).length(),s=sr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),cr.copy(this);let c=1/a,l=1/o,u=1/s;return cr.elements[0]*=c,cr.elements[1]*=c,cr.elements[2]*=c,cr.elements[4]*=l,cr.elements[5]*=l,cr.elements[6]*=l,cr.elements[8]*=u,cr.elements[9]*=u,cr.elements[10]*=u,t.setFromRotationMatrix(cr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},sr=new G,cr=new or,lr=new G(0,0,0),ur=new G(1,1,1),dr=new G,fr=new G,pr=new G,mr=new or,hr=new fn,gr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(U(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-U(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(U(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-U(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(U(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-U(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hr.setFromEuler(this),this.setFromQuaternion(hr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gr.DEFAULT_ORDER=`XYZ`;var _r=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},vr=0,yr=new G,br=new fn,xr=new or,Sr=new G,Cr=new G,wr=new G,Tr=new fn,Er=new G(1,0,0),ei=new G(0,1,0),ti=new G(0,0,1),ni={type:`added`},ri={type:`removed`},ii={type:`childadded`,child:null},ai={type:`childremoved`,child:null},oi=!0,si=!0,ci=class e extends Tt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vr++}),this.uuid=rn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new gr,r=new fn,i=new G(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new or},normalMatrix:{value:new K}}),this.matrix=new or,this.matrixWorld=new or,this.matrixAutoUpdate=oi,this.matrixWorldAutoUpdate=si,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.multiply(br),this}rotateOnWorldAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.premultiply(br),this}rotateX(e){return this.rotateOnAxis(Er,e)}rotateY(e){return this.rotateOnAxis(ei,e)}rotateZ(e){return this.rotateOnAxis(ti,e)}translateOnAxis(e,t){return yr.copy(e).applyQuaternion(this.quaternion),this.position.add(yr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Er,e)}translateY(e){return this.translateOnAxis(ei,e)}translateZ(e){return this.translateOnAxis(ti,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sr.copy(e):Sr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xr.lookAt(Cr,Sr,this.up):xr.lookAt(Sr,Cr,this.up),this.quaternion.setFromRotationMatrix(xr),r&&(xr.extractRotation(r.matrixWorld),br.setFromRotationMatrix(xr),this.quaternion.premultiply(br.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?H(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ni),ii.child=e,this.dispatchEvent(ii),ii.child=null):H(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ri),ai.child=e,this.dispatchEvent(ai),ai.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xr.multiply(e.parent.matrixWorld)),e.applyMatrix4(xr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ni),ii.child=e,this.dispatchEvent(ii),ii.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,e,wr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,Tr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ct(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),oi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ct(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),oi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ct(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),si}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ct(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),si=e}};ci.DEFAULT_UP=new G(0,1,0);var li=class extends ci{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ui={type:`move`},di=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ui)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new li;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},pi={h:0,s:0,l:0},mi={h:0,s:0,l:0};function hi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var J=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,q.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=q.workingColorSpace){return this.r=e,this.g=t,this.b=n,q.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=q.workingColorSpace){if(e=an(e,1),t=U(t,0,1),n=U(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=hi(i,r,e+1/3),this.g=hi(i,r,e),this.b=hi(i,r,e-1/3)}return q.colorSpaceToWorking(this,r),this}setStyle(e,t=pt){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let n=fi[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vn(e.r),this.g=vn(e.g),this.b=vn(e.b),this}copyLinearToSRGB(e){return this.r=yn(e.r),this.g=yn(e.g),this.b=yn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return q.workingToColorSpace(gi.copy(this),e),Math.round(U(gi.r*255,0,255))*65536+Math.round(U(gi.g*255,0,255))*256+Math.round(U(gi.b*255,0,255))}getHexString(e=pt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=q.workingColorSpace){q.workingToColorSpace(gi.copy(this),t);let n=gi.r,r=gi.g,i=gi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=q.workingColorSpace){return q.workingToColorSpace(gi.copy(this),t),e.r=gi.r,e.g=gi.g,e.b=gi.b,e}getStyle(e=pt){q.workingToColorSpace(gi.copy(this),e);let t=gi.r,n=gi.g,r=gi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(mi),pi.s===0&&(pi.h=mi.h),mi.s===0&&(mi.h=pi.h);let n=on(pi.h,mi.h,t),r=on(pi.s,mi.s,t),i=on(pi.l,mi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gi=new J;J.NAMES=fi;var _i=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new J(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},vi=class extends ci{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gr,this.environmentIntensity=1,this.environmentRotation=new gr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yi=new G,bi=new G,xi=new G,Si=new G,Ci=new G,wi=new G,Ti=new G,Ei=new G,ea=new G,ta=new G,na=new tr,ra=new tr,ia=new tr,aa=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),yi.subVectors(e,t),r.cross(yi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){yi.subVectors(r,t),bi.subVectors(n,t),xi.subVectors(e,t);let a=yi.dot(yi),o=yi.dot(bi),s=yi.dot(xi),c=bi.dot(bi),l=bi.dot(xi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Si)!==null&&Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Si)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Si.x),s.addScaledVector(a,Si.y),s.addScaledVector(o,Si.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return na.setScalar(0),ra.setScalar(0),ia.setScalar(0),na.fromBufferAttribute(e,t),ra.fromBufferAttribute(e,n),ia.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(na,i.x),a.addScaledVector(ra,i.y),a.addScaledVector(ia,i.z),a}static isFrontFacing(e,t,n,r){return yi.subVectors(n,t),bi.subVectors(e,t),yi.cross(bi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),yi.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ci.subVectors(r,n),wi.subVectors(i,n),Ei.subVectors(e,n);let s=Ci.dot(Ei),c=wi.dot(Ei);if(s<=0&&c<=0)return t.copy(n);ea.subVectors(e,r);let l=Ci.dot(ea),u=wi.dot(ea);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ci,a);ta.subVectors(e,i);let f=Ci.dot(ta),p=wi.dot(ta);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(wi,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ti.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ti,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ci,a).addScaledVector(wi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},oa=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ca.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ca.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ca.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ca):ca.fromBufferAttribute(r,t),ca.applyMatrix4(e.matrixWorld),this.expandByPoint(ca);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),la.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),la.copy(e.boundingBox)),la.applyMatrix4(e.matrixWorld),this.union(la)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ca),ca.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ga),_a.subVectors(this.max,ga),ua.subVectors(e.a,ga),da.subVectors(e.b,ga),fa.subVectors(e.c,ga),!xa(ba,ua,da,fa,_a)))return!1;pa.subVectors(da,ua),ma.subVectors(fa,da),ha.subVectors(ua,fa);let t=[0,-pa.z,pa.y,0,-ma.z,ma.y,0,-ha.z,ha.y,pa.z,0,-pa.x,ma.z,0,-ma.x,ha.z,0,-ha.x,-pa.y,pa.x,0,-ma.y,ma.x,0,-ha.y,ha.x,0];return xa(t,ua,da,fa,_a)?(va.crossVectors(pa,ma),t=[va.x,va.y,va.z],xa(t,ua,da,fa,_a)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ca).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ca).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(sa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),sa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),sa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),sa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),sa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),sa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),sa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),sa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(sa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},sa=[new G,new G,new G,new G,new G,new G,new G,new G],ca=new G,la=new oa,ua=new G,da=new G,fa=new G,pa=new G,ma=new G,ha=new G,ga=new G,_a=new G,va=new G,ya=new G,ba=[1,0,0,0,1,0,0,0,1];function xa(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ya.fromArray(e,a);let o=i.x*Math.abs(ya.x)+i.y*Math.abs(ya.y)+i.z*Math.abs(ya.z),s=t.dot(ya),c=n.dot(ya),l=r.dot(ya);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Sa=new G,Ca=new W,wa=0,Ta=class extends Tt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wa++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=_t,this.updateRanges=[],this.gpuType=y,this.version=0,this._normalizationScale=e===void 0?void 0:cn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix3(e),this.setXY(t,Ca.x,Ca.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix3(e),this.setXYZ(t,Sa.x,Sa.y,Sa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix4(e),this.setXYZ(t,Sa.x,Sa.y,Sa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyNormalMatrix(e),this.setXYZ(t,Sa.x,Sa.y,Sa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.transformDirection(e),this.setXYZ(t,Sa.x,Sa.y,Sa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ln(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?un(e,this.array):Math.round(e*t)}},Ea=class extends Ta{constructor(e,t,n){super(new Uint16Array(e),t,n)}},eo=class extends Ta{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Y=class extends Ta{constructor(e,t,n){super(new Float32Array(e),t,n)}},to=new oa,no=new G,ro=new G,io=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?to.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;no.subVectors(e,this.center);let t=no.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(no,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ro.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(no.copy(e.center).add(ro)),this.expandByPoint(no.copy(e.center).sub(ro)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ao=0,oo=new or,so=new ci,co=new G,lo=new oa,uo=new oa,fo=new G,po=new G,mo=new G,ho=class e extends Tt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ao++}),this.uuid=rn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?eo:Ea)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new K().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return oo.makeRotationFromQuaternion(e),this.applyMatrix4(oo),this}rotateX(e){return oo.makeRotationX(e),this.applyMatrix4(oo),this}rotateY(e){return oo.makeRotationY(e),this.applyMatrix4(oo),this}rotateZ(e){return oo.makeRotationZ(e),this.applyMatrix4(oo),this}translate(e,t,n){return oo.makeTranslation(e,t,n),this.applyMatrix4(oo),this}scale(e,t,n){return oo.makeScale(e,t,n),this.applyMatrix4(oo),this}lookAt(e){return so.lookAt(e),so.updateMatrix(),this.applyMatrix4(so.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(co).negate(),this.translate(co.x,co.y,co.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Y(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];lo.setFromBufferAttribute(n),this.morphTargetsRelative?(po.addVectors(this.boundingBox.min,lo.min),mo.addVectors(this.boundingBox.max,lo.max),this.boundingBox.expandByPoint(po),this.boundingBox.expandByPoint(mo)):(this.boundingBox.expandByPoint(lo.min),this.boundingBox.expandByPoint(lo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&H(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new io);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(lo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];uo.setFromBufferAttribute(n),this.morphTargetsRelative?(po.addVectors(lo.min,uo.min),mo.addVectors(lo.max,uo.max),lo.expandByPoint(po),lo.expandByPoint(mo)):(lo.expandByPoint(uo.min),lo.expandByPoint(uo.max))}lo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)fo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(fo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)fo.fromBufferAttribute(a,t),o&&(co.fromBufferAttribute(e,t),fo.add(co)),r=Math.max(r,n.distanceToSquared(fo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&H(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){H(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Ta(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let l=new G,u=new G,d=new G,f=new W,p=new W,m=new W,h=new G,g=new G;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new G,b=new G,x=new G,S=new G;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Ta(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fo.fromBufferAttribute(e,t),fo.normalize(),e.setXYZ(t,fo.x,fo.y,fo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Ta(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},go=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=_t,this.updateRanges=[],this.version=0,this.uuid=rn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_o(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_o(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function _o(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=rn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var vo=new G,yo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:cn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)vo.fromBufferAttribute(this,t),vo.applyMatrix4(e),this.setXYZ(t,vo.x,vo.y,vo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vo.fromBufferAttribute(this,t),vo.applyNormalMatrix(e),this.setXYZ(t,vo.x,vo.y,vo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vo.fromBufferAttribute(this,t),vo.transformDirection(e),this.setXYZ(t,vo.x,vo.y,vo.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){xt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Ta(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){xt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?ln(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?un(e,this.data.array):Math.round(e*t)}},bo=new G,xo=new G,So=new K,Co=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=bo.subVectors(n,t).cross(xo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(bo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||So.getNormalMatrix(e),r=this.coplanarPoint(bo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},wo=0,To=class extends Tt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wo++}),this.uuid=rn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gt,this.stencilZFail=gt,this.stencilZPass=gt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new J().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Co().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new W().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Eo=class extends To{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new J(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},es,ts=new G,ns=new G,rs=new G,is=new W,as=new W,os=new or,ss=new G,cs=new G,ls=new G,us=new W,ds=new W,fs=new W,ps=class extends ci{constructor(e=new Eo){if(super(),this.isSprite=!0,this.type=`Sprite`,es===void 0){es=new ho;let e=new go(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);es.setIndex([0,1,2,0,2,3]),es.setAttribute(`position`,new yo(e,3,0,!1)),es.setAttribute(`uv`,new yo(e,2,3,!1))}this.geometry=es,this.material=e,this.center=new W(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&H(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ns.setFromMatrixScale(this.matrixWorld),os.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),rs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ns.multiplyScalar(-rs.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ms(ss.set(-.5,-.5,0),rs,a,ns,r,i),ms(cs.set(.5,-.5,0),rs,a,ns,r,i),ms(ls.set(.5,.5,0),rs,a,ns,r,i),us.set(0,0),ds.set(1,0),fs.set(1,1);let o=e.ray.intersectTriangle(ss,cs,ls,!1,ts);if(o===null&&(ms(cs.set(-.5,.5,0),rs,a,ns,r,i),ds.set(0,1),(o=e.ray.intersectTriangle(ss,ls,cs,!1,ts))===null))return;let s=e.ray.origin.distanceTo(ts);s<e.near||s>e.far||t.push({distance:s,point:ts.clone(),uv:aa.getInterpolation(ts,ss,cs,ls,us,ds,fs,new W),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ms(e,t,n,r,i,a){is.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?as.copy(is):(as.x=a*is.x-i*is.y,as.y=i*is.x+a*is.y),e.copy(t),e.x+=as.x,e.y+=as.y,e.applyMatrix4(os)}var hs=new G,gs=new G,_s=new G,vs=new G,ys=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hs.copy(this.origin).addScaledVector(this.direction,t),hs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){gs.copy(e).add(t).multiplyScalar(.5),_s.copy(t).sub(e).normalize(),vs.copy(this.origin).sub(gs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(_s),o=vs.dot(this.direction),s=-vs.dot(_s),c=vs.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(gs).addScaledVector(_s,d),f}intersectSphere(e,t){if(e.radius<0)return null;hs.subVectors(e.center,this.origin);let n=hs.dot(this.direction),r=hs.dot(hs)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,hs)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,te=1/w,ne=T-P*D,re=E-ee*D,F=O-P*A,ie=k-ee*A,I=j-P*N,ae=M-ee*N,oe=I*ie-ae*F,se=ne*ae-re*I,ce=F*re-ie*ne;if(r){if(oe<0||se<0||ce<0)return null}else if((oe<0||se<0||ce<0)&&(oe>0||se>0||ce>0))return null;let le=oe+se+ce;if(le===0)return null;let ue=te*(oe*D+se*A+ce*N);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bs=class extends To{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xs=new or,Ss=new ys,Cs=new io,ws=new G,Ts=new G,Es=new G,ec=new G,tc=new G,nc=new G,rc=new G,ic=new W,ac=new W,oc=new W,sc=new tr,cc=new tr,lc=new G,uc=new G,dc=class extends ci{constructor(e=new ho,t=new bs){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){cc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(sc.fromBufferAttribute(a[e],t),o?cc.addScaledVector(sc,r):cc.addScaledVector(sc.sub(n),r))}n.add(cc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cs.copy(n.boundingSphere),Cs.applyMatrix4(i),Ss.copy(e.ray).recast(e.near),Cs.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(Cs,ws)===null||Ss.origin.distanceToSquared(ws)>(e.far-e.near)**2)||(xs.copy(i).invert(),Ss.copy(e.ray).applyMatrix4(xs),(n.boundingBox===null||Ss.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Ss)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=fc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=fc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=fc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=fc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function fc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,Ts),e.getVertexAttribute(`position`,c,Es),e.getVertexAttribute(`position`,l,ec);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;uc.copy(s),uc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(uc);return c<n.near||c>n.far?null:{distance:c,point:uc.clone(),object:e}}(e,t,n,r,Ts,Es,ec,lc);if(u){let t=new G;aa.getBarycoord(lc,Ts,Es,ec,t),i&&(e.getVertexAttribute(`uv`,s,ic),e.getVertexAttribute(`uv`,c,ac),e.getVertexAttribute(`uv`,l,oc),u.uv=new W().addScaledVector(ic,t.x).addScaledVector(ac,t.y).addScaledVector(oc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ic),e.getVertexAttribute(`uv1`,c,ac),e.getVertexAttribute(`uv1`,l,oc),u.uv1=new W().addScaledVector(ic,t.x).addScaledVector(ac,t.y).addScaledVector(oc,t.z)),o&&(e.getVertexAttribute(`normal`,s,tc),e.getVertexAttribute(`normal`,c,nc),e.getVertexAttribute(`normal`,l,rc),u.normal=new G().addScaledVector(tc,t.x).addScaledVector(nc,t.y).addScaledVector(rc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new G,materialIndex:0};aa.getNormal(Ts,Es,ec,n.normal),u.face=n,u.barycoord=t}return u}var pc=class extends er{constructor(e=null,t=1,n=1,r,i,a,o,c,l=s,u=s,d,f){super(null,a,o,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mc=class extends Ta{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},hc=new or,gc=new or,_c=[],vc=new oa,yc=new or,bc=new dc,xc=new io,Sc=class extends dc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new mc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,yc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hc),vc.copy(e.boundingBox).applyMatrix4(hc),this.boundingBox.union(vc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new io),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hc),xc.copy(e.boundingSphere).applyMatrix4(hc),this.boundingSphere.union(xc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(bc.geometry=this.geometry,bc.material=this.material,bc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xc.copy(this.boundingSphere),xc.applyMatrix4(n),e.ray.intersectsSphere(xc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,hc),gc.multiplyMatrices(n,hc),bc.matrixWorld=gc,bc.raycast(e,_c);for(let e=0,n=_c.length;e<n;e++){let n=_c[e];n.instanceId=i,n.object=this,t.push(n)}_c.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new mc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new pc(new Float32Array(r*this.count),r,this.count,j,y));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Cc=new io,wc=new W(.5,.5),Tc=new G,Ec=class{constructor(e=new Co,t=new Co,n=new Co,r=new Co,i=new Co,a=new Co){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cc)}intersectsSprite(e){return Cc.center.set(0,0,0),Cc.radius=.7071067811865476+wc.distanceTo(e.center),Cc.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Tc.x=r.normal.x>0?e.max.x:e.min.x,Tc.y=r.normal.y>0?e.max.y:e.min.y,Tc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Tc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},el=new or,tl=class e{constructor(){this.coordinateSystem=vt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];el.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Ec),n[e].setFromProjectionMatrix(el,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ec),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},nl=class extends To{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},rl=new G,il=new G,al=new or,ol=new ys,sl=new io,cl=new G,ll=new G,ul=class extends ci{constructor(e=new ho,t=new nl){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)rl.fromBufferAttribute(t,e-1),il.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=rl.distanceTo(il);e.setAttribute(`lineDistance`,new Y(n,1))}else V(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sl.copy(n.boundingSphere),sl.applyMatrix4(r),sl.radius+=i,e.ray.intersectsSphere(sl)===!1)return;al.copy(r).invert(),ol.copy(e.ray).applyMatrix4(al);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=dl(this,e,ol,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=dl(this,e,ol,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=dl(this,e,ol,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=dl(this,e,ol,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function dl(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(rl.fromBufferAttribute(s,i),il.fromBufferAttribute(s,a),n.distanceSqToSegment(rl,il,cl,ll)>r)return;cl.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(cl);if(!(c<t.near||c>t.far))return{distance:c,point:ll.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var fl=class extends er{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pl=class extends er{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ml=class extends er{constructor(e,t,n=v,r,i,a,o=s,c=s,l,u=k,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},hl=class extends ml{constructor(e,t=v,n=301,r,i,a=s,o=s,c,l=k){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},gl=class extends er{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},_l=class e extends ho{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Y(c,3)),this.setAttribute(`normal`,new Y(l,3)),this.setAttribute(`uv`,new Y(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},vl=class e extends ho{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new G,_=new G,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new Y(u,3)),this.setAttribute(`normal`,new Y(d,3)),this.setAttribute(`uv`,new Y(f,2));function _(n){let i=p,a=new W,m=new G,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yl=class e extends vl{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bl=class e extends ho{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new G,r=new G,i=new G;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new G;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new G;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new G,t=new G,n=new G,r=new G,o=new W,s=new W,c=new W;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new Y(i,3)),this.setAttribute(`normal`,new Y(i.slice(),3)),this.setAttribute(`uv`,new Y(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},xl=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){V(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new W:new G);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,r=[],i=[],a=[],o=new G,s=new or;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new G)}i[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(U(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(U(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Sl=class extends xl{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new W){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},n=class extends Sl{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function r(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Tl=new G,El=new G,eu=new r,tu=new r,nu=new r,ru=class extends xl{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new G){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(El.subVectors(n[0],n[1]).add(n[0]),s=El);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(Tl.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=Tl),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),eu.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),tu.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),nu.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(eu.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),tu.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),nu.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(eu.calc(o),tu.calc(o),nu.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function iu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function au(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function ou(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var su=class extends xl{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(ou(e,n.x,r.x,i.x,a.x),ou(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cu=class extends xl{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(ou(e,n.x,r.x,i.x,a.x),ou(e,n.y,r.y,i.y,a.y),ou(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lu=class extends xl{constructor(e=new W,t=new W){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new W){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uu=class extends xl{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new G){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},du=class extends xl{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=this.v0,r=this.v1,i=this.v2;return t.set(au(e,n.x,r.x,i.x),au(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fu=class extends xl{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2;return t.set(au(e,n.x,r.x,i.x),au(e,n.y,r.y,i.y),au(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pu=class extends xl{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new W){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(iu(a,o.x,s.x,c.x,l.x),iu(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this}},mu=Object.freeze({__proto__:null,ArcCurve:n,CatmullRomCurve3:ru,CubicBezierCurve:su,CubicBezierCurve3:cu,EllipseCurve:Sl,LineCurve:lu,LineCurve3:uu,QuadraticBezierCurve:du,QuadraticBezierCurve3:fu,SplineCurve:pu}),hu=class extends xl{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new mu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new mu[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},gu=class extends hu{constructor(e){super(),this.type=`Path`,this.currentPoint=new W,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new lu(this.currentPoint.clone(),new W(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new du(this.currentPoint.clone(),new W(e,t),new W(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new su(this.currentPoint.clone(),new W(e,t),new W(n,r),new W(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new pu([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Sl(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},_u=class extends gu{constructor(e){super(e),this.uuid=rn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new gu().fromJSON(n))}return this}};function vu(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=yu(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=yu(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(rd(o))}i.sort(Eu);for(let e=0;e<i.length;e++)n=ed(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return xu(a,o,n,s,c,l,0),o}function yu(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=md(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=md(i/r|0,e[i],e[i+1],a);return a&&cd(a,a.next)&&(hd(a),a=a.next),a}function bu(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(cd(n,n.next)||sd(n.prev,n,n.next)===0)){if(hd(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function xu(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=nd(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Cu(e,r,i,a):Su(e))t.push(c.i,e.i,l.i),hd(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=wu(bu(e),t),xu(e,t,n,r,i,a,2)):o===2&&Tu(e,t,n,r,i,a):xu(bu(e),t,n,r,i,a,1);break}}}function Su(e){let t=e.prev,n=e.next;if(sd(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&ad(r,o,i,s,a,c,p.x,p.y)&&sd(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Cu(e,t,n,r){let i=e.prev,a=e.next;if(sd(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=nd(f,p,t,n,r),_=nd(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&ad(o,l,s,u,c,d,v.x,v.y)&&sd(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&ad(o,l,s,u,c,d,y.x,y.y)&&sd(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&ad(o,l,s,u,c,d,v.x,v.y)&&sd(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&ad(o,l,s,u,c,d,y.x,y.y)&&sd(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function wu(e,t){let n=e;do{let r=n.prev,i=n.next.next;!cd(r,i)&&ld(r,n,n.next,i)&&fd(r,i)&&fd(i,r)&&(t.push(r.i,n.i,i.i),hd(n),hd(n.next),n=e=i),n=n.next}while(n!==e);return bu(n)}function Tu(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&od(o,e)){let s=pd(o,e);o=bu(o,o.next),s=bu(s,s.next),xu(o,t,n,r,i,a,0),xu(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Eu(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function ed(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(cd(e,n))return n;do{if(cd(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&id(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);fd(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&td(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=pd(n,e);return bu(r,r.next),bu(n,n.next)}function td(e,t){return sd(e.prev,e,t.prev)<0&&sd(t.next,e,e.next)<0}function nd(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function rd(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function id(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function ad(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&id(e,t,n,r,i,a,o,s)}function od(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&ld(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(fd(e,t)&&fd(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(sd(e.prev,e,t.prev)||sd(e,t.prev,t))||cd(e,t)&&sd(e.prev,e,e.next)>0&&sd(t.prev,t,t.next)>0)}function sd(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function cd(e,t){return e.x===t.x&&e.y===t.y}function ld(e,t,n,r){let i=dd(sd(e,t,n)),a=dd(sd(e,t,r)),o=dd(sd(n,r,e)),s=dd(sd(n,r,t));return!!(i!==a&&o!==s||i===0&&ud(e,n,t)||a===0&&ud(e,r,t)||o===0&&ud(n,e,r)||s===0&&ud(n,t,r))}function ud(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function dd(e){return e>0?1:e<0?-1:0}function fd(e,t){return sd(e.prev,e,e.next)<0?sd(e,t,e.next)>=0&&sd(e,e.prev,t)>=0:sd(e,t,e.prev)<0||sd(e,e.next,t)<0}function pd(e,t){let n=gd(e.i,e.x,e.y),r=gd(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function md(e,t,n,r){let i=gd(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function hd(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function gd(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var _d=class{static triangulate(e,t,n=2){return vu(e,t,n)}},vd=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];yd(e),bd(n,e);let a=e.length;t.forEach(yd);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,bd(n,t[e]);let o=_d.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function yd(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function bd(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var xd=class e extends bl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Sd=class e extends ho{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Y(p,3)),this.setAttribute(`normal`,new Y(m,3)),this.setAttribute(`uv`,new Y(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Cd=class e extends ho{constructor(e=new _u([new W(0,.5),new W(-.5,-.5),new W(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new Y(r,3)),this.setAttribute(`normal`,new Y(i,3)),this.setAttribute(`uv`,new Y(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;vd.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];vd.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=vd.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},wd=class e extends ho{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new G,d=new G,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Y(p,3)),this.setAttribute(`normal`,new Y(m,3)),this.setAttribute(`uv`,new Y(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Td(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ef(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ef(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Ed(e){let t={};for(let n=0;n<e.length;n++){let r=Td(e[n]);for(let e in r)t[e]=r[e]}return t}function ef(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function tf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:q.workingColorSpace}var nf={clone:Td,merge:Ed},rf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,af=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,of=class extends To{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rf,this.fragmentShader=af,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Td(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new J().setHex(r.value);break;case`v2`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new tr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new or().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},sf=class extends of{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},cf=class extends To{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new J(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},lf=class extends To{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=z,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},uf=class extends To{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function df(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ff(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var pf=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},mf=class extends pf{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dt,endingEnd:dt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case R:i=e,o=2*t-n;break;case ft:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case R:a=e,s=2*n-t;break;case ft:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},hf=class extends pf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},gf=class extends pf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},_f=class extends pf{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=bf(n,t,g,y,r);i[p]=vf(x,o,_,b,m)}return i}};function vf(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function yf(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function bf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=vf(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=yf(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var xf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=df(t,this.TimeBufferType),this.values=df(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:df(e.times,Array),values:df(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ff(e.settings)&&(n.settings={inTangents:df(e.settings.inTangents,Array),outTangents:df(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new gf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new mf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _f(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ct:t=this.InterpolantFactoryMethodDiscrete;break;case L:t=this.InterpolantFactoryMethodLinear;break;case lt:t=this.InterpolantFactoryMethodSmooth;break;case ut:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ct;case this.InterpolantFactoryMethodLinear:return L;case this.InterpolantFactoryMethodSmooth:return lt;case this.InterpolantFactoryMethodBezier:return ut}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ff(this.settings)&&(Sf(this.settings.inTangents,e),Sf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ff(this.settings)&&(Cf(this.settings.inTangents,e),Cf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(H(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(H(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){H(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){H(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){H(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===lt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ff(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Sf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Cf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}xf.prototype.ValueTypeName=``,xf.prototype.TimeBufferType=Float32Array,xf.prototype.ValueBufferType=Float32Array,xf.prototype.DefaultInterpolation=L;var wf=class extends xf{constructor(e,t,n){super(e,t,n)}};wf.prototype.ValueTypeName=`bool`,wf.prototype.ValueBufferType=Array,wf.prototype.DefaultInterpolation=ct,wf.prototype.InterpolantFactoryMethodLinear=void 0,wf.prototype.InterpolantFactoryMethodSmooth=void 0;var Tf=class extends xf{constructor(e,t,n,r){super(e,t,n,r)}};Tf.prototype.ValueTypeName=`color`;var Ef=class extends xf{constructor(e,t,n,r){super(e,t,n,r)}};Ef.prototype.ValueTypeName=`number`;var ep=class extends pf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)fn.slerpFlat(i,0,a,c-o,a,c,s);return i}},tp=class extends xf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ep(this.times,this.values,this.getValueSize(),e)}};tp.prototype.ValueTypeName=`quaternion`,tp.prototype.InterpolantFactoryMethodSmooth=void 0;var np=class extends xf{constructor(e,t,n){super(e,t,n)}};np.prototype.ValueTypeName=`string`,np.prototype.ValueBufferType=Array,np.prototype.DefaultInterpolation=ct,np.prototype.InterpolantFactoryMethodLinear=void 0,np.prototype.InterpolantFactoryMethodSmooth=void 0;var rp=class extends xf{constructor(e,t,n,r){super(e,t,n,r)}};rp.prototype.ValueTypeName=`vector`;var ip={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(ap(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!ap(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function ap(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var op=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},sp=class{constructor(e){this.manager=e===void 0?op:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};sp.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var cp=new WeakMap,lp=class extends sp{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=ip.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=cp.get(a);e===void 0&&(e=[],cp.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=yt(`img`);function s(){l(),t&&t(this);let n=cp.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}cp.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),ip.remove(`image:${e}`);let n=cp.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}cp.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ip.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},up=class extends sp{constructor(e){super(e)}load(e,t,n,r){let i=new er,a=new lp(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},dp=class extends ci{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new J(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},fp=class extends dp{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ci.DEFAULT_UP),this.updateMatrix(),this.groundColor=new J(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},pp=new or,mp=new G,hp=new G,gp=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W(512,512),this.mapType=p,this.map=null,this.mapPass=null,this.matrix=new or,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ec,this._frameExtents=new W(1,1),this._viewportCount=1,this._viewports=[new tr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;mp.setFromMatrixPosition(e.matrixWorld),t.position.copy(mp),hp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){pp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(pp,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(pp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},_p=new G,vp=new fn,yp=new G,bp=class extends ci{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new or,this.projectionMatrix=new or,this.projectionMatrixInverse=new or,this.coordinateSystem=vt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_p,vp,yp),yp.x===1&&yp.y===1&&yp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_p,vp,yp.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(_p,vp,yp),yp.x===1&&yp.y===1&&yp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_p,vp,yp.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},xp=new G,Sp=new W,Cp=new W,wp=class extends bp{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nn*2*Math.atan(Math.tan(tn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xp.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xp.x,xp.y).multiplyScalar(-e/xp.z),xp.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xp.x,xp.y).multiplyScalar(-e/xp.z)}getViewSize(e,t){return this.getViewBounds(e,Sp,Cp),t.subVectors(Cp,Sp)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Tp=class extends gp{constructor(){super(new wp(90,1,.5,500)),this.isPointLightShadow=!0}},Ep=class extends dp{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Tp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},em=class extends bp{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},tm=class extends gp{constructor(){super(new em(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},nm=class extends dp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ci.DEFAULT_UP),this.updateMatrix(),this.target=new ci,this.shadow=new tm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},rm=-90,im=1,am=class extends ci{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new wp(rm,im,e,t);r.layers=this.layers,this.add(r);let i=new wp(rm,im,e,t);i.layers=this.layers,this.add(i);let a=new wp(rm,im,e,t);a.layers=this.layers,this.add(a);let o=new wp(rm,im,e,t);o.layers=this.layers,this.add(o);let s=new wp(rm,im,e,t);s.layers=this.layers,this.add(s);let c=new wp(rm,im,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},om=class extends wp{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},sm=RegExp(`[\\[\\]\\.:\\/]`,`g`),cm=`[^\\[\\]\\.:\\/]`,lm=`((?:WC+[\\/:])*)`.replace(`WC`,cm),um=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,cm),dm=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,cm),fm=RegExp(`^`+lm+`([^\\[\\]:\\/]+)?`+um+dm+`$`),pm=[`material`,`materials`,`bones`,`map`],mm=[`__proto__`,`constructor`,`prototype`],hm=class{constructor(e,t,n){let r=n||gm.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gm=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(sm,``)}static parseTrackName(e){let t=fm.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);pm.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(mm.includes(r)||mm.includes(n.objectIndex)||mm.includes(i)||mm.includes(a)){H(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){H(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){H(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){H(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){H(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){H(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){H(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){H(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gm.Composite=hm,gm.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},gm.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},gm.prototype.GetterByBindingType=[gm.prototype._getValue_direct,gm.prototype._getValue_array,gm.prototype._getValue_arrayElement,gm.prototype._getValue_toArray],gm.prototype.SetterByBindingTypeAndVersioning=[[gm.prototype._setValue_direct,gm.prototype._setValue_direct_setNeedsUpdate,gm.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gm.prototype._setValue_array,gm.prototype._setValue_array_setNeedsUpdate,gm.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gm.prototype._setValue_arrayElement,gm.prototype._setValue_arrayElement_setNeedsUpdate,gm.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gm.prototype._setValue_fromArray,gm.prototype._setValue_fromArray_setNeedsUpdate,gm.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _m=new or,vm=class{constructor(e,t,n=0,r=1/0){this.ray=new ys(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new _r,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):H(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return _m.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_m),this}intersectObject(e,t=!0,n=[]){return bm(e,this,n,t),n.sort(ym),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)bm(e[r],this,n,t);return n.sort(ym),n}};function ym(e,t){return e.distance-t.distance}function bm(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)bm(r[e],t,n,!0)}}var xm=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=U(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(U(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var Sm=class extends Tt{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Cm(e,t,n,r){let i=function(e){switch(e){case p:case m:return{byteLength:1,components:1};case g:case h:case b:return{byteLength:2,components:1};case x:case S:return{byteLength:2,components:4};case v:case _:case y:return{byteLength:4,components:1};case w:case T:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case E:return e*t;case j:case M:return e*t/i.components*i.byteLength;case N:case P:return e*t*2/i.components*i.byteLength;case D:return e*t*3/i.components*i.byteLength;case O:case ee:return e*t*4/i.components*i.byteLength;case te:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case re:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case I:case oe:return Math.max(e,16)*Math.max(t,8)/4;case ie:case ae:return Math.max(e,8)*Math.max(t,8)/2;case se:case ce:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case le:case fe:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case et:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case tt:case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ot:case st:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?V(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function wm(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Tm(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var X={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},Em=class extends rr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new fl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new _l(5,5,5),i=new of({name:`CubemapFromEquirect`,uniforms:Td(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new dc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=u),new am(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},eh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new am(1,10,null),this._boxMesh=new dc(new _l(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ih(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ih(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function th(e,t,n){return new Em(e,{minFilter:f,generateMipmaps:t,type:b,colorSpace:B,depthBuffer:n})}function nh(e,t,n){return new of({name:e,uniforms:t,vertexShader:X.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function rh(e){return nh(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ih(e){return nh(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ah=256,oh=256,sh=512,ch=class{constructor(e){this._cubeMapGenerator=new eh(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(sn(6/i),16),ah),o=Math.min(2*a,oh),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=th(a,!1,!1),n.texture.minFilter=u);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=nh(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(l*l),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(sn(n),oh),sh);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=th(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Z={common:{diffuse:{value:new J(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K}},envmap:{envMap:{value:null},envMapRotation:{value:new K},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new J(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0},uvTransform:{value:new K}},sprite:{diffuse:{value:new J(0xffffff)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}}},lh={basic:{uniforms:Ed([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:Ed([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new J(0)},envMapIntensity:{value:1}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:Ed([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:Ed([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:Ed([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new J(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:Ed([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:Ed([Z.points,Z.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:Ed([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:Ed([Z.common,Z.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:Ed([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:Ed([Z.sprite,Z.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new K},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distance:{uniforms:Ed([Z.common,Z.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distance_vert,fragmentShader:X.distance_frag},shadow:{uniforms:Ed([Z.lights,Z.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};lh.physical={uniforms:Ed([lh.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new K},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var uh={r:0,b:0,g:0},dh=new or,fh=new K;fh.set(-1,0,0,0,1,0,0,0,1);function ph(e,t,n,r,i,a){let o=new J(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new ch(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(uh,tf(e)),n.buffers.color.setClear(uh.r,uh.g,uh.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new dc(new _l(1,1,1),new of({name:`BackgroundCubeMaterial`,uniforms:Td(lh.backgroundCube.uniforms),vertexShader:lh.backgroundCube.vertexShader,fragmentShader:lh.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(dh.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(fh),l.material.toneMapped=q.getTransfer(i.colorSpace)!==ht,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new dc(new Sd(2,2),new of({name:`BackgroundMaterial`,uniforms:Td(lh.background.uniforms),vertexShader:lh.background.vertexShader,fragmentShader:lh.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=q.getTransfer(i.colorSpace)!==ht,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function mh(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function hh(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function gh(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(V(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&V(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function _h(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Co,s=new K,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var vh=256,yh=3,bh=20,xh=256,Sh=16,Ch=3,wh=new G,Th=new J,Eh=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new eh(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=wh}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Th));let h=new am(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(vh,sn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?vh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=th(e,!1,!1),n=Math.log2(e)-yh;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=th(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=nh(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=nh(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sh}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Sh);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Ch)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(xh*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=nh(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bh}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function eg(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new Eh(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new Eh(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new Em(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function tg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ct(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ng(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?eo:Ea)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function rg(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ig(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:H(`WebGLInfo: Unknown draw mode:`,r)}}}}function ag(e,t,n){let r=new WeakMap,i=new tr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ir(h,p,m,u);g.type=y,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new W(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function og(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var sg={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function cg(e,t,n,r,i,a){let o=new rr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ho;u.setAttribute(`position`,new Y([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Y([0,2,0,0,2,0],2));let d=new sf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new dc(u,d),p=new em(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],x=!1,S=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,x=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new rr(t,n,{type:b,depthBuffer:!1,stencilBuffer:!1}),c=new rr(t,n,{type:b,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ml(t,n),a===!0&&(l.format=A,l.type=C)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-S)/1e3;S=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},q.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=sg[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var lg=new er,ug=new ml(1,1),dg=new hl(1),fg=new ir,pg=new t,mg=new fl,hg=[],gg=[],_g=new Float32Array(16),vg=new Float32Array(9),yg=new Float32Array(4);function bg(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=hg[i];if(a===void 0&&(a=new Float32Array(i),hg[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function xg(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Sg(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Cg(e,t){let n=gg[t];n===void 0&&(n=new Int32Array(t),gg[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function wg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Tg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xg(n,t))return;e.uniform2fv(this.addr,t),Sg(n,t)}}function Eg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(xg(n,t))return;e.uniform3fv(this.addr,t),Sg(n,t)}}function e_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xg(n,t))return;e.uniform4fv(this.addr,t),Sg(n,t)}}function t_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xg(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Sg(n,t)}else{if(xg(n,r))return;yg.set(r),e.uniformMatrix2fv(this.addr,!1,yg),Sg(n,r)}}function n_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xg(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Sg(n,t)}else{if(xg(n,r))return;vg.set(r),e.uniformMatrix3fv(this.addr,!1,vg),Sg(n,r)}}function r_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xg(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Sg(n,t)}else{if(xg(n,r))return;_g.set(r),e.uniformMatrix4fv(this.addr,!1,_g),Sg(n,r)}}function i_(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function a_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xg(n,t))return;e.uniform2iv(this.addr,t),Sg(n,t)}}function o_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(xg(n,t))return;e.uniform3iv(this.addr,t),Sg(n,t)}}function s_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xg(n,t))return;e.uniform4iv(this.addr,t),Sg(n,t)}}function c_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function l_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xg(n,t))return;e.uniform2uiv(this.addr,t),Sg(n,t)}}function u_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(xg(n,t))return;e.uniform3uiv(this.addr,t),Sg(n,t)}}function d_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xg(n,t))return;e.uniform4uiv(this.addr,t),Sg(n,t)}}function f_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function p_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?f_(ug):lg,n.setTexture2D(t||a,i)}function m_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||pg,i)}function h_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?f_(dg):mg,n.setTextureCube(t||a,i)}function g_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||fg,i)}function __(e,t){e.uniform1fv(this.addr,t)}function v_(e,t){let n=bg(t,this.size,2);e.uniform2fv(this.addr,n)}function y_(e,t){let n=bg(t,this.size,3);e.uniform3fv(this.addr,n)}function b_(e,t){let n=bg(t,this.size,4);e.uniform4fv(this.addr,n)}function x_(e,t){let n=bg(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function S_(e,t){let n=bg(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function C_(e,t){let n=bg(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function w_(e,t){e.uniform1iv(this.addr,t)}function T_(e,t){e.uniform2iv(this.addr,t)}function E_(e,t){e.uniform3iv(this.addr,t)}function e1(e,t){e.uniform4iv(this.addr,t)}function t1(e,t){e.uniform1uiv(this.addr,t)}function n1(e,t){e.uniform2uiv(this.addr,t)}function r1(e,t){e.uniform3uiv(this.addr,t)}function i1(e,t){e.uniform4uiv(this.addr,t)}function a1(e,t,n){let r=this.cache,i=t.length,a=Cg(n,i),o;xg(r,a)||(e.uniform1iv(this.addr,a),Sg(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?f_(ug):lg;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function o1(e,t,n){let r=this.cache,i=t.length,a=Cg(n,i);xg(r,a)||(e.uniform1iv(this.addr,a),Sg(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||pg,a[e])}function s1(e,t,n){let r=this.cache,i=t.length,a=Cg(n,i),o;xg(r,a)||(e.uniform1iv(this.addr,a),Sg(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?f_(dg):mg;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function c1(e,t,n){let r=this.cache,i=t.length,a=Cg(n,i);xg(r,a)||(e.uniform1iv(this.addr,a),Sg(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||fg,a[e])}var l1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return wg;case 35664:return Tg;case 35665:return Eg;case 35666:return e_;case 35674:return t_;case 35675:return n_;case 35676:return r_;case 5124:case 35670:return i_;case 35667:case 35671:return a_;case 35668:case 35672:return o_;case 35669:case 35673:return s_;case 5125:return c_;case 36294:return l_;case 36295:return u_;case 36296:return d_;case 35678:case 36198:case 36298:case 36306:case 35682:return p_;case 35679:case 36299:case 36307:return m_;case 35680:case 36300:case 36308:case 36293:return h_;case 36289:case 36303:case 36311:case 36292:return g_}}(t.type)}},u1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return __;case 35664:return v_;case 35665:return y_;case 35666:return b_;case 35674:return x_;case 35675:return S_;case 35676:return C_;case 5124:case 35670:return w_;case 35667:case 35671:return T_;case 35668:case 35672:return E_;case 35669:case 35673:return e1;case 5125:return t1;case 36294:return n1;case 36295:return r1;case 36296:return i1;case 35678:case 36198:case 36298:case 36306:case 35682:return a1;case 35679:case 36299:case 36307:return o1;case 35680:case 36300:case 36308:case 36293:return s1;case 36289:case 36303:case 36311:case 36292:return c1}}(t.type)}},d1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},f1=/(\w+)(\])?(\[|\.)?/g;function p1(e,t){e.seq.push(t),e.map[t.id]=t}function m1(e,t,n){let r=e.name,i=r.length;for(f1.lastIndex=0;;){let a=f1.exec(r),o=f1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){p1(n,l===void 0?new l1(s,e,t):new u1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new d1(s),p1(n,e)),n=e}}}var h1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);m1(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function g1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var _1=37297,v1=0,y1=new K;function b1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var x1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},S1=new G;function C1(e){return e!==``}function w1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function T1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var E1=/^[ \t]*#include +<([\w\d./]+)>/gm;function e0(e){return e.replace(E1,t0)}function t0(e,t){let n=X[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return e0(n)}var n0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function r0(e){return e.replace(n0,i0)}function i0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function a0(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var o0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},s0={302:`ENVMAP_MODE_REFRACTION`},c0={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function l0(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return o0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:s0[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:c0[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(C1).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(C1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(C1).join(`
`)).length>0&&(g+=`
`)):(h=[a0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(C1).join(`
`),g=[a0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:X.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=x1[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,X.colorspace_pars_fragment,function(e,t){let n=function(e){q._getMatrix(y1,q.workingColorSpace,e);let t=`mat3( ${y1.elements.map(e=>e.toFixed(4))} )`;switch(q.getTransfer(e)){case mt:return[t,`LinearTransferOETF`];case ht:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(q.getLuminanceCoefficients(S1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${S1.x.toFixed(4)}, ${S1.y.toFixed(4)}, ${S1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(C1).join(`
`)),o=e0(o),o=w1(o,n),o=T1(o,n),s=e0(s),s=w1(s,n),s=T1(s,n),o=r0(o),s=r0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=g1(i,i.VERTEX_SHADER,v),x=g1(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=b1(i,b,`vertex`),n=b1(i,x,`fragment`);H(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new h1(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,_1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=v1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var u0=0,d0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new f0(e),t.set(e,n)),n}},f0=class{constructor(e){this.id=u0++,this.code=e,this.usedTimes=0}};function p0(e,t,n,r,i,a){let o=new _r,s=new d0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=lh[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,ee=!!i.map,te=!!i.matcap,ne=!!x,re=ne&&x.isPMREMTexture===!0,F=!!i.aoMap,ie=!!i.lightMap,I=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,Se=fe&&!!i.diffuseRoughnessMap,Ce=he&&!!i.iridescenceMap,we=he&&!!i.iridescenceThicknessMap,Te=ge&&!!i.sheenColorMap,Ee=ge&&!!i.sheenRoughnessMap,et=!!i.specularMap,tt=!!i.specularColorMap,nt=!!i.specularIntensityMap,rt=_e&&!!i.transmissionMap,it=_e&&!!i.thicknessMap,at=!!i.gradientMap,ot=!!i.alphaMap,st=i.alphaTest>0,ct=!!i.alphaHash,L=!!i.extensions,lt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(lt=e.toneMapping);let ut=re?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,dt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:q.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:te,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:re,envMapMaxLod:re?ut.length-1:null,envMapSize:re?ut[0].width:null,aoMap:F,lightMap:ie,bumpMap:I,normalMap:ae,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:Se,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:et,specularColorMap:tt,specularIntensityMap:nt,transmission:_e,transmissionMap:rt,thicknessMap:it,gradientMap:at,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ot,alphaTest:st,alphaHash:ct,combine:i.combine,mapUv:ee&&p(i.map.channel),aoMapUv:F&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:I&&p(i.bumpMap.channel),normalMapUv:ae&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:et&&p(i.specularMap.channel),specularColorMapUv:tt&&p(i.specularColorMap.channel),specularIntensityMapUv:nt&&p(i.specularIntensityMap.channel),transmissionMapUv:rt&&p(i.transmissionMap.channel),thicknessMapUv:it&&p(i.thicknessMap.channel),alphaMapUv:ot&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ae||ue),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ee||ot),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:lt,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&q.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&q.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:L&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(L&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=lh[t];n=nf.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new l0(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function m0(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function h0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function g0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||h0),r.length>1&&r.sort(t||g0),i.length>1&&i.sort(t||g0)}}}function v0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new _0,e.set(t,[i])):n>=r.length?(i=new _0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function y0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new J};break;case`SpotLight`:n={position:new G,direction:new G,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new J,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new J,groundColor:new J};break;case`RectAreaLight`:n={color:new J,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}var b0=0;function x0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function S0(e){let t=new y0,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new G,a=new or,o=new or;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(x0);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=b0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function C0(e){let t=new S0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function w0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new C0(e),t.set(n,[a])):r>=i.length?(a=new C0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var T0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ev=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],tv=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],nv=new or,rv=new G,iv=new G;function av(e,t,n){let r=new Ec,i=new W,a=new W,o=new tr,c=new lf,l=new uf,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new of({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:T0,fragmentShader:E0}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new ho;g.setAttribute(`position`,new Ta(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new dc(g,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,c){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(V(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,d=t.length;l<d;l++){let d=t[l],p=d.shadow;if(p===void 0){V(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let g=p.getFrameExtents();i.multiply(g),a.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(a.x=Math.floor(f/g.x),i.x=a.x*g.x,p.mapSize.x=a.x),i.y>f&&(a.y=Math.floor(f/g.y),i.y=a.y*g.y,p.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=_,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){V(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new rr(i.x,i.y,{format:N,type:b,minFilter:u,magFilter:u,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new ml(i.x,i.y,y),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=k,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s}else d.isPointLight?(p.map=new Em(i.x),p.map.depthTexture=new hl(i.x,v)):(p.map=new rr(i.x,i.y),p.map.depthTexture=new ml(i.x,i.y,v)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=k,this.type===1?(p.map.depthTexture.compareFunction=_?518:515,p.map.depthTexture.minFilter=u,p.map.depthTexture.magFilter=u):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,c);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:c.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),rv.setFromMatrixPosition(d.matrixWorld),e.position.copy(rv),iv.copy(e.position),iv.add(ev[t]),e.up.copy(tv[t]),e.lookAt(iv),e.updateMatrixWorld(),n.makeTranslation(-rv.x,-rv.y,-rv.z),nv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(nv,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),m.viewport(o)}r=p.getFrustum(t),T(n,c,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,c),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(l,d,p)};function C(n,r){let a=t.update(_);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new rr(i.x,i.y,{format:N,type:b}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,_,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,_,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ov(e,t){let n=new function(){let t=!1,n=new tr,r=null,i=new tr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?I(e.DEPTH_TEST):ae(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=wt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?I(e.STENCIL_TEST):ae(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},ee=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new tr().fromArray(ee),re=new tr().fromArray(te);function F(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=F(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=F(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=F(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=F(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),I(e.DEPTH_TEST),r.setFunc(3),le(!1),ue(1),I(e.CULL_FACE),ce(0);function I(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ae(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let oe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};oe[103]=e.MIN,oe[104]=e.MAX;let se={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ce(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ae(e.BLEND),p=!1);else if(p===!1&&(I(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:H(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:H(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:H(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:H(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(oe[n],oe[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(se[r],se[i],se[o],se[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function le(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ue(t){t===0?ae(e.CULL_FACE):(I(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function de(t,n,i){t?(I(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ae(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:I,disable:ae,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ce,setMaterial:function(t,a){t.side===2?ae(e.CULL_FACE):I(e.CULL_FACE);let o=t.side===1;a&&(o=!o),le(o),t.blending===1&&t.transparent===!1?ce(0):ce(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),de(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?I(e.SAMPLE_ALPHA_TO_COVERAGE):ae(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:le,setCullFace:ue,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:de,setScissorTest:function(t){t?I(e.SCISSOR_TEST):ae(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function sv(e,t,n,r,p,m,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new W,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):yt(`canvas`)}function D(e,t,n){let r=1,i=Ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function k(t){e.generateMipmap(t)}function j(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function M(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?mt:q.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function N(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function P(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function te(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ne(e){F(e.target)}function re(e){ie(e.target)}function F(e){e.removeEventListener(`dispose`,ne),te(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&I(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ie(t){t.removeEventListener(`dispose`,re),te(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&F(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function I(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],h.memory.textures--}let ae=0;function oe(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function se(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=fe(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=q.getPrimaries(q.workingColorSpace),r=i.colorSpace===``?null:q.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=i.isCompressedTexture||i.image[0].isCompressedTexture,d=i.image[0]&&i.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!u&&!d?f[e]=D(i.image[e],!0,p.maxCubemapSize):f[e]=d?i.image[e].image:i.image[e],f[e]=Se(i,f[e]);let h=f[0],g=m.convert(i.format,i.colorSpace),_=m.convert(i.type),v=M(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=P(i,h),C;if(de(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=N(i.format===A,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(u){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=Ce(f[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(d){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(i)&&i.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ce={[i]:e.REPEAT,[a]:e.CLAMP_TO_EDGE,[o]:e.MIRRORED_REPEAT},le={[s]:e.NEAREST,[c]:e.NEAREST_MIPMAP_NEAREST,[l]:e.NEAREST_MIPMAP_LINEAR,[u]:e.LINEAR,[d]:e.LINEAR_MIPMAP_NEAREST,[f]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,i){let a=i.magFilter,o=i.minFilter;if(i.type===1015&&i.format!==1026&&i.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((a!==1003||o!==1003&&o!==1004)&&Ct(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),a=s,o=o!==1003&&o!==1006&&i.mipmaps.length>0?c:s),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[a]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[o]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ue[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let a=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,p.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ne),ee(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&I(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=fe(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=q.getPrimaries(q.workingColorSpace),r=i.colorSpace===``?null:q.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=D(i.image,!1,p.maxTextureSize);r=Se(i,r);let u=m.convert(i.format,i.colorSpace),d=m.convert(i.type),f=M(i.internalFormat,u,d,i.normalized,i.colorSpace,i.isVideoTexture);de(o,i);let h,g=i.mipmaps,_=i.isVideoTexture!==!0,v=l.__version===void 0||s===!0,y=c.dataReady,x=P(i,r);if(i.isDepthTexture)f=N(i.format===A,i.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,f,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,f,r.width,r.height,0,u,d,null));else if(i.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,d,h.data):n.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,u,d,h.data);i.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,x,f,r.width,r.height),y&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,u,d)):n.texImage2D(e.TEXTURE_2D,0,f,r.width,r.height,0,u,d,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(u!==null){if(_){if(y){if(i.layerUpdates.size>0){let r=Cm(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,u,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,u,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,r.depth,0,h.data,0,0)}else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,u,d,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,r.depth,0,u,d,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,d,h.data):n.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,u,d,h.data):u===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,r.width,r.height,r.depth),y){if(i.layerUpdates.size>0){let t=Cm(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,u,d,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,u,d,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,f,r.width,r.height,r.depth,0,u,d,r.data)}else if(i.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,x,f,r.width,r.height,r.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,u,d,r.data)):n.texImage3D(e.TEXTURE_3D,0,f,r.width,r.height,r.depth,0,u,d,r.data);else if(i.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,x,f,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,f,t,i,0,u,d,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),b.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(v||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=Ce(g[0]);n.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,u,d,h):n.texImage2D(e.TEXTURE_2D,t,f,u,d,h);i.generateMipmaps=!1}else if(_){if(v){let t=Ce(r);n.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,u,d,r)}else n.texImage2D(e.TEXTURE_2D,0,f,u,d,r);O(i)&&i.mipmapsAutoUpdate===!0&&k(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function he(t,i,a,o,s,c){let l=m.convert(a.format,a.colorSpace),u=m.convert(a.type),d=M(a.internalFormat,l,u,a.normalized,a.colorSpace),f=r.get(i),p=r.get(a);if(p.__renderTarget=i,!f.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,d,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,d,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),xe(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,p.__webglTexture,0,be(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,p.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=N(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xe(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=M(a.internalFormat,o,s,a.normalized,a.colorSpace);xe(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?se(i.depthTexture,0):oe(i.depthTexture,0);let l=s.__webglTexture,u=be(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)xe(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)xe(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ye=[];function be(e){return Math.min(p.maxSamples,e.samples)}function xe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(q.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):H(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=ae;return e>=p.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),ae+=1,e},this.resetTextureUnits=function(){ae=0},this.getTextureUnits=function(){return ae},this.setTextureUnits=function(e){ae=e},this.setTexture2D=oe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=se,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ve(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,re),ee(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,h.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&xe(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=m.convert(r.format,r.colorSpace),o=m.convert(r.type),c=M(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=be(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),de(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)he(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else he(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),de(l,o),he(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),O(o)&&k(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),de(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)he(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else he(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ve(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=j(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(xe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),_===!0&&(ye.length=0,ye.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ye.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=xe,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):F(t))}C.clear(),b.clear()}}function cv(e,t){return{convert:function(n,r=``){let i,a=q.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var lv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uv=`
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

}`,dv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new gl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new of({vertexShader:lv,fragmentShader:uv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dc(new Sd(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fv=class extends Tt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,m=null,h=typeof XRWebGLBinding<`u`,g=new dv,_={},y=t.getContextAttributes(),b=null,x=null,S=[],w=[],T=new W,E=null,D=null,j=new wp;j.viewport=new tr;let M=new wp;M.viewport=new tr;let N=[j,M],P=new om,ee=null,te=null;function ne(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=S[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){r.removeEventListener(`select`,ne),r.removeEventListener(`selectstart`,ne),r.removeEventListener(`selectend`,ne),r.removeEventListener(`squeeze`,ne),r.removeEventListener(`squeezestart`,ne),r.removeEventListener(`squeezeend`,ne),r.removeEventListener(`end`,re),r.removeEventListener(`inputsourceschange`,F);for(let e=0;e<S.length;e++){let t=w[e];t!==null&&(w[e]=null,S[e].disconnect(t))}ee=null,te=null,g.reset();for(let e in _)delete _[e];if(e.setRenderTarget(b),f=null,d=null,u=null,r=null,x=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),D!==null){let e=D.camera;e.fov=D.fov,e.zoom=D.zoom,e.updateProjectionMatrix(),D=null}n.dispatchEvent({type:`sessionend`})}function F(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,S[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<S.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=S[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=S[e];return t===void 0&&(t=new di,S[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=S[e];return t===void 0&&(t=new di,S[e]=t),t.getGripSpace()},this.getHand=function(e){let t=S[e];return t===void 0&&(t=new di,S[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,ne),r.addEventListener(`selectstart`,ne),r.addEventListener(`selectend`,ne),r.addEventListener(`squeeze`,ne),r.addEventListener(`squeezestart`,ne),r.addEventListener(`squeezeend`,ne),r.addEventListener(`end`,re),r.addEventListener(`inputsourceschange`,F),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?A:k,a=y.stencil?C:v);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new rr(d.textureWidth,d.textureHeight,{format:O,type:p,depthTexture:new ml(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new rr(f.framebufferWidth,f.framebufferHeight,{format:O,type:p,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ae.setContext(r),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(ee!==P.near||te!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),ee=P.near,te=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;ie(P,i);for(let e=0;e<a.length;e++)ie(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),D===null&&e.isPerspectiveCamera&&(D={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=nn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,P,i)},this.getCamera=function(){return P},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(e){return _[e]};let I=null,ae=new wm;ae.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=N[n];o===void 0&&(o=new wp,o.layers.enable(n),o.viewport=new tr,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=_[n];e||(e=new gl,_[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<S.length;e++){let t=w[e],n=S[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}I&&I(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){I=e},this.dispose=function(){}}},pv=new or,mv=new K;mv.set(-1,0,0,0,1,0,0,0,1);function hv(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(pv.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(mv),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,tf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function gv(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?V(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):V(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var _v=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vv=null,yv=class{constructor(e={}){let{canvas:t=function(){let e=yt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:h=!1,outputBufferType:_=p}=e;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);y=n.getContextAttributes().alpha}else y=o;let w=_,T=new Set([ee,P,M]),E=new Set([p,v,g,C,x,S]),D=new Uint32Array(4),O=new Int32Array(4),k={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,j=null,te=[],ne=[],re=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,ie=!1,I=null,ae=null,oe=null,se=null;this._outputColorSpace=pt;let ce=0,le=0,ue=null,de=-1,fe=null,pe=new tr,me=new tr,he=null,ge=new J(0),_e=0,ve=t.width,ye=t.height,be=1,xe=null,Se=null,Ce=new tr(0,0,ve,ye),we=new tr(0,0,ve,ye),Te=!1,Ee=new Ec,et=new tl,tt=!1,nt=!1,rt=new or,it=new G,at=new tr,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function ct(){return ue===null?be:1}let L=n;function lt(e,n){return t.getContext(e,n)}let ut,dt,R,ft,z,B,mt,ht,gt,_t,bt,St,Ct,wt,Tt,Et,en,tn,nn,rn,U,an,on;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ln,!1),t.addEventListener(`webglcontextrestored`,un,!1),t.addEventListener(`webglcontextcreationerror`,dn,!1),L===null){let t=`webgl2`;if((L=lt(t,e))===null)throw lt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}sn()}catch(e){throw t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),H(`WebGLRenderer: `+e.message),e}function sn(){ut=new tg(L),ut.init(),U=new cv(L,ut),dt=new gh(L,ut,e,U),R=new ov(L,ut),dt.reversedDepthBuffer&&h&&R.buffers.depth.setReversed(!0),ae=L.createFramebuffer(),oe=L.createFramebuffer(),se=L.createFramebuffer(),ft=new ig(L),z=new m0,B=new sv(L,ut,R,z,dt,U,ft),mt=new eg(F),ht=new Tm(L),an=new mh(L,ht),gt=new ng(L,ht,ft,an),_t=new og(L,gt,ht,an,ft),tn=new ag(L,dt,B),Tt=new _h(z),bt=new p0(F,mt,ut,dt,an,Tt),St=new hv(F,z),Ct=new v0,wt=new w0(ut),en=new ph(F,mt,R,_t,y,c),Et=new av(F,_t,dt),on=new gv(L,ft,dt,R),nn=new hh(L,ut,ft),rn=new rg(L,ut,ft),ft.programs=bt.programs,F.capabilities=dt,F.extensions=ut,F.properties=z,F.renderLists=Ct,F.shadowMap=Et,F.state=R,F.info=ft}w!==1009&&(re=new cg(w,t.width,t.height,s,r,i));let cn=new fv(F,L);function ln(e){e.preventDefault(),xt(`WebGLRenderer: Context Lost.`),ie=!0}function un(){xt(`WebGLRenderer: Context Restored.`),ie=!1;let e=ft.autoReset,t=Et.enabled,n=Et.autoUpdate,r=Et.needsUpdate,i=Et.type;sn(),ft.autoReset=e,Et.enabled=t,Et.autoUpdate=n,Et.needsUpdate=r,Et.type=i}function dn(e){H(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function W(e){let t=e.target;t.removeEventListener(`dispose`,W),function(e){(function(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){bt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&bt.releaseShaderCache(e)})(e),z.remove(e)}(t)}function fn(e,t,n,r){I!==null&&e.isNodeMaterial&&I.setObject(r,e),tt===!0&&Tt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Sn(e,t,r),e.side=0,e.needsUpdate=!0,Sn(e,t,r),e.side=2):Sn(e,t,r)}this.xr=cn,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(e){e!==void 0&&e!==be&&(be=e,this.setSize(ve,ye,!1))},this.getSize=function(e){return e.set(ve,ye)},this.setSize=function(e,n,r=!0){cn.isPresenting?V(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,ye=n,t.width=Math.floor(e*be),t.height=Math.floor(n*be),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),re!==null&&re.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*be,ye*be).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,ye=n,be=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),re!==null&&re.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(w===1009)H(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}re.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),R.viewport(pe.copy(Ce).multiplyScalar(ct()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),R.scissor(me.copy(we).multiplyScalar(ct()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){R.setScissorTest(Te=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(en.getClearColor())},this.setClearColor=function(){en.setClearColor(...arguments)},this.getClearAlpha=function(){return en.getClearAlpha()},this.setClearAlpha=function(){en.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ue!==null){let t=ue.texture.format;e=T.has(t)}if(e){let e=ue.texture.type,t=E.has(e),n=en.getClearColor(),r=en.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(D[0]=i,D[1]=a,D[2]=o,D[3]=r,L.clearBufferuiv(L.COLOR,0,D)):(O[0]=i,O[1]=a,O[2]=o,O[3]=r,L.clearBufferiv(L.COLOR,0,O))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),I=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),re!==null&&re.dispose(),en.dispose(),Ct.dispose(),wt.dispose(),B.dispose(),z.dispose(),mt.dispose(),_t.dispose(),gt.dispose(),an.dispose(),on.dispose(),bt.dispose(),cn.dispose(),cn.removeEventListener(`sessionstart`,mn),cn.removeEventListener(`sessionend`,K),hn.stop()},this.renderBufferDirect=function(e,t,n,r,i,o){t===null&&(t=ot);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=ot),B.resetTextureUnits();let o=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=ue===null?F.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:q.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,d=mt.get(r.envMap||s,l),f=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,p=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),m=!!n.morphAttributes.position,h=!!n.morphAttributes.normal,g=!!n.morphAttributes.color,_=0;r.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(_=F.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,x=z.get(r),S=j.state.lights;if(tt===!0&&(nt===!0||e!==fe)){let t=e===fe&&r.id===de;Tt.setState(r,e,t)}let C=!1,w=!1;r.version===x.__version?x.needsLights&&x.lightsStateVersion!==S.state.version||i.isBatchedMesh&&x.batching===!1||!i.isBatchedMesh&&x.batching===!0||i.isBatchedMesh&&x.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&x.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&x.instancing===!1||!i.isInstancedMesh&&x.instancing===!0||i.isSkinnedMesh&&x.skinning===!1||!i.isSkinnedMesh&&x.skinning===!0||i.isInstancedMesh&&x.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&x.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&x.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&x.instancingMorph===!1&&i.morphTexture!==null?C=!0:x.envMap===d?r.fog===!0&&x.fog!==o||x.numClippingPlanes!==void 0&&(x.numClippingPlanes!==Tt.numPlanes||x.numIntersection!==Tt.numIntersection)?C=!0:x.vertexAlphas===f&&x.vertexTangents===p&&x.morphTargets===m&&x.morphNormals===h&&x.morphColors===g&&x.morphTargetsCount===y&&x.numLightProbeGrids===xn(j.state.lightProbeGridArray)?(x.outputColorSpace!==c||x.toneMapping!==_)&&(w=!0):C=!0:C=!0:(C=!0,x.__version=r.version);let T=x.currentProgram;(C===!0||w===!0)&&(T=w===!0?function(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Sn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):Sn(r,t,i),I&&r.isNodeMaterial&&I.onUpdateProgram(r,T,x));let E=!1,D=!1,O=!1,A=T.getUniforms(),M=x.uniforms;if(R.useProgram(T.program)&&(O=D=E=!0),r.id!==de&&(de=r.id,D=!0),E||fe!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(L,`projectionMatrix`,e.projectionMatrix),A.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(L,it.setFromMatrixPosition(e.matrixWorld)),dt.logarithmicDepthBuffer&&A.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,O=D=!0)}if(x.needsLights&&(S.state.sunShadowMap.length>0&&A.setValue(L,`sunShadowMap`,S.state.sunShadowMap,B),S.state.directionalShadowMap.length>0&&A.setValue(L,`directionalShadowMap`,S.state.directionalShadowMap,B),S.state.spotShadowMap.length>0&&A.setValue(L,`spotShadowMap`,S.state.spotShadowMap,B),S.state.pointShadowMap.length>0&&A.setValue(L,`pointShadowMap`,S.state.pointShadowMap,B)),i.isSkinnedMesh){A.setOptional(L,i,`bindMatrix`),A.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(L,`boneTexture`,e.boneTexture,B))}i.isBatchedMesh&&(A.setOptional(L,i,`batchingTexture`),A.setValue(L,`batchingTexture`,i._matricesTexture,B),A.setOptional(L,i,`batchingIdTexture`),A.setValue(L,`batchingIdTexture`,i._indirectTexture,B),A.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(L,`batchingColorTexture`,i._colorsTexture,B));let P=n.morphAttributes;if((P.position!==void 0||P.normal!==void 0||P.color!==void 0)&&tn.update(i,n,T),(D||x.receiveShadow!==i.receiveShadow)&&(x.receiveShadow=i.receiveShadow,A.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(M.envMapIntensity.value=t.environmentIntensity),M.dfgLUT!==void 0&&(M.dfgLUT.value=(vv===null&&(vv=new pc(_v,16,16,N,b),vv.name=`DFG_LUT`,vv.minFilter=u,vv.magFilter=u,vv.wrapS=a,vv.wrapT=a,vv.generateMipmaps=!1,vv.needsUpdate=!0),vv)),D){if(A.setValue(L,`toneMappingExposure`,F.toneMappingExposure),x.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(M,O),o&&r.fog===!0&&St.refreshFogUniforms(M,o),St.refreshMaterialUniforms(M,r,be,ye,j.state.transmissionRenderTarget[e.id]),x.needsLights&&x.numLightProbeGrids>0){let e=k,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;M.probesSH.value=e.textures,M.probesMin.value=e.min,M.probesMax.value=e.max,M.probesResolution.value=e.resolution,M.probesIntensity.value=e.intensity}h1.upload(L,Cn(x),M,B)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(h1.upload(L,Cn(x),M,B),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(L,`center`,i.center),A.setValue(L,`modelViewMatrix`,i.modelViewMatrix),A.setValue(L,`normalMatrix`,i.normalMatrix),A.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];on.update(n,T),on.bind(n,T)}}return T}(e,t,n,r,i);R.setMaterial(r,s);let l=n.index,d=1;if(r.wireframe===!0){if((l=gt.getWireframeAttribute(n))===void 0)return;d=2}let f=n.drawRange,p=n.attributes.position,m=f.start*d,h=(f.start+f.count)*d;o!==null&&(m=Math.max(m,o.start*d),h=Math.min(h,(o.start+o.count)*d)),l===null?p!=null&&(m=Math.max(m,0),h=Math.min(h,p.count)):(m=Math.max(m,0),h=Math.min(h,l.count));let g=h-m;if(g<0||g===1/0)return;an.setup(i,r,c,n,l);let _,v=nn;if(l!==null&&(_=ht.get(l),(v=rn).setIndex(_)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*ct()),v.setMode(L.LINES)):v.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*ct()),i.isLineSegments?v.setMode(L.LINES):i.isLineLoop?v.setMode(L.LINE_LOOP):v.setMode(L.LINE_STRIP)}else i.isPoints?v.setMode(L.POINTS):i.isSprite&&v.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(ut.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?ht.get(l).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(m,g,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(m,g,t)}else v.render(m,g)},this.compile=function(e,t,n=null){n===null&&(n=e),I!==null&&I.renderStart(e,t,n),j=wt.get(n),j.init(t),ne.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),I!==null&&I.updateLights(j.state.lightsArray),nt=this.localClippingEnabled,(tt=Tt.init(this.clippingPlanes,nt))===!0&&Tt.setGlobalState(this.clippingPlanes,t),I!==null&&Et.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];fn(o,n,t,e),r.add(o)}else fn(i,n,t,e),r.add(i)}}),j=ne.pop(),I!==null&&I.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ut.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let pn=null;function mn(){hn.stop()}function K(){hn.start()}let hn=new wm;function gn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&at.setFromMatrixPosition(e.matrixWorld).applyMatrix4(rt);let i=_t.update(e),a=e.material;a.visible&&A.push(e,i,a,n,at.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=_t.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),at.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),at.copy(e.boundingSphere.center)),at.applyMatrix4(e.matrixWorld).applyMatrix4(rt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&A.push(e,i,c,n,at.z,s,t)}}else a.visible&&A.push(e,i,a,n,at.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)gn(i[e],t,n,r)}function _n(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),tt===!0&&Tt.setGlobalState(F.clippingPlanes,n),r&&R.viewport(pe.copy(r)),i.length>0&&yn(i,t,n),a.length>0&&yn(a,t,n),o.length>0&&yn(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function vn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=ut.has(`EXT_color_buffer_half_float`)||ut.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new rr(1,1,{generateMipmaps:!0,type:e?b:p,minFilter:f,samples:Math.max(4,dt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:q.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||pe;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),c=F.getActiveCubeFace(),l=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(ge),(_e=F.getClearAlpha())<1&&F.setClearColor(0xffffff,.5),F.clear(),st&&en.render(n);let u=F.toneMapping;F.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),tt===!0&&Tt.setGlobalState(F.clippingPlanes,r),yn(e,n,r),B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a),ut.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,bn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a))}F.setRenderTarget(s,c,l),F.setClearColor(ge,_e),d!==void 0&&(r.viewport=d),F.toneMapping=u}function yn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&bn(o,t,n,s,l,c)}}function bn(e,t,n,r,i,a){I!==null&&i.isNodeMaterial&&I.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function xn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Sn(e,t,n){t.isScene!==!0&&(t=ot);let r=z.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=bt.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=bt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=mt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,W),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return wn(e,s),d}else s.uniforms=bt.getUniforms(e),I!==null&&e.isNodeMaterial&&I.build(e,n,s),e.onBeforeCompile(s,F),d=bt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Tt.uniform),wn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=xn(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Cn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=h1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function wn(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Tn(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=dt.textureFormatReadable(e.format),t.__typeReadable=dt.textureTypeReadable(e.type)),t}hn.setAnimationLoop(function(e){pn&&pn(e)}),typeof self<`u`&&hn.setContext(self),this.setAnimationLoop=function(e){pn=e,cn.setAnimationLoop(e),e===null?hn.stop():hn.start()},cn.addEventListener(`sessionstart`,mn),cn.addEventListener(`sessionend`,K),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){H(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ie===!0)return;I!==null&&I.renderStart(e,t);let n=cn.enabled===!0&&cn.isPresenting===!0,r=re!==null&&(ue===null||n)&&re.begin(F,ue);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),cn.enabled===!0&&cn.isPresenting===!0&&(re===null||re.isCompositing()===!1)&&(cn.cameraAutoUpdate===!0&&cn.updateCamera(t),t=cn.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,ue),j=wt.get(e,ne.length),j.init(t),j.state.textureUnits=B.getTextureUnits(),ne.push(j),rt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?et.setFromArrayCamera(t):Ee.setFromProjectionMatrix(rt,vt,t.reversedDepth),nt=this.localClippingEnabled,tt=Tt.init(this.clippingPlanes,nt),A=Ct.get(e,te.length),A.init(),te.push(A),this.info.render.frame++,cn.enabled===!0&&cn.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&gn(e,t,-1/0,F.sortObjects)}gn(e,t,0,F.sortObjects),A.finish(),I!==null&&I.updateLights(j.state.lightsArray),F.sortObjects===!0&&A.sort(xe,Se),(st=cn.enabled===!1||cn.isPresenting===!1||cn.hasDepthSensing()===!1)&&en.addToRenderList(A,e),this.info.autoReset===!0&&this.info.reset(),tt===!0&&Tt.beginShadows();let i=j.state.shadowsArray;if(Et.render(i,e,t),tt===!0&&Tt.endShadows(),(r&&re.hasRenderPass())===!1){let n=A.opaque,r=A.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)vn(n,r,e,i[t]);st&&en.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];_n(A,e,n,n.viewport)}}else r.length>0&&vn(n,r,e,t),st&&en.render(e),_n(A,e,t)}ue!==null&&le===0&&(B.updateMultisampleRenderTarget(ue),B.updateRenderTargetMipmap(ue)),r&&re.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),an.resetDefaultState(),de=-1,fe=null,ne.pop(),ne.length>0?(j=ne[ne.length-1],B.setTextureUnits(j.state.textureUnits),tt===!0&&Tt.setGlobalState(F.clippingPlanes,j.state.camera)):j=null,te.pop(),A=te.length>0?te[te.length-1]:null,I!==null&&I.renderEnd()},this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ue=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,R.viewport(pe),R.scissor(me),R.setScissorTest(he),de=-1;return}if(o.__webglFramebuffer===void 0)B.setupRenderTarget(e);else if(o.__hasExternalTextures)B.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);B.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&B.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else pe.copy(Ce).multiplyScalar(be).round(),me.copy(we).multiplyScalar(be).round(),he=Te;if(n!==0&&(r=ae),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(pe),R.scissor(me),R.setScissorTest(he),i){let r=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=z.get(e.textures[r]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}de=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=Tn(o);if(u.__formatReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,U.convert(c),U.convert(l),a)}finally{R.bindFramebuffer(L.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let f=Tn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,U.convert(u),U.convert(d),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),R.bindFramebuffer(L.READ_FRAMEBUFFER,o);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(p),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;B.setTexture2D(e,0),R.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=U.convert(t.format),_=U.convert(t.type),v;t.isData3DTexture?(B.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(B.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(B.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,oe),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&B.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?B.setTextureCube(e,0):e.isData3DTexture?B.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?B.setTexture2DArray(e,0):B.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){ce=0,le=0,ue=null,R.reset(),an.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return vt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=q._getDrawingBufferColorSpace(e),t.unpackColorSpace=q._getUnpackColorSpace()}},bv=`./data/`,xv=async(e,t=`json`)=>{let n=await fetch(bv+e);if(!n.ok)throw Error(`${e}: ${n.status}`);return n[t]()},Sv={};async function Cv(e=()=>{}){let t={meta:[`meta.json`],weit:[`hoehe_weit.bin`,Int16Array],nah:[`hoehe_nah.bin`,Int16Array],diff:[`gelaende_diff.bin`,Int16Array],zone:[`gelaende_zone.bin`,Uint8Array],lodPos:[`lod2_pos.bin`,Int16Array],lodArt:[`lod2_art.bin`,Uint8Array],lodJahr:[`lod2_jahr.bin`,Uint8Array],baeume:[`baeume.bin`,Int16Array],altdorf:[`altdorf.json`],gebaeude:[`gebaeude.json`],flaechen:[`flaechen.json`],wege:[`wege.json`]},n=Object.keys(t).length,r=0;return await Promise.all(Object.entries(t).map(async([t,[i,a]])=>{let o=await xv(i,a?`arrayBuffer`:`json`);Sv[t]=a?new a(o):o,e(++r/n)})),Sv}var wv=e=>bv+e,Tv=e=>()=>(((e=Math.imul(e^e>>>15,0x85ebca77)+0x9e3779b9|0)^e>>>13)>>>0)/4294967296,Ev=Tv;function ey(e,t){let n=document.createElement(`canvas`);return n.width=n.height=e,t(n.getContext(`2d`),e,Tv(e*7+t.length+3)),n}function ty(e,t,n,r,i=1){let a=e.getImageData(0,0,t,t),o=a.data;for(let e=0;e<o.length;e+=4){let t=(n()-.5)*r;o[e]+=t,o[e+1]+=t,o[e+2]+=t}e.putImageData(a,0,0);for(let r=0;r<60*i;r++){let r=n()*t,i=n()*t,a=10+n()*t*.16,o=n()<.5?0:255;for(let[n,s]of[[0,0],[t,0],[-t,0],[0,t],[0,-t]]){let c=e.createRadialGradient(r+n,i+s,0,r+n,i+s,a);c.addColorStop(0,`rgba(${o},${o},${o},.05)`),c.addColorStop(1,`rgba(${o},${o},${o},0)`),e.fillStyle=c,e.fillRect(0,0,t,t)}}}function ny(e,t,n=!0){let r=new pl(e);return r.wrapS=r.wrapT=i,r.repeat.set(1/t,1/t),r.anisotropy=8,n&&(r.colorSpace=pt),r}var ry=(e,t,n)=>{e.fillStyle=n,e.fillRect(0,0,t,t)},iy=e=>new cf({roughness:.9,metalness:0,...e});function ay(e,t=0){return iy({map:ny(ey(512,(n,r,i)=>{if(ry(n,r,e),ty(n,r,i,16,1.5),t)for(let e=0;e<70*t;e++){let e=i()*r,t=40+i()*200,a=i()*r;n.fillStyle=`rgba(60,52,44,${.03+i()*.06})`,n.fillRect(e,a,1+i()*7,t)}}),6),roughness:.95})}function oy(e=[74,80,90],t=3.2){let n=ey(512,(t,n,r)=>{ry(t,n,`#3c424b`);let i=n/16;for(let a=0;a<16;a++)for(let o=-1;o<14;o++){let s=n/13,c=(o+a%2/2)*s,l=(r()-.5)*26;t.fillStyle=`rgb(${e.map(e=>e+l|0)})`,t.beginPath(),t.moveTo(c+1,a*i),t.lineTo(c+s-1,a*i),t.lineTo(c+s-1,a*i+i*.7),t.quadraticCurveTo(c+s/2,a*i+i*1.15,c+1,a*i+i*.7),t.fill()}ty(t,n,r,12)});return iy({map:ny(n,t),bumpMap:ny(n,t,!1),bumpScale:1.2,roughness:.72,side:2})}function sy(e,t,n=2){let r=ey(512,(n,r,i)=>{ry(n,r,t);let a=r/26,o=r/8;for(let t=0;t<26;t++)for(let r=-1;r<8;r++){let s=(i()-.5)*40;n.fillStyle=`rgb(${e.map(e=>e+s|0)})`,n.fillRect((r+t%2/2)*o+1,t*a+1,o-2,a-2.5)}ty(n,r,i,14)});return iy({map:ny(r,n),bumpMap:ny(r,n,!1),bumpScale:.8})}function cy(e=150){let t=ey(1024,(t,n,r)=>{ry(t,n,`rgb(${e},${e-3},${e-11})`);for(let e=0;e<34;e++){let i=(r()-.5)*22;t.fillStyle=`rgba(${i>0?255:0},${i>0?250:0},${i>0?235:0},${Math.abs(i)/200})`,t.fillRect(0,e*n/34,n,n/34),t.fillStyle=`rgba(40,36,30,.25)`,t.fillRect(0,e*n/34,n,1.5)}for(let e=0;e<90;e++){let e=r()*n;t.fillStyle=`rgba(52,46,38,${.03+r()*.1})`,t.fillRect(e,r()*n*.6,2+r()*14,80+r()*500)}for(let e=0;e<26;e++)t.fillStyle=`rgba(120,66,34,${.1+r()*.15})`,t.fillRect(r()*n,r()*n,2+r()*4,20+r()*120);ty(t,n,r,22,2)});return iy({map:ny(t,8),bumpMap:ny(t,8,!1),bumpScale:1.4,roughness:.97})}function ly(e=[112,84,58],t=2.4){let n=ey(512,(t,n,r)=>{let i=n/12;for(let a=0;a<12;a++){let o=(r()-.5)*34;t.fillStyle=`rgb(${e.map(e=>e+o|0)})`,t.fillRect(a*i,0,i,n);for(let e=0;e<9;e++)t.fillStyle=`rgba(30,18,8,${.05+r()*.14})`,t.fillRect(a*i+r()*i,0,1+r()*1.5,n);t.fillStyle=`rgba(15,8,4,.7)`,t.fillRect(a*i,0,1.8,n)}ty(t,n,r,14)});return iy({map:ny(n,t),bumpMap:ny(n,t,!1),bumpScale:1,side:2})}function uy(e=[132,128,120]){let t=ey(512,(t,n,r)=>{let i=n/24;for(let r=0;r<24;r++){let a=t.createLinearGradient(r*i,0,(r+1)*i,0),o=t=>`rgb(${e.map(e=>e*t|0)})`;a.addColorStop(0,o(.62)),a.addColorStop(.5,o(1.12)),a.addColorStop(1,o(.62)),t.fillStyle=a,t.fillRect(r*i,0,i+1,n)}for(let e=0;e<80;e++)t.fillStyle=`rgba(122,62,28,${.06+r()*.18})`,t.fillRect(r()*n,r()*n,3+r()*26,20+r()*130);for(let e of[0,n/2])t.fillStyle=`rgba(0,0,0,.35)`,t.fillRect(0,e,n,2);ty(t,n,r,14)});return iy({map:ny(t,3),bumpMap:ny(t,3,!1),bumpScale:1.5,roughness:.6,metalness:.35,side:2})}function dy(e,t=4,n=46){let r=ey(512,(t,r,i)=>{ry(t,r,`rgb(${e})`);for(let a=0;a<2600;a++){let a=(i()-.5)*n*1.6,o=2+i()*9;t.fillStyle=`rgba(${e.map(e=>e+a|0)},.8)`,t.beginPath(),t.ellipse(i()*r,i()*r,o,o*(.5+i()*.5),i()*3,0,7),t.fill()}ty(t,r,i,n)});return iy({map:ny(r,t),bumpMap:ny(r,t,!1),bumpScale:3,roughness:1})}var fy={},py=e({BIS:()=>hy,VON:()=>my,beiZeit:()=>wy,jahr:()=>xy,kurve:()=>n2,setzeJahr:()=>Ty,spanne:()=>Cy,takt:()=>t2,uJahr:()=>gy,zeigen:()=>Sy,zieljahr:()=>Ey}),my=1887,hy=2026,gy={value:1931},_y=[],vy=[],yy=1931,by=!0,xy=()=>gy.value;function Sy(e,t=0,n=9999,{wachsen:r=!0}={}){return _y.push({o:e,von:t,bis:n,wachsen:r,w:0,z:e.scale.z}),e.visible=!1,e}var Cy=e=>_y.filter(t=>e.includes(t.o)).map(e=>[e.von,e.bis]),wy=e=>(vy.push(e),e);function Ty(e,t=!1){yy=Math.min(2026.99,Math.max(my,e)),t&&(gy.value=yy,by=!0)}var Ey=()=>yy,e2=-1;function t2(e){let t=yy-gy.value;gy.value=Math.abs(t)<.02?yy:gy.value+t*Math.min(1,e*4);let n=gy.value,r=n!==e2||by,i=!1;for(let t of _y){let r=+(n>=t.von&&n<t.bis);if(t.w!==r){t.w=by||!t.wachsen?r:r?Math.min(1,t.w+e*2.2):Math.max(0,t.w-e*3);let n=1-(1-t.w)**3;t.o.visible=t.w>.001,t.wachsen&&(t.o.scale.z=Math.max(.001,t.z*n)),i=!0}}if(r)for(let e of vy)e(n);return e2=n,by=!1,r||i}var n2=e=>t=>{if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++)if(t<=e[n][0]){let[r,i]=e[n-1],[a,o]=e[n];return i+(o-i)*(t-r)/(a-r)}return e.at(-1)[1]},r2=n2([[1908,1],[1920,.82],[1935,.62],[1955,.2],[1971,.06],[1985,0]]),i2=n2([[1920,1],[1935,.86],[1955,.7],[1965,.42],[1971,.22],[1985,0]]),a2=n2([[1916.8,1],[1918.2,0]]),o2=n2([[1974,1],[1986,0]]),s2=e=>[r2(e),i2(e),a2(e),o2(e)],c2={wZone:{value:new tr},uNeu:{value:0},uKarteA:{value:0},tKarte:{value:null},tHof:{value:null},uHof:{value:0},uAlt2:{value:0},uDurch:{value:0},uLinien:{value:0},uSchnee:{value:0}},l2=[-1700,-1900,3800,2800],u2=[-150,-250,400,400],d2=[-150,-300,500,500],f2,p2,m2=(e,t,n,r)=>{let i=Math.min(Math.max((n-e.west)/e.schritt,0),e.nx-1.001),a=Math.min(Math.max((e.nord-r)/e.schritt,0),e.ny-1.001),o=i|0,s=a|0,c=i-o,l=a-s,u=s*e.nx+o;return((t[u]*(1-c)+t[u+1]*c)*(1-l)+(t[u+e.nx]*(1-c)+t[u+e.nx+1]*c)*l)/e.faktor},h2=(e,t)=>e>p2.west+1&&e<p2.ost-1&&t>p2.sued+1&&t<p2.nord-1;function g2(e,t,n=xy()){if(f2??=Sv.meta.raster.weit,p2??=Sv.meta.raster.nah,!h2(e,t))return m2(f2,Sv.weit,e,t);let r=m2(p2,Sv.nah,e,t),i=Sv.zone[Math.round((p2.nord-t)/p2.schritt)*p2.nx+Math.round((e-p2.west)/p2.schritt)];return i?r+m2(p2,Sv.diff,e,t)*s2(n)[i-1]:r}var _2=new up,v2=(e,t=!0)=>{let n=_2.load(wv(e));return t&&(n.colorSpace=pt),n.anisotropy=8,n};function y2(e,t,n,r){let{nx:i,ny:a,schritt:o}=e,s=i*a,c=r?2*(i+a):0,l=new Float32Array((s+c)*3),u=new Float32Array(s+c),d=new Uint8Array(s+c),f=new Int8Array((s+c)*4),p=new Int8Array((s+c)*4),m=(e,t)=>{for(let n=0;n<a;n++)for(let r=0;r<i;r++){let s=n*i+r,c=e(s-(r>0)),l=e(s+(r<i-1)),u=e(s-(n>0?i:0)),d=e(s+(n<a-1?i:0)),f=(c-l)/(2*o),p=(d-u)/(2*o),m=127/Math.hypot(f,p,1);t[s*4]=f*m,t[s*4+1]=p*m,t[s*4+2]=m}};for(let s=0;s<a;s++)for(let a=0;a<i;a++){let c=s*i+a;l[c*3]=e.west+a*o,l[c*3+1]=e.nord-s*o,l[c*3+2]=t[c]/e.faktor,n&&(u[c]=n[c]/e.faktor,d[c]=r[c])}m(n=>t[n]/e.faktor,f),n&&m(r=>(t[r]+n[r])/e.faktor,p);let h=new Uint32Array((i-1)*(a-1)*6+c*6),g=0;for(let e=0;e<a-1;e++)for(let t=0;t<i-1;t++){let n=e*i+t,r=n+1,a=n+i,o=a+1;h.set(t+e&1?[n,a,r,r,a,o]:[n,a,o,n,o,r],g),g+=6}if(c){let e=[];for(let t=0;t<i;t++)e.push(t);for(let t=0;t<a;t++)e.push(t*i+i-1);for(let t=i-1;t>=0;t--)e.push((a-1)*i+t);for(let t=a-1;t>=0;t--)e.push(t*i);e.forEach((t,n)=>{let r=s+n;l.set([l[t*3],l[t*3+1],l[t*3+2]-12],r*3),f.set(f.subarray(t*4,t*4+4),r*4),p.set(p.subarray(t*4,t*4+4),r*4),n&&(h.set([e[n-1],e[n],r,e[n-1],r,r-1],g),g+=6)})}let _=new ho;return _.setAttribute(`position`,new Ta(l,3)),_.setAttribute(`normal`,new Ta(f,4,!0)),_.setIndex(new Ta(h.subarray(0,g),1)),n&&(_.setAttribute(`aDiff`,new Ta(u,1)),_.setAttribute(`aZone`,new Ta(d,1)),_.setAttribute(`aAlt`,new Ta(p,4,!0))),_}function b2(e,t){let n=new cf({roughness:1,metalness:0,side:2});return n.customProgramCacheKey=()=>`boden`+e,n.onBeforeCompile=n=>{Object.assign(n.uniforms,c2,{tNeu:{value:t.neu},tAlt:{value:t.alt},tAlt2:{value:t.alt2},tKern:{value:t.kern||null},uR:{value:new tr(t.R.west,t.R.sued,t.R.ost-t.R.west,t.R.nord-t.R.sued)},uN:{value:new tr(p2.west,p2.sued,p2.ost,p2.nord)}}),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
      varying vec3 vP; ${e?`attribute float aDiff; attribute float aZone; attribute vec4 aAlt; uniform vec4 wZone;`:``}`).replace(`#include <beginnormal_vertex>`,e?`float w_ = aZone < .5 ? 0. : aZone < 1.5 ? wZone.x : aZone < 2.5 ? wZone.y : aZone < 3.5 ? wZone.z : wZone.w; vec3 objectNormal = normalize(mix(normal, aAlt.xyz, w_));`:`vec3 objectNormal = normalize(normal);`).replace(`#include <begin_vertex>`,`vec3 transformed = position; ${e?`transformed.z += aDiff * w_;`:``} vP = transformed;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec3 vP; uniform sampler2D tNeu, tAlt, tAlt2, tKern, tKarte, tHof; uniform vec4 uR, uN; uniform float uNeu, uKarteA, uHof, uAlt2, uDurch, uLinien;
      float hash_(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
      float rausch_(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash_(i),hash_(i+vec2(1,0)),f.x),mix(hash_(i+vec2(0,1)),hash_(i+vec2(1,1)),f.x),f.y); }`).replace(`#include <map_fragment>`,`
        ${e?``:`if (vP.x > uN.x + 2. && vP.x < uN.z - 2. && vP.y > uN.y + 2. && vP.y < uN.w - 2.) discard;`}
        vec2 uv_ = (vP.xy - uR.xy) / uR.zw; vec3 neu = texture2D(tNeu, uv_).rgb, alt = mix(texture2D(tAlt, uv_).rgb, texture2D(tAlt2, uv_).rgb, uAlt2);
        ${e?`vec2 k_ = (vP.xy - vec2(${u2[0]}., ${u2[1]}.)) / ${u2[2]}.; float ki = smoothstep(0., .03, min(min(k_.x, 1.-k_.x), min(k_.y, 1.-k_.y)));
        if (ki > 0.) { neu = mix(neu, texture2D(tKern, k_).rgb, ki); }
        vec2 o_ = (vP.xy - vec2(${d2[0]}., ${d2[1]}.)) / ${d2[2]}.; float ho = smoothstep(0., .03, min(min(o_.x, 1.-o_.x), min(o_.y, 1.-o_.y))); if (ho > 0.) alt = mix(alt, texture2D(tHof, o_).rgb, ho * uHof);`:``}
        float fein = .5 * rausch_(vP.xy * 1.7) + .5 * rausch_(vP.xy * 6.3);
        float nahe_ = smoothstep(90., 6., vViewPosition.z), korn_ = rausch_(vP.xy * 23.) * .55 + rausch_(vP.xy * 61.) * .45;
        vec3 c_ = mix(alt, neu * 1.14, uNeu) * mix(1., .82 + .36 * fein, smoothstep(700., 60., vViewPosition.z)) * mix(1., .62 + .76 * korn_, nahe_ * .8);
        vec2 q_ = (vP.xy - vec2(${l2[0]}., ${l2[1]}.)) / vec2(${l2[2]}., ${l2[3]}.);
        float blatt_ = uKarteA * step(0., q_.x) * step(q_.x, 1.) * step(0., q_.y) * step(q_.y, 1.); if (blatt_ > 0.) c_ = mix(c_, texture2D(tKarte, q_).rgb * .95, blatt_);
        if (uLinien > 0.) { float h5 = vP.z / 10., f5 = fwidth(h5), l5 = 1. - smoothstep(0., 1.4, abs(fract(h5 - .5) - .5) / max(f5, 1e-5)); vec3 plan = mix(vec3(.05,.075,.09), vec3(.83,.66,.3), l5 * .8) ; c_ = mix(c_, plan, uLinien * .85 * (1. - blatt_)); }
        diffuseColor.rgb = c_; diffuseColor.a = mix(1., mix(.2, .62, blatt_), uDurch);`)},n}var x2={},S2=0;function C2(e){if(!e){S2=c2.uKarteA.value=0;return}S2=e;let t=t=>{S2===e&&(c2.tKarte.value=t,c2.uKarteA.value=1)};if(x2[e])return t(x2[e]);_2.load(wv(`karten/${e}.webp`),n=>{n.colorSpace=pt,n.anisotropy=8,t(x2[e]=n)})}var w2=(e,t,n)=>new G(e,t,n),T2=w2(),E2=w2(),e4=w2(),t4=w2(),n4=w2(),r4=class{constructor(e=``){this.k=new Map,this.name=e,this.m=new or,this.stapel=[]}halt(e,t,n=0,r=0,i){return this.stapel.push(this.m.clone()),this.m.multiply(new or().makeRotationZ(r).setPosition(e,t,n)),i(),this.m=this.stapel.pop(),this}topf(e){let t=this.k.get(e);return t||this.k.set(e,t={p:[],n:[],u:[]}),t}flaeche(e,t,n){let r=t.map(e=>w2(...e).applyMatrix4(this.m)),i=this.topf(e);e4.set(0,0,0);for(let e=1;e<r.length-1;e++)e4.add(n4.crossVectors(T2.subVectors(r[e],r[0]),E2.subVectors(r[e+1],r[0])));if(e4.lengthSq()<1e-12)return this;e4.normalize(),Math.abs(e4.z)>.999?t4.set(1,0,0):t4.set(-e4.y,e4.x,0).normalize();let a=n4.crossVectors(e4,t4).clone(),o=n||r.map(e=>[e.dot(t4),e.dot(a)]);for(let e=1;e<r.length-1;e++)for(let t of[0,e,e+1])i.p.push(r[t].x,r[t].y,r[t].z),i.n.push(e4.x,e4.y,e4.z),i.u.push(o[t][0],o[t][1]);return this}kasten(e,t,n,r,i,a,o,{boden:s=!1,deckel:c=!0}={}){t>i&&([t,i]=[i,t]),n>a&&([n,a]=[a,n]);let l=(...t)=>this.flaeche(e,t);return l([t,n,r],[i,n,r],[i,n,o],[t,n,o]),l([i,n,r],[i,a,r],[i,a,o],[i,n,o]),l([i,a,r],[t,a,r],[t,a,o],[i,a,o]),l([t,a,r],[t,n,r],[t,n,o],[t,a,o]),c&&l([t,n,o],[i,n,o],[i,a,o],[t,a,o]),s&&l([t,a,r],[i,a,r],[i,n,r],[t,n,r]),this}balken(e,t,n,r=.2,i=r){let a=w2(...t),o=w2(...n),s=o.clone().sub(a),c=s.length();if(c<.001)return this;s.divideScalar(c);let l=Math.abs(s.z)>.98?w2(1,0,0):w2(-s.y,s.x,0).normalize(),u=s.clone().cross(l).normalize(),d=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,t])=>l.clone().multiplyScalar(e*r/2).add(u.clone().multiplyScalar(t*i/2))),f=d.map(e=>a.clone().add(e).toArray()),p=d.map(e=>o.clone().add(e).toArray());for(let t=0;t<4;t++){let n=(t+1)%4;this.flaeche(e,[f[t],f[n],p[n],p[t]])}return this.flaeche(e,[...p]),this.flaeche(e,[...f].reverse()),this}prisma(e,t,n,r,{deckel:i=e,boden:a=!1}={}){for(let i=0;i<t.length;i++){let a=t[i],o=t[(i+1)%t.length];this.flaeche(e,[[...a,n],[...o,n],[...o,r],[...a,r]])}if(i||a)for(let o of vd.triangulateShape(t.map(e=>new W(...e)),[]))i&&this.flaeche(i,o.map(e=>[...t[e],r])),a&&this.flaeche(e,o.map(e=>[...t[e],n]).reverse());return this}zylinder(e,t,n,r,i,a,o=a,s=16,{deckel:c=!0,von:l=0,bis:u=Math.PI*2}={}){let d=this.topf(e),f=(a-o)/Math.max(.01,i-r),p=new K().setFromMatrix4(this.m);for(let m=0;m<s;m++){let h=[l+(u-l)*m/s,l+(u-l)*(m+1)/s],g=(e,r,i)=>{let s=Math.cos(h[e]),c=Math.sin(h[e]);return[w2(t+s*i,n+c*i,r).applyMatrix4(this.m),w2(s,c,f).normalize().applyMatrix3(p),h[e]*Math.max(a,o),r]},_=g(0,r,a),v=g(1,r,a),y=g(1,i,o),b=g(0,i,o);for(let e of[_,v,y,_,y,b])d.p.push(e[0].x,e[0].y,e[0].z),d.n.push(e[1].x,e[1].y,e[1].z),d.u.push(e[2],e[3]);c&&o>.01&&this.flaeche(e,[[t,n,i],[t+Math.cos(h[0])*o,n+Math.sin(h[0])*o,i],[t+Math.cos(h[1])*o,n+Math.sin(h[1])*o,i]])}return this}dreh(e,t,n,r,i=8,a=0){for(let o=0;o<i;o++)for(let s=0;s<r.length-1;s++){let c=a+Math.PI*2*o/i,l=a+Math.PI*2*(o+1)/i,[u,d]=r[s],[f,p]=r[s+1],m=(e,r,i)=>[t+Math.cos(e)*r,n+Math.sin(e)*r,i],h=[m(c,u,d)];u>.001&&h.push(m(l,u,d)),f>.001&&h.push(m(l,f,p)),h.push(m(c,f,p)),this.flaeche(e,h)}return this}walmdach(e,t,n,r,i,a,o,{walm:s=(i-n)/2,ueb:c=.5,traufe:l=null,laengs:u=`x`,knick:d=0}={}){if(u===`y`){let u=this.m.clone();return this.m.multiply(new or().set(0,1,0,0,1,0,0,0,0,0,1,0,0,0,0,1)),this.spiegel=!0,this.walmdach(e,n,t,i,r,a,o,{walm:s,ueb:c,traufe:l}),this.m=u,this.spiegel=!1,this}let f=(e,t)=>this.flaeche(e,this.spiegel?[...t].reverse():t),p=a-c*((o-a)/((i-n)/2))*.6,m=t-c,h=r+c,g=n-c,_=i+c,v=(n+i)/2,y=s||-c,b=[t+y,v,o],x=[r-y,v,o];if(f(e,[[m,g,p],[h,g,p],x,b]),f(e,[[h,_,p],[m,_,p],b,x]),s&&(f(e,[[h,g,p],[h,_,p],x]),f(e,[[m,_,p],[m,g,p],b])),l){for(let[e,t]of[[[m,g],[h,g]],[[h,g],[h,_]],[[h,_],[m,_]],[[m,_],[m,g]]])(s||e[1]===t[1])&&f(l,[[...e,p-.35],[...t,p-.35],[...t,p],[...e,p]]);f(l,[[m,_,p-.35],[h,_,p-.35],[h,g,p-.35],[m,g,p-.35]])}return this}wand(e,t){let n=Math.hypot(t[0]-e[0],t[1]-e[1]),r=(t[0]-e[0])/n,i=(t[1]-e[1])/n,a=this,o=(t,n,a=0)=>[e[0]+r*t+i*a,e[1]+i*t-r*a,n],s={L:n,o,platte(e,t,n,r,i,c=0){return a.flaeche(e,[o(t,n,c),o(r,n,c),o(r,i,c),o(t,i,c)]),s},block(e,t,n,r,i,c=.15,l=0){return s.platte(e,t,n,r,i,c),a.flaeche(e,[o(t,i,c),o(r,i,c),o(r,i,l),o(t,i,l)]),a.flaeche(e,[o(t,n,l),o(r,n,l),o(r,n,c),o(t,n,c)]),a.flaeche(e,[o(t,n,l),o(t,n,c),o(t,i,c),o(t,i,l)]),a.flaeche(e,[o(r,n,c),o(r,n,l),o(r,i,l),o(r,i,c)]),s},fenster(e,t,n,r,{bogen:i=!1,gewaende:c=`stein`,rahmen:l=`rahmen`,glas:u=`glas`,sx:d=2,sz:f=3,bank:p=!0,t:m=.12}={}){let h=n/2,g=i?t+r-h:t+r,_=[[e-h,t],[e+h,t]];if(i)for(let t=0;t<=8;t++){let n=Math.PI*t/8;_.push([e+Math.cos(n)*h,g+Math.sin(n)*h])}else _.push([e+h,t+r],[e-h,t+r]);a.flaeche(u,_.map(([e,t])=>o(e,t,.025)));for(let a=1;a<d;a++){let o=e-h+n*a/d,c=i?g+Math.sqrt(Math.max(0,h*h-(o-e)**2)):t+r;s.platte(l,o-.03,t,o+.03,c,.045)}for(let n=1;n<f;n++){let r=t+(g-t)*n/f;s.platte(l,e-h,r-.03,e+h,r+.03,.045)}if(i&&s.platte(l,e-h,g-.05,e+h,g+.05,.05),s.platte(l,e-h,t,e-h+.08,g,.05).platte(l,e+h-.08,t,e+h,g,.05),i||s.platte(l,e-h,t+r-.08,e+h,t+r,.05),c){if(s.block(c,e-h-.2,t,e-h,g,m).block(c,e+h,t,e+h+.2,g,m),i)for(let t=0;t<8;t++){let n=Math.PI*t/8,r=Math.PI*(t+1)/8,i=(t,n,r)=>o(e+Math.cos(t)*n,g+Math.sin(t)*n,r);a.flaeche(c,[i(n,h,m),i(n,h+.2,m),i(r,h+.2,m),i(r,h,m)]),a.flaeche(c,[i(n,h+.2,m),i(n,h+.2,0),i(r,h+.2,0),i(r,h+.2,m)]),a.flaeche(c,[i(r,h,m),i(r,h,0),i(n,h,0),i(n,h,m)])}else s.block(c,e-h-.2,t+r,e+h+.2,t+r+.2,m+.02)}return p&&s.block(c||`stein`,e-h-.28,t-.16,e+h+.28,t,m+.1),s},tuer(e,t,n,r,{mat:i=`tuer`,bogen:a=!1,t:o=.14}={}){s.platte(i,e-n/2,t,e+n/2,t+r,.03);for(let i=1;i<Math.max(2,Math.round(n/1.1));i++)s.platte(`dunkel`,e-n/2+n*i/Math.max(2,Math.round(n/1.1))-.02,t,e-n/2+n*i/Math.max(2,Math.round(n/1.1))+.02,t+r,.04);return a&&s.fenster(e,t+r,n,n/2+.01,{bogen:!0,sz:1,bank:!1}),s.block(`stein`,e-n/2-.24,t,e-n/2,t+r,o).block(`stein`,e+n/2,t,e+n/2+.24,t+r,o),a||s.block(`stein`,e-n/2-.24,t+r,e+n/2+.24,t+r+.3,o+.03),s}};return s.lochwand=(e,t,r,i,{s0:c=0,s1:l=n,t:u=.4,laibung:d=e,d:f=0}={})=>{let p=c,m=(e,t,n)=>o(e,t,f+n);for(let n of[...i].sort((e,t)=>e.s-t.s)){let i=n.s-n.b/2,o=n.s+n.b/2,c=n.b/2,l=n.bogen?n.z+n.h-c*(n.stich??1):n.z+n.h,h=n.bogen?10:1;i>p+.001&&s.platte(e,p,t,i,r,f),n.z>t+.001&&(s.platte(e,i,t,o,n.z,f),a.flaeche(d,[m(i,n.z,0),m(o,n.z,0),m(o,n.z,-u),m(i,n.z,-u)]));let g=e=>{let t=Math.PI*(1-e/h);return n.bogen?[n.s+Math.cos(t)*c,l+Math.sin(t)*c*(n.stich??1)]:[e?o:i,l]};for(let t=0;t<h;t++){let n=g(t),i=g(t+1);a.flaeche(e,[m(n[0],n[1],0),m(i[0],i[1],0),m(i[0],r,0),m(n[0],r,0)]),a.flaeche(d,[m(i[0],i[1],0),m(n[0],n[1],0),m(n[0],n[1],-u),m(i[0],i[1],-u)])}a.flaeche(d,[m(i,n.z,0),m(i,n.z,-u),m(i,l,-u),m(i,l,0)]),a.flaeche(d,[m(o,n.z,-u),m(o,n.z,0),m(o,l,0),m(o,l,-u)]),p=o}return p<l-.001&&s.platte(e,p,t,l,r,f),s},s}gaube(e,t,n,r,{b:i=1.5,h:a=1.6,tief:o=2.2,dach:s=`schiefer`,wand:c=`schiefer`,rund:l=!0,glas:u=`glas`,front:d=null}={}){return this.halt(e,t,n,r,()=>{let e=i/2;this.flaeche(d||c,[[0,-e,0],[0,e,0],[0,e,a],[0,-e,a]]);let t=this.wand([0,-e],[0,e]);d?t.fenster(e,.16,i*.58,a+e*.28,{gewaende:null,bank:!1,sx:2,sz:3,bogen:!0}).block(d,-.02,0,.2,a,.1).block(d,i-.2,0,i+.02,a,.1).block(`rahmen`,-.12,-.06,i+.12,.06,.16):t.fenster(e,.25,i*.62,a*.72,{gewaende:null,bank:!1,sx:2,sz:2}).block(`rahmen`,.05,.1,.2,a,.06).block(`rahmen`,i-.2,.1,i-.05,a,.06),this.flaeche(c,[[-o,-e,a],[-o,-e,0],[0,-e,0],[0,-e,a]]),this.flaeche(c,[[0,e,0],[-o,e,0],[-o,e,a],[0,e,a]]);let n=l?e*.55:e*.8,r=t=>{let r=-1+2*t/6;return[r*(e+.15),a+(l?n*Math.sqrt(Math.max(0,1-r*r*.98)):n*(1-Math.abs(r)))]};for(let e=0;e<6;e++){let t=r(e),n=r(e+1);this.flaeche(s,[[.15,t[0],t[1]],[.15,n[0],n[1]],[-o,n[0],n[1]],[-o,t[0],t[1]]]);let i=d?.01:.04;this.flaeche(d||`rahmen`,[[i,t[0],a],[i,n[0],a],[i,n[0],n[1]],[i,t[0],t[1]]]),d&&this.flaeche(d,[[.12,t[0]*.86,a+(t[1]-a)*.8],[.12,n[0]*.86,a+(n[1]-a)*.8],[.15,n[0],n[1]],[.15,t[0],t[1]]])}})}schornstein(e,t,n,r,i=.9,a=`ziegelrot`){return this.kasten(a,e-i/2,t-i/2,n,e+i/2,t+i/2,r),this.kasten(a===`schornstein`?`schiefer`:`stein`,e-i/2-.08,t-i/2-.08,r-.2,e+i/2+.08,t+i/2+.08,r),this}saeule(e,t,n,r,i,a=.28){return this.kasten(e,t-a*1.35,n-a*1.35,r,t+a*1.35,n+a*1.35,r+.25),this.zylinder(e,t,n,r+.25,i-.3,a,a*.86,14,{deckel:!1}),this.kasten(e,t-a*1.3,n-a*1.3,i-.3,t+a*1.3,n+a*1.3,i),this}fachwerk(e,t,n,r,i,a=.14,o=[0,0,1]){let s=w2(...t),c=w2(...n),l=w2(...o).multiplyScalar(r),u=e=>s.clone().lerp(c,e/i);this.balken(e,s.toArray(),c.toArray(),a),this.balken(e,s.clone().add(l).toArray(),c.clone().add(l).toArray(),a);for(let t=0;t<=i;t++){let n=u(t);if(this.balken(e,n.toArray(),n.clone().add(l).toArray(),a*.7),t<i){let r=u(t+1);t%2?this.balken(e,n.toArray(),r.clone().add(l).toArray(),a*.6):this.balken(e,n.clone().add(l).toArray(),r.toArray(),a*.6)}}return this}fertig({schatten:e=!0,wirft:t=e}={}){let n=new li;n.name=this.name;for(let[e,r]of this.k){let i=new ho;i.setAttribute(`position`,new Y(r.p,3)),i.setAttribute(`normal`,new Y(r.n,3)),i.setAttribute(`uv`,new Y(r.u,2));let a=typeof e==`string`?fy[e]:e;if(!a)throw Error(`Material fehlt: `+e);let o=new dc(i,a);o.castShadow=t,o.receiveShadow=!0,n.add(o)}return this.k.clear(),n}},i4=Math.PI;function a4(e,t,n,r,i,a,o=.06){let s=t.o,c=Math.max(1,Math.round(a/i/.9)),l=a/c,u=(t,n)=>e.balken(`rahmen`,s(...t,o),s(...n,o),.045,.03);t.platte(`glas`,n-i/2,r,n+i/2,r+a,o-.015);for(let e=0;e<c;e++){let t=r+e*l;u([n-i/2,t],[n+i/2,t+l]),u([n+i/2,t],[n-i/2,t+l]),u([n-i/2,t],[n+i/2,t])}u([n-i/2,r+a],[n+i/2,r+a]);for(let e of[-1,1])u([n+e*i/2,r],[n+e*i/2,r+a]);c>1&&u([n,r],[n,r+a])}function o4(e,t,n,{z0:r,zt:i,sockel:a=1.1,tief:o=1.5,reihen:s=[],raster:c=3.3,mat:l=`putz`,lis:u=`lisene`,gesims:d=.45,aus:f=[],lisene:p=!0,lisBis:m=0,felder:h=!1,ecke:g=!0,keller:_=0,laden:v=!1,mitten:y=null}){l===`putzHaus`&&(u=`liseneHaus`);let b=e.wand(t,n),x=y?.length||Math.max(1,Math.round(b.L/c)),S=y?x>1?y[1]-y[0]:b.L:b.L/x,C=e=>y?y[e]:(e+.5)*S,w=e=>y?e?e===x?b.L:(y[e-1]+y[e])/2:0:e*S,T=l===`putzHaus`?.17:.3,E=(e,t)=>!f.some(([n,r,i=1e9])=>e>n&&e<r&&t<i),D=m||i-.3;if(v){for(let e=0;e<x;e++)for(let t of s){let n=C(e),r=Math.min(t.b,S-1)/2+.06;if(E(n,t.z))for(let e of[-1,1]){let i=n+e*(r+.33);b.block(`laden`,i-.3,t.z+.02,i+.3,t.z+t.h-.02,.17,.13);for(let[e,n]of[[.12,.46],[.54,.88]])b.platte(`ladenHell`,i-.19,t.z+t.h*e,i+.19,t.z+t.h*n,.176)}}return b}if(b.platte(l,0,r,b.L,i),a&&b.block(`sockel`,-.1,r-o,b.L+.1,r+a,.12),p){for(let e=0;e<=x;e++)if(g||e&&e<x){let t=Math.min(Math.max(w(e),.35),b.L-.35);E(t,r)&&b.block(u,t-T,r+a,t+T,D,.12),m&&e&&e<x&&E(t,r)&&b.block(u,t-.17,i-2.45,t+.17,i-1,.05).platte(l,t-.09,i-2.36,t+.09,i-1.09,.055)}}for(let e=0;e<x;e++)for(let t of s){let n=C(e);E(n,t.z)&&b.fenster(n,t.z,Math.min(t.b,S-1),t.h,{gewaende:u,...t})}if(_){let t=e.wand(b.o(0,0,.13).slice(0,2),b.o(b.L,0,.13).slice(0,2));for(let e=0;e<x;e++)E(C(e),_)&&t.fenster(C(e),_,1.55,.72,{gewaende:null,bank:!1,sx:4,sz:1})}if(h&&s.length>1)for(let e=0;e<x;e++){let t=C(e),n=i-3.75,r=i-2.98;E(t,n)&&b.block(u,t-S*.4,n,t+S*.4,r,.06).block(l,t-S*.4+.1,n+.1,t+S*.4-.1,r-.1,.075)}return d&&l===`putzHaus`?s4(b,-.25,b.L+.25,i,d):d&&b.block(u,-.25,i-.3,b.L+.25,i,d*.55).block(u,-d,i,b.L+d,i+.22,d),b}function s4(e,t,n,r,i){e.block(`liseneHaus`,t+.2,r-.62,n-.2,r-.28,.08).block(`putzHaus`,t,r-.28,n,r-.1,i*.55).block(`putzHaus`,t-i*.4,r-.1,n+i*.4,r+.12,i).block(`rinne`,t-i*.5,r+.12,n+i*.5,r+.24,i+.12);for(let a=t+.1;a<n-.1;a+=.36)e.platte(`zahn`,a,r-.27,a+.13,r-.15,i*.55+.01)}var c4=(e,t,n,r={})=>t.map((i,a)=>o4(e,i,t[(a+1)%t.length],{...n,...r[a]})),l4=(e,t,n,r)=>[[-n+r,-n],[n-r,-n],[n,-n+r],[n,n-r],[n-r,n],[-n+r,n],[-n,n-r],[-n,-n+r]].map(([n,r])=>[e+n,t+r]),u4=(e,t,n,r,i,a)=>n.forEach((o,s)=>{let c=(s+1)%n.length;e.flaeche(t,[[...o,r],[...n[c],r],[...i[c],a],[...i[s],a]])});function d4(e,t,n,r,i=`schiefer`,a=i){for(let a=0;a<r.length-1;a++)u4(e,r[a][3]||i,l4(t,n,r[a][0],r[a][1]),r[a][2],l4(t,n,r[a+1][0],r[a+1][1]),r[a+1][2]);let[o,s,c]=r.at(-1);a&&o>.05&&e.flaeche(a,l4(t,n,o,s).map(e=>[...e,c]))}function f4(e,t,n,r,i,{br:a=1.9,h:o=.85,tief:s=1.8,rahmen:c=`rahmen`,dach:l=`schiefer`}={}){e.halt(t,n,r,i,()=>{let t=a/2,n=(e,n=1)=>{let r=i4*e/10;return[Math.cos(r)*t*n,Math.sin(r)*o*n]};for(let t=0;t<10;t++){let r=n(t),i=n(t+1),a=n(t,1.24),o=n(t+1,1.24);e.flaeche(`glas`,[[0,0,0],[0,...r],[0,...i]]),e.flaeche(c,[[.05,...r],[.05,...a],[.05,...o],[.05,...i]]),e.flaeche(l,[[.08,...a],[-s,...a],[-s,...o],[.08,...o]])}for(let n of[-.45,0,.45])e.flaeche(`rahmen`,[[.02,n*t-.03,0],[.02,n*t+.03,0],[.02,n*t+.03,o*Math.sqrt(1-n*n)],[.02,n*t-.03,o*Math.sqrt(1-n*n)]]);e.kasten(c,-.1,-t*1.2,-.1,.12,t*1.2,.05)})}var p4=Math.PI,m4=[62.85,-53.8],h4=(e,t)=>l4(...m4,e,t);function g4(e,t,n,r=`turm`){let i=h4(4.38,1.38),a=r===`turm`?`lisene`:r;i.forEach((o,s)=>{let c=e.wand(o,i[(s+1)%8]),l=c.L/2;if(c.platte(r,0,t,c.L,n),s%2)c.block(a,0,t,.22,n,.08).block(a,c.L-.22,t,c.L,n,.08).block(a,l-.1,t,l+.1,n,.07);else{c.block(a,0,t,.5,n,.1).block(a,c.L-.5,t,c.L,n,.1);for(let e of[-1.48,1.48])c.block(a,l+e-.09,t,l+e+.09,n,.07);if(r===`turm`)for(let e of[378.6,372.4])c.fenster(l,e,.8,1.8,{gewaende:null,bank:!1,sx:2,sz:3})}})}function _4(e,t){let[n,r]=m4,i=383.4,a=389.4,o=390.05;if(u4(e,`beton`,h4(4.25,1.52),381.85,h4(4.95,1.86),382.4),e.prisma(`beton`,h4(4.3,1.55),381.9,382,{boden:!0}).prisma(`beton`,h4(5.05,1.9),382.4,382.8,{boden:!0}).prisma(`beton`,h4(5.28,2),382.8,i,{boden:!0}),t){let t=h4(5.12,1.93);t.forEach((n,r)=>{let a=t[(r+1)%8],o=r%2?7:14;e.balken(`turmstahl`,[...n,384.45],[...a,384.45],.09),e.balken(`turmstahl`,[...n,383.52],[...a,383.52],.06);for(let t=0;t<o;t++){let r=t/o,s=[n[0]+(a[0]-n[0])*r,n[1]+(a[1]-n[1])*r];e.balken(`turmstahl`,[...s,i],[...s,384.45],t?.05:.12)}})}if(h4(3.62,1.05).forEach((t,n,r)=>{let o=e.wand(t,r[(n+1)%8]),s=o.L/2;if(o.platte(`turm`,0,i,o.L,a).block(`turmLis`,-.04,i,o.L+.04,383.9,.08),n%2){o.block(`turmLis`,0,i,.26,a,.07).block(`turmLis`,o.L-.26,i,o.L,a,.07).block(`turmLis`,s-.05,383.9,s+.05,a,.05);return}o.block(`turmLis`,0,i,.42,a,.1).block(`turmLis`,o.L-.42,i,o.L,a,.1);let c=[[-1.65,385.52000000000004],[-1.23,385.52000000000004],[-1.23,385.1],[1.23,385.1],[1.23,385.52000000000004],[1.65,385.52000000000004],[1.65,388.13],[1.23,388.13],[1.23,388.55],[-1.23,388.55],[-1.23,388.13],[-1.65,388.13]];c.forEach((e,t)=>{let n=c[(t+1)%12];o.block(`turmLis`,s+Math.min(e[0],n[0])-.06,Math.min(e[1],n[1])-.06,s+Math.max(e[0],n[0])+.06,Math.max(e[1],n[1])+.06,.08)})}),d4(e,n,r,[[3.66,1.06,388.75],[3.9,1.18,389.3],[4.02,1.24,389.65],[4.02,1.24,o]],`turmLis`),t)d4(e,n,r,[[4.05,1.25,o],[3.55,1.1,390.62],[2.95,.92,391.45],[2.4,.74,392.25],[1.98,.58,392.8],[1.72,.5,392.8,`turmLis`],[1.72,.5,393.72,`turmLis`],[2.12,.62,393.82,`turmLis`],[2.12,.62,394.02]],`schiefer`),e.dreh(`turmLis`,n,r,[[1.3,394],[1.1,394.3],[1.1,394.95],[1.3,395.15],[1.55,395.65],[1.5,395.8],[1.25,396.05],[.9,396.1],[0,395.95]],16);else{u4(e,`beton`,h4(3.95,1.2),o,h4(2.95,.92),391.2);let t=h4(2.5,.78),i=h4(2.72,.85);e.flaeche(`dunkel`,h4(2.5,.78).map(e=>[...e,391.2])),i.forEach((n,r)=>{let a=r%2?1:3,o=(r+1)%8;for(let s=0;s<a;s++){let c=s/a,l=[n[0]+(i[o][0]-n[0])*c,n[1]+(i[o][1]-n[1])*c],u=[t[r][0]+(t[o][0]-t[r][0])*c,t[r][1]+(t[o][1]-t[r][1])*c];e.balken(`beton`,[...l,391.1],[...u,392.2],.34)}}),e.prisma(`beton`,h4(2.62,.82),392.05,392.45,{boden:!0}),u4(e,`beton`,h4(2.95,.92),391.2,h4(2.8,.88),391.45),e.flaeche(`beton`,h4(2.8,.88).map(e=>[...e,391.4])),e.kasten(`beton`,n-.7,r-.7,392.5,n+.7,r+.7,393.1)}}var v4=Math.PI,y4=53.3,b4=123.35,x4=-63.8,S4=-43.7,C4=-53.75,w4=358.45,T4=361.3,E4=365.15,e3=366.7,t3=352.85,n3=e=>53.53+4.56*e,r3=361.35,i3=(e,t,n,r,i,a,o=`betonHell`)=>{let s=(e,o)=>[[-i/2+.45,0],[i/2-.45,0],[i/2,.45],[i/2,a-.45],[i/2-.45,a],[-i/2+.45,a],[-i/2,a-.45],[-i/2,.45]].map(([i,s])=>t.o(n+i*e,r+a/2+(s-a/2)*e,o));e.flaeche(o,s(1.2,.1)),e.flaeche(`glas`,s(1,.12));for(let e of[-.25,0,.25])t.platte(`rahmen`,n+e*i-.04,r+.05,n+e*i+.04,r+a-.05,.14);for(let e of[.33,.67])t.platte(`rahmen`,n-i/2,r+a*e-.03,n+i/2,r+a*e+.03,.14)};function a3(e,t,n,{hi:r,zi:i,ri:a,ha:o,za:s,ra:c,z0:l,mat:u,hell:d,tief:f,verglast:p}){let m=e=>{let t=v4*(1-e/16);return[n+Math.cos(t)*r,i+Math.sin(t)*a]},h=(e,t=1)=>{let r=v4*(1-e/16);return[n+Math.cos(r)*o*t,s+Math.sin(r)*c*t]},g=t.o;t.platte(u,0,l,n-r,T4).platte(u,n+r,l,t.L,T4);for(let t=0;t<16;t++){let n=m(t),r=m(t+1),i=h(t),a=h(t+1),o=h(t,.93),s=h(t+1,.93);e.flaeche(u,[g(...n),g(...r),g(...a),g(...i)]),e.flaeche(d,[g(...n,0),g(...n,-.6),g(...r,-.6),g(...r,0)]),e.flaeche(d,[g(...o,.35),g(...s,.35),g(...a,.35),g(...i,.35)]),e.flaeche(d,[g(...o,0),g(...s,0),g(...s,.35),g(...o,.35)]),e.flaeche(`schiefer`,[g(...i,.4),g(...a,.4),g(...a,-f),g(...i,-f)])}if(p){let o=e=>i+a*Math.sqrt(Math.max(0,1-((e-n)/r)**2)),s=(s,c,l,u)=>{let d=[g(s,l,-.25),g(c,l,-.25)];for(let e=0;e<=5;e++){let t=c+(s-c)*e/5;d.push(g(t,o(t),-.25))}e.flaeche(`glas`,d);for(let e=0;e<=u;e++){let n=s+(c-s)*e/u;t.platte(`rahmen`,n-.04,l,n+.04,o(n),-.22)}for(let e=l;e<i+a;e+=.62){let o=e>i?r*Math.sqrt(Math.max(0,1-((e-i)/a)**2)):r,l=Math.max(s,n-o),u=Math.min(c,n+o);u>l+.1&&t.platte(`rahmen`,l,e,u,e+.06,-.215)}};t.platte(u,n-r,l,n+r,359.3,-.26),s(n-r,n-2.35,359.3,4),s(n+2.35,n+r,359.3,4),s(n-1.5,n+1.5,361.1,6),t.platte(u,n-1.5,359.2,n+1.5,361.1,-.2);for(let e of[-1.92,1.92]){let r=o(n+e);t.block(u,n+e-.44,l,n+e+.44,r,0,-.4)}}else{for(let t=0;t<16;t++)e.flaeche(`dunkel`,[g(...m(t),-.6),g(...m(t),-4),g(...m(t+1),-4),g(...m(t+1),-.6)]);t.platte(`innen`,n-r-.4,l-.2,n+r+.4,i+a+.1,-3.95),t.platte(d,n-r-.3,l-.1,n+r+.3,l+.35,.05),e.flaeche(`dunkel`,[g(n-r,l,0),g(n+r,l,0),g(n+r,l,-4),g(n-r,l,-4)])}}function o3(e,t,{west:n=!1,bis:r=0,lichtAb:i=t}={}){let a=-63.75,o=-43.75,s=-56.45,c=-51.05,l=n?55.6:t,u=n?56.8:t,d=n?52.949999999999996:t,f=(...t)=>e.flaeche(`dachpappe`,t),p=(...t)=>e.flaeche(`firstlicht`,t);if(r)f([d,a,r3],[r,a,r3],[r,s,E4],[l,s,E4]),f([r,o,r3],[d,o,r3],[l,c,E4],[r,c,E4]),p([l,s,E4],[r,s,E4],[r,C4,e3],[u,C4,e3]),p([r,c,E4],[l,c,E4],[u,C4,e3],[r,C4,e3]);else{let n=122.4,r=123.2,m=122.3,h=126.4;f([d,a,r3],[n,a,r3],[r,s,E4],[l,s,E4]),f([n,o,r3],[d,o,r3],[l,c,E4],[r,c,E4]),e.flaeche(`schiefer`,[[n,a,r3],[h,-60.75,r3],[r,s,E4]]),e.flaeche(`schiefer`,[[h,-60.75,r3],[h,-46.75,r3],[r,c,E4],[r,s,E4]]),e.flaeche(`schiefer`,[[h,-46.75,r3],[n,o,r3],[r,c,E4]]);let g=i>t?i:u,_=i>t?i:l;p([_,s,E4],[r,s,E4],[m,C4,e3],[g,C4,e3]),p([r,c,E4],[_,c,E4],[g,C4,e3],[m,C4,e3]),p([r,s,E4],[r,c,E4],[m,C4,e3]),e.balken(`stahlRost`,[_,s,E4],[r,s,E4],.2),e.balken(`stahlRost`,[_,c,E4],[r,c,E4],.2);for(let t=_+2;t<122.2;t+=1.64)for(let n of[s,c])e.balken(`eisenfenster`,[t,n,365.19],[t,C4,366.74],.08);e.balken(`stahlRost`,[g,C4,366.75],[m,C4,366.75],.22)}if(n){e.flaeche(`schiefer`,[[d,o,r3],[d,a,r3],[l,s,E4],[l,c,E4]]),p([l,c,E4],[l,s,E4],[u,C4,e3]);for(let t=1;t<6;t++){let n=s+t*2*2.7/6;e.balken(`eisenfenster`,[l-.03,n,E4],[l+(u-l)*(1-Math.abs(n-C4)/2.7),n,E4+1.5500000000000114*(1-Math.abs(n-C4)/2.7)+.04],.07)}}}function s3(e,t,n,{innen:r=!0}={}){let i=t?n3(t):y4,a=n===15?b4:n3(n),o=Array.from({length:n-t},(e,n)=>t+n);for(let[r,s]of[[x4,1],[S4,-1]]){let c=s>0?e.wand([i,r],[a,r]):e.wand([a,r],[i,r]),l=e=>s>0?e-i:a-e,u=s>0?340.8:343.3,d=s<0&&t===0,f=d?o.slice(1):o,p=d?l(n3(1)):c.L,m=f.map(e=>({s:l(n3(e)+2.28),z:t3,b:3.62,h:3.5})),h=s>0?c.L:p,g=d?[1,2,3].filter(e=>f.includes(e)):[];if(g.length?c.lochwand(`beton`,u,351.55,g.map(e=>({s:l(n3(e)+2.28),z:345.2,b:3.62,h:6.35})),{t:.55,s1:h}).lochwand(`beton`,351.55,357,m,{t:.55,s1:h}):c.lochwand(`beton`,u,357,m,{t:.55,s1:h}),d&&f.includes(3)){let e=l(n3(3)+2.28);c.platte(`holzAlt`,e-1.81,t3,e+.9,356.35,-.5)}if(s<0&&n===15){for(let[e,t,n,r]of[[103.4,106.6,345,348.05],[75.2,78.2,345.4,348]])c.block(`beton`,l(t)-.15,n,l(e)+.15,r+.2,.1).platte(`torHell`,l(t),n,l(e),r,.12).platte(`dunkel`,l((e+t)/2)-.03,n,l((e+t)/2)+.03,r,.13);for(let[e,t,n,r]of[[99.5,100.5,348.9,350.35],[90.1,91.1,347.4,349]])c.platte(`dunkel`,l(t),n,l(e),r,.03)}for(let e of f.length?[...f,f.at(-1)+1]:[]){let t=Math.min(Math.max(l(n3(e)),.47),c.L-.47),n=e===15?.85:.47,r=e===15?s>0?c.L-.85:.85:t;c.block(`beton`,r-n,u,r+n,356.6,.3)}for(let e of f){let t=l(n3(e)+2.28);if(c.block(`betonHell`,t-1.82,352.53000000000003,t+1.82,t3,.12),e>5)for(let e of[-1,1])for(let[n,r]of[[.18,.42],[.4,.26],[.62,.12]])c.block(`beton`,t+e*1.81-(e>0?r:0),356.35-n,t+e*1.81+(e>0?0:r),356.35-n+.24,0,-.5);if(s>0&&[0,2,3,4].includes(e)){c.platte(`glas`,t-1.81,354.40000000000003,t+1.81,356.35,-.3);for(let e=0;e<=4;e++)c.platte(`rahmen`,t-1.81+e*.905-.04,354.40000000000003,t-1.81+e*.905+.04,356.35,-.27999999999999997);for(let e of[1.55,2.2,2.85,3.44])c.platte(`rahmen`,t-1.81,t3+e,t+1.81,t3+e+.06,-.27999999999999997);c.platte(e?`mennige`:`beton`,t-1.81,t3,t+1.81,t3+(e?1.55:.35),-.3),e||c.platte(`dunkel`,t-1.81,353.20000000000005,t+1.81,354.40000000000003,-.3)}if(s>0&&e===5){c.platte(`holzAlt`,t-1.81,t3,t+1.81,356.35,-.3).platte(`glas`,t-.7,354.55,t+.6,355.25,-.28);for(let e of[.9,1.6,2.5])c.block(`holzAlt`,t-1.81,t3+e,t+1.81,t3+e+.14,-.22,-.3)}}c.block(`betonHell`,-.2,356.58,(s>0?c.L:p)+.2,357,.55),d&&c3(e,c,p);let _=r+s*.65,v=[[i,r-s*.65,357],[a,r-s*.65,357],[a,_,w4],[i,_,w4]];e.flaeche(`schiefer`,s>0?v:v.reverse());let y=n===15?123:a,b=t?i:53.5,x=s>0?e.wand([b,_],[y,_]):e.wand([y,_],[b,_]),S=e=>s>0?e-b:y-e,C=d?S(n3(1)):x.L;x.platte(`beton`,0,358.05,C,T4).block(`betonHell`,-.1,360.98,C,T4,.4),d&&x.platte(`putz`,C,358.05,x.L,T4).block(`lisene`,C,360.98,x.L+.3,T4,.42).block(`lisene`,C,358.25,C+.45,361,.12).block(`lisene`,x.L-.8,358.25,x.L,361,.14);for(let n of o)i3(e,x,S(n3(n)+2.28),359.15,2.5,1.42,d&&!n?`lisene`:`betonHell`),n>t&&!(d&&n===1)&&x.block(`beton`,S(n3(n))-.14,w4,S(n3(n))+.14,361,.14)}if(r){e.kasten(`innen`,n3(Math.max(t,2)),-54.05,343.8,n===15?122.6:n3(n),-53.45,357.4),e.kasten(`dunkel`,i+.6,-63.099999999999994,351.95000000000005,a-.6,-44.400000000000006,352.45000000000005);for(let t of o)t&&e.kasten(`beton`,n3(t)-.3,-54.2,351.95000000000005,n3(t)+.3,-53.2,T4)}}function c3(e,t,n){let r=(n+t.L)/2;t.platte(`putz`,n,343.3,t.L,357).block(`sockel`,n,342.3,t.L+.1,346.2,.12).block(`lisene`,n-.1,356.58,t.L+.4,357,.5);for(let[e,r]of[[n,n+.85],[t.L-.85,t.L]])t.block(`lisene`,e,346.2,r,356.6,.24);t.block(`lisene`,n,349.3,t.L,349.65,.3);for(let[e,n]of[[350.62,2.95],[354.95,1.2]]){t.block(`lisene`,r-1.75,e-.22,r+1.75,e,.2);for(let i of[-1.1,0,1.1])t.fenster(r+i,e,.86,n,{gewaende:null,bank:!1,sx:2,sz:n>2?6:3})}t.block(`lisene`,r-1.75,345.40000000000003,r+1.75,349.1,.16).platte(`torRot`,r-1.45,346.1,r+1.45,348.85,.18);for(let e of[-.48,.48])t.platte(`dunkel`,r+e-.02,346.1,r+e+.02,348.2,.19);for(let n of[-.97,0,.97])a4(e,t,r+n,347.35,.56,.75,.19);t.platte(`rahmen`,r-1.45,348.2,r+1.45,348.26,.2),e.flaeche(`schiefer`,[t.o(n-.5,349.95,1.15),t.o(t.L+.1,349.95,1.15),t.o(t.L+.1,350.45,.1),t.o(n-.5,350.45,.1)]),t.block(`lisene`,n-.5,349.75,t.L+.1,349.95,1.1)}function l3(e){let t=e.wand([53.5,-44.35],[53.5,-63.15]);a3(e,t,t.L/2-.05,{hi:4.4,zi:360.2,ri:2.8,ha:5.1,za:360.6,ra:3.45,z0:358.05,mat:`putz`,hell:`lisene`,tief:4.5,verglast:!0});for(let n of[2.35,t.L-2.35])i3(e,t,n,359.05,2.15,1.65,`lisene`);for(let e of[0,3.95,t.L-4.55,t.L-.6])t.block(`lisene`,e,358.15,e+.6,361,.14);for(let[e,n]of[[-.3,4.5],[t.L-4.5,t.L+.3]])t.block(`lisene`,e,360.98,n,T4,.42);e.wand([y4,S4],[y4,x4]).platte(`putz`,0,350,20.099999999999994,357.05),e.flaeche(`schiefer`,[[53.099999999999994,S4,357.05],[53.099999999999994,x4,357.05],[53.599999999999994,-63.15,w4],[53.599999999999994,-44.35,w4]])}function u3(e){let t=[[b4,x4],[126.4,-60.7],[126.4,-46.8],[b4,S4]];for(let n=0;n<3;n++){let r=e.wand(t[n],t[n+1]);n===1?r.platte(`beton`,0,340.8,r.L,357):r.lochwand(`beton`,340.8,357,[{s:r.L/2-(n-1)*-.15,z:t3,b:2.95,h:3.5}],{t:.55}),r.block(`betonHell`,-.2,356.58,r.L+.2,357,.55);for(let e of n===1?[.45,r.L*.377,r.L*.626,r.L-.45]:[.45,r.L-.45])r.block(`beton`,e-.45,340.8,e+.45,356.6,.28);n!==1&&r.block(`betonHell`,r.L/2-1.7,352.53000000000003,r.L/2+1.7,t3,.12)}let n=[[123,-63.15],[125.8,-60.35],[125.8,-47.15],[123,-44.35]];for(let r=0;r<3;r++){let i=t[r],a=t[r+1],o=e=>[e[0]+(e[0]-118)*.06,e[1]+(e[1]-C4)*.055,357];e.flaeche(r===1?`betonHell`:`schiefer`,[o(i),o(a),[...n[r+1],r===1?357.1:w4],[...n[r],r===1?357.1:w4]])}for(let t of[0,2]){let r=e.wand(n[t],n[t+1]);r.platte(`beton`,0,356.8,r.L,T4).block(`betonHell`,-.2,360.98,r.L+.2,T4,.4),i3(e,r,r.L/2,359.15,2.2,1.4)}let r=e.wand(n[1],n[2]);a3(e,r,r.L/2,{hi:4.65,zi:359.6,ri:3.05,ha:5.25,za:360.3,ra:3.55,z0:357.05,mat:`beton`,hell:`betonHell`,tief:4.5});for(let t of[1.92,r.L-1.92])e.flaeche(`betonHell`,d3(r,t,.62,358.55,1.8,.06)),e.flaeche(`dunkel`,d3(r,t,.47,358.7,1.52,.08));for(let[e,t]of[[-.2,2.4],[r.L-2.4,r.L+.2]])r.block(`betonHell`,e,360.98,t,T4,.42)}var d3=(e,t,n,r,i,a)=>[e.o(t-n,r,a),e.o(t+n,r,a),...Array.from({length:9},(o,s)=>{let c=v4*s/8;return e.o(t+Math.cos(c)*n,r+i-n+Math.sin(c)*n,a)})];function f3(e,t=`ganz`){t===`ganz`?(s3(e,0,15),l3(e),u3(e),o3(e,y4,{west:!0})):t===`dachbruch`?(s3(e,0,15),l3(e),u3(e),p3(e,y4,80.2,!0),o3(e,80.2)):(s3(e,0,1),l3(e),o3(e,y4,{west:!0,bis:57.6}),s3(e,4,15),u3(e),p3(e,n3(4),n3(6)),o3(e,n3(6),{lichtAb:90.5}),function(e){let t=Ev(8),n=n3(1),r=n3(4);for(let[i,a]of[[n-3.4,1],[r+3,-1]]){let n=[[i,-63.5,343],[i,-44,343],[i,-44,357],[i,-44.35,T4],[i,C4,a>0?366.59999999999997:361.5],[i,-63.15,T4],[i,-63.5,357]];e.flaeche(`ruine`,a>0?n:n.reverse());for(let n of[348.2,352.3,356.6]){for(let r=-63.5;r<-44.7;r+=2.18){let o=i+a*(3.2-t()*2.4);e.kasten(`beton`,Math.min(i,o),r,n-.35,Math.max(i,o),r+2.2,n,{boden:!0})}for(let t of[-60.5,C4,-47])e.kasten(`beton`,i+a*.6-.3,t-.3,343,i+a*.6+.3,t+.3,n)}for(let n=0;n<10;n++){let r=-64+t()*20,o=[348,352,356.4][n%3];e.balken(`stahlRost`,[i+a,r,o],[i+a*(3.6+t()*1.4),r+t()-.5,o-t()*2.2],.14)}}for(let i=0;i<90;i++){let i=n+.5+t()*(r-n-1),a=-64+t()*21,o=343.6+t()*1.6;e.halt(i,a,o,t()*3,()=>t()<.6?e.kasten(`beton`,0,0,-.5,.5+t()*2.4,.4+t()*1.5,.3+t()*.9):e.balken(`stahlRost`,[0,0,0],[3+t()*5,t()*2,t()*2.6],.2))}e.kasten(`beton`,n,-63.9,341.5,65.5,-63.3,348.6).kasten(`beton`,n,-44.300000000000004,342.5,r,S4,346.9);for(let n of[2,3])e.kasten(`beton`,n3(n)-.5,x4,341,n3(n)+.5,-62.8,346+t()*2.5)}(e))}function p3(e,t,n,r=!1){let i=Ev(31),a=Math.round((n-t)/1.1),o=(n-t)/a;for(let[s,c,l,u]of[[-63.75,-56.45,.5,1],[-43.75,-51.05,.24,-1]]){let d=Array.from({length:a+1},(e,t)=>{let n=t/a,o=Math.max(0,r?1-n*9:0,(n-.8)*5);return Math.min(1,(r?l:l*.4)+o+(i()-.5)*.3)});for(let n=0;n<a;n++){let r=t+n*o,i=r+o,a=(e,t)=>[e,s+(c-s)*t,r3+3.7999999999999545*t],l=[a(r,0),a(i,0),a(i,d[n+1]),a(r,d[n])],f=l.map(([e,t,n])=>[e,t,n-.12]);e.flaeche(`dachpappe`,u>0?l:l.reverse()),e.flaeche(`ruine`,u>0?f.reverse():f)}let f=u>0?-63.1:-44.4,p=[[n,f,352],[t,f,352],[t,f,T4],[n,f,T4]];e.flaeche(`ruine`,u>0?p:p.reverse())}if(r){let[t,n]=m4;for(let[r,a,o]of[[-1,-.62,367.6],[-.62,-1,367.4],[.62,-1,366.6],[1,.62,363.6],[-1,.62,367.9],[.62,1,362.8]])e.balken(`stahlRost`,[t+r*4.1,n+a*4.1,349],[t+r*4.1+i()*.5-.25,n+a*4.1+i()*.5-.25,o],.42);for(let r of[355,359.6,364.4])for(let a of[-1,1])e.balken(`stahlRost`,[t-2.6,n+a*4.1,r],[t+2.6,n+a*4.1,r-i()*.4],.26),e.balken(`stahlRost`,[t-2.6,n+a*4.1,r-3.6],[t+2.5,n+a*4.1,r],.18);for(let[r,i]of[[-1,1],[1,-1]])e.balken(`betonHell`,[t+r*1.6,n-4.1,364.6],[t+i*1.6,n-4.1,367.6],.22)}for(let a=0;a<9;a++){let a=t+(r?6:1)+i()*(n-t-6);e.balken(`stahlRost`,[a,-59.75+i()*12,361.4+i()*2],[a+4+i()*(r?7:2),-58.75+i()*10,362.2+i()*3.6],.2)}for(let r=0;r<60;r++)e.halt(t+1+i()*(n-t-2),-61.65+i()*14.5,352.45000000000005+i()*.8,i()*3,()=>e.kasten(`beton`,0,0,-.3,.5+i()*2,.4+i()*1.3,.3+i()*.8))}function m3(e){let t=(e,t)=>{let n=-63.75+7.299999999999997*t,r=r3+3.7999999999999545*t;return[e,n-.04,r+.05]};e.flaeche(`schalung`,[t(83.1,.02),t(96.8,.02),t(96.9,.5),t(96.1,.97),t(87.6,.97),t(86.2,.74),t(84.6,.52),t(83.6,.3)]),e.flaeche(`schalung`,[t(98.4,.02),t(100.6,.02),t(100.2,.17),t(98.8,.16)])}var h3=Math.PI,g3=343.8,_3=53.3,v3=-53.1,y3=-63.7,b3=-43.7,x3=[[15.9,y3],[_3,y3],[_3,b3],[15.9,b3],[11.3,-47.300000000000004],[11.3,-60.1]],S3=(e=0)=>[[17.1-e*.4,-55.6-e],[_3,-55.6-e],[_3,-50.6+e],[17.1-e*.4,-50.6+e],[14.6-e,-52.050000000000004+e*.4],[14.6-e,-54.15-e*.4]],C3=(e,t)=>x3.map(([n,r])=>[n+(n>50?0:n<12?-e:-e*.4),r+(r>-44?e:r<-63?-e:r>v3?e*.4:-e*.4),t]),w3=(e,t,n)=>t.forEach((r,i)=>{if(i!==1){let a=(i+1)%6;e.flaeche(`schiefer`,[r,t[a],n[a],n[i]])}});function T3(e,{kaputt:t,umbau:n}={}){let r={z:346.8,b:1.75,h:1.9,sx:3,sz:4},i=Array.from({length:10},(e,t)=>1.1+3.78*t),a=Array.from({length:9},(e,t)=>4.7+3.29*t),o=e=>e.map(e=>37.4-e).reverse(),s=[22,25.7,350],c={z0:g3,zt:n?349.5:351.3,sockel:2.6,tief:3,raster:3.74,reihen:[r],keller:345.2,gesims:n?.3:.45},l=[{mitten:o(i)},null,{sockel:2.2,tief:1.5,keller:0,aus:[s],mitten:i},{raster:6.4},{raster:4.3},{raster:6.4}];l.forEach((t,n)=>t&&o4(e,x3[n],x3[(n+1)%6],{...c,...t}));let u=e.wand(x3[2],x3[3]),d=23.85;u.block(`lisene`,22.35,345.8,25.35,349,.16).platte(`torRot`,22.770000000000003,345.90000000000003,24.93,348.7,.18).platte(`dunkel`,23.830000000000002,345.90000000000003,23.87,348.1,.19);for(let t of[-.54,.54]){a4(e,u,d+t,348.12,.98,.5,.2),u.platte(`rahmen`,d+t-.3,346.85,d+t+.3,346.9,.2).platte(`rahmen`,d+t-.3,347.75,d+t+.3,347.8,.2);for(let n of[-1,1])e.balken(`rahmen`,u.o(d+t+n*.3,346.9,.2),u.o(d+t+n*.3,347.75,.2),.05,.03)}e.kasten(`sockel`,27.849999999999994,b3,g3,31.049999999999997,-42.6,345.85),u.block(`lisene`,21.950000000000003,349.35,25.75,350.05,.45).block(`putz`,22.85,349.42,24.85,349.98,.55);for(let e of[-1.72,1.72])u.block(`eisenfenster`,d+e-.1,349.45,d+e+.1,349.95,.7);if(n){for(let[t,n,r,s,c]of[[349.5,352.15,350.34,1.64,.6],[352.15,354.75,352.87,1.42,.6]])l.forEach((l,u)=>l&&o4(e,x3[u],x3[(u+1)%6],{z0:t,zt:n,sockel:0,raster:l.raster||3.74,mitten:u===2?r>352?a:i:u?null:o(r>352?a:i),gesims:c,reihen:[{z:r,b:1.68,h:s,sx:3,sz:3,bank:!1}]}));w3(e,C3(.6,354.95),S3().map(e=>[...e,359.55]));for(let[t,n,r]of[[13,v3,h3],[16,-58.9,-h3*.75],[16,-47.3,h3*.75]])f4(e,t,n,356.75,r,{br:2.3,h:1.1,rahmen:`putz`,tief:2.4})}else{let t=[[15.2,-58.9],[_3,-58.9],[_3,-47.3],[15.2,-47.3],[11.4,-51],[11.4,-55.2]],n=C3(.6,351.5),r=t.map(e=>[...e,354.5]),i=(...t)=>e.flaeche(`schiefer`,t);i(n[0],n[1],r[1],r[0]),i(n[2],n[3],r[3],r[2]),i(n[3],n[4],r[3]),i(n[5],n[0],r[0]),i(n[4],[11.3,-47.3,351.9],r[3]),i([11.3,-58.9,351.9],n[5],r[0]);for(let[t,n,r]of[[13.2,-61.4,-h3*.75],[13.2,-46,h3*.75]])f4(e,t,n,351.75,r,{br:1.7,h:1.1,tief:1.6,rahmen:`schiefer`});t.forEach((n,r)=>{if(r===1||r===4)return;let i=e.wand(n,t[(r+1)%6]),a=Math.round(i.L/1.75);if(i.platte(`putz`,0,354,i.L,356.7).block(`lisene`,-.2,356.5,i.L+.2,356.75,.4),i.L>8)for(let e=0;e<a;e++)i.fenster((e+.5)*i.L/a,355.05,1.15,1.05,{gewaende:null,bank:!1,sx:3,sz:2})});let a=e.wand([11.25,-51],[11.25,-55.2]),o=a.L/2;a.platte(`putz`,0,351.3,a.L,356.7).block(`lisene`,-.2,356.4,a.L+.2,356.75,.45);for(let e of[0,a.L-.55])a.block(`lisene`,e,351.3,e+.55,356.4,.14);a.fenster(o,351.5,1.7,1.95,{gewaende:`lisene`,sx:3,sz:4}).fenster(o,354.25,1.7,1.75,{gewaende:`lisene`,sx:3,sz:4});for(let t of[1,-1]){let n=e=>t>0?e:2*v3-e,r=(r,i)=>t>0?e.wand(r,i):e.wand([i[0],n(i[1])],[r[0],n(r[1])]),i=r=>e.flaeche(`schiefer`,t>0?r:r.map(([e,t,r])=>[e,n(t),r]).reverse()),a=354.3,o=r([11.35,-47.3],[11.35,-51]);o.platte(`putz`,0,351.3,o.L,a).block(`lisene`,-.3,354,o.L,a,.4),o.fenster(o.L/2,351.5,1.75,1.9,{gewaende:`lisene`,sx:3,sz:4});for(let e of[0,o.L-.4])o.block(`lisene`,e,351.3,e+.4,354,.12);let s=r([16.4,-47.3],[11.35,-47.3]);s.platte(`putz`,0,351.3,s.L,a).block(`lisene`,0,354,s.L+.3,a,.4);let c=[[0,a],[.75,354.65000000000003],[1.35,355.25],[1.75,355.90000000000003],[2.6,356.40000000000003]];for(let e=0;e<4;e++){let[t,n]=c[e],[r,a]=c[e+1];i([[10.85+t,-46.8-t,n],[10.85+t,-51.1,n],[10.85+r,-51.1,a],[10.85+r,-46.8-r,a]]),i([[16.6,-46.8-t,n],[10.85+t,-46.8-t,n],[10.85+r,-46.8-r,a],[16.6,-46.8-r,a]])}}w3(e,t.map(([e,t])=>[e+(e<12?-.65:e>50?0:-.3),t+(t>-48?.65:t<-58.5?-.65:t>v3?.3:-.3),356.75]),S3().map(e=>[...e,359.55]));for(let[t,n,r]of[[11.5,v3,h3],[13.7,-57,-h3*.75],[13.7,-49.2,h3*.75]])f4(e,t,n,357.05,r,{br:1.8,h:.85,rahmen:`schiefer`});for(let t=0;t<10;t++){let n=18.4+t*3.4;if(e.gaube(n,-62.5,351.8,-h3/2,{b:1.8,h:1.35,tief:2.6}),e.gaube(n,-44.9,351.8,h3/2,{b:1.8,h:1.35,tief:2.6}),t%2)for(let[t,r]of[[-57.6,-h3/2],[-48.6,h3/2]])e.gaube(n,t,357.2,r,{b:1.7,h:1.2,tief:2.2})}}(function(e,t){let n=S3(),r=360.35;n.forEach((t,i)=>{if(i===1)return;let a=e.wand(t,n[(i+1)%6]),o=Math.max(1,Math.round(a.L/1.64));a.platte(`schiefer`,0,359.35,a.L,r);for(let e=0;e<o;e++)a.fenster((e+.5)*a.L/o,359.67,Math.min(1.35,a.L/o-.15),.52,{gewaende:null,bank:!1,sx:4,sz:1})});let i=S3(.38).map(e=>[...e,r]),a=[17.4,v3,361.62],o=[_3,v3,361.62],s=(...t)=>e.flaeche(`schiefer`,t);u4(e,`rahmen`,S3(.38),360.23,S3(.38),r),s(i[0],i[1],o,a),s(i[2],i[3],a,o),s(i[3],i[4],a),s(i[4],i[5],a),s(i[5],i[0],a);let c=t?`putz`:`schiefer`;d4(e,17.5,-53.2,[[2.7,1,360.42],[2,.72,360.72],[1.45,.5,361.15],[1.12,.4,361.7,c],[1.12,.4,362.05,c],[1.2,.42,362.05,c],[1.2,.42,362.17,`dunkel`],[.95,.34,362.17,`dunkel`],[.95,.34,362.6,c],[1.32,.46,362.6,c],[1.32,.46,362.72,c],[1.16,.4,362.78,c],[.98,.34,363.2,c],[.88,.3,363.22,c],[.88,.3,363.5,c]],`schiefer`,c);for(let t=0;t<8;t++){let n=h3/8+t*h3/4;e.balken(c,[17.5+Math.cos(n)*1.18,-53.2+Math.sin(n)*1.18,362.15],[17.5+Math.cos(n)*1.18,-53.2+Math.sin(n)*1.18,362.62],.2)}e.schornstein(45.9,-54.7,360.4,362.4,.55),t&&e.balken(`stahlHell`,[18,-52.900000000000006,363.5],[18,-52.900000000000006,365.9],.06)})(e,n),t&&e.flaeche(`ruine`,[[_3,v3,361.6],[_3,-55.6,360.3],[_3,-55.6,359.5],[_3,y3,354.8],[_3,y3,g3],[_3,b3,g3],[_3,b3,354.8],[_3,-50.6,359.5],[_3,-50.6,360.3]]);for(let[t,n]of[[[17.2,b3],[17.2,-37.4]],[[13.4,-37.4],[13.4,b3]]]){let r=e.wand(t,n),i=r.L;r.platte(`putz`,0,343.5,i,350.8).block(`sockel`,0,343.5,i,346.3,.12).block(`lisene`,-.05,350.4,i+.05,350.8,.3);for(let e of[.3,i-.3])r.block(`lisene`,e-.28,346.3,e+.28,350.4,.16);r.tuer(i/2,346.3,1.3,2.7)}e.flaeche(`schiefer`,[[17.65,b3,350.8],[17.65,-37.4,350.8],[15.3,-37.4,353.3],[15.3,b3,353.3]]),e.flaeche(`schiefer`,[[12.95,-37.4,350.8],[12.95,b3,350.8],[15.3,b3,353.3],[15.3,-37.4,353.3]])}var E3=2.93*Math.PI/180,e6=Math.cos(E3),t6=Math.sin(E3),n6=(e,t)=>[e*e6-t*t6,-67+e*t6+t*e6],r6=(e,t)=>[e*e6+(t+67)*t6,-e*t6+(t+67)*e6];function i6(e,t,n,r,i,a,o={}){let s=new r4(t);a(s);let c=s.fertig(o);for(let e of c.children)e.geometry.translate(0,0,-n),e.userData.id=t;return c.position.z=n,c.userData.id=t,e.add(c),Sy(c,r,i,o)}var Q=Math.PI,a6=(e,t,n,r=Q/8)=>Array.from({length:8},(i,a)=>[e+Math.cos(r+a*Q/4)*n,t+Math.sin(r+a*Q/4)*n]);function o6(e,[t,n,r],i,a){for(let o of[165,217,269]){let s=o/180*Q,c=e=>[t+Math.cos(s+e*.17)*(r+.03),n+Math.sin(s+e*.17)*(r+.03)],l=e.wand(c(-1),c(1));for(let[t,n]of[[i-6.85,2.3],[i-2.72,1.92],[i+1.15,1.15]])if(!a)l.fenster(l.L/2,t,.95,n,{gewaende:`liseneHaus`});else for(let r of[-1,1]){let i=e.wand(c(r<0?-2.35:1.15),c(r<0?-1.15:2.35));i.block(`laden`,i.L/2-.3,t+.02,i.L/2+.3,t+n-.02,.12,0)}}}var s6=[-10.94,-7.44,-3.96,3.96,7.44,10.94];function c6(e,{x0:t,x1:n,y0:r,y1:i,zg:a,zt:o,zf:s,treppe:c,turm:l,zwerch:u,west:d=[],essen:f=[],laden:p=!1,mitten:m=null}){let h=`putzHaus`,g={z0:a,zt:o,mat:h,sockel:o-a-7.7,tief:2.6,raster:3.7,felder:!0,lisBis:o-3.92,laden:p,reihen:[{z:o-6.85,b:1.3,h:2.3,sz:3},{z:o-2.72,b:1.3,h:1.92,sz:3}]},_=c.rot!==0,v=[[t,r],[n,r],[n,i],[t,i]],y=n-t,b=_?[n-c.u-2.6,n-c.u+2.6]:[c.u-t-2.6,c.u-t+2.6];if(v.forEach((a,s)=>{let l=s%2?s===3&&m||[-4.27,0,4.27].map(e=>(i-r)/2+e):s===(_?2:0)?s6.map(e=>_?n-c.u-e:c.u+e-t).sort((e,t)=>e-t):null,u=o4(e,a,v[(s+1)%4],{...g,mitten:l,aus:s===(_?2:0)?[b]:[]});p||u.block(`liseneHaus`,-.12,o-3.95,u.L+.12,o-3.8,.14).block(`liseneHaus`,-.12,o-2.95,u.L+.12,o-2.8,.16)}),l&&o6(e,l,o,p),p)return;{let t=e.wand(v[0],v[1]),n=Math.round(y/3.7);for(let e=0;e<n;e++)t.block(`sockel`,(e+.5)*y/n-.62,a-.2,(e+.5)*y/n+.62,a+.8,.15).platte(`dunkel`,(e+.5)*y/n-.5,a-.05,(e+.5)*y/n+.5,a+.65,.16)}e.walmdach(`schiefer`,t,r,n,i,o+.2,s,{ueb:.75,walm:(i-r)/2*.92,traufe:`liseneHaus`}),function(e,t,n,r,i,a,o){e.halt(t,n,0,r,()=>{let t=[[-2.45,.3],[-2.3,-.25],[0,-.42],[2.3,-.25],[2.45,.3]],n=a+1.75;for(let r=0;r<4;r++){let s=e.wand(t[r],t[r+1]);s.platte(o,0,i,s.L,n).block(`sockel`,-.05,i-1.5,s.L+.05,i+1.1,.1).block(`liseneHaus`,0,i+1.1,.28,a,.1).block(`liseneHaus`,s.L-.28,i+1.1,s.L,a,.1).block(`rinne`,-.2,n-.05,s.L+.2,n+.08,.34),s4(s,-.2,s.L+.2,a,.4);for(let e of[.14,s.L-.14])s.block(`liseneHaus`,e-.14,a+.25,e+.14,n-.05,.1);for(let t of r===1?[1.18]:r===2?[s.L-1.18]:[]){a4(e,s,t,a-4.15,.95,3.1),s.block(`liseneHaus`,t-.62,a-4.15,t-.48,a-1.05,.1).block(`liseneHaus`,t+.48,a-4.15,t+.62,a-1.05,.1);let n=(e,n)=>Array.from({length:14},(r,i)=>s.o(t+Math.cos(i/14*2*Q)*.46*e,a+.95+Math.sin(i/14*2*Q)*.33*e,n));e.flaeche(`rahmen`,n(1.18,.05)),e.flaeche(`glas`,n(1,.07));for(let[n,r]of[[[-.42,0],[0,.3]],[[0,.3],[.42,0]],[[.42,0],[0,-.3]],[[0,-.3],[-.42,0]]])e.balken(`rahmen`,s.o(t+n[0],a+.95+n[1],.09),s.o(t+r[0],a+.95+r[1],.09),.05,.03)}}let r=[[-2.75,.3],[-2.6,-.6],[0,-.8],[2.6,-.6],[2.75,.3],[2.75,3.4],[-2.75,3.4]],s=[0,1.4];for(let[t,i,a,o]of[[1.16,n,1,n+.3],[1,n+.3,.9,n+.85],[.9,n+.85,.68,n+1.4],[.68,n+1.4,.36,n+1.8],[.36,n+1.8,0,n+1.9]])r.forEach((n,c)=>{let l=r[(c+1)%7],u=(e,t,n)=>[s[0]+(e[0]-s[0])*t,s[1]+(e[1]-s[1])*t,n],d=[u(n,t,i),u(l,t,i),u(l,a,o)];a&&d.push(u(n,a,o)),e.flaeche(`schiefer`,d)});e.wand([2.45,.3],[2.45,3.3]).platte(o,0,a,3,n),e.wand([-2.45,3.3],[-2.45,.3]).platte(o,0,a,3,n),e.kasten(`sockel`,-2.45,-3.2,i-1,2.45,-.2,i+.75);for(let t=0;t<4;t++)e.kasten(`sockel`,-1.3,-3.25-t*.34-.29,i-1,1.3,-3.25-t*.34+.05,i+.6-t*.16);for(let t of[-2.2,-1.3,1.3,2.2])e.saeule(`liseneHaus`,t,-2.9,i+.75,i+3.15,.17);for(let t of[-2.2,2.2])e.kasten(`liseneHaus`,t-.2,-.75,i+.75,t+.2,-.2,i+3.15);e.wand([-1.5,-.44],[1.5,-.44]).tuer(1.5,i+.75,1.5,2.4),e.kasten(`putzHaus`,-2.5,-3.2,i+3.15,2.5,-.1,i+3.45);let c=-3.4,l=i+3.45,u=i+4.65;e.flaeche(`schiefer`,[[-2.75,c,l],[0,c,u],[0,0,u],[-2.75,0,l]].reverse()),e.flaeche(`schiefer`,[[2.75,c,l],[2.75,0,l],[0,0,u],[0,c,u]]),e.flaeche(o,[[-2.5,-3.21,l],[2.5,-3.21,l],[0,-3.21,u-.1]])})}(e,c.u,_?i:r,c.rot,a,o,h);let x=(r+i)/2,S=(s-o)/((i-r)/2);for(let[n,a,s]of[[r+.55,-Q/2,1],[i-.55,Q/2,-1]])for(let r of(_?s<0:s>0)?(_?[-9.4,-6.65,-3.9,4.7,7.5,10.35]:[-7.1,-4,4,7.1]).map(e=>c.u+e):Array.from({length:6},(e,n)=>t+4.6+n*(y-9.2)/5))e.gaube(r,n,o+.15+.55*S,a,{b:1.4,h:1.15,tief:2.5,front:h});for(let n of d)e.gaube(t+.55,n,o+.15+.55*S,Q,{b:1.4,h:1.15,tief:2.4,front:h});if(f4(e,t+3.4,x-.6,o+.15+3.6*S,Q,{br:1.5,h:.5,tief:1.6}),!u||_)for(let t of[-2.9,0,2.9])e.gaube(n-.55,x+t,o+.15+.55*S,0,{b:1.4,h:1.15,tief:2.4,front:h});for(let t of f)e.schornstein(t,x,s-1.4,s+1.1,.85,`schornstein`);if(u){let[t,n]=u,r=e.wand(t,n),i=r.L,a=o+2.5,s=e=>{let t=Q*(1-e/12);return[i/2+Math.cos(t)*i/2,a+Math.sin(t)*2.1]};r.platte(h,0,o-.2,i,a),e.flaeche(h,Array.from({length:13},(e,t)=>r.o(...s(12-t))));for(let t=0;t<12;t++){let n=s(t),o=s(t+1),c=e=>[i/2+(e[0]-i/2)*1.07,a+(e[1]-a)*1.12],l=c(n),u=c(o);e.flaeche(`schiefer`,[r.o(...l,.45),r.o(...u,.45),r.o(...u,-5.4),r.o(...l,-5.4)]),e.flaeche(`liseneHaus`,[r.o(...n,.4),r.o(...o,.4),r.o(...u,.45),r.o(...l,.45)])}e.flaeche(h,[r.o(0,o,0),r.o(0,a,0),r.o(0,a,-4),r.o(0,o,-4)]),e.flaeche(h,[r.o(i,a,0),r.o(i,o,0),r.o(i,o,-4),r.o(i,a,-4)]);for(let e of[i*.22,i*.5,i*.78])r.fenster(e,o+.7,1.15,e===i*.5?2.6:2,{gewaende:`liseneHaus`,bogen:e===i*.5});r.block(`liseneHaus`,.1,o,.5,a,.12).block(`liseneHaus`,i-.5,o,i-.1,a,.12)}if(l){let[t,n,r]=l,i=o+2.75;e.zylinder(h,t,n,a-2.6,i,r,r,28,{deckel:!1}).zylinder(`sockel`,t,n,a-2.6,a+1.3,r+.12,r+.12,28).zylinder(`liseneHaus`,t,n,o-3.95,o-3.8,r+.1,r+.1,28).zylinder(`liseneHaus`,t,n,o-2.95,o-2.8,r+.12,r+.12,28).zylinder(`liseneHaus`,t,n,o-.62,o-.28,r+.09,r+.09,28).zylinder(`putzHaus`,t,n,o-.28,o+.12,r+.2,r+.42,28).zylinder(`rinne`,t,n,o+.12,o+.24,r+.5,r+.52,28).zylinder(`putzHaus`,t,n,i-.22,i,r+.2,r+.36,28).zylinder(`rinne`,t,n,i,i+.1,r+.44,r+.46,28),e.dreh(`schiefer`,t,n,[[r+.5,i],[r+.3,i+.1],[r*.99,i+.5],[r*.9,i+1.05],[r*.72,i+1.55],[r*.47,i+1.95],[r*.2,i+2.18],[.1,i+2.24]],28).dreh(`schiefer`,t,n,[[.05,i+2.2],[.18,i+2.34],[.18,i+2.5],[0,i+2.6]],10)}}function l6(e,t,n,r,i,a,o){let s=l4(t,n,2.625,1.25),c=i-.12,l=e=>i+(e-350.45)*(a-i)/3.43;s.forEach((t,n)=>{let i=e.wand(t,s[(n+1)%8]),a=i.L,l=a/2;i.platte(`putzHaus`,0,r-1,a,c);for(let[e,t]of[[0,.38],[a-.38,a]])i.block(`liseneHaus`,e,r-.6,t,c-.5,.1).block(`putzHaus`,e,c-.72,t,c-.5,.18);i.block(`putzHaus`,-.04,c-.3,a+.04,c-.08,.12).block(`putzHaus`,-.08,c-.08,a+.08,c+.1,.2).block(`rinne`,-.11,c+.1,a+.11,c+.2,.27);for(let e=.06;e<a-.1;e+=.3)i.platte(`zahn`,e,c-.29,e+.11,c-.14,.13);if(o.includes(n))i.tuer(l,r+.1,1.05,2.35);else{let e=n%2?.72:.95,t=r+1.2;i.fenster(l,t,e,1.45,{gewaende:`liseneHaus`,bank:!1}).block(`liseneHaus`,l-e/2-.3,t-.16,l+e/2+.3,t,.26).block(`liseneHaus`,l-.09,t+1.45,l+.09,t+1.45+.3,.2);for(let n of[-1,1])i.block(`liseneHaus`,l+n*(e/2+.05)-.07,t-.4,l+n*(e/2+.05)+.07,t-.16,.18)}}),d4(e,t,n,[[2.86,1.36,i],[2.62,1.24,l(350.8)],[2.3,1.09,l(351.3),`putzHaus`],[2.3,1.09,l(351.38),`putzHaus`],[2.2,1.04,l(351.42)],[1.9,.9,l(351.83)],[1.57,.74,l(352.27)],[1.3,.61,l(352.6)],[1.02,.48,l(352.88)],[.72,.34,l(353.12)],[.46,.22,l(353.3)]]),e.dreh(`stein`,t,n,[[.62,l(353.28)],[.62,l(353.36)],[.46,l(353.38)],[.46,l(353.48)],[.34,l(353.5)],[.3,l(353.62)],[.12,l(353.68)]],12).dreh(`sandstein`,t,n,Array.from({length:9},(e,t)=>{let n=-Q/2+Q*t/8;return[Math.max(0,Math.cos(n)*.24),a+Math.sin(n)*.24]}),14)}function u6(e,t,n,r,i,a,o=i-1.65){let s=t.map((e,t)=>[(e[0]+n[t][0])/2,(e[1]+n[t][1])/2]);for(let c=0;c<t.length-1;c++){o4(e,t[c],t[c+1],{z0:r,zt:i,sockel:o-1.1-r,mat:`putzHaus`,raster:3.2,gesims:.3,reihen:[{z:o,b:1,h:1.25}]});let l=e.wand(n[c+1],n[c]),u=Math.max(1,Math.round(l.L/2.7)),d=l.L/u,f=Array.from({length:u},(e,t)=>({s:(t+.5)*d,z:r,b:d-.75,h:Math.min(3.1,i-r-.5),bogen:!0}));l.lochwand(`putzHaus`,r-.5,i,f,{t:.45,laibung:`liseneHaus`}).block(`liseneHaus`,-.2,i-.05,l.L+.2,i+.2,.3);let p=(e,t)=>[e[0]+(t[0]-e[0])*2.2/Math.hypot(t[0]-e[0],t[1]-e[1]),e[1]+(t[1]-e[1])*2.2/Math.hypot(t[0]-e[0],t[1]-e[1])];e.flaeche(`putzHaus`,[[...p(n[c],t[c]),r],[...p(n[c+1],t[c+1]),r],[...p(n[c+1],t[c+1]),i],[...p(n[c],t[c]),i]].reverse()),e.flaeche(`sockel`,[[...t[c],r+.06],[...t[c+1],r+.06],[...n[c+1],r+.06],[...n[c],r+.06]]);let m=(e,t,n=1.13)=>[t[0]+(e[0]-t[0])*n,t[1]+(e[1]-t[1])*n];e.flaeche(`schiefer`,[[...m(t[c],s[c]),i+.1],[...m(t[c+1],s[c+1]),i+.1],[...s[c+1],a],[...s[c],a]]),e.flaeche(`schiefer`,[[...m(n[c+1],s[c+1]),i+.1],[...m(n[c],s[c]),i+.1],[...s[c],a],[...s[c+1],a]])}for(let o of[0,t.length-1]){let c=[[...t[o],i-.5],[...n[o],i-.5],[...n[o],i+.1],[...s[o],a],[...t[o],i+.1]];e.flaeche(`putzHaus`,o?c:c.reverse()),e.flaeche(`putzHaus`,o?[[...t[o],r],[...n[o],r],[...n[o],i],[...t[o],i]]:[[...n[o],r],[...t[o],r],[...t[o],i],[...n[o],i]])}}function d6(e,t,n,r,i,a,o=`putz`){let s=e.wand(t,n),c=s.L,l=s.o,u=c/2;s.platte(o,0,r,c,i).block(`sockel`,-.1,r-1.5,c+.1,347.6,.12);for(let e of[.45,4,c-4,c-.45])s.block(`lisene`,e-.4,347.6,e+.4,i-.9,.2).block(o,e-.48,i-1.2,e+.48,i-.9,.28);for(let e of[2.25,c-2.25])s.fenster(e,348.45,2.3,5.2,{gewaende:`lisene`,sx:5,sz:9}).platte(`rahmen`,e-1.15,350.72,e+1.15,350.84,.07);s.fenster(u,350.35,2.6,3.3,{gewaende:`lisene`,sx:5,sz:6}).block(`lisene`,u-1.35,r,u+1.35,349.75,.14).platte(`torRot`,u-1.05,r+.1,u+1.05,349.5,.16),s.block(`lisene`,-.5,i-.5,c+.5,i,.4),e.flaeche(o,[l(-.1,i,.05),l(c+.1,i,.05),l(u,a,.05)]);for(let[t,n]of[[-.6,u],[c+.6,u]])e.balken(`lisene`,l(t,i-.1,.25),l(n,a+.15,.25),.35,.5);let d=(e,t)=>Array.from({length:20},(n,r)=>l(u+Math.cos(r/20*2*Q)*.82*e,356.88+Math.sin(r/20*2*Q)*.55*e,t));e.flaeche(`lisene`,d(1.28,.1)),e.flaeche(`glas`,d(1,.12)),s.platte(`rahmen`,u-.03,356.33,u+.03,357.43,.14).platte(`rahmen`,u-.82,356.85,u+.82,356.90999999999997,.14).platte(`rahmen`,u-.82,356.6,u+.82,356.64,.135).platte(`rahmen`,u-.82,357.12,u+.82,357.15999999999997,.135)}function f6(e,t){let n=345.6,r=355.2,i=359.75;for(let[a,o,s]of[[12.5,25.2,!1],[-27.5,-14.9,!0]]){d6(e,[74.9,a],[74.9,o],n,r,i),d6(e,[53.7,o],[53.7,a],n,r,i);let c={z0:n,zt:r,raster:3.6,reihen:[{z:347.20000000000005,b:1.9,h:2.6,sx:4,sz:4},{z:350.5,b:1.9,h:2.6,sx:4,sz:4}]};if(o4(e,[53.7,a],[74.9,a],{...c,aus:s?[]:[[3,18,1e9]]}),o4(e,[74.9,o],[53.7,o],{...c,aus:s?[[3,18,1e9]]:[]}),!(t&&s))e.walmdach(`schiefer`,53.7,a,74.9,o,r,i,{walm:0,ueb:.5,traufe:`lisene`});else{let t=(a+o)/2;for(let n=0;n<12;n++){let i=54.2+n*1.85;e.balken(`holzAlt`,[i,a,r],[i,t,359.65],.18,.26),n%3&&e.balken(`holzAlt`,[i,o,r],[i,t,359.65],.18,.26)}e.balken(`holzAlt`,[53.7,t,i],[68,t,i],.25),e.flaeche(`schiefer`,[[53.4,o+.4,355],[53.4,t,i],[64,t,i],[60.5,o+.4,355]].reverse()),e.flaeche(`schiefer`,[[53.4,a-.4,355],[58,a-.4,355],[56,t,i],[53.4,t,i]]),e.kasten(`schutt`,55,a+.6,n,74,o-.6,346.8)}}for(let[t,i]of[[57.2,-1],[71.5,1]]){let a=i<0?e.wand([t,12.5],[t,-14.8]):e.wand([t,-14.8],[t,12.5]),o=i<0?54:74.6;a.platte(`putzGrau`,0,351,a.L,r).block(`lisene`,0,354.84999999999997,a.L,r,.3);for(let e=0;e<7;e++)for(let t of[-1,0,1])a.fenster((e+.5)*a.L/7+t*.98,352.35,.86,2.1,{gewaende:null,sx:2,sz:4,bank:!1});o4(e,...i<0?[[o,12.5],[o,-14.8]]:[[o,-14.8],[o,12.5]],{z0:n,zt:350.35,sockel:2,raster:3.9,reihen:[],gesims:.3});{let t=i<0?e.wand([o,12.5],[o,-14.8]):e.wand([o,-14.8],[o,12.5]);for(let e=0;e<7;e++){let n=(e+.5)*t.L/7;for(let e of[-1,0,1])t.fenster(n+e*.95,348.95,.72,1.15,{gewaende:null,bank:!1,sx:2,sz:2});t.block(`lisene`,n-1.5,348.8,n+1.5,348.95,.18)}}let s=[[o+i*.4,-14.8,350.3],[o+i*.4,12.5,350.3],[t,12.5,352.1],[t,-14.8,352.1]];e.flaeche(`schiefer`,i>0?s:s.reverse())}e.walmdach(`schiefer`,57.2,-16,71.5,14,r,i,{walm:0,ueb:.4,laengs:`y`}),e.schornstein(64.4,4.15,359.45,360.7,.7)}function p6(e,t){let n=348.8,r=t?`ruine`:`putz`,i=[{z:349.8,b:1.8,h:2.1,sx:4,sz:3}];[[79.4,37.6,89.1,51.2],[113,37.6,122.8,51.2],[89.1,39,113,49.8]].forEach(([a,o,s,c],l)=>{let u=[[a,o],[s,o],[s,c],[a,c]];if(u.forEach((a,o)=>{let s=u[(o+1)%4];if(!(l===2&&o%2)){if(t){let t=e.wand(a,s),i=Math.max(1,Math.round(t.L/3.4)),c=Array.from({length:i},(e,r)=>({s:(r+.5)*t.L/i,z:n+(l===2&&!o?0:1),b:1.9,h:2.1}));t.lochwand(r,347.8,353-(o%2?.6:0),c,{t:.4}),e.wand(s,a).lochwand(r,347.8,353-(o%2?.6:0),c,{t:.01,d:-.4}),e.flaeche(r,[t.o(0,353-(o%2?.6:0)),t.o(t.L,353-(o%2?.6:0)),t.o(t.L,353-(o%2?.6:0),-.4),t.o(0,353-(o%2?.6:0),-.4)])}else if(l===2&&o===0){let t=e.wand(a,s);t.lochwand(r,347.8,353,Array.from({length:6},(e,t)=>({s:2+t*3.98,z:n,b:3.1,h:3})),{t:.4});for(let e=0;e<6;e++)t.platte(`tor`,.45+e*3.98,n,3.55+e*3.98,351.8,-.3);t.block(`lisene`,0,352.8,t.L,353.15,.35)}else o4(e,a,s,{z0:n,zt:353,mat:r,sockel:.7,raster:3.4,reihen:i,gesims:.35})}}),!t&&(e.walmdach(`schiefer`,a,o,s,c,353.1,353+(l<2?4.9:4.6),{laengs:l<2?`y`:`x`,walm:l<2?3:0,ueb:.5,traufe:l<2?null:`lisene`}),l===2))for(let t=0;t<5;t++)e.gaube(92+t*4.5,40.3,353.7,-Q/2,{b:1.5,h:1.2,tief:2})}),t&&e.kasten(`schutt`,80,38.2,347.8,122,50.6,349.15000000000003)}function m6(e,t){let n=(e,t,n,r,i)=>[[e+i,t],[n-i,t],[n,t+i],[n,r-i],[n-i,r],[e+i,r],[e,r-i],[e,t+i]],r=(r,i,a,o,s,c,l,u=.38)=>{let d=n(r,i,a,o,s),f=n(r+u,i+u,a-u,o-u,s*.85);d.forEach((t,n)=>{let r=(n+1)%8,i=d[r],a=f[n],o=f[r];e.flaeche(`becken`,[[...t,345.6],[...i,345.6],[...i,c],[...t,c]]).flaeche(`becken`,[[...t,c],[...i,c],[...o,c],[...a,c]]).flaeche(`becken`,[[...o,l],[...a,l],[...a,c],[...o,c]])}),e.flaeche(t?`wasser`:`beckenBoden`,f.map(e=>[...e,t?c-.22:l]))};r(31.4,-6.9,43.8,6.6,2.4,346.94,346.62,.3),r(34.6,-6,41.9,3.6,1.3,347.62,347.05,.32),r(36.3,-3.2,39.9,1.6,.8,347.85,347.2,.3),e.kasten(`becken`,37.4,-1.6,346,38.8,-.2,348.12).kasten(`becken`,37.3,-1.7,348.12,38.9,-.1,348.24)}function h6(e){let t=[[34.4,2],[34.4,-4.9],[35.6,-6.1],[40.8,-6.1],[42.2,-4.7]],n=[[31.2,1.8],[31.2,-4.6],[33.7,-7.1],[41.5,-7.1],[43.9,-4.8]],r=[[30.5,1.6],[30.4,-5],[33.3,-8],[41.9,-8],[44.4,-5]],i=[346.7,346.92,346.95,346.95,346.7],a=[346.75,346.6,346.55,346.55,346.7];for(let o=0;o<4;o++){let s=(e,t,n)=>[...e[n],t[n]];e.flaeche(`erde`,[s(n,i,o),s(n,i,o+1),s(t,i,o+1),s(t,i,o)]).flaeche(`erde`,[s(r,a,o),s(r,a,o+1),s(n,i,o+1),s(n,i,o)])}}function g6(e){let t=(t,n,r)=>e.kasten(`holzAlt`,t-.06,n-.06,r-.5,t+.06,n+.06,r+2.5),n=(t,n)=>{for(let r of[.35,.85,1.35,1.85,2.35])e.balken(`eisenfenster`,[t[0],t[1],t[2]+r],[n[0],n[1],n[2]+r],.018)};for(let e of[[[-17.6,-23.3,346.6],[-17.2,-27.3,346.5],[-16.6,-31.2,346.1],[-16,-35.3,345.9],[-15.8,-39.6,345.8],[-15.8,-43.8,345.7],[-15.6,-48.3,345.3],[-12,-51.5,345],[-8,-54.8,344.7]],[[-29.5,30.4,347.2],[-28,27.8,347.2],[-26.6,25,347.2],[-25.5,22.2,347.2],[-24.5,19.5,347.2],[-23.6,17,347.2],[-22.7,14.7,347.2]]])e.forEach((r,i)=>{t(...r),i&&n(e[i-1],r)})}function _6(e){for(let[t,n,r]of[[1.5,5.45,1.5],[-6.85,-3,-4.25]])e.kasten(`putzHaus`,-21.45,t,346.1,-20.849999999999998,n,349.5).kasten(`sockel`,-21.529999999999998,t,346.1,-20.77,n,347.6).kasten(`liseneHaus`,-21.57,t-.06,349.5,-20.729999999999997,n+.06,349.85-.15),e.kasten(`putzHaus`,-21.599999999999998,r,346.1,-20.7,r+1.25,349.85-.2).kasten(`sockel`,-21.68,r-.08,346.1,-20.619999999999997,r+1.33,347.65000000000003).kasten(`liseneHaus`,-21.75,r-.14,349.85-.2,-20.549999999999997,r+1.39,349.85)}function v6(e){let t=Ev(4);for(let n=0;n<7;n++)for(let r=0;r<6;r++){let i=88+r*14+t()*2,a=-28+n*8.4,o=1+t()*1.6;if(i>140&&a>-4)continue;let s=346.6+ +(a>15);for(let n=0;n<o/.28;n++)for(let r=0;r<6;r++)e.balken(t()<.5?`holzRoh`:`holz`,[i,a+r*.34+n%2*.1,s+n*.28],[i+9+t(),a+r*.34+n%2*.1,s+n*.28],.26)}}var y6=(e,t,n,r=1,i=2)=>{let a=Ev(i),o=new ho,s=[0,0,n],c=[0,0],l=[],u=Array.from({length:48},(e,t)=>1+.1*Math.sin(t*.5+i)+.06*Math.sin(t*1.3));for(let e=1;e<=12;e++)for(let i=0;i<48;i++){let o=i/48*2*Q,l=e/12*t*u[i]*(1+(a()-.5)*.04),d=Math.cos(o)*l*r,f=Math.sin(o)*l;s.push(d,f,n*(1-(e/12)**1.05)*(1+(a()-.5)*.05)-(e===12?3:0)),c.push(d,f)}for(let e=0;e<48;e++)l.push(0,1+e,1+(e+1)%48);for(let e=0;e<11;e++)for(let t=0;t<48;t++){let n=1+e*48+t,r=1+e*48+(t+1)%48;l.push(n,n+48,r+48,n,r+48,r)}o.setAttribute(`position`,new Y(s,3)),o.setAttribute(`uv`,new Y(c,2)),o.setIndex(l),o.computeVertexNormals();let d=new dc(o,fy[e]);return d.castShadow=d.receiveShadow=!0,d};function b6(e){e.halt(76,-92,0,.06,()=>{e.kasten(`sockel`,-11,-3,340.2,11,3,343.09999999999997),e.walmdach(`oberlicht`,-11,-3,11,3,343.8,345.59999999999997,{walm:0,ueb:.1});for(let t of[-3,3])e.flaeche(`oberlicht`,t<0?[[-11,t,343.09999999999997],[11,t,343.09999999999997],[11,t,343.8],[-11,t,343.8]]:[[11,t,343.09999999999997],[-11,t,343.09999999999997],[-11,t,343.8],[11,t,343.8]]);for(let t=-11;t<=11;t+=1.1)for(let n of[-1,1])e.balken(`rahmen`,[t,n*3.1,343.75],[t,0,345.65],.06);for(let t=0;t<4;t++)e.kasten(`rahmen`,-10+t*5.4,-9,339.7,-5.4+t*5.4,-6.6,342)})}var x6=1965,S6=e=>new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=n,r.src=e});async function C6(e=2048){let t=await S6(wv(`boden_1920.jpg`)),n=Sv.meta.raster.nah,r=e/d2[2],i=e=>(e-d2[0])*r,a=e=>(d2[1]+d2[3]-e)*r,o=o=>{let s=document.createElement(`canvas`);s.width=s.height=e;let c=s.getContext(`2d`),l=Ev(o?9:4),u=t.width/(n.ost-n.west),d=t.height/(n.nord-n.sued);c.drawImage(t,(d2[0]-n.west)*u,(n.nord-d2[1]-d2[3])*d,d2[2]*u,d2[3]*d,0,0,e,e);let f=(e,t=!0)=>{c.beginPath(),e.forEach(([e,t],n)=>c[n?`lineTo`:`moveTo`](i(e),a(t))),t&&c.closePath()},p=e=>e.map(([e,t])=>n6(e,t)),m=(e,t,n=0)=>{c.save(),n&&(c.filter=`blur(${n*r}px)`),f(e),c.fillStyle=t,c.fill(),c.restore()},h=(e,t,n)=>{f(e,!1),c.lineWidth=t*r,c.lineJoin=c.lineCap=`round`,c.strokeStyle=n,c.stroke()},g=(e,t,n,r,i=40)=>p(Array.from({length:i},(a,o)=>[e+Math.cos(o/i*6.2832)*n,t+Math.sin(o/i*6.2832)*r])),_=o?`#8b8984`:`#bdb09a`,v=o?`#a5a198`:`#cbbfa8`,y=o?`#5b6b3a`:`#66793e`,b=o?`#c3beb2`:`#7d7060`;if(m(p([[-14,62],[66,66],[128,60],[190,40],[205,-30],[196,-78],[130,-76],[10,-72],[-14,-46],[-26,-20],[-26,24]]),b,3),o&&(m([[118,14],[150,8],[330,14],[335,44],[300,66],[160,72],[122,50]],`#cfcabd`,3),m([[120,-20],[240,-40],[300,-90],[260,-160],[140,-150],[120,-90]],`#c9c4b6`,5),h([[128,8],[160,20],[230,14],[320,24]],7,`#ddd9cd`)),h([[-243,131],[-209,85],[-110,-60],[-93,-69],[-71,-72],[-40,-68]],8,v),h([[-71,-72],[-56,-51],[-53,-42],[-46,-20],[-33,-6],[0,-2],[123,5],[160,-8],[195,-21],[255,-31],[350,-18]],o?8:6,v),h([[-60,-72],[-58,-96],[-46,-122],[-22,-146],[-8,-200],[-4,-300]],5,v),m(g(-38,0,17,21),_,1),m(p([[-24,14],[-17,28],[-8,40],[54,38],[78,36],[78,-40],[54,-42],[-8,-40],[-17,-26],[-24,-14]]),_,.6),o)m(g(-40,-26,26,22),`#98958d`,2);else{m(g(-32,-37,13,15),`#6d7f42`,1.5),h(g(-32,-37,14,16).slice(14,38),1.6,`#4a5c2c`),h(g(-32,-37,8,9.5).slice(6,36),1.3,`#b3a98c`);for(let e=0;e<34;e++){let e=l()*6.28,t=5+l()*9,[n,r]=n6(-32+Math.cos(e)*t,-37+Math.sin(e)*t*1.1);c.fillStyle=l()<.6?`rgba(58,74,34,.8)`:`rgba(120,132,70,.7)`,c.beginPath(),c.arc(i(n),a(r),.8+l()*1.6,0,7),c.fill()}}m(g(5,0,13.6,10.6),y),h([...g(5,0,13.6,10.6),g(5,0,13.6,10.6)[0]],.5,`#d6cdb9`);let x=p([[30.5,-14.5],[49.5,-14.5],[52,-12],[52,14],[49.5,16.5],[30.5,16.5],[28,14],[28,-12]]);m(x,y),h([...x,x[0]],.5,`#d6cdb9`),h(p([[28,-1],[52,-1]]),2,v),h(p([[38.2,-14.5],[38.2,16.5]]),2,v),m(g(38.2,-1,6.4,7.6),v);for(let[e,t]of[[31.4,-11],[47,-10],[31.4,11],[47,11]]){m(g(e,t,2.4,1.7),`#6d4a3a`);for(let n=0;n<60;n++){let[n,r]=n6(e+(l()-.5)*4,t+(l()-.5)*2.8);c.fillStyle=[`#b7524a`,`#d9b45a`,`#e6dccb`,`#7f9a4a`][l()*4|0],c.fillRect(i(n),a(r),1.6,1.6)}}if(!o){for(let e of[-46,-40])h(p([[78,e+2],[140,e],[196,e+6]]),.9,`#4d4238`);m(p([[76,-29],[190,-24],[186,32],[128,36],[76,34]]),`#87785f`,2);for(let e=0;e<9;e++)h(p([[80,-26+e*7],[180,-24+e*6]]),.5,`#6b5f4c`)}for(let e=0;e<9e3;e++){let[e,t]=n6(-24+l()*215,-76+l()*138);c.fillStyle=l()<.5?`rgba(255,248,230,.10)`:`rgba(40,30,20,.12)`,c.beginPath(),c.arc(i(e),a(t),.4+l()*2.2,0,7),c.fill()}for(let e=0;e<26;e++){let[e,t]=n6(60+l()*120,-74+l()*130);c.fillStyle=`rgba(50,38,28,.10)`,c.beginPath(),c.ellipse(i(e),a(t),10+l()*34,6+l()*16,l()*3,0,7),c.fill()}let S=new pl(s);return S.colorSpace=pt,S.anisotropy=8,S};return[{von:0,t:o(!1)},{von:1963.5,t:o(!0)}]}var w6=JSON.parse(`[{"id":"karte1908","titel":"Bebauung von 1908 und Bergschäden","jahr":1908,"datum":"Infotafel, Foto vom 5. Januar 2014","foto":"Marion Halft","lizenz":"CC BY-SA 3.0","text":"Rot markiert sind Häuser, die wegen des Bergbaus abgerissen wurden, schwarz die verbliebenen. Die gestrichelte Linie begrenzt das Schadensgebiet.","lizenzUrl":"https://creativecommons.org/licenses/by-sa/3.0/deed.de","datei":"Karte_Bergschaeden_1908.jpg","b":300,"h":363,"commons":"Grube Dr Geier Amalienhöhe Bergschäden Waldalgesheim 1908.jpg","hd":"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Grube_Dr_Geier_Amalienh%C3%B6he_Bergsch%C3%A4den_Waldalgesheim_1908.jpg/1280px-Grube_Dr_Geier_Amalienh%C3%B6he_Bergsch%C3%A4den_Waldalgesheim_1908.jpg","commonsUrl":"https://commons.wikimedia.org/wiki/File:Grube_Dr_Geier_Amalienh%C3%B6he_Bergsch%C3%A4den_Waldalgesheim_1908.jpg","url":"https://commons.wikimedia.org/wiki/File:Grube_Dr_Geier_Amalienh%C3%B6he_Bergsch%C3%A4den_Waldalgesheim_1908.jpg","fundstelle":"Wikimedia Commons","art":"motiv","motiv":"dorf","plan":true},{"id":"ans2","titel":"Alte Schachtanlage Amalienhöhe","jahr":1912,"datum":"um 1912 bis 1915","foto":"unbekannt, Abb. in „Der Anschnitt“","lizenz":"geschützt, nur verlinkt","text":"Eisernes Fördergerüst mit zwei Seilscheiben, Förderbrücke und Maschinenhaus aus Bruchstein. Nach diesen Fotos ist die alte Anlage im Modell gebaut.","url":"https://www.bergbaumuseum.de/fileadmin/forschung/zeitschriften/der-anschnitt/2005/2005-02-03/anschnitt-2-3-2005-torsten-koesling-werksfuersorge-und-arbeiterdisziplinierung.pdf","fundstelle":"Kösling 2005, Abb. 2 und 3","art":"motiv","motiv":"altschacht"},{"id":"ans5","titel":"Verladebrücke am Rhein","jahr":1914,"datum":"um 1914","foto":"unbekannt, Abb. in „Der Anschnitt“","lizenz":"geschützt, nur verlinkt","text":"Seilbahnwagen, Ausleger und Kähne bei Trechtingshausen.","url":"https://www.bergbaumuseum.de/fileadmin/forschung/zeitschriften/der-anschnitt/2005/2005-02-03/anschnitt-2-3-2005-torsten-koesling-werksfuersorge-und-arbeiterdisziplinierung.pdf","fundstelle":"Kösling 2005, Abb. 5","art":"motiv","motiv":"verladung"},{"id":"grundriss","titel":"Grundriss der Tagesanlagen","jahr":1920,"datum":"gezeichnet 2016","foto":"„Agricolax“","lizenz":"CC0","text":"F ist der Förderturm, V der Verbandspavillon. Gezeichnet nach dem Buch von Klaus Klemp (1987).","lizenzUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.de","datei":"Grundriss_Tagesanlagen.jpg","b":500,"h":333,"commons":"Grube Dr Geier - Tagesanlagen.jpg","hd":"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Grube_Dr_Geier_-_Tagesanlagen.jpg/1280px-Grube_Dr_Geier_-_Tagesanlagen.jpg","commonsUrl":"https://commons.wikimedia.org/wiki/File:Grube_Dr_Geier_-_Tagesanlagen.jpg","url":"https://commons.wikimedia.org/wiki/File:Grube_Dr_Geier_-_Tagesanlagen.jpg","fundstelle":"Wikimedia Commons","art":"motiv","motiv":"hof","plan":true},{"id":"gesamt1920","titel":"Gesamtanlage kurz nach der Eröffnung","jahr":1920.5,"datum":"1920","foto":"Susanne Homann, Darmstadt","lizenz":"Gemeinfrei","text":"Die Schauseite von Westen: links die Herberge, in der Mitte das Tor mit den beiden Pavillons, rechts Zechenhaus und Turm. Aufnahme der Darmstädter Fotografin Susanne Homann.","commons":"Grube Dr Geier - Gesamtanlage -090.jpg","hd":"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Grube_Dr_Geier_-_Gesamtanlage_-090.jpg/1280px-Grube_Dr_Geier_-_Gesamtanlage_-090.jpg","b":3843,"h":1756,"commonsUrl":"https://commons.wikimedia.org/wiki/File:Grube_Dr_Geier_-_Gesamtanlage_-090.jpg","url":"https://commons.wikimedia.org/wiki/File:Grube_Dr_Geier_-_Gesamtanlage_-090.jpg","fundstelle":"Wikimedia Commons","art":"berechnet","motiv":"zechenhaus","pose":[-87.7,-71.9,349.6,89.4,0.0,31.5,2.188,0.279,-0.2],"genau":"Auf etwa 3 Meter genau."},{"id":"zechenhaus1920","titel":"Zechenhaus und Förderturm","jahr":1920.5,"datum":"1920","foto":"Susanne Homann, Darmstadt","lizenz":"Gemeinfrei","text":"Links das Zechenhaus mit dem runden Eckturm, rechts der Westbau des Betriebsgebäudes. Der Förderturm ist noch voll verkleidet. Aufnahme von Susanne Homann.","commons":"Grube Dr Geier - Zechenhaus Förderturm -085b.jpg","hd":"https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Grube_Dr_Geier_-_Zechenhaus_F%C3%B6rderturm_-085b.jpg/1280px-Grube_Dr_Geier_-_Zechenhaus_F%C3%B6rderturm_-085b.jpg","b":3848,"h":5056,"commonsUrl":"https://commons.wikimedia.org/wiki/File:Grube_Dr_Geier_-_Zechenhaus_F%C3%B6rderturm_-085b.jpg","url":"https://commons.wikimedia.org/wiki/File:Grube_Dr_Geier_-_Zechenhaus_F%C3%B6rderturm_-085b.jpg","fundstelle":"Wikimedia Commons","art":"berechnet","motiv":"zechenhaus","pose":[-69.2,-100.5,351.3,94.0,0.0,36.4,0.761,0.229,-0.2],"genau":"Auf etwa 3 Meter genau. Die Kamera stand erhöht, etwa 5 Meter über dem heutigen Boden."},{"id":"lwsaal","titel":"Der Saalbau früher","jahr":1925,"datum":"undatiert","foto":"© Heimatfreunde Waldalgesheim / unbekannt","lizenz":"geschützt, nur verlinkt","text":"Eine alte Ansicht des Saalbaus im Magazin auf Seite 27.","url":"https://heimatfreunde-waldalgesheim.de/wp-content/uploads/Magazine/LebendigesWaldalgesheim-Nr10-Einzelseiten.pdf#page=27","fundstelle":"Lebendiges Waldalgesheim Nr. 10, S. 27","art":"motiv","motiv":"saalbau"},{"id":"trecht28","titel":"Trechtingshausen mit Verladestelle","jahr":1928.5,"datum":"Juni 1928","foto":"Hansa-Luftbild (Landesarchiv NRW)","lizenz":"CC BY-SA 4.0","text":"Luftbild über dem Dorf. Links am Ufer ragt die Verladebrücke der Seilbahn über den Rhein.","lizenzUrl":"https://creativecommons.org/licenses/by-sa/4.0/deed.de","commons":"Trechtingshausen 1928 R RW 0261 01672 R 4805x4794 (mini).webp","hd":"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Trechtingshausen_1928_R_RW_0261_01672_R_4805x4794_%28mini%29.webp/1280px-Trechtingshausen_1928_R_RW_0261_01672_R_4805x4794_%28mini%29.webp","b":1534,"h":1024,"commonsUrl":"https://commons.wikimedia.org/wiki/File:Trechtingshausen_1928_R_RW_0261_01672_R_4805x4794_(mini).webp","url":"https://commons.wikimedia.org/wiki/File:Trechtingshausen_1928_R_RW_0261_01672_R_4805x4794_(mini).webp","fundstelle":"Wikimedia Commons","art":"motiv","motiv":"verladung"},{"id":"luft31a","titel":"Luftbild von Südwesten","jahr":1931,"datum":"1931","foto":"Landesarchiv NRW, Abt. Rheinland","lizenz":"CC BY-SA 4.0","text":"Die Zeche elf Jahre nach der Eröffnung: heller, verkleideter Förderturm mit Schweifhelm, Schieferdächer mit Gauben, davor Gärten und ein Gewächshaus. Ganz rechts die Seilbahnstation.","lizenzUrl":"https://creativecommons.org/licenses/by-sa/4.0/deed.de","datei":"Luftbild_1931_von_Suedwesten.jpg","b":550,"h":443,"url":"https://www.regionalgeschichte.net/mittelrhein/waldalgesheim/kulturdenkmaeler/grube-amalienhoehedr-geier.html","fundstelle":"regionalgeschichte.net (IGL)","pose":[-122.0,-370.6,452.9,31.3,-11.7,36.5,1.242],"art":"berechnet","genau":"Flughöhe rund 453 m ü. NHN, etwa 100 m über der Zeche. Abweichung der Kontrollpunkte 1 bis 6 Bildpunkte."},{"id":"luft31b","titel":"Luftbild vom Dorf zur Zeche","jahr":1931,"datum":"1931","foto":"Landesarchiv NRW, Abt. Rheinland","lizenz":"CC BY-SA 4.0","text":"Vorne das schrumpfende alte Dorf mit den ersten Weihern, oben auf dem Stöckert die Zeche, rechts daneben die große Halde.","lizenzUrl":"https://creativecommons.org/licenses/by-sa/4.0/deed.de","datei":"Luftbild_1931_vom_Dorf.jpg","b":300,"h":242,"url":"https://www.regionalgeschichte.net/mittelrhein/waldalgesheim/kulturdenkmaeler/grube-amalienhoehedr-geier.html","fundstelle":"regionalgeschichte.net (IGL)","pose":[127.9,-889.7,352.7,356.5,2.0,36.7,1.24],"art":"berechnet","genau":"Standpunkt über Berge und Halde bestimmt, auf etwa 30 Meter genau."},{"id":"luft60","titel":"Luftbild der 1960er-Jahre","jahr":1966,"datum":"1960er-Jahre","foto":"© Heimatfreunde Waldalgesheim / unbekannt","lizenz":"geschützt, nur verlinkt","text":"Der Drehrohrofen läuft, zwei Kamine rauchen. Bänder führen von den vier Betonsilos schräg zum Ofenturm. Das Original steht im Magazin auf Seite 26.","url":"https://heimatfreunde-waldalgesheim.de/wp-content/uploads/Magazine/LebendigesWaldalgesheim-Nr10-Einzelseiten.pdf#page=26","fundstelle":"Lebendiges Waldalgesheim Nr. 10, S. 26","pose":[-298.3,130.7,528.6,114.4,-22.4,24.1,1.476],"art":"berechnet","genau":"Flughöhe rund 529 m ü. NHN. Abweichung der Kontrollpunkte meist 1 bis 6 Bildpunkte, bei zwei von 14 Punkten 9 und 14."},{"id":"geier2","titel":"Herberge und Saalbau mit Brunnen","jahr":2006.2,"datum":"Februar 2006","foto":"Peter Weller","lizenz":"CC BY-SA 3.0","text":"Das trockene Brunnenbecken im Ehrenhof, dahinter Herberge und Saalbau.","lizenzUrl":"https://creativecommons.org/licenses/by-sa/3.0/deed.de","datei":"2006_Herberge_Saalbau_Brunnen.jpg","b":300,"h":200,"commons":"Grube Dr. Geier 2.JPG","hd":"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Grube_Dr._Geier_2.JPG/1280px-Grube_Dr._Geier_2.JPG","commonsUrl":"https://commons.wikimedia.org/wiki/File:Grube_Dr._Geier_2.JPG","url":"https://commons.wikimedia.org/wiki/File:Grube_Dr._Geier_2.JPG","fundstelle":"Wikimedia Commons","pose":[44.0,-78.0,348.9,337.0,1.6,47.0,1.501,0.0,0.5],"art":"berechnet","genau":"Auf etwa 3 Meter genau."},{"id":"geier3","titel":"Maschinenhaus, Turm und Betriebsgebäude","jahr":2006.2,"datum":"Februar 2006","foto":"Peter Weller","lizenz":"CC BY-SA 3.0","text":"Der Turm noch mit Helm, darunter das offene Stahlgerüst.","lizenzUrl":"https://creativecommons.org/licenses/by-sa/3.0/deed.de","datei":"2006_Maschinenhaus_Turm.jpg","b":300,"h":200,"commons":"Grube Dr. Geier 3.JPG","hd":"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Grube_Dr._Geier_3.JPG/1280px-Grube_Dr._Geier_3.JPG","commonsUrl":"https://commons.wikimedia.org/wiki/File:Grube_Dr._Geier_3.JPG","url":"https://commons.wikimedia.org/wiki/File:Grube_Dr._Geier_3.JPG","fundstelle":"Wikimedia Commons","pose":[16.4,-30.4,349.7,148.6,7.9,44.3,1.501,0.0,-1.5],"art":"berechnet","genau":"Auf etwa 3 Meter genau."},{"id":"geier1","titel":"Einfahrt zur Zeche","jahr":2006.2,"datum":"März 2006","foto":"Peter Weller","lizenz":"CC BY-SA 3.0","text":"Zwischen den beiden Pavillons geht es in den Ehrenhof. Rechts das Zechenhaus, dahinter der Turm mit Helm.","lizenzUrl":"https://creativecommons.org/licenses/by-sa/3.0/deed.de","commons":"Grube Dr. Geier 1.JPG","hd":"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Grube_Dr._Geier_1.JPG/1280px-Grube_Dr._Geier_1.JPG","b":3008,"h":2000,"commonsUrl":"https://commons.wikimedia.org/wiki/File:Grube_Dr._Geier_1.JPG","url":"https://commons.wikimedia.org/wiki/File:Grube_Dr._Geier_1.JPG","fundstelle":"Wikimedia Commons","art":"berechnet","motiv":"pfoertner","pose":[-52.4,-55.1,348.3,115.9,6.3,36.8,1.504,0.0,0.1],"genau":"Auf etwa 2 Meter genau."},{"id":"geier4","titel":"Erzsilo und Förderturm","jahr":2006.2,"datum":"Februar 2006","foto":"Peter Weller","lizenz":"CC BY-SA 3.0","text":"Das Ostende des Silos im Schnee, dahinter der Turm, noch mit Helm.","lizenzUrl":"https://creativecommons.org/licenses/by-sa/3.0/deed.de","commons":"Grube Dr. Geier 4.JPG","hd":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Grube_Dr._Geier_4.JPG/1280px-Grube_Dr._Geier_4.JPG","b":3008,"h":2000,"commonsUrl":"https://commons.wikimedia.org/wiki/File:Grube_Dr._Geier_4.JPG","url":"https://commons.wikimedia.org/wiki/File:Grube_Dr._Geier_4.JPG","fundstelle":"Wikimedia Commons","art":"berechnet","motiv":"silo","pose":[143.8,-82.1,347.1,229.6,11.0,50.4,1.504,0.0,0.3],"genau":"Auf etwa 2 Meter genau."},{"id":"amalien07","titel":"Amalienhöhe über dem Dorf","jahr":2007.2,"datum":"5. März 2007","foto":"Markus Braun","lizenz":"Gemeinfrei","text":"Die Zeche als Landmarke über Waldalgesheim, mit Regenbogen.","commons":"Amalienhöhe01.jpg","hd":"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Amalienh%C3%B6he01.jpg/1280px-Amalienh%C3%B6he01.jpg","b":2048,"h":1536,"commonsUrl":"https://commons.wikimedia.org/wiki/File:Amalienh%C3%B6he01.jpg","url":"https://commons.wikimedia.org/wiki/File:Amalienh%C3%B6he01.jpg","fundstelle":"Wikimedia Commons","art":"berechnet","pose":[-720,-660,291.2,59.15,8.82,29.33,1.333,0.0,-0.5],"motiv":"turm","genau":"Vom Feld im Südwesten aufgenommen, Standpunkt auf etwa 50 Meter genau. Der Regenbogen half beim Rechnen: Sein Radius am Himmel beträgt immer rund 42 Grad, daraus ergeben sich Brennweite und Blickrichtung."},{"id":"vorder11","titel":"Turm, Silo und Betriebsgebäude vom Hof","jahr":2011.7,"datum":"7. September 2011","foto":"„Sturnus Canus“","lizenz":"CC BY-SA 3.0","text":"Links das Maschinenhaus, rechts das Betriebsgebäude. Sieben Monate später verschwanden Helm und Feuerschale.","lizenzUrl":"https://creativecommons.org/licenses/by-sa/3.0/deed.de","commons":"Grube Amalienhöhe 2011.jpg","hd":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Grube_Amalienh%C3%B6he_2011.jpg/1280px-Grube_Amalienh%C3%B6he_2011.jpg","b":4752,"h":3168,"commonsUrl":"https://commons.wikimedia.org/wiki/File:Grube_Amalienh%C3%B6he_2011.jpg","url":"https://commons.wikimedia.org/wiki/File:Grube_Amalienh%C3%B6he_2011.jpg","fundstelle":"Wikimedia Commons","art":"berechnet","motiv":"silo","pose":[31.2,-88.6,347.3,132.0,29.3,72.6,1.501,0.0,-1.4],"genau":"Auf etwa 2 Meter genau."},{"id":"verlade12","titel":"Verladestelle und Förderband heute","jahr":2012.3,"datum":"28. April 2012","foto":"Marion Halft","lizenz":"CC BY-SA 3.0","text":"An der Stelle der Erzverladung arbeitet heute das Hartsteinwerk Trechtingshausen.","lizenzUrl":"https://creativecommons.org/licenses/by-sa/3.0/deed.de","commons":"2012 Trechtingshausen Verladestation Förderband Hartsteinwerk.JPG","hd":"https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/2012_Trechtingshausen_Verladestation_F%C3%B6rderband_Hartsteinwerk.JPG/1280px-2012_Trechtingshausen_Verladestation_F%C3%B6rderband_Hartsteinwerk.JPG","b":3888,"h":2592,"commonsUrl":"https://commons.wikimedia.org/wiki/File:2012_Trechtingshausen_Verladestation_F%C3%B6rderband_Hartsteinwerk.JPG","url":"https://commons.wikimedia.org/wiki/File:2012_Trechtingshausen_Verladestation_F%C3%B6rderband_Hartsteinwerk.JPG","fundstelle":"Wikimedia Commons","pose":[-372.2,6624.2,0.0,125.0,2.0,45.0,1.5],"art":"gps","genau":"Standort aus den Koordinaten der Bilddatei. Die Blickrichtung ist geschätzt."},{"id":"saalbau12","titel":"Saalbau","jahr":2012.4,"datum":"13. Mai 2012","foto":"Alexander Hoernigk","lizenz":"CC BY 3.0","text":"Die Hofseite des Saalbaus mit Freitreppe, Altan und den hohen Rundbogenfenstern.","lizenzUrl":"https://creativecommons.org/licenses/by/3.0/deed.de","datei":"2012_Saalbau.jpg","b":300,"h":196,"commons":"Waldalgesheim Grube Amalienhöhe 2012-05-13 19.22.10.jpg","hd":"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Waldalgesheim_Grube_Amalienh%C3%B6he_2012-05-13_19.22.10.jpg/1280px-Waldalgesheim_Grube_Amalienh%C3%B6he_2012-05-13_19.22.10.jpg","commonsUrl":"https://commons.wikimedia.org/wiki/File:Waldalgesheim_Grube_Amalienh%C3%B6he_2012-05-13_19.22.10.jpg","url":"https://commons.wikimedia.org/wiki/File:Waldalgesheim_Grube_Amalienh%C3%B6he_2012-05-13_19.22.10.jpg","fundstelle":"Wikimedia Commons","pose":[19.0,-49.8,349.4,27.8,0.0,47.1,1.531,0.201,-1.5],"art":"berechnet","genau":"Auf etwa 2 Meter genau."},{"id":"zechenhaus12","titel":"Zechenhaus mit Förderturm","jahr":2012.4,"datum":"13. Mai 2012","foto":"Alexander Hoernigk","lizenz":"CC BY 3.0","text":"Das renovierte Zechenhaus, dahinter der Förderturm. Den Helm hatte er wenige Wochen zuvor verloren.","lizenzUrl":"https://creativecommons.org/licenses/by/3.0/deed.de","datei":"2012_Zechenhaus.jpg","b":300,"h":199,"commons":"Waldalgesheim Grube Amalienhöhe 2012-05-13 19.29.51.jpg","hd":"https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Waldalgesheim_Grube_Amalienh%C3%B6he_2012-05-13_19.29.51.jpg/1280px-Waldalgesheim_Grube_Amalienh%C3%B6he_2012-05-13_19.29.51.jpg","commonsUrl":"https://commons.wikimedia.org/wiki/File:Waldalgesheim_Grube_Amalienh%C3%B6he_2012-05-13_19.29.51.jpg","url":"https://commons.wikimedia.org/wiki/File:Waldalgesheim_Grube_Amalienh%C3%B6he_2012-05-13_19.29.51.jpg","fundstelle":"Wikimedia Commons","pose":[-19.4,-66.5,350.1,129.2,0.0,36.4,1.508,0.247,0.8],"art":"berechnet","genau":"Auf etwa 3 Meter genau."},{"id":"pfoertner12","titel":"Torpavillon und Herberge","jahr":2012.4,"datum":"13. Mai 2012","foto":"Alexander Hoernigk","lizenz":"CC BY 3.0","text":"Blick durch das Tor. Vorn der achteckige Verbandspavillon, dahinter die Herberge.","lizenzUrl":"https://creativecommons.org/licenses/by/3.0/deed.de","datei":"2012_Pavillon_Herberge.jpg","b":300,"h":199,"commons":"Waldalgesheim Grube Amalienhöhe 2012-05-13 19.28.53.jpg","hd":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Waldalgesheim_Grube_Amalienh%C3%B6he_2012-05-13_19.28.53.jpg/1280px-Waldalgesheim_Grube_Amalienh%C3%B6he_2012-05-13_19.28.53.jpg","commonsUrl":"https://commons.wikimedia.org/wiki/File:Waldalgesheim_Grube_Amalienh%C3%B6he_2012-05-13_19.28.53.jpg","url":"https://commons.wikimedia.org/wiki/File:Waldalgesheim_Grube_Amalienh%C3%B6he_2012-05-13_19.28.53.jpg","fundstelle":"Wikimedia Commons","pose":[-38.5,-81.5,348.3,43.1,0.0,20.0,1.508,0.378,-0.4],"art":"berechnet","genau":"Mit Teleobjektiv aufgenommen, Standpunkt auf etwa 3 Meter genau."},{"id":"betrieb12","titel":"Maschinenhaus, Silo, Turm und Betriebsgebäude","jahr":2012.4,"datum":"13. Mai 2012","foto":"Alexander Hoernigk","lizenz":"CC BY-SA 4.0","text":"Die Südostecke des Ehrenhofs, anderthalb Jahre vor dem Fall des Turms.","lizenzUrl":"https://creativecommons.org/licenses/by-sa/4.0/deed.de","datei":"2012_Betriebsgebaeude_Turm.jpg","b":300,"h":217,"commons":"Grube Amalienhöhe Erzsilo und Förderturm 2012 05 13 19 17 19.JPG","hd":"https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Grube_Amalienh%C3%B6he_Erzsilo_und_F%C3%B6rderturm_2012_05_13_19_17_19.JPG/1280px-Grube_Amalienh%C3%B6he_Erzsilo_und_F%C3%B6rderturm_2012_05_13_19_17_19.JPG","commonsUrl":"https://commons.wikimedia.org/wiki/File:Grube_Amalienh%C3%B6he_Erzsilo_und_F%C3%B6rderturm_2012_05_13_19_17_19.JPG","url":"https://commons.wikimedia.org/wiki/File:Grube_Amalienh%C3%B6he_Erzsilo_und_F%C3%B6rderturm_2012_05_13_19_17_19.JPG","fundstelle":"Wikimedia Commons","pose":[18.5,-75.0,347.5,136.5,0.0,49.2,1.382,0.341,-0.3],"art":"berechnet","genau":"Auf etwa 2 Meter genau. Die GPS-Angabe auf Commons liegt rund 10 Meter daneben."},{"id":"turm12","titel":"Förderturm, Nahaufnahme","jahr":2012.4,"datum":"13. Mai 2012","foto":"Alexander Hoernigk","lizenz":"CC BY 3.0","text":"Das rostende Stahlgerüst mit dem Wasserbehälter.","lizenzUrl":"https://creativecommons.org/licenses/by/3.0/deed.de","commons":"Waldalgesheim Grube Amalienhöhe 2012-05-13 19.19.59.jpg","hd":"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Waldalgesheim_Grube_Amalienh%C3%B6he_2012-05-13_19.19.59.jpg/1280px-Waldalgesheim_Grube_Amalienh%C3%B6he_2012-05-13_19.19.59.jpg","b":3159,"h":4769,"commonsUrl":"https://commons.wikimedia.org/wiki/File:Waldalgesheim_Grube_Amalienh%C3%B6he_2012-05-13_19.19.59.jpg","url":"https://commons.wikimedia.org/wiki/File:Waldalgesheim_Grube_Amalienh%C3%B6he_2012-05-13_19.19.59.jpg","fundstelle":"Wikimedia Commons","art":"berechnet","motiv":"turm","pose":[20.8,-72.6,348.1,134.4,24.9,27.2,0.663,0.0,0.4],"genau":"Auf etwa 2 Meter genau."},{"id":"hof12","titel":"Turm und Silo aus dem Tal","jahr":2012.4,"datum":"13. Mai 2012","foto":"Alexander Hoernigk","lizenz":"CC BY 3.0","text":"Blick von Süden im Abendlicht. Der Turm überragt den Wald.","lizenzUrl":"https://creativecommons.org/licenses/by/3.0/deed.de","commons":"Waldalgesheim Grube Amalienhöhe 2012-05-13 19.54.29.jpg","hd":"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Waldalgesheim_Grube_Amalienh%C3%B6he_2012-05-13_19.54.29.jpg/1280px-Waldalgesheim_Grube_Amalienh%C3%B6he_2012-05-13_19.54.29.jpg","b":3482,"h":2735,"commonsUrl":"https://commons.wikimedia.org/wiki/File:Waldalgesheim_Grube_Amalienh%C3%B6he_2012-05-13_19.54.29.jpg","url":"https://commons.wikimedia.org/wiki/File:Waldalgesheim_Grube_Amalienh%C3%B6he_2012-05-13_19.54.29.jpg","fundstelle":"Wikimedia Commons","art":"berechnet","motiv":"turm","pose":[10,-730,288.9,5.23,5.81,17.58,1.274,0.0,-0.5],"genau":"Vom Ortsrand im Süden aufgenommen, Standpunkt auf etwa 30 Meter genau."},{"id":"denkmal12","titel":"Denkmal für die Seilbahn","jahr":2012.4,"datum":"8. Juni 2012","foto":"Marion Halft","lizenz":"CC BY-SA 3.0","text":"Ein Wagen der Seilbahn als Blumenkasten. In Trechtingshausen erinnert er an die Bahn von 1912.","lizenzUrl":"https://creativecommons.org/licenses/by-sa/3.0/deed.de","commons":"Trechtingshausen Ehemalige Seilbahn Grube Amalienhöhe.JPG","hd":"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Trechtingshausen_Ehemalige_Seilbahn_Grube_Amalienh%C3%B6he.JPG/1280px-Trechtingshausen_Ehemalige_Seilbahn_Grube_Amalienh%C3%B6he.JPG","b":3648,"h":2736,"commonsUrl":"https://commons.wikimedia.org/wiki/File:Trechtingshausen_Ehemalige_Seilbahn_Grube_Amalienh%C3%B6he.JPG","url":"https://commons.wikimedia.org/wiki/File:Trechtingshausen_Ehemalige_Seilbahn_Grube_Amalienh%C3%B6he.JPG","fundstelle":"Wikimedia Commons","art":"motiv","motiv":"verladung"},{"id":"bingerloch12","titel":"Mundloch des Bingerlochstollens","jahr":2012.4,"datum":"2. Juni 2012","foto":"Marion Halft","lizenz":"CC BY-SA 3.0","text":"Der Stollen der Nachbargrube Elisenhöhe wurde 1894 begonnen.","lizenzUrl":"https://creativecommons.org/licenses/by-sa/3.0/deed.de","commons":"Bingerlochstollen Elisenstollen Mundloch.JPG","hd":"https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Bingerlochstollen_Elisenstollen_Mundloch.JPG/1280px-Bingerlochstollen_Elisenstollen_Mundloch.JPG","b":3616,"h":2700,"commonsUrl":"https://commons.wikimedia.org/wiki/File:Bingerlochstollen_Elisenstollen_Mundloch.JPG","url":"https://commons.wikimedia.org/wiki/File:Bingerlochstollen_Elisenstollen_Mundloch.JPG","fundstelle":"Wikimedia Commons","art":"motiv","motiv":"rheinstollen"},{"id":"turm13","titel":"Turm, Betriebsgebäude und Silo","jahr":2013.13,"datum":"18. Februar 2013","foto":"Marion Halft","lizenz":"CC BY-SA 3.0","text":"Im selben Monat wurde der Abriss des Turms beschlossen.","lizenzUrl":"https://creativecommons.org/licenses/by-sa/3.0/deed.de","commons":"Grube Amalienhöhe Dr Geier Förderturm Betriebsgebäude Silo.jpg","hd":"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Grube_Amalienh%C3%B6he_Dr_Geier_F%C3%B6rderturm_Betriebsgeb%C3%A4ude_Silo.jpg/1280px-Grube_Amalienh%C3%B6he_Dr_Geier_F%C3%B6rderturm_Betriebsgeb%C3%A4ude_Silo.jpg","b":3856,"h":2572,"commonsUrl":"https://commons.wikimedia.org/wiki/File:Grube_Amalienh%C3%B6he_Dr_Geier_F%C3%B6rderturm_Betriebsgeb%C3%A4ude_Silo.jpg","url":"https://commons.wikimedia.org/wiki/File:Grube_Amalienh%C3%B6he_Dr_Geier_F%C3%B6rderturm_Betriebsgeb%C3%A4ude_Silo.jpg","fundstelle":"Wikimedia Commons","art":"berechnet","motiv":"turm","pose":[100,-800,289.9,357.27,6.56,6.27,1.499,0.0,-0.2],"genau":"Mit Teleobjektiv vom Ortsrand im Süden aufgenommen. Die Richtung ist sicher, die Entfernung auf etwa 50 Meter genau."},{"id":"turm13b","titel":"Förderturm und Erzbunker","jahr":2013.17,"datum":"2. März 2013","foto":"Marion Halft","lizenz":"CC BY-SA 3.0","text":"Der Turm ohne Helm und Feuerschale.","lizenzUrl":"https://creativecommons.org/licenses/by-sa/3.0/deed.de","commons":"Grube Amalienhöhe Dr Geier Förderturm Erzbunker (1).jpg","hd":"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Grube_Amalienh%C3%B6he_Dr_Geier_F%C3%B6rderturm_Erzbunker_%281%29.jpg/1280px-Grube_Amalienh%C3%B6he_Dr_Geier_F%C3%B6rderturm_Erzbunker_%281%29.jpg","b":3349,"h":2167,"commonsUrl":"https://commons.wikimedia.org/wiki/File:Grube_Amalienh%C3%B6he_Dr_Geier_F%C3%B6rderturm_Erzbunker_(1).jpg","url":"https://commons.wikimedia.org/wiki/File:Grube_Amalienh%C3%B6he_Dr_Geier_F%C3%B6rderturm_Erzbunker_(1).jpg","fundstelle":"Wikimedia Commons","art":"berechnet","motiv":"silo","pose":[-570,-480,297.9,60.52,6.02,3.92,1.546,0.0,0.2],"genau":"Mit Teleobjektiv von Südwesten aufgenommen, Standpunkt auf etwa 30 Meter genau."},{"id":"turm13c","titel":"Förderturm und Erzbunker, zweite Ansicht","jahr":2013.17,"datum":"2. März 2013","foto":"Marion Halft","lizenz":"CC BY-SA 3.0","text":"Zweite Aufnahme vom selben Tag.","lizenzUrl":"https://creativecommons.org/licenses/by-sa/3.0/deed.de","commons":"Grube Amalienhöhe Dr Geier Förderturm Erzbunker (2).jpg","hd":"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Grube_Amalienh%C3%B6he_Dr_Geier_F%C3%B6rderturm_Erzbunker_%282%29.jpg/1280px-Grube_Amalienh%C3%B6he_Dr_Geier_F%C3%B6rderturm_Erzbunker_%282%29.jpg","b":3748,"h":2468,"commonsUrl":"https://commons.wikimedia.org/wiki/File:Grube_Amalienh%C3%B6he_Dr_Geier_F%C3%B6rderturm_Erzbunker_(2).jpg","url":"https://commons.wikimedia.org/wiki/File:Grube_Amalienh%C3%B6he_Dr_Geier_F%C3%B6rderturm_Erzbunker_(2).jpg","fundstelle":"Wikimedia Commons","art":"berechnet","motiv":"silo","pose":[290,-720,280.9,339.67,7.55,7.74,1.518,0.0,0.6],"genau":"Mit Teleobjektiv vom Ortsrand im Süden aufgenommen. Die Richtung ist sicher, die Entfernung auf etwa 30 Meter genau."},{"id":"silo13","titel":"Erzsilo mit Förderturm","jahr":2013.7,"datum":"28. September 2013","foto":"„Agricolax“","lizenz":"CC BY-SA 4.0","text":"Das Ostende des Silos aus rohem Beton. Unter dem Bogen setzte früher das Dach der Seilbahnstation an.","lizenzUrl":"https://creativecommons.org/licenses/by-sa/4.0/deed.de","datei":"2013_Erzsilo_Turm.jpg","b":300,"h":200,"commons":"Grube Dr Geier - Erzlager und Förderturm - 2013.jpg","hd":"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Grube_Dr_Geier_-_Erzlager_und_F%C3%B6rderturm_-_2013.jpg/1280px-Grube_Dr_Geier_-_Erzlager_und_F%C3%B6rderturm_-_2013.jpg","commonsUrl":"https://commons.wikimedia.org/wiki/File:Grube_Dr_Geier_-_Erzlager_und_F%C3%B6rderturm_-_2013.jpg","url":"https://commons.wikimedia.org/wiki/File:Grube_Dr_Geier_-_Erzlager_und_F%C3%B6rderturm_-_2013.jpg","fundstelle":"Wikimedia Commons","pose":[148.4,-137.4,344.9,297.2,19.5,42.4,1.501,0.0,1.1],"art":"berechnet","genau":"Auf etwa 3 Meter genau."},{"id":"schalt13","titel":"Schaltanlage der Schachtsignale","jahr":2013.7,"datum":"28. September 2013","foto":"„Agricolax“","lizenz":"CC BY-SA 4.0","text":"Hier verständigten sich der Fördermaschinist und der Anschläger am Schacht. Im unteren Teil sitzen drei verschiedene Signalschalter.","lizenzUrl":"https://creativecommons.org/licenses/by-sa/4.0/deed.de","commons":"Grube Dr Geier - Schaltanlage Förderturm - 2013.jpg","hd":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Grube_Dr_Geier_-_Schaltanlage_F%C3%B6rderturm_-_2013.jpg/1280px-Grube_Dr_Geier_-_Schaltanlage_F%C3%B6rderturm_-_2013.jpg","b":2684,"h":2747,"commonsUrl":"https://commons.wikimedia.org/wiki/File:Grube_Dr_Geier_-_Schaltanlage_F%C3%B6rderturm_-_2013.jpg","url":"https://commons.wikimedia.org/wiki/File:Grube_Dr_Geier_-_Schaltanlage_F%C3%B6rderturm_-_2013.jpg","fundstelle":"Wikimedia Commons","art":"motiv","motiv":"turm"},{"id":"signal13","titel":"Signalglocken am Straubenschacht","jahr":2013.7,"datum":"28. September 2013","foto":"„Agricolax“","lizenz":"CC BY-SA 4.0","text":"Elektrische Glocken im Erdgeschoss des Förderturms, an der Ostwand.","lizenzUrl":"https://creativecommons.org/licenses/by-sa/4.0/deed.de","commons":"Grube Dr Geier - Signalanlage Förderturm - 2013.jpg","hd":"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Grube_Dr_Geier_-_Signalanlage_F%C3%B6rderturm_-_2013.jpg/1280px-Grube_Dr_Geier_-_Signalanlage_F%C3%B6rderturm_-_2013.jpg","b":4512,"h":2538,"commonsUrl":"https://commons.wikimedia.org/wiki/File:Grube_Dr_Geier_-_Signalanlage_F%C3%B6rderturm_-_2013.jpg","url":"https://commons.wikimedia.org/wiki/File:Grube_Dr_Geier_-_Signalanlage_F%C3%B6rderturm_-_2013.jpg","fundstelle":"Wikimedia Commons","art":"motiv","motiv":"turm"},{"id":"nsg","titel":"Naturschutzgebiet unter der Zeche","jahr":2014,"datum":"um 2014","foto":"Marion Halft","lizenz":"CC BY-SA 4.0","text":"Der alte Ortskern wurde aufgegeben, 2003 kaufte die Gemeinde das Gelände. Heute steht es unter Naturschutz.","lizenzUrl":"https://creativecommons.org/licenses/by-sa/4.0/deed.de","datei":"Naturschutzgebiet_Waldalgesheim.jpg","b":550,"h":367,"url":"https://www.regionalgeschichte.net/mittelrhein/waldalgesheim.html","fundstelle":"regionalgeschichte.net (IGL)","art":"motiv","motiv":"bruch"},{"id":"silo14","titel":"Silo nach dem Fall des Turms","jahr":2014.02,"datum":"5. Januar 2014","foto":"Marion Halft","lizenz":"CC BY-SA 3.0","text":"Zwei Wochen nach dem Abriss: Der stürzende Turm hat das Dach durchschlagen, die Wände stehen noch.","lizenzUrl":"https://creativecommons.org/licenses/by-sa/3.0/deed.de","commons":"Grube Amalienhöhe Dr Geier Erzbunker (1).jpg","hd":"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Grube_Amalienh%C3%B6he_Dr_Geier_Erzbunker_%281%29.jpg/1280px-Grube_Amalienh%C3%B6he_Dr_Geier_Erzbunker_%281%29.jpg","b":3198,"h":2000,"commonsUrl":"https://commons.wikimedia.org/wiki/File:Grube_Amalienh%C3%B6he_Dr_Geier_Erzbunker_(1).jpg","url":"https://commons.wikimedia.org/wiki/File:Grube_Amalienh%C3%B6he_Dr_Geier_Erzbunker_(1).jpg","fundstelle":"Wikimedia Commons","art":"berechnet","motiv":"silo","pose":[110,-810,289.3,356.37,5.86,3.48,1.598,0.0,-0.2],"genau":"Mit Teleobjektiv vom Ortsrand im Süden aufgenommen. Die Richtung ist sicher, die Entfernung auf etwa 50 Meter genau."},{"id":"silo14b","titel":"Silo nach dem Fall des Turms, zweite Ansicht","jahr":2014.02,"datum":"5. Januar 2014","foto":"Marion Halft","lizenz":"CC BY-SA 3.0","text":"Zweite Aufnahme vom selben Tag.","lizenzUrl":"https://creativecommons.org/licenses/by-sa/3.0/deed.de","commons":"Grube Amalienhöhe Dr Geier Erzbunker (2).jpg","hd":"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Grube_Amalienh%C3%B6he_Dr_Geier_Erzbunker_%282%29.jpg/1280px-Grube_Amalienh%C3%B6he_Dr_Geier_Erzbunker_%282%29.jpg","b":3796,"h":2468,"commonsUrl":"https://commons.wikimedia.org/wiki/File:Grube_Amalienh%C3%B6he_Dr_Geier_Erzbunker_(2).jpg","url":"https://commons.wikimedia.org/wiki/File:Grube_Amalienh%C3%B6he_Dr_Geier_Erzbunker_(2).jpg","fundstelle":"Wikimedia Commons","art":"berechnet","motiv":"silo","pose":[280,-680,280.5,339.19,8.23,8.16,1.538,0.0,1.9],"genau":"Mit Teleobjektiv vom Ortsrand im Süden aufgenommen. Die Richtung ist sicher, die Entfernung auf etwa 40 Meter genau."},{"id":"bruch14","titel":"Bruchgelände","jahr":2014.02,"datum":"5. Januar 2014","foto":"Marion Halft","lizenz":"CC BY-SA 3.0","text":"Wo das alte Dorf stand, liegen heute Weiher und Wald.","lizenzUrl":"https://creativecommons.org/licenses/by-sa/3.0/deed.de","commons":"Grube Amalienhöhe Bruchgelände Waldalgesheim.jpg","hd":"https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Grube_Amalienh%C3%B6he_Bruchgel%C3%A4nde_Waldalgesheim.jpg/1280px-Grube_Amalienh%C3%B6he_Bruchgel%C3%A4nde_Waldalgesheim.jpg","b":5184,"h":3456,"commonsUrl":"https://commons.wikimedia.org/wiki/File:Grube_Amalienh%C3%B6he_Bruchgel%C3%A4nde_Waldalgesheim.jpg","url":"https://commons.wikimedia.org/wiki/File:Grube_Amalienh%C3%B6he_Bruchgel%C3%A4nde_Waldalgesheim.jpg","fundstelle":"Wikimedia Commons","pose":[-234.7,-519.6,0.0,75.0,-3.0,45.0,1.5],"art":"gps","genau":"Standort aus den Koordinaten der Bilddatei. Die Blickrichtung ist geschätzt."},{"id":"schlamm14","titel":"Warnung am Schlammteich","jahr":2014.02,"datum":"5. Januar 2014","foto":"Marion Halft","lizenz":"CC BY-SA 3.0","text":"Das Schild warnt vor dem Absetzteich im Bruchgelände.","lizenzUrl":"https://creativecommons.org/licenses/by-sa/3.0/deed.de","commons":"Grube Doktor Geier Amalienhöhe Mannesmann Schlammteich Bruchteich Waldalgesheim.JPG","hd":"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Grube_Doktor_Geier_Amalienh%C3%B6he_Mannesmann_Schlammteich_Bruchteich_Waldalgesheim.JPG/1280px-Grube_Doktor_Geier_Amalienh%C3%B6he_Mannesmann_Schlammteich_Bruchteich_Waldalgesheim.JPG","b":2250,"h":1500,"commonsUrl":"https://commons.wikimedia.org/wiki/File:Grube_Doktor_Geier_Amalienh%C3%B6he_Mannesmann_Schlammteich_Bruchteich_Waldalgesheim.JPG","url":"https://commons.wikimedia.org/wiki/File:Grube_Doktor_Geier_Amalienh%C3%B6he_Mannesmann_Schlammteich_Bruchteich_Waldalgesheim.JPG","fundstelle":"Wikimedia Commons","pose":[98.0,-687.3,0.0,10.0,-2.0,45.0,1.5],"art":"gps","genau":"Standort aus den Koordinaten der Bilddatei. Die Blickrichtung ist geschätzt."}]`);function T6(e,{bis:t=!1,instanz:n=!1}={}){let r=e.onBeforeCompile;return e.onBeforeCompile=(i,a)=>{r?.call(e,i,a),i.uniforms.uJahr=gy,i.vertexShader=i.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uJahr; attribute float aVon;${t?`attribute float aBis;`:``}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
float da_ = smoothstep(aVon - .01, aVon + 2., uJahr)${t?`* (1. - smoothstep(aBis - 2., aBis, uJahr))`:``}; ${n?`transformed *= da_;`:`if (da_ < .5) transformed = vec3(0., 0., -9999.);`}`)},e.customProgramCacheKey=()=>`zeit${t}${n}`,e}function E6(e,t,n){return e.customDepthMaterial=T6(new lf({depthPacking:3201,side:2,...n&&{map:n,alphaTest:.4}}),t),n&&(e.customDepthMaterial.customProgramCacheKey=()=>`laubtiefe`),e}var eb=(e,t,n,r={})=>{let i=new ho;i.setAttribute(`position`,new Ta(e,3)),i.setAttribute(`color`,new Ta(t,3,!0));for(let e in r)i.setAttribute(e,new Ta(r[e],1));i.computeVertexNormals();let a=new dc(i,n);return a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,a},tb=[[122,62,46],[138,74,54],[104,56,44],[84,84,88],[96,70,58],[70,72,78]],nb=[[222,214,196],[208,196,172],[232,228,218],[196,184,162],[214,204,190],[186,170,148]];function rb(e=1){let t=Sv.flaechen.filter(e=>e.s===`wood`||e.s===`forest`).map(e=>{let t=e.r.map(e=>e[0]),n=e.r.map(e=>e[1]);return{r:e.r,b:[Math.min(...t),Math.max(...t),Math.min(...n),Math.max(...n)]}}),n=Ev(91),r=new li,i=new ci,a=new J;r.name=`fernwald`;let o=(e,n)=>t.some(({r:t,b:r})=>{if(e<r[0]||e>r[1]||n<r[2]||n>r[3])return!1;let i=!1;for(let r=0,a=t.length-1;r<t.length;a=r++){let[o,s]=t[r],[c,l]=t[a];s>n!=l>n&&e<(c-o)*(n-s)/(l-s)+o&&(i=!i)}return i}),s=[0,1,2].map(e=>ob(e,!0)),c=new cf({vertexColors:!0,roughness:1,flatShading:!0}),l=e=>123-308*(e+92)/6585;for(let t=455;t<6420;t+=600){let u=[[],[],[]],d=(r,i,a)=>{a/=Math.sqrt(e);for(let e=t;e<Math.min(t+600,6420);e+=a)for(let t=r;t<i;t+=a){let r=t+(n()-.5)*a,i=e+(n()-.5)*a;Math.abs(r-l(i))>8&&o(r,i)&&u[n()<.42?0:n()<.6?1:2].push([r,i])}},f=l(t+300);d(f-110,f+110,9.5),d(f-480,f-110,17),d(f+110,f+480,17),t<900&&(d(f-1100,f-480,19),d(f+480,f+1300,19)),u.forEach((e,t)=>{if(!e.length)return;let o=new Sc(s[t],c,e.length);e.forEach(([e,t],r)=>{let s=13+n()*9,c=s*(.85+n()*.4);i.position.set(e,t,g2(e,t,2026)-.5),i.rotation.z=n()*6,i.scale.set(c,c,s),i.updateMatrix(),o.setMatrixAt(r,i.matrix);let l=.72+n()*.4;o.setColorAt(r,a.setRGB(l*(.85+n()*.4),l,l*(.75+n()*.3)))}),o.computeBoundingSphere(),r.add(o)})}return r.userData.takt=e=>{for(let t of r.children)t.visible=t.boundingSphere.center.distanceTo(e)<2900},r}var ib=(e,t,n=1,r=1)=>{let i=new xd(1,r),a=i.attributes.position,o=Ev(t),s={};for(let t=0;t<a.count;t++){let r=[a.getX(t),a.getY(t),a.getZ(t)].map(e=>e.toFixed(2)).join(),i=s[r]??=.8+o()*.38;a.setXYZ(t,a.getX(t)*e*i,a.getY(t)*e*i,a.getZ(t)*e*i*n)}return i};function ab(e,t,[n,r,i],a,o){let s=[],c=[],l=[],u=[],d=Ev(e),f=(e,t,n)=>new G(e,t,n),p=(e,t,n,r)=>{let a=f(d()-.5,d()-.5,d()-.5).normalize().clone().cross(t).normalize(),p=t.clone().cross(a).applyAxisAngle(a,(d()-.5)*1.1),m=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([t,r])=>e.clone().addScaledVector(a,t*n).addScaledVector(p,r*n));for(let e of[0,1,2,0,2,3]){s.push(...m[e]);let t=m[e].clone().sub(f(0,0,i-.1)).normalize();c.push(t.x,t.y,t.z),l.push([0,1,1,0][e],[0,0,1,1][e]),u.push(...o.map(e=>e*r))}};for(let e=0;e<t;e++){let o=1-2*(e+.5)/t,s=e*2.39996,c=Math.sqrt(1-o*o),l=.62+d()*.3,u=f(Math.cos(s)*c,Math.sin(s)*c,o);p(f(u.x*n*l,u.y*n*l,i+o*r*l),u,a*(.8+d()*.5),.62+.42*(o*.5+.5)+d()*.14)}let m=[.13,.1,.07],h=new vl(.018,.032,.5,6,1,!0).rotateX(Math.PI/2).translate(0,0,.25).toNonIndexed(),g=h.attributes.position,_=h.attributes.normal;for(let e=0;e<g.count;e++)s.push(g.getX(e),g.getY(e),g.getZ(e)),c.push(_.getX(e),_.getY(e),_.getZ(e)),l.push(.5,.5),u.push(...m);let v=new ho;return v.setAttribute(`position`,new Y(s,3)),v.setAttribute(`normal`,new Y(c,3)),v.setAttribute(`uv`,new Y(l,2)),v.setAttribute(`color`,new Y(u,3)),v}function ob(e,t){let n=[],r=(e,t,r,i,a)=>{let o=e.index?e.toNonIndexed():e;o.translate(t,r,i);let s=o.attributes.position,c=new Float32Array(s.count*3);for(let e=0;e<s.count;e++){let t=.72+.5*dn.clamp((s.getZ(e)-i)*1.6+.5,0,1);c.set(a.map(e=>e*t),e*3)}o.deleteAttribute(`uv`),o.setAttribute(`color`,new Ta(c,3)),n.push(o)},i=[.13,.1,.07],a=e===2?[.055,.105,.05]:e?[.115,.175,.05]:[.135,.205,.06];if((!t||e<2)&&((e,t,n)=>{let a=new vl(e,t,n,4,1,!0);a.rotateX(Math.PI/2),r(a,0,0,n/2,i)})(.02,.034,.45),e===2){let e=t?[[.2,.8,.55]]:[[.21,.4,.32],[.165,.38,.53],[.11,.4,.8]];for(let[n,i,o]of e){let e=new yl(n,i,t?4:6,1,!0);e.rotateX(Math.PI/2),r(e,0,0,o,a)}}else(t?[[0,0,.63,.33,0]]:e===3?[[0,0,.66,.27,2],[.19,.06,.55,.2,1],[-.17,.1,.57,.21,1],[.02,-.2,.54,.2,1],[.08,.19,.6,.19,1],[-.1,-.13,.74,.19,1],[.1,-.05,.82,.17,1]]:e?[[0,0,.62,.32,1],[.15,.08,.5,.21,0],[-.1,-.13,.52,.21,0]]:[[0,0,.68,.29,1],[.1,.09,.5,.23,0],[-.12,-.04,.52,.22,0]]).forEach(([t,n,i,o,s],c)=>r(ib(o,c+e*9+3,.98,s),t,n,i,a));let o=n.reduce((e,t)=>e+t.attributes.position.count,0),s=new ho;for(let e of[`position`,`color`]){let t=new Float32Array(o*3),r=0;for(let i of n)t.set(i.attributes[e].array,r),r+=i.attributes[e].array.length;s.setAttribute(e,new Ta(t,3))}return s.computeVertexNormals(),s}var sb=(e,t,n)=>{let r=e*.99869+(t+67)*.05112,i=-e*.05112+(t+67)*.99869,a=(e,t,n,a,o=2)=>r>e-o&&r<t+o&&i>n-o&&i<a+o;return a(-10,19,-44,-21)||a(-10,19,20,42)||a(12,64,35,60)||a(10,128,-67,-41)||a(52,76,-29,27)||a(78,124,36,53)||a(-24,50,-26,22,-1)||a(146,163,-2,14)||e>116&&e<172&&t>-166&&t<-104},cb=w6.map(e=>e.pose).filter(e=>e&&Math.hypot(e[0]-90,e[1]+80)>330&&Math.hypot(e[0],e[1])<1200&&(!e[2]||e[2]<345)),lb=(e,t)=>cb.some(([n,r])=>{let i=90-n,a=-80-r,o=Math.hypot(i,a),s=((e-n)*i+(t-r)*a)/o;return s>-10&&s<o&&Math.abs((e-n)*a-(t-r)*i)/o<25+s*.24});function ub(e=1){let t=Sv.baeume,n=t.length/6,r=[[],[],[],[],[],[],[],[]];for(let i=0;i<n;i++){let n=t[i*6]/10,a=t[i*6+1]/10,o=t[i*6+5]/100;o>e||sb(n,a)||r[(a>-20&&n>-60&&t[i*6+3]<1800?o<.3?2:+(o<.65):+(o<.5))+(Math.hypot(n-90,a+80)>330&&!lb(n,a)?3:0)].push(i)}let i=[];for(let[e,t,n,r,a]of[[9,-10.3,16.5,1938,2200],[2,3,9,1900,1937],[2.5,-6.5,7,1900,1937],[47,14,13,1919,1998],[48.5,-9,12,1919,1998],[24,-20.5,11,1919,1996],[-2,-17,10,1919,1988],[10.5,-20,10,1919,1990],[-3.5,14.5,9,1919,1986],[22,14.5,9,1920,1980],[36,17.5,9,1922,1996]])i.push([e*.99869-t*.05112,-67+e*.05112+t*.99869,n,r,a]);let a=[[47.5,-11.9,4.7],[45.5,10.7,4.8]].map(([e,t,n])=>[e*.99869-t*.05112,-67+e*.05112+t*.99869,n,1985,2200]),o=new li,s=new ci,c=[],l=function(){let e=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`),n=Ev(77);for(let e=0;e<520;e++){let e=n()*6.283,r=Math.sqrt(n())*104*(.82+.18*Math.sin(e*5)),i=128+Math.cos(e)*r,a=128+Math.sin(e)*r,o=150+n()*105|0;t.save(),t.translate(i,a),t.rotate(n()*6.283),t.fillStyle=`rgb(${o},${o},${o*.92|0})`,t.beginPath(),t.ellipse(0,0,6+n()*7,3+n()*3.4,0,0,7),t.fill(),t.restore()}let r=t.getImageData(0,0,256,256).data;for(let e=0;e<r.length;e+=4)r[e+3]<250&&(r[e]=r[e+1]=r[e+2]=200);let i=new pc(new Uint8Array(r.buffer),256,256);return i.colorSpace=pt,i.generateMipmaps=!0,i.minFilter=f,i.magFilter=u,i.anisotropy=4,i.needsUpdate=!0,i}();o.name=`baeume`,r.forEach((e,n)=>{let r=n===6?i:n===7?a:[],u=e.length+r.length,d=n<2||n>=6,f=new Sc(n===7?ab(11,110,[.62,.56,.4],.15,[.06,.09,.042]):n===6?ab(5,90,[.36,.36,.62],.13,[.17,.25,.07]):n===1?ab(9,26,[.31,.34,.62],.2,[.15,.22,.065]):n===0?ab(3,26,[.3,.3,.6],.2,[.18,.26,.08]):ob(n%3,n>2),T6(new cf(d?{vertexColors:!0,roughness:1,map:l,alphaTest:.4,side:2}:{vertexColors:!0,roughness:1,flatShading:!0}),{bis:!0,instanz:!0}),u),p=new Float32Array(u),m=new Float32Array(u),h=new J,g=[];for(let n=0;n<u;n++){let i=n<e.length?(e=>[t[e*6]/10,t[e*6+1]/10,t[e*6+2]/10,t[e*6+3],t[e*6+4]])(e[n]):r[n-e.length],a=n*2.4,o=.85+n*37%30/100;s.position.set(i[0],i[1],g2(i[0],i[1],2026)-.3),s.rotation.set(0,0,a),s.scale.set(i[2]*o,i[2]*o,i[2]),s.updateMatrix(),f.setMatrixAt(n,s.matrix),p[n]=i[3],m[n]=i[4];let c=.82+n*71%40/100;f.setColorAt(n,h.setRGB(c*(.85+n*13%20/45),c,c*(.8+n*7%10/30))),g.push(i)}f.geometry.setAttribute(`aVon`,new mc(p,1)),f.geometry.setAttribute(`aBis`,new mc(m,1));let _=n<3||n>=6;f.castShadow=f.receiveShadow=_,f.frustumCulled=!1,d&&(f.material.customProgramCacheKey=()=>`laub`),_&&E6(f,{bis:!0,instanz:!0},d&&l),o.add(f),c.push([f,g])});let d=0;return wy(e=>{if(!(Math.abs(e-d)<1&&e!==Math.round(e))){d=e;for(let[t,n]of c){let r=t.instanceMatrix.array;n.forEach((t,n)=>{h2(t[0],t[1])&&(r[n*16+14]=g2(t[0],t[1],e)-.3)}),t.instanceMatrix.needsUpdate=!0}}}),o}var db=-381;function fb(e,t){let n=(e,n)=>[[-n,-n],[n,-n],[n,n],[-n,n]].map(([n,r])=>[n,r,t+e]),r=n(-1,3.6),i=n(13,2.1);for(let t=0;t<4;t++){let n=(t+1)%4;e.balken(`holzAlt`,r[t],i[t],.32);for(let a=0;a<4;a++){let o=e=>r[t].map((n,r)=>n+(i[t][r]-n)*e),s=e=>r[n].map((t,r)=>t+(i[n][r]-t)*e);e.balken(`holzAlt`,o(a/4),s(a/4),.2),e.balken(`holzAlt`,o(a/4),s((a+1)/4),.14),e.balken(`holzAlt`,s(a/4),o((a+1)/4),.14)}}e.kasten(`holzAlt`,-2.6,-2.6,t+9.5,2.6,2.6,t+13),e.walmdach(`dachpappe`,-2.6,-2.6,2.6,2.6,t+13,t+15.4,{walm:0,ueb:.5}),e.kasten(`holzAlt`,-5,-4,t-1,5,4,t+4.2),e.walmdach(`dachpappe`,-5,-4,5,4,t+4.2,t+6.6,{walm:0,ueb:.4})}function pb(e,t){let n=17.5,r=e=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([r,i])=>[r*(2.5-.5*e),i*(2.2-.3*e),t+n*e]);for(let t=0;t<6;t++){let n=r(t/6),i=r((t+1)/6);for(let t=0;t<4;t++){let r=(t+1)%4;e.balken(`stahl`,n[t],i[t],.26),e.balken(`stahl`,i[t],i[r],.16),e.balken(`stahl`,n[t],i[r],.1),e.balken(`stahl`,n[r],i[t],.1)}}for(let r of[-1.9,1.9]){e.balken(`stahl`,[1.6,r,t+n],[13.5,r*1.5,t-.5],.34);for(let i=1;i<7;i++){let a=i/7;r<0&&(e.balken(`stahl`,[1.6+11.9*a,r*(1+.5*a),t+n-18*a],[1.6+11.9*a,-r*(1+.5*a),t+n-18*a],.13),i<6&&e.balken(`stahl`,[1.6+11.9*a,r*(1+.5*a),t+n-18*a],[1.6+11.9*(a+1/7),-r*(1+.5*(a+1/7)),t+n-18*(a+1/7)],.1))}}e.kasten(`holzAlt`,-3,-2.8,t+n,3,2.8,t+n+.2);for(let[r,i]of[[-2.8,-2.6],[2.8,-2.6],[2.8,2.6],[-2.8,2.6]])e.balken(`stahl`,[r,i,t+n],[r,i,t+n+3],.14);e.walmdach(`blech`,-3,-2.8,3,2.8,t+n+3,t+n+4.3,{walm:0,ueb:.5});for(let r of[-1,1]){let i=[.5,r,t+n+1.4],a=e=>[i[0]+Math.cos(e)*1.35,i[1],i[2]+Math.sin(e)*1.35];for(let t=0;t<18;t++)e.balken(`mennige`,a(t/18*6.2832),a((t+1)/18*6.2832),.16,.2),t%3==0&&e.balken(`mennige`,i,a(t/18*6.2832),.07);e.balken(`eisenfenster`,[i[0]+1.2,r,i[2]+.5],[26,r*1.6,t+3],.05)}e.kasten(`holzAlt`,-5.5,-5,t-2,5.5,5,t+4.6),e.walmdach(`blech`,-5.5,-5,5.5,5,t+4.6,t+6.8,{walm:0,ueb:.4})}function mb(e,t){let n=t+4.8;for(let r=-5;r>-33;r-=5.6){for(let i of[-1.5,1.5])e.balken(`stahl`,[r,i*1.2,t-7],[r,i,n],.24);e.balken(`stahl`,[r,-1.7,t-1],[r,1.7,n-.6],.12),e.balken(`stahl`,[r,1.7,t-1],[r,-1.7,n-.6],.12)}e.fachwerk(`stahl`,[-5,-1.7,n-.5],[-33,-1.7,n-.5],.9,12,.14),e.fachwerk(`stahl`,[-5,1.7,n-.5],[-33,1.7,n-.5],.9,12,.14),e.kasten(`blech`,-33,-1.7,n,-5,1.7,n+2.5),e.walmdach(`blech`,-33,-1.7,-5,1.7,n+2.5,n+3.5,{walm:0,ueb:.25});for(let t of[-1,1])for(let r=0;r<9;r++){let i=-7-r*3;e.wand(...t<0?[[i-.5,-1.7],[i+.5,-1.7]]:[[i+.5,1.7],[i-.5,1.7]]).fenster(.5,n+1,.9,.9,{gewaende:null,bank:!1,sz:2})}for(let n of[-33,-41,-49])for(let r of[-6,6])e.balken(`holzAlt`,[n,r,t-8],[n,r,t+8.4],.34);e.kasten(`holz`,-49.4,-6.4,t+3.5,-32.6,6.4,t+4.2,{boden:!0}).kasten(`holzAlt`,-49.2,-6.2,t+4.2,-32.8,6.2,t+8.4),e.walmdach(`blech`,-49.4,-6.4,-32.6,6.4,t+8.4,t+11.6,{walm:0,ueb:.6});for(let n of[-3,0,3])e.halt(-41,n,0,0,()=>e.flaeche(`stahl`,[[-1,-.8,t+1.2],[1,-.8,t+1.2],[1.6,-1,t+3.6],[-1.6,-1,t+3.6]]).kasten(`stahl`,-.9,-.8,t+1,.9,.8,t+3.5))}function hb(e,t){let n=[[-9,-6],[9,-6],[9,6],[-9,6]];n.forEach((r,i)=>{let a=n[(i+1)%4],o=e.wand(r,a);o.platte(`bruchstein`,0,t-3,o.L,t+5.4);let s=Math.round(o.L/3.6);for(let e=0;e<s;e++)o.fenster((e+.5)*o.L/s,t+1.3,1.3,2.5,{bogen:!0,gewaende:`ziegelrot`,sx:3,sz:4})}),e.walmdach(`dachziegel`,-9,-6,9,6,t+5.4,t+9.2,{walm:0,ueb:.5});for(let n of[-9,9])e.flaeche(`bruchstein`,n<0?[[n,6,t+5.4],[n,-6,t+5.4],[n,0,t+9.1]]:[[n,-6,t+5.4],[n,6,t+5.4],[n,0,t+9.1]]);for(let n of[-4.2,1.6])e.kasten(`ziegelrot`,n-1.4,6,t-2,n+1.4,8,t+3),e.zylinder(`stahlRost`,n,7.4,t+3,t+4.6,1.3,1.3,18),e.zylinder(`stahlRost`,n,7.4,t+4.6,t+6.6,.8,1.1,18);e.kasten(`ziegelrot`,11.2,-3.6,t-3,14.6,-.2,t+2.4),e.zylinder(`ziegelrot`,12.9,-1.9,t+2.4,t+27,1.25,.8,18),e.zylinder(`ziegelgelb`,12.9,-1.9,t+25.4,t+27.3,1.02,1.05,18)}function gb(e,t,n,r,i,a){let o=t/2,s=n/2,c=i===`schuppen`?3.4:t*n>130?6.6:4.2,l={fach:`putzHell`,stein:`bruchstein`,schuppen:`holzAlt`,ziegel:`ziegelrot`}[i],u=[[-o,-s],[o,-s],[o,s],[-o,s]],d=r+c+n*(i===`schuppen`?.28:.48);u.forEach((t,n)=>{let a=e.wand(t,u[(n+1)%4]),o=Math.max(1,Math.round(a.L/2.9));a.platte(l,0,r-3,a.L,r+c),i!==`schuppen`&&a.block(`sockel`,-.05,r-3,a.L+.05,r+.5,.1);for(let e=0;e<o;e++)for(let t of c>6?[1.1,4]:[1.2]){let s=(e+.5)*a.L/o;n===0&&e===o>>1&&t<2?a.tuer(s,r+.3,1.1,2.2):(i!==`schuppen`||e%2)&&a.fenster(s,r+t,.95,1.4,{gewaende:i===`ziegel`?`ziegelgelb`:i===`stein`?`ziegelrot`:`holz`})}if(i===`fach`){for(let e=0;e<=a.L;e+=a.L/(o*2))a.block(`holz`,Math.max(0,e-.11),r+.5,Math.min(a.L,e+.11),r+c,.04);for(let e of c>6?[.6,3.1,c-.2]:[.6,2.9,c-.2])a.block(`holz`,0,r+e-.1,a.L,r+e+.1,.045);e.balken(`holz`,a.o(.1,r+.6,.02),a.o(a.L/(o*2),r+3,.02),.18,.05),e.balken(`holz`,a.o(a.L-.1,r+.6,.02),a.o(a.L-a.L/(o*2),r+3,.02),.18,.05)}n%2&&e.flaeche(i===`fach`?`putzHell`:l,[a.o(0,r+c),a.o(a.L,r+c),a.o(a.L/2,d-.1)])}),e.walmdach(i===`schuppen`?`dachpappe`:a<.5?`schiefer`:`dachziegel`,-o,-s,o,s,r+c,d,{walm:0,ueb:.45}),i!==`schuppen`&&e.schornstein(o*.4,.3,d-1,d+1,.6)}var _b=350.7,vb=1975,yb=[172,32],bb=[281,37],xb=[-185,6493],Sb=[1053,-426],Cb={alt:{von:1912.6,bis:1920.6,p:[xb,[135,-355],Sb]},neu:{von:1920.6,bis:1967.55,p:[xb,[123,-92],[127,-150],[166,-172],[605,-413],Sb]}},wb=e=>-4*e*(1-e);function Tb(e,{von:t,bis:n,p:r}){let i=function(e,t){let n=[];for(let t=0;t<e.length-1;t++){let[r,i]=[e[t],e[t+1]],a=Math.hypot(i[0]-r[0],i[1]-r[1]),o=Math.max(1,Math.round(a/(a>2e3?175:78)));for(let e=0;e<o;e++)n.push({x:r[0]+(i[0]-r[0])*e/o,y:r[1]+(i[1]-r[1])*e/o,knick:e===0})}n.push({x:e.at(-1)[0],y:e.at(-1)[1],knick:!0});for(let e of n)e.g=g2(e.x,e.y,t),e.h=e.knick?9:12,e.z=e.g+e.h;for(let e=0;e<8;e++)for(let e=1;e<n.length-1;e++){let t=n[e-1],r=n[e+1],i=n[e],a=(t.z+r.z)/2;!i.knick&&i.z<a-6&&(i.z=Math.min(a-6,i.g+38)),i.h=i.z-i.g}return n}(r,t),a=new li;e.add(a),Sy(a,t,n,{wachsen:!1});let o=new r4(`seilbahn`);for(let e=0;e<i.length;e++){let t=i[e],n=i[Math.max(0,e-1)],r=i[Math.min(i.length-1,e+1)],a=Math.atan2(r.y-n.y,r.x-n.x);t.q=[-Math.sin(a),Math.cos(a)],t.knick||o.halt(t.x,t.y,t.g,a,()=>{let e=t.h,n=.7+e*.055;for(let[t,r]of[[-1,-1],[1,-1],[1,1],[-1,1]])o.balken(`stahlRost`,[t*n,r*n,-1],[t*.4,r*.4,e],.17);let r=Math.max(3,Math.round(e/3));for(let t=0;t<r;t++){let i=t/r,a=(t+1)/r,s=e=>n+(.4-n)*e;for(let[t,n]of[[[-1,-1],[1,-1]],[[1,-1],[1,1]],[[1,1],[-1,1]],[[-1,1],[-1,-1]]])o.balken(`stahlRost`,[t[0]*s(i),t[1]*s(i),e*i],[n[0]*s(a),n[1]*s(a),e*a],.08)}o.balken(`stahlRost`,[0,-1.75,e],[0,1.75,e],.28).balken(`stahlRost`,[0,-1.5,e],[0,0,e-1.6],.12).balken(`stahlRost`,[0,1.5,e],[0,0,e-1.6],.12)})}let s=e=>{let t=[];for(let n=0;n<i.length-1;n++){let r=i[n],a=i[n+1],o=Math.hypot(a.x-r.x,a.y-r.y);for(let n=0;n<=10;n++){let i=n/10;t.push(new G(r.x+(a.x-r.x)*i+(r.q[0]*(1-i)+a.q[0]*i)*e,r.y+(a.y-r.y)*i+(r.q[1]*(1-i)+a.q[1]*i)*e,r.z+(a.z-r.z)*i+wb(i)*o*.022))}}return t},c=new nl({color:2829614}),l=[s(1.6),s(-1.6)];for(let e of l){let t=new ul(new ho().setFromPoints(e),c);a.add(t);let n=t.clone();n.position.z=-1.9,a.add(n)}a.add(o.fertig()),a.traverse(e=>e.userData.id=`seilbahn`);let u=new r4(`wagen`);u.balken(`stahl`,[-.35,0,0],[.35,0,0],.16).balken(`stahl`,[0,.1,0],[0,.1,-1.6],.09).balken(`stahl`,[0,.1,-1.6],[0,0,-1.75],.09),u.flaeche(`mennige`,[[-.7,-.45,-2.8],[.7,-.45,-2.8],[.85,-.6,-1.95],[-.85,-.6,-1.95]]).flaeche(`mennige`,[[.7,.45,-2.8],[-.7,.45,-2.8],[-.85,.6,-1.95],[.85,.6,-1.95]]).flaeche(`mennige`,[[.7,-.45,-2.8],[.7,.45,-2.8],[.85,.6,-1.95],[.85,-.6,-1.95]]).flaeche(`mennige`,[[-.7,.45,-2.8],[-.7,-.45,-2.8],[-.85,-.6,-1.95],[-.85,.6,-1.95]]).flaeche(`mennige`,[[-.7,.45,-2.8],[.7,.45,-2.8],[.7,-.45,-2.8],[-.7,-.45,-2.8]]).flaeche(`erz`,[[-.8,-.55,-2.02],[.8,-.55,-2.02],[.8,.55,-2.02],[-.8,.55,-2.02]]);let d=u.fertig(),f=l.map(e=>{let t=[0];for(let n=1;n<e.length;n++)t.push(t[n-1]+e[n].distanceTo(e[n-1]));return t}),p=f[0].at(-1),m=Math.round(p/88),h=d.children.map(e=>{let t=new Sc(e.geometry,e.material,2*m);return t.frustumCulled=!1,t.castShadow=!0,a.add(t),t}),g=new ci,_=0;return{S:i,takt(e){if(xy()<t||xy()>=n)return!1;_+=e*2.6;for(let e=0;e<2;e++){let t=1,n=l[e],r=f[e];Array.from({length:m},(e,t)=>(t*88+_)%p).sort((e,t)=>e-t).forEach((i,a)=>{let o=e?i/p*r.at(-1):r.at(-1)-i;if(e)for(;t<r.length-1&&r[t]<o;)t++;else for(a||(t=r.length-1);t>1&&r[t-1]>o;)t--;let s=(o-r[t-1])/Math.max(.01,r[t]-r[t-1]);g.position.lerpVectors(n[t-1],n[t],s),g.rotation.set(0,0,Math.atan2(n[t].y-n[t-1].y,n[t].x-n[t-1].x)),g.updateMatrix();for(let t of h)t.setMatrixAt(a+e*m,g.matrix)})}for(let e of h)e.instanceMatrix.needsUpdate=!0;return!0}}}var Eb=[66,-116],e8=343.8,t8=[{id:`orange`,name:`Orangesohle`,teufe:88,farbe:`#e8842c`,von:1918.5,annahme:!0,p:[[80,-300],[84,-428],[250,-424]],w:[[84,-428],[-46,-442]]},{id:`gelb`,name:`Gelbsohle`,teufe:115,farbe:`#e9c53a`,von:1919.5,p:[[88,-290],[92,-420],[260,-430],[440,-462],[584,-522]],w:[[92,-420],[-50,-446]]},{id:`gruen`,name:`Grünsohle`,teufe:134,farbe:`#5fae57`,von:1934,p:[[96,-280],[100,-412],[300,-436],[470,-470],[700,-486]],w:[[100,-412],[-30,-440]]},{id:`blau`,name:`Blausohle`,teufe:211,farbe:`#4d8fd1`,von:1925,annahme:!0,p:[[104,-270],[108,-408],[320,-440],[500,-478],[742,-484]]},{id:`violett`,name:`Violettsohle (Rheinsohle)`,teufe:267,farbe:`#9a6cc4`,von:1929.5,p:[[112,-260],[116,-404],[340,-444],[520,-482],[742,-478]]}];for(let e of t8)e.z=e8-e.teufe;var n8=[[[[-40,-440],[100,-430],[255,-432]],40,282,222,1888,1930,.1],[[[270,-440],[440,-466],[600,-484],[735,-482]],52,268,74,1909,1968,.16],[[[905,-480],[1e3,-484],[1110,-470]],34,262,84,1909,1966,.16]],r8=[[1996,1634],[1840,1330],[1560,1090],[1330,840],[1010,640],[700,460],[430,250],[200,30],[...Eb]],i8=[{s:t8[1],von:1924.5,p:[[-50,-446],[-300,-560],[-658,-740]]},{s:t8[4],von:1958,p:[[742,-478],[900,-470],[1074,-460]]}],a8=[...t8.flatMap(e=>[{s:e,von:e.von,p:[[Eb[0]+1.5,Eb[1]-26],...e.p]},...e.w?[{s:e,von:e.von,p:e.w}]:[]]),...i8].map(({s:e,von:t,p:n})=>({name:e.name.split(` `)[0],farbe:e.farbe,z:e.z,von:t,p:n})).concat([{name:`Rheinstollen`,farbe:`#9a6cc4`,z:76,von:1929,p:r8},...[[268,1890,[[107,-381],[104,-424],[210,-432]]],[268,1890,[[104,-424],[-20,-438]]],[210,1908,[[1074,-460],[1060,-486],[930,-492]]],[210,1910,[[584,-525],[560,-488],[380,-466]]]].map(([e,t,n])=>({name:`Alte Baue`,farbe:`#b09a7a`,z:e,von:t,p:n}))]),o8=e=>{let t=[0];for(let n=1;n<e.length;n++)t.push(t[n-1]+Math.hypot(e[n][0]-e[n-1][0],e[n][1]-e[n-1][1]));return{L:t,ges:t.at(-1),bei(n,r=new G){n=Math.min(Math.max(n,0),t.at(-1)-.001);let i=1;for(;t[i]<n;)i++;let a=(n-t[i-1])/(t[i]-t[i-1]),o=e[i-1],s=e[i];return r.set(o[0]+(s[0]-o[0])*a,o[1]+(s[1]-o[1])*a,0),r.w=Math.atan2(s[1]-o[1],s[0]-o[0]),r}}};function s8(e,t,n,r,{ausbau:i=0,wasser:a=!1,breit:o=1.9}={}){let s=0;for(let c=0;c<t.length-1;c++){let l=t[c],u=t[c+1],d=Math.atan2(u[1]-l[1],u[0]-l[0]),f=Math.hypot(u[0]-l[0],u[1]-l[1]);e.halt(l[0],l[1],n,d,()=>{let t=o;e.flaeche(`fels`,[[-t,-t,0],[f,-t,0],[f,t,0],[-t,t,0]]),e.flaeche(r,[[-t,t+.5,-.4],[f,t+.5,-.4],[f,-t-.5,-.4],[-t,-t-.5,-.4]]);for(let n of[-1,1]){let i=n*t,a=n*(t+.5),o=(t,r)=>e.flaeche(t,n>0?r:r.reverse());o(`fels`,[[-t,i,0],[f,i,0],[f,i,2.7],[-t,i,2.7]]),o(r,[[f,a,-.4],[-t,a,-.4],[-t,a,2.7],[f,a,2.7]]),o(r,[[-t,i,2.7],[f,i,2.7],[f,a,2.7],[-t,a,2.7]])}for(let t of[-.38,.38])e.balken(`stahlRost`,[0,t,.14],[f,t,.14],.09);a&&e.flaeche(`grubenwasser`,[[0,.7,.3],[f,.7,.3],[f,t,.3],[0,t,.3]]);for(let n=1;n<f;n+=2.6)s+n<i&&(e.balken(`holz`,[n,-t+.25,0],[n,-t+.5,2.6],.24).balken(`holz`,[n,t-.25,0],[n,t-.5,2.6],.24).balken(`holz`,[n,-t+.1,2.7],[n,t-.1,2.7],.26),e.balken(`holzAlt`,[n,-.9,.06],[n,.9,.06],.2,.1),n%13<2.6&&e.dreh(`lampe`,n,-t+.75,[[0,2.1500000000000004],[.14,2.25],[.14,2.45],[0,2.52]],8))}),s+=f}}function c8(e,t,n,r,i,a=`kluft`){e.halt(t,n,r,i,()=>{for(let t of[-.11,.11])e.zylinder(`dunkel`,0,t,0,.85,.09,.11,7);e.zylinder(a,0,0,.8,1.42,.2,.23,9),e.dreh(`haut`,0,0,[[0,1.42],[.1,1.5],[.11,1.62],[.08,1.7]],9).dreh(`dunkel`,0,0,[[.16,1.67],[.14,1.76],[0,1.84]],9),e.balken(a,[0,.25,1.36],[.22,.3,.95],.11).balken(a,[0,-.25,1.36],[.3,-.2,1.1],.11),e.dreh(`lampe`,.13,0,[[0,1.69],[.05,1.73],[0,1.78]],6)})}function l8(e,t,n=!0){e.kasten(`stahl`,t-.75,-.42,.22,t+.75,.42,.38),e.flaeche(`stahlRost`,[[t-.7,-.42,.38],[t+.7,-.42,.38],[t+.85,-.56,1.25],[t-.85,-.56,1.25]]).flaeche(`stahlRost`,[[t+.7,.42,.38],[t-.7,.42,.38],[t-.85,.56,1.25],[t+.85,.56,1.25]]).flaeche(`stahlRost`,[[t+.7,-.42,.38],[t+.7,.42,.38],[t+.85,.56,1.25],[t+.85,-.56,1.25]]).flaeche(`stahlRost`,[[t-.7,.42,.38],[t-.7,-.42,.38],[t-.85,-.56,1.25],[t-.85,.56,1.25]]),e.flaeche(n?`erz`:`dunkel`,[[t-.82,-.54,1.18],[t+.82,-.54,1.18],[t+.82,.54,1.18],[t-.82,.54,1.18]]),n&&e.dreh(`erz`,t,0,[[.6,1.18],[.3,1.42],[0,1.5]],7);for(let n of[-.45,.45])for(let r of[-1,1])for(let i=0;i<8;i++){let a=i*.785,o=a+.785;e.balken(`stahl`,[t+n+Math.cos(a)*.17,r*.38,.2+Math.sin(a)*.17],[t+n+Math.cos(o)*.17,r*.38,.2+Math.sin(o)*.17],.07,.06)}}function u8(e){let t=new r4(`zug`);t.kasten(`gelb`,0,-.5,.3,3.2,.5,1.1).kasten(`gelb`,0,-.5,1.1,.9,.5,1.75).kasten(`stahl`,1,-.42,1.1,3,.42,1.3),t.dreh(`lampe`,3.25,0,[[0,.85],[.14,.95],[0,1.05]],8),c8(t,.45,0,.35,0);for(let n=0;n<e;n++)l8(t,-1.2-n*1.95);return t.fertig()}function d8(e,t){let[n,r]=Eb,i=t.z,a=t.mat,o=n+4.6,s=n-4.4,c=r-26,l=r+11;e.kasten(a,s,c,i-.7,o+.6,l,i-.02).flaeche(`fels`,[[s,c,i],[o,c,i],[o,r-3,i],[s,r-3,i]]).flaeche(`fels`,[[s,r+3,i],[o,r+3,i],[o,l,i],[s,l,i]]).flaeche(`fels`,[[n+3,r-3,i],[o,r-3,i],[o,r+3,i],[n+3,r+3,i]]),e.flaeche(`bruchstein`,[[o,l,i],[o,c,i],[o,c,i+3.4],[o,l,i+3.4]].reverse()),e.flaeche(a,[[o+.6,c,i-.7],[o+.6,l,i-.7],[o+.6,l,i+5.6],[o+.6,c,i+5.6]]);let u=e=>{let t=Math.PI/2*e/7;return[n+Math.cos(t)*4.6,i+3.4+Math.sin(t)*1.9]};for(let t=0;t<7;t++){let[n,i]=u(t),[a,o]=u(t+1);for(let[t,s]of[[c,r-3],[r+3,l]])e.flaeche(`bruchstein`,[[n,s,i],[n,t,i],[a,t,o],[a,s,o]])}for(let[t,s]of[[c,r-3],[r+3,l]])e.flaeche(a,[[n,t,i+5.6],[o+.6,t,i+5.6],[o+.6,s,i+5.6],[n,s,i+5.6]]);for(let t of[r-3,r+3]){e.balken(`stahl`,[n-2.6,t,i],[n-2.6,t,i+4],.3).balken(`stahl`,[n+2.6,t,i],[n+2.6,t,i+4],.3).balken(`stahl`,[n-2.6,t,i+4],[n+2.6,t,i+4],.3);for(let r=-2;r<3;r++)e.balken(`stahl`,[n+r*.7,t,i+.1],[n+r*.7,t,i+1.5],.05);e.balken(`stahl`,[n-1.8,t,i+1.5],[n+1.8,t,i+1.5],.07)}for(let t=c+2;t<r-4;t+=3.6)e.balken(`holz`,[s+.4,t,i],[s+.4,t,i+3.7],.3).balken(`holz`,[o-.4,t,i],[o-.4,t,i+3.7],.3).balken(`holz`,[s+.2,t,i+3.8],[o-.2,t,i+3.8],.32);for(let t of[-1.5,1.5])for(let a of[-.38,.38])e.balken(`stahlRost`,[n+t+a,c,i+.08],[n+t+a,r-3,i+.08],.09);e.halt(n+1.5,r-9,i,Math.PI/2,()=>{for(let t=0;t<4;t++)l8(e,-t*1.95,t%3>0)}),e.halt(n-1.5,r-6,i,Math.PI/2,()=>{for(let t=0;t<2;t++)l8(e,-t*1.95,!0)}),c8(e,n-.2,r-5.2,i,1.6),c8(e,n+3,r-8,i,3.4),c8(e,n-3.2,r-13,i,.2);for(let t of[r-8,r-16,r-23])e.dreh(`lampe`,n+1,t,[[0,i+3.2],[.2,i+3.35],[.2,i+3.6],[0,i+3.7]],8);e.kasten(a,o-.12,r-6.4,i+1.7,o-.02,r-4,i+2.7),e.kasten(`holz`,n+3.3,r-20,i,n+4.3,r-16,i+.5)}function f8(e,[t,n],r,i,a,o=`schachtwand`){let s=Math.PI+.4;e.zylinder(o,t,n,i,a,r,r,14,{deckel:!1,von:-.4,bis:s});for(let o=a;o>i;o-=12)e.zylinder(`stahl`,t,n,o-.35,o,r+.12,r+.12,20,{deckel:!1}),e.balken(`stahl`,[t-r,n,o-.2],[t+r,n,o-.2],.2);for(let o of[-.95,.95])for(let s of[-.8,.8])e.balken(`holzRoh`,[t+o*r*.5,n+s,i],[t+o*r*.5,n+s,a],.14)}var p8={type:`change`},m8={type:`start`},h8={type:`end`},g8=new ys,_8=new Co,v8=Math.cos(70*dn.DEG2RAD),y8=new G,b8=2*Math.PI,x8={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},S8=1e-6,C8=class extends Sm{constructor(e,t=null){super(e,t),this.state=x8.NONE,this.target=new G,this.cursor=new G,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:Cl.ROTATE,MIDDLE:Cl.DOLLY,RIGHT:Cl.PAN},this.touches={ONE:wl.ROTATE,TWO:wl.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=``,this._domElementKeyEvents=null,this._lastPosition=new G,this._lastQuaternion=new fn,this._lastTargetPosition=new G,this._quat=new fn().setFromUnitVectors(e.up,new G(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new xm,this._sphericalDelta=new xm,this._scale=1,this._panOffset=new G,this._rotateStart=new W,this._rotateEnd=new W,this._rotateDelta=new W,this._panStart=new W,this._panEnd=new W,this._panDelta=new W,this._dollyStart=new W,this._dollyEnd=new W,this._dollyDelta=new W,this._dollyDirection=new G,this._mouse=new W,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=T8.bind(this),this._onPointerDown=w8.bind(this),this._onPointerUp=E8.bind(this),this._onContextMenu=ox.bind(this),this._onMouseWheel=nx.bind(this),this._onKeyDown=rx.bind(this),this._onTouchStart=ix.bind(this),this._onTouchMove=ax.bind(this),this._onMouseDown=ex.bind(this),this._onMouseMove=tx.bind(this),this._interceptControlDown=sx.bind(this),this._interceptControlUp=cx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=``}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=x8.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this._cursorStyle===`grab`&&(this.domElement.style.cursor=``)}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(p8),this.update(),this.state=x8.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;y8.copy(t).sub(this.target),y8.applyQuaternion(this._quat),this._spherical.setFromVector3(y8),this.autoRotate&&this.state===x8.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=b8:n>Math.PI&&(n-=b8),r<-Math.PI?r+=b8:r>Math.PI&&(r-=b8),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(y8.setFromSpherical(this._spherical),y8.applyQuaternion(this._quatInverse),t.copy(this.target).add(y8),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=y8.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new G(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new G(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=y8.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(g8.origin.copy(this.object.position),g8.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(g8.direction))<v8?this.object.lookAt(this.target):(_8.setFromNormalAndCoplanarPoint(this.object.up,this.target),g8.intersectPlane(_8,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>S8||8*(1-this._lastQuaternion.dot(this.object.quaternion))>S8||this._lastTargetPosition.distanceToSquared(this.target)>S8?(this.dispatchEvent(p8),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?b8/60/60*this.autoRotateSpeed:b8/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){y8.setFromMatrixColumn(t,0),y8.multiplyScalar(-e),this._panOffset.add(y8)}_panUp(e,t){this.screenSpacePanning===!0?y8.setFromMatrixColumn(t,1):(y8.setFromMatrixColumn(t,0),y8.crossVectors(this.object.up,y8)),y8.multiplyScalar(e),this._panOffset.add(y8)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;y8.copy(r).sub(this.target);let i=y8.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(b8*this._rotateDelta.x/t.clientHeight),this._rotateUp(b8*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(b8*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-b8*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(b8*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-b8*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(b8*this._rotateDelta.x/t.clientHeight),this._rotateUp(b8*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new W,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function w8(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function T8(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function E8(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(h8),this.state=x8.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function ex(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Cl.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=x8.DOLLY;break;case Cl.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=x8.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=x8.ROTATE}break;case Cl.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=x8.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=x8.PAN}break;default:this.state=x8.NONE}this.state!==x8.NONE&&this.dispatchEvent(m8)}function tx(e){switch(this.state){case x8.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case x8.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case x8.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function nx(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===x8.NONE&&(e.preventDefault(),this.dispatchEvent(m8),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(h8))}function rx(e){this.enabled!==!1&&this._handleKeyDown(e)}function ix(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case wl.ROTATE:if(this.enableRotate===!1){this.state=x8.NONE;break}this._handleTouchStartRotate(e),this.state=x8.TOUCH_ROTATE;break;case wl.PAN:if(this.enablePan===!1){this.state=x8.NONE;break}this._handleTouchStartPan(e),this.state=x8.TOUCH_PAN;break;default:this.state=x8.NONE}break;case 2:switch(this.touches.TWO){case wl.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=x8.TOUCH_DOLLY_PAN;break;case wl.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=x8.TOUCH_DOLLY_ROTATE;break;default:this.state=x8.NONE}break;default:this.state=x8.NONE}this.state!==x8.NONE&&this.dispatchEvent(m8)}function ax(e){switch(this._trackPointer(e),this.state){case x8.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case x8.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case x8.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case x8.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=x8.NONE}}function ox(e){this.enabled!==!1&&e.preventDefault()}function sx(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function cx(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function lx(e,{sparsam:t=!1}={}){let n=new yv({antialias:!0,powerPreference:`high-performance`});n.outputColorSpace=pt,n.toneMapping=4,n.toneMappingExposure=1.02,n.setClearColor(4015692),n.shadowMap.enabled=!0,n.shadowMap.type=1,n.shadowMap.autoUpdate=!1,n.setPixelRatio(Math.min(devicePixelRatio,t?1.25:2)),e.append(n.domElement),n.domElement.setAttribute(`aria-label`,`3D-Ansicht des Bergwerks`),n.domElement.tabIndex=0;let r=new vi,i=new wp(42,1,1,16e3);i.up.set(0,0,1);let a={tag:new J(0xc3d2dc),nacht:new J(1316891)};r.fog=new _i(a.tag.clone(),900,9500);let o=new dc(new wd(12e3,32,16),new of({side:1,depthWrite:!1,fog:!1,uniforms:{uTag:{value:1},sonne:{value:new G}},vertexShader:`varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); gl_Position.z = gl_Position.w * .99999; }`,fragmentShader:`varying vec3 d; uniform float uTag; uniform vec3 sonne; float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);} float w(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p*=2.1;a*=.5;}return s;}
    void main(){ float z = max(d.z, 0.); vec3 c = mix(vec3(.70,.775,.82), vec3(.24,.42,.62), pow(z, .55)); vec2 q = d.xy / (d.z + .12) * 1.6; float k = smoothstep(.48, .82, w(q)) * smoothstep(.02, .22, d.z); c = mix(c, vec3(.96,.96,.95), k * .75); c += vec3(1.,.85,.6) * pow(max(dot(d, sonne), 0.), 24.) * .22; vec3 g = mix(vec3(.05,.06,.07), vec3(.09,.115,.135), smoothstep(-.6,.5,d.z)); gl_FragColor = vec4(mix(g, c, uTag), 1.);
#include <colorspace_fragment>
}`}));o.frustumCulled=!1,o.renderOrder=-10,r.add(o);let s=new nm(0xfff0d8,3.1);new G(60,-80,345);let c=new G(-.52,-.62,.72).normalize();o.material.uniforms.sonne.value.copy(c),s.castShadow=!0,s.shadow.mapSize.set(t?2048:4096,t?2048:4096),s.shadow.bias=-4e-4,s.shadow.normalBias=.35,r.add(s,s.target);let l=new fp(0xc9dcec,9075292,1.35);r.add(l);let u=new Ep(0xffe2b0,0,420,1.1);r.add(u);{let e=new Eh(n),t=new vi,i=o.clone();i.scale.setScalar(.01),t.add(i),r.environment=e.fromScene(t,.02,.1,200).texture,r.environmentIntensity=.35,e.dispose()}let d=new C8(i,n.domElement);Object.assign(d,{enableDamping:!0,dampingFactor:.08,maxDistance:6500,minDistance:6,maxPolarAngle:Math.PI*.62,screenSpacePanning:!1,zoomToCursor:!0});let f={renderer:n,szene:r,kamera:i,steuer:d,sonne:s,himmel:o,lampe:u,grund:l,untertage:0,flug:null,schatten:!0,frei:!1,linse:null,flach:0,scheibe:null},p=new or,m=e=>{let t=Math.tan(e*Math.PI/360),n=t*i.aspect;return[-n,n,t,-t,0]},h=new or;f.projiziere=()=>{if(g(),!f.flach)return;let e=i.position.distanceTo(d.target),[t,n,r,a]=f.linse??m(i.fov),o=i.projectionMatrix,s=f.scheibe?f.flach:0,c=i.near+s*(e-(f.scheibe?.[0]??0)-i.near),l=i.far+s*(e+(f.scheibe?.[1]??0)-i.far);h.makeOrthographic(t*e,n*e,r*e,a*e,c,l,i.coordinateSystem,i.reversedDepth);for(let t=0;t<16;t++)o.elements[t]=o.elements[t]*(1-f.flach)+h.elements[t]*e*f.flach;i.projectionMatrixInverse.copy(o).invert()};let g=()=>{if(!f.linse)return i.updateProjectionMatrix();let e=i.near,[t,n,r,a,o=0]=f.linse;i.projectionMatrix.makePerspective(t*e,n*e,r*e,a*e,e,i.far,i.coordinateSystem,i.reversedDepth),o&&i.projectionMatrix.multiply(p.makeRotationZ(-o)),i.projectionMatrixInverse.copy(i.projectionMatrix).invert()};return f.groesse=()=>{let t=e.clientWidth,r=e.clientHeight;n.setSize(t,r),i.aspect=t/r,f.projiziere(),f.neu=!0},f.fliege=(e,t,{dauer:n=1.8,fov:r=42,linse:a=null,bogen:o=!0,flach:s=0}={})=>new Promise(c=>{let l=i.position.clone(),u=d.target.clone(),p=new G(...e),h=new G(...t),g=l.distanceTo(p);matchMedia(`(prefers-reduced-motion: reduce)`).matches&&(n=0),f.flug?.ja(!1),f.flug={z:0,dauer:n&&Math.min(n+g/2500,3.4),a:l,t:u,A:p,T:h,fov:r,linse:a,flach:s,f0:f.flach,umbau:s!==f.flach,L0:f.linse??m(i.fov),bogen:o?Math.min(g*.12,160):0,ja:e=>{f.flug=null,c(e)}}}),f.takt=e=>{let t=f.flug;if(t){t.z=t.dauer?Math.min(1,t.z+e/t.dauer):1;let n=t.z<.5?4*t.z**3:1-(-2*t.z+2)**3/2;i.position.lerpVectors(t.a,t.A,n),i.position.z+=Math.sin(n*Math.PI)*t.bogen,d.target.lerpVectors(t.t,t.T,n),i.lookAt(d.target),f.flach=t.f0+(t.flach-t.f0)*n;let r=t.linse??m(t.fov);f.linse=t.L0.map((e,t)=>e+(r[t]-e)*n),t.z>=1?(f.linse=t.linse,t.linse||(i.fov=t.fov),f.projiziere(),t.ja(!0)):f.projiziere()}else d.enabled&&d.update();if(f.flach&&!t&&f.projiziere(),!f.untertage&&!f.frei&&!f.flug){let e=g2(i.position.x,i.position.y)+1.7;i.position.z<e&&(i.position.z=e)}o.position.copy(i.position);let r=i.position.distanceTo(d.target),a=Math.min(Math.max(Math.min(r*.02,f.untertage?9:(i.position.z-g2(i.position.x,i.position.y))*.3),.25),12)*(f.linse?Math.min(Math.max(.5/(f.linse[2]-f.linse[3]),1),12):1);Math.abs(i.near-a)>a*.1&&(i.near=a,f.projiziere()),function(){let e=i.position.distanceTo(d.target),t=Math.min(Math.max(e*.62,95),620),n=d.target,r=t/40,a=Math.round(n.x/r)*r,o=Math.round(n.y/r)*r,l=Math.min(Math.max(n.z,300),380),u=`${a},${o},${Math.round(l/5)},${Math.round(Math.log2(t)*3)}`;if(u===f.sk)return;f.sk=u;let p=2**(Math.round(Math.log2(t)*3)/3);s.target.position.set(a,o,l),s.position.set(a,o,l).addScaledVector(c,900);let m=s.shadow.camera;m.left=m.bottom=-p,m.right=m.top=p,m.near=100,m.far=1700,m.updateProjectionMatrix(),s.target.updateMatrixWorld(),f.schatten=!0}(),u.position.copy(i.position),f.schatten&&=(n.shadowMap.needsUpdate=!0,!1)},f.karte=e=>{d.screenSpacePanning=e,d.zoomToCursor=!e,d.mouseButtons.LEFT=e?Cl.PAN:Cl.ROTATE,d.mouseButtons.RIGHT=e?Cl.ROTATE:Cl.PAN,d.touches.ONE=e?wl.PAN:wl.ROTATE},f.tiefe=e=>{f.untertage=e,o.material.uniforms.uTag.value=1-e,r.fog.color.lerpColors(a.tag,a.nacht,e),r.fog.near=900+e*2500,r.fog.far=9500+e*3e3,s.intensity=3.1*(1-e*.72),l.intensity=1.35*(1-e*.35),d.maxPolarAngle=Math.PI*(.62+.3*e),f.neu=!0},addEventListener(`resize`,f.groesse),f.groesse(),f}var $=(e,t={},...n)=>{let[r,...i]=e.split(`.`),a=document.createElement(r||`div`);i.length&&(a.className=i.join(` `));for(let[e,n]of Object.entries(t))n!=null&&n!==!1&&(e.startsWith(`on`)?a.addEventListener(e.slice(2),n):e in a&&e!==`list`&&!e.startsWith(`aria`)&&typeof n!=`object`?a[e]=n:a.setAttribute(e,n===!0?``:n));return a.append(...n.flat().filter(e=>e!=null&&e!==!1)),a},ux={start:`<path d="M7 4.5v15l12-7.5z"/>`,pause:`<path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z"/>`,zu:`<path d="M6 6l12 12M18 6L6 18" class="s"/>`,zurueck:`<path d="M14.5 5.5L8 12l6.5 6.5" class="s"/>`,vor:`<path d="M9.5 5.500L16 12l-6.5 6.5" class="s"/>`,kamera:`<path d="M4 8h3.500l1.5-2.500h6L16.5 8H20v11H4z" class="s"/><circle cx="12" cy="13" r="3.2" class="s"/>`,schild:`<path d="M4 6h16v9h-7l-3.5 4v-4H4z" class="s"/>`,karte:`<path d="M4 6l5-2 6 2 5-2v14l-5 2-6-2-5 2zM9 4v14M15 6v14" class="s"/>`,schicht:`<path d="M3 8c4-3 6 2 9 0s5-2 9 0M3 13c4-3 6 2 9 0s5-2 9 0M3 18c4-3 6 2 9 0s5-2 9 0" class="s"/>`,weg:`<circle cx="6" cy="18" r="2.4" class="s"/><circle cx="18" cy="6" r="2.4" class="s"/><path d="M8.4 18H16a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h7.600" class="s"/>`,haus:`<path d="M4 11.500L12 5l8 6.500M6.500 10v9h11v-9M10.500 19v-5h3v5" class="s"/>`,seil:`<path d="M2 6l20 4M12 8v4M8 12h8l-1.5 6h-5z" class="s"/>`,aus:`<path d="M4 12h16M14 6l6 6-6 6" class="s"/>`,auge:`<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" class="s"/><circle cx="12" cy="12" r="2.8" class="s"/>`,nord:`<path d="M12 3l4.5 17L12 16.5 7.5 20z"/>`,haus:`<path d="M4 20V10l8-6 8 6v10h-5.500v-6h-5v6z" class="s"/>`,schacht:`<path d="M8 3v18M16 3v18M8 8h8M8 14h8" class="s"/>`},dx=e=>{let t=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);return t.setAttribute(`viewBox`,`0 0 24 24`),t.setAttribute(`aria-hidden`,`true`),t.classList.add(`symbol`),t.innerHTML=ux[e],t},fx=[{j:`1628`,t:`Erste Erwähnung`,x:`In der Dorfchronik von Seibersbach wird Bergbau in der Gegend erstmals erwähnt.`,q:[`lw10`]},{j:`1858`,t:`Unglück im Handschacht`,x:`Am 4. Juli sterben drei Bergleute in einem kleinen Schürfschacht an unterirdischen Gasen, zwei davon als Helfer. Daran erinnert „Gundlachs Kreuz“ an der Straße nach Weiler.`,q:[`hg19`]},{j:`1883`,t:`Das Grubenfeld Amalienhöhe`,x:`Am 15. März wird das Grubenfeld an den Mainzer Architekten Dr. Heinrich Claudius Geier verliehen. Mit fünf weiteren Verleihungen wächst sein Besitz auf rund 10 Millionen Quadratmeter.`,q:[`lw10`,`regio`]},{j:`1885`,t:`Erz in 18 Metern Tiefe`,x:`Bohrungen und Versuchsschächte in der Gewann „In der Eisenkaul“ treffen 18 Meter unter der Oberfläche auf ein Erzlager.`,q:[`lw10`]},{j:`1887`,t:`Abbau beginnt`,x:`Die Grube Amalienhöhe fördert erstes Manganerz.`,q:[`lw10`,`wp`]},{j:`1888`,t:`Der erste Maschinenschacht`,x:`Ein 50 Meter tiefer Schacht dient nur der Förderung. Die Bergleute steigen über eine in Sandstein gehauene Treppe ein. Der erste Förderturm ist aus Holz, die Fördermaschine läuft mit Dampf.`,q:[`lw10`,`lw14`]},{j:`1892`,t:`Bruchbau`,x:`Abgebaut wird nun von oben nach unten. Das Deckgebirge bricht hinterher: billig, aber mit Folgen für das Dorf.`,q:[`lw10`]},{j:`1898`,t:`Tod von Dr. Geier, Hermannschacht`,x:`Am 22. Januar stirbt Dr. Geier, sein Sohn Ernst führt die Grube weiter. Im selben Jahr entsteht der Hermannschacht auf Weilerer Gebiet.`,q:[`lw10`,`lw14`]},{j:`1903`,t:`Bergmannsverein „Glückauf“`,x:`Der Verein wird gegründet. Er überlebt die Grube um mehr als fünfzig Jahre.`,q:[`lw10`,`lw14`]},{j:`1904`,t:`Gewerkschaft Doktor Geier`,x:`Die Erben bringen den Betrieb in die „Gewerkschaft Braunsteinbergwerke Doktor Geier“ ein (nach anderer Quelle 1905).`,q:[`lw10`,`regio`]},{j:`1906`,t:`Eisernes Fördergerüst`,x:`Der Schacht Amalienhöhe erhält ein offenes Eisengerüst mit Wellblechdach.`,q:[`lw14`]},{j:`1908`,t:`Das Glockenwiesenlager`,x:`Östlich des Dorfes wird ein Erzlager entdeckt, das am Ende zwei Millionen Tonnen liefert. Es liegt teils unter dem Ort.`,q:[`lw10`]},{j:`1909`,t:`Dr. Ernst Esch wird Direktor`,x:`Mit dem Geologen beginnt der Aufschwung der Gruben.`,q:[`lw10`,`regio`]},{j:`1910`,t:`Das alte Dorf beginnt zu versinken`,x:`Mit dem Abbau im Glockenwiesenlager verschwinden nach und nach Häuser, die Oberstraße, der Bingerweg und der Erbacherweg. Die ersten Wasserlöcher entstehen.`,q:[`lw10`]},{j:`1912`,t:`Seilbahn zum Rhein`,x:`Eine 7.625 Meter lange Drahtseilbahn der Kölner Firma Pohlig bringt stündlich 60 Tonnen Erz von der Elisenhöhe über die Amalienhöhe zur Verladestelle bei Trechtingshausen. Auf dem Rückweg kommt Kohle herauf.`,q:[`lw10`,`hg3`]},{j:`1914`,t:`Rheinstollen`,x:`Beginn des gut drei Kilometer langen Stollens, der das Grubenwasser ohne Pumpen zum Rhein ableitet.`,q:[`wp`,`hg18`]},{j:`1916`,t:`Plan für die neue Zeche`,x:`Das Kriegsministerium fordert im August eine Neuanlage und trägt schließlich die Hälfte der Kosten. Im September beschließt der Grubenvorstand einen neuen Schacht 300 Meter nördlich des alten, auf sicherem Fels.`,q:[`lw10`]},{j:`1917`,t:`Baubeginn und Förderrekord`,x:`Im Frühjahr beginnt der Straubenschacht. Zeitweise arbeiten bis zu 3.000 Bauhandwerker am Stöckert und im Dorf. Die Gruben fördern 240.853 Tonnen, so viel wie nie wieder. Belegschaft: 1.018 Mann, dazu kommen womöglich Kriegsgefangene.`,q:[`lw10`]},{j:`1918`,t:`Mannesmann übernimmt die Führung`,x:`Der Generaldirektor der Mannesmannröhren-Werke wird Vorsitzender des Grubenvorstands. Ab 1927 gehört die Gewerkschaft dem Konzern ganz.`,q:[`lw10`]},{j:`1920`,t:`Das Zechenschloss geht in Betrieb`,x:`Im Februar fährt die neue Anlage der Darmstädter Architekten Georg Markwort und Eugen Seibert an, am 10. August die Seilbahnstation. Kosten: 4.076.355 Mark. Dr. Esch stirbt am 11. April.`,q:[`lw10`]},{j:`1929`,t:`Weltwirtschaftskrise`,x:`30.000 Tonnen Erz liegen auf Halde, am 1. Dezember steht die Förderung still. 1932 sind es im ganzen Jahr nur 2.750 Tonnen, der tiefste Stand der Geschichte.`,q:[`lw10`]},{j:`1933`,t:`„Ein Dorf versinkt“`,x:`Der Betrieb läuft mit 91 Mann wieder an. Eine Berliner Zeitschrift berichtet über das verschwindende Waldalgesheim.`,q:[`lw10`]},{j:`1937`,t:`Alte Kirche abgerissen`,x:`Die evangelische Dorfkirche fällt den Bergschäden zum Opfer. Reich und Grube teilen sich ab Juli die Schadenskosten.`,q:[`hg2`,`lw10`]},{j:`1944`,t:`Kriegsförderung mit Gefangenen`,x:`159.514 Tonnen Erz, der höchste Stand seit dem Ersten Weltkrieg. Französische und sowjetische Kriegsgefangene müssen in der Grube arbeiten.`,q:[`lw10`]},{j:`1945`,t:`Besetzung`,x:`Am 15. März besetzen alliierte Truppen Waldalgesheim und Weiler. Bis Dezember ruht die Förderung, danach kontrolliert die französische Militärregierung den Betrieb.`,q:[`lw10`]},{j:`1955`,t:`„Der Berg verdrängt ein Dorf“`,x:`60 Anwesen und 100 Hektar Ackerland sind verloren. Betroffene gründen eine Notgemeinschaft und klagen um Entschädigung.`,q:[`lw10`]},{j:`1959`,t:`Vom Erz zum Dolomit`,x:`Weil unter der 267-Meter-Sohle kaum noch Erz liegt, beginnt im Januar der planmäßige Dolomitabbau.`,q:[`lw10`]},{j:`1964`,t:`Drehrohrofen`,x:`Am 6. März geht nördlich der Straße eine über hundert Meter lange Drehrohrofenanlage für Sinterdolomit in Betrieb. Fundamente für einen zweiten Ofen bleiben ungenutzt.`,q:[`lw10`,`hg3`]},{j:`1967`,t:`Ende der Seilbahn`,x:`Im Juli wird die Seilbahn nach Trechtingshausen stillgelegt.`,q:[`lw10`]},{j:`1969`,t:`Dolomit-Rekord`,x:`351.380 Tonnen Rohdolomit, dazu 14.022 Tonnen Erz.`,q:[`lw10`]},{j:`1971`,t:`Schließung`,x:`Am 31. Dezember verlieren die letzten 172 Beschäftigten ihre Arbeit. Bilanz: 5.534.280 Tonnen Eisenmanganerz und 2.613.253 Tonnen Dolomit. Stahlwerke brauchten durch ein neues Verfahren kaum noch Dolomit.`,q:[`lw10`]},{j:`1973`,t:`Löwen auf der Zeche?`,x:`Die Gemeinde plant einen 200 Hektar großen Safaripark. Der Investor erweist sich als unseriös.`,q:[`lw10`]},{j:`1977`,t:`Kurt Lipps rettet die Gebäude`,x:`Der Unternehmer kauft das Gelände, vermietet Gebäude und öffnet zeitweise ein Besucherbergwerk. 1978 feiert der Zechenhof das erste Knappenfest. (Eine andere Ausgabe des Magazins nennt 1976 als Kaufjahr.)`,q:[`lw10`,`lw4`,`regio`]},{j:`1982`,t:`Denkmalschutz`,x:`Am 28. Dezember wird das Bergwerk als Kulturdenkmal geschützt.`,q:[`lw10`]},{j:`1998`,t:`Theater im Ehrenhof`,x:`Bis 2004 spielt eine Laiengruppe unter den Kastanien vor bis zu 250 Zuschauern.`,q:[`lw13`]},{j:`2002`,t:`Welterbe und Zwangsversteigerung`,x:`Das Obere Mittelrheintal wird UNESCO-Welterbe, die Grube gehört dazu. Im Dezember geht die Anlage für 100.000 Euro an Martin Perger und einen Partner.`,q:[`lw10`]},{j:`2003`,t:`Feuer und Naturschutz`,x:`Am 5. September brennen Werkstatt und Garagen aus. Die Gemeinde kauft das Bruchgelände unterhalb der Grube, es wird Naturschutzgebiet.`,q:[`lw10`,`regio`]},{j:`2012`,t:`Der Turm wird entkleidet`,x:`Ab April wird die Verkleidung abgenommen, auch Helm und Feuerschale verschwinden. Der Wasserbehälter oben bleibt auf Fotos von 2012 und 2013 noch verkleidet.`,q:[`regio`,`wp`]},{j:`2013`,t:`Der Förderturm fällt`,x:`Am 20. Dezember stürzt der Turm beim Abriss auf Erzsilo und Maschinenhaus und beschädigt beide schwer (nach anderen Quellen Anfang 2014). Auflage: Wiederaufbau bis Ende 2030.`,q:[`lw10`,`regio`,`wp`]},{j:`2022`,t:`Campingplatz und offene Zukunft`,x:`Für die alte Halde wird ein Campingplatz beraten. Der Bürgermeister geht nicht mehr davon aus, dass der Turm wieder aufgebaut wird.`,q:[`lw10`]},{j:`heute`,t:`Zechenschloss und Ruine`,x:`Zechenhaus, Herberge und Saalbau sind teils renoviert und vermietet. Silo, Maschinenhaus und Werkstatt verfallen. Das Gelände ist Privatbesitz, Betreten nur mit Erlaubnis.`,q:[`lw10`,`lw4`]}],px=[{j:1895,k:`1890er`,t:`Die erste Grube`,x:`Der Mainzer Architekt Dr. Heinrich Claudius Geier findet 1885 Manganerz in 18 Metern Tiefe, direkt neben dem Dorf. Ein hölzerner Förderturm, eine Dampfmaschine, ein paar Schuppen: So beginnt der Abbau am Fuß des Stöckert.`,von:[222,-560,352],nach:[104,-385,302],q:[`lw10`,`lw14`],s:1887},{j:1914,k:`1912`,t:`Eine Seilbahn zum Rhein`,x:`Die Grube wächst. Seit August 1912 schweben Loren über den Binger Wald zu den Schiffen am Rhein. 1914 beginnt der Bau des Rheinstollens, der das Wasser ohne Pumpen abführen soll. Im Dorf zeigen die ersten Häuser Risse.`,von:[-60,-600,372],nach:[140,-330,315],q:[`lw10`,`wp`],s:1909},{j:1918.7,k:`1918`,t:`Großbaustelle im Krieg`,x:`Ohne Importe braucht das Reich deutsches Mangan. Es zahlt die Hälfte einer neuen Zeche, 300 Meter weiter nördlich auf festem Fels. Bis zu 3.000 Bauleute arbeiten mitten im Krieg, unter Tage auch russische Kriegsgefangene. 1917 kommen 240.853 Tonnen Erz aus der Grube, der Rekord für alle Zeiten.`,von:[-165,-250,428],nach:[50,-85,348],q:[`lw10`,`wp`],s:1916},{j:1921,k:`1920`,t:`Das Zechenschloss`,x:`Die Darmstädter Architekten Markwort und Seibert bauen ein Bergwerk wie ein Barockschloss: Tor mit zwei Pavillons, Ehrenhof mit Brunnen, spiegelbildliche Villen. Dahinter steckt moderne Technik aus Sichtbeton und Stahl.`,von:[-118,-76,372],nach:[50,-75,353],q:[`regio`,`lw10`],s:1920},{j:1931,k:`1931`,t:`Krise auf dem Berg, Risse im Dorf`,x:`Das Erz findet keine Käufer. Erst steht die Förderung still, dann kommt 1932 mit 2.750 Tonnen der tiefste Stand der Geschichte. Im Tal verschwinden Straßen im Bruchgelände. Eine Berliner Zeitschrift schreibt 1933: „Ein Dorf versinkt“.`,von:[-420,-1010,440],nach:[-60,-430,300],q:[`lw10`,`regio`],s:1928},{j:1944,k:`1944`,t:`Rüstung und Zwangsarbeit`,x:`Für die Aufrüstung wird der Sicherheitspfeiler unter dem Dorf zweimal verkleinert, 1938 und 1941. Französische und sowjetische Kriegsgefangene müssen in die Grube. 1944 erreicht die Förderung 159.514 Tonnen. Am 15. März 1945 besetzen alliierte Truppen den Ort.`,von:[-70,-290,392],nach:[72,-112,356],q:[`lw10`,`wp`,`regio`],s:1937},{j:1955,k:`1955`,t:`Der Berg verdrängt ein Dorf`,x:`60 Anwesen und 100 Hektar Ackerland sind verloren. Der Bund zahlt nicht weiter, also gründen die Betroffenen 1955 eine Notgemeinschaft und ziehen vor Gericht. Unter der tiefsten Sohle gibt es kaum noch Erz, der erste Liefervertrag für Dolomit ist schon unterschrieben.`,von:[-590,-880,372],nach:[-190,-600,280],q:[`lw10`,`wp`],s:1946},{j:1966,k:`1966`,t:`Das Dolomitwerk`,x:`Das Erz geht zur Neige, also verkauft die Zeche nun das Gestein daneben. 1964 geht nördlich der Straße ein über hundert Meter langer Drehrohrofen in Betrieb. Schräge Bandbrücken tragen das Gestein quer über das Gelände.`,von:[-95,170,468],nach:[165,-25,352],q:[`lw10`,`hg3`],s:1959},{j:1978,k:`1978`,t:`Still, aber gerettet`,x:`Am 31. Dezember 1971 verlieren die letzten 172 Beschäftigten ihre Arbeit. Ein Safaripark wird geplant und platzt. 1977 kauft der Unternehmer Kurt Lipps das Gelände, vermietet Gebäude und zeigt Besuchern die Grube. 1982 kommt der Denkmalschutz.`,von:[-70,-40,366],nach:[50,-80,354],q:[`lw10`,`regio`],s:1972},{j:2014,k:`2014`,t:`Der Turm fällt`,x:`Der Rost war stärker. Am 20. Dezember 2013 wird das Wahrzeichen mit einem Stahlseil umgerissen und stürzt auf Silo und Maschinenhaus. Bis Ende 2030 soll es einen Nachbau geben. Der Bürgermeister rechnet nicht mehr damit.`,von:[128,10,398],nach:[72,-104,349],q:[`lw10`,`wp`],s:2012},{j:2026,k:`Heute`,t:`Schloss und Ruine`,x:`Zechenhaus, Herberge und Saalbau sind teils renoviert und bewohnt, Silo und Werkstatt verfallen. Das Ensemble gehört zum UNESCO-Welterbe Oberes Mittelrheintal. Wo das alte Dorf stand, liegen Weiher unter Naturschutz. Das Zechengelände ist Privatbesitz.`,von:[-190,-330,470],nach:[50,-85,350],q:[`lw10`,`regio`],s:2015}],mx=fx.map(e=>({...e,n:e.j===`heute`?hy:+e.j})).filter(e=>e.n>=my),hx=e=>mx.findLast(t=>t.n<=e+.01),gx=e=>px.findLast(t=>t.s<=e)??px[0],_x={zechenhaus:{n:`Zechenhaus`,z:`1918 bis heute`,o:`ueber`,p:[-1,-97,363],x:`Sitz der Verwaltung und des Direktors. Die Villa steht südlich der Mittelachse, ihr Gegenstück ist die Herberge. Der Rundturm an der Südwestecke erweiterte die Büros von Direktor und Prokurist. Heute ist das Haus renoviert und bewohnt.`,q:[`regio`,`wp`],s:`Grundriss aus dem amtlichen Gebäudemodell, Höhen, Fenster und Gauben aus Fotos berechnet.`},herberge:{n:`Herberge`,z:`1918 bis heute`,o:`ueber`,p:[3,-38,364],x:`Trotz des Namens kein Gasthaus: Hier lagen Baubüro, Beamtenkasino und Wohnungen. Die Ausführung ist sparsamer als beim Zechenhaus, mit weniger Fensterachsen und ohne Rundturm. In den 1950er-Jahren wurde daraus ein reines Wohnhaus.`,q:[`regio`,`wp`],s:`Grundriss aus dem amtlichen Gebäudemodell, Höhen, Fenster und Gauben aus Fotos berechnet.`},pfoertner:{n:`Pförtnerpavillon`,z:`1919 bis heute`,o:`ueber`,p:[-19,-79,355],x:`Der südliche der beiden achteckigen Torbauten. Hier kontrollierte der Pförtner Marken und Stempelkarten. Ein geschwungener Gang führt zum Zechenhaus. Die beiden Pavillons greifen das Torhaus barocker Schlösser auf.`,q:[`regio`,`lw10`],s:`Grundriss aus dem amtlichen Gebäudemodell, Maße und Dachform nach Fotos von 1920 bis 2012.`},verband:{n:`Verbandspavillon`,z:`1919 bis heute`,o:`ueber`,p:[-20,-58,355],x:`Der nördliche Torbau nahm Verletzte und Tote auf: Im Bogengang lag das Verbandszimmer, im Achteck die Totenkammer.`,q:[`regio`,`lw10`],s:`Grundriss aus dem amtlichen Gebäudemodell, Maße und Dachform nach Fotos von 1920 bis 2012.`},saalbau:{n:`Saalbau`,z:`1919 bis heute`,o:`ueber`,p:[36,-18,370],x:`Der aufwendigste Bau der Zeche: Speisesaal, Festhalle, Theater und Vortragsraum in einem. Hohe Rundbogenfenster durchbrechen die Dachtraufe, auf dem First sitzt ein Glockentürmchen. Ein so großer Speisesaal für Bergleute war ungewöhnlich, meist aßen sie unter Tage.`,q:[`regio`,`lw10`],s:`Grundriss aus dem amtlichen Gebäudemodell, Höhen, Fenster und Gauben aus Fotos berechnet.`},maschinenhaus:{n:`Maschinenhaus`,z:`1918 bis heute, Dach 2013 zerstört`,o:`ueber`,p:[65,-66,363],x:`Es schließt den Ehrenhof nach Osten ab. Drei Hallen aus Stahl stecken hinter einer strengen Steinfassade. Hier liefen Fördermaschine und Kompressoren, dazu kamen Schmiede, Gießerei und Schlosserei. Beim Abriss des Förderturms wurde der südliche Querbau schwer beschädigt.`,q:[`regio`,`lw10`,`wp`],s:`Grundriss aus dem amtlichen Gebäudemodell, Höhen aus Fotos berechnet, Hofseite nach Fotos von 2006.`},betriebsgebaeude:{n:`Betriebsgebäude`,z:`1918 bis heute`,o:`ueber`,p:[33,-119,361],x:`Der Weg jeder Schicht: Magazin, Lohnhalle und Waschkaue unter einem Dach. In der 323 Quadratmeter großen Kaue zogen 792 Bergleute ihre Kleider an Aufzügen unter die Decke. Der Bau folgt dem Muster einer dreischiffigen Basilika mit vieleckigem Chor im Westen. Die Dachgauben verschwanden später, dafür kam ein drittes Fensterband.`,q:[`regio`,`lw10`],s:`Fassade aus Foto von 2012 eingemessen. Der Zeitpunkt des Umbaus (im Modell 1972) ist geschätzt.`},silo:{n:`Erzsilo und Schachthalle`,z:`1919 bis heute, seit 2013 beschädigt`,o:`ueber`,p:[98,-116,367],x:`Der größte Bau der Anlage, und der modernste: roher Sichtbeton, unverputzt und ungestrichen, mit einem Glasband im First. Das Erz kam aus dem Schacht, wurde hier gebunkert und in die Loren der Seilbahn verladen. Der stürzende Förderturm durchschlug 2013 das Dach der Schachthalle. Später brach sie ganz ein.`,q:[`regio`,`lw10`,`wp`],s:`Grundriss aus dem amtlichen Gebäudemodell, Höhen, Achsen und Wandaufbau aus neun Fotos berechnet, Schadensbild nach Luftbild. Im Januar 2014 standen die Wände der Schachthalle laut Foto noch, das Jahr ihres Einsturzes (im Modell 2018) ist geschätzt.`,k:`Erzsilo`},turm:{n:`Förderturm über dem Straubenschacht`,z:`1919 bis 20. Dezember 2013`,o:`ueber`,p:[66,-116,396],x:`Das Wahrzeichen von Waldalgesheim, fast 50 Meter hoch. Ein Stahlgerüst trug Leichtbetonplatten, oben saß ein Wasserbehälter mit Galerie, Schweifhelm und Feuerschale. Spätestens in den 1960er-Jahren fehlte die Verkleidung in der Mitte. 2012 wurden Helm und Schale abgenommen, 2013 riss man das rostende Gerüst mit einem Stahlseil um. Laut Auflage müsste es bis Ende 2030 ersetzt sein.`,q:[`regio`,`wp`,`lw10`],s:`Breite und Höhe aus Fotos berechnet. Wann die Verkleidung schrittweise fiel, ist nur durch Bilder eingegrenzt.`,k:`Förderturm`},werkstatt:{n:`Werkstatt und Garagen`,z:`1920 bis zum Brand am 5. September 2003`,o:`ueber`,p:[99,-20,360],x:`Der letzte Bau der Anlage blieb schlicht: Backstein ohne Putz, vermutlich weil nach dem Krieg das Geld fehlte. Ein Feuer zerstörte ihn 2003 fast vollständig. Seither stehen nur Mauern.`,q:[`regio`,`lw10`],s:`Grundriss aus dem amtlichen Gebäudemodell, Dach vor dem Brand nach Luftbild.`},garagen:{n:`Garagenzeile`,z:`nach dem Krieg bis 2013`,o:`ueber`,p:[70,-104,350],x:`Ein flacher Anbau vor dem Silo, zu sehen auf Fotos von 2012.`,q:[`commons`],s:`Lage aus Foto, Baujahr geschätzt.`},hof:{n:`Ehrenhof mit Brunnen`,z:`1920 bis heute`,o:`ueber`,p:[36,-66,352],x:`Die Gebäude stehen fast spiegelbildlich um einen Hof, wie bei einem Barockschloss. Der Brunnen war zugleich Technik: Seine Becken dienten als Kühlteich. Von 1998 bis 2004 spielte hier unter Kastanien eine Laientheatergruppe.`,q:[`regio`,`wp`,`lw13`],s:`Becken nach amtlichem Luftbild und Foto von 2006, Zaun nach Fotos von 1920, Bepflanzung um 1920 frei ergänzt.`},holzplatz:{n:`Holzplatz`,z:`1920 bis in die 1950er-Jahre`,o:`ueber`,p:[100,-45,354],x:`Grubenholz für den Ausbau der Strecken. Auf Luftbildern von 1931 liegt es in langen Stapeln östlich des Maschinenhauses.`,q:[`regio`],s:`Lage nach Luftbild 1931, Anzahl der Stapel frei.`},garten:{n:`Gärten und Gewächshaus`,z:`1920er bis 1950er-Jahre`,o:`ueber`,p:[60,-160,345],x:`Am Südhang unter dem Betriebsgebäude zeigt das Luftbild von 1931 Beete, Obstbäume und ein Gewächshaus.`,q:[`regio`],s:`Nach Luftbild 1931.`,k:`Gärten`},schaltanlage:{n:`Schaltanlage`,z:`1964 bis heute`,o:`ueber`,p:[154,-54,356],x:`Flachbau aus der Dolomitzeit.`,q:[`lod2`],s:`Grundriss aus dem amtlichen Gebäudemodell, Nutzung vermutet.`},halde:{n:`Große Halde`,z:`Ende der 1920er bis Ende der 1930er-Jahre`,o:`ueber`,p:[200,-162,360],x:`Ein Luftbild von 1931 zeigt südöstlich des Silos einen Kegel, der rund 28 Meter hoch war. In der Krise lagen 1929 auch 30.000 Tonnen unverkauftes Erz auf der Zeche.`,q:[`regio`,`lw10`],s:`Lage und Höhe aus dem Luftbild berechnet. Ob Erz oder Abraum, ist nicht belegt.`},station:{n:`Seilbahnstation`,z:`10. August 1920 bis 1967`,o:`ueber`,p:[142,-114,360],x:`Unter der Zimmerhalle wurden die Loren beladen. Von hier liefen sie über den Binger Wald zum Rhein.`,q:[`lw10`,`regio`],s:`Umriss nach Luftbild 1931, Technik schematisch.`},winkelstation:{n:`Winkelstation`,z:`1920 bis 1967`,o:`ueber`,p:[147,-161,352],x:`Hier bog die Seilbahn von der Elisenhöhe nach Norden ab.`,q:[`lw10`,`wp`],s:`Lage aus Wikipedia-Koordinaten, Form schematisch.`},seilbahn:{n:`Seilbahn zum Rhein`,z:`8. August 1912 bis Juli 1967`,o:`ueber`,p:[-60,1200,480],x:`7.625 Meter von der Elisenhöhe über die Amalienhöhe bis zur Verladestelle bei Trechtingshausen. Gebaut von der Kölner Firma Pohlig, schaffte sie 60 Tonnen Erz pro Stunde. Auf dem Rückweg brachte sie Kohle mit. Mit der neuen Zeche wurde die Trasse 1920 verlegt.`,q:[`lw10`,`hg3`,`wp`],s:`Endpunkte belegt, Trasse nach Karten, Stützen im gleichmäßigen Abstand ergänzt.`,k:`Seilbahn`},verladung:{n:`Verladestelle Trechtingshausen`,z:`1912 bis 1967`,o:`ueber`,p:[-188,6476,110],x:`Eine Stahlbrücke mit Ausleger ragte über den Rhein. Hier wurde das Erz in Rheinkähne umgeladen.`,q:[`anschnitt`,`wp`],s:`Lage aus Koordinaten, Form nach Foto im „Anschnitt“.`},ofen:{n:`Drehrohrofen`,z:`6. März 1964 bis 1971`,o:`ueber`,p:[226,34,372],x:`Ein über hundert Meter langes, leicht geneigtes Stahlrohr drehte sich langsam über der Flamme und brannte Dolomit zu Sinterdolomit, dem Futter für Stahlöfen. Nach wenigen Jahren stellten die Stahlwerke ihr Verfahren um, und die Anlage wurde überflüssig.`,q:[`lw10`,`hg3`,`hktk`],s:`Lage aus Karte von 1980 und Luftbild der 1960er, Maße des Ofens geschätzt.`},ofen2:{n:`Fundamente für den zweiten Ofen`,z:`1964 bis in die 1980er-Jahre`,o:`ueber`,p:[222,50,358],x:`Geplant waren zwei Öfen. Der zweite kam nie, nur seine Sockel standen.`,q:[`lw10`,`hg3`],s:`Existenz belegt, genaue Lage geschätzt.`,k:`Fundamente`},ofenturm:{n:`Ofenkopf mit Aufgabeturm`,z:`1964 bis in die 1970er-Jahre`,o:`ueber`,p:[287,38,402],x:`Über Bänder kam der Dolomit nach oben und fiel in das hohe Ende des Ofens. Zwei Kamine führten den Rauch ab.`,q:[`lw10`],s:`Nach Luftbild der 1960er-Jahre.`},brennerhaus:{n:`Brennerhaus`,z:`1964 bis in die 1970er-Jahre`,o:`ueber`,p:[161,31,364],x:`Am tiefen Ende des Rohrs brannte die Flamme, daneben kühlte der fertige Sinter ab.`,q:[`lw10`,`hktk`],s:`Nach Karte und Luftbild.`},dolomitsilos:{n:`Dolomitsilos`,z:`1964 bis in die 1980er-Jahre`,o:`ueber`,p:[105,-77,376],x:`Vier Betonröhren neben dem Maschinenhaus sammelten das gebrochene Gestein.`,q:[`lw10`,`hktk`],s:`Nach Karte von 1980 und Luftbild der 1960er-Jahre.`},bandturm:{n:`Bandturm`,z:`1964 bis in die 1980er-Jahre`,o:`ueber`,p:[125,-42,366],x:`Hier wechselten die Förderbänder die Richtung.`,q:[`lw10`],s:`Nach Luftbild der 1960er-Jahre.`},bandbruecken:{n:`Bandbrücken`,z:`1964 bis in die 1970er-Jahre`,o:`ueber`,p:[200,-18,386],x:`Schräge Brücken trugen das Gestein über die Straße hinweg zum Ofen.`,q:[`lw10`],s:`Nach Luftbild der 1960er-Jahre.`},tanks:{n:`Öltanks`,z:`1964 bis in die 1970er-Jahre`,o:`ueber`,p:[225,-48,360],x:`Zwei runde Behälter, vermutlich für das Heizöl des Ofens.`,q:[`lw10`],s:`Nach Luftbild, Nutzung vermutet.`},dolomithalde:{n:`Dolomithalde`,z:`1960er-Jahre`,o:`ueber`,p:[190,-60,356],x:`1969 kamen 351.380 Tonnen Rohdolomit aus der Grube, so viel wie nie.`,q:[`lw10`],s:`Größe geschätzt.`},lkw:{n:`Fahrzeuge`,z:`1960er-Jahre`,o:`ueber`,x:`Nach dem Ende der Seilbahn 1967 lief der Abtransport über die Straße.`,q:[`lw10`],s:`Zur Belebung ergänzt.`},altschacht:{n:`Alter Förderturm Amalienhöhe`,z:`1890 bis um 1920`,o:`beide`,p:[107,-381,320],x:`Der erste Förderturm war aus Holz, 1906 folgte ein offenes Eisengerüst mit zwei Seilscheiben. Der Schacht lag mitten im Erz, und das wurde ihm zum Verhängnis: Der Abbau ließ den Boden absacken. Heute liegt die Stelle im Bruchgelände.`,q:[`lw14`,`wp`,`anschnitt`],s:`Lage auf etwa 40 Meter genau, Form nach zwei Fotos im „Anschnitt“.`,k:`Alter Förderturm`},altbruecke:{n:`Förderbrücke der alten Anlage`,z:`um 1909 bis 1921`,o:`ueber`,p:[120,-372,306],x:`Eine mit Wellblech verkleidete Brücke auf Stützen brachte die Hunte vom Schacht zur Verladung.`,q:[`anschnitt`],s:`Nach Foto um 1912.`},altmaschine:{n:`Altes Maschinenhaus`,z:`um 1890 bis in die 1920er-Jahre`,o:`ueber`,p:[80,-378,302],x:`Bruchsteinbau für die Dampfmaschine. Zwei Ventilatoren versorgten die Grube mit Luft.`,q:[`anschnitt`,`lw14`],s:`Nach Foto um 1912.`},altbauten:{n:`Alte Tagesanlage`,z:`um 1890 bis in die 1940er-Jahre`,o:`ueber`,p:[120,-430,298],x:`Werkstätten, Lager und Wohnhäuser rund um den ersten Schacht. Später nutzte die Zeche den Platz als Landwirtschaftshof, bis Bergschäden 1942 den Umzug erzwangen.`,q:[`lw10`,`hktk`],s:`Grundrisse aus der Karte von 1916, Aussehen frei ergänzt.`},althalde:{n:`Alte Halden`,z:`um 1891 bis in die 1930er-Jahre`,o:`ueber`,p:[130,-398,296],x:`Abraum, Erz und Kohle der ersten Grube.`,q:[`hktk`],s:`Lage nach Karten, Größe geschätzt.`},holzplatz_alt:{n:`Alter Holzplatz`,z:`um 1890 bis 1921`,o:`ueber`,x:`Stempelholz für die Strecken.`,q:[`anschnitt`],s:`Nach Foto um 1912.`},straubenschacht:{n:`Straubenschacht`,z:`ab 1917`,o:`unter`,p:[66,-116,262],x:`Der Hauptschacht hat fünf Meter Durchmesser. Er steht im harten Quarzit des Stöckert statt im Erz und blieb darum heil. 1925 war er 211 Meter tief, 1929 erreichte er mit 267 Metern die Rheinsohle. Der Name kommt vom Flurstück „In den Strauben“.`,q:[`wp`,`lw10`],s:`Lage, Durchmesser und Teufen belegt.`},schacht_wald:{n:`Schacht Waldalgesheim`,z:`ab 1904`,o:`unter`,p:[584,-525,260],x:`Einer der Schächte im Osten des Grubenfelds, begonnen 1904.`,q:[`wp`],s:`Lage auf etwa 60 Meter genau, Teufe angenommen.`},weiler:{n:`Schacht Weiler-West`,z:`ab 1908, bis zur Rheinsohle 1958`,o:`unter`,p:[1074,-460,230],x:`Hauptschacht der Nachbargrube Elisenhöhe. Direkt daneben begann ab 1912 die Seilbahn zum Rhein.`,q:[`wp`,`lw14`],s:`Lage und Endteufe belegt.`},kaes:{n:`Wetterschacht Kaes`,z:`ab 1924`,o:`unter`,p:[-658,-740,280],x:`Er brachte frische Luft bis zur Gelbsohle.`,q:[`wp`],s:`Lage und Teufe belegt.`},blindschacht:{n:`Blindschächte`,z:`ab 1921`,o:`unter`,x:`Schächte, die nie ans Tageslicht kommen. Sie verbinden die Sohlen miteinander.`,q:[],s:`Schematisch.`},altbaue:{n:`Alte Baue`,z:`1887 bis 1917`,o:`unter`,p:[100,-430,256],x:`Die ersten Strecken lagen nur 18 bis 60 Meter unter der Oberfläche. Anfangs stiegen die Bergleute über eine in Sandstein gehauene Treppe hinab. Ab 1892 wurde von oben nach unten abgebaut, das Deckgebirge brach planmäßig nach.`,q:[`lw10`,`wp`],s:`Schematisch, nur die Lage am alten Schacht ist belegt.`},orange:{n:`Orangesohle`,z:`ab etwa 1918`,o:`unter`,p:[90,-330,258],x:`Die oberste der fünf Hauptsohlen. Seit 1914 tragen sie Namen nach den Farben des Regenbogens.`,q:[`wp`],s:`Existenz belegt. Die Teufe von 88 Metern ist angenommen.`},gelb:{n:`Gelbsohle, 115 Meter`,z:`ab etwa 1919`,o:`unter`,p:[250,-430,232],x:`Von hier aus begann der Abbau unter der neuen Zeche. Im Westen reichte sie bis zum Wetterschacht Kaes.`,q:[`wp`],s:`Teufe belegt, Verlauf schematisch.`},gruen:{n:`Grünsohle, 134 Meter`,z:`ab 1934`,o:`unter`,p:[480,-472,213],x:`Aufgefahren, als die Stahlwerke wieder mehr Manganerz verlangten.`,q:[`wp`],s:`Teufe und Jahr belegt, Verlauf schematisch.`},blau:{n:`Blausohle`,z:`ab etwa 1925`,o:`unter`,p:[330,-440,136],x:`1925 war der Schacht 211 Meter tief. Im Modell liegt die Blausohle auf diesem Stand.`,q:[`wp`],s:`Existenz belegt. Die Teufe von 211 Metern ist angenommen.`},violett:{n:`Violettsohle, 267 Meter`,z:`ab 1929`,o:`unter`,p:[560,-482,80],x:`Die tiefste Sohle, auch Rheinsohle genannt. Sie liegt auf rund 77 Metern über dem Meer, gerade so hoch, dass das Grubenwasser von selbst zum Rhein läuft. Unter ihr fand man kaum noch Erz.`,q:[`wp`,`lw10`],s:`Teufe belegt, Verlauf schematisch.`,k:`Violettsohle`},rheinstollen:{n:`Rheinstollen`,z:`1914 begonnen, 1929 mit dem Schacht verbunden`,o:`unter`,p:[1010,640,84],x:`3.300 Meter lang, vom Rhein bei Bingerbrück bis unter die Zeche. Er führt das Grubenwasser ohne Pumpen ab, bis heute, fünfzig Jahre nach der Schließung.`,q:[`wp`,`hg18`],s:`Mundloch, Länge und Daten belegt. Der Verlauf dazwischen ist gezeichnet, im Modell etwas kürzer als überliefert.`},erzkoerper:{n:`Eisenmanganerz`,z:`abgebaut 1887 bis 1971`,o:`unter`,p:[440,-466,180],x:`Mangan macht Stahl zäh und hart, darum war das Erz in beiden Weltkriegen so begehrt. Insgesamt kamen 5.534.280 Tonnen heraus. Bewege den Zeitregler: Die Blöcke verschwinden in der Reihenfolge des Abbaus.`,q:[`lw10`,`wp`],s:`Lage und Einfallen nach Beschreibung, Form schematisch.`,k:`Erzlager`},dolomitlager:{n:`Dolomit`,z:`abgebaut 1959 bis 1971`,o:`unter`,p:[520,-528,108],x:`Das Gestein unter dem Erz wurde zum Hauptprodukt, als das Erz zur Neige ging. 2.613.253 Tonnen wurden in großen Kammern gewonnen.`,q:[`lw10`,`wp`],s:`Kammern schematisch.`,k:`Dolomitlager`},geologie:{n:`Geologischer Schnitt`,z:``,o:`unter`,x:`Links die Erzmulde im Süden, rechts der Stöckert: Im harten Taunusquarzit steht der Schacht sicher, das Erz liegt daneben auf mürbem Dolomit unter tertiärem Sand. Wo Erz fehlt, bricht der Sand nach. So entstanden die Weiher.`,q:[`anschnitt`,`lw10`],s:`Schematisch nach Beschreibungen.`},dorf:{n:`Altes Dorf Waldalgesheim`,z:`bis in die 1950er-Jahre`,o:`ueber`,p:[-215,-640,300],x:`Der alte Ortskern lag zum Teil auf dem Erz. Haus für Haus, Straße für Straße gaben die Bewohner auf. Bis 1955 waren 60 Anwesen und 100 Hektar Ackerland verloren. Das neue Dorf entstand weiter südlich, geplant vom selben Büro wie die Zeche.`,q:[`lw10`,`wp`,`hktk`],s:`Grundrisse aus der Karte von 1916, Abbruchjahre aus späteren Karten geschätzt.`,k:`Altes Dorf`},bruch:{n:`Bruchgelände und Weiher`,z:`ab etwa 1910`,o:`ueber`,p:[-20,-590,290],x:`Wo Stollen einbrachen, sackte der Boden ab und füllte sich mit Wasser. Heute steht das Gelände unter Naturschutz, die Gemeinde kaufte es 2003.`,q:[`regio`,`lw10`,`hktk`],s:`Heutiges Relief aus Laserscan, frühere Zustände aus Karten geschätzt.`,k:`Bruchgelände`}},vx=`turm.zechenhaus.silo.saalbau.maschinenhaus.herberge.betriebsgebaeude.ofen.altschacht.dorf.bruch.seilbahn.verladung.halde.station.ofenturm.dolomitsilos.werkstatt.straubenschacht.violett.gelb.erzkoerper.rheinstollen.gruen.blau.orange.dolomitlager`.split(`.`),yx=[`winkelstation`,`station`,`garten`,`schaltanlage`],bx=e=>e.k??e.n.split(`,`)[0],xx=Math.PI/180,Sx=(e,t)=>e.datei?`./fotos/${t&&e.klein||e.datei}`:null,Cx=e=>new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=n,r.src=e}),wx=JSON.parse(`[{"id":"wp","art":"Lexikon","titel":"Grube Amalienhöhe","autor":"Wikipedia-Autoren","jahr":"Stand 12/2026","url":"https://de.wikipedia.org/wiki/Grube_Amalienhöhe","lizenz":"CC BY-SA 4.0","recht":"frei","inhalt":"Überblick, Baubeschreibung, Koordinaten der Schächte, Stollen und Seilbahnstationen, Betriebsgeschichte"},{"id":"wp-bw","art":"Lexikon","titel":"Liste von Bergwerken im Landkreis Mainz-Bingen","autor":"Wikipedia-Autoren","jahr":"Stand 12/2026","url":"https://de.wikipedia.org/wiki/Liste_von_Bergwerken_im_Landkreis_Mainz-Bingen","lizenz":"CC BY-SA 4.0","recht":"frei","inhalt":"Schächte, Teufen, Betriebszeiten, Koordinaten"},{"id":"wp-kd","art":"Lexikon","titel":"Liste der Kulturdenkmäler in Waldalgesheim","autor":"Wikipedia-Autoren","jahr":"Stand 12/2026","url":"https://de.wikipedia.org/wiki/Liste_der_Kulturdenkmäler_in_Waldalgesheim","lizenz":"CC BY-SA 4.0","recht":"frei","inhalt":"Denkmalzonen, Baujahre, Kurzbeschreibungen"},{"id":"commons","art":"Bildarchiv","titel":"Kategorie Grube Amalienhöhe und verwandte Dateien","autor":"verschiedene Fotografen, siehe Bildnachweis","jahr":"1920–2014","url":"https://commons.wikimedia.org/wiki/Category:Grube_Amalienhöhe","lizenz":"je Bild: gemeinfrei, CC0, CC BY 3.0, CC BY-SA 3.0/4.0","recht":"frei","inhalt":"Fotos, Lageplan, Aufnahmen von 1920 und 1928"},{"id":"regio","art":"Webseite","titel":"Grube Amalienhöhe / Grube Dr. Geier","autor":"Jonathan Bugert M.A., Institut für Geschichtliche Landeskunde Rheinland-Pfalz e. V.","jahr":"20.08.2025","url":"https://www.regionalgeschichte.net/mittelrhein/waldalgesheim/kulturdenkmaeler/grube-amalienhoehedr-geier.html","lizenz":"Text © IGL; Luftbilder 1931: Landesarchiv NRW, CC BY-SA 4.0","recht":"geschuetzt","inhalt":"Ausführliche Baubeschreibung jedes Gebäudes, Bergschäden, zwei Luftbilder von 1931"},{"id":"regio-ort","art":"Webseite","titel":"Waldalgesheim","autor":"Institut für Geschichtliche Landeskunde Rheinland-Pfalz e. V.","jahr":"Stand 12/2026","url":"https://www.regionalgeschichte.net/mittelrhein/waldalgesheim.html","lizenz":"© IGL","recht":"geschuetzt","inhalt":"Ortsgeschichte, Kirchen, Umsiedlung"},{"id":"gemeinde","art":"Webseite","titel":"Geschichte der Gemeinde Waldalgesheim","autor":"Ortsgemeinde Waldalgesheim","jahr":"Stand 12/2026","url":"https://waldalgesheim.de/gemeinde/geschichte/","lizenz":"© Ortsgemeinde Waldalgesheim","recht":"geschuetzt","inhalt":"Ortschronik, Bergbau, Brand 2003, Fotos"},{"id":"lw10","art":"Zeitschrift","titel":"Lebendiges Waldalgesheim Nr. 10, S. 26–35 (Bergwerksgeschichte)","autor":"Verein der Heimatfreunde Waldalgesheim e. V.","jahr":"2021","url":"https://heimatfreunde-waldalgesheim.de/wp-content/uploads/Magazine/LebendigesWaldalgesheim-Nr10-Einzelseiten.pdf","lizenz":"© Heimatfreunde Waldalgesheim / Autoren","recht":"geschuetzt","inhalt":"Wichtigste Textquelle: Betriebsgeschichte mit Zahlen, Bau der Übertageanlage, Luftbild der 1960er-Jahre, Abriss des Förderturms"},{"id":"lw4","art":"Zeitschrift","titel":"Lebendiges Waldalgesheim Nr. 4, S. 4–7 („Hat das Bergwerk eine Zukunft?“)","autor":"Dr. Gerhard Hanke u. a.","jahr":"2017","url":"https://heimatfreunde-waldalgesheim.de/wp-content/uploads/Magazine/LebendigesWaldalgesheim-Nr4.pdf","lizenz":"© Heimatfreunde Waldalgesheim / Autoren","recht":"geschuetzt","inhalt":"Eigentumsverhältnisse, Kurt Lipps, Zustand der Anlage"},{"id":"lw8","art":"Zeitschrift","titel":"Lebendiges Waldalgesheim Nr. 8, S. 32–34 („St. Barbara“)","autor":"Erich Naujack","jahr":"2019","url":"https://heimatfreunde-waldalgesheim.de/wp-content/uploads/Magazine/LebendigesWaldalgesheim-Nr8-Einzelseiten.pdf","lizenz":"© Heimatfreunde Waldalgesheim / Autoren","recht":"geschuetzt","inhalt":"Stilllegung 1971, Barbarabrauchtum"},{"id":"lw11","art":"Zeitschrift","titel":"Lebendiges Waldalgesheim Nr. 11, S. 19–20 („Barbarafeier 1956“)","autor":"Paul Herzog, nach „Unser Pütt“ 12/1956","jahr":"2022","url":"https://heimatfreunde-waldalgesheim.de/wp-content/uploads/Magazine/LebendigesWaldalgesheim-Nr11-Einzelseiten.pdf","lizenz":"© Heimatfreunde Waldalgesheim / Autoren","recht":"geschuetzt","inhalt":"Barbarafeier im Saalbau"},{"id":"lw13","art":"Zeitschrift","titel":"Lebendiges Waldalgesheim Nr. 13, S. 22–23 („Theater auf dem Bergwerk“)","autor":"Herbert Sommer","jahr":"2023","url":"https://heimatfreunde-waldalgesheim.de/wp-content/uploads/Magazine/LebendigesWaldalgesheim-Nr13-Einzelseiten.pdf","lizenz":"© Heimatfreunde Waldalgesheim / Autoren","recht":"geschuetzt","inhalt":"Freilichttheater im Ehrenhof 1998–2004"},{"id":"lw14","art":"Zeitschrift","titel":"Lebendiges Waldalgesheim Nr. 14, S. 14–18 und 32–33","autor":"Heimatfreunde Waldalgesheim, Hartwig Haage u. a.","jahr":"2024","url":"https://heimatfreunde-waldalgesheim.de/wp-content/uploads/Magazine/LebendigesWaldalgesheim-Nr14-Einzelseiten.pdf","lizenz":"© Heimatfreunde Waldalgesheim / Autoren","recht":"geschuetzt","inhalt":"Bergmannsverein, Ansichtskarte um 1900 mit den Gruben Braut, Hermannschacht und Amalienhöhe"},{"id":"hg2","art":"Zeitschrift","titel":"Waldalgesheimer Heimatmagazin Heft 2, S. 8–11 („Die Ersatzstraße“) und S. 14","autor":"Kurt Hochgesand","jahr":"o. J.","url":"https://heimatfreunde-waldalgesheim.de/wp-content/uploads/Magazine/Hochgesand-Heft2.pdf","lizenz":"© Kurt Hochgesand / Heimatfreunde","recht":"geschuetzt","inhalt":"Ersatzstraße 1917–20, Damm aus dem Aushub des Straubenschachts, Villa Emilie, alte Kirche"},{"id":"hg3","art":"Zeitschrift","titel":"Waldalgesheimer Heimatmagazin Heft 3, S. 2–8 („Der Stöckert“)","autor":"Kurt Hochgesand","jahr":"o. J.","url":"https://heimatfreunde-waldalgesheim.de/wp-content/uploads/Magazine/Hochgesand-Heft3.pdf","lizenz":"© Kurt Hochgesand / Heimatfreunde","recht":"geschuetzt","inhalt":"Seilbahn, Sprengstoffbunker, Steinmühle, Sternwarte, Drehrohrofenanlage, Landwirtschaftshof"},{"id":"hg4","art":"Zeitschrift","titel":"Waldalgesheimer Heimatmagazin Heft 4, S. 10–12","autor":"Kurt Hochgesand","jahr":"o. J.","url":"https://heimatfreunde-waldalgesheim.de/wp-content/uploads/Magazine/Hochgesand-Heft4.pdf","lizenz":"© Kurt Hochgesand / Heimatfreunde","recht":"geschuetzt","inhalt":"Pferde und Elektroloks unter Tage, Elektrifizierung"},{"id":"hg12","art":"Zeitschrift","titel":"Waldalgesheimer Heimatmagazin Heft 12, S. 8–14","autor":"Kurt Hochgesand","jahr":"o. J.","url":"https://heimatfreunde-waldalgesheim.de/wp-content/uploads/Magazine/Hochgesand-Heft12.pdf","lizenz":"© Kurt Hochgesand / Heimatfreunde","recht":"geschuetzt","inhalt":"Kriegsende 1945, Munition in der Seilbahnstation"},{"id":"hg18","art":"Zeitschrift","titel":"Waldalgesheimer Heimatmagazin Heft 18, S. 6 (Wasserversorgung)","autor":"Kurt Hochgesand","jahr":"o. J.","url":"https://heimatfreunde-waldalgesheim.de/wp-content/uploads/Magazine/Hochgesand-Heft18.pdf","lizenz":"© Kurt Hochgesand / Heimatfreunde","recht":"geschuetzt","inhalt":"300-m³-Wasserbehälter im Turmkopf, Abfluss durch den Rheinstollen"},{"id":"hg19","art":"Zeitschrift","titel":"Waldalgesheimer Heimatmagazin Heft 19, S. 11–12 („Gundlachs Kreuz“)","autor":"Kurt Hochgesand","jahr":"o. J.","url":"https://heimatfreunde-waldalgesheim.de/wp-content/uploads/Magazine/Hochgesand-Heft19.pdf","lizenz":"© Kurt Hochgesand / Heimatfreunde","recht":"geschuetzt","inhalt":"Grubenunglücke 1858 und 1906"},{"id":"hg26","art":"Zeitschrift","titel":"Waldalgesheimer Heimatmagazin Heft 26, S. 2 (Neubau der katholischen Kirche)","autor":"Heimatfreunde Waldalgesheim","jahr":"o. J.","url":"https://heimatfreunde-waldalgesheim.de/wp-content/uploads/Magazine/Hochgesand-Heft26.pdf","lizenz":"© Heimatfreunde Waldalgesheim","recht":"geschuetzt","inhalt":"Bergschäden an der katholischen Kirche"},{"id":"hg27","art":"Zeitschrift","titel":"Waldalgesheimer Heimatmagazin Heft 27, S. 14–16 („Der Bär“)","autor":"Kurt Hochgesand","jahr":"2012","url":"https://heimatfreunde-waldalgesheim.de/wp-content/uploads/Magazine/Hochgesand-Heft27.pdf","lizenz":"© Kurt Hochgesand / Heimatfreunde","recht":"geschuetzt","inhalt":"Alltag der Bergleute, Werkssirene, Staublunge"},{"id":"magazine","art":"Zeitschrift","titel":"Alle 47 Hefte: Lebendiges Waldalgesheim Nr. 1–17 und Heimatmagazin Heft 1–30","autor":"Verein der Heimatfreunde Waldalgesheim e. V.","jahr":"bis 2025","url":"https://heimatfreunde-waldalgesheim.de/magazin-lebendiges-waldalgesheim/","lizenz":"© Heimatfreunde Waldalgesheim / Autoren","recht":"geschuetzt","inhalt":"Vollständig nach Bergbauthemen durchsucht"},{"id":"anschnitt","art":"Fachaufsatz","titel":"Werksfürsorge und Arbeiterdisziplinierung. Die Sozialeinrichtungen der Grube Doktor Geier vor dem Ersten Weltkrieg. In: Der Anschnitt 57 (2005), H. 2–3","autor":"Torsten Kösling","jahr":"2005","url":"https://www.bergbaumuseum.de/fileadmin/forschung/zeitschriften/der-anschnitt/2005/2005-02-03/anschnitt-2-3-2005-torsten-koesling-werksfuersorge-und-arbeiterdisziplinierung.pdf","lizenz":"© Autor / Vereinigung der Freunde von Kunst und Kultur im Bergbau","recht":"geschuetzt","inhalt":"Altanlage um 1912–15 mit Fotos, Baracken, Verladestation, neue Tagesanlagen"},{"id":"welterbe","art":"Webseite","titel":"Amalienhöhe","autor":"Zweckverband Welterbe Oberes Mittelrheintal","jahr":"Stand 12/2026","url":"https://www.welterbe-mittelrheintal.de/a-amalienhoehe","lizenz":"© Zweckverband Welterbe Oberes Mittelrheintal","recht":"geschuetzt","inhalt":"Einordnung ins Welterbe"},{"id":"erlebnis","art":"Webseite","titel":"Station Bergwerk Amalienhöhe, Erlebnispfad Binger Wald","autor":"Erlebnispfad Binger Wald / Stadt Bingen","jahr":"Stand 12/2026","url":"https://www.erlebnispfad-bingen.de/stationen/bergwerk-amalienhoehe/","lizenz":"© Erlebnispfad Binger Wald","recht":"geschuetzt","inhalt":"Kurzdarstellung für Besucher"},{"id":"hunsrueck","art":"Webseite","titel":"Grube Amalienhöhe, Waldalgesheim","autor":"Hunsrück-Nahe-Reise","jahr":"Stand 12/2026","url":"https://hunsrueck-nahereise.de/sehenswuerdigkeiten/bergwerke/grube-amalienhoehe-waldalgesheim","lizenz":"© Hunsrueck-Nahe-Reise","recht":"geschuetzt","inhalt":"Baubeschreibung, Geschichte"},{"id":"minehunters","art":"Webseite","titel":"Bergwerk Amalienhöhe – Grube Dr. Geier","autor":"Team Minehunters","jahr":"Stand 12/2026","url":"https://www.minehunters.de/index.php/altbergbau/historischem-bergbau-in-deutschland/altbergbau-in-rheinland-pfalz/bergwerk-amalienh%C3%B6he","lizenz":"© Team Minehunters","recht":"geschuetzt","inhalt":"Kurzgeschichte und Zustand"},{"id":"monumente","art":"Webseite","titel":"Projekt Grube Amalienhöhe","autor":"Fotogruppe mo·nu·mente","jahr":"Stand 12/2026","url":"https://www.fotogruppe-monumente.de/Projekte/Grube-Amalienh%C3%B6he","lizenz":"© Fotogruppe monumente","recht":"geschuetzt","inhalt":"Fotoprojekt"},{"id":"pfalz","art":"Webseite","titel":"Grube Dr. Geier / Waldalgesheim","autor":"Mineralienfreunde der Pfalz","jahr":"Stand 12/2026","url":"https://www.mineralienfreunde-der-pfalz.de/fundstellen/bergwerke/geier","lizenz":"© Mineralienfreunde der Pfalz","recht":"geschuetzt","inhalt":"Geologie, Minerale, Betriebsdaten"},{"id":"blitz","art":"Webseite","titel":"Erz- und Mangan-Bergbau","autor":"Blitzlichtkabinett","jahr":"Stand 12/2026","url":"http://www.blitzlichtkabinett.de/industrie/erz-und-mangan/","lizenz":"© Blitzlichtkabinett","recht":"geschuetzt","inhalt":"Fotoreportage mit Texten"},{"id":"spuren","art":"Forum","titel":"Grube Dr. Geier","autor":"Forum geschichtsspuren.de","jahr":"Stand 12/2026","url":"https://www.geschichtsspuren.de/forum/viewtopic.php?t=17780","lizenz":"© Verfasser der Beiträge","recht":"geschuetzt","inhalt":"Hinweise zu Untertageverlagerung und Zustand (nicht belegt, nur ergänzend)"},{"id":"gag","art":"Forum","titel":"Neuerscheinung: Waldalgesheim und seine Erzgruben","autor":"Forum untertage.com / GAG","jahr":"2009","url":"https://forum.untertage.com/viewtopic.php?t=4482","lizenz":"© Verfasser der Beiträge","recht":"geschuetzt","inhalt":"Hinweis auf die 328-seitige Monografie von Kurt Hochgesand (nur gedruckt)"},{"id":"dgm1","art":"Geodaten","titel":"Digitales Geländemodell DGM1","autor":"©GeoBasis-DE / LVermGeoRP","jahr":"2023","url":"https://lvermgeo.rlp.de/geodaten-geoshop/open-data","lizenz":"dl-de/by-2-0","recht":"frei","inhalt":"Gelände, 1-m-Raster, bearbeitet"},{"id":"dop20","art":"Geodaten","titel":"Digitale Orthophotos DOP20 (WMS)","autor":"©GeoBasis-DE / LVermGeoRP","jahr":"2026 abgerufen","url":"https://geo4.service24.rlp.de/wms/rp_dop20.fcgi?SERVICE=WMS&REQUEST=GetCapabilities","lizenz":"dl-de/by-2-0","recht":"frei","inhalt":"Luftbild von heute, bearbeitet"},{"id":"lod2","art":"Geodaten","titel":"3D-Gebäudemodelle LoD2","autor":"©GeoBasis-DE / LVermGeoRP","jahr":"2026 abgerufen","url":"https://lvermgeo.rlp.de/geodaten-geoshop/open-data","lizenz":"dl-de/by-2-0","recht":"frei","inhalt":"Exakte Grundrisse, Trauf- und Firsthöhen; Umgebungsbebauung"},{"id":"hktk","art":"Karte","titel":"Historische Topographische Karte 1:25.000 (WMS)","autor":"©GeoBasis-DE / LVermGeoRP","jahr":"Stände 1905–2024","url":"https://geo4.service24.rlp.de/wms/hktk25.fcgi?service=WMS&request=GetCapabilities&VERSION=1.3.0","lizenz":"dl-de/by-2-0","recht":"frei","inhalt":"Kontrolle von Wegen, Schächten und Seilbahn"},{"id":"osm","art":"Geodaten","titel":"Overture Maps / OpenStreetMap, Release 2026-12-16.0","autor":"© OpenStreetMap-Mitwirkende, Overture Maps Foundation","jahr":"2026","url":"https://www.openstreetmap.org/copyright","lizenz":"ODbL 1.0","recht":"frei","inhalt":"Wege, Gewässer, Landnutzung, Gebäude der weiteren Umgebung"},{"id":"terrarium","art":"Geodaten","titel":"Terrain Tiles auf AWS","autor":"Mapzen / Tilezen, u. a. EU-DEM (Copernicus) und SRTM","jahr":"abgerufen 2026","url":"https://registry.opendata.aws/terrain-tiles/","lizenz":"offen, Quellenangabe","recht":"frei","inhalt":"Gelände außerhalb der DGM1-Kacheln, u. a. Rheintal"}]`),Tx={karte1908:{datei:`commons/karte1908.jpg`,klein:`commons/klein/karte1908.jpg`},grundriss:{datei:`commons/grundriss.jpg`,klein:`commons/klein/grundriss.jpg`},gesamt1920:{datei:`commons/gesamt1920.jpg`,klein:`commons/klein/gesamt1920.jpg`},zechenhaus1920:{datei:`commons/zechenhaus1920.jpg`,klein:`commons/klein/zechenhaus1920.jpg`},trecht28:{datei:`commons/trecht28.jpg`,klein:`commons/klein/trecht28.jpg`},geier2:{datei:`commons/geier2.jpg`,klein:`commons/klein/geier2.jpg`},geier3:{datei:`commons/geier3.jpg`,klein:`commons/klein/geier3.jpg`},geier1:{datei:`commons/geier1.jpg`,klein:`commons/klein/geier1.jpg`},geier4:{datei:`commons/geier4.jpg`,klein:`commons/klein/geier4.jpg`},amalien07:{datei:`commons/amalien07.jpg`,klein:`commons/klein/amalien07.jpg`},vorder11:{datei:`commons/vorder11.jpg`,klein:`commons/klein/vorder11.jpg`},verlade12:{datei:`commons/verlade12.jpg`,klein:`commons/klein/verlade12.jpg`},saalbau12:{datei:`commons/saalbau12.jpg`,klein:`commons/klein/saalbau12.jpg`},zechenhaus12:{datei:`commons/zechenhaus12.jpg`,klein:`commons/klein/zechenhaus12.jpg`},pfoertner12:{datei:`commons/pfoertner12.jpg`,klein:`commons/klein/pfoertner12.jpg`},betrieb12:{datei:`commons/betrieb12.jpg`,klein:`commons/klein/betrieb12.jpg`},turm12:{datei:`commons/turm12.jpg`,klein:`commons/klein/turm12.jpg`},hof12:{datei:`commons/hof12.jpg`,klein:`commons/klein/hof12.jpg`},denkmal12:{datei:`commons/denkmal12.jpg`,klein:`commons/klein/denkmal12.jpg`},bingerloch12:{datei:`commons/bingerloch12.jpg`,klein:`commons/klein/bingerloch12.jpg`},turm13:{datei:`commons/turm13.jpg`,klein:`commons/klein/turm13.jpg`},turm13b:{datei:`commons/turm13b.jpg`,klein:`commons/klein/turm13b.jpg`},turm13c:{datei:`commons/turm13c.jpg`,klein:`commons/klein/turm13c.jpg`},silo13:{datei:`commons/silo13.jpg`,klein:`commons/klein/silo13.jpg`},schalt13:{datei:`commons/schalt13.jpg`,klein:`commons/klein/schalt13.jpg`},signal13:{datei:`commons/signal13.jpg`,klein:`commons/klein/signal13.jpg`},silo14:{datei:`commons/silo14.jpg`,klein:`commons/klein/silo14.jpg`},silo14b:{datei:`commons/silo14b.jpg`,klein:`commons/klein/silo14b.jpg`},bruch14:{datei:`commons/bruch14.jpg`,klein:`commons/klein/bruch14.jpg`},schlamm14:{datei:`commons/schlamm14.jpg`,klein:`commons/klein/schlamm14.jpg`}},Ex=w6.map(e=>Tx[e.id]?{...e,...Tx[e.id],hd:null}:e),e5={q:`lw10`,jahre:[[1917,240853,0],[1918,210253,0],[1922,119811,0],[1923,36373,0],[1924,108558,0],[1927,152121,0],[1928,78827,0],[1932,2750,0],[1936,114344,0],[1939,120896,0],[1944,159514,0],[1945,18387,0],[1946,35002,0],[1949,85817,0],[1963,40308,79077],[1965,47553,280795],[1966,13527,null],[1969,14022,351380]]},t5=Object.fromEntries(wx.map(e=>[e.id,e])),n5=e=>e.toLocaleString(`de-DE`),r5=e=>e.length?$(`p.belege`,{},`Quellen: `,e.flatMap((e,t)=>[t?`, `:null,$(`a`,{href:t5[e].url,target:`_blank`,rel:`noopener`,title:t5[e].titel},i5(t5[e]))])):null,i5=e=>({regio:`regionalgeschichte.net`,wp:`Wikipedia`,commons:`Wikimedia Commons`,anschnitt:`Der Anschnitt`,hktk:`Historische Karten`,lod2:`Gebäudemodell LoD2`})[e.id]??e.titel.replace(/^Lebendiges Waldalgesheim Nr\. (\d+).*/,`Lebendiges Waldalgesheim $1`).replace(/^Waldalgesheimer Heimatmagazin Heft (\d+).*/,`Heimatmagazin $1`).split(/[,(]/)[0].trim();function a5(e,t){let n=Sx(e,!0);return $(`button.fotokarte`,{type:`button`,onclick:t},n?$(`img`,{src:n,alt:``,loading:`lazy`,referrerPolicy:`no-referrer`}):$(`span.ohneBild`,{},dx(`kamera`),`Nur verlinkt`),$(`span.fotoName`,{},$(`b`,{},e.datum),e.titel),e.pose?$(`span.marke`,{title:e.art===`berechnet`?`Standpunkt berechnet`:`Standpunkt ungefähr`},dx(`auge`)):null)}var o5=[[`Zechenschloss`,[`zechenhaus`,`herberge`,`pfoertner`,`verband`,`saalbau`,`maschinenhaus`,`betriebsgebaeude`,`silo`,`turm`,`werkstatt`,`hof`,`garten`,`holzplatz`,`halde`,`garagen`]],[`Seilbahn`,[`seilbahn`,`station`,`winkelstation`,`verladung`]],[`Dolomitwerk`,[`ofen`,`ofenturm`,`brennerhaus`,`ofen2`,`dolomitsilos`,`bandturm`,`bandbruecken`,`tanks`,`schaltanlage`]],[`Erste Grube und Dorf`,[`altschacht`,`altbruecke`,`altmaschine`,`altbauten`,`althalde`,`dorf`,`bruch`]],[`Unter Tage`,[`straubenschacht`,`orange`,`gelb`,`gruen`,`blau`,`violett`,`rheinstollen`,`erzkoerper`,`dolomitlager`,`altbaue`,`schacht_wald`,`weiler`,`kaes`,`geologie`]]],s5=[1905,1916,1935,1955,1966,1980,2004,2024],c5=e=>`Topographische Karte 1:25.000, Stand ${e}${e===1935?`, die neue Zeche fehlt auf diesem Blatt noch`:``} · `,l5=e=>s5.findLast(t=>t<=e)??s5[0],u5={primary:8,secondary:7.5,tertiary:7,unclassified:5.5,residential:5.5,living_street:5,standard_gauge:4,service:3.4,track:2.4};function d5(e,t,n,r=xy()){let i={};for(let a of a8)if(!(a.von>r))for(let r=1;r<a.p.length;r++){let[o,s]=a.p[r-1],[c,l]=a.p[r],u=c-o,d=l-s,f=Math.min(1,Math.max(0,((e-o)*u+(t-s)*d)/(u*u+d*d))),p=[o+u*f,s+d*f],m=Math.hypot(p[0]-e,p[1]-t);(!i[a.name]||m<i[a.name].weit)&&(i[a.name]={...a,q:p,weit:m,tiefe:n-a.z})}return{erz:n8.some(([n,r])=>n.some((i,a)=>{if(!a)return!1;let[o,s]=n[a-1],c=i[0]-o,l=i[1]-s,u=Math.min(1,Math.max(0,((e-o)*c+(t-s)*l)/(c*c+l*l)));return Math.hypot(o+c*u-e,s+l*u-t)<r/2+18})),strecken:Object.values(i).sort((e,t)=>e.weit-t.weit)}}function f5(e,{heute:t,fern:n,dorf:r}){let i=[[t,`heute`],[n,`heute`],[r,`dorf`]].map(([e,t])=>({m:e,art:t,echt:e.material,geist:function(e){let t=new cf({color:`#dfe5e2`,roughness:1,transparent:!0,opacity:.42,side:2});return t.onBeforeCompile=t=>{t.uniforms.uJahr=gy,t.uniforms.uWeg={value:new J(`#d9785a`)},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uJahr; attribute float aVon; varying float vWeg;${e?`attribute float aBis;`:``}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vWeg = ${e?`smoothstep(aBis - 2., aBis, uJahr)`:`0.`}; if (uJahr < aVon) transformed = vec3(0., 0., -9999.);`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vWeg; uniform vec3 uWeg;`).replace(`#include <color_fragment>`,`diffuseColor.rgb = mix(diffuseColor.rgb, uWeg, vWeg);`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance = diffuseColor.rgb * .3;`)},t.customProgramCacheKey=()=>`geist`+e,t}(t===`dorf`)})),a=new li;a.name=`lot`,a.visible=!1,e.add(a);let o=null,s=null,c=!1,l=null,u=[],d=new li;d.visible=!1,e.add(d);for(let e of a8)for(let t=1;t<e.p.length;t++){let n=new G(...e.p[t-1],e.z+1.5),r=new G(...e.p[t],e.z+1.5),i=new dc(new vl(1,1,1,6).translate(0,.5,0),new bs({color:e.farbe,fog:!1,depthTest:!1,transparent:!0,opacity:.95}));i.position.copy(n),i.quaternion.setFromUnitVectors(new G(0,1,0),r.clone().sub(n).normalize()),i.scale.y=n.distanceTo(r),i.renderOrder=6.5,i.userData.von=e.von,d.add(i)}let f=()=>{for(let e of[...a.children])e.geometry.dispose(),e.material.dispose(),a.remove(e);u=[],l=null,a.visible=!1},p=(e,t={})=>new bs({color:e,fog:!1,depthTest:!1,transparent:!0,...t}),m=(e,t,n,r)=>{let i=new G(...e),o=new G(...t),s=new dc(new vl(1,1,1,8).translate(0,.5,0),p(n));s.position.copy(i),s.quaternion.setFromUnitVectors(new G(0,1,0),o.clone().sub(i).normalize()),s.scale.y=i.distanceTo(o),s.renderOrder=9,a.add(s),u.push([s,r,!1])},h=(e,t,n)=>{let r=new dc(new wd(1,16,10),p(t));r.position.set(...e),r.renderOrder=10,a.add(r),u.push([r,n,!0])};return{get namen(){return o?.namen??[]},get an(){return c},get haus(){return l},zeige(t,r){(c=t&&r)&&!o&&(o=function(){let e=[],t=[],n={};for(let r of Sv.wege){let i=u5[r.k];if(!i||!r.l.some(([e,t])=>e>-2300&&e<2700&&t>-2300&&t<2e3))continue;let a=[r.l[0]],o=0;for(let e=1;e<r.l.length;e++){let[t,n]=r.l[e-1],[i,s]=r.l[e],c=Math.hypot(i-t,s-n),l=Math.ceil(c/14);o+=c;for(let e=1;e<=l;e++)a.push([t+(i-t)*e/l,n+(s-n)*e/l])}let s=a.map(e=>g2(...e,2026)+.5),c=a.map((e,t)=>{let n=a[Math.max(0,t-1)],r=a[Math.min(a.length-1,t+1)],o=Math.hypot(r[0]-n[0],r[1]-n[1])||1;return[-(r[1]-n[1])/o*i/2,(r[0]-n[0])/o*i/2]}),l=i>5?1:i>3?.7:.42;for(let n=1;n<a.length;n++){let r=[n-1,n].flatMap(e=>[1,-1].map(t=>[a[e][0]+c[e][0]*t,a[e][1]+c[e][1]*t,s[e]]));for(let n of[0,1,2,2,1,3])e.push(...r[n]),t.push(l,l,l)}if(r.n&&i>3){let e=a[a.length>>1],t=n[r.n]??={n:r.n,ges:0,max:0};t.ges+=o,o>t.max&&e[0]>-1e3&&e[0]<1500&&e[1]>-1500&&e[1]<400&&(t.max=o,t.p=[e[0],e[1],s[a.length>>1]])}}let r=new ho;r.setAttribute(`position`,new Y(e,3)),r.setAttribute(`color`,new Y(t,3));let i=new dc(r,new bs({color:`#8fa3ae`,vertexColors:!0,transparent:!0,opacity:.75,depthWrite:!1,side:2,fog:!1}));return i.renderOrder=6,i.name=`strassen`,{m:i,namen:Object.values(n).filter(e=>e.p).sort((e,t)=>t.ges-e.ges).slice(0,46)}}(),e.add(o.m)),o&&(o.m.visible=c);for(let e of i){e.m.visible=!t||r;let i=t?e.geist:e.echt;e.m.material!==i&&(e.m.material=i,e.m.renderOrder=t?7:0,e.m.castShadow=!t&&e.m!==n)}c||f(),a.visible=c&&!!l},suche(e,t,n,r,a){if(!c)return null;s??=i.map(e=>function(e,t){let n=e.geometry.attributes.position.array,r=n.length/9,i=e.geometry.attributes.aVon.array,a=e.geometry.attributes.aBis?.array,o=[],s=new Int32Array(r);if(e.userData.start){let t=e.userData.start;for(let e=0,n=-1;e<r;e++){for(;n+1<t.length&&t[n+1]<=e*3;)n++;s[e]=n}}else{let e=Int32Array.from({length:r},(e,t)=>t),t=t=>{for(;e[t]!==t;)t=e[t]=e[e[t]];return t},i=new Map,a=new Map;for(let a=0;a<r*3;a++){let r=`${Math.round(n[a*3]*10)},${Math.round(n[a*3+1]*10)},${Math.round(n[a*3+2]*10)}`,o=a/3|0,s=i.get(r);s===void 0?i.set(r,o):e[t(o)]=t(s)}for(let e=0;e<r;e++){let n=t(e);a.has(n)||a.set(n,a.size),s[e]=a.get(n)}}for(let c=0;c<r;c++){let r=o[s[c]]??={art:t,m:e,T:[],a:[1e9,1e9,1e9],b:[-1e9,-1e9,-1e9],von:i[c*3],jahrBekannt:t===`heute`&&!e.userData.start,bis:a?.[c*3]??9999};r.T.push(c);for(let e=0;e<9;e++){let t=e%3,i=n[c*9+e];i<r.a[t]&&(r.a[t]=i),i>r.b[t]&&(r.b[t]=i)}}for(let e of o)e&&(e.mitte=[(e.a[0]+e.b[0])/2,(e.a[1]+e.b[1])/2,e.b[2]]);return{m:e,zu:s,H:o}}(e.m,e.art));let o=e=>e&&e.von<=xy(),l=null;for(let t of s)for(let n of e.intersectObject(t.m,!1)){let e=t.H[t.zu[n.faceIndex]];if(o(e)){(!l||n.distance<l.d)&&(l={h:e,d:n.distance});break}}if(l)return l;let u=a;for(let e of s)for(let i of e.H)if(o(i)){let e=t(i.mitte);if(!e)continue;let a=Math.hypot(e[0]-n,e[1]-r);a<u&&(u=a,l={h:i,d:1/0})}return l},waehle(e){if(f(),!e)return null;l=e;let[t,n]=e.mitte,r=e.a[2]+.6,i=e.m.geometry.attributes.position.array,o=new Float32Array(e.T.length*9);e.T.forEach((e,t)=>o.set(i.subarray(e*9,e*9+9),t*9));let s=new ho;s.setAttribute(`position`,new Ta(o,3)),s.computeVertexNormals();let u=new dc(s,new cf({color:0xf2c84b,emissive:0xf2c84b,emissiveIntensity:.45,side:2,roughness:1}));u.renderOrder=8,a.add(u);let d=d5(t,n,r),p=d.strecken.filter(e=>e.weit<250).slice(0,4),g=(p.length?p:d.strecken.slice(0,1)).sort((e,t)=>t.z-e.z),_=Math.min(...g.map(e=>e.z),r-5);m([t,n,r],[t,n,_],`#f2c84b`,1.1);for(let e of g)e.weit>6&&m([t,n,e.z+1],[...e.q,e.z+1],e.farbe,.8),h([t,n,e.z+1],e.farbe,2.6),e.weit>6&&h([...e.q,e.z+1],e.farbe,2.6);return a.visible=c,{x:t,y:n,z:r,h:e,erz:d.erz,strecken:g,nah:p.length>0}},takt(e,t){if(d.visible=t>.5,d.visible)for(let t of d.children)t.visible=t.userData.von<=xy(),t.scale.x=t.scale.z=Math.min(4.5,e/520);if(a.visible){let t=Math.min(4,Math.max(.25,e/620));for(let[e,n,r]of u)e.scale.x=e.scale.z=n*t,r&&(e.scale.y=n*t)}}}}var p5=[[`schraeg`,`Schräg`],[`oben`,`Von oben`],[`seite`,`Von der Seite`]],m5={1928:[1916,1935],1943:[1935,1955],1961:[1955,1966],1972:[1966,1980],1986:[1980,2004]},h5={1925:1935,1938:1955,1960:1966,1973:1980,1992:2004,2010:2024},g5=[`östlich`,`nordöstlich`,`nördlich`,`nordwestlich`,`westlich`,`südwestlich`,`südlich`,`südöstlich`],_5=(e,t)=>Math.max(t,Math.round(e/t)*t),v5=(e,t)=>+Object.keys(e).reduce((e,n)=>Math.abs(n-t)<Math.abs(e-t)?n:e);function y5(e){let t=p5.map(([t,n])=>$(`button`,{type:`button`,onclick:()=>e.ansicht(t)},n)),n=$(`span`),r=$(`span.alt`,{},`Verschwundenes Dorf`),i=$(`button.link`,{type:`button`,onclick:()=>e.jahr(hy)},`Häuser von heute zeigen`),a=$(`p.oberflaeche`,{},$(`b`,{},`Tippe auf ein Haus`),n,r,$(`span.strasse`,{},`Straßen von heute`),i),o=$(`section.ansichten`,{"aria-label":`Blick auf die Grube`},$(`div.wahlreihe`,{role:`group`,"aria-label":`Blickrichtung`},t),a),s=$(`h2`),c=$(`p`),l=$(`ul.darunter`),u=$(`section.hauskarte`,{"aria-label":`Was liegt unter diesem Haus?`,hidden:!0},$(`div.fotoKopf`,{},s,$(`button.rund`,{type:`button`,"aria-label":`Hauskarte schließen`,onclick:()=>e.haus(null)},dx(`zu`))),c,l,$(`p.klein`,{},`Der Verlauf der Strecken ist schematisch. Verbindliche Auskunft über alten Bergbau gibt das Landesamt für Geologie und Bergbau.`));o.style.setProperty(`--haus`,`#dfe5e2`),o.style.setProperty(`--weg`,`#d9785a`),o.style.setProperty(`--strasse`,`#8fa3ae`);let d=0;return{box:o,karte:u,zeige({ansicht:e,haeuser:n}){t.forEach((t,n)=>{let r=p5[n][0]===e;t.classList.toggle(`an`,r),t.setAttribute(`aria-pressed`,r)}),a.hidden=!n},takt(){let e=Math.floor(Ey()+.001);e!==d&&(d=e,n.textContent=`Häuser ${e>=2026?`von heute`:e}`,i.hidden=e>=2010,r.hidden=e<1926)},haus(e){if(u.hidden=!e,!e)return;let{h:t,z:n,strecken:r,erz:i}=e,a=t.art===`dorf`,o=a&&m5[v5(m5,t.bis)];s.textContent=a?`Haus im alten Dorf`:`Haus über der Grube`,c.textContent=(a?`Es steht auf der Karte von ${o[0]}, auf der von ${o[1]} nicht mehr. `:t.jahrBekannt?h5[t.von]?`Es steht zuerst auf der Karte von ${h5[t.von]}. `:`Es steht schon auf der Karte von 1916. `:``)+(i?`Direkt darunter liegt im Modell das Erzlager. Wo es abgebaut wurde, sank der Boden.`:e.nah?`Im Modell verläuft in der Nähe:`:`Im Umkreis von 250 Metern verläuft im Modell keine Strecke. Am nächsten liegt:`),l.replaceChildren(...r.map(t=>{let n=g5[Math.round(Math.atan2(t.q[1]-e.y,t.q[0]-e.x)/Math.PI*4+8)%8];return $(`li`,{style:`--farbe:${t.farbe}`},$(`b`,{},t.name),` ${t.tiefe>0?`${_5(t.tiefe,5)} m tiefer`:`auf gleicher Höhe`}, ${t.weit<12?`genau darunter`:`${_5(t.weit,10)} m ${n}`}`)}))}}}var b5={titel:`Eine Schicht im Jahr 1936`,jahr:1936.5,stationen:[{t:`Am Tor`,x:`322 Leute arbeiten 1936 für die beiden Gruben. Jeder kommt hier durch. Im rechten Pavillon kontrolliert der Pförtner die Marken: So weiß die Zeche, wer noch unter Tage ist.`,von:[-46,-68,349.2],nach:[10,-68,351],q:[`lw10`,`regio`]},{t:`Im Ehrenhof`,x:`Links die Herberge mit Baubüro und Kasino, rechts das Zechenhaus mit der Direktion, geradeaus das Maschinenhaus. Der Brunnen ist mehr als Zierde, er dient als Kühlteich.`,von:[-4,-66,350],nach:[52,-68,353],q:[`regio`,`wp`]},{t:`Lohnhalle und Waschkaue`,x:`Umziehen unter 792 Aufzügen: Die Straßenkleider hängen an Ketten unter der Decke, wo sie trocknen und niemanden stören. Nach der Schicht wird hier geduscht.`,von:[19.5,-95,349.2],nach:[41,-108,349.4],q:[`lw10`]},{t:`Unter dem Turm`,x:`Der Förderturm ist fast 50 Meter hoch. Zwei Körbe hängen an zwei Seilen: Fährt einer hinab, kommt der andere herauf. Mit Glockenzeichen verständigt sich der Anschläger am Schacht mit dem Maschinisten nebenan.`,von:[26,-70,350],nach:[62,-112,372],q:[`regio`,`commons`]},{t:`Einfahrt`,x:`Fünf Meter Durchmesser hat der Straubenschacht. Er steht im harten Quarzit, abseits vom Erz. So kann ihm der Abbau nichts anhaben.`,von:[-30,-190,300],nach:[66,-116,280],unter:!0,q:[`wp`,`lw10`]},{t:`Gelbsohle, 115 Meter`,x:`Am Füllort werden die Hunte in den Korb geschoben. Früher zogen Pferde die Züge, später Elektroloks. Die Sohlen heißen nach den Farben des Regenbogens.`,von:[38,-140,236],nach:[67,-124,230.5],unter:!0,q:[`wp`,`hg4`]},{t:`Vor Ort im Erz`,x:`Abgebaut wird von oben nach unten. Das Gebirge bricht hinter den Bergleuten planmäßig nach. Das spart Arbeit, aber oben senkt sich der Boden, und mit ihm das Dorf.`,von:[200,-640,250],nach:[390,-455,190],unter:!0,q:[`lw10`]},{t:`Violettsohle, 267 Meter`,x:`Der tiefste Punkt. Das Wasser läuft von hier durch den Rheinstollen über drei Kilometer weit von selbst zum Rhein. Bis heute.`,von:[36,-142,84],nach:[67,-124,78.5],unter:!0,q:[`wp`,`hg18`]},{t:`Im Silo`,x:`Das Erz ist oben. Im Silo aus rohem Beton wartet es auf die Verladung. Rechts unten setzt die Seilbahnstation an.`,von:[190,-190,372],nach:[110,-116,352],q:[`regio`]},{t:`Über den Wald zum Rhein`,x:`60 Tonnen Erz pro Stunde schweben über den Binger Wald, auf dem Rückweg kommt Kohle herauf. Wer mag, fährt mit.`,fahrt:!0,von:[-470,5600,560],nach:[-190,6420,130],q:[`lw10`,`hg3`]}]},x5=e=>document.querySelector(e),S5=x5(`#start`),C5=x5(`#balken i`),w5=()=>new Promise(e=>setTimeout(e)),T5=matchMedia(`(max-width: 820px)`),E5=matchMedia(`(max-width: 820px) and (max-height: 500px)`),e7=new URLSearchParams(location.search).get(`qualitaet`)===`sparsam`||(T5.matches||matchMedia(`(pointer: coarse)`).matches)&&new URLSearchParams(location.search).get(`qualitaet`)!==`hoch`;try{await t7()}catch(e){console.error(e),x5(`#startText`).textContent=`Das 3D-Modell konnte nicht geladen werden. Bitte prüfe, ob dein Browser WebGL unterstützt, und lade die Seite neu.`,C5.style.background=`#d95926`}async function t7(){await Promise.all([`600 44px "Barlow Semi Condensed"`,`600 16px Barlow`].map(e=>document.fonts.load(e))),await Cv(e=>{C5.style.width=4+e*56+`%`}),x5(`#startText`).textContent=`Die Zeche wird aufgebaut.`,await w5(),T5.matches&&document.body.classList.add(`tafelZu`),Object.assign(fy,{putz:ay(`#cdb172`,.6),putzHaus:ay(`#d3ab58`,.15),lisene:ay(`#aaa283`,.5),liseneHaus:ay(`#9a9f74`,.1),zahn:ay(`#8f6a28`,.1),ruine:ay(`#a8946a`,2),putzHell:ay(`#d8d2c2`,.4),putzGrau:ay(`#a9a598`,1.2),sockel:ay(`#8b8577`,1),stein:ay(`#bdb39d`,.4),turm:ay(`#c4b48e`,.8),schiefer:oy(),dachpappe:oy([62,62,62],7),ziegelrot:sy([146,78,56],`#9a8f80`),sandstein:ay(`#b9964e`,.5),erde:ay(`#5f6950`,1),scheibe:iy({color:5979441,roughness:.8,metalness:.3}),beckenBoden:ay(`#7b7f6c`,.9),becken:ay(`#b4b8a8`,.8),schornstein:sy([112,82,66],`#7d7468`),ziegelgelb:sy([176,142,96],`#a49a84`),dachziegel:iy({map:ny(ey(512,(e,t,n)=>{ry(e,t,`#6e3a2a`);let r=t/12,i=t/14;for(let t=0;t<12;t++)for(let a=0;a<14;a++){let o=(n()-.5)*34,s=e.createLinearGradient(a*i,0,(a+1)*i,0),c=e=>`rgb(${(158+o)*e|0},${(84+o*.7)*e|0},${(58+o*.5)*e|0})`;s.addColorStop(0,c(.65)),s.addColorStop(.45,c(1.08)),s.addColorStop(1,c(.7)),e.fillStyle=s,e.fillRect(a*i,t*r,i,r-2)}ty(e,t,n,12)}),3.4),side:2}),beton:cy(),betonHell:cy(168),holz:ly(),holzAlt:ly([92,84,74]),holzRoh:ly([150,118,80]),schalung:ly([142,116,88]),blech:uy(),blechWeiss:uy([196,196,190]),bruchstein:function(){let e=ey(512,(e,t,n)=>{ry(e,t,`#8d8472`);for(let r=0;r<14;r++){let i=-20*n();for(;i<t;){let a=24+n()*52,o=(n()-.5)*46;e.fillStyle=`rgb(${128+o|0},${116+o|0},${98+o*.8|0})`,e.beginPath(),e.roundRect(i+1.5,r*t/14+1.5,a-3,t/14-3,5),e.fill(),i+=a}}ty(e,t,n,20)});return iy({map:ny(e,3),bumpMap:ny(e,3,!1),bumpScale:1.6})}(),erz:dy([62,48,46]),dolomit:dy([176,168,152]),schotter:dy([122,112,98],3),schutt:dy([146,136,120],3,60),kohle:dy([34,33,36]),stahl:iy({color:4869712,roughness:.55,metalness:.6}),stahlRost:iy({color:7029808,roughness:.85,metalness:.3}),stahlHell:iy({color:0x9a9e9c,roughness:.5,metalness:.5}),mennige:iy({color:9194036,roughness:.8,metalness:.25}),kupfer:iy({color:7311232,roughness:.7,metalness:.3}),rahmen:iy({color:0xe8e2d2,roughness:.7}),rahmenDunkel:iy({color:4016706,roughness:.7}),eisenfenster:iy({color:2895664,roughness:.6,metalness:.3}),glas:new cf({color:5070699,roughness:.14,metalness:.5,envMapIntensity:1.8}),glasLicht:new cf({color:2766398,roughness:.15,metalness:.5}),dunkel:iy({color:1381391}),oberlicht:new cf({color:9413544,roughness:.2,metalness:.4,transparent:!0,opacity:.75,side:2}),firstlicht:new cf({color:9413544,roughness:.2,metalness:.4,transparent:!0,opacity:.75,side:2}),turmstahl:iy({color:5721158,roughness:.8,metalness:.25}),turmLis:ay(`#93876a`,.9),laden:iy({color:4674890,roughness:.8}),ladenHell:iy({color:3819070,roughness:.85}),tuer:iy({color:5061162}),tor:iy({color:4084040,roughness:.8}),gelb:iy({color:0xd9a531}),weiss:iy({color:0xe9e7e0}),rot:iy({color:0xa03325}),torRot:iy({color:6169119,roughness:.7}),torHell:iy({color:9148572,roughness:.7,metalness:.2}),rinne:iy({color:8359018,roughness:.6,metalness:.2}),innen:iy({color:3090980}),rasen:dy([92,112,56],5,40),hecke:dy([52,72,36],2,50),laub:iy({color:5927988,flatShading:!0}),wasser:new cf({color:3033676,roughness:.08,metalness:.35,transparent:!0,opacity:.92}),feuer:new cf({color:0xffa030,emissive:0xff7a10,emissiveIntensity:3}),rauch:new bs({color:0xffffff,transparent:!0,opacity:.25,depthWrite:!1})});let e=lx(x5(`#welt`),{sparsam:e7}),t=function(e,t){f2=Sv.meta.raster.weit,p2=Sv.meta.raster.nah;let n=new dc(y2(p2,Sv.nah,Sv.diff,Sv.zone),b2(!0,{neu:v2(`luftbild_nah.jpg`),alt:v2(`boden_alt.jpg`),alt2:v2(`boden_1920.jpg`),kern:v2(`luftbild_kern.jpg`),R:p2})),r=v2(`luftbild_weit_alt.jpg`),i=new dc(y2(f2,Sv.weit),b2(!1,{neu:v2(`luftbild_weit.jpg`),alt:r,alt2:r,R:f2}));n.receiveShadow=!0,n.name=`gelaende_nah`,i.name=`gelaende_weit`;for(let t of[n,i])t.frustumCulled=!1,e.add(t);return c2.tKarte.value=c2.tHof.value=t[0].t,wy(e=>{c2.wZone.value.set(...s2(e)),c2.uNeu.value=dn.smoothstep(e,1972,2008),c2.uHof.value=c2.uAlt2.value=dn.smoothstep(e,1916.5,1919),c2.tHof.value=(t.findLast(t=>e>=t.von)||t[0]).t}),{nah:n,weit:i}}(e.szene,await C6(e7?1024:2048));C5.style.width=`70%`,await w5(),function(e){let t=new li;t.name=`zeche`,t.position.set(0,-67,0),t.rotation.z=E3,e.add(t);let n=(...e)=>i6(t,...e),r={x0:-8.5,x1:17.3,y0:-37.4,y1:-23.8,zg:346.4,zt:355.4,zf:362.3,treppe:{u:4.15,rot:Q},turm:[-6.9,-35.3,2.95],zwerch:[[4.6,-36.9],[12.4,-36.9]],west:[-28.6],mitten:[1.7,4.8,7.95],essen:[-1.9,10.9]},i={x0:-8.2,x1:17.9,y0:21.8,y1:35.3,zg:347.2,zt:356.2,zf:362.6,treppe:{u:4.47,rot:0},zwerch:[[17.4,24.6],[17.4,32.5]],mitten:[2.1,6.5,11.3],west:[25.9,28.8,31.7],essen:[-2.3,4.9,12]};n(`zechenhaus`,346.4,1918,9999,e=>c6(e,r)),n(`zechenhaus`,346.4,1918,x6,e=>c6(e,{...r,laden:!0})),n(`herberge`,347.2,1918,x6,e=>c6(e,{...i,laden:!0})),n(`pfoertner`,345.4,1918.6,9999,e=>{u6(e,[[-23,-15.6],[-18.8,-20.1],[-17,-22.9],[-16.5,-29.4]],[[-17.9,-13.3],[-13.5,-18.1],[-11.3,-23.8],[-8.5,-29.5]],346.9,350.8,352.55)});for(let[e,t,r]of[[1918.6,x6,[2,6]],[x6,9999,[2]]])n(`pfoertner`,345.4,e,t,e=>l6(e,-20.45,-11.25,347.1,350.4,353.42,r));n(`herberge`,347.2,1918,9999,e=>{c6(e,i);for(let[t,n,r]of[[[-10.6,21.9],[-8.2,21.9],0],[[-8.2,31.9],[-10.6,31.9],0],[[-10.6,31.9],[-10.6,27.3],1]])o4(e,t,n,{z0:347.2,zt:350.4,mat:`putzHaus`,sockel:.6,raster:4.6,gesims:.3,reihen:r?[{z:348.75,b:1,h:1.25}]:[]});e.flaeche(`schiefer`,[[-11,32.3,350.5],[-11,21.5,350.5],[-8.2,23,351.9],[-8.2,30.8,351.9]]),e.flaeche(`schiefer`,[[-8.2,32.3,350.5],[-11,32.3,350.5],[-8.2,30.8,351.9]]),e.flaeche(`schiefer`,[[-11,21.5,350.5],[-8.2,21.5,350.5],[-8.2,23,351.9]])}),n(`verband`,346.4,1918.6,x6,e=>{let t=[[-15.5,27.3],[-16.4,20.5],[-18.4,18],[-22.9,13.6]];for(let n=0;n<3;n++)o4(e,t[n],t[n+1],{z0:347.2,zt:350.4,laden:!0,raster:3.2,reihen:[{z:348.75,b:1,h:1.25}]})}),n(`verband`,346.4,1918.6,9999,e=>{u6(e,[[-15.5,27.3],[-16.4,20.5],[-18.4,18],[-22.9,13.6]],[[-10.4,27.3],[-10.2,21.9],[-12.9,15.7],[-17.6,10.7]],347.2,350.4,351.9),l6(e,-20.3,9.4,347.1,350.45,353.88,[2]),e.kasten(`schiefer`,-20.6,16.4,350.4,-19.7,17.2,352.6).kasten(`eisenfenster`,-20.4,16.6,352.6,-19.9,17,352.95)}),n(`saalbau`,347.1,1918.8,9999,e=>{(function(e){let t=347.6,n=`putz`,r=(e,t,r,i,a)=>e.block(`lisene`,t-a/2,r,t+a/2,i,.05).platte(n,t-a/2+.1,r+.1,t+a/2-.1,i-.1,.06);for(let[r,i]of[[13.6,25.6],[50.7,62.7]]){let a=[[r,40.4],[i,40.4],[i,54.5],[r,54.5]],o=r<40;c4(e,a,{z0:t,zt:353.7,mat:n,sockel:1.8999999999999773,raster:3,keller:348.5,reihen:[{z:350.55,b:1.45,h:2.13,sx:3,sz:3}]}),e.walmdach(`schiefer`,r-(o?0:5),40.4,i+(o?5:0),54.5,353.9,360,{ueb:.7,walm:6.2,traufe:`lisene`});for(let t of o?[1.5,4.5,7.5,10.5]:[1.5,4.5,7.5]){let a=o?r+t+.3:i-t-.3;e.gaube(a,41.2,354.25,-Q/2,{b:1.5,h:1.1,tief:1.9,front:n}),e.gaube(a,53.7,354.25,Q/2,{b:1.5,h:1.1,tief:1.9,front:n})}let s=o?22.3:54;f4(e,s,43.4,357,-Q/2,{br:1.4,h:.45,tief:1.2,rahmen:`putz`}),f4(e,s,51.5,357,Q/2,{br:1.4,h:.45,tief:1.2,rahmen:`putz`}),e.schornstein(o?19.8:57.4,47.5,359,361.05,.75,`schornstein`)}let i=38.12,a=355.35,o=39.3,s=55.6;for(let c of[!0,!1]){let l=c?o:s,u=c?e.wand([25.4,l],[50.85,l]):e.wand([50.85,l],[25.4,l]),d=[0,21.400000000000002];u.platte(n,0,t,25.450000000000003,a).block(`sockel`,-.1,346.1,25.550000000000004,349.5,.12);for(let e of d)u.block(`lisene`,e||-.4,354.85,e?25.85:4.05,355.20000000000005,.3).block(`lisene`,e||-.5,355.20000000000005,e?25.950000000000003:4.05,355.5,.6);for(let e of[.32,3.85,21.6,25.130000000000003])u.block(`lisene`,e-.3,349.5,e+.3,354.85,.2);for(let e of[2.1,5.6,19.85,23.35]){for(let t of[-.5,.5])u.fenster(e+t,350.5,.86,2.15,{gewaende:null,bank:!1,sx:3,sz:4});u.block(`lisene`,e-1.2,350.34,e+1.2,350.5,.24);for(let t of[-1.06,0,1.06])u.block(`lisene`,e+t-.1,350.5,e+t+.1,352.85,.12);u.block(`lisene`,e-1.16,352.65,e+1.16,352.9,.14),r(u,e,353.12,353.6,1.75)}for(let e of[2.1,23.35]){for(let t of[-.5,.5])u.fenster(e+t,353.95,.86,.85,{gewaende:null,bank:!1,sx:3,sz:2});u.block(`lisene`,e-1.2,353.82,e+1.2,353.95,.2)}for(let t of[3.85,21.6]){let[r,i]=u.o(t,0,-.3);e.kasten(n,r-.4,i-.5,a,r+.4,i+.5,356.35).kasten(`lisene`,r-.5,i-.6,356.35,r+.5,i+.6,356.5),e.dreh(`stein`,r,i,Array.from({length:7},(e,t)=>{let n=-Q/2+Q*t/6;return[Math.max(0,Math.cos(n)*.32),356.82+Math.sin(n)*.32]}),12)}for(let t=-2;t<=2;t++){let r=1.58,o=356.19;e.halt(i+t*3.5,l,0,c?0:Q,()=>{let i=e.wand([-1.58,-.06],[r,-.06]);i.platte(n,0,355.05,2*r,o);let s=Array.from({length:15},(e,t)=>[Math.cos(Q*t/14)*r,o+Math.sin(Q*t/14)*r*.95]);e.flaeche(n,s.map(([e,t])=>[e,-.06,t])),i.fenster(r,354,1.92,3.15,{bogen:!0,gewaende:`lisene`,sx:4,sz:4,t:.16});for(let t=1;t<6;t++){let n=Q*t/6;e.balken(`rahmen`,[Math.cos(n)*.45,-.12,o+Math.sin(n)*.45],[Math.cos(n)*.92,-.12,o+Math.sin(n)*.92],.05,.03)}for(let t=0;t<14;t++){let[r,i]=s[t],[c,l]=s[t+1],u=(e,t)=>[e*1.12,o+(t-o)*1.14],d=u(r,i),f=u(c,l),p=e=>Math.max(.3,(e-a)*1.14+.4);e.flaeche(`schiefer`,[[d[0],-.42,d[1]],[d[0],p(d[1])+.6,d[1]],[f[0],p(f[1])+.6,f[1]],[f[0],-.42,f[1]]]),e.flaeche(n,[[r,-.34,i],[d[0],-.42,d[1]],[f[0],-.42,f[1]],[c,-.34,l]]),e.flaeche(`lisene`,[[c,-.34,l],[c,.1,l],[r,.1,i],[r,-.34,i]])}for(let t of[-1,1])e.flaeche(n,t<0?[[-1.58,3,a],[-1.58,-.06,a],[-1.58,-.06,o],[-1.58,3,o]]:[[r,-.06,a],[r,3,a],[r,3,o],[r,-.06,o]]);t<2&&e.balken(`stahlHell`,[1.75,-.12,353.7],[1.75,-.12,356.3],.1)})}e.halt(i,l,0,c?0:Q,()=>{let i=5.57,a=[[-5.57,-2.95],[i,-2.95],[i,0],[-5.57,0]];for(let o of[3,0,1]){let s=a[o],l=a[(o+1)%4],u=e.wand(s,l),d=u.L;u.platte(n,0,t,d,353.35).block(`sockel`,-.08,346.6,d+.08,349.55,.12).block(`lisene`,-.3,353.25,d+.3,353.53000000000003,.4).block(`lisene`,-.1,353.05,d+.1,353.25,.15);for(let e of o?[.32,d-.32]:[.32,4.05,d-4.05,d-.32])u.block(`lisene`,e-.3,349.55,e+.3,353.05,.16);if(o){for(let t of[-.62,0,.62])a4(e,u,d/2+t,351.55,.46,1.12);u.block(`lisene`,d/2-1,351.4,d/2+1,351.55,.18)}else{for(let t of[2.17,d-2.17]){for(let n of[-.44,.44])a4(e,u,t+n,351.6,.74,1.12);u.block(`lisene`,t-1,351.45,t+1,351.6,.2).block(`lisene`,t-1,352.72,t+1,352.86,.12),r(u,t,350.1,350.85,1.7)}if(c){u.platte(`tuer`,4.26,349.6,6.880000000000001,352,.03),a4(e,u,i,352.06,2.6,.7);for(let t of[-.98,-.33,.33,.98])a4(e,u,i+t,350.25,.5,1.6,.05);u.block(`lisene`,4.0200000000000005,349.6,4.26,352.95,.16).block(`lisene`,6.880000000000001,349.6,7.12,352.95,.16)}else u.fenster(i,350.4,2.4,2.2,{sx:5,sz:3,gewaende:`lisene`})}}if(e.flaeche(`dachpappe`,[[-5.87,-3.25,353.55],[5.87,-3.25,353.55],[5.87,0,353.65000000000003],[-5.87,0,353.65000000000003]]),c)for(let t=0;t<6;t++)e.kasten(`sockel`,-2.2-t*.12,-2.95-.34*(t+1),346.6,2.2+t*.12,-2.95-.34*t,349.55-t*.17)})}for(let[r,i]of[[25.4,-1],[50.85,1]]){let c=i<0?e.wand([r,s],[r,o]):e.wand([r,o],[r,s]);c.platte(n,0,t,c.L,a).block(`lisene`,-.4,355.20000000000005,c.L+.4,355.5,.5)}{let t=355.16349693251533,n=355.9365030674847,r=[31.849999999999998,47.45,362.55],i=[44.4,47.45,362.55],a=29.799999999999997;for(let[c,l]of[[o,1],[s,-1]]){let o=t=>e.flaeche(`schiefer`,l>0?t:t.reverse()),s=c-l*.75,u=c+l*.45;o([[24.65,s,t],[a,s,t],[a,u,n],r]),o([[a,u,n],[46.45,u,n],i,r]),o([[46.45,s,t],[51.6,s,t],i,[46.45,u,n]])}e.flaeche(`schiefer`,[[51.6,38.55,t],[51.6,56.35,t],i]),e.flaeche(`schiefer`,[[24.65,56.35,t],[24.65,38.55,t],r])}for(let t of[34.8,41.9])f4(e,t,44.5,359.8,-Q/2,{br:1.4,h:.42,tief:1,rahmen:`putz`}),f4(e,t,50.4,359.8,Q/2,{br:1.4,h:.42,tief:1,rahmen:`putz`});let c=47.45,l=Q/8;e.dreh(`schiefer`,i,c,[[1.62,361.2],[1.4,361.9],[1.32,362.55]],8,l).dreh(`rahmen`,i,c,[[1.4,362.55],[1.4,362.65],[1.2,362.65]],8,l).dreh(`dunkel`,i,c,[[1.1,362.65],[1.1,363.45]],8,l).dreh(`rahmen`,i,c,[[1.3,363.4],[1.52,363.5],[1.52,363.6]],8,l);for(let[t,n]of a6(i,c,1.24).entries()){let r=a6(i,c,1.24)[(t+1)%8];e.balken(`rahmen`,[...n,362.6],[...n,363.45],.2);for(let t of[362.8,363,363.2])e.balken(`stein`,[...n,t],[...r,t],.16,.05)}e.dreh(`schiefer`,i,c,[[1.58,363.6],[1.45,363.72],[1.3,364],[.95,364.32],[.5,364.5],[.2,364.55]],8,l).dreh(`stein`,i,c,[[.05,364.5],[.2,364.62],[.2,364.82],[0,364.95]],10);for(let t of[-1,1]){let n=e.wand([i-.7*t,c+t*-1.42],[i+.7*t,c+t*-1.42]),r=(e,t)=>Array.from({length:16},(r,i)=>n.o(.7+Math.cos(i/16*2*Q)*e,362+Math.sin(i/16*2*Q)*e,t));e.flaeche(`stein`,r(.52,.1)),e.flaeche(`weiss`,r(.44,.12)),e.balken(`dunkel`,n.o(.7,362,.14),n.o(.7,362.34,.14),.05,.02),e.balken(`dunkel`,n.o(.7,362,.14),n.o(.92,361.9,.14),.06,.02)}})(e),function(e){for(let[t,n]of[[[17.6,35.3],[17.6,40.4]],[[13.6,40.4],[13.6,35.3]]])e.wand(t,n).lochwand(`putz`,346.5,351.6,[{s:2.55,z:347.1,b:3,h:3.6,bogen:!0}],{t:4,laibung:`putzGrau`}).block(`lisene`,0,351.6,5.1,352,.25);e.kasten(`dachpappe`,13.6,35.3,351.6,17.6,40.4,352.1)}(e)}),n(`maschinenhaus`,345.6,1918,2013.97,e=>f6(e)),n(`maschinenhaus`,345.6,2013.97,9999,e=>f6(e,!0),{wachsen:!1}),n(`betriebsgebaeude`,343.8,1918,1972,e=>T3(e)),n(`betriebsgebaeude`,343.8,1972,2013.97,e=>T3(e,{umbau:!0}),{wachsen:!1}),n(`betriebsgebaeude`,343.8,2013.97,9999,e=>T3(e,{umbau:!0,kaputt:!0}),{wachsen:!1}),n(`silo`,343.8,1918.4,2013.97,e=>f3(e)),n(`silo`,343.8,2013.97,2018,e=>f3(e,`dachbruch`),{wachsen:!1}),n(`silo`,343.8,2018,9999,e=>f3(e,`heute`),{wachsen:!1}),n(`silo`,343.8,2005,9999,m3,{wachsen:!1}),n(`garagen`,345.2,1958,2013.97,e=>{e.kasten(`putz`,57.5,-43.6,344.4,67.5,-29.7,348).kasten(`dachpappe`,57.2,-43.6,348,67.7,-29.5,348.35);let t=e.wand([57.5,-29.7],[57.5,-43.6]);for(let[e,n]of[[1.2,3.4],[4.1,6.4],[7.1,9.3],[10.5,11.9]]){t.platte(`tuer`,e,344.9,n,347.45,.03);for(let r=e+.28;r<n-.1;r+=.28)t.platte(`dunkel`,r-.015,344.9,r+.015,347.45,.04)}t.block(`putz`,0,347.55,t.L,347.75,.12)}),n(`turm`,343.8,1917.6,2013.97,e=>{(function(e,t,n){let r=h4(4.1,1.55),i=[...Array.from({length:16},(e,n)=>t+n*2.3200000000000007),n],a=(t,n,r,i,a)=>e.balken(`turmstahl`,[...t,n],[...r,i],a);r.forEach((e,o)=>{let s=r[(o+1)%8],c=o%2==0,l=Math.hypot(s[0]-e[0],s[1]-e[1]),u=t=>[e[0]+(s[0]-e[0])*t,e[1]+(s[1]-e[1])*t];if(a(e,t,e,n,.34),c)for(let e of[-.53,.53])a(u(.5+e/l),t,u(.5+e/l),381,.15);for(let t=0;t<=15;t++){let n=i[t],r=i[t+1];if(a(e,n,s,n,.19),t===15)c?(a(e,n,u(.46),r,.15),a(u(.54),r,s,n,.19)):(a(e,n,s,r,.16),a(s,n,e,r,.16));else if(c){let i=u(.5);t%2?(a(e,n,i,r,.15),a(i,r,s,n,.15)):(a(i,n,e,r,.15),a(s,r,i,n,.15))}else a(e,n,s,r,.13),a(s,n,e,r,.13)}});let[o,s]=m4,c=t=>{e.kasten(`stahl`,o-3.6,s-3.6,t,o-.4,s+3.6,t+.12),e.balken(`stahl`,[o-.3,s-3.9,t],[o-.3,s+3.9,t],.3)};for(let e=2;e<15;e+=3)c(i[e]);for(let t=0;t<15;t++){let n=t%2?1:-1;e.balken(`stahl`,[o-2.4*n,s+2.9,i[t]+.1],[o+2.4*n,s+2.9,i[t+1]],.7,.1)}for(let n of[-1.5,1.5])for(let r of[.4,2.4])e.balken(`stahl`,[o+r,s+n,t],[o+r,s+n,381],.08);e.prisma(`stahl`,h4(3.95,1.5),380.5,380.62,{boden:!0})})(e,343.8,382),function(e){let[t,n]=m4,r=376.6;for(let i of[-1.5,1.5])for(let a=0;a<20;a++){let o=a/20*2*p4,s=(a+1)/20*2*p4,c=e=>[t+Math.cos(e)*2.1,n+i,r+Math.sin(e)*2.1];e.balken(`scheibe`,c(o),c(s),.28,.22),a%3==0&&e.balken(`scheibe`,[t,n+i,r],c(o),.1)}e.balken(`stahl`,[t,n-3.6,r],[t,n+3.6,r],.35);for(let i of[-3.4,0,3.4])e.kasten(`stahl`,t-.5,n+i-.3,374.6,t+.5,n+i+.3,r)}(e)}),n(`turm`,364,1919.4,1958,e=>g4(e,364,382),{wachsen:!1}),n(`turm`,364,1958,1978,e=>g4(e,364,371.5,`blechWeiss`),{wachsen:!1}),n(`turm`,379,1919.4,2012.3,e=>_4(e,!0),{wachsen:!1}),n(`turm`,379,2012.3,2013.97,e=>_4(e,!1),{wachsen:!1}),n(`werkstatt`,348.8,1919,2003.68,e=>p6(e)),n(`werkstatt`,348.8,2003.68,9999,e=>p6(e,!0),{wachsen:!1}),n(`hof`,345,1919.5,1972,e=>m6(e,!0)),n(`hof`,345,1972,9999,e=>m6(e),{wachsen:!1}),n(`hof`,347,1919.5,x6,_6),n(`hof`,345,1920,1955,g6),n(`hof`,345,1990,9999,h6,{wachsen:!1}),n(`hof`,347,x6,9999,e=>{(function(e){let t=347.1,n=-21.15;for(let[t,n]of[[6.2,6.78],[-8.8,-8]])e.kasten(`putzHaus`,-21.5,t,346.1,-20.799999999999997,n,349.55).kasten(`rinne`,-21.549999999999997,t-.05,349.55,-20.75,n+.05,349.63);let r=(r,i,a)=>{for(let o=r;o<=i;o+=.17)e.balken(`eisenfenster`,[n,o,346.90000000000003],[n,o,t+a],.035);for(let o of[.15,a-.05])e.balken(`eisenfenster`,[n,r,t+o],[n,i,t+o],.06)};r(3.46,6.14,1.8),r(-7.95,-4,1.8);for(let[r,i]of[[3.45,1],[-4.02,-1]]){e.halt(n,r,0,i*.5,()=>{for(let t=1;t<19;t++)e.balken(`eisenfenster`,[t*.19,0,347.15000000000003],[t*.19,0,348.90000000000003],.035);for(let n of[.1,.95,1.75])e.balken(`eisenfenster`,[0,0,t+n],[3.5,0,t+n],.06)}),e.zylinder(`eisenfenster`,n,r,346.5,347.45000000000005,.24,.17,8).zylinder(`eisenfenster`,n,r,347.45000000000005,348.8,.1,.09,8).zylinder(`eisenfenster`,n,r,348.8,351.1,.06,.05,8),e.balken(`eisenfenster`,[n,r-.48,350.55],[n,r+.48,350.55],.05);for(let t of[-1,1])e.balken(`eisenfenster`,[n,r+t*.4,350.55],[n,r,350.20000000000005],.04);e.dreh(`weiss`,n,r,Array.from({length:7},(e,t)=>{let n=-Q/2+Q*t/6;return[Math.max(0,Math.cos(n)*.19),351.28000000000003+Math.sin(n)*.19]}),12)}})(e),function(e){let t=(t,n,r,i)=>{let a=Math.hypot(n[0]-t[0],n[1]-t[1]),o=Math.max(1,Math.round(a/2.8)),s=347.1;for(let[c,l]of[[t,n],[n,t]]){let t=e.wand(c,l);if(t.block(`putzHaus`,0,345.1,a,s+r-.12,.15).block(`sockel`,0,345.1,a,347.40000000000003,.2).block(`rinne`,-.05,s+r-.12,a+.05,s+r,.24),i)for(let e=0;e<o;e++)t.block(`liseneHaus`,e*a/o+.3,347.70000000000005,(e+1)*a/o-.3,s+r-.45,.19).platte(`putzHaus`,e*a/o+.42,347.82000000000005,(e+1)*a/o-.42,s+r-.57,.2)}};t([-36,-15.6],[-25.4,-15.5],2.35,!0),t([-34,13.9],[-28,12.4],2.3,!0),t([-28,12.4],[-23.2,13.4],2.3,!1),t([-38.5,17.6],[-34,13.9],2.3,!1);let n=e.wand([-25.4,-15.5],[-23,-15.6]);n.platte(`holz`,0,346.6,n.L,349.20000000000005,.03),e.wand([-23,-15.6],[-25.4,-15.5]).platte(`holz`,0,346.6,n.L,349.20000000000005,.03)}(e)}),n(`holzplatz`,346,1919.5,1957,v6),n(`garten`,340,1922,1956,b6),n(`schaltanlage`,347,1964,9999,e=>{c4(e,[[146.7,-.4],[161.6,-.4],[161.6,12.6],[146.7,12.6]],{z0:347,zt:351.6,mat:`putzGrau`,sockel:.4,raster:3.6,lisene:!1,reihen:[{z:348.6,b:1.6,h:1.4,sx:2,sz:2}],gesims:.3}),e.kasten(`dachpappe`,146.3,-.8,351.6,162,13,351.9)});let a=new li,o=y6(`schutt`,47,28,1.05);o.userData.id=`halde`,a.add(o),a.position.set(...r6(200,-162),329.5),t.add(a),Sy(a,1927,1938);let s=new li;s.add(y6(`dolomit`,20,7,1.5,5)),s.position.set(206,-56,342),t.add(s),Sy(s,1938,1969);let c=new J(0xd8c4a2),l=n2([[1920,0],[1945,.6],[1998,1],[2008,0]]),u=new J(0xffffff),d=new J(0xcfcabd),f=new J(0xe6c07c),p=fy.firstlicht.color.clone(),m=new J(7827818),h=fy.firstlicht.opacity;return wy(e=>{let t=Math.min(1,Math.max(0,(e-1968)/6));fy.firstlicht.color.copy(p).lerp(m,t),fy.firstlicht.opacity=h+(1-h)*t,fy.firstlicht.metalness=.4*(1-t),fy.firstlicht.roughness=.2+.75*t,fy.putzHaus.color.copy(u).lerp(d,l(e));let n=n2([[1920,0],[1971,.5],[2026,1]])(e);fy.liseneHaus.color.copy(u).lerp(d,l(e));for(let e of[`putz`,`lisene`])fy[e].color.copy(u).lerp(d,n*.8);for(let e of[`beton`,`betonHell`])fy[e].color.copy(u).lerp(c,n);fy.turm.color.copy(u).lerp(f,n)}),t}(e.szene),C5.style.width=`80%`,await w5();let n=[function(){let e=Sv.lodPos,t=e.length/9,n=new Float32Array(t*9),r=new Uint8Array(t*9),i=new Float32Array(t*3),a=null,o=0;for(let s=0;s<t;s++){let t=e[s*9],c=e[s*9+1];(!a||Math.hypot(t-a[0],c-a[1])>260)&&o++,a=[t,c];let l=Sv.lodArt[s]?tb[o*7%6]:nb[o*5%6];for(let t=0;t<3;t++){for(let i=0;i<3;i++)n[s*9+t*3+i]=e[s*9+t*3+i]/10+(i===2?300:0),r[s*9+t*3+i]=l[i];i[s*3+t]=1880+Sv.lodJahr[s]}}return E6(eb(n,r,T6(new cf({vertexColors:!0,roughness:.9,side:2})),{aVon:i}),{})}(),function(){let e=[],t=[],n=[],r=[],i=0;for(let a of Sv.gebaeude){r.push(e.length/3);let o=a.r,s=Math.min(...o.map(e=>g2(...e,2026)))-.5,c=s+(a.h||5+i*37%30/10),l=nb[i*5%6],u=tb[i*7%6];i++;let d=a.j??1885+(i*53%100)**1.06,f=(r,i,a,o)=>{e.push(...r,...i,...a);for(let e=0;e<3;e++)t.push(...o),n.push(d)},p=0;for(let e=0;e<o.length;e++){let t=o[e],n=o[(e+1)%o.length];p+=t[0]*n[1]-n[0]*t[1]}let m=p>0?o:[...o].reverse();for(let e=0;e<m.length;e++){let t=m[e],n=m[(e+1)%m.length];f([...t,s],[...n,s],[...n,c],l),f([...t,s],[...n,c],[...t,c],l)}if(m.length===4){let e=e=>Math.hypot(m[(e+1)%4][0]-m[e][0],m[(e+1)%4][1]-m[e][1]),t=e(0)>=e(1)?0:1,n=m[t],r=m[(t+1)%4],i=m[(t+2)%4],a=m[(t+3)%4],o=(e,t)=>[(e[0]+t[0])/2,(e[1]+t[1])/2],s=c+Math.min(4,e((t+1)%4)*.4),d=[...o(n,a),s],p=[...o(r,i),s];f([...n,c],[...r,c],p,u),f([...n,c],p,d,u),f([...i,c],[...a,c],d,u),f([...i,c],d,p,u),f([...r,c],[...i,c],p,l),f([...a,c],[...n,c],d,l)}else for(let e of vd.triangulateShape(m.map(e=>new W(...e)),[]))f(...e.map(e=>[...m[e],c]),u)}let a=eb(new Float32Array(e),new Uint8Array(t),T6(new cf({vertexColors:!0,roughness:.9,side:2})),{aVon:new Float32Array(n)});return a.castShadow=!1,a.userData.start=r,a}(),function(){let e=[],t=[],n=[],r=[],i=[],a=Ev(5),o=([o,s,c,l,u,d],f)=>{i.push(e.length/3);let p=Math.cos(u*Math.PI/180),m=Math.sin(u*Math.PI/180),h=g2(o,s,1905)-.8,g=(c*l>90?5.2:3.6)+a()*1.4,_=h+.8+g,v=_+l*.52,y=(e,t,n)=>[o+e*p-t*m,s+e*m+t*p,n],b=c/2,x=l/2,S=f?[[142,122,100],[120,104,92]][a()*2|0]:[[226,218,202],[212,198,174],[196,178,150],[170,140,112],[206,202,194]][a()*5|0],C=a()<.55?[86,88,94]:[126,70,52],w=d+a()*6-3,T=(i,...a)=>{for(let o=1;o<a.length-1;o++){e.push(...a[0],...a[o],...a[o+1]);for(let e=0;e<3;e++)t.push(...i.map(e=>255*(e/255)**2.2)),n.push(1880),r.push(w)}};T(S,y(-b,-x,h),y(b,-x,h),y(b,-x,_),y(-b,-x,_)),T(S,y(b,x,h),y(-b,x,h),y(-b,x,_),y(b,x,_)),T(S,y(b,-x,h),y(b,x,h),y(b,x,_),y(b,0,v),y(b,-x,_)),T(S,y(-b,x,h),y(-b,-x,h),y(-b,-x,_),y(-b,0,v),y(-b,x,_)),T(C,y(-b-.35,-x-.35,_-.25),y(b+.35,-x-.35,_-.25),y(b+.35,0,v+.1),y(-b-.35,0,v+.1)),T(C,y(b+.35,x+.35,_-.25),y(-b-.35,x+.35,_-.25),y(-b-.35,0,v+.1),y(b+.35,0,v+.1));let E=[58,56,54];for(let e of[1,-1])for(let t=0;t<Math.floor(c/3);t++)for(let n of g>4.6?[1.2,3.7]:[1.2]){let r=-b+c*(t+.5)/Math.floor(c/3),i=h+.8+n,a=[y(r-.45,e*(x+.03),i),y(r+.45,e*(x+.03),i),y(r+.45,e*(x+.03),i+1.25),y(r-.45,e*(x+.03),i+1.25)];T(E,...e<0?a:a.reverse())}};Sv.altdorf.dorf.forEach(e=>o(e)),Sv.altdorf.gruben.filter(e=>e[0]>500||e[0]<55).forEach(e=>o(e,!0));let s=eb(new Float32Array(e),new Uint8Array(t),T6(new cf({vertexColors:!0,roughness:.92,side:2}),{bis:!0}),{aVon:new Float32Array(n),aBis:new Float32Array(r)});return s.userData.start=i,E6(s,{bis:!0})}(),ub(e7?.5:1)],r=n[3],i=rb(e7?.35:1);n.push(function(){let e=new li;e.name=`wasser`;for(let t of Sv.flaechen){if(t.t!==`water`)continue;let n=t.r,r=n.map(e=>new W(...e)),i=Math.abs(vd.area(r)),a=t.n?.includes(`Rhein`)||i>4e5;if(i<250)continue;let o=n.map(e=>g2(...e,2026)).sort((e,t)=>e-t),s=o[o.length>>3]+(a?1.2:.25),c=new Cd(new _u(r));c.translate(0,0,s);let l=new dc(c,fy.wasser);l.receiveShadow=!0,l.userData.z=s,e.add(l)}return e}(),i),e.szene.add(...n),C5.style.width=`90%`,await w5(),function(e){let t=new li,n=Ev(77);t.name=`altanlage`,e.add(t);let r=(e,n,r,i,a,o,s,c)=>{let l=g2(n,r,1910),u=i6(t,e,0,a,o,e=>s(e,0),c);return u.position.set(n,r,l),u.rotation.z=i,u};r(`altschacht`,107,db,Math.PI,1888,1906,fb),r(`altschacht`,107,db,Math.PI,1906,1921,pb),r(`altbruecke`,107,db,Math.PI,1909,1921,mb),r(`altmaschine`,80,-378,0,1890,1924,hb);let i=[`fach`,`stein`,`ziegel`,`fach`,`stein`,`schuppen`,`fach`,`schuppen`];for(let[e,[t,a,o,s,c,l]]of Sv.altdorf.gruben.entries())t>500||t<55||Math.hypot(t-107,a-db)<19||Math.hypot(t-80,a+378)<19||Math.hypot(t-145,a+381)<12||r(`altbauten`,t,a,c*Math.PI/180,1889+e*7%17,l,t=>gb(t,o,s,0,o*s<75?`schuppen`:i[e%8],n()));let a=(e,n,r,i,a,o,s,c,l)=>{let u=new li;u.add(y6(r,i,a,o,l)),u.position.set(e,n,g2(e,n,1910)),u.userData.id=`althalde`,t.add(u),Sy(u,s,c)};return a(126,-400,`schutt`,21,6,1.2,1891,1935,3),a(160,-376,`erz`,9,4,1.4,1896,1921,6),a(92,-356,`kohle`,6,2.6,1.2,1892,1921,9),r(`holzplatz_alt`,170,-412,.2,1890,1921,e=>{for(let t=0;t<5;t++)for(let n=0;n<6;n++)for(let r=0;r<6;r++)e.balken(r%2?`holzRoh`:`holz`,[t*4.4-11+r*.3,0,n*.27+.1],[t*4.4-11+r*.3,3.4,n*.27+.1],.25)}),t}(e.szene);let a=function(e){let t=new li;t.name=`ofen`,e.add(t);let n=(...e)=>i6(t,...e),r=bb[0]-yb[0],i=bb[1]-yb[1],a=Math.hypot(r,i),o=Math.atan2(i,r),s=(e,t=0)=>[yb[0]+Math.cos(o)*e-Math.sin(o)*t,yb[1]+Math.sin(o)*e+Math.cos(o)*t],c=e=>355.6+4.599999999999966*e/a,l=new li,u=new r4(`ofen`);u.zylinder(`stahlRost`,0,0,0,a,1.75,1.75,40);for(let e of[12,37,62,88])u.zylinder(`stahl`,0,0,e-.45,e+.45,2.12,2.12,40);for(let e of[50]){u.zylinder(`stahl`,0,0,e-.3,e+.3,2.5,2.5,48);for(let t=0;t<48;t++)u.halt(0,0,0,t/48*6.2832,()=>u.kasten(`stahl`,2.45,-.08,e-.3,2.62,.08,e+.3))}for(let e=0;e<3;e++)u.halt(0,0,0,e*2.094,()=>u.kasten(`stahlRost`,1.72,-.2,20,1.95,.2,30).kasten(`stahlRost`,1.72,-.2,66,1.95,.2,80));l.add(u.fertig()),l.traverse(e=>e.userData.id=`ofen`);let d=new li;d.position.set(yb[0],yb[1],355.6),d.lookAt(new G(bb[0],bb[1],360.2)),d.add(l);let f=new li;f.add(d),t.add(f),Sy(f,1964.15,vb),n(`ofen`,_b,1963.6,1981,e=>{for(let t of[12,37,62,88])e.halt(...s(t),0,o,()=>{let n=c(t);e.prisma(`betonHell`,[[-1.8,-3],[1.8,-3],[1.8,3],[-1.8,3]],348.7,n-2.7);for(let t of[-1.35,1.35])e.kasten(`stahl`,-.6,t-.35,n-2.7,.6,t+.35,n-1.8)});e.halt(...s(50),0,o,()=>e.kasten(`betonHell`,-2,2.2,349.7,2,6.4,353.7).kasten(`stahl`,-1,2.4,353.7,1,5,355.3))}),n(`ofen2`,_b,1964.2,1984,e=>{for(let[t,n]of[10,28,46,64,82].entries())e.halt(...s(n,15),0,o,()=>{e.kasten(`betonHell`,-3,-3.6,348.7,3,3.6,353.3+t%2),e.kasten(`betonHell`,-2.2,-2.8,_b,2.2,-1.2,354.7+t%2).kasten(`betonHell`,-2.2,1.2,_b,2.2,2.8,354.7+t%2);for(let t of[-1.8,0,1.8])for(let n of[-2,2])e.balken(`stahlRost`,[t,n,353.7],[t,n,356.3],.05)})}),n(`ofenturm`,_b,1963.6,vb,e=>e.halt(287,38,0,o,()=>{let t=4.130000000000001;for(let n=0;n<10;n++){let r=_b+n*t,i=r+t,a=[[-7,-7],[7,-7],[7,7],[-7,7]];a.forEach((t,n)=>{let o=a[(n+1)%4],s=[(t[0]+o[0])/2,(t[1]+o[1])/2];e.balken(`stahl`,[...t,r],[...t,i],.5).balken(`stahl`,[...s,r],[...s,i],.34).balken(`stahl`,[...t,i],[...o,i],.36).balken(`stahl`,[...t,r],[...s,i],.16).balken(`stahl`,[...s,r],[...t,i],.16).balken(`stahl`,[...s,r],[...o,i],.16).balken(`stahl`,[...o,r],[...s,i],.16)}),n%2&&e.kasten(`stahl`,-7,-7,i-.1,7,7,i+.08),e.balken(`stahl`,[n%2?-5:5,6,r],[n%2?5:-5,6,i],.8,.12)}e.zylinder(`stahlRost`,0,0,356,384,2.6,2.6,24).zylinder(`stahlRost`,0,0,384,392,2.6,4.6,24),e.kasten(`blech`,-7,-7,351,3,-1,362),e.kasten(`blechWeiss`,-7.6,-7.6,392,7.6,7.6,401.5,{boden:!0}),e.kasten(`stahl`,-7.8,-7.8,401.5,7.8,7.8,401.9);for(let t=0;t<4;t++)e.halt(0,0,0,t*Math.PI/2,()=>e.wand([-7,-7.6],[7,-7.6]).platte(`glas`,1.4,397.6,12.6,398.8,.06));for(let[t,n]of[[3.4,9],[-2.6,7.6]])e.zylinder(`stahlHell`,t,3,401,401+n,1.1,1,20)})),n(`brennerhaus`,_b,1963.6,1977,e=>e.halt(161,31,0,o,()=>{e.kasten(`ziegelgelb`,-10.5,-7.5,349.7,10.5,7.5,355.7),e.kasten(`blechWeiss`,-10.5,-7.5,355.7,10.5,7.5,363.2),e.walmdach(`dachpappe`,-10.5,-7.5,10.5,7.5,363.2,365.3,{walm:0,ueb:.5});for(let t of[-10.5,10.5])e.flaeche(`blechWeiss`,t<0?[[t,7.5,363.2],[t,-7.5,363.2],[t,0,365.2]]:[[t,-7.5,363.2],[t,7.5,363.2],[t,0,365.2]]);for(let[t,n]of[[[-10.5,-7.5],[10.5,-7.5]],[[-10.5,7.5],[-10.5,-7.5]]]){let r=e.wand(t,n);r.platte(`glas`,1.6,357.5,r.L-1.6,358.9,.05),r.platte(`tor`,2,_b,6,354.9,.05);for(let e=8;e<r.L-2;e+=3)r.fenster(e,352.3,1.8,1.8,{gewaende:null,sx:3})}})),n(`ofen`,_b,1964,vb,e=>{for(let[t,n,r,i,a]of[[160,53,8,6,3.6],[150,44,7,5,3.2],[196,20,12,5,3.4]])e.halt(t,n,0,o,()=>{e.kasten(`ziegelgelb`,-r/2,-i/2,349.7,r/2,i/2,_b+a).kasten(`dachpappe`,-r/2-.4,-i/2-.4,_b+a,r/2+.4,i/2+.4,_b+a+.3),e.wand([-r/2,-i/2],[r/2,-i/2]).tuer(1.6,_b,1.2,2.2).fenster(r*.7,351.8,1.4,1.2,{gewaende:null})})}),n(`dolomitsilos`,346.8,1963.8,1985,e=>e.halt(105,-77,0,.05,()=>{for(let t of[-4.9,4.9])for(let n of[-4.9,4.9]){e.zylinder(`betonHell`,t,n,350.5,365.5,4.6,4.6,32),e.zylinder(`stahl`,t,n,348.2,350.5,1,4.4,20);for(let r=0;r<6;r++)e.balken(`betonHell`,[t+Math.cos(r*1.047)*4,n+Math.sin(r*1.047)*4,345],[t+Math.cos(r*1.047)*4,n+Math.sin(r*1.047)*4,350.6],.7)}e.kasten(`blechWeiss`,-10.4,-10.4,365.5,10.4,10.4,370.6,{boden:!0}),e.kasten(`dachpappe`,-10.8,-10.8,370.6,10.8,10.8,371),e.kasten(`blechWeiss`,-4.5,-5,371,5,5,374.4),e.kasten(`dachpappe`,-4.8,-5.3,374.4,5.3,5.3,374.7);for(let t=0;t<4;t++)e.halt(0,0,0,t*Math.PI/2,()=>e.wand([-10.4,-10.4],[10.4,-10.4]).platte(`glas`,2,367.8,18.8,369,.06))})),n(`bandturm`,347,1963.8,1985,e=>{e.halt(125,-42,0,.05,()=>{e.kasten(`blech`,-6,-5,346,6,5,363.5),e.kasten(`dachpappe`,-6.3,-5.3,363.5,6.3,5.3,363.9);for(let t of[350,355,360])e.wand([-6,-5],[6,-5]).fenster(3,t,1.6,1.4,{gewaende:null,bank:!1}).fenster(8.6,t,1.6,1.4,{gewaende:null,bank:!1})})});let p=(e,t,n,r,i)=>{let a=new G(...n).sub(new G(...t)),o=new G(-a.y,a.x,0).setLength(1.35).toArray();for(let i of[-1,1]){let a=e=>[e[0]+o[0]*i,e[1]+o[1]*i,e[2]];e.fachwerk(`stahl`,a(t),a(n),2.3,r,.17)}let s=(e,t,n)=>[e[0]+o[0]*t,e[1]+o[1]*t,e[2]+n];e.flaeche(`blech`,[s(t,-1.15,2.35),s(n,-1.15,2.35),s(n,1.15,2.35),s(t,1.15,2.35)].reverse()),e.flaeche(`stahl`,[s(t,1,.1),s(n,1,.1),s(n,-1,.1),s(t,-1,.1)]),e.flaeche(`dolomit`,[s(t,.4,.75),s(n,.4,.75),s(n,-.4,.75),s(t,-.4,.75)].reverse());for(let r of i){let i=t.map((e,t)=>e+(n[t]-e)*r),a=r>.5?350:346;for(let t of[-1,1])e.balken(`weiss`,[i[0]+o[0]*t*2.2,i[1]+o[1]*t*2.2,a-1],[i[0]+o[0]*t*.9,i[1]+o[1]*t*.9,i[2]],.42);for(let t=.2;t<1;t+=.2){let n=2.2-1.3000000000000003*t,r=a+(i[2]-a)*t;e.balken(`weiss`,[i[0]-o[0]*n,i[1]-o[1]*n,r],[i[0]+o[0]*n,i[1]+o[1]*n,r],.2)}}};n(`bandbruecken`,346,1963.9,vb,e=>{p(e,[111,-72,371.5],[283,33,394],40,[.22,.4,.58,.76]),p(e,[160,24,359],[128,-37,359.5],14,[.55]),p(e,[122,-47,357.5],[109,-67,366.5],6,[])}),n(`tanks`,347,1964,1978,e=>{for(let[t,n]of[[219,-50],[231,-47]]){e.zylinder(`stahlHell`,t,n,345,357.5,5.2,5.2,36),e.zylinder(`stahlHell`,t,n,357.5,358.6,5.2,.4,36);for(let r of[349,353,357])e.zylinder(`stahl`,t,n,r,r+.12,5.27,5.27,36,{deckel:!1});e.balken(`stahl`,[t-5.3,n,346],[t-5.3,n,358.4],.5,.1)}}),n(`lkw`,344,1961,1972,e=>{for(let[t,n,r,i]of[[-52,-58,.4,`blech`],[-60,-80,1.2,`rot`],[142,-18,.1,`gelb`],[180,-62,2,`gelb`],[150,12,.5,`blech`]])e.halt(t,n,t<0?343.6:t===150?350.6:346.9,r,()=>{e.kasten(`stahl`,-4,-1.1,.7,3.6,1.1,1.1),e.kasten(i,1.8,-1.15,1,3.8,1.15,2.7),e.wand([3.8,-1.15],[3.8,1.15]).platte(`glas`,.2,1.9,2.1,2.5,.03),e.kasten(`stahlRost`,-4,-1.2,1.1,1.5,1.2,2.2);for(let t of[-3,-1.8,2.7])for(let n of[-1,1])for(let r=0;r<10;r++){let i=r*.628,a=i+.628;e.balken(`dunkel`,[t+Math.cos(i)*.4,n*1.05,.5+Math.sin(i)*.4],[t+Math.cos(a)*.4,n*1.05,.5+Math.sin(a)*.4],.22,.3)}})});for(let[e,n,r,i]of[[196,-92,17,8],[236,-100,13,6],[262,12,0,0]])if(r){let a=new li;a.add(y6(`dolomit`,r,i,1.3,e)),a.position.set(e,n,343),a.userData.id=`dolomithalde`,t.add(a),Sy(a,1960,1978)}let m=[],h=new xd(1,1);for(let e=0;e<44;e++){let n=new dc(h,fy.rauch.clone());n.userData.p=e/44,n.userData.k=e%2,m.push(n),t.add(n)}let g=0;return{g:t,takt(e){let t=xy()>=1964.2&&xy()<1972;g+=e,l.rotation.z+=e*(t?.22:0);for(let e of m){if(e.visible=t,!t)continue;let n=(e.userData.p+g*.035)%1,r=e.userData.k?[290.4,41,410]:[284.4,41,408.6],i=Math.sin(e.userData.p*40)*3*n;e.position.set(r[0]+n*62+i,r[1]+n*26+i,r[2]+n*30),e.scale.setScalar(1+n*11),e.material.opacity=.34*(1-n)**1.6*Math.min(1,n*12)}return t}}}(e.szene),o=function(e){let t=new li;t.name=`seilbahn`,e.add(t);let n=Tb(t,Cb.alt),r=Tb(t,Cb.neu),i=(...e)=>i6(t,...e);return i(`station`,343,1920.5,1973,e=>{let[t,n]=n6(140,-54);e.halt(t,n,0,.051,()=>{e.kasten(`beton`,-13,-9,341,11,9,347);for(let[t,n]of[[[-13,-9],[11,-9]],[[11,9],[-13,9]],[[11,-9],[11,9]]]){let r=e.wand(t,n);r.platte(`holzAlt`,0,347,r.L,352.5);let i=Math.round(r.L/4);for(let e=0;e<i;e++)r.fenster((e+.5)*r.L/i,348.4,2.4,2.2,{gewaende:null,sx:4})}e.walmdach(`dachpappe`,-13,-9,11,9,352.5,358,{walm:0,ueb:.6}),e.flaeche(`holzAlt`,[[11,-9,352.5],[11,9,352.5],[11,0,357.9]]);for(let t=0;t<5;t++){let n=-9+t*7.5;for(let t of[-1,1])e.balken(`stahl`,[n,t*11,342],[n+3,t*5,362],.34).balken(`stahl`,[n+6,t*11,342],[n+3,t*5,362],.34);if(e.balken(`stahl`,[n+3,-5,362],[n+3,5,362],.34),t<4)for(let t of[-1,1])e.balken(`stahl`,[n+3,t*5,362],[n+10.5,t*5,362],.3).balken(`stahl`,[n+6,t*11,342],[n+10.5,t*5,362],.15)}})}),i(`winkelstation`,339,1920.5,1969,e=>{let t=[127,-150],n=[166,-172],r=Math.atan2(n[1]-t[1],n[0]-t[0]),i=Math.hypot(n[0]-t[0],n[1]-t[1]),a=g2(146,-161,1950);e.halt(t[0],t[1],a,r,()=>{for(let t=0;t<=i;t+=i/6)for(let n of[-4,4])e.balken(`stahl`,[t,n,-4],[t,n,5],.35);e.kasten(`holz`,-1,-4.6,5,i+1,4.6,5.3,{boden:!0}).kasten(`holzAlt`,-1,-4.6,5.3,i+1,4.6,10),e.walmdach(`blech`,-1,-4.6,i+1,4.6,10,12.6,{walm:0,ueb:.5});let t=e.wand([-1,-4.6],[i+1,-4.6]);for(let e=0;e<9;e++)t.fenster(3+e*4.8,6.6,2.2,1.8,{gewaende:null,sx:4})})}),i(`verladung`,g2(-170,6480),1912.5,1967.6,e=>{e.halt(-188,6476,0,.98,()=>{e.kasten(`holzAlt`,-16,-6,88,4,6,97),e.walmdach(`blech`,-16,-6,4,6,97,100.4,{walm:0,ueb:.6});for(let t of[-14,-7,0])for(let n of[-5,5])e.balken(`stahl`,[t,n,74],[t,n,88],.5);for(let t of[-3,3])e.fachwerk(`stahl`,[4,t,89],[92,t,89],5.4,20,.3);for(let t=4;t<=92;t+=8.8)e.balken(`stahl`,[t,-3,89],[t,3,89],.22).balken(`stahl`,[t,-3,94.4],[t,3,94.4],.2);e.kasten(`holz`,4,-2.4,89.1,92,2.4,89.3);for(let t of[30,56])for(let n of[-3,3])e.balken(`stahl`,[t-3,n*1.6,72],[t,n,89],.5).balken(`stahl`,[t+3,n*1.6,72],[t,n,89],.5);e.balken(`stahl`,[56,-3,94],[60,0,106],.4).balken(`stahl`,[56,3,94],[60,0,106],.4).balken(`stahl`,[60,0,106],[92,0,94.5],.16).balken(`stahl`,[60,0,106],[20,0,94.5],.16),e.halt(84,14,76.4,Math.PI/2+.1,()=>{e.prisma(`stahl`,[[-27,-3.6],[22,-3.6],[29,0],[22,3.6],[-27,3.6]],-.6,2.2),e.kasten(`erz`,-18,-2.7,2,18,2.7,2.7).kasten(`weiss`,-26,-2.4,2.2,-20,2.4,5)})})}),{g:t,linien:{alt:n.S,neu:r.S},takt:e=>{let t=n.takt(e),i=r.takt(e);return t||i}}}(e.szene),s=function(e){let t=new li;t.name=`untertage`,t.visible=!1,e.add(t);let n=(e,n,r,i,a)=>i6(t,e,0,n,r,i,{wachsen:!1,schatten:!1,...a}),r=Ev(31);Object.assign(fy,{fels:Object.assign(fy.bruchstein.clone(),{color:new J(9274488)}),schachtwand:Object.assign(fy.ziegelgelb.clone(),{side:2,color:new J(0xb9b3a6)}),kluft:new cf({color:5857386,roughness:1}),haut:new cf({color:0xb98d6f,roughness:1}),lampe:new cf({color:0xffe2a0,emissive:0xffc860,emissiveIntensity:2.4}),grubenwasser:new cf({color:4165544,emissive:1924984,emissiveIntensity:.8,roughness:.15})});for(let e of t8)e.mat=new cf({color:e.farbe,emissive:e.farbe,emissiveIntensity:.42,roughness:.8}),e.mat.userData.f=new J(e.farbe);let i=new cf({color:0xa08c70,emissive:6969922,emissiveIntensity:.4});for(let[e,t,r]of[[1917.4,343.8,300],[1917.9,300,252],[1918.6,252,224],[1919.6,224,205],[1922,205,128],[1929,128,71]])n(`straubenschacht`,e,9999,e=>f8(e,Eb,2.5,r,t));let a=(e,t,r,i,a,o=9999,s=g2(t,r,i))=>n(e,i,o,e=>f8(e,[t,r],1.9,a,s));a(`altschacht`,107,-381,1890,238),a(`schacht_wald`,584,-525,1904,200),n(`schacht_wald`,1926,9999,e=>f8(e,[584,-525],1.9,132,200)),a(`weiler`,1074,-460,1908,132),n(`weiler`,1958,9999,e=>f8(e,[1074,-460],1.9,72,132)),a(`kaes`,-658,-740,1924,226),n(`altbaue`,1890,9999,e=>{s8(e,[[107,-381],[104,-424],[210,-432]],268,i,{ausbau:60}),s8(e,[[104,-424],[-20,-438]],268,i)}),n(`altbaue`,1900,9999,e=>{s8(e,[[107,-381],[100,-430],[240,-436]],244,i),s8(e,[[100,-430],[0,-444]],244,i)}),n(`altbaue`,1908,9999,e=>s8(e,[[1074,-460],[1060,-486],[930,-492]],210,i,{ausbau:50})),n(`altbaue`,1910,9999,e=>s8(e,[[584,-525],[560,-488],[380,-466]],210,i,{ausbau:40}));let o=[];for(let e of t8){n(e.id,e.von,9999,t=>{d8(t,e),s8(t,[[Eb[0]+1.5,Eb[1]-26],...e.p],e.z,e.mat,{ausbau:190}),e.w&&s8(t,e.w,e.z,e.mat)});let i=[[Eb[0]+1.5,Eb[1]-12],...e.p],a=u8(6),s=new li;s.add(a),t.add(s),Sy(s,e.von+.5,1972,{wachsen:!1}),s.userData.id=e.id,o.push({h:s,v:o8(i),z:e.z,s:60+r()*300,d:1,warte:0})}for(let{s:e,von:t,p:r}of i8)n(e.id,t,9999,t=>s8(t,r,e.z,e.mat));for(let[e,t,r,i,a]of[[300,-436,209,133,1935],[440,-462,229,210,1936],[520,-482,133,77,1931],[250,-424,256,229,1921]])n(`blindschacht`,a,9999,n=>{n.zylinder(`schachtwand`,e,t,i,r,1.2,1.2,10,{deckel:!1,von:0,bis:Math.PI});for(let a=i;a<r;a+=2)n.balken(`holz`,[e-.5,t-.2,a],[e+.5,t-.2,a],.12)});let s=t8[4].mat,c=r8.length-1;for(let e=0;e<c;e++)n(`rheinstollen`,1914.5+e*(e>5?2.05:1.55),9999,t=>s8(t,[r8[e],r8[e+1]],76.8-(c-e)*.12,s,{wasser:!0,breit:2.1}));n(`rheinstollen`,1914.5,9999,e=>{let[t,n]=r8[0];e.halt(t,n,75.6,Math.atan2(304,156),()=>{e.halt(1,0,0,Math.PI/2,()=>e.wand([-5,0],[5,0]).lochwand(`bruchstein`,0,6.5,[{s:5,z:.4,b:3.4,h:4,bogen:!0}],{t:2}))})});let l=new cf({color:0xb06a50,transparent:!0,opacity:.13,side:2,depthWrite:!1,roughness:1}),u=(e,n,r,i)=>{let a=[],o=[],s=Math.ceil(e.ges/14);for(let t=0;t<=s;t++){let o=e.ges*t/s,c=e.bei(o),l=Math.min(o,e.ges-o)/(e.ges*.2),u=t&&t<s?1:.25;for(let e=0;e<30;e++){let t=e<=14?1:-1,s=t>0?e/14:(29-e)/14,d=r+(i-r)*s,f=t*((n*(.55+.45*Math.sin(o*.021+d*.03))*Math.min(1,.35+l)*(1-.35*s)*.5+9)*u);a.push(c.x-Math.sin(c.w)*f,c.y+Math.cos(c.w)*f-s*26+13,d+18*Math.sin(o*.013)*(1-s)+(s<.01?8:s>.99?-8:0))}}for(let e=0;e<s;e++)for(let t=0;t<30;t++){let n=e*30+t,r=e*30+(t+1)%30;o.push(n,r,n+30,r,r+30,n+30)}let c=new ho;c.setAttribute(`position`,new Y(a,3)),c.setIndex(o),c.computeVertexNormals();let u=new dc(c,l);u.renderOrder=3,u.name=`huelle`,t.add(u)},d=[],f=(e,t,n,i,a,o,s)=>{let c=o8(e);u(c,t,n,i);for(let e=0;e<c.ges;e+=11)for(let l=n;l>i;l-=12){let u=c.bei(e),f=(n-l)/(n-i),p=Math.min(e,c.ges-e)/(c.ges*.2),m=t*(.55+.45*Math.sin(e*.021+l*.03))*Math.min(1,.35+p)*(1-.35*f),h=Math.max(1,Math.round(m/12));for(let t=0;t<h;t++){let n=(t-(h-1)/2)*12+(r()-.5)*4,i=18*Math.sin(e*.013);d.push([u.x-Math.sin(u.w)*n,u.y+Math.cos(u.w)*n-f*26+13,l+i*(1-f)+(r()-.5)*4,f>.82&&r()<s*3?2300:a+(o-a)*Math.min(1,Math.max(0,f*.82+.18*Math.abs(e/c.ges-.3)+(r()-.5)*.06))])}}};for(let e of n8)f(...e);let p=e=>{let t=new xd(e,1),n=t.attributes.position,i={};for(let e=0;e<n.count;e++){let t=i[[n.getX(e),n.getY(e),n.getZ(e)].map(e=>e.toFixed(1)).join()]??=.78+r()*.42;n.setXYZ(e,n.getX(e)*t,n.getY(e)*t,n.getZ(e)*t)}return t.computeVertexNormals(),t},m=(e,n,i,a)=>{let o=new Sc(p(a),T6(n,{bis:!0,instanz:!0}),e.length),s=new ci,c=new J;return o.geometry.setAttribute(`aVon`,new mc(new Float32Array(e.length),1)),o.geometry.setAttribute(`aBis`,new mc(new Float32Array(e.map(e=>e[3])),1)),e.forEach((e,t)=>{s.position.set(...e),s.rotation.set(r()*6,r()*6,r()*6);let n=.9+r()*.35;s.scale.set(n,n,n*.9),s.updateMatrix(),o.setMatrixAt(t,s.matrix);let i=.7+r()*.6;o.setColorAt(t,c.setRGB(i,i*(.94+r()*.1),i))}),o.frustumCulled=!1,o.userData.id=i,t.add(o),o};m(d,new cf({color:8015426,roughness:.75,metalness:.15,flatShading:!0}),`erzkoerper`,9.6);let h=[];for(let e=300;e<720;e+=15)for(let t=82;t<128;t+=13)for(let n=0;n<2;n++){let i=(e/45|0)%2;h.push([e+r()*3,-520-n*14-(e-300)*.02,t,i?1959+(e-300)/420*9+(128-t)/46*3:2300])}m(h,new cf({color:0xcfc5ae,roughness:.9,flatShading:!0}),`dolomitlager`,9.8);let g=new r4(`korb`);g.kasten(`stahl`,-.9,-.75,-.1,.9,.75,.05).kasten(`stahl`,-.9,-.75,4.4,.9,.75,4.55);for(let e of[-.85,.85])for(let t of[-.7,.7])g.balken(`stahl`,[e,t,0],[e,t,4.5],.1);g.kasten(`stahl`,-.9,-.75,2.2,.9,.75,2.3),c8(g,-.3,.1,.05,3),c8(g,.4,-.2,.05,2.6),g.halt(0,0,2.3,0,()=>l8(g,0));let _=[-1.1,1.1].map(e=>{g.k.size;let t=new li;return t.userData.o=e,t}),v=g.fertig();_[0].add(v),_[1].add(v.clone());let y=_.map(e=>{let n=new dc(new vl(.045,.045,1,6).rotateX(Math.PI/2).translate(0,0,.5),fy.stahl);return t.add(e,n),n}),b=0,x=t8[0].z,S=t8[4].z,C=0,w=0,T=()=>{let e=t8.filter(e=>xy()>=e.von);return Math.random()<.5||!e.length?e8:e[Math.random()*e.length|0].z},E=function(){let e=-760,t=document.createElement(`canvas`);t.width=2048,t.height=724;let n=n=>(n-e)/1020*t.width,r=e=>(400-e)/360*t.height,i=t.getContext(`2d`),a=Ev(12),o=new dc(new ho,new bs({transparent:!0,opacity:.88,side:2,depthWrite:!0}));o.visible=!1,o.userData.id=`geologie`;let s=new pl(t);s.colorSpace=pt,o.material.map=s;let c=null,l=(e,t)=>{i.beginPath(),e.forEach(([e,t],a)=>i[a?`lineTo`:`moveTo`](n(e),r(t))),i.closePath(),i.fillStyle=t,i.fill()};wy(u=>{if(c===Math.round(u))return;c=Math.round(u),i.clearRect(0,0,t.width,t.height);let d=e=>g2(118,e,u),f=[];for(let t=e;t<=260;t+=8)f.push([t,d(t)]);l([[e,40],...f,[260,40]],`#b9ae97`),i.save(),i.beginPath(),[[e,40],...f,[260,40]].forEach(([e,t],a)=>i[a?`lineTo`:`moveTo`](n(e),r(t))),i.closePath(),i.clip(),l([[-350,40],[-330,180],[-338,420],[260,420],[260,40]],`#8f8790`),l([[-350,40],[-330,180],[-338,420],[-318,420],[-306,180],[-322,40]],`#6c665f`),l([[e,40],[e,330],[-640,330],[-600,150],[-560,40]],`#857a6a`);for(let e=0;e<130;e++){let e=-330+a()*600,t=40+a()*340;i.strokeStyle=`rgba(60,54,66,.35)`,i.lineWidth=1+a()*2,i.beginPath(),i.moveTo(n(e),r(t)),i.lineTo(n(e+14+a()*26),r(t+34+a()*40)),i.stroke()}for(let e=-600;e<-345;e+=13)for(let t=40;t<270;t+=9)i.strokeStyle=`rgba(110,98,74,.35)`,i.strokeRect(n(e+t/9%2*6),r(t),26,18);if(l([[-470,286],[-390,284],[-396,230],[-420,120],[-446,72],[-462,72],[-452,130],[-462,230]],`#4a2a22`),l([[e,420],...Array.from({length:60},(t,n)=>[e+n*7.4,279+4*Math.sin(n*.5)]),[-322,420]],`#d2b26c`),u>1895){let e=Math.min(1,(u-1895)/70);i.globalAlpha=.55*e,l([[-478,300],[-380,300],[-392,260-150*e],[-440,250-160*e],[-462,262]],`#9a9080`),i.globalAlpha=1}i.restore(),s.needsUpdate=!0;let p=[],m=[];for(let t=0;t<f.length-1;t++){let[n,r]=f[t],[i,a]=f[t+1],o=(t,n)=>{p.push(118,t,n),m.push((t-e)/1020,(n-40)/360)};o(n,40),o(i,40),o(i,a),o(n,40),o(i,a),o(n,r)}o.geometry.dispose(),o.geometry=new ho,o.geometry.setAttribute(`position`,new Y(p,3)),o.geometry.setAttribute(`uv`,new Y(m,2))});for(let[e,t,n]of[[`Taunusquarzit`,60,190],[`Mitteldevonischer Dolomit`,-545,150],[`Eisenmanganerz`,-424,205],[`Tertiärer Sand`,-540,291],[`Schiefer`,-700,200]]){let r=document.createElement(`canvas`),i=r.getContext(`2d`),a=`600 44px "Barlow Semi Condensed", Barlow, sans-serif`;i.font=a;let s=r.width=i.measureText(e).width+36|0;r.height=64,i.font=a,i.fillStyle=`rgba(22,27,31,.82)`,i.fillRect(0,0,s,64),i.fillStyle=`#ece6d8`,i.fillText(e,18,46);let c=new pl(r);c.colorSpace=pt;let l=new ps(new Eo({map:c,depthTest:!1,sizeAttenuation:!1,fog:!1}));l.scale.set(s/64*.023,.023,1),l.position.set(118,t,n),l.renderOrder=5,o.add(l)}return{m:o}}();t.add(E.m);let D=fy.grubenwasser;return{g:t,schnitt:E.m,zuege:o,korb:_,weit(e){let t=Math.min(1,Math.max(0,(e-90)/420));for(let e of t8)e.mat.emissiveIntensity=.04+.38*t,e.mat.color.copy(e.mat.userData.f).multiplyScalar(.42+.58*t)},takt(e){b+=e;let t=xy()>=1920&&xy()<1972;D.emissiveIntensity=.75+.25*Math.sin(b*2.2),fy.lampe.emissiveIntensity=t||xy()<1920?2.4:0;for(let t of o){if(t.warte>0){t.warte-=e;continue}t.s+=t.d*e*9,t.s>t.v.ges-4?(t.d=-1,t.warte=2.5):t.s<22&&(t.d=1,t.warte=3);let n=t.v.bei(t.s);t.h.position.set(n.x,n.y,t.z),t.h.rotation.z=n.w}if(w>0)w-=e;else if((C=Math.min(1,C+e*26/Math.max(20,Math.abs(S-x))))>=1){x=S;do S=T();while(S===x&&xy()>1920);C=0,w=2.6}let n=C*C*(3-2*C),r=x+(S-x)*n,i=t8.filter(e=>xy()>=e.von).at(-1)?.z??283.8,a=[r,e8+i-r];return _.forEach((e,n)=>{e.visible=y[n].visible=t;let r=Math.max(i,Math.min(e8,a[n]));e.position.set(Eb[0]+e.userData.o,Eb[1],r),y[n].position.set(Eb[0]+e.userData.o,Eb[1],r+4.5),y[n].scale.z=Math.max(.1,375-r-4.5)}),!0}}}(e.szene),c=f5(e.szene,{heute:n[0],fern:n[1],dorf:n[2]}),l=[a,o,s],u=e.renderer.domElement,d={};e.szene.traverse(e=>{let t=e.userData.id;t&&e.parent?.userData.id!==t&&(d[t]??=[]).push(e)});let f=$(`p.nachweis`),p=()=>{f.textContent=(h.karte?c5(l5(Ey())):``)+`© GeoBasis-DE / LVermGeoRP, OpenStreetMap`},m=()=>e.kamera.aspect<1?60:42,h={unter:!1,schilder:!0,kameras:!1,karte:!1,geologie:!1,haeuser:!0,ansicht:`schraeg`},g=0,_=0,v=``,y=!1,b=null,x=window.__app={w:e,g:t,Z:py,fotos:Ex,hoehe:g2,ober:c,teile:e=>d[e]??[],zieljahr:Ey,get laeuft(){return y},jahr(e,t){Ty(e,t),h.karte&&(C2(l5(e)),p()),k.zeige(h),E()},abspielen(e){e&&Ey()>=2026&&Ty(my),y=e,A.spielt(e)},schalte(e,t=!h[e]){h[e]=t,e===`karte`&&(C2(t?l5(Ey()):0),p()),e===`geologie`&&(s.schnitt.visible=t),e===`haeuser`&&!t&&x.haus(null),S(),k.zeige(h),x.platz()},unterTage(e,t){h.unter!==e&&(w(`rundgang`,t),h.unter=e,g=+!!e,document.body.classList.toggle(`unter`,e),e||(x.haus(null),h.ansicht=`schraeg`,C()),h.karte&&x.schalte(`karte`,!1),k.zeige(h),x.platz(),t||(e?x.ansicht(`schraeg`):x.fliege([-190,-330,470],[50,-85,350])))},fliege(t,n,r){return w(`rundgang`,!0),!r?.flach&&h.ansicht!==`schraeg`&&(h.ansicht=`schraeg`,C()),e.fliege(t,n,{bogen:!h.unter,fov:m(),...r})},async ansicht(t){let n=c.haus,r=e.kamera.aspect,i=m(),a=Math.tan(i*Math.PI/360),o=(e,t)=>Math.max(e/r,t)/2/a,s;if(t===`oben`){let[e,t]=n?n.mitte:r<1?[230,-330]:[330,-330],i=g2(e,t),a=n?o(300,300):o(r<1?1e3:1500,760);s=[[e,t-a*4e-4,i+a],[e,t,i]]}else if(t===`seite`){let t=n?n.mitte[0]:r<1?290:420,i=n?n.mitte[1]:-440,a=n?T5.matches?245:215:r<1?262:215,c=n?o(260,330):o(r<1?600:1500,360);e.scheibe=n?[270,270]:[120,390],s=[[t,i-c,a],[t,i,a]]}else s=n?[[n.mitte[0]+210,n.mitte[1]-270,n.a[2]+110],[n.mitte[0],n.mitte[1],n.a[2]-(T5.matches?35:80)]]:[[950,-950,560],[250,-400,215]];t===`oben`&&(e.scheibe=null);let l=t===`schraeg`?0:1;h.ansicht=t,C(),e.steuer.enabled=!1,await x.fliege(...s,{bogen:!1,flach:l}),!D.aktiv&&!O.an&&(e.steuer.enabled=!0)},haus(e){let t=c.haus,n=c.waehle(e);N.haus(n),n&&T5.matches?te.insertBefore(N.karte,N.box):n?(x.tafelAuf(!0),j.fremd(N.karte)):t&&j.reiter===`fremd`&&!ee.an&&j.zeige(`zeit`),M.lot(n),document.body.classList.toggle(`hausAn`,!!n),x.platz(),n&&(T5.matches&&x.tafelAuf(!1),x.ansicht(h.ansicht))},platz(){let t=document.body.style,n=document.body.classList,r=E5.matches&&(n.contains(`rundgangAn`)||n.contains(`hausAn`)),i=T5.matches&&!r&&!n.contains(`foto`)?innerHeight-te.getBoundingClientRect().bottom+te.offsetHeight:0,a=`${Math.max(0,Math.round(i))}px`;t.setProperty(`--unten`,a);let o=x5(`#welt`),s=`${o.clientWidth}x${o.clientHeight}`;s!==v&&(v=s,e.groesse())},epoche(e){w(),x.abspielen(!1),x.jahr(e.j),x.unterTage(!1,!0),x.fliege(e.von,e.nach),T5.matches||(j.zeige(`zeit`),x.tafelAuf(!0))},zeigeBau(e){j.bau(e),x.tafelAuf(!0),E(`ort=${e}`)},fliegeZu(e){let t=_x[e];w(),x.unterTage(t.o===`unter`||t.o===`beide`&&h.unter,!0);let n=function(e){let t=Ey();if(e===`dorf`)return t<1930?0:1916;if(e===`bruch`)return t>1960?0:2026;let n=Cy(T(e));if(!n.length)return 0;let r=e=>n.filter(([t,n])=>e>=t+.5&&e<n).length,i=n.flatMap(([e,t])=>[Math.ceil(e+.6),Math.floor(Math.min(t,hy+1)-1)]).filter(e=>e>=1887&&e<=2026),a=Math.max(...i.map(r));return r(t)&&r(t)>=a/2?0:i.filter(e=>r(e)===a).sort((e,n)=>Math.abs(e-t)-Math.abs(n-t))[0]??0}(e);n&&x.jahr(n,!0),t2(9);let r=new oa,i=T(e).filter(e=>e.visible);if(![`seilbahn`,`rheinstollen`,`erzkoerper`,`violett`,`gelb`,`gruen`,`blau`,`orange`,`altbauten`,`altbaue`,`althalde`].includes(e))for(let e of i)r.expandByObject(e);let a=new G(...t.p),o=r.isEmpty()?t.o===`unter`?190:210:Math.max(r.getSize(new G).length()*.62,14);r.isEmpty()||r.getCenter(a);let s=o*(T5.matches?2.9:2.1),c={saalbau:[-.2,-.9],herberge:[-.5,-.8],werkstatt:[-.2,-.9],maschinenhaus:[-.95,.2],verladung:[-.75,-.65],ofen:[-.45,-.85],betriebsgebaeude:[-.45,.85],zechenhaus:[-.5,.8],pfoertner:[-.9,.35]}[e]??[-.62,-.74];return T5.matches&&x.tafelAuf(!1),x.fliege([a.x+c[0]*s,a.y+c[1]*s,a.z+s*(t.o===`unter`?.28:.42)],a.toArray())},sohle(e){x.fliege([Eb[0]-30,Eb[1]-28,e.z+9],[Eb[0]+1,Eb[1]-7,e.z+1.5]),Ey()<e.von&&x.jahr(Math.ceil(e.von+1)),x.zeigeBau(e.id)},foto(e){e.pose&&(w(),x.abspielen(!1),x.unterTage(!1,!0),h.karte&&x.schalte(`karte`,!1),document.body.classList.add(`foto`),T5.matches&&x.tafelAuf(!1),x.platz(),D.zeige(e),E(`foto=${e.id}`))},fotoEnde(e){document.body.classList.remove(`foto`);let t=D.aktiv;D.ende(e||!0),x.platz(),t&&E()},seilbahn(){if(O.an)return O.stopp();w(),x.unterTage(!1,!0),e.flug?.ja(!1),e.flach=0,document.body.classList.add(`fahrt`),x.platz(),O.start(()=>{document.body.classList.remove(`fahrt`),x.platz()})},rundgang(){w(),x.haus(null),x.abspielen(!1),x.schalte(`kameras`,!1),document.body.classList.add(`rundgangAn`),S(),T5.matches?(x.tafelAuf(!1),te.insertBefore(ee.box,N.karte)):(x.tafelAuf(!0),j.fremd(ee.box)),ee.start()},rundgangEnde(){document.body.classList.remove(`rundgangAn`),x.platz(),S(),j.reiter===`fremd`&&j.zeige(`zeit`)},norden(){let t=e.steuer.target,n=Math.hypot(e.kamera.position.x-t.x,e.kamera.position.y-t.y);x.fliege([t.x,t.y-n,e.kamera.position.z],t.toArray(),{bogen:!1,dauer:.8,fov:e.kamera.fov})},tafelAuf(t=document.body.classList.contains(`tafelZu`)){document.body.classList.toggle(`tafelZu`,!t),e.groesse(),D.groesse()},reiterGewechselt(e){!T5.matches&&document.body.classList.contains(`rundgangAn`)&&ee.ende(),x.schalte?.(`kameras`,e===`fotos`)},frei(){let e=u.clientWidth,t=innerHeight,n=D.leiste.offsetHeight||220;return T5.matches?{x:0,y:56,b:e,h:t-56-62-n}:{x:16,y:16,b:e-32,h:t-44-n}}},S=()=>c.zeige(_>=.5,h.haeuser&&!document.body.classList.contains(`rundgangAn`)),C=()=>{e.karte(h.ansicht!==`schraeg`),document.body.classList.toggle(`flach`,h.ansicht!==`schraeg`),N.zeige(h)};function w(e,t){D.aktiv&&x.fotoEnde(),O.an&&O.stopp(),ee.an&&!(e===`rundgang`&&t)&&ee.ende()}let T=e=>{let t=x.teile(e),n=t.filter(e=>{for(let t=e;t;t=t.parent)if(t===s.g)return h.unter;return!h.unter});return n.length?n:t};function E(e=``){clearTimeout(b),b=setTimeout(()=>history.replaceState(null,``,`#jahr=${Math.min(hy,Math.floor(Ey()+.001))}${e&&`&`+e}`),300)}let D=function(e){let t=$(`div.rahmen`),n=$(`h2`),r=$(`p.fotoText`),i=$(`p.fotoQuelle`),a=$(`p.fotoGenau`),o=$(`input`,{type:`range`,min:0,max:100,value:100,"aria-label":`Foto einblenden`}),s=$(`button.wahl`,{type:`button`,onclick:()=>h(100)}),c=$(`button.wahl`,{type:`button`}),l=$(`button.wahl`,{type:`button`},`Modell heute`),u=$(`section.fotoleiste`,{"aria-label":`Foto und Modell vergleichen`,hidden:!0},$(`div.fotoKopf`,{},n,$(`button.rund`,{type:`button`,"aria-label":`Fotomodus schließen`,onclick:()=>e.fotoEnde()},dx(`zu`))),r,$(`label.mischer`,{},$(`span`,{},`3D-Modell`),o,$(`span`,{},`Foto`)),$(`div.wahlen`,{},s,c,l,$(`button.wahl`,{type:`button`,onclick:()=>e.fotoEnde(!0)},`Von hier umsehen`)),a,i),d=null,f=null,p=!0,m=()=>{let e=o.value/100,n=!o.closest(`label`).hidden&&e>.5;t.style.setProperty(`--foto`,e),o.style.setProperty(`--f`,e),s.classList.toggle(`an`,n),c.classList.toggle(`an`,!n&&p),l.classList.toggle(`an`,!n&&!p)},h=e=>{t.classList.add(`weich`),o.value=e,m()};o.addEventListener(`input`,()=>{t.classList.remove(`weich`),m()});let g=(t,n)=>{e.jahr(t),p=n,h(0)};c.onclick=()=>g(d.jahr,!0),l.onclick=()=>g(2026,!1);function _(){let n=e.w.renderer.domElement.clientWidth,r=e.w.renderer.domElement.clientHeight,i=e.frei(),[,,,,,a,o,s=0,c=0]=d.pose,l=Math.min(i.b,i.h*o),u=l/o,f=i.x+(i.b-l)/2,p=i.y+(i.h-u)/2;Object.assign(t.style,{left:f+`px`,top:p+`px`,width:l+`px`,height:u+`px`});let m=Math.tan(a*xx/2),h=2*m/u,g=m+s*2*m;return[-m*o-f*h,-m*o-f*h+n*h,g+p*h,g+p*h-r*h,c*xx]}return{leiste:u,rahmen:t,get aktiv(){return d},async zeige(l){d=l;let[h,g,v,y,b]=l.pose;e.jahr(l.jahr),v||=g2(h,g,l.jahr)+1.7,c.textContent=`Modell ${Math.floor(l.jahr)}`,s.textContent=`Foto ${Math.floor(l.jahr)}`,p=!0,n.textContent=`${l.titel}, ${l.datum}`,r.textContent=l.text,a.textContent=(l.art===`berechnet`?`Standpunkt aus dem Bild berechnet. `:``)+(l.genau??``),i.replaceChildren(`Foto: ${l.foto}, `,l.lizenzUrl?$(`a`,{href:l.lizenzUrl,target:`_blank`,rel:`noopener`},l.lizenz):l.lizenz,`, `,$(`a`,{href:l.url,target:`_blank`,rel:`noopener`},l.fundstelle)),u.hidden=!1,t.classList.remove(`da`),t.replaceChildren(),f=null,o.closest(`label`).hidden=s.hidden=!l.datei,o.value=100,m();let x=Math.cos(b*xx),S=[h+Math.sin(y*xx)*x*60,g+Math.cos(y*xx)*x*60,v+Math.sin(b*xx)*60];e.w.steuer.enabled=!1,e.w.frei=!0;let C=l.datei?Cx(Sx(l)):null;if(await e.w.fliege([h,g,v],S,{linse:_(),dauer:1.9})&&d===l){if(t.classList.add(`da`),C)try{f=await C,d===l&&t.replaceChildren(f)}catch{t.replaceChildren()}else t.replaceChildren($(`p.leer`,{},`Dieses Foto ist geschützt. Der Link unten führt zum Original.`))}},ende(n){if(!d)return;d=null,u.hidden=!0,t.classList.remove(`da`),t.replaceChildren(),e.w.steuer.enabled=!0;let{kamera:r,steuer:i}=e.w,a=r.position.toArray(),o=i.target.toArray();return e.w.frei=!1,n?e.w.fliege(a,o,{fov:50,dauer:.6}):null},groesse(){d&&!e.w.flug&&(e.w.linse=_(),e.w.projiziere())}}}(x),O=function(e,t){let n=null,r=null,i=0,a=null,o=new G,s=new G;return{get an(){return!!n},start(o){(xy()<1912.7||xy()>1967)&&e.jahr(1936,!0);let s=e.zieljahr()<1920.6?t.alt:t.neu,c=s.findIndex((e,t)=>t&&e.knick),l=s.slice(0,c).map(e=>new G(e.x,e.y,e.z+1.2)).reverse();r=[0];for(let e=1;e<l.length;e++)r.push(r[e-1]+l[e].distanceTo(l[e-1]));n=new ru(l,!1,`centripetal`),n.arcLengthDivisions=900,i=0,a=o,e.w.steuer.enabled=!1,e.w.frei=!0},stopp(t=!1){n&&(n=null,e.w.steuer.enabled=!0,e.w.frei=!1,e.w.steuer.target.copy(s),a?.(),t&&e.fliege([-430,5990,470],[-190,6480,90],{bogen:!1}))},takt(t){if(!n)return;i+=t*62*Math.min(1,.25+i/400);let r=i/n.getLength();if(r>=.993)return this.stopp(!0);n.getPointAt(r,o),n.getPointAt(Math.min(1,r+.018),s),s.z-=9,o.z+=1.5,e.w.kamera.position.lerp(o,Math.min(1,t*3+ +(i>260))),e.w.steuer.target.lerp(s,Math.min(1,t*2.5)),e.w.kamera.lookAt(e.w.steuer.target)}}}(x,o.linien),k=function(e){let t=(e,t,n,r={})=>$(`button.werkzeug`,{type:`button`,onclick:n,"aria-pressed":`false`,...r},dx(e),$(`span`,{},t)),n=$(`button`,{type:`button`,onclick:()=>e.unterTage(!1)},`Über Tage`),r=$(`button`,{type:`button`,onclick:()=>e.unterTage(!0)},`Unter Tage`),i={schilder:t(`schild`,`Namen`,()=>e.schalte(`schilder`)),kameras:t(`kamera`,`Standpunkte`,()=>e.schalte(`kameras`)),karte:t(`karte`,`Karte`,()=>e.schalte(`karte`)),haeuser:t(`haus`,`Häuser`,()=>e.schalte(`haeuser`)),geologie:t(`schicht`,`Schnitt`,()=>e.schalte(`geologie`)),seilbahn:t(`seil`,`Seilbahn`,()=>e.seilbahn()),rundgang:t(`weg`,`Rundgang`,()=>e.rundgang())},a=$(`button.nord`,{type:`button`,"aria-label":`Nach Norden ausrichten`,onclick:()=>e.norden()},dx(`nord`));return{kopf:$(`header.kopf`,{},$(`h1`,{},`Grube Amalienhöhe`),$(`p`,{},`Bergwerk Waldalgesheim, 1887 bis heute`)),schalter:$(`div.umschalter`,{role:`group`,"aria-label":`Ansicht`},n,r),box:$(`nav.werkzeuge`,{"aria-label":`Ansicht einstellen`},Object.values(i),a),zeige(e){n.classList.toggle(`an`,!e.unter),r.classList.toggle(`an`,e.unter);for(let t of[`schilder`,`kameras`,`karte`,`haeuser`,`geologie`])i[t].setAttribute(`aria-pressed`,!!e[t]),i[t].classList.toggle(`an`,!!e[t]);i.geologie.hidden=i.haeuser.hidden=!e.unter,i.kameras.hidden=i.seilbahn.hidden=e.unter,i.karte.lastChild.textContent=e.karte?`Karte ${l5(Ey())}`:`Karte`},takt(e){a.firstChild.style.transform=`rotate(${e}rad)`}}}(x),A=function(e){let t=$(`output.jahr`,{"aria-live":`off`}),n=$(`input`,{type:`range`,min:my,max:hy,step:1,"aria-label":`Jahr wählen`}),r=$(`p.ereignis`),i=$(`button.spiel`,{type:`button`,"aria-label":`Zeit ablaufen lassen`,onclick:()=>e.abspielen(!e.laeuft)},dx(`start`)),a=$(`div.marken`,{"aria-hidden":`true`},mx.map(e=>$(`i`,{style:`left:${(e.n-my)/(hy-my)*100}%`,title:`${e.j}: ${e.t}`}))),o=px.map(t=>$(`button.chip`,{type:`button`,onclick:()=>e.epoche(t)},t.k));n.addEventListener(`input`,()=>{e.abspielen(!1),e.jahr(+n.value)});let s=$(`section.zeit`,{"aria-label":`Zeitleiste`},$(`div.epochen`,{},o),$(`div.reihe`,{},i,t,$(`div.spur`,{},a,n)),r),c=null;return{leiste:s,takt(){let i=Math.min(hy,Math.floor(xy()+.001));if(i!==c){c=i,t.textContent=i;let e=hx(xy());r.replaceChildren($(`b`,{},e.j===`heute`?`Heute`:e.j),` `,e.t)}(document.activeElement!==n||e.laeuft)&&(n.value=Math.floor(Ey()+.001)),n.style.setProperty(`--f`,(Math.min(hy,Ey())-my)/(hy-my));let a=gx(Ey());o.forEach((e,t)=>e.classList.toggle(`an`,px[t]===a))},spielt(e){i.replaceChildren(dx(e?`pause`:`start`)),i.setAttribute(`aria-label`,e?`Anhalten`:`Zeit ablaufen lassen`)}}}(x),j=function(e){let t=$(`div.inhalt`,{tabIndex:-1}),n=[[`zeit`,`Zeitreise`],[`fotos`,`Fotos`],[`orte`,`Orte`],[`quellen`,`Quellen`]],r=n.map(([t,n])=>$(`button`,{type:`button`,role:`tab`,onclick:()=>{e.tafelAuf(!0),c(t)}},n)),i=$(`aside.tafel`,{"aria-label":`Informationen`},$(`button.griff`,{type:`button`,"aria-label":`Seitenleiste ein- oder ausklappen`,onclick:()=>e.tafelAuf()},dx(`vor`)),$(`div.reiter`,{role:`tablist`},r),t,$(`nav.recht`,{"aria-label":`Rechtliches`},[[`impressum`,`Impressum`],[`datenschutz`,`Datenschutz`]].map(([e,t])=>$(`a`,{href:`./${e}.html`,target:`_blank`},t)))),a=`zeit`,o=null,s=(...e)=>{t.replaceChildren(...e.flat(1/0).filter(Boolean)),t.scrollTop=0};function c(t){a=t,n.forEach(([e],n)=>{r[n].setAttribute(`aria-selected`,e===t),r[n].classList.toggle(`an`,e===t)}),{zeit:l,fotos:u,orte:f,quellen:p}[t](),e.reiterGewechselt?.(t)}function l(){let t=o=gx(Ey()),n=Ex.filter(e=>gx(e.jahr)===t&&!e.plan).sort((e,t)=>!!t.datei-!!e.datei||!!t.pose-!!e.pose).slice(0,4);s($(`p.zeitmarke`,{},t.k),$(`h2`,{},t.t),$(`p`,{},t.x),r5(t.q),$(`button.haupt`,{type:`button`,onclick:()=>e.rundgang()},`Rundgang: Eine Schicht im Jahr 1936`),n.length?[$(`h3`,{},`Fotos aus dieser Zeit`),$(`div.fotos`,{},n.map(t=>a5(t,()=>e.foto(t))))]:null,$(`h3`,{},`Was die Grube förderte`),function(e){let t=e5.jahre,n=e=>52+(e-1915)/57*282,r=e=>104-e/4e5*92,i=(e,t,n)=>{let r=document.createElementNS(`http://www.w3.org/2000/svg`,e);for(let e in t)r.setAttribute(e,t[e]);return n?.append(r),r},a=i(`svg`,{viewBox:`0 0 340 132`,role:`img`,"aria-label":`Förderung pro Jahr, 1917 bis 1969`}),o=$(`p.diaInfo`,{"aria-live":`polite`},`Säule antippen für die genaue Menge`);for(let e of[0,2e5,4e5]){i(`line`,{x1:50,x2:336,y1:r(e),y2:r(e),class:`raster`},a);let t=i(`text`,{x:44,y:r(e)+4,class:`achse`,"text-anchor":`end`},a);t.textContent=n5(e)}for(let e of[1920,1930,1940,1950,1960,1970]){let t=i(`text`,{x:n(e),y:120,class:`achse`,"text-anchor":`middle`},a);t.textContent=e}let s=(e,t,n,r,a)=>{let o=t-n,s=Math.min(2,o);o>.3&&i(`path`,{d:`M${e-2.2},${t}V${n+s}q0,${-s} ${s},${-s}h${4.4-2*s}q${s},0 ${s},${s}V${t}z`,class:r},a)};for(let[c,l,u]of t){let t=i(`g`,{tabindex:0,class:`saeule`,role:`button`,"aria-label":`${c}: ${n5(l)} Tonnen Erz${u?`, ${n5(u)} Tonnen Dolomit`:``}`},a);i(`rect`,{x:n(c)-3.2,y:8,width:6.4,height:98,class:`flaeche`},t),s(n(c),104,Math.min(103,r(l)),`erz`,t),u&&s(n(c),r(l)-1.2,r(l+u)-1.2,`dolomit`,t);let d=()=>{o.replaceChildren($(`b`,{},c),` ${n5(l)} t Erz`,u?`, ${n5(u)} t Dolomit`:u===null?`, Dolomit nicht überliefert`:``)};t.addEventListener(`pointerenter`,d),t.addEventListener(`focus`,d),t.addEventListener(`click`,()=>{d(),e.jahr(c)})}return $(`figure.diagramm`,{},$(`figcaption`,{},`Förderung in Tonnen pro Jahr`),$(`p.legende`,{},$(`span.erz`,{},`Eisenmanganerz`),$(`span.dolomit`,{},`Dolomit`)),a,o,$(`details`,{},$(`summary`,{},`Als Tabelle`),$(`table`,{},$(`thead`,{},$(`tr`,{},[`Jahr`,`Erz`,`Dolomit`].map(e=>$(`th`,{scope:`col`},e)))),$(`tbody`,{},t.map(([e,t,n])=>$(`tr`,{},$(`td`,{},e),$(`td`,{},n5(t)),$(`td`,{},n===null?`unbekannt`:n5(n))))))),$(`p.klein`,{},`Nur Jahre mit überlieferter Zahl. Lücken bedeuten nicht, dass nichts gefördert wurde.`),r5([e5.q]))}(e),$(`h3`,{},`Chronik`),$(`ol.chronik`,{},fx.map(t=>$(`li`,{},$(`button`,{type:`button`,disabled:+t.j<1887,onclick:()=>e.jahr(t.j===`heute`?hy:+t.j)},$(`b`,{},t.j===`heute`?`Heute`:t.j),$(`span`,{},$(`strong`,{},t.t),t.x)),r5(t.q)))))}function u(){let t=Ex.filter(e=>e.pose),n=Ex.filter(e=>!e.pose);s($(`h2`,{},`Durch die Kamera von damals`),$(`p`,{},`Wähle ein Foto. Die Ansicht springt genau dorthin, wo der Fotograf stand, und legt das Bild über das Modell. Mit dem Regler blendest du zwischen Foto und 3D um, danach zeigt „Modell heute“ denselben Blick in der Gegenwart.`),$(`h3`,{},`Mit Kamerastandpunkt`),$(`div.fotos`,{},t.map(t=>a5(t,()=>e.foto(t)))),$(`h3`,{},`Weitere Bilder und Pläne`),$(`div.fotos`,{},n.map(e=>a5(e,()=>d(e)))))}function d(t){let n=Sx(t);s($(`button.link`,{type:`button`,onclick:()=>c(`fotos`)},dx(`zurueck`),`Alle Fotos`),n?$(`img.gross`,{src:n,alt:t.titel,referrerPolicy:`no-referrer`}):null,$(`p.zeitmarke`,{},t.datum),$(`h2`,{},t.titel),$(`p`,{},t.text),$(`p.klein`,{},`Foto: `,t.foto,`, `,t.lizenzUrl?$(`a`,{href:t.lizenzUrl,target:`_blank`,rel:`noopener`},t.lizenz):t.lizenz),$(`p`,{},$(`a.haupt`,{href:t.url,target:`_blank`,rel:`noopener`},`Original: ${t.fundstelle}`)),t.motiv?$(`button.haupt`,{type:`button`,onclick:()=>{e.jahr(t.jahr),e.fliegeZu(t.motiv)}},`${_x[t.motiv].n} im Modell zeigen`):null,$(`p.klein`,{},`Der genaue Standpunkt der Kamera ist hier nicht bestimmt.`))}function f(){s($(`h2`,{},`Orte über und unter Tage`),$(`p`,{},`Klicke ein Gebäude im Modell an oder wähle es hier.`),o5.map(([t,n])=>[$(`h3`,{},t),$(`ul.orte`,{},n.map(t=>$(`li`,{},$(`button`,{type:`button`,onclick:()=>e.zeigeBau(t)},$(`span`,{},_x[t].n),$(`small`,{},_x[t].z)))))]))}function p(){let e=(e,t)=>[$(`h3`,{},e),$(`ul.quellen`,{},wx.filter(e=>t.includes(e.art)).map(e=>$(`li`,{},$(`a`,{href:e.url,target:`_blank`,rel:`noopener`},e.titel),$(`small`,{},`${e.autor}, ${e.jahr}. ${e.lizenz}`))))];s($(`h2`,{},`Was hier echt ist und was ergänzt`),$(`p`,{},`Gelände, Grundrisse und Gebäudehöhen stammen aus amtlichen Vermessungsdaten. Verschwundene Bauten sind nach historischen Karten und Fotos rekonstruiert. Für ${Ex.filter(e=>e.art===`berechnet`).length} Fotos wurde der Standpunkt der Kamera zurückgerechnet. Daran ist das Modell geprüft.`),$(`p`,{},`Unter Tage sind Schächte, Teufen und das Mundloch des Rheinstollens belegt. Der Verlauf der Strecken und die Form des Erzlagers sind schematisch, weil öffentlich kein Grubenriss vorliegt. Jeder Ort nennt seine Genauigkeit.`),$(`p.hinweis`,{},`Das Zechengelände ist Privatbesitz. Bitte nur mit Erlaubnis betreten.`),e(`Zeitschriften und Aufsätze`,[`Zeitschrift`,`Fachaufsatz`]),e(`Lexika und Webseiten`,[`Lexikon`,`Webseite`,`Forum`]),e(`Karten und Geodaten`,[`Karte`,`Geodaten`]),e(`Bilder`,[`Bildarchiv`]),$(`h3`,{},`Bildnachweis`),$(`ul.quellen`,{},Ex.map(e=>$(`li`,{},$(`a`,{href:e.url,target:`_blank`,rel:`noopener`},`${e.titel}, ${e.datum}`),$(`small`,{},`${e.foto}. `,e.lizenzUrl?$(`a`,{href:e.lizenzUrl,target:`_blank`,rel:`noopener`},e.lizenz):e.lizenz)))),$(`p.klein`,{},`Die Fotos sind verkleinert, sonst unverändert.`),$(`p.klein`,{},`Geländedaten: ©GeoBasis-DE / LVermGeoRP 2026, dl-de/by-2-0, www.lvermgeo.rlp.de [Daten bearbeitet]. Umgebung: © OpenStreetMap-Mitwirkende (ODbL), Overture Maps. Fernes Relief: Terrain Tiles auf AWS.`))}return{tafel:i,zeige:c,bau:function(t){let i=_x[t],o=Ex.filter(e=>e.motiv===t||e.pose&&e.titel.includes(i.n.split(` `)[0])).slice(0,6);a=`bau`,r.forEach((e,t)=>e.classList.toggle(`an`,n[t][0]===`orte`)),s($(`button.link`,{type:`button`,onclick:()=>c(`orte`)},dx(`zurueck`),`Alle Orte`),$(`p.zeitmarke`,{},i.z),$(`h2`,{},i.n),$(`p`,{},i.x),i.p?$(`button.haupt`,{type:`button`,onclick:()=>e.fliegeZu(t)},`Hinfliegen`):null,$(`div.sicher`,{},$(`h3`,{},`Wie genau ist das?`),$(`p`,{},i.s)),r5(i.q),o.length?[$(`h3`,{},`Fotos`),$(`div.fotos`,{},o.map(t=>a5(t,()=>t.pose?e.foto(t):d(t))))]:null)},fremd(e){a=`fremd`,s(e)},takt(){a===`zeit`&&gx(Ey())!==o&&l()},get reiter(){return a}}}(x),M=function(e,t){let n=$(`div.schilder`),r=new G,{kamera:i}=e.w,a=Object.entries(_x).filter(([,e])=>e.p).map(([t,n])=>{let r=t8.find(e=>e.id===t);return{id:t,b:n,rang:(vx.indexOf(t)+100)%100+(vx.includes(t)?0:50),e:$(`button.schild`,{type:`button`,tabIndex:-1,onclick:()=>e.zeigeBau(t),style:r?`--farbe:${r.farbe}`:null,class:r?`schild sohle`:`schild`},$(`span`,{},bx(n))),p:n.p}}).sort((e,t)=>e.rang-t.rang),o=t.filter(e=>e.pose).map(t=>({f:t,e:$(`button.standpunkt`,{type:`button`,tabIndex:-1,title:`${t.titel}, ${t.datum}`,"aria-label":`Fotostandpunkt: ${t.titel}`,onclick:()=>e.foto(t)},dx(`kamera`)),p:t.pose}));n.append(...a.map(e=>e.e),...o.map(e=>e.e));let s={},c=0,l=[],u=[],d=null,f=t=>t===`dorf`?xy()<1957||e.ober.an:t===`bruch`?xy()>1912:e.teile(t).some(e=>{for(let t=e;t;t=t.parent)if(!t.visible)return!1;return!0}),p=(e,t)=>{e.an!==t&&(e.an=t,e.e.classList.toggle(`da`,t))};return{box:n,lot(e){for(let e of u)e.e.remove();u=e?e.strecken.map(t=>({p:[e.x,e.y,t.z],t:`${t.name} −${Math.round(t.tiefe/5)*5} m`,name:t.name,e:$(`span.schild.sohle.lot`,{style:`--farbe:${t.farbe}`},$(`span`,{},`${t.name} −${Math.round(t.tiefe/5)*5} m`))})):[],n.append(...u.map(e=>e.e))},takt(t,{an:m,kameras:h,unter:g,ansicht:_,tour:v}){let y=_===`oben`;if((c-=t)<0){c=.4;for(let e of a)s[e.id]=f(e.id);l=[...document.querySelectorAll(`.kopf, .umschalter, .werkzeuge, .teufe, .zeit, .rundgang, .ansichten, .hauskarte`)].map(e=>e.getBoundingClientRect()).filter(e=>e.width).map(e=>[e.left,e.top,e.right,e.bottom])}let b=!g&&i.position.z-g2(i.position.x,i.position.y)<14,x=n.clientWidth,S=n.clientHeight,C=[...l],w=e=>e[0]>=2&&e[2]<=x-2&&e[1]>=2&&!C.some(t=>e[0]<t[2]&&e[2]>t[0]&&e[1]<t[3]&&e[3]>t[1]),T=(e,t,n,a,o,s)=>{if(r.set(...t),r.distanceTo(i.position)>o||(r.project(i),r.z>1))return!1;let c=(r.x+1)/2*x,l=(1-r.y)/2*S;if(c<8||c>x-8||l<30||l>S-8)return!1;let u=[c-n/2,l-a,c+n/2,l],d=l;if(s){u=null;for(let t of[0,7,14])for(let r of[!0,!1])if(!u){let i=[r?c-12-n:c+12,l+t-a/2,r?c-12:c+12+n,l+t+a/2];w(i)&&(u=i,d=l+t,e.e.classList.toggle(`rechts`,!r))}}return!u||!w(u)?!1:(C.push(u),e.e.style.transform=`translate(${c.toFixed(1)}px,${d.toFixed(1)}px)`,!0)};for(let e of u)p(e,g&&!y&&T(e,e.p,e.t.length*7.4+22,28,9e3,!0));for(let t of a){let n=t.b.o,r=g?(n!==`ueber`||t.id===`dorf`&&e.ober.an)&&!(u.length&&!y&&u.some(e=>bx(t.b).startsWith(e.name))):n!==`unter`;p(t,m&&r&&s[t.id]&&!(v&&yx.includes(t.id))&&T(t,t.p,bx(t.b).length*7.4+22,34,g?2600:b?150:t.rang>40?420:1500))}for(let e of o){let[t,n,r]=e.p;p(e,h&&!g&&T(e,[t,n,r||g2(t,n)+1.7],30,30,9e3))}if(g&&e.ober.an&&!d&&(d=e.ober.namen.map(e=>({p:e.p,t:e.n,e:$(`span.schild.strassenname`,{},$(`span`,{},e.n))})),n.append(...d.map(e=>e.e))),d)for(let t of d)p(t,m&&g&&e.ober.an&&_!==`seite`&&T(t,t.p,t.t.length*6.2+8,16,y?9e3:900))}}}(x,Ex),N=y5(x),P=function(e,t){let n=e=>e/285*100,r=[0,1].map(()=>$(`i.korb`)),i=t8.map(t=>$(`button.sohle`,{type:`button`,style:`top:${n(t.teufe)}%;--farbe:${t.farbe}`,onclick:()=>e.sohle(t)},$(`b`,{},t.name.split(`sohle`)[0],$(`i`,{},`sohle`)),$(`span`,{},`${t.annahme?`ca. `:``}${t.teufe} m`)));return{box:$(`div.teufe`,{"aria-label":`Teufe im Straubenschacht`},$(`p`,{},`Teufe`),$(`div.rohr`,{},r,i)),takt(){t8.forEach((e,t)=>i[t].classList.toggle(`fehlt`,xy()<e.von)),t.korb.forEach((e,t)=>{r[t].hidden=!e.visible,r[t].style.top=n(e8-e.position.z)+`%`})}}}(x,s),ee=function(e,t,n){let r=-1,i=$(`p.zeitmarke`),a=$(`h2`),o=$(`p`),s=$(`div`),c=$(`button.rund`,{type:`button`,"aria-label":`Vorige Station`,onclick:()=>m(r-1)},dx(`zurueck`)),l=$(`button.haupt`,{type:`button`,onclick:()=>r===t.stationen.length-1?h():m(r+1)}),u=$(`button.haupt.zwei`,{type:`button`,onclick:()=>e.seilbahn()},dx(`seil`),`Mitfahren`),d=t.stationen.map((e,t)=>$(`button`,{type:`button`,onclick:()=>m(t)},e.t)),f=$(`ol.stationen`,{},d.map(e=>$(`li`,{},e))),p=$(`section.rundgang`,{"aria-label":t.titel,hidden:!0},$(`div.fotoKopf`,{},i,$(`button.rund`,{type:`button`,"aria-label":`Rundgang beenden`,onclick:()=>h()},dx(`zu`))),$(`div.lesen`,{},a,o,s),$(`div.wahlen`,{},c,l,u),f);function m(f){r=f;let m=t.stationen[r];u.hidden=!m.fahrt,p.querySelector(`.lesen`).scrollTop=0,p.hidden=!1,i.textContent=`${t.titel} · ${r+1} von ${t.stationen.length}`,a.textContent=m.t,o.textContent=m.x,s.replaceChildren(n(m.q)??``),c.disabled=!r,d.forEach((e,t)=>{e.classList.toggle(`an`,t===r),e.toggleAttribute(`aria-current`,t===r)}),l.textContent=r===t.stationen.length-1?`Schicht beenden`:`Weiter: ${t.stationen[r+1].t}`,e.jahr(t.jahr),e.unterTage(!!m.unter,!0),e.platz();let h=e.w.kamera.aspect<1&&!m.unter&&f<3?.11*Math.hypot(m.nach[0]-m.von[0],m.nach[1]-m.von[1]):0;e.fliege(m.von,[m.nach[0],m.nach[1],m.nach[2]+h])}function h(){r<0||(r=-1,p.hidden=!0,e.rundgangEnde())}return{box:p,start:()=>m(0),ende:h,get an(){return r>=0}}}(x,b5,r5),te=$(`div.unten`,{},D.leiste,ee.box,N.karte,N.box,A.leiste);x5(`#app`).append(M.box,D.rahmen,k.kopf,k.schalter,k.box,P.box,te,j.tafel,$(`button.fahrtEnde`,{type:`button`,onclick:()=>O.stopp()},dx(`zu`),`Fahrt beenden`),f),p();let ne=new vm,re=new W,F=null,ie=()=>{let t=new G(re.x,re.y,-1).unproject(e.kamera),n=new G(re.x,re.y,1).unproject(e.kamera);ne.set(t,n.sub(t).normalize())},I=new G,ae=t=>(I.set(...t).project(e.kamera),Math.abs(I.z)>1?null:[(I.x+1)/2*u.clientWidth,(1-I.y)/2*u.clientHeight]),oe=t=>{re.set(t.offsetX/u.clientWidth*2-1,1-t.offsetY/u.clientHeight*2),ie();let n=[];e.szene.traverseVisible(e=>{e.isMesh&&e.userData.id&&_x[e.userData.id]&&e.geometry.attributes.position?.count&&n.push(e)});let r=ne.intersectObjects(n,!1)[0],i=c.suche(ne,ae,t.offsetX,t.offsetY,matchMedia(`(pointer: coarse)`).matches?24:12);return i&&!(r&&r.distance<i.d&&i.d<1/0)&&!(r&&i.d===1/0)?{haus:i.h}:{id:r?.object.userData.id}};u.addEventListener(`pointerdown`,t=>{F=[t.offsetX,t.offsetY,performance.now()],e.flug&&!D.aktiv&&!e.flug.umbau&&(e.flug.ja(!1),e.linse=null,e.projiziere())}),u.addEventListener(`pointerup`,e=>{if(!F||D.aktiv||O.an||Math.hypot(e.offsetX-F[0],e.offsetY-F[1])>5||performance.now()-F[2]>500)return;let{id:t,haus:n}=oe(e);n?x.haus(n):t&&x.zeigeBau(t)}),addEventListener(`keydown`,e=>{e.key===`Escape`?(w(),c.haus&&x.haus(null)):e.key===` `&&e.target===document.body&&(e.preventDefault(),x.abspielen(!y))}),addEventListener(`resize`,()=>{x.platz(),D.groesse()});let se=new URLSearchParams(location.hash.slice(1));Ty(Math.min(hy,Math.max(my,+se.get(`jahr`)||1931)),!0),e.kamera.fov=m(),e.groesse(),e.kamera.position.set(-330,-560,560),e.steuer.target.set(50,-85,350),e.steuer.update(),k.zeige(h),C(),j.zeige(`zeit`),s.g.visible=!1,new ResizeObserver(()=>x.platz()).observe(te),x.platz();let ce=performance.now(),le=0,ue=e.renderer.getPixelRatio();function de(a,o=!0){if(y){let e=Ey()+a*5;x.jahr(e),e>=2026&&x.abspielen(!1)}if(_!==g){_=Math.abs(g-_)<a*1.4?g:_+Math.sign(g-_)*a*1.4;let r=_*_*(3-2*_);e.tiefe(r),function(e,t){c2.uDurch.value=c2.uLinien.value=t;for(let n of[e.nah,e.weit]){let e=t>.01;n.material.transparent!==e&&(n.material.transparent=e,n.material.depthWrite=!e,n.material.needsUpdate=!0),n.renderOrder=e?5:0}}(t,r),s.g.visible=r>.02;for(let e of n.slice(3))e.visible=r<.5;S()}r.visible=i.visible=_<.5&&!h.karte,i.userData.takt(e.kamera.position),t2(a)&&(e.schatten=!0);for(let e of l)(e!==s||_>0)&&e.takt(a);O.takt(a),e.takt(a),_>0&&s.weit(e.kamera.position.distanceTo(e.steuer.target)),A.takt(),j.takt(),M.takt(a,{an:h.schilder&&!D.aktiv&&!O.an,kameras:h.kameras&&!D.aktiv&&!O.an,unter:_>.5,ansicht:h.ansicht,tour:ee.an}),_>0&&(P.takt(),N.takt(),c.takt(e.kamera.position.distanceTo(e.steuer.target),e.flach));let u=e.steuer.target,d=e.kamera.position;k.takt(Math.atan2(d.x-u.x,-(d.y-u.y)||.001)*-1),o&&e.renderer.render(e.szene,e.kamera)}x.vor=(e,t=.5)=>{for(let n=0;n<e;n++)de(t,!1)},x.bild=(t=1e-4)=>{e.renderer.setAnimationLoop(null);for(let e=0;e<3;e++)t2(9);e.flug&&(e.flug.dauer=1e-4);for(let e=0;e<4;e++)de(t,!1);e.schatten=!0,de(1e-4)},e.renderer.setAnimationLoop(t=>{let n=(t-ce)/1e3;ce=t,de(Math.min(.1,n)),n<1&&(le=le*.95+n*.05)>.042&&ue>.8&&t>6e3&&(ue=Math.max(.8,ue*.8),e.renderer.setPixelRatio(ue),e.groesse(),le=.02)}),C5.style.width=`100%`,S5.classList.add(`weg`),setTimeout(()=>S5.remove(),800);let fe=Ex.find(e=>e.id===se.get(`foto`)&&e.pose);fe?x.foto(fe):_x[se.get(`ort`)]?(x.zeigeBau(se.get(`ort`)),x.fliegeZu(se.get(`ort`))):x.fliege([-190,-330,470],[50,-85,350],{dauer:2.6})}